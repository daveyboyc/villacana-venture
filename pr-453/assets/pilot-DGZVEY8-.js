const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BnjDOoXc.js","./asset-r0oZAWzA.js","./RoundedBoxGeometry-BqKS22ci.js","./skeleton-DFbt8Vyp.js","./materials-DzRTmVqs.js","./materials-UxG7qVTZ.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-DEePgDUS.js","./junction_lawns-CobQDYWF.js","./index-C8x9Dtjn.js","./jorge-lane-DpB79ScW.js","./pool-levels-B_PmOpuH.js","./index-B4l8q0jg.js","./smooth-path-G8bciYKI.js","./paseo-details-CeRZVqqh.js","./catalog-CG_VdnFn.js"])))=>i.map(i=>d[i]);
var U1=Object.defineProperty;var $1=(e,t,o)=>t in e?U1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Me=(e,t,o)=>$1(e,typeof t!="symbol"?t+"":t,o);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as s1,a as At,g as ds,l as B1,m as is,c as to,d as za,n as y0,e as gs,w as b0,f as ks,G as H1,h as Xn,i as a0,j as hn,k as ho,o as ka,s as O1,_ as Dn}from"./middle_pool-DEePgDUS.js";import{V as q0,C as Xe,b as N,D as Y1,R as ua,H as bn,B as Z0,F as Kt,O as X1,S as pa,M as mt,c as ma,W as n1,L as Ws,d as h0,e as M0,U as Kn,f as K1,g as Z1,N as J1,h as Q1,P as er,i as tr,j as or,k as Gt,I as uo,l as sr,m as nr,n as ar,o as rr,p as yn,q as a1,r as r1,s as ir,t as cr,u as J0,G as V0,v as Mn,w as Pa,a as lr,x as va,y as Fs,Q as Go,z as Eo,A as hr,E as fr,J as dr,K as ga,T as L0,X as Vo,Y as i1,Z as ur,_ as nn,$ as To,a0 as bs,a1 as pr,a2 as mr,a3 as js,a4 as Bo,a5 as c1,a6 as vr,a7 as Aa,a8 as gr,a9 as wr,aa as xr,ab as br,ac as yr,ad as Mr}from"./asset-r0oZAWzA.js";import{c as k0,a as Sn,d as Ea,b as qn,e as Do,l as Ta,f as an}from"./junction_lawns-CobQDYWF.js";function rn(e){let t=0;for(let o=0;o<e.length;o++){const a=e[o],s=e[(o+1)%e.length];t+=a[0]*s[1]-s[0]*a[1]}return t/2}function mo(e,t,o){let a=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const n=o[s][0],h=o[s][1],l=o[r][0],c=o[r][1];h>t!=c>t&&e<(l-n)*(t-h)/(c-h)+n&&(a=!a)}return a}function l1(e,t,o,a,s,r){const n=s-o,h=r-a,l=n*n+h*h;let c=l>0?((e-o)*n+(t-a)*h)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(o+c*n),t-(a+c*h))}function Sr(e,t,o){let a=1/0;for(let s=0;s+1<o.length;s++)a=Math.min(a,l1(e,t,o[s][0],o[s][1],o[s+1][0],o[s+1][1]));return a}function zr(e){let t=1/0,o=1/0,a=-1/0,s=-1/0;for(const r of e)t=Math.min(t,r[0]),o=Math.min(o,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[t,o,a,s]}function Ut(e,t){const o=Math.hypot(t[0],t[1]),a=t[0]/o,s=t[1]/o;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function ot(e,t,o){const a=t-e.ox,s=o-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function H(e,t,o){return[e.ox+e.ax*t+e.cx*o,e.oz+e.az*t+e.cz*o]}const Ns=(e,t,o)=>Math.max(t,Math.min(o,e)),_0={axis:s1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},It={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:At.end,stoneFrom:At.across[0]}},Da={along:8*It.ramp.pitch-It.gate,across:2*It.ramp.pitch-(It.ramp.crossPhase+1.5*It.ramp.pitch)},qe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:qa,apron:Cn,lane:In}=_0,h1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${qa.along.map(qe)}));
  vec2 d = p - vec2(${qa.origin.map(qe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${qe(_0.crossing)};
  pitch = apron ? ${qe(Cn.pitch)} : ${qe(In.pitch)};
  edge = (apron ? ${qe(Cn.edge)} : ${qe(In.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${qe(_0.slot)} : ${qe(_0.crossing)}),
              w.y + (apron ? ${qe(Cn.crossPhase)} : ${qe(In.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${qe(_0.slot)}) < ${qe(_0.slotHalfBand)}
      || abs(w.x-${qe(_0.crossing)}) < ${qe(_0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ca,ramp:kr,porch:Ia}=It,Pr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${qe(Ca.phase)},0.);
  vec2 landing = (p + vec2(${qe(Da.along)},${qe(Da.across)}))
                  * (${qe(Ca.pitch)}/${qe(kr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${qe(Ia.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${qe(Ia.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ar=`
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
`,Ho=Ut(_0.axis.origin,_0.axis.along),ao=(e,t)=>ot(Ho,e,t),C0=(e,t)=>H(Ho,e,t),f1=30,Er=Ut(k0.foot,[k0.toward[0]-k0.foot[0],k0.toward[1]-k0.foot[1]]),wa=e=>H(Er,f1,-e),zn=ao(...wa(0))[0],us=[[2,.85],[6.4,.95],[_0.slot,.57],[_0.crossing,.57],[zn,.6]];function cs(e){for(let t=1;t<us.length;t++){const[o,a]=us[t-1],[s,r]=us[t];if(e<=s)return a+(r-a)*Math.max(0,(e-o)/(s-o))}return .6}function Tr(e,t){const[o,a]=ao(e,t);return o>=2&&o<zn&&Math.abs(a)<1.15?cs(o):void 0}function Dr(e,t){const[o,a]=ao(e,t);return o>=2.2&&o<zn+.35&&Math.abs(a)<(o<=11.45?.78:.69)}function Zn(e,t){const[o,a]=ao(e,t);return o<25.6&&Math.abs(a)<2.3}function qr(e,t){const[o,a]=ao(e,t);return o>14&&o<25.7&&a>0&&a<2.25}function Cr(e,t){const[o,a]=ao(e,t);return a>0&&a<1.25&&(Math.abs(o-17.48)<.93&&a>.67||Math.abs(o-22.83)<.86&&a>.54)}function zo(e){const t=e.map(o=>o.length);return()=>e.forEach((o,a)=>{o.length=t[a]})}const qo={x:-170.47,z:63.99,turn:-45,soil:.6},Is=93.6,Ps=Is-Sn.end,St=-.27,As=-Sn.across[0],Uo=Sn.risers.map(e=>Is-e),ls=71.7,kn=123;function as(e,t){return t<As?St*Uo.filter(o=>e>o).length/Uo.length:St*Ns((e-Ps)/Sn.end,0,1)}function Ir(e,t){const[o,a]=ao(e,t);if(o>=ls&&o<=kn&&Math.abs(a)<=.95)return as(o,a);if(o>=94.6&&o<=96.6&&a>=-2&&a<-.95)return St}function Gr(e,t){const[o,a]=ao(e,t);return o>=64&&o<kn-.35&&Math.abs(a)<(o<71.7?.56:.61)||o>=94.85&&o<=96.35&&a>-1.76&&a<0}function Gn(e,t){const[o,a]=C0(e,t);return{x:o,z:a}}const Rr=[[26,-.45,1.5],[29.7,-.45,1.5]],ko=Ut(ds.center,ds.forward),vo=(e,t)=>H(ko,e,t),d1=(e,t)=>ot(ko,e,t),{beds:_r,openings:Wr,doorway:Rn,paving:Jn}=B1,Qn=[...Jn.sections,...Rr],ps=Qn.slice(1).flatMap(([e,t,o],a)=>{const[s,r,n]=Qn[a];return s<e?[{a:s,b:e,l:r,r:t,t:n,s:o}]:[]});function Ga(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[o,a]=d1(e,t),s=.23;if(o<-7.6||o>Qn.at(-1)[0]-s)return!1;if(o<.35)return Math.abs(a)<ds.opening/2-s;const r=ps.find(h=>o<=h.b),n=(o-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const u1=Wr.map(e=>{const[t,o]=e.facade,a=o[0]-t[0],s=o[1]-t[1],r=Ut(t,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),u0=Ut([...It.origin],[...It.along]),l0=It.end,Es=[0,10,18,20.78,22.212226,23.61,29.5,l0],j0=e=>-.88552083*Math.max(0,(e-29.5)/(l0-29.5)),co=(e,t=0)=>H(u0,e,t+j0(e)),_n=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(It.gate-It.ramp.end)/13.2];function Vt(e){const t=Math.max(1,Es.findIndex(o=>o>=e));return _n[t-1]+(_n[t]-_n[t-1])*(e-Es[t-1])/(Es[t]-Es[t-1])}function Pn(e,t){const[o,a]=ot(u0,e,t);return[o,a-j0(o)]}function jr(e,t){const[o,a]=Pn(e,t);if(Math.abs(o-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(o>=-1e-7&&o<=l0&&Math.abs(a)<=1)return Vt(o)}function Lr(e,t){const[o,a]=Pn(e,t);if(!(o<-.5||o>l0||Math.abs(a)>1.5))return Math.abs(o-22.212226)<.77&&a<-.74?!0:o>=-1e-7&&Math.abs(a)<(o>l0-.45?.61:.77)}const Fr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,o,a])=>[[e,o],[t,o],[t,a],[e,a]].map(([s,r])=>H(u0,s,r)));function Nr(e,t){const[o,a]=ot(u0,e,t);return o>11&&o<34.6&&a>-4.2&&a<5.4}const Vr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,o,a,s])=>{const[r,n]=co(Number(t));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(o),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ur=[{s:11.45,c:-2.34,y:2.29,nx:-u0.ax,nz:-u0.az},{s:26.68,c:1.04,y:2.03,nx:-u0.cx,nz:-u0.cz}].map(({s:e,c:t,y:o,nx:a,nz:s})=>{const[r,n]=H(u0,e,t);return{x:r,y:o,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Ts={x0:-186,x1:-117,z0:10,z1:126},$r={x0:-250,x1:-100,z0:-20,z1:140},Br=36.4552,Hr=-5.05,[Or,Yr]=vo(-1.45,0),[Xr,Kr]=vo(12,.14),ea=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Vr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Gn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Gn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Gn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Or,z:Yr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Xr,z:Kr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Zr(e){if(!e)return null;const t=e.toUpperCase();return ea.find(o=>o.id===t)??null}const Oo={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},$s={grain:.019,halo:.032,fringe:0,distort:.103},Ra={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Jr(){const e=new URLSearchParams(location.search),t=e.get("q"),o=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in Oo?t:null,time:o==="golden"||o==="afternoon"||o==="midday"?o:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const ys=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Bs(){const e=new Y1(new Uint16Array(4),1,1,1);return e.format=ua,e.type=bn,e.needsUpdate=!0,e}const it={uTime:{value:0},uSunDir:{value:new N(0,1,0)},uSunColor:{value:new Xe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Xe(.8,.6,.4)},uSkyZenith:{value:new Xe(.1,.2,.4)},uSkyMid:{value:new Xe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Xe(1,.5,.2)},uSkyGround:{value:new Xe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Bs()},uProbeB:{value:Bs()},uProbeC:{value:Bs()},uProbeD:{value:Bs()},uProbeOrigin:{value:new N(0,0,0)},uProbeSize:{value:new N(1,1,1)},uProbeOn:{value:0},uPcss:{value:new q0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new q0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new q0(0,0,-100,1))},uGroundBounce:{value:new Xe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new q0(0,0,0,0))},uSkyWarm:{value:0}},xa=new Z0;xa.setAttribute("position",new Kt([-1,-1,0,3,-1,0,-1,3,0],3));xa.setAttribute("uv",new Kt([0,0,2,0,0,2],2));const Qr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Vs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ei=new X1(-1,1,1,-1,0,1),p1=new pa,ba=new mt(xa,void 0);ba.frustumCulled=!1;p1.add(ba);function oo(e,t,o={}){return new ma({vertexShader:Qr,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1})}function so(e,t,o){ba.material=t,e.setRenderTarget(o),e.render(p1,ei)}function lo(e,t,o={}){return new n1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:bn,format:ua,minFilter:Ws,magFilter:Ws,depthBuffer:!1,generateMipmaps:!1,...o})}const ti=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Vs}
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
}`,oi=`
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
}`;class si{constructor(t,o){Me(this,"rt");Me(this,"tmp");Me(this,"gtao");Me(this,"blur");Me(this,"frame",0);this.rt=lo(t,o,{type:Kn}),this.tmp=lo(t,o,{type:Kn}),this.gtao=oo(ti,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new M0},uProj:{value:new M0},uRes:{value:new h0(t,o)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=oo(oi,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new h0(1/t,1/o)},uProjInv:{value:new M0}})}resize(t,o){this.rt.setSize(t,o),this.tmp.setSize(t,o),this.gtao.uniforms.uRes.value.set(t,o),this.blur.uniforms.uTexel.value.set(1/t,1/o)}render(t,o,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(o.projectionMatrixInverse),r.uProj.value.copy(o.projectionMatrix),r.uFrame.value=this.frame++%16,so(t,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(o.projectionMatrixInverse),so(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ni=`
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
}`,ai=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ri{constructor(t,o){Me(this,"down",[]);Me(this,"up",[]);Me(this,"downMat");Me(this,"upMat");Me(this,"levels",5);this.downMat=oo(ni,{tSrc:{value:null},uTexel:{value:new h0},uClamp:{value:40}}),this.upMat=oo(ai,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new h0},uMix:{value:.9}}),this.build(t,o)}build(t,o){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(lo(t/s,o/s)),this.up.push(lo(t/s,o/s))}}resize(t,o){this.build(t,o)}get output(){return this.up[0].texture}render(t,o,a,s){let r=o,n=a,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/h),so(t,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,h=this.down[f].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,so(t,this.upMat,this.up[f]),l=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ii=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Vs}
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
}`,ci=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Vs}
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
}`,li=`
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
}`;class hi{constructor(t,o){Me(this,"merged");Me(this,"ldr");Me(this,"fxaa");Me(this,"merge");Me(this,"comp");this.merged=lo(t,o,{generateMipmaps:!0,minFilter:K1}),this.ldr=lo(t,o,{type:Kn}),this.fxaa=oo(li,{tSrc:{value:null},uRes:{value:new h0(t,o)}}),this.merge=oo(ii,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new h0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new q0(0,0,0,0)},uGRes:{value:new h0(t,o)}}),this.comp=oo(ci,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new h0(t,o)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:$s.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:$s.halo},uFringe:{value:$s.fringe},uDistort:{value:$s.distort},uAutoExp:{value:1},uSunUV:{value:new N},uSunCol:{value:new Xe},uFlare:{value:1},uGlare:{value:new N},uWarm:it.uSkyWarm})}resize(t,o){this.merged.setSize(t,o),this.ldr.setSize(t,o),this.comp.uniforms.uRes.value.set(t,o),this.fxaa.uniforms.uRes.value.set(t,o),this.merge.uniforms.uGRes.value.set(t,o)}setHaze(t,o,a,s){this.merge.uniforms.uHazeCol.value.set(t,o,a,s)}mergeInputs(t,o,a,s,r,n,h,l,c){const i=this.merge.uniforms;i.tDepth.value=h??null,l&&(i.uNear.value=l.near,i.uFar.value=l.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=o,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,so(t,this.merge,this.merged)}finish(t,o,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=o,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uCourt.value=r.court,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,so(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,so(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const fi=`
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
}`;class di{constructor(){Me(this,"a",lo(1,1));Me(this,"b",lo(1,1));Me(this,"mat");Me(this,"first",1);this.mat=oo(fi,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new h0(1,1)}})}get texture(){return this.a.texture}render(t,o,a,s,r,n){const h=this.mat.uniforms;h.tColor.value=o,h.tG.value=n,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(a,s),this.first=0,so(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const s0={segments:24,rectangles:8,mats:4,air:4};function ms(e,t,o){if(t>o)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${o}`)}function es(e){return{value:Array.from({length:e},()=>new q0(0,0,0,0))}}function Hs(e,t){const o=new Map;for(const a of e){if(!a.id||o.has(a.id))throw Error(`Invalid or duplicate ${t} ID: ${a.id}`);o.set(a.id,a)}return o}function ui(e){const t=Hs(e,"section"),o=new Map;let a=0,s=0,r=0;for(const b of t.values()){o.set(b.id,Hs(b.lanes,b.id+" lane")),Hs(b.rectangles,b.id+" rectangle"),Hs(b.mats,b.id+" mat");for(const g of b.lanes){if(g.pts.length<2)throw Error(`Empty lane ${b.id}/${g.id}`);a+=g.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}ms("lane segments",a,s0.segments),ms("rectangles",s,s0.rectangles),ms("mats",r,s0.mats);const n=es(s0.segments),h=es(s0.segments),l=es(s0.rectangles),c=es(s0.rectangles),i=es(s0.rectangles),f=es(s0.mats),d={value:new q0(0,0,0,0)};let p=0,u=0,m=0;for(const b of t.values()){const g=o.get(b.id);for(const v of[...g.keys()].sort()){const z=g.get(v);let P=0;for(let A=1;A<z.pts.length;A++){const[k,x]=z.pts[A-1],[E,D]=z.pts[A],U=Math.hypot(E-k,D-x);if(!(U>0&&Number.isFinite(U)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${v}/${A-1}`);n.value[p].set(k,x,E,D),h.value[p++].set(z.hw,z.front,P,z.kind),P+=U}}for(const v of b.rectangles)l.value[u].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),c.value[u].set(v.a0,v.a1,v.c0,v.c1),i.value[u++].set(v.kind,v.y,0,0);for(const v of b.mats)f.value[m].set(v.x,v.z,v.along,v.angle),d.value.setComponent(m++,v.across)}function w(b,g,v){var P,A;const z=(A=(P=o.get(b))==null?void 0:P.get(g))==null?void 0:A.pts;if(!(z!=null&&z[v])||!z[v+1])throw Error(`Missing paving axis ${b}/${g}/${v}`);return{value:new q0(...z[v],...z[v+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:h,uRectA:l,uRectB:c,uRectC:i,uMatA:f,uMatAcross:d}}}const pi=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${s0.air}]; uniform vec4 uAirB[${s0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Vs}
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
  for (int i = 0; i < ${s0.air}; i++) {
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
  for (int i = 0; i < ${s0.air}; i++) {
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
}`;class mi{constructor(t,o,a,s){Me(this,"rt");Me(this,"mat");Me(this,"frame",0);Me(this,"invVP",new M0);ms("shaft air boxes",s.length,s0.air),this.rt=lo(t,o);const r=Array.from({length:s0.air},()=>new q0),n=Array.from({length:s0.air},()=>new q0);s.forEach((h,l)=>{r[l].set(h.cx,h.cz,h.halfLen,h.halfWidth),n[l].set(h.ax,h.az,h.density,h.height)}),this.mat=oo(pi,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new M0},uCam:{value:new N},uSunDir:{value:new N},uSunColor:{value:new Xe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r,n){const h=s.shadow.map;if(!h)return!1;const l=this.mat.uniforms;return this.invVP.copy(o.projectionMatrix).multiply(o.matrixWorldInverse).invert(),l.tDepth.value=a,l.tShadow.value=h.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(o.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(r),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=o.near,l.uFar.value=o.far,l.uGain.value=n,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,so(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const vi=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Vs}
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
}`;class gi{constructor(t,o,a){Me(this,"rt");Me(this,"mat");Me(this,"frame",0);this.rt=lo(t,o),this.mat=oo(vi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new M0},uProjInv:{value:new M0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(t,o){this.rt.setSize(t,o)}render(t,o,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(o.projectionMatrix),n.uProjInv.value.copy(o.projectionMatrixInverse),n.uFrame.value=this.frame++%16,so(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const wi=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class xi{constructor(t,o){Me(this,"renderer");Me(this,"sceneRT");Me(this,"width",2);Me(this,"height",2);Me(this,"preset",Oo.balanced);Me(this,"caps");Me(this,"ao",null);Me(this,"shafts",null);Me(this,"ssr",null);Me(this,"bloom");Me(this,"exposure",new di);Me(this,"comp");Me(this,"debugMat",oo(wi,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Me(this,"airs",[]);Me(this,"sun",null);Me(this,"sunColor",new Xe(1,1,1));Me(this,"shaftGain",1);Me(this,"flare",1);Me(this,"glareWorld",null);Me(this,"glareAmt",0);Me(this,"glareV",new N);Me(this,"hazeDensity",.03);Me(this,"hazeScale",1.1);Me(this,"preRender",[]);Me(this,"debug",null);Me(this,"fixedExposure",null);Me(this,"viewEV",0);Me(this,"sunUV",new N);Me(this,"sunTmp",new N);Me(this,"camera",null);Me(this,"shaftResV",new h0(1,1));this.settings=o;const a=new Z1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=J1,a.outputColorSpace=Q1,a.shadowMap.enabled=!0,a.shadowMap.type=er,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const t=it.uSkyWarm.value,o=this.hazeScale;this.comp.setHaze(this.sunColor.r*o,this.sunColor.g*o*.8,this.sunColor.b*o*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,o,a,s=1){let r=t*a,n=o*a;const h=this.preset.maxPixels,l=Math.min(1,Math.sqrt(h/(r*n)))*s;r=Math.max(2,Math.round(r*l)),n=Math.max(2,Math.round(n*l)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,f,d;const t=this.width,o=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new tr(t,o);r.type=or,this.sceneRT=new n1(t,o,{type:bn,format:ua,count:2,samples:s,minFilter:Ws,magFilter:Ws,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(o*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[p,u]=n(a.gtao==="half"?.5:1);this.ao=new si(p,u)}(f=this.shafts)==null||f.dispose();const[h,l]=n(a.rayScale);if(this.shafts=new mi(h,l,a.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,a.ssr!=="off"){const[p,u]=n(a.ssr==="half"?.5:1);this.ssr=new gi(p,u,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,o):this.bloom=new ri(t,o),this.comp?this.comp.resize(t,o):this.comp=new hi(t,o),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,o,a){const s=this.renderer,r=this.settings();for(const d of this.preRender)d(s,t,o);this.camera=o,it.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,o);const n=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,o,n,l),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,o,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,o,h,n,l),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,l,c,i,f,n,o,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(t,o,a){var h;const s=this.renderer;if(this.bloom.render(s,t,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,o.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let c=t;l.uMode.value=0,this.debug==="ao"&&this.ao?(c=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(c=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(c=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(c=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(c=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(c=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(c=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=c,so(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),c=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new N(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(c.x)<.98&&Math.abs(c.y)<.98&&this.sunUV.set(c.x*.5+.5,c.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),c=this.glareWorld.clone().sub(this.camera.position),i=new N(0,0,-1).applyQuaternion(this.camera.quaternion);c.dot(i)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const r=(h=this.camera)==null?void 0:h.position,n=r&&a.time==="midday"&&a.tone==="filmic"&&this.fixedExposure===null?1-Gt.smoothstep(Math.hypot(r.x+151.8,r.z-58.4),3.1,7):0;this.comp.finish(s,t,this.bloom.output,this.exposure.texture,{court:n,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:o.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,o){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,t,o);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(t,o);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(a,o,r,h),l=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,o,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,o,n,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,h,l,c,i,r,o,this.shaftRes()),this.comp.merged.texture}}const io=Math.PI/180;function bi(e,t,o){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*io,h=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*io,l=(23.439-4e-7*s)*io,c=Math.asin(Math.sin(l)*Math.sin(h)),i=Math.atan2(Math.cos(l)*Math.sin(h),Math.cos(h)),d=((280.46061837+360.98564736629*s)%360+o)*io-i,p=t*io,u=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(d),m=Math.asin(u),w=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/io,azimuth:(w/io%360+360)%360}}function yi(e){const t=e.elevation*io,o=e.azimuth*io;return[Math.sin(o)*Math.cos(t),Math.sin(t),-Math.cos(o)*Math.cos(t)]}function Mi(e){const t=Math.max(e,1.5),o=1/(Math.sin(t*io)+.15*Math.pow(t+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*o)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Si={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},hs={el:NaN,az:NaN},Co={el:NaN,az:NaN};function _a(e){const t=Si[e],o=bi(new Date(t.when),Br,Hr);t.el!==void 0&&t.az!==void 0&&(o.elevation=t.el,o.azimuth=t.az),e==="golden"&&Number.isFinite(Co.el)&&Number.isFinite(Co.az)&&(o.elevation=Co.el,o.azimuth=Co.az),Number.isFinite(hs.el)&&(o.elevation=hs.el),Number.isFinite(hs.az)&&(o.azimuth=hs.az);const a=yi(o),s=new N(a[0],a[1],a[2]).normalize(),r=Mi(e==="golden"?Math.min(o.elevation,it.uSkyWarm.value>0?5.5:8.5):o.elevation),n=new Xe(r[0],r[1],r[2]);return it.uSunDir.value.copy(s),it.uSunColor.value.copy(n),it.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(o.elevation*Math.PI/180)*3)),it.uSkyHorizon.value.setRGB(...t.horizon),it.uSkyMid.value.setRGB(...t.mid),it.uSkyZenith.value.setRGB(...t.zenith),it.uSkyGlow.value.setRGB(...t.glow),it.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:o,dir:s,colour:n}}const zi=`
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
}`,ki=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Wa=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${zi}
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
}`;function ja(e,t){const o={};e?o.MRT="1":o.ENVCOOL="1",t&&(o.DISC="1",o.MOUNTAINS="1");const a=e?Wa:Wa.replace("layout(location = 1) out highp vec4 gNormal;","");return new ma({vertexShader:ki,fragmentShader:a,defines:o,uniforms:{uSunDir:it.uSunDir,uSunColor:it.uSunColor,uSkyHorizon:it.uSkyHorizon,uSkyMid:it.uSkyMid,uSkyGain:e?it.uSkyGain:{value:1},uExpTex:it.uExpTex,uSkyZenith:it.uSkyZenith,uSkyGlow:it.uSkyGlow,uSkyGround:it.uSkyGround,uSkyWarm:it.uSkyWarm,uDisc:{value:60}},side:rr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Pi{constructor(t){Me(this,"dome");Me(this,"cubeRT");Me(this,"cubeCam");Me(this,"capScene",new pa);Me(this,"pmrem");Me(this,"envRT",null);this.renderer=t;const o=new uo(1,3);this.dome=new mt(o,ja(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new mt(o,ja(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new sr(128,{type:bn,generateMipmaps:!1}),this.cubeCam=new nr(.1,10,this.cubeRT),this.pmrem=new ar(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const o=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=o,t.environment=o.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class ft{constructor(){Me(this,"pos",[]);Me(this,"nor",[]);Me(this,"uv",[]);Me(this,"idx",[]);Me(this,"seeds",[]);Me(this,"seed",0);Me(this,"extra",{});Me(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,o){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*o).fill(0),this.extraSize[t]=o)}vertex(t,o,a,s,r){const n=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(o[0],o[1],o[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const l=this.extraSize[h],c=r&&r[h]?r[h]:new Array(l).fill(0);for(let i=0;i<l;i++)this.extra[h].push(c[i])}return n}tri(t,o,a){this.idx.push(t,o,a)}quad(t,o,a,s,r=0,n=0,h){const l=La(t,o,s),c=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),i=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),f=this.vertex(t,l,r,n,h),d=this.vertex(o,l,r+c,n,h),p=this.vertex(a,l,r+c,n+i,h),u=this.vertex(s,l,r,n+i,h);this.tri(f,d,p),this.tri(f,p,u)}quadUV(t,o,a,s,r,n,h,l){const c=La(t,o,s),i=this.vertex(t,c,r[0],r[1]),f=this.vertex(o,c,n[0],n[1]),d=this.vertex(a,c,h[0],h[1]),p=this.vertex(s,c,l[0],l[1]);this.tri(i,f,d),this.tri(i,d,p)}box(t,o,a,s,r,n){this.quad([t,o,n],[s,o,n],[s,r,n],[t,r,n],t,o),this.quad([s,o,a],[t,o,a],[t,r,a],[s,r,a],-s,o),this.quad([s,o,n],[s,o,a],[s,r,a],[s,r,n],n,o),this.quad([t,o,a],[t,o,n],[t,r,n],[t,r,a],-a,o),this.quad([t,r,n],[s,r,n],[s,r,a],[t,r,a],t,-n),this.quad([t,o,a],[s,o,a],[s,o,n],[t,o,n],t,a)}obox(t,o,a,s,r,n,h,l){const c=-s,i=a,f=r/2,d=n/2,p=(v,z)=>[t+a*v+c*z,o+s*v+i*z],u=p(-f,-d),m=p(f,-d),w=p(f,d),b=p(-f,d),g=(v,z)=>this.quad([v[0],h,v[1]],[z[0],h,z[1]],[z[0],l,z[1]],[v[0],l,v[1]],0,h);g(m,u),g(w,m),g(b,w),g(u,b),this.quad([u[0],l,u[1]],[b[0],l,b[1]],[w[0],l,w[1]],[m[0],l,m[1]],0,0)}horizontal(t,o,a=!0,s,r=[]){const n=[...t];for(const d of r)n.push(...d);const h=t.map(d=>new h0(d[0],d[1])),l=r.map(d=>d.map(p=>new h0(p[0],p[1]))),c=yn.triangulateShape(h,l),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const d of n){const p=s?s(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],o,d[1]],i,p[0],p[1])}for(const d of c){const p=n[d[0]],u=n[d[1]],m=n[d[2]];(u[0]-p[0])*(m[1]-p[1])-(u[1]-p[1])*(m[0]-p[0])<0===a?this.tri(f+d[0],f+d[1],f+d[2]):this.tri(f+d[0],f+d[2],f+d[1])}}merge(t){const o=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const a of t.idx)this.idx.push(a+o)}build(){const t=new Z0;t.setAttribute("position",new Kt(this.pos,3)),t.setAttribute("normal",new Kt(this.nor,3)),t.setAttribute("uv",new Kt(this.uv,2)),t.setAttribute("aSeed",new Kt(this.seeds,1));for(const o of Object.keys(this.extra))t.setAttribute(o,new Kt(this.extra[o],this.extraSize[o]));return t.setIndex(this.vertexCount>65535?new a1(this.idx,1):new r1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function La(e,t,o){const a=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],n=o[0]-e[0],h=o[1]-e[1],l=o[2]-e[2];let c=s*l-r*h,i=r*n-a*l,f=a*h-s*n;const d=Math.hypot(c,i,f)||1;return c/=d,i/=d,f/=d,[c,i,f]}const Ai=`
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
`,Ei=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ti=`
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
    vec2 footPos = vec2(${k0.foot.join(",")});
    vec2 climb = normalize(vec2(${k0.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${k0.foot.join(",")});
      vec2 up = normalize(vec2(${k0.toward.join(",")}) - foot);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float lawnSide = dot(offset,vec2(up.y,-up.x));
      float apron = smoothstep(2.7,3.6,along)*(1.-smoothstep(4.22,5.02,along))
        *smoothstep(.16,.72,lawnSide)*(1.-smoothstep(2.45,3.05,lawnSide))
        *smoothstep(2.4,2.74,vPWorld.y)*(1.-smoothstep(3.58,4.2,vPWorld.y));
      // Keep the low wall climber behind the crown in shade.
      apron *= 1.-smoothstep(1.94,2.16,lawnSide)*(1.-smoothstep(2.80,3.02,vPWorld.y));
      float facing = dot(nWorld,vec3(.58,-.76,-.29));
      float diffuse = .36+.64*max(facing,-ps.trans*facing);
      iblIrradiance += laneSky*apron*diffuse*(3.2+8.*ps.trans)*smoothstep(.22,.68,uSunDir.y);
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
`;function xt(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},o=e.physical?new ir({...t,clearcoat:1}):new cr(t);return o.shadowSide=J0,o.onBeforeCompile=a=>{if(a.uniforms.uTime=it.uTime,a.uniforms.uWind=it.uWind,a.uniforms.uSunDir=it.uSunDir,a.uniforms.uSunColor=it.uSunColor,a.uniforms.uBounce=it.uBounce,a.uniforms.uProbeOn=it.uProbeOn,a.uniforms.uProbeA=it.uProbeA,a.uniforms.uProbeB=it.uProbeB,a.uniforms.uProbeC=it.uProbeC,a.uniforms.uProbeD=it.uProbeD,a.uniforms.uProbeOrigin=it.uProbeOrigin,a.uniforms.uProbeSize=it.uProbeSize,a.uniforms.uPcss=it.uPcss,a.uniforms.uFlash=it.uFlash,a.uniforms.uCoverA=it.uCoverA,a.uniforms.uCoverB=it.uCoverB,a.uniforms.uGroundBounce=it.uGroundBounce,a.uniforms.uSkyWarm=it.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Ei}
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
${Ai}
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
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",l=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Ti;s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+l:l),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},o.customProgramCacheKey=()=>e.key,o}function Oe(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function jo(e){let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function y(e,t,o){return t+(o-t)*e()}function et(e,t,o){const[a,s]=C0(e,t);return new N(a,o,s)}const w0=e=>[e.x,e.y,e.z];function Yt(e,t,o,a,s=a,r=6){const n=o.clone().sub(t).normalize(),h=n.clone().cross(Math.abs(n.y)>.9?new N(1,0,0):new N(0,1,0)).normalize(),l=n.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(l,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),d=c(i+1);if(r>=6&&a>=.01)for(const[p,u,m]of[[t,a,-1],[o,s,1]]){const w=w0(n.clone().multiplyScalar(m)),b=e.vertex(w0(p),w,0,0),g=v=>e.vertex(w0(p.clone().addScaledVector(v,u)),w,v.dot(h)*u,v.dot(l)*u);e.tri(b,g(m>0?f:d),g(m>0?d:f))}e.quad(w0(t.clone().addScaledVector(f,a)),w0(t.clone().addScaledVector(d,a)),w0(o.clone().addScaledVector(d,s)),w0(o.clone().addScaledVector(f,s)))}}const yo=(e,t,o)=>new N(t*Math.cos(e),o,t*Math.sin(e));function ya(e,t,o,a){function s(l,c,i){o(l,c,.005,.0015,3);const f=e()*.5;for(let d=0;d<11;d++){const p=d*2.4+c.x*.9,u=d%2===0||t>=.75,m=.06+e()*.085,w=.023+e()*.025,b=.035+e()*.086,g=.045+e()*.075,v=f+.18*e();u&&a(l.clone().lerp(c,d/10),p,m,w,b,g,v)}if(i&&e()<.34)for(let d=0;d<6;d++)a(c,d*1.047,.044,.03,.055+e()*.029,.025,i)}function r(l,c,i,f,d=0){for(let p=0;p<8;p++){const u=p*2.4+c,m=l.clone().add(yo(u,f*.58,i*(.34+e()*.31)));o(l,m,.017,.006,5);for(let w=0;w<5;w++){const b=u+w*.91-1.82,g=m.clone().add(yo(b,f*(.34+e()*.45),i*(.08+e()*.35)));s(m,g,d)}}}function n(l,c,i,f){o(l,c,.026,.017),o(c,i,.018,.009);for(let d=0;d<8;d++){const p=i.clone().lerp(c,e()**2),u=p.clone().add(yo(2.4*d,.19+e()*.24,e()*.45-.12));o(p,u,.009,.004,4);for(let m=0;m<4;m++)s(u,u.clone().add(yo(m*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(l,c,i){o(l,c,.133,.085,9);for(const f of i)o(c,f,.078,.051,9);for(let f=0;f<13;f++){const d=i[f%i.length],p=d.clone().add(yo(f*2.4,.23+e()*.23,.04+e()*.2)),u=p.clone().add(yo(f*2.4+.38,.39+e()*.64,.11+e()*.84));o(d,p,.042,.03),o(p,u,.03,.013);for(let m=0;m<12;m++){const w=u.clone().add(yo(m*2.4,.52,e()*.83-.31));o(u,w,.014,.004,4);for(let b=0;b<6;b++)s(w,w.clone().add(yo(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:h}}const Fa=new N(0,1,0),Os=(e,t,o)=>new N(t*Math.cos(e),o,t*Math.sin(e));function Di(e,t){const o=new V0;o.name="W1-planting";let a=Oe(3090);const s=new ft,r=new ft,n=new ft;function h(w,b,g,v,z,P,A,k=2){const x=Os(b+Math.PI/2,1,0),E=Os(b,g,z);s.seed=A;const D=x.clone().multiplyScalar(8e-4);let U=[w.clone().sub(D),w,w.clone().add(D)];for(let B=1;B<=k;B++){const L=B/k,_=w.clone().addScaledVector(E,L).addScaledVector(Fa,-P*L*L),ne=v*(.035+.965*Math.sin(L*Math.PI)**.64),ue=_.clone().addScaledVector(Fa,-.24*ne),he=[ue.clone().addScaledVector(x,-ne),_,ue.clone().addScaledVector(x,ne)];for(let R=0;R<2;R++)s.quadUV(w0(U[R]),w0(he[R]),w0(he[R+1]),w0(U[R+1]),[R/2,(B-1)/k],[R/2,L],[(R+1)/2,L],[(R+1)/2,(B-1)/k]);U=he}}const{climber:l,shrub:c,tree:i}=ya(()=>a(),t,(w,b,g,v,z)=>{if(Yt(r,w,b,Math.max(g,.007),Math.max(v,.0035),z),z===5&&w.y<.69)for(let P=1;P<=6;P++)h(w.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,g,v,z,P,A)=>{const k=A>.7?.93:w.y>1.55?1.57:1.17;h(w,b,g*k,v*k,z,P*k,A)});for(let w=11.82;w<25.6;w+=.245+a()*.1)c(et(w,-1.31,.678),w,.59+.19*a(),.22);a=Oe(4094428816);for(const[w,b,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=et(w,-1.76,.67);for(let z=-2;z<=2;z++){const P=v.clone().lerp(et(w+z*.38,-1.68,.69+b),.62),A=et(w+z*.43,-1.73+a()*.14,.67+b+a()*.37);l(v,P,A,g)}}a=Oe(3092);for(let w=-3;w<=3;w++)l(et(28.25,-1.76,.68),et(28.25+w*.18,-1.8,1.46),et(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=Oe(3685289768);for(const w of[19.13,23.93,24.33]){const b=et(w,-1.4,1.43+a()*.35);Yt(r,et(w+.09,-1.39,.67),b,.038,.023);for(let g=0;g<23;g++)h(b,g*2.4,.3+a()*.25,.078,.26+a()*.48,.14+g*.04,.735,8)}a=Oe(687629809);const f=et(7.5,-2.03,2.36);Yt(n,et(7.26,-1.85,1.37),f,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,g=f.clone().add(Os(b,.48,.71-w*.056));Yt(r,f,g,.026,.015);for(let v=-8;v<=8;v++)h(g,b+v*.123,.69-.003*v*v,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=Oe(2770714907);for(let w=6.57;w<8.82;w+=.31)c(et(w,-1.3,1.38),w,.19,.24,.81);a=Oe(724199201);const d=et(11.84,-1.65,1.31);Yt(n,et(11.82,-1.54,.684),d,.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,g=.63+.15*a(),v=.95-.032*w;let z=d;for(let P=1;P<=20;P++){const A=P/20,k=d.clone().add(Os(b,g*A,v*A-.38*A*A));if(Yt(r,z,k,.009,.007,3),P>=3)for(const x of[-1,1])h(k,b+x*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);z=k}}a=Oe(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(et(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=Oe(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])c(et(w,-1.43,.68),w,1.39+a()*.38,.29);a=Oe(1925033327);const p=et(13.43,2.26,2.57);i(et(13.75,2.33,0),p,[et(13.04,2.37,3.15),et(13.79,2.13,2.96),et(13.39,1.76,3.34)]);const u=xt({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=J0;const m=new mt(s.build(),u);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[w,b,g]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const v=new mt(b.build(),g);v.name=w,v.castShadow=v.receiveShadow=!0,o.add(v)}return o.userData.dispose=()=>{o.removeFromParent();for(const w of o.children)w instanceof mt&&w.geometry.dispose();u.dispose()},o}const fn=Ut(C0(0,0),[22.77,45.73]),Yo=(e,t=0)=>H(fn,e,-t);function Po(e,t){const[o,a]=ot(fn,e,t);return[o,-a]}const Ao=e=>.85-.04*Ns((e-2)/42,0,1),xo=[1.35,2.8],ws=xo[0]-.38,dn=e=>{const t=Ns((1.56-e)/.56,0,1);return xo[0]-(xo[0]-ws)*t*t},m1=(e,t)=>Vt(e)-.39*Ns((t-1)/4.3,0,1);function qi(e,t){const[o,a]=Po(e,t);if(!(o<-2||o>53||a<-2.4||a>10.5)){if(o>44){const[s,r]=Pn(e,t);if(s>=dn(r)&&s<=xo[1]&&r>=1&&r<=5.3)return m1(s,r);if(s<=0&&Math.abs(r)<=1)return Ao(o)}if(a<=1.85||ao(e,t)[0]<=2&&o<2)return Ao(o)}}function Ci(e,t){const[o,a]=Po(e,t);if(o<-1.45||o>53||a<-1.83||a>10.5)return!1;if(o<47.75&&a<1.72)return!0;if(o<2){const[n,h]=ao(e,t);return n<2.35&&Math.abs(h)<.77}if(o<44)return!1;const[s,r]=Pn(e,t);return s<=.05&&Math.abs(r)<.76||s>dn(r)+.2&&s<xo[1]-.2&&r>.65&&r<5.05}const po=.5,Lo=to.steps.end+.65;function Ii(e,t){const o=[],a=([_,ne],ue)=>[_,ue,ne],s=(_,ne,ue)=>a(H(e,_,ne),ue),r=(_,ne,ue)=>a(H(t,_,ne),ue),n=to.steps.width/2,h=to.steps.risers[0],l=to.steps.end,c=is.planter.ring,i=a(c[5],0),f=a(c[4],0),d=a(c[3],0),p=s(h,-n,0),u=s(l,-n,po),m=s(Lo,-n,po),w=s(Lo,n,po),b=r(At.end,At.across[1],po),g=r(At.end,1.05,po),v=[-139.4,po,99.8],z=[-141.1,0,99.8],P=s(Lo+1.6,-n,0),A=(_,ne,ue,he)=>o.push([_,ne,ue],[_,ue,he]);A(p,u,v,i),o.push([i,v,f],[f,v,d]),o.push([d,v,g]),A(u,m,z,v),o.push([m,P,z],[z,g,v]);const k=a(co(l0,-1),Vt(l0)),x=34.18,E=a(co(x,-1),Vt(x)),D=a(co(x,-1.45),0);o.push([z,k,g],[z,D,k],[k,D,E]),A(d,g,b,r(.62,At.across[1],0));const U=s(l,n,po),B=s(Lo,1.6,0);A(u,U,w,m),A(m,w,s(Lo+1.6,n,0),P),A(U,w,B,s(h,n,0)),o.push([w,B,s(Lo+1.6,n,0)]);const L=o.map(([_,ne,ue])=>{const he=ne[0]-_[0],R=ne[2]-_[2],$=ue[0]-_[0],X=ue[2]-_[2],ee=he*X-R*$,We=ne[1]-_[1],Ze=ue[1]-_[1],ht=(R*Ze-We*X)/ee,kt=(We*$-he*Ze)/ee,jt=Math.hypot(ht,1,kt),Zt=[ht/jt,1/jt,kt/jt];return{a:_,b:ne,c:ue,dx:he,dz:R,ex:$,ez:X,det:ee,normal:Zt}});return{height(_,ne){if(!(_<-146||_>-135||ne<87||ne>102))for(const{a:ue,b:he,c:R,dx:$,dz:X,ex:ee,ez:We,det:Ze}of L){const ht=((_-ue[0])*We-(ne-ue[2])*ee)/Ze,kt=((ne-ue[2])*$-(_-ue[0])*X)/Ze;if(ht>=-1e-8&&kt>=-1e-8&&ht+kt<=1+1e-8)return(1-ht-kt)*ue[1]+ht*he[1]+kt*R[1]}},draw(_){for(const{a:ne,b:ue,c:he,det:R,normal:$}of L){const X=ee=>_.vertex(ee,$,ee[0],ee[2]);_.tri(X(ne),X(R<0?ue:he),X(R<0?he:ue))}}}}const Wn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Gi=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ri=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],_i=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],v1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Wi=Gi;function Na(e){const[t,o,a,s]=zr(e);return(r,n,h=0)=>{if(r<t-h||r>a+h||n<o-h||n>s+h)return!1;if(mo(r,n,e))return!0;if(h>0){for(let l=0,c=e.length-1;l<e.length;c=l++)if(l1(r,n,...e[c],...e[l])<h)return!0}return!1}}function g1(e){const t=e.water,o=yn.area(t.map(([s,r])=>new h0(s,r)));if(!Number.isFinite(o)||!o||t.some(([s,r],n)=>{const[h,l]=t[(n+1)%t.length],[c,i]=t[(n+2)%t.length];return h===s&&l===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=o<0?[...t].reverse():t;return{...e,water:a,wet:Na(a),apron:Na(e.deck)}}const An=g1({id:"north",centre:[-176.66,20.09],water:Wi,deck:Ri,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),En=g1({id:"middle",centre:[-128.57,91.95],water:_i,deck:v1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),ji=An.wet,Li=En.wet;function ta(e,t){return An.apron(e,t)||En.apron(e,t)}function w1(e){function t(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function o(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:t,edge:o}}function Fi(e,{deck:t,water:o}){e.save();const{draw:a,edge:s}=w1(e);a(t,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(o,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let jn;const x1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function b1(){if(jn)return jn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const o=1024/24,{draw:a,edge:s}=w1(t);for(const[n,h,l,c]of[[0,-189,8,An],[1024,-141,80,En]]){if(t.save(),t.beginPath(),t.rect(n,0,1024,1024),t.clip(),t.setTransform(o,0,0,o,n-h*o,-l*o),t.lineJoin="round",!n){const i=za.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of za.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const d of f.lines??[]){t.beginPath();for(const[p,u]of d)t.lineTo(p,u);s(f.width,"#400000")}}}Fi(t,c),t.restore()}const r=new Mn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Ws,jn=r,r}const[Ln,Va]=y0.gateway.points,Ds=Ut(y0.lane.from,[y0.lane.to[0]-y0.lane.from[0],y0.lane.to[1]-y0.lane.from[1]]),Gs=Ut(Ln,[Va[0]-Ln[0],Va[1]-Ln[1]]),y1=-ot(Gs,Ds.ox,Ds.oz)[1]/(Gs.cx*Ds.ax+Gs.cz*Ds.az),d0=Ut(H(Ds,y1,0),[Gs.cx,Gs.cz]),zt=Ut(k0.foot,[k0.toward[0]-k0.foot[0],k0.toward[1]-k0.foot[1]]),bt=.6,z0=k0.end,D0=k0.risers,{foot:Fn,toward:Ua}=to.steps,Us=Ut(Fn,[Ua[0]-Fn[0],Ua[1]-Fn[1]]),S0=Ut(gs.axis.origin,gs.axis.along),Ma={id:"elena-south",name:"Calle Elena (south)",pts:[gs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},N0=Ut(At.foot,[At.toward[0]-At.foot[0],At.toward[1]-At.foot[1]]),M1=Ii(Us,N0),Sa=15.8,vs=[-154.45,99.4],un=H(N0,Sa,0),t0=Ut(vs,[un[0]-vs[0],un[1]-vs[1]]),W0=Math.hypot(un[0]-vs[0],un[1]-vs[1]),S1={id:"eva-west",name:"Calle Eva",pts:[Ma.pts[3],At.foot,H(N0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},z1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],vs],hw:.85,front:2.3,walk:[0,99],kind:2},O0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[y0.lane.from,y0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ma,z1,S1],Fe=Ut(b0.frame.origin,b0.frame.along),R0=b0.frame.length,Qe=b0.frame.halfWidth,Le=b0.level.rise,go=Le+2.65,eo=.087,Ls=.94,Jo=.94,xs=b0.doors.map(e=>{const t=Math.max(e.along,b0.level.rampLength+Jo+.26+e.width/2),o=e.width/2+.26+Jo/2;return{...e,along:t,bays:[t-o,t+o]}});function oa(e,t,o=0){return Math.abs(t)<=Qe+Ls-o&&xs.some(a=>a.side*t>0&&a.bays.some(s=>Math.abs(s-e)<Jo/2-o))}const Ys=ks.points.map(([e,t])=>ot(Fe,e,t)),o0={a0:R0,a1:(Ys[0][0]+Ys[1][0])/2,hw:Math.abs(Ys[0][1]-Ys[1][1])/2},Ni={a0:-1.6},m0={a0:o0.a1,a1:o0.a1+5,hw:1.7,path:.95},r0=Ut([-170.75,68.45],[.3,.954]),H0=1.15,T0=7.4,Nt=1.45,X0=bt+2.85,sa=[-176.66,20.09],na=[-128.57,91.95],Vi=-.16,pt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},E0=[{id:"walk-apron",f:Fe,a0:Ni.a0,a1:.02,c0:-Qe,c1:Qe,kind:1,y:0},{id:"walkway",f:Fe,a0:0,a1:R0,c0:-Qe,c1:Qe,kind:2,y:Le},{id:"walk-court",f:Fe,a0:o0.a0,a1:o0.a1,c0:-o0.hw,c1:o0.hw,kind:2,y:Le},{id:"miguel",f:r0,a0:0,a1:T0,c0:-Nt,c1:Nt,kind:2,y:bt},{id:"junction",f:Ut([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Fe,a0:m0.a0,a1:m0.a1-.5,c0:-.95,c1:m0.path,kind:1,y:Le},{id:"miguel-return",f:t0,a0:-.25,a1:W0,c0:-1.27,c1:1.27,kind:2,y:bt}];function Ui(e,t){if(e<0)return 0;const{rampAcross:o,rampLength:a,risers:s}=b0.level;return t>o[0]?Math.min(1,e/a)*Le:Le*s.filter(r=>e>=r).length/s.length}function $i(e,t){return e<0?0:e>=At.end?.5+(bt-.5)*Math.min(1,(e-At.end)/(Sa-At.end)):t>=At.across[0]&&t<=At.across[1]?.5*At.risers.filter(o=>e>=o).length/At.risers.length:.5*e/At.end}function k1(e,t){const o=Ir(e,t);if(o!==void 0)return o;const a=Tr(e,t);if(a!==void 0)return a;const s=jr(e,t);if(s!==void 0)return s;const r=qi(e,t);if(r!==void 0)return r;const[n,h]=ot(Fe,e,t);if(n>=0&&n<=R0&&Math.abs(h)<=Qe)return Ui(n,h);if(oa(n,h))return Le+eo;if(n>R0&&n<=o0.a1&&Math.abs(h)<=o0.hw||n>o0.a1&&n<=m0.a1+.3&&Math.abs(h)<=m0.hw+.3)return Le;const[l,c]=ot(Us,e,t);if(l>=0&&l<=to.steps.end&&Math.abs(c)<=to.steps.width/2)return po*to.steps.risers.filter(v=>l>=v).length/to.steps.count;const i=M1.height(e,t);if(i!==void 0)return i;const[f,d]=ot(zt,e,t);if(f>0&&Math.abs(d)<2.2)return f>=z0?bt:d>=k0.across[0]?bt*D0.filter(v=>f>=v).length/D0.length:bt*f/z0;const[p,u]=ot(N0,e,t);if(p>=0&&p<Sa+1.1&&Math.abs(u)<1.1)return $i(p,u);const[m,w]=ot(t0,e,t);if(m>-.5&&m<=W0&&Math.abs(w)<1.4)return bt;const[b,g]=ot(r0,e,t);return b>-1&&b<T0+1&&Math.abs(g)<2||Ro(z1,e,t).d<2?bt:0}function Ro(e,t,o){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],h=e.pts[r+1],l=h[0]-n[0],c=h[1]-n[1],i=Math.hypot(l,c);let f=((t-n[0])*l+(o-n[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const d=n[0]+l*f,p=n[1]+c*f,u=Math.hypot(t-d,o-p);u<a.d&&(a={d:u,s:s+f*i,side:Math.sign(l*(o-n[1])-c*(t-n[0]))}),s+=i}return a}function G0(e,t,o,a=0){const[s,r]=ot(e.f,t,o);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function Ht(e,t,o,a,s){return[H(e,t,a),H(e,o,a),H(e,o,s),H(e,t,s)]}function Bi(e,t){const o=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],h=r[1]-s[1],l=Math.hypot(n,h),c=n/l,i=h/l,f=-i*t,d=c*t,p=.02;if(o.push([[s[0]-c*p+f,s[1]-i*p+d],[r[0]+c*p+f,r[1]+i*p+d],[r[0]+c*p-f,r[1]+i*p-d],[s[0]-c*p-f,s[1]-i*p-d]]),a>0){const u=[];for(let m=0;m<16;m++){const w=m/16*Math.PI*2;u.push([s[0]+Math.cos(w)*t,s[1]+Math.sin(w)*t])}o.push(u)}}return o}function Y0(e,t,o,a){const s=t.map(([r,n,h])=>[r,a??n-o,h]);if(s.some((r,n)=>!(r[1]<t[n][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],t[n],t[r])}}function pn(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const o=t.length-1;for(let f=1;f<=o;f++){const d=t[f-1],p=t[f];for(let u=0;u<4;u++){const m=(u+1)%4;e.quad(d[u],d[m],p[m],p[u])}}const[a,s,r,n]=t[0];e.quad(n,r,s,a);const[h,l,c,i]=t[o];e.quad(h,l,c,i)}function $a(e,t){pn(e,t.map(({left:o,right:a,base:s,top:r})=>{if(!(r>s)||o[0]===a[0]&&o[1]===a[1])throw Error("Wall needs positive height and width");return[[o[0],s,o[1]],[o[0],r,o[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function aa(e,t,o,a,s,r=[]){if(!(a>o))throw Error("Wall needs positive thickness");const n=[s,...r].map((f,d)=>{const p=f[0],u=f.at(-1);u&&p[0]===u[0]&&p[1]===u[1]&&(f=f.slice(0,-1));const m=rn(f);if(!m)throw Error("Empty wall contour");return m>0==(d===0)?f:[...f].reverse()}),h=([f,d],p)=>{const[u,m]=H(t,f,p);return[u,d,m]},l=n.map(f=>f.map(([d,p])=>new h0(d,p))),c=yn.triangulateShape(l[0],l.slice(1)),i=n.flat();for(const f of[-1,1]){const d=e.vertexCount,p=[t.cx*f,0,t.cz*f];for(const u of i)e.vertex(h(u,f<0?o:a),p,...u);for(const[u,m,w]of c)f>0?e.tri(d+u,d+m,d+w):e.tri(d+u,d+w,d+m)}for(const f of n)f.forEach((d,p)=>{const u=f[(p+1)%f.length];e.quad(h(d,o),h(u,o),h(u,a),h(d,a))})}const Hi=()=>xt({key:"eva-mat",surface:`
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
}`}),Oi=()=>xt({key:"eva-cover",surface:`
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
}`});function P1(e,t,o){const a=Oe(2708),s=e(xt({key:"eva-leaf",params:{side:J0},translucency:!0,surface:`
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
}`})),r=e(t.bark),n=new N(0,1,0),h=x=>x.toArray();function l(x,E,D,U=D*.65){U=Math.max(U,.0035);const B=E.clone().sub(x).normalize(),L=B.clone().cross(Math.abs(B.y)>.96?new N(1,0,0):n).normalize(),_=B.clone().cross(L),ne=D>.036?8:3;let ue=x.clone().addScaledVector(L,D),he=E.clone().addScaledVector(L,U);for(let R=1;R<=ne;R++){const $=Math.PI*2*R/ne,X=L.clone().multiplyScalar(Math.cos($)).addScaledVector(_,Math.sin($)),ee=x.clone().addScaledVector(X,D),We=E.clone().addScaledVector(X,U);r.quad(h(ue),h(ee),h(We),h(he)),D>.024&&(r.quad(h(x),h(ee),h(ee),h(ue)),r.quad(h(E),h(he),h(he),h(We))),ue=ee,he=We}}function c(x,E,D,U,B,L=0,_=a,ne=1){if(D<.001)return;const ue=Math.cos(E),he=Math.sin(E),R=x.clone().add(new N(ue*D,U,he*D*ne)),$=x.clone().lerp(R,.49);$.y+=D*.21,s.seed=L+_();for(const X of[-1,1]){const ee=$.clone().add(new N(he*B*X,-B*.38,-ue*B*X*ne)),We=x.clone().lerp(R,.81).add(new N(he*B*X*.66,D*.08,-ue*B*X*ne*.66));s.quadUV(h(x),h(ee),h(We),h(R),[.5,0],[.5+X*.5,.48],[.5+X*.33,.81],[.5,1])}}function i(x,E,D,U=0,B=1){const L=a()*6;for(let _=0;_<D;_++){const ne=E*(.51+.6*a());c(x,L+_*2.4,ne,ne*(a()*1.9-.96),ne*(U?.43:.24),U,a,B)}}function f(x,E,D,U,B=0){const L=r.idx.length,_=s.idx.length;for(let ne=0;ne<U*(.55+o*.45);ne++){const ue=ne*2.4,he=D*Math.sqrt(a()),R=x.clone().add(new N(Math.cos(ue)*he,E*(.5+a()*.51),Math.sin(ue)*he));l(x,R,.009,.003);for(let $=1;$<=3;$++)i(x.clone().lerp(R,$/3),.089+D*.13,6);B&&a()<.23&&i(R,.048,7,B)}x.x>ws-D-.12&&x.x<xo[1]+D+.12&&x.z>1&&(r.idx.length=L,s.idx.length=_)}for(const[x,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=x;D<E;D+=.14)f(new N(D,Vt(D)+.05,1.31),.35+a()*.059,.137,9);for(let D=x+.51;D<E;D+=1.26+a()*.75)f(new N(D,Vt(D)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[x,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=x;D<E;D+=.26)f(new N(D,x>32?.66:Vt(x)+.26,x>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function d(x,E,D,U,B){const L=x.clone().add(new N(Math.cos(E)*D,D*(.31+a()),Math.sin(E)*D));if(x.x<22?(U===3&&(L.y+=.76*D),L.z=Math.max(-1.24,Math.min(L.y<2.98?-.99:.72,L.z))):L.z=Math.max(-3.19,Math.min(-2.28,L.z)),B>.035){const _=x.clone().lerp(L,.43);_.y-=.09*D,_.x+=.11*D*Math.sin(E),l(x,_,B,B*.83),l(_,L,B*.83,B*.64)}else l(x,L,B,B*.64);if(U)for(let _=0;_<3;_++)d(L,E+_*2.1+a(),D*.66,U-1,B*.56);else{const _=x.x<22?.315:.263;for(let ne=0;ne<4;ne++)i(x.clone().lerp(L,.25*(ne+1)),_,9)}}const p=new N(31.47,.82,-3.05),u=e(t.pot);for(let x=0;x<20;x++){const E=(D,U,B)=>[p.x+Math.cos(D*Math.PI/10)*U,B,p.z+Math.sin(D*Math.PI/10)*U];u.quad(E(x,.18,.82),E(x,.265,1.24),E(x+1,.265,1.24),E(x+1,.18,.82)),u.quad(E(x,.27,1.19),E(x,.27,1.26),E(x+1,.27,1.26),E(x+1,.27,1.19)),e(t.soil).quad(E(x,0,1.24),E(x+1,.27,1.24),E(x+1,.27,1.24),E(x,.27,1.24))}const m=new N(31.31,2.14,-2.91);l(p,m,.042);for(let x=0;x<8;x++)d(m,x*2.4,.23+.03*x,1,.018);f(new N(31.47,1.21,-3.05),.32,.21,14);const w=new N(17.34,.87,-1.31),b=new N(17.04,2.73,-1.03),g=new N(17.37,1.63,-1.26),v=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(b,.22),.099],[b,.078]];for(let x=0;x<12;x++){let E=function(D,U){const[B,L]=v[D],_=U*Math.PI/6;return h(B.clone().add(new N(Math.cos(_)*L,0,Math.sin(_)*L)))};for(let D=1;D<v.length;D++)r.quad(E(D-1,x),E(D,x),E(D,x+1),E(D-1,x+1));r.quad(h(b),E(4,x+1),E(4,x+1),E(4,x))}for(const x of[-1,1]){const E=g.clone().lerp(b,x<0?.39:.68),D=E.clone().add(new N(x*.24,.32,.055)),U=D.clone().add(new N(x*.46,.43,.19));l(E,D,.069,.054),l(D,U,.057,.039),d(U,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)d(b,x*2.4,.32+a()*.2,2,.028);for(let x=0;x<6;x++)d(b,x*1.04,.73+a()*.36,3,.081);for(let x=0;x<5;x++){const E=new N(8.97+a()*.77,.83,-2.98+a()*.5),D=E.clone().add(new N(a()*.48-.24,1.1+a(),a()*.54-.27));l(E,D,.094,.063);for(let U=0;U<9;U++){const B=.5+x*.82+U*Math.PI+.24*a(),L=D.clone().add(new N(Math.cos(B)*a()*.83,.32+a()*.76,Math.sin(B)*a()*.87));l(D,L,.03,.015);const _=.29+a()*.73,ne=.53+a()*.91,ue=.213+a()*.14;s.seed=.18+a()*.77;const he=Math.cos(B),R=Math.sin(B);for(const $ of[-1,1]){let X=L,ee=L.clone().add(new N(R*.005*$,0,-he*.005*$));for(let We=1;We<=9;We++){const Ze=We/9,ht=ue*Math.pow(Math.sin(Math.PI*Ze),.56),kt=.24*Math.sin(Ze*Math.PI),jt=L.clone().add(new N(he*_*Ze,ne*Ze+kt,R*_*Ze)),Zt=jt.clone().add(new N(R*ht*$,-ht*(.35+.27*Math.sin(Ze*11+x)),-he*ht*$)),Bt=(We-1)/9;if(We===1||We===9||(U+3*x+We*2+$)%13!==0)s.quadUV(h(X),h(jt),h(Zt),h(ee),[.5,Bt],[.5,Ze],[.5+.5*$,Ze],[.5+.5*$,Bt]);else{const qt=ee.clone().lerp(Zt,.8);s.quadUV(h(X),h(jt),h(qt),h(ee),[.5,Bt],[.5,Ze],[.5+.5*$,Ze],[.5+.5*$,Bt])}X=jt,ee=Zt}}}}const z=Oe(2706);function P(x){let E=x;const D=3+Math.floor(z()*5);for(let U=0;U<D;U++){const B=E.clone().add(new N(z()*.13-.065,-.108,-.027));l(E,B,.008,.006);for(let L=0;L<6;L++){const _=.086+z()*.105;c(B,L*2.4+U,_,_*(z()-.72),_*.32,0,z)}E=B}}function A(x,E,D,U,B=1){const L=(ne,ue,he,R=0)=>i(ne,ue,he,R,B),_=x.clone().lerp(E,.68);x.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,l(x,_,.032),l(_,E,.024);for(let ne=0;ne<6;ne++){const ue=.28+.12*ne,he=x.clone().lerp(_,ue),R=ne%2?1:-1,$=he.clone().add(new N((.09+a()*.21)*R,.21+a()*.19,(x.z>0?-.06:.06)*B));for(let X=1;X<=3;X++){const ee=he.clone().lerp($,X/4),We=ee.clone().add(new N(R*(.06+.17*a()),a()*.29-.095,(x.z>0?-1:1)*.085*B));l(ee,We,.005,.002),L(We,.165,6),U&&ne>2&&a()<.42&&L(We,.065,6,U)}l(he,$,.009),L($,.177,9),L(he,.126,6)}for(const ne of[-1,1]){let ue=E;for(let he=1;he<=12;he++){const R=E.clone().addScaledVector(D,he*ne/12);R.y+=.13*Math.sin(he*.75)+.16*Math.sin(he*.49+x.x)-.095*a(),l(ue,R,.014),R.z>3&&R.x>7.45&&R.x<14.2&&he%2===0&&P(R);for(let $=0;$<6;$++){const X=R.clone().add(new N(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*B));l(R,X,.004),L(X,.194,8),L(R.clone().lerp(X,.49),.154,5),U&&a()<.71&&L(X,.099,9,U)}ue=R}}}for(const[x,E,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new N(x,Vt(x),E),new N(x,Vt(x)+2.06,E-.04),new N(x===16.63?1.34:x===22?1.02:1.81,0,0),D);A(new N(27.6,.94,.94),new N(27.6,2.78,.935),new N(.78,0,0),1,.165),A(new N(28.87,.86,-1.22),new N(28.68,3.68,-1.19),new N(1.49,0,0),1),A(new N(33.73,.66,-2.05),new N(34.33,3.38,-.89),new N(0,0,1.32),1),A(new N(11.27,.77,-5.43),new N(11.24,2.67,-4.58),new N(0,0,1.68),1),A(new N(24.05,.63,1.69),new N(24.09,2.74,2.16),new N(0,0,.94),1);for(let x=32.2;x<34.1;x+=.13){const E=new N(x,.68,-2.03);for(let D=0;D<13;D++)c(E,D*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const E=new N(x,Vt(16.3)+.295,-1.13);for(let D=0;D<9;D++)c(E,D*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const x of[18.52,20.86]){const E=new N(x,.65,4.1);l(E,E.clone().addScaledVector(n,2.54),.048);for(let D=0;D<10;D++)f(E.clone().addScaledVector(n,.236*D),.36,D>7?.12:.23,13)}const k=new N(17.86,3.17,3.82);l(new N(18,.65,3.82),k,.103,.082);for(let x=0;x<14;x++){const E=x*2.4,D=Math.cos(E),U=Math.sin(E);let B=k;for(let L=1;L<=17;L++){const _=L/17,ne=k.clone().add(new N(D*_*1.43,2.37*_-(1.1+x*.128)*_*_,U*_*1.43));l(B,ne,.013*(1-_*.8));for(const ue of[-1,1])c(ne,E+ue*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);B=ne}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new N(x,Vt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new N(x,Vt(x)+.05,1.47+E*.125),.25+a()*.13,.092,7)}const Yi=`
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
`,[Xi,Xs]=ps,Ki=`
  vec2 offsetMP=wp.xz-vec2(${qe(ko.ox)},${qe(ko.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${qe(ko.ax)},${qe(ko.az)})),
               dot(offsetMP,vec2(${qe(ko.cx)},${qe(ko.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${qe(ds.paving.along[0])} && mp.x<${qe(ps[0].a)} &&
       mp.y>=${qe(ds.paving.across[0])} && mp.y<=${qe(ds.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ps.map(({a:e,b:t,l:o,r:a,t:s,s:r})=>`
    if(mp.x>=${qe(e)} && mp.x<${qe(t)}) bounds=mix(vec2(${qe(o)},${qe(s)}),vec2(${qe(a)},${qe(r)}),(mp.x-${qe(e)})/${qe(t-e)});`).join("")}
    bool apron=mp.x>=${qe(Rn.along[0])} && mp.x<${qe(Rn.along[1])} && mp.y<${qe(Rn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${qe(Jn.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${qe(Xs.a)} && mp.x<${qe(Xs.b)})
        right=mix(${qe(Xi.s)},right,smoothstep(${qe(Xs.a)},${qe(Xs.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${qe(Jn.columns)}*pitch/(right-bounds.x),mp.x-${qe(ps[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Zi=new q0(Fe.ox,Fe.oz,Fe.ax,Fe.az),A1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ba(e=new Xe(1,1,1),t="stucco"){return xt({key:t,uniforms:{uTint:{value:e},uWalkF:{value:Zi},uStains:it.uStains},surface:A1+`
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
  // IMG_2196/2287. No low sill on the outward garden return behind
  // the trunk. Fade only this generic trace along the blank plaster.
  if (sill1 > 0.) {
    vec2 along = normalize(vec2(4.535,-2.789));
    vec2 face = vec2(-along.y,along.x);
    vec2 delta = wp.xz-vec2(-152.6,54.85);
    float station = dot(delta,along);
    if (dot(wn.xz,face) > .999 && abs(dot(delta,face)) < .001 && station >= -.001)
      sill1 *= smoothstep(1.2,1.55,station);
  }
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
}`})}const E1=`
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
`;function Ji(){const{risers:e,stepAcross:t}=b0.level;return xt({key:"painted",surface:A1+E1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${qe(zt.ax)},${qe(zt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${qe(zt.ox)},${qe(zt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${qe(D0[0])} : (course < 1.5 ? ${qe(D0[1])} : ${qe(D0[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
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
  vec2 axis = vec2(${qe(Fe.ax)},${qe(Fe.az)});
  vec2 rel = wp.xz - vec2(${qe(Fe.ox)},${qe(Fe.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${qe(e[1]-e[0])};
  float rise = ${qe(Le/e.length)};
  float indexStep = floor((along - ${qe(e[0])}) / pitch + .5);
  float lip = along - (${qe(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${qe(e.length)}
      && across > ${qe(t[0])} && across < ${qe(t[1])}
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
}`})}const T1=`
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
`;function Qi(e){return xt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:b1()}},surface:T1+h1+Ar+`
uniform vec4 uLaneA[${s0.segments}]; uniform vec4 uLaneB[${s0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${s0.rectangles}]; uniform vec4 uRectB[${s0.rectangles}]; uniform vec4 uRectC[${s0.rectangles}];
uniform vec4 uMatA[${s0.mats}];
${x1}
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
  for (int i = 0; i < ${s0.segments}; i++) {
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
  for (int i = 0; i < ${s0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${qe(Fe.ox)},${qe(Fe.oz)})) < 0.01;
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
    kind=eva.x<${qe(It.ramp.end)} && eva.y>=${qe(It.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${qe(It.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${qe(_0.miguelInset)};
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
    float pitch = upperEva ? ${qe(It.ramp.pitch)} : 0.42;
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
      float gardenApron=(1.-smoothstep(1.55,3.2,length(p-vec2(-152.,58.8))))
          *(1.-smoothstep(-.65,-.10,verge.x));
      // The three raised treads are at .20, .40 and .60 m.
      float course=tread ? floor(wp.y*5.+.5) : 0.;
      // Fade in beyond the inspection covers. localFinish already
      // returns to the original south paving between 6 and 9.96 m.
      float lane=mouth ? smoothstep(.95,1.45,sg.x)*smoothstep(-.99,-.94,sg.y)
          *(1.-smoothstep(.66,.71,sg.y)) : 0.;
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,jr,jh);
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
      bool ramp=w1.x<${qe(_0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${qe(_0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${s0.mats}; i++) {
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
  ${Yi}
  ${Ki}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function ec(e="terracotta"){return xt({key:e,surface:T1+`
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
}`})}function tc(){return xt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function oc(){return xt({key:"roof",surface:`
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
}`})}function Ks(e=new Xe(.28,.14,.07),t="timber"){return xt({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${qe(Le+eo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ra(e,t){return xt({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function sc(){return xt({key:"glass",physical:!0,surface:`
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
}`})}function nc(){const e=xt({key:"awning",surface:`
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
}`});return e.side=J0,e}function Nn(e="leaves",t=.55){const o=xt({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return o.side=J0,o}function mn(e=new Xe(.2,.15,.11),t="bark"){return xt({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ac(){return xt({key:"pot",surface:`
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
}`})}function vn(e=null,t=new Xe(.78,.78,.74),o="ceramic"){return xt({key:o,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function rc(){return xt({key:"coping",surface:`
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
}`})}function ic(){return xt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function cc(){return xt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function lc(){return xt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function hc({centre:e,depths:t,steps:o}){return xt({key:"water",uniforms:{uBasin:{value:new q0(...e,...t)},uFlight:{value:o?new q0(...o.start,...o.forward):new q0},uBend:{value:new N(...(o==null?void 0:o.bend)??[0,0],o!=null&&o.bend?2:o?1:0)}},physical:!0,surface:`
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
}`})}function fc(){return xt({key:"pooltile",physical:!0,surface:`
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
}`})}function Ha(e=6){return xt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function dc(){const e=xt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=J0,e}function ts(e,t){return xt({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function uc(){return xt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${qe(Fe.ox)},${qe(Fe.oz)});
  vec2 axis = vec2(${qe(Fe.ax)},${qe(Fe.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${qe(xs.find(e=>e.side>0).bays[1])}
                          : ${qe(xs.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${qe(Qe+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${qe(Le+eo+.019)}) < .002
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
}`})}function pc(){return xt({key:"soilmound",surface:`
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
}`})}function mc(e,t,o){const a=e.painted,s=e.ironBlack,r=e.timberDark;o(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),o(s,33.15,33.4,.193,.21,1.76,1.8),o(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),o(e.brass,33.24,33.29,.193,.21,1.615,1.65),pn(t(a),Array.from({length:25},(i,f)=>{const d=-5.22+f*.052,p=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,p,d],[11.36,p,d],[11.36,2.69,d]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;o(r,11.51,11.55,f,f+.075,.805,2.73)}o(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){o(a,11.65,11.78,i-.63,i+.63,4,5.92),o(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)o(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);o(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,d,p,u,m,w){const b=i-d/2,g=i+d/2,v=(A,k,x,E,D,U,B)=>o(A,k,x,f+(m>0?E:-D),f+(m>0?D:-E),p+U,p+B),z=w==="gate";z||v(e.glass,b,g,0,.035,0,u);for(const A of[b-.06,g])v(a,A,A+.06,-.012,z?.11:.122,-.04,u+.065);if(v(a,b-.09,g+.09,0,.11,u,u+.085),v(e.terracotta,b-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let A=b;A<=g;A+=.106)v(s,A,A+.016,.118,.134,0,u);for(const A of[0,.19,u*.53,u-.18,u-.025])v(s,b,g,.104,.126,A,A+.024);for(const A of[b,g-.032])v(s,A,A+.032,.035,.14,0,u);v(r,i-.024,i+.024,.034,.06,0,u);return}const P=Math.ceil(d/.088);for(let A=0;A<P;A++){const k=b+A*d/P;v(A%5===1?e.timberBench:r,k,k+d/P-.003,.034,.063,.01,u)}for(const A of[b,i-.024,g-.048])v(r,A,A+.048,.06,.081,0,u);if(z){for(const A of[.01,u-.13])v(r,b,g,.064,.085,A,A+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let A=.07;A<u-.06;A+=.06)v(r,b+.04,g-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,d,1.58,1.55,1,"grille");for(const[i,f,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,d,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])o(a,i,f,d-.22,d+.108,6.18,6.36),o(a,i,f,d-.16,d+.045,6.36,6.47);o(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])o(r,i,i+.078,-1.8,-1.38,2.89,2.99);o(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),o(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;o(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),o(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),o(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}pn(t(a),Array.from({length:43},(i,f)=>{const d=Math.cos(Math.PI*(1-f/42)),p=30.845+1.155*d,u=3.12-.63*(1-Math.sqrt(1-d*d));return[[p,u,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,u,-1.765]]})),o(e.soil,27.25,27.94,.875,1.035,.82,.961),o(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])o(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])o(a,i,f,.947,1.08,.41,.91),o(a,i,f,.932,1.08,.91,.938);o(a,31.41,31.91,-3.501,-3.48,1.04,1.42),o(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),o(s,31.95,32.02,-1.88,-1.21,2.95,3.006),o(s,31.85,32.09,-1.46,-1.2,2.86,2.95),o(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),o(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])o(s,i,i+.02,f,f+.02,2.58,2.89);const h=ra(new Xe(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const l=Oi();l.name="cast-lid";const c=t(l);for(let i=0;i<48;i++){let f=function(u,m){const w=29.99+Math.cos(u)*.192;return[w,Vt(w)+m,-.63+Math.sin(u)*.192]};const d=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const u of[1,-1]){const m=u>0?.004:-.01,w=[0,u,0],b=c.vertex([29.99,Vt(29.99)+m,-.63],w,0,0),g=v=>c.vertex(f(v,m),w,.192*Math.cos(v),.192*Math.sin(v));c.tri(b,g(u>0?p:d),g(u>0?d:p))}c.quad(f(d,-.01),f(d,.004),f(p,.004),f(p,-.01))}for(const[i,f,d]of[[0,9.79,-1.06],[0,ws,1.06],[xo[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<f;p+=.54){const u=Math.min(f,p+.54);o(a,p,u,d-.06,d+.06,.21,Vt(p)+.114),o(a,p,u,d-.049,d+.049,Vt(p)+.112,Vt(p)+.124)}for(const i of[.45,26.08]){const f=Vt(i);for(let d=0;d<57;d++)o(h,i-.055,i+.055,-1+d*.035,-.982+d*.035,f-.004,f+.007);for(const d of[i-.066,i+.055])o(h,d,d+.011,-1,1,f-.008,f+.008)}for(const[i,f,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=Vt(i)+(i<4?.075:.007);o(h,i-d/2,i+d/2,f-d*.42,f+d*.42,p-.03,p),o(h,i-d*.46,i+d*.46,f-d*.38,f+d*.38,p,p+.004);for(let u=-5;u<=5;u++){const m=i+u*d*.075;o(h,m-.004,m+.004,f-d*.34,f+d*.34,p+.004,p+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=Vt(i),p=i===1.8?2.83:.61;if(o(e.ironGreen,i-.065,i+.065,f-.065,f+.065,d,d+p),o(e.lanternPane,i-.11,i+.11,f-.11,f+.11,d+p-.16,d+p+.042),o(s,i-.133,i+.133,f-.133,f+.133,d+p+.04,d+p+.086),p>1){for(let u=0;u<9;u++){const m=.18-.017*u;o(s,i-m,i+m,f-m,f+m,d+p+.086+u*.02,d+p+.106+u*.02)}o(e.steel,i-.16,i+.16,f-.02,f+.086,d+2.28,d+2.39)}}}const D1=()=>xt({key:"eva-pressed-clay",surface:Pr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${qe(It.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${qe(It.face.porch)};
  bool tread=face==${qe(It.face.tread)};
  float approach=smoothstep(${qe(It.blendStart)},${qe(It.end)},uv.x);
  float pitch=(porch||tread)?${qe(It.porch.pitch)}:${qe(It.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${qe(It.porch.halfJoint)}:mix(${qe(It.clay.halfJoint)},${qe(It.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${qe(It.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),q1=()=>xt({key:"eva-lime",surface:`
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
}`}),C1=()=>xt({key:"eva-earth",surface:`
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
}`});function vc(e,t=1,o=!0){const a=new V0;a.name="W2",a.position.set(u0.ox,0,u0.oz),a.rotation.y=Math.atan2(-u0.az,u0.ax);const s=D1(),r=q1(),n=C1(),h=new Map;function l(k){return h.has(k)||h.set(k,new ft),h.get(k)}function c(k,x,E,D,U,B,L){l(k).box(x,B,D,E,L,U)}function i(k,x,E,D,U,B=0,L=!1){const _=[x,...Es.filter(ue=>ue>x&&ue<E),E];function ne(ue,he){return[ue,Vt(ue)+B,he+(L?j0(ue):0)]}for(let ue=1;ue<_.length;ue++){const he=_[ue-1],R=_[ue];l(k).quadUV(ne(he,D),ne(he,U),ne(R,U),ne(R,D),[he,D],[he,U],[R,U],[R,D])}}let f=0;for(const k of It.drains)i(s,f,k-It.drainHalfWidth,-1,1),i(e.ironBlack,k-It.drainHalfWidth,k+It.drainHalfWidth,-1,1),f=k+It.drainHalfWidth;i(s,f,l0,-1,1,0,!0);const d=k=>{const[x,E]=ot(u0,...H(N0,It.ramp.end,-k));return[x,.5,E]};l(s).quadUV([l0,Vt(l0),j0(l0)-1],[l0,Vt(l0),j0(l0)+1],d(1.05),d(-1.05),[l0,-1],[l0,1],[l0+It.gate-It.ramp.end,1.05],[l0+It.gate-It.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[k,x,E]of[[0,ws,3.6],[xo[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,k,x,1,E,.06);for(const[k,x,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,k,x,1,E);for(const D of[k-.11,x])c(r,D,D+.11,1.1,E,.25,Vt(D)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Vt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(k,x,E,D,U=2){c(r,k,x,E,D,0,Vt((k+x)/2)+U)}p(2.9,3.12,3.6,10.1);for(const k of[6.5,10.84,15.19])p(k,k+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[k,x]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,k,x,-1.5,-1,0,Vt(k)+.29);const D=Vt(k)+.29;c(n,k+.066,x-.066,-1.5+.01,-1.078,D,D+.022),c(r,k,x,-1.078,-.992,D,D+.067);for(const U of[k,x-.066])c(r,U,U+.066,-1.5,-1.078,D,D+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(k,x,E,D,U,B,L=It.face.tread){const _=l(e.terracotta),ne=[[k,B,E],[k,B,D],[x,B,D],[x,B,E]],ue=ne.map(([R,,$])=>[R,U,$]);_.quad(ue[3],ue[2],ue[1],ue[0]);for(let R=0;R<4;R++){const $=(R+1)%4;_.quad(ue[R],ue[$],ne[$],ne[R])}const he=l(s);he.seed=L,he.quadUV([k,B,E],[k,B,D],[x,B,D],[x,B,E],[k,E],[k,D],[x,D],[x,E]),he.seed=It.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,It.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const m=(k,x)=>[k,Vt(k)+x,j0(k)-1],w=(k,x)=>[[30.82,x,-1.8],m(30.82,k),m(32,k),[32,x,-1.8]];Y0(l(e.painted),w(0,.805),0,.32);const b=Hi();b.name="porch-mat",Y0(l(b),w(.015,.82),.015);for(const[k,x,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const D=(B,L)=>[B,Vt(B),L],U=B=>j0(B)-1;l(s).quadUV(D(k,E),D(k,U(k)),D(x,U(x)),D(x,E),[k,E-j0(k)],[k,-1],[x,-1],[x,E-j0(x)])}function g(k,x,E,D,U,B){const L=(_,ne)=>[_,Vt(_)+U,ne];Y0(l(B),[L(k,D),L(k,j0(k)-1-E),L(x,j0(x)-1-E),L(x,D)],0,.25)}const v=34.18,z=(k,x)=>[k,Vt(k)+.19,x];g(32.08,v-.08,0,-2.27,.17,r),Y0(l(n),[z(32.08,-2.27),z(32.08,j0(32.08)-1.081),z(v-.08,j0(v-.08)-1.081),z(v-.08,-2.27)],.02);for(const k of[32,v-.08])g(k,k+.08,0,-2.27,.24,r);const P=(k,x)=>[k,Vt(k)+.24,j0(k)-1-x];Y0(l(r),[P(32.08,.081),P(32.08,0),P(v-.08,0),P(v-.08,.081)],.07),g(v,l0,0,-1.96,.17,r),p(34.18,l0,-2.32,-1.91,2.27);const A=l0-32.94;l(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(s,29.5,l0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),pn(l(e.painted),Array.from({length:31},(k,x)=>{const E=24.82+x*.047,D=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,D,.98],[E,D,1.32],[E,2.66,1.32]]}));for(const k of[24.9,26.02])c(r,k,k+.11,.986,1.31,.32,2.69);for(const[k,x]of[[24.24,24.9],[26.13,28.42]])c(r,k,x,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),mc(e,l,c),o&&P1(l,e,t);for(const[k,x]of h){const E=new mt(x.build(),k);E.name=k===s?"W2-clay":k===r?"W2-lime":k===n?"W2-earth":"W2-"+(Object.keys(e).find(D=>e[D]===k)??(k.name||"leaves")),E.castShadow=E.receiveShadow=!0,a.add(E)}return a}function gc(e,t){const o=new V0;o.name="W2-planting",o.position.set(u0.ox,0,u0.oz),o.rotation.y=Math.atan2(-u0.az,u0.ax);const a=new Map;P1(n=>(a.has(n)||a.set(n,new ft),a.get(n)),e,t);const s=new Set(Object.values(e)),r=Array.from(a,([n,h])=>{const l=new mt(h.build(),n);return l.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),l.castShadow=l.receiveShadow=!0,o.add(l),l});return a.clear(),o.userData.dispose=()=>{o.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},o}function Vn(e,t,o,a,s,r=s*.86){const[n,h]=H(t,o,a);return{id:e,x:n,z:h,angle:Math.atan2(t.az,t.ax),along:s,across:r}}const{along:Zs,across:Js}=b0.pebbleMat,I1={id:"B0",lanes:O0,rectangles:E0,mats:[Vn("walkway",Fe,(Zs[0]+Zs[1])/2,(Js[0]+Js[1])/2,(Zs[1]-Zs[0])/2,(Js[1]-Js[0])/2),Vn("inner",t0,4.85,0,.76),Vn("miguel",r0,4.9,0,.8)]};function Un(e){return{value:new q0(e.ox,e.oz,e.ax,e.az)}}function wc(e){const t=ui(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:Un(N0),uSouth:Un(S0),uGateway:Un(d0),uDeck:{value:new q0(pt.x0,pt.x1,pt.z0,pt.z1)}}}function $o(e,t){const o=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...a)-t,z1:Math.max(...a)+t}}function G1(e){return $o(e.flatMap(({x0:t,x1:o,z0:a,z1:s})=>[[t,a],[o,s]]),0)}const Mo={cervantes:wa(0),west:C0(2,0),eva:co(0),east:co(l0),south:vo(0,0),alberto:C0(ls,0)},Xo=[{id:"B0",bounds:Ts,joins:["cervantes","east","south","alberto"],surface:I1},{id:"E1",bounds:$o([Mo.alberto,C0(kn,0)],6),joins:["alberto"]},{id:"W1",bounds:$o([Mo.west,Mo.cervantes,C0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$o([Yo(-2,-2),Yo(-2,10.5),Yo(53,-2),Yo(53,10.5),Mo.west,Mo.eva],3),joins:["west","eva"]},{id:"W2",bounds:$o([Mo.eva,Mo.east],4),joins:["eva","east"]},{id:"MP2",bounds:$o(ps.flatMap(({a:e,b:t,l:o,r:a,t:s,s:r})=>[vo(e,o),vo(e,s),vo(t,a),vo(t,r)]),4),joins:["south"]}],qs=G1(Xo.map(e=>e.bounds)),xc={x0:-245,x1:-75,z0:-35,z1:135},R1=G1([xc,$r,$o([[qs.x0,qs.z0],[qs.x1,qs.z1]],12)]),bc=Xo.flatMap(e=>e.surface?[e.surface]:[]);function yc(e,t,o){const a=[{id:"W1",build:()=>Di(t,o)},{id:"W2",build:()=>gc(t,o)}],s=new Set(Xo.map(n=>n.id));if(s.size!==Xo.length)throw Error("Duplicate section ID");for(const[n,[h,l]]of Object.entries(Mo)){const c=Xo.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||l<i.z0||l>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:h})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const l=Xo.find(d=>d.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(d,p,u){const m=Math.hypot(Math.max(0,l.x0-d,d-l.x1),Math.max(0,l.z0-p,p-l.z1));if(!c&&m<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(u?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,h,l=!1){let c=!1;for(const i of r)i.update(n,h,l)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function Mc(){const e=Pa.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Pa.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function Sc(e,t,o,a){const s=a??qs,r=a??R1,n=new N((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const h=n.clone().addScaledVector(t,200);e.position.copy(h),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(h),l.lookAt(n),l.updateMatrixWorld(!0);const c=l.matrixWorldInverse.copy(l.matrixWorld).invert(),i=a?[a]:Xo.map(E=>E.bounds);let f=1/0,d=-1/0,p=1/0,u=-1/0;const m=new N;for(const E of i)for(const D of[E.x0-3,E.x1+3])for(const U of[E.z0-3,E.z1+3])for(const B of[a?-4:-.5,8])m.set(D,B,U).applyMatrix4(c),f=Math.min(f,m.x),d=Math.max(d,m.x),p=Math.min(p,m.y),u=Math.max(u,m.y);let w=1/0,b=-1/0;for(const E of[r.x0,r.x1])for(const D of[r.z0,r.z1])for(const U of[a?-4:-1,14])m.set(E,U,D).applyMatrix4(c),w=Math.min(w,-m.z),b=Math.max(b,-m.z);l.left=f,l.right=d,l.bottom=p,l.top=u,l.near=Math.max(.5,w-5),l.far=b+5,l.updateProjectionMatrix();const g=d-f,v=u-p,z=o/Math.max(g,v),P=Math.min(o,Math.max(256,Math.ceil(g*z/64)*64)),A=Math.min(o,Math.max(256,Math.ceil(v*z/64)*64));e.shadow.mapSize.set(P,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const k=l.far-l.near,x=Math.max(g,v)/o;return e.shadow.bias=-.05/k,e.shadow.normalBias=x*2.6,e.shadow.radius=1,it.uPcss.value.set(k,x,2*Math.tan(.265*Math.PI/180),14),{range:k,texelM:x}}const Oa="villacana-pilot-settings-v2";class Ya{constructor(t={}){Me(this,"value");Me(this,"listeners",[]);let o={};try{o=JSON.parse(localStorage.getItem(Oa)??"{}")}catch{}this.value={...Ra,...o,...t},this.value.quality in Oo||(this.value.quality=Ra.quality)}set(t,o){if(this.value[t]!==o){this.value[t]=o;try{localStorage.setItem(Oa,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function zc(){const{scene:e}=await new H1().loadAsync(lr("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(qo.x,qo.soil-.012,qo.z),e.rotation.y=qo.turn*Math.PI/180,e.traverse(t=>{var s;if(!(t instanceof mt))return;const o=t.material,a=o.name==="banana-leaf";t.material=xt({key:o.name,params:{side:J0,map:o.map,alphaTest:o.alphaTest},translucency:a,alphaTest:o.alphaTest,uniforms:{uAtlas:{value:o.map},uGlow:{value:o.emissiveMap??o.map}},surface:`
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
}`}),t.castShadow=t.receiveShadow=!0,(s=o.normalMap)==null||s.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=o.emissiveMap)==null?void 0:r.dispose()}),o.dispose()}),e}const Cs=29.04,Zo=Ut(y0.lane.to,[y0.lane.to[0]-y0.lane.from[0],y0.lane.to[1]-y0.lane.from[1]]),_1=.0101,Q0=.742,kc=(e,t)=>H(Zo,-e+_1*t,t);function Pc(e,t){if(Math.abs(e-Zo.ox)>2.1||Math.abs(t-Zo.oz)>2.1)return!1;const[o,a]=ot(Zo,e,t),s=-o+_1*a;return Math.abs(a)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(a)>.705}function Ac(e){const t=(o,a,s,r)=>{const n=r.map(([h,l])=>kc(h,a*l));a<0&&n.reverse(),o.horizontal(n,s);for(let h=0;h<n.length;h++){const[l,c]=n[h],[i,f]=n[(h+1)%n.length];o.quad([l,-.012,c],[i,-.012,f],[i,s,f],[l,s,c])}};for(const o of[1,-1]){const a=o>0,s=a?5.91:1.67,r=a?7.34:1.81,n=Q0,h=.886,l=h-.006;t(e.painted,o,a?.5:.208,[[n,n],[s,n],[s,h],[h,h],[h,r],[n,r]]),a?t(e.coir,o,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,r],[l,r]]):t(e.coir,o,.138,[[l,l],[s,l],[s,r],[l,r]])}}function Ec(e){const[,t,o]=O0.find(h=>h.id==="cervantes").pts,a=Ut(t,[o[0]-t[0],o[1]-t[1]]),s=(h,l,c,i,f,d,p)=>{const[u,m,w,b]=Ht(a,l,c,-f,-i),g=([v,z],P)=>[v,P,z];h.quad(g(b,d),g(w,d),g(w,p),g(b,p)),h.quad(g(m,d),g(u,d),g(u,p),g(m,p)),h.horizontal([u,m,w,b],p)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),B0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),B0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=H(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function Tc(e){const t=new ft,o=(r,n,h,l,c,i)=>{const[f,d]=H(Zo,-(r+n)/2,(h+l)/2);t.obox(f,d,Zo.ax,Zo.az,n-r,l-h,c,i)};t.seed=-1,o(.768,1.205,-Q0,Q0,-.006,.0015),t.seed=0,o(.9,1.06,-Q0,Q0,.0015,.003),t.seed=1,o(.9,.914,-Q0,Q0,.003,.006),o(1.046,1.06,-Q0,Q0,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;o(.914,1.046,Math.max(-Q0,n-.008),Math.min(Q0,n+.008),.003,.006)}const a=xt({key:"elena-corner-drain",surface:`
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
}`}),s=new mt(t.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function B0(e,t,o,a,s,r,n){e.horizontal(Ht(t,a,s,r,n),o,!1)}function Dc(e){const{from:t,to:o}=y0.lane,a=Ut(t,[o[0]-t[0],o[1]-t[1]]),s=(A,k,x,E,D,U,B)=>{const[L,_]=H(a,(k+x)/2,(E+D)/2);A.obox(L,_,a.ax,a.az,x-k,D-E,U,B)},r=(A,k,x,[E,D,U,B],[L,_,ne,ue])=>{s(A,E,D,U,B,k,x),E<L&&B0(A,a,k,E,L,U,B),_<D&&B0(A,a,k,_,D,U,B),U<ne&&B0(A,a,k,L,_,U,ne),ue<B&&B0(A,a,k,L,_,ue,B)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:h,width:l}=y0.gardenWindow,c=-1.5-l/2,i=-1.5+l/2,f=n+h;s(e.timberDark,19.675,19.715,c,i,n,f);for(let A=0;A<24;A++){const k=n+A*h/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,k,k+h/24-.007),A>0&&B0(e.timberDark,a,k,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),B0(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let A=0;A<=6;A++){const k=c+.02+A*(l-.04)/6;s(e.ironG,19.782,19.802,k-.009,k+.009,n,f)}for(const A of[n+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,A,A+.023);for(const k of[c+.02,i-.02])s(e.ironG,19.672,19.8,k-.012,k+.012,A,A+.023)}const d=H(a,18.55,1.16),p=H(a,19.55,.819),u=p[0]-d[0],m=p[1]-d[1],w=Math.hypot(u,m);e.painted.obox((d[0]+p[0])/2,(d[1]+p[1])/2,u/w,m/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),B0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(A,k,x,E,D)=>s(A,19.78-k,19.78+k,.954-E,.954+E,x,D);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const g=(A,k,x,E,D,U)=>{const B=(L,_,ne,ue=0)=>{const he=L%4<2?1:-1,R=(L+1)%4<2?1:-1,[$,X]=H(a,19.78+he*_-R*ue,.954+R*_+he*ue);return[$,ne,X]};for(let L=0;L<4;L++)if(A.quad(B(L,x,k),B(L+1,x,k),B(L+1,D,E),B(L,D,E)),U)for(const _ of[L,L+1]){const ne=_===L?U:-U,ue=B(_,x+.002,k),he=B(_,x+.002,k,ne),R=B(_,D+.002,E,ne),$=B(_,D+.002,E);ne>0?e.ironB.quad(ue,he,R,$):e.ironB.quad(he,ue,$,R)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((d[0]+p[0])/2+.15*a.cx,(d[1]+p[1])/2+.15*a.cz,u/w,m/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=Cs,z=(A,k,x,E,D,U,B)=>s(A,v+k,v+x,E,D,U,B);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),B0(e.painted,a,.055,v-.63,v+.63,1.57,2.02),r(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),B0(e.terra,a,1.365,v-.475,v+.475,1.805,1.925),B0(e.stucco,a,1.81,v-.565,v+.565,2.04,2.415),r(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const A of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,A,A+.018);for(const k of[-.548,.548])z(e.ironG,k-.01,k+.01,1.615,1.932,A,A+.018)}const P=(A,k,x)=>{const[E,D]=H(a,v+A,k);return[E,x,D]};for(let A=0;A<11;A++){const k=(A-5)*.109,x=A%2===1,E=(U,B)=>{const L=x?20:1,_=(ne,ue)=>{const he=Math.PI*(4*ne/L+ue/2+.25);return P(k+.013*Math.cos(he),1.608+.013*Math.sin(he),U+(B-U)*ne/L)};for(let ne=0;ne<L;ne++)for(let ue=0;ue<4;ue++)e.ironG.quad(_(ne,ue),_(ne+1,ue),_(ne+1,ue+1),_(ne,ue+1))};if(!x){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const D=(U,B,L)=>{const _=Math.PI*U/8;return P(k+(.045+B)*Math.cos(_),L,1.59+(.069+B)*Math.sin(_))};for(let U=0;U<16;U++){for(const B of[1.598,1.618]){const L=B===1.618?U:U+1,_=2*U+1-L;e.ironG.quad(D(L,.008,B),D(_,.008,B),D(_,-.008,B),D(L,-.008,B))}for(const B of[-.008,.008]){const L=B<0?U:U+1,_=2*U+1-L;e.ironG.quad(D(L,B,1.618),D(_,B,1.618),D(_,B,1.598),D(L,B,1.598))}}}Ac(e),Ec(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function qc(e,t){const o=new ft,a=(n,h,l,c,i,f)=>{const[d,p]=H(t,Cs+n,(l+c)/2);o.obox(d,p,t.ax,t.az,h,c-l,i,f)};o.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){o.seed=0;for(const h of[n-.194,n+.194])a(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,h,h+.052);const l=Cs+n;h>1.404&&B0(o,t,h,l-.172,l+.172,1.852,1.896)}for(let h=0;h<22;h++){o.seed=1+h+(n>0?22:0);const l=1.456+.039*h+(h>=11?.052:0),c=(f,d,p)=>{const[u,m]=H(t,Cs+n+f*.174,1.852+d);return[u,l+p,m]},i=(f,d,p,u)=>o.quad(c(1,f,d),c(-1,f,d),c(-1,p,u),c(1,p,u));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=xt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${t.ax},${t.az});
  vec2 p = wp.xz - vec2(${t.ox},${t.oz});
  float u = dot(p,lane) - ${Cs};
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
}`}),r=new mt(o.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function Cc(e,t){const{from:o,to:a}=y0.lane,s=Ut(o,[a[0]-o[0],a[1]-o[1]]);qc(e,s),Tc(e);const r=(z,P,A)=>{const[k,x]=H(s,z,P);return new N(k,A,x)},n=Oe(2461),h=new ft,l=[],c=[],i=new N(0,1,0),f=(z,P,A,k)=>{const x=P.clone().sub(z).normalize(),E=new N(-s.cx,0,-s.cz).cross(x).normalize(),D=x.clone().cross(E),U=(_,ne,ue)=>{const he=ue*Math.PI/3;return _.clone().addScaledVector(E,ne*Math.cos(he)).addScaledVector(D,ne*Math.sin(he)).toArray()},B=z.clone().addScaledVector(x,-A*.55),L=P.clone().addScaledVector(x,k*.55);for(let _=0;_<6;_++)h.quad(U(B,A,_),U(B,A,_+1),U(L,k,_+1),U(L,k,_))},d=(z,P)=>{f(z,P,.007,.002);for(let A=0;A<9;A++){const k=z.clone().lerp(P,.2+.1*A),x=A*2.4+n()*.5,E=new N(Math.cos(x),n()-.53,Math.sin(x)).normalize(),D=new Go().setFromUnitVectors(i,E);D.multiply(new Go().setFromAxisAngle(i,n()*Math.PI));const U=.061+.047*n();l.push(new M0().compose(k,D,new N(U,U,U))),c.push(new Xe(.066,.147,.031).multiplyScalar(.58+n()*.83))}},p=(z,P,A)=>{const k=new Fs(z),x=6*(z.length-1),E=k.getPoints(x),D=new N(-s.cx,0,-s.cz),U=E.map((B,L)=>{const _=k.getTangent(L/x),ne=D.clone().cross(_).normalize(),ue=_.clone().cross(ne),he=Gt.lerp(P,A,L/x)*(1+.06*Math.cos(1.2*L));return Array.from({length:10},(R,$)=>{const X=$*Math.PI/5+.016*L,ee=he*(1+.09*Math.cos(3*X+.13*L));return B.clone().addScaledVector(ne,ee*Math.cos(X)).addScaledVector(ue,ee*Math.sin(X)).toArray()})});for(let B=1;B<U.length;B++){const L=U[B-1],_=U[B];for(let ne=0;ne<10;ne++)h.quad(L[ne],L[(ne+1)%10],_[(ne+1)%10],_[ne])}return E},u=r(28.33,1.875,1.015),m=p([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),u,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),w=[p([u,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const z of w)for(let P=0;P<7;P++){const A=z[Math.round((z.length-1)*(.13+.14*P))],k=new N((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);d(A,A.clone().add(k).addScaledVector(new N(s.cx,0,s.cz),-.105))}for(let z=0;z<13;z++){const P=18.65+.1*z,A=Math.max(1.04,1.32-.341*(P-18.55)),k=r(P,A,.15),x=r(P,A,.35+n()*.09);f(k,x,.016,.011);for(let E=0;E<11;E++){const D=E*2.4+n()*.3,U=r(P+.105*Math.cos(D),A+.15*Math.sin(D),.43+n()*.21);d(k.clone().lerp(x,.35+.065*E),U)}}const b=new Z0;b.setAttribute("position",new Kt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Kt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const g=new va(b,t.leaves,l.length);l.forEach((z,P)=>{g.setMatrixAt(P,z),g.setColorAt(P,c[P])});const v=new mt(h.build(),t.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const z of[v,g])z.castShadow=z.receiveShadow=!0,e.add(z)}function Ic(e,t){const o=Oe(2446),a=t(e.bark),s=t(xt({key:"e1-garden",params:{side:J0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=ya(o,.65,(d,p,u,m,w)=>Yt(a,d,p,u,m,w),(d,p,u,m,w,b,g)=>{const v=new N(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),z=d.clone().add(new N(Math.cos(p)*u,w-b,Math.sin(p)*u)),P=d.clone().lerp(z,.48);P.y+=b*.26,s.seed=g,s.quad(w0(d),w0(P.clone().add(v)),w0(z),w0(P.sub(v)))}),{pollardedTree:n,floweringShrub:h,lantern:l}=Ea.furtherNorthLawn,c=et(n.s,n.o,St+1.78);Yt(a,et(n.s,n.o,St),c,.21,.16,9);for(let d=0;d<7;d++){const p=et(n.s+.48*Math.cos(d*2.4),n.o+.46*Math.sin(d*2.4),St+2.25+o()*.44);Yt(a,c,p,.11,.064,8),r.shrub(p,d,.42,.21)}r.shrub(et(h.s,h.o,St),h.s,h.height,h.radius,1.2);for(const d of[-1,1])r.climber(et(104.2+d*.83,-4.35,St),et(104.2+d*.76,-4.38,1.43),et(104.2+d*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);Yt(i,et(l.s,l.o,St),et(l.s,l.o,l.height+St),.048,.033,10),Yt(i,et(l.s,l.o,l.height+St),et(l.s,l.o,l.height+St+.08),.09,.2,8),Yt(t(e.ceramicWhite),et(l.s,l.o,l.height+St+.08),et(l.s,l.o,l.height+St+.35),.15,.21,8),Yt(i,et(l.s,l.o,l.height+St+.35),et(l.s,l.o,l.height+St+.55),.26,.017,8);const f=t(e.timberGreen);for(const d of Ea.candelabraCacti.items){const p=et(d.s,d.o,.88);Yt(a,et(d.s,d.o,-.36),p,d.trunkRadius,d.trunkRadius*.68,9);for(let u=0;u<22;u++){const m=u*2.4,w=(.12+.32*o())*d.spread,b=d.s+Math.cos(m)*w,g=d.o+Math.sin(m)*w*.68,v=et(b,g,1.5+o()*.61),z=et(b,g,d.height-.9*o());Yt(f,p,v,.105,.086,6),Yt(f,v,z,.091,.045,6);const P=et(b+.19*Math.cos(m),g+.19*Math.sin(m),v.y+.35);Yt(f,v,P,.071,.056,6),Yt(f,P,et(b+.19*Math.cos(m),g+.19*Math.sin(m),z.y-.26),.055,.027,6)}}return r}const Gc=()=>xt({key:"e1-clay",surface:h1+`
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
}`});function Rc(e,t){const o=new V0;o.name="E1";const a=new Map;function s(u){return a.has(u)||a.set(u,new ft),a.get(u)}function r(u,m,w){const[b,g]=C0(u,m);return[b,w,g]}function n(u,m,w,b,g,v,z,P=z){Y0(s(u),[r(m,b,z),r(m,g,z),r(w,g,P),r(w,b,P)],0,v)}const h=s(t),l=[[ls,0],[ls+.5,-.012],[90.8,-.012],[93.1,St-.014],[128,St-.014],[130,0]];for(let u=1;u<l.length;u++){const[m,w]=l[u-1],[b,g]=l[u];h.quad(r(m,-6,0),r(m,-5,w),r(b,-5,g),r(b,-6,0)),h.quad(r(m,-5,w),r(m,2,w),r(b,2,g),r(b,-5,g)),h.quad(r(m,2,w),r(m,3,0),r(b,3,0),r(b,2,g))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Gc();n(c,ls,Ps,-.95,.95,-.4,0),n(c,Ps,Is,As,.95,-.4,0,St);for(const[u,m]of[Ps,Uo[1],Uo[0]].entries()){const w=[Uo[1],Uo[0],Is][u],b=as((m+w)/2,-.4);n(e.stucco,m,w,-.95,As,-.4,b-.032);const g=u===2?w:w-.085;n(c,m,g,-.95,As,b-.032,b),g<w&&n(e.junctionStone,g,w,-.95,As,b-.032,b)}n(c,Is,96.6,-.95,.95,-.4,St),n(c,94.6,96.6,-2,-.95,-.4,St),n(c,96.6,128,-.95,.95,-.4,St),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,St);const i=qn.gardenWall;n(e.stucco,...os(i.s),-4.76,-4.54,-.4,St+i.heightStart,St+i.heightEnd),n(e.stucco,...os(i.s),-4.23,-4.07,-.4,St+.15,St+.38),n(e.stucco,ls,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+as(93,.6));for(const u of[83.5,90]){n(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)n(e.timber,u-.45+m*.114,u-.344+m*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const m=i.door.s-.575+u*.048,w=b=>Math.sqrt(Math.max(0,b*b-(m+.024-i.door.s)**2));n(e.painted,m,m+.048,-4.55,-4.46,St,St+1.58+w(.58)),Math.abs(m+.024-i.door.s)<.46&&n(e.timberDark,m,m+.047,-4.47,-4.44,St,St+1.49+w(.46))}const f=Ic(e,s);for(const u of s1.planters){const[m,w]=u.s;if(m<71||w>kn)continue;const[b,g]=[...u.o].sort((P,A)=>P-A),v=P=>Math.max(as(P,b),as(P,g),as(P,.5))+u.height,z=[m,Ps,...Uo.slice().reverse(),w].filter(P=>P>=m&&P<=w);for(let P=1;P<z.length;P++){const A=z[P-1],k=z[P];n(e.painted,A,k,b,g,-.4,v(A),v(k));const x=Math.min(.055,(g-b)*.2);n(e.soil,A+.025,k-.025,b+x,g-x,-.38,v(A)+.006,v(k)+.006);const E=u.height>.3||u.id==="cervantes-alberto-corner-bed";E&&u.coping!=="brick"&&n(e.foliageCore,A+.008,k-.008,b+.074,g-.074,Math.min(v(A),v(k)),v(A)+.89,v(k)+.89);const D=Math.ceil((k-A)/.5);for(let U=0;U<D;U++){const B=(U+.5)/D,L=A+(k-A)*B,_=et(L,(b+g)/2,v(A)*(1-B)+v(k)*B);f.shrub(_,L,u.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(g-b)*.4),E?0:1.25)}}u.coping==="brick"&&n(e.terracotta,m,w,b-.015,b+.135,v(m),v(m)+.038)}const d=qn.seatPillar;n(e.stucco,...os(d.s),-1.8,-.95,-.4,St+d.seatHeight),n(e.stucco,...os(d.s),-1.8,-1.37,St+d.seatHeight,St+d.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,St+d.pillarHeight,St+d.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,St+.54,St+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,St+.57,St+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,St+1.15,St+1.36);const p=qn.brickSteps;for(let u=0;u<p.risers;u++){const m=-.95-u*.28,w=St+p.totalRise*(u+1)/p.risers;n(e.painted,...os(p.s),m-.28,m,-.4,w-.036);for(let b=0;b<6;b++){const g=p.s[0]+b*.126;n(e.terracotta,g,g+.124,m-.28,m+.015,w-.036,w)}}n(e.terracotta,...os(p.s),-2.18,-1.79,-.4,St+p.totalRise);for(const[u,m]of a){const w=new mt(m.build(),u);w.receiveShadow=!0,w.castShadow=u!==t,w.name="E1-"+u.name,o.add(w)}return o}function os(e){return[e[0],e[1]]}function _c({x0:e,x1:t,z0:o,z1:a}){const s=new Eo([[e,-a],[e,-o],[t,-o],[t,-a]].map(([r,n])=>new h0(r,n)));return s.holes.push(new hr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[h,l]=C0(r,n);return new h0(h,-l)}))),new fr(s).rotateX(-Math.PI/2)}function Wc(e){const t=new V0;t.name="D2";const o=xt({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(g){return a.has(g)||a.set(g,new ft),a.get(g)}function r(g,v,z=Ao(g)){const[P,A]=Yo(g,v);return[P,z,A]}const n=[[-70,2],[-2,2],[...Po(...C0(2,-1.03))],[...Po(...C0(2,1.03))],[2,6.49],[44,6.49],[...Po(...co(0,-1))],[...Po(...co(0,1))],[...Po(...co(0,3.6))],[51,2],[105,2]];for(let g=1;g<n.length;g++){const[v,z]=n[g-1],[P,A]=n[g];s(o).quadUV(r(v,-2.4),r(P,-2.4),r(P,A),r(v,z),[v,-2.4],[P,-2.4],[P,A],[v,z]),s(e.stucco).quad(r(v,z),r(P,A),r(P,A,0),r(v,z,0))}function h(g,v,z,P,A,k,x){const[E,D]=Yo((v+z)/2,(P+A)/2);s(g).obox(E,D,fn.ax,fn.az,z-v,A-P,k,x)}for(let g=-70;g<105;g++){const v=Ao(g);h(e.painted,g,g+1,-2.46,-2.19,0,v+.12),h(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),h(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const l=Oe(2269),c=new va(new uo(1,1),e.foliageCore,352),i=new dr;for(let g=0;g<16;g++){const v=-64+g*11+l()*3,z=6+l()*5;h(e.bark,v-.17,v+.17,-5.78,-5.44,0,z);for(let P=0;P<22;P++){const A=P*2.4,[k,x]=Yo(v+Math.min(2.4,P*.23)*Math.sin(A),-5.6+Math.min(2.4,P*.23)*Math.cos(A));i.position.set(k,z-1.6+l()*3.6,x),i.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),i.rotation.set(.22*l(),A,.33*l()),i.updateMatrix(),c.setMatrixAt(g*22+P,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(r(g,-35,-.12),r(v,-35,-.12),r(v,48,-.12),r(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(r(g,2),r(v,2),r(v,6.5),r(g,6.5));for(const g of[-69,103])h(e.lawn,g-1,g+1,2,14,0,.78),h(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=Ao(g);if(h(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const z=P=>Ao(P)-.23*Ns((35.5-P)/16,0,1);Y0(s(e.lawn),[r(g,6.58,v+.04),r(g+1,6.58,Ao(g+1)+.04),r(g+1,9.1,z(g+1)),r(g,9.1,z(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Po(g,v),P=6.78,A=Ao(z);h(e.stucco,z-.14,z+.14,P-.14,P+.14,A-.04,A+.052);const k=(x,E,D,U)=>h(x,z-E,z+E,P-E,P+E,A+D,A+U);k(e.ironBlack,.1,0,.29),k(e.ironBlack,.049,.27,2.65),k(e.ironBlack,.17,2.65,2.72),k(e.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const E of[-.14,.14])h(e.ironBlack,z+x-.013,z+x+.013,P+E-.013,P+E+.013,A+2.72,A+3.09);k(e.ironBlack,.2,3.09,3.15),k(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(E,D,U)=>{const[B,L]=C0(E,D*g);return[B,U,L]},z=g<0?-2:2,P=v(2,1.08,.87),A=v(6.4,1.1,.94),k=r(z,6.49,.89),x=r(z,2,.87);if(g>0){const E=v(6.4,2.22,.938);Y0(s(e.lawn),[P,k,E,A],0,0)}else Y0(s(e.lawn),[x,P,A,k],0,0)}const[f,d]=xo,p=s(D1());function u(g,v,z=m1(g,v)){const[P,A]=co(g,v);return[P,z,A]}const m=s(e.painted),w=s(C1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<b.length;g++){const v=b[g-1],z=b[g],P=dn(v),A=dn(z);if(p.quadUV(u(P,v),u(A,z),u(d,z),u(d,v),[P,v],[A,z],[d,z],[d,v]),z<=3.6){const k=(x,E)=>u(x,E,.88-.001*x);w.quad(k(ws,v),k(ws,z),k(A,z),g===1?k(A,z):k(P,v))}for(const[k,x]of[[P-.1,A-.1],[d,d]]){const E=(D,U)=>u(D,U,.93);m.quad(E(k,v),E(x,z),E(x+.1,z),E(k+.1,v)),m.quad(u(k,v,0),u(x,z,0),E(x,z),E(k,v)),m.quad(E(k+.1,v),E(x+.1,z),u(x+.1,z,0),u(k+.1,v,0)),g===1&&m.quad(u(k,v,0),E(k,v),E(k+.1,v),u(k+.1,v,0)),g===b.length-1&&m.quad(E(x,z),u(x,z,0),u(x+.1,z,0),E(x+.1,z))}}Y0(s(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),Y0(s(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(f-.1,5.3,.83),u(f-.1,3.6,.83)],0,0),s(e.stucco).quad(u(f,5.3),u(f,5.3,0),u(d,5.3,0),u(d,5.3)),w.quad(u(0,3.6,.88),u(0,3.6,0),u(f-.1,3.6,0),u(f-.1,3.6,.88)),w.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[g,v]of a){const z=new mt(v.build(),g);z.name="D2-"+g.name,z.receiveShadow=!0,z.castShadow=g!==o&&v!==p,t.add(z)}return t}function jc(e,t,o,a){const s=e.outline,r=s.length;function n(g,v){return s.map(([z,P],A)=>{const k=s[(A+r-1)%r],x=s[(A+1)%r],[E,D]=vo(z-g*Math.sign(x[1]-k[1]),P+g*Math.sign(x[0]-k[0]));return[E,v,D]})}const h=e.height,l=e.wall,c=h-.052,i=n(.012,0),f=n(.012,h-.04),d=n(0,h-.04),p=n(0,h),u=n(l,h),m=n(l,c);function w(g,v,z){for(let P=0;P<r;P++){const A=(P+1)%r;g.quad(v[P],z[P],z[A],v[A])}}w(t,i,f),w(o,f,d),w(o,d,p),w(o,p,u),w(t,u,m);function b(g,v,z){const P=v.map(A=>g.vertex(A,[0,z,0],A[0],A[2]));for(const[A,k,x]of yn.triangulateShape(v.map(([E,,D])=>new h0(E,D)),[]))g.tri(P[A],P[z>0?x:k],P[z>0?k:x])}return b(a,m,1),b(t,i,-1),c}function Lc(e,t,o,a){const{width:s,bottom:r,height:n,projection:h,bars:l,mid:c,frame:i}=e;function f(m,w,b,g,v,z,P){const A=(k,x)=>{const[E,D]=H(i,c+k,-x);return[E,P,D]};Y0(m,[A(w,v),A(w,g),A(b,g),A(b,v)],P-z)}const d=s/2,p=h,u=r+n;f(a,-d-.07,d+.07,0,p+.035,r-.055,r),f(t,-d,d,0,.038,r,u);for(const m of[-d,0,d])f(t,m-.025,m+.025,.038,.073,r,u);for(let m=r+.045;m<u-.05;m+=.088)for(const w of[-1,1]){const b=w*d/2;f(t,b-d/2+.028,b+d/2-.028,.038,.06,m,m+.078)}for(let m=0;m<l;m++){const w=-d+m*s/(l-1);f(o,w-.012,w+.012,p-.012,p+.012,r,u)}for(const m of[-1,1]){const w=m*d;f(o,w-.012,w+.012,p/2-.012,p/2+.012,r,u);for(const b of[r+.04,r+.48,u-.1])f(o,w-.016,w+.016,.065,p-.012,b,b+.03)}for(const m of[r+.04,r+.48,u-.1])f(o,-d-.025,d+.025,p+.012,p+.04,m,m+.03)}function Fc(e,t){const o=new V0;o.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new ft),a.get(i)}const r=new ft,n=s("bark");function h(i,f,d,p,u,m,w){const b=new N(Math.cos(f),0,Math.sin(f)),g=new N(-b.z,0,b.x);r.seed=w;const v=(z,P)=>w0(i.clone().addScaledVector(b,d*z).addScaledVector(g,p*P).add(new N(0,u*z-m*z*z-.26*p*Math.abs(P),0)));for(const z of[-1,1])r.quad(v(0,0),v(.48,0),v(.48,z),v(0,z*.03)),r.quad(v(.48,0),v(1,0),v(1,z*.035),v(.48,z))}for(const i of _r){const f=jc(i,s("stucco"),s("coping"),s("soilMound")),d=i.planting;for(let p=0,u=d.along[0];u<=d.along[1]+1e-6;u+=d.spacing,p++){const m=Oe(jo(i.id+"-"+p)),[w,b]=vo(u,d.across),g=new N(w,f-.009,b);if(d.kind==="mixed"&&p%2)for(let v=0;v<30;v++)h(g,v*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const v=ya(m,t,(P,A,k,x,E)=>Yt(n,P,A,k,x,E),h),z=d.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);v.shrub(g,m()*6.28,d.scale*d.heightScale*(.93+.16*m()),z)}}}for(const i of u1)Lc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const l=xt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=J0;function c(i,f,d){const p=new mt(f.build(),d);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,o.add(p)}c("leaves",r,l);for(const[i,f]of a)c(i,f,e[i]);return o.userData.dispose=()=>{o.removeFromParent();for(const i of o.children)i instanceof mt&&i.geometry.dispose();l.dispose()},o}const ia=.026,W1=46,Io=W1*ia/2;function Nc(e,t){const o=document.createElement("canvas");o.width=1536,o.height=192;const a=o.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new Mn(o);s.colorSpace=ga;const r=vn(s,new Xe(.95,.94,.89),"W1-letters"),n=[],h=[],l=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}a.fillText(p,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...w0(et(c+(.5-m)*.079,.968,2.063+(w-.5)*.167))),h.push((i+m)*116/1536,w);const u=i*4;l.push(u,u+2,u+1,u+2,u+3,u+1),c-=.085,i++}const f=new Z0;f.setAttribute("position",new Kt(n,3)),f.setAttribute("uv",new Kt(h,2)),f.setAttribute("aSeed",new Kt(new Array(n.length/3).fill(0),1)),f.setIndex(l),f.computeVertexNormals(),r.side=J0;const d=new mt(f,r);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function Vc(e,t,o,a){const s=o("ironBlack"),r=o("ironGreen");function n(c,i,f,d){const p=d/2;t("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,f,f+d*1.32);for(const m of[-1,1])for(const w of[-1,1]){const b=et(c+m*p*.78,i+w*p*.78,f),g=et(c+m*p,i+w*p,f+d*1.35);Yt(s,b,g,.01),Yt(s,g,et(c,i,f+d*1.87),.018)}t("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,f-.014,f+.014),t("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,f+d*1.31,f+d*1.36);const u=(m,w,b)=>w0(et(c+(m===0||m===3?-w:w),i+(m<2?-w:w),f+d*b));for(let m=0;m<4;m++){const w=(m+1)%4;s.quad(u(w,p*1.15,1.36),u(m,p*1.15,1.36),u(m,.018,1.86),u(w,.018,1.86))}Yt(s,et(c,i,f+d*1.72),et(c,i,f+d*2.07),.035,.012)}function h(c,i,f,d,p){const u=c-f/2,m=c+f/2;t("painted",u-.055,m+.055,i-.19,i+.08,d-.19,d),t("terracotta",u-.05,m+.05,i-.205,i+.12,d,d+.032),t("painted",u-.07,m+.07,i-.18,i+.08,p,p+.085),t("painted",u-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const w=Math.round(f/.109);for(let b=0;b<=w;b++){const g=u+b*f/w;t("ironGreen",g-.009,g+.009,i-.169,i-.15,d+.03,p)}for(const b of[d+.08,d+.48,d+.56,p-.55,p-.47,p-.04]){t("ironGreen",u-.012,m+.012,i-.178,i-.153,b,b+.021);for(const g of[u,m])t("ironGreen",g-.011,g+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:c,face:i,width:f,sill:d,head:p},u)=>{if(u)for(const w of[-1,1]){const b=c+w*f*.25;t("timberBench",b-f*.245,b+f*.245,i+.077,i+.122,d,p);for(const g of[-1,1]){const v=b+g*(f*.25-.032);t("timberDark",v-.029,v+.029,i+.047,i+.079,d,p)}for(let g=d+.09;g<p-.05;g+=.055)t("timberDark",b-f*.25+.061,b+f*.25-.061,i+.064,i+.08,g,g+.043)}if(!u){t("timberBench",c-.405,c+.405,i+.092,i+.122,d,p),t("timber",c-.322,c+.322,i+.07,i+.092,d+.092,p-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,d+.123,p-.128);for(const b of[-1,1]){const g=c+b*.37;t("timberDark",g-.036,g+.036,i+.035,i+.1,d,p)}for(let b=0;b<48;b++){const g=c-.48+b*.02;t("painted",g,g+.02,i-.064,i+.014,d-.15-.045*Math.sin(Math.PI*(b%12)/12),d)}t("terracotta",c-.5,c+.5,i-.052,i+.119,d-.044,d+.011);for(const b of[-1,1]){const g=c+b*(f/2+.055);t("painted",g-.055,g+.055,i-.047,i+.02,d-.14,p+.043)}const w=[[c-Io,p]];for(let b=0;b<W1;b++){const g=b*ia-Io,v=c+((b+1)*ia-Io),z=2.59+.122*Math.cos(5.1*g);w.push([c+g,z],[v,z]),t("painted",c+g,v,.804,1.32,z-.006,z+.065),t("coping",c+g,v,.846,.99,z-.043,z-.005)}w.push([c+Io,p]),aa(o("stucco"),Ho,.985,1.26,w);return}t("stucco",c-f/2,c+f/2,i,i+.047,d,d+.49),t("stucco",c-f/2,c+f/2,i,i+.047,p-.23,p),t("terracotta",c-f/2,c+f/2,i-.02,i+.06,d+.49,d+.515),t("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,d-.19),t("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),h(c,i,f,d,p),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const m=c+.99;t("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),Yt(s,et(m,i,2.56),et(m,i-.45,2.56),.017);for(let w=0;w<22;w++){const b=g=>et(m,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));Yt(s,b(w*.237),b((w+1)*.237),.008)}for(const w of[.093,.303]){const b=g=>et(m,i-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)Yt(s,b(.3*g),b(.3*(g+1)),.006)}n(m,i-.44,2.565,.225)}),Nc(e,t);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,f-.032,f,3.52,3.6),t("stucco",c,i,f-.12,1.93,6.23,6.36),t("coping",c,i,f-.19,f-.12,6.29,6.36);const d=Math.ceil((i-c)/.166);for(let p=0;p<d;p++){const u=c+(p+.5)*(i-c)/d;Yt(o("roof"),et(u,f-.2,6.39),et(u,1.95,6.54),.083,.071,10)}}Yt(o("painted"),et(19.63,1.046,.59),et(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),Yt(r,et(19.63,1.046,c),et(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,f),t("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Yt(r,et(9.58,-1.88,1.05),et(9.58,-1.88,3.58),.057,.034,10),Yt(r,et(9.58,-1.88,1.05),et(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function l(c,i,f,d,p,u){const m=(g,v)=>w0(et(g,v,cs(g)+u)),w=[m(i,d),m(i,p),m(f,p),m(f,d)];o(c).quad(w[0],w[1],w[2],w[3]);const b=u<=.005?u+.001:u-.0049;for(let g=0;g<4;g++){const v=w[g],z=w[(g+1)%4];o(c).quad([v[0],v[1]-b,v[2]],[z[0],z[1]-b,z[2]],z,v)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)l("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-d/2,u=i+d/2,m=c-f/2,w=c+f/2;if(l("ironBlack",m,w,p,u,.003),l(c<15?"coping":"ironGreen",m+.012,w-.012,p+.012,u-.012,.005),c>15){for(let b=p+.025;b<u-.018;b+=.016)l("ironBlack",m+.018,w-.018,b,b+.005,.0065);if(c<29)for(let b=m+.025;b<w-.018;b+=.022)l("ironBlack",b,b+.004,p+.018,u-.018,.0075);for(const b of[-.019,.019])l("ironBlack",c-.01,c+.01,i+b-.015,i+b+.015,.009)}else l("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const Xa=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Uc(e,t){const o=new V0;o.name="W1";const a=new Map;function s(u){return a.has(u)||a.set(u,new ft),a.get(u)}const r=(u,m,w)=>{const[b,g]=u===zn?wa(m):C0(u,m);return[b,w,g]},n=(u,m,w,b,g,v,z)=>{if(u==="coping"){Y0(s(u),[r(m,b,z),r(m,g,z),r(w,g,z),r(w,b,z)],z-v);return}const[P,A]=C0((m+w)/2,(b+g)/2);v>0&&s(u).quad(r(m,b,v),r(w,b,v),r(w,g,v),r(m,g,v)),s(u).obox(P,A,Ho.ax,Ho.az,w-m,g-b,v,z)};function h(u,m,w,b=!0){const g=new mt(m.build(),w);g.name=u,g.receiveShadow=!0,g.castShadow=b,o.add(g)}const l=new ft;for(let u=1;u<us.length;u++){const[m,w]=us[u-1],[b,g]=us[u],v=u===4?1.12:1.03;l.quad(r(m,-v,w),r(m,v,w),r(b,v,g),r(b,-v,g));for(const z of[-1,1]){if(z<0&&m===10.1)continue;const P=v*z,A=[r(m,P,0),r(b,P,0),r(b,P,g),r(m,P,w)];z<0&&A.reverse(),s("stucco").quad(A[0],A[1],A[2],A[3])}}const c=s("stucco");l.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(u,m,w,b){c.quad(r(u,m,0),r(u,w,0),r(u,w,b),r(u,m,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",l,t,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const m=u<0?-1.08:.99,w=m+.09,b=s("painted"),g=cs(2)+.023,v=cs(6.4)+.023;b.quad(r(2,m,g),r(2,w,g),r(6.4,w,v),r(6.4,m,v));for(const[z,P,A]of[[2,6.4,w],[6.4,2,m]])b.quad(r(z,A,0),r(P,A,0),r(P,A,cs(P)+.023),r(z,A,cs(z)+.023));b.quad(r(2,m,0),r(2,w,0),r(2,w,g),r(2,m,g)),b.quad(r(6.4,w,0),r(6.4,m,0),r(6.4,m,v),r(6.4,w,v))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(u,m,w,b)=>({left:C0(u,m),right:C0(u,w),base:0,top:b});$a(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),$a(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(u,m,w,b){const{s:g,face:v,width:z,sill:P,head:A}=Xa[u],k=g-z/2,x=g+z/2,E=u===0?1.26:1.91;u===0?aa(s("stucco"),Ho,v,E,[[m,0],[w,0],[w,b],[g+Io,b],[g+Io,A],[x,A],[x,P],[k,P],[k,A],[g-Io,A],[g-Io,b],[m,b]]):aa(s("stucco"),Ho,v,E,[[m,0],[w,0],[w,b],[m,b]],[[[k,P],[x,P],[x,A],[k,A]]]),n("timberDark",k,x,v+.12,v+.18,P,A),u&&n("painted",m,w,v-.05,v,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new mt(new L0(.48,1.05,qo.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(qo.x,qo.soil/2,qo.z),p.receiveShadow=!0,o.add(p),Vc(o,n,s,Xa),o.userData.dispose=()=>{o.removeFromParent(),o.traverse(u=>{var m;u instanceof mt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((m=u.material.map)==null||m.dispose(),u.material.dispose()))})};for(const[u,m]of a)h("W1-"+u,m,e[u]);return o}const Fo=.051;function $c(e){const t=new V0;t.name="Eva-steps",t.position.set(N0.ox,0,N0.oz),t.rotation.y=Math.atan2(-N0.az,N0.ax);const o=new ft,a=new ft,[s,r]=At.across;At.risers.forEach((l,c)=>{const i=At.risers[c+1]??At.end,f=.5*(c+1)/At.risers.length,d=f-Fo;o.box(l,0,s,i,d,r),a.box(l,d,s,l+Fo,f,r),a.quad([l+Fo,d,s],[l+Fo,f,s],[i,f,s],[i,d,s]),a.quad([i,d,r],[i,f,r],[l+Fo,f,r],[l+Fo,d,r]),a.quad([i,d,s],[i,f,s],[i,f,r],[i,d,r])});function n(l,c,i){const f=(m,w)=>o.vertex([m,w,l],[0,0,i],m,w),d=f(0,0),p=f(c,0),u=f(c,.5*c/At.end);o.tri(d,i>0?p:u,i>0?u:p)}n(-.64,At.end,-1),n(s,At.risers[0],1);for(const[l,c]of[[-1.05,-.64],[r,1.05]])o.quad([At.end,0,l],[At.end,0,c],[At.end,.5,c],[At.end,.5,l]);const h=xt({key:"eva-stone",surface:`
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
}`});for(const l of[new mt(o.build(),e.painted),new mt(a.build(),h)])l.name=l.material===h?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,t.add(l);return t}const gn=Xn.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Bc="elena-south-lawn-west-wall",No=(e,t)=>Ut(e,[t[0]-e[0],t[1]-e[1]]),cn=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function So(e){return(t,o,a,s,r,n,h)=>{const[l,c]=H(e,(o+a)/2,(s+r)/2);t.obox(l,c,e.ax,e.az,Math.abs(a-o),Math.abs(r-s),n,h)}}function $n(e,t,o,a){for(let s=1;s<t.length;s++){const r=t[s-1],n=t[s];So(No(r,n))(e,-.012,cn(r,n)+.012,-o/2,o/2,0,a)}}function Bn(e,t,o,a,s=!1,r=!1,n){const h=o/2,l=Math.min(.02,h*.68),c=t.map(([p,u])=>new h0(p,u)),i=[],f=(p,u,m=0)=>{const w=[];n!==void 0&&(m=Math.max(m,n-a));const b=(g,v,z,P)=>w.push(e.vertex([p.x-u.y*g,v>0?v+m:0,p.y+u.x*g],[-u.y*z,P,u.x*z],g,v));b(-h,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const z=(g<0?v:5-v)*Math.PI/10;b(g*(h-l+l*Math.cos(z)),a-l+l*Math.sin(z),g*Math.cos(z),Math.sin(z))}b(h,0,1,0),i.push(w)},d=c.length;c.forEach((p,u)=>{const m=p.clone().sub(c[(u+d-1)%d]).normalize(),w=c[(u+1)%d].clone().sub(p).normalize();if(!s&&(u===0||u===d-1)){if(f(p,u===0?w:m,r&&u===0?bt:0),r&&u===0){const P=ot(zt,p.x,p.y)[0],A=w.x*zt.ax+w.y*zt.az;f(p.clone().addScaledVector(w,(z0-P)/A),w,bt)}return}const b=Math.atan2(m.cross(w),m.dot(w));if(Math.abs(b)<.001){f(p,w);return}const g=h+.006,v=p.clone().addScaledVector(m,-g*Math.tan(Math.abs(b)/2)),z=v.clone().addScaledVector(new h0(-m.y,m.x),Math.sign(b)*g);for(let P=0;P<=10;P++){const A=b*P/10,k=v.clone().rotateAround(z,A),x=r&&u===1?bt*ot(zt,k.x,k.y)[0]/z0:0;f(k,new h0(Math.cos(m.angle()+A),Math.sin(m.angle()+A)),x)}}),s&&i.push(i[0]);for(let p=1;p<i.length;p++){const u=i[p-1],m=i[p];for(let w=1;w<u.length;w++)e.tri(u[w-1],u[w],m[w]),e.tri(u[w-1],m[w],m[w-1])}if(!s)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const u=p.map(b=>e.pos.slice(b*3,b*3+3)),m=new N().subVectors(new N(...u[1]),new N(...u[0])).cross(new N().subVectors(new N(...u[u.length-1]),new N(...u[0]))).normalize(),w=u.map(b=>e.vertex(b,[m.x,m.y,m.z],0,b[1]));for(let b=2;b<w.length;b++)e.tri(w[0],w[b-1],w[b])}}function Hc(e){const{s:t,o}=Do.lamp,a=(r,n)=>H(S0,t+r,o+n),s=(r,n,h=16,l=[0,0])=>{const c=n.map(([f,d])=>Array.from({length:h},(p,u)=>{const m=.081+(f-2.802)*.045/.333,w=(u+.5)*2*Math.PI/h,b=h===4?Math.SQRT2:1,[g,v]=a(d*b*Math.cos(w)+l[0]*m,d*b*Math.sin(w)+l[1]*m);return[g,f,v]})),i=(f,d)=>r.horizontal(c[f].map(([p,,u])=>[p,u]),n[f][0],d);i(0,!1);for(let f=1;f<c.length;f++)for(let d=0;d<h;d++){const p=(d+1)%h;r.quad(c[f-1][d],c[f][d],c[f][p],c[f-1][p])}i(c.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Oc(e,t,o,a,s){const r=new ft;for(const Ue of gn)r.horizontal(Ue,.098);const n=new mt(r.build(),t.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,o.add(n);const h=new ft;for(const Ue of Xn.borders){const Mt=Ue.id==="cervantes-elena-lawn-1-curb",Tt=Mt?[gn[0][3],...Ue.points]:Ue.points;Bn(h,Tt,.106,.145,!1,Mt)}const l=Xn.regions.find(Ue=>Ue.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const Ue of gs.planters)Bn(h,Ue.ring,Ue.wall,Ue.height,!0);const c=Ut(a0.origin,a0.along),i=a0.steps[0],[f,d]=ot(zt,...H(c,i.width/2+.07,i.back)),p=.235,u=(a0.bed.height-p)*z0/bt;Bn(h,[[5.02,.85],[u,.85],[f,.85],[f,d]].map(([Ue,Mt])=>H(zt,Ue,Mt)),.14,p,!1,!0,a0.bed.height);const w=new mt(h.build(),t.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,o.add(w);const b=(Ue,Mt,Tt,v0,wt)=>{const Jt=So(Ue),p0=Mt-Tt/2,n0=Mt+Tt/2,ut=Math.sign(wt);for(let vt=0;vt<10;vt++){const C=p0+Tt*vt/10;Jt(e.timberDark,C,C+Tt/10-.004,wt,wt+ut*.033,.07,v0)}for(const vt of[p0-.09,n0])Jt(e.painted,vt,vt+.09,wt,wt+ut*.085,0,v0+.12);Jt(e.painted,p0-.1,n0+.1,wt,wt+ut*.12,v0,v0+.12),Jt(e.terra,p0-.04,n0+.04,wt,wt+ut*.2,0,.1),Jt(e.ironB,n0-.17,n0-.08,wt+ut*.03,wt+ut*.094,1,1.046)};for(const Ue of hn.walls.filter(Mt=>Mt.id.startsWith("elena-south-")))for(let Mt=1;Mt<Ue.points.length;Mt++){const Tt=Ue.points[Mt-1],v0=Ue.points[Mt],wt=No(Tt,v0),Jt=cn(Tt,v0),p0=Ue.thickness/2,n0=So(wt);n0(e.painted,0,Jt,-p0,p0,0,Ue.height),n0(e.painted,-.025,Jt+.025,-p0-.03,p0+.03,Ue.height,Ue.height+.065);for(const ut of Ue.doors){const[vt]=ot(wt,ut.at[0],ut.at[1]);vt>0&&vt<Jt&&b(wt,vt,ut.width,ut.height,-p0)}for(const ut of Do.climbers.filter(vt=>vt.wall===Ue.id&&vt.segment===Mt-1)){const vt=ut.side==="west"?1:-1;s.push({p:H(wt,ut.from,vt*p0),q:H(wt,ut.to,vt*p0),n:[vt*wt.cx,vt*wt.cz],top:ut.height+.24,base:ut.height*.46})}if(Ue.id===Bc&&Mt===1){const ut=Do.sign;[...ut.plaques].reverse().forEach((vt,C)=>{const[K,se]=H(wt,ut.from+ut.plaqueWidth/2+C*(ut.plaqueWidth+ut.gap),-p0);a.push({x:K,z:se,y:ut.y,nx:-wt.cx,nz:-wt.cz,text:vt,w:ut.plaqueWidth,h:ut.plaqueHeight,darkTiles:!0})})}}for(const Ue of Do.facade){const Mt=So(No(Ue.face[0],Ue.face[1]));for(const Tt of Ue.boxes)Mt(e.painted,Tt.along[0],Tt.along[1],-Tt.out[1],-Tt.out[0],Tt.y[0],Tt.y[1])}const g=gs.planters.find(Ue=>Ue.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),Hc(e);const{wall:v,pergola:z,steps:P}=to,[A,k]=v.points,x=No(A,k);$n(e.painted,v.points,v.thickness,v.height),$n(e.painted,v.points,v.thickness+.05,.14),b(x,v.door.along,v.door.width,v.door.height,v.thickness/2);const[E,D]=z.points,U=No(E,D),B=cn(E,D),L=So(U),_=z.depth/2,ne=z.width/2;for(const Ue of[0,B])L(e.ironG,Ue-ne/2,Ue+ne/2,-.05,.05,0,z.height),L(e.ironG,Ue-ne,Ue+ne,-.08,.08,0,.18),L(e.painted,Ue-ne,Ue+ne,-_,_,z.height-.1,z.height+.04);const ue=new Eo;ue.moveTo(-.1,0),ue.quadraticCurveTo(B/2,.36,B+.1,0),ue.lineTo(B+.1,.13),ue.quadraticCurveTo(B/2,.49,-.1,.13),ue.closePath();const he=new Vo(ue,{depth:.094,bevelEnabled:!1,curveSegments:24});he.rotateY(-Math.atan2(U.az,U.ax));for(const Ue of[-_,0,_-.094]){const Mt=new mt(he,t.painted),[Tt,v0]=H(U,0,Ue);Mt.position.set(Tt,z.height,v0),Mt.castShadow=Mt.receiveShadow=!0,o.add(Mt)}for(let Ue=0;Ue<=12;Ue++){const Mt=Ue/12,Tt=z.height+.105+.18*(1-(2*Mt-1)**2);L(e.timberDark,Mt*B-.022,Mt*B+.022,-_-.06,_+.06,Tt,Tt+.05)}const R=is.planter,$=ca;$n(e.painted,[...$,$[0]],R.wall,R.height),e.coir.horizontal($,R.height-.025);const X=So(Us);X(e.painted,0,P.risers[0],-.41,.41,-.04,.005),P.risers.forEach((Ue,Mt)=>{const Tt=P.risers[Mt+1]??P.end,v0=po*(Mt+1)/P.count;X(e.painted,Ue,Tt,-.41,.41,0,v0),X(e.terra,Ue+.065,Tt,-.39,.39,v0,v0+.004)});const ee=So(N0),We=ho.gatewayAlong,Ze=ho.opening/2,ht=.51+ho.height;for(const Ue of[-1,1]){ee(e.painted,We-.15,We+.15,Ue*Ze,Ue*(Ze+ho.pierWidth),0,ht);for(let Mt=0;Mt<=9;Mt++){const Tt=We-.95+Mt*.09;ee(e.ironG,Tt-.01,Tt+.01,Ue*.816,Ue*.842,.54,ht-.08)}for(const Mt of[.54,.73,1.52,ht-.3,ht-.1])ee(e.ironG,We-.97,We-.12,Ue*.807,Ue*.85,Mt,Mt+.03)}ee(e.painted,We-.15,We+.15,-Ze-ho.pierWidth,Ze+ho.pierWidth,ht,ht+ho.headHeight),ee(e.painted,We-.2,We+.2,-Ze-.33,Ze+.33,ht+ho.headHeight,ht+ho.headHeight+.07);const kt=is.gateway,[jt,Zt]=kt.points,Bt=No(jt,Zt),qt=So(Bt),Lt=No(is.lane.from,is.lane.to),$t=-ot(Lt,...jt)[1]/(Bt.ax*Lt.cx+Bt.az*Lt.cz),[f0,i0]=kt.opening.map(Ue=>$t+Ue),Rt=kt.pier;qt(e.painted,0,f0,-.125,.125,0,kt.height),qt(e.painted,i0,cn(jt,Zt),-.125,.125,0,kt.height);for(const Ue of[f0-Rt.width,i0])qt(e.painted,Ue,Ue+Rt.width,-.37/2,Rt.depth/2,0,Rt.height);qt(e.painted,f0,i0,-.125,.125,kt.height,Rt.height),qt(e.painted,f0-.46,i0+.46,-.23,.23,Rt.height,Rt.height+.1);for(let Ue=0;Ue<14;Ue++)qt(e.ironB,i0-.042,i0,.11+Ue*.106,.126+Ue*.106,.05,1.95);for(const Ue of[.05,.88,1.92])qt(e.ironB,i0-.046,i0,.11,1.51,Ue,Ue+.04)}const ca=[...is.planter.ring,...to.cap.ring.slice(1,-1).reverse()];function Yc(e){const t=Qe+.3,o=Qe+Ls+.12,a=Jo/2+.04;for(const{side:s,bays:r}of xs){const n=(h,l,c,i,f,d,p)=>{const[u,m]=H(Fe,(l+c)/2,s*(i+f)/2);h.obox(u,m,Fe.ax,Fe.az,c-l,f-i,d,p),d>0&&h.horizontal(Ht(Fe,l,c,s*i,s*f),d,!1)};for(const h of r)n(e.stucco,h-a-.005,h+a+.005,t-.005,o+.005,go-.005,5.8),n(e.stucco,h-a-.005,h+a+.005,o-.06,o+.005,0,go);n(e.stucco,.003,1.02,t-.005,Qe+1.005,go-.005,5.76),n(e.painted,-.32,.035,Qe-.115,t+.018,0,.74),n(e.painted,-.33,.048,Qe-.126,t+.028,.74,.776)}}class $0{constructor(t,o,a=!0){Me(this,"mats",[]);Me(this,"cols",[]);this.geo=t,this.mat=o,this.cast=a}add(t,o){this.mats.push(t.clone()),this.cols.push(o.clone())}build(t){if(!this.mats.length)return null;const o=new va(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)o.setMatrixAt(a,this.mats[a]),o.setColorAt(a,this.cols[a]);return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=this.cast,o.receiveShadow=!0,o.name=t,o.computeBoundingSphere(),o}}function Qs(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],o=[],a=[],s=[];for(const[h,l]of t)o.push(h,l,-Math.abs(h)*.35),a.push(h/e+.5,l),s.push(0,0,1);const r=[];for(let h=1;h<t.length-1;h++)r.push(0,h,h+1);const n=new Z0;return n.setAttribute("position",new Kt(o,3)),n.setAttribute("normal",new Kt(s,3)),n.setAttribute("uv",new Kt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Hn(e=.16,t=.5){const o=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[h,l]of o)a.push(h,l,-Math.abs(h)*t-l*l*.12),s.push(h/e+.5,l);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const n=new Z0;return n.setAttribute("position",new Kt(a,3)),n.setAttribute("uv",new Kt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function On(e=3){const t=[],o=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,h=t.length/3,l=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,d=n+i*.55;l.push([Math.cos(d)*f,Math.sin(d)*f,.25+Math.abs(i)*.1])}for(const c of l)t.push(c[0],c[2],c[1]),o.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<l.length-1;c++)a.push(h,h+c,h+c+1)}const s=new Z0;return s.setAttribute("position",new Kt(t,3)),s.setAttribute("uv",new Kt(o,2)),s.setIndex(a),s.computeVertexNormals(),s}function Xc(e=22,t=.75){const o=[],a=[],s=[],n=o.length/3;o.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),d=t*(.94+.06*Math.cos(8.4*l)),p=o.length/3,u=w=>-w*w*(.14+.04*Math.sin(4*l))*(.6+Math.abs(c)),m=4;for(let w=0;w<=m;w++){const b=w/m,g=b*d,v=[.003,.021,.018,.014,.004][w],z=i*g,P=.55+f*g,A=u(b)+Math.abs(i)*.05*b;o.push(z-f*v,P+i*v,A,z,P,A+v*.52,z+f*v,P-i*v,A-v*.15),a.push(0,b,.5,b,1,b)}for(let w=0;w<m;w++)for(let b=0;b<2;b++){const g=p+w*3+b;s.push(g,g+1,g+4,g,g+4,g+3)}}const h=new Z0;return h.setAttribute("position",new Kt(o,3)),h.setAttribute("uv",new Kt(a,2)),h.setIndex(s),h.computeVertexNormals(),h}function Kc(e=2.6,t=34){const o=[],a=[],s=[],r=c=>new N(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=o.length/3;for(let f=0;f<=14;f++){const d=f/14,p=r(d),u=.035*(1-d*.8);o.push(p.x-u,p.y+.01,p.z,p.x+u,p.y+.01,p.z),a.push(.45,d,.55,d)}for(let f=0;f<14;f++){const d=i+f*2;s.push(d,d+1,d+3,d,d+3,d+2)}}const h=new N(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,f=r(i),d=n(i);for(const p of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new N(p*.78,.3-i*.35,0).addScaledVector(d,.5).normalize(),w=o.length/3,b=3;for(let g=0;g<=b;g++){const v=g/b,z=f.clone().addScaledVector(m,u*v).addScaledVector(h,-.22*u*v*v),P=.042*(1-v*.75);o.push(z.x-d.x*P,z.y-d.y*P,z.z-d.z*P,z.x+d.x*P,z.y+d.y*P+.004,z.z+d.z*P),a.push(0,v,1,v)}for(let g=0;g<b;g++){const v=w+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const l=new Z0;return l.setAttribute("position",new Kt(o,3)),l.setAttribute("uv",new Kt(a,2)),l.setIndex(s),l.computeVertexNormals(),l}const fs=new M0,Rs=new Go,wn=new pr,la=new N,_s=new N;function rt(e,t,o,a,s,r,n,h,l){wn.set(s,r,n,"YXZ"),Rs.setFromEuler(wn),la.set(t,o,a),_s.set(h,h,h),fs.compose(la,Rs,_s),e.add(fs,l)}function Pt(e,t=0){return t===1?new Xe(y(e,.04,.075),y(e,.12,.2),y(e,.03,.055)):t===2?new Xe(y(e,.09,.15),y(e,.18,.27),y(e,.045,.08)):new Xe(y(e,.05,.11),y(e,.15,.27),y(e,.03,.065))}function fo(e){return new Xe(y(e,.55,.78),y(e,.015,.05),y(e,.2,.36))}function Zc(e,t,o,a,s=[]){const r=new V0;r.name="foliage";const n=Oe(20261212),h=new $0(Qs(),e.leaves),l=new $0(Qs(.55),e.leaves),c=new $0(Qs(.7),e.leaves),i=new $0(On(3),e.bracts),f=new $0(On(5),e.bracts,!1),d=new $0(Xc(),e.fronds),p=new $0(Kc(),e.fronds),u=new $0(Hn(.16),e.fronds),m=new $0(Hn(.05,.2),e.leaves,!1),w=[],b=[],g=new $0(On(3),e.bracts,!1),v=new $0(Qs(.5),e.bark,!1),z=new $0(Hn(.035,.15),e.leaves,!0),P=Oe(4242),A=new ft,k=[],x=[],E=[],D=[],U=[],B=[],L=Math.max(.3,o),_=(M,S,q,I,T,j,G,F,Y=k)=>{const O=Math.hypot(I-M,T-S,j-q),Q=new L0(F,G,O,7,1,!0);Q.translate(0,O/2,0);const Ae=new N(I-M,T-S,j-q).normalize();Q.applyQuaternion(new Go().setFromUnitVectors(new N(0,1,0),Ae)),Q.translate(M,S,q),Y.push(Q)},ne=(M,S)=>.055*Math.sin(18*M.x+13*M.y+22*M.z+S),ue=(M,S,q,I,T)=>{const j=new uo(I,I>.3?2:1),G=j.getAttribute("position");for(let F=0;F<G.count;F++){const Y=new N().fromBufferAttribute(G,F),O=1+ne(Y,M);G.setXYZ(F,Y.x*O,Y.y*O*T,Y.z*O)}j.translate(M,S,q),w.push(j)},he=(M,S,q,I,T,j,G=h,F=.09,Y,O=n)=>{ue(M,S,q,I*.94,.85);const Q=Math.round(T*L);for(let Ae=0;Ae<Q;Ae++){const be=O()*2-1,Z=O()*Math.PI*2,J=I*(.79+.14*Math.cbrt(O())),ge=Math.sqrt(1-be*be)*Math.cos(Z),le=Math.sqrt(1-be*be)*Math.sin(Z),ie=M+ge*J,fe=S+be*J*.85,ye=q+le*J;if(!(fe<.02))if(Y&&O()<Y.frac)rt(Y.sc,ie,fe,ye,O()*6,O()*6,O()*6,Y.size*y(O,.7,1.3),Y.col());else{const te=Math.atan2(ge,le);rt(G,ie,fe,ye,Math.acos(Math.max(-1,Math.min(1,be)))+y(O,-.5,.5),te+y(O,-.6,.6),y(O,-.6,.6),F*y(O,.75,1.25),Pt(O,j))}}};for(const M of s){const S=M.hall?zo([h.mats,h.cols,w]):void 0;he(M.x,M.y,M.z,M.r,Math.round(M.n*1.6),1,h,.092,M.flower==="red"?{col:()=>new Xe(.72,y(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),S==null||S()}const R=Oe(2520),$=(M,S,q,I,T,j,G,F)=>{const Y=Le+(I+q)/2,[O,Q]=H(Fe,M,S),Ae=Le+q+.04;_(O,Le+(M===8.25?.43:.28),Q,O,Ae,Q,.029,.019);for(const ie of[-1,1]){const[fe,ye]=H(Fe,M+T*ie*.45,S+j*ie*.4);_(O,Ae,Q,fe,Y,ye,.017,.007)}const be=new uo(1,4),Z=be.getAttribute("position"),J=ie=>Math.sign(ie)*Math.pow(Math.abs(ie),M===8.25?.72:.51);for(let ie=0;ie<Z.count;ie++){const fe=Z.getX(ie),ye=Z.getY(ie),te=Z.getZ(ie),ve=Math.sin(fe*7+ye*6+te*5+M*S),de=M===8.25?1+.095*ve+.075*Math.cos(10*te-5*fe+S)+.08*ye:1+.047*ve,[me,Ce]=H(Fe,M+J(fe)*T*de,S+G*ye+J(te)*j*de*(.94+.1*ye));Z.setXYZ(ie,me,Y+(J(ye)*de+G*te*2)*(I-q)/2,Ce)}be.computeVertexNormals(),w.push(be);const ge=new N,le=new N;for(let ie=0;ie<F*L;ie++){const fe=Math.floor(R()*Z.count/3)*3;ge.fromBufferAttribute(Z,fe).lerp(le.fromBufferAttribute(Z,fe+1),R()),ge.lerp(le.fromBufferAttribute(Z,fe+2),R()**2);const ye=Math.atan2(ge.x-O,ge.z-Q)+y(R,-.85,.85),te=Math.PI/2-(ge.y-Y)*1.8+y(R,-.7,.7),ve=Gt.smoothstep((ge.y-Y)/(I-q),.11,.46),de=Pt(R,1).multiplyScalar(y(R,.55,1.22)+(ge.y-Y)*.45);M===8.25&&de.multiplyScalar(.57+.23*ve),de.multiply(new Xe(.71+1.85*ve,.77+1.21*ve,.78+.24*ve)),rt(h,ge.x,ge.y,ge.z,te,ye,R()*6.28,y(R,.055,ie%9===0?.19:.12),de)}};$(8.25,-1,.49,1.36,.41,.42,-.065,1450),$(8.25,1,.47,1.16,.42,.47,.087,1450),$(9.55,-.91,.34,1.22,.72,.31,-.02,1300),$(10.08,.92,.35,1.37,.73,.37,.02,1550),$(11.15,-.93,.35,1.36,.73,.3,.015,1300),$(11.55,.94,.35,1.48,.68,.36,-.03,1500);const X=Oe(2202),[ee,We]=H(Fe,9.66,-.94),Ze=Le+1.99,[ht,kt]=H(Fe,9.636,-.93);_(ht,Le+.28,kt,ee,Ze,We,.055,.034);const jt=new i1(1,1,1,9),Zt=jt.getAttribute("position");for(let M=0;M<Zt.count;M++){const S=Math.floor(M/2)/9;Zt.setXYZ(M,Zt.getX(M)*.043*(1-S**3),.26*S-1.06*S*S,.45*(1-(1-S)**2))}jt.computeVertexNormals();const Bt=new $0(jt,e.fronds),qt=Oe(2519);for(let M=0;M<86;M++){const S=M%5===0,q=S?y(qt,-1.65,-1.16):y(qt,-.41,.18),I=M*2.4,T=y(qt,-.42,.42),j=S?y(qt,.39,.69):y(qt,.7,1.14),F=-(Fe.cx*Math.sin(I)+Fe.cz*Math.cos(I))*(.45*Math.cos(q)-.8*Math.sin(q)),Y=(o0.hw-.97)/Math.max(.01,F);rt(Bt,ee,Ze,We,q,I,T,Math.min(j,Y),Pt(qt,2).multiplyScalar(y(qt,.32,1.02)))}for(let M=0;M<290;M++)X();for(const M of[-1,1]){const[S,q]=H(Fe,M<0?11.15:11.55,M*.94),I=Le+2.44;_(S,Le+.25,q,S,I,q,.046,.025);for(let T=0;T<8;T++){const j=T===0,G=y(X,10,12.8),F=M*y(X,.23,1),Y=y(X,3.24,3.61),[O,Q]=j?H(Fe,M<0?10.48:11.06,M<0?-.17:.09):H(Fe,G,F),Ae=j?M<0?3.5:3.38:Y;_(S,I,q,O,Ae,Q,.021,.006),he(O,Ae,Q,y(X,.24,.43),240,2,h,.12,{col:()=>fo(X),frac:.027,sc:i,size:.054},X)}}const Lt=Oe(2521);for(const M of[-1,1]){const[S,q]=H(Fe,M<0?11.15:11.55,M*.94),[I,T]=H(Fe,M<0?10.35:10.83,M*.17),j=Le+2.75;_(S,Le+2.44,q,I,j,T,.018,.009);for(let G=0;G<7;G++){const F=.22+.13*G,Y=[S+(I-S)*F,j-.31*(1-F),q+(T-q)*F],O=M<0?10.5:11,[Q,Ae]=H(Fe,O+y(Lt,-.32,.32),M*(.64-.79*F+y(Lt,-.14,.14))),be=y(Lt,2.82,3.13);_(...Y,Q,be,Ae,.008,.002);for(let Z=0;Z<56*L;Z++){const J=y(Lt,.18,1);rt(h,Y[0]+J*(Q-Y[0]),Y[1]+J*(be-Y[1]),Y[2]+J*(Ae-Y[2]),y(Lt,.3,2.95),Z*2.4,Lt()*6.28,y(Lt,.068,.145),Pt(Lt,2).multiplyScalar(y(Lt,.7,1.65)))}}}for(const M of[-1,1]){const S=m0.a0+(M<0?1.7:1.1),[q,I]=H(Fe,S,M*(m0.path+.14)),T=Le+.49;_(q,Le,I,q,T,I,.032,.019);for(let j=0;j<5;j++){const[G,F]=H(Fe,S+y(X,-.35,.35),M*y(X,.5,1.02)),Y=T+y(X,.08,M<0?.86:.49);_(q,T,I,G,Y,F,.014,.005),he(G,Y,F,y(X,.18,.32),118,2,h,.115,void 0,X)}}const $t=Oe(3164),{from:f0,to:i0}=y0.lane,Rt=Ut(i0,[i0[0]-f0[0],i0[1]-f0[1]]),Ue=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Mt=[];for(const[M,[S,q,I,T]]of Ue.entries()){const[j,G]=H(Rt,-S,q),F=I+y($t,-.04,.04);_(j,0,G,j,F,G,.078,.055);const Y=M===1||M===3;if(Y){Mt.push(new N(j,F,G));const O=new ur(.055,7,-Math.PI/2);k.push(O.rotateX(-Math.PI/2).translate(j,F,G))}for(let O=0;O<19;O++){const Q=(O<6?.15:.66)+$t()*.61,Ae=T*y($t,.64,1.04),be=Pt($t,2);Y&&be.multiplyScalar(O<6?.71:.52),rt(d,j,F,G,-Q,2.4*O+M,.19*Math.sin(3*M+O),Ae,be)}}const Tt=Oe(28002967);for(const{x:M,y:S,z:q}of Mt){const I=Tt()*Math.PI*2;for(let T=0;T<24;T++){const j=T/23,G=1.07+1.43*j+y(Tt,-.18,.18),F=I+2.4*T+y(Tt,-.24,.24),Y=y(Tt,-.5,.5),O=y(Tt,.33,.435),Q=Pt(Tt,2).multiplyScalar(y(Tt,.37,.65));Q.r*=1+.37*j,rt(d,M,S,q,-G,F,Y,O,Q)}}for(const M of[-1,1])for(const S of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,I]=H(d0,S,M*.97);for(const T of[-.23,0,.23])for(let j=0;j<32;j++)rt(u,q+T*d0.ax,.313,I+T*d0.az,-y($t,.18,1.35),2.4*j,0,y($t,.25,.49),Pt($t,2).multiplyScalar(j%4?1:2.4))}const v0=Ta.trees[0],[wt,Jt]=v0.point,p0=zo([h.mats,h.cols,w]);he(wt,1.65,Jt,.65,820,1,h,.08),p0(),U.push({x:wt,z:Jt,r:.14});const n0=(M=!1)=>zo([...[h,l,c,i,f,d,p,u,m,g,v,z].flatMap(S=>[S.mats,S.cols]),...M?[]:[U,B],w,b,k,E,D,A.idx]),ut=Ut(a0.origin,a0.along),vt=t.beds;for(let M=0;M<vt.length;M++){const S=vt[M];if(S.width<.3)continue;const[q,I]=ot(S0,S.x,S.z),T=q>.7&&q<2.2&&I<0&&I>-1.55,[j,G]=ot(Fe,S.x,S.z),F=S.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(G)<2.42,[Y,O]=ot(ut,S.x,S.z),Q=S.lane==="cervantes"&&Math.abs(Y-.72)<.1&&Math.abs(O+.6)<.1,Ae=S.lane==="cervantes"&&Math.abs(Y+1.08)<.1&&Math.abs(O+.6)<.1,be=Q||Ae?zo([w,b,h.mats,h.cols,f.mats,f.cols]):F?n0(!0):S.lane==="cervantes"&&(T||Zn(S.x,S.z))?n0():void 0,Z=S.lane==="cervantes"&&Math.abs(O+.6)<.1&&Y>-1.8&&Y<-1.4,J=h.mats.length,ge=f.mats.length,le=w.length,ie=b.length,fe=vt[M-1];fe&&fe.lane===S.lane&&Math.hypot(fe.x-S.x,fe.z-S.z)<.9;const ye=Math.floor(S.s/6.5)+(S.nx>0?100:0),te=Oe(ye*7919+S.lane.length*31)(),ve=S.width;{const de=Math.min(.42,ve*.55),me=[new Xe(.85,.8,.72),new Xe(.75,.22,.42),new Xe(.45,.3,.75),new Xe(.9,.55,.08)][Math.floor(Oe(ye*31+7)()*4)];ve>.8&&M%3===1&&he(S.x,.45,S.z,Math.min(.5,ve*.4),180,0,h,.08),he(S.x,.18,S.z,de,150,0,h,.07,{col:()=>me.clone().multiplyScalar(y(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const de=S.lane==="garden"?Le:0,me=-S.nz,Ce=S.nx;if(M%2===0&&ve>.35){const Be=new nn(1,12,6,0,Math.PI*2,0,Math.PI/2);Be.scale(Math.min(.6,ve*.6),.2+.06*P(),.45),Be.rotateY(Math.atan2(S.nx,S.nz)),Be.translate(S.x,de+.08,S.z),b.push(Be);const dt=Oe(M*977+ye)();if(dt<.5){const st=Math.min(.62,ve*.5)*y(P,.85,1.15);if(he(S.x,de+.14+st*.75,S.z,st,560,0,h,.095,P()<.35?{col:()=>new Xe(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P),S.lane==="elena-north"&&S.nx<0&&Math.abs(S.s-29.25)<.1){const ct=Oe(2461),gt=new N(0,1,0);for(let Dt=0;Dt<Math.round(560*Math.sqrt(L));Dt++){const Wt=y(ct,-.63,1),Ot=ct()*Math.PI*2,P0=Math.sqrt(1-Wt*Wt),A0=new N(P0*Math.cos(Ot),Wt,P0*Math.sin(Ot)),U0=A0.clone().multiplyScalar(.94*st);U0.multiplyScalar(.94+ne(U0,S.x));const bo=new N(S.x+U0.x,de+.14+st*.75+.85*U0.y,S.z+U0.z);for(let ro=0;ro<4;ro++){const _o=Ot+2.4*ro,Qo=A0.clone().add(new N(.71*Math.cos(_o),y(ct,-.28,.68),.71*Math.sin(_o))).normalize();Rs.setFromUnitVectors(gt,Qo).multiply(new Go().setFromAxisAngle(gt,ct()*Math.PI)),_s.setScalar(y(ct,.082,.132)),l.add(fs.compose(bo,Rs,_s),Pt(ct,1).multiplyScalar(y(ct,.72,1.62)))}}}}else if(dt<.72){const st=dt>.56,ct=Math.round(120*L);for(let gt=0;gt<ct;gt++){const Dt=P()*Math.PI*2,Wt=Math.sqrt(P())*Math.min(.32,ve*.4),Ot=S.x+Math.cos(Dt)*Wt,P0=S.z+Math.sin(Dt)*Wt,A0=y(P,.5,.9)*(1-Wt*.8),U0=new Xe(y(P,.12,.2),y(P,.2,.28),y(P,.12,.18));rt(z,Ot,de+.1,P0,y(P,-.35,.35)+(Wt>.2?.2:0),P()*6.3,y(P,-.3,.3),A0,U0),st&&P()<.45&&rt(f,Ot+y(P,-.03,.03),de+.1+A0*.95,P0+y(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Xe(y(P,.32,.42),y(P,.2,.26),y(P,.62,.78)))}}else{for(let ct=0;ct<16;ct++){const gt=ct/16*Math.PI*2+P()*.3,Dt=ct<5?y(P,.15,.4):y(P,.6,1.15),Wt=new Xe(y(P,.17,.22),y(P,.26,.32),y(P,.22,.27));rt(u,S.x,de+.16,S.z,-Dt,gt,0,y(P,.75,1),Wt)}U.push({x:S.x,z:S.z,r:.3})}}const _e=Math.round(y(P,2,6)*L);for(let Be=0;Be<_e;Be++){const dt=ve/2+.16+Math.pow(P(),2)*.4,st=y(P,-.35,.35),ct=S.x-S.nx*dt+me*st,gt=S.z-S.nz*dt+Ce*st;P()<.7?rt(g,ct,de+.004,gt,-Math.PI/2+y(P,-.2,.2),P()*6.3,0,y(P,.025,.04),fo(P)):rt(v,ct,de+.006,gt,-Math.PI/2+y(P,-.25,.25),P()*6.3,0,y(P,.05,.08),new Xe(y(P,.45,.6),y(P,.3,.4),y(P,.12,.18)))}}if(te<.2){const de=.75+.35*Oe(ye*13)(),me=new To(.62,de,Math.min(ve,.95)*.9);me.lookAt(new N(S.nx,0,S.nz)),me.translate(S.x,de/2,S.z),w.push(me);const Ce=340;for(let _e=0;_e<Ce*L;_e++){const Be=n(),dt=y(n,-.3,.3),st=Math.min(ve,.95)*.45,ct=Be<.35?y(n,-st,st):(Be<.7?-1:1)*(st-.002),gt=S.x-S.nz*dt+S.nx*ct,Dt=S.z+S.nx*dt+S.nz*ct,Wt=Be<.35?de-.002:y(n,.05,de);rt(l,gt,Wt,Dt,y(n,-1.5,1.5),n()*6.3,y(n,-1,1),.065*y(n,.8,1.2),Pt(n,1))}}else if(te<.62){if(M%2===0){const de=Math.min(.55,ve*.55),me=te<.52;he(S.x,de*.95,S.z,de,160,0,h,.07,me?{col:()=>new Xe(y(n,.3,.4),y(n,.45,.55),y(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Xe(.75,y(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(te<.8){if(M%2===0){const de=Math.round(16*L);for(let me=0;me<de;me++){const Ce=n()*Math.PI*2,_e=y(n,.3,1.1);rt(c,S.x+y(n,-.2,.2),y(n,.05,.3),S.z+y(n,-.2,.2),-_e,Ce,0,y(n,.22,.38),Pt(n,0))}}}else if(te<.88&&M%6===0&&ve>.6){for(let de=0;de<3;de++){const me=de/3*Math.PI*2+n(),Ce=y(n,.38,.5);he(S.x+Math.cos(me)*.22,Ce*.95+y(n,0,.25),S.z+Math.sin(me)*.22,Ce,200,0,h,.075,{col:()=>new Xe(.9,.86,.78),frac:.05,sc:f,size:.02})}U.push({x:S.x,z:S.z,r:.35})}else he(S.x,.18,S.z,.3,90,0,h,.07);if(Z){const[de,me]=H(ut,-1.88,-.6),Ce=.63,_e=new M0().makeScale(Ce,Ce,Ce).setPosition(de-Ce*S.x,.025,me-Ce*S.z);for(const Be of[...w.slice(le),...b.slice(ie)])Be.applyMatrix4(_e);for(const Be of[...h.mats.slice(J),...f.mats.slice(ge)])Be.premultiply(_e)}be==null||be()}const C=(M,S=x)=>{const q=new Fs(M.map(([Q,Ae,be])=>{const[Z,J]=H(Fe,Q,Ae);return new N(Z,be,J)})),I=q.getLength(),T=M.length*3,j=10,G=new js(q,T,1,j),F=G.getAttribute("position"),Y=G.getAttribute("normal"),O=new N;for(let Q=0;Q<=T;Q++){const Ae=Q/T;q.getPointAt(Ae,O);const be=q.getUtoTmapping(Ae,Ae*I)*(M.length-1),Z=Math.min(M.length-2,Math.floor(be)),J=Gt.lerp(M[Z][3],M[Z+1][3],be-Z);for(let ge=0;ge<=j;ge++){const le=Q*(j+1)+ge,ie=J*(1+.075*Math.sin(6*Math.PI*ge/j+3*Ae));F.setXYZ(le,O.x+ie*Y.getX(le),O.y+ie*Y.getY(le),O.z+ie*Y.getZ(le))}}return S.push(G),q},K=[],se=M=>C(M.map(([S,q,I,T])=>{const[j,G]=ot(Fe,wt+S,Jt+q);return[j,G,I,T]}),K);se([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ce=[],we=(M,S,q,I)=>{const T=new uo(1,1),j=T.getAttribute("position");for(let G=0;G<j.count;G++){const F=j.getX(G),Y=j.getZ(G),O=j.getY(G),Q=I*(1+.08*Math.sin(5*F+3*Y+12*M)+.06*Math.cos(6*Y-4*O));j.setXYZ(G,wt+M+F*Q,q+O*Q*1.25,Jt+S+Y*Q)}ce.push(T),w.push(T)};we(.013,.014,1.83,.175);const oe=Oe(23422540);for(let M=0;M<7;M++){const S=M*2.4,q=Math.sin(S),I=Math.cos(S);M<3&&se([[0,.006,.228,.028],[q*.075,I*.075,.119,.026],[q*.125,I*.125,.067,.009]]);const T=y(oe,1.42,1.68);se([[.014,.01,1.01+M*.018,.033],[q*.148,I*.148,1.18+M*.024,.021],[q*.32,I*.32,T,.008]]),we(q*.302,I*.302,T+.106,.127+.01*Math.cos(3*S))}const ae=new uo(1,5).getAttribute("position");for(let M=0;M<ae.count;M++){const S=ae.getX(M),q=ae.getY(M),I=ae.getZ(M),T=.475+.024*Math.sin(10*S+4*I)+.017*Math.cos(13*I-7*q)+.03*q;ae.setXYZ(M,wt+S*T,1.71+q*T*.91,Jt+I*T)}const ke=new bs,Se=new N,ze=new N,Ie=Math.min(1,Math.sqrt(.5/L)),W=new N,V=new N;for(let M=0;M<Math.round(650*L);M++){const S=3*Math.floor(oe()*ae.count/3);W.fromBufferAttribute(ae,S).lerp(V.fromBufferAttribute(ae,S+1),oe()),W.lerp(V.fromBufferAttribute(ae,S+2),1-Math.sqrt(oe()));const q=Math.atan2(W.x-wt,W.z-Jt),I=Math.acos(Gt.clamp((W.y-1.71)/.48,-1,1)),T=W.clone().add(new N(W.x-wt,W.y-1.71,W.z-Jt).normalize().multiplyScalar(y(oe,.044,.103)));let j=1/0;for(const G of ce){const F=G.getAttribute("position");for(let Y=0;Y<F.count;Y+=3){ke.setFromAttributeAndIndices(F,Y,Y+1,Y+2).closestPointToPoint(T,Se);const O=Se.distanceToSquared(T);O<j&&(j=O,ze.copy(Se))}}T.sub(ze).clampLength(0,.142).add(ze),_(ze.x,ze.y,ze.z,T.x,T.y,T.z,.0035,.0016,K);for(let G=0;G<4;G++){V.lerpVectors(ze,T,(G+1)/4);const F=Pt(oe,2).multiplyScalar(y(oe,.61,1.44));F.r*=1.38,rt(h,V.x,V.y,V.z,I*.4+y(oe,-1.02,1.02),q+y(oe,-1.1,1.1),oe()*6.28,y(oe,.056,.091)*Ie,F)}}const pe=Oe(2538);for(let M=0;M<22;M++){const S=2.45-M*.228,[q,I]=H(Fe,-2.49+.01*S,S),T=y(pe,.275,.33);_(q,0,I,q,T,I,.022,.012,x),he(q,T,I,.166,91,1,l,.061,void 0,pe);const[j,G]=H(Fe,-3.18+.01*S,S);_(j,0,G,j,.145,G,.014,.007,x),he(j,y(pe,.135,.235),G,.17,48,1,h,.081,void 0,pe)}const Te=Oe(22032),[re,Ge]=H(Fe,-2.96,.36);for(let M=0;M<8;M++){const S=y(Te,-3.05,-2.82),q=.045+M*.084,[I,T]=H(Fe,S,q),j=y(Te,.68,.85)-.28*Math.abs(q-.38);_(re,0,Ge,I,j,T,.017,.006,x);for(let G=0;G<3;G++){const F=.33+G*.23,[Y,O]=H(Fe,S+y(Te,-.055,.078),q+y(Te,-.045,.045)),Q=j*F+.105;_(re+(I-re)*F,j*F,Ge+(T-Ge)*F,Y,Q,O,.006,.002,x),he(Y,Q,O,y(Te,.112,.156),52,G===2?2:1,h,.084,void 0,pe)}}{((I,T,j,G,F)=>{for(let Y=0;Y<F*L;Y++){const O=P()*T,Ae=(P()<.5?-1:1)*(j-.03-Math.pow(P(),3)*.4),be=I.ox+I.ax*O+I.cx*Ae,Z=I.oz+I.az*O+I.cz*Ae;P()<.62?rt(g,be,G+.006,Z,-Math.PI/2+y(P,-.45,.45),P()*6.3,y(P,-.3,.3),y(P,.04,.065),fo(P).multiplyScalar(y(P,.85,1.25))):rt(v,be,G+.012,Z,-Math.PI/2+y(P,-.6,.6),P()*6.3,y(P,-.6,.6),y(P,.07,.11),new Xe(y(P,.42,.58),y(P,.28,.38),y(P,.1,.16)))}})(r0,T0,Nt,bt,64);const S=Oe(60613);((I,T,j,G,F,Y)=>{for(let O=0;O<Y;O++){const Q=y(S,T,j),be=(O%2===0?-1:1)*(G-y(S,.28,.8)),Z=Math.round(y(S,7,15));for(let J=0;J<Z;J++){const ge=Math.pow(S(),.7)*y(S,.16,.32),le=S()*Math.PI*2,ie=Q+Math.cos(le)*ge*1.6,fe=Math.max(-G+.22,Math.min(G-.22,be+Math.sin(le)*ge)),ye=I.ox+I.ax*ie+I.cx*fe,te=I.oz+I.az*ie+I.cz*fe;if(S()<.72)rt(g,ye,F+.006+J*4e-4,te,-Math.PI/2+y(S,-.3,.3),S()*6.3,y(S,-.25,.25),y(S,.075,.11),fo(S).multiplyScalar(y(S,1,1.3)));else{const de=S()<.5?new Xe(y(S,.5,.62),y(S,.33,.42),y(S,.1,.15)):new Xe(y(S,.32,.42),y(S,.2,.26),y(S,.08,.12));rt(v,ye,F+.02,te,-Math.PI/2+y(S,-.7,.7),S()*6.3,y(S,-.9,.9),y(S,.11,.16),de)}}}})(r0,1,T0-.3,Nt,bt,3)}for(const M of t.climbers){const S=M.q[0]-M.p[0],q=M.q[1]-M.p[1],I=Math.hypot(S,q);if(I<1)continue;const T=S/I,j=q/I,[G,F]=ao(...M.p),Y=G>29&&G<29.6&&F<-1.7&&F>-2.1,O=G>8&&G<26.1&&Math.abs(F)<2.3||Y?n0():void 0,[Q,Ae]=ot(Fe,...M.p),be=Math.hypot(Q+3.384,Ae-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(M.top-1.95)<.01,[Z,J]=ot(S0,...M.p),ge=Math.abs(Z-1.205)<.02&&Math.abs(J+1.261)<.02,le=Math.max(1,Math.floor(I/3.2));for(let ie=0;ie<le;ie++){if(n()>.8&&M.base===void 0)continue;const fe=(ie+.5)*(I/le)+(M.base===void 0?y(n,-.6,.6):0),ye=M.base===void 0?y(n,1.4,2.6):I,te=M.p[0]+T*(M.stemAt??fe)+M.n[0]*.12,ve=M.p[1]+j*(M.stemAt??fe)+M.n[1]*.12;if(a(te,ve,.05))continue;const de=be&&ie===0?n0():void 0,me=0;_(te-M.n[0]*.06,me,ve-M.n[1]*.06,te-M.n[0]*.04,M.top*.7,ve-M.n[1]*.04,.045,.028);for(let _e=0;_e<2;_e++){const Be=y(n,-.5,.5);n(),_(te-M.n[0]*.04,M.top*.45,ve-M.n[1]*.04,te+T*Be-M.n[0]*.03,M.top-y(n,.3,.6),ve+j*Be-M.n[1]*.03,.018,.01)}const Ce=Math.round(ye*62*L);for(let _e=0;_e<Ce;_e++){const Be=y(n,-.5,.5)*ye,dt=Math.pow(n(),.7),st=M.top+.2-dt*(M.base===void 0?Math.min(2.4,M.top*.85):M.top-M.base)*(.55+.45*Math.cos(Be*1.4));if(st<.25)continue;const ct=.08+y(n,0,.3)*(1-dt*.6)+(st>M.top-.25?y(n,-.35,.05):0),gt=y(n,.14,.26),Dt=n(),Wt=Math.round(y(n,14,26)),Ot=fo(n);Dt<.25&&Ot.setRGB(y(n,.42,.55),y(n,.01,.03),y(n,.08,.14));for(let P0=0;P0<Wt+14;P0++){const A0=y(n,-1,1)*gt,U0=y(n,-1,.6)*gt,bo=y(n,-.4,1)*gt,ro=M.p[0]+T*(fe+Be+A0)+M.n[0]*(ct+bo),_o=st+U0,Qo=M.p[1]+j*(fe+Be+A0)+M.n[1]*(ct+bo);if(_o<.15||a(ro,Qo,-.05)&&_o<2)continue;const Tn=ge&&ot(S0,ro,Qo)[0]<1.99?zo([h.mats,h.cols,i.mats,i.cols]):void 0;if(P0<Wt){const V1=Ot.clone().multiplyScalar(y(n,.8,1.15));rt(i,ro,_o,Qo,n()*6,n()*6,n()*6,y(n,.045,.07),V1)}else rt(h,ro,_o,Qo,n()*6,n()*6,n()*6,y(n,.08,.12),Pt(n,1));Tn==null||Tn()}}for(const _e of[1.2,2,2.8]){if(M.base!==void 0||_e>M.top-.15||_e<me+.3)continue;const Be=M.p[0]+T*fe+M.n[0]*.035,dt=M.p[1]+j*fe+M.n[1]*.035;A.obox(Be,dt,T,j,ye+.4,.008,_e-.004,_e+.004)}de==null||de(),B.push({x:te,z:ve,kind:"cicada"})}if(be){const ie=Oe(2203),fe=Oe(22033),ye=(te,ve,de=!1)=>{const me=C(te.map(([Ce,_e],Be)=>{const[dt,st]=ot(Fe,M.p[0]+T*Ce+M.n[0]*.094,M.p[1]+j*Ce+M.n[1]*.094);return[dt,st,_e,ve*.77**Be]}));for(let Ce=1;Ce<te.length;Ce++)if(!(te[Ce][1]<.9))for(let _e=0;_e<4;_e++){const Be=me.getPoint((Ce-1+(_e+.85)/4)/(te.length-1)),dt=(_e%2?-1:1)*y(fe,.065,.19),st=y(fe,.032,.125),ct=Be.clone().add(new N(T*dt+M.n[0]*st,y(fe,-.14,.09),j*dt+M.n[1]*st));_(Be.x,Be.y,Be.z,ct.x,ct.y,ct.z,.004,.0015,x);for(let gt=0;gt<Math.round(17*L);gt++){const{x:Dt,y:Wt,z:Ot}=Be.clone().lerp(ct,ie());de&&gt%5===0&&rt(i,Dt,Wt,Ot,ie()*6,ie()*6,ie()*6,.063,fo(ie)),rt(h,Dt,Wt,Ot,y(ie,.2,2.9),ie()*6.28,ie()*6.28,y(ie,.082,.153),Pt(ie,1).multiplyScalar(y(ie,.4,.95)))}}};ye([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ye([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ye([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ye([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ye([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ye([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ye([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ye([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),ye([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),ye([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),ye([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}O==null||O()}const $e=(M,S,q,I,T)=>{if(a(M,S,.3))return;const j=Oe(Math.round(M*1009+S*1709)),G=Oe(Math.round(S*1777+M*379)),F=new N(M+y(j,-.14,.14),q*.49,S+y(j,-.14,.14));_(M,0,S,F.x,F.y,F.z,.16,.11);const Y=T?6:5;for(let O=0;O<=Y;O++){const Q=O*2*Math.PI/Y+y(j,-.25,.25),Ae=O===Y?0:I*y(j,.36,.52),be=new N(M+Math.cos(Q)*Ae,q*(O===Y?.87:y(j,.65,.78)),S+Math.sin(Q)*Ae);_(F.x,F.y,F.z,be.x,be.y,be.z,.084,.043);for(let Z=0;Z<6;Z++){const J=Q+Z*2.4,ge=I*y(j,.11,.27),le=be.clone().add(new N(ge*Math.cos(J),I*y(j,-.025,.21),ge*Math.sin(J)));_(be.x,be.y,be.z,le.x,le.y,le.z,.034,.012);const ie=I*y(j,.14,.21);ue(le.x,le.y,le.z,ie*.82,.84);for(let fe=0;fe<18;fe++){const ye=fe*2.4+J,te=(fe+.5)/9-1,ve=Math.sqrt(1-te*te),de=new N(Math.cos(ye)*ve,te*.84,Math.sin(ye)*ve).multiplyScalar(ie),me=le.clone().addScaledVector(de,.53),Ce=le.clone().add(de);_(le.x,le.y,le.z,Ce.x,Ce.y,Ce.z,.011,.004);for(let _e=0;_e<Math.ceil(6+6*L);_e++){const Be=Ce.clone().lerp(me,G()*.42);rt(h,Be.x,Be.y,Be.z,y(G,.55,2.25),Math.PI/2-ye+y(G,-1.35,1.35),y(G,-.75,.75),y(G,.1,.18),Pt(G,Z%3===0?2:0))}}}}U.push({x:M,z:S,r:.3}),B.push({x:M,z:S,kind:"cicada"})},at=(M,S,q)=>{const I=M+y(n,-.4,.4),T=S+y(n,-.4,.4);_(M,0,S,I,q,T,.26,.2,E),_(I,q-.6,T,I,q+.15,T,.3,.34,E);const j=26;for(let G=0;G<j;G++){const F=G%3===0,Y=F?y(n,.35,.75):y(n,-.45,.1),O=G*2.399+n()*.25;rt(p,I,q+(F?.12:0),T,Y,O,y(n,-.15,.15),(F?.75:1)*y(n,.9,1.15),Pt(n,2))}U.push({x:M,z:S,r:.35})},xe=(M,S,q)=>{_(M,0,S,M,q*.3,S,.12,.1);const I=new L0(.06,.5,q-.7,10,6),T=I.getAttribute("position");for(let G=0;G<T.count;G++){const F=T.getY(G)/(q-.7)+.5,Y=Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*.5+.04,O=Math.atan2(T.getZ(G),T.getX(G)),Q=Y*(.9+.15*Math.sin(O*5+F*9));T.setXYZ(G,Math.cos(O)*Q,T.getY(G),Math.sin(O)*Q)}I.computeVertexNormals(),I.translate(M,.7+(q-.7)/2,S),w.push(I);const j=Math.round(1700*L);for(let G=0;G<j;G++){const F=n(),Y=.6+F*(q-.6),O=.55*Math.sin(Math.min(1,(1-F)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,Q=n()*Math.PI*2;rt(l,M+Math.cos(Q)*O,Y,S+Math.sin(Q)*O,y(n,-1.2,0),Q+Math.PI/2,y(n,-.5,.5),y(n,.13,.18),Pt(n,1))}},[Pe,De]=H(Fe,-2.93,-.24);if(!a(Pe,De,.3)){const M=Oe(22031);C([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),C([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const S=Oe(22034);for(const q of[-1,1]){const I=q<0?-.88:.36,T=q<0?2.24:2.56;for(let j=0;j<5;j++){const G=y(M,-3.05,-2.42),F=q*(.32+j*.29),Y=y(M,2.71,3.16),O=C([[-2.86,I,T,.033],[(G-2.86)/2,I*.45+F*.55,T+(Y-T)*.37,.021],[G,F,Y,.008]]),[Q,Ae]=H(Fe,G,F);he(Q,Y,Ae,y(M,.26,.41),162,1,h,.155,void 0,S);const be=O.getPoint(.64),[Z,J]=H(Fe,G+.115,F+q*.09),ge=Math.max(2.45,Y-.28);_(be.x,be.y,be.z,Z,ge,J,.014,.003,x),he(Z,ge,J,y(M,.124,.195),59,1,h,.14,void 0,S)}}}$e(-149.3,37,4.6,2.6,!0),$e(-147.2,42.8,4.2,2.4,!0),$e(-168.46,11.7,6,3.4,!1),$e(-163,15.9,5.2,3,!1),$e(-175.35,7,4.4,3,!0),$e(-158.37,62.56,4,2.2,!0),$e(-139,47,5,3,!1),$e(-166.5,79.7,4.2,2.4,!0);const Ee=n0();at(-188.4,75.6,9),Ee();for(const[M,S,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])at(M,S,q);for(const[M,S,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])xe(M,S,q);const Ne=(M,S,q)=>{for(let T=0;T<34;T++){const j=T/34,G=.15+j*1.15,F=new Xe(y(n,.1,.14),y(n,.2,.25),y(n,.15,.19));rt(u,M,.04,S,-G,T*2.399+n()*.2,0,q*(1.05-j*.45)*y(n,.9,1.1),F)}U.push({x:M,z:S,r:.35*q+.2})},Ye=(M,S,q=1)=>{for(let I=0;I<12;I++){const T=n()*6.3,j=y(n,.1,.6);_(M,0,S,M+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,S+Math.cos(T)*Math.sin(j)*.5*q,.012*q,.01*q),rt(u,M+Math.sin(T)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,S+Math.cos(T)*Math.sin(j)*.5*q,-j-.2,T,y(n,-.3,.3),y(n,.5,.75)*q,Pt(n,0))}for(let I=0;I<4;I++){const T=M+y(n,-.25,.25),j=y(n,.85,1.1)*q,G=S+y(n,-.25,.25);_(M,0,S,T,j,G,.009*q,.005*q),rt(f,T,j,G,0,n()*6,1.4,.06,new Xe(.8,.28,.03))}U.push({x:M,z:S,r:.4})};at(-169.9,11.6,5.4),at(-169.7,28.4,4.3),Ye(-178.87,26.5,2.4),Ye(-178.15,26.19,2.1),Ye(-172.2,28.4),Ne(-178,28.1,.75),Ne(-183.1,12.5,.9),Ne(-169.4,12.2,.7);const je=(M,S,q,I,T,j,G=0,F=0)=>{const Y=Math.hypot(q-M,I-S),O=(q-M)/Y,Q=(I-S)/Y,Ae=new To(Y-G,T-.08,j-.1);if(F>0){const Z=Ae.getAttribute("position");for(let J=0;J<Z.count;J++)Z.getX(J)<0&&Z.setX(J,Z.getX(J)+F)}Ae.rotateY(-Math.atan2(Q,O)),Ae.translate((M+q-G*O)/2,(T-.08)/2,(S+I-G*Q)/2),w.push(Ae);const be=Math.round(Y*j*260*L);for(let Z=0;Z<be;Z++){const J=y(n,0,Y-G),ge=n();let le=y(n,-.5,.5)*j,ie=y(n,.05,T);ge<.4?ie=T+y(n,-.04,.02):le=(ge<.7?-.5:.5)*j+y(n,-.03,.03);const fe=J<F?zo([l.mats,l.cols]):void 0;rt(l,M+O*J-Q*le,ie,S+Q*J+O*le,y(n,-1.5,1.5),n()*6.3,y(n,-1,1),.07*y(n,.8,1.2),Pt(n,1)),fe==null||fe()}for(let Z=.3;Z<Y-G;Z+=.6)U.push({x:M+O*Z,z:S+Q*Z,r:j*.5+.05})};for(const[M,S,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const I=M<=.2?n0(!0):void 0,T=M===3.1?4.75-M:0;je(...H(zt,M,1.23),...H(zt,S,1.23),q,.59,0,T);for(let j=M+.28;j<S;j+=.47){const[G,F]=H(zt,j,1.11),Y=j<M+T?n0(!0):void 0;he(G,q-.1,F,.24,95,0,h,.072,{col:()=>new Xe(.36,.45,.84),frac:.24,sc:f,size:.043}),Y==null||Y()}I==null||I()}{const M=Oe(22862540),S=new To(2,2,2,27,9,6).toNonIndexed(),q=S.getAttribute("position");for(let te=0;te<q.count;te++){const ve=q.getX(te),de=q.getY(te),me=q.getZ(te),Ce=Gt.smoothstep(de,.35,1),_e=1-Gt.smoothstep(ve,-1,-.74),Be=1.63+1.49*ve+_e*(.093*me*me+.06*Ce),dt=Gt.smoothstep(Be,2.02,3.1),st=1.29-.15*_e+.044*Math.sin(Be*5+me)+.024*Math.cos(13*Be-me)-.047*me*me,ct=Gt.lerp(st,1.46,dt),gt=de===-1?-.01:.24+(ct-.24)*(.5+.5*de),Dt=Gt.clamp(.235+.2*Be,.425,.835),Wt=1-Gt.smoothstep(gt-Dt,.03,.35),Ot=1.284+me*(.235-.042*Ce-.046*_e)+.013*Math.sin(9*Be+de),P0=Gt.lerp(Ot,1.23+.245*me,dt),A0=Gt.lerp(P0,.984+.009*Math.sin(13*Be),Wt*Math.max(0,-me)),[U0,bo]=H(zt,Be,A0);q.setXYZ(te,U0,gt,bo)}S.computeVertexNormals(),w.push(S);const I=new N,T=new N,j=new N,G=new N,F=new N,Y=new N,O=new N,Q=new M0,Ae=new N,be=new N,Z=Oe(25402286),J=Oe(22862541),ge=new bs(I,T,j);for(let te=0;te<q.count;te+=3){I.fromBufferAttribute(q,te),T.fromBufferAttribute(q,te+1),j.fromBufferAttribute(q,te+2),ge.getNormal(G);const ve=-G.x*zt.cx-G.z*zt.cz,de=-G.x*zt.ax-G.z*zt.az,me=Math.max(.08,ve,de*1.52,G.y*.55),Ce=Math.floor(685*Math.sqrt(L)*ge.getArea()*me+M());for(let _e=0;_e<Ce;_e++){O.lerpVectors(I,T,M()).lerp(j,1-Math.sqrt(M()));const[Be,dt]=ot(zt,O.x,O.z);if(O.y<Math.min(.87,Math.max(.45,.26+.2*Be)))continue;Y.set(0,1,0),Math.abs(G.y)>.94&&Y.set(1,0,0),Y.cross(G).normalize().applyAxisAngle(G,Z()*Math.PI);const st=Gt.smoothstep(O.y,.58,1.37),ct=Gt.smoothstep(Be,2.16,3.1),gt=Gt.smoothstep(Be,.31,2.95)*(.36+.64*st),Dt=Pt(Z,Z()<.26+.55*gt?2:1).multiplyScalar((y(Z,.86,1.51)+.28*st)*(1+.19*gt));Dt.r*=1+.28*st+.21*gt,Dt.b*=1-.14*st-.17*gt;for(const Wt of[-1,1]){F.copy(Y).multiplyScalar(Wt).addScaledVector(G,y(Z,.27,.83)),F.y+=y(Z,-.21,.16)+.25*st,F.normalize(),Ae.crossVectors(F,G).normalize().applyAxisAngle(F,y(Z,-.62,.62)),Q.makeBasis(Ae,F,be.crossVectors(Ae,F));const Ot=.89*(dt-.921);Q.scale(be.setScalar(Math.min(Ot,y(Z,.049-.01*ct,.09-.025*ct)))).setPosition(O),l.add(Q,Dt.clone().multiplyScalar(y(Z,.79,1.18)))}if(O.y>1.01&&dt<1.26&&J()<.031){const Wt=new Xe(.35,.48,.91).multiplyScalar(y(J,.81,1.13));for(let Ot=0;Ot<4;Ot++)rt(f,O.x,O.y,O.z,J()*6,Ot*2.4,J()*6,y(J,.024,.043),Wt)}}}const le=new To(2,2,2,20,9,5).toNonIndexed(),ie=le.getAttribute("position");for(let te=0;te<ie.count;te++){const ve=ie.getX(te),de=ie.getY(te),me=ie.getZ(te),Ce=4.033+.941*ve,_e=Gt.smoothstep(Ce,3.1,3.44),Be=Gt.smoothstep(Ce,3.77,4.38),dt=Be*Math.sin(Math.PI*Gt.clamp((Ce-3.77)/1.31,0,1)),st=me*me*Gt.smoothstep(de,.48,1),gt=.588+(1.46+_e*(.029+.019*Math.sin(Ce*9+me)-.043*st)+dt*(.21-.109*st+.016*Math.cos(21*Ce))-.588)*(.5+.5*de),Dt=Gt.smoothstep(gt,.845,1.22),Ot=1.23+(.245+_e*(.009*Math.sin(Ce*11+de)-.046*st)+dt*(.02-.08*de*de))*me+_e*(.042-.018*Be)*(1-Dt),[P0,A0]=H(zt,Ce,Ot);ie.setXYZ(te,P0,gt,A0)}le.computeVertexNormals(),w.push(le);const fe=Oe(22862544),ye=Oe(22862555);for(let te=0;te<ie.count;te+=3){ge.setFromAttributeAndIndices(ie,te,te+1,te+2),ge.getNormal(G);const ve=-G.x*zt.cx-G.z*zt.cz,de=Math.max(0,ve,G.y*.36),me=Math.floor(1990*Math.sqrt(L)*ge.getArea()*de+fe());for(let Ce=0;Ce<me;Ce++){O.lerpVectors(I,T,fe()).lerp(j,1-Math.sqrt(fe()));const[_e,Be]=ot(zt,O.x,O.z);if(O.y<.865)continue;const dt=Gt.smoothstep(_e,3.82,4.49),st=y(fe,.042,.067)+dt*y(fe,.009,.032),ct=Math.min(st,.88*(5.02-_e),.88*(Be-.922));if(ct<.029)continue;Y.set(0,1,0),Math.abs(G.y)>.94&&Y.set(1,0,0),Y.cross(G).normalize().applyAxisAngle(G,fe()*6.28),F.copy(Y).addScaledVector(G,y(fe,.36,1.12)),F.y+=y(fe,-.17,.56),F.normalize(),Ae.crossVectors(F,G).normalize().applyAxisAngle(F,y(fe,-.58,.58)),Q.makeBasis(Ae,F,be.crossVectors(Ae,F)),Q.scale(be.setScalar(ct)).setPosition(O);const gt=Gt.smoothstep(O.y,.86,1.45),Dt=Gt.smoothstep(_e+.055*Math.sin(18*O.y),4.13,4.97),Wt=Pt(fe,fe()<.81-.19*dt?2:0);Wt.r*=1.31+.19*gt-.09*dt,Wt.b*=.78-.09*gt+.12*dt,Wt.multiplyScalar((y(fe,.94,1.82)+gt*.42)*(.8+.2*gt)*(1-.35*Dt)),l.add(Q,Wt),ve>.55&&ye()<dt*(.13+.32*Dt)*gt&&(F.applyAxisAngle(G,y(ye,1.45,3.17)),Ae.crossVectors(F,G).normalize(),Q.makeBasis(Ae,F,be.crossVectors(Ae,F)),Q.scale(be.setScalar(ct*y(ye,.72,.98))).setPosition(O),l.add(Q,Wt.multiplyScalar(y(ye,1.15,1.45))))}}}for(const M of[-1,1]){const S=H(d0,-.3,M*1.6),q=H(d0,-3.7,M*1.6);je(...S,...q,M>0?1.1:.74,.68)}je(pt.x0+.6,pt.z1-.55,pt.x1-2.2,pt.z1-.55,.85,.7),je(pt.x0+.5,pt.z0+.8,pt.x0+.5,pt.z1-2.6,.95,.7),je(pt.x0+1.2,pt.z0+.5,pt.x1-3,pt.z0+.5,.8,.6);{const M=Math.round(9e3*L);for(let S=0;S<M;S++){const q=y(n,pt.x0+.9,pt.x1-.3),I=y(n,pt.z0+.9,pt.z1-1);if(ta(q,I))continue;const T=new Xe(y(n,.05,.1),y(n,.12,.2),y(n,.025,.045));rt(m,q,0,I,y(n,-.35,.35),n()*6.3,y(n,-.3,.3),y(n,.06,.11),T)}}for(const M of Ta.trees.slice(1)){const[S,q]=M.point;_(S,0,q,S,M.trunk+.54,q,.065,.04),he(S,M.trunk+M.crownHeight/2,q,M.crown/2,960,1,h,.076),U.push({x:S,z:q,r:.15})}for(const M of Do.cypresses)xe(M.at[0],M.at[1],M.height);for(const M of gs.planters){const S=M.id===Do.lamp.bed?n0(!0):void 0,q=(M.o[0]+M.o[1])/2;je(...H(S0,M.s[0],q),...H(S0,M.s[1],q),M.planting.height,.34);for(let I=M.s[0]+.2;I<M.s[1];I+=.37){const[T,j]=H(S0,I,q),G=M.id==="elena-south-east-bed-mouth"&&I<1.8,F=y($t,1.14,1.38);he(T,G?F-.075:F,j,G?.159:.245,126,0,h,.068,{col:()=>new Xe(.85,.15,.025),frac:.12,sc:f,size:.044})}S==null||S()}{const M=Oe(23302358),S=Oe(23302367),q=new To(2,2,2,32,10,4).toNonIndexed(),I=q.getAttribute("position");for(let te=0;te<I.count;te++){const ve=I.getX(te),de=I.getY(te),me=I.getZ(te),Ce=1-Gt.smoothstep(ve,-1,-.72),_e=Gt.smoothstep(de,.38,1),Be=3.51+1.64*ve+Ce*.07*me*me-.035*(1-Ce)*_e,st=.097+(1.28-.94*Ce+.042*Math.cos(6*Be+me)+.026*Math.sin(15*Be)-.042*me*me-.097)*(.5+.5*de),ct=Gt.smoothstep(st,.16,.39),gt=.012*Math.sin(11*Be+5*de),Dt=-1.125+.072*me+ct*(.041-.014*_e+gt+me*(.047-.021*_e-.021*Ce)),[Wt,Ot]=H(S0,Be,Dt);I.setXYZ(te,Wt,st,Ot)}q.computeVertexNormals(),w.push(q);const T=new bs,j=new N,G=new N;for(let te=0;te<I.count;te+=3){T.setFromAttributeAndIndices(I,te,te+1,te+2),T.getNormal(j);const ve=j.x*S0.cx+j.z*S0.cz,de=Math.max(ve,Math.abs(j.x*S0.ax+j.z*S0.az),j.y,0),me=Math.floor(T.getArea()*de*2130*Math.sqrt(L)+M());for(let Ce=0;Ce<me;Ce++){G.lerpVectors(T.a,T.b,M()).lerp(T.c,1-Math.sqrt(M()));const[,_e]=ot(S0,G.x,G.z),Be=Math.min(y(M,.052,.085),.87*(_e+1.222),.87*(G.y-.153));if(Be<.036)continue;const dt=Pt(M,M()<.24?2:0).multiplyScalar(y(M,.86,1.53)+.32*G.y);if(rt(l,G.x,G.y,G.z,y(M,.34,2.57),M()*6.28,M()*6.28,Be,dt),G.y>1.13&&ve>.2&&S()<.012)for(let st=0;st<4;st++)rt(f,G.x,G.y,G.z,S()*6,st*2.4,S()*6,.036,new Xe(.87,.081,.018))}}const F=Oe(23302196),Y=Do.lamp,O=u.geo.getAttribute("position");for(const[te,ve,de]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let me=0;me<46;me++){const[Ce,_e]=H(S0,te+y(F,-.036,.036),ve+y(F,-.018,.018)),Be=y(F,.54,1.18)*de;wn.set(-y(F,.16,1.08),2.4*me,y(F,-.3,.3),"YXZ"),fs.compose(la.set(Ce,.104,_e),Rs.setFromEuler(wn),_s.setScalar(Be));let dt=!0;for(let st=0;st<O.count;st++){G.fromBufferAttribute(O,st).applyMatrix4(fs);const[ct,gt]=ot(S0,G.x,G.z),Dt=.094*Be*Math.abs(O.getY(st));if(gt-Dt<-1.239||gt+Dt>-.856||Math.hypot(ct-Y.s,gt-Y.o)<.096+Dt||G.y-Dt<.168&&(ct-Dt<.982||gt-Dt<-1.218||gt+Dt>-1.032)){dt=!1;break}}dt&&u.add(fs,Pt(F,2).multiplyScalar(y(F,.71,1.85)))}const Q=(te,ve,de)=>{const[me,Ce]=H(S0,te,ve);return new N(me,de,Ce)},Ae=Oe(22872330),be=new N,Z=(te,ve,de,me)=>_(te.x,te.y,te.z,ve.x,ve.y,ve.z,de,me),J=[1.848,-1.073,1.288];let ge=Q(1.88,-1.146,.096);for(const[te,ve,de,me]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...J,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Ce=Q(te,ve,de);Z(ge,Ce,.015,.011),ge=Ce;for(let _e=0;_e<4;_e++){const Be=te-me*(1-.45*_e),dt=_e===0?-.963:y(Ae,-1.09,-.976),st=Q(Be,dt,de+y(Ae,-.075,.156));Z(Ce,st,.007,.003);for(let ct=0;ct<Math.round(48*L);ct++)be.lerpVectors(Ce,st,Ae()),rt(h,be.x,be.y,be.z,Ae()*3,2.4*ct,Ae()*6,y(Ae,.038,.081),Pt(Ae).multiplyScalar(y(Ae,.92,1.64)));if(_e===0&&(de<.4||de>1.2))for(let ct=0;ct<9;ct++)be.lerpVectors(Ce,st,y(Ae,.7,1)),rt(f,be.x,be.y,be.z,2.4*ct,Ae()*6,Ae()*6,y(Ae,.023,.043),new Xe(.92,y(Ae,.035,.14),.012))}}const le=Oe(22872358),ie=(te,ve,de)=>{const me=new N,Ce=new N,_e=new N,Be=new N,dt=new N,st=new M0;let ct=le()*Math.PI;for(const[gt,Dt,Wt]of ve){const Ot=Q(gt,Dt,Wt);Z(te,Ot,de,.76*de),de*=.76,me.subVectors(Ot,te).normalize();const P0=.011/(L*te.distanceTo(Ot));for(let A0=P0*le();A0<1;A0+=P0*y(le,.49,1.69)){be.lerpVectors(te,Ot,A0),ct+=y(le,.88,2.18),Ce.set(0,1,0),Math.abs(me.y)>.93&&Ce.set(1,0,0),Ce.cross(me).normalize().applyAxisAngle(me,ct);const U0=y(le,.039,.067)*(.83+Math.min(.25,55*de));for(const bo of[-1,1]){_e.copy(Ce).multiplyScalar(bo).applyAxisAngle(me,y(le,-.35,.35)),_e.addScaledVector(me,y(le,.16,.85)),_e.y+=y(le,-.24,.42),_e.normalize(),Be.crossVectors(_e,me).normalize().applyAxisAngle(_e,y(le,-.89,.89)),st.makeBasis(Be,_e,dt.crossVectors(Be,_e)),st.scale(dt.setScalar(U0*y(le,.72,1.07))).setPosition(be);const ro=Pt(le,le()<.3?2:0).multiplyScalar(y(le,.79,1.53));h.add(st,ro)}}te=Ot}return te},fe=ie(Q(...J),[[1.687,-1.226,1.372],[1.486,-1.307,1.318],[1.336,-1.38,1.272]],.008),ye=ie(fe,[[1.183,-1.433,1.287],[1.058,-1.516,1.267]],.0035);ie(fe,[[1.282,-1.576,1.286],[1.215,-1.634,1.187],[1.263,-1.628,1.064]],.003),ie(ye,[[.982,-1.607,1.215],[.965,-1.625,1.142],[1.017,-1.633,1.081]],.002),ie(ye,[[1.047,-1.428,1.343],[1.009,-1.391,1.366]],.0017)}for(const M of gn){const[S,q,I,T]=M;for(let j=0;j<3800*L;j++){const G=n(),F=n(),Y=ge=>(1-F)*(S[ge]+(q[ge]-S[ge])*G)+F*(T[ge]+(I[ge]-T[ge])*G),O=Y(0),Q=Y(1),Ae=y(n,-.38,.38),be=n()*6.28,Z=y(n,.035,.076),J=Pt(n,2);Math.hypot(O+154.68,Q-61.42)<.445||rt(m,O,.098,Q,Ae,be,0,Z,J)}}for(const M of[-1,1]){const[S,q]=H(t0,-1.55,M*1.34);for(let j=0;j<24;j++)rt(c,S,bt+.08,q,-y($t,.14,.83),j*2.4,0,y($t,.65,1.42),Pt($t,0));const[I,T]=H(t0,W0-1.65,M*.83);A.obox(I,T,1,0,.013,.013,2.82,3.46),he(I,2.78,T,.36,325,1,h,.075);for(let j=0;j<6;j++){const G=j*2.39;for(let F=0;F<11;F++)rt(h,I+Math.cos(G)*.22,2.73-F*.05,T+Math.sin(G)*.22,2.1,G+F,0,.135,Pt($t,0))}}at(-122.57,81.95,7.1),$e(-138.07,82.45,4.3,2.2,!0),$e(-142.07,86.45,5.7,3.4,!1),$e(-139.07,98.45,5.5,2.6,!1);for(const[M,S]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Ye(M,S,2.6);je(-138.64,90.42,-134.84,98.71,1.44,.8);for(let M=0;M<32;M++){const S=M/32,q=-138.39+S*3.68,I=90.36+S*8.22;he(q,y($t,1.27,1.48),I,y($t,.21,.32),90,1,h,.085,{col:()=>new Xe(.71,.024,.04),frac:.085,sc:f,size:.057})}je(-134.96,98.59,-136.61,99.59,1.42,.66);for(let M=0;M<9;M++)he(-134.95-M*.2,1.37,98.66+M*.12,.235,80,1,h,.08,{col:()=>new Xe(.71,.024,.04),frac:.09,sc:f,size:.055});je(-135.95,83.3,-125,82.1,1.15,.65),je(-124.9,82.1,-118.3,83.5,1.14,.69),je(-118.2,86.22,-117.1,93.57,1.04,.85),je(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[M,S]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Ye(M,S,2.38);$e(-112.4,84.9,5.7,3.3,!1),at(-111.8,89.3,8.7),xe(-115.2,86.8,5.4);const He=Oe(23612202);for(const M of[-1,1]){const S=(G,F,Y)=>{const[O,Q]=H(Fe,m0.a0+G,M*F);return[O,Le+Y,Q]},q=S(.58,1.18,0),I=S(.26,1.09,1.19),T=S(.205,.99,2.28);_(...q,...I,.031,.019),_(...I,...T,.019,.013);const j=M>0?6:3;for(let G=0;G<j;G++){const F=.24+.77*G/(j-1),Y=M>0&&(G===2||G===4||G===5),O=S(.095,F+.08,2.47+He()*.055),Q=S(-.21,F,Y?2.74+He()*.26:2.45+He()*.12);_(...T,...O,.01,.007),_(...O,...Q,.007,.004);const Ae=S(-.25,F-.08,Q[1]-Le-.16);_(...Q,...Ae,.004,.002);for(const[be,Z]of[[O,Q],[Q,Ae]])for(let J=0;J<29*L;J++){const ge=He(),le=be[0]+ge*(Z[0]-be[0]),ie=be[1]+ge*(Z[1]-be[1]),fe=be[2]+ge*(Z[2]-be[2]);rt(h,le,ie,fe,He()*3,J*2.4,He()*6,y(He,.064,.125),Pt(He,1).multiplyScalar(y(He,.78,1.68))),Y&&J%4===0&&rt(i,le,ie,fe,He()*6,He()*6,He()*6,.078,fo(He))}}}const Je=Oe(2361),Re=(M,S,q=.065)=>{const[I,T]=H(Fe,m0.a1-q,M);return[I,Le+S,T]},Ke=Re(-.74,.65),Ve=Re(-.49,1.06);_(...Re(-1.09,0,.2),...Ke,.026,.018),_(...Ke,...Ve,.018,.012);for(const M of[-.96,-.69,-.38,-.16,.31,.72,.94]){const S=Re(M*.78-.13,y(Je,1.43,1.89)),q=Re(M,y(Je,1.94,2.24),.1);_(...Ve,...S,.008,.005),_(...S,...q,.005,.002);for(let I=0;I<42*L;I++){const T=Je(),j=S[0]+T*(q[0]-S[0]),G=S[1]+T*(q[1]-S[1]),F=S[2]+T*(q[2]-S[2]);rt(h,j,G,F,Je()*3,I*2.4,Je()*6,y(Je,.055,.098),Pt(Je,1))}}const lt=(M,S,q,I,T,j,G)=>{const F=S<0||M<0,Y=F?.138:.385,O=Oe(G),Q=new uo(1,3),Ae=Q.getAttribute("position"),be=le=>Math.sign(le)*Math.pow(Math.abs(le),F?.47:.86),Z=Y+T*.42;for(let le=0;le<Ae.count;le++){const ie=Ae.getX(le),fe=Ae.getY(le),ye=Ae.getZ(le),te=Math.sin(8*ie+4*fe+12*ye+G),ve=S+I*be(ye),[de,me]=H(Rt,-M+q*be(ie)+.0101*ve,ve);Ae.setXYZ(le,de,Z+T*be(fe)*(.58+.045*te),me)}Q.computeVertexNormals(),w.push(Q);const J=new N,ge=new N;for(let le=0;le<j*L;le++){const ie=3*Math.floor(O()*Ae.count/3);if(J.fromBufferAttribute(Ae,ie).lerp(ge.fromBufferAttribute(Ae,ie+1),O()),J.lerp(ge.fromBufferAttribute(Ae,ie+2),1-Math.sqrt(O())),J.y<(F?.198:Y+.004))continue;const fe=Gt.smoothstep(J.y,Z,Y+T),ye=Pt(O,1).multiplyScalar(y(O,.65,1.28)+.46*fe);F||ye.multiplyScalar(.68),ye.r*=1.18+.3*fe,rt(l,J.x,J.y,J.z,y(O,.25,1.82),le*2.4,O()*6.28,y(O,.036,F?.063:.074),ye)}};lt(1.128,-1.347,.162,.382,.235,2950,28001),lt(1.38,-1.128,.205,.161,.224,1820,28002),lt(1.17,1.27,.16,.22,.13,400,29671),lt(1.46,1.55,.21,.18,.16,460,29672),lt(1.23,1.91,.19,.22,.19,510,29673);for(const[M,[S,q,I,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())lt(-1.15,S,I,q,T,610,21970+M);const Ct=Oe(2197),Et=Oe(2799),e0=[],tt=(M,S,q)=>{const[I,T]=H(Rt,M+.0101*S,S);return new N(I,q,T)},yt=(M,S,q)=>{_(M.x,M.y,M.z,S.x,S.y,S.z,q?.005:.009,.002,q?k:e0);const I=new N,T=Math.round((q?16:24)*L);for(let j=0;j<T;j++){I.lerpVectors(M,S,.09+.91*(j+1)/T);const G=q?y(Et,.22,1.44):y(Et,1.32,2.68),F=q?y(Et,.031,.068):y(Et,.075,.148),Y=Pt(Et,1).multiplyScalar(y(Et,.54,1.26));q?Y.multiply(new Xe(1.74,1.11,1.44)):Y.multiply(new Xe(1.48,1.23,1.06)),rt(q?l:h,I.x,I.y,I.z,G,2.4*j,Et()*6.28,F,Y)}};for(let M=0;M<28;M++){const S=-1.53+M*.112,q=tt(1.15,S,.115),I=tt(y(Ct,1.1,1.19),S,y(Ct,.19,.28));_(q.x,q.y,q.z,I.x,I.y,I.z,.014,.009);for(let T=0;T<6;T++){const j=tt(y(Ct,1.01,1.3),S+y(Ct,-.096,.096),y(Ct,.34,.43)+.027*Math.cos(M*.45));yt(I,j,!0)}}const _t=M=>C(M.map(([S,q,I,T])=>{const j=tt(S,q,I),[G,F]=ot(Fe,j.x,j.z);return[G,F,I,T]}),e0),Qt=[_t([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),_t([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];_t([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),_t([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),_t([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),_t([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const c0=Oe(21972799);for(const[M,S]of Qt.entries()){const q=M===0?11:31;for(let I=0;I<q;I++){const T=S.getPointAt((M===0?.59:.38)+(M===0?.41:.62)*I/(q-1)),[j,G]=ot(Rt,T.x,T.z),F=tt(y(Ct,1.38,1.66),G+y(Ct,-.13,.13),T.y+y(Ct,-.33,.26));yt(T,F,!1);const Y=T.clone().lerp(F,.64);yt(Y,tt(j-.0101*G-.12,G+y(Ct,-.16,.16),F.y+.14),!1);const O=2+Math.floor(4*c0());for(let Q=0;Q<O;Q++){const Ae=T.clone().lerp(F,y(c0,.22,.98)),be=tt(y(c0,1.26,1.62),G+y(c0,-.12,.12),Ae.y+y(c0,-.23,.09));yt(Ae,be,!1)}}}{const M=hn.walls.find(Z=>Z.id===Do.sign.wall),[S,q]=M.points,I=Ut(S,[q[0]-S[0],q[1]-S[1]]),T=(Z,J,ge)=>{const[le,ie]=H(I,Z,-M.thickness/2-ge);return new N(le,J,ie)},j=Oe(23422286),G=Oe(22862342),F=(Z,J,ge,le,ie)=>{_(Z.x,Z.y,Z.z,J.x,J.y,J.z,ge,le);const fe=new N;for(let ye=0;ye<Math.round(ie*L);ye++){fe.lerpVectors(Z,J,j());const te=Pt(j,1).multiplyScalar(y(j,.85,1.72));rt(h,fe.x,fe.y,fe.z,y(j,.44,2.62),ye*2.4,y(j,-.8,.8),y(j,.041,.083),te)}},Y=T(1.76,.064,.29),O=T(1.65,.52,.139),Q=T(1.71,.93,.115),Ae=T(1.44,1.34,.136);F(Y,O,.026,.019,8),F(O,Q,.019,.014,16),F(Q,Ae,.014,.009,25);const be=[[Ae,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Ae,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[Q,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[O,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[Z,J]of be){let ge=Z;for(const[le,[ie,fe]]of J.entries()){const ye=T(ie,fe,y(j,.11,.195));F(ge,ye,.009-.0014*le,.006-.001*le,le===0?19:10);const te=T(ie+.04,fe+y(j,-.07,.054),y(j,.2,.26));F(ye,te,.003,.001,12);const ve=fe>1?5:3;for(let de=0;de<ve;de++){const me=ge.clone().lerp(ye,(de+.5)/ve),[Ce]=ot(I,me.x,me.z),_e=T(Ce+y(G,-.035,.075),Math.min(1.51,me.y+y(G,-.108,.072)),y(G,.206,.312));F(me,_e,.003,.001,29)}ge=ye}}for(let Z=0;Z<52;Z++){const J=T(y(j,1.42,1.95),.07,y(j,.255,.36)),ge=T(y(j,1.16,2.17),y(j,.24,.56),y(j,.15,.56));F(J,ge,.007,.002,23)}}{const M=Oe(228719);for(const[S,q]of[[-.756,.176],[-.851,.206],[-1.024,.189],[-1.149,.217],[-1.26,.18]])for(let I=0;I<9;I++){const[T,j]=H(ut,S+y(M,-.021,.021),y(M,-.974,-.935)),[G,F]=H(ut,S+y(M,-.046,.046),y(M,-.99,-.91)),Y=q+y(M,-.042,.017);_(T,0,j,G,Y,F,.0025,.001);const O=Math.round(10*Math.sqrt(L)),Q=M()*6.28;for(let Ae=0;Ae<O;Ae++){const be=.33+.67*(Ae+1)/O,Z=y(M,.038,.064);for(const J of[0,Math.PI]){const ge=Pt(M,2).multiplyScalar(.89+.69*be);rt(h,T+(G-T)*be,Y*be,j+(F-j)*be,y(M,.48,1.54),Q+J+Ae*1.46,y(M,-.45,.45),Z*(1.23-.42*be),ge)}}}}{const M=Oe(23582367),S=Oe(21962245),q=(J,ge,le)=>{const[ie,fe]=H(ut,J,ge);return new N(ie,le,fe)},I=J=>{C(J.map(([fe,ye,te,ve])=>{const[de,me]=ot(Fe,...H(ut,fe,ye));return[de,me,te,ve]}),e0);const[ge,le,ie]=J[J.length-1];return q(ge,le,ie)},T=(J,ge,le,ie)=>_(J.x,J.y,J.z,ge.x,ge.y,ge.z,le,ie,e0);I([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const j=I([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),G=I([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),F=I([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Y=[[j,-.862,.51,2.72],[j,-.96,.73,2.98],[j,-1.18,.64,3.18],[j,-1.29,.91,2.92],[j,-1.33,.37,3.14],[F,-1.13,1.09,3.22],[F,-1.39,.82,3.435],[F,-1.63,.51,3.43],[F,-1.71,1.1,3.16],[F,-1.89,.81,3.448],[G,-1.66,.56,2.81],[G,-1.93,.42,3.15],[G,-2.18,.59,3.01],[G,-2.12,.88,3.31],[G,-2.02,1.09,2.94],[G,-1.99,.56,2.76],[j,-1.21,.65,2.635],[F,-1.66,.69,3.2],[G,-1.99,.59,3.3]],O=new N;for(const[J,ge,le,ie]of Y){const fe=q(ge,le,ie);T(J,fe,y(M,.009,.015),.006);for(let ye=0;ye<12;ye++){const te=ye*2.4+y(M,-.44,.44),ve=y(M,.072,.213),de=J.clone().lerp(fe,y(M,.26,.98)),me=ie+y(M,-.12,.186),Ce=Math.max(Math.min(me,de.y)<2.98?.444:.22,le+ve*Math.cos(te)),_e=q(ge+ve*Math.sin(te),Ce,me);T(de,_e,.004,.002);const Be=Gt.smoothstep(me,2.68,3.49),dt=Math.round(42*L);for(let st=0;st<dt;st++){const ct=Math.sqrt((st+S())/dt);O.lerpVectors(de,_e,ct);const gt=Be*ct,Dt=Pt(S,S()<.39+.61*gt?2:1).multiplyScalar(y(S,.73,1.48)+gt*1.17);Dt.r*=1.05+.51*gt,rt(h,O.x,O.y,O.z,y(S,.38,2.65)-.29*gt,te+2.4*st,S()*6.28,y(S,.05,.091),Dt)}}}const Q=q(-1.64,.36,3.124),Ae=q(-1.48,-.05,3.018),be=q(-1.454,-.247,2.862);T(F,Q,.014,.011),T(Q,Ae,.011,.009),T(Ae,be,.009,.008);const Z=Oe(21962248);for(const[J,ge,le,ie]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const fe=q(J,ge,le);T(be,fe,.007,.004);for(let ye=0;ye<7;ye++){const te=2.4*ye,ve=be.clone().lerp(fe,y(Z,.31,.98)),de=q(J+ie*Math.cos(te),ge+.038*Math.sin(te),le+y(Z,-.107,.073));T(ve,de,.003,.0015);const me=Math.round(34*L);for(let Ce=0;Ce<me;Ce++){O.lerpVectors(ve,de,Math.sqrt((Ce+Z())/me));const _e=Pt(Z,Z()<.39?2:1).multiplyScalar(y(Z,.73,1.48));rt(h,O.x,O.y,O.z,y(Z,.87,2.73),te+Ce*2.4,Z()*6.28,y(Z,.043,.079),_e)}}}}{const M=Oe(21962287),S=Oe(22872197),q=(be,Z,J)=>{const[ge,le]=H(ut,be,-J);return new N(ge,Z,le)},I=(be,Z,J,ge)=>_(be.x,be.y,be.z,Z.x,Z.y,Z.z,J,ge),T=q(1.13,.31,.34),j=q(1.19,1.39,.27),G=q(1.04,1.67,.236),F=q(.82,2.08,.268);I(T,j,.032,.022),I(j,G,.022,.016),I(G,F,.016,.011);const Y=[[F,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[F,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[G,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[F,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[F,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[G,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[be,Z]of Y){let J=be;for(const[ge,[le,ie]]of Z.entries()){const fe=q(le,ie,y(M,.295,.359));I(J,fe,.011-.0015*ge,.009-.0014*ge);const ye=ie>2.3?10:4;for(let te=0;te<ye;te++){const ve=J.clone().lerp(fe,(te+.5)/ye),de=q(le+y(M,-.018,.098),ie+y(M,Math.abs(le)<.46?-.01:-.075,.132),y(M,.326,.459));I(ve,de,.004,.0018);const me=new N;for(let _e=0;_e<Math.round(9*L);_e++)me.lerpVectors(ve,de,S()),rt(h,me.x,me.y,me.z,y(S,.42,2.41),_e*2.4,S()*6.28,y(S,.048,.103),Pt(S,1));if(te%4===0)continue;const Ce=fo(S);for(let _e=0;_e<Math.round(13*L);_e++)me.lerpVectors(ve,de,y(S,.42,1)),rt(i,me.x,me.y,me.z,S()*6,S()*6,S()*6,y(S,.027,.059),Ce.clone().multiplyScalar(y(S,.65,1.34)))}J=fe}}const O=Oe(228741),Q=Oe(219641),Ae=[[F,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[F,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[G,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[G,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[F,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[F,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[F,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[be,Z]of Ae){let J=be;for(const[ge,le]of Z){const ie=q(ge,le,y(O,.355,.452));I(J,ie,J===be?.016:.01,.007);for(let fe=0;fe<8;fe++){const ye=J.clone().lerp(ie,(fe+.5)/8),[te]=ot(ut,ye.x,ye.z),ve=y(O,-.132,.205),de=q(te+y(O,-.094,.094),Math.max(Math.abs(te)<.6?2.56:0,ye.y+ve),y(O,.367,.592));I(ye,de,.004,.0015);const me=new N;for(let Ce=0;Ce<Math.round(24*L);Ce++)me.lerpVectors(ye,de,Q()),rt(h,me.x,me.y,me.z,y(Q,.32,2.7),Ce*2.4,Q()*6,y(Q,.046,.091),Pt(Q).multiplyScalar(y(Q,.86,1.72)));if(O()<.17)for(let Ce=0;Ce<6;Ce++)me.lerpVectors(ye,de,y(Q,.7,1)),rt(i,me.x,me.y,me.z,Q()*6,Q()*6,Q()*6,y(Q,.026,.051),fo(Q))}J=ie}}}{const M=Oe(22872196),S=new uo(1,7),q=S.getAttribute("position"),I=Z=>Math.sign(Z)*Math.pow(Math.abs(Z),.58);for(let Z=0;Z<q.count;Z++){const J=q.getX(Z),ge=q.getY(Z),le=q.getZ(Z),ie=.014*Math.sin(13*J+9*le+8*ge),fe=I(ge),ye=.068*Math.sin(5*J+1.7*le)+.044*Math.cos(8*le-3*J),te=.86+.545*fe+(.5+.5*fe)*ye,ve=Gt.smoothstep(fe,-.96,-.08),de=Gt.smoothstep(te,.427,.62),me=de*Gt.smoothstep(J,-.14,.75),Ce=1.145+.125*ve+I(J)*(.47+.111*ve+ie-.055*fe*fe)+me*(.269-.062*fe+.026*Math.cos(8*le+4*ge)),_e=-.56-.04*ve+I(le)*(.291+.024*ve+ie-.052*fe*fe)-de*(.042+.029*Math.max(0,-le))-.026*me,[Be,dt]=H(ut,Ce,_e);q.setXYZ(Z,Be,te,dt)}S.computeVertexNormals(),w.push(S);const T=new N,j=new N,G=Z=>{const J=3*Math.floor(Z()*q.count/3);T.fromBufferAttribute(q,J).lerp(j.fromBufferAttribute(q,J+1),Z()),T.lerp(j.fromBufferAttribute(q,J+2),1-Math.sqrt(Z()))};for(let Z=0;Z<Math.round(4900*L);Z++){if(G(M),T.y<.522)continue;const J=Gt.smoothstep(T.y,.34,1.4),ge=Pt(M,2).multiplyScalar(y(M,.75,1.46)+J*.69);rt(h,T.x,T.y,T.z,y(M,.12,2.36),Z*2.4,M()*6.28,y(M,.052,.082),ge)}const F=Oe(22872143);for(let Z=0;Z<38;Z++){const J=.783+.835*(Z+F())/38,ge=.303*Gt.smoothstep(J,1.4,1.61),[le,ie]=H(ut,J,y(F,-.909,-.849)),[fe,ye]=H(ut,J+ge+y(F,-.07,.117),y(F,-.995,-.944)),te=y(F,.524,.736),ve=.471;_(le,.349,ie,le,ve,ie,.006,.004),_(le,ve,ie,fe,te,ye,.004,.002);for(let de=0;de<Math.round(37*L);de++){const me=F(),Ce=Pt(F,F()<.44?2:0).multiplyScalar(y(F,.82,1.51));rt(l,le+me*(fe-le),ve+me*(te-ve),ie+me*(ye-ie),y(F,.31,2.24),de*2.4,F()*6,Math.min(.82*(ve+me*(te-ve)-.425),y(F,.043,.079)),Ce)}}const Y=Oe(21962286);for(let Z=0;Z<340;Z++){G(Y);const[J,ge]=ot(ut,T.x,T.z);if(T.y<.76||J>.89||ge>-.51)continue;const[le,ie]=H(ut,Math.max(.592,J-y(Y,.08,.175)),ge-.066),fe=T.y+y(Y,-.018,.131);_(T.x,T.y,T.z,le,fe,ie,.005,.002);for(let ye=0;ye<Math.round(15*L);ye++){const te=Y();rt(l,T.x+(le-T.x)*te,T.y+(fe-T.y)*te,T.z+(ie-T.z)*te,y(Y,.27,2.1),ye*2.4,Y()*6,y(Y,.045,.073),Pt(Y,2))}if(Z%2)for(let ye=0;ye<5;ye++)rt(f,le,fe,ie,Y()*6,ye*2.4,Y()*6,y(Y,.023,.045),new Xe(.48,.62,1))}const O=Oe(21962327);for(let Z=0;Z<192;Z++){G(O);const[J,ge]=ot(ut,T.x,T.z);if(T.y<.55||ge>-.77&&T.y<1.25)continue;const[le,ie]=H(ut,J+y(O,-.024,.024),Math.max(-1.023,ge-(ge<-.77?.044:.016))),fe=T.y+y(O,.012,.061);_(T.x,T.y,T.z,le,fe,ie,.004,.002);const ye=3+Math.floor(O()*4);for(let te=0;te<ye;te++){const ve=y(O,.68,1.25),de=new Xe(.49*ve,.63*ve,.99*ve);rt(f,le,fe,ie,y(O,.15,2.45),te*2.4+Z,O()*6.28,y(O,.021,.044),de)}}const Q=Oe(22872146),Ae=new mr,be=new bs;Ae.direction.set(ut.cx,0,ut.cz);for(const[Z,J]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ge,le]=H(ut,Z+y(Q,-.036,.051),-1.12);Ae.origin.set(ge,J-.052,le);let ie=1/0;for(let ve=0;ve<q.count;ve+=3)be.setFromAttributeAndIndices(q,ve,ve+1,ve+2),Ae.intersectTriangle(be.a,be.b,be.c,!1,j)&&(ie=Math.min(ie,j.distanceTo(Ae.origin)));if(!Number.isFinite(ie))continue;Ae.at(ie,T);const[fe,ye]=H(ut,Z,y(Q,-1.026,-1.011));_(T.x,T.y,T.z,fe,J,ye,.0038,.002);for(let ve=0;ve<8;ve++){const de=(ve+Q())*.096,me=Pt(Q,2).multiplyScalar(y(Q,.83,1.38));rt(l,T.x+de*(fe-T.x),T.y+de*(J-T.y),T.z+de*(ye-T.z),y(Q,.33,2.18),ve*2.4,Q()*6,y(Q,.029,.046),me)}const te=4+Math.floor(4*Q());for(let ve=0;ve<te;ve++){const de=2.4*ve,me=.025*Math.sqrt(ve/te),[Ce,_e]=H(ut,Z+me*Math.cos(de),-1.036),Be=J+me*Math.sin(de);_(fe,J,ye,Ce,Be,_e,.0016,.001);const dt=y(Q,.89,1.38);rt(f,Ce,Be,_e,y(Q,.69,1.84),y(Q,-.43,1.44),de,y(Q,.016,.027),new Xe(.46*dt,.61*dt,1.04*dt))}}}{const M=ut,S=Oe(21962287),q=new uo(1,4),I=q.getAttribute("position"),T=J=>Math.sign(J)*Math.pow(Math.abs(J),.66);for(let J=0;J<I.count;J++){const ge=I.getX(J),le=I.getY(J),ie=I.getZ(J),fe=.018*Math.sin(7*ge+9*ie+5*le),ye=1-.24*Gt.smoothstep(le,-.36,.91),[te,ve]=H(M,-1-.035*le+T(ge)*(.251+fe)*ye,-.43+T(ie)*(.134+fe)*ye);I.setXYZ(J,te,.815+T(le)*(.462+fe)-.044*ge+.028*ie,ve)}q.computeVertexNormals(),w.push(q);const j=q.getAttribute("normal"),G=new N,F=new N,Y=new N,O=new N,Q=new N,Ae=new N,be=new M0,Z=new bs;for(let J=0;J<I.count;J+=3){Z.setFromAttributeAndIndices(I,J,J+1,J+2),Y.fromBufferAttribute(j,J);const ge=-Y.x*M.cx-Y.z*M.cz,le=.18+.82*Gt.smoothstep(ge,-.45,.68),ie=Math.floor(Z.getArea()*le*2950*Math.sqrt(L)+S());for(let fe=0;fe<ie;fe++){if(G.lerpVectors(Z.a,Z.b,S()).lerp(Z.c,1-Math.sqrt(S())),G.y<.458)continue;O.set(0,1,0),Math.abs(Y.y)>.94&&O.set(1,0,0),O.cross(Y).normalize().applyAxisAngle(Y,S()*Math.PI);const ye=Gt.smoothstep(G.y+y(S,-.108,.108),.68,1.32),te=Pt(S,2).multiplyScalar(y(S,1.02,1.83)+.84*ye);te.r*=1.24+.32*ye,G.y>1.17&&S()<.1&&te.setRGB(.68,.155,.041);for(const ve of[-1,1])Q.copy(O).multiplyScalar(ve).addScaledVector(Y,y(S,.32,1.04)),Q.y+=y(S,-.19,.26)+.83*ye,Q.normalize(),Ae.crossVectors(Q,Y).normalize().applyAxisAngle(Q,y(S,-.52,.52)),be.makeBasis(Ae,Q,F.crossVectors(Ae,Q)),be.scale(F.setScalar(y(S,.036,.062+.007*ye))).setPosition(G),l.add(be,te.clone().multiplyScalar(y(S,.83,1.21)))}}}const g0=[h.build("leaves"),l.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),d.build("fan-palms"),p.build("feather-palms"),u.build("blades"),m.build("lawn-tufts"),g.build("fallen-petals"),v.build("dry-leaves"),z.build("herbs"),Bt.build("elena-straps")];if(A.vertexCount){const M=new mt(A.build(),e.ironBlack);M.castShadow=!0,M.receiveShadow=!0,r.add(M)}for(const M of g0)M&&r.add(M);const Xt=(M,S,q)=>{if(!M.length)return;const I=Ko(M),T=new mt(I,S);T.castShadow=!0,T.receiveShadow=!0,T.name=q,r.add(T)};return Xt(k,e.bark,"trunks"),x.length&&Xt(x,mn(new Xe(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),e0.push(...K),Xt(e0,mn(new Xe(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Xt(E,e.palmBark,"palm-trunks"),Xt(D,e.foliageCore,"hedge-cores"),Xt(w,e.foliageCore,"foliage-cores"),Xt(b,e.soilMound,"soil-mounds"),{group:r,obstacles:U,emitters:B}}function Ko(e){const t=[],o=[],a=[],s=[];for(const n of e){const h=(n.index,n),l=t.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let d=0;d<c.count;d++)t.push(c.getX(d),c.getY(d),c.getZ(d)),i?o.push(i.getX(d),i.getY(d),i.getZ(d)):o.push(0,1,0),f?a.push(f.getX(d),f.getY(d)):a.push(0,0);if(h.index)for(let d=0;d<h.index.count;d++)s.push(h.index.getX(d)+l);else for(let d=0;d<c.count;d++)s.push(l+d);n.dispose()}const r=new Z0;return r.setAttribute("position",new Kt(t,3)),r.setAttribute("normal",new Kt(o,3)),r.setAttribute("uv",new Kt(a,2)),r.setIndex(t.length/3>65535?new a1(s,1):new r1(s,1)),r.computeBoundingSphere(),r}let x0=[],rs=[];function K0(e,t,o,a,s=28){const r=new c1(e.map(([n,h])=>new h0(n,h)),s);return r.translate(t,o,a),r}function ha(e,t,o=0){for(const a of O0)if(Ro(a,e,t).d<=a.hw+o)return!0;for(const a of E0)if(G0(a,e,t,o))return!0;return e>pt.x0-o&&e<pt.x1+o&&t>pt.z0-o&&t<pt.z1+o}function Jc(){const e=[];for(const o of O0)for(const a of Bi(o,o.front))e.push([I0(a)]);e.push([I0(Ht(Fe,-2.6,R0+.01,-Qe-.3,Qe+.3))]);for(const{side:o,bays:a}of xs)for(const s of a)e.push([I0(Ht(Fe,s-Jo/2-.04,s+Jo/2+.04,o*(Qe+.25),o*(Qe+Ls+.12)))]);e.push([I0(Ht(Fe,o0.a0,o0.a1,-o0.hw,o0.hw))]),e.push([I0(Ht(Fe,m0.a0-.01,m0.a1+.3,-1.7-.32,m0.hw+.32))]),e.push([I0(Ht(r0,-1,T0+1.05,-Nt-.3,Nt+.3))]),e.push([I0([[pt.x0,pt.z0],[pt.x1,pt.z0],[pt.x1,pt.z1],[pt.x0,pt.z1]])]);for(const o of gn)e.push([I0(o)]);e.push([I0(v1)]),e.push([I0(Ht(Us,-.4,4.55,-.6,.6))]),e.push([I0(Ht(t0,-1.2,W0+1.3,-1.65,1.65))]);const t=[];for(let o=0;o<20;o++)t.push([-145.08+Math.cos(o/20*Math.PI*2)*3.2,52.69+Math.sin(o/20*Math.PI*2)*3.2]);return e.push([I0(t)]),e}function I0(e){const t=e.map(s=>[s[0],s[1]]),o=t[0],a=t[t.length-1];return(o[0]!==a[0]||o[1]!==a[1])&&t.push([o[0],o[1]]),t}function Ka(e,t,o){for(const a of e){if(!mo(t,o,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)mo(t,o,a[r])&&(s=!0);if(!s)return!0}return!1}function no(e){return(t,o,a,s,r,n,h)=>{const l=(o+a)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*l+e.n[0]*c,f=e.p[1]+e.d[1]*l+e.n[1]*c;t.obox(i,f,e.d[0],e.d[1],Math.abs(a-o),Math.abs(r-s),n,h)}}function Qc(e,t,o,a,s,r){const n=(p,u)=>[t.p[0]+t.d[0]*p+t.n[0]*u,t.p[1]+t.d[1]*p+t.n[1]*u],h=n(o,.02),l=n(a,.02),c=n(a,r),i=n(o,r),f=s-r*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[c[0],f,c[1]],[l[0],s,l[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const d=no(t);for(const p of[o+.05,a-.05])d(e.ironB,p-.01,p+.01,0,r,f-.02,f)}function e2(e,t,o,a,s){const r=no(t),n=s/2;wo(e,r,o,.85,a+.1,a+2.15),r(e.timberDark,o-n,o+n,0,.95,a-.12,a);for(const u of[o-n+.1,o,o+n-.1])r(e.timberDark,u-.05,u+.05,0,.85,a-.3,a-.12);r(e.timber,o-n,o+n,.88,.95,a+.95,a+1);for(let u=o-n+.04;u<=o+n-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,a,a+.95);for(const u of[-1,1]){r(e.timber,o+u*n-.035,o+u*n+.035,0,.95,a+.95,a+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,o+u*n-.009,o+u*n+.009,m-.009,m+.009,a,a+.95)}const h=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],l=a+2.55,c=h(o-n-.15,0),i=h(o+n+.15,0),f=h(o+n+.15,1.15),d=h(o-n-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([d[0],l-.42,d[1]],[f[0],l-.42,f[1]],[i[0],l,i[1]],[c[0],l,c[1]],[0,0],[s+.3,0],[s+.3,p],[0,p]),e.soffit.quad([c[0],l-.05,c[1]],[i[0],l-.05,i[1]],[f[0],l-.46,f[1]],[d[0],l-.46,d[1]]),r(e.terra,o-n-.15,o+n+.15,1.08,1.15,l-.5,l-.42);for(const u of[-1,1])r(e.timberDark,o+u*(n+.05)-.05,o+u*(n+.05)+.05,0,1.05,l-.5,l-.42),r(e.timberDark,o+u*(n+.05)-.04,o+u*(n+.05)+.04,0,.08,l-1.1,l-.42)}function t2(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let a=0;a<4;a++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const o=new Mn(e);return o.colorSpace=ga,o.anisotropy=4,xt({key:"elena-lion",physical:!0,params:{map:o},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Yn(e,t,o,a,s=e.pane){const r=a-.51,[n,h]=H(t,o,0);for(const l of[-.077,.077])for(const c of[-.077,.077])nt(e.ironB,t,o+l-.006,o+l+.006,c-.006,c+.006,r,r+.245);if(t===Fe){x0.push(K0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,h));for(const[f,d]of[[.252,.132],[.28,.084],[.345,.019]])x0.push(new Bo(d,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,h));const l=Ht(t,o-.074,o+.074,-.074,.074);for(let f=0;f<l.length;f++){const[d,p]=l[f],[u,m]=l[(f+1)%l.length];s.quad([d,r,p],[u,r,m],[u,r+.244,m],[d,r+.244,p])}e.ironB.horizontal(Ht(t,o-.083,o+.083,-.083,.083),r+.244,!1);let c=Ht(t,o-.09,o+.09,-.09,.09),i=r-.012;for(const[f,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=Ht(t,o-f,o+f,-f,f);for(let u=0;u<4;++u){const m=(u+1)%4;e.ironB.quad([c[u][0],i,c[u][1]],[c[m][0],i,c[m][1]],[p[m][0],r-d,p[m][1]],[p[u][0],r-d,p[u][1]])}c=p,i=r-d}e.ironB.horizontal(c,i,!1)}else nt(e.pane,t,o-.074,o+.074,-.074,.074,r,r+.245);nt(e.ironB,t,o-.09,o+.09,-.09,.09,r-.012,r+.01),x0.push(K0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,h)),t===Fe?x0.push(K0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,h)):x0.push(K0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,h))}function Za(e,t,o,a,s,r,n,h){const l=[t.d[0]*Math.cos(n)*h+t.n[0]*Math.sin(n),t.d[1]*Math.cos(n)*h+t.n[1]*Math.sin(n)],c=t.p[0]+t.d[0]*o+t.n[0]*.03,i=t.p[1]+t.d[1]*o+t.n[1]*.03,f=c+l[0]*(a/2),d=i+l[1]*(a/2),p=[l[0]*h,l[1]*h];e.timber.obox(f,d,p[0],p[1],a,.035,s,s+.06),e.timber.obox(f,d,p[0],p[1],a,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(f+l[0]*u*(a/2-.025),d+l[1]*u*(a/2-.025),p[0],p[1],.05,.035,s,r);for(let u=s+.08;u<r-.08;u+=.055)e.timber.obox(f,d,p[0],p[1],a-.08,.026,u,u+.035)}function F0(e,t,o,a,s,r,n,h=e.timber){t(h,o,o+.05,n,n+.035,s,r),t(h,a-.05,a,n,n+.035,s,r),t(h,o,a,n,n+.035,s,s+.06),t(h,o,a,n,n+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)t(h,o+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function xn(e,t,o,a,s,r,n,h=!1){const l=a/2+.06,c=.016,i=h?-.005:.01;for(let f=o-l+.05;f<=o+l-.04;f+=.105)t(e.ironG,f-c/2,f+c/2,n-c,n,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])t(e.ironG,o-l,o+l,n-c*1.4,n+.004,f-.012,f+.012),t(e.ironG,o-l-.01,o-l+.01,i,n,f-.01,f+.01),t(e.ironG,o+l-.01,o+l+.01,i,n,f-.01,f+.01);if(h)for(const f of[o-l,o+l])t(e.ironG,f-.008,f+.008,n-c,n,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)t(e.ironG,o-l-.008,o-l+.008,.02,n,f-.008,f+.008),t(e.ironG,o+l-.008,o+l+.008,.02,n,f-.008,f+.008);t(e.painted,o-l-.08,o+l+.08,0,n+.07,r+.03,r+.1),t(e.painted,o-l-.04,o+l+.04,0,n+.04,r+.1,r+.15),t(e.terra,o-l-.05,o+l+.05,0,n+.05,s-.1,s-.03)}let ln=[];function j1(e,t,o,a){e({obox:(r,n,h,l,c,i,f)=>ln.push([r,n,f,a])},t-.01,t+.01,0,.002,o,o+.01)}function wo(e,t,o,a,s,r){const n=a/2;j1(t,o,s-.11,n+.08);const h=.17;t(e.glass,o-n,o+n,-.02,.006,s,r),t(e.painted,o-n-.12,o-n,0,h,s-.02,r+.12),t(e.painted,o+n,o+n+.12,0,h,s-.02,r+.12),t(e.painted,o-n-.12,o+n+.12,0,h,r,r+.12),t(e.painted,o-n-.17,o+n+.17,0,h-.03,r+.12,r+.17),t(e.timberDark,o-.02,o+.02,0,.02,s,r),t(e.timberDark,o-n,o+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),t(e.terra,o-n-.14,o+n+.14,0,h+.07,s-.06,s),t(e.painted,o-n-.1,o+n+.1,0,h-.02,s-.11,s-.06)}function o2(e,t,o,a,s){const r=a/2,n=2.12,h=s()<.7?e.timber:e.timberDark;t(h,o-r,o+r,-.04,0,0,n);const l=a>1.15?2:1,c=a/l;for(let i=0;i<l;i++){const f=o-r+i*c;for(let d=0;d<3;d++){const p=.18+d*.64;t(h,f+.09,f+c-.09,0,.022,p,p+.52)}t(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,o-r-.09,o-r,-.04,.1,0,n+.09),t(e.timberDark,o+r,o+r+.09,-.04,.1,0,n+.09),t(e.timberDark,o-r-.09,o+r+.09,-.04,.1,n,n+.09),t(e.painted,o-r-.24,o-r-.09,0,.2,0,n+.24),t(e.painted,o+r+.09,o+r+.24,0,.2,0,n+.24),t(e.painted,o-r-.24,o+r+.24,0,.2,n+.09,n+.24),t(e.terra,o-r-.05,o+r+.05,0,.34,0,.11),t(e.ceramic,o+r+.32,o+r+.54,0,.015,1.55,1.72),t(e.coir,o-r+.08,o+r-.08,.36,.86,0,.018),t(e.timberDark,o-r+.06,o+r-.06,.34,.36,0,.02),t(e.painted,o-r-.4,o-r-.32,0,.025,1.18,1.28),t(e.painted,o-r-.385,o-r-.335,0,.012,1.28,2.2),s()<.55&&(t(e.ironG,o+r+.3,o+r+.58,0,.1,1,1.32),j1(t,o+r+.44,1,.13),t(e.ironB,o+r+.34,o+r+.54,.1,.106,1.24,1.26))}function L1(e,t,o,a){t(e.painted,o-.13,o+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)t(e.ironB,o-.1,o+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function fa(e,t,o,a){t(e.painted,o-.045,o+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)t(e.ironB,o-.06,o+.06,0,.05,s,s+.03);t(e.painted,o-.05,o+.12,.04,.16,0,.14),t(e.painted,o-.11,o+.11,0,.2,a-.22,a-.12),t(e.painted,o+.16,o+.42,0,.09,.55,.88)}function F1(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function s2(e,t,o){const a=no(t),s=(p,u,m=0)=>[t.p[0]+p*t.d[0]+m*t.n[0],u,t.p[1]+p*t.d[1]+m*t.n[1]],r=o?3.01:3.45,n=o?5.035:4.62,h=.1,l=-.17,c=o?.84:.76,i=o?.11:.98,f=i+c+(o?.3:.18),d=(p,u,m,w=m,b=t.H)=>{e.stucco.quadUV(s(u,w),s(p,m),s(p,b),s(u,b),[t.len-u,w],[t.len-p,m],[t.len-p,b],[t.len-u,b])};d(0,t.len,-.02,-.02,r),d(0,i,r),d(i+c,f,r),d(f+c,t.len,r);for(const p of[i,f]){const u=p+c;e.stucco.quad(s(p,r,l),s(p,r),s(p,n),s(p,n,l)),e.stucco.quad(s(u,r),s(u,r,l),s(u,n,l),s(u,n)),a(e.painted,p,u,l,.018,r-.036,r),e.painted.quad(s(p,r-.036),s(p,r-.036,.018),s(u,r-.036,.018),s(u,r-.036));const m=v=>n+4*h*v*(1-v);for(let v=0;v<12;v++){const z=p+c*v/12,P=p+c*(v+1)/12,A=m(v/12),k=m((v+1)/12);d(z,P,A,k),e.stucco.quad(s(z,A,l),s(z,A),s(P,k),s(P,k,l)),e.timberDark.quad(s(P,n-.04,l),s(z,n-.04,l),s(z,A,l),s(P,k,l))}e.glass.quad(s(u,r,l),s(p,r,l),s(p,n-.04,l),s(u,n-.04,l)),a(e.timberDark,p,u,l,-.08,n-.055,n-.024),e.timberDark.quad(s(p,n-.055,l),s(p,n-.055,-.08),s(u,n-.055,-.08),s(u,n-.055,l));for(const v of[p,u-.032])a(e.timberDark,v,v+.032,l,-.08,r,n-.055);const w=o?.385:.345,b=r+.014,g=n-.059;for(const v of[!1,!0]){const z=!o&&v&&p===i?80*Math.PI/180:0,P=Math.cos(z),A=Math.sin(z),k=v?u-.033-w*P:p+.033,x=-.073+w*A,E=(R,$,X)=>s(k+R*P+X*A,$,x-R*A+X*P),[D,,U]=E(0,0,0),B=no({p:[D,U],d:[t.d[0]*P-t.n[0]*A,t.d[1]*P-t.n[1]*A],n:[t.n[0]*P+t.d[0]*A,t.n[1]*P+t.d[1]*A]}),L=v?u-.033:p+.033;for(const R of[b+.12,g-.17])a(e.ironB,L-.011,L+.011,-.092,-.052,R,R+.05);const _=.036,ne=(R,$,X,ee)=>{B(e.timber,R,$,-.019,.019,X,ee),e.timber.quad(E(R,X,-.019),E(R,X,.019),E($,X,.019),E($,X,-.019))};ne(0,_,b,g),ne(w-_,w,b,g);const ue=(b+g)/2,he=o?21:11;for(const[R,$]of[[b,b+.05],[ue-.03,ue+.03],[g-.05,g]])ne(_,w-_,R,$);for(const R of[b+.05,ue+.03])for(let $=0;$<he;$++){const X=R+.003+$*(o?.0425:.041),ee=_,We=w-_;e.timber.quad(E(We,X,.015),E(ee,X,.015),E(ee,X+.032,-.014),E(We,X+.032,-.014)),e.timberDark.quad(E(ee,X,.015),E(We,X,.015),E(We,X+.026,-.014),E(ee,X+.026,-.014)),e.timberDark.quad(E(ee,X+.026,-.014),E(We,X+.026,-.014),E(We,X+.032,-.014),E(ee,X+.032,-.014))}}}}function n2(e,t){const o=no(t),a=(g,v,z)=>[t.p[0]+g*t.d[0]+z*t.n[0],v,t.p[1]+g*t.d[1]+z*t.n[1]],s=(g,v,z,P,A,k,x)=>{o(g,v,z,P,A,k,x),g.quad(a(v,k,P),a(v,k,A),a(z,k,A),a(z,k,P))},r=2.96,n=5.16,h=t.len-.095,l=g=>t.len-.126*g,c=(g,v,z)=>{const P=_=>[a(0,_,0),a(t.len,_,0),a(l(.945),_,.945),a(0,_,.945)],[A,k,x,E]=P(v),[D,U,B,L]=P(z);g.quad(A,E,x,k),g.quad(D,U,B,L),g.quad(x,E,L,B),g.quad(E,A,D,L),g.quad(k,x,B,U)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),s(e.timberDark,0,h,.77,.895,n,n+.105),s(e.painted,0,h,.79,.946,n+.105,n+.21),s(e.painted,0,h,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,h-.19];for(const g of i){s(e.timber,g-.05,g+.05,.78,.88,r,n-.068);for(const[v,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-z,g+z,.763,.895,n+v,n+Math.min(0,v+.025))}const f=(g,v)=>{s(e.timber,g,v,.803,.863,r+.845,r+.89),s(e.timber,g,v,.807,.859,r+.055,r+.09);const z=Math.ceil((v-g)/.115);for(let P=1;P<z;P++){const A=g+(v-g)*P/z;o(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let d=0;for(const g of i)f(d,g-.05),d=g+.05;f(d,h);const p=.99,u=t.H-.09,m=n+.21,w=g=>a(g*t.len/l(p),u-.085,0),b=g=>a(g,m-.085,p);e.soffit.quad(w(0),b(0),b(l(p)),w(l(p)));for(let g=0;g<17;g++){const v=l(p)/17,z=P=>.038*(1-Math.cos(P*Math.PI/3));for(let P=0;P<6;P++){const A=(g+P/6)*v,k=(g+(P+1)/6)*v,x=z(P),E=z(P+1),D=a(A*t.len/l(p),u+x,0),U=a(k*t.len/l(p),u+E,0),B=a(k,m+E,p),L=a(A,m+x,p);e.eaveClay.quad(D,U,B,L);const _=a(A,m+x-.032,p),ne=a(k,m+E-.032,p);e.eaveClay.quad(ne,_,L,B),e.painted.quad(b(k),b(A),_,ne),!g&&!P&&e.painted.quad(b(A),w(A),D,L),g===16&&P===5&&e.painted.quad(w(k),b(k),B,U)}}}function a2(e,t,o){const a=no(t),s=t.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,h=u1.some(({facade:c})=>[t.p,t.q].every(([i,f])=>c.some(([d,p])=>Math.hypot(i-d,f-p)<.001))),l=t.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),f=o(),d=f<.62&&o()<.55;if(!h&&f<.62?(wo(e,a,i,.8,1,2),d?(F0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),F0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(F0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),F0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(wo(e,a,i,.5,1.45,1.95),xn(e,a,i,.5,1.45,1.95,.1)),l&&o()<.85){const p=o()<.5;F1(t.p,t.q)||(wo(e,a,i,.8,3.55,4.75),p?(F0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),F0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(F0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),F0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}o()<.3&&L1(e,a,i+.9,.3)}s>3&&o()<.6&&fa(e,a,s-.25,t.H)}function r2(e,t,o,a,s){e.stucco.obox(t,o,1,0,.6,.48,a,a+s),e.painted.obox(t,o,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,o,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(t,o,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(t,o,1,0,.74,.6,a+s+.36,a+s+.44)}function i2(e,t,o,a){wo(e,t,o,.85,a+.1,a+2.15),t(e.painted,o-.85,o+.85,0,.55,a-.1,a),t(e.ironB,o-.85,o+.85,.5,.54,a+.92,a+.96);for(let s=o-.82;s<=o+.83;s+=.11)t(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);t(e.ironB,o-.86,o-.84,0,.54,a+.92,a+.96),t(e.ironB,o+.84,o+.86,0,.54,a+.92,a+.96)}function c2(e,t,o,a,s,r){t(e.ironB,o-.015,o+.015,0,.26,a+.33,a+.36),t(e.ironB,o-.04,o+.04,0,.02,a+.2,a+.42),t(e.lantern,o-.07,o+.07,.17,.31,a,a+.28),t(e.ironB,o-.095,o+.095,.145,.335,a+.28,a+.33),t(e.ironB,o-.05,o+.05,.19,.29,a+.33,a+.38),t(e.ironB,o-.08,o+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*o+r.n[0]*.24,h=r.p[1]+r.d[1]*o+r.n[1]*.24;s.push({x:n,y:a+.14,z:h,hanging:!1})}function l2(e,t,o,a,s,r){const{at:n,y:h}=an.lamp,l=h-.12,c=h+.27,i=no(t),f=(k,x,E)=>[t.p[0]+t.d[0]*(n+k)+t.n[0]*x,E,t.p[1]+t.d[1]*(n+k)+t.n[1]*x],[d,,p]=f(0,r,l);i(e.ironB,n-.05,n+.05,0,.025,l-.32,l-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,l-.109,l-.085);const u=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([k,x])=>new N(...f(0,k,l+x)));x0.push(new js(new Fs(u),24,.011,6,!1)),x0.push(K0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,l-.104,p));const m=new ft,w=(k,x)=>[f(-k,r-k,x),f(k,r-k,x),f(k,r+k,x),f(-k,r+k,x)],b=w(.079,l),g=w(.142,c),v=w(.167,c+.03),z=w(.063,c+.164);for(let k=0;k<4;k++){const x=(k+1)%4;m.quad(b[k],b[x],g[x],g[k]),e.ironB.quad(v[k],v[x],z[x],z[k]);const E=new vr(new N(...b[k]),new N(...g[k]));x0.push(new js(E,1,.012,6,!1))}for(const[k,x,E]of[[.092,l-.026,l],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-k,n+k,r-k,r+k,x,E);x0.push(K0([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,c+.195,p));const P=new mt(m.build(),xt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:J0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const A=new mt(K0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,l,p,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",o.add(P,A),s.push({x:d,y:l+.11,z:p,hanging:!1})}function h2(e,t,o,a){const s=no(t),r=t.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),h=r/n,l=t.H>4.5;for(let c=0;c<n;c++){const i=h*(c+.5),f=o();if(f<.42?(wo(e,s,i,.95,.85,1.95),o()<.6&&(F0(e,s,i-.46,i-.01,.86,1.94,.008),F0(e,s,i+.01,i+.46,.86,1.94,.008)),xn(e,s,i,.95,.85,1.95,.26),o()<.5&&L1(e,s,i+.85,.32)):f<.62?o2(e,s,i,o()<.5?1:1.4,o):f<.78&&(wo(e,s,i,.6,1.25,1.85),xn(e,s,i,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&o()<.6&&Qc(e,t,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),l&&t.kind==="pool"&&o()<.5)e2(e,t,i,3.3,Math.min(1.9,h*.8));else if(l){const d=o();if(d<.55){wo(e,s,i,.9,3.55,4.85);const p=Ja(o)*1.3+.15,u=Ja(o)*1.3+.15;Za(e,t,i-.58,.46,3.55,4.85,Math.PI-p,1),Za(e,t,i+.58,.46,3.55,4.85,u,1)}else d<.75?i2(e,s,i,3.3):d<.85&&(wo(e,s,i,.9,3.55,4.85),F0(e,s,i-.46,i-.01,3.56,4.84,.06),F0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&o()<.7&&c2(e,s,Math.min(r-.3,i+h*.5),2.25,a,t)}r>3&&o()<.75&&fa(e,s,.25,t.H),r>7&&o()<.5&&fa(e,s,r-.25,t.H)}function Ja(e){return e()}function f2(e,t){const o=no(t);o(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),o(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Ms(e,t,o=1){const s=Math.max(.7,Math.min(2.2,o)),r=(.55+s)*.4,n=t.H-.06,h=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],l=h(-.05,.55),c=h(t.len+.05,.55),i=h(t.len+.05,-s),f=h(-.05,-s),d=Math.hypot(.55+s,r);e.roof.quadUV([l[0],n,l[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,d],[0,d]),e.soffit.quad([c[0],n-.05,c[1]],[l[0],n-.05,l[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([l[0],n-.05,l[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const p=no(t);for(let u=.18;u<t.len-.1;u+=.5)p(e.timberDark,u-.04,u+.04,0,.55-.12,n-.13,n-.05);p(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,n-.12,n-.02),p(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[u,m]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const b=new L0(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(t.n[0],t.n[1])),b.translate(u+t.d[0]*w-t.n[0]*.028,n+.018,m+t.d[1]*w-t.n[1]*.028),rs.push(b)}}p(e.stucco,-.05,t.len+.05,-s-.14,-s+.02,t.H-.1,n+r),p(e.terra,-.06,t.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),p(e.terra,-.06,t.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const u of[-.05,t.len+.05]){const m=h(u,.55),w=h(u,-s);e.stucco.quad([m[0],n-.05,m[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[m[0],n-.03,m[1]]),e.stucco.quad([m[0],n-.03,m[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[m[0],n-.05,m[1]])}}function Wo(e,t,o,a,s,r,n,h){const l=new Eo;l.moveTo(-o,a),l.lineTo(-r,a),l.lineTo(-r,n),l.absarc(0,n,r,Math.PI,0,!0),l.lineTo(r,a),l.lineTo(o,a),l.lineTo(o,s),l.lineTo(-o,s),l.lineTo(-o,a);const c=new Vo(l,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=H(e,t,0),d=new M0().makeBasis(new N(e.az,0,-e.ax),new N(0,1,0),new N(e.ax,0,e.az));return d.setPosition(i,0,f),c.applyMatrix4(d),c}function nt(e,t,o,a,s,r,n,h){const[l,c]=H(t,(o+a)/2,(s+r)/2);e.obox(l,c,t.ax,t.az,a-o,r-s,n,h)}function d2(e){const t=new ft,o=new V0;o.name="architecture";const a=new ft,s={stucco:new ft,painted:new ft,glass:new ft,timber:new ft,timberDark:new ft,ironG:new ft,ironB:new ft,terra:new ft,eaveClay:new ft,roof:new ft,lantern:new ft,ceramic:new ft,rubber:new ft,soffit:new ft,pane:new ft,awning:new ft,shutterG:new ft,coir:new ft,hose:new ft},r=[],n=[],h=[],l=[],c=Ut(a0.origin,a0.along),i=[];x0=[],rs=[],ln=[];const f=Jc();for(const C of Fr)f.push([I0(C)]);const d=Wn.filter(C=>!C.passage||C.passage==="Calle Elena covered walkway").map(C=>[I0(C.ring),...C.holes.map(I0)]);let p=[];try{p=ka.difference(ka.union(d[0],...d.slice(1)),...f)}catch(C){console.warn("pilot: clipping failed",C),p=d.map(K=>K)}const u=(C,K)=>{for(const se of Wn)if(mo(C,K,se.ring)){const ce=jo(se.id)/4294967296;return se.floors>=2?5.75+ce*.5:se.floors===1?3.15+ce*.3:2.6}return 5.9};for(const C of p){const K=C[0];if(Math.abs(rn(K))<1.5)continue;let se=0,ce=0;for(const ke of K)se+=ke[0],ce+=ke[1];se/=K.length,ce/=K.length;let we=u(se,ce);if(!mo(se,ce,K)){const ke=K[0],Se=K[1];we=u((ke[0]+Se[0])/2+.01,(ke[1]+Se[1])/2+.01)}s.stucco.seed=jo(String(se.toFixed(1)))%997/997;const oe=Oe(jo(se.toFixed(1)+"/"+ce.toFixed(1)))()<.62,ae=C.map((ke,Se)=>{const ze=ke.slice(0,-1),Ie=rn(ze);return(Se===0?Ie>0:Ie<0)?ze:ze.slice().reverse()});for(const ke of ae)for(let Se=0;Se<ke.length;Se++){const ze=ke[Se],Ie=ke[(Se+1)%ke.length],W=Ie[0]-ze[0],V=Ie[1]-ze[1],pe=Math.hypot(W,V);if(pe<.05)continue;const Te=[W/pe,V/pe],re=[Te[1],-Te[0]],[Ge,$e]=ot(u0,(ze[0]+Ie[0])/2,(ze[1]+Ie[1])/2),at=Ge>-2&&Ge<32&&Math.abs($e)<12?a:s.stucco,xe=F1(ze,Ie);xe?s2(s,{p:ze,d:Te,n:re,len:pe,H:we},xe==="loggia"):at.quad([Ie[0],-.02,Ie[1]],[ze[0],-.02,ze[1]],[ze[0],we,ze[1]],[Ie[0],we,Ie[1]],0,-.02);const Pe=(ze[0]+Ie[0])/2+re[0]*.5,De=(ze[1]+Ie[1])/2+re[1]*.5;if(Nr(Pe,De))continue;let Ee="back";for(const Re of O0)Ro(Re,Pe,De).d<Re.front+.6&&(Ee="lane");Pe>pt.x0&&Pe<pt.x1&&De>pt.z0&&De<pt.z1&&(Ee="pool");{const Re=De>68?na:sa,Ke=Re[0]-Pe,Ve=Re[1]-De,lt=Math.hypot(Ke,Ve);Ee==="back"&&lt<30&&(Ke*re[0]+Ve*re[1])/lt>.55&&pe>2.5&&(Ee="pool")}const Ne=G0(E0[0],Pe,De,.6)||G0(E0[1],Pe,De,.8)||G0(E0[3],Pe,De,.8);Ne&&(Ee="back");const je=qr(Pe,De)?zo([...Object.values(s).map(Re=>Re.idx),x0,rs,n,ln]):void 0,He={p:ze,q:Ie,d:Te,n:re,len:pe,H:we,kind:Ee};let Je=.2;{const Re=(ze[0]+Ie[0])/2,Ke=(ze[1]+Ie[1])/2;for(;Je<8&&mo(Re-re[0]*Je,Ke-re[1]*Je,K);)Je+=.2}if(Ee==="back"&&!Ne&&ke===ae[0]&&pe>2.4){const Re=(ze[0]+Ie[0])/2+re[0]*1.6,Ke=(ze[1]+Ie[1])/2+re[1]*1.6;let lt=Re>Ts.x0-12&&Re<Ts.x1+12&&Ke>Ts.z0-12&&Ke<Ts.z1+12&&!Ka(p,Re,Ke);for(const Ct of E0)G0(Ct,Re,Ke,.6)&&(lt=!1);lt&&a2(s,He,Oe(jo("b"+ze[0].toFixed(2)+","+ze[1].toFixed(2))))}if(Ee==="lane"||Ee==="pool"){const Re=Oe(jo(ze[0].toFixed(2)+","+ze[1].toFixed(2)));h2(s,He,Re,n),Re()<.35&&pe>2&&h.push({p:ze,q:Ie,n:re,top:Math.min(we,3.2)})}Se<0||ke!==ae[0]||(oe||Ee==="lane"||Ee==="pool"?pe>.8&&Ms(s,He,Je/2-.05):xe==="loggia"?n2(s,He):pe>.3&&f2(s,He)),je==null||je()}if(oe&&Math.abs(rn(K))>28&&mo(se,ce,K)){const ke=Oe(jo("ch"+se.toFixed(1))),Se=se+(ke()-.5)*1.5,ze=ce+(ke()-.5)*1.5;mo(Se,ze,K)&&r2(s,Se,ze,we-.1,1.7+ke()*.5)}try{s.painted.horizontal(ae[0],we,!0,void 0,ae.slice(1))}catch{}}const m=Fe,w=6.15,b=R0;s.painted.horizontal(Ht(m,0,b,-Qe-.26,Qe+.26),go,!1),nt(s.stucco,m,0,b,-Qe-.3,Qe+.3,go,w);const{risers:g,rampLength:v,rampAcross:z}=b0.level,P=(C,K,se,ce)=>{const we=Ht(m,C,K,se,ce);for(let oe=0;oe<4;oe++){const[ae,ke]=we[oe],[Se,ze]=we[(oe+1)%4];s.terra.quad([ae,0,ke],[ae,Le,ke],[Se,Le,ze],[Se,0,ze])}s.terra.horizontal(we,0,!1)};P(g[2]+.04,b,-Qe,z[0]),P(b0.level.rampLength,b,z[0],Qe),P(o0.a0,o0.a1,-o0.hw,o0.hw);const A=Le/g.length;for(let C=0;C<2;C++){const K=g[C];nt(s.painted,m,K,g[C+1],-Qe,z[0],0,(C+1)*A-.03),nt(s.terra,m,K+.04,g[C+1],-Qe,z[0],(C+1)*A-.03,(C+1)*A),nt(s.painted,m,K,K+.04,-Qe,z[0],(C+1)*A-.03,(C+1)*A+.004)}nt(s.painted,m,g[2],g[2]+.04,-Qe,z[0],0,Le+.004);{const C=z[0],K=Qe,se=H(m,0,C),ce=H(m,0,K),we=H(m,v,C),oe=H(m,v,K);s.rubber.quad([se[0],.005,se[1]],[ce[0],.005,ce[1]],[oe[0],Le,oe[1]],[we[0],Le,we[1]]),s.painted.quad([se[0],0,se[1]],[we[0],0,we[1]],[we[0],Le,we[1]],[se[0],.005,se[1]])}const k=[];k.push(Wo(m,-.3,Qe+.3,0,w,Qe-.05,1.72,.3)),k.push(Wo(m,b-.3,Qe+.3,Le-.01,w,1.15,Le+1.42,.32));for(const[C,K]of[[b-.36,b-.3],[b+.02,b+.08]])for(const se of[-1,1]){const ce=se<0?-Qe:1.15,we=se<0?-1.15:Qe;nt(s.painted,m,C,K,ce,we,Le+1.37,Le+1.45),s.painted.horizontal(Ht(m,C,K,ce,we),Le+1.37,!1)}for(const C of[-1,1])nt(s.painted,m,b-.36,b+.08,C*1.15-.04,C*1.15+.04,Le+1.37,Le+1.45);for(const C of[-1,1])nt(s.painted,m,-.36,-.28,C*(Qe-.05),C*(Qe+.3),1.67,1.75);const x=o0;nt(s.stucco,m,x.a0,x.a1+.3,-x.hw-.3,-x.hw,0,3.4);const E=(C,K,se,ce,we,oe,ae)=>{const ke=we>0?Math.min(se,x.a1-.205):se;nt(C,m,K,ke,x.hw-we,x.hw-ce,oe,ae),oe>0&&C.horizontal(Ht(m,K,ke,x.hw-we,x.hw-ce),oe,!1)},D=.165;E(s.stucco,x.a0,x.a1+.3,-.3,-D,0,3.4);let U=x.a0;for(const[C,K,se,ce]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const we=C-K,oe=C+K;E(s.stucco,U,we,-D,0,0,3.4),E(s.terra,we,oe,-D,0,0,Le+.04);const ae=new Eo;ae.moveTo(-K,se),ae.quadraticCurveTo(0,se+2*ce,K,se),ae.lineTo(K,3.4),ae.lineTo(-K,3.4),ae.closePath();const ke=new Vo(ae,{depth:D,bevelEnabled:!1,curveSegments:16}),[Se,ze]=H(m,C,x.hw);ke.applyMatrix4(new M0().makeBasis(new N(m.ax,0,m.az),new N(0,1,0),new N(m.cx,0,m.cz)).setPosition(Se,0,ze)),k.push(ke);for(let Ie=0;Ie<8;Ie++){const W=1.38+.084*Ie;E(s.ceramic,C-.04,C+.04,-D,-D+.012,W,W+.081)}U=oe}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,U,12.33,-D,0,0,3.4),E(s.stucco,12.71,x.a1+.3,-D,0,0,3.4),E(s.stucco,12.33,12.71,-D,0,0,.82),E(s.stucco,12.33,12.71,-D,0,2.46,3.4),E(s.timberDark,12.33,12.71,-D,-.12,.82,2.46),xn(s,E,12.52,.38,.85,2.43,.095,!0);const B=ks.opening/2+ks.pierWidth/2,L=.075,_=B-ks.pierWidth/2,ne=(_+L)/2,ue=Le+2,he=ue-Le-.06,R=he/2,$=x.a1;for(const C of[-B,0,B]){const K=C===0?L:ks.pierWidth/2;nt(s.painted,m,$-.13,$+.13,C-K,C+K,Le,ue),nt(s.painted,m,$-.17,$+.17,C-K-.04,C+K+.04,ue-.055,ue)}const X=(C,K,se,ce,we,oe)=>{const ae=ke=>{const Se=Math.abs(ke),ze=Se<ce?Se/ce:1+(Se-ce)/(se-ce);return we+oe*(.74-.26*Math.cos(ze*Math.PI))};for(const ke of[!1,!0]){const Se=new Eo,ze=ke?.36:.28;Se.moveTo(-se,ke?ae(-se)-.044:we);for(let pe=1;pe<=24;pe++){const Te=se*(pe/12-1);Se.lineTo(Te,ke?ae(Te)-.044:we)}for(let pe=24;pe>=0;pe--){const Te=se*(pe/12-1);Se.lineTo(Te,ae(Te)-(ke?0:.044))}Se.closePath();const Ie=new Vo(Se,{depth:ze,bevelEnabled:!1}),[W,V]=H(m,C-ze/2,K);Ie.applyMatrix4(new M0().makeBasis(new N(-m.cx,0,-m.cz),new N(0,1,0),new N(m.ax,0,m.az)).setPosition(W,0,V)),k.push(Ie)}};X($,0,x.hw,ne,ue,.16);for(const C of[-1,1]){const K=C*ne,se=(_-L)/2,ce=K-.0425,we=K+.0425,oe=ue+.014;nt(s.ironB,m,$-.151,$-.138,ce,we,oe,oe+.08),s.ironB.horizontal(Ht(m,$-.151,$-.138,ce,we),oe,!1);const ae=(ze,Ie,W,V)=>nt(s.ironB,m,$-Ie,$+Ie,K+ze-Ie,K+ze+Ie,Le+W,Le+V);for(const ze of[-1,1]){ae(ze*(se-.02),.019,.05,he);const Ie=ze*(se-.02)*.63;ae(Ie,.011,.05,R-.042),ae(Ie,.011,R+.042,he);const[W,V]=H(m,$,K+Ie),pe=new Bo(.045,.01,6,16);pe.rotateY(Math.atan2(-m.cz,m.cx)).translate(W,Le+R,V),x0.push(pe),ae(ze*(se-.02)*.31,.009,.05,he);for(const Te of[-1,1]){const re=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ge,$e])=>{const[at,xe]=H(m,$,K+ze*Ge);return new N(at,Le+R+Te*$e,xe)});x0.push(new js(new Fs(re),14,.007,5,!1))}}ae(0,.01,.05,he);const ke=K+C*(se-.02),Se=K-C*(se-.055);nt(s.ironB,m,$-.041,$+.029,Se-.05,Se+.05,Le+R-.15,Le+R+.025);for(const ze of[.17,he-.405]){nt(s.ironB,m,$-.031,$+.031,ke-.049,ke+.049,Le+ze,Le+ze+.045);const[Ie,W]=H(m,$-.028,ke);x0.push(K0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Ie,Le+ze-.02,W,10))}for(const ze of[.05,he-.045])nt(s.ironB,m,$-.034,$+.034,K-se,K+se,Le+ze,Le+ze+.045)}const ee=m0,We=Le+2.25;for(const C of[-1,1]){const K=(we,oe,ae,ke,Se,ze,Ie)=>nt(we,m,oe,ae,C>0?ke:-Se,C>0?Se:-ke,ze,Ie);K(s.stucco,ee.a0,ee.a1+.3,ee.hw,ee.hw+.3,0,We),K(s.painted,ee.a0,ee.a1+.3,ee.hw-.04,ee.hw+.34,We,We+.07),K(s.painted,ee.a0+.3,ee.a1-.3,ee.path,ee.path+.1,Le,Le+.16);const se=H(m,C>0?ee.a0+.4:ee.a1-.4,C*ee.hw),ce=H(m,C>0?ee.a1-.4:ee.a0+.4,C*ee.hw);h.push({p:se,q:ce,n:[-m.cx*C,-m.cz*C],top:We+.05});for(let we=ee.a0+.6;we<ee.a1-.4;we+=.6){const[oe,ae]=H(m,we,C*(ee.path+ee.hw)/2+C*.05);l.push({x:oe,z:ae,nx:m.cx*C,nz:m.cz*C,width:ee.hw-ee.path-.12,lane:"garden",s:we})}}for(const C of[-1,1]){const K=(we,oe,ae,ke,Se,ze,Ie)=>nt(we,m,oe,ae,C>0?ke:-Se,C>0?Se:-ke,ze,Ie);K(s.stucco,x.a0,x.a1+.3,x.hw,x.hw+.3,3.4,6.14),K(s.painted,x.a0,x.a1+.32,x.hw-.025,x.hw+.32,6.14,6.22),K(s.stucco,x.a1+.1,x.a1+.3,x.hw+.3,ee.hw,0,6.14),K(s.painted,x.a1+.08,x.a1+.32,x.hw+.32,ee.hw,6.14,6.22),K(s.stucco,ee.a0,ee.a1+.3,ee.hw,ee.hw+.3,We+.07,6.14),K(s.painted,ee.a0,ee.a1+.3,ee.hw-.025,ee.hw+.32,6.14,6.22);const se=x.a1-(C>0?.98:1.38),ce=C>0?3.63:3.82;K(s.timberDark,se-.44,se+.44,x.hw-.055,x.hw,ce,5.25);for(let we=0;we<2;we++){const oe=se-.395+.405*we;K(s.shutterG,oe,oe+.385,x.hw-.071,x.hw-.055,ce+.04,5.21)}K(s.terra,se-.5,se+.5,x.hw-.2,x.hw,ce-.065,ce),s.painted.horizontal(Ht(m,se-.5,se+.5,C*x.hw,C*(x.hw-.2)),ce-.065,!1);for(let we=-4;we<=4;we++)K(s.ironB,se+we*.11-.009,se+we*.11+.009,x.hw-.168,x.hw-.15,ce,ce+.88);K(s.ironB,se-.46,se+.46,x.hw-.18,x.hw-.14,ce+.88,ce+.915);for(const we of[se-.46,se+.44])K(s.ironB,we,we+.02,x.hw-.14,x.hw,ce+.88,ce+.915)}{const se=(ce,we,oe,ae,ke,Se)=>nt(ce,m,27.85-ae,27.85+ae,-.52+we,-.52+oe,ke,Se);for(const ce of[-1,1]){const we=ce*.575;se(s.painted,Math.min(.99*ce,1.54*ce),Math.max(.99*ce,1.54*ce),.14,0,2.56);for(let oe=-3;oe<=3;oe++){const ae=we+oe*.135;se(s.ironB,ae-.013,ae+.013,.017,.04,2.3)}for(const oe of[.04,2.26])se(s.ironB,we-.415,we+.415,.021,oe,oe+.04);if(ce<0)for(let oe=0;oe<6;oe++){const ae=we-.405+oe*.135;nt(s.timber,m,27.85+.028,27.85+.075,-.52+ae,-.52+ae+.133,0,2.3)}}se(s.painted,-.16,.16,.14,0,2.3),se(s.painted,-.99,.99,.14,2.3,2.56),X(27.85,-.52,1.27,.575,2.56,.16),nt(s.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),nt(s.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Ze=Wn.find(C=>C.id==="6265201UF1366N_part2");if(Ze){const[C,K]=[...Ze.ring].sort((Te,re)=>ot(m,...Te)[0]-ot(m,...re)[0]).slice(0,2).sort((Te,re)=>ot(m,...Te)[1]-ot(m,...re)[1]),se=K[0]-C[0],ce=K[1]-C[1],we=Math.hypot(se,ce),oe=we/2,ae=Ut([(C[0]+K[0])/2,(C[1]+K[1])/2],[ce,-se]),ke=(Te,re,Ge,$e,at,xe,Pe)=>nt(Te,ae,re,Ge,$e,at,xe,Pe),Se=2.17,ze=1.08,Ie=4.22,W=5.7,V=6.06,pe=2.2;k.push(Wo(ae,0,oe,0,Ie,ze,Se,.32)),ke(s.stucco,.32,pe,-oe,oe,Se+ze,V),s.soffit.horizontal(Ht(ae,.32,pe,-ze,ze),Se+ze,!1),ke(s.painted,0,.32,-oe,oe,W,V),ke(s.painted,-.035,.32,-.083,.083,Ie,W),ke(s.painted,-.055,0,-oe,oe,W,W+.07),ke(s.painted,-.052,0,-oe,oe,Ie-.1,Ie),ke(s.ironB,-.065,0,-.054,.054,3.55,3.92),ke(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ke(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ke(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ke(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Te of[-.092,.092])ke(s.ironB,-.353,-.329,Te-.012,Te+.012,3.51,3.83);for(const Te of[-1,1]){const re=(Ge,$e,at,xe,Pe,De,Ee)=>ke(Ge,$e,at,Te>0?xe:-Pe,Te>0?Pe:-xe,De,Ee);re(s.stucco,.32,pe,ze,oe,0,Se+ze),re(s.painted,0,.32,oe-.16,oe,Ie,W),re(s.timberDark,.12,.32,.083,oe-.16,Ie,W);for(let Ge=0;Ge<3;Ge++){const $e=(oe-.3)/3,at=.12+Ge*$e;if(Ge===2){re(s.timberDark,.065,.12,at,at+$e-.035,Ie+.06,W-.065);for(let xe=0;xe<18;xe++){const Pe=Ie+.092+.074*xe;re(s.timber,.043,.065,at+.023,at+$e-.058,Pe,Pe+.042)}}else re(s.glass,.1,.12,at,at+$e-.035,Ie+.06,W-.065);Ge<2&&re(s.timberDark,.085,.1,at,at+$e-.035,Ie+.67,Ie+.703)}}for(const Te of[-1,1]){const re=Te<0?-oe+.16:.083,Ge=Te<0?-.083:oe-.16;ke(s.painted,-.075,.12,re,Ge,Ie,Ie+.045),s.painted.horizontal(Ht(ae,-.075,0,re,Ge),Ie,!1)}for(let Te=0;Te<16;Te++){const[re,Ge]=H(ae,-.589,(Te-7.5)*we/16),$e=new Bo(.074,.012,5,9,Math.PI);$e.rotateY(Math.atan2(-ae.cz,ae.cx)).translate(re,V-.081,Ge),rs.push($e)}Ms(s,{p:K,d:[-ae.cx,-ae.cz],n:[-ae.ax,-ae.az],len:we,H:V},1.7)}nt(s.painted,m,ee.a1-.032,ee.a1+.232,-1.7,ee.hw,We,We+.055),P(ee.a0,ee.a1+.3,-1.7,ee.hw),nt(s.painted,m,ee.a1,ee.a1+.2,-1.7,ee.hw,Le,We),h.push({p:H(m,x.a0+.2,x.hw),q:H(m,x.a1-.2,x.hw),n:[-m.cx,-m.cz],top:3.4}),h.push({p:H(m,x.a1-.2,-x.hw),q:H(m,x.a0+.2,-x.hw),n:[m.cx,m.cz],top:3.4});const ht=[],kt=[],jt=new ft,Zt=new ft,Bt=(C,K,se,ce)=>{const[we,oe]=H(m,C,K),ae=new N(-Math.sign(K)*m.cx,0,-Math.sign(K)*m.cz),ke=new Go().setFromUnitVectors(new N(0,1,0),ae),Se=K0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);ht.push(Se.applyQuaternion(ke).translate(we,Le+se,oe)),ht.push(new nn(ce,14,10).translate(we+.045*ae.x,Le+se,oe+.045*ae.z))};for(const{side:C,along:K,width:se,height:ce,bays:we}of xs){const oe=(V,pe,Te,re,Ge,$e,at)=>nt(V,m,pe,Te,C*Qe-Math.max(C*re,C*Ge),C*Qe-Math.min(C*re,C*Ge),Le+$e,Le+at),ae=K-se/2,ke=K+se/2,Se=6.55,ze=Jo/2,Ie=we[0]-ze,W=we[1]+ze;for(const[V,pe]of[[0,Ie],[we[0]+ze,ae-.1],[ke+.1,we[1]-ze],[W,Se-.44],[Se+.44,b]])oe(s.painted,V,pe,-Ls-.06,0,-Le,2.65);oe(jt,Ie,W,-.025,.016,-.04,eo),oe(s.painted,ae-.1,ke+.1,-.3,0,ce+.08,2.65),s.painted.horizontal(Ht(m,ae-.1,ke+.1,C*Qe,C*(Qe+.27)),Le+ce+.08,!1),oe(s.terra,ae-.1,ke+.1,-.26,-.025,0,eo);for(const V of we){const pe=V-ze,Te=V+ze,re=Ls,Ge=eo;oe(s.terra,pe,Te,-re-.04,-.025,0,Ge);const $e=new Eo;$e.moveTo(-ze,2.1),$e.quadraticCurveTo(0,2.32,ze,2.1),$e.lineTo(ze,2.65),$e.lineTo(-ze,2.65),$e.closePath();const at=new Vo($e,{depth:re+.05,bevelEnabled:!1,curveSegments:18}),[xe,Pe]=H(m,V,C*Qe+Math.min(C,0)*(re+.05));at.applyMatrix4(new M0().makeBasis(new N(m.ax,0,m.az),new N(0,1,0),new N(m.cx,0,m.cz)).setPosition(xe,Le,Pe));const De=new mt(at,e.painted);De.castShadow=De.receiveShadow=!0,o.add(De);const Ee=C>0&&V===we[1],Ne=Ee?s.timberDark:s.timber,Ye=(je,He,Je,Re,Ke,Ve,lt)=>oe(je,V+He,V+Je,Re-re,Ke-re,Ge+Ve,Ge+lt);Ye(s.timberDark,-ze,ze,-.07,-.015,0,2.14),Ye(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const je of[-1,1])Ye(s.timberDark,je*.438-.023,je*.438+.023,-.016,.036,0,2.045),Ye(Ne,je*.373-.036,je*.373+.036,.007,.026,.02,1.98);for(const je of[.02,.82,1.9])Ye(Ne,-.34,.34,.007,.026,je,je+.08);for(let je=0;je<6;je++){const He=-.33+je*.11,Je=Ne.seed;for(const[Re,Ke]of[[.1,.82],[.9,1.9]])Ee&&(Ne.seed=-(Ke-Re)),Ye(Ne,He,He+.106,.008,.017,Re,Ke);Ne.seed=Je}Ye(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const je of[-.11,0,.11]){const[He,Je]=H(m,V+je,C*(Qe+re-.034));kt.push(new L0(.011,.011,.36,10).translate(He,Le+Ge+1.36,Je));for(const lt of[1.19,1.53]){const[Ct,Et]=H(m,V+je,C*(Qe+re-.023));x0.push(new nn(.017,10,6).translate(Ct,Le+Ge+lt,Et))}const[Re,Ke]=H(m,V,C*(Qe+re-.051)),Ve=new Go().setFromUnitVectors(new N(0,1,0),new N(m.ax,0,m.az));kt.push(new L0(.01,.01,.36,10).applyQuaternion(Ve).translate(Re,Le+Ge+1.36+je,Ke))}if(Bt(V-.32,C*(Qe+re-.025),Ge+.86,.03),Ee)oe(s.terra,V-.307,V+.307,-.82,-.203,Ge,Ge+.004);else{oe(s.painted,V-.37,V+.37,-.82,-.14,Ge,Ge+.004);const je=(He,Je)=>{const Re=C*(Qe+Je);Zt.horizontal(Ht(m,He-.035,He+.035,Re-.035,Re+.035),Le+Ge+.006,!0,(Ke,Ve)=>{const[lt,Ct]=ot(m,Ke,Ve);return[.5-C*(lt-He)/.07,.5+C*(Ct-Re)/.07]})};for(let He=0;He<10;He++)je(V+(He-4.5)*.073,.18);for(const He of[-1,1])for(let Je=1;Je<=8;Je++)je(V+He*.3285,.18+Je*.073)}oe(s.coir,V-.29,V+.29,-.81,-.22,Ge+.004,Ge+.019),oe(s.painted,pe,pe+.022,-.46,-.38,1.16,1.25)}oe(s.timberDark,ae-.1,ke+.1,-.25,-.19,eo,ce+.08);for(const V of[ae-.1,ke])oe(s.timberDark,V,V+.1,-.19,-.135,eo,ce),oe(s.timber,V+.016,V+.084,-.135,-.128,eo,ce);oe(s.timberDark,ae-.1,ke+.1,-.19,-.135,ce,ce+.08),oe(s.timber,ae-.084,ke+.084,-.135,-.128,ce,ce+.064);for(const V of[ae,K]){const pe=V+se/2;oe(s.timberDark,V+.004,pe-.004,-.19,-.16,eo+.004,ce);for(const[Te,re]of[[.12,.79],[.9,ce-.1]]){const Ge=(at,xe)=>{const Pe=V+.06+at,De=pe-.06-at,Ee=Te+at,Ne=re-at,Ye=(He,Je)=>{const[Re,Ke]=H(m,He,C*(Qe+xe));return[Re,Le+Je,Ke]},je=[Ye(Pe,Ee),Ye(De,Ee),Ye(De,Ne),Ye(Pe,Ne)];return C===1?je.reverse():je};let $e=Ge(0,.16);for(const[at,xe]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Pe=Ge(at,xe);for(let De=0;De<4;++De){const Ee=(De+1)%4;(at===.028||at===.037?s.timber:s.timberDark).quad($e[De],$e[Ee],Pe[Ee],Pe[De])}$e=Pe}s.timber.quad($e[0],$e[1],$e[2],$e[3],V,Te)}}for(const V of[-.042,.042])for(const pe of[.24,.85,1.81]){const[Te,re]=H(m,K+V,C*(Qe+.154));ht.push(K0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Te,Le+pe-.03,re,10))}Bt(K+C*(se/2-.042),C*(Qe+.16),.85,.021),oe(s.painted,Se-.44,Se+.44,-.3,0,0,.97),oe(s.painted,Se-.44,Se+.44,-.3,0,2.08,2.65),s.painted.horizontal(Ht(m,Se-.44,Se+.44,C*Qe,C*(Qe+.17)),Le+2.08,!1),oe(s.terra,Se-.46,Se+.46,-.25,.065,.96,1),s.terra.horizontal(Ht(m,Se-.46,Se+.46,C*Qe,C*(Qe-.065)),Le+.96,!1),oe(s.timberDark,Se-.44,Se+.44,-.25,-.17,1,2.08),F0(s,oe,Se-.44,Se,1,2.08,-.16,s.timberDark),F0(s,oe,Se,Se+.44,1,2.08,-.16,s.timberDark),oe(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const V of[5.575,5.876])oe(s.painted,V,V+.029,0,.019,.17,.45);for(const V of[.17,.422])oe(s.painted,5.604,5.876,0,.019,V,V+.028);for(let V=0;V<10;V++){const pe=.198+.0224*V;oe(s.painted,5.604,5.876,.004,.014,pe,pe+.019)}}const qt=new mt(Ko(kt),e.ironGreen);qt.name="elena-door-grilles",qt.castShadow=qt.receiveShadow=!0,o.add(qt);const Lt=new mt(Ko(ht),e.brass);Lt.name="elena-brass-knobs",o.add(Lt);const $t=b0.signs[0],[f0,i0]=H(m,Math.min($t.along,v-$t.width/2-.05),Qe);i.push({x:f0,z:i0,y:Le+$t.up,nx:-m.cx,nz:-m.cz,text:$t.text.join(" "),w:$t.width});const Rt=b0.hatch;nt(s.painted,m,Rt.along-Rt.width/2,Rt.along+Rt.width/2,Qe-.025,Qe,Rt.up-Rt.height/2,Rt.up+Rt.height/2);const Ue=new ft;Yn(s,m,b0.lantern.along,go,Ue);const[Mt,Tt]=H(m,b0.lantern.along,0),v0=new mt(K0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Mt,go-.386,Tt,16),e.ceramicWhite);v0.name="elena-unlit-globe",o.add(v0);{const C=H(m,-.3,Qe+.3),K=H(m,-.3,-Qe-.3),se=K[0]-C[0],ce=K[1]-C[1],we=Math.hypot(se,ce),oe=[se/we,ce/we];Ms(s,{p:C,d:oe,n:[oe[1],-oe[0]],len:we,H:w})}{const C=y0.gateway,K=C.opening[1],se=C.thickness/2,ce=new Eo;ce.moveTo(-K-.16,0),ce.lineTo(-K,0),ce.lineTo(-K,C.archSpring),ce.absellipse(0,C.archSpring,K,C.archCrown-C.archSpring,Math.PI,0,!0,0),ce.lineTo(K,0),ce.lineTo(K+.16,0),ce.lineTo(K+.16,C.top-.13),ce.quadraticCurveTo(0,C.top+.13,-K-.16,C.top-.13);const we=new Vo(ce,{depth:C.thickness,bevelEnabled:!1,curveSegments:24});we.rotateY(Math.atan2(d0.ax,d0.az));const[oe,ae]=H(d0,-se,0);we.translate(oe,0,ae),k.push(we);const ke=new Eo,Se=C.top-.13;ke.moveTo(-.98,Se-.02),ke.quadraticCurveTo(0,Se+.27,.98,Se-.02),ke.lineTo(.98,Se+.065),ke.quadraticCurveTo(0,Se+.355,-.98,Se+.065);const ze=new Vo(ke,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Ie,W]=H(d0,-.21,0);ze.rotateY(Math.atan2(d0.ax,d0.az)).translate(Ie,0,W),k.push(ze);for(const[xe,Pe,De]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Ee=De/2;nt(s.ironB,d0,xe-Ee,xe+Ee,Pe-Ee,Pe+Ee,0,.004),nt(s.rubber,d0,xe-Ee+.011,xe+Ee-.011,Pe-Ee+.011,Pe+Ee-.011,.004,.007),nt(s.ironB,d0,xe-.016,xe+.016,Pe-.04,Pe+.04,.007,.009)}for(const xe of C.points){const Pe=ot(d0,xe[0],xe[1])[1],De=Math.sign(Pe),Ee=(Ve,lt,Ct,Et,e0,tt,yt)=>nt(Ve,d0,lt,Ct,Math.min(Et*De,e0*De),Math.max(Et*De,e0*De),tt,yt);Ee(s.stucco,-se,se,K+.15,Math.abs(Pe),0,C.height),Ee(s.painted,-se-.025,se+.025,K+.14,Math.abs(Pe),1.99,2.06);for(let Ve=0;Ve<=8;Ve++){const lt=-.9+.091*Ve,Ct=Ve===0||Ve===8?.018:.009;Ee(s.ironG,lt-Ct,lt+Ct,K-.044,K-.016,.045,1.99)}for(const Ve of[.045,.26,1.01,1.78,1.96])Ee(s.ironG,-.92,-.15,K-.05,K,Ve,Ve+.032);for(const Ve of[.23,1.54])Ee(s.ironB,-.22,-.1,K-.06,K+.04,Ve,Ve+.07);const Ne=De>0?1.36:1.15;Ee(s.painted,.13,8.75,Ne,Ne+.18,0,De>0?2.78:1.88),Ee(s.painted,.13,8.75,Ne-.025,Ne+.205,1.87,1.94);const Ye=De>0?2.55:1.02,je=De>0?1.62:1.07;Ee(s.timberDark,Ye,Ye+je,Ne-.03,Ne,.62,2.02);for(let Ve=0;Ve<28;Ve++)Ee(s.timber,Ye,Ye+je,Ne-.045,Ne-.03,.63+Ve*.049,.67+Ve*.049);Ee(s.painted,Ye-.065,Ye+je+.065,Ne-.22,Ne,.51,.6),Ee(s.terra,Ye-.08,Ye+je+.08,Ne-.24,Ne,.6,.635);for(let Ve=0;Ve<=12;Ve++){const lt=Ye+je*Ve/12;Ee(s.ironG,lt-.011,lt+.011,Ne-.212,Ne-.19,.63,2.07)}for(const Ve of[.7,1.46,2.04]){Ee(s.ironG,Ye,Ye+je,Ne-.22,Ne-.18,Ve,Ve+.028);for(const lt of[Ye,Ye+je])Ee(s.ironG,lt-.012,lt+.012,Ne-.2,Ne,Ve,Ve+.028)}for(const Ve of[1.3,2.2,4.7,5.6,6.5,7.4])Ee(s.painted,Ve-.4,Ve+.4,.79,Ne,0,.31),Ee(s.coir,Ve-.36,Ve+.36,.84,Ne-.05,.31,.32);const[He,Je]=H(d0,.16,De*1.01),[Re,Ke]=H(d0,.16,De*2.38);h.push({p:[He,Je],q:[Re,Ke],n:[-d0.ax,-d0.az],top:2.42,base:1.65})}const V=hn.walls.find(xe=>xe.id==="elena-north-corner-patio-wall");for(let xe=0;xe<2;xe++){const Pe=V.points[xe],De=V.points[xe+1],Ee=Math.hypot(De[0]-Pe[0],De[1]-Pe[1]),Ne=[(De[0]-Pe[0])/Ee,(De[1]-Pe[1])/Ee],Ye=[Ne[1],-Ne[0]],je={p:Pe,d:Ne,n:Ye,H:V.height},He=no(je);He(s.stucco,xe===1?.012:-.12,Ee,-V.thickness,0,0,V.height),He(s.painted,-.14,Ee+.14,-V.thickness-.03,.04,V.height,V.height+.065);const Je=(Re,Ke=0)=>[Pe[0]+Re*Ne[0]+Ke*Ye[0],Pe[1]+Re*Ne[1]+Ke*Ye[1]];if(xe)l2(s,je,o,e,n,an.lamp.out+V.thickness/2);else{const{centre:Re,y:Ke,tileW:Ve,words:lt,gap:Ct}=an.sign,[Et,e0]=Je(Re-.04);i.push({x:Et,z:e0,y:Ke,nx:Ye[0],nz:Ye[1],text:lt.join(" "),w:lt.join("").length*Ve+2*Ct});const tt=V.doors[0],yt=Math.hypot(tt.at[0]-Pe[0],tt.at[1]-Pe[1]);for(let _t=0;_t<10;_t++){const Qt=yt+tt.width*(_t/10-.5);He(s.timberDark,Qt,Qt+tt.width/10-.003,0,.046,0,tt.height)}He(s.ironB,yt-.07,yt-.035,.04,.1,1.07,1.14)}for(const Re of an.climbers.filter(Ke=>Ke.segment===xe))h.push({p:Je(Re.from),q:Je(Re.to),n:Ye,top:Re.base+Re.height-.17,base:Re.base,stemAt:xe===0?.36:void 0})}const pe=a0.doorWidth/2;nt(s.painted,c,-2.5/2,a0.wallWidth/2,-.09,.09,0,a0.wallHeight+a0.rise);for(const xe of a0.steps){nt(s.painted,c,-xe.width/2,xe.width/2,xe.front,xe.back,0,xe.top-.02),nt(s.painted,c,-xe.width/2+.001,xe.width/2-.001,xe.front+.002,xe.back-.001,xe.top-.02,xe.top-.003);for(let Pe=0;Pe<6;Pe++){const De=xe.width*(Pe/6-.5);nt(s.terra,c,De,De+xe.width/6-.004,xe.front,xe.back-.004,xe.top-.02,xe.top)}}{const{height:xe,ring:Pe}=a0.bed,[De,Ee]=a0.steps,[Ne,Ye]=ot(c,Pe[0][0],Pe[0][1]),[je,He]=ot(c,...H(zt,0,.92)),Je=Ee.width/2,Re=De.width/2+.14,Ke=-.18/2,Ve=(tt,yt)=>H(c,tt,yt),lt=[Ve(Je,Ke),Ve(Je,Ee.back),Ve(Je,De.back),Ve(Re-.003,De.back),Ve(Re-.003,He-.003),Ve(je,He-.003),Ve(je,Ke)],Ct=(tt,yt,_t)=>s.painted.quad([yt[0],_t,yt[1]],[tt[0],_t,tt[1]],[tt[0],xe,tt[1]],[yt[0],xe,yt[1]]);Ct(lt[1],lt[2],Ee.top-.02);for(let tt=2;tt<lt.length-1;tt++)Ct(lt[tt],lt[tt+1],tt===2?De.top-.02:-.012);const Et=xe-.06,e0=[Ve(Re+.035,Ye+.105),Ve(Re+.035,De.back+.035),Ve(Ne+.014,De.back+.035),Ve(Ne+.014,Ke-.11),Ve(je-.06,Ke-.11),Ve(je-.06,Ye+.105)];s.painted.horizontal(lt,xe,!0,void 0,[e0]);for(let tt=0;tt<e0.length;tt++)Ct(e0[tt],e0[(tt+1)%e0.length],Et);s.coir.horizontal(e0,Et)}{const{ring:xe,height:Pe}=a0.eastPlanter,[,,[De],[,Ee],[Ne]]=xe.map(([tt,yt])=>ot(c,tt,yt)),[Ye,je,He]=a0.steps,Je=-je.width/2,Re=-.18/2,Ke=(tt,yt)=>H(c,tt,yt),Ve=Ne+.12,lt=[Ke(Je,Re),Ke(Je,He.front),Ke(Je,je.back-.004),Ke(Je,Ye.back),Ke(-Ye.width/2,Ye.back),Ke(De,Ye.back),Ke(De,Ee+.03),Ke(De-.009,Ee+.009),Ke(De-.03,Ee),Ke(Ve,Ee),Ke(Ve,-1.119),Ke(Ne-.018,-1.119),Ke(Ne-.018,Re),Ke(-2.5/2,Re)],Ct=(tt,yt,_t)=>{for(let Qt=0;Qt<_t;Qt++){const[c0,g0]=tt[Qt],[Xt,M]=tt[(Qt+1)%tt.length],S=yt[Qt]??-.012;S>=Pe||s.painted.quad([c0,S,g0],[Xt,S,M],[Xt,Pe,M],[c0,Pe,g0])}};Ct(lt,[He.top,je.top-.02,je.top,Ye.top-.02],lt.length-1);const Et=[Ke(Ne+.1,Ee+.12),Ke(De,Ee+.12),Ke(De,Re-.09),Ke(Ne+.1,Re-.09)];s.painted.horizontal(lt,Pe,!0,void 0,[Et]);const e0=Pe-.065;Ct(Et,Et.map(()=>e0),Et.length),s.coir.horizontal(Et,e0)}{const xe=a0.rise,Pe=xe+a0.doorHeight,De=pe-.054,Ee=De-.077,Ne=s.timberDark,Ye=Ne.seed,je=(tt,yt,_t)=>{const[Qt,c0]=H(c,tt,yt);return[Qt,_t,c0]},He=[[xe+.009,xe+.124],[xe+.67,xe+.819],[Pe-.168,Pe-.079]];nt(Ne,c,-pe,pe,-.098,-.086,xe,Pe);for(const[tt,yt]of[[He[0][1],He[1][0]],[He[1][1],He[2][0]]]){const _t=yt-tt,Qt=Le+eo+.1;Ne.seed=-_t;for(let c0=0;c0<4;c0++){const g0=Ee*(c0*.5-1),Xt=g0+Ee*.5,M=(q,I)=>[c0%2?.106-q:q,Qt+(c0<2?I:_t-I)],S=(q,I,T,j,G,F)=>Ne.quadUV(je(q,I,tt),je(q,I,yt),je(j,G,yt),je(j,G,tt),M(T,0),M(T,_t),M(F,_t),M(F,0));S(g0,-.098,0,g0+.005,-.108,.003),S(g0+.005,-.108,.003,Xt-.005,-.108,.103),S(Xt-.005,-.108,.103,Xt,-.098,.106)}}Ne.seed=Ye;for(const tt of[-1,1]){const yt=(_t,Qt,c0,g0)=>nt(Ne,c,tt>0?_t:-Qt,tt>0?Qt:-_t,c0,-.097,xe,g0);yt(Ee,De,-.13,Pe-.079),yt(De+.009,pe,-.125,Pe-.046),yt(De+.017,De+.032,-.142,Pe-.061)}nt(Ne,c,-pe,pe,-.125,-.097,Pe-.046,Pe),nt(Ne,c,-De-.032,De+.032,-.142,-.097,Pe-.061,Pe-.046),Ne.horizontal(Ht(c,-De-.032,De+.032,-.142,-.098),Pe-.061,!1);for(const[tt,yt]of He){const _t=(Qt,c0,g0,Xt)=>Ne.quadUV(je(-Ee,c0,Qt),je(-Ee,Xt,g0),je(Ee,Xt,g0),je(Ee,c0,Qt),[Qt,0],[g0,0],[g0,2*Ee],[Qt,2*Ee]);_t(tt,-.098,tt,-.124),_t(tt,-.124,tt+.007,-.13),_t(tt+.007,-.13,yt-.007,-.13),_t(yt-.007,-.13,yt,-.124),_t(yt,-.124,yt,-.098)}const Je=-De+.041,Re=xe+.81;nt(s.ironB,c,Je-.017,Je+.017,-.141,-.128,Re-.126,Re+.058),nt(s.ironB,c,Je-.009,Je+.009,-.18,-.139,Re-.009,Re+.009),nt(s.ironB,c,Je-.012,Je+.079,-.184,-.17,Re-.009,Re+.009);const[Ke,Ve]=H(c,Je+.049,-.129),lt=new N(-c.cx,0,-c.cz),Ct=new Go().setFromUnitVectors(new N(0,1,0),lt),Et=K0([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);x0.push(Et.applyQuaternion(Ct).translate(Ke,Re-.091,Ve));for(const tt of[-pe-a0.frame.width,pe])nt(s.painted,c,tt,tt+a0.frame.width,-.15,.1,0,2.36);nt(s.painted,c,-pe,pe,-.15,.1,Pe,2.36),s.painted.horizontal(Ht(c,-pe,pe,-.15,-.125),Pe,!1);const e0=(tt,yt,_t,Qt,c0)=>{const g0=M=>{const S=tt*(M/8-1),q=.0275*(1+Math.cos(Math.PI*S/tt)),I=(T,j)=>{const[G,F]=H(c,S,T);return[G,j+q,F]};return[I(yt-.06,Qt),I(-yt,Qt),I(-yt,_t),I(yt-.06,_t)]};let Xt=g0(0);s.painted.quad(Xt[0],Xt[1],Xt[2],Xt[3]);for(let M=1;M<=16;M++){const S=g0(M);for(let q=c0?0:1;q<4;q++){const I=(q+1)%4;s.painted.quad(Xt[q],S[q],S[I],Xt[I])}Xt=S}s.painted.quad(Xt[3],Xt[2],Xt[1],Xt[0])};e0(a0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),e0(a0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Te=hn.walls.find(xe=>xe.id==="cervantes-north-garden-wall-west"),[re,Ge]=Te.points,$e=Ut(Ge,[re[0]-Ge[0],re[1]-Ge[1]]),at=Math.hypot(re[0]-Ge[0],re[1]-Ge[1]);nt(s.painted,$e,0,at,-.11,.11,0,Te.height+bt),nt(s.painted,$e,0,at,-.14,.14,Te.height+bt,Te.height+bt+.065);for(const xe of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:H($e,xe,-.13),q:H($e,xe+2.12,-.13),n:[-$e.cx,-$e.cz],top:2.75,base:1.25});for(const xe of[-.535,-.175])nt(s.ironB,zt,-1.015,-.665,xe-.175,xe+.175,0,.004),nt(t,zt,-1.004,-.676,xe-.164,xe+.164,.004,.006);D0.forEach((xe,Pe)=>{const De=bt*(Pe+1)/D0.length,[Ee,Ne,Ye,je]=Ht(zt,xe,D0[Pe+1]??z0,.02,.78),He=(Je,Re,Ke=0)=>s.painted.quad([Je[0],Ke,Je[1]],[Re[0],Ke,Re[1]],[Re[0],De,Re[1]],[Je[0],De,Je[1]],0,Ke);He(Ne,Ee),He(je,Ye),He(Ee,je,bt*Pe/D0.length),Pe===D0.length-1&&He(Ye,Ne),nt(t,zt,xe-.016,xe+.095,.01,.78,De-.043,De+.004)})}Oc(s,e,o,i,h);const wt=r0,Jt=6.05;nt(s.stucco,wt,H0,T0,-Nt-.3,-Nt,0,Jt),nt(s.stucco,wt,H0,T0,Nt,Nt+.3,0,Jt),nt(s.painted,wt,H0,T0,-Nt,Nt,X0,X0+.25),nt(s.stucco,wt,H0,T0,-Nt-.3,Nt+.3,Jt-.2,Jt),s.soffit.horizontal(Ht(wt,H0,T0,-Nt,Nt),X0,!1),k.push(Wo(wt,H0-.3,Nt+.3,0,Jt,Nt-.1,bt+1.48,.3)),k.push(Wo(wt,T0-.3,Nt+.3,0,Jt,1.1,bt+1.73,.3));{const[C,K]=H(wt,3.4,0);Yn(s,wt,3.4,X0),r.push({x:C,y:X0-.39,z:K}),n.push({x:C,y:X0-.39,z:K,hanging:!0});const se=H(wt,H0-.3,-Nt-.3),ce=H(wt,H0-.3,Nt+.3),we=ce[0]-se[0],oe=ce[1]-se[1],ae=Math.hypot(we,oe),ke=[we/ae,oe/ae];Ms(s,{p:se,d:ke,n:[-wt.ax,-wt.az],len:ae,H:Jt});const Se=H(wt,1.68,Nt-.01);i.push({x:Se[0],y:bt+1.74,z:Se[1],nx:-wt.cx,nz:-wt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ze of[-1,1]){const Ie=(W,V,pe,Te,re,Ge,$e)=>nt(W,wt,V,pe,ze*Nt-Math.max(ze*Te,ze*re),ze*Nt-Math.min(ze*Te,ze*re),bt+Ge,bt+$e);Ie(s.painted,H0,7.1,0,.045,0,.14),Ie(s.timberDark,2.24,3.96,0,.084,0,2.3),Ie(s.painted,2.18,4.02,0,.26,0,.095),Ie(s.terra,2.23,3.97,.08,.24,.095,.11);for(const W of[2.33,3.11]){Ie(s.timber,W,W+.76,.084,.11,.11,2.22);for(const[V,pe]of[[.2,.86],[.97,2.13]])Ie(s.timberDark,W+.08,W+.68,.11,.132,V,pe),Ie(s.timber,W+.11,W+.65,.132,.145,V+.035,pe-.035)}for(const W of[3.02,3.16])Ie(s.ironB,W,W+.034,.11,.19,.92,.98);Ie(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let W=0;W<18;W++)Ie(s.timber,5.16,5.88,.035,.056,1.04+.055*W,1.08+.055*W);Ie(s.terra,5.08,5.96,0,.13,.96,1)}}{const C=O0.find(W=>W.id==="miguel-inner"),K=C.pts[C.pts.length-2],se=C.pts[C.pts.length-1],ce=Ut(K,[se[0]-K[0],se[1]-K[1]]),we=Math.hypot(se[0]-K[0],se[1]-K[1]);k.push(Wo(ce,we-.6,2.6,0,3.6,.85,bt+2,.35));for(const W of[-1,1]){const V=(re,Ge,$e,at,xe,Pe,De)=>nt(re,t0,Ge,$e,W>0?at:-xe,W>0?xe:-at,bt+Pe,bt+De);V(s.painted,-.36,W0-.94,1.27,1.55,0,3.4),V(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const re of[1.14,1.85]){for(const[Ge,$e]of[[.12,.84],[.95,2.15]])V(s.timber,re,re+.65,1.18,1.2,Ge,$e);V(s.ironB,re+.53,re+.58,1.13,1.19,.89,.95)}V(s.painted,1.03,2.63,1.03,1.265,0,.08);const pe=H(t0,W0-1,W*.54),Te=H(t0,W0-1,W*1.7);h.push({p:pe,q:Te,n:[-t0.ax,-t0.az],top:3.28,base:2.48})}s.soffit.horizontal(Ht(t0,-.35,W0,-1.27,1.27),X0,!1),nt(s.painted,t0,-.35,W0,-1.4,1.4,X0,X0+.24);for(const W of[2.55,7.35])Yn(s,t0,W,X0);for(const W of[-1,1]){const V=1.27*W,pe=Math.min(V,V-W*.05),Te=Math.max(V,V-W*.05);nt(s.timberDark,t0,6.35,7.26,pe,Te,bt,bt+2.14);for(let re=0;re<3;re++)nt(s.timber,t0,6.43,7.18,pe-.02,Te+.02,bt+.16+re*.63,bt+.71+re*.63)}k.push(Wo(t0,W0-1.18,1.55,0,4,1.05,bt+1.68,.24));const oe=H(ce,we-.6,2.6),ae=H(ce,we-.6,-2.6),ke=ae[0]-oe[0],Se=ae[1]-oe[1],ze=Math.hypot(ke,Se),Ie=[ke/ze,Se/ze];Ms(s,{p:oe,d:Ie,n:[Ie[1],-Ie[0]],len:ze,H:3.6})}const p0=(C,K)=>{const[se,ce]=ot(zt,C,K);return se>-.95&&se<4.3&&ce<0},n0=(C,K)=>Ka(p,C,K),ut=(C,K)=>G0(E0[1],C,K,.35)||G0(E0[2],C,K,.35)||G0(E0[3],C,K,.35)||G0(E0[0],C,K,.1);for(const C of O0){let K=0;for(let se=0;se+1<C.pts.length;se++){const ce=C.pts[se],we=C.pts[se+1],oe=Math.hypot(we[0]-ce[0],we[1]-ce[1]),ae=[(we[0]-ce[0])/oe,(we[1]-ce[1])/oe];for(const ke of[-1,1]){const Se=[-ae[1]*ke,ae[0]*ke],ze=.3;let Ie=null,W=null;const V=Te=>{if(Ie===null)return;const re=Ie,Ge=Te,$e=ce[0]+ae[0]*((re+Ge)/2)+Se[0]*(C.hw+.06),at=ce[1]+ae[1]*((re+Ge)/2)+Se[1]*(C.hw+.06),xe=k1($e,at);if(C.id==="cervantes"&&ke>0&&(se===2||se===1&&re>oe-1.3)){Ie=null;return}if(C.id==="cervantes"&&se===1&&ke<0&&Math.abs(Ge-12.6)<.01&&re<11.28){const Pe=(Ve,lt,Ct)=>[ce[0]+ae[0]*Ve+Se[0]*lt,Ct,ce[1]+ae[1]*Ve+Se[1]*lt],De=[[re,.75,.87,xe+.2],[11.28,.75,.87,xe+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ve,lt,Ct,Et])=>[Pe(Ve,lt,0),Pe(Ve,Ct,0),Pe(Ve,lt,Et),Pe(Ve,Ct,Et)]),[Ee,Ne,Ye,je]=De[0];s.painted.quad(Ne,Ee,Ye,je);for(let Ve=1;Ve<De.length;Ve++){const[lt,Ct,Et,e0]=De[Ve-1],[tt,yt,_t,Qt]=De[Ve];s.painted.quad(lt,tt,_t,Et),s.painted.quad(yt,Ct,e0,Qt),s.painted.quad(e0,Et,_t,Qt)}const[He,Je,Re,Ke]=De[De.length-1];s.painted.quad(He,Je,Ke,Re),Ie=null;return}if(C.id==="cervantes"&&se===2){const Pe=(Ee,Ne,Ye)=>[ce[0]+ae[0]*Ee+Se[0]*Ne,Ye,ce[1]+ae[1]*Ee+Se[1]*Ne],De=[re,...re<z0&&Ge>z0?[z0]:[],Ge];for(let Ee=1;Ee<De.length;Ee++){const Ne=De[Ee-1],Ye=De[Ee],je=.18+bt*Math.min(1,Ne/z0),He=.18+bt*Math.min(1,Ye/z0),Je=ke>0?.75:.87,Re=1.62-Je;s.painted.quad(Pe(Ne,Je,je),Pe(Ne,Re,je),Pe(Ye,Re,He),Pe(Ye,Je,He)),s.painted.quad(Pe(Ne,Je,0),Pe(Ne,Je,je),Pe(Ye,Je,He),Pe(Ye,Je,0)),s.painted.quad(Pe(Ye,Re,0),Pe(Ye,Re,He),Pe(Ne,Re,je),Pe(Ne,Re,0))}Ie=null;return}s.painted.obox($e,at,ae[0],ae[1],Ge-re,.12,0,xe+.2),Ie=null},pe=Te=>{if(W===null)return;const re=W,Ge=Te;if(Ge-re>.5){const $e=C.front+.13,at=ce[0]+ae[0]*((re+Ge)/2)+Se[0]*$e,xe=ce[1]+ae[1]*((re+Ge)/2)+Se[1]*$e,Pe=se===2&&ke<0&&Math.abs(re-4.2)<.01&&Ge===oe,De=C.id==="cervantes"&&(Pe||Zn(at,xe))?zo([s.stucco.idx,s.painted.idx]):void 0,Ee=1.85;s.stucco.obox(at,xe,ae[0],ae[1],Ge-re,.26,-.02,Ee),s.painted.obox(at,xe,ae[0],ae[1],Ge-re+.02,.32,Ee,Ee+.06),s.painted.obox(at,xe,ae[0],ae[1],Ge-re,.2,Ee+.06,Ee+.12),De==null||De();const Ne=[ce[0]+ae[0]*re+Se[0]*C.front,ce[1]+ae[1]*re+Se[1]*C.front],Ye=[ce[0]+ae[0]*Ge+Se[0]*C.front,ce[1]+ae[1]*Ge+Se[1]*C.front];h.push({p:Ne,q:Ye,n:[-Se[0],-Se[1]],top:Ee+.1})}W=null};for(let Te=0;Te<oe;Te+=ze){const re=Te+ze/2,Ge=ce[0]+ae[0]*re+Se[0]*(C.hw+.06),$e=ce[1]+ae[1]*re+Se[1]*(C.hw+.06);let at=!n0(Ge,$e)&&!ut(Ge,$e);for(const Et of O0)Et!==C&&Ro(Et,Ge,$e).d<Et.hw+.1&&(at=!1);for(const Et of E0)G0(Et,Ge,$e,.05)&&(at=!1);Ge>pt.x0&&Ge<pt.x1&&$e>pt.z0&&$e<pt.z1&&(at=!1);const xe=C.id==="pool-link"||C.id==="elena-north"&&re<y1+8.8,Pe=C.id==="cervantes"&&ke>0&&Math.abs(ot(c,Ge,$e)[0])<.72,De=C===S1||C===Ma&&(se>0||re>29.6||re<(ke>0?18.6:10)),Ee=C.id==="cervantes"&&ke<0&&p0(Ge,$e);(Pe||xe||De||Ee)&&(at=!1);const Ne=C.id==="cervantes"&&Zn(Ge,$e);at&&!Ne&&Ie===null&&(Ie=Te),(!at||Ne)&&V(Te);const Ye=ce[0]+ae[0]*re+Se[0]*(C.front+.15),je=ce[1]+ae[1]*re+Se[1]*(C.front+.15);let He=!n0(Ye,je)&&!ut(Ye,je)&&!ha(Ye,je,.3);for(const Et of O0)Et!==C&&Ro(Et,Ye,je).d<Et.front+.05&&(He=!1);Math.hypot(Ye+145.08,je-52.69)<3.3&&(He=!1),(De||Ee||xe||C.id==="elena-north"&&ke>0&&re>33||C.id==="cervantes"&&ke>0&&K+re>12.5)&&(He=!1),He&&W===null&&(W=Te),He||pe(Te);const Je=(C.hw+.15+C.front)/2,Re=ce[0]+ae[0]*re+Se[0]*Je,Ke=ce[1]+ae[1]*re+Se[1]*Je,[Ve,lt]=ot(zt,Re,Ke);!(Ve>-.8&&Ve<4.2&&lt<-.7&&lt>-3)&&at&&!n0(Re,Ke)&&!ha(Re,Ke,.1)&&Math.round(re/ze)%2===0&&l.push({x:Re,z:Ke,nx:Se[0],nz:Se[1],width:C.front-C.hw-.2,lane:C.id,s:K+re})}V(oe),pe(oe)}K+=oe}}s.painted.obox((pt.x0+pt.x1)/2,pt.z1+.1,1,0,pt.x1-pt.x0,.2,0,.5),Yc(s),Dc(s),Cc(o,e);const vt=(C,K,se=!0,ce="")=>{if(!C.vertexCount)return;const we=new mt(C.build(),K);we.castShadow=se,we.receiveShadow=!0,we.name=ce,o.add(we)};vt(jt,xt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),vt(Ue,xt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:J0},surface:`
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
  vec2 centre = axis*(${b0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),vt(a,q1(),!0,"eva-whitewash"),vt(s.stucco,e.stucco,!0,"stucco"),vt(s.painted,e.painted,!0,"painted"),vt(s.glass,e.glass,!1,"glass"),vt(s.timber,e.timber,!0,"timber"),vt(s.timberDark,e.timberDark,!0,"timberDark"),vt(s.ironG,e.ironGreen,!0,"ironG"),vt(s.ironB,e.ironBlack,!0,"ironB"),vt(s.terra,e.terracotta,!0,"terra"),vt(s.eaveClay,e.pot,!0,"eave-course"),vt(s.roof,e.roof,!0,"roof"),vt(s.soffit,e.painted,!1,"soffit"),vt(s.lantern,e.lanternPane,!1,"lantern"),vt(s.pane,e.lanternPane,!1,"lantern-panes");{const C=new nn(.032,12,8);for(const K of r){const se=new mt(C,e.bulb);se.position.set(K.x,K.y,K.z),se.scale.set(1,1.35,1),o.add(se)}}if(x0.length){const C=new mt(Ko(x0),e.ironBlack);C.castShadow=!0,C.receiveShadow=!0,C.name="lantern-iron",o.add(C)}if(rs.length){const C=new mt(Ko(rs),e.terracotta);C.castShadow=!0,C.receiveShadow=!0,C.name="tile-mouths",o.add(C)}vt(t,e.junctionStone,!0,"elena-inserts"),vt(Zt,t2(),!1,"elena-lion-border"),vt(s.ceramic,e.ceramicBlue,!1,"ceramic"),vt(s.awning,e.awning,!0,"awnings"),vt(s.shutterG,e.timberGreen,!0,"shutters-green"),vt(s.coir,e.coir,!1,"doormats"),vt(s.hose,e.hose,!0,"hose"),vt(s.rubber,e.rubber,!1,"rubber");for(const[C,K]of k.entries()){const se=new mt(K,C<2?e.painted:e.stucco);se.castShadow=!0,se.receiveShadow=!0,o.add(se)}{const[C,K]=H(Fe,R0/2,0),[se,ce]=H(r0,T0/2,0),we=ae=>Math.min(Math.hypot(ae[0]-C,ae[1]-K),Math.hypot(ae[0]-se,ae[1]-ce)),oe=ln.slice().sort((ae,ke)=>we(ae)-we(ke)).slice(0,24);it.uStains.value.forEach((ae,ke)=>oe[ke]?ae.set(oe[ke][0],oe[ke][1],oe[ke][2],oe[ke][3]):ae.set(0,0,0,0))}return{group:o,masses:p,lanterns:n,climbers:h,beds:l,signs:i,bulbs:r}}function u2(){return{stucco:Ba(),stuccoWarm:Ba(new Xe(1,.97,.92),"stuccoWarm"),painted:Ji(),glass:sc(),timber:Ks(new Xe(.3,.15,.07),"timber"),timberDark:Ks(new Xe(.16,.085,.045),"timberDark"),timberBench:Ks(new Xe(.11,.07,.045),"timberBench"),ironGreen:ra(new Xe(.035,.085,.055),"ironGreen"),ironBlack:ra(new Xe(.018,.018,.02),"ironBlack"),terracotta:ec(),rubber:tc(),roof:oc(),leaves:Nn("leaves",.72),bracts:Nn("bracts",.6),fronds:Nn("fronds",.5),bark:mn(),palmBark:mn(new Xe(.24,.19,.13),"palmbark"),pot:ac(),ceramicBlue:vn(null,new Xe(.55,.62,.78),"ceramicBlue"),ceramicWhite:vn(null,new Xe(.8,.8,.76),"ceramicWhite"),coping:rc(),steel:lc(),poolTile:fc(),awning:nc(),lantern:Ha(7),lanternPane:dc(),bulb:Ha(55),foliageCore:cc(),brass:ic(),lawnLime:xt({key:"elena-rim",surface:`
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
}`}),junctionStone:xt({key:"elena-aggregate",surface:E1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. Keep the two flush lids and the E1 aggregate unchanged.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${zt.ox},${zt.oz});
  vec2 axis = vec2(${zt.ax},${zt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${D0[0]} : (course < 2.5 ? ${D0[1]} : ${D0[2]});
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
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:xt({key:"elena-turf",uniforms:{uPoolPlan:{value:b1()}},surface:`
${x1}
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
}`}),cushion:ts(new Xe(.72,.68,.6),"cushion"),lounger:ts(new Xe(.75,.74,.72),"loungerframe"),lifeRing:ts(new Xe(.75,.12,.06),"lifering"),lifeRingWhite:ts(new Xe(.8,.8,.78),"liferingw"),soil:ts(new Xe(.12,.08,.05),"soil"),timberGreen:Ks(new Xe(.035,.11,.06),"timberGreen"),coir:uc(),hose:ts(new Xe(.03,.22,.06),"hose"),soilMound:pc()}}function p2(e,t,o){const{water:a,id:s}=t,r=new ft,n=new ft,h=new ft;h.horizontal(a,Vi);const l=a.map(([i,f],d)=>{const[p,u]=a[(d+a.length-1)%a.length],[m,w]=a[(d+1)%a.length],b=Math.hypot(w-u,m-p);return(g,v)=>[i+(w-u)*g/b,v,f-(m-p)*g/b]});let c=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,d=l[i],p=l[f],u=c+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);n.quadUV(d(0,-.4),p(0,-.4),p(0,0),d(0,0),[c,-.4],[u,-.4],[u,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<m.length;w++){const b=m[w-1],g=m[w];r.quadUV(d(...b),p(...b),p(...g),d(...g),[c,0],[u,0],[u,.03],[c,.03])}c=u}for(const[i,f,d]of[[n,o.poolTile,"mosaic"],[r,o.coping,"coping"],[h,hc(t),"water"]]){const p=new mt(i.build(),f);p.name=s+"-"+d,p.receiveShadow=!0,p.castShadow=d==="coping",e.add(p)}}function m2(e,t){const o=new V0;o.name="pool-gardens";const a=[];for(const d of t)p2(o,d,e);const s=[],r=(d,p=.022)=>{const u=new Fs(d.map(m=>new N(...m)));s.push(new js(u,d.length*7,p,10,!1))},n=(d,p)=>{s.push(new L0(.055,.07,.028,16).translate(d,.014,p))};function h(d,p,u){const[m,w]=u,b=p[0]-d[0],g=p[1]-d[1],v=Math.hypot(b,g);for(const z of[-1,1]){const[P,A]=z<0?d:p,k=m+b*z/2,x=w+g*z/2;n(P,A),r([[P,0,A],[P,.59,A],[(P+k)/2,.79,(A+x)/2],[k,.56,x],[k,-.96,x]]),a.push({x:P,z:A,r:.09})}for(const z of[-.12,-.44,-.76])s.push(new To(v,.028,.1).rotateY(-Math.atan2(g,b)).translate(m,z,w))}for(const d of t)for(const p of d.ladders??[])h(...p);for(const{steps:d}of t){if(!d)continue;const{start:[p,u],forward:[m,w]}=d;for(const b of[-.35,.35]){const g=(z,P)=>[p+z*m-b*w,P,u+z*w+b*m],v=g(-.35,0);n(v[0],v[2]),r([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),a.push({x:v[0],z:v[2],r:.08})}}for(const[d,p]of t.flatMap(u=>u.showers??[]))n(d,p),r([[d,0,p],[d,1.8,p],[d-.03,1.99,p],[d-.19,2.13,p],[d-.33,2.13,p],[d-.36,2.09,p]],.024),s.push(new L0(.031,.068,.046,20).translate(d-.36,2.07,p)),s.push(new L0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,p)),a.push({x:d,z:p,r:.07});const l=[],c=[];for(const[d,p]of t.flatMap(u=>u.covers??[]))l.push(new L0(.14,.14,.008,48).translate(d,.004,p)),c.push(new L0(.012,.012,.003,12).translate(d+.08,.009,p));for(const[d,p]of t.flatMap(u=>u.drains??[])){const u=new ft;u.box(d-.19,0,p-.19,d+.19,.006,p+.19),l.push(u.build()),c.push(new L0(.15,.15,.006,48).translate(d,.009,p));for(const m of[.054,.079,.104,.129])s.push(new Bo(m,.004,6,48).rotateX(Math.PI/2).translate(d,.013,p));for(let m=0;m<4;m++)s.push(new To(.27,.005,.008).rotateY(m*Math.PI/4).translate(d,.014,p));s.push(new L0(.042,.042,.01,24).translate(d,.015,p))}for(const[d,p]of[[l,e.coping],[c,e.ironBlack]]){if(!d.length)continue;const u=new mt(Ko(d),p);u.receiveShadow=!0,o.add(u)}const i=[],f=[];for(const{centre:d,rings:p}of t)for(const[u,m]of p??[]){const w=Math.atan2(d[0]-u,d[1]-m);n(u,m),s.push(new L0(.025,.031,1.23,12).translate(u,.615,m));const b=g=>g.translate(0,0,.104).rotateY(w).translate(u,.92,m);s.push(new To(.042,.04,.21).rotateY(w).translate(u+.08*Math.sin(w),1.135,m+.08*Math.cos(w))),i.push(b(new Bo(.287,.064,14,56)));for(let g=0;g<4;g++)f.push(b(new Bo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),f.push(b(new Bo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));a.push({x:u,z:m,r:.13})}for(const[d,p]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!d.length)continue;const u=new mt(Ko(d),p);u.castShadow=u.receiveShadow=!0,o.add(u)}return{group:o,obstacles:a}}function v2(e){const{group:t,obstacles:o}=m2(e,[An,En]),a=new ft,s=new ft;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let h=0;h<10;h++)a.box(n-.228,.062+.04*h,.454,n+.228,.09+.04*h,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const h=new mt(r.build(),n);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,t.add(h)}return o.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:o}}function g2(e,t,o=!1){const s=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,s);const h=Math.max(1,Math.round(t/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<h;c++)n.beginPath(),n.moveTo(c/h*512,0),n.lineTo(c/h*512,s),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=s*.06,n.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,f,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+f/2,50,f-6),c+=f+12}}if(o||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,s),n.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(f*c+1,0,c-2,s),n.fillStyle="#fffced",n.fillText(i,(f+.5)*c,s*.54,c-5))})}const l=new Mn(r);return l.colorSpace=ga,l.anisotropy=4,l}function Ss(e,t=18){return new c1(e.map(([o,a])=>new h0(o,a)),t)}function w2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new ft,o=64,a=t.vertex([0,-.008,0],[0,-1,0],0,0),s=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[l,c,i]of e){const f=i*Math.PI/180,d=Array.from({length:o},(p,u)=>{const m=2*Math.PI*u/o,w=Math.cos(m),b=Math.sin(m),g=w*l/1e3,v=b*l/1e3;return t.vertex([g,c/1e3,v],[w*Math.sin(f),Math.cos(f),b*Math.sin(f)],g,v)});for(let p=0;p<o;p++){const u=(p+1)%o;r.length?(t.tri(r[p],d[p],d[u]),t.tri(r[p],d[u],r[u])):t.tri(a,d[p],d[u])}r=d}for(let l=0;l<o;l++)t.tri(s,r[(l+1)%o],r[l]);const n=xt({key:"elena-lawn-cover",surface:`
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
}`}),h=new mt(t.build(),n);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function x2(e,t){const o=new V0;o.name="props";const a=[],s=[];for(const v of t.signs){const z=v.h??(v.text.length<=3?.18:.22),P=new i1(v.w,z),A=vn(g2(v.text,v.w,v.darkTiles),new Xe(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),k=new mt(P,A);k.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),k.lookAt(v.x+v.nx,v.y,v.z+v.nz),o.add(k)}const r=Ss([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Ss([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Ss([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Ss([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Ss(c,32),f=i.getIndex().array,d=(c.length-1)*6,p=[],u=[];for(let v=0;v<f.length;v+=d){const z=v+d;p.push(...f.subarray(v,z-6)),u.push(...f.subarray(z-6,z))}i.setIndex(p.concat(u)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,u.length,1);const m=xt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Le.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Fe.ox},${Fe.oz}), vec2(${Fe.cx},${Fe.cz})));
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
    }`}),w=(v,z,P,A,k="none",x=!1,E=0)=>{const D=E?new mt(i,[m,e.soil]):new mt(x?h:A?r:n,x?e.ceramicBlue:e.pot);E&&!A&&D.scale.set(.66,.64,.66),D.position.set(v,z+(E?.012*(A?1:.7):.03),P);const U=new mt(l,E?m:e.pot);U.position.set(v,z,P),U.scale.setScalar(A?1:.7),U.receiveShadow=!0,o.add(U),D.rotation.y=v*3.1,D.castShadow=!0,D.receiveShadow=!0,o.add(D);const B=A?.5:x?.55:.31;a.push({x:v,y:z+B+(E&&A?.47-E*.055:A?.45:.26),z:P,r:E&&A?.46:A?.48:.28,n:A?520:180,flower:k,hall:!!E}),s.push({x:v,z:P,r:A?.38:.25})};for(const v of[-1,1]){const[z,P]=H(Fe,8.25,v);w(z,Le,P,!0,"none",!1,v)}const b=new ft,g=new ft;for(const[v,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,A]=H(Fe,v,z),k=(x,E,D,U,B,L,_)=>{const[ne,ue]=H(Fe,v+E,z+D);x.obox(ne,ue,Fe.ax,Fe.az,U,B,Le+L,Le+_)};k(b,0,0,.677,.395,0,.255),k(g,0,0,.636,.357,.255,.292);for(const x of[-1,1])k(b,x*.33,0,.04,.42,.255,.314),k(b,0,x*.19,.62,.04,.255,.314);s.push({x:P,z:A,r:.25}),a.push({x:P,y:Le+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[E,D]=H(Fe,v+.24*x,z);a.push({x:E,y:Le+.81+x*.23+(z>0?.12:0),z:D,r:.34+.03*x,n:235,hall:!0})}}for(const v of[new mt(b.build(),e.painted),new mt(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",o.add(v);for(const[v,z,P]of[[1.78,-Nt+.35,!0],[1.68,Nt-.35,!0],[5.6,-Nt+.3,!1]]){const[A,k]=H(r0,v,z);w(A,bt,k,P,"none",!P)}for(const v of[-1,1]){const[z,P]=H(t0,W0-1.72,v*.86);w(z,bt,P,!1,"red")}for(const[v,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(v,0,z,!1,"red");{const v=new ft,[z,P]=H(r0,5.75,Nt-.28),A=r0.ax,k=r0.az;for(let E=-2;E<=2;E++)v.obox(z+r0.cx*E*.082,P+r0.cz*E*.082,A,k,1.5,.074,.42,.46);for(const E of[.55,.67,.79])v.obox(z+r0.cx*.17,P+r0.cz*.17,A,k,1.5,.045,E,E+.105);for(const E of[-.65,.65])v.obox(z+A*E,P+k*E,A,k,.06,.4,0,.42),v.obox(z+A*E+r0.cx*.17,P+k*E+r0.cz*.17,A,k,.05,.05,.42,.9);const x=new mt(v.build().translate(0,bt,0),e.timberBench);x.castShadow=!0,x.receiveShadow=!0,o.add(x),s.push({x:z+A*.5,z:P+k*.5,r:.35},{x:z-A*.5,z:P-k*.5,r:.35})}return o.add(w2()),{group:o,balls:a,obstacles:s}}const b2=`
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
}`,y2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function M2(e){const t=new V0;t.name="motes";const o=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let u=0;u<s.n;u++)n[u*4]=Math.random(),n[u*4+1]=Math.random(),n[u*4+2]=Math.random(),n[u*4+3]=Math.random();const h=new Z0;h.setAttribute("position",new Aa(r,3)),h.setAttribute("aSeed",new Aa(n,4));const l=s.a1-s.a0,c=s.c1-s.c0,i=new ma({vertexShader:b2,fragmentShader:y2,uniforms:{uTime:it.uTime,uSunColor:it.uSunColor,tShadow:{value:null},uShadowMat:{value:new M0},uBoxMin:{value:new N(0,s.y0,0)},uBoxSize:{value:new N(l,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:gr,depthWrite:!1,transparent:!0}),f=new wr(h,i);f.frustumCulled=!1;const[d,p]=H(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new N(s.f.ax,0,s.f.az),new N(0,1,0),new N(s.f.cx,0,s.f.cz)),f.matrix.setPosition(d,0,p),f.renderOrder=20,t.add(f),o.push(i)}return{group:t,bind:(s,r)=>{const n=s.shadow.map;for(const h of o)h.uniforms.tShadow.value=n?n.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!n}}}async function S2(e,t,o){const a=new V0;a.name="world";const s=u2(),r=()=>new Promise(R=>setTimeout(R,0));t(.05,"Laying the terracotta");const n=Qi(wc(bc)),h=new mt(_c(R1),n);h.receiveShadow=!0,h.name="ground",a.add(h);{const R=new Z0,$=[[1,R0,-Qe,.12],[b0.level.rampLength,R0,.12,Qe],[R0,o0.a1,-o0.hw,o0.hw],[m0.a0,m0.a1+.3,-1.7,m0.hw]],X=[],ee=[];for(const[ht,kt,jt,Zt]of $){const Bt=X.length/3;for(const[qt,Lt]of[[ht,jt],[kt,jt],[kt,Zt],[ht,Zt]]){const[$t,f0]=H(Fe,qt,Lt);X.push($t,Le,f0)}ee.push(Bt,Bt+2,Bt+1,Bt,Bt+3,Bt+2)}if(R.setAttribute("position",new Kt(X,3)),R.setAttribute("normal",new Kt(X.map((ht,kt)=>kt%3===1?1:0),3)),R.setAttribute("uv",new Kt(new Array(X.length/3*2).fill(0),2)),R.setIndex(ee),R.computeVertexNormals(),R.getAttribute("normal").getY(0)<0){for(let ht=0;ht<ee.length;ht+=3)[ee[ht+1],ee[ht+2]]=[ee[ht+2],ee[ht+1]];R.setIndex(ee),R.computeVertexNormals()}const Ze=new mt(R,n);Ze.receiveShadow=!0,a.add(Ze)}await r();const l=new ft,c=(R,$,X,ee,We,Ze,ht=Ze)=>{const kt=(jt,Zt,Bt)=>{const[qt,Lt]=H(R,jt,Zt);return[qt,Bt,Lt]};l.quad(kt($,ee,Ze),kt($,We,Ze),kt(X,We,ht),kt(X,ee,ht))},i=-1.075;c(zt,0,z0,i,.02,0,bt);const[f,d]=H(zt,0,i),[p,u]=H(zt,z0,i),m=[-zt.cx,0,-zt.cz];l.tri(l.vertex([f,0,d],m,0,0),l.vertex([p,bt,u],m,z0,bt),l.vertex([p,0,u],m,z0,0)),D0.forEach((R,$)=>c(zt,R,D0[$+1]??z0,.02,.78,bt*($+1)/D0.length)),a.add(Uc(s,n)),a.add(Wc(s)),a.add(Rc(s,n)),a.add(Fc(s,o.foliageDensity)),c(zt,z0,f1,-1.12,1.12,bt);const w=(R,$=!1)=>{const X=ht=>ot(zt,...H(r0,ht,R))[1],ee=$?T0:(-1.12-X(0))/(X(1)-X(0)),[We,Ze]=H(r0,ee,R);return[We,bt+($?.001:0),Ze]};l.quad(w(-Nt),w(Nt),w(Nt,!0),w(-Nt,!0)),c(N0,0,At.end,-.64,At.across[0],0,.5),At.risers.forEach((R,$)=>c(N0,R+Fo,At.risers[$+1]??At.end,At.across[0],At.across[1],.5*($+1)/At.risers.length)),a.add($c(s));const b=O0.find(R=>R.id==="miguel-inner");for(let R=1;R<b.pts.length;R++){const[$,X]=b.pts[R-1],[ee,We]=b.pts[R],Ze=Ut([$,X],[ee-$,We-X]);c(Ze,-.07,Math.hypot(ee-$,We-X)+.07,-1.15,1.15,bt+5e-4*R)}const g=(R,$)=>{const[X,ee]=H(t0,-.35,R);if($)return[X,bt+.002,ee];const Ze=(-1.5-ot(u0,X,ee)[1])/(t0.ax*u0.cx+t0.az*u0.cz);return[X+t0.ax*Ze,bt,ee+t0.az*Ze]};l.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),M1.draw(l);const v=new mt(l.build(),n);v.receiveShadow=!0,v.name="cervantes-upper-lane",a.add(v),t(.2,"Raising the walls");const z=d2(s);z.signs.push(...Ur),a.add(z.group),a.add(vc(s,o.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const P=v2(s);a.add(P.group);const A=x2(s,z);a.add(A.group),await r();const k=[...P.obstacles,...A.obstacles],x=(R,$)=>{if(Pc(R,$))return!1;const[X,ee]=ot(Fe,R,$);if(X>=o0.a1-.34&&X<=m0.a1&&Math.abs(ee)<m0.hw)return!1;const We=X>R0-.55?1.15:Qe;let Ze=X>=-1.38&&X<o0.a1-.34&&Math.abs(ee)<We-.22;if(oa(X,ee,.22)&&(Ze=!0),X>=0&&X<o0.a1&&Math.abs(ee)<Qe&&!Ze)return!1;for(const Rt of O0){const Ue=Ro(Rt,R,$);Ue.d<=Rt.hw-.05&&Ue.s>=Rt.walk[0]&&Ue.s<=Rt.walk[1]&&(Ze=!0)}if(!Ze)for(const Rt of E0)G0(Rt,R,$,-.22)&&(Ze=!0);!Ze&&R>pt.x0+.25&&R<pt.x1&&$>pt.z0+.25&&$<pt.z1-.25&&(Ze=!0),!Ze&&R>-137.65&&R<-119.7&&$>85.8&&$<99.3&&(Ze=ta(R,$)||R>-137.58+Math.max(0,$-89.43)*.45&&R<-121&&$>86.3&&$<98);const[ht,kt]=ot(Us,R,$);ht>=-.56&&ht<Lo-.22&&Math.abs(kt)<.31&&(Ze=!0);const[jt,Zt]=ot(N0,R,$);if(jt>=0&&jt<At.end&&(Zt<-.6||Zt>At.across[1])&&Math.abs(Zt)<1.4||jt>2.4&&jt<3.7&&Math.abs(Zt)>.61&&Math.abs(Zt)<1.4||(Ze=Gr(R,$)||Ci(R,$)||Ga(R,$)||(Lr(R,$)??Ze),Cr(R,$)||!Ze&&!Dr(R,$))||$>89&&$<101&&R<-134&&R>-140&&(mo(R,$,ca)||Sr(R,$,ca)<.22))return!1;const[Bt,qt]=ot(t0,R,$);if(Bt>W0-1.39&&Bt<W0-.78&&Math.abs(qt)>.8&&Math.abs(qt)<1.8||Bt>-.78&&Bt<.1&&Math.abs(qt)>.63&&Math.abs(qt)<1.9)return!1;const[Lt,$t]=ot(d0,R,$);if(Lt>-1&&Lt<.4&&Math.abs($t)>.51&&Math.abs($t)<3.9)return!1;const[f0,i0]=ot(r0,R,$);if(Math.abs(f0-T0+.15)<.36&&Math.abs(i0)>.9&&Math.abs(i0)<Nt+.3||f0>H0-.48&&f0<H0+.15&&Math.abs(i0)>1.14&&Math.abs(i0)<1.94||Li(R,$,.38)||ji(R,$,.38))return!1;for(const Rt of k)if(Math.hypot(R-Rt.x,$-Rt.z)<Rt.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const E=Zc(s,z,o.foliageDensity,(R,$,X)=>ha(R,$,X),A.balls);a.add(E.group);const D=yc(E.group,s,o.foliageDensity);for(const R of E.obstacles)k.push(R);await r();const U=[];for(const R of z.lanterns.filter($=>$.hanging)){const $=new xr(16761993,1.3,6.5,2);$.position.set(R.x,R.y-.9,R.z),$.castShadow=!1,a.add($),U.push($)}const B=[];{const[R,$]=H(Fe,R0/2,0);B.push([R,$,Fe.ax,Fe.az,R0/2,Qe,go,2.4]);const[X,ee]=H(r0,(T0+H0)/2,0),[We,Ze]=H(t0,W0/2,0);B.push([We,Ze,t0.ax,t0.az,W0/2,1.27,X0,1.5]),B.push([X,ee,r0.ax,r0.az,(T0-H0)/2,Nt,X0,2.2])}ms("covered passages",B.length,it.uCoverA.value.length),B.forEach((R,$)=>{it.uCoverA.value[$].set(R[0],R[1],R[2],R[3]),it.uCoverB.value[$].set(R[4],R[5],R[6],R[7])});const L=B.map(R=>({cx:R[0],cz:R[1],ax:R[2],az:R[3],halfLen:R[4]+1.2,halfWidth:R[5]+.2,height:R[6]+.2,density:.2}));{const R=o0.a0,$=m0.a1,[X,ee]=H(Fe,(R+$)/2,0);L.push({cx:X,cz:ee,ax:Fe.ax,az:Fe.az,halfLen:($-R)/2,halfWidth:o0.hw+.2,height:3.6,density:.18})}ms("shaft air boxes",L.length,s0.air);const _=(R,$)=>{for(const X of B){const ee=R-X[0],We=$-X[1],Ze=ee*X[2]+We*X[3],ht=-ee*X[3]+We*X[2];if(Math.abs(Ze)<X[4]&&Math.abs(ht)<X[5]+.1)return Math.min(1,(X[4]-Math.abs(Ze))/2)}return 0},ne=(R,$)=>{for(const We of I1.mats){const Ze=R-We.x,ht=$-We.z,kt=Math.cos(We.angle),jt=Math.sin(We.angle);if(Math.abs(kt*Ze+jt*ht)<We.along&&Math.abs(-jt*Ze+kt*ht)<We.across)return"pebble"}const[X,ee]=ot(Fe,R,$);if(oa(X,ee)&&Math.abs(ee)>Qe)return"tile";if(X>0&&X<1.65&&ee>.12&&ee<Qe)return"rubber";for(const We of E0)if(G0(We,R,$)&&We.kind===2)return"glaze";if(Ga(R,$)&&d1(R,$)[0]>=.15)return"tile";if(ta(R,$)||$>85&&R>-139)return"deck";for(const We of O0)if(Ro(We,R,$).d<We.hw&&We.kind===2)return"glaze";return"tile"},ue=M2([{f:Fe,a0:.2,a1:R0,c0:-Qe+.05,c1:Qe-.05,y0:Le+.1,y1:go-.1,n:1400},{f:Fe,a0:R0,a1:m0.a1,c0:-1.7,c1:m0.hw,y0:Le+.1,y1:3.3,n:1600}]);a.add(ue.group),e.add(a),t(1,"Ready");const he=[...E.emitters,{x:na[0],z:na[1],kind:"pool"},{x:sa[0],z:sa[1],kind:"pool"}];return{group:a,sections:D,mats:s,arch:z,walkable:x,groundY:k1,surfaceAt:ne,coverAt:_,airs:L,lights:U,emitters:he,motes:ue}}const z2=2.1,Qa=3.8,k2=.75;class P2{constructor(t){Me(this,"x",0);Me(this,"z",0);Me(this,"yaw",0);Me(this,"pitch",0);Me(this,"eye",1.62);Me(this,"y",0);Me(this,"vx",0);Me(this,"vz",0);Me(this,"phase",0);Me(this,"crouchT",0);Me(this,"yawVel",0);Me(this,"dip",0);Me(this,"lastGround",0);Me(this,"onStep",null);Me(this,"speed",0);this.env=t}teleport(t,o,a,s,r){this.x=t,this.z=o,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,o),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,o,a){var A;this.yaw+=o.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-o.lookDY)),this.yawVel=this.yawVel*.85+o.lookDX/Math.max(t,.001)*.15;const s=o.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,t*8);const r=o.crouch?k2:o.run?Qa:z2,n=Math.sin(this.yaw),h=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*o.move.y+l*o.move.x,f=h*o.move.y+c*o.move.x;const d=Math.hypot(i,f);d>1&&(i/=d,f/=d);const p=i*r,u=f*r,m=d>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*m),this.vz+=(u-this.vz)*Math.min(1,t*m);const w=this.x,b=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<g;k++){const x=this.vx*t/g,E=this.vz*t/g,D=this.x+x,U=this.z+E;this.env.walkable(D,U)?(this.x=D,this.z=U):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,U)?(this.z=U,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-w,this.z-b);this.speed=t>0?v/t:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const P=this.phase;this.phase+=v*(o.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(t,o,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=o,n=Math.min(1,this.speed/Qa),h=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+i*l,this.y+s+h+c-this.dip*r,this.z+f*l),t.rotation.order="YXZ";const d=Gt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;t.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,d)}}function e1(e,t,o=!1){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let h=0,l=0,c=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;o?(h=.99765*h+f*.099,l=.963*l+f*.2965,c=.57*c+f*1.0526,n[i]=(h+l+c+f*.1848)*.18):n[i]=f}}return s}function t1(e,t,o){const a=Math.floor(e.sampleRate*t),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let h=0;h<a;h++){const l=h/e.sampleRate;n[h]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const h of o){const l=Math.floor((h+r*.0031)*e.sampleRate);l<a&&(n[l]+=.6*(1-h/t))}}return s}class A2{constructor(t){Me(this,"ctx",null);Me(this,"master");Me(this,"dry");Me(this,"wetIn");Me(this,"wetOut");Me(this,"passageSend");Me(this,"courtSend");Me(this,"noise");Me(this,"pink");Me(this,"cicadas",[]);Me(this,"pools");Me(this,"poolGain");Me(this,"poolPanner");Me(this,"outside");Me(this,"nextSong",0);Me(this,"nextVoice",0);Me(this,"birds");Me(this,"whistle");Me(this,"enabled",!0);this.pools=t.filter(o=>o.kind==="pool"),this.birds=t.filter(o=>o.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t;this.ctx=o,o.resume(),this.noise=e1(o,3),this.pink=e1(o,6,!0);const a=o.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=o.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=o.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,o.currentTime,.18),this.master.connect(a).connect(s).connect(o.destination),this.dry=o.createGain(),this.dry.connect(this.master),this.outside=o.createGain(),this.outside.connect(this.dry),this.wetIn=o.createGain(),this.wetOut=o.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=o.createConvolver();r.buffer=t1(o,.75,[.009,.018,.027,.041,.055]);const n=o.createConvolver();n.buffer=t1(o,1.3,[.03,.07]),this.passageSend=o.createGain(),this.courtSend=o.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),o.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,o=1){const a=this.ctx.createBufferSource();return a.buffer=t,a.loop=!0,a.playbackRate.value=o,a.loopStart=Math.random()*.5,a.start(0,Math.random()*t.duration),a}panner(t,o,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=t,n.positionY.value=o,n.positionZ.value=a,n}beds(){const t=this.ctx;{const s=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=t.createGain();n.gain.value=.016;const h=t.createOscillator();h.frequency.value=.07;const l=t.createGain();l.gain.value=.009,h.connect(l).connect(n.gain),h.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const l=t.createGain();l.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(l.gain);const f=t.createGain();f.gain.value=420,c.connect(f).connect(h.frequency),c.start(),this.loop(this.pink,n).connect(h).connect(l).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const o=this.birds,a=[];for(const s of o)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const h=t.createGain();h.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,l.connect(c).connect(h.gain),l.start();const i=t.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const n=t.createOscillator();n.frequency.value=.6;const h=t.createGain();h.gain.value=300,n.connect(h).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,o){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const d=Math.hypot(t-f.x,o-f.z);return d>5&&d<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const h=this.panner(n.x,4.4,n.z,8,.65);h.connect(this.outside);const l=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(f,d,p,u,m)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const b=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(d*l,c),w.frequency.exponentialRampToValueAtTime(p*l,c+b*.32),w.frequency.exponentialRampToValueAtTime(u*l,c+b*.86),w.frequency.exponentialRampToValueAtTime(u*l*.92,c+b);const g=a.createGain();g.gain.setValueAtTime(0,c);const v=m*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,c+.012),g.gain.exponentialRampToValueAtTime(v*.65,c+b*.62),g.gain.linearRampToValueAtTime(0,c+b),w.connect(g).connect(h),w.start(c),w.stop(c+b),c+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let d=0;d<f;d++){const p=3420-d*95;i(.062,p,p*1.15,p*.75,.012-d*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,o,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const h=s.createBiquadFilter(),l=s.createBiquadFilter(),c=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,o/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(h).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),t==="pebble")for(let d=1;d<3;d++){const p=s.createBufferSource();p.buffer=this.noise;const u=s.createGain();u.gain.setValueAtTime(0,r+d*.025),u.gain.linearRampToValueAtTime(.12*i,r+d*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+d*.025+.04),p.connect(h),p.connect(u).connect(this.dry),p.start(r+d*.025,Math.random()*2,.05)}}update(t,o,a,s,r,n){if(!this.ctx)return;const h=this.ctx,l=h.listener,c=h.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,c,.05),l.positionY.setTargetAtTime(o,c,.05),l.positionZ.setTargetAtTime(a,c,.05),l.forwardX.setTargetAtTime(Math.sin(s),c,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((d,p)=>{const u=Math.max(0,Math.sin(n*(.09+p*.013)+p*2.1));d.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),c,.5)});let i=1/0,f;for(const d of this.pools){const p=Math.hypot(t-d.x,a-d.z);p<i&&(i=p,f=d)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,a)}}const N1=Ut([-100.46,74.56],[45.08,-26.42]),E2=(e,t)=>H(N1,e,t),$2=(e,t)=>ot(N1,e,t),T2={x0:-125,x1:-46,z0:38,z1:154};function ss(e,t,o,a,s,r,n){const[h,l]=E2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:h,z:l,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const en=[ss("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ss("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ss("E2B","Eva · bench",2727,38.4,0,235,-20),ss("E2C","Teodoro · inland",2493,0,40,329.6,-15),ss("E2D","Eva · paving",2732,18.8,0,218,-45),ss("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[tn,o1]=O1.find(e=>e.id==="jorge").points,D2=Ut([tn[0],tn[1]],[o1[0]-tn[0],o1[1]-tn[1]]),q2=(e,t)=>H(D2,e,t),C2={x0:-140,x1:-15,z0:100,z1:198};function ns(e,t,o,a,s,r,n,h){const[l,c]=q2(a,s);return{id:e,label:t,photo:"IMG_"+o,x:l,z:c,yaw:r,pitch:n,fov:62,note:h}}const on=[ns("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),ns("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),ns("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),ns("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),ns("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),ns("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],I2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),G2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],R2={x0:-130,x1:49,z0:90,z1:245},sn=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...G2,...I2],Ft=e=>document.getElementById(e);function zs(e,t){Ft("loader-bar").style.width=Math.round(e*100)+"%",Ft("loader-text").textContent=t}function da(e){const t=Ft("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ft("loader").hidden=!0}const _2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function W2(e,t){if(G0(E0[1],e,t)||G0(E0[2],e,t))return"Calle Elena · covered walkway";if(G0(E0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>pt.x0&&e<pt.x1&&t>pt.z0&&t<pt.z1)return"North pool";let o="",a=9;for(const s of O0){const r=Ro(s,e,t).d;r<a&&(a=r,o=s.name)}return o}async function j2(){var Ie;const e=Jr(),t=sn.find(W=>{var V;return W.id===((V=e.cam)==null?void 0:V.toUpperCase())}),o=en.find(W=>{var V;return W.id===((V=e.cam)==null?void 0:V.toUpperCase())}),a=on.find(W=>{var V;return W.id===((V=e.cam)==null?void 0:V.toUpperCase())}),s=o?en[0]:a?on[0]:t?sn[0]:ea[0];!o&&!t&&!a&&Mc();{const W=new URLSearchParams(location.search);W.get("el")&&(hs.el=Number(W.get("el"))),W.get("az")&&(hs.az=Number(W.get("az")))}ys&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Ft("view"),n=new Ya(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:ys&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Ya.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let h;try{h=new xi(r,()=>n.value)}catch(W){da("WebGL 2 is required. "+W.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){da("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const l=h.renderer,c=new pa,i=new br(62,16/9,.05,400);c.add(i),zs(.05,"Lighting the sky");const f=new Pi(l);c.add(f.dome);const d=new yr(16777215,1);d.castShadow=!0,c.add(d,d.target),h.sun=d;const p=new Mr(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let u=s.shafts??1;h.viewEV=s.ev??0;let m=_a(n.value.time);const w=()=>{m=_a(n.value.time),d.color.copy(m.colour),d.intensity=it.uSunIntensity.value,h.sunColor.copy(m.colour).multiplyScalar(it.uSunIntensity.value/7),h.shaftGain=(n.value.time==="golden"?3.45:1)*u,h.flare=n.value.time==="midday"?.5:1,Sc(d,m.dir,Oo[n.value.quality].shadowSize,o?T2:a?C2:t&&R2),l.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const W=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),V=it.uSunIntensity.value*Math.pow(W,.6)*.42*(1+.9*it.uSkyWarm.value);it.uGroundBounce.value.setRGB(m.colour.r*.4*V,m.colour.g*.26*V,m.colour.b*.17*V)},b=Oo[n.value.quality];h.setQuality(b);const g=()=>Math.min(window.devicePixelRatio||1,2),v=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[W,V]=v();h.fit(W,V,e.w?1:g()),i.aspect=W/V,i.fov=W<V?78:62,i.updateProjectionMatrix()};z(),w(),zs(.15,o?"Building Eva and Teodoro":a?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await _2();const P=o||a||t?null:zc().catch(W=>(console.warn("Miguel banana unavailable",W),null)),A=o?(await Dn(async()=>{const{buildEva:W}=await import("./index-BnjDOoXc.js");return{buildEva:W}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await Dn(async()=>{const{buildJorge:W}=await import("./index-C8x9Dtjn.js");return{buildJorge:W}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await Dn(async()=>{const{buildCoast:W}=await import("./index-B4l8q0jg.js");return{buildCoast:W}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await S2(c,(W,V)=>zs(.15+.7*W,V),b),k=await P;k&&((Ie=A.group.getObjectByName("W1"))==null||Ie.add(k)),h.setAirBoxes(A.airs),l.shadowMap.needsUpdate=!0;const x=new P2({walkable:A.walkable,groundY:A.groundY});function E(W=!1){var V;(V=A.sections)!=null&&V.update(x.x,x.z,W)&&(l.shadowMap.needsUpdate=!0)}const D=new A2(A.emitters);D.setEnabled(n.value.sound);const U=o??a??t??Zr(e.cam),B=(W,V=!0)=>{x.teleport(W.x,W.z,W.yaw,W.pitch,W.y),E(!0);const pe=W.time??"golden";V&&(h.viewEV=W.ev??0);const Te=W.sunEl??NaN,re=W.sunAz??NaN,Ge=V?W.warm??0:it.uSkyWarm.value,$e=!(Object.is(Co.el,Te)&&Object.is(Co.az,re))||Ge!==it.uSkyWarm.value;if(it.uSkyWarm.value=Ge,V&&(u=W.shafts??1,h.shaftGain=(n.value.time==="golden"?3.45:1)*u,Co.el=Te,Co.az=re),V&&(!e.time&&n.value.time!==pe||$e)){e.time||(n.value.time=pe),w();const xe=document.getElementById("s-time");xe&&(xe.value=pe)}if(h.glareWorld=null,h.glareAmt=0,V&&W.glare){x.apply(i,0,0),i.updateMatrixWorld();const Pe=new N(W.glare[0]*2-1,W.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(Pe,11),h.glareAmt=W.glare[2]}const at=Ft("compare");at.src="photos-ref/"+W.photo+".jpg"};B(U??s,!!U),x.apply(i,0,0),zs(.92,"Compiling shaders"),await l.compileAsync(c,i),zs(1,"Ready"),Ft("loader").hidden=!0;let L=e.autostart||!e.hud?"play":"title",ne=!!U&&(!e.hud||e.autostart)&&!e.hud;const ue=new Set,he={move:new h0,run:!1,crouch:!1,lookDX:0,lookDY:0};let R=!1,$=!1;const X={id:-1,x:0,y:0,cx:0,cy:0},ee={id:-1,x:0,y:0};let We=!1,Ze=0,ht=0;const kt=.0022,jt=Ft("hud"),Zt=Ft("panel"),Bt=Ft("title"),qt=W=>{const V=Ft("toast");V.textContent=W,V.classList.add("show"),clearTimeout(qt.h),qt.h=window.setTimeout(()=>V.classList.remove("show"),1800)},Lt=W=>{L=W,Bt.hidden=W!=="title",jt.hidden=W==="title"||!e.hud,Zt.hidden=W!=="pause",W!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Lt(L);const $t=()=>{L==="play"&&n.value.sound&&D.start()};window.addEventListener("click",$t),window.addEventListener("pointerdown",$t),window.addEventListener("touchend",$t,{passive:!0});const f0=()=>{if(!(ys||!e.hud))try{const W=r.requestPointerLock();W&&typeof W.catch=="function"&&W.catch(()=>{})}catch{}};Ft("explore").addEventListener("click",()=>{ne=!1,Lt("play"),f0()});const i0=()=>Lt("pause");Ft("title-gear").addEventListener("click",i0),Ft("btn-pause").addEventListener("click",i0),Ft("panel-close").addEventListener("click",()=>Lt(Bt.hidden||L!=="title"?"play":"title")),Ft("btn-resume").addEventListener("click",()=>{Lt("play"),f0()}),Ft("btn-restart").addEventListener("click",()=>{B(s),Lt("play"),f0(),qt(o?"Back at the Eva lawn":a?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!ys&&Lt("pause")}),r.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&f0()}),window.addEventListener("keydown",W=>{var V,pe;W.repeat||$t(),ue.add(W.code),W.code==="Escape"&&(L==="pause"?(Lt("play"),f0()):L==="play"&&Lt("pause")),L==="play"&&(W.code==="KeyF"&&!W.shiftKey&&(n.set("flashlight",!n.value.flashlight),qt(n.value.flashlight?"Torch on":"Torch off")),W.code==="KeyF"&&W.shiftKey&&((pe=(V=document.documentElement).requestFullscreen)==null||pe.call(V)),W.code==="KeyG"&&(n.set("bounce",!n.value.bounce),qt(n.value.bounce?"Bounced light on":"Bounced light off")),W.code==="KeyC"&&(R=!R),W.code==="KeyP"&&C())}),window.addEventListener("keyup",W=>ue.delete(W.code)),window.addEventListener("blur",()=>ue.clear()),document.addEventListener("mousemove",W=>{L==="play"&&(document.pointerLockElement===r?(he.lookDX+=W.movementX*kt,he.lookDY+=W.movementY*kt):We&&(he.lookDX+=(W.clientX-Ze)*kt*1.4,he.lookDY+=(W.clientY-ht)*kt*1.4,Ze=W.clientX,ht=W.clientY))}),r.addEventListener("mousedown",W=>{We=!0,Ze=W.clientX,ht=W.clientY}),window.addEventListener("mouseup",()=>We=!1);const Rt=Ft("stick"),Ue=Rt.querySelector("i");Rt.addEventListener("touchstart",W=>{const V=W.changedTouches[0],pe=Rt.getBoundingClientRect();X.id=V.identifier,X.cx=pe.left+pe.width/2,X.cy=pe.top+pe.height/2,X.x=(V.clientX-X.cx)/(pe.width/2),X.y=(V.clientY-X.cy)/(pe.height/2),W.preventDefault()},{passive:!1});const Mt=W=>{for(const V of Array.from(W.changedTouches))if(V.identifier===X.id){const pe=Rt.getBoundingClientRect();let Te=(V.clientX-X.cx)/(pe.width/2),re=(V.clientY-X.cy)/(pe.height/2);const Ge=Math.hypot(Te,re);Ge>1&&(Te/=Ge,re/=Ge),X.x=Te,X.y=re,Ue.style.transform="translate("+Te*34+"px,"+re*34+"px)"}else V.identifier===ee.id&&(he.lookDX+=(V.clientX-ee.x)*.0048,he.lookDY+=(V.clientY-ee.y)*.0048,ee.x=V.clientX,ee.y=V.clientY);W.preventDefault()},Tt=W=>{for(const V of Array.from(W.changedTouches))V.identifier===X.id&&(X.id=-1,X.x=X.y=0,Ue.style.transform=""),V.identifier===ee.id&&(ee.id=-1)};r.addEventListener("touchstart",W=>{if(L!=="play")return;const V=W.changedTouches[0];ee.id<0&&(ee.id=V.identifier,ee.x=V.clientX,ee.y=V.clientY),W.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Mt,{passive:!1}),window.addEventListener("touchend",Tt),window.addEventListener("touchcancel",Tt),Ft("btn-crouch").addEventListener("click",()=>R=!R),Ft("btn-run").addEventListener("click",()=>{$=!$,Ft("btn-run").classList.toggle("on",$)}),Ft("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const v0=[["exposure",W=>(W>=0?"+":"")+W.toFixed(1)+" EV"],["bodycam",W=>Math.round(W*100)+"%"],["motion",W=>Math.round(W*100)+"%"],["sharpness",W=>Math.round(W*100)+"%"]];for(const[W,V]of v0){const pe=Ft("s-"+W),Te=Ft("o-"+W);pe.value=String(n.value[W]),Te.textContent=V(Number(pe.value)),pe.addEventListener("input",()=>{n.set(W,Number(pe.value)),Te.textContent=V(Number(pe.value))})}const wt=Ft("s-quality"),Jt=()=>wt.querySelectorAll("button").forEach(W=>W.classList.toggle("on",W.dataset.q===n.value.quality));Jt(),wt.querySelectorAll("button").forEach(W=>W.addEventListener("click",()=>{const V=W.dataset.q;n.set("quality",V),h.setQuality(Oo[V]),z(),w(),Jt(),qt(Oo[V].label)}));const p0=Ft("s-time");p0.value=n.value.time,p0.addEventListener("change",()=>{n.set("time",p0.value),w()});const n0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[W,V]of n0){const pe=Ft(W);pe.checked=!!n.value[V],pe.addEventListener("change",()=>n.set(V,pe.checked))}n.on((W,V)=>{for(const[pe,Te]of n0)Te===V&&(Ft(pe).checked=!!W[Te]);V==="sound"&&(D.setEnabled(W.sound),W.sound&&D.start())});const ut=Ft("photo-views");for(const W of[...ea,...sn,...on,...en]){const V=document.createElement("button");V.innerHTML="<b>"+W.id+"</b>"+W.label,V.title=W.note+" ("+W.photo+")",V.addEventListener("click",()=>{if(en.includes(W)!==!!o||sn.includes(W)!==!!t||on.includes(W)!==!!a){const pe=new URL(location.href);pe.searchParams.set("cam",W.id),location.assign(pe);return}B(W),Lt("play"),f0()}),ut.appendChild(V)}const vt=Ft("t-compare");vt.addEventListener("change",()=>Ft("compare").hidden=!vt.checked);const C=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const W=r.toDataURL("image/jpeg",.92),V=document.createElement("a"),pe=new Date,Te=re=>String(re).padStart(2,"0");V.download="villacana-"+pe.getFullYear()+"-"+Te(pe.getMonth()+1)+"-"+Te(pe.getDate())+"T"+Te(pe.getHours())+"-"+Te(pe.getMinutes())+"-"+Te(pe.getSeconds())+".jpg",V.href=W,V.click(),qt("Still saved")};Ft("btn-save").addEventListener("click",C),window.addEventListener("resize",z);let K=performance.now(),se=0,ce=0,we=0,oe=0,ae="",ke=0;const Se={camera:i,pipeline:h,scene:c,store:n,world:A,player:x,frames:0,fps:0,openPanel:i0,goHero:B};window.__pilot=Se;const ze=W=>{const V=Math.min(.1,(W-K)/1e3);K=W;const pe=W/1e3;it.uTime.value=pe;const Te=n.value;if(it.uBounce.value+=((Te.bounce?1:0)-it.uBounce.value)*Math.min(1,V*6),p.intensity=Te.flashlight?14:0,L==="play"&&!ne){const re=Ge=>ue.has(Ge)?1:0;he.move.set(re("KeyD")-re("KeyA")+X.x,re("KeyW")+re("ArrowUp")-re("KeyS")-re("ArrowDown")-X.y),he.lookDX+=(re("ArrowRight")-re("ArrowLeft"))*V*1.8,he.run=ue.has("ShiftLeft")||ue.has("ShiftRight")||$||Math.hypot(X.x,X.y)>.95,he.crouch=R,x.update(V,he,Te.motion)}else L==="title"&&(he.lookDX=Math.sin(pe*.15)*6e-4,he.lookDY=0,he.move.set(0,0),x.update(V,he,Te.motion));if(he.lookDX=0,he.lookDY=0,x.apply(i,ne?0:Te.motion,pe),E(),f.follow(i),D.update(i.position.x,i.position.y,i.position.z,x.yaw,A.coverAt(x.x,x.z),pe),L==="play"&&e.hud){const re=o?"Eva · Teodoro · provisional":a?"Jorge · provisional":t?"Paseo · provisional":W2(x.x,x.z);re!==ae&&(ae=re,ke=pe,Ft("place").textContent=re),Ft("place").style.opacity=pe-ke<3.5?"1":"0"}A.motes.group.visible=Te.shafts,A.motes.bind(d,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:pe,dt:V}),se++,oe++,we+=V,we>1&&(ce=oe/we,oe=0,we=0),Se.frames=se,Se.fps=Math.round(ce),requestAnimationFrame(ze)};x.onStep=W=>D.step(A.surfaceAt(x.x,x.z),W,he.crouch),requestAnimationFrame(ze)}j2().catch(e=>da(String(e&&e.message?e.message:e)));export{ft as M,N1 as a,M2 as b,D2 as c,q2 as d,g1 as e,m2 as f,u2 as g,mo as h,Sr as i,$2 as l,Oe as m,ya as p,Yt as r,ot as t,w0 as x};
