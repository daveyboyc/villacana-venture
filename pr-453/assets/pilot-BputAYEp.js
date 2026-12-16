const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-IrIW_fxl.js","./asset-DdkYQDq8.js","./RoundedBoxGeometry-CfYV0PIj.js","./skeleton-DFbt8Vyp.js","./materials-Cp1wZU6z.js","./materials-CNVrCEs5.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-CAc6xw_Q.js","./junction_lawns-CobQDYWF.js","./index-CRuLvkNm.js","./jorge-lane-CRtME9iv.js","./pool-levels-C4srf6FT.js","./index-CQmXkX1y.js","./smooth-path-DqpNmPxa.js","./paseo-details-nGrXNUIQ.js","./catalog-T4HvC0Lk.js"])))=>i.map(i=>d[i]);
var W1=Object.defineProperty;var L1=(e,t,o)=>t in e?W1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var ze=(e,t,o)=>L1(e,typeof t!="symbol"?t+"":t,o);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Ja,a as St,g as rs,l as j1,m as ts,c as X0,d as xa,n as v0,e as fs,w as m0,f as ws,G as F1,h as $n,i as e0,j as nn,k as no,o as ba,s as N1,_ as kn}from"./middle_pool-CAc6xw_Q.js";import{V as M0,C as He,b as V,D as V1,R as ca,H as mn,B as $0,F as Ht,O as U1,S as la,M as dt,c as ha,W as Qa,L as Ts,d as a0,e as x0,U as Bn,f as $1,g as B1,N as H1,h as O1,P as Y1,i as X1,j as Z1,I as go,k as K1,l as J1,m as Q1,n as er,o as vn,p as e1,q as t1,r as tr,s as or,t as B0,G as G0,u as gn,v as ya,a as sr,w as fa,x as Is,Q as Eo,y as Ct,z as Mo,A as nr,E as ar,J as rr,K as ua,T as q0,X as _o,Y as o1,Z as ir,_ as Qs,$ as zo,a0 as Ls,a1 as cr,a2 as lr,a3 as qs,a4 as jo,a5 as s1,a6 as hr,a7 as Ma,a8 as fr,a9 as ur,aa as dr,ab as pr,ac as mr,ad as vr}from"./asset-DdkYQDq8.js";import{c as D0,a as wn,d as za,b as Pn,e as So,l as Sa,f as en}from"./junction_lawns-CobQDYWF.js";function tn(e){let t=0;for(let o=0;o<e.length;o++){const a=e[o],s=e[(o+1)%e.length];t+=a[0]*s[1]-s[0]*a[1]}return t/2}function io(e,t,o){let a=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const n=o[s][0],l=o[s][1],u=o[r][0],c=o[r][1];l>t!=c>t&&e<(u-n)*(t-l)/(c-l)+n&&(a=!a)}return a}function n1(e,t,o,a,s,r){const n=s-o,l=r-a,u=n*n+l*l;let c=u>0?((e-o)*n+(t-a)*l)/u:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(o+c*n),t-(a+c*l))}function gr(e,t,o){let a=1/0;for(let s=0;s+1<o.length;s++)a=Math.min(a,n1(e,t,o[s][0],o[s][1],o[s+1][0],o[s+1][1]));return a}function wr(e){let t=1/0,o=1/0,a=-1/0,s=-1/0;for(const r of e)t=Math.min(t,r[0]),o=Math.min(o,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[t,o,a,s]}function jt(e,t){const o=Math.hypot(t[0],t[1]),a=t[0]/o,s=t[1]/o;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function tt(e,t,o){const a=t-e.ox,s=o-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function H(e,t,o){return[e.ox+e.ax*t+e.cx*o,e.oz+e.az*t+e.cz*o]}const Gs=(e,t,o)=>Math.max(t,Math.min(o,e)),A0={axis:Ja.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Dt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:St.end,stoneFrom:St.across[0]}},ka={along:8*Dt.ramp.pitch-Dt.gate,across:2*Dt.ramp.pitch-(Dt.ramp.crossPhase+1.5*Dt.ramp.pitch)},Ce=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Pa,apron:An,lane:En}=A0,a1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Pa.along.map(Ce)}));
  vec2 d = p - vec2(${Pa.origin.map(Ce)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ce(A0.crossing)};
  pitch = apron ? ${Ce(An.pitch)} : ${Ce(En.pitch)};
  edge = (apron ? ${Ce(An.edge)} : ${Ce(En.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ce(A0.slot)} : ${Ce(A0.crossing)}),
              w.y + (apron ? ${Ce(An.crossPhase)} : ${Ce(En.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ce(A0.slot)}) < ${Ce(A0.slotHalfBand)}
      || abs(w.x-${Ce(A0.crossing)}) < ${Ce(A0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Aa,ramp:xr,porch:Ea}=Dt,br=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ce(Aa.phase)},0.);
  vec2 landing = (p + vec2(${Ce(ka.along)},${Ce(ka.across)}))
                  * (${Ce(Aa.pitch)}/${Ce(xr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ce(Ea.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ce(Ea.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,yr=`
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
`,Fo=jt(A0.axis.origin,A0.axis.along),Q0=(e,t)=>tt(Fo,e,t),z0=(e,t)=>H(Fo,e,t),r1=30,Mr=jt(D0.foot,[D0.toward[0]-D0.foot[0],D0.toward[1]-D0.foot[1]]),da=e=>H(Mr,r1,-e),xn=Q0(...da(0))[0],is=[[2,.85],[6.4,.95],[A0.slot,.57],[A0.crossing,.57],[xn,.6]];function os(e){for(let t=1;t<is.length;t++){const[o,a]=is[t-1],[s,r]=is[t];if(e<=s)return a+(r-a)*Math.max(0,(e-o)/(s-o))}return .6}function zr(e,t){const[o,a]=Q0(e,t);return o>=2&&o<xn&&Math.abs(a)<1.15?os(o):void 0}function Sr(e,t){const[o,a]=Q0(e,t);return o>=2.2&&o<xn+.35&&Math.abs(a)<(o<=11.45?.78:.69)}function Hn(e,t){const[o,a]=Q0(e,t);return o<25.6&&Math.abs(a)<2.3}function kr(e,t){const[o,a]=Q0(e,t);return o>14&&o<25.7&&a>0&&a<2.25}function Pr(e,t){const[o,a]=Q0(e,t);return a>0&&a<1.25&&(Math.abs(o-17.48)<.93&&a>.67||Math.abs(o-22.83)<.86&&a>.54)}function wo(e){const t=e.map(o=>o.length);return()=>e.forEach((o,a)=>{o.length=t[a]})}const ko={x:-170.47,z:63.99,turn:-45,soil:.6},Ps=93.6,xs=Ps-wn.end,Mt=-.27,bs=-wn.across[0],Wo=wn.risers.map(e=>Ps-e),ss=71.7,bn=123;function Qo(e,t){return t<bs?Mt*Wo.filter(o=>e>o).length/Wo.length:Mt*Gs((e-xs)/wn.end,0,1)}function Ar(e,t){const[o,a]=Q0(e,t);if(o>=ss&&o<=bn&&Math.abs(a)<=.95)return Qo(o,a);if(o>=94.6&&o<=96.6&&a>=-2&&a<-.95)return Mt}function Er(e,t){const[o,a]=Q0(e,t);return o>=64&&o<bn-.35&&Math.abs(a)<(o<71.7?.56:.61)||o>=94.85&&o<=96.35&&a>-1.76&&a<0}function Dn(e,t){const[o,a]=z0(e,t);return{x:o,z:a}}const Dr=[[26,-.45,1.5],[29.7,-.45,1.5]],xo=jt(rs.center,rs.forward),co=(e,t)=>H(xo,e,t),i1=(e,t)=>tt(xo,e,t),{beds:Tr,openings:qr,doorway:Tn,paving:On}=j1,Yn=[...On.sections,...Dr],cs=Yn.slice(1).flatMap(([e,t,o],a)=>{const[s,r,n]=Yn[a];return s<e?[{a:s,b:e,l:r,r:t,t:n,s:o}]:[]});function Da(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[o,a]=i1(e,t),s=.23;if(o<-7.6||o>Yn.at(-1)[0]-s)return!1;if(o<.35)return Math.abs(a)<rs.opening/2-s;const r=cs.find(l=>o<=l.b),n=(o-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const c1=qr.map(e=>{const[t,o]=e.facade,a=o[0]-t[0],s=o[1]-t[1],r=jt(t,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),c0=jt([...Dt.origin],[...Dt.along]),n0=Dt.end,ys=[0,10,18,20.78,22.212226,23.61,29.5,n0],T0=e=>-.88552083*Math.max(0,(e-29.5)/(n0-29.5)),oo=(e,t=0)=>H(c0,e,t+T0(e)),qn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Dt.gate-Dt.ramp.end)/13.2];function Lt(e){const t=Math.max(1,ys.findIndex(o=>o>=e));return qn[t-1]+(qn[t]-qn[t-1])*(e-ys[t-1])/(ys[t]-ys[t-1])}function yn(e,t){const[o,a]=tt(c0,e,t);return[o,a-T0(o)]}function Cr(e,t){const[o,a]=yn(e,t);if(Math.abs(o-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(o>=-1e-7&&o<=n0&&Math.abs(a)<=1)return Lt(o)}function Ir(e,t){const[o,a]=yn(e,t);if(!(o<-.5||o>n0||Math.abs(a)>1.5))return Math.abs(o-22.212226)<.77&&a<-.74?!0:o>=-1e-7&&Math.abs(a)<(o>n0-.45?.61:.77)}const Gr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,o,a])=>[[e,o],[t,o],[t,a],[e,a]].map(([s,r])=>H(c0,s,r)));function Rr(e,t){const[o,a]=tt(c0,e,t);return o>11&&o<34.6&&a>-4.2&&a<5.4}const _r=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,o,a,s])=>{const[r,n]=oo(Number(t));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(o),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Wr=[{s:11.45,c:-2.34,y:2.29,nx:-c0.ax,nz:-c0.az},{s:26.68,c:1.04,y:2.03,nx:-c0.cx,nz:-c0.cz}].map(({s:e,c:t,y:o,nx:a,nz:s})=>{const[r,n]=H(c0,e,t);return{x:r,y:o,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ms={x0:-186,x1:-117,z0:10,z1:126},Lr={x0:-250,x1:-100,z0:-20,z1:140},jr=36.4552,Fr=-5.05,[Nr,Vr]=co(-1.45,0),[Ur,$r]=co(12,.14),Xn=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},..._r,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Dn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Dn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Dn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Nr,z:Vr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Ur,z:$r,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Br(e){if(!e)return null;const t=e.toUpperCase();return Xn.find(o=>o.id===t)??null}const No={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},js={grain:.019,halo:.032,fringe:0,distort:.103},Ta={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Hr(){const e=new URLSearchParams(location.search),t=e.get("q"),o=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in No?t:null,time:o==="golden"||o==="afternoon"||o==="midday"?o:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const ps=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Fs(){const e=new V1(new Uint16Array(4),1,1,1);return e.format=ca,e.type=mn,e.needsUpdate=!0,e}const nt={uTime:{value:0},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new He(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new He(.8,.6,.4)},uSkyZenith:{value:new He(.1,.2,.4)},uSkyMid:{value:new He(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new He(1,.5,.2)},uSkyGround:{value:new He(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Fs()},uProbeB:{value:Fs()},uProbeC:{value:Fs()},uProbeD:{value:Fs()},uProbeOrigin:{value:new V(0,0,0)},uProbeSize:{value:new V(1,1,1)},uProbeOn:{value:0},uPcss:{value:new M0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new M0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new M0(0,0,-100,1))},uGroundBounce:{value:new He(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new M0(0,0,0,0))},uSkyWarm:{value:0}},pa=new $0;pa.setAttribute("position",new Ht([-1,-1,0,3,-1,0,-1,3,0],3));pa.setAttribute("uv",new Ht([0,0,2,0,0,2],2));const Or="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Rs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Yr=new U1(-1,1,1,-1,0,1),l1=new la,ma=new dt(pa,void 0);ma.frustumCulled=!1;l1.add(ma);function Z0(e,t,o={}){return new ha({vertexShader:Or,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1})}function K0(e,t,o){ma.material=t,e.setRenderTarget(o),e.render(l1,Yr)}function so(e,t,o={}){return new Qa(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:mn,format:ca,minFilter:Ts,magFilter:Ts,depthBuffer:!1,generateMipmaps:!1,...o})}const Xr=`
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
}`,Zr=`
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
}`;class Kr{constructor(t,o){ze(this,"rt");ze(this,"tmp");ze(this,"gtao");ze(this,"blur");ze(this,"frame",0);this.rt=so(t,o,{type:Bn}),this.tmp=so(t,o,{type:Bn}),this.gtao=Z0(Xr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new x0},uProj:{value:new x0},uRes:{value:new a0(t,o)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Z0(Zr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new a0(1/t,1/o)},uProjInv:{value:new x0}})}resize(t,o){this.rt.setSize(t,o),this.tmp.setSize(t,o),this.gtao.uniforms.uRes.value.set(t,o),this.blur.uniforms.uTexel.value.set(1/t,1/o)}render(t,o,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(o.projectionMatrixInverse),r.uProj.value.copy(o.projectionMatrix),r.uFrame.value=this.frame++%16,K0(t,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(o.projectionMatrixInverse),K0(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Jr=`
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
}`,Qr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ei{constructor(t,o){ze(this,"down",[]);ze(this,"up",[]);ze(this,"downMat");ze(this,"upMat");ze(this,"levels",5);this.downMat=Z0(Jr,{tSrc:{value:null},uTexel:{value:new a0},uClamp:{value:40}}),this.upMat=Z0(Qr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new a0},uMix:{value:.9}}),this.build(t,o)}build(t,o){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(so(t/s,o/s)),this.up.push(so(t/s,o/s))}}resize(t,o){this.build(t,o)}get output(){return this.up[0].texture}render(t,o,a,s){let r=o,n=a,l=s;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/l),K0(t,this.downMat,this.down[h]),r=this.down[h].texture,n=this.down[h].width,l=this.down[h].height;let u=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,K0(t,this.upMat,this.up[h]),u=this.up[h].texture,c=this.up[h].width,i=this.up[h].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ti=`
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
}`,oi=`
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
}`,si=`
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
}`;class ni{constructor(t,o){ze(this,"merged");ze(this,"ldr");ze(this,"fxaa");ze(this,"merge");ze(this,"comp");this.merged=so(t,o,{generateMipmaps:!0,minFilter:$1}),this.ldr=so(t,o,{type:Bn}),this.fxaa=Z0(si,{tSrc:{value:null},uRes:{value:new a0(t,o)}}),this.merge=Z0(ti,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new a0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new M0(0,0,0,0)},uGRes:{value:new a0(t,o)}}),this.comp=Z0(oi,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new a0(t,o)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:js.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:js.halo},uFringe:{value:js.fringe},uDistort:{value:js.distort},uAutoExp:{value:1},uSunUV:{value:new V},uSunCol:{value:new He},uFlare:{value:1},uGlare:{value:new V},uWarm:nt.uSkyWarm})}resize(t,o){this.merged.setSize(t,o),this.ldr.setSize(t,o),this.comp.uniforms.uRes.value.set(t,o),this.fxaa.uniforms.uRes.value.set(t,o),this.merge.uniforms.uGRes.value.set(t,o)}setHaze(t,o,a,s){this.merge.uniforms.uHazeCol.value.set(t,o,a,s)}mergeInputs(t,o,a,s,r,n,l,u,c){const i=this.merge.uniforms;i.tDepth.value=l??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=o,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,K0(t,this.merge,this.merged)}finish(t,o,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=o,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,K0(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,K0(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ai=`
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
}`;class ri{constructor(){ze(this,"a",so(1,1));ze(this,"b",so(1,1));ze(this,"mat");ze(this,"first",1);this.mat=Z0(ai,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new a0(1,1)}})}get texture(){return this.a.texture}render(t,o,a,s,r,n){const l=this.mat.uniforms;l.tColor.value=o,l.tG.value=n,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(a,s),this.first=0,K0(t,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Kt={segments:24,rectangles:8,mats:4,air:4};function ls(e,t,o){if(t>o)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${o}`)}function Yo(e){return{value:Array.from({length:e},()=>new M0(0,0,0,0))}}function Ns(e,t){const o=new Map;for(const a of e){if(!a.id||o.has(a.id))throw Error(`Invalid or duplicate ${t} ID: ${a.id}`);o.set(a.id,a)}return o}function ii(e){const t=Ns(e,"section"),o=new Map;let a=0,s=0,r=0;for(const b of t.values()){o.set(b.id,Ns(b.lanes,b.id+" lane")),Ns(b.rectangles,b.id+" rectangle"),Ns(b.mats,b.id+" mat");for(const g of b.lanes){if(g.pts.length<2)throw Error(`Empty lane ${b.id}/${g.id}`);a+=g.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}ls("lane segments",a,Kt.segments),ls("rectangles",s,Kt.rectangles),ls("mats",r,Kt.mats);const n=Yo(Kt.segments),l=Yo(Kt.segments),u=Yo(Kt.rectangles),c=Yo(Kt.rectangles),i=Yo(Kt.rectangles),h=Yo(Kt.mats),f={value:new M0(0,0,0,0)};let p=0,d=0,m=0;for(const b of t.values()){const g=o.get(b.id);for(const v of[...g.keys()].sort()){const S=g.get(v);let P=0;for(let A=1;A<S.pts.length;A++){const[k,x]=S.pts[A-1],[E,T]=S.pts[A],U=Math.hypot(E-k,T-x);if(!(U>0&&Number.isFinite(U)&&S.hw>0))throw Error(`Invalid segment ${b.id}/${v}/${A-1}`);n.value[p].set(k,x,E,T),l.value[p++].set(S.hw,S.front,P,S.kind),P+=U}}for(const v of b.rectangles)u.value[d].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),c.value[d].set(v.a0,v.a1,v.c0,v.c1),i.value[d++].set(v.kind,v.y,0,0);for(const v of b.mats)h.value[m].set(v.x,v.z,v.along,v.angle),f.value.setComponent(m++,v.across)}function w(b,g,v){var P,A;const S=(A=(P=o.get(b))==null?void 0:P.get(g))==null?void 0:A.pts;if(!(S!=null&&S[v])||!S[v+1])throw Error(`Missing paving axis ${b}/${g}/${v}`);return{value:new M0(...S[v],...S[v+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:l,uRectA:u,uRectB:c,uRectC:i,uMatA:h,uMatAcross:f}}}const ci=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Kt.air}]; uniform vec4 uAirB[${Kt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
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
  for (int i = 0; i < ${Kt.air}; i++) {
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
  for (int i = 0; i < ${Kt.air}; i++) {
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
}`;class li{constructor(t,o,a,s){ze(this,"rt");ze(this,"mat");ze(this,"frame",0);ze(this,"invVP",new x0);ls("shaft air boxes",s.length,Kt.air),this.rt=so(t,o);const r=Array.from({length:Kt.air},()=>new M0),n=Array.from({length:Kt.air},()=>new M0);s.forEach((l,u)=>{r[u].set(l.cx,l.cz,l.halfLen,l.halfWidth),n[u].set(l.ax,l.az,l.density,l.height)}),this.mat=Z0(ci,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new x0},uCam:{value:new V},uSunDir:{value:new V},uSunColor:{value:new He},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r,n){const l=s.shadow.map;if(!l)return!1;const u=this.mat.uniforms;return this.invVP.copy(o.projectionMatrix).multiply(o.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=l.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(o.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=o.near,u.uFar.value=o.far,u.uGain.value=n,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,K0(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const hi=`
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
}`;class fi{constructor(t,o,a){ze(this,"rt");ze(this,"mat");ze(this,"frame",0);this.rt=so(t,o),this.mat=Z0(hi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new x0},uProjInv:{value:new x0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(o.projectionMatrix),n.uProjInv.value.copy(o.projectionMatrixInverse),n.uFrame.value=this.frame++%16,K0(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ui=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class di{constructor(t,o){ze(this,"renderer");ze(this,"sceneRT");ze(this,"width",2);ze(this,"height",2);ze(this,"preset",No.balanced);ze(this,"caps");ze(this,"ao",null);ze(this,"shafts",null);ze(this,"ssr",null);ze(this,"bloom");ze(this,"exposure",new ri);ze(this,"comp");ze(this,"debugMat",Z0(ui,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ze(this,"airs",[]);ze(this,"sun",null);ze(this,"sunColor",new He(1,1,1));ze(this,"shaftGain",1);ze(this,"flare",1);ze(this,"glareWorld",null);ze(this,"glareAmt",0);ze(this,"glareV",new V);ze(this,"hazeDensity",.03);ze(this,"hazeScale",1.1);ze(this,"preRender",[]);ze(this,"debug",null);ze(this,"fixedExposure",null);ze(this,"viewEV",0);ze(this,"sunUV",new V);ze(this,"sunTmp",new V);ze(this,"camera",null);ze(this,"shaftResV",new a0(1,1));this.settings=o;const a=new B1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=H1,a.outputColorSpace=O1,a.shadowMap.enabled=!0,a.shadowMap.type=Y1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const t=nt.uSkyWarm.value,o=this.hazeScale;this.comp.setHaze(this.sunColor.r*o,this.sunColor.g*o*.8,this.sunColor.b*o*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,o,a,s=1){let r=t*a,n=o*a;const l=this.preset.maxPixels,u=Math.min(1,Math.sqrt(l/(r*n)))*s;r=Math.max(2,Math.round(r*u)),n=Math.max(2,Math.round(n*u)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,h,f;const t=this.width,o=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new X1(t,o);r.type=Z1,this.sceneRT=new Qa(t,o,{type:mn,format:ca,count:2,samples:s,minFilter:Ts,magFilter:Ts,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(o*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[p,d]=n(a.gtao==="half"?.5:1);this.ao=new Kr(p,d)}(h=this.shafts)==null||h.dispose();const[l,u]=n(a.rayScale);if(this.shafts=new li(l,u,a.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,a.ssr!=="off"){const[p,d]=n(a.ssr==="half"?.5:1);this.ssr=new fi(p,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,o):this.bloom=new ei(t,o),this.comp?this.comp.resize(t,o):this.comp=new ni(t,o),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,o,a){const s=this.renderer,r=this.settings();for(const f of this.preRender)f(s,t,o);this.camera=o,nt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,o);const n=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,o,n,u),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,o,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&r.reflections&&(this.ssr.render(s,o,l,n,u),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,u,c,i,h,n,o,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(t,o,a){const s=this.renderer;if(this.bloom.render(s,t,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,o.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,K0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new V(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),l=new V(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,t,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:o.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,o){const a=this.renderer,s=this.settings();for(const h of this.preRender)h(a,t,o);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,o);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(a,o,r,l),u=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,o,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,o,n,r,l),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,l,u,c,i,r,o,this.shaftRes()),this.comp.merged.texture}}const to=Math.PI/180;function pi(e,t,o){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*to,l=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*to,u=(23.439-4e-7*s)*to,c=Math.asin(Math.sin(u)*Math.sin(l)),i=Math.atan2(Math.cos(u)*Math.sin(l),Math.cos(l)),f=((280.46061837+360.98564736629*s)%360+o)*to-i,p=t*to,d=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(f),m=Math.asin(d),w=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/to,azimuth:(w/to%360+360)%360}}function mi(e){const t=e.elevation*to,o=e.azimuth*to;return[Math.sin(o)*Math.cos(t),Math.sin(t),-Math.cos(o)*Math.cos(t)]}function vi(e){const t=Math.max(e,1.5),o=1/(Math.sin(t*to)+.15*Math.pow(t+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*o)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const gi={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ns={el:NaN,az:NaN},Po={el:NaN,az:NaN};function qa(e){const t=gi[e],o=pi(new Date(t.when),jr,Fr);t.el!==void 0&&t.az!==void 0&&(o.elevation=t.el,o.azimuth=t.az),e==="golden"&&Number.isFinite(Po.el)&&Number.isFinite(Po.az)&&(o.elevation=Po.el,o.azimuth=Po.az),Number.isFinite(ns.el)&&(o.elevation=ns.el),Number.isFinite(ns.az)&&(o.azimuth=ns.az);const a=mi(o),s=new V(a[0],a[1],a[2]).normalize(),r=vi(e==="golden"?Math.min(o.elevation,nt.uSkyWarm.value>0?5.5:8.5):o.elevation),n=new He(r[0],r[1],r[2]);return nt.uSunDir.value.copy(s),nt.uSunColor.value.copy(n),nt.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(o.elevation*Math.PI/180)*3)),nt.uSkyHorizon.value.setRGB(...t.horizon),nt.uSkyMid.value.setRGB(...t.mid),nt.uSkyZenith.value.setRGB(...t.zenith),nt.uSkyGlow.value.setRGB(...t.glow),nt.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:o,dir:s,colour:n}}const wi=`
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
}`,xi=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ca=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${wi}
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
}`;function Ia(e,t){const o={};e?o.MRT="1":o.ENVCOOL="1",t&&(o.DISC="1",o.MOUNTAINS="1");const a=e?Ca:Ca.replace("layout(location = 1) out highp vec4 gNormal;","");return new ha({vertexShader:xi,fragmentShader:a,defines:o,uniforms:{uSunDir:nt.uSunDir,uSunColor:nt.uSunColor,uSkyHorizon:nt.uSkyHorizon,uSkyMid:nt.uSkyMid,uSkyGain:e?nt.uSkyGain:{value:1},uExpTex:nt.uExpTex,uSkyZenith:nt.uSkyZenith,uSkyGlow:nt.uSkyGlow,uSkyGround:nt.uSkyGround,uSkyWarm:nt.uSkyWarm,uDisc:{value:60}},side:er,depthWrite:!1,depthTest:!1,toneMapped:!1})}class bi{constructor(t){ze(this,"dome");ze(this,"cubeRT");ze(this,"cubeCam");ze(this,"capScene",new la);ze(this,"pmrem");ze(this,"envRT",null);this.renderer=t;const o=new go(1,3);this.dome=new dt(o,Ia(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new dt(o,Ia(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new K1(128,{type:mn,generateMipmaps:!1}),this.cubeCam=new J1(.1,10,this.cubeRT),this.pmrem=new Q1(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const o=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=o,t.environment=o.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class ht{constructor(){ze(this,"pos",[]);ze(this,"nor",[]);ze(this,"uv",[]);ze(this,"idx",[]);ze(this,"seeds",[]);ze(this,"seed",0);ze(this,"extra",{});ze(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,o){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*o).fill(0),this.extraSize[t]=o)}vertex(t,o,a,s,r){const n=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(o[0],o[1],o[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const u=this.extraSize[l],c=r&&r[l]?r[l]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[l].push(c[i])}return n}tri(t,o,a){this.idx.push(t,o,a)}quad(t,o,a,s,r=0,n=0,l){const u=Ga(t,o,s),c=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),i=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),h=this.vertex(t,u,r,n,l),f=this.vertex(o,u,r+c,n,l),p=this.vertex(a,u,r+c,n+i,l),d=this.vertex(s,u,r,n+i,l);this.tri(h,f,p),this.tri(h,p,d)}quadUV(t,o,a,s,r,n,l,u){const c=Ga(t,o,s),i=this.vertex(t,c,r[0],r[1]),h=this.vertex(o,c,n[0],n[1]),f=this.vertex(a,c,l[0],l[1]),p=this.vertex(s,c,u[0],u[1]);this.tri(i,h,f),this.tri(i,f,p)}box(t,o,a,s,r,n){this.quad([t,o,n],[s,o,n],[s,r,n],[t,r,n],t,o),this.quad([s,o,a],[t,o,a],[t,r,a],[s,r,a],-s,o),this.quad([s,o,n],[s,o,a],[s,r,a],[s,r,n],n,o),this.quad([t,o,a],[t,o,n],[t,r,n],[t,r,a],-a,o),this.quad([t,r,n],[s,r,n],[s,r,a],[t,r,a],t,-n),this.quad([t,o,a],[s,o,a],[s,o,n],[t,o,n],t,a)}obox(t,o,a,s,r,n,l,u){const c=-s,i=a,h=r/2,f=n/2,p=(v,S)=>[t+a*v+c*S,o+s*v+i*S],d=p(-h,-f),m=p(h,-f),w=p(h,f),b=p(-h,f),g=(v,S)=>this.quad([v[0],l,v[1]],[S[0],l,S[1]],[S[0],u,S[1]],[v[0],u,v[1]],0,l);g(m,d),g(w,m),g(b,w),g(d,b),this.quad([d[0],u,d[1]],[b[0],u,b[1]],[w[0],u,w[1]],[m[0],u,m[1]],0,0)}horizontal(t,o,a=!0,s,r=[]){const n=[...t];for(const f of r)n.push(...f);const l=t.map(f=>new a0(f[0],f[1])),u=r.map(f=>f.map(p=>new a0(p[0],p[1]))),c=vn.triangulateShape(l,u),i=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const f of n){const p=s?s(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],o,f[1]],i,p[0],p[1])}for(const f of c){const p=n[f[0]],d=n[f[1]],m=n[f[2]];(d[0]-p[0])*(m[1]-p[1])-(d[1]-p[1])*(m[0]-p[0])<0===a?this.tri(h+f[0],h+f[1],h+f[2]):this.tri(h+f[0],h+f[2],h+f[1])}}merge(t){const o=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+o)}build(){const t=new $0;t.setAttribute("position",new Ht(this.pos,3)),t.setAttribute("normal",new Ht(this.nor,3)),t.setAttribute("uv",new Ht(this.uv,2)),t.setAttribute("aSeed",new Ht(this.seeds,1));for(const o of Object.keys(this.extra))t.setAttribute(o,new Ht(this.extra[o],this.extraSize[o]));return t.setIndex(this.vertexCount>65535?new e1(this.idx,1):new t1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Ga(e,t,o){const a=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],n=o[0]-e[0],l=o[1]-e[1],u=o[2]-e[2];let c=s*u-r*l,i=r*n-a*u,h=a*l-s*n;const f=Math.hypot(c,i,h)||1;return c/=f,i/=f,h/=f,[c,i,h]}const yi=`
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
`,Mi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,zi=`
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
    vec2 footPos = vec2(${D0.foot.join(",")});
    vec2 climb = normalize(vec2(${D0.toward.join(",")}) - footPos);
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
`;function gt(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},o=e.physical?new tr({...t,clearcoat:1}):new or(t);return o.shadowSide=B0,o.onBeforeCompile=a=>{if(a.uniforms.uTime=nt.uTime,a.uniforms.uWind=nt.uWind,a.uniforms.uSunDir=nt.uSunDir,a.uniforms.uSunColor=nt.uSunColor,a.uniforms.uBounce=nt.uBounce,a.uniforms.uProbeOn=nt.uProbeOn,a.uniforms.uProbeA=nt.uProbeA,a.uniforms.uProbeB=nt.uProbeB,a.uniforms.uProbeC=nt.uProbeC,a.uniforms.uProbeD=nt.uProbeD,a.uniforms.uProbeOrigin=nt.uProbeOrigin,a.uniforms.uProbeSize=nt.uProbeSize,a.uniforms.uPcss=nt.uPcss,a.uniforms.uFlash=nt.uFlash,a.uniforms.uCoverA=nt.uCoverA,a.uniforms.uCoverB=nt.uCoverB,a.uniforms.uGroundBounce=nt.uGroundBounce,a.uniforms.uSkyWarm=nt.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Mi}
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
${yi}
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
`:"")+zi;s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},o.customProgramCacheKey=()=>e.key,o}function Be(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Co(e){let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function M(e,t,o){return t+(o-t)*e()}function et(e,t,o){const[a,s]=z0(e,t);return new V(a,o,s)}const u0=e=>[e.x,e.y,e.z];function Ut(e,t,o,a,s=a,r=6){const n=o.clone().sub(t).normalize(),l=n.clone().cross(Math.abs(n.y)>.9?new V(1,0,0):new V(0,1,0)).normalize(),u=n.clone().cross(l),c=i=>l.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const h=c(i),f=c(i+1);if(r>=6&&a>=.01)for(const[p,d,m]of[[t,a,-1],[o,s,1]]){const w=u0(n.clone().multiplyScalar(m)),b=e.vertex(u0(p),w,0,0),g=v=>e.vertex(u0(p.clone().addScaledVector(v,d)),w,v.dot(l)*d,v.dot(u)*d);e.tri(b,g(m>0?h:f),g(m>0?f:h))}e.quad(u0(t.clone().addScaledVector(h,a)),u0(t.clone().addScaledVector(f,a)),u0(o.clone().addScaledVector(f,s)),u0(o.clone().addScaledVector(h,s)))}}const po=(e,t,o)=>new V(t*Math.cos(e),o,t*Math.sin(e));function va(e,t,o,a){function s(u,c,i){o(u,c,.005,.0015,3);const h=e()*.5;for(let f=0;f<11;f++){const p=f*2.4+c.x*.9,d=f%2===0||t>=.75,m=.06+e()*.085,w=.023+e()*.025,b=.035+e()*.086,g=.045+e()*.075,v=h+.18*e();d&&a(u.clone().lerp(c,f/10),p,m,w,b,g,v)}if(i&&e()<.34)for(let f=0;f<6;f++)a(c,f*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,c,i,h,f=0){for(let p=0;p<8;p++){const d=p*2.4+c,m=u.clone().add(po(d,h*.58,i*(.34+e()*.31)));o(u,m,.017,.006,5);for(let w=0;w<5;w++){const b=d+w*.91-1.82,g=m.clone().add(po(b,h*(.34+e()*.45),i*(.08+e()*.35)));s(m,g,f)}}}function n(u,c,i,h){o(u,c,.026,.017),o(c,i,.018,.009);for(let f=0;f<8;f++){const p=i.clone().lerp(c,e()**2),d=p.clone().add(po(2.4*f,.19+e()*.24,e()*.45-.12));o(p,d,.009,.004,4);for(let m=0;m<4;m++)s(d,d.clone().add(po(m*1.57,.12+e()*.15,e()*.43-.22)),h)}}function l(u,c,i){o(u,c,.133,.085,9);for(const h of i)o(c,h,.078,.051,9);for(let h=0;h<13;h++){const f=i[h%i.length],p=f.clone().add(po(h*2.4,.23+e()*.23,.04+e()*.2)),d=p.clone().add(po(h*2.4+.38,.39+e()*.64,.11+e()*.84));o(f,p,.042,.03),o(p,d,.03,.013);for(let m=0;m<12;m++){const w=d.clone().add(po(m*2.4,.52,e()*.83-.31));o(d,w,.014,.004,4);for(let b=0;b<6;b++)s(w,w.clone().add(po(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:l}}const Ra=new V(0,1,0),Vs=(e,t,o)=>new V(t*Math.cos(e),o,t*Math.sin(e));function Si(e,t){const o=new G0;o.name="W1-planting";let a=Be(3090);const s=new ht,r=new ht,n=new ht;function l(w,b,g,v,S,P,A,k=2){const x=Vs(b+Math.PI/2,1,0),E=Vs(b,g,S);s.seed=A;const T=x.clone().multiplyScalar(8e-4);let U=[w.clone().sub(T),w,w.clone().add(T)];for(let B=1;B<=k;B++){const j=B/k,_=w.clone().addScaledVector(E,j).addScaledVector(Ra,-P*j*j),ae=v*(.035+.965*Math.sin(j*Math.PI)**.64),fe=_.clone().addScaledVector(Ra,-.24*ae),ie=[fe.clone().addScaledVector(x,-ae),_,fe.clone().addScaledVector(x,ae)];for(let R=0;R<2;R++)s.quadUV(u0(U[R]),u0(ie[R]),u0(ie[R+1]),u0(U[R+1]),[R/2,(B-1)/k],[R/2,j],[(R+1)/2,j],[(R+1)/2,(B-1)/k]);U=ie}}const{climber:u,shrub:c,tree:i}=va(()=>a(),t,(w,b,g,v,S)=>{if(Ut(r,w,b,Math.max(g,.007),Math.max(v,.0035),S),S===5&&w.y<.69)for(let P=1;P<=6;P++)l(w.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,g,v,S,P,A)=>{const k=A>.7?.93:w.y>1.55?1.57:1.17;l(w,b,g*k,v*k,S,P*k,A)});for(let w=11.82;w<25.6;w+=.245+a()*.1)c(et(w,-1.31,.678),w,.59+.19*a(),.22);a=Be(4094428816);for(const[w,b,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=et(w,-1.76,.67);for(let S=-2;S<=2;S++){const P=v.clone().lerp(et(w+S*.38,-1.68,.69+b),.62),A=et(w+S*.43,-1.73+a()*.14,.67+b+a()*.37);u(v,P,A,g)}}a=Be(3092);for(let w=-3;w<=3;w++)u(et(28.25,-1.76,.68),et(28.25+w*.18,-1.8,1.46),et(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=Be(3685289768);for(const w of[19.13,23.93,24.33]){const b=et(w,-1.4,1.43+a()*.35);Ut(r,et(w+.09,-1.39,.67),b,.038,.023);for(let g=0;g<23;g++)l(b,g*2.4,.3+a()*.25,.078,.26+a()*.48,.14+g*.04,.735,8)}a=Be(687629809);const h=et(7.5,-2.03,2.36);Ut(n,et(7.26,-1.85,1.37),h,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,g=h.clone().add(Vs(b,.48,.71-w*.056));Ut(r,h,g,.026,.015);for(let v=-8;v<=8;v++)l(g,b+v*.123,.69-.003*v*v,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=Be(2770714907);for(let w=6.57;w<8.82;w+=.31)c(et(w,-1.3,1.38),w,.19,.24,.81);a=Be(724199201);const f=et(11.84,-1.65,1.31);Ut(n,et(11.82,-1.54,.684),f,.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,g=.63+.15*a(),v=.95-.032*w;let S=f;for(let P=1;P<=20;P++){const A=P/20,k=f.clone().add(Vs(b,g*A,v*A-.38*A*A));if(Ut(r,S,k,.009,.007,3),P>=3)for(const x of[-1,1])l(k,b+x*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=k}}a=Be(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(et(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=Be(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])c(et(w,-1.43,.68),w,1.39+a()*.38,.29);a=Be(1925033327);const p=et(13.43,2.26,2.57);i(et(13.75,2.33,0),p,[et(13.04,2.37,3.15),et(13.79,2.13,2.96),et(13.39,1.76,3.34)]);const d=gt({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=B0;const m=new dt(s.build(),d);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[w,b,g]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const v=new dt(b.build(),g);v.name=w,v.castShadow=v.receiveShadow=!0,o.add(v)}return o.userData.dispose=()=>{o.removeFromParent();for(const w of o.children)w instanceof dt&&w.geometry.dispose();d.dispose()},o}const an=jt(z0(0,0),[22.77,45.73]),Vo=(e,t=0)=>H(an,e,-t);function bo(e,t){const[o,a]=tt(an,e,t);return[o,-a]}const yo=e=>.85-.04*Gs((e-2)/42,0,1),fo=[1.35,2.8],us=fo[0]-.38,rn=e=>{const t=Gs((1.56-e)/.56,0,1);return fo[0]-(fo[0]-us)*t*t},h1=(e,t)=>Lt(e)-.39*Gs((t-1)/4.3,0,1);function ki(e,t){const[o,a]=bo(e,t);if(!(o<-2||o>53||a<-2.4||a>10.5)){if(o>44){const[s,r]=yn(e,t);if(s>=rn(r)&&s<=fo[1]&&r>=1&&r<=5.3)return h1(s,r);if(s<=0&&Math.abs(r)<=1)return yo(o)}if(a<=1.85||Q0(e,t)[0]<=2&&o<2)return yo(o)}}function Pi(e,t){const[o,a]=bo(e,t);if(o<-1.45||o>53||a<-1.83||a>10.5)return!1;if(o<47.75&&a<1.72)return!0;if(o<2){const[n,l]=Q0(e,t);return n<2.35&&Math.abs(l)<.77}if(o<44)return!1;const[s,r]=yn(e,t);return s<=.05&&Math.abs(r)<.76||s>rn(r)+.2&&s<fo[1]-.2&&r>.65&&r<5.05}const ro=.5,Io=X0.steps.end+.65;function Ai(e,t){const o=[],a=([_,ae],fe)=>[_,fe,ae],s=(_,ae,fe)=>a(H(e,_,ae),fe),r=(_,ae,fe)=>a(H(t,_,ae),fe),n=X0.steps.width/2,l=X0.steps.risers[0],u=X0.steps.end,c=ts.planter.ring,i=a(c[5],0),h=a(c[4],0),f=a(c[3],0),p=s(l,-n,0),d=s(u,-n,ro),m=s(Io,-n,ro),w=s(Io,n,ro),b=r(St.end,St.across[1],ro),g=r(St.end,1.05,ro),v=[-139.4,ro,99.8],S=[-141.1,0,99.8],P=s(Io+1.6,-n,0),A=(_,ae,fe,ie)=>o.push([_,ae,fe],[_,fe,ie]);A(p,d,v,i),o.push([i,v,h],[h,v,f]),o.push([f,v,g]),A(d,m,S,v),o.push([m,P,S],[S,g,v]);const k=a(oo(n0,-1),Lt(n0)),x=34.18,E=a(oo(x,-1),Lt(x)),T=a(oo(x,-1.45),0);o.push([S,k,g],[S,T,k],[k,T,E]),A(f,g,b,r(.62,St.across[1],0));const U=s(u,n,ro),B=s(Io,1.6,0);A(d,U,w,m),A(m,w,s(Io+1.6,n,0),P),A(U,w,B,s(l,n,0)),o.push([w,B,s(Io+1.6,n,0)]);const j=o.map(([_,ae,fe])=>{const ie=ae[0]-_[0],R=ae[2]-_[2],$=fe[0]-_[0],X=fe[2]-_[2],ee=ie*X-R*$,_e=ae[1]-_[1],Ye=fe[1]-_[1],lt=(R*Ye-_e*X)/ee,zt=(_e*$-ie*Ye)/ee,It=Math.hypot(lt,1,zt),Ot=[lt/It,1/It,zt/It];return{a:_,b:ae,c:fe,dx:ie,dz:R,ex:$,ez:X,det:ee,normal:Ot}});return{height(_,ae){if(!(_<-146||_>-135||ae<87||ae>102))for(const{a:fe,b:ie,c:R,dx:$,dz:X,ex:ee,ez:_e,det:Ye}of j){const lt=((_-fe[0])*_e-(ae-fe[2])*ee)/Ye,zt=((ae-fe[2])*$-(_-fe[0])*X)/Ye;if(lt>=-1e-8&&zt>=-1e-8&&lt+zt<=1+1e-8)return(1-lt-zt)*fe[1]+lt*ie[1]+zt*R[1]}},draw(_){for(const{a:ae,b:fe,c:ie,det:R,normal:$}of j){const X=ee=>_.vertex(ee,$,ee[0],ee[2]);_.tri(X(ae),X(R<0?fe:ie),X(R<0?ie:fe))}}}}const Cn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Ei=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Di=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ti=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],f1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],qi=Ei;function _a(e){const[t,o,a,s]=wr(e);return(r,n,l=0)=>{if(r<t-l||r>a+l||n<o-l||n>s+l)return!1;if(io(r,n,e))return!0;if(l>0){for(let u=0,c=e.length-1;u<e.length;c=u++)if(n1(r,n,...e[c],...e[u])<l)return!0}return!1}}function u1(e){const t=e.water,o=vn.area(t.map(([s,r])=>new a0(s,r)));if(!Number.isFinite(o)||!o||t.some(([s,r],n)=>{const[l,u]=t[(n+1)%t.length],[c,i]=t[(n+2)%t.length];return l===s&&u===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=o<0?[...t].reverse():t;return{...e,water:a,wet:_a(a),apron:_a(e.deck)}}const Mn=u1({id:"north",centre:[-176.66,20.09],water:qi,deck:Di,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),zn=u1({id:"middle",centre:[-128.57,91.95],water:Ti,deck:f1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Ci=Mn.wet,Ii=zn.wet;function Zn(e,t){return Mn.apron(e,t)||zn.apron(e,t)}function d1(e){function t(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function o(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:t,edge:o}}function Gi(e,{deck:t,water:o}){e.save();const{draw:a,edge:s}=d1(e);a(t,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(o,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let In;const p1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function m1(){if(In)return In;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const o=1024/24,{draw:a,edge:s}=d1(t);for(const[n,l,u,c]of[[0,-189,8,Mn],[1024,-141,80,zn]]){if(t.save(),t.beginPath(),t.rect(n,0,1024,1024),t.clip(),t.setTransform(o,0,0,o,n-l*o,-u*o),t.lineJoin="round",!n){const i=xa.surfaces.find(h=>h.id==="north-pool-lawn");a(i.outline,"#004000");for(const h of xa.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const f of h.lines??[]){t.beginPath();for(const[p,d]of f)t.lineTo(p,d);s(h.width,"#400000")}}}Gi(t,c),t.restore()}const r=new gn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Ts,In=r,r}const[Gn,Wa]=v0.gateway.points,zs=jt(v0.lane.from,[v0.lane.to[0]-v0.lane.from[0],v0.lane.to[1]-v0.lane.from[1]]),As=jt(Gn,[Wa[0]-Gn[0],Wa[1]-Gn[1]]),v1=-tt(As,zs.ox,zs.oz)[1]/(As.cx*zs.ax+As.cz*zs.az),i0=jt(H(zs,v1,0),[As.cx,As.cz]),Tt=jt(D0.foot,[D0.toward[0]-D0.foot[0],D0.toward[1]-D0.foot[1]]),wt=.6,w0=D0.end,j0=D0.risers,{foot:Rn,toward:La}=X0.steps,_s=jt(Rn,[La[0]-Rn[0],La[1]-Rn[1]]),g0=jt(fs.axis.origin,fs.axis.along),ga={id:"elena-south",name:"Calle Elena (south)",pts:[fs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},I0=jt(St.foot,[St.toward[0]-St.foot[0],St.toward[1]-St.foot[1]]),g1=Ai(_s,I0),wa=15.8,hs=[-154.45,99.4],cn=H(I0,wa,0),Xt=jt(hs,[cn[0]-hs[0],cn[1]-hs[1]]),E0=Math.hypot(cn[0]-hs[0],cn[1]-hs[1]),w1={id:"eva-west",name:"Calle Eva",pts:[ga.pts[3],St.foot,H(I0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},x1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],hs],hw:.85,front:2.3,walk:[0,99],kind:2},F0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[v0.lane.from,v0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ga,x1,w1],Le=jt(m0.frame.origin,m0.frame.along),P0=m0.frame.length,Qe=m0.frame.halfWidth,We=m0.level.rise,lo=We+2.65,Y0=.087,Cs=.94,Ho=.94,ds=m0.doors.map(e=>{const t=Math.max(e.along,m0.level.rampLength+Ho+.26+e.width/2),o=e.width/2+.26+Ho/2;return{...e,along:t,bays:[t-o,t+o]}});function Kn(e,t,o=0){return Math.abs(t)<=Qe+Cs-o&&ds.some(a=>a.side*t>0&&a.bays.some(s=>Math.abs(s-e)<Ho/2-o))}const Us=ws.points.map(([e,t])=>tt(Le,e,t)),Zt={a0:P0,a1:(Us[0][0]+Us[1][0])/2,hw:Math.abs(Us[0][1]-Us[1][1])/2},Ri={a0:-1.6},h0={a0:Zt.a1,a1:Zt.a1+5,hw:1.7,path:.95},t0=jt([-170.75,68.45],[.3,.954]),L0=1.15,y0=7.4,_t=1.45,V0=wt+2.85,Jn=[-176.66,20.09],Qn=[-128.57,91.95],_i=-.16,ut={x0:-185,x1:-168.3,z0:10.6,z1:29.4},b0=[{id:"walk-apron",f:Le,a0:Ri.a0,a1:.02,c0:-Qe,c1:Qe,kind:1,y:0},{id:"walkway",f:Le,a0:0,a1:P0,c0:-Qe,c1:Qe,kind:2,y:We},{id:"walk-court",f:Le,a0:Zt.a0,a1:Zt.a1,c0:-Zt.hw,c1:Zt.hw,kind:2,y:We},{id:"miguel",f:t0,a0:0,a1:y0,c0:-_t,c1:_t,kind:2,y:wt},{id:"junction",f:jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Le,a0:h0.a0,a1:h0.a1-.5,c0:-.95,c1:h0.path,kind:1,y:We},{id:"miguel-return",f:Xt,a0:-.25,a1:E0,c0:-1.27,c1:1.27,kind:2,y:wt}];function Wi(e,t){if(e<0)return 0;const{rampAcross:o,rampLength:a,risers:s}=m0.level;return t>o[0]?Math.min(1,e/a)*We:We*s.filter(r=>e>=r).length/s.length}function Li(e,t){return e<0?0:e>=St.end?.5+(wt-.5)*Math.min(1,(e-St.end)/(wa-St.end)):t>=St.across[0]&&t<=St.across[1]?.5*St.risers.filter(o=>e>=o).length/St.risers.length:.5*e/St.end}function b1(e,t){const o=Ar(e,t);if(o!==void 0)return o;const a=zr(e,t);if(a!==void 0)return a;const s=Cr(e,t);if(s!==void 0)return s;const r=ki(e,t);if(r!==void 0)return r;const[n,l]=tt(Le,e,t);if(n>=0&&n<=P0&&Math.abs(l)<=Qe)return Wi(n,l);if(Kn(n,l))return We+Y0;if(n>P0&&n<=Zt.a1&&Math.abs(l)<=Zt.hw||n>Zt.a1&&n<=h0.a1+.3&&Math.abs(l)<=h0.hw+.3)return We;const[u,c]=tt(_s,e,t);if(u>=0&&u<=X0.steps.end&&Math.abs(c)<=X0.steps.width/2)return ro*X0.steps.risers.filter(v=>u>=v).length/X0.steps.count;const i=g1.height(e,t);if(i!==void 0)return i;const[h,f]=tt(Tt,e,t);if(h>0&&Math.abs(f)<2.2)return h>=w0?wt:f>=D0.across[0]?wt*j0.filter(v=>h>=v).length/j0.length:wt*h/w0;const[p,d]=tt(I0,e,t);if(p>=0&&p<wa+1.1&&Math.abs(d)<1.1)return Li(p,d);const[m,w]=tt(Xt,e,t);if(m>-.5&&m<=E0&&Math.abs(w)<1.4)return wt;const[b,g]=tt(t0,e,t);return b>-1&&b<y0+1&&Math.abs(g)<2||Do(x1,e,t).d<2?wt:0}function Do(e,t,o){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],l=e.pts[r+1],u=l[0]-n[0],c=l[1]-n[1],i=Math.hypot(u,c);let h=((t-n[0])*u+(o-n[1])*c)/(i*i);h=Math.max(0,Math.min(1,h));const f=n[0]+u*h,p=n[1]+c*h,d=Math.hypot(t-f,o-p);d<a.d&&(a={d,s:s+h*i,side:Math.sign(u*(o-n[1])-c*(t-n[0]))}),s+=i}return a}function k0(e,t,o,a=0){const[s,r]=tt(e.f,t,o);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function Vt(e,t,o,a,s){return[H(e,t,a),H(e,o,a),H(e,o,s),H(e,t,s)]}function ji(e,t){const o=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],l=r[1]-s[1],u=Math.hypot(n,l),c=n/u,i=l/u,h=-i*t,f=c*t,p=.02;if(o.push([[s[0]-c*p+h,s[1]-i*p+f],[r[0]+c*p+h,r[1]+i*p+f],[r[0]+c*p-h,r[1]+i*p-f],[s[0]-c*p-h,s[1]-i*p-f]]),a>0){const d=[];for(let m=0;m<16;m++){const w=m/16*Math.PI*2;d.push([s[0]+Math.cos(w)*t,s[1]+Math.sin(w)*t])}o.push(d)}}return o}function N0(e,t,o,a){const s=t.map(([r,n,l])=>[r,a??n-o,l]);if(s.some((r,n)=>!(r[1]<t[n][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],t[n],t[r])}}function ln(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const o=t.length-1;for(let h=1;h<=o;h++){const f=t[h-1],p=t[h];for(let d=0;d<4;d++){const m=(d+1)%4;e.quad(f[d],f[m],p[m],p[d])}}const[a,s,r,n]=t[0];e.quad(n,r,s,a);const[l,u,c,i]=t[o];e.quad(l,u,c,i)}function ja(e,t){ln(e,t.map(({left:o,right:a,base:s,top:r})=>{if(!(r>s)||o[0]===a[0]&&o[1]===a[1])throw Error("Wall needs positive height and width");return[[o[0],s,o[1]],[o[0],r,o[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function ea(e,t,o,a,s,r=[]){if(!(a>o))throw Error("Wall needs positive thickness");const n=[s,...r].map((h,f)=>{const p=h[0],d=h.at(-1);d&&p[0]===d[0]&&p[1]===d[1]&&(h=h.slice(0,-1));const m=tn(h);if(!m)throw Error("Empty wall contour");return m>0==(f===0)?h:[...h].reverse()}),l=([h,f],p)=>{const[d,m]=H(t,h,p);return[d,f,m]},u=n.map(h=>h.map(([f,p])=>new a0(f,p))),c=vn.triangulateShape(u[0],u.slice(1)),i=n.flat();for(const h of[-1,1]){const f=e.vertexCount,p=[t.cx*h,0,t.cz*h];for(const d of i)e.vertex(l(d,h<0?o:a),p,...d);for(const[d,m,w]of c)h>0?e.tri(f+d,f+m,f+w):e.tri(f+d,f+w,f+m)}for(const h of n)h.forEach((f,p)=>{const d=h[(p+1)%h.length];e.quad(l(f,o),l(d,o),l(d,a),l(f,a))})}const Fi=()=>gt({key:"eva-mat",surface:`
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
}`}),Ni=()=>gt({key:"eva-cover",surface:`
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
}`});function y1(e,t,o){const a=Be(2708),s=e(gt({key:"eva-leaf",params:{side:B0},translucency:!0,surface:`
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
}`})),r=e(t.bark),n=new V(0,1,0),l=x=>x.toArray();function u(x,E,T,U=T*.65){U=Math.max(U,.0035);const B=E.clone().sub(x).normalize(),j=B.clone().cross(Math.abs(B.y)>.96?new V(1,0,0):n).normalize(),_=B.clone().cross(j),ae=T>.036?8:3;let fe=x.clone().addScaledVector(j,T),ie=E.clone().addScaledVector(j,U);for(let R=1;R<=ae;R++){const $=Math.PI*2*R/ae,X=j.clone().multiplyScalar(Math.cos($)).addScaledVector(_,Math.sin($)),ee=x.clone().addScaledVector(X,T),_e=E.clone().addScaledVector(X,U);r.quad(l(fe),l(ee),l(_e),l(ie)),T>.024&&(r.quad(l(x),l(ee),l(ee),l(fe)),r.quad(l(E),l(ie),l(ie),l(_e))),fe=ee,ie=_e}}function c(x,E,T,U,B,j=0,_=a,ae=1){if(T<.001)return;const fe=Math.cos(E),ie=Math.sin(E),R=x.clone().add(new V(fe*T,U,ie*T*ae)),$=x.clone().lerp(R,.49);$.y+=T*.21,s.seed=j+_();for(const X of[-1,1]){const ee=$.clone().add(new V(ie*B*X,-B*.38,-fe*B*X*ae)),_e=x.clone().lerp(R,.81).add(new V(ie*B*X*.66,T*.08,-fe*B*X*ae*.66));s.quadUV(l(x),l(ee),l(_e),l(R),[.5,0],[.5+X*.5,.48],[.5+X*.33,.81],[.5,1])}}function i(x,E,T,U=0,B=1){const j=a()*6;for(let _=0;_<T;_++){const ae=E*(.51+.6*a());c(x,j+_*2.4,ae,ae*(a()*1.9-.96),ae*(U?.43:.24),U,a,B)}}function h(x,E,T,U,B=0){const j=r.idx.length,_=s.idx.length;for(let ae=0;ae<U*(.55+o*.45);ae++){const fe=ae*2.4,ie=T*Math.sqrt(a()),R=x.clone().add(new V(Math.cos(fe)*ie,E*(.5+a()*.51),Math.sin(fe)*ie));u(x,R,.009,.003);for(let $=1;$<=3;$++)i(x.clone().lerp(R,$/3),.089+T*.13,6);B&&a()<.23&&i(R,.048,7,B)}x.x>us-T-.12&&x.x<fo[1]+T+.12&&x.z>1&&(r.idx.length=j,s.idx.length=_)}for(const[x,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=x;T<E;T+=.14)h(new V(T,Lt(T)+.05,1.31),.35+a()*.059,.137,9);for(let T=x+.51;T<E;T+=1.26+a()*.75)h(new V(T,Lt(T)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[x,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=x;T<E;T+=.26)h(new V(T,x>32?.66:Lt(x)+.26,x>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function f(x,E,T,U,B){const j=x.clone().add(new V(Math.cos(E)*T,T*(.31+a()),Math.sin(E)*T));if(x.x<22?(U===3&&(j.y+=.76*T),j.z=Math.max(-1.24,Math.min(j.y<2.98?-.99:.72,j.z))):j.z=Math.max(-3.19,Math.min(-2.28,j.z)),B>.035){const _=x.clone().lerp(j,.43);_.y-=.09*T,_.x+=.11*T*Math.sin(E),u(x,_,B,B*.83),u(_,j,B*.83,B*.64)}else u(x,j,B,B*.64);if(U)for(let _=0;_<3;_++)f(j,E+_*2.1+a(),T*.66,U-1,B*.56);else{const _=x.x<22?.315:.263;for(let ae=0;ae<4;ae++)i(x.clone().lerp(j,.25*(ae+1)),_,9)}}const p=new V(31.47,.82,-3.05),d=e(t.pot);for(let x=0;x<20;x++){const E=(T,U,B)=>[p.x+Math.cos(T*Math.PI/10)*U,B,p.z+Math.sin(T*Math.PI/10)*U];d.quad(E(x,.18,.82),E(x,.265,1.24),E(x+1,.265,1.24),E(x+1,.18,.82)),d.quad(E(x,.27,1.19),E(x,.27,1.26),E(x+1,.27,1.26),E(x+1,.27,1.19)),e(t.soil).quad(E(x,0,1.24),E(x+1,.27,1.24),E(x+1,.27,1.24),E(x,.27,1.24))}const m=new V(31.31,2.14,-2.91);u(p,m,.042);for(let x=0;x<8;x++)f(m,x*2.4,.23+.03*x,1,.018);h(new V(31.47,1.21,-3.05),.32,.21,14);const w=new V(17.34,.87,-1.31),b=new V(17.04,2.73,-1.03),g=new V(17.37,1.63,-1.26),v=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(b,.22),.099],[b,.078]];for(let x=0;x<12;x++){let E=function(T,U){const[B,j]=v[T],_=U*Math.PI/6;return l(B.clone().add(new V(Math.cos(_)*j,0,Math.sin(_)*j)))};for(let T=1;T<v.length;T++)r.quad(E(T-1,x),E(T,x),E(T,x+1),E(T-1,x+1));r.quad(l(b),E(4,x+1),E(4,x+1),E(4,x))}for(const x of[-1,1]){const E=g.clone().lerp(b,x<0?.39:.68),T=E.clone().add(new V(x*.24,.32,.055)),U=T.clone().add(new V(x*.46,.43,.19));u(E,T,.069,.054),u(T,U,.057,.039),f(U,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)f(b,x*2.4,.32+a()*.2,2,.028);for(let x=0;x<6;x++)f(b,x*1.04,.73+a()*.36,3,.081);for(let x=0;x<5;x++){const E=new V(8.97+a()*.77,.83,-2.98+a()*.5),T=E.clone().add(new V(a()*.48-.24,1.1+a(),a()*.54-.27));u(E,T,.094,.063);for(let U=0;U<9;U++){const B=.5+x*.82+U*Math.PI+.24*a(),j=T.clone().add(new V(Math.cos(B)*a()*.83,.32+a()*.76,Math.sin(B)*a()*.87));u(T,j,.03,.015);const _=.29+a()*.73,ae=.53+a()*.91,fe=.213+a()*.14;s.seed=.18+a()*.77;const ie=Math.cos(B),R=Math.sin(B);for(const $ of[-1,1]){let X=j,ee=j.clone().add(new V(R*.005*$,0,-ie*.005*$));for(let _e=1;_e<=9;_e++){const Ye=_e/9,lt=fe*Math.pow(Math.sin(Math.PI*Ye),.56),zt=.24*Math.sin(Ye*Math.PI),It=j.clone().add(new V(ie*_*Ye,ae*Ye+zt,R*_*Ye)),Ot=It.clone().add(new V(R*lt*$,-lt*(.35+.27*Math.sin(Ye*11+x)),-ie*lt*$)),Nt=(_e-1)/9;if(_e===1||_e===9||(U+3*x+_e*2+$)%13!==0)s.quadUV(l(X),l(It),l(Ot),l(ee),[.5,Nt],[.5,Ye],[.5+.5*$,Ye],[.5+.5*$,Nt]);else{const Et=ee.clone().lerp(Ot,.8);s.quadUV(l(X),l(It),l(Et),l(ee),[.5,Nt],[.5,Ye],[.5+.5*$,Ye],[.5+.5*$,Nt])}X=It,ee=Ot}}}}const S=Be(2706);function P(x){let E=x;const T=3+Math.floor(S()*5);for(let U=0;U<T;U++){const B=E.clone().add(new V(S()*.13-.065,-.108,-.027));u(E,B,.008,.006);for(let j=0;j<6;j++){const _=.086+S()*.105;c(B,j*2.4+U,_,_*(S()-.72),_*.32,0,S)}E=B}}function A(x,E,T,U,B=1){const j=(ae,fe,ie,R=0)=>i(ae,fe,ie,R,B),_=x.clone().lerp(E,.68);x.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,u(x,_,.032),u(_,E,.024);for(let ae=0;ae<6;ae++){const fe=.28+.12*ae,ie=x.clone().lerp(_,fe),R=ae%2?1:-1,$=ie.clone().add(new V((.09+a()*.21)*R,.21+a()*.19,(x.z>0?-.06:.06)*B));for(let X=1;X<=3;X++){const ee=ie.clone().lerp($,X/4),_e=ee.clone().add(new V(R*(.06+.17*a()),a()*.29-.095,(x.z>0?-1:1)*.085*B));u(ee,_e,.005,.002),j(_e,.165,6),U&&ae>2&&a()<.42&&j(_e,.065,6,U)}u(ie,$,.009),j($,.177,9),j(ie,.126,6)}for(const ae of[-1,1]){let fe=E;for(let ie=1;ie<=12;ie++){const R=E.clone().addScaledVector(T,ie*ae/12);R.y+=.13*Math.sin(ie*.75)+.16*Math.sin(ie*.49+x.x)-.095*a(),u(fe,R,.014),R.z>3&&R.x>7.45&&R.x<14.2&&ie%2===0&&P(R);for(let $=0;$<6;$++){const X=R.clone().add(new V(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*B));u(R,X,.004),j(X,.194,8),j(R.clone().lerp(X,.49),.154,5),U&&a()<.71&&j(X,.099,9,U)}fe=R}}}for(const[x,E,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new V(x,Lt(x),E),new V(x,Lt(x)+2.06,E-.04),new V(x===16.63?1.34:x===22?1.02:1.81,0,0),T);A(new V(27.6,.94,.94),new V(27.6,2.78,.935),new V(.78,0,0),1,.165),A(new V(28.87,.86,-1.22),new V(28.68,3.68,-1.19),new V(1.49,0,0),1),A(new V(33.73,.66,-2.05),new V(34.33,3.38,-.89),new V(0,0,1.32),1),A(new V(11.27,.77,-5.43),new V(11.24,2.67,-4.58),new V(0,0,1.68),1),A(new V(24.05,.63,1.69),new V(24.09,2.74,2.16),new V(0,0,.94),1);for(let x=32.2;x<34.1;x+=.13){const E=new V(x,.68,-2.03);for(let T=0;T<13;T++)c(E,T*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const E=new V(x,Lt(16.3)+.295,-1.13);for(let T=0;T<9;T++)c(E,T*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const x of[18.52,20.86]){const E=new V(x,.65,4.1);u(E,E.clone().addScaledVector(n,2.54),.048);for(let T=0;T<10;T++)h(E.clone().addScaledVector(n,.236*T),.36,T>7?.12:.23,13)}const k=new V(17.86,3.17,3.82);u(new V(18,.65,3.82),k,.103,.082);for(let x=0;x<14;x++){const E=x*2.4,T=Math.cos(E),U=Math.sin(E);let B=k;for(let j=1;j<=17;j++){const _=j/17,ae=k.clone().add(new V(T*_*1.43,2.37*_-(1.1+x*.128)*_*_,U*_*1.43));u(B,ae,.013*(1-_*.8));for(const fe of[-1,1])c(ae,E+fe*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);B=ae}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new V(x,Lt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)h(new V(x,Lt(x)+.05,1.47+E*.125),.25+a()*.13,.092,7)}const Vi=`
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
`,[Ui,$s]=cs,$i=`
  vec2 offsetMP=wp.xz-vec2(${Ce(xo.ox)},${Ce(xo.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ce(xo.ax)},${Ce(xo.az)})),
               dot(offsetMP,vec2(${Ce(xo.cx)},${Ce(xo.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ce(rs.paving.along[0])} && mp.x<${Ce(cs[0].a)} &&
       mp.y>=${Ce(rs.paving.across[0])} && mp.y<=${Ce(rs.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${cs.map(({a:e,b:t,l:o,r:a,t:s,s:r})=>`
    if(mp.x>=${Ce(e)} && mp.x<${Ce(t)}) bounds=mix(vec2(${Ce(o)},${Ce(s)}),vec2(${Ce(a)},${Ce(r)}),(mp.x-${Ce(e)})/${Ce(t-e)});`).join("")}
    bool apron=mp.x>=${Ce(Tn.along[0])} && mp.x<${Ce(Tn.along[1])} && mp.y<${Ce(Tn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ce(On.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ce($s.a)} && mp.x<${Ce($s.b)})
        right=mix(${Ce(Ui.s)},right,smoothstep(${Ce($s.a)},${Ce($s.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ce(On.columns)}*pitch/(right-bounds.x),mp.x-${Ce(cs[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Bi=new M0(Le.ox,Le.oz,Le.ax,Le.az),M1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Fa(e=new He(1,1,1),t="stucco"){return gt({key:t,uniforms:{uTint:{value:e},uWalkF:{value:Bi},uStains:nt.uStains},surface:M1+`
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
}`})}function Hi(){const{risers:e,stepAcross:t}=m0.level;return gt({key:"painted",surface:M1+`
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
  vec2 axis = vec2(${Ce(Le.ax)},${Ce(Le.az)});
  vec2 rel = wp.xz - vec2(${Ce(Le.ox)},${Ce(Le.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Ce(e[1]-e[0])};
  float rise = ${Ce(We/e.length)};
  float indexStep = floor((along - ${Ce(e[0])}) / pitch + .5);
  float lip = along - (${Ce(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ce(e.length)}
      && across > ${Ce(t[0])} && across < ${Ce(t[1])}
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
}`})}const z1=`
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
`;function Oi(e){return gt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:m1()}},surface:z1+a1+yr+`
uniform vec4 uLaneA[${Kt.segments}]; uniform vec4 uLaneB[${Kt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Kt.rectangles}]; uniform vec4 uRectB[${Kt.rectangles}]; uniform vec4 uRectC[${Kt.rectangles}];
uniform vec4 uMatA[${Kt.mats}];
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
  for (int i = 0; i < ${Kt.segments}; i++) {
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
  for (int i = 0; i < ${Kt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ce(Le.ox)},${Ce(Le.oz)})) < 0.01;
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
    kind=eva.x<${Ce(Dt.ramp.end)} && eva.y>=${Ce(Dt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ce(Dt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ce(A0.miguelInset)};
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
    float pitch = upperEva ? ${Ce(Dt.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ce(A0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ce(A0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Kt.mats}; i++) {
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
  ${Vi}
  ${$i}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Yi(e="terracotta"){return gt({key:e,surface:z1+`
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
}`})}function Xi(){return gt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Zi(){return gt({key:"roof",surface:`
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
}`})}function Bs(e=new He(.28,.14,.07),t="timber"){return gt({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${Ce(We+Y0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ta(e,t){return gt({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Ki(){return gt({key:"glass",physical:!0,surface:`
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
}`})}function Ji(){const e=gt({key:"awning",surface:`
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
}`});return e.side=B0,e}function _n(e="leaves",t=.55){const o=gt({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return o.side=B0,o}function hn(e=new He(.2,.15,.11),t="bark"){return gt({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Qi(){return gt({key:"pot",surface:`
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
}`})}function fn(e=null,t=new He(.78,.78,.74),o="ceramic"){return gt({key:o,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ec(){return gt({key:"coping",surface:`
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
}`})}function tc(){return gt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function oc(){return gt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function sc(){return gt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function nc({centre:e,depths:t,steps:o}){return gt({key:"water",uniforms:{uBasin:{value:new M0(...e,...t)},uFlight:{value:o?new M0(...o.start,...o.forward):new M0},uBend:{value:new V(...(o==null?void 0:o.bend)??[0,0],o!=null&&o.bend?2:o?1:0)}},physical:!0,surface:`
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
}`})}function ac(){return gt({key:"pooltile",physical:!0,surface:`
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
}`})}function Na(e=6){return gt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function rc(){const e=gt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=B0,e}function Xo(e,t){return gt({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ic(){return gt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ce(Le.ox)},${Ce(Le.oz)});
  vec2 axis = vec2(${Ce(Le.ax)},${Ce(Le.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ce(ds.find(e=>e.side>0).bays[1])}
                          : ${Ce(ds.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Ce(Qe+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ce(We+Y0+.019)}) < .002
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
}`})}function cc(){return gt({key:"soilmound",surface:`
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
}`})}function lc(e,t,o){const a=e.painted,s=e.ironBlack,r=e.timberDark;o(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),o(s,33.15,33.4,.193,.21,1.76,1.8),o(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),o(e.brass,33.24,33.29,.193,.21,1.615,1.65),ln(t(a),Array.from({length:25},(i,h)=>{const f=-5.22+h*.052,p=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,p,f],[11.36,p,f],[11.36,2.69,f]]}));for(let i=0;i<12;i++){const h=-5.074+i*.079;o(r,11.51,11.55,h,h+.075,.805,2.73)}o(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){o(a,11.65,11.78,i-.63,i+.63,4,5.92),o(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let h=0;h<24;h++)o(r,11.592,11.633,i-.48,i+.48,4.11+h*.066,4.161+h*.066);o(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,h,f,p,d,m,w){const b=i-f/2,g=i+f/2,v=(A,k,x,E,T,U,B)=>o(A,k,x,h+(m>0?E:-T),h+(m>0?T:-E),p+U,p+B),S=w==="gate";S||v(e.glass,b,g,0,.035,0,d);for(const A of[b-.06,g])v(a,A,A+.06,-.012,S?.11:.122,-.04,d+.065);if(v(a,b-.09,g+.09,0,.11,d,d+.085),v(e.terracotta,b-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let A=b;A<=g;A+=.106)v(s,A,A+.016,.118,.134,0,d);for(const A of[0,.19,d*.53,d-.18,d-.025])v(s,b,g,.104,.126,A,A+.024);for(const A of[b,g-.032])v(s,A,A+.032,.035,.14,0,d);v(r,i-.024,i+.024,.034,.06,0,d);return}const P=Math.ceil(f/.088);for(let A=0;A<P;A++){const k=b+A*f/P;v(A%5===1?e.timberBench:r,k,k+f/P-.003,.034,.063,.01,d)}for(const A of[b,i-.024,g-.048])v(r,A,A+.048,.06,.081,0,d);if(S){for(const A of[.01,d-.13])v(r,b,g,.064,.085,A,A+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let A=.07;A<d-.06;A+=.06)v(r,b+.04,g-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,h,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,h,f,1.58,1.55,1,"grille");for(const[i,h,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,h,f,4.19,1.56,1,"shutter");for(const[i,h]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,h,1.38,4.05,1.63,-1,"shutter");for(const[i,h,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])o(a,i,h,f-.22,f+.108,6.18,6.36),o(a,i,h,f-.16,f+.045,6.36,6.47);o(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])o(r,i,i+.078,-1.8,-1.38,2.89,2.99);o(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),o(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const h=i<31;o(a,h?i-.03:32,h?29.68:32.18,-1.9,-1.635,.32,1.15),o(a,h?i:32,h?29.68:i+.17,-1.86,-1.67,1.15,3.2),o(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ln(t(a),Array.from({length:43},(i,h)=>{const f=Math.cos(Math.PI*(1-h/42)),p=30.845+1.155*f,d=3.12-.63*(1-Math.sqrt(1-f*f));return[[p,d,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,d,-1.765]]})),o(e.soil,27.25,27.94,.875,1.035,.82,.961),o(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])o(a,i,i+.06,.875,1.035,.42,.998);for(const[i,h]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])o(a,i,h,.947,1.08,.41,.91),o(a,i,h,.932,1.08,.91,.938);o(a,31.41,31.91,-3.501,-3.48,1.04,1.42),o(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),o(s,31.95,32.02,-1.88,-1.21,2.95,3.006),o(s,31.85,32.09,-1.46,-1.2,2.86,2.95),o(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),o(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const h of[-1.44,-1.226])o(s,i,i+.02,h,h+.02,2.58,2.89);const l=ta(new He(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const u=Ni();u.name="cast-lid";const c=t(u);for(let i=0;i<48;i++){let h=function(d,m){const w=29.99+Math.cos(d)*.192;return[w,Lt(w)+m,-.63+Math.sin(d)*.192]};const f=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const d of[1,-1]){const m=d>0?.004:-.01,w=[0,d,0],b=c.vertex([29.99,Lt(29.99)+m,-.63],w,0,0),g=v=>c.vertex(h(v,m),w,.192*Math.cos(v),.192*Math.sin(v));c.tri(b,g(d>0?p:f),g(d>0?f:p))}c.quad(h(f,-.01),h(f,.004),h(p,.004),h(p,-.01))}for(const[i,h,f]of[[0,9.79,-1.06],[0,us,1.06],[fo[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<h;p+=.54){const d=Math.min(h,p+.54);o(a,p,d,f-.06,f+.06,.21,Lt(p)+.114),o(a,p,d,f-.049,f+.049,Lt(p)+.112,Lt(p)+.124)}for(const i of[.45,26.08]){const h=Lt(i);for(let f=0;f<57;f++)o(l,i-.055,i+.055,-1+f*.035,-.982+f*.035,h-.004,h+.007);for(const f of[i-.066,i+.055])o(l,f,f+.011,-1,1,h-.008,h+.008)}for(const[i,h,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=Lt(i)+(i<4?.075:.007);o(l,i-f/2,i+f/2,h-f*.42,h+f*.42,p-.03,p),o(l,i-f*.46,i+f*.46,h-f*.38,h+f*.38,p,p+.004);for(let d=-5;d<=5;d++){const m=i+d*f*.075;o(l,m-.004,m+.004,h-f*.34,h+f*.34,p+.004,p+.006)}}for(const[i,h]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=Lt(i),p=i===1.8?2.83:.61;if(o(e.ironGreen,i-.065,i+.065,h-.065,h+.065,f,f+p),o(e.lanternPane,i-.11,i+.11,h-.11,h+.11,f+p-.16,f+p+.042),o(s,i-.133,i+.133,h-.133,h+.133,f+p+.04,f+p+.086),p>1){for(let d=0;d<9;d++){const m=.18-.017*d;o(s,i-m,i+m,h-m,h+m,f+p+.086+d*.02,f+p+.106+d*.02)}o(e.steel,i-.16,i+.16,h-.02,h+.086,f+2.28,f+2.39)}}}const S1=()=>gt({key:"eva-pressed-clay",surface:br+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ce(Dt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ce(Dt.face.porch)};
  bool tread=face==${Ce(Dt.face.tread)};
  float approach=smoothstep(${Ce(Dt.blendStart)},${Ce(Dt.end)},uv.x);
  float pitch=(porch||tread)?${Ce(Dt.porch.pitch)}:${Ce(Dt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ce(Dt.porch.halfJoint)}:mix(${Ce(Dt.clay.halfJoint)},${Ce(Dt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ce(Dt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),k1=()=>gt({key:"eva-lime",surface:`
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
}`}),P1=()=>gt({key:"eva-earth",surface:`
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
}`});function hc(e,t=1,o=!0){const a=new G0;a.name="W2",a.position.set(c0.ox,0,c0.oz),a.rotation.y=Math.atan2(-c0.az,c0.ax);const s=S1(),r=k1(),n=P1(),l=new Map;function u(k){return l.has(k)||l.set(k,new ht),l.get(k)}function c(k,x,E,T,U,B,j){u(k).box(x,B,T,E,j,U)}function i(k,x,E,T,U,B=0,j=!1){const _=[x,...ys.filter(fe=>fe>x&&fe<E),E];function ae(fe,ie){return[fe,Lt(fe)+B,ie+(j?T0(fe):0)]}for(let fe=1;fe<_.length;fe++){const ie=_[fe-1],R=_[fe];u(k).quadUV(ae(ie,T),ae(ie,U),ae(R,U),ae(R,T),[ie,T],[ie,U],[R,U],[R,T])}}let h=0;for(const k of Dt.drains)i(s,h,k-Dt.drainHalfWidth,-1,1),i(e.ironBlack,k-Dt.drainHalfWidth,k+Dt.drainHalfWidth,-1,1),h=k+Dt.drainHalfWidth;i(s,h,n0,-1,1,0,!0);const f=k=>{const[x,E]=tt(c0,...H(I0,Dt.ramp.end,-k));return[x,.5,E]};u(s).quadUV([n0,Lt(n0),T0(n0)-1],[n0,Lt(n0),T0(n0)+1],f(1.05),f(-1.05),[n0,-1],[n0,1],[n0+Dt.gate-Dt.ramp.end,1.05],[n0+Dt.gate-Dt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[k,x,E]of[[0,us,3.6],[fo[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,k,x,1,E,.06);for(const[k,x,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,k,x,1,E);for(const T of[k-.11,x])c(r,T,T+.11,1.1,E,.25,Lt(T)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Lt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(k,x,E,T,U=2){c(r,k,x,E,T,0,Lt((k+x)/2)+U)}p(2.9,3.12,3.6,10.1);for(const k of[6.5,10.84,15.19])p(k,k+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[k,x]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,k,x,-1.5,-1,0,Lt(k)+.29);const T=Lt(k)+.29;c(n,k+.066,x-.066,-1.5+.01,-1.078,T,T+.022),c(r,k,x,-1.078,-.992,T,T+.067);for(const U of[k,x-.066])c(r,U,U+.066,-1.5,-1.078,T,T+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function d(k,x,E,T,U,B,j=Dt.face.tread){const _=u(e.terracotta),ae=[[k,B,E],[k,B,T],[x,B,T],[x,B,E]],fe=ae.map(([R,,$])=>[R,U,$]);_.quad(fe[3],fe[2],fe[1],fe[0]);for(let R=0;R<4;R++){const $=(R+1)%4;_.quad(fe[R],fe[$],ae[$],ae[R])}const ie=u(s);ie.seed=j,ie.quadUV([k,B,E],[k,B,T],[x,B,T],[x,B,E],[k,E],[k,T],[x,T],[x,E]),ie.seed=Dt.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,Dt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const m=(k,x)=>[k,Lt(k)+x,T0(k)-1],w=(k,x)=>[[30.82,x,-1.8],m(30.82,k),m(32,k),[32,x,-1.8]];N0(u(e.painted),w(0,.805),0,.32);const b=Fi();b.name="porch-mat",N0(u(b),w(.015,.82),.015);for(const[k,x,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(B,j)=>[B,Lt(B),j],U=B=>T0(B)-1;u(s).quadUV(T(k,E),T(k,U(k)),T(x,U(x)),T(x,E),[k,E-T0(k)],[k,-1],[x,-1],[x,E-T0(x)])}function g(k,x,E,T,U,B){const j=(_,ae)=>[_,Lt(_)+U,ae];N0(u(B),[j(k,T),j(k,T0(k)-1-E),j(x,T0(x)-1-E),j(x,T)],0,.25)}const v=34.18,S=(k,x)=>[k,Lt(k)+.19,x];g(32.08,v-.08,0,-2.27,.17,r),N0(u(n),[S(32.08,-2.27),S(32.08,T0(32.08)-1.081),S(v-.08,T0(v-.08)-1.081),S(v-.08,-2.27)],.02);for(const k of[32,v-.08])g(k,k+.08,0,-2.27,.24,r);const P=(k,x)=>[k,Lt(k)+.24,T0(k)-1-x];N0(u(r),[P(32.08,.081),P(32.08,0),P(v-.08,0),P(v-.08,.081)],.07),g(v,n0,0,-1.96,.17,r),p(34.18,n0,-2.32,-1.91,2.27);const A=n0-32.94;u(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(s,29.5,n0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ln(u(e.painted),Array.from({length:31},(k,x)=>{const E=24.82+x*.047,T=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,T,.98],[E,T,1.32],[E,2.66,1.32]]}));for(const k of[24.9,26.02])c(r,k,k+.11,.986,1.31,.32,2.69);for(const[k,x]of[[24.24,24.9],[26.13,28.42]])c(r,k,x,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),lc(e,u,c),o&&y1(u,e,t);for(const[k,x]of l){const E=new dt(x.build(),k);E.name=k===s?"W2-clay":k===r?"W2-lime":k===n?"W2-earth":"W2-"+(Object.keys(e).find(T=>e[T]===k)??(k.name||"leaves")),E.castShadow=E.receiveShadow=!0,a.add(E)}return a}function fc(e,t){const o=new G0;o.name="W2-planting",o.position.set(c0.ox,0,c0.oz),o.rotation.y=Math.atan2(-c0.az,c0.ax);const a=new Map;y1(n=>(a.has(n)||a.set(n,new ht),a.get(n)),e,t);const s=new Set(Object.values(e)),r=Array.from(a,([n,l])=>{const u=new dt(l.build(),n);return u.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),u.castShadow=u.receiveShadow=!0,o.add(u),u});return a.clear(),o.userData.dispose=()=>{o.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},o}function Wn(e,t,o,a,s,r=s*.86){const[n,l]=H(t,o,a);return{id:e,x:n,z:l,angle:Math.atan2(t.az,t.ax),along:s,across:r}}const{along:Hs,across:Os}=m0.pebbleMat,A1={id:"B0",lanes:F0,rectangles:b0,mats:[Wn("walkway",Le,(Hs[0]+Hs[1])/2,(Os[0]+Os[1])/2,(Hs[1]-Hs[0])/2,(Os[1]-Os[0])/2),Wn("inner",Xt,4.85,0,.76),Wn("miguel",t0,4.9,0,.8)]};function Ln(e){return{value:new M0(e.ox,e.oz,e.ax,e.az)}}function uc(e){const t=ii(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:Ln(I0),uSouth:Ln(g0),uGateway:Ln(i0),uDeck:{value:new M0(ut.x0,ut.x1,ut.z0,ut.z1)}}}function Lo(e,t){const o=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...a)-t,z1:Math.max(...a)+t}}function E1(e){return Lo(e.flatMap(({x0:t,x1:o,z0:a,z1:s})=>[[t,a],[o,s]]),0)}const mo={cervantes:da(0),west:z0(2,0),eva:oo(0),east:oo(n0),south:co(0,0),alberto:z0(ss,0)},Uo=[{id:"B0",bounds:Ms,joins:["cervantes","east","south","alberto"],surface:A1},{id:"E1",bounds:Lo([mo.alberto,z0(bn,0)],6),joins:["alberto"]},{id:"W1",bounds:Lo([mo.west,mo.cervantes,z0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Lo([Vo(-2,-2),Vo(-2,10.5),Vo(53,-2),Vo(53,10.5),mo.west,mo.eva],3),joins:["west","eva"]},{id:"W2",bounds:Lo([mo.eva,mo.east],4),joins:["eva","east"]},{id:"MP2",bounds:Lo(cs.flatMap(({a:e,b:t,l:o,r:a,t:s,s:r})=>[co(e,o),co(e,s),co(t,a),co(t,r)]),4),joins:["south"]}],Ss=E1(Uo.map(e=>e.bounds)),dc={x0:-245,x1:-75,z0:-35,z1:135},D1=E1([dc,Lr,Lo([[Ss.x0,Ss.z0],[Ss.x1,Ss.z1]],12)]),pc=Uo.flatMap(e=>e.surface?[e.surface]:[]);function mc(e,t,o){const a=[{id:"W1",build:()=>Si(t,o)},{id:"W2",build:()=>fc(t,o)}],s=new Set(Uo.map(n=>n.id));if(s.size!==Uo.length)throw Error("Duplicate section ID");for(const[n,[l,u]]of Object.entries(mo)){const c=Uo.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>l<i.x0||l>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:l})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const u=Uo.find(f=>f.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function h(f,p,d){const m=Math.hypot(Math.max(0,u.x0-f,f-u.x1),Math.max(0,u.z0-p,p-u.z1));if(!c&&m<=26)c=l(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(d?26:32))i();else return!1;return!0}return{update:h,release:i}});return{update(n,l,u=!1){let c=!1;for(const i of r)i.update(n,l,u)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function vc(){const e=ya.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;ya.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function gc(e,t,o,a){const s=a??Ss,r=a??D1,n=new V((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const l=n.clone().addScaledVector(t,200);e.position.copy(l),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(l),u.lookAt(n),u.updateMatrixWorld(!0);const c=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=a?[a]:Uo.map(E=>E.bounds);let h=1/0,f=-1/0,p=1/0,d=-1/0;const m=new V;for(const E of i)for(const T of[E.x0-3,E.x1+3])for(const U of[E.z0-3,E.z1+3])for(const B of[a?-4:-.5,8])m.set(T,B,U).applyMatrix4(c),h=Math.min(h,m.x),f=Math.max(f,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y);let w=1/0,b=-1/0;for(const E of[r.x0,r.x1])for(const T of[r.z0,r.z1])for(const U of[a?-4:-1,14])m.set(E,U,T).applyMatrix4(c),w=Math.min(w,-m.z),b=Math.max(b,-m.z);u.left=h,u.right=f,u.bottom=p,u.top=d,u.near=Math.max(.5,w-5),u.far=b+5,u.updateProjectionMatrix();const g=f-h,v=d-p,S=o/Math.max(g,v),P=Math.min(o,Math.max(256,Math.ceil(g*S/64)*64)),A=Math.min(o,Math.max(256,Math.ceil(v*S/64)*64));e.shadow.mapSize.set(P,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const k=u.far-u.near,x=Math.max(g,v)/o;return e.shadow.bias=-.05/k,e.shadow.normalBias=x*2.6,e.shadow.radius=1,nt.uPcss.value.set(k,x,2*Math.tan(.265*Math.PI/180),14),{range:k,texelM:x}}const Va="villacana-pilot-settings-v2";class Ua{constructor(t={}){ze(this,"value");ze(this,"listeners",[]);let o={};try{o=JSON.parse(localStorage.getItem(Va)??"{}")}catch{}this.value={...Ta,...o,...t},this.value.quality in No||(this.value.quality=Ta.quality)}set(t,o){if(this.value[t]!==o){this.value[t]=o;try{localStorage.setItem(Va,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function wc(){const{scene:e}=await new F1().loadAsync(sr("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(ko.x,ko.soil-.012,ko.z),e.rotation.y=ko.turn*Math.PI/180,e.traverse(t=>{var s;if(!(t instanceof dt))return;const o=t.material,a=o.name==="banana-leaf";t.material=gt({key:o.name,params:{side:B0,map:o.map,alphaTest:o.alphaTest},translucency:a,alphaTest:o.alphaTest,uniforms:{uAtlas:{value:o.map},uGlow:{value:o.emissiveMap??o.map}},surface:`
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
}`}),t.castShadow=t.receiveShadow=!0,(s=o.normalMap)==null||s.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=o.emissiveMap)==null?void 0:r.dispose()}),o.dispose()}),e}const ks=29.04,Bo=jt(v0.lane.to,[v0.lane.to[0]-v0.lane.from[0],v0.lane.to[1]-v0.lane.from[1]]),T1=.0101,O0=.742,xc=(e,t)=>H(Bo,-e+T1*t,t);function bc(e,t){if(Math.abs(e-Bo.ox)>2.1||Math.abs(t-Bo.oz)>2.1)return!1;const[o,a]=tt(Bo,e,t),s=-o+T1*a;return Math.abs(a)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(a)>.705}function yc(e){const t=(o,a,s,r)=>{const n=r.map(([l,u])=>xc(l,a*u));a<0&&n.reverse(),o.horizontal(n,s);for(let l=0;l<n.length;l++){const[u,c]=n[l],[i,h]=n[(l+1)%n.length];o.quad([u,-.012,c],[i,-.012,h],[i,s,h],[u,s,c])}};for(const o of[1,-1]){const a=o>0,s=a?5.91:1.67,r=a?7.34:1.81,n=O0,l=.886,u=l-.006;t(e.painted,o,a?.5:.208,[[n,n],[s,n],[s,l],[l,l],[l,r],[n,r]]),a?t(e.coir,o,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):t(e.coir,o,.138,[[u,u],[s,u],[s,r],[u,r]])}}function Mc(e){const[,t,o]=F0.find(l=>l.id==="cervantes").pts,a=jt(t,[o[0]-t[0],o[1]-t[1]]),s=(l,u,c,i,h,f,p)=>{const[d,m,w,b]=Vt(a,u,c,-h,-i),g=([v,S],P)=>[v,P,S];l.quad(g(b,f),g(w,f),g(w,p),g(b,p)),l.quad(g(m,f),g(d,f),g(d,p),g(m,p)),l.horizontal([d,m,w,b],p)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),W0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),W0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=H(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function zc(e){const t=new ht,o=(r,n,l,u,c,i)=>{const[h,f]=H(Bo,-(r+n)/2,(l+u)/2);t.obox(h,f,Bo.ax,Bo.az,n-r,u-l,c,i)};t.seed=-1,o(.768,1.205,-O0,O0,-.006,.0015),t.seed=0,o(.9,1.06,-O0,O0,.0015,.003),t.seed=1,o(.9,.914,-O0,O0,.003,.006),o(1.046,1.06,-O0,O0,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;o(.914,1.046,Math.max(-O0,n-.008),Math.min(O0,n+.008),.003,.006)}const a=gt({key:"elena-corner-drain",surface:`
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
}`}),s=new dt(t.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function W0(e,t,o,a,s,r,n){e.horizontal(Vt(t,a,s,r,n),o,!1)}function Sc(e){const{from:t,to:o}=v0.lane,a=jt(t,[o[0]-t[0],o[1]-t[1]]),s=(A,k,x,E,T,U,B)=>{const[j,_]=H(a,(k+x)/2,(E+T)/2);A.obox(j,_,a.ax,a.az,x-k,T-E,U,B)},r=(A,k,x,[E,T,U,B],[j,_,ae,fe])=>{s(A,E,T,U,B,k,x),E<j&&W0(A,a,k,E,j,U,B),_<T&&W0(A,a,k,_,T,U,B),U<ae&&W0(A,a,k,j,_,U,ae),fe<B&&W0(A,a,k,j,_,fe,B)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:l,width:u}=v0.gardenWindow,c=-1.5-u/2,i=-1.5+u/2,h=n+l;s(e.timberDark,19.675,19.715,c,i,n,h);for(let A=0;A<24;A++){const k=n+A*l/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,k,k+l/24-.007),A>0&&W0(e.timberDark,a,k,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),W0(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let A=0;A<=6;A++){const k=c+.02+A*(u-.04)/6;s(e.ironG,19.782,19.802,k-.009,k+.009,n,h)}for(const A of[n+.05,h-.055]){s(e.ironG,19.798,19.822,c,i,A,A+.023);for(const k of[c+.02,i-.02])s(e.ironG,19.672,19.8,k-.012,k+.012,A,A+.023)}const f=H(a,18.55,1.16),p=H(a,19.55,.819),d=p[0]-f[0],m=p[1]-f[1],w=Math.hypot(d,m);e.painted.obox((f[0]+p[0])/2,(f[1]+p[1])/2,d/w,m/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),W0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(A,k,x,E,T)=>s(A,19.78-k,19.78+k,.954-E,.954+E,x,T);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const g=(A,k,x,E,T,U)=>{const B=(j,_,ae,fe=0)=>{const ie=j%4<2?1:-1,R=(j+1)%4<2?1:-1,[$,X]=H(a,19.78+ie*_-R*fe,.954+R*_+ie*fe);return[$,ae,X]};for(let j=0;j<4;j++)if(A.quad(B(j,x,k),B(j+1,x,k),B(j+1,T,E),B(j,T,E)),U)for(const _ of[j,j+1]){const ae=_===j?U:-U,fe=B(_,x+.002,k),ie=B(_,x+.002,k,ae),R=B(_,T+.002,E,ae),$=B(_,T+.002,E);ae>0?e.ironB.quad(fe,ie,R,$):e.ironB.quad(ie,fe,$,R)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+p[0])/2+.15*a.cx,(f[1]+p[1])/2+.15*a.cz,d/w,m/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=ks,S=(A,k,x,E,T,U,B)=>s(A,v+k,v+x,E,T,U,B);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),W0(e.painted,a,.055,v-.63,v+.63,1.57,2.02),r(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),W0(e.terra,a,1.365,v-.475,v+.475,1.805,1.925),W0(e.stucco,a,1.81,v-.565,v+.565,2.04,2.415),r(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const A of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,A,A+.018);for(const k of[-.548,.548])S(e.ironG,k-.01,k+.01,1.615,1.932,A,A+.018)}const P=(A,k,x)=>{const[E,T]=H(a,v+A,k);return[E,x,T]};for(let A=0;A<11;A++){const k=(A-5)*.109,x=A%2===1,E=(U,B)=>{const j=x?20:1,_=(ae,fe)=>{const ie=Math.PI*(4*ae/j+fe/2+.25);return P(k+.013*Math.cos(ie),1.608+.013*Math.sin(ie),U+(B-U)*ae/j)};for(let ae=0;ae<j;ae++)for(let fe=0;fe<4;fe++)e.ironG.quad(_(ae,fe),_(ae+1,fe),_(ae+1,fe+1),_(ae,fe+1))};if(!x){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const T=(U,B,j)=>{const _=Math.PI*U/8;return P(k+(.045+B)*Math.cos(_),j,1.59+(.069+B)*Math.sin(_))};for(let U=0;U<16;U++){for(const B of[1.598,1.618]){const j=B===1.618?U:U+1,_=2*U+1-j;e.ironG.quad(T(j,.008,B),T(_,.008,B),T(_,-.008,B),T(j,-.008,B))}for(const B of[-.008,.008]){const j=B<0?U:U+1,_=2*U+1-j;e.ironG.quad(T(j,B,1.618),T(_,B,1.618),T(_,B,1.598),T(j,B,1.598))}}}yc(e),Mc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function kc(e,t){const o=new ht,a=(n,l,u,c,i,h)=>{const[f,p]=H(t,ks+n,(u+c)/2);o.obox(f,p,t.ax,t.az,l,c-u,i,h)};o.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){o.seed=0;for(const l of[n-.194,n+.194])a(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,l,l+.052);const u=ks+n;l>1.404&&W0(o,t,l,u-.172,u+.172,1.852,1.896)}for(let l=0;l<22;l++){o.seed=1+l+(n>0?22:0);const u=1.456+.039*l+(l>=11?.052:0),c=(h,f,p)=>{const[d,m]=H(t,ks+n+h*.174,1.852+f);return[d,u+p,m]},i=(h,f,p,d)=>o.quad(c(1,h,f),c(-1,h,f),c(-1,p,d),c(1,p,d));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=gt({key:"elena-grille-shutter",surface:`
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
}`}),r=new dt(o.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function Pc(e,t){const{from:o,to:a}=v0.lane,s=jt(o,[a[0]-o[0],a[1]-o[1]]);kc(e,s),zc(e);const r=(S,P,A)=>{const[k,x]=H(s,S,P);return new V(k,A,x)},n=Be(2461),l=new ht,u=[],c=[],i=new V(0,1,0),h=(S,P,A,k)=>{const x=P.clone().sub(S).normalize(),E=new V(-s.cx,0,-s.cz).cross(x).normalize(),T=x.clone().cross(E),U=(_,ae,fe)=>{const ie=fe*Math.PI/3;return _.clone().addScaledVector(E,ae*Math.cos(ie)).addScaledVector(T,ae*Math.sin(ie)).toArray()},B=S.clone().addScaledVector(x,-A*.55),j=P.clone().addScaledVector(x,k*.55);for(let _=0;_<6;_++)l.quad(U(B,A,_),U(B,A,_+1),U(j,k,_+1),U(j,k,_))},f=(S,P)=>{h(S,P,.007,.002);for(let A=0;A<9;A++){const k=S.clone().lerp(P,.2+.1*A),x=A*2.4+n()*.5,E=new V(Math.cos(x),n()-.53,Math.sin(x)).normalize(),T=new Eo().setFromUnitVectors(i,E);T.multiply(new Eo().setFromAxisAngle(i,n()*Math.PI));const U=.061+.047*n();u.push(new x0().compose(k,T,new V(U,U,U))),c.push(new He(.066,.147,.031).multiplyScalar(.58+n()*.83))}},p=(S,P,A)=>{const k=new Is(S),x=6*(S.length-1),E=k.getPoints(x),T=new V(-s.cx,0,-s.cz),U=E.map((B,j)=>{const _=k.getTangent(j/x),ae=T.clone().cross(_).normalize(),fe=_.clone().cross(ae),ie=Ct.lerp(P,A,j/x)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},(R,$)=>{const X=$*Math.PI/5+.016*j,ee=ie*(1+.09*Math.cos(3*X+.13*j));return B.clone().addScaledVector(ae,ee*Math.cos(X)).addScaledVector(fe,ee*Math.sin(X)).toArray()})});for(let B=1;B<U.length;B++){const j=U[B-1],_=U[B];for(let ae=0;ae<10;ae++)l.quad(j[ae],j[(ae+1)%10],_[(ae+1)%10],_[ae])}return E},d=r(28.33,1.875,1.015),m=p([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),d,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),w=[p([d,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of w)for(let P=0;P<7;P++){const A=S[Math.round((S.length-1)*(.13+.14*P))],k=new V((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);f(A,A.clone().add(k).addScaledVector(new V(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),k=r(P,A,.15),x=r(P,A,.35+n()*.09);h(k,x,.016,.011);for(let E=0;E<11;E++){const T=E*2.4+n()*.3,U=r(P+.105*Math.cos(T),A+.15*Math.sin(T),.43+n()*.21);f(k.clone().lerp(x,.35+.065*E),U)}}const b=new $0;b.setAttribute("position",new Ht([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Ht([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const g=new fa(b,t.leaves,u.length);u.forEach((S,P)=>{g.setMatrixAt(P,S),g.setColorAt(P,c[P])});const v=new dt(l.build(),t.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const S of[v,g])S.castShadow=S.receiveShadow=!0,e.add(S)}function Ac(e,t){const o=Be(2446),a=t(e.bark),s=t(gt({key:"e1-garden",params:{side:B0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=va(o,.65,(f,p,d,m,w)=>Ut(a,f,p,d,m,w),(f,p,d,m,w,b,g)=>{const v=new V(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),S=f.clone().add(new V(Math.cos(p)*d,w-b,Math.sin(p)*d)),P=f.clone().lerp(S,.48);P.y+=b*.26,s.seed=g,s.quad(u0(f),u0(P.clone().add(v)),u0(S),u0(P.sub(v)))}),{pollardedTree:n,floweringShrub:l,lantern:u}=za.furtherNorthLawn,c=et(n.s,n.o,Mt+1.78);Ut(a,et(n.s,n.o,Mt),c,.21,.16,9);for(let f=0;f<7;f++){const p=et(n.s+.48*Math.cos(f*2.4),n.o+.46*Math.sin(f*2.4),Mt+2.25+o()*.44);Ut(a,c,p,.11,.064,8),r.shrub(p,f,.42,.21)}r.shrub(et(l.s,l.o,Mt),l.s,l.height,l.radius,1.2);for(const f of[-1,1])r.climber(et(104.2+f*.83,-4.35,Mt),et(104.2+f*.76,-4.38,1.43),et(104.2+f*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);Ut(i,et(u.s,u.o,Mt),et(u.s,u.o,u.height+Mt),.048,.033,10),Ut(i,et(u.s,u.o,u.height+Mt),et(u.s,u.o,u.height+Mt+.08),.09,.2,8),Ut(t(e.ceramicWhite),et(u.s,u.o,u.height+Mt+.08),et(u.s,u.o,u.height+Mt+.35),.15,.21,8),Ut(i,et(u.s,u.o,u.height+Mt+.35),et(u.s,u.o,u.height+Mt+.55),.26,.017,8);const h=t(e.timberGreen);for(const f of za.candelabraCacti.items){const p=et(f.s,f.o,.88);Ut(a,et(f.s,f.o,-.36),p,f.trunkRadius,f.trunkRadius*.68,9);for(let d=0;d<22;d++){const m=d*2.4,w=(.12+.32*o())*f.spread,b=f.s+Math.cos(m)*w,g=f.o+Math.sin(m)*w*.68,v=et(b,g,1.5+o()*.61),S=et(b,g,f.height-.9*o());Ut(h,p,v,.105,.086,6),Ut(h,v,S,.091,.045,6);const P=et(b+.19*Math.cos(m),g+.19*Math.sin(m),v.y+.35);Ut(h,v,P,.071,.056,6),Ut(h,P,et(b+.19*Math.cos(m),g+.19*Math.sin(m),S.y-.26),.055,.027,6)}}return r}const Ec=()=>gt({key:"e1-clay",surface:a1+`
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
}`});function Dc(e,t){const o=new G0;o.name="E1";const a=new Map;function s(d){return a.has(d)||a.set(d,new ht),a.get(d)}function r(d,m,w){const[b,g]=z0(d,m);return[b,w,g]}function n(d,m,w,b,g,v,S,P=S){N0(s(d),[r(m,b,S),r(m,g,S),r(w,g,P),r(w,b,P)],0,v)}const l=s(t),u=[[ss,0],[ss+.5,-.012],[90.8,-.012],[93.1,Mt-.014],[128,Mt-.014],[130,0]];for(let d=1;d<u.length;d++){const[m,w]=u[d-1],[b,g]=u[d];l.quad(r(m,-6,0),r(m,-5,w),r(b,-5,g),r(b,-6,0)),l.quad(r(m,-5,w),r(m,2,w),r(b,2,g),r(b,-5,g)),l.quad(r(m,2,w),r(m,3,0),r(b,3,0),r(b,2,g))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Ec();n(c,ss,xs,-.95,.95,-.4,0),n(c,xs,Ps,bs,.95,-.4,0,Mt);for(const[d,m]of[xs,Wo[1],Wo[0]].entries()){const w=[Wo[1],Wo[0],Ps][d],b=Qo((m+w)/2,-.4);n(e.stucco,m,w,-.95,bs,-.4,b-.032);const g=d===2?w:w-.085;n(c,m,g,-.95,bs,b-.032,b),g<w&&n(e.junctionStone,g,w,-.95,bs,b-.032,b)}n(c,Ps,96.6,-.95,.95,-.4,Mt),n(c,94.6,96.6,-2,-.95,-.4,Mt),n(c,96.6,128,-.95,.95,-.4,Mt),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Mt);const i=Pn.gardenWall;n(e.stucco,...Zo(i.s),-4.76,-4.54,-.4,Mt+i.heightStart,Mt+i.heightEnd),n(e.stucco,...Zo(i.s),-4.23,-4.07,-.4,Mt+.15,Mt+.38),n(e.stucco,ss,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Qo(93,.6));for(const d of[83.5,90]){n(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)n(e.timber,d-.45+m*.114,d-.344+m*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const m=i.door.s-.575+d*.048,w=b=>Math.sqrt(Math.max(0,b*b-(m+.024-i.door.s)**2));n(e.painted,m,m+.048,-4.55,-4.46,Mt,Mt+1.58+w(.58)),Math.abs(m+.024-i.door.s)<.46&&n(e.timberDark,m,m+.047,-4.47,-4.44,Mt,Mt+1.49+w(.46))}const h=Ac(e,s);for(const d of Ja.planters){const[m,w]=d.s;if(m<71||w>bn)continue;const[b,g]=[...d.o].sort((P,A)=>P-A),v=P=>Math.max(Qo(P,b),Qo(P,g),Qo(P,.5))+d.height,S=[m,xs,...Wo.slice().reverse(),w].filter(P=>P>=m&&P<=w);for(let P=1;P<S.length;P++){const A=S[P-1],k=S[P];n(e.painted,A,k,b,g,-.4,v(A),v(k));const x=Math.min(.055,(g-b)*.2);n(e.soil,A+.025,k-.025,b+x,g-x,-.38,v(A)+.006,v(k)+.006);const E=d.height>.3||d.id==="cervantes-alberto-corner-bed";E&&d.coping!=="brick"&&n(e.foliageCore,A+.008,k-.008,b+.074,g-.074,Math.min(v(A),v(k)),v(A)+.89,v(k)+.89);const T=Math.ceil((k-A)/.5);for(let U=0;U<T;U++){const B=(U+.5)/T,j=A+(k-A)*B,_=et(j,(b+g)/2,v(A)*(1-B)+v(k)*B);h.shrub(_,j,d.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(g-b)*.4),E?0:1.25)}}d.coping==="brick"&&n(e.terracotta,m,w,b-.015,b+.135,v(m),v(m)+.038)}const f=Pn.seatPillar;n(e.stucco,...Zo(f.s),-1.8,-.95,-.4,Mt+f.seatHeight),n(e.stucco,...Zo(f.s),-1.8,-1.37,Mt+f.seatHeight,Mt+f.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Mt+f.pillarHeight,Mt+f.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Mt+.54,Mt+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Mt+.57,Mt+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Mt+1.15,Mt+1.36);const p=Pn.brickSteps;for(let d=0;d<p.risers;d++){const m=-.95-d*.28,w=Mt+p.totalRise*(d+1)/p.risers;n(e.painted,...Zo(p.s),m-.28,m,-.4,w-.036);for(let b=0;b<6;b++){const g=p.s[0]+b*.126;n(e.terracotta,g,g+.124,m-.28,m+.015,w-.036,w)}}n(e.terracotta,...Zo(p.s),-2.18,-1.79,-.4,Mt+p.totalRise);for(const[d,m]of a){const w=new dt(m.build(),d);w.receiveShadow=!0,w.castShadow=d!==t,w.name="E1-"+d.name,o.add(w)}return o}function Zo(e){return[e[0],e[1]]}function Tc({x0:e,x1:t,z0:o,z1:a}){const s=new Mo([[e,-a],[e,-o],[t,-o],[t,-a]].map(([r,n])=>new a0(r,n)));return s.holes.push(new nr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[l,u]=z0(r,n);return new a0(l,-u)}))),new ar(s).rotateX(-Math.PI/2)}function qc(e){const t=new G0;t.name="D2";const o=gt({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(g){return a.has(g)||a.set(g,new ht),a.get(g)}function r(g,v,S=yo(g)){const[P,A]=Vo(g,v);return[P,S,A]}const n=[[-70,2],[-2,2],[...bo(...z0(2,-1.03))],[...bo(...z0(2,1.03))],[2,6.49],[44,6.49],[...bo(...oo(0,-1))],[...bo(...oo(0,1))],[...bo(...oo(0,3.6))],[51,2],[105,2]];for(let g=1;g<n.length;g++){const[v,S]=n[g-1],[P,A]=n[g];s(o).quadUV(r(v,-2.4),r(P,-2.4),r(P,A),r(v,S),[v,-2.4],[P,-2.4],[P,A],[v,S]),s(e.stucco).quad(r(v,S),r(P,A),r(P,A,0),r(v,S,0))}function l(g,v,S,P,A,k,x){const[E,T]=Vo((v+S)/2,(P+A)/2);s(g).obox(E,T,an.ax,an.az,S-v,A-P,k,x)}for(let g=-70;g<105;g++){const v=yo(g);l(e.painted,g,g+1,-2.46,-2.19,0,v+.12),l(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),l(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const u=Be(2269),c=new fa(new go(1,1),e.foliageCore,352),i=new rr;for(let g=0;g<16;g++){const v=-64+g*11+u()*3,S=6+u()*5;l(e.bark,v-.17,v+.17,-5.78,-5.44,0,S);for(let P=0;P<22;P++){const A=P*2.4,[k,x]=Vo(v+Math.min(2.4,P*.23)*Math.sin(A),-5.6+Math.min(2.4,P*.23)*Math.cos(A));i.position.set(k,S-1.6+u()*3.6,x),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),A,.33*u()),i.updateMatrix(),c.setMatrixAt(g*22+P,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(r(g,-35,-.12),r(v,-35,-.12),r(v,48,-.12),r(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(r(g,2),r(v,2),r(v,6.5),r(g,6.5));for(const g of[-69,103])l(e.lawn,g-1,g+1,2,14,0,.78),l(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=yo(g);if(l(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const S=P=>yo(P)-.23*Gs((35.5-P)/16,0,1);N0(s(e.lawn),[r(g,6.58,v+.04),r(g+1,6.58,yo(g+1)+.04),r(g+1,9.1,S(g+1)),r(g,9.1,S(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=bo(g,v),P=6.78,A=yo(S);l(e.stucco,S-.14,S+.14,P-.14,P+.14,A-.04,A+.052);const k=(x,E,T,U)=>l(x,S-E,S+E,P-E,P+E,A+T,A+U);k(e.ironBlack,.1,0,.29),k(e.ironBlack,.049,.27,2.65),k(e.ironBlack,.17,2.65,2.72),k(e.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const E of[-.14,.14])l(e.ironBlack,S+x-.013,S+x+.013,P+E-.013,P+E+.013,A+2.72,A+3.09);k(e.ironBlack,.2,3.09,3.15),k(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(E,T,U)=>{const[B,j]=z0(E,T*g);return[B,U,j]},S=g<0?-2:2,P=v(2,1.08,.87),A=v(6.4,1.1,.94),k=r(S,6.49,.89),x=r(S,2,.87);if(g>0){const E=v(6.4,2.22,.938);N0(s(e.lawn),[P,k,E,A],0,0)}else N0(s(e.lawn),[x,P,A,k],0,0)}const[h,f]=fo,p=s(S1());function d(g,v,S=h1(g,v)){const[P,A]=oo(g,v);return[P,S,A]}const m=s(e.painted),w=s(P1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<b.length;g++){const v=b[g-1],S=b[g],P=rn(v),A=rn(S);if(p.quadUV(d(P,v),d(A,S),d(f,S),d(f,v),[P,v],[A,S],[f,S],[f,v]),S<=3.6){const k=(x,E)=>d(x,E,.88-.001*x);w.quad(k(us,v),k(us,S),k(A,S),g===1?k(A,S):k(P,v))}for(const[k,x]of[[P-.1,A-.1],[f,f]]){const E=(T,U)=>d(T,U,.93);m.quad(E(k,v),E(x,S),E(x+.1,S),E(k+.1,v)),m.quad(d(k,v,0),d(x,S,0),E(x,S),E(k,v)),m.quad(E(k+.1,v),E(x+.1,S),d(x+.1,S,0),d(k+.1,v,0)),g===1&&m.quad(d(k,v,0),E(k,v),E(k+.1,v),d(k+.1,v,0)),g===b.length-1&&m.quad(E(x,S),d(x,S,0),d(x+.1,S,0),E(x+.1,S))}}N0(s(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),N0(s(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),s(e.stucco).quad(d(h,5.3),d(h,5.3,0),d(f,5.3,0),d(f,5.3)),w.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),w.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[g,v]of a){const S=new dt(v.build(),g);S.name="D2-"+g.name,S.receiveShadow=!0,S.castShadow=g!==o&&v!==p,t.add(S)}return t}function Cc(e,t,o,a){const s=e.outline,r=s.length;function n(g,v){return s.map(([S,P],A)=>{const k=s[(A+r-1)%r],x=s[(A+1)%r],[E,T]=co(S-g*Math.sign(x[1]-k[1]),P+g*Math.sign(x[0]-k[0]));return[E,v,T]})}const l=e.height,u=e.wall,c=l-.052,i=n(.012,0),h=n(.012,l-.04),f=n(0,l-.04),p=n(0,l),d=n(u,l),m=n(u,c);function w(g,v,S){for(let P=0;P<r;P++){const A=(P+1)%r;g.quad(v[P],S[P],S[A],v[A])}}w(t,i,h),w(o,h,f),w(o,f,p),w(o,p,d),w(t,d,m);function b(g,v,S){const P=v.map(A=>g.vertex(A,[0,S,0],A[0],A[2]));for(const[A,k,x]of vn.triangulateShape(v.map(([E,,T])=>new a0(E,T)),[]))g.tri(P[A],P[S>0?x:k],P[S>0?k:x])}return b(a,m,1),b(t,i,-1),c}function Ic(e,t,o,a){const{width:s,bottom:r,height:n,projection:l,bars:u,mid:c,frame:i}=e;function h(m,w,b,g,v,S,P){const A=(k,x)=>{const[E,T]=H(i,c+k,-x);return[E,P,T]};N0(m,[A(w,v),A(w,g),A(b,g),A(b,v)],P-S)}const f=s/2,p=l,d=r+n;h(a,-f-.07,f+.07,0,p+.035,r-.055,r),h(t,-f,f,0,.038,r,d);for(const m of[-f,0,f])h(t,m-.025,m+.025,.038,.073,r,d);for(let m=r+.045;m<d-.05;m+=.088)for(const w of[-1,1]){const b=w*f/2;h(t,b-f/2+.028,b+f/2-.028,.038,.06,m,m+.078)}for(let m=0;m<u;m++){const w=-f+m*s/(u-1);h(o,w-.012,w+.012,p-.012,p+.012,r,d)}for(const m of[-1,1]){const w=m*f;h(o,w-.012,w+.012,p/2-.012,p/2+.012,r,d);for(const b of[r+.04,r+.48,d-.1])h(o,w-.016,w+.016,.065,p-.012,b,b+.03)}for(const m of[r+.04,r+.48,d-.1])h(o,-f-.025,f+.025,p+.012,p+.04,m,m+.03)}function Gc(e,t){const o=new G0;o.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new ht),a.get(i)}const r=new ht,n=s("bark");function l(i,h,f,p,d,m,w){const b=new V(Math.cos(h),0,Math.sin(h)),g=new V(-b.z,0,b.x);r.seed=w;const v=(S,P)=>u0(i.clone().addScaledVector(b,f*S).addScaledVector(g,p*P).add(new V(0,d*S-m*S*S-.26*p*Math.abs(P),0)));for(const S of[-1,1])r.quad(v(0,0),v(.48,0),v(.48,S),v(0,S*.03)),r.quad(v(.48,0),v(1,0),v(1,S*.035),v(.48,S))}for(const i of Tr){const h=Cc(i,s("stucco"),s("coping"),s("soilMound")),f=i.planting;for(let p=0,d=f.along[0];d<=f.along[1]+1e-6;d+=f.spacing,p++){const m=Be(Co(i.id+"-"+p)),[w,b]=co(d,f.across),g=new V(w,h-.009,b);if(f.kind==="mixed"&&p%2)for(let v=0;v<30;v++)l(g,v*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const v=va(m,t,(P,A,k,x,E)=>Ut(n,P,A,k,x,E),l),S=f.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);v.shrub(g,m()*6.28,f.scale*f.heightScale*(.93+.16*m()),S)}}}for(const i of c1)Ic(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=gt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=B0;function c(i,h,f){const p=new dt(h.build(),f);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,o.add(p)}c("leaves",r,u);for(const[i,h]of a)c(i,h,e[i]);return o.userData.dispose=()=>{o.removeFromParent();for(const i of o.children)i instanceof dt&&i.geometry.dispose();u.dispose()},o}const oa=.026,q1=46,Ao=q1*oa/2;function Rc(e,t){const o=document.createElement("canvas");o.width=1536,o.height=192;const a=o.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new gn(o);s.colorSpace=ua;const r=fn(s,new He(.95,.94,.89),"W1-letters"),n=[],l=[],u=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}a.fillText(p,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...u0(et(c+(.5-m)*.079,.968,2.063+(w-.5)*.167))),l.push((i+m)*116/1536,w);const d=i*4;u.push(d,d+2,d+1,d+2,d+3,d+1),c-=.085,i++}const h=new $0;h.setAttribute("position",new Ht(n,3)),h.setAttribute("uv",new Ht(l,2)),h.setAttribute("aSeed",new Ht(new Array(n.length/3).fill(0),1)),h.setIndex(u),h.computeVertexNormals(),r.side=B0;const f=new dt(h,r);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function _c(e,t,o,a){const s=o("ironBlack"),r=o("ironGreen");function n(c,i,h,f){const p=f/2;t("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,h,h+f*1.32);for(const m of[-1,1])for(const w of[-1,1]){const b=et(c+m*p*.78,i+w*p*.78,h),g=et(c+m*p,i+w*p,h+f*1.35);Ut(s,b,g,.01),Ut(s,g,et(c,i,h+f*1.87),.018)}t("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,h-.014,h+.014),t("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,h+f*1.31,h+f*1.36);const d=(m,w,b)=>u0(et(c+(m===0||m===3?-w:w),i+(m<2?-w:w),h+f*b));for(let m=0;m<4;m++){const w=(m+1)%4;s.quad(d(w,p*1.15,1.36),d(m,p*1.15,1.36),d(m,.018,1.86),d(w,.018,1.86))}Ut(s,et(c,i,h+f*1.72),et(c,i,h+f*2.07),.035,.012)}function l(c,i,h,f,p){const d=c-h/2,m=c+h/2;t("painted",d-.055,m+.055,i-.19,i+.08,f-.19,f),t("terracotta",d-.05,m+.05,i-.205,i+.12,f,f+.032),t("painted",d-.07,m+.07,i-.18,i+.08,p,p+.085),t("painted",d-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const w=Math.round(h/.109);for(let b=0;b<=w;b++){const g=d+b*h/w;t("ironGreen",g-.009,g+.009,i-.169,i-.15,f+.03,p)}for(const b of[f+.08,f+.48,f+.56,p-.55,p-.47,p-.04]){t("ironGreen",d-.012,m+.012,i-.178,i-.153,b,b+.021);for(const g of[d,m])t("ironGreen",g-.011,g+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:c,face:i,width:h,sill:f,head:p},d)=>{if(d)for(const w of[-1,1]){const b=c+w*h*.25;t("timberBench",b-h*.245,b+h*.245,i+.077,i+.122,f,p);for(const g of[-1,1]){const v=b+g*(h*.25-.032);t("timberDark",v-.029,v+.029,i+.047,i+.079,f,p)}for(let g=f+.09;g<p-.05;g+=.055)t("timberDark",b-h*.25+.061,b+h*.25-.061,i+.064,i+.08,g,g+.043)}if(!d){t("timberBench",c-.405,c+.405,i+.092,i+.122,f,p),t("timber",c-.322,c+.322,i+.07,i+.092,f+.092,p-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,f+.123,p-.128);for(const b of[-1,1]){const g=c+b*.37;t("timberDark",g-.036,g+.036,i+.035,i+.1,f,p)}for(let b=0;b<48;b++){const g=c-.48+b*.02;t("painted",g,g+.02,i-.064,i+.014,f-.15-.045*Math.sin(Math.PI*(b%12)/12),f)}t("terracotta",c-.5,c+.5,i-.052,i+.119,f-.044,f+.011);for(const b of[-1,1]){const g=c+b*(h/2+.055);t("painted",g-.055,g+.055,i-.047,i+.02,f-.14,p+.043)}const w=[[c-Ao,p]];for(let b=0;b<q1;b++){const g=b*oa-Ao,v=c+((b+1)*oa-Ao),S=2.59+.122*Math.cos(5.1*g);w.push([c+g,S],[v,S]),t("painted",c+g,v,.804,1.32,S-.006,S+.065),t("coping",c+g,v,.846,.99,S-.043,S-.005)}w.push([c+Ao,p]),ea(o("stucco"),Fo,.985,1.26,w);return}t("stucco",c-h/2,c+h/2,i,i+.047,f,f+.49),t("stucco",c-h/2,c+h/2,i,i+.047,p-.23,p),t("terracotta",c-h/2,c+h/2,i-.02,i+.06,f+.49,f+.515),t("stucco",c-h/2-.035,c+h/2+.035,i-.148,i+.005,0,f-.19),t("painted",c-h/2-.05,c+h/2+.05,i-.175,i-.14,0,.756),l(c,i,h,f,p),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),l(c,i,.96,4.18,5.54);const m=c+.99;t("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),Ut(s,et(m,i,2.56),et(m,i-.45,2.56),.017);for(let w=0;w<22;w++){const b=g=>et(m,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));Ut(s,b(w*.237),b((w+1)*.237),.008)}for(const w of[.093,.303]){const b=g=>et(m,i-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)Ut(s,b(.3*g),b(.3*(g+1)),.006)}n(m,i-.44,2.565,.225)}),Rc(e,t);for(const[c,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,h-.032,h,3.52,3.6),t("stucco",c,i,h-.12,1.93,6.23,6.36),t("coping",c,i,h-.19,h-.12,6.29,6.36);const f=Math.ceil((i-c)/.166);for(let p=0;p<f;p++){const d=c+(p+.5)*(i-c)/f;Ut(o("roof"),et(d,h-.2,6.39),et(d,1.95,6.54),.083,.071,10)}}Ut(o("painted"),et(19.63,1.046,.59),et(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),Ut(r,et(19.63,1.046,c),et(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,h=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,h),t("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Ut(r,et(9.58,-1.88,1.05),et(9.58,-1.88,3.58),.057,.034,10),Ut(r,et(9.58,-1.88,1.05),et(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(c,i,h,f,p,d){const m=(g,v)=>u0(et(g,v,os(g)+d)),w=[m(i,f),m(i,p),m(h,p),m(h,f)];o(c).quad(w[0],w[1],w[2],w[3]);const b=d<=.005?d+.001:d-.0049;for(let g=0;g<4;g++){const v=w[g],S=w[(g+1)%4];o(c).quad([v[0],v[1]-b,v[2]],[S[0],S[1]-b,S[2]],S,v)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)u("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,h,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-f/2,d=i+f/2,m=c-h/2,w=c+h/2;if(u("ironBlack",m,w,p,d,.003),u(c<15?"coping":"ironGreen",m+.012,w-.012,p+.012,d-.012,.005),c>15){for(let b=p+.025;b<d-.018;b+=.016)u("ironBlack",m+.018,w-.018,b,b+.005,.0065);if(c<29)for(let b=m+.025;b<w-.018;b+=.022)u("ironBlack",b,b+.004,p+.018,d-.018,.0075);for(const b of[-.019,.019])u("ironBlack",c-.01,c+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const $a=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Wc(e,t){const o=new G0;o.name="W1";const a=new Map;function s(d){return a.has(d)||a.set(d,new ht),a.get(d)}const r=(d,m,w)=>{const[b,g]=d===xn?da(m):z0(d,m);return[b,w,g]},n=(d,m,w,b,g,v,S)=>{if(d==="coping"){N0(s(d),[r(m,b,S),r(m,g,S),r(w,g,S),r(w,b,S)],S-v);return}const[P,A]=z0((m+w)/2,(b+g)/2);v>0&&s(d).quad(r(m,b,v),r(w,b,v),r(w,g,v),r(m,g,v)),s(d).obox(P,A,Fo.ax,Fo.az,w-m,g-b,v,S)};function l(d,m,w,b=!0){const g=new dt(m.build(),w);g.name=d,g.receiveShadow=!0,g.castShadow=b,o.add(g)}const u=new ht;for(let d=1;d<is.length;d++){const[m,w]=is[d-1],[b,g]=is[d],v=d===4?1.12:1.03;u.quad(r(m,-v,w),r(m,v,w),r(b,v,g),r(b,-v,g));for(const S of[-1,1]){if(S<0&&m===10.1)continue;const P=v*S,A=[r(m,P,0),r(b,P,0),r(b,P,g),r(m,P,w)];S<0&&A.reverse(),s("stucco").quad(A[0],A[1],A[2],A[3])}}const c=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(d,m,w,b){c.quad(r(d,m,0),r(d,w,0),r(d,w,b),r(d,m,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),l("W1-paving",u,t,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const m=d<0?-1.08:.99,w=m+.09,b=s("painted"),g=os(2)+.023,v=os(6.4)+.023;b.quad(r(2,m,g),r(2,w,g),r(6.4,w,v),r(6.4,m,v));for(const[S,P,A]of[[2,6.4,w],[6.4,2,m]])b.quad(r(S,A,0),r(P,A,0),r(P,A,os(P)+.023),r(S,A,os(S)+.023));b.quad(r(2,m,0),r(2,w,0),r(2,w,g),r(2,m,g)),b.quad(r(6.4,w,0),r(6.4,m,0),r(6.4,m,v),r(6.4,w,v))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,m,w,b)=>({left:z0(d,m),right:z0(d,w),base:0,top:b});ja(s("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),ja(s("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(d,m,w,b){const{s:g,face:v,width:S,sill:P,head:A}=$a[d],k=g-S/2,x=g+S/2,E=d===0?1.26:1.91;d===0?ea(s("stucco"),Fo,v,E,[[m,0],[w,0],[w,b],[g+Ao,b],[g+Ao,A],[x,A],[x,P],[k,P],[k,A],[g-Ao,A],[g-Ao,b],[m,b]]):ea(s("stucco"),Fo,v,E,[[m,0],[w,0],[w,b],[m,b]],[[[k,P],[x,P],[x,A],[k,A]]]),n("timberDark",k,x,v+.12,v+.18,P,A),d&&n("painted",m,w,v-.05,v,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new dt(new q0(.48,1.05,ko.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(ko.x,ko.soil/2,ko.z),p.receiveShadow=!0,o.add(p),_c(o,n,s,$a),o.userData.dispose=()=>{o.removeFromParent(),o.traverse(d=>{var m;d instanceof dt&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((m=d.material.map)==null||m.dispose(),d.material.dispose()))})};for(const[d,m]of a)l("W1-"+d,m,e[d]);return o}const Go=.051;function Lc(e){const t=new G0;t.name="Eva-steps",t.position.set(I0.ox,0,I0.oz),t.rotation.y=Math.atan2(-I0.az,I0.ax);const o=new ht,a=new ht,[s,r]=St.across;St.risers.forEach((u,c)=>{const i=St.risers[c+1]??St.end,h=.5*(c+1)/St.risers.length,f=h-Go;o.box(u,0,s,i,f,r),a.box(u,f,s,u+Go,h,r),a.quad([u+Go,f,s],[u+Go,h,s],[i,h,s],[i,f,s]),a.quad([i,f,r],[i,h,r],[u+Go,h,r],[u+Go,f,r]),a.quad([i,f,s],[i,h,s],[i,h,r],[i,f,r])});function n(u,c,i){const h=(m,w)=>o.vertex([m,w,u],[0,0,i],m,w),f=h(0,0),p=h(c,0),d=h(c,.5*c/St.end);o.tri(f,i>0?p:d,i>0?d:p)}n(-.64,St.end,-1),n(s,St.risers[0],1);for(const[u,c]of[[-1.05,-.64],[r,1.05]])o.quad([St.end,0,u],[St.end,0,c],[St.end,.5,c],[St.end,.5,u]);const l=gt({key:"eva-stone",surface:`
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
}`});for(const u of[new dt(o.build(),e.painted),new dt(a.build(),l)])u.name=u.material===l?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,t.add(u);return t}const un=$n.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),jc="elena-south-lawn-west-wall",Ro=(e,t)=>jt(e,[t[0]-e[0],t[1]-e[1]]),on=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function vo(e){return(t,o,a,s,r,n,l)=>{const[u,c]=H(e,(o+a)/2,(s+r)/2);t.obox(u,c,e.ax,e.az,Math.abs(a-o),Math.abs(r-s),n,l)}}function jn(e,t,o,a){for(let s=1;s<t.length;s++){const r=t[s-1],n=t[s];vo(Ro(r,n))(e,-.012,on(r,n)+.012,-o/2,o/2,0,a)}}function Fn(e,t,o,a,s=!1,r=!1,n){const l=o/2,u=Math.min(.02,l*.68),c=t.map(([p,d])=>new a0(p,d)),i=[],h=(p,d,m=0)=>{const w=[];n!==void 0&&(m=Math.max(m,n-a));const b=(g,v,S,P)=>w.push(e.vertex([p.x-d.y*g,v>0?v+m:0,p.y+d.x*g],[-d.y*S,P,d.x*S],g,v));b(-l,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const S=(g<0?v:5-v)*Math.PI/10;b(g*(l-u+u*Math.cos(S)),a-u+u*Math.sin(S),g*Math.cos(S),Math.sin(S))}b(l,0,1,0),i.push(w)},f=c.length;c.forEach((p,d)=>{const m=p.clone().sub(c[(d+f-1)%f]).normalize(),w=c[(d+1)%f].clone().sub(p).normalize();if(!s&&(d===0||d===f-1)){if(h(p,d===0?w:m,r&&d===0?wt:0),r&&d===0){const P=tt(Tt,p.x,p.y)[0],A=w.x*Tt.ax+w.y*Tt.az;h(p.clone().addScaledVector(w,(w0-P)/A),w,wt)}return}const b=Math.atan2(m.cross(w),m.dot(w));if(Math.abs(b)<.001){h(p,w);return}const g=l+.006,v=p.clone().addScaledVector(m,-g*Math.tan(Math.abs(b)/2)),S=v.clone().addScaledVector(new a0(-m.y,m.x),Math.sign(b)*g);for(let P=0;P<=10;P++){const A=b*P/10,k=v.clone().rotateAround(S,A),x=r&&d===1?wt*tt(Tt,k.x,k.y)[0]/w0:0;h(k,new a0(Math.cos(m.angle()+A),Math.sin(m.angle()+A)),x)}}),s&&i.push(i[0]);for(let p=1;p<i.length;p++){const d=i[p-1],m=i[p];for(let w=1;w<d.length;w++)e.tri(d[w-1],d[w],m[w]),e.tri(d[w-1],m[w],m[w-1])}if(!s)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const d=p.map(b=>e.pos.slice(b*3,b*3+3)),m=new V().subVectors(new V(...d[1]),new V(...d[0])).cross(new V().subVectors(new V(...d[d.length-1]),new V(...d[0]))).normalize(),w=d.map(b=>e.vertex(b,[m.x,m.y,m.z],0,b[1]));for(let b=2;b<w.length;b++)e.tri(w[0],w[b-1],w[b])}}function Fc(e){const{s:t,o}=So.lamp,a=(r,n)=>H(g0,t+r,o+n),s=(r,n,l=16,u=[0,0])=>{const c=n.map(([h,f])=>Array.from({length:l},(p,d)=>{const m=.081+(h-2.802)*.045/.333,w=(d+.5)*2*Math.PI/l,b=l===4?Math.SQRT2:1,[g,v]=a(f*b*Math.cos(w)+u[0]*m,f*b*Math.sin(w)+u[1]*m);return[g,h,v]})),i=(h,f)=>r.horizontal(c[h].map(([p,,d])=>[p,d]),n[h][0],f);i(0,!1);for(let h=1;h<c.length;h++)for(let f=0;f<l;f++){const p=(f+1)%l;r.quad(c[h-1][f],c[h][f],c[h][p],c[h-1][p])}i(c.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Nc(e,t,o,a,s){const r=new ht;for(const Fe of un)r.horizontal(Fe,.098);const n=new dt(r.build(),t.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,o.add(n);const l=new ht;for(const Fe of $n.borders){const yt=Fe.id==="cervantes-elena-lawn-1-curb",Pt=yt?[un[0][3],...Fe.points]:Fe.points;Fn(l,Pt,.106,.145,!1,yt)}const u=$n.regions.find(Fe=>Fe.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const Fe of fs.planters)Fn(l,Fe.ring,Fe.wall,Fe.height,!0);const c=jt(e0.origin,e0.along),i=e0.steps[0],[h,f]=tt(Tt,...H(c,i.width/2+.07,i.back)),p=.235,d=(e0.bed.height-p)*w0/wt;Fn(l,[[5.02,.85],[d,.85],[h,.85],[h,f]].map(([Fe,yt])=>H(Tt,Fe,yt)),.14,p,!1,!0,e0.bed.height);const w=new dt(l.build(),t.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,o.add(w);const b=(Fe,yt,Pt,f0,mt)=>{const Yt=vo(Fe),l0=yt-Pt/2,Jt=yt+Pt/2,ft=Math.sign(mt);for(let pt=0;pt<10;pt++){const I=l0+Pt*pt/10;Yt(e.timberDark,I,I+Pt/10-.004,mt,mt+ft*.033,.07,f0)}for(const pt of[l0-.09,Jt])Yt(e.painted,pt,pt+.09,mt,mt+ft*.085,0,f0+.12);Yt(e.painted,l0-.1,Jt+.1,mt,mt+ft*.12,f0,f0+.12),Yt(e.terra,l0-.04,Jt+.04,mt,mt+ft*.2,0,.1),Yt(e.ironB,Jt-.17,Jt-.08,mt+ft*.03,mt+ft*.094,1,1.046)};for(const Fe of nn.walls.filter(yt=>yt.id.startsWith("elena-south-")))for(let yt=1;yt<Fe.points.length;yt++){const Pt=Fe.points[yt-1],f0=Fe.points[yt],mt=Ro(Pt,f0),Yt=on(Pt,f0),l0=Fe.thickness/2,Jt=vo(mt);Jt(e.painted,0,Yt,-l0,l0,0,Fe.height),Jt(e.painted,-.025,Yt+.025,-l0-.03,l0+.03,Fe.height,Fe.height+.065);for(const ft of Fe.doors){const[pt]=tt(mt,ft.at[0],ft.at[1]);pt>0&&pt<Yt&&b(mt,pt,ft.width,ft.height,-l0)}for(const ft of So.climbers.filter(pt=>pt.wall===Fe.id&&pt.segment===yt-1)){const pt=ft.side==="west"?1:-1;s.push({p:H(mt,ft.from,pt*l0),q:H(mt,ft.to,pt*l0),n:[pt*mt.cx,pt*mt.cz],top:ft.height+.24,base:ft.height*.46})}if(Fe.id===jc&&yt===1){const ft=So.sign;[...ft.plaques].reverse().forEach((pt,I)=>{const[Z,se]=H(mt,ft.from+ft.plaqueWidth/2+I*(ft.plaqueWidth+ft.gap),-l0);a.push({x:Z,z:se,y:ft.y,nx:-mt.cx,nz:-mt.cz,text:pt,w:ft.plaqueWidth,h:ft.plaqueHeight,darkTiles:!0})})}}for(const Fe of So.facade){const yt=vo(Ro(Fe.face[0],Fe.face[1]));for(const Pt of Fe.boxes)yt(e.painted,Pt.along[0],Pt.along[1],-Pt.out[1],-Pt.out[0],Pt.y[0],Pt.y[1])}const g=fs.planters.find(Fe=>Fe.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),Fc(e);const{wall:v,pergola:S,steps:P}=X0,[A,k]=v.points,x=Ro(A,k);jn(e.painted,v.points,v.thickness,v.height),jn(e.painted,v.points,v.thickness+.05,.14),b(x,v.door.along,v.door.width,v.door.height,v.thickness/2);const[E,T]=S.points,U=Ro(E,T),B=on(E,T),j=vo(U),_=S.depth/2,ae=S.width/2;for(const Fe of[0,B])j(e.ironG,Fe-ae/2,Fe+ae/2,-.05,.05,0,S.height),j(e.ironG,Fe-ae,Fe+ae,-.08,.08,0,.18),j(e.painted,Fe-ae,Fe+ae,-_,_,S.height-.1,S.height+.04);const fe=new Mo;fe.moveTo(-.1,0),fe.quadraticCurveTo(B/2,.36,B+.1,0),fe.lineTo(B+.1,.13),fe.quadraticCurveTo(B/2,.49,-.1,.13),fe.closePath();const ie=new _o(fe,{depth:.094,bevelEnabled:!1,curveSegments:24});ie.rotateY(-Math.atan2(U.az,U.ax));for(const Fe of[-_,0,_-.094]){const yt=new dt(ie,t.painted),[Pt,f0]=H(U,0,Fe);yt.position.set(Pt,S.height,f0),yt.castShadow=yt.receiveShadow=!0,o.add(yt)}for(let Fe=0;Fe<=12;Fe++){const yt=Fe/12,Pt=S.height+.105+.18*(1-(2*yt-1)**2);j(e.timberDark,yt*B-.022,yt*B+.022,-_-.06,_+.06,Pt,Pt+.05)}const R=ts.planter,$=sa;jn(e.painted,[...$,$[0]],R.wall,R.height),e.coir.horizontal($,R.height-.025);const X=vo(_s);X(e.painted,0,P.risers[0],-.41,.41,-.04,.005),P.risers.forEach((Fe,yt)=>{const Pt=P.risers[yt+1]??P.end,f0=ro*(yt+1)/P.count;X(e.painted,Fe,Pt,-.41,.41,0,f0),X(e.terra,Fe+.065,Pt,-.39,.39,f0,f0+.004)});const ee=vo(I0),_e=no.gatewayAlong,Ye=no.opening/2,lt=.51+no.height;for(const Fe of[-1,1]){ee(e.painted,_e-.15,_e+.15,Fe*Ye,Fe*(Ye+no.pierWidth),0,lt);for(let yt=0;yt<=9;yt++){const Pt=_e-.95+yt*.09;ee(e.ironG,Pt-.01,Pt+.01,Fe*.816,Fe*.842,.54,lt-.08)}for(const yt of[.54,.73,1.52,lt-.3,lt-.1])ee(e.ironG,_e-.97,_e-.12,Fe*.807,Fe*.85,yt,yt+.03)}ee(e.painted,_e-.15,_e+.15,-Ye-no.pierWidth,Ye+no.pierWidth,lt,lt+no.headHeight),ee(e.painted,_e-.2,_e+.2,-Ye-.33,Ye+.33,lt+no.headHeight,lt+no.headHeight+.07);const zt=ts.gateway,[It,Ot]=zt.points,Nt=Ro(It,Ot),Et=vo(Nt),Gt=Ro(ts.lane.from,ts.lane.to),Ft=-tt(Gt,...It)[1]/(Nt.ax*Gt.cx+Nt.az*Gt.cz),[r0,o0]=zt.opening.map(Fe=>Ft+Fe),qt=zt.pier;Et(e.painted,0,r0,-.125,.125,0,zt.height),Et(e.painted,o0,on(It,Ot),-.125,.125,0,zt.height);for(const Fe of[r0-qt.width,o0])Et(e.painted,Fe,Fe+qt.width,-.37/2,qt.depth/2,0,qt.height);Et(e.painted,r0,o0,-.125,.125,zt.height,qt.height),Et(e.painted,r0-.46,o0+.46,-.23,.23,qt.height,qt.height+.1);for(let Fe=0;Fe<14;Fe++)Et(e.ironB,o0-.042,o0,.11+Fe*.106,.126+Fe*.106,.05,1.95);for(const Fe of[.05,.88,1.92])Et(e.ironB,o0-.046,o0,.11,1.51,Fe,Fe+.04)}const sa=[...ts.planter.ring,...X0.cap.ring.slice(1,-1).reverse()];function Vc(e){const t=Qe+.3,o=Qe+Cs+.12,a=Ho/2+.04;for(const{side:s,bays:r}of ds){const n=(l,u,c,i,h,f,p)=>{const[d,m]=H(Le,(u+c)/2,s*(i+h)/2);l.obox(d,m,Le.ax,Le.az,c-u,h-i,f,p),f>0&&l.horizontal(Vt(Le,u,c,s*i,s*h),f,!1)};for(const l of r)n(e.stucco,l-a-.005,l+a+.005,t-.005,o+.005,lo-.005,5.8),n(e.stucco,l-a-.005,l+a+.005,o-.06,o+.005,0,lo);n(e.stucco,.003,1.02,t-.005,Qe+1.005,lo-.005,5.76),n(e.painted,-.32,.035,Qe-.115,t+.018,0,.74),n(e.painted,-.33,.048,Qe-.126,t+.028,.74,.776)}}class _0{constructor(t,o,a=!0){ze(this,"mats",[]);ze(this,"cols",[]);this.geo=t,this.mat=o,this.cast=a}add(t,o){this.mats.push(t.clone()),this.cols.push(o.clone())}build(t){if(!this.mats.length)return null;const o=new fa(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)o.setMatrixAt(a,this.mats[a]),o.setColorAt(a,this.cols[a]);return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=this.cast,o.receiveShadow=!0,o.name=t,o.computeBoundingSphere(),o}}function Ys(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],o=[],a=[],s=[];for(const[l,u]of t)o.push(l,u,-Math.abs(l)*.35),a.push(l/e+.5,u),s.push(0,0,1);const r=[];for(let l=1;l<t.length-1;l++)r.push(0,l,l+1);const n=new $0;return n.setAttribute("position",new Ht(o,3)),n.setAttribute("normal",new Ht(s,3)),n.setAttribute("uv",new Ht(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Nn(e=.16,t=.5){const o=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[l,u]of o)a.push(l,u,-Math.abs(l)*t-u*u*.12),s.push(l/e+.5,u);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const n=new $0;return n.setAttribute("position",new Ht(a,3)),n.setAttribute("uv",new Ht(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Vn(e=3){const t=[],o=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,l=t.length/3,u=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,h=1-Math.abs(i)*.3,f=n+i*.55;u.push([Math.cos(f)*h,Math.sin(f)*h,.25+Math.abs(i)*.1])}for(const c of u)t.push(c[0],c[2],c[1]),o.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<u.length-1;c++)a.push(l,l+c,l+c+1)}const s=new $0;return s.setAttribute("position",new Ht(t,3)),s.setAttribute("uv",new Ht(o,2)),s.setIndex(a),s.computeVertexNormals(),s}function Uc(e=22,t=.75){const o=[],a=[],s=[],n=o.length/3;o.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<e;u++){const c=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),h=Math.cos(c),f=t*(.94+.06*Math.cos(8.4*u)),p=o.length/3,d=w=>-w*w*(.14+.04*Math.sin(4*u))*(.6+Math.abs(c)),m=4;for(let w=0;w<=m;w++){const b=w/m,g=b*f,v=[.003,.021,.018,.014,.004][w],S=i*g,P=.55+h*g,A=d(b)+Math.abs(i)*.05*b;o.push(S-h*v,P+i*v,A,S,P,A+v*.52,S+h*v,P-i*v,A-v*.15),a.push(0,b,.5,b,1,b)}for(let w=0;w<m;w++)for(let b=0;b<2;b++){const g=p+w*3+b;s.push(g,g+1,g+4,g,g+4,g+3)}}const l=new $0;return l.setAttribute("position",new Ht(o,3)),l.setAttribute("uv",new Ht(a,2)),l.setIndex(s),l.computeVertexNormals(),l}function $c(e=2.6,t=34){const o=[],a=[],s=[],r=c=>new V(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=o.length/3;for(let h=0;h<=14;h++){const f=h/14,p=r(f),d=.035*(1-f*.8);o.push(p.x-d,p.y+.01,p.z,p.x+d,p.y+.01,p.z),a.push(.45,f,.55,f)}for(let h=0;h<14;h++){const f=i+h*2;s.push(f,f+1,f+3,f,f+3,f+2)}}const l=new V(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,h=r(i),f=n(i);for(const p of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new V(p*.78,.3-i*.35,0).addScaledVector(f,.5).normalize(),w=o.length/3,b=3;for(let g=0;g<=b;g++){const v=g/b,S=h.clone().addScaledVector(m,d*v).addScaledVector(l,-.22*d*v*v),P=.042*(1-v*.75);o.push(S.x-f.x*P,S.y-f.y*P,S.z-f.z*P,S.x+f.x*P,S.y+f.y*P+.004,S.z+f.z*P),a.push(0,v,1,v)}for(let g=0;g<b;g++){const v=w+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const u=new $0;return u.setAttribute("position",new Ht(o,3)),u.setAttribute("uv",new Ht(a,2)),u.setIndex(s),u.computeVertexNormals(),u}const as=new x0,Es=new Eo,dn=new cr,na=new V,Ds=new V;function st(e,t,o,a,s,r,n,l,u){dn.set(s,r,n,"YXZ"),Es.setFromEuler(dn),na.set(t,o,a),Ds.set(l,l,l),as.compose(na,Es,Ds),e.add(as,u)}function kt(e,t=0){return t===1?new He(M(e,.04,.075),M(e,.12,.2),M(e,.03,.055)):t===2?new He(M(e,.09,.15),M(e,.18,.27),M(e,.045,.08)):new He(M(e,.05,.11),M(e,.15,.27),M(e,.03,.065))}function ao(e){return new He(M(e,.55,.78),M(e,.015,.05),M(e,.2,.36))}function Bc(e,t,o,a,s=[]){const r=new G0;r.name="foliage";const n=Be(20261212),l=new _0(Ys(),e.leaves),u=new _0(Ys(.55),e.leaves),c=new _0(Ys(.7),e.leaves),i=new _0(Vn(3),e.bracts),h=new _0(Vn(5),e.bracts,!1),f=new _0(Uc(),e.fronds),p=new _0($c(),e.fronds),d=new _0(Nn(.16),e.fronds),m=new _0(Nn(.05,.2),e.leaves,!1),w=[],b=[],g=new _0(Vn(3),e.bracts,!1),v=new _0(Ys(.5),e.bark,!1),S=new _0(Nn(.035,.15),e.leaves,!0),P=Be(4242),A=new ht,k=[],x=[],E=[],T=[],U=[],B=[],j=Math.max(.3,o),_=(y,z,q,C,D,L,G,F,Y=k)=>{const O=Math.hypot(C-y,D-z,L-q),J=new q0(F,G,O,7,1,!0);J.translate(0,O/2,0);const ve=new V(C-y,D-z,L-q).normalize();J.applyQuaternion(new Eo().setFromUnitVectors(new V(0,1,0),ve)),J.translate(y,z,q),Y.push(J)},ae=(y,z)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+z),fe=(y,z,q,C,D)=>{const L=new go(C,C>.3?2:1),G=L.getAttribute("position");for(let F=0;F<G.count;F++){const Y=new V().fromBufferAttribute(G,F),O=1+ae(Y,y);G.setXYZ(F,Y.x*O,Y.y*O*D,Y.z*O)}L.translate(y,z,q),w.push(L)},ie=(y,z,q,C,D,L,G=l,F=.09,Y,O=n)=>{fe(y,z,q,C*.94,.85);const J=Math.round(D*j);for(let ve=0;ve<J;ve++){const le=O()*2-1,K=O()*Math.PI*2,Q=C*(.79+.14*Math.cbrt(O())),ke=Math.sqrt(1-le*le)*Math.cos(K),we=Math.sqrt(1-le*le)*Math.sin(K),he=y+ke*Q,de=z+le*Q*.85,re=q+we*Q;if(!(de<.02))if(Y&&O()<Y.frac)st(Y.sc,he,de,re,O()*6,O()*6,O()*6,Y.size*M(O,.7,1.3),Y.col());else{const ye=Math.atan2(ke,we);st(G,he,de,re,Math.acos(Math.max(-1,Math.min(1,le)))+M(O,-.5,.5),ye+M(O,-.6,.6),M(O,-.6,.6),F*M(O,.75,1.25),kt(O,L))}}};for(const y of s){const z=y.hall?wo([l.mats,l.cols,w]):void 0;ie(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,l,.092,y.flower==="red"?{col:()=>new He(.72,M(n,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0),z==null||z()}const R=Be(2520),$=(y,z,q,C,D,L,G,F)=>{const Y=We+(C+q)/2,[O,J]=H(Le,y,z),ve=We+q+.04;_(O,We+(y===8.25?.43:.28),J,O,ve,J,.029,.019);for(const he of[-1,1]){const[de,re]=H(Le,y+D*he*.45,z+L*he*.4);_(O,ve,J,de,Y,re,.017,.007)}const le=new go(1,4),K=le.getAttribute("position"),Q=he=>Math.sign(he)*Math.pow(Math.abs(he),y===8.25?.72:.51);for(let he=0;he<K.count;he++){const de=K.getX(he),re=K.getY(he),ye=K.getZ(he),me=Math.sin(de*7+re*6+ye*5+y*z),pe=y===8.25?1+.095*me+.075*Math.cos(10*ye-5*de+z)+.08*re:1+.047*me,[Ae,Ge]=H(Le,y+Q(de)*D*pe,z+G*re+Q(ye)*L*pe*(.94+.1*re));K.setXYZ(he,Ae,Y+(Q(re)*pe+G*ye*2)*(C-q)/2,Ge)}le.computeVertexNormals(),w.push(le);const ke=new V,we=new V;for(let he=0;he<F*j;he++){const de=Math.floor(R()*K.count/3)*3;ke.fromBufferAttribute(K,de).lerp(we.fromBufferAttribute(K,de+1),R()),ke.lerp(we.fromBufferAttribute(K,de+2),R()**2);const re=Math.atan2(ke.x-O,ke.z-J)+M(R,-.85,.85),ye=Math.PI/2-(ke.y-Y)*1.8+M(R,-.7,.7),me=Ct.smoothstep((ke.y-Y)/(C-q),.11,.46),pe=kt(R,1).multiplyScalar(M(R,.55,1.22)+(ke.y-Y)*.45);y===8.25&&pe.multiplyScalar(.57+.23*me),pe.multiply(new He(.71+1.85*me,.77+1.21*me,.78+.24*me)),st(l,ke.x,ke.y,ke.z,ye,re,R()*6.28,M(R,.055,he%9===0?.19:.12),pe)}};$(8.25,-1,.49,1.36,.41,.42,-.065,1450),$(8.25,1,.47,1.16,.42,.47,.087,1450),$(9.55,-.91,.34,1.22,.72,.31,-.02,1300),$(10.08,.92,.35,1.37,.73,.37,.02,1550),$(11.15,-.93,.35,1.36,.73,.3,.015,1300),$(11.55,.94,.35,1.48,.68,.36,-.03,1500);const X=Be(2202),[ee,_e]=H(Le,9.66,-.94),Ye=We+1.99,[lt,zt]=H(Le,9.636,-.93);_(lt,We+.28,zt,ee,Ye,_e,.055,.034);const It=new o1(1,1,1,9),Ot=It.getAttribute("position");for(let y=0;y<Ot.count;y++){const z=Math.floor(y/2)/9;Ot.setXYZ(y,Ot.getX(y)*.043*(1-z**3),.26*z-1.06*z*z,.45*(1-(1-z)**2))}It.computeVertexNormals();const Nt=new _0(It,e.fronds),Et=Be(2519);for(let y=0;y<86;y++){const z=y%5===0,q=z?M(Et,-1.65,-1.16):M(Et,-.41,.18),C=y*2.4,D=M(Et,-.42,.42),L=z?M(Et,.39,.69):M(Et,.7,1.14),F=-(Le.cx*Math.sin(C)+Le.cz*Math.cos(C))*(.45*Math.cos(q)-.8*Math.sin(q)),Y=(Zt.hw-.97)/Math.max(.01,F);st(Nt,ee,Ye,_e,q,C,D,Math.min(L,Y),kt(Et,2).multiplyScalar(M(Et,.32,1.02)))}for(let y=0;y<290;y++)X();for(const y of[-1,1]){const[z,q]=H(Le,y<0?11.15:11.55,y*.94),C=We+2.44;_(z,We+.25,q,z,C,q,.046,.025);for(let D=0;D<8;D++){const L=D===0,G=M(X,10,12.8),F=y*M(X,.23,1),Y=M(X,3.24,3.61),[O,J]=L?H(Le,y<0?10.48:11.06,y<0?-.17:.09):H(Le,G,F),ve=L?y<0?3.5:3.38:Y;_(z,C,q,O,ve,J,.021,.006),ie(O,ve,J,M(X,.24,.43),240,2,l,.12,{col:()=>ao(X),frac:.027,sc:i,size:.054},X)}}const Gt=Be(2521);for(const y of[-1,1]){const[z,q]=H(Le,y<0?11.15:11.55,y*.94),[C,D]=H(Le,y<0?10.35:10.83,y*.17),L=We+2.75;_(z,We+2.44,q,C,L,D,.018,.009);for(let G=0;G<7;G++){const F=.22+.13*G,Y=[z+(C-z)*F,L-.31*(1-F),q+(D-q)*F],O=y<0?10.5:11,[J,ve]=H(Le,O+M(Gt,-.32,.32),y*(.64-.79*F+M(Gt,-.14,.14))),le=M(Gt,2.82,3.13);_(...Y,J,le,ve,.008,.002);for(let K=0;K<56*j;K++){const Q=M(Gt,.18,1);st(l,Y[0]+Q*(J-Y[0]),Y[1]+Q*(le-Y[1]),Y[2]+Q*(ve-Y[2]),M(Gt,.3,2.95),K*2.4,Gt()*6.28,M(Gt,.068,.145),kt(Gt,2).multiplyScalar(M(Gt,.7,1.65)))}}}for(const y of[-1,1]){const z=h0.a0+(y<0?1.7:1.1),[q,C]=H(Le,z,y*(h0.path+.14)),D=We+.49;_(q,We,C,q,D,C,.032,.019);for(let L=0;L<5;L++){const[G,F]=H(Le,z+M(X,-.35,.35),y*M(X,.5,1.02)),Y=D+M(X,.08,y<0?.86:.49);_(q,D,C,G,Y,F,.014,.005),ie(G,Y,F,M(X,.18,.32),118,2,l,.115,void 0,X)}}const Ft=Be(3164),{from:r0,to:o0}=v0.lane,qt=jt(o0,[o0[0]-r0[0],o0[1]-r0[1]]),Fe=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],yt=[];for(const[y,[z,q,C,D]]of Fe.entries()){const[L,G]=H(qt,-z,q),F=C+M(Ft,-.04,.04);_(L,0,G,L,F,G,.078,.055);const Y=y===1||y===3;if(Y){yt.push(new V(L,F,G));const O=new ir(.055,7,-Math.PI/2);k.push(O.rotateX(-Math.PI/2).translate(L,F,G))}for(let O=0;O<19;O++){const J=(O<6?.15:.66)+Ft()*.61,ve=D*M(Ft,.64,1.04),le=kt(Ft,2);Y&&le.multiplyScalar(O<6?.71:.52),st(f,L,F,G,-J,2.4*O+y,.19*Math.sin(3*y+O),ve,le)}}const Pt=Be(28002967);for(const{x:y,y:z,z:q}of yt){const C=Pt()*Math.PI*2;for(let D=0;D<24;D++){const L=D/23,G=1.07+1.43*L+M(Pt,-.18,.18),F=C+2.4*D+M(Pt,-.24,.24),Y=M(Pt,-.5,.5),O=M(Pt,.33,.435),J=kt(Pt,2).multiplyScalar(M(Pt,.37,.65));J.r*=1+.37*L,st(f,y,z,q,-G,F,Y,O,J)}}for(const y of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,C]=H(i0,z,y*.97);for(const D of[-.23,0,.23])for(let L=0;L<32;L++)st(d,q+D*i0.ax,.313,C+D*i0.az,-M(Ft,.18,1.35),2.4*L,0,M(Ft,.25,.49),kt(Ft,2).multiplyScalar(L%4?1:2.4))}const f0=Sa.trees[0],[mt,Yt]=f0.point,l0=wo([l.mats,l.cols,w]);ie(mt,1.65,Yt,.65,820,1,l,.08),l0(),U.push({x:mt,z:Yt,r:.14});const Jt=(y=!1)=>wo([...[l,u,c,i,h,f,p,d,m,g,v,S].flatMap(z=>[z.mats,z.cols]),...y?[]:[U,B],w,b,k,E,T,A.idx]),ft=jt(e0.origin,e0.along),pt=t.beds;for(let y=0;y<pt.length;y++){const z=pt[y];if(z.width<.3)continue;const[q,C]=tt(g0,z.x,z.z),D=q>.7&&q<2.2&&C<0&&C>-1.55,[L,G]=tt(Le,z.x,z.z),F=z.lane==="elena-north"&&Math.abs(L+2.86)<.12&&Math.abs(G)<2.42,[Y,O]=tt(ft,z.x,z.z),J=z.lane==="cervantes"&&Math.abs(Y-.72)<.1&&Math.abs(O+.6)<.1,ve=z.lane==="cervantes"&&Math.abs(Y+1.08)<.1&&Math.abs(O+.6)<.1,le=J||ve?wo([w,b,l.mats,l.cols,h.mats,h.cols]):F?Jt(!0):z.lane==="cervantes"&&(D||Hn(z.x,z.z))?Jt():void 0,K=z.lane==="cervantes"&&Math.abs(O+.6)<.1&&Y>-1.8&&Y<-1.4,Q=l.mats.length,ke=h.mats.length,we=w.length,he=b.length,de=pt[y-1];de&&de.lane===z.lane&&Math.hypot(de.x-z.x,de.z-z.z)<.9;const re=Math.floor(z.s/6.5)+(z.nx>0?100:0),ye=Be(re*7919+z.lane.length*31)(),me=z.width;{const pe=Math.min(.42,me*.55),Ae=[new He(.85,.8,.72),new He(.75,.22,.42),new He(.45,.3,.75),new He(.9,.55,.08)][Math.floor(Be(re*31+7)()*4)];me>.8&&y%3===1&&ie(z.x,.45,z.z,Math.min(.5,me*.4),180,0,l,.08),ie(z.x,.18,z.z,pe,150,0,l,.07,{col:()=>Ae.clone().multiplyScalar(M(n,.8,1.1)),frac:.16,sc:h,size:.026})}{const pe=z.lane==="garden"?We:0,Ae=-z.nz,Ge=z.nx;if(y%2===0&&me>.35){const Ve=new Qs(1,12,6,0,Math.PI*2,0,Math.PI/2);Ve.scale(Math.min(.6,me*.6),.2+.06*P(),.45),Ve.rotateY(Math.atan2(z.nx,z.nz)),Ve.translate(z.x,pe+.08,z.z),b.push(Ve);const vt=Be(y*977+re)();if(vt<.5){const rt=Math.min(.62,me*.5)*M(P,.85,1.15);if(ie(z.x,pe+.14+rt*.75,z.z,rt,560,0,l,.095,P()<.35?{col:()=>new He(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,P),z.lane==="elena-north"&&z.nx<0&&Math.abs(z.s-29.25)<.1){const it=Be(2461),At=new V(0,1,0);for(let Wt=0;Wt<Math.round(560*Math.sqrt(j));Wt++){const Qt=M(it,-.63,1),d0=it()*Math.PI*2,R0=Math.sqrt(1-Qt*Qt),eo=new V(R0*Math.cos(d0),Qt,R0*Math.sin(d0)),H0=eo.clone().multiplyScalar(.94*rt);H0.multiplyScalar(.94+ae(H0,z.x));const Ws=new V(z.x+H0.x,pe+.14+rt*.75+.85*H0.y,z.z+H0.z);for(let uo=0;uo<4;uo++){const To=d0+2.4*uo,Oo=eo.clone().add(new V(.71*Math.cos(To),M(it,-.28,.68),.71*Math.sin(To))).normalize();Es.setFromUnitVectors(At,Oo).multiply(new Eo().setFromAxisAngle(At,it()*Math.PI)),Ds.setScalar(M(it,.082,.132)),u.add(as.compose(Ws,Es,Ds),kt(it,1).multiplyScalar(M(it,.72,1.62)))}}}}else if(vt<.72){const rt=vt>.56,it=Math.round(120*j);for(let At=0;At<it;At++){const Wt=P()*Math.PI*2,Qt=Math.sqrt(P())*Math.min(.32,me*.4),d0=z.x+Math.cos(Wt)*Qt,R0=z.z+Math.sin(Wt)*Qt,eo=M(P,.5,.9)*(1-Qt*.8),H0=new He(M(P,.12,.2),M(P,.2,.28),M(P,.12,.18));st(S,d0,pe+.1,R0,M(P,-.35,.35)+(Qt>.2?.2:0),P()*6.3,M(P,-.3,.3),eo,H0),rt&&P()<.45&&st(h,d0+M(P,-.03,.03),pe+.1+eo*.95,R0+M(P,-.03,.03),P()*6,P()*6,P()*6,.022,new He(M(P,.32,.42),M(P,.2,.26),M(P,.62,.78)))}}else{for(let it=0;it<16;it++){const At=it/16*Math.PI*2+P()*.3,Wt=it<5?M(P,.15,.4):M(P,.6,1.15),Qt=new He(M(P,.17,.22),M(P,.26,.32),M(P,.22,.27));st(d,z.x,pe+.16,z.z,-Wt,At,0,M(P,.75,1),Qt)}U.push({x:z.x,z:z.z,r:.3})}}const Ne=Math.round(M(P,2,6)*j);for(let Ve=0;Ve<Ne;Ve++){const vt=me/2+.16+Math.pow(P(),2)*.4,rt=M(P,-.35,.35),it=z.x-z.nx*vt+Ae*rt,At=z.z-z.nz*vt+Ge*rt;P()<.7?st(g,it,pe+.004,At,-Math.PI/2+M(P,-.2,.2),P()*6.3,0,M(P,.025,.04),ao(P)):st(v,it,pe+.006,At,-Math.PI/2+M(P,-.25,.25),P()*6.3,0,M(P,.05,.08),new He(M(P,.45,.6),M(P,.3,.4),M(P,.12,.18)))}}if(ye<.2){const pe=.75+.35*Be(re*13)(),Ae=new zo(.62,pe,Math.min(me,.95)*.9);Ae.lookAt(new V(z.nx,0,z.nz)),Ae.translate(z.x,pe/2,z.z),w.push(Ae);const Ge=340;for(let Ne=0;Ne<Ge*j;Ne++){const Ve=n(),vt=M(n,-.3,.3),rt=Math.min(me,.95)*.45,it=Ve<.35?M(n,-rt,rt):(Ve<.7?-1:1)*(rt-.002),At=z.x-z.nz*vt+z.nx*it,Wt=z.z+z.nx*vt+z.nz*it,Qt=Ve<.35?pe-.002:M(n,.05,pe);st(u,At,Qt,Wt,M(n,-1.5,1.5),n()*6.3,M(n,-1,1),.065*M(n,.8,1.2),kt(n,1))}}else if(ye<.62){if(y%2===0){const pe=Math.min(.55,me*.55),Ae=ye<.52;ie(z.x,pe*.95,z.z,pe,160,0,l,.07,Ae?{col:()=>new He(M(n,.3,.4),M(n,.45,.55),M(n,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new He(.75,M(n,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(ye<.8){if(y%2===0){const pe=Math.round(16*j);for(let Ae=0;Ae<pe;Ae++){const Ge=n()*Math.PI*2,Ne=M(n,.3,1.1);st(c,z.x+M(n,-.2,.2),M(n,.05,.3),z.z+M(n,-.2,.2),-Ne,Ge,0,M(n,.22,.38),kt(n,0))}}}else if(ye<.88&&y%6===0&&me>.6){for(let pe=0;pe<3;pe++){const Ae=pe/3*Math.PI*2+n(),Ge=M(n,.38,.5);ie(z.x+Math.cos(Ae)*.22,Ge*.95+M(n,0,.25),z.z+Math.sin(Ae)*.22,Ge,200,0,l,.075,{col:()=>new He(.9,.86,.78),frac:.05,sc:h,size:.02})}U.push({x:z.x,z:z.z,r:.35})}else ie(z.x,.18,z.z,.3,90,0,l,.07);if(K){const[pe,Ae]=H(ft,-1.88,-.6),Ge=.63,Ne=new x0().makeScale(Ge,Ge,Ge).setPosition(pe-Ge*z.x,.025,Ae-Ge*z.z);for(const Ve of[...w.slice(we),...b.slice(he)])Ve.applyMatrix4(Ne);for(const Ve of[...l.mats.slice(Q),...h.mats.slice(ke)])Ve.premultiply(Ne)}le==null||le()}const I=(y,z=x)=>{const q=new Is(y.map(([J,ve,le])=>{const[K,Q]=H(Le,J,ve);return new V(K,le,Q)})),C=q.getLength(),D=y.length*3,L=10,G=new qs(q,D,1,L),F=G.getAttribute("position"),Y=G.getAttribute("normal"),O=new V;for(let J=0;J<=D;J++){const ve=J/D;q.getPointAt(ve,O);const le=q.getUtoTmapping(ve,ve*C)*(y.length-1),K=Math.min(y.length-2,Math.floor(le)),Q=Ct.lerp(y[K][3],y[K+1][3],le-K);for(let ke=0;ke<=L;ke++){const we=J*(L+1)+ke,he=Q*(1+.075*Math.sin(6*Math.PI*ke/L+3*ve));F.setXYZ(we,O.x+he*Y.getX(we),O.y+he*Y.getY(we),O.z+he*Y.getZ(we))}}return z.push(G),q},Z=[],se=y=>I(y.map(([z,q,C,D])=>{const[L,G]=tt(Le,mt+z,Yt+q);return[L,G,C,D]}),Z);se([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022]]);const oe=Be(23422540);for(let y=0;y<7;y++){const z=y*2.4,q=Math.sin(z),C=Math.cos(z);y<3&&se([[0,.006,.228,.028],[q*.075,C*.075,.119,.026],[q*.125,C*.125,.067,.009]]);const D=M(oe,1.42,1.68);se([[.014,.01,1.01+y*.018,.033],[q*.148,C*.148,1.18+y*.024,.021],[q*.32,C*.32,D,.008]])}const ge=new go(1,5),te=ge.getAttribute("position");for(let y=0;y<te.count;y++){const z=te.getX(y),q=te.getY(y),C=te.getZ(y),D=.475+.024*Math.sin(10*z+4*C)+.017*Math.cos(13*C-7*q)+.03*q;te.setXYZ(y,mt+z*D,1.71+q*D*.91,Yt+C*D)}w.push(ge);const ne=new V,Me=new V;for(let y=0;y<Math.round(650*j);y++){const z=3*Math.floor(oe()*te.count/3);ne.fromBufferAttribute(te,z).lerp(Me.fromBufferAttribute(te,z+1),oe()),ne.lerp(Me.fromBufferAttribute(te,z+2),1-Math.sqrt(oe()));const q=Math.atan2(ne.x-mt,ne.z-Yt),C=Math.acos(Ct.clamp((ne.y-1.71)/.48,-1,1)),D=ne.clone().add(new V(ne.x-mt,ne.y-1.71,ne.z-Yt).normalize().multiplyScalar(M(oe,.044,.103)));_(ne.x,ne.y,ne.z,D.x,D.y,D.z,.005,.002,Z);for(let L=0;L<4;L++){Me.lerpVectors(ne,D,(L+1)/4);const G=kt(oe,2).multiplyScalar(M(oe,.61,1.44));G.r*=1.38,st(l,Me.x,Me.y,Me.z,C+M(oe,-.85,.85),q+M(oe,-1.1,1.1),oe()*6.28,M(oe,.056,.091),G)}}const Se=Be(2538);for(let y=0;y<22;y++){const z=2.45-y*.228,[q,C]=H(Le,-2.49+.01*z,z),D=M(Se,.275,.33);_(q,0,C,q,D,C,.022,.012,x),ie(q,D,C,.166,91,1,u,.061,void 0,Se);const[L,G]=H(Le,-3.18+.01*z,z);_(L,0,G,L,.145,G,.014,.007,x),ie(L,M(Se,.135,.235),G,.17,48,1,l,.081,void 0,Se)}const Pe=Be(22032),[qe,W]=H(Le,-2.96,.36);for(let y=0;y<8;y++){const z=M(Pe,-3.05,-2.82),q=.045+y*.084,[C,D]=H(Le,z,q),L=M(Pe,.68,.85)-.28*Math.abs(q-.38);_(qe,0,W,C,L,D,.017,.006,x);for(let G=0;G<3;G++){const F=.33+G*.23,[Y,O]=H(Le,z+M(Pe,-.055,.078),q+M(Pe,-.045,.045)),J=L*F+.105;_(qe+(C-qe)*F,L*F,W+(D-W)*F,Y,J,O,.006,.002,x),ie(Y,J,O,M(Pe,.112,.156),52,G===2?2:1,l,.084,void 0,Se)}}{((C,D,L,G,F)=>{for(let Y=0;Y<F*j;Y++){const O=P()*D,ve=(P()<.5?-1:1)*(L-.03-Math.pow(P(),3)*.4),le=C.ox+C.ax*O+C.cx*ve,K=C.oz+C.az*O+C.cz*ve;P()<.62?st(g,le,G+.006,K,-Math.PI/2+M(P,-.45,.45),P()*6.3,M(P,-.3,.3),M(P,.04,.065),ao(P).multiplyScalar(M(P,.85,1.25))):st(v,le,G+.012,K,-Math.PI/2+M(P,-.6,.6),P()*6.3,M(P,-.6,.6),M(P,.07,.11),new He(M(P,.42,.58),M(P,.28,.38),M(P,.1,.16)))}})(t0,y0,_t,wt,64);const z=Be(60613);((C,D,L,G,F,Y)=>{for(let O=0;O<Y;O++){const J=M(z,D,L),le=(O%2===0?-1:1)*(G-M(z,.28,.8)),K=Math.round(M(z,7,15));for(let Q=0;Q<K;Q++){const ke=Math.pow(z(),.7)*M(z,.16,.32),we=z()*Math.PI*2,he=J+Math.cos(we)*ke*1.6,de=Math.max(-G+.22,Math.min(G-.22,le+Math.sin(we)*ke)),re=C.ox+C.ax*he+C.cx*de,ye=C.oz+C.az*he+C.cz*de;if(z()<.72)st(g,re,F+.006+Q*4e-4,ye,-Math.PI/2+M(z,-.3,.3),z()*6.3,M(z,-.25,.25),M(z,.075,.11),ao(z).multiplyScalar(M(z,1,1.3)));else{const pe=z()<.5?new He(M(z,.5,.62),M(z,.33,.42),M(z,.1,.15)):new He(M(z,.32,.42),M(z,.2,.26),M(z,.08,.12));st(v,re,F+.02,ye,-Math.PI/2+M(z,-.7,.7),z()*6.3,M(z,-.9,.9),M(z,.11,.16),pe)}}}})(t0,1,y0-.3,_t,wt,3)}for(const y of t.climbers){const z=y.q[0]-y.p[0],q=y.q[1]-y.p[1],C=Math.hypot(z,q);if(C<1)continue;const D=z/C,L=q/C,[G,F]=Q0(...y.p),Y=G>29&&G<29.6&&F<-1.7&&F>-2.1,O=G>8&&G<26.1&&Math.abs(F)<2.3||Y?Jt():void 0,[J,ve]=tt(Le,...y.p),le=Math.hypot(J+3.384,ve-2.459)<.05&&Math.abs(C-17.1)<.05&&Math.abs(y.top-1.95)<.01,[K,Q]=tt(g0,...y.p),ke=Math.abs(K-1.205)<.02&&Math.abs(Q+1.261)<.02,we=Math.max(1,Math.floor(C/3.2));for(let he=0;he<we;he++){if(n()>.8&&y.base===void 0)continue;const de=(he+.5)*(C/we)+(y.base===void 0?M(n,-.6,.6):0),re=y.base===void 0?M(n,1.4,2.6):C,ye=y.p[0]+D*(y.stemAt??de)+y.n[0]*.12,me=y.p[1]+L*(y.stemAt??de)+y.n[1]*.12;if(a(ye,me,.05))continue;const pe=le&&he===0?Jt():void 0,Ae=0;_(ye-y.n[0]*.06,Ae,me-y.n[1]*.06,ye-y.n[0]*.04,y.top*.7,me-y.n[1]*.04,.045,.028);for(let Ne=0;Ne<2;Ne++){const Ve=M(n,-.5,.5);n(),_(ye-y.n[0]*.04,y.top*.45,me-y.n[1]*.04,ye+D*Ve-y.n[0]*.03,y.top-M(n,.3,.6),me+L*Ve-y.n[1]*.03,.018,.01)}const Ge=Math.round(re*62*j);for(let Ne=0;Ne<Ge;Ne++){const Ve=M(n,-.5,.5)*re,vt=Math.pow(n(),.7),rt=y.top+.2-vt*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(Ve*1.4));if(rt<.25)continue;const it=.08+M(n,0,.3)*(1-vt*.6)+(rt>y.top-.25?M(n,-.35,.05):0),At=M(n,.14,.26),Wt=n(),Qt=Math.round(M(n,14,26)),d0=ao(n);Wt<.25&&d0.setRGB(M(n,.42,.55),M(n,.01,.03),M(n,.08,.14));for(let R0=0;R0<Qt+14;R0++){const eo=M(n,-1,1)*At,H0=M(n,-1,.6)*At,Ws=M(n,-.4,1)*At,uo=y.p[0]+D*(de+Ve+eo)+y.n[0]*(it+Ws),To=rt+H0,Oo=y.p[1]+L*(de+Ve+eo)+y.n[1]*(it+Ws);if(To<.15||a(uo,Oo,-.05)&&To<2)continue;const Sn=ke&&tt(g0,uo,Oo)[0]<1.99?wo([l.mats,l.cols,i.mats,i.cols]):void 0;if(R0<Qt){const _1=d0.clone().multiplyScalar(M(n,.8,1.15));st(i,uo,To,Oo,n()*6,n()*6,n()*6,M(n,.045,.07),_1)}else st(l,uo,To,Oo,n()*6,n()*6,n()*6,M(n,.08,.12),kt(n,1));Sn==null||Sn()}}for(const Ne of[1.2,2,2.8]){if(y.base!==void 0||Ne>y.top-.15||Ne<Ae+.3)continue;const Ve=y.p[0]+D*de+y.n[0]*.035,vt=y.p[1]+L*de+y.n[1]*.035;A.obox(Ve,vt,D,L,re+.4,.008,Ne-.004,Ne+.004)}pe==null||pe(),B.push({x:ye,z:me,kind:"cicada"})}if(le){const he=Be(2203),de=Be(22033),re=(ye,me,pe=!1)=>{const Ae=I(ye.map(([Ge,Ne],Ve)=>{const[vt,rt]=tt(Le,y.p[0]+D*Ge+y.n[0]*.094,y.p[1]+L*Ge+y.n[1]*.094);return[vt,rt,Ne,me*.77**Ve]}));for(let Ge=1;Ge<ye.length;Ge++)if(!(ye[Ge][1]<.9))for(let Ne=0;Ne<4;Ne++){const Ve=Ae.getPoint((Ge-1+(Ne+.85)/4)/(ye.length-1)),vt=(Ne%2?-1:1)*M(de,.065,.19),rt=M(de,.032,.125),it=Ve.clone().add(new V(D*vt+y.n[0]*rt,M(de,-.14,.09),L*vt+y.n[1]*rt));_(Ve.x,Ve.y,Ve.z,it.x,it.y,it.z,.004,.0015,x);for(let At=0;At<Math.round(17*j);At++){const{x:Wt,y:Qt,z:d0}=Ve.clone().lerp(it,he());pe&&At%5===0&&st(i,Wt,Qt,d0,he()*6,he()*6,he()*6,.063,ao(he)),st(l,Wt,Qt,d0,M(he,.2,2.9),he()*6.28,he()*6.28,M(he,.082,.153),kt(he,1).multiplyScalar(M(he,.4,.95)))}}};re([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),re([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),re([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),re([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),re([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),re([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),re([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),re([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),re([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),re([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),re([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}O==null||O()}const N=(y,z,q,C,D)=>{if(a(y,z,.3))return;const L=Be(Math.round(y*1009+z*1709)),G=Be(Math.round(z*1777+y*379)),F=new V(y+M(L,-.14,.14),q*.49,z+M(L,-.14,.14));_(y,0,z,F.x,F.y,F.z,.16,.11);const Y=D?6:5;for(let O=0;O<=Y;O++){const J=O*2*Math.PI/Y+M(L,-.25,.25),ve=O===Y?0:C*M(L,.36,.52),le=new V(y+Math.cos(J)*ve,q*(O===Y?.87:M(L,.65,.78)),z+Math.sin(J)*ve);_(F.x,F.y,F.z,le.x,le.y,le.z,.084,.043);for(let K=0;K<6;K++){const Q=J+K*2.4,ke=C*M(L,.11,.27),we=le.clone().add(new V(ke*Math.cos(Q),C*M(L,-.025,.21),ke*Math.sin(Q)));_(le.x,le.y,le.z,we.x,we.y,we.z,.034,.012);const he=C*M(L,.14,.21);fe(we.x,we.y,we.z,he*.82,.84);for(let de=0;de<18;de++){const re=de*2.4+Q,ye=(de+.5)/9-1,me=Math.sqrt(1-ye*ye),pe=new V(Math.cos(re)*me,ye*.84,Math.sin(re)*me).multiplyScalar(he),Ae=we.clone().addScaledVector(pe,.53),Ge=we.clone().add(pe);_(we.x,we.y,we.z,Ge.x,Ge.y,Ge.z,.011,.004);for(let Ne=0;Ne<Math.ceil(6+6*j);Ne++){const Ve=Ge.clone().lerp(Ae,G()*.42);st(l,Ve.x,Ve.y,Ve.z,M(G,.55,2.25),Math.PI/2-re+M(G,-1.35,1.35),M(G,-.75,.75),M(G,.1,.18),kt(G,K%3===0?2:0))}}}}U.push({x:y,z,r:.3}),B.push({x:y,z,kind:"cicada"})},ue=(y,z,q)=>{const C=y+M(n,-.4,.4),D=z+M(n,-.4,.4);_(y,0,z,C,q,D,.26,.2,E),_(C,q-.6,D,C,q+.15,D,.3,.34,E);const L=26;for(let G=0;G<L;G++){const F=G%3===0,Y=F?M(n,.35,.75):M(n,-.45,.1),O=G*2.399+n()*.25;st(p,C,q+(F?.12:0),D,Y,O,M(n,-.15,.15),(F?.75:1)*M(n,.9,1.15),kt(n,2))}U.push({x:y,z,r:.35})},Te=(y,z,q)=>{_(y,0,z,y,q*.3,z,.12,.1);const C=new q0(.06,.5,q-.7,10,6),D=C.getAttribute("position");for(let G=0;G<D.count;G++){const F=D.getY(G)/(q-.7)+.5,Y=Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(D.getZ(G),D.getX(G)),J=Y*(.9+.15*Math.sin(O*5+F*9));D.setXYZ(G,Math.cos(O)*J,D.getY(G),Math.sin(O)*J)}C.computeVertexNormals(),C.translate(y,.7+(q-.7)/2,z),w.push(C);const L=Math.round(1700*j);for(let G=0;G<L;G++){const F=n(),Y=.6+F*(q-.6),O=.55*Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,J=n()*Math.PI*2;st(u,y+Math.cos(J)*O,Y,z+Math.sin(J)*O,M(n,-1.2,0),J+Math.PI/2,M(n,-.5,.5),M(n,.13,.18),kt(n,1))}},[ce,Ie]=H(Le,-2.93,-.24);if(!a(ce,Ie,.3)){const y=Be(22031);I([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),I([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const z=Be(22034);for(const q of[-1,1]){const C=q<0?-.88:.36,D=q<0?2.24:2.56;for(let L=0;L<5;L++){const G=M(y,-3.05,-2.42),F=q*(.32+L*.29),Y=M(y,2.71,3.16),O=I([[-2.86,C,D,.033],[(G-2.86)/2,C*.45+F*.55,D+(Y-D)*.37,.021],[G,F,Y,.008]]),[J,ve]=H(Le,G,F);ie(J,Y,ve,M(y,.26,.41),162,1,l,.155,void 0,z);const le=O.getPoint(.64),[K,Q]=H(Le,G+.115,F+q*.09),ke=Math.max(2.45,Y-.28);_(le.x,le.y,le.z,K,ke,Q,.014,.003,x),ie(K,ke,Q,M(y,.124,.195),59,1,l,.14,void 0,z)}}}N(-149.3,37,4.6,2.6,!0),N(-147.2,42.8,4.2,2.4,!0),N(-168.46,11.7,6,3.4,!1),N(-163,15.9,5.2,3,!1),N(-175.35,7,4.4,3,!0),N(-158.37,62.56,4,2.2,!0),N(-139,47,5,3,!1),N(-166.5,79.7,4.2,2.4,!0);const Ke=Jt();ue(-188.4,75.6,9),Ke();for(const[y,z,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])ue(y,z,q);for(const[y,z,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(y,z,q);const at=(y,z,q)=>{for(let D=0;D<34;D++){const L=D/34,G=.15+L*1.15,F=new He(M(n,.1,.14),M(n,.2,.25),M(n,.15,.19));st(d,y,.04,z,-G,D*2.399+n()*.2,0,q*(1.05-L*.45)*M(n,.9,1.1),F)}U.push({x:y,z,r:.35*q+.2})},be=(y,z,q=1)=>{for(let C=0;C<12;C++){const D=n()*6.3,L=M(n,.1,.6);_(y,0,z,y+Math.sin(D)*Math.sin(L)*.5*q,Math.cos(L)*.5*q,z+Math.cos(D)*Math.sin(L)*.5*q,.012*q,.01*q),st(d,y+Math.sin(D)*Math.sin(L)*.5*q,Math.cos(L)*.5*q,z+Math.cos(D)*Math.sin(L)*.5*q,-L-.2,D,M(n,-.3,.3),M(n,.5,.75)*q,kt(n,0))}for(let C=0;C<4;C++){const D=y+M(n,-.25,.25),L=M(n,.85,1.1)*q,G=z+M(n,-.25,.25);_(y,0,z,D,L,G,.009*q,.005*q),st(h,D,L,G,0,n()*6,1.4,.06,new He(.8,.28,.03))}U.push({x:y,z,r:.4})};ue(-169.9,11.6,5.4),ue(-169.7,28.4,4.3),be(-178.87,26.5,2.4),be(-178.15,26.19,2.1),be(-172.2,28.4),at(-178,28.1,.75),at(-183.1,12.5,.9),at(-169.4,12.2,.7);const xe=(y,z,q,C,D,L,G=0,F=0)=>{const Y=Math.hypot(q-y,C-z),O=(q-y)/Y,J=(C-z)/Y,ve=new zo(Y-G,D-.08,L-.1);if(F>0){const K=ve.getAttribute("position");for(let Q=0;Q<K.count;Q++)K.getX(Q)<0&&K.setX(Q,K.getX(Q)+F)}ve.rotateY(-Math.atan2(J,O)),ve.translate((y+q-G*O)/2,(D-.08)/2,(z+C-G*J)/2),w.push(ve);const le=Math.round(Y*L*260*j);for(let K=0;K<le;K++){const Q=M(n,0,Y-G),ke=n();let we=M(n,-.5,.5)*L,he=M(n,.05,D);ke<.4?he=D+M(n,-.04,.02):we=(ke<.7?-.5:.5)*L+M(n,-.03,.03);const de=Q<F?wo([u.mats,u.cols]):void 0;st(u,y+O*Q-J*we,he,z+J*Q+O*we,M(n,-1.5,1.5),n()*6.3,M(n,-1,1),.07*M(n,.8,1.2),kt(n,1)),de==null||de()}for(let K=.3;K<Y-G;K+=.6)U.push({x:y+O*K,z:z+J*K,r:L*.5+.05})};for(const[y,z,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const C=y<=.2?Jt(!0):void 0,D=y===3.1?4.75-y:0;xe(...H(Tt,y,1.23),...H(Tt,z,1.23),q,.59,0,D);for(let L=y+.28;L<z;L+=.47){const[G,F]=H(Tt,L,1.11),Y=L<y+D?Jt(!0):void 0;ie(G,q-.1,F,.24,95,0,l,.072,{col:()=>new He(.36,.45,.84),frac:.24,sc:h,size:.043}),Y==null||Y()}C==null||C()}{const y=Be(22862540),z=new zo(2,2,2,27,9,6).toNonIndexed(),q=z.getAttribute("position");for(let re=0;re<q.count;re++){const ye=q.getX(re),me=q.getY(re),pe=q.getZ(re),Ae=Ct.smoothstep(me,.35,1),Ge=1-Ct.smoothstep(ye,-1,-.74),Ne=1.63+1.49*ye+Ge*(.093*pe*pe+.06*Ae),Ve=Ct.smoothstep(Ne,2.02,3.1),vt=1.29-.15*Ge+.044*Math.sin(Ne*5+pe)+.024*Math.cos(13*Ne-pe)-.047*pe*pe,rt=Ct.lerp(vt,1.46,Ve),it=me===-1?-.01:.24+(rt-.24)*(.5+.5*me),At=Ct.clamp(.235+.2*Ne,.425,.835),Wt=1-Ct.smoothstep(it-At,.03,.35),Qt=1.284+pe*(.235-.042*Ae-.046*Ge)+.013*Math.sin(9*Ne+me),d0=Ct.lerp(Qt,1.23+.245*pe,Ve),R0=Ct.lerp(d0,.984+.009*Math.sin(13*Ne),Wt*Math.max(0,-pe)),[eo,H0]=H(Tt,Ne,R0);q.setXYZ(re,eo,it,H0)}z.computeVertexNormals(),w.push(z);const C=new V,D=new V,L=new V,G=new V,F=new V,Y=new V,O=new V,J=new x0,ve=new V,le=new V,K=Be(25402286),Q=Be(22862541),ke=new Ls(C,D,L);for(let re=0;re<q.count;re+=3){C.fromBufferAttribute(q,re),D.fromBufferAttribute(q,re+1),L.fromBufferAttribute(q,re+2),ke.getNormal(G);const ye=-G.x*Tt.cx-G.z*Tt.cz,me=-G.x*Tt.ax-G.z*Tt.az,pe=Math.max(.08,ye,me*1.52,G.y*.55),Ae=Math.floor(685*Math.sqrt(j)*ke.getArea()*pe+y());for(let Ge=0;Ge<Ae;Ge++){O.lerpVectors(C,D,y()).lerp(L,1-Math.sqrt(y()));const[Ne,Ve]=tt(Tt,O.x,O.z);if(O.y<Math.min(.87,Math.max(.45,.26+.2*Ne)))continue;Y.set(0,1,0),Math.abs(G.y)>.94&&Y.set(1,0,0),Y.cross(G).normalize().applyAxisAngle(G,K()*Math.PI);const vt=Ct.smoothstep(O.y,.58,1.37),rt=Ct.smoothstep(Ne,2.16,3.1),it=kt(K,K()<.26+.55*rt?2:1).multiplyScalar((M(K,.86,1.51)+.28*vt)*(1+.19*rt));it.r*=1+.32*rt,it.b*=1-.22*rt;for(const At of[-1,1]){F.copy(Y).multiplyScalar(At).addScaledVector(G,M(K,.27,.83)),F.y+=M(K,-.21,.16)+.25*vt,F.normalize(),ve.crossVectors(F,G).normalize().applyAxisAngle(F,M(K,-.62,.62)),J.makeBasis(ve,F,le.crossVectors(ve,F));const Wt=.89*(Ve-.921);J.scale(le.setScalar(Math.min(Wt,M(K,.049-.01*rt,.09-.025*rt)))).setPosition(O),u.add(J,it.clone().multiplyScalar(M(K,.79,1.18)))}if(O.y>1.01&&Ve<1.26&&Q()<.031){const At=new He(.35,.48,.91).multiplyScalar(M(Q,.81,1.13));for(let Wt=0;Wt<4;Wt++)st(h,O.x,O.y,O.z,Q()*6,Wt*2.4,Q()*6,M(Q,.024,.043),At)}}}const we=new zo(2,2,2,20,9,5).toNonIndexed(),he=we.getAttribute("position");for(let re=0;re<he.count;re++){const ye=he.getX(re),me=he.getY(re),pe=he.getZ(re),Ae=4.033+.941*ye,Ge=Ct.smoothstep(Ae,3.1,3.44),Ne=Ct.smoothstep(Ae,3.77,4.38),Ve=Ne*Math.sin(Math.PI*Ct.clamp((Ae-3.77)/1.31,0,1)),vt=pe*pe*Ct.smoothstep(me,.48,1),it=.588+(1.46+Ge*(.029+.019*Math.sin(Ae*9+pe)-.043*vt)+Ve*(.21-.109*vt+.016*Math.cos(21*Ae))-.588)*(.5+.5*me),At=Ct.smoothstep(it,.845,1.22),Qt=1.23+(.245+Ge*(.009*Math.sin(Ae*11+me)-.046*vt)+Ve*(.02-.08*me*me))*pe+Ge*(.042-.018*Ne)*(1-At),[d0,R0]=H(Tt,Ae,Qt);he.setXYZ(re,d0,it,R0)}we.computeVertexNormals(),w.push(we);const de=Be(22862544);for(let re=0;re<he.count;re+=3){ke.setFromAttributeAndIndices(he,re,re+1,re+2),ke.getNormal(G);const ye=-G.x*Tt.cx-G.z*Tt.cz,me=Math.max(0,ye,G.y*.36),pe=Math.floor(1990*Math.sqrt(j)*ke.getArea()*me+de());for(let Ae=0;Ae<pe;Ae++){O.lerpVectors(C,D,de()).lerp(L,1-Math.sqrt(de()));const[Ge,Ne]=tt(Tt,O.x,O.z);if(O.y<.865)continue;const Ve=Ct.smoothstep(Ge,3.82,4.49),vt=M(de,.042,.067)+Ve*M(de,.009,.032),rt=Math.min(vt,.88*(5.02-Ge),.88*(Ne-.922));if(rt<.029)continue;Y.set(0,1,0),Math.abs(G.y)>.94&&Y.set(1,0,0),Y.cross(G).normalize().applyAxisAngle(G,de()*6.28),F.copy(Y).addScaledVector(G,M(de,.36,1.12)),F.y+=M(de,-.17,.56),F.normalize(),ve.crossVectors(F,G).normalize().applyAxisAngle(F,M(de,-.58,.58)),J.makeBasis(ve,F,le.crossVectors(ve,F)),J.scale(le.setScalar(rt)).setPosition(O);const it=kt(de,de()<.81-.48*Ve?2:0);it.r*=1.32-.25*Ve,it.b*=.78+.39*Ve;const At=Ct.smoothstep(O.y,.84,1.51);u.add(J,it.multiplyScalar(M(de,.94,1.82)+At*.42))}}}for(const y of[-1,1]){const z=H(i0,-.3,y*1.6),q=H(i0,-3.7,y*1.6);xe(...z,...q,y>0?1.1:.74,.68)}xe(ut.x0+.6,ut.z1-.55,ut.x1-2.2,ut.z1-.55,.85,.7),xe(ut.x0+.5,ut.z0+.8,ut.x0+.5,ut.z1-2.6,.95,.7),xe(ut.x0+1.2,ut.z0+.5,ut.x1-3,ut.z0+.5,.8,.6);{const y=Math.round(9e3*j);for(let z=0;z<y;z++){const q=M(n,ut.x0+.9,ut.x1-.3),C=M(n,ut.z0+.9,ut.z1-1);if(Zn(q,C))continue;const D=new He(M(n,.05,.1),M(n,.12,.2),M(n,.025,.045));st(m,q,0,C,M(n,-.35,.35),n()*6.3,M(n,-.3,.3),M(n,.06,.11),D)}}for(const y of Sa.trees.slice(1)){const[z,q]=y.point;_(z,0,q,z,y.trunk+.54,q,.065,.04),ie(z,y.trunk+y.crownHeight/2,q,y.crown/2,960,1,l,.076),U.push({x:z,z:q,r:.15})}for(const y of So.cypresses)Te(y.at[0],y.at[1],y.height);for(const y of fs.planters){const z=y.id===So.lamp.bed?Jt(!0):void 0,q=(y.o[0]+y.o[1])/2;xe(...H(g0,y.s[0],q),...H(g0,y.s[1],q),y.planting.height,.34);for(let C=y.s[0]+.2;C<y.s[1];C+=.37){const[D,L]=H(g0,C,q),G=y.id==="elena-south-east-bed-mouth"&&C<1.8,F=M(Ft,1.14,1.38);ie(D,G?F-.075:F,L,G?.159:.245,126,0,l,.068,{col:()=>new He(.85,.15,.025),frac:.12,sc:h,size:.044})}z==null||z()}{const y=Be(23302358),z=Be(23302367),q=new zo(2,2,2,32,10,4).toNonIndexed(),C=q.getAttribute("position");for(let ye=0;ye<C.count;ye++){const me=C.getX(ye),pe=C.getY(ye),Ae=C.getZ(ye),Ge=1-Ct.smoothstep(me,-1,-.72),Ne=Ct.smoothstep(pe,.38,1),Ve=3.51+1.64*me+Ge*.07*Ae*Ae-.035*(1-Ge)*Ne,rt=.097+(1.28-.94*Ge+.042*Math.cos(6*Ve+Ae)+.026*Math.sin(15*Ve)-.042*Ae*Ae-.097)*(.5+.5*pe),it=Ct.smoothstep(rt,.16,.39),At=.012*Math.sin(11*Ve+5*pe),Wt=-1.125+.072*Ae+it*(.041-.014*Ne+At+Ae*(.047-.021*Ne-.021*Ge)),[Qt,d0]=H(g0,Ve,Wt);C.setXYZ(ye,Qt,rt,d0)}q.computeVertexNormals(),w.push(q);const D=new Ls,L=new V,G=new V;for(let ye=0;ye<C.count;ye+=3){D.setFromAttributeAndIndices(C,ye,ye+1,ye+2),D.getNormal(L);const me=L.x*g0.cx+L.z*g0.cz,pe=Math.max(me,Math.abs(L.x*g0.ax+L.z*g0.az),L.y,0),Ae=Math.floor(D.getArea()*pe*2130*Math.sqrt(j)+y());for(let Ge=0;Ge<Ae;Ge++){G.lerpVectors(D.a,D.b,y()).lerp(D.c,1-Math.sqrt(y()));const[,Ne]=tt(g0,G.x,G.z),Ve=Math.min(M(y,.052,.085),.87*(Ne+1.222),.87*(G.y-.153));if(Ve<.036)continue;const vt=kt(y,y()<.24?2:0).multiplyScalar(M(y,.86,1.53)+.32*G.y);if(st(u,G.x,G.y,G.z,M(y,.34,2.57),y()*6.28,y()*6.28,Ve,vt),G.y>1.13&&me>.2&&z()<.012)for(let rt=0;rt<4;rt++)st(h,G.x,G.y,G.z,z()*6,rt*2.4,z()*6,.036,new He(.87,.081,.018))}}const F=Be(23302196),Y=So.lamp,O=d.geo.getAttribute("position");for(const[ye,me,pe]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ae=0;Ae<46;Ae++){const[Ge,Ne]=H(g0,ye+M(F,-.036,.036),me+M(F,-.018,.018)),Ve=M(F,.54,1.18)*pe;dn.set(-M(F,.16,1.08),2.4*Ae,M(F,-.3,.3),"YXZ"),as.compose(na.set(Ge,.104,Ne),Es.setFromEuler(dn),Ds.setScalar(Ve));let vt=!0;for(let rt=0;rt<O.count;rt++){G.fromBufferAttribute(O,rt).applyMatrix4(as);const[it,At]=tt(g0,G.x,G.z),Wt=.094*Ve*Math.abs(O.getY(rt));if(At-Wt<-1.239||At+Wt>-.856||Math.hypot(it-Y.s,At-Y.o)<.096+Wt||G.y-Wt<.168&&(it-Wt<.982||At-Wt<-1.218||At+Wt>-1.032)){vt=!1;break}}vt&&d.add(as,kt(F,2).multiplyScalar(M(F,.71,1.85)))}const J=(ye,me,pe)=>{const[Ae,Ge]=H(g0,ye,me);return new V(Ae,pe,Ge)},ve=Be(22872330),le=new V,K=(ye,me,pe,Ae)=>_(ye.x,ye.y,ye.z,me.x,me.y,me.z,pe,Ae),Q=[1.848,-1.073,1.288];let ke=J(1.88,-1.146,.096);for(const[ye,me,pe,Ae]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...Q,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Ge=J(ye,me,pe);K(ke,Ge,.015,.011),ke=Ge;for(let Ne=0;Ne<4;Ne++){const Ve=ye-Ae*(1-.45*Ne),vt=Ne===0?-.963:M(ve,-1.09,-.976),rt=J(Ve,vt,pe+M(ve,-.075,.156));K(Ge,rt,.007,.003);for(let it=0;it<Math.round(48*j);it++)le.lerpVectors(Ge,rt,ve()),st(l,le.x,le.y,le.z,ve()*3,2.4*it,ve()*6,M(ve,.038,.081),kt(ve).multiplyScalar(M(ve,.92,1.64)));if(Ne===0&&(pe<.4||pe>1.2))for(let it=0;it<9;it++)le.lerpVectors(Ge,rt,M(ve,.7,1)),st(h,le.x,le.y,le.z,2.4*it,ve()*6,ve()*6,M(ve,.023,.043),new He(.92,M(ve,.035,.14),.012))}}const we=Be(22872358),he=(ye,me,pe)=>{for(const[Ae,Ge,Ne]of me){const Ve=J(Ae,Ge,Ne);K(ye,Ve,pe,.76*pe),pe*=.76;const vt=Math.round(31*j*ye.distanceTo(Ve)/.17);for(let rt=0;rt<vt;rt++){const it=(rt+we())/vt;le.lerpVectors(ye,Ve,it);const At=kt(we,we()<.3?2:0).multiplyScalar(M(we,.79,1.53));st(l,le.x,le.y,le.z,M(we,.63,2.66),rt*2.4,we()*6,M(we,.038,.071),At)}ye=Ve}return ye},de=he(J(...Q),[[1.687,-1.226,1.372],[1.486,-1.307,1.318],[1.336,-1.38,1.272]],.008),re=he(de,[[1.183,-1.433,1.287],[1.058,-1.516,1.267]],.005);he(de,[[1.282,-1.576,1.286],[1.215,-1.634,1.187],[1.263,-1.628,1.064]],.004),he(re,[[.982,-1.607,1.215],[.955,-1.625,1.103]],.004),he(re,[[1.024,-1.428,1.359],[.917,-1.368,1.378]],.003)}for(const y of un){const[z,q,C,D]=y;for(let L=0;L<3800*j;L++){const G=n(),F=n(),Y=ke=>(1-F)*(z[ke]+(q[ke]-z[ke])*G)+F*(D[ke]+(C[ke]-D[ke])*G),O=Y(0),J=Y(1),ve=M(n,-.38,.38),le=n()*6.28,K=M(n,.035,.076),Q=kt(n,2);Math.hypot(O+154.68,J-61.42)<.445||st(m,O,.098,J,ve,le,0,K,Q)}}for(const y of[-1,1]){const[z,q]=H(Xt,-1.55,y*1.34);for(let L=0;L<24;L++)st(c,z,wt+.08,q,-M(Ft,.14,.83),L*2.4,0,M(Ft,.65,1.42),kt(Ft,0));const[C,D]=H(Xt,E0-1.65,y*.83);A.obox(C,D,1,0,.013,.013,2.82,3.46),ie(C,2.78,D,.36,325,1,l,.075);for(let L=0;L<6;L++){const G=L*2.39;for(let F=0;F<11;F++)st(l,C+Math.cos(G)*.22,2.73-F*.05,D+Math.sin(G)*.22,2.1,G+F,0,.135,kt(Ft,0))}}ue(-122.57,81.95,7.1),N(-138.07,82.45,4.3,2.2,!0),N(-142.07,86.45,5.7,3.4,!1),N(-139.07,98.45,5.5,2.6,!1);for(const[y,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])be(y,z,2.6);xe(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const z=y/32,q=-138.39+z*3.68,C=90.36+z*8.22;ie(q,M(Ft,1.27,1.48),C,M(Ft,.21,.32),90,1,l,.085,{col:()=>new He(.71,.024,.04),frac:.085,sc:h,size:.057})}xe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)ie(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,l,.08,{col:()=>new He(.71,.024,.04),frac:.09,sc:h,size:.055});xe(-135.95,83.3,-125,82.1,1.15,.65),xe(-124.9,82.1,-118.3,83.5,1.14,.69),xe(-118.2,86.22,-117.1,93.57,1.04,.85),xe(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])be(y,z,2.38);N(-112.4,84.9,5.7,3.3,!1),ue(-111.8,89.3,8.7),Te(-115.2,86.8,5.4);const De=Be(23612202);for(const y of[-1,1]){const z=(G,F,Y)=>{const[O,J]=H(Le,h0.a0+G,y*F);return[O,We+Y,J]},q=z(.58,1.18,0),C=z(.26,1.09,1.19),D=z(.205,.99,2.28);_(...q,...C,.031,.019),_(...C,...D,.019,.013);const L=y>0?6:3;for(let G=0;G<L;G++){const F=.24+.77*G/(L-1),Y=y>0&&(G===2||G===4||G===5),O=z(.095,F+.08,2.47+De()*.055),J=z(-.21,F,Y?2.74+De()*.26:2.45+De()*.12);_(...D,...O,.01,.007),_(...O,...J,.007,.004);const ve=z(-.25,F-.08,J[1]-We-.16);_(...J,...ve,.004,.002);for(const[le,K]of[[O,J],[J,ve]])for(let Q=0;Q<29*j;Q++){const ke=De(),we=le[0]+ke*(K[0]-le[0]),he=le[1]+ke*(K[1]-le[1]),de=le[2]+ke*(K[2]-le[2]);st(l,we,he,de,De()*3,Q*2.4,De()*6,M(De,.064,.125),kt(De,1).multiplyScalar(M(De,.78,1.68))),Y&&Q%4===0&&st(i,we,he,de,De()*6,De()*6,De()*6,.078,ao(De))}}}const Ee=Be(2361),je=(y,z,q=.065)=>{const[C,D]=H(Le,h0.a1-q,y);return[C,We+z,D]},Xe=je(-.74,.65),Ue=je(-.49,1.06);_(...je(-1.09,0,.2),...Xe,.026,.018),_(...Xe,...Ue,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const z=je(y*.78-.13,M(Ee,1.43,1.89)),q=je(y,M(Ee,1.94,2.24),.1);_(...Ue,...z,.008,.005),_(...z,...q,.005,.002);for(let C=0;C<42*j;C++){const D=Ee(),L=z[0]+D*(q[0]-z[0]),G=z[1]+D*(q[1]-z[1]),F=z[2]+D*(q[2]-z[2]);st(l,L,G,F,Ee()*3,C*2.4,Ee()*6,M(Ee,.055,.098),kt(Ee,1))}}const Je=(y,z,q,C,D,L,G)=>{const F=z<0||y<0,Y=F?.138:.385,O=Be(G),J=new go(1,3),ve=J.getAttribute("position"),le=we=>Math.sign(we)*Math.pow(Math.abs(we),F?.47:.86),K=Y+D*.42;for(let we=0;we<ve.count;we++){const he=ve.getX(we),de=ve.getY(we),re=ve.getZ(we),ye=Math.sin(8*he+4*de+12*re+G),me=z+C*le(re),[pe,Ae]=H(qt,-y+q*le(he)+.0101*me,me);ve.setXYZ(we,pe,K+D*le(de)*(.58+.045*ye),Ae)}J.computeVertexNormals(),w.push(J);const Q=new V,ke=new V;for(let we=0;we<L*j;we++){const he=3*Math.floor(O()*ve.count/3);if(Q.fromBufferAttribute(ve,he).lerp(ke.fromBufferAttribute(ve,he+1),O()),Q.lerp(ke.fromBufferAttribute(ve,he+2),1-Math.sqrt(O())),Q.y<(F?.198:Y+.004))continue;const de=Ct.smoothstep(Q.y,K,Y+D),re=kt(O,1).multiplyScalar(M(O,.65,1.28)+.46*de);F||re.multiplyScalar(.68),re.r*=1.18+.3*de,st(u,Q.x,Q.y,Q.z,M(O,.25,1.82),we*2.4,O()*6.28,M(O,.036,F?.063:.074),re)}};Je(1.128,-1.347,.162,.382,.235,2950,28001),Je(1.38,-1.128,.205,.161,.224,1820,28002),Je(1.17,1.27,.16,.22,.13,400,29671),Je(1.46,1.55,.21,.18,.16,460,29672),Je(1.23,1.91,.19,.22,.19,510,29673);for(const[y,[z,q,C,D]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Je(-1.15,z,C,q,D,610,21970+y);const Ze=Be(2197),Re=Be(2799),Oe=[],$e=(y,z,q)=>{const[C,D]=H(qt,y+.0101*z,z);return new V(C,q,D)},bt=(y,z,q)=>{_(y.x,y.y,y.z,z.x,z.y,z.z,q?.005:.009,.002,q?k:Oe);const C=new V,D=Math.round((q?16:24)*j);for(let L=0;L<D;L++){C.lerpVectors(y,z,.09+.91*(L+1)/D);const G=q?M(Re,.22,1.44):M(Re,1.32,2.68),F=q?M(Re,.031,.068):M(Re,.075,.148),Y=kt(Re,1).multiplyScalar(M(Re,.54,1.26));q?Y.multiply(new He(1.74,1.11,1.44)):Y.multiply(new He(1.48,1.23,1.06)),st(q?u:l,C.x,C.y,C.z,G,2.4*L,Re()*6.28,F,Y)}};for(let y=0;y<28;y++){const z=-1.53+y*.112,q=$e(1.15,z,.115),C=$e(M(Ze,1.1,1.19),z,M(Ze,.19,.28));_(q.x,q.y,q.z,C.x,C.y,C.z,.014,.009);for(let D=0;D<6;D++){const L=$e(M(Ze,1.01,1.3),z+M(Ze,-.096,.096),M(Ze,.34,.43)+.027*Math.cos(y*.45));bt(C,L,!0)}}const $t=y=>I(y.map(([z,q,C,D])=>{const L=$e(z,q,C),[G,F]=tt(Le,L.x,L.z);return[G,F,C,D]}),Oe),Bt=[$t([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),$t([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];$t([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),$t([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),$t([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),$t([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const s0=Be(21972799);for(const[y,z]of Bt.entries()){const q=y===0?11:31;for(let C=0;C<q;C++){const D=z.getPointAt((y===0?.59:.38)+(y===0?.41:.62)*C/(q-1)),[L,G]=tt(qt,D.x,D.z),F=$e(M(Ze,1.38,1.66),G+M(Ze,-.13,.13),D.y+M(Ze,-.33,.26));bt(D,F,!1);const Y=D.clone().lerp(F,.64);bt(Y,$e(L-.0101*G-.12,G+M(Ze,-.16,.16),F.y+.14),!1);const O=2+Math.floor(4*s0());for(let J=0;J<O;J++){const ve=D.clone().lerp(F,M(s0,.22,.98)),le=$e(M(s0,1.26,1.62),G+M(s0,-.12,.12),ve.y+M(s0,-.23,.09));bt(ve,le,!1)}}}{const y=nn.walls.find(K=>K.id===So.sign.wall),[z,q]=y.points,C=jt(z,[q[0]-z[0],q[1]-z[1]]),D=(K,Q,ke)=>{const[we,he]=H(C,K,-y.thickness/2-ke);return new V(we,Q,he)},L=Be(23422286),G=Be(22862342),F=(K,Q,ke,we,he)=>{_(K.x,K.y,K.z,Q.x,Q.y,Q.z,ke,we);const de=new V;for(let re=0;re<Math.round(he*j);re++){de.lerpVectors(K,Q,L());const ye=kt(L,1).multiplyScalar(M(L,.85,1.72));st(l,de.x,de.y,de.z,M(L,.44,2.62),re*2.4,M(L,-.8,.8),M(L,.041,.083),ye)}},Y=D(1.76,.064,.29),O=D(1.65,.52,.139),J=D(1.71,.93,.115),ve=D(1.44,1.34,.136);F(Y,O,.026,.019,8),F(O,J,.019,.014,16),F(J,ve,.014,.009,25);const le=[[ve,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ve,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[J,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[O,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[K,Q]of le){let ke=K;for(const[we,[he,de]]of Q.entries()){const re=D(he,de,M(L,.11,.195));F(ke,re,.009-.0014*we,.006-.001*we,we===0?19:10);const ye=D(he+.04,de+M(L,-.07,.054),M(L,.2,.26));F(re,ye,.003,.001,12);const me=de>1?5:3;for(let pe=0;pe<me;pe++){const Ae=ke.clone().lerp(re,(pe+.5)/me),[Ge]=tt(C,Ae.x,Ae.z),Ne=D(Ge+M(G,-.035,.075),Math.min(1.51,Ae.y+M(G,-.108,.072)),M(G,.206,.312));F(Ae,Ne,.003,.001,29)}ke=re}}for(let K=0;K<52;K++){const Q=D(M(L,1.42,1.95),.07,M(L,.255,.36)),ke=D(M(L,1.16,2.17),M(L,.24,.56),M(L,.15,.56));F(Q,ke,.007,.002,23)}}{const y=Be(228719);for(const[z,q]of[[-.756,.176],[-.851,.206],[-1.024,.189],[-1.149,.217],[-1.26,.18]])for(let C=0;C<9;C++){const[D,L]=H(ft,z+M(y,-.021,.021),M(y,-.974,-.935)),[G,F]=H(ft,z+M(y,-.046,.046),M(y,-.99,-.91)),Y=q+M(y,-.042,.017);_(D,0,L,G,Y,F,.0025,.001);const O=Math.round(10*Math.sqrt(j)),J=y()*6.28;for(let ve=0;ve<O;ve++){const le=.33+.67*(ve+1)/O,K=M(y,.038,.064);for(const Q of[0,Math.PI]){const ke=kt(y,2).multiplyScalar(.89+.69*le);st(l,D+(G-D)*le,Y*le,L+(F-L)*le,M(y,.48,1.54),J+Q+ve*1.46,M(y,-.45,.45),K*(1.23-.42*le),ke)}}}}{const y=Be(23582367),z=Be(21962245),q=(J,ve,le)=>{const[K,Q]=H(ft,J,ve);return new V(K,le,Q)},C=J=>{I(J.map(([Q,ke,we,he])=>{const[de,re]=tt(Le,...H(ft,Q,ke));return[de,re,we,he]}),Oe);const[ve,le,K]=J[J.length-1];return q(ve,le,K)},D=(J,ve,le,K)=>_(J.x,J.y,J.z,ve.x,ve.y,ve.z,le,K,Oe);C([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const L=C([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),G=C([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),F=C([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Y=[[L,-.862,.51,2.72],[L,-.96,.73,2.98],[L,-1.18,.64,3.18],[L,-1.29,.91,2.92],[L,-1.33,.37,3.14],[F,-1.13,1.09,3.22],[F,-1.39,.82,3.435],[F,-1.63,.51,3.43],[F,-1.71,1.1,3.16],[F,-1.89,.81,3.448],[G,-1.66,.56,2.81],[G,-1.93,.42,3.15],[G,-2.18,.59,3.01],[G,-2.12,.88,3.31],[G,-2.02,1.09,2.94],[G,-1.99,.56,2.76],[L,-1.21,.65,2.635],[F,-1.66,.69,3.2],[G,-1.99,.59,3.3]],O=new V;for(const[J,ve,le,K]of Y){const Q=q(ve,le,K);D(J,Q,M(y,.009,.015),.006);for(let ke=0;ke<12;ke++){const we=ke*2.4+M(y,-.44,.44),he=M(y,.072,.213),de=J.clone().lerp(Q,M(y,.26,.98)),re=K+M(y,-.12,.186),ye=Math.max(Math.min(re,de.y)<2.98?.444:.22,le+he*Math.cos(we)),me=q(ve+he*Math.sin(we),ye,re);D(de,me,.004,.002);const pe=Ct.smoothstep(re,2.68,3.49),Ae=Math.round(42*j);for(let Ge=0;Ge<Ae;Ge++){const Ne=Math.sqrt((Ge+z())/Ae);O.lerpVectors(de,me,Ne);const Ve=pe*Ne,vt=kt(z,z()<.39+.61*Ve?2:1).multiplyScalar(M(z,.73,1.48)+Ve*1.17);vt.r*=1.05+.51*Ve,st(l,O.x,O.y,O.z,M(z,.38,2.65)-.29*Ve,we+2.4*Ge,z()*6.28,M(z,.05,.091),vt)}}}}{const y=Be(21962287),z=Be(22872197),q=(le,K,Q)=>{const[ke,we]=H(ft,le,-Q);return new V(ke,K,we)},C=(le,K,Q,ke)=>_(le.x,le.y,le.z,K.x,K.y,K.z,Q,ke),D=q(1.13,.31,.34),L=q(1.19,1.39,.27),G=q(1.04,1.67,.236),F=q(.82,2.08,.268);C(D,L,.032,.022),C(L,G,.022,.016),C(G,F,.016,.011);const Y=[[F,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[F,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[G,[[.81,1.92],[.69,1.86],[.65,1.61]]],[L,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[F,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[F,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[G,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[le,K]of Y){let Q=le;for(const[ke,[we,he]]of K.entries()){const de=q(we,he,M(y,.295,.359));C(Q,de,.011-.0015*ke,.009-.0014*ke);const re=he>2.3?10:4;for(let ye=0;ye<re;ye++){const me=Q.clone().lerp(de,(ye+.5)/re),pe=q(we+M(y,-.018,.098),he+M(y,Math.abs(we)<.46?-.01:-.075,.132),M(y,.326,.459));C(me,pe,.004,.0018);const Ae=new V;for(let Ne=0;Ne<Math.round(9*j);Ne++)Ae.lerpVectors(me,pe,z()),st(l,Ae.x,Ae.y,Ae.z,M(z,.42,2.41),Ne*2.4,z()*6.28,M(z,.048,.103),kt(z,1));if(ye%4===0)continue;const Ge=ao(z);for(let Ne=0;Ne<Math.round(13*j);Ne++)Ae.lerpVectors(me,pe,M(z,.42,1)),st(i,Ae.x,Ae.y,Ae.z,z()*6,z()*6,z()*6,M(z,.027,.059),Ge.clone().multiplyScalar(M(z,.65,1.34)))}Q=de}}const O=Be(228741),J=Be(219641),ve=[[F,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[F,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[G,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[G,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[F,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[F,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[F,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[le,K]of ve){let Q=le;for(const[ke,we]of K){const he=q(ke,we,M(O,.355,.452));C(Q,he,Q===le?.016:.01,.007);for(let de=0;de<8;de++){const re=Q.clone().lerp(he,(de+.5)/8),[ye]=tt(ft,re.x,re.z),me=M(O,-.132,.205),pe=q(ye+M(O,-.094,.094),Math.max(Math.abs(ye)<.6?2.56:0,re.y+me),M(O,.367,.592));C(re,pe,.004,.0015);const Ae=new V;for(let Ge=0;Ge<Math.round(24*j);Ge++)Ae.lerpVectors(re,pe,J()),st(l,Ae.x,Ae.y,Ae.z,M(J,.32,2.7),Ge*2.4,J()*6,M(J,.046,.091),kt(J).multiplyScalar(M(J,.86,1.72)));if(O()<.17)for(let Ge=0;Ge<6;Ge++)Ae.lerpVectors(re,pe,M(J,.7,1)),st(i,Ae.x,Ae.y,Ae.z,J()*6,J()*6,J()*6,M(J,.026,.051),ao(J))}Q=he}}}{const y=Be(22872196),z=new go(1,7),q=z.getAttribute("position"),C=K=>Math.sign(K)*Math.pow(Math.abs(K),.58);for(let K=0;K<q.count;K++){const Q=q.getX(K),ke=q.getY(K),we=q.getZ(K),he=.014*Math.sin(13*Q+9*we+8*ke),de=C(ke),re=.068*Math.sin(5*Q+1.7*we)+.044*Math.cos(8*we-3*Q),ye=.86+.545*de+(.5+.5*de)*re,me=Ct.smoothstep(de,-.96,-.08),pe=Ct.smoothstep(ye,.427,.62),Ae=pe*Ct.smoothstep(Q,-.14,.75),Ge=1.145+.125*me+C(Q)*(.47+.111*me+he-.055*de*de)+Ae*(.269-.062*de+.026*Math.cos(8*we+4*ke)),Ne=-.56-.04*me+C(we)*(.291+.024*me+he-.052*de*de)-pe*(.042+.029*Math.max(0,-we))-.026*Ae,[Ve,vt]=H(ft,Ge,Ne);q.setXYZ(K,Ve,ye,vt)}z.computeVertexNormals(),w.push(z);const D=new V,L=new V,G=K=>{const Q=3*Math.floor(K()*q.count/3);D.fromBufferAttribute(q,Q).lerp(L.fromBufferAttribute(q,Q+1),K()),D.lerp(L.fromBufferAttribute(q,Q+2),1-Math.sqrt(K()))};for(let K=0;K<Math.round(4900*j);K++){if(G(y),D.y<.522)continue;const Q=Ct.smoothstep(D.y,.34,1.4),ke=kt(y,2).multiplyScalar(M(y,.75,1.46)+Q*.69);st(l,D.x,D.y,D.z,M(y,.12,2.36),K*2.4,y()*6.28,M(y,.052,.082),ke)}const F=Be(22872143);for(let K=0;K<38;K++){const Q=.783+.835*(K+F())/38,ke=.303*Ct.smoothstep(Q,1.4,1.61),[we,he]=H(ft,Q,M(F,-.909,-.849)),[de,re]=H(ft,Q+ke+M(F,-.07,.117),M(F,-.995,-.944)),ye=M(F,.524,.736),me=.471;_(we,.349,he,we,me,he,.006,.004),_(we,me,he,de,ye,re,.004,.002);for(let pe=0;pe<Math.round(37*j);pe++){const Ae=F(),Ge=kt(F,F()<.44?2:0).multiplyScalar(M(F,.82,1.51));st(u,we+Ae*(de-we),me+Ae*(ye-me),he+Ae*(re-he),M(F,.31,2.24),pe*2.4,F()*6,Math.min(.82*(me+Ae*(ye-me)-.425),M(F,.043,.079)),Ge)}}const Y=Be(21962286);for(let K=0;K<340;K++){G(Y);const[Q,ke]=tt(ft,D.x,D.z);if(D.y<.76||Q>.89||ke>-.51)continue;const[we,he]=H(ft,Math.max(.592,Q-M(Y,.08,.175)),ke-.066),de=D.y+M(Y,-.018,.131);_(D.x,D.y,D.z,we,de,he,.005,.002);for(let re=0;re<Math.round(15*j);re++){const ye=Y();st(u,D.x+(we-D.x)*ye,D.y+(de-D.y)*ye,D.z+(he-D.z)*ye,M(Y,.27,2.1),re*2.4,Y()*6,M(Y,.045,.073),kt(Y,2))}if(K%2)for(let re=0;re<5;re++)st(h,we,de,he,Y()*6,re*2.4,Y()*6,M(Y,.023,.045),new He(.48,.62,1))}const O=Be(21962327);for(let K=0;K<192;K++){G(O);const[Q,ke]=tt(ft,D.x,D.z);if(D.y<.55||ke>-.77&&D.y<1.25)continue;const[we,he]=H(ft,Q+M(O,-.024,.024),Math.max(-1.023,ke-(ke<-.77?.044:.016))),de=D.y+M(O,.012,.061);_(D.x,D.y,D.z,we,de,he,.004,.002);const re=3+Math.floor(O()*4);for(let ye=0;ye<re;ye++){const me=M(O,.68,1.25),pe=new He(.49*me,.63*me,.99*me);st(h,we,de,he,M(O,.15,2.45),ye*2.4+K,O()*6.28,M(O,.021,.044),pe)}}const J=Be(22872146),ve=new lr,le=new Ls;ve.direction.set(ft.cx,0,ft.cz);for(const[K,Q]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ke,we]=H(ft,K+M(J,-.036,.051),-1.12);ve.origin.set(ke,Q-.052,we);let he=1/0;for(let me=0;me<q.count;me+=3)le.setFromAttributeAndIndices(q,me,me+1,me+2),ve.intersectTriangle(le.a,le.b,le.c,!1,L)&&(he=Math.min(he,L.distanceTo(ve.origin)));if(!Number.isFinite(he))continue;ve.at(he,D);const[de,re]=H(ft,K,M(J,-1.026,-1.011));_(D.x,D.y,D.z,de,Q,re,.0038,.002);for(let me=0;me<8;me++){const pe=(me+J())*.096,Ae=kt(J,2).multiplyScalar(M(J,.83,1.38));st(u,D.x+pe*(de-D.x),D.y+pe*(Q-D.y),D.z+pe*(re-D.z),M(J,.33,2.18),me*2.4,J()*6,M(J,.029,.046),Ae)}const ye=4+Math.floor(4*J());for(let me=0;me<ye;me++){const pe=2.4*me,Ae=.025*Math.sqrt(me/ye),[Ge,Ne]=H(ft,K+Ae*Math.cos(pe),-1.036),Ve=Q+Ae*Math.sin(pe);_(de,Q,re,Ge,Ve,Ne,.0016,.001);const vt=M(J,.89,1.38);st(h,Ge,Ve,Ne,M(J,.69,1.84),M(J,-.43,1.44),pe,M(J,.016,.027),new He(.46*vt,.61*vt,1.04*vt))}}}{const y=ft,z=Be(21962287),q=new go(1,4),C=q.getAttribute("position"),D=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),.66);for(let Q=0;Q<C.count;Q++){const ke=C.getX(Q),we=C.getY(Q),he=C.getZ(Q),de=.018*Math.sin(7*ke+9*he+5*we),re=1-.24*Ct.smoothstep(we,-.36,.91),[ye,me]=H(y,-1-.035*we+D(ke)*(.251+de)*re,-.43+D(he)*(.134+de)*re);C.setXYZ(Q,ye,.815+D(we)*(.462+de)-.044*ke+.028*he,me)}q.computeVertexNormals(),w.push(q);const L=q.getAttribute("normal"),G=new V,F=new V,Y=new V,O=new V,J=new V,ve=new V,le=new x0,K=new Ls;for(let Q=0;Q<C.count;Q+=3){K.setFromAttributeAndIndices(C,Q,Q+1,Q+2),Y.fromBufferAttribute(L,Q);const ke=-Y.x*y.cx-Y.z*y.cz,we=.18+.82*Ct.smoothstep(ke,-.45,.68),he=Math.floor(K.getArea()*we*2950*Math.sqrt(j)+z());for(let de=0;de<he;de++){if(G.lerpVectors(K.a,K.b,z()).lerp(K.c,1-Math.sqrt(z())),G.y<.458)continue;O.set(0,1,0),Math.abs(Y.y)>.94&&O.set(1,0,0),O.cross(Y).normalize().applyAxisAngle(Y,z()*Math.PI);const re=Ct.smoothstep(G.y+M(z,-.108,.108),.68,1.32),ye=kt(z,2).multiplyScalar(M(z,1.02,1.83)+.84*re);ye.r*=1.24+.32*re,G.y>1.17&&z()<.1&&ye.setRGB(.68,.155,.041);for(const me of[-1,1])J.copy(O).multiplyScalar(me).addScaledVector(Y,M(z,.32,1.04)),J.y+=M(z,-.19,.26)+.83*re,J.normalize(),ve.crossVectors(J,Y).normalize().applyAxisAngle(J,M(z,-.52,.52)),le.makeBasis(ve,J,F.crossVectors(ve,J)),le.scale(F.setScalar(M(z,.036,.062+.007*re))).setPosition(G),u.add(le,ye.clone().multiplyScalar(M(z,.83,1.21)))}}}const ct=[l.build("leaves"),u.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),f.build("fan-palms"),p.build("feather-palms"),d.build("blades"),m.build("lawn-tufts"),g.build("fallen-petals"),v.build("dry-leaves"),S.build("herbs"),Nt.build("elena-straps")];if(A.vertexCount){const y=new dt(A.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of ct)y&&r.add(y);const xt=(y,z,q)=>{if(!y.length)return;const C=$o(y),D=new dt(C,z);D.castShadow=!0,D.receiveShadow=!0,D.name=q,r.add(D)};return xt(k,e.bark,"trunks"),x.length&&xt(x,hn(new He(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Oe.push(...Z),xt(Oe,hn(new He(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),xt(E,e.palmBark,"palm-trunks"),xt(T,e.foliageCore,"hedge-cores"),xt(w,e.foliageCore,"foliage-cores"),xt(b,e.soilMound,"soil-mounds"),{group:r,obstacles:U,emitters:B}}function $o(e){const t=[],o=[],a=[],s=[];for(const n of e){const l=(n.index,n),u=t.length/3,c=l.getAttribute("position"),i=l.getAttribute("normal"),h=l.getAttribute("uv");for(let f=0;f<c.count;f++)t.push(c.getX(f),c.getY(f),c.getZ(f)),i?o.push(i.getX(f),i.getY(f),i.getZ(f)):o.push(0,1,0),h?a.push(h.getX(f),h.getY(f)):a.push(0,0);if(l.index)for(let f=0;f<l.index.count;f++)s.push(l.index.getX(f)+u);else for(let f=0;f<c.count;f++)s.push(u+f);n.dispose()}const r=new $0;return r.setAttribute("position",new Ht(t,3)),r.setAttribute("normal",new Ht(o,3)),r.setAttribute("uv",new Ht(a,2)),r.setIndex(t.length/3>65535?new e1(s,1):new t1(s,1)),r.computeBoundingSphere(),r}let p0=[],es=[];function U0(e,t,o,a,s=28){const r=new s1(e.map(([n,l])=>new a0(n,l)),s);return r.translate(t,o,a),r}function aa(e,t,o=0){for(const a of F0)if(Do(a,e,t).d<=a.hw+o)return!0;for(const a of b0)if(k0(a,e,t,o))return!0;return e>ut.x0-o&&e<ut.x1+o&&t>ut.z0-o&&t<ut.z1+o}function Hc(){const e=[];for(const o of F0)for(const a of ji(o,o.front))e.push([S0(a)]);e.push([S0(Vt(Le,-2.6,P0+.01,-Qe-.3,Qe+.3))]);for(const{side:o,bays:a}of ds)for(const s of a)e.push([S0(Vt(Le,s-Ho/2-.04,s+Ho/2+.04,o*(Qe+.25),o*(Qe+Cs+.12)))]);e.push([S0(Vt(Le,Zt.a0,Zt.a1,-Zt.hw,Zt.hw))]),e.push([S0(Vt(Le,h0.a0-.01,h0.a1+.3,-1.7-.32,h0.hw+.32))]),e.push([S0(Vt(t0,-1,y0+1.05,-_t-.3,_t+.3))]),e.push([S0([[ut.x0,ut.z0],[ut.x1,ut.z0],[ut.x1,ut.z1],[ut.x0,ut.z1]])]);for(const o of un)e.push([S0(o)]);e.push([S0(f1)]),e.push([S0(Vt(_s,-.4,4.55,-.6,.6))]),e.push([S0(Vt(Xt,-1.2,E0+1.3,-1.65,1.65))]);const t=[];for(let o=0;o<20;o++)t.push([-145.08+Math.cos(o/20*Math.PI*2)*3.2,52.69+Math.sin(o/20*Math.PI*2)*3.2]);return e.push([S0(t)]),e}function S0(e){const t=e.map(s=>[s[0],s[1]]),o=t[0],a=t[t.length-1];return(o[0]!==a[0]||o[1]!==a[1])&&t.push([o[0],o[1]]),t}function Ba(e,t,o){for(const a of e){if(!io(t,o,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)io(t,o,a[r])&&(s=!0);if(!s)return!0}return!1}function J0(e){return(t,o,a,s,r,n,l)=>{const u=(o+a)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*c,h=e.p[1]+e.d[1]*u+e.n[1]*c;t.obox(i,h,e.d[0],e.d[1],Math.abs(a-o),Math.abs(r-s),n,l)}}function Oc(e,t,o,a,s,r){const n=(p,d)=>[t.p[0]+t.d[0]*p+t.n[0]*d,t.p[1]+t.d[1]*p+t.n[1]*d],l=n(o,.02),u=n(a,.02),c=n(a,r),i=n(o,r),h=s-r*.38;e.awning.quad([l[0],s,l[1]],[i[0],h,i[1]],[c[0],h,c[1]],[u[0],s,u[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[c[0],h-.2,c[1]],[c[0],h,c[1]]);const f=J0(t);for(const p of[o+.05,a-.05])f(e.ironB,p-.01,p+.01,0,r,h-.02,h)}function Yc(e,t,o,a,s){const r=J0(t),n=s/2;ho(e,r,o,.85,a+.1,a+2.15),r(e.timberDark,o-n,o+n,0,.95,a-.12,a);for(const d of[o-n+.1,o,o+n-.1])r(e.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(e.timber,o-n,o+n,.88,.95,a+.95,a+1);for(let d=o-n+.04;d<=o+n-.03;d+=.12)r(e.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(e.timber,o+d*n-.035,o+d*n+.035,0,.95,a+.95,a+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,o+d*n-.009,o+d*n+.009,m-.009,m+.009,a,a+.95)}const l=(d,m)=>[t.p[0]+t.d[0]*d+t.n[0]*m,t.p[1]+t.d[1]*d+t.n[1]*m],u=a+2.55,c=l(o-n-.15,0),i=l(o+n+.15,0),h=l(o+n+.15,1.15),f=l(o-n-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([f[0],u-.42,f[1]],[h[0],u-.42,h[1]],[i[0],u,i[1]],[c[0],u,c[1]],[0,0],[s+.3,0],[s+.3,p],[0,p]),e.soffit.quad([c[0],u-.05,c[1]],[i[0],u-.05,i[1]],[h[0],u-.46,h[1]],[f[0],u-.46,f[1]]),r(e.terra,o-n-.15,o+n+.15,1.08,1.15,u-.5,u-.42);for(const d of[-1,1])r(e.timberDark,o+d*(n+.05)-.05,o+d*(n+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,o+d*(n+.05)-.04,o+d*(n+.05)+.04,0,.08,u-1.1,u-.42)}function Xc(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const o=new gn(e);return o.colorSpace=ua,o.anisotropy=4,gt({key:"elena-lion",physical:!0,params:{map:o},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Un(e,t,o,a,s=e.pane){const r=a-.51,[n,l]=H(t,o,0);for(const u of[-.077,.077])for(const c of[-.077,.077])ot(e.ironB,t,o+u-.006,o+u+.006,c-.006,c+.006,r,r+.245);if(t===Le){p0.push(U0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,l));for(const[h,f]of[[.252,.132],[.28,.084],[.345,.019]])p0.push(new jo(f,.004,6,24).rotateX(Math.PI/2).translate(n,r+h,l));const u=Vt(t,o-.074,o+.074,-.074,.074);for(let h=0;h<u.length;h++){const[f,p]=u[h],[d,m]=u[(h+1)%u.length];s.quad([f,r,p],[d,r,m],[d,r+.244,m],[f,r+.244,p])}e.ironB.horizontal(Vt(t,o-.083,o+.083,-.083,.083),r+.244,!1);let c=Vt(t,o-.09,o+.09,-.09,.09),i=r-.012;for(const[h,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=Vt(t,o-h,o+h,-h,h);for(let d=0;d<4;++d){const m=(d+1)%4;e.ironB.quad([c[d][0],i,c[d][1]],[c[m][0],i,c[m][1]],[p[m][0],r-f,p[m][1]],[p[d][0],r-f,p[d][1]])}c=p,i=r-f}e.ironB.horizontal(c,i,!1)}else ot(e.pane,t,o-.074,o+.074,-.074,.074,r,r+.245);ot(e.ironB,t,o-.09,o+.09,-.09,.09,r-.012,r+.01),p0.push(U0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,l)),t===Le?p0.push(U0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,l)):p0.push(U0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,l))}function Ha(e,t,o,a,s,r,n,l){const u=[t.d[0]*Math.cos(n)*l+t.n[0]*Math.sin(n),t.d[1]*Math.cos(n)*l+t.n[1]*Math.sin(n)],c=t.p[0]+t.d[0]*o+t.n[0]*.03,i=t.p[1]+t.d[1]*o+t.n[1]*.03,h=c+u[0]*(a/2),f=i+u[1]*(a/2),p=[u[0]*l,u[1]*l];e.timber.obox(h,f,p[0],p[1],a,.035,s,s+.06),e.timber.obox(h,f,p[0],p[1],a,.035,r-.06,r);for(const d of[-1,1])e.timber.obox(h+u[0]*d*(a/2-.025),f+u[1]*d*(a/2-.025),p[0],p[1],.05,.035,s,r);for(let d=s+.08;d<r-.08;d+=.055)e.timber.obox(h,f,p[0],p[1],a-.08,.026,d,d+.035)}function C0(e,t,o,a,s,r,n,l=e.timber){t(l,o,o+.05,n,n+.035,s,r),t(l,a-.05,a,n,n+.035,s,r),t(l,o,a,n,n+.035,s,s+.06),t(l,o,a,n,n+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)t(l,o+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function pn(e,t,o,a,s,r,n,l=!1){const u=a/2+.06,c=.016,i=l?-.005:.01;for(let h=o-u+.05;h<=o+u-.04;h+=.105)t(e.ironG,h-c/2,h+c/2,n-c,n,s-.02,r+.02);for(const h of[s+.05,(s+r)/2,r-.05])t(e.ironG,o-u,o+u,n-c*1.4,n+.004,h-.012,h+.012),t(e.ironG,o-u-.01,o-u+.01,i,n,h-.01,h+.01),t(e.ironG,o+u-.01,o+u+.01,i,n,h-.01,h+.01);if(l)for(const h of[o-u,o+u])t(e.ironG,h-.008,h+.008,n-c,n,s-.02,r+.02);else for(let h=s+.2;h<r-.1;h+=.3)t(e.ironG,o-u-.008,o-u+.008,.02,n,h-.008,h+.008),t(e.ironG,o+u-.008,o+u+.008,.02,n,h-.008,h+.008);t(e.painted,o-u-.08,o+u+.08,0,n+.07,r+.03,r+.1),t(e.painted,o-u-.04,o+u+.04,0,n+.04,r+.1,r+.15),t(e.terra,o-u-.05,o+u+.05,0,n+.05,s-.1,s-.03)}let sn=[];function C1(e,t,o,a){e({obox:(r,n,l,u,c,i,h)=>sn.push([r,n,h,a])},t-.01,t+.01,0,.002,o,o+.01)}function ho(e,t,o,a,s,r){const n=a/2;C1(t,o,s-.11,n+.08);const l=.17;t(e.glass,o-n,o+n,-.02,.006,s,r),t(e.painted,o-n-.12,o-n,0,l,s-.02,r+.12),t(e.painted,o+n,o+n+.12,0,l,s-.02,r+.12),t(e.painted,o-n-.12,o+n+.12,0,l,r,r+.12),t(e.painted,o-n-.17,o+n+.17,0,l-.03,r+.12,r+.17),t(e.timberDark,o-.02,o+.02,0,.02,s,r),t(e.timberDark,o-n,o+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),t(e.terra,o-n-.14,o+n+.14,0,l+.07,s-.06,s),t(e.painted,o-n-.1,o+n+.1,0,l-.02,s-.11,s-.06)}function Zc(e,t,o,a,s){const r=a/2,n=2.12,l=s()<.7?e.timber:e.timberDark;t(l,o-r,o+r,-.04,0,0,n);const u=a>1.15?2:1,c=a/u;for(let i=0;i<u;i++){const h=o-r+i*c;for(let f=0;f<3;f++){const p=.18+f*.64;t(l,h+.09,h+c-.09,0,.022,p,p+.52)}t(e.ironB,h+c*(i===0?.85:.15)-.015,h+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,o-r-.09,o-r,-.04,.1,0,n+.09),t(e.timberDark,o+r,o+r+.09,-.04,.1,0,n+.09),t(e.timberDark,o-r-.09,o+r+.09,-.04,.1,n,n+.09),t(e.painted,o-r-.24,o-r-.09,0,.2,0,n+.24),t(e.painted,o+r+.09,o+r+.24,0,.2,0,n+.24),t(e.painted,o-r-.24,o+r+.24,0,.2,n+.09,n+.24),t(e.terra,o-r-.05,o+r+.05,0,.34,0,.11),t(e.ceramic,o+r+.32,o+r+.54,0,.015,1.55,1.72),t(e.coir,o-r+.08,o+r-.08,.36,.86,0,.018),t(e.timberDark,o-r+.06,o+r-.06,.34,.36,0,.02),t(e.painted,o-r-.4,o-r-.32,0,.025,1.18,1.28),t(e.painted,o-r-.385,o-r-.335,0,.012,1.28,2.2),s()<.55&&(t(e.ironG,o+r+.3,o+r+.58,0,.1,1,1.32),C1(t,o+r+.44,1,.13),t(e.ironB,o+r+.34,o+r+.54,.1,.106,1.24,1.26))}function I1(e,t,o,a){t(e.painted,o-.13,o+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)t(e.ironB,o-.1,o+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ra(e,t,o,a){t(e.painted,o-.045,o+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)t(e.ironB,o-.06,o+.06,0,.05,s,s+.03);t(e.painted,o-.05,o+.12,.04,.16,0,.14),t(e.painted,o-.11,o+.11,0,.2,a-.22,a-.12),t(e.painted,o+.16,o+.42,0,.09,.55,.88)}function G1(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function Kc(e,t,o){const a=J0(t),s=(p,d,m=0)=>[t.p[0]+p*t.d[0]+m*t.n[0],d,t.p[1]+p*t.d[1]+m*t.n[1]],r=o?3.01:3.45,n=o?5.035:4.62,l=.1,u=-.17,c=o?.84:.76,i=o?.11:.98,h=i+c+(o?.3:.18),f=(p,d,m,w=m,b=t.H)=>{e.stucco.quadUV(s(d,w),s(p,m),s(p,b),s(d,b),[t.len-d,w],[t.len-p,m],[t.len-p,b],[t.len-d,b])};f(0,t.len,-.02,-.02,r),f(0,i,r),f(i+c,h,r),f(h+c,t.len,r);for(const p of[i,h]){const d=p+c;e.stucco.quad(s(p,r,u),s(p,r),s(p,n),s(p,n,u)),e.stucco.quad(s(d,r),s(d,r,u),s(d,n,u),s(d,n)),a(e.painted,p,d,u,.018,r-.036,r),e.painted.quad(s(p,r-.036),s(p,r-.036,.018),s(d,r-.036,.018),s(d,r-.036));const m=v=>n+4*l*v*(1-v);for(let v=0;v<12;v++){const S=p+c*v/12,P=p+c*(v+1)/12,A=m(v/12),k=m((v+1)/12);f(S,P,A,k),e.stucco.quad(s(S,A,u),s(S,A),s(P,k),s(P,k,u)),e.timberDark.quad(s(P,n-.04,u),s(S,n-.04,u),s(S,A,u),s(P,k,u))}e.glass.quad(s(d,r,u),s(p,r,u),s(p,n-.04,u),s(d,n-.04,u)),a(e.timberDark,p,d,u,-.08,n-.055,n-.024),e.timberDark.quad(s(p,n-.055,u),s(p,n-.055,-.08),s(d,n-.055,-.08),s(d,n-.055,u));for(const v of[p,d-.032])a(e.timberDark,v,v+.032,u,-.08,r,n-.055);const w=o?.385:.345,b=r+.014,g=n-.059;for(const v of[!1,!0]){const S=!o&&v&&p===i?80*Math.PI/180:0,P=Math.cos(S),A=Math.sin(S),k=v?d-.033-w*P:p+.033,x=-.073+w*A,E=(R,$,X)=>s(k+R*P+X*A,$,x-R*A+X*P),[T,,U]=E(0,0,0),B=J0({p:[T,U],d:[t.d[0]*P-t.n[0]*A,t.d[1]*P-t.n[1]*A],n:[t.n[0]*P+t.d[0]*A,t.n[1]*P+t.d[1]*A]}),j=v?d-.033:p+.033;for(const R of[b+.12,g-.17])a(e.ironB,j-.011,j+.011,-.092,-.052,R,R+.05);const _=.036,ae=(R,$,X,ee)=>{B(e.timber,R,$,-.019,.019,X,ee),e.timber.quad(E(R,X,-.019),E(R,X,.019),E($,X,.019),E($,X,-.019))};ae(0,_,b,g),ae(w-_,w,b,g);const fe=(b+g)/2,ie=o?21:11;for(const[R,$]of[[b,b+.05],[fe-.03,fe+.03],[g-.05,g]])ae(_,w-_,R,$);for(const R of[b+.05,fe+.03])for(let $=0;$<ie;$++){const X=R+.003+$*(o?.0425:.041),ee=_,_e=w-_;e.timber.quad(E(_e,X,.015),E(ee,X,.015),E(ee,X+.032,-.014),E(_e,X+.032,-.014)),e.timberDark.quad(E(ee,X,.015),E(_e,X,.015),E(_e,X+.026,-.014),E(ee,X+.026,-.014)),e.timberDark.quad(E(ee,X+.026,-.014),E(_e,X+.026,-.014),E(_e,X+.032,-.014),E(ee,X+.032,-.014))}}}}function Jc(e,t){const o=J0(t),a=(g,v,S)=>[t.p[0]+g*t.d[0]+S*t.n[0],v,t.p[1]+g*t.d[1]+S*t.n[1]],s=(g,v,S,P,A,k,x)=>{o(g,v,S,P,A,k,x),g.quad(a(v,k,P),a(v,k,A),a(S,k,A),a(S,k,P))},r=2.96,n=5.16,l=t.len-.095,u=g=>t.len-.126*g,c=(g,v,S)=>{const P=_=>[a(0,_,0),a(t.len,_,0),a(u(.945),_,.945),a(0,_,.945)],[A,k,x,E]=P(v),[T,U,B,j]=P(S);g.quad(A,E,x,k),g.quad(T,U,B,j),g.quad(x,E,j,B),g.quad(E,A,T,j),g.quad(k,x,B,U)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),s(e.timberDark,0,l,.77,.895,n,n+.105),s(e.painted,0,l,.79,.946,n+.105,n+.21),s(e.painted,0,l,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,l-.19];for(const g of i){s(e.timber,g-.05,g+.05,.78,.88,r,n-.068);for(const[v,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-S,g+S,.763,.895,n+v,n+Math.min(0,v+.025))}const h=(g,v)=>{s(e.timber,g,v,.803,.863,r+.845,r+.89),s(e.timber,g,v,.807,.859,r+.055,r+.09);const S=Math.ceil((v-g)/.115);for(let P=1;P<S;P++){const A=g+(v-g)*P/S;o(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let f=0;for(const g of i)h(f,g-.05),f=g+.05;h(f,l);const p=.99,d=t.H-.09,m=n+.21,w=g=>a(g*t.len/u(p),d-.085,0),b=g=>a(g,m-.085,p);e.soffit.quad(w(0),b(0),b(u(p)),w(u(p)));for(let g=0;g<17;g++){const v=u(p)/17,S=P=>.038*(1-Math.cos(P*Math.PI/3));for(let P=0;P<6;P++){const A=(g+P/6)*v,k=(g+(P+1)/6)*v,x=S(P),E=S(P+1),T=a(A*t.len/u(p),d+x,0),U=a(k*t.len/u(p),d+E,0),B=a(k,m+E,p),j=a(A,m+x,p);e.eaveClay.quad(T,U,B,j);const _=a(A,m+x-.032,p),ae=a(k,m+E-.032,p);e.eaveClay.quad(ae,_,j,B),e.painted.quad(b(k),b(A),_,ae),!g&&!P&&e.painted.quad(b(A),w(A),T,j),g===16&&P===5&&e.painted.quad(w(k),b(k),B,U)}}}function Qc(e,t,o){const a=J0(t),s=t.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,l=c1.some(({facade:c})=>[t.p,t.q].every(([i,h])=>c.some(([f,p])=>Math.hypot(i-f,h-p)<.001))),u=t.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),h=o(),f=h<.62&&o()<.55;if(!l&&h<.62?(ho(e,a,i,.8,1,2),f?(C0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),C0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(C0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),C0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!l&&h<.8&&(ho(e,a,i,.5,1.45,1.95),pn(e,a,i,.5,1.45,1.95,.1)),u&&o()<.85){const p=o()<.5;G1(t.p,t.q)||(ho(e,a,i,.8,3.55,4.75),p?(C0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),C0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(C0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),C0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}o()<.3&&I1(e,a,i+.9,.3)}s>3&&o()<.6&&ra(e,a,s-.25,t.H)}function e2(e,t,o,a,s){e.stucco.obox(t,o,1,0,.6,.48,a,a+s),e.painted.obox(t,o,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,o,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(t,o,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(t,o,1,0,.74,.6,a+s+.36,a+s+.44)}function t2(e,t,o,a){ho(e,t,o,.85,a+.1,a+2.15),t(e.painted,o-.85,o+.85,0,.55,a-.1,a),t(e.ironB,o-.85,o+.85,.5,.54,a+.92,a+.96);for(let s=o-.82;s<=o+.83;s+=.11)t(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);t(e.ironB,o-.86,o-.84,0,.54,a+.92,a+.96),t(e.ironB,o+.84,o+.86,0,.54,a+.92,a+.96)}function o2(e,t,o,a,s,r){t(e.ironB,o-.015,o+.015,0,.26,a+.33,a+.36),t(e.ironB,o-.04,o+.04,0,.02,a+.2,a+.42),t(e.lantern,o-.07,o+.07,.17,.31,a,a+.28),t(e.ironB,o-.095,o+.095,.145,.335,a+.28,a+.33),t(e.ironB,o-.05,o+.05,.19,.29,a+.33,a+.38),t(e.ironB,o-.08,o+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*o+r.n[0]*.24,l=r.p[1]+r.d[1]*o+r.n[1]*.24;s.push({x:n,y:a+.14,z:l,hanging:!1})}function s2(e,t,o,a,s,r){const{at:n,y:l}=en.lamp,u=l-.12,c=l+.27,i=J0(t),h=(k,x,E)=>[t.p[0]+t.d[0]*(n+k)+t.n[0]*x,E,t.p[1]+t.d[1]*(n+k)+t.n[1]*x],[f,,p]=h(0,r,u);i(e.ironB,n-.05,n+.05,0,.025,u-.32,u-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,u-.109,u-.085);const d=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([k,x])=>new V(...h(0,k,u+x)));p0.push(new qs(new Is(d),24,.011,6,!1)),p0.push(U0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,u-.104,p));const m=new ht,w=(k,x)=>[h(-k,r-k,x),h(k,r-k,x),h(k,r+k,x),h(-k,r+k,x)],b=w(.079,u),g=w(.142,c),v=w(.167,c+.03),S=w(.063,c+.164);for(let k=0;k<4;k++){const x=(k+1)%4;m.quad(b[k],b[x],g[x],g[k]),e.ironB.quad(v[k],v[x],S[x],S[k]);const E=new hr(new V(...b[k]),new V(...g[k]));p0.push(new qs(E,1,.012,6,!1))}for(const[k,x,E]of[[.092,u-.026,u],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-k,n+k,r-k,r+k,x,E);p0.push(U0([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,c+.195,p));const P=new dt(m.build(),gt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:B0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const A=new dt(U0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,u,p,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",o.add(P,A),s.push({x:f,y:u+.11,z:p,hanging:!1})}function n2(e,t,o,a){const s=J0(t),r=t.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),l=r/n,u=t.H>4.5;for(let c=0;c<n;c++){const i=l*(c+.5),h=o();if(h<.42?(ho(e,s,i,.95,.85,1.95),o()<.6&&(C0(e,s,i-.46,i-.01,.86,1.94,.008),C0(e,s,i+.01,i+.46,.86,1.94,.008)),pn(e,s,i,.95,.85,1.95,.26),o()<.5&&I1(e,s,i+.85,.32)):h<.62?Zc(e,s,i,o()<.5?1:1.4,o):h<.78&&(ho(e,s,i,.6,1.25,1.85),pn(e,s,i,.6,1.25,1.85,.12)),t.kind==="pool"&&h<.78&&o()<.6&&Oc(e,t,i-Math.min(1,l*.42),i+Math.min(1,l*.42),2.45,1.15),u&&t.kind==="pool"&&o()<.5)Yc(e,t,i,3.3,Math.min(1.9,l*.8));else if(u){const f=o();if(f<.55){ho(e,s,i,.9,3.55,4.85);const p=Oa(o)*1.3+.15,d=Oa(o)*1.3+.15;Ha(e,t,i-.58,.46,3.55,4.85,Math.PI-p,1),Ha(e,t,i+.58,.46,3.55,4.85,d,1)}else f<.75?t2(e,s,i,3.3):f<.85&&(ho(e,s,i,.9,3.55,4.85),C0(e,s,i-.46,i-.01,3.56,4.84,.06),C0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&o()<.7&&o2(e,s,Math.min(r-.3,i+l*.5),2.25,a,t)}r>3&&o()<.75&&ra(e,s,.25,t.H),r>7&&o()<.5&&ra(e,s,r-.25,t.H)}function Oa(e){return e()}function a2(e,t){const o=J0(t);o(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),o(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function ms(e,t,o=1){const s=Math.max(.7,Math.min(2.2,o)),r=(.55+s)*.4,n=t.H-.06,l=(d,m)=>[t.p[0]+t.d[0]*d+t.n[0]*m,t.p[1]+t.d[1]*d+t.n[1]*m],u=l(-.05,.55),c=l(t.len+.05,.55),i=l(t.len+.05,-s),h=l(-.05,-s),f=Math.hypot(.55+s,r);e.roof.quadUV([u[0],n,u[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[h[0],n+r,h[1]],[0,0],[t.len+.1,0],[t.len+.1,f],[0,f]),e.soffit.quad([c[0],n-.05,c[1]],[u[0],n-.05,u[1]],[h[0],n+r-.05,h[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([u[0],n-.05,u[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[h[0],n+r-.05,h[1]]);const p=J0(t);for(let d=.18;d<t.len-.1;d+=.5)p(e.timberDark,d-.04,d+.04,0,.55-.12,n-.13,n-.05);p(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,n-.12,n-.02),p(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[d,m]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const b=new q0(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(t.n[0],t.n[1])),b.translate(d+t.d[0]*w-t.n[0]*.028,n+.018,m+t.d[1]*w-t.n[1]*.028),es.push(b)}}p(e.stucco,-.05,t.len+.05,-s-.14,-s+.02,t.H-.1,n+r),p(e.terra,-.06,t.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),p(e.terra,-.06,t.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const d of[-.05,t.len+.05]){const m=l(d,.55),w=l(d,-s);e.stucco.quad([m[0],n-.05,m[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[m[0],n-.03,m[1]]),e.stucco.quad([m[0],n-.03,m[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[m[0],n-.05,m[1]])}}function qo(e,t,o,a,s,r,n,l){const u=new Mo;u.moveTo(-o,a),u.lineTo(-r,a),u.lineTo(-r,n),u.absarc(0,n,r,Math.PI,0,!0),u.lineTo(r,a),u.lineTo(o,a),u.lineTo(o,s),u.lineTo(-o,s),u.lineTo(-o,a);const c=new _o(u,{depth:l,bevelEnabled:!1,curveSegments:28}),[i,h]=H(e,t,0),f=new x0().makeBasis(new V(e.az,0,-e.ax),new V(0,1,0),new V(e.ax,0,e.az));return f.setPosition(i,0,h),c.applyMatrix4(f),c}function ot(e,t,o,a,s,r,n,l){const[u,c]=H(t,(o+a)/2,(s+r)/2);e.obox(u,c,t.ax,t.az,a-o,r-s,n,l)}function r2(e){const t=new ht,o=new G0;o.name="architecture";const a=new ht,s={stucco:new ht,painted:new ht,glass:new ht,timber:new ht,timberDark:new ht,ironG:new ht,ironB:new ht,terra:new ht,eaveClay:new ht,roof:new ht,lantern:new ht,ceramic:new ht,rubber:new ht,soffit:new ht,pane:new ht,awning:new ht,shutterG:new ht,coir:new ht,hose:new ht},r=[],n=[],l=[],u=[],c=jt(e0.origin,e0.along),i=[];p0=[],es=[],sn=[];const h=Hc();for(const I of Gr)h.push([S0(I)]);const f=Cn.filter(I=>!I.passage||I.passage==="Calle Elena covered walkway").map(I=>[S0(I.ring),...I.holes.map(S0)]);let p=[];try{p=ba.difference(ba.union(f[0],...f.slice(1)),...h)}catch(I){console.warn("pilot: clipping failed",I),p=f.map(Z=>Z)}const d=(I,Z)=>{for(const se of Cn)if(io(I,Z,se.ring)){const oe=Co(se.id)/4294967296;return se.floors>=2?5.75+oe*.5:se.floors===1?3.15+oe*.3:2.6}return 5.9};for(const I of p){const Z=I[0];if(Math.abs(tn(Z))<1.5)continue;let se=0,oe=0;for(const Me of Z)se+=Me[0],oe+=Me[1];se/=Z.length,oe/=Z.length;let ge=d(se,oe);if(!io(se,oe,Z)){const Me=Z[0],Se=Z[1];ge=d((Me[0]+Se[0])/2+.01,(Me[1]+Se[1])/2+.01)}s.stucco.seed=Co(String(se.toFixed(1)))%997/997;const te=Be(Co(se.toFixed(1)+"/"+oe.toFixed(1)))()<.62,ne=I.map((Me,Se)=>{const Pe=Me.slice(0,-1),qe=tn(Pe);return(Se===0?qe>0:qe<0)?Pe:Pe.slice().reverse()});for(const Me of ne)for(let Se=0;Se<Me.length;Se++){const Pe=Me[Se],qe=Me[(Se+1)%Me.length],W=qe[0]-Pe[0],N=qe[1]-Pe[1],ue=Math.hypot(W,N);if(ue<.05)continue;const Te=[W/ue,N/ue],ce=[Te[1],-Te[0]],[Ie,Ke]=tt(c0,(Pe[0]+qe[0])/2,(Pe[1]+qe[1])/2),at=Ie>-2&&Ie<32&&Math.abs(Ke)<12?a:s.stucco,be=G1(Pe,qe);be?Kc(s,{p:Pe,d:Te,n:ce,len:ue,H:ge},be==="loggia"):at.quad([qe[0],-.02,qe[1]],[Pe[0],-.02,Pe[1]],[Pe[0],ge,Pe[1]],[qe[0],ge,qe[1]],0,-.02);const xe=(Pe[0]+qe[0])/2+ce[0]*.5,De=(Pe[1]+qe[1])/2+ce[1]*.5;if(Rr(xe,De))continue;let Ee="back";for(const Re of F0)Do(Re,xe,De).d<Re.front+.6&&(Ee="lane");xe>ut.x0&&xe<ut.x1&&De>ut.z0&&De<ut.z1&&(Ee="pool");{const Re=De>68?Qn:Jn,Oe=Re[0]-xe,$e=Re[1]-De,bt=Math.hypot(Oe,$e);Ee==="back"&&bt<30&&(Oe*ce[0]+$e*ce[1])/bt>.55&&ue>2.5&&(Ee="pool")}const je=k0(b0[0],xe,De,.6)||k0(b0[1],xe,De,.8)||k0(b0[3],xe,De,.8);je&&(Ee="back");const Ue=kr(xe,De)?wo([...Object.values(s).map(Re=>Re.idx),p0,es,n,sn]):void 0,Je={p:Pe,q:qe,d:Te,n:ce,len:ue,H:ge,kind:Ee};let Ze=.2;{const Re=(Pe[0]+qe[0])/2,Oe=(Pe[1]+qe[1])/2;for(;Ze<8&&io(Re-ce[0]*Ze,Oe-ce[1]*Ze,Z);)Ze+=.2}if(Ee==="back"&&!je&&Me===ne[0]&&ue>2.4){const Re=(Pe[0]+qe[0])/2+ce[0]*1.6,Oe=(Pe[1]+qe[1])/2+ce[1]*1.6;let bt=Re>Ms.x0-12&&Re<Ms.x1+12&&Oe>Ms.z0-12&&Oe<Ms.z1+12&&!Ba(p,Re,Oe);for(const $t of b0)k0($t,Re,Oe,.6)&&(bt=!1);bt&&Qc(s,Je,Be(Co("b"+Pe[0].toFixed(2)+","+Pe[1].toFixed(2))))}if(Ee==="lane"||Ee==="pool"){const Re=Be(Co(Pe[0].toFixed(2)+","+Pe[1].toFixed(2)));n2(s,Je,Re,n),Re()<.35&&ue>2&&l.push({p:Pe,q:qe,n:ce,top:Math.min(ge,3.2)})}Se<0||Me!==ne[0]||(te||Ee==="lane"||Ee==="pool"?ue>.8&&ms(s,Je,Ze/2-.05):be==="loggia"?Jc(s,Je):ue>.3&&a2(s,Je)),Ue==null||Ue()}if(te&&Math.abs(tn(Z))>28&&io(se,oe,Z)){const Me=Be(Co("ch"+se.toFixed(1))),Se=se+(Me()-.5)*1.5,Pe=oe+(Me()-.5)*1.5;io(Se,Pe,Z)&&e2(s,Se,Pe,ge-.1,1.7+Me()*.5)}try{s.painted.horizontal(ne[0],ge,!0,void 0,ne.slice(1))}catch{}}const m=Le,w=6.15,b=P0;s.painted.horizontal(Vt(m,0,b,-Qe-.26,Qe+.26),lo,!1),ot(s.stucco,m,0,b,-Qe-.3,Qe+.3,lo,w);const{risers:g,rampLength:v,rampAcross:S}=m0.level,P=(I,Z,se,oe)=>{const ge=Vt(m,I,Z,se,oe);for(let te=0;te<4;te++){const[ne,Me]=ge[te],[Se,Pe]=ge[(te+1)%4];s.terra.quad([ne,0,Me],[ne,We,Me],[Se,We,Pe],[Se,0,Pe])}s.terra.horizontal(ge,0,!1)};P(g[2]+.04,b,-Qe,S[0]),P(m0.level.rampLength,b,S[0],Qe),P(Zt.a0,Zt.a1,-Zt.hw,Zt.hw);const A=We/g.length;for(let I=0;I<2;I++){const Z=g[I];ot(s.painted,m,Z,g[I+1],-Qe,S[0],0,(I+1)*A-.03),ot(s.terra,m,Z+.04,g[I+1],-Qe,S[0],(I+1)*A-.03,(I+1)*A),ot(s.painted,m,Z,Z+.04,-Qe,S[0],(I+1)*A-.03,(I+1)*A+.004)}ot(s.painted,m,g[2],g[2]+.04,-Qe,S[0],0,We+.004);{const I=S[0],Z=Qe,se=H(m,0,I),oe=H(m,0,Z),ge=H(m,v,I),te=H(m,v,Z);s.rubber.quad([se[0],.005,se[1]],[oe[0],.005,oe[1]],[te[0],We,te[1]],[ge[0],We,ge[1]]),s.painted.quad([se[0],0,se[1]],[ge[0],0,ge[1]],[ge[0],We,ge[1]],[se[0],.005,se[1]])}const k=[];k.push(qo(m,-.3,Qe+.3,0,w,Qe-.05,1.72,.3)),k.push(qo(m,b-.3,Qe+.3,We-.01,w,1.15,We+1.42,.32));for(const[I,Z]of[[b-.36,b-.3],[b+.02,b+.08]])for(const se of[-1,1]){const oe=se<0?-Qe:1.15,ge=se<0?-1.15:Qe;ot(s.painted,m,I,Z,oe,ge,We+1.37,We+1.45),s.painted.horizontal(Vt(m,I,Z,oe,ge),We+1.37,!1)}for(const I of[-1,1])ot(s.painted,m,b-.36,b+.08,I*1.15-.04,I*1.15+.04,We+1.37,We+1.45);for(const I of[-1,1])ot(s.painted,m,-.36,-.28,I*(Qe-.05),I*(Qe+.3),1.67,1.75);const x=Zt;ot(s.stucco,m,x.a0,x.a1+.3,-x.hw-.3,-x.hw,0,3.4);const E=(I,Z,se,oe,ge,te,ne)=>{const Me=ge>0?Math.min(se,x.a1-.205):se;ot(I,m,Z,Me,x.hw-ge,x.hw-oe,te,ne),te>0&&I.horizontal(Vt(m,Z,Me,x.hw-ge,x.hw-oe),te,!1)},T=.165;E(s.stucco,x.a0,x.a1+.3,-.3,-T,0,3.4);let U=x.a0;for(const[I,Z,se,oe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ge=I-Z,te=I+Z;E(s.stucco,U,ge,-T,0,0,3.4),E(s.terra,ge,te,-T,0,0,We+.04);const ne=new Mo;ne.moveTo(-Z,se),ne.quadraticCurveTo(0,se+2*oe,Z,se),ne.lineTo(Z,3.4),ne.lineTo(-Z,3.4),ne.closePath();const Me=new _o(ne,{depth:T,bevelEnabled:!1,curveSegments:16}),[Se,Pe]=H(m,I,x.hw);Me.applyMatrix4(new x0().makeBasis(new V(m.ax,0,m.az),new V(0,1,0),new V(m.cx,0,m.cz)).setPosition(Se,0,Pe)),k.push(Me);for(let qe=0;qe<8;qe++){const W=1.38+.084*qe;E(s.ceramic,I-.04,I+.04,-T,-T+.012,W,W+.081)}U=te}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,U,12.33,-T,0,0,3.4),E(s.stucco,12.71,x.a1+.3,-T,0,0,3.4),E(s.stucco,12.33,12.71,-T,0,0,.82),E(s.stucco,12.33,12.71,-T,0,2.46,3.4),E(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),pn(s,E,12.52,.38,.85,2.43,.095,!0);const B=ws.opening/2+ws.pierWidth/2,j=.075,_=B-ws.pierWidth/2,ae=(_+j)/2,fe=We+2,ie=fe-We-.06,R=ie/2,$=x.a1;for(const I of[-B,0,B]){const Z=I===0?j:ws.pierWidth/2;ot(s.painted,m,$-.13,$+.13,I-Z,I+Z,We,fe),ot(s.painted,m,$-.17,$+.17,I-Z-.04,I+Z+.04,fe-.055,fe)}const X=(I,Z,se,oe,ge,te)=>{const ne=Me=>{const Se=Math.abs(Me),Pe=Se<oe?Se/oe:1+(Se-oe)/(se-oe);return ge+te*(.74-.26*Math.cos(Pe*Math.PI))};for(const Me of[!1,!0]){const Se=new Mo,Pe=Me?.36:.28;Se.moveTo(-se,Me?ne(-se)-.044:ge);for(let ue=1;ue<=24;ue++){const Te=se*(ue/12-1);Se.lineTo(Te,Me?ne(Te)-.044:ge)}for(let ue=24;ue>=0;ue--){const Te=se*(ue/12-1);Se.lineTo(Te,ne(Te)-(Me?0:.044))}Se.closePath();const qe=new _o(Se,{depth:Pe,bevelEnabled:!1}),[W,N]=H(m,I-Pe/2,Z);qe.applyMatrix4(new x0().makeBasis(new V(-m.cx,0,-m.cz),new V(0,1,0),new V(m.ax,0,m.az)).setPosition(W,0,N)),k.push(qe)}};X($,0,x.hw,ae,fe,.16);for(const I of[-1,1]){const Z=I*ae,se=(_-j)/2,oe=Z-.0425,ge=Z+.0425,te=fe+.014;ot(s.ironB,m,$-.151,$-.138,oe,ge,te,te+.08),s.ironB.horizontal(Vt(m,$-.151,$-.138,oe,ge),te,!1);const ne=(Pe,qe,W,N)=>ot(s.ironB,m,$-qe,$+qe,Z+Pe-qe,Z+Pe+qe,We+W,We+N);for(const Pe of[-1,1]){ne(Pe*(se-.02),.019,.05,ie);const qe=Pe*(se-.02)*.63;ne(qe,.011,.05,R-.042),ne(qe,.011,R+.042,ie);const[W,N]=H(m,$,Z+qe),ue=new jo(.045,.01,6,16);ue.rotateY(Math.atan2(-m.cz,m.cx)).translate(W,We+R,N),p0.push(ue),ne(Pe*(se-.02)*.31,.009,.05,ie);for(const Te of[-1,1]){const ce=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ie,Ke])=>{const[at,be]=H(m,$,Z+Pe*Ie);return new V(at,We+R+Te*Ke,be)});p0.push(new qs(new Is(ce),14,.007,5,!1))}}ne(0,.01,.05,ie);const Me=Z+I*(se-.02),Se=Z-I*(se-.055);ot(s.ironB,m,$-.041,$+.029,Se-.05,Se+.05,We+R-.15,We+R+.025);for(const Pe of[.17,ie-.405]){ot(s.ironB,m,$-.031,$+.031,Me-.049,Me+.049,We+Pe,We+Pe+.045);const[qe,W]=H(m,$-.028,Me);p0.push(U0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],qe,We+Pe-.02,W,10))}for(const Pe of[.05,ie-.045])ot(s.ironB,m,$-.034,$+.034,Z-se,Z+se,We+Pe,We+Pe+.045)}const ee=h0,_e=We+2.25;for(const I of[-1,1]){const Z=(ge,te,ne,Me,Se,Pe,qe)=>ot(ge,m,te,ne,I>0?Me:-Se,I>0?Se:-Me,Pe,qe);Z(s.stucco,ee.a0,ee.a1+.3,ee.hw,ee.hw+.3,0,_e),Z(s.painted,ee.a0,ee.a1+.3,ee.hw-.04,ee.hw+.34,_e,_e+.07),Z(s.painted,ee.a0+.3,ee.a1-.3,ee.path,ee.path+.1,We,We+.16);const se=H(m,I>0?ee.a0+.4:ee.a1-.4,I*ee.hw),oe=H(m,I>0?ee.a1-.4:ee.a0+.4,I*ee.hw);l.push({p:se,q:oe,n:[-m.cx*I,-m.cz*I],top:_e+.05});for(let ge=ee.a0+.6;ge<ee.a1-.4;ge+=.6){const[te,ne]=H(m,ge,I*(ee.path+ee.hw)/2+I*.05);u.push({x:te,z:ne,nx:m.cx*I,nz:m.cz*I,width:ee.hw-ee.path-.12,lane:"garden",s:ge})}}for(const I of[-1,1]){const Z=(ge,te,ne,Me,Se,Pe,qe)=>ot(ge,m,te,ne,I>0?Me:-Se,I>0?Se:-Me,Pe,qe);Z(s.stucco,x.a0,x.a1+.3,x.hw,x.hw+.3,3.4,6.14),Z(s.painted,x.a0,x.a1+.32,x.hw-.025,x.hw+.32,6.14,6.22),Z(s.stucco,x.a1+.1,x.a1+.3,x.hw+.3,ee.hw,0,6.14),Z(s.painted,x.a1+.08,x.a1+.32,x.hw+.32,ee.hw,6.14,6.22),Z(s.stucco,ee.a0,ee.a1+.3,ee.hw,ee.hw+.3,_e+.07,6.14),Z(s.painted,ee.a0,ee.a1+.3,ee.hw-.025,ee.hw+.32,6.14,6.22);const se=x.a1-(I>0?.98:1.38),oe=I>0?3.63:3.82;Z(s.timberDark,se-.44,se+.44,x.hw-.055,x.hw,oe,5.25);for(let ge=0;ge<2;ge++){const te=se-.395+.405*ge;Z(s.shutterG,te,te+.385,x.hw-.071,x.hw-.055,oe+.04,5.21)}Z(s.terra,se-.5,se+.5,x.hw-.2,x.hw,oe-.065,oe),s.painted.horizontal(Vt(m,se-.5,se+.5,I*x.hw,I*(x.hw-.2)),oe-.065,!1);for(let ge=-4;ge<=4;ge++)Z(s.ironB,se+ge*.11-.009,se+ge*.11+.009,x.hw-.168,x.hw-.15,oe,oe+.88);Z(s.ironB,se-.46,se+.46,x.hw-.18,x.hw-.14,oe+.88,oe+.915);for(const ge of[se-.46,se+.44])Z(s.ironB,ge,ge+.02,x.hw-.14,x.hw,oe+.88,oe+.915)}{const se=(oe,ge,te,ne,Me,Se)=>ot(oe,m,27.85-ne,27.85+ne,-.52+ge,-.52+te,Me,Se);for(const oe of[-1,1]){const ge=oe*.575;se(s.painted,Math.min(.99*oe,1.54*oe),Math.max(.99*oe,1.54*oe),.14,0,2.56);for(let te=-3;te<=3;te++){const ne=ge+te*.135;se(s.ironB,ne-.013,ne+.013,.017,.04,2.3)}for(const te of[.04,2.26])se(s.ironB,ge-.415,ge+.415,.021,te,te+.04);if(oe<0)for(let te=0;te<6;te++){const ne=ge-.405+te*.135;ot(s.timber,m,27.85+.028,27.85+.075,-.52+ne,-.52+ne+.133,0,2.3)}}se(s.painted,-.16,.16,.14,0,2.3),se(s.painted,-.99,.99,.14,2.3,2.56),X(27.85,-.52,1.27,.575,2.56,.16),ot(s.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),ot(s.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Ye=Cn.find(I=>I.id==="6265201UF1366N_part2");if(Ye){const[I,Z]=[...Ye.ring].sort((Te,ce)=>tt(m,...Te)[0]-tt(m,...ce)[0]).slice(0,2).sort((Te,ce)=>tt(m,...Te)[1]-tt(m,...ce)[1]),se=Z[0]-I[0],oe=Z[1]-I[1],ge=Math.hypot(se,oe),te=ge/2,ne=jt([(I[0]+Z[0])/2,(I[1]+Z[1])/2],[oe,-se]),Me=(Te,ce,Ie,Ke,at,be,xe)=>ot(Te,ne,ce,Ie,Ke,at,be,xe),Se=2.17,Pe=1.08,qe=4.22,W=5.7,N=6.06,ue=2.2;k.push(qo(ne,0,te,0,qe,Pe,Se,.32)),Me(s.stucco,.32,ue,-te,te,Se+Pe,N),s.soffit.horizontal(Vt(ne,.32,ue,-Pe,Pe),Se+Pe,!1),Me(s.painted,0,.32,-te,te,W,N),Me(s.painted,-.035,.32,-.083,.083,qe,W),Me(s.painted,-.055,0,-te,te,W,W+.07),Me(s.painted,-.052,0,-te,te,qe-.1,qe),Me(s.ironB,-.065,0,-.054,.054,3.55,3.92),Me(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Me(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Me(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Me(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Te of[-.092,.092])Me(s.ironB,-.353,-.329,Te-.012,Te+.012,3.51,3.83);for(const Te of[-1,1]){const ce=(Ie,Ke,at,be,xe,De,Ee)=>Me(Ie,Ke,at,Te>0?be:-xe,Te>0?xe:-be,De,Ee);ce(s.stucco,.32,ue,Pe,te,0,Se+Pe),ce(s.painted,0,.32,te-.16,te,qe,W),ce(s.timberDark,.12,.32,.083,te-.16,qe,W);for(let Ie=0;Ie<3;Ie++){const Ke=(te-.3)/3,at=.12+Ie*Ke;if(Ie===2){ce(s.timberDark,.065,.12,at,at+Ke-.035,qe+.06,W-.065);for(let be=0;be<18;be++){const xe=qe+.092+.074*be;ce(s.timber,.043,.065,at+.023,at+Ke-.058,xe,xe+.042)}}else ce(s.glass,.1,.12,at,at+Ke-.035,qe+.06,W-.065);Ie<2&&ce(s.timberDark,.085,.1,at,at+Ke-.035,qe+.67,qe+.703)}}for(const Te of[-1,1]){const ce=Te<0?-te+.16:.083,Ie=Te<0?-.083:te-.16;Me(s.painted,-.075,.12,ce,Ie,qe,qe+.045),s.painted.horizontal(Vt(ne,-.075,0,ce,Ie),qe,!1)}for(let Te=0;Te<16;Te++){const[ce,Ie]=H(ne,-.589,(Te-7.5)*ge/16),Ke=new jo(.074,.012,5,9,Math.PI);Ke.rotateY(Math.atan2(-ne.cz,ne.cx)).translate(ce,N-.081,Ie),es.push(Ke)}ms(s,{p:Z,d:[-ne.cx,-ne.cz],n:[-ne.ax,-ne.az],len:ge,H:N},1.7)}ot(s.painted,m,ee.a1-.032,ee.a1+.232,-1.7,ee.hw,_e,_e+.055),P(ee.a0,ee.a1+.3,-1.7,ee.hw),ot(s.painted,m,ee.a1,ee.a1+.2,-1.7,ee.hw,We,_e),l.push({p:H(m,x.a0+.2,x.hw),q:H(m,x.a1-.2,x.hw),n:[-m.cx,-m.cz],top:3.4}),l.push({p:H(m,x.a1-.2,-x.hw),q:H(m,x.a0+.2,-x.hw),n:[m.cx,m.cz],top:3.4});const lt=[],zt=[],It=new ht,Ot=new ht,Nt=(I,Z,se,oe)=>{const[ge,te]=H(m,I,Z),ne=new V(-Math.sign(Z)*m.cx,0,-Math.sign(Z)*m.cz),Me=new Eo().setFromUnitVectors(new V(0,1,0),ne),Se=U0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);lt.push(Se.applyQuaternion(Me).translate(ge,We+se,te)),lt.push(new Qs(oe,14,10).translate(ge+.045*ne.x,We+se,te+.045*ne.z))};for(const{side:I,along:Z,width:se,height:oe,bays:ge}of ds){const te=(N,ue,Te,ce,Ie,Ke,at)=>ot(N,m,ue,Te,I*Qe-Math.max(I*ce,I*Ie),I*Qe-Math.min(I*ce,I*Ie),We+Ke,We+at),ne=Z-se/2,Me=Z+se/2,Se=6.55,Pe=Ho/2,qe=ge[0]-Pe,W=ge[1]+Pe;for(const[N,ue]of[[0,qe],[ge[0]+Pe,ne-.1],[Me+.1,ge[1]-Pe],[W,Se-.44],[Se+.44,b]])te(s.painted,N,ue,-Cs-.06,0,-We,2.65);te(It,qe,W,-.025,.016,-.04,Y0),te(s.painted,ne-.1,Me+.1,-.3,0,oe+.08,2.65),s.painted.horizontal(Vt(m,ne-.1,Me+.1,I*Qe,I*(Qe+.27)),We+oe+.08,!1),te(s.terra,ne-.1,Me+.1,-.26,-.025,0,Y0);for(const N of ge){const ue=N-Pe,Te=N+Pe,ce=Cs,Ie=Y0;te(s.terra,ue,Te,-ce-.04,-.025,0,Ie);const Ke=new Mo;Ke.moveTo(-Pe,2.1),Ke.quadraticCurveTo(0,2.32,Pe,2.1),Ke.lineTo(Pe,2.65),Ke.lineTo(-Pe,2.65),Ke.closePath();const at=new _o(Ke,{depth:ce+.05,bevelEnabled:!1,curveSegments:18}),[be,xe]=H(m,N,I*Qe+Math.min(I,0)*(ce+.05));at.applyMatrix4(new x0().makeBasis(new V(m.ax,0,m.az),new V(0,1,0),new V(m.cx,0,m.cz)).setPosition(be,We,xe));const De=new dt(at,e.painted);De.castShadow=De.receiveShadow=!0,o.add(De);const Ee=I>0&&N===ge[1],je=Ee?s.timberDark:s.timber,Xe=(Ue,Je,Ze,Re,Oe,$e,bt)=>te(Ue,N+Je,N+Ze,Re-ce,Oe-ce,Ie+$e,Ie+bt);Xe(s.timberDark,-Pe,Pe,-.07,-.015,0,2.14),Xe(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ue of[-1,1])Xe(s.timberDark,Ue*.438-.023,Ue*.438+.023,-.016,.036,0,2.045),Xe(je,Ue*.373-.036,Ue*.373+.036,.007,.026,.02,1.98);for(const Ue of[.02,.82,1.9])Xe(je,-.34,.34,.007,.026,Ue,Ue+.08);for(let Ue=0;Ue<6;Ue++){const Je=-.33+Ue*.11,Ze=je.seed;for(const[Re,Oe]of[[.1,.82],[.9,1.9]])Ee&&(je.seed=-(Oe-Re)),Xe(je,Je,Je+.106,.008,.017,Re,Oe);je.seed=Ze}Xe(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ue of[-.11,0,.11]){const[Je,Ze]=H(m,N+Ue,I*(Qe+ce-.034));zt.push(new q0(.011,.011,.36,10).translate(Je,We+Ie+1.36,Ze));for(const bt of[1.19,1.53]){const[$t,Bt]=H(m,N+Ue,I*(Qe+ce-.023));p0.push(new Qs(.017,10,6).translate($t,We+Ie+bt,Bt))}const[Re,Oe]=H(m,N,I*(Qe+ce-.051)),$e=new Eo().setFromUnitVectors(new V(0,1,0),new V(m.ax,0,m.az));zt.push(new q0(.01,.01,.36,10).applyQuaternion($e).translate(Re,We+Ie+1.36+Ue,Oe))}if(Nt(N-.32,I*(Qe+ce-.025),Ie+.86,.03),Ee)te(s.terra,N-.307,N+.307,-.82,-.203,Ie,Ie+.004);else{te(s.painted,N-.37,N+.37,-.82,-.14,Ie,Ie+.004);const Ue=(Je,Ze)=>{const Re=I*(Qe+Ze);Ot.horizontal(Vt(m,Je-.035,Je+.035,Re-.035,Re+.035),We+Ie+.006,!0,(Oe,$e)=>{const[bt,$t]=tt(m,Oe,$e);return[.5-I*(bt-Je)/.07,.5+I*($t-Re)/.07]})};for(let Je=0;Je<10;Je++)Ue(N+(Je-4.5)*.073,.18);for(const Je of[-1,1])for(let Ze=1;Ze<=8;Ze++)Ue(N+Je*.3285,.18+Ze*.073)}te(s.coir,N-.29,N+.29,-.81,-.22,Ie+.004,Ie+.019),te(s.painted,ue,ue+.022,-.46,-.38,1.16,1.25)}te(s.timberDark,ne-.1,Me+.1,-.25,-.19,Y0,oe+.08);for(const N of[ne-.1,Me])te(s.timberDark,N,N+.1,-.19,-.135,Y0,oe),te(s.timber,N+.016,N+.084,-.135,-.128,Y0,oe);te(s.timberDark,ne-.1,Me+.1,-.19,-.135,oe,oe+.08),te(s.timber,ne-.084,Me+.084,-.135,-.128,oe,oe+.064);for(const N of[ne,Z]){const ue=N+se/2;te(s.timberDark,N+.004,ue-.004,-.19,-.16,Y0+.004,oe);for(const[Te,ce]of[[.12,.79],[.9,oe-.1]]){const Ie=(at,be)=>{const xe=N+.06+at,De=ue-.06-at,Ee=Te+at,je=ce-at,Xe=(Je,Ze)=>{const[Re,Oe]=H(m,Je,I*(Qe+be));return[Re,We+Ze,Oe]},Ue=[Xe(xe,Ee),Xe(De,Ee),Xe(De,je),Xe(xe,je)];return I===1?Ue.reverse():Ue};let Ke=Ie(0,.16);for(const[at,be]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const xe=Ie(at,be);for(let De=0;De<4;++De){const Ee=(De+1)%4;(at===.028||at===.037?s.timber:s.timberDark).quad(Ke[De],Ke[Ee],xe[Ee],xe[De])}Ke=xe}s.timber.quad(Ke[0],Ke[1],Ke[2],Ke[3],N,Te)}}for(const N of[-.042,.042])for(const ue of[.24,.85,1.81]){const[Te,ce]=H(m,Z+N,I*(Qe+.154));lt.push(U0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Te,We+ue-.03,ce,10))}Nt(Z+I*(se/2-.042),I*(Qe+.16),.85,.021),te(s.painted,Se-.44,Se+.44,-.3,0,0,.97),te(s.painted,Se-.44,Se+.44,-.3,0,2.08,2.65),s.painted.horizontal(Vt(m,Se-.44,Se+.44,I*Qe,I*(Qe+.17)),We+2.08,!1),te(s.terra,Se-.46,Se+.46,-.25,.065,.96,1),s.terra.horizontal(Vt(m,Se-.46,Se+.46,I*Qe,I*(Qe-.065)),We+.96,!1),te(s.timberDark,Se-.44,Se+.44,-.25,-.17,1,2.08),C0(s,te,Se-.44,Se,1,2.08,-.16,s.timberDark),C0(s,te,Se,Se+.44,1,2.08,-.16,s.timberDark),te(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const N of[5.575,5.876])te(s.painted,N,N+.029,0,.019,.17,.45);for(const N of[.17,.422])te(s.painted,5.604,5.876,0,.019,N,N+.028);for(let N=0;N<10;N++){const ue=.198+.0224*N;te(s.painted,5.604,5.876,.004,.014,ue,ue+.019)}}const Et=new dt($o(zt),e.ironGreen);Et.name="elena-door-grilles",Et.castShadow=Et.receiveShadow=!0,o.add(Et);const Gt=new dt($o(lt),e.brass);Gt.name="elena-brass-knobs",o.add(Gt);const Ft=m0.signs[0],[r0,o0]=H(m,Math.min(Ft.along,v-Ft.width/2-.05),Qe);i.push({x:r0,z:o0,y:We+Ft.up,nx:-m.cx,nz:-m.cz,text:Ft.text.join(" "),w:Ft.width});const qt=m0.hatch;ot(s.painted,m,qt.along-qt.width/2,qt.along+qt.width/2,Qe-.025,Qe,qt.up-qt.height/2,qt.up+qt.height/2);const Fe=new ht;Un(s,m,m0.lantern.along,lo,Fe);const[yt,Pt]=H(m,m0.lantern.along,0),f0=new dt(U0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],yt,lo-.386,Pt,16),e.ceramicWhite);f0.name="elena-unlit-globe",o.add(f0);{const I=H(m,-.3,Qe+.3),Z=H(m,-.3,-Qe-.3),se=Z[0]-I[0],oe=Z[1]-I[1],ge=Math.hypot(se,oe),te=[se/ge,oe/ge];ms(s,{p:I,d:te,n:[te[1],-te[0]],len:ge,H:w})}{const I=v0.gateway,Z=I.opening[1],se=I.thickness/2,oe=new Mo;oe.moveTo(-Z-.16,0),oe.lineTo(-Z,0),oe.lineTo(-Z,I.archSpring),oe.absellipse(0,I.archSpring,Z,I.archCrown-I.archSpring,Math.PI,0,!0,0),oe.lineTo(Z,0),oe.lineTo(Z+.16,0),oe.lineTo(Z+.16,I.top-.13),oe.quadraticCurveTo(0,I.top+.13,-Z-.16,I.top-.13);const ge=new _o(oe,{depth:I.thickness,bevelEnabled:!1,curveSegments:24});ge.rotateY(Math.atan2(i0.ax,i0.az));const[te,ne]=H(i0,-se,0);ge.translate(te,0,ne),k.push(ge);const Me=new Mo,Se=I.top-.13;Me.moveTo(-.98,Se-.02),Me.quadraticCurveTo(0,Se+.27,.98,Se-.02),Me.lineTo(.98,Se+.065),Me.quadraticCurveTo(0,Se+.355,-.98,Se+.065);const Pe=new _o(Me,{depth:.42,bevelEnabled:!1,curveSegments:24}),[qe,W]=H(i0,-.21,0);Pe.rotateY(Math.atan2(i0.ax,i0.az)).translate(qe,0,W),k.push(Pe);for(const[be,xe,De]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Ee=De/2;ot(s.ironB,i0,be-Ee,be+Ee,xe-Ee,xe+Ee,0,.004),ot(s.rubber,i0,be-Ee+.011,be+Ee-.011,xe-Ee+.011,xe+Ee-.011,.004,.007),ot(s.ironB,i0,be-.016,be+.016,xe-.04,xe+.04,.007,.009)}for(const be of I.points){const xe=tt(i0,be[0],be[1])[1],De=Math.sign(xe),Ee=($e,bt,$t,Bt,s0,ct,xt)=>ot($e,i0,bt,$t,Math.min(Bt*De,s0*De),Math.max(Bt*De,s0*De),ct,xt);Ee(s.stucco,-se,se,Z+.15,Math.abs(xe),0,I.height),Ee(s.painted,-se-.025,se+.025,Z+.14,Math.abs(xe),1.99,2.06);for(let $e=0;$e<=8;$e++){const bt=-.9+.091*$e,$t=$e===0||$e===8?.018:.009;Ee(s.ironG,bt-$t,bt+$t,Z-.044,Z-.016,.045,1.99)}for(const $e of[.045,.26,1.01,1.78,1.96])Ee(s.ironG,-.92,-.15,Z-.05,Z,$e,$e+.032);for(const $e of[.23,1.54])Ee(s.ironB,-.22,-.1,Z-.06,Z+.04,$e,$e+.07);const je=De>0?1.36:1.15;Ee(s.painted,.13,8.75,je,je+.18,0,De>0?2.78:1.88),Ee(s.painted,.13,8.75,je-.025,je+.205,1.87,1.94);const Xe=De>0?2.55:1.02,Ue=De>0?1.62:1.07;Ee(s.timberDark,Xe,Xe+Ue,je-.03,je,.62,2.02);for(let $e=0;$e<28;$e++)Ee(s.timber,Xe,Xe+Ue,je-.045,je-.03,.63+$e*.049,.67+$e*.049);Ee(s.painted,Xe-.065,Xe+Ue+.065,je-.22,je,.51,.6),Ee(s.terra,Xe-.08,Xe+Ue+.08,je-.24,je,.6,.635);for(let $e=0;$e<=12;$e++){const bt=Xe+Ue*$e/12;Ee(s.ironG,bt-.011,bt+.011,je-.212,je-.19,.63,2.07)}for(const $e of[.7,1.46,2.04]){Ee(s.ironG,Xe,Xe+Ue,je-.22,je-.18,$e,$e+.028);for(const bt of[Xe,Xe+Ue])Ee(s.ironG,bt-.012,bt+.012,je-.2,je,$e,$e+.028)}for(const $e of[1.3,2.2,4.7,5.6,6.5,7.4])Ee(s.painted,$e-.4,$e+.4,.79,je,0,.31),Ee(s.coir,$e-.36,$e+.36,.84,je-.05,.31,.32);const[Je,Ze]=H(i0,.16,De*1.01),[Re,Oe]=H(i0,.16,De*2.38);l.push({p:[Je,Ze],q:[Re,Oe],n:[-i0.ax,-i0.az],top:2.42,base:1.65})}const N=nn.walls.find(be=>be.id==="elena-north-corner-patio-wall");for(let be=0;be<2;be++){const xe=N.points[be],De=N.points[be+1],Ee=Math.hypot(De[0]-xe[0],De[1]-xe[1]),je=[(De[0]-xe[0])/Ee,(De[1]-xe[1])/Ee],Xe=[je[1],-je[0]],Ue={p:xe,d:je,n:Xe,H:N.height},Je=J0(Ue);Je(s.stucco,be===1?.012:-.12,Ee,-N.thickness,0,0,N.height),Je(s.painted,-.14,Ee+.14,-N.thickness-.03,.04,N.height,N.height+.065);const Ze=(Re,Oe=0)=>[xe[0]+Re*je[0]+Oe*Xe[0],xe[1]+Re*je[1]+Oe*Xe[1]];if(be)s2(s,Ue,o,e,n,en.lamp.out+N.thickness/2);else{const{centre:Re,y:Oe,tileW:$e,words:bt,gap:$t}=en.sign,[Bt,s0]=Ze(Re-.04);i.push({x:Bt,z:s0,y:Oe,nx:Xe[0],nz:Xe[1],text:bt.join(" "),w:bt.join("").length*$e+2*$t});const ct=N.doors[0],xt=Math.hypot(ct.at[0]-xe[0],ct.at[1]-xe[1]);for(let y=0;y<10;y++){const z=xt+ct.width*(y/10-.5);Je(s.timberDark,z,z+ct.width/10-.003,0,.046,0,ct.height)}Je(s.ironB,xt-.07,xt-.035,.04,.1,1.07,1.14)}for(const Re of en.climbers.filter(Oe=>Oe.segment===be))l.push({p:Ze(Re.from),q:Ze(Re.to),n:Xe,top:Re.base+Re.height-.17,base:Re.base,stemAt:be===0?.36:void 0})}const ue=e0.doorWidth/2;ot(s.painted,c,-2.5/2,e0.wallWidth/2,-.09,.09,0,e0.wallHeight+e0.rise);for(const be of e0.steps){ot(s.painted,c,-be.width/2,be.width/2,be.front,be.back,0,be.top-.02),ot(s.painted,c,-be.width/2+.001,be.width/2-.001,be.front+.002,be.back-.001,be.top-.02,be.top-.003);for(let xe=0;xe<6;xe++){const De=be.width*(xe/6-.5);ot(s.terra,c,De,De+be.width/6-.004,be.front,be.back-.004,be.top-.02,be.top)}}{const{height:be,ring:xe}=e0.bed,[De,Ee]=e0.steps,[je,Xe]=tt(c,xe[0][0],xe[0][1]),[Ue,Je]=tt(c,...H(Tt,0,.92)),Ze=Ee.width/2,Re=De.width/2+.14,Oe=-.18/2,$e=(ct,xt)=>H(c,ct,xt),bt=[$e(Ze,Oe),$e(Ze,Ee.back),$e(Ze,De.back),$e(Re-.003,De.back),$e(Re-.003,Je-.003),$e(Ue,Je-.003),$e(Ue,Oe)],$t=(ct,xt,y)=>s.painted.quad([xt[0],y,xt[1]],[ct[0],y,ct[1]],[ct[0],be,ct[1]],[xt[0],be,xt[1]]);$t(bt[1],bt[2],Ee.top-.02);for(let ct=2;ct<bt.length-1;ct++)$t(bt[ct],bt[ct+1],ct===2?De.top-.02:-.012);const Bt=be-.06,s0=[$e(Re+.035,Xe+.105),$e(Re+.035,De.back+.035),$e(je+.014,De.back+.035),$e(je+.014,Oe-.11),$e(Ue-.06,Oe-.11),$e(Ue-.06,Xe+.105)];s.painted.horizontal(bt,be,!0,void 0,[s0]);for(let ct=0;ct<s0.length;ct++)$t(s0[ct],s0[(ct+1)%s0.length],Bt);s.coir.horizontal(s0,Bt)}{const{ring:be,height:xe}=e0.eastPlanter,[,,[De],[,Ee],[je]]=be.map(([ct,xt])=>tt(c,ct,xt)),[Xe,Ue,Je]=e0.steps,Ze=-Ue.width/2,Re=-.18/2,Oe=(ct,xt)=>H(c,ct,xt),$e=je+.12,bt=[Oe(Ze,Re),Oe(Ze,Je.front),Oe(Ze,Ue.back-.004),Oe(Ze,Xe.back),Oe(-Xe.width/2,Xe.back),Oe(De,Xe.back),Oe(De,Ee+.03),Oe(De-.009,Ee+.009),Oe(De-.03,Ee),Oe($e,Ee),Oe($e,-1.119),Oe(je-.018,-1.119),Oe(je-.018,Re),Oe(-2.5/2,Re)],$t=(ct,xt,y)=>{for(let z=0;z<y;z++){const[q,C]=ct[z],[D,L]=ct[(z+1)%ct.length],G=xt[z]??-.012;G>=xe||s.painted.quad([q,G,C],[D,G,L],[D,xe,L],[q,xe,C])}};$t(bt,[Je.top,Ue.top-.02,Ue.top,Xe.top-.02],bt.length-1);const Bt=[Oe(je+.1,Ee+.12),Oe(De,Ee+.12),Oe(De,Re-.09),Oe(je+.1,Re-.09)];s.painted.horizontal(bt,xe,!0,void 0,[Bt]);const s0=xe-.065;$t(Bt,Bt.map(()=>s0),Bt.length),s.coir.horizontal(Bt,s0)}{const be=e0.rise,xe=be+e0.doorHeight,De=ue-.054,Ee=De-.077,je=s.timberDark,Xe=je.seed,Ue=(ct,xt,y)=>{const[z,q]=H(c,ct,xt);return[z,y,q]},Je=[[be+.009,be+.124],[be+.67,be+.819],[xe-.168,xe-.079]];ot(je,c,-ue,ue,-.098,-.086,be,xe);for(const[ct,xt]of[[Je[0][1],Je[1][0]],[Je[1][1],Je[2][0]]]){const y=xt-ct,z=We+Y0+.1;je.seed=-y;for(let q=0;q<4;q++){const C=Ee*(q*.5-1),D=C+Ee*.5,L=(F,Y)=>[q%2?.106-F:F,z+(q<2?Y:y-Y)],G=(F,Y,O,J,ve,le)=>je.quadUV(Ue(F,Y,ct),Ue(F,Y,xt),Ue(J,ve,xt),Ue(J,ve,ct),L(O,0),L(O,y),L(le,y),L(le,0));G(C,-.098,0,C+.005,-.108,.003),G(C+.005,-.108,.003,D-.005,-.108,.103),G(D-.005,-.108,.103,D,-.098,.106)}}je.seed=Xe;for(const ct of[-1,1]){const xt=(y,z,q,C)=>ot(je,c,ct>0?y:-z,ct>0?z:-y,q,-.097,be,C);xt(Ee,De,-.13,xe-.079),xt(De+.009,ue,-.125,xe-.046),xt(De+.017,De+.032,-.142,xe-.061)}ot(je,c,-ue,ue,-.125,-.097,xe-.046,xe),ot(je,c,-De-.032,De+.032,-.142,-.097,xe-.061,xe-.046),je.horizontal(Vt(c,-De-.032,De+.032,-.142,-.098),xe-.061,!1);for(const[ct,xt]of Je){const y=(z,q,C,D)=>je.quadUV(Ue(-Ee,q,z),Ue(-Ee,D,C),Ue(Ee,D,C),Ue(Ee,q,z),[z,0],[C,0],[C,2*Ee],[z,2*Ee]);y(ct,-.098,ct,-.124),y(ct,-.124,ct+.007,-.13),y(ct+.007,-.13,xt-.007,-.13),y(xt-.007,-.13,xt,-.124),y(xt,-.124,xt,-.098)}const Ze=-De+.041,Re=be+.81;ot(s.ironB,c,Ze-.017,Ze+.017,-.141,-.128,Re-.126,Re+.058),ot(s.ironB,c,Ze-.009,Ze+.009,-.18,-.139,Re-.009,Re+.009),ot(s.ironB,c,Ze-.012,Ze+.079,-.184,-.17,Re-.009,Re+.009);const[Oe,$e]=H(c,Ze+.049,-.129),bt=new V(-c.cx,0,-c.cz),$t=new Eo().setFromUnitVectors(new V(0,1,0),bt),Bt=U0([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);p0.push(Bt.applyQuaternion($t).translate(Oe,Re-.091,$e));for(const ct of[-ue-e0.frame.width,ue])ot(s.painted,c,ct,ct+e0.frame.width,-.15,.1,0,2.36);ot(s.painted,c,-ue,ue,-.15,.1,xe,2.36),s.painted.horizontal(Vt(c,-ue,ue,-.15,-.125),xe,!1);const s0=(ct,xt,y,z,q)=>{const C=L=>{const G=ct*(L/8-1),F=.0275*(1+Math.cos(Math.PI*G/ct)),Y=(O,J)=>{const[ve,le]=H(c,G,O);return[ve,J+F,le]};return[Y(xt-.06,z),Y(-xt,z),Y(-xt,y),Y(xt-.06,y)]};let D=C(0);s.painted.quad(D[0],D[1],D[2],D[3]);for(let L=1;L<=16;L++){const G=C(L);for(let F=q?0:1;F<4;F++){const Y=(F+1)%4;s.painted.quad(D[F],G[F],G[Y],D[Y])}D=G}s.painted.quad(D[3],D[2],D[1],D[0])};s0(e0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),s0(e0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Te=nn.walls.find(be=>be.id==="cervantes-north-garden-wall-west"),[ce,Ie]=Te.points,Ke=jt(Ie,[ce[0]-Ie[0],ce[1]-Ie[1]]),at=Math.hypot(ce[0]-Ie[0],ce[1]-Ie[1]);ot(s.painted,Ke,0,at,-.11,.11,0,Te.height+wt),ot(s.painted,Ke,0,at,-.14,.14,Te.height+wt,Te.height+wt+.065);for(const be of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:H(Ke,be,-.13),q:H(Ke,be+2.12,-.13),n:[-Ke.cx,-Ke.cz],top:2.75,base:1.25});for(const be of[-.535,-.175])ot(s.ironB,Tt,-1.015,-.665,be-.175,be+.175,0,.004),ot(t,Tt,-1.004,-.676,be-.164,be+.164,.004,.006);j0.forEach((be,xe)=>{const De=wt*(xe+1)/j0.length,[Ee,je,Xe,Ue]=Vt(Tt,be,j0[xe+1]??w0,.02,.78),Je=(Ze,Re,Oe=0)=>s.painted.quad([Ze[0],Oe,Ze[1]],[Re[0],Oe,Re[1]],[Re[0],De,Re[1]],[Ze[0],De,Ze[1]],0,Oe);Je(je,Ee),Je(Ue,Xe),Je(Ee,Ue,wt*xe/j0.length),xe===j0.length-1&&Je(Xe,je),ot(t,Tt,be-.016,be+.095,.01,.78,De-.043,De+.004)})}Nc(s,e,o,i,l);const mt=t0,Yt=6.05;ot(s.stucco,mt,L0,y0,-_t-.3,-_t,0,Yt),ot(s.stucco,mt,L0,y0,_t,_t+.3,0,Yt),ot(s.painted,mt,L0,y0,-_t,_t,V0,V0+.25),ot(s.stucco,mt,L0,y0,-_t-.3,_t+.3,Yt-.2,Yt),s.soffit.horizontal(Vt(mt,L0,y0,-_t,_t),V0,!1),k.push(qo(mt,L0-.3,_t+.3,0,Yt,_t-.1,wt+1.48,.3)),k.push(qo(mt,y0-.3,_t+.3,0,Yt,1.1,wt+1.73,.3));{const[I,Z]=H(mt,3.4,0);Un(s,mt,3.4,V0),r.push({x:I,y:V0-.39,z:Z}),n.push({x:I,y:V0-.39,z:Z,hanging:!0});const se=H(mt,L0-.3,-_t-.3),oe=H(mt,L0-.3,_t+.3),ge=oe[0]-se[0],te=oe[1]-se[1],ne=Math.hypot(ge,te),Me=[ge/ne,te/ne];ms(s,{p:se,d:Me,n:[-mt.ax,-mt.az],len:ne,H:Yt});const Se=H(mt,1.68,_t-.01);i.push({x:Se[0],y:wt+1.74,z:Se[1],nx:-mt.cx,nz:-mt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Pe of[-1,1]){const qe=(W,N,ue,Te,ce,Ie,Ke)=>ot(W,mt,N,ue,Pe*_t-Math.max(Pe*Te,Pe*ce),Pe*_t-Math.min(Pe*Te,Pe*ce),wt+Ie,wt+Ke);qe(s.painted,L0,7.1,0,.045,0,.14),qe(s.timberDark,2.24,3.96,0,.084,0,2.3),qe(s.painted,2.18,4.02,0,.26,0,.095),qe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const W of[2.33,3.11]){qe(s.timber,W,W+.76,.084,.11,.11,2.22);for(const[N,ue]of[[.2,.86],[.97,2.13]])qe(s.timberDark,W+.08,W+.68,.11,.132,N,ue),qe(s.timber,W+.11,W+.65,.132,.145,N+.035,ue-.035)}for(const W of[3.02,3.16])qe(s.ironB,W,W+.034,.11,.19,.92,.98);qe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let W=0;W<18;W++)qe(s.timber,5.16,5.88,.035,.056,1.04+.055*W,1.08+.055*W);qe(s.terra,5.08,5.96,0,.13,.96,1)}}{const I=F0.find(W=>W.id==="miguel-inner"),Z=I.pts[I.pts.length-2],se=I.pts[I.pts.length-1],oe=jt(Z,[se[0]-Z[0],se[1]-Z[1]]),ge=Math.hypot(se[0]-Z[0],se[1]-Z[1]);k.push(qo(oe,ge-.6,2.6,0,3.6,.85,wt+2,.35));for(const W of[-1,1]){const N=(ce,Ie,Ke,at,be,xe,De)=>ot(ce,Xt,Ie,Ke,W>0?at:-be,W>0?be:-at,wt+xe,wt+De);N(s.painted,-.36,E0-.94,1.27,1.55,0,3.4),N(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ce of[1.14,1.85]){for(const[Ie,Ke]of[[.12,.84],[.95,2.15]])N(s.timber,ce,ce+.65,1.18,1.2,Ie,Ke);N(s.ironB,ce+.53,ce+.58,1.13,1.19,.89,.95)}N(s.painted,1.03,2.63,1.03,1.265,0,.08);const ue=H(Xt,E0-1,W*.54),Te=H(Xt,E0-1,W*1.7);l.push({p:ue,q:Te,n:[-Xt.ax,-Xt.az],top:3.28,base:2.48})}s.soffit.horizontal(Vt(Xt,-.35,E0,-1.27,1.27),V0,!1),ot(s.painted,Xt,-.35,E0,-1.4,1.4,V0,V0+.24);for(const W of[2.55,7.35])Un(s,Xt,W,V0);for(const W of[-1,1]){const N=1.27*W,ue=Math.min(N,N-W*.05),Te=Math.max(N,N-W*.05);ot(s.timberDark,Xt,6.35,7.26,ue,Te,wt,wt+2.14);for(let ce=0;ce<3;ce++)ot(s.timber,Xt,6.43,7.18,ue-.02,Te+.02,wt+.16+ce*.63,wt+.71+ce*.63)}k.push(qo(Xt,E0-1.18,1.55,0,4,1.05,wt+1.68,.24));const te=H(oe,ge-.6,2.6),ne=H(oe,ge-.6,-2.6),Me=ne[0]-te[0],Se=ne[1]-te[1],Pe=Math.hypot(Me,Se),qe=[Me/Pe,Se/Pe];ms(s,{p:te,d:qe,n:[qe[1],-qe[0]],len:Pe,H:3.6})}const l0=(I,Z)=>{const[se,oe]=tt(Tt,I,Z);return se>-.95&&se<4.3&&oe<0},Jt=(I,Z)=>Ba(p,I,Z),ft=(I,Z)=>k0(b0[1],I,Z,.35)||k0(b0[2],I,Z,.35)||k0(b0[3],I,Z,.35)||k0(b0[0],I,Z,.1);for(const I of F0){let Z=0;for(let se=0;se+1<I.pts.length;se++){const oe=I.pts[se],ge=I.pts[se+1],te=Math.hypot(ge[0]-oe[0],ge[1]-oe[1]),ne=[(ge[0]-oe[0])/te,(ge[1]-oe[1])/te];for(const Me of[-1,1]){const Se=[-ne[1]*Me,ne[0]*Me],Pe=.3;let qe=null,W=null;const N=Te=>{if(qe===null)return;const ce=qe,Ie=Te,Ke=oe[0]+ne[0]*((ce+Ie)/2)+Se[0]*(I.hw+.06),at=oe[1]+ne[1]*((ce+Ie)/2)+Se[1]*(I.hw+.06),be=b1(Ke,at);if(I.id==="cervantes"&&Me>0&&(se===2||se===1&&ce>te-1.3)){qe=null;return}if(I.id==="cervantes"&&se===2){const xe=(Ee,je,Xe)=>[oe[0]+ne[0]*Ee+Se[0]*je,Xe,oe[1]+ne[1]*Ee+Se[1]*je],De=[ce,...ce<w0&&Ie>w0?[w0]:[],Ie];for(let Ee=1;Ee<De.length;Ee++){const je=De[Ee-1],Xe=De[Ee],Ue=.18+wt*Math.min(1,je/w0),Je=.18+wt*Math.min(1,Xe/w0),Ze=Me>0?.75:.87,Re=1.62-Ze;s.painted.quad(xe(je,Ze,Ue),xe(je,Re,Ue),xe(Xe,Re,Je),xe(Xe,Ze,Je)),s.painted.quad(xe(je,Ze,0),xe(je,Ze,Ue),xe(Xe,Ze,Je),xe(Xe,Ze,0)),s.painted.quad(xe(Xe,Re,0),xe(Xe,Re,Je),xe(je,Re,Ue),xe(je,Re,0))}qe=null;return}s.painted.obox(Ke,at,ne[0],ne[1],Ie-ce,.12,0,be+.2),qe=null},ue=Te=>{if(W===null)return;const ce=W,Ie=Te;if(Ie-ce>.5){const Ke=I.front+.13,at=oe[0]+ne[0]*((ce+Ie)/2)+Se[0]*Ke,be=oe[1]+ne[1]*((ce+Ie)/2)+Se[1]*Ke,xe=se===2&&Me<0&&Math.abs(ce-4.2)<.01&&Ie===te,De=I.id==="cervantes"&&(xe||Hn(at,be))?wo([s.stucco.idx,s.painted.idx]):void 0,Ee=1.85;s.stucco.obox(at,be,ne[0],ne[1],Ie-ce,.26,-.02,Ee),s.painted.obox(at,be,ne[0],ne[1],Ie-ce+.02,.32,Ee,Ee+.06),s.painted.obox(at,be,ne[0],ne[1],Ie-ce,.2,Ee+.06,Ee+.12),De==null||De();const je=[oe[0]+ne[0]*ce+Se[0]*I.front,oe[1]+ne[1]*ce+Se[1]*I.front],Xe=[oe[0]+ne[0]*Ie+Se[0]*I.front,oe[1]+ne[1]*Ie+Se[1]*I.front];l.push({p:je,q:Xe,n:[-Se[0],-Se[1]],top:Ee+.1})}W=null};for(let Te=0;Te<te;Te+=Pe){const ce=Te+Pe/2,Ie=oe[0]+ne[0]*ce+Se[0]*(I.hw+.06),Ke=oe[1]+ne[1]*ce+Se[1]*(I.hw+.06);let at=!Jt(Ie,Ke)&&!ft(Ie,Ke);for(const Bt of F0)Bt!==I&&Do(Bt,Ie,Ke).d<Bt.hw+.1&&(at=!1);for(const Bt of b0)k0(Bt,Ie,Ke,.05)&&(at=!1);Ie>ut.x0&&Ie<ut.x1&&Ke>ut.z0&&Ke<ut.z1&&(at=!1);const be=I.id==="pool-link"||I.id==="elena-north"&&ce<v1+8.8,xe=I.id==="cervantes"&&Me>0&&Math.abs(tt(c,Ie,Ke)[0])<.72,De=I===w1||I===ga&&(se>0||ce>29.6||ce<(Me>0?18.6:10)),Ee=I.id==="cervantes"&&Me<0&&l0(Ie,Ke);(xe||be||De||Ee)&&(at=!1);const je=I.id==="cervantes"&&Hn(Ie,Ke);at&&!je&&qe===null&&(qe=Te),(!at||je)&&N(Te);const Xe=oe[0]+ne[0]*ce+Se[0]*(I.front+.15),Ue=oe[1]+ne[1]*ce+Se[1]*(I.front+.15);let Je=!Jt(Xe,Ue)&&!ft(Xe,Ue)&&!aa(Xe,Ue,.3);for(const Bt of F0)Bt!==I&&Do(Bt,Xe,Ue).d<Bt.front+.05&&(Je=!1);Math.hypot(Xe+145.08,Ue-52.69)<3.3&&(Je=!1),(De||Ee||be||I.id==="elena-north"&&Me>0&&ce>33||I.id==="cervantes"&&Me>0&&Z+ce>12.5)&&(Je=!1),Je&&W===null&&(W=Te),Je||ue(Te);const Ze=(I.hw+.15+I.front)/2,Re=oe[0]+ne[0]*ce+Se[0]*Ze,Oe=oe[1]+ne[1]*ce+Se[1]*Ze,[$e,bt]=tt(Tt,Re,Oe);!($e>-.8&&$e<4.2&&bt<-.7&&bt>-3)&&at&&!Jt(Re,Oe)&&!aa(Re,Oe,.1)&&Math.round(ce/Pe)%2===0&&u.push({x:Re,z:Oe,nx:Se[0],nz:Se[1],width:I.front-I.hw-.2,lane:I.id,s:Z+ce})}N(te),ue(te)}Z+=te}}s.painted.obox((ut.x0+ut.x1)/2,ut.z1+.1,1,0,ut.x1-ut.x0,.2,0,.5),Vc(s),Sc(s),Pc(o,e);const pt=(I,Z,se=!0,oe="")=>{if(!I.vertexCount)return;const ge=new dt(I.build(),Z);ge.castShadow=se,ge.receiveShadow=!0,ge.name=oe,o.add(ge)};pt(It,gt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),pt(Fe,gt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:B0},surface:`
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
  vec2 centre = axis*(${m0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),pt(a,k1(),!0,"eva-whitewash"),pt(s.stucco,e.stucco,!0,"stucco"),pt(s.painted,e.painted,!0,"painted"),pt(s.glass,e.glass,!1,"glass"),pt(s.timber,e.timber,!0,"timber"),pt(s.timberDark,e.timberDark,!0,"timberDark"),pt(s.ironG,e.ironGreen,!0,"ironG"),pt(s.ironB,e.ironBlack,!0,"ironB"),pt(s.terra,e.terracotta,!0,"terra"),pt(s.eaveClay,e.pot,!0,"eave-course"),pt(s.roof,e.roof,!0,"roof"),pt(s.soffit,e.painted,!1,"soffit"),pt(s.lantern,e.lanternPane,!1,"lantern"),pt(s.pane,e.lanternPane,!1,"lantern-panes");{const I=new Qs(.032,12,8);for(const Z of r){const se=new dt(I,e.bulb);se.position.set(Z.x,Z.y,Z.z),se.scale.set(1,1.35,1),o.add(se)}}if(p0.length){const I=new dt($o(p0),e.ironBlack);I.castShadow=!0,I.receiveShadow=!0,I.name="lantern-iron",o.add(I)}if(es.length){const I=new dt($o(es),e.terracotta);I.castShadow=!0,I.receiveShadow=!0,I.name="tile-mouths",o.add(I)}pt(t,e.junctionStone,!0,"elena-inserts"),pt(Ot,Xc(),!1,"elena-lion-border"),pt(s.ceramic,e.ceramicBlue,!1,"ceramic"),pt(s.awning,e.awning,!0,"awnings"),pt(s.shutterG,e.timberGreen,!0,"shutters-green"),pt(s.coir,e.coir,!1,"doormats"),pt(s.hose,e.hose,!0,"hose"),pt(s.rubber,e.rubber,!1,"rubber");for(const[I,Z]of k.entries()){const se=new dt(Z,I<2?e.painted:e.stucco);se.castShadow=!0,se.receiveShadow=!0,o.add(se)}{const[I,Z]=H(Le,P0/2,0),[se,oe]=H(t0,y0/2,0),ge=ne=>Math.min(Math.hypot(ne[0]-I,ne[1]-Z),Math.hypot(ne[0]-se,ne[1]-oe)),te=sn.slice().sort((ne,Me)=>ge(ne)-ge(Me)).slice(0,24);nt.uStains.value.forEach((ne,Me)=>te[Me]?ne.set(te[Me][0],te[Me][1],te[Me][2],te[Me][3]):ne.set(0,0,0,0))}return{group:o,masses:p,lanterns:n,climbers:l,beds:u,signs:i,bulbs:r}}function i2(){return{stucco:Fa(),stuccoWarm:Fa(new He(1,.97,.92),"stuccoWarm"),painted:Hi(),glass:Ki(),timber:Bs(new He(.3,.15,.07),"timber"),timberDark:Bs(new He(.16,.085,.045),"timberDark"),timberBench:Bs(new He(.11,.07,.045),"timberBench"),ironGreen:ta(new He(.035,.085,.055),"ironGreen"),ironBlack:ta(new He(.018,.018,.02),"ironBlack"),terracotta:Yi(),rubber:Xi(),roof:Zi(),leaves:_n("leaves",.72),bracts:_n("bracts",.6),fronds:_n("fronds",.5),bark:hn(),palmBark:hn(new He(.24,.19,.13),"palmbark"),pot:Qi(),ceramicBlue:fn(null,new He(.55,.62,.78),"ceramicBlue"),ceramicWhite:fn(null,new He(.8,.8,.76),"ceramicWhite"),coping:ec(),steel:sc(),poolTile:ac(),awning:Ji(),lantern:Na(7),lanternPane:rc(),bulb:Na(55),foliageCore:oc(),brass:tc(),lawnLime:gt({key:"elena-rim",surface:`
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
}`}),junctionStone:gt({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. Keep the two flush lids and the E1 aggregate unchanged.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Tt.ox},${Tt.oz});
  vec2 axis = vec2(${Tt.ax},${Tt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${j0[0]} : (course < 2.5 ? ${j0[1]} : ${j0[2]});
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
}`}),lawn:gt({key:"elena-turf",uniforms:{uPoolPlan:{value:m1()}},surface:`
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
}`}),cushion:Xo(new He(.72,.68,.6),"cushion"),lounger:Xo(new He(.75,.74,.72),"loungerframe"),lifeRing:Xo(new He(.75,.12,.06),"lifering"),lifeRingWhite:Xo(new He(.8,.8,.78),"liferingw"),soil:Xo(new He(.12,.08,.05),"soil"),timberGreen:Bs(new He(.035,.11,.06),"timberGreen"),coir:ic(),hose:Xo(new He(.03,.22,.06),"hose"),soilMound:cc()}}function c2(e,t,o){const{water:a,id:s}=t,r=new ht,n=new ht,l=new ht;l.horizontal(a,_i);const u=a.map(([i,h],f)=>{const[p,d]=a[(f+a.length-1)%a.length],[m,w]=a[(f+1)%a.length],b=Math.hypot(w-d,m-p);return(g,v)=>[i+(w-d)*g/b,v,h-(m-p)*g/b]});let c=0;for(let i=0;i<a.length;i++){const h=(i+1)%a.length,f=u[i],p=u[h],d=c+Math.hypot(a[i][0]-a[h][0],a[i][1]-a[h][1]);n.quadUV(f(0,-.4),p(0,-.4),p(0,0),f(0,0),[c,-.4],[d,-.4],[d,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<m.length;w++){const b=m[w-1],g=m[w];r.quadUV(f(...b),p(...b),p(...g),f(...g),[c,0],[d,0],[d,.03],[c,.03])}c=d}for(const[i,h,f]of[[n,o.poolTile,"mosaic"],[r,o.coping,"coping"],[l,nc(t),"water"]]){const p=new dt(i.build(),h);p.name=s+"-"+f,p.receiveShadow=!0,p.castShadow=f==="coping",e.add(p)}}function l2(e,t){const o=new G0;o.name="pool-gardens";const a=[];for(const f of t)c2(o,f,e);const s=[],r=(f,p=.022)=>{const d=new Is(f.map(m=>new V(...m)));s.push(new qs(d,f.length*7,p,10,!1))},n=(f,p)=>{s.push(new q0(.055,.07,.028,16).translate(f,.014,p))};function l(f,p,d){const[m,w]=d,b=p[0]-f[0],g=p[1]-f[1],v=Math.hypot(b,g);for(const S of[-1,1]){const[P,A]=S<0?f:p,k=m+b*S/2,x=w+g*S/2;n(P,A),r([[P,0,A],[P,.59,A],[(P+k)/2,.79,(A+x)/2],[k,.56,x],[k,-.96,x]]),a.push({x:P,z:A,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new zo(v,.028,.1).rotateY(-Math.atan2(g,b)).translate(m,S,w))}for(const f of t)for(const p of f.ladders??[])l(...p);for(const{steps:f}of t){if(!f)continue;const{start:[p,d],forward:[m,w]}=f;for(const b of[-.35,.35]){const g=(S,P)=>[p+S*m-b*w,P,d+S*w+b*m],v=g(-.35,0);n(v[0],v[2]),r([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),a.push({x:v[0],z:v[2],r:.08})}}for(const[f,p]of t.flatMap(d=>d.showers??[]))n(f,p),r([[f,0,p],[f,1.8,p],[f-.03,1.99,p],[f-.19,2.13,p],[f-.33,2.13,p],[f-.36,2.09,p]],.024),s.push(new q0(.031,.068,.046,20).translate(f-.36,2.07,p)),s.push(new q0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,p)),a.push({x:f,z:p,r:.07});const u=[],c=[];for(const[f,p]of t.flatMap(d=>d.covers??[]))u.push(new q0(.14,.14,.008,48).translate(f,.004,p)),c.push(new q0(.012,.012,.003,12).translate(f+.08,.009,p));for(const[f,p]of t.flatMap(d=>d.drains??[])){const d=new ht;d.box(f-.19,0,p-.19,f+.19,.006,p+.19),u.push(d.build()),c.push(new q0(.15,.15,.006,48).translate(f,.009,p));for(const m of[.054,.079,.104,.129])s.push(new jo(m,.004,6,48).rotateX(Math.PI/2).translate(f,.013,p));for(let m=0;m<4;m++)s.push(new zo(.27,.005,.008).rotateY(m*Math.PI/4).translate(f,.014,p));s.push(new q0(.042,.042,.01,24).translate(f,.015,p))}for(const[f,p]of[[u,e.coping],[c,e.ironBlack]]){if(!f.length)continue;const d=new dt($o(f),p);d.receiveShadow=!0,o.add(d)}const i=[],h=[];for(const{centre:f,rings:p}of t)for(const[d,m]of p??[]){const w=Math.atan2(f[0]-d,f[1]-m);n(d,m),s.push(new q0(.025,.031,1.23,12).translate(d,.615,m));const b=g=>g.translate(0,0,.104).rotateY(w).translate(d,.92,m);s.push(new zo(.042,.04,.21).rotateY(w).translate(d+.08*Math.sin(w),1.135,m+.08*Math.cos(w))),i.push(b(new jo(.287,.064,14,56)));for(let g=0;g<4;g++)h.push(b(new jo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),h.push(b(new jo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));a.push({x:d,z:m,r:.13})}for(const[f,p]of[[s,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!f.length)continue;const d=new dt($o(f),p);d.castShadow=d.receiveShadow=!0,o.add(d)}return{group:o,obstacles:a}}function h2(e){const{group:t,obstacles:o}=l2(e,[Mn,zn]),a=new ht,s=new ht;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let l=0;l<10;l++)a.box(n-.228,.062+.04*l,.454,n+.228,.09+.04*l,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const l=new dt(r.build(),n);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,t.add(l)}return o.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:o}}function f2(e,t,o=!1){const s=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,s);const l=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<l;c++)n.beginPath(),n.moveTo(c/l*512,0),n.lineTo(c/l*512,s),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=s*.06,n.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const h=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,h,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+h/2,50,h-6),c+=h+12}}if(o||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,s),n.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,h)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(h*c+1,0,c-2,s),n.fillStyle="#fffced",n.fillText(i,(h+.5)*c,s*.54,c-5))})}const u=new gn(r);return u.colorSpace=ua,u.anisotropy=4,u}function vs(e,t=18){return new s1(e.map(([o,a])=>new a0(o,a)),t)}function u2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new ht,o=64,a=t.vertex([0,-.008,0],[0,-1,0],0,0),s=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[u,c,i]of e){const h=i*Math.PI/180,f=Array.from({length:o},(p,d)=>{const m=2*Math.PI*d/o,w=Math.cos(m),b=Math.sin(m),g=w*u/1e3,v=b*u/1e3;return t.vertex([g,c/1e3,v],[w*Math.sin(h),Math.cos(h),b*Math.sin(h)],g,v)});for(let p=0;p<o;p++){const d=(p+1)%o;r.length?(t.tri(r[p],f[p],f[d]),t.tri(r[p],f[d],r[d])):t.tri(a,f[p],f[d])}r=f}for(let u=0;u<o;u++)t.tri(s,r[(u+1)%o],r[u]);const n=gt({key:"elena-lawn-cover",surface:`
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
}`}),l=new dt(t.build(),n);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function d2(e,t){const o=new G0;o.name="props";const a=[],s=[];for(const v of t.signs){const S=v.h??(v.text.length<=3?.18:.22),P=new o1(v.w,S),A=fn(f2(v.text,v.w,v.darkTiles),new He(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),k=new dt(P,A);k.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),k.lookAt(v.x+v.nx,v.y,v.z+v.nz),o.add(k)}const r=vs([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=vs([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=vs([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=vs([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=vs(c,32),h=i.getIndex().array,f=(c.length-1)*6,p=[],d=[];for(let v=0;v<h.length;v+=f){const S=v+f;p.push(...h.subarray(v,S-6)),d.push(...h.subarray(S-6,S))}i.setIndex(p.concat(d)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,d.length,1);const m=gt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${We.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Le.ox},${Le.oz}), vec2(${Le.cx},${Le.cz})));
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
    }`}),w=(v,S,P,A,k="none",x=!1,E=0)=>{const T=E?new dt(i,[m,e.soil]):new dt(x?l:A?r:n,x?e.ceramicBlue:e.pot);E&&!A&&T.scale.set(.66,.64,.66),T.position.set(v,S+(E?.012*(A?1:.7):.03),P);const U=new dt(u,E?m:e.pot);U.position.set(v,S,P),U.scale.setScalar(A?1:.7),U.receiveShadow=!0,o.add(U),T.rotation.y=v*3.1,T.castShadow=!0,T.receiveShadow=!0,o.add(T);const B=A?.5:x?.55:.31;a.push({x:v,y:S+B+(E&&A?.47-E*.055:A?.45:.26),z:P,r:E&&A?.46:A?.48:.28,n:A?520:180,flower:k,hall:!!E}),s.push({x:v,z:P,r:A?.38:.25})};for(const v of[-1,1]){const[S,P]=H(Le,8.25,v);w(S,We,P,!0,"none",!1,v)}const b=new ht,g=new ht;for(const[v,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,A]=H(Le,v,S),k=(x,E,T,U,B,j,_)=>{const[ae,fe]=H(Le,v+E,S+T);x.obox(ae,fe,Le.ax,Le.az,U,B,We+j,We+_)};k(b,0,0,.677,.395,0,.255),k(g,0,0,.636,.357,.255,.292);for(const x of[-1,1])k(b,x*.33,0,.04,.42,.255,.314),k(b,0,x*.19,.62,.04,.255,.314);s.push({x:P,z:A,r:.25}),a.push({x:P,y:We+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[E,T]=H(Le,v+.24*x,S);a.push({x:E,y:We+.81+x*.23+(S>0?.12:0),z:T,r:.34+.03*x,n:235,hall:!0})}}for(const v of[new dt(b.build(),e.painted),new dt(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",o.add(v);for(const[v,S,P]of[[1.78,-_t+.35,!0],[1.68,_t-.35,!0],[5.6,-_t+.3,!1]]){const[A,k]=H(t0,v,S);w(A,wt,k,P,"none",!P)}for(const v of[-1,1]){const[S,P]=H(Xt,E0-1.72,v*.86);w(S,wt,P,!1,"red")}for(const[v,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(v,0,S,!1,"red");{const v=new ht,[S,P]=H(t0,5.75,_t-.28),A=t0.ax,k=t0.az;for(let E=-2;E<=2;E++)v.obox(S+t0.cx*E*.082,P+t0.cz*E*.082,A,k,1.5,.074,.42,.46);for(const E of[.55,.67,.79])v.obox(S+t0.cx*.17,P+t0.cz*.17,A,k,1.5,.045,E,E+.105);for(const E of[-.65,.65])v.obox(S+A*E,P+k*E,A,k,.06,.4,0,.42),v.obox(S+A*E+t0.cx*.17,P+k*E+t0.cz*.17,A,k,.05,.05,.42,.9);const x=new dt(v.build().translate(0,wt,0),e.timberBench);x.castShadow=!0,x.receiveShadow=!0,o.add(x),s.push({x:S+A*.5,z:P+k*.5,r:.35},{x:S-A*.5,z:P-k*.5,r:.35})}return o.add(u2()),{group:o,balls:a,obstacles:s}}const p2=`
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
}`,m2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function v2(e){const t=new G0;t.name="motes";const o=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)n[d*4]=Math.random(),n[d*4+1]=Math.random(),n[d*4+2]=Math.random(),n[d*4+3]=Math.random();const l=new $0;l.setAttribute("position",new Ma(r,3)),l.setAttribute("aSeed",new Ma(n,4));const u=s.a1-s.a0,c=s.c1-s.c0,i=new ha({vertexShader:p2,fragmentShader:m2,uniforms:{uTime:nt.uTime,uSunColor:nt.uSunColor,tShadow:{value:null},uShadowMat:{value:new x0},uBoxMin:{value:new V(0,s.y0,0)},uBoxSize:{value:new V(u,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:fr,depthWrite:!1,transparent:!0}),h=new ur(l,i);h.frustumCulled=!1;const[f,p]=H(s.f,s.a0,s.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new V(s.f.ax,0,s.f.az),new V(0,1,0),new V(s.f.cx,0,s.f.cz)),h.matrix.setPosition(f,0,p),h.renderOrder=20,t.add(h),o.push(i)}return{group:t,bind:(s,r)=>{const n=s.shadow.map;for(const l of o)l.uniforms.tShadow.value=n?n.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!n}}}async function g2(e,t,o){const a=new G0;a.name="world";const s=i2(),r=()=>new Promise(R=>setTimeout(R,0));t(.05,"Laying the terracotta");const n=Oi(uc(pc)),l=new dt(Tc(D1),n);l.receiveShadow=!0,l.name="ground",a.add(l);{const R=new $0,$=[[1,P0,-Qe,.12],[m0.level.rampLength,P0,.12,Qe],[P0,Zt.a1,-Zt.hw,Zt.hw],[h0.a0,h0.a1+.3,-1.7,h0.hw]],X=[],ee=[];for(const[lt,zt,It,Ot]of $){const Nt=X.length/3;for(const[Et,Gt]of[[lt,It],[zt,It],[zt,Ot],[lt,Ot]]){const[Ft,r0]=H(Le,Et,Gt);X.push(Ft,We,r0)}ee.push(Nt,Nt+2,Nt+1,Nt,Nt+3,Nt+2)}if(R.setAttribute("position",new Ht(X,3)),R.setAttribute("normal",new Ht(X.map((lt,zt)=>zt%3===1?1:0),3)),R.setAttribute("uv",new Ht(new Array(X.length/3*2).fill(0),2)),R.setIndex(ee),R.computeVertexNormals(),R.getAttribute("normal").getY(0)<0){for(let lt=0;lt<ee.length;lt+=3)[ee[lt+1],ee[lt+2]]=[ee[lt+2],ee[lt+1]];R.setIndex(ee),R.computeVertexNormals()}const Ye=new dt(R,n);Ye.receiveShadow=!0,a.add(Ye)}await r();const u=new ht,c=(R,$,X,ee,_e,Ye,lt=Ye)=>{const zt=(It,Ot,Nt)=>{const[Et,Gt]=H(R,It,Ot);return[Et,Nt,Gt]};u.quad(zt($,ee,Ye),zt($,_e,Ye),zt(X,_e,lt),zt(X,ee,lt))},i=-1.075;c(Tt,0,w0,i,.02,0,wt);const[h,f]=H(Tt,0,i),[p,d]=H(Tt,w0,i),m=[-Tt.cx,0,-Tt.cz];u.tri(u.vertex([h,0,f],m,0,0),u.vertex([p,wt,d],m,w0,wt),u.vertex([p,0,d],m,w0,0)),j0.forEach((R,$)=>c(Tt,R,j0[$+1]??w0,.02,.78,wt*($+1)/j0.length)),a.add(Wc(s,n)),a.add(qc(s)),a.add(Dc(s,n)),a.add(Gc(s,o.foliageDensity)),c(Tt,w0,r1,-1.12,1.12,wt);const w=(R,$=!1)=>{const X=lt=>tt(Tt,...H(t0,lt,R))[1],ee=$?y0:(-1.12-X(0))/(X(1)-X(0)),[_e,Ye]=H(t0,ee,R);return[_e,wt+($?.001:0),Ye]};u.quad(w(-_t),w(_t),w(_t,!0),w(-_t,!0)),c(I0,0,St.end,-.64,St.across[0],0,.5),St.risers.forEach((R,$)=>c(I0,R+Go,St.risers[$+1]??St.end,St.across[0],St.across[1],.5*($+1)/St.risers.length)),a.add(Lc(s));const b=F0.find(R=>R.id==="miguel-inner");for(let R=1;R<b.pts.length;R++){const[$,X]=b.pts[R-1],[ee,_e]=b.pts[R],Ye=jt([$,X],[ee-$,_e-X]);c(Ye,-.07,Math.hypot(ee-$,_e-X)+.07,-1.15,1.15,wt+5e-4*R)}const g=(R,$)=>{const[X,ee]=H(Xt,-.35,R);if($)return[X,wt+.002,ee];const Ye=(-1.5-tt(c0,X,ee)[1])/(Xt.ax*c0.cx+Xt.az*c0.cz);return[X+Xt.ax*Ye,wt,ee+Xt.az*Ye]};u.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),g1.draw(u);const v=new dt(u.build(),n);v.receiveShadow=!0,v.name="cervantes-upper-lane",a.add(v),t(.2,"Raising the walls");const S=r2(s);S.signs.push(...Wr),a.add(S.group),a.add(hc(s,o.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const P=h2(s);a.add(P.group);const A=d2(s,S);a.add(A.group),await r();const k=[...P.obstacles,...A.obstacles],x=(R,$)=>{if(bc(R,$))return!1;const[X,ee]=tt(Le,R,$);if(X>=Zt.a1-.34&&X<=h0.a1&&Math.abs(ee)<h0.hw)return!1;const _e=X>P0-.55?1.15:Qe;let Ye=X>=-1.38&&X<Zt.a1-.34&&Math.abs(ee)<_e-.22;if(Kn(X,ee,.22)&&(Ye=!0),X>=0&&X<Zt.a1&&Math.abs(ee)<Qe&&!Ye)return!1;for(const qt of F0){const Fe=Do(qt,R,$);Fe.d<=qt.hw-.05&&Fe.s>=qt.walk[0]&&Fe.s<=qt.walk[1]&&(Ye=!0)}if(!Ye)for(const qt of b0)k0(qt,R,$,-.22)&&(Ye=!0);!Ye&&R>ut.x0+.25&&R<ut.x1&&$>ut.z0+.25&&$<ut.z1-.25&&(Ye=!0),!Ye&&R>-137.65&&R<-119.7&&$>85.8&&$<99.3&&(Ye=Zn(R,$)||R>-137.58+Math.max(0,$-89.43)*.45&&R<-121&&$>86.3&&$<98);const[lt,zt]=tt(_s,R,$);lt>=-.56&&lt<Io-.22&&Math.abs(zt)<.31&&(Ye=!0);const[It,Ot]=tt(I0,R,$);if(It>=0&&It<St.end&&(Ot<-.6||Ot>St.across[1])&&Math.abs(Ot)<1.4||It>2.4&&It<3.7&&Math.abs(Ot)>.61&&Math.abs(Ot)<1.4||(Ye=Er(R,$)||Pi(R,$)||Da(R,$)||(Ir(R,$)??Ye),Pr(R,$)||!Ye&&!Sr(R,$))||$>89&&$<101&&R<-134&&R>-140&&(io(R,$,sa)||gr(R,$,sa)<.22))return!1;const[Nt,Et]=tt(Xt,R,$);if(Nt>E0-1.39&&Nt<E0-.78&&Math.abs(Et)>.8&&Math.abs(Et)<1.8||Nt>-.78&&Nt<.1&&Math.abs(Et)>.63&&Math.abs(Et)<1.9)return!1;const[Gt,Ft]=tt(i0,R,$);if(Gt>-1&&Gt<.4&&Math.abs(Ft)>.51&&Math.abs(Ft)<3.9)return!1;const[r0,o0]=tt(t0,R,$);if(Math.abs(r0-y0+.15)<.36&&Math.abs(o0)>.9&&Math.abs(o0)<_t+.3||r0>L0-.48&&r0<L0+.15&&Math.abs(o0)>1.14&&Math.abs(o0)<1.94||Ii(R,$,.38)||Ci(R,$,.38))return!1;for(const qt of k)if(Math.hypot(R-qt.x,$-qt.z)<qt.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const E=Bc(s,S,o.foliageDensity,(R,$,X)=>aa(R,$,X),A.balls);a.add(E.group);const T=mc(E.group,s,o.foliageDensity);for(const R of E.obstacles)k.push(R);await r();const U=[];for(const R of S.lanterns.filter($=>$.hanging)){const $=new dr(16761993,1.3,6.5,2);$.position.set(R.x,R.y-.9,R.z),$.castShadow=!1,a.add($),U.push($)}const B=[];{const[R,$]=H(Le,P0/2,0);B.push([R,$,Le.ax,Le.az,P0/2,Qe,lo,2.4]);const[X,ee]=H(t0,(y0+L0)/2,0),[_e,Ye]=H(Xt,E0/2,0);B.push([_e,Ye,Xt.ax,Xt.az,E0/2,1.27,V0,1.5]),B.push([X,ee,t0.ax,t0.az,(y0-L0)/2,_t,V0,2.2])}ls("covered passages",B.length,nt.uCoverA.value.length),B.forEach((R,$)=>{nt.uCoverA.value[$].set(R[0],R[1],R[2],R[3]),nt.uCoverB.value[$].set(R[4],R[5],R[6],R[7])});const j=B.map(R=>({cx:R[0],cz:R[1],ax:R[2],az:R[3],halfLen:R[4]+1.2,halfWidth:R[5]+.2,height:R[6]+.2,density:.2}));{const R=Zt.a0,$=h0.a1,[X,ee]=H(Le,(R+$)/2,0);j.push({cx:X,cz:ee,ax:Le.ax,az:Le.az,halfLen:($-R)/2,halfWidth:Zt.hw+.2,height:3.6,density:.18})}ls("shaft air boxes",j.length,Kt.air);const _=(R,$)=>{for(const X of B){const ee=R-X[0],_e=$-X[1],Ye=ee*X[2]+_e*X[3],lt=-ee*X[3]+_e*X[2];if(Math.abs(Ye)<X[4]&&Math.abs(lt)<X[5]+.1)return Math.min(1,(X[4]-Math.abs(Ye))/2)}return 0},ae=(R,$)=>{for(const _e of A1.mats){const Ye=R-_e.x,lt=$-_e.z,zt=Math.cos(_e.angle),It=Math.sin(_e.angle);if(Math.abs(zt*Ye+It*lt)<_e.along&&Math.abs(-It*Ye+zt*lt)<_e.across)return"pebble"}const[X,ee]=tt(Le,R,$);if(Kn(X,ee)&&Math.abs(ee)>Qe)return"tile";if(X>0&&X<1.65&&ee>.12&&ee<Qe)return"rubber";for(const _e of b0)if(k0(_e,R,$)&&_e.kind===2)return"glaze";if(Da(R,$)&&i1(R,$)[0]>=.15)return"tile";if(Zn(R,$)||$>85&&R>-139)return"deck";for(const _e of F0)if(Do(_e,R,$).d<_e.hw&&_e.kind===2)return"glaze";return"tile"},fe=v2([{f:Le,a0:.2,a1:P0,c0:-Qe+.05,c1:Qe-.05,y0:We+.1,y1:lo-.1,n:1400},{f:Le,a0:P0,a1:h0.a1,c0:-1.7,c1:h0.hw,y0:We+.1,y1:3.3,n:1600}]);a.add(fe.group),e.add(a),t(1,"Ready");const ie=[...E.emitters,{x:Qn[0],z:Qn[1],kind:"pool"},{x:Jn[0],z:Jn[1],kind:"pool"}];return{group:a,sections:T,mats:s,arch:S,walkable:x,groundY:b1,surfaceAt:ae,coverAt:_,airs:j,lights:U,emitters:ie,motes:fe}}const w2=2.1,Ya=3.8,x2=.75;class b2{constructor(t){ze(this,"x",0);ze(this,"z",0);ze(this,"yaw",0);ze(this,"pitch",0);ze(this,"eye",1.62);ze(this,"y",0);ze(this,"vx",0);ze(this,"vz",0);ze(this,"phase",0);ze(this,"crouchT",0);ze(this,"yawVel",0);ze(this,"dip",0);ze(this,"lastGround",0);ze(this,"onStep",null);ze(this,"speed",0);this.env=t}teleport(t,o,a,s,r){this.x=t,this.z=o,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,o),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,o,a){var A;this.yaw+=o.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-o.lookDY)),this.yawVel=this.yawVel*.85+o.lookDX/Math.max(t,.001)*.15;const s=o.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,t*8);const r=o.crouch?x2:o.run?Ya:w2,n=Math.sin(this.yaw),l=-Math.cos(this.yaw),u=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*o.move.y+u*o.move.x,h=l*o.move.y+c*o.move.x;const f=Math.hypot(i,h);f>1&&(i/=f,h/=f);const p=i*r,d=h*r,m=f>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*m),this.vz+=(d-this.vz)*Math.min(1,t*m);const w=this.x,b=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<g;k++){const x=this.vx*t/g,E=this.vz*t/g,T=this.x+x,U=this.z+E;this.env.walkable(T,U)?(this.x=T,this.z=U):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,U)?(this.z=U,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-w,this.z-b);this.speed=t>0?v/t:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const P=this.phase;this.phase+=v*(o.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(t,o,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=o,n=Math.min(1,this.speed/Ya),l=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),h=Math.sin(this.yaw);t.position.set(this.x+i*u,this.y+s+l+c-this.dip*r,this.z+h*u),t.rotation.order="YXZ";const f=Ct.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,f)}}function Xa(e,t,o=!1){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let l=0,u=0,c=0;for(let i=0;i<a;i++){const h=Math.random()*2-1;o?(l=.99765*l+h*.099,u=.963*u+h*.2965,c=.57*c+h*1.0526,n[i]=(l+u+c+h*.1848)*.18):n[i]=h}}return s}function Za(e,t,o){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let l=0;l<a;l++){const u=l/e.sampleRate;n[l]=(Math.random()*2-1)*Math.pow(1-u/t,3)*.5}for(const l of o){const u=Math.floor((l+r*.0031)*e.sampleRate);u<a&&(n[u]+=.6*(1-l/t))}}return s}class y2{constructor(t){ze(this,"ctx",null);ze(this,"master");ze(this,"dry");ze(this,"wetIn");ze(this,"wetOut");ze(this,"passageSend");ze(this,"courtSend");ze(this,"noise");ze(this,"pink");ze(this,"cicadas",[]);ze(this,"pools");ze(this,"poolGain");ze(this,"poolPanner");ze(this,"outside");ze(this,"nextSong",0);ze(this,"nextVoice",0);ze(this,"birds");ze(this,"whistle");ze(this,"enabled",!0);this.pools=t.filter(o=>o.kind==="pool"),this.birds=t.filter(o=>o.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t;this.ctx=o,o.resume(),this.noise=Xa(o,3),this.pink=Xa(o,6,!0);const a=o.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=o.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=o.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,o.currentTime,.18),this.master.connect(a).connect(s).connect(o.destination),this.dry=o.createGain(),this.dry.connect(this.master),this.outside=o.createGain(),this.outside.connect(this.dry),this.wetIn=o.createGain(),this.wetOut=o.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=o.createConvolver();r.buffer=Za(o,.75,[.009,.018,.027,.041,.055]);const n=o.createConvolver();n.buffer=Za(o,1.3,[.03,.07]),this.passageSend=o.createGain(),this.courtSend=o.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),o.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,o=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=o,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,o,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=t,n.positionY.value=o,n.positionZ.value=a,n}beds(){const t=this.ctx;{const s=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=t.createGain();n.gain.value=.016;const l=t.createOscillator();l.frequency.value=.07;const u=t.createGain();u.gain.value=.009,l.connect(u).connect(n.gain),l.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const u=t.createGain();u.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(u.gain);const h=t.createGain();h.gain.value=420,c.connect(h).connect(l.frequency),c.start(),this.loop(this.pink,n).connect(l).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const o=this.birds,a=[];for(const s of o)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const l=t.createGain();l.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,u.connect(c).connect(l.gain),u.start();const i=t.createGain();i.gain.value=0;const h=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(l).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const n=t.createOscillator();n.frequency.value=.6;const l=t.createGain();l.gain.value=300,n.connect(l).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,o){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(h=>{const f=Math.hypot(t-h.x,o-h.z);return f>5&&f<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const l=this.panner(n.x,4.4,n.z,8,.65);l.connect(this.outside);const u=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(h,f,p,d,m)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const b=h*(.9+Math.random()*.2);w.frequency.setValueAtTime(f*u,c),w.frequency.exponentialRampToValueAtTime(p*u,c+b*.32),w.frequency.exponentialRampToValueAtTime(d*u,c+b*.86),w.frequency.exponentialRampToValueAtTime(d*u*.92,c+b);const g=a.createGain();g.gain.setValueAtTime(0,c);const v=m*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,c+.012),g.gain.exponentialRampToValueAtTime(v*.65,c+b*.62),g.gain.linearRampToValueAtTime(0,c+b),w.connect(g).connect(l),w.start(c),w.stop(c+b),c+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const h=3+Math.floor(Math.random()*4);for(let f=0;f<h;f++){const p=3420-f*95;i(.062,p,p*1.15,p*.75,.012-f*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,o,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const l=s.createBiquadFilter(),u=s.createBiquadFilter(),c=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,o/5))*(.94+Math.random()*.12);let h=.06;switch(t){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,h=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,h=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,h=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,h=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,h=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+h),n.playbackRate.value=.94+Math.random()*.12,n.connect(l).connect(u).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,h+.02),t==="pebble")for(let f=1;f<3;f++){const p=s.createBufferSource();p.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,r+f*.025),d.gain.linearRampToValueAtTime(.12*i,r+f*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+f*.025+.04),p.connect(l),p.connect(d).connect(this.dry),p.start(r+f*.025,Math.random()*2,.05)}}update(t,o,a,s,r,n){if(!this.ctx)return;const l=this.ctx,u=l.listener,c=l.currentTime;u.positionX&&(u.positionX.setTargetAtTime(t,c,.05),u.positionY.setTargetAtTime(o,c,.05),u.positionZ.setTargetAtTime(a,c,.05),u.forwardX.setTargetAtTime(Math.sin(s),c,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((f,p)=>{const d=Math.max(0,Math.sin(n*(.09+p*.013)+p*2.1));f.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),c,.5)});let i=1/0,h;for(const f of this.pools){const p=Math.hypot(t-f.x,a-f.z);p<i&&(i=p,h=f)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,a)}}const R1=jt([-100.46,74.56],[45.08,-26.42]),M2=(e,t)=>H(R1,e,t),L2=(e,t)=>tt(R1,e,t),z2={x0:-125,x1:-46,z0:38,z1:154};function Ko(e,t,o,a,s,r,n){const[l,u]=M2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:l,z:u,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Xs=[Ko("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ko("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ko("E2B","Eva · bench",2727,38.4,0,235,-20),Ko("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ko("E2D","Eva · paving",2732,18.8,0,218,-45),Ko("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Zs,Ka]=N1.find(e=>e.id==="jorge").points,S2=jt([Zs[0],Zs[1]],[Ka[0]-Zs[0],Ka[1]-Zs[1]]),k2=(e,t)=>H(S2,e,t),P2={x0:-140,x1:-15,z0:100,z1:198};function Jo(e,t,o,a,s,r,n,l){const[u,c]=k2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:u,z:c,yaw:r,pitch:n,fov:62,note:l}}const Ks=[Jo("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Jo("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Jo("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Jo("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Jo("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Jo("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],A2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),E2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],D2={x0:-130,x1:49,z0:90,z1:245},Js=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...E2,...A2],Rt=e=>document.getElementById(e);function gs(e,t){Rt("loader-bar").style.width=Math.round(e*100)+"%",Rt("loader-text").textContent=t}function ia(e){const t=Rt("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Rt("loader").hidden=!0}const T2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function q2(e,t){if(k0(b0[1],e,t)||k0(b0[2],e,t))return"Calle Elena · covered walkway";if(k0(b0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>ut.x0&&e<ut.x1&&t>ut.z0&&t<ut.z1)return"North pool";let o="",a=9;for(const s of F0){const r=Do(s,e,t).d;r<a&&(a=r,o=s.name)}return o}async function C2(){var qe;const e=Hr(),t=Js.find(W=>{var N;return W.id===((N=e.cam)==null?void 0:N.toUpperCase())}),o=Xs.find(W=>{var N;return W.id===((N=e.cam)==null?void 0:N.toUpperCase())}),a=Ks.find(W=>{var N;return W.id===((N=e.cam)==null?void 0:N.toUpperCase())}),s=o?Xs[0]:a?Ks[0]:t?Js[0]:Xn[0];!o&&!t&&!a&&vc();{const W=new URLSearchParams(location.search);W.get("el")&&(ns.el=Number(W.get("el"))),W.get("az")&&(ns.az=Number(W.get("az")))}ps&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Rt("view"),n=new Ua(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:ps&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Ua.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let l;try{l=new di(r,()=>n.value)}catch(W){ia("WebGL 2 is required. "+W.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){ia("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const u=l.renderer,c=new la,i=new pr(62,16/9,.05,400);c.add(i),gs(.05,"Lighting the sky");const h=new bi(u);c.add(h.dome);const f=new mr(16777215,1);f.castShadow=!0,c.add(f,f.target),l.sun=f;const p=new vr(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let d=s.shafts??1;l.viewEV=s.ev??0;let m=qa(n.value.time);const w=()=>{m=qa(n.value.time),f.color.copy(m.colour),f.intensity=nt.uSunIntensity.value,l.sunColor.copy(m.colour).multiplyScalar(nt.uSunIntensity.value/7),l.shaftGain=(n.value.time==="golden"?3.45:1)*d,l.flare=n.value.time==="midday"?.5:1,gc(f,m.dir,No[n.value.quality].shadowSize,o?z2:a?P2:t&&D2),u.shadowMap.needsUpdate=!0,h.refreshEnvironment(c);const W=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),N=nt.uSunIntensity.value*Math.pow(W,.6)*.42*(1+.9*nt.uSkyWarm.value);nt.uGroundBounce.value.setRGB(m.colour.r*.4*N,m.colour.g*.26*N,m.colour.b*.17*N)},b=No[n.value.quality];l.setQuality(b);const g=()=>Math.min(window.devicePixelRatio||1,2),v=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[W,N]=v();l.fit(W,N,e.w?1:g()),i.aspect=W/N,i.fov=W<N?78:62,i.updateProjectionMatrix()};S(),w(),gs(.15,o?"Building Eva and Teodoro":a?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await T2();const P=o||a||t?null:wc().catch(W=>(console.warn("Miguel banana unavailable",W),null)),A=o?(await kn(async()=>{const{buildEva:W}=await import("./index-IrIW_fxl.js");return{buildEva:W}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await kn(async()=>{const{buildJorge:W}=await import("./index-CRuLvkNm.js");return{buildJorge:W}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await kn(async()=>{const{buildCoast:W}=await import("./index-CQmXkX1y.js");return{buildCoast:W}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await g2(c,(W,N)=>gs(.15+.7*W,N),b),k=await P;k&&((qe=A.group.getObjectByName("W1"))==null||qe.add(k)),l.setAirBoxes(A.airs),u.shadowMap.needsUpdate=!0;const x=new b2({walkable:A.walkable,groundY:A.groundY});function E(W=!1){var N;(N=A.sections)!=null&&N.update(x.x,x.z,W)&&(u.shadowMap.needsUpdate=!0)}const T=new y2(A.emitters);T.setEnabled(n.value.sound);const U=o??a??t??Br(e.cam),B=(W,N=!0)=>{x.teleport(W.x,W.z,W.yaw,W.pitch,W.y),E(!0);const ue=W.time??"golden";N&&(l.viewEV=W.ev??0);const Te=W.sunEl??NaN,ce=W.sunAz??NaN,Ie=N?W.warm??0:nt.uSkyWarm.value,Ke=!(Object.is(Po.el,Te)&&Object.is(Po.az,ce))||Ie!==nt.uSkyWarm.value;if(nt.uSkyWarm.value=Ie,N&&(d=W.shafts??1,l.shaftGain=(n.value.time==="golden"?3.45:1)*d,Po.el=Te,Po.az=ce),N&&(!e.time&&n.value.time!==ue||Ke)){e.time||(n.value.time=ue),w();const be=document.getElementById("s-time");be&&(be.value=ue)}if(l.glareWorld=null,l.glareAmt=0,N&&W.glare){x.apply(i,0,0),i.updateMatrixWorld();const xe=new V(W.glare[0]*2-1,W.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();l.glareWorld=i.position.clone().addScaledVector(xe,11),l.glareAmt=W.glare[2]}const at=Rt("compare");at.src="photos-ref/"+W.photo+".jpg"};B(U??s,!!U),x.apply(i,0,0),gs(.92,"Compiling shaders"),await u.compileAsync(c,i),gs(1,"Ready"),Rt("loader").hidden=!0;let j=e.autostart||!e.hud?"play":"title",ae=!!U&&(!e.hud||e.autostart)&&!e.hud;const fe=new Set,ie={move:new a0,run:!1,crouch:!1,lookDX:0,lookDY:0};let R=!1,$=!1;const X={id:-1,x:0,y:0,cx:0,cy:0},ee={id:-1,x:0,y:0};let _e=!1,Ye=0,lt=0;const zt=.0022,It=Rt("hud"),Ot=Rt("panel"),Nt=Rt("title"),Et=W=>{const N=Rt("toast");N.textContent=W,N.classList.add("show"),clearTimeout(Et.h),Et.h=window.setTimeout(()=>N.classList.remove("show"),1800)},Gt=W=>{j=W,Nt.hidden=W!=="title",It.hidden=W==="title"||!e.hud,Ot.hidden=W!=="pause",W!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Gt(j);const Ft=()=>{j==="play"&&n.value.sound&&T.start()};window.addEventListener("click",Ft),window.addEventListener("pointerdown",Ft),window.addEventListener("touchend",Ft,{passive:!0});const r0=()=>{if(!(ps||!e.hud))try{const W=r.requestPointerLock();W&&typeof W.catch=="function"&&W.catch(()=>{})}catch{}};Rt("explore").addEventListener("click",()=>{ae=!1,Gt("play"),r0()});const o0=()=>Gt("pause");Rt("title-gear").addEventListener("click",o0),Rt("btn-pause").addEventListener("click",o0),Rt("panel-close").addEventListener("click",()=>Gt(Nt.hidden||j!=="title"?"play":"title")),Rt("btn-resume").addEventListener("click",()=>{Gt("play"),r0()}),Rt("btn-restart").addEventListener("click",()=>{B(s),Gt("play"),r0(),Et(o?"Back at the Eva lawn":a?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!ps&&Gt("pause")}),r.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&r0()}),window.addEventListener("keydown",W=>{var N,ue;W.repeat||Ft(),fe.add(W.code),W.code==="Escape"&&(j==="pause"?(Gt("play"),r0()):j==="play"&&Gt("pause")),j==="play"&&(W.code==="KeyF"&&!W.shiftKey&&(n.set("flashlight",!n.value.flashlight),Et(n.value.flashlight?"Torch on":"Torch off")),W.code==="KeyF"&&W.shiftKey&&((ue=(N=document.documentElement).requestFullscreen)==null||ue.call(N)),W.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Et(n.value.bounce?"Bounced light on":"Bounced light off")),W.code==="KeyC"&&(R=!R),W.code==="KeyP"&&I())}),window.addEventListener("keyup",W=>fe.delete(W.code)),window.addEventListener("blur",()=>fe.clear()),document.addEventListener("mousemove",W=>{j==="play"&&(document.pointerLockElement===r?(ie.lookDX+=W.movementX*zt,ie.lookDY+=W.movementY*zt):_e&&(ie.lookDX+=(W.clientX-Ye)*zt*1.4,ie.lookDY+=(W.clientY-lt)*zt*1.4,Ye=W.clientX,lt=W.clientY))}),r.addEventListener("mousedown",W=>{_e=!0,Ye=W.clientX,lt=W.clientY}),window.addEventListener("mouseup",()=>_e=!1);const qt=Rt("stick"),Fe=qt.querySelector("i");qt.addEventListener("touchstart",W=>{const N=W.changedTouches[0],ue=qt.getBoundingClientRect();X.id=N.identifier,X.cx=ue.left+ue.width/2,X.cy=ue.top+ue.height/2,X.x=(N.clientX-X.cx)/(ue.width/2),X.y=(N.clientY-X.cy)/(ue.height/2),W.preventDefault()},{passive:!1});const yt=W=>{for(const N of Array.from(W.changedTouches))if(N.identifier===X.id){const ue=qt.getBoundingClientRect();let Te=(N.clientX-X.cx)/(ue.width/2),ce=(N.clientY-X.cy)/(ue.height/2);const Ie=Math.hypot(Te,ce);Ie>1&&(Te/=Ie,ce/=Ie),X.x=Te,X.y=ce,Fe.style.transform="translate("+Te*34+"px,"+ce*34+"px)"}else N.identifier===ee.id&&(ie.lookDX+=(N.clientX-ee.x)*.0048,ie.lookDY+=(N.clientY-ee.y)*.0048,ee.x=N.clientX,ee.y=N.clientY);W.preventDefault()},Pt=W=>{for(const N of Array.from(W.changedTouches))N.identifier===X.id&&(X.id=-1,X.x=X.y=0,Fe.style.transform=""),N.identifier===ee.id&&(ee.id=-1)};r.addEventListener("touchstart",W=>{if(j!=="play")return;const N=W.changedTouches[0];ee.id<0&&(ee.id=N.identifier,ee.x=N.clientX,ee.y=N.clientY),W.preventDefault()},{passive:!1}),window.addEventListener("touchmove",yt,{passive:!1}),window.addEventListener("touchend",Pt),window.addEventListener("touchcancel",Pt),Rt("btn-crouch").addEventListener("click",()=>R=!R),Rt("btn-run").addEventListener("click",()=>{$=!$,Rt("btn-run").classList.toggle("on",$)}),Rt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const f0=[["exposure",W=>(W>=0?"+":"")+W.toFixed(1)+" EV"],["bodycam",W=>Math.round(W*100)+"%"],["motion",W=>Math.round(W*100)+"%"],["sharpness",W=>Math.round(W*100)+"%"]];for(const[W,N]of f0){const ue=Rt("s-"+W),Te=Rt("o-"+W);ue.value=String(n.value[W]),Te.textContent=N(Number(ue.value)),ue.addEventListener("input",()=>{n.set(W,Number(ue.value)),Te.textContent=N(Number(ue.value))})}const mt=Rt("s-quality"),Yt=()=>mt.querySelectorAll("button").forEach(W=>W.classList.toggle("on",W.dataset.q===n.value.quality));Yt(),mt.querySelectorAll("button").forEach(W=>W.addEventListener("click",()=>{const N=W.dataset.q;n.set("quality",N),l.setQuality(No[N]),S(),w(),Yt(),Et(No[N].label)}));const l0=Rt("s-time");l0.value=n.value.time,l0.addEventListener("change",()=>{n.set("time",l0.value),w()});const Jt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[W,N]of Jt){const ue=Rt(W);ue.checked=!!n.value[N],ue.addEventListener("change",()=>n.set(N,ue.checked))}n.on((W,N)=>{for(const[ue,Te]of Jt)Te===N&&(Rt(ue).checked=!!W[Te]);N==="sound"&&(T.setEnabled(W.sound),W.sound&&T.start())});const ft=Rt("photo-views");for(const W of[...Xn,...Js,...Ks,...Xs]){const N=document.createElement("button");N.innerHTML="<b>"+W.id+"</b>"+W.label,N.title=W.note+" ("+W.photo+")",N.addEventListener("click",()=>{if(Xs.includes(W)!==!!o||Js.includes(W)!==!!t||Ks.includes(W)!==!!a){const ue=new URL(location.href);ue.searchParams.set("cam",W.id),location.assign(ue);return}B(W),Gt("play"),r0()}),ft.appendChild(N)}const pt=Rt("t-compare");pt.addEventListener("change",()=>Rt("compare").hidden=!pt.checked);const I=()=>{l.render(c,i,{time:performance.now()/1e3,dt:1/60});const W=r.toDataURL("image/jpeg",.92),N=document.createElement("a"),ue=new Date,Te=ce=>String(ce).padStart(2,"0");N.download="villacana-"+ue.getFullYear()+"-"+Te(ue.getMonth()+1)+"-"+Te(ue.getDate())+"T"+Te(ue.getHours())+"-"+Te(ue.getMinutes())+"-"+Te(ue.getSeconds())+".jpg",N.href=W,N.click(),Et("Still saved")};Rt("btn-save").addEventListener("click",I),window.addEventListener("resize",S);let Z=performance.now(),se=0,oe=0,ge=0,te=0,ne="",Me=0;const Se={camera:i,pipeline:l,scene:c,store:n,world:A,player:x,frames:0,fps:0,openPanel:o0,goHero:B};window.__pilot=Se;const Pe=W=>{const N=Math.min(.1,(W-Z)/1e3);Z=W;const ue=W/1e3;nt.uTime.value=ue;const Te=n.value;if(nt.uBounce.value+=((Te.bounce?1:0)-nt.uBounce.value)*Math.min(1,N*6),p.intensity=Te.flashlight?14:0,j==="play"&&!ae){const ce=Ie=>fe.has(Ie)?1:0;ie.move.set(ce("KeyD")-ce("KeyA")+X.x,ce("KeyW")+ce("ArrowUp")-ce("KeyS")-ce("ArrowDown")-X.y),ie.lookDX+=(ce("ArrowRight")-ce("ArrowLeft"))*N*1.8,ie.run=fe.has("ShiftLeft")||fe.has("ShiftRight")||$||Math.hypot(X.x,X.y)>.95,ie.crouch=R,x.update(N,ie,Te.motion)}else j==="title"&&(ie.lookDX=Math.sin(ue*.15)*6e-4,ie.lookDY=0,ie.move.set(0,0),x.update(N,ie,Te.motion));if(ie.lookDX=0,ie.lookDY=0,x.apply(i,ae?0:Te.motion,ue),E(),h.follow(i),T.update(i.position.x,i.position.y,i.position.z,x.yaw,A.coverAt(x.x,x.z),ue),j==="play"&&e.hud){const ce=o?"Eva · Teodoro · provisional":a?"Jorge · provisional":t?"Paseo · provisional":q2(x.x,x.z);ce!==ne&&(ne=ce,Me=ue,Rt("place").textContent=ce),Rt("place").style.opacity=ue-Me<3.5?"1":"0"}A.motes.group.visible=Te.shafts,A.motes.bind(f,l.height/(2*Math.tan(i.fov*Math.PI/360))),l.render(c,i,{time:ue,dt:N}),se++,te++,ge+=N,ge>1&&(oe=te/ge,te=0,ge=0),Se.frames=se,Se.fps=Math.round(oe),requestAnimationFrame(Pe)};x.onStep=W=>T.step(A.surfaceAt(x.x,x.z),W,ie.crouch),requestAnimationFrame(Pe)}C2().catch(e=>ia(String(e&&e.message?e.message:e)));export{ht as M,R1 as a,v2 as b,S2 as c,k2 as d,u1 as e,l2 as f,i2 as g,io as h,gr as i,L2 as l,Be as m,va as p,Ut as r,tt as t,u0 as x};
