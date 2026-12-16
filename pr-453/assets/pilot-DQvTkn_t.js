const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-D_WxMmNF.js","./asset-CrzdBAej.js","./RoundedBoxGeometry-DbvnHT0D.js","./skeleton-DFbt8Vyp.js","./materials-DqUtSQ20.js","./materials-BzIebyRf.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-CAdY1aX_.js","./junction_lawns-CobQDYWF.js","./index-CfBZSwpx.js","./jorge-lane-CbFTiMbs.js","./pool-levels-CZ0ngXqQ.js","./index-CACIDDw8.js","./smooth-path-BA0dTW8N.js","./paseo-details-BlNPiJ0I.js","./catalog-BG5-Ju9h.js"])))=>i.map(i=>d[i]);
var I1=Object.defineProperty;var q1=(e,o,t)=>o in e?I1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ue=(e,o,t)=>q1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Xn,a as gt,g as ts,l as R1,m as Ko,c as H0,d as pn,n as h0,e as ks,w as l0,f as ms,G as _1,h as Wa,i as Ot,j as Js,k as to,o as mn,s as W1,_ as wa}from"./middle_pool-CAdY1aX_.js";import{V as v0,C as je,b as $,D as L1,R as tn,H as la,B as V0,F as Lt,O as j1,S as on,M as at,c as sn,W as Kn,L as Ps,d as Jt,e as k0,U as La,f as F1,g as N1,N as V1,h as U1,P as $1,i as B1,j as H1,I as vo,k as O1,l as Y1,m as X1,n as K1,o as ha,p as Zn,q as Jn,r as Z1,s as J1,t as U0,G as D0,u as fa,v as vn,a as Q1,w as an,x as Ts,Q as zo,y as j0,z as bo,A as er,E as tr,J as or,K as nn,T as A0,X as Go,Y as Qn,Z as sr,_ as Os,$ as os,a0 as ar,a1 as As,a2 as Ro,a3 as e1,a4 as nr,a5 as gn,a6 as rr,a7 as ir,a8 as cr,a9 as lr,aa as hr,ab as fr}from"./asset-CrzdBAej.js";import{c as z0,a as ua,d as wn,b as xa,e as oo,l as xn,f as Ys}from"./junction_lawns-CobQDYWF.js";function Xs(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function ao(e,o,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const a=t[s][0],l=t[s][1],u=t[r][0],c=t[r][1];l>o!=c>o&&e<(u-a)*(o-l)/(c-l)+a&&(n=!n)}return n}function t1(e,o,t,n,s,r){const a=s-t,l=r-n,u=a*a+l*l;let c=u>0?((e-t)*a+(o-n)*l)/u:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(t+c*a),o-(n+c*l))}function ur(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,t1(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function dr(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),n=Math.max(n,r[0]),s=Math.max(s,r[1]);return[o,t,n,s]}function Dt(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function Qe(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function B(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ds=(e,o,t)=>Math.max(o,Math.min(t,e)),M0={axis:Xn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},xt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:gt.end,stoneFrom:gt.across[0]}},bn={along:8*xt.ramp.pitch-xt.gate,across:2*xt.ramp.pitch-(xt.ramp.crossPhase+1.5*xt.ramp.pitch)},Me=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:yn,apron:ba,lane:ya}=M0,o1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${yn.along.map(Me)}));
  vec2 d = p - vec2(${yn.origin.map(Me)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Me(M0.crossing)};
  pitch = apron ? ${Me(ba.pitch)} : ${Me(ya.pitch)};
  edge = (apron ? ${Me(ba.edge)} : ${Me(ya.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Me(M0.slot)} : ${Me(M0.crossing)}),
              w.y + (apron ? ${Me(ba.crossPhase)} : ${Me(ya.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Me(M0.slot)}) < ${Me(M0.slotHalfBand)}
      || abs(w.x-${Me(M0.crossing)}) < ${Me(M0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Mn,ramp:pr,porch:Sn}=xt,mr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Me(Mn.phase)},0.);
  vec2 landing = (p + vec2(${Me(bn.along)},${Me(bn.across)}))
                  * (${Me(Mn.pitch)}/${Me(pr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Me(Sn.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Me(Sn.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,vr=`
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
`,_o=Dt(M0.axis.origin,M0.axis.along),K0=(e,o)=>Qe(_o,e,o),g0=(e,o)=>B(_o,e,o),s1=30,gr=Dt(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),rn=e=>B(gr,s1,-e),da=K0(...rn(0))[0],ss=[[2,.85],[6.4,.95],[M0.slot,.57],[M0.crossing,.57],[da,.6]];function Zo(e){for(let o=1;o<ss.length;o++){const[t,n]=ss[o-1],[s,r]=ss[o];if(e<=s)return n+(r-n)*Math.max(0,(e-t)/(s-t))}return .6}function wr(e,o){const[t,n]=K0(e,o);return t>=2&&t<da&&Math.abs(n)<1.15?Zo(t):void 0}function xr(e,o){const[t,n]=K0(e,o);return t>=2.2&&t<da+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function ja(e,o){const[t,n]=K0(e,o);return t<25.6&&Math.abs(n)<2.3}function br(e,o){const[t,n]=K0(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function yr(e,o){const[t,n]=K0(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Jo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const yo={x:-170.47,z:63.99,turn:-45,soil:.6},Ss=93.6,vs=Ss-ua.end,ut=-.27,gs=-ua.across[0],Io=ua.risers.map(e=>Ss-e),Qo=71.7,pa=123;function Yo(e,o){return o<gs?ut*Io.filter(t=>e>t).length/Io.length:ut*Ds((e-vs)/ua.end,0,1)}function Mr(e,o){const[t,n]=K0(e,o);if(t>=Qo&&t<=pa&&Math.abs(n)<=.95)return Yo(t,n);if(t>=94.6&&t<=96.6&&n>=-2&&n<-.95)return ut}function Sr(e,o){const[t,n]=K0(e,o);return t>=64&&t<pa-.35&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0}function Ma(e,o){const[t,n]=g0(e,o);return{x:t,z:n}}const zr=[[26,-.45,1.5],[29.7,-.45,1.5]],go=Dt(ts.center,ts.forward),no=(e,o)=>B(go,e,o),a1=(e,o)=>Qe(go,e,o),{beds:kr,openings:Pr,doorway:Sa,paving:Fa}=R1,Na=[...Fa.sections,...zr],as=Na.slice(1).flatMap(([e,o,t],n)=>{const[s,r,a]=Na[n];return s<e?[{a:s,b:e,l:r,r:o,t:a,s:t}]:[]});function zn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=a1(e,o),s=.23;if(t<-7.6||t>Na.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<ts.opening/2-s;const r=as.find(l=>t<=l.b),a=(t-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+s&&n<r.t+(r.s-r.t)*a-s}const n1=Pr.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],r=Dt(o,[n,s]);return{...e,frame:r,mid:Math.hypot(n,s)*e.at}}),e0=Dt([...xt.origin],[...xt.along]),Zt=xt.end,ws=[0,10,18,20.78,22.212226,23.61,29.5,Zt],P0=e=>-.88552083*Math.max(0,(e-29.5)/(Zt-29.5)),J0=(e,o=0)=>B(e0,e,o+P0(e)),za=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(xt.gate-xt.ramp.end)/13.2];function Tt(e){const o=Math.max(1,ws.findIndex(t=>t>=e));return za[o-1]+(za[o]-za[o-1])*(e-ws[o-1])/(ws[o]-ws[o-1])}function ma(e,o){const[t,n]=Qe(e0,e,o);return[t,n-P0(t)]}function Ar(e,o){const[t,n]=ma(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Zt&&Math.abs(n)<=1)return Tt(t)}function Er(e,o){const[t,n]=ma(e,o);if(!(t<-.5||t>Zt||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Zt-.45?.61:.77)}const Tr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,r])=>B(e0,s,r)));function Dr(e,o){const[t,n]=Qe(e0,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const Cr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[r,a]=J0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:a,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Gr=[{s:11.45,c:-2.34,y:2.29,nx:-e0.ax,nz:-e0.az},{s:26.68,c:1.04,y:2.03,nx:-e0.cx,nz:-e0.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[r,a]=B(e0,e,o);return{x:r,y:t,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),xs={x0:-186,x1:-117,z0:10,z1:126},Ir={x0:-250,x1:-100,z0:-20,z1:140},qr=36.4552,Rr=-5.05,[_r,Wr]=no(-1.45,0),[Lr,jr]=no(12,.14),Va=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Cr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ma(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ma(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ma(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:_r,z:Wr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Lr,z:jr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Fr(e){if(!e)return null;const o=e.toUpperCase();return Va.find(t=>t.id===o)??null}const Wo={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Is={grain:.019,halo:.032,fringe:0,distort:.103},kn={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Nr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Wo?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const fs=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function qs(){const e=new L1(new Uint16Array(4),1,1,1);return e.format=tn,e.type=la,e.needsUpdate=!0,e}const Xe={uTime:{value:0},uSunDir:{value:new $(0,1,0)},uSunColor:{value:new je(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new je(.8,.6,.4)},uSkyZenith:{value:new je(.1,.2,.4)},uSkyMid:{value:new je(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new je(1,.5,.2)},uSkyGround:{value:new je(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:qs()},uProbeB:{value:qs()},uProbeC:{value:qs()},uProbeD:{value:qs()},uProbeOrigin:{value:new $(0,0,0)},uProbeSize:{value:new $(1,1,1)},uProbeOn:{value:0},uPcss:{value:new v0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new v0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new v0(0,0,-100,1))},uGroundBounce:{value:new je(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new v0(0,0,0,0))},uSkyWarm:{value:0}},cn=new V0;cn.setAttribute("position",new Lt([-1,-1,0,3,-1,0,-1,3,0],3));cn.setAttribute("uv",new Lt([0,0,2,0,0,2],2));const Vr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Cs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ur=new j1(-1,1,1,-1,0,1),r1=new on,ln=new at(cn,void 0);ln.frustumCulled=!1;r1.add(ln);function O0(e,o,t={}){return new sn({vertexShader:Vr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Y0(e,o,t){ln.material=o,e.setRenderTarget(t),e.render(r1,Ur)}function Q0(e,o,t={}){return new Kn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:la,format:tn,minFilter:Ps,magFilter:Ps,depthBuffer:!1,generateMipmaps:!1,...t})}const $r=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Cs}
vec3 vp(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, vUv);
  vec3 P = vp(vUv);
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
      vec3 S0 = vp(vUv + off);
      vec3 S1 = vp(vUv - off);
      vec3 a = S0 - P; float l0 = length(a); float h0 = dot(a / max(l0, 1e-4), V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = dot(b / max(l1, 1e-4), V);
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
}`,Br=`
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
}`;class Hr{constructor(o,t){ue(this,"rt");ue(this,"tmp");ue(this,"gtao");ue(this,"blur");ue(this,"frame",0);this.rt=Q0(o,t,{type:La}),this.tmp=Q0(o,t,{type:La}),this.gtao=O0($r,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new k0},uProj:{value:new k0},uRes:{value:new Jt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=O0(Br,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Jt(1/o,1/t)},uProjInv:{value:new k0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,Y0(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),Y0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Or=`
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
}`,Yr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Xr{constructor(o,t){ue(this,"down",[]);ue(this,"up",[]);ue(this,"downMat");ue(this,"upMat");ue(this,"levels",5);this.downMat=O0(Or,{tSrc:{value:null},uTexel:{value:new Jt},uClamp:{value:40}}),this.upMat=O0(Yr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Jt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Q0(o/s,t/s)),this.up.push(Q0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let r=t,a=n,l=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/l),Y0(o,this.downMat,this.down[f]),r=this.down[f].texture,a=this.down[f].width,l=this.down[f].height;let u=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Y0(o,this.upMat,this.up[f]),u=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Kr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Cs}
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
}`,Zr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Cs}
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
  float e = texture2D(tExp, vec2(0.5)).r * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  // no lateral colour: chromatic fringing put red/orange edges on the lantern irons and the arch, so it is off
  vec3 col = fetch(uv, e);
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
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = texture2D(tHdr, uv).rgb * e + knee * uHalo * 9.0;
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
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
  outc *= fall;
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,Jr=`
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
}`;class Qr{constructor(o,t){ue(this,"merged");ue(this,"ldr");ue(this,"fxaa");ue(this,"merge");ue(this,"comp");this.merged=Q0(o,t,{generateMipmaps:!0,minFilter:F1}),this.ldr=Q0(o,t,{type:La}),this.fxaa=O0(Jr,{tSrc:{value:null},uRes:{value:new Jt(o,t)}}),this.merge=O0(Kr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Jt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new v0(0,0,0,0)},uGRes:{value:new Jt(o,t)}}),this.comp=O0(Zr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Jt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Is.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Is.halo},uFringe:{value:Is.fringe},uDistort:{value:Is.distort},uAutoExp:{value:1},uSunUV:{value:new $},uSunCol:{value:new je},uFlare:{value:1},uGlare:{value:new $},uWarm:Xe.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,r,a,l,u,c){const i=this.merge.uniforms;i.tDepth.value=l??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=t,i.tG.value=n,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,Y0(o,this.merge,this.merged)}finish(o,t,n,s,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=t,a.tBloom.value=n,a.tExp.value=s,a.tG.value=r.gbuf,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Y0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Y0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ei=`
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
}`;class ti{constructor(){ue(this,"a",Q0(1,1));ue(this,"b",Q0(1,1));ue(this,"mat");ue(this,"first",1);this.mat=O0(ei,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Jt(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,r,a){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=a,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(n,s),this.first=0,Y0(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Bt={segments:24,rectangles:8,mats:4,air:4};function ns(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Uo(e){return{value:Array.from({length:e},()=>new v0(0,0,0,0))}}function Rs(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function oi(e){const o=Rs(e,"section"),t=new Map;let n=0,s=0,r=0;for(const y of o.values()){t.set(y.id,Rs(y.lanes,y.id+" lane")),Rs(y.rectangles,y.id+" rectangle"),Rs(y.mats,y.id+" mat");for(const x of y.lanes){if(x.pts.length<2)throw Error(`Empty lane ${y.id}/${x.id}`);n+=x.pts.length-1}s+=y.rectangles.length,r+=y.mats.length}ns("lane segments",n,Bt.segments),ns("rectangles",s,Bt.rectangles),ns("mats",r,Bt.mats);const a=Uo(Bt.segments),l=Uo(Bt.segments),u=Uo(Bt.rectangles),c=Uo(Bt.rectangles),i=Uo(Bt.rectangles),f=Uo(Bt.mats),h={value:new v0(0,0,0,0)};let m=0,d=0,p=0;for(const y of o.values()){const x=t.get(y.id);for(const g of[...x.keys()].sort()){const S=x.get(g);let k=0;for(let P=1;P<S.pts.length;P++){const[z,w]=S.pts[P-1],[E,D]=S.pts[P],U=Math.hypot(E-z,D-w);if(!(U>0&&Number.isFinite(U)&&S.hw>0))throw Error(`Invalid segment ${y.id}/${g}/${P-1}`);a.value[m].set(z,w,E,D),l.value[m++].set(S.hw,S.front,k,S.kind),k+=U}}for(const g of y.rectangles)u.value[d].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),c.value[d].set(g.a0,g.a1,g.c0,g.c1),i.value[d++].set(g.kind,g.y,0,0);for(const g of y.mats)f.value[p].set(g.x,g.z,g.along,g.angle),h.value.setComponent(p++,g.across)}function v(y,x,g){var k,P;const S=(P=(k=t.get(y))==null?void 0:k.get(x))==null?void 0:P.pts;if(!(S!=null&&S[g])||!S[g+1])throw Error(`Missing paving axis ${y}/${x}/${g}`);return{value:new v0(...S[g],...S[g+1])}}return{segment:v,uniforms:{uLaneA:a,uLaneB:l,uRectA:u,uRectB:c,uRectC:i,uMatA:f,uMatAcross:h}}}const si=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Bt.air}]; uniform vec4 uAirB[${Bt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Cs}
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
  for (int i = 0; i < ${Bt.air}; i++) {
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
  for (int i = 0; i < ${Bt.air}; i++) {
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
}`;class ai{constructor(o,t,n,s){ue(this,"rt");ue(this,"mat");ue(this,"frame",0);ue(this,"invVP",new k0);ns("shaft air boxes",s.length,Bt.air),this.rt=Q0(o,t);const r=Array.from({length:Bt.air},()=>new v0),a=Array.from({length:Bt.air},()=>new v0);s.forEach((l,u)=>{r[u].set(l.cx,l.cz,l.halfLen,l.halfWidth),a[u].set(l.ax,l.az,l.density,l.height)}),this.mat=O0(si,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new k0},uCam:{value:new $},uSunDir:{value:new $},uSunColor:{value:new je},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,r,a){const l=s.shadow.map;if(!l)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=l.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=a,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Y0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ni=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Cs}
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
}`;class ri{constructor(o,t,n){ue(this,"rt");ue(this,"mat");ue(this,"frame",0);this.rt=Q0(o,t),this.mat=O0(ni,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new k0},uProjInv:{value:new k0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=r,a.uProj.value.copy(t.projectionMatrix),a.uProjInv.value.copy(t.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Y0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ii=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ci{constructor(o,t){ue(this,"renderer");ue(this,"sceneRT");ue(this,"width",2);ue(this,"height",2);ue(this,"preset",Wo.balanced);ue(this,"caps");ue(this,"ao",null);ue(this,"shafts",null);ue(this,"ssr",null);ue(this,"bloom");ue(this,"exposure",new ti);ue(this,"comp");ue(this,"debugMat",O0(ii,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ue(this,"airs",[]);ue(this,"sun",null);ue(this,"sunColor",new je(1,1,1));ue(this,"shaftGain",1);ue(this,"flare",1);ue(this,"glareWorld",null);ue(this,"glareAmt",0);ue(this,"glareV",new $);ue(this,"hazeDensity",.03);ue(this,"hazeScale",1.1);ue(this,"preRender",[]);ue(this,"debug",null);ue(this,"fixedExposure",null);ue(this,"viewEV",0);ue(this,"sunUV",new $);ue(this,"sunTmp",new $);ue(this,"camera",null);ue(this,"shaftResV",new Jt(1,1));this.settings=t;const n=new N1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=V1,n.outputColorSpace=U1,n.shadowMap.enabled=!0,n.shadowMap.type=$1,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Xe.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let r=o*n,a=t*n;const l=this.preset.maxPixels,u=Math.min(1,Math.sqrt(l/(r*a)))*s;r=Math.max(2,Math.round(r*u)),a=Math.max(2,Math.round(a*u)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var c,i,f,h;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new B1(o,t);r.type=H1,this.sceneRT=new Kn(o,t,{type:la,format:tn,count:2,samples:s,minFilter:Ps,magFilter:Ps,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=m=>[Math.max(2,Math.round(o*m)),Math.max(2,Math.round(t*m))];if((i=this.ao)==null||i.dispose(),this.ao=null,n.gtao!=="off"){const[m,d]=a(n.gtao==="half"?.5:1);this.ao=new Hr(m,d)}(f=this.shafts)==null||f.dispose();const[l,u]=a(n.rayScale);if(this.shafts=new ai(l,u,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[m,d]=a(n.ssr==="half"?.5:1);this.ssr=new ri(m,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Xr(o,t),this.comp?this.comp.resize(o,t):this.comp=new Qr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,r=this.settings();for(const h of this.preRender)h(s,o,t);this.camera=t,Xe.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,t,a,u),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,l,a,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,u,c,i,f,a,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),s.setRenderTarget(null)}finishFrom(o,t,n){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,Y0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new $(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),l=new $(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const f of this.preRender)f(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,t,r,l),u=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,a,r,l),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,l,u,c,i,r,t,this.shaftRes()),this.comp.merged.texture}}const Z0=Math.PI/180;function li(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*Z0,l=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Z0,u=(23.439-4e-7*s)*Z0,c=Math.asin(Math.sin(u)*Math.sin(l)),i=Math.atan2(Math.cos(u)*Math.sin(l),Math.cos(l)),h=((280.46061837+360.98564736629*s)%360+t)*Z0-i,m=o*Z0,d=Math.sin(m)*Math.sin(c)+Math.cos(m)*Math.cos(c)*Math.cos(h),p=Math.asin(d),v=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(m)-Math.tan(c)*Math.cos(m))+Math.PI;return{elevation:p/Z0,azimuth:(v/Z0%360+360)%360}}function hi(e){const o=e.elevation*Z0,t=e.azimuth*Z0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function fi(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Z0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const ui={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},es={el:NaN,az:NaN},Mo={el:NaN,az:NaN};function Pn(e){const o=ui[e],t=li(new Date(o.when),qr,Rr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Mo.el)&&Number.isFinite(Mo.az)&&(t.elevation=Mo.el,t.azimuth=Mo.az),Number.isFinite(es.el)&&(t.elevation=es.el),Number.isFinite(es.az)&&(t.azimuth=es.az);const n=hi(t),s=new $(n[0],n[1],n[2]).normalize(),r=fi(e==="golden"?Math.min(t.elevation,Xe.uSkyWarm.value>0?5.5:8.5):t.elevation),a=new je(r[0],r[1],r[2]);return Xe.uSunDir.value.copy(s),Xe.uSunColor.value.copy(a),Xe.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Xe.uSkyHorizon.value.setRGB(...o.horizon),Xe.uSkyMid.value.setRGB(...o.mid),Xe.uSkyZenith.value.setRGB(...o.zenith),Xe.uSkyGlow.value.setRGB(...o.glow),Xe.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:a}}const di=`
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
}`,pi=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,An=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${di}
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
}`;function En(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?An:An.replace("layout(location = 1) out highp vec4 gNormal;","");return new sn({vertexShader:pi,fragmentShader:n,defines:t,uniforms:{uSunDir:Xe.uSunDir,uSunColor:Xe.uSunColor,uSkyHorizon:Xe.uSkyHorizon,uSkyMid:Xe.uSkyMid,uSkyGain:e?Xe.uSkyGain:{value:1},uExpTex:Xe.uExpTex,uSkyZenith:Xe.uSkyZenith,uSkyGlow:Xe.uSkyGlow,uSkyGround:Xe.uSkyGround,uSkyWarm:Xe.uSkyWarm,uDisc:{value:60}},side:K1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class mi{constructor(o){ue(this,"dome");ue(this,"cubeRT");ue(this,"cubeCam");ue(this,"capScene",new on);ue(this,"pmrem");ue(this,"envRT",null);this.renderer=o;const t=new vo(1,3);this.dome=new at(t,En(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new at(t,En(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new O1(128,{type:la,generateMipmaps:!1}),this.cubeCam=new Y1(.1,10,this.cubeRT),this.pmrem=new X1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class et{constructor(){ue(this,"pos",[]);ue(this,"nor",[]);ue(this,"uv",[]);ue(this,"idx",[]);ue(this,"seeds",[]);ue(this,"seed",0);ue(this,"extra",{});ue(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const u=this.extraSize[l],c=r&&r[l]?r[l]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[l].push(c[i])}return a}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,r=0,a=0,l){const u=Tn(o,t,s),c=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=this.vertex(o,u,r,a,l),h=this.vertex(t,u,r+c,a,l),m=this.vertex(n,u,r+c,a+i,l),d=this.vertex(s,u,r,a+i,l);this.tri(f,h,m),this.tri(f,m,d)}quadUV(o,t,n,s,r,a,l,u){const c=Tn(o,t,s),i=this.vertex(o,c,r[0],r[1]),f=this.vertex(t,c,a[0],a[1]),h=this.vertex(n,c,l[0],l[1]),m=this.vertex(s,c,u[0],u[1]);this.tri(i,f,h),this.tri(i,h,m)}box(o,t,n,s,r,a){this.quad([o,t,a],[s,t,a],[s,r,a],[o,r,a],o,t),this.quad([s,t,n],[o,t,n],[o,r,n],[s,r,n],-s,t),this.quad([s,t,a],[s,t,n],[s,r,n],[s,r,a],a,t),this.quad([o,t,n],[o,t,a],[o,r,a],[o,r,n],-n,t),this.quad([o,r,a],[s,r,a],[s,r,n],[o,r,n],o,-a),this.quad([o,t,n],[s,t,n],[s,t,a],[o,t,a],o,n)}obox(o,t,n,s,r,a,l,u){const c=-s,i=n,f=r/2,h=a/2,m=(g,S)=>[o+n*g+c*S,t+s*g+i*S],d=m(-f,-h),p=m(f,-h),v=m(f,h),y=m(-f,h),x=(g,S)=>this.quad([g[0],l,g[1]],[S[0],l,S[1]],[S[0],u,S[1]],[g[0],u,g[1]],0,l);x(p,d),x(v,p),x(y,v),x(d,y),this.quad([d[0],u,d[1]],[y[0],u,y[1]],[v[0],u,v[1]],[p[0],u,p[1]],0,0)}horizontal(o,t,n=!0,s,r=[]){const a=[...o];for(const h of r)a.push(...h);const l=o.map(h=>new Jt(h[0],h[1])),u=r.map(h=>h.map(m=>new Jt(m[0],m[1]))),c=ha.triangulateShape(l,u),i=n?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of a){const m=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],i,m[0],m[1])}for(const h of c){const m=a[h[0]],d=a[h[1]],p=a[h[2]];(d[0]-m[0])*(p[1]-m[1])-(d[1]-m[1])*(p[0]-m[0])<0===n?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new V0;o.setAttribute("position",new Lt(this.pos,3)),o.setAttribute("normal",new Lt(this.nor,3)),o.setAttribute("uv",new Lt(this.uv,2)),o.setAttribute("aSeed",new Lt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Lt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Zn(this.idx,1):new Jn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Tn(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],a=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2];let c=s*u-r*l,i=r*a-n*u,f=n*l-s*a;const h=Math.hypot(c,i,f)||1;return c/=h,i/=h,f/=h,[c,i,f]}const vi=`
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
`,gi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,wi=`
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
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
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
    vec2 footPos = vec2(${z0.foot.join(",")});
    vec2 climb = normalize(vec2(${z0.toward.join(",")}) - footPos);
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
      flight *= smoothstep(.74,.97,max(nWorld.y,-dot(nWorld.xz,climb)));
    #endif
    iblIrradiance += laneSky*flight*strength*(.24+.76*max(uSunDir.y,0.));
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
  float lawn = smoothstep(2.8,7.,station)*(1.-smoothstep(9.8,11.2,station))
    *(1.-smoothstep(1.8,3.7,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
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
`;function it(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Z1({...o,clearcoat:1}):new J1(o);return t.shadowSide=U0,t.onBeforeCompile=n=>{if(n.uniforms.uTime=Xe.uTime,n.uniforms.uWind=Xe.uWind,n.uniforms.uSunDir=Xe.uSunDir,n.uniforms.uSunColor=Xe.uSunColor,n.uniforms.uBounce=Xe.uBounce,n.uniforms.uProbeOn=Xe.uProbeOn,n.uniforms.uProbeA=Xe.uProbeA,n.uniforms.uProbeB=Xe.uProbeB,n.uniforms.uProbeC=Xe.uProbeC,n.uniforms.uProbeD=Xe.uProbeD,n.uniforms.uProbeOrigin=Xe.uProbeOrigin,n.uniforms.uProbeSize=Xe.uProbeSize,n.uniforms.uPcss=Xe.uPcss,n.uniforms.uFlash=Xe.uFlash,n.uniforms.uCoverA=Xe.uCoverA,n.uniforms.uCoverB=Xe.uCoverB,n.uniforms.uGroundBounce=Xe.uGroundBounce,n.uniforms.uSkyWarm=Xe.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))n.uniforms[c]=e.uniforms[c];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${gi}
${e.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`);let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${vi}
${e.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const a=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+wi;s=s.replace("#include <lights_fragment_maps>",a?`#define ${a}
`+u:u),s=s.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),s=s.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Eo(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function A(e,o,t){return o+(t-o)*e()}function Ue(e,o,t){const[n,s]=g0(e,o);return new $(n,t,s)}const r0=e=>[e.x,e.y,e.z];function Rt(e,o,t,n,s=n,r=6){const a=t.clone().sub(o).normalize(),l=a.clone().cross(Math.abs(a.y)>.9?new $(1,0,0):new $(0,1,0)).normalize(),u=a.clone().cross(l),c=i=>l.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),h=c(i+1);if(r>=6&&n>=.01)for(const[m,d,p]of[[o,n,-1],[t,s,1]]){const v=r0(a.clone().multiplyScalar(p)),y=e.vertex(r0(m),v,0,0),x=g=>e.vertex(r0(m.clone().addScaledVector(g,d)),v,g.dot(l)*d,g.dot(u)*d);e.tri(y,x(p>0?f:h),x(p>0?h:f))}e.quad(r0(o.clone().addScaledVector(f,n)),r0(o.clone().addScaledVector(h,n)),r0(t.clone().addScaledVector(h,s)),r0(t.clone().addScaledVector(f,s)))}}const fo=(e,o,t)=>new $(o*Math.cos(e),t,o*Math.sin(e));function hn(e,o,t,n){function s(u,c,i){t(u,c,.005,.0015,3);const f=e()*.5;for(let h=0;h<11;h++){const m=h*2.4+c.x*.9,d=h%2===0||o>=.75,p=.06+e()*.085,v=.023+e()*.025,y=.035+e()*.086,x=.045+e()*.075,g=f+.18*e();d&&n(u.clone().lerp(c,h/10),m,p,v,y,x,g)}if(i&&e()<.34)for(let h=0;h<6;h++)n(c,h*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,c,i,f,h=0){for(let m=0;m<8;m++){const d=m*2.4+c,p=u.clone().add(fo(d,f*.58,i*(.34+e()*.31)));t(u,p,.017,.006,5);for(let v=0;v<5;v++){const y=d+v*.91-1.82,x=p.clone().add(fo(y,f*(.34+e()*.45),i*(.08+e()*.35)));s(p,x,h)}}}function a(u,c,i,f){t(u,c,.026,.017),t(c,i,.018,.009);for(let h=0;h<8;h++){const m=i.clone().lerp(c,e()**2),d=m.clone().add(fo(2.4*h,.19+e()*.24,e()*.45-.12));t(m,d,.009,.004,4);for(let p=0;p<4;p++)s(d,d.clone().add(fo(p*1.57,.12+e()*.15,e()*.43-.22)),f)}}function l(u,c,i){t(u,c,.133,.085,9);for(const f of i)t(c,f,.078,.051,9);for(let f=0;f<13;f++){const h=i[f%i.length],m=h.clone().add(fo(f*2.4,.23+e()*.23,.04+e()*.2)),d=m.clone().add(fo(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,m,.042,.03),t(m,d,.03,.013);for(let p=0;p<12;p++){const v=d.clone().add(fo(p*2.4,.52,e()*.83-.31));t(d,v,.014,.004,4);for(let y=0;y<6;y++)s(v,v.clone().add(fo(y,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:l}}const Dn=new $(0,1,0),_s=(e,o,t)=>new $(o*Math.cos(e),t,o*Math.sin(e));function xi(e,o){const t=new D0;t.name="W1-planting";let n=Ye(3090);const s=new et,r=new et,a=new et;function l(v,y,x,g,S,k,P,z=2){const w=_s(y+Math.PI/2,1,0),E=_s(y,x,S);s.seed=P;const D=w.clone().multiplyScalar(8e-4);let U=[v.clone().sub(D),v,v.clone().add(D)];for(let O=1;O<=z;O++){const j=O/z,W=v.clone().addScaledVector(E,j).addScaledVector(Dn,-k*j*j),ne=g*(.035+.965*Math.sin(j*Math.PI)**.64),ce=W.clone().addScaledVector(Dn,-.24*ne),oe=[ce.clone().addScaledVector(w,-ne),W,ce.clone().addScaledVector(w,ne)];for(let _=0;_<2;_++)s.quadUV(r0(U[_]),r0(oe[_]),r0(oe[_+1]),r0(U[_+1]),[_/2,(O-1)/z],[_/2,j],[(_+1)/2,j],[(_+1)/2,(O-1)/z]);U=oe}}const{climber:u,shrub:c,tree:i}=hn(()=>n(),o,(v,y,x,g,S)=>{if(Rt(r,v,y,Math.max(x,.007),Math.max(g,.0035),S),S===5&&v.y<.69)for(let k=1;k<=6;k++)l(v.clone().lerp(y,k/7),k*2.4+y.z,.118,.052,.095,.064,.29)},(v,y,x,g,S,k,P)=>{const z=P>.7?.93:v.y>1.55?1.57:1.17;l(v,y,x*z,g*z,S,k*z,P)});for(let v=11.82;v<25.6;v+=.245+n()*.1)c(Ue(v,-1.31,.678),v,.59+.19*n(),.22);n=Ye(4094428816);for(const[v,y,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=Ue(v,-1.76,.67);for(let S=-2;S<=2;S++){const k=g.clone().lerp(Ue(v+S*.38,-1.68,.69+y),.62),P=Ue(v+S*.43,-1.73+n()*.14,.67+y+n()*.37);u(g,k,P,x)}}n=Ye(3092);for(let v=-3;v<=3;v++)u(Ue(28.25,-1.76,.68),Ue(28.25+v*.18,-1.8,1.46),Ue(28.25+v*.41,-1.69,1.87+.17*n()),.91);n=Ye(3685289768);for(const v of[19.13,23.93,24.33]){const y=Ue(v,-1.4,1.43+n()*.35);Rt(r,Ue(v+.09,-1.39,.67),y,.038,.023);for(let x=0;x<23;x++)l(y,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=Ye(687629809);const f=Ue(7.5,-2.03,2.36);Rt(a,Ue(7.26,-1.85,1.37),f,.165,.121,9);for(let v=0;v<17;v++){const y=v*2.4,x=f.clone().add(_s(y,.48,.71-v*.056));Rt(r,f,x,.026,.015);for(let g=-8;g<=8;g++)l(x,y+g*.123,.69-.003*g*g,.047,.75-v*.044,.25+n()*.31,.33+n()*.29,4)}n=Ye(2770714907);for(let v=6.57;v<8.82;v+=.31)c(Ue(v,-1.3,1.38),v,.19,.24,.81);n=Ye(724199201);const h=Ue(11.84,-1.65,1.31);Rt(a,Ue(11.82,-1.54,.684),h,.14,.109,9);for(let v=0;v<19;v++){const y=v*2.4,x=.63+.15*n(),g=.95-.032*v;let S=h;for(let k=1;k<=20;k++){const P=k/20,z=h.clone().add(_s(y,x*P,g*P-.38*P*P));if(Rt(r,S,z,.009,.007,3),k>=3)for(const w of[-1,1])l(z,y+w*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);S=z}}n=Ye(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(Ue(v,-1.53,.68),v,(v<14?1.51:.91)+.39*n(),.35,v<13?.81:.91);n=Ye(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])c(Ue(v,-1.43,.68),v,1.39+n()*.38,.29);n=Ye(1925033327);const m=Ue(13.43,2.26,2.57);i(Ue(13.75,2.33,0),m,[Ue(13.04,2.37,3.15),Ue(13.79,2.13,2.96),Ue(13.39,1.76,3.34)]);const d=it({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=U0;const p=new at(s.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[v,y,x]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const g=new at(y.build(),x);g.name=v,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const v of t.children)v instanceof at&&v.geometry.dispose();d.dispose()},t}const Qs=Dt(g0(0,0),[22.77,45.73]),Lo=(e,o=0)=>B(Qs,e,-o);function wo(e,o){const[t,n]=Qe(Qs,e,o);return[t,-n]}const xo=e=>.85-.04*Ds((e-2)/42,0,1),co=[1.35,2.8],is=co[0]-.38,ea=e=>{const o=Ds((1.56-e)/.56,0,1);return co[0]-(co[0]-is)*o*o},i1=(e,o)=>Tt(e)-.39*Ds((o-1)/4.3,0,1);function bi(e,o){const[t,n]=wo(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,r]=ma(e,o);if(s>=ea(r)&&s<=co[1]&&r>=1&&r<=5.3)return i1(s,r);if(s<=0&&Math.abs(r)<=1)return xo(t)}if(n<=1.85||K0(e,o)[0]<=2&&t<2)return xo(t)}}function yi(e,o){const[t,n]=wo(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[a,l]=K0(e,o);return a<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,r]=ma(e,o);return s<=.05&&Math.abs(r)<.76||s>ea(r)+.2&&s<co[1]-.2&&r>.65&&r<5.05}const so=.5,To=H0.steps.end+.65;function Mi(e,o){const t=[],n=([W,ne],ce)=>[W,ce,ne],s=(W,ne,ce)=>n(B(e,W,ne),ce),r=(W,ne,ce)=>n(B(o,W,ne),ce),a=H0.steps.width/2,l=H0.steps.risers[0],u=H0.steps.end,c=Ko.planter.ring,i=n(c[5],0),f=n(c[4],0),h=n(c[3],0),m=s(l,-a,0),d=s(u,-a,so),p=s(To,-a,so),v=s(To,a,so),y=r(gt.end,gt.across[1],so),x=r(gt.end,1.05,so),g=[-139.4,so,99.8],S=[-141.1,0,99.8],k=s(To+1.6,-a,0),P=(W,ne,ce,oe)=>t.push([W,ne,ce],[W,ce,oe]);P(m,d,g,i),t.push([i,g,f],[f,g,h]),t.push([h,g,x]),P(d,p,S,g),t.push([p,k,S],[S,x,g]);const z=n(J0(Zt,-1),Tt(Zt)),w=34.18,E=n(J0(w,-1),Tt(w)),D=n(J0(w,-1.45),0);t.push([S,z,x],[S,D,z],[z,D,E]),P(h,x,y,r(.62,gt.across[1],0));const U=s(u,a,so),O=s(To,1.6,0);P(d,U,v,p),P(p,v,s(To+1.6,a,0),k),P(U,v,O,s(l,a,0)),t.push([v,O,s(To+1.6,a,0)]);const j=t.map(([W,ne,ce])=>{const oe=ne[0]-W[0],_=ne[2]-W[2],H=ce[0]-W[0],ee=ce[2]-W[2],te=oe*ee-_*H,Ge=ne[1]-W[1],Re=ce[1]-W[1],ot=(_*Re-Ge*ee)/te,ft=(Ge*H-oe*Re)/te,St=Math.hypot(ot,1,ft),_t=[ot/St,1/St,ft/St];return{a:W,b:ne,c:ce,dx:oe,dz:_,ex:H,ez:ee,det:te,normal:_t}});return{height(W,ne){if(!(W<-146||W>-135||ne<87||ne>102))for(const{a:ce,b:oe,c:_,dx:H,dz:ee,ex:te,ez:Ge,det:Re}of j){const ot=((W-ce[0])*Ge-(ne-ce[2])*te)/Re,ft=((ne-ce[2])*H-(W-ce[0])*ee)/Re;if(ot>=-1e-8&&ft>=-1e-8&&ot+ft<=1+1e-8)return(1-ot-ft)*ce[1]+ot*oe[1]+ft*_[1]}},draw(W){for(const{a:ne,b:ce,c:oe,det:_,normal:H}of j){const ee=te=>W.vertex(te,H,te[0],te[2]);W.tri(ee(ne),ee(_<0?ce:oe),ee(_<0?oe:ce))}}}}const ka=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Si=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],zi=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ki=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],c1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Pi=Si;function Cn(e){const[o,t,n,s]=dr(e);return(r,a,l=0)=>{if(r<o-l||r>n+l||a<t-l||a>s+l)return!1;if(ao(r,a,e))return!0;if(l>0){for(let u=0,c=e.length-1;u<e.length;c=u++)if(t1(r,a,...e[c],...e[u])<l)return!0}return!1}}function l1(e){const o=e.water,t=ha.area(o.map(([s,r])=>new Jt(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],a)=>{const[l,u]=o[(a+1)%o.length],[c,i]=o[(a+2)%o.length];return l===s&&u===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Cn(n),apron:Cn(e.deck)}}const va=l1({id:"north",centre:[-176.66,20.09],water:Pi,deck:zi,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ga=l1({id:"middle",centre:[-128.57,91.95],water:ki,deck:c1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Ai=va.wet,Ei=ga.wet;function Ua(e,o){return va.apron(e,o)||ga.apron(e,o)}function h1(e){function o(n,s){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function Ti(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=h1(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let Pa;const f1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function u1(){if(Pa)return Pa;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=h1(o);for(const[a,l,u,c]of[[0,-189,8,va],[1024,-141,80,ga]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,a-l*t,-u*t),o.lineJoin="round",!a){const i=pn.surfaces.find(f=>f.id==="north-pool-lawn");n(i.outline,"#004000");for(const f of pn.surfaces)if(f.finish==="crazy-paving"){f.outline&&n(f.outline,"#400000");for(const h of f.lines??[]){o.beginPath();for(const[m,d]of h)o.lineTo(m,d);s(f.width,"#400000")}}}Ti(o,c),o.restore()}const r=new fa(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Ps,Pa=r,r}const[Aa,Gn]=h0.gateway.points,bs=Dt(h0.lane.from,[h0.lane.to[0]-h0.lane.from[0],h0.lane.to[1]-h0.lane.from[1]]),zs=Dt(Aa,[Gn[0]-Aa[0],Gn[1]-Aa[1]]),d1=-Qe(zs,bs.ox,bs.oz)[1]/(zs.cx*bs.ax+zs.cz*bs.az),Qt=Dt(B(bs,d1,0),[zs.cx,zs.cz]),Gt=Dt(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),lt=.6,d0=z0.end,X0=z0.risers,{foot:Ea,toward:In}=H0.steps,Gs=Dt(Ea,[In[0]-Ea[0],In[1]-Ea[1]]),R0=Dt(ks.axis.origin,ks.axis.along),fn={id:"elena-south",name:"Calle Elena (south)",pts:[ks.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},T0=Dt(gt.foot,[gt.toward[0]-gt.foot[0],gt.toward[1]-gt.foot[1]]),p1=Mi(Gs,T0),un=15.8,rs=[-154.45,99.4],ta=B(T0,un,0),Vt=Dt(rs,[ta[0]-rs[0],ta[1]-rs[1]]),S0=Math.hypot(ta[0]-rs[0],ta[1]-rs[1]),m1={id:"eva-west",name:"Calle Eva",pts:[fn.pts[3],gt.foot,B(T0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},v1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],rs],hw:.85,front:2.3,walk:[0,99],kind:2},_0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[h0.lane.from,h0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},fn,v1,m1],Ae=Dt(l0.frame.origin,l0.frame.along),y0=l0.frame.length,Ve=l0.frame.halfWidth,ke=l0.level.rise,ro=ke+2.65,B0=.087,Es=.94,Vo=.94,cs=l0.doors.map(e=>{const o=Math.max(e.along,l0.level.rampLength+Vo+.26+e.width/2),t=e.width/2+.26+Vo/2;return{...e,along:o,bays:[o-t,o+t]}});function $a(e,o,t=0){return Math.abs(o)<=Ve+Es-t&&cs.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<Vo/2-t))}const Ws=ms.points.map(([e,o])=>Qe(Ae,e,o)),Ut={a0:y0,a1:(Ws[0][0]+Ws[1][0])/2,hw:Math.abs(Ws[0][1]-Ws[1][1])/2},Di={a0:-1.6},t0={a0:Ut.a1,a1:Ut.a1+5,hw:1.7,path:.95},Yt=Dt([-170.75,68.45],[.3,.954]),q0=1.15,m0=7.4,At=1.45,F0=lt+2.85,Ba=[-176.66,20.09],Ha=[-128.57,91.95],Ci=-.16,st={x0:-185,x1:-168.3,z0:10.6,z1:29.4},p0=[{id:"walk-apron",f:Ae,a0:Di.a0,a1:.02,c0:-Ve,c1:Ve,kind:1,y:0},{id:"walkway",f:Ae,a0:0,a1:y0,c0:-Ve,c1:Ve,kind:2,y:ke},{id:"walk-court",f:Ae,a0:Ut.a0,a1:Ut.a1,c0:-Ut.hw,c1:Ut.hw,kind:2,y:ke},{id:"miguel",f:Yt,a0:0,a1:m0,c0:-At,c1:At,kind:2,y:lt},{id:"junction",f:Dt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ae,a0:t0.a0,a1:t0.a1-.5,c0:-.95,c1:t0.path,kind:1,y:ke},{id:"miguel-return",f:Vt,a0:-.25,a1:S0,c0:-1.27,c1:1.27,kind:2,y:lt}];function Gi(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=l0.level;return o>t[0]?Math.min(1,e/n)*ke:ke*s.filter(r=>e>=r).length/s.length}function Ii(e,o){return e<0?0:e>=gt.end?.5+(lt-.5)*Math.min(1,(e-gt.end)/(un-gt.end)):o>=gt.across[0]&&o<=gt.across[1]?.5*gt.risers.filter(t=>e>=t).length/gt.risers.length:.5*e/gt.end}function g1(e,o){const t=Mr(e,o);if(t!==void 0)return t;const n=wr(e,o);if(n!==void 0)return n;const s=Ar(e,o);if(s!==void 0)return s;const r=bi(e,o);if(r!==void 0)return r;const[a,l]=Qe(Ae,e,o);if(a>=0&&a<=y0&&Math.abs(l)<=Ve)return Gi(a,l);if($a(a,l))return ke+B0;if(a>y0&&a<=Ut.a1&&Math.abs(l)<=Ut.hw||a>Ut.a1&&a<=t0.a1+.3&&Math.abs(l)<=t0.hw+.3)return ke;const[u,c]=Qe(Gs,e,o);if(u>=0&&u<=H0.steps.end&&Math.abs(c)<=H0.steps.width/2)return so*H0.steps.risers.filter(g=>u>=g).length/H0.steps.count;const i=p1.height(e,o);if(i!==void 0)return i;const[f,h]=Qe(Gt,e,o);if(f>0&&Math.abs(h)<2.2)return f>=d0?lt:h>=z0.across[0]?lt*X0.filter(g=>f>=g).length/X0.length:lt*f/d0;const[m,d]=Qe(T0,e,o);if(m>=0&&m<un+1.1&&Math.abs(d)<1.1)return Ii(m,d);const[p,v]=Qe(Vt,e,o);if(p>-.5&&p<=S0&&Math.abs(v)<1.4)return lt;const[y,x]=Qe(Yt,e,o);return y>-1&&y<m0+1&&Math.abs(x)<2||ko(v1,e,o).d<2?lt:0}function ko(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],l=e.pts[r+1],u=l[0]-a[0],c=l[1]-a[1],i=Math.hypot(u,c);let f=((o-a[0])*u+(t-a[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const h=a[0]+u*f,m=a[1]+c*f,d=Math.hypot(o-h,t-m);d<n.d&&(n={d,s:s+f*i,side:Math.sign(u*(t-a[1])-c*(o-a[0]))}),s+=i}return n}function b0(e,o,t,n=0){const[s,r]=Qe(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function qt(e,o,t,n,s){return[B(e,o,n),B(e,t,n),B(e,t,s),B(e,o,s)]}function qi(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],r=e.pts[n+1],a=r[0]-s[0],l=r[1]-s[1],u=Math.hypot(a,l),c=a/u,i=l/u,f=-i*o,h=c*o,m=.02;if(t.push([[s[0]-c*m+f,s[1]-i*m+h],[r[0]+c*m+f,r[1]+i*m+h],[r[0]+c*m-f,r[1]+i*m-h],[s[0]-c*m-f,s[1]-i*m-h]]),n>0){const d=[];for(let p=0;p<16;p++){const v=p/16*Math.PI*2;d.push([s[0]+Math.cos(v)*o,s[1]+Math.sin(v)*o])}t.push(d)}}return t}function W0(e,o,t,n){const s=o.map(([r,a,l])=>[r,n??a-t,l]);if(s.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(s[r],s[a],o[a],o[r])}}function oa(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const h=o[f-1],m=o[f];for(let d=0;d<4;d++){const p=(d+1)%4;e.quad(h[d],h[p],m[p],m[d])}}const[n,s,r,a]=o[0];e.quad(a,r,s,n);const[l,u,c,i]=o[t];e.quad(l,u,c,i)}function qn(e,o){oa(e,o.map(({left:t,right:n,base:s,top:r})=>{if(!(r>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[n[0],r,n[1]],[n[0],s,n[1]]]}))}function Oa(e,o,t,n,s,r=[]){if(!(n>t))throw Error("Wall needs positive thickness");const a=[s,...r].map((f,h)=>{const m=f[0],d=f.at(-1);d&&m[0]===d[0]&&m[1]===d[1]&&(f=f.slice(0,-1));const p=Xs(f);if(!p)throw Error("Empty wall contour");return p>0==(h===0)?f:[...f].reverse()}),l=([f,h],m)=>{const[d,p]=B(o,f,m);return[d,h,p]},u=a.map(f=>f.map(([h,m])=>new Jt(h,m))),c=ha.triangulateShape(u[0],u.slice(1)),i=a.flat();for(const f of[-1,1]){const h=e.vertexCount,m=[o.cx*f,0,o.cz*f];for(const d of i)e.vertex(l(d,f<0?t:n),m,...d);for(const[d,p,v]of c)f>0?e.tri(h+d,h+p,h+v):e.tri(h+d,h+v,h+p)}for(const f of a)f.forEach((h,m)=>{const d=f[(m+1)%f.length];e.quad(l(h,t),l(d,t),l(d,n),l(h,n))})}const Ri=()=>it({key:"eva-mat",surface:`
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
}`}),_i=()=>it({key:"eva-cover",surface:`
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
}`});function w1(e,o,t){const n=Ye(2708),s=e(it({key:"eva-leaf",params:{side:U0},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new $(0,1,0),l=w=>w.toArray();function u(w,E,D,U=D*.65){U=Math.max(U,.0035);const O=E.clone().sub(w).normalize(),j=O.clone().cross(Math.abs(O.y)>.96?new $(1,0,0):a).normalize(),W=O.clone().cross(j),ne=D>.036?8:3;let ce=w.clone().addScaledVector(j,D),oe=E.clone().addScaledVector(j,U);for(let _=1;_<=ne;_++){const H=Math.PI*2*_/ne,ee=j.clone().multiplyScalar(Math.cos(H)).addScaledVector(W,Math.sin(H)),te=w.clone().addScaledVector(ee,D),Ge=E.clone().addScaledVector(ee,U);r.quad(l(ce),l(te),l(Ge),l(oe)),D>.024&&(r.quad(l(w),l(te),l(te),l(ce)),r.quad(l(E),l(oe),l(oe),l(Ge))),ce=te,oe=Ge}}function c(w,E,D,U,O,j=0,W=n,ne=1){if(D<.001)return;const ce=Math.cos(E),oe=Math.sin(E),_=w.clone().add(new $(ce*D,U,oe*D*ne)),H=w.clone().lerp(_,.49);H.y+=D*.21,s.seed=j+W();for(const ee of[-1,1]){const te=H.clone().add(new $(oe*O*ee,-O*.38,-ce*O*ee*ne)),Ge=w.clone().lerp(_,.81).add(new $(oe*O*ee*.66,D*.08,-ce*O*ee*ne*.66));s.quadUV(l(w),l(te),l(Ge),l(_),[.5,0],[.5+ee*.5,.48],[.5+ee*.33,.81],[.5,1])}}function i(w,E,D,U=0,O=1){const j=n()*6;for(let W=0;W<D;W++){const ne=E*(.51+.6*n());c(w,j+W*2.4,ne,ne*(n()*1.9-.96),ne*(U?.43:.24),U,n,O)}}function f(w,E,D,U,O=0){const j=r.idx.length,W=s.idx.length;for(let ne=0;ne<U*(.55+t*.45);ne++){const ce=ne*2.4,oe=D*Math.sqrt(n()),_=w.clone().add(new $(Math.cos(ce)*oe,E*(.5+n()*.51),Math.sin(ce)*oe));u(w,_,.009,.003);for(let H=1;H<=3;H++)i(w.clone().lerp(_,H/3),.089+D*.13,6);O&&n()<.23&&i(_,.048,7,O)}w.x>is-D-.12&&w.x<co[1]+D+.12&&w.z>1&&(r.idx.length=j,s.idx.length=W)}for(const[w,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=w;D<E;D+=.14)f(new $(D,Tt(D)+.05,1.31),.35+n()*.059,.137,9);for(let D=w+.51;D<E;D+=1.26+n()*.75)f(new $(D,Tt(D)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[w,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=w;D<E;D+=.26)f(new $(D,w>32?.66:Tt(w)+.26,w>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(w,E,D,U,O){const j=w.clone().add(new $(Math.cos(E)*D,D*(.31+n()),Math.sin(E)*D));if(w.x<22?(U===3&&(j.y+=.76*D),j.z=Math.max(-1.24,Math.min(j.y<2.98?-.99:.72,j.z))):j.z=Math.max(-3.19,Math.min(-2.28,j.z)),O>.035){const W=w.clone().lerp(j,.43);W.y-=.09*D,W.x+=.11*D*Math.sin(E),u(w,W,O,O*.83),u(W,j,O*.83,O*.64)}else u(w,j,O,O*.64);if(U)for(let W=0;W<3;W++)h(j,E+W*2.1+n(),D*.66,U-1,O*.56);else{const W=w.x<22?.315:.263;for(let ne=0;ne<4;ne++)i(w.clone().lerp(j,.25*(ne+1)),W,9)}}const m=new $(31.47,.82,-3.05),d=e(o.pot);for(let w=0;w<20;w++){const E=(D,U,O)=>[m.x+Math.cos(D*Math.PI/10)*U,O,m.z+Math.sin(D*Math.PI/10)*U];d.quad(E(w,.18,.82),E(w,.265,1.24),E(w+1,.265,1.24),E(w+1,.18,.82)),d.quad(E(w,.27,1.19),E(w,.27,1.26),E(w+1,.27,1.26),E(w+1,.27,1.19)),e(o.soil).quad(E(w,0,1.24),E(w+1,.27,1.24),E(w+1,.27,1.24),E(w,.27,1.24))}const p=new $(31.31,2.14,-2.91);u(m,p,.042);for(let w=0;w<8;w++)h(p,w*2.4,.23+.03*w,1,.018);f(new $(31.47,1.21,-3.05),.32,.21,14);const v=new $(17.34,.87,-1.31),y=new $(17.04,2.73,-1.03),x=new $(17.37,1.63,-1.26),g=[[v,.135],[v.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(y,.22),.099],[y,.078]];for(let w=0;w<12;w++){let E=function(D,U){const[O,j]=g[D],W=U*Math.PI/6;return l(O.clone().add(new $(Math.cos(W)*j,0,Math.sin(W)*j)))};for(let D=1;D<g.length;D++)r.quad(E(D-1,w),E(D,w),E(D,w+1),E(D-1,w+1));r.quad(l(y),E(4,w+1),E(4,w+1),E(4,w))}for(const w of[-1,1]){const E=x.clone().lerp(y,w<0?.39:.68),D=E.clone().add(new $(w*.24,.32,.055)),U=D.clone().add(new $(w*.46,.43,.19));u(E,D,.069,.054),u(D,U,.057,.039),h(U,w<0?2.7:.31,.58,2,.039)}for(let w=0;w<12;w++)h(y,w*2.4,.32+n()*.2,2,.028);for(let w=0;w<6;w++)h(y,w*1.04,.73+n()*.36,3,.081);for(let w=0;w<5;w++){const E=new $(8.97+n()*.77,.83,-2.98+n()*.5),D=E.clone().add(new $(n()*.48-.24,1.1+n(),n()*.54-.27));u(E,D,.094,.063);for(let U=0;U<9;U++){const O=.5+w*.82+U*Math.PI+.24*n(),j=D.clone().add(new $(Math.cos(O)*n()*.83,.32+n()*.76,Math.sin(O)*n()*.87));u(D,j,.03,.015);const W=.29+n()*.73,ne=.53+n()*.91,ce=.213+n()*.14;s.seed=.18+n()*.77;const oe=Math.cos(O),_=Math.sin(O);for(const H of[-1,1]){let ee=j,te=j.clone().add(new $(_*.005*H,0,-oe*.005*H));for(let Ge=1;Ge<=9;Ge++){const Re=Ge/9,ot=ce*Math.pow(Math.sin(Math.PI*Re),.56),ft=.24*Math.sin(Re*Math.PI),St=j.clone().add(new $(oe*W*Re,ne*Re+ft,_*W*Re)),_t=St.clone().add(new $(_*ot*H,-ot*(.35+.27*Math.sin(Re*11+w)),-oe*ot*H)),It=(Ge-1)/9;if(Ge===1||Ge===9||(U+3*w+Ge*2+H)%13!==0)s.quadUV(l(ee),l(St),l(_t),l(te),[.5,It],[.5,Re],[.5+.5*H,Re],[.5+.5*H,It]);else{const zt=te.clone().lerp(_t,.8);s.quadUV(l(ee),l(St),l(zt),l(te),[.5,It],[.5,Re],[.5+.5*H,Re],[.5+.5*H,It])}ee=St,te=_t}}}}const S=Ye(2706);function k(w){let E=w;const D=3+Math.floor(S()*5);for(let U=0;U<D;U++){const O=E.clone().add(new $(S()*.13-.065,-.108,-.027));u(E,O,.008,.006);for(let j=0;j<6;j++){const W=.086+S()*.105;c(O,j*2.4+U,W,W*(S()-.72),W*.32,0,S)}E=O}}function P(w,E,D,U,O=1){const j=(ne,ce,oe,_=0)=>i(ne,ce,oe,_,O),W=w.clone().lerp(E,.68);w.x>33&&W.set(34.25,2.98,-2.12),W.x-=.16,u(w,W,.032),u(W,E,.024);for(let ne=0;ne<6;ne++){const ce=.28+.12*ne,oe=w.clone().lerp(W,ce),_=ne%2?1:-1,H=oe.clone().add(new $((.09+n()*.21)*_,.21+n()*.19,(w.z>0?-.06:.06)*O));for(let ee=1;ee<=3;ee++){const te=oe.clone().lerp(H,ee/4),Ge=te.clone().add(new $(_*(.06+.17*n()),n()*.29-.095,(w.z>0?-1:1)*.085*O));u(te,Ge,.005,.002),j(Ge,.165,6),U&&ne>2&&n()<.42&&j(Ge,.065,6,U)}u(oe,H,.009),j(H,.177,9),j(oe,.126,6)}for(const ne of[-1,1]){let ce=E;for(let oe=1;oe<=12;oe++){const _=E.clone().addScaledVector(D,oe*ne/12);_.y+=.13*Math.sin(oe*.75)+.16*Math.sin(oe*.49+w.x)-.095*n(),u(ce,_,.014),_.z>3&&_.x>7.45&&_.x<14.2&&oe%2===0&&k(_);for(let H=0;H<6;H++){const ee=_.clone().add(new $(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*O));u(_,ee,.004),j(ee,.194,8),j(_.clone().lerp(ee,.49),.154,5),U&&n()<.71&&j(ee,.099,9,U)}ce=_}}}for(const[w,E,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new $(w,Tt(w),E),new $(w,Tt(w)+2.06,E-.04),new $(w===16.63?1.34:w===22?1.02:1.81,0,0),D);P(new $(27.6,.94,.94),new $(27.6,2.78,.935),new $(.78,0,0),1,.165),P(new $(28.87,.86,-1.22),new $(28.68,3.68,-1.19),new $(1.49,0,0),1),P(new $(33.73,.66,-2.05),new $(34.33,3.38,-.89),new $(0,0,1.32),1),P(new $(11.27,.77,-5.43),new $(11.24,2.67,-4.58),new $(0,0,1.68),1),P(new $(24.05,.63,1.69),new $(24.09,2.74,2.16),new $(0,0,.94),1);for(let w=32.2;w<34.1;w+=.13){const E=new $(w,.68,-2.03);for(let D=0;D<13;D++)c(E,D*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let w=16.58;w<20.63;w+=.3){const E=new $(w,Tt(16.3)+.295,-1.13);for(let D=0;D<9;D++)c(E,D*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const w of[18.52,20.86]){const E=new $(w,.65,4.1);u(E,E.clone().addScaledVector(a,2.54),.048);for(let D=0;D<10;D++)f(E.clone().addScaledVector(a,.236*D),.36,D>7?.12:.23,13)}const z=new $(17.86,3.17,3.82);u(new $(18,.65,3.82),z,.103,.082);for(let w=0;w<14;w++){const E=w*2.4,D=Math.cos(E),U=Math.sin(E);let O=z;for(let j=1;j<=17;j++){const W=j/17,ne=z.clone().add(new $(D*W*1.43,2.37*W-(1.1+w*.128)*W*W,U*W*1.43));u(O,ne,.013*(1-W*.8));for(const ce of[-1,1])c(ne,E+ce*1.24,.38*Math.sin(Math.PI*W)+.04,-.215*W,.032);O=ne}}for(const w of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new $(w,Tt(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const w of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new $(w,Tt(w)+.05,1.47+E*.125),.25+n()*.13,.092,7)}const Wi=`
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
`,[Li,Ls]=as,ji=`
  vec2 offsetMP=wp.xz-vec2(${Me(go.ox)},${Me(go.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Me(go.ax)},${Me(go.az)})),
               dot(offsetMP,vec2(${Me(go.cx)},${Me(go.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Me(ts.paving.along[0])} && mp.x<${Me(as[0].a)} &&
       mp.y>=${Me(ts.paving.across[0])} && mp.y<=${Me(ts.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${as.map(({a:e,b:o,l:t,r:n,t:s,s:r})=>`
    if(mp.x>=${Me(e)} && mp.x<${Me(o)}) bounds=mix(vec2(${Me(t)},${Me(s)}),vec2(${Me(n)},${Me(r)}),(mp.x-${Me(e)})/${Me(o-e)});`).join("")}
    bool apron=mp.x>=${Me(Sa.along[0])} && mp.x<${Me(Sa.along[1])} && mp.y<${Me(Sa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Me(Fa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Me(Ls.a)} && mp.x<${Me(Ls.b)})
        right=mix(${Me(Li.s)},right,smoothstep(${Me(Ls.a)},${Me(Ls.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Me(Fa.columns)}*pitch/(right-bounds.x),mp.x-${Me(as[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Fi=new v0(Ae.ox,Ae.oz,Ae.ax,Ae.az),x1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Rn(e=new je(1,1,1),o="stucco"){return it({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Fi},uStains:Xe.uStains},surface:x1+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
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
  // tonal blotches: old lime coats, patched and re-washed
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float blot = fbm2(q * 0.9 + 3.7 + vPSeed * 5.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.885, 0.855) * uTint;
  base *= 0.9 + 0.16 * big;
  base = mix(base, base * vec3(0.93, 0.9, 0.84), smoothstep(0.45, 0.75, blot) * 0.7);
  base = mix(base, base * 1.04, patchy * 0.7);
  // large repainted limewash patches: whole areas re-washed at different times, with soft brushed edges
  float rp1 = fbm2(q * 0.21 + vec2(vPSeed * 23.0, 1.7));
  float rp2 = fbm2(q * 0.27 + vec2(5.3, vPSeed * 19.0));
  float fresh = smoothstep(0.5, 0.55, rp1);
  float aged = smoothstep(0.56, 0.61, rp2) * (1.0 - fresh);
  base = mix(base, base * vec3(1.07, 1.06, 1.02), fresh * 0.9);
  base = mix(base, base * vec3(0.76, 0.7, 0.58), aged * 0.9);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // rising damp: a clearly visible darker band along the bottom ~30 cm with a wavy ochre tide line, mottled inside,
  // and a dark splash band right at the floor
  float footN = fbm2(vec2(q.x * 1.6, 0.0) + 9.0);
  float tideY = 0.22 + 0.1 * footN + 0.025 * sin(q.x * 3.7);
  float tw = max(fw * 1.5, 0.012);
  float foot = 1.0 - smoothstep(tideY - tw, tideY + tw, yf);
  float tide = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY))) * 0.7;
  if(westWall){ foot*=.15; tide*=.12; }
  // IMG_2197/2799. The solid wall opposite Elena has no sills. Its
  // repaired face spans ws 55.19–60.29. Feather onto both neighbours
  // while leaving the backing building and reverse face untouched.
  float southBed = vert * (1. - smoothstep(.02,.08,abs(wo-1.90)))
    * smoothstep(53.9,55.,ws) * (1. - smoothstep(60.4,61.18,ws))
    * (1. - smoothstep(1.85,1.97,wp.y));
  foot *= 1. - .68*southBed;
  tide *= 1. - .72*southBed;
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.36, 0.3, 0.22) * footMott, foot * vert);
  base = mix(base, vec3(0.4, 0.3, 0.18), tide * 0.7 * vert);
  // a pale salt bloom just above the tide line: the contrast that makes the damp band read at a distance
  float salt = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY - 0.045))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 6.0, 1.0)));
  base = mix(base, vec3(0.96, 0.95, 0.91) * uTint, salt * (westWall?.09:.45) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.12, yf)) * vert;
  base = mix(base, base * vec3(0.55, 0.5, 0.43), splash * (westWall?.27:.7));
  // water-stain streaks running down from window sills and wall postboxes
  float stain = 0.0;
  if (vert > 0.5) {
    for (int i = 0; i < 24; i++) {
      vec4 st = uStains[i];
      if (st.w <= 0.0) continue;
      float dxz = length(wp.xz - st.xy);
      float below = st.z - wp.y;
      if (dxz > st.w + 0.35 || below < -0.02 || below > 1.6) continue;
      float across = 1.0 - smoothstep(st.w * 0.85, st.w + 0.16, dxz);
      float runs = smoothstep(0.25, 0.6, vnoise2(vec2(q.x * 10.0, st.x * 3.1))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 40.0, q.y * 2.0)));
      runs = 0.4 + 0.6 * runs;
      float len = 0.75 + 1.0 * vnoise2(vec2(q.x * 7.0, st.z + 4.0));
      float fade = 1.0 - smoothstep(0.0, len, below);
      float head = (1.0 - smoothstep(0.0, 0.16, below)) * 0.6;
      stain = max(stain, (runs * fade + head) * across);
    }
    stain = clamp(stain, 0.0, 1.0);
    // rust-brown under iron (fixings, brackets, postbox), grey-ochre further down
    base = mix(base, base * mix(vec3(0.34, 0.26, 0.18), vec3(0.42, 0.24, 0.12), 0.5), stain);
  }
  // drip stains: vertical ochre-grey runs below the window sills and from the copings
  float col = vnoise2(vec2(q.x * 7.0, vPSeed * 13.0));
  float run = smoothstep(0.55, 0.82, col) * (0.4 + 0.6 * vnoise2(vec2(q.x * 3.0, q.y * 0.4 + 1.0)));
  float sill1 = (1.0 - smoothstep(0.0, 0.9, 0.82 - yf)) * step(yf, 0.82);
  float sill2 = (1.0 - smoothstep(0.0, 1.4, 3.5 - yf)) * step(yf, 3.5) * step(1.8, yf);
  float drip = run * max(sill1, sill2) * vert;
  // W1: no hard-edged generic sill marks across a solid patio wall.
  if(westWall) {
    float fromCap=(ws<15.42?2.49:6.26)-wp.y;
    drip=run*(1.-smoothstep(0.,.62,fromCap))*.46*vert;
    if(ws<15.42) base*=1.-.21*exp(-abs(fromCap)*8.);
  }
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  if(!westWall) drip = max(drip, topRun * vert);
  // Provisional short rain traces under the 1.85 m coping. World
  // coordinates keep the runoff continuous across the mesh joints.
  if (southBed > 0.) {
    float streak = vnoise2(vec2(ws * 6., 3.));
    float rain = .32 * smoothstep(.4,.85,streak)
      * (1. - smoothstep(0.,.18 + .36*streak,1.85-wp.y));
    drip = mix(drip,rain,southBed);
  }
  // IMG_2197/2799. Behind the planted wall two recessed faces have
  // separate sills. Use their mesh centres and slopes in the west frame.
  if (ws>54.4 && ws<61.35 && yf>1.85 && yf<3.65 && dot(wn.xz,vec2(westDir.y,-westDir.x))>.98) {
    bool nearBay=wo<5.65;
    float dx=ws-(nearBay ? 55.796 : 60.131);
    float plane=nearBay ? 5.4042-.0063*dx : 5.9044+.0151*dx;
    float backing=(1.-smoothstep(.01,.04,abs(wo-plane)))
      * smoothstep(54.4,55.1,ws)*(1.-smoothstep(60.65,61.35,ws))
      * smoothstep(1.85,2.1,yf)*(1.-smoothstep(3.51,3.65,yf));
    // Provisional faint runoff under the 1 m ledges only, strongest
    // near their ends. Keep the blank plaster between openings clear.
    float below=3.44-wp.y;
    float edge=1.-smoothstep(.01,.095,abs(abs(dx)-.44));
    float trace=.10*edge*smoothstep(0.,.025,below)
      * (1.-smoothstep(.025,.12+.28*mid,below))*(1.-stain);
    drip=mix(drip,trace,backing);
  }
  base = mix(base, base * vec3(0.5, 0.43, 0.32), drip * 0.95);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
  if(westWall) flake*=.27;
  base = mix(base, vec3(0.66, 0.62, 0.55) * uTint, flake * 0.85);
  float grime = smoothstep(0.7, 0.95, vnoise2(vec2(q.x * 2.2, q.y * 0.18) + 4.0)) * smoothstep(0.6, 3.0, yf) * vert;
  base = mix(base, base * vec3(0.8, 0.76, 0.68), grime * 0.5);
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
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035 - flake * 0.004 - foot * 0.002 * fine * rFine;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}function Ni(){const{risers:e,stepAcross:o}=l0.level;return it({key:"painted",surface:x1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${Me(Ae.ax)},${Me(Ae.az)});
  vec2 rel = wp.xz - vec2(${Me(Ae.ox)},${Me(Ae.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Me(e[1]-e[0])};
  float rise = ${Me(ke/e.length)};
  float indexStep = floor((along - ${Me(e[0])}) / pitch + .5);
  float lip = along - (${Me(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Me(e.length)}
      && across > ${Me(o[0])} && across < ${Me(o[1])}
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
  // IMG_2196 and 2287. Only the low vertical returns between the two
  // planted beds. Use the existing limewash grain to break the tide line.
  if (wp.y < .451 && abs(wn.y) < .1 && abs(wp.x+153.675) < 2.2) {
    vec2 entry = wp.xz-vec2(-153.675,55.486);
    vec2 run = vec2(-.85866534,.51253667);
    float a = dot(entry,run);
    float depth = dot(entry,vec2(-run.y,run.x));
    if (a > -1.36 && a < 1.581 && depth > -1.121 && depth < -.379) {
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
  }
  return s;
}`})}const b1=`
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
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  float wear=fbm2(local*9.);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
`;function Vi(e){return it({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:u1()}},surface:b1+o1+vr+`
uniform vec4 uLaneA[${Bt.segments}]; uniform vec4 uLaneB[${Bt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Bt.rectangles}]; uniform vec4 uRectB[${Bt.rectangles}]; uniform vec4 uRectC[${Bt.rectangles}];
uniform vec4 uMatA[${Bt.mats}];
${f1}
uniform vec4 uDeck;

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
  for (int i = 0; i < ${Bt.segments}; i++) {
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
  for (int i = 0; i < ${Bt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Me(Ae.ox)},${Me(Ae.oz)})) < 0.01;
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
  if (plan.g > 0.5) kind = 3.0;
  vec2 riseStart = p-uCervantesRise.xy;
  vec2 uphill = normalize(uCervantesRise.zw-uCervantesRise.xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  // Take derivatives before the paving material branches.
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
    kind=eva.x<${Me(xt.ramp.end)} && eva.y>=${Me(xt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Me(xt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Me(M0.miguelInset)};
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
    float pitch = upperEva ? ${Me(xt.ramp.pitch)} : 0.42;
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
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      fired*=1.-.56*stain-.19*rim;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      c=mix(c,mix(fired,joint,mortar),laneFinish);
      rough=mix(rough,mix(.83-.19*stain,.98,mortar),laneFinish);
      float relief=.00076*grain-.0006*pitting-.0012*rim-.0024*mortar;
      h=mix(h,relief*resolved(.033),laneFinish);
    }
    if(localFinish>0.) {
      float jr,jh;
      vec3 jc=junctionClay(tileP-seedOffset,pitch,jr,jh);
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
      bool ramp=w1.x<${Me(M0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Me(M0.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    rough = mix(rough - 0.08,0.94,border);
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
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
      float seam=(1.-smoothstep(.001,.004,abs(fract(verge.y/.465)-.5)*.465))*bars;
      // Provisional dark, weathered iron. Keep the polished edges subdued.
      // IMG_2342 suggests brown oxidation on the resolved ribs.
      vec3 iron=mix(vec3(.098,.077,.064),vec3(.142,.085,.054),bars)*(.73+.45*grit+.48*rim)*(1.-.94*slot)*(1.-.8*seam);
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
  } else if (kind > 4.5) {
    c = brokenStone(p, g_fw, rough, h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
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
  for (int i = 0; i < ${Bt.mats}; i++) {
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
  ${Wi}
  ${ji}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Ui(e="terracotta"){return it({key:e,surface:b1+`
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
}`})}function $i(){return it({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Bi(){return it({key:"roof",surface:`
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
}`})}function js(e=new je(.28,.14,.07),o="timber"){return it({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${Me(ke+B0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ya(e,o){return it({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Hi(){return it({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Oi(){const e=it({key:"awning",surface:`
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
}`});return e.side=U0,e}function Ta(e="leaves",o=.55){const t=it({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  ${e==="fronds"?`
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
}`});return t.side=U0,t}function sa(e=new je(.2,.15,.11),o="bark"){return it({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Yi(){return it({key:"pot",surface:`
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
}`})}function aa(e=null,o=new je(.78,.78,.74),t="ceramic"){return it({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Xi(){return it({key:"coping",surface:`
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
}`})}function Ki(){return it({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Zi(){return it({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ji(){return it({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Qi({centre:e,depths:o,steps:t}){return it({key:"water",uniforms:{uBasin:{value:new v0(...e,...o)},uFlight:{value:t?new v0(...t.start,...t.forward):new v0},uBend:{value:new $(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function ec(){return it({key:"pooltile",physical:!0,surface:`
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
}`})}function _n(e=6){return it({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function tc(){const e=it({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=U0,e}function $o(e,o){return it({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function oc(){return it({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Me(Ae.ox)},${Me(Ae.oz)});
  vec2 axis = vec2(${Me(Ae.ax)},${Me(Ae.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Me(cs.find(e=>e.side>0).bays[1])}
                          : ${Me(cs.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Me(Ve+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Me(ke+B0+.019)}) < .002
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
}`})}function sc(){return it({key:"soilmound",surface:`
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
}`})}function ac(e,o,t){const n=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),oa(o(n),Array.from({length:25},(i,f)=>{const h=-5.22+f*.052,m=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,m,h],[11.36,m,h],[11.36,2.69,h]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(n,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(n,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,f,h,m,d,p,v){const y=i-h/2,x=i+h/2,g=(P,z,w,E,D,U,O)=>t(P,z,w,f+(p>0?E:-D),f+(p>0?D:-E),m+U,m+O),S=v==="gate";S||g(e.glass,y,x,0,.035,0,d);for(const P of[y-.06,x])g(n,P,P+.06,-.012,S?.11:.122,-.04,d+.065);if(g(n,y-.09,x+.09,0,.11,d,d+.085),g(e.terracotta,y-.08,x+.08,0,.14,-.04,0),v==="grille"){for(let P=y;P<=x;P+=.106)g(s,P,P+.016,.118,.134,0,d);for(const P of[0,.19,d*.53,d-.18,d-.025])g(s,y,x,.104,.126,P,P+.024);for(const P of[y,x-.032])g(s,P,P+.032,.035,.14,0,d);g(r,i-.024,i+.024,.034,.06,0,d);return}const k=Math.ceil(h/.088);for(let P=0;P<k;P++){const z=y+P*h/k;g(P%5===1?e.timberBench:r,z,z+h/k-.003,.034,.063,.01,d)}for(const P of[y,i-.024,x-.048])g(r,P,P+.048,.06,.081,0,d);if(S){for(const P of[.01,d-.13])g(r,y,x,.064,.085,P,P+.112);g(e.brass,x-.14,x-.084,.064,.108,.89,1.04),g(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let P=.07;P<d-.06;P+=.06)g(r,y+.04,x-.04,.061,.09,P,P+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,f,h,1.58,1.55,1,"grille");for(const[i,f,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,f,h,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,i,f,h-.22,h+.108,6.18,6.36),t(n,i,f,h-.16,h+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(n,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(n,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}oa(o(n),Array.from({length:43},(i,f)=>{const h=Math.cos(Math.PI*(1-f/42)),m=30.845+1.155*h,d=3.12-.63*(1-Math.sqrt(1-h*h));return[[m,d,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,d,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(n,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,i,f,.947,1.08,.41,.91),t(n,i,f,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(s,i,i+.02,f,f+.02,2.58,2.89);const l=Ya(new je(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const u=_i();u.name="cast-lid";const c=o(u);for(let i=0;i<48;i++){let f=function(d,p){const v=29.99+Math.cos(d)*.192;return[v,Tt(v)+p,-.63+Math.sin(d)*.192]};const h=i*Math.PI/24,m=(i+1)*Math.PI/24;for(const d of[1,-1]){const p=d>0?.004:-.01,v=[0,d,0],y=c.vertex([29.99,Tt(29.99)+p,-.63],v,0,0),x=g=>c.vertex(f(g,p),v,.192*Math.cos(g),.192*Math.sin(g));c.tri(y,x(d>0?m:h),x(d>0?h:m))}c.quad(f(h,-.01),f(h,.004),f(m,.004),f(m,-.01))}for(const[i,f,h]of[[0,9.79,-1.06],[0,is,1.06],[co[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=i;m<f;m+=.54){const d=Math.min(f,m+.54);t(n,m,d,h-.06,h+.06,.21,Tt(m)+.114),t(n,m,d,h-.049,h+.049,Tt(m)+.112,Tt(m)+.124)}for(const i of[.45,26.08]){const f=Tt(i);for(let h=0;h<57;h++)t(l,i-.055,i+.055,-1+h*.035,-.982+h*.035,f-.004,f+.007);for(const h of[i-.066,i+.055])t(l,h,h+.011,-1,1,f-.008,f+.008)}for(const[i,f,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=Tt(i)+(i<4?.075:.007);t(l,i-h/2,i+h/2,f-h*.42,f+h*.42,m-.03,m),t(l,i-h*.46,i+h*.46,f-h*.38,f+h*.38,m,m+.004);for(let d=-5;d<=5;d++){const p=i+d*h*.075;t(l,p-.004,p+.004,f-h*.34,f+h*.34,m+.004,m+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=Tt(i),m=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,h,h+m),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,h+m-.16,h+m+.042),t(s,i-.133,i+.133,f-.133,f+.133,h+m+.04,h+m+.086),m>1){for(let d=0;d<9;d++){const p=.18-.017*d;t(s,i-p,i+p,f-p,f+p,h+m+.086+d*.02,h+m+.106+d*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,h+2.28,h+2.39)}}}const y1=()=>it({key:"eva-pressed-clay",surface:mr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Me(xt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Me(xt.face.porch)};
  bool tread=face==${Me(xt.face.tread)};
  float approach=smoothstep(${Me(xt.blendStart)},${Me(xt.end)},uv.x);
  float pitch=(porch||tread)?${Me(xt.porch.pitch)}:${Me(xt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Me(xt.porch.halfJoint)}:mix(${Me(xt.clay.halfJoint)},${Me(xt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Me(xt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),M1=()=>it({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  float dirt=(1.-smoothstep(.01,.22+drag*.19,y))*step(abs(n.y),.6);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.albedo*=1.-dirt*(.15+drag*.24);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),S1=()=>it({key:"eva-earth",surface:`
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
}`});function nc(e,o=1,t=!0){const n=new D0;n.name="W2",n.position.set(e0.ox,0,e0.oz),n.rotation.y=Math.atan2(-e0.az,e0.ax);const s=y1(),r=M1(),a=S1(),l=new Map;function u(z){return l.has(z)||l.set(z,new et),l.get(z)}function c(z,w,E,D,U,O,j){u(z).box(w,O,D,E,j,U)}function i(z,w,E,D,U,O=0,j=!1){const W=[w,...ws.filter(ce=>ce>w&&ce<E),E];function ne(ce,oe){return[ce,Tt(ce)+O,oe+(j?P0(ce):0)]}for(let ce=1;ce<W.length;ce++){const oe=W[ce-1],_=W[ce];u(z).quadUV(ne(oe,D),ne(oe,U),ne(_,U),ne(_,D),[oe,D],[oe,U],[_,U],[_,D])}}let f=0;for(const z of xt.drains)i(s,f,z-xt.drainHalfWidth,-1,1),i(e.ironBlack,z-xt.drainHalfWidth,z+xt.drainHalfWidth,-1,1),f=z+xt.drainHalfWidth;i(s,f,Zt,-1,1,0,!0);const h=z=>{const[w,E]=Qe(e0,...B(T0,xt.ramp.end,-z));return[w,.5,E]};u(s).quadUV([Zt,Tt(Zt),P0(Zt)-1],[Zt,Tt(Zt),P0(Zt)+1],h(1.05),h(-1.05),[Zt,-1],[Zt,1],[Zt+xt.gate-xt.ramp.end,1.05],[Zt+xt.gate-xt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,w,E]of[[0,is,3.6],[co[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,z,w,1,E,.06);for(const[z,w,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,z,w,1,E);for(const D of[z-.11,w])c(r,D,D+.11,1.1,E,.25,Tt(D)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Tt(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function m(z,w,E,D,U=2){c(r,z,w,E,D,0,Tt((z+w)/2)+U)}m(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])m(z,z+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,w]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,z,w,-1.5,-1,0,Tt(z)+.29);const D=Tt(z)+.29;c(a,z+.066,w-.066,-1.5+.01,-1.078,D,D+.022),c(r,z,w,-1.078,-.992,D,D+.067);for(const U of[z,w-.066])c(r,U,U+.066,-1.5,-1.078,D,D+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function d(z,w,E,D,U,O,j=xt.face.tread){const W=u(e.terracotta),ne=[[z,O,E],[z,O,D],[w,O,D],[w,O,E]],ce=ne.map(([_,,H])=>[_,U,H]);W.quad(ce[3],ce[2],ce[1],ce[0]);for(let _=0;_<4;_++){const H=(_+1)%4;W.quad(ce[_],ce[H],ne[H],ne[_])}const oe=u(s);oe.seed=j,oe.quadUV([z,O,E],[z,O,D],[w,O,D],[w,O,E],[z,E],[z,D],[w,D],[w,E]),oe.seed=xt.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,xt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const p=(z,w)=>[z,Tt(z)+w,P0(z)-1],v=(z,w)=>[[30.82,w,-1.8],p(30.82,z),p(32,z),[32,w,-1.8]];W0(u(e.painted),v(0,.805),0,.32);const y=Ri();y.name="porch-mat",W0(u(y),v(.015,.82),.015);for(const[z,w,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const D=(O,j)=>[O,Tt(O),j],U=O=>P0(O)-1;u(s).quadUV(D(z,E),D(z,U(z)),D(w,U(w)),D(w,E),[z,E-P0(z)],[z,-1],[w,-1],[w,E-P0(w)])}function x(z,w,E,D,U,O){const j=(W,ne)=>[W,Tt(W)+U,ne];W0(u(O),[j(z,D),j(z,P0(z)-1-E),j(w,P0(w)-1-E),j(w,D)],0,.25)}const g=34.18,S=(z,w)=>[z,Tt(z)+.19,w];x(32.08,g-.08,0,-2.27,.17,r),W0(u(a),[S(32.08,-2.27),S(32.08,P0(32.08)-1.081),S(g-.08,P0(g-.08)-1.081),S(g-.08,-2.27)],.02);for(const z of[32,g-.08])x(z,z+.08,0,-2.27,.24,r);const k=(z,w)=>[z,Tt(z)+.24,P0(z)-1-w];W0(u(r),[k(32.08,.081),k(32.08,0),k(g-.08,0),k(g-.08,.081)],.07),x(g,Zt,0,-1.96,.17,r),m(34.18,Zt,-2.32,-1.91,2.27);const P=Zt-32.94;u(r).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),i(s,29.5,Zt,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),oa(u(e.painted),Array.from({length:31},(z,w)=>{const E=24.82+w*.047,D=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,D,.98],[E,D,1.32],[E,2.66,1.32]]}));for(const z of[24.9,26.02])c(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,w]of[[24.24,24.9],[26.13,28.42]])c(r,z,w,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),ac(e,u,c),t&&w1(u,e,o);for(const[z,w]of l){const E=new at(w.build(),z);E.name=z===s?"W2-clay":z===r?"W2-lime":z===a?"W2-earth":"W2-"+(Object.keys(e).find(D=>e[D]===z)??(z.name||"leaves")),E.castShadow=E.receiveShadow=!0,n.add(E)}return n}function rc(e,o){const t=new D0;t.name="W2-planting",t.position.set(e0.ox,0,e0.oz),t.rotation.y=Math.atan2(-e0.az,e0.ax);const n=new Map;w1(a=>(n.has(a)||n.set(a,new et),n.get(a)),e,o);const s=new Set(Object.values(e)),r=Array.from(n,([a,l])=>{const u=new at(l.build(),a);return u.name="W2-"+(Object.keys(e).find(c=>e[c]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const a of r)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},t}function Da(e,o,t,n,s,r=s*.86){const[a,l]=B(o,t,n);return{id:e,x:a,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:Fs,across:Ns}=l0.pebbleMat,z1={id:"B0",lanes:_0,rectangles:p0,mats:[Da("walkway",Ae,(Fs[0]+Fs[1])/2,(Ns[0]+Ns[1])/2,(Fs[1]-Fs[0])/2,(Ns[1]-Ns[0])/2),Da("inner",Vt,4.85,0,.76),Da("miguel",Yt,4.9,0,.8)]};function Ca(e){return{value:new v0(e.ox,e.oz,e.ax,e.az)}}function ic(e){const o=oi(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ca(T0),uSouth:Ca(R0),uGateway:Ca(Qt),uDeck:{value:new v0(st.x0,st.x1,st.z0,st.z1)}}}function qo(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function k1(e){return qo(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const po={cervantes:rn(0),west:g0(2,0),eva:J0(0),east:J0(Zt),south:no(0,0),alberto:g0(Qo,0)},jo=[{id:"B0",bounds:xs,joins:["cervantes","east","south","alberto"],surface:z1},{id:"E1",bounds:qo([po.alberto,g0(pa,0)],6),joins:["alberto"]},{id:"W1",bounds:qo([po.west,po.cervantes,g0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:qo([Lo(-2,-2),Lo(-2,10.5),Lo(53,-2),Lo(53,10.5),po.west,po.eva],3),joins:["west","eva"]},{id:"W2",bounds:qo([po.eva,po.east],4),joins:["eva","east"]},{id:"MP2",bounds:qo(as.flatMap(({a:e,b:o,l:t,r:n,t:s,s:r})=>[no(e,t),no(e,s),no(o,n),no(o,r)]),4),joins:["south"]}],ys=k1(jo.map(e=>e.bounds)),cc={x0:-245,x1:-75,z0:-35,z1:135},P1=k1([cc,Ir,qo([[ys.x0,ys.z0],[ys.x1,ys.z1]],12)]),lc=jo.flatMap(e=>e.surface?[e.surface]:[]);function hc(e,o,t){const n=[{id:"W1",build:()=>xi(o,t)},{id:"W2",build:()=>rc(o,t)}],s=new Set(jo.map(a=>a.id));if(s.size!==jo.length)throw Error("Duplicate section ID");for(const[a,[l,u]]of Object.entries(po)){const c=jo.filter(i=>i.joins.includes(a));if(c.length!==2||c.some(({bounds:i})=>l<i.x0||l>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:l})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const u=jo.find(h=>h.id===a).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(h,m,d){const p=Math.hypot(Math.max(0,u.x0-h,h-u.x1),Math.max(0,u.z0-m,m-u.z1));if(!c&&p<=26)c=l(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&p>(d?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(a,l,u=!1){let c=!1;for(const i of r)i.update(a,l,u)&&(c=!0);return c},dispose(){for(const a of r)a.release()}}}function fc(){const e=vn.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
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
float getShadowOrig(`;vn.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function uc(e,o,t,n){const s=n??ys,r=n??P1,a=new $((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const l=a.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(l),u.lookAt(a),u.updateMatrixWorld(!0);const c=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=n?[n]:jo.map(E=>E.bounds);let f=1/0,h=-1/0,m=1/0,d=-1/0;const p=new $;for(const E of i)for(const D of[E.x0-3,E.x1+3])for(const U of[E.z0-3,E.z1+3])for(const O of[n?-4:-.5,8])p.set(D,O,U).applyMatrix4(c),f=Math.min(f,p.x),h=Math.max(h,p.x),m=Math.min(m,p.y),d=Math.max(d,p.y);let v=1/0,y=-1/0;for(const E of[r.x0,r.x1])for(const D of[r.z0,r.z1])for(const U of[n?-4:-1,14])p.set(E,U,D).applyMatrix4(c),v=Math.min(v,-p.z),y=Math.max(y,-p.z);u.left=f,u.right=h,u.bottom=m,u.top=d,u.near=Math.max(.5,v-5),u.far=y+5,u.updateProjectionMatrix();const x=h-f,g=d-m,S=t/Math.max(x,g),k=Math.min(t,Math.max(256,Math.ceil(x*S/64)*64)),P=Math.min(t,Math.max(256,Math.ceil(g*S/64)*64));e.shadow.mapSize.set(k,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=u.far-u.near,w=Math.max(x,g)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=w*2.6,e.shadow.radius=1,Xe.uPcss.value.set(z,w,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:w}}const Wn="villacana-pilot-settings-v2";class Ln{constructor(o={}){ue(this,"value");ue(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Wn)??"{}")}catch{}this.value={...kn,...t,...o},this.value.quality in Wo||(this.value.quality=kn.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Wn,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function dc(){const{scene:e}=await new _1().loadAsync(Q1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(yo.x,yo.soil-.012,yo.z),e.rotation.y=yo.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof at))return;const t=o.material,n=t.name==="banana-leaf";o.material=it({key:t.name,params:{side:U0,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}const Ms=29.04,No=Dt(h0.lane.to,[h0.lane.to[0]-h0.lane.from[0],h0.lane.to[1]-h0.lane.from[1]]),A1=.0101,$0=.742,pc=(e,o)=>B(No,-e+A1*o,o);function mc(e,o){if(Math.abs(e-No.ox)>2.1||Math.abs(o-No.oz)>2.1)return!1;const[t,n]=Qe(No,e,o),s=-t+A1*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function vc(e){const o=(t,n,s,r)=>{const a=r.map(([l,u])=>pc(l,n*u));n<0&&a.reverse(),t.horizontal(a,s);for(let l=0;l<a.length;l++){const[u,c]=a[l],[i,f]=a[(l+1)%a.length];t.quad([u,-.012,c],[i,-.012,f],[i,s,f],[u,s,c])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,r=n?7.34:1.81,a=$0,l=.886,u=l-.006;o(e.painted,t,n?.5:.208,[[a,a],[s,a],[s,l],[l,l],[l,r],[a,r]]),n?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):o(e.coir,t,.138,[[u,u],[s,u],[s,r],[u,r]])}}function gc(e){const[,o,t]=_0.find(l=>l.id==="cervantes").pts,n=Dt(o,[t[0]-o[0],t[1]-o[1]]),s=(l,u,c,i,f,h,m)=>{const[d,p,v,y]=qt(n,u,c,-f,-i),x=([g,S],k)=>[g,k,S];l.quad(x(y,h),x(v,h),x(v,m),x(y,m)),l.quad(x(p,h),x(d,h),x(d,m),x(p,m)),l.horizontal([d,p,v,y],m)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),I0(e.painted,n,1.85,.91,5.99,-1.9,-1.87),I0(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=B(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function wc(e){const o=new et,t=(r,a,l,u,c,i)=>{const[f,h]=B(No,-(r+a)/2,(l+u)/2);o.obox(f,h,No.ax,No.az,a-r,u-l,c,i)};o.seed=-1,t(.768,1.205,-$0,$0,-.006,.0015),o.seed=0,t(.9,1.06,-$0,$0,.0015,.003),o.seed=1,t(.9,.914,-$0,$0,.003,.006),t(1.046,1.06,-$0,$0,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;t(.914,1.046,Math.max(-$0,a-.008),Math.min($0,a+.008),.003,.006)}const n=it({key:"elena-corner-drain",surface:`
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
}`}),s=new at(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function I0(e,o,t,n,s,r,a){e.horizontal(qt(o,n,s,r,a),t,!1)}function xc(e){const{from:o,to:t}=h0.lane,n=Dt(o,[t[0]-o[0],t[1]-o[1]]),s=(P,z,w,E,D,U,O)=>{const[j,W]=B(n,(z+w)/2,(E+D)/2);P.obox(j,W,n.ax,n.az,w-z,D-E,U,O)},r=(P,z,w,[E,D,U,O],[j,W,ne,ce])=>{s(P,E,D,U,O,z,w),E<j&&I0(P,n,z,E,j,U,O),W<D&&I0(P,n,z,W,D,U,O),U<ne&&I0(P,n,z,j,W,U,ne),ce<O&&I0(P,n,z,j,W,ce,O)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:l,width:u}=h0.gardenWindow,c=-1.5-u/2,i=-1.5+u/2,f=a+l;s(e.timberDark,19.675,19.715,c,i,a,f);for(let P=0;P<24;P++){const z=a+P*l/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,z,z+l/24-.007),P>0&&I0(e.timberDark,n,z,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,a-.075,a-.021),I0(e.painted,n,a-.075,19.68,19.84,c-.045,i+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let P=0;P<=6;P++){const z=c+.02+P*(u-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,a,f)}for(const P of[a+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,P,P+.023);for(const z of[c+.02,i-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,P,P+.023)}const h=B(n,18.55,1.16),m=B(n,19.55,.819),d=m[0]-h[0],p=m[1]-h[1],v=Math.hypot(d,p);e.painted.obox((h[0]+m[0])/2,(h[1]+m[1])/2,d/v,p/v,v,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),I0(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const y=(P,z,w,E,D)=>s(P,19.78-z,19.78+z,.954-E,.954+E,w,D);y(e.ironB,.081,2.04,.081,2.066),y(e.ironB,.129,2.292,.129,2.316),y(e.ironB,.032,2.36,.032,2.431);const x=(P,z,w,E,D,U)=>{const O=(j,W,ne,ce=0)=>{const oe=j%4<2?1:-1,_=(j+1)%4<2?1:-1,[H,ee]=B(n,19.78+oe*W-_*ce,.954+_*W+oe*ce);return[H,ne,ee]};for(let j=0;j<4;j++)if(P.quad(O(j,w,z),O(j+1,w,z),O(j+1,D,E),O(j,D,E)),U)for(const W of[j,j+1]){const ne=W===j?U:-U,ce=O(W,w+.002,z),oe=O(W,w+.002,z,ne),_=O(W,D+.002,E,ne),H=O(W,D+.002,E);ne>0?e.ironB.quad(ce,oe,_,H):e.ironB.quad(oe,ce,H,_)}};x(e.ceramic,2.065,.072,2.294,.112,.012),x(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+m[0])/2+.15*n.cx,(h[1]+m[1])/2+.15*n.cz,d/v,p/v,v,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=Ms,S=(P,z,w,E,D,U,O)=>s(P,g+z,g+w,E,D,U,O);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),I0(e.painted,n,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),I0(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),I0(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const P of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,P,P+.018);for(const z of[-.548,.548])S(e.ironG,z-.01,z+.01,1.615,1.932,P,P+.018)}const k=(P,z,w)=>{const[E,D]=B(n,g+P,z);return[E,w,D]};for(let P=0;P<11;P++){const z=(P-5)*.109,w=P%2===1,E=(U,O)=>{const j=w?20:1,W=(ne,ce)=>{const oe=Math.PI*(4*ne/j+ce/2+.25);return k(z+.013*Math.cos(oe),1.608+.013*Math.sin(oe),U+(O-U)*ne/j)};for(let ne=0;ne<j;ne++)for(let ce=0;ce<4;ce++)e.ironG.quad(W(ne,ce),W(ne+1,ce),W(ne+1,ce+1),W(ne,ce+1))};if(!w){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const D=(U,O,j)=>{const W=Math.PI*U/8;return k(z+(.045+O)*Math.cos(W),j,1.59+(.069+O)*Math.sin(W))};for(let U=0;U<16;U++){for(const O of[1.598,1.618]){const j=O===1.618?U:U+1,W=2*U+1-j;e.ironG.quad(D(j,.008,O),D(W,.008,O),D(W,-.008,O),D(j,-.008,O))}for(const O of[-.008,.008]){const j=O<0?U:U+1,W=2*U+1-j;e.ironG.quad(D(j,O,1.618),D(W,O,1.618),D(W,O,1.598),D(j,O,1.598))}}}vc(e),gc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function bc(e,o){const t=new et,n=(a,l,u,c,i,f)=>{const[h,m]=B(o,Ms+a,(u+c)/2);t.obox(h,m,o.ax,o.az,l,c-u,i,f)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){t.seed=0;for(const l of[a-.194,a+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,l,l+.052);const u=Ms+a;l>1.404&&I0(t,o,l,u-.172,u+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(a>0?22:0);const u=1.456+.039*l+(l>=11?.052:0),c=(f,h,m)=>{const[d,p]=B(o,Ms+a+f*.174,1.852+h);return[d,u+m,p]},i=(f,h,m,d)=>t.quad(c(1,f,h),c(-1,f,h),c(-1,m,d),c(1,m,d));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=it({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Ms};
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
}`}),r=new at(t.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function yc(e,o){const{from:t,to:n}=h0.lane,s=Dt(t,[n[0]-t[0],n[1]-t[1]]);bc(e,s),wc(e);const r=(S,k,P)=>{const[z,w]=B(s,S,k);return new $(z,P,w)},a=Ye(2461),l=new et,u=[],c=[],i=new $(0,1,0),f=(S,k,P,z)=>{const w=k.clone().sub(S).normalize(),E=new $(-s.cx,0,-s.cz).cross(w).normalize(),D=w.clone().cross(E),U=(W,ne,ce)=>{const oe=ce*Math.PI/3;return W.clone().addScaledVector(E,ne*Math.cos(oe)).addScaledVector(D,ne*Math.sin(oe)).toArray()},O=S.clone().addScaledVector(w,-P*.55),j=k.clone().addScaledVector(w,z*.55);for(let W=0;W<6;W++)l.quad(U(O,P,W),U(O,P,W+1),U(j,z,W+1),U(j,z,W))},h=(S,k)=>{f(S,k,.007,.002);for(let P=0;P<9;P++){const z=S.clone().lerp(k,.2+.1*P),w=P*2.4+a()*.5,E=new $(Math.cos(w),a()-.53,Math.sin(w)).normalize(),D=new zo().setFromUnitVectors(i,E);D.multiply(new zo().setFromAxisAngle(i,a()*Math.PI));const U=.061+.047*a();u.push(new k0().compose(z,D,new $(U,U,U))),c.push(new je(.066,.147,.031).multiplyScalar(.58+a()*.83))}},m=(S,k,P)=>{const z=new Ts(S),w=6*(S.length-1),E=z.getPoints(w),D=new $(-s.cx,0,-s.cz),U=E.map((O,j)=>{const W=z.getTangent(j/w),ne=D.clone().cross(W).normalize(),ce=W.clone().cross(ne),oe=j0.lerp(k,P,j/w)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},(_,H)=>{const ee=H*Math.PI/5+.016*j,te=oe*(1+.09*Math.cos(3*ee+.13*j));return O.clone().addScaledVector(ne,te*Math.cos(ee)).addScaledVector(ce,te*Math.sin(ee)).toArray()})});for(let O=1;O<U.length;O++){const j=U[O-1],W=U[O];for(let ne=0;ne<10;ne++)l.quad(j[ne],j[(ne+1)%10],W[(ne+1)%10],W[ne])}return E},d=r(28.33,1.875,1.015),p=m([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),d,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),v=[m([d,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),m([p[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),m([p[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),m([p[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([p[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of v)for(let k=0;k<7;k++){const P=S[Math.round((S.length-1)*(.13+.14*k))],z=new $((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);h(P,P.clone().add(z).addScaledVector(new $(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const k=18.65+.1*S,P=Math.max(1.04,1.32-.341*(k-18.55)),z=r(k,P,.15),w=r(k,P,.35+a()*.09);f(z,w,.016,.011);for(let E=0;E<11;E++){const D=E*2.4+a()*.3,U=r(k+.105*Math.cos(D),P+.15*Math.sin(D),.43+a()*.21);h(z.clone().lerp(w,.35+.065*E),U)}}const y=new V0;y.setAttribute("position",new Lt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),y.setAttribute("uv",new Lt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),y.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),y.computeVertexNormals();const x=new an(y,o.leaves,u.length);u.forEach((S,k)=>{x.setMatrixAt(k,S),x.setColorAt(k,c[k])});const g=new at(l.build(),o.bark);g.name="elena-grille-cane",x.name="elena-grille-leaves";for(const S of[g,x])S.castShadow=S.receiveShadow=!0,e.add(S)}function Mc(e,o){const t=Ye(2446),n=o(e.bark),s=o(it({key:"e1-garden",params:{side:U0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=hn(t,.65,(h,m,d,p,v)=>Rt(n,h,m,d,p,v),(h,m,d,p,v,y,x)=>{const g=new $(-Math.sin(m),0,Math.cos(m)).multiplyScalar(p*.5),S=h.clone().add(new $(Math.cos(m)*d,v-y,Math.sin(m)*d)),k=h.clone().lerp(S,.48);k.y+=y*.26,s.seed=x,s.quad(r0(h),r0(k.clone().add(g)),r0(S),r0(k.sub(g)))}),{pollardedTree:a,floweringShrub:l,lantern:u}=wn.furtherNorthLawn,c=Ue(a.s,a.o,ut+1.78);Rt(n,Ue(a.s,a.o,ut),c,.21,.16,9);for(let h=0;h<7;h++){const m=Ue(a.s+.48*Math.cos(h*2.4),a.o+.46*Math.sin(h*2.4),ut+2.25+t()*.44);Rt(n,c,m,.11,.064,8),r.shrub(m,h,.42,.21)}r.shrub(Ue(l.s,l.o,ut),l.s,l.height,l.radius,1.2);for(const h of[-1,1])r.climber(Ue(104.2+h*.83,-4.35,ut),Ue(104.2+h*.76,-4.38,1.43),Ue(104.2+h*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);Rt(i,Ue(u.s,u.o,ut),Ue(u.s,u.o,u.height+ut),.048,.033,10),Rt(i,Ue(u.s,u.o,u.height+ut),Ue(u.s,u.o,u.height+ut+.08),.09,.2,8),Rt(o(e.ceramicWhite),Ue(u.s,u.o,u.height+ut+.08),Ue(u.s,u.o,u.height+ut+.35),.15,.21,8),Rt(i,Ue(u.s,u.o,u.height+ut+.35),Ue(u.s,u.o,u.height+ut+.55),.26,.017,8);const f=o(e.timberGreen);for(const h of wn.candelabraCacti.items){const m=Ue(h.s,h.o,.88);Rt(n,Ue(h.s,h.o,-.36),m,h.trunkRadius,h.trunkRadius*.68,9);for(let d=0;d<22;d++){const p=d*2.4,v=(.12+.32*t())*h.spread,y=h.s+Math.cos(p)*v,x=h.o+Math.sin(p)*v*.68,g=Ue(y,x,1.5+t()*.61),S=Ue(y,x,h.height-.9*t());Rt(f,m,g,.105,.086,6),Rt(f,g,S,.091,.045,6);const k=Ue(y+.19*Math.cos(p),x+.19*Math.sin(p),g.y+.35);Rt(f,g,k,.071,.056,6),Rt(f,k,Ue(y+.19*Math.cos(p),x+.19*Math.sin(p),S.y-.26),.055,.027,6)}}return r}const Sc=()=>it({key:"e1-clay",surface:o1+`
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
}`});function zc(e,o){const t=new D0;t.name="E1";const n=new Map;function s(d){return n.has(d)||n.set(d,new et),n.get(d)}function r(d,p,v){const[y,x]=g0(d,p);return[y,v,x]}function a(d,p,v,y,x,g,S,k=S){W0(s(d),[r(p,y,S),r(p,x,S),r(v,x,k),r(v,y,k)],0,g)}const l=s(o),u=[[Qo,0],[Qo+.5,-.012],[90.8,-.012],[93.1,ut-.014],[128,ut-.014],[130,0]];for(let d=1;d<u.length;d++){const[p,v]=u[d-1],[y,x]=u[d];l.quad(r(p,-6,0),r(p,-5,v),r(y,-5,x),r(y,-6,0)),l.quad(r(p,-5,v),r(p,2,v),r(y,2,x),r(y,-5,x)),l.quad(r(p,2,v),r(p,3,0),r(y,3,0),r(y,2,x))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Sc();a(c,Qo,vs,-.95,.95,-.4,0),a(c,vs,Ss,gs,.95,-.4,0,ut);for(const[d,p]of[vs,Io[1],Io[0]].entries()){const v=[Io[1],Io[0],Ss][d],y=Yo((p+v)/2,-.4);a(e.stucco,p,v,-.95,gs,-.4,y-.032);const x=d===2?v:v-.085;a(c,p,x,-.95,gs,y-.032,y),x<v&&a(e.junctionStone,x,v,-.95,gs,y-.032,y)}a(c,Ss,96.6,-.95,.95,-.4,ut),a(c,94.6,96.6,-2,-.95,-.4,ut),a(c,96.6,128,-.95,.95,-.4,ut),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,ut);const i=xa.gardenWall;a(e.stucco,...Bo(i.s),-4.76,-4.54,-.4,ut+i.heightStart,ut+i.heightEnd),a(e.stucco,...Bo(i.s),-4.23,-4.07,-.4,ut+.15,ut+.38),a(e.stucco,Qo,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Yo(93,.6));for(const d of[83.5,90]){a(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)a(e.timber,d-.45+p*.114,d-.344+p*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const p=i.door.s-.575+d*.048,v=y=>Math.sqrt(Math.max(0,y*y-(p+.024-i.door.s)**2));a(e.painted,p,p+.048,-4.55,-4.46,ut,ut+1.58+v(.58)),Math.abs(p+.024-i.door.s)<.46&&a(e.timberDark,p,p+.047,-4.47,-4.44,ut,ut+1.49+v(.46))}const f=Mc(e,s);for(const d of Xn.planters){const[p,v]=d.s;if(p<71||v>pa)continue;const[y,x]=[...d.o].sort((k,P)=>k-P),g=k=>Math.max(Yo(k,y),Yo(k,x),Yo(k,.5))+d.height,S=[p,vs,...Io.slice().reverse(),v].filter(k=>k>=p&&k<=v);for(let k=1;k<S.length;k++){const P=S[k-1],z=S[k];a(e.painted,P,z,y,x,-.4,g(P),g(z));const w=Math.min(.055,(x-y)*.2);a(e.soil,P+.025,z-.025,y+w,x-w,-.38,g(P)+.006,g(z)+.006);const E=d.height>.3||d.id==="cervantes-alberto-corner-bed";E&&d.coping!=="brick"&&a(e.foliageCore,P+.008,z-.008,y+.074,x-.074,Math.min(g(P),g(z)),g(P)+.89,g(z)+.89);const D=Math.ceil((z-P)/.5);for(let U=0;U<D;U++){const O=(U+.5)/D,j=P+(z-P)*O,W=Ue(j,(y+x)/2,g(P)*(1-O)+g(z)*O);f.shrub(W,j,d.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(x-y)*.4),E?0:1.25)}}d.coping==="brick"&&a(e.terracotta,p,v,y-.015,y+.135,g(p),g(p)+.038)}const h=xa.seatPillar;a(e.stucco,...Bo(h.s),-1.8,-.95,-.4,ut+h.seatHeight),a(e.stucco,...Bo(h.s),-1.8,-1.37,ut+h.seatHeight,ut+h.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,ut+h.pillarHeight,ut+h.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,ut+.54,ut+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,ut+.57,ut+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,ut+1.15,ut+1.36);const m=xa.brickSteps;for(let d=0;d<m.risers;d++){const p=-.95-d*.28,v=ut+m.totalRise*(d+1)/m.risers;a(e.painted,...Bo(m.s),p-.28,p,-.4,v-.036);for(let y=0;y<6;y++){const x=m.s[0]+y*.126;a(e.terracotta,x,x+.124,p-.28,p+.015,v-.036,v)}}a(e.terracotta,...Bo(m.s),-2.18,-1.79,-.4,ut+m.totalRise);for(const[d,p]of n){const v=new at(p.build(),d);v.receiveShadow=!0,v.castShadow=d!==o,v.name="E1-"+d.name,t.add(v)}return t}function Bo(e){return[e[0],e[1]]}function kc({x0:e,x1:o,z0:t,z1:n}){const s=new bo([[e,-n],[e,-t],[o,-t],[o,-n]].map(([r,a])=>new Jt(r,a)));return s.holes.push(new er([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[l,u]=g0(r,a);return new Jt(l,-u)}))),new tr(s).rotateX(-Math.PI/2)}function Pc(e){const o=new D0;o.name="D2";const t=it({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(x){return n.has(x)||n.set(x,new et),n.get(x)}function r(x,g,S=xo(x)){const[k,P]=Lo(x,g);return[k,S,P]}const a=[[-70,2],[-2,2],[...wo(...g0(2,-1.03))],[...wo(...g0(2,1.03))],[2,6.49],[44,6.49],[...wo(...J0(0,-1))],[...wo(...J0(0,1))],[...wo(...J0(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[g,S]=a[x-1],[k,P]=a[x];s(t).quadUV(r(g,-2.4),r(k,-2.4),r(k,P),r(g,S),[g,-2.4],[k,-2.4],[k,P],[g,S]),s(e.stucco).quad(r(g,S),r(k,P),r(k,P,0),r(g,S,0))}function l(x,g,S,k,P,z,w){const[E,D]=Lo((g+S)/2,(k+P)/2);s(x).obox(E,D,Qs.ax,Qs.az,S-g,P-k,z,w)}for(let x=-70;x<105;x++){const g=xo(x);l(e.painted,x,x+1,-2.46,-2.19,0,g+.12),l(e.stucco,x,x+1,-2.65,-2.4,g+.1,g+.42),l(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),g+.4,g+1.96+.05*Math.sin(x))}const u=Ye(2269),c=new an(new vo(1,1),e.foliageCore,352),i=new or;for(let x=0;x<16;x++){const g=-64+x*11+u()*3,S=6+u()*5;l(e.bark,g-.17,g+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const P=k*2.4,[z,w]=Lo(g+Math.min(2.4,k*.23)*Math.sin(P),-5.6+Math.min(2.4,k*.23)*Math.cos(P));i.position.set(z,S-1.6+u()*3.6,w),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),P,.33*u()),i.updateMatrix(),c.setMatrixAt(x*22+k,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[x,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(x,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(x,48,-.12));for(const[x,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(x,2),r(g,2),r(g,6.5),r(x,6.5));for(const x of[-69,103])l(e.lawn,x-1,x+1,2,14,0,.78),l(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const g=xo(x);if(l(e.painted,x,x+1,6.46,6.58,0,g+.1),x>=3&&x<40){const S=k=>xo(k)-.23*Ds((35.5-k)/16,0,1);W0(s(e.lawn),[r(x,6.58,g+.04),r(x+1,6.58,xo(x+1)+.04),r(x+1,9.1,S(x+1)),r(x,9.1,S(x))],0,0)}}for(const[x,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=wo(x,g),k=6.78,P=xo(S);l(e.stucco,S-.14,S+.14,k-.14,k+.14,P-.04,P+.052);const z=(w,E,D,U)=>l(w,S-E,S+E,k-E,k+E,P+D,P+U);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const w of[-.14,.14])for(const E of[-.14,.14])l(e.ironBlack,S+w-.013,S+w+.013,k+E-.013,k+E+.013,P+2.72,P+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const g=(E,D,U)=>{const[O,j]=g0(E,D*x);return[O,U,j]},S=x<0?-2:2,k=g(2,1.08,.87),P=g(6.4,1.1,.94),z=r(S,6.49,.89),w=r(S,2,.87);if(x>0){const E=g(6.4,2.22,.938);W0(s(e.lawn),[k,z,E,P],0,0)}else W0(s(e.lawn),[w,k,P,z],0,0)}const[f,h]=co,m=s(y1());function d(x,g,S=i1(x,g)){const[k,P]=J0(x,g);return[k,S,P]}const p=s(e.painted),v=s(S1()),y=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<y.length;x++){const g=y[x-1],S=y[x],k=ea(g),P=ea(S);if(m.quadUV(d(k,g),d(P,S),d(h,S),d(h,g),[k,g],[P,S],[h,S],[h,g]),S<=3.6){const z=(w,E)=>d(w,E,.88-.001*w);v.quad(z(is,g),z(is,S),z(P,S),x===1?z(P,S):z(k,g))}for(const[z,w]of[[k-.1,P-.1],[h,h]]){const E=(D,U)=>d(D,U,.93);p.quad(E(z,g),E(w,S),E(w+.1,S),E(z+.1,g)),p.quad(d(z,g,0),d(w,S,0),E(w,S),E(z,g)),p.quad(E(z+.1,g),E(w+.1,S),d(w+.1,S,0),d(z+.1,g,0)),x===1&&p.quad(d(z,g,0),E(z,g),E(z+.1,g),d(z+.1,g,0)),x===y.length-1&&p.quad(E(w,S),d(w,S,0),d(w+.1,S,0),E(w+.1,S))}}W0(s(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),W0(s(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(f-.1,5.3,.83),d(f-.1,3.6,.83)],0,0),s(e.stucco).quad(d(f,5.3),d(f,5.3,0),d(h,5.3,0),d(h,5.3)),v.quad(d(0,3.6,.88),d(0,3.6,0),d(f-.1,3.6,0),d(f-.1,3.6,.88)),v.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,g]of n){const S=new at(g.build(),x);S.name="D2-"+x.name,S.receiveShadow=!0,S.castShadow=x!==t&&g!==m,o.add(S)}return o}function Ac(e,o,t,n){const s=e.outline,r=s.length;function a(x,g){return s.map(([S,k],P)=>{const z=s[(P+r-1)%r],w=s[(P+1)%r],[E,D]=no(S-x*Math.sign(w[1]-z[1]),k+x*Math.sign(w[0]-z[0]));return[E,g,D]})}const l=e.height,u=e.wall,c=l-.052,i=a(.012,0),f=a(.012,l-.04),h=a(0,l-.04),m=a(0,l),d=a(u,l),p=a(u,c);function v(x,g,S){for(let k=0;k<r;k++){const P=(k+1)%r;x.quad(g[k],S[k],S[P],g[P])}}v(o,i,f),v(t,f,h),v(t,h,m),v(t,m,d),v(o,d,p);function y(x,g,S){const k=g.map(P=>x.vertex(P,[0,S,0],P[0],P[2]));for(const[P,z,w]of ha.triangulateShape(g.map(([E,,D])=>new Jt(E,D)),[]))x.tri(k[P],k[S>0?w:z],k[S>0?z:w])}return y(n,p,1),y(o,i,-1),c}function Ec(e,o,t,n){const{width:s,bottom:r,height:a,projection:l,bars:u,mid:c,frame:i}=e;function f(p,v,y,x,g,S,k){const P=(z,w)=>{const[E,D]=B(i,c+z,-w);return[E,k,D]};W0(p,[P(v,g),P(v,x),P(y,x),P(y,g)],k-S)}const h=s/2,m=l,d=r+a;f(n,-h-.07,h+.07,0,m+.035,r-.055,r),f(o,-h,h,0,.038,r,d);for(const p of[-h,0,h])f(o,p-.025,p+.025,.038,.073,r,d);for(let p=r+.045;p<d-.05;p+=.088)for(const v of[-1,1]){const y=v*h/2;f(o,y-h/2+.028,y+h/2-.028,.038,.06,p,p+.078)}for(let p=0;p<u;p++){const v=-h+p*s/(u-1);f(t,v-.012,v+.012,m-.012,m+.012,r,d)}for(const p of[-1,1]){const v=p*h;f(t,v-.012,v+.012,m/2-.012,m/2+.012,r,d);for(const y of[r+.04,r+.48,d-.1])f(t,v-.016,v+.016,.065,m-.012,y,y+.03)}for(const p of[r+.04,r+.48,d-.1])f(t,-h-.025,h+.025,m+.012,m+.04,p,p+.03)}function Tc(e,o){const t=new D0;t.name="MP2";const n=new Map;function s(i){return n.has(i)||n.set(i,new et),n.get(i)}const r=new et,a=s("bark");function l(i,f,h,m,d,p,v){const y=new $(Math.cos(f),0,Math.sin(f)),x=new $(-y.z,0,y.x);r.seed=v;const g=(S,k)=>r0(i.clone().addScaledVector(y,h*S).addScaledVector(x,m*k).add(new $(0,d*S-p*S*S-.26*m*Math.abs(k),0)));for(const S of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,S),g(0,S*.03)),r.quad(g(.48,0),g(1,0),g(1,S*.035),g(.48,S))}for(const i of kr){const f=Ac(i,s("stucco"),s("coping"),s("soilMound")),h=i.planting;for(let m=0,d=h.along[0];d<=h.along[1]+1e-6;d+=h.spacing,m++){const p=Ye(Eo(i.id+"-"+m)),[v,y]=no(d,h.across),x=new $(v,f-.009,y);if(h.kind==="mixed"&&m%2)for(let g=0;g<30;g++)l(x,g*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const g=hn(p,o,(k,P,z,w,E)=>Rt(a,k,P,z,w,E),l),S=h.scale*(i.id==="south-lane-right-far-bed"&&m===0?.42:.68);g.shrub(x,p()*6.28,h.scale*h.heightScale*(.93+.16*p()),S)}}}for(const i of n1)Ec(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=it({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=U0;function c(i,f,h){const m=new at(f.build(),h);m.name="MP2-"+i,m.castShadow=m.receiveShadow=!0,t.add(m)}c("leaves",r,u);for(const[i,f]of n)c(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof at&&i.geometry.dispose();u.dispose()},t}const Xa=.026,E1=46,So=E1*Xa/2;function Dc(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new fa(t);s.colorSpace=nn;const r=aa(s,new je(.95,.94,.89),"W1-letters"),a=[],l=[],u=[];let c=13.21,i=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){c-=.09;continue}n.fillText(m,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[p,v]of[[0,1],[1,1],[0,0],[1,0]])a.push(...r0(Ue(c+(.5-p)*.079,.968,2.063+(v-.5)*.167))),l.push((i+p)*116/1536,v);const d=i*4;u.push(d,d+2,d+1,d+2,d+3,d+1),c-=.085,i++}const f=new V0;f.setAttribute("position",new Lt(a,3)),f.setAttribute("uv",new Lt(l,2)),f.setAttribute("aSeed",new Lt(new Array(a.length/3).fill(0),1)),f.setIndex(u),f.computeVertexNormals(),r.side=U0;const h=new at(f,r);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function Cc(e,o,t,n){const s=t("ironBlack"),r=t("ironGreen");function a(c,i,f,h){const m=h/2;o("lanternPane",c-m*.82,c+m*.82,i-m*.82,i+m*.82,f,f+h*1.32);for(const p of[-1,1])for(const v of[-1,1]){const y=Ue(c+p*m*.78,i+v*m*.78,f),x=Ue(c+p*m,i+v*m,f+h*1.35);Rt(s,y,x,.01),Rt(s,x,Ue(c,i,f+h*1.87),.018)}o("ironBlack",c-m*.86,c+m*.86,i-m*.86,i+m*.86,f-.014,f+.014),o("ironBlack",c-m*1.15,c+m*1.15,i-m*1.15,i+m*1.15,f+h*1.31,f+h*1.36);const d=(p,v,y)=>r0(Ue(c+(p===0||p===3?-v:v),i+(p<2?-v:v),f+h*y));for(let p=0;p<4;p++){const v=(p+1)%4;s.quad(d(v,m*1.15,1.36),d(p,m*1.15,1.36),d(p,.018,1.86),d(v,.018,1.86))}Rt(s,Ue(c,i,f+h*1.72),Ue(c,i,f+h*2.07),.035,.012)}function l(c,i,f,h,m){const d=c-f/2,p=c+f/2;o("painted",d-.055,p+.055,i-.19,i+.08,h-.19,h),o("terracotta",d-.05,p+.05,i-.205,i+.12,h,h+.032),o("painted",d-.07,p+.07,i-.18,i+.08,m,m+.085),o("painted",d-.105,p+.105,i-.21,i+.04,m+.085,m+.14);const v=Math.round(f/.109);for(let y=0;y<=v;y++){const x=d+y*f/v;o("ironGreen",x-.009,x+.009,i-.169,i-.15,h+.03,m)}for(const y of[h+.08,h+.48,h+.56,m-.55,m-.47,m-.04]){o("ironGreen",d-.012,p+.012,i-.178,i-.153,y,y+.021);for(const x of[d,p])o("ironGreen",x-.011,x+.011,i-.16,i+.06,y,y+.021)}}n.forEach(({s:c,face:i,width:f,sill:h,head:m},d)=>{if(d)for(const v of[-1,1]){const y=c+v*f*.25;o("timberBench",y-f*.245,y+f*.245,i+.077,i+.122,h,m);for(const x of[-1,1]){const g=y+x*(f*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,h,m)}for(let x=h+.09;x<m-.05;x+=.055)o("timberDark",y-f*.25+.061,y+f*.25-.061,i+.064,i+.08,x,x+.043)}if(!d){o("timberBench",c-.405,c+.405,i+.092,i+.122,h,m),o("timber",c-.322,c+.322,i+.07,i+.092,h+.092,m-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,h+.123,m-.128);for(const y of[-1,1]){const x=c+y*.37;o("timberDark",x-.036,x+.036,i+.035,i+.1,h,m)}for(let y=0;y<48;y++){const x=c-.48+y*.02;o("painted",x,x+.02,i-.064,i+.014,h-.15-.045*Math.sin(Math.PI*(y%12)/12),h)}o("terracotta",c-.5,c+.5,i-.052,i+.119,h-.044,h+.011);for(const y of[-1,1]){const x=c+y*(f/2+.055);o("painted",x-.055,x+.055,i-.047,i+.02,h-.14,m+.043)}const v=[[c-So,m]];for(let y=0;y<E1;y++){const x=y*Xa-So,g=c+((y+1)*Xa-So),S=2.59+.122*Math.cos(5.1*x);v.push([c+x,S],[g,S]),o("painted",c+x,g,.804,1.32,S-.006,S+.065),o("coping",c+x,g,.846,.99,S-.043,S-.005)}v.push([c+So,m]),Oa(t("stucco"),_o,.985,1.26,v);return}o("stucco",c-f/2,c+f/2,i,i+.047,h,h+.49),o("stucco",c-f/2,c+f/2,i,i+.047,m-.23,m),o("terracotta",c-f/2,c+f/2,i-.02,i+.06,h+.49,h+.515),o("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,h-.19),o("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),l(c,i,f,h,m),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),l(c,i,.96,4.18,5.54);const p=c+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),Rt(s,Ue(p,i,2.56),Ue(p,i-.45,2.56),.017);for(let v=0;v<22;v++){const y=x=>Ue(p,i-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Rt(s,y(v*.237),y((v+1)*.237),.008)}for(const v of[.093,.303]){const y=x=>Ue(p,i-v+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Rt(s,y(.3*x),y(.3*(x+1)),.006)}a(p,i-.44,2.565,.225)}),Dc(e,o);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,f-.032,f,3.52,3.6),o("stucco",c,i,f-.12,1.93,6.23,6.36),o("coping",c,i,f-.19,f-.12,6.29,6.36);const h=Math.ceil((i-c)/.166);for(let m=0;m<h;m++){const d=c+(m+.5)*(i-c)/h;Rt(t("roof"),Ue(d,f-.2,6.39),Ue(d,1.95,6.54),.083,.071,10)}}Rt(t("painted"),Ue(19.63,1.046,.59),Ue(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),Rt(r,Ue(19.63,1.046,c),Ue(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Rt(r,Ue(9.58,-1.88,1.05),Ue(9.58,-1.88,3.58),.057,.034,10),Rt(r,Ue(9.58,-1.88,1.05),Ue(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(c,i,f,h,m,d){const p=(x,g)=>r0(Ue(x,g,Zo(x)+d)),v=[p(i,h),p(i,m),p(f,m),p(f,h)];t(c).quad(v[0],v[1],v[2],v[3]);const y=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const g=v[x],S=v[(x+1)%4];t(c).quad([g[0],g[1]-y,g[2]],[S[0],S[1]-y,S[2]],S,g)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)u("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=i-h/2,d=i+h/2,p=c-f/2,v=c+f/2;if(u("ironBlack",p,v,m,d,.003),u(c<15?"coping":"ironGreen",p+.012,v-.012,m+.012,d-.012,.005),c>15){for(let y=m+.025;y<d-.018;y+=.016)u("ironBlack",p+.018,v-.018,y,y+.005,.0065);if(c<29)for(let y=p+.025;y<v-.018;y+=.022)u("ironBlack",y,y+.004,m+.018,d-.018,.0075);for(const y of[-.019,.019])u("ironBlack",c-.01,c+.01,i+y-.015,i+y+.015,.009)}else u("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const jn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Gc(e,o){const t=new D0;t.name="W1";const n=new Map;function s(d){return n.has(d)||n.set(d,new et),n.get(d)}const r=(d,p,v)=>{const[y,x]=d===da?rn(p):g0(d,p);return[y,v,x]},a=(d,p,v,y,x,g,S)=>{if(d==="coping"){W0(s(d),[r(p,y,S),r(p,x,S),r(v,x,S),r(v,y,S)],S-g);return}const[k,P]=g0((p+v)/2,(y+x)/2);g>0&&s(d).quad(r(p,y,g),r(v,y,g),r(v,x,g),r(p,x,g)),s(d).obox(k,P,_o.ax,_o.az,v-p,x-y,g,S)};function l(d,p,v,y=!0){const x=new at(p.build(),v);x.name=d,x.receiveShadow=!0,x.castShadow=y,t.add(x)}const u=new et;for(let d=1;d<ss.length;d++){const[p,v]=ss[d-1],[y,x]=ss[d],g=d===4?1.12:1.03;u.quad(r(p,-g,v),r(p,g,v),r(y,g,x),r(y,-g,x));for(const S of[-1,1]){if(S<0&&p===10.1)continue;const k=g*S,P=[r(p,k,0),r(y,k,0),r(y,k,x),r(p,k,v)];S<0&&P.reverse(),s("stucco").quad(P[0],P[1],P[2],P[3])}}const c=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(d,p,v,y){c.quad(r(d,p,0),r(d,v,0),r(d,v,y),r(d,p,y))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),l("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,v=p+.09,y=s("painted"),x=Zo(2)+.023,g=Zo(6.4)+.023;y.quad(r(2,p,x),r(2,v,x),r(6.4,v,g),r(6.4,p,g));for(const[S,k,P]of[[2,6.4,v],[6.4,2,p]])y.quad(r(S,P,0),r(k,P,0),r(k,P,Zo(k)+.023),r(S,P,Zo(S)+.023));y.quad(r(2,p,0),r(2,v,0),r(2,v,x),r(2,p,x)),y.quad(r(6.4,v,0),r(6.4,p,0),r(6.4,p,g),r(6.4,v,g))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(d,p,v,y)=>({left:g0(d,p),right:g0(d,v),base:0,top:y});qn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),qn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(d,p,v,y){const{s:x,face:g,width:S,sill:k,head:P}=jn[d],z=x-S/2,w=x+S/2,E=d===0?1.26:1.91;d===0?Oa(s("stucco"),_o,g,E,[[p,0],[v,0],[v,y],[x+So,y],[x+So,P],[w,P],[w,k],[z,k],[z,P],[x-So,P],[x-So,y],[p,y]]):Oa(s("stucco"),_o,g,E,[[p,0],[v,0],[v,y],[p,y]],[[[z,k],[w,k],[w,P],[z,P]]]),a("timberDark",z,w,g+.12,g+.18,k,P),d&&a("painted",p,v,g-.05,g,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new at(new A0(.48,1.05,yo.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(yo.x,yo.soil/2,yo.z),m.receiveShadow=!0,t.add(m),Cc(t,a,s,jn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var p;d instanceof at&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of n)l("W1-"+d,p,e[d]);return t}const Do=.051;function Ic(e){const o=new D0;o.name="Eva-steps",o.position.set(T0.ox,0,T0.oz),o.rotation.y=Math.atan2(-T0.az,T0.ax);const t=new et,n=new et,[s,r]=gt.across;gt.risers.forEach((u,c)=>{const i=gt.risers[c+1]??gt.end,f=.5*(c+1)/gt.risers.length,h=f-Do;t.box(u,0,s,i,h,r),n.box(u,h,s,u+Do,f,r),n.quad([u+Do,h,s],[u+Do,f,s],[i,f,s],[i,h,s]),n.quad([i,h,r],[i,f,r],[u+Do,f,r],[u+Do,h,r]),n.quad([i,h,s],[i,f,s],[i,f,r],[i,h,r])});function a(u,c,i){const f=(p,v)=>t.vertex([p,v,u],[0,0,i],p,v),h=f(0,0),m=f(c,0),d=f(c,.5*c/gt.end);t.tri(h,i>0?m:d,i>0?d:m)}a(-.64,gt.end,-1),a(s,gt.risers[0],1);for(const[u,c]of[[-1.05,-.64],[r,1.05]])t.quad([gt.end,0,u],[gt.end,0,c],[gt.end,.5,c],[gt.end,.5,u]);const l=it({key:"eva-stone",surface:`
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
}`});for(const u of[new at(t.build(),e.painted),new at(n.build(),l)])u.name=u.material===l?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const na=Wa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),qc="elena-south-lawn-west-wall",Co=(e,o)=>Dt(e,[o[0]-e[0],o[1]-e[1]]),Ks=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function mo(e){return(o,t,n,s,r,a,l)=>{const[u,c]=B(e,(t+n)/2,(s+r)/2);o.obox(u,c,e.ax,e.az,Math.abs(n-t),Math.abs(r-s),a,l)}}function Ga(e,o,t,n){for(let s=1;s<o.length;s++){const r=o[s-1],a=o[s];mo(Co(r,a))(e,-.012,Ks(r,a)+.012,-t/2,t/2,0,n)}}function Ia(e,o,t,n,s=!1,r=!1,a){const l=t/2,u=Math.min(.02,l*.68),c=o.map(([m,d])=>new Jt(m,d)),i=[],f=(m,d,p=0)=>{const v=[];a!==void 0&&(p=Math.max(p,a-n));const y=(x,g,S,k)=>v.push(e.vertex([m.x-d.y*x,g>0?g+p:0,m.y+d.x*x],[-d.y*S,k,d.x*S],x,g));y(-l,0,-1,0);for(const x of[-1,1])for(let g=0;g<=5;g++){const S=(x<0?g:5-g)*Math.PI/10;y(x*(l-u+u*Math.cos(S)),n-u+u*Math.sin(S),x*Math.cos(S),Math.sin(S))}y(l,0,1,0),i.push(v)},h=c.length;c.forEach((m,d)=>{const p=m.clone().sub(c[(d+h-1)%h]).normalize(),v=c[(d+1)%h].clone().sub(m).normalize();if(!s&&(d===0||d===h-1)){if(f(m,d===0?v:p,r&&d===0?lt:0),r&&d===0){const k=Qe(Gt,m.x,m.y)[0],P=v.x*Gt.ax+v.y*Gt.az;f(m.clone().addScaledVector(v,(d0-k)/P),v,lt)}return}const y=Math.atan2(p.cross(v),p.dot(v));if(Math.abs(y)<.001){f(m,v);return}const x=l+.006,g=m.clone().addScaledVector(p,-x*Math.tan(Math.abs(y)/2)),S=g.clone().addScaledVector(new Jt(-p.y,p.x),Math.sign(y)*x);for(let k=0;k<=10;k++){const P=y*k/10,z=g.clone().rotateAround(S,P),w=r&&d===1?lt*Qe(Gt,z.x,z.y)[0]/d0:0;f(z,new Jt(Math.cos(p.angle()+P),Math.sin(p.angle()+P)),w)}}),s&&i.push(i[0]);for(let m=1;m<i.length;m++){const d=i[m-1],p=i[m];for(let v=1;v<d.length;v++)e.tri(d[v-1],d[v],p[v]),e.tri(d[v-1],p[v],p[v-1])}if(!s)for(const m of[i[0].slice().reverse(),i[i.length-1]]){const d=m.map(y=>e.pos.slice(y*3,y*3+3)),p=new $().subVectors(new $(...d[1]),new $(...d[0])).cross(new $().subVectors(new $(...d[d.length-1]),new $(...d[0]))).normalize(),v=d.map(y=>e.vertex(y,[p.x,p.y,p.z],0,y[1]));for(let y=2;y<v.length;y++)e.tri(v[0],v[y-1],v[y])}}function Rc(e,o,t,n,s){const r=new et;for(const De of na)r.horizontal(De,.098);const a=new at(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,t.add(a);const l=new et;for(const De of Wa.borders){const tt=De.id==="cervantes-elena-lawn-1-curb",Mt=tt?[na[0][3],...De.points]:De.points;Ia(l,Mt,.106,.145,!1,tt)}const u=Wa.regions.find(De=>De.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const De of ks.planters)Ia(l,De.ring,De.wall,De.height,!0);const c=Dt(Ot.origin,Ot.along),i=Ot.steps[0],[f,h]=Qe(Gt,...B(c,i.width/2+.07,i.back)),m=.235,d=(Ot.bed.height-m)*d0/lt;Ia(l,[[5.02,.85],[d,.85],[f,.85],[f,h]].map(([De,tt])=>B(Gt,De,tt)),.14,m,!1,!0,Ot.bed.height);const v=new at(l.build(),o.lawnLime);v.name="elena-lawn-lime",v.receiveShadow=v.castShadow=!0,t.add(v);const y=(De,tt,Mt,dt,wt)=>{const f0=mo(De),jt=tt-Mt/2,Ht=tt+Mt/2,Ke=Math.sign(wt);for(let T=0;T<10;T++){const Y=jt+Mt*T/10;f0(e.timberDark,Y,Y+Mt/10-.004,wt,wt+Ke*.033,.07,dt)}for(const T of[jt-.09,Ht])f0(e.painted,T,T+.09,wt,wt+Ke*.085,0,dt+.12);f0(e.painted,jt-.1,Ht+.1,wt,wt+Ke*.12,dt,dt+.12),f0(e.terra,jt-.04,Ht+.04,wt,wt+Ke*.2,0,.1),f0(e.ironB,Ht-.17,Ht-.08,wt+Ke*.03,wt+Ke*.094,1,1.046)};for(const De of Js.walls.filter(tt=>tt.id.startsWith("elena-south-")))for(let tt=1;tt<De.points.length;tt++){const Mt=De.points[tt-1],dt=De.points[tt],wt=Co(Mt,dt),f0=Ks(Mt,dt),jt=De.thickness/2,Ht=mo(wt);Ht(e.painted,0,f0,-jt,jt,0,De.height),Ht(e.painted,-.025,f0+.025,-jt-.03,jt+.03,De.height,De.height+.065);for(const Ke of De.doors){const[T]=Qe(wt,Ke.at[0],Ke.at[1]);T>0&&T<f0&&y(wt,T,Ke.width,Ke.height,-jt)}for(const Ke of oo.climbers.filter(T=>T.wall===De.id&&T.segment===tt-1)){const T=Ke.side==="west"?1:-1;s.push({p:B(wt,Ke.from,T*jt),q:B(wt,Ke.to,T*jt),n:[T*wt.cx,T*wt.cz],top:Ke.height+.24,base:Ke.height*.46})}if(De.id===qc&&tt===1){const Ke=oo.sign;[...Ke.plaques].reverse().forEach((T,Y)=>{const[J,K]=B(wt,Ke.from+Ke.plaqueWidth/2+Y*(Ke.plaqueWidth+Ke.gap),-jt);n.push({x:J,z:K,y:Ke.y,nx:-wt.cx,nz:-wt.cz,text:T,w:Ke.plaqueWidth,h:Ke.plaqueHeight,darkTiles:!0})})}}for(const De of oo.facade){const tt=mo(Co(De.face[0],De.face[1]));for(const Mt of De.boxes)tt(e.painted,Mt.along[0],Mt.along[1],-Mt.out[1],-Mt.out[0],Mt.y[0],Mt.y[1])}const[x,g]=B(R0,oo.lamp.s,oo.lamp.o);for(const[De,tt,Mt]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(x,g,R0.ax,R0.az,De,De,tt,Mt);e.lantern.obox(x,g,R0.ax,R0.az,.17,.17,2.16,2.45);for(const De of[-.09,.09])for(const tt of[-.09,.09]){const[Mt,dt]=B(R0,oo.lamp.s+De,oo.lamp.o+tt);e.ironB.obox(Mt,dt,R0.ax,R0.az,.015,.015,2.16,2.46)}const{wall:S,pergola:k,steps:P}=H0,[z,w]=S.points,E=Co(z,w);Ga(e.painted,S.points,S.thickness,S.height),Ga(e.painted,S.points,S.thickness+.05,.14),y(E,S.door.along,S.door.width,S.door.height,S.thickness/2);const[D,U]=k.points,O=Co(D,U),j=Ks(D,U),W=mo(O),ne=k.depth/2,ce=k.width/2;for(const De of[0,j])W(e.ironG,De-ce/2,De+ce/2,-.05,.05,0,k.height),W(e.ironG,De-ce,De+ce,-.08,.08,0,.18),W(e.painted,De-ce,De+ce,-ne,ne,k.height-.1,k.height+.04);const oe=new bo;oe.moveTo(-.1,0),oe.quadraticCurveTo(j/2,.36,j+.1,0),oe.lineTo(j+.1,.13),oe.quadraticCurveTo(j/2,.49,-.1,.13),oe.closePath();const _=new Go(oe,{depth:.094,bevelEnabled:!1,curveSegments:24});_.rotateY(-Math.atan2(O.az,O.ax));for(const De of[-ne,0,ne-.094]){const tt=new at(_,o.painted),[Mt,dt]=B(O,0,De);tt.position.set(Mt,k.height,dt),tt.castShadow=tt.receiveShadow=!0,t.add(tt)}for(let De=0;De<=12;De++){const tt=De/12,Mt=k.height+.105+.18*(1-(2*tt-1)**2);W(e.timberDark,tt*j-.022,tt*j+.022,-ne-.06,ne+.06,Mt,Mt+.05)}const H=Ko.planter,ee=Ka;Ga(e.painted,[...ee,ee[0]],H.wall,H.height),e.coir.horizontal(ee,H.height-.025);const te=mo(Gs);te(e.painted,0,P.risers[0],-.41,.41,-.04,.005),P.risers.forEach((De,tt)=>{const Mt=P.risers[tt+1]??P.end,dt=so*(tt+1)/P.count;te(e.painted,De,Mt,-.41,.41,0,dt),te(e.terra,De+.065,Mt,-.39,.39,dt,dt+.004)});const Ge=mo(T0),Re=to.gatewayAlong,ot=to.opening/2,ft=.51+to.height;for(const De of[-1,1]){Ge(e.painted,Re-.15,Re+.15,De*ot,De*(ot+to.pierWidth),0,ft);for(let tt=0;tt<=9;tt++){const Mt=Re-.95+tt*.09;Ge(e.ironG,Mt-.01,Mt+.01,De*.816,De*.842,.54,ft-.08)}for(const tt of[.54,.73,1.52,ft-.3,ft-.1])Ge(e.ironG,Re-.97,Re-.12,De*.807,De*.85,tt,tt+.03)}Ge(e.painted,Re-.15,Re+.15,-ot-to.pierWidth,ot+to.pierWidth,ft,ft+to.headHeight),Ge(e.painted,Re-.2,Re+.2,-ot-.33,ot+.33,ft+to.headHeight,ft+to.headHeight+.07);const St=Ko.gateway,[_t,It]=St.points,zt=Co(_t,It),bt=mo(zt),kt=Co(Ko.lane.from,Ko.lane.to),o0=-Qe(kt,..._t)[1]/(zt.ax*kt.cx+zt.az*kt.cz),[s0,yt]=St.opening.map(De=>o0+De),a0=St.pier;bt(e.painted,0,s0,-.125,.125,0,St.height),bt(e.painted,yt,Ks(_t,It),-.125,.125,0,St.height);for(const De of[s0-a0.width,yt])bt(e.painted,De,De+a0.width,-.37/2,a0.depth/2,0,a0.height);bt(e.painted,s0,yt,-.125,.125,St.height,a0.height),bt(e.painted,s0-.46,yt+.46,-.23,.23,a0.height,a0.height+.1);for(let De=0;De<14;De++)bt(e.ironB,yt-.042,yt,.11+De*.106,.126+De*.106,.05,1.95);for(const De of[.05,.88,1.92])bt(e.ironB,yt-.046,yt,.11,1.51,De,De+.04)}const Ka=[...Ko.planter.ring,...H0.cap.ring.slice(1,-1).reverse()];function _c(e){const o=Ve+.3,t=Ve+Es+.12,n=Vo/2+.04;for(const{side:s,bays:r}of cs){const a=(l,u,c,i,f,h,m)=>{const[d,p]=B(Ae,(u+c)/2,s*(i+f)/2);l.obox(d,p,Ae.ax,Ae.az,c-u,f-i,h,m),h>0&&l.horizontal(qt(Ae,u,c,s*i,s*f),h,!1)};for(const l of r)a(e.stucco,l-n-.005,l+n+.005,o-.005,t+.005,ro-.005,5.8),a(e.stucco,l-n-.005,l+n+.005,t-.06,t+.005,0,ro);a(e.stucco,.003,1.02,o-.005,Ve+1.005,ro-.005,5.76),a(e.painted,-.32,.035,Ve-.115,o+.018,0,.74),a(e.painted,-.33,.048,Ve-.126,o+.028,.74,.776)}}class G0{constructor(o,t,n=!0){ue(this,"mats",[]);ue(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new an(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Vs(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[l,u]of o)t.push(l,u,-Math.abs(l)*.35),n.push(l/e+.5,u),s.push(0,0,1);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const a=new V0;return a.setAttribute("position",new Lt(t,3)),a.setAttribute("normal",new Lt(s,3)),a.setAttribute("uv",new Lt(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function qa(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[l,u]of t)n.push(l,u,-Math.abs(l)*o-u*u*.12),s.push(l/e+.5,u);const r=[];for(let l=1;l<t.length-1;l++)r.push(0,l,l+1);const a=new V0;return a.setAttribute("position",new Lt(n,3)),a.setAttribute("uv",new Lt(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ra(e=3){const o=[],t=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,l=o.length/3,u=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,h=a+i*.55;u.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(i)*.1])}for(const c of u)o.push(c[0],c[2],c[1]),t.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<u.length-1;c++)n.push(l,l+c,l+c+1)}const s=new V0;return s.setAttribute("position",new Lt(o,3)),s.setAttribute("uv",new Lt(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function Wc(e=22,o=.75){const t=[],n=[],s=[],a=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<e;u++){const c=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),h=o*(.94+.06*Math.cos(8.4*u)),m=t.length/3,d=v=>-v*v*(.14+.04*Math.sin(4*u))*(.6+Math.abs(c)),p=4;for(let v=0;v<=p;v++){const y=v/p,x=y*h,g=[.003,.021,.018,.014,.004][v],S=i*x,k=.55+f*x,P=d(y)+Math.abs(i)*.05*y;t.push(S-f*g,k+i*g,P,S,k,P+g*.52,S+f*g,k-i*g,P-g*.15),n.push(0,y,.5,y,1,y)}for(let v=0;v<p;v++)for(let y=0;y<2;y++){const x=m+v*3+y;s.push(x,x+1,x+4,x,x+4,x+3)}}const l=new V0;return l.setAttribute("position",new Lt(t,3)),l.setAttribute("uv",new Lt(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Lc(e=2.6,o=34){const t=[],n=[],s=[],r=c=>new $(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),a=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const h=f/14,m=r(h),d=.035*(1-h*.8);t.push(m.x-d,m.y+.01,m.z,m.x+d,m.y+.01,m.z),n.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=i+f*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const l=new $(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,f=r(i),h=a(i);for(const m of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(m>0?3:0))%5)/5),p=new $(m*.78,.3-i*.35,0).addScaledVector(h,.5).normalize(),v=t.length/3,y=3;for(let x=0;x<=y;x++){const g=x/y,S=f.clone().addScaledVector(p,d*g).addScaledVector(l,-.22*d*g*g),k=.042*(1-g*.75);t.push(S.x-h.x*k,S.y-h.y*k,S.z-h.z*k,S.x+h.x*k,S.y+h.y*k+.004,S.z+h.z*k),n.push(0,g,1,g)}for(let x=0;x<y;x++){const g=v+x*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const u=new V0;return u.setAttribute("position",new Lt(t,3)),u.setAttribute("uv",new Lt(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const Za=new k0,ra=new zo,Fn=new ar,Nn=new $,ia=new $;function rt(e,o,t,n,s,r,a,l,u){Fn.set(s,r,a,"YXZ"),ra.setFromEuler(Fn),Nn.set(o,t,n),ia.set(l,l,l),Za.compose(Nn,ra,ia),e.add(Za,u)}function Ct(e,o=0){return o===1?new je(A(e,.04,.075),A(e,.12,.2),A(e,.03,.055)):o===2?new je(A(e,.09,.15),A(e,.18,.27),A(e,.045,.08)):new je(A(e,.05,.11),A(e,.15,.27),A(e,.03,.065))}function uo(e){return new je(A(e,.55,.78),A(e,.015,.05),A(e,.2,.36))}function jc(e,o,t,n,s=[]){const r=new D0;r.name="foliage";const a=Ye(20261212),l=new G0(Vs(),e.leaves),u=new G0(Vs(.55),e.leaves),c=new G0(Vs(.7),e.leaves),i=new G0(Ra(3),e.bracts),f=new G0(Ra(5),e.bracts,!1),h=new G0(Wc(),e.fronds),m=new G0(Lc(),e.fronds),d=new G0(qa(.16),e.fronds),p=new G0(qa(.05,.2),e.leaves,!1),v=[],y=[],x=new G0(Ra(3),e.bracts,!1),g=new G0(Vs(.5),e.bark,!1),S=new G0(qa(.035,.15),e.leaves,!0),k=Ye(4242),P=new et,z=[],w=[],E=[],D=[],U=[],O=[],j=Math.max(.3,t),W=(b,M,G,I,C,R,F,N,X=z)=>{const V=Math.hypot(I-b,C-M,R-G),se=new A0(N,F,V,7,1,!0);se.translate(0,V/2,0);const xe=new $(I-b,C-M,R-G).normalize();se.applyQuaternion(new zo().setFromUnitVectors(new $(0,1,0),xe)),se.translate(b,M,G),X.push(se)},ne=(b,M)=>.055*Math.sin(18*b.x+13*b.y+22*b.z+M),ce=(b,M,G,I,C)=>{const R=new vo(I,I>.3?2:1),F=R.getAttribute("position");for(let N=0;N<F.count;N++){const X=new $().fromBufferAttribute(F,N),V=1+ne(X,b);F.setXYZ(N,X.x*V,X.y*V*C,X.z*V)}R.translate(b,M,G),v.push(R)},oe=(b,M,G,I,C,R,F=l,N=.09,X,V=a)=>{ce(b,M,G,I*.94,.85);const se=Math.round(C*j);for(let xe=0;xe<se;xe++){const ve=V()*2-1,Pe=V()*Math.PI*2,ge=I*(.79+.14*Math.cbrt(V())),ze=Math.sqrt(1-ve*ve)*Math.cos(Pe),Ee=Math.sqrt(1-ve*ve)*Math.sin(Pe),We=b+ze*ge,He=M+ve*ge*.85,nt=G+Ee*ge;if(!(He<.02))if(X&&V()<X.frac)rt(X.sc,We,He,nt,V()*6,V()*6,V()*6,X.size*A(V,.7,1.3),X.col());else{const pt=Math.atan2(ze,Ee);rt(F,We,He,nt,Math.acos(Math.max(-1,Math.min(1,ve)))+A(V,-.5,.5),pt+A(V,-.6,.6),A(V,-.6,.6),N*A(V,.75,1.25),Ct(V,R))}}};for(const b of s){const M=b.hall?Jo([l.mats,l.cols,v]):void 0;oe(b.x,b.y,b.z,b.r,Math.round(b.n*1.6),1,l,.092,b.flower==="red"?{col:()=>new je(.72,A(a,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),M==null||M()}const _=Ye(2520),H=(b,M,G,I,C,R,F,N)=>{const X=ke+(I+G)/2,[V,se]=B(Ae,b,M),xe=ke+G+.04;W(V,ke+(b===8.25?.43:.28),se,V,xe,se,.029,.019);for(const We of[-1,1]){const[He,nt]=B(Ae,b+C*We*.45,M+R*We*.4);W(V,xe,se,He,X,nt,.017,.007)}const ve=new vo(1,4),Pe=ve.getAttribute("position"),ge=We=>Math.sign(We)*Math.pow(Math.abs(We),b===8.25?.72:.51);for(let We=0;We<Pe.count;We++){const He=Pe.getX(We),nt=Pe.getY(We),pt=Pe.getZ(We),vt=Math.sin(He*7+nt*6+pt*5+b*M),Le=b===8.25?1+.095*vt+.075*Math.cos(10*pt-5*He+M)+.08*nt:1+.047*vt,[ht,Et]=B(Ae,b+ge(He)*C*Le,M+F*nt+ge(pt)*R*Le*(.94+.1*nt));Pe.setXYZ(We,ht,X+(ge(nt)*Le+F*pt*2)*(I-G)/2,Et)}ve.computeVertexNormals(),v.push(ve);const ze=new $,Ee=new $;for(let We=0;We<N*j;We++){const He=Math.floor(_()*Pe.count/3)*3;ze.fromBufferAttribute(Pe,He).lerp(Ee.fromBufferAttribute(Pe,He+1),_()),ze.lerp(Ee.fromBufferAttribute(Pe,He+2),_()**2);const nt=Math.atan2(ze.x-V,ze.z-se)+A(_,-.85,.85),pt=Math.PI/2-(ze.y-X)*1.8+A(_,-.7,.7),vt=j0.smoothstep((ze.y-X)/(I-G),.11,.46),Le=Ct(_,1).multiplyScalar(A(_,.55,1.22)+(ze.y-X)*.45);b===8.25&&Le.multiplyScalar(.57+.23*vt),Le.multiply(new je(.71+1.85*vt,.77+1.21*vt,.78+.24*vt)),rt(l,ze.x,ze.y,ze.z,pt,nt,_()*6.28,A(_,.055,We%9===0?.19:.12),Le)}};H(8.25,-1,.49,1.36,.41,.42,-.065,1450),H(8.25,1,.47,1.16,.42,.47,.087,1450),H(9.55,-.91,.34,1.22,.72,.31,-.02,1300),H(10.08,.92,.35,1.37,.73,.37,.02,1550),H(11.15,-.93,.35,1.36,.73,.3,.015,1300),H(11.55,.94,.35,1.48,.68,.36,-.03,1500);const ee=Ye(2202),[te,Ge]=B(Ae,9.66,-.94),Re=ke+1.99,[ot,ft]=B(Ae,9.636,-.93);W(ot,ke+.28,ft,te,Re,Ge,.055,.034);const St=new Qn(1,1,1,9),_t=St.getAttribute("position");for(let b=0;b<_t.count;b++){const M=Math.floor(b/2)/9;_t.setXYZ(b,_t.getX(b)*.043*(1-M**3),.26*M-1.06*M*M,.45*(1-(1-M)**2))}St.computeVertexNormals();const It=new G0(St,e.fronds),zt=Ye(2519);for(let b=0;b<86;b++){const M=b%5===0,G=M?A(zt,-1.65,-1.16):A(zt,-.41,.18),I=b*2.4,C=A(zt,-.42,.42),R=M?A(zt,.39,.69):A(zt,.7,1.14),N=-(Ae.cx*Math.sin(I)+Ae.cz*Math.cos(I))*(.45*Math.cos(G)-.8*Math.sin(G)),X=(Ut.hw-.97)/Math.max(.01,N);rt(It,te,Re,Ge,G,I,C,Math.min(R,X),Ct(zt,2).multiplyScalar(A(zt,.32,1.02)))}for(let b=0;b<290;b++)ee();for(const b of[-1,1]){const[M,G]=B(Ae,b<0?11.15:11.55,b*.94),I=ke+2.44;W(M,ke+.25,G,M,I,G,.046,.025);for(let C=0;C<8;C++){const R=C===0,F=A(ee,10,12.8),N=b*A(ee,.23,1),X=A(ee,3.24,3.61),[V,se]=R?B(Ae,b<0?10.48:11.06,b<0?-.17:.09):B(Ae,F,N),xe=R?b<0?3.5:3.38:X;W(M,I,G,V,xe,se,.021,.006),oe(V,xe,se,A(ee,.24,.43),240,2,l,.12,{col:()=>uo(ee),frac:.027,sc:i,size:.054},ee)}}const bt=Ye(2521);for(const b of[-1,1]){const[M,G]=B(Ae,b<0?11.15:11.55,b*.94),[I,C]=B(Ae,b<0?10.35:10.83,b*.17),R=ke+2.75;W(M,ke+2.44,G,I,R,C,.018,.009);for(let F=0;F<7;F++){const N=.22+.13*F,X=[M+(I-M)*N,R-.31*(1-N),G+(C-G)*N],V=b<0?10.5:11,[se,xe]=B(Ae,V+A(bt,-.32,.32),b*(.64-.79*N+A(bt,-.14,.14))),ve=A(bt,2.82,3.13);W(...X,se,ve,xe,.008,.002);for(let Pe=0;Pe<56*j;Pe++){const ge=A(bt,.18,1);rt(l,X[0]+ge*(se-X[0]),X[1]+ge*(ve-X[1]),X[2]+ge*(xe-X[2]),A(bt,.3,2.95),Pe*2.4,bt()*6.28,A(bt,.068,.145),Ct(bt,2).multiplyScalar(A(bt,.7,1.65)))}}}for(const b of[-1,1]){const M=t0.a0+(b<0?1.7:1.1),[G,I]=B(Ae,M,b*(t0.path+.14)),C=ke+.49;W(G,ke,I,G,C,I,.032,.019);for(let R=0;R<5;R++){const[F,N]=B(Ae,M+A(ee,-.35,.35),b*A(ee,.5,1.02)),X=C+A(ee,.08,b<0?.86:.49);W(G,C,I,F,X,N,.014,.005),oe(F,X,N,A(ee,.18,.32),118,2,l,.115,void 0,ee)}}const kt=Ye(3164),{from:o0,to:s0}=h0.lane,yt=Dt(s0,[s0[0]-o0[0],s0[1]-o0[1]]),a0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],De=[];for(const[b,[M,G,I,C]]of a0.entries()){const[R,F]=B(yt,-M,G),N=I+A(kt,-.04,.04);W(R,0,F,R,N,F,.078,.055);const X=b===1||b===3;if(X){De.push(new $(R,N,F));const V=new sr(.055,7,-Math.PI/2);z.push(V.rotateX(-Math.PI/2).translate(R,N,F))}for(let V=0;V<19;V++){const se=(V<6?.15:.66)+kt()*.61,xe=C*A(kt,.64,1.04),ve=Ct(kt,2);X&&ve.multiplyScalar(V<6?.71:.52),rt(h,R,N,F,-se,2.4*V+b,.19*Math.sin(3*b+V),xe,ve)}}const tt=Ye(28002967);for(const{x:b,y:M,z:G}of De){const I=tt()*Math.PI*2;for(let C=0;C<24;C++){const R=C/23,F=1.07+1.43*R+A(tt,-.18,.18),N=I+2.4*C+A(tt,-.24,.24),X=A(tt,-.5,.5),V=A(tt,.33,.435),se=Ct(tt,2).multiplyScalar(A(tt,.37,.65));se.r*=1+.37*R,rt(h,b,M,G,-F,N,X,V,se)}}for(const b of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[G,I]=B(Qt,M,b*.97);for(const C of[-.23,0,.23])for(let R=0;R<32;R++)rt(d,G+C*Qt.ax,.313,I+C*Qt.az,-A(kt,.18,1.35),2.4*R,0,A(kt,.25,.49),Ct(kt,2).multiplyScalar(R%4?1:2.4))}const Mt=xn.trees[0],[dt,wt]=Mt.point,f0=Jo([l.mats,l.cols,v]);oe(dt,1.65,wt,.65,820,1,l,.08),f0(),U.push({x:dt,z:wt,r:.14});const jt=(b=!1)=>Jo([...[l,u,c,i,f,h,m,d,p,x,g,S].flatMap(M=>[M.mats,M.cols]),...b?[]:[U,O],v,y,z,E,D,P.idx]),Ht=Dt(Ot.origin,Ot.along),Ke=o.beds;for(let b=0;b<Ke.length;b++){const M=Ke[b];if(M.width<.3)continue;const[G,I]=Qe(R0,M.x,M.z),C=G>.7&&G<2.2&&I<0&&I>-1.55,[R,F]=Qe(Ae,M.x,M.z),N=M.lane==="elena-north"&&Math.abs(R+2.86)<.12&&Math.abs(F)<2.42,[X,V]=Qe(Ht,M.x,M.z),se=M.lane==="cervantes"&&Math.abs(X-.72)<.1&&Math.abs(V+.6)<.1,xe=M.lane==="cervantes"&&Math.abs(X+1.08)<.1&&Math.abs(V+.6)<.1,ve=se||xe?Jo([v,y,l.mats,l.cols,f.mats,f.cols]):N?jt(!0):M.lane==="cervantes"&&(C||ja(M.x,M.z))?jt():void 0,Pe=M.lane==="cervantes"&&Math.abs(V+.6)<.1&&X>-1.8&&X<-1.4,ge=l.mats.length,ze=f.mats.length,Ee=v.length,We=y.length,He=Ke[b-1];He&&He.lane===M.lane&&Math.hypot(He.x-M.x,He.z-M.z)<.9;const nt=Math.floor(M.s/6.5)+(M.nx>0?100:0),pt=Ye(nt*7919+M.lane.length*31)(),vt=M.width;{const Le=Math.min(.42,vt*.55),ht=[new je(.85,.8,.72),new je(.75,.22,.42),new je(.45,.3,.75),new je(.9,.55,.08)][Math.floor(Ye(nt*31+7)()*4)];vt>.8&&b%3===1&&oe(M.x,.45,M.z,Math.min(.5,vt*.4),180,0,l,.08),oe(M.x,.18,M.z,Le,150,0,l,.07,{col:()=>ht.clone().multiplyScalar(A(a,.8,1.1)),frac:.16,sc:f,size:.026})}{const Le=M.lane==="garden"?ke:0,ht=-M.nz,Et=M.nx;if(b%2===0&&vt>.35){const Nt=new Os(1,12,6,0,Math.PI*2,0,Math.PI/2);Nt.scale(Math.min(.6,vt*.6),.2+.06*k(),.45),Nt.rotateY(Math.atan2(M.nx,M.nz)),Nt.translate(M.x,Le+.08,M.z),y.push(Nt);const u0=Ye(b*977+nt)();if(u0<.5){const n0=Math.min(.62,vt*.5)*A(k,.85,1.15);if(oe(M.x,Le+.14+n0*.75,M.z,n0,560,0,l,.095,k()<.35?{col:()=>new je(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,k),M.lane==="elena-north"&&M.nx<0&&Math.abs(M.s-29.25)<.1){const $t=Ye(2461),i0=new $(0,1,0);for(let C0=0;C0<Math.round(560*Math.sqrt(j));C0++){const w0=A($t,-.63,1),lo=$t()*Math.PI*2,ho=Math.sqrt(1-w0*w0),eo=new $(ho*Math.cos(lo),w0,ho*Math.sin(lo)),L0=eo.clone().multiplyScalar(.94*n0);L0.multiplyScalar(.94+ne(L0,M.x));const ls=new $(M.x+L0.x,Le+.14+n0*.75+.85*L0.y,M.z+L0.z);for(let hs=0;hs<4;hs++){const dn=lo+2.4*hs,G1=eo.clone().add(new $(.71*Math.cos(dn),A($t,-.28,.68),.71*Math.sin(dn))).normalize();ra.setFromUnitVectors(i0,G1).multiply(new zo().setFromAxisAngle(i0,$t()*Math.PI)),ia.setScalar(A($t,.082,.132)),u.add(Za.compose(ls,ra,ia),Ct($t,1).multiplyScalar(A($t,.72,1.62)))}}}}else if(u0<.72){const n0=u0>.56,$t=Math.round(120*j);for(let i0=0;i0<$t;i0++){const C0=k()*Math.PI*2,w0=Math.sqrt(k())*Math.min(.32,vt*.4),lo=M.x+Math.cos(C0)*w0,ho=M.z+Math.sin(C0)*w0,eo=A(k,.5,.9)*(1-w0*.8),L0=new je(A(k,.12,.2),A(k,.2,.28),A(k,.12,.18));rt(S,lo,Le+.1,ho,A(k,-.35,.35)+(w0>.2?.2:0),k()*6.3,A(k,-.3,.3),eo,L0),n0&&k()<.45&&rt(f,lo+A(k,-.03,.03),Le+.1+eo*.95,ho+A(k,-.03,.03),k()*6,k()*6,k()*6,.022,new je(A(k,.32,.42),A(k,.2,.26),A(k,.62,.78)))}}else{for(let $t=0;$t<16;$t++){const i0=$t/16*Math.PI*2+k()*.3,C0=$t<5?A(k,.15,.4):A(k,.6,1.15),w0=new je(A(k,.17,.22),A(k,.26,.32),A(k,.22,.27));rt(d,M.x,Le+.16,M.z,-C0,i0,0,A(k,.75,1),w0)}U.push({x:M.x,z:M.z,r:.3})}}const Kt=Math.round(A(k,2,6)*j);for(let Nt=0;Nt<Kt;Nt++){const u0=vt/2+.16+Math.pow(k(),2)*.4,n0=A(k,-.35,.35),$t=M.x-M.nx*u0+ht*n0,i0=M.z-M.nz*u0+Et*n0;k()<.7?rt(x,$t,Le+.004,i0,-Math.PI/2+A(k,-.2,.2),k()*6.3,0,A(k,.025,.04),uo(k)):rt(g,$t,Le+.006,i0,-Math.PI/2+A(k,-.25,.25),k()*6.3,0,A(k,.05,.08),new je(A(k,.45,.6),A(k,.3,.4),A(k,.12,.18)))}}if(pt<.2){const Le=.75+.35*Ye(nt*13)(),ht=new os(.62,Le,Math.min(vt,.95)*.9);ht.lookAt(new $(M.nx,0,M.nz)),ht.translate(M.x,Le/2,M.z),v.push(ht);const Et=340;for(let Kt=0;Kt<Et*j;Kt++){const Nt=a(),u0=A(a,-.3,.3),n0=Math.min(vt,.95)*.45,$t=Nt<.35?A(a,-n0,n0):(Nt<.7?-1:1)*(n0-.002),i0=M.x-M.nz*u0+M.nx*$t,C0=M.z+M.nx*u0+M.nz*$t,w0=Nt<.35?Le-.002:A(a,.05,Le);rt(u,i0,w0,C0,A(a,-1.5,1.5),a()*6.3,A(a,-1,1),.065*A(a,.8,1.2),Ct(a,1))}}else if(pt<.62){if(b%2===0){const Le=Math.min(.55,vt*.55),ht=pt<.52;oe(M.x,Le*.95,M.z,Le,160,0,l,.07,ht?{col:()=>new je(A(a,.3,.4),A(a,.45,.55),A(a,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new je(.75,A(a,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(pt<.8){if(b%2===0){const Le=Math.round(16*j);for(let ht=0;ht<Le;ht++){const Et=a()*Math.PI*2,Kt=A(a,.3,1.1);rt(c,M.x+A(a,-.2,.2),A(a,.05,.3),M.z+A(a,-.2,.2),-Kt,Et,0,A(a,.22,.38),Ct(a,0))}}}else if(pt<.88&&b%6===0&&vt>.6){for(let Le=0;Le<3;Le++){const ht=Le/3*Math.PI*2+a(),Et=A(a,.38,.5);oe(M.x+Math.cos(ht)*.22,Et*.95+A(a,0,.25),M.z+Math.sin(ht)*.22,Et,200,0,l,.075,{col:()=>new je(.9,.86,.78),frac:.05,sc:f,size:.02})}U.push({x:M.x,z:M.z,r:.35})}else oe(M.x,.18,M.z,.3,90,0,l,.07);if(Pe){const[Le,ht]=B(Ht,-1.88,-.6),Et=.63,Kt=new k0().makeScale(Et,Et,Et).setPosition(Le-Et*M.x,.025,ht-Et*M.z);for(const Nt of[...v.slice(Ee),...y.slice(We)])Nt.applyMatrix4(Kt);for(const Nt of[...l.mats.slice(ge),...f.mats.slice(ze)])Nt.premultiply(Kt)}ve==null||ve()}const T=(b,M=w)=>{const G=new Ts(b.map(([se,xe,ve])=>{const[Pe,ge]=B(Ae,se,xe);return new $(Pe,ve,ge)})),I=G.getLength(),C=b.length*3,R=10,F=new As(G,C,1,R),N=F.getAttribute("position"),X=F.getAttribute("normal"),V=new $;for(let se=0;se<=C;se++){const xe=se/C;G.getPointAt(xe,V);const ve=G.getUtoTmapping(xe,xe*I)*(b.length-1),Pe=Math.min(b.length-2,Math.floor(ve)),ge=j0.lerp(b[Pe][3],b[Pe+1][3],ve-Pe);for(let ze=0;ze<=R;ze++){const Ee=se*(R+1)+ze,We=ge*(1+.075*Math.sin(6*Math.PI*ze/R+3*xe));N.setXYZ(Ee,V.x+We*X.getX(Ee),V.y+We*X.getY(Ee),V.z+We*X.getZ(Ee))}}return M.push(F),G},Y=[],J=b=>T(b.map(([M,G,I,C])=>{const[R,F]=Qe(Ae,dt+M,wt+G);return[R,F,I,C]}),Y);J([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022]]);const K=Ye(23422540);for(let b=0;b<7;b++){const M=b*2.4,G=Math.sin(M),I=Math.cos(M);b<3&&J([[0,.006,.228,.028],[G*.075,I*.075,.119,.026],[G*.125,I*.125,.067,.009]]);const C=A(K,1.42,1.68);J([[.014,.01,1.01+b*.018,.033],[G*.148,I*.148,1.18+b*.024,.021],[G*.32,I*.32,C,.008]])}const le=new vo(1,5),Z=le.getAttribute("position");for(let b=0;b<Z.count;b++){const M=Z.getX(b),G=Z.getY(b),I=Z.getZ(b),C=.475+.024*Math.sin(10*M+4*I)+.017*Math.cos(13*I-7*G)+.03*G;Z.setXYZ(b,dt+M*C,1.71+G*C*.91,wt+I*C)}v.push(le);const Q=new $,fe=new $;for(let b=0;b<Math.round(650*j);b++){const M=3*Math.floor(K()*Z.count/3);Q.fromBufferAttribute(Z,M).lerp(fe.fromBufferAttribute(Z,M+1),K()),Q.lerp(fe.fromBufferAttribute(Z,M+2),1-Math.sqrt(K()));const G=Math.atan2(Q.x-dt,Q.z-wt),I=Math.acos(j0.clamp((Q.y-1.71)/.48,-1,1)),C=Q.clone().add(new $(Q.x-dt,Q.y-1.71,Q.z-wt).normalize().multiplyScalar(A(K,.044,.103)));W(Q.x,Q.y,Q.z,C.x,C.y,C.z,.005,.002,Y);for(let R=0;R<4;R++){fe.lerpVectors(Q,C,(R+1)/4);const F=Ct(K,2).multiplyScalar(A(K,.61,1.44));F.r*=1.38,rt(l,fe.x,fe.y,fe.z,I+A(K,-.85,.85),G+A(K,-1.1,1.1),K()*6.28,A(K,.056,.091),F)}}const de=Ye(2538);for(let b=0;b<22;b++){const M=2.45-b*.228,[G,I]=B(Ae,-2.49+.01*M,M),C=A(de,.275,.33);W(G,0,I,G,C,I,.022,.012,w),oe(G,C,I,.166,91,1,u,.061,void 0,de);const[R,F]=B(Ae,-3.18+.01*M,M);W(R,0,F,R,.145,F,.014,.007,w),oe(R,A(de,.135,.235),F,.17,48,1,l,.081,void 0,de)}const pe=Ye(22032),[be,q]=B(Ae,-2.96,.36);for(let b=0;b<8;b++){const M=A(pe,-3.05,-2.82),G=.045+b*.084,[I,C]=B(Ae,M,G),R=A(pe,.68,.85)-.28*Math.abs(G-.38);W(be,0,q,I,R,C,.017,.006,w);for(let F=0;F<3;F++){const N=.33+F*.23,[X,V]=B(Ae,M+A(pe,-.055,.078),G+A(pe,-.045,.045)),se=R*N+.105;W(be+(I-be)*N,R*N,q+(C-q)*N,X,se,V,.006,.002,w),oe(X,se,V,A(pe,.112,.156),52,F===2?2:1,l,.084,void 0,de)}}{((I,C,R,F,N)=>{for(let X=0;X<N*j;X++){const V=k()*C,xe=(k()<.5?-1:1)*(R-.03-Math.pow(k(),3)*.4),ve=I.ox+I.ax*V+I.cx*xe,Pe=I.oz+I.az*V+I.cz*xe;k()<.62?rt(x,ve,F+.006,Pe,-Math.PI/2+A(k,-.45,.45),k()*6.3,A(k,-.3,.3),A(k,.04,.065),uo(k).multiplyScalar(A(k,.85,1.25))):rt(g,ve,F+.012,Pe,-Math.PI/2+A(k,-.6,.6),k()*6.3,A(k,-.6,.6),A(k,.07,.11),new je(A(k,.42,.58),A(k,.28,.38),A(k,.1,.16)))}})(Yt,m0,At,lt,64);const M=Ye(60613);((I,C,R,F,N,X)=>{for(let V=0;V<X;V++){const se=A(M,C,R),ve=(V%2===0?-1:1)*(F-A(M,.28,.8)),Pe=Math.round(A(M,7,15));for(let ge=0;ge<Pe;ge++){const ze=Math.pow(M(),.7)*A(M,.16,.32),Ee=M()*Math.PI*2,We=se+Math.cos(Ee)*ze*1.6,He=Math.max(-F+.22,Math.min(F-.22,ve+Math.sin(Ee)*ze)),nt=I.ox+I.ax*We+I.cx*He,pt=I.oz+I.az*We+I.cz*He;if(M()<.72)rt(x,nt,N+.006+ge*4e-4,pt,-Math.PI/2+A(M,-.3,.3),M()*6.3,A(M,-.25,.25),A(M,.075,.11),uo(M).multiplyScalar(A(M,1,1.3)));else{const Le=M()<.5?new je(A(M,.5,.62),A(M,.33,.42),A(M,.1,.15)):new je(A(M,.32,.42),A(M,.2,.26),A(M,.08,.12));rt(g,nt,N+.02,pt,-Math.PI/2+A(M,-.7,.7),M()*6.3,A(M,-.9,.9),A(M,.11,.16),Le)}}}})(Yt,1,m0-.3,At,lt,3)}for(const b of o.climbers){const M=b.q[0]-b.p[0],G=b.q[1]-b.p[1],I=Math.hypot(M,G);if(I<1)continue;const C=M/I,R=G/I,[F,N]=K0(...b.p),X=F>29&&F<29.6&&N<-1.7&&N>-2.1,V=F>8&&F<26.1&&Math.abs(N)<2.3||X?jt():void 0,[se,xe]=Qe(Ae,...b.p),ve=Math.hypot(se+3.384,xe-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(b.top-1.95)<.01,Pe=Math.max(1,Math.floor(I/3.2));for(let ge=0;ge<Pe;ge++){if(a()>.8&&b.base===void 0)continue;const ze=(ge+.5)*(I/Pe)+(b.base===void 0?A(a,-.6,.6):0),Ee=b.base===void 0?A(a,1.4,2.6):I,We=b.p[0]+C*(b.stemAt??ze)+b.n[0]*.12,He=b.p[1]+R*(b.stemAt??ze)+b.n[1]*.12;if(n(We,He,.05))continue;const nt=ve&&ge===0?jt():void 0,pt=0;W(We-b.n[0]*.06,pt,He-b.n[1]*.06,We-b.n[0]*.04,b.top*.7,He-b.n[1]*.04,.045,.028);for(let Le=0;Le<2;Le++){const ht=A(a,-.5,.5);a(),W(We-b.n[0]*.04,b.top*.45,He-b.n[1]*.04,We+C*ht-b.n[0]*.03,b.top-A(a,.3,.6),He+R*ht-b.n[1]*.03,.018,.01)}const vt=Math.round(Ee*62*j);for(let Le=0;Le<vt;Le++){const ht=A(a,-.5,.5)*Ee,Et=Math.pow(a(),.7),Kt=b.top+.2-Et*(b.base===void 0?Math.min(2.4,b.top*.85):b.top-b.base)*(.55+.45*Math.cos(ht*1.4));if(Kt<.25)continue;const Nt=.08+A(a,0,.3)*(1-Et*.6)+(Kt>b.top-.25?A(a,-.35,.05):0),u0=A(a,.14,.26),n0=a(),$t=Math.round(A(a,14,26)),i0=uo(a);n0<.25&&i0.setRGB(A(a,.42,.55),A(a,.01,.03),A(a,.08,.14));for(let C0=0;C0<$t+14;C0++){const w0=A(a,-1,1)*u0,lo=A(a,-1,.6)*u0,ho=A(a,-.4,1)*u0,eo=b.p[0]+C*(ze+ht+w0)+b.n[0]*(Nt+ho),L0=Kt+lo,ls=b.p[1]+R*(ze+ht+w0)+b.n[1]*(Nt+ho);if(!(L0<.15)&&!(n(eo,ls,-.05)&&L0<2))if(C0<$t){const hs=i0.clone().multiplyScalar(A(a,.8,1.15));rt(i,eo,L0,ls,a()*6,a()*6,a()*6,A(a,.045,.07),hs)}else rt(l,eo,L0,ls,a()*6,a()*6,a()*6,A(a,.08,.12),Ct(a,1))}}for(const Le of[1.2,2,2.8]){if(b.base!==void 0||Le>b.top-.15||Le<pt+.3)continue;const ht=b.p[0]+C*ze+b.n[0]*.035,Et=b.p[1]+R*ze+b.n[1]*.035;P.obox(ht,Et,C,R,Ee+.4,.008,Le-.004,Le+.004)}nt==null||nt(),O.push({x:We,z:He,kind:"cicada"})}if(ve){const ge=Ye(2203),ze=Ye(22033),Ee=(We,He,nt=!1)=>{const pt=T(We.map(([vt,Le],ht)=>{const[Et,Kt]=Qe(Ae,b.p[0]+C*vt+b.n[0]*.094,b.p[1]+R*vt+b.n[1]*.094);return[Et,Kt,Le,He*.77**ht]}));for(let vt=1;vt<We.length;vt++)if(!(We[vt][1]<.9))for(let Le=0;Le<4;Le++){const ht=pt.getPoint((vt-1+(Le+.85)/4)/(We.length-1)),Et=(Le%2?-1:1)*A(ze,.065,.19),Kt=A(ze,.032,.125),Nt=ht.clone().add(new $(C*Et+b.n[0]*Kt,A(ze,-.14,.09),R*Et+b.n[1]*Kt));W(ht.x,ht.y,ht.z,Nt.x,Nt.y,Nt.z,.004,.0015,w);for(let u0=0;u0<Math.round(17*j);u0++){const{x:n0,y:$t,z:i0}=ht.clone().lerp(Nt,ge());nt&&u0%5===0&&rt(i,n0,$t,i0,ge()*6,ge()*6,ge()*6,.063,uo(ge)),rt(l,n0,$t,i0,A(ge,.2,2.9),ge()*6.28,ge()*6.28,A(ge,.082,.153),Ct(ge,1).multiplyScalar(A(ge,.4,.95)))}}};Ee([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Ee([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Ee([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Ee([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Ee([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Ee([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Ee([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Ee([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Ee([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Ee([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Ee([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}V==null||V()}const L=(b,M,G,I,C)=>{if(n(b,M,.3))return;const R=Ye(Math.round(b*1009+M*1709)),F=Ye(Math.round(M*1777+b*379)),N=new $(b+A(R,-.14,.14),G*.49,M+A(R,-.14,.14));W(b,0,M,N.x,N.y,N.z,.16,.11);const X=C?6:5;for(let V=0;V<=X;V++){const se=V*2*Math.PI/X+A(R,-.25,.25),xe=V===X?0:I*A(R,.36,.52),ve=new $(b+Math.cos(se)*xe,G*(V===X?.87:A(R,.65,.78)),M+Math.sin(se)*xe);W(N.x,N.y,N.z,ve.x,ve.y,ve.z,.084,.043);for(let Pe=0;Pe<6;Pe++){const ge=se+Pe*2.4,ze=I*A(R,.11,.27),Ee=ve.clone().add(new $(ze*Math.cos(ge),I*A(R,-.025,.21),ze*Math.sin(ge)));W(ve.x,ve.y,ve.z,Ee.x,Ee.y,Ee.z,.034,.012);const We=I*A(R,.14,.21);ce(Ee.x,Ee.y,Ee.z,We*.82,.84);for(let He=0;He<18;He++){const nt=He*2.4+ge,pt=(He+.5)/9-1,vt=Math.sqrt(1-pt*pt),Le=new $(Math.cos(nt)*vt,pt*.84,Math.sin(nt)*vt).multiplyScalar(We),ht=Ee.clone().addScaledVector(Le,.53),Et=Ee.clone().add(Le);W(Ee.x,Ee.y,Ee.z,Et.x,Et.y,Et.z,.011,.004);for(let Kt=0;Kt<Math.ceil(6+6*j);Kt++){const Nt=Et.clone().lerp(ht,F()*.42);rt(l,Nt.x,Nt.y,Nt.z,A(F,.55,2.25),Math.PI/2-nt+A(F,-1.35,1.35),A(F,-.75,.75),A(F,.1,.18),Ct(F,Pe%3===0?2:0))}}}}U.push({x:b,z:M,r:.3}),O.push({x:b,z:M,kind:"cicada"})},re=(b,M,G)=>{const I=b+A(a,-.4,.4),C=M+A(a,-.4,.4);W(b,0,M,I,G,C,.26,.2,E),W(I,G-.6,C,I,G+.15,C,.3,.34,E);const R=26;for(let F=0;F<R;F++){const N=F%3===0,X=N?A(a,.35,.75):A(a,-.45,.1),V=F*2.399+a()*.25;rt(m,I,G+(N?.12:0),C,X,V,A(a,-.15,.15),(N?.75:1)*A(a,.9,1.15),Ct(a,2))}U.push({x:b,z:M,r:.35})},we=(b,M,G)=>{W(b,0,M,b,G*.3,M,.12,.1);const I=new A0(.06,.5,G-.7,10,6),C=I.getAttribute("position");for(let F=0;F<C.count;F++){const N=C.getY(F)/(G-.7)+.5,X=Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(C.getZ(F),C.getX(F)),se=X*(.9+.15*Math.sin(V*5+N*9));C.setXYZ(F,Math.cos(V)*se,C.getY(F),Math.sin(V)*se)}I.computeVertexNormals(),I.translate(b,.7+(G-.7)/2,M),v.push(I);const R=Math.round(1700*j);for(let F=0;F<R;F++){const N=a(),X=.6+N*(G-.6),V=.55*Math.sin(Math.min(1,(1-N)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,se=a()*Math.PI*2;rt(u,b+Math.cos(se)*V,X,M+Math.sin(se)*V,A(a,-1.2,0),se+Math.PI/2,A(a,-.5,.5),A(a,.13,.18),Ct(a,1))}},[ae,Se]=B(Ae,-2.93,-.24);if(!n(ae,Se,.3)){const b=Ye(22031);T([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),T([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const M=Ye(22034);for(const G of[-1,1]){const I=G<0?-.88:.36,C=G<0?2.24:2.56;for(let R=0;R<5;R++){const F=A(b,-3.05,-2.42),N=G*(.32+R*.29),X=A(b,2.71,3.16),V=T([[-2.86,I,C,.033],[(F-2.86)/2,I*.45+N*.55,C+(X-C)*.37,.021],[F,N,X,.008]]),[se,xe]=B(Ae,F,N);oe(se,X,xe,A(b,.26,.41),162,1,l,.155,void 0,M);const ve=V.getPoint(.64),[Pe,ge]=B(Ae,F+.115,N+G*.09),ze=Math.max(2.45,X-.28);W(ve.x,ve.y,ve.z,Pe,ze,ge,.014,.003,w),oe(Pe,ze,ge,A(b,.124,.195),59,1,l,.14,void 0,M)}}}L(-149.3,37,4.6,2.6,!0),L(-147.2,42.8,4.2,2.4,!0),L(-168.46,11.7,6,3.4,!1),L(-163,15.9,5.2,3,!1),L(-175.35,7,4.4,3,!0),L(-158.37,62.56,4,2.2,!0),L(-139,47,5,3,!1),L(-166.5,79.7,4.2,2.4,!0);const Ne=jt();re(-188.4,75.6,9),Ne();for(const[b,M,G]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])re(b,M,G);for(const[b,M,G]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])we(b,M,G);const Ze=(b,M,G)=>{for(let C=0;C<34;C++){const R=C/34,F=.15+R*1.15,N=new je(A(a,.1,.14),A(a,.2,.25),A(a,.15,.19));rt(d,b,.04,M,-F,C*2.399+a()*.2,0,G*(1.05-R*.45)*A(a,.9,1.1),N)}U.push({x:b,z:M,r:.35*G+.2})},ie=(b,M,G=1)=>{for(let I=0;I<12;I++){const C=a()*6.3,R=A(a,.1,.6);W(b,0,M,b+Math.sin(C)*Math.sin(R)*.5*G,Math.cos(R)*.5*G,M+Math.cos(C)*Math.sin(R)*.5*G,.012*G,.01*G),rt(d,b+Math.sin(C)*Math.sin(R)*.5*G,Math.cos(R)*.5*G,M+Math.cos(C)*Math.sin(R)*.5*G,-R-.2,C,A(a,-.3,.3),A(a,.5,.75)*G,Ct(a,0))}for(let I=0;I<4;I++){const C=b+A(a,-.25,.25),R=A(a,.85,1.1)*G,F=M+A(a,-.25,.25);W(b,0,M,C,R,F,.009*G,.005*G),rt(f,C,R,F,0,a()*6,1.4,.06,new je(.8,.28,.03))}U.push({x:b,z:M,r:.4})};re(-169.9,11.6,5.4),re(-169.7,28.4,4.3),ie(-178.87,26.5,2.4),ie(-178.15,26.19,2.1),ie(-172.2,28.4),Ze(-178,28.1,.75),Ze(-183.1,12.5,.9),Ze(-169.4,12.2,.7);const he=(b,M,G,I,C,R,F=0)=>{const N=Math.hypot(G-b,I-M),X=(G-b)/N,V=(I-M)/N,se=new os(N-F,C-.08,R-.1);se.rotateY(-Math.atan2(V,X)),se.translate((b+G-F*X)/2,(C-.08)/2,(M+I-F*V)/2),v.push(se);const xe=Math.round(N*R*260*j);for(let ve=0;ve<xe;ve++){const Pe=A(a,0,N-F),ge=a();let ze=A(a,-.5,.5)*R,Ee=A(a,.05,C);ge<.4?Ee=C+A(a,-.04,.02):ze=(ge<.7?-.5:.5)*R+A(a,-.03,.03),rt(u,b+X*Pe-V*ze,Ee,M+V*Pe+X*ze,A(a,-1.5,1.5),a()*6.3,A(a,-1,1),.07*A(a,.8,1.2),Ct(a,1))}for(let ve=.3;ve<N-F;ve+=.6)U.push({x:b+X*ve,z:M+V*ve,r:R*.5+.05})};for(const[b,M,G]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const I=b<=.2?jt(!0):void 0;he(...B(Gt,b,1.23),...B(Gt,M,1.23),G,.59);for(let C=b+.28;C<M;C+=.47){const[R,F]=B(Gt,C,1.11);oe(R,G-.1,F,.24,95,0,l,.072,{col:()=>new je(.36,.45,.84),frac:.24,sc:f,size:.043})}I==null||I()}{const b=Ye(22862540),M=new os(2,2,2,27,9,6).toNonIndexed(),G=M.getAttribute("position");for(let R=0;R<G.count;R++){const F=G.getX(R),N=G.getY(R),X=G.getZ(R),V=j0.smoothstep(N,.35,1),se=1-j0.smoothstep(F,-1,-.74),xe=1.63+1.49*F+se*(.093*X*X+.06*V),ve=1.284+X*(.235-.042*V-.046*se)+.013*Math.sin(9*xe+N),Pe=1.29-.15*se+.044*Math.sin(xe*5+X)+.024*Math.cos(13*xe-X)-.047*X*X,[ge,ze]=B(Gt,xe,ve);G.setXYZ(R,ge,N===-1?-.01:.24+(Pe-.24)*(.5+.5*N),ze)}M.computeVertexNormals(),v.push(M);const I=new $,C=new $;for(let R=0;R<Math.round(3100*j);R++){const F=3*Math.floor(b()*G.count/3);I.fromBufferAttribute(G,F).lerp(C.fromBufferAttribute(G,F+1),b()),I.lerp(C.fromBufferAttribute(G,F+2),1-Math.sqrt(b()));const[N,X]=Qe(Gt,I.x,I.z);if(I.y<Math.min(.87,Math.max(.45,.26+.2*N))||X>1.4&&I.y<1.1)continue;const V=Ct(b,1).multiplyScalar(A(b,.8,1.8));if(rt(u,I.x,I.y,I.z,A(b,.4,2.42),R*2.4,b()*6.28,A(b,.042,.084),V),I.y>1.01&&X<1.26&&b()<.067)for(let se=0;se<4;se++)rt(f,I.x,I.y,I.z,b()*6,se*2.4,b()*6,A(b,.022,.042),new je(.35,.48,.91))}}for(const b of[-1,1]){const M=B(Qt,-.3,b*1.6),G=B(Qt,-3.7,b*1.6);he(...M,...G,b>0?1.1:.74,.68)}he(st.x0+.6,st.z1-.55,st.x1-2.2,st.z1-.55,.85,.7),he(st.x0+.5,st.z0+.8,st.x0+.5,st.z1-2.6,.95,.7),he(st.x0+1.2,st.z0+.5,st.x1-3,st.z0+.5,.8,.6);{const b=Math.round(9e3*j);for(let M=0;M<b;M++){const G=A(a,st.x0+.9,st.x1-.3),I=A(a,st.z0+.9,st.z1-1);if(Ua(G,I))continue;const C=new je(A(a,.05,.1),A(a,.12,.2),A(a,.025,.045));rt(p,G,0,I,A(a,-.35,.35),a()*6.3,A(a,-.3,.3),A(a,.06,.11),C)}}for(const b of xn.trees.slice(1)){const[M,G]=b.point;W(M,0,G,M,b.trunk+.54,G,.065,.04),oe(M,b.trunk+b.crownHeight/2,G,b.crown/2,960,1,l,.076),U.push({x:M,z:G,r:.15})}for(const b of oo.cypresses)we(b.at[0],b.at[1],b.height);for(const b of ks.planters){const M=(b.o[0]+b.o[1])/2;he(...B(R0,b.s[0],M),...B(R0,b.s[1],M),b.planting.height,.34);for(let G=b.s[0]+.2;G<b.s[1];G+=.37){const[I,C]=B(R0,G,M),R=b.id==="elena-south-east-bed-mouth"&&G<1.8,F=A(kt,1.14,1.38);oe(I,R?F-.075:F,C,R?.159:.245,126,0,l,.068,{col:()=>new je(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const b of na){const[M,G,I,C]=b;for(let R=0;R<3800*j;R++){const F=a(),N=a(),X=ze=>(1-N)*(M[ze]+(G[ze]-M[ze])*F)+N*(C[ze]+(I[ze]-C[ze])*F),V=X(0),se=X(1),xe=A(a,-.38,.38),ve=a()*6.28,Pe=A(a,.035,.076),ge=Ct(a,2);Math.hypot(V+154.68,se-61.42)<.445||rt(p,V,.098,se,xe,ve,0,Pe,ge)}}for(const b of[-1,1]){const[M,G]=B(Vt,-1.55,b*1.34);for(let R=0;R<24;R++)rt(c,M,lt+.08,G,-A(kt,.14,.83),R*2.4,0,A(kt,.65,1.42),Ct(kt,0));const[I,C]=B(Vt,S0-1.65,b*.83);P.obox(I,C,1,0,.013,.013,2.82,3.46),oe(I,2.78,C,.36,325,1,l,.075);for(let R=0;R<6;R++){const F=R*2.39;for(let N=0;N<11;N++)rt(l,I+Math.cos(F)*.22,2.73-N*.05,C+Math.sin(F)*.22,2.1,F+N,0,.135,Ct(kt,0))}}re(-122.57,81.95,7.1),L(-138.07,82.45,4.3,2.2,!0),L(-142.07,86.45,5.7,3.4,!1),L(-139.07,98.45,5.5,2.6,!1);for(const[b,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ie(b,M,2.6);he(-138.64,90.42,-134.84,98.71,1.44,.8);for(let b=0;b<32;b++){const M=b/32,G=-138.39+M*3.68,I=90.36+M*8.22;oe(G,A(kt,1.27,1.48),I,A(kt,.21,.32),90,1,l,.085,{col:()=>new je(.71,.024,.04),frac:.085,sc:f,size:.057})}he(-134.96,98.59,-136.61,99.59,1.42,.66);for(let b=0;b<9;b++)oe(-134.95-b*.2,1.37,98.66+b*.12,.235,80,1,l,.08,{col:()=>new je(.71,.024,.04),frac:.09,sc:f,size:.055});he(-135.95,83.3,-125,82.1,1.15,.65),he(-124.9,82.1,-118.3,83.5,1.14,.69),he(-118.2,86.22,-117.1,93.57,1.04,.85),he(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[b,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ie(b,M,2.38);L(-112.4,84.9,5.7,3.3,!1),re(-111.8,89.3,8.7),we(-115.2,86.8,5.4);const me=Ye(23612202);for(const b of[-1,1]){const M=(F,N,X)=>{const[V,se]=B(Ae,t0.a0+F,b*N);return[V,ke+X,se]},G=M(.58,1.18,0),I=M(.26,1.09,1.19),C=M(.205,.99,2.28);W(...G,...I,.031,.019),W(...I,...C,.019,.013);const R=b>0?6:3;for(let F=0;F<R;F++){const N=.24+.77*F/(R-1),X=b>0&&(F===2||F===4||F===5),V=M(.095,N+.08,2.47+me()*.055),se=M(-.21,N,X?2.74+me()*.26:2.45+me()*.12);W(...C,...V,.01,.007),W(...V,...se,.007,.004);const xe=M(-.25,N-.08,se[1]-ke-.16);W(...se,...xe,.004,.002);for(const[ve,Pe]of[[V,se],[se,xe]])for(let ge=0;ge<29*j;ge++){const ze=me(),Ee=ve[0]+ze*(Pe[0]-ve[0]),We=ve[1]+ze*(Pe[1]-ve[1]),He=ve[2]+ze*(Pe[2]-ve[2]);rt(l,Ee,We,He,me()*3,ge*2.4,me()*6,A(me,.064,.125),Ct(me,1).multiplyScalar(A(me,.78,1.68))),X&&ge%4===0&&rt(i,Ee,We,He,me()*6,me()*6,me()*6,.078,uo(me))}}}const ye=Ye(2361),Te=(b,M,G=.065)=>{const[I,C]=B(Ae,t0.a1-G,b);return[I,ke+M,C]},Fe=Te(-.74,.65),_e=Te(-.49,1.06);W(...Te(-1.09,0,.2),...Fe,.026,.018),W(...Fe,..._e,.018,.012);for(const b of[-.96,-.69,-.38,-.16,.31,.72,.94]){const M=Te(b*.78-.13,A(ye,1.43,1.89)),G=Te(b,A(ye,1.94,2.24),.1);W(..._e,...M,.008,.005),W(...M,...G,.005,.002);for(let I=0;I<42*j;I++){const C=ye(),R=M[0]+C*(G[0]-M[0]),F=M[1]+C*(G[1]-M[1]),N=M[2]+C*(G[2]-M[2]);rt(l,R,F,N,ye()*3,I*2.4,ye()*6,A(ye,.055,.098),Ct(ye,1))}}const Be=(b,M,G,I,C,R,F)=>{const N=M<0||b<0,X=N?.138:.385,V=Ye(F),se=new vo(1,3),xe=se.getAttribute("position"),ve=Ee=>Math.sign(Ee)*Math.pow(Math.abs(Ee),N?.47:.86),Pe=X+C*.42;for(let Ee=0;Ee<xe.count;Ee++){const We=xe.getX(Ee),He=xe.getY(Ee),nt=xe.getZ(Ee),pt=Math.sin(8*We+4*He+12*nt+F),vt=M+I*ve(nt),[Le,ht]=B(yt,-b+G*ve(We)+.0101*vt,vt);xe.setXYZ(Ee,Le,Pe+C*ve(He)*(.58+.045*pt),ht)}se.computeVertexNormals(),v.push(se);const ge=new $,ze=new $;for(let Ee=0;Ee<R*j;Ee++){const We=3*Math.floor(V()*xe.count/3);if(ge.fromBufferAttribute(xe,We).lerp(ze.fromBufferAttribute(xe,We+1),V()),ge.lerp(ze.fromBufferAttribute(xe,We+2),1-Math.sqrt(V())),ge.y<(N?.198:X+.004))continue;const He=j0.smoothstep(ge.y,Pe,X+C),nt=Ct(V,1).multiplyScalar(A(V,.65,1.28)+.46*He);N||nt.multiplyScalar(.68),nt.r*=1.18+.3*He,rt(u,ge.x,ge.y,ge.z,A(V,.25,1.82),Ee*2.4,V()*6.28,A(V,.036,N?.063:.074),nt)}};Be(1.128,-1.347,.162,.382,.235,2950,28001),Be(1.38,-1.128,.205,.161,.224,1820,28002),Be(1.17,1.27,.16,.22,.13,400,29671),Be(1.46,1.55,.21,.18,.16,460,29672),Be(1.23,1.91,.19,.22,.19,510,29673);for(const[b,[M,G,I,C]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Be(-1.15,M,I,G,C,610,21970+b);const Ie=Ye(2197),qe=Ye(2799),Oe=[],Ce=(b,M,G)=>{const[I,C]=B(yt,b+.0101*M,M);return new $(I,G,C)},mt=(b,M,G)=>{W(b.x,b.y,b.z,M.x,M.y,M.z,G?.005:.009,.002,G?z:Oe);const I=new $,C=Math.round((G?16:24)*j);for(let R=0;R<C;R++){I.lerpVectors(b,M,.09+.91*(R+1)/C);const F=G?A(qe,.22,1.44):A(qe,1.32,2.68),N=G?A(qe,.031,.068):A(qe,.075,.148),X=Ct(qe,1).multiplyScalar(A(qe,.54,1.26));G?X.multiply(new je(1.74,1.11,1.44)):X.multiply(new je(1.48,1.23,1.06)),rt(G?u:l,I.x,I.y,I.z,F,2.4*R,qe()*6.28,N,X)}};for(let b=0;b<28;b++){const M=-1.53+b*.112,G=Ce(1.15,M,.115),I=Ce(A(Ie,1.1,1.19),M,A(Ie,.19,.28));W(G.x,G.y,G.z,I.x,I.y,I.z,.014,.009);for(let C=0;C<6;C++){const R=Ce(A(Ie,1.01,1.3),M+A(Ie,-.096,.096),A(Ie,.34,.43)+.027*Math.cos(b*.45));mt(I,R,!0)}}const Ft=b=>T(b.map(([M,G,I,C])=>{const R=Ce(M,G,I),[F,N]=Qe(Ae,R.x,R.z);return[F,N,I,C]}),Oe),Wt=[Ft([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ft([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ft([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ft([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ft([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ft([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Xt=Ye(21972799);for(const[b,M]of Wt.entries()){const G=b===0?11:31;for(let I=0;I<G;I++){const C=M.getPointAt((b===0?.59:.38)+(b===0?.41:.62)*I/(G-1)),[R,F]=Qe(yt,C.x,C.z),N=Ce(A(Ie,1.38,1.66),F+A(Ie,-.13,.13),C.y+A(Ie,-.33,.26));mt(C,N,!1);const X=C.clone().lerp(N,.64);mt(X,Ce(R-.0101*F-.12,F+A(Ie,-.16,.16),N.y+.14),!1);const V=2+Math.floor(4*Xt());for(let se=0;se<V;se++){const xe=C.clone().lerp(N,A(Xt,.22,.98)),ve=Ce(A(Xt,1.26,1.62),F+A(Xt,-.12,.12),xe.y+A(Xt,-.23,.09));mt(xe,ve,!1)}}}{const b=Js.walls.find(Pe=>Pe.id===oo.sign.wall),[M,G]=b.points,I=Dt(M,[G[0]-M[0],G[1]-M[1]]),C=(Pe,ge,ze)=>{const[Ee,We]=B(I,Pe,-b.thickness/2-ze);return new $(Ee,ge,We)},R=Ye(23422286),F=Ye(22862342),N=(Pe,ge,ze,Ee,We)=>{W(Pe.x,Pe.y,Pe.z,ge.x,ge.y,ge.z,ze,Ee);const He=new $;for(let nt=0;nt<Math.round(We*j);nt++){He.lerpVectors(Pe,ge,R());const pt=Ct(R,1).multiplyScalar(A(R,.85,1.72));rt(l,He.x,He.y,He.z,A(R,.44,2.62),nt*2.4,A(R,-.8,.8),A(R,.041,.083),pt)}},X=C(1.76,.064,.29),V=C(1.65,.52,.139),se=C(1.71,.93,.115),xe=C(1.44,1.34,.136);N(X,V,.026,.019,8),N(V,se,.019,.014,16),N(se,xe,.014,.009,25);const ve=[[xe,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[xe,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[se,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[V,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[Pe,ge]of ve){let ze=Pe;for(const[Ee,[We,He]]of ge.entries()){const nt=C(We,He,A(R,.11,.195));N(ze,nt,.009-.0014*Ee,.006-.001*Ee,Ee===0?19:10);const pt=C(We+.04,He+A(R,-.07,.054),A(R,.2,.26));N(nt,pt,.003,.001,12);const vt=He>1?5:3;for(let Le=0;Le<vt;Le++){const ht=ze.clone().lerp(nt,(Le+.5)/vt),[Et]=Qe(I,ht.x,ht.z),Kt=C(Et+A(F,-.035,.075),Math.min(1.51,ht.y+A(F,-.108,.072)),A(F,.206,.312));N(ht,Kt,.003,.001,29)}ze=nt}}for(let Pe=0;Pe<52;Pe++){const ge=C(A(R,1.42,1.95),.07,A(R,.255,.36)),ze=C(A(R,1.16,2.17),A(R,.24,.56),A(R,.15,.56));N(ge,ze,.007,.002,23)}}{const b=Ye(228719);for(const[M,G]of[[-.756,.205],[-.851,.244],[-1.024,.217],[-1.149,.259],[-1.26,.226]])for(let I=0;I<8;I++){const[C,R]=B(Ht,M+A(b,-.028,.028),A(b,-.989,-.901)),[F,N]=B(Ht,M+A(b,-.045,.045),A(b,-.988,-.91)),X=G+A(b,-.028,.014);W(C,0,R,F,X,N,.004,.001);for(let V=0;V<Math.round(9*j);V++){const se=A(b,.61,1);rt(l,C+(F-C)*se,X*se,R+(N-R)*se,A(b,.44,1.86),2.4*V,b()*6,A(b,.033,.061),Ct(b,2))}}}{const b=Ye(21962287),M=Ye(22872197),G=(V,se,xe)=>{const[ve,Pe]=B(Ht,V,-xe);return new $(ve,se,Pe)},I=(V,se,xe,ve)=>W(V.x,V.y,V.z,se.x,se.y,se.z,xe,ve),C=G(1.13,.31,.34),R=G(1.19,1.39,.27),F=G(1.04,1.67,.236),N=G(.82,2.08,.268);I(C,R,.032,.022),I(R,F,.022,.016),I(F,N,.016,.011);const X=[[N,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[N,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[F,[[.81,1.92],[.69,1.86],[.65,1.61]]],[R,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[N,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[N,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.55],[-.28,2.6],[-.63,2.49]]],[F,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V,se]of X){let xe=V;for(const[ve,[Pe,ge]]of se.entries()){const ze=G(Pe,ge,A(b,.295,.359));I(xe,ze,.011-.0015*ve,.009-.0014*ve);const Ee=ge>2.3?10:4;for(let We=0;We<Ee;We++){const He=xe.clone().lerp(ze,(We+.5)/Ee),nt=G(Pe+A(b,-.018,.098),ge+A(b,-.075,.132),A(b,.326,.459));I(He,nt,.004,.0018);const pt=new $;for(let Le=0;Le<Math.round(9*j);Le++)pt.lerpVectors(He,nt,M()),rt(l,pt.x,pt.y,pt.z,A(M,.42,2.41),Le*2.4,M()*6.28,A(M,.048,.103),Ct(M,1));if(We%4===0)continue;const vt=uo(M);for(let Le=0;Le<Math.round(13*j);Le++)pt.lerpVectors(He,nt,A(M,.42,1)),rt(i,pt.x,pt.y,pt.z,M()*6,M()*6,M()*6,A(M,.027,.059),vt.clone().multiplyScalar(A(M,.65,1.34)))}xe=ze}}}{const b=Ye(22872196),M=new vo(1,7),G=M.getAttribute("position"),I=V=>Math.sign(V)*Math.pow(Math.abs(V),.58);for(let V=0;V<G.count;V++){const se=G.getX(V),xe=G.getY(V),ve=G.getZ(V),Pe=.014*Math.sin(13*se+9*ve+8*xe),ge=I(xe),ze=j0.smoothstep(ge,-.96,-.08),Ee=1.145+.125*ze+I(se)*(.47+.111*ze+Pe-.055*ge*ge),We=-.56-.04*ze+I(ve)*(.291+.024*ze+Pe-.052*ge*ge),[He,nt]=B(Ht,Ee,We),pt=.068*Math.sin(5*se+1.7*ve)+.044*Math.cos(8*ve-3*se);G.setXYZ(V,He,.86+.545*ge+(.5+.5*ge)*pt,nt)}M.computeVertexNormals(),v.push(M);const C=new $,R=new $,F=V=>{const se=3*Math.floor(V()*G.count/3);C.fromBufferAttribute(G,se).lerp(R.fromBufferAttribute(G,se+1),V()),C.lerp(R.fromBufferAttribute(G,se+2),1-Math.sqrt(V()))};for(let V=0;V<Math.round(3300*j);V++){if(F(b),C.y<.522)continue;const se=j0.smoothstep(C.y,.34,1.4),xe=Ct(b,2).multiplyScalar(A(b,.75,1.46)+se*.69);rt(l,C.x,C.y,C.z,A(b,.12,2.36),V*2.4,b()*6.28,A(b,.054,.094),xe)}const N=Ye(21962286);for(let V=0;V<340;V++){F(N);const[se,xe]=Qe(Ht,C.x,C.z);if(C.y<.76||se>.89||xe>-.51)continue;const[ve,Pe]=B(Ht,Math.max(.592,se-A(N,.08,.175)),xe-.066),ge=C.y+A(N,-.018,.131);W(C.x,C.y,C.z,ve,ge,Pe,.005,.002);for(let ze=0;ze<Math.round(15*j);ze++){const Ee=N();rt(u,C.x+(ve-C.x)*Ee,C.y+(ge-C.y)*Ee,C.z+(Pe-C.z)*Ee,A(N,.27,2.1),ze*2.4,N()*6,A(N,.045,.073),Ct(N,2))}if(V%2)for(let ze=0;ze<5;ze++)rt(f,ve,ge,Pe,N()*6,ze*2.4,N()*6,A(N,.023,.045),new je(.48,.62,1))}const X=Ye(21962327);for(let V=0;V<118;V++){F(X);const[se,xe]=Qe(Ht,C.x,C.z);if(C.y<.55||xe>-.77&&C.y<1.25)continue;const[ve,Pe]=B(Ht,se+A(X,-.024,.024),xe-(xe<-.77?.044:.016)),ge=C.y+A(X,.012,.061);W(C.x,C.y,C.z,ve,ge,Pe,.004,.002);const ze=3+Math.floor(X()*4);for(let Ee=0;Ee<ze;Ee++){const We=A(X,.68,1.25),He=new je(.38*We,.56*We,.98*We);rt(f,ve,ge,Pe,A(X,.15,2.45),Ee*2.4+V,X()*6.28,A(X,.021,.044),He)}}}{const b=Ht,M=Ye(21962287),G=new vo(1,4),I=G.getAttribute("position"),C=N=>Math.sign(N)*Math.pow(Math.abs(N),.66);for(let N=0;N<I.count;N++){const X=I.getX(N),V=I.getY(N),se=I.getZ(N),xe=.018*Math.sin(7*X+9*se+5*V),ve=1-.24*j0.smoothstep(V,-.36,.91),[Pe,ge]=B(b,-1-.035*V+C(X)*(.278+xe)*ve,-.43+C(se)*(.157+xe)*ve);I.setXYZ(N,Pe,.824+C(V)*(.474+xe)-.044*X+.028*se,ge)}G.computeVertexNormals(),v.push(G);const R=new $,F=new $;for(let N=0;N<Math.round(1750*j);N++){const X=3*Math.floor(M()*I.count/3);if(R.fromBufferAttribute(I,X).lerp(F.fromBufferAttribute(I,X+1),M()),R.lerp(F.fromBufferAttribute(I,X+2),1-Math.sqrt(M())),R.y<.46)continue;const V=j0.smoothstep(R.y,.78,1.4),se=Ct(M,2).multiplyScalar(A(M,1.25,2.08)+1.42*V);se.r*=1.55,R.y>1.21&&M()<.13&&se.setRGB(.68,.155,.041),rt(u,R.x,R.y,R.z,A(M,.12,1.66)-.37*V,N*2.4,A(M,-.75,.75),A(M,.042,.077+.024*V),se)}}const Je=[l.build("leaves"),u.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),m.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),x.build("fallen-petals"),g.build("dry-leaves"),S.build("herbs"),It.build("elena-straps")];if(P.vertexCount){const b=new at(P.build(),e.ironBlack);b.castShadow=!0,b.receiveShadow=!0,r.add(b)}for(const b of Je)b&&r.add(b);const ct=(b,M,G)=>{if(!b.length)return;const I=Fo(b),C=new at(I,M);C.castShadow=!0,C.receiveShadow=!0,C.name=G,r.add(C)};return ct(z,e.bark,"trunks"),w.length&&ct(w,sa(new je(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Oe.push(...Y),ct(Oe,sa(new je(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ct(E,e.palmBark,"palm-trunks"),ct(D,e.foliageCore,"hedge-cores"),ct(v,e.foliageCore,"foliage-cores"),ct(y,e.soilMound,"soil-mounds"),{group:r,obstacles:U,emitters:O}}function Fo(e){const o=[],t=[],n=[],s=[];for(const a of e){const l=(a.index,a),u=o.length/3,c=l.getAttribute("position"),i=l.getAttribute("normal"),f=l.getAttribute("uv");for(let h=0;h<c.count;h++)o.push(c.getX(h),c.getY(h),c.getZ(h)),i?t.push(i.getX(h),i.getY(h),i.getZ(h)):t.push(0,1,0),f?n.push(f.getX(h),f.getY(h)):n.push(0,0);if(l.index)for(let h=0;h<l.index.count;h++)s.push(l.index.getX(h)+u);else for(let h=0;h<c.count;h++)s.push(u+h);a.dispose()}const r=new V0;return r.setAttribute("position",new Lt(o,3)),r.setAttribute("normal",new Lt(t,3)),r.setAttribute("uv",new Lt(n,2)),r.setIndex(o.length/3>65535?new Zn(s,1):new Jn(s,1)),r.computeBoundingSphere(),r}let c0=[],Xo=[];function N0(e,o,t,n,s=28){const r=new e1(e.map(([a,l])=>new Jt(a,l)),s);return r.translate(o,t,n),r}function Ja(e,o,t=0){for(const n of _0)if(ko(n,e,o).d<=n.hw+t)return!0;for(const n of p0)if(b0(n,e,o,t))return!0;return e>st.x0-t&&e<st.x1+t&&o>st.z0-t&&o<st.z1+t}function Fc(){const e=[];for(const t of _0)for(const n of qi(t,t.front))e.push([x0(n)]);e.push([x0(qt(Ae,-2.6,y0+.01,-Ve-.3,Ve+.3))]);for(const{side:t,bays:n}of cs)for(const s of n)e.push([x0(qt(Ae,s-Vo/2-.04,s+Vo/2+.04,t*(Ve+.25),t*(Ve+Es+.12)))]);e.push([x0(qt(Ae,Ut.a0,Ut.a1,-Ut.hw,Ut.hw))]),e.push([x0(qt(Ae,t0.a0-.01,t0.a1+.3,-1.7-.32,t0.hw+.32))]),e.push([x0(qt(Yt,-1,m0+1.05,-At-.3,At+.3))]),e.push([x0([[st.x0,st.z0],[st.x1,st.z0],[st.x1,st.z1],[st.x0,st.z1]])]);for(const t of na)e.push([x0(t)]);e.push([x0(c1)]),e.push([x0(qt(Gs,-.4,4.55,-.6,.6))]),e.push([x0(qt(Vt,-1.2,S0+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([x0(o)]),e}function x0(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Vn(e,o,t){for(const n of e){if(!ao(o,t,n[0]))continue;let s=!1;for(let r=1;r<n.length;r++)ao(o,t,n[r])&&(s=!0);if(!s)return!0}return!1}function Po(e){return(o,t,n,s,r,a,l)=>{const u=(t+n)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*c,f=e.p[1]+e.d[1]*u+e.n[1]*c;o.obox(i,f,e.d[0],e.d[1],Math.abs(n-t),Math.abs(r-s),a,l)}}function Nc(e,o,t,n,s,r){const a=(m,d)=>[o.p[0]+o.d[0]*m+o.n[0]*d,o.p[1]+o.d[1]*m+o.n[1]*d],l=a(t,.02),u=a(n,.02),c=a(n,r),i=a(t,r),f=s-r*.38;e.awning.quad([l[0],s,l[1]],[i[0],f,i[1]],[c[0],f,c[1]],[u[0],s,u[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const h=Po(o);for(const m of[t+.05,n-.05])h(e.ironB,m-.01,m+.01,0,r,f-.02,f)}function Vc(e,o,t,n,s){const r=Po(o),a=s/2;io(e,r,t,.85,n+.1,n+2.15),r(e.timberDark,t-a,t+a,0,.95,n-.12,n);for(const d of[t-a+.1,t,t+a-.1])r(e.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);r(e.timber,t-a,t+a,.88,.95,n+.95,n+1);for(let d=t-a+.04;d<=t+a-.03;d+=.12)r(e.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){r(e.timber,t+d*a-.035,t+d*a+.035,0,.95,n+.95,n+1);for(let p=.08;p<.9;p+=.12)r(e.ironB,t+d*a-.009,t+d*a+.009,p-.009,p+.009,n,n+.95)}const l=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],u=n+2.55,c=l(t-a-.15,0),i=l(t+a+.15,0),f=l(t+a+.15,1.15),h=l(t-a-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([h[0],u-.42,h[1]],[f[0],u-.42,f[1]],[i[0],u,i[1]],[c[0],u,c[1]],[0,0],[s+.3,0],[s+.3,m],[0,m]),e.soffit.quad([c[0],u-.05,c[1]],[i[0],u-.05,i[1]],[f[0],u-.46,f[1]],[h[0],u-.46,h[1]]),r(e.terra,t-a-.15,t+a+.15,1.08,1.15,u-.5,u-.42);for(const d of[-1,1])r(e.timberDark,t+d*(a+.05)-.05,t+d*(a+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,t+d*(a+.05)-.04,t+d*(a+.05)+.04,0,.08,u-1.1,u-.42)}function Uc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new fa(e);return t.colorSpace=nn,t.anisotropy=4,it({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function _a(e,o,t,n,s=e.pane){const r=n-.51,[a,l]=B(o,t,0);for(const u of[-.077,.077])for(const c of[-.077,.077])$e(e.ironB,o,t+u-.006,t+u+.006,c-.006,c+.006,r,r+.245);if(o===Ae){c0.push(N0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,l));for(const[f,h]of[[.252,.132],[.28,.084],[.345,.019]])c0.push(new Ro(h,.004,6,24).rotateX(Math.PI/2).translate(a,r+f,l));const u=qt(o,t-.074,t+.074,-.074,.074);for(let f=0;f<u.length;f++){const[h,m]=u[f],[d,p]=u[(f+1)%u.length];s.quad([h,r,m],[d,r,p],[d,r+.244,p],[h,r+.244,m])}e.ironB.horizontal(qt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let c=qt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[f,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=qt(o,t-f,t+f,-f,f);for(let d=0;d<4;++d){const p=(d+1)%4;e.ironB.quad([c[d][0],i,c[d][1]],[c[p][0],i,c[p][1]],[m[p][0],r-h,m[p][1]],[m[d][0],r-h,m[d][1]])}c=m,i=r-h}e.ironB.horizontal(c,i,!1)}else $e(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);$e(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),c0.push(N0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,l)),o===Ae?c0.push(N0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,l)):c0.push(N0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,l))}function Un(e,o,t,n,s,r,a,l){const u=[o.d[0]*Math.cos(a)*l+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*l+o.n[1]*Math.sin(a)],c=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=c+u[0]*(n/2),h=i+u[1]*(n/2),m=[u[0]*l,u[1]*l];e.timber.obox(f,h,m[0],m[1],n,.035,s,s+.06),e.timber.obox(f,h,m[0],m[1],n,.035,r-.06,r);for(const d of[-1,1])e.timber.obox(f+u[0]*d*(n/2-.025),h+u[1]*d*(n/2-.025),m[0],m[1],.05,.035,s,r);for(let d=s+.08;d<r-.08;d+=.055)e.timber.obox(f,h,m[0],m[1],n-.08,.026,d,d+.035)}function E0(e,o,t,n,s,r,a,l=e.timber){o(l,t,t+.05,a,a+.035,s,r),o(l,n-.05,n,a,a+.035,s,r),o(l,t,n,a,a+.035,s,s+.06),o(l,t,n,a,a+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)o(l,t+.04,n-.04,a+.005,a+.035-.004,c,c+.035)}function ca(e,o,t,n,s,r,a,l=!1){const u=n/2+.06,c=.016,i=l?-.005:.01;for(let f=t-u+.05;f<=t+u-.04;f+=.105)o(e.ironG,f-c/2,f+c/2,a-c,a,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-u,t+u,a-c*1.4,a+.004,f-.012,f+.012),o(e.ironG,t-u-.01,t-u+.01,i,a,f-.01,f+.01),o(e.ironG,t+u-.01,t+u+.01,i,a,f-.01,f+.01);if(l)for(const f of[t-u,t+u])o(e.ironG,f-.008,f+.008,a-c,a,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,a,f-.008,f+.008),o(e.ironG,t+u-.008,t+u+.008,.02,a,f-.008,f+.008);o(e.painted,t-u-.08,t+u+.08,0,a+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,a+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,a+.05,s-.1,s-.03)}let Zs=[];function T1(e,o,t,n){e({obox:(r,a,l,u,c,i,f)=>Zs.push([r,a,f,n])},o-.01,o+.01,0,.002,t,t+.01)}function io(e,o,t,n,s,r){const a=n/2;T1(o,t,s-.11,a+.08);const l=.17;o(e.glass,t-a,t+a,-.02,.006,s,r),o(e.painted,t-a-.12,t-a,0,l,s-.02,r+.12),o(e.painted,t+a,t+a+.12,0,l,s-.02,r+.12),o(e.painted,t-a-.12,t+a+.12,0,l,r,r+.12),o(e.painted,t-a-.17,t+a+.17,0,l-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-a,t+a,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-a-.14,t+a+.14,0,l+.07,s-.06,s),o(e.painted,t-a-.1,t+a+.1,0,l-.02,s-.11,s-.06)}function $c(e,o,t,n,s){const r=n/2,a=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-r,t+r,-.04,0,0,a);const u=n>1.15?2:1,c=n/u;for(let i=0;i<u;i++){const f=t-r+i*c;for(let h=0;h<3;h++){const m=.18+h*.64;o(l,f+.09,f+c-.09,0,.022,m,m+.52)}o(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,a+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,a+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,a,a+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,a+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,a+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,a+.09,a+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),T1(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function D1(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Qa(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Bc(e,o,t){const n=Po(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),a=s/r,l=n1.some(({facade:c})=>[o.p,o.q].every(([i,f])=>c.some(([h,m])=>Math.hypot(i-h,f-m)<.001))),u=o.H>4.5;for(let c=0;c<r;c++){const i=a*(c+.5),f=t(),h=f<.62&&t()<.55;!l&&f<.62?(io(e,n,i,.8,1,2),h?(E0(e,n,i-.41,i-.01,1.01,1.99,.03,e.shutterG),E0(e,n,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(E0(e,n,i-.98,i-.56,1.01,1.99,0,e.shutterG),E0(e,n,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!l&&f<.8&&(io(e,n,i,.5,1.45,1.95),ca(e,n,i,.5,1.45,1.95,.1)),u&&t()<.85&&(io(e,n,i,.8,3.55,4.75),t()<.5?(E0(e,n,i-.98,i-.56,3.56,4.74,0,e.shutterG),E0(e,n,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(E0(e,n,i-.41,i-.01,3.56,4.74,.03,e.timber),E0(e,n,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&D1(e,n,i+.9,.3)}s>3&&t()<.6&&Qa(e,n,s-.25,o.H)}function Hc(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function Oc(e,o,t,n){io(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Yc(e,o,t,n,s,r){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*t+r.n[0]*.24,l=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:a,y:n+.14,z:l,hanging:!1})}function Xc(e,o,t,n,s,r){const{at:a,y:l}=Ys.lamp,u=l-.12,c=l+.27,i=Po(o),f=(z,w,E)=>[o.p[0]+o.d[0]*(a+z)+o.n[0]*w,E,o.p[1]+o.d[1]*(a+z)+o.n[1]*w],[h,,m]=f(0,r,u);i(e.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),i(e.ironB,a-.014,a+.014,.022,r+.012,u-.109,u-.085);const d=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([z,w])=>new $(...f(0,z,u+w)));c0.push(new As(new Ts(d),24,.011,6,!1)),c0.push(N0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,u-.104,m));const p=new et,v=(z,w)=>[f(-z,r-z,w),f(z,r-z,w),f(z,r+z,w),f(-z,r+z,w)],y=v(.079,u),x=v(.142,c),g=v(.167,c+.03),S=v(.063,c+.164);for(let z=0;z<4;z++){const w=(z+1)%4;p.quad(y[z],y[w],x[w],x[z]),e.ironB.quad(g[z],g[w],S[w],S[z]);const E=new nr(new $(...y[z]),new $(...x[z]));c0.push(new As(E,1,.012,6,!1))}for(const[z,w,E]of[[.092,u-.026,u],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,a-z,a+z,r-z,r+z,w,E);c0.push(N0([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,c+.195,m));const k=new at(p.build(),it({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:U0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const P=new at(N0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,u,m,12),n.ceramicWhite);P.name="elena-corner-unlit-globe",t.add(k,P),s.push({x:h,y:u+.11,z:m,hanging:!1})}function Kc(e,o,t,n){const s=Po(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),l=r/a,u=o.H>4.5;for(let c=0;c<a;c++){const i=l*(c+.5),f=t();if(f<.42?(io(e,s,i,.95,.85,1.95),t()<.6&&(E0(e,s,i-.46,i-.01,.86,1.94,.008),E0(e,s,i+.01,i+.46,.86,1.94,.008)),ca(e,s,i,.95,.85,1.95,.26),t()<.5&&D1(e,s,i+.85,.32)):f<.62?$c(e,s,i,t()<.5?1:1.4,t):f<.78&&(io(e,s,i,.6,1.25,1.85),ca(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Nc(e,o,i-Math.min(1,l*.42),i+Math.min(1,l*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)Vc(e,o,i,3.3,Math.min(1.9,l*.8));else if(u){const h=t();if(h<.55){io(e,s,i,.9,3.55,4.85);const m=$n(t)*1.3+.15,d=$n(t)*1.3+.15;Un(e,o,i-.58,.46,3.55,4.85,Math.PI-m,1),Un(e,o,i+.58,.46,3.55,4.85,d,1)}else h<.75?Oc(e,s,i,3.3):h<.85&&(io(e,s,i,.9,3.55,4.85),E0(e,s,i-.46,i-.01,3.56,4.84,.06),E0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&t()<.7&&Yc(e,s,Math.min(r-.3,i+l*.5),2.25,n,o)}r>3&&t()<.75&&Qa(e,s,.25,o.H),r>7&&t()<.5&&Qa(e,s,r-.25,o.H)}function $n(e){return e()}function Zc(e,o){const t=Po(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function us(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,a=o.H-.06,l=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],u=l(-.05,.55),c=l(o.len+.05,.55),i=l(o.len+.05,-s),f=l(-.05,-s),h=Math.hypot(.55+s,r);e.roof.quadUV([u[0],a,u[1]],[c[0],a,c[1]],[i[0],a+r,i[1]],[f[0],a+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([c[0],a-.05,c[1]],[u[0],a-.05,u[1]],[f[0],a+r-.05,f[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([u[0],a-.05,u[1]],[c[0],a-.05,c[1]],[i[0],a+r-.05,i[1]],[f[0],a+r-.05,f[1]]);const m=Po(o);for(let d=.18;d<o.len-.1;d+=.5)m(e.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);m(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),m(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let v=.1;v<0;v+=.21){const y=new A0(.036,.04,.05,12,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(o.n[0],o.n[1])),y.translate(d+o.d[0]*v-o.n[0]*.028,a+.018,p+o.d[1]*v-o.n[1]*.028),Xo.push(y)}}m(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+r),m(e.terra,-.06,o.len+.06,-s-.12,-s+.1,a+r-.02,a+r+.07),m(e.terra,-.06,o.len+.06,-s-.08,-s+.06,a+r+.07,a+r+.12);for(const d of[-.05,o.len+.05]){const p=l(d,.55),v=l(d,-s);e.stucco.quad([p[0],a-.05,p[1]],[v[0],a-.05,v[1]],[v[0],a+r-.03,v[1]],[p[0],a-.03,p[1]]),e.stucco.quad([p[0],a-.03,p[1]],[v[0],a+r-.03,v[1]],[v[0],a-.05,v[1]],[p[0],a-.05,p[1]])}}function Ao(e,o,t,n,s,r,a,l){const u=new bo;u.moveTo(-t,n),u.lineTo(-r,n),u.lineTo(-r,a),u.absarc(0,a,r,Math.PI,0,!0),u.lineTo(r,n),u.lineTo(t,n),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,n);const c=new Go(u,{depth:l,bevelEnabled:!1,curveSegments:28}),[i,f]=B(e,o,0),h=new k0().makeBasis(new $(e.az,0,-e.ax),new $(0,1,0),new $(e.ax,0,e.az));return h.setPosition(i,0,f),c.applyMatrix4(h),c}function $e(e,o,t,n,s,r,a,l){const[u,c]=B(o,(t+n)/2,(s+r)/2);e.obox(u,c,o.ax,o.az,n-t,r-s,a,l)}function Jc(e){const o=new et,t=new D0;t.name="architecture";const n=new et,s={stucco:new et,painted:new et,glass:new et,timber:new et,timberDark:new et,ironG:new et,ironB:new et,terra:new et,eaveClay:new et,roof:new et,lantern:new et,ceramic:new et,rubber:new et,soffit:new et,pane:new et,awning:new et,shutterG:new et,coir:new et,hose:new et},r=[],a=[],l=[],u=[],c=Dt(Ot.origin,Ot.along),i=[];c0=[],Xo=[],Zs=[];const f=Fc();for(const T of Tr)f.push([x0(T)]);const h=ka.filter(T=>!T.passage||T.passage==="Calle Elena covered walkway").map(T=>[x0(T.ring),...T.holes.map(x0)]);let m=[];try{m=mn.difference(mn.union(h[0],...h.slice(1)),...f)}catch(T){console.warn("pilot: clipping failed",T),m=h.map(Y=>Y)}const d=(T,Y)=>{for(const J of ka)if(ao(T,Y,J.ring)){const K=Eo(J.id)/4294967296;return J.floors>=2?5.75+K*.5:J.floors===1?3.15+K*.3:2.6}return 5.9};for(const T of m){const Y=T[0];if(Math.abs(Xs(Y))<1.5)continue;let J=0,K=0;for(const fe of Y)J+=fe[0],K+=fe[1];J/=Y.length,K/=Y.length;let le=d(J,K);if(!ao(J,K,Y)){const fe=Y[0],de=Y[1];le=d((fe[0]+de[0])/2+.01,(fe[1]+de[1])/2+.01)}s.stucco.seed=Eo(String(J.toFixed(1)))%997/997;const Z=Ye(Eo(J.toFixed(1)+"/"+K.toFixed(1)))()<.62,Q=T.map((fe,de)=>{const pe=fe.slice(0,-1),be=Xs(pe);return(de===0?be>0:be<0)?pe:pe.slice().reverse()});for(const fe of Q)for(let de=0;de<fe.length;de++){const pe=fe[de],be=fe[(de+1)%fe.length],q=be[0]-pe[0],L=be[1]-pe[1],re=Math.hypot(q,L);if(re<.05)continue;const we=[q/re,L/re],ae=[we[1],-we[0]],[Se,Ne]=Qe(e0,(pe[0]+be[0])/2,(pe[1]+be[1])/2);(Se>-2&&Se<32&&Math.abs(Ne)<12?n:s.stucco).quad([be[0],-.02,be[1]],[pe[0],-.02,pe[1]],[pe[0],le,pe[1]],[be[0],le,be[1]],0,-.02);const ie=(pe[0]+be[0])/2+ae[0]*.5,he=(pe[1]+be[1])/2+ae[1]*.5;if(Dr(ie,he))continue;let me="back";for(const Ie of _0)ko(Ie,ie,he).d<Ie.front+.6&&(me="lane");ie>st.x0&&ie<st.x1&&he>st.z0&&he<st.z1&&(me="pool");{const Ie=he>68?Ha:Ba,qe=Ie[0]-ie,Oe=Ie[1]-he,Ce=Math.hypot(qe,Oe);me==="back"&&Ce<30&&(qe*ae[0]+Oe*ae[1])/Ce>.55&&re>2.5&&(me="pool")}const ye=b0(p0[0],ie,he,.6)||b0(p0[1],ie,he,.8)||b0(p0[3],ie,he,.8);ye&&(me="back");const Fe=br(ie,he)?Jo([...Object.values(s).map(Ie=>Ie.idx),c0,Xo,a,Zs]):void 0,_e={p:pe,q:be,d:we,n:ae,len:re,H:le,kind:me};let Be=.2;{const Ie=(pe[0]+be[0])/2,qe=(pe[1]+be[1])/2;for(;Be<8&&ao(Ie-ae[0]*Be,qe-ae[1]*Be,Y);)Be+=.2}if(me==="back"&&!ye&&fe===Q[0]&&re>2.4){const Ie=(pe[0]+be[0])/2+ae[0]*1.6,qe=(pe[1]+be[1])/2+ae[1]*1.6;let Ce=Ie>xs.x0-12&&Ie<xs.x1+12&&qe>xs.z0-12&&qe<xs.z1+12&&!Vn(m,Ie,qe);for(const mt of p0)b0(mt,Ie,qe,.6)&&(Ce=!1);Ce&&Bc(s,_e,Ye(Eo("b"+pe[0].toFixed(2)+","+pe[1].toFixed(2))))}if(me==="lane"||me==="pool"){const Ie=Ye(Eo(pe[0].toFixed(2)+","+pe[1].toFixed(2)));Kc(s,_e,Ie,a),Ie()<.35&&re>2&&l.push({p:pe,q:be,n:ae,top:Math.min(le,3.2)})}de<0||fe!==Q[0]||(Z||me==="lane"||me==="pool"?re>.8&&us(s,_e,Be/2-.05):re>.3&&Zc(s,_e)),Fe==null||Fe()}if(Z&&Math.abs(Xs(Y))>28&&ao(J,K,Y)){const fe=Ye(Eo("ch"+J.toFixed(1))),de=J+(fe()-.5)*1.5,pe=K+(fe()-.5)*1.5;ao(de,pe,Y)&&Hc(s,de,pe,le-.1,1.7+fe()*.5)}try{s.painted.horizontal(Q[0],le,!0,void 0,Q.slice(1))}catch{}}const p=Ae,v=6.15,y=y0;s.painted.horizontal(qt(p,0,y,-Ve-.26,Ve+.26),ro,!1),$e(s.stucco,p,0,y,-Ve-.3,Ve+.3,ro,v);const{risers:x,rampLength:g,rampAcross:S}=l0.level,k=(T,Y,J,K)=>{const le=qt(p,T,Y,J,K);for(let Z=0;Z<4;Z++){const[Q,fe]=le[Z],[de,pe]=le[(Z+1)%4];s.terra.quad([Q,0,fe],[Q,ke,fe],[de,ke,pe],[de,0,pe])}s.terra.horizontal(le,0,!1)};k(x[2]+.04,y,-Ve,S[0]),k(l0.level.rampLength,y,S[0],Ve),k(Ut.a0,Ut.a1,-Ut.hw,Ut.hw);const P=ke/x.length;for(let T=0;T<2;T++){const Y=x[T];$e(s.painted,p,Y,x[T+1],-Ve,S[0],0,(T+1)*P-.03),$e(s.terra,p,Y+.04,x[T+1],-Ve,S[0],(T+1)*P-.03,(T+1)*P),$e(s.painted,p,Y,Y+.04,-Ve,S[0],(T+1)*P-.03,(T+1)*P+.004)}$e(s.painted,p,x[2],x[2]+.04,-Ve,S[0],0,ke+.004);{const T=S[0],Y=Ve,J=B(p,0,T),K=B(p,0,Y),le=B(p,g,T),Z=B(p,g,Y);s.rubber.quad([J[0],.005,J[1]],[K[0],.005,K[1]],[Z[0],ke,Z[1]],[le[0],ke,le[1]]),s.painted.quad([J[0],0,J[1]],[le[0],0,le[1]],[le[0],ke,le[1]],[J[0],.005,J[1]])}const z=[];z.push(Ao(p,-.3,Ve+.3,0,v,Ve-.05,1.72,.3)),z.push(Ao(p,y-.3,Ve+.3,ke-.01,v,1.15,ke+1.42,.32));for(const[T,Y]of[[y-.36,y-.3],[y+.02,y+.08]])for(const J of[-1,1]){const K=J<0?-Ve:1.15,le=J<0?-1.15:Ve;$e(s.painted,p,T,Y,K,le,ke+1.37,ke+1.45),s.painted.horizontal(qt(p,T,Y,K,le),ke+1.37,!1)}for(const T of[-1,1])$e(s.painted,p,y-.36,y+.08,T*1.15-.04,T*1.15+.04,ke+1.37,ke+1.45);for(const T of[-1,1])$e(s.painted,p,-.36,-.28,T*(Ve-.05),T*(Ve+.3),1.67,1.75);const w=Ut;$e(s.stucco,p,w.a0,w.a1+.3,-w.hw-.3,-w.hw,0,3.4);const E=(T,Y,J,K,le,Z,Q)=>{const fe=le>0?Math.min(J,w.a1-.205):J;$e(T,p,Y,fe,w.hw-le,w.hw-K,Z,Q),Z>0&&T.horizontal(qt(p,Y,fe,w.hw-le,w.hw-K),Z,!1)},D=.165;E(s.stucco,w.a0,w.a1+.3,-.3,-D,0,3.4);let U=w.a0;for(const[T,Y,J,K]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const le=T-Y,Z=T+Y;E(s.stucco,U,le,-D,0,0,3.4),E(s.terra,le,Z,-D,0,0,ke+.04);const Q=new bo;Q.moveTo(-Y,J),Q.quadraticCurveTo(0,J+2*K,Y,J),Q.lineTo(Y,3.4),Q.lineTo(-Y,3.4),Q.closePath();const fe=new Go(Q,{depth:D,bevelEnabled:!1,curveSegments:16}),[de,pe]=B(p,T,w.hw);fe.applyMatrix4(new k0().makeBasis(new $(p.ax,0,p.az),new $(0,1,0),new $(p.cx,0,p.cz)).setPosition(de,0,pe)),z.push(fe);for(let be=0;be<8;be++){const q=1.38+.084*be;E(s.ceramic,T-.04,T+.04,-D,-D+.012,q,q+.081)}U=Z}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,U,12.33,-D,0,0,3.4),E(s.stucco,12.71,w.a1+.3,-D,0,0,3.4),E(s.stucco,12.33,12.71,-D,0,0,.82),E(s.stucco,12.33,12.71,-D,0,2.46,3.4),E(s.timberDark,12.33,12.71,-D,-.12,.82,2.46),ca(s,E,12.52,.38,.85,2.43,.095,!0);const O=ms.opening/2+ms.pierWidth/2,j=.075,W=O-ms.pierWidth/2,ne=(W+j)/2,ce=ke+2,oe=ce-ke-.06,_=oe/2,H=w.a1;for(const T of[-O,0,O]){const Y=T===0?j:ms.pierWidth/2;$e(s.painted,p,H-.13,H+.13,T-Y,T+Y,ke,ce),$e(s.painted,p,H-.17,H+.17,T-Y-.04,T+Y+.04,ce-.055,ce)}const ee=(T,Y,J,K,le,Z)=>{const Q=fe=>{const de=Math.abs(fe),pe=de<K?de/K:1+(de-K)/(J-K);return le+Z*(.74-.26*Math.cos(pe*Math.PI))};for(const fe of[!1,!0]){const de=new bo,pe=fe?.36:.28;de.moveTo(-J,fe?Q(-J)-.044:le);for(let re=1;re<=24;re++){const we=J*(re/12-1);de.lineTo(we,fe?Q(we)-.044:le)}for(let re=24;re>=0;re--){const we=J*(re/12-1);de.lineTo(we,Q(we)-(fe?0:.044))}de.closePath();const be=new Go(de,{depth:pe,bevelEnabled:!1}),[q,L]=B(p,T-pe/2,Y);be.applyMatrix4(new k0().makeBasis(new $(-p.cx,0,-p.cz),new $(0,1,0),new $(p.ax,0,p.az)).setPosition(q,0,L)),z.push(be)}};ee(H,0,w.hw,ne,ce,.16);for(const T of[-1,1]){const Y=T*ne,J=(W-j)/2,K=Y-.0425,le=Y+.0425,Z=ce+.014;$e(s.ironB,p,H-.151,H-.138,K,le,Z,Z+.08),s.ironB.horizontal(qt(p,H-.151,H-.138,K,le),Z,!1);const Q=(pe,be,q,L)=>$e(s.ironB,p,H-be,H+be,Y+pe-be,Y+pe+be,ke+q,ke+L);for(const pe of[-1,1]){Q(pe*(J-.02),.019,.05,oe);const be=pe*(J-.02)*.63;Q(be,.011,.05,_-.042),Q(be,.011,_+.042,oe);const[q,L]=B(p,H,Y+be),re=new Ro(.045,.01,6,16);re.rotateY(Math.atan2(-p.cz,p.cx)).translate(q,ke+_,L),c0.push(re),Q(pe*(J-.02)*.31,.009,.05,oe);for(const we of[-1,1]){const ae=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Se,Ne])=>{const[Ze,ie]=B(p,H,Y+pe*Se);return new $(Ze,ke+_+we*Ne,ie)});c0.push(new As(new Ts(ae),14,.007,5,!1))}}Q(0,.01,.05,oe);const fe=Y+T*(J-.02),de=Y-T*(J-.055);$e(s.ironB,p,H-.041,H+.029,de-.05,de+.05,ke+_-.15,ke+_+.025);for(const pe of[.17,oe-.405]){$e(s.ironB,p,H-.031,H+.031,fe-.049,fe+.049,ke+pe,ke+pe+.045);const[be,q]=B(p,H-.028,fe);c0.push(N0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],be,ke+pe-.02,q,10))}for(const pe of[.05,oe-.045])$e(s.ironB,p,H-.034,H+.034,Y-J,Y+J,ke+pe,ke+pe+.045)}const te=t0,Ge=ke+2.25;for(const T of[-1,1]){const Y=(le,Z,Q,fe,de,pe,be)=>$e(le,p,Z,Q,T>0?fe:-de,T>0?de:-fe,pe,be);Y(s.stucco,te.a0,te.a1+.3,te.hw,te.hw+.3,0,Ge),Y(s.painted,te.a0,te.a1+.3,te.hw-.04,te.hw+.34,Ge,Ge+.07),Y(s.painted,te.a0+.3,te.a1-.3,te.path,te.path+.1,ke,ke+.16);const J=B(p,T>0?te.a0+.4:te.a1-.4,T*te.hw),K=B(p,T>0?te.a1-.4:te.a0+.4,T*te.hw);l.push({p:J,q:K,n:[-p.cx*T,-p.cz*T],top:Ge+.05});for(let le=te.a0+.6;le<te.a1-.4;le+=.6){const[Z,Q]=B(p,le,T*(te.path+te.hw)/2+T*.05);u.push({x:Z,z:Q,nx:p.cx*T,nz:p.cz*T,width:te.hw-te.path-.12,lane:"garden",s:le})}}for(const T of[-1,1]){const Y=(le,Z,Q,fe,de,pe,be)=>$e(le,p,Z,Q,T>0?fe:-de,T>0?de:-fe,pe,be);Y(s.stucco,w.a0,w.a1+.3,w.hw,w.hw+.3,3.4,6.14),Y(s.painted,w.a0,w.a1+.32,w.hw-.025,w.hw+.32,6.14,6.22),Y(s.stucco,w.a1+.1,w.a1+.3,w.hw+.3,te.hw,0,6.14),Y(s.painted,w.a1+.08,w.a1+.32,w.hw+.32,te.hw,6.14,6.22),Y(s.stucco,te.a0,te.a1+.3,te.hw,te.hw+.3,Ge+.07,6.14),Y(s.painted,te.a0,te.a1+.3,te.hw-.025,te.hw+.32,6.14,6.22);const J=w.a1-(T>0?.98:1.38),K=T>0?3.63:3.82;Y(s.timberDark,J-.44,J+.44,w.hw-.055,w.hw,K,5.25);for(let le=0;le<2;le++){const Z=J-.395+.405*le;Y(s.shutterG,Z,Z+.385,w.hw-.071,w.hw-.055,K+.04,5.21)}Y(s.terra,J-.5,J+.5,w.hw-.2,w.hw,K-.065,K),s.painted.horizontal(qt(p,J-.5,J+.5,T*w.hw,T*(w.hw-.2)),K-.065,!1);for(let le=-4;le<=4;le++)Y(s.ironB,J+le*.11-.009,J+le*.11+.009,w.hw-.168,w.hw-.15,K,K+.88);Y(s.ironB,J-.46,J+.46,w.hw-.18,w.hw-.14,K+.88,K+.915);for(const le of[J-.46,J+.44])Y(s.ironB,le,le+.02,w.hw-.14,w.hw,K+.88,K+.915)}{const J=(K,le,Z,Q,fe,de)=>$e(K,p,27.85-Q,27.85+Q,-.52+le,-.52+Z,fe,de);for(const K of[-1,1]){const le=K*.575;J(s.painted,Math.min(.99*K,1.54*K),Math.max(.99*K,1.54*K),.14,0,2.56);for(let Z=-3;Z<=3;Z++){const Q=le+Z*.135;J(s.ironB,Q-.013,Q+.013,.017,.04,2.3)}for(const Z of[.04,2.26])J(s.ironB,le-.415,le+.415,.021,Z,Z+.04);if(K<0)for(let Z=0;Z<6;Z++){const Q=le-.405+Z*.135;$e(s.timber,p,27.85+.028,27.85+.075,-.52+Q,-.52+Q+.133,0,2.3)}}J(s.painted,-.16,.16,.14,0,2.3),J(s.painted,-.99,.99,.14,2.3,2.56),ee(27.85,-.52,1.27,.575,2.56,.16),$e(s.painted,p,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),$e(s.stucco,p,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Re=ka.find(T=>T.id==="6265201UF1366N_part2");if(Re){const[T,Y]=[...Re.ring].sort((we,ae)=>Qe(p,...we)[0]-Qe(p,...ae)[0]).slice(0,2).sort((we,ae)=>Qe(p,...we)[1]-Qe(p,...ae)[1]),J=Y[0]-T[0],K=Y[1]-T[1],le=Math.hypot(J,K),Z=le/2,Q=Dt([(T[0]+Y[0])/2,(T[1]+Y[1])/2],[K,-J]),fe=(we,ae,Se,Ne,Ze,ie,he)=>$e(we,Q,ae,Se,Ne,Ze,ie,he),de=2.17,pe=1.08,be=4.22,q=5.7,L=6.06,re=2.2;z.push(Ao(Q,0,Z,0,be,pe,de,.32)),fe(s.stucco,.32,re,-Z,Z,de+pe,L),s.soffit.horizontal(qt(Q,.32,re,-pe,pe),de+pe,!1),fe(s.painted,0,.32,-Z,Z,q,L),fe(s.painted,-.035,.32,-.083,.083,be,q),fe(s.painted,-.055,0,-Z,Z,q,q+.07),fe(s.painted,-.052,0,-Z,Z,be-.1,be),fe(s.ironB,-.065,0,-.054,.054,3.55,3.92),fe(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),fe(s.pane,-.342,-.158,-.092,.092,3.51,3.83),fe(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),fe(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const we of[-.092,.092])fe(s.ironB,-.353,-.329,we-.012,we+.012,3.51,3.83);for(const we of[-1,1]){const ae=(Se,Ne,Ze,ie,he,me,ye)=>fe(Se,Ne,Ze,we>0?ie:-he,we>0?he:-ie,me,ye);ae(s.stucco,.32,re,pe,Z,0,de+pe),ae(s.painted,0,.32,Z-.16,Z,be,q),ae(s.timberDark,.12,.32,.083,Z-.16,be,q);for(let Se=0;Se<3;Se++){const Ne=(Z-.3)/3,Ze=.12+Se*Ne;if(Se===2){ae(s.timberDark,.065,.12,Ze,Ze+Ne-.035,be+.06,q-.065);for(let ie=0;ie<18;ie++){const he=be+.092+.074*ie;ae(s.timber,.043,.065,Ze+.023,Ze+Ne-.058,he,he+.042)}}else ae(s.glass,.1,.12,Ze,Ze+Ne-.035,be+.06,q-.065);Se<2&&ae(s.timberDark,.085,.1,Ze,Ze+Ne-.035,be+.67,be+.703)}}for(const we of[-1,1]){const ae=we<0?-Z+.16:.083,Se=we<0?-.083:Z-.16;fe(s.painted,-.075,.12,ae,Se,be,be+.045),s.painted.horizontal(qt(Q,-.075,0,ae,Se),be,!1)}for(let we=0;we<16;we++){const[ae,Se]=B(Q,-.589,(we-7.5)*le/16),Ne=new Ro(.074,.012,5,9,Math.PI);Ne.rotateY(Math.atan2(-Q.cz,Q.cx)).translate(ae,L-.081,Se),Xo.push(Ne)}us(s,{p:Y,d:[-Q.cx,-Q.cz],n:[-Q.ax,-Q.az],len:le,H:L},1.7)}$e(s.painted,p,te.a1-.032,te.a1+.232,-1.7,te.hw,Ge,Ge+.055),k(te.a0,te.a1+.3,-1.7,te.hw),$e(s.painted,p,te.a1,te.a1+.2,-1.7,te.hw,ke,Ge),l.push({p:B(p,w.a0+.2,w.hw),q:B(p,w.a1-.2,w.hw),n:[-p.cx,-p.cz],top:3.4}),l.push({p:B(p,w.a1-.2,-w.hw),q:B(p,w.a0+.2,-w.hw),n:[p.cx,p.cz],top:3.4});const ot=[],ft=[],St=new et,_t=new et,It=(T,Y,J,K)=>{const[le,Z]=B(p,T,Y),Q=new $(-Math.sign(Y)*p.cx,0,-Math.sign(Y)*p.cz),fe=new zo().setFromUnitVectors(new $(0,1,0),Q),de=N0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);ot.push(de.applyQuaternion(fe).translate(le,ke+J,Z)),ot.push(new Os(K,14,10).translate(le+.045*Q.x,ke+J,Z+.045*Q.z))};for(const{side:T,along:Y,width:J,height:K,bays:le}of cs){const Z=(L,re,we,ae,Se,Ne,Ze)=>$e(L,p,re,we,T*Ve-Math.max(T*ae,T*Se),T*Ve-Math.min(T*ae,T*Se),ke+Ne,ke+Ze),Q=Y-J/2,fe=Y+J/2,de=6.55,pe=Vo/2,be=le[0]-pe,q=le[1]+pe;for(const[L,re]of[[0,be],[le[0]+pe,Q-.1],[fe+.1,le[1]-pe],[q,de-.44],[de+.44,y]])Z(s.painted,L,re,-Es-.06,0,-ke,2.65);Z(St,be,q,-.025,.016,-.04,B0),Z(s.painted,Q-.1,fe+.1,-.3,0,K+.08,2.65),s.painted.horizontal(qt(p,Q-.1,fe+.1,T*Ve,T*(Ve+.27)),ke+K+.08,!1),Z(s.terra,Q-.1,fe+.1,-.26,-.025,0,B0);for(const L of le){const re=L-pe,we=L+pe,ae=Es,Se=B0;Z(s.terra,re,we,-ae-.04,-.025,0,Se);const Ne=new bo;Ne.moveTo(-pe,2.1),Ne.quadraticCurveTo(0,2.32,pe,2.1),Ne.lineTo(pe,2.65),Ne.lineTo(-pe,2.65),Ne.closePath();const Ze=new Go(Ne,{depth:ae+.05,bevelEnabled:!1,curveSegments:18}),[ie,he]=B(p,L,T*Ve+Math.min(T,0)*(ae+.05));Ze.applyMatrix4(new k0().makeBasis(new $(p.ax,0,p.az),new $(0,1,0),new $(p.cx,0,p.cz)).setPosition(ie,ke,he));const me=new at(Ze,e.painted);me.castShadow=me.receiveShadow=!0,t.add(me);const ye=T>0&&L===le[1],Te=ye?s.timberDark:s.timber,Fe=(_e,Be,Ie,qe,Oe,Ce,mt)=>Z(_e,L+Be,L+Ie,qe-ae,Oe-ae,Se+Ce,Se+mt);Fe(s.timberDark,-pe,pe,-.07,-.015,0,2.14),Fe(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])Fe(s.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),Fe(Te,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])Fe(Te,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const Be=-.33+_e*.11,Ie=Te.seed;for(const[qe,Oe]of[[.1,.82],[.9,1.9]])ye&&(Te.seed=-(Oe-qe)),Fe(Te,Be,Be+.106,.008,.017,qe,Oe);Te.seed=Ie}Fe(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[Be,Ie]=B(p,L+_e,T*(Ve+ae-.034));ft.push(new A0(.011,.011,.36,10).translate(Be,ke+Se+1.36,Ie));for(const mt of[1.19,1.53]){const[Ft,Wt]=B(p,L+_e,T*(Ve+ae-.023));c0.push(new Os(.017,10,6).translate(Ft,ke+Se+mt,Wt))}const[qe,Oe]=B(p,L,T*(Ve+ae-.051)),Ce=new zo().setFromUnitVectors(new $(0,1,0),new $(p.ax,0,p.az));ft.push(new A0(.01,.01,.36,10).applyQuaternion(Ce).translate(qe,ke+Se+1.36+_e,Oe))}if(It(L-.32,T*(Ve+ae-.025),Se+.86,.03),ye)Z(s.terra,L-.307,L+.307,-.82,-.203,Se,Se+.004);else{Z(s.painted,L-.37,L+.37,-.82,-.14,Se,Se+.004);const _e=(Be,Ie)=>{const qe=T*(Ve+Ie);_t.horizontal(qt(p,Be-.035,Be+.035,qe-.035,qe+.035),ke+Se+.006,!0,(Oe,Ce)=>{const[mt,Ft]=Qe(p,Oe,Ce);return[.5-T*(mt-Be)/.07,.5+T*(Ft-qe)/.07]})};for(let Be=0;Be<10;Be++)_e(L+(Be-4.5)*.073,.18);for(const Be of[-1,1])for(let Ie=1;Ie<=8;Ie++)_e(L+Be*.3285,.18+Ie*.073)}Z(s.coir,L-.29,L+.29,-.81,-.22,Se+.004,Se+.019),Z(s.painted,re,re+.022,-.46,-.38,1.16,1.25)}Z(s.timberDark,Q-.1,fe+.1,-.25,-.19,B0,K+.08);for(const L of[Q-.1,fe])Z(s.timberDark,L,L+.1,-.19,-.135,B0,K),Z(s.timber,L+.016,L+.084,-.135,-.128,B0,K);Z(s.timberDark,Q-.1,fe+.1,-.19,-.135,K,K+.08),Z(s.timber,Q-.084,fe+.084,-.135,-.128,K,K+.064);for(const L of[Q,Y]){const re=L+J/2;Z(s.timberDark,L+.004,re-.004,-.19,-.16,B0+.004,K);for(const[we,ae]of[[.12,.79],[.9,K-.1]]){const Se=(Ze,ie)=>{const he=L+.06+Ze,me=re-.06-Ze,ye=we+Ze,Te=ae-Ze,Fe=(Be,Ie)=>{const[qe,Oe]=B(p,Be,T*(Ve+ie));return[qe,ke+Ie,Oe]},_e=[Fe(he,ye),Fe(me,ye),Fe(me,Te),Fe(he,Te)];return T===1?_e.reverse():_e};let Ne=Se(0,.16);for(const[Ze,ie]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const he=Se(Ze,ie);for(let me=0;me<4;++me){const ye=(me+1)%4;(Ze===.028||Ze===.037?s.timber:s.timberDark).quad(Ne[me],Ne[ye],he[ye],he[me])}Ne=he}s.timber.quad(Ne[0],Ne[1],Ne[2],Ne[3],L,we)}}for(const L of[-.042,.042])for(const re of[.24,.85,1.81]){const[we,ae]=B(p,Y+L,T*(Ve+.154));ot.push(N0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],we,ke+re-.03,ae,10))}It(Y+T*(J/2-.042),T*(Ve+.16),.85,.021),Z(s.painted,de-.44,de+.44,-.3,0,0,.97),Z(s.painted,de-.44,de+.44,-.3,0,2.08,2.65),s.painted.horizontal(qt(p,de-.44,de+.44,T*Ve,T*(Ve+.17)),ke+2.08,!1),Z(s.terra,de-.46,de+.46,-.25,.065,.96,1),s.terra.horizontal(qt(p,de-.46,de+.46,T*Ve,T*(Ve-.065)),ke+.96,!1),Z(s.timberDark,de-.44,de+.44,-.25,-.17,1,2.08),E0(s,Z,de-.44,de,1,2.08,-.16,s.timberDark),E0(s,Z,de,de+.44,1,2.08,-.16,s.timberDark),Z(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const L of[5.575,5.876])Z(s.painted,L,L+.029,0,.019,.17,.45);for(const L of[.17,.422])Z(s.painted,5.604,5.876,0,.019,L,L+.028);for(let L=0;L<10;L++){const re=.198+.0224*L;Z(s.painted,5.604,5.876,.004,.014,re,re+.019)}}const zt=new at(Fo(ft),e.ironGreen);zt.name="elena-door-grilles",zt.castShadow=zt.receiveShadow=!0,t.add(zt);const bt=new at(Fo(ot),e.brass);bt.name="elena-brass-knobs",t.add(bt);const kt=l0.signs[0],[o0,s0]=B(p,Math.min(kt.along,g-kt.width/2-.05),Ve);i.push({x:o0,z:s0,y:ke+kt.up,nx:-p.cx,nz:-p.cz,text:kt.text.join(" "),w:kt.width});const yt=l0.hatch;$e(s.painted,p,yt.along-yt.width/2,yt.along+yt.width/2,Ve-.025,Ve,yt.up-yt.height/2,yt.up+yt.height/2);const a0=new et;_a(s,p,l0.lantern.along,ro,a0);const[De,tt]=B(p,l0.lantern.along,0),Mt=new at(N0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],De,ro-.386,tt,16),e.ceramicWhite);Mt.name="elena-unlit-globe",t.add(Mt);{const T=B(p,-.3,Ve+.3),Y=B(p,-.3,-Ve-.3),J=Y[0]-T[0],K=Y[1]-T[1],le=Math.hypot(J,K),Z=[J/le,K/le];us(s,{p:T,d:Z,n:[Z[1],-Z[0]],len:le,H:v})}{const T=h0.gateway,Y=T.opening[1],J=T.thickness/2,K=new bo;K.moveTo(-Y-.16,0),K.lineTo(-Y,0),K.lineTo(-Y,T.archSpring),K.absellipse(0,T.archSpring,Y,T.archCrown-T.archSpring,Math.PI,0,!0,0),K.lineTo(Y,0),K.lineTo(Y+.16,0),K.lineTo(Y+.16,T.top-.13),K.quadraticCurveTo(0,T.top+.13,-Y-.16,T.top-.13);const le=new Go(K,{depth:T.thickness,bevelEnabled:!1,curveSegments:24});le.rotateY(Math.atan2(Qt.ax,Qt.az));const[Z,Q]=B(Qt,-J,0);le.translate(Z,0,Q),z.push(le);const fe=new bo,de=T.top-.13;fe.moveTo(-.98,de-.02),fe.quadraticCurveTo(0,de+.27,.98,de-.02),fe.lineTo(.98,de+.065),fe.quadraticCurveTo(0,de+.355,-.98,de+.065);const pe=new Go(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[be,q]=B(Qt,-.21,0);pe.rotateY(Math.atan2(Qt.ax,Qt.az)).translate(be,0,q),z.push(pe);for(const[ie,he,me]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ye=me/2;$e(s.ironB,Qt,ie-ye,ie+ye,he-ye,he+ye,0,.004),$e(s.rubber,Qt,ie-ye+.011,ie+ye-.011,he-ye+.011,he+ye-.011,.004,.007),$e(s.ironB,Qt,ie-.016,ie+.016,he-.04,he+.04,.007,.009)}for(const ie of T.points){const he=Qe(Qt,ie[0],ie[1])[1],me=Math.sign(he),ye=(Ce,mt,Ft,Wt,Xt,Je,ct)=>$e(Ce,Qt,mt,Ft,Math.min(Wt*me,Xt*me),Math.max(Wt*me,Xt*me),Je,ct);ye(s.stucco,-J,J,Y+.15,Math.abs(he),0,T.height),ye(s.painted,-J-.025,J+.025,Y+.14,Math.abs(he),1.99,2.06);for(let Ce=0;Ce<=8;Ce++){const mt=-.9+.091*Ce,Ft=Ce===0||Ce===8?.018:.009;ye(s.ironG,mt-Ft,mt+Ft,Y-.044,Y-.016,.045,1.99)}for(const Ce of[.045,.26,1.01,1.78,1.96])ye(s.ironG,-.92,-.15,Y-.05,Y,Ce,Ce+.032);for(const Ce of[.23,1.54])ye(s.ironB,-.22,-.1,Y-.06,Y+.04,Ce,Ce+.07);const Te=me>0?1.36:1.15;ye(s.painted,.13,8.75,Te,Te+.18,0,me>0?2.78:1.88),ye(s.painted,.13,8.75,Te-.025,Te+.205,1.87,1.94);const Fe=me>0?2.55:1.02,_e=me>0?1.62:1.07;ye(s.timberDark,Fe,Fe+_e,Te-.03,Te,.62,2.02);for(let Ce=0;Ce<28;Ce++)ye(s.timber,Fe,Fe+_e,Te-.045,Te-.03,.63+Ce*.049,.67+Ce*.049);ye(s.painted,Fe-.065,Fe+_e+.065,Te-.22,Te,.51,.6),ye(s.terra,Fe-.08,Fe+_e+.08,Te-.24,Te,.6,.635);for(let Ce=0;Ce<=12;Ce++){const mt=Fe+_e*Ce/12;ye(s.ironG,mt-.011,mt+.011,Te-.212,Te-.19,.63,2.07)}for(const Ce of[.7,1.46,2.04]){ye(s.ironG,Fe,Fe+_e,Te-.22,Te-.18,Ce,Ce+.028);for(const mt of[Fe,Fe+_e])ye(s.ironG,mt-.012,mt+.012,Te-.2,Te,Ce,Ce+.028)}for(const Ce of[1.3,2.2,4.7,5.6,6.5,7.4])ye(s.painted,Ce-.4,Ce+.4,.79,Te,0,.31),ye(s.coir,Ce-.36,Ce+.36,.84,Te-.05,.31,.32);const[Be,Ie]=B(Qt,.16,me*1.01),[qe,Oe]=B(Qt,.16,me*2.38);l.push({p:[Be,Ie],q:[qe,Oe],n:[-Qt.ax,-Qt.az],top:2.42,base:1.65})}const L=Js.walls.find(ie=>ie.id==="elena-north-corner-patio-wall");for(let ie=0;ie<2;ie++){const he=L.points[ie],me=L.points[ie+1],ye=Math.hypot(me[0]-he[0],me[1]-he[1]),Te=[(me[0]-he[0])/ye,(me[1]-he[1])/ye],Fe=[Te[1],-Te[0]],_e={p:he,d:Te,n:Fe,H:L.height},Be=Po(_e);Be(s.stucco,ie===1?.012:-.12,ye,-L.thickness,0,0,L.height),Be(s.painted,-.14,ye+.14,-L.thickness-.03,.04,L.height,L.height+.065);const Ie=(qe,Oe=0)=>[he[0]+qe*Te[0]+Oe*Fe[0],he[1]+qe*Te[1]+Oe*Fe[1]];if(ie)Xc(s,_e,t,e,a,Ys.lamp.out+L.thickness/2);else{const{centre:qe,y:Oe,tileW:Ce,words:mt,gap:Ft}=Ys.sign,[Wt,Xt]=Ie(qe-.04);i.push({x:Wt,z:Xt,y:Oe,nx:Fe[0],nz:Fe[1],text:mt.join(" "),w:mt.join("").length*Ce+2*Ft});const Je=L.doors[0],ct=Math.hypot(Je.at[0]-he[0],Je.at[1]-he[1]);for(let b=0;b<10;b++){const M=ct+Je.width*(b/10-.5);Be(s.timberDark,M,M+Je.width/10-.003,0,.046,0,Je.height)}Be(s.ironB,ct-.07,ct-.035,.04,.1,1.07,1.14)}for(const qe of Ys.climbers.filter(Oe=>Oe.segment===ie))l.push({p:Ie(qe.from),q:Ie(qe.to),n:Fe,top:qe.base+qe.height-.17,base:qe.base,stemAt:ie===0?.36:void 0})}const re=Ot.doorWidth/2;$e(s.painted,c,-2.5/2,Ot.wallWidth/2,-.09,.09,0,Ot.wallHeight+Ot.rise);for(const ie of Ot.steps){$e(s.painted,c,-ie.width/2,ie.width/2,ie.front,ie.back,0,ie.top-.02),$e(s.painted,c,-ie.width/2+.001,ie.width/2-.001,ie.front+.002,ie.back-.001,ie.top-.02,ie.top-.003);for(let he=0;he<6;he++){const me=ie.width*(he/6-.5);$e(s.terra,c,me,me+ie.width/6-.004,ie.front,ie.back-.004,ie.top-.02,ie.top)}}{const{height:ie,ring:he}=Ot.bed,[me,ye]=Ot.steps,[Te,Fe]=Qe(c,he[0][0],he[0][1]),[_e,Be]=Qe(c,...B(Gt,0,.92)),Ie=ye.width/2,qe=me.width/2+.14,Oe=-.18/2,Ce=(Je,ct)=>B(c,Je,ct),mt=[Ce(Ie,Oe),Ce(Ie,ye.back),Ce(Ie,me.back),Ce(qe-.003,me.back),Ce(qe-.003,Be-.003),Ce(_e,Be-.003),Ce(_e,Oe)],Ft=(Je,ct,b)=>s.painted.quad([ct[0],b,ct[1]],[Je[0],b,Je[1]],[Je[0],ie,Je[1]],[ct[0],ie,ct[1]]);Ft(mt[1],mt[2],ye.top-.02);for(let Je=2;Je<mt.length-1;Je++)Ft(mt[Je],mt[Je+1],Je===2?me.top-.02:-.012);const Wt=ie-.06,Xt=[Ce(qe+.035,Fe+.105),Ce(qe+.035,me.back+.035),Ce(Te+.014,me.back+.035),Ce(Te+.014,Oe-.11),Ce(_e-.06,Oe-.11),Ce(_e-.06,Fe+.105)];s.painted.horizontal(mt,ie,!0,void 0,[Xt]);for(let Je=0;Je<Xt.length;Je++)Ft(Xt[Je],Xt[(Je+1)%Xt.length],Wt);s.coir.horizontal(Xt,Wt)}{const{ring:ie,height:he}=Ot.eastPlanter,[,,[me],[,ye],[Te]]=ie.map(([Je,ct])=>Qe(c,Je,ct)),[Fe,_e,Be]=Ot.steps,Ie=-_e.width/2,qe=-.18/2,Oe=(Je,ct)=>B(c,Je,ct),Ce=Te+.12,mt=[Oe(Ie,qe),Oe(Ie,Be.front),Oe(Ie,_e.back-.004),Oe(Ie,Fe.back),Oe(-Fe.width/2,Fe.back),Oe(me,Fe.back),Oe(me,ye+.03),Oe(me-.009,ye+.009),Oe(me-.03,ye),Oe(Ce,ye),Oe(Ce,-1.119),Oe(Te-.018,-1.119),Oe(Te-.018,qe),Oe(-2.5/2,qe)],Ft=(Je,ct,b)=>{for(let M=0;M<b;M++){const[G,I]=Je[M],[C,R]=Je[(M+1)%Je.length],F=ct[M]??-.012;F>=he||s.painted.quad([G,F,I],[C,F,R],[C,he,R],[G,he,I])}};Ft(mt,[Be.top,_e.top-.02,_e.top,Fe.top-.02],mt.length-1);const Wt=[Oe(Te+.1,ye+.12),Oe(me,ye+.12),Oe(me,qe-.09),Oe(Te+.1,qe-.09)];s.painted.horizontal(mt,he,!0,void 0,[Wt]);const Xt=he-.065;Ft(Wt,Wt.map(()=>Xt),Wt.length),s.coir.horizontal(Wt,Xt)}{const ie=Ot.rise,he=ie+Ot.doorHeight,me=re-.054,ye=me-.077,Te=s.timberDark,Fe=Te.seed,_e=(Je,ct,b)=>{const[M,G]=B(c,Je,ct);return[M,b,G]},Be=[[ie+.009,ie+.124],[ie+.67,ie+.819],[he-.168,he-.079]];$e(Te,c,-re,re,-.098,-.086,ie,he);for(const[Je,ct]of[[Be[0][1],Be[1][0]],[Be[1][1],Be[2][0]]]){const b=ct-Je,M=ke+B0+.1;Te.seed=-b;for(let G=0;G<4;G++){const I=ye*(G*.5-1),C=I+ye*.5,R=(N,X)=>[G%2?.106-N:N,M+(G<2?X:b-X)],F=(N,X,V,se,xe,ve)=>Te.quadUV(_e(N,X,Je),_e(N,X,ct),_e(se,xe,ct),_e(se,xe,Je),R(V,0),R(V,b),R(ve,b),R(ve,0));F(I,-.098,0,I+.005,-.108,.003),F(I+.005,-.108,.003,C-.005,-.108,.103),F(C-.005,-.108,.103,C,-.098,.106)}}Te.seed=Fe;for(const Je of[-1,1]){const ct=(b,M,G,I)=>$e(Te,c,Je>0?b:-M,Je>0?M:-b,G,-.097,ie,I);ct(ye,me,-.13,he-.079),ct(me+.009,re,-.125,he-.046),ct(me+.017,me+.032,-.142,he-.061)}$e(Te,c,-re,re,-.125,-.097,he-.046,he),$e(Te,c,-me-.032,me+.032,-.142,-.097,he-.061,he-.046),Te.horizontal(qt(c,-me-.032,me+.032,-.142,-.098),he-.061,!1);for(const[Je,ct]of Be){const b=(M,G,I,C)=>Te.quadUV(_e(-ye,G,M),_e(-ye,C,I),_e(ye,C,I),_e(ye,G,M),[M,0],[I,0],[I,2*ye],[M,2*ye]);b(Je,-.098,Je,-.124),b(Je,-.124,Je+.007,-.13),b(Je+.007,-.13,ct-.007,-.13),b(ct-.007,-.13,ct,-.124),b(ct,-.124,ct,-.098)}const Ie=-me+.041,qe=ie+.81;$e(s.ironB,c,Ie-.017,Ie+.017,-.141,-.128,qe-.126,qe+.058),$e(s.ironB,c,Ie-.009,Ie+.009,-.18,-.139,qe-.009,qe+.009),$e(s.ironB,c,Ie-.012,Ie+.079,-.184,-.17,qe-.009,qe+.009);const[Oe,Ce]=B(c,Ie+.049,-.129),mt=new $(-c.cx,0,-c.cz),Ft=new zo().setFromUnitVectors(new $(0,1,0),mt),Wt=N0([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);c0.push(Wt.applyQuaternion(Ft).translate(Oe,qe-.091,Ce));for(const Je of[-re-Ot.frame.width,re])$e(s.painted,c,Je,Je+Ot.frame.width,-.15,.1,0,2.36);$e(s.painted,c,-re,re,-.15,.1,he,2.36),s.painted.horizontal(qt(c,-re,re,-.15,-.125),he,!1);const Xt=(Je,ct,b,M,G)=>{const I=R=>{const F=Je*(R/8-1),N=.0275*(1+Math.cos(Math.PI*F/Je)),X=(V,se)=>{const[xe,ve]=B(c,F,V);return[xe,se+N,ve]};return[X(ct-.06,M),X(-ct,M),X(-ct,b),X(ct-.06,b)]};let C=I(0);s.painted.quad(C[0],C[1],C[2],C[3]);for(let R=1;R<=16;R++){const F=I(R);for(let N=G?0:1;N<4;N++){const X=(N+1)%4;s.painted.quad(C[N],F[N],F[X],C[X])}C=F}s.painted.quad(C[3],C[2],C[1],C[0])};Xt(Ot.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Xt(Ot.frame.copingHalfWidth,.205,2.34,2.395,!0)}const we=Js.walls.find(ie=>ie.id==="cervantes-north-garden-wall-west"),[ae,Se]=we.points,Ne=Dt(Se,[ae[0]-Se[0],ae[1]-Se[1]]),Ze=Math.hypot(ae[0]-Se[0],ae[1]-Se[1]);$e(s.painted,Ne,0,Ze,-.11,.11,0,we.height+lt),$e(s.painted,Ne,0,Ze,-.14,.14,we.height+lt,we.height+lt+.065);for(const ie of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:B(Ne,ie,-.13),q:B(Ne,ie+2.12,-.13),n:[-Ne.cx,-Ne.cz],top:2.75,base:1.25});for(const ie of[-.535,-.175])$e(s.ironB,Gt,-1.015,-.665,ie-.175,ie+.175,0,.004),$e(o,Gt,-1.004,-.676,ie-.164,ie+.164,.004,.006);X0.forEach((ie,he)=>{const me=lt*(he+1)/X0.length;$e(s.painted,Gt,ie,X0[he+1]??d0,.02,.78,0,me-.005),$e(o,Gt,ie-.016,ie+.095,.01,.78,me-.043,me+.004)})}Rc(s,e,t,i,l);const dt=Yt,wt=6.05;$e(s.stucco,dt,q0,m0,-At-.3,-At,0,wt),$e(s.stucco,dt,q0,m0,At,At+.3,0,wt),$e(s.painted,dt,q0,m0,-At,At,F0,F0+.25),$e(s.stucco,dt,q0,m0,-At-.3,At+.3,wt-.2,wt),s.soffit.horizontal(qt(dt,q0,m0,-At,At),F0,!1),z.push(Ao(dt,q0-.3,At+.3,0,wt,At-.1,lt+1.48,.3)),z.push(Ao(dt,m0-.3,At+.3,0,wt,1.1,lt+1.73,.3));{const[T,Y]=B(dt,3.4,0);_a(s,dt,3.4,F0),r.push({x:T,y:F0-.39,z:Y}),a.push({x:T,y:F0-.39,z:Y,hanging:!0});const J=B(dt,q0-.3,-At-.3),K=B(dt,q0-.3,At+.3),le=K[0]-J[0],Z=K[1]-J[1],Q=Math.hypot(le,Z),fe=[le/Q,Z/Q];us(s,{p:J,d:fe,n:[-dt.ax,-dt.az],len:Q,H:wt});const de=B(dt,1.68,At-.01);i.push({x:de[0],y:lt+1.74,z:de[1],nx:-dt.cx,nz:-dt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const pe of[-1,1]){const be=(q,L,re,we,ae,Se,Ne)=>$e(q,dt,L,re,pe*At-Math.max(pe*we,pe*ae),pe*At-Math.min(pe*we,pe*ae),lt+Se,lt+Ne);be(s.painted,q0,7.1,0,.045,0,.14),be(s.timberDark,2.24,3.96,0,.084,0,2.3),be(s.painted,2.18,4.02,0,.26,0,.095),be(s.terra,2.23,3.97,.08,.24,.095,.11);for(const q of[2.33,3.11]){be(s.timber,q,q+.76,.084,.11,.11,2.22);for(const[L,re]of[[.2,.86],[.97,2.13]])be(s.timberDark,q+.08,q+.68,.11,.132,L,re),be(s.timber,q+.11,q+.65,.132,.145,L+.035,re-.035)}for(const q of[3.02,3.16])be(s.ironB,q,q+.034,.11,.19,.92,.98);be(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let q=0;q<18;q++)be(s.timber,5.16,5.88,.035,.056,1.04+.055*q,1.08+.055*q);be(s.terra,5.08,5.96,0,.13,.96,1)}}{const T=_0.find(q=>q.id==="miguel-inner"),Y=T.pts[T.pts.length-2],J=T.pts[T.pts.length-1],K=Dt(Y,[J[0]-Y[0],J[1]-Y[1]]),le=Math.hypot(J[0]-Y[0],J[1]-Y[1]);z.push(Ao(K,le-.6,2.6,0,3.6,.85,lt+2,.35));for(const q of[-1,1]){const L=(ae,Se,Ne,Ze,ie,he,me)=>$e(ae,Vt,Se,Ne,q>0?Ze:-ie,q>0?ie:-Ze,lt+he,lt+me);L(s.painted,-.36,S0-.94,1.27,1.55,0,3.4),L(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ae of[1.14,1.85]){for(const[Se,Ne]of[[.12,.84],[.95,2.15]])L(s.timber,ae,ae+.65,1.18,1.2,Se,Ne);L(s.ironB,ae+.53,ae+.58,1.13,1.19,.89,.95)}L(s.painted,1.03,2.63,1.03,1.265,0,.08);const re=B(Vt,S0-1,q*.54),we=B(Vt,S0-1,q*1.7);l.push({p:re,q:we,n:[-Vt.ax,-Vt.az],top:3.28,base:2.48})}s.soffit.horizontal(qt(Vt,-.35,S0,-1.27,1.27),F0,!1),$e(s.painted,Vt,-.35,S0,-1.4,1.4,F0,F0+.24);for(const q of[2.55,7.35])_a(s,Vt,q,F0);for(const q of[-1,1]){const L=1.27*q,re=Math.min(L,L-q*.05),we=Math.max(L,L-q*.05);$e(s.timberDark,Vt,6.35,7.26,re,we,lt,lt+2.14);for(let ae=0;ae<3;ae++)$e(s.timber,Vt,6.43,7.18,re-.02,we+.02,lt+.16+ae*.63,lt+.71+ae*.63)}z.push(Ao(Vt,S0-1.18,1.55,0,4,1.05,lt+1.68,.24));const Z=B(K,le-.6,2.6),Q=B(K,le-.6,-2.6),fe=Q[0]-Z[0],de=Q[1]-Z[1],pe=Math.hypot(fe,de),be=[fe/pe,de/pe];us(s,{p:Z,d:be,n:[be[1],-be[0]],len:pe,H:3.6})}const f0=(T,Y)=>{const[J,K]=Qe(Gt,T,Y);return J>-.95&&J<4.3&&K<0},jt=(T,Y)=>Vn(m,T,Y),Ht=(T,Y)=>b0(p0[1],T,Y,.35)||b0(p0[2],T,Y,.35)||b0(p0[3],T,Y,.35)||b0(p0[0],T,Y,.1);for(const T of _0){let Y=0;for(let J=0;J+1<T.pts.length;J++){const K=T.pts[J],le=T.pts[J+1],Z=Math.hypot(le[0]-K[0],le[1]-K[1]),Q=[(le[0]-K[0])/Z,(le[1]-K[1])/Z];for(const fe of[-1,1]){const de=[-Q[1]*fe,Q[0]*fe],pe=.3;let be=null,q=null;const L=we=>{if(be===null)return;const ae=be,Se=we,Ne=K[0]+Q[0]*((ae+Se)/2)+de[0]*(T.hw+.06),Ze=K[1]+Q[1]*((ae+Se)/2)+de[1]*(T.hw+.06),ie=g1(Ne,Ze);if(T.id==="cervantes"&&fe>0&&(J===2||J===1&&ae>Z-1.3)){be=null;return}if(T.id==="cervantes"&&J===2){const he=(ye,Te,Fe)=>[K[0]+Q[0]*ye+de[0]*Te,Fe,K[1]+Q[1]*ye+de[1]*Te],me=[ae,...ae<d0&&Se>d0?[d0]:[],Se];for(let ye=1;ye<me.length;ye++){const Te=me[ye-1],Fe=me[ye],_e=.18+lt*Math.min(1,Te/d0),Be=.18+lt*Math.min(1,Fe/d0),Ie=fe>0?.75:.87,qe=1.62-Ie;s.painted.quad(he(Te,Ie,_e),he(Te,qe,_e),he(Fe,qe,Be),he(Fe,Ie,Be)),s.painted.quad(he(Te,Ie,0),he(Te,Ie,_e),he(Fe,Ie,Be),he(Fe,Ie,0)),s.painted.quad(he(Fe,qe,0),he(Fe,qe,Be),he(Te,qe,_e),he(Te,qe,0))}be=null;return}s.painted.obox(Ne,Ze,Q[0],Q[1],Se-ae,.12,0,ie+.2),be=null},re=we=>{if(q===null)return;const ae=q,Se=we;if(Se-ae>.5){const Ne=T.front+.13,Ze=K[0]+Q[0]*((ae+Se)/2)+de[0]*Ne,ie=K[1]+Q[1]*((ae+Se)/2)+de[1]*Ne,he=J===2&&fe<0&&Math.abs(ae-4.2)<.01&&Se===Z,me=T.id==="cervantes"&&(he||ja(Ze,ie))?Jo([s.stucco.idx,s.painted.idx]):void 0,ye=1.85;s.stucco.obox(Ze,ie,Q[0],Q[1],Se-ae,.26,-.02,ye),s.painted.obox(Ze,ie,Q[0],Q[1],Se-ae+.02,.32,ye,ye+.06),s.painted.obox(Ze,ie,Q[0],Q[1],Se-ae,.2,ye+.06,ye+.12),me==null||me();const Te=[K[0]+Q[0]*ae+de[0]*T.front,K[1]+Q[1]*ae+de[1]*T.front],Fe=[K[0]+Q[0]*Se+de[0]*T.front,K[1]+Q[1]*Se+de[1]*T.front];l.push({p:Te,q:Fe,n:[-de[0],-de[1]],top:ye+.1})}q=null};for(let we=0;we<Z;we+=pe){const ae=we+pe/2,Se=K[0]+Q[0]*ae+de[0]*(T.hw+.06),Ne=K[1]+Q[1]*ae+de[1]*(T.hw+.06);let Ze=!jt(Se,Ne)&&!Ht(Se,Ne);for(const Wt of _0)Wt!==T&&ko(Wt,Se,Ne).d<Wt.hw+.1&&(Ze=!1);for(const Wt of p0)b0(Wt,Se,Ne,.05)&&(Ze=!1);Se>st.x0&&Se<st.x1&&Ne>st.z0&&Ne<st.z1&&(Ze=!1);const ie=T.id==="pool-link"||T.id==="elena-north"&&ae<d1+8.8,he=T.id==="cervantes"&&fe>0&&Math.abs(Qe(c,Se,Ne)[0])<.72,me=T===m1||T===fn&&(J>0||ae>29.6||ae<(fe>0?18.6:10)),ye=T.id==="cervantes"&&fe<0&&f0(Se,Ne);(he||ie||me||ye)&&(Ze=!1);const Te=T.id==="cervantes"&&ja(Se,Ne);Ze&&!Te&&be===null&&(be=we),(!Ze||Te)&&L(we);const Fe=K[0]+Q[0]*ae+de[0]*(T.front+.15),_e=K[1]+Q[1]*ae+de[1]*(T.front+.15);let Be=!jt(Fe,_e)&&!Ht(Fe,_e)&&!Ja(Fe,_e,.3);for(const Wt of _0)Wt!==T&&ko(Wt,Fe,_e).d<Wt.front+.05&&(Be=!1);Math.hypot(Fe+145.08,_e-52.69)<3.3&&(Be=!1),(me||ye||ie||T.id==="elena-north"&&fe>0&&ae>33||T.id==="cervantes"&&fe>0&&Y+ae>12.5)&&(Be=!1),Be&&q===null&&(q=we),Be||re(we);const Ie=(T.hw+.15+T.front)/2,qe=K[0]+Q[0]*ae+de[0]*Ie,Oe=K[1]+Q[1]*ae+de[1]*Ie,[Ce,mt]=Qe(Gt,qe,Oe);!(Ce>-.8&&Ce<4.2&&mt<-.7&&mt>-3)&&Ze&&!jt(qe,Oe)&&!Ja(qe,Oe,.1)&&Math.round(ae/pe)%2===0&&u.push({x:qe,z:Oe,nx:de[0],nz:de[1],width:T.front-T.hw-.2,lane:T.id,s:Y+ae})}L(Z),re(Z)}Y+=Z}}s.painted.obox((st.x0+st.x1)/2,st.z1+.1,1,0,st.x1-st.x0,.2,0,.5),_c(s),xc(s),yc(t,e);const Ke=(T,Y,J=!0,K="")=>{if(!T.vertexCount)return;const le=new at(T.build(),Y);le.castShadow=J,le.receiveShadow=!0,le.name=K,t.add(le)};Ke(St,it({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ke(a0,it({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:U0},surface:`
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
  vec2 centre = axis*(${l0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ke(n,M1(),!0,"eva-whitewash"),Ke(s.stucco,e.stucco,!0,"stucco"),Ke(s.painted,e.painted,!0,"painted"),Ke(s.glass,e.glass,!1,"glass"),Ke(s.timber,e.timber,!0,"timber"),Ke(s.timberDark,e.timberDark,!0,"timberDark"),Ke(s.ironG,e.ironGreen,!0,"ironG"),Ke(s.ironB,e.ironBlack,!0,"ironB"),Ke(s.terra,e.terracotta,!0,"terra"),Ke(s.eaveClay,e.pot,!0,"eave-course"),Ke(s.roof,e.roof,!0,"roof"),Ke(s.soffit,e.painted,!1,"soffit"),Ke(s.lantern,e.lanternPane,!1,"lantern"),Ke(s.pane,e.lanternPane,!1,"lantern-panes");{const T=new Os(.032,12,8);for(const Y of r){const J=new at(T,e.bulb);J.position.set(Y.x,Y.y,Y.z),J.scale.set(1,1.35,1),t.add(J)}}if(c0.length){const T=new at(Fo(c0),e.ironBlack);T.castShadow=!0,T.receiveShadow=!0,T.name="lantern-iron",t.add(T)}if(Xo.length){const T=new at(Fo(Xo),e.terracotta);T.castShadow=!0,T.receiveShadow=!0,T.name="tile-mouths",t.add(T)}Ke(o,e.junctionStone,!0,"elena-inserts"),Ke(_t,Uc(),!1,"elena-lion-border"),Ke(s.ceramic,e.ceramicBlue,!1,"ceramic"),Ke(s.awning,e.awning,!0,"awnings"),Ke(s.shutterG,e.timberGreen,!0,"shutters-green"),Ke(s.coir,e.coir,!1,"doormats"),Ke(s.hose,e.hose,!0,"hose"),Ke(s.rubber,e.rubber,!1,"rubber");for(const[T,Y]of z.entries()){const J=new at(Y,T<2?e.painted:e.stucco);J.castShadow=!0,J.receiveShadow=!0,t.add(J)}{const[T,Y]=B(Ae,y0/2,0),[J,K]=B(Yt,m0/2,0),le=Q=>Math.min(Math.hypot(Q[0]-T,Q[1]-Y),Math.hypot(Q[0]-J,Q[1]-K)),Z=Zs.slice().sort((Q,fe)=>le(Q)-le(fe)).slice(0,24);Xe.uStains.value.forEach((Q,fe)=>Z[fe]?Q.set(Z[fe][0],Z[fe][1],Z[fe][2],Z[fe][3]):Q.set(0,0,0,0))}return{group:t,masses:m,lanterns:a,climbers:l,beds:u,signs:i,bulbs:r}}function Qc(){return{stucco:Rn(),stuccoWarm:Rn(new je(1,.97,.92),"stuccoWarm"),painted:Ni(),glass:Hi(),timber:js(new je(.3,.15,.07),"timber"),timberDark:js(new je(.16,.085,.045),"timberDark"),timberBench:js(new je(.11,.07,.045),"timberBench"),ironGreen:Ya(new je(.035,.085,.055),"ironGreen"),ironBlack:Ya(new je(.018,.018,.02),"ironBlack"),terracotta:Ui(),rubber:$i(),roof:Bi(),leaves:Ta("leaves",.72),bracts:Ta("bracts",.6),fronds:Ta("fronds",.5),bark:sa(),palmBark:sa(new je(.24,.19,.13),"palmbark"),pot:Yi(),ceramicBlue:aa(null,new je(.55,.62,.78),"ceramicBlue"),ceramicWhite:aa(null,new je(.8,.8,.76),"ceramicWhite"),coping:Xi(),steel:Ji(),poolTile:ec(),awning:Oi(),lantern:_n(7),lanternPane:tc(),bulb:_n(55),foliageCore:Zi(),brass:Ki(),lawnLime:it({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  float stain = (1.-smoothstep(.015,.095,uv.y+.025*(mottling-.5)))*(1.-max(0.,wn.y));
  float chips = smoothstep(.65,.83,.7*grain+.3*mottling);
  float dirt = smoothstep(.49,.73,mottling+.24*(grain-.5))*(1.-smoothstep(.02,.082,uv.y));
  s.albedo = mix(vec3(.88,.835,.75),vec3(.32,.265,.19),min(1.,.78*stain+chips*.38+.54*dirt))
             *(.8+.22*mottling+.14*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling-.001*chips;
  return s;
}`}),junctionStone:it({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. Keep the two flush lids and the E1 aggregate unchanged.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Gt.ox},${Gt.oz});
  vec2 axis = vec2(${Gt.ax},${Gt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${X0[0]} : (course < 2.5 ? ${X0[1]} : ${X0[2]});
  float depth = dot(offset,axis)-station;
  float top = .2*course+.004-wp.y;
  if (course >= 1. && course <= 3. && top > -.001 && top < .048
      && across > .009 && across < .781 && depth > -.017 && depth < .096) {
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.45,.365)*(.91+.18*mottling+.34*chip+.42*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:it({key:"elena-turf",uniforms:{uPoolPlan:{value:u1()}},surface:`
${f1}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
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
    float contact = 1.-smoothstep(.084,.235,length(root)+.035*(dry-.5));
    s.albedo = mix(s.albedo,vec3(.060,.043,.026),.72*contact);
  }
  return s;
}`}),cushion:$o(new je(.72,.68,.6),"cushion"),lounger:$o(new je(.75,.74,.72),"loungerframe"),lifeRing:$o(new je(.75,.12,.06),"lifering"),lifeRingWhite:$o(new je(.8,.8,.78),"liferingw"),soil:$o(new je(.12,.08,.05),"soil"),timberGreen:js(new je(.035,.11,.06),"timberGreen"),coir:oc(),hose:$o(new je(.03,.22,.06),"hose"),soilMound:sc()}}function e2(e,o,t){const{water:n,id:s}=o,r=new et,a=new et,l=new et;l.horizontal(n,Ci);const u=n.map(([i,f],h)=>{const[m,d]=n[(h+n.length-1)%n.length],[p,v]=n[(h+1)%n.length],y=Math.hypot(v-d,p-m);return(x,g)=>[i+(v-d)*x/y,g,f-(p-m)*x/y]});let c=0;for(let i=0;i<n.length;i++){const f=(i+1)%n.length,h=u[i],m=u[f],d=c+Math.hypot(n[i][0]-n[f][0],n[i][1]-n[f][1]);a.quadUV(h(0,-.4),m(0,-.4),m(0,0),h(0,0),[c,-.4],[d,-.4],[d,0],[c,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<p.length;v++){const y=p[v-1],x=p[v];r.quadUV(h(...y),m(...y),m(...x),h(...x),[c,0],[d,0],[d,.03],[c,.03])}c=d}for(const[i,f,h]of[[a,t.poolTile,"mosaic"],[r,t.coping,"coping"],[l,Qi(o),"water"]]){const m=new at(i.build(),f);m.name=s+"-"+h,m.receiveShadow=!0,m.castShadow=h==="coping",e.add(m)}}function t2(e,o){const t=new D0;t.name="pool-gardens";const n=[];for(const h of o)e2(t,h,e);const s=[],r=(h,m=.022)=>{const d=new Ts(h.map(p=>new $(...p)));s.push(new As(d,h.length*7,m,10,!1))},a=(h,m)=>{s.push(new A0(.055,.07,.028,16).translate(h,.014,m))};function l(h,m,d){const[p,v]=d,y=m[0]-h[0],x=m[1]-h[1],g=Math.hypot(y,x);for(const S of[-1,1]){const[k,P]=S<0?h:m,z=p+y*S/2,w=v+x*S/2;a(k,P),r([[k,0,P],[k,.59,P],[(k+z)/2,.79,(P+w)/2],[z,.56,w],[z,-.96,w]]),n.push({x:k,z:P,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new os(g,.028,.1).rotateY(-Math.atan2(x,y)).translate(p,S,v))}for(const h of o)for(const m of h.ladders??[])l(...m);for(const{steps:h}of o){if(!h)continue;const{start:[m,d],forward:[p,v]}=h;for(const y of[-.35,.35]){const x=(S,k)=>[m+S*p-y*v,k,d+S*v+y*p],g=x(-.35,0);a(g[0],g[2]),r([g,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[h,m]of o.flatMap(d=>d.showers??[]))a(h,m),r([[h,0,m],[h,1.8,m],[h-.03,1.99,m],[h-.19,2.13,m],[h-.33,2.13,m],[h-.36,2.09,m]],.024),s.push(new A0(.031,.068,.046,20).translate(h-.36,2.07,m)),s.push(new A0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,m)),n.push({x:h,z:m,r:.07});const u=[],c=[];for(const[h,m]of o.flatMap(d=>d.covers??[]))u.push(new A0(.14,.14,.008,48).translate(h,.004,m)),c.push(new A0(.012,.012,.003,12).translate(h+.08,.009,m));for(const[h,m]of o.flatMap(d=>d.drains??[])){const d=new et;d.box(h-.19,0,m-.19,h+.19,.006,m+.19),u.push(d.build()),c.push(new A0(.15,.15,.006,48).translate(h,.009,m));for(const p of[.054,.079,.104,.129])s.push(new Ro(p,.004,6,48).rotateX(Math.PI/2).translate(h,.013,m));for(let p=0;p<4;p++)s.push(new os(.27,.005,.008).rotateY(p*Math.PI/4).translate(h,.014,m));s.push(new A0(.042,.042,.01,24).translate(h,.015,m))}for(const[h,m]of[[u,e.coping],[c,e.ironBlack]]){if(!h.length)continue;const d=new at(Fo(h),m);d.receiveShadow=!0,t.add(d)}const i=[],f=[];for(const{centre:h,rings:m}of o)for(const[d,p]of m??[]){const v=Math.atan2(h[0]-d,h[1]-p);a(d,p),s.push(new A0(.025,.031,1.23,12).translate(d,.615,p));const y=x=>x.translate(0,0,.104).rotateY(v).translate(d,.92,p);s.push(new os(.042,.04,.21).rotateY(v).translate(d+.08*Math.sin(v),1.135,p+.08*Math.cos(v))),i.push(y(new Ro(.287,.064,14,56)));for(let x=0;x<4;x++)f.push(y(new Ro(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),f.push(y(new Ro(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));n.push({x:d,z:p,r:.13})}for(const[h,m]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!h.length)continue;const d=new at(Fo(h),m);d.castShadow=d.receiveShadow=!0,t.add(d)}return{group:t,obstacles:n}}function o2(e){const{group:o,obstacles:t}=t2(e,[va,ga]),n=new et,s=new et;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;s.box(a-.235,.048,.45,a+.235,.477,.454);for(let l=0;l<10;l++)n.box(a-.228,.062+.04*l,.454,a+.228,.09+.04*l,.472);s.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[s,e.ironBlack]]){const l=new at(r.build(),a);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function s2(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const l=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let c=1;c<l;c++)a.beginPath(),a.moveTo(c/l*512,0),a.lineTo(c/l*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;a.fillStyle="#14181e",a.fillRect(c,15,f,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,c+f/2,50,f-6),c+=f+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(a.fillStyle="#181923",a.fillRect(f*c+1,0,c-2,s),a.fillStyle="#fffced",a.fillText(i,(f+.5)*c,s*.54,c-5))})}const u=new fa(r);return u.colorSpace=nn,u.anisotropy=4,u}function ds(e,o=18){return new e1(e.map(([t,n])=>new Jt(t,n)),o)}function a2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new et,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[u,c,i]of e){const f=i*Math.PI/180,h=Array.from({length:t},(m,d)=>{const p=2*Math.PI*d/t,v=Math.cos(p),y=Math.sin(p),x=v*u/1e3,g=y*u/1e3;return o.vertex([x,c/1e3,g],[v*Math.sin(f),Math.cos(f),y*Math.sin(f)],x,g)});for(let m=0;m<t;m++){const d=(m+1)%t;r.length?(o.tri(r[m],h[m],h[d]),o.tri(r[m],h[d],r[d])):o.tri(n,h[m],h[d])}r=h}for(let u=0;u<t;u++)o.tri(s,r[(u+1)%t],r[u]);const a=it({key:"elena-lawn-cover",surface:`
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
}`}),l=new at(o.build(),a);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function n2(e,o){const t=new D0;t.name="props";const n=[],s=[];for(const g of o.signs){const S=g.h??(g.text.length<=3?.18:.22),k=new Qn(g.w,S),P=aa(s2(g.text,g.w,g.darkTiles),new je(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),z=new at(k,P);z.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),z.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(z)}const r=ds([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ds([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=ds([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=ds([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=ds(c,32),f=i.getIndex().array,h=(c.length-1)*6,m=[],d=[];for(let g=0;g<f.length;g+=h){const S=g+h;m.push(...f.subarray(g,S-6)),d.push(...f.subarray(S-6,S))}i.setIndex(m.concat(d)),i.clearGroups(),i.addGroup(0,m.length,0),i.addGroup(m.length,d.length,1);const p=it({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${ke.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Ae.ox},${Ae.oz}), vec2(${Ae.cx},${Ae.cz})));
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
    }`}),v=(g,S,k,P,z="none",w=!1,E=0)=>{const D=E?new at(i,[p,e.soil]):new at(w?l:P?r:a,w?e.ceramicBlue:e.pot);E&&!P&&D.scale.set(.66,.64,.66),D.position.set(g,S+(E?.012*(P?1:.7):.03),k);const U=new at(u,E?p:e.pot);U.position.set(g,S,k),U.scale.setScalar(P?1:.7),U.receiveShadow=!0,t.add(U),D.rotation.y=g*3.1,D.castShadow=!0,D.receiveShadow=!0,t.add(D);const O=P?.5:w?.55:.31;n.push({x:g,y:S+O+(E&&P?.47-E*.055:P?.45:.26),z:k,r:E&&P?.46:P?.48:.28,n:P?520:180,flower:z,hall:!!E}),s.push({x:g,z:k,r:P?.38:.25})};for(const g of[-1,1]){const[S,k]=B(Ae,8.25,g);v(S,ke,k,!0,"none",!1,g)}const y=new et,x=new et;for(const[g,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,P]=B(Ae,g,S),z=(w,E,D,U,O,j,W)=>{const[ne,ce]=B(Ae,g+E,S+D);w.obox(ne,ce,Ae.ax,Ae.az,U,O,ke+j,ke+W)};z(y,0,0,.677,.395,0,.255),z(x,0,0,.636,.357,.255,.292);for(const w of[-1,1])z(y,w*.33,0,.04,.42,.255,.314),z(y,0,w*.19,.62,.04,.255,.314);s.push({x:k,z:P,r:.25}),n.push({x:k,y:ke+.57,z:P,r:.28,n:180,flower:"none",hall:!0});for(let w=0;w<3;w++){const[E,D]=B(Ae,g+.24*w,S);n.push({x:E,y:ke+.81+w*.23+(S>0?.12:0),z:D,r:.34+.03*w,n:235,hall:!0})}}for(const g of[new at(y.build(),e.painted),new at(x.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,S,k]of[[1.78,-At+.35,!0],[1.68,At-.35,!0],[5.6,-At+.3,!1]]){const[P,z]=B(Yt,g,S);v(P,lt,z,k,"none",!k)}for(const g of[-1,1]){const[S,k]=B(Vt,S0-1.72,g*.86);v(S,lt,k,!1,"red")}for(const[g,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])v(g,0,S,!1,"red");{const g=new et,[S,k]=B(Yt,5.75,At-.28),P=Yt.ax,z=Yt.az;for(let E=-2;E<=2;E++)g.obox(S+Yt.cx*E*.082,k+Yt.cz*E*.082,P,z,1.5,.074,.42,.46);for(const E of[.55,.67,.79])g.obox(S+Yt.cx*.17,k+Yt.cz*.17,P,z,1.5,.045,E,E+.105);for(const E of[-.65,.65])g.obox(S+P*E,k+z*E,P,z,.06,.4,0,.42),g.obox(S+P*E+Yt.cx*.17,k+z*E+Yt.cz*.17,P,z,.05,.05,.42,.9);const w=new at(g.build().translate(0,lt,0),e.timberBench);w.castShadow=!0,w.receiveShadow=!0,t.add(w),s.push({x:S+P*.5,z:k+z*.5,r:.35},{x:S-P*.5,z:k-z*.5,r:.35})}return t.add(a2()),{group:t,balls:n,obstacles:s}}const r2=`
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
}`,i2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function c2(e){const o=new D0;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const l=new V0;l.setAttribute("position",new gn(r,3)),l.setAttribute("aSeed",new gn(a,4));const u=s.a1-s.a0,c=s.c1-s.c0,i=new sn({vertexShader:r2,fragmentShader:i2,uniforms:{uTime:Xe.uTime,uSunColor:Xe.uSunColor,tShadow:{value:null},uShadowMat:{value:new k0},uBoxMin:{value:new $(0,s.y0,0)},uBoxSize:{value:new $(u,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:rr,depthWrite:!1,transparent:!0}),f=new ir(l,i);f.frustumCulled=!1;const[h,m]=B(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new $(s.f.ax,0,s.f.az),new $(0,1,0),new $(s.f.cx,0,s.f.cz)),f.matrix.setPosition(h,0,m),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(s,r)=>{const a=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=a?a.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!a}}}async function l2(e,o,t){const n=new D0;n.name="world";const s=Qc(),r=()=>new Promise(_=>setTimeout(_,0));o(.05,"Laying the terracotta");const a=Vi(ic(lc)),l=new at(kc(P1),a);l.receiveShadow=!0,l.name="ground",n.add(l);{const _=new V0,H=[[1,y0,-Ve,.12],[l0.level.rampLength,y0,.12,Ve],[y0,Ut.a1,-Ut.hw,Ut.hw],[t0.a0,t0.a1+.3,-1.7,t0.hw]],ee=[],te=[];for(const[ot,ft,St,_t]of H){const It=ee.length/3;for(const[zt,bt]of[[ot,St],[ft,St],[ft,_t],[ot,_t]]){const[kt,o0]=B(Ae,zt,bt);ee.push(kt,ke,o0)}te.push(It,It+2,It+1,It,It+3,It+2)}if(_.setAttribute("position",new Lt(ee,3)),_.setAttribute("normal",new Lt(ee.map((ot,ft)=>ft%3===1?1:0),3)),_.setAttribute("uv",new Lt(new Array(ee.length/3*2).fill(0),2)),_.setIndex(te),_.computeVertexNormals(),_.getAttribute("normal").getY(0)<0){for(let ot=0;ot<te.length;ot+=3)[te[ot+1],te[ot+2]]=[te[ot+2],te[ot+1]];_.setIndex(te),_.computeVertexNormals()}const Re=new at(_,a);Re.receiveShadow=!0,n.add(Re)}await r();const u=new et,c=(_,H,ee,te,Ge,Re,ot=Re)=>{const ft=(St,_t,It)=>{const[zt,bt]=B(_,St,_t);return[zt,It,bt]};u.quad(ft(H,te,Re),ft(H,Ge,Re),ft(ee,Ge,ot),ft(ee,te,ot))},i=-1.075;c(Gt,0,d0,i,.02,0,lt);const[f,h]=B(Gt,0,i),[m,d]=B(Gt,d0,i),p=[-Gt.cx,0,-Gt.cz];u.tri(u.vertex([f,0,h],p,0,0),u.vertex([m,lt,d],p,d0,lt),u.vertex([m,0,d],p,d0,0)),X0.forEach((_,H)=>c(Gt,_,X0[H+1]??d0,.02,.77,lt*(H+1)/X0.length)),n.add(Gc(s,a)),n.add(Pc(s)),n.add(zc(s,a)),n.add(Tc(s,t.foliageDensity)),c(Gt,d0,s1,-1.12,1.12,lt);const v=(_,H=!1)=>{const ee=ot=>Qe(Gt,...B(Yt,ot,_))[1],te=H?m0:(-1.12-ee(0))/(ee(1)-ee(0)),[Ge,Re]=B(Yt,te,_);return[Ge,lt+(H?.001:0),Re]};u.quad(v(-At),v(At),v(At,!0),v(-At,!0)),c(T0,0,gt.end,-.64,gt.across[0],0,.5),gt.risers.forEach((_,H)=>c(T0,_+Do,gt.risers[H+1]??gt.end,gt.across[0],gt.across[1],.5*(H+1)/gt.risers.length)),n.add(Ic(s));const y=_0.find(_=>_.id==="miguel-inner");for(let _=1;_<y.pts.length;_++){const[H,ee]=y.pts[_-1],[te,Ge]=y.pts[_],Re=Dt([H,ee],[te-H,Ge-ee]);c(Re,-.07,Math.hypot(te-H,Ge-ee)+.07,-1.15,1.15,lt+5e-4*_)}const x=(_,H)=>{const[ee,te]=B(Vt,-.35,_);if(H)return[ee,lt+.002,te];const Re=(-1.5-Qe(e0,ee,te)[1])/(Vt.ax*e0.cx+Vt.az*e0.cz);return[ee+Vt.ax*Re,lt,te+Vt.az*Re]};u.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),p1.draw(u);const g=new at(u.build(),a);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const S=Jc(s);S.signs.push(...Gr),n.add(S.group),n.add(nc(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=o2(s);n.add(k.group);const P=n2(s,S);n.add(P.group),await r();const z=[...k.obstacles,...P.obstacles],w=(_,H)=>{if(mc(_,H))return!1;const[ee,te]=Qe(Ae,_,H);if(ee>=Ut.a1-.34&&ee<=t0.a1&&Math.abs(te)<t0.hw)return!1;const Ge=ee>y0-.55?1.15:Ve;let Re=ee>=-1.38&&ee<Ut.a1-.34&&Math.abs(te)<Ge-.22;if($a(ee,te,.22)&&(Re=!0),ee>=0&&ee<Ut.a1&&Math.abs(te)<Ve&&!Re)return!1;for(const yt of _0){const a0=ko(yt,_,H);a0.d<=yt.hw-.05&&a0.s>=yt.walk[0]&&a0.s<=yt.walk[1]&&(Re=!0)}if(!Re)for(const yt of p0)b0(yt,_,H,-.22)&&(Re=!0);!Re&&_>st.x0+.25&&_<st.x1&&H>st.z0+.25&&H<st.z1-.25&&(Re=!0),!Re&&_>-137.65&&_<-119.7&&H>85.8&&H<99.3&&(Re=Ua(_,H)||_>-137.58+Math.max(0,H-89.43)*.45&&_<-121&&H>86.3&&H<98);const[ot,ft]=Qe(Gs,_,H);ot>=-.56&&ot<To-.22&&Math.abs(ft)<.31&&(Re=!0);const[St,_t]=Qe(T0,_,H);if(St>=0&&St<gt.end&&(_t<-.6||_t>gt.across[1])&&Math.abs(_t)<1.4||St>2.4&&St<3.7&&Math.abs(_t)>.61&&Math.abs(_t)<1.4||(Re=Sr(_,H)||yi(_,H)||zn(_,H)||(Er(_,H)??Re),yr(_,H)||!Re&&!xr(_,H))||H>89&&H<101&&_<-134&&_>-140&&(ao(_,H,Ka)||ur(_,H,Ka)<.22))return!1;const[It,zt]=Qe(Vt,_,H);if(It>S0-1.39&&It<S0-.78&&Math.abs(zt)>.8&&Math.abs(zt)<1.8||It>-.78&&It<.1&&Math.abs(zt)>.63&&Math.abs(zt)<1.9)return!1;const[bt,kt]=Qe(Qt,_,H);if(bt>-1&&bt<.4&&Math.abs(kt)>.51&&Math.abs(kt)<3.9)return!1;const[o0,s0]=Qe(Yt,_,H);if(Math.abs(o0-m0+.15)<.36&&Math.abs(s0)>.9&&Math.abs(s0)<At+.3||o0>q0-.48&&o0<q0+.15&&Math.abs(s0)>1.14&&Math.abs(s0)<1.94||Ei(_,H,.38)||Ai(_,H,.38))return!1;for(const yt of z)if(Math.hypot(_-yt.x,H-yt.z)<yt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const E=jc(s,S,t.foliageDensity,(_,H,ee)=>Ja(_,H,ee),P.balls);n.add(E.group);const D=hc(E.group,s,t.foliageDensity);for(const _ of E.obstacles)z.push(_);await r();const U=[];for(const _ of S.lanterns.filter(H=>H.hanging)){const H=new cr(16761993,1.3,6.5,2);H.position.set(_.x,_.y-.9,_.z),H.castShadow=!1,n.add(H),U.push(H)}const O=[];{const[_,H]=B(Ae,y0/2,0);O.push([_,H,Ae.ax,Ae.az,y0/2,Ve,ro,2.4]);const[ee,te]=B(Yt,(m0+q0)/2,0),[Ge,Re]=B(Vt,S0/2,0);O.push([Ge,Re,Vt.ax,Vt.az,S0/2,1.27,F0,1.5]),O.push([ee,te,Yt.ax,Yt.az,(m0-q0)/2,At,F0,2.2])}ns("covered passages",O.length,Xe.uCoverA.value.length),O.forEach((_,H)=>{Xe.uCoverA.value[H].set(_[0],_[1],_[2],_[3]),Xe.uCoverB.value[H].set(_[4],_[5],_[6],_[7])});const j=O.map(_=>({cx:_[0],cz:_[1],ax:_[2],az:_[3],halfLen:_[4]+1.2,halfWidth:_[5]+.2,height:_[6]+.2,density:.2}));{const _=Ut.a0,H=t0.a1,[ee,te]=B(Ae,(_+H)/2,0);j.push({cx:ee,cz:te,ax:Ae.ax,az:Ae.az,halfLen:(H-_)/2,halfWidth:Ut.hw+.2,height:3.6,density:.18})}ns("shaft air boxes",j.length,Bt.air);const W=(_,H)=>{for(const ee of O){const te=_-ee[0],Ge=H-ee[1],Re=te*ee[2]+Ge*ee[3],ot=-te*ee[3]+Ge*ee[2];if(Math.abs(Re)<ee[4]&&Math.abs(ot)<ee[5]+.1)return Math.min(1,(ee[4]-Math.abs(Re))/2)}return 0},ne=(_,H)=>{for(const Ge of z1.mats){const Re=_-Ge.x,ot=H-Ge.z,ft=Math.cos(Ge.angle),St=Math.sin(Ge.angle);if(Math.abs(ft*Re+St*ot)<Ge.along&&Math.abs(-St*Re+ft*ot)<Ge.across)return"pebble"}const[ee,te]=Qe(Ae,_,H);if($a(ee,te)&&Math.abs(te)>Ve)return"tile";if(ee>0&&ee<1.65&&te>.12&&te<Ve)return"rubber";for(const Ge of p0)if(b0(Ge,_,H)&&Ge.kind===2)return"glaze";if(zn(_,H)&&a1(_,H)[0]>=.15)return"tile";if(Ua(_,H)||H>85&&_>-139)return"deck";for(const Ge of _0)if(ko(Ge,_,H).d<Ge.hw&&Ge.kind===2)return"glaze";return"tile"},ce=c2([{f:Ae,a0:.2,a1:y0,c0:-Ve+.05,c1:Ve-.05,y0:ke+.1,y1:ro-.1,n:1400},{f:Ae,a0:y0,a1:t0.a1,c0:-1.7,c1:t0.hw,y0:ke+.1,y1:3.3,n:1600}]);n.add(ce.group),e.add(n),o(1,"Ready");const oe=[...E.emitters,{x:Ha[0],z:Ha[1],kind:"pool"},{x:Ba[0],z:Ba[1],kind:"pool"}];return{group:n,sections:D,mats:s,arch:S,walkable:w,groundY:g1,surfaceAt:ne,coverAt:W,airs:j,lights:U,emitters:oe,motes:ce}}const h2=2.1,Bn=3.8,f2=.75;class u2{constructor(o){ue(this,"x",0);ue(this,"z",0);ue(this,"yaw",0);ue(this,"pitch",0);ue(this,"eye",1.62);ue(this,"y",0);ue(this,"vx",0);ue(this,"vz",0);ue(this,"phase",0);ue(this,"crouchT",0);ue(this,"yawVel",0);ue(this,"dip",0);ue(this,"lastGround",0);ue(this,"onStep",null);ue(this,"speed",0);this.env=o}teleport(o,t,n,s,r){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,n){var P;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?f2:t.run?Bn:h2,a=Math.sin(this.yaw),l=-Math.cos(this.yaw),u=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=a*t.move.y+u*t.move.x,f=l*t.move.y+c*t.move.x;const h=Math.hypot(i,f);h>1&&(i/=h,f/=h);const m=i*r,d=f*r,p=h>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const v=this.x,y=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<x;z++){const w=this.vx*o/x,E=this.vz*o/x,D=this.x+w,U=this.z+E;this.env.walkable(D,U)?(this.x=D,this.z=U):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,U)?(this.z=U,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-v,this.z-y);this.speed=o>0?g/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((P=this.onStep)==null||P.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,a=Math.min(1,this.speed/Bn),l=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(n*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*u,this.y+s+l+c-this.dip*r,this.z+f*u),o.rotation.order="YXZ";const h=j0.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,h)}}function Hn(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let l=0,u=0,c=0;for(let i=0;i<n;i++){const f=Math.random()*2-1;t?(l=.99765*l+f*.099,u=.963*u+f*.2965,c=.57*c+f*1.0526,a[i]=(l+u+c+f*.1848)*.18):a[i]=f}}return s}function On(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);for(let l=0;l<n;l++){const u=l/e.sampleRate;a[l]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const l of t){const u=Math.floor((l+r*.0031)*e.sampleRate);u<n&&(a[u]+=.6*(1-l/o))}}return s}class d2{constructor(o){ue(this,"ctx",null);ue(this,"master");ue(this,"dry");ue(this,"wetIn");ue(this,"wetOut");ue(this,"passageSend");ue(this,"courtSend");ue(this,"noise");ue(this,"pink");ue(this,"cicadas",[]);ue(this,"pools");ue(this,"poolGain");ue(this,"poolPanner");ue(this,"outside");ue(this,"nextSong",0);ue(this,"nextVoice",0);ue(this,"birds");ue(this,"whistle");ue(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Hn(t,3),this.pink=Hn(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=On(t,.75,[.009,.018,.027,.041,.055]);const a=t.createConvolver();a.buffer=On(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=t,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const u=o.createGain();u.gain.value=.009,l.connect(u).connect(a.gain),l.start(),s.connect(r).connect(a).connect(this.outside)}for(const[s,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const u=o.createGain();u.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(u.gain);const f=o.createGain();f.gain.value=420,c.connect(f).connect(l.frequency),c.start(),this.loop(this.pink,a).connect(l).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,n=[];for(const s of t)n.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const l=o.createGain();l.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,u.connect(c).connect(l.gain),u.start();const i=o.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(a).connect(l).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const l=o.createGain();l.gain.value=300,a.connect(l).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const h=Math.hypot(o-f.x,t-f.z);return h>5&&h<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const l=this.panner(a.x,4.4,a.z,8,.65);l.connect(this.outside);const u=.91+Math.random()*.18;let c=n.currentTime+.04;const i=(f,h,m,d,p)=>{const v=n.createOscillator();v.setPeriodicWave(this.whistle);const y=f*(.9+Math.random()*.2);v.frequency.setValueAtTime(h*u,c),v.frequency.exponentialRampToValueAtTime(m*u,c+y*.32),v.frequency.exponentialRampToValueAtTime(d*u,c+y*.86),v.frequency.exponentialRampToValueAtTime(d*u*.92,c+y);const x=n.createGain();x.gain.setValueAtTime(0,c);const g=p*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(g,c+.012),x.gain.exponentialRampToValueAtTime(g*.65,c+y*.62),x.gain.linearRampToValueAtTime(0,c+y),v.connect(x).connect(l),v.start(c),v.stop(c+y),c+=y+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const m=3420-h*95;i(.062,m,m*1.15,m*.75,.012-h*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const l=s.createBiquadFilter(),u=s.createBiquadFilter(),c=s.createGain(),i=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,f=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,f=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,f=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,f=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),a.playbackRate.value=.94+Math.random()*.12,a.connect(l).connect(u).connect(c),c.connect(this.dry),c.connect(this.wetIn),a.start(r,Math.random()*2,f+.02),o==="pebble")for(let h=1;h<3;h++){const m=s.createBufferSource();m.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,r+h*.025),d.gain.linearRampToValueAtTime(.12*i,r+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),m.connect(l),m.connect(d).connect(this.dry),m.start(r+h*.025,Math.random()*2,.05)}}update(o,t,n,s,r,a){if(!this.ctx)return;const l=this.ctx,u=l.listener,c=l.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,c,.05),u.positionY.setTargetAtTime(t,c,.05),u.positionZ.setTargetAtTime(n,c,.05),u.forwardX.setTargetAtTime(Math.sin(s),c,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((h,m)=>{const d=Math.max(0,Math.sin(a*(.09+m*.013)+m*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),c,.5)});let i=1/0,f;for(const h of this.pools){const m=Math.hypot(o-h.x,n-h.z);m<i&&(i=m,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,n)}}const C1=Dt([-100.46,74.56],[45.08,-26.42]),p2=(e,o)=>B(C1,e,o),D2=(e,o)=>Qe(C1,e,o),m2={x0:-125,x1:-46,z0:38,z1:154};function Ho(e,o,t,n,s,r,a){const[l,u]=p2(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:u,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Us=[Ho("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ho("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ho("E2B","Eva · bench",2727,38.4,0,235,-20),Ho("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ho("E2D","Eva · paving",2732,18.8,0,218,-45),Ho("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[$s,Yn]=W1.find(e=>e.id==="jorge").points,v2=Dt([$s[0],$s[1]],[Yn[0]-$s[0],Yn[1]-$s[1]]),g2=(e,o)=>B(v2,e,o),w2={x0:-140,x1:-15,z0:100,z1:198};function Oo(e,o,t,n,s,r,a,l){const[u,c]=g2(n,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:c,yaw:r,pitch:a,fov:62,note:l}}const Bs=[Oo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Oo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Oo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Oo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Oo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Oo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],x2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),b2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],y2={x0:-130,x1:49,z0:90,z1:245},Hs=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...b2,...x2],Pt=e=>document.getElementById(e);function ps(e,o){Pt("loader-bar").style.width=Math.round(e*100)+"%",Pt("loader-text").textContent=o}function en(e){const o=Pt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Pt("loader").hidden=!0}const M2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function S2(e,o){if(b0(p0[1],e,o)||b0(p0[2],e,o))return"Calle Elena · covered walkway";if(b0(p0[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>st.x0&&e<st.x1&&o>st.z0&&o<st.z1)return"North pool";let t="",n=9;for(const s of _0){const r=ko(s,e,o).d;r<n&&(n=r,t=s.name)}return t}async function z2(){var be;const e=Nr(),o=Hs.find(q=>{var L;return q.id===((L=e.cam)==null?void 0:L.toUpperCase())}),t=Us.find(q=>{var L;return q.id===((L=e.cam)==null?void 0:L.toUpperCase())}),n=Bs.find(q=>{var L;return q.id===((L=e.cam)==null?void 0:L.toUpperCase())}),s=t?Us[0]:n?Bs[0]:o?Hs[0]:Va[0];!t&&!o&&!n&&fc();{const q=new URLSearchParams(location.search);q.get("el")&&(es.el=Number(q.get("el"))),q.get("az")&&(es.az=Number(q.get("az")))}fs&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Pt("view"),a=new Ln(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:fs&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Ln.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let l;try{l=new ci(r,()=>a.value)}catch(q){en("WebGL 2 is required. "+q.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){en("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const u=l.renderer,c=new on,i=new lr(62,16/9,.05,400);c.add(i),ps(.05,"Lighting the sky");const f=new mi(u);c.add(f.dome);const h=new hr(16777215,1);h.castShadow=!0,c.add(h,h.target),l.sun=h;const m=new fr(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),i.add(m,m.target);let d=s.shafts??1;l.viewEV=s.ev??0;let p=Pn(a.value.time);const v=()=>{p=Pn(a.value.time),h.color.copy(p.colour),h.intensity=Xe.uSunIntensity.value,l.sunColor.copy(p.colour).multiplyScalar(Xe.uSunIntensity.value/7),l.shaftGain=(a.value.time==="golden"?3.45:1)*d,l.flare=a.value.time==="midday"?.5:1,uc(h,p.dir,Wo[a.value.quality].shadowSize,t?m2:n?w2:o&&y2),u.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const q=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),L=Xe.uSunIntensity.value*Math.pow(q,.6)*.42*(1+.9*Xe.uSkyWarm.value);Xe.uGroundBounce.value.setRGB(p.colour.r*.4*L,p.colour.g*.26*L,p.colour.b*.17*L)},y=Wo[a.value.quality];l.setQuality(y);const x=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[q,L]=g();l.fit(q,L,e.w?1:x()),i.aspect=q/L,i.fov=q<L?78:62,i.updateProjectionMatrix()};S(),v(),ps(.15,t?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await M2();const k=t||n||o?null:dc().catch(q=>(console.warn("Miguel banana unavailable",q),null)),P=t?(await wa(async()=>{const{buildEva:q}=await import("./index-D_WxMmNF.js");return{buildEva:q}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):n?(await wa(async()=>{const{buildJorge:q}=await import("./index-CfBZSwpx.js");return{buildJorge:q}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):o?await(await wa(async()=>{const{buildCoast:q}=await import("./index-CACIDDw8.js");return{buildCoast:q}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await l2(c,(q,L)=>ps(.15+.7*q,L),y),z=await k;z&&((be=P.group.getObjectByName("W1"))==null||be.add(z)),l.setAirBoxes(P.airs),u.shadowMap.needsUpdate=!0;const w=new u2({walkable:P.walkable,groundY:P.groundY});function E(q=!1){var L;(L=P.sections)!=null&&L.update(w.x,w.z,q)&&(u.shadowMap.needsUpdate=!0)}const D=new d2(P.emitters);D.setEnabled(a.value.sound);const U=t??n??o??Fr(e.cam),O=(q,L=!0)=>{w.teleport(q.x,q.z,q.yaw,q.pitch,q.y),E(!0);const re=q.time??"golden";L&&(l.viewEV=q.ev??0);const we=q.sunEl??NaN,ae=q.sunAz??NaN,Se=L?q.warm??0:Xe.uSkyWarm.value,Ne=!(Object.is(Mo.el,we)&&Object.is(Mo.az,ae))||Se!==Xe.uSkyWarm.value;if(Xe.uSkyWarm.value=Se,L&&(d=q.shafts??1,l.shaftGain=(a.value.time==="golden"?3.45:1)*d,Mo.el=we,Mo.az=ae),L&&(!e.time&&a.value.time!==re||Ne)){e.time||(a.value.time=re),v();const ie=document.getElementById("s-time");ie&&(ie.value=re)}if(l.glareWorld=null,l.glareAmt=0,L&&q.glare){w.apply(i,0,0),i.updateMatrixWorld();const he=new $(q.glare[0]*2-1,q.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();l.glareWorld=i.position.clone().addScaledVector(he,11),l.glareAmt=q.glare[2]}const Ze=Pt("compare");Ze.src="photos-ref/"+q.photo+".jpg"};O(U??s,!!U),w.apply(i,0,0),ps(.92,"Compiling shaders"),await u.compileAsync(c,i),ps(1,"Ready"),Pt("loader").hidden=!0;let j=e.autostart||!e.hud?"play":"title",ne=!!U&&(!e.hud||e.autostart)&&!e.hud;const ce=new Set,oe={move:new Jt,run:!1,crouch:!1,lookDX:0,lookDY:0};let _=!1,H=!1;const ee={id:-1,x:0,y:0,cx:0,cy:0},te={id:-1,x:0,y:0};let Ge=!1,Re=0,ot=0;const ft=.0022,St=Pt("hud"),_t=Pt("panel"),It=Pt("title"),zt=q=>{const L=Pt("toast");L.textContent=q,L.classList.add("show"),clearTimeout(zt.h),zt.h=window.setTimeout(()=>L.classList.remove("show"),1800)},bt=q=>{j=q,It.hidden=q!=="title",St.hidden=q==="title"||!e.hud,_t.hidden=q!=="pause",q!=="play"&&document.pointerLockElement&&document.exitPointerLock()};bt(j);const kt=()=>{j==="play"&&a.value.sound&&D.start()};window.addEventListener("click",kt),window.addEventListener("pointerdown",kt),window.addEventListener("touchend",kt,{passive:!0});const o0=()=>{if(!(fs||!e.hud))try{const q=r.requestPointerLock();q&&typeof q.catch=="function"&&q.catch(()=>{})}catch{}};Pt("explore").addEventListener("click",()=>{ne=!1,bt("play"),o0()});const s0=()=>bt("pause");Pt("title-gear").addEventListener("click",s0),Pt("btn-pause").addEventListener("click",s0),Pt("panel-close").addEventListener("click",()=>bt(It.hidden||j!=="title"?"play":"title")),Pt("btn-resume").addEventListener("click",()=>{bt("play"),o0()}),Pt("btn-restart").addEventListener("click",()=>{O(s),bt("play"),o0(),zt(t?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!fs&&bt("pause")}),r.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&o0()}),window.addEventListener("keydown",q=>{var L,re;q.repeat||kt(),ce.add(q.code),q.code==="Escape"&&(j==="pause"?(bt("play"),o0()):j==="play"&&bt("pause")),j==="play"&&(q.code==="KeyF"&&!q.shiftKey&&(a.set("flashlight",!a.value.flashlight),zt(a.value.flashlight?"Torch on":"Torch off")),q.code==="KeyF"&&q.shiftKey&&((re=(L=document.documentElement).requestFullscreen)==null||re.call(L)),q.code==="KeyG"&&(a.set("bounce",!a.value.bounce),zt(a.value.bounce?"Bounced light on":"Bounced light off")),q.code==="KeyC"&&(_=!_),q.code==="KeyP"&&T())}),window.addEventListener("keyup",q=>ce.delete(q.code)),window.addEventListener("blur",()=>ce.clear()),document.addEventListener("mousemove",q=>{j==="play"&&(document.pointerLockElement===r?(oe.lookDX+=q.movementX*ft,oe.lookDY+=q.movementY*ft):Ge&&(oe.lookDX+=(q.clientX-Re)*ft*1.4,oe.lookDY+=(q.clientY-ot)*ft*1.4,Re=q.clientX,ot=q.clientY))}),r.addEventListener("mousedown",q=>{Ge=!0,Re=q.clientX,ot=q.clientY}),window.addEventListener("mouseup",()=>Ge=!1);const yt=Pt("stick"),a0=yt.querySelector("i");yt.addEventListener("touchstart",q=>{const L=q.changedTouches[0],re=yt.getBoundingClientRect();ee.id=L.identifier,ee.cx=re.left+re.width/2,ee.cy=re.top+re.height/2,ee.x=(L.clientX-ee.cx)/(re.width/2),ee.y=(L.clientY-ee.cy)/(re.height/2),q.preventDefault()},{passive:!1});const De=q=>{for(const L of Array.from(q.changedTouches))if(L.identifier===ee.id){const re=yt.getBoundingClientRect();let we=(L.clientX-ee.cx)/(re.width/2),ae=(L.clientY-ee.cy)/(re.height/2);const Se=Math.hypot(we,ae);Se>1&&(we/=Se,ae/=Se),ee.x=we,ee.y=ae,a0.style.transform="translate("+we*34+"px,"+ae*34+"px)"}else L.identifier===te.id&&(oe.lookDX+=(L.clientX-te.x)*.0048,oe.lookDY+=(L.clientY-te.y)*.0048,te.x=L.clientX,te.y=L.clientY);q.preventDefault()},tt=q=>{for(const L of Array.from(q.changedTouches))L.identifier===ee.id&&(ee.id=-1,ee.x=ee.y=0,a0.style.transform=""),L.identifier===te.id&&(te.id=-1)};r.addEventListener("touchstart",q=>{if(j!=="play")return;const L=q.changedTouches[0];te.id<0&&(te.id=L.identifier,te.x=L.clientX,te.y=L.clientY),q.preventDefault()},{passive:!1}),window.addEventListener("touchmove",De,{passive:!1}),window.addEventListener("touchend",tt),window.addEventListener("touchcancel",tt),Pt("btn-crouch").addEventListener("click",()=>_=!_),Pt("btn-run").addEventListener("click",()=>{H=!H,Pt("btn-run").classList.toggle("on",H)}),Pt("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Mt=[["exposure",q=>(q>=0?"+":"")+q.toFixed(1)+" EV"],["bodycam",q=>Math.round(q*100)+"%"],["motion",q=>Math.round(q*100)+"%"],["sharpness",q=>Math.round(q*100)+"%"]];for(const[q,L]of Mt){const re=Pt("s-"+q),we=Pt("o-"+q);re.value=String(a.value[q]),we.textContent=L(Number(re.value)),re.addEventListener("input",()=>{a.set(q,Number(re.value)),we.textContent=L(Number(re.value))})}const dt=Pt("s-quality"),wt=()=>dt.querySelectorAll("button").forEach(q=>q.classList.toggle("on",q.dataset.q===a.value.quality));wt(),dt.querySelectorAll("button").forEach(q=>q.addEventListener("click",()=>{const L=q.dataset.q;a.set("quality",L),l.setQuality(Wo[L]),S(),v(),wt(),zt(Wo[L].label)}));const f0=Pt("s-time");f0.value=a.value.time,f0.addEventListener("change",()=>{a.set("time",f0.value),v()});const jt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[q,L]of jt){const re=Pt(q);re.checked=!!a.value[L],re.addEventListener("change",()=>a.set(L,re.checked))}a.on((q,L)=>{for(const[re,we]of jt)we===L&&(Pt(re).checked=!!q[we]);L==="sound"&&(D.setEnabled(q.sound),q.sound&&D.start())});const Ht=Pt("photo-views");for(const q of[...Va,...Hs,...Bs,...Us]){const L=document.createElement("button");L.innerHTML="<b>"+q.id+"</b>"+q.label,L.title=q.note+" ("+q.photo+")",L.addEventListener("click",()=>{if(Us.includes(q)!==!!t||Hs.includes(q)!==!!o||Bs.includes(q)!==!!n){const re=new URL(location.href);re.searchParams.set("cam",q.id),location.assign(re);return}O(q),bt("play"),o0()}),Ht.appendChild(L)}const Ke=Pt("t-compare");Ke.addEventListener("change",()=>Pt("compare").hidden=!Ke.checked);const T=()=>{l.render(c,i,{time:performance.now()/1e3,dt:1/60});const q=r.toDataURL("image/jpeg",.92),L=document.createElement("a"),re=new Date,we=ae=>String(ae).padStart(2,"0");L.download="villacana-"+re.getFullYear()+"-"+we(re.getMonth()+1)+"-"+we(re.getDate())+"T"+we(re.getHours())+"-"+we(re.getMinutes())+"-"+we(re.getSeconds())+".jpg",L.href=q,L.click(),zt("Still saved")};Pt("btn-save").addEventListener("click",T),window.addEventListener("resize",S);let Y=performance.now(),J=0,K=0,le=0,Z=0,Q="",fe=0;const de={camera:i,pipeline:l,scene:c,store:a,world:P,player:w,frames:0,fps:0,openPanel:s0,goHero:O};window.__pilot=de;const pe=q=>{const L=Math.min(.1,(q-Y)/1e3);Y=q;const re=q/1e3;Xe.uTime.value=re;const we=a.value;if(Xe.uBounce.value+=((we.bounce?1:0)-Xe.uBounce.value)*Math.min(1,L*6),m.intensity=we.flashlight?14:0,j==="play"&&!ne){const ae=Se=>ce.has(Se)?1:0;oe.move.set(ae("KeyD")-ae("KeyA")+ee.x,ae("KeyW")+ae("ArrowUp")-ae("KeyS")-ae("ArrowDown")-ee.y),oe.lookDX+=(ae("ArrowRight")-ae("ArrowLeft"))*L*1.8,oe.run=ce.has("ShiftLeft")||ce.has("ShiftRight")||H||Math.hypot(ee.x,ee.y)>.95,oe.crouch=_,w.update(L,oe,we.motion)}else j==="title"&&(oe.lookDX=Math.sin(re*.15)*6e-4,oe.lookDY=0,oe.move.set(0,0),w.update(L,oe,we.motion));if(oe.lookDX=0,oe.lookDY=0,w.apply(i,ne?0:we.motion,re),E(),f.follow(i),D.update(i.position.x,i.position.y,i.position.z,w.yaw,P.coverAt(w.x,w.z),re),j==="play"&&e.hud){const ae=t?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":S2(w.x,w.z);ae!==Q&&(Q=ae,fe=re,Pt("place").textContent=ae),Pt("place").style.opacity=re-fe<3.5?"1":"0"}P.motes.group.visible=we.shafts,P.motes.bind(h,l.height/(2*Math.tan(i.fov*Math.PI/360))),l.render(c,i,{time:re,dt:L}),J++,Z++,le+=L,le>1&&(K=Z/le,Z=0,le=0),de.frames=J,de.fps=Math.round(K),requestAnimationFrame(pe)};w.onStep=q=>D.step(P.surfaceAt(w.x,w.z),q,oe.crouch),requestAnimationFrame(pe)}z2().catch(e=>en(String(e&&e.message?e.message:e)));export{et as M,C1 as a,c2 as b,v2 as c,g2 as d,l1 as e,t2 as f,Qc as g,ao as h,ur as i,D2 as l,Ye as m,hn as p,Rt as r,Qe as t,r0 as x};
