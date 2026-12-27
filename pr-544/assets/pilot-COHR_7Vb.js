const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CuBlqwFx.js","./materials-Cy0YwTmM.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-DYJOetvk.js","./middle_pool-DKyPv6sb.js","./geom-nXPzhRTs.js","./materials-BGpEM3Zh.js","./slice-buildings--mzz9gK9.js","./main-pool-lawn-BzIN_NMC.js","./silvia-paving-DQKDJ_r4.js","./notes-tool-DK0huFQM.js","./notes-export-DINcO3pR.js","./play-notes-store-Z-gUJkMg.js","./notes-tool-C438SVc1.css","./catalog-DyWs_Yg-.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-Bje6wx09.js","./index-3qmuhAJV.js","./ground_plan_main_pool-uUu88KDH.js","./dali_car_park_details-Chd-RSOi.js"])))=>i.map(i=>d[i]);
var uh=Object.defineProperty;var ph=(t,o,e)=>o in t?uh(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var g0=(t,o,e)=>ph(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as ui,O as ue,P as H0,Q as st,R as k0,S as Do,T as i1,U as B2,s as mh,V as Ie,W as Qo,X as Qn,Y as oo,K as Ea,Z as vh,$ as ta,a0 as Ke,a1 as A1,a2 as ur,a3 as gh,a4 as wh,a5 as pi,a6 as Io,a7 as ea,m as ya,a8 as jn,a9 as mi,n as co,aa as U2,ab as Ze,ac as Ka,ad as xh,ae as bh,af as pt,ag as oa,ah as Ho,ai as eo,aj as vi,ak as oc,al as l1,am as Nc,an as $n,ao as O2,ap as Ln,aq as H2,ar as yh,as as Y2,at as Vc,au as Mh,av as kh,aw as pr,ax as zh,ay as $c,az as Ue,aA as mr,aB as Fn,t as Sh,_ as nc}from"./middle_pool-DKyPv6sb.js";import{C as I0,V as Uo,a as tt,D as Ph,R as gi,H as Lr,B as jo,F as Ge,O as Ih,S as wi,M as X0,b as xi,W as X2,L as b1,c as Ae,d as Ve,U as Bc,e as Ah,f as _h,N as Gh,g as Th,P as Eh,h as qh,i as Dh,j as Y0,I as Yo,k as jh,l as Wh,m as Rh,n as Ch,o as _s,p as Z2,q as K2,r as Lh,s as Fh,t as mo,G as ho,u as _1,v as Ci,w as bi,x as Ss,Q as gn,y as fs,z as Nh,A as Vh,E as yi,J as yo,K as Ls,T as vr,X as Mn,Y as gr,Z as Fr,_ as Li,$ as Xs,a0 as rn,a1 as $h,a2 as Ps,a3 as ps,a4 as J2,a5 as Fi,a6 as Bh,a7 as Uh,a8 as Oh,a9 as Hh,aa as Yh,ab as Xh}from"./materials-Cy0YwTmM.js";import{c as So,d as Bn,a as Co,b as Nr,t as Zh,e as Zs,p as Kh,f as sc,g as ms,l as Ni,h as Jh,i as ar,m as Qh}from"./notes-tool-DK0huFQM.js";import{a as t5}from"./asset-DmZE65Zp.js";import{b as e5}from"./play-notes-store-Z-gUJkMg.js";import{m as o5,r as n5,b as Vi,a as s5}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-DINcO3pR.js";const No={axis:ui.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},me={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ue.end,stoneFrom:ue.across[0]}},$i={along:8*me.ramp.pitch-me.gate,across:2*me.ramp.pitch-(me.ramp.crossPhase+1.5*me.ramp.pitch)},l0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Bi,apron:ac,lane:rc}=No,Q2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Bi.along.map(l0)}));
  vec2 d = p - vec2(${Bi.origin.map(l0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${l0(No.crossing)};
  pitch = apron ? ${l0(ac.pitch)} : ${l0(rc.pitch)};
  edge = (apron ? ${l0(ac.edge)} : ${l0(rc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${l0(No.slot)} : ${l0(No.crossing)}),
              w.y + (apron ? ${l0(ac.crossPhase)} : ${l0(rc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${l0(No.slot)}) < ${l0(No.slotHalfBand)}
      || abs(w.x-${l0(No.crossing)}) < ${l0(No.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ui,ramp:a5,porch:Oi}=me,r5=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${l0(Ui.phase)},0.);
  vec2 landing = (p + vec2(${l0($i.along)},${l0($i.across)}))
                  * (${l0(Ui.pitch)}/${l0(a5.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${l0(Oi.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${l0(Oi.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Vr=`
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
`,Bs=H0(No.axis.origin,No.axis.along),on=(t,o)=>k0(Bs,t,o),fe=(t,o)=>st(Bs,t,o),tl=30,c5=H0(So.foot,[So.toward[0]-So.foot[0],So.toward[1]-So.foot[1]]),Mi=t=>st(c5,tl,-t),$r=on(...Mi(0))[0],qa=[[2,.85],[6.4,.95],[No.slot,.57],[No.crossing,.57],[$r,.6]];function Ma(t){for(let o=1;o<qa.length;o++){const[e,n]=qa[o-1],[s,a]=qa[o];if(t<=s)return n+(a-n)*Math.max(0,(t-e)/(s-e))}return .6}function i5(t,o){const[e,n]=on(t,o);return e>=2&&e<$r&&Math.abs(n)<1.15?Ma(e):void 0}function l5(t,o){const[e,n]=on(t,o);return e>=2.2&&e<$r+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Uc(t,o){const[e,n]=on(t,o);return e<25.6&&Math.abs(n)<2.3}function h5(t,o){const[e,n]=on(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function d5(t,o){const[e,n]=on(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Xo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const vs={x:-170.47,z:63.99,turn:-45,soil:.6};function el(){const t=ui.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const ol=-.54,Jo=t=>t+ol,Mo={x0:-125,x1:36,z0:-86,z1:103},f5={x0:-124,x1:-14,z0:-84,z1:52},u5={x0:-56,x1:36,z0:4,z1:104},[wr,h1]=Do.wall.points,Ja=Math.hypot(h1[0]-wr[0],h1[1]-wr[1]),Bo=H0(h1,[h1[0]-wr[0],h1[1]-wr[1]]);function Be(t,o){return st(Bo,t,-o)}function y1(t,o){const[e,n]=k0(Bo,t,o);return[e,-n]}const cc=i1.frame.origin,Hi=i1.frame.toward,Is=H0(cc,[Hi[0]-cc[0],Hi[1]-cc[1]]);function Xn(t,o){return st(Is,t,o)}function p5(t,o){return k0(Is,t,o)}const Br=t=>{const o=B2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Da=B2.mainParkingRing,xr=Br("picasso"),M1=Br("picasso-beach-lane"),xs=Br("picasso-access"),br=Br("bolivia"),d1=M1[0],yr=M1[M1.length-1],ka=Math.hypot(yr[0]-d1[0],yr[1]-d1[1]),za=H0(d1,[yr[0]-d1[0],yr[1]-d1[1]]);function zn(t,o){return st(za,t,-o)}function nl(t,o){const[e,n]=k0(za,t,o);return[e,-n]}const ja=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Tn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Mr=Do.island.centre,sl=Do.island.radius,Yi=Math.atan2(-Is.cz,-Is.cx),Xi=Math.atan2(-Bo.az,-Bo.ax),[ic,Zi]=Do.centreRow.points,Oc=H0(ic,[Zi[0]-ic[0],Zi[1]-ic[1]]),m5=Math.atan2(Oc.az,Oc.ax),[lc,Ki]=Do.southRow.points,v5=H0(lc,[Ki[0]-lc[0],Ki[1]-lc[1]]),al=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=Xn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Yi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=Xn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Yi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=st(Oc,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:m5+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Xi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Xi,length:3.9,width:1.72,height:1.46,seed:.78}],k1=Bn.centreRowPalms.items.map(t=>t.at),g5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],w5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],x5=Co.parterre.corners,Hc=Qn.mouth.bollard;function xt(t,o){let e=mh(t,o)+ol;const[n,s]=on(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=oo((128-n)/5,0,1);e=e+(-.27-e)*a*oo((4-Math.abs(s))/1.5,0,1)}return e}function b5(t,o){const[e,n]=on(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Mo.x0&&t<=Mo.x1&&o>=Mo.z0&&o<=Mo.z1&&(Ie(t,o,Da)||Ie(t,o,ja)||Ie(t,o,Tn)||Qo(t,o,xs)<=5.5||Qo(t,o,xr)<=7.5||Qo(t,o,M1)<=6.5||Qo(t,o,br)<=6))}function y5(t,o){if(!b5(t,o))return;let e=xt(t,o);const[n,s]=y1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;s>=d&&s<=l&&(e+=.12*oo((27-n)/2.2,0,1))}const[a,r]=nl(t,o);if(a>=0&&a<=ka&&r>=-2.95&&r<=-1.65&&(e+=.12),Ie(t,o,Tn)){const[,d]=k0(v5,t,o);if(d>=1.95&&d<=3.25)e+=.28*oo((d-1.95)/1.3,0,1);else if(d>3.25){const l=oo((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function M5(t,o,e=.28){for(const n of al){const s=t-n.x,a=o-n.z,r=Math.cos(n.angle),d=Math.sin(n.angle),l=s*r+a*d,p=-s*d+a*r;if(Math.abs(l)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function k5(t,o){if(t<Mo.x0||t>Mo.x1||o<Mo.z0||o>Mo.z1)return!1;let e=!1;const[n,s]=on(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&Qo(t,o,xs)<=.85&&(e=!0),!e&&(Ie(t,o,Da)||Ie(t,o,ja))&&(e=!0),!e&&Ie(t,o,Tn)&&(e=!0),!e&&(Qo(t,o,br)<=2.3||Qo(t,o,xr)<=2.75)&&(e=!0);const[a,r]=nl(t,o);if(!e&&a>=-1.5&&a<=ka+2.5&&r>=-2.7&&r<=1.65&&(e=!0),!e)return!1;const[d,l]=y1(t,o);if(d>=-Ja-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[p,x]=p5(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(x-3.2)<.42||Math.hypot(t-Mr[0],o-Mr[1])<sl+.35)return!1;for(const[i,c]of k1)if(Math.hypot(t-i,o-c)<.85)return!1;if(Ie(t,o,g5)||Ie(t,o,w5)||Ie(t,o,x5)||M5(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-i,h=o-c,u=f*Bo.ax+h*Bo.az,v=-f*Bo.az+h*Bo.ax;if(Math.abs(u)<.78+.28&&Math.abs(v)<.56+.28)return!1}return!(Math.hypot(t-Hc[0],o-Hc[1])<.48)}const f1=93.6,Qa=f1-Nr.end,de=-.27,t1=-Nr.across[0],Fs=Nr.risers.map(t=>f1-t),Sa=71.7,Wa=123;function wa(t,o){return o<t1?de*Fs.filter(e=>t>e).length/Fs.length:de*oo((t-Qa)/Nr.end,0,1)}function z5(t,o){const[e,n]=on(t,o);return e>=Sa&&e<=Wa&&Math.abs(n)<=.95?wa(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?de:y5(t,o)}function S5(t,o){const[e,n]=on(t,o);return e>=64&&e<=Wa+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||k5(t,o)}function hc(t,o){const[e,n]=fe(t,o);return{x:e,z:n}}const P5=[[26,-.45,1.5],[29.7,-.45,1.5]],is=H0(Ea.center,Ea.forward),Zn=(t,o)=>st(is,t,o),rl=(t,o)=>k0(is,t,o),{beds:I5,openings:A5,doorway:dc,paving:Yc}=vh,Xc=[...Yc.sections,...P5],Ra=Xc.slice(1).flatMap(([t,o,e],n)=>{const[s,a,r]=Xc[n];return s<t?[{a:s,b:t,l:a,r:o,t:r,s:e}]:[]});function Ji(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=rl(t,o),s=.23;if(e<-7.6||e>Xc.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Ea.opening/2-s;const a=Ra.find(d=>e<=d.b),r=(e-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*r+s&&n<a.t+(a.s-a.t)*r-s}const cl=A5.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],a=H0(o,[n,s]);return{...t,frame:a,mid:Math.hypot(n,s)*t.at}}),no=H0([...me.origin],[...me.along]),Ye=me.end,e1=[0,10,18,20.78,22.212226,23.61,29.5,Ye],Oo=t=>-.88552083*Math.max(0,(t-29.5)/(Ye-29.5)),Wn=(t,o=0)=>st(no,t,o+Oo(t)),fc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(me.gate-me.ramp.end)/13.2];function Pe(t){const o=Math.max(1,e1.findIndex(e=>e>=t));return fc[o-1]+(fc[o]-fc[o-1])*(t-e1[o-1])/(e1[o]-e1[o-1])}function Ur(t,o){const[e,n]=k0(no,t,o);return[e,n-Oo(e)]}function _5(t,o){const[e,n]=Ur(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Ye&&Math.abs(n)<=1)return Pe(e)}function G5(t,o){const[e,n]=Ur(t,o);if(!(e<-.5||e>Ye||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Ye-.45?.61:.77)}const T5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,a])=>st(no,s,a)));function E5(t,o){const[e,n]=k0(no,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const q5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[a,r]=Wn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:a,z:r,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),D5=[{s:11.45,c:-2.34,y:2.29,nx:-no.ax,nz:-no.az},{s:26.68,c:1.04,y:2.03,nx:-no.cx,nz:-no.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[a,r]=st(no,t,o);return{x:a,y:e,z:r,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),o1={x0:-186,x1:-117,z0:10,z1:126},j5={x0:-250,x1:-100,z0:-20,z1:140},W5=36.4552,R5=-5.05,[C5,L5]=Zn(-1.45,0),[F5,N5]=Zn(12,.14),ki=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...q5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...hc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...hc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...hc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:C5,z:L5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:F5,z:N5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function V5(t){if(!t)return null;const o=t.toUpperCase();return ki.find(e=>e.id===o)??null}const us={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},R1={grain:.019,halo:.032,fringe:0,distort:.103},Qi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function $5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const a=t.get(s);return a?Number(a):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in us?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Ua=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function C1(){const t=new Ph(new Uint16Array(4),1,1,1);return t.format=gi,t.type=Lr,t.needsUpdate=!0,t}const ee={uTime:{value:0},uSunDir:{value:new tt(0,1,0)},uSunColor:{value:new I0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new I0(.8,.6,.4)},uSkyZenith:{value:new I0(.1,.2,.4)},uSkyMid:{value:new I0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new I0(1,.5,.2)},uSkyGround:{value:new I0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:C1()},uProbeB:{value:C1()},uProbeC:{value:C1()},uProbeD:{value:C1()},uProbeOrigin:{value:new tt(0,0,0)},uProbeSize:{value:new tt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Uo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Uo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Uo(0,0,-100,1))},uGroundBounce:{value:new I0(.25,.14,.08)},uSkyWarm:{value:0}},zi=new jo;zi.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));zi.setAttribute("uv",new Ge([0,0,2,0,0,2],2));const B5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",G1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,U5=new Ih(-1,1,1,-1,0,1),il=new wi,Si=new X0(zi,void 0);Si.frustumCulled=!1;il.add(Si);function An(t,o,e={}){return new xi({vertexShader:B5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function _n(t,o,e){Si.material=o,t.setRenderTarget(e),t.render(il,U5)}function Rn(t,o,e={}){return new X2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Lr,format:gi,minFilter:b1,magFilter:b1,depthBuffer:!1,generateMipmaps:!1,...e})}const O5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${G1}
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
}`,H5=`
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
}`;class Y5{constructor(o,e){g0(this,"rt");g0(this,"tmp");g0(this,"gtao");g0(this,"blur");g0(this,"frame",0);this.rt=Rn(o,e,{type:Bc}),this.tmp=Rn(o,e,{type:Bc}),this.gtao=An(O5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ve},uProj:{value:new Ve},uRes:{value:new Ae(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=An(H5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Ae(1/o,1/e)},uProjInv:{value:new Ve}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,_n(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),_n(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const X5=`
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
}`,Z5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class K5{constructor(o,e){g0(this,"down",[]);g0(this,"up",[]);g0(this,"downMat");g0(this,"upMat");g0(this,"levels",5);this.downMat=An(X5,{tSrc:{value:null},uTexel:{value:new Ae},uClamp:{value:40}}),this.upMat=An(Z5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Ae},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Rn(o/s,e/s)),this.up.push(Rn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let a=e,r=n,d=s;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/d),_n(o,this.downMat,this.down[g]),a=this.down[g].texture,r=this.down[g].width,d=this.down[g].height;let l=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,x=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/x),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,_n(o,this.upMat,this.up[g]),l=this.up[g].texture,p=this.up[g].width,x=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const J5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${G1}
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
}`,Q5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${G1}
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
}`,t3=`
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
}`;class e3{constructor(o,e){g0(this,"merged");g0(this,"ldr");g0(this,"fxaa");g0(this,"merge");g0(this,"comp");this.merged=Rn(o,e,{generateMipmaps:!0,minFilter:Ah}),this.ldr=Rn(o,e,{type:Bc}),this.fxaa=An(t3,{tSrc:{value:null},uRes:{value:new Ae(o,e)}}),this.merge=An(J5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Ae(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Uo(0,0,0,0)},uGRes:{value:new Ae(o,e)}}),this.comp=An(Q5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Ae(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:R1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:R1.halo},uFringe:{value:R1.fringe},uDistort:{value:R1.distort},uAutoExp:{value:1},uSunUV:{value:new tt},uSunCol:{value:new I0},uFlare:{value:1},uGlare:{value:new tt},uWarm:ee.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,a,r,d,l,p){const x=this.merge.uniforms;x.tDepth.value=d??null,l&&(x.uNear.value=l.near,x.uFar.value=l.far),p&&x.uShaftRes.value.copy(p),x.tColor.value=e,x.tG.value=n,x.tAO.value=s,x.tShaft.value=a,x.tSSR.value=r,x.uAO.value=s?1:0,x.uShaft.value=a?1:0,x.uSSR.value=r?1:0,_n(o,this.merge,this.merged)}finish(o,e,n,s,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=n,r.tExp.value=s,r.tG.value=a.gbuf,r.uCourt.value=a.court,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,_n(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,_n(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const o3=`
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
}`;class n3{constructor(){g0(this,"a",Rn(1,1));g0(this,"b",Rn(1,1));g0(this,"mat");g0(this,"first",1);this.mat=An(o3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Ae(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,a,r){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=r,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(a,.1),d.uFirst.value=this.first,d.uSize.value.set(n,s),this.first=0,_n(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const $e={segments:24,rectangles:8,mats:4,air:4};function Ca(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ca(t){return{value:Array.from({length:t},()=>new Uo(0,0,0,0))}}function L1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function s3(t){const o=L1(t,"section"),e=new Map;let n=0,s=0,a=0;for(const v of o.values()){e.set(v.id,L1(v.lanes,v.id+" lane")),L1(v.rectangles,v.id+" rectangle"),L1(v.mats,v.id+" mat");for(const b of v.lanes){if(b.pts.length<2)throw Error(`Empty lane ${v.id}/${b.id}`);n+=b.pts.length-1}s+=v.rectangles.length,a+=v.mats.length}Ca("lane segments",n,$e.segments),Ca("rectangles",s,$e.rectangles),Ca("mats",a,$e.mats);const r=ca($e.segments),d=ca($e.segments),l=ca($e.rectangles),p=ca($e.rectangles),x=ca($e.rectangles),g=ca($e.mats),i={value:new Uo(0,0,0,0)};let c=0,f=0,h=0;for(const v of o.values()){const b=e.get(v.id);for(const w of[...b.keys()].sort()){const M=b.get(w);let z=0;for(let k=1;k<M.pts.length;k++){const[m,y]=M.pts[k-1],[S,P]=M.pts[k],A=Math.hypot(S-m,P-y);if(!(A>0&&Number.isFinite(A)&&M.hw>0))throw Error(`Invalid segment ${v.id}/${w}/${k-1}`);r.value[c].set(m,y,S,P),d.value[c++].set(M.hw,M.front,z,M.kind),z+=A}}for(const w of v.rectangles)l.value[f].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),p.value[f].set(w.a0,w.a1,w.c0,w.c1),x.value[f++].set(w.kind,w.y,0,0);for(const w of v.mats)g.value[h].set(w.x,w.z,w.along,w.angle),i.value.setComponent(h++,w.across)}function u(v,b,w){var z,k;const M=(k=(z=e.get(v))==null?void 0:z.get(b))==null?void 0:k.pts;if(!(M!=null&&M[w])||!M[w+1])throw Error(`Missing paving axis ${v}/${b}/${w}`);return{value:new Uo(...M[w],...M[w+1])}}return{segment:u,uniforms:{uLaneA:r,uLaneB:d,uRectA:l,uRectB:p,uRectC:x,uMatA:g,uMatAcross:i}}}const a3=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${$e.air}]; uniform vec4 uAirB[${$e.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${G1}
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
  for (int i = 0; i < ${$e.air}; i++) {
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
  for (int i = 0; i < ${$e.air}; i++) {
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
}`;class r3{constructor(o,e,n,s){g0(this,"rt");g0(this,"mat");g0(this,"frame",0);g0(this,"invVP",new Ve);Ca("shaft air boxes",s.length,$e.air),this.rt=Rn(o,e);const a=Array.from({length:$e.air},()=>new Uo),r=Array.from({length:$e.air},()=>new Uo);s.forEach((d,l)=>{a[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),r[l].set(d.ax,d.az,d.density,d.height)}),this.mat=An(a3,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ve},uCam:{value:new tt},uSunDir:{value:new tt},uSunColor:{value:new I0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a,r){const d=s.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=d.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=r,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,_n(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const c3=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${G1}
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
}`;class i3{constructor(o,e,n){g0(this,"rt");g0(this,"mat");g0(this,"frame",0);this.rt=Rn(o,e),this.mat=An(c3,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ve},uProjInv:{value:new Ve},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a){const r=this.mat.uniforms;r.tColor.value=n,r.tDepth.value=s,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,_n(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const l3=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class h3{constructor(o,e){g0(this,"renderer");g0(this,"sceneRT");g0(this,"width",2);g0(this,"height",2);g0(this,"preset",us.balanced);g0(this,"caps");g0(this,"ao",null);g0(this,"shafts",null);g0(this,"ssr",null);g0(this,"bloom");g0(this,"exposure",new n3);g0(this,"comp");g0(this,"debugMat",An(l3,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));g0(this,"airs",[]);g0(this,"sun",null);g0(this,"sunColor",new I0(1,1,1));g0(this,"shaftGain",1);g0(this,"flare",1);g0(this,"glareWorld",null);g0(this,"glareAmt",0);g0(this,"glareV",new tt);g0(this,"hazeDensity",.03);g0(this,"hazeScale",1.1);g0(this,"preRender",[]);g0(this,"debug",null);g0(this,"fixedExposure",null);g0(this,"viewEV",0);g0(this,"sunUV",new tt);g0(this,"sunTmp",new tt);g0(this,"camera",null);g0(this,"shaftResV",new Ae(1,1));this.settings=e;const n=new _h({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Gh,n.outputColorSpace=Th,n.shadowMap.enabled=!0,n.shadowMap.type=Eh,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=ee.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let a=o*n,r=e*n;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(a*r)))*s;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var p,x,g,i;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(p=this.sceneRT)==null||p.dispose();const a=new qh(o,e);a.type=Dh,this.sceneRT=new X2(o,e,{type:Lr,format:gi,count:2,samples:s,minFilter:b1,magFilter:b1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((x=this.ao)==null||x.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=r(n.gtao==="half"?.5:1);this.ao=new Y5(c,f)}(g=this.shafts)==null||g.dispose();const[d,l]=r(n.rayScale);if(this.shafts=new r3(d,l,n.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=r(n.ssr==="half"?.5:1);this.ssr=new i3(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new K5(o,e),this.comp?this.comp.resize(o,e):this.comp=new e3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,a=this.settings();for(const i of this.preRender)i(s,o,e);this.camera=e,ee.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const r=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&a.ao&&(this.ao.render(s,e,r,l),p=this.ao.rt.texture);let x=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,e,r,this.sun,this.sunColor,this.shaftGain)&&(x=this.shafts.rt.texture);let g=null;this.ssr&&a.reflections&&(this.ssr.render(s,e,d,r,l),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,d,l,p,x,g,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,e,n){var d;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let p=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(p=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(p=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(p=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(p=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(p=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(p=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(p=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=p,_n(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),p=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new tt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&this.sunUV.set(p.x*.5+.5,p.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),p=this.glareWorld.clone().sub(this.camera.position),x=new tt(0,0,-1).applyQuaternion(this.camera.quaternion);p.dot(x)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const a=(d=this.camera)==null?void 0:d.position,r=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Y0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:r,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const g of this.preRender)g(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,e,a,d),l=this.ao.rt.texture);let p=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let x=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,r,a,d),x=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,r,d,l,p,x,a,e,this.shaftRes()),this.comp.merged.texture}}const En=Math.PI/180;function d3(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*En,d=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*En,l=(23.439-4e-7*s)*En,p=Math.asin(Math.sin(l)*Math.sin(d)),x=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),i=((280.46061837+360.98564736629*s)%360+e)*En-x,c=o*En,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(i),h=Math.asin(f),u=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:h/En,azimuth:(u/En%360+360)%360}}function f3(t){const o=t.elevation*En,e=t.azimuth*En;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function u3(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*En)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const p3={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Pa={el:NaN,az:NaN},gs={el:NaN,az:NaN};function t2(t){const o=p3[t],e=d3(new Date(o.when),W5,R5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(gs.el)&&Number.isFinite(gs.az)&&(e.elevation=gs.el,e.azimuth=gs.az),Number.isFinite(Pa.el)&&(e.elevation=Pa.el),Number.isFinite(Pa.az)&&(e.azimuth=Pa.az);const n=f3(e),s=new tt(n[0],n[1],n[2]).normalize(),a=u3(t==="golden"?Math.min(e.elevation,ee.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new I0(a[0],a[1],a[2]);return ee.uSunDir.value.copy(s),ee.uSunColor.value.copy(r),ee.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),ee.uSkyHorizon.value.setRGB(...o.horizon),ee.uSkyMid.value.setRGB(...o.mid),ee.uSkyZenith.value.setRGB(...o.zenith),ee.uSkyGlow.value.setRGB(...o.glow),ee.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:r}}const m3=`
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
}`,v3=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,e2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${m3}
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
}`;function o2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?e2:e2.replace("layout(location = 1) out highp vec4 gNormal;","");return new xi({vertexShader:v3,fragmentShader:n,defines:e,uniforms:{uSunDir:ee.uSunDir,uSunColor:ee.uSunColor,uSkyHorizon:ee.uSkyHorizon,uSkyMid:ee.uSkyMid,uSkyGain:t?ee.uSkyGain:{value:1},uExpTex:ee.uExpTex,uSkyZenith:ee.uSkyZenith,uSkyGlow:ee.uSkyGlow,uSkyGround:ee.uSkyGround,uSkyWarm:ee.uSkyWarm,uDisc:{value:60}},side:Ch,depthWrite:!1,depthTest:!1,toneMapped:!1})}class g3{constructor(o){g0(this,"dome");g0(this,"cubeRT");g0(this,"cubeCam");g0(this,"capScene",new wi);g0(this,"pmrem");g0(this,"envRT",null);this.renderer=o;const e=new Yo(1,3);this.dome=new X0(e,o2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new X0(e,o2(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new jh(128,{type:Lr,generateMipmaps:!1}),this.cubeCam=new Wh(.1,10,this.cubeRT),this.pmrem=new Rh(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class R0{constructor(){g0(this,"pos",[]);g0(this,"nor",[]);g0(this,"uv",[]);g0(this,"idx",[]);g0(this,"seeds",[]);g0(this,"seed",0);g0(this,"extra",{});g0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],p=a&&a[d]?a[d]:new Array(l).fill(0);for(let x=0;x<l;x++)this.extra[d].push(p[x])}return r}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,a=0,r=0,d){const l=Fa(o,e,s),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),x=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),g=this.vertex(o,l,a,r,d),i=this.vertex(e,l,a+p,r,d),c=this.vertex(n,l,a+p,r+x,d),f=this.vertex(s,l,a,r+x,d);this.tri(g,i,c),this.tri(g,c,f)}quadUV(o,e,n,s,a,r,d,l){const p=Fa(o,e,s),x=this.vertex(o,p,a[0],a[1]),g=this.vertex(e,p,r[0],r[1]),i=this.vertex(n,p,d[0],d[1]),c=this.vertex(s,p,l[0],l[1]);this.tri(x,g,i),this.tri(x,i,c)}box(o,e,n,s,a,r){this.quad([o,e,r],[s,e,r],[s,a,r],[o,a,r],o,e),this.quad([s,e,n],[o,e,n],[o,a,n],[s,a,n],-s,e),this.quad([s,e,r],[s,e,n],[s,a,n],[s,a,r],r,e),this.quad([o,e,n],[o,e,r],[o,a,r],[o,a,n],-n,e),this.quad([o,a,r],[s,a,r],[s,a,n],[o,a,n],o,-r),this.quad([o,e,n],[s,e,n],[s,e,r],[o,e,r],o,n)}obox(o,e,n,s,a,r,d,l){const p=-s,x=n,g=a/2,i=r/2,c=(w,M)=>[o+n*w+p*M,e+s*w+x*M],f=c(-g,-i),h=c(g,-i),u=c(g,i),v=c(-g,i),b=(w,M)=>this.quad([w[0],d,w[1]],[M[0],d,M[1]],[M[0],l,M[1]],[w[0],l,w[1]],0,d);b(h,f),b(u,h),b(v,u),b(f,v),this.quad([f[0],l,f[1]],[v[0],l,v[1]],[u[0],l,u[1]],[h[0],l,h[1]],0,0)}horizontal(o,e,n=!0,s,a=[]){const r=[...o];for(const i of a)r.push(...i);const d=o.map(i=>new Ae(i[0],i[1])),l=a.map(i=>i.map(c=>new Ae(c[0],c[1]))),p=_s.triangulateShape(d,l),x=n?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const i of r){const c=s?s(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],x,c[0],c[1])}for(const i of p){const c=r[i[0]],f=r[i[1]],h=r[i[2]];(f[0]-c[0])*(h[1]-c[1])-(f[1]-c[1])*(h[0]-c[0])<0===n?this.tri(g+i[0],g+i[1],g+i[2]):this.tri(g+i[0],g+i[2],g+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new jo;o.setAttribute("position",new Ge(this.pos,3)),o.setAttribute("normal",new Ge(this.nor,3)),o.setAttribute("uv",new Ge(this.uv,2)),o.setAttribute("aSeed",new Ge(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ge(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Z2(this.idx,1):new K2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Fa(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],a=o[2]-t[2],r=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let p=s*l-a*d,x=a*r-n*l,g=n*d-s*r;const i=Math.hypot(p,x,g)||1;return p/=i,x/=i,g/=i,[p,x,g]}const w3=`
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
`,x3=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Pi(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=Ke.awnings.find(c=>c.id===e),s=A1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[a,r]=t?[...n.wall].reverse():n.wall,d=r[0]-a[0],l=r[1]-a[1],p=Math.hypot(d,l),x=s+n.height+n.drop,g=t||o?n.depth:Math.min(1.85,n.depth),i=x-n.drop*g/n.depth;return{start:`vec2(${a.map(l0).join(",")})`,along:`vec2(${l0(d/p)},${l0(l/p)})`,width:l0(p),top:l0(x),reach:l0(g),lip:l0(i)}}const ia=Pi(!0),la=Pi(!1),qn=Pi(!1,!0),b3=`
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
  vec2 start = west ? ${ia.start} : (porch ? ${qn.start} : ${la.start});
  vec2 along = west ? ${ia.along} : (porch ? ${qn.along} : ${la.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ia.width} : (porch ? ${qn.width} : ${la.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ia.top} : (porch ? ${qn.top} : ${la.top});
  float lip = west ? ${ia.lip} : (porch ? ${qn.lip} : ${la.lip});
  float reach = west ? ${ia.reach} : (porch ? ${qn.reach} : ${la.reach});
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
`,y3=`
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
      vec2 origin = vec2(${ta.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ta.axis.along.join(",")}));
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
      vec2 axis = ${qn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${qn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${qn.width},${qn.width}+.10,along))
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
`;function T0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Lh({...o,clearcoat:1}):new Fh(o);return e.shadowSide=mo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=ee.uTime,n.uniforms.uWind=ee.uWind,n.uniforms.uSunDir=ee.uSunDir,n.uniforms.uSunColor=ee.uSunColor,n.uniforms.uBounce=ee.uBounce,n.uniforms.uProbeOn=ee.uProbeOn,n.uniforms.uProbeA=ee.uProbeA,n.uniforms.uProbeB=ee.uProbeB,n.uniforms.uProbeC=ee.uProbeC,n.uniforms.uProbeD=ee.uProbeD,n.uniforms.uProbeOrigin=ee.uProbeOrigin,n.uniforms.uProbeSize=ee.uProbeSize,n.uniforms.uPcss=ee.uPcss,n.uniforms.uFlash=ee.uFlash,n.uniforms.uCoverA=ee.uCoverA,n.uniforms.uCoverB=ee.uCoverB,n.uniforms.uGroundBounce=ee.uGroundBounce,n.uniforms.uSkyWarm=ee.uSkyWarm,t.uniforms)for(const x of Object.keys(t.uniforms))n.uniforms[x]=t.uniforms[x];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${x3}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",a=s||t.key==="painted"||t.key==="timberDark"?b3:"";let r=n.fragmentShader;r=r.replace("#include <common>",`#include <common>
${w3}
${a}
${t.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const d=s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+y3;r=r.replace("#include <lights_fragment_maps>",d?`#define ${d}
`+p:p),r=r.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>t.key,e}function s0(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function On(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function I(t,o,e){return o+(e-o)*t()}function Z0(t,o,e){const[n,s]=fe(t,o);return new tt(n,e,s)}const ke=t=>[t.x,t.y,t.z];function Bt(t,o,e,n,s=n,a=6){const r=e.clone().sub(o).normalize(),d=r.clone().cross(Math.abs(r.y)>.9?new tt(1,0,0):new tt(0,1,0)).normalize(),l=r.clone().cross(d),p=x=>d.clone().multiplyScalar(Math.cos(x*2*Math.PI/a)).addScaledVector(l,Math.sin(x*2*Math.PI/a));for(let x=0;x<a;x++){const g=p(x),i=p(x+1);if(a>=6&&n>=.01)for(const[c,f,h]of[[o,n,-1],[e,s,1]]){const u=ke(r.clone().multiplyScalar(h)),v=t.vertex(ke(c),u,0,0),b=w=>t.vertex(ke(c.clone().addScaledVector(w,f)),u,w.dot(d)*f,w.dot(l)*f);t.tri(v,b(h>0?g:i),b(h>0?i:g))}t.quad(ke(o.clone().addScaledVector(g,n)),ke(o.clone().addScaledVector(i,n)),ke(e.clone().addScaledVector(i,s)),ke(e.clone().addScaledVector(g,s)))}}const os=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function Or(t,o,e,n){function s(l,p,x){e(l,p,.005,.0015,3);const g=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+p.x*.9,f=i%2===0||o>=.75,h=.06+t()*.085,u=.023+t()*.025,v=.035+t()*.086,b=.045+t()*.075,w=g+.18*t();f&&n(l.clone().lerp(p,i/10),c,h,u,v,b,w)}if(x&&t()<.34)for(let i=0;i<6;i++)n(p,i*1.047,.044,.03,.055+t()*.029,.025,x)}function a(l,p,x,g,i=0){for(let c=0;c<8;c++){const f=c*2.4+p,h=l.clone().add(os(f,g*.58,x*(.34+t()*.31)));e(l,h,.017,.006,5);for(let u=0;u<5;u++){const v=f+u*.91-1.82,b=h.clone().add(os(v,g*(.34+t()*.45),x*(.08+t()*.35)));s(h,b,i)}}}function r(l,p,x,g){e(l,p,.026,.017),e(p,x,.018,.009);for(let i=0;i<8;i++){const c=x.clone().lerp(p,t()**2),f=c.clone().add(os(2.4*i,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let h=0;h<4;h++)s(f,f.clone().add(os(h*1.57,.12+t()*.15,t()*.43-.22)),g)}}function d(l,p,x){e(l,p,.133,.085,9);for(const g of x)e(p,g,.078,.051,9);for(let g=0;g<13;g++){const i=x[g%x.length],c=i.clone().add(os(g*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(os(g*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,f,.03,.013);for(let h=0;h<12;h++){const u=f.clone().add(os(h*2.4,.52,t()*.83-.31));e(f,u,.014,.004,4);for(let v=0;v<6;v++)s(u,u.clone().add(os(v,.28,t()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:d}}const n2=new tt(0,1,0),F1=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function M3(t,o){const e=new ho;e.name="W1-planting";let n=s0(3090);const s=new R0,a=new R0,r=new R0;function d(u,v,b,w,M,z,k,m=2){const y=F1(v+Math.PI/2,1,0),S=F1(v,b,M);s.seed=k;const P=y.clone().multiplyScalar(8e-4);let A=[u.clone().sub(P),u,u.clone().add(P)];for(let E=1;E<=m;E++){const _=E/m,G=u.clone().addScaledVector(S,_).addScaledVector(n2,-z*_*_),T=w*(.035+.965*Math.sin(_*Math.PI)**.64),D=G.clone().addScaledVector(n2,-.24*T),W=[D.clone().addScaledVector(y,-T),G,D.clone().addScaledVector(y,T)];for(let q=0;q<2;q++)s.quadUV(ke(A[q]),ke(W[q]),ke(W[q+1]),ke(A[q+1]),[q/2,(E-1)/m],[q/2,_],[(q+1)/2,_],[(q+1)/2,(E-1)/m]);A=W}}const{climber:l,shrub:p,tree:x}=Or(()=>n(),o,(u,v,b,w,M)=>{if(Bt(a,u,v,Math.max(b,.007),Math.max(w,.0035),M),M===5&&u.y<.69)for(let z=1;z<=6;z++)d(u.clone().lerp(v,z/7),z*2.4+v.z,.118,.052,.095,.064,.29)},(u,v,b,w,M,z,k)=>{const m=k>.7?.93:u.y>1.55?1.57:1.17;d(u,v,b*m,w*m,M,z*m,k)});for(let u=11.82;u<25.6;u+=.245+n()*.1)p(Z0(u,-1.31,.678),u,.59+.19*n(),.22);n=s0(4094428816);for(const[u,v,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const w=Z0(u,-1.76,.67);for(let M=-2;M<=2;M++){const z=w.clone().lerp(Z0(u+M*.38,-1.68,.69+v),.62),k=Z0(u+M*.43,-1.73+n()*.14,.67+v+n()*.37);l(w,z,k,b)}}n=s0(3092);for(let u=-3;u<=3;u++)l(Z0(28.25,-1.76,.68),Z0(28.25+u*.18,-1.8,1.46),Z0(28.25+u*.41,-1.69,1.87+.17*n()),.91);n=s0(3685289768);for(const u of[19.13,23.93,24.33]){const v=Z0(u,-1.4,1.43+n()*.35);Bt(a,Z0(u+.09,-1.39,.67),v,.038,.023);for(let b=0;b<23;b++)d(v,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=s0(687629809);const g=Z0(7.5,-2.03,2.36);Bt(r,Z0(7.26,-1.85,1.37),g,.165,.121,9);for(let u=0;u<17;u++){const v=u*2.4,b=g.clone().add(F1(v,.48,.71-u*.056));Bt(a,g,b,.026,.015);for(let w=-8;w<=8;w++)d(b,v+w*.123,.69-.003*w*w,.047,.75-u*.044,.25+n()*.31,.33+n()*.29,4)}n=s0(2770714907);for(let u=6.57;u<8.82;u+=.31)p(Z0(u,-1.3,1.38),u,.19,.24,.81);n=s0(724199201);const i=Z0(11.84,-1.65,1.31);Bt(r,Z0(11.82,-1.54,.684),i,.14,.109,9);for(let u=0;u<19;u++){const v=u*2.4,b=.63+.15*n(),w=.95-.032*u;let M=i;for(let z=1;z<=20;z++){const k=z/20,m=i.clone().add(F1(v,b*k,w*k-.38*k*k));if(Bt(a,M,m,.009,.007,3),z>=3)for(const y of[-1,1])d(m,v+y*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);M=m}}n=s0(1164211280);for(const u of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(Z0(u,-1.53,.68),u,(u<14?1.51:.91)+.39*n(),.35,u<13?.81:.91);n=s0(3090);for(const u of[12.03,12.57,13.07,13.62,14.07])p(Z0(u,-1.43,.68),u,1.39+n()*.38,.29);n=s0(1925033327);const c=Z0(13.43,2.26,2.57);x(Z0(13.75,2.33,0),c,[Z0(13.04,2.37,3.15),Z0(13.79,2.13,2.96),Z0(13.39,1.76,3.34)]);const f=T0({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=mo;const h=new X0(s.build(),f);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,e.add(h);for(const[u,v,b]of[["W1-bark",a,t.bark],["W1-palmBark",r,t.palmBark]]){const w=new X0(v.build(),b);w.name=u,w.castShadow=w.receiveShadow=!0,e.add(w)}return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof X0&&u.geometry.dispose();f.dispose()},e}const kr=H0(fe(0,0),[22.77,45.73]),Us=(t,o=0)=>st(kr,t,-o);function ls(t,o){const[e,n]=k0(kr,t,o);return[e,-n]}const hs=t=>.85-.04*oo((t-2)/42,0,1),es=[1.35,2.8],Na=es[0]-.38,zr=t=>{const o=oo((1.56-t)/.56,0,1);return es[0]-(es[0]-Na)*o*o},ll=(t,o)=>Pe(t)-.39*oo((o-1)/4.3,0,1);function k3(t,o){const[e,n]=ls(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,a]=Ur(t,o);if(s>=zr(a)&&s<=es[1]&&a>=1&&a<=5.3)return ll(s,a);if(s<=0&&Math.abs(a)<=1)return hs(e)}if(n<=1.85||on(t,o)[0]<=2&&e<2)return hs(e)}}function z3(t,o){const[e,n]=ls(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[r,d]=on(t,o);return r<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[s,a]=Ur(t,o);return s<=.05&&Math.abs(a)<.76||s>zr(a)+.2&&s<es[1]-.2&&a>.65&&a<5.05}const ts=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],S3=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ii=t=>wh.find(o=>o.id===t),qe=Ii("north-pool-gateway-patio"),wn=Ii("north-pool-gateway-planter"),bs=Ii("north-pool-gateway-west-bed"),to=qe.rise,s2=qe.face.thickness,uc=t=>(t.face.height??t.rise)+t.face.coping.height,T1=ur.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,n1=t=>Io(t.outline)>0?1:-1,E1=(t,o)=>pi(t,o),xn=gh(qe)[0],vn=H0(xn.foot,xn.up),Hn={r:.14,across:xn.width/2+.14,front:-.06,back:xn.run+.05},u1=qe.insetSteps[0],ss=E1(qe,u1.edge),Pn={...u1,run:(u1.risers-1)*u1.tread,width:ss.length},rr=H0([(ss.a[0]+ss.b[0])/2-ss.n[0]*Pn.run,(ss.a[1]+ss.b[1])/2-ss.n[1]*Pn.run],ss.n);function hl(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((s,a)=>s-a)){const s=E1(t,n);n!==e+1&&o.push([s.a]),o[o.length-1].push(s.b),e=n}return o}function p1(t,o){const e=n=>{const[s,a]=t[n],[r,d]=t[n+1],l=Math.hypot(r-s,d-a);return[-(d-a)/l,(r-s)/l]};return t.map(([n,s],a)=>{const r=e(Math.max(0,a-1)),d=e(Math.min(t.length-2,a)),l=[r[0]+d[0],r[1]+d[1]],p=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*p,s+l[1]*p]})}const dl=hl(qe).map(t=>{const{inset:o,depth:e}=qe.planting,n=n1(qe),s=.1,a=(p,x)=>{const g=Math.hypot(x[0]-p[0],x[1]-p[1]);return[p[0]+(x[0]-p[0])*s/g,p[1]+(x[1]-p[1])*s/g]},r=t[t.length-1];Math.hypot(r[0]-bs.outline[0][0],r[1]-bs.outline[0][1])<.002&&(t=[...t,bs.outline[1]]);const d=t.length,l=[a(t[0],t[1]),...t.slice(1,-1),a(t[d-1],t[d-2])];return[...p1(l,n*(o-e/2)),...p1(l,n*(o+e/2)).reverse()]}),Zc=Ke.furniture.filter(t=>t.id.startsWith("station-")),Oa=Ke.climbers.find(t=>t.id==="gateway-patio-climber"),z1=.14,Ia={length:1.8,width:.9},P3=Ke.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Sr=Zh.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=ts.find(r=>r.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],s=H0(e,[n[0]-e[0],n[1]-e[1]]),a=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:s,length:a,windows:t.parts.map(r=>({at:r.along,width:r.width??.95})),door:P3.find(r=>{const[d,l]=k0(s,...r.at);return Math.abs(l)<.1&&d>0&&d<a})}}),Kc=ts.find(t=>t.id==="6265201UF1366N_part1").ring,[,m1,S1]=Kc,N1=H0(m1,[S1[0]-m1[0],S1[1]-m1[1]]),I3={frame:N1,width:k0(N1,...S1)[0],depth:(k0(N1,...Kc[5])[1]+k0(N1,...Kc[6])[1])/2},fl=(t,o)=>Math.hypot(t[0]-m1[0],t[1]-m1[1])<.001&&Math.hypot(o[0]-S1[0],o[1]-S1[1])<.001,A3=qe.edges.flatMap((t,o)=>t.kind==="house"?[E1(qe,o)]:[]),ul=(t,o)=>fl(t,o)||A3.some(e=>ea(...t,...e.a,...e.b)<.05&&ea(...o,...e.a,...e.b)<.05),V1=[...qe.outline,...wn.outline,...bs.outline,...T1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),Ai=(t,o)=>t>V1[0]-.5&&t<V1[2]+.5&&o>V1[1]-.5&&o<V1[3]+.5,a2=Math.min(...T1.map(t=>t[0]))-.3,r2=(t,o)=>Ai(t,o)&&(Ie(t,o,qe.outline)||Ie(t,o,wn.outline)||Ie(t,o,bs.outline)||Ie(t,o,T1)),pl=(t,o)=>{const[e,n]=k0(rr,t,o);return e>=0&&e<Pn.run&&Math.abs(n)<=Pn.width/2?e:void 0};function _3(t,o){if(!Ai(t,o))return;const e=pl(t,o);if(e!==void 0)return to*(Math.floor(e/Pn.tread)+1)/Pn.risers;if(!Ie(t,o,qe.outline))return;const[n,s]=k0(vn,t,o);if(n>=0&&n<xn.run&&Math.abs(s)<=xn.width/2)return xn.riser*(Math.floor(n/xn.stair.tread+1e-9)+1);for(const{frame:a,door:r}of Sr)if(r!=null&&r.step){const[d,l]=k0(a,t,o),[p]=k0(a,...r.at);if(l>-.36-z1&&Math.abs(d-p)<r.width/2+.1)return to+r.step}return to}const ds=.2,G3=qe.edges.flatMap((t,o)=>{if(t.open||o===qe.openings[0].edge||o===u1.edge)return[];const{a:e,b:n,n:s}=E1(qe,o),a=t.kind==="house"?0:s2/2;return[{a:[e[0]+s[0]*a,e[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(t.kind==="house"?.14+z1:s2/2)+ds}]}),T3={a:st(vn,Hn.front+Hn.r,Hn.across),b:st(vn,Hn.back,Hn.across),r:Hn.r+ds},E3=[...G3,T3],pc=(t,o,e,n)=>Ie(t,o,e)||e.some((s,a)=>ea(t,o,...s,...e[(a+1)%e.length])<n);function q3(t,o){if(!Ai(t,o))return;const e=Ie(t,o,qe.outline)||pl(t,o)!==void 0;if(pc(t,o,bs.outline,ds)||pc(t,o,wn.outline,ds)||E3.some(n=>ea(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return D3(t,o)?!0:void 0;if(dl.some(n=>pc(t,o,n,ds-.05)))return!1;for(const n of Zc){const[s,a]=k0(H0(n.at,ml(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(s)<Ia.length/2+.1+ds&&Math.abs(a)<Ia.width/2+.6+ds)return!1}else if(Math.hypot(s,a)<.28+ds)return!1}return!0}const ml=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],c2=E1(wn,35),D3=(t,o)=>Ie(t,o,T1)&&ea(t,o,...c2.a,...c2.b)>1.2,Un=.5,js=6.19;function j3(t,o){const e=[],n=([T,D],W)=>[T,W,D],s=(T,D,W)=>n(st(t,T,D),W),a=(T,D,W)=>n(st(o,T,D),W),r=jn.steps.width/2,d=jn.steps.risers[0],l=jn.steps.end,p=ya.planter.ring,x=p.reduce((T,D,W)=>D[1]>p[T][1]?W:T,0),g=p.slice(x+1).map(T=>n(T,0)),i=g[0],c=g[g.length-1],f=s(d,-r,0),h=s(l,-r,Un),u=s(js,-r,Un),v=s(js,r,Un),b=a(ue.end,ue.across[1],Un),w=a(ue.end,1.05,Un),M=[-139.4,Un,99.8],z=[-141.1,0,99.8],k=s(js+1.6,-r,0),m=(T,D,W,q)=>e.push([T,D,W],[T,W,q]);m(f,h,M,c);for(let T=1;T<g.length;T++)e.push([g[T],M,g[T-1]]);e.push([i,M,w]),m(h,u,z,M),e.push([u,k,z],[z,w,M]);const y=n(Wn(Ye,-1),Pe(Ye)),S=34.18,P=n(Wn(S,-1),Pe(S)),A=n(Wn(S,-1.45),0);e.push([z,y,w],[z,A,y],[y,A,P]),m(i,w,b,a(.62,ue.across[1],0));const E=s(l,r,Un),_=s(js,1.6,0);m(h,E,v,u),m(u,v,s(js+1.6,r,0),k),m(E,v,_,s(d,r,0)),e.push([v,_,s(js+1.6,r,0)]);const G=e.map(([T,D,W])=>{const q=D[0]-T[0],j=D[2]-T[2],R=W[0]-T[0],C=W[2]-T[2],V=q*C-j*R,Y=D[1]-T[1],N=W[1]-T[1],$=(j*N-Y*C)/V,B=(Y*R-q*N)/V,X=Math.hypot($,1,B),U=[$/X,1/X,B/X];return{a:T,b:D,c:W,dx:q,dz:j,ex:R,ez:C,det:V,normal:U}});return{height(T,D){if(!(T<-146||T>-135||D<87||D>102))for(const{a:W,b:q,c:j,dx:R,dz:C,ex:V,ez:Y,det:N}of G){const $=((T-W[0])*Y-(D-W[2])*V)/N,B=((D-W[2])*R-(T-W[0])*C)/N;if($>=-1e-8&&B>=-1e-8&&$+B<=1+1e-8)return(1-$-B)*W[1]+$*q[1]+B*j[1]}},draw(T){for(const{a:D,b:W,c:q,det:j,normal:R}of G){const C=V=>T.vertex(V,R,V[0],V[2]);T.tri(C(D),C(j<0?W:q),C(j<0?q:W))}}}}const W3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],R3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_i=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],C3=S3;function i2(t){const[o,e,n,s]=mi(t);return(a,r,d=0)=>{if(a<o-d||a>n+d||r<e-d||r>s+d)return!1;if(Ie(a,r,t))return!0;if(d>0){for(let l=0,p=t.length-1;l<t.length;p=l++)if(ea(a,r,...t[p],...t[l])<d)return!0}return!1}}function vl(t){const o=t.water,e=_s.area(o.map(([s,a])=>new Ae(s,a)));if(!Number.isFinite(e)||!e||o.some(([s,a],r)=>{const[d,l]=o[(r+1)%o.length],[p,x]=o[(r+2)%o.length];return d===s&&l===a||p===s&&x===a}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:i2(n),apron:i2(t.deck)}}const ys=vl({id:"north",centre:[-176.66,20.09],water:C3,deck:W3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Hr=vl({id:"middle",centre:[-128.57,91.95],water:R3,deck:_i,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),L3=ys.wet,F3=Hr.wet;function Pr(t,o){return ys.apron(t,o)||Hr.apron(t,o)}function gl(t){function o(n,s){t.beginPath();for(const[a,r]of n)t.lineTo(a,r);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function N3(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=gl(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");t.restore()}let mc;const wl=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function xl(){if(mc)return mc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=gl(o);for(const[r,d,l,p]of[[0,-189,8,ys],[1024,-141,80,Hr]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,r-d*e,-l*e),o.lineJoin="round",!r){const x=ur.surfaces.find(g=>g.id==="north-pool-lawn");n(x.outline,"#004000");for(const g of ur.surfaces)if(g.finish==="crazy-paving"){g.outline&&n(g.outline,"#400000");for(const i of g.lines??[]){o.beginPath();for(const[c,f]of i)o.lineTo(c,f);s(g.width,"#400000")}}}N3(o,p),o.restore()}const a=new _1(t);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=b1,mc=a,a}const[vc,l2]=co.gateway.points,s1=H0(co.lane.from,[co.lane.to[0]-co.lane.from[0],co.lane.to[1]-co.lane.from[1]]),v1=H0(vc,[l2[0]-vc[0],l2[1]-vc[1]]),bl=-k0(v1,s1.ox,s1.oz)[1]/(v1.cx*s1.ax+v1.cz*s1.az),_e=H0(st(s1,bl,0),[v1.cx,v1.cz]),ae=H0(So.foot,[So.toward[0]-So.foot[0],So.toward[1]-So.foot[1]]),le=.6,zo=So.end,Eo=So.risers,{foot:gc,toward:h2}=jn.steps,q1=H0(gc,[h2[0]-gc[0],h2[1]-gc[1]]),Qe=H0(ta.axis.origin,ta.axis.along),Ir={id:"elena-south",name:"Calle Elena (south)",pts:U2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},tn=H0(ue.foot,[ue.toward[0]-ue.foot[0],ue.toward[1]-ue.foot[1]]),yl=j3(q1,tn),Gi=15.8,La=[-154.45,99.4],Ar=st(tn,Gi,0),Ce=H0(La,[Ar[0]-La[0],Ar[1]-La[1]]),Vo=Math.hypot(Ar[0]-La[0],Ar[1]-La[1]),Ml={id:"eva-west",name:"Calle Eva",pts:[Ir.pts[Ir.pts.length-1],ue.foot,st(tn,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},kl={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],La],hw:.85,front:2.3,walk:[0,99],kind:2},ln=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[co.lane.from,co.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ir,kl,Ml],M0=H0(Ze.frame.origin,Ze.frame.along),Zo=Ze.frame.length,O0=Ze.frame.halfWidth,j0=Ze.level.rise,Kn=j0+2.65,Sn=.087,P1=.94,na=.94,Va=Ze.doors.map(t=>{const o=Math.max(t.along,Ze.level.rampLength+na+.26+t.width/2),e=t.width/2+.26+na/2;return{...t,along:o,bays:[o-e,o+e]}});function Jc(t,o,e=0){return Math.abs(o)<=O0+P1-e&&Va.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<na/2-e))}const $1=Ka.points.map(([t,o])=>k0(M0,t,o)),Le={a0:Zo,a1:($1[0][0]+$1[1][0])/2,hw:Math.abs($1[0][1]-$1[1][1])/2},V3={a0:-1.6},ro={a0:Le.a1,a1:Le.a1+5,hw:1.7,path:.95},Xe=H0([-170.75,68.45],[.3,.954]),cn=1.15,$o=7.4,ze=1.45,pn=le+2.85,Qc=[-176.66,20.09],ti=[-128.57,91.95],$3=-.16,re={x0:-185,x1:-168.3,z0:10.6,z1:29.4},To=[{id:"walk-apron",f:M0,a0:V3.a0,a1:.02,c0:-O0,c1:O0,kind:1,y:0},{id:"walkway",f:M0,a0:0,a1:Zo,c0:-O0,c1:O0,kind:2,y:j0},{id:"walk-court",f:M0,a0:Le.a0,a1:Le.a1,c0:-Le.hw,c1:Le.hw,kind:2,y:j0},{id:"miguel",f:Xe,a0:0,a1:$o,c0:-ze,c1:ze,kind:2,y:le},{id:"junction",f:H0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:M0,a0:ro.a0,a1:ro.a1-.5,c0:-.95,c1:ro.path,kind:1,y:j0},{id:"miguel-return",f:Ce,a0:-.25,a1:Vo,c0:-1.27,c1:1.27,kind:2,y:le}];function B3(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=Ze.level;return o>e[0]?Math.min(1,t/n)*j0:j0*s.filter(a=>t>=a).length/s.length}function U3(t,o){return t<0?0:t>=ue.end?.5+(le-.5)*Math.min(1,(t-ue.end)/(Gi-ue.end)):o>=ue.across[0]&&o<=ue.across[1]?.5*ue.risers.filter(e=>t>=e).length/ue.risers.length:.5*t/ue.end}function Ti(t,o){const e=_3(t,o);if(e!==void 0)return e;const n=z5(t,o);if(n!==void 0)return n;const s=i5(t,o);if(s!==void 0)return s;const a=_5(t,o);if(a!==void 0)return a;const r=k3(t,o);if(r!==void 0)return r;const[d,l]=k0(M0,t,o);if(d>=0&&d<=Zo&&Math.abs(l)<=O0)return B3(d,l);if(Jc(d,l))return j0+Sn;if(d>Zo&&d<=Le.a1&&Math.abs(l)<=Le.hw||d>Le.a1&&d<=ro.a1+.3&&Math.abs(l)<=ro.hw+.3)return j0;const[p,x]=k0(q1,t,o);if(p>=0&&p<=jn.steps.end&&Math.abs(x)<=jn.steps.width/2)return Un*jn.steps.risers.filter(M=>p>=M).length/jn.steps.count;const g=yl.height(t,o);if(g!==void 0)return g;const[i,c]=k0(ae,t,o);if(i>0&&Math.abs(c)<2.2)return i>=zo?le:c>=So.across[0]?le*Eo.filter(M=>i>=M).length/Eo.length:le*i/zo;const[f,h]=k0(tn,t,o);if(f>=0&&f<Gi+1.1&&Math.abs(h)<1.1)return U3(f,h);const[u,v]=k0(Ce,t,o);if(u>-.5&&u<=Vo&&Math.abs(v)<1.4)return le;const[b,w]=k0(Xe,t,o);return b>-1&&b<$o+1&&Math.abs(w)<2||Ms(kl,t,o).d<2?le:0}function Ms(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<t.pts.length;a++){const r=t.pts[a],d=t.pts[a+1],l=d[0]-r[0],p=d[1]-r[1],x=Math.hypot(l,p);let g=((o-r[0])*l+(e-r[1])*p)/(x*x);g=Math.max(0,Math.min(1,g));const i=r[0]+l*g,c=r[1]+p*g,f=Math.hypot(o-i,e-c);f<n.d&&(n={d:f,s:s+g*x,side:Math.sign(l*(e-r[1])-p*(o-r[0]))}),s+=x}return n}function Lo(t,o,e,n=0){const[s,a]=k0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&a>=t.c0-n&&a<=t.c1+n}function Se(t,o,e,n,s){return[st(t,o,n),st(t,e,n),st(t,e,s),st(t,o,s)]}function O3(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],a=t.pts[n+1],r=a[0]-s[0],d=a[1]-s[1],l=Math.hypot(r,d),p=r/l,x=d/l,g=-x*o,i=p*o,c=.02;if(e.push([[s[0]-p*c+g,s[1]-x*c+i],[a[0]+p*c+g,a[1]+x*c+i],[a[0]+p*c-g,a[1]+x*c-i],[s[0]-p*c-g,s[1]-x*c-i]]),n>0){const f=[];for(let h=0;h<16;h++){const u=h/16*Math.PI*2;f.push([s[0]+Math.cos(u)*o,s[1]+Math.sin(u)*o])}e.push(f)}}return e}function Po(t,o,e,n){const s=o.map(([a,r,d])=>[a,n??r-e,d]);if(s.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const r=(a+1)%4;t.quad(s[a],s[r],o[r],o[a])}}function $a(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let g=1;g<=e;g++){const i=o[g-1],c=o[g];for(let f=0;f<4;f++){const h=(f+1)%4;t.quad(i[f],i[h],c[h],c[f])}}const[n,s,a,r]=o[0];t.quad(r,a,s,n);const[d,l,p,x]=o[e];t.quad(d,l,p,x)}function sa(t,o){$a(t,o.map(({left:e,right:n,base:s,top:a})=>{if(!(a>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],a,e[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Fe(t,o,e,n,s,a=[]){if(!(n>e))throw Error("Wall needs positive thickness");const r=[s,...a].map((g,i)=>{const c=g[0],f=g.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(g=g.slice(0,-1));const h=Io(g);if(!h)throw Error("Empty wall contour");return h>0==(i===0)?g:[...g].reverse()}),d=([g,i],c)=>{const[f,h]=st(o,g,c);return[f,i,h]},l=r.map(g=>g.map(([i,c])=>new Ae(i,c))),p=_s.triangulateShape(l[0],l.slice(1)),x=r.flat();for(const g of[-1,1]){const i=t.vertexCount,c=[o.cx*g,0,o.cz*g];for(const f of x)t.vertex(d(f,g<0?e:n),c,...f);for(const[f,h,u]of p)g>0?t.tri(i+f,i+h,i+u):t.tri(i+f,i+u,i+h)}for(const g of r)g.forEach((i,c)=>{const f=g[(c+1)%g.length];t.quad(d(i,e),d(f,e),d(f,n),d(i,n))})}const H3=()=>T0({key:"eva-mat",surface:`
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
}`}),Y3=()=>T0({key:"eva-cover",surface:`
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
}`});function zl(t,o,e){const n=s0(2708),s=t(T0({key:"eva-leaf",params:{side:mo},translucency:!0,surface:`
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
}`})),a=t(o.bark),r=new tt(0,1,0),d=y=>y.toArray();function l(y,S,P,A=P*.65){A=Math.max(A,.0035);const E=S.clone().sub(y).normalize(),_=E.clone().cross(Math.abs(E.y)>.96?new tt(1,0,0):r).normalize(),G=E.clone().cross(_),T=P>.036?8:3;let D=y.clone().addScaledVector(_,P),W=S.clone().addScaledVector(_,A);for(let q=1;q<=T;q++){const j=Math.PI*2*q/T,R=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),C=y.clone().addScaledVector(R,P),V=S.clone().addScaledVector(R,A);a.quad(d(D),d(C),d(V),d(W)),P>.024&&(a.quad(d(y),d(C),d(C),d(D)),a.quad(d(S),d(W),d(W),d(V))),D=C,W=V}}function p(y,S,P,A,E,_=0,G=n,T=1){if(P<.001)return;const D=Math.cos(S),W=Math.sin(S),q=y.clone().add(new tt(D*P,A,W*P*T)),j=y.clone().lerp(q,.49);j.y+=P*.21,s.seed=_+G();for(const R of[-1,1]){const C=j.clone().add(new tt(W*E*R,-E*.38,-D*E*R*T)),V=y.clone().lerp(q,.81).add(new tt(W*E*R*.66,P*.08,-D*E*R*T*.66));s.quadUV(d(y),d(C),d(V),d(q),[.5,0],[.5+R*.5,.48],[.5+R*.33,.81],[.5,1])}}function x(y,S,P,A=0,E=1){const _=n()*6;for(let G=0;G<P;G++){const T=S*(.51+.6*n());p(y,_+G*2.4,T,T*(n()*1.9-.96),T*(A?.43:.24),A,n,E)}}function g(y,S,P,A,E=0){const _=a.idx.length,G=s.idx.length;for(let T=0;T<A*(.55+e*.45);T++){const D=T*2.4,W=P*Math.sqrt(n()),q=y.clone().add(new tt(Math.cos(D)*W,S*(.5+n()*.51),Math.sin(D)*W));l(y,q,.009,.003);for(let j=1;j<=3;j++)x(y.clone().lerp(q,j/3),.089+P*.13,6);E&&n()<.23&&x(q,.048,7,E)}y.x>Na-P-.12&&y.x<es[1]+P+.12&&y.z>1&&(a.idx.length=_,s.idx.length=G)}for(const[y,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=y;P<S;P+=.14)g(new tt(P,Pe(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=y+.51;P<S;P+=1.26+n()*.75)g(new tt(P,Pe(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=y;P<S;P+=.26)g(new tt(P,y>32?.66:Pe(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function i(y,S,P,A,E){const _=y.clone().add(new tt(Math.cos(S)*P,P*(.31+n()),Math.sin(S)*P));if(y.x<22?(A===3&&(_.y+=.76*P),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),E>.035){const G=y.clone().lerp(_,.43);G.y-=.09*P,G.x+=.11*P*Math.sin(S),l(y,G,E,E*.83),l(G,_,E*.83,E*.64)}else l(y,_,E,E*.64);if(A)for(let G=0;G<3;G++)i(_,S+G*2.1+n(),P*.66,A-1,E*.56);else{const G=y.x<22?.315:.263;for(let T=0;T<4;T++)x(y.clone().lerp(_,.25*(T+1)),G,9)}}const c=new tt(31.47,.82,-3.05),f=t(o.pot);for(let y=0;y<20;y++){const S=(P,A,E)=>[c.x+Math.cos(P*Math.PI/10)*A,E,c.z+Math.sin(P*Math.PI/10)*A];f.quad(S(y,.18,.82),S(y,.265,1.24),S(y+1,.265,1.24),S(y+1,.18,.82)),f.quad(S(y,.27,1.19),S(y,.27,1.26),S(y+1,.27,1.26),S(y+1,.27,1.19)),t(o.soil).quad(S(y,0,1.24),S(y+1,.27,1.24),S(y+1,.27,1.24),S(y,.27,1.24))}const h=new tt(31.31,2.14,-2.91);l(c,h,.042);for(let y=0;y<8;y++)i(h,y*2.4,.23+.03*y,1,.018);g(new tt(31.47,1.21,-3.05),.32,.21,14);const u=new tt(17.34,.87,-1.31),v=new tt(17.04,2.73,-1.03),b=new tt(17.37,1.63,-1.26),w=[[u,.135],[u.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(v,.22),.099],[v,.078]];for(let y=0;y<12;y++){let S=function(P,A){const[E,_]=w[P],G=A*Math.PI/6;return d(E.clone().add(new tt(Math.cos(G)*_,0,Math.sin(G)*_)))};for(let P=1;P<w.length;P++)a.quad(S(P-1,y),S(P,y),S(P,y+1),S(P-1,y+1));a.quad(d(v),S(4,y+1),S(4,y+1),S(4,y))}for(const y of[-1,1]){const S=b.clone().lerp(v,y<0?.39:.68),P=S.clone().add(new tt(y*.24,.32,.055)),A=P.clone().add(new tt(y*.46,.43,.19));l(S,P,.069,.054),l(P,A,.057,.039),i(A,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)i(v,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)i(v,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const S=new tt(8.97+n()*.77,.83,-2.98+n()*.5),P=S.clone().add(new tt(n()*.48-.24,1.1+n(),n()*.54-.27));l(S,P,.094,.063);for(let A=0;A<9;A++){const E=.5+y*.82+A*Math.PI+.24*n(),_=P.clone().add(new tt(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));l(P,_,.03,.015);const G=.29+n()*.73,T=.53+n()*.91,D=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(E),q=Math.sin(E);for(const j of[-1,1]){let R=_,C=_.clone().add(new tt(q*.005*j,0,-W*.005*j));for(let V=1;V<=9;V++){const Y=V/9,N=D*Math.pow(Math.sin(Math.PI*Y),.56),$=.24*Math.sin(Y*Math.PI),B=_.clone().add(new tt(W*G*Y,T*Y+$,q*G*Y)),X=B.clone().add(new tt(q*N*j,-N*(.35+.27*Math.sin(Y*11+y)),-W*N*j)),U=(V-1)/9;if(V===1||V===9||(A+3*y+V*2+j)%13!==0)s.quadUV(d(R),d(B),d(X),d(C),[.5,U],[.5,Y],[.5+.5*j,Y],[.5+.5*j,U]);else{const lt=C.clone().lerp(X,.8);s.quadUV(d(R),d(B),d(lt),d(C),[.5,U],[.5,Y],[.5+.5*j,Y],[.5+.5*j,U])}R=B,C=X}}}}const M=s0(2706);function z(y){let S=y;const P=3+Math.floor(M()*5);for(let A=0;A<P;A++){const E=S.clone().add(new tt(M()*.13-.065,-.108,-.027));l(S,E,.008,.006);for(let _=0;_<6;_++){const G=.086+M()*.105;p(E,_*2.4+A,G,G*(M()-.72),G*.32,0,M)}S=E}}function k(y,S,P,A,E=1){const _=(T,D,W,q=0)=>x(T,D,W,q,E),G=y.clone().lerp(S,.68);y.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(y,G,.032),l(G,S,.024);for(let T=0;T<6;T++){const D=.28+.12*T,W=y.clone().lerp(G,D),q=T%2?1:-1,j=W.clone().add(new tt((.09+n()*.21)*q,.21+n()*.19,(y.z>0?-.06:.06)*E));for(let R=1;R<=3;R++){const C=W.clone().lerp(j,R/4),V=C.clone().add(new tt(q*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*E));l(C,V,.005,.002),_(V,.165,6),A&&T>2&&n()<.42&&_(V,.065,6,A)}l(W,j,.009),_(j,.177,9),_(W,.126,6)}for(const T of[-1,1]){let D=S;for(let W=1;W<=12;W++){const q=S.clone().addScaledVector(P,W*T/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+y.x)-.095*n(),l(D,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&z(q);for(let j=0;j<6;j++){const R=q.clone().add(new tt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));l(q,R,.004),_(R,.194,8),_(q.clone().lerp(R,.49),.154,5),A&&n()<.71&&_(R,.099,9,A)}D=q}}}for(const[y,S,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new tt(y,Pe(y),S),new tt(y,Pe(y)+2.06,S-.04),new tt(y===16.63?1.34:y===22?1.02:1.81,0,0),P);k(new tt(27.6,.94,.94),new tt(27.6,2.78,.935),new tt(.78,0,0),1,.165),k(new tt(28.87,.86,-1.22),new tt(28.68,3.68,-1.19),new tt(1.49,0,0),1),k(new tt(33.73,.66,-2.05),new tt(34.33,3.38,-.89),new tt(0,0,1.32),1),k(new tt(11.27,.77,-5.43),new tt(11.24,2.67,-4.58),new tt(0,0,1.68),1),k(new tt(24.05,.63,1.69),new tt(24.09,2.74,2.16),new tt(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const S=new tt(y,.68,-2.03);for(let P=0;P<13;P++)p(S,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const S=new tt(y,Pe(16.3)+.295,-1.13);for(let P=0;P<9;P++)p(S,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const S=new tt(y,.65,4.1);l(S,S.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)g(S.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const m=new tt(17.86,3.17,3.82);l(new tt(18,.65,3.82),m,.103,.082);for(let y=0;y<14;y++){const S=y*2.4,P=Math.cos(S),A=Math.sin(S);let E=m;for(let _=1;_<=17;_++){const G=_/17,T=m.clone().add(new tt(P*G*1.43,2.37*G-(1.1+y*.128)*G*G,A*G*1.43));l(E,T,.013*(1-G*.8));for(const D of[-1,1])p(T,S+D*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);E=T}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new tt(y,Pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)g(new tt(y,Pe(y)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const X3=`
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
`,[Z3,B1]=Ra,K3=`
  vec2 offsetMP=wp.xz-vec2(${l0(is.ox)},${l0(is.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${l0(is.ax)},${l0(is.az)})),
               dot(offsetMP,vec2(${l0(is.cx)},${l0(is.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${l0(Ea.paving.along[0])} && mp.x<${l0(Ra[0].a)} &&
       mp.y>=${l0(Ea.paving.across[0])} && mp.y<=${l0(Ea.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ra.map(({a:t,b:o,l:e,r:n,t:s,s:a})=>`
    if(mp.x>=${l0(t)} && mp.x<${l0(o)}) bounds=mix(vec2(${l0(e)},${l0(s)}),vec2(${l0(n)},${l0(a)}),(mp.x-${l0(t)})/${l0(o-t)});`).join("")}
    bool apron=mp.x>=${l0(dc.along[0])} && mp.x<${l0(dc.along[1])} && mp.y<${l0(dc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${l0(Yc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${l0(B1.a)} && mp.x<${l0(B1.b)})
        right=mix(${l0(Z3.s)},right,smoothstep(${l0(B1.a)},${l0(B1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${l0(Yc.columns)}*pitch/(right-bounds.x),mp.x-${l0(Ra[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function wc(t){return t.slice(1).reduce((o,[e,n],s)=>{const[a,r]=t[s];return`(${o} + ${l0(+(e-a).toFixed(4))} * westRamp(${l0(r)},${l0(n)},p.y))`},l0(t[0][0]))}const g1=A1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Sl=ur.surfaces.find(t=>t.id==="north-pool-lawn-path"),J3=Sl.lines[0].slice(7,17),xc=g1.slice(1).map(([t,o],e)=>{const n=t-g1[e][0],s=o-g1[e][1],a=Math.hypot(n,s);return[-s/a,n/a]}),Q3=g1.map(([t,o],e)=>{const[n,s]=xc[Math.max(0,e-1)],[a,r]=xc[Math.min(e,xc.length-1)],d=Sl.width/(1+n*a+s*r);return[t+d*(n+a),o+d*(s+r)]}),td=new Uo(M0.ox,M0.oz,M0.ax,M0.az),Pl=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function d2(t=new I0(1,1,1),o="stucco"){return T0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:td}},surface:Pl+`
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
}`})}const Il=`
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
`;function ed(){const{risers:t,stepAcross:o}=Ze.level;return T0({key:"painted",surface:Pl+Il+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${l0(ae.ax)},${l0(ae.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${l0(ae.ox)},${l0(ae.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${l0(Eo[0])} : (course < 1.5 ? ${l0(Eo[1])} : ${l0(Eo[2])});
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
  vec2 axis = vec2(${l0(M0.ax)},${l0(M0.az)});
  vec2 rel = wp.xz - vec2(${l0(M0.ox)},${l0(M0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${l0(t[1]-t[0])};
  float rise = ${l0(j0/t.length)};
  float indexStep = floor((along - ${l0(t[0])}) / pitch + .5);
  float lip = along - (${l0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${l0(t.length)}
      && across > ${l0(o[0])} && across < ${l0(o[1])}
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
}`})}const Al=`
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
`;function od(t){const o=Ke.hatches.find(a=>a.id==="np-east-deck-hatch"),n=ys.ladders.flatMap(([a,r])=>[a,r]).map(a=>`vec2(${a.map(l0).join(",")})`).join(","),s=Y0.degToRad(o.turn);return T0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:xl()}},surface:Al+Q2+Vr+`
uniform vec4 uLaneA[${$e.segments}]; uniform vec4 uLaneB[${$e.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${$e.rectangles}]; uniform vec4 uRectB[${$e.rectangles}]; uniform vec4 uRectC[${$e.rectangles}];
uniform vec4 uMatA[${$e.mats}];
${wl}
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
  for (int i = 0; i < ${$e.segments}; i++) {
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
  for (int i = 0; i < ${$e.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${l0(M0.ox)},${l0(M0.oz)})) < 0.01;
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
    float wallX = ${wc(g1)};
    float pathX = ${wc(J3)};
    float vergeX = ${wc(Q3)};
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
    kind=eva.x<${l0(me.ramp.end)} && eva.y>=${l0(me.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${l0(me.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${l0(No.miguelInset)};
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
    float pitch = upperEva ? ${l0(me.ramp.pitch)} : 0.42;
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
      vec2 cover=clamp(min(vec2(2.*width),.5*northPixel+width-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*width/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float mortar=1.-(1.-cover.x)*(1.-cover.y);
      float rim=(1.-smoothstep(width,width+.012,slab.edge))*resolved(.048);
      // IMG_2974. Damp marks favour the middle and east courses near
      // the gate. Break the margins within individual tiles. Their
      // spread and the transition to the drier garden are estimates.
      float garden=smoothstep(21.8,26.,northGrid.x);
      float damp=(1.-garden)*mix(.16,1.,smoothstep(-.44,.08,-northGrid.y));
      float splash=smoothstep(.47,.61,wear+.17*tooth+.22*grain+.23*(seed-.5));
      float stain=damp*(.12+.88*splash)*(1.-.77*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired=mix(fired,vec3(.58,.304,.20),.36*garden);
      fired*=.82+.37*wear+.13*grain-.62*pitting;
      fired*=1.-.54*stain-.16*rim;
      float scuff=smoothstep(.27,.45,chip+.22*tooth)*rim;
      fired=mix(fired,vec3(.69,.49,.34),.39*scuff);
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth-.28*pitting);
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
      bool ramp=w1.x<${l0(No.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${l0(No.aggregate)} : 0.115;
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
    // Keep the three lane columns straight and use a provisional worn
    // cement return for the excess width, without moving the stair.
    if (laneFinish>0.) {
      vec2 offset=p-vec2(${l0(M0.ox)},${l0(M0.oz)});
      vec2 axis=vec2(${l0(M0.ax)},${l0(M0.az)});
      float along=-dot(offset,axis);
      float across=abs(dot(offset,vec2(-axis.y,axis.x)));
      float aa=min(.07,northPixel.y*.55);
      float apron=(1.-smoothstep(${l0(O0)}-.025,${l0(O0)},across))
        *smoothstep(1.5*pitch-aa,1.5*pitch+aa,northGrid.y);
      float footBand=1.-smoothstep(.24-aa,.24+aa,along);
      float amount=max(border*laneFinish,apron);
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
          float wear=vnoise2(p*7.)+.34*pebble;
          vec3 cement=vec3(.365,.31,.252)*(.82+.32*wear);
          stone=mix(stone,mix(cement,vec3(.46,.412,.341),footBand),apron);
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
      vec2 q = p-vec2(${o.at.map(l0).join(",")});
      vec2 cs = vec2(${l0(Math.cos(s))},${l0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(l0).join(",")});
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
      float across = (vnoise2(mat2(103.,26.,-38.,48.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(103.*tuftPixel.x+38.*tuftPixel.y,26.*tuftPixel.x+48.*tuftPixel.y)));
      float along = (vnoise2(mat2(42.,-59.,27.,115.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(42.*tuftPixel.x+27.*tuftPixel.y,59.*tuftPixel.x+115.*tuftPixel.y)));
      float stems = .64*across+.56*along;
      vec3 cut = mix(vec3(.138,.184,.075),vec3(.335,.29,.148),
        clamp(.15+straw+.51*stems+.42*wear,0.,1.));
      cut *= max(.29,1.+.16*clump+.27*shoot+.52*tip+.65*fibre+1.06*stems);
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
  for (int i = 0; i < ${$e.mats}; i++) {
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
  ${X3}
  ${K3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function nd(t="terracotta"){return T0({key:t,surface:Al+`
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
    float across=${l0(Ze.level.rampAcross[0])}-local.y;
    float joint=max(.001,g_fw);
    float back=smoothstep(.23-.5*joint,.23+.5*joint,depth);
    vec2 widths=vec2(${l0(Ze.measured.portal.noseTile[1])},.24);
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
}`})}function sd(){return T0({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${l0(Ze.level.rampLength)}+.001 &&
      local.y>=${l0(Ze.level.rampAcross[0])}-.001 && local.y<=${l0(O0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${l0(Ze.level.rampAcross[0])});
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
}`})}function ad(){return T0({key:"roof",surface:`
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
}`})}function U1(t=new I0(.28,.14,.07),o="timber"){return T0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float bottom = ${l0(j0+Sn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ei(t,o){return T0({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function rd(){return T0({key:"glass",physical:!0,surface:`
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
}`})}function cd(){const t=T0({key:"awning",surface:`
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
}`});return t.side=mo,t}function bc(t="leaves",o=.55){const e=T0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float vein = smoothstep(0.03, 0.0, abs(uv.x - 0.5)) * 0.25;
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
  return s;
}`});return e.side=mo,e}function _r(t=new I0(.2,.15,.11),o="bark"){return T0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function id(){return T0({key:"pot",surface:`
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
}`})}function Gr(t=null,o=new I0(.78,.78,.74),e="ceramic"){return T0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ld(){return T0({key:"coping",surface:`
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
}`})}function hd(){return T0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function dd(){return T0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function fd(){return T0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ud({centre:t,depths:o,steps:e}){return T0({key:"water",uniforms:{uBasin:{value:new Uo(...t,...o)},uFlight:{value:e?new Uo(...e.start,...e.forward):new Uo},uBend:{value:new tt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
uniform vec4 uBasin, uFlight;
uniform vec3 uBend;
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
  // wind ripples: long swell, cross chop and fine cat's-paw octaves
  float h = 0.0;
  h += sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004;
  h += (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02;
  h += (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
  h += (vnoise2(p * 9.0 + vec2(t * 0.6, -t * 0.4)) - 0.5) * 0.0028;
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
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
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.42, 0.42, 0.14) * depth * 1.7);
  // clear water: the floor colour comes through by absorption (no milky diffuse film on top)
  s.albedo = tile * absorb * (0.5 + 0.75 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.03, 0.12, 0.17) * 0.55;
  // Fresnel reflection on the rippled surface: warm amber sky low down, deep blue overhead, and the warm band of
  // sunlit cream / terracotta house fronts around the pool near the horizon (the SSR adds the exact facades on top)
  {
    vec2 e1 = vec2(0.03, 0.0);
    float hc = (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hx = (fbm2((p + e1) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hz = (fbm2((p + e1.yx) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1.yx) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    vec3 Nr = normalize(vec3(-(hx - hc) / 0.03 * 2.2, 1.0, -(hz - hc) / 0.03 * 2.2));
    vec3 Rr = reflect(V, Nr);
    float cosV = clamp(dot(-V, Nr), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
    float ry = max(Rr.y, 0.0);
    vec3 skyR = mix(vec3(1.0, 0.58, 0.28), vec3(0.3, 0.42, 0.72), smoothstep(0.05, 0.55, ry));
    float az = atan(Rr.z, Rr.x);
    float facade = 0.82 + 0.18 * vnoise2(vec2(az * 14.0, 0.0)) - 0.35 * smoothstep(0.55, 0.62, vnoise2(vec2(az * 40.0, ry * 30.0)));
    vec3 houseR = mix(vec3(1.0, 0.8, 0.55), vec3(0.85, 0.42, 0.25), smoothstep(0.13, 0.16, ry) * 0.7) * facade;
    float band = 1.0 - smoothstep(0.15, 0.2, ry);
    vec3 refl = mix(skyR * 0.75, houseR, band) * uSunColor * 0.16;
    s.emissive += refl * F * 2.3;
    s.albedo *= 1.0 - F * 0.6;
  }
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
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function pd(){return T0({key:"pooltile",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  float fw = pfwidth(q);
  float tres = 1.0 - smoothstep(0.006, 0.015, fw);
  vec3 c = mix(vec3(0.38, 0.72, 0.8), vec3(0.55, 0.86, 0.9), mix(0.5, hash21(t.id), tres));
  // blue waterline band
  c = mix(c, vec3(0.08, 0.26, 0.6), step(-0.08, wp.y) * step(wp.y, -0.02));
  float gr = (1.0 - smoothstep(0.0012, 0.0024 + fw, t.edge)) * tres;
  c = mix(c, vec3(0.75), gr * 0.5);
  s.albedo = c;
  s.rough = 0.25;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`})}function f2(t=6){return T0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function md(){const t=T0({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=mo,t}function ha(t,o){return T0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vd(){return T0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${l0(M0.ox)},${l0(M0.oz)});
  vec2 axis = vec2(${l0(M0.ax)},${l0(M0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${l0(Va.find(t=>t.side>0).bays[1])}
                          : ${l0(Va.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${l0(O0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${l0(j0+Sn+.019)}) < .002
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
}`})}function gd(){return T0({key:"soilmound",surface:`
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
}`})}function wd(t,o,e){const n=t.painted,s=t.ironBlack,a=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),$a(o(n),Array.from({length:25},(x,g)=>{const i=-5.22+g*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let x=0;x<12;x++){const g=-5.074+x*.079;e(a,11.51,11.55,g,g+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const x of[-5.66,-3.39]){e(n,11.65,11.78,x-.63,x+.63,4,5.92),e(a,11.63,11.66,x-.5,x+.5,4.1,5.72);for(let g=0;g<24;g++)e(a,11.592,11.633,x-.48,x+.48,4.11+g*.066,4.161+g*.066);e(n,11.55,11.79,x-.66,x+.66,5.73,5.85)}function r(x,g,i,c,f,h,u){const v=x-i/2,b=x+i/2,w=(k,m,y,S,P,A,E)=>e(k,m,y,g+(h>0?S:-P),g+(h>0?P:-S),c+A,c+E),M=u==="gate";M||w(t.glass,v,b,0,.035,0,f);for(const k of[v-.06,b])w(n,k,k+.06,-.012,M?.11:.122,-.04,f+.065);if(w(n,v-.09,b+.09,0,.11,f,f+.085),w(t.terracotta,v-.08,b+.08,0,.14,-.04,0),u==="grille"){for(let k=v;k<=b;k+=.106)w(s,k,k+.016,.118,.134,0,f);for(const k of[0,.19,f*.53,f-.18,f-.025])w(s,v,b,.104,.126,k,k+.024);for(const k of[v,b-.032])w(s,k,k+.032,.035,.14,0,f);w(a,x-.024,x+.024,.034,.06,0,f);return}const z=Math.ceil(i/.088);for(let k=0;k<z;k++){const m=v+k*i/z;w(k%5===1?t.timberBench:a,m,m+i/z-.003,.034,.063,.01,f)}for(const k of[v,x-.024,b-.048])w(a,k,k+.048,.06,.081,0,f);if(M){for(const k of[.01,f-.13])w(a,v,b,.064,.085,k,k+.112);w(t.brass,b-.14,b-.084,.064,.108,.89,1.04),w(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let k=.07;k<f-.06;k+=.06)w(a,v+.04,b-.04,.061,.09,k,k+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[x,g,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(x,g,i,1.58,1.55,1,"grille");for(const[x,g,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(x,g,i,4.19,1.56,1,"shutter");for(const[x,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(x,g,1.38,4.05,1.63,-1,"shutter");for(const[x,g,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,x,g,i-.22,i+.108,6.18,6.36),e(n,x,g,i-.16,i+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const x of[11.87,12.91])e(a,x,x+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const x of[29.55,31.97]){const g=x<31;e(n,g?x-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,g?x:32,g?29.68:x+.17,-1.86,-1.67,1.15,3.2),e(n,x-.03,x+.2,-1.9,-1.64,1.57,1.606)}$a(o(n),Array.from({length:43},(x,g)=>{const i=Math.cos(Math.PI*(1-g/42)),c=30.845+1.155*i,f=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const x of[27.19,27.94])e(n,x,x+.06,.875,1.035,.42,.998);for(const[x,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,x,g,.947,1.08,.41,.91),e(n,x,g,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const x of[31.86,32.056])for(const g of[-1.44,-1.226])e(s,x,x+.02,g,g+.02,2.58,2.89);const d=ei(new I0(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=Y3();l.name="cast-lid";const p=o(l);for(let x=0;x<48;x++){let g=function(f,h){const u=29.99+Math.cos(f)*.192;return[u,Pe(u)+h,-.63+Math.sin(f)*.192]};const i=x*Math.PI/24,c=(x+1)*Math.PI/24;for(const f of[1,-1]){const h=f>0?.004:-.01,u=[0,f,0],v=p.vertex([29.99,Pe(29.99)+h,-.63],u,0,0),b=w=>p.vertex(g(w,h),u,.192*Math.cos(w),.192*Math.sin(w));p.tri(v,b(f>0?c:i),b(f>0?i:c))}p.quad(g(i,-.01),g(i,.004),g(c,.004),g(c,-.01))}for(const[x,g,i]of[[0,9.79,-1.06],[0,Na,1.06],[es[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=x;c<g;c+=.54){const f=Math.min(g,c+.54);e(n,c,f,i-.06,i+.06,.21,Pe(c)+.114),e(n,c,f,i-.049,i+.049,Pe(c)+.112,Pe(c)+.124)}for(const x of[.45,26.08]){const g=Pe(x);for(let i=0;i<57;i++)e(d,x-.055,x+.055,-1+i*.035,-.982+i*.035,g-.004,g+.007);for(const i of[x-.066,x+.055])e(d,i,i+.011,-1,1,g-.008,g+.008)}for(const[x,g,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=Pe(x)+(x<4?.075:.007);e(d,x-i/2,x+i/2,g-i*.42,g+i*.42,c-.03,c),e(d,x-i*.46,x+i*.46,g-i*.38,g+i*.38,c,c+.004);for(let f=-5;f<=5;f++){const h=x+f*i*.075;e(d,h-.004,h+.004,g-i*.34,g+i*.34,c+.004,c+.006)}}for(const[x,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=Pe(x),c=x===1.8?2.83:.61;if(e(t.ironGreen,x-.065,x+.065,g-.065,g+.065,i,i+c),e(t.lanternPane,x-.11,x+.11,g-.11,g+.11,i+c-.16,i+c+.042),e(s,x-.133,x+.133,g-.133,g+.133,i+c+.04,i+c+.086),c>1){for(let f=0;f<9;f++){const h=.18-.017*f;e(s,x-h,x+h,g-h,g+h,i+c+.086+f*.02,i+c+.106+f*.02)}e(t.steel,x-.16,x+.16,g-.02,g+.086,i+2.28,i+2.39)}}}const _l=()=>T0({key:"eva-pressed-clay",surface:r5+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${l0(me.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${l0(me.face.porch)};
  bool tread=face==${l0(me.face.tread)};
  float approach=smoothstep(${l0(me.blendStart)},${l0(me.end)},uv.x);
  float pitch=(porch||tread)?${l0(me.porch.pitch)}:${l0(me.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${l0(me.porch.halfJoint)}:mix(${l0(me.clay.halfJoint)},${l0(me.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${l0(me.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Gl=()=>T0({key:"eva-lime",surface:`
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
}`}),Ei=()=>T0({key:"eva-earth",surface:`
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
}`});function xd(t,o=1,e=!0){const n=new ho;n.name="W2",n.position.set(no.ox,0,no.oz),n.rotation.y=Math.atan2(-no.az,no.ax);const s=_l(),a=Gl(),r=Ei(),d=new Map;function l(m){return d.has(m)||d.set(m,new R0),d.get(m)}function p(m,y,S,P,A,E,_){l(m).box(y,E,P,S,_,A)}function x(m,y,S,P,A,E=0,_=!1){const G=[y,...e1.filter(D=>D>y&&D<S),S];function T(D,W){return[D,Pe(D)+E,W+(_?Oo(D):0)]}for(let D=1;D<G.length;D++){const W=G[D-1],q=G[D];l(m).quadUV(T(W,P),T(W,A),T(q,A),T(q,P),[W,P],[W,A],[q,A],[q,P])}}let g=0;for(const m of me.drains)x(s,g,m-me.drainHalfWidth,-1,1),x(t.ironBlack,m-me.drainHalfWidth,m+me.drainHalfWidth,-1,1),g=m+me.drainHalfWidth;x(s,g,Ye,-1,1,0,!0);const i=m=>{const[y,S]=k0(no,...st(tn,me.ramp.end,-m));return[y,.5,S]};l(s).quadUV([Ye,Pe(Ye),Oo(Ye)-1],[Ye,Pe(Ye),Oo(Ye)+1],i(1.05),i(-1.05),[Ye,-1],[Ye,1],[Ye+me.gate-me.ramp.end,1.05],[Ye+me.gate-me.ramp.end,-1.05]),x(t.lawn,0,9.9,-6,-1,.07);for(const[m,y,S]of[[0,Na,3.6],[es[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])x(r,m,y,1,S,.06);for(const[m,y,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){x(s,m,y,1,S);for(const P of[m-.11,y])p(a,P,P+.11,1.1,S,.25,Pe(P)+.115)}x(s,20.78,23.61,-1.5,-1),x(s,11.45,16.3,-1.82,-1),x(s,9.9,11.45,-5.15,-1),p(a,9.79,9.9,-6,-1,.26,Pe(9.9)+.12),x(r,9.9,11.45,-6,-5.15,.06),p(a,9.9,11.45,-5.25,-5.15,.26,.918),x(s,24.24,29.5,1,1.24),p(a,24.32,28.55,1.21,3.24,.3,.67);function c(m,y,S,P,A=2){p(a,m,y,S,P,0,Pe((m+y)/2)+A)}c(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])c(m,m+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(a,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,y]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,m,y,-1.5,-1,0,Pe(m)+.29);const P=Pe(m)+.29;p(r,m+.066,y-.066,-1.5+.01,-1.078,P,P+.022),p(a,m,y,-1.078,-.992,P,P+.067);for(const A of[m,y-.066])p(a,A,A+.066,-1.5,-1.078,P,P+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(m,y,S,P,A,E,_=me.face.tread){const G=l(t.terracotta),T=[[m,E,S],[m,E,P],[y,E,P],[y,E,S]],D=T.map(([q,,j])=>[q,A,j]);G.quad(D[3],D[2],D[1],D[0]);for(let q=0;q<4;q++){const j=(q+1)%4;G.quad(D[q],D[j],T[j],T[q])}const W=l(s);W.seed=_,W.quadUV([m,E,S],[m,E,P],[y,E,P],[y,E,S],[m,S],[m,P],[y,P],[y,S]),W.seed=me.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,me.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const h=(m,y)=>[m,Pe(m)+y,Oo(m)-1],u=(m,y)=>[[30.82,y,-1.8],h(30.82,m),h(32,m),[32,y,-1.8]];Po(l(t.painted),u(0,.805),0,.32);const v=H3();v.name="porch-mat",Po(l(v),u(.015,.82),.015);for(const[m,y,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(E,_)=>[E,Pe(E),_],A=E=>Oo(E)-1;l(s).quadUV(P(m,S),P(m,A(m)),P(y,A(y)),P(y,S),[m,S-Oo(m)],[m,-1],[y,-1],[y,S-Oo(y)])}function b(m,y,S,P,A,E){const _=(G,T)=>[G,Pe(G)+A,T];Po(l(E),[_(m,P),_(m,Oo(m)-1-S),_(y,Oo(y)-1-S),_(y,P)],0,.25)}const w=34.18,M=(m,y)=>[m,Pe(m)+.19,y];b(32.08,w-.08,0,-2.27,.17,a),Po(l(r),[M(32.08,-2.27),M(32.08,Oo(32.08)-1.081),M(w-.08,Oo(w-.08)-1.081),M(w-.08,-2.27)],.02);for(const m of[32,w-.08])b(m,m+.08,0,-2.27,.24,a);const z=(m,y)=>[m,Pe(m)+.24,Oo(m)-1-y];Po(l(a),[z(32.08,.081),z(32.08,0),z(w-.08,0),z(w-.08,.081)],.07),b(w,Ye,0,-1.96,.17,a),c(34.18,Ye,-2.32,-1.91,2.27);const k=Ye-32.94;l(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),x(s,29.5,Ye,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),$a(l(t.painted),Array.from({length:31},(m,y)=>{const S=24.82+y*.047,P=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,P,.98],[S,P,1.32],[S,2.66,1.32]]}));for(const m of[24.9,26.02])p(a,m,m+.11,.986,1.31,.32,2.69);for(const[m,y]of[[24.24,24.9],[26.13,28.42]])p(a,m,y,1.006,1.262,2.61,2.716);p(a,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(a,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(a,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(a,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(a,31.91,32.04,.46,1.02,.31,6.26),p(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),wd(t,l,p),e&&zl(l,t,o);for(const[m,y]of d){const S=new X0(y.build(),m);S.name=m===s?"W2-clay":m===a?"W2-lime":m===r?"W2-earth":"W2-"+(Object.keys(t).find(P=>t[P]===m)??(m.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function bd(t,o){const e=new ho;e.name="W2-planting",e.position.set(no.ox,0,no.oz),e.rotation.y=Math.atan2(-no.az,no.ax);const n=new Map;zl(r=>(n.has(r)||n.set(r,new R0),n.get(r)),t,o);const s=new Set(Object.values(t)),a=Array.from(n,([r,d])=>{const l=new X0(d.build(),r);return l.name="W2-"+(Object.keys(t).find(p=>t[p]===r)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const r of a)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},e}function yc(t,o,e,n,s,a=s*.86){const[r,d]=st(o,e,n);return{id:t,x:r,z:d,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:O1,across:H1}=Ze.pebbleMat,Tl={id:"B0",lanes:ln,rectangles:To,mats:[yc("walkway",M0,(O1[0]+O1[1])/2,(H1[0]+H1[1])/2,(O1[1]-O1[0])/2,(H1[1]-H1[0])/2),yc("inner",Ce,4.85,0,.76),yc("miguel",Xe,4.9,0,.8)]};function Mc(t){return{value:new Uo(t.ox,t.oz,t.ax,t.az)}}function yd(t){const o=s3(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Mc(tn),uSouth:Mc(Qe),uGateway:Mc(_e),uDeck:{value:new Uo(re.x0,re.x1,re.z0,re.z1)}}}function Ns(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function El(t){return Ns(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const as={cervantes:Mi(0),west:fe(2,0),eva:Wn(0),east:Wn(Ye),south:Zn(0,0),alberto:fe(Sa,0)},Os=[{id:"B0",bounds:o1,joins:["cervantes","east","south","alberto"],surface:Tl},{id:"E1",bounds:Ns([as.alberto,fe(Wa,0)],6),joins:["alberto"]},{id:"W1",bounds:Ns([as.west,as.cervantes,fe(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ns([Us(-2,-2),Us(-2,10.5),Us(53,-2),Us(53,10.5),as.west,as.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ns([as.eva,as.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ns(Ra.flatMap(({a:t,b:o,l:e,r:n,t:s,s:a})=>[Zn(t,e),Zn(t,s),Zn(o,n),Zn(o,a)]),4),joins:["south"]}],a1=El(Os.map(t=>t.bounds)),Md={x0:-245,x1:-75,z0:-35,z1:135},ql=El([Md,j5,Ns([[a1.x0,a1.z0],[a1.x1,a1.z1]],12)]),kd=Os.flatMap(t=>t.surface?[t.surface]:[]);function zd(t,o,e){const n=[{id:"W1",build:()=>M3(o,e)},{id:"W2",build:()=>bd(o,e)}],s=new Set(Os.map(r=>r.id));if(s.size!==Os.length)throw Error("Duplicate section ID");for(const[r,[d,l]]of Object.entries(as)){const p=Os.filter(x=>x.joins.includes(r));if(p.length!==2||p.some(({bounds:x})=>d<x.x0||d>x.x1||l<x.z0||l>x.z1))throw Error("Unpaired or uncovered join "+r)}const a=n.map(({id:r,build:d})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const l=Os.find(i=>i.id===r).bounds;let p;function x(){p==null||p.userData.dispose(),p=void 0}function g(i,c,f){const h=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!p&&h<=26)p=d(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&h>(f?26:32))x();else return!1;return!0}return{update:g,release:x}});return{update(r,d,l=!1){let p=!1;for(const x of a)x.update(r,d,l)&&(p=!0);return p},dispose(){for(const r of a)r.release()}}}function Sd(){const t=Ci.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float getShadow(`,e=t.indexOf("float getShadow("),n=t.indexOf(`
	}`,e)+3;Ci.shadowmap_pars_fragment=t.slice(0,e)+o+t.slice(e+16,n)+`
#endif
`+t.slice(n)}function Pd(t,o,e,n){const s=n??a1,a=n??ql,r=new tt((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(r),t.target.updateMatrixWorld();const d=r.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(r),l.updateMatrixWorld(!0);const p=l.matrixWorldInverse.copy(l.matrixWorld).invert(),x=n?[n]:Os.map(S=>S.bounds);let g=1/0,i=-1/0,c=1/0,f=-1/0;const h=new tt;for(const S of x)for(const P of[S.x0-3,S.x1+3])for(const A of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])h.set(P,E,A).applyMatrix4(p),g=Math.min(g,h.x),i=Math.max(i,h.x),c=Math.min(c,h.y),f=Math.max(f,h.y);let u=1/0,v=-1/0;for(const S of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const A of[n?-4:-1,14])h.set(S,A,P).applyMatrix4(p),u=Math.min(u,-h.z),v=Math.max(v,-h.z);l.left=g,l.right=i,l.bottom=c,l.top=f,l.near=Math.max(.5,u-5),l.far=v+5,l.updateProjectionMatrix();const b=i-g,w=f-c,M=e/Math.max(b,w),z=Math.min(e,Math.max(256,Math.ceil(b*M/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(w*M/64)*64));t.shadow.mapSize.set(z,k),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const m=l.far-l.near,y=Math.max(b,w)/e;return t.shadow.bias=-.05/m,t.shadow.normalBias=y*2.6,t.shadow.radius=1,ee.uPcss.value.set(m,y,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:y}}const u2="villacana-pilot-settings-v2";class p2{constructor(o={}){g0(this,"value");g0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(u2)??"{}")}catch{}this.value={...Qi,...e,...o},this.value.quality in us||(this.value.quality=Qi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(u2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Id(){const{scene:t}=await new xh().loadAsync(t5("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(vs.x,vs.soil-.012,vs.z),t.rotation.y=vs.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof X0))return;const e=o.material,n=e.name==="banana-leaf";o.material=T0({key:e.name,params:{side:mo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),t}const Yr=A1.terraces.find(t=>t.id==="north-pool-north-patios"),D1=A1.terraces.find(t=>t.id==="north-pool-west-terrace"),io=D1.rise,m2=D1.outline,Y1=D1.planting,As=Yr.rise,Ad=Yr.planting;function Dl({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},a)=>{const r=t[a],d=t[(a+1)%t.length],l=Math.hypot(d[0]-r[0],d[1]-r[1]),p=(d[0]-r[0])/l,x=(d[1]-r[1])/l,g=(f,h=0)=>[r[0]+p*f+x*h,r[1]+x*f-p*h],i=o.find(f=>f.edge===a),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:s,point:g,dx:p,dz:x,len:l,solid:c,cut:i,rise:e}})}const jl=Dl(Yr),Gn=Dl(D1);function _d(t,o){const e=[],{thickness:n,coping:s}=D1.face;for(const{point:a,kind:r,dx:d,dz:l,len:p,cut:x,rise:g}of Gn){const i=(A,E,_,G,T,D,W)=>{const[q,j]=a((E+_)/2,(G+T)/2);A.obox(q,j,d,l,_-E,T-G,D,W)};if(!x){if(e.push(a(0)),r==="house")continue;i(t.stucco,-.04,p+.04,0,n,-.06,g-.005),r==="face"&&i(t.painted,-.04,p+.04,-s.overhang,n,g-.005,g+s.height);continue}const{stair:c,width:f}=x,h=g/c.risers,u=(c.risers-1)*c.tread;e.push(a(0),a(0,u),a(f,u),a(f));for(const A of[-n,f])i(t.stucco,A,A+n,0,u,-.06,g-.005),i(t.painted,A,A+n,0,u,g-.005,g+s.height);const v=(A,E,_)=>{const[G,T]=a(A,E);return[G,_,T]};for(let A=0;A<c.risers;A++){const E=A*c.tread,_=A*h,G=A===c.risers-1;i(t.terra,0,f,E,G?E+.04:u,_,_+h-(G?.004:0));const T=Math.round(f/(h*.8));o.quadUV(v(0,E-.002,_),v(f,E-.002,_),v(f,E-.002,_+h),v(0,E-.002,_+h),[0,0],[T,0],[T,1],[0,1])}const b=f-.08,w=.12,M=u+.35,z=A=>h+.9+(g-h)*(A-w)/(M-w);for(const A of[w,u/2,M]){const E=h*Math.min(c.risers,1+Math.floor(A/c.tread));i(t.ironB,b-.02,b+.02,A-.02,A+.02,E-.004,z(A)),i(t.ironB,b-.049,b+.049,A-.05,A+.05,E-.003,E+.012),i(t.ironB,b-.031,b+.031,A-.031,A+.031,E+.011,E+.037),i(t.ironB,b-.025,b+.025,A-.025,A+.025,z(A)-.067,z(A)-.036)}const k=t.ironB,m=.0225,y=A=>[v(b-m,A,z(A)-m),v(b+m,A,z(A)-m),v(b+m,A,z(A)+m),v(b-m,A,z(A)+m)],S=y(w-m),P=y(M+m);k.quad(...S),k.quad(P[3],P[2],P[1],P[0]);for(let A=0;A<4;A++){const E=(A+1)%4;k.quad(S[A],P[A],P[E],S[E])}}o.horizontal(e,io),Ed(t,io,o)}function Gd(t){const o=new R0,e=[],{thickness:n,coping:s}=Yr.face,a=As;for(const{kind:r,point:d,dx:l,dz:p,solid:x,cut:g}of jl){const i=(w,M,z,k,m,y,S)=>{const[P,A]=d((M+z)/2,(k+m)/2);w.obox(P,A,l,p,z-M,m-k,y,S)};if(e.push(d(0)),r==="house")continue;for(const[w,M]of x){const z=w===0?w-.02:w,k=g&&w===0?M:M+.02;i(t.stucco,z,k,0,n,-.06,a-.005),r==="face"&&i(t.painted,z,k,-s.overhang,n,a-.005,a+s.height)}if(!g)continue;const{at:c,width:f,stair:h}=g,u=c+f,v=h.tread,b=a/h.risers;e.push(d(c),d(c,v),d(u,v),d(u)),i(t.stucco,c,u,0,v,-.06,b-.004),i(t.stucco,c,u,v,v+.04,b-.006,a-.004),o.horizontal([d(c),d(c,v),d(u,v),d(u)],b);for(const w of[0,v]){const M=w===0?b:a;i(t.painted,c,u,w-.004,w+.052,M-.018,M+.006)}for(const w of[c-n,u])i(t.stucco,w,w+n,n-.002,v,-.06,a-.005),i(t.painted,w,w+n,n,v,a-.005,a+s.height)}return o.horizontal(e,a),_d(t,o),o}const Wl=[0,.2,.7,.7],Rl=[.86,.2,1,.9],Cl=[0,0,.7,.7];function kc(t,o,e){const{at:n,turn:s=0}=Ke.furniture.find(c=>c.id===t),a=t==="nw-terrace-bistro"?".2,.205":".205,.2",r=s*Math.PI/180,d=Math.cos(r),l=Math.sin(r),[p,x,g,i]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${x}),vec2(${g/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${a}),.015,.455);`).join(`
`)}
    }
  }`}function zc(t,o){const{at:e,turn:n=0}=Ke.furniture.find(d=>d.id===t),s=n*Math.PI/180,a=Math.cos(s),r=Math.sin(s);return`{
    vec2 q=mat2(${a},${r},${-r},${a})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Td(){return T0({key:"north-patio-stone",surface:Vr+`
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
  if(wn.y>.99 && abs(wp.y-${As.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${zc("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${zc("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${zc("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${io.toFixed(3)})<.001) {
    float contact=1.;
    ${kc("nw-terrace-table",Wl,[[0,-.42]])}
    ${kc("nw-terrace-dining",Rl,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${kc("nw-terrace-bistro",Cl,[[-.62,0],[.62,0]])}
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
}`})}function Ed(t,o,e){const n=t.painted;function s(f){const{at:h,turn:u=0}=Ke.furniture.find(m=>m.id===f),v=u*Math.PI/180,b=Math.cos(v),w=Math.sin(v);function M(m,y,S,P,A,E){const _=h[0]+b*m+w*y,G=h[1]-w*m+b*y;if(n.obox(_,G,b,-w,S,P,o+A,o+E),A>0){const T=(D,W)=>[_+(D*b*S+W*w*P)/2,o+A,G+(W*b*P-D*w*S)/2];n.quad(T(-1,-1),T(1,-1),T(1,1),T(-1,1))}}function z(m,y,S,P){for(const _ of[-1,1]){for(const G of[-1,1])M(m+_*(S/2-.048),y+G*(P/2-.048),.041,.041,0,.728);M(m,y+_*(P/2-.048),S-.112,.032,.667,.725),M(m+_*(S/2-.048),y,.032,P-.112,.667,.725)}const A=8,E=(S-.06)/A;for(const _ of[-1,1])M(m+_*(S/2-.015),y,.03,P,.725,.755),M(m,y+_*(P/2-.015),S-.06,.03,.725,.755);for(let _=0;_<A;_++)M(m+(_-3.5)*E,y,E-.004,P-.06,.726,.754)}function k(m,y,S,P=!1){const A=(E,_,G,T,D,W)=>P?M(m+_*S,y+E,T,G,D,W):M(m+E,y+_*S,G,T,D,W);for(const E of[-1,1])A(E*.205,-.2,.03,.03,0,.42),A(E*.205,.2,.03,.03,0,.865);A(0,0,.46,.46,.42,.455);for(let E=0;E<5;E++){const _=.485+E*.08;A(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:k}}const a=s("nw-terrace-table");a.table(...Wl),a.chair(0,-.42,-1);const[r,d]=Ke.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(r,d,1,0,.43,.43,o,o+.075),n.obox(r,d,1,0,.042,.042,o+.075,o+2.54),n.obox(r,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,h,u)=>{const v=f*Math.PI/8;return[r+u*Math.cos(v),o+h,d+u*Math.sin(v)]},p=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),x=f=>l(f,2.2,f%2?.054:.08),g=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(p(f),x(f),x(f+1),p(f+1)),e.quad(x(f),g(f),g(f+1),x(f+1));const i=s("nw-terrace-dining");i.table(...Rl);for(const f of[-1,1])for(const h of[-.25,.25])i.chair(.86+h,.2+f*.75,f);const c=s("nw-terrace-bistro");c.table(...Cl);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:Ll,lantern:qd,shoulderStations:Aa}=bh,Fl=-.36,Nl=[{centre:Aa[0],shift:Fl},{centre:Aa[1],shift:0},{centre:Ll,shift:0}],Ks=H0(co.lane.to,[co.lane.to[0]-co.lane.from[0],co.lane.to[1]-co.lane.from[1]]),Vl=.0101,kn=.742,Dd=(t,o)=>st(Ks,-t+Vl*o,o);function jd(t,o){if(Math.abs(t-Ks.ox)>2.1||Math.abs(o-Ks.oz)>2.1)return!1;const[e,n]=k0(Ks,t,o),s=-e+Vl*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Wd(t){const o=(e,n,s,a)=>{const r=a.map(([d,l])=>Dd(d,n*l));n<0&&r.reverse(),e.horizontal(r,s);for(let d=0;d<r.length;d++){const[l,p]=r[d],[x,g]=r[(d+1)%r.length];e.quad([l,-.012,p],[x,-.012,g],[x,s,g],[l,s,p])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,a=n?7.34:1.81,r=kn,d=.886,l=d-.006;o(t.painted,e,n?.5:.208,[[r,r],[s,r],[s,d],[d,d],[d,a],[r,a]]),n?o(t.coir,e,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,a],[l,a]]):o(t.coir,e,.138,[[l,l],[s,l],[s,a],[l,a]])}}function Rd(t){const[,o,e]=ln.find(d=>d.id==="cervantes").pts,n=H0(o,[e[0]-o[0],e[1]-o[1]]),s=(d,l,p,x,g,i,c)=>{const[f,h,u,v]=Se(n,l,p,-g,-x),b=([w,M],z)=>[w,z,M];d.quad(b(v,i),b(u,i),b(u,c),b(v,c)),d.quad(b(h,i),b(f,i),b(f,c),b(h,c)),d.horizontal([f,h,u,v],c)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),en(t.painted,n,1.85,.91,5.99,-1.9,-1.87),en(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[a,r]=st(n,3.45,-1.385);t.coir.obox(a,r,n.ax,n.az,4.55,1.045,-.01,.138)}function Cd(t){const o=new R0,e=(a,r,d,l,p,x)=>{const[g,i]=st(Ks,-(a+r)/2,(d+l)/2);o.obox(g,i,Ks.ax,Ks.az,r-a,l-d,p,x)};o.seed=-1,e(.768,1.205,-kn,kn,-.006,.0015),o.seed=0,e(.9,1.06,-kn,kn,.0015,.003),o.seed=1,e(.9,.914,-kn,kn,.003,.006),e(1.046,1.06,-kn,kn,.003,.006);for(let a=0;a<=49;a++){const r=(a-24.5)*.03;e(.914,1.046,Math.max(-kn,r-.008),Math.min(kn,r+.008),.003,.006)}const n=T0({key:"elena-corner-drain",surface:`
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
}`}),s=new X0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function en(t,o,e,n,s,a,r){t.horizontal(Se(o,n,s,a,r),e,!1)}function $l(t){const o=(n,s,a,r,d,l,p)=>{const[x,g]=st(t,(s+a)/2,(r+d)/2);n.obox(x,g,t.ax,t.az,a-s,d-r,l,p)};return{box:o,cap:(n,s,a,[r,d,l,p],[x,g,i,c])=>{o(n,r,d,l,p,s,a),r<x&&en(n,t,s,r,x,l,p),g<d&&en(n,t,s,g,d,l,p),l<i&&en(n,t,s,x,g,l,i),c<p&&en(n,t,s,x,g,c,p)}}}function Ld(t){const{from:o,to:e}=co.lane,n=H0(o,[e[0]-o[0],e[1]-o[1]]),{box:s,cap:a}=$l(n);s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:r,height:d,width:l}=co.gardenWindow,p=-1.5-l/2,x=-1.5+l/2,g=r+d;s(t.timberDark,19.675,19.715,p,x,r,g);for(let m=0;m<24;m++){const y=r+m*d/24;s(t.timberDark,19.713,19.73,p+.025,x-.025,y,y+d/24-.007),m>0&&en(t.timberDark,n,y,19.715,19.73,p+.025,x-.025)}s(t.painted,19.66,19.84,p-.045,x+.045,r-.075,r-.021),en(t.painted,n,r-.075,19.68,19.84,p-.045,x+.045),a(t.terra,r-.021,r+.005,[19.66,19.855,p-.053,x+.053],[19.66,19.84,p-.045,x+.045]);for(let m=0;m<=6;m++){const y=p+.02+m*(l-.04)/6;s(t.ironG,19.782,19.802,y-.009,y+.009,r,g)}for(const m of[r+.05,g-.055]){s(t.ironG,19.798,19.822,p,x,m,m+.023);for(const y of[p+.02,x-.02])s(t.ironG,19.672,19.8,y-.012,y+.012,m,m+.023)}const i=st(n,18.55,1.16),c=st(n,19.55,.819),f=c[0]-i[0],h=c[1]-i[1],u=Math.hypot(f,h);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,f/u,h/u,u,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);for(const m of[-1,1]){const y=m*(O0+.125),S=(P,A,E,_,G)=>{const[T,D]=st(M0,(P+A)/2,y);t.painted.obox(T,D,M0.ax,M0.az,A-P,2*E,_,G),en(t.painted,M0,_,P,A,y-E,y+E)};S(-.325,-.29,.153,.776,1.633),S(-.339,.014,.182,1.633,1.67),S(-.357,.043,.201,1.67,1.75),S(-.367,.049,.206,1.75,1.768)}const{station:v,offset:b}=qd,w=(m,y,S,P,A,E)=>{s(t.ironB,m,y,S,P,A,E),en(t.ironB,n,A,m,y,S,P)};w(v-.044,v+.044,1.333,1.373,1.816,2.112);for(const m of[1.86,2.046])w(v-.018,20.076,1.35,1.389,m,m+.032);w(v-.016,v+.016,b-.016,1.35,1.971,2.001),w(v-.021,v+.021,b-.021,b+.021,1.95,2.04);const M=(m,y)=>{const S=m/28,P=S*Math.PI*1.7,A=.128-.105*S+(y<2?.009:-.009),[E,_]=st(n,v+(y===0||y===3?.011:-.011),1.208+A*Math.cos(P));return[E,1.93-A*Math.sin(P),_]};for(let m=0;m<28;m++)for(let y=0;y<4;y++){const S=(y+1)%4;t.ironB.quad(M(m,y),M(m,S),M(m+1,S),M(m+1,y))}t.ironB.quad(M(28,0),M(28,1),M(28,2),M(28,3));const z=(m,y,S)=>w(v-m,v+m,b-m,b+m,y,S);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const k=(m,y,S,P,A,E)=>{const _=(G,T,D,W=0)=>{const q=G%4<2?1:-1,j=(G+1)%4<2?1:-1,[R,C]=st(n,v+q*T-j*W,b+j*T+q*W);return[R,D,C]};for(let G=0;G<4;G++)if(m.quad(_(G,S,y),_(G+1,S,y),_(G+1,A,P),_(G,A,P)),E)for(const T of[G,G+1]){const D=T===G?E:-E,W=_(T,S+.002,y),q=_(T,S+.002,y,D),j=_(T,A+.002,P,D),R=_(T,A+.002,P);D>0?t.ironB.quad(W,q,j,R):t.ironB.quad(q,W,R,j)}};k(t.ceramic,2.065,.072,2.294,.112,.012),k(t.ironB,2.315,.121,2.369,.03,0),k(t.ironB,2.384,.014,2.404,.027,0),k(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((i[0]+c[0])/2+.15*n.cx,(i[1]+c[1])/2+.15*n.cz,f/u,h/u,u,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:m,shift:y}of Nl){const[S,P]=st(n,0,y);Fd(t,{...n,ox:S,oz:P},m,y?2.24:2.04)}Wd(t),Rd(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Fd(t,o,e,n){const{box:s,cap:a}=$l(o),r=(l,p,x,g,i,c,f)=>s(l,e+p,e+x,g,i,c,f);r(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),r(t.painted,-.565,.565,1.925,n,.34,1.82),r(t.painted,-.63,.63,1.57,2.02,.055,.37),en(t.painted,o,.055,e-.63,e+.63,1.57,2.02),a(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),r(t.terra,-.475,.475,1.805,1.95,1.365,1.404),en(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),en(t.stucco,o,1.81,e-.565,e+.565,n,2.415),a(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),a(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){r(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const p of[-.548,.548])r(t.ironG,p-.01,p+.01,1.615,1.932,l,l+.018)}const d=(l,p,x)=>{const[g,i]=st(o,e+l,p);return[g,x,i]};for(let l=0;l<11;l++){const p=(l-5)*.109,x=l%2===1,g=(c,f)=>{const h=x?20:1,u=(v,b)=>{const w=Math.PI*(4*v/h+b/2+.25);return d(p+.013*Math.cos(w),1.608+.013*Math.sin(w),c+(f-c)*v/h)};for(let v=0;v<h;v++)for(let b=0;b<4;b++)t.ironG.quad(u(v,b),u(v+1,b),u(v+1,b+1),u(v,b+1))};if(!x){g(.4,2.409);continue}g(.4,1.526),g(1.654,2.409);const i=(c,f,h)=>{const u=Math.PI*c/8;return d(p+(.045+f)*Math.cos(u),h,1.59+(.069+f)*Math.sin(u))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const h=f===1.618?c:c+1,u=2*c+1-h;t.ironG.quad(i(h,.008,f),i(u,.008,f),i(u,-.008,f),i(h,-.008,f))}for(const f of[-.008,.008]){const h=f<0?c:c+1,u=2*c+1-h;t.ironG.quad(i(h,f,1.618),i(u,f,1.618),i(u,f,1.598),i(h,f,1.598))}}}}function Nd(t,o){const e=new R0;for(const{centre:a,shift:r}of Nl){const[d,l]=st(o,0,r),p={...o,ox:d,oz:l},x=(g,i,c,f,h,u)=>{const[v,b]=st(p,a+g,(c+f)/2);e.obox(v,b,p.ax,p.az,i,f-c,h,u)};e.seed=-1,x(0,.88,1.896,1.95,1.4,2.425);for(const g of[-.22,.22]){e.seed=0;for(const i of[g-.194,g+.194])x(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){x(g,.35,1.852,1.905,i,i+.052);const c=a+g;i>1.404&&en(e,p,i,c-.172,c+.172,1.852,1.896)}for(let i=0;i<22;i++){e.seed=1+i+(g>0?22:0);const c=1.456+.039*i+(i>=11?.052:0),f=(u,v,b)=>{const[w,M]=st(p,a+g+u*.174,1.852+v);return[w,c+b,M]},h=(u,v,b,w)=>e.quad(f(1,u,v),f(-1,u,v),f(-1,b,w),f(1,b,w));h(0,0,0,.007),h(0,.007,.003,.0115),h(.003,.0115,.048,.034),h(.048,.024,0,0)}}}const n=T0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Aa[0]}) < 1.;
  float u = gate ? station - ${Aa[0]} :
    (abs(station - ${Aa[1]}) < 1. ? station - ${Aa[1]} : station - ${Ll});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Fl} : 0.);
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
}`}),s=new X0(e.build(),n);s.name="elena-grille-shutter",s.castShadow=s.receiveShadow=!0,t.add(s)}function Vd(t,o){const{from:e,to:n}=co.lane,s=H0(e,[n[0]-e[0],n[1]-e[1]]);Nd(t,s),Cd(t);const a=(S,P,A)=>{const[E,_]=st(s,S,P);return new tt(E,A,_)},r=s0(2461),d=new R0,l=[],p=[],x=new tt(0,1,0),g=(S,P,A,E)=>{const _=P.clone().sub(S).normalize(),G=new tt(-s.cx,0,-s.cz).cross(_).normalize(),T=_.clone().cross(G),D=(j,R,C)=>{const V=C*Math.PI/3;return j.clone().addScaledVector(G,R*Math.cos(V)).addScaledVector(T,R*Math.sin(V)).toArray()},W=S.clone().addScaledVector(_,-A*.55),q=P.clone().addScaledVector(_,E*.55);for(let j=0;j<6;j++)d.quad(D(W,A,j),D(W,A,j+1),D(q,E,j+1),D(q,E,j))},i=(S,P)=>{g(S,P,.007,.002);for(let A=0;A<9;A++){const E=S.clone().lerp(P,.2+.1*A),_=A*2.4+r()*.5,G=new tt(Math.cos(_),r()-.53,Math.sin(_)).normalize(),T=new gn().setFromUnitVectors(x,G);T.multiply(new gn().setFromAxisAngle(x,r()*Math.PI));const D=.061+.047*r();l.push(new Ve().compose(E,T,new tt(D,D,D))),p.push(new I0(.066,.147,.031).multiplyScalar(.58+r()*.83))}},c=(S,P,A)=>{const E=new Ss(S),_=6*(S.length-1),G=E.getPoints(_),T=new tt(-s.cx,0,-s.cz),D=G.map((W,q)=>{const j=E.getTangent(q/_),R=T.clone().cross(j).normalize(),C=j.clone().cross(R),V=Y0.lerp(P,A,q/_)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(Y,N)=>{const $=N*Math.PI/5+.016*q,B=V*(1+.09*Math.cos(3*$+.13*q));return W.clone().addScaledVector(R,B*Math.cos($)).addScaledVector(C,B*Math.sin($)).toArray()})});for(let W=1;W<D.length;W++){const q=D[W-1],j=D[W];for(let R=0;R<10;R++)d.quad(q[R],q[(R+1)%10],j[(R+1)%10],j[R])}return G},f=a(28.33,1.875,1.015),h=c([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),f,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),u=[c([f,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),c([h[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),c([h[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),c([h[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),c([h[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const S of u)for(let P=0;P<7;P++){const A=S[Math.round((S.length-1)*(.13+.14*P))],E=new tt((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);i(A,A.clone().add(E).addScaledVector(new tt(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),E=a(P,A,.15),_=a(P,A,.35+r()*.09);g(E,_,.016,.011);for(let G=0;G<11;G++){const T=G*2.4+r()*.3,D=a(P+.105*Math.cos(T),A+.15*Math.sin(T),.43+r()*.21);i(E.clone().lerp(_,.35+.065*G),D)}}const v=[c([u[0][12],a(28.16,1.83,1.36),a(28.22,1.81,1.51)],.024,.008),c([u[0][20],a(27.87,1.83,1.48),a(27.91,1.85,1.67),a(27.86,1.84,1.83),u[2][15]],.028,.008),c([u[2][7],a(28.15,1.82,2.08),a(28.21,1.81,2.32),a(28.16,1.8,2.53)],.015,.004)],b=new tt(-s.cx,0,-s.cz),w=new tt(s.ax,0,s.az),M=(S,P,A,E,_)=>{const G=new gn().setFromUnitVectors(x,P.normalize());G.multiply(new gn().setFromAxisAngle(x,r()*Math.PI)),l.push(new Ve().compose(S,G,new tt(A*E,A,A))),p.push(_)};for(const S of[...v,u[0],u[2],u[3],h.slice(15)])for(let P=2;P<S.length;P+=3){const A=S[P],E=r()*.18+.055,_=A.clone().addScaledVector(w,(r()-.5)*.3).addScaledVector(b,.045+r()*.105).addScaledVector(x,E);g(A,_,.005,.0018);for(let G=0;G<8;G++){const T=G*2.4+P,D=w.clone().multiplyScalar(Math.cos(T)).addScaledVector(b,.4+.65*Math.sin(T)).addScaledVector(x,r()-.9),W=new I0(.042,.087,.027).lerp(new I0(.145,.182,.044),r()**3);M(A.clone().lerp(_,.16+.12*G),D,.078+.046*r(),1.24,W)}}const z=(S,P,A,E)=>{const _=a(S,1.45,P);for(let G=0;G<212;G++){const T=.5+.5*Math.cos(G*2.39996),D=r()*Math.PI*1.26-.63*Math.PI,W=1.36*T-.36,q=Math.sqrt(1-W*W),j=w.clone().multiplyScalar(q*Math.sin(D)).addScaledVector(b,q*Math.cos(D)).addScaledVector(x,.85*W),R=_.clone().addScaledVector(j,A*.87),C=_.clone().addScaledVector(j,A*(.96+.12*r())).addScaledVector(x,.015+r()*.032);g(R,C,.003,.0016);const Y=E&&r()<.29?new I0(.32,.35,.076):new I0(.059,.126,.038);for(let N=0;N<5;N++){const $=2.4*N+G,B=j.clone().multiplyScalar(.6).addScaledVector(x,.24+r()*.56).addScaledVector(b,.85*Math.cos($)).addScaledVector(w,.85*Math.sin($)),X=Y.clone().multiplyScalar((.54+r()*.82)*(.82+.38*T));M(R.clone().lerp(C,.32+.17*N),B,.071+r()*.043,1.08,X)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const k=new jo;k.setAttribute("position",new Ge([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),k.setAttribute("uv",new Ge([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),k.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),k.computeVertexNormals();const m=new bi(k,o.leaves,l.length);l.forEach((S,P)=>{m.setMatrixAt(P,S),m.setColorAt(P,p[P])});const y=new X0(d.build(),o.bark);y.name="elena-grille-cane",m.name="elena-grille-leaves";for(const S of[y,m])S.castShadow=S.receiveShadow=!0,t.add(S)}const $d=new Set(ts.map(t=>t.id)),Bd=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),D0=(t,o,e)=>[t,o,e],N0=(t,o,e)=>new tt(t,o,e);function Ud(){const t=T0({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function dn(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function bn(t,o){return Io(t)>0===o?t:[...t].reverse()}function Od(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],a=t[(e+2)%t.length],r=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(r)<1e-4)continue;const d=r>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function In(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,xt(e,n));return Number.isFinite(o)?o:-1}function Gt(t,o,e,n,s,a,r,d,l,p=d){if(a<=1e-4||r<=1e-4||l<=d)return;const x=-s,g=n,i=a*.5,c=r*.5,f=(z,k)=>[o+n*z+x*k,e+s*z+g*k],h=f(-i,-c),u=f(i,-c),v=f(i,c),b=f(-i,c),w=d-p,M=(z,k)=>t.quad(D0(z[0],d,z[1]),D0(k[0],d,k[1]),D0(k[0],l,k[1]),D0(z[0],l,z[1]),0,w);M(u,h),M(v,u),M(b,v),M(h,b),t.quad(D0(h[0],l,h[1]),D0(b[0],l,b[1]),D0(v[0],l,v[1]),D0(u[0],l,u[1])),t.quad(D0(u[0],d,u[1]),D0(v[0],d,v[1]),D0(b[0],d,b[1]),D0(h[0],d,h[1]))}function pe(t,o,e,n,s,a,r=s,d=a,l=Math.min(s,r),p=t,x=t){const g=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(g,i);if(c<.01||a<=s||d<=r)return;const f=g/c,u=-(i/c)*n*.5,v=f*n*.5,b=[o[0]-u,o[1]-v],w=[o[0]+u,o[1]+v],M=[e[0]-u,e[1]-v],z=[e[0]+u,e[1]+v],k=s-l,m=r-l;p.quadUV(D0(M[0],r,M[1]),D0(b[0],s,b[1]),D0(b[0],a,b[1]),D0(M[0],d,M[1]),[0,m],[c,k],[c,a-l],[0,d-l]),x.quadUV(D0(w[0],s,w[1]),D0(z[0],r,z[1]),D0(z[0],d,z[1]),D0(w[0],a,w[1]),[0,k],[c,m],[c,d-l],[0,a-l]),t.quadUV(D0(b[0],s,b[1]),D0(w[0],s,w[1]),D0(w[0],a,w[1]),D0(b[0],a,b[1]),[0,k],[n,k],[n,a-l],[0,a-l]),t.quadUV(D0(z[0],r,z[1]),D0(M[0],r,M[1]),D0(M[0],d,M[1]),D0(z[0],d,z[1]),[0,m],[n,m],[n,d-l],[0,d-l]),t.quad(D0(b[0],a,b[1]),D0(w[0],a,w[1]),D0(z[0],d,z[1]),D0(M[0],d,M[1])),t.quad(D0(M[0],r,M[1]),D0(z[0],r,z[1]),D0(w[0],s,w[1]),D0(b[0],s,b[1]))}function Ee(t,o,e,n,s,a=s,r=.08){const d=e[0]-o[0],l=e[1]-o[1],p=Math.hypot(d,l);if(p<.01)return;const x=d/p,g=l/p,i=-g,c=x,f=.02,h=[o[0]-x*f,o[1]-g*f],u=[e[0]+x*f,e[1]+g*f],v=n*.5,b=n*.34,w=r*.42;$a(t,[[D0(h[0]-i*v,s,h[1]-c*v),D0(h[0]-i*v,s+w,h[1]-c*v),D0(h[0]+i*v,s+w,h[1]+c*v),D0(h[0]+i*v,s,h[1]+c*v)],[D0(u[0]-i*v,a,u[1]-c*v),D0(u[0]-i*v,a+w,u[1]-c*v),D0(u[0]+i*v,a+w,u[1]+c*v),D0(u[0]+i*v,a,u[1]+c*v)]]),$a(t,[[D0(h[0]-i*v,s+w,h[1]-c*v),D0(h[0]-i*b,s+r,h[1]-c*b),D0(h[0]+i*b,s+r,h[1]+c*b),D0(h[0]+i*v,s+w,h[1]+c*v)],[D0(u[0]-i*v,a+w,u[1]-c*v),D0(u[0]-i*b,a+r,u[1]-c*b),D0(u[0]+i*b,a+r,u[1]+c*b),D0(u[0]+i*v,a+w,u[1]+c*v)]])}function qo(t,o,e,n,s,a=[],r=n){const d=dn(e),l=Io(d);if(d.length<3||Math.abs(l)<.1||s<=n)return;const p=l>0?d:[...d].reverse(),x=a.map(dn).filter(c=>c.length>=3&&Math.abs(Io(c))>.05).map(c=>Io(c)<0?c:[...c].reverse());o.horizontal(p,s,!0,void 0,x),t.horizontal(p,n,!1,void 0,x);const g=n-r,i=(c,f)=>{const u=Io(c)>0===f?c:[...c].reverse();for(let v=0;v<u.length;v++){const b=u[v],w=u[(v+1)%u.length];Math.hypot(w[0]-b[0],w[1]-b[1])<1e-4||t.quad(D0(w[0],n,w[1]),D0(b[0],n,b[1]),D0(b[0],s,b[1]),D0(w[0],s,w[1]),0,g)}};i(p,!0);for(const c of x)i(c,!1)}function Hd(t,o,e,n,s=[]){const a=dn(e);if(a.length<3||Math.abs(Io(a))<.25)return;const r=bn(a,!0),d=s.map(dn).filter(l=>l.length>=3&&Math.abs(Io(l))>.1).map(l=>bn(l,!1));for(let l=0;l<r.length;l++){const p=r[l],x=r[(l+1)%r.length],g=x[0]-p[0],i=x[1]-p[1],c=Math.hypot(g,i);if(c<.1)continue;const f=i/c,h=-g/c,u=(p[0]+x[0])*.5+f*.06,v=(p[1]+x[1])*.5+h*.06;Gt(o,u,v,g/c,i/c,c+.16,.24,n-.06,n+.14)}if(d.length===0&&Od(r)){const[l,p]=oa(r),x=n+.12,g=n+.72,i=r.map(([f,h])=>[pt(f,l,.34),pt(h,p,.34)]),c=r.map(([f,h])=>{const u=f-l,v=h-p,b=Math.hypot(u,v)||1;return[f+u/b*.14,h+v/b*.14]});for(let f=0;f<r.length;f++){const h=(f+1)%r.length;t.quad(D0(c[h][0],x,c[h][1]),D0(c[f][0],x,c[f][1]),D0(i[f][0],g,i[f][1]),D0(i[h][0],g,i[h][1]))}t.horizontal(i,g,!0)}else qo(t,t,r,n+.02,n+.24,d)}function v2(t,o,e,n,s,a,r,d,l,p,x,g=!0){const i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Gt(i,e+r*.02,n+d*.02,s,a,p,.04,l+.04,l+x-.04),Gt(c,e+r*.032,n+d*.032,s,a,p+.06,.05,l,l+.05),Gt(c,e+r*.032,n+d*.032,s,a,p+.06,.05,l+x-.05,l+x);for(const h of[-.5,0,.5])Gt(c,e+s*(h*p)+r*.035,n+a*(h*p)+d*.035,s,a,.045,.05,l+.04,l+x-.04);if(Gt(f,e+r*.055,n+d*.055,s,a,p+.14,.11,l-.05,l+.01),g){const h=p*.44;for(const u of[-1,1]){const v=u*(p*.5+h*.5+.03);Gt(c,e+s*v+r*.04,n+a*v+d*.04,s,a,h,.04,l+.02,l+x-.02)}}}function Js(t,o,e,n,s,a,r,d,l,p,x,g,i=.035){Gt(e(t),n+d*(i*.5),s+l*(i*.5),a,r,x+.05,i,p-g*.5-.025,p+g*.5+.025),Gt(e(o),n+d*(i+.012),s+l*(i+.012),a,r,x,.024,p-g*.5,p+g*.5)}function ao(t,o,e,n,s,a,r=s,d=a){const l=e[0]-o[0],p=e[1]-o[1],x=Math.hypot(l,p);if(x<.16)return;const g=a-.08,i=d-.08;if(g<=s+.05||i<=r+.05)return;const c=Math.min(.06,x*.15),f=l/x,h=p/x,u=[o[0]+f*c,o[1]+h*c],v=[e[0]-f*c,e[1]-h*c],b=Math.max(.02,n-.22);pe(t,u,v,b,s,g,r,i)}function g2(t,o){const e=dn(t),n=Math.abs(Io(e));if(e.length<3||n<1)return null;const s=bn(e,!0),a=s.length,r=[];for(let l=0;l<a;l++){const p=s[(l-1+a)%a],x=s[l],g=s[(l+1)%a],i=x[0]-p[0],c=x[1]-p[1],f=Math.hypot(i,c),h=g[0]-x[0],u=g[1]-x[1],v=Math.hypot(h,u);if(f<1e-4||v<1e-4)return null;const b=-c/f,w=i/f,M=-u/v,z=h/v,k=b+M,m=w+z,y=Math.hypot(k,m);if(y<.001)r.push([x[0]+b*o,x[1]+w*o]);else{const S=k/y,P=m/y,A=S*b+P*w,E=oo(o/Math.max(.35,A),o*.5,o*2.4);r.push([x[0]+S*E,x[1]+P*E])}}if(Io(r)<Math.max(.25,n*.2))return null;for(const l of r)if(!Ie(l[0],l[1],s))return null;return r}function Qs(t,o,e,n,s=.14){const a=n-.08;if(a<=e+.1)return;const r=g2(o,s)??g2(o,s*.65);if(r){qo(t,t,r,e,a);return}const d=bn(dn(o),!0);for(let l=0;l<d.length;l++){const p=d[l],x=d[(l+1)%d.length],g=x[0]-p[0],i=x[1]-p[1],c=Math.hypot(g,i);if(c<.6)continue;const f=-i/c,h=g/c,u=g/c,v=i/c,b=[p[0]+u*.2+f*s,p[1]+v*.2+h*s],w=[x[0]-u*.2+f*s,x[1]-v*.2+h*s];Ie((b[0]+w[0])*.5,(b[1]+w[1])*.5,d)&&pe(t,b,w,.04,e,a)}}function Yd(t,o,e,n,s,a,r,d){const l=Math.hypot(n,s)||1,p=n/l,g=s/l,i=-p,c=r*.5,f=d*.5,h=D0(o-g*c,a-f,e-i*c),u=D0(o+g*c,a-f,e+i*c),v=D0(o+g*c,a+f,e+i*c),b=D0(o-g*c,a+f,e-i*c);t.quadUV(h,u,v,b,[0,0],[1,0],[1,1],[0,1])}function ks(t,o,e,n,s,a,r,d,l,p,x=.024,g,i=.025){const c=Math.hypot(a,r)||1,f=a/c,h=r/c,u=h,v=-f;if(g){const b=Math.max(.014,x-.004);Gt(o(g),n+f*(b*.5+.002),s+h*(b*.5+.002),u,v,l+i*2,b,d-p*.5-i,d+p*.5+i)}Yd(o(t.sign(e)),n+f*x,s+h*x,f,h,d,l,p)}function Xd(t,o,e,n,s,a,r){const d=Math.hypot(s,a)||1,l=s/d,p=a/d,x=-p,g=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const h of[-.72,.72]){const u=e+x*h,v=n+g*h;Gt(i,u+l*.2,v+p*.2,x,g,.055,.06,r-.06,r+.44),Gt(i,u-l*.22,v-p*.22,x,g,.055,.06,r-.06,r+.44),Gt(i,u-l*.01,v-p*.01,x,g,.05,.48,r+.41,r+.46),Gt(i,u+l*.02,v+p*.02,x,g,.045,.42,r+.61,r+.65),Gt(i,u+l*.2,v+p*.2,x,g,.045,.045,r+.44,r+.63),Bt(i,N0(u-l*.22,r+.42,v-p*.22),N0(u-l*.31,r+.86,v-p*.31),.022,.018,6)}Gt(i,e,n,x,g,f-.16,.04,r+.38,r+.42);for(const h of[.18,.06,-.06,-.18])Gt(c,e+l*h,n+p*h,x,g,f,.085,r+.44,r+.475);for(const[h,u]of[[-.24,.56],[-.27,.69],[-.3,.82]])Gt(c,e+l*h,n+p*h,x,g,f,.045,r+u-.04,r+u+.04)}function w2(t,o,e,n,s,a,r=1.36,d=1.02,l=1.32){const p=o(t.greyBin),x=o(t.base.ironBlack),g=o(t.base.steel),i=xt(e,n),c=-a,f=s,h=.1;for(const b of[-r*.38,r*.38])for(const w of[-d*.36,d*.36]){const M=e+s*b+c*w,z=n+a*b+f*w;Gt(x,M,z,s,a,.18,.08,i-.01,i+h*2)}const u=i+h*1.8,v=i+l-.14;Gt(p,e,n,s,a,r,d,u,v,i),Gt(p,e,n,s,a,r+.08,d+.08,v-.08,v+.02,i);for(const b of[-r*.28,0,r*.28])Gt(p,e+s*b,n+a*b,s,a,.06,d+.05,u+.08,v-.08,i);Gt(x,e,n,s,a,r+.04,d+.04,v+.02,v+.12),Gt(x,e,n,s,a,r-.08,d-.14,v+.12,i+l);for(const b of[-1,1])Gt(g,e+s*(b*(r*.5+.05)),n+a*(b*(r*.5+.05)),s,a,.08,.08,v-.24,v-.16)}function Zd(t,o,e,n,s,a,r,d,l,p,x){const g=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),h=p*.5,u=l+x-h,v=10;for(let w=0;w<v;w++){const M=-h+p*w/v,z=-h+p*(w+1)/v,k=(M+z)*.5,m=Math.sqrt(Math.max(0,h*h-k*k)),y=z-M+.004;Gt(i,e+s*k+r*.02,n+a*k+d*.02,s,a,y,.04,l+.03,u+m);const S=h+.07,P=Math.sqrt(Math.max(0,S*S-k*k));Gt(g,e+s*k+r*.04,n+a*k+d*.04,s,a,y+.01,.06,u+m,u+P)}Gt(g,e+r*.06,n+d*.06,s,a,p+.2,.12,l-.07,l+.02);for(const w of[-1,1])Gt(c,e+s*(w*(h+.02))+r*.03,n+a*(w*(h+.02))+d*.03,s,a,.05,.05,l,u);const b=.065;for(const w of[-.72,-.36,0,.36,.72]){const M=w*h,z=u+Math.sqrt(Math.max(0,h*h-M*M))-.02;Bt(f,N0(e+s*M+r*b,l+.01,n+a*M+d*b),N0(e+s*M+r*b,z,n+a*M+d*b),.012,.012,6)}for(const w of[l+.35,u])Bt(f,N0(e-s*h+r*b,w,n-a*h+d*b),N0(e+s*h+r*b,w,n+a*h+d*b),.012,.012,6)}function xa(t,o,e,n,s,a,r,d,l,p,x,g=.22){const i=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),h=o(t.base.timberDark),u=p*.5,v=Math.min(u,x*g),b=l+x-v,w=10;for(let M=0;M<w;M++){const z=-u+p*M/w,k=-u+p*(M+1)/w,m=(z+k)*.5,y=k-z+.004,S=m/u,P=b+v*Math.sqrt(Math.max(0,1-S*S));Gt(f,e+s*m+r*.018,n+a*m+d*.018,s,a,y,.036,l+.02,P),Gt(c,e+s*m+r*.032,n+a*m+d*.032,s,a,y,.022,l+.05,P-.03);const A=u+.08,E=m/A,_=b+(v+.08)*Math.sqrt(Math.max(0,1-E*E));Gt(i,e+s*m+r*.048,n+a*m+d*.048,s,a,y+.012,.08,P,_)}for(const M of[-1,1])Gt(i,e+s*(M*(u+.045))+r*.042,n+a*(M*(u+.045))+d*.042,s,a,.09,.075,l,b+.02),Gt(h,e+s*(M*(u-.02))+r*.038,n+a*(M*(u-.02))+d*.038,s,a,.036,.035,l+.03,b);Gt(h,e+r*.04,n+d*.04,s,a,.036,.035,l+.03,l+x-.04),Gt(i,e+r*.06,n+d*.06,s,a,p+.2,.12,l-.055,l+.015),Gt(f,e+r*.04,n+d*.04,s,a,p+.14,.04,l-.075,l-.055)}function Kd(t,o){const e=el(),n=o(t.plaster),s=o(t.base.soil),[a,r]=e.s,d=e.wall*.5,l=e.o[0]-d,p=e.o[1]+d,x=(l+p)*.5,g=(i,c,f,h,u)=>{const v=fe(i[0],i[1]),b=fe(c[0],c[1]),w=xt(v[0],v[1]),M=xt(b[0],b[1]);pe(f,v,b,h,w-.3,w+u,M-.3,M+u)};g([a,l],[r,l],n,e.wall,e.height),g([a,p],[r,p],n,e.wall,e.height),g([a+d,l-d],[a+d,p+d],n,e.wall,e.height),g([r-d,l-d],[r-d,p+d],n,e.wall,e.height),g([a+d,x],[r-d,x],s,Math.abs(l-p)-e.wall,e.height-.06)}function Jd(t,o,e){const n=o(t.base.ironBlack),s=o(t.base.steel),[a,r]=Do.wall.points,d=Jo(Do.wall.top),l=.26,p=Math.max(1,Math.round(Ja/12)),x=(r[0]-a[0])/Ja,g=(r[1]-a[1])/Ja,i=Array.from({length:p+1},(z,k)=>{const m=k/p,y=pt(a[0],r[0],m),S=pt(a[1],r[1],m),P=l*.5;return{u:m*Ja,g:xt(y,S),left:[y+g*P,S-x*P],right:[y-g*P,S+x*P]}}),c=(z,k,m,y,S,P)=>e.quadUV(D0(z[0],k-.3,z[1]),D0(y[0],S-.3,y[1]),D0(y[0],d,y[1]),D0(z[0],d,z[1]),[m,-.3],[P,-.3],[P,d-S],[m,d-k]);for(let z=0;z<p;z++){const k=i[z],m=i[z+1];c(m.left,m.g,m.u,k.left,k.g,k.u),c(k.right,k.g,k.u,m.right,m.g,m.u)}const f=i[0],h=i[p];c(f.left,f.g,0,f.right,f.g,l),c(h.right,h.g,0,h.left,h.g,l),Ee(e,a,r,l+.08,d,d,.09);const u=Math.min(...i.map(z=>z.g))-.3;ao(o(t.plaster),a,r,l,u,d);const v=Bo.ax,b=Bo.az,w=-Bo.cx,M=-Bo.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[k,m]=Be(z,l*.5),S=xt(k,m)+.16,P=.24;Gt(e,k+w*.01,m+M*.01,v,b,P+.07,.03,S-.035,S+P+.035),Gt(n,k+w*.022,m+M*.022,v,b,P,.024,S,S+P);for(const A of[.33,.67])Gt(s,k+w*.034,m+M*.034,v,b,P-.02,.014,S+P*A-.01,S+P*A+.01)}}function Qd(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=Do.gatehouse.ring,[r,d]=oa(a),l=xt(r,d),p=In(a),x=l+Do.gatehouse.height;qo(e,e,a,p-.3,x,[],l),Qs(n,a,p-.3,x,.14);const g=bn(dn(a),!0);for(let i=0;i<g.length;i++){const c=g[i],f=g[(i+1)%g.length],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=u/v,w=-h/v;Gt(s,(c[0]+f[0])*.5+b*.05,(c[1]+f[1])*.5+w*.05,h/v,u/v,v+.16,.16,x-.14,x-.03),Ee(e,c,f,.3,x,x,.1)}for(const i of Ho.windows){const c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=h/v,w=u/v;let M=u/v,z=-h/v;const k=pt(c[0],f[0],i.along),m=pt(c[1],f[1],i.along);(k-r)*M+(m-d)*z<0&&(M=-M,z=-z),Zd(t,o,k,m,b,w,M,z,l+i.sill,i.width,i.height)}{const i=Ho.plaque,c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=h/v,w=u/v;let M=u/v,z=-h/v;const k=pt(c[0],f[0],i.along),m=pt(c[1],f[1],i.along);(k-r)*M+(m-d)*z<0&&(M=-M,z=-z),Js(t.base.ceramicWhite,t.base.ceramicBlue,o,k,m,b,w,M,z,l+i.y,i.width,i.height)}for(const i of Ho.wings){const c=i.from,f=i.to,h=xt(c[0],c[1]),u=xt(f[0],f[1]);pe(e,c,f,i.thickness,h-.3,h+i.heights[0],u-.3,u+i.heights[1],Math.min(h,u)),Ee(e,c,f,i.thickness+.06,h+i.heights[0],u+i.heights[1],.07),ao(n,c,f,i.thickness,h-.3,h+i.heights[0],u-.3,u+i.heights[1])}{const[i,c]=Ho.plinth.at,[f,h]=Ho.plinth.face,u=Math.hypot(f,h)||1,v=f/u,b=h/u,w=-b,M=v,z=xt(i,c),k=Ho.plinth.width,m=Ho.plinth.height,y=Ho.plinth.depth;Gt(e,i,c,w,M,k,y,z-.3,z+m,z),Gt(n,i,c,w,M,k-.16,y-.16,z-.3,z+m-.06,z),Gt(e,i,c,w,M,k+.08,y+.08,z+m,z+m+.06,z),ks(t,o,"picasso",i+v*(y*.5),c+b*(y*.5),v,b,z+m-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=Ho.pillar,[c,f]=[-111.8,-64.1],[h,u]=i.face,v=Math.hypot(h,u)||1,b=h/v,w=u/v,M=-w,z=b,k=xt(c,f)+.22,m=.38,y=1.55;Gt(n,c,f,M,z,m,m,k-.5,k+y,k),Gt(n,c,f,M,z,m+.07,m+.07,k+y,k+y+.055,k);const S=c+b*(m*.5),P=f+w*(m*.5);Js(t.base.ironBlack,t.base.ceramicWhite,o,S,P,M,z,b,w,k+y*.68,m*.72,.22,.018),Js(t.base.ceramicWhite,t.disabledBlue,o,S,P,M,z,b,w,k+y*.48,m*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<i.length;E++){const _=i[E],G=i[E+1],T=xt(_[0],_[1]),D=xt(G[0],G[1]),W=T+2.05,q=D+2.05;pe(e,_,G,.26,T-.35,W,D-.35,q,Math.min(T,D)),Ee(e,_,G,.32,W,q,.07),ao(n,_,G,.26,T-.35,W,D-.35,q)}const c=Ho.juanGrisMouth,[f,h]=c.plaque.face,u=-h,v=f,[b,w]=c.plaque.at,M=xt(b,w);ks(t,o,"juangris",b+f*.13,w+h*.13,f,h,M+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,k]=c.planter.at,m=xt(z,k);Gt(e,z,k,u,v,c.planter.width,c.planter.depth,m-.25,m+c.planter.height,m),Gt(o(t.base.soil),z,k,u,v,c.planter.width-.14,c.planter.depth-.14,m+c.planter.height-.04,m+c.planter.height+.02);const[y,S]=c.cctv.at,P=xt(y,S),A=o(t.base.steel);Bt(A,N0(y,P-.2,S),N0(y,P+c.cctv.poleHeight+.6,S),.025,.022,8),Gt(o(t.base.painted),y+f*.1,S+h*.1,u,v,.14,.16,P+c.cctv.poleHeight+.48,P+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],h=.918,u=-.397,v=-.397,b=-.918,w=-v,M=-b,z=(B,X)=>[f[0]+h*B+v*X,f[1]+u*B+b*X],k=z(4,4.4),m=z(30.5,4.4),y=xt(k[0],k[1]),S=xt(m[0],m[1]);pe(e,k,m,.26,y-.7,y+1.25,S-.7,S+1.25,Math.min(y,S)),Ee(e,k,m,.32,y+1.25,S+1.25,.06),ao(n,k,m,.26,y-.7,y+1.25,S-.7,S+1.25);const P=z(17.5,11.05),A=xt(P[0],P[1]),E=24,_=8.5,G=7.4;Gt(e,P[0],P[1],h,u,E,_,A-1,A+G,A),Gt(n,P[0],P[1],h,u,E-.32,_-.32,A-1,A+G-.1,A);const T=z(17.5-E*.5,6.8),D=z(17.5+E*.5,6.8),W=z(17.5-E*.5,15.3),q=z(17.5+E*.5,15.3),j=A+G+.42;for(const[B,X]of[[T,D],[D,q],[q,W],[W,T]])pe(e,B,X,.3,A+G-.05,j),Ee(e,B,X,.38,j,j,.07);const R=z(25.2,11.4),C=G+1.35;Gt(e,R[0],R[1],h,u,7.2,7.6,A+G-.2,A+C,A),Gt(e,R[0],R[1],h,u,7.46,7.86,A+C,A+C+.08,A);const V=z(22.6,6.8),Y=xt(V[0],V[1]);Gt(i,V[0]+w*.03,V[1]+M*.03,h,u,2.35,.08,Y-.05,Y+2.55),Gt(e,V[0]+w*.08,V[1]+M*.08,h,u,2.65,.14,Y+2.55,Y+2.75),Gt(i,V[0]+w*.03,V[1]+M*.03,h,u,1.85,.08,Y+3.45,Y+5.75),Gt(c,V[0]+w*.05,V[1]+M*.05,h,u,1.68,.04,Y+3.5,Y+5.68),Gt(e,V[0]+w*.34,V[1]+M*.34,h,u,2.25,.68,Y+3.28,Y+3.45);const N=[V[0]-h*1.05+w*.62,V[1]-u*1.05+M*.62],$=[V[0]+h*1.05+w*.62,V[1]+u*1.05+M*.62];Bt(i,N0(N[0],Y+4.42,N[1]),N0($[0],Y+4.42,$[1]),.022,.022,6);for(let B=0;B<=6;B++){const X=B/6,U=pt(N[0],$[0],X),lt=pt(N[1],$[1],X);Bt(i,N0(U,Y+3.45,lt),N0(U,Y+4.42,lt),.012,.012,5)}for(const B of[10.5,16.5]){const X=z(B,6.8);xa(t,o,X[0],X[1],h,u,w,M,A+4.15,1.25,1.35,.16)}}}function tf(t,o,e){const n=o(t.plaster),s=o(t.binDado),a=o(t.concrete),r=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.steel),x=o(t.base.lifeRing),g=o(t.base.glass),i=o(t.base.painted),c=eo.binYard,f=c.front[0],h=c.front[1],u=c.northEnd[1],v=c.southEnd[1],b=c.roadFace[0],w=c.roadFace[1],M=xt((f[0]+h[0])*.5,(f[1]+h[1])*.5),z=M+2.65,k=c.thickness;qo(a,a,[f,h,u,b,w],M-.3,M+.02,[],M);{const[S,P]=Be(-11,-1.6),[A,E]=Be(-3,-1.6);pe(l,[S,P],[A,E],.12,M-.02,M+.03)}const y=(S,P,A)=>{const E=Math.hypot(P[0]-S[0],P[1]-S[1])||1;return[S[0]+(P[0]-S[0])*A/E,S[1]+(P[1]-S[1])*A/E]};{const S=Math.hypot(h[0]-f[0],h[1]-f[1]),P=(h[0]-f[0])/S,A=(h[1]-f[1])/S,E=A,_=-P,G=c.doorway.at-c.doorway.width*.5,T=c.doorway.at+c.doorway.width*.5,D=M+c.doorway.height,W=y(f,h,G),q=y(f,h,T);pe(e,f,W,k,M-.3,z,M-.3,z,M,e,s),pe(e,q,h,k,M-.3,z,M-.3,z,M,e,s),pe(e,W,q,k,D,z,D,z,M,e,s),Ee(e,f,h,k+.06,z,z,.07),ao(n,f,W,k,M-.3,z),ao(n,q,h,k,M-.3,z),ao(n,W,q,k,D,z);const j=y(f,h,c.doorway.at);Gt(l,j[0],j[1],P,A,c.doorway.width,.08,M-.05,D);for(const C of[-1,1]){const V=C*(c.doorway.width*.25);Gt(r,j[0]+P*V+E*.03,j[1]+A*V+_*.03,P,A,c.doorway.width*.48,.05,M+.02,D-.02),Gt(p,j[0]+P*(C*.08)+E*.065,j[1]+A*(C*.08)+_*.065,P,A,.025,.035,M+.95,M+1.15)}const R=(C,V)=>{const[Y,N]=y(f,h,C);return[Y+E*(k*.5),N+_*(k*.5),M+V]};{const[C,V,Y]=R(5.5,1.93);ks(t,o,"rubbish",C,V,E,_,Y,.72,.92,.026,t.base.steel,.018)}{const[C,V,Y]=R(7.6,1.69);ks(t,o,"moto-p",C,V,E,_,Y,.54,.54,.022,t.base.ceramicWhite,.008)}{const[C,V,Y]=R(8.9,1.28);Gt(x,C+E*.09,V+_*.09,P,A,.37,.18,Y-.38,Y+.38),Gt(g,C+E*.185,V+_*.185,P,A,.16,.02,Y+.04,Y+.24);const[N,$,B]=R(8.95,2.06);ks(t,o,"extintor",N,$,E,_,B,.26,.34,.022,t.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[V,Y]=y(f,h,C),N=xt(V,Y),$=.76,B=.16,X=V+E*(k*.5),U=Y+_*(k*.5);Gt(l,X+E*.009,U+_*.009,P,A,$,.02,N+.005,N+B),Gt(e,X+E*.02,U+_*.02,P,A,$+.16,.032,N+B,N+B+.04);for(const lt of[-1,1])Gt(e,X+P*(lt*($*.5+.045))+E*.02,U+A*(lt*($*.5+.045))+_*.02,P,A,.09,.032,N-.02,N+B+.04)}{const[C,V,Y]=R(3.24,1.97);Gt(i,C+E*.06,V+_*.06,P,A,.3,.12,Y-.23,Y+.23),Gt(x,C+E*.115,V+_*.115,P,A,.2,.02,Y-.15,Y+.15)}{const[C,V]=y(f,h,9.1);Gt(e,C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,1,.5,M-.25,M+.45,M),Gt(o(t.base.soil),C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,.86,.36,M+.41,M+.46)}}{const S=Math.min(xt(h[0],h[1]),xt(u[0],u[1]));pe(e,h,u,k,S-.3,z,S-.3,z,M,e,s),Ee(e,h,u,k+.06,z,z,.07),ao(n,h,u,k,S-.3,z)}{const S=xt(f[0],f[1]),P=xt(v[0],v[1]);pe(e,f,v,k,S-.3,z,P-.3,z,M,s,e),Ee(e,f,v,k+.06,z,z,.07),ao(n,f,v,k,S-.3,z,P-.3,z)}{const S=b[0]-u[0],P=b[1]-u[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=-_,T=E,D=[u[0]+G*.16,u[1]+T*.16],W=[b[0]+G*.16,b[1]+T*.16];pe(s,D,W,.06,M-.05,Math.min(z,Jo(Do.wall.top)),M-.05,Math.min(z,Jo(Do.wall.top)),M,s,s);const[q,j]=Be(-.75,-.2);Js(t.base.ironBlack,t.base.ceramicWhite,o,q,j,E,_,G,T,M+1.45,.7,.68)}{const S=Math.hypot(w[0]-b[0],w[1]-b[1]),P=(w[0]-b[0])/S,A=(w[1]-b[1])/S,E=A,_=-P,G=Math.min(xt(b[0],b[1]),xt(w[0],w[1])),T=c.streetDoor,D=Math.max(.02,T.at-T.width*.5),W=Math.min(S-.02,T.at+T.width*.5),q=y(b,w,D),j=y(b,w,W),R=G+T.height;D>.05&&(pe(e,b,q,k,G-.3,z,G-.3,z,M,e,s),ao(n,b,q,k,G-.3,z)),S-W>.05&&(pe(e,j,w,k,G-.3,z,G-.3,z,M,e,s),ao(n,j,w,k,G-.3,z)),pe(e,q,j,k,R,z,R,z,M,e,s),Ee(e,b,w,k+.06,z,z,.07),ao(n,q,j,k,R,z);const C=y(b,w,T.at);Gt(l,C[0],C[1],P,A,T.width,.08,G-.05,R),Gt(r,C[0]+E*(k*.5+.04),C[1]+_*(k*.5+.04),P,A,T.width+.1,.06,G+.02,R+.02);for(let $=-3;$<=3;$++){const B=$*(T.width/7);Gt(d,C[0]+P*B+E*(k*.5+.075),C[1]+A*B+_*(k*.5+.075),P,A,.03,.018,G+.04,R)}const V=[b[0]-P*1.65+E*(k*.5+.09),b[1]-A*1.65+_*(k*.5+.09)],Y=[w[0]-P*.35+E*(k*.5+.09),w[1]-A*.35+_*(k*.5+.09)];pe(l,V,Y,.14,R+.02,R+.14);for(const $ of[-.52,.52])Gt(p,C[0]+P*$+E*(k*.5+.08),C[1]+A*$+_*(k*.5+.08),P,A,.09,.08,R-.04,R+.09);const N=y(b,w,1.9);Gt(i,N[0]+E*(k*.5+.04),N[1]+_*(k*.5+.04),P,A,.14,.08,G+1.15,G+1.38),Gt(l,N[0]+E*(k*.5+.07),N[1]+_*(k*.5+.07),P,A,.16,.14,G+2.38,G+2.52)}{const S=f,P=[-41.6,30.35],A=xt(S[0],S[1]),E=xt(P[0],P[1]),_=2.05,G=1.55;pe(e,S,P,.24,A-.3,A+_,E-.3,E+G,Math.min(A,E)),Ee(e,S,P,.3,A+_,E+G,.07),ao(n,S,P,.24,A-.3,A+_,E-.3,E+G);const T=P[0]-S[0],D=P[1]-S[1],W=Math.hypot(T,D),q=T/W,j=D/W,R=-j,C=q,V=o(t.base.pot),Y=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let $=0;$<5;$++){const B=.14+$*.18,X=pt(S[0],P[0],B)+R*.2,U=pt(S[1],P[1],B)+C*.2,it=xt(X,U)+1.05+$%2*.26;Gt(V,X,U,q,j,.2,.16,it-.16,it-.04),Gt(V,X,U,q,j,.26,.2,it-.04,it+.06),Gt(Y,X,U,q,j,.21,.15,it+.04,it+.08),Gt(N,X+R*.02,U+C*.02,q,j,.24,.18,it+.07,it+.24)}}}function ef(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.maroonMetal),r=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),p=o(t.base.steel),x=o(t.base.timberDark),g=o(t.base.timberBench),i=o(t.base.painted),c=eo.recess.points,f=Jo(eo.recess.top);for(let h=0;h+1<c.length;h++){const u=c[h],v=c[h+1],b=xt(u[0],u[1]),w=xt(v[0],v[1]);pe(e,u,v,eo.recess.thickness,b-.3,f,w-.3,f,Math.min(b,w)),Ee(e,u,v,eo.recess.thickness+.06,f,f,.07)}{const h=c[0],u=c[1],v=u[0]-h[0],b=u[1]-h[1],w=Math.hypot(v,b),M=v/w,z=b/w,k=z,m=-M,y=[h[0]+M*.65+k*.34,h[1]+z*.65+m*.34],S=[u[0]-M*.75+k*.34,u[1]-z*.75+m*.34],P=xt(y[0],y[1])+.12,A=xt(S[0],S[1])+.12,E=.44;pe(e,y,S,.42,P-.3,P+E,A-.3,A+E,Math.min(P,A)),Ee(e,y,S,.5,P+E,A+E,.07),ao(n,y,S,.42,P-.3,P+E,A-.3,A+E);for(const _ of[.16,.22]){const G=h[0]+M*.155+k*_,T=h[1]+z*.155+m*_;Bt(i,N0(G,P-.1,T),N0(G,f-.04,T),.02,.02,8)}}{const h=eo.buildings[0],u=h.ring,v=Jo(h.top),b=In(u),[w,M]=oa(u),z=xt(w,M)+.12;qo(n,n,u,b-.3,v,[],z);const k=bn(dn(u),!0),m=k.map(([B,X])=>{const U=B-w,lt=X-M,it=Math.hypot(U,lt)||1;return[B+U/it*.18,X+lt/it*.18]}),y=k.map(([B,X])=>[pt(B,w,.32),pt(X,M,.32)]);qo(s,s,m,v-.06,v+.05);for(let B=0;B<m.length;B++){const X=(B+1)%m.length;s.quad(D0(m[X][0],v+.05,m[X][1]),D0(m[B][0],v+.05,m[B][1]),D0(y[B][0],v+.24,y[B][1]),D0(y[X][0],v+.24,y[X][1]))}s.horizontal(y,v+.24,!0);const S=u[3],P=u[2],A=P[0]-S[0],E=P[1]-S[1],_=Math.hypot(A,E),G=A/_,T=E/_,D=T,W=-G,q=Math.min(xt(S[0],S[1]),xt(P[0],P[1]))+.12,j=(B,X,U,lt)=>{const it=S[0]+G*B,Pt=S[1]+T*B,Ct=Math.min(q+U,v-.16);Gt(r,it+D*.02,Pt+W*.02,G,T,X+.08,.05,q,Ct+.04,q),Gt(a,it+D*.036,Pt+W*.036,G,T,X,.04,q+.02,Ct,q),lt&&Gt(r,it+D*.058,Pt+W*.058,G,T,.03,.02,q+.02,Ct),Js(t.base.ironBlack,t.yellowBin,o,it+G*(X*.26)+D*.055,Pt+T*(X*.26)+W*.055,G,T,D,W,(q+Ct)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const R=u[0],C=u[1],V=1.15,Y=8,N=[.06,.35,.65,.94],$=[];for(const B of N){const X=[pt(S[0],P[0],B),pt(S[1],P[1],B)],U=[pt(R[0],C[0],B),pt(R[1],C[1],B)],lt=[];for(let it=0;it<=Y;it++){const Pt=it/Y,Ct=v+.1+Math.sin(Pt*Math.PI)*V;lt.push(N0(pt(X[0],U[0],Pt),Ct,pt(X[1],U[1],Pt)))}$.push(lt);for(let it=0;it<Y;it++)Bt(d,lt[it],lt[it+1],.018,.018,6)}for(let B=1;B<Y;B++)for(let X=0;X+1<$.length;X++)Bt(d,$[X][B],$[X+1][B],.01,.01,5)}{const[h,u]=eo.serviceGate.points,v=Math.min(xt(h[0],h[1]),xt(u[0],u[1]))+.12,b=v+eo.serviceGate.height,w=u[0]-h[0],M=u[1]-h[1],z=Math.hypot(w,M),k=w/z,m=M/z,y=m,S=-k,P=(h[0]+u[0])*.5,A=(h[1]+u[1])*.5;Gt(l,P,A,k,m,z,.08,v-.2,b),Gt(r,P+y*.045,A+S*.045,k,m,.035,.025,v,b),Gt(p,P+y*.045,A+S*.045,k,m,z+.06,.03,b-.05,b+.02)}{const h=eo.buildings[1],u=h.ring,v=Jo(h.top),b=In(u),[w,M]=oa(u),z=xt(w,M)+.12;qo(n,n,u,b-.3,v,[],z);const k=bn(dn(u),!0);for(let q=0;q<k.length;q++)Ee(n,k[q],k[(q+1)%k.length],.24,v,v,.06);const m=u[3],y=u[2],S=y[0]-m[0],P=y[1]-m[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=_,T=-E,D=(m[0]+y[0])*.5,W=(m[1]+y[1])*.5;Gt(r,D+G*.02,W+T*.02,E,_,.86,.04,z+.4,v-.25),Gt(l,D+G*.036,W+T*.036,E,_,.78,.03,z+.44,v-.29)}{const[h,u]=eo.slattedGate.points,v=xt(h[0],h[1]),b=xt(u[0],u[1]),w=eo.slattedGate.height,M=u[0]-h[0],z=u[1]-h[1],k=Math.hypot(M,z),m=M/k,y=z/k,S=y,P=-m;pe(x,h,u,.08,v-.3,v+w,b-.3,b+w);const A=4;for(let _=0;_<=A;_++){const G=_/A,T=pt(h[0],u[0],G),D=pt(h[1],u[1],G),W=pt(v,b,G);Gt(r,T,D,m,y,.09,.14,W-.3,W+w+.04)}const E=15;for(let _=0;_<E;_++){const G=.12+_/E*(w-.2),T=[h[0]+S*.055,h[1]+P*.055],D=[u[0]+S*.055,u[1]+P*.055];pe(g,T,D,.03,v+G,v+G+.09,b+G,b+G+.09)}}}function of(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),p=o(t.base.ironGreen),x=o(t.base.steel),g=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),f=vi.buildings,h=z=>f.find(k=>k.id===z),u=eo.hotelWing.ring,v=Jo(eo.hotelWing.top),b=In(u);qo(e,s,u,b-.35,v,[],b),Qs(n,u,b-.35,v,.14);{const z=u[2],k=u[1],m=k[0]-z[0],y=k[1]-z[1],S=Math.hypot(m,y),P=m/S,A=y/S,E=-A,_=P;Gt(a,(z[0]+k[0])*.5+E*.08,(z[1]+k[1])*.5+_*.08,P,A,S+.2,.24,v-.14,v+.08);{const W=[z[0]+P*6+E*.14,z[1]+A*6+_*.14],q=[z[0]+P*27+E*.14,z[1]+A*27+_*.14],j=xt(W[0],W[1]),R=xt(q[0],q[1]);pe(r,W,q,.26,j-.3,j+.72,R-.3,R+.72,Math.min(j,R)),Ee(d,W,q,.32,j+.72,R+.72,.05)}const G=oc.features.find(W=>W.id==="picasso-stone-plinth");if(G){const[W,q]=G.points,j=xt(W[0],W[1]),R=xt(q[0],q[1]);pe(r,W,q,.24,j-.3,j+G.height,R-.3,R+G.height,Math.min(j,R)),Ee(d,W,q,.3,j+G.height,R+G.height,.05)}{const W=oc.ramp.ring,q=In(W),j=q+oc.ramp.rise,R=W[0],C=W[1],V=W[3],Y=4;for(let B=0;B<Y;B++){const X=B/Y,U=(B+1)/Y,lt=pt(q+.16,j,U),it=[pt(R[0],C[0],X),pt(R[1],C[1],X)],Pt=[pt(R[0],C[0],U),pt(R[1],C[1],U)],Ct=[pt(V[0],W[2][0],U),pt(V[1],W[2][1],U)],Nt=[pt(V[0],W[2][0],X),pt(V[1],W[2][1],X)];Po(d,[D0(it[0],lt,it[1]),D0(Nt[0],lt,Nt[1]),D0(Ct[0],lt,Ct[1]),D0(Pt[0],lt,Pt[1])],0,q-.25)}const N=N0(R[0],q+.96,R[1]),$=N0(C[0],j+.96,C[1]);Bt(l,N,$,.02,.02,8),Bt(l,N0(R[0],q+.52,R[1]),N0(C[0],j+.52,C[1]),.014,.014,6);for(let B=0;B<=3;B++){const X=B/3,U=pt(R[0],C[0],X),lt=pt(R[1],C[1],X),it=pt(q,j,X);Bt(l,N0(U,it-.1,lt),N0(U,it+.96,lt),.018,.018,6)}}const T=_,D=-E;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+P*W,j=z[1]+A*W,R=v-1.06,C=1.65,V=1.1,Y=C*.5,N=V*.5;Gt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R+N,R+N+.055),Gt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R-N-.055,R-N);for(const X of[-1,1])Gt(e,q+P*(X*(Y+.035))+E*.032,j+A*(X*(Y+.035))+_*.032,P,A,.07,.06,R-N,R+N);const $=q+E*.024,B=j+_*.024;c.quadUV(D0($-T*Y,R-N,B-D*Y),D0($+T*Y,R-N,B+D*Y),D0($+T*Y,R+N,B+D*Y),D0($-T*Y,R+N,B-D*Y),[0,0],[C,0],[C,V],[0,V])}{const j=xt(-18.6,36.2),R=5.25;Gt(d,-18.6,36.2,P,A,.34,.34,j-.2,j+.18),Bt(p,N0(-18.6,j+.14,36.2),N0(-18.6,j+1.4,36.2),.07,.056,8),Bt(x,N0(-18.6,j+1.38,36.2),N0(-18.6,j+R,36.2),.054,.038,8);const C=N0(-18.6+E*.85,j+R+.24,36.2+_*.85);Bt(x,N0(-18.6,j+R-.06,36.2),C,.024,.018,6),Gt(l,C.x+E*.14,C.z+_*.14,P,A,.22,.36,C.y-.04,C.y+.06),Gt(o(t.base.ceramicWhite),C.x+E*.14,C.z+_*.14,P,A,.16,.26,C.y-.06,C.y-.035)}}const w=h("6465301UF1366N_part2");if(w){const z=w.ring,k=In(z),m=Jo(3.15);qo(e,e,z,k-.35,m,[],k),Qs(n,z,k-.35,m,.14);const y=bn(dn(z),!0),[S,P]=oa(y),A=y.map(([G,T])=>{const D=G-S,W=T-P,q=Math.hypot(D,W)||1;return[G+D/q*.34,T+W/q*.34]});qo(e,d,A,m-.18,m+.06);const E=z[7],_=z[0];Bt(x,N0(E[0],m+.95,E[1]),N0(_[0],m+.95,_[1]),.02,.02,6);for(let G=0;G<=5;G++){const T=G/5,D=pt(E[0],_[0],T),W=pt(E[1],_[1],T);Bt(x,N0(D,m,W),N0(D,m+.95,W),.016,.016,6)}if(y.length>=4){const G=y[2],T=y[3],D=T[0]-G[0],W=T[1]-G[1],q=Math.hypot(D,W)||1,j=D/q,R=W/q,C=W/q,V=-D/q;{const Y=pt(G[0],T[0],.35),N=pt(G[1],T[1],.35),$=xt(Y,N),B=1.56,X=2.08;Gt(l,Y+C*.018,N+V*.018,j,R,B+.08,.036,$-.05,$+X+.04),Gt(x,Y+C*.032,N+V*.032,j,R,B,.032,$+.01,$+X-.01);const U=11;for(let lt=0;lt<U;lt++){const it=pt(-B*.46,B*.46,lt/(U-1));Gt(lt%2===0?o(t.base.painted):x,Y+j*it+C*.052,N+R*it+V*.052,j,R,.045,.016,$+.03,$+X-.03)}Gt(l,Y+C*.058,N+V*.058,j,R,.024,.016,$+.02,$+X-.02),Gt(l,Y+j*.08+C*.068,N+R*.08+V*.068,j,R,.035,.03,$+.96,$+1.12)}{const Y=pt(G[0],T[0],.78),N=pt(G[1],T[1],.78),$=xt(Y,N),B=.72,X=.86,U=$+.52;Gt(l,Y+C*.018,N+V*.018,j,R,B+.05,.034,U-.025,U+X+.025);for(let lt=0;lt<9;lt++){const it=pt(U+.05,U+X-.05,lt/8);Gt(x,Y+C*.038,N+V*.038,j,R,B-.02,.022,it-.018,it+.018)}}}{const G=Bo.ax,T=Bo.az;w2(t,o,-10.1,49.2,G,T,1.38,1.04,1.34),w2(t,o,-9.1,50.6,G,T,1.38,1.04,1.34)}}const M=h("6465301UF1366N_part4");if(M){const z=M.ring,k=In(z),m=Jo(12.8);qo(e,d,z,k-.4,m,[],k),Qs(n,z,k-.4,m,.16);const y=bn(dn(z),!0);for(let D=0;D<y.length;D++){const W=y[D],q=y[(D+1)%y.length];pe(e,W,q,.32,m-.05,m+.55),Ee(a,W,q,.4,m+.55,m+.55,.08)}const S=(D,W,q,j,R,C)=>{const V=W[0]-D[0],Y=W[1]-D[1],N=Math.hypot(V,Y),$=V/N,B=Y/N,X=[Jo(4.1),Jo(6.95),Jo(9.8)],U=(N-1.6)/R;for(const Pt of X){const Ct=(D[0]+W[0])*.5+q*(C*.5),Nt=(D[1]+W[1])*.5+j*(C*.5);Gt(e,Ct,Nt,$,B,N-.25,C,Pt-.24,Pt),Gt(d,Ct,Nt,$,B,N-.4,C-.08,Pt-.27,Pt-.235);const a0=Pt+.09,kt=Pt+1.04,r0=D[0]+$*.3+q*(C-.06),b0=D[1]+B*.3+j*(C-.06),Xt=W[0]-$*.3+q*(C-.06),_t=W[1]-B*.3+j*(C-.06);Bt(x,N0(r0,kt,b0),N0(Xt,kt,_t),.024,.024,6),Bt(x,N0(r0,a0,b0),N0(Xt,a0,_t),.016,.016,6);const P0=Math.floor((N-.6)/.28);for(let c0=0;c0<=P0;c0++){const Zt=c0/P0,v0=pt(r0,Xt,Zt),t0=pt(b0,_t,Zt),O=c0%12===0?.02:.01;Bt(x,N0(v0,Pt,t0),N0(v0,kt,t0),O,O,4)}for(let c0=0;c0<=R;c0++){const Zt=.8+c0*U,v0=D[0]+$*Zt+q*(C*.48),t0=D[1]+B*Zt+j*(C*.48);if(Gt(e,v0,t0,$,B,.2,C*.94,Pt,Pt+2.68),Gt(n,v0,t0,$,B,.05,C*.75,Pt+.06,Pt+2.55),c0<R){const O=.8+(c0+.5)*U,rt=D[0]+$*O,ct=D[1]+B*O,dt=U*.74;Gt(d,rt+q*.018,ct+j*.018,$,B,U-.22,.035,Pt,Pt+2.64),Gt(l,rt+q*.032,ct+j*.032,$,B,dt+.04,.04,Pt+.01,Pt+2.24),Gt(g,rt+q*.056,ct+j*.056,$,B,dt-.04,.025,Pt+.04,Pt+2.19),Gt(i,rt+q*.072,ct+j*.072,$,B,dt+.06,.055,Pt+2.18,Pt+2.25),Gt(i,rt+q*.072,ct+j*.072,$,B,dt+.06,.055,Pt,Pt+.05);for(const zt of[-.5,-.16,.16,.5])Gt(i,rt+$*(zt*dt)+q*.074,ct+B*(zt*dt)+j*.074,$,B,.052,.055,Pt+.04,Pt+2.2)}}}const lt=(D[0]+W[0])*.5+q*(C*.52),it=(D[1]+W[1])*.5+j*(C*.52);Gt(e,lt,it,$,B,N-.15,C+.12,m-.26,m),Gt(d,lt,it,$,B,N-.3,C,m-.29,m-.255)},P=[-20.86,10.89],A=[11.55,48.76],E=Math.hypot(A[0]-P[0],A[1]-P[1]);S(P,A,-37.87/E,(A[0]-P[0])/E,11,1.65);const _=[-20,10.16],G=[-9.34,1.2],T=Math.hypot(G[0]-_[0],G[1]-_[1]);S(_,G,(G[1]-_[1])/T,-10.66/T,3,1.35)}}function nf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.base.ironBlack),r=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),p=o(t.base.awning);{const[x,g]=Qn.tower.centre,i=Qn.tower.turn*Math.PI/180,c=Math.cos(i),f=Math.sin(i),h=Jo(Qn.tower.top),u=xt(x,g),v=u-.55,b=2.7*.5,w=2.15*.5,M=(T,D,W)=>[x+T*c-D*f,W,g+T*f+D*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],k=z.map(([T,D])=>M(T*b,D*b,v)),m=z.map(([T,D])=>M(T*w,D*w,h));for(let T=0;T<4;T++){const D=(T+1)%4;e.quadUV(k[D],k[T],m[T],m[D],[0,v-u],[2.7,v-u],[2.42,h-u],[.28,h-u])}e.quad(m[0],m[3],m[2],m[1]),e.quad(k[0],k[1],k[2],k[3]),Gt(n,x,g,c,f,1.85,1.85,v,h-.12,u),Gt(e,x,g,c,f,2.3,2.3,h-.16,h+.06);const y=h-1.56,S=h-.34,P=((y+S)*.5-v)/(h-v),A=pt(b,w,P),E=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const T of E)for(const D of[-.36,0,.36]){const W=x+T.nx*(A+.012)+T.tx*D,q=g+T.nz*(A+.012)+T.tz*D;Gt(a,W+T.nx*.008,q+T.nz*.008,T.tx,T.tz,.13,.036,y,S);for(const j of[-1,1])Gt(e,W+T.tx*(j*.088)+T.nx*.032,q+T.tz*(j*.088)+T.nz*.032,T.tx,T.tz,.048,.075,y-.04,S+.04);Gt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,S,S+.05),Gt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,y-.05,y)}const _=h+2.85;Gt(r,x,g,c,f,.24,.24,h+.04,h+.12),Bt(r,N0(x,h+.06,g),N0(x,_,g),.032,.018,8);const G=(T,D,W,q,j)=>{const R=-W,C=D;Bt(r,N0(x-D*q*.4,T,g-W*q*.4),N0(x+D*q*.6,T,g+W*q*.6),.014,.012,6);for(let V=0;V<j;V++){const Y=V/(j-1),N=x+D*pt(-q*.38,q*.56,Y),$=g+W*pt(-q*.38,q*.56,Y),B=pt(.44,.19,Y);Bt(r,N0(N-R*B,T,$-C*B),N0(N+R*B,T,$+C*B),.009,.009,5)}};G(h+1.88,c,f,1.35,6),G(h+2.58,-f,c,1.05,5)}{const x=l1.ninetyMiles,g=x.ring,i=Jo(x.top),c=In(g);qo(e,e,g,c-.55,i,[],c),Qs(n,g,c-.55,i,.14);const f=bn(dn(g),!0);for(let T=0;T<f.length;T++){const D=f[T],W=f[(T+1)%f.length];Ee(e,D,W,.28,i,i,.08)}const h=g[0],u=g[1],v=u[0]-h[0],b=u[1]-h[1],w=Math.hypot(v,b),M=v/w,z=b/w,[k,m]=oa(g);let y=b/w,S=-v/w;((h[0]+u[0])*.5-k)*y+((h[1]+u[1])*.5-m)*S<0&&(y=-y,S=-S);const P=l1.sign,A=h[0]+M*P.along,E=h[1]+z*P.along;ks(t,o,"90miles",A,E,y,S,i-P.below-P.height*.5,P.width,P.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let T=0;T+1<_.length;T++){const D=_[T],W=_[T+1],q=xt(D[0],D[1]),j=xt(W[0],W[1]),R=G[T];pe(e,D,W,.26,q-.55,q+R,j-.55,j+R,Math.min(q,j)),Ee(e,D,W,.32,q+R,j+R,.07),ao(n,D,W,.26,q-.55,q+R,j-.55,j+R);const C=W[0]-D[0],V=W[1]-D[1],Y=Math.hypot(C,V),N=C/Y,$=V/Y,B=$,X=-N,U=(D[0]+W[0])*.5,lt=(D[1]+W[1])*.5,it=(q+j)*.5;if(T===0){Gt(a,U+B*.132,lt+X*.132,N,$,1.42,.045,it-.08,it+2.1);for(const b0 of[-1,1])Gt(d,U+N*(b0*.33)+B*.15,lt+$*(b0*.33)+X*.15,N,$,.62,.036,it-.02,it+2.04);Gt(e,U+B*.165,lt+X*.165,N,$,1.56,.075,it+2.1,it+2.2);const Pt=1.45,Ct=.98,Nt=[U-N*Pt+B*.14,lt-$*Pt+X*.14],a0=[U+N*Pt+B*.14,lt+$*Pt+X*.14],kt=[a0[0]+B*Ct,a0[1]+X*Ct],r0=[Nt[0]+B*Ct,Nt[1]+X*Ct];Po(p,[D0(Nt[0],it+2.38,Nt[1]),D0(a0[0],it+2.38,a0[1]),D0(kt[0],it+2.04,kt[1]),D0(r0[0],it+2.04,r0[1])],.055),pe(p,r0,kt,.035,it+1.88,it+2.04),Bt(a,N0(r0[0],it+2,r0[1]),N0(kt[0],it+2,kt[1]),.018,.018,6);for(const[b0,Xt]of[[Nt,r0],[a0,kt]])Bt(a,N0(b0[0],it+2.06,b0[1]),N0(Xt[0],it+2,Xt[1]),.014,.014,6),Bt(a,N0(b0[0],it+1.72,b0[1]),N0(Xt[0],it+2,Xt[1]),.012,.012,6)}else T===1&&(Gt(a,U+B*.132,lt+X*.132,N,$,1.08,.05,it-.08,it+1.92),Gt(l,U+B*.15,lt+X*.15,N,$,.98,.04,it-.02,it+1.88))}}{const x=l1.gardenWall,g=x.points;for(let i=0;i+1<g.length;i++){const c=g[i],f=g[i+1],h=xt(c[0],c[1]),u=xt(f[0],f[1]);pe(e,c,f,x.thickness,h-.45,h+x.height,u-.45,u+x.height,Math.min(h,u)),Ee(e,c,f,x.thickness+.06,h+x.height,u+x.height,.07),ao(n,c,f,x.thickness,h-.45,h+x.height,u-.45,u+x.height)}for(const i of[g[0],g[g.length-1]]){const c=xt(i[0],i[1]);Gt(e,i[0],i[1],1,0,.34,.34,c-.45,c+x.height+.12,c),Gt(s,i[0],i[1],1,0,.4,.4,c+x.height+.12,c+x.height+.18)}}}function sf(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.concrete),r=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.painted);{const g=Qn.eastTerrace,i=g.ring,c=[i[2],i[1],i[0]];for(let q=0;q+1<c.length;q++){const j=c[q],R=c[q+1],C=Math.hypot(R[0]-j[0],R[1]-j[1]),V=Math.max(1,Math.round(C/5));for(let Y=0;Y<V;Y++){const N=[pt(j[0],R[0],Y/V),pt(j[1],R[1],Y/V)],$=[pt(j[0],R[0],(Y+1)/V),pt(j[1],R[1],(Y+1)/V)],B=xt(N[0],N[1]),X=xt($[0],$[1]);pe(e,N,$,g.wallThickness,B-.35,B+g.wallHeight,X-.35,X+g.wallHeight,Math.min(B,X)),Ee(s,N,$,g.wallThickness+.08,B+g.wallHeight,X+g.wallHeight,.07),ao(n,N,$,g.wallThickness,B-.35,B+g.wallHeight,X-.35,X+g.wallHeight)}}const f=In(i);qo(a,a,i,f-.3,f+.14);const h=vi.buildings.find(q=>q.id==="6465801UF1366N_part3"),u=i[3],v=i[4],w=(xt(u[0],u[1])+xt(v[0],v[1]))*.5+3.6;if(h){const q=In(h.ring);qo(e,e,h.ring,q-.35,w,[],q),Qs(n,h.ring,q-.35,w,.14)}const M=v[0]-u[0],z=v[1]-u[1],k=Math.hypot(M,z),m=M/k,y=z/k,S=-y,P=m,A=1.8,E=.2,_=[u[0]-m*.2,u[1]-y*.2],G=[v[0]+m*.2,v[1]+y*.2],T=[G[0]+S*A,G[1]+P*A],D=[_[0]+S*A,_[1]+P*A];Po(n,[D0(_[0],w,_[1]),D0(D[0],w,D[1]),D0(T[0],w,T[1]),D0(G[0],w,G[1])],E);const W=w-E;for(let q=.9;q<=k-.5;q+=2.6){const j=[u[0]+m*q-S*.08,u[1]+y*q-P*.08],R=[u[0]+m*q+S*(A-.14),u[1]+y*q+P*(A-.14)];pe(n,j,R,.22,W-.34,W+.02,W-.22,W+.02)}}const x=zn(34.65,-2.78);{const g=Nc.points,i=[g[0],g[1],x],c=Nc.thickness,f=(h,u,v,b,w,M,z)=>{const k=xt(h[0],h[1])+.12,m=h[0]+b*(c*.5),y=h[1]+w*(c*.5);Gt(l,m+b*.012,y+w*.012,u,v,M+.08,.03,k-.04,k+z+.04),Gt(e,m+b*.04,y+w*.04,u,v,M+.22,.075,k+z+.03,k+z+.13);for(const S of[-1,1]){Gt(e,m+u*(S*(M*.5+.065))+b*.038,y+v*(S*(M*.5+.065))+w*.038,u,v,.09,.07,k-.04,k+z+.06);const P=m+u*(S*M*.25)+b*.025,A=y+v*(S*M*.25)+w*.025;Gt(p,P,A,u,v,M*.47,.035,k,k+z);for(const[E,_]of[[.14,z*.44],[z*.52,z-.14]])Gt(l,P+b*.018,A+w*.018,u,v,M*.34,.012,k+E,k+_),Gt(p,P+b*.022,A+w*.022,u,v,M*.3,.014,k+E+.025,k+_-.025)}Gt(l,m+b*.044,y+w*.044,u,v,.018,.012,k,k+z)};for(let h=0;h+1<i.length;h++){const u=i[h],v=i[h+1],b=v[0]-u[0],w=v[1]-u[1],M=Math.hypot(b,w),z=b/M,k=w/M,m=k,y=-z,S=Math.max(2,Math.round(M/4.2));for(let P=0;P<S;P++){const A=[pt(u[0],v[0],P/S),pt(u[1],v[1],P/S)],E=[pt(u[0],v[0],(P+1)/S),pt(u[1],v[1],(P+1)/S)],_=xt((A[0]+E[0])*.5,(A[1]+E[1])*.5),G=h===1&&P===S-1?2.38:h===1?2.22:2.12,T=_+G,D=Math.min(xt(A[0],A[1]),xt(E[0],E[1]));pe(e,A,E,c,D-.45,T,D-.45,T,D),Ee(e,A,E,c+.08,T,T,.08),ao(n,A,E,c,D-.45,T);const W=xt(A[0],A[1]);Gt(e,A[0]+m*.09,A[1]+y*.09,z,k,.38,c+.2,W-.45,T+.1,W),Gt(e,A[0]+m*.09,A[1]+y*.09,z,k,.44,c+.26,T+.1,T+.16)}if(h===i.length-2){const P=xt(v[0],v[1]),A=2.46;Gt(e,v[0]+m*.08,v[1]+y*.08,z,k,.46,c+.24,P-.45,P+A,P),Gt(e,v[0]+m*.08,v[1]+y*.08,z,k,.52,c+.3,P+A,P+A+.08,P);const E=[v[0]-m*4.2,v[1]-y*4.2],_=xt(E[0],E[1]);pe(e,v,E,.28,P-.45,P+2.25,_-.45,_+2.25,Math.min(P,_)),Ee(e,v,E,.34,P+2.25,_+2.25,.07),ao(n,v,E,.28,P-.45,P+2.25,_-.45,_+2.25)}h===1&&(f([pt(u[0],v[0],.72),pt(u[1],v[1],.72)],z,k,m,y,1.62,1.98),f([pt(u[0],v[0],.28),pt(u[1],v[1],.28)],z,k,m,y,1.5,1.88))}}{const g=zn(35.65,-2.92),i=[x,g,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let h=0;h+1<i.length;h++){const u=i[h],v=i[h+1],b=xt(u[0],u[1]),w=xt(v[0],v[1]),M=Math.min(b,w);pe(r,u,v,.34,b-.4,b+c,w-.4,w+c,M),Ee(a,u,v,.4,b+c,w+c,.06);const z=Math.hypot(v[0]-u[0],v[1]-u[1]),k=b+c+.06+f,m=w+c+.06+f,y=b+c+.14,S=w+c+.14;Bt(d,N0(u[0],k,u[1]),N0(v[0],m,v[1]),.022,.022,6),Bt(d,N0(u[0],y,u[1]),N0(v[0],S,v[1]),.018,.018,6);const P=Math.max(1,Math.round(z/2.2));for(let E=0;E<=P;E++){const _=E/P,G=pt(u[0],v[0],_),T=pt(u[1],v[1],_),D=pt(b+c+.04,w+c+.04,_),W=pt(k+.04,m+.04,_);Gt(d,G,T,1,0,.055,.055,D,W)}const A=Math.max(2,Math.floor(z/.15));for(let E=1;E<A;E++){const _=E/A,G=pt(u[0],v[0],_),T=pt(u[1],v[1],_),D=pt(y,S,_),W=pt(k,m,_);Bt(d,N0(G,D,T),N0(G,W,T),.01,.01,4)}}}}function af(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),p=o(t.base.timberDark),x=o(t.base.timber),g=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),h=o(t.base.lawn),u=vi.buildings;for(const v of u){if(!v.floors||v.floors<=0||!v.ring||v.ring.length<3||$d.has(v.id)||Bd.has(v.id))continue;const b=dn(v.ring);if(b.length<3||Math.abs(Io(b))<1)continue;const[w,M,z,k]=mi(b),[m,y]=oa(b),S=m>=-118&&z>=-118,P=m>=-136&&y<=-25;if(!S&&!P||w>44||k<-85||M>106)continue;const A=In(b),E=xt(m,y),_=v.floors>=5,G=v.id==="6364501UF1366S_part5",T=v.id==="6365201UF1366N_part2",D=v.id==="6265501UF1366N_part4",W=v.id==="6265501UF1366N_part5",q=_?oo(v.floors,5,11)*3.05:D?3.45:v.floors===1?3.25:6.15,j=E+q,R=G||D||W,C=D||W||G||T||_,V=C?e:n;if(qo(V,_?r:R?V:s,b,A-.45,j,v.holes??[],A),C&&Qs(n,b,A-.45,j,.14),_){const Y=bn(b,!0);for(let N=0;N<Y.length;N++){const $=Y[N],B=Y[(N+1)%Y.length];pe(e,$,B,.34,j-.05,j+.7),Ee(e,$,B,.4,j+.7,j+.7,.07);const X=B[0]-$[0],U=B[1]-$[1],lt=Math.hypot(X,U);if(lt<4.5)continue;const it=X/lt,Pt=U/lt,Ct=U/lt,Nt=-X/lt,a0=Math.min(v.floors,10),kt=1.25,r0=Math.max(2,Math.floor((lt-1.2)/3.8)),b0=(lt-1.2)/r0;for(let Xt=1;Xt<a0;Xt++){const _t=E+Xt*3.05;Gt(e,($[0]+B[0])*.5+Ct*(kt*.5),($[1]+B[1])*.5+Nt*(kt*.5),it,Pt,lt-.5,kt,_t-.2,_t+.04),Gt(r,($[0]+B[0])*.5+Ct*(kt*.5),($[1]+B[1])*.5+Nt*(kt*.5),it,Pt,lt-.65,kt-.08,_t-.23,_t-.195);const P0=$[0]+it*.45+Ct*(kt-.06),c0=$[1]+Pt*.45+Nt*(kt-.06),Zt=B[0]-it*.45+Ct*(kt-.06),v0=B[1]-Pt*.45+Nt*(kt-.06);Bt(f,N0(P0,_t+1.04,c0),N0(Zt,_t+1.04,v0),.022,.022,5),Bt(f,N0(P0,_t+.12,c0),N0(Zt,_t+.12,v0),.015,.015,5);const t0=Math.max(4,Math.floor((lt-.9)/.55));for(let O=0;O<=t0;O++){const rt=O/t0,ct=pt(P0,Zt,rt),dt=pt(c0,v0,rt);Bt(f,N0(ct,_t+.04,dt),N0(ct,_t+1.04,dt),.011,.011,4)}for(let O=0;O<=r0;O++){const rt=.6+O*b0;if(Gt(e,$[0]+it*rt+Ct*(kt*.48),$[1]+Pt*rt+Nt*(kt*.48),it,Pt,.18,kt*.92,_t+.04,_t+2.86),O<r0){const ct=.6+(O+.5)*b0,dt=$[0]+it*ct,zt=$[1]+Pt*ct,at=b0*.72;Gt(r,dt+Ct*.016,zt+Nt*.016,it,Pt,b0-.2,.032,_t+.04,_t+2.8),Gt(i,dt+Ct*.03,zt+Nt*.03,it,Pt,at,.036,_t+.06,_t+2.26),Gt(l,dt+Ct*.052,zt+Nt*.052,it,Pt,at-.08,.024,_t+.1,_t+2.22),Gt(p,dt+Ct*.066,zt+Nt*.066,it,Pt,at+.04,.045,_t+2.2,_t+2.27);for(const yt of[-.5,0,.5])Gt(p,dt+it*(yt*at)+Ct*.066,zt+Pt*(yt*at)+Nt*.066,it,Pt,.05,.045,_t+.08,_t+2.22)}}}}}else{const Y=bn(b,!0);if(R)for(let N=0;N<Y.length;N++){const $=Y[N],B=Y[(N+1)%Y.length];pe(e,$,B,.28,j-.05,j+.34),Ee(e,$,B,.34,j+.34,j+.34,.07)}else Hd(s,a,b,j,v.holes??[]);for(let N=0;N<Y.length;N++){if(G&&(N===4||N===8||N===19)||T&&(N===0||N===6)||D||W)continue;const $=Y[N],B=Y[(N+1)%Y.length],X=B[0]-$[0],U=B[1]-$[1],lt=Math.hypot(X,U);if(lt<3.6)continue;const it=($[0]+B[0])*.5,Pt=($[1]+B[1])*.5;if(it<-122||it>34||Pt<-75||Pt>92)continue;const Ct=X/lt,Nt=U/lt,a0=U/lt,kt=-X/lt,r0=xt(it,Pt),b0=Math.min(3,Math.max(1,Math.floor((lt-1.2)/3.4)));for(let Xt=0;Xt<b0;Xt++){const _t=(Xt+.5)/b0,P0=pt($[0],B[0],_t),c0=pt($[1],B[1],_t),Zt=xt(P0,c0);v2(t,o,P0,c0,Ct,Nt,a0,kt,Zt+1.05,1.05,1.2,!0),v.floors>=2&&v2(t,o,P0,c0,Ct,Nt,a0,kt,Zt+3.95,1.05,1.2,!0)}lt>5&&N===0&&Js(t.base.timberDark,t.base.ceramicWhite,o,$[0]+Ct*.75,$[1]+Nt*.75,Ct,Nt,a0,kt,r0+1.55,.24,.18,.025)}if(D){const N=Y[0],$=Y[1],B=$[0]-N[0],X=$[1]-N[1],U=Math.hypot(B,X)||1,lt=B/U,it=X/U,Pt=X/U,Ct=-B/U;{const Nt=pt(N[0],$[0],.84),a0=pt(N[1],$[1],.84),kt=xt(Nt,a0),r0=1.02,b0=2.08;Gt(i,Nt+Pt*.02,a0+Ct*.02,lt,it,r0+.08,.04,kt-.05,kt+b0+.04),Gt(x,Nt+Pt*.036,a0+Ct*.036,lt,it,r0,.04,kt,kt+b0);for(const Xt of[-.46,0,.46])Gt(p,Nt+lt*(Xt*r0)+Pt*.056,a0+it*(Xt*r0)+Ct*.056,lt,it,.045,.018,kt+.02,kt+b0-.02);Gt(f,Nt-lt*.36+Pt*.068,a0-it*.36+Ct*.068,lt,it,.03,.035,kt+.98,kt+1.12),Js(t.base.ironBlack,t.base.ceramicWhite,o,Nt-lt*.72,a0-it*.72,lt,it,Pt,Ct,kt+1.56,.22,.16,.02),Gt(i,Nt-lt*.72+Pt*.08,a0-it*.72+Ct*.08,lt,it,.14,.14,kt+1.78,kt+2.04)}{const Nt=pt(N[0],$[0],.48),a0=pt(N[1],$[1],.48);xa(t,o,Nt,a0,lt,it,Pt,Ct,xt(Nt,a0)+1.02,1.56,1.16,.16);const kt=pt(N[0],$[0],.16),r0=pt(N[1],$[1],.16);xa(t,o,kt,r0,lt,it,Pt,Ct,xt(kt,r0)+1.04,.9,1.08,.24)}{const Nt=pt(N[0],$[0],.52)-Pt*1.4,a0=pt(N[1],$[1],.52)-Ct*1.4,kt=2.45;Gt(e,Nt,a0,lt,it,3.6,3.2,j-.1,j+kt,E),Gt(n,Nt,a0,lt,it,3.3,2.9,j-.1,j+kt-.08,E),Gt(e,Nt,a0,lt,it,3.74,3.34,j+kt,j+kt+.07,E),xa(t,o,Nt+Pt*1.6,a0+Ct*1.6,lt,it,Pt,Ct,j+.72,.78,1.02,.32)}if(Y.length>=8){const Nt=Y[7],a0=Y[0],kt=a0[0]-Nt[0],r0=a0[1]-Nt[1],b0=Math.hypot(kt,r0)||1,Xt=kt/b0,_t=r0/b0,P0=r0/b0,c0=-kt/b0,Zt=(Nt[0]+a0[0])*.5,v0=(Nt[1]+a0[1])*.5;xa(t,o,Zt,v0,Xt,_t,P0,c0,xt(Zt,v0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<Y.length;N++){const $=Y[N],B=Y[(N+1)%Y.length],X=B[0]-$[0],U=B[1]-$[1],lt=Math.hypot(X,U);if(lt<3)continue;const it=X/lt,Pt=U/lt,Ct=U/lt,Nt=-X/lt;if(Ct<.25&&Nt>-.25)continue;const a0=($[0]+B[0])*.5,kt=($[1]+B[1])*.5,r0=xt(a0,kt);xa(t,o,a0,kt,it,Pt,Ct,Nt,r0+3.85,1.05,1.18,.24)}if(T){const N=Zs.southGableWall,[$,B]=N.wallStart,[X,U]=N.wallEnd,lt=X-$,it=U-B,Pt=Math.hypot(lt,it)||1,Ct=lt/Pt,Nt=it/Pt,a0=it/Pt,kt=-lt/Pt,r0=-a0,b0=-kt,Xt=o(t.base.painted),_t=N.window,P0=pt($,X,_t.t),c0=pt(B,U,_t.t),Zt=xt(P0,c0),v0=_t.width*.5,t0=Zt+_t.sillHeight,O=Zt+_t.springHeight,rt=_t.archTopHeight-_t.springHeight,ct=10;for(let at=0;at<ct;at++){const yt=-v0+_t.width*at/ct,Vt=-v0+_t.width*(at+1)/ct,Ft=(yt+Vt)*.5,$t=Vt-yt+.004,Tt=Ft/v0,Qt=O+rt*Math.sqrt(Math.max(0,1-Tt*Tt));Gt(l,P0+Ct*Ft+a0*.015,c0+Nt*Ft+kt*.015,Ct,Nt,$t,.03,t0+.01,Qt);const Kt=v0+.07,y0=Ft/Kt,o0=O+(rt+.08)*Math.sqrt(Math.max(0,1-y0*y0));Gt(e,P0+Ct*Ft+a0*.025,c0+Nt*Ft+kt*.025,Ct,Nt,$t+.012,.05,Qt,o0)}Gt(e,P0+a0*.045,c0+kt*.045,Ct,Nt,_t.width+.14,.09,t0-.05,t0+.01);const dt=_t.grilleDepth,zt=O+.04;for(let at=0;at<_t.verticalBars;at++){const yt=pt(-v0,v0,at/(_t.verticalBars-1)),Vt=P0+Ct*yt+a0*dt,Ft=c0+Nt*yt+kt*dt;Bt(i,N0(Vt,t0+.01,Ft),N0(Vt,zt,Ft),.01,.01,6)}for(let at=0;at<_t.horizontalBars;at++){const yt=pt(t0+.06,zt-.06,at/(_t.horizontalBars-1));Bt(i,N0(P0-Ct*(v0+.015)+a0*dt,yt,c0-Nt*(v0+.015)+kt*dt),N0(P0+Ct*(v0+.015)+a0*dt,yt,c0+Nt*(v0+.015)+kt*dt),.011,.011,6)}for(const at of[-1,1])for(const yt of[t0+.12,zt-.1]){const Vt=P0+Ct*(at*v0),Ft=c0+Nt*(at*v0);Bt(i,N0(Vt,yt,Ft),N0(Vt+a0*dt,yt,Ft+kt*dt),.009,.009,5)}{const at=pt($,X,.91),yt=pt(B,U,.91),Vt=xt(at,yt),Ft=Vt+.44,$t=Vt+1.04;Gt(Xt,at+a0*.011,yt+kt*.011,Ct,Nt,.44,.022,Ft-.01,$t+.01),Gt(i,at+a0*.014,yt+kt*.014,Ct,Nt,.38,.024,Ft+.025,$t-.025),Gt(Xt,at+a0*.018,yt+kt*.018,Ct,Nt,.35,.028,Ft+.038,$t-.038),Gt(f,at-Ct*.12+a0*.033,yt-Nt*.12+kt*.033,Ct,Nt,.03,.01,(Ft+$t)*.5-.028,(Ft+$t)*.5+.028)}{const at=N.downpipe,yt=pt($,X,at.t)+a0*at.offsetFromWall,Vt=pt(B,U,at.t)+kt*at.offsetFromWall,Ft=xt(yt,Vt);Bt(Xt,N0(yt,Ft+at.bottomHeight,Vt),N0(yt,Ft+at.topHeight,Vt),at.radius,at.radius,10),Bt(Xt,N0(yt,Ft+at.topHeight-.1,Vt),N0(yt,Ft+at.topHeight+.02,Vt),at.radius*1.15,at.radius*1.55,10);for(const $t of[.14,.52,.88]){const Tt=Ft+pt(at.bottomHeight,at.topHeight,$t);Bt(Xt,N0(yt,Tt-.015,Vt),N0(yt,Tt+.015,Vt),at.radius*1.18,at.radius*1.18,10)}}for(let yt=0;yt<6;yt++){const Vt=[pt($,X,yt/6)+a0*.015,pt(B,U,yt/6)+kt*.015],Ft=[pt($,X,(yt+1)/6)+a0*.015,pt(B,U,(yt+1)/6)+kt*.015],$t=xt(Vt[0],Vt[1]),Tt=xt(Ft[0],Ft[1]);pe(d,Vt,Ft,.03,$t-.06,$t+.14,Tt-.06,Tt+.14,Math.min($t,Tt))}{const at=[$+r0*.14,B+b0*.14],yt=[X+r0*.14,U+b0*.14];Ee(e,at,yt,.34,j+.06,j+.06,.14);const Vt=Math.floor((Pt-.6)/.22);for(let Ft=0;Ft<=Vt;Ft++){const $t=.04+.92*(Ft/Math.max(1,Vt)),Tt=pt($,X,$t),Qt=pt(B,U,$t);Bt(a,N0(Tt+r0*.24,j+.14,Qt+b0*.24),N0(Tt+r0*.95,j+.34,Qt+b0*.95),.085,.08,6)}}{const at=pt($,X,.56)+r0*1.15,yt=pt(B,U,.56)+b0*1.15,Vt=j-.05,Ft=j+1.08;Gt(e,at,yt,Ct,Nt,1.18,.64,Vt,Ft,E),Gt(n,at,yt,Ct,Nt,.9,.36,Vt,Ft-.08,E),Gt(e,at,yt,Ct,Nt,1.24,.7,Ft-.08,Ft+.04,E);const $t=Ft+.04,Tt=$t+.36,Qt=.44,Kt=.52;Gt(i,at,yt,Ct,Nt,Qt*.62,Kt*.78,$t,$t+.22);const y0=6;for(let o0=0;o0<y0;o0++){const Ht=o0/y0,u0=(o0+1)/y0,q0=(Ht+u0)*.5,z0=Qt*(1-q0*.85),K0=pt($t,Tt,Ht),F0=pt($t,Tt,u0)+.015;for(const d0 of[-1,1]){const S0=d0*(z0*.5);Gt(a,at+Ct*S0,yt+Nt*S0,Ct,Nt,.075,Kt,K0,F0)}}Bt(a,N0(at-r0*(Kt*.52),Tt+.02,yt-b0*(Kt*.52)),N0(at+r0*(Kt*.52),Tt+.02,yt+b0*(Kt*.52)),.055,.055,6)}{const at=fe(136.15,-1.9),yt=fe(139.55,-1.9),Vt=fe(136.15,-4.1),Ft=fe(139.55,-4.1),$t=.44,Tt=xt(at[0],at[1]),Qt=xt(yt[0],yt[1]),Kt=xt(Vt[0],Vt[1]);pe(e,at,yt,.28,Tt-.35,Tt+$t,Qt-.35,Qt+$t,Math.min(Tt,Qt)),Ee(e,at,yt,.34,Tt+$t,Qt+$t,.055),ao(n,at,yt,.28,Tt-.35,Tt+$t,Qt-.35,Qt+$t),pe(e,at,Vt,.28,Tt-.35,Tt+$t,Kt-.35,Kt+$t,Math.min(Tt,Kt)),Ee(e,at,Vt,.34,Tt+$t,Kt+$t,.055),ao(n,at,Vt,.28,Tt-.35,Tt+$t,Kt-.35,Kt+$t);const y0=Math.min(Tt,Qt,Kt)+$t-.04;qo(h,h,[at,yt,Ft,Vt],y0-.35,y0);const[o0,Ht]=Zs.junctionLantern.at,u0=xt(o0,Ht);Gt(e,o0,Ht,Ct,Nt,.54,.54,u0-.3,u0+$t+.02,u0),Gt(c,o0,Ht,Ct,Nt,.28,.28,u0+$t+.01,u0+$t+.06);for(const q0 of[-.1,.1])for(const z0 of[-.1,.1]){const K0=o0+Ct*q0-Nt*z0,F0=Ht+Nt*q0+Ct*z0;Bt(f,N0(K0,u0+$t+.05,F0),N0(K0,u0+$t+.085,F0),.013,.013,6)}}}}}{const v=[-62.95,53.61],b=[-49.77,45.71],w=b[0]-v[0],M=b[1]-v[1],z=Math.hypot(w,M),k=w/z,m=M/z,y=m,S=-k,P=pt(v[0],b[0],.72),A=pt(v[1],b[1],.72),E=xt(P,A),_=2.6,G=.55,T=E+2.05,D=.98;for(const kt of[-1,1]){const r0=P+k*(kt*(D+.24))+y*(G*.5),b0=A+m*(kt*(D+.24))+S*(G*.5);Gt(e,r0,b0,k,m,.48,G,E-.3,E+3.2,E)}const W=10;for(let kt=0;kt<W;kt++){const r0=pt(-D,D,kt/W),b0=pt(-D,D,(kt+1)/W),Xt=(r0+b0)*.5,_t=T+Math.sqrt(Math.max(0,D*D-Xt*Xt));Gt(e,P+k*Xt+y*(G*.5),A+m*Xt+S*(G*.5),k,m,b0-r0+.02,G,_t,E+3.2,E)}Gt(e,P+y*(G*.52),A+S*(G*.52),k,m,_+.14,G+.1,E+3.18,E+3.3,E),Gt(l,P+y*.06,A+S*.06,k,m,1.72,.05,E+.04,E+2.38),Gt(p,P+y*.09,A+S*.09,k,m,.07,.06,E+.04,E+2.38),Gt(p,P+y*.09,A+S*.09,k,m,1.8,.06,E+2.36,E+2.44);for(const kt of[-1,1])Gt(p,P+k*(kt*.88)+y*.09,A+m*(kt*.88)+S*.09,k,m,.07,.06,E+.04,E+2.38);const q=pt(v[0],b[0],.48),j=pt(v[1],b[1],.48),R=xt(q,j);ks(t,o,"oficinas-board",q,j,y,S,R+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[kt,r0,b0,Xt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const _t=pt(v[0],b[0],kt),P0=pt(v[1],b[1],kt),c0=xt(_t,P0);Gt(l,_t+y*.03,P0+S*.03,k,m,r0-.14,.04,c0+b0+.06,c0+Xt-.06),Gt(p,_t+y*.05,P0+S*.05,k,m,r0,.06,c0+Xt-.08,c0+Xt),Gt(p,_t+y*.05,P0+S*.05,k,m,r0,.06,c0+b0,c0+b0+.08);for(const Zt of[-1,1])Gt(p,_t+k*(Zt*(r0*.5-.04))+y*.05,P0+m*(Zt*(r0*.5-.04))+S*.05,k,m,.08,.06,c0+b0,c0+Xt);Gt(e,_t+y*.16,P0+S*.16,k,m,r0+.36,.26,c0+Xt+.04,c0+Xt+.16,c0)}const C=[-49.37,46.04],V=[-45.29,43.53],Y=V[0]-C[0],N=V[1]-C[1],$=Math.hypot(Y,N),B=Y/$,X=N/$,U=X,lt=-B,it=pt(C[0],V[0],.5),Pt=pt(C[1],V[1],.5),Ct=xt(it,Pt);Gt(l,it+U*.04,Pt+lt*.04,B,X,1.45,.05,Ct+.05,Ct+2.25),Gt(p,it+U*.06,Pt+lt*.06,B,X,1.55,.06,Ct+2.22,Ct+2.3),Gt(p,it+U*.06,Pt+lt*.06,B,X,.07,.06,Ct+.05,Ct+2.25),ks(t,o,"comunidad",it,Pt,U,lt,Ct+2.86,2.45,.56,.03,t.base.timberDark,.02);const Nt=-47.6,a0=35.8;Xd(t,o,Nt,a0,-.45,-.89,xt(Nt,a0)+.04)}{const v=$n.frame.origin,b=$n.frame.toward,w=H0(v,[b[0]-v[0],b[1]-v[1]]),M=(_,G)=>st(w,_,-G),z=w.ax,k=w.az,m=.62,y=1.05,S=$n.wall.thickness,P=$n.wall.pierWidth,A=(_,G)=>{const[T,D]=M(_,G),W=xt(T,D);Gt(n,T,D,z,k,P,P,W-.28,W+y,W),Gt(n,T,D,z,k,P+.06,P+.06,W+y,W+y+.05)},E=(_,G,T,D,W,q)=>{const j=M(_,G),R=M(T,D);if(Math.hypot(R[0]-j[0],R[1]-j[1])<.15)return;const C=xt(j[0],j[1]),V=xt(R[0],R[1]);pe(n,j,R,q,C-.28,C+W,V-.28,V+W,Math.min(C,V)),Ee(n,j,R,q+.05,C+W,V+W,.05)};for(const _ of $n.patios){const G=_.kind==="verge",T=G?$n.wall.vergeHeight:m,D=G?$n.wall.vergeThickness:S,W="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(W){const[q,j]=W;q-_.s0>.35&&E(_.s0,_.oFront,q-P*.4,_.oFront,T,D),_.s1-j>.35&&E(j+P*.4,_.oFront,_.s1,_.oFront,T,D),A(q,_.oFront),A(j,_.oFront);const R=M(q+P*.45,_.oFront),C=M(j-P*.45,_.oFront),V=Math.min(xt(R[0],R[1]),xt(C[0],C[1]));if(Math.hypot(C[0]-R[0],C[1]-R[1])>.3){pe(p,R,C,.045,V+.22,V+.29),pe(p,R,C,.045,V+.78,V+.85);const N=7;for(let $=0;$<N;$++){const B=($+.5)/N,X=pt(R[0],C[0],B),U=pt(R[1],C[1],B);Gt(x,X,U,z,k,.065,.032,V+.06,V+.96)}}}else E(_.s0,_.oFront,_.s1,_.oFront,T,D);if(G||(A(_.s0,_.oFront),A(_.s1,_.oFront)),_.northWall&&E(_.s0,_.oFront,_.s0,_.oBack,m+.25,S),_.southWall&&E(_.s1,_.oFront,_.s1,_.oBack,m+.25,S),_.bench&&W){const q=W[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,R]=M(q,_.oFront-.55),C=xt(j,R);Gt(n,j,R,z,k,1.15,.42,C-.22,C+.46,C),Gt(g,j,R,z,k,1.18,.44,C+.46,C+.5)}}}}function rf(t,o){const e=o(Ud());Jd(t,o,e),Kd(t,o),Qd(t,o,e),tf(t,o,e),ef(t,o,e),of(t,o,e),nf(t,o,e),sf(t,o,e),af(t,o,e)}const Bl=()=>T0({key:"e1-clay",surface:Q2+`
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
}`});function ns(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Tr(t,o,e,n,s,a,r,d,l){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function Hs(t,o,e,n,s,a,r,d,l,p){const x=Fa(o,e,s);x[0]*p[0]+x[1]*p[1]+x[2]*p[2]>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function Re(t,o,e,n){const[s,a,r,d]=o,p=(a[2]-s[2])*(d[0]-s[0])-(a[0]-s[0])*(d[2]-s[2])>=0?[s,a,r,d]:[s,d,r,a],x=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),g=n!==void 0?Math.min(n,x-.02):void 0;Po(t,p,Math.max(.02,e),g)}function oi(t,o,e,n,s,a,r){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,p,x,g,i,c]=d>0?[o,e,n,s,a,r]:[o,n,e,s,r,a],f=Fa(l,p,x),h=t.vertex(l,f,g[0],g[1]),u=t.vertex(p,f,i[0],i[1]),v=t.vertex(x,f,c[0],c[1]);t.tri(h,u,v)}function X1(t,o,e,n){if(t.length<3)return[];const s=[],a=r=>n?r[o]>=e-1e-9:r[o]<=e+1e-9;for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+t.length-1)%t.length],p=a(d),x=a(l);if(p!==x){const g=d[o]-l[o],i=Math.abs(g)>1e-12?(e-l[o])/g:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=l[c]+i*(d[c]-l[c]),s.push(f)}p&&s.push(d)}return s}function uo(t,o,e,n,s=[],a=(r,d)=>[r,d]){const r=h=>h.length>1&&h[0][0]===h[h.length-1][0]&&h[0][1]===h[h.length-1][1]?h.slice(0,-1):[...h],d=r(o);if(d.length<3)return;const l=s.map(r).filter(h=>h.length>=3),p=[...d,...l.flat()],x=_s.triangulateShape(d.map(([h,u])=>new Ae(h,u)),l.map(h=>h.map(([u,v])=>new Ae(u,v)))),[g,i]=mi(d),c=Math.floor(g/e)*e,f=Math.floor(i/e)*e;for(const[h,u,v]of x){const b=[p[h],p[u],p[v]],w=Math.min(b[0][0],b[1][0],b[2][0]),M=Math.max(b[0][0],b[1][0],b[2][0]),z=Math.min(b[0][1],b[1][1],b[2][1]),k=Math.max(b[0][1],b[1][1],b[2][1]),m=Math.floor((w-c)/e),y=Math.floor((M-c)/e),S=Math.floor((z-f)/e),P=Math.floor((k-f)/e);for(let A=m;A<=y;A++){const E=c+A*e,_=E+e;let G=X1(b,0,E,!0);if(G=X1(G,0,_,!1),!(G.length<3))for(let T=S;T<=P;T++){const D=f+T*e,W=D+e;let q=X1(G,1,D,!0);if(q=X1(q,1,W,!1),q.length<3)continue;const j=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],R=a(q[0][0],q[0][1]);for(let C=1;C+1<q.length;C++){const V=q[C],Y=q[C+1],N=[V[0],n(V[0],V[1]),V[1]],$=[Y[0],n(Y[0],Y[1]),Y[1]];oi(t,j,N,$,R,a(V[0],V[1]),a(Y[0],Y[1]))}}}}}function po(t,o,e,n,s,a,r,d,l,p){const x=Math.max(1,Math.ceil(Math.abs(n-e)/r)),g=Math.max(1,Math.ceil(Math.abs(a-s)/d));for(let i=0;i<x;i++){const c=pt(e,n,i/x),f=pt(e,n,(i+1)/x);for(let h=0;h<g;h++){const u=pt(s,a,h/g),v=pt(s,a,(h+1)/g),[b,w]=st(o,c,u),[M,z]=st(o,c,v),[k,m]=st(o,f,v),[y,S]=st(o,f,u),P=[b,l(b,w),w],A=[M,l(M,z),z],E=[k,l(k,m),m],_=[y,l(y,S),S],G=p?p(c,u,b,w):[c,u],T=p?p(c,v,M,z):[c,v],D=p?p(f,v,k,m):[f,v],W=p?p(f,u,y,S):[f,u];Tr(t,P,A,E,_,G,T,D,W)}}}function I1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let a=0;for(let r=0;r<s;r++){const d=t[r],l=t[(r+1)%t.length],p=Math.hypot(l[0]-d[0],l[1]-d[1]);if(p<1e-5)continue;const x=Math.max(1,Math.ceil(p/o));for(let g=0;g<x;g++){const i=g/x;n.push({p:[pt(d[0],l[0],i),pt(d[1],l[1],i)],s:a+p*i})}a+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s:a}),n}function Xr(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const a=t[o?(s-1+e)%e:Math.max(0,s-1)],r=t[s],d=t[o?(s+1)%e:Math.min(e-1,s+1)];let l=r[0]-a[0],p=r[1]-a[1];const x=Math.hypot(l,p);x>1e-6&&(l/=x,p/=x);let g=d[0]-r[0],i=d[1]-r[1];const c=Math.hypot(g,i);c>1e-6&&(g/=c,i/=c);let f=x>1e-6&&c>1e-6?l+g:c>1e-6?g:l,h=x>1e-6&&c>1e-6?p+i:c>1e-6?i:p;const u=Math.hypot(f,h)||1;f/=u,h/=u;const v=-h,b=f;let w=1;if(x>1e-6&&c>1e-6){const M=-p,z=l,k=v*M+b*z;w=k>.35?oo(1/k,1,1.4):1.4}n.push({nx:v,nz:b,scale:w})}return n}function x2(t,o,e,n,s,a,r,d=0,l){const p=I1(o,s,!1);if(p.length<2)return;const x=Xr(p.map(c=>c.p),!1),g=[];for(let c=0;c<=a;c++)g.push(pt(-e,n,c/a));const i=p.map((c,f)=>{const h=x[f];return g.map(u=>{const v=c.p[0]+h.nx*u*h.scale,b=c.p[1]+h.nz*u*h.scale;return[v,r(v,b),b]})});for(let c=0;c+1<i.length;c++){const f=p[c].s,h=p[c+1].s;for(let u=0;u<a;u++){const v=g[u],b=g[u+1];Tr(t,i[c][u],i[c][u+1],i[c+1][u+1],i[c+1][u],[f,v],[f,b],[h,b],[h,v])}if(d>0){const u=l??t,v=i[c][0],b=i[c+1][0],w=x[c],M=[-w.nx,0,-w.nz];Hs(u,[v[0],v[1]-d,v[2]],[b[0],b[1]-d,b[2]],b,v,[f,0],[h,0],[h,d],[f,d],M);const z=i[c][a],k=i[c+1][a],m=[w.nx,0,w.nz];Hs(u,[z[0],z[1]-d,z[2]],[k[0],k[1]-d,k[2]],k,z,[f,0],[h,0],[h,d],[f,d],m)}}}function Ul(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:a,base:r,top:d})=>{const l=Math.max(d,r+.04);return[[s[0],r,s[1]],[s[0],l,s[1]],[a[0],l,a[1]],[a[0],r,a[1]]]});for(let s=0;s<e;s++){const a=n[s],r=n[(s+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(a[d],a[l],r[l],r[d])}}}function sn(t,o,e,n,s,a,r,d=.85){const l=I1(o,d,r);if(l.length<(r?3:2))return;const p=l.map(c=>c.p),x=Xr(p,r),g=e*.5,i=p.map((c,f)=>{const h=x[f],u=h.nx*g*h.scale,v=h.nz*g*h.scale,b=[c[0]-u,c[1]-v],w=[c[0]+u,c[1]+v],M=a(b[0],b[1]),z=a(w[0],w[1]),k=Math.min(M,z)-s,m=Math.max(Math.max(M,z)+n,k+.04);return{left:b,right:w,base:k,top:m}});r?Ul(t,i):sa(t,i)}function b2(t,o,e,n,s,a){for(let r=0;r<a;r++){const d=r/a*Math.PI*2,l=(r+1)/a*Math.PI*2,p=Math.cos(d),x=Math.sin(d),g=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<s.length;c++){const[f,h]=s[c],[u,v]=s[c+1];if(Math.hypot(u-f,v-h)<1e-5)continue;const b=[o+f*p,e+h,n+f*x],w=[o+u*p,e+v,n+u*x],M=[o+u*g,e+v,n+u*i],z=[o+f*g,e+h,n+f*i];if(f<1e-5&&u>1e-5){const k=Fa(b,M,w),m=t.vertex(b,k,0,h),y=t.vertex(M,k,l*u,v),S=t.vertex(w,k,d*u,v);t.tri(m,y,S)}else if(u<1e-5&&f>1e-5){const k=Fa(b,w,z),m=t.vertex(b,k,d*f,h),y=t.vertex(w,k,0,v),S=t.vertex(z,k,l*f,h);t.tri(m,y,S)}else t.quadUV(b,w,M,z,[d*f,h],[d*u,v],[l*u,v],[l*f,h])}}}function y2(t,o,e,n,s,a){const r=[0,1,0],d=t.vertex([o,e,n],r,o,n),l=t.vertexCount;for(let p=0;p<a;p++){const x=p/a*Math.PI*2,g=o+Math.cos(x)*s,i=n+Math.sin(x)*s;t.vertex([g,e,i],r,g,i)}for(let p=0;p<a;p++){const x=(p+1)%a;t.tri(d,l+x,l+p)}}function bo(t){const o=O2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function Sc(t,o){const e=Io(t)<0,n=Xr(t,!0),s=e?-1:1;return t.map((a,r)=>[a[0]+n[r].nx*o*s*n[r].scale,a[1]+n[r].nz*o*s*n[r].scale])}function yn(t,o,e,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const r=Io(a)<0,d=I1(a,e,!0),l=d.length;for(let p=0;p<l;p++){const x=d[p].p,g=d[(p+1)%l].p,i=g[0]-x[0],c=g[1]-x[1],f=Math.hypot(i,c);if(f<1e-5)continue;const h=r?1:-1,u=[-c/f*h,0,i/f*h],v=n(x[0],x[1]),b=n(g[0],g[1]),w=d[p].s,M=p+1<l?d[p+1].s:w+f;Hs(t,[x[0],v-s,x[1]],[g[0],b-s,g[1]],[g[0],b,g[1]],[x[0],v,x[1]],[w,0],[M,0],[M,s],[w,s],u)}}function cf(t,o,e){if(Ie(t,o,e))return 0;let n=1/0;const s=e.length;for(let a=0;a<s;a++){const r=e[a],d=e[(a+1)%s];n=Math.min(n,ea(t,o,r[0],r[1],d[0],d[1]))}return n}function lf(t){const[o,e]=Xn(t,0),n=Is.cx,s=Is.cz;for(let a=0;a+1<xs.length;a++){const[r,d]=xs[a],[l,p]=xs[a+1],x=l-r,g=p-d,i=n*g-s*x;if(Math.abs(i)<1e-9)continue;const c=((r-o)*g-(d-e)*x)/i,f=((r-o)*s-(d-e)*n)/i;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function hf(t,o,e){const n=Bl(),s=k1.every(([a,r])=>Number.isFinite(a)&&Number.isFinite(r))?k1:Bn.centreRowPalms.items.map(a=>a.at);{const a=o(n),r=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),p=o(t.base.lawn),x=w=>w<=134.58?-.95:w<=135.8?pt(-.95,-2.18,Ln(134.58,135.8,w)):w<=140.1?-2.18:pt(-2.18,-2.02,Ln(140.1,140.5,w)),g=w=>w<=134?.95:w<=135.8?pt(.95,2.02,Ln(134,135.8,w)):w<=140.1?2.02:pt(2.02,1.9,Ln(140.1,140.5,w)),i=w=>pt(0,.006,Ln(123,124.2,w)),c=(w,M,z=0)=>{const[k,m]=fe(w,M);return[k,xt(k,m)+z,m]},f=[],h=(w,M,z)=>{const k=Math.max(1,Math.ceil((M-w)/z));for(let m=0;m<k;m++)f.push(pt(w,M,m/k))};h(123,134,.5),h(134,134.58,.3),h(134.58,135.8,.3),h(135.8,140.1,.45),h(140.1,140.5,.25),f.push(140.5);for(let w=0;w+1<f.length;w++){const M=f[w],z=f[w+1],k=x(M),m=g(M),y=x(z),S=g(z),P=i(M),A=i(z),E=[k,k*.5,0,m*.5,m],_=[y,y*.5,0,S*.5,S];for(let q=0;q<4;q++)ns(a,c(M,E[q],P),c(M,E[q+1],P),c(z,_[q+1],A),c(z,_[q],A));const G=c(M,k,P),T=c(z,y,A),D=c(M,m,P),W=c(z,S,A);a.quad([T[0],T[1]-.45,T[2]],[G[0],G[1]-.45,G[2]],G,T),a.quad([D[0],D[1]-.45,D[2]],[W[0],W[1]-.45,W[2]],W,D)}{const M=i(140.5),z=c(140.5,x(140.5),M),k=c(140.5,g(140.5),M);a.quad([k[0],k[1]-.45,k[2]],[z[0],z[1]-.45,z[2]],z,k)}const u=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const w of u)for(let M=0;M<w.segs;M++){const z=pt(w.o0,w.o1,M/w.segs),k=pt(w.o0,w.o1,(M+1)/w.segs);Re(r,[c(w.s0,z,.011),c(w.s0,k,.011),c(w.s1,k,.011),c(w.s1,z,.011)],.04)}const v=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const w of v){const M=w.ls*.5,z=w.lo*.5;Re(d,[c(w.s-M,w.o-z,.012),c(w.s-M,w.o+z,.012),c(w.s+M,w.o+z,.012),c(w.s+M,w.o-z,.012)],.03);const k=M-.035,m=z-.035,y=w.kind==="concrete"?l:d,S=w.kind==="concrete"?.015:.014;Re(y,[c(w.s-k,w.o-m,S),c(w.s-k,w.o+m,S),c(w.s+k,w.o+m,S),c(w.s+k,w.o-m,S)],.025)}const b=(w,M,z,k,m,y)=>{for(let S=0;S<m;S++){const P=pt(w,M,S/m),A=pt(w,M,(S+1)/m);for(let E=0;E<y;E++){const _=pt(z,k,E/y),G=pt(z,k,(E+1)/y);ns(p,c(P,_,.004),c(P,G,.004),c(A,G,.004),c(A,_,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),r=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),p=o(t.plaster);x2(a,xs,.95,.95,1,2,(b,w)=>xt(b,w)+.003,.45,p);for(const b of Kh.flights){if(b.id==="picasso-path-cervantes-steps")continue;const w=b.foot,M=b.toward,z=H0(w,[M[0]-w[0],M[1]-w[1]]),k=0,m=b.risers,[y,S]=st(z,k,0),[P,A]=st(z,b.end,0),E=xt(y,S),_=xt(P,A),G=Math.max(.05,_-E),T=Math.min(E,_)-.25,D=-.95,W=b.across[1],q=(N,$,B)=>{const[X,U]=st(z,N,$);return[X,B,U]};if(m[0]>k+.02){const N=E+.006;Re(a,[q(k,D,N),q(k,W,N),q(m[0],W,N),q(m[0],D,N)],.032,N-.032),Re(r,[q(k,D,N-.032),q(k,W,N-.032),q(m[0],W,N-.032),q(m[0],D,N-.032)],.1,T)}m.forEach((N,$)=>{const B=$+1<m.length?m[$+1]:b.end,[X,U]=st(z,B,(D+W)*.5),lt=E+G*($+1)/m.length+.008,it=$+1===m.length?_+.008:Math.max(lt,xt(X,U)+.008),Pt=it-.032;Re(r,[q(N,D,Pt),q(N,W,Pt),q(B,W,Pt),q(B,D,Pt)],.1,T);const Ct=Math.min(N+.085,B);Re(d,[q(N,D,it),q(N,W,it),q(Ct,W,it),q(Ct,D,it)],.032,Pt),B>Ct+.005&&Re(a,[q(Ct,D,it),q(Ct,W,it),q(B,W,it),q(B,D,it)],.032,Pt)});const j=W,R=.95,C=8,V=Math.max(.1,b.end-k),Y=N=>{const $=oo((N-k)/V,0,1),[B,X]=st(z,N,(j+R)*.5),U=pt(E,_,$);return $<=.001||$>=.999?U+.006:Math.max(U,xt(B,X))+.008};for(let N=0;N<C;N++){const $=pt(k,b.end,N/C),B=pt(k,b.end,(N+1)/C),X=Y($),U=Y(B);Re(a,[q($,j,X),q($,R,X),q(B,R,U),q(B,j,U)],.038),Re(r,[q($,j,X-.038),q($,R,X-.038),q(B,R,U-.038),q(B,j,U-.038)],.1,T)}}const{offset:x,thickness:g,coping:i,below:c}=i1.wall,f=i1.lawnBelowPath;for(const[b,w]of i1.spans){const M=Math.max(2,Math.ceil((w-b)/1)),z=Array.from({length:M+1},(k,m)=>{const y=pt(b,w,m/M),S=lf(y),P=Xn(y,S),A=Xn(y,x),E=Xn(y,x+g),_=Xn(y,Math.max(x+g+.3,S-.95)),G=xt(P[0],P[1])-f,T=xt(A[0],A[1]),D=Math.min(T,G)-c,W=Math.max(G,T+.08)+i;return{outer:A,inner:E,edge:_,lawnY:G,footY:D,wallTopY:W}});sa(p,z.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<z.length;k++){const m=z[k],y=z[k+1],S=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],P=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];ns(l,[m.inner[0],m.lawnY,m.inner[1]],[S[0],m.lawnY,S[1]],[P[0],y.lawnY,P[1]],[y.inner[0],y.lawnY,y.inner[1]]),ns(l,[S[0],m.lawnY,S[1]],[m.edge[0],m.lawnY,m.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[P[0],y.lawnY,P[1]])}for(const k of[z[0],z[z.length-1]]){const m=I1([k.inner,k.edge],1,!1).map(S=>S.p),y=Xr(m,!1);sa(p,m.map((S,P)=>{const A=y[P].nx*.09,E=y[P].nz*.09,_=Math.min(xt(S[0],S[1]),k.lawnY)-c;return{left:[S[0]-A,S[1]-E],right:[S[0]+A,S[1]+E],base:_,top:Math.max(k.lawnY+i,_+.08)}}))}}const h=bo("picasso-west-lawn-strip");uo(l,h,1.5,(b,w)=>xt(b,w)+.04),sn(p,h,.12,.06,.45,xt,!0,1);const u=bo("picasso-west-brick-path"),v=o(t.base.terracotta);uo(v,u,1.5,(b,w)=>xt(b,w)+.012),yn(v,u,1.5,(b,w)=>xt(b,w)+.012,.45);{const b=[u[1],u[2],u[3]],w=o(t.concrete),M=o(t.base.pot);sn(w,b,.18,.018,.22,xt,!1,.8);const z=.09,k=.11,m=.094;for(let y=0;y+1<b.length;y++){const S=b[y],P=b[y+1],A=Math.hypot(P[0]-S[0],P[1]-S[1]);if(A<.05)continue;const E=H0(S,[P[0]-S[0],P[1]-S[1]]),_=Math.max(1,Math.floor(A/k));for(let G=0;G<_;G++){const T=(G+.5)*(A/_)-m*.5,D=T+m,W=(q,j)=>{const[R,C]=st(E,q,j);return[R,xt(R,C)+.03,C]};Re(M,[W(T,-z),W(T,z),W(D,z),W(D,-z)],.06)}}}}{const a=o(t.asphalt),r=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),p=o(t.plaster),x=o(t.base.soil),g=o(t.base.lawn),i=o(t.base.terracotta);uo(a,Da,2,(A,E)=>xt(A,E)),yn(a,Da,2,(A,E)=>xt(A,E),.45),uo(a,ja,2,(A,E)=>xt(A,E)-.002),yn(a,ja,2,(A,E)=>xt(A,E)-.002,.45);const c=(A,E)=>xt(A,E)+.016,f=.11;for(const[A,E]of[[2,74],[79,97.5]]){po(r,Is,A,E,2.95-f*.5,2.95+f*.5,1.2,.2,c);const _=Math.round((E-A)/2.5);for(let G=0;G<=_;G++){const T=G===_?E:A+G*2.5;po(r,Is,T-f*.5,T+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[h,u]=Do.centreRow.points,v=Math.hypot(u[0]-h[0],u[1]-h[1]),b=H0(h,[u[0]-h[0],u[1]-h[1]]),w=s.map(([A,E])=>k0(b,A,E)[0]),M=(A,E)=>w.some(_=>Math.abs(A-_)<E),z=Math.ceil(v/1);for(let A=0;A<z;A++){const E=pt(0,v,A/z),_=pt(0,v,(A+1)/z);M((E+_)*.5,.65)||po(r,b,E,_,-.06,.06,1,.2,c)}const k=Math.floor(v/2.5);for(let A=0;A<=k;A++){const E=Math.min(v,A*2.5);M(E,.85)||(po(r,b,E-f*.5,E+f*.5,-4.8,0,.2,1.2,c),po(r,b,E-f*.5,E+f*.5,0,4.8,.2,1.2,c))}const[m,y]=Do.southRow.points,S=H0(m,[y[0]-m[0],y[1]-m[1]]),P=[0,3.2,6.4,8.9,11.4,14];po(r,S,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const A of P)po(r,S,A-f*.5,A+f*.5,-2.5,2.2,.2,1.2,c);for(const[A,E]of[[0,3.2],[3.2,6.4]]){const _=(A+E)*.5,G=-.25,T=.68;po(d,S,_-T,_+T,G-T,G+T,T,T,c);const D=(R,C)=>xt(R,C)+.02,W=.09;po(r,S,_-T-W,_+T+W,G-T-W,G-T,T,.1,D),po(r,S,_-T-W,_+T+W,G+T,G+T+W,T,.1,D),po(r,S,_-T-W,_-T,G-T,G+T,.1,T,D),po(r,S,_+T,_+T+W,G-T,G+T,.1,T,D);const q=(R,C)=>{const[V,Y]=st(S,_-R,G+C);return[V,D(V,Y),Y]},j=(R,C,V,Y)=>{ns(r,q(R,V),q(C,V),q(C,Y),q(R,Y))};{const N=q(-.1,.34);for(let $=0;$<8;$++){const B=$/8*Math.PI*2,X=($+1)/8*Math.PI*2,U=q(-.1+Math.cos(B)*.075,.34+Math.sin(B)*.075),lt=q(-.1+Math.cos(X)*.075,.34+Math.sin(X)*.075);oi(r,N,U,lt,[N[0],N[2]],[U[0],U[2]],[lt[0],lt[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),ns(r,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),j(.26,.4,-.34,-.265);{const N=115*Math.PI/180,$=348*Math.PI/180,B=12;for(let X=0;X<B;X++){const U=pt(N,$,X/B),lt=pt(N,$,(X+1)/B),it=Math.cos(U),Pt=Math.sin(U),Ct=Math.cos(lt),Nt=Math.sin(lt);ns(r,q(-.1+it*.14,-.17+Pt*.14),q(-.1+it*.22,-.17+Pt*.22),q(-.1+Ct*.22,-.17+Nt*.22),q(-.1+Ct*.14,-.17+Nt*.14))}}}{const T=V=>-.32*Math.sin(oo((V-1.5)/7,0,1)*Math.PI),D=V=>{const[Y,N]=st(S,V,1.95),$=xt(Y,N)+.008,B=2.38+T(V),X=Math.max(B+.92,3.28),[U,lt]=st(S,V,B),[it,Pt]=st(S,V,X),Ct=Math.max(xt(U,lt)+.28,xt(it,Pt)+.16);return{yFoot:$,yTop:Ct}},W=D(2.452),q=D(3.948),j=Math.min(W.yFoot,q.yFoot)-.14,R=(V,Y,N,$)=>{const[B,X]=st(S,V,Y);return[B,pt($.yFoot,$.yTop,N),X]},C=4;for(let V=0;V<C;V++){const Y=V/C,N=(V+1)/C,$=pt(1.95,3.25,Y),B=pt(1.95,3.25,N);Re(l,[R(2.452,$,Y,W),R(2.452,B,N,W),R(3.948,B,N,q),R(3.948,$,Y,q)],.14,j)}}{const[A,E]=eo.binYard.front,_=H0(A,[E[0]-A[0],E[1]-A[1]]);po(r,_,5.2,7.3,-2.35,-2.25,1,.1,c),po(r,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const E=sl,G=E-.24,[T,D]=Mr,W=Array.from({length:36},(C,V)=>{const Y=V/36*Math.PI*2,N=Math.cos(Y),$=Math.sin(Y),B=[T+N*E,D+$*E],X=[T+N*G,D+$*G],U=xt(B[0],B[1]),lt=xt(X[0],X[1]);return{left:B,right:X,base:Math.min(U,lt)-.12,top:Math.max(U,lt)+.18}});Ul(p,W);const q=3,j=(C,V)=>{const Y=V/36*Math.PI*2,N=T+Math.cos(Y)*C,$=D+Math.sin(Y)*C;return[N,xt(N,$)+.14,$]},R=[T,xt(T,D)+.14,D];for(let C=0;C<36;C++){const V=(C+1)%36,Y=(G+.02)/q,N=j(Y,C),$=j(Y,V);oi(x,R,$,N,[T,D],[$[0],$[2]],[N[0],N[2]]);for(let B=1;B<q;B++){const X=(G+.02)*B/q,U=(G+.02)*(B+1)/q;ns(x,j(X,C),j(U,C),j(U,V),j(X,V))}}}for(const[A,E]of s){const _={ox:A,oz:E,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},G=.44,T=[st(_,-G,-G),st(_,G,-G),st(_,G,G),st(_,-G,G)];sn(p,T,.12,.16,.1,xt,!0,.5);const D=.4,W=xt(A,E)+.13,q=(j,R)=>{const[C,V]=st(_,j,R);return[C,W,V]};Re(x,[q(-D,-D),q(-D,D),q(D,D),q(D,-D)],.14)}{const A=bo("picasso-gatehouse-island"),E=bo("picasso-gatehouse-lawn");uo(i,A,1.5,(G,T)=>xt(G,T)+.15),sn(p,A,.18,.165,.12,xt,!0,.8),uo(g,E,1.2,(G,T)=>xt(G,T)+.195),sn(p,E,.14,.215,.08,xt,!0,.8);const _=bo("picasso-entry-planter");uo(x,_,1,(G,T)=>xt(G,T)+.22),sn(p,_,.18,.25,.12,xt,!0,.7)}}{const a=o(t.azulejo),r=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),p=o(t.gravel),x=o(t.base.coping),g=o(t.base.poolTile),[i,c]=Do.southRow.points,f=H0(i,[c[0]-i[0],c[1]-i[1]]),h=[-f.cx,0,-f.cz],u=-1.2,v=2.45,b=3.95,w=13.4,M=T=>{const D=oo((T-1.5)/7,0,1);return-.32*Math.sin(D*Math.PI)},z=T=>{const D=2.38+M(T),W=D+.44,q=Math.max(W+.48,3.28),[j,R]=st(f,T,D),[C,V]=st(f,T,W),[Y,N]=st(f,T,q),$=xt(j,R),B=Math.max($+.28,xt(Y,N)+.16),X=($+B)*.5;return{c1:D,c2:W,c3:q,x1:j,z1:R,x2:C,z2:V,x3:Y,z3:N,y0:$,y1:X,y2:B}},k=[[u,v,8],[b,w,20]];for(const[T,D,W]of k){for(let q=0;q<W;q++){const j=pt(T,D,q/W),R=pt(T,D,(q+1)/W),C=z(j),V=z(R);Hs(a,[C.x1,C.y0-.02,C.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[C.x1,C.y1-.025,C.z1],[j,0],[R,0],[R,.154],[j,.154],h);const[Y,N]=st(f,j,C.c1-.02),[$,B]=st(f,R,V.c1-.02);Re(r,[[Y,C.y1,N],[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[$,V.y1,B]],.032),Hs(a,[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[C.x2,C.y2-.025,C.z2],[j,0],[R,0],[R,.154],[j,.154],h);const[X,U]=st(f,j,C.c2-.02),[lt,it]=st(f,R,V.c2-.02);Re(r,[[X,C.y2,U],[C.x3,C.y2,C.z3],[V.x3,V.y2,V.z3],[lt,V.y2,it]],.035)}for(const[q,j]of[[T,T+.06],[D-.06,D]]){const R=z(q),C=z(j),V=Math.min(R.y0,C.y0)-.14,Y=(N,$,B)=>{const[X,U]=st(f,N,$);return[X,B,U]};Re(d,[Y(q,R.c1+.004,R.y1-.025),Y(q,R.c2+.004,R.y1-.025),Y(j,C.c2+.004,C.y1-.025),Y(j,C.c1+.004,C.y1-.025)],.12,V),Re(d,[Y(q,R.c2+.004,R.y2-.025),Y(q,R.c3,R.y2-.025),Y(j,C.c3,C.y2-.025),Y(j,C.c2+.004,C.y2-.025)],.14,V)}}const m=Co.parterre.corners,y=bo("picasso-formal-garden-courtyard"),[S]=k0(f,Tn[0][0],Tn[0][1]),[P]=k0(f,Tn[1][0],Tn[1][1]),A=[st(f,S,3.25),st(f,P,3.25),y[1],y[0],y[10],y[9],Tn[3],Tn[4]],E=(T,D)=>{const[W,q]=k0(f,T,D),j=xt(T,D);if(W>=u-.5&&W<=w+.5&&q<5.65){const R=z(oo(W,u,w)),C=Math.max(.02,R.y2-xt(R.x3,R.z3));return j+pt(C,.02,Ln(3.25,5.65,q))}return j+.02};uo(r,A,1.8,E),yn(r,A,1.8,E,.45),uo(r,y,1.8,(T,D)=>xt(T,D)+.02,[m]),yn(r,y,1.8,(T,D)=>xt(T,D)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];sn(d,_,.2,.24,.12,xt,!0,.7),uo(l,Sc(_,.08),1,(T,D)=>xt(T,D)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];sn(d,G,.2,.24,.12,xt,!0,.7),uo(l,Sc(G,.08),1,(T,D)=>xt(T,D)+.18),sn(d,m,Co.parterre.kerb.width,Co.parterre.kerb.height,.14,xt,!0,.9),uo(p,Sc(m,Co.parterre.kerb.width*.45),1.5,(T,D)=>xt(T,D)+.04);{const{centre:T,outerRadius:D,rimHeight:W,tierHeight:q}=Co.parterre.fountain,[j,R]=T,C=xt(j,R)+.04,V=D-.2,Y=[[D+.04,-.1],[D,W-.06],[D+.05,W-.05],[D+.05,W],[V-.02,W],[V-.02,W-.06],[V,W-.06],[V,.08]];b2(x,j,C,R,Y,32),y2(g,j,C+W-.08,R,V-.01,32),b2(x,j,C,R,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),y2(g,j,C+.92,R,.56,24)}}{const a=o(t.asphalt),r=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),p=o(t.base.ironBlack),x=o(t.castIronGrate),g=o(t.base.terracotta),i=[br[0],...xr];x2(a,i,3.2,3.2,1.5,4,xt,.45),po(a,Bo,0,24,-12,-3,2,2.25,(w,M)=>xt(w,M)-.005,(w,M,z,k)=>[z,k]);const c=bo("picasso-hotel-apron");uo(a,c,2,(w,M)=>xt(w,M)-.004),yn(a,c,2,(w,M)=>xt(w,M)-.004,.45);const f=bo("picasso-beach-road-forecourt");uo(a,f,2,(w,M)=>xt(w,M)-.004),yn(a,f,2,(w,M)=>xt(w,M)-.004,.45);{const w=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],M=(z,k)=>{const[m]=y1(z,k),[y,S]=Be(oo(m,24,68),7.2);return Math.min(xt(z,k),xt(y,S)+.08)-.007};uo(a,w,1.5,M),yn(a,w,1.5,M,.55)}const h=bo("picasso-service-pavement");uo(r,h,1.2,(w,M)=>xt(w,M)+.12),yn(r,h,1.2,(w,M)=>xt(w,M)+.12,.48);const u=[h[0],h[14],h[13],h[12]];sn(l,u,.14,.125,.45,xt,!1,.8);{const w=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],M=[];for(let m=0;m+1<w.length;m++){const[y,S,P,A]=w[m],[E,_,G,T]=w[m+1],D=Math.max(2,Math.ceil((E-y)/1.4));for(let W=0;W<D;W++){const q=W/D,j=(W+1)/D,R=pt(y,E,q),C=pt(y,E,j),V=pt(S,_,q),Y=pt(S,_,j),N=pt(P,G,q),$=pt(P,G,j),B=xt(...Be(R,V))+pt(A,T,q),X=xt(...Be(C,Y))+pt(A,T,j),[U,lt]=Be(R,V),[it,Pt]=Be(C,Y),[Ct,Nt]=Be(R,N),[a0,kt]=Be(C,$);m===0&&W===0&&M.push([U,lt]),M.push([it,Pt]),Re(r,[[Ct,B,Nt],[U,B,lt],[it,X,Pt],[a0,X,kt]],.52)}}sn(l,M,.14,.09,.48,xt,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],k=[];for(let m=0;m+1<z.length;m++){const y=z[m],S=z[m+1],P=Math.hypot(S[0]-y[0],S[1]-y[1]);if(P<.05)continue;const A=H0(y,[S[0]-y[0],S[1]-y[1]]),E=Math.max(2,Math.ceil(P/1.4));for(let _=0;_<E;_++){const G=pt(0,P,_/E),T=pt(0,P,(_+1)/E),[D,W]=st(A,G,-.78),[q,j]=st(A,T,-.78),[R,C]=st(A,G,.3),[V,Y]=st(A,T,.3),N=xt(D,W)+.06,$=xt(q,j)+.06;_===0&&k.push([D,W]),k.push([q,j]),Re(r,[[R,N,C],[D,N,W],[q,$,j],[V,$,Y]],.52)}}sn(l,k,.14,.07,.48,xt,!1,.8)}{const w=eo.binStoreDetails.street.ramp,M=.13,z=M+w.width,k=4,m=(y,S,P)=>{const[A,E]=Be(y,S);return[A,xt(A,E)+P,E]};for(let y=0;y<k;y++){const S=pt(w.to,w.from,y/k),P=pt(w.to,w.from,(y+1)/k),A=pt(.01,w.rise,y/k),E=pt(.01,w.rise,(y+1)/k);Re(r,[m(S,z,A),m(S,M,A),m(P,M,E),m(P,z,E)],.14)}Re(r,[m(0,z,w.rise),m(0,M,w.rise),m(1.55,M,w.rise),m(1.55,z,w.rise)],.14)}const v=bo("picasso-beach-lane-concrete");uo(r,v,1.6,(w,M)=>xt(w,M)-.008),yn(r,v,1.6,(w,M)=>xt(w,M)-.008,.45),po(d,za,0,ka,-1.7,1.7,1,.85,(w,M)=>xt(w,M)+.004,(w,M)=>[w,-M]);{const w=ka-.55,M=Math.ceil(w/1),z=(k,m,y)=>{const[S,P]=zn(k,m);return[S,xt(S,P)+y,P]};for(let k=0;k<M;k++){const m=pt(0,w,k/M),y=pt(0,w,(k+1)/M);Re(r,[z(m,-1.65,.12),z(m,-2.95,.12),z(y,-2.95,.12),z(y,-1.65,.12)],.48)}sn(l,[zn(0,-1.65),zn(w,-1.65)],.14,.125,.45,xt,!1,1)}const b=(w,M,z,k)=>{const m=z*.5,y=k*.5,S=M-m,P=M+m,A=w-y,E=w+y,_=($,B)=>xt(...zn($,B)),[G,T,D,W]=[_(A,S),_(A,P),_(E,S),_(E,P)],q=($,B,X)=>{const[U,lt]=zn($,B),it=(B-S)/(P-S);return[U,pt(pt(G,T,it),pt(D,W,it),($-A)/(E-A))+X,lt]},j=.035,R=Math.max(4,Math.round(z/.5));Re(p,[q(A,P,.008),q(A,S,.008),q(E,S,.008),q(E,P,.008)],.045),Re(p,[q(A,P,.015),q(A,S,.015),q(A+j,S,.015),q(A+j,P,.015)],.04),Re(p,[q(E-j,P,.015),q(E-j,S,.015),q(E,S,.015),q(E,P,.015)],.04),Re(p,[q(A,S+j,.015),q(A,S,.015),q(E,S,.015),q(E,S+j,.015)],.04),Re(p,[q(A,P,.015),q(A,P-j,.015),q(E,P-j,.015),q(E,P,.015)],.04);const C=S+j,V=P-j,Y=A+j,N=E-j;for(let $=0;$<R;$++){const B=pt(C,V,$/R),X=pt(C,V,($+1)/R),U=$/R*z,lt=($+1)/R*z;Tr(x,q(Y,B,.016),q(Y,X,.016),q(N,X,.016),q(N,B,.016),[U,0],[lt,0],[lt,.5],[U,.5])}};b(16,0,3.3,.38);{const[w,M]=Qn.mouth.grate.centre,[z,k]=k0(za,w,M);b(z,-k,Qn.mouth.grate.length,Qn.mouth.grate.width)}po(g,za,34.95,ka,-5.5,6.5,.55,.85,(w,M)=>xt(w,M)-.02,(w,M,z,k)=>[z,k]),po(g,za,ka,40,-5.5,6.5,.85,.85,(w,M)=>xt(w,M)+.003,(w,M,z,k)=>[z,k]),yn(g,[zn(34.95,5.5),zn(34.95,-6.5),zn(40,-6.5),zn(40,5.5)],1.5,(w,M)=>xt(w,M)-.02,.45)}{const a=o(e),r=[br[0],...xr],d=[fe(123,0),fe(140.5,0)],l=bo("picasso-service-pavement"),p=[Da,ja,Tn,bo("picasso-formal-garden-courtyard"),l,bo("picasso-hotel-apron"),bo("picasso-beach-road-forecourt"),bo("picasso-beach-lane-concrete"),bo("picasso-west-lawn-strip"),bo("picasso-west-brick-path")],x=(M,z)=>{let k=Math.min(Math.max(0,Qo(M,z,r)-3.2),Math.max(0,Qo(M,z,xs)-1),Math.max(0,Qo(M,z,M1)-3),Math.max(0,Qo(M,z,d)-2.2));if(k>0){for(const D of p)if(k=Math.min(k,cf(M,z,D)),k===0)break}const m=Ln(-112,-118,M)*Ln(-32,-38,z),y=pt(.1,.12,m);let S=k<=4?.35:pt(.35,y,Ln(4,8,k)),P=xt(M,z);const[A,E]=y1(M,z),_=M>=-15&&M<=12&&z>=45&&z<=78,G=A>=20&&A<=78&&E>=-4&&E<=8;if((_||G)&&(S=Math.max(S,.45),G||E<=9.5)){const[D,W]=Be(oo(A,20,74),7.5);P=Math.min(P,xt(D,W))}let T=P-S;return z>=100&&M>=10?T=Math.min(T,-2.65):z>=102.5&&M>=-60&&(T=Math.min(T,-2.05)),T},g=fe(123,-6),i=fe(123,3),c=Math.max(-75,fe(123,0)[0]+18),f=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Mo.z0],[Mo.x1,Mo.z0],[Mo.x1,Mo.z1],[-84,Mo.z1],[-84,34],i];uo(a,f,2,x,[l]);const h=(M,z,k)=>{const m=I1(M,z,!1),y=(S,P,A,E,_,G,T,D,W)=>{const q=Math.max(_,T),j=Math.max(G,D),R=Math.min(_,T)-.04,C=Math.min(G,D)-.04,Y=_+G>=T+D?W:[-W[0],0,-W[2]];Hs(a,[S[0],R,S[1]],[P[0],C,P[1]],[P[0],j,P[1]],[S[0],q,S[1]],[A,R],[E,C],[E,j],[A,q],Y)};for(let S=0;S+1<m.length;S++){const P=m[S].p,A=m[S+1].p,E=m[S].s,_=m[S+1].s,G=A[0]-P[0],T=A[1]-P[1],D=Math.hypot(G,T);if(D<1e-5)continue;const W=[-T/D,0,G/D],q=x(P[0],P[1]),j=x(A[0],A[1]),R=k(P[0],P[1]),C=k(A[0],A[1]),V=q-R,Y=j-C;if(V*Y<-1e-6){const N=-V/(Y-V),$=[pt(P[0],A[0],N),pt(P[1],A[1],N)],B=pt(E,_,N),X=pt(q,j,N);y(P,$,E,B,q,X,R,X,W),y($,A,B,_,X,j,X,C,W)}else y(P,A,E,_,q,j,R,C,W)}};h([[-145,-35],[-118,-35],g],1,()=>0),h([i,[-84,34],[-84,Mo.z1],[c,Mo.z1]],1,()=>0);const u=-.27-.014,v=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=v.map(M=>fe(123,M)),w=M=>M<=-5?pt(0,u,oo(M+6,0,1)):M>=2?pt(u,0,oo(M-2,0,1)):u;for(let M=0;M+1<v.length;M++){const z=v[M],k=v[M+1],m=b[M],y=b[M+1],S=y[0]-m[0],P=y[1]-m[1],A=Math.hypot(S,P);if(A<1e-5)continue;const E=[-P/A,0,S/A],_=x(m[0],m[1]),G=x(y[0],y[1]),T=w(z),D=w(k),W=_-T,q=G-D,j=(R,C,V,Y,N,$,B,X)=>{const U=Math.max(N,B),lt=Math.max($,X),it=Math.min(N,B)-.04,Pt=Math.min($,X)-.04,Ct=N+$>=B+X?E:[-E[0],0,-E[2]];Hs(a,[R[0],it,R[1]],[C[0],Pt,C[1]],[C[0],lt,C[1]],[R[0],U,R[1]],[V,it],[Y,Pt],[Y,lt],[V,U],Ct)};if(W*q<-1e-6){const R=-W/(q-W),C=[pt(m[0],y[0],R),pt(m[1],y[1],R)],V=pt(z,k,R),Y=pt(_,G,R);j(m,C,z,V,_,Y,T,Y),j(C,y,V,k,Y,G,Y,D)}else j(m,y,z,k,_,G,T,D)}}{const a=o(t.sea),r=-120,d=220,l=106,p=330,x=-2.6,g=1.2,i=12,c=8;for(let f=0;f<i;f++){const h=pt(r,d,f/i),u=pt(r,d,(f+1)/i);for(let v=0;v<c;v++){const b=pt(l,p,v/c),w=pt(l,p,(v+1)/c),M=pt(x,g,v/c),z=pt(x,g,(v+1)/c);Tr(a,[h,M,b],[u,M,b],[u,z,w],[h,z,w],[h,b],[u,b],[u,w],[h,w])}}}}const Je=`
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
`;function df(t){if(typeof document>"u")return T0({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const r=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(r,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new _1(o);s.anisotropy=4,s.needsUpdate=!0;const a=T0({key:`x3-sign-${t}`,uniforms:{uSign:{value:s}},surface:Je+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${t}`,a}function ff(t){const o=new Map,e=P=>{let A=o.get(P);return A||(A=df(P),o.set(P,A)),A},n=T0({key:"x3-asphalt",surface:Je+`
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
}`}),s=T0({key:"x3-stripe",surface:Je+`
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
}`}),a=T0({key:"x3-blue-paint",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),r=T0({key:"x3-concrete",surface:Je+`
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
}`}),d=T0({key:"x3-lane-concrete",surface:Je+`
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
}`}),l=T0({key:"x3-azulejo",surface:Je+`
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
}`}),p=T0({key:"x3-gravel",surface:Je+`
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
}`}),x=T0({key:"x3-bin-dado",surface:Je+`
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
}`}),g=T0({key:"x3-plaster",surface:Je+`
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
}`}),i=T0({key:"x3-sandstone",surface:Je+`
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
}`}),c=T0({key:"x3-red-stripe",surface:Je+`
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
}`}),f=T0({key:"x3-blue-bollard",surface:Je+`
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
}`}),h=T0({key:"x3-car-paint",surface:Je+`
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
}`}),u=T0({key:"x3-car-glass",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),v=T0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=T0({key:"x3-yellow-bin",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),w=T0({key:"x3-green-igloo",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),M=T0({key:"x3-grey-bin",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=T0({key:"x3-maroon-metal",surface:Je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),k=T0({key:"x3-foliage",params:{side:mo},translucency:!0,surface:Je+`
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
}`}),m=T0({key:"x3-sea",surface:`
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
}`}),y=T0({key:"x3-breeze-block",surface:Je+`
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
}`}),S=T0({key:"x3-cast-grate",surface:Je+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:r,laneConcrete:d,azulejo:l,gravel:p,binDado:x,plaster:g,sandstone:i,redStripe:c,blueBollard:f,carPaint:h,carGlass:u,tyre:v,yellowBin:b,greenIgloo:w,greyBin:M,maroonMetal:z,leaf:k,sea:m,breezeBlock:y,castIronGrate:S,sign:e}}const bt=(t,o,e)=>new tt(t,o,e);function uf(t,o,e){let n=e[0],s=1/0;for(let a=0;a+1<e.length;a++){const[r,d]=e[a],[l,p]=e[a+1],x=l-r,g=p-d,i=x*x+g*g,c=i>1e-9?Math.max(0,Math.min(1,((t-r)*x+(o-d)*g)/i)):0,f=r+x*c,h=d+g*c,u=(t-f)*(t-f)+(o-h)*(o-h);u<s&&(s=u,n=[f,h])}return n}function Pc(t,o){const[e,n]=uf(t,o,xs);return xt(e,n)-.03}function De(t,o,e,n,s,a,r,d,l,p,x){const g=-s,i=n,c=(f,h,u)=>[o+n*f+g*u,h,e+s*f+i*u];t.quad(c(a,p,l),c(r,p,l),c(r,x,l),c(a,x,l)),t.quad(c(r,p,d),c(a,p,d),c(a,x,d),c(r,x,d)),t.quad(c(r,p,l),c(r,p,d),c(r,x,d),c(r,x,l)),t.quad(c(a,p,d),c(a,p,l),c(a,x,l),c(a,x,d)),t.quad(c(a,x,l),c(r,x,l),c(r,x,d),c(a,x,d)),t.quad(c(a,p,d),c(r,p,d),c(r,p,l),c(a,p,l))}function Fo(t,o,e){const[n,s,a,r]=o,[d,l,p,x]=e;t.quad(r,a,p,x),t.quad(s,n,d,l),t.quad(a,s,l,p),t.quad(n,r,x,d),t.quad(x,p,l,d),t.quad(n,s,a,r)}function Zr(t,o,e,n,s,a,r,d){const l=new tt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),p=o.clone().add(new tt(Math.cos(e)*n,a-r,Math.sin(e)*n)),x=o.clone().lerp(p,.48);x.y+=r*.28,t.seed=d,t.quad(ke(o),ke(x.clone().add(l)),ke(p),ke(x.sub(l)))}function Ne(t,o,e,n,s,a,r,d){const l=e.clone().normalize(),p=Math.abs(l.y)>.92?bt(1,0,0):bt(0,1,0),x=l.clone().cross(p).normalize(),g=x.clone().cross(l).normalize(),i=Math.cos(a),c=Math.sin(a),f=x.clone().multiplyScalar(i).addScaledVector(g,c).multiplyScalar(s*.5),h=g.clone().multiplyScalar(i).addScaledVector(x,-c),u=o.clone().addScaledVector(l,n),v=o.clone().addScaledVector(l,n*.48).addScaledVector(h,r);t.seed=d,t.quad(ke(o),ke(v.clone().add(f)),ke(u),ke(v.clone().sub(f)))}function Er(t,o,e,n,s,a,r,d,l,p,x){const g=n.clone().addScaledVector(s,a);Bt(t,n,g,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),f=n.clone().lerp(g,c),h=i*2.39996+e()*.55,u=r*I(e,.78,1.22),v=d*I(e,.8,1.2),b=u*I(e,.22,.65),w=u*I(e,.16,.44);Zr(o,f,h,u,v,b,w,I(e,p,x))}}function Nn(t,o,e,n,s,a,r,d=18,l){const p=l??xt(s,a),x=n()*Math.PI*2,g=I(n,.18,.52),i=11;let c=bt(s,p-.18,a);for(let u=1;u<=i;u++){const v=u/i,b=Math.sin(v*Math.PI*.78)*g,w=bt(s+Math.cos(x)*b,p-.18+(r+.18)*v,a+Math.sin(x)*b),M=pt(.29,.145,(u-1)/i)*(u===1?1.12:1),z=pt(.29,.145,v)*(1+.05*(u%2*2-1));Bt(t,c,w,M,z,7),c=w}const f=c.clone().add(bt(0,.34,0));Bt(t,c.clone().add(bt(0,-.18,0)),f,.21,.16,7);for(let u=0;u<6;u++){const v=u/6*Math.PI*2+n()*.3,b=c.clone().add(bt(Math.cos(v)*.14,-.08,Math.sin(v)*.14)),w=c.clone().add(bt(Math.cos(v)*.44,-.68-n()*.28,Math.sin(v)*.44));Bt(t,b,w,.036,.012,4)}const h=c.clone().add(bt(0,.18,0));for(let u=0;u<d;u++){const v=u<5?0:u<12?1:2,b=u*2.39996+n()*.28,w=Math.cos(b),M=Math.sin(b),z=-M,k=w,m=(v===0?1.85:v===1?2.55:2.35)*I(n,.88,1.14),y=v===0?1.35:v===1?.72:.12,S=v===0?-.15:v===1?-.85:-1.55,P=5;let A=h.clone();for(let E=1;E<=P;E++){const _=E/P,G=Math.sin(_*Math.PI*.85)*y+_*_*S,T=h.clone().add(bt(w*m*_,G,M*m*_));Bt(o,A,T,pt(.028,.008,(E-1)/P),pt(.028,.005,_),4);const D=E===1?1:2;for(let W=0;W<D;W++){const q=(W+.5)/D,j=(E-1+q)/P;if(j<.16)continue;const R=A.clone().lerp(T,q),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),V=(.36+.44*C)*I(n,.88,1.12),Y=.055+.03*C,N=I(n,.55,.88);for(const $ of[-1,1]){const B=bt(z*$*.76+w*.48,.24-.55*j,k*$*.76+M*.48).normalize(),X=R.clone().addScaledVector(B,V*.52);X.y+=.05;const U=R.clone().addScaledVector(B,V);U.y-=V*.36;const lt=bt(w*Y*.5,.02,M*Y*.5);e.seed=N,e.quad(ke(R),ke(X.clone().add(lt)),ke(U),ke(X.clone().sub(lt)))}}A=T}}}function da(t,o,e,n,s,a,r,d=0){const l=xt(s,a)+d,p=1.05*r,x=bt(s,l-.16-d,a),g=bt(s+I(n,-.06,.06),l+p,a+I(n,-.06,.06));Bt(t,x,g,.19*r,.15*r,7);const i=13;for(let c=0;c<i;c++){const f=c*2.39996+n()*.25,h=c<4?.88:c<9?.52:.16,u=(.72+n()*.28)*r,v=Math.cos(f),b=Math.sin(f),w=g.clone().add(bt(v*u*Math.cos(h),Math.sin(h)*u,b*u*Math.cos(h)));Bt(o,g,w,.022*r,.014*r,4);const M=(.62+n()*.16)*r;for(let z=-3;z<=3;z++){const k=f+z*.26,m=M*(1-Math.abs(z)*.07),y=(.24-Math.abs(z)*.04)*r,S=(.28+Math.abs(z)*.05)*r;Zr(e,w,k,m,.095*r,y,S,I(n,.42,.78))}}}function pf(t,o,e,n,s,a,r=.16){const d=xt(n,s),l=d+r,p=bt(n,l+.68,s);Bt(t,bt(n,d-.15,s),p,.19,.135,8);const x=bt(n,l+a,s);Bt(o,p.clone().add(bt(0,-.06,0)),x,.115,.062,6);for(let g=0;g<18;g++){const i=g*2.39996+I(e,-.18,.18),c=g/18,f=bt(n+Math.cos(i)*.05,l+.56+c*.55,s+Math.sin(i)*.05),h=.28+I(e,.14,.62),u=n+Math.cos(i)*h,v=s+Math.sin(i)*h,b=bt(u,f.y+I(e,.16,.34),v),w=l+a*I(e,.62,.98),M=bt(u+Math.cos(i)*.05,w,v+Math.sin(i)*.05);if(Bt(o,f,b,.088,.072,6),Bt(o,b,M,.074,.042,6),g%2===0){const z=b.clone().lerp(M,.38),k=z.x+Math.cos(i+.35)*.22,m=z.z+Math.sin(i+.35)*.22,y=bt(k,z.y+.16,m),S=bt(k,w-I(e,.12,.36),m);Bt(o,z,y,.058,.048,6),Bt(o,y,S,.05,.03,6)}}}function Ic(t,o,e,n,s,a,r=0){const d=xt(n,s),l=bt(n,d+r+.42*a,s);Bt(t,bt(n,d-.14,s),l,.085*a,.065*a,6);for(let p=0;p<20;p++){const x=p/20,g=p*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(x-.5)))*a,c=(.58*x-.06)*a,f=.07*a,h=l.clone().add(bt(0,(x-.5)*.14*a,0));Zr(o,h,g,i,.075*a,c,f,I(e,.32,.65))}}function qr(t,o,e,n,s,a=20,r=1,d=1){const l=s.length;if(l<2)return;const p=[];for(let i=0;i<l;i++){const c=s[Math.max(0,i-1)],f=s[Math.min(l-1,i+1)],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u)||1;p.push([u/v,-h/v])}const x=a+1,g=t.vertexCount;for(let i=0;i<l;i++){const[c,f]=s[i],[h,u]=p[i],v=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let b=0;b<=a;b++){const w=b/a*Math.PI*2,M=Math.cos(w),z=Math.sin(w),k=b/a*r;t.vertex([o+M*c,e+f,n+z*c],c<1e-5?[0,u>=0?1:-1,0]:[M*h,u,z*h],k,v)}}for(let i=0;i+1<l;i++)for(let c=0;c<a;c++){const f=g+i*x+c,h=g+i*x+c+1,u=g+(i+1)*x+c,v=g+(i+1)*x+c+1;t.tri(h,f,u),t.tri(h,u,v)}}function fa(t,o,e,n,s,a,r,d=10,l=6){const p=d+1,x=t.vertexCount;for(let g=0;g<=l;g++){const i=-Math.PI*.5+g/l*Math.PI,c=Math.cos(i),f=Math.sin(i);for(let h=0;h<=d;h++){const u=h/d*Math.PI*2,v=Math.cos(u),b=Math.sin(u),w=v*c,M=f,z=b*c;t.vertex([o+w*s,e+M*a,n+z*r],[w,M,z],h/d,g/l)}}for(let g=0;g<l;g++)for(let i=0;i<d;i++){const c=x+g*p+i,f=x+g*p+i+1,h=x+(g+1)*p+i,u=x+(g+1)*p+i+1;t.tri(f,c,h),t.tri(f,h,u)}}function mf(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const r=o?n.length:n.length-1;for(let d=0;d<r;d++){const l=n[d],p=n[(d+1)%n.length];a.push([l[0]*.75+p[0]*.25,l[1]*.75+p[1]*.25]),a.push([l[0]*.25+p[0]*.75,l[1]*.25+p[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function _a(t,o,e,n,s,a,r,d=0,l=.12,p=.38,x=2,g){const i=x>0?mf(n,r,x):[...n],c=i.length;if(c<(r?3:2))return;const h=s*.82*.5,u=a*.93,v=Math.min(.1,u*.2),b=Math.min(.075,h*.28),w=[];for(let m=0;m<c;m++){const y=i[r?(m-1+c)%c:Math.max(0,m-1)],S=i[m],P=i[r?(m+1)%c:Math.min(c-1,m+1)];let A=S[0]-y[0],E=S[1]-y[1];const _=Math.hypot(A,E);_>1e-6&&(A/=_,E/=_);let G=P[0]-S[0],T=P[1]-S[1];const D=Math.hypot(G,T);D>1e-6&&(G/=D,T/=D);let W=_>1e-6&&D>1e-6?A+G:D>1e-6?G:A,q=_>1e-6&&D>1e-6?E+T:D>1e-6?T:E;const j=Math.hypot(W,q)||1;W/=j,q/=j;const R=-q,C=W;let V=1;if(_>1e-6&&D>1e-6){const Y=R*-E+C*A;V=Y>.4?Math.min(1.35,1/Y):1.35}w.push({rx:R,rz:C,scale:V})}const M=i.map(([m,y])=>xt(m,y)),z=(m,y,S)=>[i[m][0]+w[m].rx*y*w[m].scale,S,i[m][1]+w[m].rz*y*w[m].scale],k=r?c:c-1;for(let m=0;m<k;m++){const y=(m+1)%c,S=M[m]-.14,P=M[y]-.14,A=M[m]+d+u,E=M[y]+d+u,_=A-v,G=E-v;t.quad(z(m,h,S),z(y,h,P),z(y,h*.96,G),z(m,h*.96,_)),t.quad(z(m,h*.96,_),z(y,h*.96,G),z(y,h-b,E),z(m,h-b,A)),t.quad(z(y,-h,P),z(m,-h,S),z(m,-h*.96,_),z(y,-h*.96,G)),t.quad(z(y,-h*.96,G),z(m,-h*.96,_),z(m,-(h-b),A),z(y,-(h-b),E)),t.quad(z(m,-(h-b),A),z(m,h-b,A),z(y,h-b,E),z(y,-(h-b),E)),t.quad(z(m,h,S),z(m,-h,S),z(y,-h,P),z(y,h,P))}if(!r)for(const m of[0,c-1]){const y=m===0?h:-h,S=M[m]-.14,P=M[m]+d+u,A=P-v,E=Math.sign(y)*(h-b);t.quad(z(m,-y,S),z(m,y,S),z(m,y*.96,A),z(m,-y*.96,A)),t.quad(z(m,-y*.96,A),z(m,y*.96,A),z(m,E,P),z(m,-E,P))}for(let m=0;m<k;m++){const y=i[m],S=i[(m+1)%c],P=S[0]-y[0],A=S[1]-y[1],E=Math.hypot(P,A);if(E<.04)continue;const _=P/E,G=A/E,T=-G,D=_,W=(g==null?void 0:g.columns[m])??Math.max(1,Math.round(E/.19)),q=(g==null?void 0:g.leafScale)??1;for(let j=0;j<W;j++){const R=(j+.5+I(e,-.22,.22))/W,C=y[0]+P*R,V=y[1]+A*R,Y=xt(C,V)+d,N=a>.9?4:3;for(const $ of[-1,1])for(let B=0;B<N;B++){const X=(B+.5+I(e,-.2,.2))/N,U=Y+a*(.08+.84*X),lt=$*h*(B===N-1?.88:.98),it=bt(C+T*lt,U,V+D*lt),Pt=bt(T*$*I(e,.45,.95)+_*I(e,-.75,.75),I(e,-.22,.62),D*$*I(e,.45,.95)+G*I(e,-.75,.75));Ne(o,it,Pt,I(e,.12,.19)*q,I(e,.08,.13)*q,I(e,-1.1,1.1),.02,I(e,l,p))}for(const $ of[-.6,0,.6]){const B=$*h+I(e,-.04,.04),X=bt(C+T*B,Y+a*I(e,.88,.97),V+D*B),U=bt(T*I(e,-.65,.65)+_*I(e,-.75,.75),I(e,.28,.8),D*I(e,-.65,.65)+G*I(e,-.75,.75));Ne(o,X,U,I(e,.13,.2)*q,I(e,.09,.14)*q,I(e,-1.2,1.2),.022,I(e,l,p))}}}}function vf(t,o,e){const n=el(),[s,a]=n.s,[r,d]=n.o,l=(r+d)/2,p=(r-d)/2,x=a-p,g=(r-d)*.8,i=n.height-.04;_a(t,o,e,[fe(s+n.wall,l),fe((s+a)/2,l),fe(a-n.wall,l)],g,1.24,!1,i,.16,.44,0,{columns:[17,16],leafScale:.7}),_a(t,o,e,[fe(x,l),fe(x,-3.1),fe(x,-4.85)],g,.94,!1,i,.1,.34,0,{columns:[9,9],leafScale:.7})}function ua(t,o,e,n,s,a,r=0){const d=xt(n,s)+r,l=bt(n,d-.14,s),p=16;for(let x=0;x<p;x++){const g=x<6?0:x<12?1:2,i=x*2.39996+I(e,-.22,.22),c=(g===0?.22:g===1?.52:.76)*a*I(e,.82,1.18),f=(g===0?1.42:g===1?1.12:.78)*a*I(e,.86,1.14),h=Math.cos(i),u=Math.sin(i),v=bt(n+h*c,d+f,s+u*c);Bt(t,l,v,.026*a,.015*a,5);const b=(g===0?.78:g===1?.88:.74)*a*I(e,.88,1.14),w=(.28+.08*(1-g*.2))*a*I(e,.88,1.14),M=bt(h*.82,g===0?.72:g===1?.42:.16,u*.82).normalize(),z=v.clone().addScaledVector(M,b*.54),k=bt(h*.94,g===0?.24:g===1?-.14:-.36,u*.94).normalize(),m=I(e,.44,.82);Ne(o,v,M,b*.62,w,I(e,-.35,.35),.045*a,m),Ne(o,z,k,b*.58,w*.86,I(e,-.45,.45),.035*a,m+.04)}}function Z1(t,o,e,n,s,a,r,d,l=0,p=.14,x=.38,g=xt){const i=d?s.length:s.length-1,c=a*.76,f=r*.9;for(let h=0;h<i;h++){const u=s[h],v=s[(h+1)%s.length],b=v[0]-u[0],w=v[1]-u[1],M=Math.hypot(b,w);if(M<.05)continue;const z=b/M,m=-(w/M),y=z,S=Math.max(1,Math.ceil(M/1.2));for(let E=0;E<S;E++){const _=E/S,G=(E+1)/S,T=u[0]+b*_,D=u[1]+w*_,W=u[0]+b*G,q=u[1]+w*G,j=g(T,D),R=g(W,q),C=c*.5,V=[[T-m*C,j-.12,D-y*C],[W-m*C,R-.12,q-y*C],[W+m*C,R-.12,q+y*C],[T+m*C,j-.12,D+y*C]],Y=[[T-m*C*.94,j+l+f,D-y*C*.94],[W-m*C*.94,R+l+f,q-y*C*.94],[W+m*C*.94,R+l+f,q+y*C*.94],[T+m*C*.94,j+l+f,D+y*C*.94]];Fo(t,V,Y)}const A=Math.max(1,Math.round(M/.42));for(let E=0;E<A;E++){const _=(E+.5)/A,G=u[0]+b*_+(n()-.5)*.06,T=u[1]+w*_+(n()-.5)*.06,D=g(G,T),W=D+l,q=bt(G,D-.12,T),j=bt(G,W+r*I(n,.78,.88),T);Bt(o,q,j,.018,.008,4),Er(o,e,n,j.clone(),bt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,x);for(const R of[-1,1]){const C=W+r*I(n,.36,.72),V=bt(G,C,T),Y=bt(m*R,I(n,.08,.45),y*R).normalize();Er(o,e,n,V,Y,a*.44,.21,.11,4,p,x)}}}}function M2(t,o,e,n,s,a,r,d,l=36,p=0,x=.14,g=.4){const c=r*.84*.5,f=d*.94,h=Math.min(.11,f*.18),u=Math.min(.085,c*.24),v=[],b=[],w=[];for(let _=0;_<l;_++){const G=_/l*Math.PI*2,T=Math.cos(G),D=Math.sin(G);v.push(T),b.push(D),w.push(xt(n+T*a,s+D*a))}const M=(_,G,T)=>[n+v[_]*G,T,s+b[_]*G],z=a+c,k=a+c*.98,m=a+c-u,y=Math.max(.2,a-c),S=Math.max(.2,a-c*.98),P=Math.max(.2,a-c+u);for(let _=0;_<l;_++){const G=(_+1)%l,T=w[_]-.12,D=w[G]-.12,W=w[_]+p+f,q=w[G]+p+f,j=W-h,R=q-h;t.quad(M(G,z,D),M(_,z,T),M(_,k,j),M(G,k,R)),t.quad(M(G,k,R),M(_,k,j),M(_,m,W),M(G,m,q)),t.quad(M(_,y,T),M(G,y,D),M(G,S,R),M(_,S,j)),t.quad(M(_,S,j),M(G,S,R),M(G,P,q),M(_,P,W)),t.quad(M(_,P,W),M(G,P,q),M(G,m,q),M(_,m,W)),t.quad(M(G,y,D),M(_,y,T),M(_,z,T),M(G,z,D))}const A=2*Math.PI*a,E=Math.max(l*2,Math.round(A/.21));for(let _=0;_<E;_++){const G=(_+I(e,-.25,.25))/E*Math.PI*2,T=Math.cos(G),D=Math.sin(G),W=-D,q=T,j=xt(n+T*a,s+D*a)+p;for(let R=0;R<3;R++){const C=(R+.5+I(e,-.18,.18))/3,V=j+d*(.14+.78*C),Y=a+c*(R===2?.88:.96),N=bt(n+T*Y,V,s+D*Y);for(let $=0;$<2;$++){const B=I(e,-.85,.85),X=bt(T*I(e,.45,.95)+W*B,I(e,-.25,.65),D*I(e,.45,.95)+q*B);Ne(o,N,X,I(e,.16,.24),I(e,.11,.16),I(e,-1.1,1.1),I(e,.015,.035),I(e,x,g))}}for(let R=0;R<2;R++){const C=j+d*(.34+.42*R+I(e,-.06,.06)),V=Math.max(.2,a-c*.94),Y=bt(n+T*V,C,s+D*V),N=I(e,-.75,.75),$=bt(-T*I(e,.45,.9)+W*N,I(e,-.15,.55),-D*I(e,.45,.9)+q*N);Ne(o,Y,$,I(e,.16,.23),I(e,.11,.16),I(e,-1,1),.025,I(e,x,g))}for(const R of[-c*.62,0,c*.62]){const C=a+R+I(e,-.05,.05),V=bt(n+T*C,j+d*I(e,.88,.96),s+D*C),Y=bt(T*I(e,-.65,.65)+W*I(e,-.75,.75),I(e,.28,.78),D*I(e,-.65,.65)+q*I(e,-.75,.75));Ne(o,V,Y,I(e,.17,.25),I(e,.12,.17),I(e,-1.2,1.2),.025,I(e,x,g))}}}function Vn(t,o,e,n,s,a,r,d,l,p=.24,x=5,g){const i=g??xt(n,s),c=a*I(e,.34,.42),f=bt(n,i-.18,s),h=bt(n+I(e,-.14,.14),i+c*.55,s+I(e,-.14,.14)),u=bt(n+I(e,-.22,.22),i+c,s+I(e,-.22,.22));Bt(t,f,h,p*1.15,p*.92,8),Bt(t,h,u,p*.92,p*.74,8);for(let v=0;v<x;v++){const b=v/x*Math.PI*2+I(e,-.35,.35),w=r*I(e,.35,.56),M=(a-c)*I(e,.44,.65),z=u.clone().add(bt(Math.cos(b)*w,M,Math.sin(b)*w));Bt(t,u,z,p*.52,p*.32,7);for(let k=0;k<3;k++){const m=b+(k-1)*.65+I(e,-.22,.22),y=r*I(e,.32,.55),S=(a-c)*I(e,.18,.46),P=z.clone().add(bt(Math.cos(m)*y,S,Math.sin(m)*y));Bt(t,z,P,p*.28,p*.11,5);for(let A=0;A<4;A++){const E=m+(A-1.5)*.85+e()*.3,_=bt(Math.cos(E),I(e,-.15,.58),Math.sin(E)).normalize(),G=z.clone().lerp(P,.55+.45*(A/3));Er(t,o,e,G,_,I(e,.65,1.15),I(e,.42,.68),I(e,.24,.38),7,d,l)}}}}function gf(t,o,e,n,s,a,r,d=.34){const l=xt(n,s),p=a*I(e,.33,.39),x=bt(n,l-.22,s),g=bt(n+I(e,-.12,.12),l+p*.54,s+I(e,-.12,.12)),i=bt(n+I(e,-.18,.18),l+p,s+I(e,-.18,.18));Bt(t,x,g,d*1.18,d*.94,8),Bt(t,g,i,d*.94,d*.78,8);const c=(u,v,b)=>{for(let w=0;w<b;w++){const M=w*2.39996+e()*.65,z=I(e,-.45,.72),k=v*I(e,.08,.68),m=Math.cos(z),y=bt(Math.cos(M)*m,Math.sin(z),Math.sin(M)*m),S=u.clone().addScaledVector(y,k),P=y.clone().add(bt(I(e,-.35,.35),I(e,-.25,.42),I(e,-.35,.35))),A=I(e,.45,.75),E=A*I(e,.68,.86);Ne(o,S,P,A,E,I(e,-1.25,1.25),A*I(e,.08,.18),I(e,1.55,1.98))}},f=7;for(let u=0;u<f;u++){const v=u/f*Math.PI*2+I(e,-.24,.24),b=u%3===0,w=r*I(e,b?.3:.42,b?.5:.64),M=(a-p)*I(e,b?.48:.28,b?.68:.52),z=i.clone().add(bt(Math.cos(v)*w,M,Math.sin(v)*w));Bt(t,i,z,d*.54,d*.32,7);for(let k=0;k<4;k++){const m=v+(k-1.5)*.54+I(e,-.18,.18),y=r*I(e,.32,.56),S=(a-p)*I(e,b?.16:.04,b?.44:.34),P=z.clone().add(bt(Math.cos(m)*y,S,Math.sin(m)*y));P.y=Math.max(l+4.35,P.y),Bt(t,z,P,d*.28,d*.11,5);const A=z.clone().lerp(P,.58);c(A,.95,10);for(let E=0;E<3;E++){const _=m+(E-1)*.72+I(e,-.22,.22),G=I(e,.85,1.45),T=I(e,-.18,.78),D=z.clone().lerp(P,.7+.3*(E/2)),W=D.clone().add(bt(Math.cos(_)*G,T,Math.sin(_)*G));W.y=Math.max(l+4.15,W.y),Bt(t,D,W,.036,.012,4),c(W,1.05,14)}}}const h=l+a*.76;for(let u=0;u<18;u++){const v=u*2.39996+e()*.4,b=r*I(e,.14,.72),w=h+(1-b/(r*.85)*.55)*a*.19+I(e,-.4,.45);c(bt(n+Math.cos(v)*b,w,s+Math.sin(v)*b),1.15,10)}}function ko(t,o,e,n,s=3,a=0,r=0){if(o.length<2)return;const d=[],l=[],p=o.length;for(let m=0;m+1<p;m++){const y=o[Math.max(0,m-1)],S=o[m],P=o[m+1],A=o[Math.min(p-1,m+2)],E=e[Math.max(0,m-1)],_=e[m],G=e[m+1],T=e[Math.min(p-1,m+2)],D=m===p-2?s+1:s;for(let W=0;W<D;W++){const q=W/s,j=q*q,R=j*q,C=(V,Y,N,$)=>.5*(2*Y+(-V+N)*q+(2*V-5*Y+4*N-$)*j+(-V+3*Y-3*N+$)*R);d.push(bt(C(y.x,S.x,P.x,A.x),C(y.y,S.y,P.y,A.y),C(y.z,S.z,P.z,A.z))),l.push(Math.max(.004,C(E,_,G,T)))}}const x=d.length,g=n+1,i=[];for(let m=0;m<x;m++){const y=d[Math.max(0,m-1)],S=d[Math.min(x-1,m+1)];i.push(S.clone().sub(y).normalize())}const c=[],f=[],h=i[0],u=Math.abs(h.y)>.92?bt(1,0,0):bt(0,1,0);let v=h.clone().cross(u).normalize();for(let m=0;m<x;m++){const y=i[m],S=v.clone().addScaledVector(y,-v.dot(y));v=S.lengthSq()>1e-8?S.normalize():y.clone().cross(Math.abs(y.y)>.9?bt(1,0,0):bt(0,1,0)).normalize();const P=y.clone().cross(v).normalize();c.push(v.clone()),f.push(P)}const b=[],w=[],M=[0];for(let m=1;m<x;m++)M.push(M[m-1]+d[m].distanceTo(d[m-1]));for(let m=0;m<x;m++){const y=m/Math.max(1,x-1),S=m===0?l[1]-l[0]:m===x-1?l[x-1]-l[x-2]:(l[m+1]-l[m-1])*.5,P=m===0?Math.max(1e-4,M[1]-M[0]):m===x-1?Math.max(1e-4,M[x-1]-M[x-2]):Math.max(1e-4,(M[m+1]-M[m-1])*.5),A=S/P,E=[],_=[];for(let G=0;G<=n;G++){const T=G/n*Math.PI*2,D=Math.cos(T),W=Math.sin(T),q=c[m].clone().multiplyScalar(D).addScaledVector(f[m],W),j=a>0?1+a*(.62*Math.sin(T*5+r+y*4.2)+.38*Math.cos(T*3-r*1.3+y*6.5)):1,R=l[m]*j,C=d[m].clone().addScaledVector(q,R),V=q.clone().addScaledVector(i[m],-A).normalize();E.push(ke(C)),_.push(ke(V))}b.push(E),w.push(_)}const z=t.vertexCount;for(let m=0;m<x;m++){const y=M[m];for(let S=0;S<=n;S++)t.vertex(b[m][S],w[m][S],S/n*(2*Math.PI*l[m]),y)}for(let m=0;m+1<x;m++)for(let y=0;y<n;y++){const S=z+m*g+y,P=z+m*g+y+1,A=z+(m+1)*g+y,E=z+(m+1)*g+y+1;t.tri(S,P,E),t.tri(S,E,A)}const k=(m,y)=>{const S=y?i[m]:i[m].clone().negate(),P=ke(S),A=d[m].clone().addScaledVector(S,y?l[m]*.25:0),E=t.vertex(ke(A),P,0,0),_=t.vertexCount;for(let G=0;G<n;G++)t.vertex(b[m][G],P,0,0);for(let G=0;G<n;G++){const T=(G+1)%n;y?t.tri(E,_+G,_+T):t.tri(E,_+T,_+G)}};k(0,!1),k(x-1,!0)}function Ha(t,o,e,n,s,a,r){const d=n.clone().normalize(),l=e.clone(),p=e.clone().addScaledVector(d,.1),x=e.clone().addScaledVector(d,.23),g=e.clone().addScaledVector(d,.34),i=e.clone().addScaledVector(d,.41);ko(t,[l,p,x,g,i],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+I(o,-.28,.28),h=x.clone().add(bt(Math.cos(f)*a*.32,-.03,Math.sin(f)*a*.32)),u=h.clone().add(bt(Math.cos(f)*a*.56,I(o,.02,.09),Math.sin(f)*a*.56)),v=u.clone().add(bt(Math.cos(f)*a*.22,.05,Math.sin(f)*a*.22));ko(t,[h,u,v],[a*.46,a*.4,a*.14],10,2,.08,c)}for(let c=0;c<r;c++){const f=c/r*Math.PI*2+I(o,-.32,.32),h=a*I(o,.22,.68),u=g.clone().add(bt(Math.cos(f)*h,I(o,-.05,.04),Math.sin(f)*h)),v=I(o,.22,.42),b=I(o,.06,.18),w=u.clone().add(bt(Math.cos(f)*b*.68,v*.52,Math.sin(f)*b*.68)),M=w.clone().add(bt(Math.cos(f+I(o,-.3,.3))*b*.36,v*.48,Math.sin(f+I(o,-.3,.3))*b*.36)),z=I(o,.02,.03);if(ko(t,[u,w,M],[z,z*.58,.007],8,2),c%2===0){const k=f+(c%4===0?.65:-.65),m=I(o,.14,.24),y=w.clone().add(bt(Math.cos(k)*m*.55,m*.84,Math.sin(k)*m*.55));ko(t,[w,w.clone().lerp(y,.55),y],[z*.55,z*.35,.006],6,1)}}}function wf(t,o,e,n){const s=xt(e,n),a=(f,h,u)=>bt(e+f,s+h,n+u),r=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];ko(t,r,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const h=f/5*Math.PI*2+I(o,-.22,.22),u=a(Math.cos(h)*.26,-.18,Math.sin(h)*.26),v=a(Math.cos(h)*.18,.12,Math.sin(h)*.18),b=a(Math.cos(h)*.09,.48,Math.sin(h)*.09);ko(t,[u,v,b],[.105,.078,.032],10,2)}const l=r[r.length-1];ko(t,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[l.clone().add(bt(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];ko(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),Ha(t,o,p[4],bt(.06,1,-.05),.124,.182,8);const x=[p[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];ko(t,x,[.106,.092,.1],12,2,.06,2.1),Ha(t,o,x[2],bt(.26,.95,.14),.1,.154,7);const g=[l.clone().add(bt(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];ko(t,g,[.152,.132,.118,.11,.12],12,3,.05,1.7),Ha(t,o,g[4],bt(-.08,1,.06),.12,.176,8);const i=[l.clone().add(bt(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];ko(t,i,[.122,.102,.092,.1],12,3,.06,2.8),Ha(t,o,i[3],bt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(bt(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];ko(t,c,[.132,.112,.1,.108],12,3,.05,3.6),Ha(t,o,c[3],bt(-.04,.98,-.18),.108,.156,7)}function xf(t,o,e,n,s,a,r){const d=xt(s,a),l=[bt(s,d-.2,a),bt(s,d+r*.35,a),bt(s,d+r*.72,a),bt(s,d+r,a)];ko(t,l,[.3,.22,.12,.028],12,3);const p=19;for(let g=0;g<p;g++){const i=g/(p-1),c=d+pt(2.4,r-.18,i),f=pt(3.45,.38,Math.pow(i,.9)),h=g<7?8:g<14?7:6,u=g*.68;for(let v=0;v<6;v++){const b=u+v/6*Math.PI*2+I(n,-.18,.18),w=bt(s+Math.cos(b)*.14,c-.04,a+Math.sin(b)*.14),M=bt(Math.cos(b)*.85,.52,Math.sin(b)*.85);Ne(e,w,M,pt(.64,.28,i),pt(.24,.13,i),I(n,-.45,.45),.035,I(n,.08,.24))}for(let v=0;v<h;v++){const b=u+v/h*Math.PI*2+I(n,-.07,.07),w=Math.cos(b),M=Math.sin(b),z=-M,k=w,m=bt(s,c,a),y=bt(s+w*f*.56,c-f*.06,a+M*f*.56),S=bt(s+w*f,c+f*.19,a+M*f);Bt(t,m,y,pt(.052,.02,i),pt(.032,.012,i),5),Bt(o,m.clone().lerp(y,.18),y.clone().add(bt(0,.03,0)),pt(.14,.06,i),pt(.11,.045,i),6),Bt(o,y.clone().add(bt(0,.03,0)),S.clone().add(bt(0,.04,0)),pt(.11,.045,i),pt(.042,.018,i),6);const P=Math.max(5,Math.round(f*4.2));for(let A=1;A<=P;A++){const E=A/P,_=E<.56?m.clone().lerp(y,E/.56):y.clone().lerp(S,(E-.56)/.44),G=pt(1,.58,E*.72)*pt(1,.48,i);for(const T of[-1,1]){const D=bt(w*.64+z*T*.74,I(n,.24,.58),M*.64+k*T*.74);Ne(e,_,D,I(n,.34,.48)*G,I(n,.14,.2)*G,I(n,-.55,.55),.03,I(n,.08,.3));const W=bt(w*.42+z*T*.46,I(n,.72,1.08),M*.42+k*T*.46);Ne(e,_.clone().add(bt(0,.03,0)),W,I(n,.24,.36)*G,I(n,.11,.16)*G,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let A=0;A<4;A++){const E=bt(w*.78+z*(A-1.5)*.36,I(n,.55,.98),M*.78+k*(A-1.5)*.36);Ne(e,S,E,pt(.38,.2,i),pt(.15,.09,i),I(n,-.45,.45),.025,I(n,.1,.32))}}}const x=bt(s,d+r-.22,a);Bt(o,x,x.clone().add(bt(0,.65,0)),.075,.014,6);for(let g=0;g<10;g++){const i=g*2.39996+n()*.22,c=x.clone().add(bt(Math.cos(i)*.05,g*.06,Math.sin(i)*.05)),f=bt(Math.cos(i)*.32,1,Math.sin(i)*.32);Ne(e,c,f,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function bf(t,o,e,n,s,a,r,d,l){const p=xt(n,s),x=I(e,-.07,.07),g=I(e,-.07,.07),i=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],h=[.94,.98,.94,.82,.64,.38,.18],u=[];for(let m=0;m<f.length;m++){const y=f[m],S=m===0?p-.22:p+a*y,P=n+x*y,A=s+g*y,E=r*h[m],_=[];for(let G=0;G<c;G++){const T=G/c*Math.PI*2+i*.25,D=1+.08*Math.sin(T*2+i+y*3.1)+.05*Math.cos(T*3-i*1.4+y*4.5),W=E*D;_.push([P+Math.cos(T)*W,S,A+Math.sin(T)*W])}u.push(_)}for(let m=0;m+1<u.length;m++){const y=u[m],S=u[m+1];for(let P=0;P<c;P++){const A=(P+1)%c;t.quad(y[A],y[P],S[P],S[A])}}const v=[n+x*.97,p+a*.97,s+g*.97],b=u[u.length-1],w=[0,1,0],M=t.vertex(v,w,0,0);for(let m=0;m<c;m++){const y=(m+1)%c,S=t.vertex(b[y],w,0,0),P=t.vertex(b[m],w,0,0);t.tri(M,S,P)}const z=12;for(let m=0;m<z;m++){const y=.06+m/(z-1)*.88,S=p+a*y,P=n+x*y,A=s+g*y,E=y<.36?pt(.95,.98,y/.36):pt(.98,.22,Math.pow((y-.36)/.64,1.25)),_=r*E,G=8;for(let T=0;T<G;T++){const D=i+m*.48+T/G*Math.PI*2+I(e,-.18,.18),W=Math.cos(D),q=Math.sin(D),R=W*d+q*l>-.15?4:1,C=bt(P+W*_*.9,S,A+q*_*.9),V=-q,Y=W;for(let N=0;N<R;N++){const $=C.clone().add(bt(V*I(e,-.16,.16)+W*I(e,-.04,.05),I(e,-.2,.22),Y*I(e,-.16,.16)+q*I(e,-.04,.05))),B=bt(W*I(e,.36,.72)+V*I(e,-.34,.34),I(e,.65,1.08),q*I(e,.36,.72)+Y*I(e,-.34,.34)),X=pt(.37,.23,y)*I(e,.84,1.18),U=X*I(e,.44,.58);Ne(o,$,B,X,U,I(e,-.75,.75),X*.09,I(e,.1,.46))}}}const k=bt(n+x*.94,p+a*.92,s+g*.94);for(let m=0;m<12;m++){const y=m*2.39996+e()*.35,S=r*I(e,.06,.24),P=k.clone().add(bt(Math.cos(y)*S,I(e,-.14,.16),Math.sin(y)*S)),A=bt(Math.cos(y)*I(e,.28,.55),I(e,.75,1.05),Math.sin(y)*I(e,.28,.55)),E=I(e,.23,.33);Ne(o,P,A,E,E*I(e,.46,.6),I(e,-.8,.8),E*.09,I(e,.12,.44))}}function k2(t,o,e,n,s,a=0){const r=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),p=xt(e,n)+a;Bt(r,bt(e,p-.18-a,n),bt(e,p+.04,n),.075,.075,8),De(r,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const h of[-.1,.1])Bt(d,bt(e+f,p+.03,n+h),bt(e+f,p+.055,n+h),.012,.012,6);const x=p+s-.56;Bt(r,bt(e,p+.035,n),bt(e,p+.52,n),.095,.068,10),Bt(r,bt(e,p+.52,n),bt(e,x,n),.056,.038,10),Bt(r,bt(e,p+.49,n),bt(e,p+.55,n),.088,.078,10);const g=x+.09,i=g+.28,c=i+.19;Bt(r,bt(e,x,n),bt(e,g,n),.065,.14,6),Bt(l,bt(e,g,n),bt(e,i,n),.135,.195,6);for(let f=0;f<6;f++){const h=f/6*Math.PI*2;Bt(r,bt(e+Math.cos(h)*.142,g,n+Math.sin(h)*.142),bt(e+Math.cos(h)*.202,i,n+Math.sin(h)*.202),.011,.011,4)}Bt(r,bt(e,i,n),bt(e,c,n),.25,.025,6),Bt(r,bt(e,c,n),bt(e,c+.08,n),.024,.008,6)}function z2(t,o,e,n,s=.87){const a=o(t.redStripe),r=o(t.base.ironBlack),d=xt(e,n);qr(r,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;qr(a,e,d,n,[[l,.01],[l,s*.34],[l,s*.69],[l,s-.042],[l*.94,s-.022],[l*.72,s-.007],[l*.36,s],[0,s+.004]],20,1,s)}function S2(t,o,e,n,s=0){const a=o(t.base.painted),r=o(t.base.lifeRing),d=o(t.redStripe),l=o(t.base.ironBlack),p=o(t.base.steel),x=n[0]-e[0],g=n[1]-e[1],i=Math.hypot(x,g)||1,c=x/i,f=g/i,h=xt(e[0],e[1]),u=xt(n[0],n[1]);De(l,e[0],e[1],c,f,-.21,.21,-.19,.19,h-.12,h+.08),De(a,e[0],e[1],c,f,-.19,.19,-.17,.17,h+.08,h+1.04),De(r,e[0],e[1],c,f,-.2,.2,-.18,.18,h+1.04,h+1.12),Bt(p,bt(e[0]-f*.17,h+.95,e[1]+c*.17),bt(e[0]-f*.25,h+.95,e[1]+c*.25),.075,.068,12);const v=-f,b=c,w=.21,M=bt(e[0]+v*w+c*.05,h+.95,e[1]+b*w+f*.05),z=bt(n[0]+v*w-c*.02,u+.95,n[1]+b*w-f*.02),k=M.distanceTo(z),m=e[0]+v*w,y=h+.95,S=e[1]+b*w,P=s*Math.PI/180,A=Math.cos(P),E=Math.sin(P),_=s>0?0:(u-h)/Math.max(.1,k),G=(U,lt,it)=>[m+c*(U*A-lt*E)+v*it,y+U*E+lt*A+U*_,S+f*(U*A-lt*E)+b*it],T=2,D=2+k+.04,W=G(-.04,-.045,-.024),q=G(k,-.045,-.024),j=G(k,-.045,.024),R=G(-.04,-.045,.024),C=G(-.04,.045,-.024),V=G(k,.045,-.024),Y=G(k,.045,.024),N=G(-.04,.045,.024);d.quadUV(R,j,Y,N,[T,0],[D,0],[D,.09],[T,.09]),d.quadUV(q,W,C,V,[D,0],[T,0],[T,.09],[D,.09]),d.quadUV(N,Y,V,C,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(W,q,j,R,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(j,q,V,Y,[D,0],[D+.05,0],[D+.05,.09],[D,.09]),d.quadUV(W,R,N,C,[T,0],[T+.05,0],[T+.05,.09],[T,.09]);const $=n[0]+v*w,B=n[1]+b*w,X=xt($,B);De(p,$,B,c,f,-.11,.11,-.11,.11,X-.1,X+.025),De(r,$,B,c,f,-.04,.04,-.04,.04,X+.025,X+.91),Bt(r,bt($,X+.9,B),bt($+v*.075,X+1.03,B+b*.075),.018,.014,6),Bt(r,bt($,X+.9,B),bt($-v*.075,X+1.03,B-b*.075),.018,.014,6),De(l,$,B,c,f,-.09,-.04,-.04,.04,X+.52,X+.64)}function yf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),a=o(t.tyre),r=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),p=o(t.base.lifeRing),x=e.length,g=e.width,i=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),h=-f,u=c,v=x*.31,b=xt(e.x-c*v,e.z-f*v),w=xt(e.x+c*v,e.z+f*v),M=Xt=>pt(b,w,Xt/(2*v)+.5),z=(Xt,_t,P0)=>[e.x+c*Xt+h*P0,M(Xt)+_t,e.z+f*Xt+u*P0],k=(Xt,_t,P0,c0,Zt)=>[z(Xt,Zt,P0),z(_t,Zt,P0),z(_t,Zt,c0),z(Xt,Zt,c0)],m=(Xt,_t,P0=!0)=>{const c0=_t.length,Zt=_t[0].length,v0=Array.from({length:c0},()=>Array.from({length:Zt},()=>[0,0,0])),t0=(ct,dt,zt)=>{const at=_t[ct+1][dt],yt=_t[ct][dt],Vt=_t[ct+1][zt],Ft=yt[0]-at[0],$t=yt[1]-at[1],Tt=yt[2]-at[2],Qt=Vt[0]-at[0],Kt=Vt[1]-at[1],y0=Vt[2]-at[2],o0=$t*y0-Tt*Kt,Ht=Tt*Qt-Ft*y0,u0=Ft*Kt-$t*Qt;for(const[q0,z0]of[[ct+1,dt],[ct,dt],[ct,zt],[ct+1,zt]])v0[q0][z0][0]+=o0,v0[q0][z0][1]+=Ht,v0[q0][z0][2]+=u0};for(let ct=0;ct+1<c0;ct++)for(let dt=0;dt+1<Zt;dt++)t0(ct,dt,dt+1);const O=Xt.vertexCount;for(let ct=0;ct<c0;ct++)for(let dt=0;dt<Zt;dt++){const zt=v0[ct][dt],at=Math.hypot(zt[0],zt[1],zt[2])||1;Xt.vertex(_t[ct][dt],[zt[0]/at,zt[1]/at,zt[2]/at],ct/Math.max(1,c0-1),dt/Math.max(1,Zt-1))}for(let ct=0;ct+1<c0;ct++)for(let dt=0;dt+1<Zt;dt++){const zt=O+(ct+1)*Zt+dt,at=O+ct*Zt+dt,yt=O+ct*Zt+(dt+1),Vt=O+(ct+1)*Zt+(dt+1);Xt.tri(zt,at,yt),Xt.tri(zt,yt,Vt)}if(P0)for(let ct=0;ct+1<c0;ct++)Xt.quad(_t[ct+1][Zt-1],_t[ct][Zt-1],_t[ct][0],_t[ct+1][0]);const rt=(ct,dt)=>{let zt=0,at=0,yt=0;for(const Qt of ct)zt+=Qt[0],at+=Qt[1],yt+=Qt[2];const Vt=[zt/Zt,at/Zt,yt/Zt],Ft=dt?[c,0,f]:[-c,0,-f],$t=Xt.vertex(Vt,Ft,0,0),Tt=Xt.vertexCount;for(let Qt=0;Qt<Zt;Qt++){const Kt=dt?c0-1:0,y0=v0[Kt][Qt],o0=Math.hypot(y0[0],y0[1],y0[2])||1;let Ht=Ft[0]*.65+y0[0]/o0*.35,u0=Ft[1]*.65+y0[1]/o0*.35,q0=Ft[2]*.65+y0[2]/o0*.35;const z0=Math.hypot(Ht,u0,q0)||1;Xt.vertex(ct[Qt],[Ht/z0,u0/z0,q0/z0],0,0)}for(let Qt=0;Qt<Zt;Qt++){const Kt=(Qt+1)%Zt;dt?Xt.tri($t,Tt+Qt,Tt+Kt):Xt.tri($t,Tt+Kt,Tt+Qt)}};rt(_t[0],!1),rt(_t[c0-1],!0)},y=(Xt,_t,P0,c0,Zt,v0,t0,O,rt,ct,dt,zt,at)=>[z(Xt,_t,-P0),z(Xt,c0,-Zt),z(Xt,v0,-t0),z(Xt,O,-rt),z(Xt,ct,-dt),z(Xt,zt,-at),z(Xt,zt,at),z(Xt,ct,dt),z(Xt,O,rt),z(Xt,v0,t0),z(Xt,c0,Zt),z(Xt,_t,P0)],S=i>1.53,P=i<=1.47,A=S?.325:.295,E=.2,_=g*.5,G=x*.5,T=S?.24:.2,D=S?.92:.83,W=S?.86:.76,q=S?.66:.57,j=S?.92:P?.86:.81;for(const Xt of[-1,1]){const _t=Xt*v,P0=M(_t)+A;for(const c0 of[-1,1]){const Zt=c0*(_-.018),v0=Zt-c0*E,t0=bt(e.x+c*_t+h*v0,P0,e.z+f*_t+u*v0),O=bt(e.x+c*_t+h*Zt,P0,e.z+f*_t+u*Zt);Bt(a,t0,O,A,A,18);const rt=Zt+c0*.016,ct=v0-c0*.035;Bt(d,bt(e.x+c*_t+h*ct,P0+.022,e.z+f*_t+u*ct),bt(e.x+c*_t+h*rt,P0+.022,e.z+f*_t+u*rt),A*1.13,A*1.09,16);const dt=bt(e.x+c*_t+h*(Zt-c0*.006),P0,e.z+f*_t+u*(Zt-c0*.006)),zt=bt(e.x+c*_t+h*(Zt+c0*.015),P0,e.z+f*_t+u*(Zt+c0*.015));Bt(r,dt,zt,A*.68,A*.6,16);const at=bt(e.x+c*_t+h*(Zt+c0*.022),P0,e.z+f*_t+u*(Zt+c0*.022));Bt(d,zt,at,A*.22,A*.16,10)}}Fo(d,k(-G+.14,G-.14,-_+.16,_-.16,T-.04),k(-G+.1,G-.1,-_+.1,_-.1,T+.08)),n.seed=e.seed;const R=G*.43,C=P||S?-G+.28:-G*.64,V=pt(R,G-.22,.38),Y=pt(R,G-.16,.74),N=[y(-G,T+.1,_*.64,T+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),y(-G+.13,T+.03,_*.82,T+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),y(C,T,_*.89,T+.06,_*.97,.56,_,D-.08,_*.98,D,_*.91,D+.03,_*.72),y(pt(C,R,.34),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.98,D,_*.91,D+.025,_*.74),y(pt(C,R,.72),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.97,D-.01,_*.9,D+.02,_*.72),y(R,T,_*.89,T+.06,_*.97,.54,_,W-.06,_*.96,W+.01,_*.88,W+.055,_*.62),y(V,T+.01,_*.88,T+.07,_*.96,.51,_*.98,pt(W,q,.3)-.05,_*.93,pt(W,q,.28),_*.84,pt(W,q,.24)+.048,_*.56),y(Y,T+.02,_*.84,T+.08,_*.92,.47,_*.94,pt(W,q,.74)-.04,_*.88,pt(W,q,.74)+.01,_*.78,pt(W,q,.72)+.045,_*.5),y(G-.13,T+.04,_*.76,T+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),y(G,T+.09,_*.58,T+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];m(n,N,!0);const $=G*.06,B=S?-G+.34:P?-G+.42:-G*.44,X=pt(B,$,.52),U=S?-G+.14:P?-G+.16:-G*.64,lt=R-.01,it=_*.88,Pt=_*.69,Ct=_*.5,Nt=i-.06,a0=(Xt,_t,P0,c0,Zt,v0,t0)=>[z(Xt,_t,-Zt),z(Xt,P0,-v0),z(Xt,c0,-t0),z(Xt,c0,t0),z(Xt,P0,v0),z(Xt,_t,Zt)],kt=pt(D,Nt,.54),r0=pt(it,Pt,.46)+.025;m(s,[a0(U,D-.02,D+.04,D+.08,it*.82,it*.78,it*.7),a0(pt(U,B,.65),D-.02,pt(D,Nt,.48),pt(D,Nt,.82),it*.94,r0*.94,Pt*.96),a0(B+.06,D-.02,kt,Nt-.008,it,r0,Pt),a0(X,D-.02,kt+.01,Nt+.006,it,r0+.01,Pt+.008),a0($-.04,D-.02,kt,Nt-.01,it*.98,r0*.98,Pt*.98),a0(pt($,lt,.58),D-.02,pt(D,Nt,.36),pt(D,Nt,.56),it*.94,it*.86,Pt*.95),a0(lt,D-.02,D+.03,D+.06,it*.84,it*.78,it*.68)],!1);const b0=(Xt,_t,P0,c0,Zt)=>[z(Xt,_t-.018,-c0),z(Xt,_t,-c0*.94),z(Xt,pt(_t,P0,.68),-pt(c0,Zt,.55)),z(Xt,P0,-Zt),z(Xt,P0,Zt),z(Xt,pt(_t,P0,.68),pt(c0,Zt,.55)),z(Xt,_t,c0*.94),z(Xt,_t-.018,c0)];m(n,[b0(B-.04,Nt-.018,i-.038,Pt*.98,Ct*.92),b0(B+.18,Nt+.002,i-.006,Pt+.014,Ct+.02),b0(X,Nt+.012,i+.008,Pt+.018,Ct+.025),b0($-.16,Nt+.004,i-.008,Pt+.012,Ct+.015),b0($+.04,Nt-.02,i-.044,Pt*.97,Ct*.9)],!0);for(const Xt of[-1,1]){const _t=Xt*(it*.85),P0=Xt*(Pt*.96),c0=Xt*(it*.96),Zt=Xt*(Pt*.98);Bt(n,bt(...z(lt,D-.01,_t)),bt(...z($,Nt,P0)),.032,.026,8);const v0=pt(B,$,.5);Bt(d,bt(...z(v0,D-.01,c0)),bt(...z(v0,Nt,Zt)),.03,.026,8),Bt(n,bt(...z(U+.05,D-.01,c0)),bt(...z(B+.04,Nt,Zt)),.052,.042,8);const t0=R-.16,O=bt(...z(t0,D+.01,Xt*(_*.91))),rt=bt(...z(t0-.03,D+.048,Xt*(_+.1)));Bt(d,O,rt,.016,.014,6);const ct=Math.min(Xt*(_+.03),Xt*(_+.14)),dt=Math.max(Xt*(_+.03),Xt*(_+.14)),zt=Math.min(Xt*(_+.045),Xt*(_+.125)),at=Math.max(Xt*(_+.045),Xt*(_+.125));Fo(n,k(t0-.08,t0+.02,ct,dt,D+.018),k(t0-.06,t0+.01,zt,at,D+.095))}Fo(d,k(G-.09,G-.002,-.44,.44,T+.08),k(G-.1,G+.004,-.4,.4,T+.18)),Fo(d,k(G-.09,G+.005,-.33,.33,q-.155),k(G-.11,G-.008,-.3,.3,q-.055));for(const Xt of[-1,1]){const _t=Xt*.33,P0=Xt*(_*.77),c0=Xt*(_*.95),Zt=Math.min(_t,P0),v0=Math.max(_t,P0),t0=q-.135,O=q-.048;Fo(d,k(G-.11,G+.002,Zt,v0,t0-.014),k(G-.13,G-.012,Zt,v0,O+.014));const rt=Xt>0?[z(G+.008,t0,_t),z(G-.045,t0+.01,P0)]:[z(G-.045,t0+.01,P0),z(G+.008,t0,_t)],ct=Xt>0?[z(G-.012,O,_t),z(G-.07,O+.015,P0)]:[z(G-.07,O+.015,P0),z(G-.012,O,_t)];l.quad(rt[1],rt[0],ct[0],ct[1]);const dt=z(G-.045,t0+.01,P0),zt=z(G-.23,t0+.042,c0),at=z(G-.07,O+.015,P0),yt=z(G-.26,O+.048,c0);Xt>0?l.quad(zt,dt,at,yt):l.quad(dt,zt,yt,at);const Vt=Xt*(_*.81),Ft=Xt*(_*.965),$t=j-.21,Tt=j-.09,Qt=Math.min(_t,Vt),Kt=Math.max(_t,Vt);Fo(d,k(-G-.006,-G+.08,Qt,Kt,$t-.012),k(-G+.006,-G+.095,Qt,Kt,Tt+.012));const y0=z(-G-.01,$t,_t),o0=z(-G+.042,$t+.01,Vt),Ht=z(-G+.01,Tt,_t),u0=z(-G+.064,Tt+.01,Vt);Xt>0?p.quad(y0,o0,u0,Ht):p.quad(o0,y0,Ht,u0);const q0=z(-G+.23,$t+.025,Ft),z0=z(-G+.24,Tt+.025,Ft);Xt>0?p.quad(o0,q0,z0,u0):p.quad(q0,o0,u0,z0)}Fo(d,k(-G-.002,-G+.09,-_*.6,_*.6,T+.08),k(-G+.008,-G+.1,-_*.64,_*.64,T+.17)),Fo(l,k(G-.025,G+.01,-.23,.23,T+.16),k(G-.03,G+.008,-.23,.23,T+.255)),Fo(l,k(-G-.01,-G+.025,-.23,.23,T+.2),k(-G-.008,-G+.03,-.23,.23,T+.295))}function K1(t,o,e,n,s,a,r,d,l,p,x){const g=e(t),i=e(o.base.ironBlack),c=e(o.tyre),f=-r,h=a,u=x??xt(n,s),v=d*.5,b=l*.5;for(const M of[-1,1])for(const z of[-1,1]){const k=n+a*M*(v-.16)+f*z*(b-.16),m=s+r*M*(v-.16)+h*z*(b-.16);Bt(c,bt(k-a*.03,u+.1,m-r*.03),bt(k+a*.03,u+.1,m+r*.03),.1,.1,8)}const w=(M,z,k)=>[n+a*M+f*k,u+z,s+r*M+h*k];Fo(g,[w(-v+.07,.18,-b+.07),w(v-.07,.18,-b+.07),w(v-.07,.18,b-.07),w(-v+.07,.18,b-.07)],[w(-v+.02,p-.16,-b+.02),w(v-.02,p-.16,-b+.02),w(v-.02,p-.16,b-.02),w(-v+.02,p-.16,b-.02)]),De(g,n,s,a,r,-v-.02,v+.02,-b-.02,b+.02,u+p-.16,u+p-.08),Fo(g,[w(-v,p-.08,-b),w(v,p-.08,-b),w(v,p-.08,b),w(-v,p-.08,b)],[w(-v+.1,p,-b+.08),w(v-.1,p,-b+.08),w(v-.1,p,b-.08),w(-v+.1,p,b-.08)]);for(const M of[-1,1])Bt(i,bt(n+a*M*(v-.02),u+p*.56,s+r*M*(v-.02)),bt(n+a*M*(v+.07),u+p*.56,s+r*M*(v+.07)),.032,.028,6);De(i,n,s,a,r,-v*.6,v*.6,b+.01,b+.05,u+p-.14,u+p-.1)}function Mf(t,o,e,n,s,a){const r=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),p=xt(e,n);Bt(d,bt(e,p-.08,n),bt(e,p+.1,n),.74,.72,12);const x=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<x.length;f++)Bt(r,bt(e,p+x[f][0],n),bt(e,p+x[f+1][0],n),x[f][1],x[f+1][1],12);Bt(l,bt(e,p+1.63,n),bt(e,p+1.78,n),.06,.04,8);const g=Math.hypot(s,a)||1,i=s/g,c=a/g;Bt(d,bt(e+i*.56,p+1.16,n+c*.56),bt(e+i*.69,p+1.2,n+c*.69),.14,.13,10)}function kf(t,o,e,n,s,a){const r=o(t.base.timberBench),d=o(t.base.ironBlack),l=xt(e,n),p=Math.hypot(s,a)||1,x=s/p,i=a/p,c=-x,f=1.55;for(let h=0;h<4;h++){const u=-.15+h*.105;De(r,e,n,i,c,-f*.5,f*.5,u-.044,u+.044,l+.425,l+.458)}for(let h=0;h<3;h++){const u=-.22-h*.025,v=l+.54+h*.115;De(r,e,n,i,c,-f*.5,f*.5,u-.016,u+.016,v,v+.088)}for(const h of[-f*.5+.14,f*.5-.14])De(d,e,n,i,c,h-.024,h+.024,.15,.2,l-.08,l+.44),De(d,e,n,i,c,h-.024,h+.024,-.25,-.2,l-.08,l+.86),De(d,e,n,i,c,h-.02,h+.02,-.22,.19,l+.39,l+.43),De(d,e,n,i,c,h-.022,h+.022,-.22,.18,l+.61,l+.645),De(d,e,n,i,c,h-.018,h+.018,.14,.18,l+.43,l+.62)}function zf(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),p=o(t.carGlass),x=xt(e,n),g=Math.hypot(s,a)||1,i=s/g,c=a/g,f=c,h=-i,u=3.25;Bt(r,bt(e,x-.15,n),bt(e,x+u,n),.042,.036,10);const v=x+.84,b=x+2.28;De(r,e,n,f,h,-.37,.37,.04,.072,v-.02,b+.02),De(d,e,n,f,h,-.34,.34,.072,.08,v,b),De(d,e,n,f,h,-.34,.34,.032,.04,v,b),De(l,e,n,f,h,-.055,.055,.02,.14,x+2.7,x+2.79);const w=x+u;Bt(l,bt(e,w-.02,n),bt(e+i*.42,w+.13,n+c*.42),.034,.028,6);const M=e+i*.44,z=n+c*.44,k=w+.14,m=(y,S,P)=>[M+f*y+i*P,k+S+P*.3,z+h*y+c*P];Fo(l,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),Fo(p,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),Fo(d,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function Sf(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),p=xt(e,n),x=Math.hypot(s,a)||1,g=s/x,i=a/x,c=i,f=-g,h=2.15;Bt(r,bt(e,p-.14,n),bt(e,p+h,n),.032,.03,12);const u=.25,v=p+h-.5,b=p+h;De(r,e,n,c,f,-u,u,.024,.042,v,b),De(d,e,n,c,f,-.242,u-.008,.042,.05,v+.008,b-.008);const w=(z,k,m)=>[e+c*z+g*m,k,n+f*z+i*m],M=u-.008;l.quadUV(w(-M,v+.008,.052),w(M,v+.008,.052),w(M,b-.008,.052),w(-M,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Pf(t,o){var p;const e=s0(39601),n=o(t.base.bark),s=o(t.base.palmBark),a=o(t.base.timberGreen),r=o(t.base.foliageCore),d=o(t.leaf),l=Or(e,.55,(x,g,i,c,f)=>Bt(n,x,g,i,c,f),(x,g,i,c,f,h,u)=>Zr(d,x,g,i,c,f,h,u));{const[x,g]=Mr,i=.16;M2(r,d,e,x,g,4.45,.85,.78,36,i,.14,.4);const c=Bn.island.tallPalm;Nn(s,a,d,e,c.x,c.z,c.height,18);const f=Bn.island.euphorbia;pf(n,a,e,f.x,f.z,f.height,i);for(const h of Bn.island.plants){const[u,v]=h.at;da(s,a,d,e,u,v,h.scale,i)}for(const[h,u,v]of[[x+1.55,g-1.25,.95],[x-1.35,g+1.85,.85],[x+2,g+.15,.8]])Ic(n,d,e,h,u,v,i)}{const x=Bn.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<k1.length;k++){const[m,y]=k1[k],S=(p=x[k])==null?void 0:p.at,P=Number.isFinite(m)?m:S?S[0]:-80,A=Number.isFinite(y)?y:S?S[1]:-30;Nn(s,a,d,e,P,A,g[k%g.length],16)}vf(r,d,e);const i=Zs.junctionLawn,[c,f]=fe(i.pollardedTree.s,i.pollardedTree.o);wf(n,e,c,f);{const[k,m]=fe(129.6,-6.4),y=xt(k,m),S=(G,T,D)=>bt(k+G,y+T,m+D);ko(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=S(.02,1.85,-.06),A=[.2,1.85,3.45,5.05];for(const G of A){const T=I(e,.95,1.35),D=P.clone().add(bt(Math.cos(G)*T*.55,I(e,.45,.72),Math.sin(G)*T*.55)),W=P.clone().add(bt(Math.cos(G)*T,I(e,.95,1.32),Math.sin(G)*T));ko(n,[P,D,W],[.095,.062,.028],8,2),fa(r,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const j=q*2.39996+e()*.4,R=I(e,-.25,.85),C=Math.cos(R),V=bt(Math.cos(j)*C,Math.sin(R),Math.sin(j)*C),Y=W.clone().addScaledVector(V,I(e,.12,.58)),N=I(e,.24,.36);Ne(d,Y,V,N,N*.58,I(e,-1,1),.03,I(e,.38,.78))}}fa(r,k,y+3.2,m,.92,.42,.92,10,6);for(let G=0;G<26;G++){const T=G*2.39996+e()*.35,D=I(e,.15,1.45),W=bt(k+Math.cos(T)*D,y+I(e,2.85,3.68),m+Math.sin(T)*D),q=bt(Math.cos(T)*.75,I(e,.1,.85),Math.sin(T)*.75),j=I(e,.24,.38);Ne(d,W,q,j,j*.56,I(e,-1.1,1.1),.03,I(e,.4,.8))}const[E,_]=fe(129.1,-7.2);ua(a,d,e,E,_,.52)}const[h,u]=fe(i.featheryTree.s,i.featheryTree.o);Vn(n,d,e,h,u,4.6,2.1,.34,.74,.18,5);const[v,b]=fe(i.birdOfParadise.s,i.birdOfParadise.o);ua(a,d,e,v,b,.8);const[w,M]=Zs.junctionLantern.at,z=Math.max(.14,Pc(w,M)+.055-xt(w,M));k2(t,o,w,M,Zs.junctionLantern.height,z);for(const k of Bn.westStripTrees.items){const[m,y]=k.at,S=Pc(m,y);k.kind==="palm"?Nn(s,a,d,e,m,y,9.4*k.scale,16,S):Vn(n,d,e,m,y,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,S)}for(const[k,m]of[[10,24],[32,46],[54,68],[82,95]])Z1(r,n,d,e,[Xn(k,3.65),Xn(m,3.65)],.55,.65,!1,0,.16,.38,Pc)}{const x=o(t.plaster),g=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,f=-41.25,h=7.75,[u,v]=Be(0,0),[b,w]=Be(0,-1),M=Math.hypot(b-u,w-v)||1,z=(b-u)/M,k=(w-v)/M,m=(T,D)=>{const W=Math.abs(D-T),q=[],j=Math.max(2,Math.round(W/4));for(let N=0;N<=j;N++)q.push(Be(pt(T,D,N/j),h));_a(r,d,e,q,1.04,3.65,!1,0,.1,.42,0);const R=T+.4,C=D-.4;if(C<=R)return;const Y=Math.max(2,Math.round((C-R)/1.18)+1);for(let N=0;N<Y;N++){const $=Y>1?N/(Y-1):.5,B=pt(R,C,$),X=N===0||N===Y-1,U=X?.04:I(e,0,.16),[lt,it]=Be(B,h+U),Pt=5.1+.55*Math.sin(B*.14+.5)+.32*Math.cos(B*.33)+I(e,-.28,.34),Ct=Math.max(4.35,Math.min(6.1,Pt)),Nt=X?.6:I(e,.6,.7);bf(r,d,e,lt,it,Ct,Nt,z,k)}};m(-98,c-.38),m(f+.38,-11.2);{const T=Be(c,h),D=Be(f,h),W=D[0]-T[0],q=D[1]-T[1],j=Math.hypot(W,q)||1,R=W/j,C=q/j,V=Be((c+f)*.5,h),Y=xt(V[0],V[1]);for(const $ of[c-.18,f+.18]){const[B,X]=Be($,h-.1),U=xt(B,X);De(x,B,X,R,C,-.18,.18,-.2,.2,U-.16,U+2.28),De(x,B,X,R,C,-.22,.22,-.24,.24,U+2.28,U+2.36)}const N=9;for(let $=0;$<N;$++){const B=pt(-j*.48,j*.48,$/N),X=pt(-j*.48,j*.48,($+.86)/N);De(g,V[0],V[1],R,C,B,X,-.028,.028,Y+.05,Y+2.02)}De(g,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,Y+.35,Y+.47),De(g,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,Y+1.56,Y+1.68),De(i,V[0],V[1],R,C,j*.34,j*.46,-.06,.06,Y+1.02,Y+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[T,D,W,q]of y)gf(n,d,e,T,D,W,q,.34);for(const T of Bn.eastRoadTrees.items.slice(0,4)){const[D,W]=T.at;Vn(n,d,e,D,W,9.2*T.scale,3.1*T.scale,.22,.52,.24,5)}const[S,P]=[-100.4,-70.6];Nn(s,a,d,e,S,P,11.2,18,xt(S,P)+.195);const[A,E]=Be(2.6,-5.6),[_,G]=Be(8.2,-4.4);Nn(s,a,d,e,A,E,11.8,18),Nn(s,a,d,e,_,G,10.6,16)}{const x=Co.parterre.corners,[g,i,c,f]=x,h=(g[0]+i[0]+c[0]+f[0])/4,u=(g[1]+i[1]+c[1]+f[1])/4,v=i[0]-g[0],b=i[1]-g[1],w=Math.hypot(v,b)||1,M=v/w,z=b/w,k=f[0]-g[0],m=f[1]-g[1],y=Math.hypot(k,m)||1,S=k/y,P=m/y,A=w*.5,E=y*.5,_=(O,rt)=>[h+M*O+S*rt,u+z*O+P*rt],G=Co.parterre.hedge.inset,T=A-G,D=E-G;Z1(r,n,d,e,[_(-T,-D),_(T,-D),_(T,D),_(-T,D)],.55,.65,!0,.04,.14,.36);const[W,q]=Co.parterre.fountain.centre;M2(r,d,e,W,q,Co.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const O of[-1,1])for(const rt of[-1,1]){const ct=[_(O*(T-1.15),rt*(D-1.25)),_(O*.9,rt*(D-1.25)),_(O*.9,rt*3.8),_(O*(T-1.15),rt*1.6)];Z1(r,n,d,e,ct,.32,.44,!0,.04,.14,.38);const[dt,zt]=_(O*(T-2),rt*(D-2.3));l.shrub(bt(dt,xt(dt,zt)-.1,zt),O*2+rt,.52,.55,1.68)}const[j,R]=Co.parterre.nwCorner.topiaryAt,C=xt(j,R);Bt(n,bt(j,C-.14,R),bt(j,C+.55,R),.13,.1,8),Bt(r,bt(j,C+.42,R),bt(j,C+1.38,R),.56,.54,12);for(let O=0;O<18;O++){const rt=O/18*Math.PI*2,ct=C+.48+O%3*.32;Er(n,d,e,bt(j,ct,R),bt(Math.cos(rt),.25,Math.sin(rt)).normalize(),.52,.22,.12,4,.12,.34)}const[V,Y]=Co.parterre.nwCorner.yuccaAt;Ic(n,d,e,V,Y,.72);const N=.18;_a(r,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),_a(r,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const O of Bn.southEnd.plants){const[rt,ct]=O.at;O.kind==="norfolk_pine"?xf(n,r,d,e,rt,ct,13.5):O.kind==="fan_palm"?da(s,a,d,e,rt,ct,O.scale,N):O.kind==="bird_of_paradise"?ua(a,d,e,rt,ct,O.scale*1.12,N):Nn(s,a,d,e,rt,ct,9.2*O.scale,16,xt(rt,ct)+N)}ua(a,d,e,-47.4,32.2,1.18,N),ua(a,d,e,-48.6,33.3,1.05,N),da(s,a,d,e,-49.7,33.6,.88,N),da(s,a,d,e,-55.4,34.6,.86,N),Ic(n,d,e,-47,32.5,.78,N);const X=Co.courtyard;Vn(n,d,e,X.shadeTree.at[0],X.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),Nn(s,a,d,e,X.officePalm.at[0],X.officePalm.at[1],10.6,16);for(const O of X.southPalms)da(s,a,d,e,O.at[0],O.at[1],O.scale);const[U,lt]=eo.binYard.front,it=lt[0]-U[0],Pt=lt[1]-U[1],Ct=Math.hypot(it,Pt)||1,Nt=it/Ct,a0=Pt/Ct,kt=-.8547,r0=.5191,b0=(O,rt)=>[U[0]+Nt*O+kt*rt,U[1]+a0*O+r0*rt],Xt=xt((U[0]+lt[0])*.5,(U[1]+lt[1])*.5),_t=Xt+2.72;for(const[O,rt]of[[3.75,.34],[10.4,-.32]]){const[ct,dt]=b0(O,rt),[zt,at]=b0(O+.15,rt*.6),[yt,Vt]=b0(O+.3,.02),Ft=bt(ct,xt(ct,dt)-.16,dt),$t=bt(zt,Xt+1.35,at),Tt=bt(yt,_t+.12,Vt);ko(n,[Ft,$t,Tt],[.09,.068,.05],10,2)}{const[rt,ct]=b0(.25,.04);let dt=bt(rt,_t+.12,ct);for(let zt=1;zt<=12;zt++){const at=pt(.25,13.85,zt/12),[yt,Vt]=b0(at,.05+.08*Math.sin(at*1.1)),Ft=bt(yt,_t+.12+.07*Math.cos(at*1.4),Vt);Bt(n,dt,Ft,.042,.034,6),dt=Ft}}const P0=36;for(let O=0;O<P0;O++){const rt=O/(P0-1),ct=pt(.28,13.82,rt),[dt,zt]=b0(ct,.1+.07*Math.sin(ct*1.35)),at=Math.exp(-Math.pow((ct-4.8)/2.6,2))*.14,yt=.8+.15*Math.sin(ct*.85+.3)+.1*Math.cos(ct*1.95-.6)+at+I(e,-.05,.05),Vt=Math.max(.62,Math.min(1.12,yt)),Ft=I(e,.44,.62);fa(r,dt+kt*.06,_t+Vt*.36,zt+r0*.06,.34,Vt*.42,.34,8,5);for(let Tt=0;Tt<32;Tt++){const Qt=Tt*2.39996+e()*.45,Kt=I(e,-.12,.96),y0=Math.cos(Kt),o0=bt(Math.cos(Qt)*y0,Math.sin(Kt),Math.sin(Qt)*y0),Ht=I(e,-.34,.34),u0=I(e,-.32,Ft*.82),q0=I(e,.02,Vt*.92),z0=bt(dt+Nt*Ht+kt*u0,_t+q0,zt+a0*Ht+r0*u0),K0=Tt%6===0,F0=K0?I(e,.12,.17):I(e,.14,.2);Ne(d,z0,o0,F0,F0*I(e,.62,.78),I(e,-1.3,1.3),F0*.13,K0?I(e,1.06,1.44):I(e,.22,.62))}const $t=.44+.08*Math.sin(ct*1.4+.9)+I(e,-.05,.06);for(let Tt=0;Tt<16;Tt++){const Qt=(Tt+I(e,.05,.95))/16,Kt=-Qt*$t,y0=pt(.4,.16,Qt)+I(e,-.05,.07),o0=I(e,-.26,.26),Ht=bt(dt+Nt*o0+kt*y0,_t+.14+Kt,zt+a0*o0+r0*y0),u0=bt(kt*I(e,.32,.78)+Nt*I(e,-.45,.45),I(e,-.96,-.22),r0*I(e,.32,.78)+a0*I(e,-.45,.45)),q0=Tt%6===1,z0=q0?I(e,.11,.16):I(e,.13,.19);Ne(d,Ht,u0,z0,z0*I(e,.6,.76),I(e,-1.1,1.1),z0*.13,q0?I(e,1.06,1.44):I(e,.22,.6))}for(let Tt=0;Tt<7;Tt++){const Qt=(Tt+.5)/7,Kt=bt(dt-kt*I(e,.18,.36)+Nt*I(e,-.22,.22),_t+.14-Qt*.36,zt-r0*I(e,.18,.36)+a0*I(e,-.22,.22)),y0=bt(-kt*.55+Nt*I(e,-.35,.35),I(e,-.75,.15),-r0*.55+a0*I(e,-.35,.35)),o0=Tt===0,Ht=I(e,.13,.19);Ne(d,Kt,y0,Ht,Ht*.68,I(e,-1,1),Ht*.12,o0?I(e,1.08,1.42):I(e,.24,.56))}}const c0=eo.binStoreDetails.front.shrub;Z1(r,n,d,e,[b0(c0.from,.48),b0(c0.to,.48)],c0.depth,c0.height,!1,0,.12,.34);const Zt=eo.binStoreDetails.front.planter,[v0,t0]=b0(Zt.t,.375);l.shrub(bt(v0,Xt+.42,t0),9.1,Zt.plantHeight,.42,1.24)}{const[x,g]=Do.barriers;S2(t,o,x.pivot,x.restPost,0),x.bollard&&z2(t,o,x.bollard[0],x.bollard[1],.87),S2(t,o,g.pivot,g.restPost,68);const[i,c]=Ho.lantern.at;k2(t,o,i,c,3.55,.05);{const Zt=$n.frame.origin,v0=$n.frame.toward,t0=H0(Zt,[v0[0]-Zt[0],v0[1]-Zt[1]]),O=(rt,ct)=>st(t0,rt,1.25);_a(r,d,e,[O(.85),O(3.55),O(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Zt=Ho.juanGrisMouth.planter,[v0,t0]=Zt.at,O=xt(v0,t0);l.climber(bt(v0,O+Zt.height-.12,t0),bt(v0-.15,O+1.05,t0-.1),bt(v0-.42,O+1.78,t0-.2),1.26);for(let rt=0;rt<26;rt++){const ct=rt/26,dt=bt(v0-ct*.48+I(e,-.18,.18),O+Zt.height+.16+ct*1.18,t0-ct*.22+I(e,-.12,.18)),zt=bt(I(e,-.6,.6),I(e,-.35,.75),I(e,.2,.9)),at=rt%4===0,yt=at?I(e,.11,.16):I(e,.12,.18);Ne(d,dt,zt,yt,yt*.68,I(e,-1.1,1.1),.02,at?I(e,1.06,1.44):I(e,.24,.58))}}{Vn(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Zt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[v0,t0]=Ho.juanGrisMouth.plaque.face;for(let rt=0;rt+1<Zt.length;rt++){const ct=Zt[rt],dt=Zt[rt+1],zt=4;for(let at=0;at<zt;at++){const yt=(at+.5)/zt,Vt=pt(ct[0],dt[0],yt)-v0*.14,Ft=pt(ct[1],dt[1],yt)-t0*.14,$t=xt(Vt,Ft)+1.96;fa(r,Vt,$t+.18,Ft,.28,.22,.28,7,4);for(let Tt=0;Tt<19;Tt++){const Qt=Tt%4===0,Kt=bt(Vt+I(e,-.35,.35)+v0*I(e,-.22,.28),$t+I(e,-.22,.52),Ft+I(e,-.35,.35)+t0*I(e,-.22,.28)),y0=bt(v0*I(e,-.2,.85)+I(e,-.4,.4),I(e,-.45,.85),t0*I(e,-.2,.85)+I(e,-.4,.4)),o0=Qt?I(e,.12,.17):I(e,.13,.2);Ne(d,Kt,y0,o0,o0*.7,I(e,-1.2,1.2),o0*.12,Qt?I(e,1.06,1.44):I(e,.22,.6))}}}const O=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[rt,ct,dt]of O)Nn(s,a,d,e,rt,ct,dt,16);Vn(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),Vn(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,h=.22;for(const Zt of Ho.planting){const[v0,t0]=Zt.at;Zt.kind==="bird_of_paradise"?ua(a,d,e,v0,t0,Zt.scale,f):Zt.kind==="cycad"?da(s,a,d,e,v0,t0,Zt.scale*.65,f):Zt.kind==="feathery_tree"?Vn(n,d,e,v0,t0,5.4*Zt.scale,2.3*Zt.scale,.32,.68,.17,4,xt(v0,t0)+f):Zt.kind==="bougainvillea"&&l.shrub(bt(v0,xt(v0,t0)+h-.04,t0),v0,1.2*Zt.scale,.85*Zt.scale,1.28)}{const Zt=O2.surfaces.find(rt=>rt.id==="picasso-entry-planter"),v0=(Zt==null?void 0:Zt.outline)??[],t0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],O=o(t.base.bark);for(const[rt,ct,dt]of t0){const zt=xt(rt,ct)+h;fa(O,rt,zt+.02,ct,dt*.92,.075,dt*.92,8,4),fa(r,rt,zt+dt*.32,ct,dt*.72,dt*.42,dt*.72,8,5);for(let at=0;at<22;at++){const yt=at*2.39996+e()*.5,Vt=dt*I(e,.1,.95),Ft=zt+I(e,.05,dt*.88),$t=bt(rt+Math.cos(yt)*Vt,Ft,ct+Math.sin(yt)*Vt),Tt=bt(Math.cos(yt)*I(e,.35,.95),I(e,.25,.95),Math.sin(yt)*I(e,.35,.95)),Qt=at%5===0,Kt=Qt?I(e,.09,.14):I(e,.11,.18);Ne(d,$t,Tt,Kt,Kt*.72,I(e,-1.1,1.1),.02,Qt?I(e,1.08,1.44):I(e,.16,.56))}}for(const[rt,ct]of v0){const dt=pt(rt,-112,.28),zt=pt(ct,-64.3,.28);if(Math.hypot(dt- -111.8,zt- -64.1)<.42)continue;const at=xt(dt,zt)+h;for(let yt=0;yt<8;yt++){const Vt=yt*2.39996+e()*.4,Ft=bt(dt+Math.cos(Vt)*.14,at+I(e,.04,.18),zt+Math.sin(Vt)*.14),$t=bt(Math.cos(Vt)*.7,I(e,.3,.9),Math.sin(Vt)*.7),Tt=I(e,.1,.16);Ne(d,Ft,$t,Tt,Tt*.7,I(e,-1,1),.018,yt===0?I(e,1.1,1.42):I(e,.18,.54))}}}for(const Zt of al)yf(t,o,Zt);const[u,v]=Do.southRow.points,b=H0(u,[v[0]-u[0],v[1]-u[1]]),[w,M]=st(b,6.35,2.05);Sf(t,o,w,M,-b.cx,-b.cz);const[z,k]=st(b,-1.55,1.85);z2(t,o,z,k,.87);const[m,y]=Co.parterre.nwCorner.benchAt;kf(t,o,m,y,-.85,.52);const[S,P]=Co.parterre.nwCorner.signAt;zf(t,o,S,P,-.52,-.85);const[A,E]=eo.binYard.front,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G)||1,D=_/T,W=G/T,q=eo.frame.east,j=xt((A[0]+E[0])*.5,(A[1]+E[1])*.5)+.02,R=eo.binStoreDetails.containers,[C,V,Y]=R.size;for(let Zt=0;Zt<R.count;Zt++){const v0=pt(R.from,R.to,Zt/Math.max(1,R.count-1)),t0=A[0]+D*v0+q[0]*R.inward,O=A[1]+W*v0+q[1]*R.inward;K1(t.yellowBin,t,o,t0,O,D,W,C,V,Y,j)}{const Zt=o(t.base.ironBlack),v0=o(t.base.ceramicWhite),t0=eo.binStoreDetails.inside.lantern,O=-11.5+t0.fromNorthWall,[rt,ct]=Be(O,-.14),[dt,zt]=Be(O,-.14-t0.out),at=Math.min(j+t0.y,j+2.35);De(Zt,rt,ct,D,W,-.05,.05,-.02,.02,at-.34,at+.08),Bt(Zt,bt(rt,at,ct),bt(dt,at,zt),.018,.016,6),Bt(Zt,bt(rt,at-.3,ct),bt(pt(rt,dt,.72),at,pt(ct,zt,.72)),.013,.012,5),Bt(Zt,bt(dt,at,zt),bt(dt,at+.08,zt),.04,.1,6),Bt(v0,bt(dt,at+.08,zt),bt(dt,at+.32,zt),.1,.15,6),Bt(Zt,bt(dt,at+.32,zt),bt(dt,at+.48,zt),.19,.02,6)}const N=[-34.24,9.81],$=[-5.33,43.75],B=Math.hypot($[0]-N[0],$[1]-N[1])||1,X=($[0]-N[0])/B,U=($[1]-N[1])/B,lt=-U,it=X,Pt=(Zt,v0)=>[N[0]+X*Zt+lt*v0,N[1]+U*Zt+it*v0];for(const Zt of[17.4,19.3]){const[v0,t0]=Pt(Zt,1.05);Mf(t,o,v0,t0,lt,it)}const[Ct,Nt]=Pt(21.4,1);K1(t.disabledBlue,t,o,Ct,Nt,X,U,1.32,1.04,1.44);const[a0,kt]=Pt(23.1,1);K1(t.yellowBin,t,o,a0,kt,X,U,1.32,1.04,1.44);const[r0,b0,Xt]=l1.containers.size,_t=Math.atan2(49.6-48.9,-6.6- -8),P0=Math.cos(_t),c0=Math.sin(_t);for(const[Zt,v0]of l1.containers.centres)K1(t.greyBin,t,o,Zt,v0,P0,c0,r0,b0,Xt);{const[Zt,v0]=Hc,t0=xt(Zt,v0),O=o(t.blueBollard),rt=o(t.base.ironBlack);qr(rt,Zt,t0,v0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const ct=.78,dt=.136;qr(O,Zt,t0,v0,[[dt,.015],[dt,ct*.36],[dt,ct*.52],[dt,ct*.64],[dt,ct*.8],[dt,ct-.048],[dt*.94,ct-.024],[dt*.72,ct-.008],[dt*.36,ct],[0,ct+.004]],20,1,ct);const zt=Qn.eastTerrace.ring,at=zt[3],yt=zt[4],Vt=yt[0]-at[0],Ft=yt[1]-at[1],$t=Math.hypot(Vt,Ft)||1,Tt=Vt/$t,Qt=Ft/$t,Kt=-Qt,y0=Tt,o0=(xt(at[0],at[1])+xt(yt[0],yt[1]))*.5,Ht=o0+3.6,u0=[.81,.84,.87,.9,.93,.955,.98];for(let mt=0;mt<u0.length;mt++){const jt=u0[mt],Ut=at[0]+Vt*jt+Kt*1.45,p0=at[1]+Ft*jt+y0*1.45,h0=bt(Ut,Ht+I(e,.05,.28),p0),G0=I(e,.85,1.55),ce=I(e,.25,.82),ge=I(e,-.4,.4),ne=bt(Ut+Kt*G0*.52+Tt*ge*.5,h0.y-ce*.32,p0+y0*G0*.52+Qt*ge*.5),W0=bt(Ut+Kt*G0+Tt*ge,Math.max(o0+2.65,h0.y-ce),p0+y0*G0+Qt*ge);ko(n,[h0,ne,W0],[.016,.01,.005],6,2);for(let _0=0;_0<18;_0++){const he=.16+.84*(_0/17),xe=he<.5?h0.clone().lerp(ne,he*2):ne.clone().lerp(W0,(he-.5)*2),be=_0%2===0?1:-1,Te=bt(Kt*I(e,.45,.9)+Tt*be*I(e,.25,.72),I(e,-.75,.15),y0*I(e,.45,.9)+Qt*be*I(e,.25,.72)),ve=I(e,.12,.19);Ne(d,xe,Te,ve,ve*I(e,.24,.34),I(e,-.9,.9),.014,I(e,.34,.68))}}{const mt=at[0]+Vt*.68-Kt*2.8,jt=at[1]+Ft*.68-y0*2.8;Vn(n,d,e,mt,jt,7.6,2.5,.1,.34,.24,5)}const q0=Nc.points,z0=q0[1],K0=q0[2],F0=K0[0]-z0[0],d0=K0[1]-z0[1],S0=Math.hypot(F0,d0)||1,E0=F0/S0,m0=d0/S0,L0=m0,V0=-E0,B0=1.95;for(let mt=0;mt<12;mt++){const jt=pt(.42,.94,mt/11),Ut=z0[0]+F0*jt-L0*.48,p0=z0[1]+d0*jt-V0*.48,G0=xt(Ut,p0)+B0,ce=I(e,.32,.86),ge=bt(Ut+L0*.26,G0+ce*.55,p0+V0*.26);Bt(n,bt(Ut,G0-.5,p0),ge,.022,.01,5);for(let ne=0;ne<14;ne++){const W0=ne*2.39996+e()*.5,_0=bt(Ut+E0*I(e,-.35,.35)+L0*I(e,-.05,.42),G0+I(e,-.04,ce),p0+m0*I(e,-.35,.35)+V0*I(e,-.05,.42)),he=bt(L0*I(e,.2,.85)+E0*Math.cos(W0)*.55,I(e,.15,.95),V0*I(e,.2,.85)+m0*Math.cos(W0)*.55),xe=ne===0&&mt%2===0,be=I(e,.11,.18);Ne(d,_0,he,be,be*I(e,.42,.64),I(e,-1,1),.018,xe?I(e,1.08,1.42):I(e,.18,.58))}}}}}function If(t,o){const e=new ho;e.name="X3";const n=ff(t),s=new Map;function a(r){let d=s.get(r);return d||(d=new R0,s.set(r,d)),d}hf(n,a,o),rf(n,a),Pf(n,a);for(const[r,d]of s){if(d.vertexCount===0)continue;const l=new X0(d.build(),r);l.receiveShadow=!0,l.castShadow=r!==o&&r!==n.asphalt&&r!==n.asphaltStripe&&r!==n.disabledBlue&&r!==n.laneConcrete&&r!==n.gravel&&r!==n.sea&&r!==n.castIronGrate&&r.name!=="x3-plaster-clean",l.name="X3-"+(r.name||"mesh"),e.add(l)}return e}function Af(t,o){const e=s0(2446),n=o(t.bark),s=o(T0({key:"e1-garden",params:{side:mo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Or(e,.65,(i,c,f,h,u)=>Bt(n,i,c,f,h,u),(i,c,f,h,u,v,b)=>{const w=new tt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(h*.5),M=i.clone().add(new tt(Math.cos(c)*f,u-v,Math.sin(c)*f)),z=i.clone().lerp(M,.48);z.y+=v*.26,s.seed=b,s.quad(ke(i),ke(z.clone().add(w)),ke(M),ke(z.sub(w)))}),{pollardedTree:r,floweringShrub:d,lantern:l}=Zs.furtherNorthLawn,p=Z0(r.s,r.o,de+1.78);Bt(n,Z0(r.s,r.o,de),p,.21,.16,9);for(let i=0;i<7;i++){const c=Z0(r.s+.48*Math.cos(i*2.4),r.o+.46*Math.sin(i*2.4),de+2.25+e()*.44);Bt(n,p,c,.11,.064,8),a.shrub(c,i,.42,.21)}a.shrub(Z0(d.s,d.o,de),d.s,d.height,d.radius,1.2);for(const i of[-1,1])a.climber(Z0(104.2+i*.83,-4.35,de),Z0(104.2+i*.76,-4.38,1.43),Z0(104.2+i*1.63,-4.39,1.83),1.25);const x=o(t.ironGreen);Bt(x,Z0(l.s,l.o,de),Z0(l.s,l.o,l.height+de),.048,.033,10),Bt(x,Z0(l.s,l.o,l.height+de),Z0(l.s,l.o,l.height+de+.08),.09,.2,8),Bt(o(t.ceramicWhite),Z0(l.s,l.o,l.height+de+.08),Z0(l.s,l.o,l.height+de+.35),.15,.21,8),Bt(x,Z0(l.s,l.o,l.height+de+.35),Z0(l.s,l.o,l.height+de+.55),.26,.017,8);const g=o(t.timberGreen);for(const i of Zs.candelabraCacti.items){const c=Z0(i.s,i.o,.88);Bt(n,Z0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let f=0;f<22;f++){const h=f*2.4,u=(.12+.32*e())*i.spread,v=i.s+Math.cos(h)*u,b=i.o+Math.sin(h)*u*.68,w=Z0(v,b,1.5+e()*.61),M=Z0(v,b,i.height-.9*e());Bt(g,c,w,.105,.086,6),Bt(g,w,M,.091,.045,6);const z=Z0(v+.19*Math.cos(h),b+.19*Math.sin(h),w.y+.35);Bt(g,w,z,.071,.056,6),Bt(g,z,Z0(v+.19*Math.cos(h),b+.19*Math.sin(h),M.y-.26),.055,.027,6)}}return a}function _f(t,o){const e=new ho;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new R0),n.get(f)}function a(f,h,u){const[v,b]=fe(f,h);return[v,u,b]}function r(f,h,u,v,b,w,M,z=M){Po(s(f),[a(h,v,M),a(h,b,M),a(u,b,z),a(u,v,z)],0,w)}const d=s(o),l=[[Sa,0],[Sa+.5,-.012],[90.8,-.012],[93.1,de-.014],[Wa,de-.014]];for(let f=1;f<l.length;f++){const[h,u]=l[f-1],[v,b]=l[f];d.quad(a(h,-6,0),a(h,-5,u),a(v,-5,b),a(v,-6,0)),d.quad(a(h,-5,u),a(h,2,u),a(v,2,b),a(v,-5,b)),d.quad(a(h,2,u),a(h,3,0),a(v,3,0),a(v,2,b))}r(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Bl();r(p,Sa,Qa,-.95,.95,-.4,0),r(p,Qa,f1,t1,.95,-.4,0,de);for(const[f,h]of[Qa,Fs[1],Fs[0]].entries()){const u=[Fs[1],Fs[0],f1][f],v=wa((h+u)/2,-.4);r(t.stucco,h,u,-.95,t1,-.4,v-.032);const b=f===2?u:u-.085;r(p,h,b,-.95,t1,v-.032,v),b<u&&r(t.junctionStone,b,u,-.95,t1,v-.032,v)}r(p,f1,96.6,-.95,.95,-.4,de),r(p,94.6,96.6,-2,-.95,-.4,de),r(p,96.6,Wa,-.95,.95,-.4,de),r(t.lawn,96.6,110.75,-4.8,-.95,-.4,de);const x=sc.gardenWall;r(t.stucco,...pa(x.s),-4.76,-4.54,-.4,de+x.heightStart,de+x.heightEnd),r(t.stucco,...pa(x.s),-4.23,-4.07,-.4,de+.15,de+.38),r(t.stucco,Sa,78.2,1.25,1.45,-.4,1.85),r(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+wa(93,.6));for(const f of[83.5,90]){r(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)r(t.timber,f-.45+h*.114,f-.344+h*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const h=x.door.s-.575+f*.048,u=v=>Math.sqrt(Math.max(0,v*v-(h+.024-x.door.s)**2));r(t.painted,h,h+.048,-4.55,-4.46,de,de+1.58+u(.58)),Math.abs(h+.024-x.door.s)<.46&&r(t.timberDark,h,h+.047,-4.47,-4.44,de,de+1.49+u(.46))}const g=Af(t,s);for(const f of ui.planters){const[h,u]=f.s;if(h<71||u>Wa)continue;const[v,b]=[...f.o].sort((z,k)=>z-k),w=z=>Math.max(wa(z,v),wa(z,b),wa(z,.5))+f.height,M=[h,Qa,...Fs.slice().reverse(),u].filter(z=>z>=h&&z<=u);for(let z=1;z<M.length;z++){const k=M[z-1],m=M[z];r(t.painted,k,m,v,b,-.4,w(k),w(m));const y=Math.min(.055,(b-v)*.2);r(t.soil,k+.025,m-.025,v+y,b-y,-.38,w(k)+.006,w(m)+.006);const S=f.height>.3||f.id==="cervantes-alberto-corner-bed";S&&f.coping!=="brick"&&r(t.foliageCore,k+.008,m-.008,v+.074,b-.074,Math.min(w(k),w(m)),w(k)+.89,w(m)+.89);const P=Math.ceil((m-k)/.5);for(let A=0;A<P;A++){const E=(A+.5)/P,_=k+(m-k)*E,G=Z0(_,(v+b)/2,w(k)*(1-E)+w(m)*E);g.shrub(G,_,f.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(b-v)*.4),S?0:1.25)}}f.coping==="brick"&&r(t.terracotta,h,u,v-.015,v+.135,w(h),w(h)+.038)}const i=sc.seatPillar;r(t.stucco,...pa(i.s),-1.8,-.95,-.4,de+i.seatHeight),r(t.stucco,...pa(i.s),-1.8,-1.37,de+i.seatHeight,de+i.pillarHeight),r(t.stucco,118.56,119.29,-1.8,-1.37,de+i.pillarHeight,de+i.crestHeight),r(t.painted,119.4,119.426,-1.753,-1.412,de+.54,de+1.28),r(t.coping,119.426,119.431,-1.723,-1.442,de+.57,de+1.25),r(t.ceramicBlue,118.82,119.03,-1.37,-1.346,de+1.15,de+1.36);const c=sc.brickSteps;for(let f=0;f<c.risers;f++){const h=-.95-f*.28,u=de+c.totalRise*(f+1)/c.risers;r(t.painted,...pa(c.s),h-.28,h,-.4,u-.036);for(let v=0;v<6;v++){const b=c.s[0]+v*.126;r(t.terracotta,b,b+.124,h-.28,h+.015,u-.036,u)}}r(t.terracotta,...pa(c.s),-2.18,-1.79,-.4,de+c.totalRise);for(const[f,h]of n){const u=new X0(h.build(),f);u.receiveShadow=!0,u.castShadow=f!==o,u.name="E1-"+f.name,e.add(u)}return e.add(If(t,o)),e}function pa(t){return[t[0],t[1]]}function Gf({x0:t,x1:o,z0:e,z1:n}){const[s,a]=fe(71.7,-6),[r,d]=fe(123,-6),[l,p]=fe(123,3),[x,g]=fe(71.7,3),i=Math.min(n,Mo.z1),c=new fs([[t,-n],[t,-e],[-118,-e],[r,-d],[s,-a],[x,-g],[l,-p],[-84,-34],[-84,-i],[o,-i],[o,-n]].map(([f,h])=>new Ae(f,h)));return new Nh(c).rotateX(-Math.PI/2)}function Tf(t){const o=new ho;o.name="D2";const e=T0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new R0),n.get(b)}function a(b,w,M=hs(b)){const[z,k]=Us(b,w);return[z,M,k]}const r=[[-70,2],[-2,2],[...ls(...fe(2,-1.03))],[...ls(...fe(2,1.03))],[2,6.49],[44,6.49],[...ls(...Wn(0,-1))],[...ls(...Wn(0,1))],[...ls(...Wn(0,3.6))],[51,2],[105,2]];for(let b=1;b<r.length;b++){const[w,M]=r[b-1],[z,k]=r[b];s(e).quadUV(a(w,-2.4),a(z,-2.4),a(z,k),a(w,M),[w,-2.4],[z,-2.4],[z,k],[w,M]),s(t.stucco).quad(a(w,M),a(z,k),a(z,k,0),a(w,M,0))}function d(b,w,M,z,k,m,y){const[S,P]=Us((w+M)/2,(z+k)/2);s(b).obox(S,P,kr.ax,kr.az,M-w,k-z,m,y)}for(let b=-70;b<105;b++){const w=hs(b);d(t.painted,b,b+1,-2.46,-2.19,0,w+.12),d(t.stucco,b,b+1,-2.65,-2.4,w+.1,w+.42),d(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),w+.4,w+1.96+.05*Math.sin(b))}const l=s0(2269),p=new bi(new Yo(1,1),t.foliageCore,352),x=new Vh;for(let b=0;b<16;b++){const w=-64+b*11+l()*3,M=6+l()*5;d(t.bark,w-.17,w+.17,-5.78,-5.44,0,M);for(let z=0;z<22;z++){const k=z*2.4,[m,y]=Us(w+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));x.position.set(m,M-1.6+l()*3.6,y),x.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),x.rotation.set(.22*l(),k,.33*l()),x.updateMatrix(),p.setMatrixAt(b*22+z,x.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[b,w]of[[-160,-24],[50,180]])s(t.lawn).quad(a(b,-35,-.12),a(w,-35,-.12),a(w,48,-.12),a(b,48,-.12));for(const[b,w]of[[-70,-2],[51,105]])s(t.lawn).quad(a(b,2),a(w,2),a(w,6.5),a(b,6.5));for(const b of[-69,103])d(t.lawn,b-1,b+1,2,14,0,.78),d(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const w=hs(b);if(d(t.painted,b,b+1,6.46,6.58,0,w+.1),b>=3&&b<40){const M=z=>hs(z)-.23*oo((35.5-z)/16,0,1);Po(s(t.lawn),[a(b,6.58,w+.04),a(b+1,6.58,hs(b+1)+.04),a(b+1,9.1,M(b+1)),a(b,9.1,M(b))],0,0)}}for(const[b,w]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=ls(b,w),z=6.78,k=hs(M);d(t.stucco,M-.14,M+.14,z-.14,z+.14,k-.04,k+.052);const m=(y,S,P,A)=>d(y,M-S,M+S,z-S,z+S,k+P,k+A);m(t.ironBlack,.1,0,.29),m(t.ironBlack,.049,.27,2.65),m(t.ironBlack,.17,2.65,2.72),m(t.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const S of[-.14,.14])d(t.ironBlack,M+y-.013,M+y+.013,z+S-.013,z+S+.013,k+2.72,k+3.09);m(t.ironBlack,.2,3.09,3.15),m(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const w=(S,P,A)=>{const[E,_]=fe(S,P*b);return[E,A,_]},M=b<0?-2:2,z=w(2,1.08,.87),k=w(6.4,1.1,.94),m=a(M,6.49,.89),y=a(M,2,.87);if(b>0){const S=w(6.4,2.22,.938);Po(s(t.lawn),[z,m,S,k],0,0)}else Po(s(t.lawn),[y,z,k,m],0,0)}const[g,i]=es,c=s(_l());function f(b,w,M=ll(b,w)){const[z,k]=Wn(b,w);return[z,M,k]}const h=s(t.painted),u=s(Ei()),v=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<v.length;b++){const w=v[b-1],M=v[b],z=zr(w),k=zr(M);if(c.quadUV(f(z,w),f(k,M),f(i,M),f(i,w),[z,w],[k,M],[i,M],[i,w]),M<=3.6){const m=(y,S)=>f(y,S,.88-.001*y);u.quad(m(Na,w),m(Na,M),m(k,M),b===1?m(k,M):m(z,w))}for(const[m,y]of[[z-.1,k-.1],[i,i]]){const S=(P,A)=>f(P,A,.93);h.quad(S(m,w),S(y,M),S(y+.1,M),S(m+.1,w)),h.quad(f(m,w,0),f(y,M,0),S(y,M),S(m,w)),h.quad(S(m+.1,w),S(y+.1,M),f(y+.1,M,0),f(m+.1,w,0)),b===1&&h.quad(f(m,w,0),S(m,w),S(m+.1,w),f(m+.1,w,0)),b===v.length-1&&h.quad(S(y,M),f(y,M,0),f(y+.1,M,0),S(y+.1,M))}}Po(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Po(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(g-.1,5.3,.83),f(g-.1,3.6,.83)],0,0),s(t.stucco).quad(f(g,5.3),f(g,5.3,0),f(i,5.3,0),f(i,5.3)),u.quad(f(0,3.6,.88),f(0,3.6,0),f(g-.1,3.6,0),f(g-.1,3.6,.88)),u.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,w]of n){const M=new X0(w.build(),b);M.name="D2-"+b.name,M.receiveShadow=!0,M.castShadow=b!==e&&w!==c,o.add(M)}return o}function Ef(t,o,e,n){const s=t.outline,a=s.length;function r(b,w){return s.map(([M,z],k)=>{const m=s[(k+a-1)%a],y=s[(k+1)%a],[S,P]=Zn(M-b*Math.sign(y[1]-m[1]),z+b*Math.sign(y[0]-m[0]));return[S,w,P]})}const d=t.height,l=t.wall,p=d-.052,x=r(.012,0),g=r(.012,d-.04),i=r(0,d-.04),c=r(0,d),f=r(l,d),h=r(l,p);function u(b,w,M){for(let z=0;z<a;z++){const k=(z+1)%a;b.quad(w[z],M[z],M[k],w[k])}}u(o,x,g),u(e,g,i),u(e,i,c),u(e,c,f),u(o,f,h);function v(b,w,M){const z=w.map(k=>b.vertex(k,[0,M,0],k[0],k[2]));for(const[k,m,y]of _s.triangulateShape(w.map(([S,,P])=>new Ae(S,P)),[]))b.tri(z[k],z[M>0?y:m],z[M>0?m:y])}return v(n,h,1),v(o,x,-1),p}function qf(t,o,e,n){const{width:s,bottom:a,height:r,projection:d,bars:l,mid:p,frame:x}=t;function g(h,u,v,b,w,M,z){const k=(m,y)=>{const[S,P]=st(x,p+m,-y);return[S,z,P]};Po(h,[k(u,w),k(u,b),k(v,b),k(v,w)],z-M)}const i=s/2,c=d,f=a+r;g(n,-i-.07,i+.07,0,c+.035,a-.055,a),g(o,-i,i,0,.038,a,f);for(const h of[-i,0,i])g(o,h-.025,h+.025,.038,.073,a,f);for(let h=a+.045;h<f-.05;h+=.088)for(const u of[-1,1]){const v=u*i/2;g(o,v-i/2+.028,v+i/2-.028,.038,.06,h,h+.078)}for(let h=0;h<l;h++){const u=-i+h*s/(l-1);g(e,u-.012,u+.012,c-.012,c+.012,a,f)}for(const h of[-1,1]){const u=h*i;g(e,u-.012,u+.012,c/2-.012,c/2+.012,a,f);for(const v of[a+.04,a+.48,f-.1])g(e,u-.016,u+.016,.065,c-.012,v,v+.03)}for(const h of[a+.04,a+.48,f-.1])g(e,-i-.025,i+.025,c+.012,c+.04,h,h+.03)}function Df(t,o){const e=new ho;e.name="MP2";const n=new Map;function s(x){return n.has(x)||n.set(x,new R0),n.get(x)}const a=new R0,r=s("bark");function d(x,g,i,c,f,h,u){const v=new tt(Math.cos(g),0,Math.sin(g)),b=new tt(-v.z,0,v.x);a.seed=u;const w=(M,z)=>ke(x.clone().addScaledVector(v,i*M).addScaledVector(b,c*z).add(new tt(0,f*M-h*M*M-.26*c*Math.abs(z),0)));for(const M of[-1,1])a.quad(w(0,0),w(.48,0),w(.48,M),w(0,M*.03)),a.quad(w(.48,0),w(1,0),w(1,M*.035),w(.48,M))}for(const x of I5){const g=Ef(x,s("stucco"),s("coping"),s("soilMound")),i=x.planting;for(let c=0,f=i.along[0];f<=i.along[1]+1e-6;f+=i.spacing,c++){const h=s0(On(x.id+"-"+c)),[u,v]=Zn(f,i.across),b=new tt(u,g-.009,v);if(i.kind==="mixed"&&c%2)for(let w=0;w<30;w++)d(b,w*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const w=Or(h,o,(z,k,m,y,S)=>Bt(r,z,k,m,y,S),d),M=i.scale*(x.id==="south-lane-right-far-bed"&&c===0?.42:.68);w.shrub(b,h()*6.28,i.scale*i.heightScale*(.93+.16*h()),M)}}}for(const x of cl)qf(x,s("timberDark"),s("ironBlack"),s("terracotta"));const l=T0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=mo;function p(x,g,i){const c=new X0(g.build(),i);c.name="MP2-"+x,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",a,l);for(const[x,g]of n)p(x,g,t[x]);return e.userData.dispose=()=>{e.removeFromParent();for(const x of e.children)x instanceof X0&&x.geometry.dispose();l.dispose()},e}const Ol=t=>{const o=Mh.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},qi=t=>{const o=Ol(t),e=o.outline;return o.hard?e:kh(e,!0,o.corners??.3,o.corners??.3)},P2=t=>[...t,t[0]],Kr=Ol("middle-pool-north-path"),Di=Kr.lines.map(t=>H2(t)),ji=Kr.width/2,jf=yh(Di.map(t=>Y2(t,ji)),Kr.joins,.2),Wf=Vc.difference([P2(qi("middle-pool-north-lawn"))],[P2(_i)]).map(t=>t.map(o=>o.slice(0,-1))),Rf=qi("middle-pool-north-garden"),Cf=qi("middle-pool-north-front-patio"),Lf=(t,o)=>Di.some(e=>Qo(t,o,e)<ji-.12),Ws=A1.terraces.find(t=>t.id==="middle-pool-north-terrace"),mn={ring:Ws.outline,level:Ws.rise,wall:Ws.outline.slice(0,Ws.planting.edges.length+1),wallHeight:Ws.face.height,wallThickness:Ws.face.thickness};function Ff(t,o,e){const n=[];let s=0;return t.forEach((a,r)=>{r&&(s+=Math.hypot(a[0]-t[r-1][0],a[1]-t[r-1][1])),s>=o&&s<=e&&n.push(a)}),n}function Hl(t,o){const e=pr(t,o),n=pr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Nf=Kr.edges.filter(t=>t.kind==="hedge").map(t=>({line:Hl(Ff(Di[t.line],t.span[0],t.span[1]),ji+t.width/2),height:t.height,depth:t.width})),Vf={line:Hl(mn.wall,Ws.planting.inset),height:mn.wallHeight+.45,depth:.8},$f=[...Nf,Vf].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),s=t.filter((a,r)=>r%n===0||r===t.length-1);return s.slice(1).map((a,r)=>{const d=s[r],l=Math.hypot(a[0]-d[0],a[1]-d[1]),p=(a[0]-d[0])/l*.15,x=(a[1]-d[1])/l*.15,g=r===0?0:1,i=r===s.length-2?0:1;return{from:[d[0]-p*g,d[1]-x*g],to:[a[0]+p*i,a[1]+x*i],height:o,depth:e}})}),Jr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Qr(t){const[[o,e],[n,s]]=t.front,a=Math.hypot(n-o,s-e),r=(n-o)/a,d=(s-e)/a,l="mirror"in t&&t.mirror?-1:1;return([p,x])=>[o+r*p-d*x*l,e+d*p+r*x*l]}const Bf=[...$f,...Jr.sides.flatMap(t=>{const o=Qr(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Uf=Jr.sides.flatMap(t=>{const o=Qr(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Of=Jr.sides.flatMap(t=>{const o=Qr(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Hf(t){const o=new ho;o.name="MP1-patios";const e=new R0,n=new R0,s=new R0,a=new R0,r=new R0,d=new R0,l=new R0,p=new R0;for(const[b,...w]of Wf)s.horizontal(b,.012,!0,void 0,w);s.horizontal(Rf,.012),e.horizontal(Cf,.022);for(const[b,...w]of jf)n.horizontal(b,.022,!0,void 0,w);a.horizontal(mn.ring,mn.level),mn.ring.forEach(([b,w],M)=>{const[z,k]=mn.ring[(M+1)%mn.ring.length],m=mn.level;r.quad([b,0,w],[b,m,w],[z,m,k],[z,0,k]),r.quad([z,0,k],[z,m,k],[b,m,w],[b,0,w])});const x=mn.wall,g=pr(x,mn.wallThickness),i=pr(x,-mn.wallThickness),c=g[2][1]<i[2][1]?g:i;sa(r,x.map((b,w)=>({left:c===g?c[w]:b,right:c===g?b:c[w],base:0,top:mn.wallHeight})));for(const b of Jr.sides){const w=Qr(b),M=b.level;for(const z of b.patios){const k=z.ring.map(w);(z.paving==="stone"?n:e).horizontal(k,M),M>.1&&k.forEach(([m,y],S)=>{const[P,A]=k[(S+1)%k.length];r.quad([m,0,y],[m,M,y],[P,M,A],[P,0,A]),r.quad([P,0,A],[P,M,A],[m,M,y],[m,0,y])})}for(const z of b.lawns)s.horizontal(z.map(w),M-.008);"path"in b&&n.horizontal(Y2(H2(b.path),b.pathWidth/2),M+.004);for(const z of b.walls){const k=z.points.map(w),m=z.thickness/2;sa(r,k.map(([y,S],P)=>{const[A,E]=k[Math.max(0,P-1)],[_,G]=k[Math.min(k.length-1,P+1)],T=Math.hypot(_-A,G-E),D=-(G-E)/T*m,W=(_-A)/T*m;return{left:[y-D,S-W],right:[y+D,S+W],base:0,top:z.height}}))}for(const z of b.furniture){const[k,m]=w(z.at),[y,S]=w([z.at[0]+1,z.at[1]]);f(z,k,M,m,Math.atan2(S-m,y-k)+(z.turn??0))}}function f(b,w,M,z,k){const m=Math.cos(k),y=Math.sin(k),S=(E,_)=>[w+m*E-y*_,z+y*E+m*_],P=(E,_,G)=>{const[T,D]=S(E,_);return new tt(T,M+G,D)},A=(E,_,G,T,D,W,q,j=0)=>E.obox(...S(_,G),Math.cos(k+j),Math.sin(k+j),T,D,M+W,M+q);if(b.kind==="table"){A(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const G of[-.33,.33])A(l,_,G,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([_,G,T])=>{const D=Math.cos(T);A(p,_,G,.45,.42,.42,.45);for(const W of[-.21,.21])A(l,_+W,G+.19*D,.035,.035,0,.42),A(l,_+W,G-.2*D,.035,.035,0,.88),A(l,_+W,G,.045,.42,.62,.65);for(const W of[.58,.7,.8])A(p,_,G-.2*D,.4,.022,W,W+.075)})}else if(b.kind==="recliner"){d.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<E.length;_++){const[G,T]=E[_-1],[D,W]=E[_],q=[P(G,-.24,T),P(G,.24,T),P(D,.24,W),P(D,-.24,W)].map(j=>[j.x,j.y,j.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const j of[-.26,.26])Bt(l,P(G,j,T),P(D,j,W),.014)}for(const _ of[-.28,.28])Bt(l,P(-.42,_,.01),P(.3,_,.62),.014),Bt(l,P(.4,_,.01),P(-.4,_,.62),.014),Bt(l,P(-.42,_,.63),P(.32,_,.63),.02)}else if(b.kind==="covered"){const[E,_,G]=b.size,T=d;T.seed=b.color==="green"?2:.3;const D=(j,R)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,V])=>{const Y=P(C*E*j/2,V*_*j/2,R);return[Y.x,Y.y,Y.z]}),W=[D(.97,.02),D(1.03,G*.45),D(1,G-.04),D(.9,G)],q=j=>{T.quad(j[0],j[1],j[2],j[3]),T.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<W.length;j++)for(let R=0;R<4;R++)q([W[j-1][R],W[j-1][(R+1)%4],W[j][(R+1)%4],W[j][R]]);q(W[3])}else if(b.kind==="mat")for(let E=0;E<12;E++)d.seed=E%2?1:0,A(d,-.55+E*.1,0,.1,.85,.004,.016);else if(b.kind==="light")A(l,0,0,.11,.11,0,.3),A(r,0,0,.13,.13,.3,.44),A(l,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")A(r,0,0,.95,.42,0,.98),A(e,0,0,1.05,.52,.98,1.03),A(l,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){d.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const E=8,_=2.62;A(l,0,0,.42,.42,0,.07),Bt(p,P(0,0,.05),P(0,0,_+.06),.021);const G=(D,W)=>Array.from({length:E+1},(q,j)=>{const R=P(Math.cos(j*2*Math.PI/E)*D,Math.sin(j*2*Math.PI/E)*D,W);return[R.x,R.y,R.z]}),T=b.closed?[G(.03,_),G(.1,2.2),G(.14,1.45),G(.07,1.3)]:[G(.03,_),G(1.4,2.12),G(1.4,1.98)];for(let D=1;D<T.length;D++)for(let W=0;W<E;W++){const[q,j,R,C]=[T[D-1][W],T[D-1][W+1],T[D][W+1],T[D][W]];d.quad(q,j,R,C),d.quad(C,R,j,q)}if(!b.closed)for(let D=0;D<E;D++){const[W,q,j]=T[1][D];Bt(p,P(0,0,1.95),new tt(W,q-.02,j).lerp(P(0,0,_-.04),.45),.009)}}}const h=T0({key:"patio-stone",surface:`${Vr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),u=T0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),v=(b,w,M,z=!0)=>{if(!w.idx.length)return;const k=new X0(w.build(),M);k.name="MP1-patio-"+b,k.castShadow=z,k.receiveShadow=!0,o.add(k)};return v("tiles",e,t.terracotta,!1),v("stone",n,h,!1),v("lawns",s,t.lawn,!1),v("walls",r,t.painted),v("soil",a,Ei(),!1),v("cloth",d,u),v("frames",l,t.lounger),v("wood",p,t.timber),o}const Yf="6265801UF1366N_part5",Xf=.515,Zf=.17,Kf=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Jf=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Qf={u:[.35,1.85],top:7.5,over:{y:6}},tu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},eu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Dn={building:Yf,patio:Xf,recess:Zf,fronts:Kf,steps:Jf,corner:Qf,balcony:tu,vines:eu},ou=Dn.fronts,nu=ts.find(t=>t.id===Dn.building).ring,Dr=t=>nu[t];function r1([t,o]){const[e,n]=Dr(t),[s,a]=Dr(o),r=Math.hypot(s-e,a-n),d=(s-e)/r,l=(a-n)/r,p=t<o?1:-1;return{len:r,at:(x,g,i)=>[e+d*x+l*p*i,g,n+l*x-d*p*i]}}const J1=(t,o,e)=>{const[n,s]=Dr(o),[a,r]=Dr(e),d=(a-n)**2+(r-s)**2,l=((t[0]-n)*(a-n)+(t[1]-s)*(r-s))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(a-n),t[1]-s-l*(r-s))<.06},su=[...Dn.fronts,...Dn.steps].map(t=>t.corners),au=[[44,45],[53,55]];function Yl(t,o){const e=n=>J1(t,n[0],n[1])&&J1(o,n[0],n[1]);return su.some(e)?"traced":au.some(e)||J1(t,54,52)&&!J1(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const ru=Dn.vines.map(t=>{const o=r1(t.corners),[e,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...t,path:t.path.map(([r,d])=>o.at(r,d,.06)),out:[s-e,a-n]}});function cu([t,o,,e],n,s=0){const r=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,p)=>{const x=1-2*p/14;return[r+(d-s)*x,e-s-n*x*x]})}function iu(t){var k;const o=new ho;o.name="MP1-west-fronts";const e=new R0,n=new R0,s=new R0,a=new R0,r=new R0,d=new R0,l=new R0,p=new R0,x=new R0,g=(m,y,S,P,A,E,_,G)=>{const[T,,D]=y.at((S+P)/2,0,(A+E)/2),[W,,q]=y.at(0,0,0),[j,,R]=y.at(1,0,0);m.obox(T,D,j-W,R-q,P-S,Math.abs(E-A),_,G);const C=[[S,A],[P,A],[P,E],[S,E]].map(([B,X])=>y.at(B,_,X)),[V,Y,,N]=C;(Y[2]-V[2])*(N[0]-V[0])-(Y[0]-V[0])*(N[2]-V[2])<0||C.reverse(),m.quad(C[0],C[1],C[2],C[3])},i=(m,y,S,P,A=[])=>{const E=[S,...A].flat(),_=q=>q.map(([j,R])=>new Ae(j,R)),G=y.at(0,0,0),T=y.at(0,0,1),D=[T[0]-G[0],0,T[2]-G[2]],W=E.map(([q,j])=>m.vertex(y.at(q,j,P),D,q,j));for(const[q,j,R]of _s.triangulateShape(_(S),A.map(_))){const[C,V,Y]=[q,j,R].map($=>new tt(...y.at(E[$][0],E[$][1],P))),N=V.sub(C).cross(Y.sub(C)).dot(new tt(...D))>0;m.tri(W[q],W[N?j:R],W[N?R:j])}},c=(m,y,S)=>{for(let P=1;P<y.length;P++)m.quad(y[P-1],y[P],S[P],S[P-1]),m.quad(S[P-1],S[P],y[P],y[P-1])},f=m=>{const[y,S,P]=m.opening;return[[y,P],[S,P],...cu(m.opening,m.sag)]},h=(m,y,S)=>{const[P,A,E,_]=y.opening,G=(P+A)/2,T=(A-P)/2,D=j=>_-y.sag*((j-G)/T)**2;if(i(a,m,f(y),-S+.005),y.kind==="window"){for(const j of[P,A-.045])g(s,m,j,j+.045,-S,-S+.05,E,D(j+.02));g(s,m,P,A,-S,-S+.05,E,E+.05),g(s,m,P,A,-S,-S+.05,_-y.sag-.02,_-.01),g(l,m,P-.03,A+.03,-S,.03,E-.045,E);return}const W=y.leaves??2,q=(A-P)/W;for(let j=0;j<W;j++){if(y.ajar&&j>0&&j<W-1||y.ajar&&W===2&&j===0)continue;const R=P+j*q+.008,C=R+q-.016,V=-S+.02,Y=.04,N=Math.min(D(R),D(C));for(const U of[R,C-.06])g(s,m,U,U+.06,V,V+Y,E+.01,Math.min(D(U),D(U+.06)));const $=Array.from({length:7},(U,lt)=>R+(C-R)*lt/6);i(s,m,[[R,N-.1],[C,N-.1],...$.slice().reverse().map(U=>[U,D(U)])],V+Y);const B=N-E,X=B>1.6?[.01,B*.42,B-.12]:[.01,B*.5,B-.12];for(const U of X)g(s,m,R,C,V,V+Y,E+U,E+U+.08);for(let U=E+.12;U<N-.1;U+=.055)g(s,m,R+.05,C-.05,V+.004,V+Y-.01,U,U+.037)}},u=(m,y,S,P)=>{const A=(E,_,G)=>Array.from({length:17},(T,D)=>{const W=2*D/16-1;return m.at((y[0]+y[1])/2+W*((y[1]-y[0])/2+G),S+E+P*(1-W*W),_)});for(const[E,_,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,A(E,G,G),A(_,G,G)),c(n,A(E,0,G),A(E,G,G)),c(n,A(_,0,G),A(_,G,G))},v=(m,y,S,P)=>{const A=(_,G,T)=>new tt(...m.at(_,T,G));g(n,m,y[0],y[1],0,P+.03,S[0]-.09,S[0]),g(l,m,y[0]-.01,y[1]+.01,0,P+.04,S[0],S[0]+.02);for(const _ of[S[0]+.08,S[1]]){Bt(r,A(y[0],P,_),A(y[1],P,_),.011);for(const G of y)Bt(r,A(G,0,_),A(G,P,_),.011)}const E=Math.round((y[1]-y[0])/.1);for(let _=0;_<=E;_++){const G=y[0]+(y[1]-y[0])*_/E;Bt(r,A(G,P,S[0]+.02),A(G,P,S[1]),.007)}},b=(m,y,S)=>{g(n,m,y-.055,y+.055,0,.03,S-.05,S+.42),g(x,m,y-.06,y+.06,.06,.18,S+.04,S+.28);for(const P of[-.065,.05])for(const A of[.055,.17])g(n,m,y+P,y+P+.015,A,A+.015,S+.02,S+.3);g(n,m,y-.08,y+.08,.03,.2,S+.28,S+.32),g(n,m,y-.045,y+.045,.07,.165,S+.32,S+.38),g(n,m,y-.075,y+.075,.03,.195,S,S+.035)};for(const m of ou){const y=r1(m.corners),S=m.from??0,P=(k=m.panels)==null?void 0:k[0],A=_=>P&&_.opening[3]<P.y[1]?P.out:0,E=m.openings.filter(_=>!A(_));if(e.seed=.4,i(e,y,[[S,-.02],[y.len,-.02],[y.len,m.top],[S,m.top]],0,E.map(f)),g(e,y,S,y.len,-.28,-.005,Math.max(5.6,...m.openings.map(_=>_.opening[3]+.04)),m.top-.001),P){const _=m.openings.filter(D=>A(D)>0),[G,T]=P.u;i(e,y,[[G,P.y[0]],[T,P.y[0]],[T,P.y[1]],[G,P.y[1]]],P.out,_.map(f)),c(e,[y.at(T,P.y[0],0),y.at(T,P.y[1],0),y.at(G,P.y[1],0),y.at(G,P.y[0],0)],[y.at(T,P.y[0],P.out),y.at(T,P.y[1],P.out),y.at(G,P.y[1],P.out),y.at(G,P.y[0],P.out)]);for(const D of P.bands)g(n,y,G,T+.05,0,P.out+.05,D,D+.05),g(n,y,G,T+.03,0,P.out+.025,D-.035,D)}for(const _ of m.openings){const G=A(_),T=Dn.recess,D=[...f(_),f(_)[0]],W=G?G-.012:T;c(e,D.map(([q,j])=>y.at(q,j,G)),D.map(([q,j])=>y.at(q,j,G-W))),h({len:y.len,at:(q,j,R)=>y.at(q,j,R+G)},_,W)}if(m.windowHood){const{u:[_,G],y:T,cornice:D,top:W}=m.windowHood,q=m.openings[0].opening;for(const[C,V]of[[_,q[0]-.03],[q[1]+.03,G]])g(n,y,C,V,0,.06,T[0],T[1]);g(n,y,_,G,0,.06,q[3]+.05,T[1]),g(n,y,_-.04,G+.04,0,.1,T[1],T[1]+.05),g(n,y,_-.03,G+.03,0,.05,T[1]+.05,D),g(n,y,_-.17,G+.17,0,.22,D,D+.05);const j=(C,V)=>y.at(C,D+.05,V),R=(C,V)=>y.at(C,W,V);c(n,[j(_-.13,0),j(_-.13,.18),j(G+.13,.18),j(G+.13,0)],[R(_,0),R(_,.05),R(G,.05),R(G,0)]),g(n,y,_-.02,G+.02,0,.08,W,W+.04)}if(m.awning){const{u:[_,G],y:T,drop:D,out:W}=m.awning,q=(P==null?void 0:P.out)??0;g(n,y,_,G,q,q+.12,T-.02,T+.08);const j=(C,V,Y)=>y.at(C,Y,V);c(p,[j(_,q+.04,T),j(G,q+.04,T)],[j(_,q+W,T-D*.5),j(G,q+W,T-D*.5)]);const R=Array.from({length:57},(C,V)=>_+(G-_)*V/56);c(p,R.map(C=>j(C,q+W,T-D*.5)),R.map((C,V)=>j(C,q+W,T-D*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(m.column){const{u:_,y:[G,T]}=m.column,D=W=>new tt(...y.at(_,W,.02));Bt(n,D(G),D(T-.1),.085,.075,14);for(const[W,q]of[[0,.1],[T-G-.16,.095],[T-G-.08,.115]])Bt(n,D(G+W),D(G+W+.05),q,q,14)}m.sill&&g(l,y,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const _ of m.doorHoods??[]){u(y,_.u,_.y,_.rise);const G=m.openings[m.openings.length-1].opening;for(const[T,D]of[[_.u[0]+.06,G[0]-.04],[G[1]+.04,_.u[1]-.06]])g(n,y,T,D,0,.045,Dn.patio,_.y+.02)}for(const _ of m.railings??[])v(y,_.u,_.y,_.out);if(m.cornice){const{u:[_,G],y:T,out:D}=m.cornice;for(const[W,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])g(n,y,_,G,0,D+q-.06,T+W,T+W+.06)}for(const[_,G]of m.lanterns??[])b({len:y.len,at:(T,D,W)=>y.at(T,D,W+((P==null?void 0:P.out)??0))},_,G)}for(const m of Dn.steps){const y=r1(m.corners);i(e,y,[[0,-.02],[y.len,-.02],[y.len,m.top],[0,m.top]],0);const S=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,y.len]:[0,1.2];g(e,y,S[0],S[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,y],top:S,over:P}=Dn.corner,A=r1([54,52]);g(e,A,m,y,-2.1,-.004,-.02,S-.002),g(e,A,m,y,-4.2,-2.1,P.y,S-.002)}{const m=Dn.balcony,y=r1(m.corners),[S,P]=m.u,A=(N,$,B)=>new tt(...y.at(N,$,B)),E=-.68;g(n,y,S,P,E,m.out+.06,m.deck[0],m.deck[1]),g(n,y,S-.02,P+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)g(s,y,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),g(s,y,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),g(s,y,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);g(s,y,S-.05,P+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),g(s,y,S,P,m.out-.09,m.out-.01,m.rail-.06,m.rail),g(s,y,S,P,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=S+.13;N<P-.05;N+=.135)g(s,y,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[S+.03,P-.03]){g(s,y,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),g(s,y,N-.05,N+.05,E,m.out,m.beam,m.beam+.13);for(let $=.1;$<m.out-.12;$+=.135)g(s,y,N-.02,N+.02,$,$+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)Bt(s,A(N,m.braceFoot,E+.03),A(N,m.deck[0]+.02,.1),.05,.05,6);const _=m.roof,[G,T]=_.u,[D,W]=_.eave,q=E-.02,j=Math.hypot(D-q,_.ridge-W),R=(N,$,B)=>y.at(N,B,$),C=.21,V=Math.round((T-G)/C),Y=7;for(let N=0;N<V;N++){const $=G+(N+.5)*(T-G)/V;for(let B=0;B<Y;B++){const X=B/Y,U=(B+1.12)/Y,lt=(it,Pt)=>A($,W+(_.ridge-W)*it+Pt,D+(q-D)*it);d.seed=(N*7+B*13)%17/17,Bt(d,lt(X,.05),lt(Math.min(1,U),.02),.088,.07,10)}}d.quadUV(R(G,D,W),R(T,D,W),R(T,q,_.ridge),R(G,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),d.quadUV(R(T,D,W),R(G,D,W),R(G,q,_.ridge),R(T,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),c(n,[R(G,D-.04,W-.03),R(T,D-.04,W-.03)],[R(G,E,m.beam+.1),R(T,E,m.beam+.1)]),g(n,y,G,T,D-.08,D-.02,W-.09,W);for(const N of[G,T])c(n,[R(N,D-.02,W-.09),R(N,q,W-.09)],[R(N,D-.02,W),R(N,q,_.ridge)]);Bt(d,A(G,_.ridge+.03,q+.04),A(T,_.ridge+.03,q+.04),.1,.1,10)}const w=T0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});w.side=mo;const M=T0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(m,y,S,P=!0)=>{if(!y.idx.length)return;const A=new X0(y.build(),S);A.name="MP1-west-"+m,A.castShadow=P,A.receiveShadow=!0,o.add(A)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",s,t.timber),z("glass",a,t.glass,!1),z("iron",r,t.ironBlack),z("tiles",d,M),z("sills",l,t.terracotta),z("awning",p,w),z("lanterns",x,t.glass,!1),o}const I2=new tt,A2=new tt,_2=new tt;function zs(t,o,e,n){const s=(r,d)=>d.set(t.pos[r*3],t.pos[r*3+1],t.pos[r*3+2]),a=s(o,new tt);s(e,I2).sub(a),s(n,A2).sub(a),_2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),I2.cross(A2).dot(_2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Q1(t,[o,e],n,s,a=14,r=0,d=Math.PI*2){const l=t.vertexCount;let p=0;s.forEach(([g,i],c)=>{const[f,h]=s[Math.max(0,c-1)],[u,v]=s[Math.min(s.length-1,c+1)],b=Math.hypot(u-f,v-h)||1,w=(v-h)/b,M=-(u-f)/b;c&&(p+=Math.hypot(g-f,i-h));for(let z=0;z<=a;z++){const k=r+(d-r)*z/a;t.vertex([o+Math.cos(k)*g,n+i,e+Math.sin(k)*g],[Math.cos(k)*w,M,Math.sin(k)*w],(g||.01)*k,p)}});const x=a+1;for(let g=1;g<s.length;g++)for(let i=0;i<a;i++){const c=l+(g-1)*x+i,f=l+g*x+i;s[g-1][0]>0&&zs(t,c,c+1,f),s[g][0]>0&&zs(t,c+1,f+1,f)}}function G2(t,o,e,n,s,a){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,s-.03+Math.sin(f)*.03]}),l=[[0,n],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,n]],p=o.slice(1).map((c,f)=>{const h=o[f],u=Math.hypot(c[0]-h[0],c[1]-h[1]);return[(c[0]-h[0])/u,(c[1]-h[1])/u]}),x=([c,f])=>[-f*a,c*a];let g=0;const i=[];p.forEach((c,f)=>{const h=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),u=[f,f+1].map((v,b)=>{const w=b?p[f+1]:p[f-1],M=x(c),z=w?x(w):M,k=w&&c[0]*w[0]+c[1]*w[1]>.8,m=[M[0]+z[0],M[1]+z[1]],y=2/Math.max(m[0]**2+m[1]**2,.8),S=[m[0]*y,m[1]*y],P=Math.hypot(...m),A=k?[m[0]/P,m[1]/P]:M;return l.map(([E,_],G)=>{const[T,D]=l[Math.max(0,G-1)],[W,q]=l[Math.min(l.length-1,G+1)],j=Math.hypot(W-T,q-D),R=-(q-D)/j,C=(W-T)/j,V=[o[v][0]+S[0]*E,_,o[v][1]+S[1]*E];return{at:V,id:t.vertex(V,[A[0]*R,C,A[1]*R],g+b*h,_)}})});f||i.push(u[0].map(v=>v.at)),f===p.length-1&&i.push(u[1].map(v=>v.at));for(let v=1;v<l.length;v++){const[b,w,M,z]=[u[0][v-1].id,u[1][v-1].id,u[1][v].id,u[0][v].id];zs(t,b,w,M),zs(t,b,M,z)}g+=h}),i.forEach((c,f)=>{const h=f?p[p.length-1]:[-p[0][0],-p[0][1]],u=c.map(v=>t.vertex(v,[h[0],0,h[1]],0,v[1]));for(let v=1;v<u.length-1;v++)zs(t,u[0],u[v],u[v+1])})}function lu(t,o,e,n){const s=o.reduce((g,i)=>g+i[0],0)/o.length,a=o.reduce((g,i)=>g+i[1],0)/o.length,r=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[g,i,c]of r)o.forEach(([f,h],u)=>{const[v,b]=o[(u+o.length-1)%o.length],[w,M]=o[(u+1)%o.length];let z=M-b,k=-(w-v);const m=Math.hypot(z,k);z*(f-s)+k*(h-a)<0&&(z=-z,k=-k);const y=Math.sqrt(1-c*c);t.vertex([f-z/m*g,i,h-k/m*g],[z/m*y,c,k/m*y],u*.03,i)});const l=o.length;for(let g=1;g<r.length;g++)for(let i=0;i<l;i++){const c=(i+1)%l,f=d+(g-1)*l,h=d+g*l;zs(t,f+i,f+c,h+i),zs(t,f+c,h+c,h+i)}const p=t.vertex([s,n,a],[0,1,0],0,0),x=d+(r.length-1)*l;for(let g=0;g<l;g++)zs(t,p,x+g,x+(g+1)%l)}function He(t,o,e,n,s,a,r,d){t.obox(...st(o,(e+n)/2,(s+a)/2),o.ax,o.az,n-e,a-s,r,d)}function an(t,o,e,n,s,a=0){const r=e/2+a,d=o+n+a,l=(r*r+s*s)/(2*s),p=Math.asin(r/l);return[[t-r,o],...Array.from({length:15},(x,g)=>{const i=-p+2*p*g/14;return[t+Math.sin(i)*l,d-l+Math.cos(i)*l]}),[t+r,o]]}function hu(t,o,e,n,s){const a=e/2,r=(a*a+n*n)/(2*n),d=Math.asin(a/r),l=p=>Array.from({length:17},(x,g)=>{const i=-d+2*d*g/16;return[t+Math.sin(i)*p,o-r+Math.cos(i)*p]});return[...l(r),...l(r+s).reverse()]}function cr(t,o,e,n,s,a,r,d){const p=[[s,s+.1],...d?[[d-.045,d+.045]]:[],[a-.06,a]];for(const[g,i]of[[e,e+.055],[n-.055,n]])He(t,o,g,i,r,r+.035,s,a);for(const[g,i]of p)He(t,o,e+.055,n-.055,r+.003,r+.035,g,i);const x=(g,i,c)=>{const[f,h]=st(o,g,i);return[f,c,h]};for(let g=1;g<p.length;g++){const i=p[g-1][1],c=p[g][0],f=Math.round((c-i)/.046),h=(c-i)/f;for(let u=0;u<f;u++){const v=i+u*h,b=e+.055,w=n-.055;t.quad(x(w,r+.006,v),x(b,r+.006,v),x(b,r+.03,v+h*1.05),x(w,r+.03,v+h*1.05)),t.quad(x(w,r+.016,v-.011),x(b,r+.016,v-.011),x(b,r+.006,v),x(w,r+.006,v))}}}function du(t,o,e,n){const{frame:s,width:a,depth:r}=I3,d=to+2.72,l=.27,p=z=>6.09+.56*z,x=(z,k,m,y)=>[[z,m],[k,m],[k,y],[z,y]],g=(z,k,m)=>{const[y,S]=st(s,z,k);return[y,m,S]};function i(z,k,m,y,S,P){const _=Array.from({length:z},(T,D)=>a*(D+.5)/z),G=_.map(T=>an(T,S,.91,P,.14));Fe(t,s,k,k+.26,x(0,a,m,y),G);for(const T of _){Fe(o,s,k+.14,k+.19,an(T,S,.91,P,.14,.01));for(const[D,W]of[[T-.91/2,T-.005],[T+.005,T+.91/2]])cr(o,s,D,W,S+.01,S+P-.14,k+.1,S+P*.52)}}i(2,0,-.02,d-.18,to,2.14),i(3,l,d-.02,p(l)-.035,d+.035,2.6),Fe(t,s,-.22,r+.12,x(-.025,a+.025,d-.21,d)),Fe(t,s,-.265,-.205,x(-.06,a+.06,d-.11,d-.035));const c=H0(st(s,a,0),[s.cx,s.cz]);for(const z of[0,a-.105])Fe(t,c,z,z+.105,[[.02,d],[l+.02,d],[l+.02,p(l)],[.02,p(.02)]]);Fe(t,c,-.08,.06,x(l,1.05,d-.02,p(l)-.055));for(const z of[.11,a/2,a-.11])Fe(o,c,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){Fe(o,s,f-.038,f+.038,x(.055,a-.055,z,z+.055));for(const k of[.09,a-.09])He(o,s,k-.032,k+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const k=.09+(a-.18)*z/24,m=z%8===0,y=m?.043:.022;He(o,s,k-y,k+y,f-y,f+y,m?d:d+.13,m?p(f)-.12:d+1.02)}const h=-.34,u=(z,k,m,y,S,P)=>Fe(o,c,m,y,[[z,p(z)+P-S],[k,p(k)+P-S],[k,p(k)+P],[z,p(z)+P]]);u(h,l+.035,-.09,a+.09,.085,0),u(f-.065,f+.065,.015,a-.015,.12,-.08),Fe(t,s,h-.025,h+.02,x(-.1,a+.1,p(h)-.09,p(h)+.01));const v=e.seed;e.seed=n;const b=16,w=2,M=(l-h)/w;for(let z=0;z<b;z++){const k=(a+.18)*(z+.5)/b-.09;for(let m=0;m<w;m++){const y=(S,P,A)=>{const E=Math.PI*P/8,_=(S?.088:.111)-A,G=h+m*M+(S?M+.012:-.053);return g(k-_*Math.cos(E),G,p(G)+.003+_*Math.sin(E))};for(let S=0;S<8;S++)e.quad(y(!1,S,0),y(!0,S,0),y(!0,S+1,0),y(!1,S+1,0)),e.quad(y(!1,S,0),y(!1,S+1,0),y(!1,S+1,.016),y(!1,S,.016)),m===0&&e.quad(y(!1,S,.016),y(!1,S+1,.016),y(!0,S+1,.016),y(!0,S,.016))}}e.seed=v}const fu=0,Ac=1,uu=2,pu=3,_c=4,Gc=5,T2=6,ir=[];function mu(t,o,e){return ul(t,o)?(ir.push({p:t,q:o,height:e}),!0):!1}function Tc(t,o,e,n){const s=r=>n*k0(o,...r)[1]-e-.02,a=[];for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+1)%t.length],p=s(d),x=s(l);if(p>=0&&a.push(d),p*x<0){const g=p/(p-x);a.push([d[0]+(l[0]-d[0])*g,d[1]+(l[1]-d[1])*g])}}return a}function vu(t){const o=new ho;o.name="NP1-gateway-patio";const e=new R0,n=new R0,s=new R0,a=new R0,r=new R0,d=new R0,l=new R0;n.horizontal(T1,.012);for(const v of[qe,wn])n.horizontal(v.outline,.008);n.horizontal(zh(qe),to),s.horizontal(Tc(wn.outline,vn,xn.width/2,-1),wn.rise+.012);for(const v of hl(qe)){const b=n1(qe),w=qe.face.thickness,M=[...p1(v,b*(w-.02)),...p1(v,b*1.12).reverse()],z=Tc(M,vn,Hn.across,1),k=Math.sign(k0(rr,...v[0])[1]);s.horizontal(Tc(z,rr,Pn.width/2,k),to+.012)}p(vn,xn.stair.risers,xn.stair.tread,xn.width,0),p(rr,Pn.risers,Pn.tread,Pn.width,.01);for(const v of[qe,wn])for(const b of gu(v))v===qe&&Math.hypot(b[0][0]-v.outline[1][0],b[0][1]-v.outline[1][1])<.001&&(b[0]=st(vn,.025,Hn.across)),G2(e,b,v.face.thickness,-.03,uc(v),n1(v));{const{r:v,across:b,front:w,back:M}=Hn,z=w+v,k=uc(qe),m=(P,A)=>st(vn,P,b+A),y=e.vertexCount,S=Array.from({length:17},(P,A)=>m(z-v*Math.sin(A*Math.PI/16),-v*Math.cos(A*Math.PI/16)));lu(e,[...S,m(M,v),m(M,-v)],-.03,k);for(let P=3*y;P<e.pos.length;P+=3){const A=k0(vn,e.pos[P],e.pos[P+2])[0];if(A>=z||e.pos[P+1]<0)continue;const E=Math.min(1,(z-A)/v),_=Math.sqrt(1-E*E);e.pos[P+1]-=v*(1-_);const G=new tt(e.nor[P],e.nor[P+1],e.nor[P+2]),T=E/Math.max(_,.01);G.set(G.x-T*G.y*vn.ax,G.y,G.z-T*G.y*vn.az).normalize(),e.nor[P]=G.x,e.nor[P+1]=G.y,e.nor[P+2]=G.z}}{const v=bs,[b,w,M,z]=v.outline,k=v.face.thickness;G2(e,[b,w],k,-.03,uc(v),n1(v));const m=p1([b,w],n1(v)*(k-.02)),y=v.rise+.012;s.horizontal([...m,M,z],y);for(const[S,P]of[[m[1],M],[M,z],[z,m[0]]])e.quad([S[0],-.03,S[1]],[P[0],-.03,P[1]],[P[0],y,P[1]],[S[0],y,S[1]])}qe.edges.forEach((v,b)=>{if(v.kind!=="end"||v.open||b===Pn.edge)return;const{a:w,b:M,n:z}=pi(qe,b),k=qe.face.thickness;e.obox((w[0]+M[0])/2+z[0]*k/2,(w[1]+M[1])/2+z[1]*k/2,(M[0]-w[0])/Math.hypot(M[0]-w[0],M[1]-w[1]),(M[1]-w[1])/Math.hypot(M[0]-w[0],M[1]-w[1]),Math.hypot(M[0]-w[0],M[1]-w[1]),k,-.03,to-.004)});for(const{p:v,q:b,height:w}of ir)!fl(v,b)&&!Sr.some(M=>ma(M,v)&&ma(M,b))&&Fe(e,H0(v,[b[0]-v[0],b[1]-v[1]]),0,.2,qs(0,Math.hypot(b[0]-v[0],b[1]-v[1])+.15,-.02,w));Sr.forEach(x),du(e,a,l,Ac);for(const v of Zc)i(v);function p(v,b,w,M,z){const k=M/2-z,m=to/b,y=(b-1)*w,S=.055;for(let P=0;P<b;P++){const A=P*w,E=m*(P+1),_=P===b-1,G=v===vn&&P===0,T=_?y+.001:A+w+.02,D=Array.from({length:9},(q,j)=>[A-.022-.012*Math.sin(j*2.7+P*1.9)-(j%8?0:-.014),-k+2*k*j/8]);if(G){const q=[[T,-k],[.21,-k-.055],[.105,-k-.12]];for(let R=0;R<=6;R++){const C=Math.PI*R/12;q.push([.068-.085*Math.sin(C),-k-.065-.085*Math.cos(C)])}D.unshift(...q);const j=[...D,[T,k]].map(([R,C])=>st(v,R+.012,C));for(let R=1;R<j.length;R++){const[C,V]=j[R-1],[Y,N]=j[R];e.quad([C,-.03,V],[Y,-.03,N],[Y,E-S,N],[C,E-S,V])}n.horizontal([[.22,-k],[-.11,-k],[-.11,-k-.28],[.22,-k-.28]].map(([R,C])=>st(v,R,C)),.014)}else He(e,v,A,_?y+.05:y,-k,k,P?m*P-.01:-.03,E-S);const W=[...D,[T,k],...G?[]:[[T,-k]]].map(([q,j])=>st(v,q,j));n.horizontal(W,E),G&&n.horizontal(W,E-S,!1);for(let q=0;q<(G?D.length:D.length-1);q++){const[j,R]=[W[q],W[q+1]];n.quad([j[0],E-S,j[1]],[R[0],E-S,R[1]],[R[0],E,R[1]],[j[0],E,j[1]]),n.quad([R[0],E-S,R[1]],[j[0],E-S,j[1]],[j[0],E,j[1]],[R[0],E,R[1]])}}}function x(v,b){const{length:w,door:M}=v,{ax:z,az:k,cx:m,cz:y,ox:S,oz:P}=v.frame,A=H0([S-m*z1,P-y*z1],[z,k]),E=ir.find(U=>ma(v,U.p)&&ma(v,U.q)),_=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),G=.34,T=Math.min(0,...ir.filter(U=>ma(v,U.p)&&ma(v,U.q)).map(U=>k0(A,...U.p)[0])),D=to+3.88,W=v.windows.map(U=>({...U,height:1.36,rise:.17})),q=W.map(U=>an(U.at,D,U.width,U.height,U.rise));let j=to,R=0;M&&(R=k0(A,...M.at)[0],j=to+(M.step??0),q.push(an(R,j,M.width,M.height,M.rise))),Fe(e,A,0,G,qs(T,w,-.02,_),q),He(e,A,T,w,-.03,G+.02,_,_+.05);for(const U of W){const[lt,it,Pt]=[U.at-U.width/2,U.at+U.width/2,D+U.height-U.rise];Fe(a,A,.11,.16,an(U.at,D,U.width,U.height,U.rise,.01));for(const[Ct,Nt]of[[lt,U.at-.004],[U.at+.004,it]])cr(a,A,Ct,Nt,D+.01,Pt+.02,.07,D+.6);l.seed=Ac,He(l,A,lt-.06,it+.06,-.03,.1,D-.025,D)}if(W.length===2){const U=(W[0].at+W[1].at)/2,lt=st(A,U,.015);Q1(e,lt,D,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),He(e,A,U-.085,U+.085,-.075,.03,D+1.05,D+1.11)}if(!M)return;const C=W.length===1,V=C?-.12:0,Y=M.lanterns.map(U=>R-U);if(C){const U=Math.min(...Y)-.2,lt=Math.max(...Y)+.2,it=W[0];Fe(e,A,V,0,qs(U,lt,-.02,D-.1),[an(R,j,M.width,M.height,M.rise)]);for(const[Nt,a0,kt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])Fe(e,A,V-kt,.004,qs(U-kt,lt+kt,D+Nt,D+a0));const Pt=it.width/2,Ct=D+it.height;Fe(e,A,-.045,0,qs(it.at-Pt-.13,it.at+Pt+.13,D-.04,Ct+.52),[an(it.at,D,it.width,it.height,it.rise)]);for(const[Nt,a0,kt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])Fe(e,A,-.045-kt,.004,qs(it.at-Pt-.13-kt,it.at+Pt+.13+kt,Ct+Nt,Ct+a0))}M.surround&&Fe(e,A,-.04,0,an(R,to,M.width,M.height,M.rise,M.surround),[an(R,j,M.width,M.height,M.rise)]),M.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([U,lt],it)=>Fe(e,A,-.04-U,0,hu(R,j+M.height+(M.surround??0)+.1+lt,M.hood+it*.05,M.rise,it===2?.045:.052)));const N=R-M.width/2,$=R+M.width/2,B=j+M.height-M.rise,X=.2;if(M.leaves==="louvred"){Fe(a,A,X,X+.05,an(R,j,M.width,M.height,M.rise,.01));for(let U=0;U<4;U++)cr(a,A,N+M.width*U/4+.003,N+M.width*(U+1)/4-.003,j+.015,B+.02,X-.04,j+.96);He(a,A,N,$,X-.045,X,B+.02,B+.06)}else{Fe(d,A,X+.06,X+.1,an(R,j,M.width,M.height,M.rise,.01)),Fe(r,A,X,X+.055,an(R,j,M.width,M.height,M.rise,.01),[qs(N+.08,$-.08,j+.005,B-.05)]);for(const[U,lt]of[[N+.08,R-.004],[R+.004,$-.08]]){for(const[it,Pt]of[[U,U+.085],[lt-.085,lt]])He(r,A,it,Pt,X+.012,X+.06,j+.02,B-.05);for(const[it,Pt]of[[j+.02,j+.3],[j+.95,j+1.01],[B-.14,B-.05]])He(r,A,U,lt,X+.016,X+.06,it,Pt)}l.seed=Gc;for(const U of[R-.05,R+.05])He(l,A,U-.012,U+.012,X-.03,X+.012,j+.98,j+1.1);for(const U of[-1,1]){const lt=st(A,U<0?N+.045:$-.045,X-.02),it=st(A,U<0?N+.19:$-.19,V-.16),Pt=H0(U<0?lt:it,U<0?[it[0]-lt[0],it[1]-lt[1]]:[lt[0]-it[0],lt[1]-it[1]]),Ct=Math.hypot(it[0]-lt[0],it[1]-lt[1]),Nt=H0(st(Pt,Ct,0),[-Pt.ax,-Pt.az]);for(const a0 of[Pt,Nt])cr(r,a0,0,Ct,j+.015,B-.04,-.04,j+.86);He(r,Pt,.01,Ct-.01,-.005,.005,j+.015,B-.04)}}if(M.step){const U=M.width/2+.08;He(e,A,R-U,R+U,-.34,.02,to-.01,j-.03),l.seed=fu,He(l,A,R-U-.01,R+U+.01,-.36,X+.05,j-.03,j+.006)}for(const U of Y)g(A,U,C&&U>Math.min(...Y)-.2?V:0,to+1.62);b===0&&Q1(e,st(A,w-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function g(v,b,w,M){const z=st(v,b,w-.115);He(e,v,b-.03,b+.03,w-.08,w,M+.06,M+.12),He(e,v,b-.045,b+.045,w-.015,w,M-.12,M+.2),Q1(e,z,M,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=Gc;for(let k=0;k<8;k++){const m=(k+.5)*Math.PI/4;l.obox(z[0]+Math.cos(m)*.0705,z[1]+Math.sin(m)*.0705,-Math.sin(m),Math.cos(m),.024,.008,M-.12,M+.1)}}function i(v){const b=H0(v.at,ml(v.turn??0)),w=to,M=(k,m,y)=>{const[S,P]=st(b,k,m);return new tt(S,w+y,P)},z=(k,m,y,S)=>{const[P,A,E,_]=[k,m,y,S].map(G=>[G.x,G.y,G.z]);l.quad(P,A,E,_),l.quad(_,E,A,P)};if(v.kind==="dining-set"){const k=Ia.length/2,m=Ia.width/2;for(let S=0;S<7;S++){const P=-m+Ia.width*S/7+.0025,A=-m+Ia.width*(S+1)/7-.0025;l.seed=pu+S*.05,He(l,b,-k,k,P,A,w+.713,w+.74);const E=(_,G)=>M(_,G,.713).toArray();l.quad(E(-k,P),E(k,P),E(k,A),E(-k,A))}l.seed=_c;for(const S of[-m+.09,m-.09])He(l,b,-k+.05,k-.05,S-.02,S+.02,w+.66,w+.714);for(const S of[-k+.08,k-.08]){He(l,b,S-.02,S+.02,-m+.09,m-.09,w+.66,w+.714);for(const P of[-m+.09,m-.09])He(l,b,S-.025,S+.025,P-.025,P+.025,w,w+.714)}const y=(v.seats??6)/2;for(const S of[-1,1])for(let P=0;P<y;P++){const A=(P-(y-1)/2)*.6,E=T=>S*(m+.06+T),_=.24,G=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let T=1;T<G.length;T++){const[D,W]=G[T-1],[q,j]=G[T];l.seed=T2,z(M(A-_+.02,E(D),W),M(A+_-.02,E(D),W),M(A+_-.02,E(q),j),M(A-_+.02,E(q),j)),l.seed=_c;for(const R of[-_,_])Bt(l,M(A+R,E(D),W),M(A+R,E(q),j),.013)}l.seed=_c,Bt(l,M(A-_,E(.56),.95),M(A+_,E(.56),.95),.013);for(const T of[-_,_])Bt(l,M(A+T,E(.02),0),M(A+T,E(.03),.64),.014),Bt(l,M(A+T,E(.5),0),M(A+T,E(.4),.42),.014),Bt(l,M(A+T,E(0),.64),M(A+T,E(.5),.66),.018)}}else if(v.kind==="wrapped-parasol"){l.seed=uu,He(l,b,-.25,.25,-.25,.25,w,w+.09),He(l,b,-.21,.21,-.21,.21,w+.09,w+.14),l.seed=T2;const k=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],m=18,y=([S,P],A)=>Array.from({length:m+1},(E,_)=>{const G=_*2*Math.PI/m,T=P*(1+.1*Math.sin(G*5+A*.5)+.05*Math.sin(G*3-A));return M(Math.cos(G)*T,Math.sin(G)*T,S)});for(let S=1;S<k.length;S++){const P=y(k[S-1],S-1),A=y(k[S],S);for(let E=0;E<m;E++)z(P[E+1],P[E],A[E],A[E+1])}}else if(v.kind==="chiminea"){const k=v.at;l.seed=Ac,Q1(l,k,w,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=Gc;for(let A=0;A<3;A++){const E=A*2*Math.PI/3+.4;Bt(l,M(Math.cos(E)*.12,Math.sin(E)*.12,.25),M(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const m=Zc.find(A=>A.kind==="dining-set").at,y=Math.hypot(m[0]-k[0],m[1]-k[1]),S=[(m[0]-k[0])/y,(m[1]-k[1])/y],P=H0([k[0]+S[0]*.205,k[1]+S[1]*.205],[-S[1],S[0]]);Fe(l,P,-.03,.03,an(0,w+.3,.2,.22,.09))}}const c=T0({key:"gateway-lime",surface:`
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
}`}),f=T0({key:"gateway-stone",surface:`${Vr}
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
}`}),h=T0({key:"gateway-pieces",surface:`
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
}`}),u=(v,b,w,M=!0)=>{if(!b.idx.length)return;const z=new X0(b.build(),w);z.name="NP1-"+v,z.castShadow=M,z.receiveShadow=!0,o.add(z)};return u("paving",n,f,!1),u("soil",s,t.soilMound,!1),u("white",e,c),u("shutters",a,t.timberDark),u("doors",r,t.timberDark),u("glass",d,t.glass,!1),u("pieces",l,h),o}const qs=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],ma=(t,o)=>{const[e,n]=k0(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function gu(t){const o=[],e=t.edges.map((r,d)=>r.kind==="face"&&!t.openings.some(l=>l.edge===d)),n=e.length,s=e.findIndex((r,d)=>r&&!e[(d+n-1)%n]);let a=!1;for(let r=0;r<n;r++){const d=(s+r)%n;if(!e[d]){a=!1;continue}const{a:l,b:p}=pi(t,d);a||o.push([l]),o[o.length-1].push(p),a=!0}return o}const ni=.026,Xl=46,ws=Xl*ni/2;function wu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new _1(e);s.colorSpace=yi;const a=Gr(s,new I0(.95,.94,.89),"W1-letters"),r=[],d=[],l=[];let p=13.21,x=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(x+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[h,u]of[[0,1],[1,1],[0,0],[1,0]])r.push(...ke(Z0(p+(.5-h)*.079,.968,2.063+(u-.5)*.167))),d.push((x+h)*116/1536,u);const f=x*4;l.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,x++}const g=new jo;g.setAttribute("position",new Ge(r,3)),g.setAttribute("uv",new Ge(d,2)),g.setAttribute("aSeed",new Ge(new Array(r.length/3).fill(0),1)),g.setIndex(l),g.computeVertexNormals(),a.side=mo;const i=new X0(g,a);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function xu(t,o,e,n){const s=e("ironBlack"),a=e("ironGreen");function r(p,x,g,i){const c=i/2;o("lanternPane",p-c*.82,p+c*.82,x-c*.82,x+c*.82,g,g+i*1.32);for(const h of[-1,1])for(const u of[-1,1]){const v=Z0(p+h*c*.78,x+u*c*.78,g),b=Z0(p+h*c,x+u*c,g+i*1.35);Bt(s,v,b,.01),Bt(s,b,Z0(p,x,g+i*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,x-c*.86,x+c*.86,g-.014,g+.014),o("ironBlack",p-c*1.15,p+c*1.15,x-c*1.15,x+c*1.15,g+i*1.31,g+i*1.36);const f=(h,u,v)=>ke(Z0(p+(h===0||h===3?-u:u),x+(h<2?-u:u),g+i*v));for(let h=0;h<4;h++){const u=(h+1)%4;s.quad(f(u,c*1.15,1.36),f(h,c*1.15,1.36),f(h,.018,1.86),f(u,.018,1.86))}Bt(s,Z0(p,x,g+i*1.72),Z0(p,x,g+i*2.07),.035,.012)}function d(p,x,g,i,c){const f=p-g/2,h=p+g/2;o("painted",f-.055,h+.055,x-.19,x+.08,i-.19,i),o("terracotta",f-.05,h+.05,x-.205,x+.12,i,i+.032),o("painted",f-.07,h+.07,x-.18,x+.08,c,c+.085),o("painted",f-.105,h+.105,x-.21,x+.04,c+.085,c+.14);const u=Math.round(g/.109);for(let v=0;v<=u;v++){const b=f+v*g/u;o("ironGreen",b-.009,b+.009,x-.169,x-.15,i+.03,c)}for(const v of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,h+.012,x-.178,x-.153,v,v+.021);for(const b of[f,h])o("ironGreen",b-.011,b+.011,x-.16,x+.06,v,v+.021)}}n.forEach(({s:p,face:x,width:g,sill:i,head:c},f)=>{if(f)for(const u of[-1,1]){const v=p+u*g*.25;o("timberBench",v-g*.245,v+g*.245,x+.077,x+.122,i,c);for(const b of[-1,1]){const w=v+b*(g*.25-.032);o("timberDark",w-.029,w+.029,x+.047,x+.079,i,c)}for(let b=i+.09;b<c-.05;b+=.055)o("timberDark",v-g*.25+.061,v+g*.25-.061,x+.064,x+.08,b,b+.043)}if(!f){o("timberBench",p-.405,p+.405,x+.092,x+.122,i,c),o("timber",p-.322,p+.322,x+.07,x+.092,i+.092,c-.1),o("timberBench",p-.295,p+.295,x+.062,x+.07,i+.123,c-.128);for(const v of[-1,1]){const b=p+v*.37;o("timberDark",b-.036,b+.036,x+.035,x+.1,i,c)}for(let v=0;v<48;v++){const b=p-.48+v*.02;o("painted",b,b+.02,x-.064,x+.014,i-.15-.045*Math.sin(Math.PI*(v%12)/12),i)}o("terracotta",p-.5,p+.5,x-.052,x+.119,i-.044,i+.011);for(const v of[-1,1]){const b=p+v*(g/2+.055);o("painted",b-.055,b+.055,x-.047,x+.02,i-.14,c+.043)}const u=[[p-ws,c]];for(let v=0;v<Xl;v++){const b=v*ni-ws,w=p+((v+1)*ni-ws),M=2.59+.122*Math.cos(5.1*b);u.push([p+b,M],[w,M]),o("painted",p+b,w,.804,1.32,M-.006,M+.065),o("coping",p+b,w,.846,.99,M-.043,M-.005)}u.push([p+ws,c]),Fe(e("stucco"),Bs,.985,1.26,u);return}o("stucco",p-g/2,p+g/2,x,x+.047,i,i+.49),o("stucco",p-g/2,p+g/2,x,x+.047,c-.23,c),o("terracotta",p-g/2,p+g/2,x-.02,x+.06,i+.49,i+.515),o("stucco",p-g/2-.035,p+g/2+.035,x-.148,x+.005,0,i-.19),o("painted",p-g/2-.05,p+g/2+.05,x-.175,x-.14,0,.756),d(p,x,g,i,c),o("timberDark",p-.48,p+.48,x-.011,x+.025,4.18,5.54),d(p,x,.96,4.18,5.54);const h=p+.99;o("ironBlack",h-.05,h+.05,x-.045,x+.02,2.42,2.86),Bt(s,Z0(h,x,2.56),Z0(h,x-.45,2.56),.017);for(let u=0;u<22;u++){const v=b=>Z0(h,x-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Bt(s,v(u*.237),v((u+1)*.237),.008)}for(const u of[.093,.303]){const v=b=>Z0(h,x-u+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Bt(s,v(.3*b),v(.3*(b+1)),.006)}r(h,x-.44,2.565,.225)}),wu(t,o);for(const[p,x,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,x,g-.032,g,3.52,3.6),o("stucco",p,x,g-.12,1.93,6.23,6.36),o("coping",p,x,g-.19,g-.12,6.29,6.36);const i=Math.ceil((x-p)/.166);for(let c=0;c<i;c++){const f=p+(c+.5)*(x-p)/i;Bt(e("roof"),Z0(f,g-.2,6.39),Z0(f,1.95,6.54),.083,.071,10)}}Bt(e("painted"),Z0(19.63,1.046,.59),Z0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Bt(a,Z0(19.63,1.046,p),Z0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const x=-1.93+p*.031,g=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,x,x+.031,1.97,g),o("painted",8.8,9.2,x,x+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Bt(a,Z0(9.58,-1.88,1.05),Z0(9.58,-1.88,3.58),.057,.034,10),Bt(a,Z0(9.58,-1.88,1.05),Z0(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const x=-.905+p*.0314;o("steel",10.046,10.152,x,x+.006,.577,.581)}for(let p=0;p<3;p++)for(let x=0;x<2;x++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*x,-1.17+.11*x,.578,.581);function l(p,x,g,i,c,f){const h=(b,w)=>ke(Z0(b,w,Ma(b)+f)),u=[h(x,i),h(x,c),h(g,c),h(g,i)];e(p).quad(u[0],u[1],u[2],u[3]);const v=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const w=u[b],M=u[(b+1)%4];e(p).quad([w[0],w[1]-v,w[2]],[M[0],M[1]-v,M[2]],M,w)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)l("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,x,g,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=x-i/2,f=x+i/2,h=p-g/2,u=p+g/2;if(l("ironBlack",h,u,c,f,.003),l(p<15?"coping":"ironGreen",h+.012,u-.012,c+.012,f-.012,.005),p>15){for(let v=c+.025;v<f-.018;v+=.016)l("ironBlack",h+.018,u-.018,v,v+.005,.0065);if(p<29)for(let v=h+.025;v<u-.018;v+=.022)l("ironBlack",v,v+.004,c+.018,f-.018,.0075);for(const v of[-.019,.019])l("ironBlack",p-.01,p+.01,x+v-.015,x+v+.015,.009)}else l("ironBlack",p-.013,p+.013,x-.011,x+.011,.007)}}const E2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function bu(t,o){const e=new ho;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new R0),n.get(f)}const a=(f,h,u)=>{const[v,b]=f===$r?Mi(h):fe(f,h);return[v,u,b]},r=(f,h,u,v,b,w,M)=>{if(f==="coping"){Po(s(f),[a(h,v,M),a(h,b,M),a(u,b,M),a(u,v,M)],M-w);return}const[z,k]=fe((h+u)/2,(v+b)/2);w>0&&s(f).quad(a(h,v,w),a(u,v,w),a(u,b,w),a(h,b,w)),s(f).obox(z,k,Bs.ax,Bs.az,u-h,b-v,w,M)};function d(f,h,u,v=!0){const b=new X0(h.build(),u);b.name=f,b.receiveShadow=!0,b.castShadow=v,e.add(b)}const l=new R0;for(let f=1;f<qa.length;f++){const[h,u]=qa[f-1],[v,b]=qa[f],w=f===4?1.12:1.03;l.quad(a(h,-w,u),a(h,w,u),a(v,w,b),a(v,-w,b));for(const M of[-1,1]){if(M<0&&h===10.1)continue;const z=w*M,k=[a(h,z,0),a(v,z,0),a(v,z,b),a(h,z,u)];M<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const p=s("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),p.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function x(f,h,u,v){p.quad(a(f,h,0),a(f,u,0),a(f,u,v),a(f,h,v))}x(2,-1.03,1.03,.85),x(11.5,-1.12,-1.5,.57),x(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const h=f<0?-1.08:.99,u=h+.09,v=s("painted"),b=Ma(2)+.023,w=Ma(6.4)+.023;v.quad(a(2,h,b),a(2,u,b),a(6.4,u,w),a(6.4,h,w));for(const[M,z,k]of[[2,6.4,u],[6.4,2,h]])v.quad(a(M,k,0),a(z,k,0),a(z,k,Ma(z)+.023),a(M,k,Ma(M)+.023));v.quad(a(2,h,0),a(2,u,0),a(2,u,b),a(2,h,b)),v.quad(a(6.4,u,0),a(6.4,h,0),a(6.4,h,w),a(6.4,u,w))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(f,h,u,v)=>({left:fe(f,h),right:fe(f,u),base:0,top:v});sa(s("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),sa(s("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(f,h,u,v){const{s:b,face:w,width:M,sill:z,head:k}=E2[f],m=b-M/2,y=b+M/2,S=f===0?1.26:1.91;f===0?Fe(s("stucco"),Bs,w,S,[[h,0],[u,0],[u,v],[b+ws,v],[b+ws,k],[y,k],[y,z],[m,z],[m,k],[b-ws,k],[b-ws,v],[h,v]]):Fe(s("stucco"),Bs,w,S,[[h,0],[u,0],[u,v],[h,v]],[[[m,z],[y,z],[y,k],[m,k]]]),r("timberDark",m,y,w+.12,w+.18,z,k),f&&r("painted",h,u,w-.05,w,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new X0(new yo(.48,1.05,vs.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(vs.x,vs.soil/2,vs.z),c.receiveShadow=!0,e.add(c),xu(e,r,s,E2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var h;f instanceof X0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((h=f.material.map)==null||h.dispose(),f.material.dispose()))})};for(const[f,h]of n)d("W1-"+f,h,t[f]);return e}const Rs=.051;function yu(t){const o=new ho;o.name="Eva-steps",o.position.set(tn.ox,0,tn.oz),o.rotation.y=Math.atan2(-tn.az,tn.ax);const e=new R0,n=new R0,[s,a]=ue.across;ue.risers.forEach((l,p)=>{const x=ue.risers[p+1]??ue.end,g=.5*(p+1)/ue.risers.length,i=g-Rs;e.box(l,0,s,x,i,a),n.box(l,i,s,l+Rs,g,a),n.quad([l+Rs,i,s],[l+Rs,g,s],[x,g,s],[x,i,s]),n.quad([x,i,a],[x,g,a],[l+Rs,g,a],[l+Rs,i,a]),n.quad([x,i,s],[x,g,s],[x,g,a],[x,i,a])});function r(l,p,x){const g=(h,u)=>e.vertex([h,u,l],[0,0,x],h,u),i=g(0,0),c=g(p,0),f=g(p,.5*p/ue.end);e.tri(i,x>0?c:f,x>0?f:c)}r(-.64,ue.end,-1),r(s,ue.risers[0],1);for(const[l,p]of[[-1.05,-.64],[a,1.05]])e.quad([ue.end,0,l],[ue.end,0,p],[ue.end,.5,p],[ue.end,.5,l]);const d=T0({key:"eva-stone",surface:`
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
}`});for(const l of[new X0(e.build(),t.painted),new X0(n.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const jr=$c.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Mu="elena-south-lawn-west-wall",Cs=(t,o)=>H0(t,[o[0]-t[0],o[1]-t[1]]),lr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function rs(t){return(o,e,n,s,a,r,d)=>{const[l,p]=st(t,(e+n)/2,(s+a)/2);o.obox(l,p,t.ax,t.az,Math.abs(n-e),Math.abs(a-s),r,d)}}function Ec(t,o,e,n){for(let s=1;s<o.length;s++){const a=o[s-1],r=o[s];rs(Cs(a,r))(t,-.012,lr(a,r)+.012,-e/2,e/2,0,n)}}function qc(t,o,e,n,s=!1,a=!1,r){const d=e/2,l=Math.min(.02,d*.68),p=o.map(([c,f])=>new Ae(c,f)),x=[],g=(c,f,h=0)=>{const u=[];r!==void 0&&(h=Math.max(h,r-n));const v=(b,w,M,z)=>u.push(t.vertex([c.x-f.y*b,w>0?w+h:0,c.y+f.x*b],[-f.y*M,z,f.x*M],b,w));v(-d,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const M=(b<0?w:5-w)*Math.PI/10;v(b*(d-l+l*Math.cos(M)),n-l+l*Math.sin(M),b*Math.cos(M),Math.sin(M))}v(d,0,1,0),x.push(u)},i=p.length;p.forEach((c,f)=>{const h=c.clone().sub(p[(f+i-1)%i]).normalize(),u=p[(f+1)%i].clone().sub(c).normalize();if(!s&&(f===0||f===i-1)){if(g(c,f===0?u:h,a&&f===0?le:0),a&&f===0){const z=k0(ae,c.x,c.y)[0],k=u.x*ae.ax+u.y*ae.az;g(c.clone().addScaledVector(u,(zo-z)/k),u,le)}return}const v=Math.atan2(h.cross(u),h.dot(u));if(Math.abs(v)<.001){g(c,u);return}const b=d+.006,w=c.clone().addScaledVector(h,-b*Math.tan(Math.abs(v)/2)),M=w.clone().addScaledVector(new Ae(-h.y,h.x),Math.sign(v)*b);for(let z=0;z<=10;z++){const k=v*z/10,m=w.clone().rotateAround(M,k),y=a&&f===1?le*k0(ae,m.x,m.y)[0]/zo:0;g(m,new Ae(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),y)}}),s&&x.push(x[0]);for(let c=1;c<x.length;c++){const f=x[c-1],h=x[c];for(let u=1;u<f.length;u++)t.tri(f[u-1],f[u],h[u]),t.tri(f[u-1],h[u],h[u-1])}if(!s)for(const c of[x[0].slice().reverse(),x[x.length-1]]){const f=c.map(v=>t.pos.slice(v*3,v*3+3)),h=new tt().subVectors(new tt(...f[1]),new tt(...f[0])).cross(new tt().subVectors(new tt(...f[f.length-1]),new tt(...f[0]))).normalize(),u=f.map(v=>t.vertex(v,[h.x,h.y,h.z],0,v[1]));for(let v=2;v<u.length;v++)t.tri(u[0],u[v-1],u[v])}}function ku(t){const{s:o,o:e}=ms.lamp,n=(a,r)=>st(Qe,o+a,e+r),s=(a,r,d=16,l=[0,0])=>{const p=r.map(([g,i])=>Array.from({length:d},(c,f)=>{const h=.081+(g-2.802)*.045/.333,u=(f+.5)*2*Math.PI/d,v=d===4?Math.SQRT2:1,[b,w]=n(i*v*Math.cos(u)+l[0]*h,i*v*Math.sin(u)+l[1]*h);return[b,g,w]})),x=(g,i)=>a.horizontal(p[g].map(([c,,f])=>[c,f]),r[g][0],i);x(0,!1);for(let g=1;g<p.length;g++)for(let i=0;i<d;i++){const c=(i+1)%d;a.quad(p[g-1][i],p[g][i],p[g][c],p[g-1][c])}x(p.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const r of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[a,r]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function zu(t,o,e,n,s){const a=new R0;for(const kt of jr)a.horizontal(kt,.098);const r=new X0(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const d=new R0;for(const kt of $c.borders){const r0=kt.id==="cervantes-elena-lawn-1-curb",b0=r0?[jr[0][3],...kt.points]:kt.points;qc(d,b0,.106,.145,!1,r0)}const l=$c.regions.find(kt=>kt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const kt of ta.planters)qc(d,kt.ring,kt.wall,kt.height,!0);const p=H0(Ue.origin,Ue.along),x=Ue.steps[0],[g,i]=k0(ae,...st(p,x.width/2+.07,x.back)),c=.235,f=(Ue.bed.height-c)*zo/le;qc(d,[[5.02,.85],[f,.85],[g,.85],[g,i]].map(([kt,r0])=>st(ae,kt,r0)),.14,c,!1,!0,Ue.bed.height);const u=new X0(d.build(),o.lawnLime);u.name="elena-lawn-lime",u.receiveShadow=u.castShadow=!0,e.add(u);const v=(kt,r0,b0,Xt,_t)=>{const P0=rs(kt),c0=r0-b0/2,Zt=r0+b0/2,v0=Math.sign(_t);for(let t0=0;t0<10;t0++){const O=c0+b0*t0/10;P0(t.timberDark,O,O+b0/10-.004,_t,_t+v0*.033,.07,Xt)}for(const t0 of[c0-.09,Zt])P0(t.painted,t0,t0+.09,_t,_t+v0*.085,0,Xt+.12);P0(t.painted,c0-.1,Zt+.1,_t,_t+v0*.12,Xt,Xt+.12),P0(t.terra,c0-.04,Zt+.04,_t,_t+v0*.2,0,.1),P0(t.ironB,Zt-.17,Zt-.08,_t+v0*.03,_t+v0*.094,1,1.046)};for(const kt of mr.walls.filter(r0=>r0.id.startsWith("elena-south-")))for(let r0=1;r0<kt.points.length;r0++){const b0=kt.points[r0-1],Xt=kt.points[r0],_t=Cs(b0,Xt),P0=lr(b0,Xt),c0=kt.thickness/2,Zt=rs(_t),v0=kt.id==="elena-south-mouth-patio-wall"&&r0===1,t0=v0?.765:0,O=v0?.142:0;if(v0&&Zt(t.painted,0,P0,-c0,c0,0,O),Zt(t.painted,t0,P0,-c0,c0,O,kt.height),Zt(t.painted,t0-.025,P0+.025,-c0-.03,c0+.03,kt.height,kt.height+.065),v0){const rt=c0+.03;t.painted.horizontal([st(_t,t0-.025,-rt),st(_t,P0+.025,-rt),st(_t,P0+.025,rt),st(_t,t0-.025,rt)],kt.height,!1)}for(const rt of kt.doors){const[ct]=k0(_t,rt.at[0],rt.at[1]);ct>0&&ct<P0&&v(_t,ct,rt.width,rt.height,-c0)}for(const rt of ms.climbers.filter(ct=>ct.wall===kt.id&&ct.segment===r0-1)){const ct=rt.side==="west"?1:-1;s.push({p:st(_t,rt.from,ct*c0),q:st(_t,rt.to,ct*c0),n:[ct*_t.cx,ct*_t.cz],top:rt.height+.24,base:rt.height*.46})}if(kt.id===Mu&&r0===1){const rt=ms.sign;[...rt.plaques].reverse().forEach((ct,dt)=>{const[zt,at]=st(_t,rt.from+rt.plaqueWidth/2+dt*(rt.plaqueWidth+rt.gap),-c0);n.push({x:zt,z:at,y:rt.y,nx:-_t.cx,nz:-_t.cz,text:ct,w:rt.plaqueWidth,h:rt.plaqueHeight,darkTiles:!0})})}}for(const kt of ms.facade){const r0=rs(Cs(kt.face[0],kt.face[1]));for(const b0 of kt.boxes)r0(t.painted,b0.along[0],b0.along[1],-b0.out[1],-b0.out[0],b0.y[0],b0.y[1])}const b=ta.planters.find(kt=>kt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),ku(t);const{wall:w,pergola:M,steps:z}=jn,[k,m]=w.points,y=Cs(k,m);Ec(t.painted,w.points,w.thickness,w.height),Ec(t.painted,w.points,w.thickness+.05,.14),v(y,w.door.along,w.door.width,w.door.height,w.thickness/2);const[S,P]=M.points,A=Cs(S,P),E=lr(S,P),_=rs(A),G=M.depth/2,T=M.width/2;for(const kt of[0,E])_(t.ironG,kt-T/2,kt+T/2,-.05,.05,0,M.height),_(t.ironG,kt-T,kt+T,-.08,.08,0,.18),_(t.painted,kt-T,kt+T,-G,G,M.height-.1,M.height+.04);const D=new fs;D.moveTo(-.1,0),D.quadraticCurveTo(E/2,.36,E+.1,0),D.lineTo(E+.1,.13),D.quadraticCurveTo(E/2,.49,-.1,.13),D.closePath();const W=new Ls(D,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(A.az,A.ax));for(const kt of[-G,0,G-.094]){const r0=new X0(W,o.painted),[b0,Xt]=st(A,0,kt);r0.position.set(b0,M.height,Xt),r0.castShadow=r0.receiveShadow=!0,e.add(r0)}for(let kt=0;kt<=12;kt++){const r0=kt/12,b0=M.height+.105+.18*(1-(2*r0-1)**2);_(t.timberDark,r0*E-.022,r0*E+.022,-G-.06,G+.06,b0,b0+.05)}const q=ya.planter,j=si;Ec(t.painted,[...j,j[0]],q.wall,q.height),t.coir.horizontal(j,q.height-.025);const R=rs(q1);R(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((kt,r0)=>{const b0=z.risers[r0+1]??z.end,Xt=Un*(r0+1)/z.count;R(t.painted,kt,b0,-.41,.41,0,Xt),R(t.terra,kt+.065,b0,-.39,.39,Xt,Xt+.004)});const C=rs(tn),V=Fn.gatewayAlong,Y=Fn.opening/2,N=.51+Fn.height;for(const kt of[-1,1]){C(t.painted,V-.15,V+.15,kt*Y,kt*(Y+Fn.pierWidth),0,N);for(let r0=0;r0<=9;r0++){const b0=V-.95+r0*.09;C(t.ironG,b0-.01,b0+.01,kt*.816,kt*.842,.54,N-.08)}for(const r0 of[.54,.73,1.52,N-.3,N-.1])C(t.ironG,V-.97,V-.12,kt*.807,kt*.85,r0,r0+.03)}C(t.painted,V-.15,V+.15,-Y-Fn.pierWidth,Y+Fn.pierWidth,N,N+Fn.headHeight),C(t.painted,V-.2,V+.2,-Y-.33,Y+.33,N+Fn.headHeight,N+Fn.headHeight+.07);const $=ya.gateway,[B,X]=$.points,U=Cs(B,X),lt=rs(U),it=Cs(ya.lane.from,ya.lane.to),Pt=-k0(it,...B)[1]/(U.ax*it.cx+U.az*it.cz),[Ct,Nt]=$.opening.map(kt=>Pt+kt),a0=$.pier;lt(t.painted,0,Ct,-.125,.125,0,$.height),lt(t.painted,Nt,lr(B,X),-.125,.125,0,$.height);for(const kt of[Ct-a0.width,Nt])lt(t.painted,kt,kt+a0.width,-.37/2,a0.depth/2,0,a0.height);lt(t.painted,Ct,Nt,-.125,.125,$.height,a0.height),lt(t.painted,Ct-.46,Nt+.46,-.23,.23,a0.height,a0.height+.1);for(let kt=0;kt<14;kt++)lt(t.ironB,Nt-.042,Nt,.11+kt*.106,.126+kt*.106,.05,1.95);for(const kt of[.05,.88,1.92])lt(t.ironB,Nt-.046,Nt,.11,1.51,kt,kt+.04)}const si=[...ya.planter.ring,...jn.cap.ring.slice(1,-1).reverse()];function Su(t){const o=O0+.3,e=O0+P1+.12,n=na/2+.04;for(const{side:s,bays:a}of Va){const r=(d,l,p,x,g,i,c)=>{const[f,h]=st(M0,(l+p)/2,s*(x+g)/2);d.obox(f,h,M0.ax,M0.az,p-l,g-x,i,c),i>0&&d.horizontal(Se(M0,l,p,s*x,s*g),i,!1)};for(const d of a)r(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,Kn-.005,5.8),r(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,Kn);r(t.stucco,.003,1.02,o-.005,O0+1.005,Kn-.005,5.76),r(t.painted,-.32,.035,O0-.115,o+.018,0,.74),r(t.painted,-.33,.048,O0-.126,o+.028,.74,.776)}}const q2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Dc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Pu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:q2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:q2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Dc}],Iu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Au(t,o){const e=(n,[s,a])=>{const r=n.to[0]-n.from[0],d=n.to[1]-n.from[1],l=Math.hypot(r,d),p=((s-n.from[0])*r+(a-n.from[1])*d)/l;return p>-.05&&p<l+.05&&Math.abs((s-n.from[0])*d-(a-n.from[1])*r)/l<.12};return Pu.find(n=>e(n,t)&&e(n,o))}function _u(t,o,e,n){const s=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),a=[(e.to[0]-e.from[0])/s,(e.to[1]-e.from[1])/s],r=a[0]*o.d[0]+a[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=u=>d+(r?u:-u),p=(u,v,b)=>[o.p[0]+o.d[0]*u+o.n[0]*v,b,o.p[1]+o.d[1]*u+o.n[1]*v],x=(u,v,b,w,M,z,k)=>{const[m,,y]=p((v+b)/2,(w+M)/2,0);u.obox(m,y,o.d[0],o.d[1],Math.abs(b-v),Math.abs(M-w),z,k)},g=(u,v,b,w=[])=>{const M=u.vertexCount,z=[v,...w].flat(),k=[o.n[0],0,o.n[1]];for(const[y,S]of z)u.vertex(p(y,b,S),k,y,S);const m=y=>y.map(([S,P])=>new Ae(S,P));for(const[y,S,P]of _s.triangulateShape(m(v),w.map(m))){const[A,E,_]=[z[y],z[S],z[P]];(E[0]-A[0])*(_[1]-A[1])-(E[1]-A[1])*(_[0]-A[0])>0?u.tri(M+y,M+P,M+S):u.tri(M+y,M+S,M+P)}},i=u=>Math.min(.24,u*.16),c=(u,v=0)=>{const b=l(u.u),w=u.width/2+v,M=i(u.width),z=[[b-w,u.y],[b+w,u.y]];for(let k=0;k<=14;k++){const m=1-k/7;z.push([b+m*w,u.top+v-M*m*m])}return z},f=u=>l(u)>=0&&l(u)<o.len,h=e.openings.filter(u=>l(u.u)-u.width/2>0&&l(u.u)+u.width/2<o.len);g(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,h.map(u=>c(u)));for(const u of h){const v=c(u),b=l(u.u),w=u.width/2,M=i(u.width);v.forEach(([m,y],S)=>{const[P,A]=v[(S+1)%v.length],E=[p(m,0,y),p(P,0,A),p(P,-.17,A),p(m,-.17,y)];t.painted.quad(E[0],E[1],E[2],E[3]),t.painted.quad(E[3],E[2],E[1],E[0])}),g(u.kind==="window"?t.glass:t.timberDark,v,-.17+.01);const z=m=>u.top-M*((m-b)/w)**2,k=-.17+.02;if(u.kind==="window"){x(t.timberDark,b-.03,b+.03,k,k+.03,u.y,u.top-.01);for(const m of[.28,.54,.8])x(t.timberDark,b-w,b+w,k,k+.025,u.y+(u.top-u.y)*m,u.y+(u.top-u.y)*m+.03);for(const m of[-1,1])x(t.timberDark,b+m*(w+.02)-.02,b+m*(w+.02)+.02,0,.42,u.y+.02,u.top-M),x(t.timberDark,b+m*(w-.03)-.03,b+m*(w-.03)+.03,k,k+.04,u.y,u.top-M);x(t.timberDark,b-w-.05,b+w+.05,0,.09,u.y-.06,u.y)}else{const m=u.width>1.4?4:2,y=u.width/m;for(let S=0;S<m;S++){const P=b-w+S*y+.012,A=P+y-.024,E=Math.min(z(P),z(A))-.03;for(const[_,G]of[[P,P+.055],[A-.055,A]])x(t.timber,_,G,k,k+.04,u.y+.02,E);for(const _ of[u.y+.02,u.y+(E-u.y)*.46,E-.08])x(t.timber,P,A,k,k+.038,_,_+.08);if(u.kind==="door")for(const[_,G]of[[.12,.44],[.55,.94]])x(t.timber,P+.1,A-.1,k,k+.03,u.y+(E-u.y)*_,u.y+(E-u.y)*G);else for(let _=u.y+.13;_<E-.09;_+=.058)x(t.timber,P+.05,A-.05,k+.004,k+.03,_,_+.036)}u.y<.3&&x(t.timberDark,b+.03,b+.06,k+.04,k+.08,1.02,1.12),u.y<.3?x(t.terra,b-w,b+w,-.17,.02,0,u.y+.005):x(t.painted,b-w-.08,b+w+.08,0,.09,u.y-.07,u.y)}if(u.hood){const y=w+.3,S=Array.from({length:17},(P,A)=>{const E=2*A/16-1;return[b+E*y,u.top+.36-M*1.1*E*E]});for(let P=0;P<16;P++)for(const[A,E,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=S[P],[D,W]=S[P+1],q=j=>{t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])};q([p(G,A,T+E),p(D,A,W+E),p(D,A,W+_),p(G,A,T+_)]),q([p(G,0,T+_),p(D,0,W+_),p(D,A,W+_),p(G,A,T+_)]),q([p(G,0,T+E),p(D,0,W+E),p(D,A,W+E),p(G,A,T+E)])}}if(u.rail){const m=u.y,y=w+.12;x(t.painted,b-y,b+y,0,.24,m-.09,m),x(t.ironB,b-y,b+y,.2,.23,m+.93,m+.96);for(let S=b-y;S<=b+y+.01;S+=.115)x(t.ironB,S-.007,S+.007,.208,.222,m,m+.93);for(const S of[-1,1])x(t.ironB,b+S*y-.01,b+S*y+.01,0,.23,m+.93,m+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:u,to:v,top:b}=e.bay,[w,M]=[l(u),l(v)].sort((y,S)=>y-S),z=e.openings.find(y=>y.y<.3&&y.u>u&&y.u<v),k=[[w,0],[w,b],[M,b],[M,0]],m=c(z,.02).slice(2);g(t.stucco,[...k,[l(z.u)+z.width/2+.02,0],...m,[l(z.u)-z.width/2-.02,0]],.09);for(const y of[w,M])for(const S of[!1,!0]){const P=[p(y,0,0),p(y,.09,0),p(y,.09,b),p(y,0,b)];S&&P.reverse(),t.stucco.quad(P[0],P[1],P[2],P[3])}for(const[y,S,P]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])x(t.painted,w-y+.09,M+y-.09,0,y,b+S,b+P)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:u,to:v,floor:b,depth:w}=e.balcony,[M,z]=[l(u),l(v)].sort((T,D)=>T-D);x(t.timberDark,M,z,0,w,b-.1,b),x(t.painted,M-.04,z+.04,0,w+.05,b-.2,b-.1);const k=o.H-.42;for(const T of[M+.07,z-.07]){x(t.timberDark,T-.055,T+.055,w-.13,w-.02,b,k),Bt(t.timberDark,new tt(...p(T,.01,b-.95)),new tt(...p(T,w*.62,b-.2)),.05),x(t.timberDark,T-.03,T+.03,0,w-.1,b+.88,b+.94);for(let D=.1;D<w-.15;D+=.125)x(t.timberDark,T-.016,T+.016,D,D+.032,b,b+.88)}x(t.timberDark,M,z,w-.11,w-.04,b+.88,b+.94);for(let T=M+.17;T<z-.12;T+=.125)x(t.timberDark,T-.016,T+.016,w-.09,w-.058,b,b+.88);x(t.timberDark,M,z,w-.14,w,k,k+.14);const m=w+.3,y=k+.16,S=o.H+.02,P=Math.hypot(m,S-y),A=z-M+.3,E=[p(M-.15,m,y),p(z+.15,m,y)],_=[p(z+.15,0,S),p(M-.15,0,S)];t.roof.quadUV(E[1],E[0],_[1],_[0],[A,0],[0,0],[0,P],[A,P]),t.roof.quadUV(E[0],E[1],_[0],_[1],[0,0],[A,0],[A,P],[0,P]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(E[0]),G(E[1]),G(_[0]),G(_[1])),t.soffit.quad(G(_[1]),G(_[0]),G(E[1]),G(E[0])),x(t.eaveClay,M-.15,z+.15,m-.05,m+.03,y-.07,y+.05)}for(const[u,v]of e.lamps){if(!f(u))continue;const b=l(u);x(t.painted,b-.07,b+.07,0,.03,v-.02,v+.34),x(t.lantern,b-.055,b+.055,.04,.15,v+.03,v+.27);for(const z of[-1,1])for(const k of[.035,.145])x(t.painted,b+z*.06-.01,b+z*.06+.01,k,k+.018,v,v+.3);x(t.painted,b-.085,b+.085,.02,.18,v+.29,v+.33),x(t.painted,b-.075,b+.075,.025,.17,v-.02,v+.02);const[w,,M]=p(b,.1,0);n.push({x:w,y:v+.15,z:M,hanging:!1})}}function Gu(t,o,e,n){const s=Math.min(1,o),a=new Ve,r=new tt,d=new vr,l=new gn,p=new tt,x=new I0;function g(P,A,E,_,G,T){const D=T();for(let W=0;W<5;W++){const q=W%2?-1:1,j=E+(W<2?.38:W<4?.02:-.46),R=A+q*(W<2?1.25:W<4?.59:.13);d.set(j,R,q*I(T,.12,.56),"YXZ");const C=_*I(T,.82,1.12)*(W===4?.78:1);a.compose(P,l.setFromEuler(d),r.set(1.16*C,C,C)),x.setRGB(.044+D*.048,.116+D*.056,.027+D*.01),t.add(a,x.multiplyScalar(G*(.74+.13*W)*I(T,.84,1.14)))}}const i=s0(2459);for(const P of e.slice(-6,-4)){const A=P.getAttribute("position");for(let E=0;E<240*s;E++){p.fromBufferAttribute(A,Math.floor(i()*A.count));const[_,G]=k0(M0,p.x,p.z),T=p.y-j0;if(_>8.43||T<.62||Math.abs(G)<.57||Math.abs(G)>1.48)continue;const D=Y0.smoothstep(T,.73,1.26),W=Math.atan2(p.x-M0.ox-M0.ax*8.25-M0.cx*Math.sign(G),p.z-M0.oz-M0.az*8.25-M0.cz*Math.sign(G));g(p,W,1.45-.77*D,I(i,.058,.093),.46+.84*D,i)}}const{from:c,to:f}=co.lane,h=H0(c,[f[0]-c[0],f[1]-c[1]]),u=s0(2974),v=Math.atan2(-h.cx,-h.cz);for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),[_,G]=st(h,A,E);for(let T=0;T<9*s;T++){const D=.29+.345*((T*.618+u()*.23)%1),W=I(u,.105,.177)*(D>.56?.67:1),[q,j]=st(h,A+I(u,-.065,.065),E-W);n(_,Math.min(.32,D-.024),G,q,D,j,.004,.0015);const R=v+I(u,-.54,.54);g(p.set(q,D,j),R,1.88-1.78*D,I(u,.061,.087),.22+1.52*D,u),g(p.lerp(new tt(_,Math.min(.32,D-.024),G),.25),R+.68,1.34,.074,.23+.88*D,u)}}const b=s0(297419),[w,M]=st(h,19.85,1.04),z=Math.atan2(h.ax,h.az),k=new tt(w,.265,M);for(let P=0;P<Math.ceil(32*Math.sqrt(s));P++){const A=(P*.618+b()*.14)%1,E=.255+.338*A,_=I(b,.89,1.005),G=I(b,19.936,19.98)-.045*A*A,[T,D]=st(h,G,_);n(w,k.y,M,T,E,D,.005,.0017),g(p.set(T,E,D),z,1.46-.81*A,I(b,.071,.087),.67+.67*A,b),g(p.lerp(k,.32),v,1.26,.079,.53+.41*A,b)}const m=new tt,y=[[1.3,.84,1.03,.04],[2.2,1.13,.9,-.08],[4.7,1.39,.86,.09],[5.6,1.73,.72,.04]];for(const[P,A,E,_]of y){const[G,T]=st(_e,P,1.09),D=.36+.18*(A-.4);n(G,.308,T,G,D,T,.034,.022);const W=[[-.195,.56,.204,.151,.14],[P===2.2?.016:.188,.59,P===2.2?.094:.197,.163,.148],[_,.58+(A-.58)*.5,.255,.172,(A-.58)*.5]];for(const[q,[j,R,C,V,Y]]of W.entries()){const N=s0(280600+Math.round(P*10)*3+q),[$,B]=st(_e,P+j,1.068);n(G,D,T,$,R,B,.017,.009);const X=new Yo(1,1),U=X.getAttribute("position");for(let it=0;it<U.count;it++){const Pt=U.getX(it),Ct=U.getY(it),Nt=U.getZ(it),a0=1+.084*Math.sin(6*Pt+5*Ct+3*Nt+P),[kt,r0]=st(_e,P+j+C*Pt*a0+_*Ct*.35,1.068+V*Nt*a0);U.setXYZ(it,kt,R+Y*Ct*a0,r0)}X.computeVertexNormals(),e.push(X);const lt=Math.ceil((24+Y*72)*Math.sqrt(s));for(let it=0;it<lt;it++){const Pt=3*Math.floor(N()*U.count/3);p.fromBufferAttribute(U,Pt).lerp(m.fromBufferAttribute(U,Pt+1),N()),p.lerp(m.fromBufferAttribute(U,Pt+2),1-Math.sqrt(N()));const Ct=(p.y-R)/Y,Nt=Math.atan2(p.x-$,p.z-B),a0=I(N,.079,.113);g(p,Nt,1.33-.83*Ct,a0,E*(.94+.39*Ct),N)}}}const S=s0(297465);for(const P of[6.5,7.4])for(let A=0;A<6;A++){const E=P+(A-2.5)*.126,[_,G]=st(_e,E,.841),T=I(S,.442,.476);n(_,.31,G,_,T,G,.007,.004);const D=new Yo(1,1).scale(.079,.086,.012).rotateY(-Math.atan2(_e.az,_e.ax)).translate(_,T,G);e.push(D);const W=D.getAttribute("position");for(let q=0;q<Math.ceil(18*Math.sqrt(s));q++){const j=3*Math.floor(S()*W.count/3);p.fromBufferAttribute(W,j).lerp(m.fromBufferAttribute(W,j+1),S());const R=(p.y-T)/.086;g(p,v,1.14-.62*R,.018,.95+.38*R,S)}}}function Tu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density);function s(i,c,f,h){const u=c[0]-i[0],v=c[1]-i[1],b=c[2]-i[2],w=Math.hypot(u,v,b);if(w<1e-4)return;const M=Math.min(.25,f*.55/w),z=Math.min(.25,h*.55/w);e(i[0]-M*u,i[1]-M*v,i[2]-M*b,c[0]+z*u,c[1]+z*v,c[2]+z*b,f,h)}const a=wn.planting,r=qe.planting;g(jc(D2(wn.outline,-.07),2),wn.rise+.09,wn.rise+a.height,s0(31701),1),dl.forEach((i,c)=>g(jc(i,2),to+.13,to+r.height,s0(31690+c),0));const[d,l,p]=t.deckRow,x=[[d,p-.29],[d,p+.29],[l,p+.29],[l,p-.29]];g(jc(x,2),.09,.82,s0(31671),0,!0);function g(i,c,f,h,u,v=!1){const b=qu(i,.17),w=b.length,M=9,z=.13,k=X=>{if(X>M-4){const lt=(X-M+4)*Math.PI/6;return[f-z+Math.sin(lt)*z,(1-Math.cos(lt))*z]}const U=X/(M-3);return[c+(f-z-c)*U,(u?.2:.13)*(1-Y0.smoothstep(U,0,.45))]},m=(X,U)=>{const[lt,it]=k(X),[Pt,Ct]=b[U%w],[Nt,a0]=dr(b,U%w),kt=.024*Math.sin(Pt*4.1+lt*3.4)+.02*Math.sin(Ct*6.3-lt*5)+.012*Math.sin((Pt+Ct)*13+lt*9);return new tt(Pt-Nt*(it+kt),lt+(X?kt*.8:0),Ct-a0*(it+kt))},y=[],S=(X,U,lt)=>y.push(...X.toArray(),...U.toArray(),...lt.toArray()),P=hr(b)>0;for(let X=0;X<M-1;X++)for(let U=0;U<w;U++){const[lt,it,Pt,Ct]=[m(X,U),m(X,U+1),m(X+1,U+1),m(X+1,U)];P?(S(lt,Pt,it),S(lt,Ct,Pt)):(S(lt,it,Pt),S(lt,Pt,Ct))}const A=b.map((X,U)=>m(M-1,U));for(const[X,U,lt]of _s.triangulateShape(A.map(it=>new Ae(it.x,it.z)),[]))(A[U].z-A[X].z)*(A[lt].x-A[X].x)-(A[U].x-A[X].x)*(A[lt].z-A[X].z)>0?S(A[X],A[U],A[lt]):S(A[X],A[lt],A[U]);const E=new jo;E.setAttribute("position",new Ge(y,3)),E.computeVertexNormals();const _=E.clone(),G=_.getAttribute("position"),T=_.getAttribute("normal");for(let X=0;X<G.count;X++)G.setXYZ(X,G.getX(X)-T.getX(X)*.03,G.getY(X)-T.getY(X)*.03,G.getZ(X)-T.getZ(X)*.03);t.cores.push(_);const D=new Mn,W=new tt,q=new tt,j=new tt,R=new tt,C=new tt,V=new tt,Y=new Ve,N=new I0;for(let X=0;X<y.length;X+=9){D.a.fromArray(y,X),D.b.fromArray(y,X+3),D.c.fromArray(y,X+6),D.getNormal(W);const U=Math.floor(D.getArea()*(v?180:u?640:720)*n+h());for(let lt=0;lt<U;lt++){q.lerpVectors(D.a,D.b,h()).lerp(D.c,1-Math.sqrt(h())),j.set(0,1,0),Math.abs(W.y)>.9&&j.set(1,0,0),j.cross(W).normalize().applyAxisAngle(W,h()*Math.PI);const it=Y0.smoothstep(q.y,c+.15,f),Pt=h()<.1+.3*it*(.4+W.y);N.setRGB(I(h,.045,.085),I(h,.13,.215),I(h,.03,.055)).multiplyScalar((.42+.42*it+.12*u)*(.75+.5*Eu(q))),Pt&&N.multiply(new I0(1.75,1.4,.95));for(const Ct of[-1,1]){R.copy(j).multiplyScalar(Ct).addScaledVector(W,I(h,.18,.75)),R.y+=I(h,-.45,.2)*(1-Math.abs(W.y)),R.normalize(),C.crossVectors(R,W).normalize().applyAxisAngle(R,I(h,-.6,.6)),Y.makeBasis(C,R,V.crossVectors(C,R));const Nt=I(h,.045,.074)+I(h,.008,.032)*u;Y.scale(V.set(Nt*1.15,Nt,Nt)).setPosition(q),t.hedge.add(Y,N.clone().multiplyScalar(I(h,.8,1.2)))}}}for(let X=0;X<Math.abs(hr(b))*26*n;X++){const U=Math.floor(h()*w),lt=m(M-1,U),[it,Pt]=dr(b,U),Ct=I(h,-.05,.5),Nt=I(h,.03,.11);for(let a0=0;a0<5;a0++)o(t.hedge,lt.x-it*Ct,lt.y+Nt*a0/5,lt.z-Pt*Ct,I(h,-.9,.9),a0*2.4+X,I(h,-.7,.7),I(h,.035,.06),new I0(.1,.2,.05).multiplyScalar(I(h,.6,1.1)))}const $=D2(b,-.22);for(let X=0;X<w;X+=2){const[U,lt]=$[X],[it,Pt]=b[(X+1)%w];e(U+I(h,-.04,.04),c-.12,lt+I(h,-.04,.04),(U+it)/2,c+I(h,.1,.24),(lt+Pt)/2,I(h,.008,.017),.005)}if(v)return;const B=Math.round(hr(b)*(P?1:-1)*1.6);for(let X=0;X<B;X++){const U=Math.floor(h()*w),lt=h()<.6,it=m(lt?M-1:M-4,U),[Pt,Ct]=dr(b,U),Nt=lt?I(h,0,.35):-.03;for(let a0=0;a0<2;a0++)o(t.flower,it.x-Pt*Nt,it.y+(lt?.035:0),it.z-Ct*Nt,I(h,-.5,.5)+(lt?-1.2:0),Math.atan2(Pt,Ct),h()*6,I(h,.045,.062),new I0(.68,.018,.022))}}{const i=s0(3167),c=Sr.find(S=>{const[P,A]=k0(S.frame,...Oa.at);return P>0&&P<S.length&&Math.abs(A)<.6}),[f]=k0(c.frame,...Oa.at),h=Oa.spread/2,u=(S,P,A)=>{const[E,_]=st(c.frame,Math.min(S,c.length-.05),-z1-Math.max(.15,P));return[E,A,_]},v=(S,P,A,E,_,G,T)=>{const D=[],W=Math.max(2,Math.round(G/.2));for(let q=0;q<W;q++){const j=E+I(i,-.3,.3),R=G/W;let C=S+Math.sin(j)*R;const V=Math.min(to+Oa.height,A+Math.cos(j)*R),Y=Y0.clamp(P+I(i,-.035,.035),.16,.32);Math.abs(C-f)>h&&(C=f+Math.sign(C-f)*h);const N=_*(1-.55*(q+1)/W),$=B=>Math.max(.003,B*(T?1.4:1.18));if(s(u(S,P,A),u(C,Y,V),$(_*(1-.55*q/W)),$(N)),[S,P,A,E]=[C,Y,V,j*.92],D.push([S,P,A]),T<3&&q&&i()<(T?.55:.7)&&v(S,P,A,E+(i()<.5?-1:1)*I(i,.5,1.15),N*.62,G*I(i,.35,.6),T+1),T>0&&A>to+1.7){const B=T===3?5:2;for(let X=0;X<B;X++){const U=u(S+I(i,-.025,.025),P+I(i,0,.025),A+I(i,-.025,.025)),lt=i()*6,it=i()*6,Pt=i()*6,Ct=I(i,.055,.09),Nt=new I0(I(i,.06,.12),I(i,.15,.24),I(i,.03,.06));X<Math.round(B*n)&&o(t.leaf,...U,lt,it,Pt,Ct,Nt)}}}return D},b=v(f,.2,to,-.12,.052,1.7,0);v(...b[2],.42,.036,2.3,1);const w=v(...b[4],-.55,.036,2.2,1),M=Oa.spread-(c.length-f),z=(S,P,A)=>u(f-M*S,A,to+P);let k=u(...w[4]),m=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([S,P],A)=>{const E=z(S,P,.28+.035*Math.sin(A*2)),_=.031-A*.003;if(s(k,E,m,_),k=E,m=_,A<6){let G=E;for(let T=1;T<=5;T++){const D=z(S+T*.044+I(i,-.036,.036),P+T*(.25-A*.025),I(i,.26,.34));if(s(G,D,.016-T*.002,.014-T*.002),G=D,T>=3)for(let W=0;W<8;W++)o(t.leaf,...G,i()*6,i()*6,i()*6,I(i,.055,.094),new I0(.07,I(i,.13,.22),.045))}}else for(let G=0;G<12;G++){const T=z(S+I(i,-.026,.026),P+I(i,-.038,.038),.3);o(t.bract,...T,i()*6,i()*6,i()*6,I(i,.05,.075),new I0(I(i,.33,.54),.014,.19))}})}}const Eu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),hr=t=>t.reduce((o,[e,n],s)=>{const[a,r]=t[(s+1)%t.length];return o+e*r-a*n},0)/2;function dr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[s,a]=t[(o+1)%t.length],r=Math.hypot(s-e,a-n)||1,d=hr(t)>0?1:-1;return[(a-n)/r*d,-(s-e)/r*d]}const D2=(t,o)=>t.map(([e,n],s)=>{const[a,r]=dr(t,s);return[e+a*o,n+r*o]});function jc(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,s],a)=>{const[r,d]=t[(a+1)%t.length],l=Math.min(.25,.14/Math.hypot(r-n,d-s));return[[n+(r-n)*l,s+(d-s)*l],[r+(n-r)*l,d+(s-d)*l]]});return t}function qu(t,o){const e=t.map(([l,p],x)=>{const[g,i]=t[(x+1)%t.length];return Math.hypot(g-l,i-p)}),n=e.reduce((l,p)=>l+p,0),s=Math.round(n/o),a=[];let r=0,d=0;for(let l=0;l<s;l++){const p=l*n/s;for(;d+e[r]<p;)d+=e[r++];const x=(p-d)/e[r],[g,i]=t[r],[c,f]=t[(r+1)%t.length];a.push([g+(c-g)*x,i+(f-i)*x])}return a}const Zl=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Du(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const d=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<d;p++)r.beginPath(),r.moveTo(p/d*512,0),r.lineTo(p/d*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let p=0;for(const x of t.split(" ")){const g=x.length*34;r.fillStyle="#14181e",r.fillRect(p,15,g,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(x,p+g/2,50,g-6),p+=g+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((x,g)=>{x!==" "&&(r.fillStyle="#181923",r.fillRect(g*p+1,0,p-2,s),r.fillStyle="#fffced",r.fillText(x,(g+.5)*p,s*.54,p-5))})}const l=new _1(a);return l.colorSpace=yi,l.anisotropy=4,l}function Yn(t,o=18){return new Fr(t.map(([e,n])=>new Ae(e,n)),o)}const ai=[-.57,-.834];function ju(t,o,e){const n=(i,c,f,h,...u)=>{const v=new ho;v.name=i,v.position.set(c,Ti(c,f),f);for(const b of u)b.castShadow=b.receiveShadow=!0,v.add(b);o.add(v),e.push({x:c,z:f,r:h})},s=Ke.bollards.find(i=>i.id==="np-bollard-east"),a=Yn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),r=Yn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new X0(a,t.ironGreen),new X0(r,t.ceramicWhite));const l=Zl.find(i=>i.id==="o13"),p=new R0;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,f=Math.sin(c),h=-Math.cos(c);p.seed=i/27,p.obox(.22*f,.22*h,-h,f,.039,.028,i%9===0?-.015:.16,.747)}const x=Yn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),g=Yn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+ai[0],l.z+ai[1],.24,new X0(p.build(),t.timberBench),new X0(x,t.ironBlack),new X0(g,t.steel))}function Wu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new R0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[l,p,x]of t){const g=x*Math.PI/180,i=Array.from({length:e},(c,f)=>{const h=2*Math.PI*f/e,u=Math.cos(h),v=Math.sin(h),b=u*l/1e3,w=v*l/1e3;return o.vertex([b,p/1e3,w],[u*Math.sin(g),Math.cos(g),v*Math.sin(g)],b,w)});for(let c=0;c<e;c++){const f=(c+1)%e;a.length?(o.tri(a[c],i[c],i[f]),o.tri(a[c],i[f],a[f])):o.tri(n,i[c],i[f])}a=i}for(let l=0;l<e;l++)o.tri(s,a[(l+1)%e],a[l]);const r=T0({key:"elena-lawn-cover",surface:`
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
}`}),d=new X0(o.build(),r);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Ru(t,o){const e=(x,g,i=t.painted)=>{const c=Ke.furniture.find(h=>h.id===x),f=new X0(g.build(),i);f.name=x+(i===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],As,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(x,g,i,c,f=!1){const h=i+c*.21;for(const u of[g-.21,g+.21]){for(const v of[h,i-c*.21])x.box(u-.015,0,v-.015,u+.015,v===h?.85:f?.62:.42,v+.015);f&&x.box(u-.02,.62,i-.23,u+.02,.66,i+.23)}x.box(g-.23,.42,i-.23,g+.23,.46,i+.23);for(let u=0;u<4;u++){const v=.515+.097*u;x.box(g-.225,v,h-.016,g+.225,v+.072,h+.016)}}const s=new R0,a=new R0;s.box(-.9,.725,-.45,.9,.755,.45);for(const x of[-1,1]){for(const g of[-.84,.84])s.box(g-.02,0,x*.39-.02,g+.02,.725,x*.39+.02);for(const g of[-.55,0,.55])n(s,g,x*.75,x)}n(a,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",a);const r=new R0,d=new R0;r.box(-.21,0,-.21,.21,.08,.21),r.box(-.023,.08,-.023,.023,2.76,.023),r.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let x=0;x<4;x++){const g=x*Math.PI/2,i=Math.cos(g),c=Math.sin(g),f=(h,u,v)=>[h*i-v*c,u,h*c+v*i];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",r);const p=T0({key:"np-patio-canvas",params:{side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,p)}function Cu(t,o){const e=new ho;e.name="props";const n=[],s=[];for(const w of o.signs){const M=w.h??(w.text.length<=3?.18:.22),z=new gr(w.w,M),k=Gr(Du(w.text,w.w,w.darkTiles),new I0(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),m=new X0(z,k);m.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),m.lookAt(w.x+w.nx,w.y,w.z+w.nz),e.add(m)}const a=Yn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=Yn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=Yn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Yn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],x=Yn(p,32),g=x.getIndex().array,i=(p.length-1)*6,c=[],f=[];for(let w=0;w<g.length;w+=i){const M=w+i;c.push(...g.subarray(w,M-6)),f.push(...g.subarray(M-6,M))}x.setIndex(c.concat(f)),x.clearGroups(),x.addGroup(0,c.length,0),x.addGroup(c.length,f.length,1);const h=T0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${j0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${M0.ox},${M0.oz}), vec2(${M0.cx},${M0.cz})));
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
    }`}),u=(w,M,z,k,m="none",y=!1,S=0)=>{const P=S?new X0(x,[h,t.soil]):new X0(y?d:k?a:r,y?t.ceramicBlue:t.pot);S&&!k&&P.scale.set(.66,.64,.66),P.position.set(w,M+(S?.012*(k?1:.7):.03),z);const A=new X0(l,S?h:t.pot);A.position.set(w,M,z),A.scale.setScalar(k?1:.7),A.receiveShadow=!0,e.add(A),P.rotation.y=w*3.1,P.castShadow=!0,P.receiveShadow=!0,e.add(P);const E=k?.5:y?.55:.31;n.push({x:w,y:M+E+(S&&k?.47-S*.055:k?.45:.26),z,r:S&&k?.46:k?.48:.28,n:k?520:180,flower:m,hall:!!S}),s.push({x:w,z,r:k?.38:.25})};for(const w of[-1,1]){const[M,z]=st(M0,8.25,w);u(M,j0,z,!0,"none",!1,w)}const v=new R0,b=new R0;for(const[w,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=st(M0,w,M),m=(y,S,P,A,E,_,G)=>{const[T,D]=st(M0,w+S,M+P);y.obox(T,D,M0.ax,M0.az,A,E,j0+_,j0+G)};m(v,0,0,.677,.395,0,.255),m(b,0,0,.636,.357,.255,.292);for(const y of[-1,1])m(v,y*.33,0,.04,.42,.255,.314),m(v,0,y*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),n.push({x:z,y:j0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[S,P]=st(M0,w+.24*y,M);n.push({x:S,y:j0+.81+y*.23+(M>0?.12:0),z:P,r:.34+.03*y,n:235,hall:!0})}}for(const w of[new X0(v.build(),t.painted),new X0(b.build(),t.soil)])w.castShadow=w.receiveShadow=!0,w.name="elena-hedge-bed",e.add(w);for(const[w,M,z]of[[1.78,-ze+.35,!0],[1.68,ze-.35,!0],[5.6,-ze+.3,!1]]){const[k,m]=st(Xe,w,M);u(k,le,m,z,"none",!z)}for(const w of[-1,1]){const[M,z]=st(Ce,Vo-1.72,w*.86);u(M,le,z,!1,"red")}for(const[w,M]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(w,0,M,!1,"red");{const w=new R0,[M,z]=st(Xe,5.75,ze-.28),k=Xe.ax,m=Xe.az;for(let S=-2;S<=2;S++)w.obox(M+Xe.cx*S*.082,z+Xe.cz*S*.082,k,m,1.5,.074,.42,.46);for(const S of[.55,.67,.79])w.obox(M+Xe.cx*.17,z+Xe.cz*.17,k,m,1.5,.045,S,S+.105);for(const S of[-.65,.65])w.obox(M+k*S,z+m*S,k,m,.06,.4,0,.42),w.obox(M+k*S+Xe.cx*.17,z+m*S+Xe.cz*.17,k,m,.05,.05,.42,.9);const y=new X0(w.build().translate(0,le,0),t.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),s.push({x:M+k*.5,z:z+m*.5,r:.35},{x:M-k*.5,z:z-m*.5,r:.35})}return Ru(t,e),e.add(Wu()),ju(t,e,s),{group:e,balls:n,obstacles:s}}class _o{constructor(o,e,n=!0){g0(this,"mats",[]);g0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new bi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function tr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),n.push(d/t+.5,l),s.push(0,0,1);const a=[];for(let d=1;d<o.length-1;d++)a.push(0,d,d+1);const r=new jo;return r.setAttribute("position",new Ge(e,3)),r.setAttribute("normal",new Ge(s,3)),r.setAttribute("uv",new Ge(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Wc(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[d,l]of e)n.push(d,l,-Math.abs(d)*o-l*l*.12),s.push(d/t+.5,l);const a=[];for(let d=1;d<e.length-1;d++)a.push(0,d,d+1);const r=new jo;return r.setAttribute("position",new Ge(n,3)),r.setAttribute("uv",new Ge(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function Rc(t=3){const o=[],e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let p=0;p<=6;p++){const x=(p/6-.5)*1.6,g=1-Math.abs(x)*.3,i=r+x*.55;l.push([Math.cos(i)*g,Math.sin(i)*g,.25+Math.abs(x)*.1])}for(const p of l)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<l.length-1;p++)n.push(d,d+p,d+p+1)}const s=new jo;return s.setAttribute("position",new Ge(o,3)),s.setAttribute("uv",new Ge(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Lu(t=22,o=.75){const e=[],n=[],s=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<t;l++){const p=(l/(t-1)-.5)*Math.PI*1.25,x=Math.sin(p),g=Math.cos(p),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,f=u=>-u*u*(.14+.04*Math.sin(4*l))*(.6+Math.abs(p)),h=4;for(let u=0;u<=h;u++){const v=u/h,b=v*i,w=[.003,.021,.018,.014,.004][u],M=x*b,z=.55+g*b,k=f(v)+Math.abs(x)*.05*v;e.push(M-g*w,z+x*w,k,M,z,k+w*.52,M+g*w,z-x*w,k-w*.15),n.push(0,v,.5,v,1,v)}for(let u=0;u<h;u++)for(let v=0;v<2;v++){const b=c+u*3+v;s.push(b,b+1,b+4,b,b+4,b+3)}}const d=new jo;return d.setAttribute("position",new Ge(e,3)),d.setAttribute("uv",new Ge(n,2)),d.setIndex(s),d.computeVertexNormals(),d}function Fu(t=2.6,o=34){const e=[],n=[],s=[],a=p=>new tt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),r=p=>a(Math.min(1,p+.01)).sub(a(Math.max(0,p-.01))).normalize();{const x=e.length/3;for(let g=0;g<=14;g++){const i=g/14,c=a(i),f=.035*(1-i*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,i,.55,i)}for(let g=0;g<14;g++){const i=x+g*2;s.push(i,i+1,i+3,i,i+3,i+2)}}const d=new tt(0,1,0);for(let p=0;p<o;p++){const x=.1+p/o*.88,g=a(x),i=r(x);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,x*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),h=new tt(c*.78,.3-x*.35,0).addScaledVector(i,.5).normalize(),u=e.length/3,v=3;for(let b=0;b<=v;b++){const w=b/v,M=g.clone().addScaledVector(h,f*w).addScaledVector(d,-.22*f*w*w),z=.042*(1-w*.75);e.push(M.x-i.x*z,M.y-i.y*z,M.z-i.z*z,M.x+i.x*z,M.y+i.y*z+.004,M.z+i.z*z),n.push(0,w,1,w)}for(let b=0;b<v;b++){const w=u+b*2;s.push(w,w+1,w+3,w,w+3,w+2)}}}const l=new jo;return l.setAttribute("position",new Ge(e,3)),l.setAttribute("uv",new Ge(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Nu(){const t=[],o=[],e=[],n=r=>new tt(.03*Math.sin(r*5),.1*r-.3*r*r,-.5*r),s=new tt(0,1,0);for(let r=0;r<6;r++){const d=r===5?.12:r%2?1:-1,l=n(.12+r*.176),p=new tt(d*.85,.12,r===5?-1:-.55).normalize(),x=.3-.012*r,g=new tt().crossVectors(p,s).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,f=l.clone().addScaledVector(p,x*c).addScaledVector(s,-.17*c*c),h=.098*(1-.45*Math.abs(c-.45));for(const u of[-1,1]){const v=g.clone().multiplyScalar(u).addScaledVector(p,.35).addScaledVector(s,-.22).normalize(),b=p.clone().multiplyScalar(h*.24),w=t.length/3,M=f.clone().addScaledVector(v,h*.5),z=f.clone().addScaledVector(v,h);for(const k of[f,M.clone().add(b),z,M.clone().sub(b)])t.push(k.x,k.y,k.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(w,w+1,w+2,w,w+2,w+3)}}}const a=new jo;return a.setAttribute("position",new Ge(t,3)),a.setAttribute("uv",new Ge(o,2)),a.setIndex(e),a.computeVertexNormals(),a}const Vs=new Ve,Ga=new gn,Ta=new vr,w1=new tt,$s=new tt;function A0(t,o,e,n,s,a,r,d,l){Ta.set(s,a,r,"YXZ"),Ga.setFromEuler(Ta),w1.set(o,e,n),$s.set(d,d,d),Vs.compose(w1,Ga,$s),t.add(Vs,l)}function U0(t,o=0){return o===1?new I0(I(t,.04,.075),I(t,.12,.2),I(t,.03,.055)):o===2?new I0(I(t,.09,.15),I(t,.18,.27),I(t,.045,.08)):new I0(I(t,.05,.11),I(t,.15,.27),I(t,.03,.065))}function Ro(t){return new I0(I(t,.55,.78),I(t,.015,.05),I(t,.2,.36))}function Vu(t,o,e,n,s=[]){const a=new ho;a.name="foliage";const r=s0(20261212),d=new _o(tr(),t.leaves),l=new _o(tr(.55),t.leaves),p=new _o(tr(.7),t.leaves),x=new _o(Rc(3),t.bracts),g=new _o(Rc(5),t.bracts,!1),i=new _o(Lu(),t.fronds),c=new _o(Fu(),t.fronds),f=new _o(Wc(.16),t.fronds),h=new _o(Nu(),t.leaves),u=new _o(Wc(.05,.2),t.leaves,!1),v=[],b=[],w=new _o(Rc(3),t.bracts,!1),M=new _o(tr(.5),t.bark,!1),z=new _o(Wc(.035,.15),t.leaves,!0),k=s0(4242),m=new R0,y=[],S=[],P=[],A=[],E=[],_=[],G=Math.max(.3,e),T=(L,F,K,Z,H,et,Q,J,ht=y)=>{const nt=Math.hypot(Z-L,H-F,et-K),vt=new yo(J,Q,nt,7,1,!0);vt.translate(0,nt/2,0);const Mt=new tt(Z-L,H-F,et-K).normalize();vt.applyQuaternion(new gn().setFromUnitVectors(new tt(0,1,0),Mt)),vt.translate(L,F,K),ht.push(vt)},D=(L,F)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+F),W=(L,F,K,Z,H)=>{const et=new Yo(Z,Z>.3?2:1),Q=et.getAttribute("position");for(let J=0;J<Q.count;J++){const ht=new tt().fromBufferAttribute(Q,J),nt=1+D(ht,L);Q.setXYZ(J,ht.x*nt,ht.y*nt*H,ht.z*nt)}et.translate(L,F,K),v.push(et)},q=(L,F,K,Z,H,et,Q=d,J=.09,ht,nt=r)=>{W(L,F,K,Z*.94,.85);const vt=Math.round(H*G);for(let Mt=0;Mt<vt;Mt++){const wt=nt()*2-1,ft=nt()*Math.PI*2,ot=Z*(.79+.14*Math.cbrt(nt())),gt=Math.sqrt(1-wt*wt)*Math.cos(ft),It=Math.sqrt(1-wt*wt)*Math.sin(ft),St=L+gt*ot,ut=F+wt*ot*.85,At=K+It*ot;if(!(ut<.02))if(ht&&nt()<ht.frac)A0(ht.sc,St,ut,At,nt()*6,nt()*6,nt()*6,ht.size*I(nt,.7,1.3),ht.col());else{const qt=Math.atan2(gt,It);A0(Q,St,ut,At,Math.acos(Math.max(-1,Math.min(1,wt)))+I(nt,-.5,.5),qt+I(nt,-.6,.6),I(nt,-.6,.6),J*I(nt,.75,1.25),U0(nt,et))}}};for(const L of s){const F=L.hall?Xo([d.mats,d.cols,v]):void 0;q(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,d,.092,L.flower==="red"?{col:()=>new I0(.72,I(r,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),F==null||F()}const j=s0(2520),R=(L,F,K,Z,H,et,Q,J)=>{const ht=j0+(Z+K)/2,[nt,vt]=st(M0,L,F),Mt=j0+K+.04;T(nt,j0+(L===8.25?.43:.28),vt,nt,Mt,vt,.029,.019);for(const St of[-1,1]){const[ut,At]=st(M0,L+H*St*.45,F+et*St*.4);T(nt,Mt,vt,ut,ht,At,.017,.007)}const wt=new Yo(1,4),ft=wt.getAttribute("position"),ot=St=>Math.sign(St)*Math.pow(Math.abs(St),L===8.25?.72:.51);for(let St=0;St<ft.count;St++){const ut=ft.getX(St),At=ft.getY(St),qt=ft.getZ(St),Ot=Math.sin(ut*7+At*6+qt*5+L*F),Et=L===8.25?1+.095*Ot+.075*Math.cos(10*qt-5*ut+F)+.08*At:1+.047*Ot,[Lt,Rt]=st(M0,L+ot(ut)*H*Et,F+Q*At+ot(qt)*et*Et*(.94+.1*At));ft.setXYZ(St,Lt,ht+(ot(At)*Et+Q*qt*2)*(Z-K)/2,Rt)}wt.computeVertexNormals(),v.push(wt);const gt=new tt,It=new tt;for(let St=0;St<J*G;St++){const ut=Math.floor(j()*ft.count/3)*3;gt.fromBufferAttribute(ft,ut).lerp(It.fromBufferAttribute(ft,ut+1),j()),gt.lerp(It.fromBufferAttribute(ft,ut+2),j()**2);const At=Math.atan2(gt.x-nt,gt.z-vt)+I(j,-.85,.85),qt=Math.PI/2-(gt.y-ht)*1.8+I(j,-.7,.7),Ot=Y0.smoothstep((gt.y-ht)/(Z-K),.11,.46),Et=U0(j,1).multiplyScalar(I(j,.55,1.22)+(gt.y-ht)*.45);L===8.25&&Et.multiplyScalar(.57+.23*Ot),Et.multiply(new I0(.71+1.85*Ot,.77+1.21*Ot,.78+.24*Ot)),A0(d,gt.x,gt.y,gt.z,qt,At,j()*6.28,I(j,.055,St%9===0?.19:.12),Et)}};R(8.25,-1,.49,1.36,.41,.42,-.065,1450),R(8.25,1,.47,1.16,.42,.47,.087,1450),R(9.55,-.91,.34,1.22,.72,.31,-.02,1300),R(10.08,.92,.35,1.37,.73,.37,.02,1550),R(11.15,-.93,.35,1.36,.73,.3,.015,1300),R(11.55,.94,.35,1.48,.68,.36,-.03,1500),Gu(l,G,v,T);const C=s0(2202),[V,Y]=st(M0,9.66,-.94),N=j0+1.99,[$,B]=st(M0,9.636,-.93);T($,j0+.28,B,V,N,Y,.055,.034);const X=new gr(1,1,1,9),U=X.getAttribute("position");for(let L=0;L<U.count;L++){const F=Math.floor(L/2)/9;U.setXYZ(L,U.getX(L)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}X.computeVertexNormals();const lt=new _o(X,t.fronds),it=s0(2519);for(let L=0;L<86;L++){const F=L%5===0,K=F?I(it,-1.65,-1.16):I(it,-.41,.18),Z=L*2.4,H=I(it,-.42,.42),et=F?I(it,.39,.69):I(it,.7,1.14),J=-(M0.cx*Math.sin(Z)+M0.cz*Math.cos(Z))*(.45*Math.cos(K)-.8*Math.sin(K)),ht=(Le.hw-.97)/Math.max(.01,J);A0(lt,V,N,Y,K,Z,H,Math.min(et,ht),U0(it,2).multiplyScalar(I(it,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[F,K]=st(M0,L<0?11.15:11.55,L*.94),Z=j0+2.44;T(F,j0+.25,K,F,Z,K,.046,.025);for(let H=0;H<8;H++){const et=H===0,Q=I(C,10,12.8),J=L*I(C,.23,1),ht=I(C,3.24,3.61),[nt,vt]=et?st(M0,L<0?10.48:11.06,L<0?-.17:.09):st(M0,Q,J),Mt=et?L<0?3.5:3.38:ht;T(F,Z,K,nt,Mt,vt,.021,.006),q(nt,Mt,vt,I(C,.24,.43),240,2,d,.12,{col:()=>Ro(C),frac:.027,sc:x,size:.054},C)}}const Pt=s0(2521);for(const L of[-1,1]){const[F,K]=st(M0,L<0?11.15:11.55,L*.94),[Z,H]=st(M0,L<0?10.35:10.83,L*.17),et=j0+2.75;T(F,j0+2.44,K,Z,et,H,.018,.009);for(let Q=0;Q<7;Q++){const J=.22+.13*Q,ht=[F+(Z-F)*J,et-.31*(1-J),K+(H-K)*J],nt=L<0?10.5:11,[vt,Mt]=st(M0,nt+I(Pt,-.32,.32),L*(.64-.79*J+I(Pt,-.14,.14))),wt=I(Pt,2.82,3.13);T(...ht,vt,wt,Mt,.008,.002);for(let ft=0;ft<56*G;ft++){const ot=I(Pt,.18,1);A0(d,ht[0]+ot*(vt-ht[0]),ht[1]+ot*(wt-ht[1]),ht[2]+ot*(Mt-ht[2]),I(Pt,.3,2.95),ft*2.4,Pt()*6.28,I(Pt,.068,.145),U0(Pt,2).multiplyScalar(I(Pt,.7,1.65)))}}}for(const L of[-1,1]){const F=ro.a0+(L<0?1.7:1.1),[K,Z]=st(M0,F,L*(ro.path+.14)),H=j0+.49;T(K,j0,Z,K,H,Z,.032,.019);for(let et=0;et<5;et++){const[Q,J]=st(M0,F+I(C,-.35,.35),L*I(C,.5,1.02)),ht=H+I(C,.08,L<0?.86:.49);T(K,H,Z,Q,ht,J,.014,.005),q(Q,ht,J,I(C,.18,.32),118,2,d,.115,void 0,C)}}const Ct=s0(3164),{from:Nt,to:a0}=co.lane,kt=H0(a0,[a0[0]-Nt[0],a0[1]-Nt[1]]),r0=H0(Nt,[a0[0]-Nt[0],a0[1]-Nt[1]]),b0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Xt=[];for(const[L,[F,K,Z,H]]of b0.entries()){const[et,Q]=st(kt,-F,K),J=Z+I(Ct,-.04,.04);T(et,0,Q,et,J,Q,.078,.055);const ht=L===1||L===3;if(ht){Xt.push(new tt(et,J,Q));const nt=new Li(.055,7,-Math.PI/2);y.push(nt.rotateX(-Math.PI/2).translate(et,J,Q))}for(let nt=0;nt<19;nt++){const vt=(nt<6?.15:.66)+Ct()*.61,Mt=H*I(Ct,.64,1.04),wt=U0(Ct,2);ht&&wt.multiplyScalar(nt<6?.71:.52),A0(i,et,J,Q,-vt,2.4*nt+L,.19*Math.sin(3*L+nt),Mt,wt)}}const _t=s0(28002967);for(const{x:L,y:F,z:K}of Xt){const Z=_t()*Math.PI*2;for(let H=0;H<24;H++){const et=H/23,Q=1.07+1.43*et+I(_t,-.18,.18),J=Z+2.4*H+I(_t,-.24,.24),ht=I(_t,-.5,.5),nt=I(_t,.33,.435),vt=U0(_t,2).multiplyScalar(I(_t,.37,.65));vt.r*=1+.37*et,A0(i,L,F,K,-Q,J,ht,nt,vt)}}for(const L of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[K,Z]=st(_e,F,L*.97);for(const H of[-.23,0,.23])for(let et=0;et<32;et++){const Q=-I(Ct,.18,1.35),J=I(Ct,.25,.49),ht=U0(Ct,2).multiplyScalar(et%4?1:2.4);L>0&&F<6.5&&A0(f,K+H*_e.ax,.313,Z+H*_e.az,Q,2.4*et,0,J,ht)}}const P0=Ni.trees[0],[c0,Zt]=P0.point,v0=Xo([d.mats,d.cols,v]);q(c0,1.65,Zt,.65,820,1,d,.08),v0(),E.push({x:c0,z:Zt,r:.14});const t0=(L=!1)=>Xo([...[d,l,p,x,g,i,c,f,u,w,M,z].flatMap(F=>[F.mats,F.cols]),...L?[]:[E,_],v,b,y,P,A,m.idx]),O=H0(Ue.origin,Ue.along),rt=o.beds;let ct=!1,dt=!1;for(let L=0;L<rt.length;L++){const F=rt[L];if(F.width<.3)continue;const[K,Z]=k0(Qe,F.x,F.z),H=K>.7&&K<2.2&&Z<0&&Z>-1.55,[et,Q]=k0(M0,F.x,F.z),J=F.lane==="elena-north"&&(Math.abs(et+2.86)<.12&&Math.abs(Q)<2.42||F.nx<0&&Math.abs(F.s-23.85)<.1),[ht,nt]=k0(O,F.x,F.z),vt=F.lane==="cervantes"&&Math.abs(ht-.72)<.1&&Math.abs(nt+.6)<.1,Mt=F.lane==="cervantes"&&Math.abs(ht+1.08)<.1&&Math.abs(nt+.6)<.1,wt=Math.abs(Z+1.643)<.04,ft=F.lane==="cervantes"&&Math.abs(K-1.44)<.04&&(wt||Math.abs(Z+2.243)<.04),[ot,gt]=k0(ae,F.x,F.z),It=F.lane==="cervantes"&&ot>-6.71&&ot<-4.59&&Math.abs(gt-1.397)<.01;It&&(ct=!0);const St=F.lane==="cervantes"&&ot>-7.31&&ot<-3.98&&Math.abs(gt+1.403)<.01;St&&(dt=!0);const ut=It||St?Xo([v,d.mats,d.cols,p.mats,p.cols,g.mats,g.cols,f.mats,f.cols]):ft?Xo([v,d.mats,d.cols,g.mats,g.cols]):vt||Mt?Xo([v,b,d.mats,d.cols,g.mats,g.cols]):J?t0(!0):F.lane==="cervantes"&&(H||Uc(F.x,F.z))?t0():void 0,qt=F.lane==="cervantes"&&Math.abs(nt+.6)<.1&&ht>-1.8&&ht<-1.4?Xo([v,b,d.mats,d.cols,g.mats,g.cols]):void 0,Et=F.lane==="elena-north"&&F.nx<0&&F.s>25&&F.s<27?{cores:v.length,soil:b.length,batches:[d,l,p,f,g,z].map(Wt=>({batch:Wt,first:Wt.mats.length}))}:void 0,Lt=rt[L-1];Lt&&Lt.lane===F.lane&&Math.hypot(Lt.x-F.x,Lt.z-F.z)<.9;const Rt=Math.floor(F.s/6.5)+(F.nx>0?100:0),Dt=s0(Rt*7919+F.lane.length*31)(),Yt=F.width;{const Wt=Math.min(.42,Yt*.55),Jt=[new I0(.85,.8,.72),new I0(.75,.22,.42),new I0(.45,.3,.75),new I0(.9,.55,.08)][Math.floor(s0(Rt*31+7)()*4)];Yt>.8&&L%3===1&&q(F.x,.45,F.z,Math.min(.5,Yt*.4),180,0,d,.08),q(F.x,.18,F.z,Wt,150,0,d,.07,{col:()=>Jt.clone().multiplyScalar(I(r,.8,1.1)),frac:.16,sc:g,size:.026})}{const Wt=F.lane==="garden"?j0:0,Jt=-F.nz,n0=F.nx;if(L%2===0&&Yt>.35){const i0=new Xs(1,12,6,0,Math.PI*2,0,Math.PI/2);i0.scale(Math.min(.6,Yt*.6),.2+.06*k(),.45),i0.rotateY(Math.atan2(F.nx,F.nz)),i0.translate(F.x,Wt+.08,F.z),b.push(i0);const f0=s0(L*977+Rt)();if(f0<.5){const w0=Math.min(.62,Yt*.5)*I(k,.85,1.15);if(q(F.x,Wt+.14+w0*.75,F.z,w0,560,0,d,.095,k()<.35?{col:()=>new I0(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,k),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const x0=s0(2461),C0=new tt(0,1,0);for(let $0=0;$0<Math.round(560*Math.sqrt(G));$0++){const oe=I(x0,-.63,1),J0=x0()*Math.PI*2,te=Math.sqrt(1-oe*oe),se=new tt(te*Math.cos(J0),oe,te*Math.sin(J0)),ie=se.clone().multiplyScalar(.94*w0);ie.multiplyScalar(.94+D(ie,F.x));const we=new tt(F.x+ie.x,Wt+.14+w0*.75+.85*ie.y,F.z+ie.z);for(let so=0;so<4;so++){const xo=J0+2.4*so,Ao=se.clone().add(new tt(.71*Math.cos(xo),I(x0,-.28,.68),.71*Math.sin(xo))).normalize();Ga.setFromUnitVectors(C0,Ao).multiply(new gn().setFromAxisAngle(C0,x0()*Math.PI)),$s.setScalar(I(x0,.082,.132)),l.add(Vs.compose(we,Ga,$s),U0(x0,1).multiplyScalar(I(x0,.72,1.62)))}}}}else if(f0<.72){const w0=f0>.56,x0=Math.round(120*G);for(let C0=0;C0<x0;C0++){const $0=k()*Math.PI*2,oe=Math.sqrt(k())*Math.min(.32,Yt*.4),J0=F.x+Math.cos($0)*oe,te=F.z+Math.sin($0)*oe,se=I(k,.5,.9)*(1-oe*.8),ie=new I0(I(k,.12,.2),I(k,.2,.28),I(k,.12,.18));A0(z,J0,Wt+.1,te,I(k,-.35,.35)+(oe>.2?.2:0),k()*6.3,I(k,-.3,.3),se,ie),w0&&k()<.45&&A0(g,J0+I(k,-.03,.03),Wt+.1+se*.95,te+I(k,-.03,.03),k()*6,k()*6,k()*6,.022,new I0(I(k,.32,.42),I(k,.2,.26),I(k,.62,.78)))}}else{for(let x0=0;x0<16;x0++){const C0=x0/16*Math.PI*2+k()*.3,$0=x0<5?I(k,.15,.4):I(k,.6,1.15),oe=new I0(I(k,.17,.22),I(k,.26,.32),I(k,.22,.27));A0(f,F.x,Wt+.16,F.z,-$0,C0,0,I(k,.75,1),oe)}E.push({x:F.x,z:F.z,r:.3})}}const e0=Math.round(I(k,2,6)*G);for(let i0=0;i0<e0;i0++){const f0=Yt/2+.16+Math.pow(k(),2)*.4,w0=I(k,-.35,.35),x0=F.x-F.nx*f0+Jt*w0,C0=F.z-F.nz*f0+n0*w0;k()<.7?A0(w,x0,Wt+.004,C0,-Math.PI/2+I(k,-.2,.2),k()*6.3,0,I(k,.025,.04),Ro(k)):A0(M,x0,Wt+.006,C0,-Math.PI/2+I(k,-.25,.25),k()*6.3,0,I(k,.05,.08),new I0(I(k,.45,.6),I(k,.3,.4),I(k,.12,.18)))}}if(Dt<.2){const Wt=.75+.35*s0(Rt*13)(),Jt=new rn(.62,Wt,Math.min(Yt,.95)*.9);Jt.lookAt(new tt(F.nx,0,F.nz)),Jt.translate(F.x,Wt/2,F.z),v.push(Jt);const n0=340;for(let e0=0;e0<n0*G;e0++){const i0=r(),f0=I(r,-.3,.3),w0=Math.min(Yt,.95)*.45,x0=i0<.35?I(r,-w0,w0):(i0<.7?-1:1)*(w0-.002),C0=F.x-F.nz*f0+F.nx*x0,$0=F.z+F.nx*f0+F.nz*x0,oe=i0<.35?Wt-.002:I(r,.05,Wt);A0(l,C0,oe,$0,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.065*I(r,.8,1.2),U0(r,1))}}else if(Dt<.62){if(L%2===0){const Wt=Math.min(.55,Yt*.55),Jt=Dt<.52;q(F.x,Wt*.95,F.z,Wt,160,0,d,.07,Jt?{col:()=>new I0(I(r,.3,.4),I(r,.45,.55),I(r,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new I0(.75,I(r,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(Dt<.8){if(L%2===0){const Wt=Math.round(16*G);for(let Jt=0;Jt<Wt;Jt++){const n0=r()*Math.PI*2,e0=I(r,.3,1.1);A0(p,F.x+I(r,-.2,.2),I(r,.05,.3),F.z+I(r,-.2,.2),-e0,n0,0,I(r,.22,.38),U0(r,0))}}}else if(Dt<.88&&L%6===0&&Yt>.6){for(let Wt=0;Wt<3;Wt++){const Jt=Wt/3*Math.PI*2+r(),n0=I(r,.38,.5);q(F.x+Math.cos(Jt)*.22,n0*.95+I(r,0,.25),F.z+Math.sin(Jt)*.22,n0,200,0,d,.075,{col:()=>new I0(.9,.86,.78),frac:.05,sc:g,size:.02})}E.push({x:F.x,z:F.z,r:.35})}else q(F.x,.18,F.z,.3,90,0,d,.07);if(Et){const Wt=new Ve().makeBasis(new tt(r0.ax,0,r0.az),new tt(0,1,0),new tt(r0.cx,0,r0.cz)),Jt=Wt.clone().setPosition(F.x,0,F.z).invert(),[n0,e0]=st(r0,F.s,1.2),i0=x0=>Wt.clone().setPosition(n0,0,e0).scale(new tt(1,1,x0)).multiply(Jt),f0=i0(.4),w0=i0(.28);for(const{batch:x0,first:C0}of Et.batches)for(let $0=C0;$0<x0.mats.length;$0++)x0.mats[$0].premultiply(x0===f?w0:f0);for(let x0=Et.cores;x0<v.length;x0++)v[x0].applyMatrix4(f0);for(let x0=Et.soil;x0<b.length;x0++)b[x0].applyMatrix4(f0)}if(qt){qt();const Wt=s0(25392463),Jt=s0(24632539),n0=(oe,J0,te)=>{const[se,ie]=st(O,oe,J0);return new tt(se,te,ie)},e0=new rn(2,2,2,12,9,6).toNonIndexed(),i0=e0.getAttribute("position"),f0=new tt,w0=new tt;for(let oe=0;oe<i0.count;oe++){f0.fromBufferAttribute(i0,oe),w0.copy(f0).clampScalar(-.73,.73),f0.sub(w0).setLength(.27).add(w0);const{x:J0,y:te,z:se}=f0,we=.356+(1.125-.071*J0+.029*Math.sin(6*J0+2*se)+.015*Math.sin(13*J0-4*se)-.356)*(.5+.5*te),so=Y0.smoothstep(we,.51,.67),xo=-.872+.153*se+so*(.061*se-.055+.013*Math.sin(8*J0+5*te)),Ao=n0(-2.074+.49*J0+.008*Math.sin(5*te+3*se),xo,we);i0.setXYZ(oe,Ao.x,Ao.y,Ao.z)}e0.computeVertexNormals(),v.push(e0);const x0=new Mn,C0=new tt,$0=new tt;for(let oe=0;oe<i0.count;oe+=3){x0.setFromAttributeAndIndices(i0,oe,oe+1,oe+2).getNormal(C0);const te=-(C0.x*O.cx+C0.z*O.cz)<-.65?530:2450,se=Math.floor(x0.getArea()*te*Math.sqrt(G)+Wt());for(let ie=0;ie<se;ie++){if($0.lerpVectors(x0.a,x0.b,Wt()).lerp(x0.c,1-Math.sqrt(Wt())),$0.y<.54)continue;const we=U0(Wt,1).multiplyScalar(I(Wt,.78,1.52)+.43*C0.y);we.r*=1.45,we.b*=.78;const so=I(Wt,.038,.067)*Y0.smoothstep($0.y,.53,.613);A0(l,$0.x,$0.y,$0.z,I(Wt,.25,2.7),Wt()*6.28,Wt()*6.28,so,we)}}for(const oe of[-1.76,-1.974,-2.21,-2.406]){const J0=n0(oe,-.473,.369),te=n0(oe-.03,-.527,.908);T(J0.x,J0.y,J0.z,te.x,te.y,te.z,.014,.008);for(let se=0;se<5;se++){const ie=n0(oe+I(Jt,-.114,.106),I(Jt,-.639,-.412),I(Jt,1.102,1.316));T(te.x,te.y,te.z,ie.x,ie.y,ie.z,.006,.002);for(let we=0;we<40*G;we++)$0.lerpVectors(te,ie,Math.sqrt(Jt())),A0(d,$0.x,$0.y,$0.z,I(Jt,.18,2.4),we*2.4,Jt()*6.28,I(Jt,.045,.083),U0(Jt,2).multiplyScalar(I(Jt,.73,1.37)));if(se%2===0)for(let we=0;we<5;we++)$0.lerpVectors(te,ie,I(Jt,.91,1)),A0(g,$0.x,$0.y,$0.z,Jt()*3,we*2.4,Jt()*6.28,I(Jt,.016,.026),new I0(.39,.51,.92))}}}if(ut==null||ut(),ft){const Wt=s0(wt?22652539:25392265),Jt=new Yo(1,3),n0=Jt.getAttribute("position"),e0=J0=>Math.sign(J0)*Math.pow(Math.abs(J0),.69);for(let J0=0;J0<n0.count;J0++){const te=e0(n0.getX(J0)),se=e0(n0.getY(J0)),ie=e0(n0.getZ(J0)),we=.013*Math.sin(10*ie+4*te)+.009*Math.cos(9*te-3*ie),so=(wt?.248-.094*ie:.435-.047*ie)+we,xo=wt?-.122+ie*.198:ie*.368,Ao=wt?-.012:.096,[dh,fh]=st(Qe,K+te*((wt?.327:.389)+we),Z+xo);n0.setXYZ(J0,dh,Ao+(.5+.5*se)*(so-Ao),fh)}Jt.computeVertexNormals(),v.push(Jt);const i0=new Mn,f0=new tt,w0=new tt,x0=new tt,C0=new tt,$0=new tt,oe=new Ve;for(let J0=0;J0<n0.count;J0+=3){i0.setFromAttributeAndIndices(n0,J0,J0+1,J0+2).getNormal(f0);const te=-f0.x*Qe.ax-f0.z*Qe.az,se=Math.floor(2350*Math.sqrt(G)*i0.getArea()*Math.max(.12,te,.88*f0.y)+Wt());for(let ie=0;ie<se;ie++){if(w0.lerpVectors(i0.a,i0.b,Wt()).lerp(i0.c,1-Math.sqrt(Wt())),w0.y<(wt?.124:.185))continue;x0.set(0,1,0),Math.abs(f0.y)>.94&&x0.set(1,0,0),x0.cross(f0).normalize().applyAxisAngle(f0,Wt()*6.28).addScaledVector(f0,I(Wt,.31,1.03)).normalize(),C0.crossVectors(x0,f0).normalize().applyAxisAngle(x0,I(Wt,-.68,.68)),oe.makeBasis(C0,x0,$0.crossVectors(C0,x0));const we=U0(Wt,2).multiplyScalar(I(Wt,1.05,1.93)+.55*Math.max(0,f0.y));we.r*=1.38,we.b*=.71;const[,so]=k0(Qe,w0.x,w0.z),xo=Math.min(I(Wt,.048,.076),.82*(-1.53-so));l.add(oe.scale($0.set(1.18*xo,xo,xo)).setPosition(w0),we)}}}}if(ct){const L=s0(24632539),F=new rn(2,2,2,22,8,6).toNonIndexed(),K=F.getAttribute("position"),Z=new tt,H=new tt;for(let nt=0;nt<K.count;nt++){Z.fromBufferAttribute(K,nt),H.copy(Z).clampScalar(-.73,.73),Z.sub(H).setLength(.27).add(H);const{x:vt,y:Mt,z:wt}=Z,ot=.36+(1.22-.032*vt+.047*Math.sin(6*vt+1.8*wt)+.026*Math.sin(14*vt-3*wt)-.36)*(.5+.5*Mt),gt=Y0.smoothstep(ot,.515,.695),It=1.172+.202*wt+gt*(.043*wt-.036+.018*Math.sin(9*vt+4*Mt)),[St,ut]=st(ae,-5.55+1.285*vt,It);K.setXYZ(nt,St,ot,ut)}F.computeVertexNormals(),v.push(F);const et=new Mn,Q=new tt;for(let nt=0;nt<K.count;nt+=3){et.setFromAttributeAndIndices(K,nt,nt+1,nt+2).getNormal(Q);const Mt=-Q.x*ae.cx-Q.z*ae.cz<-.6?320:1900,wt=Math.floor(Mt*et.getArea()*Math.sqrt(G)+L());for(let ft=0;ft<wt;ft++){if(Z.lerpVectors(et.a,et.b,L()).lerp(et.c,1-Math.sqrt(L())),Z.y<.528)continue;const ot=U0(L,2).multiplyScalar(I(L,.63,1.31)+.26*Q.y);ot.b*=.76;const gt=I(L,.042,.074)*Y0.smoothstep(Z.y,.52,.61);A0(l,Z.x,Z.y,Z.z,I(L,.24,2.58),L()*6.28,L()*6.28,gt,ot)}}const J=s0(28002463),ht=s0(24552463);for(const nt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[vt,Mt]=st(ae,nt,1.56),[wt,ft]=st(ae,nt+.026,1.48);T(vt,.364,Mt,wt,1.018,ft,.016,.009);for(let ot=0;ot<5;ot++){const[gt,It]=st(ae,nt+I(J,-.145,.114),I(J,1.34,1.56)),St=I(J,1.23,1.446);T(wt,1.018,ft,gt,St,It,.006,.002);for(let ut=0;ut<Math.round(31*G);ut++){const At=Math.sqrt(ht());A0(d,wt+At*(gt-wt),1.018+At*(St-1.018),ft+At*(It-ft),I(ht,.2,2.41),ut*2.4,ht()*6,I(ht,.041,.079),U0(ht,2))}if(ot===1||ot===4)for(let ut=0;ut<4;ut++)A0(g,gt,St,It,J()*6,ut*2.4,J()*6,I(J,.014,.024),new I0(.37,.49,.85))}}}if(dt){const L=s0(24642265),F=s0(25392464),K=new rn(2,2,2,30,7,6).toNonIndexed(),Z=K.getAttribute("position"),H=new tt,et=new tt,Q=ot=>.438+.43*Math.exp(-(((ot+6.07)/.684)**2))+.391*Math.exp(-(((ot+4.61)/.505)**2))+.078*Math.sin(5*ot-1.58);for(let ot=0;ot<Z.count;ot++){H.fromBufferAttribute(Z,ot),et.copy(H).clampScalar(-.62,.62),H.sub(et).setLength(.38).add(et);const{x:gt,y:It,z:St}=H,ut=-5.635+1.96*gt,At=Q(ut)+.041*Math.sin(8*ut+3*St)+.019*Math.cos(13*ut-7*St),qt=-.013+(.5+.5*It)*(At+.013),Ot=-1.363+.294*St+.048*Math.sin(4*ut+It)+.023*Math.sin(10*ut+4*It)-.04*It*It,[Et,Lt]=st(ae,ut,Ot);Z.setXYZ(ot,Et,qt,Lt)}K.computeVertexNormals(),v.push(K);const J=new Mn,ht=new tt,nt=new tt,vt=new tt,Mt=new tt,wt=new Ve;for(let ot=0;ot<Z.count;ot+=3){J.setFromAttributeAndIndices(Z,ot,ot+1,ot+2).getNormal(ht);const gt=ht.x*ae.cx+ht.z*ae.cz,It=1730*Math.max(.125,gt,.86*ht.y),St=Math.floor(J.getArea()*It*Math.sqrt(G)+F());for(let ut=0;ut<St;ut++){if(H.lerpVectors(J.a,J.b,F()).lerp(J.c,1-Math.sqrt(F())),H.y<.128)continue;nt.set(0,1,0),Math.abs(ht.y)>.94&&nt.set(1,0,0),nt.cross(ht).normalize().applyAxisAngle(ht,F()*6.28).addScaledVector(ht,I(F,.29,1.19)).normalize(),vt.crossVectors(nt,ht).normalize().applyAxisAngle(nt,I(F,-.68,.68)),wt.makeBasis(vt,nt,Mt.crossVectors(vt,nt));const At=I(F,.056,.092),qt=U0(F,2).multiplyScalar(I(F,.85,1.57)+.43*ht.y);qt.b*=.81,l.add(wt.scale(Mt.set(1.18*At,At,At)).setPosition(H),qt)}}const ft=s0(22652464);for(const ot of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[gt,It]=st(ae,ot,-1.402),[St,ut]=st(ae,ot+.023,-1.264),At=.67*Q(ot);T(gt,-.012,It,St,At,ut,.014,.008);for(let qt=0;qt<5;qt++){const Ot=ot+I(L,-.17,.16),[Et,Lt]=st(ae,Ot,I(L,-1.325,-1.018)),Rt=Q(Ot)+I(L,.02,.168);T(St,At,ut,Et,Rt,Lt,.006,.002);for(let Dt=0;Dt<Math.round(24*G);Dt++){const Yt=Math.sqrt(ft());A0(d,St+Yt*(Et-St),At+Yt*(Rt-At),ut+Yt*(Lt-ut),I(ft,.18,2.24),Dt*2.4,ft()*6,I(ft,.046,.085),U0(ft,2).multiplyScalar(I(ft,.91,1.57)))}if(qt===1||qt===4)for(let Dt=0;Dt<5;Dt++)A0(g,Et,Rt,Lt,L()*6,Dt*2.4,L()*6,I(L,.014,.025),new I0(.75,I(L,.059,.153),.034))}}}const zt=(L,F=S,K=!1)=>{const Z=new Ss(L.map(([Mt,wt,ft])=>{const[ot,gt]=st(M0,Mt,wt);return new tt(ot,ft,gt)})),H=Z.getLength(),et=L.length*(K?6:3),Q=K?32:10,J=new Ps(Z,et,1,Q),ht=J.getAttribute("position"),nt=J.getAttribute("normal"),vt=new tt;for(let Mt=0;Mt<=et;Mt++){const wt=Mt/et;Z.getPointAt(wt,vt);const ft=Z.getUtoTmapping(wt,wt*H)*(L.length-1),ot=Math.min(L.length-2,Math.floor(ft)),gt=Y0.lerp(L[ot][3],L[ot+1][3],ft-ot);for(let It=0;It<=Q;It++){const St=Mt*(Q+1)+It,ut=2*Math.PI*It/Q,At=K?.04*Math.sin(7*ut+4*wt+.32*Math.sin(18*wt))+.022*Math.cos(13*ut-5*wt)+.013*Math.sin(8*ut+61*wt):0,qt=gt*(1+.075*Math.sin(6*Math.PI*It/Q+3*wt)+At);ht.setXYZ(St,vt.x+qt*nt.getX(St),vt.y+qt*nt.getY(St),vt.z+qt*nt.getZ(St))}}if(K){J.computeVertexNormals();for(let Mt=0;Mt<=et;Mt++){const wt=Mt*(Q+1);vt.fromBufferAttribute(nt,wt).add(new tt().fromBufferAttribute(nt,wt+Q)).normalize();for(const ft of[wt,wt+Q])nt.setXYZ(ft,vt.x,vt.y,vt.z)}}return F.push(J),Z},at=[],yt=L=>zt(L.map(([F,K,Z,H])=>{const[et,Q]=k0(M0,c0+F,Zt+K);return[et,Q,Z,H]}),at);yt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Vt=[],Ft=(L,F,K,Z)=>{const H=new Yo(1,1),et=H.getAttribute("position");for(let Q=0;Q<et.count;Q++){const J=et.getX(Q),ht=et.getZ(Q),nt=et.getY(Q),vt=Z*(1+.08*Math.sin(5*J+3*ht+12*L)+.06*Math.cos(6*ht-4*nt));et.setXYZ(Q,c0+L+J*vt,K+nt*vt*1.25,Zt+F+ht*vt)}Vt.push(H),v.push(H)};Ft(.013,.014,1.83,.175);const $t=s0(23422540);for(let L=0;L<7;L++){const F=L*2.4,K=Math.sin(F),Z=Math.cos(F);L<3&&yt([[0,.006,.228,.028],[K*.075,Z*.075,.119,.026],[K*.125,Z*.125,.067,.009]]);const H=I($t,1.42,1.68);yt([[.014,.01,1.01+L*.018,.033],[K*.148,Z*.148,1.18+L*.024,.021],[K*.32,Z*.32,H,.008]]),Ft(K*.302,Z*.302,H+.106,.127+.01*Math.cos(3*F))}const Tt=new Yo(1,5).getAttribute("position");for(let L=0;L<Tt.count;L++){const F=Tt.getX(L),K=Tt.getY(L),Z=Tt.getZ(L),H=.475+.024*Math.sin(10*F+4*Z)+.017*Math.cos(13*Z-7*K)+.03*K;Tt.setXYZ(L,c0+F*H,1.71+K*H*.91,Zt+Z*H)}const Qt=new Mn,Kt=new tt,y0=new tt,o0=Math.min(1,Math.sqrt(.5/G)),Ht=new tt,u0=new tt;for(let L=0;L<Math.round(650*G);L++){const F=3*Math.floor($t()*Tt.count/3);Ht.fromBufferAttribute(Tt,F).lerp(u0.fromBufferAttribute(Tt,F+1),$t()),Ht.lerp(u0.fromBufferAttribute(Tt,F+2),1-Math.sqrt($t()));const K=Math.atan2(Ht.x-c0,Ht.z-Zt),Z=Math.acos(Y0.clamp((Ht.y-1.71)/.48,-1,1)),H=Ht.clone().add(new tt(Ht.x-c0,Ht.y-1.71,Ht.z-Zt).normalize().multiplyScalar(I($t,.044,.103)));let et=1/0;for(const Q of Vt){const J=Q.getAttribute("position");for(let ht=0;ht<J.count;ht+=3){Qt.setFromAttributeAndIndices(J,ht,ht+1,ht+2).closestPointToPoint(H,Kt);const nt=Kt.distanceToSquared(H);nt<et&&(et=nt,y0.copy(Kt))}}H.sub(y0).clampLength(0,.142).add(y0),T(y0.x,y0.y,y0.z,H.x,H.y,H.z,.0035,.0016,at);for(let Q=0;Q<4;Q++){u0.lerpVectors(y0,H,(Q+1)/4);const J=U0($t,2).multiplyScalar(I($t,.61,1.44));J.r*=1.38,A0(d,u0.x,u0.y,u0.z,Z*.4+I($t,-1.02,1.02),K+I($t,-1.1,1.1),$t()*6.28,I($t,.056,.091)*o0,J)}}const q0=s0(268623);for(const[L,F,K,Z]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[H,et]=st(r0,L,F);T(H,0,et,H,K,et,.018,.008,S),q(H,K,et,Z,155,1,l,.071,void 0,q0)}const z0=s0(268625);for(let L=0;L<12;L++){const[F,K]=st(r0,24.83+.2*L,I(z0,-1.24,-1.19));for(let Z=0;Z<24;Z++){const H=2.4*Z+L,et=I(z0,-2.39,-1.68),Q=Math.sin(H)*r0.cx+Math.cos(H)*r0.cz,J=I(z0,.39,.53)*(1-.29*Math.max(0,Q)),ht=new I0(.24,.31,.088).multiplyScalar(I(z0,.65,1.36));A0(lt,F,.01,K,et,H,I(z0,-.2,.2),J,ht)}}const K0=s0(2538);for(let L=0;L<22;L++){const F=2.45-L*.228,[K,Z]=st(M0,-2.49+.01*F,F),H=I(K0,.275,.33);T(K,0,Z,K,H,Z,.022,.012,S);const et=l.mats.length;q(K,H,Z,.166,91,1,l,.061,void 0,K0);for(let ht=et;ht<l.mats.length;ht++){const nt=l.mats[ht].elements,Mt=Y0.smoothstep(nt[13]+nt[5]-H,.012,.14)*(.74+.26*Math.sin(21*(nt[12]-K)+1.9*L)),wt=l.cols[ht];wt.r+=.115*Mt,wt.g+=.064*Mt,wt.b+=.009*Mt}const[Q,J]=st(M0,-3.18+.01*F,F);T(Q,0,J,Q,.145,J,.014,.007,S),q(Q,I(K0,.135,.235),J,.17,48,1,d,.081,void 0,K0)}const F0=s0(22032),[d0,S0]=st(M0,-2.96,.36);for(let L=0;L<8;L++){const F=I(F0,-3.05,-2.82),K=.045+L*.084,[Z,H]=st(M0,F,K),et=I(F0,.68,.85)-.28*Math.abs(K-.38);T(d0,0,S0,Z,et,H,.017,.006,S);for(let Q=0;Q<3;Q++){const J=.33+Q*.23,[ht,nt]=st(M0,F+I(F0,-.055,.078),K+I(F0,-.045,.045)),vt=et*J+.105;T(d0+(Z-d0)*J,et*J,S0+(H-S0)*J,ht,vt,nt,.006,.002,S),q(ht,vt,nt,I(F0,.112,.156),52,Q===2?2:1,d,.084,void 0,K0)}}{((Z,H,et,Q,J)=>{for(let ht=0;ht<J*G;ht++){const nt=k()*H,Mt=(k()<.5?-1:1)*(et-.03-Math.pow(k(),3)*.4),wt=Z.ox+Z.ax*nt+Z.cx*Mt,ft=Z.oz+Z.az*nt+Z.cz*Mt;k()<.62?A0(w,wt,Q+.006,ft,-Math.PI/2+I(k,-.45,.45),k()*6.3,I(k,-.3,.3),I(k,.04,.065),Ro(k).multiplyScalar(I(k,.85,1.25))):A0(M,wt,Q+.012,ft,-Math.PI/2+I(k,-.6,.6),k()*6.3,I(k,-.6,.6),I(k,.07,.11),new I0(I(k,.42,.58),I(k,.28,.38),I(k,.1,.16)))}})(Xe,$o,ze,le,64);const F=s0(60613);((Z,H,et,Q,J,ht)=>{for(let nt=0;nt<ht;nt++){const vt=I(F,H,et),wt=(nt%2===0?-1:1)*(Q-I(F,.28,.8)),ft=Math.round(I(F,7,15));for(let ot=0;ot<ft;ot++){const gt=Math.pow(F(),.7)*I(F,.16,.32),It=F()*Math.PI*2,St=vt+Math.cos(It)*gt*1.6,ut=Math.max(-Q+.22,Math.min(Q-.22,wt+Math.sin(It)*gt)),At=Z.ox+Z.ax*St+Z.cx*ut,qt=Z.oz+Z.az*St+Z.cz*ut;if(F()<.72)A0(w,At,J+.006+ot*4e-4,qt,-Math.PI/2+I(F,-.3,.3),F()*6.3,I(F,-.25,.25),I(F,.075,.11),Ro(F).multiplyScalar(I(F,1,1.3)));else{const Et=F()<.5?new I0(I(F,.5,.62),I(F,.33,.42),I(F,.1,.15)):new I0(I(F,.32,.42),I(F,.2,.26),I(F,.08,.12));A0(M,At,J+.02,qt,-Math.PI/2+I(F,-.7,.7),F()*6.3,I(F,-.9,.9),I(F,.11,.16),Et)}}}})(Xe,1,$o-.3,ze,le,3)}const E0=[];for(const L of o.climbers){const F=L.q[0]-L.p[0],K=L.q[1]-L.p[1],Z=Math.hypot(F,K);if(Z<1)continue;const H=F/Z,et=K/Z,[Q,J]=on(...L.p),ht=Q>29&&Q<29.6&&J<-1.7&&J>-2.1,nt=L.p[0]===-184.28&&L.p[1]===9.32&&L.q[0]===-187.71&&L.q[1]===11.38;if(L.shadeHost){const ut=Ke.climbers.find(n0=>n0.id==="np-bougainvillea-3"),[At,qt]=ut.at,Ot=(n0,e0,i0)=>new tt(At+H*n0+L.n[0]*i0,e0,qt+et*n0+L.n[1]*i0),Et=(n0,e0,i0)=>T(n0.x,n0.y,n0.z,e0.x,e0.y,e0.z,i0,.8*i0),Lt=s0(42205),Rt=s0(42204);let Dt=Ot(0,As-.05,.08);const Yt=Ot(-.04,1.04,.41);Et(Dt,Yt,.039),Dt=Yt;const Wt=ut.from,Jt=19;for(let n0=0;n0<=Jt;n0++){const e0=n0/Jt,i0=Wt+e0*(ut.height-Wt-.19),f0=Ot(.102*Math.sin(9*e0),i0,.425+.028*Math.sin(19*e0));Et(Dt,f0,.037-.027*e0),Dt=f0;for(const w0 of[-1,1]){const x0=Y0.smoothstep(i0,3.69,4.15),C0=w0<0?.52:.58,$0=Y0.lerp(C0,ut.spread*.5-.11,x0),oe=I(Lt,-.12,.18),J0=Ot(w0*I(Lt,.04,$0*.57),i0+oe,.49);Et(f0,J0,.012);const te=i0>3.7?.63:.23;for(let se=0;se<7;se++){const ie=Math.min(.14+x0*.15,ut.height-i0-.03),we=Ot(w0*I(Lt,.02,$0),i0+I(Lt,-.21,ie),I(Lt,.49,.8));Et(J0,we,.005);const so=Lt()<te;for(let xo=0;xo<Math.ceil(14*G);xo++){const Ao=xo%4===0?f0.clone().lerp(J0,Rt()):J0.clone().lerp(we,Rt());A0(d,Ao.x,Ao.y,Ao.z,Rt()*6,xo*2.4,Rt()*6,I(Rt,.082,.152),U0(Rt,1)),so&&xo%2===0&&(Ao.lerp(we,I(Rt,.72,.97)),A0(x,Ao.x,Ao.y,Ao.z,Rt()*6,xo*2.4,Rt()*6,I(Rt,.041,.069),Ro(Rt)))}}}}}const vt=L.shadeHost||nt||Q>8&&Q<26.1&&Math.abs(J)<2.3||ht||L.hidden||ul(L.p,L.q)||Yl(L.p,L.q)==="traced"?t0():void 0,[Mt,wt]=k0(M0,...L.p),ft=Math.hypot(Mt+3.384,wt-2.459)<.05&&Math.abs(Z-17.1)<.05&&Math.abs(L.top-1.95)<.01,[ot,gt]=k0(Qe,...L.p),It=Math.abs(ot-1.205)<.02&&Math.abs(gt+1.261)<.02,St=Math.max(1,Math.floor(Z/3.2));for(let ut=0;ut<St;ut++){if(r()>.8&&L.base===void 0)continue;const At=(ut+.5)*(Z/St)+(L.base===void 0?I(r,-.6,.6):0),qt=L.base===void 0?I(r,1.4,2.6):Z,Ot=L.p[0]+H*(L.stemAt??At)+L.n[0]*.12,Et=L.p[1]+et*(L.stemAt??At)+L.n[1]*.12;if(n(Ot,Et,.05))continue;const Lt=ft&&ut===0?t0():void 0,Rt=0;T(Ot-L.n[0]*.06,Rt,Et-L.n[1]*.06,Ot-L.n[0]*.04,L.top*.7,Et-L.n[1]*.04,.045,.028);for(let Yt=0;Yt<2;Yt++){const Wt=I(r,-.5,.5);r(),T(Ot-L.n[0]*.04,L.top*.45,Et-L.n[1]*.04,Ot+H*Wt-L.n[0]*.03,L.top-I(r,.3,.6),Et+et*Wt-L.n[1]*.03,.018,.01)}const Dt=Math.round(qt*62*G);for(let Yt=0;Yt<Dt;Yt++){const Wt=I(r,-.5,.5)*qt,Jt=Math.pow(r(),.7),n0=L.top+.2-Jt*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(Wt*1.4));if(n0<.25)continue;const e0=.08+I(r,0,.3)*(1-Jt*.6)+(n0>L.top-.25?I(r,-.35,.05):0),i0=I(r,.14,.26),f0=r(),w0=Math.round(I(r,14,26)),x0=Ro(r);f0<.25&&x0.setRGB(I(r,.42,.55),I(r,.01,.03),I(r,.08,.14));for(let C0=0;C0<w0+14;C0++){const $0=I(r,-1,1)*i0,oe=I(r,-1,.6)*i0,J0=I(r,-.4,1)*i0,te=L.p[0]+H*(At+Wt+$0)+L.n[0]*(e0+J0),se=n0+oe,ie=L.p[1]+et*(At+Wt+$0)+L.n[1]*(e0+J0);if(se<.15||n(te,ie,-.05)&&se<2)continue;const we=It&&k0(Qe,te,ie)[0]<1.99?Xo([d.mats,d.cols,x.mats,x.cols]):void 0;if(C0<w0){const so=x0.clone().multiplyScalar(I(r,.8,1.15));A0(x,te,se,ie,r()*6,r()*6,r()*6,I(r,.045,.07),so)}else A0(d,te,se,ie,r()*6,r()*6,r()*6,I(r,.08,.12),U0(r,1));we==null||we()}}for(const Yt of[1.2,2,2.8]){if(L.base!==void 0||Yt>L.top-.15||Yt<Rt+.3)continue;const Wt=L.p[0]+H*At+L.n[0]*.035,Jt=L.p[1]+et*At+L.n[1]*.035,[n0,e0]=k0(r0,Wt,Jt),i0=Math.abs(H*r0.ax+et*r0.az)*(qt/2+.2);e0>1.5&&e0<2.6&&n0+i0>26.8&&n0-i0<31.1||m.obox(Wt,Jt,H,et,qt+.4,.008,Yt-.004,Yt+.004)}Lt==null||Lt(),_.push({x:Ot,z:Et,kind:"cicada"})}if(ft){const ut=s0(2203),At=s0(22033),qt=(Ot,Et,Lt=!1)=>{const Rt=zt(Ot.map(([Dt,Yt],Wt)=>{const[Jt,n0]=k0(M0,L.p[0]+H*Dt+L.n[0]*.094,L.p[1]+et*Dt+L.n[1]*.094);return[Jt,n0,Yt,Et*.77**Wt]}));for(let Dt=1;Dt<Ot.length;Dt++)if(!(Ot[Dt][1]<.9))for(let Yt=0;Yt<4;Yt++){const Wt=Rt.getPoint((Dt-1+(Yt+.85)/4)/(Ot.length-1)),Jt=(Yt%2?-1:1)*I(At,.065,.19),n0=I(At,.032,.125),e0=Wt.clone().add(new tt(H*Jt+L.n[0]*n0,I(At,-.14,.09),et*Jt+L.n[1]*n0));T(Wt.x,Wt.y,Wt.z,e0.x,e0.y,e0.z,.004,.0015,S);for(let i0=0;i0<Math.round(17*G);i0++){const{x:f0,y:w0,z:x0}=Wt.clone().lerp(e0,ut());Lt&&i0%5===0&&A0(x,f0,w0,x0,ut()*6,ut()*6,ut()*6,.063,Ro(ut)),A0(d,f0,w0,x0,I(ut,.2,2.9),ut()*6.28,ut()*6.28,I(ut,.082,.153),U0(ut,1).multiplyScalar(I(ut,.4,.95)))}}};qt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),qt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),qt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),qt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),qt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),qt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),qt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),qt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),qt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),qt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),qt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(vt==null||vt(),nt)for(const ut of[1,-1]){const At=ut<0,qt=At?"np-bougainvillea-1":"np-bougainvillea-2",Ot=Ke.climbers.find(e0=>e0.id===qt),[Et,Lt]=Ot.at,Rt=s0(On(qt)),Dt=s0(On(qt+"-leaves")),Yt=(e0,i0,f0)=>new tt(Et+H*ut*e0+L.n[0]*f0,i0,Lt+et*ut*e0+L.n[1]*f0),Wt=(e0,i0,f0)=>T(e0.x,e0.y,e0.z,i0.x,i0.y,i0.z,f0,.78*f0);let Jt=Yt(0,io-.04,.108);const n0=22;for(let e0=0;e0<n0;e0++){const i0=.58+(Ot.height-.72)*e0/(n0-1);if(i0<io+.32)continue;const f0=i0>2.67&&i0<3.98,w0=f0?(At?.024:-.114)+.018*Math.sin(e0*1.44):.095+.05*Math.sin(e0*.81),x0=Yt(w0,i0,.12+.02*Math.cos(e0));if(Wt(Jt,x0,.038-.025*e0/n0),Jt=x0,f0){E0.push({joint:x0,side:ut,node:Yt});continue}const C0=i0>3.98,$0=C0?At?.98:.85:.52,oe=Yt(I(Rt,.08,$0*.67),i0+.05,C0?.35:.28);Wt(x0,oe,.011);const J0=i0>(At?3.9:3.1)||i0>1.7&&Rt()<.19;for(let te=0;te<(C0?28:14);te++){const se=Yt(I(Rt,.03,$0),i0+I(Rt,-.17,C0?.23:.14),C0?I(Rt,.46,.82):I(Rt,.32,.67));Wt(oe,se,.004);for(let ie=0;ie<Math.ceil(10*G);ie++){const we=oe.clone().lerp(se,Dt());if(A0(d,we.x,we.y,we.z,Dt()*6,Dt()*6,Dt()*6,I(Dt,.075,.124),U0(Dt,1)),J0&&ie%2===0){const so=oe.clone().lerp(se,I(Dt,.72,1));A0(x,so.x,so.y,so.z,Dt()*6,Dt()*6,Dt()*6,I(Dt,.044,.061),Ro(Dt))}}}}}}const m0=(L,F,K,Z,H)=>{const et=L===-168.46&&F===11.7&&!Pr(L,F);if(!et&&n(L,F,.3))return;const Q=s0(Math.round(L*1009+F*1709)),J=s0(Math.round(F*1777+L*379)),ht=new tt(L+I(Q,-.14,.14),K*.49,F+I(Q,-.14,.14)),nt=L===-193.2&&F===20.6?io-.04:et?-.02:0;T(L,nt,F,ht.x,ht.y,ht.z,.16,.11);const vt=H?6:5;for(let Mt=0;Mt<=vt;Mt++){const wt=Mt*2*Math.PI/vt+I(Q,-.25,.25),ft=Mt===vt?0:Z*I(Q,.36,.52),ot=new tt(L+Math.cos(wt)*ft,K*(Mt===vt?.87:I(Q,.65,.78)),F+Math.sin(wt)*ft);et&&(ot.y=4.56+.42*(ot.y-4.56)),T(ht.x,ht.y,ht.z,ot.x,ot.y,ot.z,.084,.043);for(let gt=0;gt<6;gt++){const It=wt+gt*2.4,St=Z*I(Q,.11,.27),ut=ot.clone().add(new tt(St*Math.cos(It),Z*I(Q,-.025,.21),St*Math.sin(It)));T(ot.x,ot.y,ot.z,ut.x,ut.y,ut.z,.034,.012);const At=Z*I(Q,.14,.21);W(ut.x,ut.y,ut.z,At*(et?.68:.82),et?.71:.84);for(let qt=0;qt<18;qt++){const Ot=qt*2.4+It,Et=(qt+.5)/9-1,Lt=Math.sqrt(1-Et*Et),Rt=new tt(Math.cos(Ot)*Lt,Et*.84,Math.sin(Ot)*Lt).multiplyScalar(At),Dt=ut.clone().addScaledVector(Rt,.53),Yt=ut.clone().add(Rt);et&&(Yt.y-=.19*Lt*Lt),T(ut.x,ut.y,ut.z,Yt.x,Yt.y,Yt.z,.011,.004);for(let Wt=0;Wt<Math.ceil(6+6*G);Wt++){const Jt=Yt.clone().lerp(Dt,J()*.42);A0(d,Jt.x,Jt.y,Jt.z,I(J,.55,2.25),Math.PI/2-Ot+I(J,-1.35,1.35),I(J,-.75,.75),I(J,.1,.18),et?U0(J,2).multiplyScalar(1.28):U0(J,gt%3===0?2:0))}}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},L0=(L,F,K,Z,H)=>{const et=s0(Math.round(L*1009+F*1709)),Q=s0(Math.round(F*1777+L*379)),J=(ft,ot,gt,It)=>T(ft.x,ft.y,ft.z,ot.x,ot.y,ot.z,gt,It,S),ht=new tt(L,0,F),nt=new tt(L+H[0],K*.4,F+H[1]),vt=ht.clone().lerp(nt,.5).add(new tt(-H[0]*.12,0,-H[1]*.12));J(ht,vt,.17,.145),J(vt,nt,.145,.125);const Mt=(ft,ot,gt,It,St)=>{const ut=U0(Q,St?0:2).multiplyScalar(1.4);A0(h,ft.x,ft.y,ft.z,gt,ot,I(Q,-.45,.45),It*I(Q,.85,1.25),ut)},wt=7;for(let ft=0;ft<wt;ft++){const ot=ft===wt-1,gt=ft*2*Math.PI/(wt-1)+I(et,-.25,.25),It=(At,qt,Ot=gt)=>new tt(nt.x+Math.cos(Ot)*At*Z,qt*K,nt.z+Math.sin(Ot)*At*Z),St=It(ot?.05:.2,I(et,.56,.61)),ut=It(ot?.1:I(et,.42,.5),I(et,.72,.8));J(nt,St,.082,.056),J(St,ut,.056,.032);for(let At=0;At<7;At++){const qt=gt+(ot?At*.9:(At-3)*.23)+I(et,-.1,.1),Ot=ot?I(et,.12,.4):At%2?I(et,.52,.72):I(et,.74,.93),Et=It(Ot,.97-.4*Ot*Ot+I(et,-.07,.06),qt),Lt=St.clone().lerp(ut,I(et,.45,1)),Rt=Lt.clone().lerp(Et,.55).add(new tt(0,.05*K,0));J(Lt,Rt,.024,.015),J(Rt,Et,.015,.006);const Dt=Math.ceil(10+8*G);for(let Yt=0;Yt<Dt;Yt++){const Wt=Math.sqrt((Yt+.5)/Dt),Jt=Wt<.5?Lt.clone().lerp(Rt,Wt*2):Rt.clone().lerp(Et,Wt*2-1);Mt(Jt,-Math.PI/2-qt+I(Q,-1.5,1.5)*(1.25-.6*Wt),I(Q,-.55,.3)-.4*Wt,1.55,Yt%3===0)}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},V0=(L,F,K)=>{const Z=L+I(r,-.4,.4),H=F+I(r,-.4,.4);T(L,0,F,Z,K,H,.26,.2,P),T(Z,K-.6,H,Z,K+.15,H,.3,.34,P);const et=26;for(let Q=0;Q<et;Q++){const J=Q%3===0,ht=J?I(r,.35,.75):I(r,-.45,.1),nt=Q*2.399+r()*.25;A0(c,Z,K+(J?.12:0),H,ht,nt,I(r,-.15,.15),(J?.75:1)*I(r,.9,1.15),U0(r,2))}E.push({x:L,z:F,r:.35})},B0=(L,F,K)=>{T(L,0,F,L,K*.3,F,.12,.1);const Z=new yo(.06,.5,K-.7,10,6),H=Z.getAttribute("position");for(let Q=0;Q<H.count;Q++){const J=H.getY(Q)/(K-.7)+.5,ht=Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*.5+.04,nt=Math.atan2(H.getZ(Q),H.getX(Q)),vt=ht*(.9+.15*Math.sin(nt*5+J*9));H.setXYZ(Q,Math.cos(nt)*vt,H.getY(Q),Math.sin(nt)*vt)}Z.computeVertexNormals(),Z.translate(L,.7+(K-.7)/2,F),v.push(Z);const et=Math.round(1700*G);for(let Q=0;Q<et;Q++){const J=r(),ht=.6+J*(K-.6),nt=.55*Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,vt=r()*Math.PI*2;A0(l,L+Math.cos(vt)*nt,ht,F+Math.sin(vt)*nt,I(r,-1.2,0),vt+Math.PI/2,I(r,-.5,.5),I(r,.13,.18),U0(r,1))}},[mt,jt]=st(M0,-2.93,-.24);if(!n(mt,jt,.3)){const L=s0(22031);zt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]],S,!0),zt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]],S,!0),zt([[-2.93,-.11,2.12,.074],[-2.8,-.17,2.35,.056],[-2.67,-.29,2.52,.039],[-2.62,-.34,2.77,.014]]),zt([[-2.92,-.06,2.24,.059],[-2.99,.03,2.44,.048],[-3.01,.24,2.63,.026],[-2.99,.34,2.84,.011]]),zt([[-2.88,-.44,2.16,.045],[-2.76,-.55,2.29,.038],[-2.66,-.71,2.51,.021],[-2.63,-.75,2.75,.009]]);for(const[K,Z,H,et]of[[-2.85,-.16,1.41,.032],[-2.82,-.16,1.94,.044],[-2.83,-.44,2.18,.064],[-2.82,-.89,2.24,.073]]){const[Q,J]=st(M0,K,Z);S.push(new Xs(et,9,6).scale(1,.81,1).translate(Q,H,J))}const F=s0(22034);for(const K of[-1,1]){const Z=K<0?-.88:.36,H=K<0?2.24:2.56;for(let et=0;et<5;et++){const Q=I(L,-3.05,-2.42),J=K*(.32+et*.29),ht=I(L,2.71,3.16),nt=zt([[-2.86,Z,H,.033],[(Q-2.86)/2,Z*.45+J*.55,H+(ht-H)*.37,.021],[Q,J,ht,.008]]),[vt,Mt]=st(M0,Q,J);q(vt,ht,Mt,I(L,.26,.41),162,1,d,.155,void 0,F);const wt=nt.getPoint(.64),[ft,ot]=st(M0,Q+.115,J+K*.09),gt=Math.max(2.45,ht-.28);T(wt.x,wt.y,wt.z,ft,gt,ot,.014,.003,S),q(ft,gt,ot,I(L,.124,.195),59,1,d,.14,void 0,F)}}}m0(-149.3,37,4.6,2.6,!0),m0(-147.2,42.8,4.2,2.4,!0),m0(-168.46,11.7,6,3.4,!1),m0(-163,15.9,5.2,3,!1);{const K=25*Math.PI/180,Z=(Q,J,ht)=>new tt(-175.35+Q*Math.cos(K)+ht*Math.sin(K),As+J,7-Q*Math.sin(K)+ht*Math.cos(K)),H=(Q,J=!1)=>{const ht=Q.map(([Ot,Et,Lt])=>Z(Ot,Et,Lt)),nt=ht.length-1,vt=24,Mt=[],wt=[],ft=new tt,ot=new tt(0,1,0),gt=(Ot,Et,Lt,Rt,Dt=!1)=>{const Yt=new tt(1,0,0).cross(Et).normalize(),Wt=Et.clone().cross(Yt),Jt=Mt.length;for(let n0=0;n0<vt;n0++){const e0=2*Math.PI*n0/vt,i0=e0+.24*Rt+.09*Math.sin(3*Rt);ft.copy(Wt).multiplyScalar(Math.cos(e0)).addScaledVector(Yt,Math.sin(e0));const f0=Math.pow(.5+.5*Math.cos(7*i0+Math.sin(3*e0)),4),w0=Math.hypot(2.65*Math.sin(.5*(e0-1.25-.42*Math.sin(Rt))),4.3*(Rt-nt*.62)),x0=.16*(1-Y0.smoothstep(w0,.05,.59)),C0=.037*Math.sin(3*i0)+.023*Math.sin(5*i0+.8),$0=J?(1-Y0.smoothstep(Rt,.12,.97))*(.14+.105*Math.cos(5*i0)):0,oe=J?0:Y0.smoothstep(Rt,nt-.95,nt-.1)*(1-Y0.smoothstep(Rt,nt+.22,nt+.75))*(.36+.115*Math.sin(4*e0+ht[nt].x)+.08*Math.cos(7*i0))*Math.max(0,1+Math.min(0,ft.z)*3),J0=Lt*((Dt?1:.935+C0-.128*f0-x0)+$0+oe);if(Mt.push(Ot.clone().addScaledVector(ft,J0)),!Jt)continue;const te=Jt+n0,se=Jt+(n0+1)%vt;wt.push(te-vt,te,se,te-vt,se,se-vt)}};for(let Ot=0;Ot<=nt*6;Ot++){const Et=Ot/6,Lt=Math.min(nt-1,Math.floor(Et)),Rt=ht[Lt].clone().lerp(ht[Lt+1],Et-Lt),Dt=ht[Lt+1].clone().sub(ht[Lt]).normalize();Ot===nt*6?Dt.copy(ot):Lt>0&&Ot%6===0&&Dt.add(ht[Lt].clone().sub(ht[Lt-1]).normalize()).normalize();const Yt=Y0.lerp(Q[Lt][3],Q[Lt+1][3],Et-Lt);gt(Rt,Dt,Yt,Et)}const It=ht[nt],St=Q[nt][3],ut=(Ot,Et)=>gt(It.clone().addScaledVector(ot,Ot*St),ot,Et*St,nt+Ot,!0);J?(ut(.45,.835),ut(.86,.49)):(ut(.38,.9),ut(.7,.71),ut(.77,.59),ut(.69,.49));const At=new jo().setFromPoints(Mt);At.setIndex(wt),At.computeVertexNormals(),y.push(At);const qt=(Ot,Et)=>{const Lt=new jo().setFromPoints(Ot),Rt=[];for(let Dt=1;Dt<vt-1;Dt++)Rt.push(0,Et?Dt:Dt+1,Et?Dt+1:Dt);return Lt.setIndex(Rt),Lt.computeVertexNormals(),Lt};if(y.push(qt(Mt.slice(0,vt),!0)),(J?y:at).push(qt(Mt.slice(-vt),!1)),!J&&St>.12){const Ot=It.x<-175.35,Et=new tt(Ot?-.62:.37,Ot?.04:.21,1).normalize(),Lt=It.clone().lerp(ht[nt-1],Ot?.28:.13),Rt=Lt.clone().addScaledVector(Et,1.59*St),Dt=Rt.clone().addScaledVector(Et,.13*St);T(Lt.x,Lt.y,Lt.z,Rt.x,Rt.y,Rt.z,.86*St,.61*St),T(Rt.x,Rt.y,Rt.z,Dt.x,Dt.y,Dt.z,.61*St,.44*St);const Yt=new Li(.53*St,14);Yt.applyQuaternion(new gn().setFromUnitVectors(new tt(0,0,1),Et));const Wt=Rt.clone().addScaledVector(Et,.09*St);at.push(Yt.translate(Wt.x,Wt.y,Wt.z))}};H([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),H([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),H([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),H([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),H([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const et=s0(122205);for(const[Q,J,ht,nt]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const vt=Z(Q,J,ht);for(let Mt=0;Mt<16;Mt++){const wt=Mt*2.4;A0(d,vt.x+nt*.68*Math.cos(wt),vt.y+nt*.68,vt.z+nt*.68*Math.sin(wt),I(et,.2,1.4),wt,0,I(et,.07,.14),U0(et,2))}}E.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}m0(-158.37,62.56,4,2.2,!0),m0(-139,47,5,3,!1),m0(-166.5,79.7,4.2,2.4,!0);const Ut=t0();V0(-188.4,75.6,9),Ut();for(const[L,F,K]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])V0(L,F,K);const p0=t0();V0(-190,12,10),B0(-187.5,22,9),B0(-187,18,8.5),p0(),m0(-193.2,20.6,5.7,3.6,!1);for(const[L,F,K]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])B0(L,F,K);const h0=(L,F,K)=>{for(let H=0;H<34;H++){const et=H/34,Q=.15+et*1.15,J=new I0(I(r,.1,.14),I(r,.2,.25),I(r,.15,.19));A0(f,L,.04,F,-Q,H*2.399+r()*.2,0,K*(1.05-et*.45)*I(r,.9,1.1),J)}E.push({x:L,z:F,r:.35*K+.2})},G0=(L,F,K=1)=>{for(let Z=0;Z<12;Z++){const H=r()*6.3,et=I(r,.1,.6);T(L,0,F,L+Math.sin(H)*Math.sin(et)*.5*K,Math.cos(et)*.5*K,F+Math.cos(H)*Math.sin(et)*.5*K,.012*K,.01*K),A0(f,L+Math.sin(H)*Math.sin(et)*.5*K,Math.cos(et)*.5*K,F+Math.cos(H)*Math.sin(et)*.5*K,-et-.2,H,I(r,-.3,.3),I(r,.5,.75)*K,U0(r,0))}for(let Z=0;Z<4;Z++){const H=L+I(r,-.25,.25),et=I(r,.85,1.1)*K,Q=F+I(r,-.25,.25);T(L,0,F,H,et,Q,.009*K,.005*K),A0(g,H,et,Q,0,r()*6,1.4,.06,new I0(.8,.28,.03))}E.push({x:L,z:F,r:.4})},ce=t0();V0(-169.9,11.6,5.4),ce();const ge=t0();V0(-169.7,28.4,4.3),ge(),G0(-178.87,26.5,2.4),G0(-178.15,26.19,2.1);const ne=t0();G0(-172.2,28.4),ne(),h0(-178,28.1,.75);const W0=t0();h0(-183.1,12.5,.9),W0(),h0(-169.4,12.2,.7);const _0=(L,F,K,Z,H,et,Q=0,J=0)=>{const ht=Math.hypot(K-L,Z-F),nt=(K-L)/ht,vt=(Z-F)/ht,Mt=new rn(ht-Q,H-.08,et-.1);if(J>0){const ft=Mt.getAttribute("position");for(let ot=0;ot<ft.count;ot++)ft.getX(ot)<0&&ft.setX(ot,ft.getX(ot)+J)}Mt.rotateY(-Math.atan2(vt,nt)),Mt.translate((L+K-Q*nt)/2,(H-.08)/2,(F+Z-Q*vt)/2),v.push(Mt);const wt=Math.round(ht*et*260*G);for(let ft=0;ft<wt;ft++){const ot=I(r,0,ht-Q),gt=r();let It=I(r,-.5,.5)*et,St=I(r,.05,H);gt<.4?St=H+I(r,-.04,.02):It=(gt<.7?-.5:.5)*et+I(r,-.03,.03);const ut=ot<J?Xo([l.mats,l.cols]):void 0;A0(l,L+nt*ot-vt*It,St,F+vt*ot+nt*It,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.07*I(r,.8,1.2),U0(r,1)),ut==null||ut()}for(let ft=.3;ft<ht-Q;ft+=.6)E.push({x:L+nt*ft,z:F+vt*ft,r:et*.5+.05})};for(const[L,F,K]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Z=L<=.2?t0(!0):void 0,H=L===3.1?4.75-L:0;_0(...st(ae,L,1.23),...st(ae,F,1.23),K,.59,0,H);for(let et=L+.28;et<F;et+=.47){const[Q,J]=st(ae,et,1.11),ht=et<L+H?t0(!0):void 0;q(Q,K-.1,J,.24,95,0,d,.072,{col:()=>new I0(.36,.45,.84),frac:.24,sc:g,size:.043}),ht==null||ht()}Z==null||Z()}{const L=s0(22862540),F=new rn(2,2,2,27,9,6).toNonIndexed(),K=F.getAttribute("position");for(let qt=0;qt<K.count;qt++){const Ot=K.getX(qt),Et=K.getY(qt),Lt=K.getZ(qt),Rt=Y0.smoothstep(Et,.35,1),Dt=1-Y0.smoothstep(Ot,-1,-.74),Yt=1.63+1.49*Ot+Dt*(.093*Lt*Lt+.06*Rt),Wt=Y0.smoothstep(Yt,2.02,3.1),Jt=1.29-.15*Dt+.044*Math.sin(Yt*5+Lt)+.024*Math.cos(13*Yt-Lt)-.047*Lt*Lt,n0=Y0.lerp(Jt,1.46,Wt),e0=Et===-1?-.01:.24+(n0-.24)*(.5+.5*Et),i0=Y0.clamp(.235+.2*Yt,.425,.835),f0=1-Y0.smoothstep(e0-i0,.03,.35),w0=1.284+Lt*(.235-.042*Rt-.046*Dt)+.013*Math.sin(9*Yt+Et),x0=Y0.lerp(w0,1.23+.245*Lt,Wt),C0=Y0.lerp(x0,.984+.009*Math.sin(13*Yt),f0*Math.max(0,-Lt)),[$0,oe]=st(ae,Yt,C0);K.setXYZ(qt,$0,e0,oe)}F.computeVertexNormals(),v.push(F);const Z=new tt,H=new tt,et=new tt,Q=new tt,J=new tt,ht=new tt,nt=new tt,vt=new Ve,Mt=new tt,wt=new tt,ft=s0(25402286),ot=s0(22862541),gt=new Mn(Z,H,et);for(let qt=0;qt<K.count;qt+=3){Z.fromBufferAttribute(K,qt),H.fromBufferAttribute(K,qt+1),et.fromBufferAttribute(K,qt+2),gt.getNormal(Q);const Ot=-Q.x*ae.cx-Q.z*ae.cz,Et=-Q.x*ae.ax-Q.z*ae.az,Lt=Math.max(.08,Ot,Et*1.52,Q.y*.55),Rt=Math.floor(685*Math.sqrt(G)*gt.getArea()*Lt+L());for(let Dt=0;Dt<Rt;Dt++){nt.lerpVectors(Z,H,L()).lerp(et,1-Math.sqrt(L()));const[Yt,Wt]=k0(ae,nt.x,nt.z);if(nt.y<Math.min(.87,Math.max(.45,.26+.2*Yt)))continue;ht.set(0,1,0),Math.abs(Q.y)>.94&&ht.set(1,0,0),ht.cross(Q).normalize().applyAxisAngle(Q,ft()*Math.PI);const Jt=Y0.smoothstep(nt.y,.58,1.37),n0=Y0.smoothstep(Yt,2.16,3.1),e0=Y0.smoothstep(Yt,.31,2.95)*(.36+.64*Jt),i0=U0(ft,ft()<.26+.55*e0?2:1).multiplyScalar((I(ft,.86,1.51)+.28*Jt)*(1+.19*e0));i0.r*=1+.28*Jt+.21*e0,i0.b*=1-.14*Jt-.17*e0;for(const f0 of[-1,1]){J.copy(ht).multiplyScalar(f0).addScaledVector(Q,I(ft,.27,.83)),J.y+=I(ft,-.21,.16)+.25*Jt,J.normalize(),Mt.crossVectors(J,Q).normalize().applyAxisAngle(J,I(ft,-.62,.62)),vt.makeBasis(Mt,J,wt.crossVectors(Mt,J));const w0=.89*(Wt-.921);vt.scale(wt.setScalar(Math.min(w0,I(ft,.049-.01*n0,.09-.025*n0)))).setPosition(nt),l.add(vt,i0.clone().multiplyScalar(I(ft,.79,1.18)))}if(nt.y>1.01&&Wt<1.26&&ot()<.031){const f0=new I0(.35,.48,.91).multiplyScalar(I(ot,.81,1.13));for(let w0=0;w0<4;w0++)A0(g,nt.x,nt.y,nt.z,ot()*6,w0*2.4,ot()*6,I(ot,.024,.043),f0)}}}const It=new rn(2,2,2,20,9,5).toNonIndexed(),St=It.getAttribute("position");for(let qt=0;qt<St.count;qt++){const Ot=St.getX(qt),Et=St.getY(qt),Lt=St.getZ(qt),Rt=4.033+.941*Ot,Dt=Y0.smoothstep(Rt,3.1,3.44),Yt=Y0.smoothstep(Rt,3.77,4.38),Wt=Yt*Math.sin(Math.PI*Y0.clamp((Rt-3.77)/1.31,0,1)),Jt=Lt*Lt*Y0.smoothstep(Et,.48,1),e0=.588+(1.46+Dt*(.029+.019*Math.sin(Rt*9+Lt)-.043*Jt)+Wt*(.21-.109*Jt+.016*Math.cos(21*Rt))-.588)*(.5+.5*Et),i0=Y0.smoothstep(e0,.845,1.22),w0=1.23+(.245+Dt*(.009*Math.sin(Rt*11+Et)-.046*Jt)+Wt*(.02-.08*Et*Et))*Lt+Dt*(.042-.018*Yt)*(1-i0),[x0,C0]=st(ae,Rt,w0);St.setXYZ(qt,x0,e0,C0)}It.computeVertexNormals(),v.push(It);const ut=s0(22862544),At=s0(22862555);for(let qt=0;qt<St.count;qt+=3){gt.setFromAttributeAndIndices(St,qt,qt+1,qt+2),gt.getNormal(Q);const Ot=-Q.x*ae.cx-Q.z*ae.cz,Et=Math.max(0,Ot,Q.y*.36),Lt=Math.floor(1990*Math.sqrt(G)*gt.getArea()*Et+ut());for(let Rt=0;Rt<Lt;Rt++){nt.lerpVectors(Z,H,ut()).lerp(et,1-Math.sqrt(ut()));const[Dt,Yt]=k0(ae,nt.x,nt.z);if(nt.y<.865)continue;const Wt=Y0.smoothstep(Dt,3.82,4.49),Jt=I(ut,.042,.067)+Wt*I(ut,.009,.032),n0=Math.min(Jt,.88*(5.02-Dt),.88*(Yt-.922));if(n0<.029)continue;ht.set(0,1,0),Math.abs(Q.y)>.94&&ht.set(1,0,0),ht.cross(Q).normalize().applyAxisAngle(Q,ut()*6.28),J.copy(ht).addScaledVector(Q,I(ut,.36,1.12)),J.y+=I(ut,-.17,.56),J.normalize(),Mt.crossVectors(J,Q).normalize().applyAxisAngle(J,I(ut,-.58,.58)),vt.makeBasis(Mt,J,wt.crossVectors(Mt,J)),vt.scale(wt.setScalar(n0)).setPosition(nt);const e0=Y0.smoothstep(nt.y,.86,1.45),i0=Y0.smoothstep(Dt+.055*Math.sin(18*nt.y),4.13,4.97),f0=U0(ut,ut()<.81-.19*Wt?2:0);f0.r*=1.31+.19*e0-.09*Wt,f0.b*=.78-.09*e0+.12*Wt,f0.multiplyScalar((I(ut,.94,1.82)+e0*.42)*(.8+.2*e0)*(1-.35*i0)),l.add(vt,f0),Ot>.55&&At()<Wt*(.13+.32*i0)*e0&&(J.applyAxisAngle(Q,I(At,1.45,3.17)),Mt.crossVectors(J,Q).normalize(),vt.makeBasis(Mt,J,wt.crossVectors(Mt,J)),vt.scale(wt.setScalar(n0*I(At,.72,.98))).setPosition(nt),l.add(vt,f0.multiplyScalar(I(At,1.15,1.45))))}}}{const L=s0(29742806),F=(H,et,Q)=>{const[J,ht]=st(_e,H,et);return new tt(J,Q,ht)},K=(H,et,Q)=>T(H.x,H.y,H.z,et.x,et.y,et.z,Q,Q*.69,S),Z=[F(.08,-1.695,1.65),F(.185,-1.46,1.92),F(.19,-1.14,2.24),F(.14,-1.03,2.58),F(.03,-.72,2.64),F(-.02,-.42,2.71),F(.06,-.19,2.67),F(.03,.14,2.74),F(-.06,.34,2.69)];for(let H=1;H<Z.length;H++){const et=Z[H-1],Q=Z[H];if(K(et,Q,.022-.002*H),!(H<3))for(let J=0;J<5;J++){const ht=et.clone().lerp(Q,(J+.5)/5),nt=ht.clone().add(new tt(I(L,-.1,.1),I(L,.045,.24),I(L,-.105,.105)));K(ht,nt,.004);const vt=L()<(H===5?.29:.78),Mt=new I0(I(L,.28,.49),.017,I(L,.145,.32));for(let wt=0;wt<10;wt++){const ft=ht.clone().lerp(nt,wt/10);A0(d,ft.x,ft.y,ft.z,I(L,.57,2.03),2.4*wt,L()*6,I(L,.074,.132),U0(L,1)),vt&&wt>=5&&A0(x,ft.x,ft.y,ft.z,L()*6,2.4*wt,L()*6,I(L,.054,.086),Mt.clone().multiplyScalar(I(L,.75,1.26)))}}}}for(const L of[-1,1]){const F=st(_e,-.3,L*1.6),K=st(_e,-3.7,L*1.6),Z=r2(...st(_e,-1.5,L*1.6))?t0():void 0;_0(...F,...K,L>0?1.1:.74,.68),Z==null||Z()}const he=t0(!0);_0(re.x0+.6,re.z1-.55,re.x1-2.2,re.z1-.55,.85,.7,re.x1-2.2-a2),he();const xe=t0();_0(re.x0+.5,re.z0+.8,re.x0+.5,re.z1-2.6,.95,.7),xe();const be=t0();_0(re.x0+1.2,re.z0+.5,re.x1-3,re.z0+.5,.8,.6),be();const Te=(L,F,K)=>{const{point:Z,rise:H,dx:et,dz:Q}=Gn[L],{inset:J,depth:ht=.7,height:nt=.9}=Y1,vt=K-F,Mt=2.31*L,wt=At=>{const qt=At+Mt;return nt+.047*Math.sin(4.1*qt)+.039*Math.sin(7.6*qt+Mt)+.024*Math.sin(15.1*qt)+(L>=4?.047:0)},ft=(At,qt)=>ht*.41+Math.sin(Math.PI*qt)*(.072+.044*Math.sin(5.1*At+Mt)+.021*Math.cos(12*At+3*qt))-.072*qt**6,ot=new rn(vt,1,1,Math.ceil(vt/.14),5,4),gt=ot.getAttribute("position");for(let At=0;At<gt.count;At++){const qt=gt.getX(At)+vt/2+F,Ot=gt.getY(At)+.5,Et=gt.getZ(At)*2,Lt=Et>0?ft(qt,Ot):ht*.41-.039*Ot**5;gt.setY(At,Ot*(wt(qt)-.044-.072*Et**4)),gt.setZ(At,Et*Lt)}ot.computeVertexNormals(),ot.rotateY(-Math.atan2(Q,et));const[It,St]=Z((F+K)/2,J);v.push(ot.translate(It,H,St));const ut=s0(2206e3+L);for(let At=0;At<vt*650*G;At++){const qt=I(ut,F,K),Ot=ut(),Et=Ot<.32,Lt=Et?1:I(ut,.14,.98),Rt=Et?I(ut,-1,1):Ot<.86?1:-1,Dt=Rt*(Rt>0?ft(qt,Lt):ht*.41-.039*Lt**5),[Yt,Wt]=Z(qt,J-Dt-I(ut,-.012,.049)),Jt=Lt*(wt(qt)-.072*Rt**4)+I(ut,-.032,.021),n0=.5+.3*Math.sin(3.8*qt+Mt)+.2*Math.sin(10.9*qt+Mt),e0=U0(ut,ut()<.13+.52*n0?2:1);e0.r*=1.23+.32*n0,e0.g*=.68+.21*n0,e0.multiplyScalar((.54+.68*Lt)*(.68+.69*n0)),A0(l,Yt,H+Jt,Wt,ut()*6,At*2.4,ut()*6,I(ut,.064,.11),e0)}};for(const[L,F]of[[Ad,jl],[Y1,Gn]]){const K=F===Gn,Z=s0(K?22062204:22052204),{inset:H,depth:et=.7,height:Q=.9}=L;for(const J of L.edges){const{solid:ht,len:nt,dx:vt,dz:Mt,rise:wt,point:ft}=F[J];for(const[ot,gt]of ht){const It=ot+(K&&J===4?.48:ot>0?.12:J===0?.15:-.08),St=gt-(K?J===2?.48:J===8?.84:-.08:gt<nt||J===1?.12:J===6?.15:-.08);if(K){Te(J,It,St);continue}const[ut,At]=ft((It+St)/2,H),qt=new rn(St-It,Q-.075,et-.12);qt.rotateY(-Math.atan2(Mt,vt)),v.push(qt.translate(ut,wt+(Q-.075)/2,At));for(let Ot=0;Ot<(St-It)*650*G;Ot++){const Et=I(Z,It,St),Lt=Z(),Rt=Q+.025*Math.sin(Et*6)+.013*Math.sin(Et*11),Dt=Lt<.38?Rt+I(Z,-.036,.02):I(Z,.09,Rt),Yt=Lt<.38?I(Z,-.5,.5):Lt<.82?-.46:.46,[Wt,Jt]=ft(Et,H+et*Yt+I(Z,-.025,.025)),n0=U0(Z,Z()<.22?2:1).multiplyScalar(.64+.52*Dt);A0(l,Wt,wt+Dt,Jt,Z()*6,Ot*2.4,Z()*6,I(Z,.052,.092),n0)}}}}{const L=20*Math.PI/180,F=Math.cos(L),K=Math.sin(L),Z=Math.round(9e3*G);for(let H=0;H<Z;H++){const et=I(r,re.x0+.9,re.x1-.3),Q=I(r,re.z0+.9,re.z1-1);if(Pr(et,Q))continue;const J=new I0(I(r,.05,.1),I(r,.12,.2),I(r,.025,.045)),ht=I(r,-.35,.35),nt=r()*6.3,vt=I(r,-.3,.3),Mt=I(r,.06,.11);if(r2(et,Q))continue;const wt=et+169.65,ft=Q-18.1;if(Math.abs(F*wt-K*ft)<.59+.06&&Math.abs(K*wt+F*ft)<.42+.06)continue;const ot=Y0.smoothstep(Math.hypot(et+169,Q-20),1.6,3.4);A0(u,et,0,Q,ht,nt,vt,Mt*(.36+.64*ot),J)}}for(const L of Ni.trees.slice(1)){const[F,K]=L.point;T(F,0,K,F,L.trunk+.54,K,.065,.04),q(F,L.trunk+L.crownHeight/2,K,L.crown/2,960,1,d,.076),E.push({x:F,z:K,r:.15})}for(const L of ms.cypresses)B0(L.at[0],L.at[1],L.height);for(const L of ta.planters){const F=L.id===ms.lamp.bed?t0(!0):void 0,K=(L.o[0]+L.o[1])/2;_0(...st(Qe,L.s[0],K),...st(Qe,L.s[1],K),L.planting.height,.34);for(let Z=L.s[0]+.2;Z<L.s[1];Z+=.37){const[H,et]=st(Qe,Z,K),Q=L.id==="elena-south-east-bed-mouth"&&Z<1.8,J=I(Ct,1.14,1.38);q(H,Q?J-.075:J,et,Q?.159:.245,126,0,d,.068,{col:()=>new I0(.85,.15,.025),frac:.12,sc:g,size:.044})}F==null||F()}{const L=s0(23302358),F=s0(23302367),K=new rn(2,2,2,32,10,4).toNonIndexed(),Z=K.getAttribute("position");for(let Rt=0;Rt<Z.count;Rt++){const Dt=Z.getX(Rt),Yt=Z.getY(Rt),Wt=Z.getZ(Rt),Jt=1-Y0.smoothstep(Dt,-1,-.72),n0=Y0.smoothstep(Yt,.38,1),e0=3.51+1.64*Dt+Jt*.07*Wt*Wt-.035*(1-Jt)*n0,f0=.097+(1.28-.94*Jt+.042*Math.cos(6*e0+Wt)+.026*Math.sin(15*e0)-.042*Wt*Wt-.097)*(.5+.5*Yt),w0=Y0.smoothstep(f0,.16,.39),x0=.012*Math.sin(11*e0+5*Yt),C0=-1.125+.072*Wt+w0*(.041-.014*n0+x0+Wt*(.047-.021*n0-.021*Jt)),[$0,oe]=st(Qe,e0,C0);Z.setXYZ(Rt,$0,f0,oe)}K.computeVertexNormals(),v.push(K);const H=new Mn,et=new tt,Q=new tt;for(let Rt=0;Rt<Z.count;Rt+=3){H.setFromAttributeAndIndices(Z,Rt,Rt+1,Rt+2),H.getNormal(et);const Dt=et.x*Qe.cx+et.z*Qe.cz,Yt=Math.max(Dt,Math.abs(et.x*Qe.ax+et.z*Qe.az),et.y,0),Wt=Math.floor(H.getArea()*Yt*2130*Math.sqrt(G)+L());for(let Jt=0;Jt<Wt;Jt++){Q.lerpVectors(H.a,H.b,L()).lerp(H.c,1-Math.sqrt(L()));const[,n0]=k0(Qe,Q.x,Q.z),e0=Math.min(I(L,.052,.085),.87*(n0+1.222),.87*(Q.y-.153));if(e0<.036)continue;const i0=U0(L,L()<.24?2:0).multiplyScalar(I(L,.86,1.53)+.32*Q.y);if(A0(l,Q.x,Q.y,Q.z,I(L,.34,2.57),L()*6.28,L()*6.28,e0,i0),Q.y>1.13&&Dt>.2&&F()<.012)for(let f0=0;f0<4;f0++)A0(g,Q.x,Q.y,Q.z,F()*6,f0*2.4,F()*6,.036,new I0(.87,.081,.018))}}const J=s0(23302196),ht=ms.lamp,nt=f.geo.getAttribute("position");for(const[Rt,Dt,Yt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Wt=0;Wt<46;Wt++){const[Jt,n0]=st(Qe,Rt+I(J,-.036,.036),Dt+I(J,-.018,.018)),e0=I(J,.54,1.18)*Yt;Ta.set(-I(J,.16,1.08),2.4*Wt,I(J,-.3,.3),"YXZ"),Vs.compose(w1.set(Jt,.104,n0),Ga.setFromEuler(Ta),$s.setScalar(e0));let i0=!0;for(let f0=0;f0<nt.count;f0++){Q.fromBufferAttribute(nt,f0).applyMatrix4(Vs);const[w0,x0]=k0(Qe,Q.x,Q.z),C0=.094*e0*Math.abs(nt.getY(f0));if(x0-C0<-1.239||x0+C0>-.856||Math.hypot(w0-ht.s,x0-ht.o)<.096+C0||Q.y-C0<.168&&(w0-C0<.982||x0-C0<-1.218||x0+C0>-1.032)){i0=!1;break}}i0&&f.add(Vs,U0(J,2).multiplyScalar(I(J,.71,1.85)))}const vt=s0(2265067);for(let Rt=0;Rt<24;Rt++){const[Dt,Yt]=st(Qe,1.143+I(vt,-.012,.012),-1.541+I(vt,-.012,.012)),Wt=I(vt,.19,1.03);A0(f,Dt,-.001,Yt,-Wt,.55+I(vt,-.23,.305),I(vt,-.09,.09),I(vt,.073,.114)+.033*Wt,U0(vt,2).multiplyScalar(I(vt,.82,1.68)))}const Mt=(Rt,Dt,Yt)=>{const[Wt,Jt]=st(Qe,Rt,Dt);return new tt(Wt,Yt,Jt)},wt=s0(22872330),ft=new tt,ot=(Rt,Dt,Yt,Wt)=>T(Rt.x,Rt.y,Rt.z,Dt.x,Dt.y,Dt.z,Yt,Wt),gt=[1.848,-1.073,1.288];let It=Mt(1.88,-1.146,.096);for(const[Rt,Dt,Yt,Wt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...gt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Jt=Mt(Rt,Dt,Yt);ot(It,Jt,.015,.011),It=Jt;for(let n0=0;n0<4;n0++){const e0=Rt-Wt*(1-.45*n0),i0=n0===0?-.963:I(wt,-1.09,-.976),f0=Mt(e0,i0,Yt+I(wt,-.075,.156));ot(Jt,f0,.007,.003);for(let w0=0;w0<Math.round(48*G);w0++)ft.lerpVectors(Jt,f0,wt()),A0(d,ft.x,ft.y,ft.z,wt()*3,2.4*w0,wt()*6,I(wt,.038,.081),U0(wt).multiplyScalar(I(wt,.92,1.64)));if(n0===0&&(Yt<.4||Yt>1.2))for(let w0=0;w0<9;w0++)ft.lerpVectors(Jt,f0,I(wt,.7,1)),A0(g,ft.x,ft.y,ft.z,2.4*w0,wt()*6,wt()*6,I(wt,.023,.043),new I0(.92,I(wt,.035,.14),.012))}}const St=s0(22872358),ut=(Rt,Dt,Yt,Wt=1)=>{const Jt=new tt,n0=new tt,e0=new tt,i0=new tt,f0=new tt,w0=new Ve;let x0=St()*Math.PI;for(const[C0,$0,oe]of Dt){const J0=Mt(C0,$0,oe);ot(Rt,J0,Yt,.76*Yt),Yt*=.76,Jt.subVectors(J0,Rt).normalize();const te=.011/(G*Rt.distanceTo(J0));for(let se=te*St();se<1;se+=te*I(St,.49,1.69)){ft.lerpVectors(Rt,J0,se),x0+=I(St,.88,2.18),n0.set(0,1,0),Math.abs(Jt.y)>.93&&n0.set(1,0,0),n0.cross(Jt).normalize().applyAxisAngle(Jt,x0);const ie=Wt*I(St,.039,.067)*(.83+Math.min(.25,55*Yt));for(const we of[-1,1]){e0.copy(n0).multiplyScalar(we).applyAxisAngle(Jt,I(St,-.35,.35)),e0.addScaledVector(Jt,I(St,.16,.85)),e0.y+=I(St,-.24,.42),e0.normalize(),i0.crossVectors(e0,Jt).normalize().applyAxisAngle(e0,I(St,-.89,.89)),w0.makeBasis(i0,e0,f0.crossVectors(i0,e0)),w0.scale(f0.setScalar(ie*I(St,.72,1.07))).setPosition(ft);const so=U0(St,St()<.3?2:0).multiplyScalar(I(St,.79,1.53));d.add(w0,so)}}Rt=J0}return Rt},At=ut(Mt(...gt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),qt=ut(At,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Ot=ut(At,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ut(qt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ut(qt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Et=ut(Mt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Lt=ut(Et,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ut(Et,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ut(Et,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ut(Lt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ut(Lt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ut(Lt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ut(Ot,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ut(Ot,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of jr){const[F,K,Z,H]=L;for(let et=0;et<3800*G;et++){const Q=r(),J=r(),ht=gt=>(1-J)*(F[gt]+(K[gt]-F[gt])*Q)+J*(H[gt]+(Z[gt]-H[gt])*Q),nt=ht(0),vt=ht(1),Mt=I(r,-.38,.38),wt=r()*6.28,ft=I(r,.035,.076),ot=U0(r,2);Math.hypot(nt+154.68,vt-61.42)<.445||A0(u,nt,.098,vt,Mt,wt,0,ft,ot)}}{const L=s0(23422539);for(let F=0;F<3;F++){const K=F*2.4;for(let Z=0;Z<5;Z++){const H=K+I(L,-.35,.39),et=.094+.016*Z+I(L,-.007,.007),Q=new Yo(1,0);Q.scale(I(L,.013,.027),I(L,.007,.014),I(L,.021,.043)),Q.rotateY(H+I(L,-.82,.82)),Q.translate(c0+et*Math.sin(H),.095,Zt+et*Math.cos(H)),b.push(Q)}}for(let F=0;F<37;F++){const K=L()*Math.PI*2,Z=I(L,.137,.257),H=c0+Z*Math.sin(K),et=Zt+Z*Math.cos(K),Q=L()<.39,J=Math.floor(I(L,3,8));for(let ht=0;ht<J;ht++){const nt=Q?new I0(.29,.19,.058):U0(L,2),vt=I(L,.022,.047);Ta.set(I(L,.43,1.26),K+ht*2.4,I(L,-.21,.21),"YXZ"),w1.set(H+I(L,-.009,.009),.097,et+I(L,-.009,.009)),$s.set(vt*I(L,1.55,2.65),vt,vt),u.add(Vs.compose(w1,Ga.setFromEuler(Ta),$s),nt.multiplyScalar(I(L,.61,1.32)))}}}for(const L of[-1,1]){const[F,K]=st(Ce,-1.55,L*1.34);for(let et=0;et<24;et++)A0(p,F,le+.08,K,-I(Ct,.14,.83),et*2.4,0,I(Ct,.65,1.42),U0(Ct,0));const[Z,H]=st(Ce,Vo-1.65,L*.83);m.obox(Z,H,1,0,.013,.013,2.82,3.46),q(Z,2.78,H,.36,325,1,d,.075);for(let et=0;et<6;et++){const Q=et*2.39;for(let J=0;J<11;J++)A0(d,Z+Math.cos(Q)*.22,2.73-J*.05,H+Math.sin(Q)*.22,2.1,Q+J,0,.135,U0(Ct,0))}}V0(-122.57,81.95,7.1),m0(-138.07,82.45,4.3,2.2,!0),m0(-142.07,86.45,5.7,3.4,!1),m0(-139.07,98.45,5.5,2.6,!1);for(const[L,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])G0(L,F,2.6);_0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const F=L/32,K=-138.39+F*3.68,Z=90.36+F*8.22;q(K,I(Ct,1.27,1.48),Z,I(Ct,.21,.32),90,1,d,.085,{col:()=>new I0(.71,.024,.04),frac:.085,sc:g,size:.057})}_0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)q(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,d,.08,{col:()=>new I0(.71,.024,.04),frac:.09,sc:g,size:.055});const ve=t0();_0(-135.95,83.3,-125,82.1,1.15,.65),_0(-124.9,82.1,-118.3,83.5,1.14,.69),ve(),_0(-118.2,86.22,-117.1,93.57,1.04,.85);const go=t0();_0(-118.6,94.7,-127.7,100.67,.87,.62,.74),go();for(const[L,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])G0(L,F,2.38);const We=t0();m0(-112.4,84.9,5.7,3.3,!1),V0(-111.8,89.3,8.7),B0(-115.2,86.8,5.4),We();const ye=s0(23612202);for(const L of[-1,1]){const F=(Q,J,ht)=>{const[nt,vt]=st(M0,ro.a0+Q,L*J);return[nt,j0+ht,vt]},K=F(.58,1.18,0),Z=F(.26,1.09,1.19),H=F(.205,.99,2.28);T(...K,...Z,.031,.019),T(...Z,...H,.019,.013);const et=L>0?6:3;for(let Q=0;Q<et;Q++){const J=.24+.77*Q/(et-1),ht=L>0&&(Q===2||Q===4||Q===5),nt=F(.095,J+.08,2.47+ye()*.055),vt=F(-.21,J,ht?2.74+ye()*.26:2.45+ye()*.12);T(...H,...nt,.01,.007),T(...nt,...vt,.007,.004);const Mt=F(-.25,J-.08,vt[1]-j0-.16);T(...vt,...Mt,.004,.002);for(const[wt,ft]of[[nt,vt],[vt,Mt]])for(let ot=0;ot<29*G;ot++){const gt=ye(),It=wt[0]+gt*(ft[0]-wt[0]),St=wt[1]+gt*(ft[1]-wt[1]),ut=wt[2]+gt*(ft[2]-wt[2]);A0(d,It,St,ut,ye()*3,ot*2.4,ye()*6,I(ye,.064,.125),U0(ye,1).multiplyScalar(I(ye,.78,1.68))),ht&&ot%4===0&&A0(x,It,St,ut,ye()*6,ye()*6,ye()*6,.078,Ro(ye))}}}const je=s0(2361),wo=(L,F,K=.065)=>{const[Z,H]=st(M0,ro.a1-K,L);return[Z,j0+F,H]},fo=wo(-.74,.65),fn=wo(-.49,1.06);T(...wo(-1.09,0,.2),...fo,.026,.018),T(...fo,...fn,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=wo(L*.78-.13,I(je,1.43,1.89)),K=wo(L,I(je,1.94,2.24),.1);T(...fn,...F,.008,.005),T(...F,...K,.005,.002);for(let Z=0;Z<42*G;Z++){const H=je(),et=F[0]+H*(K[0]-F[0]),Q=F[1]+H*(K[1]-F[1]),J=F[2]+H*(K[2]-F[2]);A0(d,et,Q,J,je()*3,Z*2.4,je()*6,I(je,.055,.098),U0(je,1))}}const nn=(L,F,K,Z,H,et,Q)=>{const J=F<0||L<0,ht=J?.138:.385,nt=s0(Q),vt=new Yo(1,3),Mt=vt.getAttribute("position"),wt=It=>Math.sign(It)*Math.pow(Math.abs(It),J?.47:.86),ft=ht+H*.42;for(let It=0;It<Mt.count;It++){const St=Mt.getX(It),ut=Mt.getY(It),At=Mt.getZ(It),qt=Math.sin(8*St+4*ut+12*At+Q),Ot=F+Z*wt(At),[Et,Lt]=st(kt,-L+K*wt(St)+.0101*Ot,Ot);Mt.setXYZ(It,Et,ft+H*wt(ut)*(.58+.045*qt),Lt)}vt.computeVertexNormals(),v.push(vt);const ot=new tt,gt=new tt;for(let It=0;It<et*G;It++){const St=3*Math.floor(nt()*Mt.count/3);if(ot.fromBufferAttribute(Mt,St).lerp(gt.fromBufferAttribute(Mt,St+1),nt()),ot.lerp(gt.fromBufferAttribute(Mt,St+2),1-Math.sqrt(nt())),ot.y<(J?.198:ht+.004))continue;const ut=Y0.smoothstep(ot.y,ft,ht+H),At=U0(nt,1).multiplyScalar(I(nt,.65,1.28)+.46*ut);J||At.multiplyScalar(.68),At.r*=1.18+.3*ut,A0(l,ot.x,ot.y,ot.z,I(nt,.25,1.82),It*2.4,nt()*6.28,I(nt,.036,J?.063:.074),At)}};nn(1.128,-1.347,.162,.382,.235,2950,28001),nn(1.38,-1.128,.205,.161,.224,1820,28002),nn(1.17,1.27,.16,.22,.13,400,29671),nn(1.46,1.55,.21,.18,.16,460,29672),nn(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[F,K,Z,H]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())nn(-1.15,F,Z,K,H,610,21970+L);const Cn=s0(2197),Gs=s0(2799),aa=[],Ts=(L,F,K)=>{const[Z,H]=st(kt,L+.0101*F,F);return new tt(Z,K,H)},j1=(L,F,K)=>{T(L.x,L.y,L.z,F.x,F.y,F.z,K?.005:.009,.002,K?y:aa);const Z=new tt,H=Math.round((K?16:24)*G);for(let et=0;et<H;et++){Z.lerpVectors(L,F,.09+.91*(et+1)/H);const Q=K?I(Gs,.22,1.44):I(Gs,1.32,2.68),J=K?I(Gs,.031,.068):I(Gs,.075,.148),ht=U0(Gs,1).multiplyScalar(I(Gs,.54,1.26));K?ht.multiply(new I0(1.74,1.11,1.44)):ht.multiply(new I0(1.48,1.23,1.06)),A0(K?l:d,Z.x,Z.y,Z.z,Q,2.4*et,Gs()*6.28,J,ht)}};for(let L=0;L<28;L++){const F=-1.53+L*.112,K=Ts(1.15,F,.115),Z=Ts(I(Cn,1.1,1.19),F,I(Cn,.19,.28));T(K.x,K.y,K.z,Z.x,Z.y,Z.z,.014,.009);for(let H=0;H<6;H++){const et=Ts(I(Cn,1.01,1.3),F+I(Cn,-.096,.096),I(Cn,.34,.43)+.027*Math.cos(L*.45));j1(Z,et,!0)}}const ra=L=>zt(L.map(([F,K,Z,H])=>{const et=Ts(F,K,Z),[Q,J]=k0(M0,et.x,et.z);return[Q,J,Z,H]}),aa),lh=[ra([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),ra([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];ra([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),ra([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),ra([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),ra([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ba=s0(21972799);for(const[L,F]of lh.entries()){const K=L===0?11:31;for(let Z=0;Z<K;Z++){const H=F.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*Z/(K-1)),[et,Q]=k0(kt,H.x,H.z),J=Ts(I(Cn,1.38,1.66),Q+I(Cn,-.13,.13),H.y+I(Cn,-.33,.26));j1(H,J,!1);const ht=H.clone().lerp(J,.64);j1(ht,Ts(et-.0101*Q-.12,Q+I(Cn,-.16,.16),J.y+.14),!1);const nt=2+Math.floor(4*Ba());for(let vt=0;vt<nt;vt++){const Mt=H.clone().lerp(J,I(Ba,.22,.98)),wt=Ts(I(Ba,1.26,1.62),Q+I(Ba,-.12,.12),Mt.y+I(Ba,-.23,.09));j1(Mt,wt,!1)}}}{const L=mr.walls.find(ft=>ft.id===ms.sign.wall),[F,K]=L.points,Z=H0(F,[K[0]-F[0],K[1]-F[1]]),H=(ft,ot,gt)=>{const[It,St]=st(Z,ft,-L.thickness/2-gt);return new tt(It,ot,St)},et=s0(23422286),Q=s0(22862342),J=(ft,ot,gt,It,St)=>{T(ft.x,ft.y,ft.z,ot.x,ot.y,ot.z,gt,It);const ut=new tt;for(let At=0;At<Math.round(St*G);At++){ut.lerpVectors(ft,ot,et());const qt=U0(et,1).multiplyScalar(I(et,.85,1.72));A0(d,ut.x,ut.y,ut.z,I(et,.44,2.62),At*2.4,I(et,-.8,.8),I(et,.041,.083),qt)}},ht=H(1.76,.064,.29),nt=H(1.65,.52,.139),vt=H(1.71,.93,.115),Mt=H(1.44,1.34,.136);J(ht,nt,.026,.019,8),J(nt,vt,.019,.014,16),J(vt,Mt,.014,.009,25);const wt=[[Mt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Mt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[vt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[nt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ft,ot]of wt){let gt=ft;for(const[It,[St,ut]]of ot.entries()){const At=H(St,ut,I(et,.11,.195));J(gt,At,.009-.0014*It,.006-.001*It,It===0?19:10);const qt=H(St+.04,ut+I(et,-.07,.054),I(et,.2,.26));J(At,qt,.003,.001,12);const Ot=ut>1?5:3;for(let Et=0;Et<Ot;Et++){const Lt=gt.clone().lerp(At,(Et+.5)/Ot),[Rt]=k0(Z,Lt.x,Lt.z),Dt=H(Rt+I(Q,-.035,.075),Math.min(1.51,Lt.y+I(Q,-.108,.072)),I(Q,.206,.312));J(Lt,Dt,.003,.001,29)}gt=At}}for(let ft=0;ft<52;ft++){const ot=H(I(et,1.42,1.95),.07,I(et,.255,.36)),gt=H(I(et,1.16,2.17),I(et,.24,.56),I(et,.15,.56));J(ot,gt,.007,.002,23)}}{const L=s0(228719),F=s0(228759),K=new Yo(1,2),Z=K.getAttribute("position"),H=ft=>Math.sign(ft)*Math.pow(Math.abs(ft),.65);for(let ft=0;ft<Z.count;ft++){const ot=H(Z.getX(ft)),gt=H(Z.getY(ft)),It=H(Z.getZ(ft)),[St,ut]=st(O,-1.014+.29*ot,-.952+.052*It),At=.348-.045*ot+.014*Math.sin(7*ot+3*It);Z.setXYZ(ft,St,.052+(.5+.5*gt)*(At-.052),ut)}K.computeVertexNormals(),v.push(K);for(const[ft,ot]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let gt=0;gt<9;gt++){const[It,St]=st(O,ft+I(L,-.021,.021),I(L,-.974,-.935)),ut=gt%3-1,[At,qt]=st(O,ft+I(L,-.038,.043),-.948+ut*.047+I(L,-.013,.013)),Ot=ot+I(L,-.032,.023)-.022*Math.abs(ut);T(It,0,St,At,Ot,qt,.003,.001);for(let Et=0;Et<3;Et++)A0(d,At,Ot,qt,I(L,.46,1.37),gt*1.84+Et*2.14,I(L,-.49,.49),I(L,.029,.048),U0(L,2))}const et=new Mn,Q=new tt,J=new tt,ht=new tt,nt=new tt,vt=new tt,Mt=new Ve,wt=s0(228764);for(let ft=0;ft<Z.count;ft+=3){et.setFromAttributeAndIndices(Z,ft,ft+1,ft+2).getNormal(J);const ot=-J.x*O.cx-J.z*O.cz,gt=J.x*O.ax+J.z*O.az,It=Math.max(.09,ot,-gt,.87*J.y),St=Math.floor(5400*Math.sqrt(G)*et.getArea()*It+F());for(let ut=0;ut<St;ut++){Q.lerpVectors(et.a,et.b,F()).lerp(et.c,1-Math.sqrt(F()));const At=Q.y<.177;if(At&&(Q.y<.074||ot<.15))continue;const qt=At?wt:F;ht.set(0,1,0),Math.abs(J.y)>.95&&ht.set(1,0,0),ht.cross(J).normalize().applyAxisAngle(J,qt()*6.28).addScaledVector(J,I(qt,.29,.96)).normalize(),nt.crossVectors(ht,J).normalize().applyAxisAngle(ht,I(qt,-.64,.64)),Mt.makeBasis(nt,ht,vt.crossVectors(nt,ht));const[Ot,Et]=k0(O,Q.x,Q.z),Lt=Math.min(I(qt,.037,.059),.88*(Ot+1.356),.88*(-.818-Et)),Rt=U0(qt,2).multiplyScalar(I(qt,.65,1.31)+.48*Y0.smoothstep(Q.y,.21,.39));Rt.r*=1.23,Rt.b*=.63,d.add(Mt.scale(vt.setScalar(Lt)).setPosition(Q),Rt)}}}{const L=s0(23582367),F=s0(21962245),K=(ot,gt,It)=>{const[St,ut]=st(O,ot,gt);return new tt(St,It,ut)},Z=ot=>{zt(ot.map(([ut,At,qt,Ot])=>{const[Et,Lt]=k0(M0,...st(O,ut,At));return[Et,Lt,qt,Ot]}),aa);const[gt,It,St]=ot[ot.length-1];return K(gt,It,St)},H=(ot,gt,It,St)=>T(ot.x,ot.y,ot.z,gt.x,gt.y,gt.z,It,St,aa);Z([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const et=Z([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Q=Z([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),J=Z([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),ht=[[et,-.862,.51,2.72],[et,-.96,.73,2.98],[et,-1.18,.64,3.18],[et,-1.29,.91,2.92],[et,-1.33,.37,3.14],[J,-1.13,1.09,3.22],[J,-1.39,.82,3.435],[J,-1.63,.51,3.43],[J,-1.71,1.1,3.16],[J,-1.89,.81,3.448],[Q,-1.66,.56,2.81],[Q,-1.93,.42,3.15],[Q,-2.18,.59,3.01],[Q,-2.12,.88,3.31],[Q,-2.02,1.09,2.94],[Q,-1.99,.56,2.76],[et,-1.21,.65,2.635],[J,-1.66,.69,3.2],[Q,-1.99,.59,3.3]],nt=new tt;for(const[ot,gt,It,St]of ht){const ut=K(gt,It,St);H(ot,ut,I(L,.009,.015),.006);for(let At=0;At<12;At++){const qt=At*2.4+I(L,-.44,.44),Ot=I(L,.072,.213),Et=ot.clone().lerp(ut,I(L,.26,.98)),Lt=St+I(L,-.12,.186),Rt=Math.max(Math.min(Lt,Et.y)<2.98?.444:.22,It+Ot*Math.cos(qt)),Dt=K(gt+Ot*Math.sin(qt),Rt,Lt);H(Et,Dt,.004,.002);const Yt=Y0.smoothstep(Lt,2.68,3.49),Wt=Math.round(42*G);for(let Jt=0;Jt<Wt;Jt++){const n0=Math.sqrt((Jt+F())/Wt);nt.lerpVectors(Et,Dt,n0);const e0=Yt*n0,i0=U0(F,F()<.39+.61*e0?2:1).multiplyScalar(I(F,.73,1.48)+e0*1.17);i0.r*=1.05+.51*e0,A0(d,nt.x,nt.y,nt.z,I(F,.38,2.65)-.29*e0,qt+2.4*Jt,F()*6.28,I(F,.05,.091),i0)}}}const vt=K(-1.64,.36,3.124),Mt=K(-1.48,-.05,3.018),wt=K(-1.454,-.247,2.862);H(J,vt,.014,.011),H(vt,Mt,.011,.009),H(Mt,wt,.009,.008);const ft=s0(21962248);for(const[ot,gt,It,St]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ut=K(ot,gt,It);H(wt,ut,.007,.004);for(let At=0;At<7;At++){const qt=2.4*At,Ot=wt.clone().lerp(ut,I(ft,.31,.98)),Et=K(ot+St*Math.cos(qt),gt+.038*Math.sin(qt),It+I(ft,-.107,.073));H(Ot,Et,.003,.0015);const Lt=Math.round(34*G);for(let Rt=0;Rt<Lt;Rt++){nt.lerpVectors(Ot,Et,Math.sqrt((Rt+ft())/Lt));const Dt=U0(ft,ft()<.39?2:1).multiplyScalar(I(ft,.73,1.48));A0(d,nt.x,nt.y,nt.z,I(ft,.87,2.73),qt+Rt*2.4,ft()*6.28,I(ft,.043,.079),Dt)}}}}{const L=s0(21962287),F=s0(22872197),K=(wt,ft,ot)=>{const[gt,It]=st(O,wt,-ot);return new tt(gt,ft,It)},Z=(wt,ft,ot,gt)=>T(wt.x,wt.y,wt.z,ft.x,ft.y,ft.z,ot,gt),H=K(1.13,.31,.34),et=K(1.19,1.39,.27),Q=K(1.04,1.67,.236),J=K(.82,2.08,.268);Z(H,et,.032,.022),Z(et,Q,.022,.016),Z(Q,J,.016,.011);const ht=[[J,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[J,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Q,[[.81,1.92],[.69,1.86],[.65,1.61]]],[et,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[J,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[J,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Q,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[wt,ft]of ht){let ot=wt;for(const[gt,[It,St]]of ft.entries()){const ut=K(It,St,I(L,.295,.359));Z(ot,ut,.011-.0015*gt,.009-.0014*gt);const At=St>2.3?10:4;for(let qt=0;qt<At;qt++){const Ot=ot.clone().lerp(ut,(qt+.5)/At),Et=K(It+I(L,-.018,.098),St+I(L,Math.abs(It)<.46?-.01:-.075,.132),I(L,.326,.459));Z(Ot,Et,.004,.0018);const Lt=new tt;for(let Dt=0;Dt<Math.round(9*G);Dt++)Lt.lerpVectors(Ot,Et,F()),A0(d,Lt.x,Lt.y,Lt.z,I(F,.42,2.41),Dt*2.4,F()*6.28,I(F,.048,.103),U0(F,1));if(qt%4===0)continue;const Rt=Ro(F);for(let Dt=0;Dt<Math.round(13*G);Dt++)Lt.lerpVectors(Ot,Et,I(F,.42,1)),A0(x,Lt.x,Lt.y,Lt.z,F()*6,F()*6,F()*6,I(F,.027,.059),Rt.clone().multiplyScalar(I(F,.65,1.34)))}ot=ut}}const nt=s0(228741),vt=s0(219641),Mt=[[J,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[J,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Q,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Q,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[J,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[J,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[J,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[wt,ft]of Mt){let ot=wt;for(const[gt,It]of ft){const St=K(gt,It,I(nt,.355,.452));Z(ot,St,ot===wt?.016:.01,.007);for(let ut=0;ut<8;ut++){const At=ot.clone().lerp(St,(ut+.5)/8),[qt]=k0(O,At.x,At.z),Ot=I(nt,-.132,.205),Et=K(qt+I(nt,-.094,.094),Math.max(Math.abs(qt)<.6?2.56:0,At.y+Ot),I(nt,.367,.592));Z(At,Et,.004,.0015);const Lt=new tt;for(let Rt=0;Rt<Math.round(24*G);Rt++)Lt.lerpVectors(At,Et,vt()),A0(d,Lt.x,Lt.y,Lt.z,I(vt,.32,2.7),Rt*2.4,vt()*6,I(vt,.046,.091),U0(vt).multiplyScalar(I(vt,.86,1.72)));if(nt()<.17)for(let Rt=0;Rt<6;Rt++)Lt.lerpVectors(At,Et,I(vt,.7,1)),A0(x,Lt.x,Lt.y,Lt.z,vt()*6,vt()*6,vt()*6,I(vt,.026,.051),Ro(vt))}ot=St}}}{const L=s0(22872196),F=new Yo(1,7),K=F.getAttribute("position"),Z=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.58);for(let ot=0;ot<K.count;ot++){const gt=K.getX(ot),It=K.getY(ot),St=K.getZ(ot),ut=.014*Math.sin(13*gt+9*St+8*It),At=Z(It),qt=.068*Math.sin(5*gt+1.7*St)+.044*Math.cos(8*St-3*gt),Ot=.86+.545*At+(.5+.5*At)*qt,Et=Y0.smoothstep(At,-.96,-.08),Lt=Y0.smoothstep(Ot,.427,.62),Rt=Lt*Y0.smoothstep(gt,-.14,.75),Dt=1.145+.125*Et+Z(gt)*(.47+.111*Et+ut-.055*At*At)+Rt*(.269-.062*At+.026*Math.cos(8*St+4*It)),Yt=-.56-.04*Et+Z(St)*(.291+.024*Et+ut-.052*At*At)-Lt*(.042+.029*Math.max(0,-St))-.026*Rt,[Wt,Jt]=st(O,Dt,Yt);K.setXYZ(ot,Wt,Ot,Jt)}F.computeVertexNormals(),v.push(F);const H=new tt,et=new tt,Q=ot=>{const gt=3*Math.floor(ot()*K.count/3);H.fromBufferAttribute(K,gt).lerp(et.fromBufferAttribute(K,gt+1),ot()),H.lerp(et.fromBufferAttribute(K,gt+2),1-Math.sqrt(ot()))};for(let ot=0;ot<Math.round(4900*G);ot++){if(Q(L),H.y<.522)continue;const gt=Y0.smoothstep(H.y,.34,1.4),It=U0(L,2).multiplyScalar(I(L,.75,1.46)+gt*.69);A0(d,H.x,H.y,H.z,I(L,.12,2.36),ot*2.4,L()*6.28,I(L,.052,.082),It)}const J=s0(22872143);for(let ot=0;ot<38;ot++){const gt=.783+.835*(ot+J())/38,It=.303*Y0.smoothstep(gt,1.4,1.61),[St,ut]=st(O,gt,I(J,-.909,-.849)),[At,qt]=st(O,gt+It+I(J,-.07,.117),I(J,-.995,-.944)),Ot=I(J,.524,.736),Et=.471;T(St,.349,ut,St,Et,ut,.006,.004),T(St,Et,ut,At,Ot,qt,.004,.002);for(let Lt=0;Lt<Math.round(37*G);Lt++){const Rt=J(),Dt=U0(J,J()<.44?2:0).multiplyScalar(I(J,.82,1.51));A0(l,St+Rt*(At-St),Et+Rt*(Ot-Et),ut+Rt*(qt-ut),I(J,.31,2.24),Lt*2.4,J()*6,Math.min(.82*(Et+Rt*(Ot-Et)-.425),I(J,.043,.079)),Dt)}}const ht=s0(25402196),nt=s0(21962286);for(let ot=0;ot<340;ot++){Q(nt);const[gt,It]=k0(O,H.x,H.z);if(H.y<.76||gt>.89||It>-.51)continue;const[St,ut]=st(O,Math.max(.592,gt-I(nt,.08,.175)),It-.066),At=H.y+I(nt,-.018,.131);T(H.x,H.y,H.z,St,At,ut,.005,.002);for(let qt=0;qt<Math.round(15*G);qt++){const Ot=nt();A0(l,H.x+(St-H.x)*Ot,H.y+(At-H.y)*Ot,H.z+(ut-H.z)*Ot,I(nt,.27,2.1),qt*2.4,nt()*6,I(nt,.045,.073),U0(nt,2))}if(ot%2)for(let qt=0;qt<5;qt++)A0(l,St,At,ut,nt()*6,qt*2.4,nt()*6,I(nt,.023,.045),U0(ht,2))}const vt=s0(21962327);for(let ot=0;ot<192;ot++){Q(vt);const[gt,It]=k0(O,H.x,H.z);if(H.y<.55||It>-.77&&H.y<1.25)continue;const[St,ut]=st(O,gt+I(vt,-.024,.024),Math.max(-1.023,It-(It<-.77?.044:.016))),At=H.y+I(vt,.012,.061);T(H.x,H.y,H.z,St,At,ut,.004,.002);const qt=3+Math.floor(vt()*4),Ot=It<-.83&&gt>.89&&At>.77&&At<1.24&&(gt>1.58||ot%2===0),Et=Math.abs(gt-.85)<.035&&At>1.3&&At<1.4&&It>-.86&&It<-.68||Math.abs(gt-1.71)<.08&&At>1.37&&It>-.8&&It<-.71;for(let Lt=0;Lt<qt;Lt++){const Rt=I(vt,.68,1.25),Dt=Ot?new I0(.49*Rt,.63*Rt,.99*Rt):U0(ht,2).multiplyScalar(Rt);Et&&Dt.setRGB(.42*Rt,.56*Rt,.95*Rt),A0(Ot?g:l,St,At,ut,I(vt,.15,2.45),Lt*2.4+ot,vt()*6.28,I(vt,.021,.044),Dt)}}const Mt=s0(22872146),wt=new $h,ft=new Mn;wt.direction.set(O.cx,0,O.cz);for(const[ot,gt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[It,St]=st(O,ot+I(Mt,-.036,.051),-1.12);wt.origin.set(It,gt-.052,St);let ut=1/0;for(let Et=0;Et<K.count;Et+=3)ft.setFromAttributeAndIndices(K,Et,Et+1,Et+2),wt.intersectTriangle(ft.a,ft.b,ft.c,!1,et)&&(ut=Math.min(ut,et.distanceTo(wt.origin)));if(!Number.isFinite(ut))continue;wt.at(ut,H);const[At,qt]=st(O,ot,I(Mt,-1.026,-1.011));T(H.x,H.y,H.z,At,gt,qt,.0038,.002);for(let Et=0;Et<8;Et++){const Lt=(Et+Mt())*.096,Rt=U0(Mt,2).multiplyScalar(I(Mt,.83,1.38));A0(l,H.x+Lt*(At-H.x),H.y+Lt*(gt-H.y),H.z+Lt*(qt-H.z),I(Mt,.33,2.18),Et*2.4,Mt()*6,I(Mt,.029,.046),Rt)}const Ot=4+Math.floor(4*Mt());for(let Et=0;Et<Ot;Et++){const Lt=2.4*Et,Rt=.025*Math.sqrt(Et/Ot),[Dt,Yt]=st(O,ot+Rt*Math.cos(Lt),-1.036),Wt=gt+Rt*Math.sin(Lt);T(At,gt,qt,Dt,Wt,Yt,.0016,.001);const Jt=I(Mt,.89,1.38);A0(g,Dt,Wt,Yt,I(Mt,.69,1.84),I(Mt,-.43,1.44),Lt,I(Mt,.016,.027),new I0(.46*Jt,.61*Jt,1.04*Jt))}}}{const L=O,F=s0(21962287),K=s0(2287591),Z=new Yo(1,4),H=Z.getAttribute("position"),et=gt=>Math.sign(gt)*Math.pow(Math.abs(gt),.66);for(let gt=0;gt<H.count;gt++){const It=H.getX(gt),St=H.getY(gt),ut=H.getZ(gt),At=.018*Math.sin(7*It+9*ut+5*St),qt=1-.24*Y0.smoothstep(St,-.36,.91),[Ot,Et]=st(L,-1-.035*St+et(It)*(.251+At)*qt,-.43+et(ut)*(.134+At)*qt);H.setXYZ(gt,Ot,.815+et(St)*(.462+At)-.044*It+.028*ut,Et)}Z.computeVertexNormals(),v.push(Z);const Q=Z.getAttribute("normal"),J=new tt,ht=new tt,nt=new tt,vt=new tt,Mt=new tt,wt=new tt,ft=new Ve,ot=new Mn;for(let gt=0;gt<H.count;gt+=3){ot.setFromAttributeAndIndices(H,gt,gt+1,gt+2),nt.fromBufferAttribute(Q,gt);const It=-nt.x*L.cx-nt.z*L.cz,St=.18+.82*Y0.smoothstep(It,-.45,.68),ut=Math.floor(ot.getArea()*St*2950*Math.sqrt(G)+F());for(let At=0;At<ut;At++){if(J.lerpVectors(ot.a,ot.b,F()).lerp(ot.c,1-Math.sqrt(F())),J.y<.458)continue;vt.set(0,1,0),Math.abs(nt.y)>.94&&vt.set(1,0,0),vt.cross(nt).normalize().applyAxisAngle(nt,F()*Math.PI);const qt=Y0.smoothstep(J.y+I(F,-.108,.108),.68,1.32),Ot=Y0.smoothstep(.55*nt.y+.36*It+I(K,-.42,.42),-.25,.93),Et=U0(F,2).multiplyScalar(I(F,.58,1.12)+.72*Ot+.19*qt);Et.r*=1.08+.34*Ot,Et.b*=.61,J.y>1.17&&F()<.1&&Et.setRGB(.37,.13,.036);for(const Lt of[-1,1]){Mt.copy(vt).multiplyScalar(Lt).applyAxisAngle(nt,I(K,-.51,.51)).addScaledVector(nt,I(F,.26,1.08)),Mt.y+=I(F,-.27,.31)+.54*qt,Mt.normalize(),wt.crossVectors(Mt,nt).normalize().applyAxisAngle(Mt,I(F,-.78,.78)),ft.makeBasis(wt,Mt,ht.crossVectors(wt,Mt));const Rt=I(F,.03,.051+.007*qt)*(.93+.18*Ot)*Y0.smoothstep(J.y,.39,.49);ft.scale(ht.set(Rt*I(K,.68,1.05),Rt,Rt)).setPosition(J),l.add(ft,Et.clone().multiplyScalar(I(F,.64,1.26)))}}}}_0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Bf)_0(...L.from,...L.to,L.height,L.depth);for(const{at:[L,F],radius:K,height:Z}of Of){const H=Math.max(2,Math.round((Z-K)/(K*.4)));for(let et=0;et<H;et++)q(L,K*.8+(Z-K*1.65)*et/(H-1),F,K*(.88+.12*Math.sin(Math.PI*(et+.6)/H)),230,0,d,.085);E.push({x:L,z:F,r:K*.8})}for(const L of Uf)L.pollard?m0(...L.at,L.height,L.crown,!0):L0(...L.at,L.height,L.crown,L.lean);const Wo=s0(2680);for(const L of ru){const F=new Ss(L.path.map(H=>new tt(...H)));for(let H=0;H<12;H++){const et=F.getPoint(H/12),Q=F.getPoint((H+1)/12);T(et.x,et.y,et.z,Q.x,Q.y,Q.z,.03-H*.0018,.0282-H*.0018)}const[K,Z]=L.out;for(let H=0;H<L.leaves*G;H++){const et=Math.pow(Wo(),.75),Q=F.getPoint(et),J=Wo()*Math.PI*2,ht=L.spread*Math.sqrt(Wo())*(.65+.35*Math.sin(et*23)),nt=Math.cos(J)*ht,vt=Wo()*Math.min(.42,L.spread*.7),Mt=Q.x-Z*nt+K*vt,wt=Q.y+Math.sin(J)*ht,ft=Q.z+K*nt+Z*vt;wt<.55||(Wo()<L.pink?A0(x,Mt,wt,ft,Wo()*6,Wo()*6,Wo()*6,I(Wo,.05,.08),Ro(Wo)):A0(d,Mt,wt,ft,Wo()*6,Wo()*6,Wo()*6,I(Wo,.1,.16),U0(Wo)))}}{const L=s0(220654),F=s0(220454),K=(J,ht,nt)=>(T(J.x,J.y,J.z,ht.x,ht.y,ht.z,nt,nt*.5),ht),Z=new tt,H=(J,ht,nt=!1,vt=1)=>{K(J,ht,.004);const Mt=F()*Math.PI*2,wt=Math.ceil(5*Math.sqrt(G));for(let ft=0;ft<wt;ft++){Z.lerpVectors(J,ht,(ft+.55)/wt);for(let ot=0;ot<3;ot++){const gt=U0(F,2).multiplyScalar(vt*I(F,.86,1.48));gt.r*=1.18,A0(d,Z.x,Z.y,Z.z,I(F,.51,1.83),Mt+2.094*ot+1.04*ft,I(F,-.54,.54),I(F,.075,.138),gt)}}if(nt){const ft=new I0(.85,.046,.068);for(let ot=0;ot<4;ot++)Z.lerpVectors(J,ht,1-.053*ot),A0(g,Z.x,Z.y,Z.z,I(F,.4,1.6),Mt+2.4*ot,.18,I(F,.023,.035),ft.clone().multiplyScalar(I(F,.81,1.25)))}},{inset:et,height:Q=.9}=Y1;for(const J of Y1.edges){const{len:ht,point:nt}=Gn[J],vt=ht-(J===2?.7:J===8?1.06:.18);for(let Mt=J===4?.7:.25;Mt<vt;Mt+=I(L,.12,.28)){const[wt,ft]=nt(Mt,et+I(L,-.16,.16)),ot=new tt(wt,io+Q-.17,ft),gt=J===6?ht-Mt:J===7?Mt:2,It=.27+.73*Y0.smoothstep(gt,.17,.98),St=(J===2&&Mt>.52?.26:.15)*L(),ut=K(ot,ot.clone().add(new tt(.03,(.16+St)*It,.01)),.009);for(let At=0;At<6;At++){const qt=At*2.4+Mt,Ot=At%2===0,Et=Ot?ot.clone().lerp(ut,.26+.1*At):ut,Lt=Et.clone().add(new tt(.13*Math.cos(qt),(I(L,.04,.19)+(Ot?.06:0))*It,.13*Math.sin(qt)));H(Et,Lt,!1,Ot?.66:.93)}}}for(const J of Ke.shrubs){if(J.kind!=="oleander")continue;const[ht,nt]=J.at,vt=J.scale,Mt=new tt(ht,io-.02,nt);for(let wt=0;wt<11;wt++){const ft=wt*2.4,ot=vt*I(L,.06,.36),gt=K(Mt,new tt(ht+ot*Math.cos(ft),io+vt*I(L,.89,1.33),nt+ot*Math.sin(ft)),.017);W(gt.x,gt.y,gt.z,.16*vt,1.15);for(let It=0;It<12;It++){const St=ft+It*2.4,ut=vt*I(L,.09,.27),At=gt.clone().add(new tt(ut*Math.cos(St),vt*I(L,.05,.3),ut*Math.sin(St)));H(gt,At,L()<.14)}}}for(const J of[2,4]){const{point:ht,len:nt}=Gn[J],vt=s0(220600+J),Mt=(wt,ft,ot)=>{const[gt,It]=ht(J===2?nt-wt:wt,et+ft);return new tt(gt,io+ot,It)};for(let wt=0;wt<15;wt++){const ft=wt*2.4,ot=.2+.046*wt,gt=K(Mt(.62,0,ot-.09),Mt(.5,.14*Math.sin(ft),ot+.052),.008);for(let It=0;It<6;It++){const St=ot+I(vt,.08,.23);H(gt,Mt(I(vt,.43,.55),I(vt,-.21,.21),St))}}}}{const L=s0(22060409),F=s0(22060410),K=(Dt,Yt,Wt,Jt)=>{const[n0,e0]=Gn[Dt].point(Yt,Wt);return new tt(n0,io+Jt,e0)},Z=(Dt,Yt,Wt)=>(T(Dt.x,Dt.y,Dt.z,Yt.x,Yt.y,Yt.z,Wt,Wt*.65),Yt),H=new I0(.75,.031,.038),et=new I0(.51,.57,.96),Q=(Dt,Yt,Wt,Jt,n0)=>{Z(Dt,Yt,.0045);const e0=Math.ceil(5*Math.sqrt(G)),i0=new tt,f0=U0(F,F()<.55?2:1).multiplyScalar(I(F,.79,1.46));f0.r*=1.31,f0.g*=.77;for(let w0=0;w0<e0;w0++){i0.lerpVectors(Dt,Yt,(w0+.7)/e0);for(const x0 of[-1,1])A0(l,i0.x,i0.y,i0.z,Jt+I(F,-.46,.46),Wt+x0*I(F,.31,1.22),I(F,-.55,.55),I(F,.068,.099),f0.clone().multiplyScalar(I(F,.83,1.32)));n0&&w0>=e0-3&&A0(g,i0.x,i0.y,i0.z,I(F,.64,1.66),Wt+I(F,-1.3,1.3),w0*1.4,I(F,.025,.046),n0)}};for(const[Dt,Yt,Wt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:Jt,dz:n0}=Gn[Dt],e0=Math.atan2(-n0,Jt),i0=K(Dt,Yt,.43,I(L,.27,.51)),f0=Z(i0,K(Dt,Yt,.075,I(L,.213,.285)),.011),w0=I(L,-.074,.074),x0=Z(f0,K(Dt,Yt+w0,-.104,.182),.008);for(const C0 of[-1,0,1]){const $0=Yt+w0+C0*I(L,.062,.126),oe=.06+Wt+(C0===0?0:I(L,.015,.074));Q(x0,K(Dt,$0,-.15,oe),e0+C0*.75,I(L,1.43,2.46)+(.075-Wt)*4)}}const J=Ke.shrubs.find(Dt=>Dt.id==="np-terrace-oleander-1"),[ht,nt]=J.at,vt=s0(22061125),Mt=new tt(ht,io-.02,nt);for(let Dt=0;Dt<11;Dt++){const Yt=Dt*2.4,Wt=I(vt,.1,.355),Jt=I(vt,1.31,1.87),n0=(w0,x0)=>new tt(ht+w0*Math.cos(Yt),io+x0,nt+w0*Math.sin(Yt)),e0=Z(Mt,n0(Wt*.45,.79),.023),i0=Z(e0,n0(Wt,Jt-.3),.015),f0=Z(i0,n0(Wt*.91,Jt),.009);for(let w0=0;w0<12;w0++){const x0=i0.clone().lerp(f0,w0/11),C0=Yt+w0*2.4,$0=I(vt,.1,.207),oe=x0.clone().add(new tt($0*Math.cos(C0),I(vt,.033,.208),$0*Math.sin(C0)));Q(x0,oe,Math.PI/2-C0,I(vt,.46,1.53),w0>5&&vt()<.26?H:void 0)}}const wt=Gn[16],ft=Math.atan2(wt.dz,-wt.dx),ot=(Dt,Yt,Wt=.32)=>K(16,wt.len+Dt,Wt,Yt);let gt=ot(.37,-.02);const It=s0(22060438);for(let Dt=1;Dt<=11;Dt++){const Yt=1.91*(Dt+I(It,-.23,.16))/11,Wt=gt;gt=Z(Wt,ot(.37+.063*Math.sin(Dt*1.6),Yt),.026-.0014*Dt);for(let Jt=0;Jt<5;Jt++){const n0=(Dt*5+Jt)*2.4,e0=I(It,.68,1),i0=Wt.clone().lerp(gt,I(It,.08,.97)),f0=.37+.215*e0*Math.cos(n0),w0=.39+.133*e0*Math.sin(n0),x0=Math.min(1.95,i0.y-io+I(It,.06,.26)),C0=ot(f0,x0,w0);Q(i0,C0,ft+n0,.81);for(const $0 of[-1,1]){const oe=ot(f0+$0*I(It,.036,.084),Math.min(2.04,x0+I(It,-.075,.174)),w0+I(It,-.035,.047));Q(C0,oe,ft+n0+$0*.83,I(It,.48,1.88),Dt>3&&It()<.44?et:void 0)}}}for(let Dt=1;Dt<=9;Dt++){const Yt=.37-.16*Dt;gt=Z(gt,ot(Yt,2.025+.024*Math.sin(Dt)),.011);for(let Wt=0;Wt<5;Wt++){const Jt=ot(Yt+I(L,-.11,.08),I(L,1.78,2.04),I(L,.285,.47));Q(gt,Jt,ft+I(L,-1.51,1.51),2.16,L()<.24?et:void 0)}}const St=s0(22060960),ut=s0(22060961),At=ot(.54,-.025,.59),qt=new I0(.93,.92,.92);for(const[Dt,Yt,Wt,Jt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const n0=Z(At,ot(Dt,Yt,Wt),.012+.018*Jt);W(n0.x,n0.y,n0.z,Jt*.72,1.23);const e0=I(St,-.087,.085);for(let i0=0;i0<17;i0++){const f0=i0*2.4+Yt*7,w0=I(St,-.6,1),x0=Jt*Math.sqrt(1-w0*w0)*I(St,1.04,1.38),C0=ot(Dt+x0*Math.cos(f0)+e0*w0,Yt+Jt*w0*1.38,Wt+x0*Math.sin(f0)),$0=Yt>.36&&St()<(Yt>1?.64:.29);if(Q(n0,C0,ft+f0,I(St,.48,1.54),$0?St()<.35?qt:et:void 0),$0&&w0>-.35){const oe=C0.clone().sub(n0).normalize(),J0=ut()<.42?4:2;for(let te=0;te<J0;te++){const se=f0+te*2.4,ie=C0.clone().addScaledVector(oe,I(ut,.024,.041));ie.x+=.021*Math.cos(se),ie.z+=.021*Math.sin(se),ie.y+=I(ut,-.012,.012),Z(C0,ie,.0018),A0(g,ie.x,ie.y,ie.z,I(ut,.62,1.63),se,I(ut,-.55,.55),I(ut,.028,.042),ut()<.49?qt:et)}}}}const Ot=s0(22040670);for(const{joint:Dt,side:Yt,node:Wt}of E0){const Jt=Dt.y>3.81,n0=Dt.y<2.87,e0=Yt<0?.024:-.114,i0=Z(Dt,Wt(e0,Dt.y+.063,.28),.013);if(Jt||n0){const f0=Z(i0,Wt(.16,Dt.y+.034,.47),.009),w0=Jt?.134:.107;W(f0.x,f0.y,f0.z,w0,.92);for(let x0=0;x0<19;x0++){const C0=x0*2.4,$0=Wt(.21+.162*Math.cos(C0),Dt.y+I(Ot,-.034,.144),.52+.172*Math.sin(C0));Q(f0,$0,C0,I(Ot,.5,1.79))}}for(let f0=0;f0<12;f0++){const w0=I(Ot,-.052,.207),x0=Jt||n0?I(Ot,.064,.42):e0+I(Ot,-.032,.022),C0=Wt(x0,Dt.y+w0,I(Ot,.35,.62));Z(i0,C0,.005);const $0=Math.ceil(8*Math.sqrt(G)),oe=(Jt||Dt.y>3.46||n0)&&Ot()<(Jt?.72:.28),J0=f0*2.4;for(let te=0;te<$0;te++){const se=i0.clone().lerp(C0,(te+.72)/$0);A0(l,se.x,se.y,se.z,I(F,.48,1.91),J0+2.4*te,I(F,-.63,.63),I(F,.058,.088),U0(F,1)),te%2===0&&A0(l,se.x,se.y,se.z,I(F,.9,2.19),J0+2.4*te+Math.PI,I(F,-.55,.55),I(F,.059,.087),U0(F,2)),oe&&te>=$0-3&&A0(x,se.x,se.y,se.z,F()*6,J0+2.4*te,F()*6,I(F,.04,.059),Ro(F))}}}const Et=s0(22060755),Lt=K(0,.47,.48,-.025),Rt=Z(Lt,K(0,.38,.44,.31),.024);for(const[Dt,Yt,Wt,Jt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const n0=Z(Rt,K(0,Math.max(.09,Dt*.82),.22,Math.max(.3,Wt*.83)),.014),e0=Z(n0,K(0,Dt,Yt,.27+Math.max(0,Wt*.66)),.009),i0=Z(e0,K(0,Dt,Yt,Wt),.007);for(let f0=0;f0<12;f0++){const w0=f0<4?n0.clone().lerp(e0,(f0+1)/4):e0.clone().lerp(i0,(f0-3)/8),x0=f0*2.4+Dt*3,C0=I(Et,.086,.164),$0=w0.clone().add(new tt(C0*Math.cos(x0),I(Et,-.095,.17),C0*Math.sin(x0)));if($0.y<io+.17&&(Yt<0?$0.x=Math.max($0.x,K(0,Dt,-.085,0).x):$0.z=Math.max($0.z,K(0,-.09,Yt,0).z)),Q(w0,$0,x0,I(Et,.46,2.43)),Et()<Jt){const oe=Ro(Et);for(let J0=0;J0<5;J0++){const te=w0.clone().lerp($0,.6+.1*J0);A0(x,te.x,te.y,te.z,Et()*6,J0*2.4,Et()*6,I(Et,.038,.064),oe)}}}}}const W1=new gr(1,1,2,6),ec=W1.getAttribute("position");for(let L=0;L<ec.count;L++){const F=Math.floor(L/3)/6,K=ec.getX(L)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);ec.setXYZ(L,K,F,-.19*F*F+.018*Math.abs(K))}W1.computeVertexNormals();const Wi=new _o(W1,t.fronds);{const L=Zl.find(ht=>ht.id==="o13"),F=H0([L.x,L.z],[kt.ax,kt.az]),K=s0(31692205),Z=s0(3170);E.push({x:L.x,z:L.z,r:.3});const H=(ht,nt)=>{const vt=ht instanceof tt,Mt=!vt&&nt<.6,wt=vt?34:Mt?44:198,ft=vt?.12*nt:.39*nt/ht.getLength(),ot=K()*2*Math.PI;for(let gt=0;gt<wt;gt++){const It=gt/wt,St=(vt?1.83:Mt?1.18:2.85)*It+I(K,-.07,.1),ut=nt*I(K,.82,1.1)*(.79+.21*Math.sin(It*Math.PI)),At=new Ve().makeRotationFromEuler(new vr(-St,ot+2.4*gt+K()*.15,I(K,-.19,.19),"YXZ")),qt=!vt&&!Mt&&St<1.96?1+.24*Math.sin(Math.PI*St/1.96)**2:1;At.scale(new tt(ut*(vt?.34:.091),ut*qt,ut*qt));const Ot=vt?ht.clone().setY(ht.y-It*ft):ht.getPointAt(1-It*ft);At.setPosition(Ot);const Et=vt?new I0(.17,.3,.243):new I0(.111,.195,.047);if(Et.multiplyScalar(I(K,.72,1.23)*(1.08-.55*It)),!vt&&!Mt){const Lt=1-Y0.smoothstep(It,.14,.69);Et.multiplyScalar(1+.6*Lt),Et.r*=1+.19*Lt}Wi.add(At,Et)}},et=(ht,nt)=>{const vt=zt(ht.map(([Mt,wt,ft,ot])=>{const[gt,It]=k0(M0,...st(F,Mt,wt));return[gt,It,ft,ot]}),y);H(vt,nt)};et([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),et([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),et([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),et([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),et([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),et([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[ht,nt,vt,Mt]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[wt,ft]=st(F,ht,nt);T(wt,0,ft,wt,vt,ft,.086,.06),H(new tt(wt,vt,ft),Mt)}const[Q,J]=ai;for(const[ht,nt,vt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[Mt,wt]=st(F,ht,nt),ft=vt*.82;W(Mt,ft,wt,vt,.95),b.push(new Xs(1,12,6).scale(vt,.048,vt).translate(Mt,0,wt));for(let ot=0;ot<4300*vt*vt*(.6+.4*G);ot++){const gt=I(Z,-.82,1),It=Z()*2*Math.PI,St=vt*Math.sqrt(1-gt*gt),ut=Mt+St*Math.sin(It),At=wt+St*Math.cos(It),qt=ft+.94*vt*gt;if(Math.hypot(ut-L.x-Q,At-L.z-J)<.36)continue;const Ot=Math.acos(gt);if(A0(l,ut,qt,At,Ot+I(Z,-.64,.64),It,Z()*6,I(Z,.053,.098),U0(Z,1)),gt<-.22||Z()>.116)continue;const Et=new tt(ut,qt,At);Et.y+=.046,Et.x+=.045*Math.sin(It),Et.z+=.045*Math.cos(It),T(Mt+.87*(ut-Mt),ft+.87*(qt-ft),wt+.87*(At-wt),Et.x,Et.y,Et.z,.0028,.0016);for(let Lt=0;Lt<7;Lt++){const Rt=Lt?.017:0,Dt=new I0(.9,I(Z,.19,.45),I(Z,.61,.85));A0(g,Et.x+Rt*Math.cos(Lt),Et.y+(Lt?0:.007),Et.z+Rt*Math.sin(Lt),Ot*.61,It,Z()*.47,.014,Dt)}}}}Tu({deckRow:[re.x0+.6,a2,re.z1-.55],leaf:d,hedge:l,bract:x,flower:g,cores:v,density:G,place:A0,trunk:T});const Ri=new _o(W1,t.fronds);{const L=s0(22040816),F=(H,et,Q,J,ht)=>{const nt=Gn[10],vt=zt([0,.43,1].map(Mt=>{const[wt,ft]=nt.point(H+ht*Mt*Mt,et+.065*Mt),[ot,gt]=k0(M0,wt,ft);return[ot,gt,io-.04+(Q+.04)*Mt,.049-.022*Mt]}),y);for(let Mt=0;Mt<102;Mt++){const wt=Mt/102,ft=J*I(L,.74,1.05)*(.77+.23*Math.sin(wt*Math.PI)),ot=new Ve().makeRotationFromEuler(new vr(-wt*2.68+I(L,-.13,.09),2.4*Mt+L()*.19,I(L,-.18,.18),"YXZ"));ot.scale(new tt(ft*.082,ft,ft)),ot.setPosition(vt.getPointAt(1-.18*wt/Q));const gt=new I0(.27,.32,.085).multiplyScalar(I(L,.71,1.26)*(1-.48*wt));Ri.add(ot,gt)}};F(3.48,1.66,1.86,.46,.08),F(3.48,1.96,1.27,.51,-.05),F(-.11,1.81,2.2,.51,-.1);const K=s0(22060625),Z=s0(22040813);for(const H of[-1,1]){const et=E0.filter(ot=>ot.side===H).pop();if(!et)continue;const{joint:Q,node:J}=et,ht=H<0,nt=(ot,gt,It)=>(T(ot.x,ot.y,ot.z,gt.x,gt.y,gt.z,It,It*.66),gt),vt=nt(Q,J(-.08,4.03,.54),.021),Mt=new tt,wt=(ot,gt,It)=>{let St=ot;for(const[ut,At,qt]of gt){const Ot=nt(St,J(ut,At,qt),It);It*=.76;const Et=8+Math.floor(K()*5);for(let Lt=0;Lt<Et;Lt++){const Rt=St.clone().lerp(Ot,(Lt+K())/Et),Dt=(Lt%2?1:-1)*I(K,.11,.26),Yt=K()<.35,Wt=At+I(K,-.17,.17),Jt=I(K,.61,.96),n0=nt(Rt,J(ut+Dt*.42,Math.max(3.92,Wt),Jt),.005),e0=nt(n0,J(Y0.clamp(ut+Dt,ht?-1.1:-.74,.65),Math.max(3.85,Wt+(Yt?-.2:.13)),Jt+I(K,-.13,.14)),.003),i0=K()<(ht?.73:.49),f0=Math.ceil(9*Math.sqrt(G));for(let w0=0;w0<f0;w0++){const x0=(w0+.83)/f0;x0<.5?Mt.lerpVectors(Rt,n0,x0*2):Mt.lerpVectors(n0,e0,x0*2-1);const C0=2.4*w0+Lt;for(const $0 of[C0,C0+Math.PI])A0(d,Mt.x,Mt.y,Mt.z,I(Z,.72,2.36),$0,I(Z,-.61,.61),I(Z,.082,.138),U0(Z,w0<f0/2?1:0));i0&&w0>=f0-3&&A0(x,Mt.x,Mt.y,Mt.z,Z()*6,C0,Z()*6,I(Z,.054,.083),Ro(Z))}}St=Ot}return St},ft=wt(vt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(ht){const ot=wt(ft,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);wt(ot,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),wt(ot,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),wt(ft,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),wt(vt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else wt(ft,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),wt(ft,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),wt(ft,[[-.08,4.54,.77],[.03,4.79,.68]],.009),wt(vt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const hh=[d.build("leaves"),l.build("hedge-leaves"),p.build("big-leaves"),x.build("bougainvillea"),g.build("flowers"),i.build("fan-palms"),c.build("feather-palms"),h.build("feathery-trees"),f.build("blades"),u.build("lawn-tufts"),w.build("fallen-petals"),M.build("dry-leaves"),z.build("herbs"),lt.build("elena-straps"),Wi.build("north-garden-yucca"),Ri.build("north-terrace-yuccas")];if(m.vertexCount){const L=new X0(m.build(),t.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of hh)L&&a.add(L);const Es=(L,F,K)=>{if(!L.length)return;const Z=Jn(L),H=new X0(Z,F);H.castShadow=!0,H.receiveShadow=!0,H.name=K,a.add(H)};return Es(y,t.bark,"trunks"),S.length&&Es(S,_r(new I0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),aa.push(...at),Es(aa,_r(new I0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Es(P,t.palmBark,"palm-trunks"),Es(A,t.foliageCore,"hedge-cores"),Es(v,t.foliageCore,"foliage-cores"),Es(b,t.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:_}}function Jn(t){const o=[],e=[],n=[],s=[];for(const r of t){const d=(r.index,r),l=o.length/3,p=d.getAttribute("position"),x=d.getAttribute("normal"),g=d.getAttribute("uv");for(let i=0;i<p.count;i++)o.push(p.getX(i),p.getY(i),p.getZ(i)),x?e.push(x.getX(i),x.getY(i),x.getZ(i)):e.push(0,1,0),g?n.push(g.getX(i),g.getY(i)):n.push(0,0);if(d.index)for(let i=0;i<d.index.count;i++)s.push(d.index.getX(i)+l);else for(let i=0;i<p.count;i++)s.push(l+i);r.dispose()}const a=new jo;return a.setAttribute("position",new Ge(o,3)),a.setAttribute("normal",new Ge(e,3)),a.setAttribute("uv",new Ge(n,2)),a.setIndex(o.length/3>65535?new Z2(s,1):new K2(s,1)),a.computeBoundingSphere(),a}let Oe=[],ba=[];function hn(t,o,e,n,s=28){const a=new Fr(t.map(([r,d])=>new Ae(r,d)),s);return a.translate(o,e,n),a}function ri(t,o,e=0){for(const n of ln)if(Ms(n,t,o).d<=n.hw+e)return!0;for(const n of To)if(Lo(n,t,o,e))return!0;return t>re.x0-e&&t<re.x1+e&&o>re.z0-e&&o<re.z1+e}function $u(){const t=[];for(const e of ln)for(const n of O3(e,e.front))t.push([Go(n)]);t.push([Go(Se(M0,-2.6,Zo+.01,-O0-.3,O0+.3))]);for(const{side:e,bays:n}of Va)for(const s of n)t.push([Go(Se(M0,s-na/2-.04,s+na/2+.04,e*(O0+.25),e*(O0+P1+.12)))]);t.push([Go(Se(M0,Le.a0,Le.a1,-Le.hw,Le.hw))]),t.push([Go(Se(M0,ro.a0-.01,ro.a1+.3,-1.7-.32,ro.hw+.32))]),t.push([Go(Se(Xe,-1,$o+1.05,-ze-.3,ze+.3))]),t.push([Go([[re.x0,re.z0],[re.x1,re.z0],[re.x1,re.z1],[re.x0,re.z1]])]);for(const e of jr)t.push([Go(e)]);t.push([Go(_i)]),t.push([Go(Se(q1,-.4,4.55,-.6,.6))]),t.push([Go(Se(Ce,-1.2,Vo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Go(o)]),t}function Go(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function j2(t,o,e){for(const n of t){if(!Ie(o,e,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Ie(o,e,n[a])&&(s=!0);if(!s)return!0}return!1}function vo(t){return(o,e,n,s,a,r,d)=>{const l=(e+n)/2,p=(s+a)/2,x=t.p[0]+t.d[0]*l+t.n[0]*p,g=t.p[1]+t.d[1]*l+t.n[1]*p;o.obox(x,g,t.d[0],t.d[1],Math.abs(n-e),Math.abs(a-s),r,d)}}function Bu(t){const o=Ke.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,a=Math.cos(s),r=Math.sin(s),d=o.height+.963-.82;t.painted.obox(e,n,a,-r,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(i,c)=>new tt(e+a*i+r*c,d+.3,n-r*i+a*c),x=18;for(const i of[-.48,.48]){const c=p(i,0),f=hn(l,c.x,d,c.z,x),{position:h,normal:u,uv:v}=f.attributes,b=t.painted.vertexCount;for(let M=0;M<h.count;M++)t.painted.vertex([h.getX(M),h.getY(M),h.getZ(M)],[u.getX(M),u.getY(M),u.getZ(M)],v.getX(M),v.getY(M));const w=f.index;for(let M=0;M<w.count;M+=3)t.painted.tri(b+w.getX(M),b+w.getX(M+1),b+w.getX(M+2));f.dispose();for(const[M,z,k]of[[.41,.14,!1],[.15,1.29,!0]]){const m=Array.from({length:x},(y,S)=>{const P=2*Math.PI*S/x;return[c.x+M*Math.sin(P),c.z+M*Math.cos(P)]});t.painted.horizontal(m,d+z,k)}}const g=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const i of g.slice(1,3))Oe.push(new Xs(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<g.length;i++)Oe.push(new Ps(new J2(g[i-1],g[i]),1,.022,8,!1))}function Uu(t,o,e,n,s,a){const r=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=r(e,.02),l=r(n,.02),p=r(n,a),x=r(e,a),g=s-a*.38;t.awning.quad([d[0],s,d[1]],[x[0],g,x[1]],[p[0],g,p[1]],[l[0],s,l[1]]),t.awning.quad([x[0],g,x[1]],[x[0],g-.2,x[1]],[p[0],g-.2,p[1]],[p[0],g,p[1]]);const i=vo(o);for(const c of[e+.05,n-.05])i(t.ironB,c-.01,c+.01,0,a,g-.02,g)}function Ou(t,o,e,n,s){const a=vo(o),r=s/2;Ko(t,a,e,.85,n+.1,n+2.15),a(t.timberDark,e-r,e+r,0,.95,n-.12,n);for(const f of[e-r+.1,e,e+r-.1])a(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);a(t.timber,e-r,e+r,.88,.95,n+.95,n+1);for(let f=e-r+.04;f<=e+r-.03;f+=.12)a(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){a(t.timber,e+f*r-.035,e+f*r+.035,0,.95,n+.95,n+1);for(let h=.08;h<.9;h+=.12)a(t.ironB,e+f*r-.009,e+f*r+.009,h-.009,h+.009,n,n+.95)}if(tc(o))return;const d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=n+2.55,p=d(e-r-.15,0),x=d(e+r+.15,0),g=d(e+r+.15,1.15),i=d(e-r-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[g[0],l-.42,g[1]],[x[0],l,x[1]],[p[0],l,p[1]],[0,0],[s+.3,0],[s+.3,c],[0,c]),t.soffit.quad([p[0],l-.05,p[1]],[x[0],l-.05,x[1]],[g[0],l-.46,g[1]],[i[0],l-.46,i[1]]),a(t.terra,e-r-.15,e+r+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])a(t.timberDark,e+f*(r+.05)-.05,e+f*(r+.05)+.05,0,1.05,l-.5,l-.42),a(t.timberDark,e+f*(r+.05)-.04,e+f*(r+.05)+.04,0,.08,l-1.1,l-.42)}function Hu(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new _1(t);return e.colorSpace=yi,e.anisotropy=4,T0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Cc(t,o,e,n,s=t.pane){const a=n-.51,[r,d]=st(o,e,0);for(const l of[-.077,.077])for(const p of[-.077,.077])Q0(t.ironB,o,e+l-.006,e+l+.006,p-.006,p+.006,a,a+.245);if(o===M0){Oe.push(hn([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,a+.202,d));for(const[g,i]of[[.252,.132],[.28,.084],[.345,.019]])Oe.push(new ps(i,.004,6,24).rotateX(Math.PI/2).translate(r,a+g,d));const l=Se(o,e-.074,e+.074,-.074,.074);for(let g=0;g<l.length;g++){const[i,c]=l[g],[f,h]=l[(g+1)%l.length];s.quad([i,a,c],[f,a,h],[f,a+.244,h],[i,a+.244,c])}t.ironB.horizontal(Se(o,e-.083,e+.083,-.083,.083),a+.244,!1);let p=Se(o,e-.09,e+.09,-.09,.09),x=a-.012;for(const[g,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=Se(o,e-g,e+g,-g,g);for(let f=0;f<4;++f){const h=(f+1)%4;t.ironB.quad([p[f][0],x,p[f][1]],[p[h][0],x,p[h][1]],[c[h][0],a-i,c[h][1]],[c[f][0],a-i,c[f][1]])}p=c,x=a-i}t.ironB.horizontal(p,x,!1)}else Q0(t.pane,o,e-.074,e+.074,-.074,.074,a,a+.245);Q0(t.ironB,o,e-.09,e+.09,-.09,.09,a-.012,a+.01),Oe.push(hn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,d)),o===M0?Oe.push(hn([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,a-.07,d)):Oe.push(hn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,d))}function W2(t,o,e,n,s,a,r,d){const l=[o.d[0]*Math.cos(r)*d+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*d+o.n[1]*Math.sin(r)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,x=o.p[1]+o.d[1]*e+o.n[1]*.03,g=p+l[0]*(n/2),i=x+l[1]*(n/2),c=[l[0]*d,l[1]*d];t.timber.obox(g,i,c[0],c[1],n,.035,s,s+.06),t.timber.obox(g,i,c[0],c[1],n,.035,a-.06,a);for(const f of[-1,1])t.timber.obox(g+l[0]*f*(n/2-.025),i+l[1]*f*(n/2-.025),c[0],c[1],.05,.035,s,a);for(let f=s+.08;f<a-.08;f+=.055)t.timber.obox(g,i,c[0],c[1],n-.08,.026,f,f+.035)}function lo(t,o,e,n,s,a,r,d=t.timber){o(d,e,e+.05,r,r+.035,s,a),o(d,n-.05,n,r,r+.035,s,a),o(d,e,n,r,r+.035,s,s+.06),o(d,e,n,r,r+.035,a-.06,a);for(let p=s+.08;p<a-.08;p+=.055)o(d,e+.04,n-.04,r+.005,r+.035-.004,p,p+.035)}function Wr(t,o,e,n,s,a,r,d=!1){const l=n/2+.06,p=.016,x=d?-.005:.01;for(let g=e-l+.05;g<=e+l-.04;g+=.105)o(t.ironG,g-p/2,g+p/2,r-p,r,s-.02,a+.02);for(const g of[s+.05,(s+a)/2,a-.05])o(t.ironG,e-l,e+l,r-p*1.4,r+.004,g-.012,g+.012),o(t.ironG,e-l-.01,e-l+.01,x,r,g-.01,g+.01),o(t.ironG,e+l-.01,e+l+.01,x,r,g-.01,g+.01);if(d)for(const g of[e-l,e+l])o(t.ironG,g-.008,g+.008,r-p,r,s-.02,a+.02);else for(let g=s+.2;g<a-.1;g+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,r,g-.008,g+.008),o(t.ironG,e+l-.008,e+l+.008,.02,r,g-.008,g+.008);o(t.painted,e-l-.08,e+l+.08,0,r+.07,a+.03,a+.1),o(t.painted,e-l-.04,e+l+.04,0,r+.04,a+.1,a+.15),o(t.terra,e-l-.05,e+l+.05,0,r+.05,s-.1,s-.03)}function Ko(t,o,e,n,s,a){const r=n/2,d=.17;o(t.glass,e-r,e+r,-.02,.006,s,a),o(t.painted,e-r-.12,e-r,0,d,s-.02,a+.12),o(t.painted,e+r,e+r+.12,0,d,s-.02,a+.12),o(t.painted,e-r-.12,e+r+.12,0,d,a,a+.12),o(t.painted,e-r-.17,e+r+.17,0,d-.03,a+.12,a+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,a),o(t.timberDark,e-r,e+r,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(t.terra,e-r-.14,e+r+.14,0,d+.07,s-.06,s),o(t.painted,e-r-.1,e+r+.1,0,d-.02,s-.11,s-.06)}function Yu(t,o,e,n,s){const a=n/2,r=2.12,d=s()<.7?t.timber:t.timberDark;o(d,e-a,e+a,-.04,0,0,r);const l=n>1.15?2:1,p=n/l;for(let x=0;x<l;x++){const g=e-a+x*p;for(let i=0;i<3;i++){const c=.18+i*.64;o(d,g+.09,g+p-.09,0,.022,c,c+.52)}o(t.ironB,g+p*(x===0?.85:.15)-.015,g+p*(x===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),o(t.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),o(t.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),o(t.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),o(t.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),o(t.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),o(t.terra,e-a-.05,e+a+.05,0,.34,0,.11),o(t.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),o(t.coir,e-a+.08,e+a-.08,.36,.86,0,.018),o(t.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),o(t.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),o(t.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),o(t.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function Kl(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function ci(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Jl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Xu(t,o,e){const n=vo(o),s=(c,f,h=0)=>[o.p[0]+c*o.d[0]+h*o.n[0],f,o.p[1]+c*o.d[1]+h*o.n[1]],a=e?3.01:3.45,r=e?5.035:4.62,d=.1,l=-.17,p=e?.84:.76,x=e?.11:.98,g=x+p+(e?.3:.18),i=(c,f,h,u=h,v=o.H)=>{t.stucco.quadUV(s(f,u),s(c,h),s(c,v),s(f,v),[o.len-f,u],[o.len-c,h],[o.len-c,v],[o.len-f,v])};i(0,o.len,-.02,-.02,a),i(0,x,a),i(x+p,g,a),i(g+p,o.len,a);for(const c of[x,g]){const f=c+p;t.stucco.quad(s(c,a,l),s(c,a),s(c,r),s(c,r,l)),t.stucco.quad(s(f,a),s(f,a,l),s(f,r,l),s(f,r)),n(t.painted,c,f,l,.018,a-.036,a),t.painted.quad(s(c,a-.036),s(c,a-.036,.018),s(f,a-.036,.018),s(f,a-.036));const h=w=>r+4*d*w*(1-w);for(let w=0;w<12;w++){const M=c+p*w/12,z=c+p*(w+1)/12,k=h(w/12),m=h((w+1)/12);i(M,z,k,m),t.stucco.quad(s(M,k,l),s(M,k),s(z,m),s(z,m,l)),t.timberDark.quad(s(z,r-.04,l),s(M,r-.04,l),s(M,k,l),s(z,m,l))}t.glass.quad(s(f,a,l),s(c,a,l),s(c,r-.04,l),s(f,r-.04,l)),n(t.timberDark,c,f,l,-.08,r-.055,r-.024),t.timberDark.quad(s(c,r-.055,l),s(c,r-.055,-.08),s(f,r-.055,-.08),s(f,r-.055,l));for(const w of[c,f-.032])n(t.timberDark,w,w+.032,l,-.08,a,r-.055);const u=e?.385:.345,v=a+.014,b=r-.059;for(const w of[!1,!0]){const M=!e&&w&&c===x?80*Math.PI/180:0,z=Math.cos(M),k=Math.sin(M),m=w?f-.033-u*z:c+.033,y=-.073+u*k,S=(q,j,R)=>s(m+q*z+R*k,j,y-q*k+R*z),[P,,A]=S(0,0,0),E=vo({p:[P,A],d:[o.d[0]*z-o.n[0]*k,o.d[1]*z-o.n[1]*k],n:[o.n[0]*z+o.d[0]*k,o.n[1]*z+o.d[1]*k]}),_=w?f-.033:c+.033;for(const q of[v+.12,b-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const G=.036,T=(q,j,R,C)=>{E(t.timber,q,j,-.019,.019,R,C),t.timber.quad(S(q,R,-.019),S(q,R,.019),S(j,R,.019),S(j,R,-.019))};T(0,G,v,b),T(u-G,u,v,b);const D=(v+b)/2,W=e?21:11;for(const[q,j]of[[v,v+.05],[D-.03,D+.03],[b-.05,b]])T(G,u-G,q,j);for(const q of[v+.05,D+.03])for(let j=0;j<W;j++){const R=q+.003+j*(e?.0425:.041),C=G,V=u-G;t.timber.quad(S(V,R,.015),S(C,R,.015),S(C,R+.032,-.014),S(V,R+.032,-.014)),t.timberDark.quad(S(C,R,.015),S(V,R,.015),S(V,R+.026,-.014),S(C,R+.026,-.014)),t.timberDark.quad(S(C,R+.026,-.014),S(V,R+.026,-.014),S(V,R+.032,-.014),S(C,R+.032,-.014))}}}}function Zu(t,o){const e=vo(o),n=(b,w,M)=>[o.p[0]+b*o.d[0]+M*o.n[0],w,o.p[1]+b*o.d[1]+M*o.n[1]],s=(b,w,M,z,k,m,y)=>{e(b,w,M,z,k,m,y),b.quad(n(w,m,z),n(w,m,k),n(M,m,k),n(M,m,z))},a=2.96,r=5.16,d=o.len-.095,l=b=>o.len-.126*b,p=(b,w,M)=>{const z=G=>[n(0,G,0),n(o.len,G,0),n(l(.945),G,.945),n(0,G,.945)],[k,m,y,S]=z(w),[P,A,E,_]=z(M);b.quad(k,S,y,m),b.quad(P,A,E,_),b.quad(y,S,_,E),b.quad(S,k,P,_),b.quad(m,y,E,A)};p(t.painted,a-.17,a-.025),p(t.terra,a-.025,a),s(t.timberDark,0,d,.77,.895,r,r+.105),s(t.painted,0,d,.79,.946,r+.105,r+.21),s(t.painted,0,d,.93,.967,r+.116,r+.139);const x=[.19,1.31,2.52,d-.19];for(const b of x){s(t.timber,b-.05,b+.05,.78,.88,a,r-.068);for(const[w,M]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-M,b+M,.763,.895,r+w,r+Math.min(0,w+.025))}const g=(b,w)=>{s(t.timber,b,w,.803,.863,a+.845,a+.89),s(t.timber,b,w,.807,.859,a+.055,a+.09);const M=Math.ceil((w-b)/.115);for(let z=1;z<M;z++){const k=b+(w-b)*z/M;e(t.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let i=0;for(const b of x)g(i,b-.05),i=b+.05;g(i,d);const c=.99,f=o.H-.09,h=r+.21,u=b=>n(b*o.len/l(c),f-.085,0),v=b=>n(b,h-.085,c);t.soffit.quad(u(0),v(0),v(l(c)),u(l(c)));for(let b=0;b<17;b++){const w=l(c)/17,M=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const k=(b+z/6)*w,m=(b+(z+1)/6)*w,y=M(z),S=M(z+1),P=n(k*o.len/l(c),f+y,0),A=n(m*o.len/l(c),f+S,0),E=n(m,h+S,c),_=n(k,h+y,c);t.eaveClay.quad(P,A,E,_);const G=n(k,h+y-.032,c),T=n(m,h+S-.032,c);t.eaveClay.quad(T,G,_,E),t.painted.quad(v(m),v(k),G,T),!b&&!z&&t.painted.quad(v(k),u(k),P,_),b===16&&z===5&&t.painted.quad(u(m),v(m),E,A)}}}function Ku(t,o,e){const n=vo(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),r=s/a,d=cl.some(({facade:p})=>[o.p,o.q].every(([x,g])=>p.some(([i,c])=>Math.hypot(x-i,g-c)<.001))),l=o.H>4.5;for(let p=0;p<a;p++){const x=r*(p+.5),g=e(),i=g<.62&&e()<.55;if(!d&&g<.62?(Ko(t,n,x,.8,1,2),i?(lo(t,n,x-.41,x-.01,1.01,1.99,.03,t.shutterG),lo(t,n,x+.01,x+.41,1.01,1.99,.03,t.shutterG)):(lo(t,n,x-.98,x-.56,1.01,1.99,0,t.shutterG),lo(t,n,x+.56,x+.98,1.01,1.99,0,t.shutterG))):!d&&g<.8&&(Ko(t,n,x,.5,1.45,1.95),Wr(t,n,x,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;Jl(o.p,o.q)||(Ko(t,n,x,.8,3.55,4.75),c?(lo(t,n,x-.98,x-.56,3.56,4.74,0,t.shutterG),lo(t,n,x+.56,x+.98,3.56,4.74,0,t.shutterG)):(lo(t,n,x-.41,x-.01,3.56,4.74,.03,t.timber),lo(t,n,x+.01,x+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Kl(t,n,x+.9,.3)}s>3&&e()<.6&&ci(t,n,s-.25,o.H)}function Ju(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])t.painted.obox(o+a*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Qu(t,o,e,n){Ko(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function tp(t,o,e,n,s,a){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,d=a.p[1]+a.d[1]*e+a.n[1]*.24;s.push({x:r,y:n+.14,z:d,hanging:!1})}function ep(t,o,e,n,s,a){const{at:r,y:d}=ar.lamp,l=d-.12,p=d+.27,x=vo(o),g=(m,y,S)=>[o.p[0]+o.d[0]*(r+m)+o.n[0]*y,S,o.p[1]+o.d[1]*(r+m)+o.n[1]*y],[i,,c]=g(0,a,l);x(t.ironB,r-.05,r+.05,0,.025,l-.32,l-.035),x(t.ironB,r-.014,r+.014,.022,a+.012,l-.109,l-.085);const f=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([m,y])=>new tt(...g(0,m,l+y)));Oe.push(new Ps(new Ss(f),24,.011,6,!1)),Oe.push(hn([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const h=new R0,u=(m,y)=>[g(-m,a-m,y),g(m,a-m,y),g(m,a+m,y),g(-m,a+m,y)],v=u(.079,l),b=u(.142,p),w=u(.167,p+.03),M=u(.063,p+.164);for(let m=0;m<4;m++){const y=(m+1)%4;h.quad(v[m],v[y],b[y],b[m]),t.ironB.quad(w[m],w[y],M[y],M[m]);const S=new J2(new tt(...v[m]),new tt(...b[m]));Oe.push(new Ps(S,1,.012,6,!1))}for(const[m,y,S]of[[.092,l-.026,l],[.17,p,p+.03],[.066,p+.164,p+.195]])x(t.ironB,r-m,r+m,a-m,a+m,y,S);Oe.push(hn([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,p+.195,c));const z=new X0(h.build(),T0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new X0(hn([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",e.add(z,k),s.push({x:i,y:l+.11,z:c,hanging:!1})}const op=Jh.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function ii({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function np(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Ql(t,o,e,n){const s=(a,r)=>new tt(t.p[0]+t.d[0]*(o+a)+t.n[0]*n,e+r,t.p[1]+t.d[1]*(o+a)+t.n[1]*n);for(const a of[-1,1]){const r=s(.049*a,0),d=new Ss([s(0,-.094),r,s(0,.094)]);Oe.push(new Ps(d,2,.008,6,!1))}}function sp(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function ap(t,o,e){const n=io,s=n+2.035,a=.6,r=.495,d=.58,l=(g,i,c)=>[o.p[0]+g*o.d[0]+i*o.n[0],c,o.p[1]+g*o.d[1]+i*o.n[1]],p=(g,i,c,f,h)=>t.painted.quad(l(g,c,h),l(g,f,h),l(i,f,h),l(i,c,h)),x=t.timberDark.seed;for(const g of[.4,2.3]){const i=Math.min(Math.max(g,a),o.len-a);t.timberDark.seed=11,e(t.timberDark,i-r,i+r,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const h=i+f*r*.5;lo(t,e,h-r*.5+.004,h+r*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,h-.242,h+.242,.058,.069,n+.87,n+.928);const u=i+f*(r+d)*.5;e(t.painted,u-.0425,u+.0425,-.006,.11,n,s+.075)}e(t.painted,i-d,i+d,-.006,.132,n,n+.025);const c=f=>s-.105*((f-i)/r)**2;for(let f=0;f<16;f++){const h=i-r+f*r/8,u=h+r/8,v=c(h),b=c(u);t.painted.quad(l(u,.11,b),l(h,.11,v),l(h,.11,s+.075),l(u,.11,s+.075)),t.painted.quad(l(u,.11,b),l(u,0,b),l(h,0,v),l(h,.11,v))}e(t.painted,i-d,i+d,-.006,.145,s+.075,s+.115),p(i-d,i+d,.11,.145,s+.075)}t.timberDark.seed=x}const li=ts.find(t=>t.id==="6165501UF1366N_part5").ring,fr=li.slice(38,42),Ys=ts.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Rr=(t,o)=>t[0]===o[0]&&t[1]===o[1];function rp(t){for(let o=32;o<=36;o++)if(Rr(t.p,li[o])&&Rr(t.q,li[o+1]))return!0;return!1}const th=3.26;function cp(t,o){const e=th,n=e+.14,s=(u,v)=>{const b=Math.hypot(v[0]-u[0],v[1]-u[1]),w=[(v[0]-u[0])/b,(v[1]-u[1])/b],M=[w[1],-w[0]];return{p:u,q:v,d:w,n:M,len:b,H:o,kind:"pool"}},[a,r,d,l]=fr;for(const u of[s(a,r),s(r,d),s(d,l)])t.stucco.quad([u.q[0],e,u.q[1]],[u.p[0],e,u.p[1]],[u.p[0],o,u.p[1]],[u.q[0],o,u.q[1]]),hi(t,u);const p=s(r,d),x=vo(p),g=(u,v)=>[r[0]+u*p.d[0]+v*p.n[0],r[1]+u*p.d[1]+v*p.n[1]],i=(u,v,b)=>{const[w,M]=g(u,v);return[w,b,M]},c=(u,v,b,w,M,z)=>u.quad(i(v,w,z),i(v,M,z),i(b,M,z),i(b,w,z)),f=[a,r,d,l,g(4.18,1.94),g(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let u=3;u<f.length;u++){const[v,b]=f[u],[w,M]=f[(u+1)%f.length];t.painted.quad([v,e,b],[w,e,M],[w,n,M],[v,n,b])}const h=(u,v,b,w,M)=>{const z=(P,A,E,_)=>[[P-.036,E],[P+.036,E],[P+.036,_],[P-.036,_]].map(([G,T])=>[u.p[0]+G*u.d[0]+T*u.n[0],A,u.p[1]+G*u.d[1]+T*u.n[1]]),k=z(v,e-.72,w+.021,w+.067),m=z(b,e,M-.021,M),y=t.timberDark,S=z(v,e-.774,w,w+.067);vo(u)(y,v-.036,v+.036,w,w+.067,e-.774,e-.72),y.quad(S[0],S[3],S[2],S[1]),y.quad(k[0],k[3],k[2],k[1]),y.quad(m[0],m[1],m[2],m[3]);for(let P=0;P<4;P++){const A=(P+1)%4;y.quad(k[P],k[A],m[A],m[P])}};h(s(Ys[1],Ys[2]),.0625,.306,.11,.173),h(s(Ys[2],Ys[3]),1.24,1.046,0,.203),x(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const u of[1,2.8]){const v=n+2.04;x(t.timberDark,u-.47,u+.47,-.003,.027,n,v);for(const b of[-1,1]){const w=u+.235*b;lo(t,x,w-.231,w+.231,n+.015,v-.012,.026,t.timberDark),x(t.timberDark,w-.23,w+.23,.059,.072,n+.86,n+.919);const M=u+b*.5;x(t.painted,M-.03,M+.03,0,.081,n,v+.06)}x(t.painted,u-.47,u+.47,0,.081,v,v+.06),c(t.painted,u-.47,u+.47,.027,.081,v)}eh(t,p,n,1.82,.18,[.3,2,3.81])}function eh(t,o,e,n,s,a){const r=vo(o),d=(M,z,k)=>[o.p[0]+M*o.d[0]+z*o.n[0],k,o.p[1]+M*o.d[1]+z*o.n[1]],l=(M,z,k,m,y,S)=>M.quad(d(z,m,S),d(z,y,S),d(k,y,S),d(k,m,S)),p=e+2.08,x=e+2.7,g=e+2.22,i=n+.24,c=M=>x+(g-x)*M/i,f=e+.055,h=e+.83;for(const M of a)r(t.timberDark,M-.053,M+.053,n-.053,n+.053,e,p);const u=(M,z,k,m)=>{for(const y of[f,h])r(t.timberDark,M,z,k,m,y,y+.053),l(t.timberDark,M,z,k,m,y);for(let y=1;y<=9;y++){const S=m-k>z-M?(M+z)/2:M+(z-M)*y/10,P=m-k>z-M?k+(m-k)*y/10:(k+m)/2;r(t.timberDark,S-.019,S+.019,P-.019,P+.019,f+.053,h)}};for(let M=1;M<a.length;M++)u(a[M-1]+.053,a[M]-.053,n-.032,n+.032);for(const M of[a[0],a[2]])u(M-.032,M+.032,0,n-.053);const v=s+18*.21,b=M=>c(M)-.08,w=(M,z,k,m,y,S,P)=>{const A=[[z,m],[k,m],[k,y],[z,y]],E=A.map(([T,D])=>d(T,D,S(D))),_=A.map(([T,D])=>d(T,D,P(D)));M===t.roof&&t.roof.quad(E[0],E[1],E[2],E[3]);const G=M===t.roof?t.painted:M;G.quad(_[0],_[3],_[2],_[1]);for(let T=0;T<4;T++){const D=(T+1)%4;G.quad(_[T],_[D],E[D],E[T])}};w(t.roof,s,v,0,i,c,b),w(t.timberDark,s,v,n-.07,n+.07,b,()=>p);for(let M=0;M<7;M++){const z=a[0]+(a[2]-a[0])*M/6,k=m=>b(m)-.082;w(t.timber,z-.043,z+.043,0,n-.07,b,k),w(t.timber,z-.043,z+.043,n+.07,i-.018,b,k)}for(let M=0;M<18;M++){const z=s+(M+.5)*.21,k=i+.096+.008*Math.sin(4.1*M),m=(y,S,P=0)=>{const A=Math.PI*y/8;return d(z-(.098-P)*Math.cos(A),S,c(S)-.012+(.089-P)*Math.sin(A))};for(let y=0;y<8;y++){const S=m(y,k),P=m(y+1,k),A=m(y,k,.021),E=m(y+1,k,.021),_=i-.25;t.eaveClay.quad(m(y,_),m(y+1,_),P,S),t.eaveClay.quad(A,E,m(y+1,_,.021),m(y,_,.021)),t.eaveClay.quad(S,P,E,A),t.eaveClay.quad(m(y,_,.021),m(y+1,_,.021),m(y+1,_),m(y,_))}for(const y of[0,8]){const S=m(y,k),P=m(y,k,.021),A=m(y,i),E=m(y,i,.021);y===0?t.eaveClay.quad(A,S,P,E):t.eaveClay.quad(E,P,S,A)}}}function Lc(t){const[,o]=Ke.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function ip(t,o){const e=vo(o),n=3.35,s=1.18,a=(o.len-18*.21)/2,r=o.len-a;e(t.painted,a,r,-.01,s,n-.15,n);const d=(l,p)=>[o.p[0]+l*o.d[0]+p*o.n[0],n-.15,o.p[1]+l*o.d[1]+p*o.n[1]];t.painted.quad(d(a,0),d(a,s),d(r,s),d(r,0)),e(t.eaveClay,a,r,s-.01,s+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){Ko(t,e,l,.79,n,n+2.05);for(const p of[-1,1]){const x=l+p*.39;e(t.timberDark,x-.032,x+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}eh(t,o,n,s-.1,a,[a+.12,o.len/2,r-.12])}function tc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function lp(t,o,e,n){const s=io,a=2.91,r=.715,d=.935,l=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+i)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-r,n+r,-.006,.028,s,a),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=n-r+i*r/2;lo(t,e,c+.004,c+r/2-.004,s+.018,a-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+r/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=p;for(const i of[-1,1]){const c=n+i*r,f=n+i*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,s,3)}const x=i=>a-.1*(i/r)**2;for(let i=0;i<16;i++){const c=r*(i/8-1),f=r*((i+1)/8-1),h=x(c),u=x(f);t.painted.quad(l(f,.345,u),l(c,.345,h),l(c,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,u),l(f,0,u),l(c,0,h),l(c,.345,h))}const g=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(l(-i,0,f),l(-i,c,f),l(i,c,f),l(i,0,f))};g(1.04,.915,3,3.105),g(1.165,1.018,3.105,3.18)}function hp(t,o,e,n){if(!tc(o))return;const s=3.4,a=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,a);for(const i of[-1,1]){const c=n+i*.212;lo(t,e,c-.206,c+.206,s+.008,a-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,s+1.29,s+1.35)}const r=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+i)+o.n[1]*f],d=i=>a-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),f=.85*((i+1)/13-.5),h=d(c),u=d(f);t.painted.quad(r(f,u,.17),r(c,h,.17),r(c,a,.17),r(f,a,.17)),t.painted.quad(r(f,u,.17),r(f,u,0),r(c,h,0),r(c,h,.17))}const l=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(r(-i,f,0),r(-i,f,c),r(i,f,c),r(i,f,0))};l(.61,.25,a+.17,a+.228),l(.533,.182,a+.228,a+.352),l(.688,.32,a+.352,a+.422);const p=(i,c,f)=>[r(-i,f,0),r(i,f,0),r(i,f,c),r(-i,f,c)],x=p(.56,.226,a+.422),g=p(.406,.136,a+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(x[i],x[c],g[c],g[i])}t.painted.quad(g[0],g[1],g[2],g[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)Ql(o,n-.91+i*.12,3.755,.91)}function dp(t,o){const e=Ke.awnings.find(i=>i.id==="np-awning-blue-stripes"),n=vo(o),s=o.len/2,a=o.len*75/328,r=(i,c,f)=>[o.p[0]+o.d[0]*i+o.n[0]*c,f,o.p[1]+o.d[1]*i+o.n[1]*c],d=io,l=d+e.height+e.drop,p=l+.17,x=Math.min(o.H-.35,5.54);for(const[i,c]of[[d,l-.44],[p,x]]){n(t.timberDark,s-a,s+a,-.01,.024,i,c+.105);for(let b=0;b<4;b++){const w=s-a+b*a/2;lo(t,n,w+.005,w+a/2-.005,i,c,.022)}for(const b of[-1,1]){const w=s+b*(a+.105);n(t.painted,w-.105,w+.105,-.01,.155,i,c+.12)}const f=a+.21,h=b=>c+.095*(1-((b-s)/f)**2),u=i===p?.32:.21,v=i===p?.224:.2;for(let b=0;b<16;b++){const w=s-f+b*f/8,M=w+f/8,z=h(w),k=h(M),m=t.painted;m.quad(r(M,.16,k),r(w,.16,z),r(w,.16,z+.15),r(M,.16,k+.15)),m.quad(r(M,.16,k),r(M,0,k),r(w,0,z),r(w,.16,z)),m.quad(r(M,u,k+.15),r(w,u,z+.15),r(w,u,z+v),r(M,u,k+v)),m.quad(r(M,u,k+v),r(w,u,z+v),r(w,0,z+v),r(M,0,k+v)),m.quad(r(M,u,k+.15),r(M,.16,k+.15),r(w,.16,z+.15),r(w,u,z+.15))}for(const b of[-1,1]){const w=s+b*f;if(i===p){const M=(z,k,m)=>{const[y,S]=b>0?[0,z]:[z,0];t.painted.quad(r(w,y,k),r(w,S,k),r(w,S,m),r(w,y,m))};M(.16,c,c+.15),M(u,c+.15,c+v)}else n(t.painted,w-.006,w+.006,0,.21,c,c+.2)}}const g=(i,c,f,h,u,v,b)=>{n(i,c-f,c+f,h,u,v,b),i.quad(r(c-f,h,v),r(c-f,u,v),r(c+f,u,v),r(c+f,h,v))};for(const i of[-1,1]){const c=s+i*(a+.105),f=d+1.69;g(t.painted,c,.045,.15,.182,f-.02,f+.22),g(t.painted,c,.017,.18,.3,f+.18,f+.21),g(t.painted,c,.018,.271,.303,f+.14,f+.19),g(t.painted,c,.087,.202,.372,f+.112,f+.15),g(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const h of[-1,1])for(const u of[-1,1]){const v=.287+u*.063;g(t.painted,c+h*.063,.009,v-.009,v+.009,f-.107,f+.112)}g(t.painted,c,.078,.21,.364,f-.14,f-.107),g(t.painted,c,.024,.263,.311,f-.19,f-.14)}g(t.painted,s,a+.26,-.01,.275,p-.1,p);for(const i of[p+.06,p+.76]){n(t.ironB,s-a-.08,s+a+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const f=s+c*(a+.07);n(t.ironB,f-.012,f+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=s+i*a/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),i%2===0&&Math.abs(i)<8&&Ql(o,c,p+.39,.228)}}function fp(t){const o=Ke.arches.find(M=>M.id==="np-alley-arch"),[e,n]=o.from,[s,a]=o.to,r=Math.hypot(s-e,a-n),d=r/2,l=o.depth/2,p=(s-e)/r,x=(a-n)/r,g=(d*d+o.rise*o.rise)/(2*o.rise),i=M=>o.height+o.rise-g+Math.sqrt(g*g-M*M),c=(p*(-184.11-s)+x*(4.2-a))/(-x*(-184.11-s)+p*(4.2-a)),f=M=>Math.max(-l,(M-d+.002)/c),h=(M,z,k)=>[e+p*(M+d)-x*z,k,n+x*(M+d)+p*z],u=t.painted,v=M=>[h(M,f(M),i(M)),h(M,l,i(M)),h(M,l,i(M)-.04),h(M,f(M),i(M)-.04)],b=Array.from({length:33},(M,z)=>r*z/32-d);b.push(d-.002-l*c),b.sort((M,z)=>M-z);let w=v(-d);u.quad(w[3],w[2],w[1],w[0]);for(const M of b.slice(1)){const z=v(M);for(let k=0;k<4;k++){const m=(k+1)%4;u.quad(w[k],w[m],z[m],z[k])}w=z}u.quad(w[0],w[1],w[2],w[3]);for(const M of[-1,1]){const z=M*(d-.05),k=.037,m=[[-k,-k],[-k,k],[k,k],[k,-k]],y=m.map(([P,A])=>h(z+P,A,-.03)),S=m.map(([P,A])=>h(z+P,A,i(z+P)-.035));for(let P=0;P<4;P++){const A=(P+1)%4;u.quad(y[P],y[A],S[A],S[P])}u.quad(S[0],S[1],S[2],S[3])}}function Fc(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",s=Ke.awnings.find(b=>b.id===n),[a,r]=s.wall,d=Math.hypot(r[0]-a[0],r[1]-a[1]),l=[(r[0]-a[0])/d,(r[1]-a[1])/d],p=s.out,x=vo({p:a,d:l,n:p}),g=o||e?s.depth:Math.min(1.85,s.depth),i=(o?io:1.22-.82)+s.height+s.drop,c=i-s.drop*g/s.depth,f=new R0,h=(b,w,M)=>[a[0]+l[0]*b+p[0]*w,M,a[1]+l[1]*b+p[1]*w],u=h(0,g,c),v=h(d,g,c);if(f.quad(u,v,h(d,0,i),h(0,0,i)),o){const w=M=>.205-.015*Math.cos(M*Math.PI/4);for(let M=0;M<120;M++){const z=d*M/120,k=d*(M+1)/120;f.quadUV(h(z,g,c-w(M)),h(k,g,c-w(M+1)),h(k,g,c),h(z,g,c),[z,-w(M)],[k,-w(M+1)],[k,0],[z,0])}}else f.quad(h(0,g,c-.22),h(d,g,c-.22),v,u);x(t.painted,0,d,-.018,.065,i-.055,i+.028),x(t.painted,0,d,g-.072,g+.008,c-.04,c+.02);for(const b of[.06,d-.06])x(t.ironB,b-.014,b+.014,-.01,.046,c-.04,i),x(t.ironB,b-.014,b+.014,.045,g-.06,c-.035,c-.008);return f}function oh(t,o,e,n,s,a,r,d){for(const f of[e,n-.05])o(d,f,f+.05,r,r+.035,s,a);for(const f of[s,a-.06])o(d,e+.05,n-.05,r,r+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,x=n-.046,g=(f,h,u)=>[t.p[0]+f*t.d[0]+(r+h)*t.n[0],u,t.p[1]+f*t.d[1]+(r+h)*t.n[1]],i=Math.round((a-s-.12)/.055),c=(a-s-.12)/i;for(let f=0;f<i;f++){const h=s+.06+f*c,u=[[.033,h],[.011,h+c],[.002,h+c],[.024,h]];for(let v=0;v<4;v++){const[b,w]=u[v],[M,z]=u[(v+1)%4],k=l?p:x,m=l?x:p;d.quad(g(k,b,w),g(m,b,w),g(m,M,z),g(k,M,z))}}}function up(t,o,e){const[n,s]=Ke.awnings.find(p=>p.id==="np-awning-grey").wall,a=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],r=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,d=As,l=d+2.21;e(t.glass,a-r,a+r,-.01,.012,d,l),e(t.timberDark,a-.028,a+.028,.008,.052,d,l),e(t.timberDark,a-r,a+r,.008,.05,d,d+.095),e(t.timberDark,a-r,a+r,.008,.05,l-.074,l),e(t.painted,a-r-.08,a+r+.08,-.008,.135,d,d+.031),e(t.painted,a-r-.08,a+r+.08,-.008,.118,l,l+.093);for(const p of[-1,1]){const x=a+p*r;e(t.timberDark,x-.04,x+.04,-.008,.077,d+.03,l);const g=x-p*.05;e(t.timber,g-.012,g+.012,.01,.038,d+.095,l-.074),e(t.timberDark,g-.009,g+.009,.037,.048,d+.095,l-.074);const i=x+p*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,d+.05,l-.02),oh(o,e,i-.184,i+.184,d+.05,l-.02,.022,t.timber);for(const c of[d+.26,l-.26])e(t.ironB,x-.054,x+.054,.036,.086,c,c+.047)}}function pp(t,o,e,n,s){const a=r=>{const d=r.map(([c,f,h])=>{const u=(v,b)=>[o.p[0]+o.d[0]*(e+v)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+v)+o.n[1]*b];return[u(f,h),u(-f,h),u(-f,-.008),u(f,-.008)]}),l=t.painted,[p,x,g,i]=d[0];l.quad(i,g,x,p);for(let c=1;c<d.length;c++){const f=d[c-1],h=d[c];for(let u=0;u<3;u++)l.quad(f[u],f[u+1],h[u+1],h[u])}l.quad(...d[d.length-1])};a([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),a([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function mp(t,o,e,n){const s=vo(o),a=o.len;if(a<1.4)return;const r=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=op.some(({box:[i,c,f,h],facing:u})=>r>=i&&r<=f&&d>=c&&d<=h&&u[0]*o.n[0]+u[1]*o.n[1]>.5),p=Math.max(1,Math.floor((a-.6)/2.5)),x=a/p,g=o.H>4.5;for(let i=0;i<p;i++){const c=x*(i+.5),f=ii(o),h=i===0&&f?3.62:3.4,u=sp(o),v=o.kind==="pool"&&tc(o),b=f&&i===0||u||v?Xo([...Object.values(t).map(z=>z.idx),Oe]):void 0,w=e();if(w<.42?(Ko(t,s,c,.95,.85,1.95),e()<.6&&(lo(t,s,c-.46,c-.01,.86,1.94,.008),lo(t,s,c+.01,c+.46,.86,1.94,.008)),Wr(t,s,c,.95,.85,1.95,.26),e()<.5&&Kl(t,s,c+.85,.32)):w<.62?Yu(t,s,c,e()<.5?1:1.4,e):w<.78&&(Ko(t,s,c,.6,1.25,1.85),Wr(t,s,c,.6,1.25,1.85,.12)),o.kind==="pool"&&w<.78&&e()<.6&&!l&&!u){const z=Math.min(1,x*.42);Uu(t,o,c-z,c+z,2.45,1.15)}b&&(b(),v?lp(t,o,s,c):u?ap(t,o,s):up(t,o,s));const M=f||u?Xo([...Object.values(t).map(z=>z.idx),Oe]):void 0;if(g&&o.kind==="pool"&&e()<.5)l?Ko(t,s,c,.85,h,5.45):Ou(t,o,c,3.3,Math.min(1.9,x*.8));else if(g){const z=e();if(z<.55){Ko(t,s,c,.9,3.55,4.85);const k=R2(e)*1.3+.15,m=R2(e)*1.3+.15;W2(t,o,c-.58,.46,3.55,4.85,Math.PI-k,1),W2(t,o,c+.58,.46,3.55,4.85,m,1)}else z<.75?l?Ko(t,s,c,.85,h,5.45):Qu(t,s,c,3.3):z<.85&&(Ko(t,s,c,.9,3.55,4.85),lo(t,s,c-.46,c-.01,3.56,4.84,.06),lo(t,s,c+.01,c+.46,3.56,4.84,.06))}if(M==null||M(),g&&f&&i!==1){const z=i===0?a*39/355:.75,k=h+1.24;Ko(t,s,c,z*2,h,k);for(const m of[-1,1])if(i===0){for(const S of[0,1]){const P=c+m*(S*z/2+.006),A=c+m*((S+1)*z/2-.006);oh(o,s,Math.min(P,A),Math.max(P,A),h+.012,k-.005,.026,t.timberDark)}const y=c+m*z;s(t.timberDark,Math.min(c,y),Math.max(c,y),.056,.071,h+.58,h+.64)}else{const y=c+m*(z+.12),S=y+m*.32;s(t.timberDark,Math.min(y,S),Math.max(y,S),-.005,.012,h,k),lo(t,s,Math.min(y,S),Math.max(y,S),h,k,.012,t.timberDark)}i===2&&pp(t,o,c,h,k)}g&&o.kind==="pool"&&hp(t,o,s,c),i%3===1&&e()<.7&&tp(t,s,Math.min(a-.3,c+x*.5),2.25,n,o)}a>3&&e()<.75&&ci(t,s,.25,o.H),a>7&&e()<.5&&ci(t,s,a-.25,o.H)}function R2(t){return t()}function hi(t,o){const e=vo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ya(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),a=(.55+s)*.4,r=o.H-.06,d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=d(-.05,.55),p=d(o.len+.05,.55),x=d(o.len+.05,-s),g=d(-.05,-s),i=Math.hypot(.55+s,a);t.roof.quadUV([l[0],r,l[1]],[p[0],r,p[1]],[x[0],r+a,x[1]],[g[0],r+a,g[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([p[0],r-.05,p[1]],[l[0],r-.05,l[1]],[g[0],r+a-.05,g[1]],[x[0],r+a-.05,x[1]]),t.soffit.quad([l[0],r-.05,l[1]],[p[0],r-.05,p[1]],[x[0],r+a-.05,x[1]],[g[0],r+a-.05,g[1]]);const c=vo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,r-.13,r-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[f,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let u=.1;u<0;u+=.21){const v=new yo(.036,.04,.05,12,1,!1);v.rotateX(Math.PI/2),v.rotateY(Math.atan2(o.n[0],o.n[1])),v.translate(f+o.d[0]*u-o.n[0]*.028,r+.018,h+o.d[1]*u-o.n[1]*.028),ba.push(v)}}c(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+a),c(t.terra,-.06,o.len+.06,-s-.12,-s+.1,r+a-.02,r+a+.07),c(t.terra,-.06,o.len+.06,-s-.08,-s+.06,r+a+.07,r+a+.12);for(const f of[-.05,o.len+.05]){const h=d(f,.55),u=d(f,-s);t.stucco.quad([h[0],r-.05,h[1]],[u[0],r-.05,u[1]],[u[0],r+a-.03,u[1]],[h[0],r-.03,h[1]]),t.stucco.quad([h[0],r-.03,h[1]],[u[0],r+a-.03,u[1]],[u[0],r-.05,u[1]],[h[0],r-.05,h[1]])}}function Ds(t,o,e,n,s,a,r,d){const l=new fs;l.moveTo(-e,n),l.lineTo(-a,n),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(e,n),l.lineTo(e,s),l.lineTo(-e,s),l.lineTo(-e,n);const p=new Ls(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[x,g]=st(t,o,0),i=new Ve().makeBasis(new tt(t.az,0,-t.ax),new tt(0,1,0),new tt(t.ax,0,t.az));return i.setPosition(x,0,g),p.applyMatrix4(i),p}function Q0(t,o,e,n,s,a,r,d){const[l,p]=st(o,(e+n)/2,(s+a)/2);t.obox(l,p,o.ax,o.az,n-e,a-s,r,d)}function vp(t){const o=new R0,e=new ho;e.name="architecture";const n=new R0,s={stucco:new R0,painted:new R0,glass:new R0,timber:new R0,timberDark:new R0,ironG:new R0,ironB:new R0,terra:new R0,eaveClay:new R0,roof:new R0,lantern:new R0,ceramic:new R0,rubber:new R0,soffit:new R0,pane:new R0,awning:new R0,shutterG:new R0,coir:new R0,hose:new R0},a=[],r=[],d=[],l=[],p=H0(Ue.origin,Ue.along),x=[];Oe=[],ba=[];const g=$u();for(const O of T5)g.push([Go(O)]);g.push([Go(Iu)]);const i=ts.filter(O=>!O.passage||O.passage==="Calle Elena covered walkway").map(O=>[Go(O.ring),...O.holes.map(Go)]);let c=[];try{c=Vc.difference(Vc.union(i[0],...i.slice(1)),...g)}catch(O){console.warn("pilot: clipping failed",O),c=i.map(rt=>rt)}const f=(O,rt)=>{for(const ct of ts)if(Ie(O,rt,ct.ring)){const dt=On(ct.id)/4294967296;return ct.floors>=2?5.75+dt*.5:ct.floors===1?3.15+dt*.3:2.6}return 5.9};for(const O of c){const rt=O[0];if(Math.abs(Io(rt))<1.5)continue;let ct=0,dt=0;for(const Tt of rt)ct+=Tt[0],dt+=Tt[1];ct/=rt.length,dt/=rt.length;let zt=f(ct,dt);if(!Ie(ct,dt,rt)){const Tt=rt[0],Qt=rt[1];zt=f((Tt[0]+Qt[0])/2+.01,(Tt[1]+Qt[1])/2+.01)}s.stucco.seed=On(String(ct.toFixed(1)))%997/997;const at=s0(On(ct.toFixed(1)+"/"+dt.toFixed(1)))()<.62,yt=O.map((Tt,Qt)=>{const Kt=Tt.slice(0,-1),y0=Io(Kt);return(Qt===0?y0>0:y0<0)?Kt:Kt.slice().reverse()}),Vt=yt[0],Ft=Vt.findIndex(Tt=>Rr(Tt,fr[0])),$t=Ft>=0&&[...Ys,fr[3]].every((Tt,Qt)=>Rr(Tt,Vt[(Ft+Qt)%Vt.length]));$t&&cp(s,zt);for(const Tt of yt)for(let Qt=0;Qt<Tt.length;Qt++){const Kt=$t&&Tt===Vt&&(Qt-Ft+Tt.length)%Tt.length<Ys.length,y0=Kt?th:zt,o0=Tt[Qt],Ht=Tt[(Qt+1)%Tt.length],u0=Ht[0]-o0[0],q0=Ht[1]-o0[1],z0=Math.hypot(u0,q0);if(z0<.05)continue;const K0=[u0/z0,q0/z0],F0=[K0[1],-K0[0]],[d0,S0]=k0(no,(o0[0]+Ht[0])/2,(o0[1]+Ht[1])/2),E0=d0>-2&&d0<32&&Math.abs(S0)<12?n:s.stucco,m0=Jl(o0,Ht),L0=mu(o0,Ht,zt),V0=Yl(o0,Ht),B0=Au(o0,Ht);B0?_u(s,{p:o0,d:K0,n:F0,len:z0,H:zt},B0,r):m0?Xu(s,{p:o0,d:K0,n:F0,len:z0,H:zt},m0==="loggia"):!L0&&V0!=="traced"&&E0.quad([Ht[0],-.02,Ht[1]],[o0[0],-.02,o0[1]],[o0[0],y0,o0[1]],[Ht[0],y0,Ht[1]],0,-.02);const mt=(o0[0]+Ht[0])/2+F0[0]*.5,jt=(o0[1]+Ht[1])/2+F0[1]*.5;if(E5(mt,jt))continue;let Ut="back";for(const ne of ln)Ms(ne,mt,jt).d<ne.front+.6&&(Ut="lane");mt>re.x0&&mt<re.x1&&jt>re.z0&&jt<re.z1&&(Ut="pool");{const ne=jt>68?ti:Qc,W0=ne[0]-mt,_0=ne[1]-jt,he=Math.hypot(W0,_0);Ut==="back"&&he<30&&(W0*F0[0]+_0*F0[1])/he>.55&&z0>2.5&&(Ut="pool")}const p0=Lo(To[0],mt,jt,.6)||Lo(To[1],mt,jt,.8)||Lo(To[3],mt,jt,.8);p0&&(Ut="back");const G0=h5(mt,jt)||L0||V0==="traced"?Xo([...Object.values(s).map(ne=>ne.idx),Oe,ba,r]):void 0,ce={p:o0,q:Ht,d:K0,n:F0,len:z0,H:zt,kind:Ut};let ge=.2;{const ne=(o0[0]+Ht[0])/2,W0=(o0[1]+Ht[1])/2;for(;ge<8&&Ie(ne-F0[0]*ge,W0-F0[1]*ge,rt);)ge+=.2}if(Ut==="back"&&!p0&&Tt===yt[0]&&z0>2.4){const ne=(o0[0]+Ht[0])/2+F0[0]*1.6,W0=(o0[1]+Ht[1])/2+F0[1]*1.6;let he=ne>o1.x0-12&&ne<o1.x1+12&&W0>o1.z0-12&&W0<o1.z1+12&&!j2(c,ne,W0);for(const xe of To)Lo(xe,ne,W0,.6)&&(he=!1);he&&Ku(s,ce,s0(On("b"+o0[0].toFixed(2)+","+o0[1].toFixed(2))))}if(np(ce))dp(s,ce),d.push({p:o0,q:Ht,n:F0,top:Math.min(zt,3.2)});else if(Ut==="lane"||Ut==="pool"){const ne=s0(On(o0[0].toFixed(2)+","+o0[1].toFixed(2))),W0=B0||Lc(ce)?Xo([...Object.values(s).map(_0=>_0.idx),Oe,r]):void 0;mp(s,ce,ne,r),W0==null||W0(),Lc(ce)&&(Ko(s,vo(ce),ce.len/2,1.7,As,As+2.19),ip(s,ce)),ne()<.35&&z0>2&&d.push({p:o0,q:Ht,n:F0,top:Math.min(zt,3.2),hidden:!!B0,shadeHost:ii(ce)})}Kt||Tt!==yt[0]||(V0||Lc(ce)||ii(ce)||rp(ce)||tc(ce)?hi(s,ce):at||Ut==="lane"||Ut==="pool"?z0>.8&&Ya(s,ce,ge/2-.05):m0==="loggia"?Zu(s,ce):z0>.3&&hi(s,ce)),G0==null||G0()}if(at&&Math.abs(Io(rt))>28&&Ie(ct,dt,rt)){const Tt=s0(On("ch"+ct.toFixed(1))),Qt=ct+(Tt()-.5)*1.5,Kt=dt+(Tt()-.5)*1.5;Ie(Qt,Kt,rt)&&Ju(s,Qt,Kt,zt-.1,1.7+Tt()*.5)}try{const Tt=$t?fr.slice(0,3).concat([...Vt.slice(Ft),...Vt.slice(0,Ft)].slice(Ys.length)):Vt;s.painted.horizontal(Tt,zt,!0,void 0,yt.slice(1))}catch{}}const h=M0,u=6.15,v=Zo;s.painted.horizontal(Se(h,0,v,-O0-.26,O0+.26),Kn,!1),Q0(s.stucco,h,0,v,-O0-.3,O0+.3,Kn,u);const{risers:b,rampLength:w,rampAcross:M}=Ze.level,z=(O,rt,ct,dt)=>{const zt=Se(h,O,rt,ct,dt);for(let at=0;at<4;at++){const[yt,Vt]=zt[at],[Ft,$t]=zt[(at+1)%4];s.terra.quad([yt,0,Vt],[yt,j0,Vt],[Ft,j0,$t],[Ft,0,$t])}s.terra.horizontal(zt,0,!1)};z(b[2]+.04,v,-O0,M[0]),z(Ze.level.rampLength,v,M[0],O0),z(Le.a0,Le.a1,-Le.hw,Le.hw);const k=j0/b.length;for(let O=0;O<2;O++){const rt=b[O];Q0(s.painted,h,rt,b[O+1],-O0,M[0],0,(O+1)*k-.03),Q0(s.terra,h,rt+.04,b[O+1],-O0,M[0],(O+1)*k-.03,(O+1)*k),Q0(s.painted,h,rt,rt+.04,-O0,M[0],(O+1)*k-.03,(O+1)*k+.004)}Q0(s.painted,h,b[2],b[2]+.04,-O0,M[0],0,j0+.004);{const O=M[0],rt=O0,ct=st(h,0,O),dt=st(h,0,rt),zt=st(h,w,O),at=st(h,w,rt);s.rubber.quad([ct[0],.005,ct[1]],[dt[0],.005,dt[1]],[at[0],j0,at[1]],[zt[0],j0,zt[1]]),s.painted.quad([ct[0],0,ct[1]],[zt[0],0,zt[1]],[zt[0],j0,zt[1]],[ct[0],.005,ct[1]])}const m=[];m.push(Ds(h,-.3,O0+.3,0,u,O0-.05,1.72,.3)),m.push(Ds(h,v-.3,O0+.3,j0-.01,u,1.15,j0+1.42,.32));for(const[O,rt]of[[v-.36,v-.3],[v+.02,v+.08]])for(const ct of[-1,1]){const dt=ct<0?-O0:1.15,zt=ct<0?-1.15:O0;Q0(s.painted,h,O,rt,dt,zt,j0+1.37,j0+1.45),s.painted.horizontal(Se(h,O,rt,dt,zt),j0+1.37,!1)}for(const O of[-1,1])Q0(s.painted,h,v-.36,v+.08,O*1.15-.04,O*1.15+.04,j0+1.37,j0+1.45);for(const O of[-1,1])Q0(s.painted,h,-.36,-.28,O*(O0-.05),O*(O0+.3),1.67,1.75);const y=Le;Q0(s.stucco,h,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const S=(O,rt,ct,dt,zt,at,yt)=>{const Vt=zt>0?Math.min(ct,y.a1-.205):ct;Q0(O,h,rt,Vt,y.hw-zt,y.hw-dt,at,yt),at>0&&O.horizontal(Se(h,rt,Vt,y.hw-zt,y.hw-dt),at,!1)},P=.165;S(s.stucco,y.a0,y.a1+.3,-.3,-P,0,3.4);let A=y.a0;for(const[O,rt,ct,dt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const zt=O-rt,at=O+rt;S(s.stucco,A,zt,-P,0,0,3.4),S(s.terra,zt,at,-P,0,0,j0+.04);const yt=new fs;yt.moveTo(-rt,ct),yt.quadraticCurveTo(0,ct+2*dt,rt,ct),yt.lineTo(rt,3.4),yt.lineTo(-rt,3.4),yt.closePath();const Vt=new Ls(yt,{depth:P,bevelEnabled:!1,curveSegments:16}),[Ft,$t]=st(h,O,y.hw);Vt.applyMatrix4(new Ve().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(Ft,0,$t)),m.push(Vt);for(let Tt=0;Tt<8;Tt++){const Qt=1.38+.084*Tt;S(s.ceramic,O-.04,O+.04,-P,-P+.012,Qt,Qt+.081)}A=at}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,A,12.33,-P,0,0,3.4),S(s.stucco,12.71,y.a1+.3,-P,0,0,3.4),S(s.stucco,12.33,12.71,-P,0,0,.82),S(s.stucco,12.33,12.71,-P,0,2.46,3.4),S(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Wr(s,S,12.52,.38,.85,2.43,.095,!0);const E=Ka.opening/2+Ka.pierWidth/2,_=.075,G=E-Ka.pierWidth/2,T=(G+_)/2,D=j0+2,W=D-j0-.06,q=W/2,j=y.a1;for(const O of[-E,0,E]){const rt=O===0?_:Ka.pierWidth/2;Q0(s.painted,h,j-.13,j+.13,O-rt,O+rt,j0,D),Q0(s.painted,h,j-.17,j+.17,O-rt-.04,O+rt+.04,D-.055,D)}const R=(O,rt,ct,dt,zt,at,yt=h)=>{const Vt=Ft=>{const $t=Math.abs(Ft),Tt=$t<dt?$t/dt:1+($t-dt)/(ct-dt);return zt+at*(.74-.26*Math.cos(Tt*Math.PI))};for(const Ft of[!1,!0]){const $t=new fs,Tt=Ft?.36:.28;$t.moveTo(-ct,Ft?Vt(-ct)-.044:zt);for(let o0=1;o0<=24;o0++){const Ht=ct*(o0/12-1);$t.lineTo(Ht,Ft?Vt(Ht)-.044:zt)}for(let o0=24;o0>=0;o0--){const Ht=ct*(o0/12-1);$t.lineTo(Ht,Vt(Ht)-(Ft?0:.044))}$t.closePath();const Qt=new Ls($t,{depth:Tt,bevelEnabled:!1}),[Kt,y0]=st(yt,O-Tt/2,rt);Qt.applyMatrix4(new Ve().makeBasis(new tt(-yt.cx,0,-yt.cz),new tt(0,1,0),new tt(yt.ax,0,yt.az)).setPosition(Kt,0,y0)),m.push(Qt)}};R(j,0,y.hw,T,D,.16);for(const O of[-1,1]){const rt=O*T,ct=(G-_)/2,dt=rt-.0425,zt=rt+.0425,at=D+.014;Q0(s.ironB,h,j-.151,j-.138,dt,zt,at,at+.08),s.ironB.horizontal(Se(h,j-.151,j-.138,dt,zt),at,!1);const yt=($t,Tt,Qt,Kt)=>Q0(s.ironB,h,j-Tt,j+Tt,rt+$t-Tt,rt+$t+Tt,j0+Qt,j0+Kt);for(const $t of[-1,1]){yt($t*(ct-.02),.019,.05,W);const Tt=$t*(ct-.02)*.63;yt(Tt,.011,.05,q-.042),yt(Tt,.011,q+.042,W);const[Qt,Kt]=st(h,j,rt+Tt),y0=new ps(.045,.01,6,16);y0.rotateY(Math.atan2(-h.cz,h.cx)).translate(Qt,j0+q,Kt),Oe.push(y0),yt($t*(ct-.02)*.31,.009,.05,W);for(const o0 of[-1,1]){const Ht=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([u0,q0])=>{const[z0,K0]=st(h,j,rt+$t*u0);return new tt(z0,j0+q+o0*q0,K0)});Oe.push(new Ps(new Ss(Ht),14,.007,5,!1))}}yt(0,.01,.05,W);const Vt=rt+O*(ct-.02),Ft=rt-O*(ct-.055);Q0(s.ironB,h,j-.041,j+.029,Ft-.05,Ft+.05,j0+q-.15,j0+q+.025);for(const $t of[.17,W-.405]){Q0(s.ironB,h,j-.031,j+.031,Vt-.049,Vt+.049,j0+$t,j0+$t+.045);const[Tt,Qt]=st(h,j-.028,Vt);Oe.push(hn([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Tt,j0+$t-.02,Qt,10))}for(const $t of[.05,W-.045])Q0(s.ironB,h,j-.034,j+.034,rt-ct,rt+ct,j0+$t,j0+$t+.045)}const C=ro,V=j0+2.25;for(const O of[-1,1]){const rt=(zt,at,yt,Vt,Ft,$t,Tt)=>Q0(zt,h,at,yt,O>0?Vt:-Ft,O>0?Ft:-Vt,$t,Tt);rt(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,V),rt(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,V,V+.07),rt(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,j0,j0+.16);const ct=st(h,O>0?C.a0+.4:C.a1-.4,O*C.hw),dt=st(h,O>0?C.a1-.4:C.a0+.4,O*C.hw);d.push({p:ct,q:dt,n:[-h.cx*O,-h.cz*O],top:V+.05});for(let zt=C.a0+.6;zt<C.a1-.4;zt+=.6){const[at,yt]=st(h,zt,O*(C.path+C.hw)/2+O*.05);l.push({x:at,z:yt,nx:h.cx*O,nz:h.cz*O,width:C.hw-C.path-.12,lane:"garden",s:zt})}}for(const O of[-1,1]){const rt=(zt,at,yt,Vt,Ft,$t,Tt)=>Q0(zt,h,at,yt,O>0?Vt:-Ft,O>0?Ft:-Vt,$t,Tt);rt(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),rt(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),rt(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,C.hw,0,6.14),rt(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,C.hw,6.14,6.22),rt(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,V+.07,6.14),rt(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const ct=y.a1-(O>0?.98:1.38),dt=O>0?3.63:3.82;rt(s.timberDark,ct-.44,ct+.44,y.hw-.055,y.hw,dt,5.25);for(let zt=0;zt<2;zt++){const at=ct-.395+.405*zt;rt(s.shutterG,at,at+.385,y.hw-.071,y.hw-.055,dt+.04,5.21)}rt(s.terra,ct-.5,ct+.5,y.hw-.2,y.hw,dt-.065,dt),s.painted.horizontal(Se(h,ct-.5,ct+.5,O*y.hw,O*(y.hw-.2)),dt-.065,!1);for(let zt=-4;zt<=4;zt++)rt(s.ironB,ct+zt*.11-.009,ct+zt*.11+.009,y.hw-.168,y.hw-.15,dt,dt+.88);rt(s.ironB,ct-.46,ct+.46,y.hw-.18,y.hw-.14,dt+.88,dt+.915);for(const zt of[ct-.46,ct+.44])rt(s.ironB,zt,zt+.02,y.hw-.14,y.hw,dt+.88,dt+.915)}{const ct=(dt,zt,at,yt,Vt,Ft)=>Q0(dt,h,27.85-yt,27.85+yt,-.52+zt,-.52+at,Vt,Ft);for(const dt of[-1,1]){const zt=dt*.575;ct(s.painted,Math.min(.99*dt,1.54*dt),Math.max(.99*dt,1.54*dt),.14,0,2.56);for(let at=-3;at<=3;at++){const yt=zt+at*.135;ct(s.ironB,yt-.013,yt+.013,.017,.04,2.3)}for(const at of[.04,2.26])ct(s.ironB,zt-.415,zt+.415,.021,at,at+.04);if(dt<0)for(let at=0;at<6;at++){const yt=zt-.405+at*.135;Q0(s.timber,h,27.85+.028,27.85+.075,-.52+yt,-.52+yt+.133,0,2.3)}}ct(s.painted,-.16,.16,.14,0,2.3),ct(s.painted,-.99,.99,.14,2.3,2.56),R(27.85,-.52,1.27,.575,2.56,.16),Q0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Q0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Y=ts.find(O=>O.id==="6265201UF1366N_part2");if(Y){const[O,rt]=[...Y.ring].sort((o0,Ht)=>k0(h,...o0)[0]-k0(h,...Ht)[0]).slice(0,2).sort((o0,Ht)=>k0(h,...o0)[1]-k0(h,...Ht)[1]),ct=rt[0]-O[0],dt=rt[1]-O[1],zt=Math.hypot(ct,dt),at=zt/2,yt=H0([(O[0]+rt[0])/2,(O[1]+rt[1])/2],[dt,-ct]),Vt=(o0,Ht,u0,q0,z0,K0,F0)=>Q0(o0,yt,Ht,u0,q0,z0,K0,F0),Ft=2.17,$t=1.08,Tt=4.22,Qt=5.7,Kt=6.06,y0=2.2;m.push(Ds(yt,0,at,0,Tt,$t,Ft,.32)),Vt(s.stucco,.32,y0,-at,at,Ft+$t,Kt),s.soffit.horizontal(Se(yt,.32,y0,-$t,$t),Ft+$t,!1),Vt(s.painted,0,.32,-at,at,Qt,Kt),Vt(s.painted,-.035,.32,-.083,.083,Tt,Qt),Vt(s.painted,-.055,0,-at,at,Qt,Qt+.07),Vt(s.painted,-.052,0,-at,at,Tt-.1,Tt),Vt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Vt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Vt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Vt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Vt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const o0 of[-.092,.092])Vt(s.ironB,-.353,-.329,o0-.012,o0+.012,3.51,3.83);for(const o0 of[-1,1]){const Ht=(u0,q0,z0,K0,F0,d0,S0)=>Vt(u0,q0,z0,o0>0?K0:-F0,o0>0?F0:-K0,d0,S0);Ht(s.stucco,.32,y0,$t,at,0,Ft+$t),Ht(s.painted,0,.32,at-.16,at,Tt,Qt),Ht(s.timberDark,.12,.32,.083,at-.16,Tt,Qt);for(let u0=0;u0<3;u0++){const q0=(at-.3)/3,z0=.12+u0*q0;if(u0===2){Ht(s.timberDark,.065,.12,z0,z0+q0-.035,Tt+.06,Qt-.065);for(let K0=0;K0<18;K0++){const F0=Tt+.092+.074*K0;Ht(s.timber,.043,.065,z0+.023,z0+q0-.058,F0,F0+.042)}}else Ht(s.glass,.1,.12,z0,z0+q0-.035,Tt+.06,Qt-.065);u0<2&&Ht(s.timberDark,.085,.1,z0,z0+q0-.035,Tt+.67,Tt+.703)}}for(const o0 of[-1,1]){const Ht=o0<0?-at+.16:.083,u0=o0<0?-.083:at-.16;Vt(s.painted,-.075,.12,Ht,u0,Tt,Tt+.045),s.painted.horizontal(Se(yt,-.075,0,Ht,u0),Tt,!1)}for(let o0=0;o0<16;o0++){const[Ht,u0]=st(yt,-.589,(o0-7.5)*zt/16),q0=new ps(.074,.012,5,9,Math.PI);q0.rotateY(Math.atan2(-yt.cz,yt.cx)).translate(Ht,Kt-.081,u0),ba.push(q0)}Ya(s,{p:rt,d:[-yt.cx,-yt.cz],n:[-yt.ax,-yt.az],len:zt,H:Kt},1.7)}Q0(s.painted,h,C.a1-.032,C.a1+.232,-1.7,C.hw,V,V+.055),z(C.a0,C.a1+.3,-1.7,C.hw),Q0(s.painted,h,C.a1,C.a1+.2,-1.7,C.hw,j0,V),d.push({p:st(h,y.a0+.2,y.hw),q:st(h,y.a1-.2,y.hw),n:[-h.cx,-h.cz],top:3.4}),d.push({p:st(h,y.a1-.2,-y.hw),q:st(h,y.a0+.2,-y.hw),n:[h.cx,h.cz],top:3.4});const N=[],$=[],B=new R0,X=new R0,U=(O,rt,ct,dt)=>{const[zt,at]=st(h,O,rt),yt=new tt(-Math.sign(rt)*h.cx,0,-Math.sign(rt)*h.cz),Vt=new gn().setFromUnitVectors(new tt(0,1,0),yt),Ft=hn([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(Ft.applyQuaternion(Vt).translate(zt,j0+ct,at)),N.push(new Xs(dt,14,10).translate(zt+.045*yt.x,j0+ct,at+.045*yt.z))};for(const{side:O,along:rt,width:ct,height:dt,bays:zt}of Va){const at=(Kt,y0,o0,Ht,u0,q0,z0)=>Q0(Kt,h,y0,o0,O*O0-Math.max(O*Ht,O*u0),O*O0-Math.min(O*Ht,O*u0),j0+q0,j0+z0),yt=rt-ct/2,Vt=rt+ct/2,Ft=6.55,$t=na/2,Tt=zt[0]-$t,Qt=zt[1]+$t;for(const[Kt,y0]of[[0,Tt],[zt[0]+$t,yt-.1],[Vt+.1,zt[1]-$t],[Qt,Ft-.44],[Ft+.44,v]])at(s.painted,Kt,y0,-P1-.06,0,-j0,2.65);at(B,Tt,Qt,-.025,.016,-.04,Sn),at(s.painted,yt-.1,Vt+.1,-.3,0,dt+.08,2.65),s.painted.horizontal(Se(h,yt-.1,Vt+.1,O*O0,O*(O0+.27)),j0+dt+.08,!1),at(s.terra,yt-.1,Vt+.1,-.26,-.025,0,Sn);for(const Kt of zt){const y0=Kt-$t,o0=Kt+$t,Ht=P1,u0=Sn;at(s.terra,y0,o0,-Ht-.04,-.025,0,u0);const q0=new fs;q0.moveTo(-$t,2.1),q0.quadraticCurveTo(0,2.32,$t,2.1),q0.lineTo($t,2.65),q0.lineTo(-$t,2.65),q0.closePath();const z0=new Ls(q0,{depth:Ht+.05,bevelEnabled:!1,curveSegments:18}),[K0,F0]=st(h,Kt,O*O0+Math.min(O,0)*(Ht+.05));z0.applyMatrix4(new Ve().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(K0,j0,F0));const d0=new X0(z0,t.painted);d0.castShadow=d0.receiveShadow=!0,e.add(d0);const S0=O>0&&Kt===zt[1],E0=S0?s.timberDark:s.timber,m0=(L0,V0,B0,mt,jt,Ut,p0)=>at(L0,Kt+V0,Kt+B0,mt-Ht,jt-Ht,u0+Ut,u0+p0);m0(s.timberDark,-$t,$t,-.07,-.015,0,2.14),m0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const L0 of[-1,1])m0(s.timberDark,L0*.438-.023,L0*.438+.023,-.016,.036,0,2.045),m0(E0,L0*.373-.036,L0*.373+.036,.007,.026,.02,1.98);for(const L0 of[.02,.82,1.9])m0(E0,-.34,.34,.007,.026,L0,L0+.08);for(let L0=0;L0<6;L0++){const V0=-.33+L0*.11,B0=E0.seed;for(const[mt,jt]of[[.1,.82],[.9,1.9]])S0&&(E0.seed=-(jt-mt)),m0(E0,V0,V0+.106,.008,.017,mt,jt);E0.seed=B0}m0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const L0 of[-.11,0,.11]){const[V0,B0]=st(h,Kt+L0,O*(O0+Ht-.034));$.push(new yo(.011,.011,.36,10).translate(V0,j0+u0+1.36,B0));for(const p0 of[1.19,1.53]){const[h0,G0]=st(h,Kt+L0,O*(O0+Ht-.023));Oe.push(new Xs(.017,10,6).translate(h0,j0+u0+p0,G0))}const[mt,jt]=st(h,Kt,O*(O0+Ht-.051)),Ut=new gn().setFromUnitVectors(new tt(0,1,0),new tt(h.ax,0,h.az));$.push(new yo(.01,.01,.36,10).applyQuaternion(Ut).translate(mt,j0+u0+1.36+L0,jt))}if(U(Kt-.32,O*(O0+Ht-.025),u0+.86,.03),S0)at(s.terra,Kt-.307,Kt+.307,-.82,-.203,u0,u0+.004);else{at(s.painted,Kt-.37,Kt+.37,-.82,-.14,u0,u0+.004);const L0=(V0,B0)=>{const mt=O*(O0+B0);X.horizontal(Se(h,V0-.035,V0+.035,mt-.035,mt+.035),j0+u0+.006,!0,(jt,Ut)=>{const[p0,h0]=k0(h,jt,Ut);return[.5-O*(p0-V0)/.07,.5+O*(h0-mt)/.07]})};for(let V0=0;V0<10;V0++)L0(Kt+(V0-4.5)*.073,.18);for(const V0 of[-1,1])for(let B0=1;B0<=8;B0++)L0(Kt+V0*.3285,.18+B0*.073)}at(s.coir,Kt-.29,Kt+.29,-.81,-.22,u0+.004,u0+.019),at(s.painted,y0,y0+.022,-.46,-.38,1.16,1.25)}at(s.timberDark,yt-.1,Vt+.1,-.25,-.19,Sn,dt+.08);for(const Kt of[yt-.1,Vt])at(s.timberDark,Kt,Kt+.1,-.19,-.135,Sn,dt),at(s.timber,Kt+.016,Kt+.084,-.135,-.128,Sn,dt);at(s.timberDark,yt-.1,Vt+.1,-.19,-.135,dt,dt+.08),at(s.timber,yt-.084,Vt+.084,-.135,-.128,dt,dt+.064);for(const Kt of[yt,rt]){const y0=Kt+ct/2;at(s.timberDark,Kt+.004,y0-.004,-.19,-.16,Sn+.004,dt);for(const[o0,Ht]of[[.12,.79],[.9,dt-.1]]){const u0=(z0,K0)=>{const F0=Kt+.06+z0,d0=y0-.06-z0,S0=o0+z0,E0=Ht-z0,m0=(V0,B0)=>{const[mt,jt]=st(h,V0,O*(O0+K0));return[mt,j0+B0,jt]},L0=[m0(F0,S0),m0(d0,S0),m0(d0,E0),m0(F0,E0)];return O===1?L0.reverse():L0};let q0=u0(0,.16);for(const[z0,K0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const F0=u0(z0,K0);for(let d0=0;d0<4;++d0){const S0=(d0+1)%4;(z0===.028||z0===.037?s.timber:s.timberDark).quad(q0[d0],q0[S0],F0[S0],F0[d0])}q0=F0}s.timber.quad(q0[0],q0[1],q0[2],q0[3],Kt,o0)}}for(const Kt of[-.042,.042])for(const y0 of[.24,.85,1.81]){const[o0,Ht]=st(h,rt+Kt,O*(O0+.154));N.push(hn([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],o0,j0+y0-.03,Ht,10))}U(rt+O*(ct/2-.042),O*(O0+.16),.85,.021),at(s.painted,Ft-.44,Ft+.44,-.3,0,0,.97),at(s.painted,Ft-.44,Ft+.44,-.3,0,2.08,2.65),s.painted.horizontal(Se(h,Ft-.44,Ft+.44,O*O0,O*(O0+.17)),j0+2.08,!1),at(s.terra,Ft-.46,Ft+.46,-.25,.065,.96,1),s.terra.horizontal(Se(h,Ft-.46,Ft+.46,O*O0,O*(O0-.065)),j0+.96,!1),at(s.timberDark,Ft-.44,Ft+.44,-.25,-.17,1,2.08),lo(s,at,Ft-.44,Ft,1,2.08,-.16,s.timberDark),lo(s,at,Ft,Ft+.44,1,2.08,-.16,s.timberDark),at(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Kt of[5.575,5.876])at(s.painted,Kt,Kt+.029,0,.019,.17,.45);for(const Kt of[.17,.422])at(s.painted,5.604,5.876,0,.019,Kt,Kt+.028);for(let Kt=0;Kt<10;Kt++){const y0=.198+.0224*Kt;at(s.painted,5.604,5.876,.004,.014,y0,y0+.019)}}const lt=new X0(Jn($),t.ironGreen);lt.name="elena-door-grilles",lt.castShadow=lt.receiveShadow=!0,e.add(lt);const it=new X0(Jn(N),t.brass);it.name="elena-brass-knobs",e.add(it);const Pt=Ze.signs[0],[Ct,Nt]=st(h,Math.min(Pt.along,w-Pt.width/2-.05),O0);x.push({x:Ct,z:Nt,y:j0+Pt.up,nx:-h.cx,nz:-h.cz,text:Pt.text.join(" "),w:Pt.width});const a0=Ze.hatch;Q0(s.painted,h,a0.along-a0.width/2,a0.along+a0.width/2,O0-.025,O0,a0.up-a0.height/2,a0.up+a0.height/2);const kt=new R0;Cc(s,h,Ze.lantern.along,Kn,kt);const[r0,b0]=st(h,Ze.lantern.along,0),Xt=new X0(hn([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],r0,Kn-.386,b0,16),t.ceramicWhite);Xt.name="elena-unlit-globe",e.add(Xt);{const O=st(h,-.3,O0+.3),rt=st(h,-.3,-O0-.3),ct=rt[0]-O[0],dt=rt[1]-O[1],zt=Math.hypot(ct,dt),at=[ct/zt,dt/zt];Ya(s,{p:O,d:at,n:[at[1],-at[0]],len:zt,H:u})}{const O=co.gateway,rt=O.opening[1],ct=O.thickness/2,dt=new fs;dt.moveTo(-rt-.16,0),dt.lineTo(-rt,0),dt.lineTo(-rt,O.archSpring),dt.absellipse(0,O.archSpring,rt,O.archCrown-O.archSpring,Math.PI,0,!0,0),dt.lineTo(rt,0),dt.lineTo(rt+.16,0),dt.lineTo(rt+.16,O.top-.13),dt.quadraticCurveTo(0,O.top+.13,-rt-.16,O.top-.13);const zt=new Ls(dt,{depth:O.thickness,bevelEnabled:!1,curveSegments:24});zt.rotateY(Math.atan2(_e.ax,_e.az));const[at,yt]=st(_e,-ct,0);zt.translate(at,0,yt),m.push(zt);const Vt=new fs,Ft=O.top-.13;Vt.moveTo(-.98,Ft-.02),Vt.quadraticCurveTo(0,Ft+.27,.98,Ft-.02),Vt.lineTo(.98,Ft+.065),Vt.quadraticCurveTo(0,Ft+.355,-.98,Ft+.065);const $t=new Ls(Vt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Tt,Qt]=st(_e,-.21,0);$t.rotateY(Math.atan2(_e.ax,_e.az)).translate(Tt,0,Qt),m.push($t);for(const[d0,S0,E0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const m0=E0/2;Q0(s.ironB,_e,d0-m0,d0+m0,S0-m0,S0+m0,0,.004),Q0(s.rubber,_e,d0-m0+.011,d0+m0-.011,S0-m0+.011,S0+m0-.011,.004,.007),Q0(s.ironB,_e,d0-.016,d0+.016,S0-.04,S0+.04,.007,.009)}for(const d0 of O.points){const S0=k0(_e,d0[0],d0[1])[1],E0=Math.sign(S0),m0=(h0,G0,ce,ge,ne,W0,_0)=>Q0(h0,_e,G0,ce,Math.min(ge*E0,ne*E0),Math.max(ge*E0,ne*E0),W0,_0);m0(s.stucco,-ct,ct,rt+.15,Math.abs(S0),0,O.height),m0(s.painted,-ct-.025,ct+.025,rt+.14,Math.abs(S0),1.99,2.06);for(let h0=0;h0<=8;h0++){const G0=-.9+.091*h0,ce=h0===0||h0===8?.018:.009;m0(s.ironG,G0-ce,G0+ce,rt-.044,rt-.016,.045,1.99)}for(const h0 of[.045,.26,1.01,1.78,1.96])m0(s.ironG,-.92,-.15,rt-.05,rt,h0,h0+.032);for(const h0 of[.23,1.54])m0(s.ironB,-.22,-.1,rt-.06,rt+.04,h0,h0+.07);const[L0,V0]=st(_e,.16,E0*1.01),[B0,mt]=st(_e,.16,E0*2.38);if(d.push({p:[L0,V0],q:[B0,mt],n:[-_e.ax,-_e.az],top:2.42,base:1.65}),E0<0){const h0=co.walls.find(We=>We.id==="elena-north-patio-east"),G0=h0.doors[0],{from:ce,to:ge}=co.lane,ne=H0([_e.ox,_e.oz],[ge[0]-ce[0],ge[1]-ce[1]]),W0=k0(ne,G0.at[0],G0.at[1])[0],_0=.87,he=_0+h0.thickness,xe=8.75,be=G0.width+.18,Te=W0-be/2,ve=(We,ye,je,wo,fo,fn,nn)=>Q0(We,ne,ye,je,-fo,-wo,fn,nn);ve(s.stucco,.12,xe,_0,he,-.012,h0.height),ve(s.painted,.12,xe,_0-.012,he+.014,h0.height,h0.height+.045),s.painted.horizontal(Se(ne,.12,xe,-_0,.012-_0),h0.height,!1),ve(o,.14,xe,.748,_0+.01,-.005,.003);for(const We of[W0-be,W0]){const ye=We-G0.width/2,je=We+G0.width/2;ve(s.timberDark,ye,je,_0-.014,_0+.012,0,G0.height);for(let fo=0;fo<9;fo++){const fn=ye+fo*G0.width/9;ve(s.timberDark,fn+.002,fn+G0.width/9-.002,_0-.023,_0-.014,.018,G0.height)}for(const fo of[ye,je-.055])ve(s.timberDark,fo,fo+.055,_0-.036,_0-.023,.008,G0.height);for(const fo of[.015,.74,G0.height-.065])ve(s.timberDark,ye+.055,je-.055,_0-.036,_0-.023,fo,fo+.058);const wo=We<Te?ye+.08:je-.08;ve(s.ironB,wo-.015,wo+.015,_0-.068,_0-.022,.916,.95),ve(s.ironB,wo-.028,wo+.028,_0-.095,_0-.066,.905,.961)}for(const We of[Te-be,Te,Te+be])ve(s.painted,We-.09,We+.09,_0-.082,_0+.02,0,h0.height+.065);ve(s.painted,Te-be-.09,Te+be+.09,_0-.079,_0+.03,G0.height,h0.height+.065),s.painted.horizontal(Se(ne,Te-be-.09,Te+be+.09,-_0,.079-_0),G0.height,!1);const go=H0(st(ne,Te,-.915),[ne.cx,ne.cz]);R(0,0,be+.14,be/2,h0.height+.045,.17,go);continue}const jt=1.36,Ut=2.55,p0=1.62;m0(s.painted,.13,8.75,jt,jt+.18,0,2.78),m0(s.painted,.13,8.75,jt-.025,jt+.205,1.87,1.94),m0(s.timberDark,Ut,Ut+p0,jt-.03,jt,.62,2.02);for(let h0=0;h0<28;h0++)m0(s.timber,Ut,Ut+p0,jt-.045,jt-.03,.63+h0*.049,.67+h0*.049);m0(s.painted,Ut-.065,Ut+p0+.065,jt-.22,jt,.51,.6),m0(s.terra,Ut-.08,Ut+p0+.08,jt-.24,jt,.6,.635);for(let h0=0;h0<=12;h0++){const G0=Ut+p0*h0/12;m0(s.ironG,G0-.011,G0+.011,jt-.212,jt-.19,.63,2.07)}for(const h0 of[.7,1.46,2.04]){m0(s.ironG,Ut,Ut+p0,jt-.22,jt-.18,h0,h0+.028);for(const G0 of[Ut,Ut+p0])m0(s.ironG,G0-.012,G0+.012,jt-.2,jt,h0,h0+.028)}for(const h0 of[1.3,2.2,4.7,5.6,6.5,7.4])m0(s.painted,h0-.4,h0+.4,.79,jt,0,.31),m0(s.coir,h0-.36,h0+.36,.84,jt-.05,.31,.32)}const Kt=mr.walls.find(d0=>d0.id==="elena-north-corner-patio-wall");for(let d0=0;d0<2;d0++){const S0=Kt.points[d0],E0=Kt.points[d0+1],m0=Math.hypot(E0[0]-S0[0],E0[1]-S0[1]),L0=[(E0[0]-S0[0])/m0,(E0[1]-S0[1])/m0],V0=[L0[1],-L0[0]],B0={p:S0,d:L0,n:V0,H:Kt.height},mt=vo(B0);mt(s.stucco,d0===1?.012:-.12,m0,-Kt.thickness,0,0,Kt.height),mt(s.painted,-.14,m0+.14,-Kt.thickness-.03,.04,Kt.height,Kt.height+.065);const jt=(Ut,p0=0)=>[S0[0]+Ut*L0[0]+p0*V0[0],S0[1]+Ut*L0[1]+p0*V0[1]];if(d0)ep(s,B0,e,t,r,ar.lamp.out+Kt.thickness/2);else{const{centre:Ut,y:p0,tileW:h0,words:G0,gap:ce}=ar.sign,[ge,ne]=jt(Ut-.04);x.push({x:ge,z:ne,y:p0,nx:V0[0],nz:V0[1],text:G0.join(" "),w:G0.join("").length*h0+2*ce});const W0=Kt.doors[0],_0=Math.hypot(W0.at[0]-S0[0],W0.at[1]-S0[1]);for(let he=0;he<10;he++){const xe=_0+W0.width*(he/10-.5);mt(s.timberDark,xe,xe+W0.width/10-.003,0,.046,0,W0.height)}mt(s.ironB,_0-.07,_0-.035,.04,.1,1.07,1.14)}for(const Ut of ar.climbers.filter(p0=>p0.segment===d0))d.push({p:jt(Ut.from),q:jt(Ut.to),n:V0,top:Ut.base+Ut.height-.17,base:Ut.base,stemAt:d0===0?.36:void 0})}const y0=Ue.doorWidth/2;Q0(s.painted,p,-2.5/2,Ue.wallWidth/2,-.09,.09,0,Ue.wallHeight+Ue.rise);const o0=s.painted.seed,Ht=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const d0 of Ue.steps){Q0(s.painted,p,-d0.width/2,d0.width/2,d0.front,d0.back,0,d0.top-.02),Q0(s.painted,p,-d0.width/2+.001,d0.width/2-.001,d0.front+.002,d0.back-.001,d0.top-.02,d0.top-.003);for(let S0=0;S0<6;S0++){const E0=d0.width*(S0/6-.5);Q0(s.terra,p,E0,E0+d0.width/6-.004,d0.front,d0.back-.004,d0.top-.02,d0.top)}}s.painted.seed=o0,s.terra.seed=Ht;{const{height:d0,ring:S0}=Ue.bed,[E0,m0]=Ue.steps,[L0,V0]=k0(p,S0[0][0],S0[0][1]),[B0,mt]=k0(p,...st(ae,0,.92)),jt=m0.width/2,Ut=E0.width/2+.14,p0=-.18/2,h0=(W0,_0)=>st(p,W0,_0),G0=[h0(jt,p0),h0(jt,m0.back),h0(jt,E0.back),h0(Ut-.003,E0.back),h0(Ut-.003,mt-.003),h0(B0,mt-.003),h0(B0,p0)],ce=(W0,_0,he)=>s.painted.quad([_0[0],he,_0[1]],[W0[0],he,W0[1]],[W0[0],d0,W0[1]],[_0[0],d0,_0[1]]);ce(G0[1],G0[2],m0.top-.02);for(let W0=2;W0<G0.length-1;W0++)ce(G0[W0],G0[W0+1],W0===2?E0.top-.02:-.012);const ge=d0-.06,ne=[h0(Ut+.035,V0+.105),h0(Ut+.035,E0.back+.035),h0(L0+.014,E0.back+.035),h0(L0+.014,p0-.11),h0(B0-.06,p0-.11),h0(B0-.06,V0+.105)];s.painted.horizontal(G0,d0,!0,void 0,[ne]);for(let W0=0;W0<ne.length;W0++)ce(ne[W0],ne[(W0+1)%ne.length],ge);s.coir.horizontal(ne,ge)}{const{ring:d0,height:S0}=Ue.eastPlanter,[,,[E0],[,m0],[L0]]=d0.map(([W0,_0])=>k0(p,W0,_0)),[V0,B0,mt]=Ue.steps,jt=-B0.width/2,Ut=-.18/2,p0=(W0,_0)=>st(p,W0,_0),h0=L0+.12,G0=[p0(jt,Ut),p0(jt,mt.front),p0(jt,B0.back-.004),p0(jt,V0.back),p0(-V0.width/2,V0.back),p0(E0,V0.back),p0(E0,m0+.03),p0(E0-.009,m0+.009),p0(E0-.03,m0),p0(h0,m0),p0(h0,-1.119),p0(L0-.018,-1.119),p0(L0-.018,Ut),p0(-2.5/2,Ut)],ce=(W0,_0,he)=>{for(let xe=0;xe<he;xe++){const[be,Te]=W0[xe],[ve,go]=W0[(xe+1)%W0.length],We=_0[xe]??-.012;We>=S0||s.painted.quad([be,We,Te],[ve,We,go],[ve,S0,go],[be,S0,Te])}};ce(G0,[mt.top,B0.top-.02,B0.top,V0.top-.02],G0.length-1);const ge=[p0(L0+.1,m0+.12),p0(E0,m0+.12),p0(E0,Ut-.09),p0(L0+.1,Ut-.09)];s.painted.horizontal(G0,S0,!0,void 0,[ge]);const ne=S0-.065;ce(ge,ge.map(()=>ne),ge.length),s.coir.horizontal(ge,ne)}{const d0=Ue.rise,S0=d0+Ue.doorHeight,E0=y0-.054,m0=E0-.077,L0=s.timberDark,V0=L0.seed,B0=(W0,_0,he)=>{const[xe,be]=st(p,W0,_0);return[xe,he,be]},mt=[[d0+.009,d0+.124],[d0+.67,d0+.819],[S0-.168,S0-.079]];Q0(L0,p,-y0,y0,-.098,-.086,d0,S0);for(const[W0,_0]of[[mt[0][1],mt[1][0]],[mt[1][1],mt[2][0]]]){const he=_0-W0,xe=j0+Sn+.1;L0.seed=-he;for(let be=0;be<4;be++){const Te=m0*(be*.5-1),ve=Te+m0*.5,go=(ye,je)=>[be%2?.106-ye:ye,xe+(be<2?je:he-je)],We=(ye,je,wo,fo,fn,nn)=>L0.quadUV(B0(ye,je,W0),B0(ye,je,_0),B0(fo,fn,_0),B0(fo,fn,W0),go(wo,0),go(wo,he),go(nn,he),go(nn,0));We(Te,-.098,0,Te+.005,-.108,.003),We(Te+.005,-.108,.003,ve-.005,-.108,.103),We(ve-.005,-.108,.103,ve,-.098,.106)}}L0.seed=V0;for(const W0 of[-1,1]){const _0=(he,xe,be,Te)=>Q0(L0,p,W0>0?he:-xe,W0>0?xe:-he,be,-.097,d0,Te);_0(m0,E0,-.13,S0-.079),_0(E0+.009,y0,-.125,S0-.046),_0(E0+.017,E0+.032,-.142,S0-.061)}Q0(L0,p,-y0,y0,-.125,-.097,S0-.046,S0),Q0(L0,p,-E0-.032,E0+.032,-.142,-.097,S0-.061,S0-.046),L0.horizontal(Se(p,-E0-.032,E0+.032,-.142,-.098),S0-.061,!1);for(const[W0,_0]of mt){const he=(xe,be,Te,ve)=>L0.quadUV(B0(-m0,be,xe),B0(-m0,ve,Te),B0(m0,ve,Te),B0(m0,be,xe),[xe,0],[Te,0],[Te,2*m0],[xe,2*m0]);he(W0,-.098,W0,-.124),he(W0,-.124,W0+.007,-.13),he(W0+.007,-.13,_0-.007,-.13),he(_0-.007,-.13,_0,-.124),he(_0,-.124,_0,-.098)}const jt=-E0+.041,Ut=d0+.81;Q0(s.ironB,p,jt-.017,jt+.017,-.141,-.128,Ut-.126,Ut+.058),Q0(s.ironB,p,jt-.009,jt+.009,-.18,-.139,Ut-.009,Ut+.009),Q0(s.ironB,p,jt-.012,jt+.079,-.184,-.17,Ut-.009,Ut+.009);const[p0,h0]=st(p,jt+.049,-.129),G0=new tt(-p.cx,0,-p.cz),ce=new gn().setFromUnitVectors(new tt(0,1,0),G0),ge=hn([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Oe.push(ge.applyQuaternion(ce).translate(p0,Ut-.091,h0));for(const W0 of[-y0-Ue.frame.width,y0])Q0(s.painted,p,W0,W0+Ue.frame.width,-.15,.1,0,2.36);Q0(s.painted,p,-y0,y0,-.15,.1,S0,2.36),s.painted.horizontal(Se(p,-y0,y0,-.15,-.125),S0,!1);const ne=(W0,_0,he,xe,be)=>{const Te=go=>{const We=W0*(go/8-1),ye=.0275*(1+Math.cos(Math.PI*We/W0)),je=(wo,fo)=>{const[fn,nn]=st(p,We,wo);return[fn,fo+ye,nn]};return[je(_0-.06,xe),je(-_0,xe),je(-_0,he),je(_0-.06,he)]};let ve=Te(0);s.painted.quad(ve[0],ve[1],ve[2],ve[3]);for(let go=1;go<=16;go++){const We=Te(go);for(let ye=be?0:1;ye<4;ye++){const je=(ye+1)%4;s.painted.quad(ve[ye],We[ye],We[je],ve[je])}ve=We}s.painted.quad(ve[3],ve[2],ve[1],ve[0])};ne(Ue.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ne(Ue.frame.copingHalfWidth,.205,2.34,2.395,!0)}const u0=mr.walls.find(d0=>d0.id==="cervantes-north-garden-wall-west"),[q0,z0]=u0.points,K0=H0(z0,[q0[0]-z0[0],q0[1]-z0[1]]),F0=Math.hypot(q0[0]-z0[0],q0[1]-z0[1]);Q0(s.painted,K0,0,F0,-.11,.11,0,u0.height+le),Q0(s.painted,K0,0,F0,-.14,.14,u0.height+le,u0.height+le+.065);for(const d0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])d.push({p:st(K0,d0,-.13),q:st(K0,d0+2.12,-.13),n:[-K0.cx,-K0.cz],top:2.75,base:1.25});for(const d0 of[-.535,-.175])Q0(s.ironB,ae,-1.015,-.665,d0-.175,d0+.175,0,.004),Q0(o,ae,-1.004,-.676,d0-.164,d0+.164,.004,.006);Eo.forEach((d0,S0)=>{const E0=le*(S0+1)/Eo.length,[m0,L0,V0,B0]=Se(ae,d0,Eo[S0+1]??zo,.02,.78),mt=(jt,Ut,p0=0)=>s.painted.quad([jt[0],p0,jt[1]],[Ut[0],p0,Ut[1]],[Ut[0],E0,Ut[1]],[jt[0],E0,jt[1]],0,p0);mt(L0,m0),mt(B0,V0),mt(m0,B0,le*S0/Eo.length),S0===Eo.length-1&&mt(V0,L0),Q0(o,ae,d0-.016,d0+.095,.01,.78,E0-.043,E0+.004)})}zu(s,t,e,x,d);const _t=Xe,P0=6.05;Q0(s.stucco,_t,cn,$o,-ze-.3,-ze,0,P0),Q0(s.stucco,_t,cn,$o,ze,ze+.3,0,P0),Q0(s.painted,_t,cn,$o,-ze,ze,pn,pn+.25),Q0(s.stucco,_t,cn,$o,-ze-.3,ze+.3,P0-.2,P0),s.soffit.horizontal(Se(_t,cn,$o,-ze,ze),pn,!1),m.push(Ds(_t,cn-.3,ze+.3,0,P0,ze-.1,le+1.48,.3)),m.push(Ds(_t,$o-.3,ze+.3,0,P0,1.1,le+1.73,.3));{const[O,rt]=st(_t,3.4,0);Cc(s,_t,3.4,pn),a.push({x:O,y:pn-.39,z:rt}),r.push({x:O,y:pn-.39,z:rt,hanging:!0});const ct=st(_t,cn-.3,-ze-.3),dt=st(_t,cn-.3,ze+.3),zt=dt[0]-ct[0],at=dt[1]-ct[1],yt=Math.hypot(zt,at),Vt=[zt/yt,at/yt];Ya(s,{p:ct,d:Vt,n:[-_t.ax,-_t.az],len:yt,H:P0});const Ft=st(_t,1.68,ze-.01);x.push({x:Ft[0],y:le+1.74,z:Ft[1],nx:-_t.cx,nz:-_t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const $t of[-1,1]){const Tt=(Qt,Kt,y0,o0,Ht,u0,q0)=>Q0(Qt,_t,Kt,y0,$t*ze-Math.max($t*o0,$t*Ht),$t*ze-Math.min($t*o0,$t*Ht),le+u0,le+q0);Tt(s.painted,cn,7.1,0,.045,0,.14),Tt(s.timberDark,2.24,3.96,0,.084,0,2.3),Tt(s.painted,2.18,4.02,0,.26,0,.095),Tt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Qt of[2.33,3.11]){Tt(s.timber,Qt,Qt+.76,.084,.11,.11,2.22);for(const[Kt,y0]of[[.2,.86],[.97,2.13]])Tt(s.timberDark,Qt+.08,Qt+.68,.11,.132,Kt,y0),Tt(s.timber,Qt+.11,Qt+.65,.132,.145,Kt+.035,y0-.035)}for(const Qt of[3.02,3.16])Tt(s.ironB,Qt,Qt+.034,.11,.19,.92,.98);Tt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Qt=0;Qt<18;Qt++)Tt(s.timber,5.16,5.88,.035,.056,1.04+.055*Qt,1.08+.055*Qt);Tt(s.terra,5.08,5.96,0,.13,.96,1)}}{const O=ln.find(Qt=>Qt.id==="miguel-inner"),rt=O.pts[O.pts.length-2],ct=O.pts[O.pts.length-1],dt=H0(rt,[ct[0]-rt[0],ct[1]-rt[1]]),zt=Math.hypot(ct[0]-rt[0],ct[1]-rt[1]);m.push(Ds(dt,zt-.6,2.6,0,3.6,.85,le+2,.35));for(const Qt of[-1,1]){const Kt=(Ht,u0,q0,z0,K0,F0,d0)=>Q0(Ht,Ce,u0,q0,Qt>0?z0:-K0,Qt>0?K0:-z0,le+F0,le+d0);Kt(s.painted,-.36,Vo-.94,1.27,1.55,0,3.4),Kt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ht of[1.14,1.85]){for(const[u0,q0]of[[.12,.84],[.95,2.15]])Kt(s.timber,Ht,Ht+.65,1.18,1.2,u0,q0);Kt(s.ironB,Ht+.53,Ht+.58,1.13,1.19,.89,.95)}Kt(s.painted,1.03,2.63,1.03,1.265,0,.08);const y0=st(Ce,Vo-1,Qt*.54),o0=st(Ce,Vo-1,Qt*1.7);d.push({p:y0,q:o0,n:[-Ce.ax,-Ce.az],top:3.28,base:2.48})}s.soffit.horizontal(Se(Ce,-.35,Vo,-1.27,1.27),pn,!1),Q0(s.painted,Ce,-.35,Vo,-1.4,1.4,pn,pn+.24);for(const Qt of[2.55,7.35])Cc(s,Ce,Qt,pn);for(const Qt of[-1,1]){const Kt=1.27*Qt,y0=Math.min(Kt,Kt-Qt*.05),o0=Math.max(Kt,Kt-Qt*.05);Q0(s.timberDark,Ce,6.35,7.26,y0,o0,le,le+2.14);for(let Ht=0;Ht<3;Ht++)Q0(s.timber,Ce,6.43,7.18,y0-.02,o0+.02,le+.16+Ht*.63,le+.71+Ht*.63)}m.push(Ds(Ce,Vo-1.18,1.55,0,4,1.05,le+1.68,.24));const at=st(dt,zt-.6,2.6),yt=st(dt,zt-.6,-2.6),Vt=yt[0]-at[0],Ft=yt[1]-at[1],$t=Math.hypot(Vt,Ft),Tt=[Vt/$t,Ft/$t];Ya(s,{p:at,d:Tt,n:[Tt[1],-Tt[0]],len:$t,H:3.6})}const c0=(O,rt)=>{const[ct,dt]=k0(ae,O,rt);return ct>-.95&&ct<4.3&&dt<0},Zt=(O,rt)=>j2(c,O,rt),v0=(O,rt)=>Lo(To[1],O,rt,.35)||Lo(To[2],O,rt,.35)||Lo(To[3],O,rt,.35)||Lo(To[0],O,rt,.1);for(const O of ln){let rt=0;for(let ct=0;ct+1<O.pts.length;ct++){const dt=O.pts[ct],zt=O.pts[ct+1],at=Math.hypot(zt[0]-dt[0],zt[1]-dt[1]),yt=[(zt[0]-dt[0])/at,(zt[1]-dt[1])/at];for(const Vt of[-1,1]){const Ft=[-yt[1]*Vt,yt[0]*Vt],$t=.3;let Tt=null,Qt=null;const Kt=o0=>{if(Tt===null)return;const Ht=Tt,u0=o0,q0=dt[0]+yt[0]*((Ht+u0)/2)+Ft[0]*(O.hw+.06),z0=dt[1]+yt[1]*((Ht+u0)/2)+Ft[1]*(O.hw+.06),K0=Ti(q0,z0);if(O.id==="cervantes"&&Vt>0&&(ct===2||ct===1&&Ht>at-1.3)){Tt=null;return}if(O.id==="cervantes"&&ct===1&&Vt<0&&Math.abs(u0-12.6)<.01&&Ht<11.28){const F0=(Ut,p0,h0)=>[dt[0]+yt[0]*Ut+Ft[0]*p0,h0,dt[1]+yt[1]*Ut+Ft[1]*p0],d0=[[Ht,.75,.87,K0+.2],[11.28,.75,.87,K0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ut,p0,h0,G0])=>[F0(Ut,p0,0),F0(Ut,h0,0),F0(Ut,p0,G0),F0(Ut,h0,G0)]),[S0,E0,m0,L0]=d0[0];s.painted.quad(E0,S0,m0,L0);for(let Ut=1;Ut<d0.length;Ut++){const[p0,h0,G0,ce]=d0[Ut-1],[ge,ne,W0,_0]=d0[Ut];s.painted.quad(p0,ge,W0,G0),s.painted.quad(ne,h0,ce,_0),s.painted.quad(ce,G0,W0,_0)}const[V0,B0,mt,jt]=d0[d0.length-1];s.painted.quad(V0,B0,jt,mt),Tt=null;return}if(O.id==="cervantes"&&ct===2){const F0=(S0,E0,m0)=>[dt[0]+yt[0]*S0+Ft[0]*E0,m0,dt[1]+yt[1]*S0+Ft[1]*E0],d0=[Ht,...Ht<zo&&u0>zo?[zo]:[],u0];for(let S0=1;S0<d0.length;S0++){const E0=d0[S0-1],m0=d0[S0],L0=.18+le*Math.min(1,E0/zo),V0=.18+le*Math.min(1,m0/zo),B0=Vt>0?.75:.87,mt=1.62-B0;s.painted.quad(F0(E0,B0,L0),F0(E0,mt,L0),F0(m0,mt,V0),F0(m0,B0,V0)),s.painted.quad(F0(E0,B0,0),F0(E0,B0,L0),F0(m0,B0,V0),F0(m0,B0,0)),s.painted.quad(F0(m0,mt,0),F0(m0,mt,V0),F0(E0,mt,L0),F0(E0,mt,0))}Tt=null;return}s.painted.obox(q0,z0,yt[0],yt[1],u0-Ht,.12,0,K0+.2),Tt=null},y0=o0=>{if(Qt===null)return;const Ht=Qt,u0=o0;if(u0-Ht>.5){const q0=O.front+.13,z0=dt[0]+yt[0]*((Ht+u0)/2)+Ft[0]*q0,K0=dt[1]+yt[1]*((Ht+u0)/2)+Ft[1]*q0,F0=ct===2&&Vt<0&&Math.abs(Ht-4.2)<.01&&u0===at,d0=O.id==="cervantes"&&(F0||Uc(z0,K0))?Xo([s.stucco.idx,s.painted.idx]):void 0,S0=1.85;s.stucco.obox(z0,K0,yt[0],yt[1],u0-Ht,.26,-.02,S0),s.painted.obox(z0,K0,yt[0],yt[1],u0-Ht+.02,.32,S0,S0+.06),s.painted.obox(z0,K0,yt[0],yt[1],u0-Ht,.2,S0+.06,S0+.12),d0==null||d0();const E0=[dt[0]+yt[0]*Ht+Ft[0]*O.front,dt[1]+yt[1]*Ht+Ft[1]*O.front],m0=[dt[0]+yt[0]*u0+Ft[0]*O.front,dt[1]+yt[1]*u0+Ft[1]*O.front];d.push({p:E0,q:m0,n:[-Ft[0],-Ft[1]],top:S0+.1})}Qt=null};for(let o0=0;o0<at;o0+=$t){const Ht=o0+$t/2,u0=dt[0]+yt[0]*Ht+Ft[0]*(O.hw+.06),q0=dt[1]+yt[1]*Ht+Ft[1]*(O.hw+.06);let z0=!Zt(u0,q0)&&!v0(u0,q0);for(const G0 of ln)G0!==O&&Ms(G0,u0,q0).d<G0.hw+.1&&(z0=!1);for(const G0 of To)Lo(G0,u0,q0,.05)&&(z0=!1);u0>re.x0&&u0<re.x1&&q0>re.z0&&q0<re.z1&&(z0=!1);const K0=O.id==="pool-link"||O.id==="elena-north"&&Ht<bl+8.8,F0=O.id==="cervantes"&&Vt>0&&Math.abs(k0(p,u0,q0)[0])<.72,d0=O===Ml||O===Ir&&(rt+Ht>27.4||rt+Ht<(Vt>0?18.6:10)),S0=O.id==="cervantes"&&Vt<0&&c0(u0,q0);(F0||K0||d0||S0)&&(z0=!1);const E0=O.id==="cervantes"&&Uc(u0,q0);z0&&!E0&&Tt===null&&(Tt=o0),(!z0||E0)&&Kt(o0);const m0=dt[0]+yt[0]*Ht+Ft[0]*(O.front+.15),L0=dt[1]+yt[1]*Ht+Ft[1]*(O.front+.15);let V0=!Zt(m0,L0)&&!v0(m0,L0)&&!ri(m0,L0,.3);for(const G0 of ln)G0!==O&&Ms(G0,m0,L0).d<G0.front+.05&&(V0=!1);Math.hypot(m0+145.08,L0-52.69)<3.3&&(V0=!1),(d0||S0||K0||O.id==="elena-north"&&Vt>0&&Ht>33||O.id==="cervantes"&&Vt>0&&rt+Ht>12.5)&&(V0=!1),V0&&Qt===null&&(Qt=o0),V0||y0(o0);const B0=(O.hw+.15+O.front)/2,mt=dt[0]+yt[0]*Ht+Ft[0]*B0,jt=dt[1]+yt[1]*Ht+Ft[1]*B0,[Ut,p0]=k0(ae,mt,jt);!(Ut>-.8&&Ut<4.2&&p0<-.7&&p0>-3)&&z0&&!Zt(mt,jt)&&!ri(mt,jt,.1)&&Math.round(Ht/$t)%2===0&&l.push({x:mt,z:jt,nx:Ft[0],nz:Ft[1],width:O.front-O.hw-.2,lane:O.id,s:rt+Ht})}Kt(at),y0(at)}rt+=at}}{const[O,rt]=bs.outline,ct=yt=>O[0]+(yt-O[1])*(rt[0]-O[0])/(rt[1]-O[1]),dt=re.z1,zt=dt+.2,at=[[re.x0,dt],[re.x0,zt],[ct(zt),zt],[ct(dt),dt]];s.painted.horizontal(at,.5),at.forEach(([yt,Vt],Ft)=>{const[$t,Tt]=at[(Ft+1)%at.length];s.painted.quad([yt,0,Vt],[$t,0,Tt],[$t,.5,Tt],[yt,.5,Vt])})}Su(s),Ld(s),Vd(e,t);const t0=(O,rt,ct=!0,dt="")=>{if(!O.vertexCount)return;const zt=new X0(O.build(),rt);zt.castShadow=ct,zt.receiveShadow=!0,zt.name=dt,e.add(zt)};t0(B,T0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),t0(kt,T0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:mo},surface:`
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
  vec2 centre = axis*(${Ze.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),t0(n,Gl(),!0,"eva-whitewash"),Bu(s),fp(s),t0(Gd(s),Td(),!0,"north-pool-north-patios"),t0(Fc(s,!0),T0({key:"np-awning-blue-stripes",params:{side:mo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),t0(Fc(s),T0({key:"np-awning-grey",params:{side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),t0(Fc(s,!1,!0),T0({key:"np-awning-white",params:{side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),t0(s.stucco,t.stucco,!0,"stucco"),t0(s.painted,t.painted,!0,"painted"),t0(s.glass,t.glass,!1,"glass"),t0(s.timber,t.timber,!0,"timber"),t0(s.timberDark,t.timberDark,!0,"timberDark"),t0(s.ironG,t.ironGreen,!0,"ironG"),t0(s.ironB,t.ironBlack,!0,"ironB"),t0(s.terra,t.terracotta,!0,"terra"),t0(s.eaveClay,t.pot,!0,"eave-course"),t0(s.roof,t.roof,!0,"roof"),t0(s.soffit,t.painted,!1,"soffit"),t0(s.lantern,t.lanternPane,!1,"lantern"),t0(s.pane,t.lanternPane,!1,"lantern-panes");{const O=new Xs(.032,12,8);for(const rt of a){const ct=new X0(O,t.bulb);ct.position.set(rt.x,rt.y,rt.z),ct.scale.set(1,1.35,1),e.add(ct)}}if(Oe.length){const O=new X0(Jn(Oe),t.ironBlack);O.castShadow=!0,O.receiveShadow=!0,O.name="lantern-iron",e.add(O)}if(ba.length){const O=new X0(Jn(ba),t.terracotta);O.castShadow=!0,O.receiveShadow=!0,O.name="tile-mouths",e.add(O)}t0(o,t.junctionStone,!0,"elena-inserts"),t0(X,Hu(),!1,"elena-lion-border"),t0(s.ceramic,t.ceramicBlue,!1,"ceramic"),t0(s.awning,t.awning,!0,"awnings"),t0(s.shutterG,t.timberGreen,!0,"shutters-green"),t0(s.coir,t.coir,!1,"doormats"),t0(s.hose,t.hose,!0,"hose"),t0(s.rubber,t.rubber,!1,"rubber");for(const[O,rt]of m.entries()){const ct=new X0(rt,O<2?t.painted:t.stucco);ct.castShadow=!0,ct.receiveShadow=!0,e.add(ct)}return{group:e,masses:c,lanterns:r,climbers:d,beds:l,signs:x,bulbs:a}}function gp(){return{stucco:d2(),stuccoWarm:d2(new I0(1,.97,.92),"stuccoWarm"),painted:ed(),glass:rd(),timber:U1(new I0(.3,.15,.07),"timber"),timberDark:U1(new I0(.16,.085,.045),"timberDark"),timberBench:U1(new I0(.11,.07,.045),"timberBench"),ironGreen:ei(new I0(.035,.085,.055),"ironGreen"),ironBlack:ei(new I0(.018,.018,.02),"ironBlack"),terracotta:nd(),rubber:sd(),roof:ad(),leaves:bc("leaves",.72),bracts:bc("bracts",.6),fronds:bc("fronds",.5),bark:_r(),palmBark:_r(new I0(.24,.19,.13),"palmbark"),pot:id(),ceramicBlue:Gr(null,new I0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Gr(null,new I0(.8,.8,.76),"ceramicWhite"),coping:ld(),steel:fd(),poolTile:pd(),awning:cd(),lantern:f2(7),lanternPane:md(),bulb:f2(55),foliageCore:dd(),brass:hd(),lawnLime:T0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:T0({key:"elena-aggregate",surface:Il+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ae.ox},${ae.oz});
  vec2 axis = vec2(${ae.ax},${ae.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Eo[0]} : (course < 2.5 ? ${Eo[1]} : ${Eo[2]});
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
}`}),lawn:T0({key:"elena-turf",uniforms:{uPoolPlan:{value:xl()}},surface:`
${wl}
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
}`}),cushion:ha(new I0(.72,.68,.6),"cushion"),lounger:ha(new I0(.75,.74,.72),"loungerframe"),lifeRing:ha(new I0(.75,.12,.06),"lifering"),lifeRingWhite:ha(new I0(.8,.8,.78),"liferingw"),soil:ha(new I0(.12,.08,.05),"soil"),timberGreen:U1(new I0(.035,.11,.06),"timberGreen"),coir:vd(),hose:ha(new I0(.03,.22,.06),"hose"),soilMound:gd()}}const di=.104,x1=.287,nh=.066;function wp(t,o,e){const{water:n,id:s}=o,a=new R0,r=new R0,d=new R0;d.horizontal(n,$3);const l=n.map(([x,g],i)=>{const[c,f]=n[(i+n.length-1)%n.length],[h,u]=n[(i+1)%n.length],v=Math.hypot(u-f,h-c);return(b,w)=>[x+(u-f)*b/v,w,g-(h-c)*b/v]});let p=0;for(let x=0;x<n.length;x++){const g=(x+1)%n.length,i=l[x],c=l[g],f=p+Math.hypot(n[x][0]-n[g][0],n[x][1]-n[g][1]);r.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let u=1;u<h.length;u++){const v=h[u-1],b=h[u];a.quadUV(i(...v),c(...v),c(...b),i(...b),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[x,g,i]of[[r,e.poolTile,"mosaic"],[a,e.coping,"coping"],[d,ud(o),"water"]]){const c=new X0(x.build(),g);c.name=s+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function xp(){const t=T0({key:"north-pool-steel",uniforms:{uCourtSkyGain:ee.uSkyGain,uCourtSun:ee.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function bp(t,o,e=t.steel){const n=new ho;n.name="pool-gardens";const s=[];for(const h of o)wp(n,h,t);const a=[],r=[],d=h=>h.id==="north"?r:a,l=(h,u,v=.022)=>{const b=new Ss(u.map(M=>new tt(...M))),w=new Ps(b,u.length*7,v,10,!1);return h.push(w),w},p=(h,u,v)=>{if(h===r){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];h.push(new Fr(b.map(([w,M])=>new Ae(w,M)),24).translate(u,0,v));return}h.push(new yo(.055,.07,.028,16).translate(u,.014,v))};function x(h,u,v,b){const[w,M]=b,z=v[0]-u[0],k=v[1]-u[1],m=Math.hypot(z,k);let y=[];for(const P of[-1,1]){const[A,E]=P<0?u:v,_=w+z*P/2,G=M+k*P/2;p(h,A,E);const T=l(h,[[A,0,E],[A,.59,E],[(A+_)/2,.79,(E+G)/2],[_,.56,G],[_,-.96,G]]);h===r&&P<0&&(y=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),s.push({x:A,z:E,r:.09})}const S=h===r?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const P of S){let A=w,E=M;if(h===r){const _=y.findIndex(W=>W.y<=P),G=y[_-1],T=y[_],D=G.clone().lerp(T,(P-G.y)/(T.y-G.y));A=D.x+z/2,E=D.z+k/2}h.push(new rn(m,.028,.1).rotateY(-Math.atan2(k,z)).translate(A,P,E))}}for(const h of o)for(const u of h.ladders??[])x(d(h),...u);for(const h of o){const{steps:u}=h;if(!u)continue;const{start:[v,b],forward:[w,M]}=u;for(const z of[-.35,.35]){const k=(y,S)=>[v+y*w-z*M,S,b+y*M+z*w],m=k(-.35,0);p(d(h),m[0],m[2]),l(d(h),[m,k(-.35,.68),k(-.21,.86),k(.12,.8),k(.95,.39),k(1.11,.21),k(1.11,-.74)]),s.push({x:m[0],z:m[2],r:.08})}}for(const[h,u]of o.flatMap(v=>v.showers??[]))p(a,h,u),l(a,[[h,0,u],[h,1.8,u],[h-.03,1.99,u],[h-.19,2.13,u],[h-.33,2.13,u],[h-.36,2.09,u]],.024),a.push(new yo(.031,.068,.046,20).translate(h-.36,2.07,u)),a.push(new yo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,u)),s.push({x:h,z:u,r:.07});const g=[],i=[];for(const[h,u]of o.flatMap(v=>v.covers??[]))g.push(new yo(.14,.14,.008,48).translate(h,.004,u)),i.push(new yo(.012,.012,.003,12).translate(h+.08,.009,u));for(const[h,u]of o.flatMap(v=>v.drains??[])){const v=new R0;v.box(h-.19,0,u-.19,h+.19,.006,u+.19),g.push(v.build()),i.push(new yo(.15,.15,.006,48).translate(h,.009,u));for(const b of[.054,.079,.104,.129])a.push(new ps(b,.004,6,48).rotateX(Math.PI/2).translate(h,.013,u));for(let b=0;b<4;b++)a.push(new rn(.27,.005,.008).rotateY(b*Math.PI/4).translate(h,.014,u));a.push(new yo(.042,.042,.01,24).translate(h,.015,u))}for(const[h,u]of[[g,t.coping],[i,t.ironBlack]]){if(!h.length)continue;const v=new X0(Jn(h),u);v.receiveShadow=!0,n.add(v)}const c=[],f=[];for(const h of o)for(const[u,v]of h.rings??[]){const{centre:b}=h,w=d(h),M=Math.atan2(b[0]-u,b[1]-v);p(w,u,v),w.push(new yo(.025,.031,1.23,12).translate(u,.615,v));const z=k=>k.translate(0,0,di).rotateY(M).translate(u,.92,v);w.push(new rn(.042,.04,.21).rotateY(M).translate(u+.08*Math.sin(M),1.135,v+.08*Math.cos(M))),c.push(z(new ps(x1,.064,14,56)));for(let k=0;k<4;k++)f.push(z(new ps(x1,nh,14,6,.32).rotateZ(k*Math.PI/2-.16))),f.push(z(new ps(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));s.push({x:u,z:v,r:.13})}for(const[h,u]of[[a,t.steel],[r,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!h.length)continue;const v=new X0(Jn(h),u);v.castShadow=v.receiveShadow=!0,n.add(v)}return{group:n,obstacles:s}}const yp=(ys.rings??[]).map(([t,o])=>{const e=Math.atan2(ys.centre[0]-t,ys.centre[1]-o),n=Math.sin(e),s=Math.cos(e);return{x:t+di*n,z:o+di*s,ax:s,az:-n}});function C2(t,o){const e=nh+.2;for(const n of yp){const s=t-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=x1+e)continue;const r=oo(s*n.ax+a*n.az,-x1,x1),d=s-r*n.ax,l=a-r*n.az,p=Math.hypot(d,l);if(p>=e)continue;if(p===0)return[t,o];const x=(e+1e-6)/p-1;return[t+d*x,o+l*x]}}function Mp(t){const o=xp(),{group:e,obstacles:n}=bp(t,[ys,Hr],o);kp({group:e,obstacles:n},t,o);const s=new R0;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const x of[-.55,.48])s.box(x,.14,.402,x+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const a=Math.cos(.42),r=Math.sin(.42);for(let x=0;x<9;x++){const g=.159+.038*x,i=h=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([u,v])=>[h,g+a*u-r*v,.4275+r*u+a*v]),c=i(-.481),f=i(.481);for(let h=0;h<4;h++){const u=(h+1)%4;s.quad(c[h],f[h],f[u],c[u])}}const d=T0({key:"north-pump",uniforms:{uApronSun:ee.uSunIntensity},surface:`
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
}`}),l=d.onBeforeCompile;d.onBeforeCompile=function(x,g){l.call(this,x,g),x.fragmentShader=x.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new X0(s.build(),d);return p.position.set(-171.28,0,19.6),p.rotation.y=Y0.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function kp(t,o,e){const n=[],s=(f,h,u,v=0)=>new yo(f,f,u-h,16).translate(0,(h+u)/2,v);n.push(new yo(.075,.085,.018,16).translate(0,.009,0),s(.032,1.04,1.12),new yo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Ps(new Ss([new tt(0,.36,.02),new tt(0,.36,.1),new tt(0,.35,.118),new tt(0,.31,.13)]),10,.012,10,!1));const a=new ps(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),r=new Fr([new Ae(.05,1.9),new Ae(.058,1.9),new Ae(.048,1.94),new Ae(.026,1.98),new Ae(.024,1.98)],20).translate(0,0,.38),d=Jn([s(.024,.015,2.02),a,s(.024,1.97,2.02,.38),r]),l=s(.052,1.895,1.901,.38);for(const f of Ke.showers.filter(h=>h.id.startsWith("np-shower-north-"))){const[h,u]=f.at,v=new ho,b=Y0.degToRad(f.id==="np-shower-north-w"?-27:27),w=new X0(Jn([...n,d.clone().rotateY(b)]),e),M=new X0(l.clone().rotateY(b),o.ironBlack);for(const z of[w,M])z.castShadow=z.receiveShadow=!0,v.add(z);v.name=f.id,v.position.set(h,0,u),v.rotation.y=Y0.degToRad(f.turn),t.group.add(v),t.obstacles.push({x:h,z:u,r:.085})}const p=Ke.hatches.find(f=>f.id==="np-east-deck-hatch"),[x,g]=p.size,i=T0({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${x},${g});
  vec2 edge = vec2(${x},${g})*.5-abs(q);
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
}`}),c=new X0(new gr(x,g).rotateX(-Math.PI/2),i);c.name=p.id,c.rotation.y=Y0.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const zp=`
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
}`,Sp=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Pp(t){const o=new ho;o.name="motes";const e=[];for(const s of t){const a=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)r[f*4]=Math.random(),r[f*4+1]=Math.random(),r[f*4+2]=Math.random(),r[f*4+3]=Math.random();const d=new jo;d.setAttribute("position",new Fi(a,3)),d.setAttribute("aSeed",new Fi(r,4));const l=s.a1-s.a0,p=s.c1-s.c0,x=new xi({vertexShader:zp,fragmentShader:Sp,uniforms:{uTime:ee.uTime,uSunColor:ee.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ve},uBoxMin:{value:new tt(0,s.y0,0)},uBoxSize:{value:new tt(l,s.y1-s.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Bh,depthWrite:!1,transparent:!0}),g=new Uh(d,x);g.frustumCulled=!1;const[i,c]=st(s.f,s.a0,s.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new tt(s.f.ax,0,s.f.az),new tt(0,1,0),new tt(s.f.cx,0,s.f.cz)),g.matrix.setPosition(i,0,c),g.renderOrder=20,o.add(g),e.push(x)}return{group:o,bind:(s,a)=>{const r=s.shadow.map;for(const d of e)d.uniforms.tShadow.value=r?r.texture:null,d.uniforms.uShadowMat.value.copy(s.shadow.matrix),d.uniforms.uPx.value=a,d.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,d.visible=!!r}}}async function Ip(t,o,e){const n=new ho;n.name="world";const s=gp(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const r=od(yd(kd)),d=new X0(Gf(ql),r);d.receiveShadow=!0,d.name="ground",n.add(d);{const q=new jo,j=[[1,Zo,-O0,.12],[Ze.level.rampLength,Zo,.12,O0],[Zo,Le.a1,-Le.hw,Le.hw],[ro.a0,ro.a1+.3,-1.7,ro.hw]],R=[],C=[];for(const[N,$,B,X]of j){const U=R.length/3;for(const[lt,it]of[[N,B],[$,B],[$,X],[N,X]]){const[Pt,Ct]=st(M0,lt,it);R.push(Pt,j0,Ct)}C.push(U,U+2,U+1,U,U+3,U+2)}if(q.setAttribute("position",new Ge(R,3)),q.setAttribute("normal",new Ge(R.map((N,$)=>$%3===1?1:0),3)),q.setAttribute("uv",new Ge(new Array(R.length/3*2).fill(0),2)),q.setIndex(C),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<C.length;N+=3)[C[N+1],C[N+2]]=[C[N+2],C[N+1]];q.setIndex(C),q.computeVertexNormals()}const Y=new X0(q,r);Y.receiveShadow=!0,n.add(Y)}await a();const l=new R0,p=(q,j,R,C,V,Y,N=Y)=>{const $=(B,X,U)=>{const[lt,it]=st(q,B,X);return[lt,U,it]};l.quad($(j,C,Y),$(j,V,Y),$(R,V,N),$(R,C,N))},x=-1.075;p(ae,0,zo,x,.02,0,le);const[g,i]=st(ae,0,x),[c,f]=st(ae,zo,x),h=[-ae.cx,0,-ae.cz];l.tri(l.vertex([g,0,i],h,0,0),l.vertex([c,le,f],h,zo,le),l.vertex([c,0,f],h,zo,0)),Eo.forEach((q,j)=>p(ae,q,Eo[j+1]??zo,.02,.78,le*(j+1)/Eo.length)),n.add(bu(s,r)),n.add(Tf(s)),n.add(_f(s,r)),n.add(Df(s,e.foliageDensity)),n.add(Hf(s)),n.add(iu(s)),p(ae,zo,tl,-1.12,1.12,le);const u=(q,j=!1)=>{const R=N=>k0(ae,...st(Xe,N,q))[1],C=j?$o:(-1.12-R(0))/(R(1)-R(0)),[V,Y]=st(Xe,C,q);return[V,le+(j?.001:0),Y]};l.quad(u(-ze),u(ze),u(ze,!0),u(-ze,!0)),p(tn,0,ue.end,-.64,ue.across[0],0,.5),ue.risers.forEach((q,j)=>p(tn,q+Rs,ue.risers[j+1]??ue.end,ue.across[0],ue.across[1],.5*(j+1)/ue.risers.length)),n.add(yu(s));const v=ln.find(q=>q.id==="miguel-inner");for(let q=1;q<v.pts.length;q++){const[j,R]=v.pts[q-1],[C,V]=v.pts[q],Y=H0([j,R],[C-j,V-R]);p(Y,-.07,Math.hypot(C-j,V-R)+.07,-1.15,1.15,le+5e-4*q)}const b=(q,j)=>{const[R,C]=st(Ce,-.35,q);if(j)return[R,le+.002,C];const Y=(-1.5-k0(no,R,C)[1])/(Ce.ax*no.cx+Ce.az*no.cz);return[R+Ce.ax*Y,le,C+Ce.az*Y]};l.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),yl.draw(l);const w=new X0(l.build(),r);w.receiveShadow=!0,w.name="cervantes-upper-lane",n.add(w),o(.2,"Raising the walls");const M=vp(s);M.signs.push(...D5),n.add(M.group),n.add(vu(s)),n.add(xd(s,e.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Mp(s);n.add(z.group);const k=Cu(s,M);n.add(k.group),await a();const m=[...z.obstacles,...k.obstacles],y=(q,j)=>{if(jd(q,j))return!1;const R=q3(q,j);if(R!==void 0)return R;const[C,V]=k0(M0,q,j);if(C>=Le.a1-.34&&C<=ro.a1&&Math.abs(V)<ro.hw)return!1;const Y=C>Zo-.55?1.15:O0;let N=C>=-1.38&&C<Le.a1-.34&&Math.abs(V)<Y-.22;if(Jc(C,V,.22)&&(N=!0),C>=0&&C<Le.a1&&Math.abs(V)<O0&&!N)return!1;for(const kt of ln){const r0=Ms(kt,q,j);r0.d<=kt.hw-.05&&r0.s>=kt.walk[0]&&r0.s<=kt.walk[1]&&(N=!0)}if(!N)for(const kt of To)Lo(kt,q,j,-.22)&&(N=!0);!N&&q>re.x0+.25&&q<re.x1&&j>re.z0+.25&&j<re.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&j>85.8&&j<99.3&&(N=Pr(q,j)||q>-137.58+Math.max(0,j-89.43)*.45&&q<-121&&j>86.3&&j<98),Lf(q,j)&&(N=!0);const[$,B]=k0(q1,q,j);$>=-.56&&$<js-.22&&Math.abs(B)<.31&&(N=!0);const[X,U]=k0(tn,q,j);if(X>=0&&X<ue.end&&(U<-.6||U>ue.across[1])&&Math.abs(U)<1.4||X>2.4&&X<3.7&&Math.abs(U)>.61&&Math.abs(U)<1.4||(N=S5(q,j)||z3(q,j)||Ji(q,j)||(G5(q,j)??N),d5(q,j)||!N&&!l5(q,j))||q<-181&&j>9&&j<25.3&&(Ie(q,j,m2)||Qo(q,j,m2)<.25)||j>89&&j<101&&q<-134&&q>-140&&(Ie(q,j,si)||Qo(q,j,si)<.22))return!1;const[lt,it]=k0(Ce,q,j);if(lt>Vo-1.39&&lt<Vo-.78&&Math.abs(it)>.8&&Math.abs(it)<1.8||lt>-.78&&lt<.1&&Math.abs(it)>.63&&Math.abs(it)<1.9)return!1;const[Pt,Ct]=k0(_e,q,j);if(Pt>-1&&Pt<.4&&Math.abs(Ct)>.51&&Math.abs(Ct)<3.9)return!1;const[Nt,a0]=k0(Xe,q,j);if(Math.abs(Nt-$o+.15)<.36&&Math.abs(a0)>.9&&Math.abs(a0)<ze+.3||Nt>cn-.48&&Nt<cn+.15&&Math.abs(a0)>1.14&&Math.abs(a0)<1.94||F3(q,j,.38)||L3(q,j,.38)||C2(q,j))return!1;for(const kt of m)if(Math.hypot(q-kt.x,j-kt.z)<kt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=Vu(s,M,e.foliageDensity,(q,j,R)=>ri(q,j,R),k.balls);n.add(S.group);const P=zd(S.group,s,e.foliageDensity);for(const q of S.obstacles)m.push(q);await a();const A=[];for(const q of M.lanterns.filter(j=>j.hanging)){const j=new Oh(16761993,1.3,6.5,2);j.position.set(q.x,q.y-.9,q.z),j.castShadow=!1,n.add(j),A.push(j)}const E=[];{const[q,j]=st(M0,Zo/2,0);E.push([q,j,M0.ax,M0.az,Zo/2,O0,Kn,2.4]);const[R,C]=st(Xe,($o+cn)/2,0),[V,Y]=st(Ce,Vo/2,0);E.push([V,Y,Ce.ax,Ce.az,Vo/2,1.27,pn,1.5]),E.push([R,C,Xe.ax,Xe.az,($o-cn)/2,ze,pn,2.2])}Ca("covered passages",E.length,ee.uCoverA.value.length),E.forEach((q,j)=>{ee.uCoverA.value[j].set(q[0],q[1],q[2],q[3]),ee.uCoverB.value[j].set(q[4],q[5],q[6],q[7])});const _=E.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Le.a0,j=ro.a1,[R,C]=st(M0,(q+j)/2,0);_.push({cx:R,cz:C,ax:M0.ax,az:M0.az,halfLen:(j-q)/2,halfWidth:Le.hw+.2,height:3.6,density:.18})}Ca("shaft air boxes",_.length,$e.air);const G=(q,j)=>{for(const R of E){const C=q-R[0],V=j-R[1],Y=C*R[2]+V*R[3],N=-C*R[3]+V*R[2];if(Math.abs(Y)<R[4]&&Math.abs(N)<R[5]+.1)return Math.min(1,(R[4]-Math.abs(Y))/2)}return 0},T=(q,j)=>{for(const V of Tl.mats){const Y=q-V.x,N=j-V.z,$=Math.cos(V.angle),B=Math.sin(V.angle);if(Math.abs($*Y+B*N)<V.along&&Math.abs(-B*Y+$*N)<V.across)return"pebble"}const[R,C]=k0(M0,q,j);if(Jc(R,C)&&Math.abs(C)>O0)return"tile";if(R>0&&R<1.65&&C>.12&&C<O0)return"rubber";for(const V of To)if(Lo(V,q,j)&&V.kind===2)return"glaze";if(Ji(q,j)&&rl(q,j)[0]>=.15)return"tile";if(Pr(q,j)||j>85&&q>-139)return"deck";for(const V of ln)if(Ms(V,q,j).d<V.hw&&V.kind===2)return"glaze";return"tile"},D=Pp([{f:M0,a0:.2,a1:Zo,c0:-O0+.05,c1:O0-.05,y0:j0+.1,y1:Kn-.1,n:1400},{f:M0,a0:Zo,a1:ro.a1,c0:-1.7,c1:ro.hw,y0:j0+.1,y1:3.3,n:1600}]);n.add(D.group),t.add(n),o(1,"Ready");const W=[...S.emitters,{x:ti[0],z:ti[1],kind:"pool"},{x:Qc[0],z:Qc[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:M,walkable:y,slide:C2,groundY:Ti,surfaceAt:T,coverAt:G,airs:_,lights:A,emitters:W,motes:D}}const Ap=2.1,L2=3.8,_p=.75;class Gp{constructor(o){g0(this,"x",0);g0(this,"z",0);g0(this,"yaw",0);g0(this,"pitch",0);g0(this,"eye",1.62);g0(this,"y",0);g0(this,"vx",0);g0(this,"vz",0);g0(this,"phase",0);g0(this,"crouchT",0);g0(this,"yawVel",0);g0(this,"dip",0);g0(this,"lastGround",0);g0(this,"onStep",null);g0(this,"speed",0);this.env=o}teleport(o,e,n,s,a){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,e,n){var k,m,y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=e.crouch?_p:e.run?L2:Ap,r=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),p=Math.sin(this.yaw);let x=r*e.move.y+l*e.move.x,g=d*e.move.y+p*e.move.x;const i=Math.hypot(x,g);i>1&&(x/=i,g/=i);const c=x*a,f=g*a,h=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*h),this.vz+=(f-this.vz)*Math.min(1,o*h);const u=this.x,v=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<b;S++){const P=this.vx*o/b,A=this.vz*o/b,E=this.x+P,_=this.z+A;if(this.env.walkable(E,_)){this.x=E,this.z=_;continue}const G=(m=(k=this.env).slide)==null?void 0:m.call(k,E,_);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const w=Math.hypot(this.x-u,this.z-v);this.speed=o>0?w/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=w*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/L2),d=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*a,x=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+x*l,this.y+s+d+p-this.dip*a,this.z+g*l),o.rotation.order="YXZ";const i=Y0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,i)}}function F2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);let d=0,l=0,p=0;for(let x=0;x<n;x++){const g=Math.random()*2-1;e?(d=.99765*d+g*.099,l=.963*l+g*.2965,p=.57*p+g*1.0526,r[x]=(d+l+p+g*.1848)*.18):r[x]=g}}return s}function N2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);for(let d=0;d<n;d++){const l=d/t.sampleRate;r[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+a*.0031)*t.sampleRate);l<n&&(r[l]+=.6*(1-d/o))}}return s}class Tp{constructor(o){g0(this,"ctx",null);g0(this,"master");g0(this,"dry");g0(this,"wetIn");g0(this,"wetOut");g0(this,"passageSend");g0(this,"courtSend");g0(this,"noise");g0(this,"pink");g0(this,"cicadas",[]);g0(this,"pools");g0(this,"poolGain");g0(this,"poolPanner");g0(this,"outside");g0(this,"nextSong",0);g0(this,"nextVoice",0);g0(this,"birds");g0(this,"whistle");g0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=F2(e,3),this.pink=F2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=N2(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=N2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=e,r.positionZ.value=n,r}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const r=o.createGain();r.gain.value=.009,a.connect(r).connect(s.gain),a.start(),e.connect(n).connect(s).connect(this.outside)}for(const[e,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const r=o.createGain();r.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(r.gain);const p=o.createGain();p.gain.value=420,d.connect(p).connect(a.frequency),d.start(),this.loop(this.pink,s).connect(a).connect(r).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,l.connect(p).connect(d.gain),l.start();const x=e.createGain();x.gain.value=0;const g=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(r).connect(d).connect(x).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:x,p:g,x:s.x,z:s.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(g=>{const i=Math.hypot(o-g.x,e-g.z);return i>5&&i<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const d=this.panner(r.x,4.4,r.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let p=n.currentTime+.04;const x=(g,i,c,f,h)=>{const u=n.createOscillator();u.setPeriodicWave(this.whistle);const v=g*(.9+Math.random()*.2);u.frequency.setValueAtTime(i*l,p),u.frequency.exponentialRampToValueAtTime(c*l,p+v*.32),u.frequency.exponentialRampToValueAtTime(f*l,p+v*.86),u.frequency.exponentialRampToValueAtTime(f*l*.92,p+v);const b=n.createGain();b.gain.setValueAtTime(0,p);const w=h*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(w,p+.012),b.gain.exponentialRampToValueAtTime(w*.65,p+v*.62),b.gain.linearRampToValueAtTime(0,p+v),u.connect(b).connect(d),u.start(p),u.stop(p+v),p+=v+.008+Math.random()*.014};if(!s)x(.19,1740,2310,2100,.021),x(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,x(.13,1470,1690,2590,.019),Math.random()<.7&&x(.15,2610,2490,1780,.014);else{x(.095,2980,3550,2460,.012),p+=.1;const g=3+Math.floor(Math.random()*4);for(let i=0;i<g;i++){const c=3420-i*95;x(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const d=s.createBiquadFilter(),l=s.createBiquadFilter(),p=s.createGain(),x=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let g=.06;switch(o){case"glaze":d.type="bandpass",d.frequency.value=3200,d.Q.value=1.5,g=.09;break;case"pebble":d.type="bandpass",d.frequency.value=2200,d.Q.value=.6,g=.12;break;case"rubber":d.type="lowpass",d.frequency.value=320,d.Q.value=.7,g=.08;break;case"deck":d.type="bandpass",d.frequency.value=1500,d.Q.value=1,g=.05;break;default:d.type="bandpass",d.frequency.value=2400,d.Q.value=1.1,g=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(.32*x,a+.004),p.gain.exponentialRampToValueAtTime(.001,a+g),r.playbackRate.value=.94+Math.random()*.12,r.connect(d).connect(l).connect(p),p.connect(this.dry),p.connect(this.wetIn),r.start(a,Math.random()*2,g+.02),o==="pebble")for(let i=1;i<3;i++){const c=s.createBufferSource();c.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,a+i*.025),f.gain.linearRampToValueAtTime(.12*x,a+i*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+i*.025+.04),c.connect(d),c.connect(f).connect(this.dry),c.start(a+i*.025,Math.random()*2,.05)}}update(o,e,n,s,a,r){if(!this.ctx)return;const d=this.ctx,l=d.listener,p=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,p,.05),l.positionY.setTargetAtTime(e,p,.05),l.positionZ.setTargetAtTime(n,p,.05),l.forwardX.setTargetAtTime(Math.sin(s),p,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),p,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),p,.3),this.cicadas.forEach((i,c)=>{const f=Math.max(0,Math.sin(r*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),p,.5)});let x=1/0,g;for(const i of this.pools){const c=Math.hypot(o-i.x,n-i.z);c<x&&(x=c,g=i)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-x/14),p,.4),this.outside.gain.setTargetAtTime(1-a*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const sh=H0([-100.46,74.56],[45.08,-26.42]),cs=(t,o)=>st(sh,t,o),o4=(t,o)=>k0(sh,t,o),Ep={x0:-125,x1:-46,z0:38,z1:154};function va(t,o,e,n,s,a,r){const[d,l]=cs(n,s);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:a,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ah=[va("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),va("E2A","Eva · pool gate",2504,.045,0,239.6,-12),va("E2B","Eva · bench",2727,38.4,0,235,-20),va("E2C","Teodoro · inland",2493,0,40,329.6,-15),va("E2D","Eva · paving",2732,18.8,0,218,-45),va("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[er,V2]=U2.find(t=>t.id==="jorge").points,qp=H0([er[0],er[1]],[V2[0]-er[0],V2[1]-er[1]]),c1=(t,o)=>st(qp,t,o),Dp={x0:-140,x1:-15,z0:100,z1:198};function ga(t,o,e,n,s,a,r,d){const[l,p]=c1(n,s);return{id:t,label:o,photo:"IMG_"+e,x:l,z:p,yaw:a,pitch:r,fov:62,note:d}}const rh=[ga("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),ga("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),ga("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),ga("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),ga("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),ga("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],jp=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Wp=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Rp={x0:-130,x1:49,z0:90,z1:245},ch=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Wp,...jp],Cr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:xt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Cp(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Cr[0]:Cr.find(e=>e.id===o)??null}function Xa(t,o,e,n,s,a,r=a+.3){const d=H0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:a,mouth:r,length:k0(d,...n)[0],cross:k0(d,...s)[0]}}const ih=[Xa("elena",cs(-24.5,0),"eva",cs(-13,0),cs(-16.9,0),.5),Xa("elena",cs(56,0),"eva",cs(47,0),cs(51.4,0),.36),Xa("eva",cs(0,76),"jorge",c1(93.415,-2),[-60.1,142.8],.34),Xa("jorge",c1(39,0),"coast",c1(39,6),c1(39,2.4),4),Xa("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],$2=.7,Lp=.4;function Fp(t,o,e){return ih.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[s,a]=k0(n.frame,o,e);return Math.abs(a)>n.strip?!1:t===n.a?s>=0&&s<=n.cross+$2:s>=n.cross-$2&&s<=n.length})}function Np(t,o,e){for(const n of ih){if(t!==n.a&&t!==n.b)continue;const[s,a]=k0(n.frame,o,e);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const r=t===n.a?1:-1;if((s-n.cross)*r<Lp)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:r>0?n.b:n.a,spot:st(n.frame,s,d),back:st(n.frame,n.cross-r*.8,d)}}return null}const[or,nr]=Sh.points,sr=H0([(or[0]+nr[0])/2,(or[1]+nr[1])/2],[nr[1]-or[1],or[0]-nr[0]]);function Vp(t,o,e,n){if(t!=="coast")return null;const[s,a]=k0(sr,o,e),r=Math.sin(n)*sr.ax-Math.cos(n)*sr.az;return Math.abs(s)>.75||Math.abs(a)>.6||r*-Math.sign(s)<.6?null:st(sr,-Math.sign(s)*1.1,0)}const Me=t=>document.getElementById(t);function Za(t,o){Me("loader-bar").style.width=Math.round(t*100)+"%",Me("loader-text").textContent=o}function fi(t){const o=Me("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",Me("loader").hidden=!0}const $p=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Bp(t,o){if(Lo(To[1],t,o)||Lo(To[2],t,o))return"Calle Elena · covered walkway";if(Lo(To[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>re.x0&&t<re.x1&&o>re.z0&&o<re.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(Ie(t,o,Da)||Ie(t,o,ja))return"Main car park · provisional";if(t>-92&&y1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of ln){const a=Ms(s,t,o).d;a<n&&(n=a,e=s.name)}return e}const un={elena:{views:[...ki,...Cr],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:ah,bounds:Ep,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:rh,bounds:Dp,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:ch,bounds:Rp,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Up(){var B0;e5(),o5();const t=$5(),o=(B0=t.cam)==null?void 0:B0.toUpperCase();let e=["eva","jorge","coast"].find(mt=>un[mt].views.some(jt=>jt.id===o))??"elena";const n=()=>un[e].views[0];Sd();{const mt=new URLSearchParams(location.search);mt.get("el")&&(Pa.el=Number(mt.get("el"))),mt.get("az")&&(Pa.az=Number(mt.get("az")))}Ua&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=Me("view"),a=new p2(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Ua&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=p2.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let r;try{r=new h3(s,()=>a.value)}catch(mt){fi("WebGL 2 is required. "+mt.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){fi("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=t.debug;const d=r.renderer,l=new wi,p=new Hh(62,16/9,.05,400);l.add(p),Za(.05,"Lighting the sky");const x=new g3(d);l.add(x.dome);const g=new Yh(16777215,1);g.castShadow=!0,l.add(g,g.target),r.sun=g;const i=new Xh(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),p.add(i,i.target);let c=n().shafts??1,f=n().warm??0,h=0;r.viewEV=n().ev??0;let u=t2(a.value.time);const v=()=>un[e].bounds??[void 0,f5,u5][h],b=()=>{Pd(g,u.dir,us[a.value.quality].shadowSize,v()),d.shadowMap.needsUpdate=!0},w=()=>h>0&&a.value.time==="golden"?.85:f,M=()=>{ee.uSkyWarm.value=w(),u=t2(a.value.time),g.color.copy(u.colour),g.intensity=ee.uSunIntensity.value,r.sunColor.copy(u.colour).multiplyScalar(ee.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*c,r.flare=a.value.time==="midday"?.5:1,b(),x.refreshEnvironment(l);const mt=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),jt=ee.uSunIntensity.value*Math.pow(mt,.6)*.42*(1+.9*ee.uSkyWarm.value);ee.uGroundBounce.value.setRGB(u.colour.r*.4*jt,u.colour.g*.26*jt,u.colour.b*.17*jt)},z=us[a.value.quality];r.setQuality(z);const k=()=>Math.min(window.devicePixelRatio||1,2),m=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],y=()=>{const[mt,jt]=m();r.fit(mt,jt,t.w?1:k()),p.aspect=mt/jt,p.fov=mt<jt?78:62,p.updateProjectionMatrix()};y(),M(),Za(.15,"Building "+un[e].name),await $p();const P={elena:async()=>{var p0;const mt=Id().catch(h0=>(console.warn("Miguel banana unavailable",h0),null)),jt=await Ip(l,(h0,G0)=>Za(.15+.7*h0,G0),us[a.value.quality]),Ut=await mt;return Ut&&((p0=jt.group.getObjectByName("W1"))==null||p0.add(Ut)),jt},eva:async()=>(await nc(async()=>{const{buildEva:mt}=await import("./index-CuBlqwFx.js");return{buildEva:mt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await nc(async()=>{const{buildJorge:mt}=await import("./index-Bje6wx09.js");return{buildJorge:mt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await nc(async()=>{const{buildCoast:mt}=await import("./index-3qmuhAJV.js");return{buildCoast:mt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},A={},E=async mt=>{const jt=A[mt];if(jt)return jt;const Ut=await P[mt](),p0=Ut.walkable;return Ut.walkable=(h0,G0)=>p0(h0,G0)||Fp(mt,h0,G0),A[mt]=Ut};let _=await E(e);r.setAirBoxes(_.airs),d.shadowMap.needsUpdate=!0;const G=new Gp({walkable:(mt,jt)=>_.walkable(mt,jt),groundY:(mt,jt)=>_.groundY(mt,jt),slide:(mt,jt)=>{var Ut;return(Ut=_.slide)==null?void 0:Ut.call(_,mt,jt)}});function T(mt=!1){var h0;const jt=e==="elena"&&(h>0?G.x>-103||G.z<-15:G.x>-95||G.z<-25),Ut=h===2?G.z>22&&G.x>-48:G.z>28&&G.x>-42,p0=jt?Ut?2:1:0;p0!==h&&(h=p0,ee.uSkyWarm.value!==w()?M():b()),(h0=_.sections)!=null&&h0.update(G.x,G.z,mt)&&(d.shadowMap.needsUpdate=!0)}const D=new Tp(_.emitters);D.setEnabled(a.value.sound);let W=un[e].bounds?un[e].views.find(mt=>mt.id===o):V5(t.cam)??Cp(t.cam)??null;const q=(mt,jt=!0)=>{G.teleport(mt.x,mt.z,mt.yaw,mt.pitch,mt.y),T(!0);const Ut=mt.time??"golden";jt&&(r.viewEV=mt.ev??0);const p0=mt.sunEl??NaN,h0=mt.sunAz??NaN;jt&&(f=mt.warm??0);const G0=jt?w():ee.uSkyWarm.value,ce=!(Object.is(gs.el,p0)&&Object.is(gs.az,h0))||G0!==ee.uSkyWarm.value;if(ee.uSkyWarm.value=G0,jt&&(c=mt.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*c,gs.el=p0,gs.az=h0),jt&&(!t.time&&a.value.time!==Ut||ce)){t.time||(a.value.time=Ut),M();const ne=document.getElementById("s-time");ne&&(ne.value=Ut)}if(r.glareWorld=null,r.glareAmt=0,jt&&mt.glare){G.apply(p,0,0),p.updateMatrixWorld();const W0=new tt(mt.glare[0]*2-1,mt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();r.glareWorld=p.position.clone().addScaledVector(W0,11),r.glareAmt=mt.glare[2]}const ge=Me("compare");ge.src="photos-ref/"+mt.photo+".jpg"};q(W??n(),!!W);const j=n5(location.search),R=!!j&&_.walkable(j[0],j[1]);R&&(G.teleport(...j),r.glareWorld=null,r.glareAmt=0,T(!0));for(const mt of document.querySelectorAll(".to-base")){const jt=()=>{mt.href=Vi(G,(W==null?void 0:W.id)??null)};for(const Ut of["pointerdown","contextmenu","focus","click"])mt.addEventListener(Ut,jt)}G.apply(p,0,0),Za(.92,"Compiling shaders"),await d.compileAsync(l,p),Za(1,"Ready"),Me("loader").hidden=!0;let C=t.autostart||!t.hud?"play":"title",Y=!!W&&(!t.hud||t.autostart)&&!t.hud;const N=new Set,$={move:new Ae,run:!1,crouch:!1,lookDX:0,lookDY:0};let B=!1,X=!1;const U={id:-1,x:0,y:0,cx:0,cy:0},lt={id:-1,x:0,y:0};let it=!1,Pt=0,Ct=0;const Nt=.0022,a0=Me("hud"),kt=Me("panel"),r0=Me("title"),b0=mt=>{const jt=Me("toast");jt.textContent=mt,jt.classList.add("show"),clearTimeout(b0.h),b0.h=window.setTimeout(()=>jt.classList.remove("show"),1800)};let Xt;const _t=mt=>{C=mt,Xt==null||Xt.setEnabled(mt==="play"&&t.hud),r0.hidden=mt!=="title",a0.hidden=mt==="title"||!t.hud,kt.hidden=mt!=="pause",mt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};_t(C),j&&!R&&b0("You can't stand at that spot in Afterlight yet");const P0=()=>{C==="play"&&a.value.sound&&D.start()};window.addEventListener("click",P0),window.addEventListener("pointerdown",P0),window.addEventListener("touchend",P0,{passive:!0});const c0=()=>{if(!(Ua||!t.hud))try{const mt=s.requestPointerLock();mt&&typeof mt.catch=="function"&&mt.catch(()=>{})}catch{}};Me("explore").addEventListener("click",()=>{Y=!1,_t("play"),c0()});const Zt=()=>_t("pause");Me("title-gear").addEventListener("click",Zt),Me("btn-pause").addEventListener("click",Zt),Me("panel-close").addEventListener("click",()=>_t(r0.hidden||C!=="title"?"play":"title")),Me("btn-resume").addEventListener("click",()=>{_t("play"),c0()}),Me("btn-restart").addEventListener("click",()=>{q(n()),_t("play"),c0(),b0(un[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Ua&&!(Xt!=null&&Xt.isBusy())&&_t("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&c0()}),window.addEventListener("keydown",mt=>{var jt,Ut;Xt!=null&&Xt.isBusy()||(mt.repeat||P0(),N.add(mt.code),mt.code==="Escape"&&(C==="pause"?(_t("play"),c0()):C==="play"&&_t("pause")),C==="play"&&(mt.code==="KeyF"&&!mt.shiftKey&&(a.set("flashlight",!a.value.flashlight),b0(a.value.flashlight?"Torch on":"Torch off")),mt.code==="KeyF"&&mt.shiftKey&&((Ut=(jt=document.documentElement).requestFullscreen)==null||Ut.call(jt)),mt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),b0(a.value.bounce?"Bounced light on":"Bounced light off")),mt.code==="KeyC"&&(B=!B),mt.code==="KeyP"&&$t()))}),window.addEventListener("keyup",mt=>N.delete(mt.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",mt=>{C==="play"&&(document.pointerLockElement===s?($.lookDX+=mt.movementX*Nt,$.lookDY+=mt.movementY*Nt):it&&($.lookDX+=(mt.clientX-Pt)*Nt*1.4,$.lookDY+=(mt.clientY-Ct)*Nt*1.4,Pt=mt.clientX,Ct=mt.clientY))}),s.addEventListener("mousedown",mt=>{it=!0,Pt=mt.clientX,Ct=mt.clientY}),window.addEventListener("mouseup",()=>it=!1);const v0=Me("stick"),t0=v0.querySelector("i");v0.addEventListener("touchstart",mt=>{const jt=mt.changedTouches[0],Ut=v0.getBoundingClientRect();U.id=jt.identifier,U.cx=Ut.left+Ut.width/2,U.cy=Ut.top+Ut.height/2,U.x=(jt.clientX-U.cx)/(Ut.width/2),U.y=(jt.clientY-U.cy)/(Ut.height/2),mt.preventDefault()},{passive:!1});const O=mt=>{for(const jt of Array.from(mt.changedTouches))if(jt.identifier===U.id){const Ut=v0.getBoundingClientRect();let p0=(jt.clientX-U.cx)/(Ut.width/2),h0=(jt.clientY-U.cy)/(Ut.height/2);const G0=Math.hypot(p0,h0);G0>1&&(p0/=G0,h0/=G0),U.x=p0,U.y=h0,t0.style.transform="translate("+p0*34+"px,"+h0*34+"px)"}else jt.identifier===lt.id&&($.lookDX+=(jt.clientX-lt.x)*.0048,$.lookDY+=(jt.clientY-lt.y)*.0048,lt.x=jt.clientX,lt.y=jt.clientY);mt.preventDefault()},rt=mt=>{for(const jt of Array.from(mt.changedTouches))jt.identifier===U.id&&(U.id=-1,U.x=U.y=0,t0.style.transform=""),jt.identifier===lt.id&&(lt.id=-1)};s.addEventListener("touchstart",mt=>{if(C!=="play")return;const jt=mt.changedTouches[0];lt.id<0&&(lt.id=jt.identifier,lt.x=jt.clientX,lt.y=jt.clientY),mt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",O,{passive:!1}),window.addEventListener("touchend",rt),window.addEventListener("touchcancel",rt),Me("btn-crouch").addEventListener("click",()=>B=!B),Me("btn-run").addEventListener("click",()=>{X=!X,Me("btn-run").classList.toggle("on",X)}),Me("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const ct=[["exposure",mt=>(mt>=0?"+":"")+mt.toFixed(1)+" EV"],["bodycam",mt=>Math.round(mt*100)+"%"],["motion",mt=>Math.round(mt*100)+"%"],["sharpness",mt=>Math.round(mt*100)+"%"]];for(const[mt,jt]of ct){const Ut=Me("s-"+mt),p0=Me("o-"+mt);Ut.value=String(a.value[mt]),p0.textContent=jt(Number(Ut.value)),Ut.addEventListener("input",()=>{a.set(mt,Number(Ut.value)),p0.textContent=jt(Number(Ut.value))})}const dt=Me("s-quality"),zt=()=>dt.querySelectorAll("button").forEach(mt=>mt.classList.toggle("on",mt.dataset.q===a.value.quality));zt(),dt.querySelectorAll("button").forEach(mt=>mt.addEventListener("click",()=>{const jt=mt.dataset.q;a.set("quality",jt),r.setQuality(us[jt]),y(),M(),zt(),b0(us[jt].label)}));const at=Me("s-time");at.value=a.value.time,at.addEventListener("change",()=>{a.set("time",at.value),M()});const yt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[mt,jt]of yt){const Ut=Me(mt);Ut.checked=!!a.value[jt],Ut.addEventListener("change",()=>a.set(jt,Ut.checked))}a.on((mt,jt)=>{for(const[Ut,p0]of yt)p0===jt&&(Me(Ut).checked=!!mt[p0]);jt==="sound"&&(D.setEnabled(mt.sound),mt.sound&&D.start())});const Vt=Me("photo-views");for(const mt of[...ki,...Cr,...ch,...rh,...ah]){const jt=document.createElement("button");jt.innerHTML="<b>"+mt.id+"</b>"+mt.label,jt.title=mt.note+" ("+mt.photo+")",jt.addEventListener("click",()=>{_t("play"),c0();const Ut=Object.keys(un).find(p0=>un[p0].views.includes(mt));Ut===e?q(mt):Ht(Ut,()=>q(mt))}),Vt.appendChild(jt)}const Ft=Me("t-compare");Ft.addEventListener("change",()=>Me("compare").hidden=!Ft.checked);const $t=()=>{r.render(l,p,{time:performance.now()/1e3,dt:1/60});const mt=s.toDataURL("image/jpeg",.92),jt=document.createElement("a"),Ut=new Date,p0=h0=>String(h0).padStart(2,"0");jt.download="villacana-"+Ut.getFullYear()+"-"+p0(Ut.getMonth()+1)+"-"+p0(Ut.getDate())+"T"+p0(Ut.getHours())+"-"+p0(Ut.getMinutes())+"-"+p0(Ut.getSeconds())+".jpg",jt.href=mt,jt.click(),b0("Still saved")};Me("btn-save").addEventListener("click",$t),t.hud&&(Xt=Qh({source:"afterlight",scene:l,camera:p,canvas:s,ignoreObject:x.dome,standing:()=>({position:[G.x,G.y,G.z],view:"first"}),links:()=>({openUrl:new URL(s5(G,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Vi(G,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),it=!1,U.id=lt.id=-1,U.x=U.y=0},draw:()=>r.render(l,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:mt=>{mt&&document.pointerLockElement&&document.exitPointerLock()}}),Xt.setEnabled(C==="play")),window.addEventListener("resize",y);const Tt=Me("veil");let Qt=!1,Kt=0;const y0=mt=>new Promise(jt=>setTimeout(jt,mt)),o0=async(mt,jt)=>{if(!Qt){Qt=!0,Kt=performance.now(),Tt.textContent=mt,Tt.classList.add("on");try{await y0(200),await jt()}finally{Qt=!1,Tt.classList.remove("on")}}},Ht=(mt,jt,Ut)=>o0(A[mt]?"":"Opening "+un[mt].name,async()=>{let p0;try{const h0=!A[mt];p0=await E(mt),h0&&D.add(p0.emitters)}catch(h0){console.warn("Could not open "+mt,h0),Ut==null||Ut(),b0("Could not open "+un[mt].name+". Check your connection");return}l.remove(_.group),l.add(p0.group),_=p0,e=mt,W=n(),h=0,r.glareWorld=null,r.glareAmt=0,r.setAirBoxes(_.airs),M(),jt(),T(!0),G.apply(p,0,0),await d.compileAsync(l,p),d.shadowMap.needsUpdate=!0}),u0=(mt,jt)=>G.teleport(mt,jt,G.yaw*180/Math.PI,G.pitch*180/Math.PI),q0=()=>{if(Qt)return;const mt=Np(e,G.x,G.z);if(mt){Ht(mt.to,()=>u0(...mt.spot),()=>u0(...mt.back));return}const jt=Vp(e,G.x,G.z,G.yaw);jt&&o0("",()=>u0(...jt))};let z0=performance.now(),K0=0,F0=0,d0=0,S0=0,E0="",m0=0;const L0={camera:p,pipeline:r,scene:l,store:a,player:G,frames:0,fps:0,openPanel:Zt,goHero:q,get world(){return _},get region(){return e},get moving(){return Qt},builds:()=>A};window.__pilot=L0;const V0=mt=>{const jt=Math.min(.1,(mt-z0)/1e3);if(z0=mt,Qt&&Tt.classList.contains("on")&&mt-Kt>200){requestAnimationFrame(V0);return}const Ut=mt/1e3;ee.uTime.value=Ut;const p0=a.value;if(ee.uBounce.value+=((p0.bounce?1:0)-ee.uBounce.value)*Math.min(1,jt*6),i.intensity=p0.flashlight?14:0,Qt)G.speed=0;else if(C==="play"&&!Y){const h0=G0=>N.has(G0)?1:0;$.move.set(h0("KeyD")-h0("KeyA")+U.x,h0("KeyW")+h0("ArrowUp")-h0("KeyS")-h0("ArrowDown")-U.y),$.lookDX+=(h0("ArrowRight")-h0("ArrowLeft"))*jt*1.8,$.run=N.has("ShiftLeft")||N.has("ShiftRight")||X||Math.hypot(U.x,U.y)>.95,$.crouch=B,G.update(jt,$,p0.motion),q0()}else C==="title"&&($.lookDX=Math.sin(Ut*.15)*6e-4,$.lookDY=0,$.move.set(0,0),G.update(jt,$,p0.motion));if($.lookDX=0,$.lookDY=0,G.apply(p,Y?0:p0.motion,Ut),T(),x.follow(p),D.update(p.position.x,p.position.y,p.position.z,G.yaw,_.coverAt(G.x,G.z),Ut),C==="play"&&t.hud){const h0=un[e].place??Bp(G.x,G.z);h0!==E0&&(E0=h0,m0=Ut,Me("place").textContent=h0),Me("place").style.opacity=Ut-m0<3.5?"1":"0"}_.motes.group.visible=p0.shafts,_.motes.bind(g,r.height/(2*Math.tan(p.fov*Math.PI/360))),r.render(l,p,{time:Ut,dt:jt}),K0++,S0++,d0+=jt,d0>1&&(F0=S0/d0,S0=0,d0=0),L0.frames=K0,L0.fps=Math.round(F0),requestAnimationFrame(V0)};G.onStep=mt=>D.step(_.surfaceAt(G.x,G.z),mt,$.crouch),requestAnimationFrame(V0)}Up().catch(t=>fi(String(t&&t.message?t.message:t)));export{R0 as M,sh as a,Pp as b,qp as c,c1 as d,vl as e,bp as f,gp as g,o4 as l,s0 as m,Or as p,Bt as r,ke as x};
