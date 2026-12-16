const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CQSvSzRh.js","./asset-CnPCXdye.js","./RoundedBoxGeometry-BwFpTF6K.js","./skeleton-DFbt8Vyp.js","./materials-wrYfqO2K.js","./materials-B9HLaUpH.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-EB5dGP7R.js","./junction_lawns-CobQDYWF.js","./index-CjNhK1uw.js","./jorge-lane-B6uYMasd.js","./pool-levels-2g0AOqKC.js","./index-DU_AFM1k.js","./smooth-path-BeEnjfSi.js","./paseo-details-BIN7HAHl.js","./catalog-BzuXygG7.js"])))=>i.map(i=>d[i]);
var W1=Object.defineProperty;var L1=(e,t,o)=>t in e?W1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var ye=(e,t,o)=>L1(e,typeof t!="symbol"?t+"":t,o);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Ja,a as yt,g as rs,l as j1,m as ts,c as H0,d as xa,n as p0,e as fs,w as d0,f as ws,G as F1,h as $n,i as Zt,j as sn,k as so,o as ba,s as N1,_ as zn}from"./middle_pool-EB5dGP7R.js";import{V as y0,C as Ne,b as N,D as V1,R as ca,H as pn,B as V0,F as Vt,O as U1,S as la,M as ct,c as ha,W as Qa,L as Ts,d as o0,e as g0,U as Bn,f as $1,g as B1,N as H1,h as O1,P as Y1,i as X1,j as Z1,I as go,k as K1,l as J1,m as Q1,n as er,o as mn,p as e1,q as t1,r as tr,s as or,t as U0,G as G0,u as vn,v as ya,a as sr,w as fa,x as Is,Q as Po,y as Ht,z as yo,A as nr,E as ar,J as rr,K as ua,T as q0,X as Go,Y as o1,Z as ir,_ as Js,$ as Lo,a0 as kn,a1 as cr,a2 as qs,a3 as jo,a4 as s1,a5 as lr,a6 as Ma,a7 as hr,a8 as fr,a9 as ur,aa as dr,ab as pr,ac as mr}from"./asset-CnPCXdye.js";import{c as E0,a as gn,d as Sa,b as Pn,e as Mo,l as za,f as Qs}from"./junction_lawns-CobQDYWF.js";function en(e){let t=0;for(let o=0;o<e.length;o++){const a=e[o],s=e[(o+1)%e.length];t+=a[0]*s[1]-s[0]*a[1]}return t/2}function ro(e,t,o){let a=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const n=o[s][0],l=o[s][1],u=o[r][0],c=o[r][1];l>t!=c>t&&e<(u-n)*(t-l)/(c-l)+n&&(a=!a)}return a}function n1(e,t,o,a,s,r){const n=s-o,l=r-a,u=n*n+l*l;let c=u>0?((e-o)*n+(t-a)*l)/u:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(o+c*n),t-(a+c*l))}function vr(e,t,o){let a=1/0;for(let s=0;s+1<o.length;s++)a=Math.min(a,n1(e,t,o[s][0],o[s][1],o[s+1][0],o[s+1][1]));return a}function gr(e){let t=1/0,o=1/0,a=-1/0,s=-1/0;for(const r of e)t=Math.min(t,r[0]),o=Math.min(o,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[t,o,a,s]}function Gt(e,t){const o=Math.hypot(t[0],t[1]),a=t[0]/o,s=t[1]/o;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function et(e,t,o){const a=t-e.ox,s=o-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function H(e,t,o){return[e.ox+e.ax*t+e.cx*o,e.oz+e.az*t+e.cz*o]}const Gs=(e,t,o)=>Math.max(t,Math.min(o,e)),P0={axis:Ja.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},zt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:yt.end,stoneFrom:yt.across[0]}},ka={along:8*zt.ramp.pitch-zt.gate,across:2*zt.ramp.pitch-(zt.ramp.crossPhase+1.5*zt.ramp.pitch)},Ee=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Pa,apron:An,lane:En}=P0,a1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Pa.along.map(Ee)}));
  vec2 d = p - vec2(${Pa.origin.map(Ee)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ee(P0.crossing)};
  pitch = apron ? ${Ee(An.pitch)} : ${Ee(En.pitch)};
  edge = (apron ? ${Ee(An.edge)} : ${Ee(En.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ee(P0.slot)} : ${Ee(P0.crossing)}),
              w.y + (apron ? ${Ee(An.crossPhase)} : ${Ee(En.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ee(P0.slot)}) < ${Ee(P0.slotHalfBand)}
      || abs(w.x-${Ee(P0.crossing)}) < ${Ee(P0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Aa,ramp:wr,porch:Ea}=zt,xr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ee(Aa.phase)},0.);
  vec2 landing = (p + vec2(${Ee(ka.along)},${Ee(ka.across)}))
                  * (${Ee(Aa.pitch)}/${Ee(wr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ee(Ea.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ee(Ea.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,br=`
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
`,Fo=Gt(P0.axis.origin,P0.axis.along),K0=(e,t)=>et(Fo,e,t),M0=(e,t)=>H(Fo,e,t),r1=30,yr=Gt(E0.foot,[E0.toward[0]-E0.foot[0],E0.toward[1]-E0.foot[1]]),da=e=>H(yr,r1,-e),wn=K0(...da(0))[0],is=[[2,.85],[6.4,.95],[P0.slot,.57],[P0.crossing,.57],[wn,.6]];function os(e){for(let t=1;t<is.length;t++){const[o,a]=is[t-1],[s,r]=is[t];if(e<=s)return a+(r-a)*Math.max(0,(e-o)/(s-o))}return .6}function Mr(e,t){const[o,a]=K0(e,t);return o>=2&&o<wn&&Math.abs(a)<1.15?os(o):void 0}function Sr(e,t){const[o,a]=K0(e,t);return o>=2.2&&o<wn+.35&&Math.abs(a)<(o<=11.45?.78:.69)}function Hn(e,t){const[o,a]=K0(e,t);return o<25.6&&Math.abs(a)<2.3}function zr(e,t){const[o,a]=K0(e,t);return o>14&&o<25.7&&a>0&&a<2.25}function kr(e,t){const[o,a]=K0(e,t);return a>0&&a<1.25&&(Math.abs(o-17.48)<.93&&a>.67||Math.abs(o-22.83)<.86&&a>.54)}function Ro(e){const t=e.map(o=>o.length);return()=>e.forEach((o,a)=>{o.length=t[a]})}const So={x:-170.47,z:63.99,turn:-45,soil:.6},Ps=93.6,xs=Ps-gn.end,xt=-.27,bs=-gn.across[0],_o=gn.risers.map(e=>Ps-e),ss=71.7,xn=123;function Qo(e,t){return t<bs?xt*_o.filter(o=>e>o).length/_o.length:xt*Gs((e-xs)/gn.end,0,1)}function Pr(e,t){const[o,a]=K0(e,t);if(o>=ss&&o<=xn&&Math.abs(a)<=.95)return Qo(o,a);if(o>=94.6&&o<=96.6&&a>=-2&&a<-.95)return xt}function Ar(e,t){const[o,a]=K0(e,t);return o>=64&&o<xn-.35&&Math.abs(a)<(o<71.7?.56:.61)||o>=94.85&&o<=96.35&&a>-1.76&&a<0}function Dn(e,t){const[o,a]=M0(e,t);return{x:o,z:a}}const Er=[[26,-.45,1.5],[29.7,-.45,1.5]],wo=Gt(rs.center,rs.forward),io=(e,t)=>H(wo,e,t),i1=(e,t)=>et(wo,e,t),{beds:Dr,openings:Tr,doorway:Tn,paving:On}=j1,Yn=[...On.sections,...Er],cs=Yn.slice(1).flatMap(([e,t,o],a)=>{const[s,r,n]=Yn[a];return s<e?[{a:s,b:e,l:r,r:t,t:n,s:o}]:[]});function Da(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[o,a]=i1(e,t),s=.23;if(o<-7.6||o>Yn.at(-1)[0]-s)return!1;if(o<.35)return Math.abs(a)<rs.opening/2-s;const r=cs.find(l=>o<=l.b),n=(o-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const c1=Tr.map(e=>{const[t,o]=e.facade,a=o[0]-t[0],s=o[1]-t[1],r=Gt(t,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),r0=Gt([...zt.origin],[...zt.along]),t0=zt.end,ys=[0,10,18,20.78,22.212226,23.61,29.5,t0],T0=e=>-.88552083*Math.max(0,(e-29.5)/(t0-29.5)),Q0=(e,t=0)=>H(r0,e,t+T0(e)),qn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(zt.gate-zt.ramp.end)/13.2];function It(e){const t=Math.max(1,ys.findIndex(o=>o>=e));return qn[t-1]+(qn[t]-qn[t-1])*(e-ys[t-1])/(ys[t]-ys[t-1])}function bn(e,t){const[o,a]=et(r0,e,t);return[o,a-T0(o)]}function qr(e,t){const[o,a]=bn(e,t);if(Math.abs(o-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(o>=-1e-7&&o<=t0&&Math.abs(a)<=1)return It(o)}function Cr(e,t){const[o,a]=bn(e,t);if(!(o<-.5||o>t0||Math.abs(a)>1.5))return Math.abs(o-22.212226)<.77&&a<-.74?!0:o>=-1e-7&&Math.abs(a)<(o>t0-.45?.61:.77)}const Ir=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,o,a])=>[[e,o],[t,o],[t,a],[e,a]].map(([s,r])=>H(r0,s,r)));function Gr(e,t){const[o,a]=et(r0,e,t);return o>11&&o<34.6&&a>-4.2&&a<5.4}const Rr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,o,a,s])=>{const[r,n]=Q0(Number(t));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(o),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),_r=[{s:11.45,c:-2.34,y:2.29,nx:-r0.ax,nz:-r0.az},{s:26.68,c:1.04,y:2.03,nx:-r0.cx,nz:-r0.cz}].map(({s:e,c:t,y:o,nx:a,nz:s})=>{const[r,n]=H(r0,e,t);return{x:r,y:o,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ms={x0:-186,x1:-117,z0:10,z1:126},Wr={x0:-250,x1:-100,z0:-20,z1:140},Lr=36.4552,jr=-5.05,[Fr,Nr]=io(-1.45,0),[Vr,Ur]=io(12,.14),Xn=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Rr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Dn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Dn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Dn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Fr,z:Nr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Vr,z:Ur,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function $r(e){if(!e)return null;const t=e.toUpperCase();return Xn.find(o=>o.id===t)??null}const No={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ls={grain:.019,halo:.032,fringe:0,distort:.103},Ta={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Br(){const e=new URLSearchParams(location.search),t=e.get("q"),o=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in No?t:null,time:o==="golden"||o==="afternoon"||o==="midday"?o:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const ps=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function js(){const e=new V1(new Uint16Array(4),1,1,1);return e.format=ca,e.type=pn,e.needsUpdate=!0,e}const tt={uTime:{value:0},uSunDir:{value:new N(0,1,0)},uSunColor:{value:new Ne(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ne(.8,.6,.4)},uSkyZenith:{value:new Ne(.1,.2,.4)},uSkyMid:{value:new Ne(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ne(1,.5,.2)},uSkyGround:{value:new Ne(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:js()},uProbeB:{value:js()},uProbeC:{value:js()},uProbeD:{value:js()},uProbeOrigin:{value:new N(0,0,0)},uProbeSize:{value:new N(1,1,1)},uProbeOn:{value:0},uPcss:{value:new y0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new y0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new y0(0,0,-100,1))},uGroundBounce:{value:new Ne(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new y0(0,0,0,0))},uSkyWarm:{value:0}},pa=new V0;pa.setAttribute("position",new Vt([-1,-1,0,3,-1,0,-1,3,0],3));pa.setAttribute("uv",new Vt([0,0,2,0,0,2],2));const Hr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Rs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Or=new U1(-1,1,1,-1,0,1),l1=new la,ma=new ct(pa,void 0);ma.frustumCulled=!1;l1.add(ma);function O0(e,t,o={}){return new ha({vertexShader:Hr,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Y0(e,t,o){ma.material=t,e.setRenderTarget(o),e.render(l1,Or)}function eo(e,t,o={}){return new Qa(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:pn,format:ca,minFilter:Ts,magFilter:Ts,depthBuffer:!1,generateMipmaps:!1,...o})}const Yr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Rs}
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
}`,Xr=`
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
}`;class Zr{constructor(t,o){ye(this,"rt");ye(this,"tmp");ye(this,"gtao");ye(this,"blur");ye(this,"frame",0);this.rt=eo(t,o,{type:Bn}),this.tmp=eo(t,o,{type:Bn}),this.gtao=O0(Yr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new g0},uProj:{value:new g0},uRes:{value:new o0(t,o)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=O0(Xr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new o0(1/t,1/o)},uProjInv:{value:new g0}})}resize(t,o){this.rt.setSize(t,o),this.tmp.setSize(t,o),this.gtao.uniforms.uRes.value.set(t,o),this.blur.uniforms.uTexel.value.set(1/t,1/o)}render(t,o,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(o.projectionMatrixInverse),r.uProj.value.copy(o.projectionMatrix),r.uFrame.value=this.frame++%16,Y0(t,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(o.projectionMatrixInverse),Y0(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Kr=`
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
}`,Jr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Qr{constructor(t,o){ye(this,"down",[]);ye(this,"up",[]);ye(this,"downMat");ye(this,"upMat");ye(this,"levels",5);this.downMat=O0(Kr,{tSrc:{value:null},uTexel:{value:new o0},uClamp:{value:40}}),this.upMat=O0(Jr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new o0},uMix:{value:.9}}),this.build(t,o)}build(t,o){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(eo(t/s,o/s)),this.up.push(eo(t/s,o/s))}}resize(t,o){this.build(t,o)}get output(){return this.up[0].texture}render(t,o,a,s){let r=o,n=a,l=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/l),Y0(t,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,l=this.down[f].height;let u=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,Y0(t,this.upMat,this.up[f]),u=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ei=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Rs}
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
}`,ti=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Rs}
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
}`,oi=`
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
}`;class si{constructor(t,o){ye(this,"merged");ye(this,"ldr");ye(this,"fxaa");ye(this,"merge");ye(this,"comp");this.merged=eo(t,o,{generateMipmaps:!0,minFilter:$1}),this.ldr=eo(t,o,{type:Bn}),this.fxaa=O0(oi,{tSrc:{value:null},uRes:{value:new o0(t,o)}}),this.merge=O0(ei,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new o0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new y0(0,0,0,0)},uGRes:{value:new o0(t,o)}}),this.comp=O0(ti,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new o0(t,o)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ls.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ls.halo},uFringe:{value:Ls.fringe},uDistort:{value:Ls.distort},uAutoExp:{value:1},uSunUV:{value:new N},uSunCol:{value:new Ne},uFlare:{value:1},uGlare:{value:new N},uWarm:tt.uSkyWarm})}resize(t,o){this.merged.setSize(t,o),this.ldr.setSize(t,o),this.comp.uniforms.uRes.value.set(t,o),this.fxaa.uniforms.uRes.value.set(t,o),this.merge.uniforms.uGRes.value.set(t,o)}setHaze(t,o,a,s){this.merge.uniforms.uHazeCol.value.set(t,o,a,s)}mergeInputs(t,o,a,s,r,n,l,u,c){const i=this.merge.uniforms;i.tDepth.value=l??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=o,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,Y0(t,this.merge,this.merged)}finish(t,o,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=o,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,Y0(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Y0(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ni=`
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
}`;class ai{constructor(){ye(this,"a",eo(1,1));ye(this,"b",eo(1,1));ye(this,"mat");ye(this,"first",1);this.mat=O0(ni,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new o0(1,1)}})}get texture(){return this.a.texture}render(t,o,a,s,r,n){const l=this.mat.uniforms;l.tColor.value=o,l.tG.value=n,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(a,s),this.first=0,Y0(t,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Xt={segments:24,rectangles:8,mats:4,air:4};function ls(e,t,o){if(t>o)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${o}`)}function Yo(e){return{value:Array.from({length:e},()=>new y0(0,0,0,0))}}function Fs(e,t){const o=new Map;for(const a of e){if(!a.id||o.has(a.id))throw Error(`Invalid or duplicate ${t} ID: ${a.id}`);o.set(a.id,a)}return o}function ri(e){const t=Fs(e,"section"),o=new Map;let a=0,s=0,r=0;for(const b of t.values()){o.set(b.id,Fs(b.lanes,b.id+" lane")),Fs(b.rectangles,b.id+" rectangle"),Fs(b.mats,b.id+" mat");for(const g of b.lanes){if(g.pts.length<2)throw Error(`Empty lane ${b.id}/${g.id}`);a+=g.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}ls("lane segments",a,Xt.segments),ls("rectangles",s,Xt.rectangles),ls("mats",r,Xt.mats);const n=Yo(Xt.segments),l=Yo(Xt.segments),u=Yo(Xt.rectangles),c=Yo(Xt.rectangles),i=Yo(Xt.rectangles),f=Yo(Xt.mats),h={value:new y0(0,0,0,0)};let p=0,d=0,m=0;for(const b of t.values()){const g=o.get(b.id);for(const v of[...g.keys()].sort()){const S=g.get(v);let P=0;for(let A=1;A<S.pts.length;A++){const[k,x]=S.pts[A-1],[E,D]=S.pts[A],U=Math.hypot(E-k,D-x);if(!(U>0&&Number.isFinite(U)&&S.hw>0))throw Error(`Invalid segment ${b.id}/${v}/${A-1}`);n.value[p].set(k,x,E,D),l.value[p++].set(S.hw,S.front,P,S.kind),P+=U}}for(const v of b.rectangles)u.value[d].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),c.value[d].set(v.a0,v.a1,v.c0,v.c1),i.value[d++].set(v.kind,v.y,0,0);for(const v of b.mats)f.value[m].set(v.x,v.z,v.along,v.angle),h.value.setComponent(m++,v.across)}function w(b,g,v){var P,A;const S=(A=(P=o.get(b))==null?void 0:P.get(g))==null?void 0:A.pts;if(!(S!=null&&S[v])||!S[v+1])throw Error(`Missing paving axis ${b}/${g}/${v}`);return{value:new y0(...S[v],...S[v+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:l,uRectA:u,uRectB:c,uRectC:i,uMatA:f,uMatAcross:h}}}const ii=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Xt.air}]; uniform vec4 uAirB[${Xt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Rs}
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
  for (int i = 0; i < ${Xt.air}; i++) {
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
  for (int i = 0; i < ${Xt.air}; i++) {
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
}`;class ci{constructor(t,o,a,s){ye(this,"rt");ye(this,"mat");ye(this,"frame",0);ye(this,"invVP",new g0);ls("shaft air boxes",s.length,Xt.air),this.rt=eo(t,o);const r=Array.from({length:Xt.air},()=>new y0),n=Array.from({length:Xt.air},()=>new y0);s.forEach((l,u)=>{r[u].set(l.cx,l.cz,l.halfLen,l.halfWidth),n[u].set(l.ax,l.az,l.density,l.height)}),this.mat=O0(ii,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new g0},uCam:{value:new N},uSunDir:{value:new N},uSunColor:{value:new Ne},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r,n){const l=s.shadow.map;if(!l)return!1;const u=this.mat.uniforms;return this.invVP.copy(o.projectionMatrix).multiply(o.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=l.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(o.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=o.near,u.uFar.value=o.far,u.uGain.value=n,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Y0(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const li=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Rs}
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
}`;class hi{constructor(t,o,a){ye(this,"rt");ye(this,"mat");ye(this,"frame",0);this.rt=eo(t,o),this.mat=O0(li,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new g0},uProjInv:{value:new g0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(o.projectionMatrix),n.uProjInv.value.copy(o.projectionMatrixInverse),n.uFrame.value=this.frame++%16,Y0(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const fi=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ui{constructor(t,o){ye(this,"renderer");ye(this,"sceneRT");ye(this,"width",2);ye(this,"height",2);ye(this,"preset",No.balanced);ye(this,"caps");ye(this,"ao",null);ye(this,"shafts",null);ye(this,"ssr",null);ye(this,"bloom");ye(this,"exposure",new ai);ye(this,"comp");ye(this,"debugMat",O0(fi,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ye(this,"airs",[]);ye(this,"sun",null);ye(this,"sunColor",new Ne(1,1,1));ye(this,"shaftGain",1);ye(this,"flare",1);ye(this,"glareWorld",null);ye(this,"glareAmt",0);ye(this,"glareV",new N);ye(this,"hazeDensity",.03);ye(this,"hazeScale",1.1);ye(this,"preRender",[]);ye(this,"debug",null);ye(this,"fixedExposure",null);ye(this,"viewEV",0);ye(this,"sunUV",new N);ye(this,"sunTmp",new N);ye(this,"camera",null);ye(this,"shaftResV",new o0(1,1));this.settings=o;const a=new B1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=H1,a.outputColorSpace=O1,a.shadowMap.enabled=!0,a.shadowMap.type=Y1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const t=tt.uSkyWarm.value,o=this.hazeScale;this.comp.setHaze(this.sunColor.r*o,this.sunColor.g*o*.8,this.sunColor.b*o*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,o,a,s=1){let r=t*a,n=o*a;const l=this.preset.maxPixels,u=Math.min(1,Math.sqrt(l/(r*n)))*s;r=Math.max(2,Math.round(r*u)),n=Math.max(2,Math.round(n*u)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,f,h;const t=this.width,o=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new X1(t,o);r.type=Z1,this.sceneRT=new Qa(t,o,{type:pn,format:ca,count:2,samples:s,minFilter:Ts,magFilter:Ts,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(o*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[p,d]=n(a.gtao==="half"?.5:1);this.ao=new Zr(p,d)}(f=this.shafts)==null||f.dispose();const[l,u]=n(a.rayScale);if(this.shafts=new ci(l,u,a.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,a.ssr!=="off"){const[p,d]=n(a.ssr==="half"?.5:1);this.ssr=new hi(p,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,o):this.bloom=new Qr(t,o),this.comp?this.comp.resize(t,o):this.comp=new si(t,o),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,o,a){const s=this.renderer,r=this.settings();for(const h of this.preRender)h(s,t,o);this.camera=o,tt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,o);const n=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,o,n,u),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,o,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,o,l,n,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,u,c,i,f,n,o,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(t,o,a){const s=this.renderer;if(this.bloom.render(s,t,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,o.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,Y0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new N(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),l=new N(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:o.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,o){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,t,o);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,o);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(a,o,r,l),u=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,o,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,o,n,r,l),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,l,u,c,i,r,o,this.shaftRes()),this.comp.merged.texture}}const J0=Math.PI/180;function di(e,t,o){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*J0,l=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*J0,u=(23.439-4e-7*s)*J0,c=Math.asin(Math.sin(u)*Math.sin(l)),i=Math.atan2(Math.cos(u)*Math.sin(l),Math.cos(l)),h=((280.46061837+360.98564736629*s)%360+o)*J0-i,p=t*J0,d=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(h),m=Math.asin(d),w=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/J0,azimuth:(w/J0%360+360)%360}}function pi(e){const t=e.elevation*J0,o=e.azimuth*J0;return[Math.sin(o)*Math.cos(t),Math.sin(t),-Math.cos(o)*Math.cos(t)]}function mi(e){const t=Math.max(e,1.5),o=1/(Math.sin(t*J0)+.15*Math.pow(t+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*o)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const vi={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ns={el:NaN,az:NaN},zo={el:NaN,az:NaN};function qa(e){const t=vi[e],o=di(new Date(t.when),Lr,jr);t.el!==void 0&&t.az!==void 0&&(o.elevation=t.el,o.azimuth=t.az),e==="golden"&&Number.isFinite(zo.el)&&Number.isFinite(zo.az)&&(o.elevation=zo.el,o.azimuth=zo.az),Number.isFinite(ns.el)&&(o.elevation=ns.el),Number.isFinite(ns.az)&&(o.azimuth=ns.az);const a=pi(o),s=new N(a[0],a[1],a[2]).normalize(),r=mi(e==="golden"?Math.min(o.elevation,tt.uSkyWarm.value>0?5.5:8.5):o.elevation),n=new Ne(r[0],r[1],r[2]);return tt.uSunDir.value.copy(s),tt.uSunColor.value.copy(n),tt.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(o.elevation*Math.PI/180)*3)),tt.uSkyHorizon.value.setRGB(...t.horizon),tt.uSkyMid.value.setRGB(...t.mid),tt.uSkyZenith.value.setRGB(...t.zenith),tt.uSkyGlow.value.setRGB(...t.glow),tt.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:o,dir:s,colour:n}}const gi=`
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
}`,wi=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ca=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${gi}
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
}`;function Ia(e,t){const o={};e?o.MRT="1":o.ENVCOOL="1",t&&(o.DISC="1",o.MOUNTAINS="1");const a=e?Ca:Ca.replace("layout(location = 1) out highp vec4 gNormal;","");return new ha({vertexShader:wi,fragmentShader:a,defines:o,uniforms:{uSunDir:tt.uSunDir,uSunColor:tt.uSunColor,uSkyHorizon:tt.uSkyHorizon,uSkyMid:tt.uSkyMid,uSkyGain:e?tt.uSkyGain:{value:1},uExpTex:tt.uExpTex,uSkyZenith:tt.uSkyZenith,uSkyGlow:tt.uSkyGlow,uSkyGround:tt.uSkyGround,uSkyWarm:tt.uSkyWarm,uDisc:{value:60}},side:er,depthWrite:!1,depthTest:!1,toneMapped:!1})}class xi{constructor(t){ye(this,"dome");ye(this,"cubeRT");ye(this,"cubeCam");ye(this,"capScene",new la);ye(this,"pmrem");ye(this,"envRT",null);this.renderer=t;const o=new go(1,3);this.dome=new ct(o,Ia(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new ct(o,Ia(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new K1(128,{type:pn,generateMipmaps:!1}),this.cubeCam=new J1(.1,10,this.cubeRT),this.pmrem=new Q1(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const o=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=o,t.environment=o.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class rt{constructor(){ye(this,"pos",[]);ye(this,"nor",[]);ye(this,"uv",[]);ye(this,"idx",[]);ye(this,"seeds",[]);ye(this,"seed",0);ye(this,"extra",{});ye(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,o){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*o).fill(0),this.extraSize[t]=o)}vertex(t,o,a,s,r){const n=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(o[0],o[1],o[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const u=this.extraSize[l],c=r&&r[l]?r[l]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[l].push(c[i])}return n}tri(t,o,a){this.idx.push(t,o,a)}quad(t,o,a,s,r=0,n=0,l){const u=Ga(t,o,s),c=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),i=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),f=this.vertex(t,u,r,n,l),h=this.vertex(o,u,r+c,n,l),p=this.vertex(a,u,r+c,n+i,l),d=this.vertex(s,u,r,n+i,l);this.tri(f,h,p),this.tri(f,p,d)}quadUV(t,o,a,s,r,n,l,u){const c=Ga(t,o,s),i=this.vertex(t,c,r[0],r[1]),f=this.vertex(o,c,n[0],n[1]),h=this.vertex(a,c,l[0],l[1]),p=this.vertex(s,c,u[0],u[1]);this.tri(i,f,h),this.tri(i,h,p)}box(t,o,a,s,r,n){this.quad([t,o,n],[s,o,n],[s,r,n],[t,r,n],t,o),this.quad([s,o,a],[t,o,a],[t,r,a],[s,r,a],-s,o),this.quad([s,o,n],[s,o,a],[s,r,a],[s,r,n],n,o),this.quad([t,o,a],[t,o,n],[t,r,n],[t,r,a],-a,o),this.quad([t,r,n],[s,r,n],[s,r,a],[t,r,a],t,-n),this.quad([t,o,a],[s,o,a],[s,o,n],[t,o,n],t,a)}obox(t,o,a,s,r,n,l,u){const c=-s,i=a,f=r/2,h=n/2,p=(v,S)=>[t+a*v+c*S,o+s*v+i*S],d=p(-f,-h),m=p(f,-h),w=p(f,h),b=p(-f,h),g=(v,S)=>this.quad([v[0],l,v[1]],[S[0],l,S[1]],[S[0],u,S[1]],[v[0],u,v[1]],0,l);g(m,d),g(w,m),g(b,w),g(d,b),this.quad([d[0],u,d[1]],[b[0],u,b[1]],[w[0],u,w[1]],[m[0],u,m[1]],0,0)}horizontal(t,o,a=!0,s,r=[]){const n=[...t];for(const h of r)n.push(...h);const l=t.map(h=>new o0(h[0],h[1])),u=r.map(h=>h.map(p=>new o0(p[0],p[1]))),c=mn.triangulateShape(l,u),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const h of n){const p=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],o,h[1]],i,p[0],p[1])}for(const h of c){const p=n[h[0]],d=n[h[1]],m=n[h[2]];(d[0]-p[0])*(m[1]-p[1])-(d[1]-p[1])*(m[0]-p[0])<0===a?this.tri(f+h[0],f+h[1],f+h[2]):this.tri(f+h[0],f+h[2],f+h[1])}}merge(t){const o=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+o)}build(){const t=new V0;t.setAttribute("position",new Vt(this.pos,3)),t.setAttribute("normal",new Vt(this.nor,3)),t.setAttribute("uv",new Vt(this.uv,2)),t.setAttribute("aSeed",new Vt(this.seeds,1));for(const o of Object.keys(this.extra))t.setAttribute(o,new Vt(this.extra[o],this.extraSize[o]));return t.setIndex(this.vertexCount>65535?new e1(this.idx,1):new t1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Ga(e,t,o){const a=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],n=o[0]-e[0],l=o[1]-e[1],u=o[2]-e[2];let c=s*u-r*l,i=r*n-a*u,f=a*l-s*n;const h=Math.hypot(c,i,f)||1;return c/=h,i/=h,f/=h,[c,i,f]}const bi=`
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
`,yi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Mi=`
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
    vec2 footPos = vec2(${E0.foot.join(",")});
    vec2 climb = normalize(vec2(${E0.toward.join(",")}) - footPos);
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
`;function dt(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},o=e.physical?new tr({...t,clearcoat:1}):new or(t);return o.shadowSide=U0,o.onBeforeCompile=a=>{if(a.uniforms.uTime=tt.uTime,a.uniforms.uWind=tt.uWind,a.uniforms.uSunDir=tt.uSunDir,a.uniforms.uSunColor=tt.uSunColor,a.uniforms.uBounce=tt.uBounce,a.uniforms.uProbeOn=tt.uProbeOn,a.uniforms.uProbeA=tt.uProbeA,a.uniforms.uProbeB=tt.uProbeB,a.uniforms.uProbeC=tt.uProbeC,a.uniforms.uProbeD=tt.uProbeD,a.uniforms.uProbeOrigin=tt.uProbeOrigin,a.uniforms.uProbeSize=tt.uProbeSize,a.uniforms.uPcss=tt.uPcss,a.uniforms.uFlash=tt.uFlash,a.uniforms.uCoverA=tt.uCoverA,a.uniforms.uCoverB=tt.uCoverB,a.uniforms.uGroundBounce=tt.uGroundBounce,a.uniforms.uSkyWarm=tt.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${yi}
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
 #endif`);let s=a.fragmentShader;s=s.replace("#include <common>",`#include <common>
${bi}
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
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Mi;s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},o.customProgramCacheKey=()=>e.key,o}function $e(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function To(e){let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function z(e,t,o){return t+(o-t)*e()}function Xe(e,t,o){const[a,s]=M0(e,t);return new N(a,o,s)}const f0=e=>[e.x,e.y,e.z];function jt(e,t,o,a,s=a,r=6){const n=o.clone().sub(t).normalize(),l=n.clone().cross(Math.abs(n.y)>.9?new N(1,0,0):new N(0,1,0)).normalize(),u=n.clone().cross(l),c=i=>l.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),h=c(i+1);if(r>=6&&a>=.01)for(const[p,d,m]of[[t,a,-1],[o,s,1]]){const w=f0(n.clone().multiplyScalar(m)),b=e.vertex(f0(p),w,0,0),g=v=>e.vertex(f0(p.clone().addScaledVector(v,d)),w,v.dot(l)*d,v.dot(u)*d);e.tri(b,g(m>0?f:h),g(m>0?h:f))}e.quad(f0(t.clone().addScaledVector(f,a)),f0(t.clone().addScaledVector(h,a)),f0(o.clone().addScaledVector(h,s)),f0(o.clone().addScaledVector(f,s)))}}const po=(e,t,o)=>new N(t*Math.cos(e),o,t*Math.sin(e));function va(e,t,o,a){function s(u,c,i){o(u,c,.005,.0015,3);const f=e()*.5;for(let h=0;h<11;h++){const p=h*2.4+c.x*.9,d=h%2===0||t>=.75,m=.06+e()*.085,w=.023+e()*.025,b=.035+e()*.086,g=.045+e()*.075,v=f+.18*e();d&&a(u.clone().lerp(c,h/10),p,m,w,b,g,v)}if(i&&e()<.34)for(let h=0;h<6;h++)a(c,h*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,c,i,f,h=0){for(let p=0;p<8;p++){const d=p*2.4+c,m=u.clone().add(po(d,f*.58,i*(.34+e()*.31)));o(u,m,.017,.006,5);for(let w=0;w<5;w++){const b=d+w*.91-1.82,g=m.clone().add(po(b,f*(.34+e()*.45),i*(.08+e()*.35)));s(m,g,h)}}}function n(u,c,i,f){o(u,c,.026,.017),o(c,i,.018,.009);for(let h=0;h<8;h++){const p=i.clone().lerp(c,e()**2),d=p.clone().add(po(2.4*h,.19+e()*.24,e()*.45-.12));o(p,d,.009,.004,4);for(let m=0;m<4;m++)s(d,d.clone().add(po(m*1.57,.12+e()*.15,e()*.43-.22)),f)}}function l(u,c,i){o(u,c,.133,.085,9);for(const f of i)o(c,f,.078,.051,9);for(let f=0;f<13;f++){const h=i[f%i.length],p=h.clone().add(po(f*2.4,.23+e()*.23,.04+e()*.2)),d=p.clone().add(po(f*2.4+.38,.39+e()*.64,.11+e()*.84));o(h,p,.042,.03),o(p,d,.03,.013);for(let m=0;m<12;m++){const w=d.clone().add(po(m*2.4,.52,e()*.83-.31));o(d,w,.014,.004,4);for(let b=0;b<6;b++)s(w,w.clone().add(po(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:l}}const Ra=new N(0,1,0),Ns=(e,t,o)=>new N(t*Math.cos(e),o,t*Math.sin(e));function Si(e,t){const o=new G0;o.name="W1-planting";let a=$e(3090);const s=new rt,r=new rt,n=new rt;function l(w,b,g,v,S,P,A,k=2){const x=Ns(b+Math.PI/2,1,0),E=Ns(b,g,S);s.seed=A;const D=x.clone().multiplyScalar(8e-4);let U=[w.clone().sub(D),w,w.clone().add(D)];for(let B=1;B<=k;B++){const L=B/k,R=w.clone().addScaledVector(E,L).addScaledVector(Ra,-P*L*L),se=v*(.035+.965*Math.sin(L*Math.PI)**.64),ce=R.clone().addScaledVector(Ra,-.24*se),ne=[ce.clone().addScaledVector(x,-se),R,ce.clone().addScaledVector(x,se)];for(let G=0;G<2;G++)s.quadUV(f0(U[G]),f0(ne[G]),f0(ne[G+1]),f0(U[G+1]),[G/2,(B-1)/k],[G/2,L],[(G+1)/2,L],[(G+1)/2,(B-1)/k]);U=ne}}const{climber:u,shrub:c,tree:i}=va(()=>a(),t,(w,b,g,v,S)=>{if(jt(r,w,b,Math.max(g,.007),Math.max(v,.0035),S),S===5&&w.y<.69)for(let P=1;P<=6;P++)l(w.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,g,v,S,P,A)=>{const k=A>.7?.93:w.y>1.55?1.57:1.17;l(w,b,g*k,v*k,S,P*k,A)});for(let w=11.82;w<25.6;w+=.245+a()*.1)c(Xe(w,-1.31,.678),w,.59+.19*a(),.22);a=$e(4094428816);for(const[w,b,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=Xe(w,-1.76,.67);for(let S=-2;S<=2;S++){const P=v.clone().lerp(Xe(w+S*.38,-1.68,.69+b),.62),A=Xe(w+S*.43,-1.73+a()*.14,.67+b+a()*.37);u(v,P,A,g)}}a=$e(3092);for(let w=-3;w<=3;w++)u(Xe(28.25,-1.76,.68),Xe(28.25+w*.18,-1.8,1.46),Xe(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=$e(3685289768);for(const w of[19.13,23.93,24.33]){const b=Xe(w,-1.4,1.43+a()*.35);jt(r,Xe(w+.09,-1.39,.67),b,.038,.023);for(let g=0;g<23;g++)l(b,g*2.4,.3+a()*.25,.078,.26+a()*.48,.14+g*.04,.735,8)}a=$e(687629809);const f=Xe(7.5,-2.03,2.36);jt(n,Xe(7.26,-1.85,1.37),f,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,g=f.clone().add(Ns(b,.48,.71-w*.056));jt(r,f,g,.026,.015);for(let v=-8;v<=8;v++)l(g,b+v*.123,.69-.003*v*v,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=$e(2770714907);for(let w=6.57;w<8.82;w+=.31)c(Xe(w,-1.3,1.38),w,.19,.24,.81);a=$e(724199201);const h=Xe(11.84,-1.65,1.31);jt(n,Xe(11.82,-1.54,.684),h,.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,g=.63+.15*a(),v=.95-.032*w;let S=h;for(let P=1;P<=20;P++){const A=P/20,k=h.clone().add(Ns(b,g*A,v*A-.38*A*A));if(jt(r,S,k,.009,.007,3),P>=3)for(const x of[-1,1])l(k,b+x*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=k}}a=$e(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(Xe(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=$e(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])c(Xe(w,-1.43,.68),w,1.39+a()*.38,.29);a=$e(1925033327);const p=Xe(13.43,2.26,2.57);i(Xe(13.75,2.33,0),p,[Xe(13.04,2.37,3.15),Xe(13.79,2.13,2.96),Xe(13.39,1.76,3.34)]);const d=dt({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=U0;const m=new ct(s.build(),d);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[w,b,g]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const v=new ct(b.build(),g);v.name=w,v.castShadow=v.receiveShadow=!0,o.add(v)}return o.userData.dispose=()=>{o.removeFromParent();for(const w of o.children)w instanceof ct&&w.geometry.dispose();d.dispose()},o}const nn=Gt(M0(0,0),[22.77,45.73]),Vo=(e,t=0)=>H(nn,e,-t);function xo(e,t){const[o,a]=et(nn,e,t);return[o,-a]}const bo=e=>.85-.04*Gs((e-2)/42,0,1),ho=[1.35,2.8],us=ho[0]-.38,an=e=>{const t=Gs((1.56-e)/.56,0,1);return ho[0]-(ho[0]-us)*t*t},h1=(e,t)=>It(e)-.39*Gs((t-1)/4.3,0,1);function zi(e,t){const[o,a]=xo(e,t);if(!(o<-2||o>53||a<-2.4||a>10.5)){if(o>44){const[s,r]=bn(e,t);if(s>=an(r)&&s<=ho[1]&&r>=1&&r<=5.3)return h1(s,r);if(s<=0&&Math.abs(r)<=1)return bo(o)}if(a<=1.85||K0(e,t)[0]<=2&&o<2)return bo(o)}}function ki(e,t){const[o,a]=xo(e,t);if(o<-1.45||o>53||a<-1.83||a>10.5)return!1;if(o<47.75&&a<1.72)return!0;if(o<2){const[n,l]=K0(e,t);return n<2.35&&Math.abs(l)<.77}if(o<44)return!1;const[s,r]=bn(e,t);return s<=.05&&Math.abs(r)<.76||s>an(r)+.2&&s<ho[1]-.2&&r>.65&&r<5.05}const ao=.5,qo=H0.steps.end+.65;function Pi(e,t){const o=[],a=([R,se],ce)=>[R,ce,se],s=(R,se,ce)=>a(H(e,R,se),ce),r=(R,se,ce)=>a(H(t,R,se),ce),n=H0.steps.width/2,l=H0.steps.risers[0],u=H0.steps.end,c=ts.planter.ring,i=a(c[5],0),f=a(c[4],0),h=a(c[3],0),p=s(l,-n,0),d=s(u,-n,ao),m=s(qo,-n,ao),w=s(qo,n,ao),b=r(yt.end,yt.across[1],ao),g=r(yt.end,1.05,ao),v=[-139.4,ao,99.8],S=[-141.1,0,99.8],P=s(qo+1.6,-n,0),A=(R,se,ce,ne)=>o.push([R,se,ce],[R,ce,ne]);A(p,d,v,i),o.push([i,v,f],[f,v,h]),o.push([h,v,g]),A(d,m,S,v),o.push([m,P,S],[S,g,v]);const k=a(Q0(t0,-1),It(t0)),x=34.18,E=a(Q0(x,-1),It(x)),D=a(Q0(x,-1.45),0);o.push([S,k,g],[S,D,k],[k,D,E]),A(h,g,b,r(.62,yt.across[1],0));const U=s(u,n,ao),B=s(qo,1.6,0);A(d,U,w,m),A(m,w,s(qo+1.6,n,0),P),A(U,w,B,s(l,n,0)),o.push([w,B,s(qo+1.6,n,0)]);const L=o.map(([R,se,ce])=>{const ne=se[0]-R[0],G=se[2]-R[2],$=ce[0]-R[0],Y=ce[2]-R[2],J=ne*Y-G*$,Te=se[1]-R[1],Ue=ce[1]-R[1],at=(G*Ue-Te*Y)/J,bt=(Te*$-ne*Ue)/J,Et=Math.hypot(at,1,bt),Ut=[at/Et,1/Et,bt/Et];return{a:R,b:se,c:ce,dx:ne,dz:G,ex:$,ez:Y,det:J,normal:Ut}});return{height(R,se){if(!(R<-146||R>-135||se<87||se>102))for(const{a:ce,b:ne,c:G,dx:$,dz:Y,ex:J,ez:Te,det:Ue}of L){const at=((R-ce[0])*Te-(se-ce[2])*J)/Ue,bt=((se-ce[2])*$-(R-ce[0])*Y)/Ue;if(at>=-1e-8&&bt>=-1e-8&&at+bt<=1+1e-8)return(1-at-bt)*ce[1]+at*ne[1]+bt*G[1]}},draw(R){for(const{a:se,b:ce,c:ne,det:G,normal:$}of L){const Y=J=>R.vertex(J,$,J[0],J[2]);R.tri(Y(se),Y(G<0?ce:ne),Y(G<0?ne:ce))}}}}const Cn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ai=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ei=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Di=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],f1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Ti=Ai;function _a(e){const[t,o,a,s]=gr(e);return(r,n,l=0)=>{if(r<t-l||r>a+l||n<o-l||n>s+l)return!1;if(ro(r,n,e))return!0;if(l>0){for(let u=0,c=e.length-1;u<e.length;c=u++)if(n1(r,n,...e[c],...e[u])<l)return!0}return!1}}function u1(e){const t=e.water,o=mn.area(t.map(([s,r])=>new o0(s,r)));if(!Number.isFinite(o)||!o||t.some(([s,r],n)=>{const[l,u]=t[(n+1)%t.length],[c,i]=t[(n+2)%t.length];return l===s&&u===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=o<0?[...t].reverse():t;return{...e,water:a,wet:_a(a),apron:_a(e.deck)}}const yn=u1({id:"north",centre:[-176.66,20.09],water:Ti,deck:Ei,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Mn=u1({id:"middle",centre:[-128.57,91.95],water:Di,deck:f1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),qi=yn.wet,Ci=Mn.wet;function Zn(e,t){return yn.apron(e,t)||Mn.apron(e,t)}function d1(e){function t(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function o(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:t,edge:o}}function Ii(e,{deck:t,water:o}){e.save();const{draw:a,edge:s}=d1(e);a(t,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(o,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let In;const p1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function m1(){if(In)return In;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const o=1024/24,{draw:a,edge:s}=d1(t);for(const[n,l,u,c]of[[0,-189,8,yn],[1024,-141,80,Mn]]){if(t.save(),t.beginPath(),t.rect(n,0,1024,1024),t.clip(),t.setTransform(o,0,0,o,n-l*o,-u*o),t.lineJoin="round",!n){const i=xa.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of xa.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const h of f.lines??[]){t.beginPath();for(const[p,d]of h)t.lineTo(p,d);s(f.width,"#400000")}}}Ii(t,c),t.restore()}const r=new vn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Ts,In=r,r}const[Gn,Wa]=p0.gateway.points,Ss=Gt(p0.lane.from,[p0.lane.to[0]-p0.lane.from[0],p0.lane.to[1]-p0.lane.from[1]]),As=Gt(Gn,[Wa[0]-Gn[0],Wa[1]-Gn[1]]),v1=-et(As,Ss.ox,Ss.oz)[1]/(As.cx*Ss.ax+As.cz*Ss.az),a0=Gt(H(Ss,v1,0),[As.cx,As.cz]),At=Gt(E0.foot,[E0.toward[0]-E0.foot[0],E0.toward[1]-E0.foot[1]]),mt=.6,v0=E0.end,X0=E0.risers,{foot:Rn,toward:La}=H0.steps,_s=Gt(Rn,[La[0]-Rn[0],La[1]-Rn[1]]),m0=Gt(fs.axis.origin,fs.axis.along),ga={id:"elena-south",name:"Calle Elena (south)",pts:[fs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},I0=Gt(yt.foot,[yt.toward[0]-yt.foot[0],yt.toward[1]-yt.foot[1]]),g1=Pi(_s,I0),wa=15.8,hs=[-154.45,99.4],rn=H(I0,wa,0),Ot=Gt(hs,[rn[0]-hs[0],rn[1]-hs[1]]),A0=Math.hypot(rn[0]-hs[0],rn[1]-hs[1]),w1={id:"eva-west",name:"Calle Eva",pts:[ga.pts[3],yt.foot,H(I0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},x1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],hs],hw:.85,front:2.3,walk:[0,99],kind:2},L0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[p0.lane.from,p0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ga,x1,w1],Ce=Gt(d0.frame.origin,d0.frame.along),k0=d0.frame.length,Ye=d0.frame.halfWidth,qe=d0.level.rise,co=qe+2.65,B0=.087,Cs=.94,Ho=.94,ds=d0.doors.map(e=>{const t=Math.max(e.along,d0.level.rampLength+Ho+.26+e.width/2),o=e.width/2+.26+Ho/2;return{...e,along:t,bays:[t-o,t+o]}});function Kn(e,t,o=0){return Math.abs(t)<=Ye+Cs-o&&ds.some(a=>a.side*t>0&&a.bays.some(s=>Math.abs(s-e)<Ho/2-o))}const Vs=ws.points.map(([e,t])=>et(Ce,e,t)),Yt={a0:k0,a1:(Vs[0][0]+Vs[1][0])/2,hw:Math.abs(Vs[0][1]-Vs[1][1])/2},Gi={a0:-1.6},c0={a0:Yt.a1,a1:Yt.a1+5,hw:1.7,path:.95},Kt=Gt([-170.75,68.45],[.3,.954]),W0=1.15,b0=7.4,qt=1.45,F0=mt+2.85,Jn=[-176.66,20.09],Qn=[-128.57,91.95],Ri=-.16,it={x0:-185,x1:-168.3,z0:10.6,z1:29.4},x0=[{id:"walk-apron",f:Ce,a0:Gi.a0,a1:.02,c0:-Ye,c1:Ye,kind:1,y:0},{id:"walkway",f:Ce,a0:0,a1:k0,c0:-Ye,c1:Ye,kind:2,y:qe},{id:"walk-court",f:Ce,a0:Yt.a0,a1:Yt.a1,c0:-Yt.hw,c1:Yt.hw,kind:2,y:qe},{id:"miguel",f:Kt,a0:0,a1:b0,c0:-qt,c1:qt,kind:2,y:mt},{id:"junction",f:Gt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ce,a0:c0.a0,a1:c0.a1-.5,c0:-.95,c1:c0.path,kind:1,y:qe},{id:"miguel-return",f:Ot,a0:-.25,a1:A0,c0:-1.27,c1:1.27,kind:2,y:mt}];function _i(e,t){if(e<0)return 0;const{rampAcross:o,rampLength:a,risers:s}=d0.level;return t>o[0]?Math.min(1,e/a)*qe:qe*s.filter(r=>e>=r).length/s.length}function Wi(e,t){return e<0?0:e>=yt.end?.5+(mt-.5)*Math.min(1,(e-yt.end)/(wa-yt.end)):t>=yt.across[0]&&t<=yt.across[1]?.5*yt.risers.filter(o=>e>=o).length/yt.risers.length:.5*e/yt.end}function b1(e,t){const o=Pr(e,t);if(o!==void 0)return o;const a=Mr(e,t);if(a!==void 0)return a;const s=qr(e,t);if(s!==void 0)return s;const r=zi(e,t);if(r!==void 0)return r;const[n,l]=et(Ce,e,t);if(n>=0&&n<=k0&&Math.abs(l)<=Ye)return _i(n,l);if(Kn(n,l))return qe+B0;if(n>k0&&n<=Yt.a1&&Math.abs(l)<=Yt.hw||n>Yt.a1&&n<=c0.a1+.3&&Math.abs(l)<=c0.hw+.3)return qe;const[u,c]=et(_s,e,t);if(u>=0&&u<=H0.steps.end&&Math.abs(c)<=H0.steps.width/2)return ao*H0.steps.risers.filter(v=>u>=v).length/H0.steps.count;const i=g1.height(e,t);if(i!==void 0)return i;const[f,h]=et(At,e,t);if(f>0&&Math.abs(h)<2.2)return f>=v0?mt:h>=E0.across[0]?mt*X0.filter(v=>f>=v).length/X0.length:mt*f/v0;const[p,d]=et(I0,e,t);if(p>=0&&p<wa+1.1&&Math.abs(d)<1.1)return Wi(p,d);const[m,w]=et(Ot,e,t);if(m>-.5&&m<=A0&&Math.abs(w)<1.4)return mt;const[b,g]=et(Kt,e,t);return b>-1&&b<b0+1&&Math.abs(g)<2||Ao(x1,e,t).d<2?mt:0}function Ao(e,t,o){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],l=e.pts[r+1],u=l[0]-n[0],c=l[1]-n[1],i=Math.hypot(u,c);let f=((t-n[0])*u+(o-n[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const h=n[0]+u*f,p=n[1]+c*f,d=Math.hypot(t-h,o-p);d<a.d&&(a={d,s:s+f*i,side:Math.sign(u*(o-n[1])-c*(t-n[0]))}),s+=i}return a}function z0(e,t,o,a=0){const[s,r]=et(e.f,t,o);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function Lt(e,t,o,a,s){return[H(e,t,a),H(e,o,a),H(e,o,s),H(e,t,s)]}function Li(e,t){const o=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],l=r[1]-s[1],u=Math.hypot(n,l),c=n/u,i=l/u,f=-i*t,h=c*t,p=.02;if(o.push([[s[0]-c*p+f,s[1]-i*p+h],[r[0]+c*p+f,r[1]+i*p+h],[r[0]+c*p-f,r[1]+i*p-h],[s[0]-c*p-f,s[1]-i*p-h]]),a>0){const d=[];for(let m=0;m<16;m++){const w=m/16*Math.PI*2;d.push([s[0]+Math.cos(w)*t,s[1]+Math.sin(w)*t])}o.push(d)}}return o}function j0(e,t,o,a){const s=t.map(([r,n,l])=>[r,a??n-o,l]);if(s.some((r,n)=>!(r[1]<t[n][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],t[n],t[r])}}function cn(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const o=t.length-1;for(let f=1;f<=o;f++){const h=t[f-1],p=t[f];for(let d=0;d<4;d++){const m=(d+1)%4;e.quad(h[d],h[m],p[m],p[d])}}const[a,s,r,n]=t[0];e.quad(n,r,s,a);const[l,u,c,i]=t[o];e.quad(l,u,c,i)}function ja(e,t){cn(e,t.map(({left:o,right:a,base:s,top:r})=>{if(!(r>s)||o[0]===a[0]&&o[1]===a[1])throw Error("Wall needs positive height and width");return[[o[0],s,o[1]],[o[0],r,o[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function ea(e,t,o,a,s,r=[]){if(!(a>o))throw Error("Wall needs positive thickness");const n=[s,...r].map((f,h)=>{const p=f[0],d=f.at(-1);d&&p[0]===d[0]&&p[1]===d[1]&&(f=f.slice(0,-1));const m=en(f);if(!m)throw Error("Empty wall contour");return m>0==(h===0)?f:[...f].reverse()}),l=([f,h],p)=>{const[d,m]=H(t,f,p);return[d,h,m]},u=n.map(f=>f.map(([h,p])=>new o0(h,p))),c=mn.triangulateShape(u[0],u.slice(1)),i=n.flat();for(const f of[-1,1]){const h=e.vertexCount,p=[t.cx*f,0,t.cz*f];for(const d of i)e.vertex(l(d,f<0?o:a),p,...d);for(const[d,m,w]of c)f>0?e.tri(h+d,h+m,h+w):e.tri(h+d,h+w,h+m)}for(const f of n)f.forEach((h,p)=>{const d=f[(p+1)%f.length];e.quad(l(h,o),l(d,o),l(d,a),l(h,a))})}const ji=()=>dt({key:"eva-mat",surface:`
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
}`}),Fi=()=>dt({key:"eva-cover",surface:`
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
}`});function y1(e,t,o){const a=$e(2708),s=e(dt({key:"eva-leaf",params:{side:U0},translucency:!0,surface:`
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
}`})),r=e(t.bark),n=new N(0,1,0),l=x=>x.toArray();function u(x,E,D,U=D*.65){U=Math.max(U,.0035);const B=E.clone().sub(x).normalize(),L=B.clone().cross(Math.abs(B.y)>.96?new N(1,0,0):n).normalize(),R=B.clone().cross(L),se=D>.036?8:3;let ce=x.clone().addScaledVector(L,D),ne=E.clone().addScaledVector(L,U);for(let G=1;G<=se;G++){const $=Math.PI*2*G/se,Y=L.clone().multiplyScalar(Math.cos($)).addScaledVector(R,Math.sin($)),J=x.clone().addScaledVector(Y,D),Te=E.clone().addScaledVector(Y,U);r.quad(l(ce),l(J),l(Te),l(ne)),D>.024&&(r.quad(l(x),l(J),l(J),l(ce)),r.quad(l(E),l(ne),l(ne),l(Te))),ce=J,ne=Te}}function c(x,E,D,U,B,L=0,R=a,se=1){if(D<.001)return;const ce=Math.cos(E),ne=Math.sin(E),G=x.clone().add(new N(ce*D,U,ne*D*se)),$=x.clone().lerp(G,.49);$.y+=D*.21,s.seed=L+R();for(const Y of[-1,1]){const J=$.clone().add(new N(ne*B*Y,-B*.38,-ce*B*Y*se)),Te=x.clone().lerp(G,.81).add(new N(ne*B*Y*.66,D*.08,-ce*B*Y*se*.66));s.quadUV(l(x),l(J),l(Te),l(G),[.5,0],[.5+Y*.5,.48],[.5+Y*.33,.81],[.5,1])}}function i(x,E,D,U=0,B=1){const L=a()*6;for(let R=0;R<D;R++){const se=E*(.51+.6*a());c(x,L+R*2.4,se,se*(a()*1.9-.96),se*(U?.43:.24),U,a,B)}}function f(x,E,D,U,B=0){const L=r.idx.length,R=s.idx.length;for(let se=0;se<U*(.55+o*.45);se++){const ce=se*2.4,ne=D*Math.sqrt(a()),G=x.clone().add(new N(Math.cos(ce)*ne,E*(.5+a()*.51),Math.sin(ce)*ne));u(x,G,.009,.003);for(let $=1;$<=3;$++)i(x.clone().lerp(G,$/3),.089+D*.13,6);B&&a()<.23&&i(G,.048,7,B)}x.x>us-D-.12&&x.x<ho[1]+D+.12&&x.z>1&&(r.idx.length=L,s.idx.length=R)}for(const[x,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=x;D<E;D+=.14)f(new N(D,It(D)+.05,1.31),.35+a()*.059,.137,9);for(let D=x+.51;D<E;D+=1.26+a()*.75)f(new N(D,It(D)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[x,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=x;D<E;D+=.26)f(new N(D,x>32?.66:It(x)+.26,x>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function h(x,E,D,U,B){const L=x.clone().add(new N(Math.cos(E)*D,D*(.31+a()),Math.sin(E)*D));if(x.x<22?(U===3&&(L.y+=.76*D),L.z=Math.max(-1.24,Math.min(L.y<2.98?-.99:.72,L.z))):L.z=Math.max(-3.19,Math.min(-2.28,L.z)),B>.035){const R=x.clone().lerp(L,.43);R.y-=.09*D,R.x+=.11*D*Math.sin(E),u(x,R,B,B*.83),u(R,L,B*.83,B*.64)}else u(x,L,B,B*.64);if(U)for(let R=0;R<3;R++)h(L,E+R*2.1+a(),D*.66,U-1,B*.56);else{const R=x.x<22?.315:.263;for(let se=0;se<4;se++)i(x.clone().lerp(L,.25*(se+1)),R,9)}}const p=new N(31.47,.82,-3.05),d=e(t.pot);for(let x=0;x<20;x++){const E=(D,U,B)=>[p.x+Math.cos(D*Math.PI/10)*U,B,p.z+Math.sin(D*Math.PI/10)*U];d.quad(E(x,.18,.82),E(x,.265,1.24),E(x+1,.265,1.24),E(x+1,.18,.82)),d.quad(E(x,.27,1.19),E(x,.27,1.26),E(x+1,.27,1.26),E(x+1,.27,1.19)),e(t.soil).quad(E(x,0,1.24),E(x+1,.27,1.24),E(x+1,.27,1.24),E(x,.27,1.24))}const m=new N(31.31,2.14,-2.91);u(p,m,.042);for(let x=0;x<8;x++)h(m,x*2.4,.23+.03*x,1,.018);f(new N(31.47,1.21,-3.05),.32,.21,14);const w=new N(17.34,.87,-1.31),b=new N(17.04,2.73,-1.03),g=new N(17.37,1.63,-1.26),v=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(b,.22),.099],[b,.078]];for(let x=0;x<12;x++){let E=function(D,U){const[B,L]=v[D],R=U*Math.PI/6;return l(B.clone().add(new N(Math.cos(R)*L,0,Math.sin(R)*L)))};for(let D=1;D<v.length;D++)r.quad(E(D-1,x),E(D,x),E(D,x+1),E(D-1,x+1));r.quad(l(b),E(4,x+1),E(4,x+1),E(4,x))}for(const x of[-1,1]){const E=g.clone().lerp(b,x<0?.39:.68),D=E.clone().add(new N(x*.24,.32,.055)),U=D.clone().add(new N(x*.46,.43,.19));u(E,D,.069,.054),u(D,U,.057,.039),h(U,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)h(b,x*2.4,.32+a()*.2,2,.028);for(let x=0;x<6;x++)h(b,x*1.04,.73+a()*.36,3,.081);for(let x=0;x<5;x++){const E=new N(8.97+a()*.77,.83,-2.98+a()*.5),D=E.clone().add(new N(a()*.48-.24,1.1+a(),a()*.54-.27));u(E,D,.094,.063);for(let U=0;U<9;U++){const B=.5+x*.82+U*Math.PI+.24*a(),L=D.clone().add(new N(Math.cos(B)*a()*.83,.32+a()*.76,Math.sin(B)*a()*.87));u(D,L,.03,.015);const R=.29+a()*.73,se=.53+a()*.91,ce=.213+a()*.14;s.seed=.18+a()*.77;const ne=Math.cos(B),G=Math.sin(B);for(const $ of[-1,1]){let Y=L,J=L.clone().add(new N(G*.005*$,0,-ne*.005*$));for(let Te=1;Te<=9;Te++){const Ue=Te/9,at=ce*Math.pow(Math.sin(Math.PI*Ue),.56),bt=.24*Math.sin(Ue*Math.PI),Et=L.clone().add(new N(ne*R*Ue,se*Ue+bt,G*R*Ue)),Ut=Et.clone().add(new N(G*at*$,-at*(.35+.27*Math.sin(Ue*11+x)),-ne*at*$)),_t=(Te-1)/9;if(Te===1||Te===9||(U+3*x+Te*2+$)%13!==0)s.quadUV(l(Y),l(Et),l(Ut),l(J),[.5,_t],[.5,Ue],[.5+.5*$,Ue],[.5+.5*$,_t]);else{const St=J.clone().lerp(Ut,.8);s.quadUV(l(Y),l(Et),l(St),l(J),[.5,_t],[.5,Ue],[.5+.5*$,Ue],[.5+.5*$,_t])}Y=Et,J=Ut}}}}const S=$e(2706);function P(x){let E=x;const D=3+Math.floor(S()*5);for(let U=0;U<D;U++){const B=E.clone().add(new N(S()*.13-.065,-.108,-.027));u(E,B,.008,.006);for(let L=0;L<6;L++){const R=.086+S()*.105;c(B,L*2.4+U,R,R*(S()-.72),R*.32,0,S)}E=B}}function A(x,E,D,U,B=1){const L=(se,ce,ne,G=0)=>i(se,ce,ne,G,B),R=x.clone().lerp(E,.68);x.x>33&&R.set(34.25,2.98,-2.12),R.x-=.16,u(x,R,.032),u(R,E,.024);for(let se=0;se<6;se++){const ce=.28+.12*se,ne=x.clone().lerp(R,ce),G=se%2?1:-1,$=ne.clone().add(new N((.09+a()*.21)*G,.21+a()*.19,(x.z>0?-.06:.06)*B));for(let Y=1;Y<=3;Y++){const J=ne.clone().lerp($,Y/4),Te=J.clone().add(new N(G*(.06+.17*a()),a()*.29-.095,(x.z>0?-1:1)*.085*B));u(J,Te,.005,.002),L(Te,.165,6),U&&se>2&&a()<.42&&L(Te,.065,6,U)}u(ne,$,.009),L($,.177,9),L(ne,.126,6)}for(const se of[-1,1]){let ce=E;for(let ne=1;ne<=12;ne++){const G=E.clone().addScaledVector(D,ne*se/12);G.y+=.13*Math.sin(ne*.75)+.16*Math.sin(ne*.49+x.x)-.095*a(),u(ce,G,.014),G.z>3&&G.x>7.45&&G.x<14.2&&ne%2===0&&P(G);for(let $=0;$<6;$++){const Y=G.clone().add(new N(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*B));u(G,Y,.004),L(Y,.194,8),L(G.clone().lerp(Y,.49),.154,5),U&&a()<.71&&L(Y,.099,9,U)}ce=G}}}for(const[x,E,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new N(x,It(x),E),new N(x,It(x)+2.06,E-.04),new N(x===16.63?1.34:x===22?1.02:1.81,0,0),D);A(new N(27.6,.94,.94),new N(27.6,2.78,.935),new N(.78,0,0),1,.165),A(new N(28.87,.86,-1.22),new N(28.68,3.68,-1.19),new N(1.49,0,0),1),A(new N(33.73,.66,-2.05),new N(34.33,3.38,-.89),new N(0,0,1.32),1),A(new N(11.27,.77,-5.43),new N(11.24,2.67,-4.58),new N(0,0,1.68),1),A(new N(24.05,.63,1.69),new N(24.09,2.74,2.16),new N(0,0,.94),1);for(let x=32.2;x<34.1;x+=.13){const E=new N(x,.68,-2.03);for(let D=0;D<13;D++)c(E,D*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const E=new N(x,It(16.3)+.295,-1.13);for(let D=0;D<9;D++)c(E,D*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const x of[18.52,20.86]){const E=new N(x,.65,4.1);u(E,E.clone().addScaledVector(n,2.54),.048);for(let D=0;D<10;D++)f(E.clone().addScaledVector(n,.236*D),.36,D>7?.12:.23,13)}const k=new N(17.86,3.17,3.82);u(new N(18,.65,3.82),k,.103,.082);for(let x=0;x<14;x++){const E=x*2.4,D=Math.cos(E),U=Math.sin(E);let B=k;for(let L=1;L<=17;L++){const R=L/17,se=k.clone().add(new N(D*R*1.43,2.37*R-(1.1+x*.128)*R*R,U*R*1.43));u(B,se,.013*(1-R*.8));for(const ce of[-1,1])c(se,E+ce*1.24,.38*Math.sin(Math.PI*R)+.04,-.215*R,.032);B=se}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new N(x,It(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new N(x,It(x)+.05,1.47+E*.125),.25+a()*.13,.092,7)}const Ni=`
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
`,[Vi,Us]=cs,Ui=`
  vec2 offsetMP=wp.xz-vec2(${Ee(wo.ox)},${Ee(wo.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ee(wo.ax)},${Ee(wo.az)})),
               dot(offsetMP,vec2(${Ee(wo.cx)},${Ee(wo.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ee(rs.paving.along[0])} && mp.x<${Ee(cs[0].a)} &&
       mp.y>=${Ee(rs.paving.across[0])} && mp.y<=${Ee(rs.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${cs.map(({a:e,b:t,l:o,r:a,t:s,s:r})=>`
    if(mp.x>=${Ee(e)} && mp.x<${Ee(t)}) bounds=mix(vec2(${Ee(o)},${Ee(s)}),vec2(${Ee(a)},${Ee(r)}),(mp.x-${Ee(e)})/${Ee(t-e)});`).join("")}
    bool apron=mp.x>=${Ee(Tn.along[0])} && mp.x<${Ee(Tn.along[1])} && mp.y<${Ee(Tn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ee(On.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ee(Us.a)} && mp.x<${Ee(Us.b)})
        right=mix(${Ee(Vi.s)},right,smoothstep(${Ee(Us.a)},${Ee(Us.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ee(On.columns)}*pitch/(right-bounds.x),mp.x-${Ee(cs[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,$i=new y0(Ce.ox,Ce.oz,Ce.ax,Ce.az),M1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Fa(e=new Ne(1,1,1),t="stucco"){return dt({key:t,uniforms:{uTint:{value:e},uWalkF:{value:$i},uStains:tt.uStains},surface:M1+`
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
}`})}function Bi(){const{risers:e,stepAcross:t}=d0.level;return dt({key:"painted",surface:M1+`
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
  vec2 axis = vec2(${Ee(Ce.ax)},${Ee(Ce.az)});
  vec2 rel = wp.xz - vec2(${Ee(Ce.ox)},${Ee(Ce.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Ee(e[1]-e[0])};
  float rise = ${Ee(qe/e.length)};
  float indexStep = floor((along - ${Ee(e[0])}) / pitch + .5);
  float lip = along - (${Ee(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ee(e.length)}
      && across > ${Ee(t[0])} && across < ${Ee(t[1])}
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
}`})}const S1=`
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
`;function Hi(e){return dt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:m1()}},surface:S1+a1+br+`
uniform vec4 uLaneA[${Xt.segments}]; uniform vec4 uLaneB[${Xt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Xt.rectangles}]; uniform vec4 uRectB[${Xt.rectangles}]; uniform vec4 uRectC[${Xt.rectangles}];
uniform vec4 uMatA[${Xt.mats}];
${p1}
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
  for (int i = 0; i < ${Xt.segments}; i++) {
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
  for (int i = 0; i < ${Xt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ee(Ce.ox)},${Ee(Ce.oz)})) < 0.01;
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
    kind=eva.x<${Ee(zt.ramp.end)} && eva.y>=${Ee(zt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ee(zt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ee(P0.miguelInset)};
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
    float pitch = upperEva ? ${Ee(zt.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ee(P0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ee(P0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Xt.mats}; i++) {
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
  ${Ni}
  ${Ui}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Oi(e="terracotta"){return dt({key:e,surface:S1+`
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
}`})}function Yi(){return dt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Xi(){return dt({key:"roof",surface:`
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
}`})}function $s(e=new Ne(.28,.14,.07),t="timber"){return dt({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${Ee(qe+B0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ta(e,t){return dt({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Zi(){return dt({key:"glass",physical:!0,surface:`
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
}`})}function Ki(){const e=dt({key:"awning",surface:`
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
}`});return e.side=U0,e}function _n(e="leaves",t=.55){const o=dt({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return o.side=U0,o}function ln(e=new Ne(.2,.15,.11),t="bark"){return dt({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Ji(){return dt({key:"pot",surface:`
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
}`})}function hn(e=null,t=new Ne(.78,.78,.74),o="ceramic"){return dt({key:o,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Qi(){return dt({key:"coping",surface:`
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
}`})}function ec(){return dt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function tc(){return dt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function oc(){return dt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function sc({centre:e,depths:t,steps:o}){return dt({key:"water",uniforms:{uBasin:{value:new y0(...e,...t)},uFlight:{value:o?new y0(...o.start,...o.forward):new y0},uBend:{value:new N(...(o==null?void 0:o.bend)??[0,0],o!=null&&o.bend?2:o?1:0)}},physical:!0,surface:`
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
}`})}function nc(){return dt({key:"pooltile",physical:!0,surface:`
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
}`})}function Na(e=6){return dt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function ac(){const e=dt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=U0,e}function Xo(e,t){return dt({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function rc(){return dt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ee(Ce.ox)},${Ee(Ce.oz)});
  vec2 axis = vec2(${Ee(Ce.ax)},${Ee(Ce.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ee(ds.find(e=>e.side>0).bays[1])}
                          : ${Ee(ds.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Ee(Ye+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ee(qe+B0+.019)}) < .002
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
}`})}function ic(){return dt({key:"soilmound",surface:`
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
}`})}function cc(e,t,o){const a=e.painted,s=e.ironBlack,r=e.timberDark;o(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),o(s,33.15,33.4,.193,.21,1.76,1.8),o(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),o(e.brass,33.24,33.29,.193,.21,1.615,1.65),cn(t(a),Array.from({length:25},(i,f)=>{const h=-5.22+f*.052,p=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,p,h],[11.36,p,h],[11.36,2.69,h]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;o(r,11.51,11.55,f,f+.075,.805,2.73)}o(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){o(a,11.65,11.78,i-.63,i+.63,4,5.92),o(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)o(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);o(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,h,p,d,m,w){const b=i-h/2,g=i+h/2,v=(A,k,x,E,D,U,B)=>o(A,k,x,f+(m>0?E:-D),f+(m>0?D:-E),p+U,p+B),S=w==="gate";S||v(e.glass,b,g,0,.035,0,d);for(const A of[b-.06,g])v(a,A,A+.06,-.012,S?.11:.122,-.04,d+.065);if(v(a,b-.09,g+.09,0,.11,d,d+.085),v(e.terracotta,b-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let A=b;A<=g;A+=.106)v(s,A,A+.016,.118,.134,0,d);for(const A of[0,.19,d*.53,d-.18,d-.025])v(s,b,g,.104,.126,A,A+.024);for(const A of[b,g-.032])v(s,A,A+.032,.035,.14,0,d);v(r,i-.024,i+.024,.034,.06,0,d);return}const P=Math.ceil(h/.088);for(let A=0;A<P;A++){const k=b+A*h/P;v(A%5===1?e.timberBench:r,k,k+h/P-.003,.034,.063,.01,d)}for(const A of[b,i-.024,g-.048])v(r,A,A+.048,.06,.081,0,d);if(S){for(const A of[.01,d-.13])v(r,b,g,.064,.085,A,A+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let A=.07;A<d-.06;A+=.06)v(r,b+.04,g-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,h,1.58,1.55,1,"grille");for(const[i,f,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,h,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])o(a,i,f,h-.22,h+.108,6.18,6.36),o(a,i,f,h-.16,h+.045,6.36,6.47);o(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])o(r,i,i+.078,-1.8,-1.38,2.89,2.99);o(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),o(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;o(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),o(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),o(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}cn(t(a),Array.from({length:43},(i,f)=>{const h=Math.cos(Math.PI*(1-f/42)),p=30.845+1.155*h,d=3.12-.63*(1-Math.sqrt(1-h*h));return[[p,d,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,d,-1.765]]})),o(e.soil,27.25,27.94,.875,1.035,.82,.961),o(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])o(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])o(a,i,f,.947,1.08,.41,.91),o(a,i,f,.932,1.08,.91,.938);o(a,31.41,31.91,-3.501,-3.48,1.04,1.42),o(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),o(s,31.95,32.02,-1.88,-1.21,2.95,3.006),o(s,31.85,32.09,-1.46,-1.2,2.86,2.95),o(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),o(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])o(s,i,i+.02,f,f+.02,2.58,2.89);const l=ta(new Ne(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const u=Fi();u.name="cast-lid";const c=t(u);for(let i=0;i<48;i++){let f=function(d,m){const w=29.99+Math.cos(d)*.192;return[w,It(w)+m,-.63+Math.sin(d)*.192]};const h=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const d of[1,-1]){const m=d>0?.004:-.01,w=[0,d,0],b=c.vertex([29.99,It(29.99)+m,-.63],w,0,0),g=v=>c.vertex(f(v,m),w,.192*Math.cos(v),.192*Math.sin(v));c.tri(b,g(d>0?p:h),g(d>0?h:p))}c.quad(f(h,-.01),f(h,.004),f(p,.004),f(p,-.01))}for(const[i,f,h]of[[0,9.79,-1.06],[0,us,1.06],[ho[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<f;p+=.54){const d=Math.min(f,p+.54);o(a,p,d,h-.06,h+.06,.21,It(p)+.114),o(a,p,d,h-.049,h+.049,It(p)+.112,It(p)+.124)}for(const i of[.45,26.08]){const f=It(i);for(let h=0;h<57;h++)o(l,i-.055,i+.055,-1+h*.035,-.982+h*.035,f-.004,f+.007);for(const h of[i-.066,i+.055])o(l,h,h+.011,-1,1,f-.008,f+.008)}for(const[i,f,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=It(i)+(i<4?.075:.007);o(l,i-h/2,i+h/2,f-h*.42,f+h*.42,p-.03,p),o(l,i-h*.46,i+h*.46,f-h*.38,f+h*.38,p,p+.004);for(let d=-5;d<=5;d++){const m=i+d*h*.075;o(l,m-.004,m+.004,f-h*.34,f+h*.34,p+.004,p+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=It(i),p=i===1.8?2.83:.61;if(o(e.ironGreen,i-.065,i+.065,f-.065,f+.065,h,h+p),o(e.lanternPane,i-.11,i+.11,f-.11,f+.11,h+p-.16,h+p+.042),o(s,i-.133,i+.133,f-.133,f+.133,h+p+.04,h+p+.086),p>1){for(let d=0;d<9;d++){const m=.18-.017*d;o(s,i-m,i+m,f-m,f+m,h+p+.086+d*.02,h+p+.106+d*.02)}o(e.steel,i-.16,i+.16,f-.02,f+.086,h+2.28,h+2.39)}}}const z1=()=>dt({key:"eva-pressed-clay",surface:xr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ee(zt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ee(zt.face.porch)};
  bool tread=face==${Ee(zt.face.tread)};
  float approach=smoothstep(${Ee(zt.blendStart)},${Ee(zt.end)},uv.x);
  float pitch=(porch||tread)?${Ee(zt.porch.pitch)}:${Ee(zt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ee(zt.porch.halfJoint)}:mix(${Ee(zt.clay.halfJoint)},${Ee(zt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ee(zt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),k1=()=>dt({key:"eva-lime",surface:`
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
}`}),P1=()=>dt({key:"eva-earth",surface:`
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
}`});function lc(e,t=1,o=!0){const a=new G0;a.name="W2",a.position.set(r0.ox,0,r0.oz),a.rotation.y=Math.atan2(-r0.az,r0.ax);const s=z1(),r=k1(),n=P1(),l=new Map;function u(k){return l.has(k)||l.set(k,new rt),l.get(k)}function c(k,x,E,D,U,B,L){u(k).box(x,B,D,E,L,U)}function i(k,x,E,D,U,B=0,L=!1){const R=[x,...ys.filter(ce=>ce>x&&ce<E),E];function se(ce,ne){return[ce,It(ce)+B,ne+(L?T0(ce):0)]}for(let ce=1;ce<R.length;ce++){const ne=R[ce-1],G=R[ce];u(k).quadUV(se(ne,D),se(ne,U),se(G,U),se(G,D),[ne,D],[ne,U],[G,U],[G,D])}}let f=0;for(const k of zt.drains)i(s,f,k-zt.drainHalfWidth,-1,1),i(e.ironBlack,k-zt.drainHalfWidth,k+zt.drainHalfWidth,-1,1),f=k+zt.drainHalfWidth;i(s,f,t0,-1,1,0,!0);const h=k=>{const[x,E]=et(r0,...H(I0,zt.ramp.end,-k));return[x,.5,E]};u(s).quadUV([t0,It(t0),T0(t0)-1],[t0,It(t0),T0(t0)+1],h(1.05),h(-1.05),[t0,-1],[t0,1],[t0+zt.gate-zt.ramp.end,1.05],[t0+zt.gate-zt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[k,x,E]of[[0,us,3.6],[ho[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,k,x,1,E,.06);for(const[k,x,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,k,x,1,E);for(const D of[k-.11,x])c(r,D,D+.11,1.1,E,.25,It(D)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,It(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(k,x,E,D,U=2){c(r,k,x,E,D,0,It((k+x)/2)+U)}p(2.9,3.12,3.6,10.1);for(const k of[6.5,10.84,15.19])p(k,k+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[k,x]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,k,x,-1.5,-1,0,It(k)+.29);const D=It(k)+.29;c(n,k+.066,x-.066,-1.5+.01,-1.078,D,D+.022),c(r,k,x,-1.078,-.992,D,D+.067);for(const U of[k,x-.066])c(r,U,U+.066,-1.5,-1.078,D,D+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function d(k,x,E,D,U,B,L=zt.face.tread){const R=u(e.terracotta),se=[[k,B,E],[k,B,D],[x,B,D],[x,B,E]],ce=se.map(([G,,$])=>[G,U,$]);R.quad(ce[3],ce[2],ce[1],ce[0]);for(let G=0;G<4;G++){const $=(G+1)%4;R.quad(ce[G],ce[$],se[$],se[G])}const ne=u(s);ne.seed=L,ne.quadUV([k,B,E],[k,B,D],[x,B,D],[x,B,E],[k,E],[k,D],[x,D],[x,E]),ne.seed=zt.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,zt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const m=(k,x)=>[k,It(k)+x,T0(k)-1],w=(k,x)=>[[30.82,x,-1.8],m(30.82,k),m(32,k),[32,x,-1.8]];j0(u(e.painted),w(0,.805),0,.32);const b=ji();b.name="porch-mat",j0(u(b),w(.015,.82),.015);for(const[k,x,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const D=(B,L)=>[B,It(B),L],U=B=>T0(B)-1;u(s).quadUV(D(k,E),D(k,U(k)),D(x,U(x)),D(x,E),[k,E-T0(k)],[k,-1],[x,-1],[x,E-T0(x)])}function g(k,x,E,D,U,B){const L=(R,se)=>[R,It(R)+U,se];j0(u(B),[L(k,D),L(k,T0(k)-1-E),L(x,T0(x)-1-E),L(x,D)],0,.25)}const v=34.18,S=(k,x)=>[k,It(k)+.19,x];g(32.08,v-.08,0,-2.27,.17,r),j0(u(n),[S(32.08,-2.27),S(32.08,T0(32.08)-1.081),S(v-.08,T0(v-.08)-1.081),S(v-.08,-2.27)],.02);for(const k of[32,v-.08])g(k,k+.08,0,-2.27,.24,r);const P=(k,x)=>[k,It(k)+.24,T0(k)-1-x];j0(u(r),[P(32.08,.081),P(32.08,0),P(v-.08,0),P(v-.08,.081)],.07),g(v,t0,0,-1.96,.17,r),p(34.18,t0,-2.32,-1.91,2.27);const A=t0-32.94;u(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(s,29.5,t0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),cn(u(e.painted),Array.from({length:31},(k,x)=>{const E=24.82+x*.047,D=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,D,.98],[E,D,1.32],[E,2.66,1.32]]}));for(const k of[24.9,26.02])c(r,k,k+.11,.986,1.31,.32,2.69);for(const[k,x]of[[24.24,24.9],[26.13,28.42]])c(r,k,x,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),cc(e,u,c),o&&y1(u,e,t);for(const[k,x]of l){const E=new ct(x.build(),k);E.name=k===s?"W2-clay":k===r?"W2-lime":k===n?"W2-earth":"W2-"+(Object.keys(e).find(D=>e[D]===k)??(k.name||"leaves")),E.castShadow=E.receiveShadow=!0,a.add(E)}return a}function hc(e,t){const o=new G0;o.name="W2-planting",o.position.set(r0.ox,0,r0.oz),o.rotation.y=Math.atan2(-r0.az,r0.ax);const a=new Map;y1(n=>(a.has(n)||a.set(n,new rt),a.get(n)),e,t);const s=new Set(Object.values(e)),r=Array.from(a,([n,l])=>{const u=new ct(l.build(),n);return u.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),u.castShadow=u.receiveShadow=!0,o.add(u),u});return a.clear(),o.userData.dispose=()=>{o.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},o}function Wn(e,t,o,a,s,r=s*.86){const[n,l]=H(t,o,a);return{id:e,x:n,z:l,angle:Math.atan2(t.az,t.ax),along:s,across:r}}const{along:Bs,across:Hs}=d0.pebbleMat,A1={id:"B0",lanes:L0,rectangles:x0,mats:[Wn("walkway",Ce,(Bs[0]+Bs[1])/2,(Hs[0]+Hs[1])/2,(Bs[1]-Bs[0])/2,(Hs[1]-Hs[0])/2),Wn("inner",Ot,4.85,0,.76),Wn("miguel",Kt,4.9,0,.8)]};function Ln(e){return{value:new y0(e.ox,e.oz,e.ax,e.az)}}function fc(e){const t=ri(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:Ln(I0),uSouth:Ln(m0),uGateway:Ln(a0),uDeck:{value:new y0(it.x0,it.x1,it.z0,it.z1)}}}function Wo(e,t){const o=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...a)-t,z1:Math.max(...a)+t}}function E1(e){return Wo(e.flatMap(({x0:t,x1:o,z0:a,z1:s})=>[[t,a],[o,s]]),0)}const mo={cervantes:da(0),west:M0(2,0),eva:Q0(0),east:Q0(t0),south:io(0,0),alberto:M0(ss,0)},Uo=[{id:"B0",bounds:Ms,joins:["cervantes","east","south","alberto"],surface:A1},{id:"E1",bounds:Wo([mo.alberto,M0(xn,0)],6),joins:["alberto"]},{id:"W1",bounds:Wo([mo.west,mo.cervantes,M0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Wo([Vo(-2,-2),Vo(-2,10.5),Vo(53,-2),Vo(53,10.5),mo.west,mo.eva],3),joins:["west","eva"]},{id:"W2",bounds:Wo([mo.eva,mo.east],4),joins:["eva","east"]},{id:"MP2",bounds:Wo(cs.flatMap(({a:e,b:t,l:o,r:a,t:s,s:r})=>[io(e,o),io(e,s),io(t,a),io(t,r)]),4),joins:["south"]}],zs=E1(Uo.map(e=>e.bounds)),uc={x0:-245,x1:-75,z0:-35,z1:135},D1=E1([uc,Wr,Wo([[zs.x0,zs.z0],[zs.x1,zs.z1]],12)]),dc=Uo.flatMap(e=>e.surface?[e.surface]:[]);function pc(e,t,o){const a=[{id:"W1",build:()=>Si(t,o)},{id:"W2",build:()=>hc(t,o)}],s=new Set(Uo.map(n=>n.id));if(s.size!==Uo.length)throw Error("Duplicate section ID");for(const[n,[l,u]]of Object.entries(mo)){const c=Uo.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>l<i.x0||l>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:l})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const u=Uo.find(h=>h.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(h,p,d){const m=Math.hypot(Math.max(0,u.x0-h,h-u.x1),Math.max(0,u.z0-p,p-u.z1));if(!c&&m<=26)c=l(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(d?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,l,u=!1){let c=!1;for(const i of r)i.update(n,l,u)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function mc(){const e=ya.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;ya.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function vc(e,t,o,a){const s=a??zs,r=a??D1,n=new N((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const l=n.clone().addScaledVector(t,200);e.position.copy(l),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(l),u.lookAt(n),u.updateMatrixWorld(!0);const c=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=a?[a]:Uo.map(E=>E.bounds);let f=1/0,h=-1/0,p=1/0,d=-1/0;const m=new N;for(const E of i)for(const D of[E.x0-3,E.x1+3])for(const U of[E.z0-3,E.z1+3])for(const B of[a?-4:-.5,8])m.set(D,B,U).applyMatrix4(c),f=Math.min(f,m.x),h=Math.max(h,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y);let w=1/0,b=-1/0;for(const E of[r.x0,r.x1])for(const D of[r.z0,r.z1])for(const U of[a?-4:-1,14])m.set(E,U,D).applyMatrix4(c),w=Math.min(w,-m.z),b=Math.max(b,-m.z);u.left=f,u.right=h,u.bottom=p,u.top=d,u.near=Math.max(.5,w-5),u.far=b+5,u.updateProjectionMatrix();const g=h-f,v=d-p,S=o/Math.max(g,v),P=Math.min(o,Math.max(256,Math.ceil(g*S/64)*64)),A=Math.min(o,Math.max(256,Math.ceil(v*S/64)*64));e.shadow.mapSize.set(P,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const k=u.far-u.near,x=Math.max(g,v)/o;return e.shadow.bias=-.05/k,e.shadow.normalBias=x*2.6,e.shadow.radius=1,tt.uPcss.value.set(k,x,2*Math.tan(.265*Math.PI/180),14),{range:k,texelM:x}}const Va="villacana-pilot-settings-v2";class Ua{constructor(t={}){ye(this,"value");ye(this,"listeners",[]);let o={};try{o=JSON.parse(localStorage.getItem(Va)??"{}")}catch{}this.value={...Ta,...o,...t},this.value.quality in No||(this.value.quality=Ta.quality)}set(t,o){if(this.value[t]!==o){this.value[t]=o;try{localStorage.setItem(Va,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function gc(){const{scene:e}=await new F1().loadAsync(sr("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(So.x,So.soil-.012,So.z),e.rotation.y=So.turn*Math.PI/180,e.traverse(t=>{var s;if(!(t instanceof ct))return;const o=t.material,a=o.name==="banana-leaf";t.material=dt({key:o.name,params:{side:U0,map:o.map,alphaTest:o.alphaTest},translucency:a,alphaTest:o.alphaTest,uniforms:{uAtlas:{value:o.map},uGlow:{value:o.emissiveMap??o.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(o.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(s=o.normalMap)==null||s.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=o.emissiveMap)==null?void 0:r.dispose()}),o.dispose()}),e}const ks=29.04,Bo=Gt(p0.lane.to,[p0.lane.to[0]-p0.lane.from[0],p0.lane.to[1]-p0.lane.from[1]]),T1=.0101,$0=.742,wc=(e,t)=>H(Bo,-e+T1*t,t);function xc(e,t){if(Math.abs(e-Bo.ox)>2.1||Math.abs(t-Bo.oz)>2.1)return!1;const[o,a]=et(Bo,e,t),s=-o+T1*a;return Math.abs(a)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(a)>.705}function bc(e){const t=(o,a,s,r)=>{const n=r.map(([l,u])=>wc(l,a*u));a<0&&n.reverse(),o.horizontal(n,s);for(let l=0;l<n.length;l++){const[u,c]=n[l],[i,f]=n[(l+1)%n.length];o.quad([u,-.012,c],[i,-.012,f],[i,s,f],[u,s,c])}};for(const o of[1,-1]){const a=o>0,s=a?5.91:1.67,r=a?7.34:1.81,n=$0,l=.886,u=l-.006;t(e.painted,o,a?.5:.208,[[n,n],[s,n],[s,l],[l,l],[l,r],[n,r]]),a?t(e.coir,o,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):t(e.coir,o,.138,[[u,u],[s,u],[s,r],[u,r]])}}function yc(e){const[,t,o]=L0.find(l=>l.id==="cervantes").pts,a=Gt(t,[o[0]-t[0],o[1]-t[1]]),s=(l,u,c,i,f,h,p)=>{const[d,m,w,b]=Lt(a,u,c,-f,-i),g=([v,S],P)=>[v,P,S];l.quad(g(b,h),g(w,h),g(w,p),g(b,p)),l.quad(g(m,h),g(d,h),g(d,p),g(m,p)),l.horizontal([d,m,w,b],p)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),_0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),_0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=H(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function Mc(e){const t=new rt,o=(r,n,l,u,c,i)=>{const[f,h]=H(Bo,-(r+n)/2,(l+u)/2);t.obox(f,h,Bo.ax,Bo.az,n-r,u-l,c,i)};t.seed=-1,o(.768,1.205,-$0,$0,-.006,.0015),t.seed=0,o(.9,1.06,-$0,$0,.0015,.003),t.seed=1,o(.9,.914,-$0,$0,.003,.006),o(1.046,1.06,-$0,$0,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;o(.914,1.046,Math.max(-$0,n-.008),Math.min($0,n+.008),.003,.006)}const a=dt({key:"elena-corner-drain",surface:`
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
}`}),s=new ct(t.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function _0(e,t,o,a,s,r,n){e.horizontal(Lt(t,a,s,r,n),o,!1)}function Sc(e){const{from:t,to:o}=p0.lane,a=Gt(t,[o[0]-t[0],o[1]-t[1]]),s=(A,k,x,E,D,U,B)=>{const[L,R]=H(a,(k+x)/2,(E+D)/2);A.obox(L,R,a.ax,a.az,x-k,D-E,U,B)},r=(A,k,x,[E,D,U,B],[L,R,se,ce])=>{s(A,E,D,U,B,k,x),E<L&&_0(A,a,k,E,L,U,B),R<D&&_0(A,a,k,R,D,U,B),U<se&&_0(A,a,k,L,R,U,se),ce<B&&_0(A,a,k,L,R,ce,B)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:l,width:u}=p0.gardenWindow,c=-1.5-u/2,i=-1.5+u/2,f=n+l;s(e.timberDark,19.675,19.715,c,i,n,f);for(let A=0;A<24;A++){const k=n+A*l/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,k,k+l/24-.007),A>0&&_0(e.timberDark,a,k,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),_0(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let A=0;A<=6;A++){const k=c+.02+A*(u-.04)/6;s(e.ironG,19.782,19.802,k-.009,k+.009,n,f)}for(const A of[n+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,A,A+.023);for(const k of[c+.02,i-.02])s(e.ironG,19.672,19.8,k-.012,k+.012,A,A+.023)}const h=H(a,18.55,1.16),p=H(a,19.55,.819),d=p[0]-h[0],m=p[1]-h[1],w=Math.hypot(d,m);e.painted.obox((h[0]+p[0])/2,(h[1]+p[1])/2,d/w,m/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),_0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(A,k,x,E,D)=>s(A,19.78-k,19.78+k,.954-E,.954+E,x,D);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const g=(A,k,x,E,D,U)=>{const B=(L,R,se,ce=0)=>{const ne=L%4<2?1:-1,G=(L+1)%4<2?1:-1,[$,Y]=H(a,19.78+ne*R-G*ce,.954+G*R+ne*ce);return[$,se,Y]};for(let L=0;L<4;L++)if(A.quad(B(L,x,k),B(L+1,x,k),B(L+1,D,E),B(L,D,E)),U)for(const R of[L,L+1]){const se=R===L?U:-U,ce=B(R,x+.002,k),ne=B(R,x+.002,k,se),G=B(R,D+.002,E,se),$=B(R,D+.002,E);se>0?e.ironB.quad(ce,ne,G,$):e.ironB.quad(ne,ce,$,G)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+p[0])/2+.15*a.cx,(h[1]+p[1])/2+.15*a.cz,d/w,m/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=ks,S=(A,k,x,E,D,U,B)=>s(A,v+k,v+x,E,D,U,B);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),_0(e.painted,a,.055,v-.63,v+.63,1.57,2.02),r(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),_0(e.terra,a,1.365,v-.475,v+.475,1.805,1.925),_0(e.stucco,a,1.81,v-.565,v+.565,2.04,2.415),r(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const A of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,A,A+.018);for(const k of[-.548,.548])S(e.ironG,k-.01,k+.01,1.615,1.932,A,A+.018)}const P=(A,k,x)=>{const[E,D]=H(a,v+A,k);return[E,x,D]};for(let A=0;A<11;A++){const k=(A-5)*.109,x=A%2===1,E=(U,B)=>{const L=x?20:1,R=(se,ce)=>{const ne=Math.PI*(4*se/L+ce/2+.25);return P(k+.013*Math.cos(ne),1.608+.013*Math.sin(ne),U+(B-U)*se/L)};for(let se=0;se<L;se++)for(let ce=0;ce<4;ce++)e.ironG.quad(R(se,ce),R(se+1,ce),R(se+1,ce+1),R(se,ce+1))};if(!x){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const D=(U,B,L)=>{const R=Math.PI*U/8;return P(k+(.045+B)*Math.cos(R),L,1.59+(.069+B)*Math.sin(R))};for(let U=0;U<16;U++){for(const B of[1.598,1.618]){const L=B===1.618?U:U+1,R=2*U+1-L;e.ironG.quad(D(L,.008,B),D(R,.008,B),D(R,-.008,B),D(L,-.008,B))}for(const B of[-.008,.008]){const L=B<0?U:U+1,R=2*U+1-L;e.ironG.quad(D(L,B,1.618),D(R,B,1.618),D(R,B,1.598),D(L,B,1.598))}}}bc(e),yc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function zc(e,t){const o=new rt,a=(n,l,u,c,i,f)=>{const[h,p]=H(t,ks+n,(u+c)/2);o.obox(h,p,t.ax,t.az,l,c-u,i,f)};o.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){o.seed=0;for(const l of[n-.194,n+.194])a(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,l,l+.052);const u=ks+n;l>1.404&&_0(o,t,l,u-.172,u+.172,1.852,1.896)}for(let l=0;l<22;l++){o.seed=1+l+(n>0?22:0);const u=1.456+.039*l+(l>=11?.052:0),c=(f,h,p)=>{const[d,m]=H(t,ks+n+f*.174,1.852+h);return[d,u+p,m]},i=(f,h,p,d)=>o.quad(c(1,f,h),c(-1,f,h),c(-1,p,d),c(1,p,d));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=dt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${t.ax},${t.az});
  vec2 p = wp.xz - vec2(${t.ox},${t.oz});
  float u = dot(p,lane) - ${ks};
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
}`}),r=new ct(o.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function kc(e,t){const{from:o,to:a}=p0.lane,s=Gt(o,[a[0]-o[0],a[1]-o[1]]);zc(e,s),Mc(e);const r=(S,P,A)=>{const[k,x]=H(s,S,P);return new N(k,A,x)},n=$e(2461),l=new rt,u=[],c=[],i=new N(0,1,0),f=(S,P,A,k)=>{const x=P.clone().sub(S).normalize(),E=new N(-s.cx,0,-s.cz).cross(x).normalize(),D=x.clone().cross(E),U=(R,se,ce)=>{const ne=ce*Math.PI/3;return R.clone().addScaledVector(E,se*Math.cos(ne)).addScaledVector(D,se*Math.sin(ne)).toArray()},B=S.clone().addScaledVector(x,-A*.55),L=P.clone().addScaledVector(x,k*.55);for(let R=0;R<6;R++)l.quad(U(B,A,R),U(B,A,R+1),U(L,k,R+1),U(L,k,R))},h=(S,P)=>{f(S,P,.007,.002);for(let A=0;A<9;A++){const k=S.clone().lerp(P,.2+.1*A),x=A*2.4+n()*.5,E=new N(Math.cos(x),n()-.53,Math.sin(x)).normalize(),D=new Po().setFromUnitVectors(i,E);D.multiply(new Po().setFromAxisAngle(i,n()*Math.PI));const U=.061+.047*n();u.push(new g0().compose(k,D,new N(U,U,U))),c.push(new Ne(.066,.147,.031).multiplyScalar(.58+n()*.83))}},p=(S,P,A)=>{const k=new Is(S),x=6*(S.length-1),E=k.getPoints(x),D=new N(-s.cx,0,-s.cz),U=E.map((B,L)=>{const R=k.getTangent(L/x),se=D.clone().cross(R).normalize(),ce=R.clone().cross(se),ne=Ht.lerp(P,A,L/x)*(1+.06*Math.cos(1.2*L));return Array.from({length:10},(G,$)=>{const Y=$*Math.PI/5+.016*L,J=ne*(1+.09*Math.cos(3*Y+.13*L));return B.clone().addScaledVector(se,J*Math.cos(Y)).addScaledVector(ce,J*Math.sin(Y)).toArray()})});for(let B=1;B<U.length;B++){const L=U[B-1],R=U[B];for(let se=0;se<10;se++)l.quad(L[se],L[(se+1)%10],R[(se+1)%10],R[se])}return E},d=r(28.33,1.875,1.015),m=p([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),d,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),w=[p([d,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of w)for(let P=0;P<7;P++){const A=S[Math.round((S.length-1)*(.13+.14*P))],k=new N((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);h(A,A.clone().add(k).addScaledVector(new N(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),k=r(P,A,.15),x=r(P,A,.35+n()*.09);f(k,x,.016,.011);for(let E=0;E<11;E++){const D=E*2.4+n()*.3,U=r(P+.105*Math.cos(D),A+.15*Math.sin(D),.43+n()*.21);h(k.clone().lerp(x,.35+.065*E),U)}}const b=new V0;b.setAttribute("position",new Vt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Vt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const g=new fa(b,t.leaves,u.length);u.forEach((S,P)=>{g.setMatrixAt(P,S),g.setColorAt(P,c[P])});const v=new ct(l.build(),t.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const S of[v,g])S.castShadow=S.receiveShadow=!0,e.add(S)}function Pc(e,t){const o=$e(2446),a=t(e.bark),s=t(dt({key:"e1-garden",params:{side:U0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=va(o,.65,(h,p,d,m,w)=>jt(a,h,p,d,m,w),(h,p,d,m,w,b,g)=>{const v=new N(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),S=h.clone().add(new N(Math.cos(p)*d,w-b,Math.sin(p)*d)),P=h.clone().lerp(S,.48);P.y+=b*.26,s.seed=g,s.quad(f0(h),f0(P.clone().add(v)),f0(S),f0(P.sub(v)))}),{pollardedTree:n,floweringShrub:l,lantern:u}=Sa.furtherNorthLawn,c=Xe(n.s,n.o,xt+1.78);jt(a,Xe(n.s,n.o,xt),c,.21,.16,9);for(let h=0;h<7;h++){const p=Xe(n.s+.48*Math.cos(h*2.4),n.o+.46*Math.sin(h*2.4),xt+2.25+o()*.44);jt(a,c,p,.11,.064,8),r.shrub(p,h,.42,.21)}r.shrub(Xe(l.s,l.o,xt),l.s,l.height,l.radius,1.2);for(const h of[-1,1])r.climber(Xe(104.2+h*.83,-4.35,xt),Xe(104.2+h*.76,-4.38,1.43),Xe(104.2+h*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);jt(i,Xe(u.s,u.o,xt),Xe(u.s,u.o,u.height+xt),.048,.033,10),jt(i,Xe(u.s,u.o,u.height+xt),Xe(u.s,u.o,u.height+xt+.08),.09,.2,8),jt(t(e.ceramicWhite),Xe(u.s,u.o,u.height+xt+.08),Xe(u.s,u.o,u.height+xt+.35),.15,.21,8),jt(i,Xe(u.s,u.o,u.height+xt+.35),Xe(u.s,u.o,u.height+xt+.55),.26,.017,8);const f=t(e.timberGreen);for(const h of Sa.candelabraCacti.items){const p=Xe(h.s,h.o,.88);jt(a,Xe(h.s,h.o,-.36),p,h.trunkRadius,h.trunkRadius*.68,9);for(let d=0;d<22;d++){const m=d*2.4,w=(.12+.32*o())*h.spread,b=h.s+Math.cos(m)*w,g=h.o+Math.sin(m)*w*.68,v=Xe(b,g,1.5+o()*.61),S=Xe(b,g,h.height-.9*o());jt(f,p,v,.105,.086,6),jt(f,v,S,.091,.045,6);const P=Xe(b+.19*Math.cos(m),g+.19*Math.sin(m),v.y+.35);jt(f,v,P,.071,.056,6),jt(f,P,Xe(b+.19*Math.cos(m),g+.19*Math.sin(m),S.y-.26),.055,.027,6)}}return r}const Ac=()=>dt({key:"e1-clay",surface:a1+`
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
}`});function Ec(e,t){const o=new G0;o.name="E1";const a=new Map;function s(d){return a.has(d)||a.set(d,new rt),a.get(d)}function r(d,m,w){const[b,g]=M0(d,m);return[b,w,g]}function n(d,m,w,b,g,v,S,P=S){j0(s(d),[r(m,b,S),r(m,g,S),r(w,g,P),r(w,b,P)],0,v)}const l=s(t),u=[[ss,0],[ss+.5,-.012],[90.8,-.012],[93.1,xt-.014],[128,xt-.014],[130,0]];for(let d=1;d<u.length;d++){const[m,w]=u[d-1],[b,g]=u[d];l.quad(r(m,-6,0),r(m,-5,w),r(b,-5,g),r(b,-6,0)),l.quad(r(m,-5,w),r(m,2,w),r(b,2,g),r(b,-5,g)),l.quad(r(m,2,w),r(m,3,0),r(b,3,0),r(b,2,g))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Ac();n(c,ss,xs,-.95,.95,-.4,0),n(c,xs,Ps,bs,.95,-.4,0,xt);for(const[d,m]of[xs,_o[1],_o[0]].entries()){const w=[_o[1],_o[0],Ps][d],b=Qo((m+w)/2,-.4);n(e.stucco,m,w,-.95,bs,-.4,b-.032);const g=d===2?w:w-.085;n(c,m,g,-.95,bs,b-.032,b),g<w&&n(e.junctionStone,g,w,-.95,bs,b-.032,b)}n(c,Ps,96.6,-.95,.95,-.4,xt),n(c,94.6,96.6,-2,-.95,-.4,xt),n(c,96.6,128,-.95,.95,-.4,xt),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,xt);const i=Pn.gardenWall;n(e.stucco,...Zo(i.s),-4.76,-4.54,-.4,xt+i.heightStart,xt+i.heightEnd),n(e.stucco,...Zo(i.s),-4.23,-4.07,-.4,xt+.15,xt+.38),n(e.stucco,ss,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Qo(93,.6));for(const d of[83.5,90]){n(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)n(e.timber,d-.45+m*.114,d-.344+m*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const m=i.door.s-.575+d*.048,w=b=>Math.sqrt(Math.max(0,b*b-(m+.024-i.door.s)**2));n(e.painted,m,m+.048,-4.55,-4.46,xt,xt+1.58+w(.58)),Math.abs(m+.024-i.door.s)<.46&&n(e.timberDark,m,m+.047,-4.47,-4.44,xt,xt+1.49+w(.46))}const f=Pc(e,s);for(const d of Ja.planters){const[m,w]=d.s;if(m<71||w>xn)continue;const[b,g]=[...d.o].sort((P,A)=>P-A),v=P=>Math.max(Qo(P,b),Qo(P,g),Qo(P,.5))+d.height,S=[m,xs,..._o.slice().reverse(),w].filter(P=>P>=m&&P<=w);for(let P=1;P<S.length;P++){const A=S[P-1],k=S[P];n(e.painted,A,k,b,g,-.4,v(A),v(k));const x=Math.min(.055,(g-b)*.2);n(e.soil,A+.025,k-.025,b+x,g-x,-.38,v(A)+.006,v(k)+.006);const E=d.height>.3||d.id==="cervantes-alberto-corner-bed";E&&d.coping!=="brick"&&n(e.foliageCore,A+.008,k-.008,b+.074,g-.074,Math.min(v(A),v(k)),v(A)+.89,v(k)+.89);const D=Math.ceil((k-A)/.5);for(let U=0;U<D;U++){const B=(U+.5)/D,L=A+(k-A)*B,R=Xe(L,(b+g)/2,v(A)*(1-B)+v(k)*B);f.shrub(R,L,d.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(g-b)*.4),E?0:1.25)}}d.coping==="brick"&&n(e.terracotta,m,w,b-.015,b+.135,v(m),v(m)+.038)}const h=Pn.seatPillar;n(e.stucco,...Zo(h.s),-1.8,-.95,-.4,xt+h.seatHeight),n(e.stucco,...Zo(h.s),-1.8,-1.37,xt+h.seatHeight,xt+h.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,xt+h.pillarHeight,xt+h.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,xt+.54,xt+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,xt+.57,xt+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,xt+1.15,xt+1.36);const p=Pn.brickSteps;for(let d=0;d<p.risers;d++){const m=-.95-d*.28,w=xt+p.totalRise*(d+1)/p.risers;n(e.painted,...Zo(p.s),m-.28,m,-.4,w-.036);for(let b=0;b<6;b++){const g=p.s[0]+b*.126;n(e.terracotta,g,g+.124,m-.28,m+.015,w-.036,w)}}n(e.terracotta,...Zo(p.s),-2.18,-1.79,-.4,xt+p.totalRise);for(const[d,m]of a){const w=new ct(m.build(),d);w.receiveShadow=!0,w.castShadow=d!==t,w.name="E1-"+d.name,o.add(w)}return o}function Zo(e){return[e[0],e[1]]}function Dc({x0:e,x1:t,z0:o,z1:a}){const s=new yo([[e,-a],[e,-o],[t,-o],[t,-a]].map(([r,n])=>new o0(r,n)));return s.holes.push(new nr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[l,u]=M0(r,n);return new o0(l,-u)}))),new ar(s).rotateX(-Math.PI/2)}function Tc(e){const t=new G0;t.name="D2";const o=dt({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(g){return a.has(g)||a.set(g,new rt),a.get(g)}function r(g,v,S=bo(g)){const[P,A]=Vo(g,v);return[P,S,A]}const n=[[-70,2],[-2,2],[...xo(...M0(2,-1.03))],[...xo(...M0(2,1.03))],[2,6.49],[44,6.49],[...xo(...Q0(0,-1))],[...xo(...Q0(0,1))],[...xo(...Q0(0,3.6))],[51,2],[105,2]];for(let g=1;g<n.length;g++){const[v,S]=n[g-1],[P,A]=n[g];s(o).quadUV(r(v,-2.4),r(P,-2.4),r(P,A),r(v,S),[v,-2.4],[P,-2.4],[P,A],[v,S]),s(e.stucco).quad(r(v,S),r(P,A),r(P,A,0),r(v,S,0))}function l(g,v,S,P,A,k,x){const[E,D]=Vo((v+S)/2,(P+A)/2);s(g).obox(E,D,nn.ax,nn.az,S-v,A-P,k,x)}for(let g=-70;g<105;g++){const v=bo(g);l(e.painted,g,g+1,-2.46,-2.19,0,v+.12),l(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),l(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const u=$e(2269),c=new fa(new go(1,1),e.foliageCore,352),i=new rr;for(let g=0;g<16;g++){const v=-64+g*11+u()*3,S=6+u()*5;l(e.bark,v-.17,v+.17,-5.78,-5.44,0,S);for(let P=0;P<22;P++){const A=P*2.4,[k,x]=Vo(v+Math.min(2.4,P*.23)*Math.sin(A),-5.6+Math.min(2.4,P*.23)*Math.cos(A));i.position.set(k,S-1.6+u()*3.6,x),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),A,.33*u()),i.updateMatrix(),c.setMatrixAt(g*22+P,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(r(g,-35,-.12),r(v,-35,-.12),r(v,48,-.12),r(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(r(g,2),r(v,2),r(v,6.5),r(g,6.5));for(const g of[-69,103])l(e.lawn,g-1,g+1,2,14,0,.78),l(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=bo(g);if(l(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const S=P=>bo(P)-.23*Gs((35.5-P)/16,0,1);j0(s(e.lawn),[r(g,6.58,v+.04),r(g+1,6.58,bo(g+1)+.04),r(g+1,9.1,S(g+1)),r(g,9.1,S(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=xo(g,v),P=6.78,A=bo(S);l(e.stucco,S-.14,S+.14,P-.14,P+.14,A-.04,A+.052);const k=(x,E,D,U)=>l(x,S-E,S+E,P-E,P+E,A+D,A+U);k(e.ironBlack,.1,0,.29),k(e.ironBlack,.049,.27,2.65),k(e.ironBlack,.17,2.65,2.72),k(e.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const E of[-.14,.14])l(e.ironBlack,S+x-.013,S+x+.013,P+E-.013,P+E+.013,A+2.72,A+3.09);k(e.ironBlack,.2,3.09,3.15),k(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(E,D,U)=>{const[B,L]=M0(E,D*g);return[B,U,L]},S=g<0?-2:2,P=v(2,1.08,.87),A=v(6.4,1.1,.94),k=r(S,6.49,.89),x=r(S,2,.87);if(g>0){const E=v(6.4,2.22,.938);j0(s(e.lawn),[P,k,E,A],0,0)}else j0(s(e.lawn),[x,P,A,k],0,0)}const[f,h]=ho,p=s(z1());function d(g,v,S=h1(g,v)){const[P,A]=Q0(g,v);return[P,S,A]}const m=s(e.painted),w=s(P1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<b.length;g++){const v=b[g-1],S=b[g],P=an(v),A=an(S);if(p.quadUV(d(P,v),d(A,S),d(h,S),d(h,v),[P,v],[A,S],[h,S],[h,v]),S<=3.6){const k=(x,E)=>d(x,E,.88-.001*x);w.quad(k(us,v),k(us,S),k(A,S),g===1?k(A,S):k(P,v))}for(const[k,x]of[[P-.1,A-.1],[h,h]]){const E=(D,U)=>d(D,U,.93);m.quad(E(k,v),E(x,S),E(x+.1,S),E(k+.1,v)),m.quad(d(k,v,0),d(x,S,0),E(x,S),E(k,v)),m.quad(E(k+.1,v),E(x+.1,S),d(x+.1,S,0),d(k+.1,v,0)),g===1&&m.quad(d(k,v,0),E(k,v),E(k+.1,v),d(k+.1,v,0)),g===b.length-1&&m.quad(E(x,S),d(x,S,0),d(x+.1,S,0),E(x+.1,S))}}j0(s(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),j0(s(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(f-.1,5.3,.83),d(f-.1,3.6,.83)],0,0),s(e.stucco).quad(d(f,5.3),d(f,5.3,0),d(h,5.3,0),d(h,5.3)),w.quad(d(0,3.6,.88),d(0,3.6,0),d(f-.1,3.6,0),d(f-.1,3.6,.88)),w.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[g,v]of a){const S=new ct(v.build(),g);S.name="D2-"+g.name,S.receiveShadow=!0,S.castShadow=g!==o&&v!==p,t.add(S)}return t}function qc(e,t,o,a){const s=e.outline,r=s.length;function n(g,v){return s.map(([S,P],A)=>{const k=s[(A+r-1)%r],x=s[(A+1)%r],[E,D]=io(S-g*Math.sign(x[1]-k[1]),P+g*Math.sign(x[0]-k[0]));return[E,v,D]})}const l=e.height,u=e.wall,c=l-.052,i=n(.012,0),f=n(.012,l-.04),h=n(0,l-.04),p=n(0,l),d=n(u,l),m=n(u,c);function w(g,v,S){for(let P=0;P<r;P++){const A=(P+1)%r;g.quad(v[P],S[P],S[A],v[A])}}w(t,i,f),w(o,f,h),w(o,h,p),w(o,p,d),w(t,d,m);function b(g,v,S){const P=v.map(A=>g.vertex(A,[0,S,0],A[0],A[2]));for(const[A,k,x]of mn.triangulateShape(v.map(([E,,D])=>new o0(E,D)),[]))g.tri(P[A],P[S>0?x:k],P[S>0?k:x])}return b(a,m,1),b(t,i,-1),c}function Cc(e,t,o,a){const{width:s,bottom:r,height:n,projection:l,bars:u,mid:c,frame:i}=e;function f(m,w,b,g,v,S,P){const A=(k,x)=>{const[E,D]=H(i,c+k,-x);return[E,P,D]};j0(m,[A(w,v),A(w,g),A(b,g),A(b,v)],P-S)}const h=s/2,p=l,d=r+n;f(a,-h-.07,h+.07,0,p+.035,r-.055,r),f(t,-h,h,0,.038,r,d);for(const m of[-h,0,h])f(t,m-.025,m+.025,.038,.073,r,d);for(let m=r+.045;m<d-.05;m+=.088)for(const w of[-1,1]){const b=w*h/2;f(t,b-h/2+.028,b+h/2-.028,.038,.06,m,m+.078)}for(let m=0;m<u;m++){const w=-h+m*s/(u-1);f(o,w-.012,w+.012,p-.012,p+.012,r,d)}for(const m of[-1,1]){const w=m*h;f(o,w-.012,w+.012,p/2-.012,p/2+.012,r,d);for(const b of[r+.04,r+.48,d-.1])f(o,w-.016,w+.016,.065,p-.012,b,b+.03)}for(const m of[r+.04,r+.48,d-.1])f(o,-h-.025,h+.025,p+.012,p+.04,m,m+.03)}function Ic(e,t){const o=new G0;o.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new rt),a.get(i)}const r=new rt,n=s("bark");function l(i,f,h,p,d,m,w){const b=new N(Math.cos(f),0,Math.sin(f)),g=new N(-b.z,0,b.x);r.seed=w;const v=(S,P)=>f0(i.clone().addScaledVector(b,h*S).addScaledVector(g,p*P).add(new N(0,d*S-m*S*S-.26*p*Math.abs(P),0)));for(const S of[-1,1])r.quad(v(0,0),v(.48,0),v(.48,S),v(0,S*.03)),r.quad(v(.48,0),v(1,0),v(1,S*.035),v(.48,S))}for(const i of Dr){const f=qc(i,s("stucco"),s("coping"),s("soilMound")),h=i.planting;for(let p=0,d=h.along[0];d<=h.along[1]+1e-6;d+=h.spacing,p++){const m=$e(To(i.id+"-"+p)),[w,b]=io(d,h.across),g=new N(w,f-.009,b);if(h.kind==="mixed"&&p%2)for(let v=0;v<30;v++)l(g,v*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const v=va(m,t,(P,A,k,x,E)=>jt(n,P,A,k,x,E),l),S=h.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);v.shrub(g,m()*6.28,h.scale*h.heightScale*(.93+.16*m()),S)}}}for(const i of c1)Cc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=dt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=U0;function c(i,f,h){const p=new ct(f.build(),h);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,o.add(p)}c("leaves",r,u);for(const[i,f]of a)c(i,f,e[i]);return o.userData.dispose=()=>{o.removeFromParent();for(const i of o.children)i instanceof ct&&i.geometry.dispose();u.dispose()},o}const oa=.026,q1=46,ko=q1*oa/2;function Gc(e,t){const o=document.createElement("canvas");o.width=1536,o.height=192;const a=o.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new vn(o);s.colorSpace=ua;const r=hn(s,new Ne(.95,.94,.89),"W1-letters"),n=[],l=[],u=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}a.fillText(p,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...f0(Xe(c+(.5-m)*.079,.968,2.063+(w-.5)*.167))),l.push((i+m)*116/1536,w);const d=i*4;u.push(d,d+2,d+1,d+2,d+3,d+1),c-=.085,i++}const f=new V0;f.setAttribute("position",new Vt(n,3)),f.setAttribute("uv",new Vt(l,2)),f.setAttribute("aSeed",new Vt(new Array(n.length/3).fill(0),1)),f.setIndex(u),f.computeVertexNormals(),r.side=U0;const h=new ct(f,r);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function Rc(e,t,o,a){const s=o("ironBlack"),r=o("ironGreen");function n(c,i,f,h){const p=h/2;t("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,f,f+h*1.32);for(const m of[-1,1])for(const w of[-1,1]){const b=Xe(c+m*p*.78,i+w*p*.78,f),g=Xe(c+m*p,i+w*p,f+h*1.35);jt(s,b,g,.01),jt(s,g,Xe(c,i,f+h*1.87),.018)}t("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,f-.014,f+.014),t("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,f+h*1.31,f+h*1.36);const d=(m,w,b)=>f0(Xe(c+(m===0||m===3?-w:w),i+(m<2?-w:w),f+h*b));for(let m=0;m<4;m++){const w=(m+1)%4;s.quad(d(w,p*1.15,1.36),d(m,p*1.15,1.36),d(m,.018,1.86),d(w,.018,1.86))}jt(s,Xe(c,i,f+h*1.72),Xe(c,i,f+h*2.07),.035,.012)}function l(c,i,f,h,p){const d=c-f/2,m=c+f/2;t("painted",d-.055,m+.055,i-.19,i+.08,h-.19,h),t("terracotta",d-.05,m+.05,i-.205,i+.12,h,h+.032),t("painted",d-.07,m+.07,i-.18,i+.08,p,p+.085),t("painted",d-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const w=Math.round(f/.109);for(let b=0;b<=w;b++){const g=d+b*f/w;t("ironGreen",g-.009,g+.009,i-.169,i-.15,h+.03,p)}for(const b of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){t("ironGreen",d-.012,m+.012,i-.178,i-.153,b,b+.021);for(const g of[d,m])t("ironGreen",g-.011,g+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:c,face:i,width:f,sill:h,head:p},d)=>{if(d)for(const w of[-1,1]){const b=c+w*f*.25;t("timberBench",b-f*.245,b+f*.245,i+.077,i+.122,h,p);for(const g of[-1,1]){const v=b+g*(f*.25-.032);t("timberDark",v-.029,v+.029,i+.047,i+.079,h,p)}for(let g=h+.09;g<p-.05;g+=.055)t("timberDark",b-f*.25+.061,b+f*.25-.061,i+.064,i+.08,g,g+.043)}if(!d){t("timberBench",c-.405,c+.405,i+.092,i+.122,h,p),t("timber",c-.322,c+.322,i+.07,i+.092,h+.092,p-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,h+.123,p-.128);for(const b of[-1,1]){const g=c+b*.37;t("timberDark",g-.036,g+.036,i+.035,i+.1,h,p)}for(let b=0;b<48;b++){const g=c-.48+b*.02;t("painted",g,g+.02,i-.064,i+.014,h-.15-.045*Math.sin(Math.PI*(b%12)/12),h)}t("terracotta",c-.5,c+.5,i-.052,i+.119,h-.044,h+.011);for(const b of[-1,1]){const g=c+b*(f/2+.055);t("painted",g-.055,g+.055,i-.047,i+.02,h-.14,p+.043)}const w=[[c-ko,p]];for(let b=0;b<q1;b++){const g=b*oa-ko,v=c+((b+1)*oa-ko),S=2.59+.122*Math.cos(5.1*g);w.push([c+g,S],[v,S]),t("painted",c+g,v,.804,1.32,S-.006,S+.065),t("coping",c+g,v,.846,.99,S-.043,S-.005)}w.push([c+ko,p]),ea(o("stucco"),Fo,.985,1.26,w);return}t("stucco",c-f/2,c+f/2,i,i+.047,h,h+.49),t("stucco",c-f/2,c+f/2,i,i+.047,p-.23,p),t("terracotta",c-f/2,c+f/2,i-.02,i+.06,h+.49,h+.515),t("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,h-.19),t("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),l(c,i,f,h,p),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),l(c,i,.96,4.18,5.54);const m=c+.99;t("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),jt(s,Xe(m,i,2.56),Xe(m,i-.45,2.56),.017);for(let w=0;w<22;w++){const b=g=>Xe(m,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));jt(s,b(w*.237),b((w+1)*.237),.008)}for(const w of[.093,.303]){const b=g=>Xe(m,i-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)jt(s,b(.3*g),b(.3*(g+1)),.006)}n(m,i-.44,2.565,.225)}),Gc(e,t);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,f-.032,f,3.52,3.6),t("stucco",c,i,f-.12,1.93,6.23,6.36),t("coping",c,i,f-.19,f-.12,6.29,6.36);const h=Math.ceil((i-c)/.166);for(let p=0;p<h;p++){const d=c+(p+.5)*(i-c)/h;jt(o("roof"),Xe(d,f-.2,6.39),Xe(d,1.95,6.54),.083,.071,10)}}jt(o("painted"),Xe(19.63,1.046,.59),Xe(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),jt(r,Xe(19.63,1.046,c),Xe(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,f),t("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),jt(r,Xe(9.58,-1.88,1.05),Xe(9.58,-1.88,3.58),.057,.034,10),jt(r,Xe(9.58,-1.88,1.05),Xe(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(c,i,f,h,p,d){const m=(g,v)=>f0(Xe(g,v,os(g)+d)),w=[m(i,h),m(i,p),m(f,p),m(f,h)];o(c).quad(w[0],w[1],w[2],w[3]);const b=d<=.005?d+.001:d-.0049;for(let g=0;g<4;g++){const v=w[g],S=w[(g+1)%4];o(c).quad([v[0],v[1]-b,v[2]],[S[0],S[1]-b,S[2]],S,v)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)u("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-h/2,d=i+h/2,m=c-f/2,w=c+f/2;if(u("ironBlack",m,w,p,d,.003),u(c<15?"coping":"ironGreen",m+.012,w-.012,p+.012,d-.012,.005),c>15){for(let b=p+.025;b<d-.018;b+=.016)u("ironBlack",m+.018,w-.018,b,b+.005,.0065);if(c<29)for(let b=m+.025;b<w-.018;b+=.022)u("ironBlack",b,b+.004,p+.018,d-.018,.0075);for(const b of[-.019,.019])u("ironBlack",c-.01,c+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const $a=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function _c(e,t){const o=new G0;o.name="W1";const a=new Map;function s(d){return a.has(d)||a.set(d,new rt),a.get(d)}const r=(d,m,w)=>{const[b,g]=d===wn?da(m):M0(d,m);return[b,w,g]},n=(d,m,w,b,g,v,S)=>{if(d==="coping"){j0(s(d),[r(m,b,S),r(m,g,S),r(w,g,S),r(w,b,S)],S-v);return}const[P,A]=M0((m+w)/2,(b+g)/2);v>0&&s(d).quad(r(m,b,v),r(w,b,v),r(w,g,v),r(m,g,v)),s(d).obox(P,A,Fo.ax,Fo.az,w-m,g-b,v,S)};function l(d,m,w,b=!0){const g=new ct(m.build(),w);g.name=d,g.receiveShadow=!0,g.castShadow=b,o.add(g)}const u=new rt;for(let d=1;d<is.length;d++){const[m,w]=is[d-1],[b,g]=is[d],v=d===4?1.12:1.03;u.quad(r(m,-v,w),r(m,v,w),r(b,v,g),r(b,-v,g));for(const S of[-1,1]){if(S<0&&m===10.1)continue;const P=v*S,A=[r(m,P,0),r(b,P,0),r(b,P,g),r(m,P,w)];S<0&&A.reverse(),s("stucco").quad(A[0],A[1],A[2],A[3])}}const c=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(d,m,w,b){c.quad(r(d,m,0),r(d,w,0),r(d,w,b),r(d,m,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),l("W1-paving",u,t,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const m=d<0?-1.08:.99,w=m+.09,b=s("painted"),g=os(2)+.023,v=os(6.4)+.023;b.quad(r(2,m,g),r(2,w,g),r(6.4,w,v),r(6.4,m,v));for(const[S,P,A]of[[2,6.4,w],[6.4,2,m]])b.quad(r(S,A,0),r(P,A,0),r(P,A,os(P)+.023),r(S,A,os(S)+.023));b.quad(r(2,m,0),r(2,w,0),r(2,w,g),r(2,m,g)),b.quad(r(6.4,w,0),r(6.4,m,0),r(6.4,m,v),r(6.4,w,v))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(d,m,w,b)=>({left:M0(d,m),right:M0(d,w),base:0,top:b});ja(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),ja(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(d,m,w,b){const{s:g,face:v,width:S,sill:P,head:A}=$a[d],k=g-S/2,x=g+S/2,E=d===0?1.26:1.91;d===0?ea(s("stucco"),Fo,v,E,[[m,0],[w,0],[w,b],[g+ko,b],[g+ko,A],[x,A],[x,P],[k,P],[k,A],[g-ko,A],[g-ko,b],[m,b]]):ea(s("stucco"),Fo,v,E,[[m,0],[w,0],[w,b],[m,b]],[[[k,P],[x,P],[x,A],[k,A]]]),n("timberDark",k,x,v+.12,v+.18,P,A),d&&n("painted",m,w,v-.05,v,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new ct(new q0(.48,1.05,So.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(So.x,So.soil/2,So.z),p.receiveShadow=!0,o.add(p),Rc(o,n,s,$a),o.userData.dispose=()=>{o.removeFromParent(),o.traverse(d=>{var m;d instanceof ct&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((m=d.material.map)==null||m.dispose(),d.material.dispose()))})};for(const[d,m]of a)l("W1-"+d,m,e[d]);return o}const Co=.051;function Wc(e){const t=new G0;t.name="Eva-steps",t.position.set(I0.ox,0,I0.oz),t.rotation.y=Math.atan2(-I0.az,I0.ax);const o=new rt,a=new rt,[s,r]=yt.across;yt.risers.forEach((u,c)=>{const i=yt.risers[c+1]??yt.end,f=.5*(c+1)/yt.risers.length,h=f-Co;o.box(u,0,s,i,h,r),a.box(u,h,s,u+Co,f,r),a.quad([u+Co,h,s],[u+Co,f,s],[i,f,s],[i,h,s]),a.quad([i,h,r],[i,f,r],[u+Co,f,r],[u+Co,h,r]),a.quad([i,h,s],[i,f,s],[i,f,r],[i,h,r])});function n(u,c,i){const f=(m,w)=>o.vertex([m,w,u],[0,0,i],m,w),h=f(0,0),p=f(c,0),d=f(c,.5*c/yt.end);o.tri(h,i>0?p:d,i>0?d:p)}n(-.64,yt.end,-1),n(s,yt.risers[0],1);for(const[u,c]of[[-1.05,-.64],[r,1.05]])o.quad([yt.end,0,u],[yt.end,0,c],[yt.end,.5,c],[yt.end,.5,u]);const l=dt({key:"eva-stone",surface:`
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
}`});for(const u of[new ct(o.build(),e.painted),new ct(a.build(),l)])u.name=u.material===l?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,t.add(u);return t}const fn=$n.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Lc="elena-south-lawn-west-wall",Io=(e,t)=>Gt(e,[t[0]-e[0],t[1]-e[1]]),tn=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function vo(e){return(t,o,a,s,r,n,l)=>{const[u,c]=H(e,(o+a)/2,(s+r)/2);t.obox(u,c,e.ax,e.az,Math.abs(a-o),Math.abs(r-s),n,l)}}function jn(e,t,o,a){for(let s=1;s<t.length;s++){const r=t[s-1],n=t[s];vo(Io(r,n))(e,-.012,tn(r,n)+.012,-o/2,o/2,0,a)}}function Fn(e,t,o,a,s=!1,r=!1,n){const l=o/2,u=Math.min(.02,l*.68),c=t.map(([p,d])=>new o0(p,d)),i=[],f=(p,d,m=0)=>{const w=[];n!==void 0&&(m=Math.max(m,n-a));const b=(g,v,S,P)=>w.push(e.vertex([p.x-d.y*g,v>0?v+m:0,p.y+d.x*g],[-d.y*S,P,d.x*S],g,v));b(-l,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const S=(g<0?v:5-v)*Math.PI/10;b(g*(l-u+u*Math.cos(S)),a-u+u*Math.sin(S),g*Math.cos(S),Math.sin(S))}b(l,0,1,0),i.push(w)},h=c.length;c.forEach((p,d)=>{const m=p.clone().sub(c[(d+h-1)%h]).normalize(),w=c[(d+1)%h].clone().sub(p).normalize();if(!s&&(d===0||d===h-1)){if(f(p,d===0?w:m,r&&d===0?mt:0),r&&d===0){const P=et(At,p.x,p.y)[0],A=w.x*At.ax+w.y*At.az;f(p.clone().addScaledVector(w,(v0-P)/A),w,mt)}return}const b=Math.atan2(m.cross(w),m.dot(w));if(Math.abs(b)<.001){f(p,w);return}const g=l+.006,v=p.clone().addScaledVector(m,-g*Math.tan(Math.abs(b)/2)),S=v.clone().addScaledVector(new o0(-m.y,m.x),Math.sign(b)*g);for(let P=0;P<=10;P++){const A=b*P/10,k=v.clone().rotateAround(S,A),x=r&&d===1?mt*et(At,k.x,k.y)[0]/v0:0;f(k,new o0(Math.cos(m.angle()+A),Math.sin(m.angle()+A)),x)}}),s&&i.push(i[0]);for(let p=1;p<i.length;p++){const d=i[p-1],m=i[p];for(let w=1;w<d.length;w++)e.tri(d[w-1],d[w],m[w]),e.tri(d[w-1],m[w],m[w-1])}if(!s)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const d=p.map(b=>e.pos.slice(b*3,b*3+3)),m=new N().subVectors(new N(...d[1]),new N(...d[0])).cross(new N().subVectors(new N(...d[d.length-1]),new N(...d[0]))).normalize(),w=d.map(b=>e.vertex(b,[m.x,m.y,m.z],0,b[1]));for(let b=2;b<w.length;b++)e.tri(w[0],w[b-1],w[b])}}function jc(e){const{s:t,o}=Mo.lamp,a=(r,n)=>H(m0,t+r,o+n),s=(r,n,l=16,u=[0,0])=>{const c=n.map(([f,h])=>Array.from({length:l},(p,d)=>{const m=.081+(f-2.802)*.045/.333,w=(d+.5)*2*Math.PI/l,b=l===4?Math.SQRT2:1,[g,v]=a(h*b*Math.cos(w)+u[0]*m,h*b*Math.sin(w)+u[1]*m);return[g,f,v]})),i=(f,h)=>r.horizontal(c[f].map(([p,,d])=>[p,d]),n[f][0],h);i(0,!1);for(let f=1;f<c.length;f++)for(let h=0;h<l;h++){const p=(h+1)%l;r.quad(c[f-1][h],c[f][h],c[f][p],c[f-1][p])}i(c.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Fc(e,t,o,a,s){const r=new rt;for(const Re of fn)r.horizontal(Re,.098);const n=new ct(r.build(),t.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,o.add(n);const l=new rt;for(const Re of $n.borders){const wt=Re.id==="cervantes-elena-lawn-1-curb",Mt=wt?[fn[0][3],...Re.points]:Re.points;Fn(l,Mt,.106,.145,!1,wt)}const u=$n.regions.find(Re=>Re.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const Re of fs.planters)Fn(l,Re.ring,Re.wall,Re.height,!0);const c=Gt(Zt.origin,Zt.along),i=Zt.steps[0],[f,h]=et(At,...H(c,i.width/2+.07,i.back)),p=.235,d=(Zt.bed.height-p)*v0/mt;Fn(l,[[5.02,.85],[d,.85],[f,.85],[f,h]].map(([Re,wt])=>H(At,Re,wt)),.14,p,!1,!0,Zt.bed.height);const w=new ct(l.build(),t.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,o.add(w);const b=(Re,wt,Mt,l0,ut)=>{const $t=vo(Re),i0=wt-Mt/2,Qt=wt+Mt/2,vt=Math.sign(ut);for(let lt=0;lt<10;lt++){const C=i0+Mt*lt/10;$t(e.timberDark,C,C+Mt/10-.004,ut,ut+vt*.033,.07,l0)}for(const lt of[i0-.09,Qt])$t(e.painted,lt,lt+.09,ut,ut+vt*.085,0,l0+.12);$t(e.painted,i0-.1,Qt+.1,ut,ut+vt*.12,l0,l0+.12),$t(e.terra,i0-.04,Qt+.04,ut,ut+vt*.2,0,.1),$t(e.ironB,Qt-.17,Qt-.08,ut+vt*.03,ut+vt*.094,1,1.046)};for(const Re of sn.walls.filter(wt=>wt.id.startsWith("elena-south-")))for(let wt=1;wt<Re.points.length;wt++){const Mt=Re.points[wt-1],l0=Re.points[wt],ut=Io(Mt,l0),$t=tn(Mt,l0),i0=Re.thickness/2,Qt=vo(ut);Qt(e.painted,0,$t,-i0,i0,0,Re.height),Qt(e.painted,-.025,$t+.025,-i0-.03,i0+.03,Re.height,Re.height+.065);for(const vt of Re.doors){const[lt]=et(ut,vt.at[0],vt.at[1]);lt>0&&lt<$t&&b(ut,lt,vt.width,vt.height,-i0)}for(const vt of Mo.climbers.filter(lt=>lt.wall===Re.id&&lt.segment===wt-1)){const lt=vt.side==="west"?1:-1;s.push({p:H(ut,vt.from,lt*i0),q:H(ut,vt.to,lt*i0),n:[lt*ut.cx,lt*ut.cz],top:vt.height+.24,base:vt.height*.46})}if(Re.id===Lc&&wt===1){const vt=Mo.sign;[...vt.plaques].reverse().forEach((lt,C)=>{const[X,te]=H(ut,vt.from+vt.plaqueWidth/2+C*(vt.plaqueWidth+vt.gap),-i0);a.push({x:X,z:te,y:vt.y,nx:-ut.cx,nz:-ut.cz,text:lt,w:vt.plaqueWidth,h:vt.plaqueHeight,darkTiles:!0})})}}for(const Re of Mo.facade){const wt=vo(Io(Re.face[0],Re.face[1]));for(const Mt of Re.boxes)wt(e.painted,Mt.along[0],Mt.along[1],-Mt.out[1],-Mt.out[0],Mt.y[0],Mt.y[1])}const g=fs.planters.find(Re=>Re.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),jc(e);const{wall:v,pergola:S,steps:P}=H0,[A,k]=v.points,x=Io(A,k);jn(e.painted,v.points,v.thickness,v.height),jn(e.painted,v.points,v.thickness+.05,.14),b(x,v.door.along,v.door.width,v.door.height,v.thickness/2);const[E,D]=S.points,U=Io(E,D),B=tn(E,D),L=vo(U),R=S.depth/2,se=S.width/2;for(const Re of[0,B])L(e.ironG,Re-se/2,Re+se/2,-.05,.05,0,S.height),L(e.ironG,Re-se,Re+se,-.08,.08,0,.18),L(e.painted,Re-se,Re+se,-R,R,S.height-.1,S.height+.04);const ce=new yo;ce.moveTo(-.1,0),ce.quadraticCurveTo(B/2,.36,B+.1,0),ce.lineTo(B+.1,.13),ce.quadraticCurveTo(B/2,.49,-.1,.13),ce.closePath();const ne=new Go(ce,{depth:.094,bevelEnabled:!1,curveSegments:24});ne.rotateY(-Math.atan2(U.az,U.ax));for(const Re of[-R,0,R-.094]){const wt=new ct(ne,t.painted),[Mt,l0]=H(U,0,Re);wt.position.set(Mt,S.height,l0),wt.castShadow=wt.receiveShadow=!0,o.add(wt)}for(let Re=0;Re<=12;Re++){const wt=Re/12,Mt=S.height+.105+.18*(1-(2*wt-1)**2);L(e.timberDark,wt*B-.022,wt*B+.022,-R-.06,R+.06,Mt,Mt+.05)}const G=ts.planter,$=sa;jn(e.painted,[...$,$[0]],G.wall,G.height),e.coir.horizontal($,G.height-.025);const Y=vo(_s);Y(e.painted,0,P.risers[0],-.41,.41,-.04,.005),P.risers.forEach((Re,wt)=>{const Mt=P.risers[wt+1]??P.end,l0=ao*(wt+1)/P.count;Y(e.painted,Re,Mt,-.41,.41,0,l0),Y(e.terra,Re+.065,Mt,-.39,.39,l0,l0+.004)});const J=vo(I0),Te=so.gatewayAlong,Ue=so.opening/2,at=.51+so.height;for(const Re of[-1,1]){J(e.painted,Te-.15,Te+.15,Re*Ue,Re*(Ue+so.pierWidth),0,at);for(let wt=0;wt<=9;wt++){const Mt=Te-.95+wt*.09;J(e.ironG,Mt-.01,Mt+.01,Re*.816,Re*.842,.54,at-.08)}for(const wt of[.54,.73,1.52,at-.3,at-.1])J(e.ironG,Te-.97,Te-.12,Re*.807,Re*.85,wt,wt+.03)}J(e.painted,Te-.15,Te+.15,-Ue-so.pierWidth,Ue+so.pierWidth,at,at+so.headHeight),J(e.painted,Te-.2,Te+.2,-Ue-.33,Ue+.33,at+so.headHeight,at+so.headHeight+.07);const bt=ts.gateway,[Et,Ut]=bt.points,_t=Io(Et,Ut),St=vo(_t),Dt=Io(ts.lane.from,ts.lane.to),Rt=-et(Dt,...Et)[1]/(_t.ax*Dt.cx+_t.az*Dt.cz),[s0,Jt]=bt.opening.map(Re=>Rt+Re),kt=bt.pier;St(e.painted,0,s0,-.125,.125,0,bt.height),St(e.painted,Jt,tn(Et,Ut),-.125,.125,0,bt.height);for(const Re of[s0-kt.width,Jt])St(e.painted,Re,Re+kt.width,-.37/2,kt.depth/2,0,kt.height);St(e.painted,s0,Jt,-.125,.125,bt.height,kt.height),St(e.painted,s0-.46,Jt+.46,-.23,.23,kt.height,kt.height+.1);for(let Re=0;Re<14;Re++)St(e.ironB,Jt-.042,Jt,.11+Re*.106,.126+Re*.106,.05,1.95);for(const Re of[.05,.88,1.92])St(e.ironB,Jt-.046,Jt,.11,1.51,Re,Re+.04)}const sa=[...ts.planter.ring,...H0.cap.ring.slice(1,-1).reverse()];function Nc(e){const t=Ye+.3,o=Ye+Cs+.12,a=Ho/2+.04;for(const{side:s,bays:r}of ds){const n=(l,u,c,i,f,h,p)=>{const[d,m]=H(Ce,(u+c)/2,s*(i+f)/2);l.obox(d,m,Ce.ax,Ce.az,c-u,f-i,h,p),h>0&&l.horizontal(Lt(Ce,u,c,s*i,s*f),h,!1)};for(const l of r)n(e.stucco,l-a-.005,l+a+.005,t-.005,o+.005,co-.005,5.8),n(e.stucco,l-a-.005,l+a+.005,o-.06,o+.005,0,co);n(e.stucco,.003,1.02,t-.005,Ye+1.005,co-.005,5.76),n(e.painted,-.32,.035,Ye-.115,t+.018,0,.74),n(e.painted,-.33,.048,Ye-.126,t+.028,.74,.776)}}class R0{constructor(t,o,a=!0){ye(this,"mats",[]);ye(this,"cols",[]);this.geo=t,this.mat=o,this.cast=a}add(t,o){this.mats.push(t.clone()),this.cols.push(o.clone())}build(t){if(!this.mats.length)return null;const o=new fa(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)o.setMatrixAt(a,this.mats[a]),o.setColorAt(a,this.cols[a]);return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=this.cast,o.receiveShadow=!0,o.name=t,o.computeBoundingSphere(),o}}function Os(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],o=[],a=[],s=[];for(const[l,u]of t)o.push(l,u,-Math.abs(l)*.35),a.push(l/e+.5,u),s.push(0,0,1);const r=[];for(let l=1;l<t.length-1;l++)r.push(0,l,l+1);const n=new V0;return n.setAttribute("position",new Vt(o,3)),n.setAttribute("normal",new Vt(s,3)),n.setAttribute("uv",new Vt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Nn(e=.16,t=.5){const o=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[l,u]of o)a.push(l,u,-Math.abs(l)*t-u*u*.12),s.push(l/e+.5,u);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const n=new V0;return n.setAttribute("position",new Vt(a,3)),n.setAttribute("uv",new Vt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Vn(e=3){const t=[],o=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,l=t.length/3,u=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,h=n+i*.55;u.push([Math.cos(h)*f,Math.sin(h)*f,.25+Math.abs(i)*.1])}for(const c of u)t.push(c[0],c[2],c[1]),o.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<u.length-1;c++)a.push(l,l+c,l+c+1)}const s=new V0;return s.setAttribute("position",new Vt(t,3)),s.setAttribute("uv",new Vt(o,2)),s.setIndex(a),s.computeVertexNormals(),s}function Vc(e=22,t=.75){const o=[],a=[],s=[],n=o.length/3;o.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<e;u++){const c=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),h=t*(.94+.06*Math.cos(8.4*u)),p=o.length/3,d=w=>-w*w*(.14+.04*Math.sin(4*u))*(.6+Math.abs(c)),m=4;for(let w=0;w<=m;w++){const b=w/m,g=b*h,v=[.003,.021,.018,.014,.004][w],S=i*g,P=.55+f*g,A=d(b)+Math.abs(i)*.05*b;o.push(S-f*v,P+i*v,A,S,P,A+v*.52,S+f*v,P-i*v,A-v*.15),a.push(0,b,.5,b,1,b)}for(let w=0;w<m;w++)for(let b=0;b<2;b++){const g=p+w*3+b;s.push(g,g+1,g+4,g,g+4,g+3)}}const l=new V0;return l.setAttribute("position",new Vt(o,3)),l.setAttribute("uv",new Vt(a,2)),l.setIndex(s),l.computeVertexNormals(),l}function Uc(e=2.6,t=34){const o=[],a=[],s=[],r=c=>new N(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=o.length/3;for(let f=0;f<=14;f++){const h=f/14,p=r(h),d=.035*(1-h*.8);o.push(p.x-d,p.y+.01,p.z,p.x+d,p.y+.01,p.z),a.push(.45,h,.55,h)}for(let f=0;f<14;f++){const h=i+f*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const l=new N(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,f=r(i),h=n(i);for(const p of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new N(p*.78,.3-i*.35,0).addScaledVector(h,.5).normalize(),w=o.length/3,b=3;for(let g=0;g<=b;g++){const v=g/b,S=f.clone().addScaledVector(m,d*v).addScaledVector(l,-.22*d*v*v),P=.042*(1-v*.75);o.push(S.x-h.x*P,S.y-h.y*P,S.z-h.z*P,S.x+h.x*P,S.y+h.y*P+.004,S.z+h.z*P),a.push(0,v,1,v)}for(let g=0;g<b;g++){const v=w+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const u=new V0;return u.setAttribute("position",new Vt(o,3)),u.setAttribute("uv",new Vt(a,2)),u.setIndex(s),u.computeVertexNormals(),u}const as=new g0,Es=new Po,un=new cr,na=new N,Ds=new N;function nt(e,t,o,a,s,r,n,l,u){un.set(s,r,n,"YXZ"),Es.setFromEuler(un),na.set(t,o,a),Ds.set(l,l,l),as.compose(na,Es,Ds),e.add(as,u)}function Pt(e,t=0){return t===1?new Ne(z(e,.04,.075),z(e,.12,.2),z(e,.03,.055)):t===2?new Ne(z(e,.09,.15),z(e,.18,.27),z(e,.045,.08)):new Ne(z(e,.05,.11),z(e,.15,.27),z(e,.03,.065))}function no(e){return new Ne(z(e,.55,.78),z(e,.015,.05),z(e,.2,.36))}function $c(e,t,o,a,s=[]){const r=new G0;r.name="foliage";const n=$e(20261212),l=new R0(Os(),e.leaves),u=new R0(Os(.55),e.leaves),c=new R0(Os(.7),e.leaves),i=new R0(Vn(3),e.bracts),f=new R0(Vn(5),e.bracts,!1),h=new R0(Vc(),e.fronds),p=new R0(Uc(),e.fronds),d=new R0(Nn(.16),e.fronds),m=new R0(Nn(.05,.2),e.leaves,!1),w=[],b=[],g=new R0(Vn(3),e.bracts,!1),v=new R0(Os(.5),e.bark,!1),S=new R0(Nn(.035,.15),e.leaves,!0),P=$e(4242),A=new rt,k=[],x=[],E=[],D=[],U=[],B=[],L=Math.max(.3,o),R=(y,M,q,I,T,j,W,V,Z=k)=>{const O=Math.hypot(I-y,T-M,j-q),K=new q0(V,W,O,7,1,!0);K.translate(0,O/2,0);const me=new N(I-y,T-M,j-q).normalize();K.applyQuaternion(new Po().setFromUnitVectors(new N(0,1,0),me)),K.translate(y,M,q),Z.push(K)},se=(y,M)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+M),ce=(y,M,q,I,T)=>{const j=new go(I,I>.3?2:1),W=j.getAttribute("position");for(let V=0;V<W.count;V++){const Z=new N().fromBufferAttribute(W,V),O=1+se(Z,y);W.setXYZ(V,Z.x*O,Z.y*O*T,Z.z*O)}j.translate(y,M,q),w.push(j)},ne=(y,M,q,I,T,j,W=l,V=.09,Z,O=n)=>{ce(y,M,q,I*.94,.85);const K=Math.round(T*L);for(let me=0;me<K;me++){const re=O()*2-1,fe=O()*Math.PI*2,ue=I*(.79+.14*Math.cbrt(O())),ie=Math.sqrt(1-re*re)*Math.cos(fe),he=Math.sqrt(1-re*re)*Math.sin(fe),de=y+ie*ue,ve=M+re*ue*.85,ge=q+he*ue;if(!(ve<.02))if(Z&&O()<Z.frac)nt(Z.sc,de,ve,ge,O()*6,O()*6,O()*6,Z.size*z(O,.7,1.3),Z.col());else{const _e=Math.atan2(ie,he);nt(W,de,ve,ge,Math.acos(Math.max(-1,Math.min(1,re)))+z(O,-.5,.5),_e+z(O,-.6,.6),z(O,-.6,.6),V*z(O,.75,1.25),Pt(O,j))}}};for(const y of s){const M=y.hall?Ro([l.mats,l.cols,w]):void 0;ne(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,l,.092,y.flower==="red"?{col:()=>new Ne(.72,z(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),M==null||M()}const G=$e(2520),$=(y,M,q,I,T,j,W,V)=>{const Z=qe+(I+q)/2,[O,K]=H(Ce,y,M),me=qe+q+.04;R(O,qe+(y===8.25?.43:.28),K,O,me,K,.029,.019);for(const de of[-1,1]){const[ve,ge]=H(Ce,y+T*de*.45,M+j*de*.4);R(O,me,K,ve,Z,ge,.017,.007)}const re=new go(1,4),fe=re.getAttribute("position"),ue=de=>Math.sign(de)*Math.pow(Math.abs(de),y===8.25?.72:.51);for(let de=0;de<fe.count;de++){const ve=fe.getX(de),ge=fe.getY(de),_e=fe.getZ(de),Fe=Math.sin(ve*7+ge*6+_e*5+y*M),We=y===8.25?1+.095*Fe+.075*Math.cos(10*_e-5*ve+M)+.08*ge:1+.047*Fe,[Le,Je]=H(Ce,y+ue(ve)*T*We,M+W*ge+ue(_e)*j*We*(.94+.1*ge));fe.setXYZ(de,Le,Z+(ue(ge)*We+W*_e*2)*(I-q)/2,Je)}re.computeVertexNormals(),w.push(re);const ie=new N,he=new N;for(let de=0;de<V*L;de++){const ve=Math.floor(G()*fe.count/3)*3;ie.fromBufferAttribute(fe,ve).lerp(he.fromBufferAttribute(fe,ve+1),G()),ie.lerp(he.fromBufferAttribute(fe,ve+2),G()**2);const ge=Math.atan2(ie.x-O,ie.z-K)+z(G,-.85,.85),_e=Math.PI/2-(ie.y-Z)*1.8+z(G,-.7,.7),Fe=Ht.smoothstep((ie.y-Z)/(I-q),.11,.46),We=Pt(G,1).multiplyScalar(z(G,.55,1.22)+(ie.y-Z)*.45);y===8.25&&We.multiplyScalar(.57+.23*Fe),We.multiply(new Ne(.71+1.85*Fe,.77+1.21*Fe,.78+.24*Fe)),nt(l,ie.x,ie.y,ie.z,_e,ge,G()*6.28,z(G,.055,de%9===0?.19:.12),We)}};$(8.25,-1,.49,1.36,.41,.42,-.065,1450),$(8.25,1,.47,1.16,.42,.47,.087,1450),$(9.55,-.91,.34,1.22,.72,.31,-.02,1300),$(10.08,.92,.35,1.37,.73,.37,.02,1550),$(11.15,-.93,.35,1.36,.73,.3,.015,1300),$(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Y=$e(2202),[J,Te]=H(Ce,9.66,-.94),Ue=qe+1.99,[at,bt]=H(Ce,9.636,-.93);R(at,qe+.28,bt,J,Ue,Te,.055,.034);const Et=new o1(1,1,1,9),Ut=Et.getAttribute("position");for(let y=0;y<Ut.count;y++){const M=Math.floor(y/2)/9;Ut.setXYZ(y,Ut.getX(y)*.043*(1-M**3),.26*M-1.06*M*M,.45*(1-(1-M)**2))}Et.computeVertexNormals();const _t=new R0(Et,e.fronds),St=$e(2519);for(let y=0;y<86;y++){const M=y%5===0,q=M?z(St,-1.65,-1.16):z(St,-.41,.18),I=y*2.4,T=z(St,-.42,.42),j=M?z(St,.39,.69):z(St,.7,1.14),V=-(Ce.cx*Math.sin(I)+Ce.cz*Math.cos(I))*(.45*Math.cos(q)-.8*Math.sin(q)),Z=(Yt.hw-.97)/Math.max(.01,V);nt(_t,J,Ue,Te,q,I,T,Math.min(j,Z),Pt(St,2).multiplyScalar(z(St,.32,1.02)))}for(let y=0;y<290;y++)Y();for(const y of[-1,1]){const[M,q]=H(Ce,y<0?11.15:11.55,y*.94),I=qe+2.44;R(M,qe+.25,q,M,I,q,.046,.025);for(let T=0;T<8;T++){const j=T===0,W=z(Y,10,12.8),V=y*z(Y,.23,1),Z=z(Y,3.24,3.61),[O,K]=j?H(Ce,y<0?10.48:11.06,y<0?-.17:.09):H(Ce,W,V),me=j?y<0?3.5:3.38:Z;R(M,I,q,O,me,K,.021,.006),ne(O,me,K,z(Y,.24,.43),240,2,l,.12,{col:()=>no(Y),frac:.027,sc:i,size:.054},Y)}}const Dt=$e(2521);for(const y of[-1,1]){const[M,q]=H(Ce,y<0?11.15:11.55,y*.94),[I,T]=H(Ce,y<0?10.35:10.83,y*.17),j=qe+2.75;R(M,qe+2.44,q,I,j,T,.018,.009);for(let W=0;W<7;W++){const V=.22+.13*W,Z=[M+(I-M)*V,j-.31*(1-V),q+(T-q)*V],O=y<0?10.5:11,[K,me]=H(Ce,O+z(Dt,-.32,.32),y*(.64-.79*V+z(Dt,-.14,.14))),re=z(Dt,2.82,3.13);R(...Z,K,re,me,.008,.002);for(let fe=0;fe<56*L;fe++){const ue=z(Dt,.18,1);nt(l,Z[0]+ue*(K-Z[0]),Z[1]+ue*(re-Z[1]),Z[2]+ue*(me-Z[2]),z(Dt,.3,2.95),fe*2.4,Dt()*6.28,z(Dt,.068,.145),Pt(Dt,2).multiplyScalar(z(Dt,.7,1.65)))}}}for(const y of[-1,1]){const M=c0.a0+(y<0?1.7:1.1),[q,I]=H(Ce,M,y*(c0.path+.14)),T=qe+.49;R(q,qe,I,q,T,I,.032,.019);for(let j=0;j<5;j++){const[W,V]=H(Ce,M+z(Y,-.35,.35),y*z(Y,.5,1.02)),Z=T+z(Y,.08,y<0?.86:.49);R(q,T,I,W,Z,V,.014,.005),ne(W,Z,V,z(Y,.18,.32),118,2,l,.115,void 0,Y)}}const Rt=$e(3164),{from:s0,to:Jt}=p0.lane,kt=Gt(Jt,[Jt[0]-s0[0],Jt[1]-s0[1]]),Re=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],wt=[];for(const[y,[M,q,I,T]]of Re.entries()){const[j,W]=H(kt,-M,q),V=I+z(Rt,-.04,.04);R(j,0,W,j,V,W,.078,.055);const Z=y===1||y===3;if(Z){wt.push(new N(j,V,W));const O=new ir(.055,7,-Math.PI/2);k.push(O.rotateX(-Math.PI/2).translate(j,V,W))}for(let O=0;O<19;O++){const K=(O<6?.15:.66)+Rt()*.61,me=T*z(Rt,.64,1.04),re=Pt(Rt,2);Z&&re.multiplyScalar(O<6?.71:.52),nt(h,j,V,W,-K,2.4*O+y,.19*Math.sin(3*y+O),me,re)}}const Mt=$e(28002967);for(const{x:y,y:M,z:q}of wt){const I=Mt()*Math.PI*2;for(let T=0;T<24;T++){const j=T/23,W=1.07+1.43*j+z(Mt,-.18,.18),V=I+2.4*T+z(Mt,-.24,.24),Z=z(Mt,-.5,.5),O=z(Mt,.33,.435),K=Pt(Mt,2).multiplyScalar(z(Mt,.37,.65));K.r*=1+.37*j,nt(h,y,M,q,-W,V,Z,O,K)}}for(const y of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,I]=H(a0,M,y*.97);for(const T of[-.23,0,.23])for(let j=0;j<32;j++)nt(d,q+T*a0.ax,.313,I+T*a0.az,-z(Rt,.18,1.35),2.4*j,0,z(Rt,.25,.49),Pt(Rt,2).multiplyScalar(j%4?1:2.4))}const l0=za.trees[0],[ut,$t]=l0.point,i0=Ro([l.mats,l.cols,w]);ne(ut,1.65,$t,.65,820,1,l,.08),i0(),U.push({x:ut,z:$t,r:.14});const Qt=(y=!1)=>Ro([...[l,u,c,i,f,h,p,d,m,g,v,S].flatMap(M=>[M.mats,M.cols]),...y?[]:[U,B],w,b,k,E,D,A.idx]),vt=Gt(Zt.origin,Zt.along),lt=t.beds;for(let y=0;y<lt.length;y++){const M=lt[y];if(M.width<.3)continue;const[q,I]=et(m0,M.x,M.z),T=q>.7&&q<2.2&&I<0&&I>-1.55,[j,W]=et(Ce,M.x,M.z),V=M.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(W)<2.42,[Z,O]=et(vt,M.x,M.z),K=M.lane==="cervantes"&&Math.abs(Z-.72)<.1&&Math.abs(O+.6)<.1,me=M.lane==="cervantes"&&Math.abs(Z+1.08)<.1&&Math.abs(O+.6)<.1,re=K||me?Ro([w,b,l.mats,l.cols,f.mats,f.cols]):V?Qt(!0):M.lane==="cervantes"&&(T||Hn(M.x,M.z))?Qt():void 0,fe=M.lane==="cervantes"&&Math.abs(O+.6)<.1&&Z>-1.8&&Z<-1.4,ue=l.mats.length,ie=f.mats.length,he=w.length,de=b.length,ve=lt[y-1];ve&&ve.lane===M.lane&&Math.hypot(ve.x-M.x,ve.z-M.z)<.9;const ge=Math.floor(M.s/6.5)+(M.nx>0?100:0),_e=$e(ge*7919+M.lane.length*31)(),Fe=M.width;{const We=Math.min(.42,Fe*.55),Le=[new Ne(.85,.8,.72),new Ne(.75,.22,.42),new Ne(.45,.3,.75),new Ne(.9,.55,.08)][Math.floor($e(ge*31+7)()*4)];Fe>.8&&y%3===1&&ne(M.x,.45,M.z,Math.min(.5,Fe*.4),180,0,l,.08),ne(M.x,.18,M.z,We,150,0,l,.07,{col:()=>Le.clone().multiplyScalar(z(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const We=M.lane==="garden"?qe:0,Le=-M.nz,Je=M.nx;if(y%2===0&&Fe>.35){const ft=new Js(1,12,6,0,Math.PI*2,0,Math.PI/2);ft.scale(Math.min(.6,Fe*.6),.2+.06*P(),.45),ft.rotateY(Math.atan2(M.nx,M.nz)),ft.translate(M.x,We+.08,M.z),b.push(ft);const Bt=$e(y*977+ge)();if(Bt<.5){const Ct=Math.min(.62,Fe*.5)*z(P,.85,1.15);if(ne(M.x,We+.14+Ct*.75,M.z,Ct,560,0,l,.095,P()<.35?{col:()=>new Ne(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P),M.lane==="elena-north"&&M.nx<0&&Math.abs(M.s-29.25)<.1){const Wt=$e(2461),n0=new N(0,1,0);for(let w0=0;w0<Math.round(560*Math.sqrt(L));w0++){const h0=z(Wt,-.63,1),D0=Wt()*Math.PI*2,to=Math.sqrt(1-h0*h0),fo=new N(to*Math.cos(D0),h0,to*Math.sin(D0)),oo=fo.clone().multiplyScalar(.94*Ct);oo.multiplyScalar(.94+se(oo,M.x));const Ws=new N(M.x+oo.x,We+.14+Ct*.75+.85*oo.y,M.z+oo.z);for(let uo=0;uo<4;uo++){const Eo=D0+2.4*uo,Oo=fo.clone().add(new N(.71*Math.cos(Eo),z(Wt,-.28,.68),.71*Math.sin(Eo))).normalize();Es.setFromUnitVectors(n0,Oo).multiply(new Po().setFromAxisAngle(n0,Wt()*Math.PI)),Ds.setScalar(z(Wt,.082,.132)),u.add(as.compose(Ws,Es,Ds),Pt(Wt,1).multiplyScalar(z(Wt,.72,1.62)))}}}}else if(Bt<.72){const Ct=Bt>.56,Wt=Math.round(120*L);for(let n0=0;n0<Wt;n0++){const w0=P()*Math.PI*2,h0=Math.sqrt(P())*Math.min(.32,Fe*.4),D0=M.x+Math.cos(w0)*h0,to=M.z+Math.sin(w0)*h0,fo=z(P,.5,.9)*(1-h0*.8),oo=new Ne(z(P,.12,.2),z(P,.2,.28),z(P,.12,.18));nt(S,D0,We+.1,to,z(P,-.35,.35)+(h0>.2?.2:0),P()*6.3,z(P,-.3,.3),fo,oo),Ct&&P()<.45&&nt(f,D0+z(P,-.03,.03),We+.1+fo*.95,to+z(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Ne(z(P,.32,.42),z(P,.2,.26),z(P,.62,.78)))}}else{for(let Wt=0;Wt<16;Wt++){const n0=Wt/16*Math.PI*2+P()*.3,w0=Wt<5?z(P,.15,.4):z(P,.6,1.15),h0=new Ne(z(P,.17,.22),z(P,.26,.32),z(P,.22,.27));nt(d,M.x,We+.16,M.z,-w0,n0,0,z(P,.75,1),h0)}U.push({x:M.x,z:M.z,r:.3})}}const ht=Math.round(z(P,2,6)*L);for(let ft=0;ft<ht;ft++){const Bt=Fe/2+.16+Math.pow(P(),2)*.4,Ct=z(P,-.35,.35),Wt=M.x-M.nx*Bt+Le*Ct,n0=M.z-M.nz*Bt+Je*Ct;P()<.7?nt(g,Wt,We+.004,n0,-Math.PI/2+z(P,-.2,.2),P()*6.3,0,z(P,.025,.04),no(P)):nt(v,Wt,We+.006,n0,-Math.PI/2+z(P,-.25,.25),P()*6.3,0,z(P,.05,.08),new Ne(z(P,.45,.6),z(P,.3,.4),z(P,.12,.18)))}}if(_e<.2){const We=.75+.35*$e(ge*13)(),Le=new Lo(.62,We,Math.min(Fe,.95)*.9);Le.lookAt(new N(M.nx,0,M.nz)),Le.translate(M.x,We/2,M.z),w.push(Le);const Je=340;for(let ht=0;ht<Je*L;ht++){const ft=n(),Bt=z(n,-.3,.3),Ct=Math.min(Fe,.95)*.45,Wt=ft<.35?z(n,-Ct,Ct):(ft<.7?-1:1)*(Ct-.002),n0=M.x-M.nz*Bt+M.nx*Wt,w0=M.z+M.nx*Bt+M.nz*Wt,h0=ft<.35?We-.002:z(n,.05,We);nt(u,n0,h0,w0,z(n,-1.5,1.5),n()*6.3,z(n,-1,1),.065*z(n,.8,1.2),Pt(n,1))}}else if(_e<.62){if(y%2===0){const We=Math.min(.55,Fe*.55),Le=_e<.52;ne(M.x,We*.95,M.z,We,160,0,l,.07,Le?{col:()=>new Ne(z(n,.3,.4),z(n,.45,.55),z(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Ne(.75,z(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(_e<.8){if(y%2===0){const We=Math.round(16*L);for(let Le=0;Le<We;Le++){const Je=n()*Math.PI*2,ht=z(n,.3,1.1);nt(c,M.x+z(n,-.2,.2),z(n,.05,.3),M.z+z(n,-.2,.2),-ht,Je,0,z(n,.22,.38),Pt(n,0))}}}else if(_e<.88&&y%6===0&&Fe>.6){for(let We=0;We<3;We++){const Le=We/3*Math.PI*2+n(),Je=z(n,.38,.5);ne(M.x+Math.cos(Le)*.22,Je*.95+z(n,0,.25),M.z+Math.sin(Le)*.22,Je,200,0,l,.075,{col:()=>new Ne(.9,.86,.78),frac:.05,sc:f,size:.02})}U.push({x:M.x,z:M.z,r:.35})}else ne(M.x,.18,M.z,.3,90,0,l,.07);if(fe){const[We,Le]=H(vt,-1.88,-.6),Je=.63,ht=new g0().makeScale(Je,Je,Je).setPosition(We-Je*M.x,.025,Le-Je*M.z);for(const ft of[...w.slice(he),...b.slice(de)])ft.applyMatrix4(ht);for(const ft of[...l.mats.slice(ue),...f.mats.slice(ie)])ft.premultiply(ht)}re==null||re()}const C=(y,M=x)=>{const q=new Is(y.map(([K,me,re])=>{const[fe,ue]=H(Ce,K,me);return new N(fe,re,ue)})),I=q.getLength(),T=y.length*3,j=10,W=new qs(q,T,1,j),V=W.getAttribute("position"),Z=W.getAttribute("normal"),O=new N;for(let K=0;K<=T;K++){const me=K/T;q.getPointAt(me,O);const re=q.getUtoTmapping(me,me*I)*(y.length-1),fe=Math.min(y.length-2,Math.floor(re)),ue=Ht.lerp(y[fe][3],y[fe+1][3],re-fe);for(let ie=0;ie<=j;ie++){const he=K*(j+1)+ie,de=ue*(1+.075*Math.sin(6*Math.PI*ie/j+3*me));V.setXYZ(he,O.x+de*Z.getX(he),O.y+de*Z.getY(he),O.z+de*Z.getZ(he))}}return M.push(W),q},X=[],te=y=>C(y.map(([M,q,I,T])=>{const[j,W]=et(Ce,ut+M,$t+q);return[j,W,I,T]}),X);te([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022]]);const ee=$e(23422540);for(let y=0;y<7;y++){const M=y*2.4,q=Math.sin(M),I=Math.cos(M);y<3&&te([[0,.006,.228,.028],[q*.075,I*.075,.119,.026],[q*.125,I*.125,.067,.009]]);const T=z(ee,1.42,1.68);te([[.014,.01,1.01+y*.018,.033],[q*.148,I*.148,1.18+y*.024,.021],[q*.32,I*.32,T,.008]])}const pe=new go(1,5),Q=pe.getAttribute("position");for(let y=0;y<Q.count;y++){const M=Q.getX(y),q=Q.getY(y),I=Q.getZ(y),T=.475+.024*Math.sin(10*M+4*I)+.017*Math.cos(13*I-7*q)+.03*q;Q.setXYZ(y,ut+M*T,1.71+q*T*.91,$t+I*T)}w.push(pe);const oe=new N,xe=new N;for(let y=0;y<Math.round(650*L);y++){const M=3*Math.floor(ee()*Q.count/3);oe.fromBufferAttribute(Q,M).lerp(xe.fromBufferAttribute(Q,M+1),ee()),oe.lerp(xe.fromBufferAttribute(Q,M+2),1-Math.sqrt(ee()));const q=Math.atan2(oe.x-ut,oe.z-$t),I=Math.acos(Ht.clamp((oe.y-1.71)/.48,-1,1)),T=oe.clone().add(new N(oe.x-ut,oe.y-1.71,oe.z-$t).normalize().multiplyScalar(z(ee,.044,.103)));R(oe.x,oe.y,oe.z,T.x,T.y,T.z,.005,.002,X);for(let j=0;j<4;j++){xe.lerpVectors(oe,T,(j+1)/4);const W=Pt(ee,2).multiplyScalar(z(ee,.61,1.44));W.r*=1.38,nt(l,xe.x,xe.y,xe.z,I+z(ee,-.85,.85),q+z(ee,-1.1,1.1),ee()*6.28,z(ee,.056,.091),W)}}const Me=$e(2538);for(let y=0;y<22;y++){const M=2.45-y*.228,[q,I]=H(Ce,-2.49+.01*M,M),T=z(Me,.275,.33);R(q,0,I,q,T,I,.022,.012,x),ne(q,T,I,.166,91,1,u,.061,void 0,Me);const[j,W]=H(Ce,-3.18+.01*M,M);R(j,0,W,j,.145,W,.014,.007,x),ne(j,z(Me,.135,.235),W,.17,48,1,l,.081,void 0,Me)}const Se=$e(22032),[Ae,_]=H(Ce,-2.96,.36);for(let y=0;y<8;y++){const M=z(Se,-3.05,-2.82),q=.045+y*.084,[I,T]=H(Ce,M,q),j=z(Se,.68,.85)-.28*Math.abs(q-.38);R(Ae,0,_,I,j,T,.017,.006,x);for(let W=0;W<3;W++){const V=.33+W*.23,[Z,O]=H(Ce,M+z(Se,-.055,.078),q+z(Se,-.045,.045)),K=j*V+.105;R(Ae+(I-Ae)*V,j*V,_+(T-_)*V,Z,K,O,.006,.002,x),ne(Z,K,O,z(Se,.112,.156),52,W===2?2:1,l,.084,void 0,Me)}}{((I,T,j,W,V)=>{for(let Z=0;Z<V*L;Z++){const O=P()*T,me=(P()<.5?-1:1)*(j-.03-Math.pow(P(),3)*.4),re=I.ox+I.ax*O+I.cx*me,fe=I.oz+I.az*O+I.cz*me;P()<.62?nt(g,re,W+.006,fe,-Math.PI/2+z(P,-.45,.45),P()*6.3,z(P,-.3,.3),z(P,.04,.065),no(P).multiplyScalar(z(P,.85,1.25))):nt(v,re,W+.012,fe,-Math.PI/2+z(P,-.6,.6),P()*6.3,z(P,-.6,.6),z(P,.07,.11),new Ne(z(P,.42,.58),z(P,.28,.38),z(P,.1,.16)))}})(Kt,b0,qt,mt,64);const M=$e(60613);((I,T,j,W,V,Z)=>{for(let O=0;O<Z;O++){const K=z(M,T,j),re=(O%2===0?-1:1)*(W-z(M,.28,.8)),fe=Math.round(z(M,7,15));for(let ue=0;ue<fe;ue++){const ie=Math.pow(M(),.7)*z(M,.16,.32),he=M()*Math.PI*2,de=K+Math.cos(he)*ie*1.6,ve=Math.max(-W+.22,Math.min(W-.22,re+Math.sin(he)*ie)),ge=I.ox+I.ax*de+I.cx*ve,_e=I.oz+I.az*de+I.cz*ve;if(M()<.72)nt(g,ge,V+.006+ue*4e-4,_e,-Math.PI/2+z(M,-.3,.3),M()*6.3,z(M,-.25,.25),z(M,.075,.11),no(M).multiplyScalar(z(M,1,1.3)));else{const We=M()<.5?new Ne(z(M,.5,.62),z(M,.33,.42),z(M,.1,.15)):new Ne(z(M,.32,.42),z(M,.2,.26),z(M,.08,.12));nt(v,ge,V+.02,_e,-Math.PI/2+z(M,-.7,.7),M()*6.3,z(M,-.9,.9),z(M,.11,.16),We)}}}})(Kt,1,b0-.3,qt,mt,3)}for(const y of t.climbers){const M=y.q[0]-y.p[0],q=y.q[1]-y.p[1],I=Math.hypot(M,q);if(I<1)continue;const T=M/I,j=q/I,[W,V]=K0(...y.p),Z=W>29&&W<29.6&&V<-1.7&&V>-2.1,O=W>8&&W<26.1&&Math.abs(V)<2.3||Z?Qt():void 0,[K,me]=et(Ce,...y.p),re=Math.hypot(K+3.384,me-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(y.top-1.95)<.01,[fe,ue]=et(m0,...y.p),ie=Math.abs(fe-1.205)<.02&&Math.abs(ue+1.261)<.02,he=Math.max(1,Math.floor(I/3.2));for(let de=0;de<he;de++){if(n()>.8&&y.base===void 0)continue;const ve=(de+.5)*(I/he)+(y.base===void 0?z(n,-.6,.6):0),ge=y.base===void 0?z(n,1.4,2.6):I,_e=y.p[0]+T*(y.stemAt??ve)+y.n[0]*.12,Fe=y.p[1]+j*(y.stemAt??ve)+y.n[1]*.12;if(a(_e,Fe,.05))continue;const We=re&&de===0?Qt():void 0,Le=0;R(_e-y.n[0]*.06,Le,Fe-y.n[1]*.06,_e-y.n[0]*.04,y.top*.7,Fe-y.n[1]*.04,.045,.028);for(let ht=0;ht<2;ht++){const ft=z(n,-.5,.5);n(),R(_e-y.n[0]*.04,y.top*.45,Fe-y.n[1]*.04,_e+T*ft-y.n[0]*.03,y.top-z(n,.3,.6),Fe+j*ft-y.n[1]*.03,.018,.01)}const Je=Math.round(ge*62*L);for(let ht=0;ht<Je;ht++){const ft=z(n,-.5,.5)*ge,Bt=Math.pow(n(),.7),Ct=y.top+.2-Bt*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(ft*1.4));if(Ct<.25)continue;const Wt=.08+z(n,0,.3)*(1-Bt*.6)+(Ct>y.top-.25?z(n,-.35,.05):0),n0=z(n,.14,.26),w0=n(),h0=Math.round(z(n,14,26)),D0=no(n);w0<.25&&D0.setRGB(z(n,.42,.55),z(n,.01,.03),z(n,.08,.14));for(let to=0;to<h0+14;to++){const fo=z(n,-1,1)*n0,oo=z(n,-1,.6)*n0,Ws=z(n,-.4,1)*n0,uo=y.p[0]+T*(ve+ft+fo)+y.n[0]*(Wt+Ws),Eo=Ct+oo,Oo=y.p[1]+j*(ve+ft+fo)+y.n[1]*(Wt+Ws);if(Eo<.15||a(uo,Oo,-.05)&&Eo<2)continue;const Sn=ie&&et(m0,uo,Oo)[0]<1.99?Ro([l.mats,l.cols,i.mats,i.cols]):void 0;if(to<h0){const _1=D0.clone().multiplyScalar(z(n,.8,1.15));nt(i,uo,Eo,Oo,n()*6,n()*6,n()*6,z(n,.045,.07),_1)}else nt(l,uo,Eo,Oo,n()*6,n()*6,n()*6,z(n,.08,.12),Pt(n,1));Sn==null||Sn()}}for(const ht of[1.2,2,2.8]){if(y.base!==void 0||ht>y.top-.15||ht<Le+.3)continue;const ft=y.p[0]+T*ve+y.n[0]*.035,Bt=y.p[1]+j*ve+y.n[1]*.035;A.obox(ft,Bt,T,j,ge+.4,.008,ht-.004,ht+.004)}We==null||We(),B.push({x:_e,z:Fe,kind:"cicada"})}if(re){const de=$e(2203),ve=$e(22033),ge=(_e,Fe,We=!1)=>{const Le=C(_e.map(([Je,ht],ft)=>{const[Bt,Ct]=et(Ce,y.p[0]+T*Je+y.n[0]*.094,y.p[1]+j*Je+y.n[1]*.094);return[Bt,Ct,ht,Fe*.77**ft]}));for(let Je=1;Je<_e.length;Je++)if(!(_e[Je][1]<.9))for(let ht=0;ht<4;ht++){const ft=Le.getPoint((Je-1+(ht+.85)/4)/(_e.length-1)),Bt=(ht%2?-1:1)*z(ve,.065,.19),Ct=z(ve,.032,.125),Wt=ft.clone().add(new N(T*Bt+y.n[0]*Ct,z(ve,-.14,.09),j*Bt+y.n[1]*Ct));R(ft.x,ft.y,ft.z,Wt.x,Wt.y,Wt.z,.004,.0015,x);for(let n0=0;n0<Math.round(17*L);n0++){const{x:w0,y:h0,z:D0}=ft.clone().lerp(Wt,de());We&&n0%5===0&&nt(i,w0,h0,D0,de()*6,de()*6,de()*6,.063,no(de)),nt(l,w0,h0,D0,z(de,.2,2.9),de()*6.28,de()*6.28,z(de,.082,.153),Pt(de,1).multiplyScalar(z(de,.4,.95)))}}};ge([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ge([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ge([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ge([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ge([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ge([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ge([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ge([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),ge([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),ge([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),ge([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}O==null||O()}const F=(y,M,q,I,T)=>{if(a(y,M,.3))return;const j=$e(Math.round(y*1009+M*1709)),W=$e(Math.round(M*1777+y*379)),V=new N(y+z(j,-.14,.14),q*.49,M+z(j,-.14,.14));R(y,0,M,V.x,V.y,V.z,.16,.11);const Z=T?6:5;for(let O=0;O<=Z;O++){const K=O*2*Math.PI/Z+z(j,-.25,.25),me=O===Z?0:I*z(j,.36,.52),re=new N(y+Math.cos(K)*me,q*(O===Z?.87:z(j,.65,.78)),M+Math.sin(K)*me);R(V.x,V.y,V.z,re.x,re.y,re.z,.084,.043);for(let fe=0;fe<6;fe++){const ue=K+fe*2.4,ie=I*z(j,.11,.27),he=re.clone().add(new N(ie*Math.cos(ue),I*z(j,-.025,.21),ie*Math.sin(ue)));R(re.x,re.y,re.z,he.x,he.y,he.z,.034,.012);const de=I*z(j,.14,.21);ce(he.x,he.y,he.z,de*.82,.84);for(let ve=0;ve<18;ve++){const ge=ve*2.4+ue,_e=(ve+.5)/9-1,Fe=Math.sqrt(1-_e*_e),We=new N(Math.cos(ge)*Fe,_e*.84,Math.sin(ge)*Fe).multiplyScalar(de),Le=he.clone().addScaledVector(We,.53),Je=he.clone().add(We);R(he.x,he.y,he.z,Je.x,Je.y,Je.z,.011,.004);for(let ht=0;ht<Math.ceil(6+6*L);ht++){const ft=Je.clone().lerp(Le,W()*.42);nt(l,ft.x,ft.y,ft.z,z(W,.55,2.25),Math.PI/2-ge+z(W,-1.35,1.35),z(W,-.75,.75),z(W,.1,.18),Pt(W,fe%3===0?2:0))}}}}U.push({x:y,z:M,r:.3}),B.push({x:y,z:M,kind:"cicada"})},le=(y,M,q)=>{const I=y+z(n,-.4,.4),T=M+z(n,-.4,.4);R(y,0,M,I,q,T,.26,.2,E),R(I,q-.6,T,I,q+.15,T,.3,.34,E);const j=26;for(let W=0;W<j;W++){const V=W%3===0,Z=V?z(n,.35,.75):z(n,-.45,.1),O=W*2.399+n()*.25;nt(p,I,q+(V?.12:0),T,Z,O,z(n,-.15,.15),(V?.75:1)*z(n,.9,1.15),Pt(n,2))}U.push({x:y,z:M,r:.35})},Pe=(y,M,q)=>{R(y,0,M,y,q*.3,M,.12,.1);const I=new q0(.06,.5,q-.7,10,6),T=I.getAttribute("position");for(let W=0;W<T.count;W++){const V=T.getY(W)/(q-.7)+.5,Z=Math.sin(Math.min(1,(1-V)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(T.getZ(W),T.getX(W)),K=Z*(.9+.15*Math.sin(O*5+V*9));T.setXYZ(W,Math.cos(O)*K,T.getY(W),Math.sin(O)*K)}I.computeVertexNormals(),I.translate(y,.7+(q-.7)/2,M),w.push(I);const j=Math.round(1700*L);for(let W=0;W<j;W++){const V=n(),Z=.6+V*(q-.6),O=.55*Math.sin(Math.min(1,(1-V)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,K=n()*Math.PI*2;nt(u,y+Math.cos(K)*O,Z,M+Math.sin(K)*O,z(n,-1.2,0),K+Math.PI/2,z(n,-.5,.5),z(n,.13,.18),Pt(n,1))}},[ae,De]=H(Ce,-2.93,-.24);if(!a(ae,De,.3)){const y=$e(22031);C([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),C([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const M=$e(22034);for(const q of[-1,1]){const I=q<0?-.88:.36,T=q<0?2.24:2.56;for(let j=0;j<5;j++){const W=z(y,-3.05,-2.42),V=q*(.32+j*.29),Z=z(y,2.71,3.16),O=C([[-2.86,I,T,.033],[(W-2.86)/2,I*.45+V*.55,T+(Z-T)*.37,.021],[W,V,Z,.008]]),[K,me]=H(Ce,W,V);ne(K,Z,me,z(y,.26,.41),162,1,l,.155,void 0,M);const re=O.getPoint(.64),[fe,ue]=H(Ce,W+.115,V+q*.09),ie=Math.max(2.45,Z-.28);R(re.x,re.y,re.z,fe,ie,ue,.014,.003,x),ne(fe,ie,ue,z(y,.124,.195),59,1,l,.14,void 0,M)}}}F(-149.3,37,4.6,2.6,!0),F(-147.2,42.8,4.2,2.4,!0),F(-168.46,11.7,6,3.4,!1),F(-163,15.9,5.2,3,!1),F(-175.35,7,4.4,3,!0),F(-158.37,62.56,4,2.2,!0),F(-139,47,5,3,!1),F(-166.5,79.7,4.2,2.4,!0);const Be=Qt();le(-188.4,75.6,9),Be();for(const[y,M,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])le(y,M,q);for(const[y,M,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Pe(y,M,q);const ot=(y,M,q)=>{for(let T=0;T<34;T++){const j=T/34,W=.15+j*1.15,V=new Ne(z(n,.1,.14),z(n,.2,.25),z(n,.15,.19));nt(d,y,.04,M,-W,T*2.399+n()*.2,0,q*(1.05-j*.45)*z(n,.9,1.1),V)}U.push({x:y,z:M,r:.35*q+.2})},we=(y,M,q=1)=>{for(let I=0;I<12;I++){const T=n()*6.3,j=z(n,.1,.6);R(y,0,M,y+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,M+Math.cos(T)*Math.sin(j)*.5*q,.012*q,.01*q),nt(d,y+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,M+Math.cos(T)*Math.sin(j)*.5*q,-j-.2,T,z(n,-.3,.3),z(n,.5,.75)*q,Pt(n,0))}for(let I=0;I<4;I++){const T=y+z(n,-.25,.25),j=z(n,.85,1.1)*q,W=M+z(n,-.25,.25);R(y,0,M,T,j,W,.009*q,.005*q),nt(f,T,j,W,0,n()*6,1.4,.06,new Ne(.8,.28,.03))}U.push({x:y,z:M,r:.4})};le(-169.9,11.6,5.4),le(-169.7,28.4,4.3),we(-178.87,26.5,2.4),we(-178.15,26.19,2.1),we(-172.2,28.4),ot(-178,28.1,.75),ot(-183.1,12.5,.9),ot(-169.4,12.2,.7);const be=(y,M,q,I,T,j,W=0)=>{const V=Math.hypot(q-y,I-M),Z=(q-y)/V,O=(I-M)/V,K=new Lo(V-W,T-.08,j-.1);K.rotateY(-Math.atan2(O,Z)),K.translate((y+q-W*Z)/2,(T-.08)/2,(M+I-W*O)/2),w.push(K);const me=Math.round(V*j*260*L);for(let re=0;re<me;re++){const fe=z(n,0,V-W),ue=n();let ie=z(n,-.5,.5)*j,he=z(n,.05,T);ue<.4?he=T+z(n,-.04,.02):ie=(ue<.7?-.5:.5)*j+z(n,-.03,.03),nt(u,y+Z*fe-O*ie,he,M+O*fe+Z*ie,z(n,-1.5,1.5),n()*6.3,z(n,-1,1),.07*z(n,.8,1.2),Pt(n,1))}for(let re=.3;re<V-W;re+=.6)U.push({x:y+Z*re,z:M+O*re,r:j*.5+.05})};for(const[y,M,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const I=y<=.2?Qt(!0):void 0;be(...H(At,y,1.23),...H(At,M,1.23),q,.59);for(let T=y+.28;T<M;T+=.47){const[j,W]=H(At,T,1.11);ne(j,q-.1,W,.24,95,0,l,.072,{col:()=>new Ne(.36,.45,.84),frac:.24,sc:f,size:.043})}I==null||I()}{const y=$e(22862540),M=new Lo(2,2,2,27,9,6).toNonIndexed(),q=M.getAttribute("position");for(let he=0;he<q.count;he++){const de=q.getX(he),ve=q.getY(he),ge=q.getZ(he),_e=Ht.smoothstep(ve,.35,1),Fe=1-Ht.smoothstep(de,-1,-.74),We=1.63+1.49*de+Fe*(.093*ge*ge+.06*_e),Le=Ht.smoothstep(We,2.02,3.1),Je=1.29-.15*Fe+.044*Math.sin(We*5+ge)+.024*Math.cos(13*We-ge)-.047*ge*ge,ht=Ht.lerp(Je,1.46,Le),ft=ve===-1?-.01:.24+(ht-.24)*(.5+.5*ve),Bt=Ht.clamp(.235+.2*We,.425,.835),Ct=1-Ht.smoothstep(ft-Bt,.03,.35),Wt=1.284+ge*(.235-.042*_e-.046*Fe)+.013*Math.sin(9*We+ve),n0=Ht.lerp(Wt,1.23+.245*ge,Le),w0=Ht.lerp(n0,.984+.009*Math.sin(13*We),Ct*Math.max(0,-ge)),[h0,D0]=H(At,We,w0);q.setXYZ(he,h0,ft,D0)}M.computeVertexNormals(),w.push(M);const I=new N,T=new N,j=new N,W=new N,V=new N,Z=new N,O=new N,K=new g0,me=new N,re=new N,fe=$e(25402286),ue=$e(22862541),ie=new kn(I,T,j);for(let he=0;he<q.count;he+=3){I.fromBufferAttribute(q,he),T.fromBufferAttribute(q,he+1),j.fromBufferAttribute(q,he+2),ie.getNormal(W);const de=-W.x*At.cx-W.z*At.cz,ve=-W.x*At.ax-W.z*At.az,ge=Math.max(.08,de,ve*1.52,W.y*.55),_e=Math.floor(685*Math.sqrt(L)*ie.getArea()*ge+y());for(let Fe=0;Fe<_e;Fe++){O.lerpVectors(I,T,y()).lerp(j,1-Math.sqrt(y()));const[We,Le]=et(At,O.x,O.z);if(O.y<Math.min(.87,Math.max(.45,.26+.2*We)))continue;Z.set(0,1,0),Math.abs(W.y)>.94&&Z.set(1,0,0),Z.cross(W).normalize().applyAxisAngle(W,fe()*Math.PI);const Je=Ht.smoothstep(O.y,.58,1.37),ht=Ht.smoothstep(We,2.16,3.1),ft=Pt(fe,fe()<.26*(1-ht)?2:1).multiplyScalar((z(fe,.86,1.51)+.28*Je)*(1-.27*ht));for(const Bt of[-1,1]){V.copy(Z).multiplyScalar(Bt).addScaledVector(W,z(fe,.27,.83)),V.y+=z(fe,-.21,.16)+.25*Je,V.normalize(),me.crossVectors(V,W).normalize().applyAxisAngle(V,z(fe,-.62,.62)),K.makeBasis(me,V,re.crossVectors(me,V));const Ct=.89*(Le-.921);K.scale(re.setScalar(Math.min(Ct,z(fe,.049,.09)))).setPosition(O),u.add(K,ft.clone().multiplyScalar(z(fe,.79,1.18)))}if(O.y>1.01&&Le<1.26&&ue()<.031){const Bt=new Ne(.35,.48,.91).multiplyScalar(z(ue,.81,1.13));for(let Ct=0;Ct<4;Ct++)nt(f,O.x,O.y,O.z,ue()*6,Ct*2.4,ue()*6,z(ue,.024,.043),Bt)}}}}for(const y of[-1,1]){const M=H(a0,-.3,y*1.6),q=H(a0,-3.7,y*1.6);be(...M,...q,y>0?1.1:.74,.68)}be(it.x0+.6,it.z1-.55,it.x1-2.2,it.z1-.55,.85,.7),be(it.x0+.5,it.z0+.8,it.x0+.5,it.z1-2.6,.95,.7),be(it.x0+1.2,it.z0+.5,it.x1-3,it.z0+.5,.8,.6);{const y=Math.round(9e3*L);for(let M=0;M<y;M++){const q=z(n,it.x0+.9,it.x1-.3),I=z(n,it.z0+.9,it.z1-1);if(Zn(q,I))continue;const T=new Ne(z(n,.05,.1),z(n,.12,.2),z(n,.025,.045));nt(m,q,0,I,z(n,-.35,.35),n()*6.3,z(n,-.3,.3),z(n,.06,.11),T)}}for(const y of za.trees.slice(1)){const[M,q]=y.point;R(M,0,q,M,y.trunk+.54,q,.065,.04),ne(M,y.trunk+y.crownHeight/2,q,y.crown/2,960,1,l,.076),U.push({x:M,z:q,r:.15})}for(const y of Mo.cypresses)Pe(y.at[0],y.at[1],y.height);for(const y of fs.planters){const M=y.id===Mo.lamp.bed?Qt(!0):void 0,q=(y.o[0]+y.o[1])/2;be(...H(m0,y.s[0],q),...H(m0,y.s[1],q),y.planting.height,.34);for(let I=y.s[0]+.2;I<y.s[1];I+=.37){const[T,j]=H(m0,I,q),W=y.id==="elena-south-east-bed-mouth"&&I<1.8,V=z(Rt,1.14,1.38);ne(T,W?V-.075:V,j,W?.159:.245,126,0,l,.068,{col:()=>new Ne(.85,.15,.025),frac:.12,sc:f,size:.044})}M==null||M()}{const y=$e(23302358),M=$e(23302367),q=new Lo(2,2,2,32,10,4).toNonIndexed(),I=q.getAttribute("position");for(let ie=0;ie<I.count;ie++){const he=I.getX(ie),de=I.getY(ie),ve=I.getZ(ie),ge=1-Ht.smoothstep(he,-1,-.72),_e=Ht.smoothstep(de,.38,1),Fe=3.51+1.64*he+ge*.07*ve*ve-.035*(1-ge)*_e,Le=.097+(1.28-.94*ge+.042*Math.cos(6*Fe+ve)+.026*Math.sin(15*Fe)-.042*ve*ve-.097)*(.5+.5*de),Je=Ht.smoothstep(Le,.16,.39),ht=.012*Math.sin(11*Fe+5*de),ft=-1.125+.072*ve+Je*(.041-.014*_e+ht+ve*(.047-.021*_e-.021*ge)),[Bt,Ct]=H(m0,Fe,ft);I.setXYZ(ie,Bt,Le,Ct)}q.computeVertexNormals(),w.push(q);const T=new kn,j=new N,W=new N;for(let ie=0;ie<I.count;ie+=3){T.setFromAttributeAndIndices(I,ie,ie+1,ie+2),T.getNormal(j);const he=j.x*m0.cx+j.z*m0.cz,de=Math.max(he,Math.abs(j.x*m0.ax+j.z*m0.az),j.y,0),ve=Math.floor(T.getArea()*de*2130*Math.sqrt(L)+y());for(let ge=0;ge<ve;ge++){W.lerpVectors(T.a,T.b,y()).lerp(T.c,1-Math.sqrt(y()));const[,_e]=et(m0,W.x,W.z),Fe=Math.min(z(y,.052,.085),.87*(_e+1.222),.87*(W.y-.153));if(Fe<.036)continue;const We=Pt(y,y()<.24?2:0).multiplyScalar(z(y,.86,1.53)+.32*W.y);if(nt(u,W.x,W.y,W.z,z(y,.34,2.57),y()*6.28,y()*6.28,Fe,We),W.y>1.13&&he>.2&&M()<.012)for(let Le=0;Le<4;Le++)nt(f,W.x,W.y,W.z,M()*6,Le*2.4,M()*6,.036,new Ne(.87,.081,.018))}}const V=$e(23302196),Z=Mo.lamp,O=d.geo.getAttribute("position");for(const[ie,he,de]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let ve=0;ve<46;ve++){const[ge,_e]=H(m0,ie+z(V,-.036,.036),he+z(V,-.018,.018)),Fe=z(V,.54,1.18)*de;un.set(-z(V,.16,1.08),2.4*ve,z(V,-.3,.3),"YXZ"),as.compose(na.set(ge,.104,_e),Es.setFromEuler(un),Ds.setScalar(Fe));let We=!0;for(let Le=0;Le<O.count;Le++){W.fromBufferAttribute(O,Le).applyMatrix4(as);const[Je,ht]=et(m0,W.x,W.z),ft=.094*Fe*Math.abs(O.getY(Le));if(ht-ft<-1.239||ht+ft>-.856||Math.hypot(Je-Z.s,ht-Z.o)<.096+ft||W.y-ft<.168&&(Je-ft<.982||ht-ft<-1.218||ht+ft>-1.032)){We=!1;break}}We&&d.add(as,Pt(V,2).multiplyScalar(z(V,.71,1.85)))}const K=(ie,he,de)=>{const[ve,ge]=H(m0,ie,he);return new N(ve,de,ge)},me=$e(22872330),re=new N,fe=(ie,he,de,ve)=>R(ie.x,ie.y,ie.z,he.x,he.y,he.z,de,ve);let ue=K(1.88,-1.146,.096);for(const[ie,he,de,ve]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[1.848,-1.073,1.288,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const ge=K(ie,he,de);fe(ue,ge,.015,.011),ue=ge;for(let _e=0;_e<4;_e++){const Fe=ie-ve*(1-.45*_e),We=_e===0?-.963:z(me,-1.09,-.976),Le=K(Fe,We,de+z(me,-.075,.156));fe(ge,Le,.007,.003);for(let Je=0;Je<Math.round(48*L);Je++)re.lerpVectors(ge,Le,me()),nt(l,re.x,re.y,re.z,me()*3,2.4*Je,me()*6,z(me,.038,.081),Pt(me).multiplyScalar(z(me,.92,1.64)));if(_e===0&&(de<.4||de>1.2))for(let Je=0;Je<9;Je++)re.lerpVectors(ge,Le,z(me,.7,1)),nt(f,re.x,re.y,re.z,2.4*Je,me()*6,me()*6,z(me,.023,.043),new Ne(.92,z(me,.035,.14),.012))}}}for(const y of fn){const[M,q,I,T]=y;for(let j=0;j<3800*L;j++){const W=n(),V=n(),Z=ie=>(1-V)*(M[ie]+(q[ie]-M[ie])*W)+V*(T[ie]+(I[ie]-T[ie])*W),O=Z(0),K=Z(1),me=z(n,-.38,.38),re=n()*6.28,fe=z(n,.035,.076),ue=Pt(n,2);Math.hypot(O+154.68,K-61.42)<.445||nt(m,O,.098,K,me,re,0,fe,ue)}}for(const y of[-1,1]){const[M,q]=H(Ot,-1.55,y*1.34);for(let j=0;j<24;j++)nt(c,M,mt+.08,q,-z(Rt,.14,.83),j*2.4,0,z(Rt,.65,1.42),Pt(Rt,0));const[I,T]=H(Ot,A0-1.65,y*.83);A.obox(I,T,1,0,.013,.013,2.82,3.46),ne(I,2.78,T,.36,325,1,l,.075);for(let j=0;j<6;j++){const W=j*2.39;for(let V=0;V<11;V++)nt(l,I+Math.cos(W)*.22,2.73-V*.05,T+Math.sin(W)*.22,2.1,W+V,0,.135,Pt(Rt,0))}}le(-122.57,81.95,7.1),F(-138.07,82.45,4.3,2.2,!0),F(-142.07,86.45,5.7,3.4,!1),F(-139.07,98.45,5.5,2.6,!1);for(const[y,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])we(y,M,2.6);be(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const M=y/32,q=-138.39+M*3.68,I=90.36+M*8.22;ne(q,z(Rt,1.27,1.48),I,z(Rt,.21,.32),90,1,l,.085,{col:()=>new Ne(.71,.024,.04),frac:.085,sc:f,size:.057})}be(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)ne(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,l,.08,{col:()=>new Ne(.71,.024,.04),frac:.09,sc:f,size:.055});be(-135.95,83.3,-125,82.1,1.15,.65),be(-124.9,82.1,-118.3,83.5,1.14,.69),be(-118.2,86.22,-117.1,93.57,1.04,.85),be(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])we(y,M,2.38);F(-112.4,84.9,5.7,3.3,!1),le(-111.8,89.3,8.7),Pe(-115.2,86.8,5.4);const ze=$e(23612202);for(const y of[-1,1]){const M=(W,V,Z)=>{const[O,K]=H(Ce,c0.a0+W,y*V);return[O,qe+Z,K]},q=M(.58,1.18,0),I=M(.26,1.09,1.19),T=M(.205,.99,2.28);R(...q,...I,.031,.019),R(...I,...T,.019,.013);const j=y>0?6:3;for(let W=0;W<j;W++){const V=.24+.77*W/(j-1),Z=y>0&&(W===2||W===4||W===5),O=M(.095,V+.08,2.47+ze()*.055),K=M(-.21,V,Z?2.74+ze()*.26:2.45+ze()*.12);R(...T,...O,.01,.007),R(...O,...K,.007,.004);const me=M(-.25,V-.08,K[1]-qe-.16);R(...K,...me,.004,.002);for(const[re,fe]of[[O,K],[K,me]])for(let ue=0;ue<29*L;ue++){const ie=ze(),he=re[0]+ie*(fe[0]-re[0]),de=re[1]+ie*(fe[1]-re[1]),ve=re[2]+ie*(fe[2]-re[2]);nt(l,he,de,ve,ze()*3,ue*2.4,ze()*6,z(ze,.064,.125),Pt(ze,1).multiplyScalar(z(ze,.78,1.68))),Z&&ue%4===0&&nt(i,he,de,ve,ze()*6,ze()*6,ze()*6,.078,no(ze))}}}const ke=$e(2361),Ie=(y,M,q=.065)=>{const[I,T]=H(Ce,c0.a1-q,y);return[I,qe+M,T]},He=Ie(-.74,.65),Ve=Ie(-.49,1.06);R(...Ie(-1.09,0,.2),...He,.026,.018),R(...He,...Ve,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const M=Ie(y*.78-.13,z(ke,1.43,1.89)),q=Ie(y,z(ke,1.94,2.24),.1);R(...Ve,...M,.008,.005),R(...M,...q,.005,.002);for(let I=0;I<42*L;I++){const T=ke(),j=M[0]+T*(q[0]-M[0]),W=M[1]+T*(q[1]-M[1]),V=M[2]+T*(q[2]-M[2]);nt(l,j,W,V,ke()*3,I*2.4,ke()*6,z(ke,.055,.098),Pt(ke,1))}}const Qe=(y,M,q,I,T,j,W)=>{const V=M<0||y<0,Z=V?.138:.385,O=$e(W),K=new go(1,3),me=K.getAttribute("position"),re=he=>Math.sign(he)*Math.pow(Math.abs(he),V?.47:.86),fe=Z+T*.42;for(let he=0;he<me.count;he++){const de=me.getX(he),ve=me.getY(he),ge=me.getZ(he),_e=Math.sin(8*de+4*ve+12*ge+W),Fe=M+I*re(ge),[We,Le]=H(kt,-y+q*re(de)+.0101*Fe,Fe);me.setXYZ(he,We,fe+T*re(ve)*(.58+.045*_e),Le)}K.computeVertexNormals(),w.push(K);const ue=new N,ie=new N;for(let he=0;he<j*L;he++){const de=3*Math.floor(O()*me.count/3);if(ue.fromBufferAttribute(me,de).lerp(ie.fromBufferAttribute(me,de+1),O()),ue.lerp(ie.fromBufferAttribute(me,de+2),1-Math.sqrt(O())),ue.y<(V?.198:Z+.004))continue;const ve=Ht.smoothstep(ue.y,fe,Z+T),ge=Pt(O,1).multiplyScalar(z(O,.65,1.28)+.46*ve);V||ge.multiplyScalar(.68),ge.r*=1.18+.3*ve,nt(u,ue.x,ue.y,ue.z,z(O,.25,1.82),he*2.4,O()*6.28,z(O,.036,V?.063:.074),ge)}};Qe(1.128,-1.347,.162,.382,.235,2950,28001),Qe(1.38,-1.128,.205,.161,.224,1820,28002),Qe(1.17,1.27,.16,.22,.13,400,29671),Qe(1.46,1.55,.21,.18,.16,460,29672),Qe(1.23,1.91,.19,.22,.19,510,29673);for(const[y,[M,q,I,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Qe(-1.15,M,I,q,T,610,21970+y);const Ze=$e(2197),Ge=$e(2799),Oe=[],je=(y,M,q)=>{const[I,T]=H(kt,y+.0101*M,M);return new N(I,q,T)},gt=(y,M,q)=>{R(y.x,y.y,y.z,M.x,M.y,M.z,q?.005:.009,.002,q?k:Oe);const I=new N,T=Math.round((q?16:24)*L);for(let j=0;j<T;j++){I.lerpVectors(y,M,.09+.91*(j+1)/T);const W=q?z(Ge,.22,1.44):z(Ge,1.32,2.68),V=q?z(Ge,.031,.068):z(Ge,.075,.148),Z=Pt(Ge,1).multiplyScalar(z(Ge,.54,1.26));q?Z.multiply(new Ne(1.74,1.11,1.44)):Z.multiply(new Ne(1.48,1.23,1.06)),nt(q?u:l,I.x,I.y,I.z,W,2.4*j,Ge()*6.28,V,Z)}};for(let y=0;y<28;y++){const M=-1.53+y*.112,q=je(1.15,M,.115),I=je(z(Ze,1.1,1.19),M,z(Ze,.19,.28));R(q.x,q.y,q.z,I.x,I.y,I.z,.014,.009);for(let T=0;T<6;T++){const j=je(z(Ze,1.01,1.3),M+z(Ze,-.096,.096),z(Ze,.34,.43)+.027*Math.cos(y*.45));gt(I,j,!0)}}const Ft=y=>C(y.map(([M,q,I,T])=>{const j=je(M,q,I),[W,V]=et(Ce,j.x,j.z);return[W,V,I,T]}),Oe),Nt=[Ft([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ft([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ft([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ft([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ft([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ft([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const e0=$e(21972799);for(const[y,M]of Nt.entries()){const q=y===0?11:31;for(let I=0;I<q;I++){const T=M.getPointAt((y===0?.59:.38)+(y===0?.41:.62)*I/(q-1)),[j,W]=et(kt,T.x,T.z),V=je(z(Ze,1.38,1.66),W+z(Ze,-.13,.13),T.y+z(Ze,-.33,.26));gt(T,V,!1);const Z=T.clone().lerp(V,.64);gt(Z,je(j-.0101*W-.12,W+z(Ze,-.16,.16),V.y+.14),!1);const O=2+Math.floor(4*e0());for(let K=0;K<O;K++){const me=T.clone().lerp(V,z(e0,.22,.98)),re=je(z(e0,1.26,1.62),W+z(e0,-.12,.12),me.y+z(e0,-.23,.09));gt(me,re,!1)}}}{const y=sn.walls.find(fe=>fe.id===Mo.sign.wall),[M,q]=y.points,I=Gt(M,[q[0]-M[0],q[1]-M[1]]),T=(fe,ue,ie)=>{const[he,de]=H(I,fe,-y.thickness/2-ie);return new N(he,ue,de)},j=$e(23422286),W=$e(22862342),V=(fe,ue,ie,he,de)=>{R(fe.x,fe.y,fe.z,ue.x,ue.y,ue.z,ie,he);const ve=new N;for(let ge=0;ge<Math.round(de*L);ge++){ve.lerpVectors(fe,ue,j());const _e=Pt(j,1).multiplyScalar(z(j,.85,1.72));nt(l,ve.x,ve.y,ve.z,z(j,.44,2.62),ge*2.4,z(j,-.8,.8),z(j,.041,.083),_e)}},Z=T(1.76,.064,.29),O=T(1.65,.52,.139),K=T(1.71,.93,.115),me=T(1.44,1.34,.136);V(Z,O,.026,.019,8),V(O,K,.019,.014,16),V(K,me,.014,.009,25);const re=[[me,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[me,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[K,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[O,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[fe,ue]of re){let ie=fe;for(const[he,[de,ve]]of ue.entries()){const ge=T(de,ve,z(j,.11,.195));V(ie,ge,.009-.0014*he,.006-.001*he,he===0?19:10);const _e=T(de+.04,ve+z(j,-.07,.054),z(j,.2,.26));V(ge,_e,.003,.001,12);const Fe=ve>1?5:3;for(let We=0;We<Fe;We++){const Le=ie.clone().lerp(ge,(We+.5)/Fe),[Je]=et(I,Le.x,Le.z),ht=T(Je+z(W,-.035,.075),Math.min(1.51,Le.y+z(W,-.108,.072)),z(W,.206,.312));V(Le,ht,.003,.001,29)}ie=ge}}for(let fe=0;fe<52;fe++){const ue=T(z(j,1.42,1.95),.07,z(j,.255,.36)),ie=T(z(j,1.16,2.17),z(j,.24,.56),z(j,.15,.56));V(ue,ie,.007,.002,23)}}{const y=$e(228719);for(const[M,q]of[[-.756,.176],[-.851,.206],[-1.024,.189],[-1.149,.217],[-1.26,.18]])for(let I=0;I<9;I++){const[T,j]=H(vt,M+z(y,-.021,.021),z(y,-.974,-.935)),[W,V]=H(vt,M+z(y,-.046,.046),z(y,-.99,-.91)),Z=q+z(y,-.042,.017);R(T,0,j,W,Z,V,.0025,.001);const O=Math.round(10*Math.sqrt(L)),K=y()*6.28;for(let me=0;me<O;me++){const re=.33+.67*(me+1)/O,fe=z(y,.038,.064);for(const ue of[0,Math.PI]){const ie=Pt(y,2).multiplyScalar(.89+.69*re);nt(l,T+(W-T)*re,Z*re,j+(V-j)*re,z(y,.48,1.54),K+ue+me*1.46,z(y,-.45,.45),fe*(1.23-.42*re),ie)}}}}{const y=$e(21962287),M=$e(22872197),q=(re,fe,ue)=>{const[ie,he]=H(vt,re,-ue);return new N(ie,fe,he)},I=(re,fe,ue,ie)=>R(re.x,re.y,re.z,fe.x,fe.y,fe.z,ue,ie),T=q(1.13,.31,.34),j=q(1.19,1.39,.27),W=q(1.04,1.67,.236),V=q(.82,2.08,.268);I(T,j,.032,.022),I(j,W,.022,.016),I(W,V,.016,.011);const Z=[[V,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[V,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[W,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[V,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[V,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[W,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[re,fe]of Z){let ue=re;for(const[ie,[he,de]]of fe.entries()){const ve=q(he,de,z(y,.295,.359));I(ue,ve,.011-.0015*ie,.009-.0014*ie);const ge=de>2.3?10:4;for(let _e=0;_e<ge;_e++){const Fe=ue.clone().lerp(ve,(_e+.5)/ge),We=q(he+z(y,-.018,.098),de+z(y,Math.abs(he)<.46?-.01:-.075,.132),z(y,.326,.459));I(Fe,We,.004,.0018);const Le=new N;for(let ht=0;ht<Math.round(9*L);ht++)Le.lerpVectors(Fe,We,M()),nt(l,Le.x,Le.y,Le.z,z(M,.42,2.41),ht*2.4,M()*6.28,z(M,.048,.103),Pt(M,1));if(_e%4===0)continue;const Je=no(M);for(let ht=0;ht<Math.round(13*L);ht++)Le.lerpVectors(Fe,We,z(M,.42,1)),nt(i,Le.x,Le.y,Le.z,M()*6,M()*6,M()*6,z(M,.027,.059),Je.clone().multiplyScalar(z(M,.65,1.34)))}ue=ve}}const O=$e(228741),K=$e(219641),me=[[V,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[V,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[W,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[W,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[V,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[V,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[V,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[re,fe]of me){let ue=re;for(const[ie,he]of fe){const de=q(ie,he,z(O,.355,.452));I(ue,de,ue===re?.016:.01,.007);for(let ve=0;ve<8;ve++){const ge=ue.clone().lerp(de,(ve+.5)/8),[_e]=et(vt,ge.x,ge.z),Fe=z(O,-.132,.205),We=q(_e+z(O,-.094,.094),Math.max(Math.abs(_e)<.6?2.56:0,ge.y+Fe),z(O,.367,.592));I(ge,We,.004,.0015);const Le=new N;for(let Je=0;Je<Math.round(24*L);Je++)Le.lerpVectors(ge,We,K()),nt(l,Le.x,Le.y,Le.z,z(K,.32,2.7),Je*2.4,K()*6,z(K,.046,.091),Pt(K).multiplyScalar(z(K,.86,1.72)));if(O()<.17)for(let Je=0;Je<6;Je++)Le.lerpVectors(ge,We,z(K,.7,1)),nt(i,Le.x,Le.y,Le.z,K()*6,K()*6,K()*6,z(K,.026,.051),no(K))}ue=de}}}{const y=$e(22872196),M=new go(1,7),q=M.getAttribute("position"),I=K=>Math.sign(K)*Math.pow(Math.abs(K),.58);for(let K=0;K<q.count;K++){const me=q.getX(K),re=q.getY(K),fe=q.getZ(K),ue=.014*Math.sin(13*me+9*fe+8*re),ie=I(re),he=.068*Math.sin(5*me+1.7*fe)+.044*Math.cos(8*fe-3*me),de=.86+.545*ie+(.5+.5*ie)*he,ve=Ht.smoothstep(ie,-.96,-.08),ge=Ht.smoothstep(de,.427,.62),_e=ge*Ht.smoothstep(me,-.14,.75),Fe=1.145+.125*ve+I(me)*(.47+.111*ve+ue-.055*ie*ie)+_e*(.269-.062*ie+.026*Math.cos(8*fe+4*re)),We=-.56-.04*ve+I(fe)*(.291+.024*ve+ue-.052*ie*ie)-ge*(.042+.029*Math.max(0,-fe))-.026*_e,[Le,Je]=H(vt,Fe,We);q.setXYZ(K,Le,de,Je)}M.computeVertexNormals(),w.push(M);const T=new N,j=new N,W=K=>{const me=3*Math.floor(K()*q.count/3);T.fromBufferAttribute(q,me).lerp(j.fromBufferAttribute(q,me+1),K()),T.lerp(j.fromBufferAttribute(q,me+2),1-Math.sqrt(K()))};for(let K=0;K<Math.round(4900*L);K++){if(W(y),T.y<.522)continue;const me=Ht.smoothstep(T.y,.34,1.4),re=Pt(y,2).multiplyScalar(z(y,.75,1.46)+me*.69);nt(l,T.x,T.y,T.z,z(y,.12,2.36),K*2.4,y()*6.28,z(y,.052,.082),re)}const V=$e(22872143);for(let K=0;K<38;K++){const me=.783+.835*(K+V())/38,re=.303*Ht.smoothstep(me,1.4,1.61),[fe,ue]=H(vt,me,z(V,-.909,-.849)),[ie,he]=H(vt,me+re+z(V,-.07,.117),z(V,-.995,-.944)),de=z(V,.524,.736),ve=.471;R(fe,.349,ue,fe,ve,ue,.006,.004),R(fe,ve,ue,ie,de,he,.004,.002);for(let ge=0;ge<Math.round(37*L);ge++){const _e=V(),Fe=Pt(V,V()<.44?2:0).multiplyScalar(z(V,.82,1.51));nt(u,fe+_e*(ie-fe),ve+_e*(de-ve),ue+_e*(he-ue),z(V,.31,2.24),ge*2.4,V()*6,Math.min(.82*(ve+_e*(de-ve)-.425),z(V,.043,.079)),Fe)}}const Z=$e(21962286);for(let K=0;K<340;K++){W(Z);const[me,re]=et(vt,T.x,T.z);if(T.y<.76||me>.89||re>-.51)continue;const[fe,ue]=H(vt,Math.max(.592,me-z(Z,.08,.175)),re-.066),ie=T.y+z(Z,-.018,.131);R(T.x,T.y,T.z,fe,ie,ue,.005,.002);for(let he=0;he<Math.round(15*L);he++){const de=Z();nt(u,T.x+(fe-T.x)*de,T.y+(ie-T.y)*de,T.z+(ue-T.z)*de,z(Z,.27,2.1),he*2.4,Z()*6,z(Z,.045,.073),Pt(Z,2))}if(K%2)for(let he=0;he<5;he++)nt(f,fe,ie,ue,Z()*6,he*2.4,Z()*6,z(Z,.023,.045),new Ne(.48,.62,1))}const O=$e(21962327);for(let K=0;K<192;K++){W(O);const[me,re]=et(vt,T.x,T.z);if(T.y<.55||re>-.77&&T.y<1.25)continue;const[fe,ue]=H(vt,me+z(O,-.024,.024),Math.max(-1.023,re-(re<-.77?.044:.016))),ie=T.y+z(O,.012,.061);R(T.x,T.y,T.z,fe,ie,ue,.004,.002);const he=3+Math.floor(O()*4);for(let de=0;de<he;de++){const ve=z(O,.68,1.25),ge=new Ne(.49*ve,.63*ve,.99*ve);nt(f,fe,ie,ue,z(O,.15,2.45),de*2.4+K,O()*6.28,z(O,.021,.044),ge)}}}{const y=vt,M=$e(21962287),q=new go(1,4),I=q.getAttribute("position"),T=ue=>Math.sign(ue)*Math.pow(Math.abs(ue),.66);for(let ue=0;ue<I.count;ue++){const ie=I.getX(ue),he=I.getY(ue),de=I.getZ(ue),ve=.018*Math.sin(7*ie+9*de+5*he),ge=1-.24*Ht.smoothstep(he,-.36,.91),[_e,Fe]=H(y,-1-.035*he+T(ie)*(.251+ve)*ge,-.43+T(de)*(.134+ve)*ge);I.setXYZ(ue,_e,.815+T(he)*(.462+ve)-.044*ie+.028*de,Fe)}q.computeVertexNormals(),w.push(q);const j=q.getAttribute("normal"),W=new N,V=new N,Z=new N,O=new N,K=new N,me=new N,re=new g0,fe=new kn;for(let ue=0;ue<I.count;ue+=3){fe.setFromAttributeAndIndices(I,ue,ue+1,ue+2),Z.fromBufferAttribute(j,ue);const ie=-Z.x*y.cx-Z.z*y.cz,he=.18+.82*Ht.smoothstep(ie,-.45,.68),de=Math.floor(fe.getArea()*he*2950*Math.sqrt(L)+M());for(let ve=0;ve<de;ve++){if(W.lerpVectors(fe.a,fe.b,M()).lerp(fe.c,1-Math.sqrt(M())),W.y<.458)continue;O.set(0,1,0),Math.abs(Z.y)>.94&&O.set(1,0,0),O.cross(Z).normalize().applyAxisAngle(Z,M()*Math.PI);const ge=Ht.smoothstep(W.y+z(M,-.108,.108),.68,1.32),_e=Pt(M,2).multiplyScalar(z(M,1.02,1.83)+.84*ge);_e.r*=1.24+.32*ge,W.y>1.17&&M()<.1&&_e.setRGB(.68,.155,.041);for(const Fe of[-1,1])K.copy(O).multiplyScalar(Fe).addScaledVector(Z,z(M,.32,1.04)),K.y+=z(M,-.19,.26)+.83*ge,K.normalize(),me.crossVectors(K,Z).normalize().applyAxisAngle(K,z(M,-.52,.52)),re.makeBasis(me,K,V.crossVectors(me,K)),re.scale(V.setScalar(z(M,.036,.062+.007*ge))).setPosition(W),u.add(re,_e.clone().multiplyScalar(z(M,.83,1.21)))}}}const st=[l.build("leaves"),u.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),d.build("blades"),m.build("lawn-tufts"),g.build("fallen-petals"),v.build("dry-leaves"),S.build("herbs"),_t.build("elena-straps")];if(A.vertexCount){const y=new ct(A.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of st)y&&r.add(y);const pt=(y,M,q)=>{if(!y.length)return;const I=$o(y),T=new ct(I,M);T.castShadow=!0,T.receiveShadow=!0,T.name=q,r.add(T)};return pt(k,e.bark,"trunks"),x.length&&pt(x,ln(new Ne(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Oe.push(...X),pt(Oe,ln(new Ne(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),pt(E,e.palmBark,"palm-trunks"),pt(D,e.foliageCore,"hedge-cores"),pt(w,e.foliageCore,"foliage-cores"),pt(b,e.soilMound,"soil-mounds"),{group:r,obstacles:U,emitters:B}}function $o(e){const t=[],o=[],a=[],s=[];for(const n of e){const l=(n.index,n),u=t.length/3,c=l.getAttribute("position"),i=l.getAttribute("normal"),f=l.getAttribute("uv");for(let h=0;h<c.count;h++)t.push(c.getX(h),c.getY(h),c.getZ(h)),i?o.push(i.getX(h),i.getY(h),i.getZ(h)):o.push(0,1,0),f?a.push(f.getX(h),f.getY(h)):a.push(0,0);if(l.index)for(let h=0;h<l.index.count;h++)s.push(l.index.getX(h)+u);else for(let h=0;h<c.count;h++)s.push(u+h);n.dispose()}const r=new V0;return r.setAttribute("position",new Vt(t,3)),r.setAttribute("normal",new Vt(o,3)),r.setAttribute("uv",new Vt(a,2)),r.setIndex(t.length/3>65535?new e1(s,1):new t1(s,1)),r.computeBoundingSphere(),r}let u0=[],es=[];function N0(e,t,o,a,s=28){const r=new s1(e.map(([n,l])=>new o0(n,l)),s);return r.translate(t,o,a),r}function aa(e,t,o=0){for(const a of L0)if(Ao(a,e,t).d<=a.hw+o)return!0;for(const a of x0)if(z0(a,e,t,o))return!0;return e>it.x0-o&&e<it.x1+o&&t>it.z0-o&&t<it.z1+o}function Bc(){const e=[];for(const o of L0)for(const a of Li(o,o.front))e.push([S0(a)]);e.push([S0(Lt(Ce,-2.6,k0+.01,-Ye-.3,Ye+.3))]);for(const{side:o,bays:a}of ds)for(const s of a)e.push([S0(Lt(Ce,s-Ho/2-.04,s+Ho/2+.04,o*(Ye+.25),o*(Ye+Cs+.12)))]);e.push([S0(Lt(Ce,Yt.a0,Yt.a1,-Yt.hw,Yt.hw))]),e.push([S0(Lt(Ce,c0.a0-.01,c0.a1+.3,-1.7-.32,c0.hw+.32))]),e.push([S0(Lt(Kt,-1,b0+1.05,-qt-.3,qt+.3))]),e.push([S0([[it.x0,it.z0],[it.x1,it.z0],[it.x1,it.z1],[it.x0,it.z1]])]);for(const o of fn)e.push([S0(o)]);e.push([S0(f1)]),e.push([S0(Lt(_s,-.4,4.55,-.6,.6))]),e.push([S0(Lt(Ot,-1.2,A0+1.3,-1.65,1.65))]);const t=[];for(let o=0;o<20;o++)t.push([-145.08+Math.cos(o/20*Math.PI*2)*3.2,52.69+Math.sin(o/20*Math.PI*2)*3.2]);return e.push([S0(t)]),e}function S0(e){const t=e.map(s=>[s[0],s[1]]),o=t[0],a=t[t.length-1];return(o[0]!==a[0]||o[1]!==a[1])&&t.push([o[0],o[1]]),t}function Ba(e,t,o){for(const a of e){if(!ro(t,o,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)ro(t,o,a[r])&&(s=!0);if(!s)return!0}return!1}function Z0(e){return(t,o,a,s,r,n,l)=>{const u=(o+a)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*c,f=e.p[1]+e.d[1]*u+e.n[1]*c;t.obox(i,f,e.d[0],e.d[1],Math.abs(a-o),Math.abs(r-s),n,l)}}function Hc(e,t,o,a,s,r){const n=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=n(o,.02),u=n(a,.02),c=n(a,r),i=n(o,r),f=s-r*.38;e.awning.quad([l[0],s,l[1]],[i[0],f,i[1]],[c[0],f,c[1]],[u[0],s,u[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const h=Z0(t);for(const p of[o+.05,a-.05])h(e.ironB,p-.01,p+.01,0,r,f-.02,f)}function Oc(e,t,o,a,s){const r=Z0(t),n=s/2;lo(e,r,o,.85,a+.1,a+2.15),r(e.timberDark,o-n,o+n,0,.95,a-.12,a);for(const d of[o-n+.1,o,o+n-.1])r(e.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(e.timber,o-n,o+n,.88,.95,a+.95,a+1);for(let d=o-n+.04;d<=o+n-.03;d+=.12)r(e.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(e.timber,o+d*n-.035,o+d*n+.035,0,.95,a+.95,a+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,o+d*n-.009,o+d*n+.009,m-.009,m+.009,a,a+.95)}const l=(d,m)=>[t.p[0]+t.d[0]*d+t.n[0]*m,t.p[1]+t.d[1]*d+t.n[1]*m],u=a+2.55,c=l(o-n-.15,0),i=l(o+n+.15,0),f=l(o+n+.15,1.15),h=l(o-n-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([h[0],u-.42,h[1]],[f[0],u-.42,f[1]],[i[0],u,i[1]],[c[0],u,c[1]],[0,0],[s+.3,0],[s+.3,p],[0,p]),e.soffit.quad([c[0],u-.05,c[1]],[i[0],u-.05,i[1]],[f[0],u-.46,f[1]],[h[0],u-.46,h[1]]),r(e.terra,o-n-.15,o+n+.15,1.08,1.15,u-.5,u-.42);for(const d of[-1,1])r(e.timberDark,o+d*(n+.05)-.05,o+d*(n+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,o+d*(n+.05)-.04,o+d*(n+.05)+.04,0,.08,u-1.1,u-.42)}function Yc(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const o=new vn(e);return o.colorSpace=ua,o.anisotropy=4,dt({key:"elena-lion",physical:!0,params:{map:o},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Un(e,t,o,a,s=e.pane){const r=a-.51,[n,l]=H(t,o,0);for(const u of[-.077,.077])for(const c of[-.077,.077])Ke(e.ironB,t,o+u-.006,o+u+.006,c-.006,c+.006,r,r+.245);if(t===Ce){u0.push(N0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,l));for(const[f,h]of[[.252,.132],[.28,.084],[.345,.019]])u0.push(new jo(h,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,l));const u=Lt(t,o-.074,o+.074,-.074,.074);for(let f=0;f<u.length;f++){const[h,p]=u[f],[d,m]=u[(f+1)%u.length];s.quad([h,r,p],[d,r,m],[d,r+.244,m],[h,r+.244,p])}e.ironB.horizontal(Lt(t,o-.083,o+.083,-.083,.083),r+.244,!1);let c=Lt(t,o-.09,o+.09,-.09,.09),i=r-.012;for(const[f,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=Lt(t,o-f,o+f,-f,f);for(let d=0;d<4;++d){const m=(d+1)%4;e.ironB.quad([c[d][0],i,c[d][1]],[c[m][0],i,c[m][1]],[p[m][0],r-h,p[m][1]],[p[d][0],r-h,p[d][1]])}c=p,i=r-h}e.ironB.horizontal(c,i,!1)}else Ke(e.pane,t,o-.074,o+.074,-.074,.074,r,r+.245);Ke(e.ironB,t,o-.09,o+.09,-.09,.09,r-.012,r+.01),u0.push(N0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,l)),t===Ce?u0.push(N0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,l)):u0.push(N0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,l))}function Ha(e,t,o,a,s,r,n,l){const u=[t.d[0]*Math.cos(n)*l+t.n[0]*Math.sin(n),t.d[1]*Math.cos(n)*l+t.n[1]*Math.sin(n)],c=t.p[0]+t.d[0]*o+t.n[0]*.03,i=t.p[1]+t.d[1]*o+t.n[1]*.03,f=c+u[0]*(a/2),h=i+u[1]*(a/2),p=[u[0]*l,u[1]*l];e.timber.obox(f,h,p[0],p[1],a,.035,s,s+.06),e.timber.obox(f,h,p[0],p[1],a,.035,r-.06,r);for(const d of[-1,1])e.timber.obox(f+u[0]*d*(a/2-.025),h+u[1]*d*(a/2-.025),p[0],p[1],.05,.035,s,r);for(let d=s+.08;d<r-.08;d+=.055)e.timber.obox(f,h,p[0],p[1],a-.08,.026,d,d+.035)}function C0(e,t,o,a,s,r,n,l=e.timber){t(l,o,o+.05,n,n+.035,s,r),t(l,a-.05,a,n,n+.035,s,r),t(l,o,a,n,n+.035,s,s+.06),t(l,o,a,n,n+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)t(l,o+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function dn(e,t,o,a,s,r,n,l=!1){const u=a/2+.06,c=.016,i=l?-.005:.01;for(let f=o-u+.05;f<=o+u-.04;f+=.105)t(e.ironG,f-c/2,f+c/2,n-c,n,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])t(e.ironG,o-u,o+u,n-c*1.4,n+.004,f-.012,f+.012),t(e.ironG,o-u-.01,o-u+.01,i,n,f-.01,f+.01),t(e.ironG,o+u-.01,o+u+.01,i,n,f-.01,f+.01);if(l)for(const f of[o-u,o+u])t(e.ironG,f-.008,f+.008,n-c,n,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)t(e.ironG,o-u-.008,o-u+.008,.02,n,f-.008,f+.008),t(e.ironG,o+u-.008,o+u+.008,.02,n,f-.008,f+.008);t(e.painted,o-u-.08,o+u+.08,0,n+.07,r+.03,r+.1),t(e.painted,o-u-.04,o+u+.04,0,n+.04,r+.1,r+.15),t(e.terra,o-u-.05,o+u+.05,0,n+.05,s-.1,s-.03)}let on=[];function C1(e,t,o,a){e({obox:(r,n,l,u,c,i,f)=>on.push([r,n,f,a])},t-.01,t+.01,0,.002,o,o+.01)}function lo(e,t,o,a,s,r){const n=a/2;C1(t,o,s-.11,n+.08);const l=.17;t(e.glass,o-n,o+n,-.02,.006,s,r),t(e.painted,o-n-.12,o-n,0,l,s-.02,r+.12),t(e.painted,o+n,o+n+.12,0,l,s-.02,r+.12),t(e.painted,o-n-.12,o+n+.12,0,l,r,r+.12),t(e.painted,o-n-.17,o+n+.17,0,l-.03,r+.12,r+.17),t(e.timberDark,o-.02,o+.02,0,.02,s,r),t(e.timberDark,o-n,o+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),t(e.terra,o-n-.14,o+n+.14,0,l+.07,s-.06,s),t(e.painted,o-n-.1,o+n+.1,0,l-.02,s-.11,s-.06)}function Xc(e,t,o,a,s){const r=a/2,n=2.12,l=s()<.7?e.timber:e.timberDark;t(l,o-r,o+r,-.04,0,0,n);const u=a>1.15?2:1,c=a/u;for(let i=0;i<u;i++){const f=o-r+i*c;for(let h=0;h<3;h++){const p=.18+h*.64;t(l,f+.09,f+c-.09,0,.022,p,p+.52)}t(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,o-r-.09,o-r,-.04,.1,0,n+.09),t(e.timberDark,o+r,o+r+.09,-.04,.1,0,n+.09),t(e.timberDark,o-r-.09,o+r+.09,-.04,.1,n,n+.09),t(e.painted,o-r-.24,o-r-.09,0,.2,0,n+.24),t(e.painted,o+r+.09,o+r+.24,0,.2,0,n+.24),t(e.painted,o-r-.24,o+r+.24,0,.2,n+.09,n+.24),t(e.terra,o-r-.05,o+r+.05,0,.34,0,.11),t(e.ceramic,o+r+.32,o+r+.54,0,.015,1.55,1.72),t(e.coir,o-r+.08,o+r-.08,.36,.86,0,.018),t(e.timberDark,o-r+.06,o+r-.06,.34,.36,0,.02),t(e.painted,o-r-.4,o-r-.32,0,.025,1.18,1.28),t(e.painted,o-r-.385,o-r-.335,0,.012,1.28,2.2),s()<.55&&(t(e.ironG,o+r+.3,o+r+.58,0,.1,1,1.32),C1(t,o+r+.44,1,.13),t(e.ironB,o+r+.34,o+r+.54,.1,.106,1.24,1.26))}function I1(e,t,o,a){t(e.painted,o-.13,o+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)t(e.ironB,o-.1,o+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ra(e,t,o,a){t(e.painted,o-.045,o+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)t(e.ironB,o-.06,o+.06,0,.05,s,s+.03);t(e.painted,o-.05,o+.12,.04,.16,0,.14),t(e.painted,o-.11,o+.11,0,.2,a-.22,a-.12),t(e.painted,o+.16,o+.42,0,.09,.55,.88)}function G1(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function Zc(e,t,o){const a=Z0(t),s=(p,d,m=0)=>[t.p[0]+p*t.d[0]+m*t.n[0],d,t.p[1]+p*t.d[1]+m*t.n[1]],r=o?3.01:3.45,n=o?5.035:4.62,l=.1,u=-.17,c=o?.84:.76,i=o?.11:.98,f=i+c+(o?.3:.18),h=(p,d,m,w=m,b=t.H)=>{e.stucco.quadUV(s(d,w),s(p,m),s(p,b),s(d,b),[t.len-d,w],[t.len-p,m],[t.len-p,b],[t.len-d,b])};h(0,t.len,-.02,-.02,r),h(0,i,r),h(i+c,f,r),h(f+c,t.len,r);for(const p of[i,f]){const d=p+c;e.stucco.quad(s(p,r,u),s(p,r),s(p,n),s(p,n,u)),e.stucco.quad(s(d,r),s(d,r,u),s(d,n,u),s(d,n)),a(e.painted,p,d,u,.018,r-.036,r),e.painted.quad(s(p,r-.036),s(p,r-.036,.018),s(d,r-.036,.018),s(d,r-.036));const m=v=>n+4*l*v*(1-v);for(let v=0;v<12;v++){const S=p+c*v/12,P=p+c*(v+1)/12,A=m(v/12),k=m((v+1)/12);h(S,P,A,k),e.stucco.quad(s(S,A,u),s(S,A),s(P,k),s(P,k,u)),e.timberDark.quad(s(P,n-.04,u),s(S,n-.04,u),s(S,A,u),s(P,k,u))}e.glass.quad(s(d,r,u),s(p,r,u),s(p,n-.04,u),s(d,n-.04,u)),a(e.timberDark,p,d,u,-.08,n-.055,n-.024),e.timberDark.quad(s(p,n-.055,u),s(p,n-.055,-.08),s(d,n-.055,-.08),s(d,n-.055,u));for(const v of[p,d-.032])a(e.timberDark,v,v+.032,u,-.08,r,n-.055);const w=o?.385:.345,b=r+.014,g=n-.059;for(const v of[!1,!0]){const S=!o&&v&&p===i?.96:0,P=Math.cos(S),A=Math.sin(S),k=v?d-.033-w*P:p+.033,x=-.073+w*A,E=(G,$,Y)=>s(k+G*P+Y*A,$,x-G*A+Y*P),[D,,U]=E(0,0,0),B=Z0({p:[D,U],d:[t.d[0]*P-t.n[0]*A,t.d[1]*P-t.n[1]*A],n:[t.n[0]*P+t.d[0]*A,t.n[1]*P+t.d[1]*A]}),L=v?d-.033:p+.033;for(const G of[b+.12,g-.17])a(e.ironB,L-.011,L+.011,-.092,-.052,G,G+.05);const R=.036,se=(G,$,Y,J)=>{B(e.timber,G,$,-.019,.019,Y,J),e.timber.quad(E(G,Y,-.019),E(G,Y,.019),E($,Y,.019),E($,Y,-.019))};se(0,R,b,g),se(w-R,w,b,g);const ce=(b+g)/2,ne=o?21:11;for(const[G,$]of[[b,b+.05],[ce-.03,ce+.03],[g-.05,g]])se(R,w-R,G,$);for(const G of[b+.05,ce+.03])for(let $=0;$<ne;$++){const Y=G+.003+$*(o?.0425:.041),J=R,Te=w-R;e.timber.quad(E(Te,Y,.015),E(J,Y,.015),E(J,Y+.032,-.014),E(Te,Y+.032,-.014)),e.timberDark.quad(E(J,Y,.015),E(Te,Y,.015),E(Te,Y+.026,-.014),E(J,Y+.026,-.014)),e.timberDark.quad(E(J,Y+.026,-.014),E(Te,Y+.026,-.014),E(Te,Y+.032,-.014),E(J,Y+.032,-.014))}}}}function Kc(e,t){const o=Z0(t),a=(g,v,S)=>[t.p[0]+g*t.d[0]+S*t.n[0],v,t.p[1]+g*t.d[1]+S*t.n[1]],s=(g,v,S,P,A,k,x)=>{o(g,v,S,P,A,k,x),g.quad(a(v,k,P),a(v,k,A),a(S,k,A),a(S,k,P))},r=2.96,n=5.16,l=t.len-.095,u=g=>t.len-.126*g,c=(g,v,S)=>{const P=R=>[a(0,R,0),a(t.len,R,0),a(u(.945),R,.945),a(0,R,.945)],[A,k,x,E]=P(v),[D,U,B,L]=P(S);g.quad(A,E,x,k),g.quad(D,U,B,L),g.quad(x,E,L,B),g.quad(E,A,D,L),g.quad(k,x,B,U)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),s(e.timberDark,0,l,.77,.895,n,n+.105),s(e.painted,0,l,.79,.946,n+.105,n+.21),s(e.painted,0,l,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,l-.19];for(const g of i){s(e.timber,g-.05,g+.05,.78,.88,r,n-.068);for(const[v,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-S,g+S,.763,.895,n+v,n+Math.min(0,v+.025))}const f=(g,v)=>{s(e.timber,g,v,.803,.863,r+.845,r+.89),s(e.timber,g,v,.807,.859,r+.055,r+.09);const S=Math.ceil((v-g)/.115);for(let P=1;P<S;P++){const A=g+(v-g)*P/S;o(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let h=0;for(const g of i)f(h,g-.05),h=g+.05;f(h,l);const p=.99,d=t.H-.09,m=n+.21,w=g=>a(g*t.len/u(p),d-.085,0),b=g=>a(g,m-.085,p);e.soffit.quad(w(0),b(0),b(u(p)),w(u(p)));for(let g=0;g<17;g++){const v=u(p)/17,S=P=>.038*(1-Math.cos(P*Math.PI/3));for(let P=0;P<6;P++){const A=(g+P/6)*v,k=(g+(P+1)/6)*v,x=S(P),E=S(P+1),D=a(A*t.len/u(p),d+x,0),U=a(k*t.len/u(p),d+E,0),B=a(k,m+E,p),L=a(A,m+x,p);e.eaveClay.quad(D,U,B,L);const R=a(A,m+x-.032,p),se=a(k,m+E-.032,p);e.eaveClay.quad(se,R,L,B),e.painted.quad(b(k),b(A),R,se),!g&&!P&&e.painted.quad(b(A),w(A),D,L),g===16&&P===5&&e.painted.quad(w(k),b(k),B,U)}}}function Jc(e,t,o){const a=Z0(t),s=t.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,l=c1.some(({facade:c})=>[t.p,t.q].every(([i,f])=>c.some(([h,p])=>Math.hypot(i-h,f-p)<.001))),u=t.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),f=o(),h=f<.62&&o()<.55;if(!l&&f<.62?(lo(e,a,i,.8,1,2),h?(C0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),C0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(C0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),C0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!l&&f<.8&&(lo(e,a,i,.5,1.45,1.95),dn(e,a,i,.5,1.45,1.95,.1)),u&&o()<.85){const p=o()<.5;G1(t.p,t.q)||(lo(e,a,i,.8,3.55,4.75),p?(C0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),C0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(C0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),C0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}o()<.3&&I1(e,a,i+.9,.3)}s>3&&o()<.6&&ra(e,a,s-.25,t.H)}function Qc(e,t,o,a,s){e.stucco.obox(t,o,1,0,.6,.48,a,a+s),e.painted.obox(t,o,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,o,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(t,o,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(t,o,1,0,.74,.6,a+s+.36,a+s+.44)}function e2(e,t,o,a){lo(e,t,o,.85,a+.1,a+2.15),t(e.painted,o-.85,o+.85,0,.55,a-.1,a),t(e.ironB,o-.85,o+.85,.5,.54,a+.92,a+.96);for(let s=o-.82;s<=o+.83;s+=.11)t(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);t(e.ironB,o-.86,o-.84,0,.54,a+.92,a+.96),t(e.ironB,o+.84,o+.86,0,.54,a+.92,a+.96)}function t2(e,t,o,a,s,r){t(e.ironB,o-.015,o+.015,0,.26,a+.33,a+.36),t(e.ironB,o-.04,o+.04,0,.02,a+.2,a+.42),t(e.lantern,o-.07,o+.07,.17,.31,a,a+.28),t(e.ironB,o-.095,o+.095,.145,.335,a+.28,a+.33),t(e.ironB,o-.05,o+.05,.19,.29,a+.33,a+.38),t(e.ironB,o-.08,o+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*o+r.n[0]*.24,l=r.p[1]+r.d[1]*o+r.n[1]*.24;s.push({x:n,y:a+.14,z:l,hanging:!1})}function o2(e,t,o,a,s,r){const{at:n,y:l}=Qs.lamp,u=l-.12,c=l+.27,i=Z0(t),f=(k,x,E)=>[t.p[0]+t.d[0]*(n+k)+t.n[0]*x,E,t.p[1]+t.d[1]*(n+k)+t.n[1]*x],[h,,p]=f(0,r,u);i(e.ironB,n-.05,n+.05,0,.025,u-.32,u-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,u-.109,u-.085);const d=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([k,x])=>new N(...f(0,k,u+x)));u0.push(new qs(new Is(d),24,.011,6,!1)),u0.push(N0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,u-.104,p));const m=new rt,w=(k,x)=>[f(-k,r-k,x),f(k,r-k,x),f(k,r+k,x),f(-k,r+k,x)],b=w(.079,u),g=w(.142,c),v=w(.167,c+.03),S=w(.063,c+.164);for(let k=0;k<4;k++){const x=(k+1)%4;m.quad(b[k],b[x],g[x],g[k]),e.ironB.quad(v[k],v[x],S[x],S[k]);const E=new lr(new N(...b[k]),new N(...g[k]));u0.push(new qs(E,1,.012,6,!1))}for(const[k,x,E]of[[.092,u-.026,u],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-k,n+k,r-k,r+k,x,E);u0.push(N0([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,c+.195,p));const P=new ct(m.build(),dt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:U0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const A=new ct(N0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,u,p,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",o.add(P,A),s.push({x:h,y:u+.11,z:p,hanging:!1})}function s2(e,t,o,a){const s=Z0(t),r=t.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),l=r/n,u=t.H>4.5;for(let c=0;c<n;c++){const i=l*(c+.5),f=o();if(f<.42?(lo(e,s,i,.95,.85,1.95),o()<.6&&(C0(e,s,i-.46,i-.01,.86,1.94,.008),C0(e,s,i+.01,i+.46,.86,1.94,.008)),dn(e,s,i,.95,.85,1.95,.26),o()<.5&&I1(e,s,i+.85,.32)):f<.62?Xc(e,s,i,o()<.5?1:1.4,o):f<.78&&(lo(e,s,i,.6,1.25,1.85),dn(e,s,i,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&o()<.6&&Hc(e,t,i-Math.min(1,l*.42),i+Math.min(1,l*.42),2.45,1.15),u&&t.kind==="pool"&&o()<.5)Oc(e,t,i,3.3,Math.min(1.9,l*.8));else if(u){const h=o();if(h<.55){lo(e,s,i,.9,3.55,4.85);const p=Oa(o)*1.3+.15,d=Oa(o)*1.3+.15;Ha(e,t,i-.58,.46,3.55,4.85,Math.PI-p,1),Ha(e,t,i+.58,.46,3.55,4.85,d,1)}else h<.75?e2(e,s,i,3.3):h<.85&&(lo(e,s,i,.9,3.55,4.85),C0(e,s,i-.46,i-.01,3.56,4.84,.06),C0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&o()<.7&&t2(e,s,Math.min(r-.3,i+l*.5),2.25,a,t)}r>3&&o()<.75&&ra(e,s,.25,t.H),r>7&&o()<.5&&ra(e,s,r-.25,t.H)}function Oa(e){return e()}function n2(e,t){const o=Z0(t);o(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),o(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function ms(e,t,o=1){const s=Math.max(.7,Math.min(2.2,o)),r=(.55+s)*.4,n=t.H-.06,l=(d,m)=>[t.p[0]+t.d[0]*d+t.n[0]*m,t.p[1]+t.d[1]*d+t.n[1]*m],u=l(-.05,.55),c=l(t.len+.05,.55),i=l(t.len+.05,-s),f=l(-.05,-s),h=Math.hypot(.55+s,r);e.roof.quadUV([u[0],n,u[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,h],[0,h]),e.soffit.quad([c[0],n-.05,c[1]],[u[0],n-.05,u[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([u[0],n-.05,u[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const p=Z0(t);for(let d=.18;d<t.len-.1;d+=.5)p(e.timberDark,d-.04,d+.04,0,.55-.12,n-.13,n-.05);p(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,n-.12,n-.02),p(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[d,m]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const b=new q0(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(t.n[0],t.n[1])),b.translate(d+t.d[0]*w-t.n[0]*.028,n+.018,m+t.d[1]*w-t.n[1]*.028),es.push(b)}}p(e.stucco,-.05,t.len+.05,-s-.14,-s+.02,t.H-.1,n+r),p(e.terra,-.06,t.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),p(e.terra,-.06,t.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const d of[-.05,t.len+.05]){const m=l(d,.55),w=l(d,-s);e.stucco.quad([m[0],n-.05,m[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[m[0],n-.03,m[1]]),e.stucco.quad([m[0],n-.03,m[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[m[0],n-.05,m[1]])}}function Do(e,t,o,a,s,r,n,l){const u=new yo;u.moveTo(-o,a),u.lineTo(-r,a),u.lineTo(-r,n),u.absarc(0,n,r,Math.PI,0,!0),u.lineTo(r,a),u.lineTo(o,a),u.lineTo(o,s),u.lineTo(-o,s),u.lineTo(-o,a);const c=new Go(u,{depth:l,bevelEnabled:!1,curveSegments:28}),[i,f]=H(e,t,0),h=new g0().makeBasis(new N(e.az,0,-e.ax),new N(0,1,0),new N(e.ax,0,e.az));return h.setPosition(i,0,f),c.applyMatrix4(h),c}function Ke(e,t,o,a,s,r,n,l){const[u,c]=H(t,(o+a)/2,(s+r)/2);e.obox(u,c,t.ax,t.az,a-o,r-s,n,l)}function a2(e){const t=new rt,o=new G0;o.name="architecture";const a=new rt,s={stucco:new rt,painted:new rt,glass:new rt,timber:new rt,timberDark:new rt,ironG:new rt,ironB:new rt,terra:new rt,eaveClay:new rt,roof:new rt,lantern:new rt,ceramic:new rt,rubber:new rt,soffit:new rt,pane:new rt,awning:new rt,shutterG:new rt,coir:new rt,hose:new rt},r=[],n=[],l=[],u=[],c=Gt(Zt.origin,Zt.along),i=[];u0=[],es=[],on=[];const f=Bc();for(const C of Ir)f.push([S0(C)]);const h=Cn.filter(C=>!C.passage||C.passage==="Calle Elena covered walkway").map(C=>[S0(C.ring),...C.holes.map(S0)]);let p=[];try{p=ba.difference(ba.union(h[0],...h.slice(1)),...f)}catch(C){console.warn("pilot: clipping failed",C),p=h.map(X=>X)}const d=(C,X)=>{for(const te of Cn)if(ro(C,X,te.ring)){const ee=To(te.id)/4294967296;return te.floors>=2?5.75+ee*.5:te.floors===1?3.15+ee*.3:2.6}return 5.9};for(const C of p){const X=C[0];if(Math.abs(en(X))<1.5)continue;let te=0,ee=0;for(const xe of X)te+=xe[0],ee+=xe[1];te/=X.length,ee/=X.length;let pe=d(te,ee);if(!ro(te,ee,X)){const xe=X[0],Me=X[1];pe=d((xe[0]+Me[0])/2+.01,(xe[1]+Me[1])/2+.01)}s.stucco.seed=To(String(te.toFixed(1)))%997/997;const Q=$e(To(te.toFixed(1)+"/"+ee.toFixed(1)))()<.62,oe=C.map((xe,Me)=>{const Se=xe.slice(0,-1),Ae=en(Se);return(Me===0?Ae>0:Ae<0)?Se:Se.slice().reverse()});for(const xe of oe)for(let Me=0;Me<xe.length;Me++){const Se=xe[Me],Ae=xe[(Me+1)%xe.length],_=Ae[0]-Se[0],F=Ae[1]-Se[1],le=Math.hypot(_,F);if(le<.05)continue;const Pe=[_/le,F/le],ae=[Pe[1],-Pe[0]],[De,Be]=et(r0,(Se[0]+Ae[0])/2,(Se[1]+Ae[1])/2),ot=De>-2&&De<32&&Math.abs(Be)<12?a:s.stucco,we=G1(Se,Ae);we?Zc(s,{p:Se,d:Pe,n:ae,len:le,H:pe},we==="loggia"):ot.quad([Ae[0],-.02,Ae[1]],[Se[0],-.02,Se[1]],[Se[0],pe,Se[1]],[Ae[0],pe,Ae[1]],0,-.02);const be=(Se[0]+Ae[0])/2+ae[0]*.5,ze=(Se[1]+Ae[1])/2+ae[1]*.5;if(Gr(be,ze))continue;let ke="back";for(const Ge of L0)Ao(Ge,be,ze).d<Ge.front+.6&&(ke="lane");be>it.x0&&be<it.x1&&ze>it.z0&&ze<it.z1&&(ke="pool");{const Ge=ze>68?Qn:Jn,Oe=Ge[0]-be,je=Ge[1]-ze,gt=Math.hypot(Oe,je);ke==="back"&&gt<30&&(Oe*ae[0]+je*ae[1])/gt>.55&&le>2.5&&(ke="pool")}const Ie=z0(x0[0],be,ze,.6)||z0(x0[1],be,ze,.8)||z0(x0[3],be,ze,.8);Ie&&(ke="back");const Ve=zr(be,ze)?Ro([...Object.values(s).map(Ge=>Ge.idx),u0,es,n,on]):void 0,Qe={p:Se,q:Ae,d:Pe,n:ae,len:le,H:pe,kind:ke};let Ze=.2;{const Ge=(Se[0]+Ae[0])/2,Oe=(Se[1]+Ae[1])/2;for(;Ze<8&&ro(Ge-ae[0]*Ze,Oe-ae[1]*Ze,X);)Ze+=.2}if(ke==="back"&&!Ie&&xe===oe[0]&&le>2.4){const Ge=(Se[0]+Ae[0])/2+ae[0]*1.6,Oe=(Se[1]+Ae[1])/2+ae[1]*1.6;let gt=Ge>Ms.x0-12&&Ge<Ms.x1+12&&Oe>Ms.z0-12&&Oe<Ms.z1+12&&!Ba(p,Ge,Oe);for(const Ft of x0)z0(Ft,Ge,Oe,.6)&&(gt=!1);gt&&Jc(s,Qe,$e(To("b"+Se[0].toFixed(2)+","+Se[1].toFixed(2))))}if(ke==="lane"||ke==="pool"){const Ge=$e(To(Se[0].toFixed(2)+","+Se[1].toFixed(2)));s2(s,Qe,Ge,n),Ge()<.35&&le>2&&l.push({p:Se,q:Ae,n:ae,top:Math.min(pe,3.2)})}Me<0||xe!==oe[0]||(Q||ke==="lane"||ke==="pool"?le>.8&&ms(s,Qe,Ze/2-.05):we==="loggia"?Kc(s,Qe):le>.3&&n2(s,Qe)),Ve==null||Ve()}if(Q&&Math.abs(en(X))>28&&ro(te,ee,X)){const xe=$e(To("ch"+te.toFixed(1))),Me=te+(xe()-.5)*1.5,Se=ee+(xe()-.5)*1.5;ro(Me,Se,X)&&Qc(s,Me,Se,pe-.1,1.7+xe()*.5)}try{s.painted.horizontal(oe[0],pe,!0,void 0,oe.slice(1))}catch{}}const m=Ce,w=6.15,b=k0;s.painted.horizontal(Lt(m,0,b,-Ye-.26,Ye+.26),co,!1),Ke(s.stucco,m,0,b,-Ye-.3,Ye+.3,co,w);const{risers:g,rampLength:v,rampAcross:S}=d0.level,P=(C,X,te,ee)=>{const pe=Lt(m,C,X,te,ee);for(let Q=0;Q<4;Q++){const[oe,xe]=pe[Q],[Me,Se]=pe[(Q+1)%4];s.terra.quad([oe,0,xe],[oe,qe,xe],[Me,qe,Se],[Me,0,Se])}s.terra.horizontal(pe,0,!1)};P(g[2]+.04,b,-Ye,S[0]),P(d0.level.rampLength,b,S[0],Ye),P(Yt.a0,Yt.a1,-Yt.hw,Yt.hw);const A=qe/g.length;for(let C=0;C<2;C++){const X=g[C];Ke(s.painted,m,X,g[C+1],-Ye,S[0],0,(C+1)*A-.03),Ke(s.terra,m,X+.04,g[C+1],-Ye,S[0],(C+1)*A-.03,(C+1)*A),Ke(s.painted,m,X,X+.04,-Ye,S[0],(C+1)*A-.03,(C+1)*A+.004)}Ke(s.painted,m,g[2],g[2]+.04,-Ye,S[0],0,qe+.004);{const C=S[0],X=Ye,te=H(m,0,C),ee=H(m,0,X),pe=H(m,v,C),Q=H(m,v,X);s.rubber.quad([te[0],.005,te[1]],[ee[0],.005,ee[1]],[Q[0],qe,Q[1]],[pe[0],qe,pe[1]]),s.painted.quad([te[0],0,te[1]],[pe[0],0,pe[1]],[pe[0],qe,pe[1]],[te[0],.005,te[1]])}const k=[];k.push(Do(m,-.3,Ye+.3,0,w,Ye-.05,1.72,.3)),k.push(Do(m,b-.3,Ye+.3,qe-.01,w,1.15,qe+1.42,.32));for(const[C,X]of[[b-.36,b-.3],[b+.02,b+.08]])for(const te of[-1,1]){const ee=te<0?-Ye:1.15,pe=te<0?-1.15:Ye;Ke(s.painted,m,C,X,ee,pe,qe+1.37,qe+1.45),s.painted.horizontal(Lt(m,C,X,ee,pe),qe+1.37,!1)}for(const C of[-1,1])Ke(s.painted,m,b-.36,b+.08,C*1.15-.04,C*1.15+.04,qe+1.37,qe+1.45);for(const C of[-1,1])Ke(s.painted,m,-.36,-.28,C*(Ye-.05),C*(Ye+.3),1.67,1.75);const x=Yt;Ke(s.stucco,m,x.a0,x.a1+.3,-x.hw-.3,-x.hw,0,3.4);const E=(C,X,te,ee,pe,Q,oe)=>{const xe=pe>0?Math.min(te,x.a1-.205):te;Ke(C,m,X,xe,x.hw-pe,x.hw-ee,Q,oe),Q>0&&C.horizontal(Lt(m,X,xe,x.hw-pe,x.hw-ee),Q,!1)},D=.165;E(s.stucco,x.a0,x.a1+.3,-.3,-D,0,3.4);let U=x.a0;for(const[C,X,te,ee]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const pe=C-X,Q=C+X;E(s.stucco,U,pe,-D,0,0,3.4),E(s.terra,pe,Q,-D,0,0,qe+.04);const oe=new yo;oe.moveTo(-X,te),oe.quadraticCurveTo(0,te+2*ee,X,te),oe.lineTo(X,3.4),oe.lineTo(-X,3.4),oe.closePath();const xe=new Go(oe,{depth:D,bevelEnabled:!1,curveSegments:16}),[Me,Se]=H(m,C,x.hw);xe.applyMatrix4(new g0().makeBasis(new N(m.ax,0,m.az),new N(0,1,0),new N(m.cx,0,m.cz)).setPosition(Me,0,Se)),k.push(xe);for(let Ae=0;Ae<8;Ae++){const _=1.38+.084*Ae;E(s.ceramic,C-.04,C+.04,-D,-D+.012,_,_+.081)}U=Q}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,U,12.33,-D,0,0,3.4),E(s.stucco,12.71,x.a1+.3,-D,0,0,3.4),E(s.stucco,12.33,12.71,-D,0,0,.82),E(s.stucco,12.33,12.71,-D,0,2.46,3.4),E(s.timberDark,12.33,12.71,-D,-.12,.82,2.46),dn(s,E,12.52,.38,.85,2.43,.095,!0);const B=ws.opening/2+ws.pierWidth/2,L=.075,R=B-ws.pierWidth/2,se=(R+L)/2,ce=qe+2,ne=ce-qe-.06,G=ne/2,$=x.a1;for(const C of[-B,0,B]){const X=C===0?L:ws.pierWidth/2;Ke(s.painted,m,$-.13,$+.13,C-X,C+X,qe,ce),Ke(s.painted,m,$-.17,$+.17,C-X-.04,C+X+.04,ce-.055,ce)}const Y=(C,X,te,ee,pe,Q)=>{const oe=xe=>{const Me=Math.abs(xe),Se=Me<ee?Me/ee:1+(Me-ee)/(te-ee);return pe+Q*(.74-.26*Math.cos(Se*Math.PI))};for(const xe of[!1,!0]){const Me=new yo,Se=xe?.36:.28;Me.moveTo(-te,xe?oe(-te)-.044:pe);for(let le=1;le<=24;le++){const Pe=te*(le/12-1);Me.lineTo(Pe,xe?oe(Pe)-.044:pe)}for(let le=24;le>=0;le--){const Pe=te*(le/12-1);Me.lineTo(Pe,oe(Pe)-(xe?0:.044))}Me.closePath();const Ae=new Go(Me,{depth:Se,bevelEnabled:!1}),[_,F]=H(m,C-Se/2,X);Ae.applyMatrix4(new g0().makeBasis(new N(-m.cx,0,-m.cz),new N(0,1,0),new N(m.ax,0,m.az)).setPosition(_,0,F)),k.push(Ae)}};Y($,0,x.hw,se,ce,.16);for(const C of[-1,1]){const X=C*se,te=(R-L)/2,ee=X-.0425,pe=X+.0425,Q=ce+.014;Ke(s.ironB,m,$-.151,$-.138,ee,pe,Q,Q+.08),s.ironB.horizontal(Lt(m,$-.151,$-.138,ee,pe),Q,!1);const oe=(Se,Ae,_,F)=>Ke(s.ironB,m,$-Ae,$+Ae,X+Se-Ae,X+Se+Ae,qe+_,qe+F);for(const Se of[-1,1]){oe(Se*(te-.02),.019,.05,ne);const Ae=Se*(te-.02)*.63;oe(Ae,.011,.05,G-.042),oe(Ae,.011,G+.042,ne);const[_,F]=H(m,$,X+Ae),le=new jo(.045,.01,6,16);le.rotateY(Math.atan2(-m.cz,m.cx)).translate(_,qe+G,F),u0.push(le),oe(Se*(te-.02)*.31,.009,.05,ne);for(const Pe of[-1,1]){const ae=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([De,Be])=>{const[ot,we]=H(m,$,X+Se*De);return new N(ot,qe+G+Pe*Be,we)});u0.push(new qs(new Is(ae),14,.007,5,!1))}}oe(0,.01,.05,ne);const xe=X+C*(te-.02),Me=X-C*(te-.055);Ke(s.ironB,m,$-.041,$+.029,Me-.05,Me+.05,qe+G-.15,qe+G+.025);for(const Se of[.17,ne-.405]){Ke(s.ironB,m,$-.031,$+.031,xe-.049,xe+.049,qe+Se,qe+Se+.045);const[Ae,_]=H(m,$-.028,xe);u0.push(N0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Ae,qe+Se-.02,_,10))}for(const Se of[.05,ne-.045])Ke(s.ironB,m,$-.034,$+.034,X-te,X+te,qe+Se,qe+Se+.045)}const J=c0,Te=qe+2.25;for(const C of[-1,1]){const X=(pe,Q,oe,xe,Me,Se,Ae)=>Ke(pe,m,Q,oe,C>0?xe:-Me,C>0?Me:-xe,Se,Ae);X(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,0,Te),X(s.painted,J.a0,J.a1+.3,J.hw-.04,J.hw+.34,Te,Te+.07),X(s.painted,J.a0+.3,J.a1-.3,J.path,J.path+.1,qe,qe+.16);const te=H(m,C>0?J.a0+.4:J.a1-.4,C*J.hw),ee=H(m,C>0?J.a1-.4:J.a0+.4,C*J.hw);l.push({p:te,q:ee,n:[-m.cx*C,-m.cz*C],top:Te+.05});for(let pe=J.a0+.6;pe<J.a1-.4;pe+=.6){const[Q,oe]=H(m,pe,C*(J.path+J.hw)/2+C*.05);u.push({x:Q,z:oe,nx:m.cx*C,nz:m.cz*C,width:J.hw-J.path-.12,lane:"garden",s:pe})}}for(const C of[-1,1]){const X=(pe,Q,oe,xe,Me,Se,Ae)=>Ke(pe,m,Q,oe,C>0?xe:-Me,C>0?Me:-xe,Se,Ae);X(s.stucco,x.a0,x.a1+.3,x.hw,x.hw+.3,3.4,6.14),X(s.painted,x.a0,x.a1+.32,x.hw-.025,x.hw+.32,6.14,6.22),X(s.stucco,x.a1+.1,x.a1+.3,x.hw+.3,J.hw,0,6.14),X(s.painted,x.a1+.08,x.a1+.32,x.hw+.32,J.hw,6.14,6.22),X(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,Te+.07,6.14),X(s.painted,J.a0,J.a1+.3,J.hw-.025,J.hw+.32,6.14,6.22);const te=x.a1-(C>0?.98:1.38),ee=C>0?3.63:3.82;X(s.timberDark,te-.44,te+.44,x.hw-.055,x.hw,ee,5.25);for(let pe=0;pe<2;pe++){const Q=te-.395+.405*pe;X(s.shutterG,Q,Q+.385,x.hw-.071,x.hw-.055,ee+.04,5.21)}X(s.terra,te-.5,te+.5,x.hw-.2,x.hw,ee-.065,ee),s.painted.horizontal(Lt(m,te-.5,te+.5,C*x.hw,C*(x.hw-.2)),ee-.065,!1);for(let pe=-4;pe<=4;pe++)X(s.ironB,te+pe*.11-.009,te+pe*.11+.009,x.hw-.168,x.hw-.15,ee,ee+.88);X(s.ironB,te-.46,te+.46,x.hw-.18,x.hw-.14,ee+.88,ee+.915);for(const pe of[te-.46,te+.44])X(s.ironB,pe,pe+.02,x.hw-.14,x.hw,ee+.88,ee+.915)}{const te=(ee,pe,Q,oe,xe,Me)=>Ke(ee,m,27.85-oe,27.85+oe,-.52+pe,-.52+Q,xe,Me);for(const ee of[-1,1]){const pe=ee*.575;te(s.painted,Math.min(.99*ee,1.54*ee),Math.max(.99*ee,1.54*ee),.14,0,2.56);for(let Q=-3;Q<=3;Q++){const oe=pe+Q*.135;te(s.ironB,oe-.013,oe+.013,.017,.04,2.3)}for(const Q of[.04,2.26])te(s.ironB,pe-.415,pe+.415,.021,Q,Q+.04);if(ee<0)for(let Q=0;Q<6;Q++){const oe=pe-.405+Q*.135;Ke(s.timber,m,27.85+.028,27.85+.075,-.52+oe,-.52+oe+.133,0,2.3)}}te(s.painted,-.16,.16,.14,0,2.3),te(s.painted,-.99,.99,.14,2.3,2.56),Y(27.85,-.52,1.27,.575,2.56,.16),Ke(s.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ke(s.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Ue=Cn.find(C=>C.id==="6265201UF1366N_part2");if(Ue){const[C,X]=[...Ue.ring].sort((Pe,ae)=>et(m,...Pe)[0]-et(m,...ae)[0]).slice(0,2).sort((Pe,ae)=>et(m,...Pe)[1]-et(m,...ae)[1]),te=X[0]-C[0],ee=X[1]-C[1],pe=Math.hypot(te,ee),Q=pe/2,oe=Gt([(C[0]+X[0])/2,(C[1]+X[1])/2],[ee,-te]),xe=(Pe,ae,De,Be,ot,we,be)=>Ke(Pe,oe,ae,De,Be,ot,we,be),Me=2.17,Se=1.08,Ae=4.22,_=5.7,F=6.06,le=2.2;k.push(Do(oe,0,Q,0,Ae,Se,Me,.32)),xe(s.stucco,.32,le,-Q,Q,Me+Se,F),s.soffit.horizontal(Lt(oe,.32,le,-Se,Se),Me+Se,!1),xe(s.painted,0,.32,-Q,Q,_,F),xe(s.painted,-.035,.32,-.083,.083,Ae,_),xe(s.painted,-.055,0,-Q,Q,_,_+.07),xe(s.painted,-.052,0,-Q,Q,Ae-.1,Ae),xe(s.ironB,-.065,0,-.054,.054,3.55,3.92),xe(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),xe(s.pane,-.342,-.158,-.092,.092,3.51,3.83),xe(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),xe(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Pe of[-.092,.092])xe(s.ironB,-.353,-.329,Pe-.012,Pe+.012,3.51,3.83);for(const Pe of[-1,1]){const ae=(De,Be,ot,we,be,ze,ke)=>xe(De,Be,ot,Pe>0?we:-be,Pe>0?be:-we,ze,ke);ae(s.stucco,.32,le,Se,Q,0,Me+Se),ae(s.painted,0,.32,Q-.16,Q,Ae,_),ae(s.timberDark,.12,.32,.083,Q-.16,Ae,_);for(let De=0;De<3;De++){const Be=(Q-.3)/3,ot=.12+De*Be;if(De===2){ae(s.timberDark,.065,.12,ot,ot+Be-.035,Ae+.06,_-.065);for(let we=0;we<18;we++){const be=Ae+.092+.074*we;ae(s.timber,.043,.065,ot+.023,ot+Be-.058,be,be+.042)}}else ae(s.glass,.1,.12,ot,ot+Be-.035,Ae+.06,_-.065);De<2&&ae(s.timberDark,.085,.1,ot,ot+Be-.035,Ae+.67,Ae+.703)}}for(const Pe of[-1,1]){const ae=Pe<0?-Q+.16:.083,De=Pe<0?-.083:Q-.16;xe(s.painted,-.075,.12,ae,De,Ae,Ae+.045),s.painted.horizontal(Lt(oe,-.075,0,ae,De),Ae,!1)}for(let Pe=0;Pe<16;Pe++){const[ae,De]=H(oe,-.589,(Pe-7.5)*pe/16),Be=new jo(.074,.012,5,9,Math.PI);Be.rotateY(Math.atan2(-oe.cz,oe.cx)).translate(ae,F-.081,De),es.push(Be)}ms(s,{p:X,d:[-oe.cx,-oe.cz],n:[-oe.ax,-oe.az],len:pe,H:F},1.7)}Ke(s.painted,m,J.a1-.032,J.a1+.232,-1.7,J.hw,Te,Te+.055),P(J.a0,J.a1+.3,-1.7,J.hw),Ke(s.painted,m,J.a1,J.a1+.2,-1.7,J.hw,qe,Te),l.push({p:H(m,x.a0+.2,x.hw),q:H(m,x.a1-.2,x.hw),n:[-m.cx,-m.cz],top:3.4}),l.push({p:H(m,x.a1-.2,-x.hw),q:H(m,x.a0+.2,-x.hw),n:[m.cx,m.cz],top:3.4});const at=[],bt=[],Et=new rt,Ut=new rt,_t=(C,X,te,ee)=>{const[pe,Q]=H(m,C,X),oe=new N(-Math.sign(X)*m.cx,0,-Math.sign(X)*m.cz),xe=new Po().setFromUnitVectors(new N(0,1,0),oe),Me=N0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);at.push(Me.applyQuaternion(xe).translate(pe,qe+te,Q)),at.push(new Js(ee,14,10).translate(pe+.045*oe.x,qe+te,Q+.045*oe.z))};for(const{side:C,along:X,width:te,height:ee,bays:pe}of ds){const Q=(F,le,Pe,ae,De,Be,ot)=>Ke(F,m,le,Pe,C*Ye-Math.max(C*ae,C*De),C*Ye-Math.min(C*ae,C*De),qe+Be,qe+ot),oe=X-te/2,xe=X+te/2,Me=6.55,Se=Ho/2,Ae=pe[0]-Se,_=pe[1]+Se;for(const[F,le]of[[0,Ae],[pe[0]+Se,oe-.1],[xe+.1,pe[1]-Se],[_,Me-.44],[Me+.44,b]])Q(s.painted,F,le,-Cs-.06,0,-qe,2.65);Q(Et,Ae,_,-.025,.016,-.04,B0),Q(s.painted,oe-.1,xe+.1,-.3,0,ee+.08,2.65),s.painted.horizontal(Lt(m,oe-.1,xe+.1,C*Ye,C*(Ye+.27)),qe+ee+.08,!1),Q(s.terra,oe-.1,xe+.1,-.26,-.025,0,B0);for(const F of pe){const le=F-Se,Pe=F+Se,ae=Cs,De=B0;Q(s.terra,le,Pe,-ae-.04,-.025,0,De);const Be=new yo;Be.moveTo(-Se,2.1),Be.quadraticCurveTo(0,2.32,Se,2.1),Be.lineTo(Se,2.65),Be.lineTo(-Se,2.65),Be.closePath();const ot=new Go(Be,{depth:ae+.05,bevelEnabled:!1,curveSegments:18}),[we,be]=H(m,F,C*Ye+Math.min(C,0)*(ae+.05));ot.applyMatrix4(new g0().makeBasis(new N(m.ax,0,m.az),new N(0,1,0),new N(m.cx,0,m.cz)).setPosition(we,qe,be));const ze=new ct(ot,e.painted);ze.castShadow=ze.receiveShadow=!0,o.add(ze);const ke=C>0&&F===pe[1],Ie=ke?s.timberDark:s.timber,He=(Ve,Qe,Ze,Ge,Oe,je,gt)=>Q(Ve,F+Qe,F+Ze,Ge-ae,Oe-ae,De+je,De+gt);He(s.timberDark,-Se,Se,-.07,-.015,0,2.14),He(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ve of[-1,1])He(s.timberDark,Ve*.438-.023,Ve*.438+.023,-.016,.036,0,2.045),He(Ie,Ve*.373-.036,Ve*.373+.036,.007,.026,.02,1.98);for(const Ve of[.02,.82,1.9])He(Ie,-.34,.34,.007,.026,Ve,Ve+.08);for(let Ve=0;Ve<6;Ve++){const Qe=-.33+Ve*.11,Ze=Ie.seed;for(const[Ge,Oe]of[[.1,.82],[.9,1.9]])ke&&(Ie.seed=-(Oe-Ge)),He(Ie,Qe,Qe+.106,.008,.017,Ge,Oe);Ie.seed=Ze}He(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ve of[-.11,0,.11]){const[Qe,Ze]=H(m,F+Ve,C*(Ye+ae-.034));bt.push(new q0(.011,.011,.36,10).translate(Qe,qe+De+1.36,Ze));for(const gt of[1.19,1.53]){const[Ft,Nt]=H(m,F+Ve,C*(Ye+ae-.023));u0.push(new Js(.017,10,6).translate(Ft,qe+De+gt,Nt))}const[Ge,Oe]=H(m,F,C*(Ye+ae-.051)),je=new Po().setFromUnitVectors(new N(0,1,0),new N(m.ax,0,m.az));bt.push(new q0(.01,.01,.36,10).applyQuaternion(je).translate(Ge,qe+De+1.36+Ve,Oe))}if(_t(F-.32,C*(Ye+ae-.025),De+.86,.03),ke)Q(s.terra,F-.307,F+.307,-.82,-.203,De,De+.004);else{Q(s.painted,F-.37,F+.37,-.82,-.14,De,De+.004);const Ve=(Qe,Ze)=>{const Ge=C*(Ye+Ze);Ut.horizontal(Lt(m,Qe-.035,Qe+.035,Ge-.035,Ge+.035),qe+De+.006,!0,(Oe,je)=>{const[gt,Ft]=et(m,Oe,je);return[.5-C*(gt-Qe)/.07,.5+C*(Ft-Ge)/.07]})};for(let Qe=0;Qe<10;Qe++)Ve(F+(Qe-4.5)*.073,.18);for(const Qe of[-1,1])for(let Ze=1;Ze<=8;Ze++)Ve(F+Qe*.3285,.18+Ze*.073)}Q(s.coir,F-.29,F+.29,-.81,-.22,De+.004,De+.019),Q(s.painted,le,le+.022,-.46,-.38,1.16,1.25)}Q(s.timberDark,oe-.1,xe+.1,-.25,-.19,B0,ee+.08);for(const F of[oe-.1,xe])Q(s.timberDark,F,F+.1,-.19,-.135,B0,ee),Q(s.timber,F+.016,F+.084,-.135,-.128,B0,ee);Q(s.timberDark,oe-.1,xe+.1,-.19,-.135,ee,ee+.08),Q(s.timber,oe-.084,xe+.084,-.135,-.128,ee,ee+.064);for(const F of[oe,X]){const le=F+te/2;Q(s.timberDark,F+.004,le-.004,-.19,-.16,B0+.004,ee);for(const[Pe,ae]of[[.12,.79],[.9,ee-.1]]){const De=(ot,we)=>{const be=F+.06+ot,ze=le-.06-ot,ke=Pe+ot,Ie=ae-ot,He=(Qe,Ze)=>{const[Ge,Oe]=H(m,Qe,C*(Ye+we));return[Ge,qe+Ze,Oe]},Ve=[He(be,ke),He(ze,ke),He(ze,Ie),He(be,Ie)];return C===1?Ve.reverse():Ve};let Be=De(0,.16);for(const[ot,we]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const be=De(ot,we);for(let ze=0;ze<4;++ze){const ke=(ze+1)%4;(ot===.028||ot===.037?s.timber:s.timberDark).quad(Be[ze],Be[ke],be[ke],be[ze])}Be=be}s.timber.quad(Be[0],Be[1],Be[2],Be[3],F,Pe)}}for(const F of[-.042,.042])for(const le of[.24,.85,1.81]){const[Pe,ae]=H(m,X+F,C*(Ye+.154));at.push(N0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Pe,qe+le-.03,ae,10))}_t(X+C*(te/2-.042),C*(Ye+.16),.85,.021),Q(s.painted,Me-.44,Me+.44,-.3,0,0,.97),Q(s.painted,Me-.44,Me+.44,-.3,0,2.08,2.65),s.painted.horizontal(Lt(m,Me-.44,Me+.44,C*Ye,C*(Ye+.17)),qe+2.08,!1),Q(s.terra,Me-.46,Me+.46,-.25,.065,.96,1),s.terra.horizontal(Lt(m,Me-.46,Me+.46,C*Ye,C*(Ye-.065)),qe+.96,!1),Q(s.timberDark,Me-.44,Me+.44,-.25,-.17,1,2.08),C0(s,Q,Me-.44,Me,1,2.08,-.16,s.timberDark),C0(s,Q,Me,Me+.44,1,2.08,-.16,s.timberDark),Q(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const F of[5.575,5.876])Q(s.painted,F,F+.029,0,.019,.17,.45);for(const F of[.17,.422])Q(s.painted,5.604,5.876,0,.019,F,F+.028);for(let F=0;F<10;F++){const le=.198+.0224*F;Q(s.painted,5.604,5.876,.004,.014,le,le+.019)}}const St=new ct($o(bt),e.ironGreen);St.name="elena-door-grilles",St.castShadow=St.receiveShadow=!0,o.add(St);const Dt=new ct($o(at),e.brass);Dt.name="elena-brass-knobs",o.add(Dt);const Rt=d0.signs[0],[s0,Jt]=H(m,Math.min(Rt.along,v-Rt.width/2-.05),Ye);i.push({x:s0,z:Jt,y:qe+Rt.up,nx:-m.cx,nz:-m.cz,text:Rt.text.join(" "),w:Rt.width});const kt=d0.hatch;Ke(s.painted,m,kt.along-kt.width/2,kt.along+kt.width/2,Ye-.025,Ye,kt.up-kt.height/2,kt.up+kt.height/2);const Re=new rt;Un(s,m,d0.lantern.along,co,Re);const[wt,Mt]=H(m,d0.lantern.along,0),l0=new ct(N0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],wt,co-.386,Mt,16),e.ceramicWhite);l0.name="elena-unlit-globe",o.add(l0);{const C=H(m,-.3,Ye+.3),X=H(m,-.3,-Ye-.3),te=X[0]-C[0],ee=X[1]-C[1],pe=Math.hypot(te,ee),Q=[te/pe,ee/pe];ms(s,{p:C,d:Q,n:[Q[1],-Q[0]],len:pe,H:w})}{const C=p0.gateway,X=C.opening[1],te=C.thickness/2,ee=new yo;ee.moveTo(-X-.16,0),ee.lineTo(-X,0),ee.lineTo(-X,C.archSpring),ee.absellipse(0,C.archSpring,X,C.archCrown-C.archSpring,Math.PI,0,!0,0),ee.lineTo(X,0),ee.lineTo(X+.16,0),ee.lineTo(X+.16,C.top-.13),ee.quadraticCurveTo(0,C.top+.13,-X-.16,C.top-.13);const pe=new Go(ee,{depth:C.thickness,bevelEnabled:!1,curveSegments:24});pe.rotateY(Math.atan2(a0.ax,a0.az));const[Q,oe]=H(a0,-te,0);pe.translate(Q,0,oe),k.push(pe);const xe=new yo,Me=C.top-.13;xe.moveTo(-.98,Me-.02),xe.quadraticCurveTo(0,Me+.27,.98,Me-.02),xe.lineTo(.98,Me+.065),xe.quadraticCurveTo(0,Me+.355,-.98,Me+.065);const Se=new Go(xe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Ae,_]=H(a0,-.21,0);Se.rotateY(Math.atan2(a0.ax,a0.az)).translate(Ae,0,_),k.push(Se);for(const[we,be,ze]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ke=ze/2;Ke(s.ironB,a0,we-ke,we+ke,be-ke,be+ke,0,.004),Ke(s.rubber,a0,we-ke+.011,we+ke-.011,be-ke+.011,be+ke-.011,.004,.007),Ke(s.ironB,a0,we-.016,we+.016,be-.04,be+.04,.007,.009)}for(const we of C.points){const be=et(a0,we[0],we[1])[1],ze=Math.sign(be),ke=(je,gt,Ft,Nt,e0,st,pt)=>Ke(je,a0,gt,Ft,Math.min(Nt*ze,e0*ze),Math.max(Nt*ze,e0*ze),st,pt);ke(s.stucco,-te,te,X+.15,Math.abs(be),0,C.height),ke(s.painted,-te-.025,te+.025,X+.14,Math.abs(be),1.99,2.06);for(let je=0;je<=8;je++){const gt=-.9+.091*je,Ft=je===0||je===8?.018:.009;ke(s.ironG,gt-Ft,gt+Ft,X-.044,X-.016,.045,1.99)}for(const je of[.045,.26,1.01,1.78,1.96])ke(s.ironG,-.92,-.15,X-.05,X,je,je+.032);for(const je of[.23,1.54])ke(s.ironB,-.22,-.1,X-.06,X+.04,je,je+.07);const Ie=ze>0?1.36:1.15;ke(s.painted,.13,8.75,Ie,Ie+.18,0,ze>0?2.78:1.88),ke(s.painted,.13,8.75,Ie-.025,Ie+.205,1.87,1.94);const He=ze>0?2.55:1.02,Ve=ze>0?1.62:1.07;ke(s.timberDark,He,He+Ve,Ie-.03,Ie,.62,2.02);for(let je=0;je<28;je++)ke(s.timber,He,He+Ve,Ie-.045,Ie-.03,.63+je*.049,.67+je*.049);ke(s.painted,He-.065,He+Ve+.065,Ie-.22,Ie,.51,.6),ke(s.terra,He-.08,He+Ve+.08,Ie-.24,Ie,.6,.635);for(let je=0;je<=12;je++){const gt=He+Ve*je/12;ke(s.ironG,gt-.011,gt+.011,Ie-.212,Ie-.19,.63,2.07)}for(const je of[.7,1.46,2.04]){ke(s.ironG,He,He+Ve,Ie-.22,Ie-.18,je,je+.028);for(const gt of[He,He+Ve])ke(s.ironG,gt-.012,gt+.012,Ie-.2,Ie,je,je+.028)}for(const je of[1.3,2.2,4.7,5.6,6.5,7.4])ke(s.painted,je-.4,je+.4,.79,Ie,0,.31),ke(s.coir,je-.36,je+.36,.84,Ie-.05,.31,.32);const[Qe,Ze]=H(a0,.16,ze*1.01),[Ge,Oe]=H(a0,.16,ze*2.38);l.push({p:[Qe,Ze],q:[Ge,Oe],n:[-a0.ax,-a0.az],top:2.42,base:1.65})}const F=sn.walls.find(we=>we.id==="elena-north-corner-patio-wall");for(let we=0;we<2;we++){const be=F.points[we],ze=F.points[we+1],ke=Math.hypot(ze[0]-be[0],ze[1]-be[1]),Ie=[(ze[0]-be[0])/ke,(ze[1]-be[1])/ke],He=[Ie[1],-Ie[0]],Ve={p:be,d:Ie,n:He,H:F.height},Qe=Z0(Ve);Qe(s.stucco,we===1?.012:-.12,ke,-F.thickness,0,0,F.height),Qe(s.painted,-.14,ke+.14,-F.thickness-.03,.04,F.height,F.height+.065);const Ze=(Ge,Oe=0)=>[be[0]+Ge*Ie[0]+Oe*He[0],be[1]+Ge*Ie[1]+Oe*He[1]];if(we)o2(s,Ve,o,e,n,Qs.lamp.out+F.thickness/2);else{const{centre:Ge,y:Oe,tileW:je,words:gt,gap:Ft}=Qs.sign,[Nt,e0]=Ze(Ge-.04);i.push({x:Nt,z:e0,y:Oe,nx:He[0],nz:He[1],text:gt.join(" "),w:gt.join("").length*je+2*Ft});const st=F.doors[0],pt=Math.hypot(st.at[0]-be[0],st.at[1]-be[1]);for(let y=0;y<10;y++){const M=pt+st.width*(y/10-.5);Qe(s.timberDark,M,M+st.width/10-.003,0,.046,0,st.height)}Qe(s.ironB,pt-.07,pt-.035,.04,.1,1.07,1.14)}for(const Ge of Qs.climbers.filter(Oe=>Oe.segment===we))l.push({p:Ze(Ge.from),q:Ze(Ge.to),n:He,top:Ge.base+Ge.height-.17,base:Ge.base,stemAt:we===0?.36:void 0})}const le=Zt.doorWidth/2;Ke(s.painted,c,-2.5/2,Zt.wallWidth/2,-.09,.09,0,Zt.wallHeight+Zt.rise);for(const we of Zt.steps){Ke(s.painted,c,-we.width/2,we.width/2,we.front,we.back,0,we.top-.02),Ke(s.painted,c,-we.width/2+.001,we.width/2-.001,we.front+.002,we.back-.001,we.top-.02,we.top-.003);for(let be=0;be<6;be++){const ze=we.width*(be/6-.5);Ke(s.terra,c,ze,ze+we.width/6-.004,we.front,we.back-.004,we.top-.02,we.top)}}{const{height:we,ring:be}=Zt.bed,[ze,ke]=Zt.steps,[Ie,He]=et(c,be[0][0],be[0][1]),[Ve,Qe]=et(c,...H(At,0,.92)),Ze=ke.width/2,Ge=ze.width/2+.14,Oe=-.18/2,je=(st,pt)=>H(c,st,pt),gt=[je(Ze,Oe),je(Ze,ke.back),je(Ze,ze.back),je(Ge-.003,ze.back),je(Ge-.003,Qe-.003),je(Ve,Qe-.003),je(Ve,Oe)],Ft=(st,pt,y)=>s.painted.quad([pt[0],y,pt[1]],[st[0],y,st[1]],[st[0],we,st[1]],[pt[0],we,pt[1]]);Ft(gt[1],gt[2],ke.top-.02);for(let st=2;st<gt.length-1;st++)Ft(gt[st],gt[st+1],st===2?ze.top-.02:-.012);const Nt=we-.06,e0=[je(Ge+.035,He+.105),je(Ge+.035,ze.back+.035),je(Ie+.014,ze.back+.035),je(Ie+.014,Oe-.11),je(Ve-.06,Oe-.11),je(Ve-.06,He+.105)];s.painted.horizontal(gt,we,!0,void 0,[e0]);for(let st=0;st<e0.length;st++)Ft(e0[st],e0[(st+1)%e0.length],Nt);s.coir.horizontal(e0,Nt)}{const{ring:we,height:be}=Zt.eastPlanter,[,,[ze],[,ke],[Ie]]=we.map(([st,pt])=>et(c,st,pt)),[He,Ve,Qe]=Zt.steps,Ze=-Ve.width/2,Ge=-.18/2,Oe=(st,pt)=>H(c,st,pt),je=Ie+.12,gt=[Oe(Ze,Ge),Oe(Ze,Qe.front),Oe(Ze,Ve.back-.004),Oe(Ze,He.back),Oe(-He.width/2,He.back),Oe(ze,He.back),Oe(ze,ke+.03),Oe(ze-.009,ke+.009),Oe(ze-.03,ke),Oe(je,ke),Oe(je,-1.119),Oe(Ie-.018,-1.119),Oe(Ie-.018,Ge),Oe(-2.5/2,Ge)],Ft=(st,pt,y)=>{for(let M=0;M<y;M++){const[q,I]=st[M],[T,j]=st[(M+1)%st.length],W=pt[M]??-.012;W>=be||s.painted.quad([q,W,I],[T,W,j],[T,be,j],[q,be,I])}};Ft(gt,[Qe.top,Ve.top-.02,Ve.top,He.top-.02],gt.length-1);const Nt=[Oe(Ie+.1,ke+.12),Oe(ze,ke+.12),Oe(ze,Ge-.09),Oe(Ie+.1,Ge-.09)];s.painted.horizontal(gt,be,!0,void 0,[Nt]);const e0=be-.065;Ft(Nt,Nt.map(()=>e0),Nt.length),s.coir.horizontal(Nt,e0)}{const we=Zt.rise,be=we+Zt.doorHeight,ze=le-.054,ke=ze-.077,Ie=s.timberDark,He=Ie.seed,Ve=(st,pt,y)=>{const[M,q]=H(c,st,pt);return[M,y,q]},Qe=[[we+.009,we+.124],[we+.67,we+.819],[be-.168,be-.079]];Ke(Ie,c,-le,le,-.098,-.086,we,be);for(const[st,pt]of[[Qe[0][1],Qe[1][0]],[Qe[1][1],Qe[2][0]]]){const y=pt-st,M=qe+B0+.1;Ie.seed=-y;for(let q=0;q<4;q++){const I=ke*(q*.5-1),T=I+ke*.5,j=(V,Z)=>[q%2?.106-V:V,M+(q<2?Z:y-Z)],W=(V,Z,O,K,me,re)=>Ie.quadUV(Ve(V,Z,st),Ve(V,Z,pt),Ve(K,me,pt),Ve(K,me,st),j(O,0),j(O,y),j(re,y),j(re,0));W(I,-.098,0,I+.005,-.108,.003),W(I+.005,-.108,.003,T-.005,-.108,.103),W(T-.005,-.108,.103,T,-.098,.106)}}Ie.seed=He;for(const st of[-1,1]){const pt=(y,M,q,I)=>Ke(Ie,c,st>0?y:-M,st>0?M:-y,q,-.097,we,I);pt(ke,ze,-.13,be-.079),pt(ze+.009,le,-.125,be-.046),pt(ze+.017,ze+.032,-.142,be-.061)}Ke(Ie,c,-le,le,-.125,-.097,be-.046,be),Ke(Ie,c,-ze-.032,ze+.032,-.142,-.097,be-.061,be-.046),Ie.horizontal(Lt(c,-ze-.032,ze+.032,-.142,-.098),be-.061,!1);for(const[st,pt]of Qe){const y=(M,q,I,T)=>Ie.quadUV(Ve(-ke,q,M),Ve(-ke,T,I),Ve(ke,T,I),Ve(ke,q,M),[M,0],[I,0],[I,2*ke],[M,2*ke]);y(st,-.098,st,-.124),y(st,-.124,st+.007,-.13),y(st+.007,-.13,pt-.007,-.13),y(pt-.007,-.13,pt,-.124),y(pt,-.124,pt,-.098)}const Ze=-ze+.041,Ge=we+.81;Ke(s.ironB,c,Ze-.017,Ze+.017,-.141,-.128,Ge-.126,Ge+.058),Ke(s.ironB,c,Ze-.009,Ze+.009,-.18,-.139,Ge-.009,Ge+.009),Ke(s.ironB,c,Ze-.012,Ze+.079,-.184,-.17,Ge-.009,Ge+.009);const[Oe,je]=H(c,Ze+.049,-.129),gt=new N(-c.cx,0,-c.cz),Ft=new Po().setFromUnitVectors(new N(0,1,0),gt),Nt=N0([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);u0.push(Nt.applyQuaternion(Ft).translate(Oe,Ge-.091,je));for(const st of[-le-Zt.frame.width,le])Ke(s.painted,c,st,st+Zt.frame.width,-.15,.1,0,2.36);Ke(s.painted,c,-le,le,-.15,.1,be,2.36),s.painted.horizontal(Lt(c,-le,le,-.15,-.125),be,!1);const e0=(st,pt,y,M,q)=>{const I=j=>{const W=st*(j/8-1),V=.0275*(1+Math.cos(Math.PI*W/st)),Z=(O,K)=>{const[me,re]=H(c,W,O);return[me,K+V,re]};return[Z(pt-.06,M),Z(-pt,M),Z(-pt,y),Z(pt-.06,y)]};let T=I(0);s.painted.quad(T[0],T[1],T[2],T[3]);for(let j=1;j<=16;j++){const W=I(j);for(let V=q?0:1;V<4;V++){const Z=(V+1)%4;s.painted.quad(T[V],W[V],W[Z],T[Z])}T=W}s.painted.quad(T[3],T[2],T[1],T[0])};e0(Zt.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),e0(Zt.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Pe=sn.walls.find(we=>we.id==="cervantes-north-garden-wall-west"),[ae,De]=Pe.points,Be=Gt(De,[ae[0]-De[0],ae[1]-De[1]]),ot=Math.hypot(ae[0]-De[0],ae[1]-De[1]);Ke(s.painted,Be,0,ot,-.11,.11,0,Pe.height+mt),Ke(s.painted,Be,0,ot,-.14,.14,Pe.height+mt,Pe.height+mt+.065);for(const we of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:H(Be,we,-.13),q:H(Be,we+2.12,-.13),n:[-Be.cx,-Be.cz],top:2.75,base:1.25});for(const we of[-.535,-.175])Ke(s.ironB,At,-1.015,-.665,we-.175,we+.175,0,.004),Ke(t,At,-1.004,-.676,we-.164,we+.164,.004,.006);X0.forEach((we,be)=>{const ze=mt*(be+1)/X0.length;Ke(s.painted,At,we,X0[be+1]??v0,.02,.78,0,ze-.005),Ke(t,At,we-.016,we+.095,.01,.78,ze-.043,ze+.004)})}Fc(s,e,o,i,l);const ut=Kt,$t=6.05;Ke(s.stucco,ut,W0,b0,-qt-.3,-qt,0,$t),Ke(s.stucco,ut,W0,b0,qt,qt+.3,0,$t),Ke(s.painted,ut,W0,b0,-qt,qt,F0,F0+.25),Ke(s.stucco,ut,W0,b0,-qt-.3,qt+.3,$t-.2,$t),s.soffit.horizontal(Lt(ut,W0,b0,-qt,qt),F0,!1),k.push(Do(ut,W0-.3,qt+.3,0,$t,qt-.1,mt+1.48,.3)),k.push(Do(ut,b0-.3,qt+.3,0,$t,1.1,mt+1.73,.3));{const[C,X]=H(ut,3.4,0);Un(s,ut,3.4,F0),r.push({x:C,y:F0-.39,z:X}),n.push({x:C,y:F0-.39,z:X,hanging:!0});const te=H(ut,W0-.3,-qt-.3),ee=H(ut,W0-.3,qt+.3),pe=ee[0]-te[0],Q=ee[1]-te[1],oe=Math.hypot(pe,Q),xe=[pe/oe,Q/oe];ms(s,{p:te,d:xe,n:[-ut.ax,-ut.az],len:oe,H:$t});const Me=H(ut,1.68,qt-.01);i.push({x:Me[0],y:mt+1.74,z:Me[1],nx:-ut.cx,nz:-ut.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Se of[-1,1]){const Ae=(_,F,le,Pe,ae,De,Be)=>Ke(_,ut,F,le,Se*qt-Math.max(Se*Pe,Se*ae),Se*qt-Math.min(Se*Pe,Se*ae),mt+De,mt+Be);Ae(s.painted,W0,7.1,0,.045,0,.14),Ae(s.timberDark,2.24,3.96,0,.084,0,2.3),Ae(s.painted,2.18,4.02,0,.26,0,.095),Ae(s.terra,2.23,3.97,.08,.24,.095,.11);for(const _ of[2.33,3.11]){Ae(s.timber,_,_+.76,.084,.11,.11,2.22);for(const[F,le]of[[.2,.86],[.97,2.13]])Ae(s.timberDark,_+.08,_+.68,.11,.132,F,le),Ae(s.timber,_+.11,_+.65,.132,.145,F+.035,le-.035)}for(const _ of[3.02,3.16])Ae(s.ironB,_,_+.034,.11,.19,.92,.98);Ae(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let _=0;_<18;_++)Ae(s.timber,5.16,5.88,.035,.056,1.04+.055*_,1.08+.055*_);Ae(s.terra,5.08,5.96,0,.13,.96,1)}}{const C=L0.find(_=>_.id==="miguel-inner"),X=C.pts[C.pts.length-2],te=C.pts[C.pts.length-1],ee=Gt(X,[te[0]-X[0],te[1]-X[1]]),pe=Math.hypot(te[0]-X[0],te[1]-X[1]);k.push(Do(ee,pe-.6,2.6,0,3.6,.85,mt+2,.35));for(const _ of[-1,1]){const F=(ae,De,Be,ot,we,be,ze)=>Ke(ae,Ot,De,Be,_>0?ot:-we,_>0?we:-ot,mt+be,mt+ze);F(s.painted,-.36,A0-.94,1.27,1.55,0,3.4),F(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ae of[1.14,1.85]){for(const[De,Be]of[[.12,.84],[.95,2.15]])F(s.timber,ae,ae+.65,1.18,1.2,De,Be);F(s.ironB,ae+.53,ae+.58,1.13,1.19,.89,.95)}F(s.painted,1.03,2.63,1.03,1.265,0,.08);const le=H(Ot,A0-1,_*.54),Pe=H(Ot,A0-1,_*1.7);l.push({p:le,q:Pe,n:[-Ot.ax,-Ot.az],top:3.28,base:2.48})}s.soffit.horizontal(Lt(Ot,-.35,A0,-1.27,1.27),F0,!1),Ke(s.painted,Ot,-.35,A0,-1.4,1.4,F0,F0+.24);for(const _ of[2.55,7.35])Un(s,Ot,_,F0);for(const _ of[-1,1]){const F=1.27*_,le=Math.min(F,F-_*.05),Pe=Math.max(F,F-_*.05);Ke(s.timberDark,Ot,6.35,7.26,le,Pe,mt,mt+2.14);for(let ae=0;ae<3;ae++)Ke(s.timber,Ot,6.43,7.18,le-.02,Pe+.02,mt+.16+ae*.63,mt+.71+ae*.63)}k.push(Do(Ot,A0-1.18,1.55,0,4,1.05,mt+1.68,.24));const Q=H(ee,pe-.6,2.6),oe=H(ee,pe-.6,-2.6),xe=oe[0]-Q[0],Me=oe[1]-Q[1],Se=Math.hypot(xe,Me),Ae=[xe/Se,Me/Se];ms(s,{p:Q,d:Ae,n:[Ae[1],-Ae[0]],len:Se,H:3.6})}const i0=(C,X)=>{const[te,ee]=et(At,C,X);return te>-.95&&te<4.3&&ee<0},Qt=(C,X)=>Ba(p,C,X),vt=(C,X)=>z0(x0[1],C,X,.35)||z0(x0[2],C,X,.35)||z0(x0[3],C,X,.35)||z0(x0[0],C,X,.1);for(const C of L0){let X=0;for(let te=0;te+1<C.pts.length;te++){const ee=C.pts[te],pe=C.pts[te+1],Q=Math.hypot(pe[0]-ee[0],pe[1]-ee[1]),oe=[(pe[0]-ee[0])/Q,(pe[1]-ee[1])/Q];for(const xe of[-1,1]){const Me=[-oe[1]*xe,oe[0]*xe],Se=.3;let Ae=null,_=null;const F=Pe=>{if(Ae===null)return;const ae=Ae,De=Pe,Be=ee[0]+oe[0]*((ae+De)/2)+Me[0]*(C.hw+.06),ot=ee[1]+oe[1]*((ae+De)/2)+Me[1]*(C.hw+.06),we=b1(Be,ot);if(C.id==="cervantes"&&xe>0&&(te===2||te===1&&ae>Q-1.3)){Ae=null;return}if(C.id==="cervantes"&&te===2){const be=(ke,Ie,He)=>[ee[0]+oe[0]*ke+Me[0]*Ie,He,ee[1]+oe[1]*ke+Me[1]*Ie],ze=[ae,...ae<v0&&De>v0?[v0]:[],De];for(let ke=1;ke<ze.length;ke++){const Ie=ze[ke-1],He=ze[ke],Ve=.18+mt*Math.min(1,Ie/v0),Qe=.18+mt*Math.min(1,He/v0),Ze=xe>0?.75:.87,Ge=1.62-Ze;s.painted.quad(be(Ie,Ze,Ve),be(Ie,Ge,Ve),be(He,Ge,Qe),be(He,Ze,Qe)),s.painted.quad(be(Ie,Ze,0),be(Ie,Ze,Ve),be(He,Ze,Qe),be(He,Ze,0)),s.painted.quad(be(He,Ge,0),be(He,Ge,Qe),be(Ie,Ge,Ve),be(Ie,Ge,0))}Ae=null;return}s.painted.obox(Be,ot,oe[0],oe[1],De-ae,.12,0,we+.2),Ae=null},le=Pe=>{if(_===null)return;const ae=_,De=Pe;if(De-ae>.5){const Be=C.front+.13,ot=ee[0]+oe[0]*((ae+De)/2)+Me[0]*Be,we=ee[1]+oe[1]*((ae+De)/2)+Me[1]*Be,be=te===2&&xe<0&&Math.abs(ae-4.2)<.01&&De===Q,ze=C.id==="cervantes"&&(be||Hn(ot,we))?Ro([s.stucco.idx,s.painted.idx]):void 0,ke=1.85;s.stucco.obox(ot,we,oe[0],oe[1],De-ae,.26,-.02,ke),s.painted.obox(ot,we,oe[0],oe[1],De-ae+.02,.32,ke,ke+.06),s.painted.obox(ot,we,oe[0],oe[1],De-ae,.2,ke+.06,ke+.12),ze==null||ze();const Ie=[ee[0]+oe[0]*ae+Me[0]*C.front,ee[1]+oe[1]*ae+Me[1]*C.front],He=[ee[0]+oe[0]*De+Me[0]*C.front,ee[1]+oe[1]*De+Me[1]*C.front];l.push({p:Ie,q:He,n:[-Me[0],-Me[1]],top:ke+.1})}_=null};for(let Pe=0;Pe<Q;Pe+=Se){const ae=Pe+Se/2,De=ee[0]+oe[0]*ae+Me[0]*(C.hw+.06),Be=ee[1]+oe[1]*ae+Me[1]*(C.hw+.06);let ot=!Qt(De,Be)&&!vt(De,Be);for(const Nt of L0)Nt!==C&&Ao(Nt,De,Be).d<Nt.hw+.1&&(ot=!1);for(const Nt of x0)z0(Nt,De,Be,.05)&&(ot=!1);De>it.x0&&De<it.x1&&Be>it.z0&&Be<it.z1&&(ot=!1);const we=C.id==="pool-link"||C.id==="elena-north"&&ae<v1+8.8,be=C.id==="cervantes"&&xe>0&&Math.abs(et(c,De,Be)[0])<.72,ze=C===w1||C===ga&&(te>0||ae>29.6||ae<(xe>0?18.6:10)),ke=C.id==="cervantes"&&xe<0&&i0(De,Be);(be||we||ze||ke)&&(ot=!1);const Ie=C.id==="cervantes"&&Hn(De,Be);ot&&!Ie&&Ae===null&&(Ae=Pe),(!ot||Ie)&&F(Pe);const He=ee[0]+oe[0]*ae+Me[0]*(C.front+.15),Ve=ee[1]+oe[1]*ae+Me[1]*(C.front+.15);let Qe=!Qt(He,Ve)&&!vt(He,Ve)&&!aa(He,Ve,.3);for(const Nt of L0)Nt!==C&&Ao(Nt,He,Ve).d<Nt.front+.05&&(Qe=!1);Math.hypot(He+145.08,Ve-52.69)<3.3&&(Qe=!1),(ze||ke||we||C.id==="elena-north"&&xe>0&&ae>33||C.id==="cervantes"&&xe>0&&X+ae>12.5)&&(Qe=!1),Qe&&_===null&&(_=Pe),Qe||le(Pe);const Ze=(C.hw+.15+C.front)/2,Ge=ee[0]+oe[0]*ae+Me[0]*Ze,Oe=ee[1]+oe[1]*ae+Me[1]*Ze,[je,gt]=et(At,Ge,Oe);!(je>-.8&&je<4.2&&gt<-.7&&gt>-3)&&ot&&!Qt(Ge,Oe)&&!aa(Ge,Oe,.1)&&Math.round(ae/Se)%2===0&&u.push({x:Ge,z:Oe,nx:Me[0],nz:Me[1],width:C.front-C.hw-.2,lane:C.id,s:X+ae})}F(Q),le(Q)}X+=Q}}s.painted.obox((it.x0+it.x1)/2,it.z1+.1,1,0,it.x1-it.x0,.2,0,.5),Nc(s),Sc(s),kc(o,e);const lt=(C,X,te=!0,ee="")=>{if(!C.vertexCount)return;const pe=new ct(C.build(),X);pe.castShadow=te,pe.receiveShadow=!0,pe.name=ee,o.add(pe)};lt(Et,dt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),lt(Re,dt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:U0},surface:`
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
  vec2 centre = axis*(${d0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),lt(a,k1(),!0,"eva-whitewash"),lt(s.stucco,e.stucco,!0,"stucco"),lt(s.painted,e.painted,!0,"painted"),lt(s.glass,e.glass,!1,"glass"),lt(s.timber,e.timber,!0,"timber"),lt(s.timberDark,e.timberDark,!0,"timberDark"),lt(s.ironG,e.ironGreen,!0,"ironG"),lt(s.ironB,e.ironBlack,!0,"ironB"),lt(s.terra,e.terracotta,!0,"terra"),lt(s.eaveClay,e.pot,!0,"eave-course"),lt(s.roof,e.roof,!0,"roof"),lt(s.soffit,e.painted,!1,"soffit"),lt(s.lantern,e.lanternPane,!1,"lantern"),lt(s.pane,e.lanternPane,!1,"lantern-panes");{const C=new Js(.032,12,8);for(const X of r){const te=new ct(C,e.bulb);te.position.set(X.x,X.y,X.z),te.scale.set(1,1.35,1),o.add(te)}}if(u0.length){const C=new ct($o(u0),e.ironBlack);C.castShadow=!0,C.receiveShadow=!0,C.name="lantern-iron",o.add(C)}if(es.length){const C=new ct($o(es),e.terracotta);C.castShadow=!0,C.receiveShadow=!0,C.name="tile-mouths",o.add(C)}lt(t,e.junctionStone,!0,"elena-inserts"),lt(Ut,Yc(),!1,"elena-lion-border"),lt(s.ceramic,e.ceramicBlue,!1,"ceramic"),lt(s.awning,e.awning,!0,"awnings"),lt(s.shutterG,e.timberGreen,!0,"shutters-green"),lt(s.coir,e.coir,!1,"doormats"),lt(s.hose,e.hose,!0,"hose"),lt(s.rubber,e.rubber,!1,"rubber");for(const[C,X]of k.entries()){const te=new ct(X,C<2?e.painted:e.stucco);te.castShadow=!0,te.receiveShadow=!0,o.add(te)}{const[C,X]=H(Ce,k0/2,0),[te,ee]=H(Kt,b0/2,0),pe=oe=>Math.min(Math.hypot(oe[0]-C,oe[1]-X),Math.hypot(oe[0]-te,oe[1]-ee)),Q=on.slice().sort((oe,xe)=>pe(oe)-pe(xe)).slice(0,24);tt.uStains.value.forEach((oe,xe)=>Q[xe]?oe.set(Q[xe][0],Q[xe][1],Q[xe][2],Q[xe][3]):oe.set(0,0,0,0))}return{group:o,masses:p,lanterns:n,climbers:l,beds:u,signs:i,bulbs:r}}function r2(){return{stucco:Fa(),stuccoWarm:Fa(new Ne(1,.97,.92),"stuccoWarm"),painted:Bi(),glass:Zi(),timber:$s(new Ne(.3,.15,.07),"timber"),timberDark:$s(new Ne(.16,.085,.045),"timberDark"),timberBench:$s(new Ne(.11,.07,.045),"timberBench"),ironGreen:ta(new Ne(.035,.085,.055),"ironGreen"),ironBlack:ta(new Ne(.018,.018,.02),"ironBlack"),terracotta:Oi(),rubber:Yi(),roof:Xi(),leaves:_n("leaves",.72),bracts:_n("bracts",.6),fronds:_n("fronds",.5),bark:ln(),palmBark:ln(new Ne(.24,.19,.13),"palmbark"),pot:Ji(),ceramicBlue:hn(null,new Ne(.55,.62,.78),"ceramicBlue"),ceramicWhite:hn(null,new Ne(.8,.8,.76),"ceramicWhite"),coping:Qi(),steel:oc(),poolTile:nc(),awning:Ki(),lantern:Na(7),lanternPane:ac(),bulb:Na(55),foliageCore:tc(),brass:ec(),lawnLime:dt({key:"elena-rim",surface:`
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
}`}),junctionStone:dt({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. Keep the two flush lids and the E1 aggregate unchanged.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${At.ox},${At.oz});
  vec2 axis = vec2(${At.ax},${At.az});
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
}`}),lawn:dt({key:"elena-turf",uniforms:{uPoolPlan:{value:m1()}},surface:`
${p1}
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
}`}),cushion:Xo(new Ne(.72,.68,.6),"cushion"),lounger:Xo(new Ne(.75,.74,.72),"loungerframe"),lifeRing:Xo(new Ne(.75,.12,.06),"lifering"),lifeRingWhite:Xo(new Ne(.8,.8,.78),"liferingw"),soil:Xo(new Ne(.12,.08,.05),"soil"),timberGreen:$s(new Ne(.035,.11,.06),"timberGreen"),coir:rc(),hose:Xo(new Ne(.03,.22,.06),"hose"),soilMound:ic()}}function i2(e,t,o){const{water:a,id:s}=t,r=new rt,n=new rt,l=new rt;l.horizontal(a,Ri);const u=a.map(([i,f],h)=>{const[p,d]=a[(h+a.length-1)%a.length],[m,w]=a[(h+1)%a.length],b=Math.hypot(w-d,m-p);return(g,v)=>[i+(w-d)*g/b,v,f-(m-p)*g/b]});let c=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,h=u[i],p=u[f],d=c+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);n.quadUV(h(0,-.4),p(0,-.4),p(0,0),h(0,0),[c,-.4],[d,-.4],[d,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<m.length;w++){const b=m[w-1],g=m[w];r.quadUV(h(...b),p(...b),p(...g),h(...g),[c,0],[d,0],[d,.03],[c,.03])}c=d}for(const[i,f,h]of[[n,o.poolTile,"mosaic"],[r,o.coping,"coping"],[l,sc(t),"water"]]){const p=new ct(i.build(),f);p.name=s+"-"+h,p.receiveShadow=!0,p.castShadow=h==="coping",e.add(p)}}function c2(e,t){const o=new G0;o.name="pool-gardens";const a=[];for(const h of t)i2(o,h,e);const s=[],r=(h,p=.022)=>{const d=new Is(h.map(m=>new N(...m)));s.push(new qs(d,h.length*7,p,10,!1))},n=(h,p)=>{s.push(new q0(.055,.07,.028,16).translate(h,.014,p))};function l(h,p,d){const[m,w]=d,b=p[0]-h[0],g=p[1]-h[1],v=Math.hypot(b,g);for(const S of[-1,1]){const[P,A]=S<0?h:p,k=m+b*S/2,x=w+g*S/2;n(P,A),r([[P,0,A],[P,.59,A],[(P+k)/2,.79,(A+x)/2],[k,.56,x],[k,-.96,x]]),a.push({x:P,z:A,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new Lo(v,.028,.1).rotateY(-Math.atan2(g,b)).translate(m,S,w))}for(const h of t)for(const p of h.ladders??[])l(...p);for(const{steps:h}of t){if(!h)continue;const{start:[p,d],forward:[m,w]}=h;for(const b of[-.35,.35]){const g=(S,P)=>[p+S*m-b*w,P,d+S*w+b*m],v=g(-.35,0);n(v[0],v[2]),r([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),a.push({x:v[0],z:v[2],r:.08})}}for(const[h,p]of t.flatMap(d=>d.showers??[]))n(h,p),r([[h,0,p],[h,1.8,p],[h-.03,1.99,p],[h-.19,2.13,p],[h-.33,2.13,p],[h-.36,2.09,p]],.024),s.push(new q0(.031,.068,.046,20).translate(h-.36,2.07,p)),s.push(new q0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,p)),a.push({x:h,z:p,r:.07});const u=[],c=[];for(const[h,p]of t.flatMap(d=>d.covers??[]))u.push(new q0(.14,.14,.008,48).translate(h,.004,p)),c.push(new q0(.012,.012,.003,12).translate(h+.08,.009,p));for(const[h,p]of t.flatMap(d=>d.drains??[])){const d=new rt;d.box(h-.19,0,p-.19,h+.19,.006,p+.19),u.push(d.build()),c.push(new q0(.15,.15,.006,48).translate(h,.009,p));for(const m of[.054,.079,.104,.129])s.push(new jo(m,.004,6,48).rotateX(Math.PI/2).translate(h,.013,p));for(let m=0;m<4;m++)s.push(new Lo(.27,.005,.008).rotateY(m*Math.PI/4).translate(h,.014,p));s.push(new q0(.042,.042,.01,24).translate(h,.015,p))}for(const[h,p]of[[u,e.coping],[c,e.ironBlack]]){if(!h.length)continue;const d=new ct($o(h),p);d.receiveShadow=!0,o.add(d)}const i=[],f=[];for(const{centre:h,rings:p}of t)for(const[d,m]of p??[]){const w=Math.atan2(h[0]-d,h[1]-m);n(d,m),s.push(new q0(.025,.031,1.23,12).translate(d,.615,m));const b=g=>g.translate(0,0,.104).rotateY(w).translate(d,.92,m);s.push(new Lo(.042,.04,.21).rotateY(w).translate(d+.08*Math.sin(w),1.135,m+.08*Math.cos(w))),i.push(b(new jo(.287,.064,14,56)));for(let g=0;g<4;g++)f.push(b(new jo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),f.push(b(new jo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));a.push({x:d,z:m,r:.13})}for(const[h,p]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!h.length)continue;const d=new ct($o(h),p);d.castShadow=d.receiveShadow=!0,o.add(d)}return{group:o,obstacles:a}}function l2(e){const{group:t,obstacles:o}=c2(e,[yn,Mn]),a=new rt,s=new rt;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let l=0;l<10;l++)a.box(n-.228,.062+.04*l,.454,n+.228,.09+.04*l,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const l=new ct(r.build(),n);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,t.add(l)}return o.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:o}}function h2(e,t,o=!1){const s=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,s);const l=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<l;c++)n.beginPath(),n.moveTo(c/l*512,0),n.lineTo(c/l*512,s),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=s*.06,n.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,f,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+f/2,50,f-6),c+=f+12}}if(o||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,s),n.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(f*c+1,0,c-2,s),n.fillStyle="#fffced",n.fillText(i,(f+.5)*c,s*.54,c-5))})}const u=new vn(r);return u.colorSpace=ua,u.anisotropy=4,u}function vs(e,t=18){return new s1(e.map(([o,a])=>new o0(o,a)),t)}function f2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new rt,o=64,a=t.vertex([0,-.008,0],[0,-1,0],0,0),s=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[u,c,i]of e){const f=i*Math.PI/180,h=Array.from({length:o},(p,d)=>{const m=2*Math.PI*d/o,w=Math.cos(m),b=Math.sin(m),g=w*u/1e3,v=b*u/1e3;return t.vertex([g,c/1e3,v],[w*Math.sin(f),Math.cos(f),b*Math.sin(f)],g,v)});for(let p=0;p<o;p++){const d=(p+1)%o;r.length?(t.tri(r[p],h[p],h[d]),t.tri(r[p],h[d],r[d])):t.tri(a,h[p],h[d])}r=h}for(let u=0;u<o;u++)t.tri(s,r[(u+1)%o],r[u]);const n=dt({key:"elena-lawn-cover",surface:`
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
}`}),l=new ct(t.build(),n);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function u2(e,t){const o=new G0;o.name="props";const a=[],s=[];for(const v of t.signs){const S=v.h??(v.text.length<=3?.18:.22),P=new o1(v.w,S),A=hn(h2(v.text,v.w,v.darkTiles),new Ne(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),k=new ct(P,A);k.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),k.lookAt(v.x+v.nx,v.y,v.z+v.nz),o.add(k)}const r=vs([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=vs([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=vs([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=vs([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=vs(c,32),f=i.getIndex().array,h=(c.length-1)*6,p=[],d=[];for(let v=0;v<f.length;v+=h){const S=v+h;p.push(...f.subarray(v,S-6)),d.push(...f.subarray(S-6,S))}i.setIndex(p.concat(d)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,d.length,1);const m=dt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${qe.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Ce.ox},${Ce.oz}), vec2(${Ce.cx},${Ce.cz})));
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
    }`}),w=(v,S,P,A,k="none",x=!1,E=0)=>{const D=E?new ct(i,[m,e.soil]):new ct(x?l:A?r:n,x?e.ceramicBlue:e.pot);E&&!A&&D.scale.set(.66,.64,.66),D.position.set(v,S+(E?.012*(A?1:.7):.03),P);const U=new ct(u,E?m:e.pot);U.position.set(v,S,P),U.scale.setScalar(A?1:.7),U.receiveShadow=!0,o.add(U),D.rotation.y=v*3.1,D.castShadow=!0,D.receiveShadow=!0,o.add(D);const B=A?.5:x?.55:.31;a.push({x:v,y:S+B+(E&&A?.47-E*.055:A?.45:.26),z:P,r:E&&A?.46:A?.48:.28,n:A?520:180,flower:k,hall:!!E}),s.push({x:v,z:P,r:A?.38:.25})};for(const v of[-1,1]){const[S,P]=H(Ce,8.25,v);w(S,qe,P,!0,"none",!1,v)}const b=new rt,g=new rt;for(const[v,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,A]=H(Ce,v,S),k=(x,E,D,U,B,L,R)=>{const[se,ce]=H(Ce,v+E,S+D);x.obox(se,ce,Ce.ax,Ce.az,U,B,qe+L,qe+R)};k(b,0,0,.677,.395,0,.255),k(g,0,0,.636,.357,.255,.292);for(const x of[-1,1])k(b,x*.33,0,.04,.42,.255,.314),k(b,0,x*.19,.62,.04,.255,.314);s.push({x:P,z:A,r:.25}),a.push({x:P,y:qe+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[E,D]=H(Ce,v+.24*x,S);a.push({x:E,y:qe+.81+x*.23+(S>0?.12:0),z:D,r:.34+.03*x,n:235,hall:!0})}}for(const v of[new ct(b.build(),e.painted),new ct(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",o.add(v);for(const[v,S,P]of[[1.78,-qt+.35,!0],[1.68,qt-.35,!0],[5.6,-qt+.3,!1]]){const[A,k]=H(Kt,v,S);w(A,mt,k,P,"none",!P)}for(const v of[-1,1]){const[S,P]=H(Ot,A0-1.72,v*.86);w(S,mt,P,!1,"red")}for(const[v,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(v,0,S,!1,"red");{const v=new rt,[S,P]=H(Kt,5.75,qt-.28),A=Kt.ax,k=Kt.az;for(let E=-2;E<=2;E++)v.obox(S+Kt.cx*E*.082,P+Kt.cz*E*.082,A,k,1.5,.074,.42,.46);for(const E of[.55,.67,.79])v.obox(S+Kt.cx*.17,P+Kt.cz*.17,A,k,1.5,.045,E,E+.105);for(const E of[-.65,.65])v.obox(S+A*E,P+k*E,A,k,.06,.4,0,.42),v.obox(S+A*E+Kt.cx*.17,P+k*E+Kt.cz*.17,A,k,.05,.05,.42,.9);const x=new ct(v.build().translate(0,mt,0),e.timberBench);x.castShadow=!0,x.receiveShadow=!0,o.add(x),s.push({x:S+A*.5,z:P+k*.5,r:.35},{x:S-A*.5,z:P-k*.5,r:.35})}return o.add(f2()),{group:o,balls:a,obstacles:s}}const d2=`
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
}`,p2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function m2(e){const t=new G0;t.name="motes";const o=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)n[d*4]=Math.random(),n[d*4+1]=Math.random(),n[d*4+2]=Math.random(),n[d*4+3]=Math.random();const l=new V0;l.setAttribute("position",new Ma(r,3)),l.setAttribute("aSeed",new Ma(n,4));const u=s.a1-s.a0,c=s.c1-s.c0,i=new ha({vertexShader:d2,fragmentShader:p2,uniforms:{uTime:tt.uTime,uSunColor:tt.uSunColor,tShadow:{value:null},uShadowMat:{value:new g0},uBoxMin:{value:new N(0,s.y0,0)},uBoxSize:{value:new N(u,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:hr,depthWrite:!1,transparent:!0}),f=new fr(l,i);f.frustumCulled=!1;const[h,p]=H(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new N(s.f.ax,0,s.f.az),new N(0,1,0),new N(s.f.cx,0,s.f.cz)),f.matrix.setPosition(h,0,p),f.renderOrder=20,t.add(f),o.push(i)}return{group:t,bind:(s,r)=>{const n=s.shadow.map;for(const l of o)l.uniforms.tShadow.value=n?n.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!n}}}async function v2(e,t,o){const a=new G0;a.name="world";const s=r2(),r=()=>new Promise(G=>setTimeout(G,0));t(.05,"Laying the terracotta");const n=Hi(fc(dc)),l=new ct(Dc(D1),n);l.receiveShadow=!0,l.name="ground",a.add(l);{const G=new V0,$=[[1,k0,-Ye,.12],[d0.level.rampLength,k0,.12,Ye],[k0,Yt.a1,-Yt.hw,Yt.hw],[c0.a0,c0.a1+.3,-1.7,c0.hw]],Y=[],J=[];for(const[at,bt,Et,Ut]of $){const _t=Y.length/3;for(const[St,Dt]of[[at,Et],[bt,Et],[bt,Ut],[at,Ut]]){const[Rt,s0]=H(Ce,St,Dt);Y.push(Rt,qe,s0)}J.push(_t,_t+2,_t+1,_t,_t+3,_t+2)}if(G.setAttribute("position",new Vt(Y,3)),G.setAttribute("normal",new Vt(Y.map((at,bt)=>bt%3===1?1:0),3)),G.setAttribute("uv",new Vt(new Array(Y.length/3*2).fill(0),2)),G.setIndex(J),G.computeVertexNormals(),G.getAttribute("normal").getY(0)<0){for(let at=0;at<J.length;at+=3)[J[at+1],J[at+2]]=[J[at+2],J[at+1]];G.setIndex(J),G.computeVertexNormals()}const Ue=new ct(G,n);Ue.receiveShadow=!0,a.add(Ue)}await r();const u=new rt,c=(G,$,Y,J,Te,Ue,at=Ue)=>{const bt=(Et,Ut,_t)=>{const[St,Dt]=H(G,Et,Ut);return[St,_t,Dt]};u.quad(bt($,J,Ue),bt($,Te,Ue),bt(Y,Te,at),bt(Y,J,at))},i=-1.075;c(At,0,v0,i,.02,0,mt);const[f,h]=H(At,0,i),[p,d]=H(At,v0,i),m=[-At.cx,0,-At.cz];u.tri(u.vertex([f,0,h],m,0,0),u.vertex([p,mt,d],m,v0,mt),u.vertex([p,0,d],m,v0,0)),X0.forEach((G,$)=>c(At,G,X0[$+1]??v0,.02,.77,mt*($+1)/X0.length)),a.add(_c(s,n)),a.add(Tc(s)),a.add(Ec(s,n)),a.add(Ic(s,o.foliageDensity)),c(At,v0,r1,-1.12,1.12,mt);const w=(G,$=!1)=>{const Y=at=>et(At,...H(Kt,at,G))[1],J=$?b0:(-1.12-Y(0))/(Y(1)-Y(0)),[Te,Ue]=H(Kt,J,G);return[Te,mt+($?.001:0),Ue]};u.quad(w(-qt),w(qt),w(qt,!0),w(-qt,!0)),c(I0,0,yt.end,-.64,yt.across[0],0,.5),yt.risers.forEach((G,$)=>c(I0,G+Co,yt.risers[$+1]??yt.end,yt.across[0],yt.across[1],.5*($+1)/yt.risers.length)),a.add(Wc(s));const b=L0.find(G=>G.id==="miguel-inner");for(let G=1;G<b.pts.length;G++){const[$,Y]=b.pts[G-1],[J,Te]=b.pts[G],Ue=Gt([$,Y],[J-$,Te-Y]);c(Ue,-.07,Math.hypot(J-$,Te-Y)+.07,-1.15,1.15,mt+5e-4*G)}const g=(G,$)=>{const[Y,J]=H(Ot,-.35,G);if($)return[Y,mt+.002,J];const Ue=(-1.5-et(r0,Y,J)[1])/(Ot.ax*r0.cx+Ot.az*r0.cz);return[Y+Ot.ax*Ue,mt,J+Ot.az*Ue]};u.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),g1.draw(u);const v=new ct(u.build(),n);v.receiveShadow=!0,v.name="cervantes-upper-lane",a.add(v),t(.2,"Raising the walls");const S=a2(s);S.signs.push(..._r),a.add(S.group),a.add(lc(s,o.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const P=l2(s);a.add(P.group);const A=u2(s,S);a.add(A.group),await r();const k=[...P.obstacles,...A.obstacles],x=(G,$)=>{if(xc(G,$))return!1;const[Y,J]=et(Ce,G,$);if(Y>=Yt.a1-.34&&Y<=c0.a1&&Math.abs(J)<c0.hw)return!1;const Te=Y>k0-.55?1.15:Ye;let Ue=Y>=-1.38&&Y<Yt.a1-.34&&Math.abs(J)<Te-.22;if(Kn(Y,J,.22)&&(Ue=!0),Y>=0&&Y<Yt.a1&&Math.abs(J)<Ye&&!Ue)return!1;for(const kt of L0){const Re=Ao(kt,G,$);Re.d<=kt.hw-.05&&Re.s>=kt.walk[0]&&Re.s<=kt.walk[1]&&(Ue=!0)}if(!Ue)for(const kt of x0)z0(kt,G,$,-.22)&&(Ue=!0);!Ue&&G>it.x0+.25&&G<it.x1&&$>it.z0+.25&&$<it.z1-.25&&(Ue=!0),!Ue&&G>-137.65&&G<-119.7&&$>85.8&&$<99.3&&(Ue=Zn(G,$)||G>-137.58+Math.max(0,$-89.43)*.45&&G<-121&&$>86.3&&$<98);const[at,bt]=et(_s,G,$);at>=-.56&&at<qo-.22&&Math.abs(bt)<.31&&(Ue=!0);const[Et,Ut]=et(I0,G,$);if(Et>=0&&Et<yt.end&&(Ut<-.6||Ut>yt.across[1])&&Math.abs(Ut)<1.4||Et>2.4&&Et<3.7&&Math.abs(Ut)>.61&&Math.abs(Ut)<1.4||(Ue=Ar(G,$)||ki(G,$)||Da(G,$)||(Cr(G,$)??Ue),kr(G,$)||!Ue&&!Sr(G,$))||$>89&&$<101&&G<-134&&G>-140&&(ro(G,$,sa)||vr(G,$,sa)<.22))return!1;const[_t,St]=et(Ot,G,$);if(_t>A0-1.39&&_t<A0-.78&&Math.abs(St)>.8&&Math.abs(St)<1.8||_t>-.78&&_t<.1&&Math.abs(St)>.63&&Math.abs(St)<1.9)return!1;const[Dt,Rt]=et(a0,G,$);if(Dt>-1&&Dt<.4&&Math.abs(Rt)>.51&&Math.abs(Rt)<3.9)return!1;const[s0,Jt]=et(Kt,G,$);if(Math.abs(s0-b0+.15)<.36&&Math.abs(Jt)>.9&&Math.abs(Jt)<qt+.3||s0>W0-.48&&s0<W0+.15&&Math.abs(Jt)>1.14&&Math.abs(Jt)<1.94||Ci(G,$,.38)||qi(G,$,.38))return!1;for(const kt of k)if(Math.hypot(G-kt.x,$-kt.z)<kt.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const E=$c(s,S,o.foliageDensity,(G,$,Y)=>aa(G,$,Y),A.balls);a.add(E.group);const D=pc(E.group,s,o.foliageDensity);for(const G of E.obstacles)k.push(G);await r();const U=[];for(const G of S.lanterns.filter($=>$.hanging)){const $=new ur(16761993,1.3,6.5,2);$.position.set(G.x,G.y-.9,G.z),$.castShadow=!1,a.add($),U.push($)}const B=[];{const[G,$]=H(Ce,k0/2,0);B.push([G,$,Ce.ax,Ce.az,k0/2,Ye,co,2.4]);const[Y,J]=H(Kt,(b0+W0)/2,0),[Te,Ue]=H(Ot,A0/2,0);B.push([Te,Ue,Ot.ax,Ot.az,A0/2,1.27,F0,1.5]),B.push([Y,J,Kt.ax,Kt.az,(b0-W0)/2,qt,F0,2.2])}ls("covered passages",B.length,tt.uCoverA.value.length),B.forEach((G,$)=>{tt.uCoverA.value[$].set(G[0],G[1],G[2],G[3]),tt.uCoverB.value[$].set(G[4],G[5],G[6],G[7])});const L=B.map(G=>({cx:G[0],cz:G[1],ax:G[2],az:G[3],halfLen:G[4]+1.2,halfWidth:G[5]+.2,height:G[6]+.2,density:.2}));{const G=Yt.a0,$=c0.a1,[Y,J]=H(Ce,(G+$)/2,0);L.push({cx:Y,cz:J,ax:Ce.ax,az:Ce.az,halfLen:($-G)/2,halfWidth:Yt.hw+.2,height:3.6,density:.18})}ls("shaft air boxes",L.length,Xt.air);const R=(G,$)=>{for(const Y of B){const J=G-Y[0],Te=$-Y[1],Ue=J*Y[2]+Te*Y[3],at=-J*Y[3]+Te*Y[2];if(Math.abs(Ue)<Y[4]&&Math.abs(at)<Y[5]+.1)return Math.min(1,(Y[4]-Math.abs(Ue))/2)}return 0},se=(G,$)=>{for(const Te of A1.mats){const Ue=G-Te.x,at=$-Te.z,bt=Math.cos(Te.angle),Et=Math.sin(Te.angle);if(Math.abs(bt*Ue+Et*at)<Te.along&&Math.abs(-Et*Ue+bt*at)<Te.across)return"pebble"}const[Y,J]=et(Ce,G,$);if(Kn(Y,J)&&Math.abs(J)>Ye)return"tile";if(Y>0&&Y<1.65&&J>.12&&J<Ye)return"rubber";for(const Te of x0)if(z0(Te,G,$)&&Te.kind===2)return"glaze";if(Da(G,$)&&i1(G,$)[0]>=.15)return"tile";if(Zn(G,$)||$>85&&G>-139)return"deck";for(const Te of L0)if(Ao(Te,G,$).d<Te.hw&&Te.kind===2)return"glaze";return"tile"},ce=m2([{f:Ce,a0:.2,a1:k0,c0:-Ye+.05,c1:Ye-.05,y0:qe+.1,y1:co-.1,n:1400},{f:Ce,a0:k0,a1:c0.a1,c0:-1.7,c1:c0.hw,y0:qe+.1,y1:3.3,n:1600}]);a.add(ce.group),e.add(a),t(1,"Ready");const ne=[...E.emitters,{x:Qn[0],z:Qn[1],kind:"pool"},{x:Jn[0],z:Jn[1],kind:"pool"}];return{group:a,sections:D,mats:s,arch:S,walkable:x,groundY:b1,surfaceAt:se,coverAt:R,airs:L,lights:U,emitters:ne,motes:ce}}const g2=2.1,Ya=3.8,w2=.75;class x2{constructor(t){ye(this,"x",0);ye(this,"z",0);ye(this,"yaw",0);ye(this,"pitch",0);ye(this,"eye",1.62);ye(this,"y",0);ye(this,"vx",0);ye(this,"vz",0);ye(this,"phase",0);ye(this,"crouchT",0);ye(this,"yawVel",0);ye(this,"dip",0);ye(this,"lastGround",0);ye(this,"onStep",null);ye(this,"speed",0);this.env=t}teleport(t,o,a,s,r){this.x=t,this.z=o,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,o),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,o,a){var A;this.yaw+=o.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-o.lookDY)),this.yawVel=this.yawVel*.85+o.lookDX/Math.max(t,.001)*.15;const s=o.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,t*8);const r=o.crouch?w2:o.run?Ya:g2,n=Math.sin(this.yaw),l=-Math.cos(this.yaw),u=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*o.move.y+u*o.move.x,f=l*o.move.y+c*o.move.x;const h=Math.hypot(i,f);h>1&&(i/=h,f/=h);const p=i*r,d=f*r,m=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*m),this.vz+=(d-this.vz)*Math.min(1,t*m);const w=this.x,b=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<g;k++){const x=this.vx*t/g,E=this.vz*t/g,D=this.x+x,U=this.z+E;this.env.walkable(D,U)?(this.x=D,this.z=U):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,U)?(this.z=U,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-w,this.z-b);this.speed=t>0?v/t:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const P=this.phase;this.phase+=v*(o.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(t,o,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=o,n=Math.min(1,this.speed/Ya),l=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+i*u,this.y+s+l+c-this.dip*r,this.z+f*u),t.rotation.order="YXZ";const h=Ht.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,h)}}function Xa(e,t,o=!1){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let l=0,u=0,c=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;o?(l=.99765*l+f*.099,u=.963*u+f*.2965,c=.57*c+f*1.0526,n[i]=(l+u+c+f*.1848)*.18):n[i]=f}}return s}function Za(e,t,o){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let l=0;l<a;l++){const u=l/e.sampleRate;n[l]=(Math.random()*2-1)*Math.pow(1-u/t,3)*.5}for(const l of o){const u=Math.floor((l+r*.0031)*e.sampleRate);u<a&&(n[u]+=.6*(1-l/t))}}return s}class b2{constructor(t){ye(this,"ctx",null);ye(this,"master");ye(this,"dry");ye(this,"wetIn");ye(this,"wetOut");ye(this,"passageSend");ye(this,"courtSend");ye(this,"noise");ye(this,"pink");ye(this,"cicadas",[]);ye(this,"pools");ye(this,"poolGain");ye(this,"poolPanner");ye(this,"outside");ye(this,"nextSong",0);ye(this,"nextVoice",0);ye(this,"birds");ye(this,"whistle");ye(this,"enabled",!0);this.pools=t.filter(o=>o.kind==="pool"),this.birds=t.filter(o=>o.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t;this.ctx=o,o.resume(),this.noise=Xa(o,3),this.pink=Xa(o,6,!0);const a=o.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=o.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=o.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,o.currentTime,.18),this.master.connect(a).connect(s).connect(o.destination),this.dry=o.createGain(),this.dry.connect(this.master),this.outside=o.createGain(),this.outside.connect(this.dry),this.wetIn=o.createGain(),this.wetOut=o.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=o.createConvolver();r.buffer=Za(o,.75,[.009,.018,.027,.041,.055]);const n=o.createConvolver();n.buffer=Za(o,1.3,[.03,.07]),this.passageSend=o.createGain(),this.courtSend=o.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),o.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,o=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=o,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,o,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=t,n.positionY.value=o,n.positionZ.value=a,n}beds(){const t=this.ctx;{const s=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=t.createGain();n.gain.value=.016;const l=t.createOscillator();l.frequency.value=.07;const u=t.createGain();u.gain.value=.009,l.connect(u).connect(n.gain),l.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const u=t.createGain();u.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(u.gain);const f=t.createGain();f.gain.value=420,c.connect(f).connect(l.frequency),c.start(),this.loop(this.pink,n).connect(l).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const o=this.birds,a=[];for(const s of o)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const l=t.createGain();l.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,u.connect(c).connect(l.gain),u.start();const i=t.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(l).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const n=t.createOscillator();n.frequency.value=.6;const l=t.createGain();l.gain.value=300,n.connect(l).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,o){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const h=Math.hypot(t-f.x,o-f.z);return h>5&&h<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const l=this.panner(n.x,4.4,n.z,8,.65);l.connect(this.outside);const u=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(f,h,p,d,m)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const b=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(h*u,c),w.frequency.exponentialRampToValueAtTime(p*u,c+b*.32),w.frequency.exponentialRampToValueAtTime(d*u,c+b*.86),w.frequency.exponentialRampToValueAtTime(d*u*.92,c+b);const g=a.createGain();g.gain.setValueAtTime(0,c);const v=m*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,c+.012),g.gain.exponentialRampToValueAtTime(v*.65,c+b*.62),g.gain.linearRampToValueAtTime(0,c+b),w.connect(g).connect(l),w.start(c),w.stop(c+b),c+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let h=0;h<f;h++){const p=3420-h*95;i(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,o,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const l=s.createBiquadFilter(),u=s.createBiquadFilter(),c=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,o/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,f=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,f=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,f=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,f=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(l).connect(u).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),t==="pebble")for(let h=1;h<3;h++){const p=s.createBufferSource();p.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,r+h*.025),d.gain.linearRampToValueAtTime(.12*i,r+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),p.connect(l),p.connect(d).connect(this.dry),p.start(r+h*.025,Math.random()*2,.05)}}update(t,o,a,s,r,n){if(!this.ctx)return;const l=this.ctx,u=l.listener,c=l.currentTime;u.positionX&&(u.positionX.setTargetAtTime(t,c,.05),u.positionY.setTargetAtTime(o,c,.05),u.positionZ.setTargetAtTime(a,c,.05),u.forwardX.setTargetAtTime(Math.sin(s),c,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((h,p)=>{const d=Math.max(0,Math.sin(n*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),c,.5)});let i=1/0,f;for(const h of this.pools){const p=Math.hypot(t-h.x,a-h.z);p<i&&(i=p,f=h)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,a)}}const R1=Gt([-100.46,74.56],[45.08,-26.42]),y2=(e,t)=>H(R1,e,t),W2=(e,t)=>et(R1,e,t),M2={x0:-125,x1:-46,z0:38,z1:154};function Ko(e,t,o,a,s,r,n){const[l,u]=y2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:l,z:u,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Ys=[Ko("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ko("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ko("E2B","Eva · bench",2727,38.4,0,235,-20),Ko("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ko("E2D","Eva · paving",2732,18.8,0,218,-45),Ko("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Xs,Ka]=N1.find(e=>e.id==="jorge").points,S2=Gt([Xs[0],Xs[1]],[Ka[0]-Xs[0],Ka[1]-Xs[1]]),z2=(e,t)=>H(S2,e,t),k2={x0:-140,x1:-15,z0:100,z1:198};function Jo(e,t,o,a,s,r,n,l){const[u,c]=z2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:u,z:c,yaw:r,pitch:n,fov:62,note:l}}const Zs=[Jo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Jo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Jo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Jo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Jo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Jo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],P2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),A2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],E2={x0:-130,x1:49,z0:90,z1:245},Ks=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...A2,...P2],Tt=e=>document.getElementById(e);function gs(e,t){Tt("loader-bar").style.width=Math.round(e*100)+"%",Tt("loader-text").textContent=t}function ia(e){const t=Tt("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Tt("loader").hidden=!0}const D2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function T2(e,t){if(z0(x0[1],e,t)||z0(x0[2],e,t))return"Calle Elena · covered walkway";if(z0(x0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>it.x0&&e<it.x1&&t>it.z0&&t<it.z1)return"North pool";let o="",a=9;for(const s of L0){const r=Ao(s,e,t).d;r<a&&(a=r,o=s.name)}return o}async function q2(){var Ae;const e=Br(),t=Ks.find(_=>{var F;return _.id===((F=e.cam)==null?void 0:F.toUpperCase())}),o=Ys.find(_=>{var F;return _.id===((F=e.cam)==null?void 0:F.toUpperCase())}),a=Zs.find(_=>{var F;return _.id===((F=e.cam)==null?void 0:F.toUpperCase())}),s=o?Ys[0]:a?Zs[0]:t?Ks[0]:Xn[0];!o&&!t&&!a&&mc();{const _=new URLSearchParams(location.search);_.get("el")&&(ns.el=Number(_.get("el"))),_.get("az")&&(ns.az=Number(_.get("az")))}ps&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Tt("view"),n=new Ua(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:ps&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Ua.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let l;try{l=new ui(r,()=>n.value)}catch(_){ia("WebGL 2 is required. "+_.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){ia("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const u=l.renderer,c=new la,i=new dr(62,16/9,.05,400);c.add(i),gs(.05,"Lighting the sky");const f=new xi(u);c.add(f.dome);const h=new pr(16777215,1);h.castShadow=!0,c.add(h,h.target),l.sun=h;const p=new mr(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let d=s.shafts??1;l.viewEV=s.ev??0;let m=qa(n.value.time);const w=()=>{m=qa(n.value.time),h.color.copy(m.colour),h.intensity=tt.uSunIntensity.value,l.sunColor.copy(m.colour).multiplyScalar(tt.uSunIntensity.value/7),l.shaftGain=(n.value.time==="golden"?3.45:1)*d,l.flare=n.value.time==="midday"?.5:1,vc(h,m.dir,No[n.value.quality].shadowSize,o?M2:a?k2:t&&E2),u.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const _=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),F=tt.uSunIntensity.value*Math.pow(_,.6)*.42*(1+.9*tt.uSkyWarm.value);tt.uGroundBounce.value.setRGB(m.colour.r*.4*F,m.colour.g*.26*F,m.colour.b*.17*F)},b=No[n.value.quality];l.setQuality(b);const g=()=>Math.min(window.devicePixelRatio||1,2),v=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[_,F]=v();l.fit(_,F,e.w?1:g()),i.aspect=_/F,i.fov=_<F?78:62,i.updateProjectionMatrix()};S(),w(),gs(.15,o?"Building Eva and Teodoro":a?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await D2();const P=o||a||t?null:gc().catch(_=>(console.warn("Miguel banana unavailable",_),null)),A=o?(await zn(async()=>{const{buildEva:_}=await import("./index-CQSvSzRh.js");return{buildEva:_}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await zn(async()=>{const{buildJorge:_}=await import("./index-CjNhK1uw.js");return{buildJorge:_}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await zn(async()=>{const{buildCoast:_}=await import("./index-DU_AFM1k.js");return{buildCoast:_}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await v2(c,(_,F)=>gs(.15+.7*_,F),b),k=await P;k&&((Ae=A.group.getObjectByName("W1"))==null||Ae.add(k)),l.setAirBoxes(A.airs),u.shadowMap.needsUpdate=!0;const x=new x2({walkable:A.walkable,groundY:A.groundY});function E(_=!1){var F;(F=A.sections)!=null&&F.update(x.x,x.z,_)&&(u.shadowMap.needsUpdate=!0)}const D=new b2(A.emitters);D.setEnabled(n.value.sound);const U=o??a??t??$r(e.cam),B=(_,F=!0)=>{x.teleport(_.x,_.z,_.yaw,_.pitch,_.y),E(!0);const le=_.time??"golden";F&&(l.viewEV=_.ev??0);const Pe=_.sunEl??NaN,ae=_.sunAz??NaN,De=F?_.warm??0:tt.uSkyWarm.value,Be=!(Object.is(zo.el,Pe)&&Object.is(zo.az,ae))||De!==tt.uSkyWarm.value;if(tt.uSkyWarm.value=De,F&&(d=_.shafts??1,l.shaftGain=(n.value.time==="golden"?3.45:1)*d,zo.el=Pe,zo.az=ae),F&&(!e.time&&n.value.time!==le||Be)){e.time||(n.value.time=le),w();const we=document.getElementById("s-time");we&&(we.value=le)}if(l.glareWorld=null,l.glareAmt=0,F&&_.glare){x.apply(i,0,0),i.updateMatrixWorld();const be=new N(_.glare[0]*2-1,_.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();l.glareWorld=i.position.clone().addScaledVector(be,11),l.glareAmt=_.glare[2]}const ot=Tt("compare");ot.src="photos-ref/"+_.photo+".jpg"};B(U??s,!!U),x.apply(i,0,0),gs(.92,"Compiling shaders"),await u.compileAsync(c,i),gs(1,"Ready"),Tt("loader").hidden=!0;let L=e.autostart||!e.hud?"play":"title",se=!!U&&(!e.hud||e.autostart)&&!e.hud;const ce=new Set,ne={move:new o0,run:!1,crouch:!1,lookDX:0,lookDY:0};let G=!1,$=!1;const Y={id:-1,x:0,y:0,cx:0,cy:0},J={id:-1,x:0,y:0};let Te=!1,Ue=0,at=0;const bt=.0022,Et=Tt("hud"),Ut=Tt("panel"),_t=Tt("title"),St=_=>{const F=Tt("toast");F.textContent=_,F.classList.add("show"),clearTimeout(St.h),St.h=window.setTimeout(()=>F.classList.remove("show"),1800)},Dt=_=>{L=_,_t.hidden=_!=="title",Et.hidden=_==="title"||!e.hud,Ut.hidden=_!=="pause",_!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Dt(L);const Rt=()=>{L==="play"&&n.value.sound&&D.start()};window.addEventListener("click",Rt),window.addEventListener("pointerdown",Rt),window.addEventListener("touchend",Rt,{passive:!0});const s0=()=>{if(!(ps||!e.hud))try{const _=r.requestPointerLock();_&&typeof _.catch=="function"&&_.catch(()=>{})}catch{}};Tt("explore").addEventListener("click",()=>{se=!1,Dt("play"),s0()});const Jt=()=>Dt("pause");Tt("title-gear").addEventListener("click",Jt),Tt("btn-pause").addEventListener("click",Jt),Tt("panel-close").addEventListener("click",()=>Dt(_t.hidden||L!=="title"?"play":"title")),Tt("btn-resume").addEventListener("click",()=>{Dt("play"),s0()}),Tt("btn-restart").addEventListener("click",()=>{B(s),Dt("play"),s0(),St(o?"Back at the Eva lawn":a?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!ps&&Dt("pause")}),r.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&s0()}),window.addEventListener("keydown",_=>{var F,le;_.repeat||Rt(),ce.add(_.code),_.code==="Escape"&&(L==="pause"?(Dt("play"),s0()):L==="play"&&Dt("pause")),L==="play"&&(_.code==="KeyF"&&!_.shiftKey&&(n.set("flashlight",!n.value.flashlight),St(n.value.flashlight?"Torch on":"Torch off")),_.code==="KeyF"&&_.shiftKey&&((le=(F=document.documentElement).requestFullscreen)==null||le.call(F)),_.code==="KeyG"&&(n.set("bounce",!n.value.bounce),St(n.value.bounce?"Bounced light on":"Bounced light off")),_.code==="KeyC"&&(G=!G),_.code==="KeyP"&&C())}),window.addEventListener("keyup",_=>ce.delete(_.code)),window.addEventListener("blur",()=>ce.clear()),document.addEventListener("mousemove",_=>{L==="play"&&(document.pointerLockElement===r?(ne.lookDX+=_.movementX*bt,ne.lookDY+=_.movementY*bt):Te&&(ne.lookDX+=(_.clientX-Ue)*bt*1.4,ne.lookDY+=(_.clientY-at)*bt*1.4,Ue=_.clientX,at=_.clientY))}),r.addEventListener("mousedown",_=>{Te=!0,Ue=_.clientX,at=_.clientY}),window.addEventListener("mouseup",()=>Te=!1);const kt=Tt("stick"),Re=kt.querySelector("i");kt.addEventListener("touchstart",_=>{const F=_.changedTouches[0],le=kt.getBoundingClientRect();Y.id=F.identifier,Y.cx=le.left+le.width/2,Y.cy=le.top+le.height/2,Y.x=(F.clientX-Y.cx)/(le.width/2),Y.y=(F.clientY-Y.cy)/(le.height/2),_.preventDefault()},{passive:!1});const wt=_=>{for(const F of Array.from(_.changedTouches))if(F.identifier===Y.id){const le=kt.getBoundingClientRect();let Pe=(F.clientX-Y.cx)/(le.width/2),ae=(F.clientY-Y.cy)/(le.height/2);const De=Math.hypot(Pe,ae);De>1&&(Pe/=De,ae/=De),Y.x=Pe,Y.y=ae,Re.style.transform="translate("+Pe*34+"px,"+ae*34+"px)"}else F.identifier===J.id&&(ne.lookDX+=(F.clientX-J.x)*.0048,ne.lookDY+=(F.clientY-J.y)*.0048,J.x=F.clientX,J.y=F.clientY);_.preventDefault()},Mt=_=>{for(const F of Array.from(_.changedTouches))F.identifier===Y.id&&(Y.id=-1,Y.x=Y.y=0,Re.style.transform=""),F.identifier===J.id&&(J.id=-1)};r.addEventListener("touchstart",_=>{if(L!=="play")return;const F=_.changedTouches[0];J.id<0&&(J.id=F.identifier,J.x=F.clientX,J.y=F.clientY),_.preventDefault()},{passive:!1}),window.addEventListener("touchmove",wt,{passive:!1}),window.addEventListener("touchend",Mt),window.addEventListener("touchcancel",Mt),Tt("btn-crouch").addEventListener("click",()=>G=!G),Tt("btn-run").addEventListener("click",()=>{$=!$,Tt("btn-run").classList.toggle("on",$)}),Tt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const l0=[["exposure",_=>(_>=0?"+":"")+_.toFixed(1)+" EV"],["bodycam",_=>Math.round(_*100)+"%"],["motion",_=>Math.round(_*100)+"%"],["sharpness",_=>Math.round(_*100)+"%"]];for(const[_,F]of l0){const le=Tt("s-"+_),Pe=Tt("o-"+_);le.value=String(n.value[_]),Pe.textContent=F(Number(le.value)),le.addEventListener("input",()=>{n.set(_,Number(le.value)),Pe.textContent=F(Number(le.value))})}const ut=Tt("s-quality"),$t=()=>ut.querySelectorAll("button").forEach(_=>_.classList.toggle("on",_.dataset.q===n.value.quality));$t(),ut.querySelectorAll("button").forEach(_=>_.addEventListener("click",()=>{const F=_.dataset.q;n.set("quality",F),l.setQuality(No[F]),S(),w(),$t(),St(No[F].label)}));const i0=Tt("s-time");i0.value=n.value.time,i0.addEventListener("change",()=>{n.set("time",i0.value),w()});const Qt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[_,F]of Qt){const le=Tt(_);le.checked=!!n.value[F],le.addEventListener("change",()=>n.set(F,le.checked))}n.on((_,F)=>{for(const[le,Pe]of Qt)Pe===F&&(Tt(le).checked=!!_[Pe]);F==="sound"&&(D.setEnabled(_.sound),_.sound&&D.start())});const vt=Tt("photo-views");for(const _ of[...Xn,...Ks,...Zs,...Ys]){const F=document.createElement("button");F.innerHTML="<b>"+_.id+"</b>"+_.label,F.title=_.note+" ("+_.photo+")",F.addEventListener("click",()=>{if(Ys.includes(_)!==!!o||Ks.includes(_)!==!!t||Zs.includes(_)!==!!a){const le=new URL(location.href);le.searchParams.set("cam",_.id),location.assign(le);return}B(_),Dt("play"),s0()}),vt.appendChild(F)}const lt=Tt("t-compare");lt.addEventListener("change",()=>Tt("compare").hidden=!lt.checked);const C=()=>{l.render(c,i,{time:performance.now()/1e3,dt:1/60});const _=r.toDataURL("image/jpeg",.92),F=document.createElement("a"),le=new Date,Pe=ae=>String(ae).padStart(2,"0");F.download="villacana-"+le.getFullYear()+"-"+Pe(le.getMonth()+1)+"-"+Pe(le.getDate())+"T"+Pe(le.getHours())+"-"+Pe(le.getMinutes())+"-"+Pe(le.getSeconds())+".jpg",F.href=_,F.click(),St("Still saved")};Tt("btn-save").addEventListener("click",C),window.addEventListener("resize",S);let X=performance.now(),te=0,ee=0,pe=0,Q=0,oe="",xe=0;const Me={camera:i,pipeline:l,scene:c,store:n,world:A,player:x,frames:0,fps:0,openPanel:Jt,goHero:B};window.__pilot=Me;const Se=_=>{const F=Math.min(.1,(_-X)/1e3);X=_;const le=_/1e3;tt.uTime.value=le;const Pe=n.value;if(tt.uBounce.value+=((Pe.bounce?1:0)-tt.uBounce.value)*Math.min(1,F*6),p.intensity=Pe.flashlight?14:0,L==="play"&&!se){const ae=De=>ce.has(De)?1:0;ne.move.set(ae("KeyD")-ae("KeyA")+Y.x,ae("KeyW")+ae("ArrowUp")-ae("KeyS")-ae("ArrowDown")-Y.y),ne.lookDX+=(ae("ArrowRight")-ae("ArrowLeft"))*F*1.8,ne.run=ce.has("ShiftLeft")||ce.has("ShiftRight")||$||Math.hypot(Y.x,Y.y)>.95,ne.crouch=G,x.update(F,ne,Pe.motion)}else L==="title"&&(ne.lookDX=Math.sin(le*.15)*6e-4,ne.lookDY=0,ne.move.set(0,0),x.update(F,ne,Pe.motion));if(ne.lookDX=0,ne.lookDY=0,x.apply(i,se?0:Pe.motion,le),E(),f.follow(i),D.update(i.position.x,i.position.y,i.position.z,x.yaw,A.coverAt(x.x,x.z),le),L==="play"&&e.hud){const ae=o?"Eva · Teodoro · provisional":a?"Jorge · provisional":t?"Paseo · provisional":T2(x.x,x.z);ae!==oe&&(oe=ae,xe=le,Tt("place").textContent=ae),Tt("place").style.opacity=le-xe<3.5?"1":"0"}A.motes.group.visible=Pe.shafts,A.motes.bind(h,l.height/(2*Math.tan(i.fov*Math.PI/360))),l.render(c,i,{time:le,dt:F}),te++,Q++,pe+=F,pe>1&&(ee=Q/pe,Q=0,pe=0),Me.frames=te,Me.fps=Math.round(ee),requestAnimationFrame(Se)};x.onStep=_=>D.step(A.surfaceAt(x.x,x.z),_,ne.crouch),requestAnimationFrame(Se)}q2().catch(e=>ia(String(e&&e.message?e.message:e)));export{rt as M,R1 as a,m2 as b,S2 as c,z2 as d,u1 as e,c2 as f,r2 as g,ro as h,vr as i,W2 as l,$e as m,va as p,jt as r,et as t,f0 as x};
