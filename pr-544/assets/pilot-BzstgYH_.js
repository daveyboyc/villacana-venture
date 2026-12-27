const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BbROyfBn.js","./materials-Cy0YwTmM.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-DYJOetvk.js","./middle_pool-DKyPv6sb.js","./geom-nXPzhRTs.js","./materials-B-NmYOVT.js","./slice-buildings-BrpLcDAy.js","./main-pool-lawn-BzIN_NMC.js","./silvia-paving-DQKDJ_r4.js","./notes-tool-BqlgVrb7.js","./notes-export-DINcO3pR.js","./play-notes-store-Z-gUJkMg.js","./notes-tool-C438SVc1.css","./catalog-DyWs_Yg-.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-zVJFFRqb.js","./index-D3soE6yI.js","./ground_plan_main_pool-uUu88KDH.js","./dali_car_park_details-Chd-RSOi.js"])))=>i.map(i=>d[i]);
var ch=Object.defineProperty;var ih=(t,o,e)=>o in t?ch(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var g0=(t,o,e)=>ih(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as ui,O as fe,P as H0,Q as at,R as M0,S as Eo,T as i1,U as B2,s as lh,V as Se,W as Ko,X as Jn,Y as eo,K as Ta,Z as hh,$ as ta,a0 as Ze,a1 as A1,a2 as ur,a3 as dh,a4 as fh,a5 as pi,a6 as Po,a7 as ea,m as ya,a8 as qn,a9 as mi,n as ao,aa as U2,ab as po,ac as Za,ad as uh,ae as ph,af as ft,ag as oa,ah as Oo,ai as to,aj as vi,ak as oc,al as l1,am as Nc,an as Vn,ao as O2,ap as Cn,aq as H2,ar as mh,as as Y2,at as Vc,au as vh,av as gh,aw as pr,ax as wh,ay as $c,az as Ue,aA as mr,aB as Ln,t as xh,_ as nc}from"./middle_pool-DKyPv6sb.js";import{C as P0,V as $o,a as tt,D as bh,R as gi,H as Lr,B as qo,F as Ae,O as yh,S as wi,M as Y0,b as xi,W as X2,L as b1,c as Pe,d as $e,U as Bc,e as Mh,f as kh,N as zh,g as Sh,P as Ph,h as Ih,i as Ah,j as X0,I as nn,k as _h,l as Gh,m as Th,n as Eh,o as _s,p as Z2,q as K2,r as qh,s as Dh,t as mo,G as io,u as _1,v as Ci,w as bi,x as Ss,Q as mn,y as fs,z as jh,A as Wh,E as yi,J as bo,K as Ls,T as vr,X as bn,Y as gr,Z as Fr,_ as Li,$ as Xs,a0 as sn,a1 as Rh,a2 as Ps,a3 as ps,a4 as J2,a5 as Fi,a6 as Ch,a7 as Lh,a8 as Fh,a9 as Nh,aa as Vh,ab as $h}from"./materials-Cy0YwTmM.js";import{c as zo,d as $n,a as Wo,b as Nr,t as Bh,e as Zs,p as Uh,f as sc,g as ms,l as Ni,h as Oh,i as ar,m as Hh}from"./notes-tool-BqlgVrb7.js";import{a as Yh}from"./asset-DmZE65Zp.js";import{b as Xh}from"./play-notes-store-Z-gUJkMg.js";import{m as Zh,r as Kh,b as Vi,a as Jh}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-DINcO3pR.js";const Lo={axis:ui.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},pe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:fe.end,stoneFrom:fe.across[0]}},$i={along:8*pe.ramp.pitch-pe.gate,across:2*pe.ramp.pitch-(pe.ramp.crossPhase+1.5*pe.ramp.pitch)},f0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Bi,apron:ac,lane:rc}=Lo,Q2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Bi.along.map(f0)}));
  vec2 d = p - vec2(${Bi.origin.map(f0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${f0(Lo.crossing)};
  pitch = apron ? ${f0(ac.pitch)} : ${f0(rc.pitch)};
  edge = (apron ? ${f0(ac.edge)} : ${f0(rc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${f0(Lo.slot)} : ${f0(Lo.crossing)}),
              w.y + (apron ? ${f0(ac.crossPhase)} : ${f0(rc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${f0(Lo.slot)}) < ${f0(Lo.slotHalfBand)}
      || abs(w.x-${f0(Lo.crossing)}) < ${f0(Lo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ui,ramp:Qh,porch:Oi}=pe,t5=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${f0(Ui.phase)},0.);
  vec2 landing = (p + vec2(${f0($i.along)},${f0($i.across)}))
                  * (${f0(Ui.pitch)}/${f0(Qh.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${f0(Oi.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${f0(Oi.insert)}) return clay;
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
`,Bs=H0(Lo.axis.origin,Lo.axis.along),Qo=(t,o)=>M0(Bs,t,o),de=(t,o)=>at(Bs,t,o),tl=30,e5=H0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),Mi=t=>at(e5,tl,-t),$r=Qo(...Mi(0))[0],Ea=[[2,.85],[6.4,.95],[Lo.slot,.57],[Lo.crossing,.57],[$r,.6]];function Ma(t){for(let o=1;o<Ea.length;o++){const[e,n]=Ea[o-1],[s,a]=Ea[o];if(t<=s)return n+(a-n)*Math.max(0,(t-e)/(s-e))}return .6}function o5(t,o){const[e,n]=Qo(t,o);return e>=2&&e<$r&&Math.abs(n)<1.15?Ma(e):void 0}function n5(t,o){const[e,n]=Qo(t,o);return e>=2.2&&e<$r+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Uc(t,o){const[e,n]=Qo(t,o);return e<25.6&&Math.abs(n)<2.3}function s5(t,o){const[e,n]=Qo(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function a5(t,o){const[e,n]=Qo(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Ho(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const vs={x:-170.47,z:63.99,turn:-45,soil:.6};function el(){const t=ui.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const ol=-.54,Zo=t=>t+ol,yo={x0:-125,x1:36,z0:-86,z1:103},r5={x0:-124,x1:-14,z0:-84,z1:52},c5={x0:-56,x1:36,z0:4,z1:104},[wr,h1]=Eo.wall.points,Ka=Math.hypot(h1[0]-wr[0],h1[1]-wr[1]),Vo=H0(h1,[h1[0]-wr[0],h1[1]-wr[1]]);function Ve(t,o){return at(Vo,t,-o)}function y1(t,o){const[e,n]=M0(Vo,t,o);return[e,-n]}const cc=i1.frame.origin,Hi=i1.frame.toward,Is=H0(cc,[Hi[0]-cc[0],Hi[1]-cc[1]]);function Yn(t,o){return at(Is,t,o)}function i5(t,o){return M0(Is,t,o)}const Br=t=>{const o=B2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},qa=B2.mainParkingRing,xr=Br("picasso"),M1=Br("picasso-beach-lane"),xs=Br("picasso-access"),br=Br("bolivia"),d1=M1[0],yr=M1[M1.length-1],ka=Math.hypot(yr[0]-d1[0],yr[1]-d1[1]),za=H0(d1,[yr[0]-d1[0],yr[1]-d1[1]]);function Mn(t,o){return at(za,t,-o)}function nl(t,o){const[e,n]=M0(za,t,o);return[e,-n]}const Da=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],_n=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Mr=Eo.island.centre,sl=Eo.island.radius,Yi=Math.atan2(-Is.cz,-Is.cx),Xi=Math.atan2(-Vo.az,-Vo.ax),[ic,Zi]=Eo.centreRow.points,Oc=H0(ic,[Zi[0]-ic[0],Zi[1]-ic[1]]),l5=Math.atan2(Oc.az,Oc.ax),[lc,Ki]=Eo.southRow.points,h5=H0(lc,[Ki[0]-lc[0],Ki[1]-lc[1]]),al=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=Yn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Yi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=Yn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Yi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=at(Oc,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:l5+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Xi,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Xi,length:3.9,width:1.72,height:1.46,seed:.78}],k1=$n.centreRowPalms.items.map(t=>t.at),d5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],f5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],u5=Wo.parterre.corners,Hc=Jn.mouth.bollard;function wt(t,o){let e=lh(t,o)+ol;const[n,s]=Qo(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=eo((128-n)/5,0,1);e=e+(-.27-e)*a*eo((4-Math.abs(s))/1.5,0,1)}return e}function p5(t,o){const[e,n]=Qo(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=yo.x0&&t<=yo.x1&&o>=yo.z0&&o<=yo.z1&&(Se(t,o,qa)||Se(t,o,Da)||Se(t,o,_n)||Ko(t,o,xs)<=5.5||Ko(t,o,xr)<=7.5||Ko(t,o,M1)<=6.5||Ko(t,o,br)<=6))}function m5(t,o){if(!p5(t,o))return;let e=wt(t,o);const[n,s]=y1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;s>=d&&s<=l&&(e+=.12*eo((27-n)/2.2,0,1))}const[a,r]=nl(t,o);if(a>=0&&a<=ka&&r>=-2.95&&r<=-1.65&&(e+=.12),Se(t,o,_n)){const[,d]=M0(h5,t,o);if(d>=1.95&&d<=3.25)e+=.28*eo((d-1.95)/1.3,0,1);else if(d>3.25){const l=eo((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function v5(t,o,e=.28){for(const n of al){const s=t-n.x,a=o-n.z,r=Math.cos(n.angle),d=Math.sin(n.angle),l=s*r+a*d,p=-s*d+a*r;if(Math.abs(l)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function g5(t,o){if(t<yo.x0||t>yo.x1||o<yo.z0||o>yo.z1)return!1;let e=!1;const[n,s]=Qo(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&Ko(t,o,xs)<=.85&&(e=!0),!e&&(Se(t,o,qa)||Se(t,o,Da))&&(e=!0),!e&&Se(t,o,_n)&&(e=!0),!e&&(Ko(t,o,br)<=2.3||Ko(t,o,xr)<=2.75)&&(e=!0);const[a,r]=nl(t,o);if(!e&&a>=-1.5&&a<=ka+2.5&&r>=-2.7&&r<=1.65&&(e=!0),!e)return!1;const[d,l]=y1(t,o);if(d>=-Ka-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[p,x]=i5(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(x-3.2)<.42||Math.hypot(t-Mr[0],o-Mr[1])<sl+.35)return!1;for(const[i,c]of k1)if(Math.hypot(t-i,o-c)<.85)return!1;if(Se(t,o,d5)||Se(t,o,f5)||Se(t,o,u5)||v5(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-i,h=o-c,u=f*Vo.ax+h*Vo.az,v=-f*Vo.az+h*Vo.ax;if(Math.abs(u)<.78+.28&&Math.abs(v)<.56+.28)return!1}return!(Math.hypot(t-Hc[0],o-Hc[1])<.48)}const f1=93.6,Ja=f1-Nr.end,he=-.27,Qa=-Nr.across[0],Fs=Nr.risers.map(t=>f1-t),Sa=71.7,ja=123;function wa(t,o){return o<Qa?he*Fs.filter(e=>t>e).length/Fs.length:he*eo((t-Ja)/Nr.end,0,1)}function w5(t,o){const[e,n]=Qo(t,o);return e>=Sa&&e<=ja&&Math.abs(n)<=.95?wa(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?he:m5(t,o)}function x5(t,o){const[e,n]=Qo(t,o);return e>=64&&e<=ja+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||g5(t,o)}function hc(t,o){const[e,n]=de(t,o);return{x:e,z:n}}const b5=[[26,-.45,1.5],[29.7,-.45,1.5]],is=H0(Ta.center,Ta.forward),Xn=(t,o)=>at(is,t,o),rl=(t,o)=>M0(is,t,o),{beds:y5,openings:M5,doorway:dc,paving:Yc}=hh,Xc=[...Yc.sections,...b5],Wa=Xc.slice(1).flatMap(([t,o,e],n)=>{const[s,a,r]=Xc[n];return s<t?[{a:s,b:t,l:a,r:o,t:r,s:e}]:[]});function Ji(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=rl(t,o),s=.23;if(e<-7.6||e>Xc.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<Ta.opening/2-s;const a=Wa.find(d=>e<=d.b),r=(e-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*r+s&&n<a.t+(a.s-a.t)*r-s}const cl=M5.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],a=H0(o,[n,s]);return{...t,frame:a,mid:Math.hypot(n,s)*t.at}}),oo=H0([...pe.origin],[...pe.along]),Ye=pe.end,t1=[0,10,18,20.78,22.212226,23.61,29.5,Ye],Bo=t=>-.88552083*Math.max(0,(t-29.5)/(Ye-29.5)),Dn=(t,o=0)=>at(oo,t,o+Bo(t)),fc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(pe.gate-pe.ramp.end)/13.2];function ze(t){const o=Math.max(1,t1.findIndex(e=>e>=t));return fc[o-1]+(fc[o]-fc[o-1])*(t-t1[o-1])/(t1[o]-t1[o-1])}function Ur(t,o){const[e,n]=M0(oo,t,o);return[e,n-Bo(e)]}function k5(t,o){const[e,n]=Ur(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Ye&&Math.abs(n)<=1)return ze(e)}function z5(t,o){const[e,n]=Ur(t,o);if(!(e<-.5||e>Ye||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Ye-.45?.61:.77)}const S5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,a])=>at(oo,s,a)));function P5(t,o){const[e,n]=M0(oo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const I5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[a,r]=Dn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:a,z:r,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),A5=[{s:11.45,c:-2.34,y:2.29,nx:-oo.ax,nz:-oo.az},{s:26.68,c:1.04,y:2.03,nx:-oo.cx,nz:-oo.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[a,r]=at(oo,t,o);return{x:a,y:e,z:r,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),e1={x0:-186,x1:-117,z0:10,z1:126},_5={x0:-250,x1:-100,z0:-20,z1:140},G5=36.4552,T5=-5.05,[E5,q5]=Xn(-1.45,0),[D5,j5]=Xn(12,.14),ki=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...I5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...hc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...hc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...hc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:E5,z:q5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:D5,z:j5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function W5(t){if(!t)return null;const o=t.toUpperCase();return ki.find(e=>e.id===o)??null}const us={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},R1={grain:.019,halo:.032,fringe:0,distort:.103},Qi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function R5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const a=t.get(s);return a?Number(a):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in us?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Ba=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function C1(){const t=new bh(new Uint16Array(4),1,1,1);return t.format=gi,t.type=Lr,t.needsUpdate=!0,t}const te={uTime:{value:0},uSunDir:{value:new tt(0,1,0)},uSunColor:{value:new P0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new P0(.8,.6,.4)},uSkyZenith:{value:new P0(.1,.2,.4)},uSkyMid:{value:new P0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new P0(1,.5,.2)},uSkyGround:{value:new P0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:C1()},uProbeB:{value:C1()},uProbeC:{value:C1()},uProbeD:{value:C1()},uProbeOrigin:{value:new tt(0,0,0)},uProbeSize:{value:new tt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new $o(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new $o(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new $o(0,0,-100,1))},uGroundBounce:{value:new P0(.25,.14,.08)},uSkyWarm:{value:0}},zi=new qo;zi.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));zi.setAttribute("uv",new Ae([0,0,2,0,0,2],2));const C5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",G1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,L5=new yh(-1,1,1,-1,0,1),il=new wi,Si=new Y0(zi,void 0);Si.frustumCulled=!1;il.add(Si);function Pn(t,o,e={}){return new xi({vertexShader:C5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function In(t,o,e){Si.material=o,t.setRenderTarget(e),t.render(il,L5)}function jn(t,o,e={}){return new X2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Lr,format:gi,minFilter:b1,magFilter:b1,depthBuffer:!1,generateMipmaps:!1,...e})}const F5=`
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
}`,N5=`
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
}`;class V5{constructor(o,e){g0(this,"rt");g0(this,"tmp");g0(this,"gtao");g0(this,"blur");g0(this,"frame",0);this.rt=jn(o,e,{type:Bc}),this.tmp=jn(o,e,{type:Bc}),this.gtao=Pn(F5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new $e},uProj:{value:new $e},uRes:{value:new Pe(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Pn(N5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Pe(1/o,1/e)},uProjInv:{value:new $e}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,In(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),In(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const $5=`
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
}`,B5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class U5{constructor(o,e){g0(this,"down",[]);g0(this,"up",[]);g0(this,"downMat");g0(this,"upMat");g0(this,"levels",5);this.downMat=Pn($5,{tSrc:{value:null},uTexel:{value:new Pe},uClamp:{value:40}}),this.upMat=Pn(B5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Pe},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(jn(o/s,e/s)),this.up.push(jn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let a=e,r=n,d=s;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/d),In(o,this.downMat,this.down[g]),a=this.down[g].texture,r=this.down[g].width,d=this.down[g].height;let l=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,x=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/x),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,In(o,this.upMat,this.up[g]),l=this.up[g].texture,p=this.up[g].width,x=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const O5=`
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
}`,H5=`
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
}`,Y5=`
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
}`;class X5{constructor(o,e){g0(this,"merged");g0(this,"ldr");g0(this,"fxaa");g0(this,"merge");g0(this,"comp");this.merged=jn(o,e,{generateMipmaps:!0,minFilter:Mh}),this.ldr=jn(o,e,{type:Bc}),this.fxaa=Pn(Y5,{tSrc:{value:null},uRes:{value:new Pe(o,e)}}),this.merge=Pn(O5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Pe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new $o(0,0,0,0)},uGRes:{value:new Pe(o,e)}}),this.comp=Pn(H5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Pe(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:R1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:R1.halo},uFringe:{value:R1.fringe},uDistort:{value:R1.distort},uAutoExp:{value:1},uSunUV:{value:new tt},uSunCol:{value:new P0},uFlare:{value:1},uGlare:{value:new tt},uWarm:te.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,a,r,d,l,p){const x=this.merge.uniforms;x.tDepth.value=d??null,l&&(x.uNear.value=l.near,x.uFar.value=l.far),p&&x.uShaftRes.value.copy(p),x.tColor.value=e,x.tG.value=n,x.tAO.value=s,x.tShaft.value=a,x.tSSR.value=r,x.uAO.value=s?1:0,x.uShaft.value=a?1:0,x.uSSR.value=r?1:0,In(o,this.merge,this.merged)}finish(o,e,n,s,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=n,r.tExp.value=s,r.tG.value=a.gbuf,r.uCourt.value=a.court,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,In(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,In(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Z5=`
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
}`;class K5{constructor(){g0(this,"a",jn(1,1));g0(this,"b",jn(1,1));g0(this,"mat");g0(this,"first",1);this.mat=Pn(Z5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Pe(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,a,r){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=r,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(a,.1),d.uFirst.value=this.first,d.uSize.value.set(n,s),this.first=0,In(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ne={segments:24,rectangles:8,mats:4,air:4};function Ra(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ca(t){return{value:Array.from({length:t},()=>new $o(0,0,0,0))}}function L1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function J5(t){const o=L1(t,"section"),e=new Map;let n=0,s=0,a=0;for(const v of o.values()){e.set(v.id,L1(v.lanes,v.id+" lane")),L1(v.rectangles,v.id+" rectangle"),L1(v.mats,v.id+" mat");for(const b of v.lanes){if(b.pts.length<2)throw Error(`Empty lane ${v.id}/${b.id}`);n+=b.pts.length-1}s+=v.rectangles.length,a+=v.mats.length}Ra("lane segments",n,Ne.segments),Ra("rectangles",s,Ne.rectangles),Ra("mats",a,Ne.mats);const r=ca(Ne.segments),d=ca(Ne.segments),l=ca(Ne.rectangles),p=ca(Ne.rectangles),x=ca(Ne.rectangles),g=ca(Ne.mats),i={value:new $o(0,0,0,0)};let c=0,f=0,h=0;for(const v of o.values()){const b=e.get(v.id);for(const w of[...b.keys()].sort()){const y=b.get(w);let z=0;for(let k=1;k<y.pts.length;k++){const[m,M]=y.pts[k-1],[S,P]=y.pts[k],A=Math.hypot(S-m,P-M);if(!(A>0&&Number.isFinite(A)&&y.hw>0))throw Error(`Invalid segment ${v.id}/${w}/${k-1}`);r.value[c].set(m,M,S,P),d.value[c++].set(y.hw,y.front,z,y.kind),z+=A}}for(const w of v.rectangles)l.value[f].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),p.value[f].set(w.a0,w.a1,w.c0,w.c1),x.value[f++].set(w.kind,w.y,0,0);for(const w of v.mats)g.value[h].set(w.x,w.z,w.along,w.angle),i.value.setComponent(h++,w.across)}function u(v,b,w){var z,k;const y=(k=(z=e.get(v))==null?void 0:z.get(b))==null?void 0:k.pts;if(!(y!=null&&y[w])||!y[w+1])throw Error(`Missing paving axis ${v}/${b}/${w}`);return{value:new $o(...y[w],...y[w+1])}}return{segment:u,uniforms:{uLaneA:r,uLaneB:d,uRectA:l,uRectB:p,uRectC:x,uMatA:g,uMatAcross:i}}}const Q5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ne.air}]; uniform vec4 uAirB[${Ne.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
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
  for (int i = 0; i < ${Ne.air}; i++) {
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
  for (int i = 0; i < ${Ne.air}; i++) {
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
}`;class t3{constructor(o,e,n,s){g0(this,"rt");g0(this,"mat");g0(this,"frame",0);g0(this,"invVP",new $e);Ra("shaft air boxes",s.length,Ne.air),this.rt=jn(o,e);const a=Array.from({length:Ne.air},()=>new $o),r=Array.from({length:Ne.air},()=>new $o);s.forEach((d,l)=>{a[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),r[l].set(d.ax,d.az,d.density,d.height)}),this.mat=Pn(Q5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new $e},uCam:{value:new tt},uSunDir:{value:new tt},uSunColor:{value:new P0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a,r){const d=s.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=d.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=r,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,In(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const e3=`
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
}`;class o3{constructor(o,e,n){g0(this,"rt");g0(this,"mat");g0(this,"frame",0);this.rt=jn(o,e),this.mat=Pn(e3,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new $e},uProjInv:{value:new $e},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a){const r=this.mat.uniforms;r.tColor.value=n,r.tDepth.value=s,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,In(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const n3=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class s3{constructor(o,e){g0(this,"renderer");g0(this,"sceneRT");g0(this,"width",2);g0(this,"height",2);g0(this,"preset",us.balanced);g0(this,"caps");g0(this,"ao",null);g0(this,"shafts",null);g0(this,"ssr",null);g0(this,"bloom");g0(this,"exposure",new K5);g0(this,"comp");g0(this,"debugMat",Pn(n3,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));g0(this,"airs",[]);g0(this,"sun",null);g0(this,"sunColor",new P0(1,1,1));g0(this,"shaftGain",1);g0(this,"flare",1);g0(this,"glareWorld",null);g0(this,"glareAmt",0);g0(this,"glareV",new tt);g0(this,"hazeDensity",.03);g0(this,"hazeScale",1.1);g0(this,"preRender",[]);g0(this,"debug",null);g0(this,"fixedExposure",null);g0(this,"viewEV",0);g0(this,"sunUV",new tt);g0(this,"sunTmp",new tt);g0(this,"camera",null);g0(this,"shaftResV",new Pe(1,1));this.settings=e;const n=new kh({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=zh,n.outputColorSpace=Sh,n.shadowMap.enabled=!0,n.shadowMap.type=Ph,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=te.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let a=o*n,r=e*n;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(a*r)))*s;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var p,x,g,i;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(p=this.sceneRT)==null||p.dispose();const a=new Ih(o,e);a.type=Ah,this.sceneRT=new X2(o,e,{type:Lr,format:gi,count:2,samples:s,minFilter:b1,magFilter:b1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((x=this.ao)==null||x.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=r(n.gtao==="half"?.5:1);this.ao=new V5(c,f)}(g=this.shafts)==null||g.dispose();const[d,l]=r(n.rayScale);if(this.shafts=new t3(d,l,n.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=r(n.ssr==="half"?.5:1);this.ssr=new o3(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new U5(o,e),this.comp?this.comp.resize(o,e):this.comp=new X5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,a=this.settings();for(const i of this.preRender)i(s,o,e);this.camera=e,te.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const r=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&a.ao&&(this.ao.render(s,e,r,l),p=this.ao.rt.texture);let x=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,e,r,this.sun,this.sunColor,this.shaftGain)&&(x=this.shafts.rt.texture);let g=null;this.ssr&&a.reflections&&(this.ssr.render(s,e,d,r,l),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,d,l,p,x,g,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,e,n){var d;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let p=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(p=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(p=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(p=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(p=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(p=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(p=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(p=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=p,In(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),p=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new tt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&this.sunUV.set(p.x*.5+.5,p.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),p=this.glareWorld.clone().sub(this.camera.position),x=new tt(0,0,-1).applyQuaternion(this.camera.quaternion);p.dot(x)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const a=(d=this.camera)==null?void 0:d.position,r=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-X0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:r,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const g of this.preRender)g(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,e,a,d),l=this.ao.rt.texture);let p=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let x=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,r,a,d),x=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,r,d,l,p,x,a,e,this.shaftRes()),this.comp.merged.texture}}const Gn=Math.PI/180;function a3(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*Gn,d=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Gn,l=(23.439-4e-7*s)*Gn,p=Math.asin(Math.sin(l)*Math.sin(d)),x=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),i=((280.46061837+360.98564736629*s)%360+e)*Gn-x,c=o*Gn,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(i),h=Math.asin(f),u=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:h/Gn,azimuth:(u/Gn%360+360)%360}}function r3(t){const o=t.elevation*Gn,e=t.azimuth*Gn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function c3(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Gn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const i3={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Pa={el:NaN,az:NaN},gs={el:NaN,az:NaN};function t2(t){const o=i3[t],e=a3(new Date(o.when),G5,T5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(gs.el)&&Number.isFinite(gs.az)&&(e.elevation=gs.el,e.azimuth=gs.az),Number.isFinite(Pa.el)&&(e.elevation=Pa.el),Number.isFinite(Pa.az)&&(e.azimuth=Pa.az);const n=r3(e),s=new tt(n[0],n[1],n[2]).normalize(),a=c3(t==="golden"?Math.min(e.elevation,te.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new P0(a[0],a[1],a[2]);return te.uSunDir.value.copy(s),te.uSunColor.value.copy(r),te.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),te.uSkyHorizon.value.setRGB(...o.horizon),te.uSkyMid.value.setRGB(...o.mid),te.uSkyZenith.value.setRGB(...o.zenith),te.uSkyGlow.value.setRGB(...o.glow),te.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:r}}const l3=`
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
}`,h3=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,e2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${l3}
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
}`;function o2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?e2:e2.replace("layout(location = 1) out highp vec4 gNormal;","");return new xi({vertexShader:h3,fragmentShader:n,defines:e,uniforms:{uSunDir:te.uSunDir,uSunColor:te.uSunColor,uSkyHorizon:te.uSkyHorizon,uSkyMid:te.uSkyMid,uSkyGain:t?te.uSkyGain:{value:1},uExpTex:te.uExpTex,uSkyZenith:te.uSkyZenith,uSkyGlow:te.uSkyGlow,uSkyGround:te.uSkyGround,uSkyWarm:te.uSkyWarm,uDisc:{value:60}},side:Eh,depthWrite:!1,depthTest:!1,toneMapped:!1})}class d3{constructor(o){g0(this,"dome");g0(this,"cubeRT");g0(this,"cubeCam");g0(this,"capScene",new wi);g0(this,"pmrem");g0(this,"envRT",null);this.renderer=o;const e=new nn(1,3);this.dome=new Y0(e,o2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Y0(e,o2(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new _h(128,{type:Lr,generateMipmaps:!1}),this.cubeCam=new Gh(.1,10,this.cubeRT),this.pmrem=new Th(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class C0{constructor(){g0(this,"pos",[]);g0(this,"nor",[]);g0(this,"uv",[]);g0(this,"idx",[]);g0(this,"seeds",[]);g0(this,"seed",0);g0(this,"extra",{});g0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],p=a&&a[d]?a[d]:new Array(l).fill(0);for(let x=0;x<l;x++)this.extra[d].push(p[x])}return r}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,a=0,r=0,d){const l=La(o,e,s),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),x=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),g=this.vertex(o,l,a,r,d),i=this.vertex(e,l,a+p,r,d),c=this.vertex(n,l,a+p,r+x,d),f=this.vertex(s,l,a,r+x,d);this.tri(g,i,c),this.tri(g,c,f)}quadUV(o,e,n,s,a,r,d,l){const p=La(o,e,s),x=this.vertex(o,p,a[0],a[1]),g=this.vertex(e,p,r[0],r[1]),i=this.vertex(n,p,d[0],d[1]),c=this.vertex(s,p,l[0],l[1]);this.tri(x,g,i),this.tri(x,i,c)}box(o,e,n,s,a,r){this.quad([o,e,r],[s,e,r],[s,a,r],[o,a,r],o,e),this.quad([s,e,n],[o,e,n],[o,a,n],[s,a,n],-s,e),this.quad([s,e,r],[s,e,n],[s,a,n],[s,a,r],r,e),this.quad([o,e,n],[o,e,r],[o,a,r],[o,a,n],-n,e),this.quad([o,a,r],[s,a,r],[s,a,n],[o,a,n],o,-r),this.quad([o,e,n],[s,e,n],[s,e,r],[o,e,r],o,n)}obox(o,e,n,s,a,r,d,l){const p=-s,x=n,g=a/2,i=r/2,c=(w,y)=>[o+n*w+p*y,e+s*w+x*y],f=c(-g,-i),h=c(g,-i),u=c(g,i),v=c(-g,i),b=(w,y)=>this.quad([w[0],d,w[1]],[y[0],d,y[1]],[y[0],l,y[1]],[w[0],l,w[1]],0,d);b(h,f),b(u,h),b(v,u),b(f,v),this.quad([f[0],l,f[1]],[v[0],l,v[1]],[u[0],l,u[1]],[h[0],l,h[1]],0,0)}horizontal(o,e,n=!0,s,a=[]){const r=[...o];for(const i of a)r.push(...i);const d=o.map(i=>new Pe(i[0],i[1])),l=a.map(i=>i.map(c=>new Pe(c[0],c[1]))),p=_s.triangulateShape(d,l),x=n?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const i of r){const c=s?s(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],x,c[0],c[1])}for(const i of p){const c=r[i[0]],f=r[i[1]],h=r[i[2]];(f[0]-c[0])*(h[1]-c[1])-(f[1]-c[1])*(h[0]-c[0])<0===n?this.tri(g+i[0],g+i[1],g+i[2]):this.tri(g+i[0],g+i[2],g+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new qo;o.setAttribute("position",new Ae(this.pos,3)),o.setAttribute("normal",new Ae(this.nor,3)),o.setAttribute("uv",new Ae(this.uv,2)),o.setAttribute("aSeed",new Ae(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ae(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Z2(this.idx,1):new K2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function La(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],a=o[2]-t[2],r=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let p=s*l-a*d,x=a*r-n*l,g=n*d-s*r;const i=Math.hypot(p,x,g)||1;return p/=i,x/=i,g/=i,[p,x,g]}const f3=`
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
`,u3=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Pi(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=Ze.awnings.find(c=>c.id===e),s=A1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[a,r]=t?[...n.wall].reverse():n.wall,d=r[0]-a[0],l=r[1]-a[1],p=Math.hypot(d,l),x=s+n.height+n.drop,g=t||o?n.depth:Math.min(1.85,n.depth),i=x-n.drop*g/n.depth;return{start:`vec2(${a.map(f0).join(",")})`,along:`vec2(${f0(d/p)},${f0(l/p)})`,width:f0(p),top:f0(x),reach:f0(g),lip:f0(i)}}const ia=Pi(!0),la=Pi(!1),Tn=Pi(!1,!0),p3=`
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
  vec2 start = west ? ${ia.start} : (porch ? ${Tn.start} : ${la.start});
  vec2 along = west ? ${ia.along} : (porch ? ${Tn.along} : ${la.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ia.width} : (porch ? ${Tn.width} : ${la.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ia.top} : (porch ? ${Tn.top} : ${la.top});
  float lip = west ? ${ia.lip} : (porch ? ${Tn.lip} : ${la.lip});
  float reach = west ? ${ia.reach} : (porch ? ${Tn.reach} : ${la.reach});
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
`,m3=`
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
      vec2 axis = ${Tn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Tn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Tn.width},${Tn.width}+.10,along))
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
`;function T0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new qh({...o,clearcoat:1}):new Dh(o);return e.shadowSide=mo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=te.uTime,n.uniforms.uWind=te.uWind,n.uniforms.uSunDir=te.uSunDir,n.uniforms.uSunColor=te.uSunColor,n.uniforms.uBounce=te.uBounce,n.uniforms.uProbeOn=te.uProbeOn,n.uniforms.uProbeA=te.uProbeA,n.uniforms.uProbeB=te.uProbeB,n.uniforms.uProbeC=te.uProbeC,n.uniforms.uProbeD=te.uProbeD,n.uniforms.uProbeOrigin=te.uProbeOrigin,n.uniforms.uProbeSize=te.uProbeSize,n.uniforms.uPcss=te.uPcss,n.uniforms.uFlash=te.uFlash,n.uniforms.uCoverA=te.uCoverA,n.uniforms.uCoverB=te.uCoverB,n.uniforms.uGroundBounce=te.uGroundBounce,n.uniforms.uSkyWarm=te.uSkyWarm,t.uniforms)for(const x of Object.keys(t.uniforms))n.uniforms[x]=t.uniforms[x];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${u3}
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
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",a=s||t.key==="painted"||t.key==="timberDark"?p3:"";let r=n.fragmentShader;r=r.replace("#include <common>",`#include <common>
${f3}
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
`:"")+m3;r=r.replace("#include <lights_fragment_maps>",d?`#define ${d}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>t.key,e}function s0(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Un(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function I(t,o,e){return o+(e-o)*t()}function Z0(t,o,e){const[n,s]=de(t,o);return new tt(n,e,s)}const ye=t=>[t.x,t.y,t.z];function Ut(t,o,e,n,s=n,a=6){const r=e.clone().sub(o).normalize(),d=r.clone().cross(Math.abs(r.y)>.9?new tt(1,0,0):new tt(0,1,0)).normalize(),l=r.clone().cross(d),p=x=>d.clone().multiplyScalar(Math.cos(x*2*Math.PI/a)).addScaledVector(l,Math.sin(x*2*Math.PI/a));for(let x=0;x<a;x++){const g=p(x),i=p(x+1);if(a>=6&&n>=.01)for(const[c,f,h]of[[o,n,-1],[e,s,1]]){const u=ye(r.clone().multiplyScalar(h)),v=t.vertex(ye(c),u,0,0),b=w=>t.vertex(ye(c.clone().addScaledVector(w,f)),u,w.dot(d)*f,w.dot(l)*f);t.tri(v,b(h>0?g:i),b(h>0?i:g))}t.quad(ye(o.clone().addScaledVector(g,n)),ye(o.clone().addScaledVector(i,n)),ye(e.clone().addScaledVector(i,s)),ye(e.clone().addScaledVector(g,s)))}}const os=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function Or(t,o,e,n){function s(l,p,x){e(l,p,.005,.0015,3);const g=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+p.x*.9,f=i%2===0||o>=.75,h=.06+t()*.085,u=.023+t()*.025,v=.035+t()*.086,b=.045+t()*.075,w=g+.18*t();f&&n(l.clone().lerp(p,i/10),c,h,u,v,b,w)}if(x&&t()<.34)for(let i=0;i<6;i++)n(p,i*1.047,.044,.03,.055+t()*.029,.025,x)}function a(l,p,x,g,i=0){for(let c=0;c<8;c++){const f=c*2.4+p,h=l.clone().add(os(f,g*.58,x*(.34+t()*.31)));e(l,h,.017,.006,5);for(let u=0;u<5;u++){const v=f+u*.91-1.82,b=h.clone().add(os(v,g*(.34+t()*.45),x*(.08+t()*.35)));s(h,b,i)}}}function r(l,p,x,g){e(l,p,.026,.017),e(p,x,.018,.009);for(let i=0;i<8;i++){const c=x.clone().lerp(p,t()**2),f=c.clone().add(os(2.4*i,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let h=0;h<4;h++)s(f,f.clone().add(os(h*1.57,.12+t()*.15,t()*.43-.22)),g)}}function d(l,p,x){e(l,p,.133,.085,9);for(const g of x)e(p,g,.078,.051,9);for(let g=0;g<13;g++){const i=x[g%x.length],c=i.clone().add(os(g*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(os(g*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,f,.03,.013);for(let h=0;h<12;h++){const u=f.clone().add(os(h*2.4,.52,t()*.83-.31));e(f,u,.014,.004,4);for(let v=0;v<6;v++)s(u,u.clone().add(os(v,.28,t()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:d}}const n2=new tt(0,1,0),F1=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function v3(t,o){const e=new io;e.name="W1-planting";let n=s0(3090);const s=new C0,a=new C0,r=new C0;function d(u,v,b,w,y,z,k,m=2){const M=F1(v+Math.PI/2,1,0),S=F1(v,b,y);s.seed=k;const P=M.clone().multiplyScalar(8e-4);let A=[u.clone().sub(P),u,u.clone().add(P)];for(let E=1;E<=m;E++){const _=E/m,G=u.clone().addScaledVector(S,_).addScaledVector(n2,-z*_*_),T=w*(.035+.965*Math.sin(_*Math.PI)**.64),D=G.clone().addScaledVector(n2,-.24*T),W=[D.clone().addScaledVector(M,-T),G,D.clone().addScaledVector(M,T)];for(let q=0;q<2;q++)s.quadUV(ye(A[q]),ye(W[q]),ye(W[q+1]),ye(A[q+1]),[q/2,(E-1)/m],[q/2,_],[(q+1)/2,_],[(q+1)/2,(E-1)/m]);A=W}}const{climber:l,shrub:p,tree:x}=Or(()=>n(),o,(u,v,b,w,y)=>{if(Ut(a,u,v,Math.max(b,.007),Math.max(w,.0035),y),y===5&&u.y<.69)for(let z=1;z<=6;z++)d(u.clone().lerp(v,z/7),z*2.4+v.z,.118,.052,.095,.064,.29)},(u,v,b,w,y,z,k)=>{const m=k>.7?.93:u.y>1.55?1.57:1.17;d(u,v,b*m,w*m,y,z*m,k)});for(let u=11.82;u<25.6;u+=.245+n()*.1)p(Z0(u,-1.31,.678),u,.59+.19*n(),.22);n=s0(4094428816);for(const[u,v,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const w=Z0(u,-1.76,.67);for(let y=-2;y<=2;y++){const z=w.clone().lerp(Z0(u+y*.38,-1.68,.69+v),.62),k=Z0(u+y*.43,-1.73+n()*.14,.67+v+n()*.37);l(w,z,k,b)}}n=s0(3092);for(let u=-3;u<=3;u++)l(Z0(28.25,-1.76,.68),Z0(28.25+u*.18,-1.8,1.46),Z0(28.25+u*.41,-1.69,1.87+.17*n()),.91);n=s0(3685289768);for(const u of[19.13,23.93,24.33]){const v=Z0(u,-1.4,1.43+n()*.35);Ut(a,Z0(u+.09,-1.39,.67),v,.038,.023);for(let b=0;b<23;b++)d(v,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=s0(687629809);const g=Z0(7.5,-2.03,2.36);Ut(r,Z0(7.26,-1.85,1.37),g,.165,.121,9);for(let u=0;u<17;u++){const v=u*2.4,b=g.clone().add(F1(v,.48,.71-u*.056));Ut(a,g,b,.026,.015);for(let w=-8;w<=8;w++)d(b,v+w*.123,.69-.003*w*w,.047,.75-u*.044,.25+n()*.31,.33+n()*.29,4)}n=s0(2770714907);for(let u=6.57;u<8.82;u+=.31)p(Z0(u,-1.3,1.38),u,.19,.24,.81);n=s0(724199201);const i=Z0(11.84,-1.65,1.31);Ut(r,Z0(11.82,-1.54,.684),i,.14,.109,9);for(let u=0;u<19;u++){const v=u*2.4,b=.63+.15*n(),w=.95-.032*u;let y=i;for(let z=1;z<=20;z++){const k=z/20,m=i.clone().add(F1(v,b*k,w*k-.38*k*k));if(Ut(a,y,m,.009,.007,3),z>=3)for(const M of[-1,1])d(m,v+M*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);y=m}}n=s0(1164211280);for(const u of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(Z0(u,-1.53,.68),u,(u<14?1.51:.91)+.39*n(),.35,u<13?.81:.91);n=s0(3090);for(const u of[12.03,12.57,13.07,13.62,14.07])p(Z0(u,-1.43,.68),u,1.39+n()*.38,.29);n=s0(1925033327);const c=Z0(13.43,2.26,2.57);x(Z0(13.75,2.33,0),c,[Z0(13.04,2.37,3.15),Z0(13.79,2.13,2.96),Z0(13.39,1.76,3.34)]);const f=T0({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=mo;const h=new Y0(s.build(),f);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,e.add(h);for(const[u,v,b]of[["W1-bark",a,t.bark],["W1-palmBark",r,t.palmBark]]){const w=new Y0(v.build(),b);w.name=u,w.castShadow=w.receiveShadow=!0,e.add(w)}return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof Y0&&u.geometry.dispose();f.dispose()},e}const kr=H0(de(0,0),[22.77,45.73]),Us=(t,o=0)=>at(kr,t,-o);function ls(t,o){const[e,n]=M0(kr,t,o);return[e,-n]}const hs=t=>.85-.04*eo((t-2)/42,0,1),ts=[1.35,2.8],Fa=ts[0]-.38,zr=t=>{const o=eo((1.56-t)/.56,0,1);return ts[0]-(ts[0]-Fa)*o*o},ll=(t,o)=>ze(t)-.39*eo((o-1)/4.3,0,1);function g3(t,o){const[e,n]=ls(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,a]=Ur(t,o);if(s>=zr(a)&&s<=ts[1]&&a>=1&&a<=5.3)return ll(s,a);if(s<=0&&Math.abs(a)<=1)return hs(e)}if(n<=1.85||Qo(t,o)[0]<=2&&e<2)return hs(e)}}function w3(t,o){const[e,n]=ls(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[r,d]=Qo(t,o);return r<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[s,a]=Ur(t,o);return s<=.05&&Math.abs(a)<.76||s>zr(a)+.2&&s<ts[1]-.2&&a>.65&&a<5.05}const Qn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],x3=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ii=t=>fh.find(o=>o.id===t),Te=Ii("north-pool-gateway-patio"),vn=Ii("north-pool-gateway-planter"),bs=Ii("north-pool-gateway-west-bed"),Qe=Te.rise,s2=Te.face.thickness,uc=t=>(t.face.height??t.rise)+t.face.coping.height,T1=ur.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,o1=t=>Po(t.outline)>0?1:-1,E1=(t,o)=>pi(t,o),gn=dh(Te)[0],pn=H0(gn.foot,gn.up),On={r:.14,across:gn.width/2+.14,front:-.06,back:gn.run+.05},u1=Te.insetSteps[0],ss=E1(Te,u1.edge),zn={...u1,run:(u1.risers-1)*u1.tread,width:ss.length},rr=H0([(ss.a[0]+ss.b[0])/2-ss.n[0]*zn.run,(ss.a[1]+ss.b[1])/2-ss.n[1]*zn.run],ss.n);function hl(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((s,a)=>s-a)){const s=E1(t,n);n!==e+1&&o.push([s.a]),o[o.length-1].push(s.b),e=n}return o}function p1(t,o){const e=n=>{const[s,a]=t[n],[r,d]=t[n+1],l=Math.hypot(r-s,d-a);return[-(d-a)/l,(r-s)/l]};return t.map(([n,s],a)=>{const r=e(Math.max(0,a-1)),d=e(Math.min(t.length-2,a)),l=[r[0]+d[0],r[1]+d[1]],p=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*p,s+l[1]*p]})}const dl=hl(Te).map(t=>{const{inset:o,depth:e}=Te.planting,n=o1(Te),s=.1,a=(p,x)=>{const g=Math.hypot(x[0]-p[0],x[1]-p[1]);return[p[0]+(x[0]-p[0])*s/g,p[1]+(x[1]-p[1])*s/g]},r=t[t.length-1];Math.hypot(r[0]-bs.outline[0][0],r[1]-bs.outline[0][1])<.002&&(t=[...t,bs.outline[1]]);const d=t.length,l=[a(t[0],t[1]),...t.slice(1,-1),a(t[d-1],t[d-2])];return[...p1(l,n*(o-e/2)),...p1(l,n*(o+e/2)).reverse()]}),Zc=Ze.furniture.filter(t=>t.id.startsWith("station-")),Ua=Ze.climbers.find(t=>t.id==="gateway-patio-climber"),z1=.14,Ia={length:1.8,width:.9},b3=Ze.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Sr=Bh.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=Qn.find(r=>r.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],s=H0(e,[n[0]-e[0],n[1]-e[1]]),a=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:s,length:a,windows:t.parts.map(r=>({at:r.along,width:r.width??.95})),door:b3.find(r=>{const[d,l]=M0(s,...r.at);return Math.abs(l)<.1&&d>0&&d<a})}}),Kc=Qn.find(t=>t.id==="6265201UF1366N_part1").ring,[,m1,S1]=Kc,N1=H0(m1,[S1[0]-m1[0],S1[1]-m1[1]]),y3={frame:N1,width:M0(N1,...S1)[0],depth:(M0(N1,...Kc[5])[1]+M0(N1,...Kc[6])[1])/2},fl=(t,o)=>Math.hypot(t[0]-m1[0],t[1]-m1[1])<.001&&Math.hypot(o[0]-S1[0],o[1]-S1[1])<.001,M3=Te.edges.flatMap((t,o)=>t.kind==="house"?[E1(Te,o)]:[]),ul=(t,o)=>fl(t,o)||M3.some(e=>ea(...t,...e.a,...e.b)<.05&&ea(...o,...e.a,...e.b)<.05),V1=[...Te.outline,...vn.outline,...bs.outline,...T1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),Ai=(t,o)=>t>V1[0]-.5&&t<V1[2]+.5&&o>V1[1]-.5&&o<V1[3]+.5,a2=Math.min(...T1.map(t=>t[0]))-.3,r2=(t,o)=>Ai(t,o)&&(Se(t,o,Te.outline)||Se(t,o,vn.outline)||Se(t,o,bs.outline)||Se(t,o,T1)),pl=(t,o)=>{const[e,n]=M0(rr,t,o);return e>=0&&e<zn.run&&Math.abs(n)<=zn.width/2?e:void 0};function k3(t,o){if(!Ai(t,o))return;const e=pl(t,o);if(e!==void 0)return Qe*(Math.floor(e/zn.tread)+1)/zn.risers;if(!Se(t,o,Te.outline))return;const[n,s]=M0(pn,t,o);if(n>=0&&n<gn.run&&Math.abs(s)<=gn.width/2)return gn.riser*(Math.floor(n/gn.stair.tread+1e-9)+1);for(const{frame:a,door:r}of Sr)if(r!=null&&r.step){const[d,l]=M0(a,t,o),[p]=M0(a,...r.at);if(l>-.36-z1&&Math.abs(d-p)<r.width/2+.1)return Qe+r.step}return Qe}const ds=.2,z3=Te.edges.flatMap((t,o)=>{if(t.open||o===Te.openings[0].edge||o===u1.edge)return[];const{a:e,b:n,n:s}=E1(Te,o),a=t.kind==="house"?0:s2/2;return[{a:[e[0]+s[0]*a,e[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(t.kind==="house"?.14+z1:s2/2)+ds}]}),S3={a:at(pn,On.front+On.r,On.across),b:at(pn,On.back,On.across),r:On.r+ds},P3=[...z3,S3],pc=(t,o,e,n)=>Se(t,o,e)||e.some((s,a)=>ea(t,o,...s,...e[(a+1)%e.length])<n);function I3(t,o){if(!Ai(t,o))return;const e=Se(t,o,Te.outline)||pl(t,o)!==void 0;if(pc(t,o,bs.outline,ds)||pc(t,o,vn.outline,ds)||P3.some(n=>ea(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return A3(t,o)?!0:void 0;if(dl.some(n=>pc(t,o,n,ds-.05)))return!1;for(const n of Zc){const[s,a]=M0(H0(n.at,ml(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(s)<Ia.length/2+.1+ds&&Math.abs(a)<Ia.width/2+.6+ds)return!1}else if(Math.hypot(s,a)<.28+ds)return!1}return!0}const ml=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],c2=E1(vn,35),A3=(t,o)=>Se(t,o,T1)&&ea(t,o,...c2.a,...c2.b)>1.2,Bn=.5,js=6.19;function _3(t,o){const e=[],n=([T,D],W)=>[T,W,D],s=(T,D,W)=>n(at(t,T,D),W),a=(T,D,W)=>n(at(o,T,D),W),r=qn.steps.width/2,d=qn.steps.risers[0],l=qn.steps.end,p=ya.planter.ring,x=p.reduce((T,D,W)=>D[1]>p[T][1]?W:T,0),g=p.slice(x+1).map(T=>n(T,0)),i=g[0],c=g[g.length-1],f=s(d,-r,0),h=s(l,-r,Bn),u=s(js,-r,Bn),v=s(js,r,Bn),b=a(fe.end,fe.across[1],Bn),w=a(fe.end,1.05,Bn),y=[-139.4,Bn,99.8],z=[-141.1,0,99.8],k=s(js+1.6,-r,0),m=(T,D,W,q)=>e.push([T,D,W],[T,W,q]);m(f,h,y,c);for(let T=1;T<g.length;T++)e.push([g[T],y,g[T-1]]);e.push([i,y,w]),m(h,u,z,y),e.push([u,k,z],[z,w,y]);const M=n(Dn(Ye,-1),ze(Ye)),S=34.18,P=n(Dn(S,-1),ze(S)),A=n(Dn(S,-1.45),0);e.push([z,M,w],[z,A,M],[M,A,P]),m(i,w,b,a(.62,fe.across[1],0));const E=s(l,r,Bn),_=s(js,1.6,0);m(h,E,v,u),m(u,v,s(js+1.6,r,0),k),m(E,v,_,s(d,r,0)),e.push([v,_,s(js+1.6,r,0)]);const G=e.map(([T,D,W])=>{const q=D[0]-T[0],j=D[2]-T[2],R=W[0]-T[0],C=W[2]-T[2],V=q*C-j*R,O=D[1]-T[1],N=W[1]-T[1],$=(j*N-O*C)/V,B=(O*R-q*N)/V,H=Math.hypot($,1,B),Y=[$/H,1/H,B/H];return{a:T,b:D,c:W,dx:q,dz:j,ex:R,ez:C,det:V,normal:Y}});return{height(T,D){if(!(T<-146||T>-135||D<87||D>102))for(const{a:W,b:q,c:j,dx:R,dz:C,ex:V,ez:O,det:N}of G){const $=((T-W[0])*O-(D-W[2])*V)/N,B=((D-W[2])*R-(T-W[0])*C)/N;if($>=-1e-8&&B>=-1e-8&&$+B<=1+1e-8)return(1-$-B)*W[1]+$*q[1]+B*j[1]}},draw(T){for(const{a:D,b:W,c:q,det:j,normal:R}of G){const C=V=>T.vertex(V,R,V[0],V[2]);T.tri(C(D),C(j<0?W:q),C(j<0?q:W))}}}}const G3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],T3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_i=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],E3=x3;function i2(t){const[o,e,n,s]=mi(t);return(a,r,d=0)=>{if(a<o-d||a>n+d||r<e-d||r>s+d)return!1;if(Se(a,r,t))return!0;if(d>0){for(let l=0,p=t.length-1;l<t.length;p=l++)if(ea(a,r,...t[p],...t[l])<d)return!0}return!1}}function vl(t){const o=t.water,e=_s.area(o.map(([s,a])=>new Pe(s,a)));if(!Number.isFinite(e)||!e||o.some(([s,a],r)=>{const[d,l]=o[(r+1)%o.length],[p,x]=o[(r+2)%o.length];return d===s&&l===a||p===s&&x===a}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:i2(n),apron:i2(t.deck)}}const ys=vl({id:"north",centre:[-176.66,20.09],water:E3,deck:G3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Hr=vl({id:"middle",centre:[-128.57,91.95],water:T3,deck:_i,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),q3=ys.wet,D3=Hr.wet;function Pr(t,o){return ys.apron(t,o)||Hr.apron(t,o)}function gl(t){function o(n,s){t.beginPath();for(const[a,r]of n)t.lineTo(a,r);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function j3(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=gl(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");t.restore()}let mc;const wl=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function xl(){if(mc)return mc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=gl(o);for(const[r,d,l,p]of[[0,-189,8,ys],[1024,-141,80,Hr]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,r-d*e,-l*e),o.lineJoin="round",!r){const x=ur.surfaces.find(g=>g.id==="north-pool-lawn");n(x.outline,"#004000");for(const g of ur.surfaces)if(g.finish==="crazy-paving"){g.outline&&n(g.outline,"#400000");for(const i of g.lines??[]){o.beginPath();for(const[c,f]of i)o.lineTo(c,f);s(g.width,"#400000")}}}j3(o,p),o.restore()}const a=new _1(t);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=b1,mc=a,a}const[vc,l2]=ao.gateway.points,n1=H0(ao.lane.from,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),v1=H0(vc,[l2[0]-vc[0],l2[1]-vc[1]]),bl=-M0(v1,n1.ox,n1.oz)[1]/(v1.cx*n1.ax+v1.cz*n1.az),De=H0(at(n1,bl,0),[v1.cx,v1.cz]),se=H0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),ie=.6,ko=zo.end,Go=zo.risers,{foot:gc,toward:h2}=qn.steps,q1=H0(gc,[h2[0]-gc[0],h2[1]-gc[1]]),Je=H0(ta.axis.origin,ta.axis.along),Ir={id:"elena-south",name:"Calle Elena (south)",pts:U2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Jo=H0(fe.foot,[fe.toward[0]-fe.foot[0],fe.toward[1]-fe.foot[1]]),yl=_3(q1,Jo),Gi=15.8,Ca=[-154.45,99.4],Ar=at(Jo,Gi,0),Re=H0(Ca,[Ar[0]-Ca[0],Ar[1]-Ca[1]]),Fo=Math.hypot(Ar[0]-Ca[0],Ar[1]-Ca[1]),Ml={id:"eva-west",name:"Calle Eva",pts:[Ir.pts[Ir.pts.length-1],fe.foot,at(Jo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},kl={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ca],hw:.85,front:2.3,walk:[0,99],kind:2},rn=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ao.lane.from,ao.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ir,kl,Ml],y0=H0(po.frame.origin,po.frame.along),Yo=po.frame.length,O0=po.frame.halfWidth,W0=po.level.rise,Zn=W0+2.65,kn=.087,P1=.94,na=.94,Na=po.doors.map(t=>{const o=Math.max(t.along,po.level.rampLength+na+.26+t.width/2),e=t.width/2+.26+na/2;return{...t,along:o,bays:[o-e,o+e]}});function Jc(t,o,e=0){return Math.abs(o)<=O0+P1-e&&Na.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<na/2-e))}const $1=Za.points.map(([t,o])=>M0(y0,t,o)),Ce={a0:Yo,a1:($1[0][0]+$1[1][0])/2,hw:Math.abs($1[0][1]-$1[1][1])/2},W3={a0:-1.6},so={a0:Ce.a1,a1:Ce.a1+5,hw:1.7,path:.95},Xe=H0([-170.75,68.45],[.3,.954]),an=1.15,No=7.4,Me=1.45,fn=ie+2.85,Qc=[-176.66,20.09],ti=[-128.57,91.95],R3=-.16,ae={x0:-185,x1:-168.3,z0:10.6,z1:29.4},_o=[{id:"walk-apron",f:y0,a0:W3.a0,a1:.02,c0:-O0,c1:O0,kind:1,y:0},{id:"walkway",f:y0,a0:0,a1:Yo,c0:-O0,c1:O0,kind:2,y:W0},{id:"walk-court",f:y0,a0:Ce.a0,a1:Ce.a1,c0:-Ce.hw,c1:Ce.hw,kind:2,y:W0},{id:"miguel",f:Xe,a0:0,a1:No,c0:-Me,c1:Me,kind:2,y:ie},{id:"junction",f:H0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:y0,a0:so.a0,a1:so.a1-.5,c0:-.95,c1:so.path,kind:1,y:W0},{id:"miguel-return",f:Re,a0:-.25,a1:Fo,c0:-1.27,c1:1.27,kind:2,y:ie}];function C3(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=po.level;return o>e[0]?Math.min(1,t/n)*W0:W0*s.filter(a=>t>=a).length/s.length}function L3(t,o){return t<0?0:t>=fe.end?.5+(ie-.5)*Math.min(1,(t-fe.end)/(Gi-fe.end)):o>=fe.across[0]&&o<=fe.across[1]?.5*fe.risers.filter(e=>t>=e).length/fe.risers.length:.5*t/fe.end}function Ti(t,o){const e=k3(t,o);if(e!==void 0)return e;const n=w5(t,o);if(n!==void 0)return n;const s=o5(t,o);if(s!==void 0)return s;const a=k5(t,o);if(a!==void 0)return a;const r=g3(t,o);if(r!==void 0)return r;const[d,l]=M0(y0,t,o);if(d>=0&&d<=Yo&&Math.abs(l)<=O0)return C3(d,l);if(Jc(d,l))return W0+kn;if(d>Yo&&d<=Ce.a1&&Math.abs(l)<=Ce.hw||d>Ce.a1&&d<=so.a1+.3&&Math.abs(l)<=so.hw+.3)return W0;const[p,x]=M0(q1,t,o);if(p>=0&&p<=qn.steps.end&&Math.abs(x)<=qn.steps.width/2)return Bn*qn.steps.risers.filter(y=>p>=y).length/qn.steps.count;const g=yl.height(t,o);if(g!==void 0)return g;const[i,c]=M0(se,t,o);if(i>0&&Math.abs(c)<2.2)return i>=ko?ie:c>=zo.across[0]?ie*Go.filter(y=>i>=y).length/Go.length:ie*i/ko;const[f,h]=M0(Jo,t,o);if(f>=0&&f<Gi+1.1&&Math.abs(h)<1.1)return L3(f,h);const[u,v]=M0(Re,t,o);if(u>-.5&&u<=Fo&&Math.abs(v)<1.4)return ie;const[b,w]=M0(Xe,t,o);return b>-1&&b<No+1&&Math.abs(w)<2||Ms(kl,t,o).d<2?ie:0}function Ms(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<t.pts.length;a++){const r=t.pts[a],d=t.pts[a+1],l=d[0]-r[0],p=d[1]-r[1],x=Math.hypot(l,p);let g=((o-r[0])*l+(e-r[1])*p)/(x*x);g=Math.max(0,Math.min(1,g));const i=r[0]+l*g,c=r[1]+p*g,f=Math.hypot(o-i,e-c);f<n.d&&(n={d:f,s:s+g*x,side:Math.sign(l*(e-r[1])-p*(o-r[0]))}),s+=x}return n}function Ro(t,o,e,n=0){const[s,a]=M0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&a>=t.c0-n&&a<=t.c1+n}function ke(t,o,e,n,s){return[at(t,o,n),at(t,e,n),at(t,e,s),at(t,o,s)]}function F3(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],a=t.pts[n+1],r=a[0]-s[0],d=a[1]-s[1],l=Math.hypot(r,d),p=r/l,x=d/l,g=-x*o,i=p*o,c=.02;if(e.push([[s[0]-p*c+g,s[1]-x*c+i],[a[0]+p*c+g,a[1]+x*c+i],[a[0]+p*c-g,a[1]+x*c-i],[s[0]-p*c-g,s[1]-x*c-i]]),n>0){const f=[];for(let h=0;h<16;h++){const u=h/16*Math.PI*2;f.push([s[0]+Math.cos(u)*o,s[1]+Math.sin(u)*o])}e.push(f)}}return e}function So(t,o,e,n){const s=o.map(([a,r,d])=>[a,n??r-e,d]);if(s.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const r=(a+1)%4;t.quad(s[a],s[r],o[r],o[a])}}function Va(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let g=1;g<=e;g++){const i=o[g-1],c=o[g];for(let f=0;f<4;f++){const h=(f+1)%4;t.quad(i[f],i[h],c[h],c[f])}}const[n,s,a,r]=o[0];t.quad(r,a,s,n);const[d,l,p,x]=o[e];t.quad(d,l,p,x)}function sa(t,o){Va(t,o.map(({left:e,right:n,base:s,top:a})=>{if(!(a>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],a,e[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Le(t,o,e,n,s,a=[]){if(!(n>e))throw Error("Wall needs positive thickness");const r=[s,...a].map((g,i)=>{const c=g[0],f=g.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(g=g.slice(0,-1));const h=Po(g);if(!h)throw Error("Empty wall contour");return h>0==(i===0)?g:[...g].reverse()}),d=([g,i],c)=>{const[f,h]=at(o,g,c);return[f,i,h]},l=r.map(g=>g.map(([i,c])=>new Pe(i,c))),p=_s.triangulateShape(l[0],l.slice(1)),x=r.flat();for(const g of[-1,1]){const i=t.vertexCount,c=[o.cx*g,0,o.cz*g];for(const f of x)t.vertex(d(f,g<0?e:n),c,...f);for(const[f,h,u]of p)g>0?t.tri(i+f,i+h,i+u):t.tri(i+f,i+u,i+h)}for(const g of r)g.forEach((i,c)=>{const f=g[(c+1)%g.length];t.quad(d(i,e),d(f,e),d(f,n),d(i,n))})}const N3=()=>T0({key:"eva-mat",surface:`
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
}`}),V3=()=>T0({key:"eva-cover",surface:`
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
}`})),a=t(o.bark),r=new tt(0,1,0),d=M=>M.toArray();function l(M,S,P,A=P*.65){A=Math.max(A,.0035);const E=S.clone().sub(M).normalize(),_=E.clone().cross(Math.abs(E.y)>.96?new tt(1,0,0):r).normalize(),G=E.clone().cross(_),T=P>.036?8:3;let D=M.clone().addScaledVector(_,P),W=S.clone().addScaledVector(_,A);for(let q=1;q<=T;q++){const j=Math.PI*2*q/T,R=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),C=M.clone().addScaledVector(R,P),V=S.clone().addScaledVector(R,A);a.quad(d(D),d(C),d(V),d(W)),P>.024&&(a.quad(d(M),d(C),d(C),d(D)),a.quad(d(S),d(W),d(W),d(V))),D=C,W=V}}function p(M,S,P,A,E,_=0,G=n,T=1){if(P<.001)return;const D=Math.cos(S),W=Math.sin(S),q=M.clone().add(new tt(D*P,A,W*P*T)),j=M.clone().lerp(q,.49);j.y+=P*.21,s.seed=_+G();for(const R of[-1,1]){const C=j.clone().add(new tt(W*E*R,-E*.38,-D*E*R*T)),V=M.clone().lerp(q,.81).add(new tt(W*E*R*.66,P*.08,-D*E*R*T*.66));s.quadUV(d(M),d(C),d(V),d(q),[.5,0],[.5+R*.5,.48],[.5+R*.33,.81],[.5,1])}}function x(M,S,P,A=0,E=1){const _=n()*6;for(let G=0;G<P;G++){const T=S*(.51+.6*n());p(M,_+G*2.4,T,T*(n()*1.9-.96),T*(A?.43:.24),A,n,E)}}function g(M,S,P,A,E=0){const _=a.idx.length,G=s.idx.length;for(let T=0;T<A*(.55+e*.45);T++){const D=T*2.4,W=P*Math.sqrt(n()),q=M.clone().add(new tt(Math.cos(D)*W,S*(.5+n()*.51),Math.sin(D)*W));l(M,q,.009,.003);for(let j=1;j<=3;j++)x(M.clone().lerp(q,j/3),.089+P*.13,6);E&&n()<.23&&x(q,.048,7,E)}M.x>Fa-P-.12&&M.x<ts[1]+P+.12&&M.z>1&&(a.idx.length=_,s.idx.length=G)}for(const[M,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=M;P<S;P+=.14)g(new tt(P,ze(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=M+.51;P<S;P+=1.26+n()*.75)g(new tt(P,ze(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[M,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=M;P<S;P+=.26)g(new tt(P,M>32?.66:ze(M)+.26,M>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function i(M,S,P,A,E){const _=M.clone().add(new tt(Math.cos(S)*P,P*(.31+n()),Math.sin(S)*P));if(M.x<22?(A===3&&(_.y+=.76*P),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),E>.035){const G=M.clone().lerp(_,.43);G.y-=.09*P,G.x+=.11*P*Math.sin(S),l(M,G,E,E*.83),l(G,_,E*.83,E*.64)}else l(M,_,E,E*.64);if(A)for(let G=0;G<3;G++)i(_,S+G*2.1+n(),P*.66,A-1,E*.56);else{const G=M.x<22?.315:.263;for(let T=0;T<4;T++)x(M.clone().lerp(_,.25*(T+1)),G,9)}}const c=new tt(31.47,.82,-3.05),f=t(o.pot);for(let M=0;M<20;M++){const S=(P,A,E)=>[c.x+Math.cos(P*Math.PI/10)*A,E,c.z+Math.sin(P*Math.PI/10)*A];f.quad(S(M,.18,.82),S(M,.265,1.24),S(M+1,.265,1.24),S(M+1,.18,.82)),f.quad(S(M,.27,1.19),S(M,.27,1.26),S(M+1,.27,1.26),S(M+1,.27,1.19)),t(o.soil).quad(S(M,0,1.24),S(M+1,.27,1.24),S(M+1,.27,1.24),S(M,.27,1.24))}const h=new tt(31.31,2.14,-2.91);l(c,h,.042);for(let M=0;M<8;M++)i(h,M*2.4,.23+.03*M,1,.018);g(new tt(31.47,1.21,-3.05),.32,.21,14);const u=new tt(17.34,.87,-1.31),v=new tt(17.04,2.73,-1.03),b=new tt(17.37,1.63,-1.26),w=[[u,.135],[u.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(v,.22),.099],[v,.078]];for(let M=0;M<12;M++){let S=function(P,A){const[E,_]=w[P],G=A*Math.PI/6;return d(E.clone().add(new tt(Math.cos(G)*_,0,Math.sin(G)*_)))};for(let P=1;P<w.length;P++)a.quad(S(P-1,M),S(P,M),S(P,M+1),S(P-1,M+1));a.quad(d(v),S(4,M+1),S(4,M+1),S(4,M))}for(const M of[-1,1]){const S=b.clone().lerp(v,M<0?.39:.68),P=S.clone().add(new tt(M*.24,.32,.055)),A=P.clone().add(new tt(M*.46,.43,.19));l(S,P,.069,.054),l(P,A,.057,.039),i(A,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)i(v,M*2.4,.32+n()*.2,2,.028);for(let M=0;M<6;M++)i(v,M*1.04,.73+n()*.36,3,.081);for(let M=0;M<5;M++){const S=new tt(8.97+n()*.77,.83,-2.98+n()*.5),P=S.clone().add(new tt(n()*.48-.24,1.1+n(),n()*.54-.27));l(S,P,.094,.063);for(let A=0;A<9;A++){const E=.5+M*.82+A*Math.PI+.24*n(),_=P.clone().add(new tt(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));l(P,_,.03,.015);const G=.29+n()*.73,T=.53+n()*.91,D=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(E),q=Math.sin(E);for(const j of[-1,1]){let R=_,C=_.clone().add(new tt(q*.005*j,0,-W*.005*j));for(let V=1;V<=9;V++){const O=V/9,N=D*Math.pow(Math.sin(Math.PI*O),.56),$=.24*Math.sin(O*Math.PI),B=_.clone().add(new tt(W*G*O,T*O+$,q*G*O)),H=B.clone().add(new tt(q*N*j,-N*(.35+.27*Math.sin(O*11+M)),-W*N*j)),Y=(V-1)/9;if(V===1||V===9||(A+3*M+V*2+j)%13!==0)s.quadUV(d(R),d(B),d(H),d(C),[.5,Y],[.5,O],[.5+.5*j,O],[.5+.5*j,Y]);else{const ct=C.clone().lerp(H,.8);s.quadUV(d(R),d(B),d(ct),d(C),[.5,Y],[.5,O],[.5+.5*j,O],[.5+.5*j,Y])}R=B,C=H}}}}const y=s0(2706);function z(M){let S=M;const P=3+Math.floor(y()*5);for(let A=0;A<P;A++){const E=S.clone().add(new tt(y()*.13-.065,-.108,-.027));l(S,E,.008,.006);for(let _=0;_<6;_++){const G=.086+y()*.105;p(E,_*2.4+A,G,G*(y()-.72),G*.32,0,y)}S=E}}function k(M,S,P,A,E=1){const _=(T,D,W,q=0)=>x(T,D,W,q,E),G=M.clone().lerp(S,.68);M.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(M,G,.032),l(G,S,.024);for(let T=0;T<6;T++){const D=.28+.12*T,W=M.clone().lerp(G,D),q=T%2?1:-1,j=W.clone().add(new tt((.09+n()*.21)*q,.21+n()*.19,(M.z>0?-.06:.06)*E));for(let R=1;R<=3;R++){const C=W.clone().lerp(j,R/4),V=C.clone().add(new tt(q*(.06+.17*n()),n()*.29-.095,(M.z>0?-1:1)*.085*E));l(C,V,.005,.002),_(V,.165,6),A&&T>2&&n()<.42&&_(V,.065,6,A)}l(W,j,.009),_(j,.177,9),_(W,.126,6)}for(const T of[-1,1]){let D=S;for(let W=1;W<=12;W++){const q=S.clone().addScaledVector(P,W*T/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+M.x)-.095*n(),l(D,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&z(q);for(let j=0;j<6;j++){const R=q.clone().add(new tt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));l(q,R,.004),_(R,.194,8),_(q.clone().lerp(R,.49),.154,5),A&&n()<.71&&_(R,.099,9,A)}D=q}}}for(const[M,S,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new tt(M,ze(M),S),new tt(M,ze(M)+2.06,S-.04),new tt(M===16.63?1.34:M===22?1.02:1.81,0,0),P);k(new tt(27.6,.94,.94),new tt(27.6,2.78,.935),new tt(.78,0,0),1,.165),k(new tt(28.87,.86,-1.22),new tt(28.68,3.68,-1.19),new tt(1.49,0,0),1),k(new tt(33.73,.66,-2.05),new tt(34.33,3.38,-.89),new tt(0,0,1.32),1),k(new tt(11.27,.77,-5.43),new tt(11.24,2.67,-4.58),new tt(0,0,1.68),1),k(new tt(24.05,.63,1.69),new tt(24.09,2.74,2.16),new tt(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const S=new tt(M,.68,-2.03);for(let P=0;P<13;P++)p(S,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const S=new tt(M,ze(16.3)+.295,-1.13);for(let P=0;P<9;P++)p(S,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const M of[18.52,20.86]){const S=new tt(M,.65,4.1);l(S,S.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)g(S.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const m=new tt(17.86,3.17,3.82);l(new tt(18,.65,3.82),m,.103,.082);for(let M=0;M<14;M++){const S=M*2.4,P=Math.cos(S),A=Math.sin(S);let E=m;for(let _=1;_<=17;_++){const G=_/17,T=m.clone().add(new tt(P*G*1.43,2.37*G-(1.1+M*.128)*G*G,A*G*1.43));l(E,T,.013*(1-G*.8));for(const D of[-1,1])p(T,S+D*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);E=T}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new tt(M,ze(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)g(new tt(M,ze(M)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const $3=`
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
`,[B3,B1]=Wa,U3=`
  vec2 offsetMP=wp.xz-vec2(${f0(is.ox)},${f0(is.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${f0(is.ax)},${f0(is.az)})),
               dot(offsetMP,vec2(${f0(is.cx)},${f0(is.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${f0(Ta.paving.along[0])} && mp.x<${f0(Wa[0].a)} &&
       mp.y>=${f0(Ta.paving.across[0])} && mp.y<=${f0(Ta.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Wa.map(({a:t,b:o,l:e,r:n,t:s,s:a})=>`
    if(mp.x>=${f0(t)} && mp.x<${f0(o)}) bounds=mix(vec2(${f0(e)},${f0(s)}),vec2(${f0(n)},${f0(a)}),(mp.x-${f0(t)})/${f0(o-t)});`).join("")}
    bool apron=mp.x>=${f0(dc.along[0])} && mp.x<${f0(dc.along[1])} && mp.y<${f0(dc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${f0(Yc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${f0(B1.a)} && mp.x<${f0(B1.b)})
        right=mix(${f0(B3.s)},right,smoothstep(${f0(B1.a)},${f0(B1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${f0(Yc.columns)}*pitch/(right-bounds.x),mp.x-${f0(Wa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function wc(t){return t.slice(1).reduce((o,[e,n],s)=>{const[a,r]=t[s];return`(${o} + ${f0(+(e-a).toFixed(4))} * westRamp(${f0(r)},${f0(n)},p.y))`},f0(t[0][0]))}const g1=A1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Sl=ur.surfaces.find(t=>t.id==="north-pool-lawn-path"),O3=Sl.lines[0].slice(7,17),xc=g1.slice(1).map(([t,o],e)=>{const n=t-g1[e][0],s=o-g1[e][1],a=Math.hypot(n,s);return[-s/a,n/a]}),H3=g1.map(([t,o],e)=>{const[n,s]=xc[Math.max(0,e-1)],[a,r]=xc[Math.min(e,xc.length-1)],d=Sl.width/(1+n*a+s*r);return[t+d*(n+a),o+d*(s+r)]}),Y3=new $o(y0.ox,y0.oz,y0.ax,y0.az),Pl=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function d2(t=new P0(1,1,1),o="stucco"){return T0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:Y3}},surface:Pl+`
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
`;function X3(){const{risers:t,stepAcross:o}=po.level;return T0({key:"painted",surface:Pl+Il+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${f0(se.ax)},${f0(se.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${f0(se.ox)},${f0(se.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${f0(Go[0])} : (course < 1.5 ? ${f0(Go[1])} : ${f0(Go[2])});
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
  vec2 axis = vec2(${f0(y0.ax)},${f0(y0.az)});
  vec2 rel = wp.xz - vec2(${f0(y0.ox)},${f0(y0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${f0(t[1]-t[0])};
  float rise = ${f0(W0/t.length)};
  float indexStep = floor((along - ${f0(t[0])}) / pitch + .5);
  float lip = along - (${f0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${f0(t.length)}
      && across > ${f0(o[0])} && across < ${f0(o[1])}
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
`;function Z3(t){const o=Ze.hatches.find(a=>a.id==="np-east-deck-hatch"),n=ys.ladders.flatMap(([a,r])=>[a,r]).map(a=>`vec2(${a.map(f0).join(",")})`).join(","),s=X0.degToRad(o.turn);return T0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:xl()}},surface:Al+Q2+Vr+`
uniform vec4 uLaneA[${Ne.segments}]; uniform vec4 uLaneB[${Ne.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ne.rectangles}]; uniform vec4 uRectB[${Ne.rectangles}]; uniform vec4 uRectC[${Ne.rectangles}];
uniform vec4 uMatA[${Ne.mats}];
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
  for (int i = 0; i < ${Ne.segments}; i++) {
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
  for (int i = 0; i < ${Ne.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${f0(y0.ox)},${f0(y0.oz)})) < 0.01;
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
    float pathX = ${wc(O3)};
    float vergeX = ${wc(H3)};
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
    kind=eva.x<${f0(pe.ramp.end)} && eva.y>=${f0(pe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${f0(pe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${f0(Lo.miguelInset)};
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
    float pitch = upperEva ? ${f0(pe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${f0(Lo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${f0(Lo.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    // IMG_2806. A pebbled strip meets the red ramp and the bottom
    // riser. Estimate 140 mm from the tile pitch. Use the actual portal
    // axis so the surface ends at the masonry, without a second mesh.
    if (laneFinish>0.) {
      vec2 offset=p-vec2(${f0(y0.ox)},${f0(y0.oz)});
      vec2 axis=vec2(${f0(y0.ax)},${f0(y0.az)});
      float along=-dot(offset,axis);
      float across=abs(dot(offset,vec2(-axis.y,axis.x)));
      float aa=min(.07,northPixel.y*.55);
      float footBand=(1.-smoothstep(.14-aa,.14+aa,along))
        *(1.-smoothstep(${f0(O0)}-.025,${f0(O0)},across));
      float amount=max(border*laneFinish,footBand);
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
        vec3 stone=mix(vec3(.282,.268,.229),vec3(.46,.412,.341),footBand);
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
      vec2 q = p-vec2(${o.at.map(f0).join(",")});
      vec2 cs = vec2(${f0(Math.cos(s))},${f0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(f0).join(",")});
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
  for (int i = 0; i < ${Ne.mats}; i++) {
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
  ${$3}
  ${U3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function K3(t="terracotta"){return T0({key:t,surface:Al+`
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
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function J3(){return T0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Q3(){return T0({key:"roof",surface:`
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
}`})}function U1(t=new P0(.28,.14,.07),o="timber"){return T0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float bottom = ${f0(W0+kn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function td(){return T0({key:"glass",physical:!0,surface:`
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
}`})}function ed(){const t=T0({key:"awning",surface:`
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
}`});return e.side=mo,e}function _r(t=new P0(.2,.15,.11),o="bark"){return T0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function od(){return T0({key:"pot",surface:`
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
}`})}function Gr(t=null,o=new P0(.78,.78,.74),e="ceramic"){return T0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function nd(){return T0({key:"coping",surface:`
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
}`})}function sd(){return T0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ad(){return T0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function rd(){return T0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function cd({centre:t,depths:o,steps:e}){return T0({key:"water",uniforms:{uBasin:{value:new $o(...t,...o)},uFlight:{value:e?new $o(...e.start,...e.forward):new $o},uBend:{value:new tt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function id(){return T0({key:"pooltile",physical:!0,surface:`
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
}`})}function ld(){const t=T0({key:"lanternpane",transparent:!0,surface:`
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
}`})}function hd(){return T0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${f0(y0.ox)},${f0(y0.oz)});
  vec2 axis = vec2(${f0(y0.ax)},${f0(y0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${f0(Na.find(t=>t.side>0).bays[1])}
                          : ${f0(Na.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${f0(O0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${f0(W0+kn+.019)}) < .002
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
}`})}function dd(){return T0({key:"soilmound",surface:`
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
}`})}function fd(t,o,e){const n=t.painted,s=t.ironBlack,a=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Va(o(n),Array.from({length:25},(x,g)=>{const i=-5.22+g*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let x=0;x<12;x++){const g=-5.074+x*.079;e(a,11.51,11.55,g,g+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const x of[-5.66,-3.39]){e(n,11.65,11.78,x-.63,x+.63,4,5.92),e(a,11.63,11.66,x-.5,x+.5,4.1,5.72);for(let g=0;g<24;g++)e(a,11.592,11.633,x-.48,x+.48,4.11+g*.066,4.161+g*.066);e(n,11.55,11.79,x-.66,x+.66,5.73,5.85)}function r(x,g,i,c,f,h,u){const v=x-i/2,b=x+i/2,w=(k,m,M,S,P,A,E)=>e(k,m,M,g+(h>0?S:-P),g+(h>0?P:-S),c+A,c+E),y=u==="gate";y||w(t.glass,v,b,0,.035,0,f);for(const k of[v-.06,b])w(n,k,k+.06,-.012,y?.11:.122,-.04,f+.065);if(w(n,v-.09,b+.09,0,.11,f,f+.085),w(t.terracotta,v-.08,b+.08,0,.14,-.04,0),u==="grille"){for(let k=v;k<=b;k+=.106)w(s,k,k+.016,.118,.134,0,f);for(const k of[0,.19,f*.53,f-.18,f-.025])w(s,v,b,.104,.126,k,k+.024);for(const k of[v,b-.032])w(s,k,k+.032,.035,.14,0,f);w(a,x-.024,x+.024,.034,.06,0,f);return}const z=Math.ceil(i/.088);for(let k=0;k<z;k++){const m=v+k*i/z;w(k%5===1?t.timberBench:a,m,m+i/z-.003,.034,.063,.01,f)}for(const k of[v,x-.024,b-.048])w(a,k,k+.048,.06,.081,0,f);if(y){for(const k of[.01,f-.13])w(a,v,b,.064,.085,k,k+.112);w(t.brass,b-.14,b-.084,.064,.108,.89,1.04),w(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let k=.07;k<f-.06;k+=.06)w(a,v+.04,b-.04,.061,.09,k,k+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[x,g,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(x,g,i,1.58,1.55,1,"grille");for(const[x,g,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(x,g,i,4.19,1.56,1,"shutter");for(const[x,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(x,g,1.38,4.05,1.63,-1,"shutter");for(const[x,g,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,x,g,i-.22,i+.108,6.18,6.36),e(n,x,g,i-.16,i+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const x of[11.87,12.91])e(a,x,x+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const x of[29.55,31.97]){const g=x<31;e(n,g?x-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,g?x:32,g?29.68:x+.17,-1.86,-1.67,1.15,3.2),e(n,x-.03,x+.2,-1.9,-1.64,1.57,1.606)}Va(o(n),Array.from({length:43},(x,g)=>{const i=Math.cos(Math.PI*(1-g/42)),c=30.845+1.155*i,f=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const x of[27.19,27.94])e(n,x,x+.06,.875,1.035,.42,.998);for(const[x,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,x,g,.947,1.08,.41,.91),e(n,x,g,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const x of[31.86,32.056])for(const g of[-1.44,-1.226])e(s,x,x+.02,g,g+.02,2.58,2.89);const d=ei(new P0(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=V3();l.name="cast-lid";const p=o(l);for(let x=0;x<48;x++){let g=function(f,h){const u=29.99+Math.cos(f)*.192;return[u,ze(u)+h,-.63+Math.sin(f)*.192]};const i=x*Math.PI/24,c=(x+1)*Math.PI/24;for(const f of[1,-1]){const h=f>0?.004:-.01,u=[0,f,0],v=p.vertex([29.99,ze(29.99)+h,-.63],u,0,0),b=w=>p.vertex(g(w,h),u,.192*Math.cos(w),.192*Math.sin(w));p.tri(v,b(f>0?c:i),b(f>0?i:c))}p.quad(g(i,-.01),g(i,.004),g(c,.004),g(c,-.01))}for(const[x,g,i]of[[0,9.79,-1.06],[0,Fa,1.06],[ts[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=x;c<g;c+=.54){const f=Math.min(g,c+.54);e(n,c,f,i-.06,i+.06,.21,ze(c)+.114),e(n,c,f,i-.049,i+.049,ze(c)+.112,ze(c)+.124)}for(const x of[.45,26.08]){const g=ze(x);for(let i=0;i<57;i++)e(d,x-.055,x+.055,-1+i*.035,-.982+i*.035,g-.004,g+.007);for(const i of[x-.066,x+.055])e(d,i,i+.011,-1,1,g-.008,g+.008)}for(const[x,g,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=ze(x)+(x<4?.075:.007);e(d,x-i/2,x+i/2,g-i*.42,g+i*.42,c-.03,c),e(d,x-i*.46,x+i*.46,g-i*.38,g+i*.38,c,c+.004);for(let f=-5;f<=5;f++){const h=x+f*i*.075;e(d,h-.004,h+.004,g-i*.34,g+i*.34,c+.004,c+.006)}}for(const[x,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=ze(x),c=x===1.8?2.83:.61;if(e(t.ironGreen,x-.065,x+.065,g-.065,g+.065,i,i+c),e(t.lanternPane,x-.11,x+.11,g-.11,g+.11,i+c-.16,i+c+.042),e(s,x-.133,x+.133,g-.133,g+.133,i+c+.04,i+c+.086),c>1){for(let f=0;f<9;f++){const h=.18-.017*f;e(s,x-h,x+h,g-h,g+h,i+c+.086+f*.02,i+c+.106+f*.02)}e(t.steel,x-.16,x+.16,g-.02,g+.086,i+2.28,i+2.39)}}}const _l=()=>T0({key:"eva-pressed-clay",surface:t5+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${f0(pe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${f0(pe.face.porch)};
  bool tread=face==${f0(pe.face.tread)};
  float approach=smoothstep(${f0(pe.blendStart)},${f0(pe.end)},uv.x);
  float pitch=(porch||tread)?${f0(pe.porch.pitch)}:${f0(pe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${f0(pe.porch.halfJoint)}:mix(${f0(pe.clay.halfJoint)},${f0(pe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${f0(pe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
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
}`});function ud(t,o=1,e=!0){const n=new io;n.name="W2",n.position.set(oo.ox,0,oo.oz),n.rotation.y=Math.atan2(-oo.az,oo.ax);const s=_l(),a=Gl(),r=Ei(),d=new Map;function l(m){return d.has(m)||d.set(m,new C0),d.get(m)}function p(m,M,S,P,A,E,_){l(m).box(M,E,P,S,_,A)}function x(m,M,S,P,A,E=0,_=!1){const G=[M,...t1.filter(D=>D>M&&D<S),S];function T(D,W){return[D,ze(D)+E,W+(_?Bo(D):0)]}for(let D=1;D<G.length;D++){const W=G[D-1],q=G[D];l(m).quadUV(T(W,P),T(W,A),T(q,A),T(q,P),[W,P],[W,A],[q,A],[q,P])}}let g=0;for(const m of pe.drains)x(s,g,m-pe.drainHalfWidth,-1,1),x(t.ironBlack,m-pe.drainHalfWidth,m+pe.drainHalfWidth,-1,1),g=m+pe.drainHalfWidth;x(s,g,Ye,-1,1,0,!0);const i=m=>{const[M,S]=M0(oo,...at(Jo,pe.ramp.end,-m));return[M,.5,S]};l(s).quadUV([Ye,ze(Ye),Bo(Ye)-1],[Ye,ze(Ye),Bo(Ye)+1],i(1.05),i(-1.05),[Ye,-1],[Ye,1],[Ye+pe.gate-pe.ramp.end,1.05],[Ye+pe.gate-pe.ramp.end,-1.05]),x(t.lawn,0,9.9,-6,-1,.07);for(const[m,M,S]of[[0,Fa,3.6],[ts[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])x(r,m,M,1,S,.06);for(const[m,M,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){x(s,m,M,1,S);for(const P of[m-.11,M])p(a,P,P+.11,1.1,S,.25,ze(P)+.115)}x(s,20.78,23.61,-1.5,-1),x(s,11.45,16.3,-1.82,-1),x(s,9.9,11.45,-5.15,-1),p(a,9.79,9.9,-6,-1,.26,ze(9.9)+.12),x(r,9.9,11.45,-6,-5.15,.06),p(a,9.9,11.45,-5.25,-5.15,.26,.918),x(s,24.24,29.5,1,1.24),p(a,24.32,28.55,1.21,3.24,.3,.67);function c(m,M,S,P,A=2){p(a,m,M,S,P,0,ze((m+M)/2)+A)}c(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])c(m,m+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(a,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,M]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,m,M,-1.5,-1,0,ze(m)+.29);const P=ze(m)+.29;p(r,m+.066,M-.066,-1.5+.01,-1.078,P,P+.022),p(a,m,M,-1.078,-.992,P,P+.067);for(const A of[m,M-.066])p(a,A,A+.066,-1.5,-1.078,P,P+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(m,M,S,P,A,E,_=pe.face.tread){const G=l(t.terracotta),T=[[m,E,S],[m,E,P],[M,E,P],[M,E,S]],D=T.map(([q,,j])=>[q,A,j]);G.quad(D[3],D[2],D[1],D[0]);for(let q=0;q<4;q++){const j=(q+1)%4;G.quad(D[q],D[j],T[j],T[q])}const W=l(s);W.seed=_,W.quadUV([m,E,S],[m,E,P],[M,E,P],[M,E,S],[m,S],[m,P],[M,P],[M,S]),W.seed=pe.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,pe.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const h=(m,M)=>[m,ze(m)+M,Bo(m)-1],u=(m,M)=>[[30.82,M,-1.8],h(30.82,m),h(32,m),[32,M,-1.8]];So(l(t.painted),u(0,.805),0,.32);const v=N3();v.name="porch-mat",So(l(v),u(.015,.82),.015);for(const[m,M,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(E,_)=>[E,ze(E),_],A=E=>Bo(E)-1;l(s).quadUV(P(m,S),P(m,A(m)),P(M,A(M)),P(M,S),[m,S-Bo(m)],[m,-1],[M,-1],[M,S-Bo(M)])}function b(m,M,S,P,A,E){const _=(G,T)=>[G,ze(G)+A,T];So(l(E),[_(m,P),_(m,Bo(m)-1-S),_(M,Bo(M)-1-S),_(M,P)],0,.25)}const w=34.18,y=(m,M)=>[m,ze(m)+.19,M];b(32.08,w-.08,0,-2.27,.17,a),So(l(r),[y(32.08,-2.27),y(32.08,Bo(32.08)-1.081),y(w-.08,Bo(w-.08)-1.081),y(w-.08,-2.27)],.02);for(const m of[32,w-.08])b(m,m+.08,0,-2.27,.24,a);const z=(m,M)=>[m,ze(m)+.24,Bo(m)-1-M];So(l(a),[z(32.08,.081),z(32.08,0),z(w-.08,0),z(w-.08,.081)],.07),b(w,Ye,0,-1.96,.17,a),c(34.18,Ye,-2.32,-1.91,2.27);const k=Ye-32.94;l(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),x(s,29.5,Ye,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Va(l(t.painted),Array.from({length:31},(m,M)=>{const S=24.82+M*.047,P=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,P,.98],[S,P,1.32],[S,2.66,1.32]]}));for(const m of[24.9,26.02])p(a,m,m+.11,.986,1.31,.32,2.69);for(const[m,M]of[[24.24,24.9],[26.13,28.42]])p(a,m,M,1.006,1.262,2.61,2.716);p(a,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(a,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(a,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(a,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(a,31.91,32.04,.46,1.02,.31,6.26),p(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),fd(t,l,p),e&&zl(l,t,o);for(const[m,M]of d){const S=new Y0(M.build(),m);S.name=m===s?"W2-clay":m===a?"W2-lime":m===r?"W2-earth":"W2-"+(Object.keys(t).find(P=>t[P]===m)??(m.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function pd(t,o){const e=new io;e.name="W2-planting",e.position.set(oo.ox,0,oo.oz),e.rotation.y=Math.atan2(-oo.az,oo.ax);const n=new Map;zl(r=>(n.has(r)||n.set(r,new C0),n.get(r)),t,o);const s=new Set(Object.values(t)),a=Array.from(n,([r,d])=>{const l=new Y0(d.build(),r);return l.name="W2-"+(Object.keys(t).find(p=>t[p]===r)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const r of a)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},e}function yc(t,o,e,n,s,a=s*.86){const[r,d]=at(o,e,n);return{id:t,x:r,z:d,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:O1,across:H1}=po.pebbleMat,Tl={id:"B0",lanes:rn,rectangles:_o,mats:[yc("walkway",y0,(O1[0]+O1[1])/2,(H1[0]+H1[1])/2,(O1[1]-O1[0])/2,(H1[1]-H1[0])/2),yc("inner",Re,4.85,0,.76),yc("miguel",Xe,4.9,0,.8)]};function Mc(t){return{value:new $o(t.ox,t.oz,t.ax,t.az)}}function md(t){const o=J5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Mc(Jo),uSouth:Mc(Je),uGateway:Mc(De),uDeck:{value:new $o(ae.x0,ae.x1,ae.z0,ae.z1)}}}function Ns(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function El(t){return Ns(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const as={cervantes:Mi(0),west:de(2,0),eva:Dn(0),east:Dn(Ye),south:Xn(0,0),alberto:de(Sa,0)},Os=[{id:"B0",bounds:e1,joins:["cervantes","east","south","alberto"],surface:Tl},{id:"E1",bounds:Ns([as.alberto,de(ja,0)],6),joins:["alberto"]},{id:"W1",bounds:Ns([as.west,as.cervantes,de(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ns([Us(-2,-2),Us(-2,10.5),Us(53,-2),Us(53,10.5),as.west,as.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ns([as.eva,as.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ns(Wa.flatMap(({a:t,b:o,l:e,r:n,t:s,s:a})=>[Xn(t,e),Xn(t,s),Xn(o,n),Xn(o,a)]),4),joins:["south"]}],s1=El(Os.map(t=>t.bounds)),vd={x0:-245,x1:-75,z0:-35,z1:135},ql=El([vd,_5,Ns([[s1.x0,s1.z0],[s1.x1,s1.z1]],12)]),gd=Os.flatMap(t=>t.surface?[t.surface]:[]);function wd(t,o,e){const n=[{id:"W1",build:()=>v3(o,e)},{id:"W2",build:()=>pd(o,e)}],s=new Set(Os.map(r=>r.id));if(s.size!==Os.length)throw Error("Duplicate section ID");for(const[r,[d,l]]of Object.entries(as)){const p=Os.filter(x=>x.joins.includes(r));if(p.length!==2||p.some(({bounds:x})=>d<x.x0||d>x.x1||l<x.z0||l>x.z1))throw Error("Unpaired or uncovered join "+r)}const a=n.map(({id:r,build:d})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const l=Os.find(i=>i.id===r).bounds;let p;function x(){p==null||p.userData.dispose(),p=void 0}function g(i,c,f){const h=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!p&&h<=26)p=d(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&h>(f?26:32))x();else return!1;return!0}return{update:g,release:x}});return{update(r,d,l=!1){let p=!1;for(const x of a)x.update(r,d,l)&&(p=!0);return p},dispose(){for(const r of a)r.release()}}}function xd(){const t=Ci.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
`+t.slice(n)}function bd(t,o,e,n){const s=n??s1,a=n??ql,r=new tt((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(r),t.target.updateMatrixWorld();const d=r.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(r),l.updateMatrixWorld(!0);const p=l.matrixWorldInverse.copy(l.matrixWorld).invert(),x=n?[n]:Os.map(S=>S.bounds);let g=1/0,i=-1/0,c=1/0,f=-1/0;const h=new tt;for(const S of x)for(const P of[S.x0-3,S.x1+3])for(const A of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])h.set(P,E,A).applyMatrix4(p),g=Math.min(g,h.x),i=Math.max(i,h.x),c=Math.min(c,h.y),f=Math.max(f,h.y);let u=1/0,v=-1/0;for(const S of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const A of[n?-4:-1,14])h.set(S,A,P).applyMatrix4(p),u=Math.min(u,-h.z),v=Math.max(v,-h.z);l.left=g,l.right=i,l.bottom=c,l.top=f,l.near=Math.max(.5,u-5),l.far=v+5,l.updateProjectionMatrix();const b=i-g,w=f-c,y=e/Math.max(b,w),z=Math.min(e,Math.max(256,Math.ceil(b*y/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(w*y/64)*64));t.shadow.mapSize.set(z,k),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const m=l.far-l.near,M=Math.max(b,w)/e;return t.shadow.bias=-.05/m,t.shadow.normalBias=M*2.6,t.shadow.radius=1,te.uPcss.value.set(m,M,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:M}}const u2="villacana-pilot-settings-v2";class p2{constructor(o={}){g0(this,"value");g0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(u2)??"{}")}catch{}this.value={...Qi,...e,...o},this.value.quality in us||(this.value.quality=Qi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(u2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function yd(){const{scene:t}=await new uh().loadAsync(Yh("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(vs.x,vs.soil-.012,vs.z),t.rotation.y=vs.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Y0))return;const e=o.material,n=e.name==="banana-leaf";o.material=T0({key:e.name,params:{side:mo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),t}const Yr=A1.terraces.find(t=>t.id==="north-pool-north-patios"),D1=A1.terraces.find(t=>t.id==="north-pool-west-terrace"),ro=D1.rise,m2=D1.outline,Y1=D1.planting,As=Yr.rise,Md=Yr.planting;function Dl({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},a)=>{const r=t[a],d=t[(a+1)%t.length],l=Math.hypot(d[0]-r[0],d[1]-r[1]),p=(d[0]-r[0])/l,x=(d[1]-r[1])/l,g=(f,h=0)=>[r[0]+p*f+x*h,r[1]+x*f-p*h],i=o.find(f=>f.edge===a),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:s,point:g,dx:p,dz:x,len:l,solid:c,cut:i,rise:e}})}const jl=Dl(Yr),An=Dl(D1);function kd(t,o){const e=[],{thickness:n,coping:s}=D1.face;for(const{point:a,kind:r,dx:d,dz:l,len:p,cut:x,rise:g}of An){const i=(A,E,_,G,T,D,W)=>{const[q,j]=a((E+_)/2,(G+T)/2);A.obox(q,j,d,l,_-E,T-G,D,W)};if(!x){if(e.push(a(0)),r==="house")continue;i(t.stucco,-.04,p+.04,0,n,-.06,g-.005),r==="face"&&i(t.painted,-.04,p+.04,-s.overhang,n,g-.005,g+s.height);continue}const{stair:c,width:f}=x,h=g/c.risers,u=(c.risers-1)*c.tread;e.push(a(0),a(0,u),a(f,u),a(f));for(const A of[-n,f])i(t.stucco,A,A+n,0,u,-.06,g-.005),i(t.painted,A,A+n,0,u,g-.005,g+s.height);const v=(A,E,_)=>{const[G,T]=a(A,E);return[G,_,T]};for(let A=0;A<c.risers;A++){const E=A*c.tread,_=A*h,G=A===c.risers-1;i(t.terra,0,f,E,G?E+.04:u,_,_+h-(G?.004:0));const T=Math.round(f/(h*.8));o.quadUV(v(0,E-.002,_),v(f,E-.002,_),v(f,E-.002,_+h),v(0,E-.002,_+h),[0,0],[T,0],[T,1],[0,1])}const b=f-.08,w=.12,y=u+.35,z=A=>h+.9+(g-h)*(A-w)/(y-w);for(const A of[w,u/2,y]){const E=h*Math.min(c.risers,1+Math.floor(A/c.tread));i(t.ironB,b-.02,b+.02,A-.02,A+.02,E-.004,z(A)),i(t.ironB,b-.049,b+.049,A-.05,A+.05,E-.003,E+.012),i(t.ironB,b-.031,b+.031,A-.031,A+.031,E+.011,E+.037),i(t.ironB,b-.025,b+.025,A-.025,A+.025,z(A)-.067,z(A)-.036)}const k=t.ironB,m=.0225,M=A=>[v(b-m,A,z(A)-m),v(b+m,A,z(A)-m),v(b+m,A,z(A)+m),v(b-m,A,z(A)+m)],S=M(w-m),P=M(y+m);k.quad(...S),k.quad(P[3],P[2],P[1],P[0]);for(let A=0;A<4;A++){const E=(A+1)%4;k.quad(S[A],P[A],P[E],S[E])}}o.horizontal(e,ro),Pd(t,ro,o)}function zd(t){const o=new C0,e=[],{thickness:n,coping:s}=Yr.face,a=As;for(const{kind:r,point:d,dx:l,dz:p,solid:x,cut:g}of jl){const i=(w,y,z,k,m,M,S)=>{const[P,A]=d((y+z)/2,(k+m)/2);w.obox(P,A,l,p,z-y,m-k,M,S)};if(e.push(d(0)),r==="house")continue;for(const[w,y]of x){const z=w===0?w-.02:w,k=g&&w===0?y:y+.02;i(t.stucco,z,k,0,n,-.06,a-.005),r==="face"&&i(t.painted,z,k,-s.overhang,n,a-.005,a+s.height)}if(!g)continue;const{at:c,width:f,stair:h}=g,u=c+f,v=h.tread,b=a/h.risers;e.push(d(c),d(c,v),d(u,v),d(u)),i(t.stucco,c,u,0,v,-.06,b-.004),i(t.stucco,c,u,v,v+.04,b-.006,a-.004),o.horizontal([d(c),d(c,v),d(u,v),d(u)],b);for(const w of[0,v]){const y=w===0?b:a;i(t.painted,c,u,w-.004,w+.052,y-.018,y+.006)}for(const w of[c-n,u])i(t.stucco,w,w+n,n-.002,v,-.06,a-.005),i(t.painted,w,w+n,n,v,a-.005,a+s.height)}return o.horizontal(e,a),kd(t,o),o}const Wl=[0,.2,.7,.7],Rl=[.86,.2,1,.9],Cl=[0,0,.7,.7];function kc(t,o,e){const{at:n,turn:s=0}=Ze.furniture.find(c=>c.id===t),a=t==="nw-terrace-bistro"?".2,.205":".205,.2",r=s*Math.PI/180,d=Math.cos(r),l=Math.sin(r),[p,x,g,i]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${x}),vec2(${g/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${a}),.015,.455);`).join(`
`)}
    }
  }`}function zc(t,o){const{at:e,turn:n=0}=Ze.furniture.find(d=>d.id===t),s=n*Math.PI/180,a=Math.cos(s),r=Math.sin(s);return`{
    vec2 q=mat2(${a},${r},${-r},${a})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Sd(){return T0({key:"north-patio-stone",surface:Vr+`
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
  if(wn.y>.99 && abs(wp.y-${ro.toFixed(3)})<.001) {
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
}`})}function Pd(t,o,e){const n=t.painted;function s(f){const{at:h,turn:u=0}=Ze.furniture.find(m=>m.id===f),v=u*Math.PI/180,b=Math.cos(v),w=Math.sin(v);function y(m,M,S,P,A,E){const _=h[0]+b*m+w*M,G=h[1]-w*m+b*M;if(n.obox(_,G,b,-w,S,P,o+A,o+E),A>0){const T=(D,W)=>[_+(D*b*S+W*w*P)/2,o+A,G+(W*b*P-D*w*S)/2];n.quad(T(-1,-1),T(1,-1),T(1,1),T(-1,1))}}function z(m,M,S,P){for(const _ of[-1,1]){for(const G of[-1,1])y(m+_*(S/2-.048),M+G*(P/2-.048),.041,.041,0,.728);y(m,M+_*(P/2-.048),S-.112,.032,.667,.725),y(m+_*(S/2-.048),M,.032,P-.112,.667,.725)}const A=8,E=(S-.06)/A;for(const _ of[-1,1])y(m+_*(S/2-.015),M,.03,P,.725,.755),y(m,M+_*(P/2-.015),S-.06,.03,.725,.755);for(let _=0;_<A;_++)y(m+(_-3.5)*E,M,E-.004,P-.06,.726,.754)}function k(m,M,S,P=!1){const A=(E,_,G,T,D,W)=>P?y(m+_*S,M+E,T,G,D,W):y(m+E,M+_*S,G,T,D,W);for(const E of[-1,1])A(E*.205,-.2,.03,.03,0,.42),A(E*.205,.2,.03,.03,0,.865);A(0,0,.46,.46,.42,.455);for(let E=0;E<5;E++){const _=.485+E*.08;A(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:k}}const a=s("nw-terrace-table");a.table(...Wl),a.chair(0,-.42,-1);const[r,d]=Ze.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(r,d,1,0,.43,.43,o,o+.075),n.obox(r,d,1,0,.042,.042,o+.075,o+2.54),n.obox(r,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,h,u)=>{const v=f*Math.PI/8;return[r+u*Math.cos(v),o+h,d+u*Math.sin(v)]},p=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),x=f=>l(f,2.2,f%2?.054:.08),g=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(p(f),x(f),x(f+1),p(f+1)),e.quad(x(f),g(f),g(f+1),x(f+1));const i=s("nw-terrace-dining");i.table(...Rl);for(const f of[-1,1])for(const h of[-.25,.25])i.chair(.86+h,.2+f*.75,f);const c=s("nw-terrace-bistro");c.table(...Cl);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:a1,lantern:Id}=ph,Ks=H0(ao.lane.to,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Ll=.0101,yn=.742,Ad=(t,o)=>at(Ks,-t+Ll*o,o);function _d(t,o){if(Math.abs(t-Ks.ox)>2.1||Math.abs(o-Ks.oz)>2.1)return!1;const[e,n]=M0(Ks,t,o),s=-e+Ll*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Gd(t){const o=(e,n,s,a)=>{const r=a.map(([d,l])=>Ad(d,n*l));n<0&&r.reverse(),e.horizontal(r,s);for(let d=0;d<r.length;d++){const[l,p]=r[d],[x,g]=r[(d+1)%r.length];e.quad([l,-.012,p],[x,-.012,g],[x,s,g],[l,s,p])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,a=n?7.34:1.81,r=yn,d=.886,l=d-.006;o(t.painted,e,n?.5:.208,[[r,r],[s,r],[s,d],[d,d],[d,a],[r,a]]),n?o(t.coir,e,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,a],[l,a]]):o(t.coir,e,.138,[[l,l],[s,l],[s,a],[l,a]])}}function Td(t){const[,o,e]=rn.find(d=>d.id==="cervantes").pts,n=H0(o,[e[0]-o[0],e[1]-o[1]]),s=(d,l,p,x,g,i,c)=>{const[f,h,u,v]=ke(n,l,p,-g,-x),b=([w,y],z)=>[w,z,y];d.quad(b(v,i),b(u,i),b(u,c),b(v,c)),d.quad(b(h,i),b(f,i),b(f,c),b(h,c)),d.horizontal([f,h,u,v],c)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Uo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Uo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[a,r]=at(n,3.45,-1.385);t.coir.obox(a,r,n.ax,n.az,4.55,1.045,-.01,.138)}function Ed(t){const o=new C0,e=(a,r,d,l,p,x)=>{const[g,i]=at(Ks,-(a+r)/2,(d+l)/2);o.obox(g,i,Ks.ax,Ks.az,r-a,l-d,p,x)};o.seed=-1,e(.768,1.205,-yn,yn,-.006,.0015),o.seed=0,e(.9,1.06,-yn,yn,.0015,.003),o.seed=1,e(.9,.914,-yn,yn,.003,.006),e(1.046,1.06,-yn,yn,.003,.006);for(let a=0;a<=49;a++){const r=(a-24.5)*.03;e(.914,1.046,Math.max(-yn,r-.008),Math.min(yn,r+.008),.003,.006)}const n=T0({key:"elena-corner-drain",surface:`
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
}`}),s=new Y0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Uo(t,o,e,n,s,a,r){t.horizontal(ke(o,n,s,a,r),e,!1)}function qd(t){const{from:o,to:e}=ao.lane,n=H0(o,[e[0]-o[0],e[1]-o[1]]),s=(P,A,E,_,G,T,D)=>{const[W,q]=at(n,(A+E)/2,(_+G)/2);P.obox(W,q,n.ax,n.az,E-A,G-_,T,D)},a=(P,A,E,[_,G,T,D],[W,q,j,R])=>{s(P,_,G,T,D,A,E),_<W&&Uo(P,n,A,_,W,T,D),q<G&&Uo(P,n,A,q,G,T,D),T<j&&Uo(P,n,A,W,q,T,j),R<D&&Uo(P,n,A,W,q,R,D)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:r,height:d,width:l}=ao.gardenWindow,p=-1.5-l/2,x=-1.5+l/2,g=r+d;s(t.timberDark,19.675,19.715,p,x,r,g);for(let P=0;P<24;P++){const A=r+P*d/24;s(t.timberDark,19.713,19.73,p+.025,x-.025,A,A+d/24-.007),P>0&&Uo(t.timberDark,n,A,19.715,19.73,p+.025,x-.025)}s(t.painted,19.66,19.84,p-.045,x+.045,r-.075,r-.021),Uo(t.painted,n,r-.075,19.68,19.84,p-.045,x+.045),a(t.terra,r-.021,r+.005,[19.66,19.855,p-.053,x+.053],[19.66,19.84,p-.045,x+.045]);for(let P=0;P<=6;P++){const A=p+.02+P*(l-.04)/6;s(t.ironG,19.782,19.802,A-.009,A+.009,r,g)}for(const P of[r+.05,g-.055]){s(t.ironG,19.798,19.822,p,x,P,P+.023);for(const A of[p+.02,x-.02])s(t.ironG,19.672,19.8,A-.012,A+.012,P,P+.023)}const i=at(n,18.55,1.16),c=at(n,19.55,.819),f=c[0]-i[0],h=c[1]-i[1],u=Math.hypot(f,h);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,f/u,h/u,u,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201);for(const P of[-1,1]){const A=P*(O0+.125),E=(_,G,T,D,W)=>{const[q,j]=at(y0,(_+G)/2,A);t.painted.obox(q,j,y0.ax,y0.az,G-_,2*T,D,W),Uo(t.painted,y0,D,_,G,A-T,A+T)};E(-.325,-.29,.153,.776,1.633),E(-.339,.014,.182,1.633,1.67),E(-.357,.043,.201,1.67,1.75),E(-.367,.049,.206,1.75,1.768)}const{station:v,offset:b}=Id,w=(P,A,E,_,G,T)=>{s(t.ironB,P,A,E,_,G,T),Uo(t.ironB,n,G,P,A,E,_)};w(v-.044,v+.044,1.333,1.373,1.816,2.112);for(const P of[1.86,2.046])w(v-.018,20.076,1.35,1.389,P,P+.032);w(v-.016,v+.016,b-.016,1.35,1.971,2.001),w(v-.021,v+.021,b-.021,b+.021,1.95,2.04);const y=(P,A)=>{const E=P/28,_=E*Math.PI*1.7,G=.128-.105*E+(A<2?.009:-.009),[T,D]=at(n,v+(A===0||A===3?.011:-.011),1.208+G*Math.cos(_));return[T,1.93-G*Math.sin(_),D]};for(let P=0;P<28;P++)for(let A=0;A<4;A++){const E=(A+1)%4;t.ironB.quad(y(P,A),y(P,E),y(P+1,E),y(P+1,A))}t.ironB.quad(y(28,0),y(28,1),y(28,2),y(28,3));const z=(P,A,E)=>w(v-P,v+P,b-P,b+P,A,E);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const k=(P,A,E,_,G,T)=>{const D=(W,q,j,R=0)=>{const C=W%4<2?1:-1,V=(W+1)%4<2?1:-1,[O,N]=at(n,v+C*q-V*R,b+V*q+C*R);return[O,j,N]};for(let W=0;W<4;W++)if(P.quad(D(W,E,A),D(W+1,E,A),D(W+1,G,_),D(W,G,_)),T)for(const q of[W,W+1]){const j=q===W?T:-T,R=D(q,E+.002,A),C=D(q,E+.002,A,j),V=D(q,G+.002,_,j),O=D(q,G+.002,_);j>0?t.ironB.quad(R,C,V,O):t.ironB.quad(C,R,O,V)}};k(t.ceramic,2.065,.072,2.294,.112,.012),k(t.ironB,2.315,.121,2.369,.03,0),k(t.ironB,2.384,.014,2.404,.027,0),k(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((i[0]+c[0])/2+.15*n.cx,(i[1]+c[1])/2+.15*n.cz,f/u,h/u,u,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=a1,M=(P,A,E,_,G,T,D)=>s(P,m+A,m+E,_,G,T,D);M(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),M(t.painted,-.565,.565,1.925,2.04,.34,1.82),M(t.painted,-.63,.63,1.57,2.02,.055,.37),Uo(t.painted,n,.055,m-.63,m+.63,1.57,2.02),a(t.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),M(t.terra,-.475,.475,1.805,1.95,1.365,1.404),Uo(t.terra,n,1.365,m-.475,m+.475,1.805,1.925),Uo(t.stucco,n,1.81,m-.565,m+.565,2.04,2.415),a(t.painted,2.436,2.485,[m-.578,m+.578,1.851,2.395],[m-.565,m+.565,1.925,2.395]),a(t.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.578,m+.578,1.851,2.395]);for(const P of[.46,1.14,1.98,2.39]){M(t.ironG,-.557,.557,1.606,1.629,P,P+.018);for(const A of[-.548,.548])M(t.ironG,A-.01,A+.01,1.615,1.932,P,P+.018)}const S=(P,A,E)=>{const[_,G]=at(n,m+P,A);return[_,E,G]};for(let P=0;P<11;P++){const A=(P-5)*.109,E=P%2===1,_=(T,D)=>{const W=E?20:1,q=(j,R)=>{const C=Math.PI*(4*j/W+R/2+.25);return S(A+.013*Math.cos(C),1.608+.013*Math.sin(C),T+(D-T)*j/W)};for(let j=0;j<W;j++)for(let R=0;R<4;R++)t.ironG.quad(q(j,R),q(j+1,R),q(j+1,R+1),q(j,R+1))};if(!E){_(.4,2.409);continue}_(.4,1.526),_(1.654,2.409);const G=(T,D,W)=>{const q=Math.PI*T/8;return S(A+(.045+D)*Math.cos(q),W,1.59+(.069+D)*Math.sin(q))};for(let T=0;T<16;T++){for(const D of[1.598,1.618]){const W=D===1.618?T:T+1,q=2*T+1-W;t.ironG.quad(G(W,.008,D),G(q,.008,D),G(q,-.008,D),G(W,-.008,D))}for(const D of[-.008,.008]){const W=D<0?T:T+1,q=2*T+1-W;t.ironG.quad(G(W,D,1.618),G(q,D,1.618),G(q,D,1.598),G(W,D,1.598))}}}Gd(t),Td(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Dd(t,o){const e=new C0,n=(r,d,l,p,x,g)=>{const[i,c]=at(o,a1+r,(l+p)/2);e.obox(i,c,o.ax,o.az,d,p-l,x,g)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const r of[-.22,.22]){e.seed=0;for(const d of[r-.194,r+.194])n(d,.044,1.853,1.904,1.403,2.43);for(const d of[1.403,1.889,2.377]){n(r,.35,1.852,1.905,d,d+.052);const l=a1+r;d>1.404&&Uo(e,o,d,l-.172,l+.172,1.852,1.896)}for(let d=0;d<22;d++){e.seed=1+d+(r>0?22:0);const l=1.456+.039*d+(d>=11?.052:0),p=(g,i,c)=>{const[f,h]=at(o,a1+r+g*.174,1.852+i);return[f,l+c,h]},x=(g,i,c,f)=>e.quad(p(1,g,i),p(-1,g,i),p(-1,c,f),p(1,c,f));x(0,0,0,.007),x(0,.007,.003,.0115),x(.003,.0115,.048,.034),x(.048,.024,0,0)}}const s=T0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${a1};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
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
}`}),a=new Y0(e.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,t.add(a)}function jd(t,o){const{from:e,to:n}=ao.lane,s=H0(e,[n[0]-e[0],n[1]-e[1]]);Dd(t,s),Ed(t);const a=(S,P,A)=>{const[E,_]=at(s,S,P);return new tt(E,A,_)},r=s0(2461),d=new C0,l=[],p=[],x=new tt(0,1,0),g=(S,P,A,E)=>{const _=P.clone().sub(S).normalize(),G=new tt(-s.cx,0,-s.cz).cross(_).normalize(),T=_.clone().cross(G),D=(j,R,C)=>{const V=C*Math.PI/3;return j.clone().addScaledVector(G,R*Math.cos(V)).addScaledVector(T,R*Math.sin(V)).toArray()},W=S.clone().addScaledVector(_,-A*.55),q=P.clone().addScaledVector(_,E*.55);for(let j=0;j<6;j++)d.quad(D(W,A,j),D(W,A,j+1),D(q,E,j+1),D(q,E,j))},i=(S,P)=>{g(S,P,.007,.002);for(let A=0;A<9;A++){const E=S.clone().lerp(P,.2+.1*A),_=A*2.4+r()*.5,G=new tt(Math.cos(_),r()-.53,Math.sin(_)).normalize(),T=new mn().setFromUnitVectors(x,G);T.multiply(new mn().setFromAxisAngle(x,r()*Math.PI));const D=.061+.047*r();l.push(new $e().compose(E,T,new tt(D,D,D))),p.push(new P0(.066,.147,.031).multiplyScalar(.58+r()*.83))}},c=(S,P,A)=>{const E=new Ss(S),_=6*(S.length-1),G=E.getPoints(_),T=new tt(-s.cx,0,-s.cz),D=G.map((W,q)=>{const j=E.getTangent(q/_),R=T.clone().cross(j).normalize(),C=j.clone().cross(R),V=X0.lerp(P,A,q/_)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(O,N)=>{const $=N*Math.PI/5+.016*q,B=V*(1+.09*Math.cos(3*$+.13*q));return W.clone().addScaledVector(R,B*Math.cos($)).addScaledVector(C,B*Math.sin($)).toArray()})});for(let W=1;W<D.length;W++){const q=D[W-1],j=D[W];for(let R=0;R<10;R++)d.quad(q[R],q[(R+1)%10],j[(R+1)%10],j[R])}return G},f=a(28.33,1.875,1.015),h=c([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),f,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),u=[c([f,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),c([h[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),c([h[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),c([h[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),c([h[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const S of u)for(let P=0;P<7;P++){const A=S[Math.round((S.length-1)*(.13+.14*P))],E=new tt((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);i(A,A.clone().add(E).addScaledVector(new tt(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),E=a(P,A,.15),_=a(P,A,.35+r()*.09);g(E,_,.016,.011);for(let G=0;G<11;G++){const T=G*2.4+r()*.3,D=a(P+.105*Math.cos(T),A+.15*Math.sin(T),.43+r()*.21);i(E.clone().lerp(_,.35+.065*G),D)}}const v=[c([u[0][12],a(28.16,1.83,1.36),a(28.22,1.81,1.51)],.024,.008),c([u[0][20],a(27.87,1.83,1.48),a(27.91,1.85,1.67),a(27.86,1.84,1.83),u[2][15]],.028,.008),c([u[2][7],a(28.15,1.82,2.08),a(28.21,1.81,2.32),a(28.16,1.8,2.53)],.015,.004)],b=new tt(-s.cx,0,-s.cz),w=new tt(s.ax,0,s.az),y=(S,P,A,E,_)=>{const G=new mn().setFromUnitVectors(x,P.normalize());G.multiply(new mn().setFromAxisAngle(x,r()*Math.PI)),l.push(new $e().compose(S,G,new tt(A*E,A,A))),p.push(_)};for(const S of[...v,u[0],u[2],u[3],h.slice(15)])for(let P=2;P<S.length;P+=3){const A=S[P],E=r()*.18+.055,_=A.clone().addScaledVector(w,(r()-.5)*.3).addScaledVector(b,.045+r()*.105).addScaledVector(x,E);g(A,_,.005,.0018);for(let G=0;G<8;G++){const T=G*2.4+P,D=w.clone().multiplyScalar(Math.cos(T)).addScaledVector(b,.4+.65*Math.sin(T)).addScaledVector(x,r()-.9),W=new P0(.042,.087,.027).lerp(new P0(.145,.182,.044),r()**3);y(A.clone().lerp(_,.16+.12*G),D,.078+.046*r(),1.24,W)}}const z=(S,P,A,E)=>{const _=a(S,1.45,P);for(let G=0;G<212;G++){const T=.5+.5*Math.cos(G*2.39996),D=r()*Math.PI*1.26-.63*Math.PI,W=1.36*T-.36,q=Math.sqrt(1-W*W),j=w.clone().multiplyScalar(q*Math.sin(D)).addScaledVector(b,q*Math.cos(D)).addScaledVector(x,.85*W),R=_.clone().addScaledVector(j,A*.87),C=_.clone().addScaledVector(j,A*(.96+.12*r())).addScaledVector(x,.015+r()*.032);g(R,C,.003,.0016);const O=E&&r()<.29?new P0(.32,.35,.076):new P0(.059,.126,.038);for(let N=0;N<5;N++){const $=2.4*N+G,B=j.clone().multiplyScalar(.6).addScaledVector(x,.24+r()*.56).addScaledVector(b,.85*Math.cos($)).addScaledVector(w,.85*Math.sin($)),H=O.clone().multiplyScalar((.54+r()*.82)*(.82+.38*T));y(R.clone().lerp(C,.32+.17*N),B,.071+r()*.043,1.08,H)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const k=new qo;k.setAttribute("position",new Ae([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),k.setAttribute("uv",new Ae([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),k.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),k.computeVertexNormals();const m=new bi(k,o.leaves,l.length);l.forEach((S,P)=>{m.setMatrixAt(P,S),m.setColorAt(P,p[P])});const M=new Y0(d.build(),o.bark);M.name="elena-grille-cane",m.name="elena-grille-leaves";for(const S of[M,m])S.castShadow=S.receiveShadow=!0,t.add(S)}const Wd=new Set(Qn.map(t=>t.id)),Rd=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),D0=(t,o,e)=>[t,o,e],V0=(t,o,e)=>new tt(t,o,e);function Cd(){const t=T0({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function ln(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function wn(t,o){return Po(t)>0===o?t:[...t].reverse()}function Ld(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],a=t[(e+2)%t.length],r=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(r)<1e-4)continue;const d=r>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Sn(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,wt(e,n));return Number.isFinite(o)?o:-1}function Tt(t,o,e,n,s,a,r,d,l,p=d){if(a<=1e-4||r<=1e-4||l<=d)return;const x=-s,g=n,i=a*.5,c=r*.5,f=(z,k)=>[o+n*z+x*k,e+s*z+g*k],h=f(-i,-c),u=f(i,-c),v=f(i,c),b=f(-i,c),w=d-p,y=(z,k)=>t.quad(D0(z[0],d,z[1]),D0(k[0],d,k[1]),D0(k[0],l,k[1]),D0(z[0],l,z[1]),0,w);y(u,h),y(v,u),y(b,v),y(h,b),t.quad(D0(h[0],l,h[1]),D0(b[0],l,b[1]),D0(v[0],l,v[1]),D0(u[0],l,u[1])),t.quad(D0(u[0],d,u[1]),D0(v[0],d,v[1]),D0(b[0],d,b[1]),D0(h[0],d,h[1]))}function ue(t,o,e,n,s,a,r=s,d=a,l=Math.min(s,r),p=t,x=t){const g=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(g,i);if(c<.01||a<=s||d<=r)return;const f=g/c,u=-(i/c)*n*.5,v=f*n*.5,b=[o[0]-u,o[1]-v],w=[o[0]+u,o[1]+v],y=[e[0]-u,e[1]-v],z=[e[0]+u,e[1]+v],k=s-l,m=r-l;p.quadUV(D0(y[0],r,y[1]),D0(b[0],s,b[1]),D0(b[0],a,b[1]),D0(y[0],d,y[1]),[0,m],[c,k],[c,a-l],[0,d-l]),x.quadUV(D0(w[0],s,w[1]),D0(z[0],r,z[1]),D0(z[0],d,z[1]),D0(w[0],a,w[1]),[0,k],[c,m],[c,d-l],[0,a-l]),t.quadUV(D0(b[0],s,b[1]),D0(w[0],s,w[1]),D0(w[0],a,w[1]),D0(b[0],a,b[1]),[0,k],[n,k],[n,a-l],[0,a-l]),t.quadUV(D0(z[0],r,z[1]),D0(y[0],r,y[1]),D0(y[0],d,y[1]),D0(z[0],d,z[1]),[0,m],[n,m],[n,d-l],[0,d-l]),t.quad(D0(b[0],a,b[1]),D0(w[0],a,w[1]),D0(z[0],d,z[1]),D0(y[0],d,y[1])),t.quad(D0(y[0],r,y[1]),D0(z[0],r,z[1]),D0(w[0],s,w[1]),D0(b[0],s,b[1]))}function Ge(t,o,e,n,s,a=s,r=.08){const d=e[0]-o[0],l=e[1]-o[1],p=Math.hypot(d,l);if(p<.01)return;const x=d/p,g=l/p,i=-g,c=x,f=.02,h=[o[0]-x*f,o[1]-g*f],u=[e[0]+x*f,e[1]+g*f],v=n*.5,b=n*.34,w=r*.42;Va(t,[[D0(h[0]-i*v,s,h[1]-c*v),D0(h[0]-i*v,s+w,h[1]-c*v),D0(h[0]+i*v,s+w,h[1]+c*v),D0(h[0]+i*v,s,h[1]+c*v)],[D0(u[0]-i*v,a,u[1]-c*v),D0(u[0]-i*v,a+w,u[1]-c*v),D0(u[0]+i*v,a+w,u[1]+c*v),D0(u[0]+i*v,a,u[1]+c*v)]]),Va(t,[[D0(h[0]-i*v,s+w,h[1]-c*v),D0(h[0]-i*b,s+r,h[1]-c*b),D0(h[0]+i*b,s+r,h[1]+c*b),D0(h[0]+i*v,s+w,h[1]+c*v)],[D0(u[0]-i*v,a+w,u[1]-c*v),D0(u[0]-i*b,a+r,u[1]-c*b),D0(u[0]+i*b,a+r,u[1]+c*b),D0(u[0]+i*v,a+w,u[1]+c*v)]])}function To(t,o,e,n,s,a=[],r=n){const d=ln(e),l=Po(d);if(d.length<3||Math.abs(l)<.1||s<=n)return;const p=l>0?d:[...d].reverse(),x=a.map(ln).filter(c=>c.length>=3&&Math.abs(Po(c))>.05).map(c=>Po(c)<0?c:[...c].reverse());o.horizontal(p,s,!0,void 0,x),t.horizontal(p,n,!1,void 0,x);const g=n-r,i=(c,f)=>{const u=Po(c)>0===f?c:[...c].reverse();for(let v=0;v<u.length;v++){const b=u[v],w=u[(v+1)%u.length];Math.hypot(w[0]-b[0],w[1]-b[1])<1e-4||t.quad(D0(w[0],n,w[1]),D0(b[0],n,b[1]),D0(b[0],s,b[1]),D0(w[0],s,w[1]),0,g)}};i(p,!0);for(const c of x)i(c,!1)}function Fd(t,o,e,n,s=[]){const a=ln(e);if(a.length<3||Math.abs(Po(a))<.25)return;const r=wn(a,!0),d=s.map(ln).filter(l=>l.length>=3&&Math.abs(Po(l))>.1).map(l=>wn(l,!1));for(let l=0;l<r.length;l++){const p=r[l],x=r[(l+1)%r.length],g=x[0]-p[0],i=x[1]-p[1],c=Math.hypot(g,i);if(c<.1)continue;const f=i/c,h=-g/c,u=(p[0]+x[0])*.5+f*.06,v=(p[1]+x[1])*.5+h*.06;Tt(o,u,v,g/c,i/c,c+.16,.24,n-.06,n+.14)}if(d.length===0&&Ld(r)){const[l,p]=oa(r),x=n+.12,g=n+.72,i=r.map(([f,h])=>[ft(f,l,.34),ft(h,p,.34)]),c=r.map(([f,h])=>{const u=f-l,v=h-p,b=Math.hypot(u,v)||1;return[f+u/b*.14,h+v/b*.14]});for(let f=0;f<r.length;f++){const h=(f+1)%r.length;t.quad(D0(c[h][0],x,c[h][1]),D0(c[f][0],x,c[f][1]),D0(i[f][0],g,i[f][1]),D0(i[h][0],g,i[h][1]))}t.horizontal(i,g,!0)}else To(t,t,r,n+.02,n+.24,d)}function v2(t,o,e,n,s,a,r,d,l,p,x,g=!0){const i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Tt(i,e+r*.02,n+d*.02,s,a,p,.04,l+.04,l+x-.04),Tt(c,e+r*.032,n+d*.032,s,a,p+.06,.05,l,l+.05),Tt(c,e+r*.032,n+d*.032,s,a,p+.06,.05,l+x-.05,l+x);for(const h of[-.5,0,.5])Tt(c,e+s*(h*p)+r*.035,n+a*(h*p)+d*.035,s,a,.045,.05,l+.04,l+x-.04);if(Tt(f,e+r*.055,n+d*.055,s,a,p+.14,.11,l-.05,l+.01),g){const h=p*.44;for(const u of[-1,1]){const v=u*(p*.5+h*.5+.03);Tt(c,e+s*v+r*.04,n+a*v+d*.04,s,a,h,.04,l+.02,l+x-.02)}}}function Js(t,o,e,n,s,a,r,d,l,p,x,g,i=.035){Tt(e(t),n+d*(i*.5),s+l*(i*.5),a,r,x+.05,i,p-g*.5-.025,p+g*.5+.025),Tt(e(o),n+d*(i+.012),s+l*(i+.012),a,r,x,.024,p-g*.5,p+g*.5)}function no(t,o,e,n,s,a,r=s,d=a){const l=e[0]-o[0],p=e[1]-o[1],x=Math.hypot(l,p);if(x<.16)return;const g=a-.08,i=d-.08;if(g<=s+.05||i<=r+.05)return;const c=Math.min(.06,x*.15),f=l/x,h=p/x,u=[o[0]+f*c,o[1]+h*c],v=[e[0]-f*c,e[1]-h*c],b=Math.max(.02,n-.22);ue(t,u,v,b,s,g,r,i)}function g2(t,o){const e=ln(t),n=Math.abs(Po(e));if(e.length<3||n<1)return null;const s=wn(e,!0),a=s.length,r=[];for(let l=0;l<a;l++){const p=s[(l-1+a)%a],x=s[l],g=s[(l+1)%a],i=x[0]-p[0],c=x[1]-p[1],f=Math.hypot(i,c),h=g[0]-x[0],u=g[1]-x[1],v=Math.hypot(h,u);if(f<1e-4||v<1e-4)return null;const b=-c/f,w=i/f,y=-u/v,z=h/v,k=b+y,m=w+z,M=Math.hypot(k,m);if(M<.001)r.push([x[0]+b*o,x[1]+w*o]);else{const S=k/M,P=m/M,A=S*b+P*w,E=eo(o/Math.max(.35,A),o*.5,o*2.4);r.push([x[0]+S*E,x[1]+P*E])}}if(Po(r)<Math.max(.25,n*.2))return null;for(const l of r)if(!Se(l[0],l[1],s))return null;return r}function Qs(t,o,e,n,s=.14){const a=n-.08;if(a<=e+.1)return;const r=g2(o,s)??g2(o,s*.65);if(r){To(t,t,r,e,a);return}const d=wn(ln(o),!0);for(let l=0;l<d.length;l++){const p=d[l],x=d[(l+1)%d.length],g=x[0]-p[0],i=x[1]-p[1],c=Math.hypot(g,i);if(c<.6)continue;const f=-i/c,h=g/c,u=g/c,v=i/c,b=[p[0]+u*.2+f*s,p[1]+v*.2+h*s],w=[x[0]-u*.2+f*s,x[1]-v*.2+h*s];Se((b[0]+w[0])*.5,(b[1]+w[1])*.5,d)&&ue(t,b,w,.04,e,a)}}function Nd(t,o,e,n,s,a,r,d){const l=Math.hypot(n,s)||1,p=n/l,g=s/l,i=-p,c=r*.5,f=d*.5,h=D0(o-g*c,a-f,e-i*c),u=D0(o+g*c,a-f,e+i*c),v=D0(o+g*c,a+f,e+i*c),b=D0(o-g*c,a+f,e-i*c);t.quadUV(h,u,v,b,[0,0],[1,0],[1,1],[0,1])}function ks(t,o,e,n,s,a,r,d,l,p,x=.024,g,i=.025){const c=Math.hypot(a,r)||1,f=a/c,h=r/c,u=h,v=-f;if(g){const b=Math.max(.014,x-.004);Tt(o(g),n+f*(b*.5+.002),s+h*(b*.5+.002),u,v,l+i*2,b,d-p*.5-i,d+p*.5+i)}Nd(o(t.sign(e)),n+f*x,s+h*x,f,h,d,l,p)}function Vd(t,o,e,n,s,a,r){const d=Math.hypot(s,a)||1,l=s/d,p=a/d,x=-p,g=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const h of[-.72,.72]){const u=e+x*h,v=n+g*h;Tt(i,u+l*.2,v+p*.2,x,g,.055,.06,r-.06,r+.44),Tt(i,u-l*.22,v-p*.22,x,g,.055,.06,r-.06,r+.44),Tt(i,u-l*.01,v-p*.01,x,g,.05,.48,r+.41,r+.46),Tt(i,u+l*.02,v+p*.02,x,g,.045,.42,r+.61,r+.65),Tt(i,u+l*.2,v+p*.2,x,g,.045,.045,r+.44,r+.63),Ut(i,V0(u-l*.22,r+.42,v-p*.22),V0(u-l*.31,r+.86,v-p*.31),.022,.018,6)}Tt(i,e,n,x,g,f-.16,.04,r+.38,r+.42);for(const h of[.18,.06,-.06,-.18])Tt(c,e+l*h,n+p*h,x,g,f,.085,r+.44,r+.475);for(const[h,u]of[[-.24,.56],[-.27,.69],[-.3,.82]])Tt(c,e+l*h,n+p*h,x,g,f,.045,r+u-.04,r+u+.04)}function w2(t,o,e,n,s,a,r=1.36,d=1.02,l=1.32){const p=o(t.greyBin),x=o(t.base.ironBlack),g=o(t.base.steel),i=wt(e,n),c=-a,f=s,h=.1;for(const b of[-r*.38,r*.38])for(const w of[-d*.36,d*.36]){const y=e+s*b+c*w,z=n+a*b+f*w;Tt(x,y,z,s,a,.18,.08,i-.01,i+h*2)}const u=i+h*1.8,v=i+l-.14;Tt(p,e,n,s,a,r,d,u,v,i),Tt(p,e,n,s,a,r+.08,d+.08,v-.08,v+.02,i);for(const b of[-r*.28,0,r*.28])Tt(p,e+s*b,n+a*b,s,a,.06,d+.05,u+.08,v-.08,i);Tt(x,e,n,s,a,r+.04,d+.04,v+.02,v+.12),Tt(x,e,n,s,a,r-.08,d-.14,v+.12,i+l);for(const b of[-1,1])Tt(g,e+s*(b*(r*.5+.05)),n+a*(b*(r*.5+.05)),s,a,.08,.08,v-.24,v-.16)}function $d(t,o,e,n,s,a,r,d,l,p,x){const g=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),h=p*.5,u=l+x-h,v=10;for(let w=0;w<v;w++){const y=-h+p*w/v,z=-h+p*(w+1)/v,k=(y+z)*.5,m=Math.sqrt(Math.max(0,h*h-k*k)),M=z-y+.004;Tt(i,e+s*k+r*.02,n+a*k+d*.02,s,a,M,.04,l+.03,u+m);const S=h+.07,P=Math.sqrt(Math.max(0,S*S-k*k));Tt(g,e+s*k+r*.04,n+a*k+d*.04,s,a,M+.01,.06,u+m,u+P)}Tt(g,e+r*.06,n+d*.06,s,a,p+.2,.12,l-.07,l+.02);for(const w of[-1,1])Tt(c,e+s*(w*(h+.02))+r*.03,n+a*(w*(h+.02))+d*.03,s,a,.05,.05,l,u);const b=.065;for(const w of[-.72,-.36,0,.36,.72]){const y=w*h,z=u+Math.sqrt(Math.max(0,h*h-y*y))-.02;Ut(f,V0(e+s*y+r*b,l+.01,n+a*y+d*b),V0(e+s*y+r*b,z,n+a*y+d*b),.012,.012,6)}for(const w of[l+.35,u])Ut(f,V0(e-s*h+r*b,w,n-a*h+d*b),V0(e+s*h+r*b,w,n+a*h+d*b),.012,.012,6)}function xa(t,o,e,n,s,a,r,d,l,p,x,g=.22){const i=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),h=o(t.base.timberDark),u=p*.5,v=Math.min(u,x*g),b=l+x-v,w=10;for(let y=0;y<w;y++){const z=-u+p*y/w,k=-u+p*(y+1)/w,m=(z+k)*.5,M=k-z+.004,S=m/u,P=b+v*Math.sqrt(Math.max(0,1-S*S));Tt(f,e+s*m+r*.018,n+a*m+d*.018,s,a,M,.036,l+.02,P),Tt(c,e+s*m+r*.032,n+a*m+d*.032,s,a,M,.022,l+.05,P-.03);const A=u+.08,E=m/A,_=b+(v+.08)*Math.sqrt(Math.max(0,1-E*E));Tt(i,e+s*m+r*.048,n+a*m+d*.048,s,a,M+.012,.08,P,_)}for(const y of[-1,1])Tt(i,e+s*(y*(u+.045))+r*.042,n+a*(y*(u+.045))+d*.042,s,a,.09,.075,l,b+.02),Tt(h,e+s*(y*(u-.02))+r*.038,n+a*(y*(u-.02))+d*.038,s,a,.036,.035,l+.03,b);Tt(h,e+r*.04,n+d*.04,s,a,.036,.035,l+.03,l+x-.04),Tt(i,e+r*.06,n+d*.06,s,a,p+.2,.12,l-.055,l+.015),Tt(f,e+r*.04,n+d*.04,s,a,p+.14,.04,l-.075,l-.055)}function Bd(t,o){const e=el(),n=o(t.plaster),s=o(t.base.soil),[a,r]=e.s,d=e.wall*.5,l=e.o[0]-d,p=e.o[1]+d,x=(l+p)*.5,g=(i,c,f,h,u)=>{const v=de(i[0],i[1]),b=de(c[0],c[1]),w=wt(v[0],v[1]),y=wt(b[0],b[1]);ue(f,v,b,h,w-.3,w+u,y-.3,y+u)};g([a,l],[r,l],n,e.wall,e.height),g([a,p],[r,p],n,e.wall,e.height),g([a+d,l-d],[a+d,p+d],n,e.wall,e.height),g([r-d,l-d],[r-d,p+d],n,e.wall,e.height),g([a+d,x],[r-d,x],s,Math.abs(l-p)-e.wall,e.height-.06)}function Ud(t,o,e){const n=o(t.base.ironBlack),s=o(t.base.steel),[a,r]=Eo.wall.points,d=Zo(Eo.wall.top),l=.26,p=Math.max(1,Math.round(Ka/12)),x=(r[0]-a[0])/Ka,g=(r[1]-a[1])/Ka,i=Array.from({length:p+1},(z,k)=>{const m=k/p,M=ft(a[0],r[0],m),S=ft(a[1],r[1],m),P=l*.5;return{u:m*Ka,g:wt(M,S),left:[M+g*P,S-x*P],right:[M-g*P,S+x*P]}}),c=(z,k,m,M,S,P)=>e.quadUV(D0(z[0],k-.3,z[1]),D0(M[0],S-.3,M[1]),D0(M[0],d,M[1]),D0(z[0],d,z[1]),[m,-.3],[P,-.3],[P,d-S],[m,d-k]);for(let z=0;z<p;z++){const k=i[z],m=i[z+1];c(m.left,m.g,m.u,k.left,k.g,k.u),c(k.right,k.g,k.u,m.right,m.g,m.u)}const f=i[0],h=i[p];c(f.left,f.g,0,f.right,f.g,l),c(h.right,h.g,0,h.left,h.g,l),Ge(e,a,r,l+.08,d,d,.09);const u=Math.min(...i.map(z=>z.g))-.3;no(o(t.plaster),a,r,l,u,d);const v=Vo.ax,b=Vo.az,w=-Vo.cx,y=-Vo.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[k,m]=Ve(z,l*.5),S=wt(k,m)+.16,P=.24;Tt(e,k+w*.01,m+y*.01,v,b,P+.07,.03,S-.035,S+P+.035),Tt(n,k+w*.022,m+y*.022,v,b,P,.024,S,S+P);for(const A of[.33,.67])Tt(s,k+w*.034,m+y*.034,v,b,P-.02,.014,S+P*A-.01,S+P*A+.01)}}function Od(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=Eo.gatehouse.ring,[r,d]=oa(a),l=wt(r,d),p=Sn(a),x=l+Eo.gatehouse.height;To(e,e,a,p-.3,x,[],l),Qs(n,a,p-.3,x,.14);const g=wn(ln(a),!0);for(let i=0;i<g.length;i++){const c=g[i],f=g[(i+1)%g.length],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=u/v,w=-h/v;Tt(s,(c[0]+f[0])*.5+b*.05,(c[1]+f[1])*.5+w*.05,h/v,u/v,v+.16,.16,x-.14,x-.03),Ge(e,c,f,.3,x,x,.1)}for(const i of Oo.windows){const c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=h/v,w=u/v;let y=u/v,z=-h/v;const k=ft(c[0],f[0],i.along),m=ft(c[1],f[1],i.along);(k-r)*y+(m-d)*z<0&&(y=-y,z=-z),$d(t,o,k,m,b,w,y,z,l+i.sill,i.width,i.height)}{const i=Oo.plaque,c=a[i.face[0]],f=a[i.face[1]],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u),b=h/v,w=u/v;let y=u/v,z=-h/v;const k=ft(c[0],f[0],i.along),m=ft(c[1],f[1],i.along);(k-r)*y+(m-d)*z<0&&(y=-y,z=-z),Js(t.base.ceramicWhite,t.base.ceramicBlue,o,k,m,b,w,y,z,l+i.y,i.width,i.height)}for(const i of Oo.wings){const c=i.from,f=i.to,h=wt(c[0],c[1]),u=wt(f[0],f[1]);ue(e,c,f,i.thickness,h-.3,h+i.heights[0],u-.3,u+i.heights[1],Math.min(h,u)),Ge(e,c,f,i.thickness+.06,h+i.heights[0],u+i.heights[1],.07),no(n,c,f,i.thickness,h-.3,h+i.heights[0],u-.3,u+i.heights[1])}{const[i,c]=Oo.plinth.at,[f,h]=Oo.plinth.face,u=Math.hypot(f,h)||1,v=f/u,b=h/u,w=-b,y=v,z=wt(i,c),k=Oo.plinth.width,m=Oo.plinth.height,M=Oo.plinth.depth;Tt(e,i,c,w,y,k,M,z-.3,z+m,z),Tt(n,i,c,w,y,k-.16,M-.16,z-.3,z+m-.06,z),Tt(e,i,c,w,y,k+.08,M+.08,z+m,z+m+.06,z),ks(t,o,"picasso",i+v*(M*.5),c+b*(M*.5),v,b,z+m-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=Oo.pillar,[c,f]=[-111.8,-64.1],[h,u]=i.face,v=Math.hypot(h,u)||1,b=h/v,w=u/v,y=-w,z=b,k=wt(c,f)+.22,m=.38,M=1.55;Tt(n,c,f,y,z,m,m,k-.5,k+M,k),Tt(n,c,f,y,z,m+.07,m+.07,k+M,k+M+.055,k);const S=c+b*(m*.5),P=f+w*(m*.5);Js(t.base.ironBlack,t.base.ceramicWhite,o,S,P,y,z,b,w,k+M*.68,m*.72,.22,.018),Js(t.base.ceramicWhite,t.disabledBlue,o,S,P,y,z,b,w,k+M*.48,m*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<i.length;E++){const _=i[E],G=i[E+1],T=wt(_[0],_[1]),D=wt(G[0],G[1]),W=T+2.05,q=D+2.05;ue(e,_,G,.26,T-.35,W,D-.35,q,Math.min(T,D)),Ge(e,_,G,.32,W,q,.07),no(n,_,G,.26,T-.35,W,D-.35,q)}const c=Oo.juanGrisMouth,[f,h]=c.plaque.face,u=-h,v=f,[b,w]=c.plaque.at,y=wt(b,w);ks(t,o,"juangris",b+f*.13,w+h*.13,f,h,y+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,k]=c.planter.at,m=wt(z,k);Tt(e,z,k,u,v,c.planter.width,c.planter.depth,m-.25,m+c.planter.height,m),Tt(o(t.base.soil),z,k,u,v,c.planter.width-.14,c.planter.depth-.14,m+c.planter.height-.04,m+c.planter.height+.02);const[M,S]=c.cctv.at,P=wt(M,S),A=o(t.base.steel);Ut(A,V0(M,P-.2,S),V0(M,P+c.cctv.poleHeight+.6,S),.025,.022,8),Tt(o(t.base.painted),M+f*.1,S+h*.1,u,v,.14,.16,P+c.cctv.poleHeight+.48,P+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],h=.918,u=-.397,v=-.397,b=-.918,w=-v,y=-b,z=(B,H)=>[f[0]+h*B+v*H,f[1]+u*B+b*H],k=z(4,4.4),m=z(30.5,4.4),M=wt(k[0],k[1]),S=wt(m[0],m[1]);ue(e,k,m,.26,M-.7,M+1.25,S-.7,S+1.25,Math.min(M,S)),Ge(e,k,m,.32,M+1.25,S+1.25,.06),no(n,k,m,.26,M-.7,M+1.25,S-.7,S+1.25);const P=z(17.5,11.05),A=wt(P[0],P[1]),E=24,_=8.5,G=7.4;Tt(e,P[0],P[1],h,u,E,_,A-1,A+G,A),Tt(n,P[0],P[1],h,u,E-.32,_-.32,A-1,A+G-.1,A);const T=z(17.5-E*.5,6.8),D=z(17.5+E*.5,6.8),W=z(17.5-E*.5,15.3),q=z(17.5+E*.5,15.3),j=A+G+.42;for(const[B,H]of[[T,D],[D,q],[q,W],[W,T]])ue(e,B,H,.3,A+G-.05,j),Ge(e,B,H,.38,j,j,.07);const R=z(25.2,11.4),C=G+1.35;Tt(e,R[0],R[1],h,u,7.2,7.6,A+G-.2,A+C,A),Tt(e,R[0],R[1],h,u,7.46,7.86,A+C,A+C+.08,A);const V=z(22.6,6.8),O=wt(V[0],V[1]);Tt(i,V[0]+w*.03,V[1]+y*.03,h,u,2.35,.08,O-.05,O+2.55),Tt(e,V[0]+w*.08,V[1]+y*.08,h,u,2.65,.14,O+2.55,O+2.75),Tt(i,V[0]+w*.03,V[1]+y*.03,h,u,1.85,.08,O+3.45,O+5.75),Tt(c,V[0]+w*.05,V[1]+y*.05,h,u,1.68,.04,O+3.5,O+5.68),Tt(e,V[0]+w*.34,V[1]+y*.34,h,u,2.25,.68,O+3.28,O+3.45);const N=[V[0]-h*1.05+w*.62,V[1]-u*1.05+y*.62],$=[V[0]+h*1.05+w*.62,V[1]+u*1.05+y*.62];Ut(i,V0(N[0],O+4.42,N[1]),V0($[0],O+4.42,$[1]),.022,.022,6);for(let B=0;B<=6;B++){const H=B/6,Y=ft(N[0],$[0],H),ct=ft(N[1],$[1],H);Ut(i,V0(Y,O+3.45,ct),V0(Y,O+4.42,ct),.012,.012,5)}for(const B of[10.5,16.5]){const H=z(B,6.8);xa(t,o,H[0],H[1],h,u,w,y,A+4.15,1.25,1.35,.16)}}}function Hd(t,o,e){const n=o(t.plaster),s=o(t.binDado),a=o(t.concrete),r=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.steel),x=o(t.base.lifeRing),g=o(t.base.glass),i=o(t.base.painted),c=to.binYard,f=c.front[0],h=c.front[1],u=c.northEnd[1],v=c.southEnd[1],b=c.roadFace[0],w=c.roadFace[1],y=wt((f[0]+h[0])*.5,(f[1]+h[1])*.5),z=y+2.65,k=c.thickness;To(a,a,[f,h,u,b,w],y-.3,y+.02,[],y);{const[S,P]=Ve(-11,-1.6),[A,E]=Ve(-3,-1.6);ue(l,[S,P],[A,E],.12,y-.02,y+.03)}const M=(S,P,A)=>{const E=Math.hypot(P[0]-S[0],P[1]-S[1])||1;return[S[0]+(P[0]-S[0])*A/E,S[1]+(P[1]-S[1])*A/E]};{const S=Math.hypot(h[0]-f[0],h[1]-f[1]),P=(h[0]-f[0])/S,A=(h[1]-f[1])/S,E=A,_=-P,G=c.doorway.at-c.doorway.width*.5,T=c.doorway.at+c.doorway.width*.5,D=y+c.doorway.height,W=M(f,h,G),q=M(f,h,T);ue(e,f,W,k,y-.3,z,y-.3,z,y,e,s),ue(e,q,h,k,y-.3,z,y-.3,z,y,e,s),ue(e,W,q,k,D,z,D,z,y,e,s),Ge(e,f,h,k+.06,z,z,.07),no(n,f,W,k,y-.3,z),no(n,q,h,k,y-.3,z),no(n,W,q,k,D,z);const j=M(f,h,c.doorway.at);Tt(l,j[0],j[1],P,A,c.doorway.width,.08,y-.05,D);for(const C of[-1,1]){const V=C*(c.doorway.width*.25);Tt(r,j[0]+P*V+E*.03,j[1]+A*V+_*.03,P,A,c.doorway.width*.48,.05,y+.02,D-.02),Tt(p,j[0]+P*(C*.08)+E*.065,j[1]+A*(C*.08)+_*.065,P,A,.025,.035,y+.95,y+1.15)}const R=(C,V)=>{const[O,N]=M(f,h,C);return[O+E*(k*.5),N+_*(k*.5),y+V]};{const[C,V,O]=R(5.5,1.93);ks(t,o,"rubbish",C,V,E,_,O,.72,.92,.026,t.base.steel,.018)}{const[C,V,O]=R(7.6,1.69);ks(t,o,"moto-p",C,V,E,_,O,.54,.54,.022,t.base.ceramicWhite,.008)}{const[C,V,O]=R(8.9,1.28);Tt(x,C+E*.09,V+_*.09,P,A,.37,.18,O-.38,O+.38),Tt(g,C+E*.185,V+_*.185,P,A,.16,.02,O+.04,O+.24);const[N,$,B]=R(8.95,2.06);ks(t,o,"extintor",N,$,E,_,B,.26,.34,.022,t.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[V,O]=M(f,h,C),N=wt(V,O),$=.76,B=.16,H=V+E*(k*.5),Y=O+_*(k*.5);Tt(l,H+E*.009,Y+_*.009,P,A,$,.02,N+.005,N+B),Tt(e,H+E*.02,Y+_*.02,P,A,$+.16,.032,N+B,N+B+.04);for(const ct of[-1,1])Tt(e,H+P*(ct*($*.5+.045))+E*.02,Y+A*(ct*($*.5+.045))+_*.02,P,A,.09,.032,N-.02,N+B+.04)}{const[C,V,O]=R(3.24,1.97);Tt(i,C+E*.06,V+_*.06,P,A,.3,.12,O-.23,O+.23),Tt(x,C+E*.115,V+_*.115,P,A,.2,.02,O-.15,O+.15)}{const[C,V]=M(f,h,9.1);Tt(e,C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,1,.5,y-.25,y+.45,y),Tt(o(t.base.soil),C+E*(k*.5+.25),V+_*(k*.5+.25),P,A,.86,.36,y+.41,y+.46)}}{const S=Math.min(wt(h[0],h[1]),wt(u[0],u[1]));ue(e,h,u,k,S-.3,z,S-.3,z,y,e,s),Ge(e,h,u,k+.06,z,z,.07),no(n,h,u,k,S-.3,z)}{const S=wt(f[0],f[1]),P=wt(v[0],v[1]);ue(e,f,v,k,S-.3,z,P-.3,z,y,s,e),Ge(e,f,v,k+.06,z,z,.07),no(n,f,v,k,S-.3,z,P-.3,z)}{const S=b[0]-u[0],P=b[1]-u[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=-_,T=E,D=[u[0]+G*.16,u[1]+T*.16],W=[b[0]+G*.16,b[1]+T*.16];ue(s,D,W,.06,y-.05,Math.min(z,Zo(Eo.wall.top)),y-.05,Math.min(z,Zo(Eo.wall.top)),y,s,s);const[q,j]=Ve(-.75,-.2);Js(t.base.ironBlack,t.base.ceramicWhite,o,q,j,E,_,G,T,y+1.45,.7,.68)}{const S=Math.hypot(w[0]-b[0],w[1]-b[1]),P=(w[0]-b[0])/S,A=(w[1]-b[1])/S,E=A,_=-P,G=Math.min(wt(b[0],b[1]),wt(w[0],w[1])),T=c.streetDoor,D=Math.max(.02,T.at-T.width*.5),W=Math.min(S-.02,T.at+T.width*.5),q=M(b,w,D),j=M(b,w,W),R=G+T.height;D>.05&&(ue(e,b,q,k,G-.3,z,G-.3,z,y,e,s),no(n,b,q,k,G-.3,z)),S-W>.05&&(ue(e,j,w,k,G-.3,z,G-.3,z,y,e,s),no(n,j,w,k,G-.3,z)),ue(e,q,j,k,R,z,R,z,y,e,s),Ge(e,b,w,k+.06,z,z,.07),no(n,q,j,k,R,z);const C=M(b,w,T.at);Tt(l,C[0],C[1],P,A,T.width,.08,G-.05,R),Tt(r,C[0]+E*(k*.5+.04),C[1]+_*(k*.5+.04),P,A,T.width+.1,.06,G+.02,R+.02);for(let $=-3;$<=3;$++){const B=$*(T.width/7);Tt(d,C[0]+P*B+E*(k*.5+.075),C[1]+A*B+_*(k*.5+.075),P,A,.03,.018,G+.04,R)}const V=[b[0]-P*1.65+E*(k*.5+.09),b[1]-A*1.65+_*(k*.5+.09)],O=[w[0]-P*.35+E*(k*.5+.09),w[1]-A*.35+_*(k*.5+.09)];ue(l,V,O,.14,R+.02,R+.14);for(const $ of[-.52,.52])Tt(p,C[0]+P*$+E*(k*.5+.08),C[1]+A*$+_*(k*.5+.08),P,A,.09,.08,R-.04,R+.09);const N=M(b,w,1.9);Tt(i,N[0]+E*(k*.5+.04),N[1]+_*(k*.5+.04),P,A,.14,.08,G+1.15,G+1.38),Tt(l,N[0]+E*(k*.5+.07),N[1]+_*(k*.5+.07),P,A,.16,.14,G+2.38,G+2.52)}{const S=f,P=[-41.6,30.35],A=wt(S[0],S[1]),E=wt(P[0],P[1]),_=2.05,G=1.55;ue(e,S,P,.24,A-.3,A+_,E-.3,E+G,Math.min(A,E)),Ge(e,S,P,.3,A+_,E+G,.07),no(n,S,P,.24,A-.3,A+_,E-.3,E+G);const T=P[0]-S[0],D=P[1]-S[1],W=Math.hypot(T,D),q=T/W,j=D/W,R=-j,C=q,V=o(t.base.pot),O=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let $=0;$<5;$++){const B=.14+$*.18,H=ft(S[0],P[0],B)+R*.2,Y=ft(S[1],P[1],B)+C*.2,lt=wt(H,Y)+1.05+$%2*.26;Tt(V,H,Y,q,j,.2,.16,lt-.16,lt-.04),Tt(V,H,Y,q,j,.26,.2,lt-.04,lt+.06),Tt(O,H,Y,q,j,.21,.15,lt+.04,lt+.08),Tt(N,H+R*.02,Y+C*.02,q,j,.24,.18,lt+.07,lt+.24)}}}function Yd(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.maroonMetal),r=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),p=o(t.base.steel),x=o(t.base.timberDark),g=o(t.base.timberBench),i=o(t.base.painted),c=to.recess.points,f=Zo(to.recess.top);for(let h=0;h+1<c.length;h++){const u=c[h],v=c[h+1],b=wt(u[0],u[1]),w=wt(v[0],v[1]);ue(e,u,v,to.recess.thickness,b-.3,f,w-.3,f,Math.min(b,w)),Ge(e,u,v,to.recess.thickness+.06,f,f,.07)}{const h=c[0],u=c[1],v=u[0]-h[0],b=u[1]-h[1],w=Math.hypot(v,b),y=v/w,z=b/w,k=z,m=-y,M=[h[0]+y*.65+k*.34,h[1]+z*.65+m*.34],S=[u[0]-y*.75+k*.34,u[1]-z*.75+m*.34],P=wt(M[0],M[1])+.12,A=wt(S[0],S[1])+.12,E=.44;ue(e,M,S,.42,P-.3,P+E,A-.3,A+E,Math.min(P,A)),Ge(e,M,S,.5,P+E,A+E,.07),no(n,M,S,.42,P-.3,P+E,A-.3,A+E);for(const _ of[.16,.22]){const G=h[0]+y*.155+k*_,T=h[1]+z*.155+m*_;Ut(i,V0(G,P-.1,T),V0(G,f-.04,T),.02,.02,8)}}{const h=to.buildings[0],u=h.ring,v=Zo(h.top),b=Sn(u),[w,y]=oa(u),z=wt(w,y)+.12;To(n,n,u,b-.3,v,[],z);const k=wn(ln(u),!0),m=k.map(([B,H])=>{const Y=B-w,ct=H-y,lt=Math.hypot(Y,ct)||1;return[B+Y/lt*.18,H+ct/lt*.18]}),M=k.map(([B,H])=>[ft(B,w,.32),ft(H,y,.32)]);To(s,s,m,v-.06,v+.05);for(let B=0;B<m.length;B++){const H=(B+1)%m.length;s.quad(D0(m[H][0],v+.05,m[H][1]),D0(m[B][0],v+.05,m[B][1]),D0(M[B][0],v+.24,M[B][1]),D0(M[H][0],v+.24,M[H][1]))}s.horizontal(M,v+.24,!0);const S=u[3],P=u[2],A=P[0]-S[0],E=P[1]-S[1],_=Math.hypot(A,E),G=A/_,T=E/_,D=T,W=-G,q=Math.min(wt(S[0],S[1]),wt(P[0],P[1]))+.12,j=(B,H,Y,ct)=>{const lt=S[0]+G*B,Pt=S[1]+T*B,Ct=Math.min(q+Y,v-.16);Tt(r,lt+D*.02,Pt+W*.02,G,T,H+.08,.05,q,Ct+.04,q),Tt(a,lt+D*.036,Pt+W*.036,G,T,H,.04,q+.02,Ct,q),ct&&Tt(r,lt+D*.058,Pt+W*.058,G,T,.03,.02,q+.02,Ct),Js(t.base.ironBlack,t.yellowBin,o,lt+G*(H*.26)+D*.055,Pt+T*(H*.26)+W*.055,G,T,D,W,(q+Ct)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const R=u[0],C=u[1],V=1.15,O=8,N=[.06,.35,.65,.94],$=[];for(const B of N){const H=[ft(S[0],P[0],B),ft(S[1],P[1],B)],Y=[ft(R[0],C[0],B),ft(R[1],C[1],B)],ct=[];for(let lt=0;lt<=O;lt++){const Pt=lt/O,Ct=v+.1+Math.sin(Pt*Math.PI)*V;ct.push(V0(ft(H[0],Y[0],Pt),Ct,ft(H[1],Y[1],Pt)))}$.push(ct);for(let lt=0;lt<O;lt++)Ut(d,ct[lt],ct[lt+1],.018,.018,6)}for(let B=1;B<O;B++)for(let H=0;H+1<$.length;H++)Ut(d,$[H][B],$[H+1][B],.01,.01,5)}{const[h,u]=to.serviceGate.points,v=Math.min(wt(h[0],h[1]),wt(u[0],u[1]))+.12,b=v+to.serviceGate.height,w=u[0]-h[0],y=u[1]-h[1],z=Math.hypot(w,y),k=w/z,m=y/z,M=m,S=-k,P=(h[0]+u[0])*.5,A=(h[1]+u[1])*.5;Tt(l,P,A,k,m,z,.08,v-.2,b),Tt(r,P+M*.045,A+S*.045,k,m,.035,.025,v,b),Tt(p,P+M*.045,A+S*.045,k,m,z+.06,.03,b-.05,b+.02)}{const h=to.buildings[1],u=h.ring,v=Zo(h.top),b=Sn(u),[w,y]=oa(u),z=wt(w,y)+.12;To(n,n,u,b-.3,v,[],z);const k=wn(ln(u),!0);for(let q=0;q<k.length;q++)Ge(n,k[q],k[(q+1)%k.length],.24,v,v,.06);const m=u[3],M=u[2],S=M[0]-m[0],P=M[1]-m[1],A=Math.hypot(S,P),E=S/A,_=P/A,G=_,T=-E,D=(m[0]+M[0])*.5,W=(m[1]+M[1])*.5;Tt(r,D+G*.02,W+T*.02,E,_,.86,.04,z+.4,v-.25),Tt(l,D+G*.036,W+T*.036,E,_,.78,.03,z+.44,v-.29)}{const[h,u]=to.slattedGate.points,v=wt(h[0],h[1]),b=wt(u[0],u[1]),w=to.slattedGate.height,y=u[0]-h[0],z=u[1]-h[1],k=Math.hypot(y,z),m=y/k,M=z/k,S=M,P=-m;ue(x,h,u,.08,v-.3,v+w,b-.3,b+w);const A=4;for(let _=0;_<=A;_++){const G=_/A,T=ft(h[0],u[0],G),D=ft(h[1],u[1],G),W=ft(v,b,G);Tt(r,T,D,m,M,.09,.14,W-.3,W+w+.04)}const E=15;for(let _=0;_<E;_++){const G=.12+_/E*(w-.2),T=[h[0]+S*.055,h[1]+P*.055],D=[u[0]+S*.055,u[1]+P*.055];ue(g,T,D,.03,v+G,v+G+.09,b+G,b+G+.09)}}}function Xd(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),p=o(t.base.ironGreen),x=o(t.base.steel),g=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),f=vi.buildings,h=z=>f.find(k=>k.id===z),u=to.hotelWing.ring,v=Zo(to.hotelWing.top),b=Sn(u);To(e,s,u,b-.35,v,[],b),Qs(n,u,b-.35,v,.14);{const z=u[2],k=u[1],m=k[0]-z[0],M=k[1]-z[1],S=Math.hypot(m,M),P=m/S,A=M/S,E=-A,_=P;Tt(a,(z[0]+k[0])*.5+E*.08,(z[1]+k[1])*.5+_*.08,P,A,S+.2,.24,v-.14,v+.08);{const W=[z[0]+P*6+E*.14,z[1]+A*6+_*.14],q=[z[0]+P*27+E*.14,z[1]+A*27+_*.14],j=wt(W[0],W[1]),R=wt(q[0],q[1]);ue(r,W,q,.26,j-.3,j+.72,R-.3,R+.72,Math.min(j,R)),Ge(d,W,q,.32,j+.72,R+.72,.05)}const G=oc.features.find(W=>W.id==="picasso-stone-plinth");if(G){const[W,q]=G.points,j=wt(W[0],W[1]),R=wt(q[0],q[1]);ue(r,W,q,.24,j-.3,j+G.height,R-.3,R+G.height,Math.min(j,R)),Ge(d,W,q,.3,j+G.height,R+G.height,.05)}{const W=oc.ramp.ring,q=Sn(W),j=q+oc.ramp.rise,R=W[0],C=W[1],V=W[3],O=4;for(let B=0;B<O;B++){const H=B/O,Y=(B+1)/O,ct=ft(q+.16,j,Y),lt=[ft(R[0],C[0],H),ft(R[1],C[1],H)],Pt=[ft(R[0],C[0],Y),ft(R[1],C[1],Y)],Ct=[ft(V[0],W[2][0],Y),ft(V[1],W[2][1],Y)],Nt=[ft(V[0],W[2][0],H),ft(V[1],W[2][1],H)];So(d,[D0(lt[0],ct,lt[1]),D0(Nt[0],ct,Nt[1]),D0(Ct[0],ct,Ct[1]),D0(Pt[0],ct,Pt[1])],0,q-.25)}const N=V0(R[0],q+.96,R[1]),$=V0(C[0],j+.96,C[1]);Ut(l,N,$,.02,.02,8),Ut(l,V0(R[0],q+.52,R[1]),V0(C[0],j+.52,C[1]),.014,.014,6);for(let B=0;B<=3;B++){const H=B/3,Y=ft(R[0],C[0],H),ct=ft(R[1],C[1],H),lt=ft(q,j,H);Ut(l,V0(Y,lt-.1,ct),V0(Y,lt+.96,ct),.018,.018,6)}}const T=_,D=-E;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+P*W,j=z[1]+A*W,R=v-1.06,C=1.65,V=1.1,O=C*.5,N=V*.5;Tt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R+N,R+N+.055),Tt(e,q+E*.032,j+_*.032,P,A,C+.14,.06,R-N-.055,R-N);for(const H of[-1,1])Tt(e,q+P*(H*(O+.035))+E*.032,j+A*(H*(O+.035))+_*.032,P,A,.07,.06,R-N,R+N);const $=q+E*.024,B=j+_*.024;c.quadUV(D0($-T*O,R-N,B-D*O),D0($+T*O,R-N,B+D*O),D0($+T*O,R+N,B+D*O),D0($-T*O,R+N,B-D*O),[0,0],[C,0],[C,V],[0,V])}{const j=wt(-18.6,36.2),R=5.25;Tt(d,-18.6,36.2,P,A,.34,.34,j-.2,j+.18),Ut(p,V0(-18.6,j+.14,36.2),V0(-18.6,j+1.4,36.2),.07,.056,8),Ut(x,V0(-18.6,j+1.38,36.2),V0(-18.6,j+R,36.2),.054,.038,8);const C=V0(-18.6+E*.85,j+R+.24,36.2+_*.85);Ut(x,V0(-18.6,j+R-.06,36.2),C,.024,.018,6),Tt(l,C.x+E*.14,C.z+_*.14,P,A,.22,.36,C.y-.04,C.y+.06),Tt(o(t.base.ceramicWhite),C.x+E*.14,C.z+_*.14,P,A,.16,.26,C.y-.06,C.y-.035)}}const w=h("6465301UF1366N_part2");if(w){const z=w.ring,k=Sn(z),m=Zo(3.15);To(e,e,z,k-.35,m,[],k),Qs(n,z,k-.35,m,.14);const M=wn(ln(z),!0),[S,P]=oa(M),A=M.map(([G,T])=>{const D=G-S,W=T-P,q=Math.hypot(D,W)||1;return[G+D/q*.34,T+W/q*.34]});To(e,d,A,m-.18,m+.06);const E=z[7],_=z[0];Ut(x,V0(E[0],m+.95,E[1]),V0(_[0],m+.95,_[1]),.02,.02,6);for(let G=0;G<=5;G++){const T=G/5,D=ft(E[0],_[0],T),W=ft(E[1],_[1],T);Ut(x,V0(D,m,W),V0(D,m+.95,W),.016,.016,6)}if(M.length>=4){const G=M[2],T=M[3],D=T[0]-G[0],W=T[1]-G[1],q=Math.hypot(D,W)||1,j=D/q,R=W/q,C=W/q,V=-D/q;{const O=ft(G[0],T[0],.35),N=ft(G[1],T[1],.35),$=wt(O,N),B=1.56,H=2.08;Tt(l,O+C*.018,N+V*.018,j,R,B+.08,.036,$-.05,$+H+.04),Tt(x,O+C*.032,N+V*.032,j,R,B,.032,$+.01,$+H-.01);const Y=11;for(let ct=0;ct<Y;ct++){const lt=ft(-B*.46,B*.46,ct/(Y-1));Tt(ct%2===0?o(t.base.painted):x,O+j*lt+C*.052,N+R*lt+V*.052,j,R,.045,.016,$+.03,$+H-.03)}Tt(l,O+C*.058,N+V*.058,j,R,.024,.016,$+.02,$+H-.02),Tt(l,O+j*.08+C*.068,N+R*.08+V*.068,j,R,.035,.03,$+.96,$+1.12)}{const O=ft(G[0],T[0],.78),N=ft(G[1],T[1],.78),$=wt(O,N),B=.72,H=.86,Y=$+.52;Tt(l,O+C*.018,N+V*.018,j,R,B+.05,.034,Y-.025,Y+H+.025);for(let ct=0;ct<9;ct++){const lt=ft(Y+.05,Y+H-.05,ct/8);Tt(x,O+C*.038,N+V*.038,j,R,B-.02,.022,lt-.018,lt+.018)}}}{const G=Vo.ax,T=Vo.az;w2(t,o,-10.1,49.2,G,T,1.38,1.04,1.34),w2(t,o,-9.1,50.6,G,T,1.38,1.04,1.34)}}const y=h("6465301UF1366N_part4");if(y){const z=y.ring,k=Sn(z),m=Zo(12.8);To(e,d,z,k-.4,m,[],k),Qs(n,z,k-.4,m,.16);const M=wn(ln(z),!0);for(let D=0;D<M.length;D++){const W=M[D],q=M[(D+1)%M.length];ue(e,W,q,.32,m-.05,m+.55),Ge(a,W,q,.4,m+.55,m+.55,.08)}const S=(D,W,q,j,R,C)=>{const V=W[0]-D[0],O=W[1]-D[1],N=Math.hypot(V,O),$=V/N,B=O/N,H=[Zo(4.1),Zo(6.95),Zo(9.8)],Y=(N-1.6)/R;for(const Pt of H){const Ct=(D[0]+W[0])*.5+q*(C*.5),Nt=(D[1]+W[1])*.5+j*(C*.5);Tt(e,Ct,Nt,$,B,N-.25,C,Pt-.24,Pt),Tt(d,Ct,Nt,$,B,N-.4,C-.08,Pt-.27,Pt-.235);const r0=Pt+.09,kt=Pt+1.04,h0=D[0]+$*.3+q*(C-.06),w0=D[1]+B*.3+j*(C-.06),Yt=W[0]-$*.3+q*(C-.06),Gt=W[1]-B*.3+j*(C-.06);Ut(x,V0(h0,kt,w0),V0(Yt,kt,Gt),.024,.024,6),Ut(x,V0(h0,r0,w0),V0(Yt,r0,Gt),.016,.016,6);const S0=Math.floor((N-.6)/.28);for(let a0=0;a0<=S0;a0++){const Xt=a0/S0,v0=ft(h0,Yt,Xt),t0=ft(w0,Gt,Xt),U=a0%12===0?.02:.01;Ut(x,V0(v0,Pt,t0),V0(v0,kt,t0),U,U,4)}for(let a0=0;a0<=R;a0++){const Xt=.8+a0*Y,v0=D[0]+$*Xt+q*(C*.48),t0=D[1]+B*Xt+j*(C*.48);if(Tt(e,v0,t0,$,B,.2,C*.94,Pt,Pt+2.68),Tt(n,v0,t0,$,B,.05,C*.75,Pt+.06,Pt+2.55),a0<R){const U=.8+(a0+.5)*Y,rt=D[0]+$*U,it=D[1]+B*U,ht=Y*.74;Tt(d,rt+q*.018,it+j*.018,$,B,Y-.22,.035,Pt,Pt+2.64),Tt(l,rt+q*.032,it+j*.032,$,B,ht+.04,.04,Pt+.01,Pt+2.24),Tt(g,rt+q*.056,it+j*.056,$,B,ht-.04,.025,Pt+.04,Pt+2.19),Tt(i,rt+q*.072,it+j*.072,$,B,ht+.06,.055,Pt+2.18,Pt+2.25),Tt(i,rt+q*.072,it+j*.072,$,B,ht+.06,.055,Pt,Pt+.05);for(const zt of[-.5,-.16,.16,.5])Tt(i,rt+$*(zt*ht)+q*.074,it+B*(zt*ht)+j*.074,$,B,.052,.055,Pt+.04,Pt+2.2)}}}const ct=(D[0]+W[0])*.5+q*(C*.52),lt=(D[1]+W[1])*.5+j*(C*.52);Tt(e,ct,lt,$,B,N-.15,C+.12,m-.26,m),Tt(d,ct,lt,$,B,N-.3,C,m-.29,m-.255)},P=[-20.86,10.89],A=[11.55,48.76],E=Math.hypot(A[0]-P[0],A[1]-P[1]);S(P,A,-37.87/E,(A[0]-P[0])/E,11,1.65);const _=[-20,10.16],G=[-9.34,1.2],T=Math.hypot(G[0]-_[0],G[1]-_[1]);S(_,G,(G[1]-_[1])/T,-10.66/T,3,1.35)}}function Zd(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.base.ironBlack),r=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),p=o(t.base.awning);{const[x,g]=Jn.tower.centre,i=Jn.tower.turn*Math.PI/180,c=Math.cos(i),f=Math.sin(i),h=Zo(Jn.tower.top),u=wt(x,g),v=u-.55,b=2.7*.5,w=2.15*.5,y=(T,D,W)=>[x+T*c-D*f,W,g+T*f+D*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],k=z.map(([T,D])=>y(T*b,D*b,v)),m=z.map(([T,D])=>y(T*w,D*w,h));for(let T=0;T<4;T++){const D=(T+1)%4;e.quadUV(k[D],k[T],m[T],m[D],[0,v-u],[2.7,v-u],[2.42,h-u],[.28,h-u])}e.quad(m[0],m[3],m[2],m[1]),e.quad(k[0],k[1],k[2],k[3]),Tt(n,x,g,c,f,1.85,1.85,v,h-.12,u),Tt(e,x,g,c,f,2.3,2.3,h-.16,h+.06);const M=h-1.56,S=h-.34,P=((M+S)*.5-v)/(h-v),A=ft(b,w,P),E=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const T of E)for(const D of[-.36,0,.36]){const W=x+T.nx*(A+.012)+T.tx*D,q=g+T.nz*(A+.012)+T.tz*D;Tt(a,W+T.nx*.008,q+T.nz*.008,T.tx,T.tz,.13,.036,M,S);for(const j of[-1,1])Tt(e,W+T.tx*(j*.088)+T.nx*.032,q+T.tz*(j*.088)+T.nz*.032,T.tx,T.tz,.048,.075,M-.04,S+.04);Tt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,S,S+.05),Tt(e,W+T.nx*.034,q+T.nz*.034,T.tx,T.tz,.224,.078,M-.05,M)}const _=h+2.85;Tt(r,x,g,c,f,.24,.24,h+.04,h+.12),Ut(r,V0(x,h+.06,g),V0(x,_,g),.032,.018,8);const G=(T,D,W,q,j)=>{const R=-W,C=D;Ut(r,V0(x-D*q*.4,T,g-W*q*.4),V0(x+D*q*.6,T,g+W*q*.6),.014,.012,6);for(let V=0;V<j;V++){const O=V/(j-1),N=x+D*ft(-q*.38,q*.56,O),$=g+W*ft(-q*.38,q*.56,O),B=ft(.44,.19,O);Ut(r,V0(N-R*B,T,$-C*B),V0(N+R*B,T,$+C*B),.009,.009,5)}};G(h+1.88,c,f,1.35,6),G(h+2.58,-f,c,1.05,5)}{const x=l1.ninetyMiles,g=x.ring,i=Zo(x.top),c=Sn(g);To(e,e,g,c-.55,i,[],c),Qs(n,g,c-.55,i,.14);const f=wn(ln(g),!0);for(let T=0;T<f.length;T++){const D=f[T],W=f[(T+1)%f.length];Ge(e,D,W,.28,i,i,.08)}const h=g[0],u=g[1],v=u[0]-h[0],b=u[1]-h[1],w=Math.hypot(v,b),y=v/w,z=b/w,[k,m]=oa(g);let M=b/w,S=-v/w;((h[0]+u[0])*.5-k)*M+((h[1]+u[1])*.5-m)*S<0&&(M=-M,S=-S);const P=l1.sign,A=h[0]+y*P.along,E=h[1]+z*P.along;ks(t,o,"90miles",A,E,M,S,i-P.below-P.height*.5,P.width,P.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let T=0;T+1<_.length;T++){const D=_[T],W=_[T+1],q=wt(D[0],D[1]),j=wt(W[0],W[1]),R=G[T];ue(e,D,W,.26,q-.55,q+R,j-.55,j+R,Math.min(q,j)),Ge(e,D,W,.32,q+R,j+R,.07),no(n,D,W,.26,q-.55,q+R,j-.55,j+R);const C=W[0]-D[0],V=W[1]-D[1],O=Math.hypot(C,V),N=C/O,$=V/O,B=$,H=-N,Y=(D[0]+W[0])*.5,ct=(D[1]+W[1])*.5,lt=(q+j)*.5;if(T===0){Tt(a,Y+B*.132,ct+H*.132,N,$,1.42,.045,lt-.08,lt+2.1);for(const w0 of[-1,1])Tt(d,Y+N*(w0*.33)+B*.15,ct+$*(w0*.33)+H*.15,N,$,.62,.036,lt-.02,lt+2.04);Tt(e,Y+B*.165,ct+H*.165,N,$,1.56,.075,lt+2.1,lt+2.2);const Pt=1.45,Ct=.98,Nt=[Y-N*Pt+B*.14,ct-$*Pt+H*.14],r0=[Y+N*Pt+B*.14,ct+$*Pt+H*.14],kt=[r0[0]+B*Ct,r0[1]+H*Ct],h0=[Nt[0]+B*Ct,Nt[1]+H*Ct];So(p,[D0(Nt[0],lt+2.38,Nt[1]),D0(r0[0],lt+2.38,r0[1]),D0(kt[0],lt+2.04,kt[1]),D0(h0[0],lt+2.04,h0[1])],.055),ue(p,h0,kt,.035,lt+1.88,lt+2.04),Ut(a,V0(h0[0],lt+2,h0[1]),V0(kt[0],lt+2,kt[1]),.018,.018,6);for(const[w0,Yt]of[[Nt,h0],[r0,kt]])Ut(a,V0(w0[0],lt+2.06,w0[1]),V0(Yt[0],lt+2,Yt[1]),.014,.014,6),Ut(a,V0(w0[0],lt+1.72,w0[1]),V0(Yt[0],lt+2,Yt[1]),.012,.012,6)}else T===1&&(Tt(a,Y+B*.132,ct+H*.132,N,$,1.08,.05,lt-.08,lt+1.92),Tt(l,Y+B*.15,ct+H*.15,N,$,.98,.04,lt-.02,lt+1.88))}}{const x=l1.gardenWall,g=x.points;for(let i=0;i+1<g.length;i++){const c=g[i],f=g[i+1],h=wt(c[0],c[1]),u=wt(f[0],f[1]);ue(e,c,f,x.thickness,h-.45,h+x.height,u-.45,u+x.height,Math.min(h,u)),Ge(e,c,f,x.thickness+.06,h+x.height,u+x.height,.07),no(n,c,f,x.thickness,h-.45,h+x.height,u-.45,u+x.height)}for(const i of[g[0],g[g.length-1]]){const c=wt(i[0],i[1]);Tt(e,i[0],i[1],1,0,.34,.34,c-.45,c+x.height+.12,c),Tt(s,i[0],i[1],1,0,.4,.4,c+x.height+.12,c+x.height+.18)}}}function Kd(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.concrete),r=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.painted);{const g=Jn.eastTerrace,i=g.ring,c=[i[2],i[1],i[0]];for(let q=0;q+1<c.length;q++){const j=c[q],R=c[q+1],C=Math.hypot(R[0]-j[0],R[1]-j[1]),V=Math.max(1,Math.round(C/5));for(let O=0;O<V;O++){const N=[ft(j[0],R[0],O/V),ft(j[1],R[1],O/V)],$=[ft(j[0],R[0],(O+1)/V),ft(j[1],R[1],(O+1)/V)],B=wt(N[0],N[1]),H=wt($[0],$[1]);ue(e,N,$,g.wallThickness,B-.35,B+g.wallHeight,H-.35,H+g.wallHeight,Math.min(B,H)),Ge(s,N,$,g.wallThickness+.08,B+g.wallHeight,H+g.wallHeight,.07),no(n,N,$,g.wallThickness,B-.35,B+g.wallHeight,H-.35,H+g.wallHeight)}}const f=Sn(i);To(a,a,i,f-.3,f+.14);const h=vi.buildings.find(q=>q.id==="6465801UF1366N_part3"),u=i[3],v=i[4],w=(wt(u[0],u[1])+wt(v[0],v[1]))*.5+3.6;if(h){const q=Sn(h.ring);To(e,e,h.ring,q-.35,w,[],q),Qs(n,h.ring,q-.35,w,.14)}const y=v[0]-u[0],z=v[1]-u[1],k=Math.hypot(y,z),m=y/k,M=z/k,S=-M,P=m,A=1.8,E=.2,_=[u[0]-m*.2,u[1]-M*.2],G=[v[0]+m*.2,v[1]+M*.2],T=[G[0]+S*A,G[1]+P*A],D=[_[0]+S*A,_[1]+P*A];So(n,[D0(_[0],w,_[1]),D0(D[0],w,D[1]),D0(T[0],w,T[1]),D0(G[0],w,G[1])],E);const W=w-E;for(let q=.9;q<=k-.5;q+=2.6){const j=[u[0]+m*q-S*.08,u[1]+M*q-P*.08],R=[u[0]+m*q+S*(A-.14),u[1]+M*q+P*(A-.14)];ue(n,j,R,.22,W-.34,W+.02,W-.22,W+.02)}}const x=Mn(34.65,-2.78);{const g=Nc.points,i=[g[0],g[1],x],c=Nc.thickness,f=(h,u,v,b,w,y,z)=>{const k=wt(h[0],h[1])+.12,m=h[0]+b*(c*.5),M=h[1]+w*(c*.5);Tt(l,m+b*.012,M+w*.012,u,v,y+.08,.03,k-.04,k+z+.04),Tt(e,m+b*.04,M+w*.04,u,v,y+.22,.075,k+z+.03,k+z+.13);for(const S of[-1,1]){Tt(e,m+u*(S*(y*.5+.065))+b*.038,M+v*(S*(y*.5+.065))+w*.038,u,v,.09,.07,k-.04,k+z+.06);const P=m+u*(S*y*.25)+b*.025,A=M+v*(S*y*.25)+w*.025;Tt(p,P,A,u,v,y*.47,.035,k,k+z);for(const[E,_]of[[.14,z*.44],[z*.52,z-.14]])Tt(l,P+b*.018,A+w*.018,u,v,y*.34,.012,k+E,k+_),Tt(p,P+b*.022,A+w*.022,u,v,y*.3,.014,k+E+.025,k+_-.025)}Tt(l,m+b*.044,M+w*.044,u,v,.018,.012,k,k+z)};for(let h=0;h+1<i.length;h++){const u=i[h],v=i[h+1],b=v[0]-u[0],w=v[1]-u[1],y=Math.hypot(b,w),z=b/y,k=w/y,m=k,M=-z,S=Math.max(2,Math.round(y/4.2));for(let P=0;P<S;P++){const A=[ft(u[0],v[0],P/S),ft(u[1],v[1],P/S)],E=[ft(u[0],v[0],(P+1)/S),ft(u[1],v[1],(P+1)/S)],_=wt((A[0]+E[0])*.5,(A[1]+E[1])*.5),G=h===1&&P===S-1?2.38:h===1?2.22:2.12,T=_+G,D=Math.min(wt(A[0],A[1]),wt(E[0],E[1]));ue(e,A,E,c,D-.45,T,D-.45,T,D),Ge(e,A,E,c+.08,T,T,.08),no(n,A,E,c,D-.45,T);const W=wt(A[0],A[1]);Tt(e,A[0]+m*.09,A[1]+M*.09,z,k,.38,c+.2,W-.45,T+.1,W),Tt(e,A[0]+m*.09,A[1]+M*.09,z,k,.44,c+.26,T+.1,T+.16)}if(h===i.length-2){const P=wt(v[0],v[1]),A=2.46;Tt(e,v[0]+m*.08,v[1]+M*.08,z,k,.46,c+.24,P-.45,P+A,P),Tt(e,v[0]+m*.08,v[1]+M*.08,z,k,.52,c+.3,P+A,P+A+.08,P);const E=[v[0]-m*4.2,v[1]-M*4.2],_=wt(E[0],E[1]);ue(e,v,E,.28,P-.45,P+2.25,_-.45,_+2.25,Math.min(P,_)),Ge(e,v,E,.34,P+2.25,_+2.25,.07),no(n,v,E,.28,P-.45,P+2.25,_-.45,_+2.25)}h===1&&(f([ft(u[0],v[0],.72),ft(u[1],v[1],.72)],z,k,m,M,1.62,1.98),f([ft(u[0],v[0],.28),ft(u[1],v[1],.28)],z,k,m,M,1.5,1.88))}}{const g=Mn(35.65,-2.92),i=[x,g,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let h=0;h+1<i.length;h++){const u=i[h],v=i[h+1],b=wt(u[0],u[1]),w=wt(v[0],v[1]),y=Math.min(b,w);ue(r,u,v,.34,b-.4,b+c,w-.4,w+c,y),Ge(a,u,v,.4,b+c,w+c,.06);const z=Math.hypot(v[0]-u[0],v[1]-u[1]),k=b+c+.06+f,m=w+c+.06+f,M=b+c+.14,S=w+c+.14;Ut(d,V0(u[0],k,u[1]),V0(v[0],m,v[1]),.022,.022,6),Ut(d,V0(u[0],M,u[1]),V0(v[0],S,v[1]),.018,.018,6);const P=Math.max(1,Math.round(z/2.2));for(let E=0;E<=P;E++){const _=E/P,G=ft(u[0],v[0],_),T=ft(u[1],v[1],_),D=ft(b+c+.04,w+c+.04,_),W=ft(k+.04,m+.04,_);Tt(d,G,T,1,0,.055,.055,D,W)}const A=Math.max(2,Math.floor(z/.15));for(let E=1;E<A;E++){const _=E/A,G=ft(u[0],v[0],_),T=ft(u[1],v[1],_),D=ft(M,S,_),W=ft(k,m,_);Ut(d,V0(G,D,T),V0(G,W,T),.01,.01,4)}}}}function Jd(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),p=o(t.base.timberDark),x=o(t.base.timber),g=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),h=o(t.base.lawn),u=vi.buildings;for(const v of u){if(!v.floors||v.floors<=0||!v.ring||v.ring.length<3||Wd.has(v.id)||Rd.has(v.id))continue;const b=ln(v.ring);if(b.length<3||Math.abs(Po(b))<1)continue;const[w,y,z,k]=mi(b),[m,M]=oa(b),S=m>=-118&&z>=-118,P=m>=-136&&M<=-25;if(!S&&!P||w>44||k<-85||y>106)continue;const A=Sn(b),E=wt(m,M),_=v.floors>=5,G=v.id==="6364501UF1366S_part5",T=v.id==="6365201UF1366N_part2",D=v.id==="6265501UF1366N_part4",W=v.id==="6265501UF1366N_part5",q=_?eo(v.floors,5,11)*3.05:D?3.45:v.floors===1?3.25:6.15,j=E+q,R=G||D||W,C=D||W||G||T||_,V=C?e:n;if(To(V,_?r:R?V:s,b,A-.45,j,v.holes??[],A),C&&Qs(n,b,A-.45,j,.14),_){const O=wn(b,!0);for(let N=0;N<O.length;N++){const $=O[N],B=O[(N+1)%O.length];ue(e,$,B,.34,j-.05,j+.7),Ge(e,$,B,.4,j+.7,j+.7,.07);const H=B[0]-$[0],Y=B[1]-$[1],ct=Math.hypot(H,Y);if(ct<4.5)continue;const lt=H/ct,Pt=Y/ct,Ct=Y/ct,Nt=-H/ct,r0=Math.min(v.floors,10),kt=1.25,h0=Math.max(2,Math.floor((ct-1.2)/3.8)),w0=(ct-1.2)/h0;for(let Yt=1;Yt<r0;Yt++){const Gt=E+Yt*3.05;Tt(e,($[0]+B[0])*.5+Ct*(kt*.5),($[1]+B[1])*.5+Nt*(kt*.5),lt,Pt,ct-.5,kt,Gt-.2,Gt+.04),Tt(r,($[0]+B[0])*.5+Ct*(kt*.5),($[1]+B[1])*.5+Nt*(kt*.5),lt,Pt,ct-.65,kt-.08,Gt-.23,Gt-.195);const S0=$[0]+lt*.45+Ct*(kt-.06),a0=$[1]+Pt*.45+Nt*(kt-.06),Xt=B[0]-lt*.45+Ct*(kt-.06),v0=B[1]-Pt*.45+Nt*(kt-.06);Ut(f,V0(S0,Gt+1.04,a0),V0(Xt,Gt+1.04,v0),.022,.022,5),Ut(f,V0(S0,Gt+.12,a0),V0(Xt,Gt+.12,v0),.015,.015,5);const t0=Math.max(4,Math.floor((ct-.9)/.55));for(let U=0;U<=t0;U++){const rt=U/t0,it=ft(S0,Xt,rt),ht=ft(a0,v0,rt);Ut(f,V0(it,Gt+.04,ht),V0(it,Gt+1.04,ht),.011,.011,4)}for(let U=0;U<=h0;U++){const rt=.6+U*w0;if(Tt(e,$[0]+lt*rt+Ct*(kt*.48),$[1]+Pt*rt+Nt*(kt*.48),lt,Pt,.18,kt*.92,Gt+.04,Gt+2.86),U<h0){const it=.6+(U+.5)*w0,ht=$[0]+lt*it,zt=$[1]+Pt*it,st=w0*.72;Tt(r,ht+Ct*.016,zt+Nt*.016,lt,Pt,w0-.2,.032,Gt+.04,Gt+2.8),Tt(i,ht+Ct*.03,zt+Nt*.03,lt,Pt,st,.036,Gt+.06,Gt+2.26),Tt(l,ht+Ct*.052,zt+Nt*.052,lt,Pt,st-.08,.024,Gt+.1,Gt+2.22),Tt(p,ht+Ct*.066,zt+Nt*.066,lt,Pt,st+.04,.045,Gt+2.2,Gt+2.27);for(const Mt of[-.5,0,.5])Tt(p,ht+lt*(Mt*st)+Ct*.066,zt+Pt*(Mt*st)+Nt*.066,lt,Pt,.05,.045,Gt+.08,Gt+2.22)}}}}}else{const O=wn(b,!0);if(R)for(let N=0;N<O.length;N++){const $=O[N],B=O[(N+1)%O.length];ue(e,$,B,.28,j-.05,j+.34),Ge(e,$,B,.34,j+.34,j+.34,.07)}else Fd(s,a,b,j,v.holes??[]);for(let N=0;N<O.length;N++){if(G&&(N===4||N===8||N===19)||T&&(N===0||N===6)||D||W)continue;const $=O[N],B=O[(N+1)%O.length],H=B[0]-$[0],Y=B[1]-$[1],ct=Math.hypot(H,Y);if(ct<3.6)continue;const lt=($[0]+B[0])*.5,Pt=($[1]+B[1])*.5;if(lt<-122||lt>34||Pt<-75||Pt>92)continue;const Ct=H/ct,Nt=Y/ct,r0=Y/ct,kt=-H/ct,h0=wt(lt,Pt),w0=Math.min(3,Math.max(1,Math.floor((ct-1.2)/3.4)));for(let Yt=0;Yt<w0;Yt++){const Gt=(Yt+.5)/w0,S0=ft($[0],B[0],Gt),a0=ft($[1],B[1],Gt),Xt=wt(S0,a0);v2(t,o,S0,a0,Ct,Nt,r0,kt,Xt+1.05,1.05,1.2,!0),v.floors>=2&&v2(t,o,S0,a0,Ct,Nt,r0,kt,Xt+3.95,1.05,1.2,!0)}ct>5&&N===0&&Js(t.base.timberDark,t.base.ceramicWhite,o,$[0]+Ct*.75,$[1]+Nt*.75,Ct,Nt,r0,kt,h0+1.55,.24,.18,.025)}if(D){const N=O[0],$=O[1],B=$[0]-N[0],H=$[1]-N[1],Y=Math.hypot(B,H)||1,ct=B/Y,lt=H/Y,Pt=H/Y,Ct=-B/Y;{const Nt=ft(N[0],$[0],.84),r0=ft(N[1],$[1],.84),kt=wt(Nt,r0),h0=1.02,w0=2.08;Tt(i,Nt+Pt*.02,r0+Ct*.02,ct,lt,h0+.08,.04,kt-.05,kt+w0+.04),Tt(x,Nt+Pt*.036,r0+Ct*.036,ct,lt,h0,.04,kt,kt+w0);for(const Yt of[-.46,0,.46])Tt(p,Nt+ct*(Yt*h0)+Pt*.056,r0+lt*(Yt*h0)+Ct*.056,ct,lt,.045,.018,kt+.02,kt+w0-.02);Tt(f,Nt-ct*.36+Pt*.068,r0-lt*.36+Ct*.068,ct,lt,.03,.035,kt+.98,kt+1.12),Js(t.base.ironBlack,t.base.ceramicWhite,o,Nt-ct*.72,r0-lt*.72,ct,lt,Pt,Ct,kt+1.56,.22,.16,.02),Tt(i,Nt-ct*.72+Pt*.08,r0-lt*.72+Ct*.08,ct,lt,.14,.14,kt+1.78,kt+2.04)}{const Nt=ft(N[0],$[0],.48),r0=ft(N[1],$[1],.48);xa(t,o,Nt,r0,ct,lt,Pt,Ct,wt(Nt,r0)+1.02,1.56,1.16,.16);const kt=ft(N[0],$[0],.16),h0=ft(N[1],$[1],.16);xa(t,o,kt,h0,ct,lt,Pt,Ct,wt(kt,h0)+1.04,.9,1.08,.24)}{const Nt=ft(N[0],$[0],.52)-Pt*1.4,r0=ft(N[1],$[1],.52)-Ct*1.4,kt=2.45;Tt(e,Nt,r0,ct,lt,3.6,3.2,j-.1,j+kt,E),Tt(n,Nt,r0,ct,lt,3.3,2.9,j-.1,j+kt-.08,E),Tt(e,Nt,r0,ct,lt,3.74,3.34,j+kt,j+kt+.07,E),xa(t,o,Nt+Pt*1.6,r0+Ct*1.6,ct,lt,Pt,Ct,j+.72,.78,1.02,.32)}if(O.length>=8){const Nt=O[7],r0=O[0],kt=r0[0]-Nt[0],h0=r0[1]-Nt[1],w0=Math.hypot(kt,h0)||1,Yt=kt/w0,Gt=h0/w0,S0=h0/w0,a0=-kt/w0,Xt=(Nt[0]+r0[0])*.5,v0=(Nt[1]+r0[1])*.5;xa(t,o,Xt,v0,Yt,Gt,S0,a0,wt(Xt,v0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<O.length;N++){const $=O[N],B=O[(N+1)%O.length],H=B[0]-$[0],Y=B[1]-$[1],ct=Math.hypot(H,Y);if(ct<3)continue;const lt=H/ct,Pt=Y/ct,Ct=Y/ct,Nt=-H/ct;if(Ct<.25&&Nt>-.25)continue;const r0=($[0]+B[0])*.5,kt=($[1]+B[1])*.5,h0=wt(r0,kt);xa(t,o,r0,kt,lt,Pt,Ct,Nt,h0+3.85,1.05,1.18,.24)}if(T){const N=Zs.southGableWall,[$,B]=N.wallStart,[H,Y]=N.wallEnd,ct=H-$,lt=Y-B,Pt=Math.hypot(ct,lt)||1,Ct=ct/Pt,Nt=lt/Pt,r0=lt/Pt,kt=-ct/Pt,h0=-r0,w0=-kt,Yt=o(t.base.painted),Gt=N.window,S0=ft($,H,Gt.t),a0=ft(B,Y,Gt.t),Xt=wt(S0,a0),v0=Gt.width*.5,t0=Xt+Gt.sillHeight,U=Xt+Gt.springHeight,rt=Gt.archTopHeight-Gt.springHeight,it=10;for(let st=0;st<it;st++){const Mt=-v0+Gt.width*st/it,Vt=-v0+Gt.width*(st+1)/it,Lt=(Mt+Vt)*.5,$t=Vt-Mt+.004,Et=Lt/v0,Jt=U+rt*Math.sqrt(Math.max(0,1-Et*Et));Tt(l,S0+Ct*Lt+r0*.015,a0+Nt*Lt+kt*.015,Ct,Nt,$t,.03,t0+.01,Jt);const Kt=v0+.07,x0=Lt/Kt,e0=U+(rt+.08)*Math.sqrt(Math.max(0,1-x0*x0));Tt(e,S0+Ct*Lt+r0*.025,a0+Nt*Lt+kt*.025,Ct,Nt,$t+.012,.05,Jt,e0)}Tt(e,S0+r0*.045,a0+kt*.045,Ct,Nt,Gt.width+.14,.09,t0-.05,t0+.01);const ht=Gt.grilleDepth,zt=U+.04;for(let st=0;st<Gt.verticalBars;st++){const Mt=ft(-v0,v0,st/(Gt.verticalBars-1)),Vt=S0+Ct*Mt+r0*ht,Lt=a0+Nt*Mt+kt*ht;Ut(i,V0(Vt,t0+.01,Lt),V0(Vt,zt,Lt),.01,.01,6)}for(let st=0;st<Gt.horizontalBars;st++){const Mt=ft(t0+.06,zt-.06,st/(Gt.horizontalBars-1));Ut(i,V0(S0-Ct*(v0+.015)+r0*ht,Mt,a0-Nt*(v0+.015)+kt*ht),V0(S0+Ct*(v0+.015)+r0*ht,Mt,a0+Nt*(v0+.015)+kt*ht),.011,.011,6)}for(const st of[-1,1])for(const Mt of[t0+.12,zt-.1]){const Vt=S0+Ct*(st*v0),Lt=a0+Nt*(st*v0);Ut(i,V0(Vt,Mt,Lt),V0(Vt+r0*ht,Mt,Lt+kt*ht),.009,.009,5)}{const st=ft($,H,.91),Mt=ft(B,Y,.91),Vt=wt(st,Mt),Lt=Vt+.44,$t=Vt+1.04;Tt(Yt,st+r0*.011,Mt+kt*.011,Ct,Nt,.44,.022,Lt-.01,$t+.01),Tt(i,st+r0*.014,Mt+kt*.014,Ct,Nt,.38,.024,Lt+.025,$t-.025),Tt(Yt,st+r0*.018,Mt+kt*.018,Ct,Nt,.35,.028,Lt+.038,$t-.038),Tt(f,st-Ct*.12+r0*.033,Mt-Nt*.12+kt*.033,Ct,Nt,.03,.01,(Lt+$t)*.5-.028,(Lt+$t)*.5+.028)}{const st=N.downpipe,Mt=ft($,H,st.t)+r0*st.offsetFromWall,Vt=ft(B,Y,st.t)+kt*st.offsetFromWall,Lt=wt(Mt,Vt);Ut(Yt,V0(Mt,Lt+st.bottomHeight,Vt),V0(Mt,Lt+st.topHeight,Vt),st.radius,st.radius,10),Ut(Yt,V0(Mt,Lt+st.topHeight-.1,Vt),V0(Mt,Lt+st.topHeight+.02,Vt),st.radius*1.15,st.radius*1.55,10);for(const $t of[.14,.52,.88]){const Et=Lt+ft(st.bottomHeight,st.topHeight,$t);Ut(Yt,V0(Mt,Et-.015,Vt),V0(Mt,Et+.015,Vt),st.radius*1.18,st.radius*1.18,10)}}for(let Mt=0;Mt<6;Mt++){const Vt=[ft($,H,Mt/6)+r0*.015,ft(B,Y,Mt/6)+kt*.015],Lt=[ft($,H,(Mt+1)/6)+r0*.015,ft(B,Y,(Mt+1)/6)+kt*.015],$t=wt(Vt[0],Vt[1]),Et=wt(Lt[0],Lt[1]);ue(d,Vt,Lt,.03,$t-.06,$t+.14,Et-.06,Et+.14,Math.min($t,Et))}{const st=[$+h0*.14,B+w0*.14],Mt=[H+h0*.14,Y+w0*.14];Ge(e,st,Mt,.34,j+.06,j+.06,.14);const Vt=Math.floor((Pt-.6)/.22);for(let Lt=0;Lt<=Vt;Lt++){const $t=.04+.92*(Lt/Math.max(1,Vt)),Et=ft($,H,$t),Jt=ft(B,Y,$t);Ut(a,V0(Et+h0*.24,j+.14,Jt+w0*.24),V0(Et+h0*.95,j+.34,Jt+w0*.95),.085,.08,6)}}{const st=ft($,H,.56)+h0*1.15,Mt=ft(B,Y,.56)+w0*1.15,Vt=j-.05,Lt=j+1.08;Tt(e,st,Mt,Ct,Nt,1.18,.64,Vt,Lt,E),Tt(n,st,Mt,Ct,Nt,.9,.36,Vt,Lt-.08,E),Tt(e,st,Mt,Ct,Nt,1.24,.7,Lt-.08,Lt+.04,E);const $t=Lt+.04,Et=$t+.36,Jt=.44,Kt=.52;Tt(i,st,Mt,Ct,Nt,Jt*.62,Kt*.78,$t,$t+.22);const x0=6;for(let e0=0;e0<x0;e0++){const Ht=e0/x0,u0=(e0+1)/x0,q0=(Ht+u0)*.5,k0=Jt*(1-q0*.85),K0=ft($t,Et,Ht),F0=ft($t,Et,u0)+.015;for(const d0 of[-1,1]){const z0=d0*(k0*.5);Tt(a,st+Ct*z0,Mt+Nt*z0,Ct,Nt,.075,Kt,K0,F0)}}Ut(a,V0(st-h0*(Kt*.52),Et+.02,Mt-w0*(Kt*.52)),V0(st+h0*(Kt*.52),Et+.02,Mt+w0*(Kt*.52)),.055,.055,6)}{const st=de(136.15,-1.9),Mt=de(139.55,-1.9),Vt=de(136.15,-4.1),Lt=de(139.55,-4.1),$t=.44,Et=wt(st[0],st[1]),Jt=wt(Mt[0],Mt[1]),Kt=wt(Vt[0],Vt[1]);ue(e,st,Mt,.28,Et-.35,Et+$t,Jt-.35,Jt+$t,Math.min(Et,Jt)),Ge(e,st,Mt,.34,Et+$t,Jt+$t,.055),no(n,st,Mt,.28,Et-.35,Et+$t,Jt-.35,Jt+$t),ue(e,st,Vt,.28,Et-.35,Et+$t,Kt-.35,Kt+$t,Math.min(Et,Kt)),Ge(e,st,Vt,.34,Et+$t,Kt+$t,.055),no(n,st,Vt,.28,Et-.35,Et+$t,Kt-.35,Kt+$t);const x0=Math.min(Et,Jt,Kt)+$t-.04;To(h,h,[st,Mt,Lt,Vt],x0-.35,x0);const[e0,Ht]=Zs.junctionLantern.at,u0=wt(e0,Ht);Tt(e,e0,Ht,Ct,Nt,.54,.54,u0-.3,u0+$t+.02,u0),Tt(c,e0,Ht,Ct,Nt,.28,.28,u0+$t+.01,u0+$t+.06);for(const q0 of[-.1,.1])for(const k0 of[-.1,.1]){const K0=e0+Ct*q0-Nt*k0,F0=Ht+Nt*q0+Ct*k0;Ut(f,V0(K0,u0+$t+.05,F0),V0(K0,u0+$t+.085,F0),.013,.013,6)}}}}}{const v=[-62.95,53.61],b=[-49.77,45.71],w=b[0]-v[0],y=b[1]-v[1],z=Math.hypot(w,y),k=w/z,m=y/z,M=m,S=-k,P=ft(v[0],b[0],.72),A=ft(v[1],b[1],.72),E=wt(P,A),_=2.6,G=.55,T=E+2.05,D=.98;for(const kt of[-1,1]){const h0=P+k*(kt*(D+.24))+M*(G*.5),w0=A+m*(kt*(D+.24))+S*(G*.5);Tt(e,h0,w0,k,m,.48,G,E-.3,E+3.2,E)}const W=10;for(let kt=0;kt<W;kt++){const h0=ft(-D,D,kt/W),w0=ft(-D,D,(kt+1)/W),Yt=(h0+w0)*.5,Gt=T+Math.sqrt(Math.max(0,D*D-Yt*Yt));Tt(e,P+k*Yt+M*(G*.5),A+m*Yt+S*(G*.5),k,m,w0-h0+.02,G,Gt,E+3.2,E)}Tt(e,P+M*(G*.52),A+S*(G*.52),k,m,_+.14,G+.1,E+3.18,E+3.3,E),Tt(l,P+M*.06,A+S*.06,k,m,1.72,.05,E+.04,E+2.38),Tt(p,P+M*.09,A+S*.09,k,m,.07,.06,E+.04,E+2.38),Tt(p,P+M*.09,A+S*.09,k,m,1.8,.06,E+2.36,E+2.44);for(const kt of[-1,1])Tt(p,P+k*(kt*.88)+M*.09,A+m*(kt*.88)+S*.09,k,m,.07,.06,E+.04,E+2.38);const q=ft(v[0],b[0],.48),j=ft(v[1],b[1],.48),R=wt(q,j);ks(t,o,"oficinas-board",q,j,M,S,R+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[kt,h0,w0,Yt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Gt=ft(v[0],b[0],kt),S0=ft(v[1],b[1],kt),a0=wt(Gt,S0);Tt(l,Gt+M*.03,S0+S*.03,k,m,h0-.14,.04,a0+w0+.06,a0+Yt-.06),Tt(p,Gt+M*.05,S0+S*.05,k,m,h0,.06,a0+Yt-.08,a0+Yt),Tt(p,Gt+M*.05,S0+S*.05,k,m,h0,.06,a0+w0,a0+w0+.08);for(const Xt of[-1,1])Tt(p,Gt+k*(Xt*(h0*.5-.04))+M*.05,S0+m*(Xt*(h0*.5-.04))+S*.05,k,m,.08,.06,a0+w0,a0+Yt);Tt(e,Gt+M*.16,S0+S*.16,k,m,h0+.36,.26,a0+Yt+.04,a0+Yt+.16,a0)}const C=[-49.37,46.04],V=[-45.29,43.53],O=V[0]-C[0],N=V[1]-C[1],$=Math.hypot(O,N),B=O/$,H=N/$,Y=H,ct=-B,lt=ft(C[0],V[0],.5),Pt=ft(C[1],V[1],.5),Ct=wt(lt,Pt);Tt(l,lt+Y*.04,Pt+ct*.04,B,H,1.45,.05,Ct+.05,Ct+2.25),Tt(p,lt+Y*.06,Pt+ct*.06,B,H,1.55,.06,Ct+2.22,Ct+2.3),Tt(p,lt+Y*.06,Pt+ct*.06,B,H,.07,.06,Ct+.05,Ct+2.25),ks(t,o,"comunidad",lt,Pt,Y,ct,Ct+2.86,2.45,.56,.03,t.base.timberDark,.02);const Nt=-47.6,r0=35.8;Vd(t,o,Nt,r0,-.45,-.89,wt(Nt,r0)+.04)}{const v=Vn.frame.origin,b=Vn.frame.toward,w=H0(v,[b[0]-v[0],b[1]-v[1]]),y=(_,G)=>at(w,_,-G),z=w.ax,k=w.az,m=.62,M=1.05,S=Vn.wall.thickness,P=Vn.wall.pierWidth,A=(_,G)=>{const[T,D]=y(_,G),W=wt(T,D);Tt(n,T,D,z,k,P,P,W-.28,W+M,W),Tt(n,T,D,z,k,P+.06,P+.06,W+M,W+M+.05)},E=(_,G,T,D,W,q)=>{const j=y(_,G),R=y(T,D);if(Math.hypot(R[0]-j[0],R[1]-j[1])<.15)return;const C=wt(j[0],j[1]),V=wt(R[0],R[1]);ue(n,j,R,q,C-.28,C+W,V-.28,V+W,Math.min(C,V)),Ge(n,j,R,q+.05,C+W,V+W,.05)};for(const _ of Vn.patios){const G=_.kind==="verge",T=G?Vn.wall.vergeHeight:m,D=G?Vn.wall.vergeThickness:S,W="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(W){const[q,j]=W;q-_.s0>.35&&E(_.s0,_.oFront,q-P*.4,_.oFront,T,D),_.s1-j>.35&&E(j+P*.4,_.oFront,_.s1,_.oFront,T,D),A(q,_.oFront),A(j,_.oFront);const R=y(q+P*.45,_.oFront),C=y(j-P*.45,_.oFront),V=Math.min(wt(R[0],R[1]),wt(C[0],C[1]));if(Math.hypot(C[0]-R[0],C[1]-R[1])>.3){ue(p,R,C,.045,V+.22,V+.29),ue(p,R,C,.045,V+.78,V+.85);const N=7;for(let $=0;$<N;$++){const B=($+.5)/N,H=ft(R[0],C[0],B),Y=ft(R[1],C[1],B);Tt(x,H,Y,z,k,.065,.032,V+.06,V+.96)}}}else E(_.s0,_.oFront,_.s1,_.oFront,T,D);if(G||(A(_.s0,_.oFront),A(_.s1,_.oFront)),_.northWall&&E(_.s0,_.oFront,_.s0,_.oBack,m+.25,S),_.southWall&&E(_.s1,_.oFront,_.s1,_.oBack,m+.25,S),_.bench&&W){const q=W[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,R]=y(q,_.oFront-.55),C=wt(j,R);Tt(n,j,R,z,k,1.15,.42,C-.22,C+.46,C),Tt(g,j,R,z,k,1.18,.44,C+.46,C+.5)}}}}function Qd(t,o){const e=o(Cd());Ud(t,o,e),Bd(t,o),Od(t,o,e),Hd(t,o,e),Yd(t,o,e),Xd(t,o,e),Zd(t,o,e),Kd(t,o,e),Jd(t,o,e)}const Fl=()=>T0({key:"e1-clay",surface:Q2+`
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
}`});function ns(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Tr(t,o,e,n,s,a,r,d,l){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function Hs(t,o,e,n,s,a,r,d,l,p){const x=La(o,e,s);x[0]*p[0]+x[1]*p[1]+x[2]*p[2]>=0?t.quadUV(o,e,n,s,a,r,d,l):t.quadUV(o,s,n,e,a,l,d,r)}function We(t,o,e,n){const[s,a,r,d]=o,p=(a[2]-s[2])*(d[0]-s[0])-(a[0]-s[0])*(d[2]-s[2])>=0?[s,a,r,d]:[s,d,r,a],x=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),g=n!==void 0?Math.min(n,x-.02):void 0;So(t,p,Math.max(.02,e),g)}function oi(t,o,e,n,s,a,r){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,p,x,g,i,c]=d>0?[o,e,n,s,a,r]:[o,n,e,s,r,a],f=La(l,p,x),h=t.vertex(l,f,g[0],g[1]),u=t.vertex(p,f,i[0],i[1]),v=t.vertex(x,f,c[0],c[1]);t.tri(h,u,v)}function X1(t,o,e,n){if(t.length<3)return[];const s=[],a=r=>n?r[o]>=e-1e-9:r[o]<=e+1e-9;for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+t.length-1)%t.length],p=a(d),x=a(l);if(p!==x){const g=d[o]-l[o],i=Math.abs(g)>1e-12?(e-l[o])/g:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=l[c]+i*(d[c]-l[c]),s.push(f)}p&&s.push(d)}return s}function fo(t,o,e,n,s=[],a=(r,d)=>[r,d]){const r=h=>h.length>1&&h[0][0]===h[h.length-1][0]&&h[0][1]===h[h.length-1][1]?h.slice(0,-1):[...h],d=r(o);if(d.length<3)return;const l=s.map(r).filter(h=>h.length>=3),p=[...d,...l.flat()],x=_s.triangulateShape(d.map(([h,u])=>new Pe(h,u)),l.map(h=>h.map(([u,v])=>new Pe(u,v)))),[g,i]=mi(d),c=Math.floor(g/e)*e,f=Math.floor(i/e)*e;for(const[h,u,v]of x){const b=[p[h],p[u],p[v]],w=Math.min(b[0][0],b[1][0],b[2][0]),y=Math.max(b[0][0],b[1][0],b[2][0]),z=Math.min(b[0][1],b[1][1],b[2][1]),k=Math.max(b[0][1],b[1][1],b[2][1]),m=Math.floor((w-c)/e),M=Math.floor((y-c)/e),S=Math.floor((z-f)/e),P=Math.floor((k-f)/e);for(let A=m;A<=M;A++){const E=c+A*e,_=E+e;let G=X1(b,0,E,!0);if(G=X1(G,0,_,!1),!(G.length<3))for(let T=S;T<=P;T++){const D=f+T*e,W=D+e;let q=X1(G,1,D,!0);if(q=X1(q,1,W,!1),q.length<3)continue;const j=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],R=a(q[0][0],q[0][1]);for(let C=1;C+1<q.length;C++){const V=q[C],O=q[C+1],N=[V[0],n(V[0],V[1]),V[1]],$=[O[0],n(O[0],O[1]),O[1]];oi(t,j,N,$,R,a(V[0],V[1]),a(O[0],O[1]))}}}}}function uo(t,o,e,n,s,a,r,d,l,p){const x=Math.max(1,Math.ceil(Math.abs(n-e)/r)),g=Math.max(1,Math.ceil(Math.abs(a-s)/d));for(let i=0;i<x;i++){const c=ft(e,n,i/x),f=ft(e,n,(i+1)/x);for(let h=0;h<g;h++){const u=ft(s,a,h/g),v=ft(s,a,(h+1)/g),[b,w]=at(o,c,u),[y,z]=at(o,c,v),[k,m]=at(o,f,v),[M,S]=at(o,f,u),P=[b,l(b,w),w],A=[y,l(y,z),z],E=[k,l(k,m),m],_=[M,l(M,S),S],G=p?p(c,u,b,w):[c,u],T=p?p(c,v,y,z):[c,v],D=p?p(f,v,k,m):[f,v],W=p?p(f,u,M,S):[f,u];Tr(t,P,A,E,_,G,T,D,W)}}}function I1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let a=0;for(let r=0;r<s;r++){const d=t[r],l=t[(r+1)%t.length],p=Math.hypot(l[0]-d[0],l[1]-d[1]);if(p<1e-5)continue;const x=Math.max(1,Math.ceil(p/o));for(let g=0;g<x;g++){const i=g/x;n.push({p:[ft(d[0],l[0],i),ft(d[1],l[1],i)],s:a+p*i})}a+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s:a}),n}function Xr(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const a=t[o?(s-1+e)%e:Math.max(0,s-1)],r=t[s],d=t[o?(s+1)%e:Math.min(e-1,s+1)];let l=r[0]-a[0],p=r[1]-a[1];const x=Math.hypot(l,p);x>1e-6&&(l/=x,p/=x);let g=d[0]-r[0],i=d[1]-r[1];const c=Math.hypot(g,i);c>1e-6&&(g/=c,i/=c);let f=x>1e-6&&c>1e-6?l+g:c>1e-6?g:l,h=x>1e-6&&c>1e-6?p+i:c>1e-6?i:p;const u=Math.hypot(f,h)||1;f/=u,h/=u;const v=-h,b=f;let w=1;if(x>1e-6&&c>1e-6){const y=-p,z=l,k=v*y+b*z;w=k>.35?eo(1/k,1,1.4):1.4}n.push({nx:v,nz:b,scale:w})}return n}function x2(t,o,e,n,s,a,r,d=0,l){const p=I1(o,s,!1);if(p.length<2)return;const x=Xr(p.map(c=>c.p),!1),g=[];for(let c=0;c<=a;c++)g.push(ft(-e,n,c/a));const i=p.map((c,f)=>{const h=x[f];return g.map(u=>{const v=c.p[0]+h.nx*u*h.scale,b=c.p[1]+h.nz*u*h.scale;return[v,r(v,b),b]})});for(let c=0;c+1<i.length;c++){const f=p[c].s,h=p[c+1].s;for(let u=0;u<a;u++){const v=g[u],b=g[u+1];Tr(t,i[c][u],i[c][u+1],i[c+1][u+1],i[c+1][u],[f,v],[f,b],[h,b],[h,v])}if(d>0){const u=l??t,v=i[c][0],b=i[c+1][0],w=x[c],y=[-w.nx,0,-w.nz];Hs(u,[v[0],v[1]-d,v[2]],[b[0],b[1]-d,b[2]],b,v,[f,0],[h,0],[h,d],[f,d],y);const z=i[c][a],k=i[c+1][a],m=[w.nx,0,w.nz];Hs(u,[z[0],z[1]-d,z[2]],[k[0],k[1]-d,k[2]],k,z,[f,0],[h,0],[h,d],[f,d],m)}}}function Nl(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:a,base:r,top:d})=>{const l=Math.max(d,r+.04);return[[s[0],r,s[1]],[s[0],l,s[1]],[a[0],l,a[1]],[a[0],r,a[1]]]});for(let s=0;s<e;s++){const a=n[s],r=n[(s+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(a[d],a[l],r[l],r[d])}}}function en(t,o,e,n,s,a,r,d=.85){const l=I1(o,d,r);if(l.length<(r?3:2))return;const p=l.map(c=>c.p),x=Xr(p,r),g=e*.5,i=p.map((c,f)=>{const h=x[f],u=h.nx*g*h.scale,v=h.nz*g*h.scale,b=[c[0]-u,c[1]-v],w=[c[0]+u,c[1]+v],y=a(b[0],b[1]),z=a(w[0],w[1]),k=Math.min(y,z)-s,m=Math.max(Math.max(y,z)+n,k+.04);return{left:b,right:w,base:k,top:m}});r?Nl(t,i):sa(t,i)}function b2(t,o,e,n,s,a){for(let r=0;r<a;r++){const d=r/a*Math.PI*2,l=(r+1)/a*Math.PI*2,p=Math.cos(d),x=Math.sin(d),g=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<s.length;c++){const[f,h]=s[c],[u,v]=s[c+1];if(Math.hypot(u-f,v-h)<1e-5)continue;const b=[o+f*p,e+h,n+f*x],w=[o+u*p,e+v,n+u*x],y=[o+u*g,e+v,n+u*i],z=[o+f*g,e+h,n+f*i];if(f<1e-5&&u>1e-5){const k=La(b,y,w),m=t.vertex(b,k,0,h),M=t.vertex(y,k,l*u,v),S=t.vertex(w,k,d*u,v);t.tri(m,M,S)}else if(u<1e-5&&f>1e-5){const k=La(b,w,z),m=t.vertex(b,k,d*f,h),M=t.vertex(w,k,0,v),S=t.vertex(z,k,l*f,h);t.tri(m,M,S)}else t.quadUV(b,w,y,z,[d*f,h],[d*u,v],[l*u,v],[l*f,h])}}}function y2(t,o,e,n,s,a){const r=[0,1,0],d=t.vertex([o,e,n],r,o,n),l=t.vertexCount;for(let p=0;p<a;p++){const x=p/a*Math.PI*2,g=o+Math.cos(x)*s,i=n+Math.sin(x)*s;t.vertex([g,e,i],r,g,i)}for(let p=0;p<a;p++){const x=(p+1)%a;t.tri(d,l+x,l+p)}}function xo(t){const o=O2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function Sc(t,o){const e=Po(t)<0,n=Xr(t,!0),s=e?-1:1;return t.map((a,r)=>[a[0]+n[r].nx*o*s*n[r].scale,a[1]+n[r].nz*o*s*n[r].scale])}function xn(t,o,e,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const r=Po(a)<0,d=I1(a,e,!0),l=d.length;for(let p=0;p<l;p++){const x=d[p].p,g=d[(p+1)%l].p,i=g[0]-x[0],c=g[1]-x[1],f=Math.hypot(i,c);if(f<1e-5)continue;const h=r?1:-1,u=[-c/f*h,0,i/f*h],v=n(x[0],x[1]),b=n(g[0],g[1]),w=d[p].s,y=p+1<l?d[p+1].s:w+f;Hs(t,[x[0],v-s,x[1]],[g[0],b-s,g[1]],[g[0],b,g[1]],[x[0],v,x[1]],[w,0],[y,0],[y,s],[w,s],u)}}function tf(t,o,e){if(Se(t,o,e))return 0;let n=1/0;const s=e.length;for(let a=0;a<s;a++){const r=e[a],d=e[(a+1)%s];n=Math.min(n,ea(t,o,r[0],r[1],d[0],d[1]))}return n}function ef(t){const[o,e]=Yn(t,0),n=Is.cx,s=Is.cz;for(let a=0;a+1<xs.length;a++){const[r,d]=xs[a],[l,p]=xs[a+1],x=l-r,g=p-d,i=n*g-s*x;if(Math.abs(i)<1e-9)continue;const c=((r-o)*g-(d-e)*x)/i,f=((r-o)*s-(d-e)*n)/i;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function of(t,o,e){const n=Fl(),s=k1.every(([a,r])=>Number.isFinite(a)&&Number.isFinite(r))?k1:$n.centreRowPalms.items.map(a=>a.at);{const a=o(n),r=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),p=o(t.base.lawn),x=w=>w<=134.58?-.95:w<=135.8?ft(-.95,-2.18,Cn(134.58,135.8,w)):w<=140.1?-2.18:ft(-2.18,-2.02,Cn(140.1,140.5,w)),g=w=>w<=134?.95:w<=135.8?ft(.95,2.02,Cn(134,135.8,w)):w<=140.1?2.02:ft(2.02,1.9,Cn(140.1,140.5,w)),i=w=>ft(0,.006,Cn(123,124.2,w)),c=(w,y,z=0)=>{const[k,m]=de(w,y);return[k,wt(k,m)+z,m]},f=[],h=(w,y,z)=>{const k=Math.max(1,Math.ceil((y-w)/z));for(let m=0;m<k;m++)f.push(ft(w,y,m/k))};h(123,134,.5),h(134,134.58,.3),h(134.58,135.8,.3),h(135.8,140.1,.45),h(140.1,140.5,.25),f.push(140.5);for(let w=0;w+1<f.length;w++){const y=f[w],z=f[w+1],k=x(y),m=g(y),M=x(z),S=g(z),P=i(y),A=i(z),E=[k,k*.5,0,m*.5,m],_=[M,M*.5,0,S*.5,S];for(let q=0;q<4;q++)ns(a,c(y,E[q],P),c(y,E[q+1],P),c(z,_[q+1],A),c(z,_[q],A));const G=c(y,k,P),T=c(z,M,A),D=c(y,m,P),W=c(z,S,A);a.quad([T[0],T[1]-.45,T[2]],[G[0],G[1]-.45,G[2]],G,T),a.quad([D[0],D[1]-.45,D[2]],[W[0],W[1]-.45,W[2]],W,D)}{const y=i(140.5),z=c(140.5,x(140.5),y),k=c(140.5,g(140.5),y);a.quad([k[0],k[1]-.45,k[2]],[z[0],z[1]-.45,z[2]],z,k)}const u=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const w of u)for(let y=0;y<w.segs;y++){const z=ft(w.o0,w.o1,y/w.segs),k=ft(w.o0,w.o1,(y+1)/w.segs);We(r,[c(w.s0,z,.011),c(w.s0,k,.011),c(w.s1,k,.011),c(w.s1,z,.011)],.04)}const v=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const w of v){const y=w.ls*.5,z=w.lo*.5;We(d,[c(w.s-y,w.o-z,.012),c(w.s-y,w.o+z,.012),c(w.s+y,w.o+z,.012),c(w.s+y,w.o-z,.012)],.03);const k=y-.035,m=z-.035,M=w.kind==="concrete"?l:d,S=w.kind==="concrete"?.015:.014;We(M,[c(w.s-k,w.o-m,S),c(w.s-k,w.o+m,S),c(w.s+k,w.o+m,S),c(w.s+k,w.o-m,S)],.025)}const b=(w,y,z,k,m,M)=>{for(let S=0;S<m;S++){const P=ft(w,y,S/m),A=ft(w,y,(S+1)/m);for(let E=0;E<M;E++){const _=ft(z,k,E/M),G=ft(z,k,(E+1)/M);ns(p,c(P,_,.004),c(P,G,.004),c(A,G,.004),c(A,_,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),r=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),p=o(t.plaster);x2(a,xs,.95,.95,1,2,(b,w)=>wt(b,w)+.003,.45,p);for(const b of Uh.flights){if(b.id==="picasso-path-cervantes-steps")continue;const w=b.foot,y=b.toward,z=H0(w,[y[0]-w[0],y[1]-w[1]]),k=0,m=b.risers,[M,S]=at(z,k,0),[P,A]=at(z,b.end,0),E=wt(M,S),_=wt(P,A),G=Math.max(.05,_-E),T=Math.min(E,_)-.25,D=-.95,W=b.across[1],q=(N,$,B)=>{const[H,Y]=at(z,N,$);return[H,B,Y]};if(m[0]>k+.02){const N=E+.006;We(a,[q(k,D,N),q(k,W,N),q(m[0],W,N),q(m[0],D,N)],.032,N-.032),We(r,[q(k,D,N-.032),q(k,W,N-.032),q(m[0],W,N-.032),q(m[0],D,N-.032)],.1,T)}m.forEach((N,$)=>{const B=$+1<m.length?m[$+1]:b.end,[H,Y]=at(z,B,(D+W)*.5),ct=E+G*($+1)/m.length+.008,lt=$+1===m.length?_+.008:Math.max(ct,wt(H,Y)+.008),Pt=lt-.032;We(r,[q(N,D,Pt),q(N,W,Pt),q(B,W,Pt),q(B,D,Pt)],.1,T);const Ct=Math.min(N+.085,B);We(d,[q(N,D,lt),q(N,W,lt),q(Ct,W,lt),q(Ct,D,lt)],.032,Pt),B>Ct+.005&&We(a,[q(Ct,D,lt),q(Ct,W,lt),q(B,W,lt),q(B,D,lt)],.032,Pt)});const j=W,R=.95,C=8,V=Math.max(.1,b.end-k),O=N=>{const $=eo((N-k)/V,0,1),[B,H]=at(z,N,(j+R)*.5),Y=ft(E,_,$);return $<=.001||$>=.999?Y+.006:Math.max(Y,wt(B,H))+.008};for(let N=0;N<C;N++){const $=ft(k,b.end,N/C),B=ft(k,b.end,(N+1)/C),H=O($),Y=O(B);We(a,[q($,j,H),q($,R,H),q(B,R,Y),q(B,j,Y)],.038),We(r,[q($,j,H-.038),q($,R,H-.038),q(B,R,Y-.038),q(B,j,Y-.038)],.1,T)}}const{offset:x,thickness:g,coping:i,below:c}=i1.wall,f=i1.lawnBelowPath;for(const[b,w]of i1.spans){const y=Math.max(2,Math.ceil((w-b)/1)),z=Array.from({length:y+1},(k,m)=>{const M=ft(b,w,m/y),S=ef(M),P=Yn(M,S),A=Yn(M,x),E=Yn(M,x+g),_=Yn(M,Math.max(x+g+.3,S-.95)),G=wt(P[0],P[1])-f,T=wt(A[0],A[1]),D=Math.min(T,G)-c,W=Math.max(G,T+.08)+i;return{outer:A,inner:E,edge:_,lawnY:G,footY:D,wallTopY:W}});sa(p,z.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<z.length;k++){const m=z[k],M=z[k+1],S=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],P=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];ns(l,[m.inner[0],m.lawnY,m.inner[1]],[S[0],m.lawnY,S[1]],[P[0],M.lawnY,P[1]],[M.inner[0],M.lawnY,M.inner[1]]),ns(l,[S[0],m.lawnY,S[1]],[m.edge[0],m.lawnY,m.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[P[0],M.lawnY,P[1]])}for(const k of[z[0],z[z.length-1]]){const m=I1([k.inner,k.edge],1,!1).map(S=>S.p),M=Xr(m,!1);sa(p,m.map((S,P)=>{const A=M[P].nx*.09,E=M[P].nz*.09,_=Math.min(wt(S[0],S[1]),k.lawnY)-c;return{left:[S[0]-A,S[1]-E],right:[S[0]+A,S[1]+E],base:_,top:Math.max(k.lawnY+i,_+.08)}}))}}const h=xo("picasso-west-lawn-strip");fo(l,h,1.5,(b,w)=>wt(b,w)+.04),en(p,h,.12,.06,.45,wt,!0,1);const u=xo("picasso-west-brick-path"),v=o(t.base.terracotta);fo(v,u,1.5,(b,w)=>wt(b,w)+.012),xn(v,u,1.5,(b,w)=>wt(b,w)+.012,.45);{const b=[u[1],u[2],u[3]],w=o(t.concrete),y=o(t.base.pot);en(w,b,.18,.018,.22,wt,!1,.8);const z=.09,k=.11,m=.094;for(let M=0;M+1<b.length;M++){const S=b[M],P=b[M+1],A=Math.hypot(P[0]-S[0],P[1]-S[1]);if(A<.05)continue;const E=H0(S,[P[0]-S[0],P[1]-S[1]]),_=Math.max(1,Math.floor(A/k));for(let G=0;G<_;G++){const T=(G+.5)*(A/_)-m*.5,D=T+m,W=(q,j)=>{const[R,C]=at(E,q,j);return[R,wt(R,C)+.03,C]};We(y,[W(T,-z),W(T,z),W(D,z),W(D,-z)],.06)}}}}{const a=o(t.asphalt),r=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),p=o(t.plaster),x=o(t.base.soil),g=o(t.base.lawn),i=o(t.base.terracotta);fo(a,qa,2,(A,E)=>wt(A,E)),xn(a,qa,2,(A,E)=>wt(A,E),.45),fo(a,Da,2,(A,E)=>wt(A,E)-.002),xn(a,Da,2,(A,E)=>wt(A,E)-.002,.45);const c=(A,E)=>wt(A,E)+.016,f=.11;for(const[A,E]of[[2,74],[79,97.5]]){uo(r,Is,A,E,2.95-f*.5,2.95+f*.5,1.2,.2,c);const _=Math.round((E-A)/2.5);for(let G=0;G<=_;G++){const T=G===_?E:A+G*2.5;uo(r,Is,T-f*.5,T+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[h,u]=Eo.centreRow.points,v=Math.hypot(u[0]-h[0],u[1]-h[1]),b=H0(h,[u[0]-h[0],u[1]-h[1]]),w=s.map(([A,E])=>M0(b,A,E)[0]),y=(A,E)=>w.some(_=>Math.abs(A-_)<E),z=Math.ceil(v/1);for(let A=0;A<z;A++){const E=ft(0,v,A/z),_=ft(0,v,(A+1)/z);y((E+_)*.5,.65)||uo(r,b,E,_,-.06,.06,1,.2,c)}const k=Math.floor(v/2.5);for(let A=0;A<=k;A++){const E=Math.min(v,A*2.5);y(E,.85)||(uo(r,b,E-f*.5,E+f*.5,-4.8,0,.2,1.2,c),uo(r,b,E-f*.5,E+f*.5,0,4.8,.2,1.2,c))}const[m,M]=Eo.southRow.points,S=H0(m,[M[0]-m[0],M[1]-m[1]]),P=[0,3.2,6.4,8.9,11.4,14];uo(r,S,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const A of P)uo(r,S,A-f*.5,A+f*.5,-2.5,2.2,.2,1.2,c);for(const[A,E]of[[0,3.2],[3.2,6.4]]){const _=(A+E)*.5,G=-.25,T=.68;uo(d,S,_-T,_+T,G-T,G+T,T,T,c);const D=(R,C)=>wt(R,C)+.02,W=.09;uo(r,S,_-T-W,_+T+W,G-T-W,G-T,T,.1,D),uo(r,S,_-T-W,_+T+W,G+T,G+T+W,T,.1,D),uo(r,S,_-T-W,_-T,G-T,G+T,.1,T,D),uo(r,S,_+T,_+T+W,G-T,G+T,.1,T,D);const q=(R,C)=>{const[V,O]=at(S,_-R,G+C);return[V,D(V,O),O]},j=(R,C,V,O)=>{ns(r,q(R,V),q(C,V),q(C,O),q(R,O))};{const N=q(-.1,.34);for(let $=0;$<8;$++){const B=$/8*Math.PI*2,H=($+1)/8*Math.PI*2,Y=q(-.1+Math.cos(B)*.075,.34+Math.sin(B)*.075),ct=q(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075);oi(r,N,Y,ct,[N[0],N[2]],[Y[0],Y[2]],[ct[0],ct[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),ns(r,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),j(.26,.4,-.34,-.265);{const N=115*Math.PI/180,$=348*Math.PI/180,B=12;for(let H=0;H<B;H++){const Y=ft(N,$,H/B),ct=ft(N,$,(H+1)/B),lt=Math.cos(Y),Pt=Math.sin(Y),Ct=Math.cos(ct),Nt=Math.sin(ct);ns(r,q(-.1+lt*.14,-.17+Pt*.14),q(-.1+lt*.22,-.17+Pt*.22),q(-.1+Ct*.22,-.17+Nt*.22),q(-.1+Ct*.14,-.17+Nt*.14))}}}{const T=V=>-.32*Math.sin(eo((V-1.5)/7,0,1)*Math.PI),D=V=>{const[O,N]=at(S,V,1.95),$=wt(O,N)+.008,B=2.38+T(V),H=Math.max(B+.92,3.28),[Y,ct]=at(S,V,B),[lt,Pt]=at(S,V,H),Ct=Math.max(wt(Y,ct)+.28,wt(lt,Pt)+.16);return{yFoot:$,yTop:Ct}},W=D(2.452),q=D(3.948),j=Math.min(W.yFoot,q.yFoot)-.14,R=(V,O,N,$)=>{const[B,H]=at(S,V,O);return[B,ft($.yFoot,$.yTop,N),H]},C=4;for(let V=0;V<C;V++){const O=V/C,N=(V+1)/C,$=ft(1.95,3.25,O),B=ft(1.95,3.25,N);We(l,[R(2.452,$,O,W),R(2.452,B,N,W),R(3.948,B,N,q),R(3.948,$,O,q)],.14,j)}}{const[A,E]=to.binYard.front,_=H0(A,[E[0]-A[0],E[1]-A[1]]);uo(r,_,5.2,7.3,-2.35,-2.25,1,.1,c),uo(r,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const E=sl,G=E-.24,[T,D]=Mr,W=Array.from({length:36},(C,V)=>{const O=V/36*Math.PI*2,N=Math.cos(O),$=Math.sin(O),B=[T+N*E,D+$*E],H=[T+N*G,D+$*G],Y=wt(B[0],B[1]),ct=wt(H[0],H[1]);return{left:B,right:H,base:Math.min(Y,ct)-.12,top:Math.max(Y,ct)+.18}});Nl(p,W);const q=3,j=(C,V)=>{const O=V/36*Math.PI*2,N=T+Math.cos(O)*C,$=D+Math.sin(O)*C;return[N,wt(N,$)+.14,$]},R=[T,wt(T,D)+.14,D];for(let C=0;C<36;C++){const V=(C+1)%36,O=(G+.02)/q,N=j(O,C),$=j(O,V);oi(x,R,$,N,[T,D],[$[0],$[2]],[N[0],N[2]]);for(let B=1;B<q;B++){const H=(G+.02)*B/q,Y=(G+.02)*(B+1)/q;ns(x,j(H,C),j(Y,C),j(Y,V),j(H,V))}}}for(const[A,E]of s){const _={ox:A,oz:E,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},G=.44,T=[at(_,-G,-G),at(_,G,-G),at(_,G,G),at(_,-G,G)];en(p,T,.12,.16,.1,wt,!0,.5);const D=.4,W=wt(A,E)+.13,q=(j,R)=>{const[C,V]=at(_,j,R);return[C,W,V]};We(x,[q(-D,-D),q(-D,D),q(D,D),q(D,-D)],.14)}{const A=xo("picasso-gatehouse-island"),E=xo("picasso-gatehouse-lawn");fo(i,A,1.5,(G,T)=>wt(G,T)+.15),en(p,A,.18,.165,.12,wt,!0,.8),fo(g,E,1.2,(G,T)=>wt(G,T)+.195),en(p,E,.14,.215,.08,wt,!0,.8);const _=xo("picasso-entry-planter");fo(x,_,1,(G,T)=>wt(G,T)+.22),en(p,_,.18,.25,.12,wt,!0,.7)}}{const a=o(t.azulejo),r=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),p=o(t.gravel),x=o(t.base.coping),g=o(t.base.poolTile),[i,c]=Eo.southRow.points,f=H0(i,[c[0]-i[0],c[1]-i[1]]),h=[-f.cx,0,-f.cz],u=-1.2,v=2.45,b=3.95,w=13.4,y=T=>{const D=eo((T-1.5)/7,0,1);return-.32*Math.sin(D*Math.PI)},z=T=>{const D=2.38+y(T),W=D+.44,q=Math.max(W+.48,3.28),[j,R]=at(f,T,D),[C,V]=at(f,T,W),[O,N]=at(f,T,q),$=wt(j,R),B=Math.max($+.28,wt(O,N)+.16),H=($+B)*.5;return{c1:D,c2:W,c3:q,x1:j,z1:R,x2:C,z2:V,x3:O,z3:N,y0:$,y1:H,y2:B}},k=[[u,v,8],[b,w,20]];for(const[T,D,W]of k){for(let q=0;q<W;q++){const j=ft(T,D,q/W),R=ft(T,D,(q+1)/W),C=z(j),V=z(R);Hs(a,[C.x1,C.y0-.02,C.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[C.x1,C.y1-.025,C.z1],[j,0],[R,0],[R,.154],[j,.154],h);const[O,N]=at(f,j,C.c1-.02),[$,B]=at(f,R,V.c1-.02);We(r,[[O,C.y1,N],[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[$,V.y1,B]],.032),Hs(a,[C.x2,C.y1,C.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[C.x2,C.y2-.025,C.z2],[j,0],[R,0],[R,.154],[j,.154],h);const[H,Y]=at(f,j,C.c2-.02),[ct,lt]=at(f,R,V.c2-.02);We(r,[[H,C.y2,Y],[C.x3,C.y2,C.z3],[V.x3,V.y2,V.z3],[ct,V.y2,lt]],.035)}for(const[q,j]of[[T,T+.06],[D-.06,D]]){const R=z(q),C=z(j),V=Math.min(R.y0,C.y0)-.14,O=(N,$,B)=>{const[H,Y]=at(f,N,$);return[H,B,Y]};We(d,[O(q,R.c1+.004,R.y1-.025),O(q,R.c2+.004,R.y1-.025),O(j,C.c2+.004,C.y1-.025),O(j,C.c1+.004,C.y1-.025)],.12,V),We(d,[O(q,R.c2+.004,R.y2-.025),O(q,R.c3,R.y2-.025),O(j,C.c3,C.y2-.025),O(j,C.c2+.004,C.y2-.025)],.14,V)}}const m=Wo.parterre.corners,M=xo("picasso-formal-garden-courtyard"),[S]=M0(f,_n[0][0],_n[0][1]),[P]=M0(f,_n[1][0],_n[1][1]),A=[at(f,S,3.25),at(f,P,3.25),M[1],M[0],M[10],M[9],_n[3],_n[4]],E=(T,D)=>{const[W,q]=M0(f,T,D),j=wt(T,D);if(W>=u-.5&&W<=w+.5&&q<5.65){const R=z(eo(W,u,w)),C=Math.max(.02,R.y2-wt(R.x3,R.z3));return j+ft(C,.02,Cn(3.25,5.65,q))}return j+.02};fo(r,A,1.8,E),xn(r,A,1.8,E,.45),fo(r,M,1.8,(T,D)=>wt(T,D)+.02,[m]),xn(r,M,1.8,(T,D)=>wt(T,D)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];en(d,_,.2,.24,.12,wt,!0,.7),fo(l,Sc(_,.08),1,(T,D)=>wt(T,D)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];en(d,G,.2,.24,.12,wt,!0,.7),fo(l,Sc(G,.08),1,(T,D)=>wt(T,D)+.18),en(d,m,Wo.parterre.kerb.width,Wo.parterre.kerb.height,.14,wt,!0,.9),fo(p,Sc(m,Wo.parterre.kerb.width*.45),1.5,(T,D)=>wt(T,D)+.04);{const{centre:T,outerRadius:D,rimHeight:W,tierHeight:q}=Wo.parterre.fountain,[j,R]=T,C=wt(j,R)+.04,V=D-.2,O=[[D+.04,-.1],[D,W-.06],[D+.05,W-.05],[D+.05,W],[V-.02,W],[V-.02,W-.06],[V,W-.06],[V,.08]];b2(x,j,C,R,O,32),y2(g,j,C+W-.08,R,V-.01,32),b2(x,j,C,R,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),y2(g,j,C+.92,R,.56,24)}}{const a=o(t.asphalt),r=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),p=o(t.base.ironBlack),x=o(t.castIronGrate),g=o(t.base.terracotta),i=[br[0],...xr];x2(a,i,3.2,3.2,1.5,4,wt,.45),uo(a,Vo,0,24,-12,-3,2,2.25,(w,y)=>wt(w,y)-.005,(w,y,z,k)=>[z,k]);const c=xo("picasso-hotel-apron");fo(a,c,2,(w,y)=>wt(w,y)-.004),xn(a,c,2,(w,y)=>wt(w,y)-.004,.45);const f=xo("picasso-beach-road-forecourt");fo(a,f,2,(w,y)=>wt(w,y)-.004),xn(a,f,2,(w,y)=>wt(w,y)-.004,.45);{const w=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],y=(z,k)=>{const[m]=y1(z,k),[M,S]=Ve(eo(m,24,68),7.2);return Math.min(wt(z,k),wt(M,S)+.08)-.007};fo(a,w,1.5,y),xn(a,w,1.5,y,.55)}const h=xo("picasso-service-pavement");fo(r,h,1.2,(w,y)=>wt(w,y)+.12),xn(r,h,1.2,(w,y)=>wt(w,y)+.12,.48);const u=[h[0],h[14],h[13],h[12]];en(l,u,.14,.125,.45,wt,!1,.8);{const w=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],y=[];for(let m=0;m+1<w.length;m++){const[M,S,P,A]=w[m],[E,_,G,T]=w[m+1],D=Math.max(2,Math.ceil((E-M)/1.4));for(let W=0;W<D;W++){const q=W/D,j=(W+1)/D,R=ft(M,E,q),C=ft(M,E,j),V=ft(S,_,q),O=ft(S,_,j),N=ft(P,G,q),$=ft(P,G,j),B=wt(...Ve(R,V))+ft(A,T,q),H=wt(...Ve(C,O))+ft(A,T,j),[Y,ct]=Ve(R,V),[lt,Pt]=Ve(C,O),[Ct,Nt]=Ve(R,N),[r0,kt]=Ve(C,$);m===0&&W===0&&y.push([Y,ct]),y.push([lt,Pt]),We(r,[[Ct,B,Nt],[Y,B,ct],[lt,H,Pt],[r0,H,kt]],.52)}}en(l,y,.14,.09,.48,wt,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],k=[];for(let m=0;m+1<z.length;m++){const M=z[m],S=z[m+1],P=Math.hypot(S[0]-M[0],S[1]-M[1]);if(P<.05)continue;const A=H0(M,[S[0]-M[0],S[1]-M[1]]),E=Math.max(2,Math.ceil(P/1.4));for(let _=0;_<E;_++){const G=ft(0,P,_/E),T=ft(0,P,(_+1)/E),[D,W]=at(A,G,-.78),[q,j]=at(A,T,-.78),[R,C]=at(A,G,.3),[V,O]=at(A,T,.3),N=wt(D,W)+.06,$=wt(q,j)+.06;_===0&&k.push([D,W]),k.push([q,j]),We(r,[[R,N,C],[D,N,W],[q,$,j],[V,$,O]],.52)}}en(l,k,.14,.07,.48,wt,!1,.8)}{const w=to.binStoreDetails.street.ramp,y=.13,z=y+w.width,k=4,m=(M,S,P)=>{const[A,E]=Ve(M,S);return[A,wt(A,E)+P,E]};for(let M=0;M<k;M++){const S=ft(w.to,w.from,M/k),P=ft(w.to,w.from,(M+1)/k),A=ft(.01,w.rise,M/k),E=ft(.01,w.rise,(M+1)/k);We(r,[m(S,z,A),m(S,y,A),m(P,y,E),m(P,z,E)],.14)}We(r,[m(0,z,w.rise),m(0,y,w.rise),m(1.55,y,w.rise),m(1.55,z,w.rise)],.14)}const v=xo("picasso-beach-lane-concrete");fo(r,v,1.6,(w,y)=>wt(w,y)-.008),xn(r,v,1.6,(w,y)=>wt(w,y)-.008,.45),uo(d,za,0,ka,-1.7,1.7,1,.85,(w,y)=>wt(w,y)+.004,(w,y)=>[w,-y]);{const w=ka-.55,y=Math.ceil(w/1),z=(k,m,M)=>{const[S,P]=Mn(k,m);return[S,wt(S,P)+M,P]};for(let k=0;k<y;k++){const m=ft(0,w,k/y),M=ft(0,w,(k+1)/y);We(r,[z(m,-1.65,.12),z(m,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}en(l,[Mn(0,-1.65),Mn(w,-1.65)],.14,.125,.45,wt,!1,1)}const b=(w,y,z,k)=>{const m=z*.5,M=k*.5,S=y-m,P=y+m,A=w-M,E=w+M,_=($,B)=>wt(...Mn($,B)),[G,T,D,W]=[_(A,S),_(A,P),_(E,S),_(E,P)],q=($,B,H)=>{const[Y,ct]=Mn($,B),lt=(B-S)/(P-S);return[Y,ft(ft(G,T,lt),ft(D,W,lt),($-A)/(E-A))+H,ct]},j=.035,R=Math.max(4,Math.round(z/.5));We(p,[q(A,P,.008),q(A,S,.008),q(E,S,.008),q(E,P,.008)],.045),We(p,[q(A,P,.015),q(A,S,.015),q(A+j,S,.015),q(A+j,P,.015)],.04),We(p,[q(E-j,P,.015),q(E-j,S,.015),q(E,S,.015),q(E,P,.015)],.04),We(p,[q(A,S+j,.015),q(A,S,.015),q(E,S,.015),q(E,S+j,.015)],.04),We(p,[q(A,P,.015),q(A,P-j,.015),q(E,P-j,.015),q(E,P,.015)],.04);const C=S+j,V=P-j,O=A+j,N=E-j;for(let $=0;$<R;$++){const B=ft(C,V,$/R),H=ft(C,V,($+1)/R),Y=$/R*z,ct=($+1)/R*z;Tr(x,q(O,B,.016),q(O,H,.016),q(N,H,.016),q(N,B,.016),[Y,0],[ct,0],[ct,.5],[Y,.5])}};b(16,0,3.3,.38);{const[w,y]=Jn.mouth.grate.centre,[z,k]=M0(za,w,y);b(z,-k,Jn.mouth.grate.length,Jn.mouth.grate.width)}uo(g,za,34.95,ka,-5.5,6.5,.55,.85,(w,y)=>wt(w,y)-.02,(w,y,z,k)=>[z,k]),uo(g,za,ka,40,-5.5,6.5,.85,.85,(w,y)=>wt(w,y)+.003,(w,y,z,k)=>[z,k]),xn(g,[Mn(34.95,5.5),Mn(34.95,-6.5),Mn(40,-6.5),Mn(40,5.5)],1.5,(w,y)=>wt(w,y)-.02,.45)}{const a=o(e),r=[br[0],...xr],d=[de(123,0),de(140.5,0)],l=xo("picasso-service-pavement"),p=[qa,Da,_n,xo("picasso-formal-garden-courtyard"),l,xo("picasso-hotel-apron"),xo("picasso-beach-road-forecourt"),xo("picasso-beach-lane-concrete"),xo("picasso-west-lawn-strip"),xo("picasso-west-brick-path")],x=(y,z)=>{let k=Math.min(Math.max(0,Ko(y,z,r)-3.2),Math.max(0,Ko(y,z,xs)-1),Math.max(0,Ko(y,z,M1)-3),Math.max(0,Ko(y,z,d)-2.2));if(k>0){for(const D of p)if(k=Math.min(k,tf(y,z,D)),k===0)break}const m=Cn(-112,-118,y)*Cn(-32,-38,z),M=ft(.1,.12,m);let S=k<=4?.35:ft(.35,M,Cn(4,8,k)),P=wt(y,z);const[A,E]=y1(y,z),_=y>=-15&&y<=12&&z>=45&&z<=78,G=A>=20&&A<=78&&E>=-4&&E<=8;if((_||G)&&(S=Math.max(S,.45),G||E<=9.5)){const[D,W]=Ve(eo(A,20,74),7.5);P=Math.min(P,wt(D,W))}let T=P-S;return z>=100&&y>=10?T=Math.min(T,-2.65):z>=102.5&&y>=-60&&(T=Math.min(T,-2.05)),T},g=de(123,-6),i=de(123,3),c=Math.max(-75,de(123,0)[0]+18),f=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,yo.z0],[yo.x1,yo.z0],[yo.x1,yo.z1],[-84,yo.z1],[-84,34],i];fo(a,f,2,x,[l]);const h=(y,z,k)=>{const m=I1(y,z,!1),M=(S,P,A,E,_,G,T,D,W)=>{const q=Math.max(_,T),j=Math.max(G,D),R=Math.min(_,T)-.04,C=Math.min(G,D)-.04,O=_+G>=T+D?W:[-W[0],0,-W[2]];Hs(a,[S[0],R,S[1]],[P[0],C,P[1]],[P[0],j,P[1]],[S[0],q,S[1]],[A,R],[E,C],[E,j],[A,q],O)};for(let S=0;S+1<m.length;S++){const P=m[S].p,A=m[S+1].p,E=m[S].s,_=m[S+1].s,G=A[0]-P[0],T=A[1]-P[1],D=Math.hypot(G,T);if(D<1e-5)continue;const W=[-T/D,0,G/D],q=x(P[0],P[1]),j=x(A[0],A[1]),R=k(P[0],P[1]),C=k(A[0],A[1]),V=q-R,O=j-C;if(V*O<-1e-6){const N=-V/(O-V),$=[ft(P[0],A[0],N),ft(P[1],A[1],N)],B=ft(E,_,N),H=ft(q,j,N);M(P,$,E,B,q,H,R,H,W),M($,A,B,_,H,j,H,C,W)}else M(P,A,E,_,q,j,R,C,W)}};h([[-145,-35],[-118,-35],g],1,()=>0),h([i,[-84,34],[-84,yo.z1],[c,yo.z1]],1,()=>0);const u=-.27-.014,v=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=v.map(y=>de(123,y)),w=y=>y<=-5?ft(0,u,eo(y+6,0,1)):y>=2?ft(u,0,eo(y-2,0,1)):u;for(let y=0;y+1<v.length;y++){const z=v[y],k=v[y+1],m=b[y],M=b[y+1],S=M[0]-m[0],P=M[1]-m[1],A=Math.hypot(S,P);if(A<1e-5)continue;const E=[-P/A,0,S/A],_=x(m[0],m[1]),G=x(M[0],M[1]),T=w(z),D=w(k),W=_-T,q=G-D,j=(R,C,V,O,N,$,B,H)=>{const Y=Math.max(N,B),ct=Math.max($,H),lt=Math.min(N,B)-.04,Pt=Math.min($,H)-.04,Ct=N+$>=B+H?E:[-E[0],0,-E[2]];Hs(a,[R[0],lt,R[1]],[C[0],Pt,C[1]],[C[0],ct,C[1]],[R[0],Y,R[1]],[V,lt],[O,Pt],[O,ct],[V,Y],Ct)};if(W*q<-1e-6){const R=-W/(q-W),C=[ft(m[0],M[0],R),ft(m[1],M[1],R)],V=ft(z,k,R),O=ft(_,G,R);j(m,C,z,V,_,O,T,O),j(C,M,V,k,O,G,O,D)}else j(m,M,z,k,_,G,T,D)}}{const a=o(t.sea),r=-120,d=220,l=106,p=330,x=-2.6,g=1.2,i=12,c=8;for(let f=0;f<i;f++){const h=ft(r,d,f/i),u=ft(r,d,(f+1)/i);for(let v=0;v<c;v++){const b=ft(l,p,v/c),w=ft(l,p,(v+1)/c),y=ft(x,g,v/c),z=ft(x,g,(v+1)/c);Tr(a,[h,y,b],[u,y,b],[u,z,w],[h,z,w],[h,b],[u,b],[u,w],[h,w])}}}}const Ke=`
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
`;function nf(t){if(typeof document>"u")return T0({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const r=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(r,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new _1(o);s.anisotropy=4,s.needsUpdate=!0;const a=T0({key:`x3-sign-${t}`,uniforms:{uSign:{value:s}},surface:Ke+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${t}`,a}function sf(t){const o=new Map,e=P=>{let A=o.get(P);return A||(A=nf(P),o.set(P,A)),A},n=T0({key:"x3-asphalt",surface:Ke+`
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
}`}),s=T0({key:"x3-stripe",surface:Ke+`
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
}`}),a=T0({key:"x3-blue-paint",surface:Ke+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),r=T0({key:"x3-concrete",surface:Ke+`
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
}`}),d=T0({key:"x3-lane-concrete",surface:Ke+`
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
}`}),l=T0({key:"x3-azulejo",surface:Ke+`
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
}`}),p=T0({key:"x3-gravel",surface:Ke+`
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
}`}),x=T0({key:"x3-bin-dado",surface:Ke+`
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
}`}),g=T0({key:"x3-plaster",surface:Ke+`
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
}`}),i=T0({key:"x3-sandstone",surface:Ke+`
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
}`}),c=T0({key:"x3-red-stripe",surface:Ke+`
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
}`}),f=T0({key:"x3-blue-bollard",surface:Ke+`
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
}`}),h=T0({key:"x3-car-paint",surface:Ke+`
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
}`}),u=T0({key:"x3-car-glass",surface:Ke+`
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
}`}),b=T0({key:"x3-yellow-bin",surface:Ke+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),w=T0({key:"x3-green-igloo",surface:Ke+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),y=T0({key:"x3-grey-bin",surface:Ke+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=T0({key:"x3-maroon-metal",surface:Ke+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),k=T0({key:"x3-foliage",params:{side:mo},translucency:!0,surface:Ke+`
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
}`}),M=T0({key:"x3-breeze-block",surface:Ke+`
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
}`}),S=T0({key:"x3-cast-grate",surface:Ke+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:r,laneConcrete:d,azulejo:l,gravel:p,binDado:x,plaster:g,sandstone:i,redStripe:c,blueBollard:f,carPaint:h,carGlass:u,tyre:v,yellowBin:b,greenIgloo:w,greyBin:y,maroonMetal:z,leaf:k,sea:m,breezeBlock:M,castIronGrate:S,sign:e}}const bt=(t,o,e)=>new tt(t,o,e);function af(t,o,e){let n=e[0],s=1/0;for(let a=0;a+1<e.length;a++){const[r,d]=e[a],[l,p]=e[a+1],x=l-r,g=p-d,i=x*x+g*g,c=i>1e-9?Math.max(0,Math.min(1,((t-r)*x+(o-d)*g)/i)):0,f=r+x*c,h=d+g*c,u=(t-f)*(t-f)+(o-h)*(o-h);u<s&&(s=u,n=[f,h])}return n}function Pc(t,o){const[e,n]=af(t,o,xs);return wt(e,n)-.03}function Ee(t,o,e,n,s,a,r,d,l,p,x){const g=-s,i=n,c=(f,h,u)=>[o+n*f+g*u,h,e+s*f+i*u];t.quad(c(a,p,l),c(r,p,l),c(r,x,l),c(a,x,l)),t.quad(c(r,p,d),c(a,p,d),c(a,x,d),c(r,x,d)),t.quad(c(r,p,l),c(r,p,d),c(r,x,d),c(r,x,l)),t.quad(c(a,p,d),c(a,p,l),c(a,x,l),c(a,x,d)),t.quad(c(a,x,l),c(r,x,l),c(r,x,d),c(a,x,d)),t.quad(c(a,p,d),c(r,p,d),c(r,p,l),c(a,p,l))}function Co(t,o,e){const[n,s,a,r]=o,[d,l,p,x]=e;t.quad(r,a,p,x),t.quad(s,n,d,l),t.quad(a,s,l,p),t.quad(n,r,x,d),t.quad(x,p,l,d),t.quad(n,s,a,r)}function Zr(t,o,e,n,s,a,r,d){const l=new tt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),p=o.clone().add(new tt(Math.cos(e)*n,a-r,Math.sin(e)*n)),x=o.clone().lerp(p,.48);x.y+=r*.28,t.seed=d,t.quad(ye(o),ye(x.clone().add(l)),ye(p),ye(x.sub(l)))}function Fe(t,o,e,n,s,a,r,d){const l=e.clone().normalize(),p=Math.abs(l.y)>.92?bt(1,0,0):bt(0,1,0),x=l.clone().cross(p).normalize(),g=x.clone().cross(l).normalize(),i=Math.cos(a),c=Math.sin(a),f=x.clone().multiplyScalar(i).addScaledVector(g,c).multiplyScalar(s*.5),h=g.clone().multiplyScalar(i).addScaledVector(x,-c),u=o.clone().addScaledVector(l,n),v=o.clone().addScaledVector(l,n*.48).addScaledVector(h,r);t.seed=d,t.quad(ye(o),ye(v.clone().add(f)),ye(u),ye(v.clone().sub(f)))}function Er(t,o,e,n,s,a,r,d,l,p,x){const g=n.clone().addScaledVector(s,a);Ut(t,n,g,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),f=n.clone().lerp(g,c),h=i*2.39996+e()*.55,u=r*I(e,.78,1.22),v=d*I(e,.8,1.2),b=u*I(e,.22,.65),w=u*I(e,.16,.44);Zr(o,f,h,u,v,b,w,I(e,p,x))}}function Fn(t,o,e,n,s,a,r,d=18,l){const p=l??wt(s,a),x=n()*Math.PI*2,g=I(n,.18,.52),i=11;let c=bt(s,p-.18,a);for(let u=1;u<=i;u++){const v=u/i,b=Math.sin(v*Math.PI*.78)*g,w=bt(s+Math.cos(x)*b,p-.18+(r+.18)*v,a+Math.sin(x)*b),y=ft(.29,.145,(u-1)/i)*(u===1?1.12:1),z=ft(.29,.145,v)*(1+.05*(u%2*2-1));Ut(t,c,w,y,z,7),c=w}const f=c.clone().add(bt(0,.34,0));Ut(t,c.clone().add(bt(0,-.18,0)),f,.21,.16,7);for(let u=0;u<6;u++){const v=u/6*Math.PI*2+n()*.3,b=c.clone().add(bt(Math.cos(v)*.14,-.08,Math.sin(v)*.14)),w=c.clone().add(bt(Math.cos(v)*.44,-.68-n()*.28,Math.sin(v)*.44));Ut(t,b,w,.036,.012,4)}const h=c.clone().add(bt(0,.18,0));for(let u=0;u<d;u++){const v=u<5?0:u<12?1:2,b=u*2.39996+n()*.28,w=Math.cos(b),y=Math.sin(b),z=-y,k=w,m=(v===0?1.85:v===1?2.55:2.35)*I(n,.88,1.14),M=v===0?1.35:v===1?.72:.12,S=v===0?-.15:v===1?-.85:-1.55,P=5;let A=h.clone();for(let E=1;E<=P;E++){const _=E/P,G=Math.sin(_*Math.PI*.85)*M+_*_*S,T=h.clone().add(bt(w*m*_,G,y*m*_));Ut(o,A,T,ft(.028,.008,(E-1)/P),ft(.028,.005,_),4);const D=E===1?1:2;for(let W=0;W<D;W++){const q=(W+.5)/D,j=(E-1+q)/P;if(j<.16)continue;const R=A.clone().lerp(T,q),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),V=(.36+.44*C)*I(n,.88,1.12),O=.055+.03*C,N=I(n,.55,.88);for(const $ of[-1,1]){const B=bt(z*$*.76+w*.48,.24-.55*j,k*$*.76+y*.48).normalize(),H=R.clone().addScaledVector(B,V*.52);H.y+=.05;const Y=R.clone().addScaledVector(B,V);Y.y-=V*.36;const ct=bt(w*O*.5,.02,y*O*.5);e.seed=N,e.quad(ye(R),ye(H.clone().add(ct)),ye(Y),ye(H.clone().sub(ct)))}}A=T}}}function da(t,o,e,n,s,a,r,d=0){const l=wt(s,a)+d,p=1.05*r,x=bt(s,l-.16-d,a),g=bt(s+I(n,-.06,.06),l+p,a+I(n,-.06,.06));Ut(t,x,g,.19*r,.15*r,7);const i=13;for(let c=0;c<i;c++){const f=c*2.39996+n()*.25,h=c<4?.88:c<9?.52:.16,u=(.72+n()*.28)*r,v=Math.cos(f),b=Math.sin(f),w=g.clone().add(bt(v*u*Math.cos(h),Math.sin(h)*u,b*u*Math.cos(h)));Ut(o,g,w,.022*r,.014*r,4);const y=(.62+n()*.16)*r;for(let z=-3;z<=3;z++){const k=f+z*.26,m=y*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*r,S=(.28+Math.abs(z)*.05)*r;Zr(e,w,k,m,.095*r,M,S,I(n,.42,.78))}}}function rf(t,o,e,n,s,a,r=.16){const d=wt(n,s),l=d+r,p=bt(n,l+.68,s);Ut(t,bt(n,d-.15,s),p,.19,.135,8);const x=bt(n,l+a,s);Ut(o,p.clone().add(bt(0,-.06,0)),x,.115,.062,6);for(let g=0;g<18;g++){const i=g*2.39996+I(e,-.18,.18),c=g/18,f=bt(n+Math.cos(i)*.05,l+.56+c*.55,s+Math.sin(i)*.05),h=.28+I(e,.14,.62),u=n+Math.cos(i)*h,v=s+Math.sin(i)*h,b=bt(u,f.y+I(e,.16,.34),v),w=l+a*I(e,.62,.98),y=bt(u+Math.cos(i)*.05,w,v+Math.sin(i)*.05);if(Ut(o,f,b,.088,.072,6),Ut(o,b,y,.074,.042,6),g%2===0){const z=b.clone().lerp(y,.38),k=z.x+Math.cos(i+.35)*.22,m=z.z+Math.sin(i+.35)*.22,M=bt(k,z.y+.16,m),S=bt(k,w-I(e,.12,.36),m);Ut(o,z,M,.058,.048,6),Ut(o,M,S,.05,.03,6)}}}function Ic(t,o,e,n,s,a,r=0){const d=wt(n,s),l=bt(n,d+r+.42*a,s);Ut(t,bt(n,d-.14,s),l,.085*a,.065*a,6);for(let p=0;p<20;p++){const x=p/20,g=p*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(x-.5)))*a,c=(.58*x-.06)*a,f=.07*a,h=l.clone().add(bt(0,(x-.5)*.14*a,0));Zr(o,h,g,i,.075*a,c,f,I(e,.32,.65))}}function qr(t,o,e,n,s,a=20,r=1,d=1){const l=s.length;if(l<2)return;const p=[];for(let i=0;i<l;i++){const c=s[Math.max(0,i-1)],f=s[Math.min(l-1,i+1)],h=f[0]-c[0],u=f[1]-c[1],v=Math.hypot(h,u)||1;p.push([u/v,-h/v])}const x=a+1,g=t.vertexCount;for(let i=0;i<l;i++){const[c,f]=s[i],[h,u]=p[i],v=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let b=0;b<=a;b++){const w=b/a*Math.PI*2,y=Math.cos(w),z=Math.sin(w),k=b/a*r;t.vertex([o+y*c,e+f,n+z*c],c<1e-5?[0,u>=0?1:-1,0]:[y*h,u,z*h],k,v)}}for(let i=0;i+1<l;i++)for(let c=0;c<a;c++){const f=g+i*x+c,h=g+i*x+c+1,u=g+(i+1)*x+c,v=g+(i+1)*x+c+1;t.tri(h,f,u),t.tri(h,u,v)}}function fa(t,o,e,n,s,a,r,d=10,l=6){const p=d+1,x=t.vertexCount;for(let g=0;g<=l;g++){const i=-Math.PI*.5+g/l*Math.PI,c=Math.cos(i),f=Math.sin(i);for(let h=0;h<=d;h++){const u=h/d*Math.PI*2,v=Math.cos(u),b=Math.sin(u),w=v*c,y=f,z=b*c;t.vertex([o+w*s,e+y*a,n+z*r],[w,y,z],h/d,g/l)}}for(let g=0;g<l;g++)for(let i=0;i<d;i++){const c=x+g*p+i,f=x+g*p+i+1,h=x+(g+1)*p+i,u=x+(g+1)*p+i+1;t.tri(f,c,h),t.tri(f,h,u)}}function cf(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const r=o?n.length:n.length-1;for(let d=0;d<r;d++){const l=n[d],p=n[(d+1)%n.length];a.push([l[0]*.75+p[0]*.25,l[1]*.75+p[1]*.25]),a.push([l[0]*.25+p[0]*.75,l[1]*.25+p[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Aa(t,o,e,n,s,a,r,d=0,l=.12,p=.38,x=2,g){const i=x>0?cf(n,r,x):[...n],c=i.length;if(c<(r?3:2))return;const h=s*.82*.5,u=a*.93,v=Math.min(.1,u*.2),b=Math.min(.075,h*.28),w=[];for(let m=0;m<c;m++){const M=i[r?(m-1+c)%c:Math.max(0,m-1)],S=i[m],P=i[r?(m+1)%c:Math.min(c-1,m+1)];let A=S[0]-M[0],E=S[1]-M[1];const _=Math.hypot(A,E);_>1e-6&&(A/=_,E/=_);let G=P[0]-S[0],T=P[1]-S[1];const D=Math.hypot(G,T);D>1e-6&&(G/=D,T/=D);let W=_>1e-6&&D>1e-6?A+G:D>1e-6?G:A,q=_>1e-6&&D>1e-6?E+T:D>1e-6?T:E;const j=Math.hypot(W,q)||1;W/=j,q/=j;const R=-q,C=W;let V=1;if(_>1e-6&&D>1e-6){const O=R*-E+C*A;V=O>.4?Math.min(1.35,1/O):1.35}w.push({rx:R,rz:C,scale:V})}const y=i.map(([m,M])=>wt(m,M)),z=(m,M,S)=>[i[m][0]+w[m].rx*M*w[m].scale,S,i[m][1]+w[m].rz*M*w[m].scale],k=r?c:c-1;for(let m=0;m<k;m++){const M=(m+1)%c,S=y[m]-.14,P=y[M]-.14,A=y[m]+d+u,E=y[M]+d+u,_=A-v,G=E-v;t.quad(z(m,h,S),z(M,h,P),z(M,h*.96,G),z(m,h*.96,_)),t.quad(z(m,h*.96,_),z(M,h*.96,G),z(M,h-b,E),z(m,h-b,A)),t.quad(z(M,-h,P),z(m,-h,S),z(m,-h*.96,_),z(M,-h*.96,G)),t.quad(z(M,-h*.96,G),z(m,-h*.96,_),z(m,-(h-b),A),z(M,-(h-b),E)),t.quad(z(m,-(h-b),A),z(m,h-b,A),z(M,h-b,E),z(M,-(h-b),E)),t.quad(z(m,h,S),z(m,-h,S),z(M,-h,P),z(M,h,P))}if(!r)for(const m of[0,c-1]){const M=m===0?h:-h,S=y[m]-.14,P=y[m]+d+u,A=P-v,E=Math.sign(M)*(h-b);t.quad(z(m,-M,S),z(m,M,S),z(m,M*.96,A),z(m,-M*.96,A)),t.quad(z(m,-M*.96,A),z(m,M*.96,A),z(m,E,P),z(m,-E,P))}for(let m=0;m<k;m++){const M=i[m],S=i[(m+1)%c],P=S[0]-M[0],A=S[1]-M[1],E=Math.hypot(P,A);if(E<.04)continue;const _=P/E,G=A/E,T=-G,D=_,W=(g==null?void 0:g.columns[m])??Math.max(1,Math.round(E/.19)),q=(g==null?void 0:g.leafScale)??1;for(let j=0;j<W;j++){const R=(j+.5+I(e,-.22,.22))/W,C=M[0]+P*R,V=M[1]+A*R,O=wt(C,V)+d,N=a>.9?4:3;for(const $ of[-1,1])for(let B=0;B<N;B++){const H=(B+.5+I(e,-.2,.2))/N,Y=O+a*(.08+.84*H),ct=$*h*(B===N-1?.88:.98),lt=bt(C+T*ct,Y,V+D*ct),Pt=bt(T*$*I(e,.45,.95)+_*I(e,-.75,.75),I(e,-.22,.62),D*$*I(e,.45,.95)+G*I(e,-.75,.75));Fe(o,lt,Pt,I(e,.12,.19)*q,I(e,.08,.13)*q,I(e,-1.1,1.1),.02,I(e,l,p))}for(const $ of[-.6,0,.6]){const B=$*h+I(e,-.04,.04),H=bt(C+T*B,O+a*I(e,.88,.97),V+D*B),Y=bt(T*I(e,-.65,.65)+_*I(e,-.75,.75),I(e,.28,.8),D*I(e,-.65,.65)+G*I(e,-.75,.75));Fe(o,H,Y,I(e,.13,.2)*q,I(e,.09,.14)*q,I(e,-1.2,1.2),.022,I(e,l,p))}}}}function lf(t,o,e){const n=el(),[s,a]=n.s,[r,d]=n.o,l=(r+d)/2,p=(r-d)/2,x=a-p,g=(r-d)*.8,i=n.height-.04;Aa(t,o,e,[de(s+n.wall,l),de((s+a)/2,l),de(a-n.wall,l)],g,1.24,!1,i,.16,.44,0,{columns:[17,16],leafScale:.7}),Aa(t,o,e,[de(x,l),de(x,-3.1),de(x,-4.85)],g,.94,!1,i,.1,.34,0,{columns:[9,9],leafScale:.7})}function ua(t,o,e,n,s,a,r=0){const d=wt(n,s)+r,l=bt(n,d-.14,s),p=16;for(let x=0;x<p;x++){const g=x<6?0:x<12?1:2,i=x*2.39996+I(e,-.22,.22),c=(g===0?.22:g===1?.52:.76)*a*I(e,.82,1.18),f=(g===0?1.42:g===1?1.12:.78)*a*I(e,.86,1.14),h=Math.cos(i),u=Math.sin(i),v=bt(n+h*c,d+f,s+u*c);Ut(t,l,v,.026*a,.015*a,5);const b=(g===0?.78:g===1?.88:.74)*a*I(e,.88,1.14),w=(.28+.08*(1-g*.2))*a*I(e,.88,1.14),y=bt(h*.82,g===0?.72:g===1?.42:.16,u*.82).normalize(),z=v.clone().addScaledVector(y,b*.54),k=bt(h*.94,g===0?.24:g===1?-.14:-.36,u*.94).normalize(),m=I(e,.44,.82);Fe(o,v,y,b*.62,w,I(e,-.35,.35),.045*a,m),Fe(o,z,k,b*.58,w*.86,I(e,-.45,.45),.035*a,m+.04)}}function Z1(t,o,e,n,s,a,r,d,l=0,p=.14,x=.38,g=wt){const i=d?s.length:s.length-1,c=a*.76,f=r*.9;for(let h=0;h<i;h++){const u=s[h],v=s[(h+1)%s.length],b=v[0]-u[0],w=v[1]-u[1],y=Math.hypot(b,w);if(y<.05)continue;const z=b/y,m=-(w/y),M=z,S=Math.max(1,Math.ceil(y/1.2));for(let E=0;E<S;E++){const _=E/S,G=(E+1)/S,T=u[0]+b*_,D=u[1]+w*_,W=u[0]+b*G,q=u[1]+w*G,j=g(T,D),R=g(W,q),C=c*.5,V=[[T-m*C,j-.12,D-M*C],[W-m*C,R-.12,q-M*C],[W+m*C,R-.12,q+M*C],[T+m*C,j-.12,D+M*C]],O=[[T-m*C*.94,j+l+f,D-M*C*.94],[W-m*C*.94,R+l+f,q-M*C*.94],[W+m*C*.94,R+l+f,q+M*C*.94],[T+m*C*.94,j+l+f,D+M*C*.94]];Co(t,V,O)}const A=Math.max(1,Math.round(y/.42));for(let E=0;E<A;E++){const _=(E+.5)/A,G=u[0]+b*_+(n()-.5)*.06,T=u[1]+w*_+(n()-.5)*.06,D=g(G,T),W=D+l,q=bt(G,D-.12,T),j=bt(G,W+r*I(n,.78,.88),T);Ut(o,q,j,.018,.008,4),Er(o,e,n,j.clone(),bt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,x);for(const R of[-1,1]){const C=W+r*I(n,.36,.72),V=bt(G,C,T),O=bt(m*R,I(n,.08,.45),M*R).normalize();Er(o,e,n,V,O,a*.44,.21,.11,4,p,x)}}}}function M2(t,o,e,n,s,a,r,d,l=36,p=0,x=.14,g=.4){const c=r*.84*.5,f=d*.94,h=Math.min(.11,f*.18),u=Math.min(.085,c*.24),v=[],b=[],w=[];for(let _=0;_<l;_++){const G=_/l*Math.PI*2,T=Math.cos(G),D=Math.sin(G);v.push(T),b.push(D),w.push(wt(n+T*a,s+D*a))}const y=(_,G,T)=>[n+v[_]*G,T,s+b[_]*G],z=a+c,k=a+c*.98,m=a+c-u,M=Math.max(.2,a-c),S=Math.max(.2,a-c*.98),P=Math.max(.2,a-c+u);for(let _=0;_<l;_++){const G=(_+1)%l,T=w[_]-.12,D=w[G]-.12,W=w[_]+p+f,q=w[G]+p+f,j=W-h,R=q-h;t.quad(y(G,z,D),y(_,z,T),y(_,k,j),y(G,k,R)),t.quad(y(G,k,R),y(_,k,j),y(_,m,W),y(G,m,q)),t.quad(y(_,M,T),y(G,M,D),y(G,S,R),y(_,S,j)),t.quad(y(_,S,j),y(G,S,R),y(G,P,q),y(_,P,W)),t.quad(y(_,P,W),y(G,P,q),y(G,m,q),y(_,m,W)),t.quad(y(G,M,D),y(_,M,T),y(_,z,T),y(G,z,D))}const A=2*Math.PI*a,E=Math.max(l*2,Math.round(A/.21));for(let _=0;_<E;_++){const G=(_+I(e,-.25,.25))/E*Math.PI*2,T=Math.cos(G),D=Math.sin(G),W=-D,q=T,j=wt(n+T*a,s+D*a)+p;for(let R=0;R<3;R++){const C=(R+.5+I(e,-.18,.18))/3,V=j+d*(.14+.78*C),O=a+c*(R===2?.88:.96),N=bt(n+T*O,V,s+D*O);for(let $=0;$<2;$++){const B=I(e,-.85,.85),H=bt(T*I(e,.45,.95)+W*B,I(e,-.25,.65),D*I(e,.45,.95)+q*B);Fe(o,N,H,I(e,.16,.24),I(e,.11,.16),I(e,-1.1,1.1),I(e,.015,.035),I(e,x,g))}}for(let R=0;R<2;R++){const C=j+d*(.34+.42*R+I(e,-.06,.06)),V=Math.max(.2,a-c*.94),O=bt(n+T*V,C,s+D*V),N=I(e,-.75,.75),$=bt(-T*I(e,.45,.9)+W*N,I(e,-.15,.55),-D*I(e,.45,.9)+q*N);Fe(o,O,$,I(e,.16,.23),I(e,.11,.16),I(e,-1,1),.025,I(e,x,g))}for(const R of[-c*.62,0,c*.62]){const C=a+R+I(e,-.05,.05),V=bt(n+T*C,j+d*I(e,.88,.96),s+D*C),O=bt(T*I(e,-.65,.65)+W*I(e,-.75,.75),I(e,.28,.78),D*I(e,-.65,.65)+q*I(e,-.75,.75));Fe(o,V,O,I(e,.17,.25),I(e,.12,.17),I(e,-1.2,1.2),.025,I(e,x,g))}}}function Nn(t,o,e,n,s,a,r,d,l,p=.24,x=5,g){const i=g??wt(n,s),c=a*I(e,.34,.42),f=bt(n,i-.18,s),h=bt(n+I(e,-.14,.14),i+c*.55,s+I(e,-.14,.14)),u=bt(n+I(e,-.22,.22),i+c,s+I(e,-.22,.22));Ut(t,f,h,p*1.15,p*.92,8),Ut(t,h,u,p*.92,p*.74,8);for(let v=0;v<x;v++){const b=v/x*Math.PI*2+I(e,-.35,.35),w=r*I(e,.35,.56),y=(a-c)*I(e,.44,.65),z=u.clone().add(bt(Math.cos(b)*w,y,Math.sin(b)*w));Ut(t,u,z,p*.52,p*.32,7);for(let k=0;k<3;k++){const m=b+(k-1)*.65+I(e,-.22,.22),M=r*I(e,.32,.55),S=(a-c)*I(e,.18,.46),P=z.clone().add(bt(Math.cos(m)*M,S,Math.sin(m)*M));Ut(t,z,P,p*.28,p*.11,5);for(let A=0;A<4;A++){const E=m+(A-1.5)*.85+e()*.3,_=bt(Math.cos(E),I(e,-.15,.58),Math.sin(E)).normalize(),G=z.clone().lerp(P,.55+.45*(A/3));Er(t,o,e,G,_,I(e,.65,1.15),I(e,.42,.68),I(e,.24,.38),7,d,l)}}}}function hf(t,o,e,n,s,a,r,d=.34){const l=wt(n,s),p=a*I(e,.33,.39),x=bt(n,l-.22,s),g=bt(n+I(e,-.12,.12),l+p*.54,s+I(e,-.12,.12)),i=bt(n+I(e,-.18,.18),l+p,s+I(e,-.18,.18));Ut(t,x,g,d*1.18,d*.94,8),Ut(t,g,i,d*.94,d*.78,8);const c=(u,v,b)=>{for(let w=0;w<b;w++){const y=w*2.39996+e()*.65,z=I(e,-.45,.72),k=v*I(e,.08,.68),m=Math.cos(z),M=bt(Math.cos(y)*m,Math.sin(z),Math.sin(y)*m),S=u.clone().addScaledVector(M,k),P=M.clone().add(bt(I(e,-.35,.35),I(e,-.25,.42),I(e,-.35,.35))),A=I(e,.45,.75),E=A*I(e,.68,.86);Fe(o,S,P,A,E,I(e,-1.25,1.25),A*I(e,.08,.18),I(e,1.55,1.98))}},f=7;for(let u=0;u<f;u++){const v=u/f*Math.PI*2+I(e,-.24,.24),b=u%3===0,w=r*I(e,b?.3:.42,b?.5:.64),y=(a-p)*I(e,b?.48:.28,b?.68:.52),z=i.clone().add(bt(Math.cos(v)*w,y,Math.sin(v)*w));Ut(t,i,z,d*.54,d*.32,7);for(let k=0;k<4;k++){const m=v+(k-1.5)*.54+I(e,-.18,.18),M=r*I(e,.32,.56),S=(a-p)*I(e,b?.16:.04,b?.44:.34),P=z.clone().add(bt(Math.cos(m)*M,S,Math.sin(m)*M));P.y=Math.max(l+4.35,P.y),Ut(t,z,P,d*.28,d*.11,5);const A=z.clone().lerp(P,.58);c(A,.95,10);for(let E=0;E<3;E++){const _=m+(E-1)*.72+I(e,-.22,.22),G=I(e,.85,1.45),T=I(e,-.18,.78),D=z.clone().lerp(P,.7+.3*(E/2)),W=D.clone().add(bt(Math.cos(_)*G,T,Math.sin(_)*G));W.y=Math.max(l+4.15,W.y),Ut(t,D,W,.036,.012,4),c(W,1.05,14)}}}const h=l+a*.76;for(let u=0;u<18;u++){const v=u*2.39996+e()*.4,b=r*I(e,.14,.72),w=h+(1-b/(r*.85)*.55)*a*.19+I(e,-.4,.45);c(bt(n+Math.cos(v)*b,w,s+Math.sin(v)*b),1.15,10)}}function Mo(t,o,e,n,s=3,a=0,r=0){if(o.length<2)return;const d=[],l=[],p=o.length;for(let m=0;m+1<p;m++){const M=o[Math.max(0,m-1)],S=o[m],P=o[m+1],A=o[Math.min(p-1,m+2)],E=e[Math.max(0,m-1)],_=e[m],G=e[m+1],T=e[Math.min(p-1,m+2)],D=m===p-2?s+1:s;for(let W=0;W<D;W++){const q=W/s,j=q*q,R=j*q,C=(V,O,N,$)=>.5*(2*O+(-V+N)*q+(2*V-5*O+4*N-$)*j+(-V+3*O-3*N+$)*R);d.push(bt(C(M.x,S.x,P.x,A.x),C(M.y,S.y,P.y,A.y),C(M.z,S.z,P.z,A.z))),l.push(Math.max(.004,C(E,_,G,T)))}}const x=d.length,g=n+1,i=[];for(let m=0;m<x;m++){const M=d[Math.max(0,m-1)],S=d[Math.min(x-1,m+1)];i.push(S.clone().sub(M).normalize())}const c=[],f=[],h=i[0],u=Math.abs(h.y)>.92?bt(1,0,0):bt(0,1,0);let v=h.clone().cross(u).normalize();for(let m=0;m<x;m++){const M=i[m],S=v.clone().addScaledVector(M,-v.dot(M));v=S.lengthSq()>1e-8?S.normalize():M.clone().cross(Math.abs(M.y)>.9?bt(1,0,0):bt(0,1,0)).normalize();const P=M.clone().cross(v).normalize();c.push(v.clone()),f.push(P)}const b=[],w=[],y=[0];for(let m=1;m<x;m++)y.push(y[m-1]+d[m].distanceTo(d[m-1]));for(let m=0;m<x;m++){const M=m/Math.max(1,x-1),S=m===0?l[1]-l[0]:m===x-1?l[x-1]-l[x-2]:(l[m+1]-l[m-1])*.5,P=m===0?Math.max(1e-4,y[1]-y[0]):m===x-1?Math.max(1e-4,y[x-1]-y[x-2]):Math.max(1e-4,(y[m+1]-y[m-1])*.5),A=S/P,E=[],_=[];for(let G=0;G<=n;G++){const T=G/n*Math.PI*2,D=Math.cos(T),W=Math.sin(T),q=c[m].clone().multiplyScalar(D).addScaledVector(f[m],W),j=a>0?1+a*(.62*Math.sin(T*5+r+M*4.2)+.38*Math.cos(T*3-r*1.3+M*6.5)):1,R=l[m]*j,C=d[m].clone().addScaledVector(q,R),V=q.clone().addScaledVector(i[m],-A).normalize();E.push(ye(C)),_.push(ye(V))}b.push(E),w.push(_)}const z=t.vertexCount;for(let m=0;m<x;m++){const M=y[m];for(let S=0;S<=n;S++)t.vertex(b[m][S],w[m][S],S/n*(2*Math.PI*l[m]),M)}for(let m=0;m+1<x;m++)for(let M=0;M<n;M++){const S=z+m*g+M,P=z+m*g+M+1,A=z+(m+1)*g+M,E=z+(m+1)*g+M+1;t.tri(S,P,E),t.tri(S,E,A)}const k=(m,M)=>{const S=M?i[m]:i[m].clone().negate(),P=ye(S),A=d[m].clone().addScaledVector(S,M?l[m]*.25:0),E=t.vertex(ye(A),P,0,0),_=t.vertexCount;for(let G=0;G<n;G++)t.vertex(b[m][G],P,0,0);for(let G=0;G<n;G++){const T=(G+1)%n;M?t.tri(E,_+G,_+T):t.tri(E,_+T,_+G)}};k(0,!1),k(x-1,!0)}function Oa(t,o,e,n,s,a,r){const d=n.clone().normalize(),l=e.clone(),p=e.clone().addScaledVector(d,.1),x=e.clone().addScaledVector(d,.23),g=e.clone().addScaledVector(d,.34),i=e.clone().addScaledVector(d,.41);Mo(t,[l,p,x,g,i],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+I(o,-.28,.28),h=x.clone().add(bt(Math.cos(f)*a*.32,-.03,Math.sin(f)*a*.32)),u=h.clone().add(bt(Math.cos(f)*a*.56,I(o,.02,.09),Math.sin(f)*a*.56)),v=u.clone().add(bt(Math.cos(f)*a*.22,.05,Math.sin(f)*a*.22));Mo(t,[h,u,v],[a*.46,a*.4,a*.14],10,2,.08,c)}for(let c=0;c<r;c++){const f=c/r*Math.PI*2+I(o,-.32,.32),h=a*I(o,.22,.68),u=g.clone().add(bt(Math.cos(f)*h,I(o,-.05,.04),Math.sin(f)*h)),v=I(o,.22,.42),b=I(o,.06,.18),w=u.clone().add(bt(Math.cos(f)*b*.68,v*.52,Math.sin(f)*b*.68)),y=w.clone().add(bt(Math.cos(f+I(o,-.3,.3))*b*.36,v*.48,Math.sin(f+I(o,-.3,.3))*b*.36)),z=I(o,.02,.03);if(Mo(t,[u,w,y],[z,z*.58,.007],8,2),c%2===0){const k=f+(c%4===0?.65:-.65),m=I(o,.14,.24),M=w.clone().add(bt(Math.cos(k)*m*.55,m*.84,Math.sin(k)*m*.55));Mo(t,[w,w.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function df(t,o,e,n){const s=wt(e,n),a=(f,h,u)=>bt(e+f,s+h,n+u),r=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];Mo(t,r,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const h=f/5*Math.PI*2+I(o,-.22,.22),u=a(Math.cos(h)*.26,-.18,Math.sin(h)*.26),v=a(Math.cos(h)*.18,.12,Math.sin(h)*.18),b=a(Math.cos(h)*.09,.48,Math.sin(h)*.09);Mo(t,[u,v,b],[.105,.078,.032],10,2)}const l=r[r.length-1];Mo(t,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[l.clone().add(bt(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];Mo(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),Oa(t,o,p[4],bt(.06,1,-.05),.124,.182,8);const x=[p[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];Mo(t,x,[.106,.092,.1],12,2,.06,2.1),Oa(t,o,x[2],bt(.26,.95,.14),.1,.154,7);const g=[l.clone().add(bt(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];Mo(t,g,[.152,.132,.118,.11,.12],12,3,.05,1.7),Oa(t,o,g[4],bt(-.08,1,.06),.12,.176,8);const i=[l.clone().add(bt(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];Mo(t,i,[.122,.102,.092,.1],12,3,.06,2.8),Oa(t,o,i[3],bt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(bt(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];Mo(t,c,[.132,.112,.1,.108],12,3,.05,3.6),Oa(t,o,c[3],bt(-.04,.98,-.18),.108,.156,7)}function ff(t,o,e,n,s,a,r){const d=wt(s,a),l=[bt(s,d-.2,a),bt(s,d+r*.35,a),bt(s,d+r*.72,a),bt(s,d+r,a)];Mo(t,l,[.3,.22,.12,.028],12,3);const p=19;for(let g=0;g<p;g++){const i=g/(p-1),c=d+ft(2.4,r-.18,i),f=ft(3.45,.38,Math.pow(i,.9)),h=g<7?8:g<14?7:6,u=g*.68;for(let v=0;v<6;v++){const b=u+v/6*Math.PI*2+I(n,-.18,.18),w=bt(s+Math.cos(b)*.14,c-.04,a+Math.sin(b)*.14),y=bt(Math.cos(b)*.85,.52,Math.sin(b)*.85);Fe(e,w,y,ft(.64,.28,i),ft(.24,.13,i),I(n,-.45,.45),.035,I(n,.08,.24))}for(let v=0;v<h;v++){const b=u+v/h*Math.PI*2+I(n,-.07,.07),w=Math.cos(b),y=Math.sin(b),z=-y,k=w,m=bt(s,c,a),M=bt(s+w*f*.56,c-f*.06,a+y*f*.56),S=bt(s+w*f,c+f*.19,a+y*f);Ut(t,m,M,ft(.052,.02,i),ft(.032,.012,i),5),Ut(o,m.clone().lerp(M,.18),M.clone().add(bt(0,.03,0)),ft(.14,.06,i),ft(.11,.045,i),6),Ut(o,M.clone().add(bt(0,.03,0)),S.clone().add(bt(0,.04,0)),ft(.11,.045,i),ft(.042,.018,i),6);const P=Math.max(5,Math.round(f*4.2));for(let A=1;A<=P;A++){const E=A/P,_=E<.56?m.clone().lerp(M,E/.56):M.clone().lerp(S,(E-.56)/.44),G=ft(1,.58,E*.72)*ft(1,.48,i);for(const T of[-1,1]){const D=bt(w*.64+z*T*.74,I(n,.24,.58),y*.64+k*T*.74);Fe(e,_,D,I(n,.34,.48)*G,I(n,.14,.2)*G,I(n,-.55,.55),.03,I(n,.08,.3));const W=bt(w*.42+z*T*.46,I(n,.72,1.08),y*.42+k*T*.46);Fe(e,_.clone().add(bt(0,.03,0)),W,I(n,.24,.36)*G,I(n,.11,.16)*G,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let A=0;A<4;A++){const E=bt(w*.78+z*(A-1.5)*.36,I(n,.55,.98),y*.78+k*(A-1.5)*.36);Fe(e,S,E,ft(.38,.2,i),ft(.15,.09,i),I(n,-.45,.45),.025,I(n,.1,.32))}}}const x=bt(s,d+r-.22,a);Ut(o,x,x.clone().add(bt(0,.65,0)),.075,.014,6);for(let g=0;g<10;g++){const i=g*2.39996+n()*.22,c=x.clone().add(bt(Math.cos(i)*.05,g*.06,Math.sin(i)*.05)),f=bt(Math.cos(i)*.32,1,Math.sin(i)*.32);Fe(e,c,f,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function uf(t,o,e,n,s,a,r,d,l){const p=wt(n,s),x=I(e,-.07,.07),g=I(e,-.07,.07),i=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],h=[.94,.98,.94,.82,.64,.38,.18],u=[];for(let m=0;m<f.length;m++){const M=f[m],S=m===0?p-.22:p+a*M,P=n+x*M,A=s+g*M,E=r*h[m],_=[];for(let G=0;G<c;G++){const T=G/c*Math.PI*2+i*.25,D=1+.08*Math.sin(T*2+i+M*3.1)+.05*Math.cos(T*3-i*1.4+M*4.5),W=E*D;_.push([P+Math.cos(T)*W,S,A+Math.sin(T)*W])}u.push(_)}for(let m=0;m+1<u.length;m++){const M=u[m],S=u[m+1];for(let P=0;P<c;P++){const A=(P+1)%c;t.quad(M[A],M[P],S[P],S[A])}}const v=[n+x*.97,p+a*.97,s+g*.97],b=u[u.length-1],w=[0,1,0],y=t.vertex(v,w,0,0);for(let m=0;m<c;m++){const M=(m+1)%c,S=t.vertex(b[M],w,0,0),P=t.vertex(b[m],w,0,0);t.tri(y,S,P)}const z=12;for(let m=0;m<z;m++){const M=.06+m/(z-1)*.88,S=p+a*M,P=n+x*M,A=s+g*M,E=M<.36?ft(.95,.98,M/.36):ft(.98,.22,Math.pow((M-.36)/.64,1.25)),_=r*E,G=8;for(let T=0;T<G;T++){const D=i+m*.48+T/G*Math.PI*2+I(e,-.18,.18),W=Math.cos(D),q=Math.sin(D),R=W*d+q*l>-.15?4:1,C=bt(P+W*_*.9,S,A+q*_*.9),V=-q,O=W;for(let N=0;N<R;N++){const $=C.clone().add(bt(V*I(e,-.16,.16)+W*I(e,-.04,.05),I(e,-.2,.22),O*I(e,-.16,.16)+q*I(e,-.04,.05))),B=bt(W*I(e,.36,.72)+V*I(e,-.34,.34),I(e,.65,1.08),q*I(e,.36,.72)+O*I(e,-.34,.34)),H=ft(.37,.23,M)*I(e,.84,1.18),Y=H*I(e,.44,.58);Fe(o,$,B,H,Y,I(e,-.75,.75),H*.09,I(e,.1,.46))}}}const k=bt(n+x*.94,p+a*.92,s+g*.94);for(let m=0;m<12;m++){const M=m*2.39996+e()*.35,S=r*I(e,.06,.24),P=k.clone().add(bt(Math.cos(M)*S,I(e,-.14,.16),Math.sin(M)*S)),A=bt(Math.cos(M)*I(e,.28,.55),I(e,.75,1.05),Math.sin(M)*I(e,.28,.55)),E=I(e,.23,.33);Fe(o,P,A,E,E*I(e,.46,.6),I(e,-.8,.8),E*.09,I(e,.12,.44))}}function k2(t,o,e,n,s,a=0){const r=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),p=wt(e,n)+a;Ut(r,bt(e,p-.18-a,n),bt(e,p+.04,n),.075,.075,8),Ee(r,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const h of[-.1,.1])Ut(d,bt(e+f,p+.03,n+h),bt(e+f,p+.055,n+h),.012,.012,6);const x=p+s-.56;Ut(r,bt(e,p+.035,n),bt(e,p+.52,n),.095,.068,10),Ut(r,bt(e,p+.52,n),bt(e,x,n),.056,.038,10),Ut(r,bt(e,p+.49,n),bt(e,p+.55,n),.088,.078,10);const g=x+.09,i=g+.28,c=i+.19;Ut(r,bt(e,x,n),bt(e,g,n),.065,.14,6),Ut(l,bt(e,g,n),bt(e,i,n),.135,.195,6);for(let f=0;f<6;f++){const h=f/6*Math.PI*2;Ut(r,bt(e+Math.cos(h)*.142,g,n+Math.sin(h)*.142),bt(e+Math.cos(h)*.202,i,n+Math.sin(h)*.202),.011,.011,4)}Ut(r,bt(e,i,n),bt(e,c,n),.25,.025,6),Ut(r,bt(e,c,n),bt(e,c+.08,n),.024,.008,6)}function z2(t,o,e,n,s=.87){const a=o(t.redStripe),r=o(t.base.ironBlack),d=wt(e,n);qr(r,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;qr(a,e,d,n,[[l,.01],[l,s*.34],[l,s*.69],[l,s-.042],[l*.94,s-.022],[l*.72,s-.007],[l*.36,s],[0,s+.004]],20,1,s)}function S2(t,o,e,n,s=0){const a=o(t.base.painted),r=o(t.base.lifeRing),d=o(t.redStripe),l=o(t.base.ironBlack),p=o(t.base.steel),x=n[0]-e[0],g=n[1]-e[1],i=Math.hypot(x,g)||1,c=x/i,f=g/i,h=wt(e[0],e[1]),u=wt(n[0],n[1]);Ee(l,e[0],e[1],c,f,-.21,.21,-.19,.19,h-.12,h+.08),Ee(a,e[0],e[1],c,f,-.19,.19,-.17,.17,h+.08,h+1.04),Ee(r,e[0],e[1],c,f,-.2,.2,-.18,.18,h+1.04,h+1.12),Ut(p,bt(e[0]-f*.17,h+.95,e[1]+c*.17),bt(e[0]-f*.25,h+.95,e[1]+c*.25),.075,.068,12);const v=-f,b=c,w=.21,y=bt(e[0]+v*w+c*.05,h+.95,e[1]+b*w+f*.05),z=bt(n[0]+v*w-c*.02,u+.95,n[1]+b*w-f*.02),k=y.distanceTo(z),m=e[0]+v*w,M=h+.95,S=e[1]+b*w,P=s*Math.PI/180,A=Math.cos(P),E=Math.sin(P),_=s>0?0:(u-h)/Math.max(.1,k),G=(Y,ct,lt)=>[m+c*(Y*A-ct*E)+v*lt,M+Y*E+ct*A+Y*_,S+f*(Y*A-ct*E)+b*lt],T=2,D=2+k+.04,W=G(-.04,-.045,-.024),q=G(k,-.045,-.024),j=G(k,-.045,.024),R=G(-.04,-.045,.024),C=G(-.04,.045,-.024),V=G(k,.045,-.024),O=G(k,.045,.024),N=G(-.04,.045,.024);d.quadUV(R,j,O,N,[T,0],[D,0],[D,.09],[T,.09]),d.quadUV(q,W,C,V,[D,0],[T,0],[T,.09],[D,.09]),d.quadUV(N,O,V,C,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(W,q,j,R,[T,0],[D,0],[D,.05],[T,.05]),d.quadUV(j,q,V,O,[D,0],[D+.05,0],[D+.05,.09],[D,.09]),d.quadUV(W,R,N,C,[T,0],[T+.05,0],[T+.05,.09],[T,.09]);const $=n[0]+v*w,B=n[1]+b*w,H=wt($,B);Ee(p,$,B,c,f,-.11,.11,-.11,.11,H-.1,H+.025),Ee(r,$,B,c,f,-.04,.04,-.04,.04,H+.025,H+.91),Ut(r,bt($,H+.9,B),bt($+v*.075,H+1.03,B+b*.075),.018,.014,6),Ut(r,bt($,H+.9,B),bt($-v*.075,H+1.03,B-b*.075),.018,.014,6),Ee(l,$,B,c,f,-.09,-.04,-.04,.04,H+.52,H+.64)}function pf(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),a=o(t.tyre),r=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),p=o(t.base.lifeRing),x=e.length,g=e.width,i=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),h=-f,u=c,v=x*.31,b=wt(e.x-c*v,e.z-f*v),w=wt(e.x+c*v,e.z+f*v),y=Yt=>ft(b,w,Yt/(2*v)+.5),z=(Yt,Gt,S0)=>[e.x+c*Yt+h*S0,y(Yt)+Gt,e.z+f*Yt+u*S0],k=(Yt,Gt,S0,a0,Xt)=>[z(Yt,Xt,S0),z(Gt,Xt,S0),z(Gt,Xt,a0),z(Yt,Xt,a0)],m=(Yt,Gt,S0=!0)=>{const a0=Gt.length,Xt=Gt[0].length,v0=Array.from({length:a0},()=>Array.from({length:Xt},()=>[0,0,0])),t0=(it,ht,zt)=>{const st=Gt[it+1][ht],Mt=Gt[it][ht],Vt=Gt[it+1][zt],Lt=Mt[0]-st[0],$t=Mt[1]-st[1],Et=Mt[2]-st[2],Jt=Vt[0]-st[0],Kt=Vt[1]-st[1],x0=Vt[2]-st[2],e0=$t*x0-Et*Kt,Ht=Et*Jt-Lt*x0,u0=Lt*Kt-$t*Jt;for(const[q0,k0]of[[it+1,ht],[it,ht],[it,zt],[it+1,zt]])v0[q0][k0][0]+=e0,v0[q0][k0][1]+=Ht,v0[q0][k0][2]+=u0};for(let it=0;it+1<a0;it++)for(let ht=0;ht+1<Xt;ht++)t0(it,ht,ht+1);const U=Yt.vertexCount;for(let it=0;it<a0;it++)for(let ht=0;ht<Xt;ht++){const zt=v0[it][ht],st=Math.hypot(zt[0],zt[1],zt[2])||1;Yt.vertex(Gt[it][ht],[zt[0]/st,zt[1]/st,zt[2]/st],it/Math.max(1,a0-1),ht/Math.max(1,Xt-1))}for(let it=0;it+1<a0;it++)for(let ht=0;ht+1<Xt;ht++){const zt=U+(it+1)*Xt+ht,st=U+it*Xt+ht,Mt=U+it*Xt+(ht+1),Vt=U+(it+1)*Xt+(ht+1);Yt.tri(zt,st,Mt),Yt.tri(zt,Mt,Vt)}if(S0)for(let it=0;it+1<a0;it++)Yt.quad(Gt[it+1][Xt-1],Gt[it][Xt-1],Gt[it][0],Gt[it+1][0]);const rt=(it,ht)=>{let zt=0,st=0,Mt=0;for(const Jt of it)zt+=Jt[0],st+=Jt[1],Mt+=Jt[2];const Vt=[zt/Xt,st/Xt,Mt/Xt],Lt=ht?[c,0,f]:[-c,0,-f],$t=Yt.vertex(Vt,Lt,0,0),Et=Yt.vertexCount;for(let Jt=0;Jt<Xt;Jt++){const Kt=ht?a0-1:0,x0=v0[Kt][Jt],e0=Math.hypot(x0[0],x0[1],x0[2])||1;let Ht=Lt[0]*.65+x0[0]/e0*.35,u0=Lt[1]*.65+x0[1]/e0*.35,q0=Lt[2]*.65+x0[2]/e0*.35;const k0=Math.hypot(Ht,u0,q0)||1;Yt.vertex(it[Jt],[Ht/k0,u0/k0,q0/k0],0,0)}for(let Jt=0;Jt<Xt;Jt++){const Kt=(Jt+1)%Xt;ht?Yt.tri($t,Et+Jt,Et+Kt):Yt.tri($t,Et+Kt,Et+Jt)}};rt(Gt[0],!1),rt(Gt[a0-1],!0)},M=(Yt,Gt,S0,a0,Xt,v0,t0,U,rt,it,ht,zt,st)=>[z(Yt,Gt,-S0),z(Yt,a0,-Xt),z(Yt,v0,-t0),z(Yt,U,-rt),z(Yt,it,-ht),z(Yt,zt,-st),z(Yt,zt,st),z(Yt,it,ht),z(Yt,U,rt),z(Yt,v0,t0),z(Yt,a0,Xt),z(Yt,Gt,S0)],S=i>1.53,P=i<=1.47,A=S?.325:.295,E=.2,_=g*.5,G=x*.5,T=S?.24:.2,D=S?.92:.83,W=S?.86:.76,q=S?.66:.57,j=S?.92:P?.86:.81;for(const Yt of[-1,1]){const Gt=Yt*v,S0=y(Gt)+A;for(const a0 of[-1,1]){const Xt=a0*(_-.018),v0=Xt-a0*E,t0=bt(e.x+c*Gt+h*v0,S0,e.z+f*Gt+u*v0),U=bt(e.x+c*Gt+h*Xt,S0,e.z+f*Gt+u*Xt);Ut(a,t0,U,A,A,18);const rt=Xt+a0*.016,it=v0-a0*.035;Ut(d,bt(e.x+c*Gt+h*it,S0+.022,e.z+f*Gt+u*it),bt(e.x+c*Gt+h*rt,S0+.022,e.z+f*Gt+u*rt),A*1.13,A*1.09,16);const ht=bt(e.x+c*Gt+h*(Xt-a0*.006),S0,e.z+f*Gt+u*(Xt-a0*.006)),zt=bt(e.x+c*Gt+h*(Xt+a0*.015),S0,e.z+f*Gt+u*(Xt+a0*.015));Ut(r,ht,zt,A*.68,A*.6,16);const st=bt(e.x+c*Gt+h*(Xt+a0*.022),S0,e.z+f*Gt+u*(Xt+a0*.022));Ut(d,zt,st,A*.22,A*.16,10)}}Co(d,k(-G+.14,G-.14,-_+.16,_-.16,T-.04),k(-G+.1,G-.1,-_+.1,_-.1,T+.08)),n.seed=e.seed;const R=G*.43,C=P||S?-G+.28:-G*.64,V=ft(R,G-.22,.38),O=ft(R,G-.16,.74),N=[M(-G,T+.1,_*.64,T+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),M(-G+.13,T+.03,_*.82,T+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),M(C,T,_*.89,T+.06,_*.97,.56,_,D-.08,_*.98,D,_*.91,D+.03,_*.72),M(ft(C,R,.34),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.98,D,_*.91,D+.025,_*.74),M(ft(C,R,.72),T,_*.9,T+.06,_*.98,.55,_,D-.08,_*.97,D-.01,_*.9,D+.02,_*.72),M(R,T,_*.89,T+.06,_*.97,.54,_,W-.06,_*.96,W+.01,_*.88,W+.055,_*.62),M(V,T+.01,_*.88,T+.07,_*.96,.51,_*.98,ft(W,q,.3)-.05,_*.93,ft(W,q,.28),_*.84,ft(W,q,.24)+.048,_*.56),M(O,T+.02,_*.84,T+.08,_*.92,.47,_*.94,ft(W,q,.74)-.04,_*.88,ft(W,q,.74)+.01,_*.78,ft(W,q,.72)+.045,_*.5),M(G-.13,T+.04,_*.76,T+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),M(G,T+.09,_*.58,T+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];m(n,N,!0);const $=G*.06,B=S?-G+.34:P?-G+.42:-G*.44,H=ft(B,$,.52),Y=S?-G+.14:P?-G+.16:-G*.64,ct=R-.01,lt=_*.88,Pt=_*.69,Ct=_*.5,Nt=i-.06,r0=(Yt,Gt,S0,a0,Xt,v0,t0)=>[z(Yt,Gt,-Xt),z(Yt,S0,-v0),z(Yt,a0,-t0),z(Yt,a0,t0),z(Yt,S0,v0),z(Yt,Gt,Xt)],kt=ft(D,Nt,.54),h0=ft(lt,Pt,.46)+.025;m(s,[r0(Y,D-.02,D+.04,D+.08,lt*.82,lt*.78,lt*.7),r0(ft(Y,B,.65),D-.02,ft(D,Nt,.48),ft(D,Nt,.82),lt*.94,h0*.94,Pt*.96),r0(B+.06,D-.02,kt,Nt-.008,lt,h0,Pt),r0(H,D-.02,kt+.01,Nt+.006,lt,h0+.01,Pt+.008),r0($-.04,D-.02,kt,Nt-.01,lt*.98,h0*.98,Pt*.98),r0(ft($,ct,.58),D-.02,ft(D,Nt,.36),ft(D,Nt,.56),lt*.94,lt*.86,Pt*.95),r0(ct,D-.02,D+.03,D+.06,lt*.84,lt*.78,lt*.68)],!1);const w0=(Yt,Gt,S0,a0,Xt)=>[z(Yt,Gt-.018,-a0),z(Yt,Gt,-a0*.94),z(Yt,ft(Gt,S0,.68),-ft(a0,Xt,.55)),z(Yt,S0,-Xt),z(Yt,S0,Xt),z(Yt,ft(Gt,S0,.68),ft(a0,Xt,.55)),z(Yt,Gt,a0*.94),z(Yt,Gt-.018,a0)];m(n,[w0(B-.04,Nt-.018,i-.038,Pt*.98,Ct*.92),w0(B+.18,Nt+.002,i-.006,Pt+.014,Ct+.02),w0(H,Nt+.012,i+.008,Pt+.018,Ct+.025),w0($-.16,Nt+.004,i-.008,Pt+.012,Ct+.015),w0($+.04,Nt-.02,i-.044,Pt*.97,Ct*.9)],!0);for(const Yt of[-1,1]){const Gt=Yt*(lt*.85),S0=Yt*(Pt*.96),a0=Yt*(lt*.96),Xt=Yt*(Pt*.98);Ut(n,bt(...z(ct,D-.01,Gt)),bt(...z($,Nt,S0)),.032,.026,8);const v0=ft(B,$,.5);Ut(d,bt(...z(v0,D-.01,a0)),bt(...z(v0,Nt,Xt)),.03,.026,8),Ut(n,bt(...z(Y+.05,D-.01,a0)),bt(...z(B+.04,Nt,Xt)),.052,.042,8);const t0=R-.16,U=bt(...z(t0,D+.01,Yt*(_*.91))),rt=bt(...z(t0-.03,D+.048,Yt*(_+.1)));Ut(d,U,rt,.016,.014,6);const it=Math.min(Yt*(_+.03),Yt*(_+.14)),ht=Math.max(Yt*(_+.03),Yt*(_+.14)),zt=Math.min(Yt*(_+.045),Yt*(_+.125)),st=Math.max(Yt*(_+.045),Yt*(_+.125));Co(n,k(t0-.08,t0+.02,it,ht,D+.018),k(t0-.06,t0+.01,zt,st,D+.095))}Co(d,k(G-.09,G-.002,-.44,.44,T+.08),k(G-.1,G+.004,-.4,.4,T+.18)),Co(d,k(G-.09,G+.005,-.33,.33,q-.155),k(G-.11,G-.008,-.3,.3,q-.055));for(const Yt of[-1,1]){const Gt=Yt*.33,S0=Yt*(_*.77),a0=Yt*(_*.95),Xt=Math.min(Gt,S0),v0=Math.max(Gt,S0),t0=q-.135,U=q-.048;Co(d,k(G-.11,G+.002,Xt,v0,t0-.014),k(G-.13,G-.012,Xt,v0,U+.014));const rt=Yt>0?[z(G+.008,t0,Gt),z(G-.045,t0+.01,S0)]:[z(G-.045,t0+.01,S0),z(G+.008,t0,Gt)],it=Yt>0?[z(G-.012,U,Gt),z(G-.07,U+.015,S0)]:[z(G-.07,U+.015,S0),z(G-.012,U,Gt)];l.quad(rt[1],rt[0],it[0],it[1]);const ht=z(G-.045,t0+.01,S0),zt=z(G-.23,t0+.042,a0),st=z(G-.07,U+.015,S0),Mt=z(G-.26,U+.048,a0);Yt>0?l.quad(zt,ht,st,Mt):l.quad(ht,zt,Mt,st);const Vt=Yt*(_*.81),Lt=Yt*(_*.965),$t=j-.21,Et=j-.09,Jt=Math.min(Gt,Vt),Kt=Math.max(Gt,Vt);Co(d,k(-G-.006,-G+.08,Jt,Kt,$t-.012),k(-G+.006,-G+.095,Jt,Kt,Et+.012));const x0=z(-G-.01,$t,Gt),e0=z(-G+.042,$t+.01,Vt),Ht=z(-G+.01,Et,Gt),u0=z(-G+.064,Et+.01,Vt);Yt>0?p.quad(x0,e0,u0,Ht):p.quad(e0,x0,Ht,u0);const q0=z(-G+.23,$t+.025,Lt),k0=z(-G+.24,Et+.025,Lt);Yt>0?p.quad(e0,q0,k0,u0):p.quad(q0,e0,u0,k0)}Co(d,k(-G-.002,-G+.09,-_*.6,_*.6,T+.08),k(-G+.008,-G+.1,-_*.64,_*.64,T+.17)),Co(l,k(G-.025,G+.01,-.23,.23,T+.16),k(G-.03,G+.008,-.23,.23,T+.255)),Co(l,k(-G-.01,-G+.025,-.23,.23,T+.2),k(-G-.008,-G+.03,-.23,.23,T+.295))}function K1(t,o,e,n,s,a,r,d,l,p,x){const g=e(t),i=e(o.base.ironBlack),c=e(o.tyre),f=-r,h=a,u=x??wt(n,s),v=d*.5,b=l*.5;for(const y of[-1,1])for(const z of[-1,1]){const k=n+a*y*(v-.16)+f*z*(b-.16),m=s+r*y*(v-.16)+h*z*(b-.16);Ut(c,bt(k-a*.03,u+.1,m-r*.03),bt(k+a*.03,u+.1,m+r*.03),.1,.1,8)}const w=(y,z,k)=>[n+a*y+f*k,u+z,s+r*y+h*k];Co(g,[w(-v+.07,.18,-b+.07),w(v-.07,.18,-b+.07),w(v-.07,.18,b-.07),w(-v+.07,.18,b-.07)],[w(-v+.02,p-.16,-b+.02),w(v-.02,p-.16,-b+.02),w(v-.02,p-.16,b-.02),w(-v+.02,p-.16,b-.02)]),Ee(g,n,s,a,r,-v-.02,v+.02,-b-.02,b+.02,u+p-.16,u+p-.08),Co(g,[w(-v,p-.08,-b),w(v,p-.08,-b),w(v,p-.08,b),w(-v,p-.08,b)],[w(-v+.1,p,-b+.08),w(v-.1,p,-b+.08),w(v-.1,p,b-.08),w(-v+.1,p,b-.08)]);for(const y of[-1,1])Ut(i,bt(n+a*y*(v-.02),u+p*.56,s+r*y*(v-.02)),bt(n+a*y*(v+.07),u+p*.56,s+r*y*(v+.07)),.032,.028,6);Ee(i,n,s,a,r,-v*.6,v*.6,b+.01,b+.05,u+p-.14,u+p-.1)}function mf(t,o,e,n,s,a){const r=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),p=wt(e,n);Ut(d,bt(e,p-.08,n),bt(e,p+.1,n),.74,.72,12);const x=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<x.length;f++)Ut(r,bt(e,p+x[f][0],n),bt(e,p+x[f+1][0],n),x[f][1],x[f+1][1],12);Ut(l,bt(e,p+1.63,n),bt(e,p+1.78,n),.06,.04,8);const g=Math.hypot(s,a)||1,i=s/g,c=a/g;Ut(d,bt(e+i*.56,p+1.16,n+c*.56),bt(e+i*.69,p+1.2,n+c*.69),.14,.13,10)}function vf(t,o,e,n,s,a){const r=o(t.base.timberBench),d=o(t.base.ironBlack),l=wt(e,n),p=Math.hypot(s,a)||1,x=s/p,i=a/p,c=-x,f=1.55;for(let h=0;h<4;h++){const u=-.15+h*.105;Ee(r,e,n,i,c,-f*.5,f*.5,u-.044,u+.044,l+.425,l+.458)}for(let h=0;h<3;h++){const u=-.22-h*.025,v=l+.54+h*.115;Ee(r,e,n,i,c,-f*.5,f*.5,u-.016,u+.016,v,v+.088)}for(const h of[-f*.5+.14,f*.5-.14])Ee(d,e,n,i,c,h-.024,h+.024,.15,.2,l-.08,l+.44),Ee(d,e,n,i,c,h-.024,h+.024,-.25,-.2,l-.08,l+.86),Ee(d,e,n,i,c,h-.02,h+.02,-.22,.19,l+.39,l+.43),Ee(d,e,n,i,c,h-.022,h+.022,-.22,.18,l+.61,l+.645),Ee(d,e,n,i,c,h-.018,h+.018,.14,.18,l+.43,l+.62)}function gf(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),p=o(t.carGlass),x=wt(e,n),g=Math.hypot(s,a)||1,i=s/g,c=a/g,f=c,h=-i,u=3.25;Ut(r,bt(e,x-.15,n),bt(e,x+u,n),.042,.036,10);const v=x+.84,b=x+2.28;Ee(r,e,n,f,h,-.37,.37,.04,.072,v-.02,b+.02),Ee(d,e,n,f,h,-.34,.34,.072,.08,v,b),Ee(d,e,n,f,h,-.34,.34,.032,.04,v,b),Ee(l,e,n,f,h,-.055,.055,.02,.14,x+2.7,x+2.79);const w=x+u;Ut(l,bt(e,w-.02,n),bt(e+i*.42,w+.13,n+c*.42),.034,.028,6);const y=e+i*.44,z=n+c*.44,k=w+.14,m=(M,S,P)=>[y+f*M+i*P,k+S+P*.3,z+h*M+c*P];Co(l,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),Co(p,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),Co(d,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function wf(t,o,e,n,s,a){const r=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),p=wt(e,n),x=Math.hypot(s,a)||1,g=s/x,i=a/x,c=i,f=-g,h=2.15;Ut(r,bt(e,p-.14,n),bt(e,p+h,n),.032,.03,12);const u=.25,v=p+h-.5,b=p+h;Ee(r,e,n,c,f,-u,u,.024,.042,v,b),Ee(d,e,n,c,f,-.242,u-.008,.042,.05,v+.008,b-.008);const w=(z,k,m)=>[e+c*z+g*m,k,n+f*z+i*m],y=u-.008;l.quadUV(w(-y,v+.008,.052),w(y,v+.008,.052),w(y,b-.008,.052),w(-y,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function xf(t,o){var p;const e=s0(39601),n=o(t.base.bark),s=o(t.base.palmBark),a=o(t.base.timberGreen),r=o(t.base.foliageCore),d=o(t.leaf),l=Or(e,.55,(x,g,i,c,f)=>Ut(n,x,g,i,c,f),(x,g,i,c,f,h,u)=>Zr(d,x,g,i,c,f,h,u));{const[x,g]=Mr,i=.16;M2(r,d,e,x,g,4.45,.85,.78,36,i,.14,.4);const c=$n.island.tallPalm;Fn(s,a,d,e,c.x,c.z,c.height,18);const f=$n.island.euphorbia;rf(n,a,e,f.x,f.z,f.height,i);for(const h of $n.island.plants){const[u,v]=h.at;da(s,a,d,e,u,v,h.scale,i)}for(const[h,u,v]of[[x+1.55,g-1.25,.95],[x-1.35,g+1.85,.85],[x+2,g+.15,.8]])Ic(n,d,e,h,u,v,i)}{const x=$n.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<k1.length;k++){const[m,M]=k1[k],S=(p=x[k])==null?void 0:p.at,P=Number.isFinite(m)?m:S?S[0]:-80,A=Number.isFinite(M)?M:S?S[1]:-30;Fn(s,a,d,e,P,A,g[k%g.length],16)}lf(r,d,e);const i=Zs.junctionLawn,[c,f]=de(i.pollardedTree.s,i.pollardedTree.o);df(n,e,c,f);{const[k,m]=de(129.6,-6.4),M=wt(k,m),S=(G,T,D)=>bt(k+G,M+T,m+D);Mo(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=S(.02,1.85,-.06),A=[.2,1.85,3.45,5.05];for(const G of A){const T=I(e,.95,1.35),D=P.clone().add(bt(Math.cos(G)*T*.55,I(e,.45,.72),Math.sin(G)*T*.55)),W=P.clone().add(bt(Math.cos(G)*T,I(e,.95,1.32),Math.sin(G)*T));Mo(n,[P,D,W],[.095,.062,.028],8,2),fa(r,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const j=q*2.39996+e()*.4,R=I(e,-.25,.85),C=Math.cos(R),V=bt(Math.cos(j)*C,Math.sin(R),Math.sin(j)*C),O=W.clone().addScaledVector(V,I(e,.12,.58)),N=I(e,.24,.36);Fe(d,O,V,N,N*.58,I(e,-1,1),.03,I(e,.38,.78))}}fa(r,k,M+3.2,m,.92,.42,.92,10,6);for(let G=0;G<26;G++){const T=G*2.39996+e()*.35,D=I(e,.15,1.45),W=bt(k+Math.cos(T)*D,M+I(e,2.85,3.68),m+Math.sin(T)*D),q=bt(Math.cos(T)*.75,I(e,.1,.85),Math.sin(T)*.75),j=I(e,.24,.38);Fe(d,W,q,j,j*.56,I(e,-1.1,1.1),.03,I(e,.4,.8))}const[E,_]=de(129.1,-7.2);ua(a,d,e,E,_,.52)}const[h,u]=de(i.featheryTree.s,i.featheryTree.o);Nn(n,d,e,h,u,4.6,2.1,.34,.74,.18,5);const[v,b]=de(i.birdOfParadise.s,i.birdOfParadise.o);ua(a,d,e,v,b,.8);const[w,y]=Zs.junctionLantern.at,z=Math.max(.14,Pc(w,y)+.055-wt(w,y));k2(t,o,w,y,Zs.junctionLantern.height,z);for(const k of $n.westStripTrees.items){const[m,M]=k.at,S=Pc(m,M);k.kind==="palm"?Fn(s,a,d,e,m,M,9.4*k.scale,16,S):Nn(n,d,e,m,M,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,S)}for(const[k,m]of[[10,24],[32,46],[54,68],[82,95]])Z1(r,n,d,e,[Yn(k,3.65),Yn(m,3.65)],.55,.65,!1,0,.16,.38,Pc)}{const x=o(t.plaster),g=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,f=-41.25,h=7.75,[u,v]=Ve(0,0),[b,w]=Ve(0,-1),y=Math.hypot(b-u,w-v)||1,z=(b-u)/y,k=(w-v)/y,m=(T,D)=>{const W=Math.abs(D-T),q=[],j=Math.max(2,Math.round(W/4));for(let N=0;N<=j;N++)q.push(Ve(ft(T,D,N/j),h));Aa(r,d,e,q,1.04,3.65,!1,0,.1,.42,0);const R=T+.4,C=D-.4;if(C<=R)return;const O=Math.max(2,Math.round((C-R)/1.18)+1);for(let N=0;N<O;N++){const $=O>1?N/(O-1):.5,B=ft(R,C,$),H=N===0||N===O-1,Y=H?.04:I(e,0,.16),[ct,lt]=Ve(B,h+Y),Pt=5.1+.55*Math.sin(B*.14+.5)+.32*Math.cos(B*.33)+I(e,-.28,.34),Ct=Math.max(4.35,Math.min(6.1,Pt)),Nt=H?.6:I(e,.6,.7);uf(r,d,e,ct,lt,Ct,Nt,z,k)}};m(-98,c-.38),m(f+.38,-11.2);{const T=Ve(c,h),D=Ve(f,h),W=D[0]-T[0],q=D[1]-T[1],j=Math.hypot(W,q)||1,R=W/j,C=q/j,V=Ve((c+f)*.5,h),O=wt(V[0],V[1]);for(const $ of[c-.18,f+.18]){const[B,H]=Ve($,h-.1),Y=wt(B,H);Ee(x,B,H,R,C,-.18,.18,-.2,.2,Y-.16,Y+2.28),Ee(x,B,H,R,C,-.22,.22,-.24,.24,Y+2.28,Y+2.36)}const N=9;for(let $=0;$<N;$++){const B=ft(-j*.48,j*.48,$/N),H=ft(-j*.48,j*.48,($+.86)/N);Ee(g,V[0],V[1],R,C,B,H,-.028,.028,O+.05,O+2.02)}Ee(g,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,O+.35,O+.47),Ee(g,V[0],V[1],R,C,-j*.49,j*.49,-.045,.045,O+1.56,O+1.68),Ee(i,V[0],V[1],R,C,j*.34,j*.46,-.06,.06,O+1.02,O+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[T,D,W,q]of M)hf(n,d,e,T,D,W,q,.34);for(const T of $n.eastRoadTrees.items.slice(0,4)){const[D,W]=T.at;Nn(n,d,e,D,W,9.2*T.scale,3.1*T.scale,.22,.52,.24,5)}const[S,P]=[-100.4,-70.6];Fn(s,a,d,e,S,P,11.2,18,wt(S,P)+.195);const[A,E]=Ve(2.6,-5.6),[_,G]=Ve(8.2,-4.4);Fn(s,a,d,e,A,E,11.8,18),Fn(s,a,d,e,_,G,10.6,16)}{const x=Wo.parterre.corners,[g,i,c,f]=x,h=(g[0]+i[0]+c[0]+f[0])/4,u=(g[1]+i[1]+c[1]+f[1])/4,v=i[0]-g[0],b=i[1]-g[1],w=Math.hypot(v,b)||1,y=v/w,z=b/w,k=f[0]-g[0],m=f[1]-g[1],M=Math.hypot(k,m)||1,S=k/M,P=m/M,A=w*.5,E=M*.5,_=(U,rt)=>[h+y*U+S*rt,u+z*U+P*rt],G=Wo.parterre.hedge.inset,T=A-G,D=E-G;Z1(r,n,d,e,[_(-T,-D),_(T,-D),_(T,D),_(-T,D)],.55,.65,!0,.04,.14,.36);const[W,q]=Wo.parterre.fountain.centre;M2(r,d,e,W,q,Wo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const U of[-1,1])for(const rt of[-1,1]){const it=[_(U*(T-1.15),rt*(D-1.25)),_(U*.9,rt*(D-1.25)),_(U*.9,rt*3.8),_(U*(T-1.15),rt*1.6)];Z1(r,n,d,e,it,.32,.44,!0,.04,.14,.38);const[ht,zt]=_(U*(T-2),rt*(D-2.3));l.shrub(bt(ht,wt(ht,zt)-.1,zt),U*2+rt,.52,.55,1.68)}const[j,R]=Wo.parterre.nwCorner.topiaryAt,C=wt(j,R);Ut(n,bt(j,C-.14,R),bt(j,C+.55,R),.13,.1,8),Ut(r,bt(j,C+.42,R),bt(j,C+1.38,R),.56,.54,12);for(let U=0;U<18;U++){const rt=U/18*Math.PI*2,it=C+.48+U%3*.32;Er(n,d,e,bt(j,it,R),bt(Math.cos(rt),.25,Math.sin(rt)).normalize(),.52,.22,.12,4,.12,.34)}const[V,O]=Wo.parterre.nwCorner.yuccaAt;Ic(n,d,e,V,O,.72);const N=.18;Aa(r,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Aa(r,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const U of $n.southEnd.plants){const[rt,it]=U.at;U.kind==="norfolk_pine"?ff(n,r,d,e,rt,it,13.5):U.kind==="fan_palm"?da(s,a,d,e,rt,it,U.scale,N):U.kind==="bird_of_paradise"?ua(a,d,e,rt,it,U.scale*1.12,N):Fn(s,a,d,e,rt,it,9.2*U.scale,16,wt(rt,it)+N)}ua(a,d,e,-47.4,32.2,1.18,N),ua(a,d,e,-48.6,33.3,1.05,N),da(s,a,d,e,-49.7,33.6,.88,N),da(s,a,d,e,-55.4,34.6,.86,N),Ic(n,d,e,-47,32.5,.78,N);const H=Wo.courtyard;Nn(n,d,e,H.shadeTree.at[0],H.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),Fn(s,a,d,e,H.officePalm.at[0],H.officePalm.at[1],10.6,16);for(const U of H.southPalms)da(s,a,d,e,U.at[0],U.at[1],U.scale);const[Y,ct]=to.binYard.front,lt=ct[0]-Y[0],Pt=ct[1]-Y[1],Ct=Math.hypot(lt,Pt)||1,Nt=lt/Ct,r0=Pt/Ct,kt=-.8547,h0=.5191,w0=(U,rt)=>[Y[0]+Nt*U+kt*rt,Y[1]+r0*U+h0*rt],Yt=wt((Y[0]+ct[0])*.5,(Y[1]+ct[1])*.5),Gt=Yt+2.72;for(const[U,rt]of[[3.75,.34],[10.4,-.32]]){const[it,ht]=w0(U,rt),[zt,st]=w0(U+.15,rt*.6),[Mt,Vt]=w0(U+.3,.02),Lt=bt(it,wt(it,ht)-.16,ht),$t=bt(zt,Yt+1.35,st),Et=bt(Mt,Gt+.12,Vt);Mo(n,[Lt,$t,Et],[.09,.068,.05],10,2)}{const[rt,it]=w0(.25,.04);let ht=bt(rt,Gt+.12,it);for(let zt=1;zt<=12;zt++){const st=ft(.25,13.85,zt/12),[Mt,Vt]=w0(st,.05+.08*Math.sin(st*1.1)),Lt=bt(Mt,Gt+.12+.07*Math.cos(st*1.4),Vt);Ut(n,ht,Lt,.042,.034,6),ht=Lt}}const S0=36;for(let U=0;U<S0;U++){const rt=U/(S0-1),it=ft(.28,13.82,rt),[ht,zt]=w0(it,.1+.07*Math.sin(it*1.35)),st=Math.exp(-Math.pow((it-4.8)/2.6,2))*.14,Mt=.8+.15*Math.sin(it*.85+.3)+.1*Math.cos(it*1.95-.6)+st+I(e,-.05,.05),Vt=Math.max(.62,Math.min(1.12,Mt)),Lt=I(e,.44,.62);fa(r,ht+kt*.06,Gt+Vt*.36,zt+h0*.06,.34,Vt*.42,.34,8,5);for(let Et=0;Et<32;Et++){const Jt=Et*2.39996+e()*.45,Kt=I(e,-.12,.96),x0=Math.cos(Kt),e0=bt(Math.cos(Jt)*x0,Math.sin(Kt),Math.sin(Jt)*x0),Ht=I(e,-.34,.34),u0=I(e,-.32,Lt*.82),q0=I(e,.02,Vt*.92),k0=bt(ht+Nt*Ht+kt*u0,Gt+q0,zt+r0*Ht+h0*u0),K0=Et%6===0,F0=K0?I(e,.12,.17):I(e,.14,.2);Fe(d,k0,e0,F0,F0*I(e,.62,.78),I(e,-1.3,1.3),F0*.13,K0?I(e,1.06,1.44):I(e,.22,.62))}const $t=.44+.08*Math.sin(it*1.4+.9)+I(e,-.05,.06);for(let Et=0;Et<16;Et++){const Jt=(Et+I(e,.05,.95))/16,Kt=-Jt*$t,x0=ft(.4,.16,Jt)+I(e,-.05,.07),e0=I(e,-.26,.26),Ht=bt(ht+Nt*e0+kt*x0,Gt+.14+Kt,zt+r0*e0+h0*x0),u0=bt(kt*I(e,.32,.78)+Nt*I(e,-.45,.45),I(e,-.96,-.22),h0*I(e,.32,.78)+r0*I(e,-.45,.45)),q0=Et%6===1,k0=q0?I(e,.11,.16):I(e,.13,.19);Fe(d,Ht,u0,k0,k0*I(e,.6,.76),I(e,-1.1,1.1),k0*.13,q0?I(e,1.06,1.44):I(e,.22,.6))}for(let Et=0;Et<7;Et++){const Jt=(Et+.5)/7,Kt=bt(ht-kt*I(e,.18,.36)+Nt*I(e,-.22,.22),Gt+.14-Jt*.36,zt-h0*I(e,.18,.36)+r0*I(e,-.22,.22)),x0=bt(-kt*.55+Nt*I(e,-.35,.35),I(e,-.75,.15),-h0*.55+r0*I(e,-.35,.35)),e0=Et===0,Ht=I(e,.13,.19);Fe(d,Kt,x0,Ht,Ht*.68,I(e,-1,1),Ht*.12,e0?I(e,1.08,1.42):I(e,.24,.56))}}const a0=to.binStoreDetails.front.shrub;Z1(r,n,d,e,[w0(a0.from,.48),w0(a0.to,.48)],a0.depth,a0.height,!1,0,.12,.34);const Xt=to.binStoreDetails.front.planter,[v0,t0]=w0(Xt.t,.375);l.shrub(bt(v0,Yt+.42,t0),9.1,Xt.plantHeight,.42,1.24)}{const[x,g]=Eo.barriers;S2(t,o,x.pivot,x.restPost,0),x.bollard&&z2(t,o,x.bollard[0],x.bollard[1],.87),S2(t,o,g.pivot,g.restPost,68);const[i,c]=Oo.lantern.at;k2(t,o,i,c,3.55,.05);{const Xt=Vn.frame.origin,v0=Vn.frame.toward,t0=H0(Xt,[v0[0]-Xt[0],v0[1]-Xt[1]]),U=(rt,it)=>at(t0,rt,1.25);Aa(r,d,e,[U(.85),U(3.55),U(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Xt=Oo.juanGrisMouth.planter,[v0,t0]=Xt.at,U=wt(v0,t0);l.climber(bt(v0,U+Xt.height-.12,t0),bt(v0-.15,U+1.05,t0-.1),bt(v0-.42,U+1.78,t0-.2),1.26);for(let rt=0;rt<26;rt++){const it=rt/26,ht=bt(v0-it*.48+I(e,-.18,.18),U+Xt.height+.16+it*1.18,t0-it*.22+I(e,-.12,.18)),zt=bt(I(e,-.6,.6),I(e,-.35,.75),I(e,.2,.9)),st=rt%4===0,Mt=st?I(e,.11,.16):I(e,.12,.18);Fe(d,ht,zt,Mt,Mt*.68,I(e,-1.1,1.1),.02,st?I(e,1.06,1.44):I(e,.24,.58))}}{Nn(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Xt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[v0,t0]=Oo.juanGrisMouth.plaque.face;for(let rt=0;rt+1<Xt.length;rt++){const it=Xt[rt],ht=Xt[rt+1],zt=4;for(let st=0;st<zt;st++){const Mt=(st+.5)/zt,Vt=ft(it[0],ht[0],Mt)-v0*.14,Lt=ft(it[1],ht[1],Mt)-t0*.14,$t=wt(Vt,Lt)+1.96;fa(r,Vt,$t+.18,Lt,.28,.22,.28,7,4);for(let Et=0;Et<19;Et++){const Jt=Et%4===0,Kt=bt(Vt+I(e,-.35,.35)+v0*I(e,-.22,.28),$t+I(e,-.22,.52),Lt+I(e,-.35,.35)+t0*I(e,-.22,.28)),x0=bt(v0*I(e,-.2,.85)+I(e,-.4,.4),I(e,-.45,.85),t0*I(e,-.2,.85)+I(e,-.4,.4)),e0=Jt?I(e,.12,.17):I(e,.13,.2);Fe(d,Kt,x0,e0,e0*.7,I(e,-1.2,1.2),e0*.12,Jt?I(e,1.06,1.44):I(e,.22,.6))}}}const U=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[rt,it,ht]of U)Fn(s,a,d,e,rt,it,ht,16);Nn(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),Nn(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,h=.22;for(const Xt of Oo.planting){const[v0,t0]=Xt.at;Xt.kind==="bird_of_paradise"?ua(a,d,e,v0,t0,Xt.scale,f):Xt.kind==="cycad"?da(s,a,d,e,v0,t0,Xt.scale*.65,f):Xt.kind==="feathery_tree"?Nn(n,d,e,v0,t0,5.4*Xt.scale,2.3*Xt.scale,.32,.68,.17,4,wt(v0,t0)+f):Xt.kind==="bougainvillea"&&l.shrub(bt(v0,wt(v0,t0)+h-.04,t0),v0,1.2*Xt.scale,.85*Xt.scale,1.28)}{const Xt=O2.surfaces.find(rt=>rt.id==="picasso-entry-planter"),v0=(Xt==null?void 0:Xt.outline)??[],t0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],U=o(t.base.bark);for(const[rt,it,ht]of t0){const zt=wt(rt,it)+h;fa(U,rt,zt+.02,it,ht*.92,.075,ht*.92,8,4),fa(r,rt,zt+ht*.32,it,ht*.72,ht*.42,ht*.72,8,5);for(let st=0;st<22;st++){const Mt=st*2.39996+e()*.5,Vt=ht*I(e,.1,.95),Lt=zt+I(e,.05,ht*.88),$t=bt(rt+Math.cos(Mt)*Vt,Lt,it+Math.sin(Mt)*Vt),Et=bt(Math.cos(Mt)*I(e,.35,.95),I(e,.25,.95),Math.sin(Mt)*I(e,.35,.95)),Jt=st%5===0,Kt=Jt?I(e,.09,.14):I(e,.11,.18);Fe(d,$t,Et,Kt,Kt*.72,I(e,-1.1,1.1),.02,Jt?I(e,1.08,1.44):I(e,.16,.56))}}for(const[rt,it]of v0){const ht=ft(rt,-112,.28),zt=ft(it,-64.3,.28);if(Math.hypot(ht- -111.8,zt- -64.1)<.42)continue;const st=wt(ht,zt)+h;for(let Mt=0;Mt<8;Mt++){const Vt=Mt*2.39996+e()*.4,Lt=bt(ht+Math.cos(Vt)*.14,st+I(e,.04,.18),zt+Math.sin(Vt)*.14),$t=bt(Math.cos(Vt)*.7,I(e,.3,.9),Math.sin(Vt)*.7),Et=I(e,.1,.16);Fe(d,Lt,$t,Et,Et*.7,I(e,-1,1),.018,Mt===0?I(e,1.1,1.42):I(e,.18,.54))}}}for(const Xt of al)pf(t,o,Xt);const[u,v]=Eo.southRow.points,b=H0(u,[v[0]-u[0],v[1]-u[1]]),[w,y]=at(b,6.35,2.05);wf(t,o,w,y,-b.cx,-b.cz);const[z,k]=at(b,-1.55,1.85);z2(t,o,z,k,.87);const[m,M]=Wo.parterre.nwCorner.benchAt;vf(t,o,m,M,-.85,.52);const[S,P]=Wo.parterre.nwCorner.signAt;gf(t,o,S,P,-.52,-.85);const[A,E]=to.binYard.front,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G)||1,D=_/T,W=G/T,q=to.frame.east,j=wt((A[0]+E[0])*.5,(A[1]+E[1])*.5)+.02,R=to.binStoreDetails.containers,[C,V,O]=R.size;for(let Xt=0;Xt<R.count;Xt++){const v0=ft(R.from,R.to,Xt/Math.max(1,R.count-1)),t0=A[0]+D*v0+q[0]*R.inward,U=A[1]+W*v0+q[1]*R.inward;K1(t.yellowBin,t,o,t0,U,D,W,C,V,O,j)}{const Xt=o(t.base.ironBlack),v0=o(t.base.ceramicWhite),t0=to.binStoreDetails.inside.lantern,U=-11.5+t0.fromNorthWall,[rt,it]=Ve(U,-.14),[ht,zt]=Ve(U,-.14-t0.out),st=Math.min(j+t0.y,j+2.35);Ee(Xt,rt,it,D,W,-.05,.05,-.02,.02,st-.34,st+.08),Ut(Xt,bt(rt,st,it),bt(ht,st,zt),.018,.016,6),Ut(Xt,bt(rt,st-.3,it),bt(ft(rt,ht,.72),st,ft(it,zt,.72)),.013,.012,5),Ut(Xt,bt(ht,st,zt),bt(ht,st+.08,zt),.04,.1,6),Ut(v0,bt(ht,st+.08,zt),bt(ht,st+.32,zt),.1,.15,6),Ut(Xt,bt(ht,st+.32,zt),bt(ht,st+.48,zt),.19,.02,6)}const N=[-34.24,9.81],$=[-5.33,43.75],B=Math.hypot($[0]-N[0],$[1]-N[1])||1,H=($[0]-N[0])/B,Y=($[1]-N[1])/B,ct=-Y,lt=H,Pt=(Xt,v0)=>[N[0]+H*Xt+ct*v0,N[1]+Y*Xt+lt*v0];for(const Xt of[17.4,19.3]){const[v0,t0]=Pt(Xt,1.05);mf(t,o,v0,t0,ct,lt)}const[Ct,Nt]=Pt(21.4,1);K1(t.disabledBlue,t,o,Ct,Nt,H,Y,1.32,1.04,1.44);const[r0,kt]=Pt(23.1,1);K1(t.yellowBin,t,o,r0,kt,H,Y,1.32,1.04,1.44);const[h0,w0,Yt]=l1.containers.size,Gt=Math.atan2(49.6-48.9,-6.6- -8),S0=Math.cos(Gt),a0=Math.sin(Gt);for(const[Xt,v0]of l1.containers.centres)K1(t.greyBin,t,o,Xt,v0,S0,a0,h0,w0,Yt);{const[Xt,v0]=Hc,t0=wt(Xt,v0),U=o(t.blueBollard),rt=o(t.base.ironBlack);qr(rt,Xt,t0,v0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const it=.78,ht=.136;qr(U,Xt,t0,v0,[[ht,.015],[ht,it*.36],[ht,it*.52],[ht,it*.64],[ht,it*.8],[ht,it-.048],[ht*.94,it-.024],[ht*.72,it-.008],[ht*.36,it],[0,it+.004]],20,1,it);const zt=Jn.eastTerrace.ring,st=zt[3],Mt=zt[4],Vt=Mt[0]-st[0],Lt=Mt[1]-st[1],$t=Math.hypot(Vt,Lt)||1,Et=Vt/$t,Jt=Lt/$t,Kt=-Jt,x0=Et,e0=(wt(st[0],st[1])+wt(Mt[0],Mt[1]))*.5,Ht=e0+3.6,u0=[.81,.84,.87,.9,.93,.955,.98];for(let pt=0;pt<u0.length;pt++){const Dt=u0[pt],Ot=st[0]+Vt*Dt+Kt*1.45,p0=st[1]+Lt*Dt+x0*1.45,l0=bt(Ot,Ht+I(e,.05,.28),p0),G0=I(e,.85,1.55),ce=I(e,.25,.82),ve=I(e,-.4,.4),ee=bt(Ot+Kt*G0*.52+Et*ve*.5,l0.y-ce*.32,p0+x0*G0*.52+Jt*ve*.5),R0=bt(Ot+Kt*G0+Et*ve,Math.max(e0+2.65,l0.y-ce),p0+x0*G0+Jt*ve);Mo(n,[l0,ee,R0],[.016,.01,.005],6,2);for(let I0=0;I0<18;I0++){const le=.16+.84*(I0/17),ge=le<.5?l0.clone().lerp(ee,le*2):ee.clone().lerp(R0,(le-.5)*2),we=I0%2===0?1:-1,_e=bt(Kt*I(e,.45,.9)+Et*we*I(e,.25,.72),I(e,-.75,.15),x0*I(e,.45,.9)+Jt*we*I(e,.25,.72)),me=I(e,.12,.19);Fe(d,ge,_e,me,me*I(e,.24,.34),I(e,-.9,.9),.014,I(e,.34,.68))}}{const pt=st[0]+Vt*.68-Kt*2.8,Dt=st[1]+Lt*.68-x0*2.8;Nn(n,d,e,pt,Dt,7.6,2.5,.1,.34,.24,5)}const q0=Nc.points,k0=q0[1],K0=q0[2],F0=K0[0]-k0[0],d0=K0[1]-k0[1],z0=Math.hypot(F0,d0)||1,E0=F0/z0,m0=d0/z0,L0=m0,$0=-E0,B0=1.95;for(let pt=0;pt<12;pt++){const Dt=ft(.42,.94,pt/11),Ot=k0[0]+F0*Dt-L0*.48,p0=k0[1]+d0*Dt-$0*.48,G0=wt(Ot,p0)+B0,ce=I(e,.32,.86),ve=bt(Ot+L0*.26,G0+ce*.55,p0+$0*.26);Ut(n,bt(Ot,G0-.5,p0),ve,.022,.01,5);for(let ee=0;ee<14;ee++){const R0=ee*2.39996+e()*.5,I0=bt(Ot+E0*I(e,-.35,.35)+L0*I(e,-.05,.42),G0+I(e,-.04,ce),p0+m0*I(e,-.35,.35)+$0*I(e,-.05,.42)),le=bt(L0*I(e,.2,.85)+E0*Math.cos(R0)*.55,I(e,.15,.95),$0*I(e,.2,.85)+m0*Math.cos(R0)*.55),ge=ee===0&&pt%2===0,we=I(e,.11,.18);Fe(d,I0,le,we,we*I(e,.42,.64),I(e,-1,1),.018,ge?I(e,1.08,1.42):I(e,.18,.58))}}}}}function bf(t,o){const e=new io;e.name="X3";const n=sf(t),s=new Map;function a(r){let d=s.get(r);return d||(d=new C0,s.set(r,d)),d}of(n,a,o),Qd(n,a),xf(n,a);for(const[r,d]of s){if(d.vertexCount===0)continue;const l=new Y0(d.build(),r);l.receiveShadow=!0,l.castShadow=r!==o&&r!==n.asphalt&&r!==n.asphaltStripe&&r!==n.disabledBlue&&r!==n.laneConcrete&&r!==n.gravel&&r!==n.sea&&r!==n.castIronGrate&&r.name!=="x3-plaster-clean",l.name="X3-"+(r.name||"mesh"),e.add(l)}return e}function yf(t,o){const e=s0(2446),n=o(t.bark),s=o(T0({key:"e1-garden",params:{side:mo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Or(e,.65,(i,c,f,h,u)=>Ut(n,i,c,f,h,u),(i,c,f,h,u,v,b)=>{const w=new tt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(h*.5),y=i.clone().add(new tt(Math.cos(c)*f,u-v,Math.sin(c)*f)),z=i.clone().lerp(y,.48);z.y+=v*.26,s.seed=b,s.quad(ye(i),ye(z.clone().add(w)),ye(y),ye(z.sub(w)))}),{pollardedTree:r,floweringShrub:d,lantern:l}=Zs.furtherNorthLawn,p=Z0(r.s,r.o,he+1.78);Ut(n,Z0(r.s,r.o,he),p,.21,.16,9);for(let i=0;i<7;i++){const c=Z0(r.s+.48*Math.cos(i*2.4),r.o+.46*Math.sin(i*2.4),he+2.25+e()*.44);Ut(n,p,c,.11,.064,8),a.shrub(c,i,.42,.21)}a.shrub(Z0(d.s,d.o,he),d.s,d.height,d.radius,1.2);for(const i of[-1,1])a.climber(Z0(104.2+i*.83,-4.35,he),Z0(104.2+i*.76,-4.38,1.43),Z0(104.2+i*1.63,-4.39,1.83),1.25);const x=o(t.ironGreen);Ut(x,Z0(l.s,l.o,he),Z0(l.s,l.o,l.height+he),.048,.033,10),Ut(x,Z0(l.s,l.o,l.height+he),Z0(l.s,l.o,l.height+he+.08),.09,.2,8),Ut(o(t.ceramicWhite),Z0(l.s,l.o,l.height+he+.08),Z0(l.s,l.o,l.height+he+.35),.15,.21,8),Ut(x,Z0(l.s,l.o,l.height+he+.35),Z0(l.s,l.o,l.height+he+.55),.26,.017,8);const g=o(t.timberGreen);for(const i of Zs.candelabraCacti.items){const c=Z0(i.s,i.o,.88);Ut(n,Z0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let f=0;f<22;f++){const h=f*2.4,u=(.12+.32*e())*i.spread,v=i.s+Math.cos(h)*u,b=i.o+Math.sin(h)*u*.68,w=Z0(v,b,1.5+e()*.61),y=Z0(v,b,i.height-.9*e());Ut(g,c,w,.105,.086,6),Ut(g,w,y,.091,.045,6);const z=Z0(v+.19*Math.cos(h),b+.19*Math.sin(h),w.y+.35);Ut(g,w,z,.071,.056,6),Ut(g,z,Z0(v+.19*Math.cos(h),b+.19*Math.sin(h),y.y-.26),.055,.027,6)}}return a}function Mf(t,o){const e=new io;e.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new C0),n.get(f)}function a(f,h,u){const[v,b]=de(f,h);return[v,u,b]}function r(f,h,u,v,b,w,y,z=y){So(s(f),[a(h,v,y),a(h,b,y),a(u,b,z),a(u,v,z)],0,w)}const d=s(o),l=[[Sa,0],[Sa+.5,-.012],[90.8,-.012],[93.1,he-.014],[ja,he-.014]];for(let f=1;f<l.length;f++){const[h,u]=l[f-1],[v,b]=l[f];d.quad(a(h,-6,0),a(h,-5,u),a(v,-5,b),a(v,-6,0)),d.quad(a(h,-5,u),a(h,2,u),a(v,2,b),a(v,-5,b)),d.quad(a(h,2,u),a(h,3,0),a(v,3,0),a(v,2,b))}r(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Fl();r(p,Sa,Ja,-.95,.95,-.4,0),r(p,Ja,f1,Qa,.95,-.4,0,he);for(const[f,h]of[Ja,Fs[1],Fs[0]].entries()){const u=[Fs[1],Fs[0],f1][f],v=wa((h+u)/2,-.4);r(t.stucco,h,u,-.95,Qa,-.4,v-.032);const b=f===2?u:u-.085;r(p,h,b,-.95,Qa,v-.032,v),b<u&&r(t.junctionStone,b,u,-.95,Qa,v-.032,v)}r(p,f1,96.6,-.95,.95,-.4,he),r(p,94.6,96.6,-2,-.95,-.4,he),r(p,96.6,ja,-.95,.95,-.4,he),r(t.lawn,96.6,110.75,-4.8,-.95,-.4,he);const x=sc.gardenWall;r(t.stucco,...pa(x.s),-4.76,-4.54,-.4,he+x.heightStart,he+x.heightEnd),r(t.stucco,...pa(x.s),-4.23,-4.07,-.4,he+.15,he+.38),r(t.stucco,Sa,78.2,1.25,1.45,-.4,1.85),r(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+wa(93,.6));for(const f of[83.5,90]){r(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)r(t.timber,f-.45+h*.114,f-.344+h*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const h=x.door.s-.575+f*.048,u=v=>Math.sqrt(Math.max(0,v*v-(h+.024-x.door.s)**2));r(t.painted,h,h+.048,-4.55,-4.46,he,he+1.58+u(.58)),Math.abs(h+.024-x.door.s)<.46&&r(t.timberDark,h,h+.047,-4.47,-4.44,he,he+1.49+u(.46))}const g=yf(t,s);for(const f of ui.planters){const[h,u]=f.s;if(h<71||u>ja)continue;const[v,b]=[...f.o].sort((z,k)=>z-k),w=z=>Math.max(wa(z,v),wa(z,b),wa(z,.5))+f.height,y=[h,Ja,...Fs.slice().reverse(),u].filter(z=>z>=h&&z<=u);for(let z=1;z<y.length;z++){const k=y[z-1],m=y[z];r(t.painted,k,m,v,b,-.4,w(k),w(m));const M=Math.min(.055,(b-v)*.2);r(t.soil,k+.025,m-.025,v+M,b-M,-.38,w(k)+.006,w(m)+.006);const S=f.height>.3||f.id==="cervantes-alberto-corner-bed";S&&f.coping!=="brick"&&r(t.foliageCore,k+.008,m-.008,v+.074,b-.074,Math.min(w(k),w(m)),w(k)+.89,w(m)+.89);const P=Math.ceil((m-k)/.5);for(let A=0;A<P;A++){const E=(A+.5)/P,_=k+(m-k)*E,G=Z0(_,(v+b)/2,w(k)*(1-E)+w(m)*E);g.shrub(G,_,f.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(b-v)*.4),S?0:1.25)}}f.coping==="brick"&&r(t.terracotta,h,u,v-.015,v+.135,w(h),w(h)+.038)}const i=sc.seatPillar;r(t.stucco,...pa(i.s),-1.8,-.95,-.4,he+i.seatHeight),r(t.stucco,...pa(i.s),-1.8,-1.37,he+i.seatHeight,he+i.pillarHeight),r(t.stucco,118.56,119.29,-1.8,-1.37,he+i.pillarHeight,he+i.crestHeight),r(t.painted,119.4,119.426,-1.753,-1.412,he+.54,he+1.28),r(t.coping,119.426,119.431,-1.723,-1.442,he+.57,he+1.25),r(t.ceramicBlue,118.82,119.03,-1.37,-1.346,he+1.15,he+1.36);const c=sc.brickSteps;for(let f=0;f<c.risers;f++){const h=-.95-f*.28,u=he+c.totalRise*(f+1)/c.risers;r(t.painted,...pa(c.s),h-.28,h,-.4,u-.036);for(let v=0;v<6;v++){const b=c.s[0]+v*.126;r(t.terracotta,b,b+.124,h-.28,h+.015,u-.036,u)}}r(t.terracotta,...pa(c.s),-2.18,-1.79,-.4,he+c.totalRise);for(const[f,h]of n){const u=new Y0(h.build(),f);u.receiveShadow=!0,u.castShadow=f!==o,u.name="E1-"+f.name,e.add(u)}return e.add(bf(t,o)),e}function pa(t){return[t[0],t[1]]}function kf({x0:t,x1:o,z0:e,z1:n}){const[s,a]=de(71.7,-6),[r,d]=de(123,-6),[l,p]=de(123,3),[x,g]=de(71.7,3),i=Math.min(n,yo.z1),c=new fs([[t,-n],[t,-e],[-118,-e],[r,-d],[s,-a],[x,-g],[l,-p],[-84,-34],[-84,-i],[o,-i],[o,-n]].map(([f,h])=>new Pe(f,h)));return new jh(c).rotateX(-Math.PI/2)}function zf(t){const o=new io;o.name="D2";const e=T0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new C0),n.get(b)}function a(b,w,y=hs(b)){const[z,k]=Us(b,w);return[z,y,k]}const r=[[-70,2],[-2,2],[...ls(...de(2,-1.03))],[...ls(...de(2,1.03))],[2,6.49],[44,6.49],[...ls(...Dn(0,-1))],[...ls(...Dn(0,1))],[...ls(...Dn(0,3.6))],[51,2],[105,2]];for(let b=1;b<r.length;b++){const[w,y]=r[b-1],[z,k]=r[b];s(e).quadUV(a(w,-2.4),a(z,-2.4),a(z,k),a(w,y),[w,-2.4],[z,-2.4],[z,k],[w,y]),s(t.stucco).quad(a(w,y),a(z,k),a(z,k,0),a(w,y,0))}function d(b,w,y,z,k,m,M){const[S,P]=Us((w+y)/2,(z+k)/2);s(b).obox(S,P,kr.ax,kr.az,y-w,k-z,m,M)}for(let b=-70;b<105;b++){const w=hs(b);d(t.painted,b,b+1,-2.46,-2.19,0,w+.12),d(t.stucco,b,b+1,-2.65,-2.4,w+.1,w+.42),d(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),w+.4,w+1.96+.05*Math.sin(b))}const l=s0(2269),p=new bi(new nn(1,1),t.foliageCore,352),x=new Wh;for(let b=0;b<16;b++){const w=-64+b*11+l()*3,y=6+l()*5;d(t.bark,w-.17,w+.17,-5.78,-5.44,0,y);for(let z=0;z<22;z++){const k=z*2.4,[m,M]=Us(w+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));x.position.set(m,y-1.6+l()*3.6,M),x.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),x.rotation.set(.22*l(),k,.33*l()),x.updateMatrix(),p.setMatrixAt(b*22+z,x.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[b,w]of[[-160,-24],[50,180]])s(t.lawn).quad(a(b,-35,-.12),a(w,-35,-.12),a(w,48,-.12),a(b,48,-.12));for(const[b,w]of[[-70,-2],[51,105]])s(t.lawn).quad(a(b,2),a(w,2),a(w,6.5),a(b,6.5));for(const b of[-69,103])d(t.lawn,b-1,b+1,2,14,0,.78),d(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const w=hs(b);if(d(t.painted,b,b+1,6.46,6.58,0,w+.1),b>=3&&b<40){const y=z=>hs(z)-.23*eo((35.5-z)/16,0,1);So(s(t.lawn),[a(b,6.58,w+.04),a(b+1,6.58,hs(b+1)+.04),a(b+1,9.1,y(b+1)),a(b,9.1,y(b))],0,0)}}for(const[b,w]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=ls(b,w),z=6.78,k=hs(y);d(t.stucco,y-.14,y+.14,z-.14,z+.14,k-.04,k+.052);const m=(M,S,P,A)=>d(M,y-S,y+S,z-S,z+S,k+P,k+A);m(t.ironBlack,.1,0,.29),m(t.ironBlack,.049,.27,2.65),m(t.ironBlack,.17,2.65,2.72),m(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const S of[-.14,.14])d(t.ironBlack,y+M-.013,y+M+.013,z+S-.013,z+S+.013,k+2.72,k+3.09);m(t.ironBlack,.2,3.09,3.15),m(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const w=(S,P,A)=>{const[E,_]=de(S,P*b);return[E,A,_]},y=b<0?-2:2,z=w(2,1.08,.87),k=w(6.4,1.1,.94),m=a(y,6.49,.89),M=a(y,2,.87);if(b>0){const S=w(6.4,2.22,.938);So(s(t.lawn),[z,m,S,k],0,0)}else So(s(t.lawn),[M,z,k,m],0,0)}const[g,i]=ts,c=s(_l());function f(b,w,y=ll(b,w)){const[z,k]=Dn(b,w);return[z,y,k]}const h=s(t.painted),u=s(Ei()),v=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<v.length;b++){const w=v[b-1],y=v[b],z=zr(w),k=zr(y);if(c.quadUV(f(z,w),f(k,y),f(i,y),f(i,w),[z,w],[k,y],[i,y],[i,w]),y<=3.6){const m=(M,S)=>f(M,S,.88-.001*M);u.quad(m(Fa,w),m(Fa,y),m(k,y),b===1?m(k,y):m(z,w))}for(const[m,M]of[[z-.1,k-.1],[i,i]]){const S=(P,A)=>f(P,A,.93);h.quad(S(m,w),S(M,y),S(M+.1,y),S(m+.1,w)),h.quad(f(m,w,0),f(M,y,0),S(M,y),S(m,w)),h.quad(S(m+.1,w),S(M+.1,y),f(M+.1,y,0),f(m+.1,w,0)),b===1&&h.quad(f(m,w,0),S(m,w),S(m+.1,w),f(m+.1,w,0)),b===v.length-1&&h.quad(S(M,y),f(M,y,0),f(M+.1,y,0),S(M+.1,y))}}So(s(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),So(s(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(g-.1,5.3,.83),f(g-.1,3.6,.83)],0,0),s(t.stucco).quad(f(g,5.3),f(g,5.3,0),f(i,5.3,0),f(i,5.3)),u.quad(f(0,3.6,.88),f(0,3.6,0),f(g-.1,3.6,0),f(g-.1,3.6,.88)),u.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,w]of n){const y=new Y0(w.build(),b);y.name="D2-"+b.name,y.receiveShadow=!0,y.castShadow=b!==e&&w!==c,o.add(y)}return o}function Sf(t,o,e,n){const s=t.outline,a=s.length;function r(b,w){return s.map(([y,z],k)=>{const m=s[(k+a-1)%a],M=s[(k+1)%a],[S,P]=Xn(y-b*Math.sign(M[1]-m[1]),z+b*Math.sign(M[0]-m[0]));return[S,w,P]})}const d=t.height,l=t.wall,p=d-.052,x=r(.012,0),g=r(.012,d-.04),i=r(0,d-.04),c=r(0,d),f=r(l,d),h=r(l,p);function u(b,w,y){for(let z=0;z<a;z++){const k=(z+1)%a;b.quad(w[z],y[z],y[k],w[k])}}u(o,x,g),u(e,g,i),u(e,i,c),u(e,c,f),u(o,f,h);function v(b,w,y){const z=w.map(k=>b.vertex(k,[0,y,0],k[0],k[2]));for(const[k,m,M]of _s.triangulateShape(w.map(([S,,P])=>new Pe(S,P)),[]))b.tri(z[k],z[y>0?M:m],z[y>0?m:M])}return v(n,h,1),v(o,x,-1),p}function Pf(t,o,e,n){const{width:s,bottom:a,height:r,projection:d,bars:l,mid:p,frame:x}=t;function g(h,u,v,b,w,y,z){const k=(m,M)=>{const[S,P]=at(x,p+m,-M);return[S,z,P]};So(h,[k(u,w),k(u,b),k(v,b),k(v,w)],z-y)}const i=s/2,c=d,f=a+r;g(n,-i-.07,i+.07,0,c+.035,a-.055,a),g(o,-i,i,0,.038,a,f);for(const h of[-i,0,i])g(o,h-.025,h+.025,.038,.073,a,f);for(let h=a+.045;h<f-.05;h+=.088)for(const u of[-1,1]){const v=u*i/2;g(o,v-i/2+.028,v+i/2-.028,.038,.06,h,h+.078)}for(let h=0;h<l;h++){const u=-i+h*s/(l-1);g(e,u-.012,u+.012,c-.012,c+.012,a,f)}for(const h of[-1,1]){const u=h*i;g(e,u-.012,u+.012,c/2-.012,c/2+.012,a,f);for(const v of[a+.04,a+.48,f-.1])g(e,u-.016,u+.016,.065,c-.012,v,v+.03)}for(const h of[a+.04,a+.48,f-.1])g(e,-i-.025,i+.025,c+.012,c+.04,h,h+.03)}function If(t,o){const e=new io;e.name="MP2";const n=new Map;function s(x){return n.has(x)||n.set(x,new C0),n.get(x)}const a=new C0,r=s("bark");function d(x,g,i,c,f,h,u){const v=new tt(Math.cos(g),0,Math.sin(g)),b=new tt(-v.z,0,v.x);a.seed=u;const w=(y,z)=>ye(x.clone().addScaledVector(v,i*y).addScaledVector(b,c*z).add(new tt(0,f*y-h*y*y-.26*c*Math.abs(z),0)));for(const y of[-1,1])a.quad(w(0,0),w(.48,0),w(.48,y),w(0,y*.03)),a.quad(w(.48,0),w(1,0),w(1,y*.035),w(.48,y))}for(const x of y5){const g=Sf(x,s("stucco"),s("coping"),s("soilMound")),i=x.planting;for(let c=0,f=i.along[0];f<=i.along[1]+1e-6;f+=i.spacing,c++){const h=s0(Un(x.id+"-"+c)),[u,v]=Xn(f,i.across),b=new tt(u,g-.009,v);if(i.kind==="mixed"&&c%2)for(let w=0;w<30;w++)d(b,w*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const w=Or(h,o,(z,k,m,M,S)=>Ut(r,z,k,m,M,S),d),y=i.scale*(x.id==="south-lane-right-far-bed"&&c===0?.42:.68);w.shrub(b,h()*6.28,i.scale*i.heightScale*(.93+.16*h()),y)}}}for(const x of cl)Pf(x,s("timberDark"),s("ironBlack"),s("terracotta"));const l=T0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=mo;function p(x,g,i){const c=new Y0(g.build(),i);c.name="MP2-"+x,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",a,l);for(const[x,g]of n)p(x,g,t[x]);return e.userData.dispose=()=>{e.removeFromParent();for(const x of e.children)x instanceof Y0&&x.geometry.dispose();l.dispose()},e}const Vl=t=>{const o=vh.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},qi=t=>{const o=Vl(t),e=o.outline;return o.hard?e:gh(e,!0,o.corners??.3,o.corners??.3)},P2=t=>[...t,t[0]],Kr=Vl("middle-pool-north-path"),Di=Kr.lines.map(t=>H2(t)),ji=Kr.width/2,Af=mh(Di.map(t=>Y2(t,ji)),Kr.joins,.2),_f=Vc.difference([P2(qi("middle-pool-north-lawn"))],[P2(_i)]).map(t=>t.map(o=>o.slice(0,-1))),Gf=qi("middle-pool-north-garden"),Tf=qi("middle-pool-north-front-patio"),Ef=(t,o)=>Di.some(e=>Ko(t,o,e)<ji-.12),Ws=A1.terraces.find(t=>t.id==="middle-pool-north-terrace"),un={ring:Ws.outline,level:Ws.rise,wall:Ws.outline.slice(0,Ws.planting.edges.length+1),wallHeight:Ws.face.height,wallThickness:Ws.face.thickness};function qf(t,o,e){const n=[];let s=0;return t.forEach((a,r)=>{r&&(s+=Math.hypot(a[0]-t[r-1][0],a[1]-t[r-1][1])),s>=o&&s<=e&&n.push(a)}),n}function $l(t,o){const e=pr(t,o),n=pr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Df=Kr.edges.filter(t=>t.kind==="hedge").map(t=>({line:$l(qf(Di[t.line],t.span[0],t.span[1]),ji+t.width/2),height:t.height,depth:t.width})),jf={line:$l(un.wall,Ws.planting.inset),height:un.wallHeight+.45,depth:.8},Wf=[...Df,jf].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),s=t.filter((a,r)=>r%n===0||r===t.length-1);return s.slice(1).map((a,r)=>{const d=s[r],l=Math.hypot(a[0]-d[0],a[1]-d[1]),p=(a[0]-d[0])/l*.15,x=(a[1]-d[1])/l*.15,g=r===0?0:1,i=r===s.length-2?0:1;return{from:[d[0]-p*g,d[1]-x*g],to:[a[0]+p*i,a[1]+x*i],height:o,depth:e}})}),Jr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Qr(t){const[[o,e],[n,s]]=t.front,a=Math.hypot(n-o,s-e),r=(n-o)/a,d=(s-e)/a,l="mirror"in t&&t.mirror?-1:1;return([p,x])=>[o+r*p-d*x*l,e+d*p+r*x*l]}const Rf=[...Wf,...Jr.sides.flatMap(t=>{const o=Qr(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Cf=Jr.sides.flatMap(t=>{const o=Qr(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Lf=Jr.sides.flatMap(t=>{const o=Qr(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Ff(t){const o=new io;o.name="MP1-patios";const e=new C0,n=new C0,s=new C0,a=new C0,r=new C0,d=new C0,l=new C0,p=new C0;for(const[b,...w]of _f)s.horizontal(b,.012,!0,void 0,w);s.horizontal(Gf,.012),e.horizontal(Tf,.022);for(const[b,...w]of Af)n.horizontal(b,.022,!0,void 0,w);a.horizontal(un.ring,un.level),un.ring.forEach(([b,w],y)=>{const[z,k]=un.ring[(y+1)%un.ring.length],m=un.level;r.quad([b,0,w],[b,m,w],[z,m,k],[z,0,k]),r.quad([z,0,k],[z,m,k],[b,m,w],[b,0,w])});const x=un.wall,g=pr(x,un.wallThickness),i=pr(x,-un.wallThickness),c=g[2][1]<i[2][1]?g:i;sa(r,x.map((b,w)=>({left:c===g?c[w]:b,right:c===g?b:c[w],base:0,top:un.wallHeight})));for(const b of Jr.sides){const w=Qr(b),y=b.level;for(const z of b.patios){const k=z.ring.map(w);(z.paving==="stone"?n:e).horizontal(k,y),y>.1&&k.forEach(([m,M],S)=>{const[P,A]=k[(S+1)%k.length];r.quad([m,0,M],[m,y,M],[P,y,A],[P,0,A]),r.quad([P,0,A],[P,y,A],[m,y,M],[m,0,M])})}for(const z of b.lawns)s.horizontal(z.map(w),y-.008);"path"in b&&n.horizontal(Y2(H2(b.path),b.pathWidth/2),y+.004);for(const z of b.walls){const k=z.points.map(w),m=z.thickness/2;sa(r,k.map(([M,S],P)=>{const[A,E]=k[Math.max(0,P-1)],[_,G]=k[Math.min(k.length-1,P+1)],T=Math.hypot(_-A,G-E),D=-(G-E)/T*m,W=(_-A)/T*m;return{left:[M-D,S-W],right:[M+D,S+W],base:0,top:z.height}}))}for(const z of b.furniture){const[k,m]=w(z.at),[M,S]=w([z.at[0]+1,z.at[1]]);f(z,k,y,m,Math.atan2(S-m,M-k)+(z.turn??0))}}function f(b,w,y,z,k){const m=Math.cos(k),M=Math.sin(k),S=(E,_)=>[w+m*E-M*_,z+M*E+m*_],P=(E,_,G)=>{const[T,D]=S(E,_);return new tt(T,y+G,D)},A=(E,_,G,T,D,W,q,j=0)=>E.obox(...S(_,G),Math.cos(k+j),Math.sin(k+j),T,D,y+W,y+q);if(b.kind==="table"){A(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const G of[-.33,.33])A(l,_,G,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([_,G,T])=>{const D=Math.cos(T);A(p,_,G,.45,.42,.42,.45);for(const W of[-.21,.21])A(l,_+W,G+.19*D,.035,.035,0,.42),A(l,_+W,G-.2*D,.035,.035,0,.88),A(l,_+W,G,.045,.42,.62,.65);for(const W of[.58,.7,.8])A(p,_,G-.2*D,.4,.022,W,W+.075)})}else if(b.kind==="recliner"){d.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<E.length;_++){const[G,T]=E[_-1],[D,W]=E[_],q=[P(G,-.24,T),P(G,.24,T),P(D,.24,W),P(D,-.24,W)].map(j=>[j.x,j.y,j.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const j of[-.26,.26])Ut(l,P(G,j,T),P(D,j,W),.014)}for(const _ of[-.28,.28])Ut(l,P(-.42,_,.01),P(.3,_,.62),.014),Ut(l,P(.4,_,.01),P(-.4,_,.62),.014),Ut(l,P(-.42,_,.63),P(.32,_,.63),.02)}else if(b.kind==="covered"){const[E,_,G]=b.size,T=d;T.seed=b.color==="green"?2:.3;const D=(j,R)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,V])=>{const O=P(C*E*j/2,V*_*j/2,R);return[O.x,O.y,O.z]}),W=[D(.97,.02),D(1.03,G*.45),D(1,G-.04),D(.9,G)],q=j=>{T.quad(j[0],j[1],j[2],j[3]),T.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<W.length;j++)for(let R=0;R<4;R++)q([W[j-1][R],W[j-1][(R+1)%4],W[j][(R+1)%4],W[j][R]]);q(W[3])}else if(b.kind==="mat")for(let E=0;E<12;E++)d.seed=E%2?1:0,A(d,-.55+E*.1,0,.1,.85,.004,.016);else if(b.kind==="light")A(l,0,0,.11,.11,0,.3),A(r,0,0,.13,.13,.3,.44),A(l,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")A(r,0,0,.95,.42,0,.98),A(e,0,0,1.05,.52,.98,1.03),A(l,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){d.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const E=8,_=2.62;A(l,0,0,.42,.42,0,.07),Ut(p,P(0,0,.05),P(0,0,_+.06),.021);const G=(D,W)=>Array.from({length:E+1},(q,j)=>{const R=P(Math.cos(j*2*Math.PI/E)*D,Math.sin(j*2*Math.PI/E)*D,W);return[R.x,R.y,R.z]}),T=b.closed?[G(.03,_),G(.1,2.2),G(.14,1.45),G(.07,1.3)]:[G(.03,_),G(1.4,2.12),G(1.4,1.98)];for(let D=1;D<T.length;D++)for(let W=0;W<E;W++){const[q,j,R,C]=[T[D-1][W],T[D-1][W+1],T[D][W+1],T[D][W]];d.quad(q,j,R,C),d.quad(C,R,j,q)}if(!b.closed)for(let D=0;D<E;D++){const[W,q,j]=T[1][D];Ut(p,P(0,0,1.95),new tt(W,q-.02,j).lerp(P(0,0,_-.04),.45),.009)}}}const h=T0({key:"patio-stone",surface:`${Vr}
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
}`}),v=(b,w,y,z=!0)=>{if(!w.idx.length)return;const k=new Y0(w.build(),y);k.name="MP1-patio-"+b,k.castShadow=z,k.receiveShadow=!0,o.add(k)};return v("tiles",e,t.terracotta,!1),v("stone",n,h,!1),v("lawns",s,t.lawn,!1),v("walls",r,t.painted),v("soil",a,Ei(),!1),v("cloth",d,u),v("frames",l,t.lounger),v("wood",p,t.timber),o}const Nf="6265801UF1366N_part5",Vf=.515,$f=.17,Bf=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Uf=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Of={u:[.35,1.85],top:7.5,over:{y:6}},Hf={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Yf=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],En={building:Nf,patio:Vf,recess:$f,fronts:Bf,steps:Uf,corner:Of,balcony:Hf,vines:Yf},Xf=En.fronts,Zf=Qn.find(t=>t.id===En.building).ring,Dr=t=>Zf[t];function r1([t,o]){const[e,n]=Dr(t),[s,a]=Dr(o),r=Math.hypot(s-e,a-n),d=(s-e)/r,l=(a-n)/r,p=t<o?1:-1;return{len:r,at:(x,g,i)=>[e+d*x+l*p*i,g,n+l*x-d*p*i]}}const J1=(t,o,e)=>{const[n,s]=Dr(o),[a,r]=Dr(e),d=(a-n)**2+(r-s)**2,l=((t[0]-n)*(a-n)+(t[1]-s)*(r-s))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(a-n),t[1]-s-l*(r-s))<.06},Kf=[...En.fronts,...En.steps].map(t=>t.corners),Jf=[[44,45],[53,55]];function Bl(t,o){const e=n=>J1(t,n[0],n[1])&&J1(o,n[0],n[1]);return Kf.some(e)?"traced":Jf.some(e)||J1(t,54,52)&&!J1(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const Qf=En.vines.map(t=>{const o=r1(t.corners),[e,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...t,path:t.path.map(([r,d])=>o.at(r,d,.06)),out:[s-e,a-n]}});function tu([t,o,,e],n,s=0){const r=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,p)=>{const x=1-2*p/14;return[r+(d-s)*x,e-s-n*x*x]})}function eu(t){var k;const o=new io;o.name="MP1-west-fronts";const e=new C0,n=new C0,s=new C0,a=new C0,r=new C0,d=new C0,l=new C0,p=new C0,x=new C0,g=(m,M,S,P,A,E,_,G)=>{const[T,,D]=M.at((S+P)/2,0,(A+E)/2),[W,,q]=M.at(0,0,0),[j,,R]=M.at(1,0,0);m.obox(T,D,j-W,R-q,P-S,Math.abs(E-A),_,G);const C=[[S,A],[P,A],[P,E],[S,E]].map(([B,H])=>M.at(B,_,H)),[V,O,,N]=C;(O[2]-V[2])*(N[0]-V[0])-(O[0]-V[0])*(N[2]-V[2])<0||C.reverse(),m.quad(C[0],C[1],C[2],C[3])},i=(m,M,S,P,A=[])=>{const E=[S,...A].flat(),_=q=>q.map(([j,R])=>new Pe(j,R)),G=M.at(0,0,0),T=M.at(0,0,1),D=[T[0]-G[0],0,T[2]-G[2]],W=E.map(([q,j])=>m.vertex(M.at(q,j,P),D,q,j));for(const[q,j,R]of _s.triangulateShape(_(S),A.map(_))){const[C,V,O]=[q,j,R].map($=>new tt(...M.at(E[$][0],E[$][1],P))),N=V.sub(C).cross(O.sub(C)).dot(new tt(...D))>0;m.tri(W[q],W[N?j:R],W[N?R:j])}},c=(m,M,S)=>{for(let P=1;P<M.length;P++)m.quad(M[P-1],M[P],S[P],S[P-1]),m.quad(S[P-1],S[P],M[P],M[P-1])},f=m=>{const[M,S,P]=m.opening;return[[M,P],[S,P],...tu(m.opening,m.sag)]},h=(m,M,S)=>{const[P,A,E,_]=M.opening,G=(P+A)/2,T=(A-P)/2,D=j=>_-M.sag*((j-G)/T)**2;if(i(a,m,f(M),-S+.005),M.kind==="window"){for(const j of[P,A-.045])g(s,m,j,j+.045,-S,-S+.05,E,D(j+.02));g(s,m,P,A,-S,-S+.05,E,E+.05),g(s,m,P,A,-S,-S+.05,_-M.sag-.02,_-.01),g(l,m,P-.03,A+.03,-S,.03,E-.045,E);return}const W=M.leaves??2,q=(A-P)/W;for(let j=0;j<W;j++){if(M.ajar&&j>0&&j<W-1||M.ajar&&W===2&&j===0)continue;const R=P+j*q+.008,C=R+q-.016,V=-S+.02,O=.04,N=Math.min(D(R),D(C));for(const Y of[R,C-.06])g(s,m,Y,Y+.06,V,V+O,E+.01,Math.min(D(Y),D(Y+.06)));const $=Array.from({length:7},(Y,ct)=>R+(C-R)*ct/6);i(s,m,[[R,N-.1],[C,N-.1],...$.slice().reverse().map(Y=>[Y,D(Y)])],V+O);const B=N-E,H=B>1.6?[.01,B*.42,B-.12]:[.01,B*.5,B-.12];for(const Y of H)g(s,m,R,C,V,V+O,E+Y,E+Y+.08);for(let Y=E+.12;Y<N-.1;Y+=.055)g(s,m,R+.05,C-.05,V+.004,V+O-.01,Y,Y+.037)}},u=(m,M,S,P)=>{const A=(E,_,G)=>Array.from({length:17},(T,D)=>{const W=2*D/16-1;return m.at((M[0]+M[1])/2+W*((M[1]-M[0])/2+G),S+E+P*(1-W*W),_)});for(const[E,_,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,A(E,G,G),A(_,G,G)),c(n,A(E,0,G),A(E,G,G)),c(n,A(_,0,G),A(_,G,G))},v=(m,M,S,P)=>{const A=(_,G,T)=>new tt(...m.at(_,T,G));g(n,m,M[0],M[1],0,P+.03,S[0]-.09,S[0]),g(l,m,M[0]-.01,M[1]+.01,0,P+.04,S[0],S[0]+.02);for(const _ of[S[0]+.08,S[1]]){Ut(r,A(M[0],P,_),A(M[1],P,_),.011);for(const G of M)Ut(r,A(G,0,_),A(G,P,_),.011)}const E=Math.round((M[1]-M[0])/.1);for(let _=0;_<=E;_++){const G=M[0]+(M[1]-M[0])*_/E;Ut(r,A(G,P,S[0]+.02),A(G,P,S[1]),.007)}},b=(m,M,S)=>{g(n,m,M-.055,M+.055,0,.03,S-.05,S+.42),g(x,m,M-.06,M+.06,.06,.18,S+.04,S+.28);for(const P of[-.065,.05])for(const A of[.055,.17])g(n,m,M+P,M+P+.015,A,A+.015,S+.02,S+.3);g(n,m,M-.08,M+.08,.03,.2,S+.28,S+.32),g(n,m,M-.045,M+.045,.07,.165,S+.32,S+.38),g(n,m,M-.075,M+.075,.03,.195,S,S+.035)};for(const m of Xf){const M=r1(m.corners),S=m.from??0,P=(k=m.panels)==null?void 0:k[0],A=_=>P&&_.opening[3]<P.y[1]?P.out:0,E=m.openings.filter(_=>!A(_));if(e.seed=.4,i(e,M,[[S,-.02],[M.len,-.02],[M.len,m.top],[S,m.top]],0,E.map(f)),g(e,M,S,M.len,-.28,-.005,Math.max(5.6,...m.openings.map(_=>_.opening[3]+.04)),m.top-.001),P){const _=m.openings.filter(D=>A(D)>0),[G,T]=P.u;i(e,M,[[G,P.y[0]],[T,P.y[0]],[T,P.y[1]],[G,P.y[1]]],P.out,_.map(f)),c(e,[M.at(T,P.y[0],0),M.at(T,P.y[1],0),M.at(G,P.y[1],0),M.at(G,P.y[0],0)],[M.at(T,P.y[0],P.out),M.at(T,P.y[1],P.out),M.at(G,P.y[1],P.out),M.at(G,P.y[0],P.out)]);for(const D of P.bands)g(n,M,G,T+.05,0,P.out+.05,D,D+.05),g(n,M,G,T+.03,0,P.out+.025,D-.035,D)}for(const _ of m.openings){const G=A(_),T=En.recess,D=[...f(_),f(_)[0]],W=G?G-.012:T;c(e,D.map(([q,j])=>M.at(q,j,G)),D.map(([q,j])=>M.at(q,j,G-W))),h({len:M.len,at:(q,j,R)=>M.at(q,j,R+G)},_,W)}if(m.windowHood){const{u:[_,G],y:T,cornice:D,top:W}=m.windowHood,q=m.openings[0].opening;for(const[C,V]of[[_,q[0]-.03],[q[1]+.03,G]])g(n,M,C,V,0,.06,T[0],T[1]);g(n,M,_,G,0,.06,q[3]+.05,T[1]),g(n,M,_-.04,G+.04,0,.1,T[1],T[1]+.05),g(n,M,_-.03,G+.03,0,.05,T[1]+.05,D),g(n,M,_-.17,G+.17,0,.22,D,D+.05);const j=(C,V)=>M.at(C,D+.05,V),R=(C,V)=>M.at(C,W,V);c(n,[j(_-.13,0),j(_-.13,.18),j(G+.13,.18),j(G+.13,0)],[R(_,0),R(_,.05),R(G,.05),R(G,0)]),g(n,M,_-.02,G+.02,0,.08,W,W+.04)}if(m.awning){const{u:[_,G],y:T,drop:D,out:W}=m.awning,q=(P==null?void 0:P.out)??0;g(n,M,_,G,q,q+.12,T-.02,T+.08);const j=(C,V,O)=>M.at(C,O,V);c(p,[j(_,q+.04,T),j(G,q+.04,T)],[j(_,q+W,T-D*.5),j(G,q+W,T-D*.5)]);const R=Array.from({length:57},(C,V)=>_+(G-_)*V/56);c(p,R.map(C=>j(C,q+W,T-D*.5)),R.map((C,V)=>j(C,q+W,T-D*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(m.column){const{u:_,y:[G,T]}=m.column,D=W=>new tt(...M.at(_,W,.02));Ut(n,D(G),D(T-.1),.085,.075,14);for(const[W,q]of[[0,.1],[T-G-.16,.095],[T-G-.08,.115]])Ut(n,D(G+W),D(G+W+.05),q,q,14)}m.sill&&g(l,M,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const _ of m.doorHoods??[]){u(M,_.u,_.y,_.rise);const G=m.openings[m.openings.length-1].opening;for(const[T,D]of[[_.u[0]+.06,G[0]-.04],[G[1]+.04,_.u[1]-.06]])g(n,M,T,D,0,.045,En.patio,_.y+.02)}for(const _ of m.railings??[])v(M,_.u,_.y,_.out);if(m.cornice){const{u:[_,G],y:T,out:D}=m.cornice;for(const[W,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])g(n,M,_,G,0,D+q-.06,T+W,T+W+.06)}for(const[_,G]of m.lanterns??[])b({len:M.len,at:(T,D,W)=>M.at(T,D,W+((P==null?void 0:P.out)??0))},_,G)}for(const m of En.steps){const M=r1(m.corners);i(e,M,[[0,-.02],[M.len,-.02],[M.len,m.top],[0,m.top]],0);const S=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,M.len]:[0,1.2];g(e,M,S[0],S[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,M],top:S,over:P}=En.corner,A=r1([54,52]);g(e,A,m,M,-2.1,-.004,-.02,S-.002),g(e,A,m,M,-4.2,-2.1,P.y,S-.002)}{const m=En.balcony,M=r1(m.corners),[S,P]=m.u,A=(N,$,B)=>new tt(...M.at(N,$,B)),E=-.68;g(n,M,S,P,E,m.out+.06,m.deck[0],m.deck[1]),g(n,M,S-.02,P+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)g(s,M,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),g(s,M,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),g(s,M,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);g(s,M,S-.05,P+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),g(s,M,S,P,m.out-.09,m.out-.01,m.rail-.06,m.rail),g(s,M,S,P,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=S+.13;N<P-.05;N+=.135)g(s,M,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[S+.03,P-.03]){g(s,M,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),g(s,M,N-.05,N+.05,E,m.out,m.beam,m.beam+.13);for(let $=.1;$<m.out-.12;$+=.135)g(s,M,N-.02,N+.02,$,$+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)Ut(s,A(N,m.braceFoot,E+.03),A(N,m.deck[0]+.02,.1),.05,.05,6);const _=m.roof,[G,T]=_.u,[D,W]=_.eave,q=E-.02,j=Math.hypot(D-q,_.ridge-W),R=(N,$,B)=>M.at(N,B,$),C=.21,V=Math.round((T-G)/C),O=7;for(let N=0;N<V;N++){const $=G+(N+.5)*(T-G)/V;for(let B=0;B<O;B++){const H=B/O,Y=(B+1.12)/O,ct=(lt,Pt)=>A($,W+(_.ridge-W)*lt+Pt,D+(q-D)*lt);d.seed=(N*7+B*13)%17/17,Ut(d,ct(H,.05),ct(Math.min(1,Y),.02),.088,.07,10)}}d.quadUV(R(G,D,W),R(T,D,W),R(T,q,_.ridge),R(G,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),d.quadUV(R(T,D,W),R(G,D,W),R(G,q,_.ridge),R(T,q,_.ridge),[0,0],[T-G,0],[T-G,j],[0,j]),c(n,[R(G,D-.04,W-.03),R(T,D-.04,W-.03)],[R(G,E,m.beam+.1),R(T,E,m.beam+.1)]),g(n,M,G,T,D-.08,D-.02,W-.09,W);for(const N of[G,T])c(n,[R(N,D-.02,W-.09),R(N,q,W-.09)],[R(N,D-.02,W),R(N,q,_.ridge)]);Ut(d,A(G,_.ridge+.03,q+.04),A(T,_.ridge+.03,q+.04),.1,.1,10)}const w=T0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});w.side=mo;const y=T0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(m,M,S,P=!0)=>{if(!M.idx.length)return;const A=new Y0(M.build(),S);A.name="MP1-west-"+m,A.castShadow=P,A.receiveShadow=!0,o.add(A)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",s,t.timber),z("glass",a,t.glass,!1),z("iron",r,t.ironBlack),z("tiles",d,y),z("sills",l,t.terracotta),z("awning",p,w),z("lanterns",x,t.glass,!1),o}const I2=new tt,A2=new tt,_2=new tt;function zs(t,o,e,n){const s=(r,d)=>d.set(t.pos[r*3],t.pos[r*3+1],t.pos[r*3+2]),a=s(o,new tt);s(e,I2).sub(a),s(n,A2).sub(a),_2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),I2.cross(A2).dot(_2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Q1(t,[o,e],n,s,a=14,r=0,d=Math.PI*2){const l=t.vertexCount;let p=0;s.forEach(([g,i],c)=>{const[f,h]=s[Math.max(0,c-1)],[u,v]=s[Math.min(s.length-1,c+1)],b=Math.hypot(u-f,v-h)||1,w=(v-h)/b,y=-(u-f)/b;c&&(p+=Math.hypot(g-f,i-h));for(let z=0;z<=a;z++){const k=r+(d-r)*z/a;t.vertex([o+Math.cos(k)*g,n+i,e+Math.sin(k)*g],[Math.cos(k)*w,y,Math.sin(k)*w],(g||.01)*k,p)}});const x=a+1;for(let g=1;g<s.length;g++)for(let i=0;i<a;i++){const c=l+(g-1)*x+i,f=l+g*x+i;s[g-1][0]>0&&zs(t,c,c+1,f),s[g][0]>0&&zs(t,c+1,f+1,f)}}function G2(t,o,e,n,s,a){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,s-.03+Math.sin(f)*.03]}),l=[[0,n],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,n]],p=o.slice(1).map((c,f)=>{const h=o[f],u=Math.hypot(c[0]-h[0],c[1]-h[1]);return[(c[0]-h[0])/u,(c[1]-h[1])/u]}),x=([c,f])=>[-f*a,c*a];let g=0;const i=[];p.forEach((c,f)=>{const h=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),u=[f,f+1].map((v,b)=>{const w=b?p[f+1]:p[f-1],y=x(c),z=w?x(w):y,k=w&&c[0]*w[0]+c[1]*w[1]>.8,m=[y[0]+z[0],y[1]+z[1]],M=2/Math.max(m[0]**2+m[1]**2,.8),S=[m[0]*M,m[1]*M],P=Math.hypot(...m),A=k?[m[0]/P,m[1]/P]:y;return l.map(([E,_],G)=>{const[T,D]=l[Math.max(0,G-1)],[W,q]=l[Math.min(l.length-1,G+1)],j=Math.hypot(W-T,q-D),R=-(q-D)/j,C=(W-T)/j,V=[o[v][0]+S[0]*E,_,o[v][1]+S[1]*E];return{at:V,id:t.vertex(V,[A[0]*R,C,A[1]*R],g+b*h,_)}})});f||i.push(u[0].map(v=>v.at)),f===p.length-1&&i.push(u[1].map(v=>v.at));for(let v=1;v<l.length;v++){const[b,w,y,z]=[u[0][v-1].id,u[1][v-1].id,u[1][v].id,u[0][v].id];zs(t,b,w,y),zs(t,b,y,z)}g+=h}),i.forEach((c,f)=>{const h=f?p[p.length-1]:[-p[0][0],-p[0][1]],u=c.map(v=>t.vertex(v,[h[0],0,h[1]],0,v[1]));for(let v=1;v<u.length-1;v++)zs(t,u[0],u[v],u[v+1])})}function ou(t,o,e,n){const s=o.reduce((g,i)=>g+i[0],0)/o.length,a=o.reduce((g,i)=>g+i[1],0)/o.length,r=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[g,i,c]of r)o.forEach(([f,h],u)=>{const[v,b]=o[(u+o.length-1)%o.length],[w,y]=o[(u+1)%o.length];let z=y-b,k=-(w-v);const m=Math.hypot(z,k);z*(f-s)+k*(h-a)<0&&(z=-z,k=-k);const M=Math.sqrt(1-c*c);t.vertex([f-z/m*g,i,h-k/m*g],[z/m*M,c,k/m*M],u*.03,i)});const l=o.length;for(let g=1;g<r.length;g++)for(let i=0;i<l;i++){const c=(i+1)%l,f=d+(g-1)*l,h=d+g*l;zs(t,f+i,f+c,h+i),zs(t,f+c,h+c,h+i)}const p=t.vertex([s,n,a],[0,1,0],0,0),x=d+(r.length-1)*l;for(let g=0;g<l;g++)zs(t,p,x+g,x+(g+1)%l)}function He(t,o,e,n,s,a,r,d){t.obox(...at(o,(e+n)/2,(s+a)/2),o.ax,o.az,n-e,a-s,r,d)}function on(t,o,e,n,s,a=0){const r=e/2+a,d=o+n+a,l=(r*r+s*s)/(2*s),p=Math.asin(r/l);return[[t-r,o],...Array.from({length:15},(x,g)=>{const i=-p+2*p*g/14;return[t+Math.sin(i)*l,d-l+Math.cos(i)*l]}),[t+r,o]]}function nu(t,o,e,n,s){const a=e/2,r=(a*a+n*n)/(2*n),d=Math.asin(a/r),l=p=>Array.from({length:17},(x,g)=>{const i=-d+2*d*g/16;return[t+Math.sin(i)*p,o-r+Math.cos(i)*p]});return[...l(r),...l(r+s).reverse()]}function cr(t,o,e,n,s,a,r,d){const p=[[s,s+.1],...d?[[d-.045,d+.045]]:[],[a-.06,a]];for(const[g,i]of[[e,e+.055],[n-.055,n]])He(t,o,g,i,r,r+.035,s,a);for(const[g,i]of p)He(t,o,e+.055,n-.055,r+.003,r+.035,g,i);const x=(g,i,c)=>{const[f,h]=at(o,g,i);return[f,c,h]};for(let g=1;g<p.length;g++){const i=p[g-1][1],c=p[g][0],f=Math.round((c-i)/.046),h=(c-i)/f;for(let u=0;u<f;u++){const v=i+u*h,b=e+.055,w=n-.055;t.quad(x(w,r+.006,v),x(b,r+.006,v),x(b,r+.03,v+h*1.05),x(w,r+.03,v+h*1.05)),t.quad(x(w,r+.016,v-.011),x(b,r+.016,v-.011),x(b,r+.006,v),x(w,r+.006,v))}}}function su(t,o,e,n){const{frame:s,width:a,depth:r}=y3,d=Qe+2.72,l=.27,p=z=>6.09+.56*z,x=(z,k,m,M)=>[[z,m],[k,m],[k,M],[z,M]],g=(z,k,m)=>{const[M,S]=at(s,z,k);return[M,m,S]};function i(z,k,m,M,S,P){const _=Array.from({length:z},(T,D)=>a*(D+.5)/z),G=_.map(T=>on(T,S,.91,P,.14));Le(t,s,k,k+.26,x(0,a,m,M),G);for(const T of _){Le(o,s,k+.14,k+.19,on(T,S,.91,P,.14,.01));for(const[D,W]of[[T-.91/2,T-.005],[T+.005,T+.91/2]])cr(o,s,D,W,S+.01,S+P-.14,k+.1,S+P*.52)}}i(2,0,-.02,d-.18,Qe,2.14),i(3,l,d-.02,p(l)-.035,d+.035,2.6),Le(t,s,-.22,r+.12,x(-.025,a+.025,d-.21,d)),Le(t,s,-.265,-.205,x(-.06,a+.06,d-.11,d-.035));const c=H0(at(s,a,0),[s.cx,s.cz]);for(const z of[0,a-.105])Le(t,c,z,z+.105,[[.02,d],[l+.02,d],[l+.02,p(l)],[.02,p(.02)]]);Le(t,c,-.08,.06,x(l,1.05,d-.02,p(l)-.055));for(const z of[.11,a/2,a-.11])Le(o,c,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){Le(o,s,f-.038,f+.038,x(.055,a-.055,z,z+.055));for(const k of[.09,a-.09])He(o,s,k-.032,k+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const k=.09+(a-.18)*z/24,m=z%8===0,M=m?.043:.022;He(o,s,k-M,k+M,f-M,f+M,m?d:d+.13,m?p(f)-.12:d+1.02)}const h=-.34,u=(z,k,m,M,S,P)=>Le(o,c,m,M,[[z,p(z)+P-S],[k,p(k)+P-S],[k,p(k)+P],[z,p(z)+P]]);u(h,l+.035,-.09,a+.09,.085,0),u(f-.065,f+.065,.015,a-.015,.12,-.08),Le(t,s,h-.025,h+.02,x(-.1,a+.1,p(h)-.09,p(h)+.01));const v=e.seed;e.seed=n;const b=16,w=2,y=(l-h)/w;for(let z=0;z<b;z++){const k=(a+.18)*(z+.5)/b-.09;for(let m=0;m<w;m++){const M=(S,P,A)=>{const E=Math.PI*P/8,_=(S?.088:.111)-A,G=h+m*y+(S?y+.012:-.053);return g(k-_*Math.cos(E),G,p(G)+.003+_*Math.sin(E))};for(let S=0;S<8;S++)e.quad(M(!1,S,0),M(!0,S,0),M(!0,S+1,0),M(!1,S+1,0)),e.quad(M(!1,S,0),M(!1,S+1,0),M(!1,S+1,.016),M(!1,S,.016)),m===0&&e.quad(M(!1,S,.016),M(!1,S+1,.016),M(!0,S+1,.016),M(!0,S,.016))}}e.seed=v}const au=0,Ac=1,ru=2,cu=3,_c=4,Gc=5,T2=6,ir=[];function iu(t,o,e){return ul(t,o)?(ir.push({p:t,q:o,height:e}),!0):!1}function Tc(t,o,e,n){const s=r=>n*M0(o,...r)[1]-e-.02,a=[];for(let r=0;r<t.length;r++){const d=t[r],l=t[(r+1)%t.length],p=s(d),x=s(l);if(p>=0&&a.push(d),p*x<0){const g=p/(p-x);a.push([d[0]+(l[0]-d[0])*g,d[1]+(l[1]-d[1])*g])}}return a}function lu(t){const o=new io;o.name="NP1-gateway-patio";const e=new C0,n=new C0,s=new C0,a=new C0,r=new C0,d=new C0,l=new C0;n.horizontal(T1,.012);for(const v of[Te,vn])n.horizontal(v.outline,.008);n.horizontal(wh(Te),Qe),s.horizontal(Tc(vn.outline,pn,gn.width/2,-1),vn.rise+.012);for(const v of hl(Te)){const b=o1(Te),w=Te.face.thickness,y=[...p1(v,b*(w-.02)),...p1(v,b*1.12).reverse()],z=Tc(y,pn,On.across,1),k=Math.sign(M0(rr,...v[0])[1]);s.horizontal(Tc(z,rr,zn.width/2,k),Qe+.012)}p(pn,gn.stair.risers,gn.stair.tread,gn.width,0),p(rr,zn.risers,zn.tread,zn.width,.01);for(const v of[Te,vn])for(const b of hu(v))v===Te&&Math.hypot(b[0][0]-v.outline[1][0],b[0][1]-v.outline[1][1])<.001&&(b[0]=at(pn,.025,On.across)),G2(e,b,v.face.thickness,-.03,uc(v),o1(v));{const{r:v,across:b,front:w,back:y}=On,z=w+v,k=uc(Te),m=(P,A)=>at(pn,P,b+A),M=e.vertexCount,S=Array.from({length:17},(P,A)=>m(z-v*Math.sin(A*Math.PI/16),-v*Math.cos(A*Math.PI/16)));ou(e,[...S,m(y,v),m(y,-v)],-.03,k);for(let P=3*M;P<e.pos.length;P+=3){const A=M0(pn,e.pos[P],e.pos[P+2])[0];if(A>=z||e.pos[P+1]<0)continue;const E=Math.min(1,(z-A)/v),_=Math.sqrt(1-E*E);e.pos[P+1]-=v*(1-_);const G=new tt(e.nor[P],e.nor[P+1],e.nor[P+2]),T=E/Math.max(_,.01);G.set(G.x-T*G.y*pn.ax,G.y,G.z-T*G.y*pn.az).normalize(),e.nor[P]=G.x,e.nor[P+1]=G.y,e.nor[P+2]=G.z}}{const v=bs,[b,w,y,z]=v.outline,k=v.face.thickness;G2(e,[b,w],k,-.03,uc(v),o1(v));const m=p1([b,w],o1(v)*(k-.02)),M=v.rise+.012;s.horizontal([...m,y,z],M);for(const[S,P]of[[m[1],y],[y,z],[z,m[0]]])e.quad([S[0],-.03,S[1]],[P[0],-.03,P[1]],[P[0],M,P[1]],[S[0],M,S[1]])}Te.edges.forEach((v,b)=>{if(v.kind!=="end"||v.open||b===zn.edge)return;const{a:w,b:y,n:z}=pi(Te,b),k=Te.face.thickness;e.obox((w[0]+y[0])/2+z[0]*k/2,(w[1]+y[1])/2+z[1]*k/2,(y[0]-w[0])/Math.hypot(y[0]-w[0],y[1]-w[1]),(y[1]-w[1])/Math.hypot(y[0]-w[0],y[1]-w[1]),Math.hypot(y[0]-w[0],y[1]-w[1]),k,-.03,Qe-.004)});for(const{p:v,q:b,height:w}of ir)!fl(v,b)&&!Sr.some(y=>ma(y,v)&&ma(y,b))&&Le(e,H0(v,[b[0]-v[0],b[1]-v[1]]),0,.2,qs(0,Math.hypot(b[0]-v[0],b[1]-v[1])+.15,-.02,w));Sr.forEach(x),su(e,a,l,Ac);for(const v of Zc)i(v);function p(v,b,w,y,z){const k=y/2-z,m=Qe/b,M=(b-1)*w,S=.055;for(let P=0;P<b;P++){const A=P*w,E=m*(P+1),_=P===b-1,G=v===pn&&P===0,T=_?M+.001:A+w+.02,D=Array.from({length:9},(q,j)=>[A-.022-.012*Math.sin(j*2.7+P*1.9)-(j%8?0:-.014),-k+2*k*j/8]);if(G){const q=[[T,-k],[.21,-k-.055],[.105,-k-.12]];for(let R=0;R<=6;R++){const C=Math.PI*R/12;q.push([.068-.085*Math.sin(C),-k-.065-.085*Math.cos(C)])}D.unshift(...q);const j=[...D,[T,k]].map(([R,C])=>at(v,R+.012,C));for(let R=1;R<j.length;R++){const[C,V]=j[R-1],[O,N]=j[R];e.quad([C,-.03,V],[O,-.03,N],[O,E-S,N],[C,E-S,V])}n.horizontal([[.22,-k],[-.11,-k],[-.11,-k-.28],[.22,-k-.28]].map(([R,C])=>at(v,R,C)),.014)}else He(e,v,A,_?M+.05:M,-k,k,P?m*P-.01:-.03,E-S);const W=[...D,[T,k],...G?[]:[[T,-k]]].map(([q,j])=>at(v,q,j));n.horizontal(W,E),G&&n.horizontal(W,E-S,!1);for(let q=0;q<(G?D.length:D.length-1);q++){const[j,R]=[W[q],W[q+1]];n.quad([j[0],E-S,j[1]],[R[0],E-S,R[1]],[R[0],E,R[1]],[j[0],E,j[1]]),n.quad([R[0],E-S,R[1]],[j[0],E-S,j[1]],[j[0],E,j[1]],[R[0],E,R[1]])}}}function x(v,b){const{length:w,door:y}=v,{ax:z,az:k,cx:m,cz:M,ox:S,oz:P}=v.frame,A=H0([S-m*z1,P-M*z1],[z,k]),E=ir.find(Y=>ma(v,Y.p)&&ma(v,Y.q)),_=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),G=.34,T=Math.min(0,...ir.filter(Y=>ma(v,Y.p)&&ma(v,Y.q)).map(Y=>M0(A,...Y.p)[0])),D=Qe+3.88,W=v.windows.map(Y=>({...Y,height:1.36,rise:.17})),q=W.map(Y=>on(Y.at,D,Y.width,Y.height,Y.rise));let j=Qe,R=0;y&&(R=M0(A,...y.at)[0],j=Qe+(y.step??0),q.push(on(R,j,y.width,y.height,y.rise))),Le(e,A,0,G,qs(T,w,-.02,_),q),He(e,A,T,w,-.03,G+.02,_,_+.05);for(const Y of W){const[ct,lt,Pt]=[Y.at-Y.width/2,Y.at+Y.width/2,D+Y.height-Y.rise];Le(a,A,.11,.16,on(Y.at,D,Y.width,Y.height,Y.rise,.01));for(const[Ct,Nt]of[[ct,Y.at-.004],[Y.at+.004,lt]])cr(a,A,Ct,Nt,D+.01,Pt+.02,.07,D+.6);l.seed=Ac,He(l,A,ct-.06,lt+.06,-.03,.1,D-.025,D)}if(W.length===2){const Y=(W[0].at+W[1].at)/2,ct=at(A,Y,.015);Q1(e,ct,D,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),He(e,A,Y-.085,Y+.085,-.075,.03,D+1.05,D+1.11)}if(!y)return;const C=W.length===1,V=C?-.12:0,O=y.lanterns.map(Y=>R-Y);if(C){const Y=Math.min(...O)-.2,ct=Math.max(...O)+.2,lt=W[0];Le(e,A,V,0,qs(Y,ct,-.02,D-.1),[on(R,j,y.width,y.height,y.rise)]);for(const[Nt,r0,kt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])Le(e,A,V-kt,.004,qs(Y-kt,ct+kt,D+Nt,D+r0));const Pt=lt.width/2,Ct=D+lt.height;Le(e,A,-.045,0,qs(lt.at-Pt-.13,lt.at+Pt+.13,D-.04,Ct+.52),[on(lt.at,D,lt.width,lt.height,lt.rise)]);for(const[Nt,r0,kt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])Le(e,A,-.045-kt,.004,qs(lt.at-Pt-.13-kt,lt.at+Pt+.13+kt,Ct+Nt,Ct+r0))}y.surround&&Le(e,A,-.04,0,on(R,Qe,y.width,y.height,y.rise,y.surround),[on(R,j,y.width,y.height,y.rise)]),y.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([Y,ct],lt)=>Le(e,A,-.04-Y,0,nu(R,j+y.height+(y.surround??0)+.1+ct,y.hood+lt*.05,y.rise,lt===2?.045:.052)));const N=R-y.width/2,$=R+y.width/2,B=j+y.height-y.rise,H=.2;if(y.leaves==="louvred"){Le(a,A,H,H+.05,on(R,j,y.width,y.height,y.rise,.01));for(let Y=0;Y<4;Y++)cr(a,A,N+y.width*Y/4+.003,N+y.width*(Y+1)/4-.003,j+.015,B+.02,H-.04,j+.96);He(a,A,N,$,H-.045,H,B+.02,B+.06)}else{Le(d,A,H+.06,H+.1,on(R,j,y.width,y.height,y.rise,.01)),Le(r,A,H,H+.055,on(R,j,y.width,y.height,y.rise,.01),[qs(N+.08,$-.08,j+.005,B-.05)]);for(const[Y,ct]of[[N+.08,R-.004],[R+.004,$-.08]]){for(const[lt,Pt]of[[Y,Y+.085],[ct-.085,ct]])He(r,A,lt,Pt,H+.012,H+.06,j+.02,B-.05);for(const[lt,Pt]of[[j+.02,j+.3],[j+.95,j+1.01],[B-.14,B-.05]])He(r,A,Y,ct,H+.016,H+.06,lt,Pt)}l.seed=Gc;for(const Y of[R-.05,R+.05])He(l,A,Y-.012,Y+.012,H-.03,H+.012,j+.98,j+1.1);for(const Y of[-1,1]){const ct=at(A,Y<0?N+.045:$-.045,H-.02),lt=at(A,Y<0?N+.19:$-.19,V-.16),Pt=H0(Y<0?ct:lt,Y<0?[lt[0]-ct[0],lt[1]-ct[1]]:[ct[0]-lt[0],ct[1]-lt[1]]),Ct=Math.hypot(lt[0]-ct[0],lt[1]-ct[1]),Nt=H0(at(Pt,Ct,0),[-Pt.ax,-Pt.az]);for(const r0 of[Pt,Nt])cr(r,r0,0,Ct,j+.015,B-.04,-.04,j+.86);He(r,Pt,.01,Ct-.01,-.005,.005,j+.015,B-.04)}}if(y.step){const Y=y.width/2+.08;He(e,A,R-Y,R+Y,-.34,.02,Qe-.01,j-.03),l.seed=au,He(l,A,R-Y-.01,R+Y+.01,-.36,H+.05,j-.03,j+.006)}for(const Y of O)g(A,Y,C&&Y>Math.min(...O)-.2?V:0,Qe+1.62);b===0&&Q1(e,at(A,w-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function g(v,b,w,y){const z=at(v,b,w-.115);He(e,v,b-.03,b+.03,w-.08,w,y+.06,y+.12),He(e,v,b-.045,b+.045,w-.015,w,y-.12,y+.2),Q1(e,z,y,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=Gc;for(let k=0;k<8;k++){const m=(k+.5)*Math.PI/4;l.obox(z[0]+Math.cos(m)*.0705,z[1]+Math.sin(m)*.0705,-Math.sin(m),Math.cos(m),.024,.008,y-.12,y+.1)}}function i(v){const b=H0(v.at,ml(v.turn??0)),w=Qe,y=(k,m,M)=>{const[S,P]=at(b,k,m);return new tt(S,w+M,P)},z=(k,m,M,S)=>{const[P,A,E,_]=[k,m,M,S].map(G=>[G.x,G.y,G.z]);l.quad(P,A,E,_),l.quad(_,E,A,P)};if(v.kind==="dining-set"){const k=Ia.length/2,m=Ia.width/2;for(let S=0;S<7;S++){const P=-m+Ia.width*S/7+.0025,A=-m+Ia.width*(S+1)/7-.0025;l.seed=cu+S*.05,He(l,b,-k,k,P,A,w+.713,w+.74);const E=(_,G)=>y(_,G,.713).toArray();l.quad(E(-k,P),E(k,P),E(k,A),E(-k,A))}l.seed=_c;for(const S of[-m+.09,m-.09])He(l,b,-k+.05,k-.05,S-.02,S+.02,w+.66,w+.714);for(const S of[-k+.08,k-.08]){He(l,b,S-.02,S+.02,-m+.09,m-.09,w+.66,w+.714);for(const P of[-m+.09,m-.09])He(l,b,S-.025,S+.025,P-.025,P+.025,w,w+.714)}const M=(v.seats??6)/2;for(const S of[-1,1])for(let P=0;P<M;P++){const A=(P-(M-1)/2)*.6,E=T=>S*(m+.06+T),_=.24,G=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let T=1;T<G.length;T++){const[D,W]=G[T-1],[q,j]=G[T];l.seed=T2,z(y(A-_+.02,E(D),W),y(A+_-.02,E(D),W),y(A+_-.02,E(q),j),y(A-_+.02,E(q),j)),l.seed=_c;for(const R of[-_,_])Ut(l,y(A+R,E(D),W),y(A+R,E(q),j),.013)}l.seed=_c,Ut(l,y(A-_,E(.56),.95),y(A+_,E(.56),.95),.013);for(const T of[-_,_])Ut(l,y(A+T,E(.02),0),y(A+T,E(.03),.64),.014),Ut(l,y(A+T,E(.5),0),y(A+T,E(.4),.42),.014),Ut(l,y(A+T,E(0),.64),y(A+T,E(.5),.66),.018)}}else if(v.kind==="wrapped-parasol"){l.seed=ru,He(l,b,-.25,.25,-.25,.25,w,w+.09),He(l,b,-.21,.21,-.21,.21,w+.09,w+.14),l.seed=T2;const k=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],m=18,M=([S,P],A)=>Array.from({length:m+1},(E,_)=>{const G=_*2*Math.PI/m,T=P*(1+.1*Math.sin(G*5+A*.5)+.05*Math.sin(G*3-A));return y(Math.cos(G)*T,Math.sin(G)*T,S)});for(let S=1;S<k.length;S++){const P=M(k[S-1],S-1),A=M(k[S],S);for(let E=0;E<m;E++)z(P[E+1],P[E],A[E],A[E+1])}}else if(v.kind==="chiminea"){const k=v.at;l.seed=Ac,Q1(l,k,w,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=Gc;for(let A=0;A<3;A++){const E=A*2*Math.PI/3+.4;Ut(l,y(Math.cos(E)*.12,Math.sin(E)*.12,.25),y(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const m=Zc.find(A=>A.kind==="dining-set").at,M=Math.hypot(m[0]-k[0],m[1]-k[1]),S=[(m[0]-k[0])/M,(m[1]-k[1])/M],P=H0([k[0]+S[0]*.205,k[1]+S[1]*.205],[-S[1],S[0]]);Le(l,P,-.03,.03,on(0,w+.3,.2,.22,.09))}}const c=T0({key:"gateway-lime",surface:`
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
}`}),u=(v,b,w,y=!0)=>{if(!b.idx.length)return;const z=new Y0(b.build(),w);z.name="NP1-"+v,z.castShadow=y,z.receiveShadow=!0,o.add(z)};return u("paving",n,f,!1),u("soil",s,t.soilMound,!1),u("white",e,c),u("shutters",a,t.timberDark),u("doors",r,t.timberDark),u("glass",d,t.glass,!1),u("pieces",l,h),o}const qs=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],ma=(t,o)=>{const[e,n]=M0(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function hu(t){const o=[],e=t.edges.map((r,d)=>r.kind==="face"&&!t.openings.some(l=>l.edge===d)),n=e.length,s=e.findIndex((r,d)=>r&&!e[(d+n-1)%n]);let a=!1;for(let r=0;r<n;r++){const d=(s+r)%n;if(!e[d]){a=!1;continue}const{a:l,b:p}=pi(t,d);a||o.push([l]),o[o.length-1].push(p),a=!0}return o}const ni=.026,Ul=46,ws=Ul*ni/2;function du(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new _1(e);s.colorSpace=yi;const a=Gr(s,new P0(.95,.94,.89),"W1-letters"),r=[],d=[],l=[];let p=13.21,x=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(x+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[h,u]of[[0,1],[1,1],[0,0],[1,0]])r.push(...ye(Z0(p+(.5-h)*.079,.968,2.063+(u-.5)*.167))),d.push((x+h)*116/1536,u);const f=x*4;l.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,x++}const g=new qo;g.setAttribute("position",new Ae(r,3)),g.setAttribute("uv",new Ae(d,2)),g.setAttribute("aSeed",new Ae(new Array(r.length/3).fill(0),1)),g.setIndex(l),g.computeVertexNormals(),a.side=mo;const i=new Y0(g,a);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function fu(t,o,e,n){const s=e("ironBlack"),a=e("ironGreen");function r(p,x,g,i){const c=i/2;o("lanternPane",p-c*.82,p+c*.82,x-c*.82,x+c*.82,g,g+i*1.32);for(const h of[-1,1])for(const u of[-1,1]){const v=Z0(p+h*c*.78,x+u*c*.78,g),b=Z0(p+h*c,x+u*c,g+i*1.35);Ut(s,v,b,.01),Ut(s,b,Z0(p,x,g+i*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,x-c*.86,x+c*.86,g-.014,g+.014),o("ironBlack",p-c*1.15,p+c*1.15,x-c*1.15,x+c*1.15,g+i*1.31,g+i*1.36);const f=(h,u,v)=>ye(Z0(p+(h===0||h===3?-u:u),x+(h<2?-u:u),g+i*v));for(let h=0;h<4;h++){const u=(h+1)%4;s.quad(f(u,c*1.15,1.36),f(h,c*1.15,1.36),f(h,.018,1.86),f(u,.018,1.86))}Ut(s,Z0(p,x,g+i*1.72),Z0(p,x,g+i*2.07),.035,.012)}function d(p,x,g,i,c){const f=p-g/2,h=p+g/2;o("painted",f-.055,h+.055,x-.19,x+.08,i-.19,i),o("terracotta",f-.05,h+.05,x-.205,x+.12,i,i+.032),o("painted",f-.07,h+.07,x-.18,x+.08,c,c+.085),o("painted",f-.105,h+.105,x-.21,x+.04,c+.085,c+.14);const u=Math.round(g/.109);for(let v=0;v<=u;v++){const b=f+v*g/u;o("ironGreen",b-.009,b+.009,x-.169,x-.15,i+.03,c)}for(const v of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,h+.012,x-.178,x-.153,v,v+.021);for(const b of[f,h])o("ironGreen",b-.011,b+.011,x-.16,x+.06,v,v+.021)}}n.forEach(({s:p,face:x,width:g,sill:i,head:c},f)=>{if(f)for(const u of[-1,1]){const v=p+u*g*.25;o("timberBench",v-g*.245,v+g*.245,x+.077,x+.122,i,c);for(const b of[-1,1]){const w=v+b*(g*.25-.032);o("timberDark",w-.029,w+.029,x+.047,x+.079,i,c)}for(let b=i+.09;b<c-.05;b+=.055)o("timberDark",v-g*.25+.061,v+g*.25-.061,x+.064,x+.08,b,b+.043)}if(!f){o("timberBench",p-.405,p+.405,x+.092,x+.122,i,c),o("timber",p-.322,p+.322,x+.07,x+.092,i+.092,c-.1),o("timberBench",p-.295,p+.295,x+.062,x+.07,i+.123,c-.128);for(const v of[-1,1]){const b=p+v*.37;o("timberDark",b-.036,b+.036,x+.035,x+.1,i,c)}for(let v=0;v<48;v++){const b=p-.48+v*.02;o("painted",b,b+.02,x-.064,x+.014,i-.15-.045*Math.sin(Math.PI*(v%12)/12),i)}o("terracotta",p-.5,p+.5,x-.052,x+.119,i-.044,i+.011);for(const v of[-1,1]){const b=p+v*(g/2+.055);o("painted",b-.055,b+.055,x-.047,x+.02,i-.14,c+.043)}const u=[[p-ws,c]];for(let v=0;v<Ul;v++){const b=v*ni-ws,w=p+((v+1)*ni-ws),y=2.59+.122*Math.cos(5.1*b);u.push([p+b,y],[w,y]),o("painted",p+b,w,.804,1.32,y-.006,y+.065),o("coping",p+b,w,.846,.99,y-.043,y-.005)}u.push([p+ws,c]),Le(e("stucco"),Bs,.985,1.26,u);return}o("stucco",p-g/2,p+g/2,x,x+.047,i,i+.49),o("stucco",p-g/2,p+g/2,x,x+.047,c-.23,c),o("terracotta",p-g/2,p+g/2,x-.02,x+.06,i+.49,i+.515),o("stucco",p-g/2-.035,p+g/2+.035,x-.148,x+.005,0,i-.19),o("painted",p-g/2-.05,p+g/2+.05,x-.175,x-.14,0,.756),d(p,x,g,i,c),o("timberDark",p-.48,p+.48,x-.011,x+.025,4.18,5.54),d(p,x,.96,4.18,5.54);const h=p+.99;o("ironBlack",h-.05,h+.05,x-.045,x+.02,2.42,2.86),Ut(s,Z0(h,x,2.56),Z0(h,x-.45,2.56),.017);for(let u=0;u<22;u++){const v=b=>Z0(h,x-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Ut(s,v(u*.237),v((u+1)*.237),.008)}for(const u of[.093,.303]){const v=b=>Z0(h,x-u+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Ut(s,v(.3*b),v(.3*(b+1)),.006)}r(h,x-.44,2.565,.225)}),du(t,o);for(const[p,x,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,x,g-.032,g,3.52,3.6),o("stucco",p,x,g-.12,1.93,6.23,6.36),o("coping",p,x,g-.19,g-.12,6.29,6.36);const i=Math.ceil((x-p)/.166);for(let c=0;c<i;c++){const f=p+(c+.5)*(x-p)/i;Ut(e("roof"),Z0(f,g-.2,6.39),Z0(f,1.95,6.54),.083,.071,10)}}Ut(e("painted"),Z0(19.63,1.046,.59),Z0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Ut(a,Z0(19.63,1.046,p),Z0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const x=-1.93+p*.031,g=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,x,x+.031,1.97,g),o("painted",8.8,9.2,x,x+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ut(a,Z0(9.58,-1.88,1.05),Z0(9.58,-1.88,3.58),.057,.034,10),Ut(a,Z0(9.58,-1.88,1.05),Z0(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const x=-.905+p*.0314;o("steel",10.046,10.152,x,x+.006,.577,.581)}for(let p=0;p<3;p++)for(let x=0;x<2;x++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*x,-1.17+.11*x,.578,.581);function l(p,x,g,i,c,f){const h=(b,w)=>ye(Z0(b,w,Ma(b)+f)),u=[h(x,i),h(x,c),h(g,c),h(g,i)];e(p).quad(u[0],u[1],u[2],u[3]);const v=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const w=u[b],y=u[(b+1)%4];e(p).quad([w[0],w[1]-v,w[2]],[y[0],y[1]-v,y[2]],y,w)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)l("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,x,g,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=x-i/2,f=x+i/2,h=p-g/2,u=p+g/2;if(l("ironBlack",h,u,c,f,.003),l(p<15?"coping":"ironGreen",h+.012,u-.012,c+.012,f-.012,.005),p>15){for(let v=c+.025;v<f-.018;v+=.016)l("ironBlack",h+.018,u-.018,v,v+.005,.0065);if(p<29)for(let v=h+.025;v<u-.018;v+=.022)l("ironBlack",v,v+.004,c+.018,f-.018,.0075);for(const v of[-.019,.019])l("ironBlack",p-.01,p+.01,x+v-.015,x+v+.015,.009)}else l("ironBlack",p-.013,p+.013,x-.011,x+.011,.007)}}const E2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function uu(t,o){const e=new io;e.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new C0),n.get(f)}const a=(f,h,u)=>{const[v,b]=f===$r?Mi(h):de(f,h);return[v,u,b]},r=(f,h,u,v,b,w,y)=>{if(f==="coping"){So(s(f),[a(h,v,y),a(h,b,y),a(u,b,y),a(u,v,y)],y-w);return}const[z,k]=de((h+u)/2,(v+b)/2);w>0&&s(f).quad(a(h,v,w),a(u,v,w),a(u,b,w),a(h,b,w)),s(f).obox(z,k,Bs.ax,Bs.az,u-h,b-v,w,y)};function d(f,h,u,v=!0){const b=new Y0(h.build(),u);b.name=f,b.receiveShadow=!0,b.castShadow=v,e.add(b)}const l=new C0;for(let f=1;f<Ea.length;f++){const[h,u]=Ea[f-1],[v,b]=Ea[f],w=f===4?1.12:1.03;l.quad(a(h,-w,u),a(h,w,u),a(v,w,b),a(v,-w,b));for(const y of[-1,1]){if(y<0&&h===10.1)continue;const z=w*y,k=[a(h,z,0),a(v,z,0),a(v,z,b),a(h,z,u)];y<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const p=s("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),p.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function x(f,h,u,v){p.quad(a(f,h,0),a(f,u,0),a(f,u,v),a(f,h,v))}x(2,-1.03,1.03,.85),x(11.5,-1.12,-1.5,.57),x(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const h=f<0?-1.08:.99,u=h+.09,v=s("painted"),b=Ma(2)+.023,w=Ma(6.4)+.023;v.quad(a(2,h,b),a(2,u,b),a(6.4,u,w),a(6.4,h,w));for(const[y,z,k]of[[2,6.4,u],[6.4,2,h]])v.quad(a(y,k,0),a(z,k,0),a(z,k,Ma(z)+.023),a(y,k,Ma(y)+.023));v.quad(a(2,h,0),a(2,u,0),a(2,u,b),a(2,h,b)),v.quad(a(6.4,u,0),a(6.4,h,0),a(6.4,h,w),a(6.4,u,w))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(f,h,u,v)=>({left:de(f,h),right:de(f,u),base:0,top:v});sa(s("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),sa(s("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(f,h,u,v){const{s:b,face:w,width:y,sill:z,head:k}=E2[f],m=b-y/2,M=b+y/2,S=f===0?1.26:1.91;f===0?Le(s("stucco"),Bs,w,S,[[h,0],[u,0],[u,v],[b+ws,v],[b+ws,k],[M,k],[M,z],[m,z],[m,k],[b-ws,k],[b-ws,v],[h,v]]):Le(s("stucco"),Bs,w,S,[[h,0],[u,0],[u,v],[h,v]],[[[m,z],[M,z],[M,k],[m,k]]]),r("timberDark",m,M,w+.12,w+.18,z,k),f&&r("painted",h,u,w-.05,w,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new Y0(new bo(.48,1.05,vs.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(vs.x,vs.soil/2,vs.z),c.receiveShadow=!0,e.add(c),fu(e,r,s,E2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var h;f instanceof Y0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((h=f.material.map)==null||h.dispose(),f.material.dispose()))})};for(const[f,h]of n)d("W1-"+f,h,t[f]);return e}const Rs=.051;function pu(t){const o=new io;o.name="Eva-steps",o.position.set(Jo.ox,0,Jo.oz),o.rotation.y=Math.atan2(-Jo.az,Jo.ax);const e=new C0,n=new C0,[s,a]=fe.across;fe.risers.forEach((l,p)=>{const x=fe.risers[p+1]??fe.end,g=.5*(p+1)/fe.risers.length,i=g-Rs;e.box(l,0,s,x,i,a),n.box(l,i,s,l+Rs,g,a),n.quad([l+Rs,i,s],[l+Rs,g,s],[x,g,s],[x,i,s]),n.quad([x,i,a],[x,g,a],[l+Rs,g,a],[l+Rs,i,a]),n.quad([x,i,s],[x,g,s],[x,g,a],[x,i,a])});function r(l,p,x){const g=(h,u)=>e.vertex([h,u,l],[0,0,x],h,u),i=g(0,0),c=g(p,0),f=g(p,.5*p/fe.end);e.tri(i,x>0?c:f,x>0?f:c)}r(-.64,fe.end,-1),r(s,fe.risers[0],1);for(const[l,p]of[[-1.05,-.64],[a,1.05]])e.quad([fe.end,0,l],[fe.end,0,p],[fe.end,.5,p],[fe.end,.5,l]);const d=T0({key:"eva-stone",surface:`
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
}`});for(const l of[new Y0(e.build(),t.painted),new Y0(n.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const jr=$c.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),mu="elena-south-lawn-west-wall",Cs=(t,o)=>H0(t,[o[0]-t[0],o[1]-t[1]]),lr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function rs(t){return(o,e,n,s,a,r,d)=>{const[l,p]=at(t,(e+n)/2,(s+a)/2);o.obox(l,p,t.ax,t.az,Math.abs(n-e),Math.abs(a-s),r,d)}}function Ec(t,o,e,n){for(let s=1;s<o.length;s++){const a=o[s-1],r=o[s];rs(Cs(a,r))(t,-.012,lr(a,r)+.012,-e/2,e/2,0,n)}}function qc(t,o,e,n,s=!1,a=!1,r){const d=e/2,l=Math.min(.02,d*.68),p=o.map(([c,f])=>new Pe(c,f)),x=[],g=(c,f,h=0)=>{const u=[];r!==void 0&&(h=Math.max(h,r-n));const v=(b,w,y,z)=>u.push(t.vertex([c.x-f.y*b,w>0?w+h:0,c.y+f.x*b],[-f.y*y,z,f.x*y],b,w));v(-d,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const y=(b<0?w:5-w)*Math.PI/10;v(b*(d-l+l*Math.cos(y)),n-l+l*Math.sin(y),b*Math.cos(y),Math.sin(y))}v(d,0,1,0),x.push(u)},i=p.length;p.forEach((c,f)=>{const h=c.clone().sub(p[(f+i-1)%i]).normalize(),u=p[(f+1)%i].clone().sub(c).normalize();if(!s&&(f===0||f===i-1)){if(g(c,f===0?u:h,a&&f===0?ie:0),a&&f===0){const z=M0(se,c.x,c.y)[0],k=u.x*se.ax+u.y*se.az;g(c.clone().addScaledVector(u,(ko-z)/k),u,ie)}return}const v=Math.atan2(h.cross(u),h.dot(u));if(Math.abs(v)<.001){g(c,u);return}const b=d+.006,w=c.clone().addScaledVector(h,-b*Math.tan(Math.abs(v)/2)),y=w.clone().addScaledVector(new Pe(-h.y,h.x),Math.sign(v)*b);for(let z=0;z<=10;z++){const k=v*z/10,m=w.clone().rotateAround(y,k),M=a&&f===1?ie*M0(se,m.x,m.y)[0]/ko:0;g(m,new Pe(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),M)}}),s&&x.push(x[0]);for(let c=1;c<x.length;c++){const f=x[c-1],h=x[c];for(let u=1;u<f.length;u++)t.tri(f[u-1],f[u],h[u]),t.tri(f[u-1],h[u],h[u-1])}if(!s)for(const c of[x[0].slice().reverse(),x[x.length-1]]){const f=c.map(v=>t.pos.slice(v*3,v*3+3)),h=new tt().subVectors(new tt(...f[1]),new tt(...f[0])).cross(new tt().subVectors(new tt(...f[f.length-1]),new tt(...f[0]))).normalize(),u=f.map(v=>t.vertex(v,[h.x,h.y,h.z],0,v[1]));for(let v=2;v<u.length;v++)t.tri(u[0],u[v-1],u[v])}}function vu(t){const{s:o,o:e}=ms.lamp,n=(a,r)=>at(Je,o+a,e+r),s=(a,r,d=16,l=[0,0])=>{const p=r.map(([g,i])=>Array.from({length:d},(c,f)=>{const h=.081+(g-2.802)*.045/.333,u=(f+.5)*2*Math.PI/d,v=d===4?Math.SQRT2:1,[b,w]=n(i*v*Math.cos(u)+l[0]*h,i*v*Math.sin(u)+l[1]*h);return[b,g,w]})),x=(g,i)=>a.horizontal(p[g].map(([c,,f])=>[c,f]),r[g][0],i);x(0,!1);for(let g=1;g<p.length;g++)for(let i=0;i<d;i++){const c=(i+1)%d;a.quad(p[g-1][i],p[g][i],p[g][c],p[g-1][c])}x(p.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const r of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[a,r]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function gu(t,o,e,n,s){const a=new C0;for(const kt of jr)a.horizontal(kt,.098);const r=new Y0(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const d=new C0;for(const kt of $c.borders){const h0=kt.id==="cervantes-elena-lawn-1-curb",w0=h0?[jr[0][3],...kt.points]:kt.points;qc(d,w0,.106,.145,!1,h0)}const l=$c.regions.find(kt=>kt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const kt of ta.planters)qc(d,kt.ring,kt.wall,kt.height,!0);const p=H0(Ue.origin,Ue.along),x=Ue.steps[0],[g,i]=M0(se,...at(p,x.width/2+.07,x.back)),c=.235,f=(Ue.bed.height-c)*ko/ie;qc(d,[[5.02,.85],[f,.85],[g,.85],[g,i]].map(([kt,h0])=>at(se,kt,h0)),.14,c,!1,!0,Ue.bed.height);const u=new Y0(d.build(),o.lawnLime);u.name="elena-lawn-lime",u.receiveShadow=u.castShadow=!0,e.add(u);const v=(kt,h0,w0,Yt,Gt)=>{const S0=rs(kt),a0=h0-w0/2,Xt=h0+w0/2,v0=Math.sign(Gt);for(let t0=0;t0<10;t0++){const U=a0+w0*t0/10;S0(t.timberDark,U,U+w0/10-.004,Gt,Gt+v0*.033,.07,Yt)}for(const t0 of[a0-.09,Xt])S0(t.painted,t0,t0+.09,Gt,Gt+v0*.085,0,Yt+.12);S0(t.painted,a0-.1,Xt+.1,Gt,Gt+v0*.12,Yt,Yt+.12),S0(t.terra,a0-.04,Xt+.04,Gt,Gt+v0*.2,0,.1),S0(t.ironB,Xt-.17,Xt-.08,Gt+v0*.03,Gt+v0*.094,1,1.046)};for(const kt of mr.walls.filter(h0=>h0.id.startsWith("elena-south-")))for(let h0=1;h0<kt.points.length;h0++){const w0=kt.points[h0-1],Yt=kt.points[h0],Gt=Cs(w0,Yt),S0=lr(w0,Yt),a0=kt.thickness/2,Xt=rs(Gt),v0=kt.id==="elena-south-mouth-patio-wall"&&h0===1,t0=v0?.765:0,U=v0?.142:0;if(v0&&Xt(t.painted,0,S0,-a0,a0,0,U),Xt(t.painted,t0,S0,-a0,a0,U,kt.height),Xt(t.painted,t0-.025,S0+.025,-a0-.03,a0+.03,kt.height,kt.height+.065),v0){const rt=a0+.03;t.painted.horizontal([at(Gt,t0-.025,-rt),at(Gt,S0+.025,-rt),at(Gt,S0+.025,rt),at(Gt,t0-.025,rt)],kt.height,!1)}for(const rt of kt.doors){const[it]=M0(Gt,rt.at[0],rt.at[1]);it>0&&it<S0&&v(Gt,it,rt.width,rt.height,-a0)}for(const rt of ms.climbers.filter(it=>it.wall===kt.id&&it.segment===h0-1)){const it=rt.side==="west"?1:-1;s.push({p:at(Gt,rt.from,it*a0),q:at(Gt,rt.to,it*a0),n:[it*Gt.cx,it*Gt.cz],top:rt.height+.24,base:rt.height*.46})}if(kt.id===mu&&h0===1){const rt=ms.sign;[...rt.plaques].reverse().forEach((it,ht)=>{const[zt,st]=at(Gt,rt.from+rt.plaqueWidth/2+ht*(rt.plaqueWidth+rt.gap),-a0);n.push({x:zt,z:st,y:rt.y,nx:-Gt.cx,nz:-Gt.cz,text:it,w:rt.plaqueWidth,h:rt.plaqueHeight,darkTiles:!0})})}}for(const kt of ms.facade){const h0=rs(Cs(kt.face[0],kt.face[1]));for(const w0 of kt.boxes)h0(t.painted,w0.along[0],w0.along[1],-w0.out[1],-w0.out[0],w0.y[0],w0.y[1])}const b=ta.planters.find(kt=>kt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),vu(t);const{wall:w,pergola:y,steps:z}=qn,[k,m]=w.points,M=Cs(k,m);Ec(t.painted,w.points,w.thickness,w.height),Ec(t.painted,w.points,w.thickness+.05,.14),v(M,w.door.along,w.door.width,w.door.height,w.thickness/2);const[S,P]=y.points,A=Cs(S,P),E=lr(S,P),_=rs(A),G=y.depth/2,T=y.width/2;for(const kt of[0,E])_(t.ironG,kt-T/2,kt+T/2,-.05,.05,0,y.height),_(t.ironG,kt-T,kt+T,-.08,.08,0,.18),_(t.painted,kt-T,kt+T,-G,G,y.height-.1,y.height+.04);const D=new fs;D.moveTo(-.1,0),D.quadraticCurveTo(E/2,.36,E+.1,0),D.lineTo(E+.1,.13),D.quadraticCurveTo(E/2,.49,-.1,.13),D.closePath();const W=new Ls(D,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(A.az,A.ax));for(const kt of[-G,0,G-.094]){const h0=new Y0(W,o.painted),[w0,Yt]=at(A,0,kt);h0.position.set(w0,y.height,Yt),h0.castShadow=h0.receiveShadow=!0,e.add(h0)}for(let kt=0;kt<=12;kt++){const h0=kt/12,w0=y.height+.105+.18*(1-(2*h0-1)**2);_(t.timberDark,h0*E-.022,h0*E+.022,-G-.06,G+.06,w0,w0+.05)}const q=ya.planter,j=si;Ec(t.painted,[...j,j[0]],q.wall,q.height),t.coir.horizontal(j,q.height-.025);const R=rs(q1);R(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((kt,h0)=>{const w0=z.risers[h0+1]??z.end,Yt=Bn*(h0+1)/z.count;R(t.painted,kt,w0,-.41,.41,0,Yt),R(t.terra,kt+.065,w0,-.39,.39,Yt,Yt+.004)});const C=rs(Jo),V=Ln.gatewayAlong,O=Ln.opening/2,N=.51+Ln.height;for(const kt of[-1,1]){C(t.painted,V-.15,V+.15,kt*O,kt*(O+Ln.pierWidth),0,N);for(let h0=0;h0<=9;h0++){const w0=V-.95+h0*.09;C(t.ironG,w0-.01,w0+.01,kt*.816,kt*.842,.54,N-.08)}for(const h0 of[.54,.73,1.52,N-.3,N-.1])C(t.ironG,V-.97,V-.12,kt*.807,kt*.85,h0,h0+.03)}C(t.painted,V-.15,V+.15,-O-Ln.pierWidth,O+Ln.pierWidth,N,N+Ln.headHeight),C(t.painted,V-.2,V+.2,-O-.33,O+.33,N+Ln.headHeight,N+Ln.headHeight+.07);const $=ya.gateway,[B,H]=$.points,Y=Cs(B,H),ct=rs(Y),lt=Cs(ya.lane.from,ya.lane.to),Pt=-M0(lt,...B)[1]/(Y.ax*lt.cx+Y.az*lt.cz),[Ct,Nt]=$.opening.map(kt=>Pt+kt),r0=$.pier;ct(t.painted,0,Ct,-.125,.125,0,$.height),ct(t.painted,Nt,lr(B,H),-.125,.125,0,$.height);for(const kt of[Ct-r0.width,Nt])ct(t.painted,kt,kt+r0.width,-.37/2,r0.depth/2,0,r0.height);ct(t.painted,Ct,Nt,-.125,.125,$.height,r0.height),ct(t.painted,Ct-.46,Nt+.46,-.23,.23,r0.height,r0.height+.1);for(let kt=0;kt<14;kt++)ct(t.ironB,Nt-.042,Nt,.11+kt*.106,.126+kt*.106,.05,1.95);for(const kt of[.05,.88,1.92])ct(t.ironB,Nt-.046,Nt,.11,1.51,kt,kt+.04)}const si=[...ya.planter.ring,...qn.cap.ring.slice(1,-1).reverse()];function wu(t){const o=O0+.3,e=O0+P1+.12,n=na/2+.04;for(const{side:s,bays:a}of Na){const r=(d,l,p,x,g,i,c)=>{const[f,h]=at(y0,(l+p)/2,s*(x+g)/2);d.obox(f,h,y0.ax,y0.az,p-l,g-x,i,c),i>0&&d.horizontal(ke(y0,l,p,s*x,s*g),i,!1)};for(const d of a)r(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,Zn-.005,5.8),r(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,Zn);r(t.stucco,.003,1.02,o-.005,O0+1.005,Zn-.005,5.76),r(t.painted,-.32,.035,O0-.115,o+.018,0,.74),r(t.painted,-.33,.048,O0-.126,o+.028,.74,.776)}}const q2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Dc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],xu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:q2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:q2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Dc}],bu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function yu(t,o){const e=(n,[s,a])=>{const r=n.to[0]-n.from[0],d=n.to[1]-n.from[1],l=Math.hypot(r,d),p=((s-n.from[0])*r+(a-n.from[1])*d)/l;return p>-.05&&p<l+.05&&Math.abs((s-n.from[0])*d-(a-n.from[1])*r)/l<.12};return xu.find(n=>e(n,t)&&e(n,o))}function Mu(t,o,e,n){const s=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),a=[(e.to[0]-e.from[0])/s,(e.to[1]-e.from[1])/s],r=a[0]*o.d[0]+a[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=u=>d+(r?u:-u),p=(u,v,b)=>[o.p[0]+o.d[0]*u+o.n[0]*v,b,o.p[1]+o.d[1]*u+o.n[1]*v],x=(u,v,b,w,y,z,k)=>{const[m,,M]=p((v+b)/2,(w+y)/2,0);u.obox(m,M,o.d[0],o.d[1],Math.abs(b-v),Math.abs(y-w),z,k)},g=(u,v,b,w=[])=>{const y=u.vertexCount,z=[v,...w].flat(),k=[o.n[0],0,o.n[1]];for(const[M,S]of z)u.vertex(p(M,b,S),k,M,S);const m=M=>M.map(([S,P])=>new Pe(S,P));for(const[M,S,P]of _s.triangulateShape(m(v),w.map(m))){const[A,E,_]=[z[M],z[S],z[P]];(E[0]-A[0])*(_[1]-A[1])-(E[1]-A[1])*(_[0]-A[0])>0?u.tri(y+M,y+P,y+S):u.tri(y+M,y+S,y+P)}},i=u=>Math.min(.24,u*.16),c=(u,v=0)=>{const b=l(u.u),w=u.width/2+v,y=i(u.width),z=[[b-w,u.y],[b+w,u.y]];for(let k=0;k<=14;k++){const m=1-k/7;z.push([b+m*w,u.top+v-y*m*m])}return z},f=u=>l(u)>=0&&l(u)<o.len,h=e.openings.filter(u=>l(u.u)-u.width/2>0&&l(u.u)+u.width/2<o.len);g(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,h.map(u=>c(u)));for(const u of h){const v=c(u),b=l(u.u),w=u.width/2,y=i(u.width);v.forEach(([m,M],S)=>{const[P,A]=v[(S+1)%v.length],E=[p(m,0,M),p(P,0,A),p(P,-.17,A),p(m,-.17,M)];t.painted.quad(E[0],E[1],E[2],E[3]),t.painted.quad(E[3],E[2],E[1],E[0])}),g(u.kind==="window"?t.glass:t.timberDark,v,-.17+.01);const z=m=>u.top-y*((m-b)/w)**2,k=-.17+.02;if(u.kind==="window"){x(t.timberDark,b-.03,b+.03,k,k+.03,u.y,u.top-.01);for(const m of[.28,.54,.8])x(t.timberDark,b-w,b+w,k,k+.025,u.y+(u.top-u.y)*m,u.y+(u.top-u.y)*m+.03);for(const m of[-1,1])x(t.timberDark,b+m*(w+.02)-.02,b+m*(w+.02)+.02,0,.42,u.y+.02,u.top-y),x(t.timberDark,b+m*(w-.03)-.03,b+m*(w-.03)+.03,k,k+.04,u.y,u.top-y);x(t.timberDark,b-w-.05,b+w+.05,0,.09,u.y-.06,u.y)}else{const m=u.width>1.4?4:2,M=u.width/m;for(let S=0;S<m;S++){const P=b-w+S*M+.012,A=P+M-.024,E=Math.min(z(P),z(A))-.03;for(const[_,G]of[[P,P+.055],[A-.055,A]])x(t.timber,_,G,k,k+.04,u.y+.02,E);for(const _ of[u.y+.02,u.y+(E-u.y)*.46,E-.08])x(t.timber,P,A,k,k+.038,_,_+.08);if(u.kind==="door")for(const[_,G]of[[.12,.44],[.55,.94]])x(t.timber,P+.1,A-.1,k,k+.03,u.y+(E-u.y)*_,u.y+(E-u.y)*G);else for(let _=u.y+.13;_<E-.09;_+=.058)x(t.timber,P+.05,A-.05,k+.004,k+.03,_,_+.036)}u.y<.3&&x(t.timberDark,b+.03,b+.06,k+.04,k+.08,1.02,1.12),u.y<.3?x(t.terra,b-w,b+w,-.17,.02,0,u.y+.005):x(t.painted,b-w-.08,b+w+.08,0,.09,u.y-.07,u.y)}if(u.hood){const M=w+.3,S=Array.from({length:17},(P,A)=>{const E=2*A/16-1;return[b+E*M,u.top+.36-y*1.1*E*E]});for(let P=0;P<16;P++)for(const[A,E,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=S[P],[D,W]=S[P+1],q=j=>{t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])};q([p(G,A,T+E),p(D,A,W+E),p(D,A,W+_),p(G,A,T+_)]),q([p(G,0,T+_),p(D,0,W+_),p(D,A,W+_),p(G,A,T+_)]),q([p(G,0,T+E),p(D,0,W+E),p(D,A,W+E),p(G,A,T+E)])}}if(u.rail){const m=u.y,M=w+.12;x(t.painted,b-M,b+M,0,.24,m-.09,m),x(t.ironB,b-M,b+M,.2,.23,m+.93,m+.96);for(let S=b-M;S<=b+M+.01;S+=.115)x(t.ironB,S-.007,S+.007,.208,.222,m,m+.93);for(const S of[-1,1])x(t.ironB,b+S*M-.01,b+S*M+.01,0,.23,m+.93,m+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:u,to:v,top:b}=e.bay,[w,y]=[l(u),l(v)].sort((M,S)=>M-S),z=e.openings.find(M=>M.y<.3&&M.u>u&&M.u<v),k=[[w,0],[w,b],[y,b],[y,0]],m=c(z,.02).slice(2);g(t.stucco,[...k,[l(z.u)+z.width/2+.02,0],...m,[l(z.u)-z.width/2-.02,0]],.09);for(const M of[w,y])for(const S of[!1,!0]){const P=[p(M,0,0),p(M,.09,0),p(M,.09,b),p(M,0,b)];S&&P.reverse(),t.stucco.quad(P[0],P[1],P[2],P[3])}for(const[M,S,P]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])x(t.painted,w-M+.09,y+M-.09,0,M,b+S,b+P)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:u,to:v,floor:b,depth:w}=e.balcony,[y,z]=[l(u),l(v)].sort((T,D)=>T-D);x(t.timberDark,y,z,0,w,b-.1,b),x(t.painted,y-.04,z+.04,0,w+.05,b-.2,b-.1);const k=o.H-.42;for(const T of[y+.07,z-.07]){x(t.timberDark,T-.055,T+.055,w-.13,w-.02,b,k),Ut(t.timberDark,new tt(...p(T,.01,b-.95)),new tt(...p(T,w*.62,b-.2)),.05),x(t.timberDark,T-.03,T+.03,0,w-.1,b+.88,b+.94);for(let D=.1;D<w-.15;D+=.125)x(t.timberDark,T-.016,T+.016,D,D+.032,b,b+.88)}x(t.timberDark,y,z,w-.11,w-.04,b+.88,b+.94);for(let T=y+.17;T<z-.12;T+=.125)x(t.timberDark,T-.016,T+.016,w-.09,w-.058,b,b+.88);x(t.timberDark,y,z,w-.14,w,k,k+.14);const m=w+.3,M=k+.16,S=o.H+.02,P=Math.hypot(m,S-M),A=z-y+.3,E=[p(y-.15,m,M),p(z+.15,m,M)],_=[p(z+.15,0,S),p(y-.15,0,S)];t.roof.quadUV(E[1],E[0],_[1],_[0],[A,0],[0,0],[0,P],[A,P]),t.roof.quadUV(E[0],E[1],_[0],_[1],[0,0],[A,0],[A,P],[0,P]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(E[0]),G(E[1]),G(_[0]),G(_[1])),t.soffit.quad(G(_[1]),G(_[0]),G(E[1]),G(E[0])),x(t.eaveClay,y-.15,z+.15,m-.05,m+.03,M-.07,M+.05)}for(const[u,v]of e.lamps){if(!f(u))continue;const b=l(u);x(t.painted,b-.07,b+.07,0,.03,v-.02,v+.34),x(t.lantern,b-.055,b+.055,.04,.15,v+.03,v+.27);for(const z of[-1,1])for(const k of[.035,.145])x(t.painted,b+z*.06-.01,b+z*.06+.01,k,k+.018,v,v+.3);x(t.painted,b-.085,b+.085,.02,.18,v+.29,v+.33),x(t.painted,b-.075,b+.075,.025,.17,v-.02,v+.02);const[w,,y]=p(b,.1,0);n.push({x:w,y:v+.15,z:y,hanging:!1})}}function ku(t,o,e,n){const s=Math.min(1,o),a=new $e,r=new tt,d=new vr,l=new mn,p=new tt,x=new P0;function g(S,P,A,E,_,G){const T=G();for(let D=0;D<5;D++){const W=D%2?-1:1,q=A+(D<2?.38:D<4?.02:-.46),j=P+W*(D<2?1.25:D<4?.59:.13);d.set(q,j,W*I(G,.12,.56),"YXZ");const R=E*I(G,.82,1.12)*(D===4?.78:1);a.compose(S,l.setFromEuler(d),r.set(1.16*R,R,R)),x.setRGB(.044+T*.048,.116+T*.056,.027+T*.01),t.add(a,x.multiplyScalar(_*(.74+.13*D)*I(G,.84,1.14)))}}const i=s0(2459);for(const S of e.slice(-6,-4)){const P=S.getAttribute("position");for(let A=0;A<240*s;A++){p.fromBufferAttribute(P,Math.floor(i()*P.count));const[E,_]=M0(y0,p.x,p.z),G=p.y-W0;if(E>8.43||G<.62||Math.abs(_)<.57||Math.abs(_)>1.48)continue;const T=X0.smoothstep(G,.73,1.26),D=Math.atan2(p.x-y0.ox-y0.ax*8.25-y0.cx*Math.sign(_),p.z-y0.oz-y0.az*8.25-y0.cz*Math.sign(_));g(p,D,1.45-.77*T,I(i,.058,.093),.46+.84*T,i)}}const{from:c,to:f}=ao.lane,h=H0(c,[f[0]-c[0],f[1]-c[1]]),u=s0(2974),v=Math.atan2(-h.cx,-h.cz);for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),[E,_]=at(h,P,A);for(let G=0;G<9*s;G++){const T=.29+.345*((G*.618+u()*.23)%1),D=I(u,.105,.177)*(T>.56?.67:1),[W,q]=at(h,P+I(u,-.065,.065),A-D);n(E,Math.min(.32,T-.024),_,W,T,q,.004,.0015);const j=v+I(u,-.54,.54);g(p.set(W,T,q),j,1.88-1.78*T,I(u,.061,.087),.22+1.52*T,u),g(p.lerp(new tt(E,Math.min(.32,T-.024),_),.25),j+.68,1.34,.074,.23+.88*T,u)}}const b=s0(297419),[w,y]=at(h,19.85,1.04),z=Math.atan2(h.ax,h.az),k=new tt(w,.265,y);for(let S=0;S<Math.ceil(32*Math.sqrt(s));S++){const P=(S*.618+b()*.14)%1,A=.255+.338*P,E=I(b,.89,1.005),_=I(b,19.936,19.98)-.045*P*P,[G,T]=at(h,_,E);n(w,k.y,y,G,A,T,.005,.0017),g(p.set(G,A,T),z,1.46-.81*P,I(b,.071,.087),.67+.67*P,b),g(p.lerp(k,.32),v,1.26,.079,.53+.41*P,b)}const m=new tt,M=[[1.3,.84,1.03,.04],[2.2,1.13,.9,-.08],[4.7,1.39,.86,.09],[5.6,1.73,.72,.04],[6.5,1.05,1.09,-.06],[7.4,.77,.83,-.04]];for(const[S,P,A,E]of M){const[_,G]=at(De,S,1.09),T=.36+.18*(P-.4);n(_,.308,G,_,T,G,.034,.022);const D=[[-.195,.56,.204,.151,.14],[S===2.2?.016:.188,.59,S===2.2?.094:.197,.163,.148],[E,.58+(P-.58)*.5,.255,.172,(P-.58)*.5]];for(const[W,[q,j,R,C,V]]of D.entries()){const O=s0(280600+Math.round(S*10)*3+W),[N,$]=at(De,S+q,1.068);n(_,T,G,N,j,$,.017,.009);const B=new nn(1,1),H=B.getAttribute("position");for(let ct=0;ct<H.count;ct++){const lt=H.getX(ct),Pt=H.getY(ct),Ct=H.getZ(ct),Nt=1+.084*Math.sin(6*lt+5*Pt+3*Ct+S),[r0,kt]=at(De,S+q+R*lt*Nt+E*Pt*.35,1.068+C*Ct*Nt);H.setXYZ(ct,r0,j+V*Pt*Nt,kt)}B.computeVertexNormals(),e.push(B);const Y=Math.ceil((24+V*72)*Math.sqrt(s));for(let ct=0;ct<Y;ct++){const lt=3*Math.floor(O()*H.count/3);p.fromBufferAttribute(H,lt).lerp(m.fromBufferAttribute(H,lt+1),O()),p.lerp(m.fromBufferAttribute(H,lt+2),1-Math.sqrt(O()));const Pt=(p.y-j)/V,Ct=Math.atan2(p.x-N,p.z-$),Nt=I(O,.079,.113);g(p,Ct,1.33-.83*Pt,Nt,A*(.94+.39*Pt),O)}}}}function zu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density);function s(i,c,f,h){const u=c[0]-i[0],v=c[1]-i[1],b=c[2]-i[2],w=Math.hypot(u,v,b);if(w<1e-4)return;const y=Math.min(.25,f*.55/w),z=Math.min(.25,h*.55/w);e(i[0]-y*u,i[1]-y*v,i[2]-y*b,c[0]+z*u,c[1]+z*v,c[2]+z*b,f,h)}const a=vn.planting,r=Te.planting;g(jc(D2(vn.outline,-.07),2),vn.rise+.09,vn.rise+a.height,s0(31701),1),dl.forEach((i,c)=>g(jc(i,2),Qe+.13,Qe+r.height,s0(31690+c),0));const[d,l,p]=t.deckRow,x=[[d,p-.29],[d,p+.29],[l,p+.29],[l,p-.29]];g(jc(x,2),.09,.82,s0(31671),0,!0);function g(i,c,f,h,u,v=!1){const b=Pu(i,.17),w=b.length,y=9,z=.13,k=H=>{if(H>y-4){const ct=(H-y+4)*Math.PI/6;return[f-z+Math.sin(ct)*z,(1-Math.cos(ct))*z]}const Y=H/(y-3);return[c+(f-z-c)*Y,(u?.2:.13)*(1-X0.smoothstep(Y,0,.45))]},m=(H,Y)=>{const[ct,lt]=k(H),[Pt,Ct]=b[Y%w],[Nt,r0]=dr(b,Y%w),kt=.024*Math.sin(Pt*4.1+ct*3.4)+.02*Math.sin(Ct*6.3-ct*5)+.012*Math.sin((Pt+Ct)*13+ct*9);return new tt(Pt-Nt*(lt+kt),ct+(H?kt*.8:0),Ct-r0*(lt+kt))},M=[],S=(H,Y,ct)=>M.push(...H.toArray(),...Y.toArray(),...ct.toArray()),P=hr(b)>0;for(let H=0;H<y-1;H++)for(let Y=0;Y<w;Y++){const[ct,lt,Pt,Ct]=[m(H,Y),m(H,Y+1),m(H+1,Y+1),m(H+1,Y)];P?(S(ct,Pt,lt),S(ct,Ct,Pt)):(S(ct,lt,Pt),S(ct,Pt,Ct))}const A=b.map((H,Y)=>m(y-1,Y));for(const[H,Y,ct]of _s.triangulateShape(A.map(lt=>new Pe(lt.x,lt.z)),[]))(A[Y].z-A[H].z)*(A[ct].x-A[H].x)-(A[Y].x-A[H].x)*(A[ct].z-A[H].z)>0?S(A[H],A[Y],A[ct]):S(A[H],A[ct],A[Y]);const E=new qo;E.setAttribute("position",new Ae(M,3)),E.computeVertexNormals();const _=E.clone(),G=_.getAttribute("position"),T=_.getAttribute("normal");for(let H=0;H<G.count;H++)G.setXYZ(H,G.getX(H)-T.getX(H)*.03,G.getY(H)-T.getY(H)*.03,G.getZ(H)-T.getZ(H)*.03);t.cores.push(_);const D=new bn,W=new tt,q=new tt,j=new tt,R=new tt,C=new tt,V=new tt,O=new $e,N=new P0;for(let H=0;H<M.length;H+=9){D.a.fromArray(M,H),D.b.fromArray(M,H+3),D.c.fromArray(M,H+6),D.getNormal(W);const Y=Math.floor(D.getArea()*(v?180:u?640:720)*n+h());for(let ct=0;ct<Y;ct++){q.lerpVectors(D.a,D.b,h()).lerp(D.c,1-Math.sqrt(h())),j.set(0,1,0),Math.abs(W.y)>.9&&j.set(1,0,0),j.cross(W).normalize().applyAxisAngle(W,h()*Math.PI);const lt=X0.smoothstep(q.y,c+.15,f),Pt=h()<.1+.3*lt*(.4+W.y);N.setRGB(I(h,.045,.085),I(h,.13,.215),I(h,.03,.055)).multiplyScalar((.42+.42*lt+.12*u)*(.75+.5*Su(q))),Pt&&N.multiply(new P0(1.75,1.4,.95));for(const Ct of[-1,1]){R.copy(j).multiplyScalar(Ct).addScaledVector(W,I(h,.18,.75)),R.y+=I(h,-.45,.2)*(1-Math.abs(W.y)),R.normalize(),C.crossVectors(R,W).normalize().applyAxisAngle(R,I(h,-.6,.6)),O.makeBasis(C,R,V.crossVectors(C,R));const Nt=I(h,.045,.074)+I(h,.008,.032)*u;O.scale(V.set(Nt*1.15,Nt,Nt)).setPosition(q),t.hedge.add(O,N.clone().multiplyScalar(I(h,.8,1.2)))}}}for(let H=0;H<Math.abs(hr(b))*26*n;H++){const Y=Math.floor(h()*w),ct=m(y-1,Y),[lt,Pt]=dr(b,Y),Ct=I(h,-.05,.5),Nt=I(h,.03,.11);for(let r0=0;r0<5;r0++)o(t.hedge,ct.x-lt*Ct,ct.y+Nt*r0/5,ct.z-Pt*Ct,I(h,-.9,.9),r0*2.4+H,I(h,-.7,.7),I(h,.035,.06),new P0(.1,.2,.05).multiplyScalar(I(h,.6,1.1)))}const $=D2(b,-.22);for(let H=0;H<w;H+=2){const[Y,ct]=$[H],[lt,Pt]=b[(H+1)%w];e(Y+I(h,-.04,.04),c-.12,ct+I(h,-.04,.04),(Y+lt)/2,c+I(h,.1,.24),(ct+Pt)/2,I(h,.008,.017),.005)}if(v)return;const B=Math.round(hr(b)*(P?1:-1)*1.6);for(let H=0;H<B;H++){const Y=Math.floor(h()*w),ct=h()<.6,lt=m(ct?y-1:y-4,Y),[Pt,Ct]=dr(b,Y),Nt=ct?I(h,0,.35):-.03;for(let r0=0;r0<2;r0++)o(t.flower,lt.x-Pt*Nt,lt.y+(ct?.035:0),lt.z-Ct*Nt,I(h,-.5,.5)+(ct?-1.2:0),Math.atan2(Pt,Ct),h()*6,I(h,.045,.062),new P0(.68,.018,.022))}}{const i=s0(3167),c=Sr.find(S=>{const[P,A]=M0(S.frame,...Ua.at);return P>0&&P<S.length&&Math.abs(A)<.6}),[f]=M0(c.frame,...Ua.at),h=Ua.spread/2,u=(S,P,A)=>{const[E,_]=at(c.frame,Math.min(S,c.length-.05),-z1-Math.max(.15,P));return[E,A,_]},v=(S,P,A,E,_,G,T)=>{const D=[],W=Math.max(2,Math.round(G/.2));for(let q=0;q<W;q++){const j=E+I(i,-.3,.3),R=G/W;let C=S+Math.sin(j)*R;const V=Math.min(Qe+Ua.height,A+Math.cos(j)*R),O=X0.clamp(P+I(i,-.035,.035),.16,.32);Math.abs(C-f)>h&&(C=f+Math.sign(C-f)*h);const N=_*(1-.55*(q+1)/W),$=B=>Math.max(.003,B*(T?1.4:1.18));if(s(u(S,P,A),u(C,O,V),$(_*(1-.55*q/W)),$(N)),[S,P,A,E]=[C,O,V,j*.92],D.push([S,P,A]),T<3&&q&&i()<(T?.55:.7)&&v(S,P,A,E+(i()<.5?-1:1)*I(i,.5,1.15),N*.62,G*I(i,.35,.6),T+1),T>0&&A>Qe+1.7){const B=T===3?5:2;for(let H=0;H<B;H++){const Y=u(S+I(i,-.025,.025),P+I(i,0,.025),A+I(i,-.025,.025)),ct=i()*6,lt=i()*6,Pt=i()*6,Ct=I(i,.055,.09),Nt=new P0(I(i,.06,.12),I(i,.15,.24),I(i,.03,.06));H<Math.round(B*n)&&o(t.leaf,...Y,ct,lt,Pt,Ct,Nt)}}}return D},b=v(f,.2,Qe,-.12,.052,1.7,0);v(...b[2],.42,.036,2.3,1);const w=v(...b[4],-.55,.036,2.2,1),y=Ua.spread-(c.length-f),z=(S,P,A)=>u(f-y*S,A,Qe+P);let k=u(...w[4]),m=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([S,P],A)=>{const E=z(S,P,.28+.035*Math.sin(A*2)),_=.031-A*.003;if(s(k,E,m,_),k=E,m=_,A<6){let G=E;for(let T=1;T<=5;T++){const D=z(S+T*.044+I(i,-.036,.036),P+T*(.25-A*.025),I(i,.26,.34));if(s(G,D,.016-T*.002,.014-T*.002),G=D,T>=3)for(let W=0;W<8;W++)o(t.leaf,...G,i()*6,i()*6,i()*6,I(i,.055,.094),new P0(.07,I(i,.13,.22),.045))}}else for(let G=0;G<12;G++){const T=z(S+I(i,-.026,.026),P+I(i,-.038,.038),.3);o(t.bract,...T,i()*6,i()*6,i()*6,I(i,.05,.075),new P0(I(i,.33,.54),.014,.19))}})}}const Su=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),hr=t=>t.reduce((o,[e,n],s)=>{const[a,r]=t[(s+1)%t.length];return o+e*r-a*n},0)/2;function dr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[s,a]=t[(o+1)%t.length],r=Math.hypot(s-e,a-n)||1,d=hr(t)>0?1:-1;return[(a-n)/r*d,-(s-e)/r*d]}const D2=(t,o)=>t.map(([e,n],s)=>{const[a,r]=dr(t,s);return[e+a*o,n+r*o]});function jc(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,s],a)=>{const[r,d]=t[(a+1)%t.length],l=Math.min(.25,.14/Math.hypot(r-n,d-s));return[[n+(r-n)*l,s+(d-s)*l],[r+(n-r)*l,d+(s-d)*l]]});return t}function Pu(t,o){const e=t.map(([l,p],x)=>{const[g,i]=t[(x+1)%t.length];return Math.hypot(g-l,i-p)}),n=e.reduce((l,p)=>l+p,0),s=Math.round(n/o),a=[];let r=0,d=0;for(let l=0;l<s;l++){const p=l*n/s;for(;d+e[r]<p;)d+=e[r++];const x=(p-d)/e[r],[g,i]=t[r],[c,f]=t[(r+1)%t.length];a.push([g+(c-g)*x,i+(f-i)*x])}return a}const Ol=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Iu(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const d=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<d;p++)r.beginPath(),r.moveTo(p/d*512,0),r.lineTo(p/d*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let p=0;for(const x of t.split(" ")){const g=x.length*34;r.fillStyle="#14181e",r.fillRect(p,15,g,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(x,p+g/2,50,g-6),p+=g+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((x,g)=>{x!==" "&&(r.fillStyle="#181923",r.fillRect(g*p+1,0,p-2,s),r.fillStyle="#fffced",r.fillText(x,(g+.5)*p,s*.54,p-5))})}const l=new _1(a);return l.colorSpace=yi,l.anisotropy=4,l}function Hn(t,o=18){return new Fr(t.map(([e,n])=>new Pe(e,n)),o)}const ai=[-.57,-.834];function Au(t,o,e){const n=(i,c,f,h,...u)=>{const v=new io;v.name=i,v.position.set(c,Ti(c,f),f);for(const b of u)b.castShadow=b.receiveShadow=!0,v.add(b);o.add(v),e.push({x:c,z:f,r:h})},s=Ze.bollards.find(i=>i.id==="np-bollard-east"),a=Hn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),r=Hn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new Y0(a,t.ironGreen),new Y0(r,t.ceramicWhite));const l=Ol.find(i=>i.id==="o13"),p=new C0;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,f=Math.sin(c),h=-Math.cos(c);p.seed=i/27,p.obox(.22*f,.22*h,-h,f,.039,.028,i%9===0?-.015:.16,.747)}const x=Hn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),g=Hn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+ai[0],l.z+ai[1],.24,new Y0(p.build(),t.timberBench),new Y0(x,t.ironBlack),new Y0(g,t.steel))}function _u(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new C0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[l,p,x]of t){const g=x*Math.PI/180,i=Array.from({length:e},(c,f)=>{const h=2*Math.PI*f/e,u=Math.cos(h),v=Math.sin(h),b=u*l/1e3,w=v*l/1e3;return o.vertex([b,p/1e3,w],[u*Math.sin(g),Math.cos(g),v*Math.sin(g)],b,w)});for(let c=0;c<e;c++){const f=(c+1)%e;a.length?(o.tri(a[c],i[c],i[f]),o.tri(a[c],i[f],a[f])):o.tri(n,i[c],i[f])}a=i}for(let l=0;l<e;l++)o.tri(s,a[(l+1)%e],a[l]);const r=T0({key:"elena-lawn-cover",surface:`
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
}`}),d=new Y0(o.build(),r);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Gu(t,o){const e=(x,g,i=t.painted)=>{const c=Ze.furniture.find(h=>h.id===x),f=new Y0(g.build(),i);f.name=x+(i===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],As,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(x,g,i,c,f=!1){const h=i+c*.21;for(const u of[g-.21,g+.21]){for(const v of[h,i-c*.21])x.box(u-.015,0,v-.015,u+.015,v===h?.85:f?.62:.42,v+.015);f&&x.box(u-.02,.62,i-.23,u+.02,.66,i+.23)}x.box(g-.23,.42,i-.23,g+.23,.46,i+.23);for(let u=0;u<4;u++){const v=.515+.097*u;x.box(g-.225,v,h-.016,g+.225,v+.072,h+.016)}}const s=new C0,a=new C0;s.box(-.9,.725,-.45,.9,.755,.45);for(const x of[-1,1]){for(const g of[-.84,.84])s.box(g-.02,0,x*.39-.02,g+.02,.725,x*.39+.02);for(const g of[-.55,0,.55])n(s,g,x*.75,x)}n(a,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",a);const r=new C0,d=new C0;r.box(-.21,0,-.21,.21,.08,.21),r.box(-.023,.08,-.023,.023,2.76,.023),r.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let x=0;x<4;x++){const g=x*Math.PI/2,i=Math.cos(g),c=Math.sin(g),f=(h,u,v)=>[h*i-v*c,u,h*c+v*i];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",r);const p=T0({key:"np-patio-canvas",params:{side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,p)}function Tu(t,o){const e=new io;e.name="props";const n=[],s=[];for(const w of o.signs){const y=w.h??(w.text.length<=3?.18:.22),z=new gr(w.w,y),k=Gr(Iu(w.text,w.w,w.darkTiles),new P0(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),m=new Y0(z,k);m.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),m.lookAt(w.x+w.nx,w.y,w.z+w.nz),e.add(m)}const a=Hn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=Hn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=Hn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Hn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],x=Hn(p,32),g=x.getIndex().array,i=(p.length-1)*6,c=[],f=[];for(let w=0;w<g.length;w+=i){const y=w+i;c.push(...g.subarray(w,y-6)),f.push(...g.subarray(y-6,y))}x.setIndex(c.concat(f)),x.clearGroups(),x.addGroup(0,c.length,0),x.addGroup(c.length,f.length,1);const h=T0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${W0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${y0.ox},${y0.oz}), vec2(${y0.cx},${y0.cz})));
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
    }`}),u=(w,y,z,k,m="none",M=!1,S=0)=>{const P=S?new Y0(x,[h,t.soil]):new Y0(M?d:k?a:r,M?t.ceramicBlue:t.pot);S&&!k&&P.scale.set(.66,.64,.66),P.position.set(w,y+(S?.012*(k?1:.7):.03),z);const A=new Y0(l,S?h:t.pot);A.position.set(w,y,z),A.scale.setScalar(k?1:.7),A.receiveShadow=!0,e.add(A),P.rotation.y=w*3.1,P.castShadow=!0,P.receiveShadow=!0,e.add(P);const E=k?.5:M?.55:.31;n.push({x:w,y:y+E+(S&&k?.47-S*.055:k?.45:.26),z,r:S&&k?.46:k?.48:.28,n:k?520:180,flower:m,hall:!!S}),s.push({x:w,z,r:k?.38:.25})};for(const w of[-1,1]){const[y,z]=at(y0,8.25,w);u(y,W0,z,!0,"none",!1,w)}const v=new C0,b=new C0;for(const[w,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=at(y0,w,y),m=(M,S,P,A,E,_,G)=>{const[T,D]=at(y0,w+S,y+P);M.obox(T,D,y0.ax,y0.az,A,E,W0+_,W0+G)};m(v,0,0,.677,.395,0,.255),m(b,0,0,.636,.357,.255,.292);for(const M of[-1,1])m(v,M*.33,0,.04,.42,.255,.314),m(v,0,M*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),n.push({x:z,y:W0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[S,P]=at(y0,w+.24*M,y);n.push({x:S,y:W0+.81+M*.23+(y>0?.12:0),z:P,r:.34+.03*M,n:235,hall:!0})}}for(const w of[new Y0(v.build(),t.painted),new Y0(b.build(),t.soil)])w.castShadow=w.receiveShadow=!0,w.name="elena-hedge-bed",e.add(w);for(const[w,y,z]of[[1.78,-Me+.35,!0],[1.68,Me-.35,!0],[5.6,-Me+.3,!1]]){const[k,m]=at(Xe,w,y);u(k,ie,m,z,"none",!z)}for(const w of[-1,1]){const[y,z]=at(Re,Fo-1.72,w*.86);u(y,ie,z,!1,"red")}for(const[w,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(w,0,y,!1,"red");{const w=new C0,[y,z]=at(Xe,5.75,Me-.28),k=Xe.ax,m=Xe.az;for(let S=-2;S<=2;S++)w.obox(y+Xe.cx*S*.082,z+Xe.cz*S*.082,k,m,1.5,.074,.42,.46);for(const S of[.55,.67,.79])w.obox(y+Xe.cx*.17,z+Xe.cz*.17,k,m,1.5,.045,S,S+.105);for(const S of[-.65,.65])w.obox(y+k*S,z+m*S,k,m,.06,.4,0,.42),w.obox(y+k*S+Xe.cx*.17,z+m*S+Xe.cz*.17,k,m,.05,.05,.42,.9);const M=new Y0(w.build().translate(0,ie,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),s.push({x:y+k*.5,z:z+m*.5,r:.35},{x:y-k*.5,z:z-m*.5,r:.35})}return Gu(t,e),e.add(_u()),Au(t,e,s),{group:e,balls:n,obstacles:s}}class Io{constructor(o,e,n=!0){g0(this,"mats",[]);g0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new bi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function tr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),n.push(d/t+.5,l),s.push(0,0,1);const a=[];for(let d=1;d<o.length-1;d++)a.push(0,d,d+1);const r=new qo;return r.setAttribute("position",new Ae(e,3)),r.setAttribute("normal",new Ae(s,3)),r.setAttribute("uv",new Ae(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Wc(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[d,l]of e)n.push(d,l,-Math.abs(d)*o-l*l*.12),s.push(d/t+.5,l);const a=[];for(let d=1;d<e.length-1;d++)a.push(0,d,d+1);const r=new qo;return r.setAttribute("position",new Ae(n,3)),r.setAttribute("uv",new Ae(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function Rc(t=3){const o=[],e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let p=0;p<=6;p++){const x=(p/6-.5)*1.6,g=1-Math.abs(x)*.3,i=r+x*.55;l.push([Math.cos(i)*g,Math.sin(i)*g,.25+Math.abs(x)*.1])}for(const p of l)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<l.length-1;p++)n.push(d,d+p,d+p+1)}const s=new qo;return s.setAttribute("position",new Ae(o,3)),s.setAttribute("uv",new Ae(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Eu(t=22,o=.75){const e=[],n=[],s=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<t;l++){const p=(l/(t-1)-.5)*Math.PI*1.25,x=Math.sin(p),g=Math.cos(p),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,f=u=>-u*u*(.14+.04*Math.sin(4*l))*(.6+Math.abs(p)),h=4;for(let u=0;u<=h;u++){const v=u/h,b=v*i,w=[.003,.021,.018,.014,.004][u],y=x*b,z=.55+g*b,k=f(v)+Math.abs(x)*.05*v;e.push(y-g*w,z+x*w,k,y,z,k+w*.52,y+g*w,z-x*w,k-w*.15),n.push(0,v,.5,v,1,v)}for(let u=0;u<h;u++)for(let v=0;v<2;v++){const b=c+u*3+v;s.push(b,b+1,b+4,b,b+4,b+3)}}const d=new qo;return d.setAttribute("position",new Ae(e,3)),d.setAttribute("uv",new Ae(n,2)),d.setIndex(s),d.computeVertexNormals(),d}function qu(t=2.6,o=34){const e=[],n=[],s=[],a=p=>new tt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),r=p=>a(Math.min(1,p+.01)).sub(a(Math.max(0,p-.01))).normalize();{const x=e.length/3;for(let g=0;g<=14;g++){const i=g/14,c=a(i),f=.035*(1-i*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,i,.55,i)}for(let g=0;g<14;g++){const i=x+g*2;s.push(i,i+1,i+3,i,i+3,i+2)}}const d=new tt(0,1,0);for(let p=0;p<o;p++){const x=.1+p/o*.88,g=a(x),i=r(x);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,x*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),h=new tt(c*.78,.3-x*.35,0).addScaledVector(i,.5).normalize(),u=e.length/3,v=3;for(let b=0;b<=v;b++){const w=b/v,y=g.clone().addScaledVector(h,f*w).addScaledVector(d,-.22*f*w*w),z=.042*(1-w*.75);e.push(y.x-i.x*z,y.y-i.y*z,y.z-i.z*z,y.x+i.x*z,y.y+i.y*z+.004,y.z+i.z*z),n.push(0,w,1,w)}for(let b=0;b<v;b++){const w=u+b*2;s.push(w,w+1,w+3,w,w+3,w+2)}}}const l=new qo;return l.setAttribute("position",new Ae(e,3)),l.setAttribute("uv",new Ae(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Du(){const t=[],o=[],e=[],n=r=>new tt(.03*Math.sin(r*5),.1*r-.3*r*r,-.5*r),s=new tt(0,1,0);for(let r=0;r<6;r++){const d=r===5?.12:r%2?1:-1,l=n(.12+r*.176),p=new tt(d*.85,.12,r===5?-1:-.55).normalize(),x=.3-.012*r,g=new tt().crossVectors(p,s).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,f=l.clone().addScaledVector(p,x*c).addScaledVector(s,-.17*c*c),h=.098*(1-.45*Math.abs(c-.45));for(const u of[-1,1]){const v=g.clone().multiplyScalar(u).addScaledVector(p,.35).addScaledVector(s,-.22).normalize(),b=p.clone().multiplyScalar(h*.24),w=t.length/3,y=f.clone().addScaledVector(v,h*.5),z=f.clone().addScaledVector(v,h);for(const k of[f,y.clone().add(b),z,y.clone().sub(b)])t.push(k.x,k.y,k.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(w,w+1,w+2,w,w+2,w+3)}}}const a=new qo;return a.setAttribute("position",new Ae(t,3)),a.setAttribute("uv",new Ae(o,2)),a.setIndex(e),a.computeVertexNormals(),a}const Vs=new $e,_a=new mn,Ga=new vr,w1=new tt,$s=new tt;function A0(t,o,e,n,s,a,r,d,l){Ga.set(s,a,r,"YXZ"),_a.setFromEuler(Ga),w1.set(o,e,n),$s.set(d,d,d),Vs.compose(w1,_a,$s),t.add(Vs,l)}function U0(t,o=0){return o===1?new P0(I(t,.04,.075),I(t,.12,.2),I(t,.03,.055)):o===2?new P0(I(t,.09,.15),I(t,.18,.27),I(t,.045,.08)):new P0(I(t,.05,.11),I(t,.15,.27),I(t,.03,.065))}function jo(t){return new P0(I(t,.55,.78),I(t,.015,.05),I(t,.2,.36))}function ju(t,o,e,n,s=[]){const a=new io;a.name="foliage";const r=s0(20261212),d=new Io(tr(),t.leaves),l=new Io(tr(.55),t.leaves),p=new Io(tr(.7),t.leaves),x=new Io(Rc(3),t.bracts),g=new Io(Rc(5),t.bracts,!1),i=new Io(Eu(),t.fronds),c=new Io(qu(),t.fronds),f=new Io(Wc(.16),t.fronds),h=new Io(Du(),t.leaves),u=new Io(Wc(.05,.2),t.leaves,!1),v=[],b=[],w=new Io(Rc(3),t.bracts,!1),y=new Io(tr(.5),t.bark,!1),z=new Io(Wc(.035,.15),t.leaves,!0),k=s0(4242),m=new C0,M=[],S=[],P=[],A=[],E=[],_=[],G=Math.max(.3,e),T=(L,F,K,X,Z,et,Q,J,ut=M)=>{const nt=Math.hypot(X-L,Z-F,et-K),vt=new bo(J,Q,nt,7,1,!0);vt.translate(0,nt/2,0);const St=new tt(X-L,Z-F,et-K).normalize();vt.applyQuaternion(new mn().setFromUnitVectors(new tt(0,1,0),St)),vt.translate(L,F,K),ut.push(vt)},D=(L,F)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+F),W=(L,F,K,X,Z)=>{const et=new nn(X,X>.3?2:1),Q=et.getAttribute("position");for(let J=0;J<Q.count;J++){const ut=new tt().fromBufferAttribute(Q,J),nt=1+D(ut,L);Q.setXYZ(J,ut.x*nt,ut.y*nt*Z,ut.z*nt)}et.translate(L,F,K),v.push(et)},q=(L,F,K,X,Z,et,Q=d,J=.09,ut,nt=r)=>{W(L,F,K,X*.94,.85);const vt=Math.round(Z*G);for(let St=0;St<vt;St++){const yt=nt()*2-1,mt=nt()*Math.PI*2,ot=X*(.79+.14*Math.cbrt(nt())),gt=Math.sqrt(1-yt*yt)*Math.cos(mt),_t=Math.sqrt(1-yt*yt)*Math.sin(mt),It=L+gt*ot,dt=F+yt*ot*.85,At=K+_t*ot;if(!(dt<.02))if(ut&&nt()<ut.frac)A0(ut.sc,It,dt,At,nt()*6,nt()*6,nt()*6,ut.size*I(nt,.7,1.3),ut.col());else{const qt=Math.atan2(gt,_t);A0(Q,It,dt,At,Math.acos(Math.max(-1,Math.min(1,yt)))+I(nt,-.5,.5),qt+I(nt,-.6,.6),I(nt,-.6,.6),J*I(nt,.75,1.25),U0(nt,et))}}};for(const L of s){const F=L.hall?Ho([d.mats,d.cols,v]):void 0;q(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,d,.092,L.flower==="red"?{col:()=>new P0(.72,I(r,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),F==null||F()}const j=s0(2520),R=(L,F,K,X,Z,et,Q,J)=>{const ut=W0+(X+K)/2,[nt,vt]=at(y0,L,F),St=W0+K+.04;T(nt,W0+(L===8.25?.43:.28),vt,nt,St,vt,.029,.019);for(const It of[-1,1]){const[dt,At]=at(y0,L+Z*It*.45,F+et*It*.4);T(nt,St,vt,dt,ut,At,.017,.007)}const yt=new nn(1,4),mt=yt.getAttribute("position"),ot=It=>Math.sign(It)*Math.pow(Math.abs(It),L===8.25?.72:.51);for(let It=0;It<mt.count;It++){const dt=mt.getX(It),At=mt.getY(It),qt=mt.getZ(It),Bt=Math.sin(dt*7+At*6+qt*5+L*F),jt=L===8.25?1+.095*Bt+.075*Math.cos(10*qt-5*dt+F)+.08*At:1+.047*Bt,[Ft,Wt]=at(y0,L+ot(dt)*Z*jt,F+Q*At+ot(qt)*et*jt*(.94+.1*At));mt.setXYZ(It,Ft,ut+(ot(At)*jt+Q*qt*2)*(X-K)/2,Wt)}yt.computeVertexNormals(),v.push(yt);const gt=new tt,_t=new tt;for(let It=0;It<J*G;It++){const dt=Math.floor(j()*mt.count/3)*3;gt.fromBufferAttribute(mt,dt).lerp(_t.fromBufferAttribute(mt,dt+1),j()),gt.lerp(_t.fromBufferAttribute(mt,dt+2),j()**2);const At=Math.atan2(gt.x-nt,gt.z-vt)+I(j,-.85,.85),qt=Math.PI/2-(gt.y-ut)*1.8+I(j,-.7,.7),Bt=X0.smoothstep((gt.y-ut)/(X-K),.11,.46),jt=U0(j,1).multiplyScalar(I(j,.55,1.22)+(gt.y-ut)*.45);L===8.25&&jt.multiplyScalar(.57+.23*Bt),jt.multiply(new P0(.71+1.85*Bt,.77+1.21*Bt,.78+.24*Bt)),A0(d,gt.x,gt.y,gt.z,qt,At,j()*6.28,I(j,.055,It%9===0?.19:.12),jt)}};R(8.25,-1,.49,1.36,.41,.42,-.065,1450),R(8.25,1,.47,1.16,.42,.47,.087,1450),R(9.55,-.91,.34,1.22,.72,.31,-.02,1300),R(10.08,.92,.35,1.37,.73,.37,.02,1550),R(11.15,-.93,.35,1.36,.73,.3,.015,1300),R(11.55,.94,.35,1.48,.68,.36,-.03,1500),ku(l,G,v,T);const C=s0(2202),[V,O]=at(y0,9.66,-.94),N=W0+1.99,[$,B]=at(y0,9.636,-.93);T($,W0+.28,B,V,N,O,.055,.034);const H=new gr(1,1,1,9),Y=H.getAttribute("position");for(let L=0;L<Y.count;L++){const F=Math.floor(L/2)/9;Y.setXYZ(L,Y.getX(L)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}H.computeVertexNormals();const ct=new Io(H,t.fronds),lt=s0(2519);for(let L=0;L<86;L++){const F=L%5===0,K=F?I(lt,-1.65,-1.16):I(lt,-.41,.18),X=L*2.4,Z=I(lt,-.42,.42),et=F?I(lt,.39,.69):I(lt,.7,1.14),J=-(y0.cx*Math.sin(X)+y0.cz*Math.cos(X))*(.45*Math.cos(K)-.8*Math.sin(K)),ut=(Ce.hw-.97)/Math.max(.01,J);A0(ct,V,N,O,K,X,Z,Math.min(et,ut),U0(lt,2).multiplyScalar(I(lt,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[F,K]=at(y0,L<0?11.15:11.55,L*.94),X=W0+2.44;T(F,W0+.25,K,F,X,K,.046,.025);for(let Z=0;Z<8;Z++){const et=Z===0,Q=I(C,10,12.8),J=L*I(C,.23,1),ut=I(C,3.24,3.61),[nt,vt]=et?at(y0,L<0?10.48:11.06,L<0?-.17:.09):at(y0,Q,J),St=et?L<0?3.5:3.38:ut;T(F,X,K,nt,St,vt,.021,.006),q(nt,St,vt,I(C,.24,.43),240,2,d,.12,{col:()=>jo(C),frac:.027,sc:x,size:.054},C)}}const Pt=s0(2521);for(const L of[-1,1]){const[F,K]=at(y0,L<0?11.15:11.55,L*.94),[X,Z]=at(y0,L<0?10.35:10.83,L*.17),et=W0+2.75;T(F,W0+2.44,K,X,et,Z,.018,.009);for(let Q=0;Q<7;Q++){const J=.22+.13*Q,ut=[F+(X-F)*J,et-.31*(1-J),K+(Z-K)*J],nt=L<0?10.5:11,[vt,St]=at(y0,nt+I(Pt,-.32,.32),L*(.64-.79*J+I(Pt,-.14,.14))),yt=I(Pt,2.82,3.13);T(...ut,vt,yt,St,.008,.002);for(let mt=0;mt<56*G;mt++){const ot=I(Pt,.18,1);A0(d,ut[0]+ot*(vt-ut[0]),ut[1]+ot*(yt-ut[1]),ut[2]+ot*(St-ut[2]),I(Pt,.3,2.95),mt*2.4,Pt()*6.28,I(Pt,.068,.145),U0(Pt,2).multiplyScalar(I(Pt,.7,1.65)))}}}for(const L of[-1,1]){const F=so.a0+(L<0?1.7:1.1),[K,X]=at(y0,F,L*(so.path+.14)),Z=W0+.49;T(K,W0,X,K,Z,X,.032,.019);for(let et=0;et<5;et++){const[Q,J]=at(y0,F+I(C,-.35,.35),L*I(C,.5,1.02)),ut=Z+I(C,.08,L<0?.86:.49);T(K,Z,X,Q,ut,J,.014,.005),q(Q,ut,J,I(C,.18,.32),118,2,d,.115,void 0,C)}}const Ct=s0(3164),{from:Nt,to:r0}=ao.lane,kt=H0(r0,[r0[0]-Nt[0],r0[1]-Nt[1]]),h0=H0(Nt,[r0[0]-Nt[0],r0[1]-Nt[1]]),w0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Yt=[];for(const[L,[F,K,X,Z]]of w0.entries()){const[et,Q]=at(kt,-F,K),J=X+I(Ct,-.04,.04);T(et,0,Q,et,J,Q,.078,.055);const ut=L===1||L===3;if(ut){Yt.push(new tt(et,J,Q));const nt=new Li(.055,7,-Math.PI/2);M.push(nt.rotateX(-Math.PI/2).translate(et,J,Q))}for(let nt=0;nt<19;nt++){const vt=(nt<6?.15:.66)+Ct()*.61,St=Z*I(Ct,.64,1.04),yt=U0(Ct,2);ut&&yt.multiplyScalar(nt<6?.71:.52),A0(i,et,J,Q,-vt,2.4*nt+L,.19*Math.sin(3*L+nt),St,yt)}}const Gt=s0(28002967);for(const{x:L,y:F,z:K}of Yt){const X=Gt()*Math.PI*2;for(let Z=0;Z<24;Z++){const et=Z/23,Q=1.07+1.43*et+I(Gt,-.18,.18),J=X+2.4*Z+I(Gt,-.24,.24),ut=I(Gt,-.5,.5),nt=I(Gt,.33,.435),vt=U0(Gt,2).multiplyScalar(I(Gt,.37,.65));vt.r*=1+.37*et,A0(i,L,F,K,-Q,J,ut,nt,vt)}}for(const L of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[K,X]=at(De,F,L*.97);for(const Z of[-.23,0,.23])for(let et=0;et<32;et++){const Q=-I(Ct,.18,1.35),J=I(Ct,.25,.49),ut=U0(Ct,2).multiplyScalar(et%4?1:2.4);L>0&&A0(f,K+Z*De.ax,.313,X+Z*De.az,Q,2.4*et,0,J,ut)}}const S0=Ni.trees[0],[a0,Xt]=S0.point,v0=Ho([d.mats,d.cols,v]);q(a0,1.65,Xt,.65,820,1,d,.08),v0(),E.push({x:a0,z:Xt,r:.14});const t0=(L=!1)=>Ho([...[d,l,p,x,g,i,c,f,u,w,y,z].flatMap(F=>[F.mats,F.cols]),...L?[]:[E,_],v,b,M,P,A,m.idx]),U=H0(Ue.origin,Ue.along),rt=o.beds;let it=!1,ht=!1;for(let L=0;L<rt.length;L++){const F=rt[L];if(F.width<.3)continue;const[K,X]=M0(Je,F.x,F.z),Z=K>.7&&K<2.2&&X<0&&X>-1.55,[et,Q]=M0(y0,F.x,F.z),J=F.lane==="elena-north"&&(Math.abs(et+2.86)<.12&&Math.abs(Q)<2.42||F.nx<0&&Math.abs(F.s-23.85)<.1),[ut,nt]=M0(U,F.x,F.z),vt=F.lane==="cervantes"&&Math.abs(ut-.72)<.1&&Math.abs(nt+.6)<.1,St=F.lane==="cervantes"&&Math.abs(ut+1.08)<.1&&Math.abs(nt+.6)<.1,yt=Math.abs(X+1.643)<.04,mt=F.lane==="cervantes"&&Math.abs(K-1.44)<.04&&(yt||Math.abs(X+2.243)<.04),[ot,gt]=M0(se,F.x,F.z),_t=F.lane==="cervantes"&&ot>-6.71&&ot<-4.59&&Math.abs(gt-1.397)<.01;_t&&(it=!0);const It=F.lane==="cervantes"&&ot>-7.31&&ot<-3.98&&Math.abs(gt+1.403)<.01;It&&(ht=!0);const dt=_t||It?Ho([v,d.mats,d.cols,p.mats,p.cols,g.mats,g.cols,f.mats,f.cols]):mt?Ho([v,d.mats,d.cols,g.mats,g.cols]):vt||St?Ho([v,b,d.mats,d.cols,g.mats,g.cols]):J?t0(!0):F.lane==="cervantes"&&(Z||Uc(F.x,F.z))?t0():void 0,qt=F.lane==="cervantes"&&Math.abs(nt+.6)<.1&&ut>-1.8&&ut<-1.4?Ho([v,b,d.mats,d.cols,g.mats,g.cols]):void 0,Bt=rt[L-1];Bt&&Bt.lane===F.lane&&Math.hypot(Bt.x-F.x,Bt.z-F.z)<.9;const jt=Math.floor(F.s/6.5)+(F.nx>0?100:0),Ft=s0(jt*7919+F.lane.length*31)(),Wt=F.width;{const xt=Math.min(.42,Wt*.55),Rt=[new P0(.85,.8,.72),new P0(.75,.22,.42),new P0(.45,.3,.75),new P0(.9,.55,.08)][Math.floor(s0(jt*31+7)()*4)];Wt>.8&&L%3===1&&q(F.x,.45,F.z,Math.min(.5,Wt*.4),180,0,d,.08),q(F.x,.18,F.z,xt,150,0,d,.07,{col:()=>Rt.clone().multiplyScalar(I(r,.8,1.1)),frac:.16,sc:g,size:.026})}{const xt=F.lane==="garden"?W0:0,Rt=-F.nz,Zt=F.nx;if(L%2===0&&Wt>.35){const o0=new Xs(1,12,6,0,Math.PI*2,0,Math.PI/2);o0.scale(Math.min(.6,Wt*.6),.2+.06*k(),.45),o0.rotateY(Math.atan2(F.nx,F.nz)),o0.translate(F.x,xt+.08,F.z),b.push(o0);const Qt=s0(L*977+jt)();if(Qt<.5){const c0=Math.min(.62,Wt*.5)*I(k,.85,1.15);if(q(F.x,xt+.14+c0*.75,F.z,c0,560,0,d,.095,k()<.35?{col:()=>new P0(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,k),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const i0=s0(2461),b0=new tt(0,1,0);for(let j0=0;j0<Math.round(560*Math.sqrt(G));j0++){const _0=I(i0,-.63,1),N0=i0()*Math.PI*2,oe=Math.sqrt(1-_0*_0),re=new tt(oe*Math.cos(N0),_0,oe*Math.sin(N0)),J0=re.clone().multiplyScalar(.94*c0);J0.multiplyScalar(.94+D(J0,F.x));const ne=new tt(F.x+J0.x,xt+.14+c0*.75+.85*J0.y,F.z+J0.z);for(let Ie=0;Ie<4;Ie++){const Be=N0+2.4*Ie,ho=re.clone().add(new tt(.71*Math.cos(Be),I(i0,-.28,.68),.71*Math.sin(Be))).normalize();_a.setFromUnitVectors(b0,ho).multiply(new mn().setFromAxisAngle(b0,i0()*Math.PI)),$s.setScalar(I(i0,.082,.132)),l.add(Vs.compose(ne,_a,$s),U0(i0,1).multiplyScalar(I(i0,.72,1.62)))}}}}else if(Qt<.72){const c0=Qt>.56,i0=Math.round(120*G);for(let b0=0;b0<i0;b0++){const j0=k()*Math.PI*2,_0=Math.sqrt(k())*Math.min(.32,Wt*.4),N0=F.x+Math.cos(j0)*_0,oe=F.z+Math.sin(j0)*_0,re=I(k,.5,.9)*(1-_0*.8),J0=new P0(I(k,.12,.2),I(k,.2,.28),I(k,.12,.18));A0(z,N0,xt+.1,oe,I(k,-.35,.35)+(_0>.2?.2:0),k()*6.3,I(k,-.3,.3),re,J0),c0&&k()<.45&&A0(g,N0+I(k,-.03,.03),xt+.1+re*.95,oe+I(k,-.03,.03),k()*6,k()*6,k()*6,.022,new P0(I(k,.32,.42),I(k,.2,.26),I(k,.62,.78)))}}else{for(let i0=0;i0<16;i0++){const b0=i0/16*Math.PI*2+k()*.3,j0=i0<5?I(k,.15,.4):I(k,.6,1.15),_0=new P0(I(k,.17,.22),I(k,.26,.32),I(k,.22,.27));A0(f,F.x,xt+.16,F.z,-j0,b0,0,I(k,.75,1),_0)}E.push({x:F.x,z:F.z,r:.3})}}const n0=Math.round(I(k,2,6)*G);for(let o0=0;o0<n0;o0++){const Qt=Wt/2+.16+Math.pow(k(),2)*.4,c0=I(k,-.35,.35),i0=F.x-F.nx*Qt+Rt*c0,b0=F.z-F.nz*Qt+Zt*c0;k()<.7?A0(w,i0,xt+.004,b0,-Math.PI/2+I(k,-.2,.2),k()*6.3,0,I(k,.025,.04),jo(k)):A0(y,i0,xt+.006,b0,-Math.PI/2+I(k,-.25,.25),k()*6.3,0,I(k,.05,.08),new P0(I(k,.45,.6),I(k,.3,.4),I(k,.12,.18)))}}if(Ft<.2){const xt=.75+.35*s0(jt*13)(),Rt=new sn(.62,xt,Math.min(Wt,.95)*.9);Rt.lookAt(new tt(F.nx,0,F.nz)),Rt.translate(F.x,xt/2,F.z),v.push(Rt);const Zt=340;for(let n0=0;n0<Zt*G;n0++){const o0=r(),Qt=I(r,-.3,.3),c0=Math.min(Wt,.95)*.45,i0=o0<.35?I(r,-c0,c0):(o0<.7?-1:1)*(c0-.002),b0=F.x-F.nz*Qt+F.nx*i0,j0=F.z+F.nx*Qt+F.nz*i0,_0=o0<.35?xt-.002:I(r,.05,xt);A0(l,b0,_0,j0,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.065*I(r,.8,1.2),U0(r,1))}}else if(Ft<.62){if(L%2===0){const xt=Math.min(.55,Wt*.55),Rt=Ft<.52;q(F.x,xt*.95,F.z,xt,160,0,d,.07,Rt?{col:()=>new P0(I(r,.3,.4),I(r,.45,.55),I(r,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new P0(.75,I(r,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(Ft<.8){if(L%2===0){const xt=Math.round(16*G);for(let Rt=0;Rt<xt;Rt++){const Zt=r()*Math.PI*2,n0=I(r,.3,1.1);A0(p,F.x+I(r,-.2,.2),I(r,.05,.3),F.z+I(r,-.2,.2),-n0,Zt,0,I(r,.22,.38),U0(r,0))}}}else if(Ft<.88&&L%6===0&&Wt>.6){for(let xt=0;xt<3;xt++){const Rt=xt/3*Math.PI*2+r(),Zt=I(r,.38,.5);q(F.x+Math.cos(Rt)*.22,Zt*.95+I(r,0,.25),F.z+Math.sin(Rt)*.22,Zt,200,0,d,.075,{col:()=>new P0(.9,.86,.78),frac:.05,sc:g,size:.02})}E.push({x:F.x,z:F.z,r:.35})}else q(F.x,.18,F.z,.3,90,0,d,.07);if(qt){qt();const xt=s0(25392463),Rt=s0(24632539),Zt=(_0,N0,oe)=>{const[re,J0]=at(U,_0,N0);return new tt(re,oe,J0)},n0=new sn(2,2,2,12,9,6).toNonIndexed(),o0=n0.getAttribute("position"),Qt=new tt,c0=new tt;for(let _0=0;_0<o0.count;_0++){Qt.fromBufferAttribute(o0,_0),c0.copy(Qt).clampScalar(-.73,.73),Qt.sub(c0).setLength(.27).add(c0);const{x:N0,y:oe,z:re}=Qt,ne=.356+(1.125-.071*N0+.029*Math.sin(6*N0+2*re)+.015*Math.sin(13*N0-4*re)-.356)*(.5+.5*oe),Ie=X0.smoothstep(ne,.51,.67),Be=-.872+.153*re+Ie*(.061*re-.055+.013*Math.sin(8*N0+5*oe)),ho=Zt(-2.074+.49*N0+.008*Math.sin(5*oe+3*re),Be,ne);o0.setXYZ(_0,ho.x,ho.y,ho.z)}n0.computeVertexNormals(),v.push(n0);const i0=new bn,b0=new tt,j0=new tt;for(let _0=0;_0<o0.count;_0+=3){i0.setFromAttributeAndIndices(o0,_0,_0+1,_0+2).getNormal(b0);const oe=-(b0.x*U.cx+b0.z*U.cz)<-.65?530:2450,re=Math.floor(i0.getArea()*oe*Math.sqrt(G)+xt());for(let J0=0;J0<re;J0++){if(j0.lerpVectors(i0.a,i0.b,xt()).lerp(i0.c,1-Math.sqrt(xt())),j0.y<.54)continue;const ne=U0(xt,1).multiplyScalar(I(xt,.78,1.52)+.43*b0.y);ne.r*=1.45,ne.b*=.78;const Ie=I(xt,.038,.067)*X0.smoothstep(j0.y,.53,.613);A0(l,j0.x,j0.y,j0.z,I(xt,.25,2.7),xt()*6.28,xt()*6.28,Ie,ne)}}for(const _0 of[-1.76,-1.974,-2.21,-2.406]){const N0=Zt(_0,-.473,.369),oe=Zt(_0-.03,-.527,.908);T(N0.x,N0.y,N0.z,oe.x,oe.y,oe.z,.014,.008);for(let re=0;re<5;re++){const J0=Zt(_0+I(Rt,-.114,.106),I(Rt,-.639,-.412),I(Rt,1.102,1.316));T(oe.x,oe.y,oe.z,J0.x,J0.y,J0.z,.006,.002);for(let ne=0;ne<40*G;ne++)j0.lerpVectors(oe,J0,Math.sqrt(Rt())),A0(d,j0.x,j0.y,j0.z,I(Rt,.18,2.4),ne*2.4,Rt()*6.28,I(Rt,.045,.083),U0(Rt,2).multiplyScalar(I(Rt,.73,1.37)));if(re%2===0)for(let ne=0;ne<5;ne++)j0.lerpVectors(oe,J0,I(Rt,.91,1)),A0(g,j0.x,j0.y,j0.z,Rt()*3,ne*2.4,Rt()*6.28,I(Rt,.016,.026),new P0(.39,.51,.92))}}}if(dt==null||dt(),mt){const xt=s0(yt?22652539:25392265),Rt=new nn(1,3),Zt=Rt.getAttribute("position"),n0=N0=>Math.sign(N0)*Math.pow(Math.abs(N0),.69);for(let N0=0;N0<Zt.count;N0++){const oe=n0(Zt.getX(N0)),re=n0(Zt.getY(N0)),J0=n0(Zt.getZ(N0)),ne=.013*Math.sin(10*J0+4*oe)+.009*Math.cos(9*oe-3*J0),Ie=(yt?.248-.094*J0:.435-.047*J0)+ne,Be=yt?-.122+J0*.198:J0*.368,ho=yt?-.012:.096,[es,Rn]=at(Je,K+oe*((yt?.327:.389)+ne),X+Be);Zt.setXYZ(N0,es,ho+(.5+.5*re)*(Ie-ho),Rn)}Rt.computeVertexNormals(),v.push(Rt);const o0=new bn,Qt=new tt,c0=new tt,i0=new tt,b0=new tt,j0=new tt,_0=new $e;for(let N0=0;N0<Zt.count;N0+=3){o0.setFromAttributeAndIndices(Zt,N0,N0+1,N0+2).getNormal(Qt);const oe=-Qt.x*Je.ax-Qt.z*Je.az,re=Math.floor(2350*Math.sqrt(G)*o0.getArea()*Math.max(.12,oe,.88*Qt.y)+xt());for(let J0=0;J0<re;J0++){if(c0.lerpVectors(o0.a,o0.b,xt()).lerp(o0.c,1-Math.sqrt(xt())),c0.y<(yt?.124:.185))continue;i0.set(0,1,0),Math.abs(Qt.y)>.94&&i0.set(1,0,0),i0.cross(Qt).normalize().applyAxisAngle(Qt,xt()*6.28).addScaledVector(Qt,I(xt,.31,1.03)).normalize(),b0.crossVectors(i0,Qt).normalize().applyAxisAngle(i0,I(xt,-.68,.68)),_0.makeBasis(b0,i0,j0.crossVectors(b0,i0));const ne=U0(xt,2).multiplyScalar(I(xt,1.05,1.93)+.55*Math.max(0,Qt.y));ne.r*=1.38,ne.b*=.71;const[,Ie]=M0(Je,c0.x,c0.z),Be=Math.min(I(xt,.048,.076),.82*(-1.53-Ie));l.add(_0.scale(j0.set(1.18*Be,Be,Be)).setPosition(c0),ne)}}}}if(it){const L=s0(24632539),F=new sn(2,2,2,22,8,6).toNonIndexed(),K=F.getAttribute("position"),X=new tt,Z=new tt;for(let nt=0;nt<K.count;nt++){X.fromBufferAttribute(K,nt),Z.copy(X).clampScalar(-.73,.73),X.sub(Z).setLength(.27).add(Z);const{x:vt,y:St,z:yt}=X,ot=.36+(1.22-.032*vt+.047*Math.sin(6*vt+1.8*yt)+.026*Math.sin(14*vt-3*yt)-.36)*(.5+.5*St),gt=X0.smoothstep(ot,.515,.695),_t=1.172+.202*yt+gt*(.043*yt-.036+.018*Math.sin(9*vt+4*St)),[It,dt]=at(se,-5.55+1.285*vt,_t);K.setXYZ(nt,It,ot,dt)}F.computeVertexNormals(),v.push(F);const et=new bn,Q=new tt;for(let nt=0;nt<K.count;nt+=3){et.setFromAttributeAndIndices(K,nt,nt+1,nt+2).getNormal(Q);const St=-Q.x*se.cx-Q.z*se.cz<-.6?320:1900,yt=Math.floor(St*et.getArea()*Math.sqrt(G)+L());for(let mt=0;mt<yt;mt++){if(X.lerpVectors(et.a,et.b,L()).lerp(et.c,1-Math.sqrt(L())),X.y<.528)continue;const ot=U0(L,2).multiplyScalar(I(L,.63,1.31)+.26*Q.y);ot.b*=.76;const gt=I(L,.042,.074)*X0.smoothstep(X.y,.52,.61);A0(l,X.x,X.y,X.z,I(L,.24,2.58),L()*6.28,L()*6.28,gt,ot)}}const J=s0(28002463),ut=s0(24552463);for(const nt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[vt,St]=at(se,nt,1.56),[yt,mt]=at(se,nt+.026,1.48);T(vt,.364,St,yt,1.018,mt,.016,.009);for(let ot=0;ot<5;ot++){const[gt,_t]=at(se,nt+I(J,-.145,.114),I(J,1.34,1.56)),It=I(J,1.23,1.446);T(yt,1.018,mt,gt,It,_t,.006,.002);for(let dt=0;dt<Math.round(31*G);dt++){const At=Math.sqrt(ut());A0(d,yt+At*(gt-yt),1.018+At*(It-1.018),mt+At*(_t-mt),I(ut,.2,2.41),dt*2.4,ut()*6,I(ut,.041,.079),U0(ut,2))}if(ot===1||ot===4)for(let dt=0;dt<4;dt++)A0(g,gt,It,_t,J()*6,dt*2.4,J()*6,I(J,.014,.024),new P0(.37,.49,.85))}}}if(ht){const L=s0(24642265),F=s0(25392464),K=new sn(2,2,2,30,7,6).toNonIndexed(),X=K.getAttribute("position"),Z=new tt,et=new tt,Q=ot=>.438+.43*Math.exp(-(((ot+6.07)/.684)**2))+.391*Math.exp(-(((ot+4.61)/.505)**2))+.078*Math.sin(5*ot-1.58);for(let ot=0;ot<X.count;ot++){Z.fromBufferAttribute(X,ot),et.copy(Z).clampScalar(-.62,.62),Z.sub(et).setLength(.38).add(et);const{x:gt,y:_t,z:It}=Z,dt=-5.635+1.96*gt,At=Q(dt)+.041*Math.sin(8*dt+3*It)+.019*Math.cos(13*dt-7*It),qt=-.013+(.5+.5*_t)*(At+.013),Bt=-1.363+.294*It+.048*Math.sin(4*dt+_t)+.023*Math.sin(10*dt+4*_t)-.04*_t*_t,[jt,Ft]=at(se,dt,Bt);X.setXYZ(ot,jt,qt,Ft)}K.computeVertexNormals(),v.push(K);const J=new bn,ut=new tt,nt=new tt,vt=new tt,St=new tt,yt=new $e;for(let ot=0;ot<X.count;ot+=3){J.setFromAttributeAndIndices(X,ot,ot+1,ot+2).getNormal(ut);const gt=ut.x*se.cx+ut.z*se.cz,_t=1730*Math.max(.125,gt,.86*ut.y),It=Math.floor(J.getArea()*_t*Math.sqrt(G)+F());for(let dt=0;dt<It;dt++){if(Z.lerpVectors(J.a,J.b,F()).lerp(J.c,1-Math.sqrt(F())),Z.y<.128)continue;nt.set(0,1,0),Math.abs(ut.y)>.94&&nt.set(1,0,0),nt.cross(ut).normalize().applyAxisAngle(ut,F()*6.28).addScaledVector(ut,I(F,.29,1.19)).normalize(),vt.crossVectors(nt,ut).normalize().applyAxisAngle(nt,I(F,-.68,.68)),yt.makeBasis(vt,nt,St.crossVectors(vt,nt));const At=I(F,.056,.092),qt=U0(F,2).multiplyScalar(I(F,.85,1.57)+.43*ut.y);qt.b*=.81,l.add(yt.scale(St.set(1.18*At,At,At)).setPosition(Z),qt)}}const mt=s0(22652464);for(const ot of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[gt,_t]=at(se,ot,-1.402),[It,dt]=at(se,ot+.023,-1.264),At=.67*Q(ot);T(gt,-.012,_t,It,At,dt,.014,.008);for(let qt=0;qt<5;qt++){const Bt=ot+I(L,-.17,.16),[jt,Ft]=at(se,Bt,I(L,-1.325,-1.018)),Wt=Q(Bt)+I(L,.02,.168);T(It,At,dt,jt,Wt,Ft,.006,.002);for(let xt=0;xt<Math.round(24*G);xt++){const Rt=Math.sqrt(mt());A0(d,It+Rt*(jt-It),At+Rt*(Wt-At),dt+Rt*(Ft-dt),I(mt,.18,2.24),xt*2.4,mt()*6,I(mt,.046,.085),U0(mt,2).multiplyScalar(I(mt,.91,1.57)))}if(qt===1||qt===4)for(let xt=0;xt<5;xt++)A0(g,jt,Wt,Ft,L()*6,xt*2.4,L()*6,I(L,.014,.025),new P0(.75,I(L,.059,.153),.034))}}}const zt=(L,F=S,K=!1)=>{const X=new Ss(L.map(([St,yt,mt])=>{const[ot,gt]=at(y0,St,yt);return new tt(ot,mt,gt)})),Z=X.getLength(),et=L.length*(K?6:3),Q=K?32:10,J=new Ps(X,et,1,Q),ut=J.getAttribute("position"),nt=J.getAttribute("normal"),vt=new tt;for(let St=0;St<=et;St++){const yt=St/et;X.getPointAt(yt,vt);const mt=X.getUtoTmapping(yt,yt*Z)*(L.length-1),ot=Math.min(L.length-2,Math.floor(mt)),gt=X0.lerp(L[ot][3],L[ot+1][3],mt-ot);for(let _t=0;_t<=Q;_t++){const It=St*(Q+1)+_t,dt=2*Math.PI*_t/Q,At=K?.04*Math.sin(7*dt+4*yt+.32*Math.sin(18*yt))+.022*Math.cos(13*dt-5*yt)+.013*Math.sin(8*dt+61*yt):0,qt=gt*(1+.075*Math.sin(6*Math.PI*_t/Q+3*yt)+At);ut.setXYZ(It,vt.x+qt*nt.getX(It),vt.y+qt*nt.getY(It),vt.z+qt*nt.getZ(It))}}if(K){J.computeVertexNormals();for(let St=0;St<=et;St++){const yt=St*(Q+1);vt.fromBufferAttribute(nt,yt).add(new tt().fromBufferAttribute(nt,yt+Q)).normalize();for(const mt of[yt,yt+Q])nt.setXYZ(mt,vt.x,vt.y,vt.z)}}return F.push(J),X},st=[],Mt=L=>zt(L.map(([F,K,X,Z])=>{const[et,Q]=M0(y0,a0+F,Xt+K);return[et,Q,X,Z]}),st);Mt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Vt=[],Lt=(L,F,K,X)=>{const Z=new nn(1,1),et=Z.getAttribute("position");for(let Q=0;Q<et.count;Q++){const J=et.getX(Q),ut=et.getZ(Q),nt=et.getY(Q),vt=X*(1+.08*Math.sin(5*J+3*ut+12*L)+.06*Math.cos(6*ut-4*nt));et.setXYZ(Q,a0+L+J*vt,K+nt*vt*1.25,Xt+F+ut*vt)}Vt.push(Z),v.push(Z)};Lt(.013,.014,1.83,.175);const $t=s0(23422540);for(let L=0;L<7;L++){const F=L*2.4,K=Math.sin(F),X=Math.cos(F);L<3&&Mt([[0,.006,.228,.028],[K*.075,X*.075,.119,.026],[K*.125,X*.125,.067,.009]]);const Z=I($t,1.42,1.68);Mt([[.014,.01,1.01+L*.018,.033],[K*.148,X*.148,1.18+L*.024,.021],[K*.32,X*.32,Z,.008]]),Lt(K*.302,X*.302,Z+.106,.127+.01*Math.cos(3*F))}const Et=new nn(1,5).getAttribute("position");for(let L=0;L<Et.count;L++){const F=Et.getX(L),K=Et.getY(L),X=Et.getZ(L),Z=.475+.024*Math.sin(10*F+4*X)+.017*Math.cos(13*X-7*K)+.03*K;Et.setXYZ(L,a0+F*Z,1.71+K*Z*.91,Xt+X*Z)}const Jt=new bn,Kt=new tt,x0=new tt,e0=Math.min(1,Math.sqrt(.5/G)),Ht=new tt,u0=new tt;for(let L=0;L<Math.round(650*G);L++){const F=3*Math.floor($t()*Et.count/3);Ht.fromBufferAttribute(Et,F).lerp(u0.fromBufferAttribute(Et,F+1),$t()),Ht.lerp(u0.fromBufferAttribute(Et,F+2),1-Math.sqrt($t()));const K=Math.atan2(Ht.x-a0,Ht.z-Xt),X=Math.acos(X0.clamp((Ht.y-1.71)/.48,-1,1)),Z=Ht.clone().add(new tt(Ht.x-a0,Ht.y-1.71,Ht.z-Xt).normalize().multiplyScalar(I($t,.044,.103)));let et=1/0;for(const Q of Vt){const J=Q.getAttribute("position");for(let ut=0;ut<J.count;ut+=3){Jt.setFromAttributeAndIndices(J,ut,ut+1,ut+2).closestPointToPoint(Z,Kt);const nt=Kt.distanceToSquared(Z);nt<et&&(et=nt,x0.copy(Kt))}}Z.sub(x0).clampLength(0,.142).add(x0),T(x0.x,x0.y,x0.z,Z.x,Z.y,Z.z,.0035,.0016,st);for(let Q=0;Q<4;Q++){u0.lerpVectors(x0,Z,(Q+1)/4);const J=U0($t,2).multiplyScalar(I($t,.61,1.44));J.r*=1.38,A0(d,u0.x,u0.y,u0.z,X*.4+I($t,-1.02,1.02),K+I($t,-1.1,1.1),$t()*6.28,I($t,.056,.091)*e0,J)}}const q0=s0(268623);for(const[L,F,K,X]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Z,et]=at(h0,L,F);T(Z,0,et,Z,K,et,.018,.008,S),q(Z,K,et,X,155,1,l,.071,void 0,q0)}const k0=s0(268625);for(let L=0;L<12;L++){const[F,K]=at(h0,24.83+.2*L,I(k0,-1.24,-1.19));for(let X=0;X<24;X++){const Z=2.4*X+L,et=I(k0,-2.39,-1.68),Q=Math.sin(Z)*h0.cx+Math.cos(Z)*h0.cz,J=I(k0,.39,.53)*(1-.29*Math.max(0,Q)),ut=new P0(.24,.31,.088).multiplyScalar(I(k0,.65,1.36));A0(ct,F,.01,K,et,Z,I(k0,-.2,.2),J,ut)}}const K0=s0(2538);for(let L=0;L<22;L++){const F=2.45-L*.228,[K,X]=at(y0,-2.49+.01*F,F),Z=I(K0,.275,.33);T(K,0,X,K,Z,X,.022,.012,S);const et=l.mats.length;q(K,Z,X,.166,91,1,l,.061,void 0,K0);for(let ut=et;ut<l.mats.length;ut++){const nt=l.mats[ut].elements,St=X0.smoothstep(nt[13]+nt[5]-Z,.012,.14)*(.74+.26*Math.sin(21*(nt[12]-K)+1.9*L)),yt=l.cols[ut];yt.r+=.115*St,yt.g+=.064*St,yt.b+=.009*St}const[Q,J]=at(y0,-3.18+.01*F,F);T(Q,0,J,Q,.145,J,.014,.007,S),q(Q,I(K0,.135,.235),J,.17,48,1,d,.081,void 0,K0)}const F0=s0(22032),[d0,z0]=at(y0,-2.96,.36);for(let L=0;L<8;L++){const F=I(F0,-3.05,-2.82),K=.045+L*.084,[X,Z]=at(y0,F,K),et=I(F0,.68,.85)-.28*Math.abs(K-.38);T(d0,0,z0,X,et,Z,.017,.006,S);for(let Q=0;Q<3;Q++){const J=.33+Q*.23,[ut,nt]=at(y0,F+I(F0,-.055,.078),K+I(F0,-.045,.045)),vt=et*J+.105;T(d0+(X-d0)*J,et*J,z0+(Z-z0)*J,ut,vt,nt,.006,.002,S),q(ut,vt,nt,I(F0,.112,.156),52,Q===2?2:1,d,.084,void 0,K0)}}{((X,Z,et,Q,J)=>{for(let ut=0;ut<J*G;ut++){const nt=k()*Z,St=(k()<.5?-1:1)*(et-.03-Math.pow(k(),3)*.4),yt=X.ox+X.ax*nt+X.cx*St,mt=X.oz+X.az*nt+X.cz*St;k()<.62?A0(w,yt,Q+.006,mt,-Math.PI/2+I(k,-.45,.45),k()*6.3,I(k,-.3,.3),I(k,.04,.065),jo(k).multiplyScalar(I(k,.85,1.25))):A0(y,yt,Q+.012,mt,-Math.PI/2+I(k,-.6,.6),k()*6.3,I(k,-.6,.6),I(k,.07,.11),new P0(I(k,.42,.58),I(k,.28,.38),I(k,.1,.16)))}})(Xe,No,Me,ie,64);const F=s0(60613);((X,Z,et,Q,J,ut)=>{for(let nt=0;nt<ut;nt++){const vt=I(F,Z,et),yt=(nt%2===0?-1:1)*(Q-I(F,.28,.8)),mt=Math.round(I(F,7,15));for(let ot=0;ot<mt;ot++){const gt=Math.pow(F(),.7)*I(F,.16,.32),_t=F()*Math.PI*2,It=vt+Math.cos(_t)*gt*1.6,dt=Math.max(-Q+.22,Math.min(Q-.22,yt+Math.sin(_t)*gt)),At=X.ox+X.ax*It+X.cx*dt,qt=X.oz+X.az*It+X.cz*dt;if(F()<.72)A0(w,At,J+.006+ot*4e-4,qt,-Math.PI/2+I(F,-.3,.3),F()*6.3,I(F,-.25,.25),I(F,.075,.11),jo(F).multiplyScalar(I(F,1,1.3)));else{const jt=F()<.5?new P0(I(F,.5,.62),I(F,.33,.42),I(F,.1,.15)):new P0(I(F,.32,.42),I(F,.2,.26),I(F,.08,.12));A0(y,At,J+.02,qt,-Math.PI/2+I(F,-.7,.7),F()*6.3,I(F,-.9,.9),I(F,.11,.16),jt)}}}})(Xe,1,No-.3,Me,ie,3)}const E0=[];for(const L of o.climbers){const F=L.q[0]-L.p[0],K=L.q[1]-L.p[1],X=Math.hypot(F,K);if(X<1)continue;const Z=F/X,et=K/X,[Q,J]=Qo(...L.p),ut=Q>29&&Q<29.6&&J<-1.7&&J>-2.1,nt=L.p[0]===-184.28&&L.p[1]===9.32&&L.q[0]===-187.71&&L.q[1]===11.38;if(L.shadeHost){const dt=Ze.climbers.find(o0=>o0.id==="np-bougainvillea-3"),[At,qt]=dt.at,Bt=(o0,Qt,c0)=>new tt(At+Z*o0+L.n[0]*c0,Qt,qt+et*o0+L.n[1]*c0),jt=(o0,Qt,c0)=>T(o0.x,o0.y,o0.z,Qt.x,Qt.y,Qt.z,c0,.8*c0),Ft=s0(42205),Wt=s0(42204);let xt=Bt(0,As-.05,.08);const Rt=Bt(-.04,1.04,.41);jt(xt,Rt,.039),xt=Rt;const Zt=dt.from,n0=19;for(let o0=0;o0<=n0;o0++){const Qt=o0/n0,c0=Zt+Qt*(dt.height-Zt-.19),i0=Bt(.102*Math.sin(9*Qt),c0,.425+.028*Math.sin(19*Qt));jt(xt,i0,.037-.027*Qt),xt=i0;for(const b0 of[-1,1]){const j0=X0.smoothstep(c0,3.69,4.15),_0=b0<0?.52:.58,N0=X0.lerp(_0,dt.spread*.5-.11,j0),oe=I(Ft,-.12,.18),re=Bt(b0*I(Ft,.04,N0*.57),c0+oe,.49);jt(i0,re,.012);const J0=c0>3.7?.63:.23;for(let ne=0;ne<7;ne++){const Ie=Math.min(.14+j0*.15,dt.height-c0-.03),Be=Bt(b0*I(Ft,.02,N0),c0+I(Ft,-.21,Ie),I(Ft,.49,.8));jt(re,Be,.005);const ho=Ft()<J0;for(let es=0;es<Math.ceil(14*G);es++){const Rn=es%4===0?i0.clone().lerp(re,Wt()):re.clone().lerp(Be,Wt());A0(d,Rn.x,Rn.y,Rn.z,Wt()*6,es*2.4,Wt()*6,I(Wt,.082,.152),U0(Wt,1)),ho&&es%2===0&&(Rn.lerp(Be,I(Wt,.72,.97)),A0(x,Rn.x,Rn.y,Rn.z,Wt()*6,es*2.4,Wt()*6,I(Wt,.041,.069),jo(Wt)))}}}}}const vt=L.shadeHost||nt||Q>8&&Q<26.1&&Math.abs(J)<2.3||ut||L.hidden||ul(L.p,L.q)||Bl(L.p,L.q)==="traced"?t0():void 0,[St,yt]=M0(y0,...L.p),mt=Math.hypot(St+3.384,yt-2.459)<.05&&Math.abs(X-17.1)<.05&&Math.abs(L.top-1.95)<.01,[ot,gt]=M0(Je,...L.p),_t=Math.abs(ot-1.205)<.02&&Math.abs(gt+1.261)<.02,It=Math.max(1,Math.floor(X/3.2));for(let dt=0;dt<It;dt++){if(r()>.8&&L.base===void 0)continue;const At=(dt+.5)*(X/It)+(L.base===void 0?I(r,-.6,.6):0),qt=L.base===void 0?I(r,1.4,2.6):X,Bt=L.p[0]+Z*(L.stemAt??At)+L.n[0]*.12,jt=L.p[1]+et*(L.stemAt??At)+L.n[1]*.12;if(n(Bt,jt,.05))continue;const Ft=mt&&dt===0?t0():void 0,Wt=0;T(Bt-L.n[0]*.06,Wt,jt-L.n[1]*.06,Bt-L.n[0]*.04,L.top*.7,jt-L.n[1]*.04,.045,.028);for(let Rt=0;Rt<2;Rt++){const Zt=I(r,-.5,.5);r(),T(Bt-L.n[0]*.04,L.top*.45,jt-L.n[1]*.04,Bt+Z*Zt-L.n[0]*.03,L.top-I(r,.3,.6),jt+et*Zt-L.n[1]*.03,.018,.01)}const xt=Math.round(qt*62*G);for(let Rt=0;Rt<xt;Rt++){const Zt=I(r,-.5,.5)*qt,n0=Math.pow(r(),.7),o0=L.top+.2-n0*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(Zt*1.4));if(o0<.25)continue;const Qt=.08+I(r,0,.3)*(1-n0*.6)+(o0>L.top-.25?I(r,-.35,.05):0),c0=I(r,.14,.26),i0=r(),b0=Math.round(I(r,14,26)),j0=jo(r);i0<.25&&j0.setRGB(I(r,.42,.55),I(r,.01,.03),I(r,.08,.14));for(let _0=0;_0<b0+14;_0++){const N0=I(r,-1,1)*c0,oe=I(r,-1,.6)*c0,re=I(r,-.4,1)*c0,J0=L.p[0]+Z*(At+Zt+N0)+L.n[0]*(Qt+re),ne=o0+oe,Ie=L.p[1]+et*(At+Zt+N0)+L.n[1]*(Qt+re);if(ne<.15||n(J0,Ie,-.05)&&ne<2)continue;const Be=_t&&M0(Je,J0,Ie)[0]<1.99?Ho([d.mats,d.cols,x.mats,x.cols]):void 0;if(_0<b0){const ho=j0.clone().multiplyScalar(I(r,.8,1.15));A0(x,J0,ne,Ie,r()*6,r()*6,r()*6,I(r,.045,.07),ho)}else A0(d,J0,ne,Ie,r()*6,r()*6,r()*6,I(r,.08,.12),U0(r,1));Be==null||Be()}}for(const Rt of[1.2,2,2.8]){if(L.base!==void 0||Rt>L.top-.15||Rt<Wt+.3)continue;const Zt=L.p[0]+Z*At+L.n[0]*.035,n0=L.p[1]+et*At+L.n[1]*.035,[o0,Qt]=M0(h0,Zt,n0),c0=Math.abs(Z*h0.ax+et*h0.az)*(qt/2+.2);Qt>1.5&&Qt<2.6&&o0+c0>26.8&&o0-c0<31.1||m.obox(Zt,n0,Z,et,qt+.4,.008,Rt-.004,Rt+.004)}Ft==null||Ft(),_.push({x:Bt,z:jt,kind:"cicada"})}if(mt){const dt=s0(2203),At=s0(22033),qt=(Bt,jt,Ft=!1)=>{const Wt=zt(Bt.map(([xt,Rt],Zt)=>{const[n0,o0]=M0(y0,L.p[0]+Z*xt+L.n[0]*.094,L.p[1]+et*xt+L.n[1]*.094);return[n0,o0,Rt,jt*.77**Zt]}));for(let xt=1;xt<Bt.length;xt++)if(!(Bt[xt][1]<.9))for(let Rt=0;Rt<4;Rt++){const Zt=Wt.getPoint((xt-1+(Rt+.85)/4)/(Bt.length-1)),n0=(Rt%2?-1:1)*I(At,.065,.19),o0=I(At,.032,.125),Qt=Zt.clone().add(new tt(Z*n0+L.n[0]*o0,I(At,-.14,.09),et*n0+L.n[1]*o0));T(Zt.x,Zt.y,Zt.z,Qt.x,Qt.y,Qt.z,.004,.0015,S);for(let c0=0;c0<Math.round(17*G);c0++){const{x:i0,y:b0,z:j0}=Zt.clone().lerp(Qt,dt());Ft&&c0%5===0&&A0(x,i0,b0,j0,dt()*6,dt()*6,dt()*6,.063,jo(dt)),A0(d,i0,b0,j0,I(dt,.2,2.9),dt()*6.28,dt()*6.28,I(dt,.082,.153),U0(dt,1).multiplyScalar(I(dt,.4,.95)))}}};qt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),qt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),qt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),qt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),qt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),qt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),qt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),qt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),qt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),qt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),qt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(vt==null||vt(),nt)for(const dt of[1,-1]){const At=dt<0,qt=At?"np-bougainvillea-1":"np-bougainvillea-2",Bt=Ze.climbers.find(Qt=>Qt.id===qt),[jt,Ft]=Bt.at,Wt=s0(Un(qt)),xt=s0(Un(qt+"-leaves")),Rt=(Qt,c0,i0)=>new tt(jt+Z*dt*Qt+L.n[0]*i0,c0,Ft+et*dt*Qt+L.n[1]*i0),Zt=(Qt,c0,i0)=>T(Qt.x,Qt.y,Qt.z,c0.x,c0.y,c0.z,i0,.78*i0);let n0=Rt(0,ro-.04,.108);const o0=22;for(let Qt=0;Qt<o0;Qt++){const c0=.58+(Bt.height-.72)*Qt/(o0-1);if(c0<ro+.32)continue;const i0=c0>2.67&&c0<3.98,b0=i0?(At?.024:-.114)+.018*Math.sin(Qt*1.44):.095+.05*Math.sin(Qt*.81),j0=Rt(b0,c0,.12+.02*Math.cos(Qt));if(Zt(n0,j0,.038-.025*Qt/o0),n0=j0,i0){E0.push({joint:j0,side:dt,node:Rt});continue}const _0=c0>3.98,N0=_0?At?.98:.85:.52,oe=Rt(I(Wt,.08,N0*.67),c0+.05,_0?.35:.28);Zt(j0,oe,.011);const re=c0>(At?3.9:3.1)||c0>1.7&&Wt()<.19;for(let J0=0;J0<(_0?28:14);J0++){const ne=Rt(I(Wt,.03,N0),c0+I(Wt,-.17,_0?.23:.14),_0?I(Wt,.46,.82):I(Wt,.32,.67));Zt(oe,ne,.004);for(let Ie=0;Ie<Math.ceil(10*G);Ie++){const Be=oe.clone().lerp(ne,xt());if(A0(d,Be.x,Be.y,Be.z,xt()*6,xt()*6,xt()*6,I(xt,.075,.124),U0(xt,1)),re&&Ie%2===0){const ho=oe.clone().lerp(ne,I(xt,.72,1));A0(x,ho.x,ho.y,ho.z,xt()*6,xt()*6,xt()*6,I(xt,.044,.061),jo(xt))}}}}}}const m0=(L,F,K,X,Z)=>{const et=L===-168.46&&F===11.7&&!Pr(L,F);if(!et&&n(L,F,.3))return;const Q=s0(Math.round(L*1009+F*1709)),J=s0(Math.round(F*1777+L*379)),ut=new tt(L+I(Q,-.14,.14),K*.49,F+I(Q,-.14,.14)),nt=L===-193.2&&F===20.6?ro-.04:et?-.02:0;T(L,nt,F,ut.x,ut.y,ut.z,.16,.11);const vt=Z?6:5;for(let St=0;St<=vt;St++){const yt=St*2*Math.PI/vt+I(Q,-.25,.25),mt=St===vt?0:X*I(Q,.36,.52),ot=new tt(L+Math.cos(yt)*mt,K*(St===vt?.87:I(Q,.65,.78)),F+Math.sin(yt)*mt);et&&(ot.y=4.56+.42*(ot.y-4.56)),T(ut.x,ut.y,ut.z,ot.x,ot.y,ot.z,.084,.043);for(let gt=0;gt<6;gt++){const _t=yt+gt*2.4,It=X*I(Q,.11,.27),dt=ot.clone().add(new tt(It*Math.cos(_t),X*I(Q,-.025,.21),It*Math.sin(_t)));T(ot.x,ot.y,ot.z,dt.x,dt.y,dt.z,.034,.012);const At=X*I(Q,.14,.21);W(dt.x,dt.y,dt.z,At*(et?.68:.82),et?.71:.84);for(let qt=0;qt<18;qt++){const Bt=qt*2.4+_t,jt=(qt+.5)/9-1,Ft=Math.sqrt(1-jt*jt),Wt=new tt(Math.cos(Bt)*Ft,jt*.84,Math.sin(Bt)*Ft).multiplyScalar(At),xt=dt.clone().addScaledVector(Wt,.53),Rt=dt.clone().add(Wt);et&&(Rt.y-=.19*Ft*Ft),T(dt.x,dt.y,dt.z,Rt.x,Rt.y,Rt.z,.011,.004);for(let Zt=0;Zt<Math.ceil(6+6*G);Zt++){const n0=Rt.clone().lerp(xt,J()*.42);A0(d,n0.x,n0.y,n0.z,I(J,.55,2.25),Math.PI/2-Bt+I(J,-1.35,1.35),I(J,-.75,.75),I(J,.1,.18),et?U0(J,2).multiplyScalar(1.28):U0(J,gt%3===0?2:0))}}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},L0=(L,F,K,X,Z)=>{const et=s0(Math.round(L*1009+F*1709)),Q=s0(Math.round(F*1777+L*379)),J=(mt,ot,gt,_t)=>T(mt.x,mt.y,mt.z,ot.x,ot.y,ot.z,gt,_t,S),ut=new tt(L,0,F),nt=new tt(L+Z[0],K*.4,F+Z[1]),vt=ut.clone().lerp(nt,.5).add(new tt(-Z[0]*.12,0,-Z[1]*.12));J(ut,vt,.17,.145),J(vt,nt,.145,.125);const St=(mt,ot,gt,_t,It)=>{const dt=U0(Q,It?0:2).multiplyScalar(1.4);A0(h,mt.x,mt.y,mt.z,gt,ot,I(Q,-.45,.45),_t*I(Q,.85,1.25),dt)},yt=7;for(let mt=0;mt<yt;mt++){const ot=mt===yt-1,gt=mt*2*Math.PI/(yt-1)+I(et,-.25,.25),_t=(At,qt,Bt=gt)=>new tt(nt.x+Math.cos(Bt)*At*X,qt*K,nt.z+Math.sin(Bt)*At*X),It=_t(ot?.05:.2,I(et,.56,.61)),dt=_t(ot?.1:I(et,.42,.5),I(et,.72,.8));J(nt,It,.082,.056),J(It,dt,.056,.032);for(let At=0;At<7;At++){const qt=gt+(ot?At*.9:(At-3)*.23)+I(et,-.1,.1),Bt=ot?I(et,.12,.4):At%2?I(et,.52,.72):I(et,.74,.93),jt=_t(Bt,.97-.4*Bt*Bt+I(et,-.07,.06),qt),Ft=It.clone().lerp(dt,I(et,.45,1)),Wt=Ft.clone().lerp(jt,.55).add(new tt(0,.05*K,0));J(Ft,Wt,.024,.015),J(Wt,jt,.015,.006);const xt=Math.ceil(10+8*G);for(let Rt=0;Rt<xt;Rt++){const Zt=Math.sqrt((Rt+.5)/xt),n0=Zt<.5?Ft.clone().lerp(Wt,Zt*2):Wt.clone().lerp(jt,Zt*2-1);St(n0,-Math.PI/2-qt+I(Q,-1.5,1.5)*(1.25-.6*Zt),I(Q,-.55,.3)-.4*Zt,1.55,Rt%3===0)}}}E.push({x:L,z:F,r:.3}),_.push({x:L,z:F,kind:"cicada"})},$0=(L,F,K)=>{const X=L+I(r,-.4,.4),Z=F+I(r,-.4,.4);T(L,0,F,X,K,Z,.26,.2,P),T(X,K-.6,Z,X,K+.15,Z,.3,.34,P);const et=26;for(let Q=0;Q<et;Q++){const J=Q%3===0,ut=J?I(r,.35,.75):I(r,-.45,.1),nt=Q*2.399+r()*.25;A0(c,X,K+(J?.12:0),Z,ut,nt,I(r,-.15,.15),(J?.75:1)*I(r,.9,1.15),U0(r,2))}E.push({x:L,z:F,r:.35})},B0=(L,F,K)=>{T(L,0,F,L,K*.3,F,.12,.1);const X=new bo(.06,.5,K-.7,10,6),Z=X.getAttribute("position");for(let Q=0;Q<Z.count;Q++){const J=Z.getY(Q)/(K-.7)+.5,ut=Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*.5+.04,nt=Math.atan2(Z.getZ(Q),Z.getX(Q)),vt=ut*(.9+.15*Math.sin(nt*5+J*9));Z.setXYZ(Q,Math.cos(nt)*vt,Z.getY(Q),Math.sin(nt)*vt)}X.computeVertexNormals(),X.translate(L,.7+(K-.7)/2,F),v.push(X);const et=Math.round(1700*G);for(let Q=0;Q<et;Q++){const J=r(),ut=.6+J*(K-.6),nt=.55*Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,vt=r()*Math.PI*2;A0(l,L+Math.cos(vt)*nt,ut,F+Math.sin(vt)*nt,I(r,-1.2,0),vt+Math.PI/2,I(r,-.5,.5),I(r,.13,.18),U0(r,1))}},[pt,Dt]=at(y0,-2.93,-.24);if(!n(pt,Dt,.3)){const L=s0(22031);zt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]],S,!0),zt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]],S,!0),zt([[-2.93,-.11,2.12,.074],[-2.8,-.17,2.35,.056],[-2.67,-.29,2.52,.039],[-2.62,-.34,2.77,.014]]),zt([[-2.92,-.06,2.24,.059],[-2.99,.03,2.44,.048],[-3.01,.24,2.63,.026],[-2.99,.34,2.84,.011]]),zt([[-2.88,-.44,2.16,.045],[-2.76,-.55,2.29,.038],[-2.66,-.71,2.51,.021],[-2.63,-.75,2.75,.009]]);for(const[K,X,Z,et]of[[-2.85,-.16,1.41,.032],[-2.82,-.16,1.94,.044],[-2.83,-.44,2.18,.064],[-2.82,-.89,2.24,.073]]){const[Q,J]=at(y0,K,X);S.push(new Xs(et,9,6).scale(1,.81,1).translate(Q,Z,J))}const F=s0(22034);for(const K of[-1,1]){const X=K<0?-.88:.36,Z=K<0?2.24:2.56;for(let et=0;et<5;et++){const Q=I(L,-3.05,-2.42),J=K*(.32+et*.29),ut=I(L,2.71,3.16),nt=zt([[-2.86,X,Z,.033],[(Q-2.86)/2,X*.45+J*.55,Z+(ut-Z)*.37,.021],[Q,J,ut,.008]]),[vt,St]=at(y0,Q,J);q(vt,ut,St,I(L,.26,.41),162,1,d,.155,void 0,F);const yt=nt.getPoint(.64),[mt,ot]=at(y0,Q+.115,J+K*.09),gt=Math.max(2.45,ut-.28);T(yt.x,yt.y,yt.z,mt,gt,ot,.014,.003,S),q(mt,gt,ot,I(L,.124,.195),59,1,d,.14,void 0,F)}}}m0(-149.3,37,4.6,2.6,!0),m0(-147.2,42.8,4.2,2.4,!0),m0(-168.46,11.7,6,3.4,!1),m0(-163,15.9,5.2,3,!1);{const K=25*Math.PI/180,X=(Q,J,ut)=>new tt(-175.35+Q*Math.cos(K)+ut*Math.sin(K),As+J,7-Q*Math.sin(K)+ut*Math.cos(K)),Z=(Q,J=!1)=>{const ut=Q.map(([Bt,jt,Ft])=>X(Bt,jt,Ft)),nt=ut.length-1,vt=24,St=[],yt=[],mt=new tt,ot=new tt(0,1,0),gt=(Bt,jt,Ft,Wt,xt=!1)=>{const Rt=new tt(1,0,0).cross(jt).normalize(),Zt=jt.clone().cross(Rt),n0=St.length;for(let o0=0;o0<vt;o0++){const Qt=2*Math.PI*o0/vt,c0=Qt+.24*Wt+.09*Math.sin(3*Wt);mt.copy(Zt).multiplyScalar(Math.cos(Qt)).addScaledVector(Rt,Math.sin(Qt));const i0=Math.pow(.5+.5*Math.cos(7*c0+Math.sin(3*Qt)),4),b0=Math.hypot(2.65*Math.sin(.5*(Qt-1.25-.42*Math.sin(Wt))),4.3*(Wt-nt*.62)),j0=.16*(1-X0.smoothstep(b0,.05,.59)),_0=.037*Math.sin(3*c0)+.023*Math.sin(5*c0+.8),N0=J?(1-X0.smoothstep(Wt,.12,.97))*(.14+.105*Math.cos(5*c0)):0,oe=J?0:X0.smoothstep(Wt,nt-.95,nt-.1)*(1-X0.smoothstep(Wt,nt+.22,nt+.75))*(.36+.115*Math.sin(4*Qt+ut[nt].x)+.08*Math.cos(7*c0))*Math.max(0,1+Math.min(0,mt.z)*3),re=Ft*((xt?1:.935+_0-.128*i0-j0)+N0+oe);if(St.push(Bt.clone().addScaledVector(mt,re)),!n0)continue;const J0=n0+o0,ne=n0+(o0+1)%vt;yt.push(J0-vt,J0,ne,J0-vt,ne,ne-vt)}};for(let Bt=0;Bt<=nt*6;Bt++){const jt=Bt/6,Ft=Math.min(nt-1,Math.floor(jt)),Wt=ut[Ft].clone().lerp(ut[Ft+1],jt-Ft),xt=ut[Ft+1].clone().sub(ut[Ft]).normalize();Bt===nt*6?xt.copy(ot):Ft>0&&Bt%6===0&&xt.add(ut[Ft].clone().sub(ut[Ft-1]).normalize()).normalize();const Rt=X0.lerp(Q[Ft][3],Q[Ft+1][3],jt-Ft);gt(Wt,xt,Rt,jt)}const _t=ut[nt],It=Q[nt][3],dt=(Bt,jt)=>gt(_t.clone().addScaledVector(ot,Bt*It),ot,jt*It,nt+Bt,!0);J?(dt(.45,.835),dt(.86,.49)):(dt(.38,.9),dt(.7,.71),dt(.77,.59),dt(.69,.49));const At=new qo().setFromPoints(St);At.setIndex(yt),At.computeVertexNormals(),M.push(At);const qt=(Bt,jt)=>{const Ft=new qo().setFromPoints(Bt),Wt=[];for(let xt=1;xt<vt-1;xt++)Wt.push(0,jt?xt:xt+1,jt?xt+1:xt);return Ft.setIndex(Wt),Ft.computeVertexNormals(),Ft};if(M.push(qt(St.slice(0,vt),!0)),(J?M:st).push(qt(St.slice(-vt),!1)),!J&&It>.12){const Bt=_t.x<-175.35,jt=new tt(Bt?-.62:.37,Bt?.04:.21,1).normalize(),Ft=_t.clone().lerp(ut[nt-1],Bt?.28:.13),Wt=Ft.clone().addScaledVector(jt,1.59*It),xt=Wt.clone().addScaledVector(jt,.13*It);T(Ft.x,Ft.y,Ft.z,Wt.x,Wt.y,Wt.z,.86*It,.61*It),T(Wt.x,Wt.y,Wt.z,xt.x,xt.y,xt.z,.61*It,.44*It);const Rt=new Li(.53*It,14);Rt.applyQuaternion(new mn().setFromUnitVectors(new tt(0,0,1),jt));const Zt=Wt.clone().addScaledVector(jt,.09*It);st.push(Rt.translate(Zt.x,Zt.y,Zt.z))}};Z([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Z([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Z([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Z([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Z([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const et=s0(122205);for(const[Q,J,ut,nt]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const vt=X(Q,J,ut);for(let St=0;St<16;St++){const yt=St*2.4;A0(d,vt.x+nt*.68*Math.cos(yt),vt.y+nt*.68,vt.z+nt*.68*Math.sin(yt),I(et,.2,1.4),yt,0,I(et,.07,.14),U0(et,2))}}E.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}m0(-158.37,62.56,4,2.2,!0),m0(-139,47,5,3,!1),m0(-166.5,79.7,4.2,2.4,!0);const Ot=t0();$0(-188.4,75.6,9),Ot();for(const[L,F,K]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])$0(L,F,K);const p0=t0();$0(-190,12,10),B0(-187.5,22,9),B0(-187,18,8.5),p0(),m0(-193.2,20.6,5.7,3.6,!1);for(const[L,F,K]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])B0(L,F,K);const l0=(L,F,K)=>{for(let Z=0;Z<34;Z++){const et=Z/34,Q=.15+et*1.15,J=new P0(I(r,.1,.14),I(r,.2,.25),I(r,.15,.19));A0(f,L,.04,F,-Q,Z*2.399+r()*.2,0,K*(1.05-et*.45)*I(r,.9,1.1),J)}E.push({x:L,z:F,r:.35*K+.2})},G0=(L,F,K=1)=>{for(let X=0;X<12;X++){const Z=r()*6.3,et=I(r,.1,.6);T(L,0,F,L+Math.sin(Z)*Math.sin(et)*.5*K,Math.cos(et)*.5*K,F+Math.cos(Z)*Math.sin(et)*.5*K,.012*K,.01*K),A0(f,L+Math.sin(Z)*Math.sin(et)*.5*K,Math.cos(et)*.5*K,F+Math.cos(Z)*Math.sin(et)*.5*K,-et-.2,Z,I(r,-.3,.3),I(r,.5,.75)*K,U0(r,0))}for(let X=0;X<4;X++){const Z=L+I(r,-.25,.25),et=I(r,.85,1.1)*K,Q=F+I(r,-.25,.25);T(L,0,F,Z,et,Q,.009*K,.005*K),A0(g,Z,et,Q,0,r()*6,1.4,.06,new P0(.8,.28,.03))}E.push({x:L,z:F,r:.4})},ce=t0();$0(-169.9,11.6,5.4),ce();const ve=t0();$0(-169.7,28.4,4.3),ve(),G0(-178.87,26.5,2.4),G0(-178.15,26.19,2.1);const ee=t0();G0(-172.2,28.4),ee(),l0(-178,28.1,.75);const R0=t0();l0(-183.1,12.5,.9),R0(),l0(-169.4,12.2,.7);const I0=(L,F,K,X,Z,et,Q=0,J=0)=>{const ut=Math.hypot(K-L,X-F),nt=(K-L)/ut,vt=(X-F)/ut,St=new sn(ut-Q,Z-.08,et-.1);if(J>0){const mt=St.getAttribute("position");for(let ot=0;ot<mt.count;ot++)mt.getX(ot)<0&&mt.setX(ot,mt.getX(ot)+J)}St.rotateY(-Math.atan2(vt,nt)),St.translate((L+K-Q*nt)/2,(Z-.08)/2,(F+X-Q*vt)/2),v.push(St);const yt=Math.round(ut*et*260*G);for(let mt=0;mt<yt;mt++){const ot=I(r,0,ut-Q),gt=r();let _t=I(r,-.5,.5)*et,It=I(r,.05,Z);gt<.4?It=Z+I(r,-.04,.02):_t=(gt<.7?-.5:.5)*et+I(r,-.03,.03);const dt=ot<J?Ho([l.mats,l.cols]):void 0;A0(l,L+nt*ot-vt*_t,It,F+vt*ot+nt*_t,I(r,-1.5,1.5),r()*6.3,I(r,-1,1),.07*I(r,.8,1.2),U0(r,1)),dt==null||dt()}for(let mt=.3;mt<ut-Q;mt+=.6)E.push({x:L+nt*mt,z:F+vt*mt,r:et*.5+.05})};for(const[L,F,K]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const X=L<=.2?t0(!0):void 0,Z=L===3.1?4.75-L:0;I0(...at(se,L,1.23),...at(se,F,1.23),K,.59,0,Z);for(let et=L+.28;et<F;et+=.47){const[Q,J]=at(se,et,1.11),ut=et<L+Z?t0(!0):void 0;q(Q,K-.1,J,.24,95,0,d,.072,{col:()=>new P0(.36,.45,.84),frac:.24,sc:g,size:.043}),ut==null||ut()}X==null||X()}{const L=s0(22862540),F=new sn(2,2,2,27,9,6).toNonIndexed(),K=F.getAttribute("position");for(let qt=0;qt<K.count;qt++){const Bt=K.getX(qt),jt=K.getY(qt),Ft=K.getZ(qt),Wt=X0.smoothstep(jt,.35,1),xt=1-X0.smoothstep(Bt,-1,-.74),Rt=1.63+1.49*Bt+xt*(.093*Ft*Ft+.06*Wt),Zt=X0.smoothstep(Rt,2.02,3.1),n0=1.29-.15*xt+.044*Math.sin(Rt*5+Ft)+.024*Math.cos(13*Rt-Ft)-.047*Ft*Ft,o0=X0.lerp(n0,1.46,Zt),Qt=jt===-1?-.01:.24+(o0-.24)*(.5+.5*jt),c0=X0.clamp(.235+.2*Rt,.425,.835),i0=1-X0.smoothstep(Qt-c0,.03,.35),b0=1.284+Ft*(.235-.042*Wt-.046*xt)+.013*Math.sin(9*Rt+jt),j0=X0.lerp(b0,1.23+.245*Ft,Zt),_0=X0.lerp(j0,.984+.009*Math.sin(13*Rt),i0*Math.max(0,-Ft)),[N0,oe]=at(se,Rt,_0);K.setXYZ(qt,N0,Qt,oe)}F.computeVertexNormals(),v.push(F);const X=new tt,Z=new tt,et=new tt,Q=new tt,J=new tt,ut=new tt,nt=new tt,vt=new $e,St=new tt,yt=new tt,mt=s0(25402286),ot=s0(22862541),gt=new bn(X,Z,et);for(let qt=0;qt<K.count;qt+=3){X.fromBufferAttribute(K,qt),Z.fromBufferAttribute(K,qt+1),et.fromBufferAttribute(K,qt+2),gt.getNormal(Q);const Bt=-Q.x*se.cx-Q.z*se.cz,jt=-Q.x*se.ax-Q.z*se.az,Ft=Math.max(.08,Bt,jt*1.52,Q.y*.55),Wt=Math.floor(685*Math.sqrt(G)*gt.getArea()*Ft+L());for(let xt=0;xt<Wt;xt++){nt.lerpVectors(X,Z,L()).lerp(et,1-Math.sqrt(L()));const[Rt,Zt]=M0(se,nt.x,nt.z);if(nt.y<Math.min(.87,Math.max(.45,.26+.2*Rt)))continue;ut.set(0,1,0),Math.abs(Q.y)>.94&&ut.set(1,0,0),ut.cross(Q).normalize().applyAxisAngle(Q,mt()*Math.PI);const n0=X0.smoothstep(nt.y,.58,1.37),o0=X0.smoothstep(Rt,2.16,3.1),Qt=X0.smoothstep(Rt,.31,2.95)*(.36+.64*n0),c0=U0(mt,mt()<.26+.55*Qt?2:1).multiplyScalar((I(mt,.86,1.51)+.28*n0)*(1+.19*Qt));c0.r*=1+.28*n0+.21*Qt,c0.b*=1-.14*n0-.17*Qt;for(const i0 of[-1,1]){J.copy(ut).multiplyScalar(i0).addScaledVector(Q,I(mt,.27,.83)),J.y+=I(mt,-.21,.16)+.25*n0,J.normalize(),St.crossVectors(J,Q).normalize().applyAxisAngle(J,I(mt,-.62,.62)),vt.makeBasis(St,J,yt.crossVectors(St,J));const b0=.89*(Zt-.921);vt.scale(yt.setScalar(Math.min(b0,I(mt,.049-.01*o0,.09-.025*o0)))).setPosition(nt),l.add(vt,c0.clone().multiplyScalar(I(mt,.79,1.18)))}if(nt.y>1.01&&Zt<1.26&&ot()<.031){const i0=new P0(.35,.48,.91).multiplyScalar(I(ot,.81,1.13));for(let b0=0;b0<4;b0++)A0(g,nt.x,nt.y,nt.z,ot()*6,b0*2.4,ot()*6,I(ot,.024,.043),i0)}}}const _t=new sn(2,2,2,20,9,5).toNonIndexed(),It=_t.getAttribute("position");for(let qt=0;qt<It.count;qt++){const Bt=It.getX(qt),jt=It.getY(qt),Ft=It.getZ(qt),Wt=4.033+.941*Bt,xt=X0.smoothstep(Wt,3.1,3.44),Rt=X0.smoothstep(Wt,3.77,4.38),Zt=Rt*Math.sin(Math.PI*X0.clamp((Wt-3.77)/1.31,0,1)),n0=Ft*Ft*X0.smoothstep(jt,.48,1),Qt=.588+(1.46+xt*(.029+.019*Math.sin(Wt*9+Ft)-.043*n0)+Zt*(.21-.109*n0+.016*Math.cos(21*Wt))-.588)*(.5+.5*jt),c0=X0.smoothstep(Qt,.845,1.22),b0=1.23+(.245+xt*(.009*Math.sin(Wt*11+jt)-.046*n0)+Zt*(.02-.08*jt*jt))*Ft+xt*(.042-.018*Rt)*(1-c0),[j0,_0]=at(se,Wt,b0);It.setXYZ(qt,j0,Qt,_0)}_t.computeVertexNormals(),v.push(_t);const dt=s0(22862544),At=s0(22862555);for(let qt=0;qt<It.count;qt+=3){gt.setFromAttributeAndIndices(It,qt,qt+1,qt+2),gt.getNormal(Q);const Bt=-Q.x*se.cx-Q.z*se.cz,jt=Math.max(0,Bt,Q.y*.36),Ft=Math.floor(1990*Math.sqrt(G)*gt.getArea()*jt+dt());for(let Wt=0;Wt<Ft;Wt++){nt.lerpVectors(X,Z,dt()).lerp(et,1-Math.sqrt(dt()));const[xt,Rt]=M0(se,nt.x,nt.z);if(nt.y<.865)continue;const Zt=X0.smoothstep(xt,3.82,4.49),n0=I(dt,.042,.067)+Zt*I(dt,.009,.032),o0=Math.min(n0,.88*(5.02-xt),.88*(Rt-.922));if(o0<.029)continue;ut.set(0,1,0),Math.abs(Q.y)>.94&&ut.set(1,0,0),ut.cross(Q).normalize().applyAxisAngle(Q,dt()*6.28),J.copy(ut).addScaledVector(Q,I(dt,.36,1.12)),J.y+=I(dt,-.17,.56),J.normalize(),St.crossVectors(J,Q).normalize().applyAxisAngle(J,I(dt,-.58,.58)),vt.makeBasis(St,J,yt.crossVectors(St,J)),vt.scale(yt.setScalar(o0)).setPosition(nt);const Qt=X0.smoothstep(nt.y,.86,1.45),c0=X0.smoothstep(xt+.055*Math.sin(18*nt.y),4.13,4.97),i0=U0(dt,dt()<.81-.19*Zt?2:0);i0.r*=1.31+.19*Qt-.09*Zt,i0.b*=.78-.09*Qt+.12*Zt,i0.multiplyScalar((I(dt,.94,1.82)+Qt*.42)*(.8+.2*Qt)*(1-.35*c0)),l.add(vt,i0),Bt>.55&&At()<Zt*(.13+.32*c0)*Qt&&(J.applyAxisAngle(Q,I(At,1.45,3.17)),St.crossVectors(J,Q).normalize(),vt.makeBasis(St,J,yt.crossVectors(St,J)),vt.scale(yt.setScalar(o0*I(At,.72,.98))).setPosition(nt),l.add(vt,i0.multiplyScalar(I(At,1.15,1.45))))}}}for(const L of[-1,1]){const F=at(De,-.3,L*1.6),K=at(De,-3.7,L*1.6),X=r2(...at(De,-1.5,L*1.6))?t0():void 0;I0(...F,...K,L>0?1.1:.74,.68),X==null||X()}const le=t0(!0);I0(ae.x0+.6,ae.z1-.55,ae.x1-2.2,ae.z1-.55,.85,.7,ae.x1-2.2-a2),le();const ge=t0();I0(ae.x0+.5,ae.z0+.8,ae.x0+.5,ae.z1-2.6,.95,.7),ge();const we=t0();I0(ae.x0+1.2,ae.z0+.5,ae.x1-3,ae.z0+.5,.8,.6),we();const _e=(L,F,K)=>{const{point:X,rise:Z,dx:et,dz:Q}=An[L],{inset:J,depth:ut=.7,height:nt=.9}=Y1,vt=K-F,St=2.31*L,yt=At=>{const qt=At+St;return nt+.047*Math.sin(4.1*qt)+.039*Math.sin(7.6*qt+St)+.024*Math.sin(15.1*qt)+(L>=4?.047:0)},mt=(At,qt)=>ut*.41+Math.sin(Math.PI*qt)*(.072+.044*Math.sin(5.1*At+St)+.021*Math.cos(12*At+3*qt))-.072*qt**6,ot=new sn(vt,1,1,Math.ceil(vt/.14),5,4),gt=ot.getAttribute("position");for(let At=0;At<gt.count;At++){const qt=gt.getX(At)+vt/2+F,Bt=gt.getY(At)+.5,jt=gt.getZ(At)*2,Ft=jt>0?mt(qt,Bt):ut*.41-.039*Bt**5;gt.setY(At,Bt*(yt(qt)-.044-.072*jt**4)),gt.setZ(At,jt*Ft)}ot.computeVertexNormals(),ot.rotateY(-Math.atan2(Q,et));const[_t,It]=X((F+K)/2,J);v.push(ot.translate(_t,Z,It));const dt=s0(2206e3+L);for(let At=0;At<vt*650*G;At++){const qt=I(dt,F,K),Bt=dt(),jt=Bt<.32,Ft=jt?1:I(dt,.14,.98),Wt=jt?I(dt,-1,1):Bt<.86?1:-1,xt=Wt*(Wt>0?mt(qt,Ft):ut*.41-.039*Ft**5),[Rt,Zt]=X(qt,J-xt-I(dt,-.012,.049)),n0=Ft*(yt(qt)-.072*Wt**4)+I(dt,-.032,.021),o0=.5+.3*Math.sin(3.8*qt+St)+.2*Math.sin(10.9*qt+St),Qt=U0(dt,dt()<.13+.52*o0?2:1);Qt.r*=1.23+.32*o0,Qt.g*=.68+.21*o0,Qt.multiplyScalar((.54+.68*Ft)*(.68+.69*o0)),A0(l,Rt,Z+n0,Zt,dt()*6,At*2.4,dt()*6,I(dt,.064,.11),Qt)}};for(const[L,F]of[[Md,jl],[Y1,An]]){const K=F===An,X=s0(K?22062204:22052204),{inset:Z,depth:et=.7,height:Q=.9}=L;for(const J of L.edges){const{solid:ut,len:nt,dx:vt,dz:St,rise:yt,point:mt}=F[J];for(const[ot,gt]of ut){const _t=ot+(K&&J===4?.48:ot>0?.12:J===0?.15:-.08),It=gt-(K?J===2?.48:J===8?.84:-.08:gt<nt||J===1?.12:J===6?.15:-.08);if(K){_e(J,_t,It);continue}const[dt,At]=mt((_t+It)/2,Z),qt=new sn(It-_t,Q-.075,et-.12);qt.rotateY(-Math.atan2(St,vt)),v.push(qt.translate(dt,yt+(Q-.075)/2,At));for(let Bt=0;Bt<(It-_t)*650*G;Bt++){const jt=I(X,_t,It),Ft=X(),Wt=Q+.025*Math.sin(jt*6)+.013*Math.sin(jt*11),xt=Ft<.38?Wt+I(X,-.036,.02):I(X,.09,Wt),Rt=Ft<.38?I(X,-.5,.5):Ft<.82?-.46:.46,[Zt,n0]=mt(jt,Z+et*Rt+I(X,-.025,.025)),o0=U0(X,X()<.22?2:1).multiplyScalar(.64+.52*xt);A0(l,Zt,yt+xt,n0,X()*6,Bt*2.4,X()*6,I(X,.052,.092),o0)}}}}{const L=20*Math.PI/180,F=Math.cos(L),K=Math.sin(L),X=Math.round(9e3*G);for(let Z=0;Z<X;Z++){const et=I(r,ae.x0+.9,ae.x1-.3),Q=I(r,ae.z0+.9,ae.z1-1);if(Pr(et,Q))continue;const J=new P0(I(r,.05,.1),I(r,.12,.2),I(r,.025,.045)),ut=I(r,-.35,.35),nt=r()*6.3,vt=I(r,-.3,.3),St=I(r,.06,.11);if(r2(et,Q))continue;const yt=et+169.65,mt=Q-18.1;if(Math.abs(F*yt-K*mt)<.59+.06&&Math.abs(K*yt+F*mt)<.42+.06)continue;const ot=X0.smoothstep(Math.hypot(et+169,Q-20),1.6,3.4);A0(u,et,0,Q,ut,nt,vt,St*(.36+.64*ot),J)}}for(const L of Ni.trees.slice(1)){const[F,K]=L.point;T(F,0,K,F,L.trunk+.54,K,.065,.04),q(F,L.trunk+L.crownHeight/2,K,L.crown/2,960,1,d,.076),E.push({x:F,z:K,r:.15})}for(const L of ms.cypresses)B0(L.at[0],L.at[1],L.height);for(const L of ta.planters){const F=L.id===ms.lamp.bed?t0(!0):void 0,K=(L.o[0]+L.o[1])/2;I0(...at(Je,L.s[0],K),...at(Je,L.s[1],K),L.planting.height,.34);for(let X=L.s[0]+.2;X<L.s[1];X+=.37){const[Z,et]=at(Je,X,K),Q=L.id==="elena-south-east-bed-mouth"&&X<1.8,J=I(Ct,1.14,1.38);q(Z,Q?J-.075:J,et,Q?.159:.245,126,0,d,.068,{col:()=>new P0(.85,.15,.025),frac:.12,sc:g,size:.044})}F==null||F()}{const L=s0(23302358),F=s0(23302367),K=new sn(2,2,2,32,10,4).toNonIndexed(),X=K.getAttribute("position");for(let Wt=0;Wt<X.count;Wt++){const xt=X.getX(Wt),Rt=X.getY(Wt),Zt=X.getZ(Wt),n0=1-X0.smoothstep(xt,-1,-.72),o0=X0.smoothstep(Rt,.38,1),Qt=3.51+1.64*xt+n0*.07*Zt*Zt-.035*(1-n0)*o0,i0=.097+(1.28-.94*n0+.042*Math.cos(6*Qt+Zt)+.026*Math.sin(15*Qt)-.042*Zt*Zt-.097)*(.5+.5*Rt),b0=X0.smoothstep(i0,.16,.39),j0=.012*Math.sin(11*Qt+5*Rt),_0=-1.125+.072*Zt+b0*(.041-.014*o0+j0+Zt*(.047-.021*o0-.021*n0)),[N0,oe]=at(Je,Qt,_0);X.setXYZ(Wt,N0,i0,oe)}K.computeVertexNormals(),v.push(K);const Z=new bn,et=new tt,Q=new tt;for(let Wt=0;Wt<X.count;Wt+=3){Z.setFromAttributeAndIndices(X,Wt,Wt+1,Wt+2),Z.getNormal(et);const xt=et.x*Je.cx+et.z*Je.cz,Rt=Math.max(xt,Math.abs(et.x*Je.ax+et.z*Je.az),et.y,0),Zt=Math.floor(Z.getArea()*Rt*2130*Math.sqrt(G)+L());for(let n0=0;n0<Zt;n0++){Q.lerpVectors(Z.a,Z.b,L()).lerp(Z.c,1-Math.sqrt(L()));const[,o0]=M0(Je,Q.x,Q.z),Qt=Math.min(I(L,.052,.085),.87*(o0+1.222),.87*(Q.y-.153));if(Qt<.036)continue;const c0=U0(L,L()<.24?2:0).multiplyScalar(I(L,.86,1.53)+.32*Q.y);if(A0(l,Q.x,Q.y,Q.z,I(L,.34,2.57),L()*6.28,L()*6.28,Qt,c0),Q.y>1.13&&xt>.2&&F()<.012)for(let i0=0;i0<4;i0++)A0(g,Q.x,Q.y,Q.z,F()*6,i0*2.4,F()*6,.036,new P0(.87,.081,.018))}}const J=s0(23302196),ut=ms.lamp,nt=f.geo.getAttribute("position");for(const[Wt,xt,Rt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Zt=0;Zt<46;Zt++){const[n0,o0]=at(Je,Wt+I(J,-.036,.036),xt+I(J,-.018,.018)),Qt=I(J,.54,1.18)*Rt;Ga.set(-I(J,.16,1.08),2.4*Zt,I(J,-.3,.3),"YXZ"),Vs.compose(w1.set(n0,.104,o0),_a.setFromEuler(Ga),$s.setScalar(Qt));let c0=!0;for(let i0=0;i0<nt.count;i0++){Q.fromBufferAttribute(nt,i0).applyMatrix4(Vs);const[b0,j0]=M0(Je,Q.x,Q.z),_0=.094*Qt*Math.abs(nt.getY(i0));if(j0-_0<-1.239||j0+_0>-.856||Math.hypot(b0-ut.s,j0-ut.o)<.096+_0||Q.y-_0<.168&&(b0-_0<.982||j0-_0<-1.218||j0+_0>-1.032)){c0=!1;break}}c0&&f.add(Vs,U0(J,2).multiplyScalar(I(J,.71,1.85)))}const vt=s0(2265067);for(let Wt=0;Wt<24;Wt++){const[xt,Rt]=at(Je,1.143+I(vt,-.012,.012),-1.541+I(vt,-.012,.012)),Zt=I(vt,.19,1.03);A0(f,xt,-.001,Rt,-Zt,.55+I(vt,-.23,.305),I(vt,-.09,.09),I(vt,.073,.114)+.033*Zt,U0(vt,2).multiplyScalar(I(vt,.82,1.68)))}const St=(Wt,xt,Rt)=>{const[Zt,n0]=at(Je,Wt,xt);return new tt(Zt,Rt,n0)},yt=s0(22872330),mt=new tt,ot=(Wt,xt,Rt,Zt)=>T(Wt.x,Wt.y,Wt.z,xt.x,xt.y,xt.z,Rt,Zt),gt=[1.848,-1.073,1.288];let _t=St(1.88,-1.146,.096);for(const[Wt,xt,Rt,Zt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...gt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const n0=St(Wt,xt,Rt);ot(_t,n0,.015,.011),_t=n0;for(let o0=0;o0<4;o0++){const Qt=Wt-Zt*(1-.45*o0),c0=o0===0?-.963:I(yt,-1.09,-.976),i0=St(Qt,c0,Rt+I(yt,-.075,.156));ot(n0,i0,.007,.003);for(let b0=0;b0<Math.round(48*G);b0++)mt.lerpVectors(n0,i0,yt()),A0(d,mt.x,mt.y,mt.z,yt()*3,2.4*b0,yt()*6,I(yt,.038,.081),U0(yt).multiplyScalar(I(yt,.92,1.64)));if(o0===0&&(Rt<.4||Rt>1.2))for(let b0=0;b0<9;b0++)mt.lerpVectors(n0,i0,I(yt,.7,1)),A0(g,mt.x,mt.y,mt.z,2.4*b0,yt()*6,yt()*6,I(yt,.023,.043),new P0(.92,I(yt,.035,.14),.012))}}const It=s0(22872358),dt=(Wt,xt,Rt,Zt=1)=>{const n0=new tt,o0=new tt,Qt=new tt,c0=new tt,i0=new tt,b0=new $e;let j0=It()*Math.PI;for(const[_0,N0,oe]of xt){const re=St(_0,N0,oe);ot(Wt,re,Rt,.76*Rt),Rt*=.76,n0.subVectors(re,Wt).normalize();const J0=.011/(G*Wt.distanceTo(re));for(let ne=J0*It();ne<1;ne+=J0*I(It,.49,1.69)){mt.lerpVectors(Wt,re,ne),j0+=I(It,.88,2.18),o0.set(0,1,0),Math.abs(n0.y)>.93&&o0.set(1,0,0),o0.cross(n0).normalize().applyAxisAngle(n0,j0);const Ie=Zt*I(It,.039,.067)*(.83+Math.min(.25,55*Rt));for(const Be of[-1,1]){Qt.copy(o0).multiplyScalar(Be).applyAxisAngle(n0,I(It,-.35,.35)),Qt.addScaledVector(n0,I(It,.16,.85)),Qt.y+=I(It,-.24,.42),Qt.normalize(),c0.crossVectors(Qt,n0).normalize().applyAxisAngle(Qt,I(It,-.89,.89)),b0.makeBasis(c0,Qt,i0.crossVectors(c0,Qt)),b0.scale(i0.setScalar(Ie*I(It,.72,1.07))).setPosition(mt);const ho=U0(It,It()<.3?2:0).multiplyScalar(I(It,.79,1.53));d.add(b0,ho)}}Wt=re}return Wt},At=dt(St(...gt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),qt=dt(At,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Bt=dt(At,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);dt(qt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),dt(qt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const jt=dt(St(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Ft=dt(jt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);dt(jt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),dt(jt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),dt(Ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),dt(Ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),dt(Ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),dt(Bt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),dt(Bt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of jr){const[F,K,X,Z]=L;for(let et=0;et<3800*G;et++){const Q=r(),J=r(),ut=gt=>(1-J)*(F[gt]+(K[gt]-F[gt])*Q)+J*(Z[gt]+(X[gt]-Z[gt])*Q),nt=ut(0),vt=ut(1),St=I(r,-.38,.38),yt=r()*6.28,mt=I(r,.035,.076),ot=U0(r,2);Math.hypot(nt+154.68,vt-61.42)<.445||A0(u,nt,.098,vt,St,yt,0,mt,ot)}}{const L=s0(23422539);for(let F=0;F<3;F++){const K=F*2.4;for(let X=0;X<5;X++){const Z=K+I(L,-.35,.39),et=.094+.016*X+I(L,-.007,.007),Q=new nn(1,0);Q.scale(I(L,.013,.027),I(L,.007,.014),I(L,.021,.043)),Q.rotateY(Z+I(L,-.82,.82)),Q.translate(a0+et*Math.sin(Z),.095,Xt+et*Math.cos(Z)),b.push(Q)}}for(let F=0;F<37;F++){const K=L()*Math.PI*2,X=I(L,.137,.257),Z=a0+X*Math.sin(K),et=Xt+X*Math.cos(K),Q=L()<.39,J=Math.floor(I(L,3,8));for(let ut=0;ut<J;ut++){const nt=Q?new P0(.29,.19,.058):U0(L,2),vt=I(L,.022,.047);Ga.set(I(L,.43,1.26),K+ut*2.4,I(L,-.21,.21),"YXZ"),w1.set(Z+I(L,-.009,.009),.097,et+I(L,-.009,.009)),$s.set(vt*I(L,1.55,2.65),vt,vt),u.add(Vs.compose(w1,_a.setFromEuler(Ga),$s),nt.multiplyScalar(I(L,.61,1.32)))}}}for(const L of[-1,1]){const[F,K]=at(Re,-1.55,L*1.34);for(let et=0;et<24;et++)A0(p,F,ie+.08,K,-I(Ct,.14,.83),et*2.4,0,I(Ct,.65,1.42),U0(Ct,0));const[X,Z]=at(Re,Fo-1.65,L*.83);m.obox(X,Z,1,0,.013,.013,2.82,3.46),q(X,2.78,Z,.36,325,1,d,.075);for(let et=0;et<6;et++){const Q=et*2.39;for(let J=0;J<11;J++)A0(d,X+Math.cos(Q)*.22,2.73-J*.05,Z+Math.sin(Q)*.22,2.1,Q+J,0,.135,U0(Ct,0))}}$0(-122.57,81.95,7.1),m0(-138.07,82.45,4.3,2.2,!0),m0(-142.07,86.45,5.7,3.4,!1),m0(-139.07,98.45,5.5,2.6,!1);for(const[L,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])G0(L,F,2.6);I0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const F=L/32,K=-138.39+F*3.68,X=90.36+F*8.22;q(K,I(Ct,1.27,1.48),X,I(Ct,.21,.32),90,1,d,.085,{col:()=>new P0(.71,.024,.04),frac:.085,sc:g,size:.057})}I0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)q(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,d,.08,{col:()=>new P0(.71,.024,.04),frac:.09,sc:g,size:.055});const me=t0();I0(-135.95,83.3,-125,82.1,1.15,.65),I0(-124.9,82.1,-118.3,83.5,1.14,.69),me(),I0(-118.2,86.22,-117.1,93.57,1.04,.85);const go=t0();I0(-118.6,94.7,-127.7,100.67,.87,.62,.74),go();for(const[L,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])G0(L,F,2.38);const je=t0();m0(-112.4,84.9,5.7,3.3,!1),$0(-111.8,89.3,8.7),B0(-115.2,86.8,5.4),je();const xe=s0(23612202);for(const L of[-1,1]){const F=(Q,J,ut)=>{const[nt,vt]=at(y0,so.a0+Q,L*J);return[nt,W0+ut,vt]},K=F(.58,1.18,0),X=F(.26,1.09,1.19),Z=F(.205,.99,2.28);T(...K,...X,.031,.019),T(...X,...Z,.019,.013);const et=L>0?6:3;for(let Q=0;Q<et;Q++){const J=.24+.77*Q/(et-1),ut=L>0&&(Q===2||Q===4||Q===5),nt=F(.095,J+.08,2.47+xe()*.055),vt=F(-.21,J,ut?2.74+xe()*.26:2.45+xe()*.12);T(...Z,...nt,.01,.007),T(...nt,...vt,.007,.004);const St=F(-.25,J-.08,vt[1]-W0-.16);T(...vt,...St,.004,.002);for(const[yt,mt]of[[nt,vt],[vt,St]])for(let ot=0;ot<29*G;ot++){const gt=xe(),_t=yt[0]+gt*(mt[0]-yt[0]),It=yt[1]+gt*(mt[1]-yt[1]),dt=yt[2]+gt*(mt[2]-yt[2]);A0(d,_t,It,dt,xe()*3,ot*2.4,xe()*6,I(xe,.064,.125),U0(xe,1).multiplyScalar(I(xe,.78,1.68))),ut&&ot%4===0&&A0(x,_t,It,dt,xe()*6,xe()*6,xe()*6,.078,jo(xe))}}}const qe=s0(2361),wo=(L,F,K=.065)=>{const[X,Z]=at(y0,so.a1-K,L);return[X,W0+F,Z]},lo=wo(-.74,.65),hn=wo(-.49,1.06);T(...wo(-1.09,0,.2),...lo,.026,.018),T(...lo,...hn,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=wo(L*.78-.13,I(qe,1.43,1.89)),K=wo(L,I(qe,1.94,2.24),.1);T(...hn,...F,.008,.005),T(...F,...K,.005,.002);for(let X=0;X<42*G;X++){const Z=qe(),et=F[0]+Z*(K[0]-F[0]),Q=F[1]+Z*(K[1]-F[1]),J=F[2]+Z*(K[2]-F[2]);A0(d,et,Q,J,qe()*3,X*2.4,qe()*6,I(qe,.055,.098),U0(qe,1))}}const tn=(L,F,K,X,Z,et,Q)=>{const J=F<0||L<0,ut=J?.138:.385,nt=s0(Q),vt=new nn(1,3),St=vt.getAttribute("position"),yt=_t=>Math.sign(_t)*Math.pow(Math.abs(_t),J?.47:.86),mt=ut+Z*.42;for(let _t=0;_t<St.count;_t++){const It=St.getX(_t),dt=St.getY(_t),At=St.getZ(_t),qt=Math.sin(8*It+4*dt+12*At+Q),Bt=F+X*yt(At),[jt,Ft]=at(kt,-L+K*yt(It)+.0101*Bt,Bt);St.setXYZ(_t,jt,mt+Z*yt(dt)*(.58+.045*qt),Ft)}vt.computeVertexNormals(),v.push(vt);const ot=new tt,gt=new tt;for(let _t=0;_t<et*G;_t++){const It=3*Math.floor(nt()*St.count/3);if(ot.fromBufferAttribute(St,It).lerp(gt.fromBufferAttribute(St,It+1),nt()),ot.lerp(gt.fromBufferAttribute(St,It+2),1-Math.sqrt(nt())),ot.y<(J?.198:ut+.004))continue;const dt=X0.smoothstep(ot.y,mt,ut+Z),At=U0(nt,1).multiplyScalar(I(nt,.65,1.28)+.46*dt);J||At.multiplyScalar(.68),At.r*=1.18+.3*dt,A0(l,ot.x,ot.y,ot.z,I(nt,.25,1.82),_t*2.4,nt()*6.28,I(nt,.036,J?.063:.074),At)}};tn(1.128,-1.347,.162,.382,.235,2950,28001),tn(1.38,-1.128,.205,.161,.224,1820,28002),tn(1.17,1.27,.16,.22,.13,400,29671),tn(1.46,1.55,.21,.18,.16,460,29672),tn(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[F,K,X,Z]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())tn(-1.15,F,X,K,Z,610,21970+L);const Wn=s0(2197),Gs=s0(2799),aa=[],Ts=(L,F,K)=>{const[X,Z]=at(kt,L+.0101*F,F);return new tt(X,K,Z)},j1=(L,F,K)=>{T(L.x,L.y,L.z,F.x,F.y,F.z,K?.005:.009,.002,K?M:aa);const X=new tt,Z=Math.round((K?16:24)*G);for(let et=0;et<Z;et++){X.lerpVectors(L,F,.09+.91*(et+1)/Z);const Q=K?I(Gs,.22,1.44):I(Gs,1.32,2.68),J=K?I(Gs,.031,.068):I(Gs,.075,.148),ut=U0(Gs,1).multiplyScalar(I(Gs,.54,1.26));K?ut.multiply(new P0(1.74,1.11,1.44)):ut.multiply(new P0(1.48,1.23,1.06)),A0(K?l:d,X.x,X.y,X.z,Q,2.4*et,Gs()*6.28,J,ut)}};for(let L=0;L<28;L++){const F=-1.53+L*.112,K=Ts(1.15,F,.115),X=Ts(I(Wn,1.1,1.19),F,I(Wn,.19,.28));T(K.x,K.y,K.z,X.x,X.y,X.z,.014,.009);for(let Z=0;Z<6;Z++){const et=Ts(I(Wn,1.01,1.3),F+I(Wn,-.096,.096),I(Wn,.34,.43)+.027*Math.cos(L*.45));j1(X,et,!0)}}const ra=L=>zt(L.map(([F,K,X,Z])=>{const et=Ts(F,K,X),[Q,J]=M0(y0,et.x,et.z);return[Q,J,X,Z]}),aa),ah=[ra([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),ra([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];ra([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),ra([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),ra([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),ra([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const $a=s0(21972799);for(const[L,F]of ah.entries()){const K=L===0?11:31;for(let X=0;X<K;X++){const Z=F.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*X/(K-1)),[et,Q]=M0(kt,Z.x,Z.z),J=Ts(I(Wn,1.38,1.66),Q+I(Wn,-.13,.13),Z.y+I(Wn,-.33,.26));j1(Z,J,!1);const ut=Z.clone().lerp(J,.64);j1(ut,Ts(et-.0101*Q-.12,Q+I(Wn,-.16,.16),J.y+.14),!1);const nt=2+Math.floor(4*$a());for(let vt=0;vt<nt;vt++){const St=Z.clone().lerp(J,I($a,.22,.98)),yt=Ts(I($a,1.26,1.62),Q+I($a,-.12,.12),St.y+I($a,-.23,.09));j1(St,yt,!1)}}}{const L=mr.walls.find(mt=>mt.id===ms.sign.wall),[F,K]=L.points,X=H0(F,[K[0]-F[0],K[1]-F[1]]),Z=(mt,ot,gt)=>{const[_t,It]=at(X,mt,-L.thickness/2-gt);return new tt(_t,ot,It)},et=s0(23422286),Q=s0(22862342),J=(mt,ot,gt,_t,It)=>{T(mt.x,mt.y,mt.z,ot.x,ot.y,ot.z,gt,_t);const dt=new tt;for(let At=0;At<Math.round(It*G);At++){dt.lerpVectors(mt,ot,et());const qt=U0(et,1).multiplyScalar(I(et,.85,1.72));A0(d,dt.x,dt.y,dt.z,I(et,.44,2.62),At*2.4,I(et,-.8,.8),I(et,.041,.083),qt)}},ut=Z(1.76,.064,.29),nt=Z(1.65,.52,.139),vt=Z(1.71,.93,.115),St=Z(1.44,1.34,.136);J(ut,nt,.026,.019,8),J(nt,vt,.019,.014,16),J(vt,St,.014,.009,25);const yt=[[St,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[St,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[vt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[nt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[mt,ot]of yt){let gt=mt;for(const[_t,[It,dt]]of ot.entries()){const At=Z(It,dt,I(et,.11,.195));J(gt,At,.009-.0014*_t,.006-.001*_t,_t===0?19:10);const qt=Z(It+.04,dt+I(et,-.07,.054),I(et,.2,.26));J(At,qt,.003,.001,12);const Bt=dt>1?5:3;for(let jt=0;jt<Bt;jt++){const Ft=gt.clone().lerp(At,(jt+.5)/Bt),[Wt]=M0(X,Ft.x,Ft.z),xt=Z(Wt+I(Q,-.035,.075),Math.min(1.51,Ft.y+I(Q,-.108,.072)),I(Q,.206,.312));J(Ft,xt,.003,.001,29)}gt=At}}for(let mt=0;mt<52;mt++){const ot=Z(I(et,1.42,1.95),.07,I(et,.255,.36)),gt=Z(I(et,1.16,2.17),I(et,.24,.56),I(et,.15,.56));J(ot,gt,.007,.002,23)}}{const L=s0(228719),F=s0(228759),K=new nn(1,2),X=K.getAttribute("position"),Z=mt=>Math.sign(mt)*Math.pow(Math.abs(mt),.65);for(let mt=0;mt<X.count;mt++){const ot=Z(X.getX(mt)),gt=Z(X.getY(mt)),_t=Z(X.getZ(mt)),[It,dt]=at(U,-1.014+.29*ot,-.952+.052*_t),At=.348-.045*ot+.014*Math.sin(7*ot+3*_t);X.setXYZ(mt,It,.052+(.5+.5*gt)*(At-.052),dt)}K.computeVertexNormals(),v.push(K);for(const[mt,ot]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let gt=0;gt<9;gt++){const[_t,It]=at(U,mt+I(L,-.021,.021),I(L,-.974,-.935)),dt=gt%3-1,[At,qt]=at(U,mt+I(L,-.038,.043),-.948+dt*.047+I(L,-.013,.013)),Bt=ot+I(L,-.032,.023)-.022*Math.abs(dt);T(_t,0,It,At,Bt,qt,.003,.001);for(let jt=0;jt<3;jt++)A0(d,At,Bt,qt,I(L,.46,1.37),gt*1.84+jt*2.14,I(L,-.49,.49),I(L,.029,.048),U0(L,2))}const et=new bn,Q=new tt,J=new tt,ut=new tt,nt=new tt,vt=new tt,St=new $e,yt=s0(228764);for(let mt=0;mt<X.count;mt+=3){et.setFromAttributeAndIndices(X,mt,mt+1,mt+2).getNormal(J);const ot=-J.x*U.cx-J.z*U.cz,gt=J.x*U.ax+J.z*U.az,_t=Math.max(.09,ot,-gt,.87*J.y),It=Math.floor(5400*Math.sqrt(G)*et.getArea()*_t+F());for(let dt=0;dt<It;dt++){Q.lerpVectors(et.a,et.b,F()).lerp(et.c,1-Math.sqrt(F()));const At=Q.y<.177;if(At&&(Q.y<.074||ot<.15))continue;const qt=At?yt:F;ut.set(0,1,0),Math.abs(J.y)>.95&&ut.set(1,0,0),ut.cross(J).normalize().applyAxisAngle(J,qt()*6.28).addScaledVector(J,I(qt,.29,.96)).normalize(),nt.crossVectors(ut,J).normalize().applyAxisAngle(ut,I(qt,-.64,.64)),St.makeBasis(nt,ut,vt.crossVectors(nt,ut));const[Bt,jt]=M0(U,Q.x,Q.z),Ft=Math.min(I(qt,.037,.059),.88*(Bt+1.356),.88*(-.818-jt)),Wt=U0(qt,2).multiplyScalar(I(qt,.65,1.31)+.48*X0.smoothstep(Q.y,.21,.39));Wt.r*=1.23,Wt.b*=.63,d.add(St.scale(vt.setScalar(Ft)).setPosition(Q),Wt)}}}{const L=s0(23582367),F=s0(21962245),K=(ot,gt,_t)=>{const[It,dt]=at(U,ot,gt);return new tt(It,_t,dt)},X=ot=>{zt(ot.map(([dt,At,qt,Bt])=>{const[jt,Ft]=M0(y0,...at(U,dt,At));return[jt,Ft,qt,Bt]}),aa);const[gt,_t,It]=ot[ot.length-1];return K(gt,_t,It)},Z=(ot,gt,_t,It)=>T(ot.x,ot.y,ot.z,gt.x,gt.y,gt.z,_t,It,aa);X([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const et=X([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Q=X([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),J=X([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),ut=[[et,-.862,.51,2.72],[et,-.96,.73,2.98],[et,-1.18,.64,3.18],[et,-1.29,.91,2.92],[et,-1.33,.37,3.14],[J,-1.13,1.09,3.22],[J,-1.39,.82,3.435],[J,-1.63,.51,3.43],[J,-1.71,1.1,3.16],[J,-1.89,.81,3.448],[Q,-1.66,.56,2.81],[Q,-1.93,.42,3.15],[Q,-2.18,.59,3.01],[Q,-2.12,.88,3.31],[Q,-2.02,1.09,2.94],[Q,-1.99,.56,2.76],[et,-1.21,.65,2.635],[J,-1.66,.69,3.2],[Q,-1.99,.59,3.3]],nt=new tt;for(const[ot,gt,_t,It]of ut){const dt=K(gt,_t,It);Z(ot,dt,I(L,.009,.015),.006);for(let At=0;At<12;At++){const qt=At*2.4+I(L,-.44,.44),Bt=I(L,.072,.213),jt=ot.clone().lerp(dt,I(L,.26,.98)),Ft=It+I(L,-.12,.186),Wt=Math.max(Math.min(Ft,jt.y)<2.98?.444:.22,_t+Bt*Math.cos(qt)),xt=K(gt+Bt*Math.sin(qt),Wt,Ft);Z(jt,xt,.004,.002);const Rt=X0.smoothstep(Ft,2.68,3.49),Zt=Math.round(42*G);for(let n0=0;n0<Zt;n0++){const o0=Math.sqrt((n0+F())/Zt);nt.lerpVectors(jt,xt,o0);const Qt=Rt*o0,c0=U0(F,F()<.39+.61*Qt?2:1).multiplyScalar(I(F,.73,1.48)+Qt*1.17);c0.r*=1.05+.51*Qt,A0(d,nt.x,nt.y,nt.z,I(F,.38,2.65)-.29*Qt,qt+2.4*n0,F()*6.28,I(F,.05,.091),c0)}}}const vt=K(-1.64,.36,3.124),St=K(-1.48,-.05,3.018),yt=K(-1.454,-.247,2.862);Z(J,vt,.014,.011),Z(vt,St,.011,.009),Z(St,yt,.009,.008);const mt=s0(21962248);for(const[ot,gt,_t,It]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const dt=K(ot,gt,_t);Z(yt,dt,.007,.004);for(let At=0;At<7;At++){const qt=2.4*At,Bt=yt.clone().lerp(dt,I(mt,.31,.98)),jt=K(ot+It*Math.cos(qt),gt+.038*Math.sin(qt),_t+I(mt,-.107,.073));Z(Bt,jt,.003,.0015);const Ft=Math.round(34*G);for(let Wt=0;Wt<Ft;Wt++){nt.lerpVectors(Bt,jt,Math.sqrt((Wt+mt())/Ft));const xt=U0(mt,mt()<.39?2:1).multiplyScalar(I(mt,.73,1.48));A0(d,nt.x,nt.y,nt.z,I(mt,.87,2.73),qt+Wt*2.4,mt()*6.28,I(mt,.043,.079),xt)}}}}{const L=s0(21962287),F=s0(22872197),K=(yt,mt,ot)=>{const[gt,_t]=at(U,yt,-ot);return new tt(gt,mt,_t)},X=(yt,mt,ot,gt)=>T(yt.x,yt.y,yt.z,mt.x,mt.y,mt.z,ot,gt),Z=K(1.13,.31,.34),et=K(1.19,1.39,.27),Q=K(1.04,1.67,.236),J=K(.82,2.08,.268);X(Z,et,.032,.022),X(et,Q,.022,.016),X(Q,J,.016,.011);const ut=[[J,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[J,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Q,[[.81,1.92],[.69,1.86],[.65,1.61]]],[et,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[J,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[J,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Q,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[yt,mt]of ut){let ot=yt;for(const[gt,[_t,It]]of mt.entries()){const dt=K(_t,It,I(L,.295,.359));X(ot,dt,.011-.0015*gt,.009-.0014*gt);const At=It>2.3?10:4;for(let qt=0;qt<At;qt++){const Bt=ot.clone().lerp(dt,(qt+.5)/At),jt=K(_t+I(L,-.018,.098),It+I(L,Math.abs(_t)<.46?-.01:-.075,.132),I(L,.326,.459));X(Bt,jt,.004,.0018);const Ft=new tt;for(let xt=0;xt<Math.round(9*G);xt++)Ft.lerpVectors(Bt,jt,F()),A0(d,Ft.x,Ft.y,Ft.z,I(F,.42,2.41),xt*2.4,F()*6.28,I(F,.048,.103),U0(F,1));if(qt%4===0)continue;const Wt=jo(F);for(let xt=0;xt<Math.round(13*G);xt++)Ft.lerpVectors(Bt,jt,I(F,.42,1)),A0(x,Ft.x,Ft.y,Ft.z,F()*6,F()*6,F()*6,I(F,.027,.059),Wt.clone().multiplyScalar(I(F,.65,1.34)))}ot=dt}}const nt=s0(228741),vt=s0(219641),St=[[J,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[J,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Q,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Q,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[J,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[J,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[J,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[yt,mt]of St){let ot=yt;for(const[gt,_t]of mt){const It=K(gt,_t,I(nt,.355,.452));X(ot,It,ot===yt?.016:.01,.007);for(let dt=0;dt<8;dt++){const At=ot.clone().lerp(It,(dt+.5)/8),[qt]=M0(U,At.x,At.z),Bt=I(nt,-.132,.205),jt=K(qt+I(nt,-.094,.094),Math.max(Math.abs(qt)<.6?2.56:0,At.y+Bt),I(nt,.367,.592));X(At,jt,.004,.0015);const Ft=new tt;for(let Wt=0;Wt<Math.round(24*G);Wt++)Ft.lerpVectors(At,jt,vt()),A0(d,Ft.x,Ft.y,Ft.z,I(vt,.32,2.7),Wt*2.4,vt()*6,I(vt,.046,.091),U0(vt).multiplyScalar(I(vt,.86,1.72)));if(nt()<.17)for(let Wt=0;Wt<6;Wt++)Ft.lerpVectors(At,jt,I(vt,.7,1)),A0(x,Ft.x,Ft.y,Ft.z,vt()*6,vt()*6,vt()*6,I(vt,.026,.051),jo(vt))}ot=It}}}{const L=s0(22872196),F=new nn(1,7),K=F.getAttribute("position"),X=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.58);for(let ot=0;ot<K.count;ot++){const gt=K.getX(ot),_t=K.getY(ot),It=K.getZ(ot),dt=.014*Math.sin(13*gt+9*It+8*_t),At=X(_t),qt=.068*Math.sin(5*gt+1.7*It)+.044*Math.cos(8*It-3*gt),Bt=.86+.545*At+(.5+.5*At)*qt,jt=X0.smoothstep(At,-.96,-.08),Ft=X0.smoothstep(Bt,.427,.62),Wt=Ft*X0.smoothstep(gt,-.14,.75),xt=1.145+.125*jt+X(gt)*(.47+.111*jt+dt-.055*At*At)+Wt*(.269-.062*At+.026*Math.cos(8*It+4*_t)),Rt=-.56-.04*jt+X(It)*(.291+.024*jt+dt-.052*At*At)-Ft*(.042+.029*Math.max(0,-It))-.026*Wt,[Zt,n0]=at(U,xt,Rt);K.setXYZ(ot,Zt,Bt,n0)}F.computeVertexNormals(),v.push(F);const Z=new tt,et=new tt,Q=ot=>{const gt=3*Math.floor(ot()*K.count/3);Z.fromBufferAttribute(K,gt).lerp(et.fromBufferAttribute(K,gt+1),ot()),Z.lerp(et.fromBufferAttribute(K,gt+2),1-Math.sqrt(ot()))};for(let ot=0;ot<Math.round(4900*G);ot++){if(Q(L),Z.y<.522)continue;const gt=X0.smoothstep(Z.y,.34,1.4),_t=U0(L,2).multiplyScalar(I(L,.75,1.46)+gt*.69);A0(d,Z.x,Z.y,Z.z,I(L,.12,2.36),ot*2.4,L()*6.28,I(L,.052,.082),_t)}const J=s0(22872143);for(let ot=0;ot<38;ot++){const gt=.783+.835*(ot+J())/38,_t=.303*X0.smoothstep(gt,1.4,1.61),[It,dt]=at(U,gt,I(J,-.909,-.849)),[At,qt]=at(U,gt+_t+I(J,-.07,.117),I(J,-.995,-.944)),Bt=I(J,.524,.736),jt=.471;T(It,.349,dt,It,jt,dt,.006,.004),T(It,jt,dt,At,Bt,qt,.004,.002);for(let Ft=0;Ft<Math.round(37*G);Ft++){const Wt=J(),xt=U0(J,J()<.44?2:0).multiplyScalar(I(J,.82,1.51));A0(l,It+Wt*(At-It),jt+Wt*(Bt-jt),dt+Wt*(qt-dt),I(J,.31,2.24),Ft*2.4,J()*6,Math.min(.82*(jt+Wt*(Bt-jt)-.425),I(J,.043,.079)),xt)}}const ut=s0(25402196),nt=s0(21962286);for(let ot=0;ot<340;ot++){Q(nt);const[gt,_t]=M0(U,Z.x,Z.z);if(Z.y<.76||gt>.89||_t>-.51)continue;const[It,dt]=at(U,Math.max(.592,gt-I(nt,.08,.175)),_t-.066),At=Z.y+I(nt,-.018,.131);T(Z.x,Z.y,Z.z,It,At,dt,.005,.002);for(let qt=0;qt<Math.round(15*G);qt++){const Bt=nt();A0(l,Z.x+(It-Z.x)*Bt,Z.y+(At-Z.y)*Bt,Z.z+(dt-Z.z)*Bt,I(nt,.27,2.1),qt*2.4,nt()*6,I(nt,.045,.073),U0(nt,2))}if(ot%2)for(let qt=0;qt<5;qt++)A0(l,It,At,dt,nt()*6,qt*2.4,nt()*6,I(nt,.023,.045),U0(ut,2))}const vt=s0(21962327);for(let ot=0;ot<192;ot++){Q(vt);const[gt,_t]=M0(U,Z.x,Z.z);if(Z.y<.55||_t>-.77&&Z.y<1.25)continue;const[It,dt]=at(U,gt+I(vt,-.024,.024),Math.max(-1.023,_t-(_t<-.77?.044:.016))),At=Z.y+I(vt,.012,.061);T(Z.x,Z.y,Z.z,It,At,dt,.004,.002);const qt=3+Math.floor(vt()*4),Bt=_t<-.83&&gt>.89&&At>.77&&At<1.24&&(gt>1.58||ot%2===0),jt=Math.abs(gt-.85)<.035&&At>1.3&&At<1.4&&_t>-.86&&_t<-.68||Math.abs(gt-1.71)<.08&&At>1.37&&_t>-.8&&_t<-.71;for(let Ft=0;Ft<qt;Ft++){const Wt=I(vt,.68,1.25),xt=Bt?new P0(.49*Wt,.63*Wt,.99*Wt):U0(ut,2).multiplyScalar(Wt);jt&&xt.setRGB(.42*Wt,.56*Wt,.95*Wt),A0(Bt?g:l,It,At,dt,I(vt,.15,2.45),Ft*2.4+ot,vt()*6.28,I(vt,.021,.044),xt)}}const St=s0(22872146),yt=new Rh,mt=new bn;yt.direction.set(U.cx,0,U.cz);for(const[ot,gt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[_t,It]=at(U,ot+I(St,-.036,.051),-1.12);yt.origin.set(_t,gt-.052,It);let dt=1/0;for(let jt=0;jt<K.count;jt+=3)mt.setFromAttributeAndIndices(K,jt,jt+1,jt+2),yt.intersectTriangle(mt.a,mt.b,mt.c,!1,et)&&(dt=Math.min(dt,et.distanceTo(yt.origin)));if(!Number.isFinite(dt))continue;yt.at(dt,Z);const[At,qt]=at(U,ot,I(St,-1.026,-1.011));T(Z.x,Z.y,Z.z,At,gt,qt,.0038,.002);for(let jt=0;jt<8;jt++){const Ft=(jt+St())*.096,Wt=U0(St,2).multiplyScalar(I(St,.83,1.38));A0(l,Z.x+Ft*(At-Z.x),Z.y+Ft*(gt-Z.y),Z.z+Ft*(qt-Z.z),I(St,.33,2.18),jt*2.4,St()*6,I(St,.029,.046),Wt)}const Bt=4+Math.floor(4*St());for(let jt=0;jt<Bt;jt++){const Ft=2.4*jt,Wt=.025*Math.sqrt(jt/Bt),[xt,Rt]=at(U,ot+Wt*Math.cos(Ft),-1.036),Zt=gt+Wt*Math.sin(Ft);T(At,gt,qt,xt,Zt,Rt,.0016,.001);const n0=I(St,.89,1.38);A0(g,xt,Zt,Rt,I(St,.69,1.84),I(St,-.43,1.44),Ft,I(St,.016,.027),new P0(.46*n0,.61*n0,1.04*n0))}}}{const L=U,F=s0(21962287),K=s0(2287591),X=new nn(1,4),Z=X.getAttribute("position"),et=gt=>Math.sign(gt)*Math.pow(Math.abs(gt),.66);for(let gt=0;gt<Z.count;gt++){const _t=Z.getX(gt),It=Z.getY(gt),dt=Z.getZ(gt),At=.018*Math.sin(7*_t+9*dt+5*It),qt=1-.24*X0.smoothstep(It,-.36,.91),[Bt,jt]=at(L,-1-.035*It+et(_t)*(.251+At)*qt,-.43+et(dt)*(.134+At)*qt);Z.setXYZ(gt,Bt,.815+et(It)*(.462+At)-.044*_t+.028*dt,jt)}X.computeVertexNormals(),v.push(X);const Q=X.getAttribute("normal"),J=new tt,ut=new tt,nt=new tt,vt=new tt,St=new tt,yt=new tt,mt=new $e,ot=new bn;for(let gt=0;gt<Z.count;gt+=3){ot.setFromAttributeAndIndices(Z,gt,gt+1,gt+2),nt.fromBufferAttribute(Q,gt);const _t=-nt.x*L.cx-nt.z*L.cz,It=.18+.82*X0.smoothstep(_t,-.45,.68),dt=Math.floor(ot.getArea()*It*2950*Math.sqrt(G)+F());for(let At=0;At<dt;At++){if(J.lerpVectors(ot.a,ot.b,F()).lerp(ot.c,1-Math.sqrt(F())),J.y<.458)continue;vt.set(0,1,0),Math.abs(nt.y)>.94&&vt.set(1,0,0),vt.cross(nt).normalize().applyAxisAngle(nt,F()*Math.PI);const qt=X0.smoothstep(J.y+I(F,-.108,.108),.68,1.32),Bt=X0.smoothstep(.55*nt.y+.36*_t+I(K,-.42,.42),-.25,.93),jt=U0(F,2).multiplyScalar(I(F,.58,1.12)+.72*Bt+.19*qt);jt.r*=1.08+.34*Bt,jt.b*=.61,J.y>1.17&&F()<.1&&jt.setRGB(.37,.13,.036);for(const Ft of[-1,1]){St.copy(vt).multiplyScalar(Ft).applyAxisAngle(nt,I(K,-.51,.51)).addScaledVector(nt,I(F,.26,1.08)),St.y+=I(F,-.27,.31)+.54*qt,St.normalize(),yt.crossVectors(St,nt).normalize().applyAxisAngle(St,I(F,-.78,.78)),mt.makeBasis(yt,St,ut.crossVectors(yt,St));const Wt=I(F,.03,.051+.007*qt)*(.93+.18*Bt)*X0.smoothstep(J.y,.39,.49);mt.scale(ut.set(Wt*I(K,.68,1.05),Wt,Wt)).setPosition(J),l.add(mt,jt.clone().multiplyScalar(I(F,.64,1.26)))}}}}I0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Rf)I0(...L.from,...L.to,L.height,L.depth);for(const{at:[L,F],radius:K,height:X}of Lf){const Z=Math.max(2,Math.round((X-K)/(K*.4)));for(let et=0;et<Z;et++)q(L,K*.8+(X-K*1.65)*et/(Z-1),F,K*(.88+.12*Math.sin(Math.PI*(et+.6)/Z)),230,0,d,.085);E.push({x:L,z:F,r:K*.8})}for(const L of Cf)L.pollard?m0(...L.at,L.height,L.crown,!0):L0(...L.at,L.height,L.crown,L.lean);const Do=s0(2680);for(const L of Qf){const F=new Ss(L.path.map(Z=>new tt(...Z)));for(let Z=0;Z<12;Z++){const et=F.getPoint(Z/12),Q=F.getPoint((Z+1)/12);T(et.x,et.y,et.z,Q.x,Q.y,Q.z,.03-Z*.0018,.0282-Z*.0018)}const[K,X]=L.out;for(let Z=0;Z<L.leaves*G;Z++){const et=Math.pow(Do(),.75),Q=F.getPoint(et),J=Do()*Math.PI*2,ut=L.spread*Math.sqrt(Do())*(.65+.35*Math.sin(et*23)),nt=Math.cos(J)*ut,vt=Do()*Math.min(.42,L.spread*.7),St=Q.x-X*nt+K*vt,yt=Q.y+Math.sin(J)*ut,mt=Q.z+K*nt+X*vt;yt<.55||(Do()<L.pink?A0(x,St,yt,mt,Do()*6,Do()*6,Do()*6,I(Do,.05,.08),jo(Do)):A0(d,St,yt,mt,Do()*6,Do()*6,Do()*6,I(Do,.1,.16),U0(Do)))}}{const L=s0(220654),F=s0(220454),K=(J,ut,nt)=>(T(J.x,J.y,J.z,ut.x,ut.y,ut.z,nt,nt*.5),ut),X=new tt,Z=(J,ut,nt=!1,vt=1)=>{K(J,ut,.004);const St=F()*Math.PI*2,yt=Math.ceil(5*Math.sqrt(G));for(let mt=0;mt<yt;mt++){X.lerpVectors(J,ut,(mt+.55)/yt);for(let ot=0;ot<3;ot++){const gt=U0(F,2).multiplyScalar(vt*I(F,.86,1.48));gt.r*=1.18,A0(d,X.x,X.y,X.z,I(F,.51,1.83),St+2.094*ot+1.04*mt,I(F,-.54,.54),I(F,.075,.138),gt)}}if(nt){const mt=new P0(.85,.046,.068);for(let ot=0;ot<4;ot++)X.lerpVectors(J,ut,1-.053*ot),A0(g,X.x,X.y,X.z,I(F,.4,1.6),St+2.4*ot,.18,I(F,.023,.035),mt.clone().multiplyScalar(I(F,.81,1.25)))}},{inset:et,height:Q=.9}=Y1;for(const J of Y1.edges){const{len:ut,point:nt}=An[J],vt=ut-(J===2?.7:J===8?1.06:.18);for(let St=J===4?.7:.25;St<vt;St+=I(L,.12,.28)){const[yt,mt]=nt(St,et+I(L,-.16,.16)),ot=new tt(yt,ro+Q-.17,mt),gt=J===6?ut-St:J===7?St:2,_t=.27+.73*X0.smoothstep(gt,.17,.98),It=(J===2&&St>.52?.26:.15)*L(),dt=K(ot,ot.clone().add(new tt(.03,(.16+It)*_t,.01)),.009);for(let At=0;At<6;At++){const qt=At*2.4+St,Bt=At%2===0,jt=Bt?ot.clone().lerp(dt,.26+.1*At):dt,Ft=jt.clone().add(new tt(.13*Math.cos(qt),(I(L,.04,.19)+(Bt?.06:0))*_t,.13*Math.sin(qt)));Z(jt,Ft,!1,Bt?.66:.93)}}}for(const J of Ze.shrubs){if(J.kind!=="oleander")continue;const[ut,nt]=J.at,vt=J.scale,St=new tt(ut,ro-.02,nt);for(let yt=0;yt<11;yt++){const mt=yt*2.4,ot=vt*I(L,.06,.36),gt=K(St,new tt(ut+ot*Math.cos(mt),ro+vt*I(L,.89,1.33),nt+ot*Math.sin(mt)),.017);W(gt.x,gt.y,gt.z,.16*vt,1.15);for(let _t=0;_t<12;_t++){const It=mt+_t*2.4,dt=vt*I(L,.09,.27),At=gt.clone().add(new tt(dt*Math.cos(It),vt*I(L,.05,.3),dt*Math.sin(It)));Z(gt,At,L()<.14)}}}for(const J of[2,4]){const{point:ut,len:nt}=An[J],vt=s0(220600+J),St=(yt,mt,ot)=>{const[gt,_t]=ut(J===2?nt-yt:yt,et+mt);return new tt(gt,ro+ot,_t)};for(let yt=0;yt<15;yt++){const mt=yt*2.4,ot=.2+.046*yt,gt=K(St(.62,0,ot-.09),St(.5,.14*Math.sin(mt),ot+.052),.008);for(let _t=0;_t<6;_t++){const It=ot+I(vt,.08,.23);Z(gt,St(I(vt,.43,.55),I(vt,-.21,.21),It))}}}}{const L=s0(22060409),F=s0(22060410),K=(xt,Rt,Zt,n0)=>{const[o0,Qt]=An[xt].point(Rt,Zt);return new tt(o0,ro+n0,Qt)},X=(xt,Rt,Zt)=>(T(xt.x,xt.y,xt.z,Rt.x,Rt.y,Rt.z,Zt,Zt*.65),Rt),Z=new P0(.75,.031,.038),et=new P0(.51,.57,.96),Q=(xt,Rt,Zt,n0,o0)=>{X(xt,Rt,.0045);const Qt=Math.ceil(5*Math.sqrt(G)),c0=new tt,i0=U0(F,F()<.55?2:1).multiplyScalar(I(F,.79,1.46));i0.r*=1.31,i0.g*=.77;for(let b0=0;b0<Qt;b0++){c0.lerpVectors(xt,Rt,(b0+.7)/Qt);for(const j0 of[-1,1])A0(l,c0.x,c0.y,c0.z,n0+I(F,-.46,.46),Zt+j0*I(F,.31,1.22),I(F,-.55,.55),I(F,.068,.099),i0.clone().multiplyScalar(I(F,.83,1.32)));o0&&b0>=Qt-3&&A0(g,c0.x,c0.y,c0.z,I(F,.64,1.66),Zt+I(F,-1.3,1.3),b0*1.4,I(F,.025,.046),o0)}};for(const[xt,Rt,Zt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:n0,dz:o0}=An[xt],Qt=Math.atan2(-o0,n0),c0=K(xt,Rt,.43,I(L,.27,.51)),i0=X(c0,K(xt,Rt,.075,I(L,.213,.285)),.011),b0=I(L,-.074,.074),j0=X(i0,K(xt,Rt+b0,-.104,.182),.008);for(const _0 of[-1,0,1]){const N0=Rt+b0+_0*I(L,.062,.126),oe=.06+Zt+(_0===0?0:I(L,.015,.074));Q(j0,K(xt,N0,-.15,oe),Qt+_0*.75,I(L,1.43,2.46)+(.075-Zt)*4)}}const J=Ze.shrubs.find(xt=>xt.id==="np-terrace-oleander-1"),[ut,nt]=J.at,vt=s0(22061125),St=new tt(ut,ro-.02,nt);for(let xt=0;xt<11;xt++){const Rt=xt*2.4,Zt=I(vt,.1,.355),n0=I(vt,1.31,1.87),o0=(b0,j0)=>new tt(ut+b0*Math.cos(Rt),ro+j0,nt+b0*Math.sin(Rt)),Qt=X(St,o0(Zt*.45,.79),.023),c0=X(Qt,o0(Zt,n0-.3),.015),i0=X(c0,o0(Zt*.91,n0),.009);for(let b0=0;b0<12;b0++){const j0=c0.clone().lerp(i0,b0/11),_0=Rt+b0*2.4,N0=I(vt,.1,.207),oe=j0.clone().add(new tt(N0*Math.cos(_0),I(vt,.033,.208),N0*Math.sin(_0)));Q(j0,oe,Math.PI/2-_0,I(vt,.46,1.53),b0>5&&vt()<.26?Z:void 0)}}const yt=An[16],mt=Math.atan2(yt.dz,-yt.dx),ot=(xt,Rt,Zt=.32)=>K(16,yt.len+xt,Zt,Rt);let gt=ot(.37,-.02);const _t=s0(22060438);for(let xt=1;xt<=11;xt++){const Rt=1.91*(xt+I(_t,-.23,.16))/11,Zt=gt;gt=X(Zt,ot(.37+.063*Math.sin(xt*1.6),Rt),.026-.0014*xt);for(let n0=0;n0<5;n0++){const o0=(xt*5+n0)*2.4,Qt=I(_t,.68,1),c0=Zt.clone().lerp(gt,I(_t,.08,.97)),i0=.37+.215*Qt*Math.cos(o0),b0=.39+.133*Qt*Math.sin(o0),j0=Math.min(1.95,c0.y-ro+I(_t,.06,.26)),_0=ot(i0,j0,b0);Q(c0,_0,mt+o0,.81);for(const N0 of[-1,1]){const oe=ot(i0+N0*I(_t,.036,.084),Math.min(2.04,j0+I(_t,-.075,.174)),b0+I(_t,-.035,.047));Q(_0,oe,mt+o0+N0*.83,I(_t,.48,1.88),xt>3&&_t()<.44?et:void 0)}}}for(let xt=1;xt<=9;xt++){const Rt=.37-.16*xt;gt=X(gt,ot(Rt,2.025+.024*Math.sin(xt)),.011);for(let Zt=0;Zt<5;Zt++){const n0=ot(Rt+I(L,-.11,.08),I(L,1.78,2.04),I(L,.285,.47));Q(gt,n0,mt+I(L,-1.51,1.51),2.16,L()<.24?et:void 0)}}const It=s0(22060960),dt=s0(22060961),At=ot(.54,-.025,.59),qt=new P0(.93,.92,.92);for(const[xt,Rt,Zt,n0]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const o0=X(At,ot(xt,Rt,Zt),.012+.018*n0);W(o0.x,o0.y,o0.z,n0*.72,1.23);const Qt=I(It,-.087,.085);for(let c0=0;c0<17;c0++){const i0=c0*2.4+Rt*7,b0=I(It,-.6,1),j0=n0*Math.sqrt(1-b0*b0)*I(It,1.04,1.38),_0=ot(xt+j0*Math.cos(i0)+Qt*b0,Rt+n0*b0*1.38,Zt+j0*Math.sin(i0)),N0=Rt>.36&&It()<(Rt>1?.64:.29);if(Q(o0,_0,mt+i0,I(It,.48,1.54),N0?It()<.35?qt:et:void 0),N0&&b0>-.35){const oe=_0.clone().sub(o0).normalize(),re=dt()<.42?4:2;for(let J0=0;J0<re;J0++){const ne=i0+J0*2.4,Ie=_0.clone().addScaledVector(oe,I(dt,.024,.041));Ie.x+=.021*Math.cos(ne),Ie.z+=.021*Math.sin(ne),Ie.y+=I(dt,-.012,.012),X(_0,Ie,.0018),A0(g,Ie.x,Ie.y,Ie.z,I(dt,.62,1.63),ne,I(dt,-.55,.55),I(dt,.028,.042),dt()<.49?qt:et)}}}}const Bt=s0(22040670);for(const{joint:xt,side:Rt,node:Zt}of E0){const n0=xt.y>3.81,o0=xt.y<2.87,Qt=Rt<0?.024:-.114,c0=X(xt,Zt(Qt,xt.y+.063,.28),.013);if(n0||o0){const i0=X(c0,Zt(.16,xt.y+.034,.47),.009),b0=n0?.134:.107;W(i0.x,i0.y,i0.z,b0,.92);for(let j0=0;j0<19;j0++){const _0=j0*2.4,N0=Zt(.21+.162*Math.cos(_0),xt.y+I(Bt,-.034,.144),.52+.172*Math.sin(_0));Q(i0,N0,_0,I(Bt,.5,1.79))}}for(let i0=0;i0<12;i0++){const b0=I(Bt,-.052,.207),j0=n0||o0?I(Bt,.064,.42):Qt+I(Bt,-.032,.022),_0=Zt(j0,xt.y+b0,I(Bt,.35,.62));X(c0,_0,.005);const N0=Math.ceil(8*Math.sqrt(G)),oe=(n0||xt.y>3.46||o0)&&Bt()<(n0?.72:.28),re=i0*2.4;for(let J0=0;J0<N0;J0++){const ne=c0.clone().lerp(_0,(J0+.72)/N0);A0(l,ne.x,ne.y,ne.z,I(F,.48,1.91),re+2.4*J0,I(F,-.63,.63),I(F,.058,.088),U0(F,1)),J0%2===0&&A0(l,ne.x,ne.y,ne.z,I(F,.9,2.19),re+2.4*J0+Math.PI,I(F,-.55,.55),I(F,.059,.087),U0(F,2)),oe&&J0>=N0-3&&A0(x,ne.x,ne.y,ne.z,F()*6,re+2.4*J0,F()*6,I(F,.04,.059),jo(F))}}}const jt=s0(22060755),Ft=K(0,.47,.48,-.025),Wt=X(Ft,K(0,.38,.44,.31),.024);for(const[xt,Rt,Zt,n0]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const o0=X(Wt,K(0,Math.max(.09,xt*.82),.22,Math.max(.3,Zt*.83)),.014),Qt=X(o0,K(0,xt,Rt,.27+Math.max(0,Zt*.66)),.009),c0=X(Qt,K(0,xt,Rt,Zt),.007);for(let i0=0;i0<12;i0++){const b0=i0<4?o0.clone().lerp(Qt,(i0+1)/4):Qt.clone().lerp(c0,(i0-3)/8),j0=i0*2.4+xt*3,_0=I(jt,.086,.164),N0=b0.clone().add(new tt(_0*Math.cos(j0),I(jt,-.095,.17),_0*Math.sin(j0)));if(N0.y<ro+.17&&(Rt<0?N0.x=Math.max(N0.x,K(0,xt,-.085,0).x):N0.z=Math.max(N0.z,K(0,-.09,Rt,0).z)),Q(b0,N0,j0,I(jt,.46,2.43)),jt()<n0){const oe=jo(jt);for(let re=0;re<5;re++){const J0=b0.clone().lerp(N0,.6+.1*re);A0(x,J0.x,J0.y,J0.z,jt()*6,re*2.4,jt()*6,I(jt,.038,.064),oe)}}}}}const W1=new gr(1,1,2,6),ec=W1.getAttribute("position");for(let L=0;L<ec.count;L++){const F=Math.floor(L/3)/6,K=ec.getX(L)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);ec.setXYZ(L,K,F,-.19*F*F+.018*Math.abs(K))}W1.computeVertexNormals();const Wi=new Io(W1,t.fronds);{const L=Ol.find(ut=>ut.id==="o13"),F=H0([L.x,L.z],[kt.ax,kt.az]),K=s0(31692205),X=s0(3170);E.push({x:L.x,z:L.z,r:.3});const Z=(ut,nt)=>{const vt=ut instanceof tt,St=!vt&&nt<.6,yt=vt?34:St?44:198,mt=vt?.12*nt:.39*nt/ut.getLength(),ot=K()*2*Math.PI;for(let gt=0;gt<yt;gt++){const _t=gt/yt,It=(vt?1.83:St?1.18:2.85)*_t+I(K,-.07,.1),dt=nt*I(K,.82,1.1)*(.79+.21*Math.sin(_t*Math.PI)),At=new $e().makeRotationFromEuler(new vr(-It,ot+2.4*gt+K()*.15,I(K,-.19,.19),"YXZ"));At.scale(new tt(dt*(vt?.34:.091),dt,dt));const qt=vt?ut.clone().setY(ut.y-_t*mt):ut.getPointAt(1-_t*mt);At.setPosition(qt);const Bt=vt?new P0(.17,.3,.243):new P0(.111,.195,.047);Bt.multiplyScalar(I(K,.72,1.23)*(1.08-.55*_t)),Wi.add(At,Bt)}},et=(ut,nt)=>{const vt=zt(ut.map(([St,yt,mt,ot])=>{const[gt,_t]=M0(y0,...at(F,St,yt));return[gt,_t,mt,ot]}),M);Z(vt,nt)};et([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),et([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),et([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),et([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),et([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),et([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[ut,nt,vt,St]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[yt,mt]=at(F,ut,nt);T(yt,0,mt,yt,vt,mt,.086,.06),Z(new tt(yt,vt,mt),St)}const[Q,J]=ai;for(const[ut,nt,vt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[St,yt]=at(F,ut,nt),mt=vt*.82;W(St,mt,yt,vt,.95),b.push(new Xs(1,12,6).scale(vt,.048,vt).translate(St,0,yt));for(let ot=0;ot<4300*vt*vt*(.6+.4*G);ot++){const gt=I(X,-.82,1),_t=X()*2*Math.PI,It=vt*Math.sqrt(1-gt*gt),dt=St+It*Math.sin(_t),At=yt+It*Math.cos(_t),qt=mt+.94*vt*gt;if(Math.hypot(dt-L.x-Q,At-L.z-J)<.36)continue;const Bt=Math.acos(gt);if(A0(l,dt,qt,At,Bt+I(X,-.64,.64),_t,X()*6,I(X,.053,.098),U0(X,1)),gt<-.22||X()>.116)continue;const jt=new tt(dt,qt,At);jt.y+=.046,jt.x+=.045*Math.sin(_t),jt.z+=.045*Math.cos(_t),T(St+.87*(dt-St),mt+.87*(qt-mt),yt+.87*(At-yt),jt.x,jt.y,jt.z,.0028,.0016);for(let Ft=0;Ft<7;Ft++){const Wt=Ft?.017:0,xt=new P0(.9,I(X,.19,.45),I(X,.61,.85));A0(g,jt.x+Wt*Math.cos(Ft),jt.y+(Ft?0:.007),jt.z+Wt*Math.sin(Ft),Bt*.61,_t,X()*.47,.014,xt)}}}}zu({deckRow:[ae.x0+.6,a2,ae.z1-.55],leaf:d,hedge:l,bract:x,flower:g,cores:v,density:G,place:A0,trunk:T});const Ri=new Io(W1,t.fronds);{const L=s0(22040816),F=(Z,et,Q,J,ut)=>{const nt=An[10],vt=zt([0,.43,1].map(St=>{const[yt,mt]=nt.point(Z+ut*St*St,et+.065*St),[ot,gt]=M0(y0,yt,mt);return[ot,gt,ro-.04+(Q+.04)*St,.049-.022*St]}),M);for(let St=0;St<102;St++){const yt=St/102,mt=J*I(L,.74,1.05)*(.77+.23*Math.sin(yt*Math.PI)),ot=new $e().makeRotationFromEuler(new vr(-yt*2.68+I(L,-.13,.09),2.4*St+L()*.19,I(L,-.18,.18),"YXZ"));ot.scale(new tt(mt*.082,mt,mt)),ot.setPosition(vt.getPointAt(1-.18*yt/Q));const gt=new P0(.27,.32,.085).multiplyScalar(I(L,.71,1.26)*(1-.48*yt));Ri.add(ot,gt)}};F(3.48,1.66,1.86,.46,.08),F(3.48,1.96,1.27,.51,-.05),F(-.11,1.81,2.2,.51,-.1);const K=s0(22060625),X=s0(22040813);for(const Z of[-1,1]){const et=E0.filter(ot=>ot.side===Z).pop();if(!et)continue;const{joint:Q,node:J}=et,ut=Z<0,nt=(ot,gt,_t)=>(T(ot.x,ot.y,ot.z,gt.x,gt.y,gt.z,_t,_t*.66),gt),vt=nt(Q,J(-.08,4.03,.54),.021),St=new tt,yt=(ot,gt,_t)=>{let It=ot;for(const[dt,At,qt]of gt){const Bt=nt(It,J(dt,At,qt),_t);_t*=.76;const jt=8+Math.floor(K()*5);for(let Ft=0;Ft<jt;Ft++){const Wt=It.clone().lerp(Bt,(Ft+K())/jt),xt=(Ft%2?1:-1)*I(K,.11,.26),Rt=K()<.35,Zt=At+I(K,-.17,.17),n0=I(K,.61,.96),o0=nt(Wt,J(dt+xt*.42,Math.max(3.92,Zt),n0),.005),Qt=nt(o0,J(X0.clamp(dt+xt,ut?-1.1:-.74,.65),Math.max(3.85,Zt+(Rt?-.2:.13)),n0+I(K,-.13,.14)),.003),c0=K()<(ut?.73:.49),i0=Math.ceil(9*Math.sqrt(G));for(let b0=0;b0<i0;b0++){const j0=(b0+.83)/i0;j0<.5?St.lerpVectors(Wt,o0,j0*2):St.lerpVectors(o0,Qt,j0*2-1);const _0=2.4*b0+Ft;for(const N0 of[_0,_0+Math.PI])A0(d,St.x,St.y,St.z,I(X,.72,2.36),N0,I(X,-.61,.61),I(X,.082,.138),U0(X,b0<i0/2?1:0));c0&&b0>=i0-3&&A0(x,St.x,St.y,St.z,X()*6,_0,X()*6,I(X,.054,.083),jo(X))}}It=Bt}return It},mt=yt(vt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(ut){const ot=yt(mt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);yt(ot,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),yt(ot,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),yt(mt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),yt(vt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else yt(mt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),yt(mt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),yt(mt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),yt(vt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const rh=[d.build("leaves"),l.build("hedge-leaves"),p.build("big-leaves"),x.build("bougainvillea"),g.build("flowers"),i.build("fan-palms"),c.build("feather-palms"),h.build("feathery-trees"),f.build("blades"),u.build("lawn-tufts"),w.build("fallen-petals"),y.build("dry-leaves"),z.build("herbs"),ct.build("elena-straps"),Wi.build("north-garden-yucca"),Ri.build("north-terrace-yuccas")];if(m.vertexCount){const L=new Y0(m.build(),t.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of rh)L&&a.add(L);const Es=(L,F,K)=>{if(!L.length)return;const X=Kn(L),Z=new Y0(X,F);Z.castShadow=!0,Z.receiveShadow=!0,Z.name=K,a.add(Z)};return Es(M,t.bark,"trunks"),S.length&&Es(S,_r(new P0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),aa.push(...st),Es(aa,_r(new P0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Es(P,t.palmBark,"palm-trunks"),Es(A,t.foliageCore,"hedge-cores"),Es(v,t.foliageCore,"foliage-cores"),Es(b,t.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:_}}function Kn(t){const o=[],e=[],n=[],s=[];for(const r of t){const d=(r.index,r),l=o.length/3,p=d.getAttribute("position"),x=d.getAttribute("normal"),g=d.getAttribute("uv");for(let i=0;i<p.count;i++)o.push(p.getX(i),p.getY(i),p.getZ(i)),x?e.push(x.getX(i),x.getY(i),x.getZ(i)):e.push(0,1,0),g?n.push(g.getX(i),g.getY(i)):n.push(0,0);if(d.index)for(let i=0;i<d.index.count;i++)s.push(d.index.getX(i)+l);else for(let i=0;i<p.count;i++)s.push(l+i);r.dispose()}const a=new qo;return a.setAttribute("position",new Ae(o,3)),a.setAttribute("normal",new Ae(e,3)),a.setAttribute("uv",new Ae(n,2)),a.setIndex(o.length/3>65535?new Z2(s,1):new K2(s,1)),a.computeBoundingSphere(),a}let Oe=[],ba=[];function cn(t,o,e,n,s=28){const a=new Fr(t.map(([r,d])=>new Pe(r,d)),s);return a.translate(o,e,n),a}function ri(t,o,e=0){for(const n of rn)if(Ms(n,t,o).d<=n.hw+e)return!0;for(const n of _o)if(Ro(n,t,o,e))return!0;return t>ae.x0-e&&t<ae.x1+e&&o>ae.z0-e&&o<ae.z1+e}function Wu(){const t=[];for(const e of rn)for(const n of F3(e,e.front))t.push([Ao(n)]);t.push([Ao(ke(y0,-2.6,Yo+.01,-O0-.3,O0+.3))]);for(const{side:e,bays:n}of Na)for(const s of n)t.push([Ao(ke(y0,s-na/2-.04,s+na/2+.04,e*(O0+.25),e*(O0+P1+.12)))]);t.push([Ao(ke(y0,Ce.a0,Ce.a1,-Ce.hw,Ce.hw))]),t.push([Ao(ke(y0,so.a0-.01,so.a1+.3,-1.7-.32,so.hw+.32))]),t.push([Ao(ke(Xe,-1,No+1.05,-Me-.3,Me+.3))]),t.push([Ao([[ae.x0,ae.z0],[ae.x1,ae.z0],[ae.x1,ae.z1],[ae.x0,ae.z1]])]);for(const e of jr)t.push([Ao(e)]);t.push([Ao(_i)]),t.push([Ao(ke(q1,-.4,4.55,-.6,.6))]),t.push([Ao(ke(Re,-1.2,Fo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Ao(o)]),t}function Ao(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function j2(t,o,e){for(const n of t){if(!Se(o,e,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Se(o,e,n[a])&&(s=!0);if(!s)return!0}return!1}function vo(t){return(o,e,n,s,a,r,d)=>{const l=(e+n)/2,p=(s+a)/2,x=t.p[0]+t.d[0]*l+t.n[0]*p,g=t.p[1]+t.d[1]*l+t.n[1]*p;o.obox(x,g,t.d[0],t.d[1],Math.abs(n-e),Math.abs(a-s),r,d)}}function Ru(t){const o=Ze.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,a=Math.cos(s),r=Math.sin(s),d=o.height+.963-.82;t.painted.obox(e,n,a,-r,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(i,c)=>new tt(e+a*i+r*c,d+.3,n-r*i+a*c),x=18;for(const i of[-.48,.48]){const c=p(i,0),f=cn(l,c.x,d,c.z,x),{position:h,normal:u,uv:v}=f.attributes,b=t.painted.vertexCount;for(let y=0;y<h.count;y++)t.painted.vertex([h.getX(y),h.getY(y),h.getZ(y)],[u.getX(y),u.getY(y),u.getZ(y)],v.getX(y),v.getY(y));const w=f.index;for(let y=0;y<w.count;y+=3)t.painted.tri(b+w.getX(y),b+w.getX(y+1),b+w.getX(y+2));f.dispose();for(const[y,z,k]of[[.41,.14,!1],[.15,1.29,!0]]){const m=Array.from({length:x},(M,S)=>{const P=2*Math.PI*S/x;return[c.x+y*Math.sin(P),c.z+y*Math.cos(P)]});t.painted.horizontal(m,d+z,k)}}const g=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const i of g.slice(1,3))Oe.push(new Xs(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<g.length;i++)Oe.push(new Ps(new J2(g[i-1],g[i]),1,.022,8,!1))}function Cu(t,o,e,n,s,a){const r=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=r(e,.02),l=r(n,.02),p=r(n,a),x=r(e,a),g=s-a*.38;t.awning.quad([d[0],s,d[1]],[x[0],g,x[1]],[p[0],g,p[1]],[l[0],s,l[1]]),t.awning.quad([x[0],g,x[1]],[x[0],g-.2,x[1]],[p[0],g-.2,p[1]],[p[0],g,p[1]]);const i=vo(o);for(const c of[e+.05,n-.05])i(t.ironB,c-.01,c+.01,0,a,g-.02,g)}function Lu(t,o,e,n,s){const a=vo(o),r=s/2;Xo(t,a,e,.85,n+.1,n+2.15),a(t.timberDark,e-r,e+r,0,.95,n-.12,n);for(const f of[e-r+.1,e,e+r-.1])a(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);a(t.timber,e-r,e+r,.88,.95,n+.95,n+1);for(let f=e-r+.04;f<=e+r-.03;f+=.12)a(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){a(t.timber,e+f*r-.035,e+f*r+.035,0,.95,n+.95,n+1);for(let h=.08;h<.9;h+=.12)a(t.ironB,e+f*r-.009,e+f*r+.009,h-.009,h+.009,n,n+.95)}if(tc(o))return;const d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=n+2.55,p=d(e-r-.15,0),x=d(e+r+.15,0),g=d(e+r+.15,1.15),i=d(e-r-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[g[0],l-.42,g[1]],[x[0],l,x[1]],[p[0],l,p[1]],[0,0],[s+.3,0],[s+.3,c],[0,c]),t.soffit.quad([p[0],l-.05,p[1]],[x[0],l-.05,x[1]],[g[0],l-.46,g[1]],[i[0],l-.46,i[1]]),a(t.terra,e-r-.15,e+r+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])a(t.timberDark,e+f*(r+.05)-.05,e+f*(r+.05)+.05,0,1.05,l-.5,l-.42),a(t.timberDark,e+f*(r+.05)-.04,e+f*(r+.05)+.04,0,.08,l-1.1,l-.42)}function Fu(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new _1(t);return e.colorSpace=yi,e.anisotropy=4,T0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Cc(t,o,e,n,s=t.pane){const a=n-.51,[r,d]=at(o,e,0);for(const l of[-.077,.077])for(const p of[-.077,.077])Q0(t.ironB,o,e+l-.006,e+l+.006,p-.006,p+.006,a,a+.245);if(o===y0){Oe.push(cn([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,a+.202,d));for(const[g,i]of[[.252,.132],[.28,.084],[.345,.019]])Oe.push(new ps(i,.004,6,24).rotateX(Math.PI/2).translate(r,a+g,d));const l=ke(o,e-.074,e+.074,-.074,.074);for(let g=0;g<l.length;g++){const[i,c]=l[g],[f,h]=l[(g+1)%l.length];s.quad([i,a,c],[f,a,h],[f,a+.244,h],[i,a+.244,c])}t.ironB.horizontal(ke(o,e-.083,e+.083,-.083,.083),a+.244,!1);let p=ke(o,e-.09,e+.09,-.09,.09),x=a-.012;for(const[g,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=ke(o,e-g,e+g,-g,g);for(let f=0;f<4;++f){const h=(f+1)%4;t.ironB.quad([p[f][0],x,p[f][1]],[p[h][0],x,p[h][1]],[c[h][0],a-i,c[h][1]],[c[f][0],a-i,c[f][1]])}p=c,x=a-i}t.ironB.horizontal(p,x,!1)}else Q0(t.pane,o,e-.074,e+.074,-.074,.074,a,a+.245);Q0(t.ironB,o,e-.09,e+.09,-.09,.09,a-.012,a+.01),Oe.push(cn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,d)),o===y0?Oe.push(cn([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,a-.07,d)):Oe.push(cn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,d))}function W2(t,o,e,n,s,a,r,d){const l=[o.d[0]*Math.cos(r)*d+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*d+o.n[1]*Math.sin(r)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,x=o.p[1]+o.d[1]*e+o.n[1]*.03,g=p+l[0]*(n/2),i=x+l[1]*(n/2),c=[l[0]*d,l[1]*d];t.timber.obox(g,i,c[0],c[1],n,.035,s,s+.06),t.timber.obox(g,i,c[0],c[1],n,.035,a-.06,a);for(const f of[-1,1])t.timber.obox(g+l[0]*f*(n/2-.025),i+l[1]*f*(n/2-.025),c[0],c[1],.05,.035,s,a);for(let f=s+.08;f<a-.08;f+=.055)t.timber.obox(g,i,c[0],c[1],n-.08,.026,f,f+.035)}function co(t,o,e,n,s,a,r,d=t.timber){o(d,e,e+.05,r,r+.035,s,a),o(d,n-.05,n,r,r+.035,s,a),o(d,e,n,r,r+.035,s,s+.06),o(d,e,n,r,r+.035,a-.06,a);for(let p=s+.08;p<a-.08;p+=.055)o(d,e+.04,n-.04,r+.005,r+.035-.004,p,p+.035)}function Wr(t,o,e,n,s,a,r,d=!1){const l=n/2+.06,p=.016,x=d?-.005:.01;for(let g=e-l+.05;g<=e+l-.04;g+=.105)o(t.ironG,g-p/2,g+p/2,r-p,r,s-.02,a+.02);for(const g of[s+.05,(s+a)/2,a-.05])o(t.ironG,e-l,e+l,r-p*1.4,r+.004,g-.012,g+.012),o(t.ironG,e-l-.01,e-l+.01,x,r,g-.01,g+.01),o(t.ironG,e+l-.01,e+l+.01,x,r,g-.01,g+.01);if(d)for(const g of[e-l,e+l])o(t.ironG,g-.008,g+.008,r-p,r,s-.02,a+.02);else for(let g=s+.2;g<a-.1;g+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,r,g-.008,g+.008),o(t.ironG,e+l-.008,e+l+.008,.02,r,g-.008,g+.008);o(t.painted,e-l-.08,e+l+.08,0,r+.07,a+.03,a+.1),o(t.painted,e-l-.04,e+l+.04,0,r+.04,a+.1,a+.15),o(t.terra,e-l-.05,e+l+.05,0,r+.05,s-.1,s-.03)}function Xo(t,o,e,n,s,a){const r=n/2,d=.17;o(t.glass,e-r,e+r,-.02,.006,s,a),o(t.painted,e-r-.12,e-r,0,d,s-.02,a+.12),o(t.painted,e+r,e+r+.12,0,d,s-.02,a+.12),o(t.painted,e-r-.12,e+r+.12,0,d,a,a+.12),o(t.painted,e-r-.17,e+r+.17,0,d-.03,a+.12,a+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,a),o(t.timberDark,e-r,e+r,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(t.terra,e-r-.14,e+r+.14,0,d+.07,s-.06,s),o(t.painted,e-r-.1,e+r+.1,0,d-.02,s-.11,s-.06)}function Nu(t,o,e,n,s){const a=n/2,r=2.12,d=s()<.7?t.timber:t.timberDark;o(d,e-a,e+a,-.04,0,0,r);const l=n>1.15?2:1,p=n/l;for(let x=0;x<l;x++){const g=e-a+x*p;for(let i=0;i<3;i++){const c=.18+i*.64;o(d,g+.09,g+p-.09,0,.022,c,c+.52)}o(t.ironB,g+p*(x===0?.85:.15)-.015,g+p*(x===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),o(t.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),o(t.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),o(t.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),o(t.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),o(t.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),o(t.terra,e-a-.05,e+a+.05,0,.34,0,.11),o(t.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),o(t.coir,e-a+.08,e+a-.08,.36,.86,0,.018),o(t.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),o(t.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),o(t.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),o(t.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function Hl(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function ci(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Yl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Vu(t,o,e){const n=vo(o),s=(c,f,h=0)=>[o.p[0]+c*o.d[0]+h*o.n[0],f,o.p[1]+c*o.d[1]+h*o.n[1]],a=e?3.01:3.45,r=e?5.035:4.62,d=.1,l=-.17,p=e?.84:.76,x=e?.11:.98,g=x+p+(e?.3:.18),i=(c,f,h,u=h,v=o.H)=>{t.stucco.quadUV(s(f,u),s(c,h),s(c,v),s(f,v),[o.len-f,u],[o.len-c,h],[o.len-c,v],[o.len-f,v])};i(0,o.len,-.02,-.02,a),i(0,x,a),i(x+p,g,a),i(g+p,o.len,a);for(const c of[x,g]){const f=c+p;t.stucco.quad(s(c,a,l),s(c,a),s(c,r),s(c,r,l)),t.stucco.quad(s(f,a),s(f,a,l),s(f,r,l),s(f,r)),n(t.painted,c,f,l,.018,a-.036,a),t.painted.quad(s(c,a-.036),s(c,a-.036,.018),s(f,a-.036,.018),s(f,a-.036));const h=w=>r+4*d*w*(1-w);for(let w=0;w<12;w++){const y=c+p*w/12,z=c+p*(w+1)/12,k=h(w/12),m=h((w+1)/12);i(y,z,k,m),t.stucco.quad(s(y,k,l),s(y,k),s(z,m),s(z,m,l)),t.timberDark.quad(s(z,r-.04,l),s(y,r-.04,l),s(y,k,l),s(z,m,l))}t.glass.quad(s(f,a,l),s(c,a,l),s(c,r-.04,l),s(f,r-.04,l)),n(t.timberDark,c,f,l,-.08,r-.055,r-.024),t.timberDark.quad(s(c,r-.055,l),s(c,r-.055,-.08),s(f,r-.055,-.08),s(f,r-.055,l));for(const w of[c,f-.032])n(t.timberDark,w,w+.032,l,-.08,a,r-.055);const u=e?.385:.345,v=a+.014,b=r-.059;for(const w of[!1,!0]){const y=!e&&w&&c===x?80*Math.PI/180:0,z=Math.cos(y),k=Math.sin(y),m=w?f-.033-u*z:c+.033,M=-.073+u*k,S=(q,j,R)=>s(m+q*z+R*k,j,M-q*k+R*z),[P,,A]=S(0,0,0),E=vo({p:[P,A],d:[o.d[0]*z-o.n[0]*k,o.d[1]*z-o.n[1]*k],n:[o.n[0]*z+o.d[0]*k,o.n[1]*z+o.d[1]*k]}),_=w?f-.033:c+.033;for(const q of[v+.12,b-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const G=.036,T=(q,j,R,C)=>{E(t.timber,q,j,-.019,.019,R,C),t.timber.quad(S(q,R,-.019),S(q,R,.019),S(j,R,.019),S(j,R,-.019))};T(0,G,v,b),T(u-G,u,v,b);const D=(v+b)/2,W=e?21:11;for(const[q,j]of[[v,v+.05],[D-.03,D+.03],[b-.05,b]])T(G,u-G,q,j);for(const q of[v+.05,D+.03])for(let j=0;j<W;j++){const R=q+.003+j*(e?.0425:.041),C=G,V=u-G;t.timber.quad(S(V,R,.015),S(C,R,.015),S(C,R+.032,-.014),S(V,R+.032,-.014)),t.timberDark.quad(S(C,R,.015),S(V,R,.015),S(V,R+.026,-.014),S(C,R+.026,-.014)),t.timberDark.quad(S(C,R+.026,-.014),S(V,R+.026,-.014),S(V,R+.032,-.014),S(C,R+.032,-.014))}}}}function $u(t,o){const e=vo(o),n=(b,w,y)=>[o.p[0]+b*o.d[0]+y*o.n[0],w,o.p[1]+b*o.d[1]+y*o.n[1]],s=(b,w,y,z,k,m,M)=>{e(b,w,y,z,k,m,M),b.quad(n(w,m,z),n(w,m,k),n(y,m,k),n(y,m,z))},a=2.96,r=5.16,d=o.len-.095,l=b=>o.len-.126*b,p=(b,w,y)=>{const z=G=>[n(0,G,0),n(o.len,G,0),n(l(.945),G,.945),n(0,G,.945)],[k,m,M,S]=z(w),[P,A,E,_]=z(y);b.quad(k,S,M,m),b.quad(P,A,E,_),b.quad(M,S,_,E),b.quad(S,k,P,_),b.quad(m,M,E,A)};p(t.painted,a-.17,a-.025),p(t.terra,a-.025,a),s(t.timberDark,0,d,.77,.895,r,r+.105),s(t.painted,0,d,.79,.946,r+.105,r+.21),s(t.painted,0,d,.93,.967,r+.116,r+.139);const x=[.19,1.31,2.52,d-.19];for(const b of x){s(t.timber,b-.05,b+.05,.78,.88,a,r-.068);for(const[w,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-y,b+y,.763,.895,r+w,r+Math.min(0,w+.025))}const g=(b,w)=>{s(t.timber,b,w,.803,.863,a+.845,a+.89),s(t.timber,b,w,.807,.859,a+.055,a+.09);const y=Math.ceil((w-b)/.115);for(let z=1;z<y;z++){const k=b+(w-b)*z/y;e(t.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let i=0;for(const b of x)g(i,b-.05),i=b+.05;g(i,d);const c=.99,f=o.H-.09,h=r+.21,u=b=>n(b*o.len/l(c),f-.085,0),v=b=>n(b,h-.085,c);t.soffit.quad(u(0),v(0),v(l(c)),u(l(c)));for(let b=0;b<17;b++){const w=l(c)/17,y=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const k=(b+z/6)*w,m=(b+(z+1)/6)*w,M=y(z),S=y(z+1),P=n(k*o.len/l(c),f+M,0),A=n(m*o.len/l(c),f+S,0),E=n(m,h+S,c),_=n(k,h+M,c);t.eaveClay.quad(P,A,E,_);const G=n(k,h+M-.032,c),T=n(m,h+S-.032,c);t.eaveClay.quad(T,G,_,E),t.painted.quad(v(m),v(k),G,T),!b&&!z&&t.painted.quad(v(k),u(k),P,_),b===16&&z===5&&t.painted.quad(u(m),v(m),E,A)}}}function Bu(t,o,e){const n=vo(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),r=s/a,d=cl.some(({facade:p})=>[o.p,o.q].every(([x,g])=>p.some(([i,c])=>Math.hypot(x-i,g-c)<.001))),l=o.H>4.5;for(let p=0;p<a;p++){const x=r*(p+.5),g=e(),i=g<.62&&e()<.55;if(!d&&g<.62?(Xo(t,n,x,.8,1,2),i?(co(t,n,x-.41,x-.01,1.01,1.99,.03,t.shutterG),co(t,n,x+.01,x+.41,1.01,1.99,.03,t.shutterG)):(co(t,n,x-.98,x-.56,1.01,1.99,0,t.shutterG),co(t,n,x+.56,x+.98,1.01,1.99,0,t.shutterG))):!d&&g<.8&&(Xo(t,n,x,.5,1.45,1.95),Wr(t,n,x,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;Yl(o.p,o.q)||(Xo(t,n,x,.8,3.55,4.75),c?(co(t,n,x-.98,x-.56,3.56,4.74,0,t.shutterG),co(t,n,x+.56,x+.98,3.56,4.74,0,t.shutterG)):(co(t,n,x-.41,x-.01,3.56,4.74,.03,t.timber),co(t,n,x+.01,x+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Hl(t,n,x+.9,.3)}s>3&&e()<.6&&ci(t,n,s-.25,o.H)}function Uu(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])t.painted.obox(o+a*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Ou(t,o,e,n){Xo(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Hu(t,o,e,n,s,a){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,d=a.p[1]+a.d[1]*e+a.n[1]*.24;s.push({x:r,y:n+.14,z:d,hanging:!1})}function Yu(t,o,e,n,s,a){const{at:r,y:d}=ar.lamp,l=d-.12,p=d+.27,x=vo(o),g=(m,M,S)=>[o.p[0]+o.d[0]*(r+m)+o.n[0]*M,S,o.p[1]+o.d[1]*(r+m)+o.n[1]*M],[i,,c]=g(0,a,l);x(t.ironB,r-.05,r+.05,0,.025,l-.32,l-.035),x(t.ironB,r-.014,r+.014,.022,a+.012,l-.109,l-.085);const f=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([m,M])=>new tt(...g(0,m,l+M)));Oe.push(new Ps(new Ss(f),24,.011,6,!1)),Oe.push(cn([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const h=new C0,u=(m,M)=>[g(-m,a-m,M),g(m,a-m,M),g(m,a+m,M),g(-m,a+m,M)],v=u(.079,l),b=u(.142,p),w=u(.167,p+.03),y=u(.063,p+.164);for(let m=0;m<4;m++){const M=(m+1)%4;h.quad(v[m],v[M],b[M],b[m]),t.ironB.quad(w[m],w[M],y[M],y[m]);const S=new J2(new tt(...v[m]),new tt(...b[m]));Oe.push(new Ps(S,1,.012,6,!1))}for(const[m,M,S]of[[.092,l-.026,l],[.17,p,p+.03],[.066,p+.164,p+.195]])x(t.ironB,r-m,r+m,a-m,a+m,M,S);Oe.push(cn([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,p+.195,c));const z=new Y0(h.build(),T0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new Y0(cn([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",e.add(z,k),s.push({x:i,y:l+.11,z:c,hanging:!1})}const Xu=Oh.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function ii({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function Zu(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Xl(t,o,e,n){const s=(a,r)=>new tt(t.p[0]+t.d[0]*(o+a)+t.n[0]*n,e+r,t.p[1]+t.d[1]*(o+a)+t.n[1]*n);for(const a of[-1,1]){const r=s(.049*a,0),d=new Ss([s(0,-.094),r,s(0,.094)]);Oe.push(new Ps(d,2,.008,6,!1))}}function Ku(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function Ju(t,o,e){const n=ro,s=n+2.035,a=.6,r=.495,d=.58,l=(g,i,c)=>[o.p[0]+g*o.d[0]+i*o.n[0],c,o.p[1]+g*o.d[1]+i*o.n[1]],p=(g,i,c,f,h)=>t.painted.quad(l(g,c,h),l(g,f,h),l(i,f,h),l(i,c,h)),x=t.timberDark.seed;for(const g of[.4,2.3]){const i=Math.min(Math.max(g,a),o.len-a);t.timberDark.seed=11,e(t.timberDark,i-r,i+r,-.006,.028,n,s),t.timberDark.seed=10;for(const f of[-1,1]){const h=i+f*r*.5;co(t,e,h-r*.5+.004,h+r*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,h-.242,h+.242,.058,.069,n+.87,n+.928);const u=i+f*(r+d)*.5;e(t.painted,u-.0425,u+.0425,-.006,.11,n,s+.075)}e(t.painted,i-d,i+d,-.006,.132,n,n+.025);const c=f=>s-.105*((f-i)/r)**2;for(let f=0;f<16;f++){const h=i-r+f*r/8,u=h+r/8,v=c(h),b=c(u);t.painted.quad(l(u,.11,b),l(h,.11,v),l(h,.11,s+.075),l(u,.11,s+.075)),t.painted.quad(l(u,.11,b),l(u,0,b),l(h,0,v),l(h,.11,v))}e(t.painted,i-d,i+d,-.006,.145,s+.075,s+.115),p(i-d,i+d,.11,.145,s+.075)}t.timberDark.seed=x}const li=Qn.find(t=>t.id==="6165501UF1366N_part5").ring,fr=li.slice(38,42),Ys=Qn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Rr=(t,o)=>t[0]===o[0]&&t[1]===o[1];function Qu(t){for(let o=32;o<=36;o++)if(Rr(t.p,li[o])&&Rr(t.q,li[o+1]))return!0;return!1}const Zl=3.26;function tp(t,o){const e=Zl,n=e+.14,s=(u,v)=>{const b=Math.hypot(v[0]-u[0],v[1]-u[1]),w=[(v[0]-u[0])/b,(v[1]-u[1])/b],y=[w[1],-w[0]];return{p:u,q:v,d:w,n:y,len:b,H:o,kind:"pool"}},[a,r,d,l]=fr;for(const u of[s(a,r),s(r,d),s(d,l)])t.stucco.quad([u.q[0],e,u.q[1]],[u.p[0],e,u.p[1]],[u.p[0],o,u.p[1]],[u.q[0],o,u.q[1]]),hi(t,u);const p=s(r,d),x=vo(p),g=(u,v)=>[r[0]+u*p.d[0]+v*p.n[0],r[1]+u*p.d[1]+v*p.n[1]],i=(u,v,b)=>{const[w,y]=g(u,v);return[w,b,y]},c=(u,v,b,w,y,z)=>u.quad(i(v,w,z),i(v,y,z),i(b,y,z),i(b,w,z)),f=[a,r,d,l,g(4.18,1.94),g(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let u=3;u<f.length;u++){const[v,b]=f[u],[w,y]=f[(u+1)%f.length];t.painted.quad([v,e,b],[w,e,y],[w,n,y],[v,n,b])}const h=(u,v,b,w,y)=>{const z=(P,A,E,_)=>[[P-.036,E],[P+.036,E],[P+.036,_],[P-.036,_]].map(([G,T])=>[u.p[0]+G*u.d[0]+T*u.n[0],A,u.p[1]+G*u.d[1]+T*u.n[1]]),k=z(v,e-.72,w+.021,w+.067),m=z(b,e,y-.021,y),M=t.timberDark,S=z(v,e-.774,w,w+.067);vo(u)(M,v-.036,v+.036,w,w+.067,e-.774,e-.72),M.quad(S[0],S[3],S[2],S[1]),M.quad(k[0],k[3],k[2],k[1]),M.quad(m[0],m[1],m[2],m[3]);for(let P=0;P<4;P++){const A=(P+1)%4;M.quad(k[P],k[A],m[A],m[P])}};h(s(Ys[1],Ys[2]),.0625,.306,.11,.173),h(s(Ys[2],Ys[3]),1.24,1.046,0,.203),x(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const u of[1,2.8]){const v=n+2.04;x(t.timberDark,u-.47,u+.47,-.003,.027,n,v);for(const b of[-1,1]){const w=u+.235*b;co(t,x,w-.231,w+.231,n+.015,v-.012,.026,t.timberDark),x(t.timberDark,w-.23,w+.23,.059,.072,n+.86,n+.919);const y=u+b*.5;x(t.painted,y-.03,y+.03,0,.081,n,v+.06)}x(t.painted,u-.47,u+.47,0,.081,v,v+.06),c(t.painted,u-.47,u+.47,.027,.081,v)}Kl(t,p,n,1.82,.18,[.3,2,3.81])}function Kl(t,o,e,n,s,a){const r=vo(o),d=(y,z,k)=>[o.p[0]+y*o.d[0]+z*o.n[0],k,o.p[1]+y*o.d[1]+z*o.n[1]],l=(y,z,k,m,M,S)=>y.quad(d(z,m,S),d(z,M,S),d(k,M,S),d(k,m,S)),p=e+2.08,x=e+2.7,g=e+2.22,i=n+.24,c=y=>x+(g-x)*y/i,f=e+.055,h=e+.83;for(const y of a)r(t.timberDark,y-.053,y+.053,n-.053,n+.053,e,p);const u=(y,z,k,m)=>{for(const M of[f,h])r(t.timberDark,y,z,k,m,M,M+.053),l(t.timberDark,y,z,k,m,M);for(let M=1;M<=9;M++){const S=m-k>z-y?(y+z)/2:y+(z-y)*M/10,P=m-k>z-y?k+(m-k)*M/10:(k+m)/2;r(t.timberDark,S-.019,S+.019,P-.019,P+.019,f+.053,h)}};for(let y=1;y<a.length;y++)u(a[y-1]+.053,a[y]-.053,n-.032,n+.032);for(const y of[a[0],a[2]])u(y-.032,y+.032,0,n-.053);const v=s+18*.21,b=y=>c(y)-.08,w=(y,z,k,m,M,S,P)=>{const A=[[z,m],[k,m],[k,M],[z,M]],E=A.map(([T,D])=>d(T,D,S(D))),_=A.map(([T,D])=>d(T,D,P(D)));y===t.roof&&t.roof.quad(E[0],E[1],E[2],E[3]);const G=y===t.roof?t.painted:y;G.quad(_[0],_[3],_[2],_[1]);for(let T=0;T<4;T++){const D=(T+1)%4;G.quad(_[T],_[D],E[D],E[T])}};w(t.roof,s,v,0,i,c,b),w(t.timberDark,s,v,n-.07,n+.07,b,()=>p);for(let y=0;y<7;y++){const z=a[0]+(a[2]-a[0])*y/6,k=m=>b(m)-.082;w(t.timber,z-.043,z+.043,0,n-.07,b,k),w(t.timber,z-.043,z+.043,n+.07,i-.018,b,k)}for(let y=0;y<18;y++){const z=s+(y+.5)*.21,k=i+.096+.008*Math.sin(4.1*y),m=(M,S,P=0)=>{const A=Math.PI*M/8;return d(z-(.098-P)*Math.cos(A),S,c(S)-.012+(.089-P)*Math.sin(A))};for(let M=0;M<8;M++){const S=m(M,k),P=m(M+1,k),A=m(M,k,.021),E=m(M+1,k,.021),_=i-.25;t.eaveClay.quad(m(M,_),m(M+1,_),P,S),t.eaveClay.quad(A,E,m(M+1,_,.021),m(M,_,.021)),t.eaveClay.quad(S,P,E,A),t.eaveClay.quad(m(M,_,.021),m(M+1,_,.021),m(M+1,_),m(M,_))}for(const M of[0,8]){const S=m(M,k),P=m(M,k,.021),A=m(M,i),E=m(M,i,.021);M===0?t.eaveClay.quad(A,S,P,E):t.eaveClay.quad(E,P,S,A)}}}function Lc(t){const[,o]=Ze.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function ep(t,o){const e=vo(o),n=3.35,s=1.18,a=(o.len-18*.21)/2,r=o.len-a;e(t.painted,a,r,-.01,s,n-.15,n);const d=(l,p)=>[o.p[0]+l*o.d[0]+p*o.n[0],n-.15,o.p[1]+l*o.d[1]+p*o.n[1]];t.painted.quad(d(a,0),d(a,s),d(r,s),d(r,0)),e(t.eaveClay,a,r,s-.01,s+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){Xo(t,e,l,.79,n,n+2.05);for(const p of[-1,1]){const x=l+p*.39;e(t.timberDark,x-.032,x+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}Kl(t,o,n,s-.1,a,[a+.12,o.len/2,r-.12])}function tc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function op(t,o,e,n){const s=ro,a=2.91,r=.715,d=.935,l=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+i)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-r,n+r,-.006,.028,s,a),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=n-r+i*r/2;co(t,e,c+.004,c+r/2-.004,s+.018,a-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+r/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=p;for(const i of[-1,1]){const c=n+i*r,f=n+i*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,s,3)}const x=i=>a-.1*(i/r)**2;for(let i=0;i<16;i++){const c=r*(i/8-1),f=r*((i+1)/8-1),h=x(c),u=x(f);t.painted.quad(l(f,.345,u),l(c,.345,h),l(c,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,u),l(f,0,u),l(c,0,h),l(c,.345,h))}const g=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(l(-i,0,f),l(-i,c,f),l(i,c,f),l(i,0,f))};g(1.04,.915,3,3.105),g(1.165,1.018,3.105,3.18)}function np(t,o,e,n){if(!tc(o))return;const s=3.4,a=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,a);for(const i of[-1,1]){const c=n+i*.212;co(t,e,c-.206,c+.206,s+.008,a-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,s+1.29,s+1.35)}const r=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+i)+o.n[1]*f],d=i=>a-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),f=.85*((i+1)/13-.5),h=d(c),u=d(f);t.painted.quad(r(f,u,.17),r(c,h,.17),r(c,a,.17),r(f,a,.17)),t.painted.quad(r(f,u,.17),r(f,u,0),r(c,h,0),r(c,h,.17))}const l=(i,c,f,h)=>{e(t.painted,n-i,n+i,0,c,f,h),t.painted.quad(r(-i,f,0),r(-i,f,c),r(i,f,c),r(i,f,0))};l(.61,.25,a+.17,a+.228),l(.533,.182,a+.228,a+.352),l(.688,.32,a+.352,a+.422);const p=(i,c,f)=>[r(-i,f,0),r(i,f,0),r(i,f,c),r(-i,f,c)],x=p(.56,.226,a+.422),g=p(.406,.136,a+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(x[i],x[c],g[c],g[i])}t.painted.quad(g[0],g[1],g[2],g[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)Xl(o,n-.91+i*.12,3.755,.91)}function sp(t,o){const e=Ze.awnings.find(i=>i.id==="np-awning-blue-stripes"),n=vo(o),s=o.len/2,a=o.len*75/328,r=(i,c,f)=>[o.p[0]+o.d[0]*i+o.n[0]*c,f,o.p[1]+o.d[1]*i+o.n[1]*c],d=ro,l=d+e.height+e.drop,p=l+.17,x=Math.min(o.H-.35,5.54);for(const[i,c]of[[d,l-.44],[p,x]]){n(t.timberDark,s-a,s+a,-.01,.024,i,c+.105);for(let b=0;b<4;b++){const w=s-a+b*a/2;co(t,n,w+.005,w+a/2-.005,i,c,.022)}for(const b of[-1,1]){const w=s+b*(a+.105);n(t.painted,w-.105,w+.105,-.01,.155,i,c+.12)}const f=a+.21,h=b=>c+.095*(1-((b-s)/f)**2),u=i===p?.32:.21,v=i===p?.224:.2;for(let b=0;b<16;b++){const w=s-f+b*f/8,y=w+f/8,z=h(w),k=h(y),m=t.painted;m.quad(r(y,.16,k),r(w,.16,z),r(w,.16,z+.15),r(y,.16,k+.15)),m.quad(r(y,.16,k),r(y,0,k),r(w,0,z),r(w,.16,z)),m.quad(r(y,u,k+.15),r(w,u,z+.15),r(w,u,z+v),r(y,u,k+v)),m.quad(r(y,u,k+v),r(w,u,z+v),r(w,0,z+v),r(y,0,k+v)),m.quad(r(y,u,k+.15),r(y,.16,k+.15),r(w,.16,z+.15),r(w,u,z+.15))}for(const b of[-1,1]){const w=s+b*f;if(i===p){const y=(z,k,m)=>{const[M,S]=b>0?[0,z]:[z,0];t.painted.quad(r(w,M,k),r(w,S,k),r(w,S,m),r(w,M,m))};y(.16,c,c+.15),y(u,c+.15,c+v)}else n(t.painted,w-.006,w+.006,0,.21,c,c+.2)}}const g=(i,c,f,h,u,v,b)=>{n(i,c-f,c+f,h,u,v,b),i.quad(r(c-f,h,v),r(c-f,u,v),r(c+f,u,v),r(c+f,h,v))};for(const i of[-1,1]){const c=s+i*(a+.105),f=d+1.69;g(t.painted,c,.045,.15,.182,f-.02,f+.22),g(t.painted,c,.017,.18,.3,f+.18,f+.21),g(t.painted,c,.018,.271,.303,f+.14,f+.19),g(t.painted,c,.087,.202,.372,f+.112,f+.15),g(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const h of[-1,1])for(const u of[-1,1]){const v=.287+u*.063;g(t.painted,c+h*.063,.009,v-.009,v+.009,f-.107,f+.112)}g(t.painted,c,.078,.21,.364,f-.14,f-.107),g(t.painted,c,.024,.263,.311,f-.19,f-.14)}g(t.painted,s,a+.26,-.01,.275,p-.1,p);for(const i of[p+.06,p+.76]){n(t.ironB,s-a-.08,s+a+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const f=s+c*(a+.07);n(t.ironB,f-.012,f+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=s+i*a/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),i%2===0&&Math.abs(i)<8&&Xl(o,c,p+.39,.228)}}function ap(t){const o=Ze.arches.find(y=>y.id==="np-alley-arch"),[e,n]=o.from,[s,a]=o.to,r=Math.hypot(s-e,a-n),d=r/2,l=o.depth/2,p=(s-e)/r,x=(a-n)/r,g=(d*d+o.rise*o.rise)/(2*o.rise),i=y=>o.height+o.rise-g+Math.sqrt(g*g-y*y),c=(p*(-184.11-s)+x*(4.2-a))/(-x*(-184.11-s)+p*(4.2-a)),f=y=>Math.max(-l,(y-d+.002)/c),h=(y,z,k)=>[e+p*(y+d)-x*z,k,n+x*(y+d)+p*z],u=t.painted,v=y=>[h(y,f(y),i(y)),h(y,l,i(y)),h(y,l,i(y)-.04),h(y,f(y),i(y)-.04)],b=Array.from({length:33},(y,z)=>r*z/32-d);b.push(d-.002-l*c),b.sort((y,z)=>y-z);let w=v(-d);u.quad(w[3],w[2],w[1],w[0]);for(const y of b.slice(1)){const z=v(y);for(let k=0;k<4;k++){const m=(k+1)%4;u.quad(w[k],w[m],z[m],z[k])}w=z}u.quad(w[0],w[1],w[2],w[3]);for(const y of[-1,1]){const z=y*(d-.05),k=.037,m=[[-k,-k],[-k,k],[k,k],[k,-k]],M=m.map(([P,A])=>h(z+P,A,-.03)),S=m.map(([P,A])=>h(z+P,A,i(z+P)-.035));for(let P=0;P<4;P++){const A=(P+1)%4;u.quad(M[P],M[A],S[A],S[P])}u.quad(S[0],S[1],S[2],S[3])}}function Fc(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",s=Ze.awnings.find(b=>b.id===n),[a,r]=s.wall,d=Math.hypot(r[0]-a[0],r[1]-a[1]),l=[(r[0]-a[0])/d,(r[1]-a[1])/d],p=s.out,x=vo({p:a,d:l,n:p}),g=o||e?s.depth:Math.min(1.85,s.depth),i=(o?ro:1.22-.82)+s.height+s.drop,c=i-s.drop*g/s.depth,f=new C0,h=(b,w,y)=>[a[0]+l[0]*b+p[0]*w,y,a[1]+l[1]*b+p[1]*w],u=h(0,g,c),v=h(d,g,c);if(f.quad(u,v,h(d,0,i),h(0,0,i)),o){const w=y=>.205-.015*Math.cos(y*Math.PI/4);for(let y=0;y<120;y++){const z=d*y/120,k=d*(y+1)/120;f.quadUV(h(z,g,c-w(y)),h(k,g,c-w(y+1)),h(k,g,c),h(z,g,c),[z,-w(y)],[k,-w(y+1)],[k,0],[z,0])}}else f.quad(h(0,g,c-.22),h(d,g,c-.22),v,u);x(t.painted,0,d,-.018,.065,i-.055,i+.028),x(t.painted,0,d,g-.072,g+.008,c-.04,c+.02);for(const b of[.06,d-.06])x(t.ironB,b-.014,b+.014,-.01,.046,c-.04,i),x(t.ironB,b-.014,b+.014,.045,g-.06,c-.035,c-.008);return f}function Jl(t,o,e,n,s,a,r,d){for(const f of[e,n-.05])o(d,f,f+.05,r,r+.035,s,a);for(const f of[s,a-.06])o(d,e+.05,n-.05,r,r+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,x=n-.046,g=(f,h,u)=>[t.p[0]+f*t.d[0]+(r+h)*t.n[0],u,t.p[1]+f*t.d[1]+(r+h)*t.n[1]],i=Math.round((a-s-.12)/.055),c=(a-s-.12)/i;for(let f=0;f<i;f++){const h=s+.06+f*c,u=[[.033,h],[.011,h+c],[.002,h+c],[.024,h]];for(let v=0;v<4;v++){const[b,w]=u[v],[y,z]=u[(v+1)%4],k=l?p:x,m=l?x:p;d.quad(g(k,b,w),g(m,b,w),g(m,y,z),g(k,y,z))}}}function rp(t,o,e){const[n,s]=Ze.awnings.find(p=>p.id==="np-awning-grey").wall,a=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],r=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,d=As,l=d+2.21;e(t.glass,a-r,a+r,-.01,.012,d,l),e(t.timberDark,a-.028,a+.028,.008,.052,d,l),e(t.timberDark,a-r,a+r,.008,.05,d,d+.095),e(t.timberDark,a-r,a+r,.008,.05,l-.074,l),e(t.painted,a-r-.08,a+r+.08,-.008,.135,d,d+.031),e(t.painted,a-r-.08,a+r+.08,-.008,.118,l,l+.093);for(const p of[-1,1]){const x=a+p*r;e(t.timberDark,x-.04,x+.04,-.008,.077,d+.03,l);const g=x-p*.05;e(t.timber,g-.012,g+.012,.01,.038,d+.095,l-.074),e(t.timberDark,g-.009,g+.009,.037,.048,d+.095,l-.074);const i=x+p*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,d+.05,l-.02),Jl(o,e,i-.184,i+.184,d+.05,l-.02,.022,t.timber);for(const c of[d+.26,l-.26])e(t.ironB,x-.054,x+.054,.036,.086,c,c+.047)}}function cp(t,o,e,n,s){const a=r=>{const d=r.map(([c,f,h])=>{const u=(v,b)=>[o.p[0]+o.d[0]*(e+v)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+v)+o.n[1]*b];return[u(f,h),u(-f,h),u(-f,-.008),u(f,-.008)]}),l=t.painted,[p,x,g,i]=d[0];l.quad(i,g,x,p);for(let c=1;c<d.length;c++){const f=d[c-1],h=d[c];for(let u=0;u<3;u++)l.quad(f[u],f[u+1],h[u+1],h[u])}l.quad(...d[d.length-1])};a([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),a([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function ip(t,o,e,n){const s=vo(o),a=o.len;if(a<1.4)return;const r=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=Xu.some(({box:[i,c,f,h],facing:u})=>r>=i&&r<=f&&d>=c&&d<=h&&u[0]*o.n[0]+u[1]*o.n[1]>.5),p=Math.max(1,Math.floor((a-.6)/2.5)),x=a/p,g=o.H>4.5;for(let i=0;i<p;i++){const c=x*(i+.5),f=ii(o),h=i===0&&f?3.62:3.4,u=Ku(o),v=o.kind==="pool"&&tc(o),b=f&&i===0||u||v?Ho([...Object.values(t).map(z=>z.idx),Oe]):void 0,w=e();if(w<.42?(Xo(t,s,c,.95,.85,1.95),e()<.6&&(co(t,s,c-.46,c-.01,.86,1.94,.008),co(t,s,c+.01,c+.46,.86,1.94,.008)),Wr(t,s,c,.95,.85,1.95,.26),e()<.5&&Hl(t,s,c+.85,.32)):w<.62?Nu(t,s,c,e()<.5?1:1.4,e):w<.78&&(Xo(t,s,c,.6,1.25,1.85),Wr(t,s,c,.6,1.25,1.85,.12)),o.kind==="pool"&&w<.78&&e()<.6&&!l&&!u){const z=Math.min(1,x*.42);Cu(t,o,c-z,c+z,2.45,1.15)}b&&(b(),v?op(t,o,s,c):u?Ju(t,o,s):rp(t,o,s));const y=f||u?Ho([...Object.values(t).map(z=>z.idx),Oe]):void 0;if(g&&o.kind==="pool"&&e()<.5)l?Xo(t,s,c,.85,h,5.45):Lu(t,o,c,3.3,Math.min(1.9,x*.8));else if(g){const z=e();if(z<.55){Xo(t,s,c,.9,3.55,4.85);const k=R2(e)*1.3+.15,m=R2(e)*1.3+.15;W2(t,o,c-.58,.46,3.55,4.85,Math.PI-k,1),W2(t,o,c+.58,.46,3.55,4.85,m,1)}else z<.75?l?Xo(t,s,c,.85,h,5.45):Ou(t,s,c,3.3):z<.85&&(Xo(t,s,c,.9,3.55,4.85),co(t,s,c-.46,c-.01,3.56,4.84,.06),co(t,s,c+.01,c+.46,3.56,4.84,.06))}if(y==null||y(),g&&f&&i!==1){const z=i===0?a*39/355:.75,k=h+1.24;Xo(t,s,c,z*2,h,k);for(const m of[-1,1])if(i===0){for(const S of[0,1]){const P=c+m*(S*z/2+.006),A=c+m*((S+1)*z/2-.006);Jl(o,s,Math.min(P,A),Math.max(P,A),h+.012,k-.005,.026,t.timberDark)}const M=c+m*z;s(t.timberDark,Math.min(c,M),Math.max(c,M),.056,.071,h+.58,h+.64)}else{const M=c+m*(z+.12),S=M+m*.32;s(t.timberDark,Math.min(M,S),Math.max(M,S),-.005,.012,h,k),co(t,s,Math.min(M,S),Math.max(M,S),h,k,.012,t.timberDark)}i===2&&cp(t,o,c,h,k)}g&&o.kind==="pool"&&np(t,o,s,c),i%3===1&&e()<.7&&Hu(t,s,Math.min(a-.3,c+x*.5),2.25,n,o)}a>3&&e()<.75&&ci(t,s,.25,o.H),a>7&&e()<.5&&ci(t,s,a-.25,o.H)}function R2(t){return t()}function hi(t,o){const e=vo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ha(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),a=(.55+s)*.4,r=o.H-.06,d=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],l=d(-.05,.55),p=d(o.len+.05,.55),x=d(o.len+.05,-s),g=d(-.05,-s),i=Math.hypot(.55+s,a);t.roof.quadUV([l[0],r,l[1]],[p[0],r,p[1]],[x[0],r+a,x[1]],[g[0],r+a,g[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([p[0],r-.05,p[1]],[l[0],r-.05,l[1]],[g[0],r+a-.05,g[1]],[x[0],r+a-.05,x[1]]),t.soffit.quad([l[0],r-.05,l[1]],[p[0],r-.05,p[1]],[x[0],r+a-.05,x[1]],[g[0],r+a-.05,g[1]]);const c=vo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,r-.13,r-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[f,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let u=.1;u<0;u+=.21){const v=new bo(.036,.04,.05,12,1,!1);v.rotateX(Math.PI/2),v.rotateY(Math.atan2(o.n[0],o.n[1])),v.translate(f+o.d[0]*u-o.n[0]*.028,r+.018,h+o.d[1]*u-o.n[1]*.028),ba.push(v)}}c(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+a),c(t.terra,-.06,o.len+.06,-s-.12,-s+.1,r+a-.02,r+a+.07),c(t.terra,-.06,o.len+.06,-s-.08,-s+.06,r+a+.07,r+a+.12);for(const f of[-.05,o.len+.05]){const h=d(f,.55),u=d(f,-s);t.stucco.quad([h[0],r-.05,h[1]],[u[0],r-.05,u[1]],[u[0],r+a-.03,u[1]],[h[0],r-.03,h[1]]),t.stucco.quad([h[0],r-.03,h[1]],[u[0],r+a-.03,u[1]],[u[0],r-.05,u[1]],[h[0],r-.05,h[1]])}}function Ds(t,o,e,n,s,a,r,d){const l=new fs;l.moveTo(-e,n),l.lineTo(-a,n),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(e,n),l.lineTo(e,s),l.lineTo(-e,s),l.lineTo(-e,n);const p=new Ls(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[x,g]=at(t,o,0),i=new $e().makeBasis(new tt(t.az,0,-t.ax),new tt(0,1,0),new tt(t.ax,0,t.az));return i.setPosition(x,0,g),p.applyMatrix4(i),p}function Q0(t,o,e,n,s,a,r,d){const[l,p]=at(o,(e+n)/2,(s+a)/2);t.obox(l,p,o.ax,o.az,n-e,a-s,r,d)}function lp(t){const o=new C0,e=new io;e.name="architecture";const n=new C0,s={stucco:new C0,painted:new C0,glass:new C0,timber:new C0,timberDark:new C0,ironG:new C0,ironB:new C0,terra:new C0,eaveClay:new C0,roof:new C0,lantern:new C0,ceramic:new C0,rubber:new C0,soffit:new C0,pane:new C0,awning:new C0,shutterG:new C0,coir:new C0,hose:new C0},a=[],r=[],d=[],l=[],p=H0(Ue.origin,Ue.along),x=[];Oe=[],ba=[];const g=Wu();for(const U of S5)g.push([Ao(U)]);g.push([Ao(bu)]);const i=Qn.filter(U=>!U.passage||U.passage==="Calle Elena covered walkway").map(U=>[Ao(U.ring),...U.holes.map(Ao)]);let c=[];try{c=Vc.difference(Vc.union(i[0],...i.slice(1)),...g)}catch(U){console.warn("pilot: clipping failed",U),c=i.map(rt=>rt)}const f=(U,rt)=>{for(const it of Qn)if(Se(U,rt,it.ring)){const ht=Un(it.id)/4294967296;return it.floors>=2?5.75+ht*.5:it.floors===1?3.15+ht*.3:2.6}return 5.9};for(const U of c){const rt=U[0];if(Math.abs(Po(rt))<1.5)continue;let it=0,ht=0;for(const Et of rt)it+=Et[0],ht+=Et[1];it/=rt.length,ht/=rt.length;let zt=f(it,ht);if(!Se(it,ht,rt)){const Et=rt[0],Jt=rt[1];zt=f((Et[0]+Jt[0])/2+.01,(Et[1]+Jt[1])/2+.01)}s.stucco.seed=Un(String(it.toFixed(1)))%997/997;const st=s0(Un(it.toFixed(1)+"/"+ht.toFixed(1)))()<.62,Mt=U.map((Et,Jt)=>{const Kt=Et.slice(0,-1),x0=Po(Kt);return(Jt===0?x0>0:x0<0)?Kt:Kt.slice().reverse()}),Vt=Mt[0],Lt=Vt.findIndex(Et=>Rr(Et,fr[0])),$t=Lt>=0&&[...Ys,fr[3]].every((Et,Jt)=>Rr(Et,Vt[(Lt+Jt)%Vt.length]));$t&&tp(s,zt);for(const Et of Mt)for(let Jt=0;Jt<Et.length;Jt++){const Kt=$t&&Et===Vt&&(Jt-Lt+Et.length)%Et.length<Ys.length,x0=Kt?Zl:zt,e0=Et[Jt],Ht=Et[(Jt+1)%Et.length],u0=Ht[0]-e0[0],q0=Ht[1]-e0[1],k0=Math.hypot(u0,q0);if(k0<.05)continue;const K0=[u0/k0,q0/k0],F0=[K0[1],-K0[0]],[d0,z0]=M0(oo,(e0[0]+Ht[0])/2,(e0[1]+Ht[1])/2),E0=d0>-2&&d0<32&&Math.abs(z0)<12?n:s.stucco,m0=Yl(e0,Ht),L0=iu(e0,Ht,zt),$0=Bl(e0,Ht),B0=yu(e0,Ht);B0?Mu(s,{p:e0,d:K0,n:F0,len:k0,H:zt},B0,r):m0?Vu(s,{p:e0,d:K0,n:F0,len:k0,H:zt},m0==="loggia"):!L0&&$0!=="traced"&&E0.quad([Ht[0],-.02,Ht[1]],[e0[0],-.02,e0[1]],[e0[0],x0,e0[1]],[Ht[0],x0,Ht[1]],0,-.02);const pt=(e0[0]+Ht[0])/2+F0[0]*.5,Dt=(e0[1]+Ht[1])/2+F0[1]*.5;if(P5(pt,Dt))continue;let Ot="back";for(const ee of rn)Ms(ee,pt,Dt).d<ee.front+.6&&(Ot="lane");pt>ae.x0&&pt<ae.x1&&Dt>ae.z0&&Dt<ae.z1&&(Ot="pool");{const ee=Dt>68?ti:Qc,R0=ee[0]-pt,I0=ee[1]-Dt,le=Math.hypot(R0,I0);Ot==="back"&&le<30&&(R0*F0[0]+I0*F0[1])/le>.55&&k0>2.5&&(Ot="pool")}const p0=Ro(_o[0],pt,Dt,.6)||Ro(_o[1],pt,Dt,.8)||Ro(_o[3],pt,Dt,.8);p0&&(Ot="back");const G0=s5(pt,Dt)||L0||$0==="traced"?Ho([...Object.values(s).map(ee=>ee.idx),Oe,ba,r]):void 0,ce={p:e0,q:Ht,d:K0,n:F0,len:k0,H:zt,kind:Ot};let ve=.2;{const ee=(e0[0]+Ht[0])/2,R0=(e0[1]+Ht[1])/2;for(;ve<8&&Se(ee-F0[0]*ve,R0-F0[1]*ve,rt);)ve+=.2}if(Ot==="back"&&!p0&&Et===Mt[0]&&k0>2.4){const ee=(e0[0]+Ht[0])/2+F0[0]*1.6,R0=(e0[1]+Ht[1])/2+F0[1]*1.6;let le=ee>e1.x0-12&&ee<e1.x1+12&&R0>e1.z0-12&&R0<e1.z1+12&&!j2(c,ee,R0);for(const ge of _o)Ro(ge,ee,R0,.6)&&(le=!1);le&&Bu(s,ce,s0(Un("b"+e0[0].toFixed(2)+","+e0[1].toFixed(2))))}if(Zu(ce))sp(s,ce),d.push({p:e0,q:Ht,n:F0,top:Math.min(zt,3.2)});else if(Ot==="lane"||Ot==="pool"){const ee=s0(Un(e0[0].toFixed(2)+","+e0[1].toFixed(2))),R0=B0||Lc(ce)?Ho([...Object.values(s).map(I0=>I0.idx),Oe,r]):void 0;ip(s,ce,ee,r),R0==null||R0(),Lc(ce)&&(Xo(s,vo(ce),ce.len/2,1.7,As,As+2.19),ep(s,ce)),ee()<.35&&k0>2&&d.push({p:e0,q:Ht,n:F0,top:Math.min(zt,3.2),hidden:!!B0,shadeHost:ii(ce)})}Kt||Et!==Mt[0]||($0||Lc(ce)||ii(ce)||Qu(ce)||tc(ce)?hi(s,ce):st||Ot==="lane"||Ot==="pool"?k0>.8&&Ha(s,ce,ve/2-.05):m0==="loggia"?$u(s,ce):k0>.3&&hi(s,ce)),G0==null||G0()}if(st&&Math.abs(Po(rt))>28&&Se(it,ht,rt)){const Et=s0(Un("ch"+it.toFixed(1))),Jt=it+(Et()-.5)*1.5,Kt=ht+(Et()-.5)*1.5;Se(Jt,Kt,rt)&&Uu(s,Jt,Kt,zt-.1,1.7+Et()*.5)}try{const Et=$t?fr.slice(0,3).concat([...Vt.slice(Lt),...Vt.slice(0,Lt)].slice(Ys.length)):Vt;s.painted.horizontal(Et,zt,!0,void 0,Mt.slice(1))}catch{}}const h=y0,u=6.15,v=Yo;s.painted.horizontal(ke(h,0,v,-O0-.26,O0+.26),Zn,!1),Q0(s.stucco,h,0,v,-O0-.3,O0+.3,Zn,u);const{risers:b,rampLength:w,rampAcross:y}=po.level,z=(U,rt,it,ht)=>{const zt=ke(h,U,rt,it,ht);for(let st=0;st<4;st++){const[Mt,Vt]=zt[st],[Lt,$t]=zt[(st+1)%4];s.terra.quad([Mt,0,Vt],[Mt,W0,Vt],[Lt,W0,$t],[Lt,0,$t])}s.terra.horizontal(zt,0,!1)};z(b[2]+.04,v,-O0,y[0]),z(po.level.rampLength,v,y[0],O0),z(Ce.a0,Ce.a1,-Ce.hw,Ce.hw);const k=W0/b.length;for(let U=0;U<2;U++){const rt=b[U];Q0(s.painted,h,rt,b[U+1],-O0,y[0],0,(U+1)*k-.03),Q0(s.terra,h,rt+.04,b[U+1],-O0,y[0],(U+1)*k-.03,(U+1)*k),Q0(s.painted,h,rt,rt+.04,-O0,y[0],(U+1)*k-.03,(U+1)*k+.004)}Q0(s.painted,h,b[2],b[2]+.04,-O0,y[0],0,W0+.004);{const U=y[0],rt=O0,it=at(h,0,U),ht=at(h,0,rt),zt=at(h,w,U),st=at(h,w,rt);s.rubber.quad([it[0],.005,it[1]],[ht[0],.005,ht[1]],[st[0],W0,st[1]],[zt[0],W0,zt[1]]),s.painted.quad([it[0],0,it[1]],[zt[0],0,zt[1]],[zt[0],W0,zt[1]],[it[0],.005,it[1]])}const m=[];m.push(Ds(h,-.3,O0+.3,0,u,O0-.05,1.72,.3)),m.push(Ds(h,v-.3,O0+.3,W0-.01,u,1.15,W0+1.42,.32));for(const[U,rt]of[[v-.36,v-.3],[v+.02,v+.08]])for(const it of[-1,1]){const ht=it<0?-O0:1.15,zt=it<0?-1.15:O0;Q0(s.painted,h,U,rt,ht,zt,W0+1.37,W0+1.45),s.painted.horizontal(ke(h,U,rt,ht,zt),W0+1.37,!1)}for(const U of[-1,1])Q0(s.painted,h,v-.36,v+.08,U*1.15-.04,U*1.15+.04,W0+1.37,W0+1.45);for(const U of[-1,1])Q0(s.painted,h,-.36,-.28,U*(O0-.05),U*(O0+.3),1.67,1.75);const M=Ce;Q0(s.stucco,h,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const S=(U,rt,it,ht,zt,st,Mt)=>{const Vt=zt>0?Math.min(it,M.a1-.205):it;Q0(U,h,rt,Vt,M.hw-zt,M.hw-ht,st,Mt),st>0&&U.horizontal(ke(h,rt,Vt,M.hw-zt,M.hw-ht),st,!1)},P=.165;S(s.stucco,M.a0,M.a1+.3,-.3,-P,0,3.4);let A=M.a0;for(const[U,rt,it,ht]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const zt=U-rt,st=U+rt;S(s.stucco,A,zt,-P,0,0,3.4),S(s.terra,zt,st,-P,0,0,W0+.04);const Mt=new fs;Mt.moveTo(-rt,it),Mt.quadraticCurveTo(0,it+2*ht,rt,it),Mt.lineTo(rt,3.4),Mt.lineTo(-rt,3.4),Mt.closePath();const Vt=new Ls(Mt,{depth:P,bevelEnabled:!1,curveSegments:16}),[Lt,$t]=at(h,U,M.hw);Vt.applyMatrix4(new $e().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(Lt,0,$t)),m.push(Vt);for(let Et=0;Et<8;Et++){const Jt=1.38+.084*Et;S(s.ceramic,U-.04,U+.04,-P,-P+.012,Jt,Jt+.081)}A=st}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,A,12.33,-P,0,0,3.4),S(s.stucco,12.71,M.a1+.3,-P,0,0,3.4),S(s.stucco,12.33,12.71,-P,0,0,.82),S(s.stucco,12.33,12.71,-P,0,2.46,3.4),S(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),Wr(s,S,12.52,.38,.85,2.43,.095,!0);const E=Za.opening/2+Za.pierWidth/2,_=.075,G=E-Za.pierWidth/2,T=(G+_)/2,D=W0+2,W=D-W0-.06,q=W/2,j=M.a1;for(const U of[-E,0,E]){const rt=U===0?_:Za.pierWidth/2;Q0(s.painted,h,j-.13,j+.13,U-rt,U+rt,W0,D),Q0(s.painted,h,j-.17,j+.17,U-rt-.04,U+rt+.04,D-.055,D)}const R=(U,rt,it,ht,zt,st,Mt=h)=>{const Vt=Lt=>{const $t=Math.abs(Lt),Et=$t<ht?$t/ht:1+($t-ht)/(it-ht);return zt+st*(.74-.26*Math.cos(Et*Math.PI))};for(const Lt of[!1,!0]){const $t=new fs,Et=Lt?.36:.28;$t.moveTo(-it,Lt?Vt(-it)-.044:zt);for(let e0=1;e0<=24;e0++){const Ht=it*(e0/12-1);$t.lineTo(Ht,Lt?Vt(Ht)-.044:zt)}for(let e0=24;e0>=0;e0--){const Ht=it*(e0/12-1);$t.lineTo(Ht,Vt(Ht)-(Lt?0:.044))}$t.closePath();const Jt=new Ls($t,{depth:Et,bevelEnabled:!1}),[Kt,x0]=at(Mt,U-Et/2,rt);Jt.applyMatrix4(new $e().makeBasis(new tt(-Mt.cx,0,-Mt.cz),new tt(0,1,0),new tt(Mt.ax,0,Mt.az)).setPosition(Kt,0,x0)),m.push(Jt)}};R(j,0,M.hw,T,D,.16);for(const U of[-1,1]){const rt=U*T,it=(G-_)/2,ht=rt-.0425,zt=rt+.0425,st=D+.014;Q0(s.ironB,h,j-.151,j-.138,ht,zt,st,st+.08),s.ironB.horizontal(ke(h,j-.151,j-.138,ht,zt),st,!1);const Mt=($t,Et,Jt,Kt)=>Q0(s.ironB,h,j-Et,j+Et,rt+$t-Et,rt+$t+Et,W0+Jt,W0+Kt);for(const $t of[-1,1]){Mt($t*(it-.02),.019,.05,W);const Et=$t*(it-.02)*.63;Mt(Et,.011,.05,q-.042),Mt(Et,.011,q+.042,W);const[Jt,Kt]=at(h,j,rt+Et),x0=new ps(.045,.01,6,16);x0.rotateY(Math.atan2(-h.cz,h.cx)).translate(Jt,W0+q,Kt),Oe.push(x0),Mt($t*(it-.02)*.31,.009,.05,W);for(const e0 of[-1,1]){const Ht=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([u0,q0])=>{const[k0,K0]=at(h,j,rt+$t*u0);return new tt(k0,W0+q+e0*q0,K0)});Oe.push(new Ps(new Ss(Ht),14,.007,5,!1))}}Mt(0,.01,.05,W);const Vt=rt+U*(it-.02),Lt=rt-U*(it-.055);Q0(s.ironB,h,j-.041,j+.029,Lt-.05,Lt+.05,W0+q-.15,W0+q+.025);for(const $t of[.17,W-.405]){Q0(s.ironB,h,j-.031,j+.031,Vt-.049,Vt+.049,W0+$t,W0+$t+.045);const[Et,Jt]=at(h,j-.028,Vt);Oe.push(cn([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Et,W0+$t-.02,Jt,10))}for(const $t of[.05,W-.045])Q0(s.ironB,h,j-.034,j+.034,rt-it,rt+it,W0+$t,W0+$t+.045)}const C=so,V=W0+2.25;for(const U of[-1,1]){const rt=(zt,st,Mt,Vt,Lt,$t,Et)=>Q0(zt,h,st,Mt,U>0?Vt:-Lt,U>0?Lt:-Vt,$t,Et);rt(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,V),rt(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,V,V+.07),rt(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,W0,W0+.16);const it=at(h,U>0?C.a0+.4:C.a1-.4,U*C.hw),ht=at(h,U>0?C.a1-.4:C.a0+.4,U*C.hw);d.push({p:it,q:ht,n:[-h.cx*U,-h.cz*U],top:V+.05});for(let zt=C.a0+.6;zt<C.a1-.4;zt+=.6){const[st,Mt]=at(h,zt,U*(C.path+C.hw)/2+U*.05);l.push({x:st,z:Mt,nx:h.cx*U,nz:h.cz*U,width:C.hw-C.path-.12,lane:"garden",s:zt})}}for(const U of[-1,1]){const rt=(zt,st,Mt,Vt,Lt,$t,Et)=>Q0(zt,h,st,Mt,U>0?Vt:-Lt,U>0?Lt:-Vt,$t,Et);rt(s.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),rt(s.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),rt(s.stucco,M.a1+.1,M.a1+.3,M.hw+.3,C.hw,0,6.14),rt(s.painted,M.a1+.08,M.a1+.32,M.hw+.32,C.hw,6.14,6.22),rt(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,V+.07,6.14),rt(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const it=M.a1-(U>0?.98:1.38),ht=U>0?3.63:3.82;rt(s.timberDark,it-.44,it+.44,M.hw-.055,M.hw,ht,5.25);for(let zt=0;zt<2;zt++){const st=it-.395+.405*zt;rt(s.shutterG,st,st+.385,M.hw-.071,M.hw-.055,ht+.04,5.21)}rt(s.terra,it-.5,it+.5,M.hw-.2,M.hw,ht-.065,ht),s.painted.horizontal(ke(h,it-.5,it+.5,U*M.hw,U*(M.hw-.2)),ht-.065,!1);for(let zt=-4;zt<=4;zt++)rt(s.ironB,it+zt*.11-.009,it+zt*.11+.009,M.hw-.168,M.hw-.15,ht,ht+.88);rt(s.ironB,it-.46,it+.46,M.hw-.18,M.hw-.14,ht+.88,ht+.915);for(const zt of[it-.46,it+.44])rt(s.ironB,zt,zt+.02,M.hw-.14,M.hw,ht+.88,ht+.915)}{const it=(ht,zt,st,Mt,Vt,Lt)=>Q0(ht,h,27.85-Mt,27.85+Mt,-.52+zt,-.52+st,Vt,Lt);for(const ht of[-1,1]){const zt=ht*.575;it(s.painted,Math.min(.99*ht,1.54*ht),Math.max(.99*ht,1.54*ht),.14,0,2.56);for(let st=-3;st<=3;st++){const Mt=zt+st*.135;it(s.ironB,Mt-.013,Mt+.013,.017,.04,2.3)}for(const st of[.04,2.26])it(s.ironB,zt-.415,zt+.415,.021,st,st+.04);if(ht<0)for(let st=0;st<6;st++){const Mt=zt-.405+st*.135;Q0(s.timber,h,27.85+.028,27.85+.075,-.52+Mt,-.52+Mt+.133,0,2.3)}}it(s.painted,-.16,.16,.14,0,2.3),it(s.painted,-.99,.99,.14,2.3,2.56),R(27.85,-.52,1.27,.575,2.56,.16),Q0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Q0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=Qn.find(U=>U.id==="6265201UF1366N_part2");if(O){const[U,rt]=[...O.ring].sort((e0,Ht)=>M0(h,...e0)[0]-M0(h,...Ht)[0]).slice(0,2).sort((e0,Ht)=>M0(h,...e0)[1]-M0(h,...Ht)[1]),it=rt[0]-U[0],ht=rt[1]-U[1],zt=Math.hypot(it,ht),st=zt/2,Mt=H0([(U[0]+rt[0])/2,(U[1]+rt[1])/2],[ht,-it]),Vt=(e0,Ht,u0,q0,k0,K0,F0)=>Q0(e0,Mt,Ht,u0,q0,k0,K0,F0),Lt=2.17,$t=1.08,Et=4.22,Jt=5.7,Kt=6.06,x0=2.2;m.push(Ds(Mt,0,st,0,Et,$t,Lt,.32)),Vt(s.stucco,.32,x0,-st,st,Lt+$t,Kt),s.soffit.horizontal(ke(Mt,.32,x0,-$t,$t),Lt+$t,!1),Vt(s.painted,0,.32,-st,st,Jt,Kt),Vt(s.painted,-.035,.32,-.083,.083,Et,Jt),Vt(s.painted,-.055,0,-st,st,Jt,Jt+.07),Vt(s.painted,-.052,0,-st,st,Et-.1,Et),Vt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Vt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Vt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Vt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Vt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const e0 of[-.092,.092])Vt(s.ironB,-.353,-.329,e0-.012,e0+.012,3.51,3.83);for(const e0 of[-1,1]){const Ht=(u0,q0,k0,K0,F0,d0,z0)=>Vt(u0,q0,k0,e0>0?K0:-F0,e0>0?F0:-K0,d0,z0);Ht(s.stucco,.32,x0,$t,st,0,Lt+$t),Ht(s.painted,0,.32,st-.16,st,Et,Jt),Ht(s.timberDark,.12,.32,.083,st-.16,Et,Jt);for(let u0=0;u0<3;u0++){const q0=(st-.3)/3,k0=.12+u0*q0;if(u0===2){Ht(s.timberDark,.065,.12,k0,k0+q0-.035,Et+.06,Jt-.065);for(let K0=0;K0<18;K0++){const F0=Et+.092+.074*K0;Ht(s.timber,.043,.065,k0+.023,k0+q0-.058,F0,F0+.042)}}else Ht(s.glass,.1,.12,k0,k0+q0-.035,Et+.06,Jt-.065);u0<2&&Ht(s.timberDark,.085,.1,k0,k0+q0-.035,Et+.67,Et+.703)}}for(const e0 of[-1,1]){const Ht=e0<0?-st+.16:.083,u0=e0<0?-.083:st-.16;Vt(s.painted,-.075,.12,Ht,u0,Et,Et+.045),s.painted.horizontal(ke(Mt,-.075,0,Ht,u0),Et,!1)}for(let e0=0;e0<16;e0++){const[Ht,u0]=at(Mt,-.589,(e0-7.5)*zt/16),q0=new ps(.074,.012,5,9,Math.PI);q0.rotateY(Math.atan2(-Mt.cz,Mt.cx)).translate(Ht,Kt-.081,u0),ba.push(q0)}Ha(s,{p:rt,d:[-Mt.cx,-Mt.cz],n:[-Mt.ax,-Mt.az],len:zt,H:Kt},1.7)}Q0(s.painted,h,C.a1-.032,C.a1+.232,-1.7,C.hw,V,V+.055),z(C.a0,C.a1+.3,-1.7,C.hw),Q0(s.painted,h,C.a1,C.a1+.2,-1.7,C.hw,W0,V),d.push({p:at(h,M.a0+.2,M.hw),q:at(h,M.a1-.2,M.hw),n:[-h.cx,-h.cz],top:3.4}),d.push({p:at(h,M.a1-.2,-M.hw),q:at(h,M.a0+.2,-M.hw),n:[h.cx,h.cz],top:3.4});const N=[],$=[],B=new C0,H=new C0,Y=(U,rt,it,ht)=>{const[zt,st]=at(h,U,rt),Mt=new tt(-Math.sign(rt)*h.cx,0,-Math.sign(rt)*h.cz),Vt=new mn().setFromUnitVectors(new tt(0,1,0),Mt),Lt=cn([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(Lt.applyQuaternion(Vt).translate(zt,W0+it,st)),N.push(new Xs(ht,14,10).translate(zt+.045*Mt.x,W0+it,st+.045*Mt.z))};for(const{side:U,along:rt,width:it,height:ht,bays:zt}of Na){const st=(Kt,x0,e0,Ht,u0,q0,k0)=>Q0(Kt,h,x0,e0,U*O0-Math.max(U*Ht,U*u0),U*O0-Math.min(U*Ht,U*u0),W0+q0,W0+k0),Mt=rt-it/2,Vt=rt+it/2,Lt=6.55,$t=na/2,Et=zt[0]-$t,Jt=zt[1]+$t;for(const[Kt,x0]of[[0,Et],[zt[0]+$t,Mt-.1],[Vt+.1,zt[1]-$t],[Jt,Lt-.44],[Lt+.44,v]])st(s.painted,Kt,x0,-P1-.06,0,-W0,2.65);st(B,Et,Jt,-.025,.016,-.04,kn),st(s.painted,Mt-.1,Vt+.1,-.3,0,ht+.08,2.65),s.painted.horizontal(ke(h,Mt-.1,Vt+.1,U*O0,U*(O0+.27)),W0+ht+.08,!1),st(s.terra,Mt-.1,Vt+.1,-.26,-.025,0,kn);for(const Kt of zt){const x0=Kt-$t,e0=Kt+$t,Ht=P1,u0=kn;st(s.terra,x0,e0,-Ht-.04,-.025,0,u0);const q0=new fs;q0.moveTo(-$t,2.1),q0.quadraticCurveTo(0,2.32,$t,2.1),q0.lineTo($t,2.65),q0.lineTo(-$t,2.65),q0.closePath();const k0=new Ls(q0,{depth:Ht+.05,bevelEnabled:!1,curveSegments:18}),[K0,F0]=at(h,Kt,U*O0+Math.min(U,0)*(Ht+.05));k0.applyMatrix4(new $e().makeBasis(new tt(h.ax,0,h.az),new tt(0,1,0),new tt(h.cx,0,h.cz)).setPosition(K0,W0,F0));const d0=new Y0(k0,t.painted);d0.castShadow=d0.receiveShadow=!0,e.add(d0);const z0=U>0&&Kt===zt[1],E0=z0?s.timberDark:s.timber,m0=(L0,$0,B0,pt,Dt,Ot,p0)=>st(L0,Kt+$0,Kt+B0,pt-Ht,Dt-Ht,u0+Ot,u0+p0);m0(s.timberDark,-$t,$t,-.07,-.015,0,2.14),m0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const L0 of[-1,1])m0(s.timberDark,L0*.438-.023,L0*.438+.023,-.016,.036,0,2.045),m0(E0,L0*.373-.036,L0*.373+.036,.007,.026,.02,1.98);for(const L0 of[.02,.82,1.9])m0(E0,-.34,.34,.007,.026,L0,L0+.08);for(let L0=0;L0<6;L0++){const $0=-.33+L0*.11,B0=E0.seed;for(const[pt,Dt]of[[.1,.82],[.9,1.9]])z0&&(E0.seed=-(Dt-pt)),m0(E0,$0,$0+.106,.008,.017,pt,Dt);E0.seed=B0}m0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const L0 of[-.11,0,.11]){const[$0,B0]=at(h,Kt+L0,U*(O0+Ht-.034));$.push(new bo(.011,.011,.36,10).translate($0,W0+u0+1.36,B0));for(const p0 of[1.19,1.53]){const[l0,G0]=at(h,Kt+L0,U*(O0+Ht-.023));Oe.push(new Xs(.017,10,6).translate(l0,W0+u0+p0,G0))}const[pt,Dt]=at(h,Kt,U*(O0+Ht-.051)),Ot=new mn().setFromUnitVectors(new tt(0,1,0),new tt(h.ax,0,h.az));$.push(new bo(.01,.01,.36,10).applyQuaternion(Ot).translate(pt,W0+u0+1.36+L0,Dt))}if(Y(Kt-.32,U*(O0+Ht-.025),u0+.86,.03),z0)st(s.terra,Kt-.307,Kt+.307,-.82,-.203,u0,u0+.004);else{st(s.painted,Kt-.37,Kt+.37,-.82,-.14,u0,u0+.004);const L0=($0,B0)=>{const pt=U*(O0+B0);H.horizontal(ke(h,$0-.035,$0+.035,pt-.035,pt+.035),W0+u0+.006,!0,(Dt,Ot)=>{const[p0,l0]=M0(h,Dt,Ot);return[.5-U*(p0-$0)/.07,.5+U*(l0-pt)/.07]})};for(let $0=0;$0<10;$0++)L0(Kt+($0-4.5)*.073,.18);for(const $0 of[-1,1])for(let B0=1;B0<=8;B0++)L0(Kt+$0*.3285,.18+B0*.073)}st(s.coir,Kt-.29,Kt+.29,-.81,-.22,u0+.004,u0+.019),st(s.painted,x0,x0+.022,-.46,-.38,1.16,1.25)}st(s.timberDark,Mt-.1,Vt+.1,-.25,-.19,kn,ht+.08);for(const Kt of[Mt-.1,Vt])st(s.timberDark,Kt,Kt+.1,-.19,-.135,kn,ht),st(s.timber,Kt+.016,Kt+.084,-.135,-.128,kn,ht);st(s.timberDark,Mt-.1,Vt+.1,-.19,-.135,ht,ht+.08),st(s.timber,Mt-.084,Vt+.084,-.135,-.128,ht,ht+.064);for(const Kt of[Mt,rt]){const x0=Kt+it/2;st(s.timberDark,Kt+.004,x0-.004,-.19,-.16,kn+.004,ht);for(const[e0,Ht]of[[.12,.79],[.9,ht-.1]]){const u0=(k0,K0)=>{const F0=Kt+.06+k0,d0=x0-.06-k0,z0=e0+k0,E0=Ht-k0,m0=($0,B0)=>{const[pt,Dt]=at(h,$0,U*(O0+K0));return[pt,W0+B0,Dt]},L0=[m0(F0,z0),m0(d0,z0),m0(d0,E0),m0(F0,E0)];return U===1?L0.reverse():L0};let q0=u0(0,.16);for(const[k0,K0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const F0=u0(k0,K0);for(let d0=0;d0<4;++d0){const z0=(d0+1)%4;(k0===.028||k0===.037?s.timber:s.timberDark).quad(q0[d0],q0[z0],F0[z0],F0[d0])}q0=F0}s.timber.quad(q0[0],q0[1],q0[2],q0[3],Kt,e0)}}for(const Kt of[-.042,.042])for(const x0 of[.24,.85,1.81]){const[e0,Ht]=at(h,rt+Kt,U*(O0+.154));N.push(cn([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],e0,W0+x0-.03,Ht,10))}Y(rt+U*(it/2-.042),U*(O0+.16),.85,.021),st(s.painted,Lt-.44,Lt+.44,-.3,0,0,.97),st(s.painted,Lt-.44,Lt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ke(h,Lt-.44,Lt+.44,U*O0,U*(O0+.17)),W0+2.08,!1),st(s.terra,Lt-.46,Lt+.46,-.25,.065,.96,1),s.terra.horizontal(ke(h,Lt-.46,Lt+.46,U*O0,U*(O0-.065)),W0+.96,!1),st(s.timberDark,Lt-.44,Lt+.44,-.25,-.17,1,2.08),co(s,st,Lt-.44,Lt,1,2.08,-.16,s.timberDark),co(s,st,Lt,Lt+.44,1,2.08,-.16,s.timberDark),st(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Kt of[5.575,5.876])st(s.painted,Kt,Kt+.029,0,.019,.17,.45);for(const Kt of[.17,.422])st(s.painted,5.604,5.876,0,.019,Kt,Kt+.028);for(let Kt=0;Kt<10;Kt++){const x0=.198+.0224*Kt;st(s.painted,5.604,5.876,.004,.014,x0,x0+.019)}}const ct=new Y0(Kn($),t.ironGreen);ct.name="elena-door-grilles",ct.castShadow=ct.receiveShadow=!0,e.add(ct);const lt=new Y0(Kn(N),t.brass);lt.name="elena-brass-knobs",e.add(lt);const Pt=po.signs[0],[Ct,Nt]=at(h,Math.min(Pt.along,w-Pt.width/2-.05),O0);x.push({x:Ct,z:Nt,y:W0+Pt.up,nx:-h.cx,nz:-h.cz,text:Pt.text.join(" "),w:Pt.width});const r0=po.hatch;Q0(s.painted,h,r0.along-r0.width/2,r0.along+r0.width/2,O0-.025,O0,r0.up-r0.height/2,r0.up+r0.height/2);const kt=new C0;Cc(s,h,po.lantern.along,Zn,kt);const[h0,w0]=at(h,po.lantern.along,0),Yt=new Y0(cn([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],h0,Zn-.386,w0,16),t.ceramicWhite);Yt.name="elena-unlit-globe",e.add(Yt);{const U=at(h,-.3,O0+.3),rt=at(h,-.3,-O0-.3),it=rt[0]-U[0],ht=rt[1]-U[1],zt=Math.hypot(it,ht),st=[it/zt,ht/zt];Ha(s,{p:U,d:st,n:[st[1],-st[0]],len:zt,H:u})}{const U=ao.gateway,rt=U.opening[1],it=U.thickness/2,ht=new fs;ht.moveTo(-rt-.16,0),ht.lineTo(-rt,0),ht.lineTo(-rt,U.archSpring),ht.absellipse(0,U.archSpring,rt,U.archCrown-U.archSpring,Math.PI,0,!0,0),ht.lineTo(rt,0),ht.lineTo(rt+.16,0),ht.lineTo(rt+.16,U.top-.13),ht.quadraticCurveTo(0,U.top+.13,-rt-.16,U.top-.13);const zt=new Ls(ht,{depth:U.thickness,bevelEnabled:!1,curveSegments:24});zt.rotateY(Math.atan2(De.ax,De.az));const[st,Mt]=at(De,-it,0);zt.translate(st,0,Mt),m.push(zt);const Vt=new fs,Lt=U.top-.13;Vt.moveTo(-.98,Lt-.02),Vt.quadraticCurveTo(0,Lt+.27,.98,Lt-.02),Vt.lineTo(.98,Lt+.065),Vt.quadraticCurveTo(0,Lt+.355,-.98,Lt+.065);const $t=new Ls(Vt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Et,Jt]=at(De,-.21,0);$t.rotateY(Math.atan2(De.ax,De.az)).translate(Et,0,Jt),m.push($t);for(const[d0,z0,E0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const m0=E0/2;Q0(s.ironB,De,d0-m0,d0+m0,z0-m0,z0+m0,0,.004),Q0(s.rubber,De,d0-m0+.011,d0+m0-.011,z0-m0+.011,z0+m0-.011,.004,.007),Q0(s.ironB,De,d0-.016,d0+.016,z0-.04,z0+.04,.007,.009)}for(const d0 of U.points){const z0=M0(De,d0[0],d0[1])[1],E0=Math.sign(z0),m0=(l0,G0,ce,ve,ee,R0,I0)=>Q0(l0,De,G0,ce,Math.min(ve*E0,ee*E0),Math.max(ve*E0,ee*E0),R0,I0);m0(s.stucco,-it,it,rt+.15,Math.abs(z0),0,U.height),m0(s.painted,-it-.025,it+.025,rt+.14,Math.abs(z0),1.99,2.06);for(let l0=0;l0<=8;l0++){const G0=-.9+.091*l0,ce=l0===0||l0===8?.018:.009;m0(s.ironG,G0-ce,G0+ce,rt-.044,rt-.016,.045,1.99)}for(const l0 of[.045,.26,1.01,1.78,1.96])m0(s.ironG,-.92,-.15,rt-.05,rt,l0,l0+.032);for(const l0 of[.23,1.54])m0(s.ironB,-.22,-.1,rt-.06,rt+.04,l0,l0+.07);const[L0,$0]=at(De,.16,E0*1.01),[B0,pt]=at(De,.16,E0*2.38);if(d.push({p:[L0,$0],q:[B0,pt],n:[-De.ax,-De.az],top:2.42,base:1.65}),E0<0){const l0=ao.walls.find(je=>je.id==="elena-north-patio-east"),G0=l0.doors[0],{from:ce,to:ve}=ao.lane,ee=H0([De.ox,De.oz],[ve[0]-ce[0],ve[1]-ce[1]]),R0=M0(ee,G0.at[0],G0.at[1])[0],I0=.87,le=I0+l0.thickness,ge=8.75,we=G0.width+.18,_e=R0-we/2,me=(je,xe,qe,wo,lo,hn,tn)=>Q0(je,ee,xe,qe,-lo,-wo,hn,tn);me(s.stucco,.12,ge,I0,le,-.012,l0.height),me(s.painted,.12,ge,I0-.012,le+.014,l0.height,l0.height+.045),s.painted.horizontal(ke(ee,.12,ge,-I0,.012-I0),l0.height,!1),me(o,.14,ge,.748,I0+.01,-.005,.003);for(const je of[R0-we,R0]){const xe=je-G0.width/2,qe=je+G0.width/2;me(s.timberDark,xe,qe,I0-.014,I0+.012,0,G0.height);for(let lo=0;lo<9;lo++){const hn=xe+lo*G0.width/9;me(s.timberDark,hn+.002,hn+G0.width/9-.002,I0-.023,I0-.014,.018,G0.height)}for(const lo of[xe,qe-.055])me(s.timberDark,lo,lo+.055,I0-.036,I0-.023,.008,G0.height);for(const lo of[.015,.74,G0.height-.065])me(s.timberDark,xe+.055,qe-.055,I0-.036,I0-.023,lo,lo+.058);const wo=je<_e?xe+.08:qe-.08;me(s.ironB,wo-.015,wo+.015,I0-.068,I0-.022,.916,.95),me(s.ironB,wo-.028,wo+.028,I0-.095,I0-.066,.905,.961)}for(const je of[_e-we,_e,_e+we])me(s.painted,je-.09,je+.09,I0-.082,I0+.02,0,l0.height+.065);me(s.painted,_e-we-.09,_e+we+.09,I0-.079,I0+.03,G0.height,l0.height+.065),s.painted.horizontal(ke(ee,_e-we-.09,_e+we+.09,-I0,.079-I0),G0.height,!1);const go=H0(at(ee,_e,-.915),[ee.cx,ee.cz]);R(0,0,we+.14,we/2,l0.height+.045,.17,go);continue}const Dt=1.36,Ot=2.55,p0=1.62;m0(s.painted,.13,8.75,Dt,Dt+.18,0,2.78),m0(s.painted,.13,8.75,Dt-.025,Dt+.205,1.87,1.94),m0(s.timberDark,Ot,Ot+p0,Dt-.03,Dt,.62,2.02);for(let l0=0;l0<28;l0++)m0(s.timber,Ot,Ot+p0,Dt-.045,Dt-.03,.63+l0*.049,.67+l0*.049);m0(s.painted,Ot-.065,Ot+p0+.065,Dt-.22,Dt,.51,.6),m0(s.terra,Ot-.08,Ot+p0+.08,Dt-.24,Dt,.6,.635);for(let l0=0;l0<=12;l0++){const G0=Ot+p0*l0/12;m0(s.ironG,G0-.011,G0+.011,Dt-.212,Dt-.19,.63,2.07)}for(const l0 of[.7,1.46,2.04]){m0(s.ironG,Ot,Ot+p0,Dt-.22,Dt-.18,l0,l0+.028);for(const G0 of[Ot,Ot+p0])m0(s.ironG,G0-.012,G0+.012,Dt-.2,Dt,l0,l0+.028)}for(const l0 of[1.3,2.2,4.7,5.6,6.5,7.4])m0(s.painted,l0-.4,l0+.4,.79,Dt,0,.31),m0(s.coir,l0-.36,l0+.36,.84,Dt-.05,.31,.32)}const Kt=mr.walls.find(d0=>d0.id==="elena-north-corner-patio-wall");for(let d0=0;d0<2;d0++){const z0=Kt.points[d0],E0=Kt.points[d0+1],m0=Math.hypot(E0[0]-z0[0],E0[1]-z0[1]),L0=[(E0[0]-z0[0])/m0,(E0[1]-z0[1])/m0],$0=[L0[1],-L0[0]],B0={p:z0,d:L0,n:$0,H:Kt.height},pt=vo(B0);pt(s.stucco,d0===1?.012:-.12,m0,-Kt.thickness,0,0,Kt.height),pt(s.painted,-.14,m0+.14,-Kt.thickness-.03,.04,Kt.height,Kt.height+.065);const Dt=(Ot,p0=0)=>[z0[0]+Ot*L0[0]+p0*$0[0],z0[1]+Ot*L0[1]+p0*$0[1]];if(d0)Yu(s,B0,e,t,r,ar.lamp.out+Kt.thickness/2);else{const{centre:Ot,y:p0,tileW:l0,words:G0,gap:ce}=ar.sign,[ve,ee]=Dt(Ot-.04);x.push({x:ve,z:ee,y:p0,nx:$0[0],nz:$0[1],text:G0.join(" "),w:G0.join("").length*l0+2*ce});const R0=Kt.doors[0],I0=Math.hypot(R0.at[0]-z0[0],R0.at[1]-z0[1]);for(let le=0;le<10;le++){const ge=I0+R0.width*(le/10-.5);pt(s.timberDark,ge,ge+R0.width/10-.003,0,.046,0,R0.height)}pt(s.ironB,I0-.07,I0-.035,.04,.1,1.07,1.14)}for(const Ot of ar.climbers.filter(p0=>p0.segment===d0))d.push({p:Dt(Ot.from),q:Dt(Ot.to),n:$0,top:Ot.base+Ot.height-.17,base:Ot.base,stemAt:d0===0?.36:void 0})}const x0=Ue.doorWidth/2;Q0(s.painted,p,-2.5/2,Ue.wallWidth/2,-.09,.09,0,Ue.wallHeight+Ue.rise);const e0=s.painted.seed,Ht=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const d0 of Ue.steps){Q0(s.painted,p,-d0.width/2,d0.width/2,d0.front,d0.back,0,d0.top-.02),Q0(s.painted,p,-d0.width/2+.001,d0.width/2-.001,d0.front+.002,d0.back-.001,d0.top-.02,d0.top-.003);for(let z0=0;z0<6;z0++){const E0=d0.width*(z0/6-.5);Q0(s.terra,p,E0,E0+d0.width/6-.004,d0.front,d0.back-.004,d0.top-.02,d0.top)}}s.painted.seed=e0,s.terra.seed=Ht;{const{height:d0,ring:z0}=Ue.bed,[E0,m0]=Ue.steps,[L0,$0]=M0(p,z0[0][0],z0[0][1]),[B0,pt]=M0(p,...at(se,0,.92)),Dt=m0.width/2,Ot=E0.width/2+.14,p0=-.18/2,l0=(R0,I0)=>at(p,R0,I0),G0=[l0(Dt,p0),l0(Dt,m0.back),l0(Dt,E0.back),l0(Ot-.003,E0.back),l0(Ot-.003,pt-.003),l0(B0,pt-.003),l0(B0,p0)],ce=(R0,I0,le)=>s.painted.quad([I0[0],le,I0[1]],[R0[0],le,R0[1]],[R0[0],d0,R0[1]],[I0[0],d0,I0[1]]);ce(G0[1],G0[2],m0.top-.02);for(let R0=2;R0<G0.length-1;R0++)ce(G0[R0],G0[R0+1],R0===2?E0.top-.02:-.012);const ve=d0-.06,ee=[l0(Ot+.035,$0+.105),l0(Ot+.035,E0.back+.035),l0(L0+.014,E0.back+.035),l0(L0+.014,p0-.11),l0(B0-.06,p0-.11),l0(B0-.06,$0+.105)];s.painted.horizontal(G0,d0,!0,void 0,[ee]);for(let R0=0;R0<ee.length;R0++)ce(ee[R0],ee[(R0+1)%ee.length],ve);s.coir.horizontal(ee,ve)}{const{ring:d0,height:z0}=Ue.eastPlanter,[,,[E0],[,m0],[L0]]=d0.map(([R0,I0])=>M0(p,R0,I0)),[$0,B0,pt]=Ue.steps,Dt=-B0.width/2,Ot=-.18/2,p0=(R0,I0)=>at(p,R0,I0),l0=L0+.12,G0=[p0(Dt,Ot),p0(Dt,pt.front),p0(Dt,B0.back-.004),p0(Dt,$0.back),p0(-$0.width/2,$0.back),p0(E0,$0.back),p0(E0,m0+.03),p0(E0-.009,m0+.009),p0(E0-.03,m0),p0(l0,m0),p0(l0,-1.119),p0(L0-.018,-1.119),p0(L0-.018,Ot),p0(-2.5/2,Ot)],ce=(R0,I0,le)=>{for(let ge=0;ge<le;ge++){const[we,_e]=R0[ge],[me,go]=R0[(ge+1)%R0.length],je=I0[ge]??-.012;je>=z0||s.painted.quad([we,je,_e],[me,je,go],[me,z0,go],[we,z0,_e])}};ce(G0,[pt.top,B0.top-.02,B0.top,$0.top-.02],G0.length-1);const ve=[p0(L0+.1,m0+.12),p0(E0,m0+.12),p0(E0,Ot-.09),p0(L0+.1,Ot-.09)];s.painted.horizontal(G0,z0,!0,void 0,[ve]);const ee=z0-.065;ce(ve,ve.map(()=>ee),ve.length),s.coir.horizontal(ve,ee)}{const d0=Ue.rise,z0=d0+Ue.doorHeight,E0=x0-.054,m0=E0-.077,L0=s.timberDark,$0=L0.seed,B0=(R0,I0,le)=>{const[ge,we]=at(p,R0,I0);return[ge,le,we]},pt=[[d0+.009,d0+.124],[d0+.67,d0+.819],[z0-.168,z0-.079]];Q0(L0,p,-x0,x0,-.098,-.086,d0,z0);for(const[R0,I0]of[[pt[0][1],pt[1][0]],[pt[1][1],pt[2][0]]]){const le=I0-R0,ge=W0+kn+.1;L0.seed=-le;for(let we=0;we<4;we++){const _e=m0*(we*.5-1),me=_e+m0*.5,go=(xe,qe)=>[we%2?.106-xe:xe,ge+(we<2?qe:le-qe)],je=(xe,qe,wo,lo,hn,tn)=>L0.quadUV(B0(xe,qe,R0),B0(xe,qe,I0),B0(lo,hn,I0),B0(lo,hn,R0),go(wo,0),go(wo,le),go(tn,le),go(tn,0));je(_e,-.098,0,_e+.005,-.108,.003),je(_e+.005,-.108,.003,me-.005,-.108,.103),je(me-.005,-.108,.103,me,-.098,.106)}}L0.seed=$0;for(const R0 of[-1,1]){const I0=(le,ge,we,_e)=>Q0(L0,p,R0>0?le:-ge,R0>0?ge:-le,we,-.097,d0,_e);I0(m0,E0,-.13,z0-.079),I0(E0+.009,x0,-.125,z0-.046),I0(E0+.017,E0+.032,-.142,z0-.061)}Q0(L0,p,-x0,x0,-.125,-.097,z0-.046,z0),Q0(L0,p,-E0-.032,E0+.032,-.142,-.097,z0-.061,z0-.046),L0.horizontal(ke(p,-E0-.032,E0+.032,-.142,-.098),z0-.061,!1);for(const[R0,I0]of pt){const le=(ge,we,_e,me)=>L0.quadUV(B0(-m0,we,ge),B0(-m0,me,_e),B0(m0,me,_e),B0(m0,we,ge),[ge,0],[_e,0],[_e,2*m0],[ge,2*m0]);le(R0,-.098,R0,-.124),le(R0,-.124,R0+.007,-.13),le(R0+.007,-.13,I0-.007,-.13),le(I0-.007,-.13,I0,-.124),le(I0,-.124,I0,-.098)}const Dt=-E0+.041,Ot=d0+.81;Q0(s.ironB,p,Dt-.017,Dt+.017,-.141,-.128,Ot-.126,Ot+.058),Q0(s.ironB,p,Dt-.009,Dt+.009,-.18,-.139,Ot-.009,Ot+.009),Q0(s.ironB,p,Dt-.012,Dt+.079,-.184,-.17,Ot-.009,Ot+.009);const[p0,l0]=at(p,Dt+.049,-.129),G0=new tt(-p.cx,0,-p.cz),ce=new mn().setFromUnitVectors(new tt(0,1,0),G0),ve=cn([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Oe.push(ve.applyQuaternion(ce).translate(p0,Ot-.091,l0));for(const R0 of[-x0-Ue.frame.width,x0])Q0(s.painted,p,R0,R0+Ue.frame.width,-.15,.1,0,2.36);Q0(s.painted,p,-x0,x0,-.15,.1,z0,2.36),s.painted.horizontal(ke(p,-x0,x0,-.15,-.125),z0,!1);const ee=(R0,I0,le,ge,we)=>{const _e=go=>{const je=R0*(go/8-1),xe=.0275*(1+Math.cos(Math.PI*je/R0)),qe=(wo,lo)=>{const[hn,tn]=at(p,je,wo);return[hn,lo+xe,tn]};return[qe(I0-.06,ge),qe(-I0,ge),qe(-I0,le),qe(I0-.06,le)]};let me=_e(0);s.painted.quad(me[0],me[1],me[2],me[3]);for(let go=1;go<=16;go++){const je=_e(go);for(let xe=we?0:1;xe<4;xe++){const qe=(xe+1)%4;s.painted.quad(me[xe],je[xe],je[qe],me[qe])}me=je}s.painted.quad(me[3],me[2],me[1],me[0])};ee(Ue.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ee(Ue.frame.copingHalfWidth,.205,2.34,2.395,!0)}const u0=mr.walls.find(d0=>d0.id==="cervantes-north-garden-wall-west"),[q0,k0]=u0.points,K0=H0(k0,[q0[0]-k0[0],q0[1]-k0[1]]),F0=Math.hypot(q0[0]-k0[0],q0[1]-k0[1]);Q0(s.painted,K0,0,F0,-.11,.11,0,u0.height+ie),Q0(s.painted,K0,0,F0,-.14,.14,u0.height+ie,u0.height+ie+.065);for(const d0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])d.push({p:at(K0,d0,-.13),q:at(K0,d0+2.12,-.13),n:[-K0.cx,-K0.cz],top:2.75,base:1.25});for(const d0 of[-.535,-.175])Q0(s.ironB,se,-1.015,-.665,d0-.175,d0+.175,0,.004),Q0(o,se,-1.004,-.676,d0-.164,d0+.164,.004,.006);Go.forEach((d0,z0)=>{const E0=ie*(z0+1)/Go.length,[m0,L0,$0,B0]=ke(se,d0,Go[z0+1]??ko,.02,.78),pt=(Dt,Ot,p0=0)=>s.painted.quad([Dt[0],p0,Dt[1]],[Ot[0],p0,Ot[1]],[Ot[0],E0,Ot[1]],[Dt[0],E0,Dt[1]],0,p0);pt(L0,m0),pt(B0,$0),pt(m0,B0,ie*z0/Go.length),z0===Go.length-1&&pt($0,L0),Q0(o,se,d0-.016,d0+.095,.01,.78,E0-.043,E0+.004)})}gu(s,t,e,x,d);const Gt=Xe,S0=6.05;Q0(s.stucco,Gt,an,No,-Me-.3,-Me,0,S0),Q0(s.stucco,Gt,an,No,Me,Me+.3,0,S0),Q0(s.painted,Gt,an,No,-Me,Me,fn,fn+.25),Q0(s.stucco,Gt,an,No,-Me-.3,Me+.3,S0-.2,S0),s.soffit.horizontal(ke(Gt,an,No,-Me,Me),fn,!1),m.push(Ds(Gt,an-.3,Me+.3,0,S0,Me-.1,ie+1.48,.3)),m.push(Ds(Gt,No-.3,Me+.3,0,S0,1.1,ie+1.73,.3));{const[U,rt]=at(Gt,3.4,0);Cc(s,Gt,3.4,fn),a.push({x:U,y:fn-.39,z:rt}),r.push({x:U,y:fn-.39,z:rt,hanging:!0});const it=at(Gt,an-.3,-Me-.3),ht=at(Gt,an-.3,Me+.3),zt=ht[0]-it[0],st=ht[1]-it[1],Mt=Math.hypot(zt,st),Vt=[zt/Mt,st/Mt];Ha(s,{p:it,d:Vt,n:[-Gt.ax,-Gt.az],len:Mt,H:S0});const Lt=at(Gt,1.68,Me-.01);x.push({x:Lt[0],y:ie+1.74,z:Lt[1],nx:-Gt.cx,nz:-Gt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const $t of[-1,1]){const Et=(Jt,Kt,x0,e0,Ht,u0,q0)=>Q0(Jt,Gt,Kt,x0,$t*Me-Math.max($t*e0,$t*Ht),$t*Me-Math.min($t*e0,$t*Ht),ie+u0,ie+q0);Et(s.painted,an,7.1,0,.045,0,.14),Et(s.timberDark,2.24,3.96,0,.084,0,2.3),Et(s.painted,2.18,4.02,0,.26,0,.095),Et(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Jt of[2.33,3.11]){Et(s.timber,Jt,Jt+.76,.084,.11,.11,2.22);for(const[Kt,x0]of[[.2,.86],[.97,2.13]])Et(s.timberDark,Jt+.08,Jt+.68,.11,.132,Kt,x0),Et(s.timber,Jt+.11,Jt+.65,.132,.145,Kt+.035,x0-.035)}for(const Jt of[3.02,3.16])Et(s.ironB,Jt,Jt+.034,.11,.19,.92,.98);Et(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Jt=0;Jt<18;Jt++)Et(s.timber,5.16,5.88,.035,.056,1.04+.055*Jt,1.08+.055*Jt);Et(s.terra,5.08,5.96,0,.13,.96,1)}}{const U=rn.find(Jt=>Jt.id==="miguel-inner"),rt=U.pts[U.pts.length-2],it=U.pts[U.pts.length-1],ht=H0(rt,[it[0]-rt[0],it[1]-rt[1]]),zt=Math.hypot(it[0]-rt[0],it[1]-rt[1]);m.push(Ds(ht,zt-.6,2.6,0,3.6,.85,ie+2,.35));for(const Jt of[-1,1]){const Kt=(Ht,u0,q0,k0,K0,F0,d0)=>Q0(Ht,Re,u0,q0,Jt>0?k0:-K0,Jt>0?K0:-k0,ie+F0,ie+d0);Kt(s.painted,-.36,Fo-.94,1.27,1.55,0,3.4),Kt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ht of[1.14,1.85]){for(const[u0,q0]of[[.12,.84],[.95,2.15]])Kt(s.timber,Ht,Ht+.65,1.18,1.2,u0,q0);Kt(s.ironB,Ht+.53,Ht+.58,1.13,1.19,.89,.95)}Kt(s.painted,1.03,2.63,1.03,1.265,0,.08);const x0=at(Re,Fo-1,Jt*.54),e0=at(Re,Fo-1,Jt*1.7);d.push({p:x0,q:e0,n:[-Re.ax,-Re.az],top:3.28,base:2.48})}s.soffit.horizontal(ke(Re,-.35,Fo,-1.27,1.27),fn,!1),Q0(s.painted,Re,-.35,Fo,-1.4,1.4,fn,fn+.24);for(const Jt of[2.55,7.35])Cc(s,Re,Jt,fn);for(const Jt of[-1,1]){const Kt=1.27*Jt,x0=Math.min(Kt,Kt-Jt*.05),e0=Math.max(Kt,Kt-Jt*.05);Q0(s.timberDark,Re,6.35,7.26,x0,e0,ie,ie+2.14);for(let Ht=0;Ht<3;Ht++)Q0(s.timber,Re,6.43,7.18,x0-.02,e0+.02,ie+.16+Ht*.63,ie+.71+Ht*.63)}m.push(Ds(Re,Fo-1.18,1.55,0,4,1.05,ie+1.68,.24));const st=at(ht,zt-.6,2.6),Mt=at(ht,zt-.6,-2.6),Vt=Mt[0]-st[0],Lt=Mt[1]-st[1],$t=Math.hypot(Vt,Lt),Et=[Vt/$t,Lt/$t];Ha(s,{p:st,d:Et,n:[Et[1],-Et[0]],len:$t,H:3.6})}const a0=(U,rt)=>{const[it,ht]=M0(se,U,rt);return it>-.95&&it<4.3&&ht<0},Xt=(U,rt)=>j2(c,U,rt),v0=(U,rt)=>Ro(_o[1],U,rt,.35)||Ro(_o[2],U,rt,.35)||Ro(_o[3],U,rt,.35)||Ro(_o[0],U,rt,.1);for(const U of rn){let rt=0;for(let it=0;it+1<U.pts.length;it++){const ht=U.pts[it],zt=U.pts[it+1],st=Math.hypot(zt[0]-ht[0],zt[1]-ht[1]),Mt=[(zt[0]-ht[0])/st,(zt[1]-ht[1])/st];for(const Vt of[-1,1]){const Lt=[-Mt[1]*Vt,Mt[0]*Vt],$t=.3;let Et=null,Jt=null;const Kt=e0=>{if(Et===null)return;const Ht=Et,u0=e0,q0=ht[0]+Mt[0]*((Ht+u0)/2)+Lt[0]*(U.hw+.06),k0=ht[1]+Mt[1]*((Ht+u0)/2)+Lt[1]*(U.hw+.06),K0=Ti(q0,k0);if(U.id==="cervantes"&&Vt>0&&(it===2||it===1&&Ht>st-1.3)){Et=null;return}if(U.id==="cervantes"&&it===1&&Vt<0&&Math.abs(u0-12.6)<.01&&Ht<11.28){const F0=(Ot,p0,l0)=>[ht[0]+Mt[0]*Ot+Lt[0]*p0,l0,ht[1]+Mt[1]*Ot+Lt[1]*p0],d0=[[Ht,.75,.87,K0+.2],[11.28,.75,.87,K0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ot,p0,l0,G0])=>[F0(Ot,p0,0),F0(Ot,l0,0),F0(Ot,p0,G0),F0(Ot,l0,G0)]),[z0,E0,m0,L0]=d0[0];s.painted.quad(E0,z0,m0,L0);for(let Ot=1;Ot<d0.length;Ot++){const[p0,l0,G0,ce]=d0[Ot-1],[ve,ee,R0,I0]=d0[Ot];s.painted.quad(p0,ve,R0,G0),s.painted.quad(ee,l0,ce,I0),s.painted.quad(ce,G0,R0,I0)}const[$0,B0,pt,Dt]=d0[d0.length-1];s.painted.quad($0,B0,Dt,pt),Et=null;return}if(U.id==="cervantes"&&it===2){const F0=(z0,E0,m0)=>[ht[0]+Mt[0]*z0+Lt[0]*E0,m0,ht[1]+Mt[1]*z0+Lt[1]*E0],d0=[Ht,...Ht<ko&&u0>ko?[ko]:[],u0];for(let z0=1;z0<d0.length;z0++){const E0=d0[z0-1],m0=d0[z0],L0=.18+ie*Math.min(1,E0/ko),$0=.18+ie*Math.min(1,m0/ko),B0=Vt>0?.75:.87,pt=1.62-B0;s.painted.quad(F0(E0,B0,L0),F0(E0,pt,L0),F0(m0,pt,$0),F0(m0,B0,$0)),s.painted.quad(F0(E0,B0,0),F0(E0,B0,L0),F0(m0,B0,$0),F0(m0,B0,0)),s.painted.quad(F0(m0,pt,0),F0(m0,pt,$0),F0(E0,pt,L0),F0(E0,pt,0))}Et=null;return}s.painted.obox(q0,k0,Mt[0],Mt[1],u0-Ht,.12,0,K0+.2),Et=null},x0=e0=>{if(Jt===null)return;const Ht=Jt,u0=e0;if(u0-Ht>.5){const q0=U.front+.13,k0=ht[0]+Mt[0]*((Ht+u0)/2)+Lt[0]*q0,K0=ht[1]+Mt[1]*((Ht+u0)/2)+Lt[1]*q0,F0=it===2&&Vt<0&&Math.abs(Ht-4.2)<.01&&u0===st,d0=U.id==="cervantes"&&(F0||Uc(k0,K0))?Ho([s.stucco.idx,s.painted.idx]):void 0,z0=1.85;s.stucco.obox(k0,K0,Mt[0],Mt[1],u0-Ht,.26,-.02,z0),s.painted.obox(k0,K0,Mt[0],Mt[1],u0-Ht+.02,.32,z0,z0+.06),s.painted.obox(k0,K0,Mt[0],Mt[1],u0-Ht,.2,z0+.06,z0+.12),d0==null||d0();const E0=[ht[0]+Mt[0]*Ht+Lt[0]*U.front,ht[1]+Mt[1]*Ht+Lt[1]*U.front],m0=[ht[0]+Mt[0]*u0+Lt[0]*U.front,ht[1]+Mt[1]*u0+Lt[1]*U.front];d.push({p:E0,q:m0,n:[-Lt[0],-Lt[1]],top:z0+.1})}Jt=null};for(let e0=0;e0<st;e0+=$t){const Ht=e0+$t/2,u0=ht[0]+Mt[0]*Ht+Lt[0]*(U.hw+.06),q0=ht[1]+Mt[1]*Ht+Lt[1]*(U.hw+.06);let k0=!Xt(u0,q0)&&!v0(u0,q0);for(const G0 of rn)G0!==U&&Ms(G0,u0,q0).d<G0.hw+.1&&(k0=!1);for(const G0 of _o)Ro(G0,u0,q0,.05)&&(k0=!1);u0>ae.x0&&u0<ae.x1&&q0>ae.z0&&q0<ae.z1&&(k0=!1);const K0=U.id==="pool-link"||U.id==="elena-north"&&Ht<bl+8.8,F0=U.id==="cervantes"&&Vt>0&&Math.abs(M0(p,u0,q0)[0])<.72,d0=U===Ml||U===Ir&&(rt+Ht>27.4||rt+Ht<(Vt>0?18.6:10)),z0=U.id==="cervantes"&&Vt<0&&a0(u0,q0);(F0||K0||d0||z0)&&(k0=!1);const E0=U.id==="cervantes"&&Uc(u0,q0);k0&&!E0&&Et===null&&(Et=e0),(!k0||E0)&&Kt(e0);const m0=ht[0]+Mt[0]*Ht+Lt[0]*(U.front+.15),L0=ht[1]+Mt[1]*Ht+Lt[1]*(U.front+.15);let $0=!Xt(m0,L0)&&!v0(m0,L0)&&!ri(m0,L0,.3);for(const G0 of rn)G0!==U&&Ms(G0,m0,L0).d<G0.front+.05&&($0=!1);Math.hypot(m0+145.08,L0-52.69)<3.3&&($0=!1),(d0||z0||K0||U.id==="elena-north"&&Vt>0&&Ht>33||U.id==="cervantes"&&Vt>0&&rt+Ht>12.5)&&($0=!1),$0&&Jt===null&&(Jt=e0),$0||x0(e0);const B0=(U.hw+.15+U.front)/2,pt=ht[0]+Mt[0]*Ht+Lt[0]*B0,Dt=ht[1]+Mt[1]*Ht+Lt[1]*B0,[Ot,p0]=M0(se,pt,Dt);!(Ot>-.8&&Ot<4.2&&p0<-.7&&p0>-3)&&k0&&!Xt(pt,Dt)&&!ri(pt,Dt,.1)&&Math.round(Ht/$t)%2===0&&l.push({x:pt,z:Dt,nx:Lt[0],nz:Lt[1],width:U.front-U.hw-.2,lane:U.id,s:rt+Ht})}Kt(st),x0(st)}rt+=st}}{const[U,rt]=bs.outline,it=Mt=>U[0]+(Mt-U[1])*(rt[0]-U[0])/(rt[1]-U[1]),ht=ae.z1,zt=ht+.2,st=[[ae.x0,ht],[ae.x0,zt],[it(zt),zt],[it(ht),ht]];s.painted.horizontal(st,.5),st.forEach(([Mt,Vt],Lt)=>{const[$t,Et]=st[(Lt+1)%st.length];s.painted.quad([Mt,0,Vt],[$t,0,Et],[$t,.5,Et],[Mt,.5,Vt])})}wu(s),qd(s),jd(e,t);const t0=(U,rt,it=!0,ht="")=>{if(!U.vertexCount)return;const zt=new Y0(U.build(),rt);zt.castShadow=it,zt.receiveShadow=!0,zt.name=ht,e.add(zt)};t0(B,T0({key:"elena-sill",surface:`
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
  vec2 centre = axis*(${po.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),t0(n,Gl(),!0,"eva-whitewash"),Ru(s),ap(s),t0(zd(s),Sd(),!0,"north-pool-north-patios"),t0(Fc(s,!0),T0({key:"np-awning-blue-stripes",params:{side:mo},surface:`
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
}`}),!0,"np-awning-white"),t0(s.stucco,t.stucco,!0,"stucco"),t0(s.painted,t.painted,!0,"painted"),t0(s.glass,t.glass,!1,"glass"),t0(s.timber,t.timber,!0,"timber"),t0(s.timberDark,t.timberDark,!0,"timberDark"),t0(s.ironG,t.ironGreen,!0,"ironG"),t0(s.ironB,t.ironBlack,!0,"ironB"),t0(s.terra,t.terracotta,!0,"terra"),t0(s.eaveClay,t.pot,!0,"eave-course"),t0(s.roof,t.roof,!0,"roof"),t0(s.soffit,t.painted,!1,"soffit"),t0(s.lantern,t.lanternPane,!1,"lantern"),t0(s.pane,t.lanternPane,!1,"lantern-panes");{const U=new Xs(.032,12,8);for(const rt of a){const it=new Y0(U,t.bulb);it.position.set(rt.x,rt.y,rt.z),it.scale.set(1,1.35,1),e.add(it)}}if(Oe.length){const U=new Y0(Kn(Oe),t.ironBlack);U.castShadow=!0,U.receiveShadow=!0,U.name="lantern-iron",e.add(U)}if(ba.length){const U=new Y0(Kn(ba),t.terracotta);U.castShadow=!0,U.receiveShadow=!0,U.name="tile-mouths",e.add(U)}t0(o,t.junctionStone,!0,"elena-inserts"),t0(H,Fu(),!1,"elena-lion-border"),t0(s.ceramic,t.ceramicBlue,!1,"ceramic"),t0(s.awning,t.awning,!0,"awnings"),t0(s.shutterG,t.timberGreen,!0,"shutters-green"),t0(s.coir,t.coir,!1,"doormats"),t0(s.hose,t.hose,!0,"hose"),t0(s.rubber,t.rubber,!1,"rubber");for(const[U,rt]of m.entries()){const it=new Y0(rt,U<2?t.painted:t.stucco);it.castShadow=!0,it.receiveShadow=!0,e.add(it)}return{group:e,masses:c,lanterns:r,climbers:d,beds:l,signs:x,bulbs:a}}function hp(){return{stucco:d2(),stuccoWarm:d2(new P0(1,.97,.92),"stuccoWarm"),painted:X3(),glass:td(),timber:U1(new P0(.3,.15,.07),"timber"),timberDark:U1(new P0(.16,.085,.045),"timberDark"),timberBench:U1(new P0(.11,.07,.045),"timberBench"),ironGreen:ei(new P0(.035,.085,.055),"ironGreen"),ironBlack:ei(new P0(.018,.018,.02),"ironBlack"),terracotta:K3(),rubber:J3(),roof:Q3(),leaves:bc("leaves",.72),bracts:bc("bracts",.6),fronds:bc("fronds",.5),bark:_r(),palmBark:_r(new P0(.24,.19,.13),"palmbark"),pot:od(),ceramicBlue:Gr(null,new P0(.55,.62,.78),"ceramicBlue"),ceramicWhite:Gr(null,new P0(.8,.8,.76),"ceramicWhite"),coping:nd(),steel:rd(),poolTile:id(),awning:ed(),lantern:f2(7),lanternPane:ld(),bulb:f2(55),foliageCore:ad(),brass:sd(),lawnLime:T0({key:"elena-rim",surface:`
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
  vec2 offset = wp.xz - vec2(${se.ox},${se.oz});
  vec2 axis = vec2(${se.ax},${se.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Go[0]} : (course < 2.5 ? ${Go[1]} : ${Go[2]});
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
}`}),cushion:ha(new P0(.72,.68,.6),"cushion"),lounger:ha(new P0(.75,.74,.72),"loungerframe"),lifeRing:ha(new P0(.75,.12,.06),"lifering"),lifeRingWhite:ha(new P0(.8,.8,.78),"liferingw"),soil:ha(new P0(.12,.08,.05),"soil"),timberGreen:U1(new P0(.035,.11,.06),"timberGreen"),coir:hd(),hose:ha(new P0(.03,.22,.06),"hose"),soilMound:dd()}}const di=.104,x1=.287,Ql=.066;function dp(t,o,e){const{water:n,id:s}=o,a=new C0,r=new C0,d=new C0;d.horizontal(n,R3);const l=n.map(([x,g],i)=>{const[c,f]=n[(i+n.length-1)%n.length],[h,u]=n[(i+1)%n.length],v=Math.hypot(u-f,h-c);return(b,w)=>[x+(u-f)*b/v,w,g-(h-c)*b/v]});let p=0;for(let x=0;x<n.length;x++){const g=(x+1)%n.length,i=l[x],c=l[g],f=p+Math.hypot(n[x][0]-n[g][0],n[x][1]-n[g][1]);r.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let u=1;u<h.length;u++){const v=h[u-1],b=h[u];a.quadUV(i(...v),c(...v),c(...b),i(...b),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[x,g,i]of[[r,e.poolTile,"mosaic"],[a,e.coping,"coping"],[d,cd(o),"water"]]){const c=new Y0(x.build(),g);c.name=s+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function fp(){const t=T0({key:"north-pool-steel",uniforms:{uCourtSkyGain:te.uSkyGain,uCourtSun:te.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function up(t,o,e=t.steel){const n=new io;n.name="pool-gardens";const s=[];for(const h of o)dp(n,h,t);const a=[],r=[],d=h=>h.id==="north"?r:a,l=(h,u,v=.022)=>{const b=new Ss(u.map(y=>new tt(...y))),w=new Ps(b,u.length*7,v,10,!1);return h.push(w),w},p=(h,u,v)=>{if(h===r){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];h.push(new Fr(b.map(([w,y])=>new Pe(w,y)),24).translate(u,0,v));return}h.push(new bo(.055,.07,.028,16).translate(u,.014,v))};function x(h,u,v,b){const[w,y]=b,z=v[0]-u[0],k=v[1]-u[1],m=Math.hypot(z,k);let M=[];for(const P of[-1,1]){const[A,E]=P<0?u:v,_=w+z*P/2,G=y+k*P/2;p(h,A,E);const T=l(h,[[A,0,E],[A,.59,E],[(A+_)/2,.79,(E+G)/2],[_,.56,G],[_,-.96,G]]);h===r&&P<0&&(M=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),s.push({x:A,z:E,r:.09})}const S=h===r?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const P of S){let A=w,E=y;if(h===r){const _=M.findIndex(W=>W.y<=P),G=M[_-1],T=M[_],D=G.clone().lerp(T,(P-G.y)/(T.y-G.y));A=D.x+z/2,E=D.z+k/2}h.push(new sn(m,.028,.1).rotateY(-Math.atan2(k,z)).translate(A,P,E))}}for(const h of o)for(const u of h.ladders??[])x(d(h),...u);for(const h of o){const{steps:u}=h;if(!u)continue;const{start:[v,b],forward:[w,y]}=u;for(const z of[-.35,.35]){const k=(M,S)=>[v+M*w-z*y,S,b+M*y+z*w],m=k(-.35,0);p(d(h),m[0],m[2]),l(d(h),[m,k(-.35,.68),k(-.21,.86),k(.12,.8),k(.95,.39),k(1.11,.21),k(1.11,-.74)]),s.push({x:m[0],z:m[2],r:.08})}}for(const[h,u]of o.flatMap(v=>v.showers??[]))p(a,h,u),l(a,[[h,0,u],[h,1.8,u],[h-.03,1.99,u],[h-.19,2.13,u],[h-.33,2.13,u],[h-.36,2.09,u]],.024),a.push(new bo(.031,.068,.046,20).translate(h-.36,2.07,u)),a.push(new bo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,u)),s.push({x:h,z:u,r:.07});const g=[],i=[];for(const[h,u]of o.flatMap(v=>v.covers??[]))g.push(new bo(.14,.14,.008,48).translate(h,.004,u)),i.push(new bo(.012,.012,.003,12).translate(h+.08,.009,u));for(const[h,u]of o.flatMap(v=>v.drains??[])){const v=new C0;v.box(h-.19,0,u-.19,h+.19,.006,u+.19),g.push(v.build()),i.push(new bo(.15,.15,.006,48).translate(h,.009,u));for(const b of[.054,.079,.104,.129])a.push(new ps(b,.004,6,48).rotateX(Math.PI/2).translate(h,.013,u));for(let b=0;b<4;b++)a.push(new sn(.27,.005,.008).rotateY(b*Math.PI/4).translate(h,.014,u));a.push(new bo(.042,.042,.01,24).translate(h,.015,u))}for(const[h,u]of[[g,t.coping],[i,t.ironBlack]]){if(!h.length)continue;const v=new Y0(Kn(h),u);v.receiveShadow=!0,n.add(v)}const c=[],f=[];for(const h of o)for(const[u,v]of h.rings??[]){const{centre:b}=h,w=d(h),y=Math.atan2(b[0]-u,b[1]-v);p(w,u,v),w.push(new bo(.025,.031,1.23,12).translate(u,.615,v));const z=k=>k.translate(0,0,di).rotateY(y).translate(u,.92,v);w.push(new sn(.042,.04,.21).rotateY(y).translate(u+.08*Math.sin(y),1.135,v+.08*Math.cos(y))),c.push(z(new ps(x1,.064,14,56)));for(let k=0;k<4;k++)f.push(z(new ps(x1,Ql,14,6,.32).rotateZ(k*Math.PI/2-.16))),f.push(z(new ps(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));s.push({x:u,z:v,r:.13})}for(const[h,u]of[[a,t.steel],[r,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!h.length)continue;const v=new Y0(Kn(h),u);v.castShadow=v.receiveShadow=!0,n.add(v)}return{group:n,obstacles:s}}const pp=(ys.rings??[]).map(([t,o])=>{const e=Math.atan2(ys.centre[0]-t,ys.centre[1]-o),n=Math.sin(e),s=Math.cos(e);return{x:t+di*n,z:o+di*s,ax:s,az:-n}});function C2(t,o){const e=Ql+.2;for(const n of pp){const s=t-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=x1+e)continue;const r=eo(s*n.ax+a*n.az,-x1,x1),d=s-r*n.ax,l=a-r*n.az,p=Math.hypot(d,l);if(p>=e)continue;if(p===0)return[t,o];const x=(e+1e-6)/p-1;return[t+d*x,o+l*x]}}function mp(t){const o=fp(),{group:e,obstacles:n}=up(t,[ys,Hr],o);vp({group:e,obstacles:n},t,o);const s=new C0;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const x of[-.55,.48])s.box(x,.14,.402,x+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const a=Math.cos(.42),r=Math.sin(.42);for(let x=0;x<9;x++){const g=.159+.038*x,i=h=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([u,v])=>[h,g+a*u-r*v,.4275+r*u+a*v]),c=i(-.481),f=i(.481);for(let h=0;h<4;h++){const u=(h+1)%4;s.quad(c[h],f[h],f[u],c[u])}}const d=T0({key:"north-pump",uniforms:{uApronSun:te.uSunIntensity},surface:`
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
    #include <lights_fragment_end>`)};const p=new Y0(s.build(),d);return p.position.set(-171.28,0,19.6),p.rotation.y=X0.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function vp(t,o,e){const n=[],s=(f,h,u,v=0)=>new bo(f,f,u-h,16).translate(0,(h+u)/2,v);n.push(new bo(.075,.085,.018,16).translate(0,.009,0),s(.032,1.04,1.12),new bo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Ps(new Ss([new tt(0,.36,.02),new tt(0,.36,.1),new tt(0,.35,.118),new tt(0,.31,.13)]),10,.012,10,!1));const a=new ps(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),r=new Fr([new Pe(.05,1.9),new Pe(.058,1.9),new Pe(.048,1.94),new Pe(.026,1.98),new Pe(.024,1.98)],20).translate(0,0,.38),d=Kn([s(.024,.015,2.02),a,s(.024,1.97,2.02,.38),r]),l=s(.052,1.895,1.901,.38);for(const f of Ze.showers.filter(h=>h.id.startsWith("np-shower-north-"))){const[h,u]=f.at,v=new io,b=X0.degToRad(f.id==="np-shower-north-w"?-27:27),w=new Y0(Kn([...n,d.clone().rotateY(b)]),e),y=new Y0(l.clone().rotateY(b),o.ironBlack);for(const z of[w,y])z.castShadow=z.receiveShadow=!0,v.add(z);v.name=f.id,v.position.set(h,0,u),v.rotation.y=X0.degToRad(f.turn),t.group.add(v),t.obstacles.push({x:h,z:u,r:.085})}const p=Ze.hatches.find(f=>f.id==="np-east-deck-hatch"),[x,g]=p.size,i=T0({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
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
}`}),c=new Y0(new gr(x,g).rotateX(-Math.PI/2),i);c.name=p.id,c.rotation.y=X0.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const gp=`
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
}`,wp=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function xp(t){const o=new io;o.name="motes";const e=[];for(const s of t){const a=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)r[f*4]=Math.random(),r[f*4+1]=Math.random(),r[f*4+2]=Math.random(),r[f*4+3]=Math.random();const d=new qo;d.setAttribute("position",new Fi(a,3)),d.setAttribute("aSeed",new Fi(r,4));const l=s.a1-s.a0,p=s.c1-s.c0,x=new xi({vertexShader:gp,fragmentShader:wp,uniforms:{uTime:te.uTime,uSunColor:te.uSunColor,tShadow:{value:null},uShadowMat:{value:new $e},uBoxMin:{value:new tt(0,s.y0,0)},uBoxSize:{value:new tt(l,s.y1-s.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ch,depthWrite:!1,transparent:!0}),g=new Lh(d,x);g.frustumCulled=!1;const[i,c]=at(s.f,s.a0,s.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new tt(s.f.ax,0,s.f.az),new tt(0,1,0),new tt(s.f.cx,0,s.f.cz)),g.matrix.setPosition(i,0,c),g.renderOrder=20,o.add(g),e.push(x)}return{group:o,bind:(s,a)=>{const r=s.shadow.map;for(const d of e)d.uniforms.tShadow.value=r?r.texture:null,d.uniforms.uShadowMat.value.copy(s.shadow.matrix),d.uniforms.uPx.value=a,d.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,d.visible=!!r}}}async function bp(t,o,e){const n=new io;n.name="world";const s=hp(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const r=Z3(md(gd)),d=new Y0(kf(ql),r);d.receiveShadow=!0,d.name="ground",n.add(d);{const q=new qo,j=[[1,Yo,-O0,.12],[po.level.rampLength,Yo,.12,O0],[Yo,Ce.a1,-Ce.hw,Ce.hw],[so.a0,so.a1+.3,-1.7,so.hw]],R=[],C=[];for(const[N,$,B,H]of j){const Y=R.length/3;for(const[ct,lt]of[[N,B],[$,B],[$,H],[N,H]]){const[Pt,Ct]=at(y0,ct,lt);R.push(Pt,W0,Ct)}C.push(Y,Y+2,Y+1,Y,Y+3,Y+2)}if(q.setAttribute("position",new Ae(R,3)),q.setAttribute("normal",new Ae(R.map((N,$)=>$%3===1?1:0),3)),q.setAttribute("uv",new Ae(new Array(R.length/3*2).fill(0),2)),q.setIndex(C),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<C.length;N+=3)[C[N+1],C[N+2]]=[C[N+2],C[N+1]];q.setIndex(C),q.computeVertexNormals()}const O=new Y0(q,r);O.receiveShadow=!0,n.add(O)}await a();const l=new C0,p=(q,j,R,C,V,O,N=O)=>{const $=(B,H,Y)=>{const[ct,lt]=at(q,B,H);return[ct,Y,lt]};l.quad($(j,C,O),$(j,V,O),$(R,V,N),$(R,C,N))},x=-1.075;p(se,0,ko,x,.02,0,ie);const[g,i]=at(se,0,x),[c,f]=at(se,ko,x),h=[-se.cx,0,-se.cz];l.tri(l.vertex([g,0,i],h,0,0),l.vertex([c,ie,f],h,ko,ie),l.vertex([c,0,f],h,ko,0)),Go.forEach((q,j)=>p(se,q,Go[j+1]??ko,.02,.78,ie*(j+1)/Go.length)),n.add(uu(s,r)),n.add(zf(s)),n.add(Mf(s,r)),n.add(If(s,e.foliageDensity)),n.add(Ff(s)),n.add(eu(s)),p(se,ko,tl,-1.12,1.12,ie);const u=(q,j=!1)=>{const R=N=>M0(se,...at(Xe,N,q))[1],C=j?No:(-1.12-R(0))/(R(1)-R(0)),[V,O]=at(Xe,C,q);return[V,ie+(j?.001:0),O]};l.quad(u(-Me),u(Me),u(Me,!0),u(-Me,!0)),p(Jo,0,fe.end,-.64,fe.across[0],0,.5),fe.risers.forEach((q,j)=>p(Jo,q+Rs,fe.risers[j+1]??fe.end,fe.across[0],fe.across[1],.5*(j+1)/fe.risers.length)),n.add(pu(s));const v=rn.find(q=>q.id==="miguel-inner");for(let q=1;q<v.pts.length;q++){const[j,R]=v.pts[q-1],[C,V]=v.pts[q],O=H0([j,R],[C-j,V-R]);p(O,-.07,Math.hypot(C-j,V-R)+.07,-1.15,1.15,ie+5e-4*q)}const b=(q,j)=>{const[R,C]=at(Re,-.35,q);if(j)return[R,ie+.002,C];const O=(-1.5-M0(oo,R,C)[1])/(Re.ax*oo.cx+Re.az*oo.cz);return[R+Re.ax*O,ie,C+Re.az*O]};l.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),yl.draw(l);const w=new Y0(l.build(),r);w.receiveShadow=!0,w.name="cervantes-upper-lane",n.add(w),o(.2,"Raising the walls");const y=lp(s);y.signs.push(...A5),n.add(y.group),n.add(lu(s)),n.add(ud(s,e.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=mp(s);n.add(z.group);const k=Tu(s,y);n.add(k.group),await a();const m=[...z.obstacles,...k.obstacles],M=(q,j)=>{if(_d(q,j))return!1;const R=I3(q,j);if(R!==void 0)return R;const[C,V]=M0(y0,q,j);if(C>=Ce.a1-.34&&C<=so.a1&&Math.abs(V)<so.hw)return!1;const O=C>Yo-.55?1.15:O0;let N=C>=-1.38&&C<Ce.a1-.34&&Math.abs(V)<O-.22;if(Jc(C,V,.22)&&(N=!0),C>=0&&C<Ce.a1&&Math.abs(V)<O0&&!N)return!1;for(const kt of rn){const h0=Ms(kt,q,j);h0.d<=kt.hw-.05&&h0.s>=kt.walk[0]&&h0.s<=kt.walk[1]&&(N=!0)}if(!N)for(const kt of _o)Ro(kt,q,j,-.22)&&(N=!0);!N&&q>ae.x0+.25&&q<ae.x1&&j>ae.z0+.25&&j<ae.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&j>85.8&&j<99.3&&(N=Pr(q,j)||q>-137.58+Math.max(0,j-89.43)*.45&&q<-121&&j>86.3&&j<98),Ef(q,j)&&(N=!0);const[$,B]=M0(q1,q,j);$>=-.56&&$<js-.22&&Math.abs(B)<.31&&(N=!0);const[H,Y]=M0(Jo,q,j);if(H>=0&&H<fe.end&&(Y<-.6||Y>fe.across[1])&&Math.abs(Y)<1.4||H>2.4&&H<3.7&&Math.abs(Y)>.61&&Math.abs(Y)<1.4||(N=x5(q,j)||w3(q,j)||Ji(q,j)||(z5(q,j)??N),a5(q,j)||!N&&!n5(q,j))||q<-181&&j>9&&j<25.3&&(Se(q,j,m2)||Ko(q,j,m2)<.25)||j>89&&j<101&&q<-134&&q>-140&&(Se(q,j,si)||Ko(q,j,si)<.22))return!1;const[ct,lt]=M0(Re,q,j);if(ct>Fo-1.39&&ct<Fo-.78&&Math.abs(lt)>.8&&Math.abs(lt)<1.8||ct>-.78&&ct<.1&&Math.abs(lt)>.63&&Math.abs(lt)<1.9)return!1;const[Pt,Ct]=M0(De,q,j);if(Pt>-1&&Pt<.4&&Math.abs(Ct)>.51&&Math.abs(Ct)<3.9)return!1;const[Nt,r0]=M0(Xe,q,j);if(Math.abs(Nt-No+.15)<.36&&Math.abs(r0)>.9&&Math.abs(r0)<Me+.3||Nt>an-.48&&Nt<an+.15&&Math.abs(r0)>1.14&&Math.abs(r0)<1.94||D3(q,j,.38)||q3(q,j,.38)||C2(q,j))return!1;for(const kt of m)if(Math.hypot(q-kt.x,j-kt.z)<kt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=ju(s,y,e.foliageDensity,(q,j,R)=>ri(q,j,R),k.balls);n.add(S.group);const P=wd(S.group,s,e.foliageDensity);for(const q of S.obstacles)m.push(q);await a();const A=[];for(const q of y.lanterns.filter(j=>j.hanging)){const j=new Fh(16761993,1.3,6.5,2);j.position.set(q.x,q.y-.9,q.z),j.castShadow=!1,n.add(j),A.push(j)}const E=[];{const[q,j]=at(y0,Yo/2,0);E.push([q,j,y0.ax,y0.az,Yo/2,O0,Zn,2.4]);const[R,C]=at(Xe,(No+an)/2,0),[V,O]=at(Re,Fo/2,0);E.push([V,O,Re.ax,Re.az,Fo/2,1.27,fn,1.5]),E.push([R,C,Xe.ax,Xe.az,(No-an)/2,Me,fn,2.2])}Ra("covered passages",E.length,te.uCoverA.value.length),E.forEach((q,j)=>{te.uCoverA.value[j].set(q[0],q[1],q[2],q[3]),te.uCoverB.value[j].set(q[4],q[5],q[6],q[7])});const _=E.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Ce.a0,j=so.a1,[R,C]=at(y0,(q+j)/2,0);_.push({cx:R,cz:C,ax:y0.ax,az:y0.az,halfLen:(j-q)/2,halfWidth:Ce.hw+.2,height:3.6,density:.18})}Ra("shaft air boxes",_.length,Ne.air);const G=(q,j)=>{for(const R of E){const C=q-R[0],V=j-R[1],O=C*R[2]+V*R[3],N=-C*R[3]+V*R[2];if(Math.abs(O)<R[4]&&Math.abs(N)<R[5]+.1)return Math.min(1,(R[4]-Math.abs(O))/2)}return 0},T=(q,j)=>{for(const V of Tl.mats){const O=q-V.x,N=j-V.z,$=Math.cos(V.angle),B=Math.sin(V.angle);if(Math.abs($*O+B*N)<V.along&&Math.abs(-B*O+$*N)<V.across)return"pebble"}const[R,C]=M0(y0,q,j);if(Jc(R,C)&&Math.abs(C)>O0)return"tile";if(R>0&&R<1.65&&C>.12&&C<O0)return"rubber";for(const V of _o)if(Ro(V,q,j)&&V.kind===2)return"glaze";if(Ji(q,j)&&rl(q,j)[0]>=.15)return"tile";if(Pr(q,j)||j>85&&q>-139)return"deck";for(const V of rn)if(Ms(V,q,j).d<V.hw&&V.kind===2)return"glaze";return"tile"},D=xp([{f:y0,a0:.2,a1:Yo,c0:-O0+.05,c1:O0-.05,y0:W0+.1,y1:Zn-.1,n:1400},{f:y0,a0:Yo,a1:so.a1,c0:-1.7,c1:so.hw,y0:W0+.1,y1:3.3,n:1600}]);n.add(D.group),t.add(n),o(1,"Ready");const W=[...S.emitters,{x:ti[0],z:ti[1],kind:"pool"},{x:Qc[0],z:Qc[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:y,walkable:M,slide:C2,groundY:Ti,surfaceAt:T,coverAt:G,airs:_,lights:A,emitters:W,motes:D}}const yp=2.1,L2=3.8,Mp=.75;class kp{constructor(o){g0(this,"x",0);g0(this,"z",0);g0(this,"yaw",0);g0(this,"pitch",0);g0(this,"eye",1.62);g0(this,"y",0);g0(this,"vx",0);g0(this,"vz",0);g0(this,"phase",0);g0(this,"crouchT",0);g0(this,"yawVel",0);g0(this,"dip",0);g0(this,"lastGround",0);g0(this,"onStep",null);g0(this,"speed",0);this.env=o}teleport(o,e,n,s,a){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,e,n){var k,m,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=e.crouch?Mp:e.run?L2:yp,r=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),p=Math.sin(this.yaw);let x=r*e.move.y+l*e.move.x,g=d*e.move.y+p*e.move.x;const i=Math.hypot(x,g);i>1&&(x/=i,g/=i);const c=x*a,f=g*a,h=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*h),this.vz+=(f-this.vz)*Math.min(1,o*h);const u=this.x,v=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<b;S++){const P=this.vx*o/b,A=this.vz*o/b,E=this.x+P,_=this.z+A;if(this.env.walkable(E,_)){this.x=E,this.z=_;continue}const G=(m=(k=this.env).slide)==null?void 0:m.call(k,E,_);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const w=Math.hypot(this.x-u,this.z-v);this.speed=o>0?w/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=w*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/L2),d=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*a,x=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+x*l,this.y+s+d+p-this.dip*a,this.z+g*l),o.rotation.order="YXZ";const i=X0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,i)}}function F2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);let d=0,l=0,p=0;for(let x=0;x<n;x++){const g=Math.random()*2-1;e?(d=.99765*d+g*.099,l=.963*l+g*.2965,p=.57*p+g*1.0526,r[x]=(d+l+p+g*.1848)*.18):r[x]=g}}return s}function N2(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);for(let d=0;d<n;d++){const l=d/t.sampleRate;r[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+a*.0031)*t.sampleRate);l<n&&(r[l]+=.6*(1-d/o))}}return s}class zp{constructor(o){g0(this,"ctx",null);g0(this,"master");g0(this,"dry");g0(this,"wetIn");g0(this,"wetOut");g0(this,"passageSend");g0(this,"courtSend");g0(this,"noise");g0(this,"pink");g0(this,"cicadas",[]);g0(this,"pools");g0(this,"poolGain");g0(this,"poolPanner");g0(this,"outside");g0(this,"nextSong",0);g0(this,"nextVoice",0);g0(this,"birds");g0(this,"whistle");g0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=F2(e,3),this.pink=F2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=N2(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=N2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=e,r.positionZ.value=n,r}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const r=o.createGain();r.gain.value=.009,a.connect(r).connect(s.gain),a.start(),e.connect(n).connect(s).connect(this.outside)}for(const[e,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const r=o.createGain();r.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(r.gain);const p=o.createGain();p.gain.value=420,d.connect(p).connect(a.frequency),d.start(),this.loop(this.pink,s).connect(a).connect(r).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,l.connect(p).connect(d.gain),l.start();const x=e.createGain();x.gain.value=0;const g=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(r).connect(d).connect(x).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:x,p:g,x:s.x,z:s.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(g=>{const i=Math.hypot(o-g.x,e-g.z);return i>5&&i<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const d=this.panner(r.x,4.4,r.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let p=n.currentTime+.04;const x=(g,i,c,f,h)=>{const u=n.createOscillator();u.setPeriodicWave(this.whistle);const v=g*(.9+Math.random()*.2);u.frequency.setValueAtTime(i*l,p),u.frequency.exponentialRampToValueAtTime(c*l,p+v*.32),u.frequency.exponentialRampToValueAtTime(f*l,p+v*.86),u.frequency.exponentialRampToValueAtTime(f*l*.92,p+v);const b=n.createGain();b.gain.setValueAtTime(0,p);const w=h*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(w,p+.012),b.gain.exponentialRampToValueAtTime(w*.65,p+v*.62),b.gain.linearRampToValueAtTime(0,p+v),u.connect(b).connect(d),u.start(p),u.stop(p+v),p+=v+.008+Math.random()*.014};if(!s)x(.19,1740,2310,2100,.021),x(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,x(.13,1470,1690,2590,.019),Math.random()<.7&&x(.15,2610,2490,1780,.014);else{x(.095,2980,3550,2460,.012),p+=.1;const g=3+Math.floor(Math.random()*4);for(let i=0;i<g;i++){const c=3420-i*95;x(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const d=s.createBiquadFilter(),l=s.createBiquadFilter(),p=s.createGain(),x=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let g=.06;switch(o){case"glaze":d.type="bandpass",d.frequency.value=3200,d.Q.value=1.5,g=.09;break;case"pebble":d.type="bandpass",d.frequency.value=2200,d.Q.value=.6,g=.12;break;case"rubber":d.type="lowpass",d.frequency.value=320,d.Q.value=.7,g=.08;break;case"deck":d.type="bandpass",d.frequency.value=1500,d.Q.value=1,g=.05;break;default:d.type="bandpass",d.frequency.value=2400,d.Q.value=1.1,g=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(.32*x,a+.004),p.gain.exponentialRampToValueAtTime(.001,a+g),r.playbackRate.value=.94+Math.random()*.12,r.connect(d).connect(l).connect(p),p.connect(this.dry),p.connect(this.wetIn),r.start(a,Math.random()*2,g+.02),o==="pebble")for(let i=1;i<3;i++){const c=s.createBufferSource();c.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,a+i*.025),f.gain.linearRampToValueAtTime(.12*x,a+i*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+i*.025+.04),c.connect(d),c.connect(f).connect(this.dry),c.start(a+i*.025,Math.random()*2,.05)}}update(o,e,n,s,a,r){if(!this.ctx)return;const d=this.ctx,l=d.listener,p=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,p,.05),l.positionY.setTargetAtTime(e,p,.05),l.positionZ.setTargetAtTime(n,p,.05),l.forwardX.setTargetAtTime(Math.sin(s),p,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),p,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),p,.3),this.cicadas.forEach((i,c)=>{const f=Math.max(0,Math.sin(r*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),p,.5)});let x=1/0,g;for(const i of this.pools){const c=Math.hypot(o-i.x,n-i.z);c<x&&(x=c,g=i)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-x/14),p,.4),this.outside.gain.setTargetAtTime(1-a*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const th=H0([-100.46,74.56],[45.08,-26.42]),cs=(t,o)=>at(th,t,o),Xp=(t,o)=>M0(th,t,o),Sp={x0:-125,x1:-46,z0:38,z1:154};function va(t,o,e,n,s,a,r){const[d,l]=cs(n,s);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:a,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const eh=[va("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),va("E2A","Eva · pool gate",2504,.045,0,239.6,-12),va("E2B","Eva · bench",2727,38.4,0,235,-20),va("E2C","Teodoro · inland",2493,0,40,329.6,-15),va("E2D","Eva · paving",2732,18.8,0,218,-45),va("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[er,V2]=U2.find(t=>t.id==="jorge").points,Pp=H0([er[0],er[1]],[V2[0]-er[0],V2[1]-er[1]]),c1=(t,o)=>at(Pp,t,o),Ip={x0:-140,x1:-15,z0:100,z1:198};function ga(t,o,e,n,s,a,r,d){const[l,p]=c1(n,s);return{id:t,label:o,photo:"IMG_"+e,x:l,z:p,yaw:a,pitch:r,fov:62,note:d}}const oh=[ga("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),ga("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),ga("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),ga("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),ga("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),ga("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Ap=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),_p=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Gp={x0:-130,x1:49,z0:90,z1:245},nh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},..._p,...Ap],Cr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:wt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Tp(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Cr[0]:Cr.find(e=>e.id===o)??null}function Ya(t,o,e,n,s,a,r=a+.3){const d=H0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:a,mouth:r,length:M0(d,...n)[0],cross:M0(d,...s)[0]}}const sh=[Ya("elena",cs(-24.5,0),"eva",cs(-13,0),cs(-16.9,0),.5),Ya("elena",cs(56,0),"eva",cs(47,0),cs(51.4,0),.36),Ya("eva",cs(0,76),"jorge",c1(93.415,-2),[-60.1,142.8],.34),Ya("jorge",c1(39,0),"coast",c1(39,6),c1(39,2.4),4),Ya("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],$2=.7,Ep=.4;function qp(t,o,e){return sh.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[s,a]=M0(n.frame,o,e);return Math.abs(a)>n.strip?!1:t===n.a?s>=0&&s<=n.cross+$2:s>=n.cross-$2&&s<=n.length})}function Dp(t,o,e){for(const n of sh){if(t!==n.a&&t!==n.b)continue;const[s,a]=M0(n.frame,o,e);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const r=t===n.a?1:-1;if((s-n.cross)*r<Ep)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:r>0?n.b:n.a,spot:at(n.frame,s,d),back:at(n.frame,n.cross-r*.8,d)}}return null}const[or,nr]=xh.points,sr=H0([(or[0]+nr[0])/2,(or[1]+nr[1])/2],[nr[1]-or[1],or[0]-nr[0]]);function jp(t,o,e,n){if(t!=="coast")return null;const[s,a]=M0(sr,o,e),r=Math.sin(n)*sr.ax-Math.cos(n)*sr.az;return Math.abs(s)>.75||Math.abs(a)>.6||r*-Math.sign(s)<.6?null:at(sr,-Math.sign(s)*1.1,0)}const be=t=>document.getElementById(t);function Xa(t,o){be("loader-bar").style.width=Math.round(t*100)+"%",be("loader-text").textContent=o}function fi(t){const o=be("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",be("loader").hidden=!0}const Wp=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Rp(t,o){if(Ro(_o[1],t,o)||Ro(_o[2],t,o))return"Calle Elena · covered walkway";if(Ro(_o[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>ae.x0&&t<ae.x1&&o>ae.z0&&o<ae.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(Se(t,o,qa)||Se(t,o,Da))return"Main car park · provisional";if(t>-92&&y1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of rn){const a=Ms(s,t,o).d;a<n&&(n=a,e=s.name)}return e}const dn={elena:{views:[...ki,...Cr],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:eh,bounds:Sp,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:oh,bounds:Ip,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:nh,bounds:Gp,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Cp(){var B0;Xh(),Zh();const t=R5(),o=(B0=t.cam)==null?void 0:B0.toUpperCase();let e=["eva","jorge","coast"].find(pt=>dn[pt].views.some(Dt=>Dt.id===o))??"elena";const n=()=>dn[e].views[0];xd();{const pt=new URLSearchParams(location.search);pt.get("el")&&(Pa.el=Number(pt.get("el"))),pt.get("az")&&(Pa.az=Number(pt.get("az")))}Ba&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=be("view"),a=new p2(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Ba&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=p2.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let r;try{r=new s3(s,()=>a.value)}catch(pt){fi("WebGL 2 is required. "+pt.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){fi("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=t.debug;const d=r.renderer,l=new wi,p=new Nh(62,16/9,.05,400);l.add(p),Xa(.05,"Lighting the sky");const x=new d3(d);l.add(x.dome);const g=new Vh(16777215,1);g.castShadow=!0,l.add(g,g.target),r.sun=g;const i=new $h(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),p.add(i,i.target);let c=n().shafts??1,f=n().warm??0,h=0;r.viewEV=n().ev??0;let u=t2(a.value.time);const v=()=>dn[e].bounds??[void 0,r5,c5][h],b=()=>{bd(g,u.dir,us[a.value.quality].shadowSize,v()),d.shadowMap.needsUpdate=!0},w=()=>h>0&&a.value.time==="golden"?.85:f,y=()=>{te.uSkyWarm.value=w(),u=t2(a.value.time),g.color.copy(u.colour),g.intensity=te.uSunIntensity.value,r.sunColor.copy(u.colour).multiplyScalar(te.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*c,r.flare=a.value.time==="midday"?.5:1,b(),x.refreshEnvironment(l);const pt=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),Dt=te.uSunIntensity.value*Math.pow(pt,.6)*.42*(1+.9*te.uSkyWarm.value);te.uGroundBounce.value.setRGB(u.colour.r*.4*Dt,u.colour.g*.26*Dt,u.colour.b*.17*Dt)},z=us[a.value.quality];r.setQuality(z);const k=()=>Math.min(window.devicePixelRatio||1,2),m=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],M=()=>{const[pt,Dt]=m();r.fit(pt,Dt,t.w?1:k()),p.aspect=pt/Dt,p.fov=pt<Dt?78:62,p.updateProjectionMatrix()};M(),y(),Xa(.15,"Building "+dn[e].name),await Wp();const P={elena:async()=>{var p0;const pt=yd().catch(l0=>(console.warn("Miguel banana unavailable",l0),null)),Dt=await bp(l,(l0,G0)=>Xa(.15+.7*l0,G0),us[a.value.quality]),Ot=await pt;return Ot&&((p0=Dt.group.getObjectByName("W1"))==null||p0.add(Ot)),Dt},eva:async()=>(await nc(async()=>{const{buildEva:pt}=await import("./index-BbROyfBn.js");return{buildEva:pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await nc(async()=>{const{buildJorge:pt}=await import("./index-zVJFFRqb.js");return{buildJorge:pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await nc(async()=>{const{buildCoast:pt}=await import("./index-D3soE6yI.js");return{buildCoast:pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},A={},E=async pt=>{const Dt=A[pt];if(Dt)return Dt;const Ot=await P[pt](),p0=Ot.walkable;return Ot.walkable=(l0,G0)=>p0(l0,G0)||qp(pt,l0,G0),A[pt]=Ot};let _=await E(e);r.setAirBoxes(_.airs),d.shadowMap.needsUpdate=!0;const G=new kp({walkable:(pt,Dt)=>_.walkable(pt,Dt),groundY:(pt,Dt)=>_.groundY(pt,Dt),slide:(pt,Dt)=>{var Ot;return(Ot=_.slide)==null?void 0:Ot.call(_,pt,Dt)}});function T(pt=!1){var l0;const Dt=e==="elena"&&(h>0?G.x>-103||G.z<-15:G.x>-95||G.z<-25),Ot=h===2?G.z>22&&G.x>-48:G.z>28&&G.x>-42,p0=Dt?Ot?2:1:0;p0!==h&&(h=p0,te.uSkyWarm.value!==w()?y():b()),(l0=_.sections)!=null&&l0.update(G.x,G.z,pt)&&(d.shadowMap.needsUpdate=!0)}const D=new zp(_.emitters);D.setEnabled(a.value.sound);let W=dn[e].bounds?dn[e].views.find(pt=>pt.id===o):W5(t.cam)??Tp(t.cam)??null;const q=(pt,Dt=!0)=>{G.teleport(pt.x,pt.z,pt.yaw,pt.pitch,pt.y),T(!0);const Ot=pt.time??"golden";Dt&&(r.viewEV=pt.ev??0);const p0=pt.sunEl??NaN,l0=pt.sunAz??NaN;Dt&&(f=pt.warm??0);const G0=Dt?w():te.uSkyWarm.value,ce=!(Object.is(gs.el,p0)&&Object.is(gs.az,l0))||G0!==te.uSkyWarm.value;if(te.uSkyWarm.value=G0,Dt&&(c=pt.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*c,gs.el=p0,gs.az=l0),Dt&&(!t.time&&a.value.time!==Ot||ce)){t.time||(a.value.time=Ot),y();const ee=document.getElementById("s-time");ee&&(ee.value=Ot)}if(r.glareWorld=null,r.glareAmt=0,Dt&&pt.glare){G.apply(p,0,0),p.updateMatrixWorld();const R0=new tt(pt.glare[0]*2-1,pt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();r.glareWorld=p.position.clone().addScaledVector(R0,11),r.glareAmt=pt.glare[2]}const ve=be("compare");ve.src="photos-ref/"+pt.photo+".jpg"};q(W??n(),!!W);const j=Kh(location.search),R=!!j&&_.walkable(j[0],j[1]);R&&(G.teleport(...j),r.glareWorld=null,r.glareAmt=0,T(!0));for(const pt of document.querySelectorAll(".to-base")){const Dt=()=>{pt.href=Vi(G,(W==null?void 0:W.id)??null)};for(const Ot of["pointerdown","contextmenu","focus","click"])pt.addEventListener(Ot,Dt)}G.apply(p,0,0),Xa(.92,"Compiling shaders"),await d.compileAsync(l,p),Xa(1,"Ready"),be("loader").hidden=!0;let C=t.autostart||!t.hud?"play":"title",O=!!W&&(!t.hud||t.autostart)&&!t.hud;const N=new Set,$={move:new Pe,run:!1,crouch:!1,lookDX:0,lookDY:0};let B=!1,H=!1;const Y={id:-1,x:0,y:0,cx:0,cy:0},ct={id:-1,x:0,y:0};let lt=!1,Pt=0,Ct=0;const Nt=.0022,r0=be("hud"),kt=be("panel"),h0=be("title"),w0=pt=>{const Dt=be("toast");Dt.textContent=pt,Dt.classList.add("show"),clearTimeout(w0.h),w0.h=window.setTimeout(()=>Dt.classList.remove("show"),1800)};let Yt;const Gt=pt=>{C=pt,Yt==null||Yt.setEnabled(pt==="play"&&t.hud),h0.hidden=pt!=="title",r0.hidden=pt==="title"||!t.hud,kt.hidden=pt!=="pause",pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Gt(C),j&&!R&&w0("You can't stand at that spot in Afterlight yet");const S0=()=>{C==="play"&&a.value.sound&&D.start()};window.addEventListener("click",S0),window.addEventListener("pointerdown",S0),window.addEventListener("touchend",S0,{passive:!0});const a0=()=>{if(!(Ba||!t.hud))try{const pt=s.requestPointerLock();pt&&typeof pt.catch=="function"&&pt.catch(()=>{})}catch{}};be("explore").addEventListener("click",()=>{O=!1,Gt("play"),a0()});const Xt=()=>Gt("pause");be("title-gear").addEventListener("click",Xt),be("btn-pause").addEventListener("click",Xt),be("panel-close").addEventListener("click",()=>Gt(h0.hidden||C!=="title"?"play":"title")),be("btn-resume").addEventListener("click",()=>{Gt("play"),a0()}),be("btn-restart").addEventListener("click",()=>{q(n()),Gt("play"),a0(),w0(dn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Ba&&!(Yt!=null&&Yt.isBusy())&&Gt("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&a0()}),window.addEventListener("keydown",pt=>{var Dt,Ot;Yt!=null&&Yt.isBusy()||(pt.repeat||S0(),N.add(pt.code),pt.code==="Escape"&&(C==="pause"?(Gt("play"),a0()):C==="play"&&Gt("pause")),C==="play"&&(pt.code==="KeyF"&&!pt.shiftKey&&(a.set("flashlight",!a.value.flashlight),w0(a.value.flashlight?"Torch on":"Torch off")),pt.code==="KeyF"&&pt.shiftKey&&((Ot=(Dt=document.documentElement).requestFullscreen)==null||Ot.call(Dt)),pt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),w0(a.value.bounce?"Bounced light on":"Bounced light off")),pt.code==="KeyC"&&(B=!B),pt.code==="KeyP"&&$t()))}),window.addEventListener("keyup",pt=>N.delete(pt.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",pt=>{C==="play"&&(document.pointerLockElement===s?($.lookDX+=pt.movementX*Nt,$.lookDY+=pt.movementY*Nt):lt&&($.lookDX+=(pt.clientX-Pt)*Nt*1.4,$.lookDY+=(pt.clientY-Ct)*Nt*1.4,Pt=pt.clientX,Ct=pt.clientY))}),s.addEventListener("mousedown",pt=>{lt=!0,Pt=pt.clientX,Ct=pt.clientY}),window.addEventListener("mouseup",()=>lt=!1);const v0=be("stick"),t0=v0.querySelector("i");v0.addEventListener("touchstart",pt=>{const Dt=pt.changedTouches[0],Ot=v0.getBoundingClientRect();Y.id=Dt.identifier,Y.cx=Ot.left+Ot.width/2,Y.cy=Ot.top+Ot.height/2,Y.x=(Dt.clientX-Y.cx)/(Ot.width/2),Y.y=(Dt.clientY-Y.cy)/(Ot.height/2),pt.preventDefault()},{passive:!1});const U=pt=>{for(const Dt of Array.from(pt.changedTouches))if(Dt.identifier===Y.id){const Ot=v0.getBoundingClientRect();let p0=(Dt.clientX-Y.cx)/(Ot.width/2),l0=(Dt.clientY-Y.cy)/(Ot.height/2);const G0=Math.hypot(p0,l0);G0>1&&(p0/=G0,l0/=G0),Y.x=p0,Y.y=l0,t0.style.transform="translate("+p0*34+"px,"+l0*34+"px)"}else Dt.identifier===ct.id&&($.lookDX+=(Dt.clientX-ct.x)*.0048,$.lookDY+=(Dt.clientY-ct.y)*.0048,ct.x=Dt.clientX,ct.y=Dt.clientY);pt.preventDefault()},rt=pt=>{for(const Dt of Array.from(pt.changedTouches))Dt.identifier===Y.id&&(Y.id=-1,Y.x=Y.y=0,t0.style.transform=""),Dt.identifier===ct.id&&(ct.id=-1)};s.addEventListener("touchstart",pt=>{if(C!=="play")return;const Dt=pt.changedTouches[0];ct.id<0&&(ct.id=Dt.identifier,ct.x=Dt.clientX,ct.y=Dt.clientY),pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",U,{passive:!1}),window.addEventListener("touchend",rt),window.addEventListener("touchcancel",rt),be("btn-crouch").addEventListener("click",()=>B=!B),be("btn-run").addEventListener("click",()=>{H=!H,be("btn-run").classList.toggle("on",H)}),be("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const it=[["exposure",pt=>(pt>=0?"+":"")+pt.toFixed(1)+" EV"],["bodycam",pt=>Math.round(pt*100)+"%"],["motion",pt=>Math.round(pt*100)+"%"],["sharpness",pt=>Math.round(pt*100)+"%"]];for(const[pt,Dt]of it){const Ot=be("s-"+pt),p0=be("o-"+pt);Ot.value=String(a.value[pt]),p0.textContent=Dt(Number(Ot.value)),Ot.addEventListener("input",()=>{a.set(pt,Number(Ot.value)),p0.textContent=Dt(Number(Ot.value))})}const ht=be("s-quality"),zt=()=>ht.querySelectorAll("button").forEach(pt=>pt.classList.toggle("on",pt.dataset.q===a.value.quality));zt(),ht.querySelectorAll("button").forEach(pt=>pt.addEventListener("click",()=>{const Dt=pt.dataset.q;a.set("quality",Dt),r.setQuality(us[Dt]),M(),y(),zt(),w0(us[Dt].label)}));const st=be("s-time");st.value=a.value.time,st.addEventListener("change",()=>{a.set("time",st.value),y()});const Mt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[pt,Dt]of Mt){const Ot=be(pt);Ot.checked=!!a.value[Dt],Ot.addEventListener("change",()=>a.set(Dt,Ot.checked))}a.on((pt,Dt)=>{for(const[Ot,p0]of Mt)p0===Dt&&(be(Ot).checked=!!pt[p0]);Dt==="sound"&&(D.setEnabled(pt.sound),pt.sound&&D.start())});const Vt=be("photo-views");for(const pt of[...ki,...Cr,...nh,...oh,...eh]){const Dt=document.createElement("button");Dt.innerHTML="<b>"+pt.id+"</b>"+pt.label,Dt.title=pt.note+" ("+pt.photo+")",Dt.addEventListener("click",()=>{Gt("play"),a0();const Ot=Object.keys(dn).find(p0=>dn[p0].views.includes(pt));Ot===e?q(pt):Ht(Ot,()=>q(pt))}),Vt.appendChild(Dt)}const Lt=be("t-compare");Lt.addEventListener("change",()=>be("compare").hidden=!Lt.checked);const $t=()=>{r.render(l,p,{time:performance.now()/1e3,dt:1/60});const pt=s.toDataURL("image/jpeg",.92),Dt=document.createElement("a"),Ot=new Date,p0=l0=>String(l0).padStart(2,"0");Dt.download="villacana-"+Ot.getFullYear()+"-"+p0(Ot.getMonth()+1)+"-"+p0(Ot.getDate())+"T"+p0(Ot.getHours())+"-"+p0(Ot.getMinutes())+"-"+p0(Ot.getSeconds())+".jpg",Dt.href=pt,Dt.click(),w0("Still saved")};be("btn-save").addEventListener("click",$t),t.hud&&(Yt=Hh({source:"afterlight",scene:l,camera:p,canvas:s,ignoreObject:x.dome,standing:()=>({position:[G.x,G.y,G.z],view:"first"}),links:()=>({openUrl:new URL(Jh(G,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Vi(G,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),lt=!1,Y.id=ct.id=-1,Y.x=Y.y=0},draw:()=>r.render(l,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:pt=>{pt&&document.pointerLockElement&&document.exitPointerLock()}}),Yt.setEnabled(C==="play")),window.addEventListener("resize",M);const Et=be("veil");let Jt=!1,Kt=0;const x0=pt=>new Promise(Dt=>setTimeout(Dt,pt)),e0=async(pt,Dt)=>{if(!Jt){Jt=!0,Kt=performance.now(),Et.textContent=pt,Et.classList.add("on");try{await x0(200),await Dt()}finally{Jt=!1,Et.classList.remove("on")}}},Ht=(pt,Dt,Ot)=>e0(A[pt]?"":"Opening "+dn[pt].name,async()=>{let p0;try{const l0=!A[pt];p0=await E(pt),l0&&D.add(p0.emitters)}catch(l0){console.warn("Could not open "+pt,l0),Ot==null||Ot(),w0("Could not open "+dn[pt].name+". Check your connection");return}l.remove(_.group),l.add(p0.group),_=p0,e=pt,W=n(),h=0,r.glareWorld=null,r.glareAmt=0,r.setAirBoxes(_.airs),y(),Dt(),T(!0),G.apply(p,0,0),await d.compileAsync(l,p),d.shadowMap.needsUpdate=!0}),u0=(pt,Dt)=>G.teleport(pt,Dt,G.yaw*180/Math.PI,G.pitch*180/Math.PI),q0=()=>{if(Jt)return;const pt=Dp(e,G.x,G.z);if(pt){Ht(pt.to,()=>u0(...pt.spot),()=>u0(...pt.back));return}const Dt=jp(e,G.x,G.z,G.yaw);Dt&&e0("",()=>u0(...Dt))};let k0=performance.now(),K0=0,F0=0,d0=0,z0=0,E0="",m0=0;const L0={camera:p,pipeline:r,scene:l,store:a,player:G,frames:0,fps:0,openPanel:Xt,goHero:q,get world(){return _},get region(){return e},get moving(){return Jt},builds:()=>A};window.__pilot=L0;const $0=pt=>{const Dt=Math.min(.1,(pt-k0)/1e3);if(k0=pt,Jt&&Et.classList.contains("on")&&pt-Kt>200){requestAnimationFrame($0);return}const Ot=pt/1e3;te.uTime.value=Ot;const p0=a.value;if(te.uBounce.value+=((p0.bounce?1:0)-te.uBounce.value)*Math.min(1,Dt*6),i.intensity=p0.flashlight?14:0,Jt)G.speed=0;else if(C==="play"&&!O){const l0=G0=>N.has(G0)?1:0;$.move.set(l0("KeyD")-l0("KeyA")+Y.x,l0("KeyW")+l0("ArrowUp")-l0("KeyS")-l0("ArrowDown")-Y.y),$.lookDX+=(l0("ArrowRight")-l0("ArrowLeft"))*Dt*1.8,$.run=N.has("ShiftLeft")||N.has("ShiftRight")||H||Math.hypot(Y.x,Y.y)>.95,$.crouch=B,G.update(Dt,$,p0.motion),q0()}else C==="title"&&($.lookDX=Math.sin(Ot*.15)*6e-4,$.lookDY=0,$.move.set(0,0),G.update(Dt,$,p0.motion));if($.lookDX=0,$.lookDY=0,G.apply(p,O?0:p0.motion,Ot),T(),x.follow(p),D.update(p.position.x,p.position.y,p.position.z,G.yaw,_.coverAt(G.x,G.z),Ot),C==="play"&&t.hud){const l0=dn[e].place??Rp(G.x,G.z);l0!==E0&&(E0=l0,m0=Ot,be("place").textContent=l0),be("place").style.opacity=Ot-m0<3.5?"1":"0"}_.motes.group.visible=p0.shafts,_.motes.bind(g,r.height/(2*Math.tan(p.fov*Math.PI/360))),r.render(l,p,{time:Ot,dt:Dt}),K0++,z0++,d0+=Dt,d0>1&&(F0=z0/d0,z0=0,d0=0),L0.frames=K0,L0.fps=Math.round(F0),requestAnimationFrame($0)};G.onStep=pt=>D.step(_.surfaceAt(G.x,G.z),pt,$.crouch),requestAnimationFrame($0)}Cp().catch(t=>fi(String(t&&t.message?t.message:t)));export{C0 as M,th as a,xp as b,Pp as c,c1 as d,vl as e,up as f,hp as g,Xp as l,s0 as m,Or as p,Ut as r,ye as x};
