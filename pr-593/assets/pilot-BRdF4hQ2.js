const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CfG_QE91.js","./materials-Dzxww79S.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BmPax8Ov.js","./middle_pool-TJzylxog.js","./geom-nXPzhRTs.js","./materials-CpbnwSL_.js","./slice-buildings-CY1NkzM-.js","./main-pool-lawn-D3EfS2Xq.js","./silvia-paving-CJN0AYky.js","./notes-tool-swCKbKa8.js","./notes-export-DINcO3pR.js","./play-notes-store-Z-gUJkMg.js","./notes-tool-C438SVc1.css","./catalog-DhWSfRuc.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-BwUjP_XU.js","./index-D4wxDM6C.js","./ground_plan_main_pool-D1xJKKPG.js","./dali_car_park_details-8vjf_iYK.js"])))=>i.map(i=>d[i]);
var Ih=Object.defineProperty;var Ah=(t,o,e)=>o in t?Ih(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var x0=(t,o,e)=>Ah(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as Mi,O as ge,P as Z0,Q as rt,R as S0,S as Co,T as p1,U as ol,s as _h,V as Te,W as nn,X as rs,Y as ao,K as Wa,Z as Gh,$ as ra,a0 as to,a1 as E1,a2 as wr,a3 as Th,a4 as qh,a5 as ki,a6 as qo,a7 as ca,m as Aa,a8 as Ln,a9 as zi,n as ro,aa as nl,ab as Qe,ac as o1,ad as Eh,ae as Dh,af as mt,ag as ia,ah as Zo,ai as so,aj as Si,ak as hc,al as u1,am as Xc,an as Hn,ao as sl,ap as Bn,aq as al,ar as jh,as as rl,at as Zc,au as Rh,av as Wh,aw as xr,ax as Ch,ay as Kc,az as Xe,aA as br,aB as $n,t as Lh,_ as dc}from"./middle_pool-TJzylxog.js";import{C as P0,V as Yo,a as tt,D as Fh,R as Pi,H as Ur,B as bo,F as Ie,O as Nh,S as Ii,M as K0,b as Ai,W as cl,L as S1,c as qe,d as Ve,U as Jc,e as Vh,f as Bh,N as $h,g as Uh,P as Oh,h as Hh,i as Yh,j as X0,I as Ko,k as Xh,l as Zh,m as Kh,n as Jh,o as Cs,p as il,q as ll,r as Qh,s as t5,t as xo,G as uo,u as D1,v as Ki,w as _i,x as Ds,Q as bn,y as Kn,z as e5,A as o5,E as Gi,J as Po,K as gs,T as yr,X as Sn,Y as Mr,Z as Or,_ as n5,$ as Ji,a0 as es,a1 as dn,a2 as s5,a3 as hl,a4 as js,a5 as Qc,a6 as Ss,a7 as dl,a8 as a5,a9 as r5,aa as c5,ab as i5,ac as l5,ad as h5}from"./materials-Dzxww79S.js";import{c as Go,d as Yn,a as No,b as Hr,t as d5,e as oa,p as f5,f as fc,g as Ps,l as Qi,h as p5,i as hr,m as u5}from"./notes-tool-swCKbKa8.js";import{a as m5}from"./asset-DmZE65Zp.js";import{b as v5}from"./play-notes-store-Z-gUJkMg.js";import{m as g5,r as w5,b as t2,a as x5}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-DINcO3pR.js";const $o={axis:Mi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ye={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ge.end,stoneFrom:ge.across[0]}},e2={along:8*ye.ramp.pitch-ye.gate,across:2*ye.ramp.pitch-(ye.ramp.crossPhase+1.5*ye.ramp.pitch)},h0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:o2,apron:pc,lane:uc}=$o,fl=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${o2.along.map(h0)}));
  vec2 d = p - vec2(${o2.origin.map(h0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${h0($o.crossing)};
  pitch = apron ? ${h0(pc.pitch)} : ${h0(uc.pitch)};
  edge = (apron ? ${h0(pc.edge)} : ${h0(uc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${h0($o.slot)} : ${h0($o.crossing)}),
              w.y + (apron ? ${h0(pc.crossPhase)} : ${h0(uc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${h0($o.slot)}) < ${h0($o.slotHalfBand)}
      || abs(w.x-${h0($o.crossing)}) < ${h0($o.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:n2,ramp:b5,porch:s2}=ye,y5=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${h0(n2.phase)},0.);
  vec2 landing = (p + vec2(${h0(e2.along)},${h0(e2.across)}))
                  * (${h0(n2.pitch)}/${h0(b5.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${h0(s2.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${h0(s2.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Yr=`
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
`,Ks=Z0($o.axis.origin,$o.axis.along),rn=(t,o)=>S0(Ks,t,o),ve=(t,o)=>rt(Ks,t,o),pl=30,M5=Z0(Go.foot,[Go.toward[0]-Go.foot[0],Go.toward[1]-Go.foot[1]]),Ti=t=>rt(M5,pl,-t),Xr=rn(...Ti(0))[0],Ca=[[2,.85],[6.4,.95],[$o.slot,.57],[$o.crossing,.57],[Xr,.6]];function _a(t){for(let o=1;o<Ca.length;o++){const[e,s]=Ca[o-1],[r,n]=Ca[o];if(t<=r)return s+(n-s)*Math.max(0,(t-e)/(r-e))}return .6}function k5(t,o){const[e,s]=rn(t,o);return e>=2&&e<Xr&&Math.abs(s)<1.15?_a(e):void 0}function z5(t,o){const[e,s]=rn(t,o);return e>=2.2&&e<Xr+.35&&Math.abs(s)<(e<=11.45?.78:.69)}function ti(t,o){const[e,s]=rn(t,o);return e<25.6&&Math.abs(s)<2.3}function S5(t,o){const[e,s]=rn(t,o);return e>14&&e<25.7&&s>0&&s<2.25}function P5(t,o){const[e,s]=rn(t,o);return s>0&&s<1.25&&(Math.abs(e-17.48)<.93&&s>.67||Math.abs(e-22.83)<.86&&s>.54)}function Jo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,s)=>{e.length=o[s]})}const Is={x:-170.47,z:63.99,turn:-45,soil:.6};function ul(){const t=Mi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const ml=-.54,en=t=>t+ml,Io={x0:-125,x1:36,z0:-86,z1:103},I5={x0:-124,x1:-14,z0:-84,z1:52},A5={x0:-56,x1:36,z0:4,z1:104},[kr,m1]=Co.wall.points,n1=Math.hypot(m1[0]-kr[0],m1[1]-kr[1]),Ho=Z0(m1,[m1[0]-kr[0],m1[1]-kr[1]]);function He(t,o){return rt(Ho,t,-o)}function P1(t,o){const[e,s]=S0(Ho,t,o);return[e,-s]}const mc=p1.frame.origin,a2=p1.frame.toward,Rs=Z0(mc,[a2[0]-mc[0],a2[1]-mc[1]]);function os(t,o){return rt(Rs,t,o)}function _5(t,o){return S0(Rs,t,o)}const Zr=t=>{const o=ol.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},La=ol.mainParkingRing,zr=Zr("picasso"),I1=Zr("picasso-beach-lane"),Gs=Zr("picasso-access"),Sr=Zr("bolivia"),v1=I1[0],Pr=I1[I1.length-1],Ga=Math.hypot(Pr[0]-v1[0],Pr[1]-v1[1]),Ta=Z0(v1,[Pr[0]-v1[0],Pr[1]-v1[1]]);function In(t,o){return rt(Ta,t,-o)}function vl(t,o){const[e,s]=S0(Ta,t,o);return[e,-s]}const Fa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],jn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ir=Co.island.centre,gl=Co.island.radius,r2=Math.atan2(-Rs.cz,-Rs.cx),c2=Math.atan2(-Ho.az,-Ho.ax),[vc,i2]=Co.centreRow.points,ei=Z0(vc,[i2[0]-vc[0],i2[1]-vc[1]]),G5=Math.atan2(ei.az,ei.ax),[gc,l2]=Co.southRow.points,T5=Z0(gc,[l2[0]-gc[0],l2[1]-gc[1]]),wl=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,s]=os(t,.35);return{id:`west-n-${o}`,x:e,z:s,angle:r2,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,s]=os(t,.35);return{id:`west-s-${o}`,x:e,z:s,angle:r2,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[s,r]=rt(ei,t,e?-2.4:2.4);return{id:`centre-${o}`,x:s,z:r,angle:G5+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:c2,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:c2,length:3.9,width:1.72,height:1.46,seed:.78}],A1=Yn.centreRowPalms.items.map(t=>t.at),q5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],E5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],D5=No.parterre.corners,oi=rs.mouth.bollard;function gt(t,o){let e=_h(t,o)+ml;const[s,r]=rn(t,o);if(s>=122&&s<=130&&Math.abs(r)<=4){const n=ao((128-s)/5,0,1);e=e+(-.27-e)*n*ao((4-Math.abs(r))/1.5,0,1)}return e}function j5(t,o){const[e,s]=rn(t,o);return!!(e>=123&&e<=143&&Math.abs(s)<=5.5||t>=Io.x0&&t<=Io.x1&&o>=Io.z0&&o<=Io.z1&&(Te(t,o,La)||Te(t,o,Fa)||Te(t,o,jn)||nn(t,o,Gs)<=5.5||nn(t,o,zr)<=7.5||nn(t,o,I1)<=6.5||nn(t,o,Sr)<=6))}function R5(t,o){if(!j5(t,o))return;let e=gt(t,o);const[s,r]=P1(t,o);if(s>=-.8&&s<=27){const f=s>=2&&s<=10.2?-2.4:0,l=s>=14?2.6:1.65;r>=f&&r<=l&&(e+=.12*ao((27-s)/2.2,0,1))}const[n,a]=vl(t,o);if(n>=0&&n<=Ga&&a>=-2.95&&a<=-1.65&&(e+=.12),Te(t,o,jn)){const[,f]=S0(T5,t,o);if(f>=1.95&&f<=3.25)e+=.28*ao((f-1.95)/1.3,0,1);else if(f>3.25){const l=ao((f-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function W5(t,o,e=.28){for(const s of wl){const r=t-s.x,n=o-s.z,a=Math.cos(s.angle),f=Math.sin(s.angle),l=r*a+n*f,p=-r*f+n*a;if(Math.abs(l)<s.length*.5+e&&Math.abs(p)<s.width*.5+e)return!0}return!1}function C5(t,o){if(t<Io.x0||t>Io.x1||o<Io.z0||o>Io.z1)return!1;let e=!1;const[s,r]=rn(t,o);s>=122.3&&s<=141.5&&Math.abs(r)<(s<134?.68:1.55)&&(e=!0),!e&&nn(t,o,Gs)<=.85&&(e=!0),!e&&(Te(t,o,La)||Te(t,o,Fa))&&(e=!0),!e&&Te(t,o,jn)&&(e=!0),!e&&(nn(t,o,Sr)<=2.3||nn(t,o,zr)<=2.75)&&(e=!0);const[n,a]=vl(t,o);if(!e&&n>=-1.5&&n<=Ga+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[f,l]=P1(t,o);if(f>=-n1-.25&&f<=.35&&Math.abs(l)<.45)return!1;const[p,m]=_5(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-Ir[0],o-Ir[1])<gl+.35)return!1;for(const[i,c]of A1)if(Math.hypot(t-i,o-c)<.85)return!1;if(Te(t,o,q5)||Te(t,o,E5)||Te(t,o,D5)||W5(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-i,u=o-c,h=d*Ho.ax+u*Ho.az,g=-d*Ho.az+u*Ho.ax;if(Math.abs(h)<.78+.28&&Math.abs(g)<.56+.28)return!1}return!(Math.hypot(t-oi[0],o-oi[1])<.48)}const g1=93.6,s1=g1-Hr.end,ue=-.27,a1=-Hr.across[0],Xs=Hr.risers.map(t=>g1-t),qa=71.7,Na=123;function Sa(t,o){return o<a1?ue*Xs.filter(e=>t>e).length/Xs.length:ue*ao((t-s1)/Hr.end,0,1)}function L5(t,o){const[e,s]=rn(t,o);return e>=qa&&e<=Na&&Math.abs(s)<=.95?Sa(e,s):e>=94.6&&e<=96.6&&s>=-2&&s<-.95?ue:R5(t,o)}function F5(t,o){const[e,s]=rn(t,o);return e>=64&&e<=Na+.25&&Math.abs(s)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&s>-1.76&&s<0||C5(t,o)}function wc(t,o){const[e,s]=ve(t,o);return{x:e,z:s}}const N5=[[26,-.45,1.5],[29.7,-.45,1.5]],ws=Z0(Wa.center,Wa.forward),ns=(t,o)=>rt(ws,t,o),xl=(t,o)=>S0(ws,t,o),{beds:V5,openings:B5,doorway:xc,paving:ni}=Gh,si=[...ni.sections,...N5],Va=si.slice(1).flatMap(([t,o,e],s)=>{const[r,n,a]=si[s];return r<t?[{a:r,b:t,l:n,r:o,t:a,s:e}]:[]});function h2(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,s]=xl(t,o),r=.23;if(e<-7.6||e>si.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(s)<Wa.opening/2-r;const n=Va.find(f=>e<=f.b),a=(e-n.a)/(n.b-n.a);return s>n.l+(n.r-n.l)*a+r&&s<n.t+(n.s-n.t)*a-r}const bl=B5.map(t=>{const[o,e]=t.facade,s=e[0]-o[0],r=e[1]-o[1],n=Z0(o,[s,r]);return{...t,frame:n,mid:Math.hypot(s,r)*t.at}}),co=Z0([...ye.origin],[...ye.along]),Ke=ye.end,r1=[0,10,18,20.78,22.212226,23.61,29.5,Ke],Xo=t=>-.88552083*Math.max(0,(t-29.5)/(Ke-29.5)),Fn=(t,o=0)=>rt(co,t,o+Xo(t)),bc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ye.gate-ye.ramp.end)/13.2];function Ge(t){const o=Math.max(1,r1.findIndex(e=>e>=t));return bc[o-1]+(bc[o]-bc[o-1])*(t-r1[o-1])/(r1[o]-r1[o-1])}function Kr(t,o){const[e,s]=S0(co,t,o);return[e,s-Xo(e)]}function $5(t,o){const[e,s]=Kr(t,o);if(Math.abs(e-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(e>=-1e-7&&e<=Ke&&Math.abs(s)<=1)return Ge(e)}function U5(t,o){const[e,s]=Kr(t,o);if(!(e<-.5||e>Ke||Math.abs(s)>1.5))return Math.abs(e-22.212226)<.77&&s<-.74?!0:e>=-1e-7&&Math.abs(s)<(e>Ke-.45?.61:.77)}const O5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,s])=>[[t,e],[o,e],[o,s],[t,s]].map(([r,n])=>rt(co,r,n)));function H5(t,o){const[e,s]=S0(co,t,o);return e>11&&e<34.6&&s>-4.2&&s<5.4}const Y5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,s,r])=>{const[n,a]=Fn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:n,z:a,yaw:Number(e),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),X5=[{s:11.45,c:-2.34,y:2.29,nx:-co.ax,nz:-co.az},{s:26.68,c:1.04,y:2.03,nx:-co.cx,nz:-co.cz}].map(({s:t,c:o,y:e,nx:s,nz:r})=>{const[n,a]=rt(co,t,o);return{x:n,y:e,z:a,nx:s,nz:r,w:.69,text:"CALLE EVA"}}),c1={x0:-186,x1:-117,z0:10,z1:126},Z5={x0:-250,x1:-100,z0:-20,z1:140},K5=36.4552,J5=-5.05,[Q5,t3]=ns(-1.45,0),[e3,o3]=ns(12,.14),qi=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Y5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...wc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...wc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...wc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Q5,z:t3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:e3,z:o3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function n3(t){if(!t)return null;const o=t.toUpperCase();return qi.find(e=>e.id===o)??null}const zs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},V1={grain:.019,halo:.032,fringe:0,distort:.103},d2={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function s3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),s=r=>{const n=t.get(r);return n?Number(n):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in zs?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:s("w"),h:s("h"),debug:t.get("debug")}}const Za=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function B1(){const t=new Fh(new Uint16Array(4),1,1,1);return t.format=Pi,t.type=Ur,t.needsUpdate=!0,t}const oe={uTime:{value:0},uSunDir:{value:new tt(0,1,0)},uSunColor:{value:new P0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new P0(.8,.6,.4)},uSkyZenith:{value:new P0(.1,.2,.4)},uSkyMid:{value:new P0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new P0(1,.5,.2)},uSkyGround:{value:new P0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:B1()},uProbeB:{value:B1()},uProbeC:{value:B1()},uProbeD:{value:B1()},uProbeOrigin:{value:new tt(0,0,0)},uProbeSize:{value:new tt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Yo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Yo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Yo(0,0,-100,1))},uGroundBounce:{value:new P0(.25,.14,.08)},uSkyWarm:{value:0}},Ei=new bo;Ei.setAttribute("position",new Ie([-1,-1,0,3,-1,0,-1,3,0],3));Ei.setAttribute("uv",new Ie([0,0,2,0,0,2],2));const a3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",j1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,r3=new Nh(-1,1,1,-1,0,1),yl=new Ii,Di=new K0(Ei,void 0);Di.frustumCulled=!1;yl.add(Di);function Tn(t,o,e={}){return new Ai({vertexShader:a3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qn(t,o,e){Di.material=o,t.setRenderTarget(e),t.render(yl,r3)}function Nn(t,o,e={}){return new cl(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Ur,format:Pi,minFilter:S1,magFilter:S1,depthBuffer:!1,generateMipmaps:!1,...e})}const c3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${j1}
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
}`,i3=`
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
}`;class l3{constructor(o,e){x0(this,"rt");x0(this,"tmp");x0(this,"gtao");x0(this,"blur");x0(this,"frame",0);this.rt=Nn(o,e,{type:Jc}),this.tmp=Nn(o,e,{type:Jc}),this.gtao=Tn(c3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ve},uProj:{value:new Ve},uRes:{value:new qe(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Tn(i3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new qe(1/o,1/e)},uProjInv:{value:new Ve}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,s,r){const n=this.gtao.uniforms;n.tDepth.value=s,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,qn(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),qn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const h3=`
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
}`,d3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class f3{constructor(o,e){x0(this,"down",[]);x0(this,"up",[]);x0(this,"downMat");x0(this,"upMat");x0(this,"levels",5);this.downMat=Tn(h3,{tSrc:{value:null},uTexel:{value:new qe},uClamp:{value:40}}),this.upMat=Tn(d3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new qe},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const r=Math.pow(2,s+1);this.down.push(Nn(o/r,e/r)),this.up.push(Nn(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,s,r){let n=e,a=s,f=r;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/a,1/f),qn(o,this.downMat,this.down[v]),n=this.down[v].texture,a=this.down[v].width,f=this.down[v].height;let l=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/m),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,qn(o,this.upMat,this.up[v]),l=this.up[v].texture,p=this.up[v].width,m=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const p3=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${j1}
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
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
    float dep = texture2D(tDepth, vUv).r;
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
    float dep2 = texture2D(tDepth, vUv).r;
    float z2 = -perspectiveDepthToViewZ(dep2, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  gl_FragColor = vec4(c, 1.0);
}`,u3=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${j1}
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
  vec3 raw = texture2D(tHdr, uv).rgb;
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
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  if (uCourt > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, uCourt) * exp2(1.55 * uCourt * sunlit);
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
  outc *= mix(fall, 1.0, uCourt);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,m3=`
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
}`;class v3{constructor(o,e){x0(this,"merged");x0(this,"ldr");x0(this,"fxaa");x0(this,"merge");x0(this,"comp");this.merged=Nn(o,e,{generateMipmaps:!0,minFilter:Vh}),this.ldr=Nn(o,e,{type:Jc}),this.fxaa=Tn(m3,{tSrc:{value:null},uRes:{value:new qe(o,e)}}),this.merge=Tn(p3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new qe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Yo(0,0,0,0)},uGRes:{value:new qe(o,e)}}),this.comp=Tn(u3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new qe(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:V1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:V1.halo},uFringe:{value:V1.fringe},uDistort:{value:V1.distort},uAutoExp:{value:1},uSunUV:{value:new tt},uSunCol:{value:new P0},uFlare:{value:1},uGlare:{value:new tt},uWarm:oe.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,s,r){this.merge.uniforms.uHazeCol.value.set(o,e,s,r)}mergeInputs(o,e,s,r,n,a,f,l,p){const m=this.merge.uniforms;m.tDepth.value=f??null,l&&(m.uNear.value=l.near,m.uFar.value=l.far),p&&m.uShaftRes.value.copy(p),m.tColor.value=e,m.tG.value=s,m.tAO.value=r,m.tShaft.value=n,m.tSSR.value=a,m.uAO.value=r?1:0,m.uShaft.value=n?1:0,m.uSSR.value=a?1:0,qn(o,this.merge,this.merged)}finish(o,e,s,r,n){const a=this.comp.uniforms;a.uSunUV.value.copy(n.sunUV),a.uSunCol.value.copy(n.sunCol),a.uFlare.value=n.flare,n.glare?a.uGlare.value.copy(n.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=s,a.tExp.value=r,a.tG.value=n.gbuf,a.uCourt.value=n.court,a.uEV.value=n.ev,a.uBodycam.value=n.bodycam,a.uSharp.value=n.sharp,a.uGrain.value=n.grain,a.uTime.value=n.time,a.uTone.value=n.tone,a.uAutoExp.value=n.auto?1:0,qn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,qn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const g3=`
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
}`;class w3{constructor(){x0(this,"a",Nn(1,1));x0(this,"b",Nn(1,1));x0(this,"mat");x0(this,"first",1);this.mat=Tn(g3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new qe(1,1)}})}get texture(){return this.a.texture}render(o,e,s,r,n,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(n,.1),f.uFirst.value=this.first,f.uSize.value.set(s,r),this.first=0,qn(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Oe={segments:24,rectangles:8,mats:4,air:4};function Ba(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ua(t){return{value:Array.from({length:t},()=>new Yo(0,0,0,0))}}function $1(t,o){const e=new Map;for(const s of t){if(!s.id||e.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);e.set(s.id,s)}return e}function x3(t){const o=$1(t,"section"),e=new Map;let s=0,r=0,n=0;for(const g of o.values()){e.set(g.id,$1(g.lanes,g.id+" lane")),$1(g.rectangles,g.id+" rectangle"),$1(g.mats,g.id+" mat");for(const x of g.lanes){if(x.pts.length<2)throw Error(`Empty lane ${g.id}/${x.id}`);s+=x.pts.length-1}r+=g.rectangles.length,n+=g.mats.length}Ba("lane segments",s,Oe.segments),Ba("rectangles",r,Oe.rectangles),Ba("mats",n,Oe.mats);const a=ua(Oe.segments),f=ua(Oe.segments),l=ua(Oe.rectangles),p=ua(Oe.rectangles),m=ua(Oe.rectangles),v=ua(Oe.mats),i={value:new Yo(0,0,0,0)};let c=0,d=0,u=0;for(const g of o.values()){const x=e.get(g.id);for(const b of[...x.keys()].sort()){const y=x.get(b);let z=0;for(let S=1;S<y.pts.length;S++){const[w,M]=y.pts[S-1],[k,I]=y.pts[S],A=Math.hypot(k-w,I-M);if(!(A>0&&Number.isFinite(A)&&y.hw>0))throw Error(`Invalid segment ${g.id}/${b}/${S-1}`);a.value[c].set(w,M,k,I),f.value[c++].set(y.hw,y.front,z,y.kind),z+=A}}for(const b of g.rectangles)l.value[d].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),p.value[d].set(b.a0,b.a1,b.c0,b.c1),m.value[d++].set(b.kind,b.y,0,0);for(const b of g.mats)v.value[u].set(b.x,b.z,b.along,b.angle),i.value.setComponent(u++,b.across)}function h(g,x,b){var z,S;const y=(S=(z=e.get(g))==null?void 0:z.get(x))==null?void 0:S.pts;if(!(y!=null&&y[b])||!y[b+1])throw Error(`Missing paving axis ${g}/${x}/${b}`);return{value:new Yo(...y[b],...y[b+1])}}return{segment:h,uniforms:{uLaneA:a,uLaneB:f,uRectA:l,uRectB:p,uRectC:m,uMatA:v,uMatAcross:i}}}const b3=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Oe.air}]; uniform vec4 uAirB[${Oe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${j1}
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
  for (int i = 0; i < ${Oe.air}; i++) {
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
  for (int i = 0; i < ${Oe.air}; i++) {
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
}`;class y3{constructor(o,e,s,r){x0(this,"rt");x0(this,"mat");x0(this,"frame",0);x0(this,"invVP",new Ve);Ba("shaft air boxes",r.length,Oe.air),this.rt=Nn(o,e);const n=Array.from({length:Oe.air},()=>new Yo),a=Array.from({length:Oe.air},()=>new Yo);r.forEach((f,l)=>{n[l].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[l].set(f.ax,f.az,f.density,f.height)}),this.mat=Tn(b3,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ve},uCam:{value:new tt},uSunDir:{value:new tt},uSunColor:{value:new P0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:a}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n,a){const f=r.shadow.map;if(!f)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=f.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(n),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=a,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,qn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const M3=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${j1}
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
}`;class k3{constructor(o,e,s){x0(this,"rt");x0(this,"mat");x0(this,"frame",0);this.rt=Nn(o,e),this.mat=Tn(M3,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ve},uProjInv:{value:new Ve},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n){const a=this.mat.uniforms;a.tColor.value=s,a.tDepth.value=r,a.tG.value=n,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,qn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const z3=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class S3{constructor(o,e){x0(this,"renderer");x0(this,"sceneRT");x0(this,"width",2);x0(this,"height",2);x0(this,"preset",zs.balanced);x0(this,"caps");x0(this,"ao",null);x0(this,"shafts",null);x0(this,"ssr",null);x0(this,"bloom");x0(this,"exposure",new w3);x0(this,"comp");x0(this,"debugMat",Tn(z3,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));x0(this,"airs",[]);x0(this,"sun",null);x0(this,"sunColor",new P0(1,1,1));x0(this,"shaftGain",1);x0(this,"flare",1);x0(this,"glareWorld",null);x0(this,"glareAmt",0);x0(this,"glareV",new tt);x0(this,"hazeDensity",.03);x0(this,"hazeScale",1.1);x0(this,"preRender",[]);x0(this,"debug",null);x0(this,"fixedExposure",null);x0(this,"viewEV",0);x0(this,"sunUV",new tt);x0(this,"sunTmp",new tt);x0(this,"camera",null);x0(this,"shaftResV",new qe(1,1));this.settings=e;const s=new Bh({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=$h,s.outputColorSpace=Uh,s.shadowMap.enabled=!0,s.shadowMap.type=Oh,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const r=s.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=oe.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,s,r=1){let n=o*s,a=e*s;const f=this.preset.maxPixels,l=Math.min(1,Math.sqrt(f/(n*a)))*r;n=Math.max(2,Math.round(n*l)),a=Math.max(2,Math.round(a*l)),!(n===this.width&&a===this.height&&this.sceneRT)&&(this.width=n,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1),this.build())}build(){var p,m,v,i;const o=this.width,e=this.height,s=this.preset,r=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const n=new Hh(o,e);n.type=Yh,this.sceneRT=new cl(o,e,{type:Ur,format:Pi,count:2,samples:r,minFilter:S1,magFilter:S1,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((m=this.ao)==null||m.dispose(),this.ao=null,s.gtao!=="off"){const[c,d]=a(s.gtao==="half"?.5:1);this.ao=new l3(c,d)}(v=this.shafts)==null||v.dispose();const[f,l]=a(s.rayScale);if(this.shafts=new y3(f,l,s.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,s.ssr!=="off"){const[c,d]=a(s.ssr==="half"?.5:1);this.ssr=new k3(c,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new f3(o,e),this.comp?this.comp.resize(o,e):this.comp=new v3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,s){const r=this.renderer,n=this.settings();for(const i of this.preRender)i(r,o,e);this.camera=e,oe.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&n.ao&&(this.ao.render(r,e,a,l),p=this.ao.rt.texture);let m=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let v=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,f,a,l),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,f,l,p,m,v,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,n),r.setRenderTarget(null)}finishFrom(o,e,s){var f;const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let p=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(p=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(p=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(p=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(p=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(p=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(p=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(p=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=p,qn(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),p=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new tt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&this.sunUV.set(p.x*.5+.5,p.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),p=this.glareWorld.clone().sub(this.camera.position),m=new tt(0,0,-1).applyQuaternion(this.camera.quaternion);p.dot(m)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const n=(f=this.camera)==null?void 0:f.position,a=n&&s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null?1-X0.smoothstep(Math.hypot(n.x+151.8,n.z-58.4),3.1,7):0;this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:a,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:e.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const s=this.renderer,r=this.settings();for(const v of this.preRender)v(s,o,e);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const n=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,e,n,f),l=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,e,n,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let m=null;return this.ssr&&r.reflections&&(this.ssr.render(s,e,a,n,f),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,a,f,l,p,m,n,e,this.shaftRes()),this.comp.merged.texture}}const Rn=Math.PI/180;function P3(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Rn,f=(n+1.915*Math.sin(a)+.02*Math.sin(2*a))*Rn,l=(23.439-4e-7*r)*Rn,p=Math.asin(Math.sin(l)*Math.sin(f)),m=Math.atan2(Math.cos(l)*Math.sin(f),Math.cos(f)),i=((280.46061837+360.98564736629*r)%360+e)*Rn-m,c=o*Rn,d=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(i),u=Math.asin(d),h=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:u/Rn,azimuth:(h/Rn%360+360)%360}}function I3(t){const o=t.elevation*Rn,e=t.azimuth*Rn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function A3(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Rn)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const _3={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ea={el:NaN,az:NaN},As={el:NaN,az:NaN};function f2(t){const o=_3[t],e=P3(new Date(o.when),K5,J5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(As.el)&&Number.isFinite(As.az)&&(e.elevation=As.el,e.azimuth=As.az),Number.isFinite(Ea.el)&&(e.elevation=Ea.el),Number.isFinite(Ea.az)&&(e.azimuth=Ea.az);const s=I3(e),r=new tt(s[0],s[1],s[2]).normalize(),n=A3(t==="golden"?Math.min(e.elevation,oe.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new P0(n[0],n[1],n[2]);return oe.uSunDir.value.copy(r),oe.uSunColor.value.copy(a),oe.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),oe.uSkyHorizon.value.setRGB(...o.horizon),oe.uSkyMid.value.setRGB(...o.mid),oe.uSkyZenith.value.setRGB(...o.zenith),oe.uSkyGlow.value.setRGB(...o.glow),oe.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const G3=`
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
}`,T3=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,p2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${G3}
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
}`;function u2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const s=t?p2:p2.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ai({vertexShader:T3,fragmentShader:s,defines:e,uniforms:{uSunDir:oe.uSunDir,uSunColor:oe.uSunColor,uSkyHorizon:oe.uSkyHorizon,uSkyMid:oe.uSkyMid,uSkyGain:t?oe.uSkyGain:{value:1},uExpTex:oe.uExpTex,uSkyZenith:oe.uSkyZenith,uSkyGlow:oe.uSkyGlow,uSkyGround:oe.uSkyGround,uSkyWarm:oe.uSkyWarm,uDisc:{value:60}},side:Jh,depthWrite:!1,depthTest:!1,toneMapped:!1})}class q3{constructor(o){x0(this,"dome");x0(this,"cubeRT");x0(this,"cubeCam");x0(this,"capScene",new Ii);x0(this,"pmrem");x0(this,"envRT",null);this.renderer=o;const e=new Ko(1,3);this.dome=new K0(e,u2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new K0(e,u2(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Xh(128,{type:Ur,generateMipmaps:!1}),this.cubeCam=new Zh(.1,10,this.cubeRT),this.pmrem=new Kh(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class F0{constructor(){x0(this,"pos",[]);x0(this,"nor",[]);x0(this,"uv",[]);x0(this,"idx",[]);x0(this,"seeds",[]);x0(this,"seed",0);x0(this,"extra",{});x0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,s,r,n){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(s,r),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const l=this.extraSize[f],p=n&&n[f]?n[f]:new Array(l).fill(0);for(let m=0;m<l;m++)this.extra[f].push(p[m])}return a}tri(o,e,s){this.idx.push(o,e,s)}quad(o,e,s,r,n=0,a=0,f){const l=Ua(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),v=this.vertex(o,l,n,a,f),i=this.vertex(e,l,n+p,a,f),c=this.vertex(s,l,n+p,a+m,f),d=this.vertex(r,l,n,a+m,f);this.tri(v,i,c),this.tri(v,c,d)}quadUV(o,e,s,r,n,a,f,l){const p=Ua(o,e,r),m=this.vertex(o,p,n[0],n[1]),v=this.vertex(e,p,a[0],a[1]),i=this.vertex(s,p,f[0],f[1]),c=this.vertex(r,p,l[0],l[1]);this.tri(m,v,i),this.tri(m,i,c)}box(o,e,s,r,n,a){this.quad([o,e,a],[r,e,a],[r,n,a],[o,n,a],o,e),this.quad([r,e,s],[o,e,s],[o,n,s],[r,n,s],-r,e),this.quad([r,e,a],[r,e,s],[r,n,s],[r,n,a],a,e),this.quad([o,e,s],[o,e,a],[o,n,a],[o,n,s],-s,e),this.quad([o,n,a],[r,n,a],[r,n,s],[o,n,s],o,-a),this.quad([o,e,s],[r,e,s],[r,e,a],[o,e,a],o,s)}obox(o,e,s,r,n,a,f,l){const p=-r,m=s,v=n/2,i=a/2,c=(b,y)=>[o+s*b+p*y,e+r*b+m*y],d=c(-v,-i),u=c(v,-i),h=c(v,i),g=c(-v,i),x=(b,y)=>this.quad([b[0],f,b[1]],[y[0],f,y[1]],[y[0],l,y[1]],[b[0],l,b[1]],0,f);x(u,d),x(h,u),x(g,h),x(d,g),this.quad([d[0],l,d[1]],[g[0],l,g[1]],[h[0],l,h[1]],[u[0],l,u[1]],0,0)}horizontal(o,e,s=!0,r,n=[]){const a=[...o];for(const i of n)a.push(...i);const f=o.map(i=>new qe(i[0],i[1])),l=n.map(i=>i.map(c=>new qe(c[0],c[1]))),p=Cs.triangulateShape(f,l),m=s?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const i of a){const c=r?r(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],m,c[0],c[1])}for(const i of p){const c=a[i[0]],d=a[i[1]],u=a[i[2]];(d[0]-c[0])*(u[1]-c[1])-(d[1]-c[1])*(u[0]-c[0])<0===s?this.tri(v+i[0],v+i[1],v+i[2]):this.tri(v+i[0],v+i[2],v+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+e)}build(){const o=new bo;o.setAttribute("position",new Ie(this.pos,3)),o.setAttribute("normal",new Ie(this.nor,3)),o.setAttribute("uv",new Ie(this.uv,2)),o.setAttribute("aSeed",new Ie(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ie(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new il(this.idx,1):new ll(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Ua(t,o,e){const s=o[0]-t[0],r=o[1]-t[1],n=o[2]-t[2],a=e[0]-t[0],f=e[1]-t[1],l=e[2]-t[2];let p=r*l-n*f,m=n*a-s*l,v=s*f-r*a;const i=Math.hypot(p,m,v)||1;return p/=i,m/=i,v/=i,[p,m,v]}const E3=`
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
`,D3=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function ji(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",s=to.awnings.find(c=>c.id===e),r=E1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[n,a]=t?[...s.wall].reverse():s.wall,f=a[0]-n[0],l=a[1]-n[1],p=Math.hypot(f,l),m=r+s.height+s.drop,v=t||o?s.depth:Math.min(1.85,s.depth),i=m-s.drop*v/s.depth;return{start:`vec2(${n.map(h0).join(",")})`,along:`vec2(${h0(f/p)},${h0(l/p)})`,width:h0(p),top:h0(m),reach:h0(v),lip:h0(i)}}const ma=ji(!0),va=ji(!1),Wn=ji(!1,!0),j3=`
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
  vec2 start = west ? ${ma.start} : (porch ? ${Wn.start} : ${va.start});
  vec2 along = west ? ${ma.along} : (porch ? ${Wn.along} : ${va.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ma.width} : (porch ? ${Wn.width} : ${va.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ma.top} : (porch ? ${Wn.top} : ${va.top});
  float lip = west ? ${ma.lip} : (porch ? ${Wn.lip} : ${va.lip});
  float reach = west ? ${ma.reach} : (porch ? ${Wn.reach} : ${va.reach});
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
`,R3=`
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
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  // IMG_2974 and IMG_3170 show the open approach between fork and gate.
  // At low sun the lane and lawn estimates overlap here. Scale both
  // by the light reaching level ground, allowing for diffuse sky.
  // The sky fraction is estimated. Restore lane lighting past the gate.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  float groundReturn = mix(1.,.22+.78*max(0.,uSunDir.y),lowSun);
  // Outside the gate, use distance from the paving for the return
  // across the grass and up the plaster. The narrow lane's straight
  // edges would otherwise project a bright column onto the houses.
  float pastGate = smoothstep(10.84,13.,station);
  float openGate = lowSun*smoothstep(2.25,5.,station)*(1.-pastGate);
  float gateRadius2 = lateral*lateral + vPWorld.y*vPWorld.y;
  float gateSpread = (1.-smoothstep(25.,49.,gateRadius2))/(1.+.22*gateRadius2);
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *mix(1.-smoothstep(2.1,2.85,lateral),gateSpread,openGate)
    *(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  lane *= mix(groundReturn,1.,pastGate);
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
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
    vec2 footPos = vec2(${Go.foot.join(",")});
    vec2 climb = normalize(vec2(${Go.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Go.foot.join(",")});
      vec2 up = normalize(vec2(${Go.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${ra.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ra.axis.along.join(",")}));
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
  // Spread low-sun bounce across the fork instead of starting mid-path.
  // Stone, flush covers and turf share the ramp. Keep the deck clear.
  float fork = lowSun*smoothstep(-168.25,-166.95,vPWorld.x);
  float lawn = smoothstep(mix(2.8,.81,fork),mix(7.,6.4,fork),station)
    *(1.-smoothstep(9.8,11.2,station))
    *mix(1.-smoothstep(1.8,3.7,lateral),gateSpread,openGate)
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*groundReturn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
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
      vec2 axis = ${Wn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Wn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Wn.width},${Wn.width}+.10,along))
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
  // End the terrace return before the fork, rising patio and gateway.
  // The separate low-sun term on the approach already covers these.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float poolCoverage = (1.-smoothstep(-171.,-168.3,vPWorld.x))
    *(1.-smoothstep(24.,27.,vPWorld.z));
  #if defined(ELENA_CROSSING) || defined(ELENA_UNDERPLANT)
    // IMG_2974 and 3170. The fork beyond the gate sees open sky
    // between the lane and the pool. Estimate its diffuse contribution
    // only where the two existing returns leave a gap.
    if (station > -7. && station < 6. && lateral < 4.5) {
      float skyPatch = smoothstep(-7.,-3.,station)*(1.-smoothstep(1.,6.,station))
        *(1.-smoothstep(1.6,4.5,lateral))*(1.-smoothstep(1.25,3.5,vPWorld.y))
        *(1.-poolCoverage)*(1.-lawn)*(1.-inside);
      float lit = max(0.,nWorld.y);
      #ifdef ELENA_UNDERPLANT
        lit = .36 + .64*max(lit,-ps.trans*nWorld.y);
      #endif
      iblIrradiance += laneSky*skyPatch*lit*(3.8+4.2*groundReturn);
    }
  #endif
  if (poolCoverage > 0. && station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = poolCoverage*smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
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
      #if defined(ELENA_UNDERPLANT)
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
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
      float north = dot(rel,vec2(-axis.y,axis.x));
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
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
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
`;function E0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Qh({...o,clearcoat:1}):new t5(o);return e.shadowSide=xo,e.onBeforeCompile=s=>{if(s.uniforms.uTime=oe.uTime,s.uniforms.uWind=oe.uWind,s.uniforms.uSunDir=oe.uSunDir,s.uniforms.uSunColor=oe.uSunColor,s.uniforms.uBounce=oe.uBounce,s.uniforms.uProbeOn=oe.uProbeOn,s.uniforms.uProbeA=oe.uProbeA,s.uniforms.uProbeB=oe.uProbeB,s.uniforms.uProbeC=oe.uProbeC,s.uniforms.uProbeD=oe.uProbeD,s.uniforms.uProbeOrigin=oe.uProbeOrigin,s.uniforms.uProbeSize=oe.uProbeSize,s.uniforms.uPcss=oe.uPcss,s.uniforms.uFlash=oe.uFlash,s.uniforms.uCoverA=oe.uCoverA,s.uniforms.uCoverB=oe.uCoverB,s.uniforms.uGroundBounce=oe.uGroundBounce,s.uniforms.uSkyWarm=oe.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))s.uniforms[m]=t.uniforms[m];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${D3}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="leaves"||t.key==="bracts"?"vPSeed = fract((aSeed > 0. ? aSeed - 1. : float(gl_InstanceID)) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(s.vertexShader=s.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",n=r||t.key==="painted"||t.key==="timberDark"?j3:"";let a=s.fragmentShader;a=a.replace("#include <common>",`#include <common>
${E3}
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
      #endif`);const f=r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+R3;a=a.replace("#include <lights_fragment_maps>",f?`#define ${f}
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
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function s0(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Jn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function P(t,o,e){return o+(e-o)*t()}function Q0(t,o,e){const[s,r]=ve(t,o);return new tt(s,e,r)}const ze=t=>[t.x,t.y,t.z];function Bt(t,o,e,s,r=s,n=6){const a=e.clone().sub(o).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new tt(1,0,0):new tt(0,1,0)).normalize(),l=a.clone().cross(f),p=m=>f.clone().multiplyScalar(Math.cos(m*2*Math.PI/n)).addScaledVector(l,Math.sin(m*2*Math.PI/n));for(let m=0;m<n;m++){const v=p(m),i=p(m+1);if(n>=6&&s>=.01)for(const[c,d,u]of[[o,s,-1],[e,r,1]]){const h=ze(a.clone().multiplyScalar(u)),g=t.vertex(ze(c),h,0,0),x=b=>t.vertex(ze(c.clone().addScaledVector(b,d)),h,b.dot(f)*d,b.dot(l)*d);t.tri(g,x(u>0?v:i),x(u>0?i:v))}t.quad(ze(o.clone().addScaledVector(v,s)),ze(o.clone().addScaledVector(i,s)),ze(e.clone().addScaledVector(i,r)),ze(e.clone().addScaledVector(v,r)))}}const ds=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function Jr(t,o,e,s){function r(l,p,m){e(l,p,.005,.0015,3);const v=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+p.x*.9,d=i%2===0||o>=.75,u=.06+t()*.085,h=.023+t()*.025,g=.035+t()*.086,x=.045+t()*.075,b=v+.18*t();d&&s(l.clone().lerp(p,i/10),c,u,h,g,x,b)}if(m&&t()<.34)for(let i=0;i<6;i++)s(p,i*1.047,.044,.03,.055+t()*.029,.025,m)}function n(l,p,m,v,i=0){for(let c=0;c<8;c++){const d=c*2.4+p,u=l.clone().add(ds(d,v*.58,m*(.34+t()*.31)));e(l,u,.017,.006,5);for(let h=0;h<5;h++){const g=d+h*.91-1.82,x=u.clone().add(ds(g,v*(.34+t()*.45),m*(.08+t()*.35)));r(u,x,i)}}}function a(l,p,m,v){e(l,p,.026,.017),e(p,m,.018,.009);for(let i=0;i<8;i++){const c=m.clone().lerp(p,t()**2),d=c.clone().add(ds(2.4*i,.19+t()*.24,t()*.45-.12));e(c,d,.009,.004,4);for(let u=0;u<4;u++)r(d,d.clone().add(ds(u*1.57,.12+t()*.15,t()*.43-.22)),v)}}function f(l,p,m){e(l,p,.133,.085,9);for(const v of m)e(p,v,.078,.051,9);for(let v=0;v<13;v++){const i=m[v%m.length],c=i.clone().add(ds(v*2.4,.23+t()*.23,.04+t()*.2)),d=c.clone().add(ds(v*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,d,.03,.013);for(let u=0;u<12;u++){const h=d.clone().add(ds(u*2.4,.52,t()*.83-.31));e(d,h,.014,.004,4);for(let g=0;g<6;g++)r(h,h.clone().add(ds(g,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:n,tree:f}}const m2=new tt(0,1,0),U1=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function W3(t,o){const e=new uo;e.name="W1-planting";let s=s0(3090);const r=new F0,n=new F0,a=new F0;function f(h,g,x,b,y,z,S,w=2){const M=U1(g+Math.PI/2,1,0),k=U1(g,x,y);r.seed=S;const I=M.clone().multiplyScalar(8e-4);let A=[h.clone().sub(I),h,h.clone().add(I)];for(let q=1;q<=w;q++){const _=q/w,G=h.clone().addScaledVector(k,_).addScaledVector(m2,-z*_*_),T=b*(.035+.965*Math.sin(_*Math.PI)**.64),E=G.clone().addScaledVector(m2,-.24*T),R=[E.clone().addScaledVector(M,-T),G,E.clone().addScaledVector(M,T)];for(let D=0;D<2;D++)r.quadUV(ze(A[D]),ze(R[D]),ze(R[D+1]),ze(A[D+1]),[D/2,(q-1)/w],[D/2,_],[(D+1)/2,_],[(D+1)/2,(q-1)/w]);A=R}}const{climber:l,shrub:p,tree:m}=Jr(()=>s(),o,(h,g,x,b,y)=>{if(Bt(n,h,g,Math.max(x,.007),Math.max(b,.0035),y),y===5&&h.y<.69)for(let z=1;z<=6;z++)f(h.clone().lerp(g,z/7),z*2.4+g.z,.118,.052,.095,.064,.29)},(h,g,x,b,y,z,S)=>{const w=S>.7?.93:h.y>1.55?1.57:1.17;f(h,g,x*w,b*w,y,z*w,S)});for(let h=11.82;h<25.6;h+=.245+s()*.1)p(Q0(h,-1.31,.678),h,.59+.19*s(),.22);s=s0(4094428816);for(const[h,g,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const b=Q0(h,-1.76,.67);for(let y=-2;y<=2;y++){const z=b.clone().lerp(Q0(h+y*.38,-1.68,.69+g),.62),S=Q0(h+y*.43,-1.73+s()*.14,.67+g+s()*.37);l(b,z,S,x)}}s=s0(3092);for(let h=-3;h<=3;h++)l(Q0(28.25,-1.76,.68),Q0(28.25+h*.18,-1.8,1.46),Q0(28.25+h*.41,-1.69,1.87+.17*s()),.91);s=s0(3685289768);for(const h of[19.13,23.93,24.33]){const g=Q0(h,-1.4,1.43+s()*.35);Bt(n,Q0(h+.09,-1.39,.67),g,.038,.023);for(let x=0;x<23;x++)f(g,x*2.4,.3+s()*.25,.078,.26+s()*.48,.14+x*.04,.735,8)}s=s0(687629809);const v=Q0(7.5,-2.03,2.36);Bt(a,Q0(7.26,-1.85,1.37),v,.165,.121,9);for(let h=0;h<17;h++){const g=h*2.4,x=v.clone().add(U1(g,.48,.71-h*.056));Bt(n,v,x,.026,.015);for(let b=-8;b<=8;b++)f(x,g+b*.123,.69-.003*b*b,.047,.75-h*.044,.25+s()*.31,.33+s()*.29,4)}s=s0(2770714907);for(let h=6.57;h<8.82;h+=.31)p(Q0(h,-1.3,1.38),h,.19,.24,.81);s=s0(724199201);const i=Q0(11.84,-1.65,1.31);Bt(a,Q0(11.82,-1.54,.684),i,.14,.109,9);for(let h=0;h<19;h++){const g=h*2.4,x=.63+.15*s(),b=.95-.032*h;let y=i;for(let z=1;z<=20;z++){const S=z/20,w=i.clone().add(U1(g,x*S,b*S-.38*S*S));if(Bt(n,y,w,.009,.007,3),z>=3)for(const M of[-1,1])f(w,g+M*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);y=w}}s=s0(1164211280);for(const h of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(Q0(h,-1.53,.68),h,(h<14?1.51:.91)+.39*s(),.35,h<13?.81:.91);s=s0(3090);for(const h of[12.03,12.57,13.07,13.62,14.07])p(Q0(h,-1.43,.68),h,1.39+s()*.38,.29);s=s0(1925033327);const c=Q0(13.43,2.26,2.57);m(Q0(13.75,2.33,0),c,[Q0(13.04,2.37,3.15),Q0(13.79,2.13,2.96),Q0(13.39,1.76,3.34)]);const d=E0({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=xo;const u=new K0(r.build(),d);u.name="W1-garden",u.castShadow=u.receiveShadow=!0,e.add(u);for(const[h,g,x]of[["W1-bark",n,t.bark],["W1-palmBark",a,t.palmBark]]){const b=new K0(g.build(),x);b.name=h,b.castShadow=b.receiveShadow=!0,e.add(b)}return e.userData.dispose=()=>{e.removeFromParent();for(const h of e.children)h instanceof K0&&h.geometry.dispose();d.dispose()},e}const Ar=Z0(ve(0,0),[22.77,45.73]),Js=(t,o=0)=>rt(Ar,t,-o);function xs(t,o){const[e,s]=S0(Ar,t,o);return[e,-s]}const bs=t=>.85-.04*ao((t-2)/42,0,1),hs=[1.35,2.8],Oa=hs[0]-.38,_r=t=>{const o=ao((1.56-t)/.56,0,1);return hs[0]-(hs[0]-Oa)*o*o},Ml=(t,o)=>Ge(t)-.39*ao((o-1)/4.3,0,1);function C3(t,o){const[e,s]=xs(t,o);if(!(e<-2||e>53||s<-2.4||s>10.5)){if(e>44){const[r,n]=Kr(t,o);if(r>=_r(n)&&r<=hs[1]&&n>=1&&n<=5.3)return Ml(r,n);if(r<=0&&Math.abs(n)<=1)return bs(e)}if(s<=1.85||rn(t,o)[0]<=2&&e<2)return bs(e)}}function L3(t,o){const[e,s]=xs(t,o);if(e<-1.45||e>53||s<-1.83||s>10.5)return!1;if(e<47.75&&s<1.72)return!0;if(e<2){const[a,f]=rn(t,o);return a<2.35&&Math.abs(f)<.77}if(e<44)return!1;const[r,n]=Kr(t,o);return r<=.05&&Math.abs(n)<.76||r>_r(n)+.2&&r<hs[1]-.2&&n>.65&&n<5.05}const cs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],F3=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ri=t=>qh.find(o=>o.id===t),Re=Ri("north-pool-gateway-patio"),yn=Ri("north-pool-gateway-planter"),Ts=Ri("north-pool-gateway-west-bed"),no=Re.rise,v2=Re.face.thickness,yc=t=>(t.face.height??t.rise)+t.face.coping.height,R1=wr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,i1=t=>qo(t.outline)>0?1:-1,W1=(t,o)=>ki(t,o),Mn=Th(Re)[0],xn=Z0(Mn.foot,Mn.up),Qn={r:.14,across:Mn.width/2+.14,front:-.06,back:Mn.run+.05},w1=Re.insetSteps[0],ps=W1(Re,w1.edge),_n={...w1,run:(w1.risers-1)*w1.tread,width:ps.length},dr=Z0([(ps.a[0]+ps.b[0])/2-ps.n[0]*_n.run,(ps.a[1]+ps.b[1])/2-ps.n[1]*_n.run],ps.n);function kl(t){const o=[];let e=-2;for(const s of[...t.planting.edges].sort((r,n)=>r-n)){const r=W1(t,s);s!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=s}return o}function x1(t,o){const e=s=>{const[r,n]=t[s],[a,f]=t[s+1],l=Math.hypot(a-r,f-n);return[-(f-n)/l,(a-r)/l]};return t.map(([s,r],n)=>{const a=e(Math.max(0,n-1)),f=e(Math.min(t.length-2,n)),l=[a[0]+f[0],a[1]+f[1]],p=o*2/Math.max(l[0]**2+l[1]**2,.8);return[s+l[0]*p,r+l[1]*p]})}const zl=kl(Re).map(t=>{const{inset:o,depth:e}=Re.planting,s=i1(Re),r=.1,n=(p,m)=>{const v=Math.hypot(m[0]-p[0],m[1]-p[1]);return[p[0]+(m[0]-p[0])*r/v,p[1]+(m[1]-p[1])*r/v]},a=t[t.length-1];Math.hypot(a[0]-Ts.outline[0][0],a[1]-Ts.outline[0][1])<.002&&(t=[...t,Ts.outline[1]]);const f=t.length,l=[n(t[0],t[1]),...t.slice(1,-1),n(t[f-1],t[f-2])];return[...x1(l,s*(o-e/2)),...x1(l,s*(o+e/2)).reverse()]}),ai=to.furniture.filter(t=>t.id.startsWith("station-")),Ka=to.climbers.find(t=>t.id==="gateway-patio-climber"),_1=.14,Da={length:1.8,width:.9},N3=to.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Gr=d5.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=cs.find(a=>a.id===t.building).ring,e=o[t.edge],s=o[(t.edge+1)%o.length],r=Z0(e,[s[0]-e[0],s[1]-e[1]]),n=Math.hypot(s[0]-e[0],s[1]-e[1]);return{p:e,q:s,frame:r,length:n,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:N3.find(a=>{const[f,l]=S0(r,...a.at);return Math.abs(l)<.1&&f>0&&f<n})}}),ri=cs.find(t=>t.id==="6265201UF1366N_part1").ring,[,b1,G1]=ri,O1=Z0(b1,[G1[0]-b1[0],G1[1]-b1[1]]),V3={frame:O1,width:S0(O1,...G1)[0],depth:(S0(O1,...ri[5])[1]+S0(O1,...ri[6])[1])/2},Sl=(t,o)=>Math.hypot(t[0]-b1[0],t[1]-b1[1])<.001&&Math.hypot(o[0]-G1[0],o[1]-G1[1])<.001,B3=Re.edges.flatMap((t,o)=>t.kind==="house"?[W1(Re,o)]:[]),Pl=(t,o)=>Sl(t,o)||B3.some(e=>ca(...t,...e.a,...e.b)<.05&&ca(...o,...e.a,...e.b)<.05),H1=[...Re.outline,...yn.outline,...Ts.outline,...R1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),Wi=(t,o)=>t>H1[0]-.5&&t<H1[2]+.5&&o>H1[1]-.5&&o<H1[3]+.5,g2=Math.min(...R1.map(t=>t[0]))-.3,w2=(t,o)=>Wi(t,o)&&(Te(t,o,Re.outline)||Te(t,o,yn.outline)||Te(t,o,Ts.outline)||Te(t,o,R1)),Il=(t,o)=>{const[e,s]=S0(dr,t,o);return e>=0&&e<_n.run&&Math.abs(s)<=_n.width/2?e:void 0};function $3(t,o){if(!Wi(t,o))return;const e=Il(t,o);if(e!==void 0)return no*(Math.floor(e/_n.tread)+1)/_n.risers;if(!Te(t,o,Re.outline))return;const[s,r]=S0(xn,t,o);if(s>=0&&s<Mn.run&&Math.abs(r)<=Mn.width/2)return Mn.riser*(Math.floor(s/Mn.stair.tread+1e-9)+1);for(const{frame:n,door:a}of Gr)if(a!=null&&a.step){const[f,l]=S0(n,t,o),[p]=S0(n,...a.at);if(l>-.36-_1&&Math.abs(f-p)<a.width/2+.1)return no+a.step}return no}const ys=.2,U3=Re.edges.flatMap((t,o)=>{if(t.open||o===Re.openings[0].edge||o===w1.edge)return[];const{a:e,b:s,n:r}=W1(Re,o),n=t.kind==="house"?0:v2/2;return[{a:[e[0]+r[0]*n,e[1]+r[1]*n],b:[s[0]+r[0]*n,s[1]+r[1]*n],r:(t.kind==="house"?.14+_1:v2/2)+ys}]}),O3={a:rt(xn,Qn.front+Qn.r,Qn.across),b:rt(xn,Qn.back,Qn.across),r:Qn.r+ys},H3=[...U3,O3],Mc=(t,o,e,s)=>Te(t,o,e)||e.some((r,n)=>ca(t,o,...r,...e[(n+1)%e.length])<s);function Y3(t,o){if(!Wi(t,o))return;const e=Te(t,o,Re.outline)||Il(t,o)!==void 0;if(Mc(t,o,Ts.outline,ys)||Mc(t,o,yn.outline,ys)||H3.some(s=>ca(t,o,...s.a,...s.b)<s.r))return!1;if(!e)return X3(t,o)?!0:void 0;if(zl.some(s=>Mc(t,o,s,ys-.05)))return!1;for(const s of ai){const[r,n]=S0(Z0(s.at,Al(s.turn??0)),t,o);if(s.kind==="dining-set"){if(Math.abs(r)<Da.length/2+.1+ys&&Math.abs(n)<Da.width/2+.6+ys)return!1}else if(Math.hypot(r,n)<.28+ys)return!1}return!0}const Al=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],x2=W1(yn,35),X3=(t,o)=>Te(t,o,R1)&&ca(t,o,...x2.a,...x2.b)>1.2,Xn=.5,Us=6.19;function Z3(t,o){const e=[],s=([T,E],R)=>[T,R,E],r=(T,E,R)=>s(rt(t,T,E),R),n=(T,E,R)=>s(rt(o,T,E),R),a=Ln.steps.width/2,f=Ln.steps.risers[0],l=Ln.steps.end,p=Aa.planter.ring,m=p.reduce((T,E,R)=>E[1]>p[T][1]?R:T,0),v=p.slice(m+1).map(T=>s(T,0)),i=v[0],c=v[v.length-1],d=r(f,-a,0),u=r(l,-a,Xn),h=r(Us,-a,Xn),g=r(Us,a,Xn),x=n(ge.end,ge.across[1],Xn),b=n(ge.end,1.05,Xn),y=[-139.4,Xn,99.8],z=[-141.1,0,99.8],S=r(Us+1.6,-a,0),w=(T,E,R,D)=>e.push([T,E,R],[T,R,D]);w(d,u,y,c);for(let T=1;T<v.length;T++)e.push([v[T],y,v[T-1]]);e.push([i,y,b]),w(u,h,z,y),e.push([h,S,z],[z,b,y]);const M=s(Fn(Ke,-1),Ge(Ke)),k=34.18,I=s(Fn(k,-1),Ge(k)),A=s(Fn(k,-1.45),0);e.push([z,M,b],[z,A,M],[M,A,I]),w(i,b,x,n(.62,ge.across[1],0));const q=r(l,a,Xn),_=r(Us,1.6,0);w(u,q,g,h),w(h,g,r(Us+1.6,a,0),S),w(q,g,_,r(f,a,0)),e.push([g,_,r(Us+1.6,a,0)]);const G=e.map(([T,E,R])=>{const D=E[0]-T[0],j=E[2]-T[2],W=R[0]-T[0],L=R[2]-T[2],N=D*L-j*W,U=E[1]-T[1],V=R[1]-T[1],B=(j*V-U*L)/N,$=(U*W-D*V)/N,O=Math.hypot(B,1,$),Z=[B/O,1/O,$/O];return{a:T,b:E,c:R,dx:D,dz:j,ex:W,ez:L,det:N,normal:Z}});return{height(T,E){if(!(T<-146||T>-135||E<87||E>102))for(const{a:R,b:D,c:j,dx:W,dz:L,ex:N,ez:U,det:V}of G){const B=((T-R[0])*U-(E-R[2])*N)/V,$=((E-R[2])*W-(T-R[0])*L)/V;if(B>=-1e-8&&$>=-1e-8&&B+$<=1+1e-8)return(1-B-$)*R[1]+B*D[1]+$*j[1]}},draw(T){for(const{a:E,b:R,c:D,det:j,normal:W}of G){const L=N=>T.vertex(N,W,N[0],N[2]);T.tri(L(E),L(j<0?R:D),L(j<0?D:R))}}}}const K3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],J3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Ci=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Q3=F3;function b2(t){const[o,e,s,r]=zi(t);return(n,a,f=0)=>{if(n<o-f||n>s+f||a<e-f||a>r+f)return!1;if(Te(n,a,t))return!0;if(f>0){for(let l=0,p=t.length-1;l<t.length;p=l++)if(ca(n,a,...t[p],...t[l])<f)return!0}return!1}}function _l(t){const o=t.water,e=Cs.area(o.map(([r,n])=>new qe(r,n)));if(!Number.isFinite(e)||!e||o.some(([r,n],a)=>{const[f,l]=o[(a+1)%o.length],[p,m]=o[(a+2)%o.length];return f===r&&l===n||p===r&&m===n}))throw Error("Invalid water outline: "+t.id);const s=e<0?[...o].reverse():o;return{...t,water:s,wet:b2(s),apron:b2(t.deck)}}const is=_l({id:"north",centre:[-176.66,20.09],water:Q3,deck:K3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Qr=_l({id:"middle",centre:[-128.57,91.95],water:J3,deck:Ci,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),td=is.wet,ed=Qr.wet;function Tr(t,o){return is.apron(t,o)||Qr.apron(t,o)}function Gl(t){function o(s,r){t.beginPath();for(const[n,a]of s)t.lineTo(n,a);t.closePath(),t.fillStyle=r,t.fill()}function e(s,r){t.strokeStyle=r,t.lineWidth=s,t.stroke()}return{draw:o,edge:e}}function od(t,{deck:o,water:e}){t.save();const{draw:s,edge:r}=Gl(t);s(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),s(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let n=0;n<8;n++)r(.72+n*.03,"#00000e");t.restore()}let kc;const Tl=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ql(){if(kc)return kc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:s,edge:r}=Gl(o);for(const[a,f,l,p]of[[0,-189,8,is],[1024,-141,80,Qr]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-f*e,-l*e),o.lineJoin="round",!a){const m=wr.surfaces.find(v=>v.id==="north-pool-lawn");s(m.outline,"#004000");for(const v of wr.surfaces)if(v.finish==="crazy-paving"){v.outline&&s(v.outline,"#400000");for(const i of v.lines??[]){o.beginPath();for(const[c,d]of i)o.lineTo(c,d);r(v.width,"#400000")}}}od(o,p),o.restore()}const n=new D1(t);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=S1,kc=n,n}const[zc,y2]=ro.gateway.points,l1=Z0(ro.lane.from,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),y1=Z0(zc,[y2[0]-zc[0],y2[1]-zc[1]]),El=-S0(y1,l1.ox,l1.oz)[1]/(y1.cx*l1.ax+y1.cz*l1.az),me=Z0(rt(l1,El,0),[y1.cx,y1.cz]),ie=Z0(Go.foot,[Go.toward[0]-Go.foot[0],Go.toward[1]-Go.foot[1]]),de=.6,_o=Go.end,Ro=Go.risers,{foot:Sc,toward:M2}=Ln.steps,C1=Z0(Sc,[M2[0]-Sc[0],M2[1]-Sc[1]]),oo=Z0(ra.axis.origin,ra.axis.along),qr={id:"elena-south",name:"Calle Elena (south)",pts:nl.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},sn=Z0(ge.foot,[ge.toward[0]-ge.foot[0],ge.toward[1]-ge.foot[1]]),Dl=Z3(C1,sn),Li=15.8,$a=[-154.45,99.4],Er=rt(sn,Li,0),Ne=Z0($a,[Er[0]-$a[0],Er[1]-$a[1]]),Uo=Math.hypot(Er[0]-$a[0],Er[1]-$a[1]),jl={id:"eva-west",name:"Calle Eva",pts:[qr.pts[qr.pts.length-1],ge.foot,rt(sn,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Rl={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],$a],hw:.85,front:2.3,walk:[0,99],kind:2},on=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ro.lane.from,ro.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},qr,Rl,jl],I0=Z0(Qe.frame.origin,Qe.frame.along),Qo=Qe.frame.length,Y0=Qe.frame.halfWidth,C0=Qe.level.rise,ss=C0+2.65,An=.087,T1=.94,la=.94,Ha=Qe.doors.map(t=>{const o=Math.max(t.along,Qe.level.rampLength+la+.26+t.width/2),e=t.width/2+.26+la/2;return{...t,along:o,bays:[o-e,o+e]}});function ci(t,o,e=0){return Math.abs(o)<=Y0+T1-e&&Ha.some(s=>s.side*o>0&&s.bays.some(r=>Math.abs(r-t)<la/2-e))}const Y1=o1.points.map(([t,o])=>S0(I0,t,o)),Be={a0:Qo,a1:(Y1[0][0]+Y1[1][0])/2,hw:Math.abs(Y1[0][1]-Y1[1][1])/2},nd={a0:-1.6},ho={a0:Be.a1,a1:Be.a1+5,hw:1.7,path:.95},Je=Z0([-170.75,68.45],[.3,.954]),fn=1.15,Oo=7.4,Pe=1.45,vn=de+2.85,ii=[-176.66,20.09],li=[-128.57,91.95],sd=-.16,le={x0:-185,x1:-168.3,z0:10.6,z1:29.4},jo=[{id:"walk-apron",f:I0,a0:nd.a0,a1:.02,c0:-Y0,c1:Y0,kind:1,y:0},{id:"walkway",f:I0,a0:0,a1:Qo,c0:-Y0,c1:Y0,kind:2,y:C0},{id:"walk-court",f:I0,a0:Be.a0,a1:Be.a1,c0:-Be.hw,c1:Be.hw,kind:2,y:C0},{id:"miguel",f:Je,a0:0,a1:Oo,c0:-Pe,c1:Pe,kind:2,y:de},{id:"junction",f:Z0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:I0,a0:ho.a0,a1:ho.a1-.5,c0:-.95,c1:ho.path,kind:1,y:C0},{id:"miguel-return",f:Ne,a0:-.25,a1:Uo,c0:-1.27,c1:1.27,kind:2,y:de}];function ad(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:s,risers:r}=Qe.level;return o>e[0]?Math.min(1,t/s)*C0:C0*r.filter(n=>t>=n).length/r.length}function rd(t,o){return t<0?0:t>=ge.end?.5+(de-.5)*Math.min(1,(t-ge.end)/(Li-ge.end)):o>=ge.across[0]&&o<=ge.across[1]?.5*ge.risers.filter(e=>t>=e).length/ge.risers.length:.5*t/ge.end}function Fi(t,o){const e=$3(t,o);if(e!==void 0)return e;const s=L5(t,o);if(s!==void 0)return s;const r=k5(t,o);if(r!==void 0)return r;const n=$5(t,o);if(n!==void 0)return n;const a=C3(t,o);if(a!==void 0)return a;const[f,l]=S0(I0,t,o);if(f>=0&&f<=Qo&&Math.abs(l)<=Y0)return ad(f,l);if(ci(f,l))return C0+An;if(f>Qo&&f<=Be.a1&&Math.abs(l)<=Be.hw||f>Be.a1&&f<=ho.a1+.3&&Math.abs(l)<=ho.hw+.3)return C0;const[p,m]=S0(C1,t,o);if(p>=0&&p<=Ln.steps.end&&Math.abs(m)<=Ln.steps.width/2)return Xn*Ln.steps.risers.filter(y=>p>=y).length/Ln.steps.count;const v=Dl.height(t,o);if(v!==void 0)return v;const[i,c]=S0(ie,t,o);if(i>0&&Math.abs(c)<2.2)return i>=_o?de:c>=Go.across[0]?de*Ro.filter(y=>i>=y).length/Ro.length:de*i/_o;const[d,u]=S0(sn,t,o);if(d>=0&&d<Li+1.1&&Math.abs(u)<1.1)return rd(d,u);const[h,g]=S0(Ne,t,o);if(h>-.5&&h<=Uo&&Math.abs(g)<1.4)return de;const[x,b]=S0(Je,t,o);return x>-1&&x<Oo+1&&Math.abs(b)<2||ls(Rl,t,o).d<2?de:0}function ls(t,o,e){let s={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<t.pts.length;n++){const a=t.pts[n],f=t.pts[n+1],l=f[0]-a[0],p=f[1]-a[1],m=Math.hypot(l,p);let v=((o-a[0])*l+(e-a[1])*p)/(m*m);v=Math.max(0,Math.min(1,v));const i=a[0]+l*v,c=a[1]+p*v,d=Math.hypot(o-i,e-c);d<s.d&&(s={d,s:r+v*m,side:Math.sign(l*(e-a[1])-p*(o-a[0]))}),r+=m}return s}function Vo(t,o,e,s=0){const[r,n]=S0(t.f,o,e);return r>=t.a0-s&&r<=t.a1+s&&n>=t.c0-s&&n<=t.c1+s}function _e(t,o,e,s,r){return[rt(t,o,s),rt(t,e,s),rt(t,e,r),rt(t,o,r)]}function cd(t,o){const e=[];for(let s=0;s+1<t.pts.length;s++){const r=t.pts[s],n=t.pts[s+1],a=n[0]-r[0],f=n[1]-r[1],l=Math.hypot(a,f),p=a/l,m=f/l,v=-m*o,i=p*o,c=.02;if(e.push([[r[0]-p*c+v,r[1]-m*c+i],[n[0]+p*c+v,n[1]+m*c+i],[n[0]+p*c-v,n[1]+m*c-i],[r[0]-p*c-v,r[1]-m*c-i]]),s>0){const d=[];for(let u=0;u<16;u++){const h=u/16*Math.PI*2;d.push([r[0]+Math.cos(h)*o,r[1]+Math.sin(h)*o])}e.push(d)}}return e}function To(t,o,e,s){const r=o.map(([n,a,f])=>[n,s??a-e,f]);if(r.some((n,a)=>!(n[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let n=0;n<4;n++){const a=(n+1)%4;t.quad(r[n],r[a],o[a],o[n])}}function Ya(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let v=1;v<=e;v++){const i=o[v-1],c=o[v];for(let d=0;d<4;d++){const u=(d+1)%4;t.quad(i[d],i[u],c[u],c[d])}}const[s,r,n,a]=o[0];t.quad(a,n,r,s);const[f,l,p,m]=o[e];t.quad(f,l,p,m)}function ha(t,o){Ya(t,o.map(({left:e,right:s,base:r,top:n})=>{if(!(n>r)||e[0]===s[0]&&e[1]===s[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],n,e[1]],[s[0],n,s[1]],[s[0],r,s[1]]]}))}function $e(t,o,e,s,r,n=[]){if(!(s>e))throw Error("Wall needs positive thickness");const a=[r,...n].map((v,i)=>{const c=v[0],d=v.at(-1);d&&c[0]===d[0]&&c[1]===d[1]&&(v=v.slice(0,-1));const u=qo(v);if(!u)throw Error("Empty wall contour");return u>0==(i===0)?v:[...v].reverse()}),f=([v,i],c)=>{const[d,u]=rt(o,v,c);return[d,i,u]},l=a.map(v=>v.map(([i,c])=>new qe(i,c))),p=Cs.triangulateShape(l[0],l.slice(1)),m=a.flat();for(const v of[-1,1]){const i=t.vertexCount,c=[o.cx*v,0,o.cz*v];for(const d of m)t.vertex(f(d,v<0?e:s),c,...d);for(const[d,u,h]of p)v>0?t.tri(i+d,i+u,i+h):t.tri(i+d,i+h,i+u)}for(const v of a)v.forEach((i,c)=>{const d=v[(c+1)%v.length];t.quad(f(i,e),f(d,e),f(d,s),f(i,s))})}const id=()=>E0({key:"eva-mat",surface:`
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
}`}),ld=()=>E0({key:"eva-cover",surface:`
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
}`});function Wl(t,o,e){const s=s0(2708),r=t(E0({key:"eva-leaf",params:{side:xo},translucency:!0,surface:`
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
}`})),n=t(o.bark),a=new tt(0,1,0),f=M=>M.toArray();function l(M,k,I,A=I*.65){A=Math.max(A,.0035);const q=k.clone().sub(M).normalize(),_=q.clone().cross(Math.abs(q.y)>.96?new tt(1,0,0):a).normalize(),G=q.clone().cross(_),T=I>.036?8:3;let E=M.clone().addScaledVector(_,I),R=k.clone().addScaledVector(_,A);for(let D=1;D<=T;D++){const j=Math.PI*2*D/T,W=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),L=M.clone().addScaledVector(W,I),N=k.clone().addScaledVector(W,A);n.quad(f(E),f(L),f(N),f(R)),I>.024&&(n.quad(f(M),f(L),f(L),f(E)),n.quad(f(k),f(R),f(R),f(N))),E=L,R=N}}function p(M,k,I,A,q,_=0,G=s,T=1){if(I<.001)return;const E=Math.cos(k),R=Math.sin(k),D=M.clone().add(new tt(E*I,A,R*I*T)),j=M.clone().lerp(D,.49);j.y+=I*.21,r.seed=_+G();for(const W of[-1,1]){const L=j.clone().add(new tt(R*q*W,-q*.38,-E*q*W*T)),N=M.clone().lerp(D,.81).add(new tt(R*q*W*.66,I*.08,-E*q*W*T*.66));r.quadUV(f(M),f(L),f(N),f(D),[.5,0],[.5+W*.5,.48],[.5+W*.33,.81],[.5,1])}}function m(M,k,I,A=0,q=1){const _=s()*6;for(let G=0;G<I;G++){const T=k*(.51+.6*s());p(M,_+G*2.4,T,T*(s()*1.9-.96),T*(A?.43:.24),A,s,q)}}function v(M,k,I,A,q=0){const _=n.idx.length,G=r.idx.length;for(let T=0;T<A*(.55+e*.45);T++){const E=T*2.4,R=I*Math.sqrt(s()),D=M.clone().add(new tt(Math.cos(E)*R,k*(.5+s()*.51),Math.sin(E)*R));l(M,D,.009,.003);for(let j=1;j<=3;j++)m(M.clone().lerp(D,j/3),.089+I*.13,6);q&&s()<.23&&m(D,.048,7,q)}M.x>Oa-I-.12&&M.x<hs[1]+I+.12&&M.z>1&&(n.idx.length=_,r.idx.length=G)}for(const[M,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=M;I<k;I+=.14)v(new tt(I,Ge(I)+.05,1.31),.35+s()*.059,.137,9);for(let I=M+.51;I<k;I+=1.26+s()*.75)v(new tt(I,Ge(I)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[M,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=M;I<k;I+=.26)v(new tt(I,M>32?.66:Ge(M)+.26,M>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function i(M,k,I,A,q){const _=M.clone().add(new tt(Math.cos(k)*I,I*(.31+s()),Math.sin(k)*I));if(M.x<22?(A===3&&(_.y+=.76*I),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),q>.035){const G=M.clone().lerp(_,.43);G.y-=.09*I,G.x+=.11*I*Math.sin(k),l(M,G,q,q*.83),l(G,_,q*.83,q*.64)}else l(M,_,q,q*.64);if(A)for(let G=0;G<3;G++)i(_,k+G*2.1+s(),I*.66,A-1,q*.56);else{const G=M.x<22?.315:.263;for(let T=0;T<4;T++)m(M.clone().lerp(_,.25*(T+1)),G,9)}}const c=new tt(31.47,.82,-3.05),d=t(o.pot);for(let M=0;M<20;M++){const k=(I,A,q)=>[c.x+Math.cos(I*Math.PI/10)*A,q,c.z+Math.sin(I*Math.PI/10)*A];d.quad(k(M,.18,.82),k(M,.265,1.24),k(M+1,.265,1.24),k(M+1,.18,.82)),d.quad(k(M,.27,1.19),k(M,.27,1.26),k(M+1,.27,1.26),k(M+1,.27,1.19)),t(o.soil).quad(k(M,0,1.24),k(M+1,.27,1.24),k(M+1,.27,1.24),k(M,.27,1.24))}const u=new tt(31.31,2.14,-2.91);l(c,u,.042);for(let M=0;M<8;M++)i(u,M*2.4,.23+.03*M,1,.018);v(new tt(31.47,1.21,-3.05),.32,.21,14);const h=new tt(17.34,.87,-1.31),g=new tt(17.04,2.73,-1.03),x=new tt(17.37,1.63,-1.26),b=[[h,.135],[h.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(g,.22),.099],[g,.078]];for(let M=0;M<12;M++){let k=function(I,A){const[q,_]=b[I],G=A*Math.PI/6;return f(q.clone().add(new tt(Math.cos(G)*_,0,Math.sin(G)*_)))};for(let I=1;I<b.length;I++)n.quad(k(I-1,M),k(I,M),k(I,M+1),k(I-1,M+1));n.quad(f(g),k(4,M+1),k(4,M+1),k(4,M))}for(const M of[-1,1]){const k=x.clone().lerp(g,M<0?.39:.68),I=k.clone().add(new tt(M*.24,.32,.055)),A=I.clone().add(new tt(M*.46,.43,.19));l(k,I,.069,.054),l(I,A,.057,.039),i(A,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)i(g,M*2.4,.32+s()*.2,2,.028);for(let M=0;M<6;M++)i(g,M*1.04,.73+s()*.36,3,.081);for(let M=0;M<5;M++){const k=new tt(8.97+s()*.77,.83,-2.98+s()*.5),I=k.clone().add(new tt(s()*.48-.24,1.1+s(),s()*.54-.27));l(k,I,.094,.063);for(let A=0;A<9;A++){const q=.5+M*.82+A*Math.PI+.24*s(),_=I.clone().add(new tt(Math.cos(q)*s()*.83,.32+s()*.76,Math.sin(q)*s()*.87));l(I,_,.03,.015);const G=.29+s()*.73,T=.53+s()*.91,E=.213+s()*.14;r.seed=.18+s()*.77;const R=Math.cos(q),D=Math.sin(q);for(const j of[-1,1]){let W=_,L=_.clone().add(new tt(D*.005*j,0,-R*.005*j));for(let N=1;N<=9;N++){const U=N/9,V=E*Math.pow(Math.sin(Math.PI*U),.56),B=.24*Math.sin(U*Math.PI),$=_.clone().add(new tt(R*G*U,T*U+B,D*G*U)),O=$.clone().add(new tt(D*V*j,-V*(.35+.27*Math.sin(U*11+M)),-R*V*j)),Z=(N-1)/9;if(N===1||N===9||(A+3*M+N*2+j)%13!==0)r.quadUV(f(W),f($),f(O),f(L),[.5,Z],[.5,U],[.5+.5*j,U],[.5+.5*j,Z]);else{const dt=L.clone().lerp(O,.8);r.quadUV(f(W),f($),f(dt),f(L),[.5,Z],[.5,U],[.5+.5*j,U],[.5+.5*j,Z])}W=$,L=O}}}}const y=s0(2706);function z(M){let k=M;const I=3+Math.floor(y()*5);for(let A=0;A<I;A++){const q=k.clone().add(new tt(y()*.13-.065,-.108,-.027));l(k,q,.008,.006);for(let _=0;_<6;_++){const G=.086+y()*.105;p(q,_*2.4+A,G,G*(y()-.72),G*.32,0,y)}k=q}}function S(M,k,I,A,q=1){const _=(T,E,R,D=0)=>m(T,E,R,D,q),G=M.clone().lerp(k,.68);M.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(M,G,.032),l(G,k,.024);for(let T=0;T<6;T++){const E=.28+.12*T,R=M.clone().lerp(G,E),D=T%2?1:-1,j=R.clone().add(new tt((.09+s()*.21)*D,.21+s()*.19,(M.z>0?-.06:.06)*q));for(let W=1;W<=3;W++){const L=R.clone().lerp(j,W/4),N=L.clone().add(new tt(D*(.06+.17*s()),s()*.29-.095,(M.z>0?-1:1)*.085*q));l(L,N,.005,.002),_(N,.165,6),A&&T>2&&s()<.42&&_(N,.065,6,A)}l(R,j,.009),_(j,.177,9),_(R,.126,6)}for(const T of[-1,1]){let E=k;for(let R=1;R<=12;R++){const D=k.clone().addScaledVector(I,R*T/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+M.x)-.095*s(),l(E,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&z(D);for(let j=0;j<6;j++){const W=D.clone().add(new tt(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*q));l(D,W,.004),_(W,.194,8),_(D.clone().lerp(W,.49),.154,5),A&&s()<.71&&_(W,.099,9,A)}E=D}}}for(const[M,k,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new tt(M,Ge(M),k),new tt(M,Ge(M)+2.06,k-.04),new tt(M===16.63?1.34:M===22?1.02:1.81,0,0),I);S(new tt(27.6,.94,.94),new tt(27.6,2.78,.935),new tt(.78,0,0),1,.165),S(new tt(28.87,.86,-1.22),new tt(28.68,3.68,-1.19),new tt(1.49,0,0),1),S(new tt(33.73,.66,-2.05),new tt(34.33,3.38,-.89),new tt(0,0,1.32),1),S(new tt(11.27,.77,-5.43),new tt(11.24,2.67,-4.58),new tt(0,0,1.68),1),S(new tt(24.05,.63,1.69),new tt(24.09,2.74,2.16),new tt(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const k=new tt(M,.68,-2.03);for(let I=0;I<13;I++)p(k,I*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const k=new tt(M,Ge(16.3)+.295,-1.13);for(let I=0;I<9;I++)p(k,I*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const M of[18.52,20.86]){const k=new tt(M,.65,4.1);l(k,k.clone().addScaledVector(a,2.54),.048);for(let I=0;I<10;I++)v(k.clone().addScaledVector(a,.236*I),.36,I>7?.12:.23,13)}const w=new tt(17.86,3.17,3.82);l(new tt(18,.65,3.82),w,.103,.082);for(let M=0;M<14;M++){const k=M*2.4,I=Math.cos(k),A=Math.sin(k);let q=w;for(let _=1;_<=17;_++){const G=_/17,T=w.clone().add(new tt(I*G*1.43,2.37*G-(1.1+M*.128)*G*G,A*G*1.43));l(q,T,.013*(1-G*.8));for(const E of[-1,1])p(T,k+E*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);q=T}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new tt(M,Ge(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)v(new tt(M,Ge(M)+.05,1.47+k*.125),.25+s()*.13,.092,7)}const hd=`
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
`,[dd,X1]=Va,fd=`
  vec2 offsetMP=wp.xz-vec2(${h0(ws.ox)},${h0(ws.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${h0(ws.ax)},${h0(ws.az)})),
               dot(offsetMP,vec2(${h0(ws.cx)},${h0(ws.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${h0(Wa.paving.along[0])} && mp.x<${h0(Va[0].a)} &&
       mp.y>=${h0(Wa.paving.across[0])} && mp.y<=${h0(Wa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Va.map(({a:t,b:o,l:e,r:s,t:r,s:n})=>`
    if(mp.x>=${h0(t)} && mp.x<${h0(o)}) bounds=mix(vec2(${h0(e)},${h0(r)}),vec2(${h0(s)},${h0(n)}),(mp.x-${h0(t)})/${h0(o-t)});`).join("")}
    bool apron=mp.x>=${h0(xc.along[0])} && mp.x<${h0(xc.along[1])} && mp.y<${h0(xc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${h0(ni.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${h0(X1.a)} && mp.x<${h0(X1.b)})
        right=mix(${h0(dd.s)},right,smoothstep(${h0(X1.a)},${h0(X1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${h0(ni.columns)}*pitch/(right-bounds.x),mp.x-${h0(Va[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Pc(t){return t.slice(1).reduce((o,[e,s],r)=>{const[n,a]=t[r];return`(${o} + ${h0(+(e-n).toFixed(4))} * westRamp(${h0(a)},${h0(s)},p.y))`},h0(t[0][0]))}const M1=E1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Cl=wr.surfaces.find(t=>t.id==="north-pool-lawn-path"),pd=Cl.lines[0].slice(7,17),Ic=M1.slice(1).map(([t,o],e)=>{const s=t-M1[e][0],r=o-M1[e][1],n=Math.hypot(s,r);return[-r/n,s/n]}),ud=M1.map(([t,o],e)=>{const[s,r]=Ic[Math.max(0,e-1)],[n,a]=Ic[Math.min(e,Ic.length-1)],f=Cl.width/(1+s*n+r*a);return[t+f*(s+n),o+f*(r+a)]}),md=new Yo(I0.ox,I0.oz,I0.ax,I0.az),Ll=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function k2(t=new P0(1,1,1),o="stucco"){return E0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:md}},surface:Ll+`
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
}`})}const Fl=`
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
  s.albedo = mix(vec3(.81,.74,.63),vec3(.95,.91,.83),crest);
  s.albedo *= min(1.05,.93+.14*strokes+.22*grit-scuff);
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function vd(){const{risers:t,stepAcross:o}=Qe.level;return E0({key:"painted",surface:Ll+Fl+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${h0(ie.ax)},${h0(ie.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${h0(ie.ox)},${h0(ie.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${h0(Ro[0])} : (course < 1.5 ? ${h0(Ro[1])} : ${h0(Ro[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  vec3 c = vec3(0.86, 0.85, 0.83) * (0.98 + 0.03 * n);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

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

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${h0(I0.ax)},${h0(I0.az)});
  vec2 rel = wp.xz - vec2(${h0(I0.ox)},${h0(I0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${h0(t[1]-t[0])};
  float rise = ${h0(C0/t.length)};
  float indexStep = floor((along - ${h0(t[0])}) / pitch + .5);
  float lip = along - (${h0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${h0(t.length)}
      && across > ${h0(o[0])} && across < ${h0(o[1])}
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
      bool riser = abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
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
}`})}const Nl=`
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
                  float lane, vec2 lanePixel, out float rough, out float h) {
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
    clay=mix(clay,mix(clay*(1.+tone),vec3(.70,.49,.34),.43*scuff),flight);
  }
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,joint);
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
// IMG_2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the six arcs.
  const float pitch = .017;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .15 - .7 * hash22(candidate);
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
  // Fold the rose into six sectors and follow the nearest circular arc.
  float theta = atan(centre.y,centre.x + .00001);
  // Each petal lies between arcs from the two adjacent sectors.
  float sector = floor(theta / 1.04719755 + .5) * 1.04719755;
  // Use the opposite neighbour. Its 60–90 degree separation puts
  // the second intersection of the arc and radial line inside the rim.
  float angle = sector + (theta > sector ? -1.04719755 : 1.04719755);
  vec2 arc = centre - .394 * vec2(cos(angle),sin(angle));
  float petal = abs(length(arc)-.394);
  float line = min(abs(radius-.394),radius*.5);
  vec2 tangent = vec2(-arc.y,arc.x);
  if (radius < .394) line = min(line,petal);
  else {
    tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
    line = min(line,abs(margin.x-margin.y));
  }
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.95);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.82,4.45),vec2(2.47,3.06),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float pale = 1.0-smoothstep(.005,.017 + .25*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.22,.185,.155),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.41,.43,.45) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.60,.52,.39) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 17 mm stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  return mix(filtered,mix(mortar,rock,stone),detail);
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
`;function gd(t){const o=to.hatches.find(n=>n.id==="np-east-deck-hatch"),s=is.ladders.flatMap(([n,a])=>[n,a]).map(n=>`vec2(${n.map(h0).join(",")})`).join(","),r=X0.degToRad(o.turn);return E0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:ql()}},surface:Nl+fl+Yr+`
uniform vec4 uLaneA[${Oe.segments}]; uniform vec4 uLaneB[${Oe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Oe.rectangles}]; uniform vec4 uRectB[${Oe.rectangles}]; uniform vec4 uRectC[${Oe.rectangles}];
uniform vec4 uMatA[${Oe.mats}];
${Tl}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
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
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Oe.segments}; i++) {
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
  for (int i = 0; i < ${Oe.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${h0(I0.ox)},${h0(I0.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // Clay tiles stop at the pergola line; irregular stone runs on from there.
  bool inside = p.x > -141.0 && dot(p-vec2(-138.65,83.6),vec2(0.528,0.849)) > 0.0;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
  }
  if (inside && kind == 1.0 && p.x < -130.0 && p.y < 100.0) kind = 5.0;
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-138.02,85.0);
  vec2 forkEnd = vec2(7.88,1.29);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && inside) kind=5.0;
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
    float wallX = ${Pc(M1)};
    float pathX = ${Pc(pd)};
    float vergeX = ${Pc(ud)};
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
  bool entry=verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02;
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${h0(ye.ramp.end)} && eva.y>=${h0(ye.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${h0(ye.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${h0($o.miguelInset)};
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
    bool branch = abs(sg.y) < (sg.x>21.0 ? 1.7 : 0.76) && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${h0(ye.ramp.pitch)} : 0.42;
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
    } else if(verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1) {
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
    // IMG_2686 and IMG_2806. The three 420 mm courses and pale mortar
    // continue past the planters. Fade into the existing junction finish.
    float laneFinish=(1.-smoothstep(.78,1.6,abs(northGrid.y)))
        *smoothstep(9.5,10.6,northGrid.x)*(1.-smoothstep(35.9,37.3,northGrid.x));
    if (west || upperEva || branch || wp.y>=.05) laneFinish=0.;
    vec3 returnClay=c;
    if (laneFinish>0.) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      float seed=hash21(slab.id+19.57);
      vec2 face=slab.local+seed*25.;
      float tooth=(vnoise2(tileP*76.)-.5)*resolved(.025);
      float grain=(vnoise2(face*154.)-.5)*resolved(.014);
      float wear=mix(.47,fbm2(face*7.),resolved(.24));
      float pitting=smoothstep(.30,.44,grain);
      // Filter the two axes independently so the long seams remain
      // visible even as the joints across the path become subpixel.
      float chip=(vnoise2(tileP*23.)-.5)*resolved(.085);
      float width=.011+.004*tooth+.003*chip;
      vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
      // IMG_2974/3172. Keep the production lane grid and chip pattern.
      // Allow 0–5 mm more mortar at worn corners on the gate run.
      float gateSide=dot(gDelta,vec2(-uGateway.w,uGateway.z));
      bool gateRun=abs(wp.y)<.001 && garden>=-.14 && garden<8.75 && abs(gateSide)<1.16;
      float jointDetail=resolved(.052);
      if (gateRun) {
        float cornerWear=(1.-smoothstep(.012,.052,max(dist.x,dist.y)))
          *(.003-.004*tooth)*jointDetail;
        width+=cornerWear*(1.-smoothstep(8.1,8.75,garden));
      }
      vec2 cover=clamp(min(vec2(2.*width),.5*northPixel+width-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*width/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float mortar=1.-(1.-cover.x)*(1.-cover.y);
      float rim=(1.-smoothstep(width,width+.012,slab.edge))*resolved(.048);
      // IMG_2974. Damp marks favour the middle and east courses near
      // the gate. Break the margins within individual tiles. Their
      // spread and the transition to the drier garden are estimates.
      float gardenFade=smoothstep(21.8,26.,northGrid.x);
      float damp=(1.-gardenFade)*mix(.16,1.,smoothstep(-.44,.08,-northGrid.y));
      float splash=smoothstep(.47,.61,wear+.17*tooth+.22*grain+.23*(seed-.5));
      float stain=damp*(.12+.88*splash)*(1.-.77*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired=mix(fired,vec3(.58,.304,.20),.36*gardenFade);
      fired*=.82+.37*wear+.13*grain-.62*pitting;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth-.28*pitting);
      // IMG_2974 and reverse IMG_3171/3172. Broken dark marks extend
      // towards the gate in the east and middle courses. The west stays
      // drier. Colour and extent are estimates, not a fixed wet boundary.
      if (gateRun) {
        float reach=smoothstep(-.14,.20,garden)*(1.-smoothstep(8.05,8.75,garden))
          *(1.-smoothstep(.65,.74,abs(northGrid.y)));
        float drift=vnoise2(northGrid*vec2(1.3,2.6)+3.1)-.5;
        float grit=(vnoise2(northGrid*37.)-.5)*jointDetail;
        float eastCourse=1.-smoothstep(-.23,.24,northGrid.y+.34*drift);
        float path=eastCourse*smoothstep(.48,4.65,garden+1.25*drift);
        float detail=resolved(.10);
        float retained=.47+(wear-.47)*(.25+.75*detail)
          +.16*grit+.13*grain+.16*drift+.12*(seed-.5);
        vec2 poolOffset=slab.uv-.5+vec2(.36*(seed-.5),.44*drift);
        float broken=smoothstep(.39,.59,retained+.045*path-.29*dot(poolOffset,poolOffset));
        float trace=(.26+.74*path)*(.09+.91*broken)*(1.-.71*rim);
        // IMG_2974/3171: retain isolated darker interiors in the last
        // few rows. Estimated 2.8 m fade, leaving dry edges and grout.
        float patches=eastCourse*clamp(1.-.36*garden,0.,1.)*detail*(1.-rim);
        trace+=.56*patches*broken*broken*(1.-trace);
        stain=mix(stain,trace,reach);
        joint*=1.+reach*(.34*grit+.17*drift-.13-.16*path);
        // IMG_2974 and 3171. Broken grey deposits hug the clay lip,
        // leaving the centre of the pale joint exposed. Fade at distance.
        float deposit=smoothstep(.02,.36,grit+.34*drift+.27*tooth);
        float lip=1.-smoothstep(.002,.010,abs(slab.edge-width));
        joint*=1.-.42*reach*jointDetail*lip*deposit;
        // Vary the red firing tone per slab, independently of the broad
        // light/dark mix above. Reuse the seed and filtered grit.
        vec3 kiln=vec3(-.12,-.072,-.028)+vec3(.19,.115,.055)*(seed-.5);
        fired*=1.+reach*(kiln+.12*grit-.23*smoothstep(.32,.49,grit));
      }
      fired*=1.-.54*stain-.16*rim;
      float scuff=smoothstep(.27,.45,chip+.22*tooth)*rim;
      fired=mix(fired,vec3(.69,.49,.34),.39*scuff);
      returnClay=mix(fired,joint,mortar);
      c=mix(c,returnClay,laneFinish);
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
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,jr,jh);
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
      bool ramp=w1.x<${h0($o.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${h0($o.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    // IMG_2806. A pebbled strip meets the red ramp and the bottom
    // riser. Estimate 240 mm by projecting the strip onto the plane
    // at the pier foot. The registry apron is wider than the photo.
    // IMG_2459 shows red clay directly against the pale strip. Continue
    // the grid into the recess only, clipping the return at the strip.
    // The width of the cut pieces is provisional. Keep the stair fixed.
    if (laneFinish>0.) {
      vec2 offset=p-vec2(${h0(I0.ox)},${h0(I0.oz)});
      vec2 axis=vec2(${h0(I0.ax)},${h0(I0.az)});
      float along=-dot(offset,axis);
      float across=abs(dot(offset,vec2(-axis.y,axis.x)));
      float aa=min(.07,northPixel.y*.55);
      float apron=(1.-smoothstep(${h0(Y0)}-.025,${h0(Y0)},across))
        *smoothstep(1.5*pitch-aa,1.5*pitch+aa,northGrid.y);
      float footBand=1.-smoothstep(.24-aa,.24+aa,along);
      float amount=mix(border*laneFinish,footBand,apron);
      // Suppress the generic lane edging across the mouth of the steps.
      c=mix(c,returnClay,apron*(1.-footBand));
      if (amount>0.) {
        float pebble=(vnoise2(p*89.)-.5)*resolved(.024);
        float mineral=.98+.97*(grit-.5)+.54*pebble;
        // IMG_2459 and 2806. A fine, exposed mix in pale cement.
        // As the chips fall below a pixel, retain only soft clusters
        // of flecks. Large dark patches read like individual stones.
        if (footBand>0.) {
          float fleck=(vnoise2(p*63.)-.5)*resolved(.034);
          float cluster=(vnoise2(p*39.+vec2(.3,.8))-.5)*resolved(.058);
          float gravel=.74*cluster+.83*fleck+.4*pebble;
          float dark=smoothstep(.10,.34,gravel);
          float chalk=smoothstep(.16,.39,-gravel);
          mineral*=1.+footBand*(.018+.27*chalk-.34*dark-.21*gravel);
          grit+=footBand*(.17*gravel-.07*dark);
        }
        float contact=1.-smoothstep(0.,.049,mix(edgeD,along,footBand));
        vec3 stone=vec3(.282,.268,.229);
        if (apron>0.) {
          float seam=clamp(min(.006,.5*northPixel.y+.003-abs(along-.24))/northPixel.y,0.,1.);
          stone=mix(stone,vec3(.46,.412,.341),apron);
          mineral*=1.-.37*seam;
        }
        c=mix(c,stone*mineral*(1.-.33*contact),amount);
        border=max(border,amount);
      }
    }
    h = mix(h, (grit - 0.5) * 0.003,border);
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
    c = brokenStone(p, g_fw, rough, h);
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
    gardenTurf = max(gardenTurf,westTurf) * (1.-smoothstep(-169.,-167.5,p.x));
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
      vec2 q = p-vec2(${o.at.map(h0).join(",")});
      vec2 cs = vec2(${h0(Math.cos(r))},${h0(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(h0).join(",")});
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
  for (int i = 0; i < ${Oe.mats}; i++) {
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
  ${hd}
  ${fd}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function wd(t="terracotta"){return E0({key:t,surface:Nl+`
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
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) {
    // IMG_2459. Long narrow tiles face each white riser. Fit the
    // measured 130 mm nose pitch and square back row to the built
    // 500 mm step, leaving the painted 40 mm lip untouched.
    float course=floor(local.x/.5);
    float depth=local.x-.5*course-.04;
    float across=${h0(Qe.level.rampAcross[0])}-local.y;
    float joint=max(.001,g_fw);
    float back=smoothstep(.23-.5*joint,.23+.5*joint,depth);
    vec2 widths=vec2(${h0(Qe.measured.portal.noseTile[1])},.24);
    vec2 dist=abs(fract(across/widths+.5)-.5)*widths;
    // Thin lime joints with occasional worn edges, unlike the broad
    // sandy mortar of the outdoor lane.
    float edge=min(mix(dist.x,dist.y,back),min(abs(depth-.23),abs(depth-.46)));
    float seam=clamp(min(.003,.5*joint+.0015-edge)/joint,0.,1.);
    vec2 cell=floor(across/widths);
    float seed=mix(hash21(vec2(course,cell.x)),hash21(vec2(course+4.,cell.y)),back);
    float wear=fbm2(local*8.+seed*3.);
    float grain=(vnoise2(local*95.)-.5)*resolved(.022);
    float spot=smoothstep(.68,.86,wear+.38*grain);
    vec3 clay=mix(vec3(.193,.061,.048),vec3(.304,.111,.086),seed);
    clay*=.91+.19*wear+.14*grain-.26*spot;
    s.albedo=mix(clay,vec3(.53,.43,.36)*(.77+.37*wear),seam);
    r=mix(.58+.16*wear,.92,seam);
    h=(.0003*grain-.0011*seam)*resolved(.017);
  }
  s.rough = r; s.height = h;
  return s;
}`})}function xd(){return E0({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${h0(Qe.level.rampLength)}+.001 &&
      local.y>=${h0(Qe.level.rampAcross[0])}-.001 && local.y<=${h0(Y0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${h0(Qe.level.rampAcross[0])});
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
}`})}function bd(){return E0({key:"roof",surface:`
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
}`})}function Z1(t=new P0(.28,.14,.07),o="timber"){return E0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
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
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${h0(C0+An)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function hi(t,o){return E0({key:o,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 7.0);
  float chip = smoothstep(0.68, 0.74, fbm3(wp * 23.0 + 3.0));
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function yd(){return E0({key:"glass",physical:!0,surface:`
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
}`})}function Md(){const t=E0({key:"awning",surface:`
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
}`});return t.side=xo,t}function Ac(t="leaves",o=.55){const e=E0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0 * (uv.x>1.5 ? .74*uv.y : 1.);
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // Folded Strelitzia blades use the second UV range for the rib and veins.
  bool gateBlade = uv.x>1.5;
  if (gateBlade) uv.x-=2.;
  float vein = (1.-smoothstep(0.,.03,abs(uv.x-.5)))*.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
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
  s.height = vein * 0.0004;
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
  }`:""}
  return s;
}`});return e.side=xo,e}function Dr(t=new P0(.2,.15,.11),o="bark"){return E0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function kd(){return E0({key:"pot",surface:`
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
}`})}function jr(t=null,o=new P0(.78,.78,.74),e="ceramic"){return E0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function zd(){return E0({key:"coping",surface:`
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
}`})}function Sd(){return E0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Pd(){return E0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Id(){return E0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ad({id:t,centre:o,depths:e,steps:s}){function r(f,l,p){const[m,v,i]=is.ladders[f],c=(d,u)=>`vec2(${d.toFixed(5)},${u.toFixed(5)})`;return{centre:c(i[0]+l,i[1]+p),halfSpan:c((v[0]-m[0])/2,(v[1]-m[1])/2)}}const n=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return E0({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new Yo(...o,...e)},uFlight:{value:s?new Yo(...s.start,...s.forward):new Yo},uBend:{value:new tt(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function _d(){return E0({key:"pooltile",physical:!0,surface:`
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
}`})}function z2(t=6){return E0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Gd(){const t=E0({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=xo,t}function ga(t,o){return E0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Td(){return E0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${h0(I0.ox)},${h0(I0.oz)});
  vec2 axis = vec2(${h0(I0.ax)},${h0(I0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${h0(Ha.find(t=>t.side>0).bays[1])}
                          : ${h0(Ha.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${h0(Y0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${h0(C0+An+.019)}) < .002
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
}`})}function qd(){return E0({key:"soilmound",surface:`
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
}`})}function Ed(t,o,e){const s=t.painted,r=t.ironBlack,n=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Ya(o(s),Array.from({length:25},(m,v)=>{const i=-5.22+v*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let m=0;m<12;m++){const v=-5.074+m*.079;e(n,11.51,11.55,v,v+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(s,11.65,11.78,m-.63,m+.63,4,5.92),e(n,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let v=0;v<24;v++)e(n,11.592,11.633,m-.48,m+.48,4.11+v*.066,4.161+v*.066);e(s,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,v,i,c,d,u,h){const g=m-i/2,x=m+i/2,b=(S,w,M,k,I,A,q)=>e(S,w,M,v+(u>0?k:-I),v+(u>0?I:-k),c+A,c+q),y=h==="gate";y||b(t.glass,g,x,0,.035,0,d);for(const S of[g-.06,x])b(s,S,S+.06,-.012,y?.11:.122,-.04,d+.065);if(b(s,g-.09,x+.09,0,.11,d,d+.085),b(t.terracotta,g-.08,x+.08,0,.14,-.04,0),h==="grille"){for(let S=g;S<=x;S+=.106)b(r,S,S+.016,.118,.134,0,d);for(const S of[0,.19,d*.53,d-.18,d-.025])b(r,g,x,.104,.126,S,S+.024);for(const S of[g,x-.032])b(r,S,S+.032,.035,.14,0,d);b(n,m-.024,m+.024,.034,.06,0,d);return}const z=Math.ceil(i/.088);for(let S=0;S<z;S++){const w=g+S*i/z;b(S%5===1?t.timberBench:n,w,w+i/z-.003,.034,.063,.01,d)}for(const S of[g,m-.024,x-.048])b(n,S,S+.048,.06,.081,0,d);if(y){for(const S of[.01,d-.13])b(n,g,x,.064,.085,S,S+.112);b(t.brass,x-.14,x-.084,.064,.108,.89,1.04),b(t.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let S=.07;S<d-.06;S+=.06)b(n,g+.04,x-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,v,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,v,i,1.58,1.55,1,"grille");for(const[m,v,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,v,i,4.19,1.56,1,"shutter");for(const[m,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,v,1.38,4.05,1.63,-1,"shutter");for(const[m,v,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(s,m,v,i-.22,i+.108,6.18,6.36),e(s,m,v,i-.16,i+.045,6.36,6.47);e(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(n,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const v=m<31;e(s,v?m-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),e(s,v?m:32,v?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(s,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Ya(o(s),Array.from({length:43},(m,v)=>{const i=Math.cos(Math.PI*(1-v/42)),c=30.845+1.155*i,d=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,d,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(s,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(s,m,m+.06,.875,1.035,.42,.998);for(const[m,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(s,m,v,.947,1.08,.41,.91),e(s,m,v,.932,1.08,.91,.938);e(s,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const v of[-1.44,-1.226])e(r,m,m+.02,v,v+.02,2.58,2.89);const f=hi(new P0(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const l=ld();l.name="cast-lid";const p=o(l);for(let m=0;m<48;m++){let v=function(d,u){const h=29.99+Math.cos(d)*.192;return[h,Ge(h)+u,-.63+Math.sin(d)*.192]};const i=m*Math.PI/24,c=(m+1)*Math.PI/24;for(const d of[1,-1]){const u=d>0?.004:-.01,h=[0,d,0],g=p.vertex([29.99,Ge(29.99)+u,-.63],h,0,0),x=b=>p.vertex(v(b,u),h,.192*Math.cos(b),.192*Math.sin(b));p.tri(g,x(d>0?c:i),x(d>0?i:c))}p.quad(v(i,-.01),v(i,.004),v(c,.004),v(c,-.01))}for(const[m,v,i]of[[0,9.79,-1.06],[0,Oa,1.06],[hs[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=m;c<v;c+=.54){const d=Math.min(v,c+.54);e(s,c,d,i-.06,i+.06,.21,Ge(c)+.114),e(s,c,d,i-.049,i+.049,Ge(c)+.112,Ge(c)+.124)}for(const m of[.45,26.08]){const v=Ge(m);for(let i=0;i<57;i++)e(f,m-.055,m+.055,-1+i*.035,-.982+i*.035,v-.004,v+.007);for(const i of[m-.066,m+.055])e(f,i,i+.011,-1,1,v-.008,v+.008)}for(const[m,v,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=Ge(m)+(m<4?.075:.007);e(f,m-i/2,m+i/2,v-i*.42,v+i*.42,c-.03,c),e(f,m-i*.46,m+i*.46,v-i*.38,v+i*.38,c,c+.004);for(let d=-5;d<=5;d++){const u=m+d*i*.075;e(f,u-.004,u+.004,v-i*.34,v+i*.34,c+.004,c+.006)}}for(const[m,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=Ge(m),c=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,v-.065,v+.065,i,i+c),e(t.lanternPane,m-.11,m+.11,v-.11,v+.11,i+c-.16,i+c+.042),e(r,m-.133,m+.133,v-.133,v+.133,i+c+.04,i+c+.086),c>1){for(let d=0;d<9;d++){const u=.18-.017*d;e(r,m-u,m+u,v-u,v+u,i+c+.086+d*.02,i+c+.106+d*.02)}e(t.steel,m-.16,m+.16,v-.02,v+.086,i+2.28,i+2.39)}}}const Vl=()=>E0({key:"eva-pressed-clay",surface:y5+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${h0(ye.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${h0(ye.face.porch)};
  bool tread=face==${h0(ye.face.tread)};
  float approach=smoothstep(${h0(ye.blendStart)},${h0(ye.end)},uv.x);
  float pitch=(porch||tread)?${h0(ye.porch.pitch)}:${h0(ye.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${h0(ye.porch.halfJoint)}:mix(${h0(ye.clay.halfJoint)},${h0(ye.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${h0(ye.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Bl=()=>E0({key:"eva-lime",surface:`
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
}`}),Ni=()=>E0({key:"eva-earth",surface:`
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
}`});function Dd(t,o=1,e=!0){const s=new uo;s.name="W2",s.position.set(co.ox,0,co.oz),s.rotation.y=Math.atan2(-co.az,co.ax);const r=Vl(),n=Bl(),a=Ni(),f=new Map;function l(w){return f.has(w)||f.set(w,new F0),f.get(w)}function p(w,M,k,I,A,q,_){l(w).box(M,q,I,k,_,A)}function m(w,M,k,I,A,q=0,_=!1){const G=[M,...r1.filter(E=>E>M&&E<k),k];function T(E,R){return[E,Ge(E)+q,R+(_?Xo(E):0)]}for(let E=1;E<G.length;E++){const R=G[E-1],D=G[E];l(w).quadUV(T(R,I),T(R,A),T(D,A),T(D,I),[R,I],[R,A],[D,A],[D,I])}}let v=0;for(const w of ye.drains)m(r,v,w-ye.drainHalfWidth,-1,1),m(t.ironBlack,w-ye.drainHalfWidth,w+ye.drainHalfWidth,-1,1),v=w+ye.drainHalfWidth;m(r,v,Ke,-1,1,0,!0);const i=w=>{const[M,k]=S0(co,...rt(sn,ye.ramp.end,-w));return[M,.5,k]};l(r).quadUV([Ke,Ge(Ke),Xo(Ke)-1],[Ke,Ge(Ke),Xo(Ke)+1],i(1.05),i(-1.05),[Ke,-1],[Ke,1],[Ke+ye.gate-ye.ramp.end,1.05],[Ke+ye.gate-ye.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[w,M,k]of[[0,Oa,3.6],[hs[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,w,M,1,k,.06);for(const[w,M,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(r,w,M,1,k);for(const I of[w-.11,M])p(n,I,I+.11,1.1,k,.25,Ge(I)+.115)}m(r,20.78,23.61,-1.5,-1),m(r,11.45,16.3,-1.82,-1),m(r,9.9,11.45,-5.15,-1),p(n,9.79,9.9,-6,-1,.26,Ge(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),p(n,9.9,11.45,-5.25,-5.15,.26,.918),m(r,24.24,29.5,1,1.24),p(n,24.32,28.55,1.21,3.24,.3,.67);function c(w,M,k,I,A=2){p(n,w,M,k,I,0,Ge((w+M)/2)+A)}c(2.9,3.12,3.6,10.1);for(const w of[6.5,10.84,15.19])c(w,w+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(n,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[w,M]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,w,M,-1.5,-1,0,Ge(w)+.29);const I=Ge(w)+.29;p(a,w+.066,M-.066,-1.5+.01,-1.078,I,I+.022),p(n,w,M,-1.078,-.992,I,I+.067);for(const A of[w,M-.066])p(n,A,A+.066,-1.5,-1.078,I,I+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(n,29.68,32,-3.51,-1.8,3.13,6.31);function d(w,M,k,I,A,q,_=ye.face.tread){const G=l(t.terracotta),T=[[w,q,k],[w,q,I],[M,q,I],[M,q,k]],E=T.map(([D,,j])=>[D,A,j]);G.quad(E[3],E[2],E[1],E[0]);for(let D=0;D<4;D++){const j=(D+1)%4;G.quad(E[D],E[j],T[j],T[D])}const R=l(r);R.seed=_,R.quadUV([w,q,k],[w,q,I],[M,q,I],[M,q,k],[w,k],[w,I],[M,I],[M,k]),R.seed=ye.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,ye.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const u=(w,M)=>[w,Ge(w)+M,Xo(w)-1],h=(w,M)=>[[30.82,M,-1.8],u(30.82,w),u(32,w),[32,M,-1.8]];To(l(t.painted),h(0,.805),0,.32);const g=id();g.name="porch-mat",To(l(g),h(.015,.82),.015);for(const[w,M,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(q,_)=>[q,Ge(q),_],A=q=>Xo(q)-1;l(r).quadUV(I(w,k),I(w,A(w)),I(M,A(M)),I(M,k),[w,k-Xo(w)],[w,-1],[M,-1],[M,k-Xo(M)])}function x(w,M,k,I,A,q){const _=(G,T)=>[G,Ge(G)+A,T];To(l(q),[_(w,I),_(w,Xo(w)-1-k),_(M,Xo(M)-1-k),_(M,I)],0,.25)}const b=34.18,y=(w,M)=>[w,Ge(w)+.19,M];x(32.08,b-.08,0,-2.27,.17,n),To(l(a),[y(32.08,-2.27),y(32.08,Xo(32.08)-1.081),y(b-.08,Xo(b-.08)-1.081),y(b-.08,-2.27)],.02);for(const w of[32,b-.08])x(w,w+.08,0,-2.27,.24,n);const z=(w,M)=>[w,Ge(w)+.24,Xo(w)-1-M];To(l(n),[z(32.08,.081),z(32.08,0),z(b-.08,0),z(b-.08,.081)],.07),x(b,Ke,0,-1.96,.17,n),c(34.18,Ke,-2.32,-1.91,2.27);const S=Ke-32.94;l(n).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(r,29.5,Ke,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ya(l(t.painted),Array.from({length:31},(w,M)=>{const k=24.82+M*.047,I=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,I,.98],[k,I,1.32],[k,2.66,1.32]]}));for(const w of[24.9,26.02])p(n,w,w+.11,.986,1.31,.32,2.69);for(const[w,M]of[[24.24,24.9],[26.13,28.42]])p(n,w,M,1.006,1.262,2.61,2.716);p(n,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(n,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(n,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(n,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(n,31.91,32.04,.46,1.02,.31,6.26),p(n,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),Ed(t,l,p),e&&Wl(l,t,o);for(const[w,M]of f){const k=new K0(M.build(),w);k.name=w===r?"W2-clay":w===n?"W2-lime":w===a?"W2-earth":"W2-"+(Object.keys(t).find(I=>t[I]===w)??(w.name||"leaves")),k.castShadow=k.receiveShadow=!0,s.add(k)}return s}function jd(t,o){const e=new uo;e.name="W2-planting",e.position.set(co.ox,0,co.oz),e.rotation.y=Math.atan2(-co.az,co.ax);const s=new Map;Wl(a=>(s.has(a)||s.set(a,new F0),s.get(a)),t,o);const r=new Set(Object.values(t)),n=Array.from(s,([a,f])=>{const l=new K0(f.build(),a);return l.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return s.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of n)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function _c(t,o,e,s,r,n=r*.86){const[a,f]=rt(o,e,s);return{id:t,x:a,z:f,angle:Math.atan2(o.az,o.ax),along:r,across:n}}const{along:K1,across:J1}=Qe.pebbleMat,$l={id:"B0",lanes:on,rectangles:jo,mats:[_c("walkway",I0,(K1[0]+K1[1])/2,(J1[0]+J1[1])/2,(K1[1]-K1[0])/2,(J1[1]-J1[0])/2),_c("inner",Ne,4.85,0,.76),_c("miguel",Je,4.9,0,.8)]};function Gc(t){return{value:new Yo(t.ox,t.oz,t.ax,t.az)}}function Rd(t){const o=x3(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Gc(sn),uSouth:Gc(oo),uGateway:Gc(me),uDeck:{value:new Yo(le.x0,le.x1,le.z0,le.z1)}}}function Zs(t,o){const e=t.map(r=>r[0]),s=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function Ul(t){return Zs(t.flatMap(({x0:o,x1:e,z0:s,z1:r})=>[[o,s],[e,r]]),0)}const us={cervantes:Ti(0),west:ve(2,0),eva:Fn(0),east:Fn(Ke),south:ns(0,0),alberto:ve(qa,0)},Qs=[{id:"B0",bounds:c1,joins:["cervantes","east","south","alberto"],surface:$l},{id:"E1",bounds:Zs([us.alberto,ve(Na,0)],6),joins:["alberto"]},{id:"W1",bounds:Zs([us.west,us.cervantes,ve(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Zs([Js(-2,-2),Js(-2,10.5),Js(53,-2),Js(53,10.5),us.west,us.eva],3),joins:["west","eva"]},{id:"W2",bounds:Zs([us.eva,us.east],4),joins:["eva","east"]},{id:"MP2",bounds:Zs(Va.flatMap(({a:t,b:o,l:e,r:s,t:r,s:n})=>[ns(t,e),ns(t,r),ns(o,s),ns(o,n)]),4),joins:["south"]}],h1=Ul(Qs.map(t=>t.bounds)),Wd={x0:-245,x1:-75,z0:-35,z1:135},Ol=Ul([Wd,Z5,Zs([[h1.x0,h1.z0],[h1.x1,h1.z1]],12)]),Cd=Qs.flatMap(t=>t.surface?[t.surface]:[]);function Ld(t,o,e){const s=[{id:"W1",build:()=>W3(o,e)},{id:"W2",build:()=>jd(o,e)}],r=new Set(Qs.map(a=>a.id));if(r.size!==Qs.length)throw Error("Duplicate section ID");for(const[a,[f,l]]of Object.entries(us)){const p=Qs.filter(m=>m.joins.includes(a));if(p.length!==2||p.some(({bounds:m})=>f<m.x0||f>m.x1||l<m.z0||l>m.z1))throw Error("Unpaired or uncovered join "+a)}const n=s.map(({id:a,build:f})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const l=Qs.find(i=>i.id===a).bounds;let p;function m(){p==null||p.userData.dispose(),p=void 0}function v(i,c,d){const u=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!p&&u<=26)p=f(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&u>(d?26:32))m();else return!1;return!0}return{update:v,release:m}});return{update(a,f,l=!1){let p=!1;for(const m of n)m.update(a,f,l)&&(p=!0);return p},dispose(){for(const a of n)a.release()}}}function Fd(){const t=Ki.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
#ifndef PILOT_STANDARD // PILOT_PCSS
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
#else
float getShadow(`,e=t.indexOf("float getShadow("),s=t.indexOf(`
	}`,e)+3;Ki.shadowmap_pars_fragment=t.slice(0,e)+o+t.slice(e+16,s)+`
#endif
`+t.slice(s)}function Nd(t,o,e,s){const r=s??h1,n=s??Ol,a=new tt((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const f=a.clone().addScaledVector(o,200);t.position.copy(f),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(f),l.lookAt(a),l.updateMatrixWorld(!0);const p=l.matrixWorldInverse.copy(l.matrixWorld).invert(),m=s?[s]:Qs.map(k=>k.bounds);let v=1/0,i=-1/0,c=1/0,d=-1/0;const u=new tt;for(const k of m)for(const I of[k.x0-3,k.x1+3])for(const A of[k.z0-3,k.z1+3])for(const q of[s?-4:-.5,8])u.set(I,q,A).applyMatrix4(p),v=Math.min(v,u.x),i=Math.max(i,u.x),c=Math.min(c,u.y),d=Math.max(d,u.y);let h=1/0,g=-1/0;for(const k of[n.x0,n.x1])for(const I of[n.z0,n.z1])for(const A of[s?-4:-1,14])u.set(k,A,I).applyMatrix4(p),h=Math.min(h,-u.z),g=Math.max(g,-u.z);l.left=v,l.right=i,l.bottom=c,l.top=d,l.near=Math.max(.5,h-5),l.far=g+5,l.updateProjectionMatrix();const x=i-v,b=d-c,y=e/Math.max(x,b),z=Math.min(e,Math.max(256,Math.ceil(x*y/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(b*y/64)*64));t.shadow.mapSize.set(z,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const w=l.far-l.near,M=Math.max(x,b)/e;return t.shadow.bias=-.05/w,t.shadow.normalBias=M*2.6,t.shadow.radius=1,oe.uPcss.value.set(w,M,2*Math.tan(.265*Math.PI/180),14),{range:w,texelM:M}}const S2="villacana-pilot-settings-v2";class P2{constructor(o={}){x0(this,"value");x0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(S2)??"{}")}catch{}this.value={...d2,...e,...o},this.value.quality in zs||(this.value.quality=d2.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(S2,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Vd(){const{scene:t}=await new Eh().loadAsync(m5("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Is.x,Is.soil-.012,Is.z),t.rotation.y=Is.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof K0))return;const e=o.material,s=e.name==="banana-leaf";o.material=E0({key:e.name,params:{side:xo,map:e.map,alphaTest:e.alphaTest},translucency:s,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var n;return(n=e.emissiveMap)==null?void 0:n.dispose()}),e.dispose()}),t}const tc=E1.terraces.find(t=>t.id==="north-pool-north-patios"),L1=E1.terraces.find(t=>t.id==="north-pool-west-terrace"),fo=L1.rise,I2=L1.outline,Q1=L1.planting,Ws=tc.rise,Bd=tc.planting;function Hl({outline:t,openings:o,rise:e,edges:s}){return s.map(({kind:r},n)=>{const a=t[n],f=t[(n+1)%t.length],l=Math.hypot(f[0]-a[0],f[1]-a[1]),p=(f[0]-a[0])/l,m=(f[1]-a[1])/l,v=(d,u=0)=>[a[0]+p*d+m*u,a[1]+m*d-p*u],i=o.find(d=>d.edge===n),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:r,point:v,dx:p,dz:m,len:l,solid:c,cut:i,rise:e}})}const Yl=Hl(tc),En=Hl(L1);function $d(t,o){const e=[],{thickness:s,coping:r}=L1.face;for(const{point:n,kind:a,dx:f,dz:l,len:p,cut:m,rise:v}of En){const i=(A,q,_,G,T,E,R)=>{const[D,j]=n((q+_)/2,(G+T)/2);A.obox(D,j,f,l,_-q,T-G,E,R)};if(!m){if(e.push(n(0)),a==="house")continue;i(t.stucco,-.04,p+.04,0,s,-.06,v-.005),a==="face"&&i(t.painted,-.04,p+.04,-r.overhang,s,v-.005,v+r.height);continue}const{stair:c,width:d}=m,u=v/c.risers,h=(c.risers-1)*c.tread;e.push(n(0),n(0,h),n(d,h),n(d));for(const A of[-s,d])i(t.stucco,A,A+s,0,h,-.06,v-.005),i(t.painted,A,A+s,0,h,v-.005,v+r.height);const g=(A,q,_)=>{const[G,T]=n(A,q);return[G,_,T]};for(let A=0;A<c.risers;A++){const q=A*c.tread,_=A*u,G=A===c.risers-1;i(t.terra,0,d,q,G?q+.04:h,_,_+u-(G?.004:0));const T=Math.round(d/(u*.8));o.quadUV(g(0,q-.002,_),g(d,q-.002,_),g(d,q-.002,_+u),g(0,q-.002,_+u),[0,0],[T,0],[T,1],[0,1])}const x=d-.08,b=.12,y=h+.35,z=A=>u+.9+(v-u)*(A-b)/(y-b);for(const A of[b,h/2,y]){const q=u*Math.min(c.risers,1+Math.floor(A/c.tread));i(t.ironB,x-.02,x+.02,A-.02,A+.02,q-.004,z(A)),i(t.ironB,x-.049,x+.049,A-.05,A+.05,q-.003,q+.012),i(t.ironB,x-.031,x+.031,A-.031,A+.031,q+.011,q+.037),i(t.ironB,x-.025,x+.025,A-.025,A+.025,z(A)-.067,z(A)-.036)}const S=t.ironB,w=.0225,M=A=>[g(x-w,A,z(A)-w),g(x+w,A,z(A)-w),g(x+w,A,z(A)+w),g(x-w,A,z(A)+w)],k=M(b-w),I=M(y+w);S.quad(...k),S.quad(I[3],I[2],I[1],I[0]);for(let A=0;A<4;A++){const q=(A+1)%4;S.quad(k[A],I[A],I[q],k[q])}}o.horizontal(e,fo),Hd(t,fo,o)}function Ud(t){const o=new F0,e=[],{thickness:s,coping:r}=tc.face,n=Ws;for(const{kind:a,point:f,dx:l,dz:p,solid:m,cut:v}of Yl){const i=(b,y,z,S,w,M,k)=>{const[I,A]=f((y+z)/2,(S+w)/2);b.obox(I,A,l,p,z-y,w-S,M,k)};if(e.push(f(0)),a==="house")continue;for(const[b,y]of m){const z=b===0?b-.02:b,S=v&&b===0?y:y+.02;i(t.stucco,z,S,0,s,-.06,n-.005),a==="face"&&i(t.painted,z,S,-r.overhang,s,n-.005,n+r.height)}if(!v)continue;const{at:c,width:d,stair:u}=v,h=c+d,g=u.tread,x=n/u.risers;e.push(f(c),f(c,g),f(h,g),f(h)),i(t.stucco,c,h,0,g,-.06,x-.004),i(t.stucco,c,h,g,g+.04,x-.006,n-.004),o.horizontal([f(c),f(c,g),f(h,g),f(h)],x);for(const b of[0,g]){const y=b===0?x:n;i(t.painted,c,h,b-.004,b+.052,y-.018,y+.006)}for(const b of[c-s,h])i(t.stucco,b,b+s,s-.002,g,-.06,n-.005),i(t.painted,b,b+s,s,g,n-.005,n+r.height)}return o.horizontal(e,n),$d(t,o),o}const Xl=[0,.2,.7,.7],Zl=[.86,.2,1,.9],Kl=[0,0,.7,.7];function Tc(t,o,e){const{at:s,turn:r=0}=to.furniture.find(c=>c.id===t),n=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,f=Math.cos(a),l=Math.sin(a),[p,m,v,i]=o;return`{
    vec2 q=mat2(${f},${l},${-l},${f})*(wp.xz-vec2(${s.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${m}),vec2(${v/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,d])=>`contact*=footprint(q-vec2(${c},${d}),vec2(${n}),.015,.455);`).join(`
`)}
    }
  }`}function qc(t,o){const{at:e,turn:s=0}=to.furniture.find(f=>f.id===t),r=s*Math.PI/180,n=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${n},${a},${-a},${n})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Od(){return E0({key:"north-patio-stone",surface:Yr+`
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
  if(wn.y>.99 && abs(wp.y-${Ws.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${qc("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${qc("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${qc("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${fo.toFixed(3)})<.001) {
    float contact=1.;
    ${Tc("nw-terrace-table",Xl,[[0,-.42]])}
    ${Tc("nw-terrace-dining",Zl,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Tc("nw-terrace-bistro",Kl,[[-.62,0],[.62,0]])}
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
}`})}function Hd(t,o,e){const s=t.painted;function r(d){const{at:u,turn:h=0}=to.furniture.find(w=>w.id===d),g=h*Math.PI/180,x=Math.cos(g),b=Math.sin(g);function y(w,M,k,I,A,q){const _=u[0]+x*w+b*M,G=u[1]-b*w+x*M;if(s.obox(_,G,x,-b,k,I,o+A,o+q),A>0){const T=(E,R)=>[_+(E*x*k+R*b*I)/2,o+A,G+(R*x*I-E*b*k)/2];s.quad(T(-1,-1),T(1,-1),T(1,1),T(-1,1))}}function z(w,M,k,I){for(const _ of[-1,1]){for(const G of[-1,1])y(w+_*(k/2-.048),M+G*(I/2-.048),.041,.041,0,.728);y(w,M+_*(I/2-.048),k-.112,.032,.667,.725),y(w+_*(k/2-.048),M,.032,I-.112,.667,.725)}const A=8,q=(k-.06)/A;for(const _ of[-1,1])y(w+_*(k/2-.015),M,.03,I,.725,.755),y(w,M+_*(I/2-.015),k-.06,.03,.725,.755);for(let _=0;_<A;_++)y(w+(_-3.5)*q,M,q-.004,I-.06,.726,.754)}function S(w,M,k,I=!1){const A=(q,_,G,T,E,R)=>I?y(w+_*k,M+q,T,G,E,R):y(w+q,M+_*k,G,T,E,R);for(const q of[-1,1])A(q*.205,-.2,.03,.03,0,.42),A(q*.205,.2,.03,.03,0,.865);A(0,0,.46,.46,.42,.455);for(let q=0;q<5;q++){const _=.485+q*.08;A(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:S}}const n=r("nw-terrace-table");n.table(...Xl),n.chair(0,-.42,-1);const[a,f]=to.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;s.obox(a,f,1,0,.43,.43,o,o+.075),s.obox(a,f,1,0,.042,.042,o+.075,o+2.54),s.obox(a,f,1,0,.076,.076,o+2.51,o+2.56);const l=(d,u,h)=>{const g=d*Math.PI/8;return[a+h*Math.cos(g),o+u,f+h*Math.sin(g)]},p=d=>l(d,d%2?1.17:1.08,d%2?.117:.169),m=d=>l(d,2.2,d%2?.054:.08),v=d=>l(d,2.52,.032);for(let d=0;d<16;d++)e.quad(p(d),p(d+1),l(d+1,1.26,.02),l(d,1.26,.02)),e.quad(p(d),m(d),m(d+1),p(d+1)),e.quad(m(d),v(d),v(d+1),m(d+1));const i=r("nw-terrace-dining");i.table(...Zl);for(const d of[-1,1])for(const u of[-.25,.25])i.chair(.86+u,.2+d*.75,d);const c=r("nw-terrace-bistro");c.table(...Kl);for(const d of[-1,1])c.chair(.62*d,0,d,!0)}const{grilleStation:Jl,lantern:Yd,shoulderStations:ja}=Dh,Ql=-.36,th=[{centre:ja[0],shift:Ql},{centre:ja[1],shift:0},{centre:Jl,shift:0}],na=Z0(ro.lane.to,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),eh=.0101,Pn=.742,Xd=(t,o)=>rt(na,-t+eh*o,o);function Zd(t,o){if(Math.abs(t-na.ox)>2.1||Math.abs(o-na.oz)>2.1)return!1;const[e,s]=S0(na,t,o),r=-e+eh*s;return Math.abs(s)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(s)>.705}function Kd(t){const o=(e,s,r,n)=>{const a=n.map(([f,l])=>Xd(f,s*l));s<0&&a.reverse(),e.horizontal(a,r);for(let f=0;f<a.length;f++){const[l,p]=a[f],[m,v]=a[(f+1)%a.length];e.quad([l,-.012,p],[m,-.012,v],[m,r,v],[l,r,p])}};for(const e of[1,-1]){const s=e>0,r=s?5.91:1.67,n=s?7.34:1.81,a=Pn,f=.886,l=f-.006;o(t.painted,e,s?.5:.208,[[a,a],[r,a],[r,f],[f,f],[f,n],[a,n]]),s?o(t.coir,e,.385,[[l,l],[r,l],[r,2.09],[1.93,2.09],[1.93,n],[l,n]]):o(t.coir,e,.138,[[l,l],[r,l],[r,n],[l,n]])}}function Jd(t){const[,o,e]=on.find(f=>f.id==="cervantes").pts,s=Z0(o,[e[0]-o[0],e[1]-o[1]]),r=(f,l,p,m,v,i,c)=>{const[d,u,h,g]=_e(s,l,p,-v,-m),x=([b,y],z)=>[b,z,y];f.quad(x(g,i),x(h,i),x(h,c),x(g,c)),f.quad(x(u,i),x(d,i),x(d,c),x(u,c)),f.horizontal([d,u,h,g],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),an(t.painted,s,1.85,.91,5.99,-1.9,-1.87),an(t.painted,s,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[n,a]=rt(s,3.45,-1.385);t.coir.obox(n,a,s.ax,s.az,4.55,1.045,-.01,.138)}function Qd(t){const o=new F0,e=(n,a,f,l,p,m)=>{const[v,i]=rt(na,-(n+a)/2,(f+l)/2);o.obox(v,i,na.ax,na.az,a-n,l-f,p,m)};o.seed=-1,e(.768,1.205,-Pn,Pn,-.006,.0015),o.seed=0,e(.9,1.06,-Pn,Pn,.0015,.003),o.seed=1,e(.9,.914,-Pn,Pn,.003,.006),e(1.046,1.06,-Pn,Pn,.003,.006);for(let n=0;n<=49;n++){const a=(n-24.5)*.03;e(.914,1.046,Math.max(-Pn,a-.008),Math.min(Pn,a+.008),.003,.006)}const s=E0({key:"elena-corner-drain",surface:`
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
}`}),r=new K0(o.build(),s);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function an(t,o,e,s,r,n,a){t.horizontal(_e(o,s,r,n,a),e,!1)}function oh(t){const o=(s,r,n,a,f,l,p)=>{const[m,v]=rt(t,(r+n)/2,(a+f)/2);s.obox(m,v,t.ax,t.az,n-r,f-a,l,p)};return{box:o,cap:(s,r,n,[a,f,l,p],[m,v,i,c])=>{o(s,a,f,l,p,r,n),a<m&&an(s,t,r,a,m,l,p),v<f&&an(s,t,r,v,f,l,p),l<i&&an(s,t,r,m,v,l,i),c<p&&an(s,t,r,m,v,c,p)}}}function tf(t){const{from:o,to:e}=ro.lane,s=Z0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:n}=oh(s);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),n(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:f,width:l}=ro.gardenWindow,p=-1.5-l/2,m=-1.5+l/2,v=a+f;r(t.timberDark,19.675,19.715,p,m,a,v);for(let w=0;w<24;w++){const M=a+w*f/24;r(t.timberDark,19.713,19.73,p+.025,m-.025,M,M+f/24-.007),w>0&&an(t.timberDark,s,M,19.715,19.73,p+.025,m-.025)}r(t.painted,19.66,19.84,p-.045,m+.045,a-.075,a-.021),an(t.painted,s,a-.075,19.68,19.84,p-.045,m+.045),n(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,m+.053],[19.66,19.84,p-.045,m+.045]);for(let w=0;w<=6;w++){const M=p+.02+w*(l-.04)/6;r(t.ironG,19.782,19.802,M-.009,M+.009,a,v)}for(const w of[a+.05,v-.055]){r(t.ironG,19.798,19.822,p,m,w,w+.023);for(const M of[p+.02,m-.02])r(t.ironG,19.672,19.8,M-.012,M+.012,w,w+.023)}const i=rt(s,18.55,1.16),c=rt(s,19.55,.819),d=c[0]-i[0],u=c[1]-i[1],h=Math.hypot(d,u);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,d/h,u/h,h,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const w of[-1,1]){const M=w*(Y0+.125),k=(I,A,q,_,G)=>{const[T,E]=rt(I0,(I+A)/2,M);t.painted.obox(T,E,I0.ax,I0.az,A-I,2*q,_,G),an(t.painted,I0,_,I,A,M-q,M+q)};k(-.325,-.29,.153,.776,1.633),k(-.339,.014,.182,1.633,1.67),k(-.357,.043,.201,1.67,1.75),k(-.367,.049,.206,1.75,1.768)}const{station:g,offset:x}=Yd,b=(w,M,k,I,A,q)=>{r(t.ironB,w,M,k,I,A,q),an(t.ironB,s,A,w,M,k,I)};b(g-.044,g+.044,1.333,1.373,1.816,2.112);for(const w of[1.86,2.046])b(g-.018,20.076,1.35,1.389,w,w+.032);b(g-.016,g+.016,x-.016,1.35,1.971,2.001),b(g-.021,g+.021,x-.021,x+.021,1.95,2.04);const y=(w,M)=>{const k=w/28,I=k*Math.PI*1.7,A=.128-.105*k+(M<2?.009:-.009),[q,_]=rt(s,g+(M===0||M===3?.011:-.011),1.208+A*Math.cos(I));return[q,1.93-A*Math.sin(I),_]};for(let w=0;w<28;w++)for(let M=0;M<4;M++){const k=(M+1)%4;t.ironB.quad(y(w,M),y(w,k),y(w+1,k),y(w+1,M))}t.ironB.quad(y(28,0),y(28,1),y(28,2),y(28,3));const z=(w,M,k)=>b(g-w,g+w,x-w,x+w,M,k);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const S=(w,M,k,I,A,q)=>{const _=(G,T,E,R=0)=>{const D=G%4<2?1:-1,j=(G+1)%4<2?1:-1,[W,L]=rt(s,g+D*T-j*R,x+j*T+D*R);return[W,E,L]};for(let G=0;G<4;G++)if(w.quad(_(G,k,M),_(G+1,k,M),_(G+1,A,I),_(G,A,I)),q)for(const T of[G,G+1]){const E=T===G?q:-q,R=_(T,k+.002,M),D=_(T,k+.002,M,E),j=_(T,A+.002,I,E),W=_(T,A+.002,I);E>0?t.ironB.quad(R,D,j,W):t.ironB.quad(D,R,W,j)}};S(t.ceramic,2.065,.072,2.294,.112,.012),S(t.ironB,2.315,.121,2.369,.03,0),S(t.ironB,2.384,.014,2.404,.027,0),S(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((i[0]+c[0])/2+.15*s.cx,(i[1]+c[1])/2+.15*s.cz,d/h,u/h,h,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),n(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:w,shift:M}of th){const[k,I]=rt(s,0,M);ef(t,{...s,ox:k,oz:I},w,M?2.24:2.04)}Kd(t),Jd(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function ef(t,o,e,s){const{box:r,cap:n}=oh(o),a=(l,p,m,v,i,c,d)=>r(l,e+p,e+m,v,i,c,d);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,s,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),an(t.painted,o,.055,e-.63,e+.63,1.57,2.02),n(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),an(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),an(t.stucco,o,1.81,e-.565,e+.565,s,2.415),n(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),n(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,l,l+.018)}const f=(l,p,m)=>{const[v,i]=rt(o,e+l,p);return[v,m,i]};for(let l=0;l<11;l++){const p=(l-5)*.109,m=l%2===1,v=(c,d)=>{const u=m?20:1,h=(g,x)=>{const b=Math.PI*(4*g/u+x/2+.25);return f(p+.013*Math.cos(b),1.608+.013*Math.sin(b),c+(d-c)*g/u)};for(let g=0;g<u;g++)for(let x=0;x<4;x++)t.ironG.quad(h(g,x),h(g+1,x),h(g+1,x+1),h(g,x+1))};if(!m){v(.4,2.409);continue}v(.4,1.526),v(1.654,2.409);const i=(c,d,u)=>{const h=Math.PI*c/8;return f(p+(.045+d)*Math.cos(h),u,1.59+(.069+d)*Math.sin(h))};for(let c=0;c<16;c++){for(const d of[1.598,1.618]){const u=d===1.618?c:c+1,h=2*c+1-u;t.ironG.quad(i(u,.008,d),i(h,.008,d),i(h,-.008,d),i(u,-.008,d))}for(const d of[-.008,.008]){const u=d<0?c:c+1,h=2*c+1-u;t.ironG.quad(i(u,d,1.618),i(h,d,1.618),i(h,d,1.598),i(u,d,1.598))}}}}function of(t,o){const e=new F0;for(const{centre:n,shift:a}of th){const[f,l]=rt(o,0,a),p={...o,ox:f,oz:l},m=(v,i,c,d,u,h)=>{const[g,x]=rt(p,n+v,(c+d)/2);e.obox(g,x,p.ax,p.az,i,d-c,u,h)};e.seed=-1,m(0,.88,1.896,1.95,1.4,2.425);for(const v of[-.22,.22]){e.seed=0;for(const i of[v-.194,v+.194])m(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){m(v,.35,1.852,1.905,i,i+.052);const c=n+v;i>1.404&&an(e,p,i,c-.172,c+.172,1.852,1.896)}for(let i=0;i<22;i++){e.seed=1+i+(v>0?22:0);const c=1.456+.039*i+(i>=11?.052:0),d=(h,g,x)=>{const[b,y]=rt(p,n+v+h*.174,1.852+g);return[b,c+x,y]},u=(h,g,x,b)=>e.quad(d(1,h,g),d(-1,h,g),d(-1,x,b),d(1,x,b));u(0,0,0,.007),u(0,.007,.003,.0115),u(.003,.0115,.048,.034),u(.048,.024,0,0)}}}const s=E0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${ja[0]}) < 1.;
  float u = gate ? station - ${ja[0]} :
    (abs(station - ${ja[1]}) < 1. ? station - ${ja[1]} : station - ${Jl});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Ql} : 0.);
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
}`}),r=new K0(e.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function nf(t,o){const{from:e,to:s}=ro.lane,r=Z0(e,[s[0]-e[0],s[1]-e[1]]);of(t,r),Qd(t);const n=(k,I,A)=>{const[q,_]=rt(r,k,I);return new tt(q,A,_)},a=s0(2461),f=new F0,l=[],p=[],m=new tt(0,1,0),v=(k,I,A,q)=>{const _=I.clone().sub(k).normalize(),G=new tt(-r.cx,0,-r.cz).cross(_).normalize(),T=_.clone().cross(G),E=(j,W,L)=>{const N=L*Math.PI/3;return j.clone().addScaledVector(G,W*Math.cos(N)).addScaledVector(T,W*Math.sin(N)).toArray()},R=k.clone().addScaledVector(_,-A*.55),D=I.clone().addScaledVector(_,q*.55);for(let j=0;j<6;j++)f.quad(E(R,A,j),E(R,A,j+1),E(D,q,j+1),E(D,q,j))},i=(k,I)=>{v(k,I,.007,.002);for(let A=0;A<9;A++){const q=k.clone().lerp(I,.2+.1*A),_=A*2.4+a()*.5,G=new tt(Math.cos(_),a()-.53,Math.sin(_)).normalize(),T=new bn().setFromUnitVectors(m,G);T.multiply(new bn().setFromAxisAngle(m,a()*Math.PI));const E=.061+.047*a();l.push(new Ve().compose(q,T,new tt(E,E,E))),p.push(new P0(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(k,I,A)=>{const q=new Ds(k),_=6*(k.length-1),G=q.getPoints(_),T=new tt(-r.cx,0,-r.cz),E=G.map((R,D)=>{const j=q.getTangent(D/_),W=T.clone().cross(j).normalize(),L=j.clone().cross(W),N=X0.lerp(I,A,D/_)*(1+.06*Math.cos(1.2*D));return Array.from({length:10},(U,V)=>{const B=V*Math.PI/5+.016*D,$=N*(1+.09*Math.cos(3*B+.13*D));return R.clone().addScaledVector(W,$*Math.cos(B)).addScaledVector(L,$*Math.sin(B)).toArray()})});for(let R=1;R<E.length;R++){const D=E[R-1],j=E[R];for(let W=0;W<10;W++)f.quad(D[W],D[(W+1)%10],j[(W+1)%10],j[W])}return G},d=n(28.33,1.875,1.015),u=c([n(28.28,1.83,0),n(28.29,1.87,.48),n(28.31,1.89,.82),d,n(28.43,1.84,1.19),n(28.47,1.79,1.36),n(28.46,1.81,1.58),n(28.41,1.84,1.74),n(28.34,1.87,1.88)],.064,.026),h=[c([d,n(28.27,1.89,1.14),n(28.2,1.87,1.23),n(28.03,1.85,1.26),n(27.79,1.82,1.39)],.044,.019),c([u[24],n(28.49,1.77,1.24),n(28.53,1.73,1.37)],.022,.006),c([u[48],n(28.23,1.86,1.93),n(28.06,1.85,2.04),n(27.94,1.82,2.18),n(27.81,1.81,2.42)],.029,.012),c([u[43],n(28.43,1.78,1.96),n(28.39,1.76,2.11),n(28.32,1.79,2.32)],.019,.005),c([u[17],n(28.33,1.78,.99),n(28.24,1.77,1.15)],.015,.005)];for(const k of h)for(let I=0;I<7;I++){const A=k[Math.round((k.length-1)*(.13+.14*I))],q=new tt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);i(A,A.clone().add(q).addScaledVector(new tt(r.cx,0,r.cz),-.105))}for(let k=0;k<13;k++){const I=18.65+.1*k,A=Math.max(1.04,1.32-.341*(I-18.55)),q=n(I,A,.15),_=n(I,A,.35+a()*.09);v(q,_,.016,.011);for(let G=0;G<11;G++){const T=G*2.4+a()*.3,E=n(I+.105*Math.cos(T),A+.15*Math.sin(T),.43+a()*.21);i(q.clone().lerp(_,.35+.065*G),E)}}const g=[c([h[0][12],n(28.16,1.83,1.36),n(28.22,1.81,1.51)],.024,.008),c([h[0][20],n(27.87,1.83,1.48),n(27.91,1.85,1.67),n(27.86,1.84,1.83),h[2][15]],.028,.008),c([h[2][7],n(28.15,1.82,2.08),n(28.21,1.81,2.32),n(28.16,1.8,2.53)],.015,.004)],x=new tt(-r.cx,0,-r.cz),b=new tt(r.ax,0,r.az),y=(k,I,A,q,_)=>{const G=new bn().setFromUnitVectors(m,I.normalize());G.multiply(new bn().setFromAxisAngle(m,a()*Math.PI)),l.push(new Ve().compose(k,G,new tt(A*q,A,A))),p.push(_)};for(const k of[...g,h[0],h[2],h[3],u.slice(15)])for(let I=2;I<k.length;I+=3){const A=k[I],q=a()*.18+.055,_=A.clone().addScaledVector(b,(a()-.5)*.3).addScaledVector(x,.045+a()*.105).addScaledVector(m,q);v(A,_,.005,.0018);for(let G=0;G<8;G++){const T=G*2.4+I,E=b.clone().multiplyScalar(Math.cos(T)).addScaledVector(x,.4+.65*Math.sin(T)).addScaledVector(m,a()-.9),R=new P0(.042,.087,.027).lerp(new P0(.145,.182,.044),a()**3);y(A.clone().lerp(_,.16+.12*G),E,.078+.046*a(),1.24,R)}}const z=(k,I,A,q)=>{const _=n(k,1.45,I);for(let G=0;G<212;G++){const T=.5+.5*Math.cos(G*2.39996),E=a()*Math.PI*1.26-.63*Math.PI,R=1.36*T-.36,D=Math.sqrt(1-R*R),j=b.clone().multiplyScalar(D*Math.sin(E)).addScaledVector(x,D*Math.cos(E)).addScaledVector(m,.85*R),W=_.clone().addScaledVector(j,A*.87),L=_.clone().addScaledVector(j,A*(.96+.12*a())).addScaledVector(m,.015+a()*.032);v(W,L,.003,.0016);const U=q&&a()<.29?new P0(.32,.35,.076):new P0(.059,.126,.038);for(let V=0;V<5;V++){const B=2.4*V+G,$=j.clone().multiplyScalar(.6).addScaledVector(m,.24+a()*.56).addScaledVector(x,.85*Math.cos(B)).addScaledVector(b,.85*Math.sin(B)),O=U.clone().multiplyScalar((.54+a()*.82)*(.82+.38*T));y(W.clone().lerp(L,.32+.17*V),$,.071+a()*.043,1.08,O)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const S=new bo;S.setAttribute("position",new Ie([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),S.setAttribute("uv",new Ie([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),S.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),S.computeVertexNormals();const w=new _i(S,o.leaves,l.length);l.forEach((k,I)=>{w.setMatrixAt(I,k),w.setColorAt(I,p[I])});const M=new K0(f.build(),o.bark);M.name="elena-grille-cane",w.name="elena-grille-leaves";for(const k of[M,w])k.castShadow=k.receiveShadow=!0,t.add(k)}const sf=new Set(cs.map(t=>t.id)),af=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),D0=(t,o,e)=>[t,o,e],$0=(t,o,e)=>new tt(t,o,e);function rf(){const t=E0({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function un(t){const o=[];for(const e of t){const s=o[o.length-1];(!s||Math.hypot(e[0]-s[0],e[1]-s[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],s=o[o.length-1];if(Math.hypot(e[0]-s[0],e[1]-s[1])<=.02)o.pop();else break}return o}function kn(t,o){return qo(t)>0===o?t:[...t].reverse()}function cf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const s=t[e],r=t[(e+1)%t.length],n=t[(e+2)%t.length],a=(r[0]-s[0])*(n[1]-r[1])-(r[1]-s[1])*(n[0]-r[0]);if(Math.abs(a)<1e-4)continue;const f=a>0?1:-1;if(o===0)o=f;else if(o!==f)return!1}return o!==0}function Gn(t){let o=1/0;for(const[e,s]of t)o=Math.min(o,gt(e,s));return Number.isFinite(o)?o:-1}function Gt(t,o,e,s,r,n,a,f,l,p=f){if(n<=1e-4||a<=1e-4||l<=f)return;const m=-r,v=s,i=n*.5,c=a*.5,d=(z,S)=>[o+s*z+m*S,e+r*z+v*S],u=d(-i,-c),h=d(i,-c),g=d(i,c),x=d(-i,c),b=f-p,y=(z,S)=>t.quad(D0(z[0],f,z[1]),D0(S[0],f,S[1]),D0(S[0],l,S[1]),D0(z[0],l,z[1]),0,b);y(h,u),y(g,h),y(x,g),y(u,x),t.quad(D0(u[0],l,u[1]),D0(x[0],l,x[1]),D0(g[0],l,g[1]),D0(h[0],l,h[1])),t.quad(D0(h[0],f,h[1]),D0(g[0],f,g[1]),D0(x[0],f,x[1]),D0(u[0],f,u[1]))}function we(t,o,e,s,r,n,a=r,f=n,l=Math.min(r,a),p=t,m=t){const v=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(v,i);if(c<.01||n<=r||f<=a)return;const d=v/c,h=-(i/c)*s*.5,g=d*s*.5,x=[o[0]-h,o[1]-g],b=[o[0]+h,o[1]+g],y=[e[0]-h,e[1]-g],z=[e[0]+h,e[1]+g],S=r-l,w=a-l;p.quadUV(D0(y[0],a,y[1]),D0(x[0],r,x[1]),D0(x[0],n,x[1]),D0(y[0],f,y[1]),[0,w],[c,S],[c,n-l],[0,f-l]),m.quadUV(D0(b[0],r,b[1]),D0(z[0],a,z[1]),D0(z[0],f,z[1]),D0(b[0],n,b[1]),[0,S],[c,w],[c,f-l],[0,n-l]),t.quadUV(D0(x[0],r,x[1]),D0(b[0],r,b[1]),D0(b[0],n,b[1]),D0(x[0],n,x[1]),[0,S],[s,S],[s,n-l],[0,n-l]),t.quadUV(D0(z[0],a,z[1]),D0(y[0],a,y[1]),D0(y[0],f,y[1]),D0(z[0],f,z[1]),[0,w],[s,w],[s,f-l],[0,f-l]),t.quad(D0(x[0],n,x[1]),D0(b[0],n,b[1]),D0(z[0],f,z[1]),D0(y[0],f,y[1])),t.quad(D0(y[0],a,y[1]),D0(z[0],a,z[1]),D0(b[0],r,b[1]),D0(x[0],r,x[1]))}function je(t,o,e,s,r,n=r,a=.08){const f=e[0]-o[0],l=e[1]-o[1],p=Math.hypot(f,l);if(p<.01)return;const m=f/p,v=l/p,i=-v,c=m,d=.02,u=[o[0]-m*d,o[1]-v*d],h=[e[0]+m*d,e[1]+v*d],g=s*.5,x=s*.34,b=a*.42;Ya(t,[[D0(u[0]-i*g,r,u[1]-c*g),D0(u[0]-i*g,r+b,u[1]-c*g),D0(u[0]+i*g,r+b,u[1]+c*g),D0(u[0]+i*g,r,u[1]+c*g)],[D0(h[0]-i*g,n,h[1]-c*g),D0(h[0]-i*g,n+b,h[1]-c*g),D0(h[0]+i*g,n+b,h[1]+c*g),D0(h[0]+i*g,n,h[1]+c*g)]]),Ya(t,[[D0(u[0]-i*g,r+b,u[1]-c*g),D0(u[0]-i*x,r+a,u[1]-c*x),D0(u[0]+i*x,r+a,u[1]+c*x),D0(u[0]+i*g,r+b,u[1]+c*g)],[D0(h[0]-i*g,n+b,h[1]-c*g),D0(h[0]-i*x,n+a,h[1]-c*x),D0(h[0]+i*x,n+a,h[1]+c*x),D0(h[0]+i*g,n+b,h[1]+c*g)]])}function Wo(t,o,e,s,r,n=[],a=s){const f=un(e),l=qo(f);if(f.length<3||Math.abs(l)<.1||r<=s)return;const p=l>0?f:[...f].reverse(),m=n.map(un).filter(c=>c.length>=3&&Math.abs(qo(c))>.05).map(c=>qo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,m),t.horizontal(p,s,!1,void 0,m);const v=s-a,i=(c,d)=>{const h=qo(c)>0===d?c:[...c].reverse();for(let g=0;g<h.length;g++){const x=h[g],b=h[(g+1)%h.length];Math.hypot(b[0]-x[0],b[1]-x[1])<1e-4||t.quad(D0(b[0],s,b[1]),D0(x[0],s,x[1]),D0(x[0],r,x[1]),D0(b[0],r,b[1]),0,v)}};i(p,!0);for(const c of m)i(c,!1)}function lf(t,o,e,s,r=[]){const n=un(e);if(n.length<3||Math.abs(qo(n))<.25)return;const a=kn(n,!0),f=r.map(un).filter(l=>l.length>=3&&Math.abs(qo(l))>.1).map(l=>kn(l,!1));for(let l=0;l<a.length;l++){const p=a[l],m=a[(l+1)%a.length],v=m[0]-p[0],i=m[1]-p[1],c=Math.hypot(v,i);if(c<.1)continue;const d=i/c,u=-v/c,h=(p[0]+m[0])*.5+d*.06,g=(p[1]+m[1])*.5+u*.06;Gt(o,h,g,v/c,i/c,c+.16,.24,s-.06,s+.14)}if(f.length===0&&cf(a)){const[l,p]=ia(a),m=s+.12,v=s+.72,i=a.map(([d,u])=>[mt(d,l,.34),mt(u,p,.34)]),c=a.map(([d,u])=>{const h=d-l,g=u-p,x=Math.hypot(h,g)||1;return[d+h/x*.14,u+g/x*.14]});for(let d=0;d<a.length;d++){const u=(d+1)%a.length;t.quad(D0(c[u][0],m,c[u][1]),D0(c[d][0],m,c[d][1]),D0(i[d][0],v,i[d][1]),D0(i[u][0],v,i[u][1]))}t.horizontal(i,v,!0)}else Wo(t,t,a,s+.02,s+.24,f)}function A2(t,o,e,s,r,n,a,f,l,p,m,v=!0){const i=o(t.base.glass),c=o(t.base.timberDark),d=o(t.plaster);Gt(i,e+a*.02,s+f*.02,r,n,p,.04,l+.04,l+m-.04),Gt(c,e+a*.032,s+f*.032,r,n,p+.06,.05,l,l+.05),Gt(c,e+a*.032,s+f*.032,r,n,p+.06,.05,l+m-.05,l+m);for(const u of[-.5,0,.5])Gt(c,e+r*(u*p)+a*.035,s+n*(u*p)+f*.035,r,n,.045,.05,l+.04,l+m-.04);if(Gt(d,e+a*.055,s+f*.055,r,n,p+.14,.11,l-.05,l+.01),v){const u=p*.44;for(const h of[-1,1]){const g=h*(p*.5+u*.5+.03);Gt(c,e+r*g+a*.04,s+n*g+f*.04,r,n,u,.04,l+.02,l+m-.02)}}}function sa(t,o,e,s,r,n,a,f,l,p,m,v,i=.035){Gt(e(t),s+f*(i*.5),r+l*(i*.5),n,a,m+.05,i,p-v*.5-.025,p+v*.5+.025),Gt(e(o),s+f*(i+.012),r+l*(i+.012),n,a,m,.024,p-v*.5,p+v*.5)}function lo(t,o,e,s,r,n,a=r,f=n){const l=e[0]-o[0],p=e[1]-o[1],m=Math.hypot(l,p);if(m<.16)return;const v=n-.08,i=f-.08;if(v<=r+.05||i<=a+.05)return;const c=Math.min(.06,m*.15),d=l/m,u=p/m,h=[o[0]+d*c,o[1]+u*c],g=[e[0]-d*c,e[1]-u*c],x=Math.max(.02,s-.22);we(t,h,g,x,r,v,a,i)}function _2(t,o){const e=un(t),s=Math.abs(qo(e));if(e.length<3||s<1)return null;const r=kn(e,!0),n=r.length,a=[];for(let l=0;l<n;l++){const p=r[(l-1+n)%n],m=r[l],v=r[(l+1)%n],i=m[0]-p[0],c=m[1]-p[1],d=Math.hypot(i,c),u=v[0]-m[0],h=v[1]-m[1],g=Math.hypot(u,h);if(d<1e-4||g<1e-4)return null;const x=-c/d,b=i/d,y=-h/g,z=u/g,S=x+y,w=b+z,M=Math.hypot(S,w);if(M<.001)a.push([m[0]+x*o,m[1]+b*o]);else{const k=S/M,I=w/M,A=k*x+I*b,q=ao(o/Math.max(.35,A),o*.5,o*2.4);a.push([m[0]+k*q,m[1]+I*q])}}if(qo(a)<Math.max(.25,s*.2))return null;for(const l of a)if(!Te(l[0],l[1],r))return null;return a}function aa(t,o,e,s,r=.14){const n=s-.08;if(n<=e+.1)return;const a=_2(o,r)??_2(o,r*.65);if(a){Wo(t,t,a,e,n);return}const f=kn(un(o),!0);for(let l=0;l<f.length;l++){const p=f[l],m=f[(l+1)%f.length],v=m[0]-p[0],i=m[1]-p[1],c=Math.hypot(v,i);if(c<.6)continue;const d=-i/c,u=v/c,h=v/c,g=i/c,x=[p[0]+h*.2+d*r,p[1]+g*.2+u*r],b=[m[0]-h*.2+d*r,m[1]-g*.2+u*r];Te((x[0]+b[0])*.5,(x[1]+b[1])*.5,f)&&we(t,x,b,.04,e,n)}}function hf(t,o,e,s,r,n,a,f){const l=Math.hypot(s,r)||1,p=s/l,v=r/l,i=-p,c=a*.5,d=f*.5,u=D0(o-v*c,n-d,e-i*c),h=D0(o+v*c,n-d,e+i*c),g=D0(o+v*c,n+d,e+i*c),x=D0(o-v*c,n+d,e-i*c);t.quadUV(u,h,g,x,[0,0],[1,0],[1,1],[0,1])}function qs(t,o,e,s,r,n,a,f,l,p,m=.024,v,i=.025){const c=Math.hypot(n,a)||1,d=n/c,u=a/c,h=u,g=-d;if(v){const x=Math.max(.014,m-.004);Gt(o(v),s+d*(x*.5+.002),r+u*(x*.5+.002),h,g,l+i*2,x,f-p*.5-i,f+p*.5+i)}hf(o(t.sign(e)),s+d*m,r+u*m,d,u,f,l,p)}function df(t,o,e,s,r,n,a){const f=Math.hypot(r,n)||1,l=r/f,p=n/f,m=-p,v=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),d=1.65;for(const u of[-.72,.72]){const h=e+m*u,g=s+v*u;Gt(i,h+l*.2,g+p*.2,m,v,.055,.06,a-.06,a+.44),Gt(i,h-l*.22,g-p*.22,m,v,.055,.06,a-.06,a+.44),Gt(i,h-l*.01,g-p*.01,m,v,.05,.48,a+.41,a+.46),Gt(i,h+l*.02,g+p*.02,m,v,.045,.42,a+.61,a+.65),Gt(i,h+l*.2,g+p*.2,m,v,.045,.045,a+.44,a+.63),Bt(i,$0(h-l*.22,a+.42,g-p*.22),$0(h-l*.31,a+.86,g-p*.31),.022,.018,6)}Gt(i,e,s,m,v,d-.16,.04,a+.38,a+.42);for(const u of[.18,.06,-.06,-.18])Gt(c,e+l*u,s+p*u,m,v,d,.085,a+.44,a+.475);for(const[u,h]of[[-.24,.56],[-.27,.69],[-.3,.82]])Gt(c,e+l*u,s+p*u,m,v,d,.045,a+h-.04,a+h+.04)}function G2(t,o,e,s,r,n,a=1.36,f=1.02,l=1.32){const p=o(t.greyBin),m=o(t.base.ironBlack),v=o(t.base.steel),i=gt(e,s),c=-n,d=r,u=.1;for(const x of[-a*.38,a*.38])for(const b of[-f*.36,f*.36]){const y=e+r*x+c*b,z=s+n*x+d*b;Gt(m,y,z,r,n,.18,.08,i-.01,i+u*2)}const h=i+u*1.8,g=i+l-.14;Gt(p,e,s,r,n,a,f,h,g,i),Gt(p,e,s,r,n,a+.08,f+.08,g-.08,g+.02,i);for(const x of[-a*.28,0,a*.28])Gt(p,e+r*x,s+n*x,r,n,.06,f+.05,h+.08,g-.08,i);Gt(m,e,s,r,n,a+.04,f+.04,g+.02,g+.12),Gt(m,e,s,r,n,a-.08,f-.14,g+.12,i+l);for(const x of[-1,1])Gt(v,e+r*(x*(a*.5+.05)),s+n*(x*(a*.5+.05)),r,n,.08,.08,g-.24,g-.16)}function ff(t,o,e,s,r,n,a,f,l,p,m){const v=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),d=o(t.base.ironGreen),u=p*.5,h=l+m-u,g=10;for(let b=0;b<g;b++){const y=-u+p*b/g,z=-u+p*(b+1)/g,S=(y+z)*.5,w=Math.sqrt(Math.max(0,u*u-S*S)),M=z-y+.004;Gt(i,e+r*S+a*.02,s+n*S+f*.02,r,n,M,.04,l+.03,h+w);const k=u+.07,I=Math.sqrt(Math.max(0,k*k-S*S));Gt(v,e+r*S+a*.04,s+n*S+f*.04,r,n,M+.01,.06,h+w,h+I)}Gt(v,e+a*.06,s+f*.06,r,n,p+.2,.12,l-.07,l+.02);for(const b of[-1,1])Gt(c,e+r*(b*(u+.02))+a*.03,s+n*(b*(u+.02))+f*.03,r,n,.05,.05,l,h);const x=.065;for(const b of[-.72,-.36,0,.36,.72]){const y=b*u,z=h+Math.sqrt(Math.max(0,u*u-y*y))-.02;Bt(d,$0(e+r*y+a*x,l+.01,s+n*y+f*x),$0(e+r*y+a*x,z,s+n*y+f*x),.012,.012,6)}for(const b of[l+.35,h])Bt(d,$0(e-r*u+a*x,b,s-n*u+f*x),$0(e+r*u+a*x,b,s+n*u+f*x),.012,.012,6)}function Pa(t,o,e,s,r,n,a,f,l,p,m,v=.22){const i=o(t.plaster),c=o(t.base.glass),d=o(t.base.ironBlack),u=o(t.base.timberDark),h=p*.5,g=Math.min(h,m*v),x=l+m-g,b=10;for(let y=0;y<b;y++){const z=-h+p*y/b,S=-h+p*(y+1)/b,w=(z+S)*.5,M=S-z+.004,k=w/h,I=x+g*Math.sqrt(Math.max(0,1-k*k));Gt(d,e+r*w+a*.018,s+n*w+f*.018,r,n,M,.036,l+.02,I),Gt(c,e+r*w+a*.032,s+n*w+f*.032,r,n,M,.022,l+.05,I-.03);const A=h+.08,q=w/A,_=x+(g+.08)*Math.sqrt(Math.max(0,1-q*q));Gt(i,e+r*w+a*.048,s+n*w+f*.048,r,n,M+.012,.08,I,_)}for(const y of[-1,1])Gt(i,e+r*(y*(h+.045))+a*.042,s+n*(y*(h+.045))+f*.042,r,n,.09,.075,l,x+.02),Gt(u,e+r*(y*(h-.02))+a*.038,s+n*(y*(h-.02))+f*.038,r,n,.036,.035,l+.03,x);Gt(u,e+a*.04,s+f*.04,r,n,.036,.035,l+.03,l+m-.04),Gt(i,e+a*.06,s+f*.06,r,n,p+.2,.12,l-.055,l+.015),Gt(d,e+a*.04,s+f*.04,r,n,p+.14,.04,l-.075,l-.055)}function pf(t,o){const e=ul(),s=o(t.plaster),r=o(t.base.soil),[n,a]=e.s,f=e.wall*.5,l=e.o[0]-f,p=e.o[1]+f,m=(l+p)*.5,v=(i,c,d,u,h)=>{const g=ve(i[0],i[1]),x=ve(c[0],c[1]),b=gt(g[0],g[1]),y=gt(x[0],x[1]);we(d,g,x,u,b-.3,b+h,y-.3,y+h)};v([n,l],[a,l],s,e.wall,e.height),v([n,p],[a,p],s,e.wall,e.height),v([n+f,l-f],[n+f,p+f],s,e.wall,e.height),v([a-f,l-f],[a-f,p+f],s,e.wall,e.height),v([n+f,m],[a-f,m],r,Math.abs(l-p)-e.wall,e.height-.06)}function uf(t,o,e){const s=o(t.base.ironBlack),r=o(t.base.steel),[n,a]=Co.wall.points,f=en(Co.wall.top),l=.26,p=Math.max(1,Math.round(n1/12)),m=(a[0]-n[0])/n1,v=(a[1]-n[1])/n1,i=Array.from({length:p+1},(z,S)=>{const w=S/p,M=mt(n[0],a[0],w),k=mt(n[1],a[1],w),I=l*.5;return{u:w*n1,g:gt(M,k),left:[M+v*I,k-m*I],right:[M-v*I,k+m*I]}}),c=(z,S,w,M,k,I)=>e.quadUV(D0(z[0],S-.3,z[1]),D0(M[0],k-.3,M[1]),D0(M[0],f,M[1]),D0(z[0],f,z[1]),[w,-.3],[I,-.3],[I,f-k],[w,f-S]);for(let z=0;z<p;z++){const S=i[z],w=i[z+1];c(w.left,w.g,w.u,S.left,S.g,S.u),c(S.right,S.g,S.u,w.right,w.g,w.u)}const d=i[0],u=i[p];c(d.left,d.g,0,d.right,d.g,l),c(u.right,u.g,0,u.left,u.g,l),je(e,n,a,l+.08,f,f,.09);const h=Math.min(...i.map(z=>z.g))-.3;lo(o(t.plaster),n,a,l,h,f);const g=Ho.ax,x=Ho.az,b=-Ho.cx,y=-Ho.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,w]=He(z,l*.5),k=gt(S,w)+.16,I=.24;Gt(e,S+b*.01,w+y*.01,g,x,I+.07,.03,k-.035,k+I+.035),Gt(s,S+b*.022,w+y*.022,g,x,I,.024,k,k+I);for(const A of[.33,.67])Gt(r,S+b*.034,w+y*.034,g,x,I-.02,.014,k+I*A-.01,k+I*A+.01)}}function mf(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=Co.gatehouse.ring,[a,f]=ia(n),l=gt(a,f),p=Gn(n),m=l+Co.gatehouse.height;Wo(e,e,n,p-.3,m,[],l),aa(s,n,p-.3,m,.14);const v=kn(un(n),!0);for(let i=0;i<v.length;i++){const c=v[i],d=v[(i+1)%v.length],u=d[0]-c[0],h=d[1]-c[1],g=Math.hypot(u,h),x=h/g,b=-u/g;Gt(r,(c[0]+d[0])*.5+x*.05,(c[1]+d[1])*.5+b*.05,u/g,h/g,g+.16,.16,m-.14,m-.03),je(e,c,d,.3,m,m,.1)}for(const i of Zo.windows){const c=n[i.face[0]],d=n[i.face[1]],u=d[0]-c[0],h=d[1]-c[1],g=Math.hypot(u,h),x=u/g,b=h/g;let y=h/g,z=-u/g;const S=mt(c[0],d[0],i.along),w=mt(c[1],d[1],i.along);(S-a)*y+(w-f)*z<0&&(y=-y,z=-z),ff(t,o,S,w,x,b,y,z,l+i.sill,i.width,i.height)}{const i=Zo.plaque,c=n[i.face[0]],d=n[i.face[1]],u=d[0]-c[0],h=d[1]-c[1],g=Math.hypot(u,h),x=u/g,b=h/g;let y=h/g,z=-u/g;const S=mt(c[0],d[0],i.along),w=mt(c[1],d[1],i.along);(S-a)*y+(w-f)*z<0&&(y=-y,z=-z),sa(t.base.ceramicWhite,t.base.ceramicBlue,o,S,w,x,b,y,z,l+i.y,i.width,i.height)}for(const i of Zo.wings){const c=i.from,d=i.to,u=gt(c[0],c[1]),h=gt(d[0],d[1]);we(e,c,d,i.thickness,u-.3,u+i.heights[0],h-.3,h+i.heights[1],Math.min(u,h)),je(e,c,d,i.thickness+.06,u+i.heights[0],h+i.heights[1],.07),lo(s,c,d,i.thickness,u-.3,u+i.heights[0],h-.3,h+i.heights[1])}{const[i,c]=Zo.plinth.at,[d,u]=Zo.plinth.face,h=Math.hypot(d,u)||1,g=d/h,x=u/h,b=-x,y=g,z=gt(i,c),S=Zo.plinth.width,w=Zo.plinth.height,M=Zo.plinth.depth;Gt(e,i,c,b,y,S,M,z-.3,z+w,z),Gt(s,i,c,b,y,S-.16,M-.16,z-.3,z+w-.06,z),Gt(e,i,c,b,y,S+.08,M+.08,z+w,z+w+.06,z),qs(t,o,"picasso",i+g*(M*.5),c+x*(M*.5),g,x,z+w-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=Zo.pillar,[c,d]=[-111.8,-64.1],[u,h]=i.face,g=Math.hypot(u,h)||1,x=u/g,b=h/g,y=-b,z=x,S=gt(c,d)+.22,w=.38,M=1.55;Gt(s,c,d,y,z,w,w,S-.5,S+M,S),Gt(s,c,d,y,z,w+.07,w+.07,S+M,S+M+.055,S);const k=c+x*(w*.5),I=d+b*(w*.5);sa(t.base.ironBlack,t.base.ceramicWhite,o,k,I,y,z,x,b,S+M*.68,w*.72,.22,.018),sa(t.base.ceramicWhite,t.disabledBlue,o,k,I,y,z,x,b,S+M*.48,w*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let q=0;q+1<i.length;q++){const _=i[q],G=i[q+1],T=gt(_[0],_[1]),E=gt(G[0],G[1]),R=T+2.05,D=E+2.05;we(e,_,G,.26,T-.35,R,E-.35,D,Math.min(T,E)),je(e,_,G,.32,R,D,.07),lo(s,_,G,.26,T-.35,R,E-.35,D)}const c=Zo.juanGrisMouth,[d,u]=c.plaque.face,h=-u,g=d,[x,b]=c.plaque.at,y=gt(x,b);qs(t,o,"juangris",x+d*.13,b+u*.13,d,u,y+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,S]=c.planter.at,w=gt(z,S);Gt(e,z,S,h,g,c.planter.width,c.planter.depth,w-.25,w+c.planter.height,w),Gt(o(t.base.soil),z,S,h,g,c.planter.width-.14,c.planter.depth-.14,w+c.planter.height-.04,w+c.planter.height+.02);const[M,k]=c.cctv.at,I=gt(M,k),A=o(t.base.steel);Bt(A,$0(M,I-.2,k),$0(M,I+c.cctv.poleHeight+.6,k),.025,.022,8),Gt(o(t.base.painted),M+d*.1,k+u*.1,h,g,.14,.16,I+c.cctv.poleHeight+.48,I+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),d=[-108.34,-73.47],u=.918,h=-.397,g=-.397,x=-.918,b=-g,y=-x,z=($,O)=>[d[0]+u*$+g*O,d[1]+h*$+x*O],S=z(4,4.4),w=z(30.5,4.4),M=gt(S[0],S[1]),k=gt(w[0],w[1]);we(e,S,w,.26,M-.7,M+1.25,k-.7,k+1.25,Math.min(M,k)),je(e,S,w,.32,M+1.25,k+1.25,.06),lo(s,S,w,.26,M-.7,M+1.25,k-.7,k+1.25);const I=z(17.5,11.05),A=gt(I[0],I[1]),q=24,_=8.5,G=7.4;Gt(e,I[0],I[1],u,h,q,_,A-1,A+G,A),Gt(s,I[0],I[1],u,h,q-.32,_-.32,A-1,A+G-.1,A);const T=z(17.5-q*.5,6.8),E=z(17.5+q*.5,6.8),R=z(17.5-q*.5,15.3),D=z(17.5+q*.5,15.3),j=A+G+.42;for(const[$,O]of[[T,E],[E,D],[D,R],[R,T]])we(e,$,O,.3,A+G-.05,j),je(e,$,O,.38,j,j,.07);const W=z(25.2,11.4),L=G+1.35;Gt(e,W[0],W[1],u,h,7.2,7.6,A+G-.2,A+L,A),Gt(e,W[0],W[1],u,h,7.46,7.86,A+L,A+L+.08,A);const N=z(22.6,6.8),U=gt(N[0],N[1]);Gt(i,N[0]+b*.03,N[1]+y*.03,u,h,2.35,.08,U-.05,U+2.55),Gt(e,N[0]+b*.08,N[1]+y*.08,u,h,2.65,.14,U+2.55,U+2.75),Gt(i,N[0]+b*.03,N[1]+y*.03,u,h,1.85,.08,U+3.45,U+5.75),Gt(c,N[0]+b*.05,N[1]+y*.05,u,h,1.68,.04,U+3.5,U+5.68),Gt(e,N[0]+b*.34,N[1]+y*.34,u,h,2.25,.68,U+3.28,U+3.45);const V=[N[0]-u*1.05+b*.62,N[1]-h*1.05+y*.62],B=[N[0]+u*1.05+b*.62,N[1]+h*1.05+y*.62];Bt(i,$0(V[0],U+4.42,V[1]),$0(B[0],U+4.42,B[1]),.022,.022,6);for(let $=0;$<=6;$++){const O=$/6,Z=mt(V[0],B[0],O),dt=mt(V[1],B[1],O);Bt(i,$0(Z,U+3.45,dt),$0(Z,U+4.42,dt),.012,.012,5)}for(const $ of[10.5,16.5]){const O=z($,6.8);Pa(t,o,O[0],O[1],u,h,b,y,A+4.15,1.25,1.35,.16)}}}function vf(t,o,e){const s=o(t.plaster),r=o(t.binDado),n=o(t.concrete),a=o(t.base.timberGreen),f=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.steel),m=o(t.base.lifeRing),v=o(t.base.glass),i=o(t.base.painted),c=so.binYard,d=c.front[0],u=c.front[1],h=c.northEnd[1],g=c.southEnd[1],x=c.roadFace[0],b=c.roadFace[1],y=gt((d[0]+u[0])*.5,(d[1]+u[1])*.5),z=y+2.65,S=c.thickness;Wo(n,n,[d,u,h,x,b],y-.3,y+.02,[],y);{const[k,I]=He(-11,-1.6),[A,q]=He(-3,-1.6);we(l,[k,I],[A,q],.12,y-.02,y+.03)}const M=(k,I,A)=>{const q=Math.hypot(I[0]-k[0],I[1]-k[1])||1;return[k[0]+(I[0]-k[0])*A/q,k[1]+(I[1]-k[1])*A/q]};{const k=Math.hypot(u[0]-d[0],u[1]-d[1]),I=(u[0]-d[0])/k,A=(u[1]-d[1])/k,q=A,_=-I,G=c.doorway.at-c.doorway.width*.5,T=c.doorway.at+c.doorway.width*.5,E=y+c.doorway.height,R=M(d,u,G),D=M(d,u,T);we(e,d,R,S,y-.3,z,y-.3,z,y,e,r),we(e,D,u,S,y-.3,z,y-.3,z,y,e,r),we(e,R,D,S,E,z,E,z,y,e,r),je(e,d,u,S+.06,z,z,.07),lo(s,d,R,S,y-.3,z),lo(s,D,u,S,y-.3,z),lo(s,R,D,S,E,z);const j=M(d,u,c.doorway.at);Gt(l,j[0],j[1],I,A,c.doorway.width,.08,y-.05,E);for(const L of[-1,1]){const N=L*(c.doorway.width*.25);Gt(a,j[0]+I*N+q*.03,j[1]+A*N+_*.03,I,A,c.doorway.width*.48,.05,y+.02,E-.02),Gt(p,j[0]+I*(L*.08)+q*.065,j[1]+A*(L*.08)+_*.065,I,A,.025,.035,y+.95,y+1.15)}const W=(L,N)=>{const[U,V]=M(d,u,L);return[U+q*(S*.5),V+_*(S*.5),y+N]};{const[L,N,U]=W(5.5,1.93);qs(t,o,"rubbish",L,N,q,_,U,.72,.92,.026,t.base.steel,.018)}{const[L,N,U]=W(7.6,1.69);qs(t,o,"moto-p",L,N,q,_,U,.54,.54,.022,t.base.ceramicWhite,.008)}{const[L,N,U]=W(8.9,1.28);Gt(m,L+q*.09,N+_*.09,I,A,.37,.18,U-.38,U+.38),Gt(v,L+q*.185,N+_*.185,I,A,.16,.02,U+.04,U+.24);const[V,B,$]=W(8.95,2.06);qs(t,o,"extintor",V,B,q,_,$,.26,.34,.022,t.base.ceramicWhite,.008)}for(const L of[6.3,7.35,8.4]){const[N,U]=M(d,u,L),V=gt(N,U),B=.76,$=.16,O=N+q*(S*.5),Z=U+_*(S*.5);Gt(l,O+q*.009,Z+_*.009,I,A,B,.02,V+.005,V+$),Gt(e,O+q*.02,Z+_*.02,I,A,B+.16,.032,V+$,V+$+.04);for(const dt of[-1,1])Gt(e,O+I*(dt*(B*.5+.045))+q*.02,Z+A*(dt*(B*.5+.045))+_*.02,I,A,.09,.032,V-.02,V+$+.04)}{const[L,N,U]=W(3.24,1.97);Gt(i,L+q*.06,N+_*.06,I,A,.3,.12,U-.23,U+.23),Gt(m,L+q*.115,N+_*.115,I,A,.2,.02,U-.15,U+.15)}{const[L,N]=M(d,u,9.1);Gt(e,L+q*(S*.5+.25),N+_*(S*.5+.25),I,A,1,.5,y-.25,y+.45,y),Gt(o(t.base.soil),L+q*(S*.5+.25),N+_*(S*.5+.25),I,A,.86,.36,y+.41,y+.46)}}{const k=Math.min(gt(u[0],u[1]),gt(h[0],h[1]));we(e,u,h,S,k-.3,z,k-.3,z,y,e,r),je(e,u,h,S+.06,z,z,.07),lo(s,u,h,S,k-.3,z)}{const k=gt(d[0],d[1]),I=gt(g[0],g[1]);we(e,d,g,S,k-.3,z,I-.3,z,y,r,e),je(e,d,g,S+.06,z,z,.07),lo(s,d,g,S,k-.3,z,I-.3,z)}{const k=x[0]-h[0],I=x[1]-h[1],A=Math.hypot(k,I),q=k/A,_=I/A,G=-_,T=q,E=[h[0]+G*.16,h[1]+T*.16],R=[x[0]+G*.16,x[1]+T*.16];we(r,E,R,.06,y-.05,Math.min(z,en(Co.wall.top)),y-.05,Math.min(z,en(Co.wall.top)),y,r,r);const[D,j]=He(-.75,-.2);sa(t.base.ironBlack,t.base.ceramicWhite,o,D,j,q,_,G,T,y+1.45,.7,.68)}{const k=Math.hypot(b[0]-x[0],b[1]-x[1]),I=(b[0]-x[0])/k,A=(b[1]-x[1])/k,q=A,_=-I,G=Math.min(gt(x[0],x[1]),gt(b[0],b[1])),T=c.streetDoor,E=Math.max(.02,T.at-T.width*.5),R=Math.min(k-.02,T.at+T.width*.5),D=M(x,b,E),j=M(x,b,R),W=G+T.height;E>.05&&(we(e,x,D,S,G-.3,z,G-.3,z,y,e,r),lo(s,x,D,S,G-.3,z)),k-R>.05&&(we(e,j,b,S,G-.3,z,G-.3,z,y,e,r),lo(s,j,b,S,G-.3,z)),we(e,D,j,S,W,z,W,z,y,e,r),je(e,x,b,S+.06,z,z,.07),lo(s,D,j,S,W,z);const L=M(x,b,T.at);Gt(l,L[0],L[1],I,A,T.width,.08,G-.05,W),Gt(a,L[0]+q*(S*.5+.04),L[1]+_*(S*.5+.04),I,A,T.width+.1,.06,G+.02,W+.02);for(let B=-3;B<=3;B++){const $=B*(T.width/7);Gt(f,L[0]+I*$+q*(S*.5+.075),L[1]+A*$+_*(S*.5+.075),I,A,.03,.018,G+.04,W)}const N=[x[0]-I*1.65+q*(S*.5+.09),x[1]-A*1.65+_*(S*.5+.09)],U=[b[0]-I*.35+q*(S*.5+.09),b[1]-A*.35+_*(S*.5+.09)];we(l,N,U,.14,W+.02,W+.14);for(const B of[-.52,.52])Gt(p,L[0]+I*B+q*(S*.5+.08),L[1]+A*B+_*(S*.5+.08),I,A,.09,.08,W-.04,W+.09);const V=M(x,b,1.9);Gt(i,V[0]+q*(S*.5+.04),V[1]+_*(S*.5+.04),I,A,.14,.08,G+1.15,G+1.38),Gt(l,V[0]+q*(S*.5+.07),V[1]+_*(S*.5+.07),I,A,.16,.14,G+2.38,G+2.52)}{const k=d,I=[-41.6,30.35],A=gt(k[0],k[1]),q=gt(I[0],I[1]),_=2.05,G=1.55;we(e,k,I,.24,A-.3,A+_,q-.3,q+G,Math.min(A,q)),je(e,k,I,.3,A+_,q+G,.07),lo(s,k,I,.24,A-.3,A+_,q-.3,q+G);const T=I[0]-k[0],E=I[1]-k[1],R=Math.hypot(T,E),D=T/R,j=E/R,W=-j,L=D,N=o(t.base.pot),U=o(t.base.soil),V=o(t.leaf);V.seed=.65;for(let B=0;B<5;B++){const $=.14+B*.18,O=mt(k[0],I[0],$)+W*.2,Z=mt(k[1],I[1],$)+L*.2,st=gt(O,Z)+1.05+B%2*.26;Gt(N,O,Z,D,j,.2,.16,st-.16,st-.04),Gt(N,O,Z,D,j,.26,.2,st-.04,st+.06),Gt(U,O,Z,D,j,.21,.15,st+.04,st+.08),Gt(V,O+W*.02,Z+L*.02,D,j,.24,.18,st+.07,st+.24)}}}function gf(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.maroonMetal),a=o(t.base.ironBlack),f=o(t.base.ironGreen),l=o(t.greyBin),p=o(t.base.steel),m=o(t.base.timberDark),v=o(t.base.timberBench),i=o(t.base.painted),c=so.recess.points,d=en(so.recess.top);for(let u=0;u+1<c.length;u++){const h=c[u],g=c[u+1],x=gt(h[0],h[1]),b=gt(g[0],g[1]);we(e,h,g,so.recess.thickness,x-.3,d,b-.3,d,Math.min(x,b)),je(e,h,g,so.recess.thickness+.06,d,d,.07)}{const u=c[0],h=c[1],g=h[0]-u[0],x=h[1]-u[1],b=Math.hypot(g,x),y=g/b,z=x/b,S=z,w=-y,M=[u[0]+y*.65+S*.34,u[1]+z*.65+w*.34],k=[h[0]-y*.75+S*.34,h[1]-z*.75+w*.34],I=gt(M[0],M[1])+.12,A=gt(k[0],k[1])+.12,q=.44;we(e,M,k,.42,I-.3,I+q,A-.3,A+q,Math.min(I,A)),je(e,M,k,.5,I+q,A+q,.07),lo(s,M,k,.42,I-.3,I+q,A-.3,A+q);for(const _ of[.16,.22]){const G=u[0]+y*.155+S*_,T=u[1]+z*.155+w*_;Bt(i,$0(G,I-.1,T),$0(G,d-.04,T),.02,.02,8)}}{const u=so.buildings[0],h=u.ring,g=en(u.top),x=Gn(h),[b,y]=ia(h),z=gt(b,y)+.12;Wo(s,s,h,x-.3,g,[],z);const S=kn(un(h),!0),w=S.map(([$,O])=>{const Z=$-b,dt=O-y,st=Math.hypot(Z,dt)||1;return[$+Z/st*.18,O+dt/st*.18]}),M=S.map(([$,O])=>[mt($,b,.32),mt(O,y,.32)]);Wo(r,r,w,g-.06,g+.05);for(let $=0;$<w.length;$++){const O=($+1)%w.length;r.quad(D0(w[O][0],g+.05,w[O][1]),D0(w[$][0],g+.05,w[$][1]),D0(M[$][0],g+.24,M[$][1]),D0(M[O][0],g+.24,M[O][1]))}r.horizontal(M,g+.24,!0);const k=h[3],I=h[2],A=I[0]-k[0],q=I[1]-k[1],_=Math.hypot(A,q),G=A/_,T=q/_,E=T,R=-G,D=Math.min(gt(k[0],k[1]),gt(I[0],I[1]))+.12,j=($,O,Z,dt)=>{const st=k[0]+G*$,kt=k[1]+T*$,Ct=Math.min(D+Z,g-.16);Gt(a,st+E*.02,kt+R*.02,G,T,O+.08,.05,D,Ct+.04,D),Gt(n,st+E*.036,kt+R*.036,G,T,O,.04,D+.02,Ct,D),dt&&Gt(a,st+E*.058,kt+R*.058,G,T,.03,.02,D+.02,Ct),sa(t.base.ironBlack,t.yellowBin,o,st+G*(O*.26)+E*.055,kt+T*(O*.26)+R*.055,G,T,E,R,(D+Ct)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const W=h[0],L=h[1],N=1.15,U=8,V=[.06,.35,.65,.94],B=[];for(const $ of V){const O=[mt(k[0],I[0],$),mt(k[1],I[1],$)],Z=[mt(W[0],L[0],$),mt(W[1],L[1],$)],dt=[];for(let st=0;st<=U;st++){const kt=st/U,Ct=g+.1+Math.sin(kt*Math.PI)*N;dt.push($0(mt(O[0],Z[0],kt),Ct,mt(O[1],Z[1],kt)))}B.push(dt);for(let st=0;st<U;st++)Bt(f,dt[st],dt[st+1],.018,.018,6)}for(let $=1;$<U;$++)for(let O=0;O+1<B.length;O++)Bt(f,B[O][$],B[O+1][$],.01,.01,5)}{const[u,h]=so.serviceGate.points,g=Math.min(gt(u[0],u[1]),gt(h[0],h[1]))+.12,x=g+so.serviceGate.height,b=h[0]-u[0],y=h[1]-u[1],z=Math.hypot(b,y),S=b/z,w=y/z,M=w,k=-S,I=(u[0]+h[0])*.5,A=(u[1]+h[1])*.5;Gt(l,I,A,S,w,z,.08,g-.2,x),Gt(a,I+M*.045,A+k*.045,S,w,.035,.025,g,x),Gt(p,I+M*.045,A+k*.045,S,w,z+.06,.03,x-.05,x+.02)}{const u=so.buildings[1],h=u.ring,g=en(u.top),x=Gn(h),[b,y]=ia(h),z=gt(b,y)+.12;Wo(s,s,h,x-.3,g,[],z);const S=kn(un(h),!0);for(let D=0;D<S.length;D++)je(s,S[D],S[(D+1)%S.length],.24,g,g,.06);const w=h[3],M=h[2],k=M[0]-w[0],I=M[1]-w[1],A=Math.hypot(k,I),q=k/A,_=I/A,G=_,T=-q,E=(w[0]+M[0])*.5,R=(w[1]+M[1])*.5;Gt(a,E+G*.02,R+T*.02,q,_,.86,.04,z+.4,g-.25),Gt(l,E+G*.036,R+T*.036,q,_,.78,.03,z+.44,g-.29)}{const[u,h]=so.slattedGate.points,g=gt(u[0],u[1]),x=gt(h[0],h[1]),b=so.slattedGate.height,y=h[0]-u[0],z=h[1]-u[1],S=Math.hypot(y,z),w=y/S,M=z/S,k=M,I=-w;we(m,u,h,.08,g-.3,g+b,x-.3,x+b);const A=4;for(let _=0;_<=A;_++){const G=_/A,T=mt(u[0],h[0],G),E=mt(u[1],h[1],G),R=mt(g,x,G);Gt(a,T,E,w,M,.09,.14,R-.3,R+b+.04)}const q=15;for(let _=0;_<q;_++){const G=.12+_/q*(b-.2),T=[u[0]+k*.055,u[1]+I*.055],E=[h[0]+k*.055,h[1]+I*.055];we(v,T,E,.03,g+G,g+G+.09,x+G,x+G+.09)}}}function wf(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.sandstone),f=o(t.concrete),l=o(t.base.ironBlack),p=o(t.base.ironGreen),m=o(t.base.steel),v=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),d=Si.buildings,u=z=>d.find(S=>S.id===z),h=so.hotelWing.ring,g=en(so.hotelWing.top),x=Gn(h);Wo(e,r,h,x-.35,g,[],x),aa(s,h,x-.35,g,.14);{const z=h[2],S=h[1],w=S[0]-z[0],M=S[1]-z[1],k=Math.hypot(w,M),I=w/k,A=M/k,q=-A,_=I;Gt(n,(z[0]+S[0])*.5+q*.08,(z[1]+S[1])*.5+_*.08,I,A,k+.2,.24,g-.14,g+.08);{const R=[z[0]+I*6+q*.14,z[1]+A*6+_*.14],D=[z[0]+I*27+q*.14,z[1]+A*27+_*.14],j=gt(R[0],R[1]),W=gt(D[0],D[1]);we(a,R,D,.26,j-.3,j+.72,W-.3,W+.72,Math.min(j,W)),je(f,R,D,.32,j+.72,W+.72,.05)}const G=hc.features.find(R=>R.id==="picasso-stone-plinth");if(G){const[R,D]=G.points,j=gt(R[0],R[1]),W=gt(D[0],D[1]);we(a,R,D,.24,j-.3,j+G.height,W-.3,W+G.height,Math.min(j,W)),je(f,R,D,.3,j+G.height,W+G.height,.05)}{const R=hc.ramp.ring,D=Gn(R),j=D+hc.ramp.rise,W=R[0],L=R[1],N=R[3],U=4;for(let $=0;$<U;$++){const O=$/U,Z=($+1)/U,dt=mt(D+.16,j,Z),st=[mt(W[0],L[0],O),mt(W[1],L[1],O)],kt=[mt(W[0],L[0],Z),mt(W[1],L[1],Z)],Ct=[mt(N[0],R[2][0],Z),mt(N[1],R[2][1],Z)],Ft=[mt(N[0],R[2][0],O),mt(N[1],R[2][1],O)];To(f,[D0(st[0],dt,st[1]),D0(Ft[0],dt,Ft[1]),D0(Ct[0],dt,Ct[1]),D0(kt[0],dt,kt[1])],0,D-.25)}const V=$0(W[0],D+.96,W[1]),B=$0(L[0],j+.96,L[1]);Bt(l,V,B,.02,.02,8),Bt(l,$0(W[0],D+.52,W[1]),$0(L[0],j+.52,L[1]),.014,.014,6);for(let $=0;$<=3;$++){const O=$/3,Z=mt(W[0],L[0],O),dt=mt(W[1],L[1],O),st=mt(D,j,O);Bt(l,$0(Z,st-.1,dt),$0(Z,st+.96,dt),.018,.018,6)}}const T=_,E=-q;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=z[0]+I*R,j=z[1]+A*R,W=g-1.06,L=1.65,N=1.1,U=L*.5,V=N*.5;Gt(e,D+q*.032,j+_*.032,I,A,L+.14,.06,W+V,W+V+.055),Gt(e,D+q*.032,j+_*.032,I,A,L+.14,.06,W-V-.055,W-V);for(const O of[-1,1])Gt(e,D+I*(O*(U+.035))+q*.032,j+A*(O*(U+.035))+_*.032,I,A,.07,.06,W-V,W+V);const B=D+q*.024,$=j+_*.024;c.quadUV(D0(B-T*U,W-V,$-E*U),D0(B+T*U,W-V,$+E*U),D0(B+T*U,W+V,$+E*U),D0(B-T*U,W+V,$-E*U),[0,0],[L,0],[L,N],[0,N])}{const j=gt(-18.6,36.2),W=5.25;Gt(f,-18.6,36.2,I,A,.34,.34,j-.2,j+.18),Bt(p,$0(-18.6,j+.14,36.2),$0(-18.6,j+1.4,36.2),.07,.056,8),Bt(m,$0(-18.6,j+1.38,36.2),$0(-18.6,j+W,36.2),.054,.038,8);const L=$0(-18.6+q*.85,j+W+.24,36.2+_*.85);Bt(m,$0(-18.6,j+W-.06,36.2),L,.024,.018,6),Gt(l,L.x+q*.14,L.z+_*.14,I,A,.22,.36,L.y-.04,L.y+.06),Gt(o(t.base.ceramicWhite),L.x+q*.14,L.z+_*.14,I,A,.16,.26,L.y-.06,L.y-.035)}}const b=u("6465301UF1366N_part2");if(b){const z=b.ring,S=Gn(z),w=en(3.15);Wo(e,e,z,S-.35,w,[],S),aa(s,z,S-.35,w,.14);const M=kn(un(z),!0),[k,I]=ia(M),A=M.map(([G,T])=>{const E=G-k,R=T-I,D=Math.hypot(E,R)||1;return[G+E/D*.34,T+R/D*.34]});Wo(e,f,A,w-.18,w+.06);const q=z[7],_=z[0];Bt(m,$0(q[0],w+.95,q[1]),$0(_[0],w+.95,_[1]),.02,.02,6);for(let G=0;G<=5;G++){const T=G/5,E=mt(q[0],_[0],T),R=mt(q[1],_[1],T);Bt(m,$0(E,w,R),$0(E,w+.95,R),.016,.016,6)}if(M.length>=4){const G=M[2],T=M[3],E=T[0]-G[0],R=T[1]-G[1],D=Math.hypot(E,R)||1,j=E/D,W=R/D,L=R/D,N=-E/D;{const U=mt(G[0],T[0],.35),V=mt(G[1],T[1],.35),B=gt(U,V),$=1.56,O=2.08;Gt(l,U+L*.018,V+N*.018,j,W,$+.08,.036,B-.05,B+O+.04),Gt(m,U+L*.032,V+N*.032,j,W,$,.032,B+.01,B+O-.01);const Z=11;for(let dt=0;dt<Z;dt++){const st=mt(-$*.46,$*.46,dt/(Z-1));Gt(dt%2===0?o(t.base.painted):m,U+j*st+L*.052,V+W*st+N*.052,j,W,.045,.016,B+.03,B+O-.03)}Gt(l,U+L*.058,V+N*.058,j,W,.024,.016,B+.02,B+O-.02),Gt(l,U+j*.08+L*.068,V+W*.08+N*.068,j,W,.035,.03,B+.96,B+1.12)}{const U=mt(G[0],T[0],.78),V=mt(G[1],T[1],.78),B=gt(U,V),$=.72,O=.86,Z=B+.52;Gt(l,U+L*.018,V+N*.018,j,W,$+.05,.034,Z-.025,Z+O+.025);for(let dt=0;dt<9;dt++){const st=mt(Z+.05,Z+O-.05,dt/8);Gt(m,U+L*.038,V+N*.038,j,W,$-.02,.022,st-.018,st+.018)}}}{const G=Ho.ax,T=Ho.az;G2(t,o,-10.1,49.2,G,T,1.38,1.04,1.34),G2(t,o,-9.1,50.6,G,T,1.38,1.04,1.34)}}const y=u("6465301UF1366N_part4");if(y){const z=y.ring,S=Gn(z),w=en(12.8);Wo(e,f,z,S-.4,w,[],S),aa(s,z,S-.4,w,.16);const M=kn(un(z),!0);for(let E=0;E<M.length;E++){const R=M[E],D=M[(E+1)%M.length];we(e,R,D,.32,w-.05,w+.55),je(n,R,D,.4,w+.55,w+.55,.08)}const k=(E,R,D,j,W,L)=>{const N=R[0]-E[0],U=R[1]-E[1],V=Math.hypot(N,U),B=N/V,$=U/V,O=[en(4.1),en(6.95),en(9.8)],Z=(V-1.6)/W;for(const kt of O){const Ct=(E[0]+R[0])*.5+D*(L*.5),Ft=(E[1]+R[1])*.5+j*(L*.5);Gt(e,Ct,Ft,B,$,V-.25,L,kt-.24,kt),Gt(f,Ct,Ft,B,$,V-.4,L-.08,kt-.27,kt-.235);const m0=kt+.09,bt=kt+1.04,u0=E[0]+B*.3+D*(L-.06),g0=E[1]+$*.3+j*(L-.06),Qt=R[0]-B*.3+D*(L-.06),jt=R[1]-$*.3+j*(L-.06);Bt(m,$0(u0,bt,g0),$0(Qt,bt,jt),.024,.024,6),Bt(m,$0(u0,m0,g0),$0(Qt,m0,jt),.016,.016,6);const f0=Math.floor((V-.6)/.28);for(let e0=0;e0<=f0;e0++){const $t=e0/f0,c0=mt(u0,Qt,$t),A0=mt(g0,jt,$t),Vt=e0%12===0?.02:.01;Bt(m,$0(c0,kt,A0),$0(c0,bt,A0),Vt,Vt,4)}for(let e0=0;e0<=W;e0++){const $t=.8+e0*Z,c0=E[0]+B*$t+D*(L*.48),A0=E[1]+$*$t+j*(L*.48);if(Gt(e,c0,A0,B,$,.2,L*.94,kt,kt+2.68),Gt(s,c0,A0,B,$,.05,L*.75,kt+.06,kt+2.55),e0<W){const Vt=.8+(e0+.5)*Z,Yt=E[0]+B*Vt,H=E[1]+$*Vt,it=Z*.74;Gt(f,Yt+D*.018,H+j*.018,B,$,Z-.22,.035,kt,kt+2.64),Gt(l,Yt+D*.032,H+j*.032,B,$,it+.04,.04,kt+.01,kt+2.24),Gt(v,Yt+D*.056,H+j*.056,B,$,it-.04,.025,kt+.04,kt+2.19),Gt(i,Yt+D*.072,H+j*.072,B,$,it+.06,.055,kt+2.18,kt+2.25),Gt(i,Yt+D*.072,H+j*.072,B,$,it+.06,.055,kt,kt+.05);for(const yt of[-.5,-.16,.16,.5])Gt(i,Yt+B*(yt*it)+D*.074,H+$*(yt*it)+j*.074,B,$,.052,.055,kt+.04,kt+2.2)}}}const dt=(E[0]+R[0])*.5+D*(L*.52),st=(E[1]+R[1])*.5+j*(L*.52);Gt(e,dt,st,B,$,V-.15,L+.12,w-.26,w),Gt(f,dt,st,B,$,V-.3,L,w-.29,w-.255)},I=[-20.86,10.89],A=[11.55,48.76],q=Math.hypot(A[0]-I[0],A[1]-I[1]);k(I,A,-37.87/q,(A[0]-I[0])/q,11,1.65);const _=[-20,10.16],G=[-9.34,1.2],T=Math.hypot(G[0]-_[0],G[1]-_[1]);k(_,G,(G[1]-_[1])/T,-10.66/T,3,1.35)}}function xf(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.base.ironBlack),a=o(t.base.steel),f=o(t.base.painted),l=o(t.base.timberDark),p=o(t.base.awning);{const[m,v]=rs.tower.centre,i=rs.tower.turn*Math.PI/180,c=Math.cos(i),d=Math.sin(i),u=en(rs.tower.top),h=gt(m,v),g=h-.55,x=2.7*.5,b=2.15*.5,y=(T,E,R)=>[m+T*c-E*d,R,v+T*d+E*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],S=z.map(([T,E])=>y(T*x,E*x,g)),w=z.map(([T,E])=>y(T*b,E*b,u));for(let T=0;T<4;T++){const E=(T+1)%4;e.quadUV(S[E],S[T],w[T],w[E],[0,g-h],[2.7,g-h],[2.42,u-h],[.28,u-h])}e.quad(w[0],w[3],w[2],w[1]),e.quad(S[0],S[1],S[2],S[3]),Gt(s,m,v,c,d,1.85,1.85,g,u-.12,h),Gt(e,m,v,c,d,2.3,2.3,u-.16,u+.06);const M=u-1.56,k=u-.34,I=((M+k)*.5-g)/(u-g),A=mt(x,b,I),q=[{nx:d,nz:-c,tx:c,tz:d},{nx:c,nz:d,tx:-d,tz:c},{nx:-d,nz:c,tx:-c,tz:-d},{nx:-c,nz:-d,tx:d,tz:-c}];for(const T of q)for(const E of[-.36,0,.36]){const R=m+T.nx*(A+.012)+T.tx*E,D=v+T.nz*(A+.012)+T.tz*E;Gt(n,R+T.nx*.008,D+T.nz*.008,T.tx,T.tz,.13,.036,M,k);for(const j of[-1,1])Gt(e,R+T.tx*(j*.088)+T.nx*.032,D+T.tz*(j*.088)+T.nz*.032,T.tx,T.tz,.048,.075,M-.04,k+.04);Gt(e,R+T.nx*.034,D+T.nz*.034,T.tx,T.tz,.224,.078,k,k+.05),Gt(e,R+T.nx*.034,D+T.nz*.034,T.tx,T.tz,.224,.078,M-.05,M)}const _=u+2.85;Gt(a,m,v,c,d,.24,.24,u+.04,u+.12),Bt(a,$0(m,u+.06,v),$0(m,_,v),.032,.018,8);const G=(T,E,R,D,j)=>{const W=-R,L=E;Bt(a,$0(m-E*D*.4,T,v-R*D*.4),$0(m+E*D*.6,T,v+R*D*.6),.014,.012,6);for(let N=0;N<j;N++){const U=N/(j-1),V=m+E*mt(-D*.38,D*.56,U),B=v+R*mt(-D*.38,D*.56,U),$=mt(.44,.19,U);Bt(a,$0(V-W*$,T,B-L*$),$0(V+W*$,T,B+L*$),.009,.009,5)}};G(u+1.88,c,d,1.35,6),G(u+2.58,-d,c,1.05,5)}{const m=u1.ninetyMiles,v=m.ring,i=en(m.top),c=Gn(v);Wo(e,e,v,c-.55,i,[],c),aa(s,v,c-.55,i,.14);const d=kn(un(v),!0);for(let T=0;T<d.length;T++){const E=d[T],R=d[(T+1)%d.length];je(e,E,R,.28,i,i,.08)}const u=v[0],h=v[1],g=h[0]-u[0],x=h[1]-u[1],b=Math.hypot(g,x),y=g/b,z=x/b,[S,w]=ia(v);let M=x/b,k=-g/b;((u[0]+h[0])*.5-S)*M+((u[1]+h[1])*.5-w)*k<0&&(M=-M,k=-k);const I=u1.sign,A=u[0]+y*I.along,q=u[1]+z*I.along;qs(t,o,"90miles",A,q,M,k,i-I.below-I.height*.5,I.width,I.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let T=0;T+1<_.length;T++){const E=_[T],R=_[T+1],D=gt(E[0],E[1]),j=gt(R[0],R[1]),W=G[T];we(e,E,R,.26,D-.55,D+W,j-.55,j+W,Math.min(D,j)),je(e,E,R,.32,D+W,j+W,.07),lo(s,E,R,.26,D-.55,D+W,j-.55,j+W);const L=R[0]-E[0],N=R[1]-E[1],U=Math.hypot(L,N),V=L/U,B=N/U,$=B,O=-V,Z=(E[0]+R[0])*.5,dt=(E[1]+R[1])*.5,st=(D+j)*.5;if(T===0){Gt(n,Z+$*.132,dt+O*.132,V,B,1.42,.045,st-.08,st+2.1);for(const g0 of[-1,1])Gt(f,Z+V*(g0*.33)+$*.15,dt+B*(g0*.33)+O*.15,V,B,.62,.036,st-.02,st+2.04);Gt(e,Z+$*.165,dt+O*.165,V,B,1.56,.075,st+2.1,st+2.2);const kt=1.45,Ct=.98,Ft=[Z-V*kt+$*.14,dt-B*kt+O*.14],m0=[Z+V*kt+$*.14,dt+B*kt+O*.14],bt=[m0[0]+$*Ct,m0[1]+O*Ct],u0=[Ft[0]+$*Ct,Ft[1]+O*Ct];To(p,[D0(Ft[0],st+2.38,Ft[1]),D0(m0[0],st+2.38,m0[1]),D0(bt[0],st+2.04,bt[1]),D0(u0[0],st+2.04,u0[1])],.055),we(p,u0,bt,.035,st+1.88,st+2.04),Bt(n,$0(u0[0],st+2,u0[1]),$0(bt[0],st+2,bt[1]),.018,.018,6);for(const[g0,Qt]of[[Ft,u0],[m0,bt]])Bt(n,$0(g0[0],st+2.06,g0[1]),$0(Qt[0],st+2,Qt[1]),.014,.014,6),Bt(n,$0(g0[0],st+1.72,g0[1]),$0(Qt[0],st+2,Qt[1]),.012,.012,6)}else T===1&&(Gt(n,Z+$*.132,dt+O*.132,V,B,1.08,.05,st-.08,st+1.92),Gt(l,Z+$*.15,dt+O*.15,V,B,.98,.04,st-.02,st+1.88))}}{const m=u1.gardenWall,v=m.points;for(let i=0;i+1<v.length;i++){const c=v[i],d=v[i+1],u=gt(c[0],c[1]),h=gt(d[0],d[1]);we(e,c,d,m.thickness,u-.45,u+m.height,h-.45,h+m.height,Math.min(u,h)),je(e,c,d,m.thickness+.06,u+m.height,h+m.height,.07),lo(s,c,d,m.thickness,u-.45,u+m.height,h-.45,h+m.height)}for(const i of[v[0],v[v.length-1]]){const c=gt(i[0],i[1]);Gt(e,i[0],i[1],1,0,.34,.34,c-.45,c+m.height+.12,c),Gt(r,i[0],i[1],1,0,.4,.4,c+m.height+.12,c+m.height+.18)}}}function bf(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.concrete),a=o(t.sandstone),f=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.painted);{const v=rs.eastTerrace,i=v.ring,c=[i[2],i[1],i[0]];for(let D=0;D+1<c.length;D++){const j=c[D],W=c[D+1],L=Math.hypot(W[0]-j[0],W[1]-j[1]),N=Math.max(1,Math.round(L/5));for(let U=0;U<N;U++){const V=[mt(j[0],W[0],U/N),mt(j[1],W[1],U/N)],B=[mt(j[0],W[0],(U+1)/N),mt(j[1],W[1],(U+1)/N)],$=gt(V[0],V[1]),O=gt(B[0],B[1]);we(e,V,B,v.wallThickness,$-.35,$+v.wallHeight,O-.35,O+v.wallHeight,Math.min($,O)),je(r,V,B,v.wallThickness+.08,$+v.wallHeight,O+v.wallHeight,.07),lo(s,V,B,v.wallThickness,$-.35,$+v.wallHeight,O-.35,O+v.wallHeight)}}const d=Gn(i);Wo(n,n,i,d-.3,d+.14);const u=Si.buildings.find(D=>D.id==="6465801UF1366N_part3"),h=i[3],g=i[4],b=(gt(h[0],h[1])+gt(g[0],g[1]))*.5+3.6;if(u){const D=Gn(u.ring);Wo(e,e,u.ring,D-.35,b,[],D),aa(s,u.ring,D-.35,b,.14)}const y=g[0]-h[0],z=g[1]-h[1],S=Math.hypot(y,z),w=y/S,M=z/S,k=-M,I=w,A=1.8,q=.2,_=[h[0]-w*.2,h[1]-M*.2],G=[g[0]+w*.2,g[1]+M*.2],T=[G[0]+k*A,G[1]+I*A],E=[_[0]+k*A,_[1]+I*A];To(s,[D0(_[0],b,_[1]),D0(E[0],b,E[1]),D0(T[0],b,T[1]),D0(G[0],b,G[1])],q);const R=b-q;for(let D=.9;D<=S-.5;D+=2.6){const j=[h[0]+w*D-k*.08,h[1]+M*D-I*.08],W=[h[0]+w*D+k*(A-.14),h[1]+M*D+I*(A-.14)];we(s,j,W,.22,R-.34,R+.02,R-.22,R+.02)}}const m=In(34.65,-2.78);{const v=Xc.points,i=[v[0],v[1],m],c=Xc.thickness,d=(u,h,g,x,b,y,z)=>{const S=gt(u[0],u[1])+.12,w=u[0]+x*(c*.5),M=u[1]+b*(c*.5);Gt(l,w+x*.012,M+b*.012,h,g,y+.08,.03,S-.04,S+z+.04),Gt(e,w+x*.04,M+b*.04,h,g,y+.22,.075,S+z+.03,S+z+.13);for(const k of[-1,1]){Gt(e,w+h*(k*(y*.5+.065))+x*.038,M+g*(k*(y*.5+.065))+b*.038,h,g,.09,.07,S-.04,S+z+.06);const I=w+h*(k*y*.25)+x*.025,A=M+g*(k*y*.25)+b*.025;Gt(p,I,A,h,g,y*.47,.035,S,S+z);for(const[q,_]of[[.14,z*.44],[z*.52,z-.14]])Gt(l,I+x*.018,A+b*.018,h,g,y*.34,.012,S+q,S+_),Gt(p,I+x*.022,A+b*.022,h,g,y*.3,.014,S+q+.025,S+_-.025)}Gt(l,w+x*.044,M+b*.044,h,g,.018,.012,S,S+z)};for(let u=0;u+1<i.length;u++){const h=i[u],g=i[u+1],x=g[0]-h[0],b=g[1]-h[1],y=Math.hypot(x,b),z=x/y,S=b/y,w=S,M=-z,k=Math.max(2,Math.round(y/4.2));for(let I=0;I<k;I++){const A=[mt(h[0],g[0],I/k),mt(h[1],g[1],I/k)],q=[mt(h[0],g[0],(I+1)/k),mt(h[1],g[1],(I+1)/k)],_=gt((A[0]+q[0])*.5,(A[1]+q[1])*.5),G=u===1&&I===k-1?2.38:u===1?2.22:2.12,T=_+G,E=Math.min(gt(A[0],A[1]),gt(q[0],q[1]));we(e,A,q,c,E-.45,T,E-.45,T,E),je(e,A,q,c+.08,T,T,.08),lo(s,A,q,c,E-.45,T);const R=gt(A[0],A[1]);Gt(e,A[0]+w*.09,A[1]+M*.09,z,S,.38,c+.2,R-.45,T+.1,R),Gt(e,A[0]+w*.09,A[1]+M*.09,z,S,.44,c+.26,T+.1,T+.16)}if(u===i.length-2){const I=gt(g[0],g[1]),A=2.46;Gt(e,g[0]+w*.08,g[1]+M*.08,z,S,.46,c+.24,I-.45,I+A,I),Gt(e,g[0]+w*.08,g[1]+M*.08,z,S,.52,c+.3,I+A,I+A+.08,I);const q=[g[0]-w*4.2,g[1]-M*4.2],_=gt(q[0],q[1]);we(e,g,q,.28,I-.45,I+2.25,_-.45,_+2.25,Math.min(I,_)),je(e,g,q,.34,I+2.25,_+2.25,.07),lo(s,g,q,.28,I-.45,I+2.25,_-.45,_+2.25)}u===1&&(d([mt(h[0],g[0],.72),mt(h[1],g[1],.72)],z,S,w,M,1.62,1.98),d([mt(h[0],g[0],.28),mt(h[1],g[1],.28)],z,S,w,M,1.5,1.88))}}{const v=In(35.65,-2.92),i=[m,v,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,d=1.38;for(let u=0;u+1<i.length;u++){const h=i[u],g=i[u+1],x=gt(h[0],h[1]),b=gt(g[0],g[1]),y=Math.min(x,b);we(a,h,g,.34,x-.4,x+c,b-.4,b+c,y),je(n,h,g,.4,x+c,b+c,.06);const z=Math.hypot(g[0]-h[0],g[1]-h[1]),S=x+c+.06+d,w=b+c+.06+d,M=x+c+.14,k=b+c+.14;Bt(f,$0(h[0],S,h[1]),$0(g[0],w,g[1]),.022,.022,6),Bt(f,$0(h[0],M,h[1]),$0(g[0],k,g[1]),.018,.018,6);const I=Math.max(1,Math.round(z/2.2));for(let q=0;q<=I;q++){const _=q/I,G=mt(h[0],g[0],_),T=mt(h[1],g[1],_),E=mt(x+c+.04,b+c+.04,_),R=mt(S+.04,w+.04,_);Gt(f,G,T,1,0,.055,.055,E,R)}const A=Math.max(2,Math.floor(z/.15));for(let q=1;q<A;q++){const _=q/A,G=mt(h[0],g[0],_),T=mt(h[1],g[1],_),E=mt(M,k,_),R=mt(S,w,_);Bt(f,$0(G,E,T),$0(G,R,T),.01,.01,4)}}}}function yf(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.concrete),f=o(t.greyBin),l=o(t.base.glass),p=o(t.base.timberDark),m=o(t.base.timber),v=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),d=o(t.base.steel),u=o(t.base.lawn),h=Si.buildings;for(const g of h){if(!g.floors||g.floors<=0||!g.ring||g.ring.length<3||sf.has(g.id)||af.has(g.id))continue;const x=un(g.ring);if(x.length<3||Math.abs(qo(x))<1)continue;const[b,y,z,S]=zi(x),[w,M]=ia(x),k=w>=-118&&z>=-118,I=w>=-136&&M<=-25;if(!k&&!I||b>44||S<-85||y>106)continue;const A=Gn(x),q=gt(w,M),_=g.floors>=5,G=g.id==="6364501UF1366S_part5",T=g.id==="6365201UF1366N_part2",E=g.id==="6265501UF1366N_part4",R=g.id==="6265501UF1366N_part5",D=_?ao(g.floors,5,11)*3.05:E?3.45:g.floors===1?3.25:6.15,j=q+D,W=G||E||R,L=E||R||G||T||_,N=L?e:s;if(Wo(N,_?a:W?N:r,x,A-.45,j,g.holes??[],A),L&&aa(s,x,A-.45,j,.14),_){const U=kn(x,!0);for(let V=0;V<U.length;V++){const B=U[V],$=U[(V+1)%U.length];we(e,B,$,.34,j-.05,j+.7),je(e,B,$,.4,j+.7,j+.7,.07);const O=$[0]-B[0],Z=$[1]-B[1],dt=Math.hypot(O,Z);if(dt<4.5)continue;const st=O/dt,kt=Z/dt,Ct=Z/dt,Ft=-O/dt,m0=Math.min(g.floors,10),bt=1.25,u0=Math.max(2,Math.floor((dt-1.2)/3.8)),g0=(dt-1.2)/u0;for(let Qt=1;Qt<m0;Qt++){const jt=q+Qt*3.05;Gt(e,(B[0]+$[0])*.5+Ct*(bt*.5),(B[1]+$[1])*.5+Ft*(bt*.5),st,kt,dt-.5,bt,jt-.2,jt+.04),Gt(a,(B[0]+$[0])*.5+Ct*(bt*.5),(B[1]+$[1])*.5+Ft*(bt*.5),st,kt,dt-.65,bt-.08,jt-.23,jt-.195);const f0=B[0]+st*.45+Ct*(bt-.06),e0=B[1]+kt*.45+Ft*(bt-.06),$t=$[0]-st*.45+Ct*(bt-.06),c0=$[1]-kt*.45+Ft*(bt-.06);Bt(d,$0(f0,jt+1.04,e0),$0($t,jt+1.04,c0),.022,.022,5),Bt(d,$0(f0,jt+.12,e0),$0($t,jt+.12,c0),.015,.015,5);const A0=Math.max(4,Math.floor((dt-.9)/.55));for(let Vt=0;Vt<=A0;Vt++){const Yt=Vt/A0,H=mt(f0,$t,Yt),it=mt(e0,c0,Yt);Bt(d,$0(H,jt+.04,it),$0(H,jt+1.04,it),.011,.011,4)}for(let Vt=0;Vt<=u0;Vt++){const Yt=.6+Vt*g0;if(Gt(e,B[0]+st*Yt+Ct*(bt*.48),B[1]+kt*Yt+Ft*(bt*.48),st,kt,.18,bt*.92,jt+.04,jt+2.86),Vt<u0){const H=.6+(Vt+.5)*g0,it=B[0]+st*H,yt=B[1]+kt*H,at=g0*.72;Gt(a,it+Ct*.016,yt+Ft*.016,st,kt,g0-.2,.032,jt+.04,jt+2.8),Gt(i,it+Ct*.03,yt+Ft*.03,st,kt,at,.036,jt+.06,jt+2.26),Gt(l,it+Ct*.052,yt+Ft*.052,st,kt,at-.08,.024,jt+.1,jt+2.22),Gt(p,it+Ct*.066,yt+Ft*.066,st,kt,at+.04,.045,jt+2.2,jt+2.27);for(const Mt of[-.5,0,.5])Gt(p,it+st*(Mt*at)+Ct*.066,yt+kt*(Mt*at)+Ft*.066,st,kt,.05,.045,jt+.08,jt+2.22)}}}}}else{const U=kn(x,!0);if(W)for(let V=0;V<U.length;V++){const B=U[V],$=U[(V+1)%U.length];we(e,B,$,.28,j-.05,j+.34),je(e,B,$,.34,j+.34,j+.34,.07)}else lf(r,n,x,j,g.holes??[]);for(let V=0;V<U.length;V++){if(G&&(V===4||V===8||V===19)||T&&(V===0||V===6)||E||R)continue;const B=U[V],$=U[(V+1)%U.length],O=$[0]-B[0],Z=$[1]-B[1],dt=Math.hypot(O,Z);if(dt<3.6)continue;const st=(B[0]+$[0])*.5,kt=(B[1]+$[1])*.5;if(st<-122||st>34||kt<-75||kt>92)continue;const Ct=O/dt,Ft=Z/dt,m0=Z/dt,bt=-O/dt,u0=gt(st,kt),g0=Math.min(3,Math.max(1,Math.floor((dt-1.2)/3.4)));for(let Qt=0;Qt<g0;Qt++){const jt=(Qt+.5)/g0,f0=mt(B[0],$[0],jt),e0=mt(B[1],$[1],jt),$t=gt(f0,e0);A2(t,o,f0,e0,Ct,Ft,m0,bt,$t+1.05,1.05,1.2,!0),g.floors>=2&&A2(t,o,f0,e0,Ct,Ft,m0,bt,$t+3.95,1.05,1.2,!0)}dt>5&&V===0&&sa(t.base.timberDark,t.base.ceramicWhite,o,B[0]+Ct*.75,B[1]+Ft*.75,Ct,Ft,m0,bt,u0+1.55,.24,.18,.025)}if(E){const V=U[0],B=U[1],$=B[0]-V[0],O=B[1]-V[1],Z=Math.hypot($,O)||1,dt=$/Z,st=O/Z,kt=O/Z,Ct=-$/Z;{const Ft=mt(V[0],B[0],.84),m0=mt(V[1],B[1],.84),bt=gt(Ft,m0),u0=1.02,g0=2.08;Gt(i,Ft+kt*.02,m0+Ct*.02,dt,st,u0+.08,.04,bt-.05,bt+g0+.04),Gt(m,Ft+kt*.036,m0+Ct*.036,dt,st,u0,.04,bt,bt+g0);for(const Qt of[-.46,0,.46])Gt(p,Ft+dt*(Qt*u0)+kt*.056,m0+st*(Qt*u0)+Ct*.056,dt,st,.045,.018,bt+.02,bt+g0-.02);Gt(d,Ft-dt*.36+kt*.068,m0-st*.36+Ct*.068,dt,st,.03,.035,bt+.98,bt+1.12),sa(t.base.ironBlack,t.base.ceramicWhite,o,Ft-dt*.72,m0-st*.72,dt,st,kt,Ct,bt+1.56,.22,.16,.02),Gt(i,Ft-dt*.72+kt*.08,m0-st*.72+Ct*.08,dt,st,.14,.14,bt+1.78,bt+2.04)}{const Ft=mt(V[0],B[0],.48),m0=mt(V[1],B[1],.48);Pa(t,o,Ft,m0,dt,st,kt,Ct,gt(Ft,m0)+1.02,1.56,1.16,.16);const bt=mt(V[0],B[0],.16),u0=mt(V[1],B[1],.16);Pa(t,o,bt,u0,dt,st,kt,Ct,gt(bt,u0)+1.04,.9,1.08,.24)}{const Ft=mt(V[0],B[0],.52)-kt*1.4,m0=mt(V[1],B[1],.52)-Ct*1.4,bt=2.45;Gt(e,Ft,m0,dt,st,3.6,3.2,j-.1,j+bt,q),Gt(s,Ft,m0,dt,st,3.3,2.9,j-.1,j+bt-.08,q),Gt(e,Ft,m0,dt,st,3.74,3.34,j+bt,j+bt+.07,q),Pa(t,o,Ft+kt*1.6,m0+Ct*1.6,dt,st,kt,Ct,j+.72,.78,1.02,.32)}if(U.length>=8){const Ft=U[7],m0=U[0],bt=m0[0]-Ft[0],u0=m0[1]-Ft[1],g0=Math.hypot(bt,u0)||1,Qt=bt/g0,jt=u0/g0,f0=u0/g0,e0=-bt/g0,$t=(Ft[0]+m0[0])*.5,c0=(Ft[1]+m0[1])*.5;Pa(t,o,$t,c0,Qt,jt,f0,e0,gt($t,c0)+1.05,1.15,1.12,.22)}}if(R)for(let V=0;V<U.length;V++){const B=U[V],$=U[(V+1)%U.length],O=$[0]-B[0],Z=$[1]-B[1],dt=Math.hypot(O,Z);if(dt<3)continue;const st=O/dt,kt=Z/dt,Ct=Z/dt,Ft=-O/dt;if(Ct<.25&&Ft>-.25)continue;const m0=(B[0]+$[0])*.5,bt=(B[1]+$[1])*.5,u0=gt(m0,bt);Pa(t,o,m0,bt,st,kt,Ct,Ft,u0+3.85,1.05,1.18,.24)}if(T){const V=oa.southGableWall,[B,$]=V.wallStart,[O,Z]=V.wallEnd,dt=O-B,st=Z-$,kt=Math.hypot(dt,st)||1,Ct=dt/kt,Ft=st/kt,m0=st/kt,bt=-dt/kt,u0=-m0,g0=-bt,Qt=o(t.base.painted),jt=V.window,f0=mt(B,O,jt.t),e0=mt($,Z,jt.t),$t=gt(f0,e0),c0=jt.width*.5,A0=$t+jt.sillHeight,Vt=$t+jt.springHeight,Yt=jt.archTopHeight-jt.springHeight,H=10;for(let at=0;at<H;at++){const Mt=-c0+jt.width*at/H,St=-c0+jt.width*(at+1)/H,_t=(Mt+St)*.5,Ot=St-Mt+.004,Dt=_t/c0,Zt=Vt+Yt*Math.sqrt(Math.max(0,1-Dt*Dt));Gt(l,f0+Ct*_t+m0*.015,e0+Ft*_t+bt*.015,Ct,Ft,Ot,.03,A0+.01,Zt);const Xt=c0+.07,i0=_t/Xt,t0=Vt+(Yt+.08)*Math.sqrt(Math.max(0,1-i0*i0));Gt(e,f0+Ct*_t+m0*.025,e0+Ft*_t+bt*.025,Ct,Ft,Ot+.012,.05,Zt,t0)}Gt(e,f0+m0*.045,e0+bt*.045,Ct,Ft,jt.width+.14,.09,A0-.05,A0+.01);const it=jt.grilleDepth,yt=Vt+.04;for(let at=0;at<jt.verticalBars;at++){const Mt=mt(-c0,c0,at/(jt.verticalBars-1)),St=f0+Ct*Mt+m0*it,_t=e0+Ft*Mt+bt*it;Bt(i,$0(St,A0+.01,_t),$0(St,yt,_t),.01,.01,6)}for(let at=0;at<jt.horizontalBars;at++){const Mt=mt(A0+.06,yt-.06,at/(jt.horizontalBars-1));Bt(i,$0(f0-Ct*(c0+.015)+m0*it,Mt,e0-Ft*(c0+.015)+bt*it),$0(f0+Ct*(c0+.015)+m0*it,Mt,e0+Ft*(c0+.015)+bt*it),.011,.011,6)}for(const at of[-1,1])for(const Mt of[A0+.12,yt-.1]){const St=f0+Ct*(at*c0),_t=e0+Ft*(at*c0);Bt(i,$0(St,Mt,_t),$0(St+m0*it,Mt,_t+bt*it),.009,.009,5)}{const at=mt(B,O,.91),Mt=mt($,Z,.91),St=gt(at,Mt),_t=St+.44,Ot=St+1.04;Gt(Qt,at+m0*.011,Mt+bt*.011,Ct,Ft,.44,.022,_t-.01,Ot+.01),Gt(i,at+m0*.014,Mt+bt*.014,Ct,Ft,.38,.024,_t+.025,Ot-.025),Gt(Qt,at+m0*.018,Mt+bt*.018,Ct,Ft,.35,.028,_t+.038,Ot-.038),Gt(d,at-Ct*.12+m0*.033,Mt-Ft*.12+bt*.033,Ct,Ft,.03,.01,(_t+Ot)*.5-.028,(_t+Ot)*.5+.028)}{const at=V.downpipe,Mt=mt(B,O,at.t)+m0*at.offsetFromWall,St=mt($,Z,at.t)+bt*at.offsetFromWall,_t=gt(Mt,St);Bt(Qt,$0(Mt,_t+at.bottomHeight,St),$0(Mt,_t+at.topHeight,St),at.radius,at.radius,10),Bt(Qt,$0(Mt,_t+at.topHeight-.1,St),$0(Mt,_t+at.topHeight+.02,St),at.radius*1.15,at.radius*1.55,10);for(const Ot of[.14,.52,.88]){const Dt=_t+mt(at.bottomHeight,at.topHeight,Ot);Bt(Qt,$0(Mt,Dt-.015,St),$0(Mt,Dt+.015,St),at.radius*1.18,at.radius*1.18,10)}}for(let Mt=0;Mt<6;Mt++){const St=[mt(B,O,Mt/6)+m0*.015,mt($,Z,Mt/6)+bt*.015],_t=[mt(B,O,(Mt+1)/6)+m0*.015,mt($,Z,(Mt+1)/6)+bt*.015],Ot=gt(St[0],St[1]),Dt=gt(_t[0],_t[1]);we(f,St,_t,.03,Ot-.06,Ot+.14,Dt-.06,Dt+.14,Math.min(Ot,Dt))}{const at=[B+u0*.14,$+g0*.14],Mt=[O+u0*.14,Z+g0*.14];je(e,at,Mt,.34,j+.06,j+.06,.14);const St=Math.floor((kt-.6)/.22);for(let _t=0;_t<=St;_t++){const Ot=.04+.92*(_t/Math.max(1,St)),Dt=mt(B,O,Ot),Zt=mt($,Z,Ot);Bt(n,$0(Dt+u0*.24,j+.14,Zt+g0*.24),$0(Dt+u0*.95,j+.34,Zt+g0*.95),.085,.08,6)}}{const at=mt(B,O,.56)+u0*1.15,Mt=mt($,Z,.56)+g0*1.15,St=j-.05,_t=j+1.08;Gt(e,at,Mt,Ct,Ft,1.18,.64,St,_t,q),Gt(s,at,Mt,Ct,Ft,.9,.36,St,_t-.08,q),Gt(e,at,Mt,Ct,Ft,1.24,.7,_t-.08,_t+.04,q);const Ot=_t+.04,Dt=Ot+.36,Zt=.44,Xt=.52;Gt(i,at,Mt,Ct,Ft,Zt*.62,Xt*.78,Ot,Ot+.22);const i0=6;for(let t0=0;t0<i0;t0++){const j0=t0/i0,a0=(t0+1)/i0,Kt=(j0+a0)*.5,b0=Zt*(1-Kt*.85),B0=mt(Ot,Dt,j0),R0=mt(Ot,Dt,a0)+.015;for(const se of[-1,1]){const O0=se*(b0*.5);Gt(n,at+Ct*O0,Mt+Ft*O0,Ct,Ft,.075,Xt,B0,R0)}}Bt(n,$0(at-u0*(Xt*.52),Dt+.02,Mt-g0*(Xt*.52)),$0(at+u0*(Xt*.52),Dt+.02,Mt+g0*(Xt*.52)),.055,.055,6)}{const at=ve(136.15,-1.9),Mt=ve(139.55,-1.9),St=ve(136.15,-4.1),_t=ve(139.55,-4.1),Ot=.44,Dt=gt(at[0],at[1]),Zt=gt(Mt[0],Mt[1]),Xt=gt(St[0],St[1]);we(e,at,Mt,.28,Dt-.35,Dt+Ot,Zt-.35,Zt+Ot,Math.min(Dt,Zt)),je(e,at,Mt,.34,Dt+Ot,Zt+Ot,.055),lo(s,at,Mt,.28,Dt-.35,Dt+Ot,Zt-.35,Zt+Ot),we(e,at,St,.28,Dt-.35,Dt+Ot,Xt-.35,Xt+Ot,Math.min(Dt,Xt)),je(e,at,St,.34,Dt+Ot,Xt+Ot,.055),lo(s,at,St,.28,Dt-.35,Dt+Ot,Xt-.35,Xt+Ot);const i0=Math.min(Dt,Zt,Xt)+Ot-.04;Wo(u,u,[at,Mt,_t,St],i0-.35,i0);const[t0,j0]=oa.junctionLantern.at,a0=gt(t0,j0);Gt(e,t0,j0,Ct,Ft,.54,.54,a0-.3,a0+Ot+.02,a0),Gt(c,t0,j0,Ct,Ft,.28,.28,a0+Ot+.01,a0+Ot+.06);for(const Kt of[-.1,.1])for(const b0 of[-.1,.1]){const B0=t0+Ct*Kt-Ft*b0,R0=j0+Ft*Kt+Ct*b0;Bt(d,$0(B0,a0+Ot+.05,R0),$0(B0,a0+Ot+.085,R0),.013,.013,6)}}}}}{const g=[-62.95,53.61],x=[-49.77,45.71],b=x[0]-g[0],y=x[1]-g[1],z=Math.hypot(b,y),S=b/z,w=y/z,M=w,k=-S,I=mt(g[0],x[0],.72),A=mt(g[1],x[1],.72),q=gt(I,A),_=2.6,G=.55,T=q+2.05,E=.98;for(const bt of[-1,1]){const u0=I+S*(bt*(E+.24))+M*(G*.5),g0=A+w*(bt*(E+.24))+k*(G*.5);Gt(e,u0,g0,S,w,.48,G,q-.3,q+3.2,q)}const R=10;for(let bt=0;bt<R;bt++){const u0=mt(-E,E,bt/R),g0=mt(-E,E,(bt+1)/R),Qt=(u0+g0)*.5,jt=T+Math.sqrt(Math.max(0,E*E-Qt*Qt));Gt(e,I+S*Qt+M*(G*.5),A+w*Qt+k*(G*.5),S,w,g0-u0+.02,G,jt,q+3.2,q)}Gt(e,I+M*(G*.52),A+k*(G*.52),S,w,_+.14,G+.1,q+3.18,q+3.3,q),Gt(l,I+M*.06,A+k*.06,S,w,1.72,.05,q+.04,q+2.38),Gt(p,I+M*.09,A+k*.09,S,w,.07,.06,q+.04,q+2.38),Gt(p,I+M*.09,A+k*.09,S,w,1.8,.06,q+2.36,q+2.44);for(const bt of[-1,1])Gt(p,I+S*(bt*.88)+M*.09,A+w*(bt*.88)+k*.09,S,w,.07,.06,q+.04,q+2.38);const D=mt(g[0],x[0],.48),j=mt(g[1],x[1],.48),W=gt(D,j);qs(t,o,"oficinas-board",D,j,M,k,W+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[bt,u0,g0,Qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const jt=mt(g[0],x[0],bt),f0=mt(g[1],x[1],bt),e0=gt(jt,f0);Gt(l,jt+M*.03,f0+k*.03,S,w,u0-.14,.04,e0+g0+.06,e0+Qt-.06),Gt(p,jt+M*.05,f0+k*.05,S,w,u0,.06,e0+Qt-.08,e0+Qt),Gt(p,jt+M*.05,f0+k*.05,S,w,u0,.06,e0+g0,e0+g0+.08);for(const $t of[-1,1])Gt(p,jt+S*($t*(u0*.5-.04))+M*.05,f0+w*($t*(u0*.5-.04))+k*.05,S,w,.08,.06,e0+g0,e0+Qt);Gt(e,jt+M*.16,f0+k*.16,S,w,u0+.36,.26,e0+Qt+.04,e0+Qt+.16,e0)}const L=[-49.37,46.04],N=[-45.29,43.53],U=N[0]-L[0],V=N[1]-L[1],B=Math.hypot(U,V),$=U/B,O=V/B,Z=O,dt=-$,st=mt(L[0],N[0],.5),kt=mt(L[1],N[1],.5),Ct=gt(st,kt);Gt(l,st+Z*.04,kt+dt*.04,$,O,1.45,.05,Ct+.05,Ct+2.25),Gt(p,st+Z*.06,kt+dt*.06,$,O,1.55,.06,Ct+2.22,Ct+2.3),Gt(p,st+Z*.06,kt+dt*.06,$,O,.07,.06,Ct+.05,Ct+2.25),qs(t,o,"comunidad",st,kt,Z,dt,Ct+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ft=-47.6,m0=35.8;df(t,o,Ft,m0,-.45,-.89,gt(Ft,m0)+.04)}{const g=Hn.frame.origin,x=Hn.frame.toward,b=Z0(g,[x[0]-g[0],x[1]-g[1]]),y=(_,G)=>rt(b,_,-G),z=b.ax,S=b.az,w=.62,M=1.05,k=Hn.wall.thickness,I=Hn.wall.pierWidth,A=(_,G)=>{const[T,E]=y(_,G),R=gt(T,E);Gt(s,T,E,z,S,I,I,R-.28,R+M,R),Gt(s,T,E,z,S,I+.06,I+.06,R+M,R+M+.05)},q=(_,G,T,E,R,D)=>{const j=y(_,G),W=y(T,E);if(Math.hypot(W[0]-j[0],W[1]-j[1])<.15)return;const L=gt(j[0],j[1]),N=gt(W[0],W[1]);we(s,j,W,D,L-.28,L+R,N-.28,N+R,Math.min(L,N)),je(s,j,W,D+.05,L+R,N+R,.05)};for(const _ of Hn.patios){const G=_.kind==="verge",T=G?Hn.wall.vergeHeight:w,E=G?Hn.wall.vergeThickness:k,R="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(R){const[D,j]=R;D-_.s0>.35&&q(_.s0,_.oFront,D-I*.4,_.oFront,T,E),_.s1-j>.35&&q(j+I*.4,_.oFront,_.s1,_.oFront,T,E),A(D,_.oFront),A(j,_.oFront);const W=y(D+I*.45,_.oFront),L=y(j-I*.45,_.oFront),N=Math.min(gt(W[0],W[1]),gt(L[0],L[1]));if(Math.hypot(L[0]-W[0],L[1]-W[1])>.3){we(p,W,L,.045,N+.22,N+.29),we(p,W,L,.045,N+.78,N+.85);const V=7;for(let B=0;B<V;B++){const $=(B+.5)/V,O=mt(W[0],L[0],$),Z=mt(W[1],L[1],$);Gt(m,O,Z,z,S,.065,.032,N+.06,N+.96)}}}else q(_.s0,_.oFront,_.s1,_.oFront,T,E);if(G||(A(_.s0,_.oFront),A(_.s1,_.oFront)),_.northWall&&q(_.s0,_.oFront,_.s0,_.oBack,w+.25,k),_.southWall&&q(_.s1,_.oFront,_.s1,_.oBack,w+.25,k),_.bench&&R){const D=R[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,W]=y(D,_.oFront-.55),L=gt(j,W);Gt(s,j,W,z,S,1.15,.42,L-.22,L+.46,L),Gt(v,j,W,z,S,1.18,.44,L+.46,L+.5)}}}}function Mf(t,o){const e=o(rf());uf(t,o,e),pf(t,o),mf(t,o,e),vf(t,o,e),gf(t,o,e),wf(t,o,e),xf(t,o,e),bf(t,o,e),yf(t,o,e)}const nh=()=>E0({key:"e1-clay",surface:fl+`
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
}`});function fs(t,o,e,s,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,s,r):t.quad(o,r,s,e)}function Rr(t,o,e,s,r,n,a,f,l){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,s,r,n,a,f,l):t.quadUV(o,r,s,e,n,l,f,a)}function ta(t,o,e,s,r,n,a,f,l,p){const m=Ua(o,e,r);m[0]*p[0]+m[1]*p[1]+m[2]*p[2]>=0?t.quadUV(o,e,s,r,n,a,f,l):t.quadUV(o,r,s,e,n,l,f,a)}function Fe(t,o,e,s){const[r,n,a,f]=o,p=(n[2]-r[2])*(f[0]-r[0])-(n[0]-r[0])*(f[2]-r[2])>=0?[r,n,a,f]:[r,f,a,n],m=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),v=s!==void 0?Math.min(s,m-.02):void 0;To(t,p,Math.max(.02,e),v)}function di(t,o,e,s,r,n,a){const f=(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2]);if(Math.abs(f)<1e-8)return;const[l,p,m,v,i,c]=f>0?[o,e,s,r,n,a]:[o,s,e,r,a,n],d=Ua(l,p,m),u=t.vertex(l,d,v[0],v[1]),h=t.vertex(p,d,i[0],i[1]),g=t.vertex(m,d,c[0],c[1]);t.tri(u,h,g)}function tr(t,o,e,s){if(t.length<3)return[];const r=[],n=a=>s?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const f=t[a],l=t[(a+t.length-1)%t.length],p=n(f),m=n(l);if(p!==m){const v=f[o]-l[o],i=Math.abs(v)>1e-12?(e-l[o])/v:0,c=o===0?1:0,d=[0,0];d[o]=e,d[c]=l[c]+i*(f[c]-l[c]),r.push(d)}p&&r.push(f)}return r}function go(t,o,e,s,r=[],n=(a,f)=>[a,f]){const a=u=>u.length>1&&u[0][0]===u[u.length-1][0]&&u[0][1]===u[u.length-1][1]?u.slice(0,-1):[...u],f=a(o);if(f.length<3)return;const l=r.map(a).filter(u=>u.length>=3),p=[...f,...l.flat()],m=Cs.triangulateShape(f.map(([u,h])=>new qe(u,h)),l.map(u=>u.map(([h,g])=>new qe(h,g)))),[v,i]=zi(f),c=Math.floor(v/e)*e,d=Math.floor(i/e)*e;for(const[u,h,g]of m){const x=[p[u],p[h],p[g]],b=Math.min(x[0][0],x[1][0],x[2][0]),y=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),S=Math.max(x[0][1],x[1][1],x[2][1]),w=Math.floor((b-c)/e),M=Math.floor((y-c)/e),k=Math.floor((z-d)/e),I=Math.floor((S-d)/e);for(let A=w;A<=M;A++){const q=c+A*e,_=q+e;let G=tr(x,0,q,!0);if(G=tr(G,0,_,!1),!(G.length<3))for(let T=k;T<=I;T++){const E=d+T*e,R=E+e;let D=tr(G,1,E,!0);if(D=tr(D,1,R,!1),D.length<3)continue;const j=[D[0][0],s(D[0][0],D[0][1]),D[0][1]],W=n(D[0][0],D[0][1]);for(let L=1;L+1<D.length;L++){const N=D[L],U=D[L+1],V=[N[0],s(N[0],N[1]),N[1]],B=[U[0],s(U[0],U[1]),U[1]];di(t,j,V,B,W,n(N[0],N[1]),n(U[0],U[1]))}}}}}function wo(t,o,e,s,r,n,a,f,l,p){const m=Math.max(1,Math.ceil(Math.abs(s-e)/a)),v=Math.max(1,Math.ceil(Math.abs(n-r)/f));for(let i=0;i<m;i++){const c=mt(e,s,i/m),d=mt(e,s,(i+1)/m);for(let u=0;u<v;u++){const h=mt(r,n,u/v),g=mt(r,n,(u+1)/v),[x,b]=rt(o,c,h),[y,z]=rt(o,c,g),[S,w]=rt(o,d,g),[M,k]=rt(o,d,h),I=[x,l(x,b),b],A=[y,l(y,z),z],q=[S,l(S,w),w],_=[M,l(M,k),k],G=p?p(c,h,x,b):[c,h],T=p?p(c,g,y,z):[c,g],E=p?p(d,g,S,w):[d,g],R=p?p(d,h,M,k):[d,h];Rr(t,I,A,q,_,G,T,E,R)}}}function q1(t,o,e=!1){const s=[],r=e?t.length:t.length-1;let n=0;for(let a=0;a<r;a++){const f=t[a],l=t[(a+1)%t.length],p=Math.hypot(l[0]-f[0],l[1]-f[1]);if(p<1e-5)continue;const m=Math.max(1,Math.ceil(p/o));for(let v=0;v<m;v++){const i=v/m;s.push({p:[mt(f[0],l[0],i),mt(f[1],l[1],i)],s:n+p*i})}n+=p}return!e&&t.length>0&&s.push({p:t[t.length-1],s:n}),s}function ec(t,o){const e=t.length,s=[];for(let r=0;r<e;r++){const n=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],f=t[o?(r+1)%e:Math.min(e-1,r+1)];let l=a[0]-n[0],p=a[1]-n[1];const m=Math.hypot(l,p);m>1e-6&&(l/=m,p/=m);let v=f[0]-a[0],i=f[1]-a[1];const c=Math.hypot(v,i);c>1e-6&&(v/=c,i/=c);let d=m>1e-6&&c>1e-6?l+v:c>1e-6?v:l,u=m>1e-6&&c>1e-6?p+i:c>1e-6?i:p;const h=Math.hypot(d,u)||1;d/=h,u/=h;const g=-u,x=d;let b=1;if(m>1e-6&&c>1e-6){const y=-p,z=l,S=g*y+x*z;b=S>.35?ao(1/S,1,1.4):1.4}s.push({nx:g,nz:x,scale:b})}return s}function T2(t,o,e,s,r,n,a,f=0,l){const p=q1(o,r,!1);if(p.length<2)return;const m=ec(p.map(c=>c.p),!1),v=[];for(let c=0;c<=n;c++)v.push(mt(-e,s,c/n));const i=p.map((c,d)=>{const u=m[d];return v.map(h=>{const g=c.p[0]+u.nx*h*u.scale,x=c.p[1]+u.nz*h*u.scale;return[g,a(g,x),x]})});for(let c=0;c+1<i.length;c++){const d=p[c].s,u=p[c+1].s;for(let h=0;h<n;h++){const g=v[h],x=v[h+1];Rr(t,i[c][h],i[c][h+1],i[c+1][h+1],i[c+1][h],[d,g],[d,x],[u,x],[u,g])}if(f>0){const h=l??t,g=i[c][0],x=i[c+1][0],b=m[c],y=[-b.nx,0,-b.nz];ta(h,[g[0],g[1]-f,g[2]],[x[0],x[1]-f,x[2]],x,g,[d,0],[u,0],[u,f],[d,f],y);const z=i[c][n],S=i[c+1][n],w=[b.nx,0,b.nz];ta(h,[z[0],z[1]-f,z[2]],[S[0],S[1]-f,S[2]],S,z,[d,0],[u,0],[u,f],[d,f],w)}}}function sh(t,o){const e=o.length;if(e<3)return;const s=o.map(({left:r,right:n,base:a,top:f})=>{const l=Math.max(f,a+.04);return[[r[0],a,r[1]],[r[0],l,r[1]],[n[0],l,n[1]],[n[0],a,n[1]]]});for(let r=0;r<e;r++){const n=s[r],a=s[(r+1)%e];for(let f=0;f<4;f++){const l=(f+1)%4;t.quad(n[f],n[l],a[l],a[f])}}}function ln(t,o,e,s,r,n,a,f=.85){const l=q1(o,f,a);if(l.length<(a?3:2))return;const p=l.map(c=>c.p),m=ec(p,a),v=e*.5,i=p.map((c,d)=>{const u=m[d],h=u.nx*v*u.scale,g=u.nz*v*u.scale,x=[c[0]-h,c[1]-g],b=[c[0]+h,c[1]+g],y=n(x[0],x[1]),z=n(b[0],b[1]),S=Math.min(y,z)-r,w=Math.max(Math.max(y,z)+s,S+.04);return{left:x,right:b,base:S,top:w}});a?sh(t,i):ha(t,i)}function q2(t,o,e,s,r,n){for(let a=0;a<n;a++){const f=a/n*Math.PI*2,l=(a+1)/n*Math.PI*2,p=Math.cos(f),m=Math.sin(f),v=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<r.length;c++){const[d,u]=r[c],[h,g]=r[c+1];if(Math.hypot(h-d,g-u)<1e-5)continue;const x=[o+d*p,e+u,s+d*m],b=[o+h*p,e+g,s+h*m],y=[o+h*v,e+g,s+h*i],z=[o+d*v,e+u,s+d*i];if(d<1e-5&&h>1e-5){const S=Ua(x,y,b),w=t.vertex(x,S,0,u),M=t.vertex(y,S,l*h,g),k=t.vertex(b,S,f*h,g);t.tri(w,M,k)}else if(h<1e-5&&d>1e-5){const S=Ua(x,b,z),w=t.vertex(x,S,f*d,u),M=t.vertex(b,S,0,g),k=t.vertex(z,S,l*d,u);t.tri(w,M,k)}else t.quadUV(x,b,y,z,[f*d,u],[f*h,g],[l*h,g],[l*d,u])}}}function E2(t,o,e,s,r,n){const a=[0,1,0],f=t.vertex([o,e,s],a,o,s),l=t.vertexCount;for(let p=0;p<n;p++){const m=p/n*Math.PI*2,v=o+Math.cos(m)*r,i=s+Math.sin(m)*r;t.vertex([v,e,i],a,v,i)}for(let p=0;p<n;p++){const m=(p+1)%n;t.tri(f,l+m,l+p)}}function So(t){const o=sl.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function Ec(t,o){const e=qo(t)<0,s=ec(t,!0),r=e?-1:1;return t.map((n,a)=>[n[0]+s[a].nx*o*r*s[a].scale,n[1]+s[a].nz*o*r*s[a].scale])}function zn(t,o,e,s,r){const n=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(n.length<3)return;const a=qo(n)<0,f=q1(n,e,!0),l=f.length;for(let p=0;p<l;p++){const m=f[p].p,v=f[(p+1)%l].p,i=v[0]-m[0],c=v[1]-m[1],d=Math.hypot(i,c);if(d<1e-5)continue;const u=a?1:-1,h=[-c/d*u,0,i/d*u],g=s(m[0],m[1]),x=s(v[0],v[1]),b=f[p].s,y=p+1<l?f[p+1].s:b+d;ta(t,[m[0],g-r,m[1]],[v[0],x-r,v[1]],[v[0],x,v[1]],[m[0],g,m[1]],[b,0],[y,0],[y,r],[b,r],h)}}function kf(t,o,e){if(Te(t,o,e))return 0;let s=1/0;const r=e.length;for(let n=0;n<r;n++){const a=e[n],f=e[(n+1)%r];s=Math.min(s,ca(t,o,a[0],a[1],f[0],f[1]))}return s}function zf(t){const[o,e]=os(t,0),s=Rs.cx,r=Rs.cz;for(let n=0;n+1<Gs.length;n++){const[a,f]=Gs[n],[l,p]=Gs[n+1],m=l-a,v=p-f,i=s*v-r*m;if(Math.abs(i)<1e-9)continue;const c=((a-o)*v-(f-e)*m)/i,d=((a-o)*r-(f-e)*s)/i;if(d>=-1e-4&&d<=1+1e-4)return c}return 8}function Sf(t,o,e){const s=nh(),r=A1.every(([n,a])=>Number.isFinite(n)&&Number.isFinite(a))?A1:Yn.centreRowPalms.items.map(n=>n.at);{const n=o(s),a=o(t.base.junctionStone),f=o(t.base.ironBlack),l=o(t.concrete),p=o(t.base.lawn),m=b=>b<=134.58?-.95:b<=135.8?mt(-.95,-2.18,Bn(134.58,135.8,b)):b<=140.1?-2.18:mt(-2.18,-2.02,Bn(140.1,140.5,b)),v=b=>b<=134?.95:b<=135.8?mt(.95,2.02,Bn(134,135.8,b)):b<=140.1?2.02:mt(2.02,1.9,Bn(140.1,140.5,b)),i=b=>mt(0,.006,Bn(123,124.2,b)),c=(b,y,z=0)=>{const[S,w]=ve(b,y);return[S,gt(S,w)+z,w]},d=[],u=(b,y,z)=>{const S=Math.max(1,Math.ceil((y-b)/z));for(let w=0;w<S;w++)d.push(mt(b,y,w/S))};u(123,134,.5),u(134,134.58,.3),u(134.58,135.8,.3),u(135.8,140.1,.45),u(140.1,140.5,.25),d.push(140.5);for(let b=0;b+1<d.length;b++){const y=d[b],z=d[b+1],S=m(y),w=v(y),M=m(z),k=v(z),I=i(y),A=i(z),q=[S,S*.5,0,w*.5,w],_=[M,M*.5,0,k*.5,k];for(let D=0;D<4;D++)fs(n,c(y,q[D],I),c(y,q[D+1],I),c(z,_[D+1],A),c(z,_[D],A));const G=c(y,S,I),T=c(z,M,A),E=c(y,w,I),R=c(z,k,A);n.quad([T[0],T[1]-.45,T[2]],[G[0],G[1]-.45,G[2]],G,T),n.quad([E[0],E[1]-.45,E[2]],[R[0],R[1]-.45,R[2]],R,E)}{const y=i(140.5),z=c(140.5,m(140.5),y),S=c(140.5,v(140.5),y);n.quad([S[0],S[1]-.45,S[2]],[z[0],z[1]-.45,z[2]],z,S)}const h=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const b of h)for(let y=0;y<b.segs;y++){const z=mt(b.o0,b.o1,y/b.segs),S=mt(b.o0,b.o1,(y+1)/b.segs);Fe(a,[c(b.s0,z,.011),c(b.s0,S,.011),c(b.s1,S,.011),c(b.s1,z,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const b of g){const y=b.ls*.5,z=b.lo*.5;Fe(f,[c(b.s-y,b.o-z,.012),c(b.s-y,b.o+z,.012),c(b.s+y,b.o+z,.012),c(b.s+y,b.o-z,.012)],.03);const S=y-.035,w=z-.035,M=b.kind==="concrete"?l:f,k=b.kind==="concrete"?.015:.014;Fe(M,[c(b.s-S,b.o-w,k),c(b.s-S,b.o+w,k),c(b.s+S,b.o+w,k),c(b.s+S,b.o-w,k)],.025)}const x=(b,y,z,S,w,M)=>{for(let k=0;k<w;k++){const I=mt(b,y,k/w),A=mt(b,y,(k+1)/w);for(let q=0;q<M;q++){const _=mt(z,S,q/M),G=mt(z,S,(q+1)/M);fs(p,c(I,_,.004),c(I,G,.004),c(A,G,.004),c(A,_,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const n=o(s),a=o(t.base.painted),f=o(t.base.junctionStone),l=o(t.base.lawn),p=o(t.plaster);T2(n,Gs,.95,.95,1,2,(x,b)=>gt(x,b)+.003,.45,p);for(const x of f5.flights){if(x.id==="picasso-path-cervantes-steps")continue;const b=x.foot,y=x.toward,z=Z0(b,[y[0]-b[0],y[1]-b[1]]),S=0,w=x.risers,[M,k]=rt(z,S,0),[I,A]=rt(z,x.end,0),q=gt(M,k),_=gt(I,A),G=Math.max(.05,_-q),T=Math.min(q,_)-.25,E=-.95,R=x.across[1],D=(V,B,$)=>{const[O,Z]=rt(z,V,B);return[O,$,Z]};if(w[0]>S+.02){const V=q+.006;Fe(n,[D(S,E,V),D(S,R,V),D(w[0],R,V),D(w[0],E,V)],.032,V-.032),Fe(a,[D(S,E,V-.032),D(S,R,V-.032),D(w[0],R,V-.032),D(w[0],E,V-.032)],.1,T)}w.forEach((V,B)=>{const $=B+1<w.length?w[B+1]:x.end,[O,Z]=rt(z,$,(E+R)*.5),dt=q+G*(B+1)/w.length+.008,st=B+1===w.length?_+.008:Math.max(dt,gt(O,Z)+.008),kt=st-.032;Fe(a,[D(V,E,kt),D(V,R,kt),D($,R,kt),D($,E,kt)],.1,T);const Ct=Math.min(V+.085,$);Fe(f,[D(V,E,st),D(V,R,st),D(Ct,R,st),D(Ct,E,st)],.032,kt),$>Ct+.005&&Fe(n,[D(Ct,E,st),D(Ct,R,st),D($,R,st),D($,E,st)],.032,kt)});const j=R,W=.95,L=8,N=Math.max(.1,x.end-S),U=V=>{const B=ao((V-S)/N,0,1),[$,O]=rt(z,V,(j+W)*.5),Z=mt(q,_,B);return B<=.001||B>=.999?Z+.006:Math.max(Z,gt($,O))+.008};for(let V=0;V<L;V++){const B=mt(S,x.end,V/L),$=mt(S,x.end,(V+1)/L),O=U(B),Z=U($);Fe(n,[D(B,j,O),D(B,W,O),D($,W,Z),D($,j,Z)],.038),Fe(a,[D(B,j,O-.038),D(B,W,O-.038),D($,W,Z-.038),D($,j,Z-.038)],.1,T)}}const{offset:m,thickness:v,coping:i,below:c}=p1.wall,d=p1.lawnBelowPath;for(const[x,b]of p1.spans){const y=Math.max(2,Math.ceil((b-x)/1)),z=Array.from({length:y+1},(S,w)=>{const M=mt(x,b,w/y),k=zf(M),I=os(M,k),A=os(M,m),q=os(M,m+v),_=os(M,Math.max(m+v+.3,k-.95)),G=gt(I[0],I[1])-d,T=gt(A[0],A[1]),E=Math.min(T,G)-c,R=Math.max(G,T+.08)+i;return{outer:A,inner:q,edge:_,lawnY:G,footY:E,wallTopY:R}});ha(p,z.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<z.length;S++){const w=z[S],M=z[S+1],k=[(w.inner[0]+w.edge[0])*.5,(w.inner[1]+w.edge[1])*.5],I=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];fs(l,[w.inner[0],w.lawnY,w.inner[1]],[k[0],w.lawnY,k[1]],[I[0],M.lawnY,I[1]],[M.inner[0],M.lawnY,M.inner[1]]),fs(l,[k[0],w.lawnY,k[1]],[w.edge[0],w.lawnY,w.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[I[0],M.lawnY,I[1]])}for(const S of[z[0],z[z.length-1]]){const w=q1([S.inner,S.edge],1,!1).map(k=>k.p),M=ec(w,!1);ha(p,w.map((k,I)=>{const A=M[I].nx*.09,q=M[I].nz*.09,_=Math.min(gt(k[0],k[1]),S.lawnY)-c;return{left:[k[0]-A,k[1]-q],right:[k[0]+A,k[1]+q],base:_,top:Math.max(S.lawnY+i,_+.08)}}))}}const u=So("picasso-west-lawn-strip");go(l,u,1.5,(x,b)=>gt(x,b)+.04),ln(p,u,.12,.06,.45,gt,!0,1);const h=So("picasso-west-brick-path"),g=o(t.base.terracotta);go(g,h,1.5,(x,b)=>gt(x,b)+.012),zn(g,h,1.5,(x,b)=>gt(x,b)+.012,.45);{const x=[h[1],h[2],h[3]],b=o(t.concrete),y=o(t.base.pot);ln(b,x,.18,.018,.22,gt,!1,.8);const z=.09,S=.11,w=.094;for(let M=0;M+1<x.length;M++){const k=x[M],I=x[M+1],A=Math.hypot(I[0]-k[0],I[1]-k[1]);if(A<.05)continue;const q=Z0(k,[I[0]-k[0],I[1]-k[1]]),_=Math.max(1,Math.floor(A/S));for(let G=0;G<_;G++){const T=(G+.5)*(A/_)-w*.5,E=T+w,R=(D,j)=>{const[W,L]=rt(q,D,j);return[W,gt(W,L)+.03,L]};Fe(y,[R(T,-z),R(T,z),R(E,z),R(E,-z)],.06)}}}}{const n=o(t.asphalt),a=o(t.asphaltStripe),f=o(t.disabledBlue),l=o(t.concrete),p=o(t.plaster),m=o(t.base.soil),v=o(t.base.lawn),i=o(t.base.terracotta);go(n,La,2,(A,q)=>gt(A,q)),zn(n,La,2,(A,q)=>gt(A,q),.45),go(n,Fa,2,(A,q)=>gt(A,q)-.002),zn(n,Fa,2,(A,q)=>gt(A,q)-.002,.45);const c=(A,q)=>gt(A,q)+.016,d=.11;for(const[A,q]of[[2,74],[79,97.5]]){wo(a,Rs,A,q,2.95-d*.5,2.95+d*.5,1.2,.2,c);const _=Math.round((q-A)/2.5);for(let G=0;G<=_;G++){const T=G===_?q:A+G*2.5;wo(a,Rs,T-d*.5,T+d*.5,2.95-4.8,2.95,.2,1.2,c)}}const[u,h]=Co.centreRow.points,g=Math.hypot(h[0]-u[0],h[1]-u[1]),x=Z0(u,[h[0]-u[0],h[1]-u[1]]),b=r.map(([A,q])=>S0(x,A,q)[0]),y=(A,q)=>b.some(_=>Math.abs(A-_)<q),z=Math.ceil(g/1);for(let A=0;A<z;A++){const q=mt(0,g,A/z),_=mt(0,g,(A+1)/z);y((q+_)*.5,.65)||wo(a,x,q,_,-.06,.06,1,.2,c)}const S=Math.floor(g/2.5);for(let A=0;A<=S;A++){const q=Math.min(g,A*2.5);y(q,.85)||(wo(a,x,q-d*.5,q+d*.5,-4.8,0,.2,1.2,c),wo(a,x,q-d*.5,q+d*.5,0,4.8,.2,1.2,c))}const[w,M]=Co.southRow.points,k=Z0(w,[M[0]-w[0],M[1]-w[1]]),I=[0,3.2,6.4,8.9,11.4,14];wo(a,k,0,14,2.2-d*.5,2.2+d*.5,1,.2,c);for(const A of I)wo(a,k,A-d*.5,A+d*.5,-2.5,2.2,.2,1.2,c);for(const[A,q]of[[0,3.2],[3.2,6.4]]){const _=(A+q)*.5,G=-.25,T=.68;wo(f,k,_-T,_+T,G-T,G+T,T,T,c);const E=(W,L)=>gt(W,L)+.02,R=.09;wo(a,k,_-T-R,_+T+R,G-T-R,G-T,T,.1,E),wo(a,k,_-T-R,_+T+R,G+T,G+T+R,T,.1,E),wo(a,k,_-T-R,_-T,G-T,G+T,.1,T,E),wo(a,k,_+T,_+T+R,G-T,G+T,.1,T,E);const D=(W,L)=>{const[N,U]=rt(k,_-W,G+L);return[N,E(N,U),U]},j=(W,L,N,U)=>{fs(a,D(W,N),D(L,N),D(L,U),D(W,U))};{const V=D(-.1,.34);for(let B=0;B<8;B++){const $=B/8*Math.PI*2,O=(B+1)/8*Math.PI*2,Z=D(-.1+Math.cos($)*.075,.34+Math.sin($)*.075),dt=D(-.1+Math.cos(O)*.075,.34+Math.sin(O)*.075);di(a,V,Z,dt,[V[0],V[2]],[Z[0],Z[2]],[dt[0],dt[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),fs(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const V=115*Math.PI/180,B=348*Math.PI/180,$=12;for(let O=0;O<$;O++){const Z=mt(V,B,O/$),dt=mt(V,B,(O+1)/$),st=Math.cos(Z),kt=Math.sin(Z),Ct=Math.cos(dt),Ft=Math.sin(dt);fs(a,D(-.1+st*.14,-.17+kt*.14),D(-.1+st*.22,-.17+kt*.22),D(-.1+Ct*.22,-.17+Ft*.22),D(-.1+Ct*.14,-.17+Ft*.14))}}}{const T=N=>-.32*Math.sin(ao((N-1.5)/7,0,1)*Math.PI),E=N=>{const[U,V]=rt(k,N,1.95),B=gt(U,V)+.008,$=2.38+T(N),O=Math.max($+.92,3.28),[Z,dt]=rt(k,N,$),[st,kt]=rt(k,N,O),Ct=Math.max(gt(Z,dt)+.28,gt(st,kt)+.16);return{yFoot:B,yTop:Ct}},R=E(2.452),D=E(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,W=(N,U,V,B)=>{const[$,O]=rt(k,N,U);return[$,mt(B.yFoot,B.yTop,V),O]},L=4;for(let N=0;N<L;N++){const U=N/L,V=(N+1)/L,B=mt(1.95,3.25,U),$=mt(1.95,3.25,V);Fe(l,[W(2.452,B,U,R),W(2.452,$,V,R),W(3.948,$,V,D),W(3.948,B,U,D)],.14,j)}}{const[A,q]=so.binYard.front,_=Z0(A,[q[0]-A[0],q[1]-A[1]]);wo(a,_,5.2,7.3,-2.35,-2.25,1,.1,c),wo(a,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const q=gl,G=q-.24,[T,E]=Ir,R=Array.from({length:36},(L,N)=>{const U=N/36*Math.PI*2,V=Math.cos(U),B=Math.sin(U),$=[T+V*q,E+B*q],O=[T+V*G,E+B*G],Z=gt($[0],$[1]),dt=gt(O[0],O[1]);return{left:$,right:O,base:Math.min(Z,dt)-.12,top:Math.max(Z,dt)+.18}});sh(p,R);const D=3,j=(L,N)=>{const U=N/36*Math.PI*2,V=T+Math.cos(U)*L,B=E+Math.sin(U)*L;return[V,gt(V,B)+.14,B]},W=[T,gt(T,E)+.14,E];for(let L=0;L<36;L++){const N=(L+1)%36,U=(G+.02)/D,V=j(U,L),B=j(U,N);di(m,W,B,V,[T,E],[B[0],B[2]],[V[0],V[2]]);for(let $=1;$<D;$++){const O=(G+.02)*$/D,Z=(G+.02)*($+1)/D;fs(m,j(O,L),j(Z,L),j(Z,N),j(O,N))}}}for(const[A,q]of r){const _={ox:A,oz:q,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},G=.44,T=[rt(_,-G,-G),rt(_,G,-G),rt(_,G,G),rt(_,-G,G)];ln(p,T,.12,.16,.1,gt,!0,.5);const E=.4,R=gt(A,q)+.13,D=(j,W)=>{const[L,N]=rt(_,j,W);return[L,R,N]};Fe(m,[D(-E,-E),D(-E,E),D(E,E),D(E,-E)],.14)}{const A=So("picasso-gatehouse-island"),q=So("picasso-gatehouse-lawn");go(i,A,1.5,(G,T)=>gt(G,T)+.15),ln(p,A,.18,.165,.12,gt,!0,.8),go(v,q,1.2,(G,T)=>gt(G,T)+.195),ln(p,q,.14,.215,.08,gt,!0,.8);const _=So("picasso-entry-planter");go(m,_,1,(G,T)=>gt(G,T)+.22),ln(p,_,.18,.25,.12,gt,!0,.7)}}{const n=o(t.azulejo),a=o(t.base.terracotta),f=o(t.plaster),l=o(t.base.soil),p=o(t.gravel),m=o(t.base.coping),v=o(t.base.poolTile),[i,c]=Co.southRow.points,d=Z0(i,[c[0]-i[0],c[1]-i[1]]),u=[-d.cx,0,-d.cz],h=-1.2,g=2.45,x=3.95,b=13.4,y=T=>{const E=ao((T-1.5)/7,0,1);return-.32*Math.sin(E*Math.PI)},z=T=>{const E=2.38+y(T),R=E+.44,D=Math.max(R+.48,3.28),[j,W]=rt(d,T,E),[L,N]=rt(d,T,R),[U,V]=rt(d,T,D),B=gt(j,W),$=Math.max(B+.28,gt(U,V)+.16),O=(B+$)*.5;return{c1:E,c2:R,c3:D,x1:j,z1:W,x2:L,z2:N,x3:U,z3:V,y0:B,y1:O,y2:$}},S=[[h,g,8],[x,b,20]];for(const[T,E,R]of S){for(let D=0;D<R;D++){const j=mt(T,E,D/R),W=mt(T,E,(D+1)/R),L=z(j),N=z(W);ta(n,[L.x1,L.y0-.02,L.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[L.x1,L.y1-.025,L.z1],[j,0],[W,0],[W,.154],[j,.154],u);const[U,V]=rt(d,j,L.c1-.02),[B,$]=rt(d,W,N.c1-.02);Fe(a,[[U,L.y1,V],[L.x2,L.y1,L.z2],[N.x2,N.y1,N.z2],[B,N.y1,$]],.032),ta(n,[L.x2,L.y1,L.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[L.x2,L.y2-.025,L.z2],[j,0],[W,0],[W,.154],[j,.154],u);const[O,Z]=rt(d,j,L.c2-.02),[dt,st]=rt(d,W,N.c2-.02);Fe(a,[[O,L.y2,Z],[L.x3,L.y2,L.z3],[N.x3,N.y2,N.z3],[dt,N.y2,st]],.035)}for(const[D,j]of[[T,T+.06],[E-.06,E]]){const W=z(D),L=z(j),N=Math.min(W.y0,L.y0)-.14,U=(V,B,$)=>{const[O,Z]=rt(d,V,B);return[O,$,Z]};Fe(f,[U(D,W.c1+.004,W.y1-.025),U(D,W.c2+.004,W.y1-.025),U(j,L.c2+.004,L.y1-.025),U(j,L.c1+.004,L.y1-.025)],.12,N),Fe(f,[U(D,W.c2+.004,W.y2-.025),U(D,W.c3,W.y2-.025),U(j,L.c3,L.y2-.025),U(j,L.c2+.004,L.y2-.025)],.14,N)}}const w=No.parterre.corners,M=So("picasso-formal-garden-courtyard"),[k]=S0(d,jn[0][0],jn[0][1]),[I]=S0(d,jn[1][0],jn[1][1]),A=[rt(d,k,3.25),rt(d,I,3.25),M[1],M[0],M[10],M[9],jn[3],jn[4]],q=(T,E)=>{const[R,D]=S0(d,T,E),j=gt(T,E);if(R>=h-.5&&R<=b+.5&&D<5.65){const W=z(ao(R,h,b)),L=Math.max(.02,W.y2-gt(W.x3,W.z3));return j+mt(L,.02,Bn(3.25,5.65,D))}return j+.02};go(a,A,1.8,q),zn(a,A,1.8,q,.45),go(a,M,1.8,(T,E)=>gt(T,E)+.02,[w]),zn(a,M,1.8,(T,E)=>gt(T,E)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];ln(f,_,.2,.24,.12,gt,!0,.7),go(l,Ec(_,.08),1,(T,E)=>gt(T,E)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];ln(f,G,.2,.24,.12,gt,!0,.7),go(l,Ec(G,.08),1,(T,E)=>gt(T,E)+.18),ln(f,w,No.parterre.kerb.width,No.parterre.kerb.height,.14,gt,!0,.9),go(p,Ec(w,No.parterre.kerb.width*.45),1.5,(T,E)=>gt(T,E)+.04);{const{centre:T,outerRadius:E,rimHeight:R,tierHeight:D}=No.parterre.fountain,[j,W]=T,L=gt(j,W)+.04,N=E-.2,U=[[E+.04,-.1],[E,R-.06],[E+.05,R-.05],[E+.05,R],[N-.02,R],[N-.02,R-.06],[N,R-.06],[N,.08]];q2(m,j,L,W,U,32),E2(v,j,L+R-.08,W,N-.01,32),q2(m,j,L,W,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),E2(v,j,L+.92,W,.56,24)}}{const n=o(t.asphalt),a=o(t.concrete),f=o(t.laneConcrete),l=o(t.base.junctionStone),p=o(t.base.ironBlack),m=o(t.castIronGrate),v=o(t.base.terracotta),i=[Sr[0],...zr];T2(n,i,3.2,3.2,1.5,4,gt,.45),wo(n,Ho,0,24,-12,-3,2,2.25,(b,y)=>gt(b,y)-.005,(b,y,z,S)=>[z,S]);const c=So("picasso-hotel-apron");go(n,c,2,(b,y)=>gt(b,y)-.004),zn(n,c,2,(b,y)=>gt(b,y)-.004,.45);const d=So("picasso-beach-road-forecourt");go(n,d,2,(b,y)=>gt(b,y)-.004),zn(n,d,2,(b,y)=>gt(b,y)-.004,.45);{const b=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],y=(z,S)=>{const[w]=P1(z,S),[M,k]=He(ao(w,24,68),7.2);return Math.min(gt(z,S),gt(M,k)+.08)-.007};go(n,b,1.5,y),zn(n,b,1.5,y,.55)}const u=So("picasso-service-pavement");go(a,u,1.2,(b,y)=>gt(b,y)+.12),zn(a,u,1.2,(b,y)=>gt(b,y)+.12,.48);const h=[u[0],u[14],u[13],u[12]];ln(l,h,.14,.125,.45,gt,!1,.8);{const b=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],y=[];for(let w=0;w+1<b.length;w++){const[M,k,I,A]=b[w],[q,_,G,T]=b[w+1],E=Math.max(2,Math.ceil((q-M)/1.4));for(let R=0;R<E;R++){const D=R/E,j=(R+1)/E,W=mt(M,q,D),L=mt(M,q,j),N=mt(k,_,D),U=mt(k,_,j),V=mt(I,G,D),B=mt(I,G,j),$=gt(...He(W,N))+mt(A,T,D),O=gt(...He(L,U))+mt(A,T,j),[Z,dt]=He(W,N),[st,kt]=He(L,U),[Ct,Ft]=He(W,V),[m0,bt]=He(L,B);w===0&&R===0&&y.push([Z,dt]),y.push([st,kt]),Fe(a,[[Ct,$,Ft],[Z,$,dt],[st,O,kt],[m0,O,bt]],.52)}}ln(l,y,.14,.09,.48,gt,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let w=0;w+1<z.length;w++){const M=z[w],k=z[w+1],I=Math.hypot(k[0]-M[0],k[1]-M[1]);if(I<.05)continue;const A=Z0(M,[k[0]-M[0],k[1]-M[1]]),q=Math.max(2,Math.ceil(I/1.4));for(let _=0;_<q;_++){const G=mt(0,I,_/q),T=mt(0,I,(_+1)/q),[E,R]=rt(A,G,-.78),[D,j]=rt(A,T,-.78),[W,L]=rt(A,G,.3),[N,U]=rt(A,T,.3),V=gt(E,R)+.06,B=gt(D,j)+.06;_===0&&S.push([E,R]),S.push([D,j]),Fe(a,[[W,V,L],[E,V,R],[D,B,j],[N,B,U]],.52)}}ln(l,S,.14,.07,.48,gt,!1,.8)}{const b=so.binStoreDetails.street.ramp,y=.13,z=y+b.width,S=4,w=(M,k,I)=>{const[A,q]=He(M,k);return[A,gt(A,q)+I,q]};for(let M=0;M<S;M++){const k=mt(b.to,b.from,M/S),I=mt(b.to,b.from,(M+1)/S),A=mt(.01,b.rise,M/S),q=mt(.01,b.rise,(M+1)/S);Fe(a,[w(k,z,A),w(k,y,A),w(I,y,q),w(I,z,q)],.14)}Fe(a,[w(0,z,b.rise),w(0,y,b.rise),w(1.55,y,b.rise),w(1.55,z,b.rise)],.14)}const g=So("picasso-beach-lane-concrete");go(a,g,1.6,(b,y)=>gt(b,y)-.008),zn(a,g,1.6,(b,y)=>gt(b,y)-.008,.45),wo(f,Ta,0,Ga,-1.7,1.7,1,.85,(b,y)=>gt(b,y)+.004,(b,y)=>[b,-y]);{const b=Ga-.55,y=Math.ceil(b/1),z=(S,w,M)=>{const[k,I]=In(S,w);return[k,gt(k,I)+M,I]};for(let S=0;S<y;S++){const w=mt(0,b,S/y),M=mt(0,b,(S+1)/y);Fe(a,[z(w,-1.65,.12),z(w,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}ln(l,[In(0,-1.65),In(b,-1.65)],.14,.125,.45,gt,!1,1)}const x=(b,y,z,S)=>{const w=z*.5,M=S*.5,k=y-w,I=y+w,A=b-M,q=b+M,_=(B,$)=>gt(...In(B,$)),[G,T,E,R]=[_(A,k),_(A,I),_(q,k),_(q,I)],D=(B,$,O)=>{const[Z,dt]=In(B,$),st=($-k)/(I-k);return[Z,mt(mt(G,T,st),mt(E,R,st),(B-A)/(q-A))+O,dt]},j=.035,W=Math.max(4,Math.round(z/.5));Fe(p,[D(A,I,.008),D(A,k,.008),D(q,k,.008),D(q,I,.008)],.045),Fe(p,[D(A,I,.015),D(A,k,.015),D(A+j,k,.015),D(A+j,I,.015)],.04),Fe(p,[D(q-j,I,.015),D(q-j,k,.015),D(q,k,.015),D(q,I,.015)],.04),Fe(p,[D(A,k+j,.015),D(A,k,.015),D(q,k,.015),D(q,k+j,.015)],.04),Fe(p,[D(A,I,.015),D(A,I-j,.015),D(q,I-j,.015),D(q,I,.015)],.04);const L=k+j,N=I-j,U=A+j,V=q-j;for(let B=0;B<W;B++){const $=mt(L,N,B/W),O=mt(L,N,(B+1)/W),Z=B/W*z,dt=(B+1)/W*z;Rr(m,D(U,$,.016),D(U,O,.016),D(V,O,.016),D(V,$,.016),[Z,0],[dt,0],[dt,.5],[Z,.5])}};x(16,0,3.3,.38);{const[b,y]=rs.mouth.grate.centre,[z,S]=S0(Ta,b,y);x(z,-S,rs.mouth.grate.length,rs.mouth.grate.width)}wo(v,Ta,34.95,Ga,-5.5,6.5,.55,.85,(b,y)=>gt(b,y)-.02,(b,y,z,S)=>[z,S]),wo(v,Ta,Ga,40,-5.5,6.5,.85,.85,(b,y)=>gt(b,y)+.003,(b,y,z,S)=>[z,S]),zn(v,[In(34.95,5.5),In(34.95,-6.5),In(40,-6.5),In(40,5.5)],1.5,(b,y)=>gt(b,y)-.02,.45)}{const n=o(e),a=[Sr[0],...zr],f=[ve(123,0),ve(140.5,0)],l=So("picasso-service-pavement"),p=[La,Fa,jn,So("picasso-formal-garden-courtyard"),l,So("picasso-hotel-apron"),So("picasso-beach-road-forecourt"),So("picasso-beach-lane-concrete"),So("picasso-west-lawn-strip"),So("picasso-west-brick-path")],m=(y,z)=>{let S=Math.min(Math.max(0,nn(y,z,a)-3.2),Math.max(0,nn(y,z,Gs)-1),Math.max(0,nn(y,z,I1)-3),Math.max(0,nn(y,z,f)-2.2));if(S>0){for(const E of p)if(S=Math.min(S,kf(y,z,E)),S===0)break}const w=Bn(-112,-118,y)*Bn(-32,-38,z),M=mt(.1,.12,w);let k=S<=4?.35:mt(.35,M,Bn(4,8,S)),I=gt(y,z);const[A,q]=P1(y,z),_=y>=-15&&y<=12&&z>=45&&z<=78,G=A>=20&&A<=78&&q>=-4&&q<=8;if((_||G)&&(k=Math.max(k,.45),G||q<=9.5)){const[E,R]=He(ao(A,20,74),7.5);I=Math.min(I,gt(E,R))}let T=I-k;return z>=100&&y>=10?T=Math.min(T,-2.65):z>=102.5&&y>=-60&&(T=Math.min(T,-2.05)),T},v=ve(123,-6),i=ve(123,3),c=Math.max(-75,ve(123,0)[0]+18),d=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Io.z0],[Io.x1,Io.z0],[Io.x1,Io.z1],[-84,Io.z1],[-84,34],i];go(n,d,2,m,[l]);const u=(y,z,S)=>{const w=q1(y,z,!1),M=(k,I,A,q,_,G,T,E,R)=>{const D=Math.max(_,T),j=Math.max(G,E),W=Math.min(_,T)-.04,L=Math.min(G,E)-.04,U=_+G>=T+E?R:[-R[0],0,-R[2]];ta(n,[k[0],W,k[1]],[I[0],L,I[1]],[I[0],j,I[1]],[k[0],D,k[1]],[A,W],[q,L],[q,j],[A,D],U)};for(let k=0;k+1<w.length;k++){const I=w[k].p,A=w[k+1].p,q=w[k].s,_=w[k+1].s,G=A[0]-I[0],T=A[1]-I[1],E=Math.hypot(G,T);if(E<1e-5)continue;const R=[-T/E,0,G/E],D=m(I[0],I[1]),j=m(A[0],A[1]),W=S(I[0],I[1]),L=S(A[0],A[1]),N=D-W,U=j-L;if(N*U<-1e-6){const V=-N/(U-N),B=[mt(I[0],A[0],V),mt(I[1],A[1],V)],$=mt(q,_,V),O=mt(D,j,V);M(I,B,q,$,D,O,W,O,R),M(B,A,$,_,O,j,O,L,R)}else M(I,A,q,_,D,j,W,L,R)}};u([[-145,-35],[-118,-35],v],1,()=>0),u([i,[-84,34],[-84,Io.z1],[c,Io.z1]],1,()=>0);const h=-.27-.014,g=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=g.map(y=>ve(123,y)),b=y=>y<=-5?mt(0,h,ao(y+6,0,1)):y>=2?mt(h,0,ao(y-2,0,1)):h;for(let y=0;y+1<g.length;y++){const z=g[y],S=g[y+1],w=x[y],M=x[y+1],k=M[0]-w[0],I=M[1]-w[1],A=Math.hypot(k,I);if(A<1e-5)continue;const q=[-I/A,0,k/A],_=m(w[0],w[1]),G=m(M[0],M[1]),T=b(z),E=b(S),R=_-T,D=G-E,j=(W,L,N,U,V,B,$,O)=>{const Z=Math.max(V,$),dt=Math.max(B,O),st=Math.min(V,$)-.04,kt=Math.min(B,O)-.04,Ct=V+B>=$+O?q:[-q[0],0,-q[2]];ta(n,[W[0],st,W[1]],[L[0],kt,L[1]],[L[0],dt,L[1]],[W[0],Z,W[1]],[N,st],[U,kt],[U,dt],[N,Z],Ct)};if(R*D<-1e-6){const W=-R/(D-R),L=[mt(w[0],M[0],W),mt(w[1],M[1],W)],N=mt(z,S,W),U=mt(_,G,W);j(w,L,z,N,_,U,T,U),j(L,M,N,S,U,G,U,E)}else j(w,M,z,S,_,G,T,E)}}{const n=o(t.sea),a=-120,f=220,l=106,p=330,m=-2.6,v=1.2,i=12,c=8;for(let d=0;d<i;d++){const u=mt(a,f,d/i),h=mt(a,f,(d+1)/i);for(let g=0;g<c;g++){const x=mt(l,p,g/c),b=mt(l,p,(g+1)/c),y=mt(m,v,g/c),z=mt(m,v,(g+1)/c);Rr(n,[u,y,x],[h,y,x],[h,z,b],[u,z,b],[u,x],[h,x],[h,b],[u,b])}}}}const eo=`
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
`;function Pf(t){if(typeof document>"u")return E0({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const s=o.getContext("2d");if(s)if(t==="picasso"||t==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(a,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let f=64;f<o.width;f+=64)s.beginPath(),s.moveTo(f,8),s.lineTo(f,o.height-8),s.stroke()}else t==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):t==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):t==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):t==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):t==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):t==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):t==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const r=new D1(o);r.anisotropy=4,r.needsUpdate=!0;const n=E0({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:eo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return n.name=`x3-sign-${t}`,n}function If(t){const o=new Map,e=I=>{let A=o.get(I);return A||(A=Pf(I),o.set(I,A)),A},s=E0({key:"x3-asphalt",surface:eo+`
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
}`}),r=E0({key:"x3-stripe",surface:eo+`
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
}`}),n=E0({key:"x3-blue-paint",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=E0({key:"x3-concrete",surface:eo+`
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
}`}),f=E0({key:"x3-lane-concrete",surface:eo+`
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
}`}),l=E0({key:"x3-azulejo",surface:eo+`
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
}`}),p=E0({key:"x3-gravel",surface:eo+`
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
}`}),m=E0({key:"x3-bin-dado",surface:eo+`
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
}`}),v=E0({key:"x3-plaster",surface:eo+`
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
}`}),i=E0({key:"x3-sandstone",surface:eo+`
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
}`}),c=E0({key:"x3-red-stripe",surface:eo+`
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
}`}),d=E0({key:"x3-blue-bollard",surface:eo+`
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
}`}),u=E0({key:"x3-car-paint",surface:eo+`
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
}`}),h=E0({key:"x3-car-glass",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),g=E0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=E0({key:"x3-yellow-bin",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),b=E0({key:"x3-green-igloo",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),y=E0({key:"x3-grey-bin",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=E0({key:"x3-maroon-metal",surface:eo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=E0({key:"x3-foliage",params:{side:xo},translucency:!0,surface:eo+`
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
}`}),w=E0({key:"x3-sea",surface:`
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
}`}),M=E0({key:"x3-breeze-block",surface:eo+`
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
}`}),k=E0({key:"x3-cast-grate",surface:eo+`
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
}`});return{base:t,asphalt:s,asphaltStripe:r,disabledBlue:n,concrete:a,laneConcrete:f,azulejo:l,gravel:p,binDado:m,plaster:v,sandstone:i,redStripe:c,blueBollard:d,carPaint:u,carGlass:h,tyre:g,yellowBin:x,greenIgloo:b,greyBin:y,maroonMetal:z,leaf:S,sea:w,breezeBlock:M,castIronGrate:k,sign:e}}const wt=(t,o,e)=>new tt(t,o,e);function Af(t,o,e){let s=e[0],r=1/0;for(let n=0;n+1<e.length;n++){const[a,f]=e[n],[l,p]=e[n+1],m=l-a,v=p-f,i=m*m+v*v,c=i>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-f)*v)/i)):0,d=a+m*c,u=f+v*c,h=(t-d)*(t-d)+(o-u)*(o-u);h<r&&(r=h,s=[d,u])}return s}function Dc(t,o){const[e,s]=Af(t,o,Gs);return gt(e,s)-.03}function We(t,o,e,s,r,n,a,f,l,p,m){const v=-r,i=s,c=(d,u,h)=>[o+s*d+v*h,u,e+r*d+i*h];t.quad(c(n,p,l),c(a,p,l),c(a,m,l),c(n,m,l)),t.quad(c(a,p,f),c(n,p,f),c(n,m,f),c(a,m,f)),t.quad(c(a,p,l),c(a,p,f),c(a,m,f),c(a,m,l)),t.quad(c(n,p,f),c(n,p,l),c(n,m,l),c(n,m,f)),t.quad(c(n,m,l),c(a,m,l),c(a,m,f),c(n,m,f)),t.quad(c(n,p,f),c(a,p,f),c(a,p,l),c(n,p,l))}function Bo(t,o,e){const[s,r,n,a]=o,[f,l,p,m]=e;t.quad(a,n,p,m),t.quad(r,s,f,l),t.quad(n,r,l,p),t.quad(s,a,m,f),t.quad(m,p,l,f),t.quad(s,r,n,a)}function oc(t,o,e,s,r,n,a,f){const l=new tt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new tt(Math.cos(e)*s,n-a,Math.sin(e)*s)),m=o.clone().lerp(p,.48);m.y+=a*.28,t.seed=f,t.quad(ze(o),ze(m.clone().add(l)),ze(p),ze(m.sub(l)))}function Ue(t,o,e,s,r,n,a,f){const l=e.clone().normalize(),p=Math.abs(l.y)>.92?wt(1,0,0):wt(0,1,0),m=l.clone().cross(p).normalize(),v=m.clone().cross(l).normalize(),i=Math.cos(n),c=Math.sin(n),d=m.clone().multiplyScalar(i).addScaledVector(v,c).multiplyScalar(r*.5),u=v.clone().multiplyScalar(i).addScaledVector(m,-c),h=o.clone().addScaledVector(l,s),g=o.clone().addScaledVector(l,s*.48).addScaledVector(u,a);t.seed=f,t.quad(ze(o),ze(g.clone().add(d)),ze(h),ze(g.clone().sub(d)))}function Wr(t,o,e,s,r,n,a,f,l,p,m){const v=s.clone().addScaledVector(r,n);Bt(t,s,v,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),d=s.clone().lerp(v,c),u=i*2.39996+e()*.55,h=a*P(e,.78,1.22),g=f*P(e,.8,1.2),x=h*P(e,.22,.65),b=h*P(e,.16,.44);oc(o,d,u,h,g,x,b,P(e,p,m))}}function Un(t,o,e,s,r,n,a,f=18,l){const p=l??gt(r,n),m=s()*Math.PI*2,v=P(s,.18,.52),i=11;let c=wt(r,p-.18,n);for(let h=1;h<=i;h++){const g=h/i,x=Math.sin(g*Math.PI*.78)*v,b=wt(r+Math.cos(m)*x,p-.18+(a+.18)*g,n+Math.sin(m)*x),y=mt(.29,.145,(h-1)/i)*(h===1?1.12:1),z=mt(.29,.145,g)*(1+.05*(h%2*2-1));Bt(t,c,b,y,z,7),c=b}const d=c.clone().add(wt(0,.34,0));Bt(t,c.clone().add(wt(0,-.18,0)),d,.21,.16,7);for(let h=0;h<6;h++){const g=h/6*Math.PI*2+s()*.3,x=c.clone().add(wt(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),b=c.clone().add(wt(Math.cos(g)*.44,-.68-s()*.28,Math.sin(g)*.44));Bt(t,x,b,.036,.012,4)}const u=c.clone().add(wt(0,.18,0));for(let h=0;h<f;h++){const g=h<5?0:h<12?1:2,x=h*2.39996+s()*.28,b=Math.cos(x),y=Math.sin(x),z=-y,S=b,w=(g===0?1.85:g===1?2.55:2.35)*P(s,.88,1.14),M=g===0?1.35:g===1?.72:.12,k=g===0?-.15:g===1?-.85:-1.55,I=5;let A=u.clone();for(let q=1;q<=I;q++){const _=q/I,G=Math.sin(_*Math.PI*.85)*M+_*_*k,T=u.clone().add(wt(b*w*_,G,y*w*_));Bt(o,A,T,mt(.028,.008,(q-1)/I),mt(.028,.005,_),4);const E=q===1?1:2;for(let R=0;R<E;R++){const D=(R+.5)/E,j=(q-1+D)/I;if(j<.16)continue;const W=A.clone().lerp(T,D),L=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),N=(.36+.44*L)*P(s,.88,1.12),U=.055+.03*L,V=P(s,.55,.88);for(const B of[-1,1]){const $=wt(z*B*.76+b*.48,.24-.55*j,S*B*.76+y*.48).normalize(),O=W.clone().addScaledVector($,N*.52);O.y+=.05;const Z=W.clone().addScaledVector($,N);Z.y-=N*.36;const dt=wt(b*U*.5,.02,y*U*.5);e.seed=V,e.quad(ze(W),ze(O.clone().add(dt)),ze(Z),ze(O.clone().sub(dt)))}}A=T}}}function wa(t,o,e,s,r,n,a,f=0){const l=gt(r,n)+f,p=1.05*a,m=wt(r,l-.16-f,n),v=wt(r+P(s,-.06,.06),l+p,n+P(s,-.06,.06));Bt(t,m,v,.19*a,.15*a,7);const i=13;for(let c=0;c<i;c++){const d=c*2.39996+s()*.25,u=c<4?.88:c<9?.52:.16,h=(.72+s()*.28)*a,g=Math.cos(d),x=Math.sin(d),b=v.clone().add(wt(g*h*Math.cos(u),Math.sin(u)*h,x*h*Math.cos(u)));Bt(o,v,b,.022*a,.014*a,4);const y=(.62+s()*.16)*a;for(let z=-3;z<=3;z++){const S=d+z*.26,w=y*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*a,k=(.28+Math.abs(z)*.05)*a;oc(e,b,S,w,.095*a,M,k,P(s,.42,.78))}}}function _f(t,o,e,s,r,n,a=.16){const f=gt(s,r),l=f+a,p=wt(s,l+.68,r);Bt(t,wt(s,f-.15,r),p,.19,.135,8);const m=wt(s,l+n,r);Bt(o,p.clone().add(wt(0,-.06,0)),m,.115,.062,6);for(let v=0;v<18;v++){const i=v*2.39996+P(e,-.18,.18),c=v/18,d=wt(s+Math.cos(i)*.05,l+.56+c*.55,r+Math.sin(i)*.05),u=.28+P(e,.14,.62),h=s+Math.cos(i)*u,g=r+Math.sin(i)*u,x=wt(h,d.y+P(e,.16,.34),g),b=l+n*P(e,.62,.98),y=wt(h+Math.cos(i)*.05,b,g+Math.sin(i)*.05);if(Bt(o,d,x,.088,.072,6),Bt(o,x,y,.074,.042,6),v%2===0){const z=x.clone().lerp(y,.38),S=z.x+Math.cos(i+.35)*.22,w=z.z+Math.sin(i+.35)*.22,M=wt(S,z.y+.16,w),k=wt(S,b-P(e,.12,.36),w);Bt(o,z,M,.058,.048,6),Bt(o,M,k,.05,.03,6)}}}function jc(t,o,e,s,r,n,a=0){const f=gt(s,r),l=wt(s,f+a+.42*n,r);Bt(t,wt(s,f-.14,r),l,.085*n,.065*n,6);for(let p=0;p<20;p++){const m=p/20,v=p*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(m-.5)))*n,c=(.58*m-.06)*n,d=.07*n,u=l.clone().add(wt(0,(m-.5)*.14*n,0));oc(o,u,v,i,.075*n,c,d,P(e,.32,.65))}}function Cr(t,o,e,s,r,n=20,a=1,f=1){const l=r.length;if(l<2)return;const p=[];for(let i=0;i<l;i++){const c=r[Math.max(0,i-1)],d=r[Math.min(l-1,i+1)],u=d[0]-c[0],h=d[1]-c[1],g=Math.hypot(u,h)||1;p.push([h/g,-u/g])}const m=n+1,v=t.vertexCount;for(let i=0;i<l;i++){const[c,d]=r[i],[u,h]=p[i],g=f>1e-6?Math.max(0,Math.min(1,d/f)):0;for(let x=0;x<=n;x++){const b=x/n*Math.PI*2,y=Math.cos(b),z=Math.sin(b),S=x/n*a;t.vertex([o+y*c,e+d,s+z*c],c<1e-5?[0,h>=0?1:-1,0]:[y*u,h,z*u],S,g)}}for(let i=0;i+1<l;i++)for(let c=0;c<n;c++){const d=v+i*m+c,u=v+i*m+c+1,h=v+(i+1)*m+c,g=v+(i+1)*m+c+1;t.tri(u,d,h),t.tri(u,h,g)}}function xa(t,o,e,s,r,n,a,f=10,l=6){const p=f+1,m=t.vertexCount;for(let v=0;v<=l;v++){const i=-Math.PI*.5+v/l*Math.PI,c=Math.cos(i),d=Math.sin(i);for(let u=0;u<=f;u++){const h=u/f*Math.PI*2,g=Math.cos(h),x=Math.sin(h),b=g*c,y=d,z=x*c;t.vertex([o+b*r,e+y*n,s+z*a],[b,y,z],u/f,v/l)}}for(let v=0;v<l;v++)for(let i=0;i<f;i++){const c=m+v*p+i,d=m+v*p+i+1,u=m+(v+1)*p+i,h=m+(v+1)*p+i+1;t.tri(d,c,u),t.tri(d,u,h)}}function Gf(t,o,e=2){let s=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(s.length<3);r++){const n=[];o||n.push(s[0]);const a=o?s.length:s.length-1;for(let f=0;f<a;f++){const l=s[f],p=s[(f+1)%s.length];n.push([l[0]*.75+p[0]*.25,l[1]*.75+p[1]*.25]),n.push([l[0]*.25+p[0]*.75,l[1]*.25+p[1]*.75])}o||n.push(s[s.length-1]),s=n}return s}function Ra(t,o,e,s,r,n,a,f=0,l=.12,p=.38,m=2,v){const i=m>0?Gf(s,a,m):[...s],c=i.length;if(c<(a?3:2))return;const u=r*.82*.5,h=n*.93,g=Math.min(.1,h*.2),x=Math.min(.075,u*.28),b=[];for(let w=0;w<c;w++){const M=i[a?(w-1+c)%c:Math.max(0,w-1)],k=i[w],I=i[a?(w+1)%c:Math.min(c-1,w+1)];let A=k[0]-M[0],q=k[1]-M[1];const _=Math.hypot(A,q);_>1e-6&&(A/=_,q/=_);let G=I[0]-k[0],T=I[1]-k[1];const E=Math.hypot(G,T);E>1e-6&&(G/=E,T/=E);let R=_>1e-6&&E>1e-6?A+G:E>1e-6?G:A,D=_>1e-6&&E>1e-6?q+T:E>1e-6?T:q;const j=Math.hypot(R,D)||1;R/=j,D/=j;const W=-D,L=R;let N=1;if(_>1e-6&&E>1e-6){const U=W*-q+L*A;N=U>.4?Math.min(1.35,1/U):1.35}b.push({rx:W,rz:L,scale:N})}const y=i.map(([w,M])=>gt(w,M)),z=(w,M,k)=>[i[w][0]+b[w].rx*M*b[w].scale,k,i[w][1]+b[w].rz*M*b[w].scale],S=a?c:c-1;for(let w=0;w<S;w++){const M=(w+1)%c,k=y[w]-.14,I=y[M]-.14,A=y[w]+f+h,q=y[M]+f+h,_=A-g,G=q-g;t.quad(z(w,u,k),z(M,u,I),z(M,u*.96,G),z(w,u*.96,_)),t.quad(z(w,u*.96,_),z(M,u*.96,G),z(M,u-x,q),z(w,u-x,A)),t.quad(z(M,-u,I),z(w,-u,k),z(w,-u*.96,_),z(M,-u*.96,G)),t.quad(z(M,-u*.96,G),z(w,-u*.96,_),z(w,-(u-x),A),z(M,-(u-x),q)),t.quad(z(w,-(u-x),A),z(w,u-x,A),z(M,u-x,q),z(M,-(u-x),q)),t.quad(z(w,u,k),z(w,-u,k),z(M,-u,I),z(M,u,I))}if(!a)for(const w of[0,c-1]){const M=w===0?u:-u,k=y[w]-.14,I=y[w]+f+h,A=I-g,q=Math.sign(M)*(u-x);t.quad(z(w,-M,k),z(w,M,k),z(w,M*.96,A),z(w,-M*.96,A)),t.quad(z(w,-M*.96,A),z(w,M*.96,A),z(w,q,I),z(w,-q,I))}for(let w=0;w<S;w++){const M=i[w],k=i[(w+1)%c],I=k[0]-M[0],A=k[1]-M[1],q=Math.hypot(I,A);if(q<.04)continue;const _=I/q,G=A/q,T=-G,E=_,R=(v==null?void 0:v.columns[w])??Math.max(1,Math.round(q/.19)),D=(v==null?void 0:v.leafScale)??1;for(let j=0;j<R;j++){const W=(j+.5+P(e,-.22,.22))/R,L=M[0]+I*W,N=M[1]+A*W,U=gt(L,N)+f,V=n>.9?4:3;for(const B of[-1,1])for(let $=0;$<V;$++){const O=($+.5+P(e,-.2,.2))/V,Z=U+n*(.08+.84*O),dt=B*u*($===V-1?.88:.98),st=wt(L+T*dt,Z,N+E*dt),kt=wt(T*B*P(e,.45,.95)+_*P(e,-.75,.75),P(e,-.22,.62),E*B*P(e,.45,.95)+G*P(e,-.75,.75));Ue(o,st,kt,P(e,.12,.19)*D,P(e,.08,.13)*D,P(e,-1.1,1.1),.02,P(e,l,p))}for(const B of[-.6,0,.6]){const $=B*u+P(e,-.04,.04),O=wt(L+T*$,U+n*P(e,.88,.97),N+E*$),Z=wt(T*P(e,-.65,.65)+_*P(e,-.75,.75),P(e,.28,.8),E*P(e,-.65,.65)+G*P(e,-.75,.75));Ue(o,O,Z,P(e,.13,.2)*D,P(e,.09,.14)*D,P(e,-1.2,1.2),.022,P(e,l,p))}}}}function Tf(t,o,e){const s=ul(),[r,n]=s.s,[a,f]=s.o,l=(a+f)/2,p=(a-f)/2,m=n-p,v=(a-f)*.8,i=s.height-.04;Ra(t,o,e,[ve(r+s.wall,l),ve((r+n)/2,l),ve(n-s.wall,l)],v,1.24,!1,i,.16,.44,0,{columns:[17,16],leafScale:.7}),Ra(t,o,e,[ve(m,l),ve(m,-3.1),ve(m,-4.85)],v,.94,!1,i,.1,.34,0,{columns:[9,9],leafScale:.7})}function ba(t,o,e,s,r,n,a=0){const f=gt(s,r)+a,l=wt(s,f-.14,r),p=16;for(let m=0;m<p;m++){const v=m<6?0:m<12?1:2,i=m*2.39996+P(e,-.22,.22),c=(v===0?.22:v===1?.52:.76)*n*P(e,.82,1.18),d=(v===0?1.42:v===1?1.12:.78)*n*P(e,.86,1.14),u=Math.cos(i),h=Math.sin(i),g=wt(s+u*c,f+d,r+h*c);Bt(t,l,g,.026*n,.015*n,5);const x=(v===0?.78:v===1?.88:.74)*n*P(e,.88,1.14),b=(.28+.08*(1-v*.2))*n*P(e,.88,1.14),y=wt(u*.82,v===0?.72:v===1?.42:.16,h*.82).normalize(),z=g.clone().addScaledVector(y,x*.54),S=wt(u*.94,v===0?.24:v===1?-.14:-.36,h*.94).normalize(),w=P(e,.44,.82);Ue(o,g,y,x*.62,b,P(e,-.35,.35),.045*n,w),Ue(o,z,S,x*.58,b*.86,P(e,-.45,.45),.035*n,w+.04)}}function er(t,o,e,s,r,n,a,f,l=0,p=.14,m=.38,v=gt){const i=f?r.length:r.length-1,c=n*.76,d=a*.9;for(let u=0;u<i;u++){const h=r[u],g=r[(u+1)%r.length],x=g[0]-h[0],b=g[1]-h[1],y=Math.hypot(x,b);if(y<.05)continue;const z=x/y,w=-(b/y),M=z,k=Math.max(1,Math.ceil(y/1.2));for(let q=0;q<k;q++){const _=q/k,G=(q+1)/k,T=h[0]+x*_,E=h[1]+b*_,R=h[0]+x*G,D=h[1]+b*G,j=v(T,E),W=v(R,D),L=c*.5,N=[[T-w*L,j-.12,E-M*L],[R-w*L,W-.12,D-M*L],[R+w*L,W-.12,D+M*L],[T+w*L,j-.12,E+M*L]],U=[[T-w*L*.94,j+l+d,E-M*L*.94],[R-w*L*.94,W+l+d,D-M*L*.94],[R+w*L*.94,W+l+d,D+M*L*.94],[T+w*L*.94,j+l+d,E+M*L*.94]];Bo(t,N,U)}const A=Math.max(1,Math.round(y/.42));for(let q=0;q<A;q++){const _=(q+.5)/A,G=h[0]+x*_+(s()-.5)*.06,T=h[1]+b*_+(s()-.5)*.06,E=v(G,T),R=E+l,D=wt(G,E-.12,T),j=wt(G,R+a*P(s,.78,.88),T);Bt(o,D,j,.018,.008,4),Wr(o,e,s,j.clone(),wt((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,p,m);for(const W of[-1,1]){const L=R+a*P(s,.36,.72),N=wt(G,L,T),U=wt(w*W,P(s,.08,.45),M*W).normalize();Wr(o,e,s,N,U,n*.44,.21,.11,4,p,m)}}}}function D2(t,o,e,s,r,n,a,f,l=36,p=0,m=.14,v=.4){const c=a*.84*.5,d=f*.94,u=Math.min(.11,d*.18),h=Math.min(.085,c*.24),g=[],x=[],b=[];for(let _=0;_<l;_++){const G=_/l*Math.PI*2,T=Math.cos(G),E=Math.sin(G);g.push(T),x.push(E),b.push(gt(s+T*n,r+E*n))}const y=(_,G,T)=>[s+g[_]*G,T,r+x[_]*G],z=n+c,S=n+c*.98,w=n+c-h,M=Math.max(.2,n-c),k=Math.max(.2,n-c*.98),I=Math.max(.2,n-c+h);for(let _=0;_<l;_++){const G=(_+1)%l,T=b[_]-.12,E=b[G]-.12,R=b[_]+p+d,D=b[G]+p+d,j=R-u,W=D-u;t.quad(y(G,z,E),y(_,z,T),y(_,S,j),y(G,S,W)),t.quad(y(G,S,W),y(_,S,j),y(_,w,R),y(G,w,D)),t.quad(y(_,M,T),y(G,M,E),y(G,k,W),y(_,k,j)),t.quad(y(_,k,j),y(G,k,W),y(G,I,D),y(_,I,R)),t.quad(y(_,I,R),y(G,I,D),y(G,w,D),y(_,w,R)),t.quad(y(G,M,E),y(_,M,T),y(_,z,T),y(G,z,E))}const A=2*Math.PI*n,q=Math.max(l*2,Math.round(A/.21));for(let _=0;_<q;_++){const G=(_+P(e,-.25,.25))/q*Math.PI*2,T=Math.cos(G),E=Math.sin(G),R=-E,D=T,j=gt(s+T*n,r+E*n)+p;for(let W=0;W<3;W++){const L=(W+.5+P(e,-.18,.18))/3,N=j+f*(.14+.78*L),U=n+c*(W===2?.88:.96),V=wt(s+T*U,N,r+E*U);for(let B=0;B<2;B++){const $=P(e,-.85,.85),O=wt(T*P(e,.45,.95)+R*$,P(e,-.25,.65),E*P(e,.45,.95)+D*$);Ue(o,V,O,P(e,.16,.24),P(e,.11,.16),P(e,-1.1,1.1),P(e,.015,.035),P(e,m,v))}}for(let W=0;W<2;W++){const L=j+f*(.34+.42*W+P(e,-.06,.06)),N=Math.max(.2,n-c*.94),U=wt(s+T*N,L,r+E*N),V=P(e,-.75,.75),B=wt(-T*P(e,.45,.9)+R*V,P(e,-.15,.55),-E*P(e,.45,.9)+D*V);Ue(o,U,B,P(e,.16,.23),P(e,.11,.16),P(e,-1,1),.025,P(e,m,v))}for(const W of[-c*.62,0,c*.62]){const L=n+W+P(e,-.05,.05),N=wt(s+T*L,j+f*P(e,.88,.96),r+E*L),U=wt(T*P(e,-.65,.65)+R*P(e,-.75,.75),P(e,.28,.78),E*P(e,-.65,.65)+D*P(e,-.75,.75));Ue(o,N,U,P(e,.17,.25),P(e,.12,.17),P(e,-1.2,1.2),.025,P(e,m,v))}}}function On(t,o,e,s,r,n,a,f,l,p=.24,m=5,v){const i=v??gt(s,r),c=n*P(e,.34,.42),d=wt(s,i-.18,r),u=wt(s+P(e,-.14,.14),i+c*.55,r+P(e,-.14,.14)),h=wt(s+P(e,-.22,.22),i+c,r+P(e,-.22,.22));Bt(t,d,u,p*1.15,p*.92,8),Bt(t,u,h,p*.92,p*.74,8);for(let g=0;g<m;g++){const x=g/m*Math.PI*2+P(e,-.35,.35),b=a*P(e,.35,.56),y=(n-c)*P(e,.44,.65),z=h.clone().add(wt(Math.cos(x)*b,y,Math.sin(x)*b));Bt(t,h,z,p*.52,p*.32,7);for(let S=0;S<3;S++){const w=x+(S-1)*.65+P(e,-.22,.22),M=a*P(e,.32,.55),k=(n-c)*P(e,.18,.46),I=z.clone().add(wt(Math.cos(w)*M,k,Math.sin(w)*M));Bt(t,z,I,p*.28,p*.11,5);for(let A=0;A<4;A++){const q=w+(A-1.5)*.85+e()*.3,_=wt(Math.cos(q),P(e,-.15,.58),Math.sin(q)).normalize(),G=z.clone().lerp(I,.55+.45*(A/3));Wr(t,o,e,G,_,P(e,.65,1.15),P(e,.42,.68),P(e,.24,.38),7,f,l)}}}}function qf(t,o,e,s,r,n,a,f=.34){const l=gt(s,r),p=n*P(e,.33,.39),m=wt(s,l-.22,r),v=wt(s+P(e,-.12,.12),l+p*.54,r+P(e,-.12,.12)),i=wt(s+P(e,-.18,.18),l+p,r+P(e,-.18,.18));Bt(t,m,v,f*1.18,f*.94,8),Bt(t,v,i,f*.94,f*.78,8);const c=(h,g,x)=>{for(let b=0;b<x;b++){const y=b*2.39996+e()*.65,z=P(e,-.45,.72),S=g*P(e,.08,.68),w=Math.cos(z),M=wt(Math.cos(y)*w,Math.sin(z),Math.sin(y)*w),k=h.clone().addScaledVector(M,S),I=M.clone().add(wt(P(e,-.35,.35),P(e,-.25,.42),P(e,-.35,.35))),A=P(e,.45,.75),q=A*P(e,.68,.86);Ue(o,k,I,A,q,P(e,-1.25,1.25),A*P(e,.08,.18),P(e,1.55,1.98))}},d=7;for(let h=0;h<d;h++){const g=h/d*Math.PI*2+P(e,-.24,.24),x=h%3===0,b=a*P(e,x?.3:.42,x?.5:.64),y=(n-p)*P(e,x?.48:.28,x?.68:.52),z=i.clone().add(wt(Math.cos(g)*b,y,Math.sin(g)*b));Bt(t,i,z,f*.54,f*.32,7);for(let S=0;S<4;S++){const w=g+(S-1.5)*.54+P(e,-.18,.18),M=a*P(e,.32,.56),k=(n-p)*P(e,x?.16:.04,x?.44:.34),I=z.clone().add(wt(Math.cos(w)*M,k,Math.sin(w)*M));I.y=Math.max(l+4.35,I.y),Bt(t,z,I,f*.28,f*.11,5);const A=z.clone().lerp(I,.58);c(A,.95,10);for(let q=0;q<3;q++){const _=w+(q-1)*.72+P(e,-.22,.22),G=P(e,.85,1.45),T=P(e,-.18,.78),E=z.clone().lerp(I,.7+.3*(q/2)),R=E.clone().add(wt(Math.cos(_)*G,T,Math.sin(_)*G));R.y=Math.max(l+4.15,R.y),Bt(t,E,R,.036,.012,4),c(R,1.05,14)}}}const u=l+n*.76;for(let h=0;h<18;h++){const g=h*2.39996+e()*.4,x=a*P(e,.14,.72),b=u+(1-x/(a*.85)*.55)*n*.19+P(e,-.4,.45);c(wt(s+Math.cos(g)*x,b,r+Math.sin(g)*x),1.15,10)}}function Ao(t,o,e,s,r=3,n=0,a=0){if(o.length<2)return;const f=[],l=[],p=o.length;for(let w=0;w+1<p;w++){const M=o[Math.max(0,w-1)],k=o[w],I=o[w+1],A=o[Math.min(p-1,w+2)],q=e[Math.max(0,w-1)],_=e[w],G=e[w+1],T=e[Math.min(p-1,w+2)],E=w===p-2?r+1:r;for(let R=0;R<E;R++){const D=R/r,j=D*D,W=j*D,L=(N,U,V,B)=>.5*(2*U+(-N+V)*D+(2*N-5*U+4*V-B)*j+(-N+3*U-3*V+B)*W);f.push(wt(L(M.x,k.x,I.x,A.x),L(M.y,k.y,I.y,A.y),L(M.z,k.z,I.z,A.z))),l.push(Math.max(.004,L(q,_,G,T)))}}const m=f.length,v=s+1,i=[];for(let w=0;w<m;w++){const M=f[Math.max(0,w-1)],k=f[Math.min(m-1,w+1)];i.push(k.clone().sub(M).normalize())}const c=[],d=[],u=i[0],h=Math.abs(u.y)>.92?wt(1,0,0):wt(0,1,0);let g=u.clone().cross(h).normalize();for(let w=0;w<m;w++){const M=i[w],k=g.clone().addScaledVector(M,-g.dot(M));g=k.lengthSq()>1e-8?k.normalize():M.clone().cross(Math.abs(M.y)>.9?wt(1,0,0):wt(0,1,0)).normalize();const I=M.clone().cross(g).normalize();c.push(g.clone()),d.push(I)}const x=[],b=[],y=[0];for(let w=1;w<m;w++)y.push(y[w-1]+f[w].distanceTo(f[w-1]));for(let w=0;w<m;w++){const M=w/Math.max(1,m-1),k=w===0?l[1]-l[0]:w===m-1?l[m-1]-l[m-2]:(l[w+1]-l[w-1])*.5,I=w===0?Math.max(1e-4,y[1]-y[0]):w===m-1?Math.max(1e-4,y[m-1]-y[m-2]):Math.max(1e-4,(y[w+1]-y[w-1])*.5),A=k/I,q=[],_=[];for(let G=0;G<=s;G++){const T=G/s*Math.PI*2,E=Math.cos(T),R=Math.sin(T),D=c[w].clone().multiplyScalar(E).addScaledVector(d[w],R),j=n>0?1+n*(.62*Math.sin(T*5+a+M*4.2)+.38*Math.cos(T*3-a*1.3+M*6.5)):1,W=l[w]*j,L=f[w].clone().addScaledVector(D,W),N=D.clone().addScaledVector(i[w],-A).normalize();q.push(ze(L)),_.push(ze(N))}x.push(q),b.push(_)}const z=t.vertexCount;for(let w=0;w<m;w++){const M=y[w];for(let k=0;k<=s;k++)t.vertex(x[w][k],b[w][k],k/s*(2*Math.PI*l[w]),M)}for(let w=0;w+1<m;w++)for(let M=0;M<s;M++){const k=z+w*v+M,I=z+w*v+M+1,A=z+(w+1)*v+M,q=z+(w+1)*v+M+1;t.tri(k,I,q),t.tri(k,q,A)}const S=(w,M)=>{const k=M?i[w]:i[w].clone().negate(),I=ze(k),A=f[w].clone().addScaledVector(k,M?l[w]*.25:0),q=t.vertex(ze(A),I,0,0),_=t.vertexCount;for(let G=0;G<s;G++)t.vertex(x[w][G],I,0,0);for(let G=0;G<s;G++){const T=(G+1)%s;M?t.tri(q,_+G,_+T):t.tri(q,_+T,_+G)}};S(0,!1),S(m-1,!0)}function Ja(t,o,e,s,r,n,a){const f=s.clone().normalize(),l=e.clone(),p=e.clone().addScaledVector(f,.1),m=e.clone().addScaledVector(f,.23),v=e.clone().addScaledVector(f,.34),i=e.clone().addScaledVector(f,.41);Ao(t,[l,p,m,v,i],[r,n*.96,n*1.12,n*.88,n*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const d=c/5*Math.PI*2+P(o,-.28,.28),u=m.clone().add(wt(Math.cos(d)*n*.32,-.03,Math.sin(d)*n*.32)),h=u.clone().add(wt(Math.cos(d)*n*.56,P(o,.02,.09),Math.sin(d)*n*.56)),g=h.clone().add(wt(Math.cos(d)*n*.22,.05,Math.sin(d)*n*.22));Ao(t,[u,h,g],[n*.46,n*.4,n*.14],10,2,.08,c)}for(let c=0;c<a;c++){const d=c/a*Math.PI*2+P(o,-.32,.32),u=n*P(o,.22,.68),h=v.clone().add(wt(Math.cos(d)*u,P(o,-.05,.04),Math.sin(d)*u)),g=P(o,.22,.42),x=P(o,.06,.18),b=h.clone().add(wt(Math.cos(d)*x*.68,g*.52,Math.sin(d)*x*.68)),y=b.clone().add(wt(Math.cos(d+P(o,-.3,.3))*x*.36,g*.48,Math.sin(d+P(o,-.3,.3))*x*.36)),z=P(o,.02,.03);if(Ao(t,[h,b,y],[z,z*.58,.007],8,2),c%2===0){const S=d+(c%4===0?.65:-.65),w=P(o,.14,.24),M=b.clone().add(wt(Math.cos(S)*w*.55,w*.84,Math.sin(S)*w*.55));Ao(t,[b,b.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function Ef(t,o,e,s){const r=gt(e,s),n=(d,u,h)=>wt(e+d,r+u,s+h),a=[n(0,-.2,0),n(.014,.16,-.01),n(.044,.66,-.026),n(.056,1.24,-.016),n(.02,1.76,.016),n(-.02,2.18,.028)];Ao(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const u=d/5*Math.PI*2+P(o,-.22,.22),h=n(Math.cos(u)*.26,-.18,Math.sin(u)*.26),g=n(Math.cos(u)*.18,.12,Math.sin(u)*.18),x=n(Math.cos(u)*.09,.48,Math.sin(u)*.09);Ao(t,[h,g,x],[.105,.078,.032],10,2)}const l=a[a.length-1];Ao(t,[n(-.08,1.84,.05),n(-.22,1.96,.1),n(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[l.clone().add(wt(.04,-.04,-.02)),n(.24,2.66,-.15),n(.42,3.2,-.27),n(.48,3.68,-.34),n(.46,4.04,-.34)];Ao(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),Ja(t,o,p[4],wt(.06,1,-.05),.124,.182,8);const m=[p[2].clone(),n(.64,3.38,-.18),n(.79,3.68,-.09)];Ao(t,m,[.106,.092,.1],12,2,.06,2.1),Ja(t,o,m[2],wt(.26,.95,.14),.1,.154,7);const v=[l.clone().add(wt(-.04,-.04,.02)),n(-.24,2.62,.14),n(-.38,3.16,.25),n(-.44,3.64,.3),n(-.4,3.98,.29)];Ao(t,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),Ja(t,o,v[4],wt(-.08,1,.06),.12,.176,8);const i=[l.clone().add(wt(-.1,.08,.06)),n(-.46,2.64,.28),n(-.76,3,.45),n(-.84,3.44,.49)];Ao(t,i,[.122,.102,.092,.1],12,3,.06,2.8),Ja(t,o,i[3],wt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(wt(-.02,0,-.04)),n(-.08,2.74,-.34),n(-.14,3.28,-.56),n(-.12,3.72,-.62)];Ao(t,c,[.132,.112,.1,.108],12,3,.05,3.6),Ja(t,o,c[3],wt(-.04,.98,-.18),.108,.156,7)}function Df(t,o,e,s,r,n,a){const f=gt(r,n),l=[wt(r,f-.2,n),wt(r,f+a*.35,n),wt(r,f+a*.72,n),wt(r,f+a,n)];Ao(t,l,[.3,.22,.12,.028],12,3);const p=19;for(let v=0;v<p;v++){const i=v/(p-1),c=f+mt(2.4,a-.18,i),d=mt(3.45,.38,Math.pow(i,.9)),u=v<7?8:v<14?7:6,h=v*.68;for(let g=0;g<6;g++){const x=h+g/6*Math.PI*2+P(s,-.18,.18),b=wt(r+Math.cos(x)*.14,c-.04,n+Math.sin(x)*.14),y=wt(Math.cos(x)*.85,.52,Math.sin(x)*.85);Ue(e,b,y,mt(.64,.28,i),mt(.24,.13,i),P(s,-.45,.45),.035,P(s,.08,.24))}for(let g=0;g<u;g++){const x=h+g/u*Math.PI*2+P(s,-.07,.07),b=Math.cos(x),y=Math.sin(x),z=-y,S=b,w=wt(r,c,n),M=wt(r+b*d*.56,c-d*.06,n+y*d*.56),k=wt(r+b*d,c+d*.19,n+y*d);Bt(t,w,M,mt(.052,.02,i),mt(.032,.012,i),5),Bt(o,w.clone().lerp(M,.18),M.clone().add(wt(0,.03,0)),mt(.14,.06,i),mt(.11,.045,i),6),Bt(o,M.clone().add(wt(0,.03,0)),k.clone().add(wt(0,.04,0)),mt(.11,.045,i),mt(.042,.018,i),6);const I=Math.max(5,Math.round(d*4.2));for(let A=1;A<=I;A++){const q=A/I,_=q<.56?w.clone().lerp(M,q/.56):M.clone().lerp(k,(q-.56)/.44),G=mt(1,.58,q*.72)*mt(1,.48,i);for(const T of[-1,1]){const E=wt(b*.64+z*T*.74,P(s,.24,.58),y*.64+S*T*.74);Ue(e,_,E,P(s,.34,.48)*G,P(s,.14,.2)*G,P(s,-.55,.55),.03,P(s,.08,.3));const R=wt(b*.42+z*T*.46,P(s,.72,1.08),y*.42+S*T*.46);Ue(e,_.clone().add(wt(0,.03,0)),R,P(s,.24,.36)*G,P(s,.11,.16)*G,P(s,-.7,.7),.025,P(s,.1,.34))}}for(let A=0;A<4;A++){const q=wt(b*.78+z*(A-1.5)*.36,P(s,.55,.98),y*.78+S*(A-1.5)*.36);Ue(e,k,q,mt(.38,.2,i),mt(.15,.09,i),P(s,-.45,.45),.025,P(s,.1,.32))}}}const m=wt(r,f+a-.22,n);Bt(o,m,m.clone().add(wt(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const i=v*2.39996+s()*.22,c=m.clone().add(wt(Math.cos(i)*.05,v*.06,Math.sin(i)*.05)),d=wt(Math.cos(i)*.32,1,Math.sin(i)*.32);Ue(e,c,d,P(s,.26,.38),P(s,.1,.15),P(s,-.45,.45),.02,P(s,.08,.28))}}function jf(t,o,e,s,r,n,a,f,l){const p=gt(s,r),m=P(e,-.07,.07),v=P(e,-.07,.07),i=e()*Math.PI*2,c=10,d=[0,.16,.38,.58,.75,.87,.94],u=[.94,.98,.94,.82,.64,.38,.18],h=[];for(let w=0;w<d.length;w++){const M=d[w],k=w===0?p-.22:p+n*M,I=s+m*M,A=r+v*M,q=a*u[w],_=[];for(let G=0;G<c;G++){const T=G/c*Math.PI*2+i*.25,E=1+.08*Math.sin(T*2+i+M*3.1)+.05*Math.cos(T*3-i*1.4+M*4.5),R=q*E;_.push([I+Math.cos(T)*R,k,A+Math.sin(T)*R])}h.push(_)}for(let w=0;w+1<h.length;w++){const M=h[w],k=h[w+1];for(let I=0;I<c;I++){const A=(I+1)%c;t.quad(M[A],M[I],k[I],k[A])}}const g=[s+m*.97,p+n*.97,r+v*.97],x=h[h.length-1],b=[0,1,0],y=t.vertex(g,b,0,0);for(let w=0;w<c;w++){const M=(w+1)%c,k=t.vertex(x[M],b,0,0),I=t.vertex(x[w],b,0,0);t.tri(y,k,I)}const z=12;for(let w=0;w<z;w++){const M=.06+w/(z-1)*.88,k=p+n*M,I=s+m*M,A=r+v*M,q=M<.36?mt(.95,.98,M/.36):mt(.98,.22,Math.pow((M-.36)/.64,1.25)),_=a*q,G=8;for(let T=0;T<G;T++){const E=i+w*.48+T/G*Math.PI*2+P(e,-.18,.18),R=Math.cos(E),D=Math.sin(E),W=R*f+D*l>-.15?4:1,L=wt(I+R*_*.9,k,A+D*_*.9),N=-D,U=R;for(let V=0;V<W;V++){const B=L.clone().add(wt(N*P(e,-.16,.16)+R*P(e,-.04,.05),P(e,-.2,.22),U*P(e,-.16,.16)+D*P(e,-.04,.05))),$=wt(R*P(e,.36,.72)+N*P(e,-.34,.34),P(e,.65,1.08),D*P(e,.36,.72)+U*P(e,-.34,.34)),O=mt(.37,.23,M)*P(e,.84,1.18),Z=O*P(e,.44,.58);Ue(o,B,$,O,Z,P(e,-.75,.75),O*.09,P(e,.1,.46))}}}const S=wt(s+m*.94,p+n*.92,r+v*.94);for(let w=0;w<12;w++){const M=w*2.39996+e()*.35,k=a*P(e,.06,.24),I=S.clone().add(wt(Math.cos(M)*k,P(e,-.14,.16),Math.sin(M)*k)),A=wt(Math.cos(M)*P(e,.28,.55),P(e,.75,1.05),Math.sin(M)*P(e,.28,.55)),q=P(e,.23,.33);Ue(o,I,A,q,q*P(e,.46,.6),P(e,-.8,.8),q*.09,P(e,.12,.44))}}function j2(t,o,e,s,r,n=0){const a=o(t.base.ironGreen),f=o(t.base.steel),l=o(t.base.ceramicWhite),p=gt(e,s)+n;Bt(a,wt(e,p-.18-n,s),wt(e,p+.04,s),.075,.075,8),We(a,e,s,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const d of[-.1,.1])for(const u of[-.1,.1])Bt(f,wt(e+d,p+.03,s+u),wt(e+d,p+.055,s+u),.012,.012,6);const m=p+r-.56;Bt(a,wt(e,p+.035,s),wt(e,p+.52,s),.095,.068,10),Bt(a,wt(e,p+.52,s),wt(e,m,s),.056,.038,10),Bt(a,wt(e,p+.49,s),wt(e,p+.55,s),.088,.078,10);const v=m+.09,i=v+.28,c=i+.19;Bt(a,wt(e,m,s),wt(e,v,s),.065,.14,6),Bt(l,wt(e,v,s),wt(e,i,s),.135,.195,6);for(let d=0;d<6;d++){const u=d/6*Math.PI*2;Bt(a,wt(e+Math.cos(u)*.142,v,s+Math.sin(u)*.142),wt(e+Math.cos(u)*.202,i,s+Math.sin(u)*.202),.011,.011,4)}Bt(a,wt(e,i,s),wt(e,c,s),.25,.025,6),Bt(a,wt(e,c,s),wt(e,c+.08,s),.024,.008,6)}function R2(t,o,e,s,r=.87){const n=o(t.redStripe),a=o(t.base.ironBlack),f=gt(e,s);Cr(a,e,f,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;Cr(n,e,f,s,[[l,.01],[l,r*.34],[l,r*.69],[l,r-.042],[l*.94,r-.022],[l*.72,r-.007],[l*.36,r],[0,r+.004]],20,1,r)}function W2(t,o,e,s,r=0){const n=o(t.base.painted),a=o(t.base.lifeRing),f=o(t.redStripe),l=o(t.base.ironBlack),p=o(t.base.steel),m=s[0]-e[0],v=s[1]-e[1],i=Math.hypot(m,v)||1,c=m/i,d=v/i,u=gt(e[0],e[1]),h=gt(s[0],s[1]);We(l,e[0],e[1],c,d,-.21,.21,-.19,.19,u-.12,u+.08),We(n,e[0],e[1],c,d,-.19,.19,-.17,.17,u+.08,u+1.04),We(a,e[0],e[1],c,d,-.2,.2,-.18,.18,u+1.04,u+1.12),Bt(p,wt(e[0]-d*.17,u+.95,e[1]+c*.17),wt(e[0]-d*.25,u+.95,e[1]+c*.25),.075,.068,12);const g=-d,x=c,b=.21,y=wt(e[0]+g*b+c*.05,u+.95,e[1]+x*b+d*.05),z=wt(s[0]+g*b-c*.02,h+.95,s[1]+x*b-d*.02),S=y.distanceTo(z),w=e[0]+g*b,M=u+.95,k=e[1]+x*b,I=r*Math.PI/180,A=Math.cos(I),q=Math.sin(I),_=r>0?0:(h-u)/Math.max(.1,S),G=(Z,dt,st)=>[w+c*(Z*A-dt*q)+g*st,M+Z*q+dt*A+Z*_,k+d*(Z*A-dt*q)+x*st],T=2,E=2+S+.04,R=G(-.04,-.045,-.024),D=G(S,-.045,-.024),j=G(S,-.045,.024),W=G(-.04,-.045,.024),L=G(-.04,.045,-.024),N=G(S,.045,-.024),U=G(S,.045,.024),V=G(-.04,.045,.024);f.quadUV(W,j,U,V,[T,0],[E,0],[E,.09],[T,.09]),f.quadUV(D,R,L,N,[E,0],[T,0],[T,.09],[E,.09]),f.quadUV(V,U,N,L,[T,0],[E,0],[E,.05],[T,.05]),f.quadUV(R,D,j,W,[T,0],[E,0],[E,.05],[T,.05]),f.quadUV(j,D,N,U,[E,0],[E+.05,0],[E+.05,.09],[E,.09]),f.quadUV(R,W,V,L,[T,0],[T+.05,0],[T+.05,.09],[T,.09]);const B=s[0]+g*b,$=s[1]+x*b,O=gt(B,$);We(p,B,$,c,d,-.11,.11,-.11,.11,O-.1,O+.025),We(a,B,$,c,d,-.04,.04,-.04,.04,O+.025,O+.91),Bt(a,wt(B,O+.9,$),wt(B+g*.075,O+1.03,$+x*.075),.018,.014,6),Bt(a,wt(B,O+.9,$),wt(B-g*.075,O+1.03,$-x*.075),.018,.014,6),We(l,B,$,c,d,-.09,-.04,-.04,.04,O+.52,O+.64)}function Rf(t,o,e){const s=o(t.carPaint),r=o(t.carGlass),n=o(t.tyre),a=o(t.base.steel),f=o(t.base.ironBlack),l=o(t.base.ceramicWhite),p=o(t.base.lifeRing),m=e.length,v=e.width,i=e.height,c=Math.cos(e.angle),d=Math.sin(e.angle),u=-d,h=c,g=m*.31,x=gt(e.x-c*g,e.z-d*g),b=gt(e.x+c*g,e.z+d*g),y=Qt=>mt(x,b,Qt/(2*g)+.5),z=(Qt,jt,f0)=>[e.x+c*Qt+u*f0,y(Qt)+jt,e.z+d*Qt+h*f0],S=(Qt,jt,f0,e0,$t)=>[z(Qt,$t,f0),z(jt,$t,f0),z(jt,$t,e0),z(Qt,$t,e0)],w=(Qt,jt,f0=!0)=>{const e0=jt.length,$t=jt[0].length,c0=Array.from({length:e0},()=>Array.from({length:$t},()=>[0,0,0])),A0=(H,it,yt)=>{const at=jt[H+1][it],Mt=jt[H][it],St=jt[H+1][yt],_t=Mt[0]-at[0],Ot=Mt[1]-at[1],Dt=Mt[2]-at[2],Zt=St[0]-at[0],Xt=St[1]-at[1],i0=St[2]-at[2],t0=Ot*i0-Dt*Xt,j0=Dt*Zt-_t*i0,a0=_t*Xt-Ot*Zt;for(const[Kt,b0]of[[H+1,it],[H,it],[H,yt],[H+1,yt]])c0[Kt][b0][0]+=t0,c0[Kt][b0][1]+=j0,c0[Kt][b0][2]+=a0};for(let H=0;H+1<e0;H++)for(let it=0;it+1<$t;it++)A0(H,it,it+1);const Vt=Qt.vertexCount;for(let H=0;H<e0;H++)for(let it=0;it<$t;it++){const yt=c0[H][it],at=Math.hypot(yt[0],yt[1],yt[2])||1;Qt.vertex(jt[H][it],[yt[0]/at,yt[1]/at,yt[2]/at],H/Math.max(1,e0-1),it/Math.max(1,$t-1))}for(let H=0;H+1<e0;H++)for(let it=0;it+1<$t;it++){const yt=Vt+(H+1)*$t+it,at=Vt+H*$t+it,Mt=Vt+H*$t+(it+1),St=Vt+(H+1)*$t+(it+1);Qt.tri(yt,at,Mt),Qt.tri(yt,Mt,St)}if(f0)for(let H=0;H+1<e0;H++)Qt.quad(jt[H+1][$t-1],jt[H][$t-1],jt[H][0],jt[H+1][0]);const Yt=(H,it)=>{let yt=0,at=0,Mt=0;for(const Zt of H)yt+=Zt[0],at+=Zt[1],Mt+=Zt[2];const St=[yt/$t,at/$t,Mt/$t],_t=it?[c,0,d]:[-c,0,-d],Ot=Qt.vertex(St,_t,0,0),Dt=Qt.vertexCount;for(let Zt=0;Zt<$t;Zt++){const Xt=it?e0-1:0,i0=c0[Xt][Zt],t0=Math.hypot(i0[0],i0[1],i0[2])||1;let j0=_t[0]*.65+i0[0]/t0*.35,a0=_t[1]*.65+i0[1]/t0*.35,Kt=_t[2]*.65+i0[2]/t0*.35;const b0=Math.hypot(j0,a0,Kt)||1;Qt.vertex(H[Zt],[j0/b0,a0/b0,Kt/b0],0,0)}for(let Zt=0;Zt<$t;Zt++){const Xt=(Zt+1)%$t;it?Qt.tri(Ot,Dt+Zt,Dt+Xt):Qt.tri(Ot,Dt+Xt,Dt+Zt)}};Yt(jt[0],!1),Yt(jt[e0-1],!0)},M=(Qt,jt,f0,e0,$t,c0,A0,Vt,Yt,H,it,yt,at)=>[z(Qt,jt,-f0),z(Qt,e0,-$t),z(Qt,c0,-A0),z(Qt,Vt,-Yt),z(Qt,H,-it),z(Qt,yt,-at),z(Qt,yt,at),z(Qt,H,it),z(Qt,Vt,Yt),z(Qt,c0,A0),z(Qt,e0,$t),z(Qt,jt,f0)],k=i>1.53,I=i<=1.47,A=k?.325:.295,q=.2,_=v*.5,G=m*.5,T=k?.24:.2,E=k?.92:.83,R=k?.86:.76,D=k?.66:.57,j=k?.92:I?.86:.81;for(const Qt of[-1,1]){const jt=Qt*g,f0=y(jt)+A;for(const e0 of[-1,1]){const $t=e0*(_-.018),c0=$t-e0*q,A0=wt(e.x+c*jt+u*c0,f0,e.z+d*jt+h*c0),Vt=wt(e.x+c*jt+u*$t,f0,e.z+d*jt+h*$t);Bt(n,A0,Vt,A,A,18);const Yt=$t+e0*.016,H=c0-e0*.035;Bt(f,wt(e.x+c*jt+u*H,f0+.022,e.z+d*jt+h*H),wt(e.x+c*jt+u*Yt,f0+.022,e.z+d*jt+h*Yt),A*1.13,A*1.09,16);const it=wt(e.x+c*jt+u*($t-e0*.006),f0,e.z+d*jt+h*($t-e0*.006)),yt=wt(e.x+c*jt+u*($t+e0*.015),f0,e.z+d*jt+h*($t+e0*.015));Bt(a,it,yt,A*.68,A*.6,16);const at=wt(e.x+c*jt+u*($t+e0*.022),f0,e.z+d*jt+h*($t+e0*.022));Bt(f,yt,at,A*.22,A*.16,10)}}Bo(f,S(-G+.14,G-.14,-_+.16,_-.16,T-.04),S(-G+.1,G-.1,-_+.1,_-.1,T+.08)),s.seed=e.seed;const W=G*.43,L=I||k?-G+.28:-G*.64,N=mt(W,G-.22,.38),U=mt(W,G-.16,.74),V=[M(-G,T+.1,_*.64,T+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),M(-G+.13,T+.03,_*.82,T+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),M(L,T,_*.89,T+.06,_*.97,.56,_,E-.08,_*.98,E,_*.91,E+.03,_*.72),M(mt(L,W,.34),T,_*.9,T+.06,_*.98,.55,_,E-.08,_*.98,E,_*.91,E+.025,_*.74),M(mt(L,W,.72),T,_*.9,T+.06,_*.98,.55,_,E-.08,_*.97,E-.01,_*.9,E+.02,_*.72),M(W,T,_*.89,T+.06,_*.97,.54,_,R-.06,_*.96,R+.01,_*.88,R+.055,_*.62),M(N,T+.01,_*.88,T+.07,_*.96,.51,_*.98,mt(R,D,.3)-.05,_*.93,mt(R,D,.28),_*.84,mt(R,D,.24)+.048,_*.56),M(U,T+.02,_*.84,T+.08,_*.92,.47,_*.94,mt(R,D,.74)-.04,_*.88,mt(R,D,.74)+.01,_*.78,mt(R,D,.72)+.045,_*.5),M(G-.13,T+.04,_*.76,T+.1,_*.86,.44,_*.89,D-.02,_*.82,D+.025,_*.72,D+.04,_*.44),M(G,T+.09,_*.58,T+.15,_*.69,.41,_*.74,D-.07,_*.68,D-.03,_*.58,D-.015,_*.34)];w(s,V,!0);const B=G*.06,$=k?-G+.34:I?-G+.42:-G*.44,O=mt($,B,.52),Z=k?-G+.14:I?-G+.16:-G*.64,dt=W-.01,st=_*.88,kt=_*.69,Ct=_*.5,Ft=i-.06,m0=(Qt,jt,f0,e0,$t,c0,A0)=>[z(Qt,jt,-$t),z(Qt,f0,-c0),z(Qt,e0,-A0),z(Qt,e0,A0),z(Qt,f0,c0),z(Qt,jt,$t)],bt=mt(E,Ft,.54),u0=mt(st,kt,.46)+.025;w(r,[m0(Z,E-.02,E+.04,E+.08,st*.82,st*.78,st*.7),m0(mt(Z,$,.65),E-.02,mt(E,Ft,.48),mt(E,Ft,.82),st*.94,u0*.94,kt*.96),m0($+.06,E-.02,bt,Ft-.008,st,u0,kt),m0(O,E-.02,bt+.01,Ft+.006,st,u0+.01,kt+.008),m0(B-.04,E-.02,bt,Ft-.01,st*.98,u0*.98,kt*.98),m0(mt(B,dt,.58),E-.02,mt(E,Ft,.36),mt(E,Ft,.56),st*.94,st*.86,kt*.95),m0(dt,E-.02,E+.03,E+.06,st*.84,st*.78,st*.68)],!1);const g0=(Qt,jt,f0,e0,$t)=>[z(Qt,jt-.018,-e0),z(Qt,jt,-e0*.94),z(Qt,mt(jt,f0,.68),-mt(e0,$t,.55)),z(Qt,f0,-$t),z(Qt,f0,$t),z(Qt,mt(jt,f0,.68),mt(e0,$t,.55)),z(Qt,jt,e0*.94),z(Qt,jt-.018,e0)];w(s,[g0($-.04,Ft-.018,i-.038,kt*.98,Ct*.92),g0($+.18,Ft+.002,i-.006,kt+.014,Ct+.02),g0(O,Ft+.012,i+.008,kt+.018,Ct+.025),g0(B-.16,Ft+.004,i-.008,kt+.012,Ct+.015),g0(B+.04,Ft-.02,i-.044,kt*.97,Ct*.9)],!0);for(const Qt of[-1,1]){const jt=Qt*(st*.85),f0=Qt*(kt*.96),e0=Qt*(st*.96),$t=Qt*(kt*.98);Bt(s,wt(...z(dt,E-.01,jt)),wt(...z(B,Ft,f0)),.032,.026,8);const c0=mt($,B,.5);Bt(f,wt(...z(c0,E-.01,e0)),wt(...z(c0,Ft,$t)),.03,.026,8),Bt(s,wt(...z(Z+.05,E-.01,e0)),wt(...z($+.04,Ft,$t)),.052,.042,8);const A0=W-.16,Vt=wt(...z(A0,E+.01,Qt*(_*.91))),Yt=wt(...z(A0-.03,E+.048,Qt*(_+.1)));Bt(f,Vt,Yt,.016,.014,6);const H=Math.min(Qt*(_+.03),Qt*(_+.14)),it=Math.max(Qt*(_+.03),Qt*(_+.14)),yt=Math.min(Qt*(_+.045),Qt*(_+.125)),at=Math.max(Qt*(_+.045),Qt*(_+.125));Bo(s,S(A0-.08,A0+.02,H,it,E+.018),S(A0-.06,A0+.01,yt,at,E+.095))}Bo(f,S(G-.09,G-.002,-.44,.44,T+.08),S(G-.1,G+.004,-.4,.4,T+.18)),Bo(f,S(G-.09,G+.005,-.33,.33,D-.155),S(G-.11,G-.008,-.3,.3,D-.055));for(const Qt of[-1,1]){const jt=Qt*.33,f0=Qt*(_*.77),e0=Qt*(_*.95),$t=Math.min(jt,f0),c0=Math.max(jt,f0),A0=D-.135,Vt=D-.048;Bo(f,S(G-.11,G+.002,$t,c0,A0-.014),S(G-.13,G-.012,$t,c0,Vt+.014));const Yt=Qt>0?[z(G+.008,A0,jt),z(G-.045,A0+.01,f0)]:[z(G-.045,A0+.01,f0),z(G+.008,A0,jt)],H=Qt>0?[z(G-.012,Vt,jt),z(G-.07,Vt+.015,f0)]:[z(G-.07,Vt+.015,f0),z(G-.012,Vt,jt)];l.quad(Yt[1],Yt[0],H[0],H[1]);const it=z(G-.045,A0+.01,f0),yt=z(G-.23,A0+.042,e0),at=z(G-.07,Vt+.015,f0),Mt=z(G-.26,Vt+.048,e0);Qt>0?l.quad(yt,it,at,Mt):l.quad(it,yt,Mt,at);const St=Qt*(_*.81),_t=Qt*(_*.965),Ot=j-.21,Dt=j-.09,Zt=Math.min(jt,St),Xt=Math.max(jt,St);Bo(f,S(-G-.006,-G+.08,Zt,Xt,Ot-.012),S(-G+.006,-G+.095,Zt,Xt,Dt+.012));const i0=z(-G-.01,Ot,jt),t0=z(-G+.042,Ot+.01,St),j0=z(-G+.01,Dt,jt),a0=z(-G+.064,Dt+.01,St);Qt>0?p.quad(i0,t0,a0,j0):p.quad(t0,i0,j0,a0);const Kt=z(-G+.23,Ot+.025,_t),b0=z(-G+.24,Dt+.025,_t);Qt>0?p.quad(t0,Kt,b0,a0):p.quad(Kt,t0,a0,b0)}Bo(f,S(-G-.002,-G+.09,-_*.6,_*.6,T+.08),S(-G+.008,-G+.1,-_*.64,_*.64,T+.17)),Bo(l,S(G-.025,G+.01,-.23,.23,T+.16),S(G-.03,G+.008,-.23,.23,T+.255)),Bo(l,S(-G-.01,-G+.025,-.23,.23,T+.2),S(-G-.008,-G+.03,-.23,.23,T+.295))}function or(t,o,e,s,r,n,a,f,l,p,m){const v=e(t),i=e(o.base.ironBlack),c=e(o.tyre),d=-a,u=n,h=m??gt(s,r),g=f*.5,x=l*.5;for(const y of[-1,1])for(const z of[-1,1]){const S=s+n*y*(g-.16)+d*z*(x-.16),w=r+a*y*(g-.16)+u*z*(x-.16);Bt(c,wt(S-n*.03,h+.1,w-a*.03),wt(S+n*.03,h+.1,w+a*.03),.1,.1,8)}const b=(y,z,S)=>[s+n*y+d*S,h+z,r+a*y+u*S];Bo(v,[b(-g+.07,.18,-x+.07),b(g-.07,.18,-x+.07),b(g-.07,.18,x-.07),b(-g+.07,.18,x-.07)],[b(-g+.02,p-.16,-x+.02),b(g-.02,p-.16,-x+.02),b(g-.02,p-.16,x-.02),b(-g+.02,p-.16,x-.02)]),We(v,s,r,n,a,-g-.02,g+.02,-x-.02,x+.02,h+p-.16,h+p-.08),Bo(v,[b(-g,p-.08,-x),b(g,p-.08,-x),b(g,p-.08,x),b(-g,p-.08,x)],[b(-g+.1,p,-x+.08),b(g-.1,p,-x+.08),b(g-.1,p,x-.08),b(-g+.1,p,x-.08)]);for(const y of[-1,1])Bt(i,wt(s+n*y*(g-.02),h+p*.56,r+a*y*(g-.02)),wt(s+n*y*(g+.07),h+p*.56,r+a*y*(g+.07)),.032,.028,6);We(i,s,r,n,a,-g*.6,g*.6,x+.01,x+.05,h+p-.14,h+p-.1)}function Wf(t,o,e,s,r,n){const a=o(t.greenIgloo),f=o(t.base.ironBlack),l=o(t.base.steel),p=gt(e,s);Bt(f,wt(e,p-.08,s),wt(e,p+.1,s),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<m.length;d++)Bt(a,wt(e,p+m[d][0],s),wt(e,p+m[d+1][0],s),m[d][1],m[d+1][1],12);Bt(l,wt(e,p+1.63,s),wt(e,p+1.78,s),.06,.04,8);const v=Math.hypot(r,n)||1,i=r/v,c=n/v;Bt(f,wt(e+i*.56,p+1.16,s+c*.56),wt(e+i*.69,p+1.2,s+c*.69),.14,.13,10)}function Cf(t,o,e,s,r,n){const a=o(t.base.timberBench),f=o(t.base.ironBlack),l=gt(e,s),p=Math.hypot(r,n)||1,m=r/p,i=n/p,c=-m,d=1.55;for(let u=0;u<4;u++){const h=-.15+u*.105;We(a,e,s,i,c,-d*.5,d*.5,h-.044,h+.044,l+.425,l+.458)}for(let u=0;u<3;u++){const h=-.22-u*.025,g=l+.54+u*.115;We(a,e,s,i,c,-d*.5,d*.5,h-.016,h+.016,g,g+.088)}for(const u of[-d*.5+.14,d*.5-.14])We(f,e,s,i,c,u-.024,u+.024,.15,.2,l-.08,l+.44),We(f,e,s,i,c,u-.024,u+.024,-.25,-.2,l-.08,l+.86),We(f,e,s,i,c,u-.02,u+.02,-.22,.19,l+.39,l+.43),We(f,e,s,i,c,u-.022,u+.022,-.22,.18,l+.61,l+.645),We(f,e,s,i,c,u-.018,u+.018,.14,.18,l+.43,l+.62)}function Lf(t,o,e,s,r,n){const a=o(t.base.steel),f=o(t.base.ceramicWhite),l=o(t.base.ironBlack),p=o(t.carGlass),m=gt(e,s),v=Math.hypot(r,n)||1,i=r/v,c=n/v,d=c,u=-i,h=3.25;Bt(a,wt(e,m-.15,s),wt(e,m+h,s),.042,.036,10);const g=m+.84,x=m+2.28;We(a,e,s,d,u,-.37,.37,.04,.072,g-.02,x+.02),We(f,e,s,d,u,-.34,.34,.072,.08,g,x),We(f,e,s,d,u,-.34,.34,.032,.04,g,x),We(l,e,s,d,u,-.055,.055,.02,.14,m+2.7,m+2.79);const b=m+h;Bt(l,wt(e,b-.02,s),wt(e+i*.42,b+.13,s+c*.42),.034,.028,6);const y=e+i*.44,z=s+c*.44,S=b+.14,w=(M,k,I)=>[y+d*M+i*I,S+k+I*.3,z+u*M+c*I];Bo(l,[w(-.14,-.025,-.34),w(.14,-.025,-.34),w(.14,-.025,.34),w(-.14,-.025,.34)],[w(-.14,.025,-.34),w(.14,.025,-.34),w(.14,.025,.34),w(-.14,.025,.34)]),Bo(p,[w(-.12,.025,-.31),w(.12,.025,-.31),w(.12,.025,.31),w(-.12,.025,.31)],[w(-.12,.034,-.31),w(.12,.034,-.31),w(.12,.034,.31),w(-.12,.034,.31)]),Bo(f,[w(-.1,-.034,.02),w(.1,-.034,.02),w(.1,-.034,.3),w(-.1,-.034,.3)],[w(-.1,-.024,.02),w(.1,-.024,.02),w(.1,-.024,.3),w(-.1,-.024,.3)])}function Ff(t,o,e,s,r,n){const a=o(t.base.steel),f=o(t.disabledBlue),l=o(t.sign("wheelchair")),p=gt(e,s),m=Math.hypot(r,n)||1,v=r/m,i=n/m,c=i,d=-v,u=2.15;Bt(a,wt(e,p-.14,s),wt(e,p+u,s),.032,.03,12);const h=.25,g=p+u-.5,x=p+u;We(a,e,s,c,d,-h,h,.024,.042,g,x),We(f,e,s,c,d,-.242,h-.008,.042,.05,g+.008,x-.008);const b=(z,S,w)=>[e+c*z+v*w,S,s+d*z+i*w],y=h-.008;l.quadUV(b(-y,g+.008,.052),b(y,g+.008,.052),b(y,x-.008,.052),b(-y,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Nf(t,o){var p;const e=s0(39601),s=o(t.base.bark),r=o(t.base.palmBark),n=o(t.base.timberGreen),a=o(t.base.foliageCore),f=o(t.leaf),l=Jr(e,.55,(m,v,i,c,d)=>Bt(s,m,v,i,c,d),(m,v,i,c,d,u,h)=>oc(f,m,v,i,c,d,u,h));{const[m,v]=Ir,i=.16;D2(a,f,e,m,v,4.45,.85,.78,36,i,.14,.4);const c=Yn.island.tallPalm;Un(r,n,f,e,c.x,c.z,c.height,18);const d=Yn.island.euphorbia;_f(s,n,e,d.x,d.z,d.height,i);for(const u of Yn.island.plants){const[h,g]=u.at;wa(r,n,f,e,h,g,u.scale,i)}for(const[u,h,g]of[[m+1.55,v-1.25,.95],[m-1.35,v+1.85,.85],[m+2,v+.15,.8]])jc(s,f,e,u,h,g,i)}{const m=Yn.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<A1.length;S++){const[w,M]=A1[S],k=(p=m[S])==null?void 0:p.at,I=Number.isFinite(w)?w:k?k[0]:-80,A=Number.isFinite(M)?M:k?k[1]:-30;Un(r,n,f,e,I,A,v[S%v.length],16)}Tf(a,f,e);const i=oa.junctionLawn,[c,d]=ve(i.pollardedTree.s,i.pollardedTree.o);Ef(s,e,c,d);{const[S,w]=ve(129.6,-6.4),M=gt(S,w),k=(G,T,E)=>wt(S+G,M+T,w+E);Ao(s,[k(0,-.18,0),k(.05,.55,.04),k(.09,1.25,-.02),k(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=k(.02,1.85,-.06),A=[.2,1.85,3.45,5.05];for(const G of A){const T=P(e,.95,1.35),E=I.clone().add(wt(Math.cos(G)*T*.55,P(e,.45,.72),Math.sin(G)*T*.55)),R=I.clone().add(wt(Math.cos(G)*T,P(e,.95,1.32),Math.sin(G)*T));Ao(s,[I,E,R],[.095,.062,.028],8,2),xa(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+e()*.4,W=P(e,-.25,.85),L=Math.cos(W),N=wt(Math.cos(j)*L,Math.sin(W),Math.sin(j)*L),U=R.clone().addScaledVector(N,P(e,.12,.58)),V=P(e,.24,.36);Ue(f,U,N,V,V*.58,P(e,-1,1),.03,P(e,.38,.78))}}xa(a,S,M+3.2,w,.92,.42,.92,10,6);for(let G=0;G<26;G++){const T=G*2.39996+e()*.35,E=P(e,.15,1.45),R=wt(S+Math.cos(T)*E,M+P(e,2.85,3.68),w+Math.sin(T)*E),D=wt(Math.cos(T)*.75,P(e,.1,.85),Math.sin(T)*.75),j=P(e,.24,.38);Ue(f,R,D,j,j*.56,P(e,-1.1,1.1),.03,P(e,.4,.8))}const[q,_]=ve(129.1,-7.2);ba(n,f,e,q,_,.52)}const[u,h]=ve(i.featheryTree.s,i.featheryTree.o);On(s,f,e,u,h,4.6,2.1,.34,.74,.18,5);const[g,x]=ve(i.birdOfParadise.s,i.birdOfParadise.o);ba(n,f,e,g,x,.8);const[b,y]=oa.junctionLantern.at,z=Math.max(.14,Dc(b,y)+.055-gt(b,y));j2(t,o,b,y,oa.junctionLantern.height,z);for(const S of Yn.westStripTrees.items){const[w,M]=S.at,k=Dc(w,M);S.kind==="palm"?Un(r,n,f,e,w,M,9.4*S.scale,16,k):On(s,f,e,w,M,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,k)}for(const[S,w]of[[10,24],[32,46],[54,68],[82,95]])er(a,s,f,e,[os(S,3.65),os(w,3.65)],.55,.65,!1,0,.16,.38,Dc)}{const m=o(t.plaster),v=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,d=-41.25,u=7.75,[h,g]=He(0,0),[x,b]=He(0,-1),y=Math.hypot(x-h,b-g)||1,z=(x-h)/y,S=(b-g)/y,w=(T,E)=>{const R=Math.abs(E-T),D=[],j=Math.max(2,Math.round(R/4));for(let V=0;V<=j;V++)D.push(He(mt(T,E,V/j),u));Ra(a,f,e,D,1.04,3.65,!1,0,.1,.42,0);const W=T+.4,L=E-.4;if(L<=W)return;const U=Math.max(2,Math.round((L-W)/1.18)+1);for(let V=0;V<U;V++){const B=U>1?V/(U-1):.5,$=mt(W,L,B),O=V===0||V===U-1,Z=O?.04:P(e,0,.16),[dt,st]=He($,u+Z),kt=5.1+.55*Math.sin($*.14+.5)+.32*Math.cos($*.33)+P(e,-.28,.34),Ct=Math.max(4.35,Math.min(6.1,kt)),Ft=O?.6:P(e,.6,.7);jf(a,f,e,dt,st,Ct,Ft,z,S)}};w(-98,c-.38),w(d+.38,-11.2);{const T=He(c,u),E=He(d,u),R=E[0]-T[0],D=E[1]-T[1],j=Math.hypot(R,D)||1,W=R/j,L=D/j,N=He((c+d)*.5,u),U=gt(N[0],N[1]);for(const B of[c-.18,d+.18]){const[$,O]=He(B,u-.1),Z=gt($,O);We(m,$,O,W,L,-.18,.18,-.2,.2,Z-.16,Z+2.28),We(m,$,O,W,L,-.22,.22,-.24,.24,Z+2.28,Z+2.36)}const V=9;for(let B=0;B<V;B++){const $=mt(-j*.48,j*.48,B/V),O=mt(-j*.48,j*.48,(B+.86)/V);We(v,N[0],N[1],W,L,$,O,-.028,.028,U+.05,U+2.02)}We(v,N[0],N[1],W,L,-j*.49,j*.49,-.045,.045,U+.35,U+.47),We(v,N[0],N[1],W,L,-j*.49,j*.49,-.045,.045,U+1.56,U+1.68),We(i,N[0],N[1],W,L,j*.34,j*.46,-.06,.06,U+1.02,U+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[T,E,R,D]of M)qf(s,f,e,T,E,R,D,.34);for(const T of Yn.eastRoadTrees.items.slice(0,4)){const[E,R]=T.at;On(s,f,e,E,R,9.2*T.scale,3.1*T.scale,.22,.52,.24,5)}const[k,I]=[-100.4,-70.6];Un(r,n,f,e,k,I,11.2,18,gt(k,I)+.195);const[A,q]=He(2.6,-5.6),[_,G]=He(8.2,-4.4);Un(r,n,f,e,A,q,11.8,18),Un(r,n,f,e,_,G,10.6,16)}{const m=No.parterre.corners,[v,i,c,d]=m,u=(v[0]+i[0]+c[0]+d[0])/4,h=(v[1]+i[1]+c[1]+d[1])/4,g=i[0]-v[0],x=i[1]-v[1],b=Math.hypot(g,x)||1,y=g/b,z=x/b,S=d[0]-v[0],w=d[1]-v[1],M=Math.hypot(S,w)||1,k=S/M,I=w/M,A=b*.5,q=M*.5,_=(Vt,Yt)=>[u+y*Vt+k*Yt,h+z*Vt+I*Yt],G=No.parterre.hedge.inset,T=A-G,E=q-G;er(a,s,f,e,[_(-T,-E),_(T,-E),_(T,E),_(-T,E)],.55,.65,!0,.04,.14,.36);const[R,D]=No.parterre.fountain.centre;D2(a,f,e,R,D,No.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Vt of[-1,1])for(const Yt of[-1,1]){const H=[_(Vt*(T-1.15),Yt*(E-1.25)),_(Vt*.9,Yt*(E-1.25)),_(Vt*.9,Yt*3.8),_(Vt*(T-1.15),Yt*1.6)];er(a,s,f,e,H,.32,.44,!0,.04,.14,.38);const[it,yt]=_(Vt*(T-2),Yt*(E-2.3));l.shrub(wt(it,gt(it,yt)-.1,yt),Vt*2+Yt,.52,.55,1.68)}const[j,W]=No.parterre.nwCorner.topiaryAt,L=gt(j,W);Bt(s,wt(j,L-.14,W),wt(j,L+.55,W),.13,.1,8),Bt(a,wt(j,L+.42,W),wt(j,L+1.38,W),.56,.54,12);for(let Vt=0;Vt<18;Vt++){const Yt=Vt/18*Math.PI*2,H=L+.48+Vt%3*.32;Wr(s,f,e,wt(j,H,W),wt(Math.cos(Yt),.25,Math.sin(Yt)).normalize(),.52,.22,.12,4,.12,.34)}const[N,U]=No.parterre.nwCorner.yuccaAt;jc(s,f,e,N,U,.72);const V=.18;Ra(a,f,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),Ra(a,f,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const Vt of Yn.southEnd.plants){const[Yt,H]=Vt.at;Vt.kind==="norfolk_pine"?Df(s,a,f,e,Yt,H,13.5):Vt.kind==="fan_palm"?wa(r,n,f,e,Yt,H,Vt.scale,V):Vt.kind==="bird_of_paradise"?ba(n,f,e,Yt,H,Vt.scale*1.12,V):Un(r,n,f,e,Yt,H,9.2*Vt.scale,16,gt(Yt,H)+V)}ba(n,f,e,-47.4,32.2,1.18,V),ba(n,f,e,-48.6,33.3,1.05,V),wa(r,n,f,e,-49.7,33.6,.88,V),wa(r,n,f,e,-55.4,34.6,.86,V),jc(s,f,e,-47,32.5,.78,V);const O=No.courtyard;On(s,f,e,O.shadeTree.at[0],O.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),Un(r,n,f,e,O.officePalm.at[0],O.officePalm.at[1],10.6,16);for(const Vt of O.southPalms)wa(r,n,f,e,Vt.at[0],Vt.at[1],Vt.scale);const[Z,dt]=so.binYard.front,st=dt[0]-Z[0],kt=dt[1]-Z[1],Ct=Math.hypot(st,kt)||1,Ft=st/Ct,m0=kt/Ct,bt=-.8547,u0=.5191,g0=(Vt,Yt)=>[Z[0]+Ft*Vt+bt*Yt,Z[1]+m0*Vt+u0*Yt],Qt=gt((Z[0]+dt[0])*.5,(Z[1]+dt[1])*.5),jt=Qt+2.72;for(const[Vt,Yt]of[[3.75,.34],[10.4,-.32]]){const[H,it]=g0(Vt,Yt),[yt,at]=g0(Vt+.15,Yt*.6),[Mt,St]=g0(Vt+.3,.02),_t=wt(H,gt(H,it)-.16,it),Ot=wt(yt,Qt+1.35,at),Dt=wt(Mt,jt+.12,St);Ao(s,[_t,Ot,Dt],[.09,.068,.05],10,2)}{const[Yt,H]=g0(.25,.04);let it=wt(Yt,jt+.12,H);for(let yt=1;yt<=12;yt++){const at=mt(.25,13.85,yt/12),[Mt,St]=g0(at,.05+.08*Math.sin(at*1.1)),_t=wt(Mt,jt+.12+.07*Math.cos(at*1.4),St);Bt(s,it,_t,.042,.034,6),it=_t}}const f0=36;for(let Vt=0;Vt<f0;Vt++){const Yt=Vt/(f0-1),H=mt(.28,13.82,Yt),[it,yt]=g0(H,.1+.07*Math.sin(H*1.35)),at=Math.exp(-Math.pow((H-4.8)/2.6,2))*.14,Mt=.8+.15*Math.sin(H*.85+.3)+.1*Math.cos(H*1.95-.6)+at+P(e,-.05,.05),St=Math.max(.62,Math.min(1.12,Mt)),_t=P(e,.44,.62);xa(a,it+bt*.06,jt+St*.36,yt+u0*.06,.34,St*.42,.34,8,5);for(let Dt=0;Dt<32;Dt++){const Zt=Dt*2.39996+e()*.45,Xt=P(e,-.12,.96),i0=Math.cos(Xt),t0=wt(Math.cos(Zt)*i0,Math.sin(Xt),Math.sin(Zt)*i0),j0=P(e,-.34,.34),a0=P(e,-.32,_t*.82),Kt=P(e,.02,St*.92),b0=wt(it+Ft*j0+bt*a0,jt+Kt,yt+m0*j0+u0*a0),B0=Dt%6===0,R0=B0?P(e,.12,.17):P(e,.14,.2);Ue(f,b0,t0,R0,R0*P(e,.62,.78),P(e,-1.3,1.3),R0*.13,B0?P(e,1.06,1.44):P(e,.22,.62))}const Ot=.44+.08*Math.sin(H*1.4+.9)+P(e,-.05,.06);for(let Dt=0;Dt<16;Dt++){const Zt=(Dt+P(e,.05,.95))/16,Xt=-Zt*Ot,i0=mt(.4,.16,Zt)+P(e,-.05,.07),t0=P(e,-.26,.26),j0=wt(it+Ft*t0+bt*i0,jt+.14+Xt,yt+m0*t0+u0*i0),a0=wt(bt*P(e,.32,.78)+Ft*P(e,-.45,.45),P(e,-.96,-.22),u0*P(e,.32,.78)+m0*P(e,-.45,.45)),Kt=Dt%6===1,b0=Kt?P(e,.11,.16):P(e,.13,.19);Ue(f,j0,a0,b0,b0*P(e,.6,.76),P(e,-1.1,1.1),b0*.13,Kt?P(e,1.06,1.44):P(e,.22,.6))}for(let Dt=0;Dt<7;Dt++){const Zt=(Dt+.5)/7,Xt=wt(it-bt*P(e,.18,.36)+Ft*P(e,-.22,.22),jt+.14-Zt*.36,yt-u0*P(e,.18,.36)+m0*P(e,-.22,.22)),i0=wt(-bt*.55+Ft*P(e,-.35,.35),P(e,-.75,.15),-u0*.55+m0*P(e,-.35,.35)),t0=Dt===0,j0=P(e,.13,.19);Ue(f,Xt,i0,j0,j0*.68,P(e,-1,1),j0*.12,t0?P(e,1.08,1.42):P(e,.24,.56))}}const e0=so.binStoreDetails.front.shrub;er(a,s,f,e,[g0(e0.from,.48),g0(e0.to,.48)],e0.depth,e0.height,!1,0,.12,.34);const $t=so.binStoreDetails.front.planter,[c0,A0]=g0($t.t,.375);l.shrub(wt(c0,Qt+.42,A0),9.1,$t.plantHeight,.42,1.24)}{const[m,v]=Co.barriers;W2(t,o,m.pivot,m.restPost,0),m.bollard&&R2(t,o,m.bollard[0],m.bollard[1],.87),W2(t,o,v.pivot,v.restPost,68);const[i,c]=Zo.lantern.at;j2(t,o,i,c,3.55,.05);{const $t=Hn.frame.origin,c0=Hn.frame.toward,A0=Z0($t,[c0[0]-$t[0],c0[1]-$t[1]]),Vt=(Yt,H)=>rt(A0,Yt,1.25);Ra(a,f,e,[Vt(.85),Vt(3.55),Vt(6.2)],.54,.72,!1,.58,.14,.38,0)}{const $t=Zo.juanGrisMouth.planter,[c0,A0]=$t.at,Vt=gt(c0,A0);l.climber(wt(c0,Vt+$t.height-.12,A0),wt(c0-.15,Vt+1.05,A0-.1),wt(c0-.42,Vt+1.78,A0-.2),1.26);for(let Yt=0;Yt<26;Yt++){const H=Yt/26,it=wt(c0-H*.48+P(e,-.18,.18),Vt+$t.height+.16+H*1.18,A0-H*.22+P(e,-.12,.18)),yt=wt(P(e,-.6,.6),P(e,-.35,.75),P(e,.2,.9)),at=Yt%4===0,Mt=at?P(e,.11,.16):P(e,.12,.18);Ue(f,it,yt,Mt,Mt*.68,P(e,-1.1,1.1),.02,at?P(e,1.06,1.44):P(e,.24,.58))}}{On(s,f,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const $t=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[c0,A0]=Zo.juanGrisMouth.plaque.face;for(let Yt=0;Yt+1<$t.length;Yt++){const H=$t[Yt],it=$t[Yt+1],yt=4;for(let at=0;at<yt;at++){const Mt=(at+.5)/yt,St=mt(H[0],it[0],Mt)-c0*.14,_t=mt(H[1],it[1],Mt)-A0*.14,Ot=gt(St,_t)+1.96;xa(a,St,Ot+.18,_t,.28,.22,.28,7,4);for(let Dt=0;Dt<19;Dt++){const Zt=Dt%4===0,Xt=wt(St+P(e,-.35,.35)+c0*P(e,-.22,.28),Ot+P(e,-.22,.52),_t+P(e,-.35,.35)+A0*P(e,-.22,.28)),i0=wt(c0*P(e,-.2,.85)+P(e,-.4,.4),P(e,-.45,.85),A0*P(e,-.2,.85)+P(e,-.4,.4)),t0=Zt?P(e,.12,.17):P(e,.13,.2);Ue(f,Xt,i0,t0,t0*.7,P(e,-1.2,1.2),t0*.12,Zt?P(e,1.06,1.44):P(e,.22,.6))}}}const Vt=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Yt,H,it]of Vt)Un(r,n,f,e,Yt,H,it,16);On(s,f,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),On(s,f,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,u=.22;for(const $t of Zo.planting){const[c0,A0]=$t.at;$t.kind==="bird_of_paradise"?ba(n,f,e,c0,A0,$t.scale,d):$t.kind==="cycad"?wa(r,n,f,e,c0,A0,$t.scale*.65,d):$t.kind==="feathery_tree"?On(s,f,e,c0,A0,5.4*$t.scale,2.3*$t.scale,.32,.68,.17,4,gt(c0,A0)+d):$t.kind==="bougainvillea"&&l.shrub(wt(c0,gt(c0,A0)+u-.04,A0),c0,1.2*$t.scale,.85*$t.scale,1.28)}{const $t=sl.surfaces.find(Yt=>Yt.id==="picasso-entry-planter"),c0=($t==null?void 0:$t.outline)??[],A0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Vt=o(t.base.bark);for(const[Yt,H,it]of A0){const yt=gt(Yt,H)+u;xa(Vt,Yt,yt+.02,H,it*.92,.075,it*.92,8,4),xa(a,Yt,yt+it*.32,H,it*.72,it*.42,it*.72,8,5);for(let at=0;at<22;at++){const Mt=at*2.39996+e()*.5,St=it*P(e,.1,.95),_t=yt+P(e,.05,it*.88),Ot=wt(Yt+Math.cos(Mt)*St,_t,H+Math.sin(Mt)*St),Dt=wt(Math.cos(Mt)*P(e,.35,.95),P(e,.25,.95),Math.sin(Mt)*P(e,.35,.95)),Zt=at%5===0,Xt=Zt?P(e,.09,.14):P(e,.11,.18);Ue(f,Ot,Dt,Xt,Xt*.72,P(e,-1.1,1.1),.02,Zt?P(e,1.08,1.44):P(e,.16,.56))}}for(const[Yt,H]of c0){const it=mt(Yt,-112,.28),yt=mt(H,-64.3,.28);if(Math.hypot(it- -111.8,yt- -64.1)<.42)continue;const at=gt(it,yt)+u;for(let Mt=0;Mt<8;Mt++){const St=Mt*2.39996+e()*.4,_t=wt(it+Math.cos(St)*.14,at+P(e,.04,.18),yt+Math.sin(St)*.14),Ot=wt(Math.cos(St)*.7,P(e,.3,.9),Math.sin(St)*.7),Dt=P(e,.1,.16);Ue(f,_t,Ot,Dt,Dt*.7,P(e,-1,1),.018,Mt===0?P(e,1.1,1.42):P(e,.18,.54))}}}for(const $t of wl)Rf(t,o,$t);const[h,g]=Co.southRow.points,x=Z0(h,[g[0]-h[0],g[1]-h[1]]),[b,y]=rt(x,6.35,2.05);Ff(t,o,b,y,-x.cx,-x.cz);const[z,S]=rt(x,-1.55,1.85);R2(t,o,z,S,.87);const[w,M]=No.parterre.nwCorner.benchAt;Cf(t,o,w,M,-.85,.52);const[k,I]=No.parterre.nwCorner.signAt;Lf(t,o,k,I,-.52,-.85);const[A,q]=so.binYard.front,_=q[0]-A[0],G=q[1]-A[1],T=Math.hypot(_,G)||1,E=_/T,R=G/T,D=so.frame.east,j=gt((A[0]+q[0])*.5,(A[1]+q[1])*.5)+.02,W=so.binStoreDetails.containers,[L,N,U]=W.size;for(let $t=0;$t<W.count;$t++){const c0=mt(W.from,W.to,$t/Math.max(1,W.count-1)),A0=A[0]+E*c0+D[0]*W.inward,Vt=A[1]+R*c0+D[1]*W.inward;or(t.yellowBin,t,o,A0,Vt,E,R,L,N,U,j)}{const $t=o(t.base.ironBlack),c0=o(t.base.ceramicWhite),A0=so.binStoreDetails.inside.lantern,Vt=-11.5+A0.fromNorthWall,[Yt,H]=He(Vt,-.14),[it,yt]=He(Vt,-.14-A0.out),at=Math.min(j+A0.y,j+2.35);We($t,Yt,H,E,R,-.05,.05,-.02,.02,at-.34,at+.08),Bt($t,wt(Yt,at,H),wt(it,at,yt),.018,.016,6),Bt($t,wt(Yt,at-.3,H),wt(mt(Yt,it,.72),at,mt(H,yt,.72)),.013,.012,5),Bt($t,wt(it,at,yt),wt(it,at+.08,yt),.04,.1,6),Bt(c0,wt(it,at+.08,yt),wt(it,at+.32,yt),.1,.15,6),Bt($t,wt(it,at+.32,yt),wt(it,at+.48,yt),.19,.02,6)}const V=[-34.24,9.81],B=[-5.33,43.75],$=Math.hypot(B[0]-V[0],B[1]-V[1])||1,O=(B[0]-V[0])/$,Z=(B[1]-V[1])/$,dt=-Z,st=O,kt=($t,c0)=>[V[0]+O*$t+dt*c0,V[1]+Z*$t+st*c0];for(const $t of[17.4,19.3]){const[c0,A0]=kt($t,1.05);Wf(t,o,c0,A0,dt,st)}const[Ct,Ft]=kt(21.4,1);or(t.disabledBlue,t,o,Ct,Ft,O,Z,1.32,1.04,1.44);const[m0,bt]=kt(23.1,1);or(t.yellowBin,t,o,m0,bt,O,Z,1.32,1.04,1.44);const[u0,g0,Qt]=u1.containers.size,jt=Math.atan2(49.6-48.9,-6.6- -8),f0=Math.cos(jt),e0=Math.sin(jt);for(const[$t,c0]of u1.containers.centres)or(t.greyBin,t,o,$t,c0,f0,e0,u0,g0,Qt);{const[$t,c0]=oi,A0=gt($t,c0),Vt=o(t.blueBollard),Yt=o(t.base.ironBlack);Cr(Yt,$t,A0,c0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const H=.78,it=.136;Cr(Vt,$t,A0,c0,[[it,.015],[it,H*.36],[it,H*.52],[it,H*.64],[it,H*.8],[it,H-.048],[it*.94,H-.024],[it*.72,H-.008],[it*.36,H],[0,H+.004]],20,1,H);const yt=rs.eastTerrace.ring,at=yt[3],Mt=yt[4],St=Mt[0]-at[0],_t=Mt[1]-at[1],Ot=Math.hypot(St,_t)||1,Dt=St/Ot,Zt=_t/Ot,Xt=-Zt,i0=Dt,t0=(gt(at[0],at[1])+gt(Mt[0],Mt[1]))*.5,j0=t0+3.6,a0=[.81,.84,.87,.9,.93,.955,.98];for(let G0=0;G0<a0.length;G0++){const N0=a0[G0],ft=at[0]+St*N0+Xt*1.45,At=at[1]+_t*N0+i0*1.45,Nt=wt(ft,j0+P(e,.05,.28),At),p0=P(e,.85,1.55),n0=P(e,.25,.82),q0=P(e,-.4,.4),re=wt(ft+Xt*p0*.52+Dt*q0*.5,Nt.y-n0*.32,At+i0*p0*.52+Zt*q0*.5),xe=wt(ft+Xt*p0+Dt*q0,Math.max(t0+2.65,Nt.y-n0),At+i0*p0+Zt*q0);Ao(s,[Nt,re,xe],[.016,.01,.005],6,2);for(let ae=0;ae<18;ae++){const L0=.16+.84*(ae/17),W0=L0<.5?Nt.clone().lerp(re,L0*2):re.clone().lerp(xe,(L0-.5)*2),pe=ae%2===0?1:-1,fe=wt(Xt*P(e,.45,.9)+Dt*pe*P(e,.25,.72),P(e,-.75,.15),i0*P(e,.45,.9)+Zt*pe*P(e,.25,.72)),Se=P(e,.12,.19);Ue(f,W0,fe,Se,Se*P(e,.24,.34),P(e,-.9,.9),.014,P(e,.34,.68))}}{const G0=at[0]+St*.68-Xt*2.8,N0=at[1]+_t*.68-i0*2.8;On(s,f,e,G0,N0,7.6,2.5,.1,.34,.24,5)}const Kt=Xc.points,b0=Kt[1],B0=Kt[2],R0=B0[0]-b0[0],se=B0[1]-b0[1],O0=Math.hypot(R0,se)||1,d0=R0/O0,w0=se/O0,z0=w0,y0=-d0,T0=1.95;for(let G0=0;G0<12;G0++){const N0=mt(.42,.94,G0/11),ft=b0[0]+R0*N0-z0*.48,At=b0[1]+se*N0-y0*.48,p0=gt(ft,At)+T0,n0=P(e,.32,.86),q0=wt(ft+z0*.26,p0+n0*.55,At+y0*.26);Bt(s,wt(ft,p0-.5,At),q0,.022,.01,5);for(let re=0;re<14;re++){const xe=re*2.39996+e()*.5,ae=wt(ft+d0*P(e,-.35,.35)+z0*P(e,-.05,.42),p0+P(e,-.04,n0),At+w0*P(e,-.35,.35)+y0*P(e,-.05,.42)),L0=wt(z0*P(e,.2,.85)+d0*Math.cos(xe)*.55,P(e,.15,.95),y0*P(e,.2,.85)+w0*Math.cos(xe)*.55),W0=re===0&&G0%2===0,pe=P(e,.11,.18);Ue(f,ae,L0,pe,pe*P(e,.42,.64),P(e,-1,1),.018,W0?P(e,1.08,1.42):P(e,.18,.58))}}}}}function Vf(t,o){const e=new uo;e.name="X3";const s=If(t),r=new Map;function n(a){let f=r.get(a);return f||(f=new F0,r.set(a,f)),f}Sf(s,n,o),Mf(s,n),Nf(s,n);for(const[a,f]of r){if(f.vertexCount===0)continue;const l=new K0(f.build(),a);l.receiveShadow=!0,l.castShadow=a!==o&&a!==s.asphalt&&a!==s.asphaltStripe&&a!==s.disabledBlue&&a!==s.laneConcrete&&a!==s.gravel&&a!==s.sea&&a!==s.castIronGrate&&a.name!=="x3-plaster-clean",l.name="X3-"+(a.name||"mesh"),e.add(l)}return e}function Bf(t,o){const e=s0(2446),s=o(t.bark),r=o(E0({key:"e1-garden",params:{side:xo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),n=Jr(e,.65,(i,c,d,u,h)=>Bt(s,i,c,d,u,h),(i,c,d,u,h,g,x)=>{const b=new tt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(u*.5),y=i.clone().add(new tt(Math.cos(c)*d,h-g,Math.sin(c)*d)),z=i.clone().lerp(y,.48);z.y+=g*.26,r.seed=x,r.quad(ze(i),ze(z.clone().add(b)),ze(y),ze(z.sub(b)))}),{pollardedTree:a,floweringShrub:f,lantern:l}=oa.furtherNorthLawn,p=Q0(a.s,a.o,ue+1.78);Bt(s,Q0(a.s,a.o,ue),p,.21,.16,9);for(let i=0;i<7;i++){const c=Q0(a.s+.48*Math.cos(i*2.4),a.o+.46*Math.sin(i*2.4),ue+2.25+e()*.44);Bt(s,p,c,.11,.064,8),n.shrub(c,i,.42,.21)}n.shrub(Q0(f.s,f.o,ue),f.s,f.height,f.radius,1.2);for(const i of[-1,1])n.climber(Q0(104.2+i*.83,-4.35,ue),Q0(104.2+i*.76,-4.38,1.43),Q0(104.2+i*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);Bt(m,Q0(l.s,l.o,ue),Q0(l.s,l.o,l.height+ue),.048,.033,10),Bt(m,Q0(l.s,l.o,l.height+ue),Q0(l.s,l.o,l.height+ue+.08),.09,.2,8),Bt(o(t.ceramicWhite),Q0(l.s,l.o,l.height+ue+.08),Q0(l.s,l.o,l.height+ue+.35),.15,.21,8),Bt(m,Q0(l.s,l.o,l.height+ue+.35),Q0(l.s,l.o,l.height+ue+.55),.26,.017,8);const v=o(t.timberGreen);for(const i of oa.candelabraCacti.items){const c=Q0(i.s,i.o,.88);Bt(s,Q0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let d=0;d<22;d++){const u=d*2.4,h=(.12+.32*e())*i.spread,g=i.s+Math.cos(u)*h,x=i.o+Math.sin(u)*h*.68,b=Q0(g,x,1.5+e()*.61),y=Q0(g,x,i.height-.9*e());Bt(v,c,b,.105,.086,6),Bt(v,b,y,.091,.045,6);const z=Q0(g+.19*Math.cos(u),x+.19*Math.sin(u),b.y+.35);Bt(v,b,z,.071,.056,6),Bt(v,z,Q0(g+.19*Math.cos(u),x+.19*Math.sin(u),y.y-.26),.055,.027,6)}}return n}function $f(t,o){const e=new uo;e.name="E1";const s=new Map;function r(d){return s.has(d)||s.set(d,new F0),s.get(d)}function n(d,u,h){const[g,x]=ve(d,u);return[g,h,x]}function a(d,u,h,g,x,b,y,z=y){To(r(d),[n(u,g,y),n(u,x,y),n(h,x,z),n(h,g,z)],0,b)}const f=r(o),l=[[qa,0],[qa+.5,-.012],[90.8,-.012],[93.1,ue-.014],[Na,ue-.014]];for(let d=1;d<l.length;d++){const[u,h]=l[d-1],[g,x]=l[d];f.quad(n(u,-6,0),n(u,-5,h),n(g,-5,x),n(g,-6,0)),f.quad(n(u,-5,h),n(u,2,h),n(g,2,x),n(g,-5,x)),f.quad(n(u,2,h),n(u,3,0),n(g,3,0),n(g,2,x))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=nh();a(p,qa,s1,-.95,.95,-.4,0),a(p,s1,g1,a1,.95,-.4,0,ue);for(const[d,u]of[s1,Xs[1],Xs[0]].entries()){const h=[Xs[1],Xs[0],g1][d],g=Sa((u+h)/2,-.4);a(t.stucco,u,h,-.95,a1,-.4,g-.032);const x=d===2?h:h-.085;a(p,u,x,-.95,a1,g-.032,g),x<h&&a(t.junctionStone,x,h,-.95,a1,g-.032,g)}a(p,g1,96.6,-.95,.95,-.4,ue),a(p,94.6,96.6,-2,-.95,-.4,ue),a(p,96.6,Na,-.95,.95,-.4,ue),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,ue);const m=fc.gardenWall;a(t.stucco,...ya(m.s),-4.76,-4.54,-.4,ue+m.heightStart,ue+m.heightEnd),a(t.stucco,...ya(m.s),-4.23,-4.07,-.4,ue+.15,ue+.38),a(t.stucco,qa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Sa(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let u=0;u<8;u++)a(t.timber,d-.45+u*.114,d-.344+u*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const u=m.door.s-.575+d*.048,h=g=>Math.sqrt(Math.max(0,g*g-(u+.024-m.door.s)**2));a(t.painted,u,u+.048,-4.55,-4.46,ue,ue+1.58+h(.58)),Math.abs(u+.024-m.door.s)<.46&&a(t.timberDark,u,u+.047,-4.47,-4.44,ue,ue+1.49+h(.46))}const v=Bf(t,r);for(const d of Mi.planters){const[u,h]=d.s;if(u<71||h>Na)continue;const[g,x]=[...d.o].sort((z,S)=>z-S),b=z=>Math.max(Sa(z,g),Sa(z,x),Sa(z,.5))+d.height,y=[u,s1,...Xs.slice().reverse(),h].filter(z=>z>=u&&z<=h);for(let z=1;z<y.length;z++){const S=y[z-1],w=y[z];a(t.painted,S,w,g,x,-.4,b(S),b(w));const M=Math.min(.055,(x-g)*.2);a(t.soil,S+.025,w-.025,g+M,x-M,-.38,b(S)+.006,b(w)+.006);const k=d.height>.3||d.id==="cervantes-alberto-corner-bed";k&&d.coping!=="brick"&&a(t.foliageCore,S+.008,w-.008,g+.074,x-.074,Math.min(b(S),b(w)),b(S)+.89,b(w)+.89);const I=Math.ceil((w-S)/.5);for(let A=0;A<I;A++){const q=(A+.5)/I,_=S+(w-S)*q,G=Q0(_,(g+x)/2,b(S)*(1-q)+b(w)*q);v.shrub(G,_,d.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(x-g)*.4),k?0:1.25)}}d.coping==="brick"&&a(t.terracotta,u,h,g-.015,g+.135,b(u),b(u)+.038)}const i=fc.seatPillar;a(t.stucco,...ya(i.s),-1.8,-.95,-.4,ue+i.seatHeight),a(t.stucco,...ya(i.s),-1.8,-1.37,ue+i.seatHeight,ue+i.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,ue+i.pillarHeight,ue+i.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,ue+.54,ue+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,ue+.57,ue+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,ue+1.15,ue+1.36);const c=fc.brickSteps;for(let d=0;d<c.risers;d++){const u=-.95-d*.28,h=ue+c.totalRise*(d+1)/c.risers;a(t.painted,...ya(c.s),u-.28,u,-.4,h-.036);for(let g=0;g<6;g++){const x=c.s[0]+g*.126;a(t.terracotta,x,x+.124,u-.28,u+.015,h-.036,h)}}a(t.terracotta,...ya(c.s),-2.18,-1.79,-.4,ue+c.totalRise);for(const[d,u]of s){const h=new K0(u.build(),d);h.receiveShadow=!0,h.castShadow=d!==o,h.name="E1-"+d.name,e.add(h)}return e.add(Vf(t,o)),e}function ya(t){return[t[0],t[1]]}function Uf({x0:t,x1:o,z0:e,z1:s}){const[r,n]=ve(71.7,-6),[a,f]=ve(123,-6),[l,p]=ve(123,3),[m,v]=ve(71.7,3),i=Math.min(s,Io.z1),c=new Kn([[t,-s],[t,-e],[-118,-e],[a,-f],[r,-n],[m,-v],[l,-p],[-84,-34],[-84,-i],[o,-i],[o,-s]].map(([d,u])=>new qe(d,u)));return new e5(c).rotateX(-Math.PI/2)}function Of(t){const o=new uo;o.name="D2";const e=E0({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function r(x){return s.has(x)||s.set(x,new F0),s.get(x)}function n(x,b,y=bs(x)){const[z,S]=Js(x,b);return[z,y,S]}const a=[[-70,2],[-2,2],[...xs(...ve(2,-1.03))],[...xs(...ve(2,1.03))],[2,6.49],[44,6.49],[...xs(...Fn(0,-1))],[...xs(...Fn(0,1))],[...xs(...Fn(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[b,y]=a[x-1],[z,S]=a[x];r(e).quadUV(n(b,-2.4),n(z,-2.4),n(z,S),n(b,y),[b,-2.4],[z,-2.4],[z,S],[b,y]),r(t.stucco).quad(n(b,y),n(z,S),n(z,S,0),n(b,y,0))}function f(x,b,y,z,S,w,M){const[k,I]=Js((b+y)/2,(z+S)/2);r(x).obox(k,I,Ar.ax,Ar.az,y-b,S-z,w,M)}for(let x=-70;x<105;x++){const b=bs(x);f(t.painted,x,x+1,-2.46,-2.19,0,b+.12),f(t.stucco,x,x+1,-2.65,-2.4,b+.1,b+.42),f(t.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),b+.4,b+1.96+.05*Math.sin(x))}const l=s0(2269),p=new _i(new Ko(1,1),t.foliageCore,352),m=new o5;for(let x=0;x<16;x++){const b=-64+x*11+l()*3,y=6+l()*5;f(t.bark,b-.17,b+.17,-5.78,-5.44,0,y);for(let z=0;z<22;z++){const S=z*2.4,[w,M]=Js(b+Math.min(2.4,z*.23)*Math.sin(S),-5.6+Math.min(2.4,z*.23)*Math.cos(S));m.position.set(w,y-1.6+l()*3.6,M),m.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),m.rotation.set(.22*l(),S,.33*l()),m.updateMatrix(),p.setMatrixAt(x*22+z,m.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[x,b]of[[-160,-24],[50,180]])r(t.lawn).quad(n(x,-35,-.12),n(b,-35,-.12),n(b,48,-.12),n(x,48,-.12));for(const[x,b]of[[-70,-2],[51,105]])r(t.lawn).quad(n(x,2),n(b,2),n(b,6.5),n(x,6.5));for(const x of[-69,103])f(t.lawn,x-1,x+1,2,14,0,.78),f(t.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const b=bs(x);if(f(t.painted,x,x+1,6.46,6.58,0,b+.1),x>=3&&x<40){const y=z=>bs(z)-.23*ao((35.5-z)/16,0,1);To(r(t.lawn),[n(x,6.58,b+.04),n(x+1,6.58,bs(x+1)+.04),n(x+1,9.1,y(x+1)),n(x,9.1,y(x))],0,0)}}for(const[x,b]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=xs(x,b),z=6.78,S=bs(y);f(t.stucco,y-.14,y+.14,z-.14,z+.14,S-.04,S+.052);const w=(M,k,I,A)=>f(M,y-k,y+k,z-k,z+k,S+I,S+A);w(t.ironBlack,.1,0,.29),w(t.ironBlack,.049,.27,2.65),w(t.ironBlack,.17,2.65,2.72),w(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const k of[-.14,.14])f(t.ironBlack,y+M-.013,y+M+.013,z+k-.013,z+k+.013,S+2.72,S+3.09);w(t.ironBlack,.2,3.09,3.15),w(t.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const b=(k,I,A)=>{const[q,_]=ve(k,I*x);return[q,A,_]},y=x<0?-2:2,z=b(2,1.08,.87),S=b(6.4,1.1,.94),w=n(y,6.49,.89),M=n(y,2,.87);if(x>0){const k=b(6.4,2.22,.938);To(r(t.lawn),[z,w,k,S],0,0)}else To(r(t.lawn),[M,z,S,w],0,0)}const[v,i]=hs,c=r(Vl());function d(x,b,y=Ml(x,b)){const[z,S]=Fn(x,b);return[z,y,S]}const u=r(t.painted),h=r(Ni()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<g.length;x++){const b=g[x-1],y=g[x],z=_r(b),S=_r(y);if(c.quadUV(d(z,b),d(S,y),d(i,y),d(i,b),[z,b],[S,y],[i,y],[i,b]),y<=3.6){const w=(M,k)=>d(M,k,.88-.001*M);h.quad(w(Oa,b),w(Oa,y),w(S,y),x===1?w(S,y):w(z,b))}for(const[w,M]of[[z-.1,S-.1],[i,i]]){const k=(I,A)=>d(I,A,.93);u.quad(k(w,b),k(M,y),k(M+.1,y),k(w+.1,b)),u.quad(d(w,b,0),d(M,y,0),k(M,y),k(w,b)),u.quad(k(w+.1,b),k(M+.1,y),d(M+.1,y,0),d(w+.1,b,0)),x===1&&u.quad(d(w,b,0),k(w,b),k(w+.1,b),d(w+.1,b,0)),x===g.length-1&&u.quad(k(M,y),d(M,y,0),d(M+.1,y,0),k(M+.1,y))}}To(r(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),To(r(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(v-.1,5.3,.83),d(v-.1,3.6,.83)],0,0),r(t.stucco).quad(d(v,5.3),d(v,5.3,0),d(i,5.3,0),d(i,5.3)),h.quad(d(0,3.6,.88),d(0,3.6,0),d(v-.1,3.6,0),d(v-.1,3.6,.88)),h.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,b]of s){const y=new K0(b.build(),x);y.name="D2-"+x.name,y.receiveShadow=!0,y.castShadow=x!==e&&b!==c,o.add(y)}return o}function Hf(t,o,e,s){const r=t.outline,n=r.length;function a(x,b){return r.map(([y,z],S)=>{const w=r[(S+n-1)%n],M=r[(S+1)%n],[k,I]=ns(y-x*Math.sign(M[1]-w[1]),z+x*Math.sign(M[0]-w[0]));return[k,b,I]})}const f=t.height,l=t.wall,p=f-.052,m=a(.012,0),v=a(.012,f-.04),i=a(0,f-.04),c=a(0,f),d=a(l,f),u=a(l,p);function h(x,b,y){for(let z=0;z<n;z++){const S=(z+1)%n;x.quad(b[z],y[z],y[S],b[S])}}h(o,m,v),h(e,v,i),h(e,i,c),h(e,c,d),h(o,d,u);function g(x,b,y){const z=b.map(S=>x.vertex(S,[0,y,0],S[0],S[2]));for(const[S,w,M]of Cs.triangulateShape(b.map(([k,,I])=>new qe(k,I)),[]))x.tri(z[S],z[y>0?M:w],z[y>0?w:M])}return g(s,u,1),g(o,m,-1),p}function Yf(t,o,e,s){const{width:r,bottom:n,height:a,projection:f,bars:l,mid:p,frame:m}=t;function v(u,h,g,x,b,y,z){const S=(w,M)=>{const[k,I]=rt(m,p+w,-M);return[k,z,I]};To(u,[S(h,b),S(h,x),S(g,x),S(g,b)],z-y)}const i=r/2,c=f,d=n+a;v(s,-i-.07,i+.07,0,c+.035,n-.055,n),v(o,-i,i,0,.038,n,d);for(const u of[-i,0,i])v(o,u-.025,u+.025,.038,.073,n,d);for(let u=n+.045;u<d-.05;u+=.088)for(const h of[-1,1]){const g=h*i/2;v(o,g-i/2+.028,g+i/2-.028,.038,.06,u,u+.078)}for(let u=0;u<l;u++){const h=-i+u*r/(l-1);v(e,h-.012,h+.012,c-.012,c+.012,n,d)}for(const u of[-1,1]){const h=u*i;v(e,h-.012,h+.012,c/2-.012,c/2+.012,n,d);for(const g of[n+.04,n+.48,d-.1])v(e,h-.016,h+.016,.065,c-.012,g,g+.03)}for(const u of[n+.04,n+.48,d-.1])v(e,-i-.025,i+.025,c+.012,c+.04,u,u+.03)}function Xf(t,o){const e=new uo;e.name="MP2";const s=new Map;function r(m){return s.has(m)||s.set(m,new F0),s.get(m)}const n=new F0,a=r("bark");function f(m,v,i,c,d,u,h){const g=new tt(Math.cos(v),0,Math.sin(v)),x=new tt(-g.z,0,g.x);n.seed=h;const b=(y,z)=>ze(m.clone().addScaledVector(g,i*y).addScaledVector(x,c*z).add(new tt(0,d*y-u*y*y-.26*c*Math.abs(z),0)));for(const y of[-1,1])n.quad(b(0,0),b(.48,0),b(.48,y),b(0,y*.03)),n.quad(b(.48,0),b(1,0),b(1,y*.035),b(.48,y))}for(const m of V5){const v=Hf(m,r("stucco"),r("coping"),r("soilMound")),i=m.planting;for(let c=0,d=i.along[0];d<=i.along[1]+1e-6;d+=i.spacing,c++){const u=s0(Jn(m.id+"-"+c)),[h,g]=ns(d,i.across),x=new tt(h,v-.009,g);if(i.kind==="mixed"&&c%2)for(let b=0;b<30;b++)f(x,b*2.4,.09+.16*u(),.012+.015*u(),.34+.37*u(),.075+.22*u(),.35+.35*u());else{const b=Jr(u,o,(z,S,w,M,k)=>Bt(a,z,S,w,M,k),f),y=i.scale*(m.id==="south-lane-right-far-bed"&&c===0?.42:.68);b.shrub(x,u()*6.28,i.scale*i.heightScale*(.93+.16*u()),y)}}}for(const m of bl)Yf(m,r("timberDark"),r("ironBlack"),r("terracotta"));const l=E0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=xo;function p(m,v,i){const c=new K0(v.build(),i);c.name="MP2-"+m,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",n,l);for(const[m,v]of s)p(m,v,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof K0&&m.geometry.dispose();l.dispose()},e}const ah=t=>{const o=Rh.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},Vi=t=>{const o=ah(t),e=o.outline;return o.hard?e:Wh(e,!0,o.corners??.3,o.corners??.3)},C2=t=>[...t,t[0]],nc=ah("middle-pool-north-path"),Bi=nc.lines.map(t=>al(t)),$i=nc.width/2,Zf=jh(Bi.map(t=>rl(t,$i)),nc.joins,.2),Kf=Zc.difference([C2(Vi("middle-pool-north-lawn"))],[C2(Ci)]).map(t=>t.map(o=>o.slice(0,-1))),Jf=Vi("middle-pool-north-garden"),Qf=Vi("middle-pool-north-front-patio"),tp=(t,o)=>Bi.some(e=>nn(t,o,e)<$i-.12),Os=E1.terraces.find(t=>t.id==="middle-pool-north-terrace"),gn={ring:Os.outline,level:Os.rise,wall:Os.outline.slice(0,Os.planting.edges.length+1),wallHeight:Os.face.height,wallThickness:Os.face.thickness};function ep(t,o,e){const s=[];let r=0;return t.forEach((n,a)=>{a&&(r+=Math.hypot(n[0]-t[a-1][0],n[1]-t[a-1][1])),r>=o&&r<=e&&s.push(n)}),s}function rh(t,o){const e=xr(t,o),s=xr(t,-o);return e[e.length>>1][1]<s[s.length>>1][1]?e:s}const op=nc.edges.filter(t=>t.kind==="hedge").map(t=>({line:rh(ep(Bi[t.line],t.span[0],t.span[1]),$i+t.width/2),height:t.height,depth:t.width})),np={line:rh(gn.wall,Os.planting.inset),height:gn.wallHeight+.45,depth:.8},sp=[...op,np].flatMap(({line:t,height:o,depth:e})=>{const s=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((n,a)=>a%s===0||a===t.length-1);return r.slice(1).map((n,a)=>{const f=r[a],l=Math.hypot(n[0]-f[0],n[1]-f[1]),p=(n[0]-f[0])/l*.15,m=(n[1]-f[1])/l*.15,v=a===0?0:1,i=a===r.length-2?0:1;return{from:[f[0]-p*v,f[1]-m*v],to:[n[0]+p*i,n[1]+m*i],height:o,depth:e}})}),sc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function ac(t){const[[o,e],[s,r]]=t.front,n=Math.hypot(s-o,r-e),a=(s-o)/n,f=(r-e)/n,l="mirror"in t&&t.mirror?-1:1;return([p,m])=>[o+a*p-f*m*l,e+f*p+a*m*l]}const ap=[...sp,...sc.sides.flatMap(t=>{const o=ac(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],rp=sc.sides.flatMap(t=>{const o=ac(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),cp=sc.sides.flatMap(t=>{const o=ac(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function ip(t){const o=new uo;o.name="MP1-patios";const e=new F0,s=new F0,r=new F0,n=new F0,a=new F0,f=new F0,l=new F0,p=new F0;for(const[x,...b]of Kf)r.horizontal(x,.012,!0,void 0,b);r.horizontal(Jf,.012),e.horizontal(Qf,.022);for(const[x,...b]of Zf)s.horizontal(x,.022,!0,void 0,b);n.horizontal(gn.ring,gn.level),gn.ring.forEach(([x,b],y)=>{const[z,S]=gn.ring[(y+1)%gn.ring.length],w=gn.level;a.quad([x,0,b],[x,w,b],[z,w,S],[z,0,S]),a.quad([z,0,S],[z,w,S],[x,w,b],[x,0,b])});const m=gn.wall,v=xr(m,gn.wallThickness),i=xr(m,-gn.wallThickness),c=v[2][1]<i[2][1]?v:i;ha(a,m.map((x,b)=>({left:c===v?c[b]:x,right:c===v?x:c[b],base:0,top:gn.wallHeight})));for(const x of sc.sides){const b=ac(x),y=x.level;for(const z of x.patios){const S=z.ring.map(b);(z.paving==="stone"?s:e).horizontal(S,y),y>.1&&S.forEach(([w,M],k)=>{const[I,A]=S[(k+1)%S.length];a.quad([w,0,M],[w,y,M],[I,y,A],[I,0,A]),a.quad([I,0,A],[I,y,A],[w,y,M],[w,0,M])})}for(const z of x.lawns)r.horizontal(z.map(b),y-.008);"path"in x&&s.horizontal(rl(al(x.path),x.pathWidth/2),y+.004);for(const z of x.walls){const S=z.points.map(b),w=z.thickness/2;ha(a,S.map(([M,k],I)=>{const[A,q]=S[Math.max(0,I-1)],[_,G]=S[Math.min(S.length-1,I+1)],T=Math.hypot(_-A,G-q),E=-(G-q)/T*w,R=(_-A)/T*w;return{left:[M-E,k-R],right:[M+E,k+R],base:0,top:z.height}}))}for(const z of x.furniture){const[S,w]=b(z.at),[M,k]=b([z.at[0]+1,z.at[1]]);d(z,S,y,w,Math.atan2(k-w,M-S)+(z.turn??0))}}function d(x,b,y,z,S){const w=Math.cos(S),M=Math.sin(S),k=(q,_)=>[b+w*q-M*_,z+M*q+w*_],I=(q,_,G)=>{const[T,E]=k(q,_);return new tt(T,y+G,E)},A=(q,_,G,T,E,R,D,j=0)=>q.obox(...k(_,G),Math.cos(S+j),Math.sin(S+j),T,E,y+R,y+D);if(x.kind==="table"){A(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const G of[-.33,.33])A(l,_,G,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([_,G,T])=>{const E=Math.cos(T);A(p,_,G,.45,.42,.42,.45);for(const R of[-.21,.21])A(l,_+R,G+.19*E,.035,.035,0,.42),A(l,_+R,G-.2*E,.035,.035,0,.88),A(l,_+R,G,.045,.42,.62,.65);for(const R of[.58,.7,.8])A(p,_,G-.2*E,.4,.022,R,R+.075)})}else if(x.kind==="recliner"){f.seed=.3;const q=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<q.length;_++){const[G,T]=q[_-1],[E,R]=q[_],D=[I(G,-.24,T),I(G,.24,T),I(E,.24,R),I(E,-.24,R)].map(j=>[j.x,j.y,j.z]);f.quad(D[0],D[1],D[2],D[3]),f.quad(D[3],D[2],D[1],D[0]);for(const j of[-.26,.26])Bt(l,I(G,j,T),I(E,j,R),.014)}for(const _ of[-.28,.28])Bt(l,I(-.42,_,.01),I(.3,_,.62),.014),Bt(l,I(.4,_,.01),I(-.4,_,.62),.014),Bt(l,I(-.42,_,.63),I(.32,_,.63),.02)}else if(x.kind==="covered"){const[q,_,G]=x.size,T=f;T.seed=x.color==="green"?2:.3;const E=(j,W)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,N])=>{const U=I(L*q*j/2,N*_*j/2,W);return[U.x,U.y,U.z]}),R=[E(.97,.02),E(1.03,G*.45),E(1,G-.04),E(.9,G)],D=j=>{T.quad(j[0],j[1],j[2],j[3]),T.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<R.length;j++)for(let W=0;W<4;W++)D([R[j-1][W],R[j-1][(W+1)%4],R[j][(W+1)%4],R[j][W]]);D(R[3])}else if(x.kind==="mat")for(let q=0;q<12;q++)f.seed=q%2?1:0,A(f,-.55+q*.1,0,.1,.85,.004,.016);else if(x.kind==="light")A(l,0,0,.11,.11,0,.3),A(a,0,0,.13,.13,.3,.44),A(l,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")A(a,0,0,.95,.42,0,.98),A(e,0,0,1.05,.52,.98,1.03),A(l,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){f.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const q=8,_=2.62;A(l,0,0,.42,.42,0,.07),Bt(p,I(0,0,.05),I(0,0,_+.06),.021);const G=(E,R)=>Array.from({length:q+1},(D,j)=>{const W=I(Math.cos(j*2*Math.PI/q)*E,Math.sin(j*2*Math.PI/q)*E,R);return[W.x,W.y,W.z]}),T=x.closed?[G(.03,_),G(.1,2.2),G(.14,1.45),G(.07,1.3)]:[G(.03,_),G(1.4,2.12),G(1.4,1.98)];for(let E=1;E<T.length;E++)for(let R=0;R<q;R++){const[D,j,W,L]=[T[E-1][R],T[E-1][R+1],T[E][R+1],T[E][R]];f.quad(D,j,W,L),f.quad(L,W,j,D)}if(!x.closed)for(let E=0;E<q;E++){const[R,D,j]=T[1][E];Bt(p,I(0,0,1.95),new tt(R,D-.02,j).lerp(I(0,0,_-.04),.45),.009)}}}const u=E0({key:"patio-stone",surface:`${Yr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),h=E0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),g=(x,b,y,z=!0)=>{if(!b.idx.length)return;const S=new K0(b.build(),y);S.name="MP1-patio-"+x,S.castShadow=z,S.receiveShadow=!0,o.add(S)};return g("tiles",e,t.terracotta,!1),g("stone",s,u,!1),g("lawns",r,t.lawn,!1),g("walls",a,t.painted),g("soil",n,Ni(),!1),g("cloth",f,h),g("frames",l,t.lounger),g("wood",p,t.timber),o}const lp="6265801UF1366N_part5",hp=.515,dp=.17,fp=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],pp=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],up={u:[.35,1.85],top:7.5,over:{y:6}},mp={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},vp=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Cn={building:lp,patio:hp,recess:dp,fronts:fp,steps:pp,corner:up,balcony:mp,vines:vp},gp=Cn.fronts,wp=cs.find(t=>t.id===Cn.building).ring,Lr=t=>wp[t];function d1([t,o]){const[e,s]=Lr(t),[r,n]=Lr(o),a=Math.hypot(r-e,n-s),f=(r-e)/a,l=(n-s)/a,p=t<o?1:-1;return{len:a,at:(m,v,i)=>[e+f*m+l*p*i,v,s+l*m-f*p*i]}}const nr=(t,o,e)=>{const[s,r]=Lr(o),[n,a]=Lr(e),f=(n-s)**2+(a-r)**2,l=((t[0]-s)*(n-s)+(t[1]-r)*(a-r))/f;return l>-.02&&l<1.02&&Math.hypot(t[0]-s-l*(n-s),t[1]-r-l*(a-r))<.06},xp=[...Cn.fronts,...Cn.steps].map(t=>t.corners),bp=[[44,45],[53,55]];function ch(t,o){const e=s=>nr(t,s[0],s[1])&&nr(o,s[0],s[1]);return xp.some(e)?"traced":bp.some(e)||nr(t,54,52)&&!nr(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const yp=Cn.vines.map(t=>{const o=d1(t.corners),[e,,s]=o.at(0,0,0),[r,,n]=o.at(0,0,1);return{...t,path:t.path.map(([a,f])=>o.at(a,f,.06)),out:[r-e,n-s]}});function Mp([t,o,,e],s,r=0){const a=(t+o)/2,f=(o-t)/2;return Array.from({length:15},(l,p)=>{const m=1-2*p/14;return[a+(f-r)*m,e-r-s*m*m]})}function kp(t){var S;const o=new uo;o.name="MP1-west-fronts";const e=new F0,s=new F0,r=new F0,n=new F0,a=new F0,f=new F0,l=new F0,p=new F0,m=new F0,v=(w,M,k,I,A,q,_,G)=>{const[T,,E]=M.at((k+I)/2,0,(A+q)/2),[R,,D]=M.at(0,0,0),[j,,W]=M.at(1,0,0);w.obox(T,E,j-R,W-D,I-k,Math.abs(q-A),_,G);const L=[[k,A],[I,A],[I,q],[k,q]].map(([$,O])=>M.at($,_,O)),[N,U,,V]=L;(U[2]-N[2])*(V[0]-N[0])-(U[0]-N[0])*(V[2]-N[2])<0||L.reverse(),w.quad(L[0],L[1],L[2],L[3])},i=(w,M,k,I,A=[])=>{const q=[k,...A].flat(),_=D=>D.map(([j,W])=>new qe(j,W)),G=M.at(0,0,0),T=M.at(0,0,1),E=[T[0]-G[0],0,T[2]-G[2]],R=q.map(([D,j])=>w.vertex(M.at(D,j,I),E,D,j));for(const[D,j,W]of Cs.triangulateShape(_(k),A.map(_))){const[L,N,U]=[D,j,W].map(B=>new tt(...M.at(q[B][0],q[B][1],I))),V=N.sub(L).cross(U.sub(L)).dot(new tt(...E))>0;w.tri(R[D],R[V?j:W],R[V?W:j])}},c=(w,M,k)=>{for(let I=1;I<M.length;I++)w.quad(M[I-1],M[I],k[I],k[I-1]),w.quad(k[I-1],k[I],M[I],M[I-1])},d=w=>{const[M,k,I]=w.opening;return[[M,I],[k,I],...Mp(w.opening,w.sag)]},u=(w,M,k)=>{const[I,A,q,_]=M.opening,G=(I+A)/2,T=(A-I)/2,E=j=>_-M.sag*((j-G)/T)**2;if(i(n,w,d(M),-k+.005),M.kind==="window"){for(const j of[I,A-.045])v(r,w,j,j+.045,-k,-k+.05,q,E(j+.02));v(r,w,I,A,-k,-k+.05,q,q+.05),v(r,w,I,A,-k,-k+.05,_-M.sag-.02,_-.01),v(l,w,I-.03,A+.03,-k,.03,q-.045,q);return}const R=M.leaves??2,D=(A-I)/R;for(let j=0;j<R;j++){if(M.ajar&&j>0&&j<R-1||M.ajar&&R===2&&j===0)continue;const W=I+j*D+.008,L=W+D-.016,N=-k+.02,U=.04,V=Math.min(E(W),E(L));for(const Z of[W,L-.06])v(r,w,Z,Z+.06,N,N+U,q+.01,Math.min(E(Z),E(Z+.06)));const B=Array.from({length:7},(Z,dt)=>W+(L-W)*dt/6);i(r,w,[[W,V-.1],[L,V-.1],...B.slice().reverse().map(Z=>[Z,E(Z)])],N+U);const $=V-q,O=$>1.6?[.01,$*.42,$-.12]:[.01,$*.5,$-.12];for(const Z of O)v(r,w,W,L,N,N+U,q+Z,q+Z+.08);for(let Z=q+.12;Z<V-.1;Z+=.055)v(r,w,W+.05,L-.05,N+.004,N+U-.01,Z,Z+.037)}},h=(w,M,k,I)=>{const A=(q,_,G)=>Array.from({length:17},(T,E)=>{const R=2*E/16-1;return w.at((M[0]+M[1])/2+R*((M[1]-M[0])/2+G),k+q+I*(1-R*R),_)});for(const[q,_,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(s,A(q,G,G),A(_,G,G)),c(s,A(q,0,G),A(q,G,G)),c(s,A(_,0,G),A(_,G,G))},g=(w,M,k,I)=>{const A=(_,G,T)=>new tt(...w.at(_,T,G));v(s,w,M[0],M[1],0,I+.03,k[0]-.09,k[0]),v(l,w,M[0]-.01,M[1]+.01,0,I+.04,k[0],k[0]+.02);for(const _ of[k[0]+.08,k[1]]){Bt(a,A(M[0],I,_),A(M[1],I,_),.011);for(const G of M)Bt(a,A(G,0,_),A(G,I,_),.011)}const q=Math.round((M[1]-M[0])/.1);for(let _=0;_<=q;_++){const G=M[0]+(M[1]-M[0])*_/q;Bt(a,A(G,I,k[0]+.02),A(G,I,k[1]),.007)}},x=(w,M,k)=>{v(s,w,M-.055,M+.055,0,.03,k-.05,k+.42),v(m,w,M-.06,M+.06,.06,.18,k+.04,k+.28);for(const I of[-.065,.05])for(const A of[.055,.17])v(s,w,M+I,M+I+.015,A,A+.015,k+.02,k+.3);v(s,w,M-.08,M+.08,.03,.2,k+.28,k+.32),v(s,w,M-.045,M+.045,.07,.165,k+.32,k+.38),v(s,w,M-.075,M+.075,.03,.195,k,k+.035)};for(const w of gp){const M=d1(w.corners),k=w.from??0,I=(S=w.panels)==null?void 0:S[0],A=_=>I&&_.opening[3]<I.y[1]?I.out:0,q=w.openings.filter(_=>!A(_));if(e.seed=.4,i(e,M,[[k,-.02],[M.len,-.02],[M.len,w.top],[k,w.top]],0,q.map(d)),v(e,M,k,M.len,-.28,-.005,Math.max(5.6,...w.openings.map(_=>_.opening[3]+.04)),w.top-.001),I){const _=w.openings.filter(E=>A(E)>0),[G,T]=I.u;i(e,M,[[G,I.y[0]],[T,I.y[0]],[T,I.y[1]],[G,I.y[1]]],I.out,_.map(d)),c(e,[M.at(T,I.y[0],0),M.at(T,I.y[1],0),M.at(G,I.y[1],0),M.at(G,I.y[0],0)],[M.at(T,I.y[0],I.out),M.at(T,I.y[1],I.out),M.at(G,I.y[1],I.out),M.at(G,I.y[0],I.out)]);for(const E of I.bands)v(s,M,G,T+.05,0,I.out+.05,E,E+.05),v(s,M,G,T+.03,0,I.out+.025,E-.035,E)}for(const _ of w.openings){const G=A(_),T=Cn.recess,E=[...d(_),d(_)[0]],R=G?G-.012:T;c(e,E.map(([D,j])=>M.at(D,j,G)),E.map(([D,j])=>M.at(D,j,G-R))),u({len:M.len,at:(D,j,W)=>M.at(D,j,W+G)},_,R)}if(w.windowHood){const{u:[_,G],y:T,cornice:E,top:R}=w.windowHood,D=w.openings[0].opening;for(const[L,N]of[[_,D[0]-.03],[D[1]+.03,G]])v(s,M,L,N,0,.06,T[0],T[1]);v(s,M,_,G,0,.06,D[3]+.05,T[1]),v(s,M,_-.04,G+.04,0,.1,T[1],T[1]+.05),v(s,M,_-.03,G+.03,0,.05,T[1]+.05,E),v(s,M,_-.17,G+.17,0,.22,E,E+.05);const j=(L,N)=>M.at(L,E+.05,N),W=(L,N)=>M.at(L,R,N);c(s,[j(_-.13,0),j(_-.13,.18),j(G+.13,.18),j(G+.13,0)],[W(_,0),W(_,.05),W(G,.05),W(G,0)]),v(s,M,_-.02,G+.02,0,.08,R,R+.04)}if(w.awning){const{u:[_,G],y:T,drop:E,out:R}=w.awning,D=(I==null?void 0:I.out)??0;v(s,M,_,G,D,D+.12,T-.02,T+.08);const j=(L,N,U)=>M.at(L,U,N);c(p,[j(_,D+.04,T),j(G,D+.04,T)],[j(_,D+R,T-E*.5),j(G,D+R,T-E*.5)]);const W=Array.from({length:57},(L,N)=>_+(G-_)*N/56);c(p,W.map(L=>j(L,D+R,T-E*.5)),W.map((L,N)=>j(L,D+R,T-E*.82-.07*Math.abs(Math.sin(N*Math.PI/8)))))}if(w.column){const{u:_,y:[G,T]}=w.column,E=R=>new tt(...M.at(_,R,.02));Bt(s,E(G),E(T-.1),.085,.075,14);for(const[R,D]of[[0,.1],[T-G-.16,.095],[T-G-.08,.115]])Bt(s,E(G+R),E(G+R+.05),D,D,14)}w.sill&&v(l,M,w.sill.u[0],w.sill.u[1],-.1,.05,w.sill.y-.05,w.sill.y);for(const _ of w.doorHoods??[]){h(M,_.u,_.y,_.rise);const G=w.openings[w.openings.length-1].opening;for(const[T,E]of[[_.u[0]+.06,G[0]-.04],[G[1]+.04,_.u[1]-.06]])v(s,M,T,E,0,.045,Cn.patio,_.y+.02)}for(const _ of w.railings??[])g(M,_.u,_.y,_.out);if(w.cornice){const{u:[_,G],y:T,out:E}=w.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(s,M,_,G,0,E+D-.06,T+R,T+R+.06)}for(const[_,G]of w.lanterns??[])x({len:M.len,at:(T,E,R)=>M.at(T,E,R+((I==null?void 0:I.out)??0))},_,G)}for(const w of Cn.steps){const M=d1(w.corners);i(e,M,[[0,-.02],[M.len,-.02],[M.len,w.top],[0,w.top]],0);const k=w.corners[0]===50?[0,2.6]:w.corners[0]===48?[-1.9,M.len]:[0,1.2];v(e,M,k[0],k[1],-.26,-.002,5.6,w.top-.002)}{const{u:[w,M],top:k,over:I}=Cn.corner,A=d1([54,52]);v(e,A,w,M,-2.1,-.004,-.02,k-.002),v(e,A,w,M,-4.2,-2.1,I.y,k-.002)}{const w=Cn.balcony,M=d1(w.corners),[k,I]=w.u,A=(V,B,$)=>new tt(...M.at(V,B,$)),q=-.68;v(s,M,k,I,q,w.out+.06,w.deck[0],w.deck[1]),v(s,M,k-.02,I+.02,.02,w.out+.1,w.deck[1]-.06,w.deck[1]-.005);for(const V of w.posts)v(r,M,V-.05,V+.05,w.out-.1,w.out,w.deck[1],w.beam),v(r,M,V-.18,V+.18,w.out-.095,w.out-.005,w.beam-.09,w.beam),v(r,M,V-.11,V+.11,w.out-.095,w.out-.005,w.beam-.17,w.beam-.09);v(r,M,k-.05,I+.05,w.out-.12,w.out+.02,w.beam,w.beam+.13),v(r,M,k,I,w.out-.09,w.out-.01,w.rail-.06,w.rail),v(r,M,k,I,w.out-.08,w.out-.02,w.deck[1]+.07,w.deck[1]+.12);for(let V=k+.13;V<I-.05;V+=.135)v(r,M,V-.02,V+.02,w.out-.07,w.out-.03,w.deck[1]+.1,w.rail-.04);for(const V of[k+.03,I-.03]){v(r,M,V-.03,V+.03,0,w.out-.05,w.rail-.06,w.rail),v(r,M,V-.05,V+.05,q,w.out,w.beam,w.beam+.13);for(let B=.1;B<w.out-.12;B+=.135)v(r,M,V-.02,V+.02,B,B+.04,w.deck[1],w.rail-.04)}for(const V of w.braces)Bt(r,A(V,w.braceFoot,q+.03),A(V,w.deck[0]+.02,.1),.05,.05,6);const _=w.roof,[G,T]=_.u,[E,R]=_.eave,D=q-.02,j=Math.hypot(E-D,_.ridge-R),W=(V,B,$)=>M.at(V,$,B),L=.21,N=Math.round((T-G)/L),U=7;for(let V=0;V<N;V++){const B=G+(V+.5)*(T-G)/N;for(let $=0;$<U;$++){const O=$/U,Z=($+1.12)/U,dt=(st,kt)=>A(B,R+(_.ridge-R)*st+kt,E+(D-E)*st);f.seed=(V*7+$*13)%17/17,Bt(f,dt(O,.05),dt(Math.min(1,Z),.02),.088,.07,10)}}f.quadUV(W(G,E,R),W(T,E,R),W(T,D,_.ridge),W(G,D,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),f.quadUV(W(T,E,R),W(G,E,R),W(G,D,_.ridge),W(T,D,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),c(s,[W(G,E-.04,R-.03),W(T,E-.04,R-.03)],[W(G,q,w.beam+.1),W(T,q,w.beam+.1)]),v(s,M,G,T,E-.08,E-.02,R-.09,R);for(const V of[G,T])c(s,[W(V,E-.02,R-.09),W(V,D,R-.09)],[W(V,E-.02,R),W(V,D,_.ridge)]);Bt(f,A(G,_.ridge+.03,D+.04),A(T,_.ridge+.03,D+.04),.1,.1,10)}const b=E0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});b.side=xo;const y=E0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(w,M,k,I=!0)=>{if(!M.idx.length)return;const A=new K0(M.build(),k);A.name="MP1-west-"+w,A.castShadow=I,A.receiveShadow=!0,o.add(A)};return z("walls",e,t.stucco),z("mouldings",s,t.painted),z("shutters",r,t.timber),z("glass",n,t.glass,!1),z("iron",a,t.ironBlack),z("tiles",f,y),z("sills",l,t.terracotta),z("awning",p,b),z("lanterns",m,t.glass,!1),o}const L2=new tt,F2=new tt,N2=new tt;function Es(t,o,e,s){const r=(a,f)=>f.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),n=r(o,new tt);r(e,L2).sub(n),r(s,F2).sub(n),N2.set(t.nor[o*3]+t.nor[e*3]+t.nor[s*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[s*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[s*3+2]),L2.cross(F2).dot(N2)<0?t.tri(o,s,e):t.tri(o,e,s)}function sr(t,[o,e],s,r,n=14,a=0,f=Math.PI*2){const l=t.vertexCount;let p=0;r.forEach(([v,i],c)=>{const[d,u]=r[Math.max(0,c-1)],[h,g]=r[Math.min(r.length-1,c+1)],x=Math.hypot(h-d,g-u)||1,b=(g-u)/x,y=-(h-d)/x;c&&(p+=Math.hypot(v-d,i-u));for(let z=0;z<=n;z++){const S=a+(f-a)*z/n;t.vertex([o+Math.cos(S)*v,s+i,e+Math.sin(S)*v],[Math.cos(S)*b,y,Math.sin(S)*b],(v||.01)*S,p)}});const m=n+1;for(let v=1;v<r.length;v++)for(let i=0;i<n;i++){const c=l+(v-1)*m+i,d=l+v*m+i;r[v-1][0]>0&&Es(t,c,c+1,d),r[v][0]>0&&Es(t,c+1,d+1,d)}}function V2(t,o,e,s,r,n){const f=[0,1,2,3].map(c=>{const d=c*Math.PI/6;return[.03-Math.cos(d)*.03,r-.03+Math.sin(d)*.03]}),l=[[0,s],...f,...f.map(([c,d])=>[e-c,d]).reverse(),[e,s]],p=o.slice(1).map((c,d)=>{const u=o[d],h=Math.hypot(c[0]-u[0],c[1]-u[1]);return[(c[0]-u[0])/h,(c[1]-u[1])/h]}),m=([c,d])=>[-d*n,c*n];let v=0;const i=[];p.forEach((c,d)=>{const u=Math.hypot(o[d+1][0]-o[d][0],o[d+1][1]-o[d][1]),h=[d,d+1].map((g,x)=>{const b=x?p[d+1]:p[d-1],y=m(c),z=b?m(b):y,S=b&&c[0]*b[0]+c[1]*b[1]>.8,w=[y[0]+z[0],y[1]+z[1]],M=2/Math.max(w[0]**2+w[1]**2,.8),k=[w[0]*M,w[1]*M],I=Math.hypot(...w),A=S?[w[0]/I,w[1]/I]:y;return l.map(([q,_],G)=>{const[T,E]=l[Math.max(0,G-1)],[R,D]=l[Math.min(l.length-1,G+1)],j=Math.hypot(R-T,D-E),W=-(D-E)/j,L=(R-T)/j,N=[o[g][0]+k[0]*q,_,o[g][1]+k[1]*q];return{at:N,id:t.vertex(N,[A[0]*W,L,A[1]*W],v+x*u,_)}})});d||i.push(h[0].map(g=>g.at)),d===p.length-1&&i.push(h[1].map(g=>g.at));for(let g=1;g<l.length;g++){const[x,b,y,z]=[h[0][g-1].id,h[1][g-1].id,h[1][g].id,h[0][g].id];Es(t,x,b,y),Es(t,x,y,z)}v+=u}),i.forEach((c,d)=>{const u=d?p[p.length-1]:[-p[0][0],-p[0][1]],h=c.map(g=>t.vertex(g,[u[0],0,u[1]],0,g[1]));for(let g=1;g<h.length-1;g++)Es(t,h[0],h[g],h[g+1])})}function zp(t,o,e,s){const r=o.reduce((v,i)=>v+i[0],0)/o.length,n=o.reduce((v,i)=>v+i[1],0)/o.length,a=[[0,e,0],[0,s-.04,0],[.012,s-.012,.7],[.04,s,1]],f=t.vertexCount;for(const[v,i,c]of a)o.forEach(([d,u],h)=>{const[g,x]=o[(h+o.length-1)%o.length],[b,y]=o[(h+1)%o.length];let z=y-x,S=-(b-g);const w=Math.hypot(z,S);z*(d-r)+S*(u-n)<0&&(z=-z,S=-S);const M=Math.sqrt(1-c*c);t.vertex([d-z/w*v,i,u-S/w*v],[z/w*M,c,S/w*M],h*.03,i)});const l=o.length;for(let v=1;v<a.length;v++)for(let i=0;i<l;i++){const c=(i+1)%l,d=f+(v-1)*l,u=f+v*l;Es(t,d+i,d+c,u+i),Es(t,d+c,u+c,u+i)}const p=t.vertex([r,s,n],[0,1,0],0,0),m=f+(a.length-1)*l;for(let v=0;v<l;v++)Es(t,p,m+v,m+(v+1)%l)}function Ze(t,o,e,s,r,n,a,f){t.obox(...rt(o,(e+s)/2,(r+n)/2),o.ax,o.az,s-e,n-r,a,f)}function hn(t,o,e,s,r,n=0){const a=e/2+n,f=o+s+n,l=(a*a+r*r)/(2*r),p=Math.asin(a/l);return[[t-a,o],...Array.from({length:15},(m,v)=>{const i=-p+2*p*v/14;return[t+Math.sin(i)*l,f-l+Math.cos(i)*l]}),[t+a,o]]}function Sp(t,o,e,s,r){const n=e/2,a=(n*n+s*s)/(2*s),f=Math.asin(n/a),l=p=>Array.from({length:17},(m,v)=>{const i=-f+2*f*v/16;return[t+Math.sin(i)*p,o-a+Math.cos(i)*p]});return[...l(a),...l(a+r).reverse()]}function fr(t,o,e,s,r,n,a,f){const p=[[r,r+.1],...f?[[f-.045,f+.045]]:[],[n-.06,n]];for(const[v,i]of[[e,e+.055],[s-.055,s]])Ze(t,o,v,i,a,a+.035,r,n);for(const[v,i]of p)Ze(t,o,e+.055,s-.055,a+.003,a+.035,v,i);const m=(v,i,c)=>{const[d,u]=rt(o,v,i);return[d,c,u]};for(let v=1;v<p.length;v++){const i=p[v-1][1],c=p[v][0],d=Math.round((c-i)/.046),u=(c-i)/d;for(let h=0;h<d;h++){const g=i+h*u,x=e+.055,b=s-.055;t.quad(m(b,a+.006,g),m(x,a+.006,g),m(x,a+.03,g+u*1.05),m(b,a+.03,g+u*1.05)),t.quad(m(b,a+.016,g-.011),m(x,a+.016,g-.011),m(x,a+.006,g),m(b,a+.006,g))}}}function Pp(t,o,e,s){const{frame:r,width:n,depth:a}=V3,f=no+2.72,l=.27,p=z=>6.09+.56*z,m=(z,S,w,M)=>[[z,w],[S,w],[S,M],[z,M]],v=(z,S,w)=>{const[M,k]=rt(r,z,S);return[M,w,k]};function i(z,S,w,M,k,I){const _=Array.from({length:z},(T,E)=>n*(E+.5)/z),G=_.map(T=>hn(T,k,.91,I,.14));$e(t,r,S,S+.26,m(0,n,w,M),G);for(const T of _){$e(o,r,S+.14,S+.19,hn(T,k,.91,I,.14,.01));for(const[E,R]of[[T-.91/2,T-.005],[T+.005,T+.91/2]])fr(o,r,E,R,k+.01,k+I-.14,S+.1,k+I*.52)}}i(2,0,-.02,f-.18,no,2.14),i(3,l,f-.02,p(l)-.035,f+.035,2.6),$e(t,r,-.22,a+.12,m(-.025,n+.025,f-.21,f)),$e(t,r,-.265,-.205,m(-.06,n+.06,f-.11,f-.035));const c=Z0(rt(r,n,0),[r.cx,r.cz]);for(const z of[0,n-.105])$e(t,c,z,z+.105,[[.02,f],[l+.02,f],[l+.02,p(l)],[.02,p(.02)]]);$e(t,c,-.08,.06,m(l,1.05,f-.02,p(l)-.055));for(const z of[.11,n/2,n-.11])$e(o,c,z-.035,z+.035,[[-.2,f-.21],[0,f-.77],[0,f-.21]]);const d=-.105;for(const z of[f+.09,f+1.01]){$e(o,r,d-.038,d+.038,m(.055,n-.055,z,z+.055));for(const S of[.09,n-.09])Ze(o,r,S-.032,S+.032,d,.06,z,z+.055)}for(let z=0;z<=24;z++){const S=.09+(n-.18)*z/24,w=z%8===0,M=w?.043:.022;Ze(o,r,S-M,S+M,d-M,d+M,w?f:f+.13,w?p(d)-.12:f+1.02)}const u=-.34,h=(z,S,w,M,k,I)=>$e(o,c,w,M,[[z,p(z)+I-k],[S,p(S)+I-k],[S,p(S)+I],[z,p(z)+I]]);h(u,l+.035,-.09,n+.09,.085,0),h(d-.065,d+.065,.015,n-.015,.12,-.08),$e(t,r,u-.025,u+.02,m(-.1,n+.1,p(u)-.09,p(u)+.01));const g=e.seed;e.seed=s;const x=16,b=2,y=(l-u)/b;for(let z=0;z<x;z++){const S=(n+.18)*(z+.5)/x-.09;for(let w=0;w<b;w++){const M=(k,I,A)=>{const q=Math.PI*I/8,_=(k?.088:.111)-A,G=u+w*y+(k?y+.012:-.053);return v(S-_*Math.cos(q),G,p(G)+.003+_*Math.sin(q))};for(let k=0;k<8;k++)e.quad(M(!1,k,0),M(!0,k,0),M(!0,k+1,0),M(!1,k+1,0)),e.quad(M(!1,k,0),M(!1,k+1,0),M(!1,k+1,.016),M(!1,k,.016)),w===0&&e.quad(M(!1,k,.016),M(!1,k+1,.016),M(!0,k+1,.016),M(!0,k,.016))}}e.seed=g}const Ip=0,Rc=1,Ap=2,_p=3,Wc=4,Cc=5,B2=6,pr=[];function Gp(t,o,e){return Pl(t,o)?(pr.push({p:t,q:o,height:e}),!0):!1}function Lc(t,o,e,s){const r=a=>s*S0(o,...a)[1]-e-.02,n=[];for(let a=0;a<t.length;a++){const f=t[a],l=t[(a+1)%t.length],p=r(f),m=r(l);if(p>=0&&n.push(f),p*m<0){const v=p/(p-m);n.push([f[0]+(l[0]-f[0])*v,f[1]+(l[1]-f[1])*v])}}return n}function Tp(t){const o=new uo;o.name="NP1-gateway-patio";const e=new F0,s=new F0,r=new F0,n=new F0,a=new F0,f=new F0,l=new F0;s.horizontal(R1,.012);for(const g of[Re,yn])s.horizontal(g.outline,.008);s.horizontal(Ch(Re),no),r.horizontal(Lc(yn.outline,xn,Mn.width/2,-1),yn.rise+.012);for(const g of kl(Re)){const x=i1(Re),b=Re.face.thickness,y=[...x1(g,x*(b-.02)),...x1(g,x*1.12).reverse()],z=Lc(y,xn,Qn.across,1),S=Math.sign(S0(dr,...g[0])[1]);r.horizontal(Lc(z,dr,_n.width/2,S),no+.012)}p(xn,Mn.stair.risers,Mn.stair.tread,Mn.width,0),p(dr,_n.risers,_n.tread,_n.width,.01);for(const g of[Re,yn])for(const x of qp(g))g===Re&&Math.hypot(x[0][0]-g.outline[1][0],x[0][1]-g.outline[1][1])<.001&&(x[0]=rt(xn,.025,Qn.across)),V2(e,x,g.face.thickness,-.03,yc(g),i1(g));{const{r:g,across:x,front:b,back:y}=Qn,z=b+g,S=yc(Re),w=(I,A)=>rt(xn,I,x+A),M=e.vertexCount,k=Array.from({length:17},(I,A)=>w(z-g*Math.sin(A*Math.PI/16),-g*Math.cos(A*Math.PI/16)));zp(e,[...k,w(y,g),w(y,-g)],-.03,S);for(let I=3*M;I<e.pos.length;I+=3){const A=S0(xn,e.pos[I],e.pos[I+2])[0];if(A>=z||e.pos[I+1]<0)continue;const q=Math.min(1,(z-A)/g),_=Math.sqrt(1-q*q);e.pos[I+1]-=g*(1-_);const G=new tt(e.nor[I],e.nor[I+1],e.nor[I+2]),T=q/Math.max(_,.01);G.set(G.x-T*G.y*xn.ax,G.y,G.z-T*G.y*xn.az).normalize(),e.nor[I]=G.x,e.nor[I+1]=G.y,e.nor[I+2]=G.z}}{const g=Ts,[x,b,y,z]=g.outline,S=g.face.thickness;V2(e,[x,b],S,-.03,yc(g),i1(g));const w=x1([x,b],i1(g)*(S-.02)),M=g.rise+.012;r.horizontal([...w,y,z],M);for(const[k,I]of[[w[1],y],[y,z],[z,w[0]]])e.quad([k[0],-.03,k[1]],[I[0],-.03,I[1]],[I[0],M,I[1]],[k[0],M,k[1]])}Re.edges.forEach((g,x)=>{if(g.kind!=="end"||g.open||x===_n.edge)return;const{a:b,b:y,n:z}=ki(Re,x),S=Re.face.thickness;e.obox((b[0]+y[0])/2+z[0]*S/2,(b[1]+y[1])/2+z[1]*S/2,(y[0]-b[0])/Math.hypot(y[0]-b[0],y[1]-b[1]),(y[1]-b[1])/Math.hypot(y[0]-b[0],y[1]-b[1]),Math.hypot(y[0]-b[0],y[1]-b[1]),S,-.03,no-.004)});for(const{p:g,q:x,height:b}of pr)!Sl(g,x)&&!Gr.some(y=>Ma(y,g)&&Ma(y,x))&&$e(e,Z0(g,[x[0]-g[0],x[1]-g[1]]),0,.2,Bs(0,Math.hypot(x[0]-g[0],x[1]-g[1])+.15,-.02,b));Gr.forEach(m),Pp(e,n,l,Rc);for(const g of ai)i(g);function p(g,x,b,y,z){const S=y/2-z,w=no/x,M=(x-1)*b,k=.055;for(let I=0;I<x;I++){const A=I*b,q=w*(I+1),_=I===x-1,G=g===xn&&I===0,T=_?M+.001:A+b+.02,E=Array.from({length:9},(D,j)=>[A-.022-.012*Math.sin(j*2.7+I*1.9)-(j%8?0:-.014),-S+2*S*j/8]);if(G){const D=[[T,-S],[.21,-S-.055],[.105,-S-.12]];for(let W=0;W<=6;W++){const L=Math.PI*W/12;D.push([.068-.085*Math.sin(L),-S-.065-.085*Math.cos(L)])}E.unshift(...D);const j=[...E,[T,S]].map(([W,L])=>rt(g,W+.012,L));for(let W=1;W<j.length;W++){const[L,N]=j[W-1],[U,V]=j[W];e.quad([L,-.03,N],[U,-.03,V],[U,q-k,V],[L,q-k,N])}s.horizontal([[.22,-S],[-.11,-S],[-.11,-S-.28],[.22,-S-.28]].map(([W,L])=>rt(g,W,L)),.014)}else Ze(e,g,A,_?M+.05:M,-S,S,I?w*I-.01:-.03,q-k);const R=[...E,[T,S],...G?[]:[[T,-S]]].map(([D,j])=>rt(g,D,j));s.horizontal(R,q),G&&s.horizontal(R,q-k,!1);for(let D=0;D<(G?E.length:E.length-1);D++){const[j,W]=[R[D],R[D+1]];s.quad([j[0],q-k,j[1]],[W[0],q-k,W[1]],[W[0],q,W[1]],[j[0],q,j[1]]),s.quad([W[0],q-k,W[1]],[j[0],q-k,j[1]],[j[0],q,j[1]],[W[0],q,W[1]])}}}function m(g,x){const{length:b,door:y}=g,{ax:z,az:S,cx:w,cz:M,ox:k,oz:I}=g.frame,A=Z0([k-w*_1,I-M*_1],[z,S]),q=pr.find(Z=>Ma(g,Z.p)&&Ma(g,Z.q)),_=Math.max(((q==null?void 0:q.height)??6)+1.45,7.4),G=.34,T=Math.min(0,...pr.filter(Z=>Ma(g,Z.p)&&Ma(g,Z.q)).map(Z=>S0(A,...Z.p)[0])),E=no+3.88,R=g.windows.map(Z=>({...Z,height:1.36,rise:.17})),D=R.map(Z=>hn(Z.at,E,Z.width,Z.height,Z.rise));let j=no,W=0;y&&(W=S0(A,...y.at)[0],j=no+(y.step??0),D.push(hn(W,j,y.width,y.height,y.rise))),$e(e,A,0,G,Bs(T,b,-.02,_),D),Ze(e,A,T,b,-.03,G+.02,_,_+.05);for(const Z of R){const[dt,st,kt]=[Z.at-Z.width/2,Z.at+Z.width/2,E+Z.height-Z.rise];$e(n,A,.11,.16,hn(Z.at,E,Z.width,Z.height,Z.rise,.01));for(const[Ct,Ft]of[[dt,Z.at-.004],[Z.at+.004,st]])fr(n,A,Ct,Ft,E+.01,kt+.02,.07,E+.6);l.seed=Rc,Ze(l,A,dt-.06,st+.06,-.03,.1,E-.025,E)}if(R.length===2){const Z=(R[0].at+R[1].at)/2,dt=rt(A,Z,.015);sr(e,dt,E,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),Ze(e,A,Z-.085,Z+.085,-.075,.03,E+1.05,E+1.11)}if(!y)return;const L=R.length===1,N=L?-.12:0,U=y.lanterns.map(Z=>W-Z);if(L){const Z=Math.min(...U)-.2,dt=Math.max(...U)+.2,st=R[0];$e(e,A,N,0,Bs(Z,dt,-.02,E-.1),[hn(W,j,y.width,y.height,y.rise)]);for(const[Ft,m0,bt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])$e(e,A,N-bt,.004,Bs(Z-bt,dt+bt,E+Ft,E+m0));const kt=st.width/2,Ct=E+st.height;$e(e,A,-.045,0,Bs(st.at-kt-.13,st.at+kt+.13,E-.04,Ct+.52),[hn(st.at,E,st.width,st.height,st.rise)]);for(const[Ft,m0,bt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])$e(e,A,-.045-bt,.004,Bs(st.at-kt-.13-bt,st.at+kt+.13+bt,Ct+Ft,Ct+m0))}y.surround&&$e(e,A,-.04,0,hn(W,no,y.width,y.height,y.rise,y.surround),[hn(W,j,y.width,y.height,y.rise)]),y.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([Z,dt],st)=>$e(e,A,-.04-Z,0,Sp(W,j+y.height+(y.surround??0)+.1+dt,y.hood+st*.05,y.rise,st===2?.045:.052)));const V=W-y.width/2,B=W+y.width/2,$=j+y.height-y.rise,O=.2;if(y.leaves==="louvred"){$e(n,A,O,O+.05,hn(W,j,y.width,y.height,y.rise,.01));for(let Z=0;Z<4;Z++)fr(n,A,V+y.width*Z/4+.003,V+y.width*(Z+1)/4-.003,j+.015,$+.02,O-.04,j+.96);Ze(n,A,V,B,O-.045,O,$+.02,$+.06)}else{$e(f,A,O+.06,O+.1,hn(W,j,y.width,y.height,y.rise,.01)),$e(a,A,O,O+.055,hn(W,j,y.width,y.height,y.rise,.01),[Bs(V+.08,B-.08,j+.005,$-.05)]);for(const[Z,dt]of[[V+.08,W-.004],[W+.004,B-.08]]){for(const[st,kt]of[[Z,Z+.085],[dt-.085,dt]])Ze(a,A,st,kt,O+.012,O+.06,j+.02,$-.05);for(const[st,kt]of[[j+.02,j+.3],[j+.95,j+1.01],[$-.14,$-.05]])Ze(a,A,Z,dt,O+.016,O+.06,st,kt)}l.seed=Cc;for(const Z of[W-.05,W+.05])Ze(l,A,Z-.012,Z+.012,O-.03,O+.012,j+.98,j+1.1);for(const Z of[-1,1]){const dt=rt(A,Z<0?V+.045:B-.045,O-.02),st=rt(A,Z<0?V+.19:B-.19,N-.16),kt=Z0(Z<0?dt:st,Z<0?[st[0]-dt[0],st[1]-dt[1]]:[dt[0]-st[0],dt[1]-st[1]]),Ct=Math.hypot(st[0]-dt[0],st[1]-dt[1]),Ft=Z0(rt(kt,Ct,0),[-kt.ax,-kt.az]);for(const m0 of[kt,Ft])fr(a,m0,0,Ct,j+.015,$-.04,-.04,j+.86);Ze(a,kt,.01,Ct-.01,-.005,.005,j+.015,$-.04)}}if(y.step){const Z=y.width/2+.08;Ze(e,A,W-Z,W+Z,-.34,.02,no-.01,j-.03),l.seed=Ip,Ze(l,A,W-Z-.01,W+Z+.01,-.36,O+.05,j-.03,j+.006)}for(const Z of U)v(A,Z,L&&Z>Math.min(...U)-.2?N:0,no+1.62);x===0&&sr(e,rt(A,b-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function v(g,x,b,y){const z=rt(g,x,b-.115);Ze(e,g,x-.03,x+.03,b-.08,b,y+.06,y+.12),Ze(e,g,x-.045,x+.045,b-.015,b,y-.12,y+.2),sr(e,z,y,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=Cc;for(let S=0;S<8;S++){const w=(S+.5)*Math.PI/4;l.obox(z[0]+Math.cos(w)*.0705,z[1]+Math.sin(w)*.0705,-Math.sin(w),Math.cos(w),.024,.008,y-.12,y+.1)}}function i(g){const x=Z0(g.at,Al(g.turn??0)),b=no,y=(S,w,M)=>{const[k,I]=rt(x,S,w);return new tt(k,b+M,I)},z=(S,w,M,k)=>{const[I,A,q,_]=[S,w,M,k].map(G=>[G.x,G.y,G.z]);l.quad(I,A,q,_),l.quad(_,q,A,I)};if(g.kind==="dining-set"){const S=Da.length/2,w=Da.width/2;for(let k=0;k<7;k++){const I=-w+Da.width*k/7+.0025,A=-w+Da.width*(k+1)/7-.0025;l.seed=_p+k*.05,Ze(l,x,-S,S,I,A,b+.713,b+.74);const q=(_,G)=>y(_,G,.713).toArray();l.quad(q(-S,I),q(S,I),q(S,A),q(-S,A))}l.seed=Wc;for(const k of[-w+.09,w-.09])Ze(l,x,-S+.05,S-.05,k-.02,k+.02,b+.66,b+.714);for(const k of[-S+.08,S-.08]){Ze(l,x,k-.02,k+.02,-w+.09,w-.09,b+.66,b+.714);for(const I of[-w+.09,w-.09])Ze(l,x,k-.025,k+.025,I-.025,I+.025,b,b+.714)}const M=(g.seats??6)/2;for(const k of[-1,1])for(let I=0;I<M;I++){const A=(I-(M-1)/2)*.6,q=T=>k*(w+.06+T),_=.24,G=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let T=1;T<G.length;T++){const[E,R]=G[T-1],[D,j]=G[T];l.seed=B2,z(y(A-_+.02,q(E),R),y(A+_-.02,q(E),R),y(A+_-.02,q(D),j),y(A-_+.02,q(D),j)),l.seed=Wc;for(const W of[-_,_])Bt(l,y(A+W,q(E),R),y(A+W,q(D),j),.013)}l.seed=Wc,Bt(l,y(A-_,q(.56),.95),y(A+_,q(.56),.95),.013);for(const T of[-_,_])Bt(l,y(A+T,q(.02),0),y(A+T,q(.03),.64),.014),Bt(l,y(A+T,q(.5),0),y(A+T,q(.4),.42),.014),Bt(l,y(A+T,q(0),.64),y(A+T,q(.5),.66),.018)}}else if(g.kind==="wrapped-parasol"){l.seed=Ap,Ze(l,x,-.25,.25,-.25,.25,b,b+.09),Ze(l,x,-.21,.21,-.21,.21,b+.09,b+.14),l.seed=B2;const S=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],w=18,M=([k,I],A)=>Array.from({length:w+1},(q,_)=>{const G=_*2*Math.PI/w,T=I*(1+.1*Math.sin(G*5+A*.5)+.05*Math.sin(G*3-A));return y(Math.cos(G)*T,Math.sin(G)*T,k)});for(let k=1;k<S.length;k++){const I=M(S[k-1],k-1),A=M(S[k],k);for(let q=0;q<w;q++)z(I[q+1],I[q],A[q],A[q+1])}}else if(g.kind==="chiminea"){const S=g.at;l.seed=Rc,sr(l,S,b,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=Cc;for(let A=0;A<3;A++){const q=A*2*Math.PI/3+.4;Bt(l,y(Math.cos(q)*.12,Math.sin(q)*.12,.25),y(Math.cos(q)*.24,Math.sin(q)*.24,0),.016)}const w=ai.find(A=>A.kind==="dining-set").at,M=Math.hypot(w[0]-S[0],w[1]-S[1]),k=[(w[0]-S[0])/M,(w[1]-S[1])/M],I=Z0([S[0]+k[0]*.205,S[1]+k[1]*.205],[-k[1],k[0]]);$e(l,I,-.03,.03,hn(0,b+.3,.2,.22,.09))}}const c=E0({key:"gateway-lime",surface:`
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
}`}),d=E0({key:"gateway-stone",surface:`${Yr}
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
}`}),u=E0({key:"gateway-pieces",surface:`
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
}`}),h=(g,x,b,y=!0)=>{if(!x.idx.length)return;const z=new K0(x.build(),b);z.name="NP1-"+g,z.castShadow=y,z.receiveShadow=!0,o.add(z)};return h("paving",s,d,!1),h("soil",r,t.soilMound,!1),h("white",e,c),h("shutters",n,t.timberDark),h("doors",a,t.timberDark),h("glass",f,t.glass,!1),h("pieces",l,u),o}const Bs=(t,o,e,s)=>[[t,e],[o,e],[o,s],[t,s]],Ma=(t,o)=>{const[e,s]=S0(t.frame,...o);return Math.abs(s)<.05&&e>-.4&&e<t.length+.05};function qp(t){const o=[],e=t.edges.map((a,f)=>a.kind==="face"&&!t.openings.some(l=>l.edge===f)),s=e.length,r=e.findIndex((a,f)=>a&&!e[(f+s-1)%s]);let n=!1;for(let a=0;a<s;a++){const f=(r+a)%s;if(!e[f]){n=!1;continue}const{a:l,b:p}=ki(t,f);n||o.push([l]),o[o.length-1].push(p),n=!0}return o}const fi=.026,ih=46,_s=ih*fi/2;function Ep(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const s=e.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const r=new D1(e);r.colorSpace=Gi;const n=jr(r,new P0(.95,.94,.89),"W1-letters"),a=[],f=[],l=[];let p=13.21,m=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}s.fillText(c,(m+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[u,h]of[[0,1],[1,1],[0,0],[1,0]])a.push(...ze(Q0(p+(.5-u)*.079,.968,2.063+(h-.5)*.167))),f.push((m+u)*116/1536,h);const d=m*4;l.push(d,d+2,d+1,d+2,d+3,d+1),p-=.085,m++}const v=new bo;v.setAttribute("position",new Ie(a,3)),v.setAttribute("uv",new Ie(f,2)),v.setAttribute("aSeed",new Ie(new Array(a.length/3).fill(0),1)),v.setIndex(l),v.computeVertexNormals(),n.side=xo;const i=new K0(v,n);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function Dp(t,o,e,s){const r=e("ironBlack"),n=e("ironGreen");function a(p,m,v,i){const c=i/2;o("lanternPane",p-c*.82,p+c*.82,m-c*.82,m+c*.82,v,v+i*1.32);for(const u of[-1,1])for(const h of[-1,1]){const g=Q0(p+u*c*.78,m+h*c*.78,v),x=Q0(p+u*c,m+h*c,v+i*1.35);Bt(r,g,x,.01),Bt(r,x,Q0(p,m,v+i*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,m-c*.86,m+c*.86,v-.014,v+.014),o("ironBlack",p-c*1.15,p+c*1.15,m-c*1.15,m+c*1.15,v+i*1.31,v+i*1.36);const d=(u,h,g)=>ze(Q0(p+(u===0||u===3?-h:h),m+(u<2?-h:h),v+i*g));for(let u=0;u<4;u++){const h=(u+1)%4;r.quad(d(h,c*1.15,1.36),d(u,c*1.15,1.36),d(u,.018,1.86),d(h,.018,1.86))}Bt(r,Q0(p,m,v+i*1.72),Q0(p,m,v+i*2.07),.035,.012)}function f(p,m,v,i,c){const d=p-v/2,u=p+v/2;o("painted",d-.055,u+.055,m-.19,m+.08,i-.19,i),o("terracotta",d-.05,u+.05,m-.205,m+.12,i,i+.032),o("painted",d-.07,u+.07,m-.18,m+.08,c,c+.085),o("painted",d-.105,u+.105,m-.21,m+.04,c+.085,c+.14);const h=Math.round(v/.109);for(let g=0;g<=h;g++){const x=d+g*v/h;o("ironGreen",x-.009,x+.009,m-.169,m-.15,i+.03,c)}for(const g of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",d-.012,u+.012,m-.178,m-.153,g,g+.021);for(const x of[d,u])o("ironGreen",x-.011,x+.011,m-.16,m+.06,g,g+.021)}}s.forEach(({s:p,face:m,width:v,sill:i,head:c},d)=>{if(d)for(const h of[-1,1]){const g=p+h*v*.25;o("timberBench",g-v*.245,g+v*.245,m+.077,m+.122,i,c);for(const x of[-1,1]){const b=g+x*(v*.25-.032);o("timberDark",b-.029,b+.029,m+.047,m+.079,i,c)}for(let x=i+.09;x<c-.05;x+=.055)o("timberDark",g-v*.25+.061,g+v*.25-.061,m+.064,m+.08,x,x+.043)}if(!d){o("timberBench",p-.405,p+.405,m+.092,m+.122,i,c),o("timber",p-.322,p+.322,m+.07,m+.092,i+.092,c-.1),o("timberBench",p-.295,p+.295,m+.062,m+.07,i+.123,c-.128);for(const g of[-1,1]){const x=p+g*.37;o("timberDark",x-.036,x+.036,m+.035,m+.1,i,c)}for(let g=0;g<48;g++){const x=p-.48+g*.02;o("painted",x,x+.02,m-.064,m+.014,i-.15-.045*Math.sin(Math.PI*(g%12)/12),i)}o("terracotta",p-.5,p+.5,m-.052,m+.119,i-.044,i+.011);for(const g of[-1,1]){const x=p+g*(v/2+.055);o("painted",x-.055,x+.055,m-.047,m+.02,i-.14,c+.043)}const h=[[p-_s,c]];for(let g=0;g<ih;g++){const x=g*fi-_s,b=p+((g+1)*fi-_s),y=2.59+.122*Math.cos(5.1*x);h.push([p+x,y],[b,y]),o("painted",p+x,b,.804,1.32,y-.006,y+.065),o("coping",p+x,b,.846,.99,y-.043,y-.005)}h.push([p+_s,c]),$e(e("stucco"),Ks,.985,1.26,h);return}o("stucco",p-v/2,p+v/2,m,m+.047,i,i+.49),o("stucco",p-v/2,p+v/2,m,m+.047,c-.23,c),o("terracotta",p-v/2,p+v/2,m-.02,m+.06,i+.49,i+.515),o("stucco",p-v/2-.035,p+v/2+.035,m-.148,m+.005,0,i-.19),o("painted",p-v/2-.05,p+v/2+.05,m-.175,m-.14,0,.756),f(p,m,v,i,c),o("timberDark",p-.48,p+.48,m-.011,m+.025,4.18,5.54),f(p,m,.96,4.18,5.54);const u=p+.99;o("ironBlack",u-.05,u+.05,m-.045,m+.02,2.42,2.86),Bt(r,Q0(u,m,2.56),Q0(u,m-.45,2.56),.017);for(let h=0;h<22;h++){const g=x=>Q0(u,m-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Bt(r,g(h*.237),g((h+1)*.237),.008)}for(const h of[.093,.303]){const g=x=>Q0(u,m-h+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Bt(r,g(.3*x),g(.3*(x+1)),.006)}a(u,m-.44,2.565,.225)}),Ep(t,o);for(const[p,m,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,m,v-.032,v,3.52,3.6),o("stucco",p,m,v-.12,1.93,6.23,6.36),o("coping",p,m,v-.19,v-.12,6.29,6.36);const i=Math.ceil((m-p)/.166);for(let c=0;c<i;c++){const d=p+(c+.5)*(m-p)/i;Bt(e("roof"),Q0(d,v-.2,6.39),Q0(d,1.95,6.54),.083,.071,10)}}Bt(e("painted"),Q0(19.63,1.046,.59),Q0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Bt(n,Q0(19.63,1.046,p),Q0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const m=-1.93+p*.031,v=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,v),o("painted",8.8,9.2,m,m+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Bt(n,Q0(9.58,-1.88,1.05),Q0(9.58,-1.88,3.58),.057,.034,10),Bt(n,Q0(9.58,-1.88,1.05),Q0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const m=-.905+p*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let p=0;p<3;p++)for(let m=0;m<2;m++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function l(p,m,v,i,c,d){const u=(x,b)=>ze(Q0(x,b,_a(x)+d)),h=[u(m,i),u(m,c),u(v,c),u(v,i)];e(p).quad(h[0],h[1],h[2],h[3]);const g=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const b=h[x],y=h[(x+1)%4];e(p).quad([b[0],b[1]-g,b[2]],[y[0],y[1]-g,y[2]],y,b)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)l("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,m,v,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=m-i/2,d=m+i/2,u=p-v/2,h=p+v/2;if(l("ironBlack",u,h,c,d,.003),l(p<15?"coping":"ironGreen",u+.012,h-.012,c+.012,d-.012,.005),p>15){for(let g=c+.025;g<d-.018;g+=.016)l("ironBlack",u+.018,h-.018,g,g+.005,.0065);if(p<29)for(let g=u+.025;g<h-.018;g+=.022)l("ironBlack",g,g+.004,c+.018,d-.018,.0075);for(const g of[-.019,.019])l("ironBlack",p-.01,p+.01,m+g-.015,m+g+.015,.009)}else l("ironBlack",p-.013,p+.013,m-.011,m+.011,.007)}}const $2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function jp(t,o){const e=new uo;e.name="W1";const s=new Map;function r(d){return s.has(d)||s.set(d,new F0),s.get(d)}const n=(d,u,h)=>{const[g,x]=d===Xr?Ti(u):ve(d,u);return[g,h,x]},a=(d,u,h,g,x,b,y)=>{if(d==="coping"){To(r(d),[n(u,g,y),n(u,x,y),n(h,x,y),n(h,g,y)],y-b);return}const[z,S]=ve((u+h)/2,(g+x)/2);b>0&&r(d).quad(n(u,g,b),n(h,g,b),n(h,x,b),n(u,x,b)),r(d).obox(z,S,Ks.ax,Ks.az,h-u,x-g,b,y)};function f(d,u,h,g=!0){const x=new K0(u.build(),h);x.name=d,x.receiveShadow=!0,x.castShadow=g,e.add(x)}const l=new F0;for(let d=1;d<Ca.length;d++){const[u,h]=Ca[d-1],[g,x]=Ca[d],b=d===4?1.12:1.03;l.quad(n(u,-b,h),n(u,b,h),n(g,b,x),n(g,-b,x));for(const y of[-1,1]){if(y<0&&u===10.1)continue;const z=b*y,S=[n(u,z,0),n(g,z,0),n(g,z,x),n(u,z,h)];y<0&&S.reverse(),r("stucco").quad(S[0],S[1],S[2],S[3])}}const p=r("stucco");l.quad(n(10.1,-1.5,.57),n(10.1,-1.03,.57),n(11.5,-1.03,.57),n(11.5,-1.5,.57)),p.quad(n(11.5,-1.5,0),n(10.1,-1.5,0),n(10.1,-1.5,.57),n(11.5,-1.5,.57));function m(d,u,h,g){p.quad(n(d,u,0),n(d,h,0),n(d,h,g),n(d,u,g))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),f("W1-paving",l,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const u=d<0?-1.08:.99,h=u+.09,g=r("painted"),x=_a(2)+.023,b=_a(6.4)+.023;g.quad(n(2,u,x),n(2,h,x),n(6.4,h,b),n(6.4,u,b));for(const[y,z,S]of[[2,6.4,h],[6.4,2,u]])g.quad(n(y,S,0),n(z,S,0),n(z,S,_a(z)+.023),n(y,S,_a(y)+.023));g.quad(n(2,u,0),n(2,h,0),n(2,h,x),n(2,u,x)),g.quad(n(6.4,h,0),n(6.4,u,0),n(6.4,u,b),n(6.4,h,b))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(d,u,h,g)=>({left:ve(d,u),right:ve(d,h),base:0,top:g});ha(r("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),ha(r("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(d,u,h,g){const{s:x,face:b,width:y,sill:z,head:S}=$2[d],w=x-y/2,M=x+y/2,k=d===0?1.26:1.91;d===0?$e(r("stucco"),Ks,b,k,[[u,0],[h,0],[h,g],[x+_s,g],[x+_s,S],[M,S],[M,z],[w,z],[w,S],[x-_s,S],[x-_s,g],[u,g]]):$e(r("stucco"),Ks,b,k,[[u,0],[h,0],[h,g],[u,g]],[[[w,z],[M,z],[M,S],[w,S]]]),a("timberDark",w,M,b+.12,b+.18,z,S),d&&a("painted",u,h,b-.05,b,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new K0(new Po(.48,1.05,Is.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Is.x,Is.soil/2,Is.z),c.receiveShadow=!0,e.add(c),Dp(e,a,r,$2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var u;d instanceof K0&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((u=d.material.map)==null||u.dispose(),d.material.dispose()))})};for(const[d,u]of s)f("W1-"+d,u,t[d]);return e}const Hs=.051;function Rp(t){const o=new uo;o.name="Eva-steps",o.position.set(sn.ox,0,sn.oz),o.rotation.y=Math.atan2(-sn.az,sn.ax);const e=new F0,s=new F0,[r,n]=ge.across;ge.risers.forEach((l,p)=>{const m=ge.risers[p+1]??ge.end,v=.5*(p+1)/ge.risers.length,i=v-Hs;e.box(l,0,r,m,i,n),s.box(l,i,r,l+Hs,v,n),s.quad([l+Hs,i,r],[l+Hs,v,r],[m,v,r],[m,i,r]),s.quad([m,i,n],[m,v,n],[l+Hs,v,n],[l+Hs,i,n]),s.quad([m,i,r],[m,v,r],[m,v,n],[m,i,n])});function a(l,p,m){const v=(u,h)=>e.vertex([u,h,l],[0,0,m],u,h),i=v(0,0),c=v(p,0),d=v(p,.5*p/ge.end);e.tri(i,m>0?c:d,m>0?d:c)}a(-.64,ge.end,-1),a(r,ge.risers[0],1);for(const[l,p]of[[-1.05,-.64],[n,1.05]])e.quad([ge.end,0,l],[ge.end,0,p],[ge.end,.5,p],[ge.end,.5,l]);const f=E0({key:"eva-stone",surface:`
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
}`});for(const l of[new K0(e.build(),t.painted),new K0(s.build(),f)])l.name=l.material===f?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const Fr=Kc.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Wp="elena-south-lawn-west-wall",Ys=(t,o)=>Z0(t,[o[0]-t[0],o[1]-t[1]]),ur=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function ms(t){return(o,e,s,r,n,a,f)=>{const[l,p]=rt(t,(e+s)/2,(r+n)/2);o.obox(l,p,t.ax,t.az,Math.abs(s-e),Math.abs(n-r),a,f)}}function Fc(t,o,e,s){for(let r=1;r<o.length;r++){const n=o[r-1],a=o[r];ms(Ys(n,a))(t,-.012,ur(n,a)+.012,-e/2,e/2,0,s)}}function Nc(t,o,e,s,r=!1,n=!1,a){const f=e/2,l=Math.min(.02,f*.68),p=o.map(([c,d])=>new qe(c,d)),m=[],v=(c,d,u=0)=>{const h=[];a!==void 0&&(u=Math.max(u,a-s));const g=(x,b,y,z)=>h.push(t.vertex([c.x-d.y*x,b>0?b+u:0,c.y+d.x*x],[-d.y*y,z,d.x*y],x,b));g(-f,0,-1,0);for(const x of[-1,1])for(let b=0;b<=5;b++){const y=(x<0?b:5-b)*Math.PI/10;g(x*(f-l+l*Math.cos(y)),s-l+l*Math.sin(y),x*Math.cos(y),Math.sin(y))}g(f,0,1,0),m.push(h)},i=p.length;p.forEach((c,d)=>{const u=c.clone().sub(p[(d+i-1)%i]).normalize(),h=p[(d+1)%i].clone().sub(c).normalize();if(!r&&(d===0||d===i-1)){if(v(c,d===0?h:u,n&&d===0?de:0),n&&d===0){const z=S0(ie,c.x,c.y)[0],S=h.x*ie.ax+h.y*ie.az;v(c.clone().addScaledVector(h,(_o-z)/S),h,de)}return}const g=Math.atan2(u.cross(h),u.dot(h));if(Math.abs(g)<.001){v(c,h);return}const x=f+.006,b=c.clone().addScaledVector(u,-x*Math.tan(Math.abs(g)/2)),y=b.clone().addScaledVector(new qe(-u.y,u.x),Math.sign(g)*x);for(let z=0;z<=10;z++){const S=g*z/10,w=b.clone().rotateAround(y,S),M=n&&d===1?de*S0(ie,w.x,w.y)[0]/_o:0;v(w,new qe(Math.cos(u.angle()+S),Math.sin(u.angle()+S)),M)}}),r&&m.push(m[0]);for(let c=1;c<m.length;c++){const d=m[c-1],u=m[c];for(let h=1;h<d.length;h++)t.tri(d[h-1],d[h],u[h]),t.tri(d[h-1],u[h],u[h-1])}if(!r)for(const c of[m[0].slice().reverse(),m[m.length-1]]){const d=c.map(g=>t.pos.slice(g*3,g*3+3)),u=new tt().subVectors(new tt(...d[1]),new tt(...d[0])).cross(new tt().subVectors(new tt(...d[d.length-1]),new tt(...d[0]))).normalize(),h=d.map(g=>t.vertex(g,[u.x,u.y,u.z],0,g[1]));for(let g=2;g<h.length;g++)t.tri(h[0],h[g-1],h[g])}}function Cp(t){const{s:o,o:e}=Ps.lamp,s=(n,a)=>rt(oo,o+n,e+a),r=(n,a,f=16,l=[0,0])=>{const p=a.map(([v,i])=>Array.from({length:f},(c,d)=>{const u=.081+(v-2.802)*.045/.333,h=(d+.5)*2*Math.PI/f,g=f===4?Math.SQRT2:1,[x,b]=s(i*g*Math.cos(h)+l[0]*u,i*g*Math.sin(h)+l[1]*u);return[x,v,b]})),m=(v,i)=>n.horizontal(p[v].map(([c,,d])=>[c,d]),a[v][0],i);m(0,!1);for(let v=1;v<p.length;v++)for(let i=0;i<f;i++){const c=(i+1)%f;n.quad(p[v-1][i],p[v][i],p[v][c],p[v-1][c])}m(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const n of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[n,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Lp(t,o,e,s,r){const n=new F0;for(const bt of Fr)n.horizontal(bt,.098);const a=new K0(n.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const f=new F0;for(const bt of Kc.borders){const u0=bt.id==="cervantes-elena-lawn-1-curb",g0=u0?[Fr[0][3],...bt.points]:bt.points;Nc(f,g0,.106,.145,!1,u0)}const l=Kc.regions.find(bt=>bt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const bt of ra.planters)Nc(f,bt.ring,bt.wall,bt.height,!0);const p=Z0(Xe.origin,Xe.along),m=Xe.steps[0],[v,i]=S0(ie,...rt(p,m.width/2+.07,m.back)),c=.235,d=(Xe.bed.height-c)*_o/de;Nc(f,[[5.02,.85],[d,.85],[v,.85],[v,i]].map(([bt,u0])=>rt(ie,bt,u0)),.14,c,!1,!0,Xe.bed.height);const h=new K0(f.build(),o.lawnLime);h.name="elena-lawn-lime",h.receiveShadow=h.castShadow=!0,e.add(h);const g=(bt,u0,g0,Qt,jt)=>{const f0=ms(bt),e0=u0-g0/2,$t=u0+g0/2,c0=Math.sign(jt);for(let A0=0;A0<10;A0++){const Vt=e0+g0*A0/10;f0(t.timberDark,Vt,Vt+g0/10-.004,jt,jt+c0*.033,.07,Qt)}for(const A0 of[e0-.09,$t])f0(t.painted,A0,A0+.09,jt,jt+c0*.085,0,Qt+.12);f0(t.painted,e0-.1,$t+.1,jt,jt+c0*.12,Qt,Qt+.12),f0(t.terra,e0-.04,$t+.04,jt,jt+c0*.2,0,.1),f0(t.ironB,$t-.17,$t-.08,jt+c0*.03,jt+c0*.094,1,1.046)};for(const bt of br.walls.filter(u0=>u0.id.startsWith("elena-south-")))for(let u0=1;u0<bt.points.length;u0++){const g0=bt.points[u0-1],Qt=bt.points[u0],jt=Ys(g0,Qt),f0=ur(g0,Qt),e0=bt.thickness/2,$t=ms(jt),c0=bt.id==="elena-south-mouth-patio-wall"&&u0===1,A0=c0?.765:0,Vt=c0?.142:0;if(c0&&$t(t.painted,0,f0,-e0,e0,0,Vt),$t(t.painted,A0,f0,-e0,e0,Vt,bt.height),$t(t.painted,A0-.025,f0+.025,-e0-.03,e0+.03,bt.height,bt.height+.065),c0){const Yt=e0+.03;t.painted.horizontal([rt(jt,A0-.025,-Yt),rt(jt,f0+.025,-Yt),rt(jt,f0+.025,Yt),rt(jt,A0-.025,Yt)],bt.height,!1)}for(const Yt of bt.doors){const[H]=S0(jt,Yt.at[0],Yt.at[1]);H>0&&H<f0&&g(jt,H,Yt.width,Yt.height,-e0)}for(const Yt of Ps.climbers.filter(H=>H.wall===bt.id&&H.segment===u0-1)){const H=Yt.side==="west"?1:-1;r.push({p:rt(jt,Yt.from,H*e0),q:rt(jt,Yt.to,H*e0),n:[H*jt.cx,H*jt.cz],top:Yt.height+.24,base:Yt.height*.46})}if(bt.id===Wp&&u0===1){const Yt=Ps.sign;[...Yt.plaques].reverse().forEach((H,it)=>{const[yt,at]=rt(jt,Yt.from+Yt.plaqueWidth/2+it*(Yt.plaqueWidth+Yt.gap),-e0);s.push({x:yt,z:at,y:Yt.y,nx:-jt.cx,nz:-jt.cz,text:H,w:Yt.plaqueWidth,h:Yt.plaqueHeight,darkTiles:!0})})}}for(const bt of Ps.facade){const u0=ms(Ys(bt.face[0],bt.face[1]));for(const g0 of bt.boxes)u0(t.painted,g0.along[0],g0.along[1],-g0.out[1],-g0.out[0],g0.y[0],g0.y[1])}const x=ra.planters.find(bt=>bt.id==="elena-south-east-bed-mouth");t.coir.horizontal(x.ring,.108),Cp(t);const{wall:b,pergola:y,steps:z}=Ln,[S,w]=b.points,M=Ys(S,w);Fc(t.painted,b.points,b.thickness,b.height),Fc(t.painted,b.points,b.thickness+.05,.14),g(M,b.door.along,b.door.width,b.door.height,b.thickness/2);const[k,I]=y.points,A=Ys(k,I),q=ur(k,I),_=ms(A),G=y.depth/2,T=y.width/2;for(const bt of[0,q])_(t.ironG,bt-T/2,bt+T/2,-.05,.05,0,y.height),_(t.ironG,bt-T,bt+T,-.08,.08,0,.18),_(t.painted,bt-T,bt+T,-G,G,y.height-.1,y.height+.04);const E=new Kn;E.moveTo(-.1,0),E.quadraticCurveTo(q/2,.36,q+.1,0),E.lineTo(q+.1,.13),E.quadraticCurveTo(q/2,.49,-.1,.13),E.closePath();const R=new gs(E,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(A.az,A.ax));for(const bt of[-G,0,G-.094]){const u0=new K0(R,o.painted),[g0,Qt]=rt(A,0,bt);u0.position.set(g0,y.height,Qt),u0.castShadow=u0.receiveShadow=!0,e.add(u0)}for(let bt=0;bt<=12;bt++){const u0=bt/12,g0=y.height+.105+.18*(1-(2*u0-1)**2);_(t.timberDark,u0*q-.022,u0*q+.022,-G-.06,G+.06,g0,g0+.05)}const D=Aa.planter,j=pi;Fc(t.painted,[...j,j[0]],D.wall,D.height),t.coir.horizontal(j,D.height-.025);const W=ms(C1);W(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((bt,u0)=>{const g0=z.risers[u0+1]??z.end,Qt=Xn*(u0+1)/z.count;W(t.painted,bt,g0,-.41,.41,0,Qt),W(t.terra,bt+.065,g0,-.39,.39,Qt,Qt+.004)});const L=ms(sn),N=$n.gatewayAlong,U=$n.opening/2,V=.51+$n.height;for(const bt of[-1,1]){L(t.painted,N-.15,N+.15,bt*U,bt*(U+$n.pierWidth),0,V);for(let u0=0;u0<=9;u0++){const g0=N-.95+u0*.09;L(t.ironG,g0-.01,g0+.01,bt*.816,bt*.842,.54,V-.08)}for(const u0 of[.54,.73,1.52,V-.3,V-.1])L(t.ironG,N-.97,N-.12,bt*.807,bt*.85,u0,u0+.03)}L(t.painted,N-.15,N+.15,-U-$n.pierWidth,U+$n.pierWidth,V,V+$n.headHeight),L(t.painted,N-.2,N+.2,-U-.33,U+.33,V+$n.headHeight,V+$n.headHeight+.07);const B=Aa.gateway,[$,O]=B.points,Z=Ys($,O),dt=ms(Z),st=Ys(Aa.lane.from,Aa.lane.to),kt=-S0(st,...$)[1]/(Z.ax*st.cx+Z.az*st.cz),[Ct,Ft]=B.opening.map(bt=>kt+bt),m0=B.pier;dt(t.painted,0,Ct,-.125,.125,0,B.height),dt(t.painted,Ft,ur($,O),-.125,.125,0,B.height);for(const bt of[Ct-m0.width,Ft])dt(t.painted,bt,bt+m0.width,-.37/2,m0.depth/2,0,m0.height);dt(t.painted,Ct,Ft,-.125,.125,B.height,m0.height),dt(t.painted,Ct-.46,Ft+.46,-.23,.23,m0.height,m0.height+.1);for(let bt=0;bt<14;bt++)dt(t.ironB,Ft-.042,Ft,.11+bt*.106,.126+bt*.106,.05,1.95);for(const bt of[.05,.88,1.92])dt(t.ironB,Ft-.046,Ft,.11,1.51,bt,bt+.04)}const pi=[...Aa.planter.ring,...Ln.cap.ring.slice(1,-1).reverse()];function Fp(t){const o=Y0+.3,e=Y0+T1+.12,s=la/2+.04;for(const{side:r,bays:n}of Ha){const a=(f,l,p,m,v,i,c)=>{const[d,u]=rt(I0,(l+p)/2,r*(m+v)/2);f.obox(d,u,I0.ax,I0.az,p-l,v-m,i,c),i>0&&f.horizontal(_e(I0,l,p,r*m,r*v),i,!1)};for(const f of n)a(t.stucco,f-s-.005,f+s+.005,o-.005,e+.005,ss-.005,5.8),a(t.stucco,f-s-.005,f+s+.005,e-.06,e+.005,0,ss);a(t.stucco,.003,1.02,o-.005,Y0+1.005,ss-.005,5.76),a(t.painted,-.32,.035,Y0-.115,o+.018,0,.74),a(t.painted,-.33,.048,Y0-.126,o+.028,.74,.776)}}const U2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Vc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Np=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:U2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:U2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Vc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Vc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Vc}],Vp=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Bp(t,o){const e=(s,[r,n])=>{const a=s.to[0]-s.from[0],f=s.to[1]-s.from[1],l=Math.hypot(a,f),p=((r-s.from[0])*a+(n-s.from[1])*f)/l;return p>-.05&&p<l+.05&&Math.abs((r-s.from[0])*f-(n-s.from[1])*a)/l<.12};return Np.find(s=>e(s,t)&&e(s,o))}function $p(t,o,e,s){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),n=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=n[0]*o.d[0]+n[1]*o.d[1]>0,f=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=h=>f+(a?h:-h),p=(h,g,x)=>[o.p[0]+o.d[0]*h+o.n[0]*g,x,o.p[1]+o.d[1]*h+o.n[1]*g],m=(h,g,x,b,y,z,S)=>{const[w,,M]=p((g+x)/2,(b+y)/2,0);h.obox(w,M,o.d[0],o.d[1],Math.abs(x-g),Math.abs(y-b),z,S)},v=(h,g,x,b=[])=>{const y=h.vertexCount,z=[g,...b].flat(),S=[o.n[0],0,o.n[1]];for(const[M,k]of z)h.vertex(p(M,x,k),S,M,k);const w=M=>M.map(([k,I])=>new qe(k,I));for(const[M,k,I]of Cs.triangulateShape(w(g),b.map(w))){const[A,q,_]=[z[M],z[k],z[I]];(q[0]-A[0])*(_[1]-A[1])-(q[1]-A[1])*(_[0]-A[0])>0?h.tri(y+M,y+I,y+k):h.tri(y+M,y+k,y+I)}},i=h=>Math.min(.24,h*.16),c=(h,g=0)=>{const x=l(h.u),b=h.width/2+g,y=i(h.width),z=[[x-b,h.y],[x+b,h.y]];for(let S=0;S<=14;S++){const w=1-S/7;z.push([x+w*b,h.top+g-y*w*w])}return z},d=h=>l(h)>=0&&l(h)<o.len,u=e.openings.filter(h=>l(h.u)-h.width/2>0&&l(h.u)+h.width/2<o.len);v(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,u.map(h=>c(h)));for(const h of u){const g=c(h),x=l(h.u),b=h.width/2,y=i(h.width);g.forEach(([w,M],k)=>{const[I,A]=g[(k+1)%g.length],q=[p(w,0,M),p(I,0,A),p(I,-.17,A),p(w,-.17,M)];t.painted.quad(q[0],q[1],q[2],q[3]),t.painted.quad(q[3],q[2],q[1],q[0])}),v(h.kind==="window"?t.glass:t.timberDark,g,-.17+.01);const z=w=>h.top-y*((w-x)/b)**2,S=-.17+.02;if(h.kind==="window"){m(t.timberDark,x-.03,x+.03,S,S+.03,h.y,h.top-.01);for(const w of[.28,.54,.8])m(t.timberDark,x-b,x+b,S,S+.025,h.y+(h.top-h.y)*w,h.y+(h.top-h.y)*w+.03);for(const w of[-1,1])m(t.timberDark,x+w*(b+.02)-.02,x+w*(b+.02)+.02,0,.42,h.y+.02,h.top-y),m(t.timberDark,x+w*(b-.03)-.03,x+w*(b-.03)+.03,S,S+.04,h.y,h.top-y);m(t.timberDark,x-b-.05,x+b+.05,0,.09,h.y-.06,h.y)}else{const w=h.width>1.4?4:2,M=h.width/w;for(let k=0;k<w;k++){const I=x-b+k*M+.012,A=I+M-.024,q=Math.min(z(I),z(A))-.03;for(const[_,G]of[[I,I+.055],[A-.055,A]])m(t.timber,_,G,S,S+.04,h.y+.02,q);for(const _ of[h.y+.02,h.y+(q-h.y)*.46,q-.08])m(t.timber,I,A,S,S+.038,_,_+.08);if(h.kind==="door")for(const[_,G]of[[.12,.44],[.55,.94]])m(t.timber,I+.1,A-.1,S,S+.03,h.y+(q-h.y)*_,h.y+(q-h.y)*G);else for(let _=h.y+.13;_<q-.09;_+=.058)m(t.timber,I+.05,A-.05,S+.004,S+.03,_,_+.036)}h.y<.3&&m(t.timberDark,x+.03,x+.06,S+.04,S+.08,1.02,1.12),h.y<.3?m(t.terra,x-b,x+b,-.17,.02,0,h.y+.005):m(t.painted,x-b-.08,x+b+.08,0,.09,h.y-.07,h.y)}if(h.hood){const M=b+.3,k=Array.from({length:17},(I,A)=>{const q=2*A/16-1;return[x+q*M,h.top+.36-y*1.1*q*q]});for(let I=0;I<16;I++)for(const[A,q,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=k[I],[E,R]=k[I+1],D=j=>{t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])};D([p(G,A,T+q),p(E,A,R+q),p(E,A,R+_),p(G,A,T+_)]),D([p(G,0,T+_),p(E,0,R+_),p(E,A,R+_),p(G,A,T+_)]),D([p(G,0,T+q),p(E,0,R+q),p(E,A,R+q),p(G,A,T+q)])}}if(h.rail){const w=h.y,M=b+.12;m(t.painted,x-M,x+M,0,.24,w-.09,w),m(t.ironB,x-M,x+M,.2,.23,w+.93,w+.96);for(let k=x-M;k<=x+M+.01;k+=.115)m(t.ironB,k-.007,k+.007,.208,.222,w,w+.93);for(const k of[-1,1])m(t.ironB,x+k*M-.01,x+k*M+.01,0,.23,w+.93,w+.96)}}if(e.bay&&d((e.bay.from+e.bay.to)/2)){const{from:h,to:g,top:x}=e.bay,[b,y]=[l(h),l(g)].sort((M,k)=>M-k),z=e.openings.find(M=>M.y<.3&&M.u>h&&M.u<g),S=[[b,0],[b,x],[y,x],[y,0]],w=c(z,.02).slice(2);v(t.stucco,[...S,[l(z.u)+z.width/2+.02,0],...w,[l(z.u)-z.width/2-.02,0]],.09);for(const M of[b,y])for(const k of[!1,!0]){const I=[p(M,0,0),p(M,.09,0),p(M,.09,x),p(M,0,x)];k&&I.reverse(),t.stucco.quad(I[0],I[1],I[2],I[3])}for(const[M,k,I]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])m(t.painted,b-M+.09,y+M-.09,0,M,x+k,x+I)}if(e.balcony&&d((e.balcony.from+e.balcony.to)/2)){const{from:h,to:g,floor:x,depth:b}=e.balcony,[y,z]=[l(h),l(g)].sort((T,E)=>T-E);m(t.timberDark,y,z,0,b,x-.1,x),m(t.painted,y-.04,z+.04,0,b+.05,x-.2,x-.1);const S=o.H-.42;for(const T of[y+.07,z-.07]){m(t.timberDark,T-.055,T+.055,b-.13,b-.02,x,S),Bt(t.timberDark,new tt(...p(T,.01,x-.95)),new tt(...p(T,b*.62,x-.2)),.05),m(t.timberDark,T-.03,T+.03,0,b-.1,x+.88,x+.94);for(let E=.1;E<b-.15;E+=.125)m(t.timberDark,T-.016,T+.016,E,E+.032,x,x+.88)}m(t.timberDark,y,z,b-.11,b-.04,x+.88,x+.94);for(let T=y+.17;T<z-.12;T+=.125)m(t.timberDark,T-.016,T+.016,b-.09,b-.058,x,x+.88);m(t.timberDark,y,z,b-.14,b,S,S+.14);const w=b+.3,M=S+.16,k=o.H+.02,I=Math.hypot(w,k-M),A=z-y+.3,q=[p(y-.15,w,M),p(z+.15,w,M)],_=[p(z+.15,0,k),p(y-.15,0,k)];t.roof.quadUV(q[1],q[0],_[1],_[0],[A,0],[0,0],[0,I],[A,I]),t.roof.quadUV(q[0],q[1],_[0],_[1],[0,0],[A,0],[A,I],[0,I]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(q[0]),G(q[1]),G(_[0]),G(_[1])),t.soffit.quad(G(_[1]),G(_[0]),G(q[1]),G(q[0])),m(t.eaveClay,y-.15,z+.15,w-.05,w+.03,M-.07,M+.05)}for(const[h,g]of e.lamps){if(!d(h))continue;const x=l(h);m(t.painted,x-.07,x+.07,0,.03,g-.02,g+.34),m(t.lantern,x-.055,x+.055,.04,.15,g+.03,g+.27);for(const z of[-1,1])for(const S of[.035,.145])m(t.painted,x+z*.06-.01,x+z*.06+.01,S,S+.018,g,g+.3);m(t.painted,x-.085,x+.085,.02,.18,g+.29,g+.33),m(t.painted,x-.075,x+.075,.025,.17,g-.02,g+.02);const[b,,y]=p(x,.1,0);s.push({x:b,y:g+.15,z:y,hanging:!1})}}function Up(t,o,e,s){const r=Math.min(1,o),n=new Ve,a=new tt,f=new yr,l=new bn,p=new tt,m=new P0;function v(L,N,U,V,B,$){const O=$();for(let Z=0;Z<5;Z++){const dt=Z%2?-1:1,st=U+(Z<2?.38:Z<4?.02:-.46),kt=N+dt*(Z<2?1.25:Z<4?.59:.13);f.set(st,kt,dt*P($,.12,.56),"YXZ");const Ct=V*P($,.82,1.12)*(Z===4?.78:1);n.compose(L,l.setFromEuler(f),a.set(1.16*Ct,Ct,Ct)),m.setRGB(.044+O*.048,.116+O*.056,.027+O*.01),t.add(n,m.multiplyScalar(B*(.74+.13*Z)*P($,.84,1.14)))}}const i=s0(2459);for(const L of e.slice(-6,-4)){const N=L.getAttribute("position");for(let U=0;U<240*r;U++){p.fromBufferAttribute(N,Math.floor(i()*N.count));const[V,B]=S0(I0,p.x,p.z),$=p.y-C0;if(V>8.43||$<.62||Math.abs(B)<.57||Math.abs(B)>1.48)continue;const O=X0.smoothstep($,.73,1.26),Z=Math.atan2(p.x-I0.ox-I0.ax*8.25-I0.cx*Math.sign(B),p.z-I0.oz-I0.az*8.25-I0.cz*Math.sign(B));v(p,Z,1.45-.77*O,P(i,.058,.093),.46+.84*O,i)}}const{from:c,to:d}=ro.lane,u=Z0(c,[d[0]-c[0],d[1]-c[1]]),h=s0(2974),g=Math.atan2(-u.cx,-u.cz);for(let L=0;L<13;L++){const N=18.65+.1*L,U=Math.max(1.04,1.32-.341*(N-18.55)),[V,B]=rt(u,N,U);for(let $=0;$<9*r;$++){const O=.29+.345*(($*.618+h()*.23)%1),Z=P(h,.105,.177)*(O>.56?.67:1),[dt,st]=rt(u,N+P(h,-.065,.065),U-Z);s(V,Math.min(.32,O-.024),B,dt,O,st,.004,.0015);const kt=g+P(h,-.54,.54);v(p.set(dt,O,st),kt,1.88-1.78*O,P(h,.061,.087),.22+1.52*O,h),v(p.lerp(new tt(V,Math.min(.32,O-.024),B),.25),kt+.68,1.34,.074,.23+.88*O,h)}}const x=s0(297419),[b,y]=rt(u,19.85,1.04),z=Math.atan2(u.ax,u.az),S=new tt(b,.265,y);for(let L=0;L<Math.ceil(32*Math.sqrt(r));L++){const N=(L*.618+x()*.14)%1,U=.255+.338*N,V=P(x,.89,1.005),B=P(x,19.936,19.98)-.045*N*N,[$,O]=rt(u,B,V);s(b,S.y,y,$,U,O,.005,.0017),v(p.set($,U,O),z,1.46-.81*N,P(x,.071,.087),.67+.67*N,x),v(p.lerp(S,.32),g,1.26,.079,.53+.41*N,x)}const w=new tt,M=[[1.3,.84,1.03,.04],[2.2,1.13,.9,-.08],[4.7,1.39,.86,.09],[5.6,1.73,.72,.04]];for(const[L,N,U,V]of M){const[B,$]=rt(me,L,1.09),O=.36+.18*(N-.4);s(B,.308,$,B,O,$,.034,.022);const Z=[[-.195,.56,.204,.151,.14],[L===2.2?.016:.188,.59,L===2.2?.094:.197,.163,.148],[V,.58+(N-.58)*.5,.255,.172,(N-.58)*.5]];for(const[dt,[st,kt,Ct,Ft,m0]]of Z.entries()){const bt=s0(280600+Math.round(L*10)*3+dt),[u0,g0]=rt(me,L+st,1.068);s(B,O,$,u0,kt,g0,.017,.009);const Qt=new Ko(1,1),jt=Qt.getAttribute("position");for(let e0=0;e0<jt.count;e0++){const $t=jt.getX(e0),c0=jt.getY(e0),A0=jt.getZ(e0),Vt=1+.084*Math.sin(6*$t+5*c0+3*A0+L),[Yt,H]=rt(me,L+st+Ct*$t*Vt+V*c0*.35,1.068+Ft*A0*Vt);jt.setXYZ(e0,Yt,kt+m0*c0*Vt,H)}Qt.computeVertexNormals(),e.push(Qt);const f0=Math.ceil((24+m0*72)*Math.sqrt(r));for(let e0=0;e0<f0;e0++){const $t=3*Math.floor(bt()*jt.count/3);p.fromBufferAttribute(jt,$t).lerp(w.fromBufferAttribute(jt,$t+1),bt()),p.lerp(w.fromBufferAttribute(jt,$t+2),1-Math.sqrt(bt()));const c0=(p.y-kt)/m0,A0=Math.atan2(p.x-u0,p.z-g0),Vt=P(bt,.079,.113);v(p,A0,1.33-.83*c0,Vt,U*(.94+.39*c0),bt)}}}const k=s0(297465);for(const L of[6.5,7.4])for(let N=0;N<6;N++){const U=L+(N-2.5)*.126,[V,B]=rt(me,U,.841),$=P(k,.475,.535);s(V,.31,B,V,$,B,.007,.004);const O=new Ko(1,1).scale(.088,.139,.034).rotateY(-Math.atan2(me.az,me.ax)).translate(V,$,B);e.push(O);const Z=O.getAttribute("position");for(let dt=0;dt<Math.ceil(32*Math.sqrt(r));dt++){const st=3*Math.floor(k()*Z.count/3);p.fromBufferAttribute(Z,st).lerp(w.fromBufferAttribute(Z,st+1),k());const kt=(p.y-$)/.139;v(p,g,1.14-.62*kt,.024,1.06+.38*kt,k)}}const I=ro.walls.find(L=>L.id==="elena-north-patio-east"),A=I.doors[0],q=Z0([me.ox,me.oz],[u.ax,u.az]),_=S0(q,A.at[0],A.at[1])[0],G=(L,N,U)=>{const[V,B]=rt(q,_+L,-N);return new tt(V,I.height+U,B)},T=(L,N,U)=>s(L.x,L.y,L.z,N.x,N.y,N.z,U,.65*U),E=s0(297418),R=s0(297436),D=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];T(G(1.27,1.17,-.19),D[4],.034);for(let L=1;L<D.length;L++){T(D[L-1],D[L],.022);for(let N=0;N<7;N++){const U=D[L-1].clone().lerp(D[L],(N+E())/7),V=L<=4,B=U.clone().addScaledVector(new tt(u.ax,0,u.az),P(E,-.12,.12));B.y+=P(E,.035,.18);const $=B.clone().addScaledVector(new tt(u.cx,0,u.cz),P(E,.08,.245));$.y=Math.max(I.height+(V?.435:.19),B.y+P(E,-.27,.18)),T(U,B,.009),T(B,$,.006);for(let O=0;O<Math.ceil(7*Math.sqrt(r));O++){p.copy(B).lerp($,R());const Z=X0.smoothstep(p.y-I.height,.24,.69);v(p,g+Math.PI+P(R,-1.54,1.54),P(R,.78,1.99),P(R,.085,.118),.72+.9*Z,R)}}}const j=s0(297419),W=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];T(D[4],W[7],.029);for(let L=1;L<W.length;L++){const N=W[L-1],U=W[L];T(N,U,.015);for(let V=0;V<7;V++){const B=N.clone().lerp(U,(V+.5)/7),[$]=S0(q,B.x,B.z),O=$<_+.795,Z=O?.38:.123,dt=G($-_+P(j,-.039,.039),P(j,.912,1.22),Z+P(j,0,O?.125:.207));T(B,dt,.007);for(let st=0;st<Math.ceil(5*Math.sqrt(r));st++){p.copy(B).lerp(dt,(st+1)/5);const kt=Math.min(.093,(p.y-I.height-(O?.3:.055))*.8);v(p,g+Math.PI+P(j,-1.25,1.25),P(j,.61,2.21),kt,P(j,.75,1.4),j)}}}}function Op(t){const o=t.place,{trunk:e}=t,s=Math.sqrt(t.density);function r(i,c,d,u){const h=c[0]-i[0],g=c[1]-i[1],x=c[2]-i[2],b=Math.hypot(h,g,x);if(b<1e-4)return;const y=Math.min(.25,d*.55/b),z=Math.min(.25,u*.55/b);e(i[0]-y*h,i[1]-y*g,i[2]-y*x,c[0]+z*h,c[1]+z*g,c[2]+z*x,d,u)}const n=yn.planting,a=Re.planting;v(Bc(O2(yn.outline,-.07),2),yn.rise+.09,yn.rise+n.height,s0(31701),1),zl.forEach((i,c)=>v(Bc(i,2),no+.13,no+a.height,s0(31690+c),0));const[f,l,p]=t.deckRow,m=[[f,p-.29],[f,p+.29],[l,p+.29],[l,p-.29]];v(Bc(m,2),.09,.82,s0(31671),0,!0);function v(i,c,d,u,h,g=!1){const x=Yp(i,.17),b=x.length,y=9,z=.13,S=O=>{if(O>y-4){const dt=(O-y+4)*Math.PI/6;return[d-z+Math.sin(dt)*z,(1-Math.cos(dt))*z]}const Z=O/(y-3);return[c+(d-z-c)*Z,(h?.2:.13)*(1-X0.smoothstep(Z,0,.45))]},w=(O,Z)=>{const[dt,st]=S(O),[kt,Ct]=x[Z%b],[Ft,m0]=vr(x,Z%b),bt=.024*Math.sin(kt*4.1+dt*3.4)+.02*Math.sin(Ct*6.3-dt*5)+.012*Math.sin((kt+Ct)*13+dt*9);return new tt(kt-Ft*(st+bt),dt+(O?bt*.8:0),Ct-m0*(st+bt))},M=[],k=(O,Z,dt)=>M.push(...O.toArray(),...Z.toArray(),...dt.toArray()),I=mr(x)>0;for(let O=0;O<y-1;O++)for(let Z=0;Z<b;Z++){const[dt,st,kt,Ct]=[w(O,Z),w(O,Z+1),w(O+1,Z+1),w(O+1,Z)];I?(k(dt,kt,st),k(dt,Ct,kt)):(k(dt,st,kt),k(dt,kt,Ct))}const A=x.map((O,Z)=>w(y-1,Z));for(const[O,Z,dt]of Cs.triangulateShape(A.map(st=>new qe(st.x,st.z)),[]))(A[Z].z-A[O].z)*(A[dt].x-A[O].x)-(A[Z].x-A[O].x)*(A[dt].z-A[O].z)>0?k(A[O],A[Z],A[dt]):k(A[O],A[dt],A[Z]);const q=new bo;q.setAttribute("position",new Ie(M,3)),q.computeVertexNormals();const _=q.clone(),G=_.getAttribute("position"),T=_.getAttribute("normal");for(let O=0;O<G.count;O++)G.setXYZ(O,G.getX(O)-T.getX(O)*.03,G.getY(O)-T.getY(O)*.03,G.getZ(O)-T.getZ(O)*.03);t.cores.push(_);const E=new Sn,R=new tt,D=new tt,j=new tt,W=new tt,L=new tt,N=new tt,U=new Ve,V=new P0;for(let O=0;O<M.length;O+=9){E.a.fromArray(M,O),E.b.fromArray(M,O+3),E.c.fromArray(M,O+6),E.getNormal(R);const Z=Math.floor(E.getArea()*(g?180:h?640:720)*s+u());for(let dt=0;dt<Z;dt++){D.lerpVectors(E.a,E.b,u()).lerp(E.c,1-Math.sqrt(u())),j.set(0,1,0),Math.abs(R.y)>.9&&j.set(1,0,0),j.cross(R).normalize().applyAxisAngle(R,u()*Math.PI);const st=X0.smoothstep(D.y,c+.15,d),kt=u()<.1+.3*st*(.4+R.y);V.setRGB(P(u,.045,.085),P(u,.13,.215),P(u,.03,.055)).multiplyScalar((.42+.42*st+.12*h)*(.75+.5*Hp(D))),kt&&V.multiply(new P0(1.75,1.4,.95));for(const Ct of[-1,1]){W.copy(j).multiplyScalar(Ct).addScaledVector(R,P(u,.18,.75)),W.y+=P(u,-.45,.2)*(1-Math.abs(R.y)),W.normalize(),L.crossVectors(W,R).normalize().applyAxisAngle(W,P(u,-.6,.6)),U.makeBasis(L,W,N.crossVectors(L,W));const Ft=P(u,.045,.074)+P(u,.008,.032)*h;U.scale(N.set(Ft*1.15,Ft,Ft)).setPosition(D),t.hedge.add(U,V.clone().multiplyScalar(P(u,.8,1.2)))}}}for(let O=0;O<Math.abs(mr(x))*26*s;O++){const Z=Math.floor(u()*b),dt=w(y-1,Z),[st,kt]=vr(x,Z),Ct=P(u,-.05,.5),Ft=P(u,.03,.11);for(let m0=0;m0<5;m0++)o(t.hedge,dt.x-st*Ct,dt.y+Ft*m0/5,dt.z-kt*Ct,P(u,-.9,.9),m0*2.4+O,P(u,-.7,.7),P(u,.035,.06),new P0(.1,.2,.05).multiplyScalar(P(u,.6,1.1)))}const B=O2(x,-.22);for(let O=0;O<b;O+=2){const[Z,dt]=B[O],[st,kt]=x[(O+1)%b];e(Z+P(u,-.04,.04),c-.12,dt+P(u,-.04,.04),(Z+st)/2,c+P(u,.1,.24),(dt+kt)/2,P(u,.008,.017),.005)}if(g)return;const $=Math.round(mr(x)*(I?1:-1)*1.6);for(let O=0;O<$;O++){const Z=Math.floor(u()*b),dt=u()<.6,st=w(dt?y-1:y-4,Z),[kt,Ct]=vr(x,Z),Ft=dt?P(u,0,.35):-.03;for(let m0=0;m0<2;m0++)o(t.flower,st.x-kt*Ft,st.y+(dt?.035:0),st.z-Ct*Ft,P(u,-.5,.5)+(dt?-1.2:0),Math.atan2(kt,Ct),u()*6,P(u,.045,.062),new P0(.68,.018,.022))}}{const i=s0(3167),c=Gr.find(k=>{const[I,A]=S0(k.frame,...Ka.at);return I>0&&I<k.length&&Math.abs(A)<.6}),[d]=S0(c.frame,...Ka.at),u=Ka.spread/2,h=(k,I,A)=>{const[q,_]=rt(c.frame,Math.min(k,c.length-.05),-_1-Math.max(.15,I));return[q,A,_]},g=(k,I,A,q,_,G,T)=>{const E=[],R=Math.max(2,Math.round(G/.2));for(let D=0;D<R;D++){const j=q+P(i,-.3,.3),W=G/R;let L=k+Math.sin(j)*W;const N=Math.min(no+Ka.height,A+Math.cos(j)*W),U=X0.clamp(I+P(i,-.035,.035),.16,.32);Math.abs(L-d)>u&&(L=d+Math.sign(L-d)*u);const V=_*(1-.55*(D+1)/R),B=$=>Math.max(.003,$*(T?1.4:1.18));if(r(h(k,I,A),h(L,U,N),B(_*(1-.55*D/R)),B(V)),[k,I,A,q]=[L,U,N,j*.92],E.push([k,I,A]),T<3&&D&&i()<(T?.55:.7)&&g(k,I,A,q+(i()<.5?-1:1)*P(i,.5,1.15),V*.62,G*P(i,.35,.6),T+1),T>0&&A>no+1.7){const $=T===3?5:2;for(let O=0;O<$;O++){const Z=h(k+P(i,-.025,.025),I+P(i,0,.025),A+P(i,-.025,.025)),dt=i()*6,st=i()*6,kt=i()*6,Ct=P(i,.055,.09),Ft=new P0(P(i,.06,.12),P(i,.15,.24),P(i,.03,.06));O<Math.round($*s)&&o(t.leaf,...Z,dt,st,kt,Ct,Ft)}}}return E},x=g(d,.2,no,-.12,.052,1.7,0);g(...x[2],.42,.036,2.3,1);const b=g(...x[4],-.55,.036,2.2,1),y=Ka.spread-(c.length-d),z=(k,I,A)=>h(d-y*k,A,no+I);let S=h(...b[4]),w=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([k,I],A)=>{const q=z(k,I,.28+.035*Math.sin(A*2)),_=.031-A*.003;if(r(S,q,w,_),S=q,w=_,A<6){let G=q;for(let T=1;T<=5;T++){const E=z(k+T*.044+P(i,-.036,.036),I+T*(.25-A*.025),P(i,.26,.34));if(r(G,E,.016-T*.002,.014-T*.002),G=E,T>=3)for(let R=0;R<8;R++)o(t.leaf,...G,i()*6,i()*6,i()*6,P(i,.055,.094),new P0(.07,P(i,.13,.22),.045))}}else for(let G=0;G<12;G++){const T=z(k+P(i,-.026,.026),I+P(i,-.038,.038),.3);o(t.bract,...T,i()*6,i()*6,i()*6,P(i,.05,.075),new P0(P(i,.33,.54),.014,.19))}})}}const Hp=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),mr=t=>t.reduce((o,[e,s],r)=>{const[n,a]=t[(r+1)%t.length];return o+e*a-n*s},0)/2;function vr(t,o){const[e,s]=t[(o+t.length-1)%t.length],[r,n]=t[(o+1)%t.length],a=Math.hypot(r-e,n-s)||1,f=mr(t)>0?1:-1;return[(n-s)/a*f,-(r-e)/a*f]}const O2=(t,o)=>t.map(([e,s],r)=>{const[n,a]=vr(t,r);return[e+n*o,s+a*o]});function Bc(t,o){for(let e=0;e<o;e++)t=t.flatMap(([s,r],n)=>{const[a,f]=t[(n+1)%t.length],l=Math.min(.25,.14/Math.hypot(a-s,f-r));return[[s+(a-s)*l,r+(f-r)*l],[a+(s-a)*l,f+(r-f)*l]]});return t}function Yp(t,o){const e=t.map(([l,p],m)=>{const[v,i]=t[(m+1)%t.length];return Math.hypot(v-l,i-p)}),s=e.reduce((l,p)=>l+p,0),r=Math.round(s/o),n=[];let a=0,f=0;for(let l=0;l<r;l++){const p=l*s/r;for(;f+e[a]<p;)f+=e[a++];const m=(p-f)/e[a],[v,i]=t[a],[c,d]=t[(a+1)%t.length];n.push([v+(c-v)*m,i+(d-i)*m])}return n}const lh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Xp(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=r;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const f=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<f;p++)a.beginPath(),a.moveTo(p/f*512,0),a.lineTo(p/f*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const m of t.split(" ")){const v=m.length*34;a.fillStyle="#14181e",a.fillRect(p,15,v,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,p+v/2,50,v-6),p+=v+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((m,v)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(v*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(m,(v+.5)*p,r*.54,p-5))})}const l=new D1(n);return l.colorSpace=Gi,l.anisotropy=4,l}function ts(t,o=18){return new Or(t.map(([e,s])=>new qe(e,s)),o)}const ui=[-.57,-.834];function Zp(t,o,e){const s=(i,c,d,u,...h)=>{const g=new uo;g.name=i,g.position.set(c,Fi(c,d),d);for(const x of h)x.castShadow=x.receiveShadow=!0,g.add(x);o.add(g),e.push({x:c,z:d,r:u})},r=to.bollards.find(i=>i.id==="np-bollard-east"),n=ts([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=ts([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);s(r.id,r.at[0]+.191,r.at[1],.12,new K0(n,t.ironGreen),new K0(a,t.ceramicWhite));const l=lh.find(i=>i.id==="o13"),p=new F0;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,d=Math.sin(c),u=-Math.cos(c);p.seed=i/27,p.obox(.22*d,.22*u,-u,d,.039,.028,i%9===0?-.015:.16,.747)}const m=ts([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),v=ts([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);s("o13-bin",l.x+ui[0],l.z+ui[1],.24,new K0(p.build(),t.timberBench),new K0(m,t.ironBlack),new K0(v,t.steel))}function Kp(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new F0,e=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let n=[];for(const[l,p,m]of t){const v=m*Math.PI/180,i=Array.from({length:e},(c,d)=>{const u=2*Math.PI*d/e,h=Math.cos(u),g=Math.sin(u),x=h*l/1e3,b=g*l/1e3;return o.vertex([x,p/1e3,b],[h*Math.sin(v),Math.cos(v),g*Math.sin(v)],x,b)});for(let c=0;c<e;c++){const d=(c+1)%e;n.length?(o.tri(n[c],i[c],i[d]),o.tri(n[c],i[d],n[d])):o.tri(s,i[c],i[d])}n=i}for(let l=0;l<e;l++)o.tri(r,n[(l+1)%e],n[l]);const a=E0({key:"elena-lawn-cover",surface:`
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
}`}),f=new K0(o.build(),a);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function Jp(t,o){const e=(m,v,i=t.painted)=>{const c=to.furniture.find(u=>u.id===m),d=new K0(v.build(),i);d.name=m+(i===t.painted?"":"-canopy"),d.rotation.y=(c.turn??0)*Math.PI/180,d.position.set(c.at[0],Ws,c.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function s(m,v,i,c,d=!1){const u=i+c*.21;for(const h of[v-.21,v+.21]){for(const g of[u,i-c*.21])m.box(h-.015,0,g-.015,h+.015,g===u?.85:d?.62:.42,g+.015);d&&m.box(h-.02,.62,i-.23,h+.02,.66,i+.23)}m.box(v-.23,.42,i-.23,v+.23,.46,i+.23);for(let h=0;h<4;h++){const g=.515+.097*h;m.box(v-.225,g,u-.016,v+.225,g+.072,u+.016)}}const r=new F0,n=new F0;r.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const v of[-.84,.84])r.box(v-.02,0,m*.39-.02,v+.02,.725,m*.39+.02);for(const v of[-.55,0,.55])s(r,v,m*.75,m)}s(n,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",n);const a=new F0,f=new F0;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let m=0;m<4;m++){const v=m*Math.PI/2,i=Math.cos(v),c=Math.sin(v),d=(u,h,g)=>[u*i-g*c,h,u*c+g*i];f.quad(d(-l,2.33,l),d(l,2.33,l),d(.03,2.77,.03),d(-.03,2.77,.03)),f.quad(d(-l,2.24,l),d(l,2.24,l),d(l,2.33,l),d(-l,2.33,l))}e("np-patio-parasol",a);const p=E0({key:"np-patio-canvas",params:{side:xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",f,p)}function Qp(t,o){const e=new uo;e.name="props";const s=[],r=[];for(const b of o.signs){const y=b.h??(b.text.length<=3?.18:.22),z=new Mr(b.w,y),S=jr(Xp(b.text,b.w,b.darkTiles),new P0(.8,.8,.76),"sign-"+b.text.replace(/\s/g,"")),w=new K0(z,S);w.position.set(b.x+b.nx*.012,b.y,b.z+b.nz*.012),w.lookAt(b.x+b.nx,b.y,b.z+b.nz),e.add(w)}const n=ts([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ts([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=ts([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=ts([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=ts(p,32),v=m.getIndex().array,i=(p.length-1)*6,c=[],d=[];for(let b=0;b<v.length;b+=i){const y=b+i;c.push(...v.subarray(b,y-6)),d.push(...v.subarray(y-6,y))}m.setIndex(c.concat(d)),m.clearGroups(),m.addGroup(0,c.length,0),m.addGroup(c.length,d.length,1);const u=E0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${C0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${I0.ox},${I0.oz}), vec2(${I0.cx},${I0.cz})));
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
    }`}),h=(b,y,z,S,w="none",M=!1,k=0)=>{const I=k?new K0(m,[u,t.soil]):new K0(M?f:S?n:a,M?t.ceramicBlue:t.pot);k&&!S&&I.scale.set(.66,.64,.66),I.position.set(b,y+(k?.012*(S?1:.7):.03),z);const A=new K0(l,k?u:t.pot);A.position.set(b,y,z),A.scale.setScalar(S?1:.7),A.receiveShadow=!0,e.add(A),I.rotation.y=b*3.1,I.castShadow=!0,I.receiveShadow=!0,e.add(I);const q=S?.5:M?.55:.31;s.push({x:b,y:y+q+(k&&S?.47-k*.055:S?.45:.26),z,r:k&&S?.46:S?.48:.28,n:S?520:180,flower:w,hall:!!k}),r.push({x:b,z,r:S?.38:.25})};for(const b of[-1,1]){const[y,z]=rt(I0,8.25,b);h(y,C0,z,!0,"none",!1,b)}const g=new F0,x=new F0;for(const[b,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,S]=rt(I0,b,y),w=(M,k,I,A,q,_,G)=>{const[T,E]=rt(I0,b+k,y+I);M.obox(T,E,I0.ax,I0.az,A,q,C0+_,C0+G)};w(g,0,0,.677,.395,0,.255),w(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])w(g,M*.33,0,.04,.42,.255,.314),w(g,0,M*.19,.62,.04,.255,.314);r.push({x:z,z:S,r:.25}),s.push({x:z,y:C0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[k,I]=rt(I0,b+.24*M,y);s.push({x:k,y:C0+.81+M*.23+(y>0?.12:0),z:I,r:.34+.03*M,n:235,hall:!0})}}for(const b of[new K0(g.build(),t.painted),new K0(x.build(),t.soil)])b.castShadow=b.receiveShadow=!0,b.name="elena-hedge-bed",e.add(b);for(const[b,y,z]of[[1.78,-Pe+.35,!0],[1.68,Pe-.35,!0],[5.6,-Pe+.3,!1]]){const[S,w]=rt(Je,b,y);h(S,de,w,z,"none",!z)}for(const b of[-1,1]){const[y,z]=rt(Ne,Uo-1.72,b*.86);h(y,de,z,!1,"red")}for(const[b,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])h(b,0,y,!1,"red");{const b=new F0,[y,z]=rt(Je,5.75,Pe-.28),S=Je.ax,w=Je.az;for(let k=-2;k<=2;k++)b.obox(y+Je.cx*k*.082,z+Je.cz*k*.082,S,w,1.5,.074,.42,.46);for(const k of[.55,.67,.79])b.obox(y+Je.cx*.17,z+Je.cz*.17,S,w,1.5,.045,k,k+.105);for(const k of[-.65,.65])b.obox(y+S*k,z+w*k,S,w,.06,.4,0,.42),b.obox(y+S*k+Je.cx*.17,z+w*k+Je.cz*.17,S,w,.05,.05,.42,.9);const M=new K0(b.build().translate(0,de,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),r.push({x:y+S*.5,z:z+w*.5,r:.35},{x:y-S*.5,z:z-w*.5,r:.35})}return Jp(t,e),e.add(Kp()),Zp(t,e,r),{group:e,balls:s,obstacles:r}}class mo{constructor(o,e,s=!0){x0(this,"mats",[]);x0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=s}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new _i(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)e.setMatrixAt(s,this.mats[s]),e.setColorAt(s,this.cols[s]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,s){const r=[];if(e){const n=new Map;for(let a=0;a<this.mats.length;a++){const f=this.mats[a].elements,l=Math.floor(f[12]/e)+","+Math.floor(f[14]/e);let p=n.get(l);p||n.set(l,p=[]),p.push(a)}for(const a of n.values()){const f=this.geo.clone();f.setAttribute("aSeed",new hl(Float32Array.from(a,m=>m+1),1));const l=new mo(f,this.mat,this.cast);for(const m of a)l.mats.push(this.mats[m]),l.cols.push(this.cols[m]);f.computeBoundingSphere(),f.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const p=l.build(o);s&&tu(p,s),r.push(p)}}else{const n=this.build(o);n&&r.push(n)}return r}}const Nr=new Ve,k1=new n5;function tu(t,o){const e=t.geometry,s=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,s);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const n=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const f=new tt;t.onBeforeRender=(l,p,m)=>{if(Nr.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),k1.setFromProjectionMatrix(Nr),!k1.intersectsBox(n)){t.count=0;return}const v=t.boundingSphere;f.setFromMatrixPosition(m.matrixWorld),f.distanceToSquared(v.center)>(v.radius+4.5)**2?e.setDrawRange(s,o.length):r()}}function eu(t,o,e){const s=t.geometry,r=s.index.count,n=s.getAttribute("position").array,a=(m,v)=>{const i=new bo;return i.setAttribute("position",new Qc(n.subarray(m,v),3)),i.computeBoundingSphere(),i.boundingSphere},f=a(0,o*3),l=a(o*3,n.length),p=()=>s.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(m,v,i)=>{Nr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(t.matrixWorld),k1.setFromProjectionMatrix(Nr);const c=k1.intersectsSphere(f)?0:e,d=k1.intersectsSphere(l)?r:e;s.setDrawRange(c,d-c)}}function ar(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],s=[],r=[];for(const[f,l]of o)e.push(f,l,-Math.abs(f)*.35),s.push(f/t+.5,l),r.push(0,0,1);const n=[];for(let f=1;f<o.length-1;f++)n.push(0,f,f+1);const a=new bo;return a.setAttribute("position",new Ie(e,3)),a.setAttribute("normal",new Ie(r,3)),a.setAttribute("uv",new Ie(s,2)),a.setIndex(n),a.computeVertexNormals(),a}function $c(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],s=[],r=[];for(const[f,l]of e)s.push(f,l,-Math.abs(f)*o-l*l*.12),r.push(f/t+.5,l);const n=[];for(let f=1;f<e.length-1;f++)n.push(0,f,f+1);const a=new bo;return a.setAttribute("position",new Ie(s,3)),a.setAttribute("uv",new Ie(r,2)),a.setIndex(n),a.computeVertexNormals(),a}function Uc(t=3){const o=[],e=[],s=[];for(let n=0;n<t;n++){const a=n/t*Math.PI*2,f=o.length/3,l=[[0,0,0]];for(let p=0;p<=6;p++){const m=(p/6-.5)*1.6,v=1-Math.abs(m)*.3,i=a+m*.55;l.push([Math.cos(i)*v,Math.sin(i)*v,.25+Math.abs(m)*.1])}for(const p of l)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<l.length-1;p++)s.push(f,f+p,f+p+1)}const r=new bo;return r.setAttribute("position",new Ie(o,3)),r.setAttribute("uv",new Ie(e,2)),r.setIndex(s),r.computeVertexNormals(),r}function ou(t=22,o=.75){const e=[],s=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<t;l++){const p=(l/(t-1)-.5)*Math.PI*1.25,m=Math.sin(p),v=Math.cos(p),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,d=h=>-h*h*(.14+.04*Math.sin(4*l))*(.6+Math.abs(p)),u=4;for(let h=0;h<=u;h++){const g=h/u,x=g*i,b=[.003,.021,.018,.014,.004][h],y=m*x,z=.55+v*x,S=d(g)+Math.abs(m)*.05*g;e.push(y-v*b,z+m*b,S,y,z,S+b*.52,y+v*b,z-m*b,S-b*.15),s.push(0,g,.5,g,1,g)}for(let h=0;h<u;h++)for(let g=0;g<2;g++){const x=c+h*3+g;r.push(x,x+1,x+4,x,x+4,x+3)}}const f=new bo;return f.setAttribute("position",new Ie(e,3)),f.setAttribute("uv",new Ie(s,2)),f.setIndex(r),f.computeVertexNormals(),f}function nu(t=2.6,o=34){const e=[],s=[],r=[],n=p=>new tt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>n(Math.min(1,p+.01)).sub(n(Math.max(0,p-.01))).normalize();{const m=e.length/3;for(let v=0;v<=14;v++){const i=v/14,c=n(i),d=.035*(1-i*.8);e.push(c.x-d,c.y+.01,c.z,c.x+d,c.y+.01,c.z),s.push(.45,i,.55,i)}for(let v=0;v<14;v++){const i=m+v*2;r.push(i,i+1,i+3,i,i+3,i+2)}}const f=new tt(0,1,0);for(let p=0;p<o;p++){const m=.1+p/o*.88,v=n(m),i=a(m);for(const c of[-1,1]){const d=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),u=new tt(c*.78,.3-m*.35,0).addScaledVector(i,.5).normalize(),h=e.length/3,g=3;for(let x=0;x<=g;x++){const b=x/g,y=v.clone().addScaledVector(u,d*b).addScaledVector(f,-.22*d*b*b),z=.042*(1-b*.75);e.push(y.x-i.x*z,y.y-i.y*z,y.z-i.z*z,y.x+i.x*z,y.y+i.y*z+.004,y.z+i.z*z),s.push(0,b,1,b)}for(let x=0;x<g;x++){const b=h+x*2;r.push(b,b+1,b+3,b,b+3,b+2)}}}const l=new bo;return l.setAttribute("position",new Ie(e,3)),l.setAttribute("uv",new Ie(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function su(){const t=[],o=[],e=[],s=a=>new tt(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new tt(0,1,0);for(let a=0;a<6;a++){const f=a===5?.12:a%2?1:-1,l=s(.12+a*.176),p=new tt(f*.85,.12,a===5?-1:-.55).normalize(),m=.3-.012*a,v=new tt().crossVectors(p,r).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,d=l.clone().addScaledVector(p,m*c).addScaledVector(r,-.17*c*c),u=.098*(1-.45*Math.abs(c-.45));for(const h of[-1,1]){const g=v.clone().multiplyScalar(h).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),x=p.clone().multiplyScalar(u*.24),b=t.length/3,y=d.clone().addScaledVector(g,u*.5),z=d.clone().addScaledVector(g,u);for(const S of[d,y.clone().add(x),z,y.clone().sub(x)])t.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(b,b+1,b+2,b,b+2,b+3)}}}const n=new bo;return n.setAttribute("position",new Ie(t,3)),n.setAttribute("uv",new Ie(o,2)),n.setIndex(e),n.computeVertexNormals(),n}const Zn=new Ve,Ms=new bn,Dn=new yr,ks=new tt,wn=new tt;function _0(t,o,e,s,r,n,a,f,l){Dn.set(r,n,a,"YXZ"),Ms.setFromEuler(Dn),ks.set(o,e,s),wn.set(f,f,f),Zn.compose(ks,Ms,wn),t.add(Zn,l)}function H0(t,o=0){return o===1?new P0(P(t,.04,.075),P(t,.12,.2),P(t,.03,.055)):o===2?new P0(P(t,.09,.15),P(t,.18,.27),P(t,.045,.08)):new P0(P(t,.05,.11),P(t,.15,.27),P(t,.03,.065))}function Fo(t){return new P0(P(t,.55,.78),P(t,.015,.05),P(t,.2,.36))}function au(t,o,e,s,r=[]){const n=new uo;n.name="foliage";const a=s0(20261212),f=new mo(ar(),t.leaves),l=new mo(ar(.55),t.leaves),p=new mo(ar(.7),t.leaves),m=new mo(Uc(3),t.bracts),v=new mo(Uc(5),t.bracts,!1),i=new mo(ou(),t.fronds),c=new mo(nu(),t.fronds),d=new mo($c(.16),t.fronds),u=new mo(su(),t.leaves),h=new mo($c(.05,.2),t.leaves,!1),g=[],x=[],b=new mo(Uc(3),t.bracts,!1),y=new mo(ar(.5),t.bark,!1),z=new mo($c(.035,.15),t.leaves,!0),S=s0(4242),w=new F0,M=[],k=[],I=[],A=[],q=[],_=[],G=Math.max(.3,e),T=G===.5,E=(C,F,X,J,Y,et,Q,K,ct=M)=>{const nt=Math.hypot(J-C,Y-F,et-X),lt=new Po(K,Q,nt,7,1,!0);lt.translate(0,nt/2,0);const xt=new tt(J-C,Y-F,et-X).normalize();lt.applyQuaternion(new bn().setFromUnitVectors(new tt(0,1,0),xt)),lt.translate(C,F,X),ct.push(lt)},R=(C,F)=>.055*Math.sin(18*C.x+13*C.y+22*C.z+F),D=(C,F,X,J,Y)=>{const et=new Ko(J,J>.3?2:1),Q=et.getAttribute("position");for(let K=0;K<Q.count;K++){const ct=new tt().fromBufferAttribute(Q,K),nt=1+R(ct,C);Q.setXYZ(K,ct.x*nt,ct.y*nt*Y,ct.z*nt)}et.translate(C,F,X),g.push(et)},j=(C,F,X,J,Y,et,Q=f,K=.09,ct,nt=a)=>{D(C,F,X,J*.94,.85);const lt=Math.round(Y*G);for(let xt=0;xt<lt;xt++){const pt=nt()*2-1,ht=nt()*Math.PI*2,ot=J*(.79+.14*Math.cbrt(nt())),vt=Math.sqrt(1-pt*pt)*Math.cos(ht),Pt=Math.sqrt(1-pt*pt)*Math.sin(ht),zt=C+vt*ot,ut=F+pt*ot*.85,It=X+Pt*ot;if(!(ut<.02))if(ct&&nt()<ct.frac)_0(ct.sc,zt,ut,It,nt()*6,nt()*6,nt()*6,ct.size*P(nt,.7,1.3),ct.col());else{const qt=Math.atan2(vt,Pt);_0(Q,zt,ut,It,Math.acos(Math.max(-1,Math.min(1,pt)))+P(nt,-.5,.5),qt+P(nt,-.6,.6),P(nt,-.6,.6),K*P(nt,.75,1.25),H0(nt,et))}}};for(const C of r){const F=C.hall?Jo([f.mats,f.cols,g]):void 0;j(C.x,C.y,C.z,C.r,Math.round(C.n*1.6),1,f,.092,C.flower==="red"?{col:()=>new P0(.72,P(a,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),F==null||F()}const W=s0(2520),L=(C,F,X,J,Y,et,Q,K)=>{const ct=C0+(J+X)/2,[nt,lt]=rt(I0,C,F),xt=C0+X+.04;E(nt,C0+(C===8.25?.43:.28),lt,nt,xt,lt,.029,.019);for(const zt of[-1,1]){const[ut,It]=rt(I0,C+Y*zt*.45,F+et*zt*.4);E(nt,xt,lt,ut,ct,It,.017,.007)}const pt=new Ko(1,4),ht=pt.getAttribute("position"),ot=zt=>Math.sign(zt)*Math.pow(Math.abs(zt),C===8.25?.72:.51);for(let zt=0;zt<ht.count;zt++){const ut=ht.getX(zt),It=ht.getY(zt),qt=ht.getZ(zt),Ut=Math.sin(ut*7+It*6+qt*5+C*F),Tt=C===8.25?1+.095*Ut+.075*Math.cos(10*qt-5*ut+F)+.08*It:1+.047*Ut,[Lt,Wt]=rt(I0,C+ot(ut)*Y*Tt,F+Q*It+ot(qt)*et*Tt*(.94+.1*It));ht.setXYZ(zt,Lt,ct+(ot(It)*Tt+Q*qt*2)*(J-X)/2,Wt)}pt.computeVertexNormals(),g.push(pt);const vt=new tt,Pt=new tt;for(let zt=0;zt<K*G;zt++){const ut=Math.floor(W()*ht.count/3)*3;vt.fromBufferAttribute(ht,ut).lerp(Pt.fromBufferAttribute(ht,ut+1),W()),vt.lerp(Pt.fromBufferAttribute(ht,ut+2),W()**2);const It=Math.atan2(vt.x-nt,vt.z-lt)+P(W,-.85,.85),qt=Math.PI/2-(vt.y-ct)*1.8+P(W,-.7,.7),Ut=X0.smoothstep((vt.y-ct)/(J-X),.11,.46),Tt=H0(W,1).multiplyScalar(P(W,.55,1.22)+(vt.y-ct)*.45);C===8.25&&Tt.multiplyScalar(.57+.23*Ut),Tt.multiply(new P0(.71+1.85*Ut,.77+1.21*Ut,.78+.24*Ut)),_0(f,vt.x,vt.y,vt.z,qt,It,W()*6.28,P(W,.055,zt%9===0?.19:.12),Tt)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500),Up(l,G,g,E);const N=s0(2202),[U,V]=rt(I0,9.66,-.94),B=C0+1.99,[$,O]=rt(I0,9.636,-.93);E($,C0+.28,O,U,B,V,.055,.034);const Z=new Mr(1,1,1,9),dt=Z.getAttribute("position");for(let C=0;C<dt.count;C++){const F=Math.floor(C/2)/9;dt.setXYZ(C,dt.getX(C)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}Z.computeVertexNormals();const st=new mo(Z,t.fronds),kt=s0(2519);for(let C=0;C<86;C++){const F=C%5===0,X=F?P(kt,-1.65,-1.16):P(kt,-.41,.18),J=C*2.4,Y=P(kt,-.42,.42),et=F?P(kt,.39,.69):P(kt,.7,1.14),K=-(I0.cx*Math.sin(J)+I0.cz*Math.cos(J))*(.45*Math.cos(X)-.8*Math.sin(X)),ct=(Be.hw-.97)/Math.max(.01,K);_0(st,U,B,V,X,J,Y,Math.min(et,ct),H0(kt,2).multiplyScalar(P(kt,.32,1.02)))}for(let C=0;C<290;C++)N();for(const C of[-1,1]){const[F,X]=rt(I0,C<0?11.15:11.55,C*.94),J=C0+2.44;E(F,C0+.25,X,F,J,X,.046,.025);for(let Y=0;Y<8;Y++){const et=Y===0,Q=P(N,10,12.8),K=C*P(N,.23,1),ct=P(N,3.24,3.61),[nt,lt]=et?rt(I0,C<0?10.48:11.06,C<0?-.17:.09):rt(I0,Q,K),xt=et?C<0?3.5:3.38:ct;E(F,J,X,nt,xt,lt,.021,.006),j(nt,xt,lt,P(N,.24,.43),240,2,f,.12,{col:()=>Fo(N),frac:.027,sc:m,size:.054},N)}}const Ct=s0(2521);for(const C of[-1,1]){const[F,X]=rt(I0,C<0?11.15:11.55,C*.94),[J,Y]=rt(I0,C<0?10.35:10.83,C*.17),et=C0+2.75;E(F,C0+2.44,X,J,et,Y,.018,.009);for(let Q=0;Q<7;Q++){const K=.22+.13*Q,ct=[F+(J-F)*K,et-.31*(1-K),X+(Y-X)*K],nt=C<0?10.5:11,[lt,xt]=rt(I0,nt+P(Ct,-.32,.32),C*(.64-.79*K+P(Ct,-.14,.14))),pt=P(Ct,2.82,3.13);E(...ct,lt,pt,xt,.008,.002);for(let ht=0;ht<56*G;ht++){const ot=P(Ct,.18,1);_0(f,ct[0]+ot*(lt-ct[0]),ct[1]+ot*(pt-ct[1]),ct[2]+ot*(xt-ct[2]),P(Ct,.3,2.95),ht*2.4,Ct()*6.28,P(Ct,.068,.145),H0(Ct,2).multiplyScalar(P(Ct,.7,1.65)))}}}for(const C of[-1,1]){const F=ho.a0+(C<0?1.7:1.1),[X,J]=rt(I0,F,C*(ho.path+.14)),Y=C0+.49;E(X,C0,J,X,Y,J,.032,.019);for(let et=0;et<5;et++){const[Q,K]=rt(I0,F+P(N,-.35,.35),C*P(N,.5,1.02)),ct=Y+P(N,.08,C<0?.86:.49);E(X,Y,J,Q,ct,K,.014,.005),j(Q,ct,K,P(N,.18,.32),118,2,f,.115,void 0,N)}}const Ft=s0(3164),{from:m0,to:bt}=ro.lane,u0=Z0(bt,[bt[0]-m0[0],bt[1]-m0[1]]),g0=Z0(m0,[bt[0]-m0[0],bt[1]-m0[1]]),Qt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],jt=[];for(const[C,[F,X,J,Y]]of Qt.entries()){const[et,Q]=rt(u0,-F,X),K=J+P(Ft,-.04,.04);E(et,0,Q,et,K,Q,.078,.055);const ct=C===1||C===3;if(ct){jt.push(new tt(et,K,Q));const nt=new Ji(.055,7,-Math.PI/2);M.push(nt.rotateX(-Math.PI/2).translate(et,K,Q))}for(let nt=0;nt<19;nt++){const lt=(nt<6?.15:.66)+Ft()*.61,xt=Y*P(Ft,.64,1.04),pt=H0(Ft,2);ct&&pt.multiplyScalar(nt<6?.71:.52),_0(i,et,K,Q,-lt,2.4*nt+C,.19*Math.sin(3*C+nt),xt,pt)}}const f0=s0(28002967);for(const{x:C,y:F,z:X}of jt){const J=f0()*Math.PI*2;for(let Y=0;Y<24;Y++){const et=Y/23,Q=1.07+1.43*et+P(f0,-.18,.18),K=J+2.4*Y+P(f0,-.24,.24),ct=P(f0,-.5,.5),nt=P(f0,.33,.435),lt=H0(f0,2).multiplyScalar(P(f0,.37,.65));lt.r*=1+.37*et,_0(i,C,F,X,-Q,K,ct,nt,lt)}}for(const C of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[X,J]=rt(me,F,C*.97);for(const Y of[-.23,0,.23])for(let et=0;et<32;et++){const Q=-P(Ft,.18,1.35),K=P(Ft,.25,.49),ct=H0(Ft,2).multiplyScalar(et%4?1:2.4);C>0&&F<6.5&&_0(d,X+Y*me.ax,.313,J+Y*me.az,Q,2.4*et,0,K,ct)}}const e0=Qi.trees[0],[$t,c0]=e0.point,A0=Jo([f.mats,f.cols,g]);j($t,1.65,c0,.65,820,1,f,.08),A0(),q.push({x:$t,z:c0,r:.14});const Vt=(C=!1)=>Jo([...[f,l,p,m,v,i,c,d,h,b,y,z].flatMap(F=>[F.mats,F.cols]),...C?[]:[q,_],g,x,M,I,A,w.idx]),Yt=Z0(Xe.origin,Xe.along),H=o.beds;let it=!1,yt=!1;for(let C=0;C<H.length;C++){const F=H[C];if(F.width<.3)continue;const[X,J]=S0(oo,F.x,F.z),Y=X>.7&&X<2.2&&J<0&&J>-1.55,[et,Q]=S0(I0,F.x,F.z),K=F.lane==="elena-north"&&(Math.abs(et+2.86)<.12&&Math.abs(Q)<2.42||F.nx<0&&Math.abs(F.s-23.85)<.1),[ct,nt]=S0(Yt,F.x,F.z),lt=F.lane==="cervantes"&&Math.abs(ct-.72)<.1&&Math.abs(nt+.6)<.1,xt=F.lane==="cervantes"&&Math.abs(ct+1.08)<.1&&Math.abs(nt+.6)<.1,pt=Math.abs(J+1.643)<.04,ht=F.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(pt||Math.abs(J+2.243)<.04),[ot,vt]=S0(ie,F.x,F.z),Pt=F.lane==="cervantes"&&ot>-6.71&&ot<-4.59&&Math.abs(vt-1.397)<.01;Pt&&(it=!0);const zt=F.lane==="cervantes"&&ot>-7.31&&ot<-3.98&&Math.abs(vt+1.403)<.01;zt&&(yt=!0);const ut=Pt||zt?Jo([g,f.mats,f.cols,p.mats,p.cols,v.mats,v.cols,d.mats,d.cols]):ht?Jo([g,f.mats,f.cols,v.mats,v.cols]):lt||xt?Jo([g,x,f.mats,f.cols,v.mats,v.cols]):K?Vt(!0):F.lane==="cervantes"&&(Y||ti(F.x,F.z))?Vt():void 0,qt=F.lane==="cervantes"&&Math.abs(nt+.6)<.1&&ct>-1.8&&ct<-1.4?Jo([g,x,f.mats,f.cols,v.mats,v.cols]):void 0,Tt=F.lane==="elena-north"&&F.nx<0&&F.s>25&&F.s<27?{cores:g.length,soil:x.length,batches:[f,l,p,d,v,z].map(Rt=>({batch:Rt,first:Rt.mats.length}))}:void 0,Lt=H[C-1];Lt&&Lt.lane===F.lane&&Math.hypot(Lt.x-F.x,Lt.z-F.z)<.9;const Wt=Math.floor(F.s/6.5)+(F.nx>0?100:0),Et=s0(Wt*7919+F.lane.length*31)(),Ht=F.width;{const Rt=Math.min(.42,Ht*.55),Jt=[new P0(.85,.8,.72),new P0(.75,.22,.42),new P0(.45,.3,.75),new P0(.9,.55,.08)][Math.floor(s0(Wt*31+7)()*4)];Ht>.8&&C%3===1&&j(F.x,.45,F.z,Math.min(.5,Ht*.4),180,0,f,.08),j(F.x,.18,F.z,Rt,150,0,f,.07,{col:()=>Jt.clone().multiplyScalar(P(a,.8,1.1)),frac:.16,sc:v,size:.026})}{const Rt=F.lane==="garden"?C0:0,Jt=-F.nz,r0=F.nx;if(C%2===0&&Ht>.35){const l0=new es(1,12,6,0,Math.PI*2,0,Math.PI/2);l0.scale(Math.min(.6,Ht*.6),.2+.06*S(),.45),l0.rotateY(Math.atan2(F.nx,F.nz)),l0.translate(F.x,Rt+.08,F.z),x.push(l0);const v0=s0(C*977+Wt)();if(v0<.5){const M0=Math.min(.62,Ht*.5)*P(S,.85,1.15);if(j(F.x,Rt+.14+M0*.75,F.z,M0,560,0,f,.095,S()<.35?{col:()=>new P0(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,S),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const k0=s0(2461),V0=new tt(0,1,0);for(let U0=0;U0<Math.round(560*Math.sqrt(G));U0++){const ne=P(k0,-.63,1),te=k0()*Math.PI*2,ee=Math.sqrt(1-ne*ne),ce=new tt(ee*Math.cos(te),ne,ee*Math.sin(te)),he=ce.clone().multiplyScalar(.94*M0);he.multiplyScalar(.94+R(he,F.x));const Me=new tt(F.x+he.x,Rt+.14+M0*.75+.85*he.y,F.z+he.z);for(let io=0;io<4;io++){const zo=te+2.4*io,Eo=ce.clone().add(new tt(.71*Math.cos(zo),P(k0,-.28,.68),.71*Math.sin(zo))).normalize();Ms.setFromUnitVectors(V0,Eo).multiply(new bn().setFromAxisAngle(V0,k0()*Math.PI)),wn.setScalar(P(k0,.082,.132)),l.add(Zn.compose(Me,Ms,wn),H0(k0,1).multiplyScalar(P(k0,.72,1.62)))}}}}else if(v0<.72){const M0=v0>.56,k0=Math.round(120*G);for(let V0=0;V0<k0;V0++){const U0=S()*Math.PI*2,ne=Math.sqrt(S())*Math.min(.32,Ht*.4),te=F.x+Math.cos(U0)*ne,ee=F.z+Math.sin(U0)*ne,ce=P(S,.5,.9)*(1-ne*.8),he=new P0(P(S,.12,.2),P(S,.2,.28),P(S,.12,.18));_0(z,te,Rt+.1,ee,P(S,-.35,.35)+(ne>.2?.2:0),S()*6.3,P(S,-.3,.3),ce,he),M0&&S()<.45&&_0(v,te+P(S,-.03,.03),Rt+.1+ce*.95,ee+P(S,-.03,.03),S()*6,S()*6,S()*6,.022,new P0(P(S,.32,.42),P(S,.2,.26),P(S,.62,.78)))}}else{for(let k0=0;k0<16;k0++){const V0=k0/16*Math.PI*2+S()*.3,U0=k0<5?P(S,.15,.4):P(S,.6,1.15),ne=new P0(P(S,.17,.22),P(S,.26,.32),P(S,.22,.27));_0(d,F.x,Rt+.16,F.z,-U0,V0,0,P(S,.75,1),ne)}q.push({x:F.x,z:F.z,r:.3})}}const o0=Math.round(P(S,2,6)*G);for(let l0=0;l0<o0;l0++){const v0=Ht/2+.16+Math.pow(S(),2)*.4,M0=P(S,-.35,.35),k0=F.x-F.nx*v0+Jt*M0,V0=F.z-F.nz*v0+r0*M0;S()<.7?_0(b,k0,Rt+.004,V0,-Math.PI/2+P(S,-.2,.2),S()*6.3,0,P(S,.025,.04),Fo(S)):_0(y,k0,Rt+.006,V0,-Math.PI/2+P(S,-.25,.25),S()*6.3,0,P(S,.05,.08),new P0(P(S,.45,.6),P(S,.3,.4),P(S,.12,.18)))}}if(Et<.2){const Rt=.75+.35*s0(Wt*13)(),Jt=new dn(.62,Rt,Math.min(Ht,.95)*.9);Jt.lookAt(new tt(F.nx,0,F.nz)),Jt.translate(F.x,Rt/2,F.z),g.push(Jt);const r0=340;for(let o0=0;o0<r0*G;o0++){const l0=a(),v0=P(a,-.3,.3),M0=Math.min(Ht,.95)*.45,k0=l0<.35?P(a,-M0,M0):(l0<.7?-1:1)*(M0-.002),V0=F.x-F.nz*v0+F.nx*k0,U0=F.z+F.nx*v0+F.nz*k0,ne=l0<.35?Rt-.002:P(a,.05,Rt);_0(l,V0,ne,U0,P(a,-1.5,1.5),a()*6.3,P(a,-1,1),.065*P(a,.8,1.2),H0(a,1))}}else if(Et<.62){if(C%2===0){const Rt=Math.min(.55,Ht*.55),Jt=Et<.52;j(F.x,Rt*.95,F.z,Rt,160,0,f,.07,Jt?{col:()=>new P0(P(a,.3,.4),P(a,.45,.55),P(a,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new P0(.75,P(a,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(Et<.8){if(C%2===0){const Rt=Math.round(16*G);for(let Jt=0;Jt<Rt;Jt++){const r0=a()*Math.PI*2,o0=P(a,.3,1.1);_0(p,F.x+P(a,-.2,.2),P(a,.05,.3),F.z+P(a,-.2,.2),-o0,r0,0,P(a,.22,.38),H0(a,0))}}}else if(Et<.88&&C%6===0&&Ht>.6){for(let Rt=0;Rt<3;Rt++){const Jt=Rt/3*Math.PI*2+a(),r0=P(a,.38,.5);j(F.x+Math.cos(Jt)*.22,r0*.95+P(a,0,.25),F.z+Math.sin(Jt)*.22,r0,200,0,f,.075,{col:()=>new P0(.9,.86,.78),frac:.05,sc:v,size:.02})}q.push({x:F.x,z:F.z,r:.35})}else j(F.x,.18,F.z,.3,90,0,f,.07);if(Tt){const Rt=new Ve().makeBasis(new tt(g0.ax,0,g0.az),new tt(0,1,0),new tt(g0.cx,0,g0.cz)),Jt=Rt.clone().setPosition(F.x,0,F.z).invert(),[r0,o0]=rt(g0,F.s,1.2),l0=k0=>Rt.clone().setPosition(r0,0,o0).scale(new tt(1,1,k0)).multiply(Jt),v0=l0(.4),M0=l0(.28);for(const{batch:k0,first:V0}of Tt.batches)for(let U0=V0;U0<k0.mats.length;U0++)k0.mats[U0].premultiply(k0===d?M0:v0);for(let k0=Tt.cores;k0<g.length;k0++)g[k0].applyMatrix4(v0);for(let k0=Tt.soil;k0<x.length;k0++)x[k0].applyMatrix4(v0)}if(qt){qt();const Rt=s0(25392463),Jt=s0(24632539),r0=(ne,te,ee)=>{const[ce,he]=rt(Yt,ne,te);return new tt(ce,ee,he)},o0=new dn(2,2,2,12,9,6).toNonIndexed(),l0=o0.getAttribute("position"),v0=new tt,M0=new tt;for(let ne=0;ne<l0.count;ne++){v0.fromBufferAttribute(l0,ne),M0.copy(v0).clampScalar(-.73,.73),v0.sub(M0).setLength(.27).add(M0);const{x:te,y:ee,z:ce}=v0,Me=.356+(1.125-.071*te+.029*Math.sin(6*te+2*ce)+.015*Math.sin(13*te-4*ce)-.356)*(.5+.5*ee),io=X0.smoothstep(Me,.51,.67),zo=-.872+.153*ce+io*(.061*ce-.055+.013*Math.sin(8*te+5*ee)),Eo=r0(-2.074+.49*te+.008*Math.sin(5*ee+3*ce),zo,Me);l0.setXYZ(ne,Eo.x,Eo.y,Eo.z)}o0.computeVertexNormals(),g.push(o0);const k0=new Sn,V0=new tt,U0=new tt;for(let ne=0;ne<l0.count;ne+=3){k0.setFromAttributeAndIndices(l0,ne,ne+1,ne+2).getNormal(V0);const ee=-(V0.x*Yt.cx+V0.z*Yt.cz)<-.65?530:2450,ce=Math.floor(k0.getArea()*ee*Math.sqrt(G)+Rt());for(let he=0;he<ce;he++){if(U0.lerpVectors(k0.a,k0.b,Rt()).lerp(k0.c,1-Math.sqrt(Rt())),U0.y<.54)continue;const Me=H0(Rt,1).multiplyScalar(P(Rt,.78,1.52)+.43*V0.y);Me.r*=1.45,Me.b*=.78;const io=P(Rt,.038,.067)*X0.smoothstep(U0.y,.53,.613);_0(l,U0.x,U0.y,U0.z,P(Rt,.25,2.7),Rt()*6.28,Rt()*6.28,io,Me)}}for(const ne of[-1.76,-1.974,-2.21,-2.406]){const te=r0(ne,-.473,.369),ee=r0(ne-.03,-.527,.908);E(te.x,te.y,te.z,ee.x,ee.y,ee.z,.014,.008);for(let ce=0;ce<5;ce++){const he=r0(ne+P(Jt,-.114,.106),P(Jt,-.639,-.412),P(Jt,1.102,1.316));E(ee.x,ee.y,ee.z,he.x,he.y,he.z,.006,.002);for(let Me=0;Me<40*G;Me++)U0.lerpVectors(ee,he,Math.sqrt(Jt())),_0(f,U0.x,U0.y,U0.z,P(Jt,.18,2.4),Me*2.4,Jt()*6.28,P(Jt,.045,.083),H0(Jt,2).multiplyScalar(P(Jt,.73,1.37)));if(ce%2===0)for(let Me=0;Me<5;Me++)U0.lerpVectors(ee,he,P(Jt,.91,1)),_0(v,U0.x,U0.y,U0.z,Jt()*3,Me*2.4,Jt()*6.28,P(Jt,.016,.026),new P0(.39,.51,.92))}}}if(ut==null||ut(),ht){const Rt=s0(pt?22652539:25392265),Jt=new Ko(1,3),r0=Jt.getAttribute("position"),o0=te=>Math.sign(te)*Math.pow(Math.abs(te),.69);for(let te=0;te<r0.count;te++){const ee=o0(r0.getX(te)),ce=o0(r0.getY(te)),he=o0(r0.getZ(te)),Me=.013*Math.sin(10*he+4*ee)+.009*Math.cos(9*ee-3*he),io=(pt?.248-.094*he:.435-.047*he)+Me,zo=pt?-.122+he*.198:he*.368,Eo=pt?-.012:.096,[Sh,Ph]=rt(oo,X+ee*((pt?.327:.389)+Me),J+zo);r0.setXYZ(te,Sh,Eo+(.5+.5*ce)*(io-Eo),Ph)}Jt.computeVertexNormals(),g.push(Jt);const l0=new Sn,v0=new tt,M0=new tt,k0=new tt,V0=new tt,U0=new tt,ne=new Ve;for(let te=0;te<r0.count;te+=3){l0.setFromAttributeAndIndices(r0,te,te+1,te+2).getNormal(v0);const ee=-v0.x*oo.ax-v0.z*oo.az,ce=Math.floor(2350*Math.sqrt(G)*l0.getArea()*Math.max(.12,ee,.88*v0.y)+Rt());for(let he=0;he<ce;he++){if(M0.lerpVectors(l0.a,l0.b,Rt()).lerp(l0.c,1-Math.sqrt(Rt())),M0.y<(pt?.124:.185))continue;k0.set(0,1,0),Math.abs(v0.y)>.94&&k0.set(1,0,0),k0.cross(v0).normalize().applyAxisAngle(v0,Rt()*6.28).addScaledVector(v0,P(Rt,.31,1.03)).normalize(),V0.crossVectors(k0,v0).normalize().applyAxisAngle(k0,P(Rt,-.68,.68)),ne.makeBasis(V0,k0,U0.crossVectors(V0,k0));const Me=H0(Rt,2).multiplyScalar(P(Rt,1.05,1.93)+.55*Math.max(0,v0.y));Me.r*=1.38,Me.b*=.71;const[,io]=S0(oo,M0.x,M0.z),zo=Math.min(P(Rt,.048,.076),.82*(-1.53-io));l.add(ne.scale(U0.set(1.18*zo,zo,zo)).setPosition(M0),Me)}}}}if(it){const C=s0(24632539),F=new dn(2,2,2,22,8,6).toNonIndexed(),X=F.getAttribute("position"),J=new tt,Y=new tt;for(let nt=0;nt<X.count;nt++){J.fromBufferAttribute(X,nt),Y.copy(J).clampScalar(-.73,.73),J.sub(Y).setLength(.27).add(Y);const{x:lt,y:xt,z:pt}=J,ot=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*pt)+.026*Math.sin(14*lt-3*pt)-.36)*(.5+.5*xt),vt=X0.smoothstep(ot,.515,.695),Pt=1.172+.202*pt+vt*(.043*pt-.036+.018*Math.sin(9*lt+4*xt)),[zt,ut]=rt(ie,-5.55+1.285*lt,Pt);X.setXYZ(nt,zt,ot,ut)}F.computeVertexNormals(),g.push(F);const et=new Sn,Q=new tt;for(let nt=0;nt<X.count;nt+=3){et.setFromAttributeAndIndices(X,nt,nt+1,nt+2).getNormal(Q);const xt=-Q.x*ie.cx-Q.z*ie.cz<-.6?320:1900,pt=Math.floor(xt*et.getArea()*Math.sqrt(G)+C());for(let ht=0;ht<pt;ht++){if(J.lerpVectors(et.a,et.b,C()).lerp(et.c,1-Math.sqrt(C())),J.y<.528)continue;const ot=H0(C,2).multiplyScalar(P(C,.63,1.31)+.26*Q.y);ot.b*=.76;const vt=P(C,.042,.074)*X0.smoothstep(J.y,.52,.61);_0(l,J.x,J.y,J.z,P(C,.24,2.58),C()*6.28,C()*6.28,vt,ot)}}const K=s0(28002463),ct=s0(24552463);for(const nt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,xt]=rt(ie,nt,1.56),[pt,ht]=rt(ie,nt+.026,1.48);E(lt,.364,xt,pt,1.018,ht,.016,.009);for(let ot=0;ot<5;ot++){const[vt,Pt]=rt(ie,nt+P(K,-.145,.114),P(K,1.34,1.56)),zt=P(K,1.23,1.446);E(pt,1.018,ht,vt,zt,Pt,.006,.002);for(let ut=0;ut<Math.round(31*G);ut++){const It=Math.sqrt(ct());_0(f,pt+It*(vt-pt),1.018+It*(zt-1.018),ht+It*(Pt-ht),P(ct,.2,2.41),ut*2.4,ct()*6,P(ct,.041,.079),H0(ct,2))}if(ot===1||ot===4)for(let ut=0;ut<4;ut++)_0(v,vt,zt,Pt,K()*6,ut*2.4,K()*6,P(K,.014,.024),new P0(.37,.49,.85))}}}if(yt){const C=s0(24642265),F=s0(25392464),X=new dn(2,2,2,30,7,6).toNonIndexed(),J=X.getAttribute("position"),Y=new tt,et=new tt,Q=ot=>.438+.43*Math.exp(-(((ot+6.07)/.684)**2))+.391*Math.exp(-(((ot+4.61)/.505)**2))+.078*Math.sin(5*ot-1.58);for(let ot=0;ot<J.count;ot++){Y.fromBufferAttribute(J,ot),et.copy(Y).clampScalar(-.62,.62),Y.sub(et).setLength(.38).add(et);const{x:vt,y:Pt,z:zt}=Y,ut=-5.635+1.96*vt,It=Q(ut)+.041*Math.sin(8*ut+3*zt)+.019*Math.cos(13*ut-7*zt),qt=-.013+(.5+.5*Pt)*(It+.013),Ut=-1.363+.294*zt+.048*Math.sin(4*ut+Pt)+.023*Math.sin(10*ut+4*Pt)-.04*Pt*Pt,[Tt,Lt]=rt(ie,ut,Ut);J.setXYZ(ot,Tt,qt,Lt)}X.computeVertexNormals(),g.push(X);const K=new Sn,ct=new tt,nt=new tt,lt=new tt,xt=new tt,pt=new Ve;for(let ot=0;ot<J.count;ot+=3){K.setFromAttributeAndIndices(J,ot,ot+1,ot+2).getNormal(ct);const vt=ct.x*ie.cx+ct.z*ie.cz,Pt=1730*Math.max(.125,vt,.86*ct.y),zt=Math.floor(K.getArea()*Pt*Math.sqrt(G)+F());for(let ut=0;ut<zt;ut++){if(Y.lerpVectors(K.a,K.b,F()).lerp(K.c,1-Math.sqrt(F())),Y.y<.128)continue;nt.set(0,1,0),Math.abs(ct.y)>.94&&nt.set(1,0,0),nt.cross(ct).normalize().applyAxisAngle(ct,F()*6.28).addScaledVector(ct,P(F,.29,1.19)).normalize(),lt.crossVectors(nt,ct).normalize().applyAxisAngle(nt,P(F,-.68,.68)),pt.makeBasis(lt,nt,xt.crossVectors(lt,nt));const It=P(F,.056,.092),qt=H0(F,2).multiplyScalar(P(F,.85,1.57)+.43*ct.y);qt.b*=.81,l.add(pt.scale(xt.set(1.18*It,It,It)).setPosition(Y),qt)}}const ht=s0(22652464);for(const ot of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[vt,Pt]=rt(ie,ot,-1.402),[zt,ut]=rt(ie,ot+.023,-1.264),It=.67*Q(ot);E(vt,-.012,Pt,zt,It,ut,.014,.008);for(let qt=0;qt<5;qt++){const Ut=ot+P(C,-.17,.16),[Tt,Lt]=rt(ie,Ut,P(C,-1.325,-1.018)),Wt=Q(Ut)+P(C,.02,.168);E(zt,It,ut,Tt,Wt,Lt,.006,.002);for(let Et=0;Et<Math.round(24*G);Et++){const Ht=Math.sqrt(ht());_0(f,zt+Ht*(Tt-zt),It+Ht*(Wt-It),ut+Ht*(Lt-ut),P(ht,.18,2.24),Et*2.4,ht()*6,P(ht,.046,.085),H0(ht,2).multiplyScalar(P(ht,.91,1.57)))}if(qt===1||qt===4)for(let Et=0;Et<5;Et++)_0(v,Tt,Wt,Lt,C()*6,Et*2.4,C()*6,P(C,.014,.025),new P0(.75,P(C,.059,.153),.034))}}}const at=(C,F=k,X=!1)=>{const J=new Ds(C.map(([xt,pt,ht])=>{const[ot,vt]=rt(I0,xt,pt);return new tt(ot,ht,vt)})),Y=J.getLength(),et=C.length*(X?6:3),Q=X?32:10,K=new js(J,et,1,Q),ct=K.getAttribute("position"),nt=K.getAttribute("normal"),lt=new tt;for(let xt=0;xt<=et;xt++){const pt=xt/et;J.getPointAt(pt,lt);const ht=J.getUtoTmapping(pt,pt*Y)*(C.length-1),ot=Math.min(C.length-2,Math.floor(ht)),vt=X0.lerp(C[ot][3],C[ot+1][3],ht-ot);for(let Pt=0;Pt<=Q;Pt++){const zt=xt*(Q+1)+Pt,ut=2*Math.PI*Pt/Q,It=X?.04*Math.sin(7*ut+4*pt+.32*Math.sin(18*pt))+.022*Math.cos(13*ut-5*pt)+.013*Math.sin(8*ut+61*pt):0,qt=vt*(1+.075*Math.sin(6*Math.PI*Pt/Q+3*pt)+It);ct.setXYZ(zt,lt.x+qt*nt.getX(zt),lt.y+qt*nt.getY(zt),lt.z+qt*nt.getZ(zt))}}if(X){K.computeVertexNormals();for(let xt=0;xt<=et;xt++){const pt=xt*(Q+1);lt.fromBufferAttribute(nt,pt).add(new tt().fromBufferAttribute(nt,pt+Q)).normalize();for(const ht of[pt,pt+Q])nt.setXYZ(ht,lt.x,lt.y,lt.z)}}return F.push(K),J},Mt=[],St=C=>at(C.map(([F,X,J,Y])=>{const[et,Q]=S0(I0,$t+F,c0+X);return[et,Q,J,Y]}),Mt);St([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const _t=[],Ot=(C,F,X,J)=>{const Y=new Ko(1,1),et=Y.getAttribute("position");for(let Q=0;Q<et.count;Q++){const K=et.getX(Q),ct=et.getZ(Q),nt=et.getY(Q),lt=J*(1+.08*Math.sin(5*K+3*ct+12*C)+.06*Math.cos(6*ct-4*nt));et.setXYZ(Q,$t+C+K*lt,X+nt*lt*1.25,c0+F+ct*lt)}_t.push(Y),g.push(Y)};Ot(.013,.014,1.83,.175);const Dt=s0(23422540);for(let C=0;C<7;C++){const F=C*2.4,X=Math.sin(F),J=Math.cos(F);C<3&&St([[0,.006,.228,.028],[X*.075,J*.075,.119,.026],[X*.125,J*.125,.067,.009]]);const Y=P(Dt,1.42,1.68);St([[.014,.01,1.01+C*.018,.033],[X*.148,J*.148,1.18+C*.024,.021],[X*.32,J*.32,Y,.008]]),Ot(X*.302,J*.302,Y+.106,.127+.01*Math.cos(3*F))}const Zt=new Ko(1,5).getAttribute("position");for(let C=0;C<Zt.count;C++){const F=Zt.getX(C),X=Zt.getY(C),J=Zt.getZ(C),Y=.475+.024*Math.sin(10*F+4*J)+.017*Math.cos(13*J-7*X)+.03*X;Zt.setXYZ(C,$t+F*Y,1.71+X*Y*.91,c0+J*Y)}const Xt=new Sn,i0=new tt,t0=new tt,j0=Math.min(1,Math.sqrt(.5/G)),a0=new tt,Kt=new tt;for(let C=0;C<Math.round(650*G);C++){const F=3*Math.floor(Dt()*Zt.count/3);a0.fromBufferAttribute(Zt,F).lerp(Kt.fromBufferAttribute(Zt,F+1),Dt()),a0.lerp(Kt.fromBufferAttribute(Zt,F+2),1-Math.sqrt(Dt()));const X=Math.atan2(a0.x-$t,a0.z-c0),J=Math.acos(X0.clamp((a0.y-1.71)/.48,-1,1)),Y=a0.clone().add(new tt(a0.x-$t,a0.y-1.71,a0.z-c0).normalize().multiplyScalar(P(Dt,.044,.103)));let et=1/0;for(const Q of _t){const K=Q.getAttribute("position");for(let ct=0;ct<K.count;ct+=3){Xt.setFromAttributeAndIndices(K,ct,ct+1,ct+2).closestPointToPoint(Y,i0);const nt=i0.distanceToSquared(Y);nt<et&&(et=nt,t0.copy(i0))}}Y.sub(t0).clampLength(0,.142).add(t0),E(t0.x,t0.y,t0.z,Y.x,Y.y,Y.z,.0035,.0016,Mt);for(let Q=0;Q<4;Q++){Kt.lerpVectors(t0,Y,(Q+1)/4);const K=H0(Dt,2).multiplyScalar(P(Dt,.61,1.44));K.r*=1.38,_0(f,Kt.x,Kt.y,Kt.z,J*.4+P(Dt,-1.02,1.02),X+P(Dt,-1.1,1.1),Dt()*6.28,P(Dt,.056,.091)*j0,K)}}const b0=s0(268623);for(const[C,F,X,J]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Y,et]=rt(g0,C,F);E(Y,0,et,Y,X,et,.018,.008,k),j(Y,X,et,J,155,1,l,.071,void 0,b0)}const B0=s0(268625);for(let C=0;C<12;C++){const[F,X]=rt(g0,24.83+.2*C,P(B0,-1.24,-1.19));for(let J=0;J<24;J++){const Y=2.4*J+C,et=P(B0,-2.39,-1.68),Q=Math.sin(Y)*g0.cx+Math.cos(Y)*g0.cz,K=P(B0,.39,.53)*(1-.29*Math.max(0,Q)),ct=new P0(.24,.31,.088).multiplyScalar(P(B0,.65,1.36));_0(st,F,.01,X,et,Y,P(B0,-.2,.2),K,ct)}}const R0=s0(2538);for(let C=0;C<22;C++){const F=2.45-C*.228,[X,J]=rt(I0,-2.49+.01*F,F),Y=P(R0,.275,.33);E(X,0,J,X,Y,J,.022,.012,k);const et=l.mats.length;j(X,Y,J,.166,91,1,l,.061,void 0,R0);for(let ct=et;ct<l.mats.length;ct++){const nt=l.mats[ct].elements,xt=X0.smoothstep(nt[13]+nt[5]-Y,.012,.14)*(.74+.26*Math.sin(21*(nt[12]-X)+1.9*C)),pt=l.cols[ct];pt.r+=.115*xt,pt.g+=.064*xt,pt.b+=.009*xt}const[Q,K]=rt(I0,-3.18+.01*F,F);E(Q,0,K,Q,.145,K,.014,.007,k),j(Q,P(R0,.135,.235),K,.17,48,1,f,.081,void 0,R0)}const se=s0(22032),[O0,d0]=rt(I0,-2.96,.36);for(let C=0;C<8;C++){const F=P(se,-3.05,-2.82),X=.045+C*.084,[J,Y]=rt(I0,F,X),et=P(se,.68,.85)-.28*Math.abs(X-.38);E(O0,0,d0,J,et,Y,.017,.006,k);for(let Q=0;Q<3;Q++){const K=.33+Q*.23,[ct,nt]=rt(I0,F+P(se,-.055,.078),X+P(se,-.045,.045)),lt=et*K+.105;E(O0+(J-O0)*K,et*K,d0+(Y-d0)*K,ct,lt,nt,.006,.002,k),j(ct,lt,nt,P(se,.112,.156),52,Q===2?2:1,f,.084,void 0,R0)}}{((J,Y,et,Q,K)=>{for(let ct=0;ct<K*G;ct++){const nt=S()*Y,xt=(S()<.5?-1:1)*(et-.03-Math.pow(S(),3)*.4),pt=J.ox+J.ax*nt+J.cx*xt,ht=J.oz+J.az*nt+J.cz*xt;S()<.62?_0(b,pt,Q+.006,ht,-Math.PI/2+P(S,-.45,.45),S()*6.3,P(S,-.3,.3),P(S,.04,.065),Fo(S).multiplyScalar(P(S,.85,1.25))):_0(y,pt,Q+.012,ht,-Math.PI/2+P(S,-.6,.6),S()*6.3,P(S,-.6,.6),P(S,.07,.11),new P0(P(S,.42,.58),P(S,.28,.38),P(S,.1,.16)))}})(Je,Oo,Pe,de,64);const F=s0(60613);((J,Y,et,Q,K,ct)=>{for(let nt=0;nt<ct;nt++){const lt=P(F,Y,et),pt=(nt%2===0?-1:1)*(Q-P(F,.28,.8)),ht=Math.round(P(F,7,15));for(let ot=0;ot<ht;ot++){const vt=Math.pow(F(),.7)*P(F,.16,.32),Pt=F()*Math.PI*2,zt=lt+Math.cos(Pt)*vt*1.6,ut=Math.max(-Q+.22,Math.min(Q-.22,pt+Math.sin(Pt)*vt)),It=J.ox+J.ax*zt+J.cx*ut,qt=J.oz+J.az*zt+J.cz*ut;if(F()<.72)_0(b,It,K+.006+ot*4e-4,qt,-Math.PI/2+P(F,-.3,.3),F()*6.3,P(F,-.25,.25),P(F,.075,.11),Fo(F).multiplyScalar(P(F,1,1.3)));else{const Tt=F()<.5?new P0(P(F,.5,.62),P(F,.33,.42),P(F,.1,.15)):new P0(P(F,.32,.42),P(F,.2,.26),P(F,.08,.12));_0(y,It,K+.02,qt,-Math.PI/2+P(F,-.7,.7),F()*6.3,P(F,-.9,.9),P(F,.11,.16),Tt)}}}})(Je,1,Oo-.3,Pe,de,3)}const w0=[];for(const C of o.climbers){const F=C.q[0]-C.p[0],X=C.q[1]-C.p[1],J=Math.hypot(F,X);if(J<1)continue;const Y=F/J,et=X/J,[Q,K]=rn(...C.p),ct=Q>29&&Q<29.6&&K<-1.7&&K>-2.1,nt=C.p[0]===-184.28&&C.p[1]===9.32&&C.q[0]===-187.71&&C.q[1]===11.38;if(C.shadeHost){const ut=to.climbers.find(r0=>r0.id==="np-bougainvillea-3"),[It,qt]=ut.at,Ut=(r0,o0,l0)=>new tt(It+Y*r0+C.n[0]*l0,o0,qt+et*r0+C.n[1]*l0),Tt=(r0,o0,l0)=>E(r0.x,r0.y,r0.z,o0.x,o0.y,o0.z,l0,.8*l0),Lt=s0(42205),Wt=s0(42204);let Et=Ut(0,Ws-.05,.08);const Ht=Ut(-.04,1.04,.41);Tt(Et,Ht,.039),Et=Ht;const Rt=ut.from,Jt=19;for(let r0=0;r0<=Jt;r0++){const o0=r0/Jt,l0=Rt+o0*(ut.height-Rt-.19),v0=Ut(.102*Math.sin(9*o0),l0,.425+.028*Math.sin(19*o0));Tt(Et,v0,.037-.027*o0),Et=v0;for(const M0 of[-1,1]){const k0=X0.smoothstep(l0,3.69,4.15),V0=M0<0?.52:.58,U0=X0.lerp(V0,ut.spread*.5-.11,k0),ne=P(Lt,-.12,.18),te=Ut(M0*P(Lt,.04,U0*.57),l0+ne,.49);Tt(v0,te,.012);const ee=l0>3.7?.63:.23;for(let ce=0;ce<7;ce++){const he=Math.min(.14+k0*.15,ut.height-l0-.03),Me=Ut(M0*P(Lt,.02,U0),l0+P(Lt,-.21,he),P(Lt,.49,.8));Tt(te,Me,.005);const io=Lt()<ee;for(let zo=0;zo<Math.ceil(14*G);zo++){const Eo=zo%4===0?v0.clone().lerp(te,Wt()):te.clone().lerp(Me,Wt());_0(f,Eo.x,Eo.y,Eo.z,Wt()*6,zo*2.4,Wt()*6,P(Wt,.082,.152),H0(Wt,1)),io&&zo%2===0&&(Eo.lerp(Me,P(Wt,.72,.97)),_0(m,Eo.x,Eo.y,Eo.z,Wt()*6,zo*2.4,Wt()*6,P(Wt,.041,.069),Fo(Wt)))}}}}}const lt=C.shadeHost||nt||Q>8&&Q<26.1&&Math.abs(K)<2.3||ct||C.hidden||Pl(C.p,C.q)||ch(C.p,C.q)==="traced"?Vt():void 0,[xt,pt]=S0(I0,...C.p),ht=Math.hypot(xt+3.384,pt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(C.top-1.95)<.01,[ot,vt]=S0(oo,...C.p),Pt=Math.abs(ot-1.205)<.02&&Math.abs(vt+1.261)<.02,zt=Math.max(1,Math.floor(J/3.2));for(let ut=0;ut<zt;ut++){if(a()>.8&&C.base===void 0)continue;const It=(ut+.5)*(J/zt)+(C.base===void 0?P(a,-.6,.6):0),qt=C.base===void 0?P(a,1.4,2.6):J,Ut=C.p[0]+Y*(C.stemAt??It)+C.n[0]*.12,Tt=C.p[1]+et*(C.stemAt??It)+C.n[1]*.12;if(s(Ut,Tt,.05))continue;const Lt=ht&&ut===0?Vt():void 0,Wt=0;E(Ut-C.n[0]*.06,Wt,Tt-C.n[1]*.06,Ut-C.n[0]*.04,C.top*.7,Tt-C.n[1]*.04,.045,.028);for(let Ht=0;Ht<2;Ht++){const Rt=P(a,-.5,.5);a(),E(Ut-C.n[0]*.04,C.top*.45,Tt-C.n[1]*.04,Ut+Y*Rt-C.n[0]*.03,C.top-P(a,.3,.6),Tt+et*Rt-C.n[1]*.03,.018,.01)}const Et=Math.round(qt*62*G);for(let Ht=0;Ht<Et;Ht++){const Rt=P(a,-.5,.5)*qt,Jt=Math.pow(a(),.7),r0=C.top+.2-Jt*(C.base===void 0?Math.min(2.4,C.top*.85):C.top-C.base)*(.55+.45*Math.cos(Rt*1.4));if(r0<.25)continue;const o0=.08+P(a,0,.3)*(1-Jt*.6)+(r0>C.top-.25?P(a,-.35,.05):0),l0=P(a,.14,.26),v0=a(),M0=Math.round(P(a,14,26)),k0=Fo(a);v0<.25&&k0.setRGB(P(a,.42,.55),P(a,.01,.03),P(a,.08,.14));for(let V0=0;V0<M0+14;V0++){const U0=P(a,-1,1)*l0,ne=P(a,-1,.6)*l0,te=P(a,-.4,1)*l0,ee=C.p[0]+Y*(It+Rt+U0)+C.n[0]*(o0+te),ce=r0+ne,he=C.p[1]+et*(It+Rt+U0)+C.n[1]*(o0+te);if(ce<.15||s(ee,he,-.05)&&ce<2)continue;const Me=Pt&&S0(oo,ee,he)[0]<1.99?Jo([f.mats,f.cols,m.mats,m.cols]):void 0;if(V0<M0){const io=k0.clone().multiplyScalar(P(a,.8,1.15));_0(m,ee,ce,he,a()*6,a()*6,a()*6,P(a,.045,.07),io)}else _0(f,ee,ce,he,a()*6,a()*6,a()*6,P(a,.08,.12),H0(a,1));Me==null||Me()}}for(const Ht of[1.2,2,2.8]){if(C.base!==void 0||Ht>C.top-.15||Ht<Wt+.3)continue;const Rt=C.p[0]+Y*It+C.n[0]*.035,Jt=C.p[1]+et*It+C.n[1]*.035,[r0,o0]=S0(g0,Rt,Jt),l0=Math.abs(Y*g0.ax+et*g0.az)*(qt/2+.2);o0>1.5&&o0<2.6&&r0+l0>26.8&&r0-l0<31.1||w.obox(Rt,Jt,Y,et,qt+.4,.008,Ht-.004,Ht+.004)}Lt==null||Lt(),_.push({x:Ut,z:Tt,kind:"cicada"})}if(ht){const ut=s0(2203),It=s0(22033),qt=(Ut,Tt,Lt=!1)=>{const Wt=at(Ut.map(([Et,Ht],Rt)=>{const[Jt,r0]=S0(I0,C.p[0]+Y*Et+C.n[0]*.094,C.p[1]+et*Et+C.n[1]*.094);return[Jt,r0,Ht,Tt*.77**Rt]}));for(let Et=1;Et<Ut.length;Et++)if(!(Ut[Et][1]<.9))for(let Ht=0;Ht<4;Ht++){const Rt=Wt.getPoint((Et-1+(Ht+.85)/4)/(Ut.length-1)),Jt=(Ht%2?-1:1)*P(It,.065,.19),r0=P(It,.032,.125),o0=Rt.clone().add(new tt(Y*Jt+C.n[0]*r0,P(It,-.14,.09),et*Jt+C.n[1]*r0));E(Rt.x,Rt.y,Rt.z,o0.x,o0.y,o0.z,.004,.0015,k);for(let l0=0;l0<Math.round(17*G);l0++){const{x:v0,y:M0,z:k0}=Rt.clone().lerp(o0,ut());Lt&&l0%5===0&&_0(m,v0,M0,k0,ut()*6,ut()*6,ut()*6,.063,Fo(ut)),_0(f,v0,M0,k0,P(ut,.2,2.9),ut()*6.28,ut()*6.28,P(ut,.082,.153),H0(ut,1).multiplyScalar(P(ut,.4,.95)))}}};qt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),qt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),qt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),qt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),qt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),qt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),qt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),qt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),qt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),qt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),qt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(lt==null||lt(),nt)for(const ut of[1,-1]){const It=ut<0,qt=It?"np-bougainvillea-1":"np-bougainvillea-2",Ut=to.climbers.find(o0=>o0.id===qt),[Tt,Lt]=Ut.at,Wt=s0(Jn(qt)),Et=s0(Jn(qt+"-leaves")),Ht=(o0,l0,v0)=>new tt(Tt+Y*ut*o0+C.n[0]*v0,l0,Lt+et*ut*o0+C.n[1]*v0),Rt=(o0,l0,v0)=>E(o0.x,o0.y,o0.z,l0.x,l0.y,l0.z,v0,.78*v0);let Jt=Ht(0,fo-.04,.108);const r0=22;for(let o0=0;o0<r0;o0++){const l0=.58+(Ut.height-.72)*o0/(r0-1);if(l0<fo+.32)continue;const v0=l0>2.67&&l0<3.98,M0=v0?(It?.024:-.114)+.018*Math.sin(o0*1.44):.095+.05*Math.sin(o0*.81),k0=Ht(M0,l0,.12+.02*Math.cos(o0));if(Rt(Jt,k0,.038-.025*o0/r0),Jt=k0,v0){w0.push({joint:k0,side:ut,node:Ht});continue}const V0=l0>3.98,U0=V0?It?.98:.85:.52,ne=Ht(P(Wt,.08,U0*.67),l0+.05,V0?.35:.28);Rt(k0,ne,.011);const te=l0>(It?3.9:3.1)||l0>1.7&&Wt()<.19;for(let ee=0;ee<(V0?28:14);ee++){const ce=Ht(P(Wt,.03,U0),l0+P(Wt,-.17,V0?.23:.14),V0?P(Wt,.46,.82):P(Wt,.32,.67));Rt(ne,ce,.004);for(let he=0;he<Math.ceil(10*G);he++){const Me=ne.clone().lerp(ce,Et());if(_0(f,Me.x,Me.y,Me.z,Et()*6,Et()*6,Et()*6,P(Et,.075,.124),H0(Et,1)),te&&he%2===0){const io=ne.clone().lerp(ce,P(Et,.72,1));_0(m,io.x,io.y,io.z,Et()*6,Et()*6,Et()*6,P(Et,.044,.061),Fo(Et))}}}}}}const z0=(C,F,X,J,Y)=>{const et=C===-168.46&&F===11.7&&!Tr(C,F);if(!et&&s(C,F,.3))return;const Q=s0(Math.round(C*1009+F*1709)),K=s0(Math.round(F*1777+C*379)),ct=new tt(C+P(Q,-.14,.14),X*.49,F+P(Q,-.14,.14)),nt=C===-193.2&&F===20.6?fo-.04:et?-.02:0;E(C,nt,F,ct.x,ct.y,ct.z,.16,.11);const lt=Y?6:5;for(let xt=0;xt<=lt;xt++){const pt=xt*2*Math.PI/lt+P(Q,-.25,.25),ht=xt===lt?0:J*P(Q,.36,.52),ot=new tt(C+Math.cos(pt)*ht,X*(xt===lt?.87:P(Q,.65,.78)),F+Math.sin(pt)*ht);et&&(ot.y=4.56+.42*(ot.y-4.56)),E(ct.x,ct.y,ct.z,ot.x,ot.y,ot.z,.084,.043);for(let vt=0;vt<6;vt++){const Pt=pt+vt*2.4,zt=J*P(Q,.11,.27),ut=ot.clone().add(new tt(zt*Math.cos(Pt),J*P(Q,-.025,.21),zt*Math.sin(Pt)));E(ot.x,ot.y,ot.z,ut.x,ut.y,ut.z,.034,.012);const It=J*P(Q,.14,.21);D(ut.x,ut.y,ut.z,It*(et?.68:.82),et?.71:.84);for(let qt=0;qt<18;qt++){const Ut=qt*2.4+Pt,Tt=(qt+.5)/9-1,Lt=Math.sqrt(1-Tt*Tt),Wt=new tt(Math.cos(Ut)*Lt,Tt*.84,Math.sin(Ut)*Lt).multiplyScalar(It),Et=ut.clone().addScaledVector(Wt,.53),Ht=ut.clone().add(Wt);et&&(Ht.y-=.19*Lt*Lt),E(ut.x,ut.y,ut.z,Ht.x,Ht.y,Ht.z,.011,.004);for(let Rt=0;Rt<Math.ceil(6+6*G);Rt++){const Jt=Ht.clone().lerp(Et,K()*.42);_0(f,Jt.x,Jt.y,Jt.z,P(K,.55,2.25),Math.PI/2-Ut+P(K,-1.35,1.35),P(K,-.75,.75),P(K,.1,.18),et?H0(K,2).multiplyScalar(1.28):H0(K,vt%3===0?2:0))}}}}q.push({x:C,z:F,r:.3}),_.push({x:C,z:F,kind:"cicada"})},y0=(C,F,X,J,Y)=>{const et=s0(Math.round(C*1009+F*1709)),Q=s0(Math.round(F*1777+C*379)),K=(ht,ot,vt,Pt)=>E(ht.x,ht.y,ht.z,ot.x,ot.y,ot.z,vt,Pt,k),ct=new tt(C,0,F),nt=new tt(C+Y[0],X*.4,F+Y[1]),lt=ct.clone().lerp(nt,.5).add(new tt(-Y[0]*.12,0,-Y[1]*.12));K(ct,lt,.17,.145),K(lt,nt,.145,.125);const xt=(ht,ot,vt,Pt,zt)=>{const ut=H0(Q,zt?0:2).multiplyScalar(1.4);_0(u,ht.x,ht.y,ht.z,vt,ot,P(Q,-.45,.45),Pt*P(Q,.85,1.25),ut)},pt=7;for(let ht=0;ht<pt;ht++){const ot=ht===pt-1,vt=ht*2*Math.PI/(pt-1)+P(et,-.25,.25),Pt=(It,qt,Ut=vt)=>new tt(nt.x+Math.cos(Ut)*It*J,qt*X,nt.z+Math.sin(Ut)*It*J),zt=Pt(ot?.05:.2,P(et,.56,.61)),ut=Pt(ot?.1:P(et,.42,.5),P(et,.72,.8));K(nt,zt,.082,.056),K(zt,ut,.056,.032);for(let It=0;It<7;It++){const qt=vt+(ot?It*.9:(It-3)*.23)+P(et,-.1,.1),Ut=ot?P(et,.12,.4):It%2?P(et,.52,.72):P(et,.74,.93),Tt=Pt(Ut,.97-.4*Ut*Ut+P(et,-.07,.06),qt),Lt=zt.clone().lerp(ut,P(et,.45,1)),Wt=Lt.clone().lerp(Tt,.55).add(new tt(0,.05*X,0));K(Lt,Wt,.024,.015),K(Wt,Tt,.015,.006);const Et=Math.ceil(10+8*G);for(let Ht=0;Ht<Et;Ht++){const Rt=Math.sqrt((Ht+.5)/Et),Jt=Rt<.5?Lt.clone().lerp(Wt,Rt*2):Wt.clone().lerp(Tt,Rt*2-1);xt(Jt,-Math.PI/2-qt+P(Q,-1.5,1.5)*(1.25-.6*Rt),P(Q,-.55,.3)-.4*Rt,1.55,Ht%3===0)}}}q.push({x:C,z:F,r:.3}),_.push({x:C,z:F,kind:"cicada"})},T0=(C,F,X)=>{const J=C+P(a,-.4,.4),Y=F+P(a,-.4,.4);E(C,0,F,J,X,Y,.26,.2,I),E(J,X-.6,Y,J,X+.15,Y,.3,.34,I);const et=26;for(let Q=0;Q<et;Q++){const K=Q%3===0,ct=K?P(a,.35,.75):P(a,-.45,.1),nt=Q*2.399+a()*.25;_0(c,J,X+(K?.12:0),Y,ct,nt,P(a,-.15,.15),(K?.75:1)*P(a,.9,1.15),H0(a,2))}q.push({x:C,z:F,r:.35})},G0=(C,F,X)=>{E(C,0,F,C,X*.3,F,.12,.1);const J=new Po(.06,.5,X-.7,10,6),Y=J.getAttribute("position");for(let Q=0;Q<Y.count;Q++){const K=Y.getY(Q)/(X-.7)+.5,ct=Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*.5+.04,nt=Math.atan2(Y.getZ(Q),Y.getX(Q)),lt=ct*(.9+.15*Math.sin(nt*5+K*9));Y.setXYZ(Q,Math.cos(nt)*lt,Y.getY(Q),Math.sin(nt)*lt)}J.computeVertexNormals(),J.translate(C,.7+(X-.7)/2,F),g.push(J);const et=Math.round(1700*G);for(let Q=0;Q<et;Q++){const K=a(),ct=.6+K*(X-.6),nt=.55*Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;_0(l,C+Math.cos(lt)*nt,ct,F+Math.sin(lt)*nt,P(a,-1.2,0),lt+Math.PI/2,P(a,-.5,.5),P(a,.13,.18),H0(a,1))}},[N0,ft]=rt(I0,-2.93,-.24);if(!s(N0,ft,.3)){const C=s0(22031);at([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]],k,!0),at([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]],k,!0),at([[-2.93,-.11,2.12,.074],[-2.8,-.17,2.35,.056],[-2.67,-.29,2.52,.039],[-2.62,-.34,2.77,.014]]),at([[-2.92,-.06,2.24,.059],[-2.99,.03,2.44,.048],[-3.01,.24,2.63,.026],[-2.99,.34,2.84,.011]]),at([[-2.88,-.44,2.16,.045],[-2.76,-.55,2.29,.038],[-2.66,-.71,2.51,.021],[-2.63,-.75,2.75,.009]]);for(const[X,J,Y,et]of[[-2.85,-.16,1.41,.032],[-2.82,-.16,1.94,.044],[-2.83,-.44,2.18,.064],[-2.82,-.89,2.24,.073]]){const[Q,K]=rt(I0,X,J);k.push(new es(et,9,6).scale(1,.81,1).translate(Q,Y,K))}const F=s0(22034);for(const X of[-1,1]){const J=X<0?-.88:.36,Y=X<0?2.24:2.56;for(let et=0;et<5;et++){const Q=P(C,-3.05,-2.42),K=X*(.32+et*.29),ct=P(C,2.71,3.16),nt=at([[-2.86,J,Y,.033],[(Q-2.86)/2,J*.45+K*.55,Y+(ct-Y)*.37,.021],[Q,K,ct,.008]]),[lt,xt]=rt(I0,Q,K);j(lt,ct,xt,P(C,.26,.41),162,1,f,.155,void 0,F);const pt=nt.getPoint(.64),[ht,ot]=rt(I0,Q+.115,K+X*.09),vt=Math.max(2.45,ct-.28);E(pt.x,pt.y,pt.z,ht,vt,ot,.014,.003,k),j(ht,vt,ot,P(C,.124,.195),59,1,f,.14,void 0,F)}}}z0(-149.3,37,4.6,2.6,!0),z0(-147.2,42.8,4.2,2.4,!0),z0(-168.46,11.7,6,3.4,!1),z0(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,J=(Q,K,ct)=>new tt(-175.35+Q*Math.cos(X)+ct*Math.sin(X),Ws+K,7-Q*Math.sin(X)+ct*Math.cos(X)),Y=(Q,K=!1)=>{const ct=Q.map(([Ut,Tt,Lt])=>J(Ut,Tt,Lt)),nt=ct.length-1,lt=24,xt=[],pt=[],ht=new tt,ot=new tt(0,1,0),vt=(Ut,Tt,Lt,Wt,Et=!1)=>{const Ht=new tt(1,0,0).cross(Tt).normalize(),Rt=Tt.clone().cross(Ht),Jt=xt.length;for(let r0=0;r0<lt;r0++){const o0=2*Math.PI*r0/lt,l0=o0+.24*Wt+.09*Math.sin(3*Wt);ht.copy(Rt).multiplyScalar(Math.cos(o0)).addScaledVector(Ht,Math.sin(o0));const v0=Math.pow(.5+.5*Math.cos(7*l0+Math.sin(3*o0)),4),M0=Math.hypot(2.65*Math.sin(.5*(o0-1.25-.42*Math.sin(Wt))),4.3*(Wt-nt*.62)),k0=.16*(1-X0.smoothstep(M0,.05,.59)),V0=.037*Math.sin(3*l0)+.023*Math.sin(5*l0+.8),U0=K?(1-X0.smoothstep(Wt,.12,.97))*(.14+.105*Math.cos(5*l0)):0,ne=K?0:X0.smoothstep(Wt,nt-.95,nt-.1)*(1-X0.smoothstep(Wt,nt+.22,nt+.75))*(.36+.115*Math.sin(4*o0+ct[nt].x)+.08*Math.cos(7*l0))*Math.max(0,1+Math.min(0,ht.z)*3),te=Lt*((Et?1:.935+V0-.128*v0-k0)+U0+ne);if(xt.push(Ut.clone().addScaledVector(ht,te)),!Jt)continue;const ee=Jt+r0,ce=Jt+(r0+1)%lt;pt.push(ee-lt,ee,ce,ee-lt,ce,ce-lt)}};for(let Ut=0;Ut<=nt*6;Ut++){const Tt=Ut/6,Lt=Math.min(nt-1,Math.floor(Tt)),Wt=ct[Lt].clone().lerp(ct[Lt+1],Tt-Lt),Et=ct[Lt+1].clone().sub(ct[Lt]).normalize();Ut===nt*6?Et.copy(ot):Lt>0&&Ut%6===0&&Et.add(ct[Lt].clone().sub(ct[Lt-1]).normalize()).normalize();const Ht=X0.lerp(Q[Lt][3],Q[Lt+1][3],Tt-Lt);vt(Wt,Et,Ht,Tt)}const Pt=ct[nt],zt=Q[nt][3],ut=(Ut,Tt)=>vt(Pt.clone().addScaledVector(ot,Ut*zt),ot,Tt*zt,nt+Ut,!0);K?(ut(.45,.835),ut(.86,.49)):(ut(.38,.9),ut(.7,.71),ut(.77,.59),ut(.69,.49));const It=new bo().setFromPoints(xt);It.setIndex(pt),It.computeVertexNormals(),M.push(It);const qt=(Ut,Tt)=>{const Lt=new bo().setFromPoints(Ut),Wt=[];for(let Et=1;Et<lt-1;Et++)Wt.push(0,Tt?Et:Et+1,Tt?Et+1:Et);return Lt.setIndex(Wt),Lt.computeVertexNormals(),Lt};if(M.push(qt(xt.slice(0,lt),!0)),(K?M:Mt).push(qt(xt.slice(-lt),!1)),!K&&zt>.12){const Ut=Pt.x<-175.35,Tt=new tt(Ut?-.62:.37,Ut?.04:.21,1).normalize(),Lt=Pt.clone().lerp(ct[nt-1],Ut?.28:.13),Wt=Lt.clone().addScaledVector(Tt,1.59*zt),Et=Wt.clone().addScaledVector(Tt,.13*zt);E(Lt.x,Lt.y,Lt.z,Wt.x,Wt.y,Wt.z,.86*zt,.61*zt),E(Wt.x,Wt.y,Wt.z,Et.x,Et.y,Et.z,.61*zt,.44*zt);const Ht=new Ji(.53*zt,14);Ht.applyQuaternion(new bn().setFromUnitVectors(new tt(0,0,1),Tt));const Rt=Wt.clone().addScaledVector(Tt,.09*zt);Mt.push(Ht.translate(Rt.x,Rt.y,Rt.z))}};Y([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Y([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Y([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Y([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Y([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const et=s0(122205);for(const[Q,K,ct,nt]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J(Q,K,ct);for(let xt=0;xt<16;xt++){const pt=xt*2.4;_0(f,lt.x+nt*.68*Math.cos(pt),lt.y+nt*.68,lt.z+nt*.68*Math.sin(pt),P(et,.2,1.4),pt,0,P(et,.07,.14),H0(et,2))}}q.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}z0(-158.37,62.56,4,2.2,!0),z0(-139,47,5,3,!1),z0(-166.5,79.7,4.2,2.4,!0);const At=Vt();T0(-188.4,75.6,9),At();for(const[C,F,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])T0(C,F,X);const Nt=Vt();T0(-190,12,10),G0(-187.5,22,9),G0(-187,18,8.5),Nt(),z0(-193.2,20.6,5.7,3.6,!1);for(const[C,F,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])G0(C,F,X);const p0=(C,F,X)=>{for(let Y=0;Y<34;Y++){const et=Y/34,Q=.15+et*1.15,K=new P0(P(a,.1,.14),P(a,.2,.25),P(a,.15,.19));_0(d,C,.04,F,-Q,Y*2.399+a()*.2,0,X*(1.05-et*.45)*P(a,.9,1.1),K)}q.push({x:C,z:F,r:.35*X+.2})},n0=new bo;{const C=[],F=[],X=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Y=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const et of[-1,1]){let Q=-1;for(let K=0;K<J.length;K++){const ct=J[K],nt=et<0?K===4||K===8:K===6||K===9;for(const lt of nt?[-1,1]:[0]){const xt=C.length/3;for(const pt of[0,.48,1]){const ht=et*pt,ot=ht*Y[K],vt=ct*(1-ct),Pt=ct+vt*pt*.18+lt*pt*pt*.014,zt=.39*ct*ct*ct+vt*(.23*pt*pt+.07*ht*Math.sin(19*ct))+.014*lt*pt*pt+.007*(1-pt)*ct;C.push(ot,Pt,zt),F.push(2.5+.5*ht,ct)}if(Q>=0&&lt!==1)for(let pt=0;pt<2;pt++){const ht=Q+pt,ot=xt+pt;et>0?X.push(ht,ht+1,ot,ot,ht+1,ot+1):X.push(ht,ot,ht+1,ot,ot+1,ht+1)}Q=xt}}}n0.setAttribute("position",new Ie(C,3)),n0.setAttribute("uv",new Ie(F,2)),n0.setIndex(X),n0.computeVertexNormals(),n0.computeBoundingSphere(),n0.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const q0=new mo(n0,t.leaves),re=[],xe=(C,F,X=1,J=!1)=>{J&&re.push([C,F]);for(let Y=0;Y<12;Y++){const et=a()*6.3,Q=P(a,.1,.6);if(J){const K=P(a,-.3,.3),ct=P(a,.5,.75)*X,nt=H0(a,0),lt=Y/11,xt=.29*Q+.42*lt,pt=(.73-.45*lt+.19*K)*X*(C===-178.87?1:.77),ht=Math.sin(xt)*pt,ot=C+Math.sin(et)*ht,vt=Math.cos(xt)*pt,Pt=F+Math.cos(et)*ht;if(E(C,0,F,ot,vt,Pt,.012*X,.005*X),_0(d,C,.01,F,xt+.11,et,0,pt*.75,nt.clone().lerp(new P0(.18,.13,.045),lt).multiplyScalar(.68)),Y===7||Y===10)continue;Dn.set(xt+.65*lt*lt,et+1.5*K,K,"YXZ"),wn.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(ct);const zt=new P0(.37,.43,.23).lerp(new P0(.51,.45,.16),lt);q0.add(Zn.compose(ks.set(ot,vt,Pt),Ms.setFromEuler(Dn),wn),nt.lerp(zt,.81).multiplyScalar(.87+K));continue}E(C,0,F,C+Math.sin(et)*Math.sin(Q)*.5*X,Math.cos(Q)*.5*X,F+Math.cos(et)*Math.sin(Q)*.5*X,.012*X,.01*X),_0(d,C+Math.sin(et)*Math.sin(Q)*.5*X,Math.cos(Q)*.5*X,F+Math.cos(et)*Math.sin(Q)*.5*X,-Q-.2,et,P(a,-.3,.3),P(a,.5,.75)*X,H0(a,0))}for(let Y=0;Y<4;Y++){const et=C+P(a,-.25,.25),Q=P(a,.85,1.1)*X,K=F+P(a,-.25,.25);E(C,0,F,et,Q,K,.009*X,.005*X),_0(v,et,Q,K,0,a()*6,1.4,.06,new P0(.8,.28,.03))}q.push({x:C,z:F,r:.4})},ae=Vt();T0(-169.9,11.6,5.4),ae();const L0=Vt();T0(-169.7,28.4,4.3),L0(),xe(-178.87,26.5,2.4,!0),xe(-178.15,26.19,2.1,!0);const W0=Vt();xe(-172.2,28.4),W0(),p0(-178,28.1,.75);const pe=Vt();p0(-183.1,12.5,.9),pe(),p0(-169.4,12.2,.7);const fe=(C,F,X,J,Y,et,Q=0,K=0)=>{const ct=Math.hypot(X-C,J-F),nt=(X-C)/ct,lt=(J-F)/ct,xt=new dn(ct-Q,Y-.08,et-.1);if(K>0){const ht=xt.getAttribute("position");for(let ot=0;ot<ht.count;ot++)ht.getX(ot)<0&&ht.setX(ot,ht.getX(ot)+K)}xt.rotateY(-Math.atan2(lt,nt)),xt.translate((C+X-Q*nt)/2,(Y-.08)/2,(F+J-Q*lt)/2),g.push(xt);const pt=Math.round(ct*et*260*G);for(let ht=0;ht<pt;ht++){const ot=P(a,0,ct-Q),vt=a();let Pt=P(a,-.5,.5)*et,zt=P(a,.05,Y);vt<.4?zt=Y+P(a,-.04,.02):Pt=(vt<.7?-.5:.5)*et+P(a,-.03,.03);const ut=ot<K?Jo([l.mats,l.cols]):void 0;_0(l,C+nt*ot-lt*Pt,zt,F+lt*ot+nt*Pt,P(a,-1.5,1.5),a()*6.3,P(a,-1,1),.07*P(a,.8,1.2),H0(a,1)),ut==null||ut()}for(let ht=.3;ht<ct-Q;ht+=.6)q.push({x:C+nt*ht,z:F+lt*ht,r:et*.5+.05})};for(const[C,F,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=C<=.2?Vt(!0):void 0,Y=C===3.1?4.75-C:0;fe(...rt(ie,C,1.23),...rt(ie,F,1.23),X,.59,0,Y);for(let et=C+.28;et<F;et+=.47){const[Q,K]=rt(ie,et,1.11),ct=et<C+Y?Vt(!0):void 0;j(Q,X-.1,K,.24,95,0,f,.072,{col:()=>new P0(.36,.45,.84),frac:.24,sc:v,size:.043}),ct==null||ct()}J==null||J()}{const C=s0(22862540),F=new dn(2,2,2,27,9,6).toNonIndexed(),X=F.getAttribute("position");for(let qt=0;qt<X.count;qt++){const Ut=X.getX(qt),Tt=X.getY(qt),Lt=X.getZ(qt),Wt=X0.smoothstep(Tt,.35,1),Et=1-X0.smoothstep(Ut,-1,-.74),Ht=1.63+1.49*Ut+Et*(.093*Lt*Lt+.06*Wt),Rt=X0.smoothstep(Ht,2.02,3.1),Jt=1.29-.15*Et+.044*Math.sin(Ht*5+Lt)+.024*Math.cos(13*Ht-Lt)-.047*Lt*Lt,r0=X0.lerp(Jt,1.46,Rt),o0=Tt===-1?-.01:.24+(r0-.24)*(.5+.5*Tt),l0=X0.clamp(.235+.2*Ht,.425,.835),v0=1-X0.smoothstep(o0-l0,.03,.35),M0=1.284+Lt*(.235-.042*Wt-.046*Et)+.013*Math.sin(9*Ht+Tt),k0=X0.lerp(M0,1.23+.245*Lt,Rt),V0=X0.lerp(k0,.984+.009*Math.sin(13*Ht),v0*Math.max(0,-Lt)),[U0,ne]=rt(ie,Ht,V0);X.setXYZ(qt,U0,o0,ne)}F.computeVertexNormals(),g.push(F);const J=new tt,Y=new tt,et=new tt,Q=new tt,K=new tt,ct=new tt,nt=new tt,lt=new Ve,xt=new tt,pt=new tt,ht=s0(25402286),ot=s0(22862541),vt=new Sn(J,Y,et);for(let qt=0;qt<X.count;qt+=3){J.fromBufferAttribute(X,qt),Y.fromBufferAttribute(X,qt+1),et.fromBufferAttribute(X,qt+2),vt.getNormal(Q);const Ut=-Q.x*ie.cx-Q.z*ie.cz,Tt=-Q.x*ie.ax-Q.z*ie.az,Lt=Math.max(.08,Ut,Tt*1.52,Q.y*.55),Wt=Math.floor(685*Math.sqrt(G)*vt.getArea()*Lt+C());for(let Et=0;Et<Wt;Et++){nt.lerpVectors(J,Y,C()).lerp(et,1-Math.sqrt(C()));const[Ht,Rt]=S0(ie,nt.x,nt.z);if(nt.y<Math.min(.87,Math.max(.45,.26+.2*Ht)))continue;ct.set(0,1,0),Math.abs(Q.y)>.94&&ct.set(1,0,0),ct.cross(Q).normalize().applyAxisAngle(Q,ht()*Math.PI);const Jt=X0.smoothstep(nt.y,.58,1.37),r0=X0.smoothstep(Ht,2.16,3.1),o0=X0.smoothstep(Ht,.31,2.95)*(.36+.64*Jt),l0=H0(ht,ht()<.26+.55*o0?2:1).multiplyScalar((P(ht,.86,1.51)+.28*Jt)*(1+.19*o0));l0.r*=1+.28*Jt+.21*o0,l0.b*=1-.14*Jt-.17*o0;for(const v0 of[-1,1]){K.copy(ct).multiplyScalar(v0).addScaledVector(Q,P(ht,.27,.83)),K.y+=P(ht,-.21,.16)+.25*Jt,K.normalize(),xt.crossVectors(K,Q).normalize().applyAxisAngle(K,P(ht,-.62,.62)),lt.makeBasis(xt,K,pt.crossVectors(xt,K));const M0=.89*(Rt-.921);lt.scale(pt.setScalar(Math.min(M0,P(ht,.049-.01*r0,.09-.025*r0)))).setPosition(nt),l.add(lt,l0.clone().multiplyScalar(P(ht,.79,1.18)))}if(nt.y>1.01&&Rt<1.26&&ot()<.031){const v0=new P0(.35,.48,.91).multiplyScalar(P(ot,.81,1.13));for(let M0=0;M0<4;M0++)_0(v,nt.x,nt.y,nt.z,ot()*6,M0*2.4,ot()*6,P(ot,.024,.043),v0)}}}const Pt=new dn(2,2,2,20,9,5).toNonIndexed(),zt=Pt.getAttribute("position");for(let qt=0;qt<zt.count;qt++){const Ut=zt.getX(qt),Tt=zt.getY(qt),Lt=zt.getZ(qt),Wt=4.033+.941*Ut,Et=X0.smoothstep(Wt,3.1,3.44),Ht=X0.smoothstep(Wt,3.77,4.38),Rt=Ht*Math.sin(Math.PI*X0.clamp((Wt-3.77)/1.31,0,1)),Jt=Lt*Lt*X0.smoothstep(Tt,.48,1),o0=.588+(1.46+Et*(.029+.019*Math.sin(Wt*9+Lt)-.043*Jt)+Rt*(.21-.109*Jt+.016*Math.cos(21*Wt))-.588)*(.5+.5*Tt),l0=X0.smoothstep(o0,.845,1.22),M0=1.23+(.245+Et*(.009*Math.sin(Wt*11+Tt)-.046*Jt)+Rt*(.02-.08*Tt*Tt))*Lt+Et*(.042-.018*Ht)*(1-l0),[k0,V0]=rt(ie,Wt,M0);zt.setXYZ(qt,k0,o0,V0)}Pt.computeVertexNormals(),g.push(Pt);const ut=s0(22862544),It=s0(22862555);for(let qt=0;qt<zt.count;qt+=3){vt.setFromAttributeAndIndices(zt,qt,qt+1,qt+2),vt.getNormal(Q);const Ut=-Q.x*ie.cx-Q.z*ie.cz,Tt=Math.max(0,Ut,Q.y*.36),Lt=Math.floor(1990*Math.sqrt(G)*vt.getArea()*Tt+ut());for(let Wt=0;Wt<Lt;Wt++){nt.lerpVectors(J,Y,ut()).lerp(et,1-Math.sqrt(ut()));const[Et,Ht]=S0(ie,nt.x,nt.z);if(nt.y<.865)continue;const Rt=X0.smoothstep(Et,3.82,4.49),Jt=P(ut,.042,.067)+Rt*P(ut,.009,.032),r0=Math.min(Jt,.88*(5.02-Et),.88*(Ht-.922));if(r0<.029)continue;ct.set(0,1,0),Math.abs(Q.y)>.94&&ct.set(1,0,0),ct.cross(Q).normalize().applyAxisAngle(Q,ut()*6.28),K.copy(ct).addScaledVector(Q,P(ut,.36,1.12)),K.y+=P(ut,-.17,.56),K.normalize(),xt.crossVectors(K,Q).normalize().applyAxisAngle(K,P(ut,-.58,.58)),lt.makeBasis(xt,K,pt.crossVectors(xt,K)),lt.scale(pt.setScalar(r0)).setPosition(nt);const o0=X0.smoothstep(nt.y,.86,1.45),l0=X0.smoothstep(Et+.055*Math.sin(18*nt.y),4.13,4.97),v0=H0(ut,ut()<.81-.19*Rt?2:0);v0.r*=1.31+.19*o0-.09*Rt,v0.b*=.78-.09*o0+.12*Rt,v0.multiplyScalar((P(ut,.94,1.82)+o0*.42)*(.8+.2*o0)*(1-.35*l0)),l.add(lt,v0),Ut>.55&&It()<Rt*(.13+.32*l0)*o0&&(K.applyAxisAngle(Q,P(It,1.45,3.17)),xt.crossVectors(K,Q).normalize(),lt.makeBasis(xt,K,pt.crossVectors(xt,K)),lt.scale(pt.setScalar(r0*P(It,.72,.98))).setPosition(nt),l.add(lt,v0.multiplyScalar(P(It,1.15,1.45))))}}}{const C=s0(29742806),F=(Y,et,Q)=>{const[K,ct]=rt(me,Y,et);return new tt(K,Q,ct)},X=(Y,et,Q)=>E(Y.x,Y.y,Y.z,et.x,et.y,et.z,Q,Q*.69,k),J=[F(.08,-1.695,1.65),F(.185,-1.46,1.92),F(.19,-1.14,2.24),F(.14,-1.03,2.58),F(.03,-.72,2.64),F(-.02,-.42,2.71),F(.06,-.19,2.67),F(.03,.14,2.74),F(-.06,.34,2.69)];for(let Y=1;Y<J.length;Y++){const et=J[Y-1],Q=J[Y];if(X(et,Q,.022-.002*Y),!(Y<3))for(let K=0;K<5;K++){const ct=et.clone().lerp(Q,(K+.5)/5),nt=ct.clone().add(new tt(P(C,-.1,.1),P(C,.045,.24),P(C,-.105,.105)));X(ct,nt,.004);const lt=C()<(Y===5?.29:.78),xt=new P0(P(C,.28,.49),.017,P(C,.145,.32));for(let pt=0;pt<10;pt++){const ht=ct.clone().lerp(nt,pt/10);_0(f,ht.x,ht.y,ht.z,P(C,.57,2.03),2.4*pt,C()*6,P(C,.074,.132),H0(C,1)),lt&&pt>=5&&_0(m,ht.x,ht.y,ht.z,C()*6,2.4*pt,C()*6,P(C,.054,.086),xt.clone().multiplyScalar(P(C,.75,1.26)))}}}}for(const C of[-1,1]){const F=rt(me,-.3,C*1.6),X=rt(me,-3.7,C*1.6),J=w2(...rt(me,-1.5,C*1.6))?Vt():void 0;fe(...F,...X,C>0?1.1:.74,.68),J==null||J()}const Se=Vt(!0);fe(le.x0+.6,le.z1-.55,le.x1-2.2,le.z1-.55,.85,.7,le.x1-2.2-g2),Se();const Ee=Vt();fe(le.x0+.5,le.z0+.8,le.x0+.5,le.z1-2.6,.95,.7),Ee();const be=Vt();fe(le.x0+1.2,le.z0+.5,le.x1-3,le.z0+.5,.8,.6),be();const Mo=(C,F,X)=>{const{point:J,rise:Y,dx:et,dz:Q}=En[C],{inset:K,depth:ct=.7,height:nt=.9}=Q1,lt=X-F,xt=2.31*C,pt=It=>{const qt=It+xt;return nt+.047*Math.sin(4.1*qt)+.039*Math.sin(7.6*qt+xt)+.024*Math.sin(15.1*qt)+(C>=4?.047:0)},ht=(It,qt)=>ct*.41+Math.sin(Math.PI*qt)*(.072+.044*Math.sin(5.1*It+xt)+.021*Math.cos(12*It+3*qt))-.072*qt**6,ot=new dn(lt,1,1,Math.ceil(lt/.14),5,4),vt=ot.getAttribute("position");for(let It=0;It<vt.count;It++){const qt=vt.getX(It)+lt/2+F,Ut=vt.getY(It)+.5,Tt=vt.getZ(It)*2,Lt=Tt>0?ht(qt,Ut):ct*.41-.039*Ut**5;vt.setY(It,Ut*(pt(qt)-.044-.072*Tt**4)),vt.setZ(It,Tt*Lt)}ot.computeVertexNormals(),ot.rotateY(-Math.atan2(Q,et));const[Pt,zt]=J((F+X)/2,K);g.push(ot.translate(Pt,Y,zt));const ut=s0(2206e3+C);for(let It=0;It<lt*650*G;It++){const qt=P(ut,F,X),Ut=ut(),Tt=Ut<.32,Lt=Tt?1:P(ut,.14,.98),Wt=Tt?P(ut,-1,1):Ut<.86?1:-1,Et=Wt*(Wt>0?ht(qt,Lt):ct*.41-.039*Lt**5),[Ht,Rt]=J(qt,K-Et-P(ut,-.012,.049)),Jt=Lt*(pt(qt)-.072*Wt**4)+P(ut,-.032,.021),r0=.5+.3*Math.sin(3.8*qt+xt)+.2*Math.sin(10.9*qt+xt),o0=H0(ut,ut()<.13+.52*r0?2:1);o0.r*=1.23+.32*r0,o0.g*=.68+.21*r0,o0.multiplyScalar((.54+.68*Lt)*(.68+.69*r0)),_0(l,Ht,Y+Jt,Rt,ut()*6,It*2.4,ut()*6,P(ut,.064,.11),o0)}};for(const[C,F]of[[Bd,Yl],[Q1,En]]){const X=F===En,J=s0(X?22062204:22052204),{inset:Y,depth:et=.7,height:Q=.9}=C;for(const K of C.edges){const{solid:ct,len:nt,dx:lt,dz:xt,rise:pt,point:ht}=F[K];for(const[ot,vt]of ct){const Pt=ot+(X&&K===4?.48:ot>0?.12:K===0?.15:-.08),zt=vt-(X?K===2?.48:K===8?.84:-.08:vt<nt||K===1?.12:K===6?.15:-.08);if(X){Mo(K,Pt,zt);continue}const[ut,It]=ht((Pt+zt)/2,Y),qt=new dn(zt-Pt,Q-.075,et-.12);qt.rotateY(-Math.atan2(xt,lt)),g.push(qt.translate(ut,pt+(Q-.075)/2,It));for(let Ut=0;Ut<(zt-Pt)*650*G;Ut++){const Tt=P(J,Pt,zt),Lt=J(),Wt=Q+.025*Math.sin(Tt*6)+.013*Math.sin(Tt*11),Et=Lt<.38?Wt+P(J,-.036,.02):P(J,.09,Wt),Ht=Lt<.38?P(J,-.5,.5):Lt<.82?-.46:.46,[Rt,Jt]=ht(Tt,Y+et*Ht+P(J,-.025,.025)),r0=H0(J,J()<.22?2:1).multiplyScalar(.64+.52*Et);_0(l,Rt,pt+Et,Jt,J()*6,Ut*2.4,J()*6,P(J,.052,.092),r0)}}}}const Ce=[];let Ae=0;{const C=20*Math.PI/180,F=Math.cos(C),X=Math.sin(C),J=on.find(et=>et.id==="pool-link"),Y=Math.round(9e3*G);for(let et=0;et<Y;et++){const Q=P(a,le.x0+.9,le.x1-.3),K=P(a,le.z0+.9,le.z1-1);if(Tr(Q,K))continue;const ct=new P0(P(a,.05,.1),P(a,.12,.2),P(a,.025,.045)),nt=P(a,-.35,.35),lt=a()*6.3,xt=P(a,-.3,.3),pt=P(a,.06,.11);if(w2(Q,K))continue;const ht=Q+169.65,ot=K-18.1;if(Math.abs(F*ht-X*ot)<.59+.06&&Math.abs(X*ht+F*ot)<.42+.06)continue;const vt=X0.smoothstep(Math.hypot(Q+169,K-20),1.6,3.4),[Pt,zt]=S0(me,Q,K),ut=X0.smoothstep(Math.max(Pt+6.4,-Pt-10.7,zt-15.9,1.7-zt),0,1.7),It=pt*Math.min(.36+.64*vt,.13+.87*ut);Ae++,!(ls(J,Q,K).d<J.hw+.36+.7*It)&&(Ce.push(Ae),_0(h,Q,0,K,nt,lt,xt,It,ct))}}for(const C of Qi.trees.slice(1)){const[F,X]=C.point;E(F,0,X,F,C.trunk+.54,X,.065,.04),j(F,C.trunk+C.crownHeight/2,X,C.crown/2,960,1,f,.076),q.push({x:F,z:X,r:.15})}for(const C of Ps.cypresses)G0(C.at[0],C.at[1],C.height);for(const C of ra.planters){const F=C.id===Ps.lamp.bed?Vt(!0):void 0,X=(C.o[0]+C.o[1])/2;fe(...rt(oo,C.s[0],X),...rt(oo,C.s[1],X),C.planting.height,.34);for(let J=C.s[0]+.2;J<C.s[1];J+=.37){const[Y,et]=rt(oo,J,X),Q=C.id==="elena-south-east-bed-mouth"&&J<1.8,K=P(Ft,1.14,1.38);j(Y,Q?K-.075:K,et,Q?.159:.245,126,0,f,.068,{col:()=>new P0(.85,.15,.025),frac:.12,sc:v,size:.044})}F==null||F()}{const C=s0(23302358),F=s0(23302367),X=new dn(2,2,2,32,10,4).toNonIndexed(),J=X.getAttribute("position");for(let Wt=0;Wt<J.count;Wt++){const Et=J.getX(Wt),Ht=J.getY(Wt),Rt=J.getZ(Wt),Jt=1-X0.smoothstep(Et,-1,-.72),r0=X0.smoothstep(Ht,.38,1),o0=3.51+1.64*Et+Jt*.07*Rt*Rt-.035*(1-Jt)*r0,v0=.097+(1.28-.94*Jt+.042*Math.cos(6*o0+Rt)+.026*Math.sin(15*o0)-.042*Rt*Rt-.097)*(.5+.5*Ht),M0=X0.smoothstep(v0,.16,.39),k0=.012*Math.sin(11*o0+5*Ht),V0=-1.125+.072*Rt+M0*(.041-.014*r0+k0+Rt*(.047-.021*r0-.021*Jt)),[U0,ne]=rt(oo,o0,V0);J.setXYZ(Wt,U0,v0,ne)}X.computeVertexNormals(),g.push(X);const Y=new Sn,et=new tt,Q=new tt;for(let Wt=0;Wt<J.count;Wt+=3){Y.setFromAttributeAndIndices(J,Wt,Wt+1,Wt+2),Y.getNormal(et);const Et=et.x*oo.cx+et.z*oo.cz,Ht=Math.max(Et,Math.abs(et.x*oo.ax+et.z*oo.az),et.y,0),Rt=Math.floor(Y.getArea()*Ht*2130*Math.sqrt(G)+C());for(let Jt=0;Jt<Rt;Jt++){Q.lerpVectors(Y.a,Y.b,C()).lerp(Y.c,1-Math.sqrt(C()));const[,r0]=S0(oo,Q.x,Q.z),o0=Math.min(P(C,.052,.085),.87*(r0+1.222),.87*(Q.y-.153));if(o0<.036)continue;const l0=H0(C,C()<.24?2:0).multiplyScalar(P(C,.86,1.53)+.32*Q.y);if(_0(l,Q.x,Q.y,Q.z,P(C,.34,2.57),C()*6.28,C()*6.28,o0,l0),Q.y>1.13&&Et>.2&&F()<.012)for(let v0=0;v0<4;v0++)_0(v,Q.x,Q.y,Q.z,F()*6,v0*2.4,F()*6,.036,new P0(.87,.081,.018))}}const K=s0(23302196),ct=Ps.lamp,nt=d.geo.getAttribute("position");for(const[Wt,Et,Ht]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Rt=0;Rt<46;Rt++){const[Jt,r0]=rt(oo,Wt+P(K,-.036,.036),Et+P(K,-.018,.018)),o0=P(K,.54,1.18)*Ht;Dn.set(-P(K,.16,1.08),2.4*Rt,P(K,-.3,.3),"YXZ"),Zn.compose(ks.set(Jt,.104,r0),Ms.setFromEuler(Dn),wn.setScalar(o0));let l0=!0;for(let v0=0;v0<nt.count;v0++){Q.fromBufferAttribute(nt,v0).applyMatrix4(Zn);const[M0,k0]=S0(oo,Q.x,Q.z),V0=.094*o0*Math.abs(nt.getY(v0));if(k0-V0<-1.239||k0+V0>-.856||Math.hypot(M0-ct.s,k0-ct.o)<.096+V0||Q.y-V0<.168&&(M0-V0<.982||k0-V0<-1.218||k0+V0>-1.032)){l0=!1;break}}l0&&d.add(Zn,H0(K,2).multiplyScalar(P(K,.71,1.85)))}const lt=s0(2265067);for(let Wt=0;Wt<24;Wt++){const[Et,Ht]=rt(oo,1.143+P(lt,-.012,.012),-1.541+P(lt,-.012,.012)),Rt=P(lt,.19,1.03);_0(d,Et,-.001,Ht,-Rt,.55+P(lt,-.23,.305),P(lt,-.09,.09),P(lt,.073,.114)+.033*Rt,H0(lt,2).multiplyScalar(P(lt,.82,1.68)))}const xt=(Wt,Et,Ht)=>{const[Rt,Jt]=rt(oo,Wt,Et);return new tt(Rt,Ht,Jt)},pt=s0(22872330),ht=new tt,ot=(Wt,Et,Ht,Rt)=>E(Wt.x,Wt.y,Wt.z,Et.x,Et.y,Et.z,Ht,Rt),vt=[1.848,-1.073,1.288];let Pt=xt(1.88,-1.146,.096);for(const[Wt,Et,Ht,Rt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...vt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Jt=xt(Wt,Et,Ht);ot(Pt,Jt,.015,.011),Pt=Jt;for(let r0=0;r0<4;r0++){const o0=Wt-Rt*(1-.45*r0),l0=r0===0?-.963:P(pt,-1.09,-.976),v0=xt(o0,l0,Ht+P(pt,-.075,.156));ot(Jt,v0,.007,.003);for(let M0=0;M0<Math.round(48*G);M0++)ht.lerpVectors(Jt,v0,pt()),_0(f,ht.x,ht.y,ht.z,pt()*3,2.4*M0,pt()*6,P(pt,.038,.081),H0(pt).multiplyScalar(P(pt,.92,1.64)));if(r0===0&&(Ht<.4||Ht>1.2))for(let M0=0;M0<9;M0++)ht.lerpVectors(Jt,v0,P(pt,.7,1)),_0(v,ht.x,ht.y,ht.z,2.4*M0,pt()*6,pt()*6,P(pt,.023,.043),new P0(.92,P(pt,.035,.14),.012))}}const zt=s0(22872358),ut=(Wt,Et,Ht,Rt=1)=>{const Jt=new tt,r0=new tt,o0=new tt,l0=new tt,v0=new tt,M0=new Ve;let k0=zt()*Math.PI;for(const[V0,U0,ne]of Et){const te=xt(V0,U0,ne);ot(Wt,te,Ht,.76*Ht),Ht*=.76,Jt.subVectors(te,Wt).normalize();const ee=.011/(G*Wt.distanceTo(te));for(let ce=ee*zt();ce<1;ce+=ee*P(zt,.49,1.69)){ht.lerpVectors(Wt,te,ce),k0+=P(zt,.88,2.18),r0.set(0,1,0),Math.abs(Jt.y)>.93&&r0.set(1,0,0),r0.cross(Jt).normalize().applyAxisAngle(Jt,k0);const he=Rt*P(zt,.039,.067)*(.83+Math.min(.25,55*Ht));for(const Me of[-1,1]){o0.copy(r0).multiplyScalar(Me).applyAxisAngle(Jt,P(zt,-.35,.35)),o0.addScaledVector(Jt,P(zt,.16,.85)),o0.y+=P(zt,-.24,.42),o0.normalize(),l0.crossVectors(o0,Jt).normalize().applyAxisAngle(o0,P(zt,-.89,.89)),M0.makeBasis(l0,o0,v0.crossVectors(l0,o0)),M0.scale(v0.setScalar(he*P(zt,.72,1.07))).setPosition(ht);const io=H0(zt,zt()<.3?2:0).multiplyScalar(P(zt,.79,1.53));f.add(M0,io)}}Wt=te}return Wt},It=ut(xt(...vt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),qt=ut(It,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Ut=ut(It,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ut(qt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ut(qt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Tt=ut(xt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Lt=ut(Tt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ut(Tt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ut(Tt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ut(Lt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ut(Lt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ut(Lt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ut(Ut,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ut(Ut,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const C of Fr){const[F,X,J,Y]=C;for(let et=0;et<3800*G;et++){const Q=a(),K=a(),ct=vt=>(1-K)*(F[vt]+(X[vt]-F[vt])*Q)+K*(Y[vt]+(J[vt]-Y[vt])*Q),nt=ct(0),lt=ct(1),xt=P(a,-.38,.38),pt=a()*6.28,ht=P(a,.035,.076),ot=H0(a,2);Math.hypot(nt+154.68,lt-61.42)<.445||_0(h,nt,.098,lt,xt,pt,0,ht,ot)}}{const C=s0(23422539);for(let F=0;F<3;F++){const X=F*2.4;for(let J=0;J<5;J++){const Y=X+P(C,-.35,.39),et=.094+.016*J+P(C,-.007,.007),Q=new Ko(1,0);Q.scale(P(C,.013,.027),P(C,.007,.014),P(C,.021,.043)),Q.rotateY(Y+P(C,-.82,.82)),Q.translate($t+et*Math.sin(Y),.095,c0+et*Math.cos(Y)),x.push(Q)}}for(let F=0;F<37;F++){const X=C()*Math.PI*2,J=P(C,.137,.257),Y=$t+J*Math.sin(X),et=c0+J*Math.cos(X),Q=C()<.39,K=Math.floor(P(C,3,8));for(let ct=0;ct<K;ct++){const nt=Q?new P0(.29,.19,.058):H0(C,2),lt=P(C,.022,.047);Dn.set(P(C,.43,1.26),X+ct*2.4,P(C,-.21,.21),"YXZ"),ks.set(Y+P(C,-.009,.009),.097,et+P(C,-.009,.009)),wn.set(lt*P(C,1.55,2.65),lt,lt),h.add(Zn.compose(ks,Ms.setFromEuler(Dn),wn),nt.multiplyScalar(P(C,.61,1.32)))}}}for(const C of[-1,1]){const[F,X]=rt(Ne,-1.55,C*1.34);for(let et=0;et<24;et++)_0(p,F,de+.08,X,-P(Ft,.14,.83),et*2.4,0,P(Ft,.65,1.42),H0(Ft,0));const[J,Y]=rt(Ne,Uo-1.65,C*.83);w.obox(J,Y,1,0,.013,.013,2.82,3.46),j(J,2.78,Y,.36,325,1,f,.075);for(let et=0;et<6;et++){const Q=et*2.39;for(let K=0;K<11;K++)_0(f,J+Math.cos(Q)*.22,2.73-K*.05,Y+Math.sin(Q)*.22,2.1,Q+K,0,.135,H0(Ft,0))}}T0(-122.57,81.95,7.1),z0(-138.07,82.45,4.3,2.2,!0),z0(-142.07,86.45,5.7,3.4,!1),z0(-139.07,98.45,5.5,2.6,!1);for(const[C,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])xe(C,F,2.6);fe(-137.88,92.2,-134.84,98.71,1.44,.8);for(let C=0;C<32;C++){const F=C/32,X=-138.39+F*3.68,J=90.36+F*8.22;j(X,P(Ft,1.27,1.48),J,P(Ft,.21,.32),90,1,f,.085,{col:()=>new P0(.71,.024,.04),frac:.085,sc:v,size:.057})}fe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let C=0;C<9;C++)j(-134.95-C*.2,1.37,98.66+C*.12,.235,80,1,f,.08,{col:()=>new P0(.71,.024,.04),frac:.09,sc:v,size:.055});const Le=Vt();fe(-135.95,83.3,-125,82.1,1.15,.65),fe(-124.9,82.1,-118.3,83.5,1.14,.69),Le(),fe(-118.2,86.22,-117.1,93.57,1.04,.85);const vo=Vt();fe(-118.6,94.7,-127.7,100.67,.87,.62,.74),vo();for(const[C,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])xe(C,F,2.38);const cn=Vt();z0(-112.4,84.9,5.7,3.3,!1),T0(-111.8,89.3,8.7),G0(-115.2,86.8,5.4),cn();const De=s0(23612202);for(const C of[-1,1]){const F=(Q,K,ct)=>{const[nt,lt]=rt(I0,ho.a0+Q,C*K);return[nt,C0+ct,lt]},X=F(.58,1.18,0),J=F(.26,1.09,1.19),Y=F(.205,.99,2.28);E(...X,...J,.031,.019),E(...J,...Y,.019,.013);const et=C>0?6:3;for(let Q=0;Q<et;Q++){const K=.24+.77*Q/(et-1),ct=C>0&&(Q===2||Q===4||Q===5),nt=F(.095,K+.08,2.47+De()*.055),lt=F(-.21,K,ct?2.74+De()*.26:2.45+De()*.12);E(...Y,...nt,.01,.007),E(...nt,...lt,.007,.004);const xt=F(-.25,K-.08,lt[1]-C0-.16);E(...lt,...xt,.004,.002);for(const[pt,ht]of[[nt,lt],[lt,xt]])for(let ot=0;ot<29*G;ot++){const vt=De(),Pt=pt[0]+vt*(ht[0]-pt[0]),zt=pt[1]+vt*(ht[1]-pt[1]),ut=pt[2]+vt*(ht[2]-pt[2]);_0(f,Pt,zt,ut,De()*3,ot*2.4,De()*6,P(De,.064,.125),H0(De,1).multiplyScalar(P(De,.78,1.68))),ct&&ot%4===0&&_0(m,Pt,zt,ut,De()*6,De()*6,De()*6,.078,Fo(De))}}}const ko=s0(2361),Ls=(C,F,X=.065)=>{const[J,Y]=rt(I0,ho.a1-X,C);return[J,C0+F,Y]},Ui=Ls(-.74,.65),Oi=Ls(-.49,1.06);E(...Ls(-1.09,0,.2),...Ui,.026,.018),E(...Ui,...Oi,.018,.012);for(const C of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=Ls(C*.78-.13,P(ko,1.43,1.89)),X=Ls(C,P(ko,1.94,2.24),.1);E(...Oi,...F,.008,.005),E(...F,...X,.005,.002);for(let J=0;J<42*G;J++){const Y=ko(),et=F[0]+Y*(X[0]-F[0]),Q=F[1]+Y*(X[1]-F[1]),K=F[2]+Y*(X[2]-F[2]);_0(f,et,Q,K,ko()*3,J*2.4,ko()*6,P(ko,.055,.098),H0(ko,1))}}const da=(C,F,X,J,Y,et,Q)=>{const K=F<0||C<0,ct=K?.138:.385,nt=s0(Q),lt=new Ko(1,3),xt=lt.getAttribute("position"),pt=Pt=>Math.sign(Pt)*Math.pow(Math.abs(Pt),K?.47:.86),ht=ct+Y*.42;for(let Pt=0;Pt<xt.count;Pt++){const zt=xt.getX(Pt),ut=xt.getY(Pt),It=xt.getZ(Pt),qt=Math.sin(8*zt+4*ut+12*It+Q),Ut=F+J*pt(It),[Tt,Lt]=rt(u0,-C+X*pt(zt)+.0101*Ut,Ut);xt.setXYZ(Pt,Tt,ht+Y*pt(ut)*(.58+.045*qt),Lt)}lt.computeVertexNormals(),g.push(lt);const ot=new tt,vt=new tt;for(let Pt=0;Pt<et*G;Pt++){const zt=3*Math.floor(nt()*xt.count/3);if(ot.fromBufferAttribute(xt,zt).lerp(vt.fromBufferAttribute(xt,zt+1),nt()),ot.lerp(vt.fromBufferAttribute(xt,zt+2),1-Math.sqrt(nt())),ot.y<(K?.198:ct+.004))continue;const ut=X0.smoothstep(ot.y,ht,ct+Y),It=H0(nt,1).multiplyScalar(P(nt,.65,1.28)+.46*ut);K||It.multiplyScalar(.68),It.r*=1.18+.3*ut,_0(l,ot.x,ot.y,ot.z,P(nt,.25,1.82),Pt*2.4,nt()*6.28,P(nt,.036,K?.063:.074),It)}};da(1.128,-1.347,.162,.382,.235,2950,28001),da(1.38,-1.128,.205,.161,.224,1820,28002),da(1.17,1.27,.16,.22,.13,400,29671),da(1.46,1.55,.21,.18,.16,460,29672),da(1.23,1.91,.19,.22,.19,510,29673);for(const[C,[F,X,J,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())da(-1.15,F,J,X,Y,610,21970+C);const Vn=s0(2197),Fs=s0(2799),fa=[],Ns=(C,F,X)=>{const[J,Y]=rt(u0,C+.0101*F,F);return new tt(J,X,Y)},F1=(C,F,X)=>{E(C.x,C.y,C.z,F.x,F.y,F.z,X?.005:.009,.002,X?M:fa);const J=new tt,Y=Math.round((X?16:24)*G);for(let et=0;et<Y;et++){J.lerpVectors(C,F,.09+.91*(et+1)/Y);const Q=X?P(Fs,.22,1.44):P(Fs,1.32,2.68),K=X?P(Fs,.031,.068):P(Fs,.075,.148),ct=H0(Fs,1).multiplyScalar(P(Fs,.54,1.26));X?ct.multiply(new P0(1.74,1.11,1.44)):ct.multiply(new P0(1.48,1.23,1.06)),_0(X?l:f,J.x,J.y,J.z,Q,2.4*et,Fs()*6.28,K,ct)}};for(let C=0;C<28;C++){const F=-1.53+C*.112,X=Ns(1.15,F,.115),J=Ns(P(Vn,1.1,1.19),F,P(Vn,.19,.28));E(X.x,X.y,X.z,J.x,J.y,J.z,.014,.009);for(let Y=0;Y<6;Y++){const et=Ns(P(Vn,1.01,1.3),F+P(Vn,-.096,.096),P(Vn,.34,.43)+.027*Math.cos(C*.45));F1(J,et,!0)}}const pa=C=>at(C.map(([F,X,J,Y])=>{const et=Ns(F,X,J),[Q,K]=S0(I0,et.x,et.z);return[Q,K,J,Y]}),fa),Mh=[pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Xa=s0(21972799);for(const[C,F]of Mh.entries()){const X=C===0?11:31;for(let J=0;J<X;J++){const Y=F.getPointAt((C===0?.59:.38)+(C===0?.41:.62)*J/(X-1)),[et,Q]=S0(u0,Y.x,Y.z),K=Ns(P(Vn,1.38,1.66),Q+P(Vn,-.13,.13),Y.y+P(Vn,-.33,.26));F1(Y,K,!1);const ct=Y.clone().lerp(K,.64);F1(ct,Ns(et-.0101*Q-.12,Q+P(Vn,-.16,.16),K.y+.14),!1);const nt=2+Math.floor(4*Xa());for(let lt=0;lt<nt;lt++){const xt=Y.clone().lerp(K,P(Xa,.22,.98)),pt=Ns(P(Xa,1.26,1.62),Q+P(Xa,-.12,.12),xt.y+P(Xa,-.23,.09));F1(xt,pt,!1)}}}{const C=br.walls.find(ht=>ht.id===Ps.sign.wall),[F,X]=C.points,J=Z0(F,[X[0]-F[0],X[1]-F[1]]),Y=(ht,ot,vt)=>{const[Pt,zt]=rt(J,ht,-C.thickness/2-vt);return new tt(Pt,ot,zt)},et=s0(23422286),Q=s0(22862342),K=(ht,ot,vt,Pt,zt)=>{E(ht.x,ht.y,ht.z,ot.x,ot.y,ot.z,vt,Pt);const ut=new tt;for(let It=0;It<Math.round(zt*G);It++){ut.lerpVectors(ht,ot,et());const qt=H0(et,1).multiplyScalar(P(et,.85,1.72));_0(f,ut.x,ut.y,ut.z,P(et,.44,2.62),It*2.4,P(et,-.8,.8),P(et,.041,.083),qt)}},ct=Y(1.76,.064,.29),nt=Y(1.65,.52,.139),lt=Y(1.71,.93,.115),xt=Y(1.44,1.34,.136);K(ct,nt,.026,.019,8),K(nt,lt,.019,.014,16),K(lt,xt,.014,.009,25);const pt=[[xt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[xt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[nt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ht,ot]of pt){let vt=ht;for(const[Pt,[zt,ut]]of ot.entries()){const It=Y(zt,ut,P(et,.11,.195));K(vt,It,.009-.0014*Pt,.006-.001*Pt,Pt===0?19:10);const qt=Y(zt+.04,ut+P(et,-.07,.054),P(et,.2,.26));K(It,qt,.003,.001,12);const Ut=ut>1?5:3;for(let Tt=0;Tt<Ut;Tt++){const Lt=vt.clone().lerp(It,(Tt+.5)/Ut),[Wt]=S0(J,Lt.x,Lt.z),Et=Y(Wt+P(Q,-.035,.075),Math.min(1.51,Lt.y+P(Q,-.108,.072)),P(Q,.206,.312));K(Lt,Et,.003,.001,29)}vt=It}}for(let ht=0;ht<52;ht++){const ot=Y(P(et,1.42,1.95),.07,P(et,.255,.36)),vt=Y(P(et,1.16,2.17),P(et,.24,.56),P(et,.15,.56));K(ot,vt,.007,.002,23)}}{const C=s0(228719),F=s0(228759),X=new Ko(1,2),J=X.getAttribute("position"),Y=ht=>Math.sign(ht)*Math.pow(Math.abs(ht),.65);for(let ht=0;ht<J.count;ht++){const ot=Y(J.getX(ht)),vt=Y(J.getY(ht)),Pt=Y(J.getZ(ht)),[zt,ut]=rt(Yt,-1.014+.29*ot,-.952+.052*Pt),It=.348-.045*ot+.014*Math.sin(7*ot+3*Pt);J.setXYZ(ht,zt,.052+(.5+.5*vt)*(It-.052),ut)}X.computeVertexNormals(),g.push(X);for(const[ht,ot]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let vt=0;vt<9;vt++){const[Pt,zt]=rt(Yt,ht+P(C,-.021,.021),P(C,-.974,-.935)),ut=vt%3-1,[It,qt]=rt(Yt,ht+P(C,-.038,.043),-.948+ut*.047+P(C,-.013,.013)),Ut=ot+P(C,-.032,.023)-.022*Math.abs(ut);E(Pt,0,zt,It,Ut,qt,.003,.001);for(let Tt=0;Tt<3;Tt++)_0(f,It,Ut,qt,P(C,.46,1.37),vt*1.84+Tt*2.14,P(C,-.49,.49),P(C,.029,.048),H0(C,2))}const et=new Sn,Q=new tt,K=new tt,ct=new tt,nt=new tt,lt=new tt,xt=new Ve,pt=s0(228764);for(let ht=0;ht<J.count;ht+=3){et.setFromAttributeAndIndices(J,ht,ht+1,ht+2).getNormal(K);const ot=-K.x*Yt.cx-K.z*Yt.cz,vt=K.x*Yt.ax+K.z*Yt.az,Pt=Math.max(.09,ot,-vt,.87*K.y),zt=Math.floor(5400*Math.sqrt(G)*et.getArea()*Pt+F());for(let ut=0;ut<zt;ut++){Q.lerpVectors(et.a,et.b,F()).lerp(et.c,1-Math.sqrt(F()));const It=Q.y<.177;if(It&&(Q.y<.074||ot<.15))continue;const qt=It?pt:F;ct.set(0,1,0),Math.abs(K.y)>.95&&ct.set(1,0,0),ct.cross(K).normalize().applyAxisAngle(K,qt()*6.28).addScaledVector(K,P(qt,.29,.96)).normalize(),nt.crossVectors(ct,K).normalize().applyAxisAngle(ct,P(qt,-.64,.64)),xt.makeBasis(nt,ct,lt.crossVectors(nt,ct));const[Ut,Tt]=S0(Yt,Q.x,Q.z),Lt=Math.min(P(qt,.037,.059),.88*(Ut+1.356),.88*(-.818-Tt)),Wt=H0(qt,2).multiplyScalar(P(qt,.65,1.31)+.48*X0.smoothstep(Q.y,.21,.39));Wt.r*=1.23,Wt.b*=.63,f.add(xt.scale(lt.setScalar(Lt)).setPosition(Q),Wt)}}}{const C=s0(23582367),F=s0(21962245),X=(ot,vt,Pt)=>{const[zt,ut]=rt(Yt,ot,vt);return new tt(zt,Pt,ut)},J=ot=>{at(ot.map(([ut,It,qt,Ut])=>{const[Tt,Lt]=S0(I0,...rt(Yt,ut,It));return[Tt,Lt,qt,Ut]}),fa);const[vt,Pt,zt]=ot[ot.length-1];return X(vt,Pt,zt)},Y=(ot,vt,Pt,zt)=>E(ot.x,ot.y,ot.z,vt.x,vt.y,vt.z,Pt,zt,fa);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const et=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Q=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),K=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),ct=[[et,-.862,.51,2.72],[et,-.96,.73,2.98],[et,-1.18,.64,3.18],[et,-1.29,.91,2.92],[et,-1.33,.37,3.14],[K,-1.13,1.09,3.22],[K,-1.39,.82,3.435],[K,-1.63,.51,3.43],[K,-1.71,1.1,3.16],[K,-1.89,.81,3.448],[Q,-1.66,.56,2.81],[Q,-1.93,.42,3.15],[Q,-2.18,.59,3.01],[Q,-2.12,.88,3.31],[Q,-2.02,1.09,2.94],[Q,-1.99,.56,2.76],[et,-1.21,.65,2.635],[K,-1.66,.69,3.2],[Q,-1.99,.59,3.3]],nt=new tt;for(const[ot,vt,Pt,zt]of ct){const ut=X(vt,Pt,zt);Y(ot,ut,P(C,.009,.015),.006);for(let It=0;It<12;It++){const qt=It*2.4+P(C,-.44,.44),Ut=P(C,.072,.213),Tt=ot.clone().lerp(ut,P(C,.26,.98)),Lt=zt+P(C,-.12,.186),Wt=Math.max(Math.min(Lt,Tt.y)<2.98?.444:.22,Pt+Ut*Math.cos(qt)),Et=X(vt+Ut*Math.sin(qt),Wt,Lt);Y(Tt,Et,.004,.002);const Ht=X0.smoothstep(Lt,2.68,3.49),Rt=Math.round(42*G);for(let Jt=0;Jt<Rt;Jt++){const r0=Math.sqrt((Jt+F())/Rt);nt.lerpVectors(Tt,Et,r0);const o0=Ht*r0,l0=H0(F,F()<.39+.61*o0?2:1).multiplyScalar(P(F,.73,1.48)+o0*1.17);l0.r*=1.05+.51*o0,_0(f,nt.x,nt.y,nt.z,P(F,.38,2.65)-.29*o0,qt+2.4*Jt,F()*6.28,P(F,.05,.091),l0)}}}const lt=X(-1.64,.36,3.124),xt=X(-1.48,-.05,3.018),pt=X(-1.454,-.247,2.862);Y(K,lt,.014,.011),Y(lt,xt,.011,.009),Y(xt,pt,.009,.008);const ht=s0(21962248);for(const[ot,vt,Pt,zt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ut=X(ot,vt,Pt);Y(pt,ut,.007,.004);for(let It=0;It<7;It++){const qt=2.4*It,Ut=pt.clone().lerp(ut,P(ht,.31,.98)),Tt=X(ot+zt*Math.cos(qt),vt+.038*Math.sin(qt),Pt+P(ht,-.107,.073));Y(Ut,Tt,.003,.0015);const Lt=Math.round(34*G);for(let Wt=0;Wt<Lt;Wt++){nt.lerpVectors(Ut,Tt,Math.sqrt((Wt+ht())/Lt));const Et=H0(ht,ht()<.39?2:1).multiplyScalar(P(ht,.73,1.48));_0(f,nt.x,nt.y,nt.z,P(ht,.87,2.73),qt+Wt*2.4,ht()*6.28,P(ht,.043,.079),Et)}}}}{const C=s0(21962287),F=s0(22872197),X=(pt,ht,ot)=>{const[vt,Pt]=rt(Yt,pt,-ot);return new tt(vt,ht,Pt)},J=(pt,ht,ot,vt)=>E(pt.x,pt.y,pt.z,ht.x,ht.y,ht.z,ot,vt),Y=X(1.13,.31,.34),et=X(1.19,1.39,.27),Q=X(1.04,1.67,.236),K=X(.82,2.08,.268);J(Y,et,.032,.022),J(et,Q,.022,.016),J(Q,K,.016,.011);const ct=[[K,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[K,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Q,[[.81,1.92],[.69,1.86],[.65,1.61]]],[et,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[K,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[K,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Q,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[pt,ht]of ct){let ot=pt;for(const[vt,[Pt,zt]]of ht.entries()){const ut=X(Pt,zt,P(C,.295,.359));J(ot,ut,.011-.0015*vt,.009-.0014*vt);const It=zt>2.3?10:4;for(let qt=0;qt<It;qt++){const Ut=ot.clone().lerp(ut,(qt+.5)/It),Tt=X(Pt+P(C,-.018,.098),zt+P(C,Math.abs(Pt)<.46?-.01:-.075,.132),P(C,.326,.459));J(Ut,Tt,.004,.0018);const Lt=new tt;for(let Et=0;Et<Math.round(9*G);Et++)Lt.lerpVectors(Ut,Tt,F()),_0(f,Lt.x,Lt.y,Lt.z,P(F,.42,2.41),Et*2.4,F()*6.28,P(F,.048,.103),H0(F,1));if(qt%4===0)continue;const Wt=Fo(F);for(let Et=0;Et<Math.round(13*G);Et++)Lt.lerpVectors(Ut,Tt,P(F,.42,1)),_0(m,Lt.x,Lt.y,Lt.z,F()*6,F()*6,F()*6,P(F,.027,.059),Wt.clone().multiplyScalar(P(F,.65,1.34)))}ot=ut}}const nt=s0(228741),lt=s0(219641),xt=[[K,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[K,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Q,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Q,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[K,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[K,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[K,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[pt,ht]of xt){let ot=pt;for(const[vt,Pt]of ht){const zt=X(vt,Pt,P(nt,.355,.452));J(ot,zt,ot===pt?.016:.01,.007);for(let ut=0;ut<8;ut++){const It=ot.clone().lerp(zt,(ut+.5)/8),[qt]=S0(Yt,It.x,It.z),Ut=P(nt,-.132,.205),Tt=X(qt+P(nt,-.094,.094),Math.max(Math.abs(qt)<.6?2.56:0,It.y+Ut),P(nt,.367,.592));J(It,Tt,.004,.0015);const Lt=new tt;for(let Wt=0;Wt<Math.round(24*G);Wt++)Lt.lerpVectors(It,Tt,lt()),_0(f,Lt.x,Lt.y,Lt.z,P(lt,.32,2.7),Wt*2.4,lt()*6,P(lt,.046,.091),H0(lt).multiplyScalar(P(lt,.86,1.72)));if(nt()<.17)for(let Wt=0;Wt<6;Wt++)Lt.lerpVectors(It,Tt,P(lt,.7,1)),_0(m,Lt.x,Lt.y,Lt.z,lt()*6,lt()*6,lt()*6,P(lt,.026,.051),Fo(lt))}ot=zt}}}{const C=s0(22872196),F=new Ko(1,7),X=F.getAttribute("position"),J=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.58);for(let ot=0;ot<X.count;ot++){const vt=X.getX(ot),Pt=X.getY(ot),zt=X.getZ(ot),ut=.014*Math.sin(13*vt+9*zt+8*Pt),It=J(Pt),qt=.068*Math.sin(5*vt+1.7*zt)+.044*Math.cos(8*zt-3*vt),Ut=.86+.545*It+(.5+.5*It)*qt,Tt=X0.smoothstep(It,-.96,-.08),Lt=X0.smoothstep(Ut,.427,.62),Wt=Lt*X0.smoothstep(vt,-.14,.75),Et=1.145+.125*Tt+J(vt)*(.47+.111*Tt+ut-.055*It*It)+Wt*(.269-.062*It+.026*Math.cos(8*zt+4*Pt)),Ht=-.56-.04*Tt+J(zt)*(.291+.024*Tt+ut-.052*It*It)-Lt*(.042+.029*Math.max(0,-zt))-.026*Wt,[Rt,Jt]=rt(Yt,Et,Ht);X.setXYZ(ot,Rt,Ut,Jt)}F.computeVertexNormals(),g.push(F);const Y=new tt,et=new tt,Q=ot=>{const vt=3*Math.floor(ot()*X.count/3);Y.fromBufferAttribute(X,vt).lerp(et.fromBufferAttribute(X,vt+1),ot()),Y.lerp(et.fromBufferAttribute(X,vt+2),1-Math.sqrt(ot()))};for(let ot=0;ot<Math.round(4900*G);ot++){if(Q(C),Y.y<.522)continue;const vt=X0.smoothstep(Y.y,.34,1.4),Pt=H0(C,2).multiplyScalar(P(C,.75,1.46)+vt*.69);_0(f,Y.x,Y.y,Y.z,P(C,.12,2.36),ot*2.4,C()*6.28,P(C,.052,.082),Pt)}const K=s0(22872143);for(let ot=0;ot<38;ot++){const vt=.783+.835*(ot+K())/38,Pt=.303*X0.smoothstep(vt,1.4,1.61),[zt,ut]=rt(Yt,vt,P(K,-.909,-.849)),[It,qt]=rt(Yt,vt+Pt+P(K,-.07,.117),P(K,-.995,-.944)),Ut=P(K,.524,.736),Tt=.471;E(zt,.349,ut,zt,Tt,ut,.006,.004),E(zt,Tt,ut,It,Ut,qt,.004,.002);for(let Lt=0;Lt<Math.round(37*G);Lt++){const Wt=K(),Et=H0(K,K()<.44?2:0).multiplyScalar(P(K,.82,1.51));_0(l,zt+Wt*(It-zt),Tt+Wt*(Ut-Tt),ut+Wt*(qt-ut),P(K,.31,2.24),Lt*2.4,K()*6,Math.min(.82*(Tt+Wt*(Ut-Tt)-.425),P(K,.043,.079)),Et)}}const ct=s0(25402196),nt=s0(21962286);for(let ot=0;ot<340;ot++){Q(nt);const[vt,Pt]=S0(Yt,Y.x,Y.z);if(Y.y<.76||vt>.89||Pt>-.51)continue;const[zt,ut]=rt(Yt,Math.max(.592,vt-P(nt,.08,.175)),Pt-.066),It=Y.y+P(nt,-.018,.131);E(Y.x,Y.y,Y.z,zt,It,ut,.005,.002);for(let qt=0;qt<Math.round(15*G);qt++){const Ut=nt();_0(l,Y.x+(zt-Y.x)*Ut,Y.y+(It-Y.y)*Ut,Y.z+(ut-Y.z)*Ut,P(nt,.27,2.1),qt*2.4,nt()*6,P(nt,.045,.073),H0(nt,2))}if(ot%2)for(let qt=0;qt<5;qt++)_0(l,zt,It,ut,nt()*6,qt*2.4,nt()*6,P(nt,.023,.045),H0(ct,2))}const lt=s0(21962327);for(let ot=0;ot<192;ot++){Q(lt);const[vt,Pt]=S0(Yt,Y.x,Y.z);if(Y.y<.55||Pt>-.77&&Y.y<1.25)continue;const[zt,ut]=rt(Yt,vt+P(lt,-.024,.024),Math.max(-1.023,Pt-(Pt<-.77?.044:.016))),It=Y.y+P(lt,.012,.061);E(Y.x,Y.y,Y.z,zt,It,ut,.004,.002);const qt=3+Math.floor(lt()*4),Ut=Pt<-.83&&vt>.89&&It>.77&&It<1.24&&(vt>1.58||ot%2===0),Tt=Math.abs(vt-.85)<.035&&It>1.3&&It<1.4&&Pt>-.86&&Pt<-.68||Math.abs(vt-1.71)<.08&&It>1.37&&Pt>-.8&&Pt<-.71;for(let Lt=0;Lt<qt;Lt++){const Wt=P(lt,.68,1.25),Et=Ut?new P0(.49*Wt,.63*Wt,.99*Wt):H0(ct,2).multiplyScalar(Wt);Tt&&Et.setRGB(.42*Wt,.56*Wt,.95*Wt),_0(Ut?v:l,zt,It,ut,P(lt,.15,2.45),Lt*2.4+ot,lt()*6.28,P(lt,.021,.044),Et)}}const xt=s0(22872146),pt=new s5,ht=new Sn;pt.direction.set(Yt.cx,0,Yt.cz);for(const[ot,vt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Pt,zt]=rt(Yt,ot+P(xt,-.036,.051),-1.12);pt.origin.set(Pt,vt-.052,zt);let ut=1/0;for(let Tt=0;Tt<X.count;Tt+=3)ht.setFromAttributeAndIndices(X,Tt,Tt+1,Tt+2),pt.intersectTriangle(ht.a,ht.b,ht.c,!1,et)&&(ut=Math.min(ut,et.distanceTo(pt.origin)));if(!Number.isFinite(ut))continue;pt.at(ut,Y);const[It,qt]=rt(Yt,ot,P(xt,-1.026,-1.011));E(Y.x,Y.y,Y.z,It,vt,qt,.0038,.002);for(let Tt=0;Tt<8;Tt++){const Lt=(Tt+xt())*.096,Wt=H0(xt,2).multiplyScalar(P(xt,.83,1.38));_0(l,Y.x+Lt*(It-Y.x),Y.y+Lt*(vt-Y.y),Y.z+Lt*(qt-Y.z),P(xt,.33,2.18),Tt*2.4,xt()*6,P(xt,.029,.046),Wt)}const Ut=4+Math.floor(4*xt());for(let Tt=0;Tt<Ut;Tt++){const Lt=2.4*Tt,Wt=.025*Math.sqrt(Tt/Ut),[Et,Ht]=rt(Yt,ot+Wt*Math.cos(Lt),-1.036),Rt=vt+Wt*Math.sin(Lt);E(It,vt,qt,Et,Rt,Ht,.0016,.001);const Jt=P(xt,.89,1.38);_0(v,Et,Rt,Ht,P(xt,.69,1.84),P(xt,-.43,1.44),Lt,P(xt,.016,.027),new P0(.46*Jt,.61*Jt,1.04*Jt))}}}{const C=Yt,F=s0(21962287),X=s0(2287591),J=new Ko(1,4),Y=J.getAttribute("position"),et=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.66);for(let vt=0;vt<Y.count;vt++){const Pt=Y.getX(vt),zt=Y.getY(vt),ut=Y.getZ(vt),It=.018*Math.sin(7*Pt+9*ut+5*zt),qt=1-.24*X0.smoothstep(zt,-.36,.91),[Ut,Tt]=rt(C,-1-.035*zt+et(Pt)*(.251+It)*qt,-.43+et(ut)*(.134+It)*qt);Y.setXYZ(vt,Ut,.815+et(zt)*(.462+It)-.044*Pt+.028*ut,Tt)}J.computeVertexNormals(),g.push(J);const Q=J.getAttribute("normal"),K=new tt,ct=new tt,nt=new tt,lt=new tt,xt=new tt,pt=new tt,ht=new Ve,ot=new Sn;for(let vt=0;vt<Y.count;vt+=3){ot.setFromAttributeAndIndices(Y,vt,vt+1,vt+2),nt.fromBufferAttribute(Q,vt);const Pt=-nt.x*C.cx-nt.z*C.cz,zt=.18+.82*X0.smoothstep(Pt,-.45,.68),ut=Math.floor(ot.getArea()*zt*2950*Math.sqrt(G)+F());for(let It=0;It<ut;It++){if(K.lerpVectors(ot.a,ot.b,F()).lerp(ot.c,1-Math.sqrt(F())),K.y<.458)continue;lt.set(0,1,0),Math.abs(nt.y)>.94&&lt.set(1,0,0),lt.cross(nt).normalize().applyAxisAngle(nt,F()*Math.PI);const qt=X0.smoothstep(K.y+P(F,-.108,.108),.68,1.32),Ut=X0.smoothstep(.55*nt.y+.36*Pt+P(X,-.42,.42),-.25,.93),Tt=H0(F,2).multiplyScalar(P(F,.58,1.12)+.72*Ut+.19*qt);Tt.r*=1.08+.34*Ut,Tt.b*=.61,K.y>1.17&&F()<.1&&Tt.setRGB(.37,.13,.036);for(const Lt of[-1,1]){xt.copy(lt).multiplyScalar(Lt).applyAxisAngle(nt,P(X,-.51,.51)).addScaledVector(nt,P(F,.26,1.08)),xt.y+=P(F,-.27,.31)+.54*qt,xt.normalize(),pt.crossVectors(xt,nt).normalize().applyAxisAngle(xt,P(F,-.78,.78)),ht.makeBasis(pt,xt,ct.crossVectors(pt,xt));const Wt=P(F,.03,.051+.007*qt)*(.93+.18*Ut)*X0.smoothstep(K.y,.39,.49);ht.scale(ct.set(Wt*P(X,.68,1.05),Wt,Wt)).setPosition(K),l.add(ht,Tt.clone().multiplyScalar(P(F,.64,1.26)))}}}}fe(-138.08,90.62,-137.92,92.25,1.44,.8);for(const C of ap)fe(...C.from,...C.to,C.height,C.depth);for(const{at:[C,F],radius:X,height:J}of cp){const Y=Math.max(2,Math.round((J-X)/(X*.4)));for(let et=0;et<Y;et++)j(C,X*.8+(J-X*1.65)*et/(Y-1),F,X*(.88+.12*Math.sin(Math.PI*(et+.6)/Y)),230,0,f,.085);q.push({x:C,z:F,r:X*.8})}for(const C of rp)C.pollard?z0(...C.at,C.height,C.crown,!0):y0(...C.at,C.height,C.crown,C.lean);const Lo=s0(2680);for(const C of yp){const F=new Ds(C.path.map(Y=>new tt(...Y)));for(let Y=0;Y<12;Y++){const et=F.getPoint(Y/12),Q=F.getPoint((Y+1)/12);E(et.x,et.y,et.z,Q.x,Q.y,Q.z,.03-Y*.0018,.0282-Y*.0018)}const[X,J]=C.out;for(let Y=0;Y<C.leaves*G;Y++){const et=Math.pow(Lo(),.75),Q=F.getPoint(et),K=Lo()*Math.PI*2,ct=C.spread*Math.sqrt(Lo())*(.65+.35*Math.sin(et*23)),nt=Math.cos(K)*ct,lt=Lo()*Math.min(.42,C.spread*.7),xt=Q.x-J*nt+X*lt,pt=Q.y+Math.sin(K)*ct,ht=Q.z+X*nt+J*lt;pt<.55||(Lo()<C.pink?_0(m,xt,pt,ht,Lo()*6,Lo()*6,Lo()*6,P(Lo,.05,.08),Fo(Lo)):_0(f,xt,pt,ht,Lo()*6,Lo()*6,Lo()*6,P(Lo,.1,.16),H0(Lo)))}}{const C=s0(220654),F=s0(220454),X=(K,ct,nt)=>(E(K.x,K.y,K.z,ct.x,ct.y,ct.z,nt,nt*.5),ct),J=new tt,Y=(K,ct,nt=!1,lt=1)=>{X(K,ct,.004);const xt=F()*Math.PI*2,pt=Math.ceil(5*Math.sqrt(G));for(let ht=0;ht<pt;ht++){J.lerpVectors(K,ct,(ht+.55)/pt);for(let ot=0;ot<3;ot++){const vt=H0(F,2).multiplyScalar(lt*P(F,.86,1.48));vt.r*=1.18,_0(f,J.x,J.y,J.z,P(F,.51,1.83),xt+2.094*ot+1.04*ht,P(F,-.54,.54),P(F,.075,.138),vt)}}if(nt){const ht=new P0(.85,.046,.068);for(let ot=0;ot<4;ot++)J.lerpVectors(K,ct,1-.053*ot),_0(v,J.x,J.y,J.z,P(F,.4,1.6),xt+2.4*ot,.18,P(F,.023,.035),ht.clone().multiplyScalar(P(F,.81,1.25)))}},{inset:et,height:Q=.9}=Q1;for(const K of Q1.edges){const{len:ct,point:nt}=En[K],lt=ct-(K===2?.7:K===8?1.06:.18);for(let xt=K===4?.7:.25;xt<lt;xt+=P(C,.12,.28)){const[pt,ht]=nt(xt,et+P(C,-.16,.16)),ot=new tt(pt,fo+Q-.17,ht),vt=K===6?ct-xt:K===7?xt:2,Pt=.27+.73*X0.smoothstep(vt,.17,.98),zt=(K===2&&xt>.52?.26:.15)*C(),ut=X(ot,ot.clone().add(new tt(.03,(.16+zt)*Pt,.01)),.009);for(let It=0;It<6;It++){const qt=It*2.4+xt,Ut=It%2===0,Tt=Ut?ot.clone().lerp(ut,.26+.1*It):ut,Lt=Tt.clone().add(new tt(.13*Math.cos(qt),(P(C,.04,.19)+(Ut?.06:0))*Pt,.13*Math.sin(qt)));Y(Tt,Lt,!1,Ut?.66:.93)}}}for(const K of to.shrubs){if(K.kind!=="oleander")continue;const[ct,nt]=K.at,lt=K.scale,xt=new tt(ct,fo-.02,nt);for(let pt=0;pt<11;pt++){const ht=pt*2.4,ot=lt*P(C,.06,.36),vt=X(xt,new tt(ct+ot*Math.cos(ht),fo+lt*P(C,.89,1.33),nt+ot*Math.sin(ht)),.017);D(vt.x,vt.y,vt.z,.16*lt,1.15);for(let Pt=0;Pt<12;Pt++){const zt=ht+Pt*2.4,ut=lt*P(C,.09,.27),It=vt.clone().add(new tt(ut*Math.cos(zt),lt*P(C,.05,.3),ut*Math.sin(zt)));Y(vt,It,C()<.14)}}}for(const K of[2,4]){const{point:ct,len:nt}=En[K],lt=s0(220600+K),xt=(pt,ht,ot)=>{const[vt,Pt]=ct(K===2?nt-pt:pt,et+ht);return new tt(vt,fo+ot,Pt)};for(let pt=0;pt<15;pt++){const ht=pt*2.4,ot=.2+.046*pt,vt=X(xt(.62,0,ot-.09),xt(.5,.14*Math.sin(ht),ot+.052),.008);for(let Pt=0;Pt<6;Pt++){const zt=ot+P(lt,.08,.23);Y(vt,xt(P(lt,.43,.55),P(lt,-.21,.21),zt))}}}}{const C=s0(22060409),F=s0(22060410),X=(Et,Ht,Rt,Jt)=>{const[r0,o0]=En[Et].point(Ht,Rt);return new tt(r0,fo+Jt,o0)},J=(Et,Ht,Rt)=>(E(Et.x,Et.y,Et.z,Ht.x,Ht.y,Ht.z,Rt,Rt*.65),Ht),Y=new P0(.75,.031,.038),et=new P0(.51,.57,.96),Q=(Et,Ht,Rt,Jt,r0)=>{J(Et,Ht,.0045);const o0=Math.ceil(5*Math.sqrt(G)),l0=new tt,v0=H0(F,F()<.55?2:1).multiplyScalar(P(F,.79,1.46));v0.r*=1.31,v0.g*=.77;for(let M0=0;M0<o0;M0++){l0.lerpVectors(Et,Ht,(M0+.7)/o0);for(const k0 of[-1,1])_0(l,l0.x,l0.y,l0.z,Jt+P(F,-.46,.46),Rt+k0*P(F,.31,1.22),P(F,-.55,.55),P(F,.068,.099),v0.clone().multiplyScalar(P(F,.83,1.32)));r0&&M0>=o0-3&&_0(v,l0.x,l0.y,l0.z,P(F,.64,1.66),Rt+P(F,-1.3,1.3),M0*1.4,P(F,.025,.046),r0)}};for(const[Et,Ht,Rt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:Jt,dz:r0}=En[Et],o0=Math.atan2(-r0,Jt),l0=X(Et,Ht,.43,P(C,.27,.51)),v0=J(l0,X(Et,Ht,.075,P(C,.213,.285)),.011),M0=P(C,-.074,.074),k0=J(v0,X(Et,Ht+M0,-.104,.182),.008);for(const V0 of[-1,0,1]){const U0=Ht+M0+V0*P(C,.062,.126),ne=.06+Rt+(V0===0?0:P(C,.015,.074));Q(k0,X(Et,U0,-.15,ne),o0+V0*.75,P(C,1.43,2.46)+(.075-Rt)*4)}}const K=to.shrubs.find(Et=>Et.id==="np-terrace-oleander-1"),[ct,nt]=K.at,lt=s0(22061125),xt=new tt(ct,fo-.02,nt);for(let Et=0;Et<11;Et++){const Ht=Et*2.4,Rt=P(lt,.1,.355),Jt=P(lt,1.31,1.87),r0=(M0,k0)=>new tt(ct+M0*Math.cos(Ht),fo+k0,nt+M0*Math.sin(Ht)),o0=J(xt,r0(Rt*.45,.79),.023),l0=J(o0,r0(Rt,Jt-.3),.015),v0=J(l0,r0(Rt*.91,Jt),.009);for(let M0=0;M0<12;M0++){const k0=l0.clone().lerp(v0,M0/11),V0=Ht+M0*2.4,U0=P(lt,.1,.207),ne=k0.clone().add(new tt(U0*Math.cos(V0),P(lt,.033,.208),U0*Math.sin(V0)));Q(k0,ne,Math.PI/2-V0,P(lt,.46,1.53),M0>5&&lt()<.26?Y:void 0)}}const pt=En[16],ht=Math.atan2(pt.dz,-pt.dx),ot=(Et,Ht,Rt=.32)=>X(16,pt.len+Et,Rt,Ht);let vt=ot(.37,-.02);const Pt=s0(22060438);for(let Et=1;Et<=11;Et++){const Ht=1.91*(Et+P(Pt,-.23,.16))/11,Rt=vt;vt=J(Rt,ot(.37+.063*Math.sin(Et*1.6),Ht),.026-.0014*Et);for(let Jt=0;Jt<5;Jt++){const r0=(Et*5+Jt)*2.4,o0=P(Pt,.68,1),l0=Rt.clone().lerp(vt,P(Pt,.08,.97)),v0=.37+.215*o0*Math.cos(r0),M0=.39+.133*o0*Math.sin(r0),k0=Math.min(1.95,l0.y-fo+P(Pt,.06,.26)),V0=ot(v0,k0,M0);Q(l0,V0,ht+r0,.81);for(const U0 of[-1,1]){const ne=ot(v0+U0*P(Pt,.036,.084),Math.min(2.04,k0+P(Pt,-.075,.174)),M0+P(Pt,-.035,.047));Q(V0,ne,ht+r0+U0*.83,P(Pt,.48,1.88),Et>3&&Pt()<.44?et:void 0)}}}for(let Et=1;Et<=9;Et++){const Ht=.37-.16*Et;vt=J(vt,ot(Ht,2.025+.024*Math.sin(Et)),.011);for(let Rt=0;Rt<5;Rt++){const Jt=ot(Ht+P(C,-.11,.08),P(C,1.78,2.04),P(C,.285,.47));Q(vt,Jt,ht+P(C,-1.51,1.51),2.16,C()<.24?et:void 0)}}const zt=s0(22060960),ut=s0(22060961),It=ot(.54,-.025,.59),qt=new P0(.93,.92,.92);for(const[Et,Ht,Rt,Jt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const r0=J(It,ot(Et,Ht,Rt),.012+.018*Jt);D(r0.x,r0.y,r0.z,Jt*.72,1.23);const o0=P(zt,-.087,.085);for(let l0=0;l0<17;l0++){const v0=l0*2.4+Ht*7,M0=P(zt,-.6,1),k0=Jt*Math.sqrt(1-M0*M0)*P(zt,1.04,1.38),V0=ot(Et+k0*Math.cos(v0)+o0*M0,Ht+Jt*M0*1.38,Rt+k0*Math.sin(v0)),U0=Ht>.36&&zt()<(Ht>1?.64:.29);if(Q(r0,V0,ht+v0,P(zt,.48,1.54),U0?zt()<.35?qt:et:void 0),U0&&M0>-.35){const ne=V0.clone().sub(r0).normalize(),te=ut()<.42?4:2;for(let ee=0;ee<te;ee++){const ce=v0+ee*2.4,he=V0.clone().addScaledVector(ne,P(ut,.024,.041));he.x+=.021*Math.cos(ce),he.z+=.021*Math.sin(ce),he.y+=P(ut,-.012,.012),J(V0,he,.0018),_0(v,he.x,he.y,he.z,P(ut,.62,1.63),ce,P(ut,-.55,.55),P(ut,.028,.042),ut()<.49?qt:et)}}}}const Ut=s0(22040670);for(const{joint:Et,side:Ht,node:Rt}of w0){const Jt=Et.y>3.81,r0=Et.y<2.87,o0=Ht<0?.024:-.114,l0=J(Et,Rt(o0,Et.y+.063,.28),.013);if(Jt||r0){const v0=J(l0,Rt(.16,Et.y+.034,.47),.009),M0=Jt?.134:.107;D(v0.x,v0.y,v0.z,M0,.92);for(let k0=0;k0<19;k0++){const V0=k0*2.4,U0=Rt(.21+.162*Math.cos(V0),Et.y+P(Ut,-.034,.144),.52+.172*Math.sin(V0));Q(v0,U0,V0,P(Ut,.5,1.79))}}for(let v0=0;v0<12;v0++){const M0=P(Ut,-.052,.207),k0=Jt||r0?P(Ut,.064,.42):o0+P(Ut,-.032,.022),V0=Rt(k0,Et.y+M0,P(Ut,.35,.62));J(l0,V0,.005);const U0=Math.ceil(8*Math.sqrt(G)),ne=(Jt||Et.y>3.46||r0)&&Ut()<(Jt?.72:.28),te=v0*2.4;for(let ee=0;ee<U0;ee++){const ce=l0.clone().lerp(V0,(ee+.72)/U0);_0(l,ce.x,ce.y,ce.z,P(F,.48,1.91),te+2.4*ee,P(F,-.63,.63),P(F,.058,.088),H0(F,1)),ee%2===0&&_0(l,ce.x,ce.y,ce.z,P(F,.9,2.19),te+2.4*ee+Math.PI,P(F,-.55,.55),P(F,.059,.087),H0(F,2)),ne&&ee>=U0-3&&_0(m,ce.x,ce.y,ce.z,F()*6,te+2.4*ee,F()*6,P(F,.04,.059),Fo(F))}}}const Tt=s0(22060755),Lt=X(0,.47,.48,-.025),Wt=J(Lt,X(0,.38,.44,.31),.024);for(const[Et,Ht,Rt,Jt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const r0=J(Wt,X(0,Math.max(.09,Et*.82),.22,Math.max(.3,Rt*.83)),.014),o0=J(r0,X(0,Et,Ht,.27+Math.max(0,Rt*.66)),.009),l0=J(o0,X(0,Et,Ht,Rt),.007);for(let v0=0;v0<12;v0++){const M0=v0<4?r0.clone().lerp(o0,(v0+1)/4):o0.clone().lerp(l0,(v0-3)/8),k0=v0*2.4+Et*3,V0=P(Tt,.086,.164),U0=M0.clone().add(new tt(V0*Math.cos(k0),P(Tt,-.095,.17),V0*Math.sin(k0)));if(U0.y<fo+.17&&(Ht<0?U0.x=Math.max(U0.x,X(0,Et,-.085,0).x):U0.z=Math.max(U0.z,X(0,-.09,Ht,0).z)),Q(M0,U0,k0,P(Tt,.46,2.43)),Tt()<Jt){const ne=Fo(Tt);for(let te=0;te<5;te++){const ee=M0.clone().lerp(U0,.6+.1*te);_0(m,ee.x,ee.y,ee.z,Tt()*6,te*2.4,Tt()*6,P(Tt,.038,.064),ne)}}}}}const N1=new Mr(1,1,2,6),cc=N1.getAttribute("position");for(let C=0;C<cc.count;C++){const F=Math.floor(C/3)/6,X=cc.getX(C)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);cc.setXYZ(C,X,F,-.19*F*F+.018*Math.abs(X))}N1.computeVertexNormals();const Hi=new mo(N1,t.fronds);{const C=lh.find(ct=>ct.id==="o13"),F=Z0([C.x,C.z],[u0.ax,u0.az]),X=s0(31692205),J=s0(3170);q.push({x:C.x,z:C.z,r:.3});const Y=(ct,nt)=>{const lt=ct instanceof tt,xt=!lt&&nt<.6,pt=lt?34:xt?44:198,ht=lt?.12*nt:.39*nt/ct.getLength(),ot=X()*2*Math.PI;for(let vt=0;vt<pt;vt++){const Pt=vt/pt,zt=(lt?1.83:xt?1.18:2.85)*Pt+P(X,-.07,.1),ut=nt*P(X,.82,1.1)*(.79+.21*Math.sin(Pt*Math.PI)),It=new Ve().makeRotationFromEuler(new yr(-zt,ot+2.4*vt+X()*.15,P(X,-.19,.19),"YXZ")),qt=!lt&&!xt&&zt<1.96?1+.24*Math.sin(Math.PI*zt/1.96)**2:1;It.scale(new tt(ut*(lt?.34:.091),ut*qt,ut*qt));const Ut=lt?ct.clone().setY(ct.y-Pt*ht):ct.getPointAt(1-Pt*ht);It.setPosition(Ut);const Tt=lt?new P0(.17,.3,.243):new P0(.111,.195,.047);if(Tt.multiplyScalar(P(X,.72,1.23)*(1.08-.55*Pt)),!lt&&!xt){const Lt=1-X0.smoothstep(Pt,.14,.69);Tt.multiplyScalar(1+.6*Lt),Tt.r*=1+.19*Lt}Hi.add(It,Tt)}},et=(ct,nt)=>{const lt=at(ct.map(([xt,pt,ht,ot])=>{const[vt,Pt]=S0(I0,...rt(F,xt,pt));return[vt,Pt,ht,ot]}),M);Y(lt,nt)};et([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.72,2.68,.12],[.19,-1.51,3.38,.096],[.22,-1.68,3.96,.084]],1.17),et([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),et([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),et([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),et([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),et([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[ct,nt,lt,xt]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[pt,ht]=rt(F,ct,nt);E(pt,0,ht,pt,lt,ht,.086,.06),Y(new tt(pt,lt,ht),xt)}const[Q,K]=ui;for(const[ct,nt,lt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[xt,pt]=rt(F,ct,nt),ht=lt*.82;D(xt,ht,pt,lt,.95),x.push(new es(1,12,6).scale(lt,.048,lt).translate(xt,0,pt));for(let ot=0;ot<4300*lt*lt*(.6+.4*G);ot++){const vt=P(J,-.82,1),Pt=J()*2*Math.PI,zt=lt*Math.sqrt(1-vt*vt),ut=xt+zt*Math.sin(Pt),It=pt+zt*Math.cos(Pt),qt=ht+.94*lt*vt;if(Math.hypot(ut-C.x-Q,It-C.z-K)<.36)continue;const Ut=Math.acos(vt);if(_0(l,ut,qt,It,Ut+P(J,-.64,.64),Pt,J()*6,P(J,.053,.098),H0(J,1)),vt<-.22||J()>.116)continue;const Tt=new tt(ut,qt,It);Tt.y+=.046,Tt.x+=.045*Math.sin(Pt),Tt.z+=.045*Math.cos(Pt),E(xt+.87*(ut-xt),ht+.87*(qt-ht),pt+.87*(It-pt),Tt.x,Tt.y,Tt.z,.0028,.0016);for(let Lt=0;Lt<7;Lt++){const Wt=Lt?.017:0,Et=new P0(.9,P(J,.19,.45),P(J,.61,.85));_0(v,Tt.x+Wt*Math.cos(Lt),Tt.y+(Lt?0:.007),Tt.z+Wt*Math.sin(Lt),Ut*.61,Pt,J()*.47,.014,Et)}}}}Op({deckRow:[le.x0+.6,g2,le.z1-.55],leaf:f,hedge:l,bract:m,flower:v,cores:g,density:G,place:_0,trunk:E});const Yi=new mo(N1,t.fronds);{const C=s0(22040816),F=(Y,et,Q,K,ct)=>{const nt=En[10],lt=at([0,.43,1].map(xt=>{const[pt,ht]=nt.point(Y+ct*xt*xt,et+.065*xt),[ot,vt]=S0(I0,pt,ht);return[ot,vt,fo-.04+(Q+.04)*xt,.049-.022*xt]}),M);for(let xt=0;xt<102;xt++){const pt=xt/102,ht=K*P(C,.74,1.05)*(.77+.23*Math.sin(pt*Math.PI)),ot=new Ve().makeRotationFromEuler(new yr(-pt*2.68+P(C,-.13,.09),2.4*xt+C()*.19,P(C,-.18,.18),"YXZ"));ot.scale(new tt(ht*.082,ht,ht)),ot.setPosition(lt.getPointAt(1-.18*pt/Q));const vt=new P0(.27,.32,.085).multiplyScalar(P(C,.71,1.26)*(1-.48*pt));Yi.add(ot,vt)}};F(3.48,1.66,1.86,.46,.08),F(3.48,1.96,1.27,.51,-.05),F(-.11,1.81,2.2,.51,-.1);const X=s0(22060625),J=s0(22040813);for(const Y of[-1,1]){const et=w0.filter(ot=>ot.side===Y).pop();if(!et)continue;const{joint:Q,node:K}=et,ct=Y<0,nt=(ot,vt,Pt)=>(E(ot.x,ot.y,ot.z,vt.x,vt.y,vt.z,Pt,Pt*.66),vt),lt=nt(Q,K(-.08,4.03,.54),.021),xt=new tt,pt=(ot,vt,Pt)=>{let zt=ot;for(const[ut,It,qt]of vt){const Ut=nt(zt,K(ut,It,qt),Pt);Pt*=.76;const Tt=8+Math.floor(X()*5);for(let Lt=0;Lt<Tt;Lt++){const Wt=zt.clone().lerp(Ut,(Lt+X())/Tt),Et=(Lt%2?1:-1)*P(X,.11,.26),Ht=X()<.35,Rt=It+P(X,-.17,.17),Jt=P(X,.61,.96),r0=nt(Wt,K(ut+Et*.42,Math.max(3.92,Rt),Jt),.005),o0=nt(r0,K(X0.clamp(ut+Et,ct?-1.1:-.74,.65),Math.max(3.85,Rt+(Ht?-.2:.13)),Jt+P(X,-.13,.14)),.003),l0=X()<(ct?.73:.49),v0=Math.ceil(9*Math.sqrt(G));for(let M0=0;M0<v0;M0++){const k0=(M0+.83)/v0;k0<.5?xt.lerpVectors(Wt,r0,k0*2):xt.lerpVectors(r0,o0,k0*2-1);const V0=2.4*M0+Lt;for(const U0 of[V0,V0+Math.PI])_0(f,xt.x,xt.y,xt.z,P(J,.72,2.36),U0,P(J,-.61,.61),P(J,.082,.138),H0(J,M0<v0/2?1:0));l0&&M0>=v0-3&&_0(m,xt.x,xt.y,xt.z,J()*6,V0,J()*6,P(J,.054,.083),Fo(J))}}zt=Ut}return zt},ht=pt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(ct){const ot=pt(ht,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);pt(ot,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),pt(ot,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),pt(ht,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),pt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else pt(ht,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),pt(ht,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),pt(ht,[[-.08,4.54,.77],[.03,4.79,.68]],.009),pt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const Xi=[0,2,3,0,3,4,0,4,5,0,5,6],Zi=C=>{const F=[];for(let X=0;X<8*C;X+=8)F.push(X,X+1,X+3,X,X+3,X+5,X,X+5,X+7);return F};n.add(q0.build("pool-strelitzia"));const kh=x.reduce((C,F)=>C+F.getAttribute("position").count,0),ic=x.reduce((C,F)=>C+(F.index??F.getAttribute("position")).count,0);{const C=s0(22042206);for(const[F,X]of re){const J=F===-178.87?1:-1,Y=new es(1,12,3,0,Math.PI*2,0,Math.PI/2),et=Y.getAttribute("position");for(let Q=0;Q<et.count;Q++){const K=et.getX(Q),ct=et.getZ(Q),nt=et.getY(Q),lt=.1*Math.sin(9*K+5*ct+F)+.06*Math.cos(11*ct-4*K),xt=(K*J>0?.335:.224)*K*(1+lt),pt=(ct<0?.157:.216)*ct*(1-lt),ht=.023*nt*nt-.005+.035*lt*(1-nt);et.setXYZ(Q,.919*xt+.395*pt,ht,-.395*xt+.919*pt)}Y.computeVertexNormals(),Y.translate(F,0,X),x.push(Y),E(F,-.012,X,F+.018,.24,X+.013,.119,.058);for(let Q=0;Q<18;Q++){const K=2.4*Q+P(C,-.18,.18),ct=Q/17,nt=.045+.061*ct,lt=new P0(.16,.21,.071).lerp(new P0(.58,.36,.18),ct);ks.set(F+nt*Math.sin(K),.005,X+nt*Math.cos(K));const xt=.06+ct*ct*(.93+.37*Math.sin(3*K));Dn.set(xt,K,P(C,-.42,.42),"YXZ"),wn.set(P(C,.32,.6),(.49-.35*ct)*P(C,.79,1.18),.24),J<0&&wn.multiplyScalar(1+.39*Math.min(0,Math.cos(K))),d.add(Zn.compose(ks,Ms.setFromEuler(Dn),wn),lt.multiplyScalar(P(C,.62,1.23)))}}}for(;Ce.length<h.mats.length;)Ce.push(++Ae);h.geo.setAttribute("aSeed",new hl(Uint16Array.from(Ce),1));const zh=[...f.leafBatches("leaves",T?20:0,Xi),...l.leafBatches("hedge-leaves",T?16:0,Xi),p.build("big-leaves"),...m.leafBatches("bougainvillea",T?20:0,Zi(3)),...v.leafBatches("flowers",T?24:0,Zi(5)),i.build("fan-palms"),c.build("feather-palms"),u.build("feathery-trees"),d.build("blades"),h.build("lawn-tufts"),b.build("fallen-petals"),y.build("dry-leaves"),z.build("herbs"),st.build("elena-straps"),Hi.build("north-garden-yucca"),Yi.build("north-terrace-yuccas")];if(w.vertexCount){const C=new K0(w.build(),t.ironBlack);C.castShadow=!0,C.receiveShadow=!0,n.add(C)}for(const C of zh)C&&n.add(C);const Vs=(C,F,X)=>{if(!C.length)return;const J=as(C),Y=new K0(J,F);return Y.castShadow=!0,Y.receiveShadow=!0,Y.name=X,n.add(Y),Y};Vs(M,t.bark,"trunks"),k.length&&Vs(k,Dr(new P0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),fa.push(...Mt),Vs(fa,Dr(new P0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Vs(I,t.palmBark,"palm-trunks"),Vs(A,t.foliageCore,"hedge-cores"),Vs(g,t.foliageCore,"foliage-cores");const lc=Vs(x,t.soilMound,"soil-mounds");return lc&&ic&&ic<lc.geometry.index.count&&eu(lc,kh,ic),{group:n,obstacles:q,emitters:_}}function as(t){const o=[],e=[],s=[],r=[];for(const a of t){const f=(a.index,a),l=o.length/3,p=f.getAttribute("position"),m=f.getAttribute("normal"),v=f.getAttribute("uv");for(let i=0;i<p.count;i++)o.push(p.getX(i),p.getY(i),p.getZ(i)),m?e.push(m.getX(i),m.getY(i),m.getZ(i)):e.push(0,1,0),v?s.push(v.getX(i),v.getY(i)):s.push(0,0);if(f.index)for(let i=0;i<f.index.count;i++)r.push(f.index.getX(i)+l);else for(let i=0;i<p.count;i++)r.push(l+i);a.dispose()}const n=new bo;return n.setAttribute("position",new Ie(o,3)),n.setAttribute("normal",new Ie(e,3)),n.setAttribute("uv",new Ie(s,2)),n.setIndex(o.length/3>65535?new il(r,1):new ll(r,1)),n.computeBoundingSphere(),n}let Ye=[],Ia=[];function pn(t,o,e,s,r=28){const n=new Or(t.map(([a,f])=>new qe(a,f)),r);return n.translate(o,e,s),n}function mi(t,o,e=0){for(const s of on)if(ls(s,t,o).d<=s.hw+e)return!0;for(const s of jo)if(Vo(s,t,o,e))return!0;return t>le.x0-e&&t<le.x1+e&&o>le.z0-e&&o<le.z1+e}function ru(){const t=[];for(const e of on)for(const s of cd(e,e.front))t.push([Do(s)]);t.push([Do(_e(I0,-2.6,Qo+.01,-Y0-.3,Y0+.3))]);for(const{side:e,bays:s}of Ha)for(const r of s)t.push([Do(_e(I0,r-la/2-.04,r+la/2+.04,e*(Y0+.25),e*(Y0+T1+.12)))]);t.push([Do(_e(I0,Be.a0,Be.a1,-Be.hw,Be.hw))]),t.push([Do(_e(I0,ho.a0-.01,ho.a1+.3,-1.7-.32,ho.hw+.32))]),t.push([Do(_e(Je,-1,Oo+1.05,-Pe-.3,Pe+.3))]),t.push([Do([[le.x0,le.z0],[le.x1,le.z0],[le.x1,le.z1],[le.x0,le.z1]])]);for(const e of Fr)t.push([Do(e)]);t.push([Do(Ci)]),t.push([Do(_e(C1,-.4,4.55,-.6,.6))]),t.push([Do(_e(Ne,-1.2,Uo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Do(o)]),t}function Do(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],s=o[o.length-1];return(e[0]!==s[0]||e[1]!==s[1])&&o.push([e[0],e[1]]),o}function H2(t,o,e){for(const s of t){if(!Te(o,e,s[0]))continue;let r=!1;for(let n=1;n<s.length;n++)Te(o,e,s[n])&&(r=!0);if(!r)return!0}return!1}function yo(t){return(o,e,s,r,n,a,f)=>{const l=(e+s)/2,p=(r+n)/2,m=t.p[0]+t.d[0]*l+t.n[0]*p,v=t.p[1]+t.d[1]*l+t.n[1]*p;o.obox(m,v,t.d[0],t.d[1],Math.abs(s-e),Math.abs(n-r),a,f)}}function cu(t){const o=to.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,s]=o.at,r=o.turn*Math.PI/180,n=Math.cos(r),a=Math.sin(r),f=o.height+.963-.82;t.painted.obox(e,s,n,-a,1.98,.96,6.19,f+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(i,c)=>new tt(e+n*i+a*c,f+.3,s-a*i+n*c),m=18;for(const i of[-.48,.48]){const c=p(i,0),d=pn(l,c.x,f,c.z,m),{position:u,normal:h,uv:g}=d.attributes,x=t.painted.vertexCount;for(let y=0;y<u.count;y++)t.painted.vertex([u.getX(y),u.getY(y),u.getZ(y)],[h.getX(y),h.getY(y),h.getZ(y)],g.getX(y),g.getY(y));const b=d.index;for(let y=0;y<b.count;y+=3)t.painted.tri(x+b.getX(y),x+b.getX(y+1),x+b.getX(y+2));d.dispose();for(const[y,z,S]of[[.41,.14,!1],[.15,1.29,!0]]){const w=Array.from({length:m},(M,k)=>{const I=2*Math.PI*k/m;return[c.x+y*Math.sin(I),c.z+y*Math.cos(I)]});t.painted.horizontal(w,f+z,S)}}const v=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const i of v.slice(1,3))Ye.push(new es(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<v.length;i++)Ye.push(new js(new dl(v[i-1],v[i]),1,.022,8,!1))}function iu(t,o,e,s,r,n){const a=(c,d)=>[o.p[0]+o.d[0]*c+o.n[0]*d,o.p[1]+o.d[1]*c+o.n[1]*d],f=a(e,.02),l=a(s,.02),p=a(s,n),m=a(e,n),v=r-n*.38;t.awning.quad([f[0],r,f[1]],[m[0],v,m[1]],[p[0],v,p[1]],[l[0],r,l[1]]),t.awning.quad([m[0],v,m[1]],[m[0],v-.2,m[1]],[p[0],v-.2,p[1]],[p[0],v,p[1]]);const i=yo(o);for(const c of[e+.05,s-.05])i(t.ironB,c-.01,c+.01,0,n,v-.02,v)}function lu(t,o,e,s,r){const n=yo(o),a=r/2;tn(t,n,e,.85,s+.1,s+2.15),n(t.timberDark,e-a,e+a,0,.95,s-.12,s);for(const d of[e-a+.1,e,e+a-.1])n(t.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);n(t.timber,e-a,e+a,.88,.95,s+.95,s+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)n(t.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){n(t.timber,e+d*a-.035,e+d*a+.035,0,.95,s+.95,s+1);for(let u=.08;u<.9;u+=.12)n(t.ironB,e+d*a-.009,e+d*a+.009,u-.009,u+.009,s,s+.95)}if(rc(o))return;const f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],l=s+2.55,p=f(e-a-.15,0),m=f(e+a+.15,0),v=f(e+a+.15,1.15),i=f(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[v[0],l-.42,v[1]],[m[0],l,m[1]],[p[0],l,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],l-.05,p[1]],[m[0],l-.05,m[1]],[v[0],l-.46,v[1]],[i[0],l-.46,i[1]]),n(t.terra,e-a-.15,e+a+.15,1.08,1.15,l-.5,l-.42);for(const d of[-1,1])n(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,l-.5,l-.42),n(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,l-1.1,l-.42)}function hu(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new D1(t);return e.colorSpace=Gi,e.anisotropy=4,E0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Oc(t,o,e,s,r=t.pane){const n=s-.51,[a,f]=rt(o,e,0);for(const l of[-.077,.077])for(const p of[-.077,.077])J0(t.ironB,o,e+l-.006,e+l+.006,p-.006,p+.006,n,n+.245);if(o===I0){Ye.push(pn([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,n+.202,f));for(const[v,i]of[[.252,.132],[.28,.084],[.345,.019]])Ye.push(new Ss(i,.004,6,24).rotateX(Math.PI/2).translate(a,n+v,f));const l=_e(o,e-.074,e+.074,-.074,.074);for(let v=0;v<l.length;v++){const[i,c]=l[v],[d,u]=l[(v+1)%l.length];r.quad([i,n,c],[d,n,u],[d,n+.244,u],[i,n+.244,c])}t.ironB.horizontal(_e(o,e-.083,e+.083,-.083,.083),n+.244,!1);let p=_e(o,e-.09,e+.09,-.09,.09),m=n-.012;for(const[v,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=_e(o,e-v,e+v,-v,v);for(let d=0;d<4;++d){const u=(d+1)%4;t.ironB.quad([p[d][0],m,p[d][1]],[p[u][0],m,p[u][1]],[c[u][0],n-i,c[u][1]],[c[d][0],n-i,c[d][1]])}p=c,m=n-i}t.ironB.horizontal(p,m,!1)}else J0(t.pane,o,e-.074,e+.074,-.074,.074,n,n+.245);J0(t.ironB,o,e-.09,e+.09,-.09,.09,n-.012,n+.01),Ye.push(pn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,f)),o===I0?Ye.push(pn([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,n-.07,f)):Ye.push(pn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,f))}function Y2(t,o,e,s,r,n,a,f){const l=[o.d[0]*Math.cos(a)*f+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*f+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,v=p+l[0]*(s/2),i=m+l[1]*(s/2),c=[l[0]*f,l[1]*f];t.timber.obox(v,i,c[0],c[1],s,.035,r,r+.06),t.timber.obox(v,i,c[0],c[1],s,.035,n-.06,n);for(const d of[-1,1])t.timber.obox(v+l[0]*d*(s/2-.025),i+l[1]*d*(s/2-.025),c[0],c[1],.05,.035,r,n);for(let d=r+.08;d<n-.08;d+=.055)t.timber.obox(v,i,c[0],c[1],s-.08,.026,d,d+.035)}function po(t,o,e,s,r,n,a,f=t.timber){o(f,e,e+.05,a,a+.035,r,n),o(f,s-.05,s,a,a+.035,r,n),o(f,e,s,a,a+.035,r,r+.06),o(f,e,s,a,a+.035,n-.06,n);for(let p=r+.08;p<n-.08;p+=.055)o(f,e+.04,s-.04,a+.005,a+.035-.004,p,p+.035)}function Vr(t,o,e,s,r,n,a,f=!1){const l=s/2+.06,p=.016,m=f?-.005:.01;for(let v=e-l+.05;v<=e+l-.04;v+=.105)o(t.ironG,v-p/2,v+p/2,a-p,a,r-.02,n+.02);for(const v of[r+.05,(r+n)/2,n-.05])o(t.ironG,e-l,e+l,a-p*1.4,a+.004,v-.012,v+.012),o(t.ironG,e-l-.01,e-l+.01,m,a,v-.01,v+.01),o(t.ironG,e+l-.01,e+l+.01,m,a,v-.01,v+.01);if(f)for(const v of[e-l,e+l])o(t.ironG,v-.008,v+.008,a-p,a,r-.02,n+.02);else for(let v=r+.2;v<n-.1;v+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,a,v-.008,v+.008),o(t.ironG,e+l-.008,e+l+.008,.02,a,v-.008,v+.008);o(t.painted,e-l-.08,e+l+.08,0,a+.07,n+.03,n+.1),o(t.painted,e-l-.04,e+l+.04,0,a+.04,n+.1,n+.15),o(t.terra,e-l-.05,e+l+.05,0,a+.05,r-.1,r-.03)}function tn(t,o,e,s,r,n){const a=s/2,f=.17;o(t.glass,e-a,e+a,-.02,.006,r,n),o(t.painted,e-a-.12,e-a,0,f,r-.02,n+.12),o(t.painted,e+a,e+a+.12,0,f,r-.02,n+.12),o(t.painted,e-a-.12,e+a+.12,0,f,n,n+.12),o(t.painted,e-a-.17,e+a+.17,0,f-.03,n+.12,n+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,n),o(t.timberDark,e-a,e+a,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,f+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,f-.02,r-.11,r-.06)}function du(t,o,e,s,r){const n=s/2,a=2.12,f=r()<.7?t.timber:t.timberDark;o(f,e-n,e+n,-.04,0,0,a);const l=s>1.15?2:1,p=s/l;for(let m=0;m<l;m++){const v=e-n+m*p;for(let i=0;i<3;i++){const c=.18+i*.64;o(f,v+.09,v+p-.09,0,.022,c,c+.52)}o(t.ironB,v+p*(m===0?.85:.15)-.015,v+p*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-n-.09,e-n,-.04,.1,0,a+.09),o(t.timberDark,e+n,e+n+.09,-.04,.1,0,a+.09),o(t.timberDark,e-n-.09,e+n+.09,-.04,.1,a,a+.09),o(t.painted,e-n-.24,e-n-.09,0,.2,0,a+.24),o(t.painted,e+n+.09,e+n+.24,0,.2,0,a+.24),o(t.painted,e-n-.24,e+n+.24,0,.2,a+.09,a+.24),o(t.terra,e-n-.05,e+n+.05,0,.34,0,.11),o(t.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),o(t.coir,e-n+.08,e+n-.08,.36,.86,0,.018),o(t.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),o(t.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),o(t.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),o(t.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function hh(t,o,e,s){o(t.painted,e-.13,e+.13,0,.03,s-.08,s+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,s+r*.028-.006,s+r*.028+.006)}function vi(t,o,e,s){o(t.painted,e-.045,e+.045,.04,.13,.12,s-.15);for(let r=.6;r<s-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,s-.22,s-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function dh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function fu(t,o,e){const s=yo(o),r=(c,d,u=0)=>[o.p[0]+c*o.d[0]+u*o.n[0],d,o.p[1]+c*o.d[1]+u*o.n[1]],n=e?3.01:3.45,a=e?5.035:4.62,f=.1,l=-.17,p=e?.84:.76,m=e?.11:.98,v=m+p+(e?.3:.18),i=(c,d,u,h=u,g=o.H)=>{t.stucco.quadUV(r(d,h),r(c,u),r(c,g),r(d,g),[o.len-d,h],[o.len-c,u],[o.len-c,g],[o.len-d,g])};i(0,o.len,-.02,-.02,n),i(0,m,n),i(m+p,v,n),i(v+p,o.len,n);for(const c of[m,v]){const d=c+p;t.stucco.quad(r(c,n,l),r(c,n),r(c,a),r(c,a,l)),t.stucco.quad(r(d,n),r(d,n,l),r(d,a,l),r(d,a)),s(t.painted,c,d,l,.018,n-.036,n),t.painted.quad(r(c,n-.036),r(c,n-.036,.018),r(d,n-.036,.018),r(d,n-.036));const u=b=>a+4*f*b*(1-b);for(let b=0;b<12;b++){const y=c+p*b/12,z=c+p*(b+1)/12,S=u(b/12),w=u((b+1)/12);i(y,z,S,w),t.stucco.quad(r(y,S,l),r(y,S),r(z,w),r(z,w,l)),t.timberDark.quad(r(z,a-.04,l),r(y,a-.04,l),r(y,S,l),r(z,w,l))}t.glass.quad(r(d,n,l),r(c,n,l),r(c,a-.04,l),r(d,a-.04,l)),s(t.timberDark,c,d,l,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,l),r(c,a-.055,-.08),r(d,a-.055,-.08),r(d,a-.055,l));for(const b of[c,d-.032])s(t.timberDark,b,b+.032,l,-.08,n,a-.055);const h=e?.385:.345,g=n+.014,x=a-.059;for(const b of[!1,!0]){const y=!e&&b&&c===m?80*Math.PI/180:0,z=Math.cos(y),S=Math.sin(y),w=b?d-.033-h*z:c+.033,M=-.073+h*S,k=(D,j,W)=>r(w+D*z+W*S,j,M-D*S+W*z),[I,,A]=k(0,0,0),q=yo({p:[I,A],d:[o.d[0]*z-o.n[0]*S,o.d[1]*z-o.n[1]*S],n:[o.n[0]*z+o.d[0]*S,o.n[1]*z+o.d[1]*S]}),_=b?d-.033:c+.033;for(const D of[g+.12,x-.17])s(t.ironB,_-.011,_+.011,-.092,-.052,D,D+.05);const G=.036,T=(D,j,W,L)=>{q(t.timber,D,j,-.019,.019,W,L),t.timber.quad(k(D,W,-.019),k(D,W,.019),k(j,W,.019),k(j,W,-.019))};T(0,G,g,x),T(h-G,h,g,x);const E=(g+x)/2,R=e?21:11;for(const[D,j]of[[g,g+.05],[E-.03,E+.03],[x-.05,x]])T(G,h-G,D,j);for(const D of[g+.05,E+.03])for(let j=0;j<R;j++){const W=D+.003+j*(e?.0425:.041),L=G,N=h-G;t.timber.quad(k(N,W,.015),k(L,W,.015),k(L,W+.032,-.014),k(N,W+.032,-.014)),t.timberDark.quad(k(L,W,.015),k(N,W,.015),k(N,W+.026,-.014),k(L,W+.026,-.014)),t.timberDark.quad(k(L,W+.026,-.014),k(N,W+.026,-.014),k(N,W+.032,-.014),k(L,W+.032,-.014))}}}}function pu(t,o){const e=yo(o),s=(x,b,y)=>[o.p[0]+x*o.d[0]+y*o.n[0],b,o.p[1]+x*o.d[1]+y*o.n[1]],r=(x,b,y,z,S,w,M)=>{e(x,b,y,z,S,w,M),x.quad(s(b,w,z),s(b,w,S),s(y,w,S),s(y,w,z))},n=2.96,a=5.16,f=o.len-.095,l=x=>o.len-.126*x,p=(x,b,y)=>{const z=G=>[s(0,G,0),s(o.len,G,0),s(l(.945),G,.945),s(0,G,.945)],[S,w,M,k]=z(b),[I,A,q,_]=z(y);x.quad(S,k,M,w),x.quad(I,A,q,_),x.quad(M,k,_,q),x.quad(k,S,I,_),x.quad(w,M,q,A)};p(t.painted,n-.17,n-.025),p(t.terra,n-.025,n),r(t.timberDark,0,f,.77,.895,a,a+.105),r(t.painted,0,f,.79,.946,a+.105,a+.21),r(t.painted,0,f,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,f-.19];for(const x of m){r(t.timber,x-.05,x+.05,.78,.88,n,a-.068);for(const[b,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,x-y,x+y,.763,.895,a+b,a+Math.min(0,b+.025))}const v=(x,b)=>{r(t.timber,x,b,.803,.863,n+.845,n+.89),r(t.timber,x,b,.807,.859,n+.055,n+.09);const y=Math.ceil((b-x)/.115);for(let z=1;z<y;z++){const S=x+(b-x)*z/y;e(t.timberDark,S-.012,S+.012,.818,.848,n+.09,n+.845)}};let i=0;for(const x of m)v(i,x-.05),i=x+.05;v(i,f);const c=.99,d=o.H-.09,u=a+.21,h=x=>s(x*o.len/l(c),d-.085,0),g=x=>s(x,u-.085,c);t.soffit.quad(h(0),g(0),g(l(c)),h(l(c)));for(let x=0;x<17;x++){const b=l(c)/17,y=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const S=(x+z/6)*b,w=(x+(z+1)/6)*b,M=y(z),k=y(z+1),I=s(S*o.len/l(c),d+M,0),A=s(w*o.len/l(c),d+k,0),q=s(w,u+k,c),_=s(S,u+M,c);t.eaveClay.quad(I,A,q,_);const G=s(S,u+M-.032,c),T=s(w,u+k-.032,c);t.eaveClay.quad(T,G,_,q),t.painted.quad(g(w),g(S),G,T),!x&&!z&&t.painted.quad(g(S),h(S),I,_),x===16&&z===5&&t.painted.quad(h(w),g(w),q,A)}}}function uu(t,o,e){const s=yo(o),r=o.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),a=r/n,f=bl.some(({facade:p})=>[o.p,o.q].every(([m,v])=>p.some(([i,c])=>Math.hypot(m-i,v-c)<.001))),l=o.H>4.5;for(let p=0;p<n;p++){const m=a*(p+.5),v=e(),i=v<.62&&e()<.55;if(!f&&v<.62?(tn(t,s,m,.8,1,2),i?(po(t,s,m-.41,m-.01,1.01,1.99,.03,t.shutterG),po(t,s,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(po(t,s,m-.98,m-.56,1.01,1.99,0,t.shutterG),po(t,s,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!f&&v<.8&&(tn(t,s,m,.5,1.45,1.95),Vr(t,s,m,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;dh(o.p,o.q)||(tn(t,s,m,.8,3.55,4.75),c?(po(t,s,m-.98,m-.56,3.56,4.74,0,t.shutterG),po(t,s,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(po(t,s,m-.41,m-.01,3.56,4.74,.03,t.timber),po(t,s,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&hh(t,s,m+.9,.3)}r>3&&e()<.6&&vi(t,s,r-.25,o.H)}function mu(t,o,e,s,r){t.stucco.obox(o,e,1,0,.6,.48,s,s+r),t.painted.obox(o,e,1,0,.7,.58,s+r,s+r+.06);for(const n of[-1,1])t.painted.obox(o+n*.24,e,1,0,.1,.4,s+r+.06,s+r+.3);t.terra.obox(o,e,1,0,.8,.66,s+r+.3,s+r+.36),t.roof.obox(o,e,1,0,.74,.6,s+r+.36,s+r+.44)}function vu(t,o,e,s){tn(t,o,e,.85,s+.1,s+2.15),o(t.painted,e-.85,e+.85,0,.55,s-.1,s),o(t.ironB,e-.85,e+.85,.5,.54,s+.92,s+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,s,s+.93);o(t.ironB,e-.86,e-.84,0,.54,s+.92,s+.96),o(t.ironB,e+.84,e+.86,0,.54,s+.92,s+.96)}function gu(t,o,e,s,r,n){o(t.ironB,e-.015,e+.015,0,.26,s+.33,s+.36),o(t.ironB,e-.04,e+.04,0,.02,s+.2,s+.42),o(t.lantern,e-.07,e+.07,.17,.31,s,s+.28),o(t.ironB,e-.095,e+.095,.145,.335,s+.28,s+.33),o(t.ironB,e-.05,e+.05,.19,.29,s+.33,s+.38),o(t.ironB,e-.08,e+.08,.16,.32,s-.04,s);const a=n.p[0]+n.d[0]*e+n.n[0]*.24,f=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:a,y:s+.14,z:f,hanging:!1})}function wu(t,o,e,s,r,n){const{at:a,y:f}=hr.lamp,l=f-.12,p=f+.27,m=yo(o),v=(w,M,k)=>[o.p[0]+o.d[0]*(a+w)+o.n[0]*M,k,o.p[1]+o.d[1]*(a+w)+o.n[1]*M],[i,,c]=v(0,n,l);m(t.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),m(t.ironB,a-.014,a+.014,.022,n+.012,l-.109,l-.085);const d=[[.018,-.29],[n-.16,-.2],[n-.04,-.13],[n,-.16],[n-.025,-.22],[n-.076,-.2],[n-.056,-.17]].map(([w,M])=>new tt(...v(0,w,l+M)));Ye.push(new js(new Ds(d),24,.011,6,!1)),Ye.push(pn([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const u=new F0,h=(w,M)=>[v(-w,n-w,M),v(w,n-w,M),v(w,n+w,M),v(-w,n+w,M)],g=h(.079,l),x=h(.142,p),b=h(.167,p+.03),y=h(.063,p+.164);for(let w=0;w<4;w++){const M=(w+1)%4;u.quad(g[w],g[M],x[M],x[w]),t.ironB.quad(b[w],b[M],y[M],y[w]);const k=new dl(new tt(...g[w]),new tt(...x[w]));Ye.push(new js(k,1,.012,6,!1))}for(const[w,M,k]of[[.092,l-.026,l],[.17,p,p+.03],[.066,p+.164,p+.195]])m(t.ironB,a-w,a+w,n-w,n+w,M,k);Ye.push(pn([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,p+.195,c));const z=new K0(u.build(),E0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const S=new K0(pn([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),s.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(z,S),r.push({x:i,y:l+.11,z:c,hanging:!1})}const xu=p5.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function gi({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function bu(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function fh(t,o,e,s){const r=(n,a)=>new tt(t.p[0]+t.d[0]*(o+n)+t.n[0]*s,e+a,t.p[1]+t.d[1]*(o+n)+t.n[1]*s);for(const n of[-1,1]){const a=r(.049*n,0),f=new Ds([r(0,-.094),a,r(0,.094)]);Ye.push(new js(f,2,.008,6,!1))}}function yu(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function Mu(t,o,e){const s=fo,r=s+2.035,n=.6,a=.495,f=.58,l=(v,i,c)=>[o.p[0]+v*o.d[0]+i*o.n[0],c,o.p[1]+v*o.d[1]+i*o.n[1]],p=(v,i,c,d,u)=>t.painted.quad(l(v,c,u),l(v,d,u),l(i,d,u),l(i,c,u)),m=t.timberDark.seed;for(const v of[.4,2.3]){const i=Math.min(Math.max(v,n),o.len-n);t.timberDark.seed=11,e(t.timberDark,i-a,i+a,-.006,.028,s,r),t.timberDark.seed=10;for(const d of[-1,1]){const u=i+d*a*.5;po(t,e,u-a*.5+.004,u+a*.5-.004,s+.024,r-.018,.026,t.timberDark),e(t.timberDark,u-.242,u+.242,.058,.069,s+.87,s+.928);const h=i+d*(a+f)*.5;e(t.painted,h-.0425,h+.0425,-.006,.11,s,r+.075)}e(t.painted,i-f,i+f,-.006,.132,s,s+.025);const c=d=>r-.105*((d-i)/a)**2;for(let d=0;d<16;d++){const u=i-a+d*a/8,h=u+a/8,g=c(u),x=c(h);t.painted.quad(l(h,.11,x),l(u,.11,g),l(u,.11,r+.075),l(h,.11,r+.075)),t.painted.quad(l(h,.11,x),l(h,0,x),l(u,0,g),l(u,.11,g))}e(t.painted,i-f,i+f,-.006,.145,r+.075,r+.115),p(i-f,i+f,.11,.145,r+.075)}t.timberDark.seed=m}const wi=cs.find(t=>t.id==="6165501UF1366N_part5").ring,gr=wi.slice(38,42),ea=cs.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Br=(t,o)=>t[0]===o[0]&&t[1]===o[1];function ku(t){for(let o=32;o<=36;o++)if(Br(t.p,wi[o])&&Br(t.q,wi[o+1]))return!0;return!1}const ph=3.26;function zu(t,o){const e=ph,s=e+.14,r=(h,g)=>{const x=Math.hypot(g[0]-h[0],g[1]-h[1]),b=[(g[0]-h[0])/x,(g[1]-h[1])/x],y=[b[1],-b[0]];return{p:h,q:g,d:b,n:y,len:x,H:o,kind:"pool"}},[n,a,f,l]=gr;for(const h of[r(n,a),r(a,f),r(f,l)])t.stucco.quad([h.q[0],e,h.q[1]],[h.p[0],e,h.p[1]],[h.p[0],o,h.p[1]],[h.q[0],o,h.q[1]]),xi(t,h);const p=r(a,f),m=yo(p),v=(h,g)=>[a[0]+h*p.d[0]+g*p.n[0],a[1]+h*p.d[1]+g*p.n[1]],i=(h,g,x)=>{const[b,y]=v(h,g);return[b,x,y]},c=(h,g,x,b,y,z)=>h.quad(i(g,b,z),i(g,y,z),i(x,y,z),i(x,b,z)),d=[n,a,f,l,v(4.18,1.94),v(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,s);for(let h=3;h<d.length;h++){const[g,x]=d[h],[b,y]=d[(h+1)%d.length];t.painted.quad([g,e,x],[b,e,y],[b,s,y],[g,s,x])}const u=(h,g,x,b,y)=>{const z=(I,A,q,_)=>[[I-.036,q],[I+.036,q],[I+.036,_],[I-.036,_]].map(([G,T])=>[h.p[0]+G*h.d[0]+T*h.n[0],A,h.p[1]+G*h.d[1]+T*h.n[1]]),S=z(g,e-.72,b+.021,b+.067),w=z(x,e,y-.021,y),M=t.timberDark,k=z(g,e-.774,b,b+.067);yo(h)(M,g-.036,g+.036,b,b+.067,e-.774,e-.72),M.quad(k[0],k[3],k[2],k[1]),M.quad(S[0],S[3],S[2],S[1]),M.quad(w[0],w[1],w[2],w[3]);for(let I=0;I<4;I++){const A=(I+1)%4;M.quad(S[I],S[A],w[A],w[I])}};u(r(ea[1],ea[2]),.0625,.306,.11,.173),u(r(ea[2],ea[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,s-.024,s+.021),c(t.eaveClay,.045,4.18,1.936,1.965,s-.024);for(const h of[1,2.8]){const g=s+2.04;m(t.timberDark,h-.47,h+.47,-.003,.027,s,g);for(const x of[-1,1]){const b=h+.235*x;po(t,m,b-.231,b+.231,s+.015,g-.012,.026,t.timberDark),m(t.timberDark,b-.23,b+.23,.059,.072,s+.86,s+.919);const y=h+x*.5;m(t.painted,y-.03,y+.03,0,.081,s,g+.06)}m(t.painted,h-.47,h+.47,0,.081,g,g+.06),c(t.painted,h-.47,h+.47,.027,.081,g)}uh(t,p,s,1.82,.18,[.3,2,3.81])}function uh(t,o,e,s,r,n){const a=yo(o),f=(y,z,S)=>[o.p[0]+y*o.d[0]+z*o.n[0],S,o.p[1]+y*o.d[1]+z*o.n[1]],l=(y,z,S,w,M,k)=>y.quad(f(z,w,k),f(z,M,k),f(S,M,k),f(S,w,k)),p=e+2.08,m=e+2.7,v=e+2.22,i=s+.24,c=y=>m+(v-m)*y/i,d=e+.055,u=e+.83;for(const y of n)a(t.timberDark,y-.053,y+.053,s-.053,s+.053,e,p);const h=(y,z,S,w)=>{for(const M of[d,u])a(t.timberDark,y,z,S,w,M,M+.053),l(t.timberDark,y,z,S,w,M);for(let M=1;M<=9;M++){const k=w-S>z-y?(y+z)/2:y+(z-y)*M/10,I=w-S>z-y?S+(w-S)*M/10:(S+w)/2;a(t.timberDark,k-.019,k+.019,I-.019,I+.019,d+.053,u)}};for(let y=1;y<n.length;y++)h(n[y-1]+.053,n[y]-.053,s-.032,s+.032);for(const y of[n[0],n[2]])h(y-.032,y+.032,0,s-.053);const g=r+18*.21,x=y=>c(y)-.08,b=(y,z,S,w,M,k,I)=>{const A=[[z,w],[S,w],[S,M],[z,M]],q=A.map(([T,E])=>f(T,E,k(E))),_=A.map(([T,E])=>f(T,E,I(E)));y===t.roof&&t.roof.quad(q[0],q[1],q[2],q[3]);const G=y===t.roof?t.painted:y;G.quad(_[0],_[3],_[2],_[1]);for(let T=0;T<4;T++){const E=(T+1)%4;G.quad(_[T],_[E],q[E],q[T])}};b(t.roof,r,g,0,i,c,x),b(t.timberDark,r,g,s-.07,s+.07,x,()=>p);for(let y=0;y<7;y++){const z=n[0]+(n[2]-n[0])*y/6,S=w=>x(w)-.082;b(t.timber,z-.043,z+.043,0,s-.07,x,S),b(t.timber,z-.043,z+.043,s+.07,i-.018,x,S)}for(let y=0;y<18;y++){const z=r+(y+.5)*.21,S=i+.096+.008*Math.sin(4.1*y),w=(M,k,I=0)=>{const A=Math.PI*M/8;return f(z-(.098-I)*Math.cos(A),k,c(k)-.012+(.089-I)*Math.sin(A))};for(let M=0;M<8;M++){const k=w(M,S),I=w(M+1,S),A=w(M,S,.021),q=w(M+1,S,.021),_=i-.25;t.eaveClay.quad(w(M,_),w(M+1,_),I,k),t.eaveClay.quad(A,q,w(M+1,_,.021),w(M,_,.021)),t.eaveClay.quad(k,I,q,A),t.eaveClay.quad(w(M,_,.021),w(M+1,_,.021),w(M+1,_),w(M,_))}for(const M of[0,8]){const k=w(M,S),I=w(M,S,.021),A=w(M,i),q=w(M,i,.021);M===0?t.eaveClay.quad(A,k,I,q):t.eaveClay.quad(q,I,k,A)}}}function Hc(t){const[,o]=to.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function Su(t,o){const e=yo(o),s=3.35,r=1.18,n=(o.len-18*.21)/2,a=o.len-n;e(t.painted,n,a,-.01,r,s-.15,s);const f=(l,p)=>[o.p[0]+l*o.d[0]+p*o.n[0],s-.15,o.p[1]+l*o.d[1]+p*o.n[1]];t.painted.quad(f(n,0),f(n,r),f(a,r),f(a,0)),e(t.eaveClay,n,a,r-.01,r+.022,s-.025,s+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){tn(t,e,l,.79,s,s+2.05);for(const p of[-1,1]){const m=l+p*.39;e(t.timberDark,m-.032,m+.032,0,.089,s,s+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,s,s+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,s+.94,s+.98)}uh(t,o,s,r-.1,n,[n+.12,o.len/2,a-.12])}function rc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function Pu(t,o,e,s){const r=fo,n=2.91,a=.715,f=.935,l=(i,c,d)=>[o.p[0]+o.d[0]*(s+i)+o.n[0]*c,d,o.p[1]+o.d[1]*(s+i)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,s-a,s+a,-.006,.028,r,n),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=s-a+i*a/2;po(t,e,c+.004,c+a/2-.004,r+.018,n-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const i of[-1,1]){const c=s+i*a,d=s+i*f;e(t.painted,Math.min(c,d),Math.max(c,d),-.006,.345,r,3)}const m=i=>n-.1*(i/a)**2;for(let i=0;i<16;i++){const c=a*(i/8-1),d=a*((i+1)/8-1),u=m(c),h=m(d);t.painted.quad(l(d,.345,h),l(c,.345,u),l(c,.345,3),l(d,.345,3)),t.painted.quad(l(d,.345,h),l(d,0,h),l(c,0,u),l(c,.345,u))}const v=(i,c,d,u)=>{e(t.painted,s-i,s+i,0,c,d,u),t.painted.quad(l(-i,0,d),l(-i,c,d),l(i,c,d),l(i,0,d))};v(1.04,.915,3,3.105),v(1.165,1.018,3.105,3.18)}function Iu(t,o,e,s){if(!rc(o))return;const r=3.4,n=5.45;e(t.timberDark,s-.424,s+.424,.016,.039,r,n);for(const i of[-1,1]){const c=s+i*.212;po(t,e,c-.206,c+.206,r+.008,n-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(i,c,d)=>[o.p[0]+o.d[0]*(s+i)+o.n[0]*d,c,o.p[1]+o.d[1]*(s+i)+o.n[1]*d],f=i=>n-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),d=.85*((i+1)/13-.5),u=f(c),h=f(d);t.painted.quad(a(d,h,.17),a(c,u,.17),a(c,n,.17),a(d,n,.17)),t.painted.quad(a(d,h,.17),a(d,h,0),a(c,u,0),a(c,u,.17))}const l=(i,c,d,u)=>{e(t.painted,s-i,s+i,0,c,d,u),t.painted.quad(a(-i,d,0),a(-i,d,c),a(i,d,c),a(i,d,0))};l(.61,.25,n+.17,n+.228),l(.533,.182,n+.228,n+.352),l(.688,.32,n+.352,n+.422);const p=(i,c,d)=>[a(-i,d,0),a(i,d,0),a(i,d,c),a(-i,d,c)],m=p(.56,.226,n+.422),v=p(.406,.136,n+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(m[i],m[c],v[c],v[i])}t.painted.quad(v[0],v[1],v[2],v[3]),e(t.painted,s-.95,s+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)fh(o,s-.91+i*.12,3.755,.91)}function Au(t,o){const e=to.awnings.find(i=>i.id==="np-awning-blue-stripes"),s=yo(o),r=o.len/2,n=o.len*75/328,a=(i,c,d)=>[o.p[0]+o.d[0]*i+o.n[0]*c,d,o.p[1]+o.d[1]*i+o.n[1]*c],f=fo,l=f+e.height+e.drop,p=l+.17,m=Math.min(o.H-.35,5.54);for(const[i,c]of[[f,l-.44],[p,m]]){s(t.timberDark,r-n,r+n,-.01,.024,i,c+.105);for(let x=0;x<4;x++){const b=r-n+x*n/2;po(t,s,b+.005,b+n/2-.005,i,c,.022)}for(const x of[-1,1]){const b=r+x*(n+.105);s(t.painted,b-.105,b+.105,-.01,.155,i,c+.12)}const d=n+.21,u=x=>c+.095*(1-((x-r)/d)**2),h=i===p?.32:.21,g=i===p?.224:.2;for(let x=0;x<16;x++){const b=r-d+x*d/8,y=b+d/8,z=u(b),S=u(y),w=t.painted;w.quad(a(y,.16,S),a(b,.16,z),a(b,.16,z+.15),a(y,.16,S+.15)),w.quad(a(y,.16,S),a(y,0,S),a(b,0,z),a(b,.16,z)),w.quad(a(y,h,S+.15),a(b,h,z+.15),a(b,h,z+g),a(y,h,S+g)),w.quad(a(y,h,S+g),a(b,h,z+g),a(b,0,z+g),a(y,0,S+g)),w.quad(a(y,h,S+.15),a(y,.16,S+.15),a(b,.16,z+.15),a(b,h,z+.15))}for(const x of[-1,1]){const b=r+x*d;if(i===p){const y=(z,S,w)=>{const[M,k]=x>0?[0,z]:[z,0];t.painted.quad(a(b,M,S),a(b,k,S),a(b,k,w),a(b,M,w))};y(.16,c,c+.15),y(h,c+.15,c+g)}else s(t.painted,b-.006,b+.006,0,.21,c,c+.2)}}const v=(i,c,d,u,h,g,x)=>{s(i,c-d,c+d,u,h,g,x),i.quad(a(c-d,u,g),a(c-d,h,g),a(c+d,h,g),a(c+d,u,g))};for(const i of[-1,1]){const c=r+i*(n+.105),d=f+1.69;v(t.painted,c,.045,.15,.182,d-.02,d+.22),v(t.painted,c,.017,.18,.3,d+.18,d+.21),v(t.painted,c,.018,.271,.303,d+.14,d+.19),v(t.painted,c,.087,.202,.372,d+.112,d+.15),v(t.pane,c,.062,.225,.349,d-.107,d+.112);for(const u of[-1,1])for(const h of[-1,1]){const g=.287+h*.063;v(t.painted,c+u*.063,.009,g-.009,g+.009,d-.107,d+.112)}v(t.painted,c,.078,.21,.364,d-.14,d-.107),v(t.painted,c,.024,.263,.311,d-.19,d-.14)}v(t.painted,r,n+.26,-.01,.275,p-.1,p);for(const i of[p+.06,p+.76]){s(t.ironB,r-n-.08,r+n+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const d=r+c*(n+.07);s(t.ironB,d-.012,d+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=r+i*n/8;s(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),i%2===0&&Math.abs(i)<8&&fh(o,c,p+.39,.228)}}function _u(t){const o=to.arches.find(y=>y.id==="np-alley-arch"),[e,s]=o.from,[r,n]=o.to,a=Math.hypot(r-e,n-s),f=a/2,l=o.depth/2,p=(r-e)/a,m=(n-s)/a,v=(f*f+o.rise*o.rise)/(2*o.rise),i=y=>o.height+o.rise-v+Math.sqrt(v*v-y*y),c=(p*(-184.11-r)+m*(4.2-n))/(-m*(-184.11-r)+p*(4.2-n)),d=y=>Math.max(-l,(y-f+.002)/c),u=(y,z,S)=>[e+p*(y+f)-m*z,S,s+m*(y+f)+p*z],h=t.painted,g=y=>[u(y,d(y),i(y)),u(y,l,i(y)),u(y,l,i(y)-.04),u(y,d(y),i(y)-.04)],x=Array.from({length:33},(y,z)=>a*z/32-f);x.push(f-.002-l*c),x.sort((y,z)=>y-z);let b=g(-f);h.quad(b[3],b[2],b[1],b[0]);for(const y of x.slice(1)){const z=g(y);for(let S=0;S<4;S++){const w=(S+1)%4;h.quad(b[S],b[w],z[w],z[S])}b=z}h.quad(b[0],b[1],b[2],b[3]);for(const y of[-1,1]){const z=y*(f-.05),S=.037,w=[[-S,-S],[-S,S],[S,S],[S,-S]],M=w.map(([I,A])=>u(z+I,A,-.03)),k=w.map(([I,A])=>u(z+I,A,i(z+I)-.035));for(let I=0;I<4;I++){const A=(I+1)%4;h.quad(M[I],M[A],k[A],k[I])}h.quad(k[0],k[1],k[2],k[3])}}function Yc(t,o=!1,e=!1){const s=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=to.awnings.find(x=>x.id===s),[n,a]=r.wall,f=Math.hypot(a[0]-n[0],a[1]-n[1]),l=[(a[0]-n[0])/f,(a[1]-n[1])/f],p=r.out,m=yo({p:n,d:l,n:p}),v=o||e?r.depth:Math.min(1.85,r.depth),i=(o?fo:1.22-.82)+r.height+r.drop,c=i-r.drop*v/r.depth,d=new F0,u=(x,b,y)=>[n[0]+l[0]*x+p[0]*b,y,n[1]+l[1]*x+p[1]*b],h=u(0,v,c),g=u(f,v,c);if(d.quad(h,g,u(f,0,i),u(0,0,i)),o){const b=y=>.205-.015*Math.cos(y*Math.PI/4);for(let y=0;y<120;y++){const z=f*y/120,S=f*(y+1)/120;d.quadUV(u(z,v,c-b(y)),u(S,v,c-b(y+1)),u(S,v,c),u(z,v,c),[z,-b(y)],[S,-b(y+1)],[S,0],[z,0])}}else d.quad(u(0,v,c-.22),u(f,v,c-.22),g,h);m(t.painted,0,f,-.018,.065,i-.055,i+.028),m(t.painted,0,f,v-.072,v+.008,c-.04,c+.02);for(const x of[.06,f-.06])m(t.ironB,x-.014,x+.014,-.01,.046,c-.04,i),m(t.ironB,x-.014,x+.014,.045,v-.06,c-.035,c-.008);return d}function mh(t,o,e,s,r,n,a,f){for(const d of[e,s-.05])o(f,d,d+.05,a,a+.035,r,n);for(const d of[r,n-.06])o(f,e+.05,s-.05,a,a+.035,d,d+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,m=s-.046,v=(d,u,h)=>[t.p[0]+d*t.d[0]+(a+u)*t.n[0],h,t.p[1]+d*t.d[1]+(a+u)*t.n[1]],i=Math.round((n-r-.12)/.055),c=(n-r-.12)/i;for(let d=0;d<i;d++){const u=r+.06+d*c,h=[[.033,u],[.011,u+c],[.002,u+c],[.024,u]];for(let g=0;g<4;g++){const[x,b]=h[g],[y,z]=h[(g+1)%4],S=l?p:m,w=l?m:p;f.quad(v(S,x,b),v(w,x,b),v(w,y,z),v(S,y,z))}}}function Gu(t,o,e){const[s,r]=to.awnings.find(p=>p.id==="np-awning-grey").wall,n=((s[0]+r[0])*.5-o.p[0])*o.d[0]+((s[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(s[0]-r[0],s[1]-r[1])*.3,f=Ws,l=f+2.21;e(t.glass,n-a,n+a,-.01,.012,f,l),e(t.timberDark,n-.028,n+.028,.008,.052,f,l),e(t.timberDark,n-a,n+a,.008,.05,f,f+.095),e(t.timberDark,n-a,n+a,.008,.05,l-.074,l),e(t.painted,n-a-.08,n+a+.08,-.008,.135,f,f+.031),e(t.painted,n-a-.08,n+a+.08,-.008,.118,l,l+.093);for(const p of[-1,1]){const m=n+p*a;e(t.timberDark,m-.04,m+.04,-.008,.077,f+.03,l);const v=m-p*.05;e(t.timber,v-.012,v+.012,.01,.038,f+.095,l-.074),e(t.timberDark,v-.009,v+.009,.037,.048,f+.095,l-.074);const i=m+p*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,f+.05,l-.02),mh(o,e,i-.184,i+.184,f+.05,l-.02,.022,t.timber);for(const c of[f+.26,l-.26])e(t.ironB,m-.054,m+.054,.036,.086,c,c+.047)}}function Tu(t,o,e,s,r){const n=a=>{const f=a.map(([c,d,u])=>{const h=(g,x)=>[o.p[0]+o.d[0]*(e+g)+o.n[0]*x,c,o.p[1]+o.d[1]*(e+g)+o.n[1]*x];return[h(d,u),h(-d,u),h(-d,-.008),h(d,-.008)]}),l=t.painted,[p,m,v,i]=f[0];l.quad(i,v,m,p);for(let c=1;c<f.length;c++){const d=f[c-1],u=f[c];for(let h=0;h<3;h++)l.quad(d[h],d[h+1],u[h+1],u[h])}l.quad(...f[f.length-1])};n([[s-.45,1.18,.29],[s-.405,1.18,.29],[s-.37,1.105,.18],[s-.27,1.105,.18],[s-.24,1.18,.295],[s-.19,1.18,.295],[s-.16,1.105,.18],[s-.095,1.105,.18],[s-.035,1.21,.335],[s+.009,1.21,.335]]),n([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function qu(t,o,e,s){const r=yo(o),n=o.len;if(n<1.4)return;const a=(o.p[0]+o.q[0])/2,f=(o.p[1]+o.q[1])/2,l=xu.some(({box:[i,c,d,u],facing:h})=>a>=i&&a<=d&&f>=c&&f<=u&&h[0]*o.n[0]+h[1]*o.n[1]>.5),p=Math.max(1,Math.floor((n-.6)/2.5)),m=n/p,v=o.H>4.5;for(let i=0;i<p;i++){const c=m*(i+.5),d=gi(o),u=i===0&&d?3.62:3.4,h=yu(o),g=o.kind==="pool"&&rc(o),x=d&&i===0||h||g?Jo([...Object.values(t).map(z=>z.idx),Ye]):void 0,b=e();if(b<.42?(tn(t,r,c,.95,.85,1.95),e()<.6&&(po(t,r,c-.46,c-.01,.86,1.94,.008),po(t,r,c+.01,c+.46,.86,1.94,.008)),Vr(t,r,c,.95,.85,1.95,.26),e()<.5&&hh(t,r,c+.85,.32)):b<.62?du(t,r,c,e()<.5?1:1.4,e):b<.78&&(tn(t,r,c,.6,1.25,1.85),Vr(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&b<.78&&e()<.6&&!l&&!h){const z=Math.min(1,m*.42);iu(t,o,c-z,c+z,2.45,1.15)}x&&(x(),g?Pu(t,o,r,c):h?Mu(t,o,r):Gu(t,o,r));const y=d||h?Jo([...Object.values(t).map(z=>z.idx),Ye]):void 0;if(v&&o.kind==="pool"&&e()<.5)l?tn(t,r,c,.85,u,5.45):lu(t,o,c,3.3,Math.min(1.9,m*.8));else if(v){const z=e();if(z<.55){tn(t,r,c,.9,3.55,4.85);const S=X2(e)*1.3+.15,w=X2(e)*1.3+.15;Y2(t,o,c-.58,.46,3.55,4.85,Math.PI-S,1),Y2(t,o,c+.58,.46,3.55,4.85,w,1)}else z<.75?l?tn(t,r,c,.85,u,5.45):vu(t,r,c,3.3):z<.85&&(tn(t,r,c,.9,3.55,4.85),po(t,r,c-.46,c-.01,3.56,4.84,.06),po(t,r,c+.01,c+.46,3.56,4.84,.06))}if(y==null||y(),v&&d&&i!==1){const z=i===0?n*39/355:.75,S=u+1.24;tn(t,r,c,z*2,u,S);for(const w of[-1,1])if(i===0){for(const k of[0,1]){const I=c+w*(k*z/2+.006),A=c+w*((k+1)*z/2-.006);mh(o,r,Math.min(I,A),Math.max(I,A),u+.012,S-.005,.026,t.timberDark)}const M=c+w*z;r(t.timberDark,Math.min(c,M),Math.max(c,M),.056,.071,u+.58,u+.64)}else{const M=c+w*(z+.12),k=M+w*.32;r(t.timberDark,Math.min(M,k),Math.max(M,k),-.005,.012,u,S),po(t,r,Math.min(M,k),Math.max(M,k),u,S,.012,t.timberDark)}i===2&&Tu(t,o,c,u,S)}v&&o.kind==="pool"&&Iu(t,o,r,c),i%3===1&&e()<.7&&gu(t,r,Math.min(n-.3,c+m*.5),2.25,s,o)}n>3&&e()<.75&&vi(t,r,.25,o.H),n>7&&e()<.5&&vi(t,r,n-.25,o.H)}function X2(t){return t()}function xi(t,o){const e=yo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Qa(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,a=o.H-.06,f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],l=f(-.05,.55),p=f(o.len+.05,.55),m=f(o.len+.05,-r),v=f(-.05,-r),i=Math.hypot(.55+r,n);t.roof.quadUV([l[0],a,l[1]],[p[0],a,p[1]],[m[0],a+n,m[1]],[v[0],a+n,v[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([p[0],a-.05,p[1]],[l[0],a-.05,l[1]],[v[0],a+n-.05,v[1]],[m[0],a+n-.05,m[1]]),t.soffit.quad([l[0],a-.05,l[1]],[p[0],a-.05,p[1]],[m[0],a+n-.05,m[1]],[v[0],a+n-.05,v[1]]);const c=yo(o);for(let d=.18;d<o.len-.1;d+=.5)c(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,u]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let h=.1;h<0;h+=.21){const g=new Po(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(d+o.d[0]*h-o.n[0]*.028,a+.018,u+o.d[1]*h-o.n[1]*.028),Ia.push(g)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+n),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+n-.02,a+n+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+n+.07,a+n+.12);for(const d of[-.05,o.len+.05]){const u=f(d,.55),h=f(d,-r);t.stucco.quad([u[0],a-.05,u[1]],[h[0],a-.05,h[1]],[h[0],a+n-.03,h[1]],[u[0],a-.03,u[1]]),t.stucco.quad([u[0],a-.03,u[1]],[h[0],a+n-.03,h[1]],[h[0],a-.05,h[1]],[u[0],a-.05,u[1]])}}function $s(t,o,e,s,r,n,a,f){const l=new Kn;l.moveTo(-e,s),l.lineTo(-n,s),l.lineTo(-n,a),l.absarc(0,a,n,Math.PI,0,!0),l.lineTo(n,s),l.lineTo(e,s),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,s);const p=new gs(l,{depth:f,bevelEnabled:!1,curveSegments:28}),[m,v]=rt(t,o,0),i=new Ve().makeBasis(new tt(t.az,0,-t.ax),new tt(0,1,0),new tt(t.ax,0,t.az));return i.setPosition(m,0,v),p.applyMatrix4(i),p}function J0(t,o,e,s,r,n,a,f){const[l,p]=rt(o,(e+s)/2,(r+n)/2);t.obox(l,p,o.ax,o.az,s-e,n-r,a,f)}function Eu(t){const e=new F0,s=new uo;s.name="architecture";const r=new F0,n={stucco:new F0,painted:new F0,glass:new F0,timber:new F0,timberDark:new F0,ironG:new F0,ironB:new F0,terra:new F0,eaveClay:new F0,roof:new F0,lantern:new F0,ceramic:new F0,rubber:new F0,soffit:new F0,pane:new F0,awning:new F0,shutterG:new F0,coir:new F0,hose:new F0},a=[],f=[],l=[],p=[],m=Z0(Xe.origin,Xe.along),v=[];Ye=[],Ia=[];const i=ru();for(const H of O5)i.push([Do(H)]);i.push([Do(Vp)]);const c=cs.filter(H=>!H.passage||H.passage==="Calle Elena covered walkway").map(H=>[Do(H.ring),...H.holes.map(Do)]);let d=[];try{d=Zc.difference(Zc.union(c[0],...c.slice(1)),...i)}catch(H){console.warn("pilot: clipping failed",H),d=c.map(it=>it)}const u=(H,it)=>{for(const yt of cs)if(Te(H,it,yt.ring)){const at=Jn(yt.id)/4294967296;return yt.floors>=2?5.75+at*.5:yt.floors===1?3.15+at*.3:2.6}return 5.9};for(const H of d){const it=H[0];if(Math.abs(qo(it))<1.5)continue;let yt=0,at=0;for(const Xt of it)yt+=Xt[0],at+=Xt[1];yt/=it.length,at/=it.length;let Mt=u(yt,at);if(!Te(yt,at,it)){const Xt=it[0],i0=it[1];Mt=u((Xt[0]+i0[0])/2+.01,(Xt[1]+i0[1])/2+.01)}n.stucco.seed=Jn(String(yt.toFixed(1)))%997/997;const St=s0(Jn(yt.toFixed(1)+"/"+at.toFixed(1)))()<.62,_t=H.map((Xt,i0)=>{const t0=Xt.slice(0,-1),j0=qo(t0);return(i0===0?j0>0:j0<0)?t0:t0.slice().reverse()}),Ot=_t[0],Dt=Ot.findIndex(Xt=>Br(Xt,gr[0])),Zt=Dt>=0&&[...ea,gr[3]].every((Xt,i0)=>Br(Xt,Ot[(Dt+i0)%Ot.length]));Zt&&zu(n,Mt);for(const Xt of _t)for(let i0=0;i0<Xt.length;i0++){const t0=Zt&&Xt===Ot&&(i0-Dt+Xt.length)%Xt.length<ea.length,j0=t0?ph:Mt,a0=Xt[i0],Kt=Xt[(i0+1)%Xt.length],b0=Kt[0]-a0[0],B0=Kt[1]-a0[1],R0=Math.hypot(b0,B0);if(R0<.05)continue;const se=[b0/R0,B0/R0],O0=[se[1],-se[0]],[d0,w0]=S0(co,(a0[0]+Kt[0])/2,(a0[1]+Kt[1])/2),z0=d0>-2&&d0<32&&Math.abs(w0)<12?r:n.stucco,y0=dh(a0,Kt),T0=Gp(a0,Kt,Mt),G0=ch(a0,Kt),N0=Bp(a0,Kt);N0?$p(n,{p:a0,d:se,n:O0,len:R0,H:Mt},N0,f):y0?fu(n,{p:a0,d:se,n:O0,len:R0,H:Mt},y0==="loggia"):!T0&&G0!=="traced"&&z0.quad([Kt[0],-.02,Kt[1]],[a0[0],-.02,a0[1]],[a0[0],j0,a0[1]],[Kt[0],j0,Kt[1]],0,-.02);const ft=(a0[0]+Kt[0])/2+O0[0]*.5,At=(a0[1]+Kt[1])/2+O0[1]*.5;if(H5(ft,At))continue;let Nt="back";for(const ae of on)ls(ae,ft,At).d<ae.front+.6&&(Nt="lane");ft>le.x0&&ft<le.x1&&At>le.z0&&At<le.z1&&(Nt="pool");{const ae=At>68?li:ii,L0=ae[0]-ft,W0=ae[1]-At,pe=Math.hypot(L0,W0);Nt==="back"&&pe<30&&(L0*O0[0]+W0*O0[1])/pe>.55&&R0>2.5&&(Nt="pool")}const p0=Vo(jo[0],ft,At,.6)||Vo(jo[1],ft,At,.8)||Vo(jo[3],ft,At,.8);p0&&(Nt="back");const q0=S5(ft,At)||T0||G0==="traced"?Jo([...Object.values(n).map(ae=>ae.idx),Ye,Ia,f]):void 0,re={p:a0,q:Kt,d:se,n:O0,len:R0,H:Mt,kind:Nt};let xe=.2;{const ae=(a0[0]+Kt[0])/2,L0=(a0[1]+Kt[1])/2;for(;xe<8&&Te(ae-O0[0]*xe,L0-O0[1]*xe,it);)xe+=.2}if(Nt==="back"&&!p0&&Xt===_t[0]&&R0>2.4){const ae=(a0[0]+Kt[0])/2+O0[0]*1.6,L0=(a0[1]+Kt[1])/2+O0[1]*1.6;let pe=ae>c1.x0-12&&ae<c1.x1+12&&L0>c1.z0-12&&L0<c1.z1+12&&!H2(d,ae,L0);for(const fe of jo)Vo(fe,ae,L0,.6)&&(pe=!1);pe&&uu(n,re,s0(Jn("b"+a0[0].toFixed(2)+","+a0[1].toFixed(2))))}if(bu(re))Au(n,re),l.push({p:a0,q:Kt,n:O0,top:Math.min(Mt,3.2)});else if(Nt==="lane"||Nt==="pool"){const ae=s0(Jn(a0[0].toFixed(2)+","+a0[1].toFixed(2))),L0=N0||Hc(re)?Jo([...Object.values(n).map(W0=>W0.idx),Ye,f]):void 0;qu(n,re,ae,f),L0==null||L0(),Hc(re)&&(tn(n,yo(re),re.len/2,1.7,Ws,Ws+2.19),Su(n,re)),ae()<.35&&R0>2&&l.push({p:a0,q:Kt,n:O0,top:Math.min(Mt,3.2),hidden:!!N0,shadeHost:gi(re)})}t0||Xt!==_t[0]||(G0||Hc(re)||gi(re)||ku(re)||rc(re)?xi(n,re):St||Nt==="lane"||Nt==="pool"?R0>.8&&Qa(n,re,xe/2-.05):y0==="loggia"?pu(n,re):R0>.3&&xi(n,re)),q0==null||q0()}if(St&&Math.abs(qo(it))>28&&Te(yt,at,it)){const Xt=s0(Jn("ch"+yt.toFixed(1))),i0=yt+(Xt()-.5)*1.5,t0=at+(Xt()-.5)*1.5;Te(i0,t0,it)&&mu(n,i0,t0,Mt-.1,1.7+Xt()*.5)}try{const Xt=Zt?gr.slice(0,3).concat([...Ot.slice(Dt),...Ot.slice(0,Dt)].slice(ea.length)):Ot;n.painted.horizontal(Xt,Mt,!0,void 0,_t.slice(1))}catch{}}const h=I0,g=6.15,x=Qo;n.painted.horizontal(_e(h,0,x,-Y0-.26,Y0+.26),ss,!1),J0(n.stucco,h,0,x,-Y0-.3,Y0+.3,ss,g);const{risers:b,rampLength:y,rampAcross:z}=Qe.level,S=(H,it,yt,at)=>{const Mt=_e(h,H,it,yt,at);for(let St=0;St<4;St++){const[_t,Ot]=Mt[St],[Dt,Zt]=Mt[(St+1)%4];n.terra.quad([_t,0,Ot],[_t,C0,Ot],[Dt,C0,Zt],[Dt,0,Zt])}n.terra.horizontal(Mt,0,!1)};S(b[2]+.04,x,-Y0,z[0]),S(Qe.level.rampLength,x,z[0],Y0),S(Be.a0,Be.a1,-Be.hw,Be.hw);const w=C0/b.length;for(let H=0;H<2;H++){const it=b[H];J0(n.painted,h,it,b[H+1],-Y0,z[0],0,(H+1)*w-.03),J0(n.terra,h,it+.04,b[H+1],-Y0,z[0],(H+1)*w-.03,(H+1)*w),J0(n.painted,h,it,it+.04,-Y0,z[0],(H+1)*w-.03,(H+1)*w+.004)}J0(n.painted,h,b[2],b[2]+.04,-Y0,z[0],0,C0+.004);{const H=z[0],it=Y0,yt=rt(h,0,H),at=rt(h,0,it),Mt=rt(h,y,H),St=rt(h,y,it);n.rubber.quad([yt[0],.005,yt[1]],[at[0],.005,at[1]],[St[0],C0,St[1]],[Mt[0],C0,Mt[1]]),n.painted.quad([yt[0],0,yt[1]],[Mt[0],0,Mt[1]],[Mt[0],C0,Mt[1]],[yt[0],.005,yt[1]])}const M=[];M.push($s(h,-.3,Y0+.3,0,g,Y0-.05,1.72,.3)),M.push($s(h,x-.3,Y0+.3,C0-.01,g,1.15,C0+1.42,.32));for(const[H,it]of[[x-.36,x-.3],[x+.02,x+.08]])for(const yt of[-1,1]){const at=yt<0?-Y0:1.15,Mt=yt<0?-1.15:Y0;J0(n.painted,h,H,it,at,Mt,C0+1.37,C0+1.45),n.painted.horizontal(_e(h,H,it,at,Mt),C0+1.37,!1)}for(const H of[-1,1])J0(n.painted,h,x-.36,x+.08,H*1.15-.04,H*1.15+.04,C0+1.37,C0+1.45);for(const H of[-1,1])J0(n.painted,h,-.36,-.28,H*(Y0-.05),H*(Y0+.3),1.67,1.75);const k=Be;J0(n.stucco,h,k.a0,k.a1+.3,-k.hw-.3,-k.hw,0,3.4);const I=(H,it,yt,at,Mt,St,_t)=>{const Ot=Mt>0?Math.min(yt,k.a1-.205):yt;J0(H,h,it,Ot,k.hw-Mt,k.hw-at,St,_t),St>0&&H.horizontal(_e(h,it,Ot,k.hw-Mt,k.hw-at),St,!1)},A=.165;I(n.stucco,k.a0,k.a1+.3,-.3,-A,0,3.4);let q=k.a0;for(const[H,it,yt,at]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Mt=H-it,St=H+it;I(n.stucco,q,Mt,-A,0,0,3.4),I(n.terra,Mt,St,-A,0,0,C0+.04);const _t=new Kn;_t.moveTo(-it,yt),_t.quadraticCurveTo(0,yt+2*at,it,yt),_t.lineTo(it,3.4),_t.lineTo(-it,3.4),_t.closePath();const Ot=new gs(_t,{depth:A,bevelEnabled:!1,curveSegments:16}),[Dt,Zt]=rt(h,H,k.hw);Ot.applyMatrix4(new Ve().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(Dt,0,Zt)),M.push(Ot);for(let Xt=0;Xt<8;Xt++){const i0=1.38+.084*Xt;I(n.ceramic,H-.04,H+.04,-A,-A+.012,i0,i0+.081)}q=St}I(n.painted,11.4,12.16,0,.07,2.52,2.63),I(n.painted,11.36,12.17,0,.1,2.63,2.68),I(n.stucco,q,12.33,-A,0,0,3.4),I(n.stucco,12.71,k.a1+.3,-A,0,0,3.4),I(n.stucco,12.33,12.71,-A,0,0,.82),I(n.stucco,12.33,12.71,-A,0,2.46,3.4),I(n.timberDark,12.33,12.71,-A,-.12,.82,2.46),Vr(n,I,12.52,.38,.85,2.43,.095,!0);const _=o1.opening/2+o1.pierWidth/2,G=.075,T=_-o1.pierWidth/2,E=(T+G)/2,R=C0+2,D=R-C0-.06,j=D/2,W=k.a1;for(const H of[-_,0,_]){const it=H===0?G:o1.pierWidth/2;J0(n.painted,h,W-.13,W+.13,H-it,H+it,C0,R),J0(n.painted,h,W-.17,W+.17,H-it-.04,H+it+.04,R-.055,R)}const L=(H,it,yt,at,Mt,St,_t=h)=>{const Ot=Dt=>{const Zt=Math.abs(Dt),Xt=Zt<at?Zt/at:1+(Zt-at)/(yt-at);return Mt+St*(.74-.26*Math.cos(Xt*Math.PI))};for(const Dt of[!1,!0]){const Zt=new Kn,Xt=Dt?.36:.28;Zt.moveTo(-yt,Dt?Ot(-yt)-.044:Mt);for(let a0=1;a0<=24;a0++){const Kt=yt*(a0/12-1);Zt.lineTo(Kt,Dt?Ot(Kt)-.044:Mt)}for(let a0=24;a0>=0;a0--){const Kt=yt*(a0/12-1);Zt.lineTo(Kt,Ot(Kt)-(Dt?0:.044))}Zt.closePath();const i0=new gs(Zt,{depth:Xt,bevelEnabled:!1}),[t0,j0]=rt(_t,H-Xt/2,it);i0.applyMatrix4(new Ve().makeBasis(new tt(-_t.cx,0,-_t.cz),new tt(0,1,0),new tt(_t.ax,0,_t.az)).setPosition(t0,0,j0)),M.push(i0)}};L(W,0,k.hw,E,R,.16);for(const H of[-1,1]){const it=H*E,yt=(T-G)/2,at=it-.0425,Mt=it+.0425,St=R+.014;J0(n.ironB,h,W-.151,W-.138,at,Mt,St,St+.08),n.ironB.horizontal(_e(h,W-.151,W-.138,at,Mt),St,!1);const _t=(Zt,Xt,i0,t0)=>J0(n.ironB,h,W-Xt,W+Xt,it+Zt-Xt,it+Zt+Xt,C0+i0,C0+t0);for(const Zt of[-1,1]){_t(Zt*(yt-.02),.019,.05,D);const Xt=Zt*(yt-.02)*.63;_t(Xt,.011,.05,j-.042),_t(Xt,.011,j+.042,D);const[i0,t0]=rt(h,W,it+Xt),j0=new Ss(.045,.01,6,16);j0.rotateY(Math.atan2(-h.cz,h.cx)).translate(i0,C0+j,t0),Ye.push(j0),_t(Zt*(yt-.02)*.31,.009,.05,D);for(const a0 of[-1,1]){const Kt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([b0,B0])=>{const[R0,se]=rt(h,W,it+Zt*b0);return new tt(R0,C0+j+a0*B0,se)});Ye.push(new js(new Ds(Kt),14,.007,5,!1))}}_t(0,.01,.05,D);const Ot=it+H*(yt-.02),Dt=it-H*(yt-.055);J0(n.ironB,h,W-.041,W+.029,Dt-.05,Dt+.05,C0+j-.15,C0+j+.025);for(const Zt of[.17,D-.405]){J0(n.ironB,h,W-.031,W+.031,Ot-.049,Ot+.049,C0+Zt,C0+Zt+.045);const[Xt,i0]=rt(h,W-.028,Ot);Ye.push(pn([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Xt,C0+Zt-.02,i0,10))}for(const Zt of[.05,D-.045])J0(n.ironB,h,W-.034,W+.034,it-yt,it+yt,C0+Zt,C0+Zt+.045)}const N=ho,U=C0+2.25;for(const H of[-1,1]){const it=(Mt,St,_t,Ot,Dt,Zt,Xt)=>J0(Mt,h,St,_t,H>0?Ot:-Dt,H>0?Dt:-Ot,Zt,Xt);it(n.stucco,N.a0,N.a1+.3,N.hw,N.hw+.3,0,U),it(n.painted,N.a0,N.a1+.3,N.hw-.04,N.hw+.34,U,U+.07),it(n.painted,N.a0+.3,N.a1-.3,N.path,N.path+.1,C0,C0+.16);const yt=rt(h,H>0?N.a0+.4:N.a1-.4,H*N.hw),at=rt(h,H>0?N.a1-.4:N.a0+.4,H*N.hw);l.push({p:yt,q:at,n:[-h.cx*H,-h.cz*H],top:U+.05});for(let Mt=N.a0+.6;Mt<N.a1-.4;Mt+=.6){const[St,_t]=rt(h,Mt,H*(N.path+N.hw)/2+H*.05);p.push({x:St,z:_t,nx:h.cx*H,nz:h.cz*H,width:N.hw-N.path-.12,lane:"garden",s:Mt})}}for(const H of[-1,1]){const it=(Mt,St,_t,Ot,Dt,Zt,Xt)=>J0(Mt,h,St,_t,H>0?Ot:-Dt,H>0?Dt:-Ot,Zt,Xt);it(n.stucco,k.a0,k.a1+.3,k.hw,k.hw+.3,3.4,6.14),it(n.painted,k.a0,k.a1+.32,k.hw-.025,k.hw+.32,6.14,6.22),it(n.stucco,k.a1+.1,k.a1+.3,k.hw+.3,N.hw,0,6.14),it(n.painted,k.a1+.08,k.a1+.32,k.hw+.32,N.hw,6.14,6.22),it(n.stucco,N.a0,N.a1+.3,N.hw,N.hw+.3,U+.07,6.14),it(n.painted,N.a0,N.a1+.3,N.hw-.025,N.hw+.32,6.14,6.22);const yt=k.a1-(H>0?.98:1.38),at=H>0?3.63:3.82;it(n.timberDark,yt-.44,yt+.44,k.hw-.055,k.hw,at,5.25);for(let Mt=0;Mt<2;Mt++){const St=yt-.395+.405*Mt;it(n.shutterG,St,St+.385,k.hw-.071,k.hw-.055,at+.04,5.21)}it(n.terra,yt-.5,yt+.5,k.hw-.2,k.hw,at-.065,at),n.painted.horizontal(_e(h,yt-.5,yt+.5,H*k.hw,H*(k.hw-.2)),at-.065,!1);for(let Mt=-4;Mt<=4;Mt++)it(n.ironB,yt+Mt*.11-.009,yt+Mt*.11+.009,k.hw-.168,k.hw-.15,at,at+.88);it(n.ironB,yt-.46,yt+.46,k.hw-.18,k.hw-.14,at+.88,at+.915);for(const Mt of[yt-.46,yt+.44])it(n.ironB,Mt,Mt+.02,k.hw-.14,k.hw,at+.88,at+.915)}{const yt=(at,Mt,St,_t,Ot,Dt)=>J0(at,h,27.85-_t,27.85+_t,-.52+Mt,-.52+St,Ot,Dt);for(const at of[-1,1]){const Mt=at*.575;yt(n.painted,Math.min(.99*at,1.54*at),Math.max(.99*at,1.54*at),.14,0,2.56);for(let St=-3;St<=3;St++){const _t=Mt+St*.135;yt(n.ironB,_t-.013,_t+.013,.017,.04,2.3)}for(const St of[.04,2.26])yt(n.ironB,Mt-.415,Mt+.415,.021,St,St+.04);if(at<0)for(let St=0;St<6;St++){const _t=Mt-.405+St*.135;J0(n.timber,h,27.85+.028,27.85+.075,-.52+_t,-.52+_t+.133,0,2.3)}}yt(n.painted,-.16,.16,.14,0,2.3),yt(n.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),J0(n.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),J0(n.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const V=cs.find(H=>H.id==="6265201UF1366N_part2");if(V){const[H,it]=[...V.ring].sort((a0,Kt)=>S0(h,...a0)[0]-S0(h,...Kt)[0]).slice(0,2).sort((a0,Kt)=>S0(h,...a0)[1]-S0(h,...Kt)[1]),yt=it[0]-H[0],at=it[1]-H[1],Mt=Math.hypot(yt,at),St=Mt/2,_t=Z0([(H[0]+it[0])/2,(H[1]+it[1])/2],[at,-yt]),Ot=(a0,Kt,b0,B0,R0,se,O0)=>J0(a0,_t,Kt,b0,B0,R0,se,O0),Dt=2.17,Zt=1.08,Xt=4.22,i0=5.7,t0=6.06,j0=2.2;M.push($s(_t,0,St,0,Xt,Zt,Dt,.32)),Ot(n.stucco,.32,j0,-St,St,Dt+Zt,t0),n.soffit.horizontal(_e(_t,.32,j0,-Zt,Zt),Dt+Zt,!1),Ot(n.painted,0,.32,-St,St,i0,t0),Ot(n.painted,-.035,.32,-.083,.083,Xt,i0),Ot(n.painted,-.055,0,-St,St,i0,i0+.07),Ot(n.painted,-.052,0,-St,St,Xt-.1,Xt),Ot(n.ironB,-.065,0,-.054,.054,3.55,3.92),Ot(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),Ot(n.pane,-.342,-.158,-.092,.092,3.51,3.83),Ot(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),Ot(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const a0 of[-.092,.092])Ot(n.ironB,-.353,-.329,a0-.012,a0+.012,3.51,3.83);for(const a0 of[-1,1]){const Kt=(b0,B0,R0,se,O0,d0,w0)=>Ot(b0,B0,R0,a0>0?se:-O0,a0>0?O0:-se,d0,w0);Kt(n.stucco,.32,j0,Zt,St,0,Dt+Zt),Kt(n.painted,0,.32,St-.16,St,Xt,i0),Kt(n.timberDark,.12,.32,.083,St-.16,Xt,i0);for(let b0=0;b0<3;b0++){const B0=(St-.3)/3,R0=.12+b0*B0;if(b0===2){Kt(n.timberDark,.065,.12,R0,R0+B0-.035,Xt+.06,i0-.065);for(let se=0;se<18;se++){const O0=Xt+.092+.074*se;Kt(n.timber,.043,.065,R0+.023,R0+B0-.058,O0,O0+.042)}}else Kt(n.glass,.1,.12,R0,R0+B0-.035,Xt+.06,i0-.065);b0<2&&Kt(n.timberDark,.085,.1,R0,R0+B0-.035,Xt+.67,Xt+.703)}}for(const a0 of[-1,1]){const Kt=a0<0?-St+.16:.083,b0=a0<0?-.083:St-.16;Ot(n.painted,-.075,.12,Kt,b0,Xt,Xt+.045),n.painted.horizontal(_e(_t,-.075,0,Kt,b0),Xt,!1)}for(let a0=0;a0<16;a0++){const[Kt,b0]=rt(_t,-.589,(a0-7.5)*Mt/16),B0=new Ss(.074,.012,5,9,Math.PI);B0.rotateY(Math.atan2(-_t.cz,_t.cx)).translate(Kt,t0-.081,b0),Ia.push(B0)}Qa(n,{p:it,d:[-_t.cx,-_t.cz],n:[-_t.ax,-_t.az],len:Mt,H:t0},1.7)}J0(n.painted,h,N.a1-.032,N.a1+.232,-1.7,N.hw,U,U+.055),S(N.a0,N.a1+.3,-1.7,N.hw),J0(n.painted,h,N.a1,N.a1+.2,-1.7,N.hw,C0,U),l.push({p:rt(h,k.a0+.2,k.hw),q:rt(h,k.a1-.2,k.hw),n:[-h.cx,-h.cz],top:3.4}),l.push({p:rt(h,k.a1-.2,-k.hw),q:rt(h,k.a0+.2,-k.hw),n:[h.cx,h.cz],top:3.4});const B=[],$=[],O=new F0,Z=new F0,dt=(H,it,yt,at)=>{const[Mt,St]=rt(h,H,it),_t=new tt(-Math.sign(it)*h.cx,0,-Math.sign(it)*h.cz),Ot=new bn().setFromUnitVectors(new tt(0,1,0),_t),Dt=pn([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);B.push(Dt.applyQuaternion(Ot).translate(Mt,C0+yt,St)),B.push(new es(at,14,10).translate(Mt+.045*_t.x,C0+yt,St+.045*_t.z))};for(const{side:H,along:it,width:yt,height:at,bays:Mt}of Ha){const St=(t0,j0,a0,Kt,b0,B0,R0)=>J0(t0,h,j0,a0,H*Y0-Math.max(H*Kt,H*b0),H*Y0-Math.min(H*Kt,H*b0),C0+B0,C0+R0),_t=it-yt/2,Ot=it+yt/2,Dt=6.55,Zt=la/2,Xt=Mt[0]-Zt,i0=Mt[1]+Zt;for(const[t0,j0]of[[0,Xt],[Mt[0]+Zt,_t-.1],[Ot+.1,Mt[1]-Zt],[i0,Dt-.44],[Dt+.44,x]])St(n.painted,t0,j0,-T1-.06,0,-C0,2.65);St(O,Xt,i0,-.025,.016,-.04,An),St(n.painted,_t-.1,Ot+.1,-.3,0,at+.08,2.65),n.painted.horizontal(_e(h,_t-.1,Ot+.1,H*Y0,H*(Y0+.27)),C0+at+.08,!1),St(n.terra,_t-.1,Ot+.1,-.26,-.025,0,An);for(const t0 of Mt){const j0=t0-Zt,a0=t0+Zt,Kt=T1,b0=An;St(n.terra,j0,a0,-Kt-.04,-.025,0,b0);const B0=new Kn;B0.moveTo(-Zt,2.1),B0.quadraticCurveTo(0,2.32,Zt,2.1),B0.lineTo(Zt,2.65),B0.lineTo(-Zt,2.65),B0.closePath();const R0=new gs(B0,{depth:Kt+.05,bevelEnabled:!1,curveSegments:18}),[se,O0]=rt(h,t0,H*Y0+Math.min(H,0)*(Kt+.05));R0.applyMatrix4(new Ve().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(se,C0,O0));const d0=new K0(R0,t.painted);d0.castShadow=d0.receiveShadow=!0,s.add(d0);const w0=H>0&&t0===Mt[1],z0=w0?n.timberDark:n.timber,y0=(T0,G0,N0,ft,At,Nt,p0)=>St(T0,t0+G0,t0+N0,ft-Kt,At-Kt,b0+Nt,b0+p0);y0(n.timberDark,-Zt,Zt,-.07,-.015,0,2.14),y0(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const T0 of[-1,1])y0(n.timberDark,T0*.438-.023,T0*.438+.023,-.016,.036,0,2.045),y0(z0,T0*.373-.036,T0*.373+.036,.007,.026,.02,1.98);for(const T0 of[.02,.82,1.9])y0(z0,-.34,.34,.007,.026,T0,T0+.08);for(let T0=0;T0<6;T0++){const G0=-.33+T0*.11,N0=z0.seed;for(const[ft,At]of[[.1,.82],[.9,1.9]])w0&&(z0.seed=-(At-ft)),y0(z0,G0,G0+.106,.008,.017,ft,At);z0.seed=N0}y0(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const T0 of[-.11,0,.11]){const[G0,N0]=rt(h,t0+T0,H*(Y0+Kt-.034));$.push(new Po(.011,.011,.36,10).translate(G0,C0+b0+1.36,N0));for(const p0 of[1.19,1.53]){const[n0,q0]=rt(h,t0+T0,H*(Y0+Kt-.023));Ye.push(new es(.017,10,6).translate(n0,C0+b0+p0,q0))}const[ft,At]=rt(h,t0,H*(Y0+Kt-.051)),Nt=new bn().setFromUnitVectors(new tt(0,1,0),new tt(h.ax,0,h.az));$.push(new Po(.01,.01,.36,10).applyQuaternion(Nt).translate(ft,C0+b0+1.36+T0,At))}if(dt(t0-.32,H*(Y0+Kt-.025),b0+.86,.03),w0)St(n.terra,t0-.307,t0+.307,-.82,-.203,b0,b0+.004);else{St(n.painted,t0-.37,t0+.37,-.82,-.14,b0,b0+.004);const T0=(G0,N0)=>{const ft=H*(Y0+N0);Z.horizontal(_e(h,G0-.035,G0+.035,ft-.035,ft+.035),C0+b0+.006,!0,(At,Nt)=>{const[p0,n0]=S0(h,At,Nt);return[.5-H*(p0-G0)/.07,.5+H*(n0-ft)/.07]})};for(let G0=0;G0<10;G0++)T0(t0+(G0-4.5)*.073,.18);for(const G0 of[-1,1])for(let N0=1;N0<=8;N0++)T0(t0+G0*.3285,.18+N0*.073)}St(n.coir,t0-.29,t0+.29,-.81,-.22,b0+.004,b0+.019),St(n.painted,j0,j0+.022,-.46,-.38,1.16,1.25)}St(n.timberDark,_t-.1,Ot+.1,-.25,-.19,An,at+.08);for(const t0 of[_t-.1,Ot])St(n.timberDark,t0,t0+.1,-.19,-.135,An,at),St(n.timber,t0+.016,t0+.084,-.135,-.128,An,at);St(n.timberDark,_t-.1,Ot+.1,-.19,-.135,at,at+.08),St(n.timber,_t-.084,Ot+.084,-.135,-.128,at,at+.064);for(const t0 of[_t,it]){const j0=t0+yt/2;St(n.timberDark,t0+.004,j0-.004,-.19,-.16,An+.004,at);for(const[a0,Kt]of[[.12,.79],[.9,at-.1]]){const b0=(R0,se)=>{const O0=t0+.06+R0,d0=j0-.06-R0,w0=a0+R0,z0=Kt-R0,y0=(G0,N0)=>{const[ft,At]=rt(h,G0,H*(Y0+se));return[ft,C0+N0,At]},T0=[y0(O0,w0),y0(d0,w0),y0(d0,z0),y0(O0,z0)];return H===1?T0.reverse():T0};let B0=b0(0,.16);for(const[R0,se]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const O0=b0(R0,se);for(let d0=0;d0<4;++d0){const w0=(d0+1)%4;(R0===.028||R0===.037?n.timber:n.timberDark).quad(B0[d0],B0[w0],O0[w0],O0[d0])}B0=O0}n.timber.quad(B0[0],B0[1],B0[2],B0[3],t0,a0)}}for(const t0 of[-.042,.042])for(const j0 of[.24,.85,1.81]){const[a0,Kt]=rt(h,it+t0,H*(Y0+.154));B.push(pn([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],a0,C0+j0-.03,Kt,10))}dt(it+H*(yt/2-.042),H*(Y0+.16),.85,.021),St(n.painted,Dt-.44,Dt+.44,-.3,0,0,.97),St(n.painted,Dt-.44,Dt+.44,-.3,0,2.08,2.65),n.painted.horizontal(_e(h,Dt-.44,Dt+.44,H*Y0,H*(Y0+.17)),C0+2.08,!1),St(n.terra,Dt-.46,Dt+.46,-.25,.065,.96,1),n.terra.horizontal(_e(h,Dt-.46,Dt+.46,H*Y0,H*(Y0-.065)),C0+.96,!1),St(n.timberDark,Dt-.44,Dt+.44,-.25,-.17,1,2.08),po(n,St,Dt-.44,Dt,1,2.08,-.16,n.timberDark),po(n,St,Dt,Dt+.44,1,2.08,-.16,n.timberDark),St(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const t0 of[5.575,5.876])St(n.painted,t0,t0+.029,0,.019,.17,.45);for(const t0 of[.17,.422])St(n.painted,5.604,5.876,0,.019,t0,t0+.028);for(let t0=0;t0<10;t0++){const j0=.198+.0224*t0;St(n.painted,5.604,5.876,.004,.014,j0,j0+.019)}}const st=new K0(as($),t.ironGreen);st.name="elena-door-grilles",st.castShadow=st.receiveShadow=!0,s.add(st);const kt=new K0(as(B),t.brass);kt.name="elena-brass-knobs",s.add(kt);const Ct=Qe.signs[0],[Ft,m0]=rt(h,Math.min(Ct.along,y-Ct.width/2-.05),Y0);v.push({x:Ft,z:m0,y:C0+Ct.up,nx:-h.cx,nz:-h.cz,text:Ct.text.join(" "),w:Ct.width});const bt=Qe.hatch;J0(n.painted,h,bt.along-bt.width/2,bt.along+bt.width/2,Y0-.025,Y0,bt.up-bt.height/2,bt.up+bt.height/2);const u0=new F0;Oc(n,h,Qe.lantern.along,ss,u0);const[g0,Qt]=rt(h,Qe.lantern.along,0),jt=new K0(pn([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],g0,ss-.386,Qt,16),t.ceramicWhite);jt.name="elena-unlit-globe",s.add(jt);{const H=rt(h,-.3,Y0+.3),it=rt(h,-.3,-Y0-.3),yt=it[0]-H[0],at=it[1]-H[1],Mt=Math.hypot(yt,at),St=[yt/Mt,at/Mt];Qa(n,{p:H,d:St,n:[St[1],-St[0]],len:Mt,H:g})}{const H=ro.gateway,it=H.opening[1],yt=H.thickness/2,at=new Kn;at.moveTo(-it-.16,0),at.lineTo(-it,0),at.lineTo(-it,H.archSpring),at.absellipse(0,H.archSpring,it,H.archCrown-H.archSpring,Math.PI,0,!0,0),at.lineTo(it,0),at.lineTo(it+.16,0),at.lineTo(it+.16,H.top-.13),at.quadraticCurveTo(0,H.top+.13,-it-.16,H.top-.13);const Mt=new gs(at,{depth:H.thickness,bevelEnabled:!1,curveSegments:24});Mt.rotateY(Math.atan2(me.ax,me.az));const[St,_t]=rt(me,-yt,0);Mt.translate(St,0,_t),M.push(Mt);const Ot=new Kn,Dt=H.top-.13;Ot.moveTo(-.98,Dt-.02),Ot.quadraticCurveTo(0,Dt+.27,.98,Dt-.02),Ot.lineTo(.98,Dt+.065),Ot.quadraticCurveTo(0,Dt+.355,-.98,Dt+.065);const Zt=new gs(Ot,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Xt,i0]=rt(me,-.21,0);Zt.rotateY(Math.atan2(me.ax,me.az)).translate(Xt,0,i0),M.push(Zt);for(const[d0,w0,z0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const y0=z0/2;J0(n.ironB,me,d0-y0,d0+y0,w0-y0,w0+y0,0,.004),J0(n.rubber,me,d0-y0+.011,d0+y0-.011,w0-y0+.011,w0+y0-.011,.004,.007),J0(n.ironB,me,d0-.016,d0+.016,w0-.04,w0+.04,.007,.009)}{const d0=it+.146,w0=yt+.005;J0(n.ceramic,me,yt-.001,w0,d0-.11,d0+.11,1.575,1.935);const z0=(y0,T0,G0)=>{const[N0,ft]=rt(me,w0+.002,d0+.081),[At,Nt]=rt(me,w0+.002,d0+.081-T0);n.glass.quad([N0,y0,ft],[At,y0,Nt],[At,y0+G0,Nt],[N0,y0+G0,ft])};z0(1.892,.157,.014);for(const[y0,T0]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])z0(y0,T0,.009),z0(y0-.019,T0*.81,.008);z0(1.611,.169,.009)}{const w0=(G0,N0,ft,At,Nt,p0,n0)=>J0(G0,me,-Nt,-At,-3.182+N0,-3.182+ft,p0,n0);w0(n.painted,-.503,.503,.146,.204,0,2.035),w0(n.ironB,-.405,.405,.201,.21,.025,1.967);const z0=n.timberDark.seed;n.timberDark.seed=15,w0(n.timberDark,-.381,.381,.208,.231,.05,1.928);for(const G0 of[-1,1]){const N0=G0*.346;w0(n.timberDark,N0-.034,N0+.034,.227,.249,.05,1.93);const ft=G0*.447;w0(n.painted,ft-.043,ft+.043,.202,.276,0,2.012)}for(const[G0,N0]of[[.05,.149],[.699,.788],[1.826,1.93]])w0(n.timberDark,-.313,.313,.228,.249,G0,N0);n.timberDark.seed=z0,w0(n.terra,-.429,.429,.188,.359,.004,.041),w0(n.ironB,-.344,-.309,.244,.257,.883,1.014);const[y0,T0]=rt(me,-.278,-3.182-.327);Ye.push(new es(.031,10,8).translate(y0,.969,T0));for(const[G0,N0,ft,At]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Nt=new Kn;Nt.moveTo(-G0,ft),Nt.quadraticCurveTo(0,ft+.154,G0,ft),Nt.lineTo(G0,ft+At),Nt.quadraticCurveTo(0,ft+At+.154,-G0,ft+At),Nt.closePath();const p0=new gs(Nt,{depth:N0+.164,bevelEnabled:!1,curveSegments:18}),[n0,q0]=rt(me,-N0,-3.182);p0.rotateY(Math.atan2(me.ax,me.az)).translate(n0,0,q0),M.push(p0)}w0(n.painted,-.452,.452,.152,.24,1.97,2.084)}for(const d0 of H.points){const w0=S0(me,d0[0],d0[1])[1],z0=Math.sign(w0),y0=(n0,q0,re,xe,ae,L0,W0)=>J0(n0,me,q0,re,Math.min(xe*z0,ae*z0),Math.max(xe*z0,ae*z0),L0,W0);y0(n.stucco,-yt,yt,it+.15,Math.abs(w0),0,H.height),y0(n.painted,-yt-.025,yt+.025,it+.14,Math.abs(w0),1.99,2.06);for(let n0=0;n0<=8;n0++){const q0=-.9+.091*n0,re=n0===0||n0===8?.018:.009;y0(n.ironG,q0-re,q0+re,it-.044,it-.016,.045,1.99)}for(const n0 of[.045,.26,1.01,1.78,1.96])y0(n.ironG,-.92,-.15,it-.05,it,n0,n0+.032);for(const n0 of[.23,1.54])y0(n.ironB,-.22,-.1,it-.06,it+.04,n0,n0+.07);const[T0,G0]=rt(me,.16,z0*1.01),[N0,ft]=rt(me,.16,z0*2.38);if(l.push({p:[T0,G0],q:[N0,ft],n:[-me.ax,-me.az],top:2.42,base:1.65}),z0<0){const n0=ro.walls.find(Ae=>Ae.id==="elena-north-patio-east"),q0=n0.doors[0],{from:re,to:xe}=ro.lane,ae=Z0([me.ox,me.oz],[xe[0]-re[0],xe[1]-re[1]]),L0=S0(ae,q0.at[0],q0.at[1])[0],W0=.87,pe=W0+n0.thickness,fe=8.75,Se=q0.width+.18,Ee=L0-Se/2,be=(Ae,Le,vo,cn,De,ko,Ls)=>J0(Ae,ae,Le,vo,-De,-cn,ko,Ls);be(n.stucco,.12,fe,W0,pe,-.012,n0.height),be(n.painted,.12,fe,W0-.012,pe+.014,n0.height,n0.height+.045),n.painted.horizontal(_e(ae,.12,fe,-W0,.012-W0),n0.height,!1),be(e,.14,fe,.748,W0+.01,-.005,.003);for(const Ae of[L0-Se,L0]){const Le=Ae-q0.width/2,vo=Ae+q0.width/2;be(n.timberDark,Le,vo,W0-.014,W0+.012,0,q0.height);for(let De=0;De<9;De++){const ko=Le+De*q0.width/9;be(n.timberDark,ko+.002,ko+q0.width/9-.002,W0-.023,W0-.014,.018,q0.height)}for(const De of[Le,vo-.055])be(n.timberDark,De,De+.055,W0-.036,W0-.023,.008,q0.height);for(const De of[.015,.74,q0.height-.065])be(n.timberDark,Le+.055,vo-.055,W0-.036,W0-.023,De,De+.058);const cn=Ae<Ee?Le+.08:vo-.08;be(n.ironB,cn-.015,cn+.015,W0-.068,W0-.022,.916,.95),be(n.ironB,cn-.028,cn+.028,W0-.095,W0-.066,.905,.961)}for(const Ae of[Ee-Se,Ee,Ee+Se])be(n.painted,Ae-.09,Ae+.09,W0-.082,W0+.02,0,n0.height+.065);be(n.painted,Ee-Se-.09,Ee+Se+.09,W0-.079,W0+.03,q0.height,n0.height+.065),n.painted.horizontal(_e(ae,Ee-Se-.09,Ee+Se+.09,-W0,.079-W0),q0.height,!1);const Mo=Z0(rt(ae,Ee,-.915),[ae.cx,ae.cz]);L(0,0,Se+.14,Se/2,n0.height+.045,.25,Mo);const Ce=Ee+Se+.27;for(const[Ae,Le,vo]of[[1.64,.105,.16],[1.38,.22,.113]])be(n.ironB,Ce-Le/2,Ce+Le/2,W0-.014,W0+.003,Ae-vo/2,Ae+vo/2),be(n.painted,Ce-Le/2+.012,Ce+Le/2-.012,W0-.018,W0-.014,Ae-vo/2+.012,Ae+vo/2-.012);be(n.painted,Ce-.034,Ce+.034,W0-.025,W0+.002,1.035,1.145),be(n.ironB,Ce-.014,Ce+.014,W0-.034,W0-.025,1.076,1.104);continue}const At=1.36,Nt=2.55,p0=1.62;y0(n.painted,.13,8.75,At,At+.18,0,2.78),y0(n.painted,.13,8.75,At-.025,At+.205,1.87,1.94),y0(n.timberDark,Nt,Nt+p0,At-.03,At,.62,2.02);for(let n0=0;n0<28;n0++)y0(n.timber,Nt,Nt+p0,At-.045,At-.03,.63+n0*.049,.67+n0*.049);y0(n.painted,Nt-.065,Nt+p0+.065,At-.22,At,.51,.6),y0(n.terra,Nt-.08,Nt+p0+.08,At-.24,At,.6,.635);for(let n0=0;n0<=12;n0++){const q0=Nt+p0*n0/12;y0(n.ironG,q0-.011,q0+.011,At-.212,At-.19,.63,2.07)}for(const n0 of[.7,1.46,2.04]){y0(n.ironG,Nt,Nt+p0,At-.22,At-.18,n0,n0+.028);for(const q0 of[Nt,Nt+p0])y0(n.ironG,q0-.012,q0+.012,At-.2,At,n0,n0+.028)}for(const n0 of[1.3,2.2,4.7,5.6,6.5,7.4])y0(n.painted,n0-.4,n0+.4,.79,At,0,.31),y0(n.coir,n0-.36,n0+.36,.84,At-.05,.31,.32)}const t0=br.walls.find(d0=>d0.id==="elena-north-corner-patio-wall");for(let d0=0;d0<2;d0++){const w0=t0.points[d0],z0=t0.points[d0+1],y0=Math.hypot(z0[0]-w0[0],z0[1]-w0[1]),T0=[(z0[0]-w0[0])/y0,(z0[1]-w0[1])/y0],G0=[T0[1],-T0[0]],N0={p:w0,d:T0,n:G0,H:t0.height},ft=yo(N0);ft(n.stucco,d0===1?.012:-.12,y0,-t0.thickness,0,0,t0.height),ft(n.painted,-.14,y0+.14,-t0.thickness-.03,.04,t0.height,t0.height+.065);const At=(Nt,p0=0)=>[w0[0]+Nt*T0[0]+p0*G0[0],w0[1]+Nt*T0[1]+p0*G0[1]];if(d0)wu(n,N0,s,t,f,hr.lamp.out+t0.thickness/2);else{const{centre:Nt,y:p0,tileW:n0,words:q0,gap:re}=hr.sign,[xe,ae]=At(Nt-.04);v.push({x:xe,z:ae,y:p0,nx:G0[0],nz:G0[1],text:q0.join(" "),w:q0.join("").length*n0+2*re});const L0=t0.doors[0],W0=Math.hypot(L0.at[0]-w0[0],L0.at[1]-w0[1]);for(let pe=0;pe<10;pe++){const fe=W0+L0.width*(pe/10-.5);ft(n.timberDark,fe,fe+L0.width/10-.003,0,.046,0,L0.height)}ft(n.ironB,W0-.07,W0-.035,.04,.1,1.07,1.14)}for(const Nt of hr.climbers.filter(p0=>p0.segment===d0))l.push({p:At(Nt.from),q:At(Nt.to),n:G0,top:Nt.base+Nt.height-.17,base:Nt.base,stemAt:d0===0?.36:void 0})}const j0=Xe.doorWidth/2;J0(n.painted,m,-2.5/2,Xe.wallWidth/2,-.09,.09,0,Xe.wallHeight+Xe.rise);const a0=n.painted.seed,Kt=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const d0 of Xe.steps){J0(n.painted,m,-d0.width/2,d0.width/2,d0.front,d0.back,0,d0.top-.02),J0(n.painted,m,-d0.width/2+.001,d0.width/2-.001,d0.front+.002,d0.back-.001,d0.top-.02,d0.top-.003);for(let w0=0;w0<6;w0++){const z0=d0.width*(w0/6-.5);J0(n.terra,m,z0,z0+d0.width/6-.004,d0.front,d0.back-.004,d0.top-.02,d0.top)}}n.painted.seed=a0,n.terra.seed=Kt;{const{height:d0,ring:w0}=Xe.bed,[z0,y0]=Xe.steps,[T0,G0]=S0(m,w0[0][0],w0[0][1]),[N0,ft]=S0(m,...rt(ie,0,.92)),At=y0.width/2,Nt=z0.width/2+.14,p0=-.18/2,n0=(L0,W0)=>rt(m,L0,W0),q0=[n0(At,p0),n0(At,y0.back),n0(At,z0.back),n0(Nt-.003,z0.back),n0(Nt-.003,ft-.003),n0(N0,ft-.003),n0(N0,p0)],re=(L0,W0,pe)=>n.painted.quad([W0[0],pe,W0[1]],[L0[0],pe,L0[1]],[L0[0],d0,L0[1]],[W0[0],d0,W0[1]]);re(q0[1],q0[2],y0.top-.02);for(let L0=2;L0<q0.length-1;L0++)re(q0[L0],q0[L0+1],L0===2?z0.top-.02:-.012);const xe=d0-.06,ae=[n0(Nt+.035,G0+.105),n0(Nt+.035,z0.back+.035),n0(T0+.014,z0.back+.035),n0(T0+.014,p0-.11),n0(N0-.06,p0-.11),n0(N0-.06,G0+.105)];n.painted.horizontal(q0,d0,!0,void 0,[ae]);for(let L0=0;L0<ae.length;L0++)re(ae[L0],ae[(L0+1)%ae.length],xe);n.coir.horizontal(ae,xe)}{const{ring:d0,height:w0}=Xe.eastPlanter,[,,[z0],[,y0],[T0]]=d0.map(([L0,W0])=>S0(m,L0,W0)),[G0,N0,ft]=Xe.steps,At=-N0.width/2,Nt=-.18/2,p0=(L0,W0)=>rt(m,L0,W0),n0=T0+.12,q0=[p0(At,Nt),p0(At,ft.front),p0(At,N0.back-.004),p0(At,G0.back),p0(-G0.width/2,G0.back),p0(z0,G0.back),p0(z0,y0+.03),p0(z0-.009,y0+.009),p0(z0-.03,y0),p0(n0,y0),p0(n0,-1.119),p0(T0-.018,-1.119),p0(T0-.018,Nt),p0(-2.5/2,Nt)],re=(L0,W0,pe)=>{for(let fe=0;fe<pe;fe++){const[Se,Ee]=L0[fe],[be,Mo]=L0[(fe+1)%L0.length],Ce=W0[fe]??-.012;Ce>=w0||n.painted.quad([Se,Ce,Ee],[be,Ce,Mo],[be,w0,Mo],[Se,w0,Ee])}};re(q0,[ft.top,N0.top-.02,N0.top,G0.top-.02],q0.length-1);const xe=[p0(T0+.1,y0+.12),p0(z0,y0+.12),p0(z0,Nt-.09),p0(T0+.1,Nt-.09)];n.painted.horizontal(q0,w0,!0,void 0,[xe]);const ae=w0-.065;re(xe,xe.map(()=>ae),xe.length),n.coir.horizontal(xe,ae)}{const d0=Xe.rise,w0=d0+Xe.doorHeight,z0=j0-.054,y0=z0-.077,T0=n.timberDark,G0=T0.seed,N0=(L0,W0,pe)=>{const[fe,Se]=rt(m,L0,W0);return[fe,pe,Se]},ft=[[d0+.009,d0+.124],[d0+.67,d0+.819],[w0-.168,w0-.079]];J0(T0,m,-j0,j0,-.098,-.086,d0,w0);for(const[L0,W0]of[[ft[0][1],ft[1][0]],[ft[1][1],ft[2][0]]]){const pe=W0-L0,fe=C0+An+.1;T0.seed=-pe;for(let Se=0;Se<4;Se++){const Ee=y0*(Se*.5-1),be=Ee+y0*.5,Mo=(Ae,Le)=>[Se%2?.106-Ae:Ae,fe+(Se<2?Le:pe-Le)],Ce=(Ae,Le,vo,cn,De,ko)=>T0.quadUV(N0(Ae,Le,L0),N0(Ae,Le,W0),N0(cn,De,W0),N0(cn,De,L0),Mo(vo,0),Mo(vo,pe),Mo(ko,pe),Mo(ko,0));Ce(Ee,-.098,0,Ee+.005,-.108,.003),Ce(Ee+.005,-.108,.003,be-.005,-.108,.103),Ce(be-.005,-.108,.103,be,-.098,.106)}}T0.seed=G0;for(const L0 of[-1,1]){const W0=(pe,fe,Se,Ee)=>J0(T0,m,L0>0?pe:-fe,L0>0?fe:-pe,Se,-.097,d0,Ee);W0(y0,z0,-.13,w0-.079),W0(z0+.009,j0,-.125,w0-.046),W0(z0+.017,z0+.032,-.142,w0-.061)}J0(T0,m,-j0,j0,-.125,-.097,w0-.046,w0),J0(T0,m,-z0-.032,z0+.032,-.142,-.097,w0-.061,w0-.046),T0.horizontal(_e(m,-z0-.032,z0+.032,-.142,-.098),w0-.061,!1);for(const[L0,W0]of ft){const pe=(fe,Se,Ee,be)=>T0.quadUV(N0(-y0,Se,fe),N0(-y0,be,Ee),N0(y0,be,Ee),N0(y0,Se,fe),[fe,0],[Ee,0],[Ee,2*y0],[fe,2*y0]);pe(L0,-.098,L0,-.124),pe(L0,-.124,L0+.007,-.13),pe(L0+.007,-.13,W0-.007,-.13),pe(W0-.007,-.13,W0,-.124),pe(W0,-.124,W0,-.098)}const At=-z0+.041,Nt=d0+.81;J0(n.ironB,m,At-.017,At+.017,-.141,-.128,Nt-.126,Nt+.058),J0(n.ironB,m,At-.009,At+.009,-.18,-.139,Nt-.009,Nt+.009),J0(n.ironB,m,At-.012,At+.079,-.184,-.17,Nt-.009,Nt+.009);const[p0,n0]=rt(m,At+.049,-.129),q0=new tt(-m.cx,0,-m.cz),re=new bn().setFromUnitVectors(new tt(0,1,0),q0),xe=pn([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ye.push(xe.applyQuaternion(re).translate(p0,Nt-.091,n0));for(const L0 of[-j0-Xe.frame.width,j0])J0(n.painted,m,L0,L0+Xe.frame.width,-.15,.1,0,2.36);J0(n.painted,m,-j0,j0,-.15,.1,w0,2.36),n.painted.horizontal(_e(m,-j0,j0,-.15,-.125),w0,!1);const ae=(L0,W0,pe,fe,Se)=>{const Ee=Mo=>{const Ce=L0*(Mo/8-1),Ae=.0275*(1+Math.cos(Math.PI*Ce/L0)),Le=(vo,cn)=>{const[De,ko]=rt(m,Ce,vo);return[De,cn+Ae,ko]};return[Le(W0-.06,fe),Le(-W0,fe),Le(-W0,pe),Le(W0-.06,pe)]};let be=Ee(0);n.painted.quad(be[0],be[1],be[2],be[3]);for(let Mo=1;Mo<=16;Mo++){const Ce=Ee(Mo);for(let Ae=Se?0:1;Ae<4;Ae++){const Le=(Ae+1)%4;n.painted.quad(be[Ae],Ce[Ae],Ce[Le],be[Le])}be=Ce}n.painted.quad(be[3],be[2],be[1],be[0])};ae(Xe.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ae(Xe.frame.copingHalfWidth,.205,2.34,2.395,!0)}const b0=br.walls.find(d0=>d0.id==="cervantes-north-garden-wall-west"),[B0,R0]=b0.points,se=Z0(R0,[B0[0]-R0[0],B0[1]-R0[1]]),O0=Math.hypot(B0[0]-R0[0],B0[1]-R0[1]);J0(n.painted,se,0,O0,-.11,.11,0,b0.height+de),J0(n.painted,se,0,O0,-.14,.14,b0.height+de,b0.height+de+.065);for(const d0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:rt(se,d0,-.13),q:rt(se,d0+2.12,-.13),n:[-se.cx,-se.cz],top:2.75,base:1.25});for(const d0 of[-.535,-.175])J0(n.ironB,ie,-1.015,-.665,d0-.175,d0+.175,0,.004),J0(e,ie,-1.004,-.676,d0-.164,d0+.164,.004,.006);Ro.forEach((d0,w0)=>{const z0=de*(w0+1)/Ro.length,[y0,T0,G0,N0]=_e(ie,d0,Ro[w0+1]??_o,.02,.78),ft=(At,Nt,p0=0)=>n.painted.quad([At[0],p0,At[1]],[Nt[0],p0,Nt[1]],[Nt[0],z0,Nt[1]],[At[0],z0,At[1]],0,p0);ft(T0,y0),ft(N0,G0),ft(y0,N0,de*w0/Ro.length),w0===Ro.length-1&&ft(G0,T0),J0(e,ie,d0-.016,d0+.095,.01,.78,z0-.043,z0+.004)})}Lp(n,t,s,v,l);const f0=Je,e0=6.05;J0(n.stucco,f0,fn,Oo,-Pe-.3,-Pe,0,e0),J0(n.stucco,f0,fn,Oo,Pe,Pe+.3,0,e0),J0(n.painted,f0,fn,Oo,-Pe,Pe,vn,vn+.25),J0(n.stucco,f0,fn,Oo,-Pe-.3,Pe+.3,e0-.2,e0),n.soffit.horizontal(_e(f0,fn,Oo,-Pe,Pe),vn,!1),M.push($s(f0,fn-.3,Pe+.3,0,e0,Pe-.1,de+1.48,.3)),M.push($s(f0,Oo-.3,Pe+.3,0,e0,1.1,de+1.73,.3));{const[H,it]=rt(f0,3.4,0);Oc(n,f0,3.4,vn),a.push({x:H,y:vn-.39,z:it}),f.push({x:H,y:vn-.39,z:it,hanging:!0});const yt=rt(f0,fn-.3,-Pe-.3),at=rt(f0,fn-.3,Pe+.3),Mt=at[0]-yt[0],St=at[1]-yt[1],_t=Math.hypot(Mt,St),Ot=[Mt/_t,St/_t];Qa(n,{p:yt,d:Ot,n:[-f0.ax,-f0.az],len:_t,H:e0});const Dt=rt(f0,1.68,Pe-.01);v.push({x:Dt[0],y:de+1.74,z:Dt[1],nx:-f0.cx,nz:-f0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Zt of[-1,1]){const Xt=(i0,t0,j0,a0,Kt,b0,B0)=>J0(i0,f0,t0,j0,Zt*Pe-Math.max(Zt*a0,Zt*Kt),Zt*Pe-Math.min(Zt*a0,Zt*Kt),de+b0,de+B0);Xt(n.painted,fn,7.1,0,.045,0,.14),Xt(n.timberDark,2.24,3.96,0,.084,0,2.3),Xt(n.painted,2.18,4.02,0,.26,0,.095),Xt(n.terra,2.23,3.97,.08,.24,.095,.11);for(const i0 of[2.33,3.11]){Xt(n.timber,i0,i0+.76,.084,.11,.11,2.22);for(const[t0,j0]of[[.2,.86],[.97,2.13]])Xt(n.timberDark,i0+.08,i0+.68,.11,.132,t0,j0),Xt(n.timber,i0+.11,i0+.65,.132,.145,t0+.035,j0-.035)}for(const i0 of[3.02,3.16])Xt(n.ironB,i0,i0+.034,.11,.19,.92,.98);Xt(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let i0=0;i0<18;i0++)Xt(n.timber,5.16,5.88,.035,.056,1.04+.055*i0,1.08+.055*i0);Xt(n.terra,5.08,5.96,0,.13,.96,1)}}{const H=on.find(i0=>i0.id==="miguel-inner"),it=H.pts[H.pts.length-2],yt=H.pts[H.pts.length-1],at=Z0(it,[yt[0]-it[0],yt[1]-it[1]]),Mt=Math.hypot(yt[0]-it[0],yt[1]-it[1]);M.push($s(at,Mt-.6,2.6,0,3.6,.85,de+2,.35));for(const i0 of[-1,1]){const t0=(Kt,b0,B0,R0,se,O0,d0)=>J0(Kt,Ne,b0,B0,i0>0?R0:-se,i0>0?se:-R0,de+O0,de+d0);t0(n.painted,-.36,Uo-.94,1.27,1.55,0,3.4),t0(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Kt of[1.14,1.85]){for(const[b0,B0]of[[.12,.84],[.95,2.15]])t0(n.timber,Kt,Kt+.65,1.18,1.2,b0,B0);t0(n.ironB,Kt+.53,Kt+.58,1.13,1.19,.89,.95)}t0(n.painted,1.03,2.63,1.03,1.265,0,.08);const j0=rt(Ne,Uo-1,i0*.54),a0=rt(Ne,Uo-1,i0*1.7);l.push({p:j0,q:a0,n:[-Ne.ax,-Ne.az],top:3.28,base:2.48})}n.soffit.horizontal(_e(Ne,-.35,Uo,-1.27,1.27),vn,!1),J0(n.painted,Ne,-.35,Uo,-1.4,1.4,vn,vn+.24);for(const i0 of[2.55,7.35])Oc(n,Ne,i0,vn);for(const i0 of[-1,1]){const t0=1.27*i0,j0=Math.min(t0,t0-i0*.05),a0=Math.max(t0,t0-i0*.05);J0(n.timberDark,Ne,6.35,7.26,j0,a0,de,de+2.14);for(let Kt=0;Kt<3;Kt++)J0(n.timber,Ne,6.43,7.18,j0-.02,a0+.02,de+.16+Kt*.63,de+.71+Kt*.63)}M.push($s(Ne,Uo-1.18,1.55,0,4,1.05,de+1.68,.24));const St=rt(at,Mt-.6,2.6),_t=rt(at,Mt-.6,-2.6),Ot=_t[0]-St[0],Dt=_t[1]-St[1],Zt=Math.hypot(Ot,Dt),Xt=[Ot/Zt,Dt/Zt];Qa(n,{p:St,d:Xt,n:[Xt[1],-Xt[0]],len:Zt,H:3.6})}const $t=(H,it)=>{const[yt,at]=S0(ie,H,it);return yt>-.95&&yt<4.3&&at<0},c0=(H,it)=>H2(d,H,it),A0=(H,it)=>Vo(jo[1],H,it,.35)||Vo(jo[2],H,it,.35)||Vo(jo[3],H,it,.35)||Vo(jo[0],H,it,.1);for(const H of on){let it=0;for(let yt=0;yt+1<H.pts.length;yt++){const at=H.pts[yt],Mt=H.pts[yt+1],St=Math.hypot(Mt[0]-at[0],Mt[1]-at[1]),_t=[(Mt[0]-at[0])/St,(Mt[1]-at[1])/St];for(const Ot of[-1,1]){const Dt=[-_t[1]*Ot,_t[0]*Ot],Zt=.3;let Xt=null,i0=null;const t0=a0=>{if(Xt===null)return;const Kt=Xt,b0=a0,B0=at[0]+_t[0]*((Kt+b0)/2)+Dt[0]*(H.hw+.06),R0=at[1]+_t[1]*((Kt+b0)/2)+Dt[1]*(H.hw+.06),se=Fi(B0,R0);if(H.id==="cervantes"&&Ot>0&&(yt===2||yt===1&&Kt>St-1.3)){Xt=null;return}if(H.id==="cervantes"&&yt===1&&Ot<0&&Math.abs(b0-12.6)<.01&&Kt<11.28){const O0=(Nt,p0,n0)=>[at[0]+_t[0]*Nt+Dt[0]*p0,n0,at[1]+_t[1]*Nt+Dt[1]*p0],d0=[[Kt,.75,.87,se+.2],[11.28,.75,.87,se+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Nt,p0,n0,q0])=>[O0(Nt,p0,0),O0(Nt,n0,0),O0(Nt,p0,q0),O0(Nt,n0,q0)]),[w0,z0,y0,T0]=d0[0];n.painted.quad(z0,w0,y0,T0);for(let Nt=1;Nt<d0.length;Nt++){const[p0,n0,q0,re]=d0[Nt-1],[xe,ae,L0,W0]=d0[Nt];n.painted.quad(p0,xe,L0,q0),n.painted.quad(ae,n0,re,W0),n.painted.quad(re,q0,L0,W0)}const[G0,N0,ft,At]=d0[d0.length-1];n.painted.quad(G0,N0,At,ft),Xt=null;return}if(H.id==="cervantes"&&yt===2){const O0=(w0,z0,y0)=>[at[0]+_t[0]*w0+Dt[0]*z0,y0,at[1]+_t[1]*w0+Dt[1]*z0],d0=[Kt,...Kt<_o&&b0>_o?[_o]:[],b0];for(let w0=1;w0<d0.length;w0++){const z0=d0[w0-1],y0=d0[w0],T0=.18+de*Math.min(1,z0/_o),G0=.18+de*Math.min(1,y0/_o),N0=Ot>0?.75:.87,ft=1.62-N0;n.painted.quad(O0(z0,N0,T0),O0(z0,ft,T0),O0(y0,ft,G0),O0(y0,N0,G0)),n.painted.quad(O0(z0,N0,0),O0(z0,N0,T0),O0(y0,N0,G0),O0(y0,N0,0)),n.painted.quad(O0(y0,ft,0),O0(y0,ft,G0),O0(z0,ft,T0),O0(z0,ft,0))}Xt=null;return}n.painted.obox(B0,R0,_t[0],_t[1],b0-Kt,.12,0,se+.2),Xt=null},j0=a0=>{if(i0===null)return;const Kt=i0,b0=a0;if(b0-Kt>.5){const B0=H.front+.13,R0=at[0]+_t[0]*((Kt+b0)/2)+Dt[0]*B0,se=at[1]+_t[1]*((Kt+b0)/2)+Dt[1]*B0,O0=yt===2&&Ot<0&&Math.abs(Kt-4.2)<.01&&b0===St,d0=H.id==="cervantes"&&(O0||ti(R0,se))?Jo([n.stucco.idx,n.painted.idx]):void 0,w0=1.85;n.stucco.obox(R0,se,_t[0],_t[1],b0-Kt,.26,-.02,w0),n.painted.obox(R0,se,_t[0],_t[1],b0-Kt+.02,.32,w0,w0+.06),n.painted.obox(R0,se,_t[0],_t[1],b0-Kt,.2,w0+.06,w0+.12),d0==null||d0();const z0=[at[0]+_t[0]*Kt+Dt[0]*H.front,at[1]+_t[1]*Kt+Dt[1]*H.front],y0=[at[0]+_t[0]*b0+Dt[0]*H.front,at[1]+_t[1]*b0+Dt[1]*H.front];l.push({p:z0,q:y0,n:[-Dt[0],-Dt[1]],top:w0+.1})}i0=null};for(let a0=0;a0<St;a0+=Zt){const Kt=a0+Zt/2,b0=at[0]+_t[0]*Kt+Dt[0]*(H.hw+.06),B0=at[1]+_t[1]*Kt+Dt[1]*(H.hw+.06);let R0=!c0(b0,B0)&&!A0(b0,B0);for(const q0 of on)q0!==H&&ls(q0,b0,B0).d<q0.hw+.1&&(R0=!1);for(const q0 of jo)Vo(q0,b0,B0,.05)&&(R0=!1);b0>le.x0&&b0<le.x1&&B0>le.z0&&B0<le.z1&&(R0=!1);const se=H.id==="pool-link"||H.id==="elena-north"&&Kt<El+8.8,O0=H.id==="cervantes"&&Ot>0&&Math.abs(S0(m,b0,B0)[0])<.72,d0=H===jl||H===qr&&(it+Kt>27.4||it+Kt<(Ot>0?18.6:10)),w0=H.id==="cervantes"&&Ot<0&&$t(b0,B0);(O0||se||d0||w0)&&(R0=!1);const z0=H.id==="cervantes"&&ti(b0,B0);R0&&!z0&&Xt===null&&(Xt=a0),(!R0||z0)&&t0(a0);const y0=at[0]+_t[0]*Kt+Dt[0]*(H.front+.15),T0=at[1]+_t[1]*Kt+Dt[1]*(H.front+.15);let G0=!c0(y0,T0)&&!A0(y0,T0)&&!mi(y0,T0,.3);for(const q0 of on)q0!==H&&ls(q0,y0,T0).d<q0.front+.05&&(G0=!1);Math.hypot(y0+145.08,T0-52.69)<3.3&&(G0=!1),(d0||w0||se||H.id==="elena-north"&&Ot>0&&Kt>33||H.id==="cervantes"&&Ot>0&&it+Kt>12.5)&&(G0=!1),G0&&i0===null&&(i0=a0),G0||j0(a0);const N0=(H.hw+.15+H.front)/2,ft=at[0]+_t[0]*Kt+Dt[0]*N0,At=at[1]+_t[1]*Kt+Dt[1]*N0,[Nt,p0]=S0(ie,ft,At);!(Nt>-.8&&Nt<4.2&&p0<-.7&&p0>-3)&&R0&&!c0(ft,At)&&!mi(ft,At,.1)&&Math.round(Kt/Zt)%2===0&&p.push({x:ft,z:At,nx:Dt[0],nz:Dt[1],width:H.front-H.hw-.2,lane:H.id,s:it+Kt})}t0(St),j0(St)}it+=St}}{const[H,it]=Ts.outline,yt=_t=>H[0]+(_t-H[1])*(it[0]-H[0])/(it[1]-H[1]),at=le.z1,Mt=at+.2,St=[[le.x0,at],[le.x0,Mt],[yt(Mt),Mt],[yt(at),at]];n.painted.horizontal(St,.5),St.forEach(([_t,Ot],Dt)=>{const[Zt,Xt]=St[(Dt+1)%St.length];n.painted.quad([_t,0,Ot],[Zt,0,Xt],[Zt,.5,Xt],[_t,.5,Ot])})}Fp(n),tf(n),nf(s,t);const Vt=(H,it,yt=!0,at="")=>{if(!H.vertexCount)return;const Mt=new K0(H.build(),it);Mt.castShadow=yt,Mt.receiveShadow=!0,Mt.name=at,s.add(Mt)};Vt(O,E0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Vt(u0,E0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:xo},surface:`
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
  vec2 centre = axis*(${Qe.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Vt(r,Bl(),!0,"eva-whitewash"),cu(n),_u(n);const Yt=Ud(n);Yt.seed=3170;for(const[H,it,yt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const at=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Yt.horizontal(at.map(([Mt,St])=>rt(me,-H-St*yt,-3.182+Mt*it)),.005)}Vt(Yt,Od(),!0,"north-pool-north-patios"),Vt(Yc(n,!0),E0({key:"np-awning-blue-stripes",params:{side:xo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Vt(Yc(n),E0({key:"np-awning-grey",params:{side:xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Vt(Yc(n,!1,!0),E0({key:"np-awning-white",params:{side:xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Vt(n.stucco,t.stucco,!0,"stucco"),Vt(n.painted,t.painted,!0,"painted"),Vt(n.glass,t.glass,!1,"glass"),Vt(n.timber,t.timber,!0,"timber"),Vt(n.timberDark,t.timberDark,!0,"timberDark"),Vt(n.ironG,t.ironGreen,!0,"ironG"),Vt(n.ironB,t.ironBlack,!0,"ironB"),Vt(n.terra,t.terracotta,!0,"terra"),Vt(n.eaveClay,t.pot,!0,"eave-course"),Vt(n.roof,t.roof,!0,"roof"),Vt(n.soffit,t.painted,!1,"soffit"),Vt(n.lantern,t.lanternPane,!1,"lantern"),Vt(n.pane,t.lanternPane,!1,"lantern-panes");{const H=new es(.032,12,8);for(const it of a){const yt=new K0(H,t.bulb);yt.position.set(it.x,it.y,it.z),yt.scale.set(1,1.35,1),s.add(yt)}}if(Ye.length){const H=new K0(as(Ye),t.ironBlack);H.castShadow=!0,H.receiveShadow=!0,H.name="lantern-iron",s.add(H)}if(Ia.length){const H=new K0(as(Ia),t.terracotta);H.castShadow=!0,H.receiveShadow=!0,H.name="tile-mouths",s.add(H)}Vt(e,t.junctionStone,!0,"elena-inserts"),Vt(Z,hu(),!1,"elena-lion-border"),Vt(n.ceramic,t.ceramicBlue,!1,"ceramic"),Vt(n.awning,t.awning,!0,"awnings"),Vt(n.shutterG,t.timberGreen,!0,"shutters-green"),Vt(n.coir,t.coir,!1,"doormats"),Vt(n.hose,t.hose,!0,"hose"),Vt(n.rubber,t.rubber,!1,"rubber");for(const[H,it]of M.entries()){const yt=new K0(it,H<2?t.painted:t.stucco);yt.castShadow=!0,yt.receiveShadow=!0,s.add(yt)}return{group:s,masses:d,lanterns:f,climbers:l,beds:p,signs:v,bulbs:a}}function Du(){return{stucco:k2(),stuccoWarm:k2(new P0(1,.97,.92),"stuccoWarm"),painted:vd(),glass:yd(),timber:Z1(new P0(.3,.15,.07),"timber"),timberDark:Z1(new P0(.16,.085,.045),"timberDark"),timberBench:Z1(new P0(.11,.07,.045),"timberBench"),ironGreen:hi(new P0(.035,.085,.055),"ironGreen"),ironBlack:hi(new P0(.018,.018,.02),"ironBlack"),terracotta:wd(),rubber:xd(),roof:bd(),leaves:Ac("leaves",.72),bracts:Ac("bracts",.6),fronds:Ac("fronds",.5),bark:Dr(),palmBark:Dr(new P0(.24,.19,.13),"palmbark"),pot:kd(),ceramicBlue:jr(null,new P0(.55,.62,.78),"ceramicBlue"),ceramicWhite:jr(null,new P0(.8,.8,.76),"ceramicWhite"),coping:zd(),steel:Id(),poolTile:_d(),awning:Md(),lantern:z2(7),lanternPane:Gd(),bulb:z2(55),foliageCore:Pd(),brass:Sd(),lawnLime:E0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:E0({key:"elena-aggregate",surface:Fl+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ie.ox},${ie.oz});
  vec2 axis = vec2(${ie.ax},${ie.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Ro[0]} : (course < 2.5 ? ${Ro[1]} : ${Ro[2]});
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
}`}),lawn:E0({key:"elena-turf",uniforms:{uPoolPlan:{value:ql()}},surface:`
${Tl}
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
}`}),cushion:ga(new P0(.72,.68,.6),"cushion"),lounger:ga(new P0(.75,.74,.72),"loungerframe"),lifeRing:ga(new P0(.75,.12,.06),"lifering"),lifeRingWhite:ga(new P0(.8,.8,.78),"liferingw"),soil:ga(new P0(.12,.08,.05),"soil"),timberGreen:Z1(new P0(.035,.11,.06),"timberGreen"),coir:Td(),hose:ga(new P0(.03,.22,.06),"hose"),soilMound:qd()}}const bi=.104,z1=.287,vh=.066;function ju(){return E0({key:"north-pool-coping",surface:`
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
}`})}function Ru(t,o,e){const{water:s,id:r}=o,n=new F0,a=new F0,f=new F0;f.horizontal(s,sd);const l=s.map(([m,v],i)=>{const[c,d]=s[(i+s.length-1)%s.length],[u,h]=s[(i+1)%s.length],g=Math.hypot(h-d,u-c);return(x,b)=>[m+(h-d)*x/g,b,v-(u-c)*x/g]});let p=0;for(let m=0;m<s.length;m++){const v=(m+1)%s.length,i=l[m],c=l[v],d=p+Math.hypot(s[m][0]-s[v][0],s[m][1]-s[v][1]);a.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[p,-.4],[d,-.4],[d,0],[p,0]);const u=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let h=1;h<u.length;h++){const g=u[h-1],x=u[h];n.quadUV(i(...g),c(...g),c(...x),i(...x),[p,0],[d,0],[d,.03],[p,.03])}p=d}for(const[m,v,i]of[[a,e.poolTile,"mosaic"],[n,r==="north"?ju():e.coping,"coping"],[f,Ad(o),"water"]]){const c=new K0(m.build(),v);c.name=r+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function Wu(){const t=E0({key:"north-pool-steel",uniforms:{uCourtSkyGain:oe.uSkyGain,uCourtSun:oe.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function Cu(t,o,e=t.steel){const s=new uo;s.name="pool-gardens";const r=[];for(const u of o)Ru(s,u,t);const n=[],a=[],f=u=>u.id==="north"?a:n,l=(u,h,g=.022)=>{const x=new Ds(h.map(y=>new tt(...y))),b=new js(x,h.length*7,g,10,!1);return u.push(b),b},p=(u,h,g)=>{if(u===a){const x=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];u.push(new Or(x.map(([b,y])=>new qe(b,y)),24).translate(h,0,g));return}u.push(new Po(.055,.07,.028,16).translate(h,.014,g))};function m(u,h,g,x){const[b,y]=x,z=g[0]-h[0],S=g[1]-h[1],w=Math.hypot(z,S);let M=[];for(const I of[-1,1]){const[A,q]=I<0?h:g,_=b+z*I/2,G=y+S*I/2;p(u,A,q);const T=l(u,[[A,0,q],[A,.59,q],[(A+_)/2,.79,(q+G)/2],[_,.56,G],[_,-.96,G]]);u===a&&I<0&&(M=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:A,z:q,r:.09})}const k=u===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const I of k){let A=b,q=y;if(u===a){const _=M.findIndex(R=>R.y<=I),G=M[_-1],T=M[_],E=G.clone().lerp(T,(I-G.y)/(T.y-G.y));A=E.x+z/2,q=E.z+S/2}u.push(new dn(w,.028,.1).rotateY(-Math.atan2(S,z)).translate(A,I,q))}}for(const u of o)for(const h of u.ladders??[])m(f(u),...h);for(const u of o){const{steps:h}=u;if(!h)continue;const{start:[g,x],forward:[b,y]}=h;for(const z of[-.35,.35]){const S=(M,k)=>[g+M*b-z*y,k,x+M*y+z*b],w=S(-.35,0);p(f(u),w[0],w[2]),l(f(u),[w,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),r.push({x:w[0],z:w[2],r:.08})}}for(const[u,h]of o.flatMap(g=>g.showers??[]))p(n,u,h),l(n,[[u,0,h],[u,1.8,h],[u-.03,1.99,h],[u-.19,2.13,h],[u-.33,2.13,h],[u-.36,2.09,h]],.024),n.push(new Po(.031,.068,.046,20).translate(u-.36,2.07,h)),n.push(new Po(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,h)),r.push({x:u,z:h,r:.07});const v=[],i=[];for(const[u,h]of o.flatMap(g=>g.covers??[]))v.push(new Po(.14,.14,.008,48).translate(u,.004,h)),i.push(new Po(.012,.012,.003,12).translate(u+.08,.009,h));for(const[u,h]of o.flatMap(g=>g.drains??[])){const g=new F0;g.box(u-.19,0,h-.19,u+.19,.006,h+.19),v.push(g.build()),i.push(new Po(.15,.15,.006,48).translate(u,.009,h));for(const x of[.054,.079,.104,.129])n.push(new Ss(x,.004,6,48).rotateX(Math.PI/2).translate(u,.013,h));for(let x=0;x<4;x++)n.push(new dn(.27,.005,.008).rotateY(x*Math.PI/4).translate(u,.014,h));n.push(new Po(.042,.042,.01,24).translate(u,.015,h))}for(const[u,h]of[[v,t.coping],[i,t.ironBlack]]){if(!u.length)continue;const g=new K0(as(u),h);g.receiveShadow=!0,s.add(g)}const c=[],d=[];for(const u of o)for(const[h,g]of u.rings??[]){const{centre:x}=u,b=f(u),y=Math.atan2(x[0]-h,x[1]-g);p(b,h,g),b.push(new Po(.025,.031,1.23,12).translate(h,.615,g));const z=S=>S.translate(0,0,bi).rotateY(y).translate(h,.92,g);b.push(new dn(.042,.04,.21).rotateY(y).translate(h+.08*Math.sin(y),1.135,g+.08*Math.cos(y))),c.push(z(new Ss(z1,.064,14,56)));for(let S=0;S<4;S++)d.push(z(new Ss(z1,vh,14,6,.32).rotateZ(S*Math.PI/2-.16))),d.push(z(new Ss(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));r.push({x:h,z:g,r:.13})}for(const[u,h]of[[n,t.steel],[a,e],[c,t.lifeRing],[d,t.lifeRingWhite]]){if(!u.length)continue;const g=new K0(as(u),h);g.castShadow=g.receiveShadow=!0,s.add(g)}return{group:s,obstacles:r}}const Lu=(is.rings??[]).map(([t,o])=>{const e=Math.atan2(is.centre[0]-t,is.centre[1]-o),s=Math.sin(e),r=Math.cos(e);return{x:t+bi*s,z:o+bi*r,ax:r,az:-s}});function Z2(t,o){const e=vh+.2;for(const s of Lu){const r=t-s.x,n=o-s.z;if(Math.max(Math.abs(r),Math.abs(n))>=z1+e)continue;const a=ao(r*s.ax+n*s.az,-z1,z1),f=r-a*s.ax,l=n-a*s.az,p=Math.hypot(f,l);if(p>=e)continue;if(p===0)return[t,o];const m=(e+1e-6)/p-1;return[t+f*m,o+l*m]}}function Fu(t){const o=Wu(),{group:e,obstacles:s}=Cu(t,[is,Qr],o);Nu({group:e,obstacles:s},t,o);const r=new F0;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])r.box(m,.14,.402,m+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const n=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const v=.159+.038*m,i=u=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([h,g])=>[u,v+n*h-a*g,.4275+a*h+n*g]),c=i(-.481),d=i(.481);for(let u=0;u<4;u++){const h=(u+1)%4;r.quad(c[u],d[u],d[h],c[h])}}const f=E0({key:"north-pump",uniforms:{uApronSun:oe.uSunIntensity},surface:`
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
}`}),l=f.onBeforeCompile;f.onBeforeCompile=function(m,v){l.call(this,m,v),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new K0(r.build(),f);return p.position.set(-171.28,0,19.6),p.rotation.y=X0.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),s.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:s}}function Nu(t,o,e){const s=[],r=(d,u,h,g=0)=>new Po(d,d,h-u,16).translate(0,(u+h)/2,g);s.push(new Po(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Po(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new js(new Ds([new tt(0,.36,.02),new tt(0,.36,.1),new tt(0,.35,.118),new tt(0,.31,.13)]),10,.012,10,!1));const n=new Ss(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new Or([new qe(.05,1.9),new qe(.058,1.9),new qe(.048,1.94),new qe(.026,1.98),new qe(.024,1.98)],20).translate(0,0,.38),f=as([r(.024,.015,2.02),n,r(.024,1.97,2.02,.38),a]),l=r(.052,1.895,1.901,.38);for(const d of to.showers.filter(u=>u.id.startsWith("np-shower-north-"))){const[u,h]=d.at,g=new uo,x=X0.degToRad(d.id==="np-shower-north-w"?-27:27),b=new K0(as([...s,f.clone().rotateY(x)]),e),y=new K0(l.clone().rotateY(x),o.ironBlack);for(const z of[b,y])z.castShadow=z.receiveShadow=!0,g.add(z);g.name=d.id,g.position.set(u,0,h),g.rotation.y=X0.degToRad(d.turn),t.group.add(g),t.obstacles.push({x:u,z:h,r:.085})}const p=to.hatches.find(d=>d.id==="np-east-deck-hatch"),[m,v]=p.size,i=E0({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${m},${v});
  vec2 edge = vec2(${m},${v})*.5-abs(q);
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
}`}),c=new K0(new Mr(m,v).rotateX(-Math.PI/2),i);c.name=p.id,c.rotation.y=X0.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const Vu=`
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
}`,Bu=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function $u(t){const o=new uo;o.name="motes";const e=[];for(const r of t){const n=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const f=new bo;f.setAttribute("position",new Qc(n,3)),f.setAttribute("aSeed",new Qc(a,4));const l=r.a1-r.a0,p=r.c1-r.c0,m=new Ai({vertexShader:Vu,fragmentShader:Bu,uniforms:{uTime:oe.uTime,uSunColor:oe.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ve},uBoxMin:{value:new tt(0,r.y0,0)},uBoxSize:{value:new tt(l,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:a5,depthWrite:!1,transparent:!0}),v=new r5(f,m);v.frustumCulled=!1;const[i,c]=rt(r.f,r.a0,r.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new tt(r.f.ax,0,r.f.az),new tt(0,1,0),new tt(r.f.cx,0,r.f.cz)),v.matrix.setPosition(i,0,c),v.renderOrder=20,o.add(v),e.push(m)}return{group:o,bind:(r,n)=>{const a=r.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(r.shadow.matrix),f.uniforms.uPx.value=n,f.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,f.visible=!!a}}}async function Uu(t,o,e){const s=new uo;s.name="world";const r=Du(),n=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=gd(Rd(Cd)),f=new K0(Uf(Ol),a);f.receiveShadow=!0,f.name="ground",s.add(f);{const D=new bo,j=[[1,Qo,-Y0,.12],[Qe.level.rampLength,Qo,.12,Y0],[Qo,Be.a1,-Be.hw,Be.hw],[ho.a0,ho.a1+.3,-1.7,ho.hw]],W=[],L=[];for(const[V,B,$,O]of j){const Z=W.length/3;for(const[dt,st]of[[V,$],[B,$],[B,O],[V,O]]){const[kt,Ct]=rt(I0,dt,st);W.push(kt,C0,Ct)}L.push(Z,Z+2,Z+1,Z,Z+3,Z+2)}if(D.setAttribute("position",new Ie(W,3)),D.setAttribute("normal",new Ie(W.map((V,B)=>B%3===1?1:0),3)),D.setAttribute("uv",new Ie(new Array(W.length/3*2).fill(0),2)),D.setIndex(L),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let V=0;V<L.length;V+=3)[L[V+1],L[V+2]]=[L[V+2],L[V+1]];D.setIndex(L),D.computeVertexNormals()}const U=new K0(D,a);U.receiveShadow=!0,s.add(U)}await n();const l=new F0,p=(D,j,W,L,N,U,V=U)=>{const B=($,O,Z)=>{const[dt,st]=rt(D,$,O);return[dt,Z,st]};l.quad(B(j,L,U),B(j,N,U),B(W,N,V),B(W,L,V))},m=-1.075;p(ie,0,_o,m,.02,0,de);const[v,i]=rt(ie,0,m),[c,d]=rt(ie,_o,m),u=[-ie.cx,0,-ie.cz];l.tri(l.vertex([v,0,i],u,0,0),l.vertex([c,de,d],u,_o,de),l.vertex([c,0,d],u,_o,0)),Ro.forEach((D,j)=>p(ie,D,Ro[j+1]??_o,.02,.78,de*(j+1)/Ro.length)),s.add(jp(r,a)),s.add(Of(r)),s.add($f(r,a)),s.add(Xf(r,e.foliageDensity)),s.add(ip(r)),s.add(kp(r)),p(ie,_o,pl,-1.12,1.12,de);const h=(D,j=!1)=>{const W=V=>S0(ie,...rt(Je,V,D))[1],L=j?Oo:(-1.12-W(0))/(W(1)-W(0)),[N,U]=rt(Je,L,D);return[N,de+(j?.001:0),U]};l.quad(h(-Pe),h(Pe),h(Pe,!0),h(-Pe,!0)),p(sn,0,ge.end,-.64,ge.across[0],0,.5),ge.risers.forEach((D,j)=>p(sn,D+Hs,ge.risers[j+1]??ge.end,ge.across[0],ge.across[1],.5*(j+1)/ge.risers.length)),s.add(Rp(r));const g=on.find(D=>D.id==="miguel-inner");for(let D=1;D<g.pts.length;D++){const[j,W]=g.pts[D-1],[L,N]=g.pts[D],U=Z0([j,W],[L-j,N-W]);p(U,-.07,Math.hypot(L-j,N-W)+.07,-1.15,1.15,de+5e-4*D)}const x=(D,j)=>{const[W,L]=rt(Ne,-.35,D);if(j)return[W,de+.002,L];const U=(-1.5-S0(co,W,L)[1])/(Ne.ax*co.cx+Ne.az*co.cz);return[W+Ne.ax*U,de,L+Ne.az*U]};l.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Dl.draw(l);const b=new K0(l.build(),a);b.receiveShadow=!0,b.name="cervantes-upper-lane",s.add(b),o(.2,"Raising the walls");const y=Eu(r);y.signs.push(...X5),s.add(y.group),s.add(Tp(r)),s.add(Dd(r,e.foliageDensity,!1)),await n(),o(.45,"Filling the pools");const z=Fu(r);s.add(z.group);const S=Qp(r,y);s.add(S.group),await n();const w=[...z.obstacles,...S.obstacles],M=(D,j)=>{if(Zd(D,j))return!1;const W=Y3(D,j);if(W!==void 0)return W;const[L,N]=S0(I0,D,j);if(L>=Be.a1-.34&&L<=ho.a1&&Math.abs(N)<ho.hw)return!1;const U=L>Qo-.55?1.15:Y0;let V=L>=-1.38&&L<Be.a1-.34&&Math.abs(N)<U-.22;if(ci(L,N,.22)&&(V=!0),L>=0&&L<Be.a1&&Math.abs(N)<Y0&&!V)return!1;for(const bt of on){const u0=ls(bt,D,j);u0.d<=bt.hw-.05&&u0.s>=bt.walk[0]&&u0.s<=bt.walk[1]&&(V=!0)}if(!V)for(const bt of jo)Vo(bt,D,j,-.22)&&(V=!0);!V&&D>le.x0+.25&&D<le.x1&&j>le.z0+.25&&j<le.z1-.25&&(V=!0),!V&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(V=Tr(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98),tp(D,j)&&(V=!0);const[B,$]=S0(C1,D,j);B>=-.56&&B<Us-.22&&Math.abs($)<.31&&(V=!0);const[O,Z]=S0(sn,D,j);if(O>=0&&O<ge.end&&(Z<-.6||Z>ge.across[1])&&Math.abs(Z)<1.4||O>2.4&&O<3.7&&Math.abs(Z)>.61&&Math.abs(Z)<1.4||(V=F5(D,j)||L3(D,j)||h2(D,j)||(U5(D,j)??V),P5(D,j)||!V&&!z5(D,j))||D<-181&&j>9&&j<25.3&&(Te(D,j,I2)||nn(D,j,I2)<.25)||j>89&&j<101&&D<-134&&D>-140&&(Te(D,j,pi)||nn(D,j,pi)<.22))return!1;const[dt,st]=S0(Ne,D,j);if(dt>Uo-1.39&&dt<Uo-.78&&Math.abs(st)>.8&&Math.abs(st)<1.8||dt>-.78&&dt<.1&&Math.abs(st)>.63&&Math.abs(st)<1.9)return!1;const[kt,Ct]=S0(me,D,j);if(kt>-1&&kt<.4&&Math.abs(Ct)>.51&&Math.abs(Ct)<3.9)return!1;const[Ft,m0]=S0(Je,D,j);if(Math.abs(Ft-Oo+.15)<.36&&Math.abs(m0)>.9&&Math.abs(m0)<Pe+.3||Ft>fn-.48&&Ft<fn+.15&&Math.abs(m0)>1.14&&Math.abs(m0)<1.94||ed(D,j,.38)||td(D,j,.38)||Z2(D,j))return!1;for(const bt of w)if(Math.hypot(D-bt.x,j-bt.z)<bt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=au(r,y,e.foliageDensity,(D,j,W)=>mi(D,j,W),S.balls);s.add(k.group);const I=Ld(k.group,r,e.foliageDensity);for(const D of k.obstacles)w.push(D);await n();const A=[];for(const D of y.lanterns.filter(j=>j.hanging)){const j=new c5(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,s.add(j),A.push(j)}const q=[];{const[D,j]=rt(I0,Qo/2,0);q.push([D,j,I0.ax,I0.az,Qo/2,Y0,ss,2.4]);const[W,L]=rt(Je,(Oo+fn)/2,0),[N,U]=rt(Ne,Uo/2,0);q.push([N,U,Ne.ax,Ne.az,Uo/2,1.27,vn,1.5]),q.push([W,L,Je.ax,Je.az,(Oo-fn)/2,Pe,vn,2.2])}Ba("covered passages",q.length,oe.uCoverA.value.length),q.forEach((D,j)=>{oe.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),oe.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const _=q.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Be.a0,j=ho.a1,[W,L]=rt(I0,(D+j)/2,0);_.push({cx:W,cz:L,ax:I0.ax,az:I0.az,halfLen:(j-D)/2,halfWidth:Be.hw+.2,height:3.6,density:.18})}Ba("shaft air boxes",_.length,Oe.air);const G=(D,j)=>{for(const W of q){const L=D-W[0],N=j-W[1],U=L*W[2]+N*W[3],V=-L*W[3]+N*W[2];if(Math.abs(U)<W[4]&&Math.abs(V)<W[5]+.1)return Math.min(1,(W[4]-Math.abs(U))/2)}return 0},T=(D,j)=>{for(const N of $l.mats){const U=D-N.x,V=j-N.z,B=Math.cos(N.angle),$=Math.sin(N.angle);if(Math.abs(B*U+$*V)<N.along&&Math.abs(-$*U+B*V)<N.across)return"pebble"}const[W,L]=S0(I0,D,j);if(ci(W,L)&&Math.abs(L)>Y0)return"tile";if(W>0&&W<1.65&&L>.12&&L<Y0)return"rubber";for(const N of jo)if(Vo(N,D,j)&&N.kind===2)return"glaze";if(h2(D,j)&&xl(D,j)[0]>=.15)return"tile";if(Tr(D,j)||j>85&&D>-139)return"deck";for(const N of on)if(ls(N,D,j).d<N.hw&&N.kind===2)return"glaze";return"tile"},E=$u([{f:I0,a0:.2,a1:Qo,c0:-Y0+.05,c1:Y0-.05,y0:C0+.1,y1:ss-.1,n:1400},{f:I0,a0:Qo,a1:ho.a1,c0:-1.7,c1:ho.hw,y0:C0+.1,y1:3.3,n:1600}]);s.add(E.group),t.add(s),o(1,"Ready");const R=[...k.emitters,{x:li[0],z:li[1],kind:"pool"},{x:ii[0],z:ii[1],kind:"pool"}];return{group:s,sections:I,mats:r,arch:y,walkable:M,slide:Z2,groundY:Fi,surfaceAt:T,coverAt:G,airs:_,lights:A,emitters:R,motes:E}}const Ou=2.1,K2=3.8,Hu=.75;class Yu{constructor(o){x0(this,"x",0);x0(this,"z",0);x0(this,"yaw",0);x0(this,"pitch",0);x0(this,"eye",1.62);x0(this,"y",0);x0(this,"vx",0);x0(this,"vz",0);x0(this,"phase",0);x0(this,"crouchT",0);x0(this,"yawVel",0);x0(this,"dip",0);x0(this,"lastGround",0);x0(this,"onStep",null);x0(this,"speed",0);this.env=o}teleport(o,e,s,r,n){this.x=o,this.z=e,this.yaw=s*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(o,e,s){var S,w,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const n=e.crouch?Hu:e.run?K2:Ou,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),l=Math.cos(this.yaw),p=Math.sin(this.yaw);let m=a*e.move.y+l*e.move.x,v=f*e.move.y+p*e.move.x;const i=Math.hypot(m,v);i>1&&(m/=i,v/=i);const c=m*n,d=v*n,u=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*u),this.vz+=(d-this.vz)*Math.min(1,o*u);const h=this.x,g=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let k=0;k<x;k++){const I=this.vx*o/x,A=this.vz*o/x,q=this.x+I,_=this.z+A;if(this.env.walkable(q,_)){this.x=q,this.z=_;continue}const G=(w=(S=this.env).slide)==null?void 0:w.call(S,q,_);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(q,this.z)?(this.x=q,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const b=Math.hypot(this.x-h,this.z-g);this.speed=o>0?b/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=b*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,s){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,a=Math.min(1,this.speed/K2),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*n*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),p=Math.sin(s*1.6)*.004*n,m=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+m*l,this.y+r+f+p-this.dip*n,this.z+v*l),o.rotation.order="YXZ";const i=X0.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*a;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*n,-this.yaw,i)}}function J2(t,o,e=!1){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);let f=0,l=0,p=0;for(let m=0;m<s;m++){const v=Math.random()*2-1;e?(f=.99765*f+v*.099,l=.963*l+v*.2965,p=.57*p+v*1.0526,a[m]=(f+l+p+v*.1848)*.18):a[m]=v}}return r}function Xu(t,o,e){const s=t.sampleRate,r=t.createBuffer(1,Math.ceil(s*.19),s),n=r.getChannelData(0),a=o.getChannelData(0),f=Math.floor(e*s*.25),l=.96+.08*Math.random(),p=.038+.023*Math.random();function m(x,b,y){const z=Math.floor(x*s),S=[[y?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[w,M,k]of S){const I=Math.random()*Math.PI*2,A=2*Math.PI*w*l/s,q=Math.exp(-1/(s*M)),_=2*q*Math.cos(A);let G=b*k*Math.sin(I-A)/q,T=b*k*Math.sin(I);const E=Math.min(n.length,z+8*M*s);for(let R=z;R<E;R++){n[R]+=T*Math.min(1,(R-z)/(.001*s));const D=_*T-q*q*G;G=T,T=D}}}m(0,1,!0),m(p,.48+.15*Math.random(),!1);let v=0;const i=1-Math.exp(-2*Math.PI*2300/s),c=Math.exp(-1/(s*.009)),d=Math.exp(-1/(s*.018)),u=Math.round((p-.012)*s);let h=.16,g=.092;for(let x=0;x<n.length;x++)v+=i*(a[f+x]-v),n[x]+=v*h*Math.min(1,x/(.0015*s)),h*=c,x>=u&&(n[x]+=v*g*(x-u)/(.018*s),g*=d);return r}function Q2(t,o,e){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);for(let f=0;f<s;f++){const l=f/t.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const f of e){const l=Math.floor((f+n*.0031)*t.sampleRate);l<s&&(a[l]+=.6*(1-f/o))}}return r}class Zu{constructor(o){x0(this,"ctx",null);x0(this,"master");x0(this,"dry");x0(this,"wetIn");x0(this,"wetOut");x0(this,"passageSend");x0(this,"courtSend");x0(this,"noise");x0(this,"pink");x0(this,"tiles",[]);x0(this,"lastTile",0);x0(this,"cicadas",[]);x0(this,"pools");x0(this,"poolGain");x0(this,"poolPanner");x0(this,"outside");x0(this,"nextSong",0);x0(this,"nextVoice",0);x0(this,"birds");x0(this,"whistle");x0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=J2(e,3),this.pink=J2(e,6,!0),this.tiles=Array.from({length:6},(f,l)=>Xu(e,this.noise,l));const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(s).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=Q2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=Q2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=e,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,e,s,r=3,n=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=n,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=s,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const r=o.createGain();r.gain.value=.016;const n=o.createOscillator();n.frequency.value=.07;const a=o.createGain();a.gain.value=.009,n.connect(a).connect(r.gain),n.start(),e.connect(s).connect(r).connect(this.outside)}for(const[e,s,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const n=o.createBiquadFilter();n.type="lowpass",n.frequency.value=750,n.Q.value=-3;const a=o.createGain();a.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/s;const l=o.createGain();l.gain.value=.022,f.connect(l).connect(a.gain);const p=o.createGain();p.gain.value=420,f.connect(p).connect(n.frequency),f.start(),this.loop(this.pink,r).connect(n).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const n=o.createGain();n.gain.value=300,r.connect(n).connect(s.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,s=[];for(const r of o)s.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&s.push(r);for(const r of s.slice(0,7)){const n=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=e.createGain();f.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,l.connect(p).connect(f.gain),l.start();const m=e.createGain();m.gain.value=0;const v=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(a).connect(f).connect(m).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:m,p:v,x:r.x,z:r.z})}}add(o){const e=o.filter(s=>s.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const s=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const n=this.birds.filter(v=>{const i=Math.hypot(o-v.x,e-v.z);return i>5&&i<17}),a=n[Math.floor(Math.random()*n.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const l=.91+Math.random()*.18;let p=s.currentTime+.04;const m=(v,i,c,d,u)=>{const h=s.createOscillator();h.setPeriodicWave(this.whistle);const g=v*(.9+Math.random()*.2);h.frequency.setValueAtTime(i*l,p),h.frequency.exponentialRampToValueAtTime(c*l,p+g*.32),h.frequency.exponentialRampToValueAtTime(d*l,p+g*.86),h.frequency.exponentialRampToValueAtTime(d*l*.92,p+g);const x=s.createGain();x.gain.setValueAtTime(0,p);const b=u*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(b,p+.012),x.gain.exponentialRampToValueAtTime(b*.65,p+g*.62),x.gain.linearRampToValueAtTime(0,p+g),h.connect(x).connect(f),h.start(p),h.stop(p+g),p+=g+.008+Math.random()*.014};if(!r)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),p+=.1;const v=3+Math.floor(Math.random()*4);for(let i=0;i<v;i++){const c=3420-i*95;m(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,s){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,a=r.createBufferSource(),f=r.createGain(),l=(s?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const i=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+i)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,f.gain.value=.54*l,a.connect(f).connect(this.dry),f.connect(this.wetIn),a.start(n);return}a.buffer=this.noise;const p=r.createBiquadFilter(),m=r.createBiquadFilter();let v=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,v=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,v=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,v=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,v=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,v=.06}if(m.type="peaking",m.frequency.value=350,m.gain.value=8,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(.32*l,n+.004),f.gain.exponentialRampToValueAtTime(.001,n+v),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(m).connect(f),f.connect(this.dry),f.connect(this.wetIn),a.start(n,Math.random()*2,v+.02),o==="pebble")for(let i=1;i<3;i++){const c=r.createBufferSource();c.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,n+i*.025),d.gain.linearRampToValueAtTime(.12*l,n+i*.025+.003),d.gain.exponentialRampToValueAtTime(.001,n+i*.025+.04),c.connect(p),c.connect(d).connect(this.dry),c.start(n+i*.025,Math.random()*2,.05)}}update(o,e,s,r,n,a){if(!this.ctx)return;const f=this.ctx,l=f.listener,p=f.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,p,.05),l.positionY.setTargetAtTime(e,p,.05),l.positionZ.setTargetAtTime(s,p,.05),l.forwardX.setTargetAtTime(Math.sin(r),p,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),p,.3),this.cicadas.forEach((i,c)=>{const d=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*d*d*(1-.6*n),p,.5)});let m=1/0,v;for(const i of this.pools){const c=Math.hypot(o-i.x,s-i.z);c<m&&(m=c,v=i)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),p,.4),this.outside.gain.setTargetAtTime(1-n*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,s)}}const gh=Z0([-100.46,74.56],[45.08,-26.42]),vs=(t,o)=>rt(gh,t,o),y4=(t,o)=>S0(gh,t,o),Ku={x0:-125,x1:-46,z0:38,z1:154};function ka(t,o,e,s,r,n,a){const[f,l]=vs(s,r);return{id:t,label:o,photo:"IMG_"+e,x:f,z:l,yaw:n,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const wh=[ka("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ka("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ka("E2B","Eva · bench",2727,38.4,0,235,-20),ka("E2C","Teodoro · inland",2493,0,40,329.6,-15),ka("E2D","Eva · paving",2732,18.8,0,218,-45),ka("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[rr,tl]=nl.find(t=>t.id==="jorge").points,Ju=Z0([rr[0],rr[1]],[tl[0]-rr[0],tl[1]-rr[1]]),f1=(t,o)=>rt(Ju,t,o),Qu={x0:-140,x1:-15,z0:100,z1:198};function za(t,o,e,s,r,n,a,f){const[l,p]=f1(s,r);return{id:t,label:o,photo:"IMG_"+e,x:l,z:p,yaw:n,pitch:a,fov:62,note:f}}const xh=[za("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),za("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),za("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),za("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),za("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),za("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],t4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),e4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],o4={x0:-130,x1:49,z0:90,z1:245},bh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...e4,...t4],$r=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:gt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function n4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?$r[0]:$r.find(e=>e.id===o)??null}function t1(t,o,e,s,r,n,a=n+.3){const f=Z0(o,[s[0]-o[0],s[1]-o[1]]);return{a:t,b:e,frame:f,strip:n,mouth:a,length:S0(f,...s)[0],cross:S0(f,...r)[0]}}const yh=[t1("elena",vs(-24.5,0),"eva",vs(-13,0),vs(-16.9,0),.5),t1("elena",vs(56,0),"eva",vs(47,0),vs(51.4,0),.36),t1("eva",vs(0,76),"jorge",f1(93.415,-2),[-60.1,142.8],.34),t1("jorge",f1(39,0),"coast",f1(39,6),f1(39,2.4),4),t1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],el=.7,s4=.4;function a4(t,o,e){return yh.some(s=>{if(t!==s.a&&t!==s.b)return!1;const[r,n]=S0(s.frame,o,e);return Math.abs(n)>s.strip?!1:t===s.a?r>=0&&r<=s.cross+el:r>=s.cross-el&&r<=s.length})}function r4(t,o,e){for(const s of yh){if(t!==s.a&&t!==s.b)continue;const[r,n]=S0(s.frame,o,e);if(r<0||r>s.length||Math.abs(n)>s.mouth)continue;const a=t===s.a?1:-1;if((r-s.cross)*a<s4)continue;const f=Math.max(-s.strip+.05,Math.min(s.strip-.05,n));return{to:a>0?s.b:s.a,spot:rt(s.frame,r,f),back:rt(s.frame,s.cross-a*.8,f)}}return null}const[cr,ir]=Lh.points,lr=Z0([(cr[0]+ir[0])/2,(cr[1]+ir[1])/2],[ir[1]-cr[1],cr[0]-ir[0]]);function c4(t,o,e,s){if(t!=="coast")return null;const[r,n]=S0(lr,o,e),a=Math.sin(s)*lr.ax-Math.cos(s)*lr.az;return Math.abs(r)>.75||Math.abs(n)>.6||a*-Math.sign(r)<.6?null:rt(lr,-Math.sign(r)*1.1,0)}const ke=t=>document.getElementById(t);function e1(t,o){ke("loader-bar").style.width=Math.round(t*100)+"%",ke("loader-text").textContent=o}function yi(t){const o=ke("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",ke("loader").hidden=!0}const i4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function l4(t,o){if(Vo(jo[1],t,o)||Vo(jo[2],t,o))return"Calle Elena · covered walkway";if(Vo(jo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>le.x0&&t<le.x1&&o>le.z0&&o<le.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(Te(t,o,La)||Te(t,o,Fa))return"Main car park · provisional";if(t>-92&&P1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",s=9;for(const r of on){const n=ls(r,t,o).d;n<s&&(s=n,e=r.name)}return e}const mn={elena:{views:[...qi,...$r],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:wh,bounds:Ku,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:xh,bounds:Qu,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:bh,bounds:o4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function h4(){var N0;v5(),g5();const t=s3(),o=(N0=t.cam)==null?void 0:N0.toUpperCase();let e=["eva","jorge","coast"].find(ft=>mn[ft].views.some(At=>At.id===o))??"elena";const s=()=>mn[e].views[0];Fd();{const ft=new URLSearchParams(location.search);ft.get("el")&&(Ea.el=Number(ft.get("el"))),ft.get("az")&&(Ea.az=Number(ft.get("az")))}Za&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=ke("view"),n=new P2(t.time?{time:t.time}:{});t.quality?n.value.quality=t.quality:Za&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=P2.defaultQuality(!0)),(t.cam||!t.hud)&&(n.value.flashlight=!1);let a;try{a=new S3(r,()=>n.value)}catch(ft){yi("WebGL 2 is required. "+ft.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){yi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const f=a.renderer,l=new Ii,p=new i5(62,16/9,.05,400);l.add(p),e1(.05,"Lighting the sky");const m=new q3(f);l.add(m.dome);const v=new l5(16777215,1);v.castShadow=!0,l.add(v,v.target),a.sun=v;const i=new h5(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),p.add(i,i.target);let c=s().shafts??1,d=s().warm??0;const u={x0:-203,x1:-137,z0:-4,z1:47};let h=!1,g=0;a.viewEV=s().ev??0;let x=f2(n.value.time);const b=()=>mn[e].bounds??(h?u:[void 0,I5,A5][g]),y=()=>{Nd(v,x.dir,zs[n.value.quality].shadowSize,b()),f.shadowMap.needsUpdate=!0},z=()=>g>0&&n.value.time==="golden"?.85:d,S=()=>{oe.uSkyWarm.value=z(),x=f2(n.value.time),v.color.copy(x.colour),v.intensity=oe.uSunIntensity.value,a.sunColor.copy(x.colour).multiplyScalar(oe.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*c,a.flare=n.value.time==="midday"?.5:1,y(),m.refreshEnvironment(l);const ft=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),At=oe.uSunIntensity.value*Math.pow(ft,.6)*.42*(1+.9*oe.uSkyWarm.value);oe.uGroundBounce.value.setRGB(x.colour.r*.4*At,x.colour.g*.26*At,x.colour.b*.17*At)},w=zs[n.value.quality];a.setQuality(w);const M=()=>Math.min(window.devicePixelRatio||1,2),k=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],I=()=>{const[ft,At]=k();a.fit(ft,At,t.w?1:M()),p.aspect=ft/At,p.fov=ft<At?78:62,p.updateProjectionMatrix()};I(),S(),e1(.15,"Building "+mn[e].name),await i4();const q={elena:async()=>{var p0;const ft=Vd().catch(n0=>(console.warn("Miguel banana unavailable",n0),null)),At=await Uu(l,(n0,q0)=>e1(.15+.7*n0,q0),zs[n.value.quality]),Nt=await ft;return Nt&&((p0=At.group.getObjectByName("W1"))==null||p0.add(Nt)),At},eva:async()=>(await dc(async()=>{const{buildEva:ft}=await import("./index-CfG_QE91.js");return{buildEva:ft}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await dc(async()=>{const{buildJorge:ft}=await import("./index-BwUjP_XU.js");return{buildJorge:ft}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await dc(async()=>{const{buildCoast:ft}=await import("./index-D4wxDM6C.js");return{buildCoast:ft}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},_={},G=async ft=>{const At=_[ft];if(At)return At;const Nt=await q[ft](),p0=Nt.walkable;return Nt.walkable=(n0,q0)=>p0(n0,q0)||a4(ft,n0,q0),_[ft]=Nt};let T=await G(e);a.setAirBoxes(T.airs),f.shadowMap.needsUpdate=!0;const E=new Yu({walkable:(ft,At)=>T.walkable(ft,At),groundY:(ft,At)=>T.groundY(ft,At),slide:(ft,At)=>{var Nt;return(Nt=T.slide)==null?void 0:Nt.call(T,ft,At)}});function R(ft=!1){var re;const At=e==="elena"&&(g>0?E.x>-103||E.z<-15:E.x>-95||E.z<-25),Nt=g===2?E.z>22&&E.x>-48:E.z>28&&E.x>-42,p0=At?Nt?2:1:0,n0=h?3:0,q0=e==="elena"&&!At&&E.x>-195-n0&&E.x<-143+n0&&E.z>1-n0&&E.z<37+n0;(p0!==g||q0!==h)&&(h=q0,g=p0,oe.uSkyWarm.value!==z()?S():y()),(re=T.sections)!=null&&re.update(E.x,E.z,ft)&&(f.shadowMap.needsUpdate=!0)}const D=new Zu(T.emitters);D.setEnabled(n.value.sound);let j=mn[e].bounds?mn[e].views.find(ft=>ft.id===o):n3(t.cam)??n4(t.cam)??null;const W=(ft,At=!0)=>{E.teleport(ft.x,ft.z,ft.yaw,ft.pitch,ft.y),R(!0);const Nt=ft.time??"golden";At&&(a.viewEV=ft.ev??0);const p0=ft.sunEl??NaN,n0=ft.sunAz??NaN;At&&(d=ft.warm??0);const q0=At?z():oe.uSkyWarm.value,re=!(Object.is(As.el,p0)&&Object.is(As.az,n0))||q0!==oe.uSkyWarm.value;if(oe.uSkyWarm.value=q0,At&&(c=ft.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*c,As.el=p0,As.az=n0),At&&(!t.time&&n.value.time!==Nt||re)){t.time||(n.value.time=Nt),S();const ae=document.getElementById("s-time");ae&&(ae.value=Nt)}if(a.glareWorld=null,a.glareAmt=0,At&&ft.glare){E.apply(p,0,0),p.updateMatrixWorld();const L0=new tt(ft.glare[0]*2-1,ft.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(L0,11),a.glareAmt=ft.glare[2]}const xe=ke("compare");xe.src="photos-ref/"+ft.photo+".jpg"};W(j??s(),!!j);const L=w5(location.search),N=!!L&&T.walkable(L[0],L[1]);N&&(E.teleport(...L),a.glareWorld=null,a.glareAmt=0,R(!0));for(const ft of document.querySelectorAll(".to-base")){const At=()=>{ft.href=t2(E,(j==null?void 0:j.id)??null)};for(const Nt of["pointerdown","contextmenu","focus","click"])ft.addEventListener(Nt,At)}E.apply(p,0,0),e1(.92,"Compiling shaders"),await f.compileAsync(l,p),e1(1,"Ready"),ke("loader").hidden=!0;let U=t.autostart||!t.hud?"play":"title",B=!!j&&(!t.hud||t.autostart)&&!t.hud;const $=new Set,O={move:new qe,run:!1,crouch:!1,lookDX:0,lookDY:0};let Z=!1,dt=!1;const st={id:-1,x:0,y:0,cx:0,cy:0},kt={id:-1,x:0,y:0};let Ct=!1,Ft=0,m0=0;const bt=.0022,u0=ke("hud"),g0=ke("panel"),Qt=ke("title"),jt=ft=>{const At=ke("toast");At.textContent=ft,At.classList.add("show"),clearTimeout(jt.h),jt.h=window.setTimeout(()=>At.classList.remove("show"),1800)};let f0;const e0=ft=>{U=ft,f0==null||f0.setEnabled(ft==="play"&&t.hud),Qt.hidden=ft!=="title",u0.hidden=ft==="title"||!t.hud,g0.hidden=ft!=="pause",ft!=="play"&&document.pointerLockElement&&document.exitPointerLock()};e0(U),L&&!N&&jt("You can't stand at that spot in Afterlight yet");const $t=()=>{U==="play"&&n.value.sound&&D.start()};window.addEventListener("click",$t),window.addEventListener("pointerdown",$t),window.addEventListener("touchend",$t,{passive:!0});const c0=()=>{if(!(Za||!t.hud))try{const ft=r.requestPointerLock();ft&&typeof ft.catch=="function"&&ft.catch(()=>{})}catch{}};ke("explore").addEventListener("click",()=>{B=!1,e0("play"),c0()});const A0=()=>e0("pause");ke("title-gear").addEventListener("click",A0),ke("btn-pause").addEventListener("click",A0),ke("panel-close").addEventListener("click",()=>e0(Qt.hidden||U!=="title"?"play":"title")),ke("btn-resume").addEventListener("click",()=>{e0("play"),c0()}),ke("btn-restart").addEventListener("click",()=>{W(s()),e0("play"),c0(),jt(mn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&U==="play"&&!Za&&!(f0!=null&&f0.isBusy())&&e0("pause")}),r.addEventListener("click",()=>{U==="play"&&!document.pointerLockElement&&c0()}),window.addEventListener("keydown",ft=>{var At,Nt;f0!=null&&f0.isBusy()||(ft.repeat||$t(),$.add(ft.code),ft.code==="Escape"&&(U==="pause"?(e0("play"),c0()):U==="play"&&e0("pause")),U==="play"&&(ft.code==="KeyF"&&!ft.shiftKey&&(n.set("flashlight",!n.value.flashlight),jt(n.value.flashlight?"Torch on":"Torch off")),ft.code==="KeyF"&&ft.shiftKey&&((Nt=(At=document.documentElement).requestFullscreen)==null||Nt.call(At)),ft.code==="KeyG"&&(n.set("bounce",!n.value.bounce),jt(n.value.bounce?"Bounced light on":"Bounced light off")),ft.code==="KeyC"&&(Z=!Z),ft.code==="KeyP"&&Zt()))}),window.addEventListener("keyup",ft=>$.delete(ft.code)),window.addEventListener("blur",()=>$.clear()),document.addEventListener("mousemove",ft=>{U==="play"&&(document.pointerLockElement===r?(O.lookDX+=ft.movementX*bt,O.lookDY+=ft.movementY*bt):Ct&&(O.lookDX+=(ft.clientX-Ft)*bt*1.4,O.lookDY+=(ft.clientY-m0)*bt*1.4,Ft=ft.clientX,m0=ft.clientY))}),r.addEventListener("mousedown",ft=>{Ct=!0,Ft=ft.clientX,m0=ft.clientY}),window.addEventListener("mouseup",()=>Ct=!1);const Vt=ke("stick"),Yt=Vt.querySelector("i");Vt.addEventListener("touchstart",ft=>{const At=ft.changedTouches[0],Nt=Vt.getBoundingClientRect();st.id=At.identifier,st.cx=Nt.left+Nt.width/2,st.cy=Nt.top+Nt.height/2,st.x=(At.clientX-st.cx)/(Nt.width/2),st.y=(At.clientY-st.cy)/(Nt.height/2),ft.preventDefault()},{passive:!1});const H=ft=>{for(const At of Array.from(ft.changedTouches))if(At.identifier===st.id){const Nt=Vt.getBoundingClientRect();let p0=(At.clientX-st.cx)/(Nt.width/2),n0=(At.clientY-st.cy)/(Nt.height/2);const q0=Math.hypot(p0,n0);q0>1&&(p0/=q0,n0/=q0),st.x=p0,st.y=n0,Yt.style.transform="translate("+p0*34+"px,"+n0*34+"px)"}else At.identifier===kt.id&&(O.lookDX+=(At.clientX-kt.x)*.0048,O.lookDY+=(At.clientY-kt.y)*.0048,kt.x=At.clientX,kt.y=At.clientY);ft.preventDefault()},it=ft=>{for(const At of Array.from(ft.changedTouches))At.identifier===st.id&&(st.id=-1,st.x=st.y=0,Yt.style.transform=""),At.identifier===kt.id&&(kt.id=-1)};r.addEventListener("touchstart",ft=>{if(U!=="play")return;const At=ft.changedTouches[0];kt.id<0&&(kt.id=At.identifier,kt.x=At.clientX,kt.y=At.clientY),ft.preventDefault()},{passive:!1}),window.addEventListener("touchmove",H,{passive:!1}),window.addEventListener("touchend",it),window.addEventListener("touchcancel",it),ke("btn-crouch").addEventListener("click",()=>Z=!Z),ke("btn-run").addEventListener("click",()=>{dt=!dt,ke("btn-run").classList.toggle("on",dt)}),ke("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const yt=[["exposure",ft=>(ft>=0?"+":"")+ft.toFixed(1)+" EV"],["bodycam",ft=>Math.round(ft*100)+"%"],["motion",ft=>Math.round(ft*100)+"%"],["sharpness",ft=>Math.round(ft*100)+"%"]];for(const[ft,At]of yt){const Nt=ke("s-"+ft),p0=ke("o-"+ft);Nt.value=String(n.value[ft]),p0.textContent=At(Number(Nt.value)),Nt.addEventListener("input",()=>{n.set(ft,Number(Nt.value)),p0.textContent=At(Number(Nt.value))})}const at=ke("s-quality"),Mt=()=>at.querySelectorAll("button").forEach(ft=>ft.classList.toggle("on",ft.dataset.q===n.value.quality));Mt(),at.querySelectorAll("button").forEach(ft=>ft.addEventListener("click",()=>{const At=ft.dataset.q;n.set("quality",At),a.setQuality(zs[At]),I(),S(),Mt(),jt(zs[At].label)}));const St=ke("s-time");St.value=n.value.time,St.addEventListener("change",()=>{n.set("time",St.value),S()});const _t=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[ft,At]of _t){const Nt=ke(ft);Nt.checked=!!n.value[At],Nt.addEventListener("change",()=>n.set(At,Nt.checked))}n.on((ft,At)=>{for(const[Nt,p0]of _t)p0===At&&(ke(Nt).checked=!!ft[p0]);At==="sound"&&(D.setEnabled(ft.sound),ft.sound&&D.start())});const Ot=ke("photo-views");for(const ft of[...qi,...$r,...bh,...xh,...wh]){const At=document.createElement("button");At.innerHTML="<b>"+ft.id+"</b>"+ft.label,At.title=ft.note+" ("+ft.photo+")",At.addEventListener("click",()=>{e0("play"),c0();const Nt=Object.keys(mn).find(p0=>mn[p0].views.includes(ft));Nt===e?W(ft):Kt(Nt,()=>W(ft))}),Ot.appendChild(At)}const Dt=ke("t-compare");Dt.addEventListener("change",()=>ke("compare").hidden=!Dt.checked);const Zt=()=>{a.render(l,p,{time:performance.now()/1e3,dt:1/60});const ft=r.toDataURL("image/jpeg",.92),At=document.createElement("a"),Nt=new Date,p0=n0=>String(n0).padStart(2,"0");At.download="villacana-"+Nt.getFullYear()+"-"+p0(Nt.getMonth()+1)+"-"+p0(Nt.getDate())+"T"+p0(Nt.getHours())+"-"+p0(Nt.getMinutes())+"-"+p0(Nt.getSeconds())+".jpg",At.href=ft,At.click(),jt("Still saved")};ke("btn-save").addEventListener("click",Zt),t.hud&&(f0=u5({source:"afterlight",scene:l,camera:p,canvas:r,ignoreObject:m.dome,standing:()=>({position:[E.x,E.y,E.z],view:"first"}),links:()=>({openUrl:new URL(x5(E,(j==null?void 0:j.id)??null),location.href).href,inspectUrl:new URL(t2(E,(j==null?void 0:j.id)??null),location.href).href}),resetInput:()=>{$.clear(),Ct=!1,st.id=kt.id=-1,st.x=st.y=0},draw:()=>a.render(l,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:ft=>{ft&&document.pointerLockElement&&document.exitPointerLock()}}),f0.setEnabled(U==="play")),window.addEventListener("resize",I);const Xt=ke("veil");let i0=!1,t0=0;const j0=ft=>new Promise(At=>setTimeout(At,ft)),a0=async(ft,At)=>{if(!i0){i0=!0,t0=performance.now(),Xt.textContent=ft,Xt.classList.add("on");try{await j0(200),await At()}finally{i0=!1,Xt.classList.remove("on")}}},Kt=(ft,At,Nt)=>a0(_[ft]?"":"Opening "+mn[ft].name,async()=>{let p0;try{const n0=!_[ft];p0=await G(ft),n0&&D.add(p0.emitters)}catch(n0){console.warn("Could not open "+ft,n0),Nt==null||Nt(),jt("Could not open "+mn[ft].name+". Check your connection");return}l.remove(T.group),l.add(p0.group),T=p0,e=ft,j=s(),h=!1,g=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(T.airs),S(),At(),R(!0),E.apply(p,0,0),await f.compileAsync(l,p),f.shadowMap.needsUpdate=!0}),b0=(ft,At)=>E.teleport(ft,At,E.yaw*180/Math.PI,E.pitch*180/Math.PI),B0=()=>{if(i0)return;const ft=r4(e,E.x,E.z);if(ft){Kt(ft.to,()=>b0(...ft.spot),()=>b0(...ft.back));return}const At=c4(e,E.x,E.z,E.yaw);At&&a0("",()=>b0(...At))};let R0=performance.now(),se=0,O0=0,d0=0,w0=0,z0="",y0=0;const T0={camera:p,pipeline:a,scene:l,store:n,player:E,frames:0,fps:0,openPanel:A0,goHero:W,updateSections:R,get world(){return T},get region(){return e},get moving(){return i0},builds:()=>_};window.__pilot=T0;const G0=ft=>{const At=Math.min(.1,(ft-R0)/1e3);if(R0=ft,i0&&Xt.classList.contains("on")&&ft-t0>200){requestAnimationFrame(G0);return}const Nt=ft/1e3;oe.uTime.value=Nt;const p0=n.value;if(oe.uBounce.value+=((p0.bounce?1:0)-oe.uBounce.value)*Math.min(1,At*6),i.intensity=p0.flashlight?14:0,i0)E.speed=0;else if(U==="play"&&!B){const n0=q0=>$.has(q0)?1:0;O.move.set(n0("KeyD")-n0("KeyA")+st.x,n0("KeyW")+n0("ArrowUp")-n0("KeyS")-n0("ArrowDown")-st.y),O.lookDX+=(n0("ArrowRight")-n0("ArrowLeft"))*At*1.8,O.run=$.has("ShiftLeft")||$.has("ShiftRight")||dt||Math.hypot(st.x,st.y)>.95,O.crouch=Z,E.update(At,O,p0.motion),B0()}else U==="title"&&(O.lookDX=Math.sin(Nt*.15)*6e-4,O.lookDY=0,O.move.set(0,0),E.update(At,O,p0.motion));if(O.lookDX=0,O.lookDY=0,E.apply(p,B?0:p0.motion,Nt),R(),m.follow(p),D.update(p.position.x,p.position.y,p.position.z,E.yaw,T.coverAt(E.x,E.z),Nt),U==="play"&&t.hud){const n0=mn[e].place??l4(E.x,E.z);n0!==z0&&(z0=n0,y0=Nt,ke("place").textContent=n0),ke("place").style.opacity=Nt-y0<3.5?"1":"0"}T.motes.group.visible=p0.shafts,T.motes.bind(v,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(l,p,{time:Nt,dt:At}),se++,w0++,d0+=At,d0>1&&(O0=w0/d0,w0=0,d0=0),T0.frames=se,T0.fps=Math.round(O0),requestAnimationFrame(G0)};E.onStep=ft=>D.step(T.surfaceAt(E.x,E.z),ft,O.crouch),requestAnimationFrame(G0)}h4().catch(t=>yi(String(t&&t.message?t.message:t)));export{F0 as M,gh as a,$u as b,Ju as c,f1 as d,_l as e,Cu as f,Du as g,y4 as l,s0 as m,Jr as p,Bt as r,ze as x};
