const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CqUl0XeT.js","./asset-r0oZAWzA.js","./RoundedBoxGeometry-BqKS22ci.js","./skeleton-DFbt8Vyp.js","./materials-DzRTmVqs.js","./materials-UxG7qVTZ.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BNzsJkKy.js","./junction_lawns-CobQDYWF.js","./index-BZhNRlYJ.js","./jorge-lane-C7d4v7Au.js","./pool-levels-0Jop4k9V.js","./index-rTr7OZak.js","./smooth-path-BTCuaY_-.js","./paseo-details-xOb58Vys.js","./catalog-D-RQL_zT.js"])))=>i.map(i=>d[i]);
var X1=Object.defineProperty;var Z1=(e,t,o)=>t in e?X1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var ke=(e,t,o)=>Z1(e,typeof t!="symbol"?t+"":t,o);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as l1,a as Rt,g as Ms,l as K1,c as Ho,m as vs,d as uo,e as Tn,n as C0,w as I0,f as Cs,G as J1,h as Qa,i as m0,j as va,k as zo,o as qn,p as Dn,s as Q1,_ as Ga}from"./middle_pool-BNzsJkKy.js";import{V as F0,C as Ye,b as j,D as er,R as gn,H as ka,B as ro,F as a0,O as tr,S as wn,M as xt,c as xn,W as h1,L as $s,d as b0,e as A0,U as en,f as or,g as sr,N as ar,h as nr,P as rr,i as ir,j as cr,k as Et,I as so,l as lr,m as hr,n as fr,o as dr,p as Pa,q as f1,r as d1,s as ur,t as pr,u as io,G as O0,v as Aa,w as In,a as mr,x as bn,y as Os,Q as $o,z as Wo,A as vr,E as gr,J as wr,K as yn,T as D0,X as Jo,Y as Mn,Z as xr,_ as fa,$ as ho,a0 as xo,a1 as br,a2 as yr,a3 as Bs,a4 as jo,a5 as u1,a6 as Mr,a7 as Cn,a8 as zr,a9 as Sr,aa as kr,ab as Pr,ac as Ar,ad as Er}from"./asset-r0oZAWzA.js";import{c as R0,a as Ea,d as Gn,b as _a,e as Lo,l as _n,f as da}from"./junction_lawns-CobQDYWF.js";function ua(e){let t=0;for(let o=0;o<e.length;o++){const n=e[o],s=e[(o+1)%e.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2}function Po(e,t,o){let n=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){const a=o[s][0],h=o[s][1],l=o[r][0],c=o[r][1];h>t!=c>t&&e<(l-a)*(t-h)/(c-h)+a&&(n=!n)}return n}function p1(e,t,o,n,s,r){const a=s-o,h=r-n,l=a*a+h*h;let c=l>0?((e-o)*a+(t-n)*h)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(o+c*a),t-(n+c*h))}function Tr(e,t,o){let n=1/0;for(let s=0;s+1<o.length;s++)n=Math.min(n,p1(e,t,o[s][0],o[s][1],o[s+1][0],o[s+1][1]));return n}function qr(e){let t=1/0,o=1/0,n=-1/0,s=-1/0;for(const r of e)t=Math.min(t,r[0]),o=Math.min(o,r[1]),n=Math.max(n,r[0]),s=Math.max(s,r[1]);return[t,o,n,s]}function Kt(e,t){const o=Math.hypot(t[0],t[1]),n=t[0]/o,s=t[1]/o;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function ot(e,t,o){const n=t-e.ox,s=o-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function $(e,t,o){return[e.ox+e.ax*t+e.cx*o,e.oz+e.az*t+e.cz*o]}const Ys=(e,t,o)=>Math.max(t,Math.min(o,e)),B0={axis:l1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Lt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Rt.end,stoneFrom:Rt.across[0]}},Rn={along:8*Lt.ramp.pitch-Lt.gate,across:2*Lt.ramp.pitch-(Lt.ramp.crossPhase+1.5*Lt.ramp.pitch)},qe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Wn,apron:Ra,lane:Wa}=B0,m1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Wn.along.map(qe)}));
  vec2 d = p - vec2(${Wn.origin.map(qe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${qe(B0.crossing)};
  pitch = apron ? ${qe(Ra.pitch)} : ${qe(Wa.pitch)};
  edge = (apron ? ${qe(Ra.edge)} : ${qe(Wa.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${qe(B0.slot)} : ${qe(B0.crossing)}),
              w.y + (apron ? ${qe(Ra.crossPhase)} : ${qe(Wa.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${qe(B0.slot)}) < ${qe(B0.slotHalfBand)}
      || abs(w.x-${qe(B0.crossing)}) < ${qe(B0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:jn,ramp:Dr,porch:Ln}=Lt,Ir=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${qe(jn.phase)},0.);
  vec2 landing = (p + vec2(${qe(Rn.along)},${qe(Rn.across)}))
                  * (${qe(jn.pitch)}/${qe(Dr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${qe(Ln.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${qe(Ln.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Cr=`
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
`,ss=Kt(B0.axis.origin,B0.axis.along),go=(e,t)=>ot(ss,e,t),N0=(e,t)=>$(ss,e,t),v1=30,Gr=Kt(R0.foot,[R0.toward[0]-R0.foot[0],R0.toward[1]-R0.foot[1]]),zn=e=>$(Gr,v1,-e),Ta=go(...zn(0))[0],zs=[[2,.85],[6.4,.95],[B0.slot,.57],[B0.crossing,.57],[Ta,.6]];function gs(e){for(let t=1;t<zs.length;t++){const[o,n]=zs[t-1],[s,r]=zs[t];if(e<=s)return n+(r-n)*Math.max(0,(e-o)/(s-o))}return .6}function _r(e,t){const[o,n]=go(e,t);return o>=2&&o<Ta&&Math.abs(n)<1.15?gs(o):void 0}function Rr(e,t){const[o,n]=go(e,t);return o>=2.2&&o<Ta+.35&&Math.abs(n)<(o<=11.45?.78:.69)}function tn(e,t){const[o,n]=go(e,t);return o<25.6&&Math.abs(n)<2.3}function Wr(e,t){const[o,n]=go(e,t);return o>14&&o<25.7&&n>0&&n<2.25}function jr(e,t){const[o,n]=go(e,t);return n>0&&n<1.25&&(Math.abs(o-17.48)<.93&&n>.67||Math.abs(o-22.83)<.86&&n>.54)}function lo(e){const t=e.map(o=>o.length);return()=>e.forEach((o,n)=>{o.length=t[n]})}const Fo={x:-170.47,z:63.99,turn:-45,soil:.6},Ns=93.6,Gs=Ns-Ea.end,It=-.27,_s=-Ea.across[0],Qo=Ea.risers.map(e=>Ns-e),ws=71.7,qa=123;function ps(e,t){return t<_s?It*Qo.filter(o=>e>o).length/Qo.length:It*Ys((e-Gs)/Ea.end,0,1)}function Lr(e,t){const[o,n]=go(e,t);if(o>=ws&&o<=qa&&Math.abs(n)<=.95)return ps(o,n);if(o>=94.6&&o<=96.6&&n>=-2&&n<-.95)return It}function Fr(e,t){const[o,n]=go(e,t);return o>=64&&o<qa-.35&&Math.abs(n)<(o<71.7?.56:.61)||o>=94.85&&o<=96.35&&n>-1.76&&n<0}function ja(e,t){const[o,n]=N0(e,t);return{x:o,z:n}}const Nr=[[26,-.45,1.5],[29.7,-.45,1.5]],Go=Kt(Ms.center,Ms.forward),Ao=(e,t)=>$(Go,e,t),g1=(e,t)=>ot(Go,e,t),{beds:Vr,openings:Ur,doorway:La,paving:on}=K1,sn=[...on.sections,...Nr],Ss=sn.slice(1).flatMap(([e,t,o],n)=>{const[s,r,a]=sn[n];return s<e?[{a:s,b:e,l:r,r:t,t:a,s:o}]:[]});function Fn(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[o,n]=g1(e,t),s=.23;if(o<-7.6||o>sn.at(-1)[0]-s)return!1;if(o<.35)return Math.abs(n)<Ms.opening/2-s;const r=Ss.find(h=>o<=h.b),a=(o-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+s&&n<r.t+(r.s-r.t)*a-s}const w1=Ur.map(e=>{const[t,o]=e.facade,n=o[0]-t[0],s=o[1]-t[1],r=Kt(t,[n,s]);return{...e,frame:r,mid:Math.hypot(n,s)*e.at}}),S0=Kt([...Lt.origin],[...Lt.along]),x0=Lt.end,Rs=[0,10,18,20.78,22.212226,23.61,29.5,x0],X0=e=>-.88552083*Math.max(0,(e-29.5)/(x0-29.5)),yo=(e,t=0)=>$(S0,e,t+X0(e)),Fa=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Lt.gate-Lt.ramp.end)/13.2];function Zt(e){const t=Math.max(1,Rs.findIndex(o=>o>=e));return Fa[t-1]+(Fa[t]-Fa[t-1])*(e-Rs[t-1])/(Rs[t]-Rs[t-1])}function Da(e,t){const[o,n]=ot(S0,e,t);return[o,n-X0(o)]}function $r(e,t){const[o,n]=Da(e,t);if(Math.abs(o-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(o>=-1e-7&&o<=x0&&Math.abs(n)<=1)return Zt(o)}function Br(e,t){const[o,n]=Da(e,t);if(!(o<-.5||o>x0||Math.abs(n)>1.5))return Math.abs(o-22.212226)<.77&&n<-.74?!0:o>=-1e-7&&Math.abs(n)<(o>x0-.45?.61:.77)}const Hr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,o,n])=>[[e,o],[t,o],[t,n],[e,n]].map(([s,r])=>$(S0,s,r)));function Or(e,t){const[o,n]=ot(S0,e,t);return o>11&&o<34.6&&n>-4.2&&n<5.4}const Yr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,o,n,s])=>{const[r,a]=yo(Number(t));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:a,yaw:Number(o),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Xr=[{s:11.45,c:-2.34,y:2.29,nx:-S0.ax,nz:-S0.az},{s:26.68,c:1.04,y:2.03,nx:-S0.cx,nz:-S0.cz}].map(({s:e,c:t,y:o,nx:n,nz:s})=>{const[r,a]=$(S0,e,t);return{x:r,y:o,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Ws={x0:-186,x1:-117,z0:10,z1:126},Zr={x0:-250,x1:-100,z0:-20,z1:140},Kr=36.4552,Jr=-5.05,[Qr,ei]=Ao(-1.45,0),[ti,oi]=Ao(12,.14),an=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Yr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ja(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ja(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ja(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Qr,z:ei,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ti,z:oi,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function si(e){if(!e)return null;const t=e.toUpperCase();return an.find(o=>o.id===t)??null}const as={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ks={grain:.019,halo:.032,fringe:0,distort:.103},Nn={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ai(){const e=new URLSearchParams(location.search),t=e.get("q"),o=e.get("t"),n=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in as?t:null,time:o==="golden"||o==="afternoon"||o==="midday"?o:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Ts=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Js(){const e=new er(new Uint16Array(4),1,1,1);return e.format=gn,e.type=ka,e.needsUpdate=!0,e}const ut={uTime:{value:0},uSunDir:{value:new j(0,1,0)},uSunColor:{value:new Ye(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ye(.8,.6,.4)},uSkyZenith:{value:new Ye(.1,.2,.4)},uSkyMid:{value:new Ye(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ye(1,.5,.2)},uSkyGround:{value:new Ye(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Js()},uProbeB:{value:Js()},uProbeC:{value:Js()},uProbeD:{value:Js()},uProbeOrigin:{value:new j(0,0,0)},uProbeSize:{value:new j(1,1,1)},uProbeOn:{value:0},uPcss:{value:new F0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new F0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new F0(0,0,-100,1))},uGroundBounce:{value:new Ye(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new F0(0,0,0,0))},uSkyWarm:{value:0}},Sn=new ro;Sn.setAttribute("position",new a0([-1,-1,0,3,-1,0,-1,3,0],3));Sn.setAttribute("uv",new a0([0,0,2,0,0,2],2));const ni="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xs=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ri=new tr(-1,1,1,-1,0,1),x1=new wn,kn=new xt(Sn,void 0);kn.frustumCulled=!1;x1.add(kn);function po(e,t,o={}){return new xn({vertexShader:ni,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,toneMapped:!1})}function mo(e,t,o){kn.material=t,e.setRenderTarget(o),e.render(x1,ri)}function Mo(e,t,o={}){return new h1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:ka,format:gn,minFilter:$s,magFilter:$s,depthBuffer:!1,generateMipmaps:!1,...o})}const ii=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Xs}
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
}`,ci=`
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
}`;class li{constructor(t,o){ke(this,"rt");ke(this,"tmp");ke(this,"gtao");ke(this,"blur");ke(this,"frame",0);this.rt=Mo(t,o,{type:en}),this.tmp=Mo(t,o,{type:en}),this.gtao=po(ii,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new A0},uProj:{value:new A0},uRes:{value:new b0(t,o)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=po(ci,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new b0(1/t,1/o)},uProjInv:{value:new A0}})}resize(t,o){this.rt.setSize(t,o),this.tmp.setSize(t,o),this.gtao.uniforms.uRes.value.set(t,o),this.blur.uniforms.uTexel.value.set(1/t,1/o)}render(t,o,n,s){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=s,r.uProjInv.value.copy(o.projectionMatrixInverse),r.uProj.value.copy(o.projectionMatrix),r.uFrame.value=this.frame++%16,mo(t,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(o.projectionMatrixInverse),mo(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const hi=`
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
}`,fi=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class di{constructor(t,o){ke(this,"down",[]);ke(this,"up",[]);ke(this,"downMat");ke(this,"upMat");ke(this,"levels",5);this.downMat=po(hi,{tSrc:{value:null},uTexel:{value:new b0},uClamp:{value:40}}),this.upMat=po(fi,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new b0},uMix:{value:.9}}),this.build(t,o)}build(t,o){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Mo(t/s,o/s)),this.up.push(Mo(t/s,o/s))}}resize(t,o){this.build(t,o)}get output(){return this.up[0].texture}render(t,o,n,s){let r=o,a=n,h=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/h),mo(t,this.downMat,this.down[f]),r=this.down[f].texture,a=this.down[f].width,h=this.down[f].height;let l=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,mo(t,this.upMat,this.up[f]),l=this.up[f].texture,c=this.up[f].width,i=this.up[f].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const ui=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Xs}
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
}`,pi=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Xs}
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
}`,mi=`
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
}`;class vi{constructor(t,o){ke(this,"merged");ke(this,"ldr");ke(this,"fxaa");ke(this,"merge");ke(this,"comp");this.merged=Mo(t,o,{generateMipmaps:!0,minFilter:or}),this.ldr=Mo(t,o,{type:en}),this.fxaa=po(mi,{tSrc:{value:null},uRes:{value:new b0(t,o)}}),this.merge=po(ui,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new b0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new F0(0,0,0,0)},uGRes:{value:new b0(t,o)}}),this.comp=po(pi,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new b0(t,o)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ks.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ks.halo},uFringe:{value:Ks.fringe},uDistort:{value:Ks.distort},uAutoExp:{value:1},uSunUV:{value:new j},uSunCol:{value:new Ye},uFlare:{value:1},uGlare:{value:new j},uWarm:ut.uSkyWarm})}resize(t,o){this.merged.setSize(t,o),this.ldr.setSize(t,o),this.comp.uniforms.uRes.value.set(t,o),this.fxaa.uniforms.uRes.value.set(t,o),this.merge.uniforms.uGRes.value.set(t,o)}setHaze(t,o,n,s){this.merge.uniforms.uHazeCol.value.set(t,o,n,s)}mergeInputs(t,o,n,s,r,a,h,l,c){const i=this.merge.uniforms;i.tDepth.value=h??null,l&&(i.uNear.value=l.near,i.uFar.value=l.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=o,i.tG.value=n,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,mo(t,this.merge,this.merged)}finish(t,o,n,s,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=o,a.tBloom.value=n,a.tExp.value=s,a.tG.value=r.gbuf,a.uCourt.value=r.court,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,mo(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,mo(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const gi=`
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
}`;class wi{constructor(){ke(this,"a",Mo(1,1));ke(this,"b",Mo(1,1));ke(this,"mat");ke(this,"first",1);this.mat=po(gi,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new b0(1,1)}})}get texture(){return this.a.texture}render(t,o,n,s,r,a){const h=this.mat.uniforms;h.tColor.value=o,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,mo(t,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const h0={segments:24,rectangles:8,mats:4,air:4};function ks(e,t,o){if(t>o)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${o}`)}function ls(e){return{value:Array.from({length:e},()=>new F0(0,0,0,0))}}function Qs(e,t){const o=new Map;for(const n of e){if(!n.id||o.has(n.id))throw Error(`Invalid or duplicate ${t} ID: ${n.id}`);o.set(n.id,n)}return o}function xi(e){const t=Qs(e,"section"),o=new Map;let n=0,s=0,r=0;for(const M of t.values()){o.set(M.id,Qs(M.lanes,M.id+" lane")),Qs(M.rectangles,M.id+" rectangle"),Qs(M.mats,M.id+" mat");for(const g of M.lanes){if(g.pts.length<2)throw Error(`Empty lane ${M.id}/${g.id}`);n+=g.pts.length-1}s+=M.rectangles.length,r+=M.mats.length}ks("lane segments",n,h0.segments),ks("rectangles",s,h0.rectangles),ks("mats",r,h0.mats);const a=ls(h0.segments),h=ls(h0.segments),l=ls(h0.rectangles),c=ls(h0.rectangles),i=ls(h0.rectangles),f=ls(h0.mats),d={value:new F0(0,0,0,0)};let p=0,u=0,m=0;for(const M of t.values()){const g=o.get(M.id);for(const v of[...g.keys()].sort()){const S=g.get(v);let P=0;for(let A=1;A<S.pts.length;A++){const[k,b]=S.pts[A-1],[E,I]=S.pts[A],B=Math.hypot(E-k,I-b);if(!(B>0&&Number.isFinite(B)&&S.hw>0))throw Error(`Invalid segment ${M.id}/${v}/${A-1}`);a.value[p].set(k,b,E,I),h.value[p++].set(S.hw,S.front,P,S.kind),P+=B}}for(const v of M.rectangles)l.value[u].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),c.value[u].set(v.a0,v.a1,v.c0,v.c1),i.value[u++].set(v.kind,v.y,0,0);for(const v of M.mats)f.value[m].set(v.x,v.z,v.along,v.angle),d.value.setComponent(m++,v.across)}function x(M,g,v){var P,A;const S=(A=(P=o.get(M))==null?void 0:P.get(g))==null?void 0:A.pts;if(!(S!=null&&S[v])||!S[v+1])throw Error(`Missing paving axis ${M}/${g}/${v}`);return{value:new F0(...S[v],...S[v+1])}}return{segment:x,uniforms:{uLaneA:a,uLaneB:h,uRectA:l,uRectB:c,uRectC:i,uMatA:f,uMatAcross:d}}}const bi=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${h0.air}]; uniform vec4 uAirB[${h0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Xs}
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
  for (int i = 0; i < ${h0.air}; i++) {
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
  for (int i = 0; i < ${h0.air}; i++) {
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
}`;class yi{constructor(t,o,n,s){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);ke(this,"invVP",new A0);ks("shaft air boxes",s.length,h0.air),this.rt=Mo(t,o);const r=Array.from({length:h0.air},()=>new F0),a=Array.from({length:h0.air},()=>new F0);s.forEach((h,l)=>{r[l].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[l].set(h.ax,h.az,h.density,h.height)}),this.mat=po(bi,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new A0},uCam:{value:new j},uSunDir:{value:new j},uSunColor:{value:new Ye},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,o){this.rt.setSize(t,o)}render(t,o,n,s,r,a){const h=s.shadow.map;if(!h)return!1;const l=this.mat.uniforms;return this.invVP.copy(o.projectionMatrix).multiply(o.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=h.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(o.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(r),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=o.near,l.uFar.value=o.far,l.uGain.value=a,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,mo(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Mi=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Xs}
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
}`;class zi{constructor(t,o,n){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);this.rt=Mo(t,o),this.mat=po(Mi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new A0},uProjInv:{value:new A0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(t,o){this.rt.setSize(t,o)}render(t,o,n,s,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=r,a.uProj.value.copy(o.projectionMatrix),a.uProjInv.value.copy(o.projectionMatrixInverse),a.uFrame.value=this.frame++%16,mo(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Si=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ki{constructor(t,o){ke(this,"renderer");ke(this,"sceneRT");ke(this,"width",2);ke(this,"height",2);ke(this,"preset",as.balanced);ke(this,"caps");ke(this,"ao",null);ke(this,"shafts",null);ke(this,"ssr",null);ke(this,"bloom");ke(this,"exposure",new wi);ke(this,"comp");ke(this,"debugMat",po(Si,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ke(this,"airs",[]);ke(this,"sun",null);ke(this,"sunColor",new Ye(1,1,1));ke(this,"shaftGain",1);ke(this,"flare",1);ke(this,"glareWorld",null);ke(this,"glareAmt",0);ke(this,"glareV",new j);ke(this,"hazeDensity",.03);ke(this,"hazeScale",1.1);ke(this,"preRender",[]);ke(this,"debug",null);ke(this,"fixedExposure",null);ke(this,"viewEV",0);ke(this,"sunUV",new j);ke(this,"sunTmp",new j);ke(this,"camera",null);ke(this,"shaftResV",new b0(1,1));this.settings=o;const n=new sr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=ar,n.outputColorSpace=nr,n.shadowMap.enabled=!0,n.shadowMap.type=rr,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const t=ut.uSkyWarm.value,o=this.hazeScale;this.comp.setHaze(this.sunColor.r*o,this.sunColor.g*o*.8,this.sunColor.b*o*.5,t>0?this.hazeDensity*t:0)}setQuality(t){this.preset=t,this.build()}fit(t,o,n,s=1){let r=t*n,a=o*n;const h=this.preset.maxPixels,l=Math.min(1,Math.sqrt(h/(r*a)))*s;r=Math.max(2,Math.round(r*l)),a=Math.max(2,Math.round(a*l)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var c,i,f,d;const t=this.width,o=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(c=this.sceneRT)==null||c.dispose();const r=new ir(t,o);r.type=cr,this.sceneRT=new h1(t,o,{type:ka,format:gn,count:2,samples:s,minFilter:$s,magFilter:$s,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(o*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,n.gtao!=="off"){const[p,u]=a(n.gtao==="half"?.5:1);this.ao=new li(p,u)}(f=this.shafts)==null||f.dispose();const[h,l]=a(n.rayScale);if(this.shafts=new yi(h,l,n.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,n.ssr!=="off"){const[p,u]=a(n.ssr==="half"?.5:1);this.ssr=new zi(p,u,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,o):this.bloom=new di(t,o),this.comp?this.comp.resize(t,o):this.comp=new vi(t,o),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,o,n){const s=this.renderer,r=this.settings();for(const d of this.preRender)d(s,t,o);this.camera=o,ut.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(t,o);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(s,o,a,l),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,o,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,o,h,a,l),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,l,c,i,f,a,o,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),s.setRenderTarget(null)}finishFrom(t,o,n){var h;const s=this.renderer;if(this.bloom.render(s,t,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,o.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let c=t;l.uMode.value=0,this.debug==="ao"&&this.ao?(c=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(c=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(c=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(c=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(c=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(c=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(c=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=c,mo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),c=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new j(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(c.x)<.98&&Math.abs(c.y)<.98&&this.sunUV.set(c.x*.5+.5,c.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),c=this.glareWorld.clone().sub(this.camera.position),i=new j(0,0,-1).applyQuaternion(this.camera.quaternion);c.dot(i)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const r=(h=this.camera)==null?void 0:h.position,a=r&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Et.smoothstep(Math.hypot(r.x+151.8,r.z-58.4),3.1,7):0;this.comp.finish(s,t,this.bloom.output,this.exposure.texture,{court:a,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:o.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,o){const n=this.renderer,s=this.settings();for(const f of this.preRender)f(n,t,o);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,o);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,o,r,h),l=this.ao.rt.texture);let c=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,o,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(n,o,a,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,l,c,i,r,o,this.shaftRes()),this.comp.merged.texture}}const bo=Math.PI/180;function Pi(e,t,o){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*bo,h=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*bo,l=(23.439-4e-7*s)*bo,c=Math.asin(Math.sin(l)*Math.sin(h)),i=Math.atan2(Math.cos(l)*Math.sin(h),Math.cos(h)),d=((280.46061837+360.98564736629*s)%360+o)*bo-i,p=t*bo,u=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(d),m=Math.asin(u),x=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/bo,azimuth:(x/bo%360+360)%360}}function Ai(e){const t=e.elevation*bo,o=e.azimuth*bo;return[Math.sin(o)*Math.cos(t),Math.sin(t),-Math.cos(o)*Math.cos(t)]}function Ei(e){const t=Math.max(e,1.5),o=1/(Math.sin(t*bo)+.15*Math.pow(t+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*o)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Ti={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},xs={el:NaN,az:NaN},No={el:NaN,az:NaN};function Vn(e){const t=Ti[e],o=Pi(new Date(t.when),Kr,Jr);t.el!==void 0&&t.az!==void 0&&(o.elevation=t.el,o.azimuth=t.az),e==="golden"&&Number.isFinite(No.el)&&Number.isFinite(No.az)&&(o.elevation=No.el,o.azimuth=No.az),Number.isFinite(xs.el)&&(o.elevation=xs.el),Number.isFinite(xs.az)&&(o.azimuth=xs.az);const n=Ai(o),s=new j(n[0],n[1],n[2]).normalize(),r=Ei(e==="golden"?Math.min(o.elevation,ut.uSkyWarm.value>0?5.5:8.5):o.elevation),a=new Ye(r[0],r[1],r[2]);return ut.uSunDir.value.copy(s),ut.uSunColor.value.copy(a),ut.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(o.elevation*Math.PI/180)*3)),ut.uSkyHorizon.value.setRGB(...t.horizon),ut.uSkyMid.value.setRGB(...t.mid),ut.uSkyZenith.value.setRGB(...t.zenith),ut.uSkyGlow.value.setRGB(...t.glow),ut.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:o,dir:s,colour:a}}const qi=`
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
}`,Di=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Un=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${qi}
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
}`;function $n(e,t){const o={};e?o.MRT="1":o.ENVCOOL="1",t&&(o.DISC="1",o.MOUNTAINS="1");const n=e?Un:Un.replace("layout(location = 1) out highp vec4 gNormal;","");return new xn({vertexShader:Di,fragmentShader:n,defines:o,uniforms:{uSunDir:ut.uSunDir,uSunColor:ut.uSunColor,uSkyHorizon:ut.uSkyHorizon,uSkyMid:ut.uSkyMid,uSkyGain:e?ut.uSkyGain:{value:1},uExpTex:ut.uExpTex,uSkyZenith:ut.uSkyZenith,uSkyGlow:ut.uSkyGlow,uSkyGround:ut.uSkyGround,uSkyWarm:ut.uSkyWarm,uDisc:{value:60}},side:dr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ii{constructor(t){ke(this,"dome");ke(this,"cubeRT");ke(this,"cubeCam");ke(this,"capScene",new wn);ke(this,"pmrem");ke(this,"envRT",null);this.renderer=t;const o=new so(1,3);this.dome=new xt(o,$n(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new xt(o,$n(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new lr(128,{type:ka,generateMipmaps:!1}),this.cubeCam=new hr(.1,10,this.cubeRT),this.pmrem=new fr(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const o=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=o,t.environment=o.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class wt{constructor(){ke(this,"pos",[]);ke(this,"nor",[]);ke(this,"uv",[]);ke(this,"idx",[]);ke(this,"seeds",[]);ke(this,"seed",0);ke(this,"extra",{});ke(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,o){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*o).fill(0),this.extraSize[t]=o)}vertex(t,o,n,s,r){const a=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(o[0],o[1],o[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const l=this.extraSize[h],c=r&&r[h]?r[h]:new Array(l).fill(0);for(let i=0;i<l;i++)this.extra[h].push(c[i])}return a}tri(t,o,n){this.idx.push(t,o,n)}quad(t,o,n,s,r=0,a=0,h){const l=Bn(t,o,s),c=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),i=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),f=this.vertex(t,l,r,a,h),d=this.vertex(o,l,r+c,a,h),p=this.vertex(n,l,r+c,a+i,h),u=this.vertex(s,l,r,a+i,h);this.tri(f,d,p),this.tri(f,p,u)}quadUV(t,o,n,s,r,a,h,l){const c=Bn(t,o,s),i=this.vertex(t,c,r[0],r[1]),f=this.vertex(o,c,a[0],a[1]),d=this.vertex(n,c,h[0],h[1]),p=this.vertex(s,c,l[0],l[1]);this.tri(i,f,d),this.tri(i,d,p)}box(t,o,n,s,r,a){this.quad([t,o,a],[s,o,a],[s,r,a],[t,r,a],t,o),this.quad([s,o,n],[t,o,n],[t,r,n],[s,r,n],-s,o),this.quad([s,o,a],[s,o,n],[s,r,n],[s,r,a],a,o),this.quad([t,o,n],[t,o,a],[t,r,a],[t,r,n],-n,o),this.quad([t,r,a],[s,r,a],[s,r,n],[t,r,n],t,-a),this.quad([t,o,n],[s,o,n],[s,o,a],[t,o,a],t,n)}obox(t,o,n,s,r,a,h,l){const c=-s,i=n,f=r/2,d=a/2,p=(v,S)=>[t+n*v+c*S,o+s*v+i*S],u=p(-f,-d),m=p(f,-d),x=p(f,d),M=p(-f,d),g=(v,S)=>this.quad([v[0],h,v[1]],[S[0],h,S[1]],[S[0],l,S[1]],[v[0],l,v[1]],0,h);g(m,u),g(x,m),g(M,x),g(u,M),this.quad([u[0],l,u[1]],[M[0],l,M[1]],[x[0],l,x[1]],[m[0],l,m[1]],0,0)}horizontal(t,o,n=!0,s,r=[]){const a=[...t];for(const d of r)a.push(...d);const h=t.map(d=>new b0(d[0],d[1])),l=r.map(d=>d.map(p=>new b0(p[0],p[1]))),c=Pa.triangulateShape(h,l),i=n?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const d of a){const p=s?s(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],o,d[1]],i,p[0],p[1])}for(const d of c){const p=a[d[0]],u=a[d[1]],m=a[d[2]];(u[0]-p[0])*(m[1]-p[1])-(u[1]-p[1])*(m[0]-p[0])<0===n?this.tri(f+d[0],f+d[1],f+d[2]):this.tri(f+d[0],f+d[2],f+d[1])}}merge(t){const o=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const n of t.idx)this.idx.push(n+o)}build(){const t=new ro;t.setAttribute("position",new a0(this.pos,3)),t.setAttribute("normal",new a0(this.nor,3)),t.setAttribute("uv",new a0(this.uv,2)),t.setAttribute("aSeed",new a0(this.seeds,1));for(const o of Object.keys(this.extra))t.setAttribute(o,new a0(this.extra[o],this.extraSize[o]));return t.setIndex(this.vertexCount>65535?new f1(this.idx,1):new d1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Bn(e,t,o){const n=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],a=o[0]-e[0],h=o[1]-e[1],l=o[2]-e[2];let c=s*l-r*h,i=r*a-n*l,f=n*h-s*a;const d=Math.hypot(c,i,f)||1;return c/=d,i/=d,f/=d,[c,i,f]}const Ci=`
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
`,Gi=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,_i=`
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
    vec2 footPos = vec2(${R0.foot.join(",")});
    vec2 climb = normalize(vec2(${R0.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${R0.foot.join(",")});
      vec2 up = normalize(vec2(${R0.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ho.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ho.axis.along.join(",")}));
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
`;function kt(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},o=e.physical?new ur({...t,clearcoat:1}):new pr(t);return o.shadowSide=io,o.onBeforeCompile=n=>{if(n.uniforms.uTime=ut.uTime,n.uniforms.uWind=ut.uWind,n.uniforms.uSunDir=ut.uSunDir,n.uniforms.uSunColor=ut.uSunColor,n.uniforms.uBounce=ut.uBounce,n.uniforms.uProbeOn=ut.uProbeOn,n.uniforms.uProbeA=ut.uProbeA,n.uniforms.uProbeB=ut.uProbeB,n.uniforms.uProbeC=ut.uProbeC,n.uniforms.uProbeD=ut.uProbeD,n.uniforms.uProbeOrigin=ut.uProbeOrigin,n.uniforms.uProbeSize=ut.uProbeSize,n.uniforms.uPcss=ut.uPcss,n.uniforms.uFlash=ut.uFlash,n.uniforms.uCoverA=ut.uCoverA,n.uniforms.uCoverB=ut.uCoverB,n.uniforms.uGroundBounce=ut.uGroundBounce,n.uniforms.uSkyWarm=ut.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))n.uniforms[c]=e.uniforms[c];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Gi}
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
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${Ci}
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
      #endif`);const a=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",l=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+_i;s=s.replace("#include <lights_fragment_maps>",a?`#define ${a}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},o.customProgramCacheKey=()=>e.key,o}function We(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Yo(e){let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function w(e,t,o){return t+(o-t)*e()}function nt(e,t,o){const[n,s]=N0(e,t);return new j(n,o,s)}const T0=e=>[e.x,e.y,e.z];function o0(e,t,o,n,s=n,r=6){const a=o.clone().sub(t).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new j(1,0,0):new j(0,1,0)).normalize(),l=a.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(l,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=c(i),d=c(i+1);if(r>=6&&n>=.01)for(const[p,u,m]of[[t,n,-1],[o,s,1]]){const x=T0(a.clone().multiplyScalar(m)),M=e.vertex(T0(p),x,0,0),g=v=>e.vertex(T0(p.clone().addScaledVector(v,u)),x,v.dot(h)*u,v.dot(l)*u);e.tri(M,g(m>0?f:d),g(m>0?d:f))}e.quad(T0(t.clone().addScaledVector(f,n)),T0(t.clone().addScaledVector(d,n)),T0(o.clone().addScaledVector(d,s)),T0(o.clone().addScaledVector(f,s)))}}const Do=(e,t,o)=>new j(t*Math.cos(e),o,t*Math.sin(e));function Pn(e,t,o,n){function s(l,c,i){o(l,c,.005,.0015,3);const f=e()*.5;for(let d=0;d<11;d++){const p=d*2.4+c.x*.9,u=d%2===0||t>=.75,m=.06+e()*.085,x=.023+e()*.025,M=.035+e()*.086,g=.045+e()*.075,v=f+.18*e();u&&n(l.clone().lerp(c,d/10),p,m,x,M,g,v)}if(i&&e()<.34)for(let d=0;d<6;d++)n(c,d*1.047,.044,.03,.055+e()*.029,.025,i)}function r(l,c,i,f,d=0){for(let p=0;p<8;p++){const u=p*2.4+c,m=l.clone().add(Do(u,f*.58,i*(.34+e()*.31)));o(l,m,.017,.006,5);for(let x=0;x<5;x++){const M=u+x*.91-1.82,g=m.clone().add(Do(M,f*(.34+e()*.45),i*(.08+e()*.35)));s(m,g,d)}}}function a(l,c,i,f){o(l,c,.026,.017),o(c,i,.018,.009);for(let d=0;d<8;d++){const p=i.clone().lerp(c,e()**2),u=p.clone().add(Do(2.4*d,.19+e()*.24,e()*.45-.12));o(p,u,.009,.004,4);for(let m=0;m<4;m++)s(u,u.clone().add(Do(m*1.57,.12+e()*.15,e()*.43-.22)),f)}}function h(l,c,i){o(l,c,.133,.085,9);for(const f of i)o(c,f,.078,.051,9);for(let f=0;f<13;f++){const d=i[f%i.length],p=d.clone().add(Do(f*2.4,.23+e()*.23,.04+e()*.2)),u=p.clone().add(Do(f*2.4+.38,.39+e()*.64,.11+e()*.84));o(d,p,.042,.03),o(p,u,.03,.013);for(let m=0;m<12;m++){const x=u.clone().add(Do(m*2.4,.52,e()*.83-.31));o(u,x,.014,.004,4);for(let M=0;M<6;M++)s(x,x.clone().add(Do(M,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:h}}const Hn=new j(0,1,0),ea=(e,t,o)=>new j(t*Math.cos(e),o,t*Math.sin(e));function Ri(e,t){const o=new O0;o.name="W1-planting";let n=We(3090);const s=new wt,r=new wt,a=new wt;function h(x,M,g,v,S,P,A,k=2){const b=ea(M+Math.PI/2,1,0),E=ea(M,g,S);s.seed=A;const I=b.clone().multiplyScalar(8e-4);let B=[x.clone().sub(I),x,x.clone().add(I)];for(let Y=1;Y<=k;Y++){const N=Y/k,W=x.clone().addScaledVector(E,N).addScaledVector(Hn,-P*N*N),he=v*(.035+.965*Math.sin(N*Math.PI)**.64),we=W.clone().addScaledVector(Hn,-.24*he),me=[we.clone().addScaledVector(b,-he),W,we.clone().addScaledVector(b,he)];for(let L=0;L<2;L++)s.quadUV(T0(B[L]),T0(me[L]),T0(me[L+1]),T0(B[L+1]),[L/2,(Y-1)/k],[L/2,N],[(L+1)/2,N],[(L+1)/2,(Y-1)/k]);B=me}}const{climber:l,shrub:c,tree:i}=Pn(()=>n(),t,(x,M,g,v,S)=>{if(o0(r,x,M,Math.max(g,.007),Math.max(v,.0035),S),S===5&&x.y<.69)for(let P=1;P<=6;P++)h(x.clone().lerp(M,P/7),P*2.4+M.z,.118,.052,.095,.064,.29)},(x,M,g,v,S,P,A)=>{const k=A>.7?.93:x.y>1.55?1.57:1.17;h(x,M,g*k,v*k,S,P*k,A)});for(let x=11.82;x<25.6;x+=.245+n()*.1)c(nt(x,-1.31,.678),x,.59+.19*n(),.22);n=We(4094428816);for(const[x,M,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=nt(x,-1.76,.67);for(let S=-2;S<=2;S++){const P=v.clone().lerp(nt(x+S*.38,-1.68,.69+M),.62),A=nt(x+S*.43,-1.73+n()*.14,.67+M+n()*.37);l(v,P,A,g)}}n=We(3092);for(let x=-3;x<=3;x++)l(nt(28.25,-1.76,.68),nt(28.25+x*.18,-1.8,1.46),nt(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=We(3685289768);for(const x of[19.13,23.93,24.33]){const M=nt(x,-1.4,1.43+n()*.35);o0(r,nt(x+.09,-1.39,.67),M,.038,.023);for(let g=0;g<23;g++)h(M,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=We(687629809);const f=nt(7.5,-2.03,2.36);o0(a,nt(7.26,-1.85,1.37),f,.165,.121,9);for(let x=0;x<17;x++){const M=x*2.4,g=f.clone().add(ea(M,.48,.71-x*.056));o0(r,f,g,.026,.015);for(let v=-8;v<=8;v++)h(g,M+v*.123,.69-.003*v*v,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=We(2770714907);for(let x=6.57;x<8.82;x+=.31)c(nt(x,-1.3,1.38),x,.19,.24,.81);n=We(724199201);const d=nt(11.84,-1.65,1.31);o0(a,nt(11.82,-1.54,.684),d,.14,.109,9);for(let x=0;x<19;x++){const M=x*2.4,g=.63+.15*n(),v=.95-.032*x;let S=d;for(let P=1;P<=20;P++){const A=P/20,k=d.clone().add(ea(M,g*A,v*A-.38*A*A));if(o0(r,S,k,.009,.007,3),P>=3)for(const b of[-1,1])h(k,M+b*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=k}}n=We(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(nt(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=We(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])c(nt(x,-1.43,.68),x,1.39+n()*.38,.29);n=We(1925033327);const p=nt(13.43,2.26,2.57);i(nt(13.75,2.33,0),p,[nt(13.04,2.37,3.15),nt(13.79,2.13,2.96),nt(13.39,1.76,3.34)]);const u=kt({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=io;const m=new xt(s.build(),u);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[x,M,g]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const v=new xt(M.build(),g);v.name=x,v.castShadow=v.receiveShadow=!0,o.add(v)}return o.userData.dispose=()=>{o.removeFromParent();for(const x of o.children)x instanceof xt&&x.geometry.dispose();u.dispose()},o}const ga=Kt(N0(0,0),[22.77,45.73]),ns=(e,t=0)=>$(ga,e,-t);function _o(e,t){const[o,n]=ot(ga,e,t);return[o,-n]}const Ro=e=>.85-.04*Ys((e-2)/42,0,1),qo=[1.35,2.8],As=qo[0]-.38,wa=e=>{const t=Ys((1.56-e)/.56,0,1);return qo[0]-(qo[0]-As)*t*t},b1=(e,t)=>Zt(e)-.39*Ys((t-1)/4.3,0,1);function Wi(e,t){const[o,n]=_o(e,t);if(!(o<-2||o>53||n<-2.4||n>10.5)){if(o>44){const[s,r]=Da(e,t);if(s>=wa(r)&&s<=qo[1]&&r>=1&&r<=5.3)return b1(s,r);if(s<=0&&Math.abs(r)<=1)return Ro(o)}if(n<=1.85||go(e,t)[0]<=2&&o<2)return Ro(o)}}function ji(e,t){const[o,n]=_o(e,t);if(o<-1.45||o>53||n<-1.83||n>10.5)return!1;if(o<47.75&&n<1.72)return!0;if(o<2){const[a,h]=go(e,t);return a<2.35&&Math.abs(h)<.77}if(o<44)return!1;const[s,r]=Da(e,t);return s<=.05&&Math.abs(r)<.76||s>wa(r)+.2&&s<qo[1]-.2&&r>.65&&r<5.05}const ko=.5,Xo=uo.steps.end+.65;function Li(e,t){const o=[],n=([W,he],we)=>[W,we,he],s=(W,he,we)=>n($(e,W,he),we),r=(W,he,we)=>n($(t,W,he),we),a=uo.steps.width/2,h=uo.steps.risers[0],l=uo.steps.end,c=vs.planter.ring,i=n(c[5],0),f=n(c[4],0),d=n(c[3],0),p=s(h,-a,0),u=s(l,-a,ko),m=s(Xo,-a,ko),x=s(Xo,a,ko),M=r(Rt.end,Rt.across[1],ko),g=r(Rt.end,1.05,ko),v=[-139.4,ko,99.8],S=[-141.1,0,99.8],P=s(Xo+1.6,-a,0),A=(W,he,we,me)=>o.push([W,he,we],[W,we,me]);A(p,u,v,i),o.push([i,v,f],[f,v,d]),o.push([d,v,g]),A(u,m,S,v),o.push([m,P,S],[S,g,v]);const k=n(yo(x0,-1),Zt(x0)),b=34.18,E=n(yo(b,-1),Zt(b)),I=n(yo(b,-1.45),0);o.push([S,k,g],[S,I,k],[k,I,E]),A(d,g,M,r(.62,Rt.across[1],0));const B=s(l,a,ko),Y=s(Xo,1.6,0);A(u,B,x,m),A(m,x,s(Xo+1.6,a,0),P),A(B,x,Y,s(h,a,0)),o.push([x,Y,s(Xo+1.6,a,0)]);const N=o.map(([W,he,we])=>{const me=he[0]-W[0],L=he[2]-W[2],H=we[0]-W[0],oe=we[2]-W[2],ae=me*oe-L*H,je=he[1]-W[1],Je=we[1]-W[1],vt=(L*Je-je*oe)/ae,_t=(je*H-me*Je)/ae,Ut=Math.hypot(vt,1,_t),n0=[vt/Ut,1/Ut,_t/Ut];return{a:W,b:he,c:we,dx:me,dz:L,ex:H,ez:oe,det:ae,normal:n0}});return{height(W,he){if(!(W<-146||W>-135||he<87||he>102))for(const{a:we,b:me,c:L,dx:H,dz:oe,ex:ae,ez:je,det:Je}of N){const vt=((W-we[0])*je-(he-we[2])*ae)/Je,_t=((he-we[2])*H-(W-we[0])*oe)/Je;if(vt>=-1e-8&&_t>=-1e-8&&vt+_t<=1+1e-8)return(1-vt-_t)*we[1]+vt*me[1]+_t*L[1]}},draw(W){for(const{a:he,b:we,c:me,det:L,normal:H}of N){const oe=ae=>W.vertex(ae,H,ae[0],ae[2]);W.tri(oe(he),oe(L<0?we:me),oe(L<0?me:we))}}}}const Na=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Fi=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ni=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Vi=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],y1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Ui=Fi;function On(e){const[t,o,n,s]=qr(e);return(r,a,h=0)=>{if(r<t-h||r>n+h||a<o-h||a>s+h)return!1;if(Po(r,a,e))return!0;if(h>0){for(let l=0,c=e.length-1;l<e.length;c=l++)if(p1(r,a,...e[c],...e[l])<h)return!0}return!1}}function M1(e){const t=e.water,o=Pa.area(t.map(([s,r])=>new b0(s,r)));if(!Number.isFinite(o)||!o||t.some(([s,r],a)=>{const[h,l]=t[(a+1)%t.length],[c,i]=t[(a+2)%t.length];return h===s&&l===r||c===s&&i===r}))throw Error("Invalid water outline: "+e.id);const n=o<0?[...t].reverse():t;return{...e,water:n,wet:On(n),apron:On(e.deck)}}const Ia=M1({id:"north",centre:[-176.66,20.09],water:Ui,deck:Ni,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ca=M1({id:"middle",centre:[-128.57,91.95],water:Vi,deck:y1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),$i=Ia.wet,Bi=Ca.wet;function nn(e,t){return Ia.apron(e,t)||Ca.apron(e,t)}function z1(e){function t(n,s){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=s,e.fill()}function o(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:t,edge:o}}function Hi(e,{deck:t,water:o}){e.save();const{draw:n,edge:s}=z1(e);n(t,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(o,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let Va;const S1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function k1(){if(Va)return Va;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const o=1024/24,{draw:n,edge:s}=z1(t);for(const[a,h,l,c]of[[0,-189,8,Ia],[1024,-141,80,Ca]]){if(t.save(),t.beginPath(),t.rect(a,0,1024,1024),t.clip(),t.setTransform(o,0,0,o,a-h*o,-l*o),t.lineJoin="round",!a){const i=Tn.surfaces.find(f=>f.id==="north-pool-lawn");n(i.outline,"#004000");for(const f of Tn.surfaces)if(f.finish==="crazy-paving"){f.outline&&n(f.outline,"#400000");for(const d of f.lines??[]){t.beginPath();for(const[p,u]of d)t.lineTo(p,u);s(f.width,"#400000")}}}Hi(t,c),t.restore()}const r=new Aa(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=$s,Va=r,r}const[Ua,Yn]=C0.gateway.points,js=Kt(C0.lane.from,[C0.lane.to[0]-C0.lane.from[0],C0.lane.to[1]-C0.lane.from[1]]),Vs=Kt(Ua,[Yn[0]-Ua[0],Yn[1]-Ua[1]]),P1=-ot(Vs,js.ox,js.oz)[1]/(Vs.cx*js.ax+Vs.cz*js.az),z0=Kt($(js,P1,0),[Vs.cx,Vs.cz]),mt=Kt(R0.foot,[R0.toward[0]-R0.foot[0],R0.toward[1]-R0.foot[1]]),Pt=.6,_0=R0.end,L0=R0.risers,{foot:$a,toward:Xn}=uo.steps,Zs=Kt($a,[Xn[0]-$a[0],Xn[1]-$a[1]]),M0=Kt(Ho.axis.origin,Ho.axis.along),An={id:"elena-south",name:"Calle Elena (south)",pts:[Ho.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},K0=Kt(Rt.foot,[Rt.toward[0]-Rt.foot[0],Rt.toward[1]-Rt.foot[1]]),A1=Li(Zs,K0),En=15.8,Ps=[-154.45,99.4],xa=$(K0,En,0),i0=Kt(Ps,[xa[0]-Ps[0],xa[1]-Ps[1]]),H0=Math.hypot(xa[0]-Ps[0],xa[1]-Ps[1]),E1={id:"eva-west",name:"Calle Eva",pts:[An.pts[3],Rt.foot,$(K0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},T1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ps],hw:.85,front:2.3,walk:[0,99],kind:2},to=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[C0.lane.from,C0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},An,T1,E1],Fe=Kt(I0.frame.origin,I0.frame.along),$0=I0.frame.length,at=I0.frame.halfWidth,Le=I0.level.rise,Eo=Le+2.65,fo=.087,Hs=.94,cs=.94,Es=I0.doors.map(e=>{const t=Math.max(e.along,I0.level.rampLength+cs+.26+e.width/2),o=e.width/2+.26+cs/2;return{...e,along:t,bays:[t-o,t+o]}});function rn(e,t,o=0){return Math.abs(t)<=at+Hs-o&&Es.some(n=>n.side*t>0&&n.bays.some(s=>Math.abs(s-e)<cs/2-o))}const ta=Cs.points.map(([e,t])=>ot(Fe,e,t)),c0={a0:$0,a1:(ta[0][0]+ta[1][0])/2,hw:Math.abs(ta[0][1]-ta[1][1])/2},Oi={a0:-1.6},k0={a0:c0.a1,a1:c0.a1+5,hw:1.7,path:.95},v0=Kt([-170.75,68.45],[.3,.954]),eo=1.15,j0=7.4,Yt=1.45,ao=Pt+2.85,cn=[-176.66,20.09],ln=[-128.57,91.95],Yi=-.16,Mt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},W0=[{id:"walk-apron",f:Fe,a0:Oi.a0,a1:.02,c0:-at,c1:at,kind:1,y:0},{id:"walkway",f:Fe,a0:0,a1:$0,c0:-at,c1:at,kind:2,y:Le},{id:"walk-court",f:Fe,a0:c0.a0,a1:c0.a1,c0:-c0.hw,c1:c0.hw,kind:2,y:Le},{id:"miguel",f:v0,a0:0,a1:j0,c0:-Yt,c1:Yt,kind:2,y:Pt},{id:"junction",f:Kt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Fe,a0:k0.a0,a1:k0.a1-.5,c0:-.95,c1:k0.path,kind:1,y:Le},{id:"miguel-return",f:i0,a0:-.25,a1:H0,c0:-1.27,c1:1.27,kind:2,y:Pt}];function Xi(e,t){if(e<0)return 0;const{rampAcross:o,rampLength:n,risers:s}=I0.level;return t>o[0]?Math.min(1,e/n)*Le:Le*s.filter(r=>e>=r).length/s.length}function Zi(e,t){return e<0?0:e>=Rt.end?.5+(Pt-.5)*Math.min(1,(e-Rt.end)/(En-Rt.end)):t>=Rt.across[0]&&t<=Rt.across[1]?.5*Rt.risers.filter(o=>e>=o).length/Rt.risers.length:.5*e/Rt.end}function q1(e,t){const o=Lr(e,t);if(o!==void 0)return o;const n=_r(e,t);if(n!==void 0)return n;const s=$r(e,t);if(s!==void 0)return s;const r=Wi(e,t);if(r!==void 0)return r;const[a,h]=ot(Fe,e,t);if(a>=0&&a<=$0&&Math.abs(h)<=at)return Xi(a,h);if(rn(a,h))return Le+fo;if(a>$0&&a<=c0.a1&&Math.abs(h)<=c0.hw||a>c0.a1&&a<=k0.a1+.3&&Math.abs(h)<=k0.hw+.3)return Le;const[l,c]=ot(Zs,e,t);if(l>=0&&l<=uo.steps.end&&Math.abs(c)<=uo.steps.width/2)return ko*uo.steps.risers.filter(v=>l>=v).length/uo.steps.count;const i=A1.height(e,t);if(i!==void 0)return i;const[f,d]=ot(mt,e,t);if(f>0&&Math.abs(d)<2.2)return f>=_0?Pt:d>=R0.across[0]?Pt*L0.filter(v=>f>=v).length/L0.length:Pt*f/_0;const[p,u]=ot(K0,e,t);if(p>=0&&p<En+1.1&&Math.abs(u)<1.1)return Zi(p,u);const[m,x]=ot(i0,e,t);if(m>-.5&&m<=H0&&Math.abs(x)<1.4)return Pt;const[M,g]=ot(v0,e,t);return M>-1&&M<j0+1&&Math.abs(g)<2||Bo(T1,e,t).d<2?Pt:0}function Bo(e,t,o){let n={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],h=e.pts[r+1],l=h[0]-a[0],c=h[1]-a[1],i=Math.hypot(l,c);let f=((t-a[0])*l+(o-a[1])*c)/(i*i);f=Math.max(0,Math.min(1,f));const d=a[0]+l*f,p=a[1]+c*f,u=Math.hypot(t-d,o-p);u<n.d&&(n={d:u,s:s+f*i,side:Math.sign(l*(o-a[1])-c*(t-a[0]))}),s+=i}return n}function U0(e,t,o,n=0){const[s,r]=ot(e.f,t,o);return s>=e.a0-n&&s<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function t0(e,t,o,n,s){return[$(e,t,n),$(e,o,n),$(e,o,s),$(e,t,s)]}function Ki(e,t){const o=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],r=e.pts[n+1],a=r[0]-s[0],h=r[1]-s[1],l=Math.hypot(a,h),c=a/l,i=h/l,f=-i*t,d=c*t,p=.02;if(o.push([[s[0]-c*p+f,s[1]-i*p+d],[r[0]+c*p+f,r[1]+i*p+d],[r[0]+c*p-f,r[1]+i*p-d],[s[0]-c*p-f,s[1]-i*p-d]]),n>0){const u=[];for(let m=0;m<16;m++){const x=m/16*Math.PI*2;u.push([s[0]+Math.cos(x)*t,s[1]+Math.sin(x)*t])}o.push(u)}}return o}function oo(e,t,o,n){const s=t.map(([r,a,h])=>[r,n??a-o,h]);if(s.some((r,a)=>!(r[1]<t[a][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(s[r],s[a],t[a],t[r])}}function ba(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const o=t.length-1;for(let f=1;f<=o;f++){const d=t[f-1],p=t[f];for(let u=0;u<4;u++){const m=(u+1)%4;e.quad(d[u],d[m],p[m],p[u])}}const[n,s,r,a]=t[0];e.quad(a,r,s,n);const[h,l,c,i]=t[o];e.quad(h,l,c,i)}function Zn(e,t){ba(e,t.map(({left:o,right:n,base:s,top:r})=>{if(!(r>s)||o[0]===n[0]&&o[1]===n[1])throw Error("Wall needs positive height and width");return[[o[0],s,o[1]],[o[0],r,o[1]],[n[0],r,n[1]],[n[0],s,n[1]]]}))}function hn(e,t,o,n,s,r=[]){if(!(n>o))throw Error("Wall needs positive thickness");const a=[s,...r].map((f,d)=>{const p=f[0],u=f.at(-1);u&&p[0]===u[0]&&p[1]===u[1]&&(f=f.slice(0,-1));const m=ua(f);if(!m)throw Error("Empty wall contour");return m>0==(d===0)?f:[...f].reverse()}),h=([f,d],p)=>{const[u,m]=$(t,f,p);return[u,d,m]},l=a.map(f=>f.map(([d,p])=>new b0(d,p))),c=Pa.triangulateShape(l[0],l.slice(1)),i=a.flat();for(const f of[-1,1]){const d=e.vertexCount,p=[t.cx*f,0,t.cz*f];for(const u of i)e.vertex(h(u,f<0?o:n),p,...u);for(const[u,m,x]of c)f>0?e.tri(d+u,d+m,d+x):e.tri(d+u,d+x,d+m)}for(const f of a)f.forEach((d,p)=>{const u=f[(p+1)%f.length];e.quad(h(d,o),h(u,o),h(u,n),h(d,n))})}const Ji=()=>kt({key:"eva-mat",surface:`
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
}`}),Qi=()=>kt({key:"eva-cover",surface:`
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
}`});function D1(e,t,o){const n=We(2708),s=e(kt({key:"eva-leaf",params:{side:io},translucency:!0,surface:`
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
}`})),r=e(t.bark),a=new j(0,1,0),h=b=>b.toArray();function l(b,E,I,B=I*.65){B=Math.max(B,.0035);const Y=E.clone().sub(b).normalize(),N=Y.clone().cross(Math.abs(Y.y)>.96?new j(1,0,0):a).normalize(),W=Y.clone().cross(N),he=I>.036?8:3;let we=b.clone().addScaledVector(N,I),me=E.clone().addScaledVector(N,B);for(let L=1;L<=he;L++){const H=Math.PI*2*L/he,oe=N.clone().multiplyScalar(Math.cos(H)).addScaledVector(W,Math.sin(H)),ae=b.clone().addScaledVector(oe,I),je=E.clone().addScaledVector(oe,B);r.quad(h(we),h(ae),h(je),h(me)),I>.024&&(r.quad(h(b),h(ae),h(ae),h(we)),r.quad(h(E),h(me),h(me),h(je))),we=ae,me=je}}function c(b,E,I,B,Y,N=0,W=n,he=1){if(I<.001)return;const we=Math.cos(E),me=Math.sin(E),L=b.clone().add(new j(we*I,B,me*I*he)),H=b.clone().lerp(L,.49);H.y+=I*.21,s.seed=N+W();for(const oe of[-1,1]){const ae=H.clone().add(new j(me*Y*oe,-Y*.38,-we*Y*oe*he)),je=b.clone().lerp(L,.81).add(new j(me*Y*oe*.66,I*.08,-we*Y*oe*he*.66));s.quadUV(h(b),h(ae),h(je),h(L),[.5,0],[.5+oe*.5,.48],[.5+oe*.33,.81],[.5,1])}}function i(b,E,I,B=0,Y=1){const N=n()*6;for(let W=0;W<I;W++){const he=E*(.51+.6*n());c(b,N+W*2.4,he,he*(n()*1.9-.96),he*(B?.43:.24),B,n,Y)}}function f(b,E,I,B,Y=0){const N=r.idx.length,W=s.idx.length;for(let he=0;he<B*(.55+o*.45);he++){const we=he*2.4,me=I*Math.sqrt(n()),L=b.clone().add(new j(Math.cos(we)*me,E*(.5+n()*.51),Math.sin(we)*me));l(b,L,.009,.003);for(let H=1;H<=3;H++)i(b.clone().lerp(L,H/3),.089+I*.13,6);Y&&n()<.23&&i(L,.048,7,Y)}b.x>As-I-.12&&b.x<qo[1]+I+.12&&b.z>1&&(r.idx.length=N,s.idx.length=W)}for(const[b,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=b;I<E;I+=.14)f(new j(I,Zt(I)+.05,1.31),.35+n()*.059,.137,9);for(let I=b+.51;I<E;I+=1.26+n()*.75)f(new j(I,Zt(I)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=b;I<E;I+=.26)f(new j(I,b>32?.66:Zt(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function d(b,E,I,B,Y){const N=b.clone().add(new j(Math.cos(E)*I,I*(.31+n()),Math.sin(E)*I));if(b.x<22?(B===3&&(N.y+=.76*I),N.z=Math.max(-1.24,Math.min(N.y<2.98?-.99:.72,N.z))):N.z=Math.max(-3.19,Math.min(-2.28,N.z)),Y>.035){const W=b.clone().lerp(N,.43);W.y-=.09*I,W.x+=.11*I*Math.sin(E),l(b,W,Y,Y*.83),l(W,N,Y*.83,Y*.64)}else l(b,N,Y,Y*.64);if(B)for(let W=0;W<3;W++)d(N,E+W*2.1+n(),I*.66,B-1,Y*.56);else{const W=b.x<22?.315:.263;for(let he=0;he<4;he++)i(b.clone().lerp(N,.25*(he+1)),W,9)}}const p=new j(31.47,.82,-3.05),u=e(t.pot);for(let b=0;b<20;b++){const E=(I,B,Y)=>[p.x+Math.cos(I*Math.PI/10)*B,Y,p.z+Math.sin(I*Math.PI/10)*B];u.quad(E(b,.18,.82),E(b,.265,1.24),E(b+1,.265,1.24),E(b+1,.18,.82)),u.quad(E(b,.27,1.19),E(b,.27,1.26),E(b+1,.27,1.26),E(b+1,.27,1.19)),e(t.soil).quad(E(b,0,1.24),E(b+1,.27,1.24),E(b+1,.27,1.24),E(b,.27,1.24))}const m=new j(31.31,2.14,-2.91);l(p,m,.042);for(let b=0;b<8;b++)d(m,b*2.4,.23+.03*b,1,.018);f(new j(31.47,1.21,-3.05),.32,.21,14);const x=new j(17.34,.87,-1.31),M=new j(17.04,2.73,-1.03),g=new j(17.37,1.63,-1.26),v=[[x,.135],[x.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(M,.22),.099],[M,.078]];for(let b=0;b<12;b++){let E=function(I,B){const[Y,N]=v[I],W=B*Math.PI/6;return h(Y.clone().add(new j(Math.cos(W)*N,0,Math.sin(W)*N)))};for(let I=1;I<v.length;I++)r.quad(E(I-1,b),E(I,b),E(I,b+1),E(I-1,b+1));r.quad(h(M),E(4,b+1),E(4,b+1),E(4,b))}for(const b of[-1,1]){const E=g.clone().lerp(M,b<0?.39:.68),I=E.clone().add(new j(b*.24,.32,.055)),B=I.clone().add(new j(b*.46,.43,.19));l(E,I,.069,.054),l(I,B,.057,.039),d(B,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)d(M,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)d(M,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const E=new j(8.97+n()*.77,.83,-2.98+n()*.5),I=E.clone().add(new j(n()*.48-.24,1.1+n(),n()*.54-.27));l(E,I,.094,.063);for(let B=0;B<9;B++){const Y=.5+b*.82+B*Math.PI+.24*n(),N=I.clone().add(new j(Math.cos(Y)*n()*.83,.32+n()*.76,Math.sin(Y)*n()*.87));l(I,N,.03,.015);const W=.29+n()*.73,he=.53+n()*.91,we=.213+n()*.14;s.seed=.18+n()*.77;const me=Math.cos(Y),L=Math.sin(Y);for(const H of[-1,1]){let oe=N,ae=N.clone().add(new j(L*.005*H,0,-me*.005*H));for(let je=1;je<=9;je++){const Je=je/9,vt=we*Math.pow(Math.sin(Math.PI*Je),.56),_t=.24*Math.sin(Je*Math.PI),Ut=N.clone().add(new j(me*W*Je,he*Je+_t,L*W*Je)),n0=Ut.clone().add(new j(L*vt*H,-vt*(.35+.27*Math.sin(Je*11+b)),-me*vt*H)),e0=(je-1)/9;if(je===1||je===9||(B+3*b+je*2+H)%13!==0)s.quadUV(h(oe),h(Ut),h(n0),h(ae),[.5,e0],[.5,Je],[.5+.5*H,Je],[.5+.5*H,e0]);else{const jt=ae.clone().lerp(n0,.8);s.quadUV(h(oe),h(Ut),h(jt),h(ae),[.5,e0],[.5,Je],[.5+.5*H,Je],[.5+.5*H,e0])}oe=Ut,ae=n0}}}}const S=We(2706);function P(b){let E=b;const I=3+Math.floor(S()*5);for(let B=0;B<I;B++){const Y=E.clone().add(new j(S()*.13-.065,-.108,-.027));l(E,Y,.008,.006);for(let N=0;N<6;N++){const W=.086+S()*.105;c(Y,N*2.4+B,W,W*(S()-.72),W*.32,0,S)}E=Y}}function A(b,E,I,B,Y=1){const N=(he,we,me,L=0)=>i(he,we,me,L,Y),W=b.clone().lerp(E,.68);b.x>33&&W.set(34.25,2.98,-2.12),W.x-=.16,l(b,W,.032),l(W,E,.024);for(let he=0;he<6;he++){const we=.28+.12*he,me=b.clone().lerp(W,we),L=he%2?1:-1,H=me.clone().add(new j((.09+n()*.21)*L,.21+n()*.19,(b.z>0?-.06:.06)*Y));for(let oe=1;oe<=3;oe++){const ae=me.clone().lerp(H,oe/4),je=ae.clone().add(new j(L*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*Y));l(ae,je,.005,.002),N(je,.165,6),B&&he>2&&n()<.42&&N(je,.065,6,B)}l(me,H,.009),N(H,.177,9),N(me,.126,6)}for(const he of[-1,1]){let we=E;for(let me=1;me<=12;me++){const L=E.clone().addScaledVector(I,me*he/12);L.y+=.13*Math.sin(me*.75)+.16*Math.sin(me*.49+b.x)-.095*n(),l(we,L,.014),L.z>3&&L.x>7.45&&L.x<14.2&&me%2===0&&P(L);for(let H=0;H<6;H++){const oe=L.clone().add(new j(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*Y));l(L,oe,.004),N(oe,.194,8),N(L.clone().lerp(oe,.49),.154,5),B&&n()<.71&&N(oe,.099,9,B)}we=L}}}for(const[b,E,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new j(b,Zt(b),E),new j(b,Zt(b)+2.06,E-.04),new j(b===16.63?1.34:b===22?1.02:1.81,0,0),I);A(new j(27.6,.94,.94),new j(27.6,2.78,.935),new j(.78,0,0),1,.165),A(new j(28.87,.86,-1.22),new j(28.68,3.68,-1.19),new j(1.49,0,0),1),A(new j(33.73,.66,-2.05),new j(34.33,3.38,-.89),new j(0,0,1.32),1),A(new j(11.27,.77,-5.43),new j(11.24,2.67,-4.58),new j(0,0,1.68),1),A(new j(24.05,.63,1.69),new j(24.09,2.74,2.16),new j(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const E=new j(b,.68,-2.03);for(let I=0;I<13;I++)c(E,I*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const E=new j(b,Zt(16.3)+.295,-1.13);for(let I=0;I<9;I++)c(E,I*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const E=new j(b,.65,4.1);l(E,E.clone().addScaledVector(a,2.54),.048);for(let I=0;I<10;I++)f(E.clone().addScaledVector(a,.236*I),.36,I>7?.12:.23,13)}const k=new j(17.86,3.17,3.82);l(new j(18,.65,3.82),k,.103,.082);for(let b=0;b<14;b++){const E=b*2.4,I=Math.cos(E),B=Math.sin(E);let Y=k;for(let N=1;N<=17;N++){const W=N/17,he=k.clone().add(new j(I*W*1.43,2.37*W-(1.1+b*.128)*W*W,B*W*1.43));l(Y,he,.013*(1-W*.8));for(const we of[-1,1])c(he,E+we*1.24,.38*Math.sin(Math.PI*W)+.04,-.215*W,.032);Y=he}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new j(b,Zt(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new j(b,Zt(b)+.05,1.47+E*.125),.25+n()*.13,.092,7)}const ec=`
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
`,[tc,oa]=Ss,oc=`
  vec2 offsetMP=wp.xz-vec2(${qe(Go.ox)},${qe(Go.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${qe(Go.ax)},${qe(Go.az)})),
               dot(offsetMP,vec2(${qe(Go.cx)},${qe(Go.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${qe(Ms.paving.along[0])} && mp.x<${qe(Ss[0].a)} &&
       mp.y>=${qe(Ms.paving.across[0])} && mp.y<=${qe(Ms.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ss.map(({a:e,b:t,l:o,r:n,t:s,s:r})=>`
    if(mp.x>=${qe(e)} && mp.x<${qe(t)}) bounds=mix(vec2(${qe(o)},${qe(s)}),vec2(${qe(n)},${qe(r)}),(mp.x-${qe(e)})/${qe(t-e)});`).join("")}
    bool apron=mp.x>=${qe(La.along[0])} && mp.x<${qe(La.along[1])} && mp.y<${qe(La.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${qe(on.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${qe(oa.a)} && mp.x<${qe(oa.b)})
        right=mix(${qe(tc.s)},right,smoothstep(${qe(oa.a)},${qe(oa.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${qe(on.columns)}*pitch/(right-bounds.x),mp.x-${qe(Ss[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,sc=new F0(Fe.ox,Fe.oz,Fe.ax,Fe.az),I1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Kn(e=new Ye(1,1,1),t="stucco"){return kt({key:t,uniforms:{uTint:{value:e},uWalkF:{value:sc},uStains:ut.uStains},surface:I1+`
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
}`})}const C1=`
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
`;function ac(){const{risers:e,stepAcross:t}=I0.level;return kt({key:"painted",surface:I1+C1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${qe(mt.ax)},${qe(mt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${qe(mt.ox)},${qe(mt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${qe(L0[0])} : (course < 1.5 ? ${qe(L0[1])} : ${qe(L0[2])});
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
}`})}const G1=`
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
`;function nc(e){return kt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:k1()}},surface:G1+m1+Cr+`
uniform vec4 uLaneA[${h0.segments}]; uniform vec4 uLaneB[${h0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${h0.rectangles}]; uniform vec4 uRectB[${h0.rectangles}]; uniform vec4 uRectC[${h0.rectangles}];
uniform vec4 uMatA[${h0.mats}];
${S1}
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
  for (int i = 0; i < ${h0.segments}; i++) {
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
  for (int i = 0; i < ${h0.rectangles}; i++) {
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
    kind=eva.x<${qe(Lt.ramp.end)} && eva.y>=${qe(Lt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${qe(Lt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${qe(B0.miguelInset)};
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
    float pitch = upperEva ? ${qe(Lt.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${qe(B0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${qe(B0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${h0.mats}; i++) {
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
  ${ec}
  ${oc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function rc(e="terracotta"){return kt({key:e,surface:G1+`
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
}`})}function ic(){return kt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function cc(){return kt({key:"roof",surface:`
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
}`})}function sa(e=new Ye(.28,.14,.07),t="timber"){return kt({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${qe(Le+fo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function fn(e,t){return kt({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function lc(){return kt({key:"glass",physical:!0,surface:`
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
}`})}function hc(){const e=kt({key:"awning",surface:`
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
}`});return e.side=io,e}function Ba(e="leaves",t=.55){const o=kt({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return o.side=io,o}function ya(e=new Ye(.2,.15,.11),t="bark"){return kt({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function fc(){return kt({key:"pot",surface:`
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
}`})}function Ma(e=null,t=new Ye(.78,.78,.74),o="ceramic"){return kt({key:o,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function dc(){return kt({key:"coping",surface:`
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
}`})}function uc(){return kt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function pc(){return kt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function mc(){return kt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function vc({centre:e,depths:t,steps:o}){return kt({key:"water",uniforms:{uBasin:{value:new F0(...e,...t)},uFlight:{value:o?new F0(...o.start,...o.forward):new F0},uBend:{value:new j(...(o==null?void 0:o.bend)??[0,0],o!=null&&o.bend?2:o?1:0)}},physical:!0,surface:`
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
}`})}function gc(){return kt({key:"pooltile",physical:!0,surface:`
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
}`})}function Jn(e=6){return kt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function wc(){const e=kt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=io,e}function hs(e,t){return kt({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function xc(){return kt({key:"coir",surface:`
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
  float mid = across > 0. ? ${qe(Es.find(e=>e.side>0).bays[1])}
                          : ${qe(Es.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${qe(at+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${qe(Le+fo+.019)}) < .002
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
}`})}function bc(){return kt({key:"soilmound",surface:`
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
}`})}function yc(e,t,o){const n=e.painted,s=e.ironBlack,r=e.timberDark;o(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),o(s,33.15,33.4,.193,.21,1.76,1.8),o(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),o(e.brass,33.24,33.29,.193,.21,1.615,1.65),ba(t(n),Array.from({length:25},(i,f)=>{const d=-5.22+f*.052,p=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,p,d],[11.36,p,d],[11.36,2.69,d]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;o(r,11.51,11.55,f,f+.075,.805,2.73)}o(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){o(n,11.65,11.78,i-.63,i+.63,4,5.92),o(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)o(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);o(n,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,f,d,p,u,m,x){const M=i-d/2,g=i+d/2,v=(A,k,b,E,I,B,Y)=>o(A,k,b,f+(m>0?E:-I),f+(m>0?I:-E),p+B,p+Y),S=x==="gate";S||v(e.glass,M,g,0,.035,0,u);for(const A of[M-.06,g])v(n,A,A+.06,-.012,S?.11:.122,-.04,u+.065);if(v(n,M-.09,g+.09,0,.11,u,u+.085),v(e.terracotta,M-.08,g+.08,0,.14,-.04,0),x==="grille"){for(let A=M;A<=g;A+=.106)v(s,A,A+.016,.118,.134,0,u);for(const A of[0,.19,u*.53,u-.18,u-.025])v(s,M,g,.104,.126,A,A+.024);for(const A of[M,g-.032])v(s,A,A+.032,.035,.14,0,u);v(r,i-.024,i+.024,.034,.06,0,u);return}const P=Math.ceil(d/.088);for(let A=0;A<P;A++){const k=M+A*d/P;v(A%5===1?e.timberBench:r,k,k+d/P-.003,.034,.063,.01,u)}for(const A of[M,i-.024,g-.048])v(r,A,A+.048,.06,.081,0,u);if(S){for(const A of[.01,u-.13])v(r,M,g,.064,.085,A,A+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let A=.07;A<u-.06;A+=.06)v(r,M+.04,g-.04,.061,.09,A,A+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,f,d,1.58,1.55,1,"grille");for(const[i,f,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,f,d,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])o(n,i,f,d-.22,d+.108,6.18,6.36),o(n,i,f,d-.16,d+.045,6.36,6.47);o(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])o(r,i,i+.078,-1.8,-1.38,2.89,2.99);o(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),o(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;o(n,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),o(n,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),o(n,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ba(t(n),Array.from({length:43},(i,f)=>{const d=Math.cos(Math.PI*(1-f/42)),p=30.845+1.155*d,u=3.12-.63*(1-Math.sqrt(1-d*d));return[[p,u,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,u,-1.765]]})),o(e.soil,27.25,27.94,.875,1.035,.82,.961),o(n,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])o(n,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])o(n,i,f,.947,1.08,.41,.91),o(n,i,f,.932,1.08,.91,.938);o(n,31.41,31.91,-3.501,-3.48,1.04,1.42),o(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),o(s,31.95,32.02,-1.88,-1.21,2.95,3.006),o(s,31.85,32.09,-1.46,-1.2,2.86,2.95),o(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),o(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])o(s,i,i+.02,f,f+.02,2.58,2.89);const h=fn(new Ye(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const l=Qi();l.name="cast-lid";const c=t(l);for(let i=0;i<48;i++){let f=function(u,m){const x=29.99+Math.cos(u)*.192;return[x,Zt(x)+m,-.63+Math.sin(u)*.192]};const d=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const u of[1,-1]){const m=u>0?.004:-.01,x=[0,u,0],M=c.vertex([29.99,Zt(29.99)+m,-.63],x,0,0),g=v=>c.vertex(f(v,m),x,.192*Math.cos(v),.192*Math.sin(v));c.tri(M,g(u>0?p:d),g(u>0?d:p))}c.quad(f(d,-.01),f(d,.004),f(p,.004),f(p,-.01))}for(const[i,f,d]of[[0,9.79,-1.06],[0,As,1.06],[qo[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<f;p+=.54){const u=Math.min(f,p+.54);o(n,p,u,d-.06,d+.06,.21,Zt(p)+.114),o(n,p,u,d-.049,d+.049,Zt(p)+.112,Zt(p)+.124)}for(const i of[.45,26.08]){const f=Zt(i);for(let d=0;d<57;d++)o(h,i-.055,i+.055,-1+d*.035,-.982+d*.035,f-.004,f+.007);for(const d of[i-.066,i+.055])o(h,d,d+.011,-1,1,f-.008,f+.008)}for(const[i,f,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=Zt(i)+(i<4?.075:.007);o(h,i-d/2,i+d/2,f-d*.42,f+d*.42,p-.03,p),o(h,i-d*.46,i+d*.46,f-d*.38,f+d*.38,p,p+.004);for(let u=-5;u<=5;u++){const m=i+u*d*.075;o(h,m-.004,m+.004,f-d*.34,f+d*.34,p+.004,p+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=Zt(i),p=i===1.8?2.83:.61;if(o(e.ironGreen,i-.065,i+.065,f-.065,f+.065,d,d+p),o(e.lanternPane,i-.11,i+.11,f-.11,f+.11,d+p-.16,d+p+.042),o(s,i-.133,i+.133,f-.133,f+.133,d+p+.04,d+p+.086),p>1){for(let u=0;u<9;u++){const m=.18-.017*u;o(s,i-m,i+m,f-m,f+m,d+p+.086+u*.02,d+p+.106+u*.02)}o(e.steel,i-.16,i+.16,f-.02,f+.086,d+2.28,d+2.39)}}}const _1=()=>kt({key:"eva-pressed-clay",surface:Ir+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${qe(Lt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${qe(Lt.face.porch)};
  bool tread=face==${qe(Lt.face.tread)};
  float approach=smoothstep(${qe(Lt.blendStart)},${qe(Lt.end)},uv.x);
  float pitch=(porch||tread)?${qe(Lt.porch.pitch)}:${qe(Lt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${qe(Lt.porch.halfJoint)}:mix(${qe(Lt.clay.halfJoint)},${qe(Lt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${qe(Lt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),R1=()=>kt({key:"eva-lime",surface:`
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
}`}),W1=()=>kt({key:"eva-earth",surface:`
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
}`});function Mc(e,t=1,o=!0){const n=new O0;n.name="W2",n.position.set(S0.ox,0,S0.oz),n.rotation.y=Math.atan2(-S0.az,S0.ax);const s=_1(),r=R1(),a=W1(),h=new Map;function l(k){return h.has(k)||h.set(k,new wt),h.get(k)}function c(k,b,E,I,B,Y,N){l(k).box(b,Y,I,E,N,B)}function i(k,b,E,I,B,Y=0,N=!1){const W=[b,...Rs.filter(we=>we>b&&we<E),E];function he(we,me){return[we,Zt(we)+Y,me+(N?X0(we):0)]}for(let we=1;we<W.length;we++){const me=W[we-1],L=W[we];l(k).quadUV(he(me,I),he(me,B),he(L,B),he(L,I),[me,I],[me,B],[L,B],[L,I])}}let f=0;for(const k of Lt.drains)i(s,f,k-Lt.drainHalfWidth,-1,1),i(e.ironBlack,k-Lt.drainHalfWidth,k+Lt.drainHalfWidth,-1,1),f=k+Lt.drainHalfWidth;i(s,f,x0,-1,1,0,!0);const d=k=>{const[b,E]=ot(S0,...$(K0,Lt.ramp.end,-k));return[b,.5,E]};l(s).quadUV([x0,Zt(x0),X0(x0)-1],[x0,Zt(x0),X0(x0)+1],d(1.05),d(-1.05),[x0,-1],[x0,1],[x0+Lt.gate-Lt.ramp.end,1.05],[x0+Lt.gate-Lt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[k,b,E]of[[0,As,3.6],[qo[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,k,b,1,E,.06);for(const[k,b,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,k,b,1,E);for(const I of[k-.11,b])c(r,I,I+.11,1.1,E,.25,Zt(I)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,Zt(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(k,b,E,I,B=2){c(r,k,b,E,I,0,Zt((k+b)/2)+B)}p(2.9,3.12,3.6,10.1);for(const k of[6.5,10.84,15.19])p(k,k+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[k,b]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,k,b,-1.5,-1,0,Zt(k)+.29);const I=Zt(k)+.29;c(a,k+.066,b-.066,-1.5+.01,-1.078,I,I+.022),c(r,k,b,-1.078,-.992,I,I+.067);for(const B of[k,b-.066])c(r,B,B+.066,-1.5,-1.078,I,I+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(k,b,E,I,B,Y,N=Lt.face.tread){const W=l(e.terracotta),he=[[k,Y,E],[k,Y,I],[b,Y,I],[b,Y,E]],we=he.map(([L,,H])=>[L,B,H]);W.quad(we[3],we[2],we[1],we[0]);for(let L=0;L<4;L++){const H=(L+1)%4;W.quad(we[L],we[H],he[H],he[L])}const me=l(s);me.seed=N,me.quadUV([k,Y,E],[k,Y,I],[b,Y,I],[b,Y,E],[k,E],[k,I],[b,I],[b,E]),me.seed=Lt.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,Lt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const m=(k,b)=>[k,Zt(k)+b,X0(k)-1],x=(k,b)=>[[30.82,b,-1.8],m(30.82,k),m(32,k),[32,b,-1.8]];oo(l(e.painted),x(0,.805),0,.32);const M=Ji();M.name="porch-mat",oo(l(M),x(.015,.82),.015);for(const[k,b,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(Y,N)=>[Y,Zt(Y),N],B=Y=>X0(Y)-1;l(s).quadUV(I(k,E),I(k,B(k)),I(b,B(b)),I(b,E),[k,E-X0(k)],[k,-1],[b,-1],[b,E-X0(b)])}function g(k,b,E,I,B,Y){const N=(W,he)=>[W,Zt(W)+B,he];oo(l(Y),[N(k,I),N(k,X0(k)-1-E),N(b,X0(b)-1-E),N(b,I)],0,.25)}const v=34.18,S=(k,b)=>[k,Zt(k)+.19,b];g(32.08,v-.08,0,-2.27,.17,r),oo(l(a),[S(32.08,-2.27),S(32.08,X0(32.08)-1.081),S(v-.08,X0(v-.08)-1.081),S(v-.08,-2.27)],.02);for(const k of[32,v-.08])g(k,k+.08,0,-2.27,.24,r);const P=(k,b)=>[k,Zt(k)+.24,X0(k)-1-b];oo(l(r),[P(32.08,.081),P(32.08,0),P(v-.08,0),P(v-.08,.081)],.07),g(v,x0,0,-1.96,.17,r),p(34.18,x0,-2.32,-1.91,2.27);const A=x0-32.94;l(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(s,29.5,x0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ba(l(e.painted),Array.from({length:31},(k,b)=>{const E=24.82+b*.047,I=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,I,.98],[E,I,1.32],[E,2.66,1.32]]}));for(const k of[24.9,26.02])c(r,k,k+.11,.986,1.31,.32,2.69);for(const[k,b]of[[24.24,24.9],[26.13,28.42]])c(r,k,b,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),yc(e,l,c),o&&D1(l,e,t);for(const[k,b]of h){const E=new xt(b.build(),k);E.name=k===s?"W2-clay":k===r?"W2-lime":k===a?"W2-earth":"W2-"+(Object.keys(e).find(I=>e[I]===k)??(k.name||"leaves")),E.castShadow=E.receiveShadow=!0,n.add(E)}return n}function zc(e,t){const o=new O0;o.name="W2-planting",o.position.set(S0.ox,0,S0.oz),o.rotation.y=Math.atan2(-S0.az,S0.ax);const n=new Map;D1(a=>(n.has(a)||n.set(a,new wt),n.get(a)),e,t);const s=new Set(Object.values(e)),r=Array.from(n,([a,h])=>{const l=new xt(h.build(),a);return l.name="W2-"+(Object.keys(e).find(c=>e[c]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,o.add(l),l});return n.clear(),o.userData.dispose=()=>{o.removeFromParent();for(const a of r)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},o}function Ha(e,t,o,n,s,r=s*.86){const[a,h]=$(t,o,n);return{id:e,x:a,z:h,angle:Math.atan2(t.az,t.ax),along:s,across:r}}const{along:aa,across:na}=I0.pebbleMat,j1={id:"B0",lanes:to,rectangles:W0,mats:[Ha("walkway",Fe,(aa[0]+aa[1])/2,(na[0]+na[1])/2,(aa[1]-aa[0])/2,(na[1]-na[0])/2),Ha("inner",i0,4.85,0,.76),Ha("miguel",v0,4.9,0,.8)]};function Oa(e){return{value:new F0(e.ox,e.oz,e.ax,e.az)}}function Sc(e){const t=xi(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:Oa(K0),uSouth:Oa(M0),uGateway:Oa(z0),uDeck:{value:new F0(Mt.x0,Mt.x1,Mt.z0,Mt.z1)}}}function es(e,t){const o=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...o)-t,x1:Math.max(...o)+t,z0:Math.min(...n)-t,z1:Math.max(...n)+t}}function L1(e){return es(e.flatMap(({x0:t,x1:o,z0:n,z1:s})=>[[t,n],[o,s]]),0)}const Io={cervantes:zn(0),west:N0(2,0),eva:yo(0),east:yo(x0),south:Ao(0,0),alberto:N0(ws,0)},rs=[{id:"B0",bounds:Ws,joins:["cervantes","east","south","alberto"],surface:j1},{id:"E1",bounds:es([Io.alberto,N0(qa,0)],6),joins:["alberto"]},{id:"W1",bounds:es([Io.west,Io.cervantes,N0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:es([ns(-2,-2),ns(-2,10.5),ns(53,-2),ns(53,10.5),Io.west,Io.eva],3),joins:["west","eva"]},{id:"W2",bounds:es([Io.eva,Io.east],4),joins:["eva","east"]},{id:"MP2",bounds:es(Ss.flatMap(({a:e,b:t,l:o,r:n,t:s,s:r})=>[Ao(e,o),Ao(e,s),Ao(t,n),Ao(t,r)]),4),joins:["south"]}],Ls=L1(rs.map(e=>e.bounds)),kc={x0:-245,x1:-75,z0:-35,z1:135},F1=L1([kc,Zr,es([[Ls.x0,Ls.z0],[Ls.x1,Ls.z1]],12)]),Pc=rs.flatMap(e=>e.surface?[e.surface]:[]);function Ac(e,t,o){const n=[{id:"W1",build:()=>Ri(t,o)},{id:"W2",build:()=>zc(t,o)}],s=new Set(rs.map(a=>a.id));if(s.size!==rs.length)throw Error("Duplicate section ID");for(const[a,[h,l]]of Object.entries(Io)){const c=rs.filter(i=>i.joins.includes(a));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||l<i.z0||l>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:h})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const l=rs.find(d=>d.id===a).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function f(d,p,u){const m=Math.hypot(Math.max(0,l.x0-d,d-l.x1),Math.max(0,l.z0-p,p-l.z1));if(!c&&m<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(u?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(a,h,l=!1){let c=!1;for(const i of r)i.update(a,h,l)&&(c=!0);return c},dispose(){for(const a of r)a.release()}}}function Ec(){const e=In.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;In.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function Tc(e,t,o,n){const s=n??Ls,r=n??F1,a=new j((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const h=a.clone().addScaledVector(t,200);e.position.copy(h),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(h),l.lookAt(a),l.updateMatrixWorld(!0);const c=l.matrixWorldInverse.copy(l.matrixWorld).invert(),i=n?[n]:rs.map(E=>E.bounds);let f=1/0,d=-1/0,p=1/0,u=-1/0;const m=new j;for(const E of i)for(const I of[E.x0-3,E.x1+3])for(const B of[E.z0-3,E.z1+3])for(const Y of[n?-4:-.5,8])m.set(I,Y,B).applyMatrix4(c),f=Math.min(f,m.x),d=Math.max(d,m.x),p=Math.min(p,m.y),u=Math.max(u,m.y);let x=1/0,M=-1/0;for(const E of[r.x0,r.x1])for(const I of[r.z0,r.z1])for(const B of[n?-4:-1,14])m.set(E,B,I).applyMatrix4(c),x=Math.min(x,-m.z),M=Math.max(M,-m.z);l.left=f,l.right=d,l.bottom=p,l.top=u,l.near=Math.max(.5,x-5),l.far=M+5,l.updateProjectionMatrix();const g=d-f,v=u-p,S=o/Math.max(g,v),P=Math.min(o,Math.max(256,Math.ceil(g*S/64)*64)),A=Math.min(o,Math.max(256,Math.ceil(v*S/64)*64));e.shadow.mapSize.set(P,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const k=l.far-l.near,b=Math.max(g,v)/o;return e.shadow.bias=-.05/k,e.shadow.normalBias=b*2.6,e.shadow.radius=1,ut.uPcss.value.set(k,b,2*Math.tan(.265*Math.PI/180),14),{range:k,texelM:b}}const Qn="villacana-pilot-settings-v2";class e1{constructor(t={}){ke(this,"value");ke(this,"listeners",[]);let o={};try{o=JSON.parse(localStorage.getItem(Qn)??"{}")}catch{}this.value={...Nn,...o,...t},this.value.quality in as||(this.value.quality=Nn.quality)}set(t,o){if(this.value[t]!==o){this.value[t]=o;try{localStorage.setItem(Qn,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function qc(){const{scene:e}=await new J1().loadAsync(mr("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Fo.x,Fo.soil-.012,Fo.z),e.rotation.y=Fo.turn*Math.PI/180,e.traverse(t=>{var s;if(!(t instanceof xt))return;const o=t.material,n=o.name==="banana-leaf";t.material=kt({key:o.name,params:{side:io,map:o.map,alphaTest:o.alphaTest},translucency:n,alphaTest:o.alphaTest,uniforms:{uAtlas:{value:o.map},uGlow:{value:o.emissiveMap??o.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(o.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),t.castShadow=t.receiveShadow=!0,(s=o.normalMap)==null||s.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=o.emissiveMap)==null?void 0:r.dispose()}),o.dispose()}),e}const Fs=29.04,is=Kt(C0.lane.to,[C0.lane.to[0]-C0.lane.from[0],C0.lane.to[1]-C0.lane.from[1]]),N1=.0101,co=.742,Dc=(e,t)=>$(is,-e+N1*t,t);function Ic(e,t){if(Math.abs(e-is.ox)>2.1||Math.abs(t-is.oz)>2.1)return!1;const[o,n]=ot(is,e,t),s=-o+N1*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function Cc(e){const t=(o,n,s,r)=>{const a=r.map(([h,l])=>Dc(h,n*l));n<0&&a.reverse(),o.horizontal(a,s);for(let h=0;h<a.length;h++){const[l,c]=a[h],[i,f]=a[(h+1)%a.length];o.quad([l,-.012,c],[i,-.012,f],[i,s,f],[l,s,c])}};for(const o of[1,-1]){const n=o>0,s=n?5.91:1.67,r=n?7.34:1.81,a=co,h=.886,l=h-.006;t(e.painted,o,n?.5:.208,[[a,a],[s,a],[s,h],[h,h],[h,r],[a,r]]),n?t(e.coir,o,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,r],[l,r]]):t(e.coir,o,.138,[[l,l],[s,l],[s,r],[l,r]])}}function Gc(e){const[,t,o]=to.find(h=>h.id==="cervantes").pts,n=Kt(t,[o[0]-t[0],o[1]-t[1]]),s=(h,l,c,i,f,d,p)=>{const[u,m,x,M]=t0(n,l,c,-f,-i),g=([v,S],P)=>[v,P,S];h.quad(g(M,d),g(x,d),g(x,p),g(M,p)),h.quad(g(m,d),g(u,d),g(u,p),g(m,p)),h.horizontal([u,m,x,M],p)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Q0(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Q0(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=$(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function _c(e){const t=new wt,o=(r,a,h,l,c,i)=>{const[f,d]=$(is,-(r+a)/2,(h+l)/2);t.obox(f,d,is.ax,is.az,a-r,l-h,c,i)};t.seed=-1,o(.768,1.205,-co,co,-.006,.0015),t.seed=0,o(.9,1.06,-co,co,.0015,.003),t.seed=1,o(.9,.914,-co,co,.003,.006),o(1.046,1.06,-co,co,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;o(.914,1.046,Math.max(-co,a-.008),Math.min(co,a+.008),.003,.006)}const n=kt({key:"elena-corner-drain",surface:`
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
}`}),s=new xt(t.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Q0(e,t,o,n,s,r,a){e.horizontal(t0(t,n,s,r,a),o,!1)}function Rc(e){const{from:t,to:o}=C0.lane,n=Kt(t,[o[0]-t[0],o[1]-t[1]]),s=(A,k,b,E,I,B,Y)=>{const[N,W]=$(n,(k+b)/2,(E+I)/2);A.obox(N,W,n.ax,n.az,b-k,I-E,B,Y)},r=(A,k,b,[E,I,B,Y],[N,W,he,we])=>{s(A,E,I,B,Y,k,b),E<N&&Q0(A,n,k,E,N,B,Y),W<I&&Q0(A,n,k,W,I,B,Y),B<he&&Q0(A,n,k,N,W,B,he),we<Y&&Q0(A,n,k,N,W,we,Y)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:l}=C0.gardenWindow,c=-1.5-l/2,i=-1.5+l/2,f=a+h;s(e.timberDark,19.675,19.715,c,i,a,f);for(let A=0;A<24;A++){const k=a+A*h/24;s(e.timberDark,19.713,19.73,c+.025,i-.025,k,k+h/24-.007),A>0&&Q0(e.timberDark,n,k,19.715,19.73,c+.025,i-.025)}s(e.painted,19.66,19.84,c-.045,i+.045,a-.075,a-.021),Q0(e.painted,n,a-.075,19.68,19.84,c-.045,i+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let A=0;A<=6;A++){const k=c+.02+A*(l-.04)/6;s(e.ironG,19.782,19.802,k-.009,k+.009,a,f)}for(const A of[a+.05,f-.055]){s(e.ironG,19.798,19.822,c,i,A,A+.023);for(const k of[c+.02,i-.02])s(e.ironG,19.672,19.8,k-.012,k+.012,A,A+.023)}const d=$(n,18.55,1.16),p=$(n,19.55,.819),u=p[0]-d[0],m=p[1]-d[1],x=Math.hypot(u,m);e.painted.obox((d[0]+p[0])/2,(d[1]+p[1])/2,u/x,m/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Q0(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const M=(A,k,b,E,I)=>s(A,19.78-k,19.78+k,.954-E,.954+E,b,I);M(e.ironB,.081,2.04,.081,2.066),M(e.ironB,.129,2.292,.129,2.316),M(e.ironB,.032,2.36,.032,2.431);const g=(A,k,b,E,I,B)=>{const Y=(N,W,he,we=0)=>{const me=N%4<2?1:-1,L=(N+1)%4<2?1:-1,[H,oe]=$(n,19.78+me*W-L*we,.954+L*W+me*we);return[H,he,oe]};for(let N=0;N<4;N++)if(A.quad(Y(N,b,k),Y(N+1,b,k),Y(N+1,I,E),Y(N,I,E)),B)for(const W of[N,N+1]){const he=W===N?B:-B,we=Y(W,b+.002,k),me=Y(W,b+.002,k,he),L=Y(W,I+.002,E,he),H=Y(W,I+.002,E);he>0?e.ironB.quad(we,me,L,H):e.ironB.quad(me,we,H,L)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((d[0]+p[0])/2+.15*n.cx,(d[1]+p[1])/2+.15*n.cz,u/x,m/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=Fs,S=(A,k,b,E,I,B,Y)=>s(A,v+k,v+b,E,I,B,Y);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),Q0(e.painted,n,.055,v-.63,v+.63,1.57,2.02),r(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Q0(e.terra,n,1.365,v-.475,v+.475,1.805,1.925),Q0(e.stucco,n,1.81,v-.565,v+.565,2.04,2.415),r(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const A of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,A,A+.018);for(const k of[-.548,.548])S(e.ironG,k-.01,k+.01,1.615,1.932,A,A+.018)}const P=(A,k,b)=>{const[E,I]=$(n,v+A,k);return[E,b,I]};for(let A=0;A<11;A++){const k=(A-5)*.109,b=A%2===1,E=(B,Y)=>{const N=b?20:1,W=(he,we)=>{const me=Math.PI*(4*he/N+we/2+.25);return P(k+.013*Math.cos(me),1.608+.013*Math.sin(me),B+(Y-B)*he/N)};for(let he=0;he<N;he++)for(let we=0;we<4;we++)e.ironG.quad(W(he,we),W(he+1,we),W(he+1,we+1),W(he,we+1))};if(!b){E(.4,2.409);continue}E(.4,1.526),E(1.654,2.409);const I=(B,Y,N)=>{const W=Math.PI*B/8;return P(k+(.045+Y)*Math.cos(W),N,1.59+(.069+Y)*Math.sin(W))};for(let B=0;B<16;B++){for(const Y of[1.598,1.618]){const N=Y===1.618?B:B+1,W=2*B+1-N;e.ironG.quad(I(N,.008,Y),I(W,.008,Y),I(W,-.008,Y),I(N,-.008,Y))}for(const Y of[-.008,.008]){const N=Y<0?B:B+1,W=2*B+1-N;e.ironG.quad(I(N,Y,1.618),I(W,Y,1.618),I(W,Y,1.598),I(N,Y,1.598))}}}Cc(e),Gc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Wc(e,t){const o=new wt,n=(a,h,l,c,i,f)=>{const[d,p]=$(t,Fs+a,(l+c)/2);o.obox(d,p,t.ax,t.az,h,c-l,i,f)};o.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){o.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const l=Fs+a;h>1.404&&Q0(o,t,h,l-.172,l+.172,1.852,1.896)}for(let h=0;h<22;h++){o.seed=1+h+(a>0?22:0);const l=1.456+.039*h+(h>=11?.052:0),c=(f,d,p)=>{const[u,m]=$(t,Fs+a+f*.174,1.852+d);return[u,l+p,m]},i=(f,d,p,u)=>o.quad(c(1,f,d),c(-1,f,d),c(-1,p,u),c(1,p,u));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=kt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${t.ax},${t.az});
  vec2 p = wp.xz - vec2(${t.ox},${t.oz});
  float u = dot(p,lane) - ${Fs};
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
}`}),r=new xt(o.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function jc(e,t){const{from:o,to:n}=C0.lane,s=Kt(o,[n[0]-o[0],n[1]-o[1]]);Wc(e,s),_c(e);const r=(S,P,A)=>{const[k,b]=$(s,S,P);return new j(k,A,b)},a=We(2461),h=new wt,l=[],c=[],i=new j(0,1,0),f=(S,P,A,k)=>{const b=P.clone().sub(S).normalize(),E=new j(-s.cx,0,-s.cz).cross(b).normalize(),I=b.clone().cross(E),B=(W,he,we)=>{const me=we*Math.PI/3;return W.clone().addScaledVector(E,he*Math.cos(me)).addScaledVector(I,he*Math.sin(me)).toArray()},Y=S.clone().addScaledVector(b,-A*.55),N=P.clone().addScaledVector(b,k*.55);for(let W=0;W<6;W++)h.quad(B(Y,A,W),B(Y,A,W+1),B(N,k,W+1),B(N,k,W))},d=(S,P)=>{f(S,P,.007,.002);for(let A=0;A<9;A++){const k=S.clone().lerp(P,.2+.1*A),b=A*2.4+a()*.5,E=new j(Math.cos(b),a()-.53,Math.sin(b)).normalize(),I=new $o().setFromUnitVectors(i,E);I.multiply(new $o().setFromAxisAngle(i,a()*Math.PI));const B=.061+.047*a();l.push(new A0().compose(k,I,new j(B,B,B))),c.push(new Ye(.066,.147,.031).multiplyScalar(.58+a()*.83))}},p=(S,P,A)=>{const k=new Os(S),b=6*(S.length-1),E=k.getPoints(b),I=new j(-s.cx,0,-s.cz),B=E.map((Y,N)=>{const W=k.getTangent(N/b),he=I.clone().cross(W).normalize(),we=W.clone().cross(he),me=Et.lerp(P,A,N/b)*(1+.06*Math.cos(1.2*N));return Array.from({length:10},(L,H)=>{const oe=H*Math.PI/5+.016*N,ae=me*(1+.09*Math.cos(3*oe+.13*N));return Y.clone().addScaledVector(he,ae*Math.cos(oe)).addScaledVector(we,ae*Math.sin(oe)).toArray()})});for(let Y=1;Y<B.length;Y++){const N=B[Y-1],W=B[Y];for(let he=0;he<10;he++)h.quad(N[he],N[(he+1)%10],W[(he+1)%10],W[he])}return E},u=r(28.33,1.875,1.015),m=p([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),u,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[p([u,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of x)for(let P=0;P<7;P++){const A=S[Math.round((S.length-1)*(.13+.14*P))],k=new j((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);d(A,A.clone().add(k).addScaledVector(new j(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const P=18.65+.1*S,A=Math.max(1.04,1.32-.341*(P-18.55)),k=r(P,A,.15),b=r(P,A,.35+a()*.09);f(k,b,.016,.011);for(let E=0;E<11;E++){const I=E*2.4+a()*.3,B=r(P+.105*Math.cos(I),A+.15*Math.sin(I),.43+a()*.21);d(k.clone().lerp(b,.35+.065*E),B)}}const M=new ro;M.setAttribute("position",new a0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),M.setAttribute("uv",new a0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),M.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),M.computeVertexNormals();const g=new bn(M,t.leaves,l.length);l.forEach((S,P)=>{g.setMatrixAt(P,S),g.setColorAt(P,c[P])});const v=new xt(h.build(),t.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const S of[v,g])S.castShadow=S.receiveShadow=!0,e.add(S)}function Lc(e,t){const o=We(2446),n=t(e.bark),s=t(kt({key:"e1-garden",params:{side:io},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Pn(o,.65,(d,p,u,m,x)=>o0(n,d,p,u,m,x),(d,p,u,m,x,M,g)=>{const v=new j(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),S=d.clone().add(new j(Math.cos(p)*u,x-M,Math.sin(p)*u)),P=d.clone().lerp(S,.48);P.y+=M*.26,s.seed=g,s.quad(T0(d),T0(P.clone().add(v)),T0(S),T0(P.sub(v)))}),{pollardedTree:a,floweringShrub:h,lantern:l}=Gn.furtherNorthLawn,c=nt(a.s,a.o,It+1.78);o0(n,nt(a.s,a.o,It),c,.21,.16,9);for(let d=0;d<7;d++){const p=nt(a.s+.48*Math.cos(d*2.4),a.o+.46*Math.sin(d*2.4),It+2.25+o()*.44);o0(n,c,p,.11,.064,8),r.shrub(p,d,.42,.21)}r.shrub(nt(h.s,h.o,It),h.s,h.height,h.radius,1.2);for(const d of[-1,1])r.climber(nt(104.2+d*.83,-4.35,It),nt(104.2+d*.76,-4.38,1.43),nt(104.2+d*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);o0(i,nt(l.s,l.o,It),nt(l.s,l.o,l.height+It),.048,.033,10),o0(i,nt(l.s,l.o,l.height+It),nt(l.s,l.o,l.height+It+.08),.09,.2,8),o0(t(e.ceramicWhite),nt(l.s,l.o,l.height+It+.08),nt(l.s,l.o,l.height+It+.35),.15,.21,8),o0(i,nt(l.s,l.o,l.height+It+.35),nt(l.s,l.o,l.height+It+.55),.26,.017,8);const f=t(e.timberGreen);for(const d of Gn.candelabraCacti.items){const p=nt(d.s,d.o,.88);o0(n,nt(d.s,d.o,-.36),p,d.trunkRadius,d.trunkRadius*.68,9);for(let u=0;u<22;u++){const m=u*2.4,x=(.12+.32*o())*d.spread,M=d.s+Math.cos(m)*x,g=d.o+Math.sin(m)*x*.68,v=nt(M,g,1.5+o()*.61),S=nt(M,g,d.height-.9*o());o0(f,p,v,.105,.086,6),o0(f,v,S,.091,.045,6);const P=nt(M+.19*Math.cos(m),g+.19*Math.sin(m),v.y+.35);o0(f,v,P,.071,.056,6),o0(f,P,nt(M+.19*Math.cos(m),g+.19*Math.sin(m),S.y-.26),.055,.027,6)}}return r}const Fc=()=>kt({key:"e1-clay",surface:m1+`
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
}`});function Nc(e,t){const o=new O0;o.name="E1";const n=new Map;function s(u){return n.has(u)||n.set(u,new wt),n.get(u)}function r(u,m,x){const[M,g]=N0(u,m);return[M,x,g]}function a(u,m,x,M,g,v,S,P=S){oo(s(u),[r(m,M,S),r(m,g,S),r(x,g,P),r(x,M,P)],0,v)}const h=s(t),l=[[ws,0],[ws+.5,-.012],[90.8,-.012],[93.1,It-.014],[128,It-.014],[130,0]];for(let u=1;u<l.length;u++){const[m,x]=l[u-1],[M,g]=l[u];h.quad(r(m,-6,0),r(m,-5,x),r(M,-5,g),r(M,-6,0)),h.quad(r(m,-5,x),r(m,2,x),r(M,2,g),r(M,-5,g)),h.quad(r(m,2,x),r(m,3,0),r(M,3,0),r(M,2,g))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Fc();a(c,ws,Gs,-.95,.95,-.4,0),a(c,Gs,Ns,_s,.95,-.4,0,It);for(const[u,m]of[Gs,Qo[1],Qo[0]].entries()){const x=[Qo[1],Qo[0],Ns][u],M=ps((m+x)/2,-.4);a(e.stucco,m,x,-.95,_s,-.4,M-.032);const g=u===2?x:x-.085;a(c,m,g,-.95,_s,M-.032,M),g<x&&a(e.junctionStone,g,x,-.95,_s,M-.032,M)}a(c,Ns,96.6,-.95,.95,-.4,It),a(c,94.6,96.6,-2,-.95,-.4,It),a(c,96.6,128,-.95,.95,-.4,It),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,It);const i=_a.gardenWall;a(e.stucco,...fs(i.s),-4.76,-4.54,-.4,It+i.heightStart,It+i.heightEnd),a(e.stucco,...fs(i.s),-4.23,-4.07,-.4,It+.15,It+.38),a(e.stucco,ws,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ps(93,.6));for(const u of[83.5,90]){a(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)a(e.timber,u-.45+m*.114,u-.344+m*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const m=i.door.s-.575+u*.048,x=M=>Math.sqrt(Math.max(0,M*M-(m+.024-i.door.s)**2));a(e.painted,m,m+.048,-4.55,-4.46,It,It+1.58+x(.58)),Math.abs(m+.024-i.door.s)<.46&&a(e.timberDark,m,m+.047,-4.47,-4.44,It,It+1.49+x(.46))}const f=Lc(e,s);for(const u of l1.planters){const[m,x]=u.s;if(m<71||x>qa)continue;const[M,g]=[...u.o].sort((P,A)=>P-A),v=P=>Math.max(ps(P,M),ps(P,g),ps(P,.5))+u.height,S=[m,Gs,...Qo.slice().reverse(),x].filter(P=>P>=m&&P<=x);for(let P=1;P<S.length;P++){const A=S[P-1],k=S[P];a(e.painted,A,k,M,g,-.4,v(A),v(k));const b=Math.min(.055,(g-M)*.2);a(e.soil,A+.025,k-.025,M+b,g-b,-.38,v(A)+.006,v(k)+.006);const E=u.height>.3||u.id==="cervantes-alberto-corner-bed";E&&u.coping!=="brick"&&a(e.foliageCore,A+.008,k-.008,M+.074,g-.074,Math.min(v(A),v(k)),v(A)+.89,v(k)+.89);const I=Math.ceil((k-A)/.5);for(let B=0;B<I;B++){const Y=(B+.5)/I,N=A+(k-A)*Y,W=nt(N,(M+g)/2,v(A)*(1-Y)+v(k)*Y);f.shrub(W,N,u.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(g-M)*.4),E?0:1.25)}}u.coping==="brick"&&a(e.terracotta,m,x,M-.015,M+.135,v(m),v(m)+.038)}const d=_a.seatPillar;a(e.stucco,...fs(d.s),-1.8,-.95,-.4,It+d.seatHeight),a(e.stucco,...fs(d.s),-1.8,-1.37,It+d.seatHeight,It+d.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,It+d.pillarHeight,It+d.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,It+.54,It+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,It+.57,It+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,It+1.15,It+1.36);const p=_a.brickSteps;for(let u=0;u<p.risers;u++){const m=-.95-u*.28,x=It+p.totalRise*(u+1)/p.risers;a(e.painted,...fs(p.s),m-.28,m,-.4,x-.036);for(let M=0;M<6;M++){const g=p.s[0]+M*.126;a(e.terracotta,g,g+.124,m-.28,m+.015,x-.036,x)}}a(e.terracotta,...fs(p.s),-2.18,-1.79,-.4,It+p.totalRise);for(const[u,m]of n){const x=new xt(m.build(),u);x.receiveShadow=!0,x.castShadow=u!==t,x.name="E1-"+u.name,o.add(x)}return o}function fs(e){return[e[0],e[1]]}function Vc({x0:e,x1:t,z0:o,z1:n}){const s=new Wo([[e,-n],[e,-o],[t,-o],[t,-n]].map(([r,a])=>new b0(r,a)));return s.holes.push(new vr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[h,l]=N0(r,a);return new b0(h,-l)}))),new gr(s).rotateX(-Math.PI/2)}function Uc(e){const t=new O0;t.name="D2";const o=kt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new wt),n.get(g)}function r(g,v,S=Ro(g)){const[P,A]=ns(g,v);return[P,S,A]}const a=[[-70,2],[-2,2],[..._o(...N0(2,-1.03))],[..._o(...N0(2,1.03))],[2,6.49],[44,6.49],[..._o(...yo(0,-1))],[..._o(...yo(0,1))],[..._o(...yo(0,3.6))],[51,2],[105,2]];for(let g=1;g<a.length;g++){const[v,S]=a[g-1],[P,A]=a[g];s(o).quadUV(r(v,-2.4),r(P,-2.4),r(P,A),r(v,S),[v,-2.4],[P,-2.4],[P,A],[v,S]),s(e.stucco).quad(r(v,S),r(P,A),r(P,A,0),r(v,S,0))}function h(g,v,S,P,A,k,b){const[E,I]=ns((v+S)/2,(P+A)/2);s(g).obox(E,I,ga.ax,ga.az,S-v,A-P,k,b)}for(let g=-70;g<105;g++){const v=Ro(g);h(e.painted,g,g+1,-2.46,-2.19,0,v+.12),h(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),h(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const l=We(2269),c=new bn(new so(1,1),e.foliageCore,352),i=new wr;for(let g=0;g<16;g++){const v=-64+g*11+l()*3,S=6+l()*5;h(e.bark,v-.17,v+.17,-5.78,-5.44,0,S);for(let P=0;P<22;P++){const A=P*2.4,[k,b]=ns(v+Math.min(2.4,P*.23)*Math.sin(A),-5.6+Math.min(2.4,P*.23)*Math.cos(A));i.position.set(k,S-1.6+l()*3.6,b),i.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),i.rotation.set(.22*l(),A,.33*l()),i.updateMatrix(),c.setMatrixAt(g*22+P,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(r(g,-35,-.12),r(v,-35,-.12),r(v,48,-.12),r(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(r(g,2),r(v,2),r(v,6.5),r(g,6.5));for(const g of[-69,103])h(e.lawn,g-1,g+1,2,14,0,.78),h(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=Ro(g);if(h(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const S=P=>Ro(P)-.23*Ys((35.5-P)/16,0,1);oo(s(e.lawn),[r(g,6.58,v+.04),r(g+1,6.58,Ro(g+1)+.04),r(g+1,9.1,S(g+1)),r(g,9.1,S(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=_o(g,v),P=6.78,A=Ro(S);h(e.stucco,S-.14,S+.14,P-.14,P+.14,A-.04,A+.052);const k=(b,E,I,B)=>h(b,S-E,S+E,P-E,P+E,A+I,A+B);k(e.ironBlack,.1,0,.29),k(e.ironBlack,.049,.27,2.65),k(e.ironBlack,.17,2.65,2.72),k(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const E of[-.14,.14])h(e.ironBlack,S+b-.013,S+b+.013,P+E-.013,P+E+.013,A+2.72,A+3.09);k(e.ironBlack,.2,3.09,3.15),k(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(E,I,B)=>{const[Y,N]=N0(E,I*g);return[Y,B,N]},S=g<0?-2:2,P=v(2,1.08,.87),A=v(6.4,1.1,.94),k=r(S,6.49,.89),b=r(S,2,.87);if(g>0){const E=v(6.4,2.22,.938);oo(s(e.lawn),[P,k,E,A],0,0)}else oo(s(e.lawn),[b,P,A,k],0,0)}const[f,d]=qo,p=s(_1());function u(g,v,S=b1(g,v)){const[P,A]=yo(g,v);return[P,S,A]}const m=s(e.painted),x=s(W1()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<M.length;g++){const v=M[g-1],S=M[g],P=wa(v),A=wa(S);if(p.quadUV(u(P,v),u(A,S),u(d,S),u(d,v),[P,v],[A,S],[d,S],[d,v]),S<=3.6){const k=(b,E)=>u(b,E,.88-.001*b);x.quad(k(As,v),k(As,S),k(A,S),g===1?k(A,S):k(P,v))}for(const[k,b]of[[P-.1,A-.1],[d,d]]){const E=(I,B)=>u(I,B,.93);m.quad(E(k,v),E(b,S),E(b+.1,S),E(k+.1,v)),m.quad(u(k,v,0),u(b,S,0),E(b,S),E(k,v)),m.quad(E(k+.1,v),E(b+.1,S),u(b+.1,S,0),u(k+.1,v,0)),g===1&&m.quad(u(k,v,0),E(k,v),E(k+.1,v),u(k+.1,v,0)),g===M.length-1&&m.quad(E(b,S),u(b,S,0),u(b+.1,S,0),E(b+.1,S))}}oo(s(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),oo(s(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(f-.1,5.3,.83),u(f-.1,3.6,.83)],0,0),s(e.stucco).quad(u(f,5.3),u(f,5.3,0),u(d,5.3,0),u(d,5.3)),x.quad(u(0,3.6,.88),u(0,3.6,0),u(f-.1,3.6,0),u(f-.1,3.6,.88)),x.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[g,v]of n){const S=new xt(v.build(),g);S.name="D2-"+g.name,S.receiveShadow=!0,S.castShadow=g!==o&&v!==p,t.add(S)}return t}function $c(e,t,o,n){const s=e.outline,r=s.length;function a(g,v){return s.map(([S,P],A)=>{const k=s[(A+r-1)%r],b=s[(A+1)%r],[E,I]=Ao(S-g*Math.sign(b[1]-k[1]),P+g*Math.sign(b[0]-k[0]));return[E,v,I]})}const h=e.height,l=e.wall,c=h-.052,i=a(.012,0),f=a(.012,h-.04),d=a(0,h-.04),p=a(0,h),u=a(l,h),m=a(l,c);function x(g,v,S){for(let P=0;P<r;P++){const A=(P+1)%r;g.quad(v[P],S[P],S[A],v[A])}}x(t,i,f),x(o,f,d),x(o,d,p),x(o,p,u),x(t,u,m);function M(g,v,S){const P=v.map(A=>g.vertex(A,[0,S,0],A[0],A[2]));for(const[A,k,b]of Pa.triangulateShape(v.map(([E,,I])=>new b0(E,I)),[]))g.tri(P[A],P[S>0?b:k],P[S>0?k:b])}return M(n,m,1),M(t,i,-1),c}function Bc(e,t,o,n){const{width:s,bottom:r,height:a,projection:h,bars:l,mid:c,frame:i}=e;function f(m,x,M,g,v,S,P){const A=(k,b)=>{const[E,I]=$(i,c+k,-b);return[E,P,I]};oo(m,[A(x,v),A(x,g),A(M,g),A(M,v)],P-S)}const d=s/2,p=h,u=r+a;f(n,-d-.07,d+.07,0,p+.035,r-.055,r),f(t,-d,d,0,.038,r,u);for(const m of[-d,0,d])f(t,m-.025,m+.025,.038,.073,r,u);for(let m=r+.045;m<u-.05;m+=.088)for(const x of[-1,1]){const M=x*d/2;f(t,M-d/2+.028,M+d/2-.028,.038,.06,m,m+.078)}for(let m=0;m<l;m++){const x=-d+m*s/(l-1);f(o,x-.012,x+.012,p-.012,p+.012,r,u)}for(const m of[-1,1]){const x=m*d;f(o,x-.012,x+.012,p/2-.012,p/2+.012,r,u);for(const M of[r+.04,r+.48,u-.1])f(o,x-.016,x+.016,.065,p-.012,M,M+.03)}for(const m of[r+.04,r+.48,u-.1])f(o,-d-.025,d+.025,p+.012,p+.04,m,m+.03)}function Hc(e,t){const o=new O0;o.name="MP2";const n=new Map;function s(i){return n.has(i)||n.set(i,new wt),n.get(i)}const r=new wt,a=s("bark");function h(i,f,d,p,u,m,x){const M=new j(Math.cos(f),0,Math.sin(f)),g=new j(-M.z,0,M.x);r.seed=x;const v=(S,P)=>T0(i.clone().addScaledVector(M,d*S).addScaledVector(g,p*P).add(new j(0,u*S-m*S*S-.26*p*Math.abs(P),0)));for(const S of[-1,1])r.quad(v(0,0),v(.48,0),v(.48,S),v(0,S*.03)),r.quad(v(.48,0),v(1,0),v(1,S*.035),v(.48,S))}for(const i of Vr){const f=$c(i,s("stucco"),s("coping"),s("soilMound")),d=i.planting;for(let p=0,u=d.along[0];u<=d.along[1]+1e-6;u+=d.spacing,p++){const m=We(Yo(i.id+"-"+p)),[x,M]=Ao(u,d.across),g=new j(x,f-.009,M);if(d.kind==="mixed"&&p%2)for(let v=0;v<30;v++)h(g,v*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const v=Pn(m,t,(P,A,k,b,E)=>o0(a,P,A,k,b,E),h),S=d.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);v.shrub(g,m()*6.28,d.scale*d.heightScale*(.93+.16*m()),S)}}}for(const i of w1)Bc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const l=kt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=io;function c(i,f,d){const p=new xt(f.build(),d);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,o.add(p)}c("leaves",r,l);for(const[i,f]of n)c(i,f,e[i]);return o.userData.dispose=()=>{o.removeFromParent();for(const i of o.children)i instanceof xt&&i.geometry.dispose();l.dispose()},o}const dn=.026,V1=46,Vo=V1*dn/2;function Oc(e,t){const o=document.createElement("canvas");o.width=1536,o.height=192;const n=o.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new Aa(o);s.colorSpace=yn;const r=Ma(s,new Ye(.95,.94,.89),"W1-letters"),a=[],h=[],l=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}n.fillText(p,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,x]of[[0,1],[1,1],[0,0],[1,0]])a.push(...T0(nt(c+(.5-m)*.079,.968,2.063+(x-.5)*.167))),h.push((i+m)*116/1536,x);const u=i*4;l.push(u,u+2,u+1,u+2,u+3,u+1),c-=.085,i++}const f=new ro;f.setAttribute("position",new a0(a,3)),f.setAttribute("uv",new a0(h,2)),f.setAttribute("aSeed",new a0(new Array(a.length/3).fill(0),1)),f.setIndex(l),f.computeVertexNormals(),r.side=io;const d=new xt(f,r);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function Yc(e,t,o,n){const s=o("ironBlack"),r=o("ironGreen");function a(c,i,f,d){const p=d/2;t("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,f,f+d*1.32);for(const m of[-1,1])for(const x of[-1,1]){const M=nt(c+m*p*.78,i+x*p*.78,f),g=nt(c+m*p,i+x*p,f+d*1.35);o0(s,M,g,.01),o0(s,g,nt(c,i,f+d*1.87),.018)}t("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,f-.014,f+.014),t("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,f+d*1.31,f+d*1.36);const u=(m,x,M)=>T0(nt(c+(m===0||m===3?-x:x),i+(m<2?-x:x),f+d*M));for(let m=0;m<4;m++){const x=(m+1)%4;s.quad(u(x,p*1.15,1.36),u(m,p*1.15,1.36),u(m,.018,1.86),u(x,.018,1.86))}o0(s,nt(c,i,f+d*1.72),nt(c,i,f+d*2.07),.035,.012)}function h(c,i,f,d,p){const u=c-f/2,m=c+f/2;t("painted",u-.055,m+.055,i-.19,i+.08,d-.19,d),t("terracotta",u-.05,m+.05,i-.205,i+.12,d,d+.032),t("painted",u-.07,m+.07,i-.18,i+.08,p,p+.085),t("painted",u-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const x=Math.round(f/.109);for(let M=0;M<=x;M++){const g=u+M*f/x;t("ironGreen",g-.009,g+.009,i-.169,i-.15,d+.03,p)}for(const M of[d+.08,d+.48,d+.56,p-.55,p-.47,p-.04]){t("ironGreen",u-.012,m+.012,i-.178,i-.153,M,M+.021);for(const g of[u,m])t("ironGreen",g-.011,g+.011,i-.16,i+.06,M,M+.021)}}n.forEach(({s:c,face:i,width:f,sill:d,head:p},u)=>{if(u)for(const x of[-1,1]){const M=c+x*f*.25;t("timberBench",M-f*.245,M+f*.245,i+.077,i+.122,d,p);for(const g of[-1,1]){const v=M+g*(f*.25-.032);t("timberDark",v-.029,v+.029,i+.047,i+.079,d,p)}for(let g=d+.09;g<p-.05;g+=.055)t("timberDark",M-f*.25+.061,M+f*.25-.061,i+.064,i+.08,g,g+.043)}if(!u){t("timberBench",c-.405,c+.405,i+.092,i+.122,d,p),t("timber",c-.322,c+.322,i+.07,i+.092,d+.092,p-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,d+.123,p-.128);for(const M of[-1,1]){const g=c+M*.37;t("timberDark",g-.036,g+.036,i+.035,i+.1,d,p)}for(let M=0;M<48;M++){const g=c-.48+M*.02;t("painted",g,g+.02,i-.064,i+.014,d-.15-.045*Math.sin(Math.PI*(M%12)/12),d)}t("terracotta",c-.5,c+.5,i-.052,i+.119,d-.044,d+.011);for(const M of[-1,1]){const g=c+M*(f/2+.055);t("painted",g-.055,g+.055,i-.047,i+.02,d-.14,p+.043)}const x=[[c-Vo,p]];for(let M=0;M<V1;M++){const g=M*dn-Vo,v=c+((M+1)*dn-Vo),S=2.59+.122*Math.cos(5.1*g);x.push([c+g,S],[v,S]),t("painted",c+g,v,.804,1.32,S-.006,S+.065),t("coping",c+g,v,.846,.99,S-.043,S-.005)}x.push([c+Vo,p]),hn(o("stucco"),ss,.985,1.26,x);return}t("stucco",c-f/2,c+f/2,i,i+.047,d,d+.49),t("stucco",c-f/2,c+f/2,i,i+.047,p-.23,p),t("terracotta",c-f/2,c+f/2,i-.02,i+.06,d+.49,d+.515),t("stucco",c-f/2-.035,c+f/2+.035,i-.148,i+.005,0,d-.19),t("painted",c-f/2-.05,c+f/2+.05,i-.175,i-.14,0,.756),h(c,i,f,d,p),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const m=c+.99;t("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),o0(s,nt(m,i,2.56),nt(m,i-.45,2.56),.017);for(let x=0;x<22;x++){const M=g=>nt(m,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));o0(s,M(x*.237),M((x+1)*.237),.008)}for(const x of[.093,.303]){const M=g=>nt(m,i-x+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)o0(s,M(.3*g),M(.3*(g+1)),.006)}a(m,i-.44,2.565,.225)}),Oc(e,t);for(const[c,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,f-.032,f,3.52,3.6),t("stucco",c,i,f-.12,1.93,6.23,6.36),t("coping",c,i,f-.19,f-.12,6.29,6.36);const d=Math.ceil((i-c)/.166);for(let p=0;p<d;p++){const u=c+(p+.5)*(i-c)/d;o0(o("roof"),nt(u,f-.2,6.39),nt(u,1.95,6.54),.083,.071,10)}}o0(o("painted"),nt(19.63,1.046,.59),nt(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),o0(r,nt(19.63,1.046,c),nt(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,f=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,f),t("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),o0(r,nt(9.58,-1.88,1.05),nt(9.58,-1.88,3.58),.057,.034,10),o0(r,nt(9.58,-1.88,1.05),nt(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function l(c,i,f,d,p,u){const m=(g,v)=>T0(nt(g,v,gs(g)+u)),x=[m(i,d),m(i,p),m(f,p),m(f,d)];o(c).quad(x[0],x[1],x[2],x[3]);const M=u<=.005?u+.001:u-.0049;for(let g=0;g<4;g++){const v=x[g],S=x[(g+1)%4];o(c).quad([v[0],v[1]-M,v[2]],[S[0],S[1]-M,S[2]],S,v)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)l("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,f,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-d/2,u=i+d/2,m=c-f/2,x=c+f/2;if(l("ironBlack",m,x,p,u,.003),l(c<15?"coping":"ironGreen",m+.012,x-.012,p+.012,u-.012,.005),c>15){for(let M=p+.025;M<u-.018;M+=.016)l("ironBlack",m+.018,x-.018,M,M+.005,.0065);if(c<29)for(let M=m+.025;M<x-.018;M+=.022)l("ironBlack",M,M+.004,p+.018,u-.018,.0075);for(const M of[-.019,.019])l("ironBlack",c-.01,c+.01,i+M-.015,i+M+.015,.009)}else l("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const t1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Xc(e,t){const o=new O0;o.name="W1";const n=new Map;function s(u){return n.has(u)||n.set(u,new wt),n.get(u)}const r=(u,m,x)=>{const[M,g]=u===Ta?zn(m):N0(u,m);return[M,x,g]},a=(u,m,x,M,g,v,S)=>{if(u==="coping"){oo(s(u),[r(m,M,S),r(m,g,S),r(x,g,S),r(x,M,S)],S-v);return}const[P,A]=N0((m+x)/2,(M+g)/2);v>0&&s(u).quad(r(m,M,v),r(x,M,v),r(x,g,v),r(m,g,v)),s(u).obox(P,A,ss.ax,ss.az,x-m,g-M,v,S)};function h(u,m,x,M=!0){const g=new xt(m.build(),x);g.name=u,g.receiveShadow=!0,g.castShadow=M,o.add(g)}const l=new wt;for(let u=1;u<zs.length;u++){const[m,x]=zs[u-1],[M,g]=zs[u],v=u===4?1.12:1.03;l.quad(r(m,-v,x),r(m,v,x),r(M,v,g),r(M,-v,g));for(const S of[-1,1]){if(S<0&&m===10.1)continue;const P=v*S,A=[r(m,P,0),r(M,P,0),r(M,P,g),r(m,P,x)];S<0&&A.reverse(),s("stucco").quad(A[0],A[1],A[2],A[3])}}const c=s("stucco");l.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(u,m,x,M){c.quad(r(u,m,0),r(u,x,0),r(u,x,M),r(u,m,M))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",l,t,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const m=u<0?-1.08:.99,x=m+.09,M=s("painted"),g=gs(2)+.023,v=gs(6.4)+.023;M.quad(r(2,m,g),r(2,x,g),r(6.4,x,v),r(6.4,m,v));for(const[S,P,A]of[[2,6.4,x],[6.4,2,m]])M.quad(r(S,A,0),r(P,A,0),r(P,A,gs(P)+.023),r(S,A,gs(S)+.023));M.quad(r(2,m,0),r(2,x,0),r(2,x,g),r(2,m,g)),M.quad(r(6.4,x,0),r(6.4,m,0),r(6.4,m,v),r(6.4,x,v))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(u,m,x,M)=>({left:N0(u,m),right:N0(u,x),base:0,top:M});Zn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),Zn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(u,m,x,M){const{s:g,face:v,width:S,sill:P,head:A}=t1[u],k=g-S/2,b=g+S/2,E=u===0?1.26:1.91;u===0?hn(s("stucco"),ss,v,E,[[m,0],[x,0],[x,M],[g+Vo,M],[g+Vo,A],[b,A],[b,P],[k,P],[k,A],[g-Vo,A],[g-Vo,M],[m,M]]):hn(s("stucco"),ss,v,E,[[m,0],[x,0],[x,M],[m,M]],[[[k,P],[b,P],[b,A],[k,A]]]),a("timberDark",k,b,v+.12,v+.18,P,A),u&&a("painted",m,x,v-.05,v,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new xt(new D0(.48,1.05,Fo.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(Fo.x,Fo.soil/2,Fo.z),p.receiveShadow=!0,o.add(p),Yc(o,a,s,t1),o.userData.dispose=()=>{o.removeFromParent(),o.traverse(u=>{var m;u instanceof xt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((m=u.material.map)==null||m.dispose(),u.material.dispose()))})};for(const[u,m]of n)h("W1-"+u,m,e[u]);return o}const Zo=.051;function Zc(e){const t=new O0;t.name="Eva-steps",t.position.set(K0.ox,0,K0.oz),t.rotation.y=Math.atan2(-K0.az,K0.ax);const o=new wt,n=new wt,[s,r]=Rt.across;Rt.risers.forEach((l,c)=>{const i=Rt.risers[c+1]??Rt.end,f=.5*(c+1)/Rt.risers.length,d=f-Zo;o.box(l,0,s,i,d,r),n.box(l,d,s,l+Zo,f,r),n.quad([l+Zo,d,s],[l+Zo,f,s],[i,f,s],[i,d,s]),n.quad([i,d,r],[i,f,r],[l+Zo,f,r],[l+Zo,d,r]),n.quad([i,d,s],[i,f,s],[i,f,r],[i,d,r])});function a(l,c,i){const f=(m,x)=>o.vertex([m,x,l],[0,0,i],m,x),d=f(0,0),p=f(c,0),u=f(c,.5*c/Rt.end);o.tri(d,i>0?p:u,i>0?u:p)}a(-.64,Rt.end,-1),a(s,Rt.risers[0],1);for(const[l,c]of[[-1.05,-.64],[r,1.05]])o.quad([Rt.end,0,l],[Rt.end,0,c],[Rt.end,.5,c],[Rt.end,.5,l]);const h=kt({key:"eva-stone",surface:`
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
}`});for(const l of[new xt(o.build(),e.painted),new xt(n.build(),h)])l.name=l.material===h?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,t.add(l);return t}const za=Qa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Kc="elena-south-lawn-west-wall",Ko=(e,t)=>Kt(e,[t[0]-e[0],t[1]-e[1]]),pa=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Co(e){return(t,o,n,s,r,a,h)=>{const[l,c]=$(e,(o+n)/2,(s+r)/2);t.obox(l,c,e.ax,e.az,Math.abs(n-o),Math.abs(r-s),a,h)}}function Ya(e,t,o,n){for(let s=1;s<t.length;s++){const r=t[s-1],a=t[s];Co(Ko(r,a))(e,-.012,pa(r,a)+.012,-o/2,o/2,0,n)}}function Xa(e,t,o,n,s=!1,r=!1,a){const h=o/2,l=Math.min(.02,h*.68),c=t.map(([p,u])=>new b0(p,u)),i=[],f=(p,u,m=0)=>{const x=[];a!==void 0&&(m=Math.max(m,a-n));const M=(g,v,S,P)=>x.push(e.vertex([p.x-u.y*g,v>0?v+m:0,p.y+u.x*g],[-u.y*S,P,u.x*S],g,v));M(-h,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const S=(g<0?v:5-v)*Math.PI/10;M(g*(h-l+l*Math.cos(S)),n-l+l*Math.sin(S),g*Math.cos(S),Math.sin(S))}M(h,0,1,0),i.push(x)},d=c.length;c.forEach((p,u)=>{const m=p.clone().sub(c[(u+d-1)%d]).normalize(),x=c[(u+1)%d].clone().sub(p).normalize();if(!s&&(u===0||u===d-1)){if(f(p,u===0?x:m,r&&u===0?Pt:0),r&&u===0){const P=ot(mt,p.x,p.y)[0],A=x.x*mt.ax+x.y*mt.az;f(p.clone().addScaledVector(x,(_0-P)/A),x,Pt)}return}const M=Math.atan2(m.cross(x),m.dot(x));if(Math.abs(M)<.001){f(p,x);return}const g=h+.006,v=p.clone().addScaledVector(m,-g*Math.tan(Math.abs(M)/2)),S=v.clone().addScaledVector(new b0(-m.y,m.x),Math.sign(M)*g);for(let P=0;P<=10;P++){const A=M*P/10,k=v.clone().rotateAround(S,A),b=r&&u===1?Pt*ot(mt,k.x,k.y)[0]/_0:0;f(k,new b0(Math.cos(m.angle()+A),Math.sin(m.angle()+A)),b)}}),s&&i.push(i[0]);for(let p=1;p<i.length;p++){const u=i[p-1],m=i[p];for(let x=1;x<u.length;x++)e.tri(u[x-1],u[x],m[x]),e.tri(u[x-1],m[x],m[x-1])}if(!s)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const u=p.map(M=>e.pos.slice(M*3,M*3+3)),m=new j().subVectors(new j(...u[1]),new j(...u[0])).cross(new j().subVectors(new j(...u[u.length-1]),new j(...u[0]))).normalize(),x=u.map(M=>e.vertex(M,[m.x,m.y,m.z],0,M[1]));for(let M=2;M<x.length;M++)e.tri(x[0],x[M-1],x[M])}}function Jc(e){const{s:t,o}=Lo.lamp,n=(r,a)=>$(M0,t+r,o+a),s=(r,a,h=16,l=[0,0])=>{const c=a.map(([f,d])=>Array.from({length:h},(p,u)=>{const m=.081+(f-2.802)*.045/.333,x=(u+.5)*2*Math.PI/h,M=h===4?Math.SQRT2:1,[g,v]=n(d*M*Math.cos(x)+l[0]*m,d*M*Math.sin(x)+l[1]*m);return[g,f,v]})),i=(f,d)=>r.horizontal(c[f].map(([p,,u])=>[p,u]),a[f][0],d);i(0,!1);for(let f=1;f<c.length;f++)for(let d=0;d<h;d++){const p=(d+1)%h;r.quad(c[f-1][d],c[f][d],c[f][p],c[f-1][p])}i(c.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Qc(e,t,o,n,s){const r=new wt;for(const Ve of za)r.horizontal(Ve,.098);const a=new xt(r.build(),t.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,o.add(a);const h=new wt;for(const Ve of Qa.borders){const Dt=Ve.id==="cervantes-elena-lawn-1-curb",Wt=Dt?[za[0][3],...Ve.points]:Ve.points;Xa(h,Wt,.106,.145,!1,Dt)}const l=Qa.regions.find(Ve=>Ve.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const Ve of Ho.planters)Xa(h,Ve.ring,Ve.wall,Ve.height,!0);const c=Kt(m0.origin,m0.along),i=m0.steps[0],[f,d]=ot(mt,...$(c,i.width/2+.07,i.back)),p=.235,u=(m0.bed.height-p)*_0/Pt;Xa(h,[[5.02,.85],[u,.85],[f,.85],[f,d]].map(([Ve,Dt])=>$(mt,Ve,Dt)),.14,p,!1,!0,m0.bed.height);const x=new xt(h.build(),t.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,o.add(x);const M=(Ve,Dt,Wt,P0,pt)=>{const Xt=Co(Ve),p0=Dt-Wt/2,f0=Dt+Wt/2,Tt=Math.sign(pt);for(let Ct=0;Ct<10;Ct++){const R=p0+Wt*Ct/10;Xt(e.timberDark,R,R+Wt/10-.004,pt,pt+Tt*.033,.07,P0)}for(const Ct of[p0-.09,f0])Xt(e.painted,Ct,Ct+.09,pt,pt+Tt*.085,0,P0+.12);Xt(e.painted,p0-.1,f0+.1,pt,pt+Tt*.12,P0,P0+.12),Xt(e.terra,p0-.04,f0+.04,pt,pt+Tt*.2,0,.1),Xt(e.ironB,f0-.17,f0-.08,pt+Tt*.03,pt+Tt*.094,1,1.046)};for(const Ve of va.walls.filter(Dt=>Dt.id.startsWith("elena-south-")))for(let Dt=1;Dt<Ve.points.length;Dt++){const Wt=Ve.points[Dt-1],P0=Ve.points[Dt],pt=Ko(Wt,P0),Xt=pa(Wt,P0),p0=Ve.thickness/2,f0=Co(pt),Tt=Ve.id==="elena-south-mouth-patio-wall"&&Dt===1,Ct=Tt?.765:0,R=Tt?.142:0;if(Tt&&f0(e.painted,0,Xt,-p0,p0,0,R),f0(e.painted,Ct,Xt,-p0,p0,R,Ve.height),f0(e.painted,Ct-.025,Xt+.025,-p0-.03,p0+.03,Ve.height,Ve.height+.065),Tt){const X=p0+.03;e.painted.horizontal([$(pt,Ct-.025,-X),$(pt,Xt+.025,-X),$(pt,Xt+.025,X),$(pt,Ct-.025,X)],Ve.height,!1)}for(const X of Ve.doors){const[se]=ot(pt,X.at[0],X.at[1]);se>0&&se<Xt&&M(pt,se,X.width,X.height,-p0)}for(const X of Lo.climbers.filter(se=>se.wall===Ve.id&&se.segment===Dt-1)){const se=X.side==="west"?1:-1;s.push({p:$(pt,X.from,se*p0),q:$(pt,X.to,se*p0),n:[se*pt.cx,se*pt.cz],top:X.height+.24,base:X.height*.46})}if(Ve.id===Kc&&Dt===1){const X=Lo.sign;[...X.plaques].reverse().forEach((se,fe)=>{const[ye,de]=$(pt,X.from+X.plaqueWidth/2+fe*(X.plaqueWidth+X.gap),-p0);n.push({x:ye,z:de,y:X.y,nx:-pt.cx,nz:-pt.cz,text:se,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const Ve of Lo.facade){const Dt=Co(Ko(Ve.face[0],Ve.face[1]));for(const Wt of Ve.boxes)Dt(e.painted,Wt.along[0],Wt.along[1],-Wt.out[1],-Wt.out[0],Wt.y[0],Wt.y[1])}const g=Ho.planters.find(Ve=>Ve.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),Jc(e);const{wall:v,pergola:S,steps:P}=uo,[A,k]=v.points,b=Ko(A,k);Ya(e.painted,v.points,v.thickness,v.height),Ya(e.painted,v.points,v.thickness+.05,.14),M(b,v.door.along,v.door.width,v.door.height,v.thickness/2);const[E,I]=S.points,B=Ko(E,I),Y=pa(E,I),N=Co(B),W=S.depth/2,he=S.width/2;for(const Ve of[0,Y])N(e.ironG,Ve-he/2,Ve+he/2,-.05,.05,0,S.height),N(e.ironG,Ve-he,Ve+he,-.08,.08,0,.18),N(e.painted,Ve-he,Ve+he,-W,W,S.height-.1,S.height+.04);const we=new Wo;we.moveTo(-.1,0),we.quadraticCurveTo(Y/2,.36,Y+.1,0),we.lineTo(Y+.1,.13),we.quadraticCurveTo(Y/2,.49,-.1,.13),we.closePath();const me=new Jo(we,{depth:.094,bevelEnabled:!1,curveSegments:24});me.rotateY(-Math.atan2(B.az,B.ax));for(const Ve of[-W,0,W-.094]){const Dt=new xt(me,t.painted),[Wt,P0]=$(B,0,Ve);Dt.position.set(Wt,S.height,P0),Dt.castShadow=Dt.receiveShadow=!0,o.add(Dt)}for(let Ve=0;Ve<=12;Ve++){const Dt=Ve/12,Wt=S.height+.105+.18*(1-(2*Dt-1)**2);N(e.timberDark,Dt*Y-.022,Dt*Y+.022,-W-.06,W+.06,Wt,Wt+.05)}const L=vs.planter,H=un;Ya(e.painted,[...H,H[0]],L.wall,L.height),e.coir.horizontal(H,L.height-.025);const oe=Co(Zs);oe(e.painted,0,P.risers[0],-.41,.41,-.04,.005),P.risers.forEach((Ve,Dt)=>{const Wt=P.risers[Dt+1]??P.end,P0=ko*(Dt+1)/P.count;oe(e.painted,Ve,Wt,-.41,.41,0,P0),oe(e.terra,Ve+.065,Wt,-.39,.39,P0,P0+.004)});const ae=Co(K0),je=zo.gatewayAlong,Je=zo.opening/2,vt=.51+zo.height;for(const Ve of[-1,1]){ae(e.painted,je-.15,je+.15,Ve*Je,Ve*(Je+zo.pierWidth),0,vt);for(let Dt=0;Dt<=9;Dt++){const Wt=je-.95+Dt*.09;ae(e.ironG,Wt-.01,Wt+.01,Ve*.816,Ve*.842,.54,vt-.08)}for(const Dt of[.54,.73,1.52,vt-.3,vt-.1])ae(e.ironG,je-.97,je-.12,Ve*.807,Ve*.85,Dt,Dt+.03)}ae(e.painted,je-.15,je+.15,-Je-zo.pierWidth,Je+zo.pierWidth,vt,vt+zo.headHeight),ae(e.painted,je-.2,je+.2,-Je-.33,Je+.33,vt+zo.headHeight,vt+zo.headHeight+.07);const _t=vs.gateway,[Ut,n0]=_t.points,e0=Ko(Ut,n0),jt=Co(e0),$t=Ko(vs.lane.from,vs.lane.to),Jt=-ot($t,...Ut)[1]/(e0.ax*$t.cx+e0.az*$t.cz),[y0,g0]=_t.opening.map(Ve=>Jt+Ve),Ft=_t.pier;jt(e.painted,0,y0,-.125,.125,0,_t.height),jt(e.painted,g0,pa(Ut,n0),-.125,.125,0,_t.height);for(const Ve of[y0-Ft.width,g0])jt(e.painted,Ve,Ve+Ft.width,-.37/2,Ft.depth/2,0,Ft.height);jt(e.painted,y0,g0,-.125,.125,_t.height,Ft.height),jt(e.painted,y0-.46,g0+.46,-.23,.23,Ft.height,Ft.height+.1);for(let Ve=0;Ve<14;Ve++)jt(e.ironB,g0-.042,g0,.11+Ve*.106,.126+Ve*.106,.05,1.95);for(const Ve of[.05,.88,1.92])jt(e.ironB,g0-.046,g0,.11,1.51,Ve,Ve+.04)}const un=[...vs.planter.ring,...uo.cap.ring.slice(1,-1).reverse()];function e2(e){const t=at+.3,o=at+Hs+.12,n=cs/2+.04;for(const{side:s,bays:r}of Es){const a=(h,l,c,i,f,d,p)=>{const[u,m]=$(Fe,(l+c)/2,s*(i+f)/2);h.obox(u,m,Fe.ax,Fe.az,c-l,f-i,d,p),d>0&&h.horizontal(t0(Fe,l,c,s*i,s*f),d,!1)};for(const h of r)a(e.stucco,h-n-.005,h+n+.005,t-.005,o+.005,Eo-.005,5.8),a(e.stucco,h-n-.005,h+n+.005,o-.06,o+.005,0,Eo);a(e.stucco,.003,1.02,t-.005,at+1.005,Eo-.005,5.76),a(e.painted,-.32,.035,at-.115,t+.018,0,.74),a(e.painted,-.33,.048,at-.126,t+.028,.74,.776)}}class J0{constructor(t,o,n=!0){ke(this,"mats",[]);ke(this,"cols",[]);this.geo=t,this.mat=o,this.cast=n}add(t,o){this.mats.push(t.clone()),this.cols.push(o.clone())}build(t){if(!this.mats.length)return null;const o=new bn(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)o.setMatrixAt(n,this.mats[n]),o.setColorAt(n,this.cols[n]);return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=this.cast,o.receiveShadow=!0,o.name=t,o.computeBoundingSphere(),o}}function ra(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],o=[],n=[],s=[];for(const[h,l]of t)o.push(h,l,-Math.abs(h)*.35),n.push(h/e+.5,l),s.push(0,0,1);const r=[];for(let h=1;h<t.length-1;h++)r.push(0,h,h+1);const a=new ro;return a.setAttribute("position",new a0(o,3)),a.setAttribute("normal",new a0(s,3)),a.setAttribute("uv",new a0(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Za(e=.16,t=.5){const o=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[h,l]of o)n.push(h,l,-Math.abs(h)*t-l*l*.12),s.push(h/e+.5,l);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const a=new ro;return a.setAttribute("position",new a0(n,3)),a.setAttribute("uv",new a0(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ka(e=3){const t=[],o=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,h=t.length/3,l=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,f=1-Math.abs(i)*.3,d=a+i*.55;l.push([Math.cos(d)*f,Math.sin(d)*f,.25+Math.abs(i)*.1])}for(const c of l)t.push(c[0],c[2],c[1]),o.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<l.length-1;c++)n.push(h,h+c,h+c+1)}const s=new ro;return s.setAttribute("position",new a0(t,3)),s.setAttribute("uv",new a0(o,2)),s.setIndex(n),s.computeVertexNormals(),s}function t2(e=22,t=.75){const o=[],n=[],s=[],a=o.length/3;o.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<e;l++){const c=(l/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),f=Math.cos(c),d=t*(.94+.06*Math.cos(8.4*l)),p=o.length/3,u=x=>-x*x*(.14+.04*Math.sin(4*l))*(.6+Math.abs(c)),m=4;for(let x=0;x<=m;x++){const M=x/m,g=M*d,v=[.003,.021,.018,.014,.004][x],S=i*g,P=.55+f*g,A=u(M)+Math.abs(i)*.05*M;o.push(S-f*v,P+i*v,A,S,P,A+v*.52,S+f*v,P-i*v,A-v*.15),n.push(0,M,.5,M,1,M)}for(let x=0;x<m;x++)for(let M=0;M<2;M++){const g=p+x*3+M;s.push(g,g+1,g+4,g,g+4,g+3)}}const h=new ro;return h.setAttribute("position",new a0(o,3)),h.setAttribute("uv",new a0(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function o2(e=2.6,t=34){const o=[],n=[],s=[],r=c=>new j(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),a=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=o.length/3;for(let f=0;f<=14;f++){const d=f/14,p=r(d),u=.035*(1-d*.8);o.push(p.x-u,p.y+.01,p.z,p.x+u,p.y+.01,p.z),n.push(.45,d,.55,d)}for(let f=0;f<14;f++){const d=i+f*2;s.push(d,d+1,d+3,d,d+3,d+2)}}const h=new j(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,f=r(i),d=a(i);for(const p of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new j(p*.78,.3-i*.35,0).addScaledVector(d,.5).normalize(),x=o.length/3,M=3;for(let g=0;g<=M;g++){const v=g/M,S=f.clone().addScaledVector(m,u*v).addScaledVector(h,-.22*u*v*v),P=.042*(1-v*.75);o.push(S.x-d.x*P,S.y-d.y*P,S.z-d.z*P,S.x+d.x*P,S.y+d.y*P+.004,S.z+d.z*P),n.push(0,v,1,v)}for(let g=0;g<M;g++){const v=x+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const l=new ro;return l.setAttribute("position",new a0(o,3)),l.setAttribute("uv",new a0(n,2)),l.setIndex(s),l.computeVertexNormals(),l}const ts=new A0,bs=new $o,ys=new br,Us=new j,os=new j;function Qe(e,t,o,n,s,r,a,h,l){ys.set(s,r,a,"YXZ"),bs.setFromEuler(ys),Us.set(t,o,n),os.set(h,h,h),ts.compose(Us,bs,os),e.add(ts,l)}function yt(e,t=0){return t===1?new Ye(w(e,.04,.075),w(e,.12,.2),w(e,.03,.055)):t===2?new Ye(w(e,.09,.15),w(e,.18,.27),w(e,.045,.08)):new Ye(w(e,.05,.11),w(e,.15,.27),w(e,.03,.065))}function So(e){return new Ye(w(e,.55,.78),w(e,.015,.05),w(e,.2,.36))}function s2(e,t,o,n,s=[]){const r=new O0;r.name="foliage";const a=We(20261212),h=new J0(ra(),e.leaves),l=new J0(ra(.55),e.leaves),c=new J0(ra(.7),e.leaves),i=new J0(Ka(3),e.bracts),f=new J0(Ka(5),e.bracts,!1),d=new J0(t2(),e.fronds),p=new J0(o2(),e.fronds),u=new J0(Za(.16),e.fronds),m=new J0(Za(.05,.2),e.leaves,!1),x=[],M=[],g=new J0(Ka(3),e.bracts,!1),v=new J0(ra(.5),e.bark,!1),S=new J0(Za(.035,.15),e.leaves,!0),P=We(4242),A=new wt,k=[],b=[],E=[],I=[],B=[],Y=[],N=Math.max(.3,o),W=(y,z,q,D,T,_,C,G,Z=k)=>{const V=Math.hypot(D-y,T-z,_-q),te=new D0(G,C,V,7,1,!0);te.translate(0,V/2,0);const xe=new j(D-y,T-z,_-q).normalize();te.applyQuaternion(new $o().setFromUnitVectors(new j(0,1,0),xe)),te.translate(y,z,q),Z.push(te)},he=(y,z)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+z),we=(y,z,q,D,T)=>{const _=new so(D,D>.3?2:1),C=_.getAttribute("position");for(let G=0;G<C.count;G++){const Z=new j().fromBufferAttribute(C,G),V=1+he(Z,y);C.setXYZ(G,Z.x*V,Z.y*V*T,Z.z*V)}_.translate(y,z,q),x.push(_)},me=(y,z,q,D,T,_,C=h,G=.09,Z,V=a)=>{we(y,z,q,D*.94,.85);const te=Math.round(T*N);for(let xe=0;xe<te;xe++){const ce=V()*2-1,ee=V()*Math.PI*2,U=D*(.79+.14*Math.cbrt(V())),J=Math.sqrt(1-ce*ce)*Math.cos(ee),ne=Math.sqrt(1-ce*ce)*Math.sin(ee),Q=y+J*U,K=z+ce*U*.85,re=q+ne*U;if(!(K<.02))if(Z&&V()<Z.frac)Qe(Z.sc,Q,K,re,V()*6,V()*6,V()*6,Z.size*w(V,.7,1.3),Z.col());else{const ue=Math.atan2(J,ne);Qe(C,Q,K,re,Math.acos(Math.max(-1,Math.min(1,ce)))+w(V,-.5,.5),ue+w(V,-.6,.6),w(V,-.6,.6),G*w(V,.75,1.25),yt(V,_))}}};for(const y of s){const z=y.hall?lo([h.mats,h.cols,x]):void 0;me(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,h,.092,y.flower==="red"?{col:()=>new Ye(.72,w(a,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),z==null||z()}const L=We(2520),H=(y,z,q,D,T,_,C,G)=>{const Z=Le+(D+q)/2,[V,te]=$(Fe,y,z),xe=Le+q+.04;W(V,Le+(y===8.25?.43:.28),te,V,xe,te,.029,.019);for(const Q of[-1,1]){const[K,re]=$(Fe,y+T*Q*.45,z+_*Q*.4);W(V,xe,te,K,Z,re,.017,.007)}const ce=new so(1,4),ee=ce.getAttribute("position"),U=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),y===8.25?.72:.51);for(let Q=0;Q<ee.count;Q++){const K=ee.getX(Q),re=ee.getY(Q),ue=ee.getZ(Q),_e=Math.sin(K*7+re*6+ue*5+y*z),Se=y===8.25?1+.095*_e+.075*Math.cos(10*ue-5*K+z)+.08*re:1+.047*_e,[Ee,le]=$(Fe,y+U(K)*T*Se,z+C*re+U(ue)*_*Se*(.94+.1*re));ee.setXYZ(Q,Ee,Z+(U(re)*Se+C*ue*2)*(D-q)/2,le)}ce.computeVertexNormals(),x.push(ce);const J=new j,ne=new j;for(let Q=0;Q<G*N;Q++){const K=Math.floor(L()*ee.count/3)*3;J.fromBufferAttribute(ee,K).lerp(ne.fromBufferAttribute(ee,K+1),L()),J.lerp(ne.fromBufferAttribute(ee,K+2),L()**2);const re=Math.atan2(J.x-V,J.z-te)+w(L,-.85,.85),ue=Math.PI/2-(J.y-Z)*1.8+w(L,-.7,.7),_e=Et.smoothstep((J.y-Z)/(D-q),.11,.46),Se=yt(L,1).multiplyScalar(w(L,.55,1.22)+(J.y-Z)*.45);y===8.25&&Se.multiplyScalar(.57+.23*_e),Se.multiply(new Ye(.71+1.85*_e,.77+1.21*_e,.78+.24*_e)),Qe(h,J.x,J.y,J.z,ue,re,L()*6.28,w(L,.055,Q%9===0?.19:.12),Se)}};H(8.25,-1,.49,1.36,.41,.42,-.065,1450),H(8.25,1,.47,1.16,.42,.47,.087,1450),H(9.55,-.91,.34,1.22,.72,.31,-.02,1300),H(10.08,.92,.35,1.37,.73,.37,.02,1550),H(11.15,-.93,.35,1.36,.73,.3,.015,1300),H(11.55,.94,.35,1.48,.68,.36,-.03,1500);const oe=We(2202),[ae,je]=$(Fe,9.66,-.94),Je=Le+1.99,[vt,_t]=$(Fe,9.636,-.93);W(vt,Le+.28,_t,ae,Je,je,.055,.034);const Ut=new Mn(1,1,1,9),n0=Ut.getAttribute("position");for(let y=0;y<n0.count;y++){const z=Math.floor(y/2)/9;n0.setXYZ(y,n0.getX(y)*.043*(1-z**3),.26*z-1.06*z*z,.45*(1-(1-z)**2))}Ut.computeVertexNormals();const e0=new J0(Ut,e.fronds),jt=We(2519);for(let y=0;y<86;y++){const z=y%5===0,q=z?w(jt,-1.65,-1.16):w(jt,-.41,.18),D=y*2.4,T=w(jt,-.42,.42),_=z?w(jt,.39,.69):w(jt,.7,1.14),G=-(Fe.cx*Math.sin(D)+Fe.cz*Math.cos(D))*(.45*Math.cos(q)-.8*Math.sin(q)),Z=(c0.hw-.97)/Math.max(.01,G);Qe(e0,ae,Je,je,q,D,T,Math.min(_,Z),yt(jt,2).multiplyScalar(w(jt,.32,1.02)))}for(let y=0;y<290;y++)oe();for(const y of[-1,1]){const[z,q]=$(Fe,y<0?11.15:11.55,y*.94),D=Le+2.44;W(z,Le+.25,q,z,D,q,.046,.025);for(let T=0;T<8;T++){const _=T===0,C=w(oe,10,12.8),G=y*w(oe,.23,1),Z=w(oe,3.24,3.61),[V,te]=_?$(Fe,y<0?10.48:11.06,y<0?-.17:.09):$(Fe,C,G),xe=_?y<0?3.5:3.38:Z;W(z,D,q,V,xe,te,.021,.006),me(V,xe,te,w(oe,.24,.43),240,2,h,.12,{col:()=>So(oe),frac:.027,sc:i,size:.054},oe)}}const $t=We(2521);for(const y of[-1,1]){const[z,q]=$(Fe,y<0?11.15:11.55,y*.94),[D,T]=$(Fe,y<0?10.35:10.83,y*.17),_=Le+2.75;W(z,Le+2.44,q,D,_,T,.018,.009);for(let C=0;C<7;C++){const G=.22+.13*C,Z=[z+(D-z)*G,_-.31*(1-G),q+(T-q)*G],V=y<0?10.5:11,[te,xe]=$(Fe,V+w($t,-.32,.32),y*(.64-.79*G+w($t,-.14,.14))),ce=w($t,2.82,3.13);W(...Z,te,ce,xe,.008,.002);for(let ee=0;ee<56*N;ee++){const U=w($t,.18,1);Qe(h,Z[0]+U*(te-Z[0]),Z[1]+U*(ce-Z[1]),Z[2]+U*(xe-Z[2]),w($t,.3,2.95),ee*2.4,$t()*6.28,w($t,.068,.145),yt($t,2).multiplyScalar(w($t,.7,1.65)))}}}for(const y of[-1,1]){const z=k0.a0+(y<0?1.7:1.1),[q,D]=$(Fe,z,y*(k0.path+.14)),T=Le+.49;W(q,Le,D,q,T,D,.032,.019);for(let _=0;_<5;_++){const[C,G]=$(Fe,z+w(oe,-.35,.35),y*w(oe,.5,1.02)),Z=T+w(oe,.08,y<0?.86:.49);W(q,T,D,C,Z,G,.014,.005),me(C,Z,G,w(oe,.18,.32),118,2,h,.115,void 0,oe)}}const Jt=We(3164),{from:y0,to:g0}=C0.lane,Ft=Kt(g0,[g0[0]-y0[0],g0[1]-y0[1]]),Ve=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Dt=[];for(const[y,[z,q,D,T]]of Ve.entries()){const[_,C]=$(Ft,-z,q),G=D+w(Jt,-.04,.04);W(_,0,C,_,G,C,.078,.055);const Z=y===1||y===3;if(Z){Dt.push(new j(_,G,C));const V=new xr(.055,7,-Math.PI/2);k.push(V.rotateX(-Math.PI/2).translate(_,G,C))}for(let V=0;V<19;V++){const te=(V<6?.15:.66)+Jt()*.61,xe=T*w(Jt,.64,1.04),ce=yt(Jt,2);Z&&ce.multiplyScalar(V<6?.71:.52),Qe(d,_,G,C,-te,2.4*V+y,.19*Math.sin(3*y+V),xe,ce)}}const Wt=We(28002967);for(const{x:y,y:z,z:q}of Dt){const D=Wt()*Math.PI*2;for(let T=0;T<24;T++){const _=T/23,C=1.07+1.43*_+w(Wt,-.18,.18),G=D+2.4*T+w(Wt,-.24,.24),Z=w(Wt,-.5,.5),V=w(Wt,.33,.435),te=yt(Wt,2).multiplyScalar(w(Wt,.37,.65));te.r*=1+.37*_,Qe(d,y,z,q,-C,G,Z,V,te)}}for(const y of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[q,D]=$(z0,z,y*.97);for(const T of[-.23,0,.23])for(let _=0;_<32;_++)Qe(u,q+T*z0.ax,.313,D+T*z0.az,-w(Jt,.18,1.35),2.4*_,0,w(Jt,.25,.49),yt(Jt,2).multiplyScalar(_%4?1:2.4))}const P0=_n.trees[0],[pt,Xt]=P0.point,p0=lo([h.mats,h.cols,x]);me(pt,1.65,Xt,.65,820,1,h,.08),p0(),B.push({x:pt,z:Xt,r:.14});const f0=(y=!1)=>lo([...[h,l,c,i,f,d,p,u,m,g,v,S].flatMap(z=>[z.mats,z.cols]),...y?[]:[B,Y],x,M,k,E,I,A.idx]),Tt=Kt(m0.origin,m0.along),Ct=t.beds;let R=!1,X=!1;for(let y=0;y<Ct.length;y++){const z=Ct[y];if(z.width<.3)continue;const[q,D]=ot(M0,z.x,z.z),T=q>.7&&q<2.2&&D<0&&D>-1.55,[_,C]=ot(Fe,z.x,z.z),G=z.lane==="elena-north"&&Math.abs(_+2.86)<.12&&Math.abs(C)<2.42,[Z,V]=ot(Tt,z.x,z.z),te=z.lane==="cervantes"&&Math.abs(Z-.72)<.1&&Math.abs(V+.6)<.1,xe=z.lane==="cervantes"&&Math.abs(Z+1.08)<.1&&Math.abs(V+.6)<.1,ce=Math.abs(D+1.643)<.04,ee=z.lane==="cervantes"&&Math.abs(q-1.44)<.04&&(ce||Math.abs(D+2.243)<.04),[U,J]=ot(mt,z.x,z.z),ne=z.lane==="cervantes"&&U>-6.71&&U<-4.59&&Math.abs(J-1.397)<.01;ne&&(R=!0);const Q=z.lane==="cervantes"&&U>-7.31&&U<-3.98&&Math.abs(J+1.403)<.01;Q&&(X=!0);const K=ne||Q?lo([x,h.mats,h.cols,c.mats,c.cols,f.mats,f.cols,u.mats,u.cols]):ee?lo([x,h.mats,h.cols,f.mats,f.cols]):te||xe?lo([x,M,h.mats,h.cols,f.mats,f.cols]):G?f0(!0):z.lane==="cervantes"&&(T||tn(z.x,z.z))?f0():void 0,ue=z.lane==="cervantes"&&Math.abs(V+.6)<.1&&Z>-1.8&&Z<-1.4?lo([x,M,h.mats,h.cols,f.mats,f.cols]):void 0,_e=Ct[y-1];_e&&_e.lane===z.lane&&Math.hypot(_e.x-z.x,_e.z-z.z)<.9;const Se=Math.floor(z.s/6.5)+(z.nx>0?100:0),Ee=We(Se*7919+z.lane.length*31)(),le=z.width;{const ie=Math.min(.42,le*.55),Pe=[new Ye(.85,.8,.72),new Ye(.75,.22,.42),new Ye(.45,.3,.75),new Ye(.9,.55,.08)][Math.floor(We(Se*31+7)()*4)];le>.8&&y%3===1&&me(z.x,.45,z.z,Math.min(.5,le*.4),180,0,h,.08),me(z.x,.18,z.z,ie,150,0,h,.07,{col:()=>Pe.clone().multiplyScalar(w(a,.8,1.1)),frac:.16,sc:f,size:.026})}{const ie=z.lane==="garden"?Le:0,Pe=-z.nz,$e=z.nx;if(y%2===0&&le>.35){const ct=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);ct.scale(Math.min(.6,le*.6),.2+.06*P(),.45),ct.rotateY(Math.atan2(z.nx,z.nz)),ct.translate(z.x,ie+.08,z.z),M.push(ct);const Oe=We(y*977+Se)();if(Oe<.5){const gt=Math.min(.62,le*.5)*w(P,.85,1.15);if(me(z.x,ie+.14+gt*.75,z.z,gt,560,0,h,.095,P()<.35?{col:()=>new Ye(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,P),z.lane==="elena-north"&&z.nx<0&&Math.abs(z.s-29.25)<.1){const Ze=We(2461),bt=new j(0,1,0);for(let qt=0;qt<Math.round(560*Math.sqrt(N));qt++){const St=w(Ze,-.63,1),Gt=Ze()*Math.PI*2,Nt=Math.sqrt(1-St*St),Ht=new j(Nt*Math.cos(Gt),St,Nt*Math.sin(Gt)),Vt=Ht.clone().multiplyScalar(.94*gt);Vt.multiplyScalar(.94+he(Vt,z.x));const Qt=new j(z.x+Vt.x,ie+.14+gt*.75+.85*Vt.y,z.z+Vt.z);for(let G0=0;G0<4;G0++){const Y0=Gt+2.4*G0,wo=Ht.clone().add(new j(.71*Math.cos(Y0),w(Ze,-.28,.68),.71*Math.sin(Y0))).normalize();bs.setFromUnitVectors(bt,wo).multiply(new $o().setFromAxisAngle(bt,Ze()*Math.PI)),os.setScalar(w(Ze,.082,.132)),l.add(ts.compose(Qt,bs,os),yt(Ze,1).multiplyScalar(w(Ze,.72,1.62)))}}}}else if(Oe<.72){const gt=Oe>.56,Ze=Math.round(120*N);for(let bt=0;bt<Ze;bt++){const qt=P()*Math.PI*2,St=Math.sqrt(P())*Math.min(.32,le*.4),Gt=z.x+Math.cos(qt)*St,Nt=z.z+Math.sin(qt)*St,Ht=w(P,.5,.9)*(1-St*.8),Vt=new Ye(w(P,.12,.2),w(P,.2,.28),w(P,.12,.18));Qe(S,Gt,ie+.1,Nt,w(P,-.35,.35)+(St>.2?.2:0),P()*6.3,w(P,-.3,.3),Ht,Vt),gt&&P()<.45&&Qe(f,Gt+w(P,-.03,.03),ie+.1+Ht*.95,Nt+w(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Ye(w(P,.32,.42),w(P,.2,.26),w(P,.62,.78)))}}else{for(let Ze=0;Ze<16;Ze++){const bt=Ze/16*Math.PI*2+P()*.3,qt=Ze<5?w(P,.15,.4):w(P,.6,1.15),St=new Ye(w(P,.17,.22),w(P,.26,.32),w(P,.22,.27));Qe(u,z.x,ie+.16,z.z,-qt,bt,0,w(P,.75,1),St)}B.push({x:z.x,z:z.z,r:.3})}}const Xe=Math.round(w(P,2,6)*N);for(let ct=0;ct<Xe;ct++){const Oe=le/2+.16+Math.pow(P(),2)*.4,gt=w(P,-.35,.35),Ze=z.x-z.nx*Oe+Pe*gt,bt=z.z-z.nz*Oe+$e*gt;P()<.7?Qe(g,Ze,ie+.004,bt,-Math.PI/2+w(P,-.2,.2),P()*6.3,0,w(P,.025,.04),So(P)):Qe(v,Ze,ie+.006,bt,-Math.PI/2+w(P,-.25,.25),P()*6.3,0,w(P,.05,.08),new Ye(w(P,.45,.6),w(P,.3,.4),w(P,.12,.18)))}}if(Ee<.2){const ie=.75+.35*We(Se*13)(),Pe=new ho(.62,ie,Math.min(le,.95)*.9);Pe.lookAt(new j(z.nx,0,z.nz)),Pe.translate(z.x,ie/2,z.z),x.push(Pe);const $e=340;for(let Xe=0;Xe<$e*N;Xe++){const ct=a(),Oe=w(a,-.3,.3),gt=Math.min(le,.95)*.45,Ze=ct<.35?w(a,-gt,gt):(ct<.7?-1:1)*(gt-.002),bt=z.x-z.nz*Oe+z.nx*Ze,qt=z.z+z.nx*Oe+z.nz*Ze,St=ct<.35?ie-.002:w(a,.05,ie);Qe(l,bt,St,qt,w(a,-1.5,1.5),a()*6.3,w(a,-1,1),.065*w(a,.8,1.2),yt(a,1))}}else if(Ee<.62){if(y%2===0){const ie=Math.min(.55,le*.55),Pe=Ee<.52;me(z.x,ie*.95,z.z,ie,160,0,h,.07,Pe?{col:()=>new Ye(w(a,.3,.4),w(a,.45,.55),w(a,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Ye(.75,w(a,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Ee<.8){if(y%2===0){const ie=Math.round(16*N);for(let Pe=0;Pe<ie;Pe++){const $e=a()*Math.PI*2,Xe=w(a,.3,1.1);Qe(c,z.x+w(a,-.2,.2),w(a,.05,.3),z.z+w(a,-.2,.2),-Xe,$e,0,w(a,.22,.38),yt(a,0))}}}else if(Ee<.88&&y%6===0&&le>.6){for(let ie=0;ie<3;ie++){const Pe=ie/3*Math.PI*2+a(),$e=w(a,.38,.5);me(z.x+Math.cos(Pe)*.22,$e*.95+w(a,0,.25),z.z+Math.sin(Pe)*.22,$e,200,0,h,.075,{col:()=>new Ye(.9,.86,.78),frac:.05,sc:f,size:.02})}B.push({x:z.x,z:z.z,r:.35})}else me(z.x,.18,z.z,.3,90,0,h,.07);if(ue){ue();const ie=We(25392463),Pe=We(24632539),$e=(St,Gt,Nt)=>{const[Ht,Vt]=$(Tt,St,Gt);return new j(Ht,Nt,Vt)},Xe=new ho(2,2,2,12,9,6).toNonIndexed(),ct=Xe.getAttribute("position"),Oe=new j,gt=new j;for(let St=0;St<ct.count;St++){Oe.fromBufferAttribute(ct,St),gt.copy(Oe).clampScalar(-.73,.73),Oe.sub(gt).setLength(.27).add(gt);const{x:Gt,y:Nt,z:Ht}=Oe,Qt=.356+(1.125-.071*Gt+.029*Math.sin(6*Gt+2*Ht)+.015*Math.sin(13*Gt-4*Ht)-.356)*(.5+.5*Nt),G0=Et.smoothstep(Qt,.51,.67),Y0=-.872+.153*Ht+G0*(.061*Ht-.055+.013*Math.sin(8*Gt+5*Nt)),wo=$e(-2.074+.49*Gt+.008*Math.sin(5*Nt+3*Ht),Y0,Qt);ct.setXYZ(St,wo.x,wo.y,wo.z)}Xe.computeVertexNormals(),x.push(Xe);const Ze=new xo,bt=new j,qt=new j;for(let St=0;St<ct.count;St+=3){Ze.setFromAttributeAndIndices(ct,St,St+1,St+2).getNormal(bt);const Nt=-(bt.x*Tt.cx+bt.z*Tt.cz)<-.65?530:2450,Ht=Math.floor(Ze.getArea()*Nt*Math.sqrt(N)+ie());for(let Vt=0;Vt<Ht;Vt++){if(qt.lerpVectors(Ze.a,Ze.b,ie()).lerp(Ze.c,1-Math.sqrt(ie())),qt.y<.54)continue;const Qt=yt(ie,1).multiplyScalar(w(ie,.78,1.52)+.43*bt.y);Qt.r*=1.45,Qt.b*=.78;const G0=w(ie,.038,.067)*Et.smoothstep(qt.y,.53,.613);Qe(l,qt.x,qt.y,qt.z,w(ie,.25,2.7),ie()*6.28,ie()*6.28,G0,Qt)}}for(const St of[-1.76,-1.974,-2.21,-2.406]){const Gt=$e(St,-.473,.369),Nt=$e(St-.03,-.527,.908);W(Gt.x,Gt.y,Gt.z,Nt.x,Nt.y,Nt.z,.014,.008);for(let Ht=0;Ht<5;Ht++){const Vt=$e(St+w(Pe,-.114,.106),w(Pe,-.639,-.412),w(Pe,1.102,1.316));W(Nt.x,Nt.y,Nt.z,Vt.x,Vt.y,Vt.z,.006,.002);for(let Qt=0;Qt<40*N;Qt++)qt.lerpVectors(Nt,Vt,Math.sqrt(Pe())),Qe(h,qt.x,qt.y,qt.z,w(Pe,.18,2.4),Qt*2.4,Pe()*6.28,w(Pe,.045,.083),yt(Pe,2).multiplyScalar(w(Pe,.73,1.37)));if(Ht%2===0)for(let Qt=0;Qt<5;Qt++)qt.lerpVectors(Nt,Vt,w(Pe,.91,1)),Qe(f,qt.x,qt.y,qt.z,Pe()*3,Qt*2.4,Pe()*6.28,w(Pe,.016,.026),new Ye(.39,.51,.92))}}}if(K==null||K(),ee){const ie=We(ce?22652539:25392265),Pe=new so(1,3),$e=Pe.getAttribute("position"),Xe=Gt=>Math.sign(Gt)*Math.pow(Math.abs(Gt),.69);for(let Gt=0;Gt<$e.count;Gt++){const Nt=Xe($e.getX(Gt)),Ht=Xe($e.getY(Gt)),Vt=Xe($e.getZ(Gt)),Qt=.013*Math.sin(10*Vt+4*Nt)+.009*Math.cos(9*Nt-3*Vt),G0=(ce?.248-.094*Vt:.435-.047*Vt)+Qt,Y0=ce?-.122+Vt*.198:Vt*.368,wo=ce?-.012:.096,[O1,Y1]=$(M0,q+Nt*((ce?.327:.389)+Qt),D+Y0);$e.setXYZ(Gt,O1,wo+(.5+.5*Ht)*(G0-wo),Y1)}Pe.computeVertexNormals(),x.push(Pe);const ct=new xo,Oe=new j,gt=new j,Ze=new j,bt=new j,qt=new j,St=new A0;for(let Gt=0;Gt<$e.count;Gt+=3){ct.setFromAttributeAndIndices($e,Gt,Gt+1,Gt+2).getNormal(Oe);const Nt=-Oe.x*M0.ax-Oe.z*M0.az,Ht=Math.floor(2350*Math.sqrt(N)*ct.getArea()*Math.max(.12,Nt,.88*Oe.y)+ie());for(let Vt=0;Vt<Ht;Vt++){if(gt.lerpVectors(ct.a,ct.b,ie()).lerp(ct.c,1-Math.sqrt(ie())),gt.y<(ce?.124:.185))continue;Ze.set(0,1,0),Math.abs(Oe.y)>.94&&Ze.set(1,0,0),Ze.cross(Oe).normalize().applyAxisAngle(Oe,ie()*6.28).addScaledVector(Oe,w(ie,.31,1.03)).normalize(),bt.crossVectors(Ze,Oe).normalize().applyAxisAngle(Ze,w(ie,-.68,.68)),St.makeBasis(bt,Ze,qt.crossVectors(bt,Ze));const Qt=yt(ie,2).multiplyScalar(w(ie,1.05,1.93)+.55*Math.max(0,Oe.y));Qt.r*=1.38,Qt.b*=.71;const[,G0]=ot(M0,gt.x,gt.z),Y0=Math.min(w(ie,.048,.076),.82*(-1.53-G0));l.add(St.scale(qt.set(1.18*Y0,Y0,Y0)).setPosition(gt),Qt)}}}}if(R){const y=We(24632539),z=new ho(2,2,2,22,8,6).toNonIndexed(),q=z.getAttribute("position"),D=new j,T=new j;for(let V=0;V<q.count;V++){D.fromBufferAttribute(q,V),T.copy(D).clampScalar(-.73,.73),D.sub(T).setLength(.27).add(T);const{x:te,y:xe,z:ce}=D,U=.36+(1.22-.032*te+.047*Math.sin(6*te+1.8*ce)+.026*Math.sin(14*te-3*ce)-.36)*(.5+.5*xe),J=Et.smoothstep(U,.515,.695),ne=1.172+.202*ce+J*(.043*ce-.036+.018*Math.sin(9*te+4*xe)),[Q,K]=$(mt,-5.55+1.285*te,ne);q.setXYZ(V,Q,U,K)}z.computeVertexNormals(),x.push(z);const _=new xo,C=new j;for(let V=0;V<q.count;V+=3){_.setFromAttributeAndIndices(q,V,V+1,V+2).getNormal(C);const xe=-C.x*mt.cx-C.z*mt.cz<-.6?320:1900,ce=Math.floor(xe*_.getArea()*Math.sqrt(N)+y());for(let ee=0;ee<ce;ee++){if(D.lerpVectors(_.a,_.b,y()).lerp(_.c,1-Math.sqrt(y())),D.y<.528)continue;const U=yt(y,2).multiplyScalar(w(y,.63,1.31)+.26*C.y);U.b*=.76;const J=w(y,.042,.074)*Et.smoothstep(D.y,.52,.61);Qe(l,D.x,D.y,D.z,w(y,.24,2.58),y()*6.28,y()*6.28,J,U)}}const G=We(28002463),Z=We(24552463);for(const V of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[te,xe]=$(mt,V,1.56),[ce,ee]=$(mt,V+.026,1.48);W(te,.364,xe,ce,1.018,ee,.016,.009);for(let U=0;U<5;U++){const[J,ne]=$(mt,V+w(G,-.145,.114),w(G,1.34,1.56)),Q=w(G,1.23,1.446);W(ce,1.018,ee,J,Q,ne,.006,.002);for(let K=0;K<Math.round(31*N);K++){const re=Math.sqrt(Z());Qe(h,ce+re*(J-ce),1.018+re*(Q-1.018),ee+re*(ne-ee),w(Z,.2,2.41),K*2.4,Z()*6,w(Z,.041,.079),yt(Z,2))}if(U===1||U===4)for(let K=0;K<4;K++)Qe(f,J,Q,ne,G()*6,K*2.4,G()*6,w(G,.014,.024),new Ye(.37,.49,.85))}}}if(X){const y=We(24642265),z=We(25392464),q=new ho(2,2,2,30,7,6).toNonIndexed(),D=q.getAttribute("position"),T=new j,_=new j,C=U=>.438+.43*Math.exp(-(((U+6.07)/.684)**2))+.391*Math.exp(-(((U+4.61)/.505)**2))+.078*Math.sin(5*U-1.58);for(let U=0;U<D.count;U++){T.fromBufferAttribute(D,U),_.copy(T).clampScalar(-.62,.62),T.sub(_).setLength(.38).add(_);const{x:J,y:ne,z:Q}=T,K=-5.635+1.96*J,re=C(K)+.041*Math.sin(8*K+3*Q)+.019*Math.cos(13*K-7*Q),ue=-.013+(.5+.5*ne)*(re+.013),_e=-1.363+.294*Q+.048*Math.sin(4*K+ne)+.023*Math.sin(10*K+4*ne)-.04*ne*ne,[Se,Ee]=$(mt,K,_e);D.setXYZ(U,Se,ue,Ee)}q.computeVertexNormals(),x.push(q);const G=new xo,Z=new j,V=new j,te=new j,xe=new j,ce=new A0;for(let U=0;U<D.count;U+=3){G.setFromAttributeAndIndices(D,U,U+1,U+2).getNormal(Z);const J=Z.x*mt.cx+Z.z*mt.cz,ne=1730*Math.max(.125,J,.86*Z.y),Q=Math.floor(G.getArea()*ne*Math.sqrt(N)+z());for(let K=0;K<Q;K++){if(T.lerpVectors(G.a,G.b,z()).lerp(G.c,1-Math.sqrt(z())),T.y<.128)continue;V.set(0,1,0),Math.abs(Z.y)>.94&&V.set(1,0,0),V.cross(Z).normalize().applyAxisAngle(Z,z()*6.28).addScaledVector(Z,w(z,.29,1.19)).normalize(),te.crossVectors(V,Z).normalize().applyAxisAngle(V,w(z,-.68,.68)),ce.makeBasis(te,V,xe.crossVectors(te,V));const re=w(z,.056,.092),ue=yt(z,2).multiplyScalar(w(z,.85,1.57)+.43*Z.y);ue.b*=.81,l.add(ce.scale(xe.set(1.18*re,re,re)).setPosition(T),ue)}}const ee=We(22652464);for(const U of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[J,ne]=$(mt,U,-1.402),[Q,K]=$(mt,U+.023,-1.264),re=.67*C(U);W(J,-.012,ne,Q,re,K,.014,.008);for(let ue=0;ue<5;ue++){const _e=U+w(y,-.17,.16),[Se,Ee]=$(mt,_e,w(y,-1.325,-1.018)),le=C(_e)+w(y,.02,.168);W(Q,re,K,Se,le,Ee,.006,.002);for(let ie=0;ie<Math.round(24*N);ie++){const Pe=Math.sqrt(ee());Qe(h,Q+Pe*(Se-Q),re+Pe*(le-re),K+Pe*(Ee-K),w(ee,.18,2.24),ie*2.4,ee()*6,w(ee,.046,.085),yt(ee,2).multiplyScalar(w(ee,.91,1.57)))}if(ue===1||ue===4)for(let ie=0;ie<5;ie++)Qe(f,Se,le,Ee,y()*6,ie*2.4,y()*6,w(y,.014,.025),new Ye(.75,w(y,.059,.153),.034))}}}const se=(y,z=b)=>{const q=new Os(y.map(([te,xe,ce])=>{const[ee,U]=$(Fe,te,xe);return new j(ee,ce,U)})),D=q.getLength(),T=y.length*3,_=10,C=new Bs(q,T,1,_),G=C.getAttribute("position"),Z=C.getAttribute("normal"),V=new j;for(let te=0;te<=T;te++){const xe=te/T;q.getPointAt(xe,V);const ce=q.getUtoTmapping(xe,xe*D)*(y.length-1),ee=Math.min(y.length-2,Math.floor(ce)),U=Et.lerp(y[ee][3],y[ee+1][3],ce-ee);for(let J=0;J<=_;J++){const ne=te*(_+1)+J,Q=U*(1+.075*Math.sin(6*Math.PI*J/_+3*xe));G.setXYZ(ne,V.x+Q*Z.getX(ne),V.y+Q*Z.getY(ne),V.z+Q*Z.getZ(ne))}}return z.push(C),q},fe=[],ye=y=>se(y.map(([z,q,D,T])=>{const[_,C]=ot(Fe,pt+z,Xt+q);return[_,C,D,T]}),fe);ye([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const de=[],ge=(y,z,q,D)=>{const T=new so(1,1),_=T.getAttribute("position");for(let C=0;C<_.count;C++){const G=_.getX(C),Z=_.getZ(C),V=_.getY(C),te=D*(1+.08*Math.sin(5*G+3*Z+12*y)+.06*Math.cos(6*Z-4*V));_.setXYZ(C,pt+y+G*te,q+V*te*1.25,Xt+z+Z*te)}de.push(T),x.push(T)};ge(.013,.014,1.83,.175);const Me=We(23422540);for(let y=0;y<7;y++){const z=y*2.4,q=Math.sin(z),D=Math.cos(z);y<3&&ye([[0,.006,.228,.028],[q*.075,D*.075,.119,.026],[q*.125,D*.125,.067,.009]]);const T=w(Me,1.42,1.68);ye([[.014,.01,1.01+y*.018,.033],[q*.148,D*.148,1.18+y*.024,.021],[q*.32,D*.32,T,.008]]),ge(q*.302,D*.302,T+.106,.127+.01*Math.cos(3*z))}const ze=new so(1,5).getAttribute("position");for(let y=0;y<ze.count;y++){const z=ze.getX(y),q=ze.getY(y),D=ze.getZ(y),T=.475+.024*Math.sin(10*z+4*D)+.017*Math.cos(13*D-7*q)+.03*q;ze.setXYZ(y,pt+z*T,1.71+q*T*.91,Xt+D*T)}const Ae=new xo,Ie=new j,F=new j,O=Math.min(1,Math.sqrt(.5/N)),ve=new j,De=new j;for(let y=0;y<Math.round(650*N);y++){const z=3*Math.floor(Me()*ze.count/3);ve.fromBufferAttribute(ze,z).lerp(De.fromBufferAttribute(ze,z+1),Me()),ve.lerp(De.fromBufferAttribute(ze,z+2),1-Math.sqrt(Me()));const q=Math.atan2(ve.x-pt,ve.z-Xt),D=Math.acos(Et.clamp((ve.y-1.71)/.48,-1,1)),T=ve.clone().add(new j(ve.x-pt,ve.y-1.71,ve.z-Xt).normalize().multiplyScalar(w(Me,.044,.103)));let _=1/0;for(const C of de){const G=C.getAttribute("position");for(let Z=0;Z<G.count;Z+=3){Ae.setFromAttributeAndIndices(G,Z,Z+1,Z+2).closestPointToPoint(T,Ie);const V=Ie.distanceToSquared(T);V<_&&(_=V,F.copy(Ie))}}T.sub(F).clampLength(0,.142).add(F),W(F.x,F.y,F.z,T.x,T.y,T.z,.0035,.0016,fe);for(let C=0;C<4;C++){De.lerpVectors(F,T,(C+1)/4);const G=yt(Me,2).multiplyScalar(w(Me,.61,1.44));G.r*=1.38,Qe(h,De.x,De.y,De.z,D*.4+w(Me,-1.02,1.02),q+w(Me,-1.1,1.1),Me()*6.28,w(Me,.056,.091)*O,G)}}const pe=We(2538);for(let y=0;y<22;y++){const z=2.45-y*.228,[q,D]=$(Fe,-2.49+.01*z,z),T=w(pe,.275,.33);W(q,0,D,q,T,D,.022,.012,b),me(q,T,D,.166,91,1,l,.061,void 0,pe);const[_,C]=$(Fe,-3.18+.01*z,z);W(_,0,C,_,.145,C,.014,.007,b),me(_,w(pe,.135,.235),C,.17,48,1,h,.081,void 0,pe)}const Ge=We(22032),[tt,ft]=$(Fe,-2.96,.36);for(let y=0;y<8;y++){const z=w(Ge,-3.05,-2.82),q=.045+y*.084,[D,T]=$(Fe,z,q),_=w(Ge,.68,.85)-.28*Math.abs(q-.38);W(tt,0,ft,D,_,T,.017,.006,b);for(let C=0;C<3;C++){const G=.33+C*.23,[Z,V]=$(Fe,z+w(Ge,-.055,.078),q+w(Ge,-.045,.045)),te=_*G+.105;W(tt+(D-tt)*G,_*G,ft+(T-ft)*G,Z,te,V,.006,.002,b),me(Z,te,V,w(Ge,.112,.156),52,C===2?2:1,h,.084,void 0,pe)}}{((D,T,_,C,G)=>{for(let Z=0;Z<G*N;Z++){const V=P()*T,xe=(P()<.5?-1:1)*(_-.03-Math.pow(P(),3)*.4),ce=D.ox+D.ax*V+D.cx*xe,ee=D.oz+D.az*V+D.cz*xe;P()<.62?Qe(g,ce,C+.006,ee,-Math.PI/2+w(P,-.45,.45),P()*6.3,w(P,-.3,.3),w(P,.04,.065),So(P).multiplyScalar(w(P,.85,1.25))):Qe(v,ce,C+.012,ee,-Math.PI/2+w(P,-.6,.6),P()*6.3,w(P,-.6,.6),w(P,.07,.11),new Ye(w(P,.42,.58),w(P,.28,.38),w(P,.1,.16)))}})(v0,j0,Yt,Pt,64);const z=We(60613);((D,T,_,C,G,Z)=>{for(let V=0;V<Z;V++){const te=w(z,T,_),ce=(V%2===0?-1:1)*(C-w(z,.28,.8)),ee=Math.round(w(z,7,15));for(let U=0;U<ee;U++){const J=Math.pow(z(),.7)*w(z,.16,.32),ne=z()*Math.PI*2,Q=te+Math.cos(ne)*J*1.6,K=Math.max(-C+.22,Math.min(C-.22,ce+Math.sin(ne)*J)),re=D.ox+D.ax*Q+D.cx*K,ue=D.oz+D.az*Q+D.cz*K;if(z()<.72)Qe(g,re,G+.006+U*4e-4,ue,-Math.PI/2+w(z,-.3,.3),z()*6.3,w(z,-.25,.25),w(z,.075,.11),So(z).multiplyScalar(w(z,1,1.3)));else{const Se=z()<.5?new Ye(w(z,.5,.62),w(z,.33,.42),w(z,.1,.15)):new Ye(w(z,.32,.42),w(z,.2,.26),w(z,.08,.12));Qe(v,re,G+.02,ue,-Math.PI/2+w(z,-.7,.7),z()*6.3,w(z,-.9,.9),w(z,.11,.16),Se)}}}})(v0,1,j0-.3,Yt,Pt,3)}for(const y of t.climbers){const z=y.q[0]-y.p[0],q=y.q[1]-y.p[1],D=Math.hypot(z,q);if(D<1)continue;const T=z/D,_=q/D,[C,G]=go(...y.p),Z=C>29&&C<29.6&&G<-1.7&&G>-2.1,V=C>8&&C<26.1&&Math.abs(G)<2.3||Z?f0():void 0,[te,xe]=ot(Fe,...y.p),ce=Math.hypot(te+3.384,xe-2.459)<.05&&Math.abs(D-17.1)<.05&&Math.abs(y.top-1.95)<.01,[ee,U]=ot(M0,...y.p),J=Math.abs(ee-1.205)<.02&&Math.abs(U+1.261)<.02,ne=Math.max(1,Math.floor(D/3.2));for(let Q=0;Q<ne;Q++){if(a()>.8&&y.base===void 0)continue;const K=(Q+.5)*(D/ne)+(y.base===void 0?w(a,-.6,.6):0),re=y.base===void 0?w(a,1.4,2.6):D,ue=y.p[0]+T*(y.stemAt??K)+y.n[0]*.12,_e=y.p[1]+_*(y.stemAt??K)+y.n[1]*.12;if(n(ue,_e,.05))continue;const Se=ce&&Q===0?f0():void 0,Ee=0;W(ue-y.n[0]*.06,Ee,_e-y.n[1]*.06,ue-y.n[0]*.04,y.top*.7,_e-y.n[1]*.04,.045,.028);for(let ie=0;ie<2;ie++){const Pe=w(a,-.5,.5);a(),W(ue-y.n[0]*.04,y.top*.45,_e-y.n[1]*.04,ue+T*Pe-y.n[0]*.03,y.top-w(a,.3,.6),_e+_*Pe-y.n[1]*.03,.018,.01)}const le=Math.round(re*62*N);for(let ie=0;ie<le;ie++){const Pe=w(a,-.5,.5)*re,$e=Math.pow(a(),.7),Xe=y.top+.2-$e*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(Pe*1.4));if(Xe<.25)continue;const ct=.08+w(a,0,.3)*(1-$e*.6)+(Xe>y.top-.25?w(a,-.35,.05):0),Oe=w(a,.14,.26),gt=a(),Ze=Math.round(w(a,14,26)),bt=So(a);gt<.25&&bt.setRGB(w(a,.42,.55),w(a,.01,.03),w(a,.08,.14));for(let qt=0;qt<Ze+14;qt++){const St=w(a,-1,1)*Oe,Gt=w(a,-1,.6)*Oe,Nt=w(a,-.4,1)*Oe,Ht=y.p[0]+T*(K+Pe+St)+y.n[0]*(ct+Nt),Vt=Xe+Gt,Qt=y.p[1]+_*(K+Pe+St)+y.n[1]*(ct+Nt);if(Vt<.15||n(Ht,Qt,-.05)&&Vt<2)continue;const G0=J&&ot(M0,Ht,Qt)[0]<1.99?lo([h.mats,h.cols,i.mats,i.cols]):void 0;if(qt<Ze){const Y0=bt.clone().multiplyScalar(w(a,.8,1.15));Qe(i,Ht,Vt,Qt,a()*6,a()*6,a()*6,w(a,.045,.07),Y0)}else Qe(h,Ht,Vt,Qt,a()*6,a()*6,a()*6,w(a,.08,.12),yt(a,1));G0==null||G0()}}for(const ie of[1.2,2,2.8]){if(y.base!==void 0||ie>y.top-.15||ie<Ee+.3)continue;const Pe=y.p[0]+T*K+y.n[0]*.035,$e=y.p[1]+_*K+y.n[1]*.035;A.obox(Pe,$e,T,_,re+.4,.008,ie-.004,ie+.004)}Se==null||Se(),Y.push({x:ue,z:_e,kind:"cicada"})}if(ce){const Q=We(2203),K=We(22033),re=(ue,_e,Se=!1)=>{const Ee=se(ue.map(([le,ie],Pe)=>{const[$e,Xe]=ot(Fe,y.p[0]+T*le+y.n[0]*.094,y.p[1]+_*le+y.n[1]*.094);return[$e,Xe,ie,_e*.77**Pe]}));for(let le=1;le<ue.length;le++)if(!(ue[le][1]<.9))for(let ie=0;ie<4;ie++){const Pe=Ee.getPoint((le-1+(ie+.85)/4)/(ue.length-1)),$e=(ie%2?-1:1)*w(K,.065,.19),Xe=w(K,.032,.125),ct=Pe.clone().add(new j(T*$e+y.n[0]*Xe,w(K,-.14,.09),_*$e+y.n[1]*Xe));W(Pe.x,Pe.y,Pe.z,ct.x,ct.y,ct.z,.004,.0015,b);for(let Oe=0;Oe<Math.round(17*N);Oe++){const{x:gt,y:Ze,z:bt}=Pe.clone().lerp(ct,Q());Se&&Oe%5===0&&Qe(i,gt,Ze,bt,Q()*6,Q()*6,Q()*6,.063,So(Q)),Qe(h,gt,Ze,bt,w(Q,.2,2.9),Q()*6.28,Q()*6.28,w(Q,.082,.153),yt(Q,1).multiplyScalar(w(Q,.4,.95)))}}};re([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),re([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),re([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),re([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),re([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),re([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),re([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),re([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),re([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),re([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),re([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}V==null||V()}const dt=(y,z,q,D,T)=>{if(n(y,z,.3))return;const _=We(Math.round(y*1009+z*1709)),C=We(Math.round(z*1777+y*379)),G=new j(y+w(_,-.14,.14),q*.49,z+w(_,-.14,.14));W(y,0,z,G.x,G.y,G.z,.16,.11);const Z=T?6:5;for(let V=0;V<=Z;V++){const te=V*2*Math.PI/Z+w(_,-.25,.25),xe=V===Z?0:D*w(_,.36,.52),ce=new j(y+Math.cos(te)*xe,q*(V===Z?.87:w(_,.65,.78)),z+Math.sin(te)*xe);W(G.x,G.y,G.z,ce.x,ce.y,ce.z,.084,.043);for(let ee=0;ee<6;ee++){const U=te+ee*2.4,J=D*w(_,.11,.27),ne=ce.clone().add(new j(J*Math.cos(U),D*w(_,-.025,.21),J*Math.sin(U)));W(ce.x,ce.y,ce.z,ne.x,ne.y,ne.z,.034,.012);const Q=D*w(_,.14,.21);we(ne.x,ne.y,ne.z,Q*.82,.84);for(let K=0;K<18;K++){const re=K*2.4+U,ue=(K+.5)/9-1,_e=Math.sqrt(1-ue*ue),Se=new j(Math.cos(re)*_e,ue*.84,Math.sin(re)*_e).multiplyScalar(Q),Ee=ne.clone().addScaledVector(Se,.53),le=ne.clone().add(Se);W(ne.x,ne.y,ne.z,le.x,le.y,le.z,.011,.004);for(let ie=0;ie<Math.ceil(6+6*N);ie++){const Pe=le.clone().lerp(Ee,C()*.42);Qe(h,Pe.x,Pe.y,Pe.z,w(C,.55,2.25),Math.PI/2-re+w(C,-1.35,1.35),w(C,-.75,.75),w(C,.1,.18),yt(C,ee%3===0?2:0))}}}}B.push({x:y,z,r:.3}),Y.push({x:y,z,kind:"cicada"})},lt=(y,z,q)=>{const D=y+w(a,-.4,.4),T=z+w(a,-.4,.4);W(y,0,z,D,q,T,.26,.2,E),W(D,q-.6,T,D,q+.15,T,.3,.34,E);const _=26;for(let C=0;C<_;C++){const G=C%3===0,Z=G?w(a,.35,.75):w(a,-.45,.1),V=C*2.399+a()*.25;Qe(p,D,q+(G?.12:0),T,Z,V,w(a,-.15,.15),(G?.75:1)*w(a,.9,1.15),yt(a,2))}B.push({x:y,z,r:.35})},be=(y,z,q)=>{W(y,0,z,y,q*.3,z,.12,.1);const D=new D0(.06,.5,q-.7,10,6),T=D.getAttribute("position");for(let C=0;C<T.count;C++){const G=T.getY(C)/(q-.7)+.5,Z=Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(T.getZ(C),T.getX(C)),te=Z*(.9+.15*Math.sin(V*5+G*9));T.setXYZ(C,Math.cos(V)*te,T.getY(C),Math.sin(V)*te)}D.computeVertexNormals(),D.translate(y,.7+(q-.7)/2,z),x.push(D);const _=Math.round(1700*N);for(let C=0;C<_;C++){const G=a(),Z=.6+G*(q-.6),V=.55*Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,te=a()*Math.PI*2;Qe(l,y+Math.cos(te)*V,Z,z+Math.sin(te)*V,w(a,-1.2,0),te+Math.PI/2,w(a,-.5,.5),w(a,.13,.18),yt(a,1))}},[Te,Ne]=$(Fe,-2.93,-.24);if(!n(Te,Ne,.3)){const y=We(22031);se([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),se([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const z=We(22034);for(const q of[-1,1]){const D=q<0?-.88:.36,T=q<0?2.24:2.56;for(let _=0;_<5;_++){const C=w(y,-3.05,-2.42),G=q*(.32+_*.29),Z=w(y,2.71,3.16),V=se([[-2.86,D,T,.033],[(C-2.86)/2,D*.45+G*.55,T+(Z-T)*.37,.021],[C,G,Z,.008]]),[te,xe]=$(Fe,C,G);me(te,Z,xe,w(y,.26,.41),162,1,h,.155,void 0,z);const ce=V.getPoint(.64),[ee,U]=$(Fe,C+.115,G+q*.09),J=Math.max(2.45,Z-.28);W(ce.x,ce.y,ce.z,ee,J,U,.014,.003,b),me(ee,J,U,w(y,.124,.195),59,1,h,.14,void 0,z)}}}dt(-149.3,37,4.6,2.6,!0),dt(-147.2,42.8,4.2,2.4,!0),dt(-168.46,11.7,6,3.4,!1),dt(-163,15.9,5.2,3,!1),dt(-175.35,7,4.4,3,!0),dt(-158.37,62.56,4,2.2,!0),dt(-139,47,5,3,!1),dt(-166.5,79.7,4.2,2.4,!0);const Re=f0();lt(-188.4,75.6,9),Re();for(const[y,z,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])lt(y,z,q);for(const[y,z,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])be(y,z,q);const Ce=(y,z,q)=>{for(let T=0;T<34;T++){const _=T/34,C=.15+_*1.15,G=new Ye(w(a,.1,.14),w(a,.2,.25),w(a,.15,.19));Qe(u,y,.04,z,-C,T*2.399+a()*.2,0,q*(1.05-_*.45)*w(a,.9,1.1),G)}B.push({x:y,z,r:.35*q+.2})},Be=(y,z,q=1)=>{for(let D=0;D<12;D++){const T=a()*6.3,_=w(a,.1,.6);W(y,0,z,y+Math.sin(T)*Math.sin(_)*.5*q,Math.cos(_)*.5*q,z+Math.cos(T)*Math.sin(_)*.5*q,.012*q,.01*q),Qe(u,y+Math.sin(T)*Math.sin(_)*.5*q,Math.cos(_)*.5*q,z+Math.cos(T)*Math.sin(_)*.5*q,-_-.2,T,w(a,-.3,.3),w(a,.5,.75)*q,yt(a,0))}for(let D=0;D<4;D++){const T=y+w(a,-.25,.25),_=w(a,.85,1.1)*q,C=z+w(a,-.25,.25);W(y,0,z,T,_,C,.009*q,.005*q),Qe(f,T,_,C,0,a()*6,1.4,.06,new Ye(.8,.28,.03))}B.push({x:y,z,r:.4})};lt(-169.9,11.6,5.4),lt(-169.7,28.4,4.3),Be(-178.87,26.5,2.4),Be(-178.15,26.19,2.1),Be(-172.2,28.4),Ce(-178,28.1,.75),Ce(-183.1,12.5,.9),Ce(-169.4,12.2,.7);const He=(y,z,q,D,T,_,C=0,G=0)=>{const Z=Math.hypot(q-y,D-z),V=(q-y)/Z,te=(D-z)/Z,xe=new ho(Z-C,T-.08,_-.1);if(G>0){const ee=xe.getAttribute("position");for(let U=0;U<ee.count;U++)ee.getX(U)<0&&ee.setX(U,ee.getX(U)+G)}xe.rotateY(-Math.atan2(te,V)),xe.translate((y+q-C*V)/2,(T-.08)/2,(z+D-C*te)/2),x.push(xe);const ce=Math.round(Z*_*260*N);for(let ee=0;ee<ce;ee++){const U=w(a,0,Z-C),J=a();let ne=w(a,-.5,.5)*_,Q=w(a,.05,T);J<.4?Q=T+w(a,-.04,.02):ne=(J<.7?-.5:.5)*_+w(a,-.03,.03);const K=U<G?lo([l.mats,l.cols]):void 0;Qe(l,y+V*U-te*ne,Q,z+te*U+V*ne,w(a,-1.5,1.5),a()*6.3,w(a,-1,1),.07*w(a,.8,1.2),yt(a,1)),K==null||K()}for(let ee=.3;ee<Z-C;ee+=.6)B.push({x:y+V*ee,z:z+te*ee,r:_*.5+.05})};for(const[y,z,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const D=y<=.2?f0(!0):void 0,T=y===3.1?4.75-y:0;He(...$(mt,y,1.23),...$(mt,z,1.23),q,.59,0,T);for(let _=y+.28;_<z;_+=.47){const[C,G]=$(mt,_,1.11),Z=_<y+T?f0(!0):void 0;me(C,q-.1,G,.24,95,0,h,.072,{col:()=>new Ye(.36,.45,.84),frac:.24,sc:f,size:.043}),Z==null||Z()}D==null||D()}{const y=We(22862540),z=new ho(2,2,2,27,9,6).toNonIndexed(),q=z.getAttribute("position");for(let ue=0;ue<q.count;ue++){const _e=q.getX(ue),Se=q.getY(ue),Ee=q.getZ(ue),le=Et.smoothstep(Se,.35,1),ie=1-Et.smoothstep(_e,-1,-.74),Pe=1.63+1.49*_e+ie*(.093*Ee*Ee+.06*le),$e=Et.smoothstep(Pe,2.02,3.1),Xe=1.29-.15*ie+.044*Math.sin(Pe*5+Ee)+.024*Math.cos(13*Pe-Ee)-.047*Ee*Ee,ct=Et.lerp(Xe,1.46,$e),Oe=Se===-1?-.01:.24+(ct-.24)*(.5+.5*Se),gt=Et.clamp(.235+.2*Pe,.425,.835),Ze=1-Et.smoothstep(Oe-gt,.03,.35),bt=1.284+Ee*(.235-.042*le-.046*ie)+.013*Math.sin(9*Pe+Se),qt=Et.lerp(bt,1.23+.245*Ee,$e),St=Et.lerp(qt,.984+.009*Math.sin(13*Pe),Ze*Math.max(0,-Ee)),[Gt,Nt]=$(mt,Pe,St);q.setXYZ(ue,Gt,Oe,Nt)}z.computeVertexNormals(),x.push(z);const D=new j,T=new j,_=new j,C=new j,G=new j,Z=new j,V=new j,te=new A0,xe=new j,ce=new j,ee=We(25402286),U=We(22862541),J=new xo(D,T,_);for(let ue=0;ue<q.count;ue+=3){D.fromBufferAttribute(q,ue),T.fromBufferAttribute(q,ue+1),_.fromBufferAttribute(q,ue+2),J.getNormal(C);const _e=-C.x*mt.cx-C.z*mt.cz,Se=-C.x*mt.ax-C.z*mt.az,Ee=Math.max(.08,_e,Se*1.52,C.y*.55),le=Math.floor(685*Math.sqrt(N)*J.getArea()*Ee+y());for(let ie=0;ie<le;ie++){V.lerpVectors(D,T,y()).lerp(_,1-Math.sqrt(y()));const[Pe,$e]=ot(mt,V.x,V.z);if(V.y<Math.min(.87,Math.max(.45,.26+.2*Pe)))continue;Z.set(0,1,0),Math.abs(C.y)>.94&&Z.set(1,0,0),Z.cross(C).normalize().applyAxisAngle(C,ee()*Math.PI);const Xe=Et.smoothstep(V.y,.58,1.37),ct=Et.smoothstep(Pe,2.16,3.1),Oe=Et.smoothstep(Pe,.31,2.95)*(.36+.64*Xe),gt=yt(ee,ee()<.26+.55*Oe?2:1).multiplyScalar((w(ee,.86,1.51)+.28*Xe)*(1+.19*Oe));gt.r*=1+.28*Xe+.21*Oe,gt.b*=1-.14*Xe-.17*Oe;for(const Ze of[-1,1]){G.copy(Z).multiplyScalar(Ze).addScaledVector(C,w(ee,.27,.83)),G.y+=w(ee,-.21,.16)+.25*Xe,G.normalize(),xe.crossVectors(G,C).normalize().applyAxisAngle(G,w(ee,-.62,.62)),te.makeBasis(xe,G,ce.crossVectors(xe,G));const bt=.89*($e-.921);te.scale(ce.setScalar(Math.min(bt,w(ee,.049-.01*ct,.09-.025*ct)))).setPosition(V),l.add(te,gt.clone().multiplyScalar(w(ee,.79,1.18)))}if(V.y>1.01&&$e<1.26&&U()<.031){const Ze=new Ye(.35,.48,.91).multiplyScalar(w(U,.81,1.13));for(let bt=0;bt<4;bt++)Qe(f,V.x,V.y,V.z,U()*6,bt*2.4,U()*6,w(U,.024,.043),Ze)}}}const ne=new ho(2,2,2,20,9,5).toNonIndexed(),Q=ne.getAttribute("position");for(let ue=0;ue<Q.count;ue++){const _e=Q.getX(ue),Se=Q.getY(ue),Ee=Q.getZ(ue),le=4.033+.941*_e,ie=Et.smoothstep(le,3.1,3.44),Pe=Et.smoothstep(le,3.77,4.38),$e=Pe*Math.sin(Math.PI*Et.clamp((le-3.77)/1.31,0,1)),Xe=Ee*Ee*Et.smoothstep(Se,.48,1),Oe=.588+(1.46+ie*(.029+.019*Math.sin(le*9+Ee)-.043*Xe)+$e*(.21-.109*Xe+.016*Math.cos(21*le))-.588)*(.5+.5*Se),gt=Et.smoothstep(Oe,.845,1.22),bt=1.23+(.245+ie*(.009*Math.sin(le*11+Se)-.046*Xe)+$e*(.02-.08*Se*Se))*Ee+ie*(.042-.018*Pe)*(1-gt),[qt,St]=$(mt,le,bt);Q.setXYZ(ue,qt,Oe,St)}ne.computeVertexNormals(),x.push(ne);const K=We(22862544),re=We(22862555);for(let ue=0;ue<Q.count;ue+=3){J.setFromAttributeAndIndices(Q,ue,ue+1,ue+2),J.getNormal(C);const _e=-C.x*mt.cx-C.z*mt.cz,Se=Math.max(0,_e,C.y*.36),Ee=Math.floor(1990*Math.sqrt(N)*J.getArea()*Se+K());for(let le=0;le<Ee;le++){V.lerpVectors(D,T,K()).lerp(_,1-Math.sqrt(K()));const[ie,Pe]=ot(mt,V.x,V.z);if(V.y<.865)continue;const $e=Et.smoothstep(ie,3.82,4.49),Xe=w(K,.042,.067)+$e*w(K,.009,.032),ct=Math.min(Xe,.88*(5.02-ie),.88*(Pe-.922));if(ct<.029)continue;Z.set(0,1,0),Math.abs(C.y)>.94&&Z.set(1,0,0),Z.cross(C).normalize().applyAxisAngle(C,K()*6.28),G.copy(Z).addScaledVector(C,w(K,.36,1.12)),G.y+=w(K,-.17,.56),G.normalize(),xe.crossVectors(G,C).normalize().applyAxisAngle(G,w(K,-.58,.58)),te.makeBasis(xe,G,ce.crossVectors(xe,G)),te.scale(ce.setScalar(ct)).setPosition(V);const Oe=Et.smoothstep(V.y,.86,1.45),gt=Et.smoothstep(ie+.055*Math.sin(18*V.y),4.13,4.97),Ze=yt(K,K()<.81-.19*$e?2:0);Ze.r*=1.31+.19*Oe-.09*$e,Ze.b*=.78-.09*Oe+.12*$e,Ze.multiplyScalar((w(K,.94,1.82)+Oe*.42)*(.8+.2*Oe)*(1-.35*gt)),l.add(te,Ze),_e>.55&&re()<$e*(.13+.32*gt)*Oe&&(G.applyAxisAngle(C,w(re,1.45,3.17)),xe.crossVectors(G,C).normalize(),te.makeBasis(xe,G,ce.crossVectors(xe,G)),te.scale(ce.setScalar(ct*w(re,.72,.98))).setPosition(V),l.add(te,Ze.multiplyScalar(w(re,1.15,1.45))))}}}for(const y of[-1,1]){const z=$(z0,-.3,y*1.6),q=$(z0,-3.7,y*1.6);He(...z,...q,y>0?1.1:.74,.68)}He(Mt.x0+.6,Mt.z1-.55,Mt.x1-2.2,Mt.z1-.55,.85,.7),He(Mt.x0+.5,Mt.z0+.8,Mt.x0+.5,Mt.z1-2.6,.95,.7),He(Mt.x0+1.2,Mt.z0+.5,Mt.x1-3,Mt.z0+.5,.8,.6);{const y=Math.round(9e3*N);for(let z=0;z<y;z++){const q=w(a,Mt.x0+.9,Mt.x1-.3),D=w(a,Mt.z0+.9,Mt.z1-1);if(nn(q,D))continue;const T=new Ye(w(a,.05,.1),w(a,.12,.2),w(a,.025,.045));Qe(m,q,0,D,w(a,-.35,.35),a()*6.3,w(a,-.3,.3),w(a,.06,.11),T)}}for(const y of _n.trees.slice(1)){const[z,q]=y.point;W(z,0,q,z,y.trunk+.54,q,.065,.04),me(z,y.trunk+y.crownHeight/2,q,y.crown/2,960,1,h,.076),B.push({x:z,z:q,r:.15})}for(const y of Lo.cypresses)be(y.at[0],y.at[1],y.height);for(const y of Ho.planters){const z=y.id===Lo.lamp.bed?f0(!0):void 0,q=(y.o[0]+y.o[1])/2;He(...$(M0,y.s[0],q),...$(M0,y.s[1],q),y.planting.height,.34);for(let D=y.s[0]+.2;D<y.s[1];D+=.37){const[T,_]=$(M0,D,q),C=y.id==="elena-south-east-bed-mouth"&&D<1.8,G=w(Jt,1.14,1.38);me(T,C?G-.075:G,_,C?.159:.245,126,0,h,.068,{col:()=>new Ye(.85,.15,.025),frac:.12,sc:f,size:.044})}z==null||z()}{const y=We(23302358),z=We(23302367),q=new ho(2,2,2,32,10,4).toNonIndexed(),D=q.getAttribute("position");for(let le=0;le<D.count;le++){const ie=D.getX(le),Pe=D.getY(le),$e=D.getZ(le),Xe=1-Et.smoothstep(ie,-1,-.72),ct=Et.smoothstep(Pe,.38,1),Oe=3.51+1.64*ie+Xe*.07*$e*$e-.035*(1-Xe)*ct,Ze=.097+(1.28-.94*Xe+.042*Math.cos(6*Oe+$e)+.026*Math.sin(15*Oe)-.042*$e*$e-.097)*(.5+.5*Pe),bt=Et.smoothstep(Ze,.16,.39),qt=.012*Math.sin(11*Oe+5*Pe),St=-1.125+.072*$e+bt*(.041-.014*ct+qt+$e*(.047-.021*ct-.021*Xe)),[Gt,Nt]=$(M0,Oe,St);D.setXYZ(le,Gt,Ze,Nt)}q.computeVertexNormals(),x.push(q);const T=new xo,_=new j,C=new j;for(let le=0;le<D.count;le+=3){T.setFromAttributeAndIndices(D,le,le+1,le+2),T.getNormal(_);const ie=_.x*M0.cx+_.z*M0.cz,Pe=Math.max(ie,Math.abs(_.x*M0.ax+_.z*M0.az),_.y,0),$e=Math.floor(T.getArea()*Pe*2130*Math.sqrt(N)+y());for(let Xe=0;Xe<$e;Xe++){C.lerpVectors(T.a,T.b,y()).lerp(T.c,1-Math.sqrt(y()));const[,ct]=ot(M0,C.x,C.z),Oe=Math.min(w(y,.052,.085),.87*(ct+1.222),.87*(C.y-.153));if(Oe<.036)continue;const gt=yt(y,y()<.24?2:0).multiplyScalar(w(y,.86,1.53)+.32*C.y);if(Qe(l,C.x,C.y,C.z,w(y,.34,2.57),y()*6.28,y()*6.28,Oe,gt),C.y>1.13&&ie>.2&&z()<.012)for(let Ze=0;Ze<4;Ze++)Qe(f,C.x,C.y,C.z,z()*6,Ze*2.4,z()*6,.036,new Ye(.87,.081,.018))}}const G=We(23302196),Z=Lo.lamp,V=u.geo.getAttribute("position");for(const[le,ie,Pe]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let $e=0;$e<46;$e++){const[Xe,ct]=$(M0,le+w(G,-.036,.036),ie+w(G,-.018,.018)),Oe=w(G,.54,1.18)*Pe;ys.set(-w(G,.16,1.08),2.4*$e,w(G,-.3,.3),"YXZ"),ts.compose(Us.set(Xe,.104,ct),bs.setFromEuler(ys),os.setScalar(Oe));let gt=!0;for(let Ze=0;Ze<V.count;Ze++){C.fromBufferAttribute(V,Ze).applyMatrix4(ts);const[bt,qt]=ot(M0,C.x,C.z),St=.094*Oe*Math.abs(V.getY(Ze));if(qt-St<-1.239||qt+St>-.856||Math.hypot(bt-Z.s,qt-Z.o)<.096+St||C.y-St<.168&&(bt-St<.982||qt-St<-1.218||qt+St>-1.032)){gt=!1;break}}gt&&u.add(ts,yt(G,2).multiplyScalar(w(G,.71,1.85)))}const te=We(2265067);for(let le=0;le<24;le++){const[ie,Pe]=$(M0,1.143+w(te,-.012,.012),-1.541+w(te,-.012,.012)),$e=w(te,.19,1.03);Qe(u,ie,-.001,Pe,-$e,.55+w(te,-.23,.305),w(te,-.09,.09),w(te,.073,.114)+.033*$e,yt(te,2).multiplyScalar(w(te,.82,1.68)))}const xe=(le,ie,Pe)=>{const[$e,Xe]=$(M0,le,ie);return new j($e,Pe,Xe)},ce=We(22872330),ee=new j,U=(le,ie,Pe,$e)=>W(le.x,le.y,le.z,ie.x,ie.y,ie.z,Pe,$e),J=[1.848,-1.073,1.288];let ne=xe(1.88,-1.146,.096);for(const[le,ie,Pe,$e]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...J,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Xe=xe(le,ie,Pe);U(ne,Xe,.015,.011),ne=Xe;for(let ct=0;ct<4;ct++){const Oe=le-$e*(1-.45*ct),gt=ct===0?-.963:w(ce,-1.09,-.976),Ze=xe(Oe,gt,Pe+w(ce,-.075,.156));U(Xe,Ze,.007,.003);for(let bt=0;bt<Math.round(48*N);bt++)ee.lerpVectors(Xe,Ze,ce()),Qe(h,ee.x,ee.y,ee.z,ce()*3,2.4*bt,ce()*6,w(ce,.038,.081),yt(ce).multiplyScalar(w(ce,.92,1.64)));if(ct===0&&(Pe<.4||Pe>1.2))for(let bt=0;bt<9;bt++)ee.lerpVectors(Xe,Ze,w(ce,.7,1)),Qe(f,ee.x,ee.y,ee.z,2.4*bt,ce()*6,ce()*6,w(ce,.023,.043),new Ye(.92,w(ce,.035,.14),.012))}}const Q=We(22872358),K=(le,ie,Pe,$e=1)=>{const Xe=new j,ct=new j,Oe=new j,gt=new j,Ze=new j,bt=new A0;let qt=Q()*Math.PI;for(const[St,Gt,Nt]of ie){const Ht=xe(St,Gt,Nt);U(le,Ht,Pe,.76*Pe),Pe*=.76,Xe.subVectors(Ht,le).normalize();const Vt=.011/(N*le.distanceTo(Ht));for(let Qt=Vt*Q();Qt<1;Qt+=Vt*w(Q,.49,1.69)){ee.lerpVectors(le,Ht,Qt),qt+=w(Q,.88,2.18),ct.set(0,1,0),Math.abs(Xe.y)>.93&&ct.set(1,0,0),ct.cross(Xe).normalize().applyAxisAngle(Xe,qt);const G0=$e*w(Q,.039,.067)*(.83+Math.min(.25,55*Pe));for(const Y0 of[-1,1]){Oe.copy(ct).multiplyScalar(Y0).applyAxisAngle(Xe,w(Q,-.35,.35)),Oe.addScaledVector(Xe,w(Q,.16,.85)),Oe.y+=w(Q,-.24,.42),Oe.normalize(),gt.crossVectors(Oe,Xe).normalize().applyAxisAngle(Oe,w(Q,-.89,.89)),bt.makeBasis(gt,Oe,Ze.crossVectors(gt,Oe)),bt.scale(Ze.setScalar(G0*w(Q,.72,1.07))).setPosition(ee);const wo=yt(Q,Q()<.3?2:0).multiplyScalar(w(Q,.79,1.53));h.add(bt,wo)}}le=Ht}return le},re=K(xe(...J),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ue=K(re,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),_e=K(re,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);K(ue,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),K(ue,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Se=K(xe(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Ee=K(Se,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);K(Se,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),K(Se,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),K(Ee,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),K(Ee,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),K(Ee,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),K(_e,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),K(_e,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const y of za){const[z,q,D,T]=y;for(let _=0;_<3800*N;_++){const C=a(),G=a(),Z=J=>(1-G)*(z[J]+(q[J]-z[J])*C)+G*(T[J]+(D[J]-T[J])*C),V=Z(0),te=Z(1),xe=w(a,-.38,.38),ce=a()*6.28,ee=w(a,.035,.076),U=yt(a,2);Math.hypot(V+154.68,te-61.42)<.445||Qe(m,V,.098,te,xe,ce,0,ee,U)}}{const y=We(23422539);for(let z=0;z<3;z++){const q=z*2.4;for(let D=0;D<5;D++){const T=q+w(y,-.35,.39),_=.094+.016*D+w(y,-.007,.007),C=new so(1,0);C.scale(w(y,.013,.027),w(y,.007,.014),w(y,.021,.043)),C.rotateY(T+w(y,-.82,.82)),C.translate(pt+_*Math.sin(T),.095,Xt+_*Math.cos(T)),M.push(C)}}for(let z=0;z<37;z++){const q=y()*Math.PI*2,D=w(y,.137,.257),T=pt+D*Math.sin(q),_=Xt+D*Math.cos(q),C=y()<.39,G=Math.floor(w(y,3,8));for(let Z=0;Z<G;Z++){const V=C?new Ye(.29,.19,.058):yt(y,2),te=w(y,.022,.047);ys.set(w(y,.43,1.26),q+Z*2.4,w(y,-.21,.21),"YXZ"),Us.set(T+w(y,-.009,.009),.097,_+w(y,-.009,.009)),os.set(te*w(y,1.55,2.65),te,te),m.add(ts.compose(Us,bs.setFromEuler(ys),os),V.multiplyScalar(w(y,.61,1.32)))}}}for(const y of[-1,1]){const[z,q]=$(i0,-1.55,y*1.34);for(let _=0;_<24;_++)Qe(c,z,Pt+.08,q,-w(Jt,.14,.83),_*2.4,0,w(Jt,.65,1.42),yt(Jt,0));const[D,T]=$(i0,H0-1.65,y*.83);A.obox(D,T,1,0,.013,.013,2.82,3.46),me(D,2.78,T,.36,325,1,h,.075);for(let _=0;_<6;_++){const C=_*2.39;for(let G=0;G<11;G++)Qe(h,D+Math.cos(C)*.22,2.73-G*.05,T+Math.sin(C)*.22,2.1,C+G,0,.135,yt(Jt,0))}}lt(-122.57,81.95,7.1),dt(-138.07,82.45,4.3,2.2,!0),dt(-142.07,86.45,5.7,3.4,!1),dt(-139.07,98.45,5.5,2.6,!1);for(const[y,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Be(y,z,2.6);He(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const z=y/32,q=-138.39+z*3.68,D=90.36+z*8.22;me(q,w(Jt,1.27,1.48),D,w(Jt,.21,.32),90,1,h,.085,{col:()=>new Ye(.71,.024,.04),frac:.085,sc:f,size:.057})}He(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)me(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,h,.08,{col:()=>new Ye(.71,.024,.04),frac:.09,sc:f,size:.055});He(-135.95,83.3,-125,82.1,1.15,.65),He(-124.9,82.1,-118.3,83.5,1.14,.69),He(-118.2,86.22,-117.1,93.57,1.04,.85),He(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Be(y,z,2.38);dt(-112.4,84.9,5.7,3.3,!1),lt(-111.8,89.3,8.7),be(-115.2,86.8,5.4);const Ue=We(23612202);for(const y of[-1,1]){const z=(C,G,Z)=>{const[V,te]=$(Fe,k0.a0+C,y*G);return[V,Le+Z,te]},q=z(.58,1.18,0),D=z(.26,1.09,1.19),T=z(.205,.99,2.28);W(...q,...D,.031,.019),W(...D,...T,.019,.013);const _=y>0?6:3;for(let C=0;C<_;C++){const G=.24+.77*C/(_-1),Z=y>0&&(C===2||C===4||C===5),V=z(.095,G+.08,2.47+Ue()*.055),te=z(-.21,G,Z?2.74+Ue()*.26:2.45+Ue()*.12);W(...T,...V,.01,.007),W(...V,...te,.007,.004);const xe=z(-.25,G-.08,te[1]-Le-.16);W(...te,...xe,.004,.002);for(const[ce,ee]of[[V,te],[te,xe]])for(let U=0;U<29*N;U++){const J=Ue(),ne=ce[0]+J*(ee[0]-ce[0]),Q=ce[1]+J*(ee[1]-ce[1]),K=ce[2]+J*(ee[2]-ce[2]);Qe(h,ne,Q,K,Ue()*3,U*2.4,Ue()*6,w(Ue,.064,.125),yt(Ue,1).multiplyScalar(w(Ue,.78,1.68))),Z&&U%4===0&&Qe(i,ne,Q,K,Ue()*6,Ue()*6,Ue()*6,.078,So(Ue))}}}const rt=We(2361),et=(y,z,q=.065)=>{const[D,T]=$(Fe,k0.a1-q,y);return[D,Le+z,T]},it=et(-.74,.65),Ke=et(-.49,1.06);W(...et(-1.09,0,.2),...it,.026,.018),W(...it,...Ke,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const z=et(y*.78-.13,w(rt,1.43,1.89)),q=et(y,w(rt,1.94,2.24),.1);W(...Ke,...z,.008,.005),W(...z,...q,.005,.002);for(let D=0;D<42*N;D++){const T=rt(),_=z[0]+T*(q[0]-z[0]),C=z[1]+T*(q[1]-z[1]),G=z[2]+T*(q[2]-z[2]);Qe(h,_,C,G,rt()*3,D*2.4,rt()*6,w(rt,.055,.098),yt(rt,1))}}const zt=(y,z,q,D,T,_,C)=>{const G=z<0||y<0,Z=G?.138:.385,V=We(C),te=new so(1,3),xe=te.getAttribute("position"),ce=ne=>Math.sign(ne)*Math.pow(Math.abs(ne),G?.47:.86),ee=Z+T*.42;for(let ne=0;ne<xe.count;ne++){const Q=xe.getX(ne),K=xe.getY(ne),re=xe.getZ(ne),ue=Math.sin(8*Q+4*K+12*re+C),_e=z+D*ce(re),[Se,Ee]=$(Ft,-y+q*ce(Q)+.0101*_e,_e);xe.setXYZ(ne,Se,ee+T*ce(K)*(.58+.045*ue),Ee)}te.computeVertexNormals(),x.push(te);const U=new j,J=new j;for(let ne=0;ne<_*N;ne++){const Q=3*Math.floor(V()*xe.count/3);if(U.fromBufferAttribute(xe,Q).lerp(J.fromBufferAttribute(xe,Q+1),V()),U.lerp(J.fromBufferAttribute(xe,Q+2),1-Math.sqrt(V())),U.y<(G?.198:Z+.004))continue;const K=Et.smoothstep(U.y,ee,Z+T),re=yt(V,1).multiplyScalar(w(V,.65,1.28)+.46*K);G||re.multiplyScalar(.68),re.r*=1.18+.3*K,Qe(l,U.x,U.y,U.z,w(V,.25,1.82),ne*2.4,V()*6.28,w(V,.036,G?.063:.074),re)}};zt(1.128,-1.347,.162,.382,.235,2950,28001),zt(1.38,-1.128,.205,.161,.224,1820,28002),zt(1.17,1.27,.16,.22,.13,400,29671),zt(1.46,1.55,.21,.18,.16,460,29672),zt(1.23,1.91,.19,.22,.19,510,29673);for(const[y,[z,q,D,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())zt(-1.15,z,D,q,T,610,21970+y);const r0=We(2197),d0=We(2799),l0=[],st=(y,z,q)=>{const[D,T]=$(Ft,y+.0101*z,z);return new j(D,q,T)},At=(y,z,q)=>{W(y.x,y.y,y.z,z.x,z.y,z.z,q?.005:.009,.002,q?k:l0);const D=new j,T=Math.round((q?16:24)*N);for(let _=0;_<T;_++){D.lerpVectors(y,z,.09+.91*(_+1)/T);const C=q?w(d0,.22,1.44):w(d0,1.32,2.68),G=q?w(d0,.031,.068):w(d0,.075,.148),Z=yt(d0,1).multiplyScalar(w(d0,.54,1.26));q?Z.multiply(new Ye(1.74,1.11,1.44)):Z.multiply(new Ye(1.48,1.23,1.06)),Qe(q?l:h,D.x,D.y,D.z,C,2.4*_,d0()*6.28,G,Z)}};for(let y=0;y<28;y++){const z=-1.53+y*.112,q=st(1.15,z,.115),D=st(w(r0,1.1,1.19),z,w(r0,.19,.28));W(q.x,q.y,q.z,D.x,D.y,D.z,.014,.009);for(let T=0;T<6;T++){const _=st(w(r0,1.01,1.3),z+w(r0,-.096,.096),w(r0,.34,.43)+.027*Math.cos(y*.45));At(D,_,!0)}}const Bt=y=>se(y.map(([z,q,D,T])=>{const _=st(z,q,D),[C,G]=ot(Fe,_.x,_.z);return[C,G,D,T]}),l0),u0=[Bt([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Bt([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Bt([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Bt([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Bt([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Bt([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const w0=We(21972799);for(const[y,z]of u0.entries()){const q=y===0?11:31;for(let D=0;D<q;D++){const T=z.getPointAt((y===0?.59:.38)+(y===0?.41:.62)*D/(q-1)),[_,C]=ot(Ft,T.x,T.z),G=st(w(r0,1.38,1.66),C+w(r0,-.13,.13),T.y+w(r0,-.33,.26));At(T,G,!1);const Z=T.clone().lerp(G,.64);At(Z,st(_-.0101*C-.12,C+w(r0,-.16,.16),G.y+.14),!1);const V=2+Math.floor(4*w0());for(let te=0;te<V;te++){const xe=T.clone().lerp(G,w(w0,.22,.98)),ce=st(w(w0,1.26,1.62),C+w(w0,-.12,.12),xe.y+w(w0,-.23,.09));At(xe,ce,!1)}}}{const y=va.walls.find(ee=>ee.id===Lo.sign.wall),[z,q]=y.points,D=Kt(z,[q[0]-z[0],q[1]-z[1]]),T=(ee,U,J)=>{const[ne,Q]=$(D,ee,-y.thickness/2-J);return new j(ne,U,Q)},_=We(23422286),C=We(22862342),G=(ee,U,J,ne,Q)=>{W(ee.x,ee.y,ee.z,U.x,U.y,U.z,J,ne);const K=new j;for(let re=0;re<Math.round(Q*N);re++){K.lerpVectors(ee,U,_());const ue=yt(_,1).multiplyScalar(w(_,.85,1.72));Qe(h,K.x,K.y,K.z,w(_,.44,2.62),re*2.4,w(_,-.8,.8),w(_,.041,.083),ue)}},Z=T(1.76,.064,.29),V=T(1.65,.52,.139),te=T(1.71,.93,.115),xe=T(1.44,1.34,.136);G(Z,V,.026,.019,8),G(V,te,.019,.014,16),G(te,xe,.014,.009,25);const ce=[[xe,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[xe,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[te,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[V,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ee,U]of ce){let J=ee;for(const[ne,[Q,K]]of U.entries()){const re=T(Q,K,w(_,.11,.195));G(J,re,.009-.0014*ne,.006-.001*ne,ne===0?19:10);const ue=T(Q+.04,K+w(_,-.07,.054),w(_,.2,.26));G(re,ue,.003,.001,12);const _e=K>1?5:3;for(let Se=0;Se<_e;Se++){const Ee=J.clone().lerp(re,(Se+.5)/_e),[le]=ot(D,Ee.x,Ee.z),ie=T(le+w(C,-.035,.075),Math.min(1.51,Ee.y+w(C,-.108,.072)),w(C,.206,.312));G(Ee,ie,.003,.001,29)}J=re}}for(let ee=0;ee<52;ee++){const U=T(w(_,1.42,1.95),.07,w(_,.255,.36)),J=T(w(_,1.16,2.17),w(_,.24,.56),w(_,.15,.56));G(U,J,.007,.002,23)}}{const y=We(228719),z=We(228759),q=new so(1,2),D=q.getAttribute("position"),T=ee=>Math.sign(ee)*Math.pow(Math.abs(ee),.65);for(let ee=0;ee<D.count;ee++){const U=T(D.getX(ee)),J=T(D.getY(ee)),ne=T(D.getZ(ee)),[Q,K]=$(Tt,-1.014+.29*U,-.952+.052*ne),re=.348-.045*U+.014*Math.sin(7*U+3*ne);D.setXYZ(ee,Q,.052+(.5+.5*J)*(re-.052),K)}q.computeVertexNormals(),x.push(q);for(const[ee,U]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let J=0;J<9;J++){const[ne,Q]=$(Tt,ee+w(y,-.021,.021),w(y,-.974,-.935)),K=J%3-1,[re,ue]=$(Tt,ee+w(y,-.038,.043),-.948+K*.047+w(y,-.013,.013)),_e=U+w(y,-.032,.023)-.022*Math.abs(K);W(ne,0,Q,re,_e,ue,.003,.001);for(let Se=0;Se<3;Se++)Qe(h,re,_e,ue,w(y,.46,1.37),J*1.84+Se*2.14,w(y,-.49,.49),w(y,.029,.048),yt(y,2))}const _=new xo,C=new j,G=new j,Z=new j,V=new j,te=new j,xe=new A0,ce=We(228764);for(let ee=0;ee<D.count;ee+=3){_.setFromAttributeAndIndices(D,ee,ee+1,ee+2).getNormal(G);const U=-G.x*Tt.cx-G.z*Tt.cz,J=G.x*Tt.ax+G.z*Tt.az,ne=Math.max(.09,U,-J,.87*G.y),Q=Math.floor(5400*Math.sqrt(N)*_.getArea()*ne+z());for(let K=0;K<Q;K++){C.lerpVectors(_.a,_.b,z()).lerp(_.c,1-Math.sqrt(z()));const re=C.y<.177;if(re&&(C.y<.074||U<.15))continue;const ue=re?ce:z;Z.set(0,1,0),Math.abs(G.y)>.95&&Z.set(1,0,0),Z.cross(G).normalize().applyAxisAngle(G,ue()*6.28).addScaledVector(G,w(ue,.29,.96)).normalize(),V.crossVectors(Z,G).normalize().applyAxisAngle(Z,w(ue,-.64,.64)),xe.makeBasis(V,Z,te.crossVectors(V,Z));const[_e,Se]=ot(Tt,C.x,C.z),Ee=Math.min(w(ue,.037,.059),.88*(_e+1.356),.88*(-.818-Se)),le=yt(ue,2).multiplyScalar(w(ue,.65,1.31)+.48*Et.smoothstep(C.y,.21,.39));le.r*=1.23,le.b*=.63,h.add(xe.scale(te.setScalar(Ee)).setPosition(C),le)}}}{const y=We(23582367),z=We(21962245),q=(U,J,ne)=>{const[Q,K]=$(Tt,U,J);return new j(Q,ne,K)},D=U=>{se(U.map(([K,re,ue,_e])=>{const[Se,Ee]=ot(Fe,...$(Tt,K,re));return[Se,Ee,ue,_e]}),l0);const[J,ne,Q]=U[U.length-1];return q(J,ne,Q)},T=(U,J,ne,Q)=>W(U.x,U.y,U.z,J.x,J.y,J.z,ne,Q,l0);D([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const _=D([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),C=D([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),G=D([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Z=[[_,-.862,.51,2.72],[_,-.96,.73,2.98],[_,-1.18,.64,3.18],[_,-1.29,.91,2.92],[_,-1.33,.37,3.14],[G,-1.13,1.09,3.22],[G,-1.39,.82,3.435],[G,-1.63,.51,3.43],[G,-1.71,1.1,3.16],[G,-1.89,.81,3.448],[C,-1.66,.56,2.81],[C,-1.93,.42,3.15],[C,-2.18,.59,3.01],[C,-2.12,.88,3.31],[C,-2.02,1.09,2.94],[C,-1.99,.56,2.76],[_,-1.21,.65,2.635],[G,-1.66,.69,3.2],[C,-1.99,.59,3.3]],V=new j;for(const[U,J,ne,Q]of Z){const K=q(J,ne,Q);T(U,K,w(y,.009,.015),.006);for(let re=0;re<12;re++){const ue=re*2.4+w(y,-.44,.44),_e=w(y,.072,.213),Se=U.clone().lerp(K,w(y,.26,.98)),Ee=Q+w(y,-.12,.186),le=Math.max(Math.min(Ee,Se.y)<2.98?.444:.22,ne+_e*Math.cos(ue)),ie=q(J+_e*Math.sin(ue),le,Ee);T(Se,ie,.004,.002);const Pe=Et.smoothstep(Ee,2.68,3.49),$e=Math.round(42*N);for(let Xe=0;Xe<$e;Xe++){const ct=Math.sqrt((Xe+z())/$e);V.lerpVectors(Se,ie,ct);const Oe=Pe*ct,gt=yt(z,z()<.39+.61*Oe?2:1).multiplyScalar(w(z,.73,1.48)+Oe*1.17);gt.r*=1.05+.51*Oe,Qe(h,V.x,V.y,V.z,w(z,.38,2.65)-.29*Oe,ue+2.4*Xe,z()*6.28,w(z,.05,.091),gt)}}}const te=q(-1.64,.36,3.124),xe=q(-1.48,-.05,3.018),ce=q(-1.454,-.247,2.862);T(G,te,.014,.011),T(te,xe,.011,.009),T(xe,ce,.009,.008);const ee=We(21962248);for(const[U,J,ne,Q]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const K=q(U,J,ne);T(ce,K,.007,.004);for(let re=0;re<7;re++){const ue=2.4*re,_e=ce.clone().lerp(K,w(ee,.31,.98)),Se=q(U+Q*Math.cos(ue),J+.038*Math.sin(ue),ne+w(ee,-.107,.073));T(_e,Se,.003,.0015);const Ee=Math.round(34*N);for(let le=0;le<Ee;le++){V.lerpVectors(_e,Se,Math.sqrt((le+ee())/Ee));const ie=yt(ee,ee()<.39?2:1).multiplyScalar(w(ee,.73,1.48));Qe(h,V.x,V.y,V.z,w(ee,.87,2.73),ue+le*2.4,ee()*6.28,w(ee,.043,.079),ie)}}}}{const y=We(21962287),z=We(22872197),q=(ce,ee,U)=>{const[J,ne]=$(Tt,ce,-U);return new j(J,ee,ne)},D=(ce,ee,U,J)=>W(ce.x,ce.y,ce.z,ee.x,ee.y,ee.z,U,J),T=q(1.13,.31,.34),_=q(1.19,1.39,.27),C=q(1.04,1.67,.236),G=q(.82,2.08,.268);D(T,_,.032,.022),D(_,C,.022,.016),D(C,G,.016,.011);const Z=[[G,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[G,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[C,[[.81,1.92],[.69,1.86],[.65,1.61]]],[_,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[G,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[G,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[C,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[ce,ee]of Z){let U=ce;for(const[J,[ne,Q]]of ee.entries()){const K=q(ne,Q,w(y,.295,.359));D(U,K,.011-.0015*J,.009-.0014*J);const re=Q>2.3?10:4;for(let ue=0;ue<re;ue++){const _e=U.clone().lerp(K,(ue+.5)/re),Se=q(ne+w(y,-.018,.098),Q+w(y,Math.abs(ne)<.46?-.01:-.075,.132),w(y,.326,.459));D(_e,Se,.004,.0018);const Ee=new j;for(let ie=0;ie<Math.round(9*N);ie++)Ee.lerpVectors(_e,Se,z()),Qe(h,Ee.x,Ee.y,Ee.z,w(z,.42,2.41),ie*2.4,z()*6.28,w(z,.048,.103),yt(z,1));if(ue%4===0)continue;const le=So(z);for(let ie=0;ie<Math.round(13*N);ie++)Ee.lerpVectors(_e,Se,w(z,.42,1)),Qe(i,Ee.x,Ee.y,Ee.z,z()*6,z()*6,z()*6,w(z,.027,.059),le.clone().multiplyScalar(w(z,.65,1.34)))}U=K}}const V=We(228741),te=We(219641),xe=[[G,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[G,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[C,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[C,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[G,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[G,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[G,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[ce,ee]of xe){let U=ce;for(const[J,ne]of ee){const Q=q(J,ne,w(V,.355,.452));D(U,Q,U===ce?.016:.01,.007);for(let K=0;K<8;K++){const re=U.clone().lerp(Q,(K+.5)/8),[ue]=ot(Tt,re.x,re.z),_e=w(V,-.132,.205),Se=q(ue+w(V,-.094,.094),Math.max(Math.abs(ue)<.6?2.56:0,re.y+_e),w(V,.367,.592));D(re,Se,.004,.0015);const Ee=new j;for(let le=0;le<Math.round(24*N);le++)Ee.lerpVectors(re,Se,te()),Qe(h,Ee.x,Ee.y,Ee.z,w(te,.32,2.7),le*2.4,te()*6,w(te,.046,.091),yt(te).multiplyScalar(w(te,.86,1.72)));if(V()<.17)for(let le=0;le<6;le++)Ee.lerpVectors(re,Se,w(te,.7,1)),Qe(i,Ee.x,Ee.y,Ee.z,te()*6,te()*6,te()*6,w(te,.026,.051),So(te))}U=Q}}}{const y=We(22872196),z=new so(1,7),q=z.getAttribute("position"),D=U=>Math.sign(U)*Math.pow(Math.abs(U),.58);for(let U=0;U<q.count;U++){const J=q.getX(U),ne=q.getY(U),Q=q.getZ(U),K=.014*Math.sin(13*J+9*Q+8*ne),re=D(ne),ue=.068*Math.sin(5*J+1.7*Q)+.044*Math.cos(8*Q-3*J),_e=.86+.545*re+(.5+.5*re)*ue,Se=Et.smoothstep(re,-.96,-.08),Ee=Et.smoothstep(_e,.427,.62),le=Ee*Et.smoothstep(J,-.14,.75),ie=1.145+.125*Se+D(J)*(.47+.111*Se+K-.055*re*re)+le*(.269-.062*re+.026*Math.cos(8*Q+4*ne)),Pe=-.56-.04*Se+D(Q)*(.291+.024*Se+K-.052*re*re)-Ee*(.042+.029*Math.max(0,-Q))-.026*le,[$e,Xe]=$(Tt,ie,Pe);q.setXYZ(U,$e,_e,Xe)}z.computeVertexNormals(),x.push(z);const T=new j,_=new j,C=U=>{const J=3*Math.floor(U()*q.count/3);T.fromBufferAttribute(q,J).lerp(_.fromBufferAttribute(q,J+1),U()),T.lerp(_.fromBufferAttribute(q,J+2),1-Math.sqrt(U()))};for(let U=0;U<Math.round(4900*N);U++){if(C(y),T.y<.522)continue;const J=Et.smoothstep(T.y,.34,1.4),ne=yt(y,2).multiplyScalar(w(y,.75,1.46)+J*.69);Qe(h,T.x,T.y,T.z,w(y,.12,2.36),U*2.4,y()*6.28,w(y,.052,.082),ne)}const G=We(22872143);for(let U=0;U<38;U++){const J=.783+.835*(U+G())/38,ne=.303*Et.smoothstep(J,1.4,1.61),[Q,K]=$(Tt,J,w(G,-.909,-.849)),[re,ue]=$(Tt,J+ne+w(G,-.07,.117),w(G,-.995,-.944)),_e=w(G,.524,.736),Se=.471;W(Q,.349,K,Q,Se,K,.006,.004),W(Q,Se,K,re,_e,ue,.004,.002);for(let Ee=0;Ee<Math.round(37*N);Ee++){const le=G(),ie=yt(G,G()<.44?2:0).multiplyScalar(w(G,.82,1.51));Qe(l,Q+le*(re-Q),Se+le*(_e-Se),K+le*(ue-K),w(G,.31,2.24),Ee*2.4,G()*6,Math.min(.82*(Se+le*(_e-Se)-.425),w(G,.043,.079)),ie)}}const Z=We(25402196),V=We(21962286);for(let U=0;U<340;U++){C(V);const[J,ne]=ot(Tt,T.x,T.z);if(T.y<.76||J>.89||ne>-.51)continue;const[Q,K]=$(Tt,Math.max(.592,J-w(V,.08,.175)),ne-.066),re=T.y+w(V,-.018,.131);W(T.x,T.y,T.z,Q,re,K,.005,.002);for(let ue=0;ue<Math.round(15*N);ue++){const _e=V();Qe(l,T.x+(Q-T.x)*_e,T.y+(re-T.y)*_e,T.z+(K-T.z)*_e,w(V,.27,2.1),ue*2.4,V()*6,w(V,.045,.073),yt(V,2))}if(U%2)for(let ue=0;ue<5;ue++)Qe(l,Q,re,K,V()*6,ue*2.4,V()*6,w(V,.023,.045),yt(Z,2))}const te=We(21962327);for(let U=0;U<192;U++){C(te);const[J,ne]=ot(Tt,T.x,T.z);if(T.y<.55||ne>-.77&&T.y<1.25)continue;const[Q,K]=$(Tt,J+w(te,-.024,.024),Math.max(-1.023,ne-(ne<-.77?.044:.016))),re=T.y+w(te,.012,.061);W(T.x,T.y,T.z,Q,re,K,.004,.002);const ue=3+Math.floor(te()*4),_e=ne<-.83&&J>.89&&re>.77&&re<1.24&&(J>1.58||U%2===0),Se=Math.abs(J-.85)<.035&&re>1.3&&re<1.4&&ne>-.86&&ne<-.68||Math.abs(J-1.71)<.08&&re>1.37&&ne>-.8&&ne<-.71;for(let Ee=0;Ee<ue;Ee++){const le=w(te,.68,1.25),ie=_e?new Ye(.49*le,.63*le,.99*le):yt(Z,2).multiplyScalar(le);Se&&ie.setRGB(.42*le,.56*le,.95*le),Qe(_e?f:l,Q,re,K,w(te,.15,2.45),Ee*2.4+U,te()*6.28,w(te,.021,.044),ie)}}const xe=We(22872146),ce=new yr,ee=new xo;ce.direction.set(Tt.cx,0,Tt.cz);for(const[U,J]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ne,Q]=$(Tt,U+w(xe,-.036,.051),-1.12);ce.origin.set(ne,J-.052,Q);let K=1/0;for(let Se=0;Se<q.count;Se+=3)ee.setFromAttributeAndIndices(q,Se,Se+1,Se+2),ce.intersectTriangle(ee.a,ee.b,ee.c,!1,_)&&(K=Math.min(K,_.distanceTo(ce.origin)));if(!Number.isFinite(K))continue;ce.at(K,T);const[re,ue]=$(Tt,U,w(xe,-1.026,-1.011));W(T.x,T.y,T.z,re,J,ue,.0038,.002);for(let Se=0;Se<8;Se++){const Ee=(Se+xe())*.096,le=yt(xe,2).multiplyScalar(w(xe,.83,1.38));Qe(l,T.x+Ee*(re-T.x),T.y+Ee*(J-T.y),T.z+Ee*(ue-T.z),w(xe,.33,2.18),Se*2.4,xe()*6,w(xe,.029,.046),le)}const _e=4+Math.floor(4*xe());for(let Se=0;Se<_e;Se++){const Ee=2.4*Se,le=.025*Math.sqrt(Se/_e),[ie,Pe]=$(Tt,U+le*Math.cos(Ee),-1.036),$e=J+le*Math.sin(Ee);W(re,J,ue,ie,$e,Pe,.0016,.001);const Xe=w(xe,.89,1.38);Qe(f,ie,$e,Pe,w(xe,.69,1.84),w(xe,-.43,1.44),Ee,w(xe,.016,.027),new Ye(.46*Xe,.61*Xe,1.04*Xe))}}}{const y=Tt,z=We(21962287),q=We(2287591),D=new so(1,4),T=D.getAttribute("position"),_=J=>Math.sign(J)*Math.pow(Math.abs(J),.66);for(let J=0;J<T.count;J++){const ne=T.getX(J),Q=T.getY(J),K=T.getZ(J),re=.018*Math.sin(7*ne+9*K+5*Q),ue=1-.24*Et.smoothstep(Q,-.36,.91),[_e,Se]=$(y,-1-.035*Q+_(ne)*(.251+re)*ue,-.43+_(K)*(.134+re)*ue);T.setXYZ(J,_e,.815+_(Q)*(.462+re)-.044*ne+.028*K,Se)}D.computeVertexNormals(),x.push(D);const C=D.getAttribute("normal"),G=new j,Z=new j,V=new j,te=new j,xe=new j,ce=new j,ee=new A0,U=new xo;for(let J=0;J<T.count;J+=3){U.setFromAttributeAndIndices(T,J,J+1,J+2),V.fromBufferAttribute(C,J);const ne=-V.x*y.cx-V.z*y.cz,Q=.18+.82*Et.smoothstep(ne,-.45,.68),K=Math.floor(U.getArea()*Q*2950*Math.sqrt(N)+z());for(let re=0;re<K;re++){if(G.lerpVectors(U.a,U.b,z()).lerp(U.c,1-Math.sqrt(z())),G.y<.458)continue;te.set(0,1,0),Math.abs(V.y)>.94&&te.set(1,0,0),te.cross(V).normalize().applyAxisAngle(V,z()*Math.PI);const ue=Et.smoothstep(G.y+w(z,-.108,.108),.68,1.32),_e=Et.smoothstep(.55*V.y+.36*ne+w(q,-.42,.42),-.25,.93),Se=yt(z,2).multiplyScalar(w(z,.58,1.12)+.72*_e+.19*ue);Se.r*=1.08+.34*_e,Se.b*=.61,G.y>1.17&&z()<.1&&Se.setRGB(.37,.13,.036);for(const Ee of[-1,1]){xe.copy(te).multiplyScalar(Ee).applyAxisAngle(V,w(q,-.51,.51)).addScaledVector(V,w(z,.26,1.08)),xe.y+=w(z,-.27,.31)+.54*ue,xe.normalize(),ce.crossVectors(xe,V).normalize().applyAxisAngle(xe,w(z,-.78,.78)),ee.makeBasis(ce,xe,Z.crossVectors(ce,xe));const le=w(z,.03,.051+.007*ue)*(.93+.18*_e)*Et.smoothstep(G.y,.39,.49);ee.scale(Z.set(le*w(q,.68,1.05),le,le)).setPosition(G),l.add(ee,Se.clone().multiplyScalar(w(z,.64,1.26)))}}}}const E0=[h.build("leaves"),l.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),d.build("fan-palms"),p.build("feather-palms"),u.build("blades"),m.build("lawn-tufts"),g.build("fallen-petals"),v.build("dry-leaves"),S.build("herbs"),e0.build("elena-straps")];if(A.vertexCount){const y=new xt(A.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of E0)y&&r.add(y);const s0=(y,z,q)=>{if(!y.length)return;const D=Uo(y),T=new xt(D,z);T.castShadow=!0,T.receiveShadow=!0,T.name=q,r.add(T)};return s0(k,e.bark,"trunks"),b.length&&s0(b,ya(new Ye(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),l0.push(...fe),s0(l0,ya(new Ye(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),s0(E,e.palmBark,"palm-trunks"),s0(I,e.foliageCore,"hedge-cores"),s0(x,e.foliageCore,"foliage-cores"),s0(M,e.soilMound,"soil-mounds"),{group:r,obstacles:B,emitters:Y}}function Uo(e){const t=[],o=[],n=[],s=[];for(const a of e){const h=(a.index,a),l=t.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),f=h.getAttribute("uv");for(let d=0;d<c.count;d++)t.push(c.getX(d),c.getY(d),c.getZ(d)),i?o.push(i.getX(d),i.getY(d),i.getZ(d)):o.push(0,1,0),f?n.push(f.getX(d),f.getY(d)):n.push(0,0);if(h.index)for(let d=0;d<h.index.count;d++)s.push(h.index.getX(d)+l);else for(let d=0;d<c.count;d++)s.push(l+d);a.dispose()}const r=new ro;return r.setAttribute("position",new a0(t,3)),r.setAttribute("normal",new a0(o,3)),r.setAttribute("uv",new a0(n,2)),r.setIndex(t.length/3>65535?new f1(s,1):new d1(s,1)),r.computeBoundingSphere(),r}let q0=[],ms=[];function no(e,t,o,n,s=28){const r=new u1(e.map(([a,h])=>new b0(a,h)),s);return r.translate(t,o,n),r}function pn(e,t,o=0){for(const n of to)if(Bo(n,e,t).d<=n.hw+o)return!0;for(const n of W0)if(U0(n,e,t,o))return!0;return e>Mt.x0-o&&e<Mt.x1+o&&t>Mt.z0-o&&t<Mt.z1+o}function a2(){const e=[];for(const o of to)for(const n of Ki(o,o.front))e.push([V0(n)]);e.push([V0(t0(Fe,-2.6,$0+.01,-at-.3,at+.3))]);for(const{side:o,bays:n}of Es)for(const s of n)e.push([V0(t0(Fe,s-cs/2-.04,s+cs/2+.04,o*(at+.25),o*(at+Hs+.12)))]);e.push([V0(t0(Fe,c0.a0,c0.a1,-c0.hw,c0.hw))]),e.push([V0(t0(Fe,k0.a0-.01,k0.a1+.3,-1.7-.32,k0.hw+.32))]),e.push([V0(t0(v0,-1,j0+1.05,-Yt-.3,Yt+.3))]),e.push([V0([[Mt.x0,Mt.z0],[Mt.x1,Mt.z0],[Mt.x1,Mt.z1],[Mt.x0,Mt.z1]])]);for(const o of za)e.push([V0(o)]);e.push([V0(y1)]),e.push([V0(t0(Zs,-.4,4.55,-.6,.6))]),e.push([V0(t0(i0,-1.2,H0+1.3,-1.65,1.65))]);const t=[];for(let o=0;o<20;o++)t.push([-145.08+Math.cos(o/20*Math.PI*2)*3.2,52.69+Math.sin(o/20*Math.PI*2)*3.2]);return e.push([V0(t)]),e}function V0(e){const t=e.map(s=>[s[0],s[1]]),o=t[0],n=t[t.length-1];return(o[0]!==n[0]||o[1]!==n[1])&&t.push([o[0],o[1]]),t}function o1(e,t,o){for(const n of e){if(!Po(t,o,n[0]))continue;let s=!1;for(let r=1;r<n.length;r++)Po(t,o,n[r])&&(s=!0);if(!s)return!0}return!1}function vo(e){return(t,o,n,s,r,a,h)=>{const l=(o+n)/2,c=(s+r)/2,i=e.p[0]+e.d[0]*l+e.n[0]*c,f=e.p[1]+e.d[1]*l+e.n[1]*c;t.obox(i,f,e.d[0],e.d[1],Math.abs(n-o),Math.abs(r-s),a,h)}}function n2(e,t,o,n,s,r){const a=(p,u)=>[t.p[0]+t.d[0]*p+t.n[0]*u,t.p[1]+t.d[1]*p+t.n[1]*u],h=a(o,.02),l=a(n,.02),c=a(n,r),i=a(o,r),f=s-r*.38;e.awning.quad([h[0],s,h[1]],[i[0],f,i[1]],[c[0],f,c[1]],[l[0],s,l[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[c[0],f-.2,c[1]],[c[0],f,c[1]]);const d=vo(t);for(const p of[o+.05,n-.05])d(e.ironB,p-.01,p+.01,0,r,f-.02,f)}function r2(e,t,o,n,s){const r=vo(t),a=s/2;To(e,r,o,.85,n+.1,n+2.15),r(e.timberDark,o-a,o+a,0,.95,n-.12,n);for(const u of[o-a+.1,o,o+a-.1])r(e.timberDark,u-.05,u+.05,0,.85,n-.3,n-.12);r(e.timber,o-a,o+a,.88,.95,n+.95,n+1);for(let u=o-a+.04;u<=o+a-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,n,n+.95);for(const u of[-1,1]){r(e.timber,o+u*a-.035,o+u*a+.035,0,.95,n+.95,n+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,o+u*a-.009,o+u*a+.009,m-.009,m+.009,n,n+.95)}const h=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],l=n+2.55,c=h(o-a-.15,0),i=h(o+a+.15,0),f=h(o+a+.15,1.15),d=h(o-a-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([d[0],l-.42,d[1]],[f[0],l-.42,f[1]],[i[0],l,i[1]],[c[0],l,c[1]],[0,0],[s+.3,0],[s+.3,p],[0,p]),e.soffit.quad([c[0],l-.05,c[1]],[i[0],l-.05,i[1]],[f[0],l-.46,f[1]],[d[0],l-.46,d[1]]),r(e.terra,o-a-.15,o+a+.15,1.08,1.15,l-.5,l-.42);for(const u of[-1,1])r(e.timberDark,o+u*(a+.05)-.05,o+u*(a+.05)+.05,0,1.05,l-.5,l-.42),r(e.timberDark,o+u*(a+.05)-.04,o+u*(a+.05)+.04,0,.08,l-1.1,l-.42)}function i2(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let n=0;n<4;n++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const o=new Aa(e);return o.colorSpace=yn,o.anisotropy=4,kt({key:"elena-lion",physical:!0,params:{map:o},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ja(e,t,o,n,s=e.pane){const r=n-.51,[a,h]=$(t,o,0);for(const l of[-.077,.077])for(const c of[-.077,.077])ht(e.ironB,t,o+l-.006,o+l+.006,c-.006,c+.006,r,r+.245);if(t===Fe){q0.push(no([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,h));for(const[f,d]of[[.252,.132],[.28,.084],[.345,.019]])q0.push(new jo(d,.004,6,24).rotateX(Math.PI/2).translate(a,r+f,h));const l=t0(t,o-.074,o+.074,-.074,.074);for(let f=0;f<l.length;f++){const[d,p]=l[f],[u,m]=l[(f+1)%l.length];s.quad([d,r,p],[u,r,m],[u,r+.244,m],[d,r+.244,p])}e.ironB.horizontal(t0(t,o-.083,o+.083,-.083,.083),r+.244,!1);let c=t0(t,o-.09,o+.09,-.09,.09),i=r-.012;for(const[f,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=t0(t,o-f,o+f,-f,f);for(let u=0;u<4;++u){const m=(u+1)%4;e.ironB.quad([c[u][0],i,c[u][1]],[c[m][0],i,c[m][1]],[p[m][0],r-d,p[m][1]],[p[u][0],r-d,p[u][1]])}c=p,i=r-d}e.ironB.horizontal(c,i,!1)}else ht(e.pane,t,o-.074,o+.074,-.074,.074,r,r+.245);ht(e.ironB,t,o-.09,o+.09,-.09,.09,r-.012,r+.01),q0.push(no([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,h)),t===Fe?q0.push(no([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,h)):q0.push(no([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,h))}function s1(e,t,o,n,s,r,a,h){const l=[t.d[0]*Math.cos(a)*h+t.n[0]*Math.sin(a),t.d[1]*Math.cos(a)*h+t.n[1]*Math.sin(a)],c=t.p[0]+t.d[0]*o+t.n[0]*.03,i=t.p[1]+t.d[1]*o+t.n[1]*.03,f=c+l[0]*(n/2),d=i+l[1]*(n/2),p=[l[0]*h,l[1]*h];e.timber.obox(f,d,p[0],p[1],n,.035,s,s+.06),e.timber.obox(f,d,p[0],p[1],n,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(f+l[0]*u*(n/2-.025),d+l[1]*u*(n/2-.025),p[0],p[1],.05,.035,s,r);for(let u=s+.08;u<r-.08;u+=.055)e.timber.obox(f,d,p[0],p[1],n-.08,.026,u,u+.035)}function Z0(e,t,o,n,s,r,a,h=e.timber){t(h,o,o+.05,a,a+.035,s,r),t(h,n-.05,n,a,a+.035,s,r),t(h,o,n,a,a+.035,s,s+.06),t(h,o,n,a,a+.035,r-.06,r);for(let c=s+.08;c<r-.08;c+=.055)t(h,o+.04,n-.04,a+.005,a+.035-.004,c,c+.035)}function Sa(e,t,o,n,s,r,a,h=!1){const l=n/2+.06,c=.016,i=h?-.005:.01;for(let f=o-l+.05;f<=o+l-.04;f+=.105)t(e.ironG,f-c/2,f+c/2,a-c,a,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])t(e.ironG,o-l,o+l,a-c*1.4,a+.004,f-.012,f+.012),t(e.ironG,o-l-.01,o-l+.01,i,a,f-.01,f+.01),t(e.ironG,o+l-.01,o+l+.01,i,a,f-.01,f+.01);if(h)for(const f of[o-l,o+l])t(e.ironG,f-.008,f+.008,a-c,a,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)t(e.ironG,o-l-.008,o-l+.008,.02,a,f-.008,f+.008),t(e.ironG,o+l-.008,o+l+.008,.02,a,f-.008,f+.008);t(e.painted,o-l-.08,o+l+.08,0,a+.07,r+.03,r+.1),t(e.painted,o-l-.04,o+l+.04,0,a+.04,r+.1,r+.15),t(e.terra,o-l-.05,o+l+.05,0,a+.05,s-.1,s-.03)}let ma=[];function U1(e,t,o,n){e({obox:(r,a,h,l,c,i,f)=>ma.push([r,a,f,n])},t-.01,t+.01,0,.002,o,o+.01)}function To(e,t,o,n,s,r){const a=n/2;U1(t,o,s-.11,a+.08);const h=.17;t(e.glass,o-a,o+a,-.02,.006,s,r),t(e.painted,o-a-.12,o-a,0,h,s-.02,r+.12),t(e.painted,o+a,o+a+.12,0,h,s-.02,r+.12),t(e.painted,o-a-.12,o+a+.12,0,h,r,r+.12),t(e.painted,o-a-.17,o+a+.17,0,h-.03,r+.12,r+.17),t(e.timberDark,o-.02,o+.02,0,.02,s,r),t(e.timberDark,o-a,o+a,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),t(e.terra,o-a-.14,o+a+.14,0,h+.07,s-.06,s),t(e.painted,o-a-.1,o+a+.1,0,h-.02,s-.11,s-.06)}function c2(e,t,o,n,s){const r=n/2,a=2.12,h=s()<.7?e.timber:e.timberDark;t(h,o-r,o+r,-.04,0,0,a);const l=n>1.15?2:1,c=n/l;for(let i=0;i<l;i++){const f=o-r+i*c;for(let d=0;d<3;d++){const p=.18+d*.64;t(h,f+.09,f+c-.09,0,.022,p,p+.52)}t(e.ironB,f+c*(i===0?.85:.15)-.015,f+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,o-r-.09,o-r,-.04,.1,0,a+.09),t(e.timberDark,o+r,o+r+.09,-.04,.1,0,a+.09),t(e.timberDark,o-r-.09,o+r+.09,-.04,.1,a,a+.09),t(e.painted,o-r-.24,o-r-.09,0,.2,0,a+.24),t(e.painted,o+r+.09,o+r+.24,0,.2,0,a+.24),t(e.painted,o-r-.24,o+r+.24,0,.2,a+.09,a+.24),t(e.terra,o-r-.05,o+r+.05,0,.34,0,.11),t(e.ceramic,o+r+.32,o+r+.54,0,.015,1.55,1.72),t(e.coir,o-r+.08,o+r-.08,.36,.86,0,.018),t(e.timberDark,o-r+.06,o+r-.06,.34,.36,0,.02),t(e.painted,o-r-.4,o-r-.32,0,.025,1.18,1.28),t(e.painted,o-r-.385,o-r-.335,0,.012,1.28,2.2),s()<.55&&(t(e.ironG,o+r+.3,o+r+.58,0,.1,1,1.32),U1(t,o+r+.44,1,.13),t(e.ironB,o+r+.34,o+r+.54,.1,.106,1.24,1.26))}function $1(e,t,o,n){t(e.painted,o-.13,o+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)t(e.ironB,o-.1,o+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function mn(e,t,o,n){t(e.painted,o-.045,o+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)t(e.ironB,o-.06,o+.06,0,.05,s,s+.03);t(e.painted,o-.05,o+.12,.04,.16,0,.14),t(e.painted,o-.11,o+.11,0,.2,n-.22,n-.12),t(e.painted,o+.16,o+.42,0,.09,.55,.88)}function B1(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function l2(e,t,o){const n=vo(t),s=(p,u,m=0)=>[t.p[0]+p*t.d[0]+m*t.n[0],u,t.p[1]+p*t.d[1]+m*t.n[1]],r=o?3.01:3.45,a=o?5.035:4.62,h=.1,l=-.17,c=o?.84:.76,i=o?.11:.98,f=i+c+(o?.3:.18),d=(p,u,m,x=m,M=t.H)=>{e.stucco.quadUV(s(u,x),s(p,m),s(p,M),s(u,M),[t.len-u,x],[t.len-p,m],[t.len-p,M],[t.len-u,M])};d(0,t.len,-.02,-.02,r),d(0,i,r),d(i+c,f,r),d(f+c,t.len,r);for(const p of[i,f]){const u=p+c;e.stucco.quad(s(p,r,l),s(p,r),s(p,a),s(p,a,l)),e.stucco.quad(s(u,r),s(u,r,l),s(u,a,l),s(u,a)),n(e.painted,p,u,l,.018,r-.036,r),e.painted.quad(s(p,r-.036),s(p,r-.036,.018),s(u,r-.036,.018),s(u,r-.036));const m=v=>a+4*h*v*(1-v);for(let v=0;v<12;v++){const S=p+c*v/12,P=p+c*(v+1)/12,A=m(v/12),k=m((v+1)/12);d(S,P,A,k),e.stucco.quad(s(S,A,l),s(S,A),s(P,k),s(P,k,l)),e.timberDark.quad(s(P,a-.04,l),s(S,a-.04,l),s(S,A,l),s(P,k,l))}e.glass.quad(s(u,r,l),s(p,r,l),s(p,a-.04,l),s(u,a-.04,l)),n(e.timberDark,p,u,l,-.08,a-.055,a-.024),e.timberDark.quad(s(p,a-.055,l),s(p,a-.055,-.08),s(u,a-.055,-.08),s(u,a-.055,l));for(const v of[p,u-.032])n(e.timberDark,v,v+.032,l,-.08,r,a-.055);const x=o?.385:.345,M=r+.014,g=a-.059;for(const v of[!1,!0]){const S=!o&&v&&p===i?80*Math.PI/180:0,P=Math.cos(S),A=Math.sin(S),k=v?u-.033-x*P:p+.033,b=-.073+x*A,E=(L,H,oe)=>s(k+L*P+oe*A,H,b-L*A+oe*P),[I,,B]=E(0,0,0),Y=vo({p:[I,B],d:[t.d[0]*P-t.n[0]*A,t.d[1]*P-t.n[1]*A],n:[t.n[0]*P+t.d[0]*A,t.n[1]*P+t.d[1]*A]}),N=v?u-.033:p+.033;for(const L of[M+.12,g-.17])n(e.ironB,N-.011,N+.011,-.092,-.052,L,L+.05);const W=.036,he=(L,H,oe,ae)=>{Y(e.timber,L,H,-.019,.019,oe,ae),e.timber.quad(E(L,oe,-.019),E(L,oe,.019),E(H,oe,.019),E(H,oe,-.019))};he(0,W,M,g),he(x-W,x,M,g);const we=(M+g)/2,me=o?21:11;for(const[L,H]of[[M,M+.05],[we-.03,we+.03],[g-.05,g]])he(W,x-W,L,H);for(const L of[M+.05,we+.03])for(let H=0;H<me;H++){const oe=L+.003+H*(o?.0425:.041),ae=W,je=x-W;e.timber.quad(E(je,oe,.015),E(ae,oe,.015),E(ae,oe+.032,-.014),E(je,oe+.032,-.014)),e.timberDark.quad(E(ae,oe,.015),E(je,oe,.015),E(je,oe+.026,-.014),E(ae,oe+.026,-.014)),e.timberDark.quad(E(ae,oe+.026,-.014),E(je,oe+.026,-.014),E(je,oe+.032,-.014),E(ae,oe+.032,-.014))}}}}function h2(e,t){const o=vo(t),n=(g,v,S)=>[t.p[0]+g*t.d[0]+S*t.n[0],v,t.p[1]+g*t.d[1]+S*t.n[1]],s=(g,v,S,P,A,k,b)=>{o(g,v,S,P,A,k,b),g.quad(n(v,k,P),n(v,k,A),n(S,k,A),n(S,k,P))},r=2.96,a=5.16,h=t.len-.095,l=g=>t.len-.126*g,c=(g,v,S)=>{const P=W=>[n(0,W,0),n(t.len,W,0),n(l(.945),W,.945),n(0,W,.945)],[A,k,b,E]=P(v),[I,B,Y,N]=P(S);g.quad(A,E,b,k),g.quad(I,B,Y,N),g.quad(b,E,N,Y),g.quad(E,A,I,N),g.quad(k,b,Y,B)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),s(e.timberDark,0,h,.77,.895,a,a+.105),s(e.painted,0,h,.79,.946,a+.105,a+.21),s(e.painted,0,h,.93,.967,a+.116,a+.139);const i=[.19,1.31,2.52,h-.19];for(const g of i){s(e.timber,g-.05,g+.05,.78,.88,r,a-.068);for(const[v,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-S,g+S,.763,.895,a+v,a+Math.min(0,v+.025))}const f=(g,v)=>{s(e.timber,g,v,.803,.863,r+.845,r+.89),s(e.timber,g,v,.807,.859,r+.055,r+.09);const S=Math.ceil((v-g)/.115);for(let P=1;P<S;P++){const A=g+(v-g)*P/S;o(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let d=0;for(const g of i)f(d,g-.05),d=g+.05;f(d,h);const p=.99,u=t.H-.09,m=a+.21,x=g=>n(g*t.len/l(p),u-.085,0),M=g=>n(g,m-.085,p);e.soffit.quad(x(0),M(0),M(l(p)),x(l(p)));for(let g=0;g<17;g++){const v=l(p)/17,S=P=>.038*(1-Math.cos(P*Math.PI/3));for(let P=0;P<6;P++){const A=(g+P/6)*v,k=(g+(P+1)/6)*v,b=S(P),E=S(P+1),I=n(A*t.len/l(p),u+b,0),B=n(k*t.len/l(p),u+E,0),Y=n(k,m+E,p),N=n(A,m+b,p);e.eaveClay.quad(I,B,Y,N);const W=n(A,m+b-.032,p),he=n(k,m+E-.032,p);e.eaveClay.quad(he,W,N,Y),e.painted.quad(M(k),M(A),W,he),!g&&!P&&e.painted.quad(M(A),x(A),I,N),g===16&&P===5&&e.painted.quad(x(k),M(k),Y,B)}}}function f2(e,t,o){const n=vo(t),s=t.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),a=s/r,h=w1.some(({facade:c})=>[t.p,t.q].every(([i,f])=>c.some(([d,p])=>Math.hypot(i-d,f-p)<.001))),l=t.H>4.5;for(let c=0;c<r;c++){const i=a*(c+.5),f=o(),d=f<.62&&o()<.55;if(!h&&f<.62?(To(e,n,i,.8,1,2),d?(Z0(e,n,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Z0(e,n,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Z0(e,n,i-.98,i-.56,1.01,1.99,0,e.shutterG),Z0(e,n,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&f<.8&&(To(e,n,i,.5,1.45,1.95),Sa(e,n,i,.5,1.45,1.95,.1)),l&&o()<.85){const p=o()<.5;B1(t.p,t.q)||(To(e,n,i,.8,3.55,4.75),p?(Z0(e,n,i-.98,i-.56,3.56,4.74,0,e.shutterG),Z0(e,n,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Z0(e,n,i-.41,i-.01,3.56,4.74,.03,e.timber),Z0(e,n,i+.01,i+.41,3.56,4.74,.03,e.timber)))}o()<.3&&$1(e,n,i+.9,.3)}s>3&&o()<.6&&mn(e,n,s-.25,t.H)}function d2(e,t,o,n,s){e.stucco.obox(t,o,1,0,.6,.48,n,n+s),e.painted.obox(t,o,1,0,.7,.58,n+s,n+s+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,o,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(t,o,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(t,o,1,0,.74,.6,n+s+.36,n+s+.44)}function u2(e,t,o,n){To(e,t,o,.85,n+.1,n+2.15),t(e.painted,o-.85,o+.85,0,.55,n-.1,n),t(e.ironB,o-.85,o+.85,.5,.54,n+.92,n+.96);for(let s=o-.82;s<=o+.83;s+=.11)t(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);t(e.ironB,o-.86,o-.84,0,.54,n+.92,n+.96),t(e.ironB,o+.84,o+.86,0,.54,n+.92,n+.96)}function p2(e,t,o,n,s,r){t(e.ironB,o-.015,o+.015,0,.26,n+.33,n+.36),t(e.ironB,o-.04,o+.04,0,.02,n+.2,n+.42),t(e.lantern,o-.07,o+.07,.17,.31,n,n+.28),t(e.ironB,o-.095,o+.095,.145,.335,n+.28,n+.33),t(e.ironB,o-.05,o+.05,.19,.29,n+.33,n+.38),t(e.ironB,o-.08,o+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*o+r.n[0]*.24,h=r.p[1]+r.d[1]*o+r.n[1]*.24;s.push({x:a,y:n+.14,z:h,hanging:!1})}function m2(e,t,o,n,s,r){const{at:a,y:h}=da.lamp,l=h-.12,c=h+.27,i=vo(t),f=(k,b,E)=>[t.p[0]+t.d[0]*(a+k)+t.n[0]*b,E,t.p[1]+t.d[1]*(a+k)+t.n[1]*b],[d,,p]=f(0,r,l);i(e.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),i(e.ironB,a-.014,a+.014,.022,r+.012,l-.109,l-.085);const u=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([k,b])=>new j(...f(0,k,l+b)));q0.push(new Bs(new Os(u),24,.011,6,!1)),q0.push(no([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,l-.104,p));const m=new wt,x=(k,b)=>[f(-k,r-k,b),f(k,r-k,b),f(k,r+k,b),f(-k,r+k,b)],M=x(.079,l),g=x(.142,c),v=x(.167,c+.03),S=x(.063,c+.164);for(let k=0;k<4;k++){const b=(k+1)%4;m.quad(M[k],M[b],g[b],g[k]),e.ironB.quad(v[k],v[b],S[b],S[k]);const E=new Mr(new j(...M[k]),new j(...g[k]));q0.push(new Bs(E,1,.012,6,!1))}for(const[k,b,E]of[[.092,l-.026,l],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,a-k,a+k,r-k,r+k,b,E);q0.push(no([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,c+.195,p));const P=new xt(m.build(),kt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));P.name="elena-corner-frost",P.receiveShadow=!0;const A=new xt(no([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,l,p,12),n.ceramicWhite);A.name="elena-corner-unlit-globe",o.add(P,A),s.push({x:d,y:l+.11,z:p,hanging:!1})}function v2(e,t,o,n){const s=vo(t),r=t.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),h=r/a,l=t.H>4.5;for(let c=0;c<a;c++){const i=h*(c+.5),f=o();if(f<.42?(To(e,s,i,.95,.85,1.95),o()<.6&&(Z0(e,s,i-.46,i-.01,.86,1.94,.008),Z0(e,s,i+.01,i+.46,.86,1.94,.008)),Sa(e,s,i,.95,.85,1.95,.26),o()<.5&&$1(e,s,i+.85,.32)):f<.62?c2(e,s,i,o()<.5?1:1.4,o):f<.78&&(To(e,s,i,.6,1.25,1.85),Sa(e,s,i,.6,1.25,1.85,.12)),t.kind==="pool"&&f<.78&&o()<.6&&n2(e,t,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),l&&t.kind==="pool"&&o()<.5)r2(e,t,i,3.3,Math.min(1.9,h*.8));else if(l){const d=o();if(d<.55){To(e,s,i,.9,3.55,4.85);const p=a1(o)*1.3+.15,u=a1(o)*1.3+.15;s1(e,t,i-.58,.46,3.55,4.85,Math.PI-p,1),s1(e,t,i+.58,.46,3.55,4.85,u,1)}else d<.75?u2(e,s,i,3.3):d<.85&&(To(e,s,i,.9,3.55,4.85),Z0(e,s,i-.46,i-.01,3.56,4.84,.06),Z0(e,s,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&o()<.7&&p2(e,s,Math.min(r-.3,i+h*.5),2.25,n,t)}r>3&&o()<.75&&mn(e,s,.25,t.H),r>7&&o()<.5&&mn(e,s,r-.25,t.H)}function a1(e){return e()}function g2(e,t){const o=vo(t);o(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),o(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function qs(e,t,o=1){const s=Math.max(.7,Math.min(2.2,o)),r=(.55+s)*.4,a=t.H-.06,h=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],l=h(-.05,.55),c=h(t.len+.05,.55),i=h(t.len+.05,-s),f=h(-.05,-s),d=Math.hypot(.55+s,r);e.roof.quadUV([l[0],a,l[1]],[c[0],a,c[1]],[i[0],a+r,i[1]],[f[0],a+r,f[1]],[0,0],[t.len+.1,0],[t.len+.1,d],[0,d]),e.soffit.quad([c[0],a-.05,c[1]],[l[0],a-.05,l[1]],[f[0],a+r-.05,f[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([l[0],a-.05,l[1]],[c[0],a-.05,c[1]],[i[0],a+r-.05,i[1]],[f[0],a+r-.05,f[1]]);const p=vo(t);for(let u=.18;u<t.len-.1;u+=.5)p(e.timberDark,u-.04,u+.04,0,.55-.12,a-.13,a-.05);p(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[u,m]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const M=new D0(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(t.n[0],t.n[1])),M.translate(u+t.d[0]*x-t.n[0]*.028,a+.018,m+t.d[1]*x-t.n[1]*.028),ms.push(M)}}p(e.stucco,-.05,t.len+.05,-s-.14,-s+.02,t.H-.1,a+r),p(e.terra,-.06,t.len+.06,-s-.12,-s+.1,a+r-.02,a+r+.07),p(e.terra,-.06,t.len+.06,-s-.08,-s+.06,a+r+.07,a+r+.12);for(const u of[-.05,t.len+.05]){const m=h(u,.55),x=h(u,-s);e.stucco.quad([m[0],a-.05,m[1]],[x[0],a-.05,x[1]],[x[0],a+r-.03,x[1]],[m[0],a-.03,m[1]]),e.stucco.quad([m[0],a-.03,m[1]],[x[0],a+r-.03,x[1]],[x[0],a-.05,x[1]],[m[0],a-.05,m[1]])}}function Oo(e,t,o,n,s,r,a,h){const l=new Wo;l.moveTo(-o,n),l.lineTo(-r,n),l.lineTo(-r,a),l.absarc(0,a,r,Math.PI,0,!0),l.lineTo(r,n),l.lineTo(o,n),l.lineTo(o,s),l.lineTo(-o,s),l.lineTo(-o,n);const c=new Jo(l,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,f]=$(e,t,0),d=new A0().makeBasis(new j(e.az,0,-e.ax),new j(0,1,0),new j(e.ax,0,e.az));return d.setPosition(i,0,f),c.applyMatrix4(d),c}function ht(e,t,o,n,s,r,a,h){const[l,c]=$(t,(o+n)/2,(s+r)/2);e.obox(l,c,t.ax,t.az,n-o,r-s,a,h)}function w2(e){const t=new wt,o=new O0;o.name="architecture";const n=new wt,s={stucco:new wt,painted:new wt,glass:new wt,timber:new wt,timberDark:new wt,ironG:new wt,ironB:new wt,terra:new wt,eaveClay:new wt,roof:new wt,lantern:new wt,ceramic:new wt,rubber:new wt,soffit:new wt,pane:new wt,awning:new wt,shutterG:new wt,coir:new wt,hose:new wt},r=[],a=[],h=[],l=[],c=Kt(m0.origin,m0.along),i=[];q0=[],ms=[],ma=[];const f=a2();for(const R of Hr)f.push([V0(R)]);const d=Na.filter(R=>!R.passage||R.passage==="Calle Elena covered walkway").map(R=>[V0(R.ring),...R.holes.map(V0)]);let p=[];try{p=qn.difference(qn.union(d[0],...d.slice(1)),...f)}catch(R){console.warn("pilot: clipping failed",R),p=d.map(X=>X)}const u=(R,X)=>{for(const se of Na)if(Po(R,X,se.ring)){const fe=Yo(se.id)/4294967296;return se.floors>=2?5.75+fe*.5:se.floors===1?3.15+fe*.3:2.6}return 5.9};for(const R of p){const X=R[0];if(Math.abs(ua(X))<1.5)continue;let se=0,fe=0;for(const Me of X)se+=Me[0],fe+=Me[1];se/=X.length,fe/=X.length;let ye=u(se,fe);if(!Po(se,fe,X)){const Me=X[0],ze=X[1];ye=u((Me[0]+ze[0])/2+.01,(Me[1]+ze[1])/2+.01)}s.stucco.seed=Yo(String(se.toFixed(1)))%997/997;const de=We(Yo(se.toFixed(1)+"/"+fe.toFixed(1)))()<.62,ge=R.map((Me,ze)=>{const Ae=Me.slice(0,-1),Ie=ua(Ae);return(ze===0?Ie>0:Ie<0)?Ae:Ae.slice().reverse()});for(const Me of ge)for(let ze=0;ze<Me.length;ze++){const Ae=Me[ze],Ie=Me[(ze+1)%Me.length],F=Ie[0]-Ae[0],O=Ie[1]-Ae[1],ve=Math.hypot(F,O);if(ve<.05)continue;const De=[F/ve,O/ve],pe=[De[1],-De[0]],[Ge,tt]=ot(S0,(Ae[0]+Ie[0])/2,(Ae[1]+Ie[1])/2),ft=Ge>-2&&Ge<32&&Math.abs(tt)<12?n:s.stucco,dt=B1(Ae,Ie);dt?l2(s,{p:Ae,d:De,n:pe,len:ve,H:ye},dt==="loggia"):ft.quad([Ie[0],-.02,Ie[1]],[Ae[0],-.02,Ae[1]],[Ae[0],ye,Ae[1]],[Ie[0],ye,Ie[1]],0,-.02);const lt=(Ae[0]+Ie[0])/2+pe[0]*.5,be=(Ae[1]+Ie[1])/2+pe[1]*.5;if(Or(lt,be))continue;let Te="back";for(const Ue of to)Bo(Ue,lt,be).d<Ue.front+.6&&(Te="lane");lt>Mt.x0&&lt<Mt.x1&&be>Mt.z0&&be<Mt.z1&&(Te="pool");{const Ue=be>68?ln:cn,rt=Ue[0]-lt,et=Ue[1]-be,it=Math.hypot(rt,et);Te==="back"&&it<30&&(rt*pe[0]+et*pe[1])/it>.55&&ve>2.5&&(Te="pool")}const Ne=U0(W0[0],lt,be,.6)||U0(W0[1],lt,be,.8)||U0(W0[3],lt,be,.8);Ne&&(Te="back");const Ce=Wr(lt,be)?lo([...Object.values(s).map(Ue=>Ue.idx),q0,ms,a,ma]):void 0,Be={p:Ae,q:Ie,d:De,n:pe,len:ve,H:ye,kind:Te};let He=.2;{const Ue=(Ae[0]+Ie[0])/2,rt=(Ae[1]+Ie[1])/2;for(;He<8&&Po(Ue-pe[0]*He,rt-pe[1]*He,X);)He+=.2}if(Te==="back"&&!Ne&&Me===ge[0]&&ve>2.4){const Ue=(Ae[0]+Ie[0])/2+pe[0]*1.6,rt=(Ae[1]+Ie[1])/2+pe[1]*1.6;let it=Ue>Ws.x0-12&&Ue<Ws.x1+12&&rt>Ws.z0-12&&rt<Ws.z1+12&&!o1(p,Ue,rt);for(const Ke of W0)U0(Ke,Ue,rt,.6)&&(it=!1);it&&f2(s,Be,We(Yo("b"+Ae[0].toFixed(2)+","+Ae[1].toFixed(2))))}if(Te==="lane"||Te==="pool"){const Ue=We(Yo(Ae[0].toFixed(2)+","+Ae[1].toFixed(2)));v2(s,Be,Ue,a),Ue()<.35&&ve>2&&h.push({p:Ae,q:Ie,n:pe,top:Math.min(ye,3.2)})}ze<0||Me!==ge[0]||(de||Te==="lane"||Te==="pool"?ve>.8&&qs(s,Be,He/2-.05):dt==="loggia"?h2(s,Be):ve>.3&&g2(s,Be)),Ce==null||Ce()}if(de&&Math.abs(ua(X))>28&&Po(se,fe,X)){const Me=We(Yo("ch"+se.toFixed(1))),ze=se+(Me()-.5)*1.5,Ae=fe+(Me()-.5)*1.5;Po(ze,Ae,X)&&d2(s,ze,Ae,ye-.1,1.7+Me()*.5)}try{s.painted.horizontal(ge[0],ye,!0,void 0,ge.slice(1))}catch{}}const m=Fe,x=6.15,M=$0;s.painted.horizontal(t0(m,0,M,-at-.26,at+.26),Eo,!1),ht(s.stucco,m,0,M,-at-.3,at+.3,Eo,x);const{risers:g,rampLength:v,rampAcross:S}=I0.level,P=(R,X,se,fe)=>{const ye=t0(m,R,X,se,fe);for(let de=0;de<4;de++){const[ge,Me]=ye[de],[ze,Ae]=ye[(de+1)%4];s.terra.quad([ge,0,Me],[ge,Le,Me],[ze,Le,Ae],[ze,0,Ae])}s.terra.horizontal(ye,0,!1)};P(g[2]+.04,M,-at,S[0]),P(I0.level.rampLength,M,S[0],at),P(c0.a0,c0.a1,-c0.hw,c0.hw);const A=Le/g.length;for(let R=0;R<2;R++){const X=g[R];ht(s.painted,m,X,g[R+1],-at,S[0],0,(R+1)*A-.03),ht(s.terra,m,X+.04,g[R+1],-at,S[0],(R+1)*A-.03,(R+1)*A),ht(s.painted,m,X,X+.04,-at,S[0],(R+1)*A-.03,(R+1)*A+.004)}ht(s.painted,m,g[2],g[2]+.04,-at,S[0],0,Le+.004);{const R=S[0],X=at,se=$(m,0,R),fe=$(m,0,X),ye=$(m,v,R),de=$(m,v,X);s.rubber.quad([se[0],.005,se[1]],[fe[0],.005,fe[1]],[de[0],Le,de[1]],[ye[0],Le,ye[1]]),s.painted.quad([se[0],0,se[1]],[ye[0],0,ye[1]],[ye[0],Le,ye[1]],[se[0],.005,se[1]])}const k=[];k.push(Oo(m,-.3,at+.3,0,x,at-.05,1.72,.3)),k.push(Oo(m,M-.3,at+.3,Le-.01,x,1.15,Le+1.42,.32));for(const[R,X]of[[M-.36,M-.3],[M+.02,M+.08]])for(const se of[-1,1]){const fe=se<0?-at:1.15,ye=se<0?-1.15:at;ht(s.painted,m,R,X,fe,ye,Le+1.37,Le+1.45),s.painted.horizontal(t0(m,R,X,fe,ye),Le+1.37,!1)}for(const R of[-1,1])ht(s.painted,m,M-.36,M+.08,R*1.15-.04,R*1.15+.04,Le+1.37,Le+1.45);for(const R of[-1,1])ht(s.painted,m,-.36,-.28,R*(at-.05),R*(at+.3),1.67,1.75);const b=c0;ht(s.stucco,m,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const E=(R,X,se,fe,ye,de,ge)=>{const Me=ye>0?Math.min(se,b.a1-.205):se;ht(R,m,X,Me,b.hw-ye,b.hw-fe,de,ge),de>0&&R.horizontal(t0(m,X,Me,b.hw-ye,b.hw-fe),de,!1)},I=.165;E(s.stucco,b.a0,b.a1+.3,-.3,-I,0,3.4);let B=b.a0;for(const[R,X,se,fe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ye=R-X,de=R+X;E(s.stucco,B,ye,-I,0,0,3.4),E(s.terra,ye,de,-I,0,0,Le+.04);const ge=new Wo;ge.moveTo(-X,se),ge.quadraticCurveTo(0,se+2*fe,X,se),ge.lineTo(X,3.4),ge.lineTo(-X,3.4),ge.closePath();const Me=new Jo(ge,{depth:I,bevelEnabled:!1,curveSegments:16}),[ze,Ae]=$(m,R,b.hw);Me.applyMatrix4(new A0().makeBasis(new j(m.ax,0,m.az),new j(0,1,0),new j(m.cx,0,m.cz)).setPosition(ze,0,Ae)),k.push(Me);for(let Ie=0;Ie<8;Ie++){const F=1.38+.084*Ie;E(s.ceramic,R-.04,R+.04,-I,-I+.012,F,F+.081)}B=de}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,B,12.33,-I,0,0,3.4),E(s.stucco,12.71,b.a1+.3,-I,0,0,3.4),E(s.stucco,12.33,12.71,-I,0,0,.82),E(s.stucco,12.33,12.71,-I,0,2.46,3.4),E(s.timberDark,12.33,12.71,-I,-.12,.82,2.46),Sa(s,E,12.52,.38,.85,2.43,.095,!0);const Y=Cs.opening/2+Cs.pierWidth/2,N=.075,W=Y-Cs.pierWidth/2,he=(W+N)/2,we=Le+2,me=we-Le-.06,L=me/2,H=b.a1;for(const R of[-Y,0,Y]){const X=R===0?N:Cs.pierWidth/2;ht(s.painted,m,H-.13,H+.13,R-X,R+X,Le,we),ht(s.painted,m,H-.17,H+.17,R-X-.04,R+X+.04,we-.055,we)}const oe=(R,X,se,fe,ye,de)=>{const ge=Me=>{const ze=Math.abs(Me),Ae=ze<fe?ze/fe:1+(ze-fe)/(se-fe);return ye+de*(.74-.26*Math.cos(Ae*Math.PI))};for(const Me of[!1,!0]){const ze=new Wo,Ae=Me?.36:.28;ze.moveTo(-se,Me?ge(-se)-.044:ye);for(let ve=1;ve<=24;ve++){const De=se*(ve/12-1);ze.lineTo(De,Me?ge(De)-.044:ye)}for(let ve=24;ve>=0;ve--){const De=se*(ve/12-1);ze.lineTo(De,ge(De)-(Me?0:.044))}ze.closePath();const Ie=new Jo(ze,{depth:Ae,bevelEnabled:!1}),[F,O]=$(m,R-Ae/2,X);Ie.applyMatrix4(new A0().makeBasis(new j(-m.cx,0,-m.cz),new j(0,1,0),new j(m.ax,0,m.az)).setPosition(F,0,O)),k.push(Ie)}};oe(H,0,b.hw,he,we,.16);for(const R of[-1,1]){const X=R*he,se=(W-N)/2,fe=X-.0425,ye=X+.0425,de=we+.014;ht(s.ironB,m,H-.151,H-.138,fe,ye,de,de+.08),s.ironB.horizontal(t0(m,H-.151,H-.138,fe,ye),de,!1);const ge=(Ae,Ie,F,O)=>ht(s.ironB,m,H-Ie,H+Ie,X+Ae-Ie,X+Ae+Ie,Le+F,Le+O);for(const Ae of[-1,1]){ge(Ae*(se-.02),.019,.05,me);const Ie=Ae*(se-.02)*.63;ge(Ie,.011,.05,L-.042),ge(Ie,.011,L+.042,me);const[F,O]=$(m,H,X+Ie),ve=new jo(.045,.01,6,16);ve.rotateY(Math.atan2(-m.cz,m.cx)).translate(F,Le+L,O),q0.push(ve),ge(Ae*(se-.02)*.31,.009,.05,me);for(const De of[-1,1]){const pe=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ge,tt])=>{const[ft,dt]=$(m,H,X+Ae*Ge);return new j(ft,Le+L+De*tt,dt)});q0.push(new Bs(new Os(pe),14,.007,5,!1))}}ge(0,.01,.05,me);const Me=X+R*(se-.02),ze=X-R*(se-.055);ht(s.ironB,m,H-.041,H+.029,ze-.05,ze+.05,Le+L-.15,Le+L+.025);for(const Ae of[.17,me-.405]){ht(s.ironB,m,H-.031,H+.031,Me-.049,Me+.049,Le+Ae,Le+Ae+.045);const[Ie,F]=$(m,H-.028,Me);q0.push(no([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Ie,Le+Ae-.02,F,10))}for(const Ae of[.05,me-.045])ht(s.ironB,m,H-.034,H+.034,X-se,X+se,Le+Ae,Le+Ae+.045)}const ae=k0,je=Le+2.25;for(const R of[-1,1]){const X=(ye,de,ge,Me,ze,Ae,Ie)=>ht(ye,m,de,ge,R>0?Me:-ze,R>0?ze:-Me,Ae,Ie);X(s.stucco,ae.a0,ae.a1+.3,ae.hw,ae.hw+.3,0,je),X(s.painted,ae.a0,ae.a1+.3,ae.hw-.04,ae.hw+.34,je,je+.07),X(s.painted,ae.a0+.3,ae.a1-.3,ae.path,ae.path+.1,Le,Le+.16);const se=$(m,R>0?ae.a0+.4:ae.a1-.4,R*ae.hw),fe=$(m,R>0?ae.a1-.4:ae.a0+.4,R*ae.hw);h.push({p:se,q:fe,n:[-m.cx*R,-m.cz*R],top:je+.05});for(let ye=ae.a0+.6;ye<ae.a1-.4;ye+=.6){const[de,ge]=$(m,ye,R*(ae.path+ae.hw)/2+R*.05);l.push({x:de,z:ge,nx:m.cx*R,nz:m.cz*R,width:ae.hw-ae.path-.12,lane:"garden",s:ye})}}for(const R of[-1,1]){const X=(ye,de,ge,Me,ze,Ae,Ie)=>ht(ye,m,de,ge,R>0?Me:-ze,R>0?ze:-Me,Ae,Ie);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,ae.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,ae.hw,6.14,6.22),X(s.stucco,ae.a0,ae.a1+.3,ae.hw,ae.hw+.3,je+.07,6.14),X(s.painted,ae.a0,ae.a1+.3,ae.hw-.025,ae.hw+.32,6.14,6.22);const se=b.a1-(R>0?.98:1.38),fe=R>0?3.63:3.82;X(s.timberDark,se-.44,se+.44,b.hw-.055,b.hw,fe,5.25);for(let ye=0;ye<2;ye++){const de=se-.395+.405*ye;X(s.shutterG,de,de+.385,b.hw-.071,b.hw-.055,fe+.04,5.21)}X(s.terra,se-.5,se+.5,b.hw-.2,b.hw,fe-.065,fe),s.painted.horizontal(t0(m,se-.5,se+.5,R*b.hw,R*(b.hw-.2)),fe-.065,!1);for(let ye=-4;ye<=4;ye++)X(s.ironB,se+ye*.11-.009,se+ye*.11+.009,b.hw-.168,b.hw-.15,fe,fe+.88);X(s.ironB,se-.46,se+.46,b.hw-.18,b.hw-.14,fe+.88,fe+.915);for(const ye of[se-.46,se+.44])X(s.ironB,ye,ye+.02,b.hw-.14,b.hw,fe+.88,fe+.915)}{const se=(fe,ye,de,ge,Me,ze)=>ht(fe,m,27.85-ge,27.85+ge,-.52+ye,-.52+de,Me,ze);for(const fe of[-1,1]){const ye=fe*.575;se(s.painted,Math.min(.99*fe,1.54*fe),Math.max(.99*fe,1.54*fe),.14,0,2.56);for(let de=-3;de<=3;de++){const ge=ye+de*.135;se(s.ironB,ge-.013,ge+.013,.017,.04,2.3)}for(const de of[.04,2.26])se(s.ironB,ye-.415,ye+.415,.021,de,de+.04);if(fe<0)for(let de=0;de<6;de++){const ge=ye-.405+de*.135;ht(s.timber,m,27.85+.028,27.85+.075,-.52+ge,-.52+ge+.133,0,2.3)}}se(s.painted,-.16,.16,.14,0,2.3),se(s.painted,-.99,.99,.14,2.3,2.56),oe(27.85,-.52,1.27,.575,2.56,.16),ht(s.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),ht(s.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Je=Na.find(R=>R.id==="6265201UF1366N_part2");if(Je){const[R,X]=[...Je.ring].sort((De,pe)=>ot(m,...De)[0]-ot(m,...pe)[0]).slice(0,2).sort((De,pe)=>ot(m,...De)[1]-ot(m,...pe)[1]),se=X[0]-R[0],fe=X[1]-R[1],ye=Math.hypot(se,fe),de=ye/2,ge=Kt([(R[0]+X[0])/2,(R[1]+X[1])/2],[fe,-se]),Me=(De,pe,Ge,tt,ft,dt,lt)=>ht(De,ge,pe,Ge,tt,ft,dt,lt),ze=2.17,Ae=1.08,Ie=4.22,F=5.7,O=6.06,ve=2.2;k.push(Oo(ge,0,de,0,Ie,Ae,ze,.32)),Me(s.stucco,.32,ve,-de,de,ze+Ae,O),s.soffit.horizontal(t0(ge,.32,ve,-Ae,Ae),ze+Ae,!1),Me(s.painted,0,.32,-de,de,F,O),Me(s.painted,-.035,.32,-.083,.083,Ie,F),Me(s.painted,-.055,0,-de,de,F,F+.07),Me(s.painted,-.052,0,-de,de,Ie-.1,Ie),Me(s.ironB,-.065,0,-.054,.054,3.55,3.92),Me(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Me(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Me(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Me(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const De of[-.092,.092])Me(s.ironB,-.353,-.329,De-.012,De+.012,3.51,3.83);for(const De of[-1,1]){const pe=(Ge,tt,ft,dt,lt,be,Te)=>Me(Ge,tt,ft,De>0?dt:-lt,De>0?lt:-dt,be,Te);pe(s.stucco,.32,ve,Ae,de,0,ze+Ae),pe(s.painted,0,.32,de-.16,de,Ie,F),pe(s.timberDark,.12,.32,.083,de-.16,Ie,F);for(let Ge=0;Ge<3;Ge++){const tt=(de-.3)/3,ft=.12+Ge*tt;if(Ge===2){pe(s.timberDark,.065,.12,ft,ft+tt-.035,Ie+.06,F-.065);for(let dt=0;dt<18;dt++){const lt=Ie+.092+.074*dt;pe(s.timber,.043,.065,ft+.023,ft+tt-.058,lt,lt+.042)}}else pe(s.glass,.1,.12,ft,ft+tt-.035,Ie+.06,F-.065);Ge<2&&pe(s.timberDark,.085,.1,ft,ft+tt-.035,Ie+.67,Ie+.703)}}for(const De of[-1,1]){const pe=De<0?-de+.16:.083,Ge=De<0?-.083:de-.16;Me(s.painted,-.075,.12,pe,Ge,Ie,Ie+.045),s.painted.horizontal(t0(ge,-.075,0,pe,Ge),Ie,!1)}for(let De=0;De<16;De++){const[pe,Ge]=$(ge,-.589,(De-7.5)*ye/16),tt=new jo(.074,.012,5,9,Math.PI);tt.rotateY(Math.atan2(-ge.cz,ge.cx)).translate(pe,O-.081,Ge),ms.push(tt)}qs(s,{p:X,d:[-ge.cx,-ge.cz],n:[-ge.ax,-ge.az],len:ye,H:O},1.7)}ht(s.painted,m,ae.a1-.032,ae.a1+.232,-1.7,ae.hw,je,je+.055),P(ae.a0,ae.a1+.3,-1.7,ae.hw),ht(s.painted,m,ae.a1,ae.a1+.2,-1.7,ae.hw,Le,je),h.push({p:$(m,b.a0+.2,b.hw),q:$(m,b.a1-.2,b.hw),n:[-m.cx,-m.cz],top:3.4}),h.push({p:$(m,b.a1-.2,-b.hw),q:$(m,b.a0+.2,-b.hw),n:[m.cx,m.cz],top:3.4});const vt=[],_t=[],Ut=new wt,n0=new wt,e0=(R,X,se,fe)=>{const[ye,de]=$(m,R,X),ge=new j(-Math.sign(X)*m.cx,0,-Math.sign(X)*m.cz),Me=new $o().setFromUnitVectors(new j(0,1,0),ge),ze=no([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);vt.push(ze.applyQuaternion(Me).translate(ye,Le+se,de)),vt.push(new fa(fe,14,10).translate(ye+.045*ge.x,Le+se,de+.045*ge.z))};for(const{side:R,along:X,width:se,height:fe,bays:ye}of Es){const de=(O,ve,De,pe,Ge,tt,ft)=>ht(O,m,ve,De,R*at-Math.max(R*pe,R*Ge),R*at-Math.min(R*pe,R*Ge),Le+tt,Le+ft),ge=X-se/2,Me=X+se/2,ze=6.55,Ae=cs/2,Ie=ye[0]-Ae,F=ye[1]+Ae;for(const[O,ve]of[[0,Ie],[ye[0]+Ae,ge-.1],[Me+.1,ye[1]-Ae],[F,ze-.44],[ze+.44,M]])de(s.painted,O,ve,-Hs-.06,0,-Le,2.65);de(Ut,Ie,F,-.025,.016,-.04,fo),de(s.painted,ge-.1,Me+.1,-.3,0,fe+.08,2.65),s.painted.horizontal(t0(m,ge-.1,Me+.1,R*at,R*(at+.27)),Le+fe+.08,!1),de(s.terra,ge-.1,Me+.1,-.26,-.025,0,fo);for(const O of ye){const ve=O-Ae,De=O+Ae,pe=Hs,Ge=fo;de(s.terra,ve,De,-pe-.04,-.025,0,Ge);const tt=new Wo;tt.moveTo(-Ae,2.1),tt.quadraticCurveTo(0,2.32,Ae,2.1),tt.lineTo(Ae,2.65),tt.lineTo(-Ae,2.65),tt.closePath();const ft=new Jo(tt,{depth:pe+.05,bevelEnabled:!1,curveSegments:18}),[dt,lt]=$(m,O,R*at+Math.min(R,0)*(pe+.05));ft.applyMatrix4(new A0().makeBasis(new j(m.ax,0,m.az),new j(0,1,0),new j(m.cx,0,m.cz)).setPosition(dt,Le,lt));const be=new xt(ft,e.painted);be.castShadow=be.receiveShadow=!0,o.add(be);const Te=R>0&&O===ye[1],Ne=Te?s.timberDark:s.timber,Re=(Ce,Be,He,Ue,rt,et,it)=>de(Ce,O+Be,O+He,Ue-pe,rt-pe,Ge+et,Ge+it);Re(s.timberDark,-Ae,Ae,-.07,-.015,0,2.14),Re(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ce of[-1,1])Re(s.timberDark,Ce*.438-.023,Ce*.438+.023,-.016,.036,0,2.045),Re(Ne,Ce*.373-.036,Ce*.373+.036,.007,.026,.02,1.98);for(const Ce of[.02,.82,1.9])Re(Ne,-.34,.34,.007,.026,Ce,Ce+.08);for(let Ce=0;Ce<6;Ce++){const Be=-.33+Ce*.11,He=Ne.seed;for(const[Ue,rt]of[[.1,.82],[.9,1.9]])Te&&(Ne.seed=-(rt-Ue)),Re(Ne,Be,Be+.106,.008,.017,Ue,rt);Ne.seed=He}Re(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ce of[-.11,0,.11]){const[Be,He]=$(m,O+Ce,R*(at+pe-.034));_t.push(new D0(.011,.011,.36,10).translate(Be,Le+Ge+1.36,He));for(const it of[1.19,1.53]){const[Ke,zt]=$(m,O+Ce,R*(at+pe-.023));q0.push(new fa(.017,10,6).translate(Ke,Le+Ge+it,zt))}const[Ue,rt]=$(m,O,R*(at+pe-.051)),et=new $o().setFromUnitVectors(new j(0,1,0),new j(m.ax,0,m.az));_t.push(new D0(.01,.01,.36,10).applyQuaternion(et).translate(Ue,Le+Ge+1.36+Ce,rt))}if(e0(O-.32,R*(at+pe-.025),Ge+.86,.03),Te)de(s.terra,O-.307,O+.307,-.82,-.203,Ge,Ge+.004);else{de(s.painted,O-.37,O+.37,-.82,-.14,Ge,Ge+.004);const Ce=(Be,He)=>{const Ue=R*(at+He);n0.horizontal(t0(m,Be-.035,Be+.035,Ue-.035,Ue+.035),Le+Ge+.006,!0,(rt,et)=>{const[it,Ke]=ot(m,rt,et);return[.5-R*(it-Be)/.07,.5+R*(Ke-Ue)/.07]})};for(let Be=0;Be<10;Be++)Ce(O+(Be-4.5)*.073,.18);for(const Be of[-1,1])for(let He=1;He<=8;He++)Ce(O+Be*.3285,.18+He*.073)}de(s.coir,O-.29,O+.29,-.81,-.22,Ge+.004,Ge+.019),de(s.painted,ve,ve+.022,-.46,-.38,1.16,1.25)}de(s.timberDark,ge-.1,Me+.1,-.25,-.19,fo,fe+.08);for(const O of[ge-.1,Me])de(s.timberDark,O,O+.1,-.19,-.135,fo,fe),de(s.timber,O+.016,O+.084,-.135,-.128,fo,fe);de(s.timberDark,ge-.1,Me+.1,-.19,-.135,fe,fe+.08),de(s.timber,ge-.084,Me+.084,-.135,-.128,fe,fe+.064);for(const O of[ge,X]){const ve=O+se/2;de(s.timberDark,O+.004,ve-.004,-.19,-.16,fo+.004,fe);for(const[De,pe]of[[.12,.79],[.9,fe-.1]]){const Ge=(ft,dt)=>{const lt=O+.06+ft,be=ve-.06-ft,Te=De+ft,Ne=pe-ft,Re=(Be,He)=>{const[Ue,rt]=$(m,Be,R*(at+dt));return[Ue,Le+He,rt]},Ce=[Re(lt,Te),Re(be,Te),Re(be,Ne),Re(lt,Ne)];return R===1?Ce.reverse():Ce};let tt=Ge(0,.16);for(const[ft,dt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const lt=Ge(ft,dt);for(let be=0;be<4;++be){const Te=(be+1)%4;(ft===.028||ft===.037?s.timber:s.timberDark).quad(tt[be],tt[Te],lt[Te],lt[be])}tt=lt}s.timber.quad(tt[0],tt[1],tt[2],tt[3],O,De)}}for(const O of[-.042,.042])for(const ve of[.24,.85,1.81]){const[De,pe]=$(m,X+O,R*(at+.154));vt.push(no([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],De,Le+ve-.03,pe,10))}e0(X+R*(se/2-.042),R*(at+.16),.85,.021),de(s.painted,ze-.44,ze+.44,-.3,0,0,.97),de(s.painted,ze-.44,ze+.44,-.3,0,2.08,2.65),s.painted.horizontal(t0(m,ze-.44,ze+.44,R*at,R*(at+.17)),Le+2.08,!1),de(s.terra,ze-.46,ze+.46,-.25,.065,.96,1),s.terra.horizontal(t0(m,ze-.46,ze+.46,R*at,R*(at-.065)),Le+.96,!1),de(s.timberDark,ze-.44,ze+.44,-.25,-.17,1,2.08),Z0(s,de,ze-.44,ze,1,2.08,-.16,s.timberDark),Z0(s,de,ze,ze+.44,1,2.08,-.16,s.timberDark),de(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const O of[5.575,5.876])de(s.painted,O,O+.029,0,.019,.17,.45);for(const O of[.17,.422])de(s.painted,5.604,5.876,0,.019,O,O+.028);for(let O=0;O<10;O++){const ve=.198+.0224*O;de(s.painted,5.604,5.876,.004,.014,ve,ve+.019)}}const jt=new xt(Uo(_t),e.ironGreen);jt.name="elena-door-grilles",jt.castShadow=jt.receiveShadow=!0,o.add(jt);const $t=new xt(Uo(vt),e.brass);$t.name="elena-brass-knobs",o.add($t);const Jt=I0.signs[0],[y0,g0]=$(m,Math.min(Jt.along,v-Jt.width/2-.05),at);i.push({x:y0,z:g0,y:Le+Jt.up,nx:-m.cx,nz:-m.cz,text:Jt.text.join(" "),w:Jt.width});const Ft=I0.hatch;ht(s.painted,m,Ft.along-Ft.width/2,Ft.along+Ft.width/2,at-.025,at,Ft.up-Ft.height/2,Ft.up+Ft.height/2);const Ve=new wt;Ja(s,m,I0.lantern.along,Eo,Ve);const[Dt,Wt]=$(m,I0.lantern.along,0),P0=new xt(no([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Dt,Eo-.386,Wt,16),e.ceramicWhite);P0.name="elena-unlit-globe",o.add(P0);{const R=$(m,-.3,at+.3),X=$(m,-.3,-at-.3),se=X[0]-R[0],fe=X[1]-R[1],ye=Math.hypot(se,fe),de=[se/ye,fe/ye];qs(s,{p:R,d:de,n:[de[1],-de[0]],len:ye,H:x})}{const R=C0.gateway,X=R.opening[1],se=R.thickness/2,fe=new Wo;fe.moveTo(-X-.16,0),fe.lineTo(-X,0),fe.lineTo(-X,R.archSpring),fe.absellipse(0,R.archSpring,X,R.archCrown-R.archSpring,Math.PI,0,!0,0),fe.lineTo(X,0),fe.lineTo(X+.16,0),fe.lineTo(X+.16,R.top-.13),fe.quadraticCurveTo(0,R.top+.13,-X-.16,R.top-.13);const ye=new Jo(fe,{depth:R.thickness,bevelEnabled:!1,curveSegments:24});ye.rotateY(Math.atan2(z0.ax,z0.az));const[de,ge]=$(z0,-se,0);ye.translate(de,0,ge),k.push(ye);const Me=new Wo,ze=R.top-.13;Me.moveTo(-.98,ze-.02),Me.quadraticCurveTo(0,ze+.27,.98,ze-.02),Me.lineTo(.98,ze+.065),Me.quadraticCurveTo(0,ze+.355,-.98,ze+.065);const Ae=new Jo(Me,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Ie,F]=$(z0,-.21,0);Ae.rotateY(Math.atan2(z0.ax,z0.az)).translate(Ie,0,F),k.push(Ae);for(const[be,Te,Ne]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Re=Ne/2;ht(s.ironB,z0,be-Re,be+Re,Te-Re,Te+Re,0,.004),ht(s.rubber,z0,be-Re+.011,be+Re-.011,Te-Re+.011,Te+Re-.011,.004,.007),ht(s.ironB,z0,be-.016,be+.016,Te-.04,Te+.04,.007,.009)}for(const be of R.points){const Te=ot(z0,be[0],be[1])[1],Ne=Math.sign(Te),Re=(Ke,zt,r0,d0,l0,st,At)=>ht(Ke,z0,zt,r0,Math.min(d0*Ne,l0*Ne),Math.max(d0*Ne,l0*Ne),st,At);Re(s.stucco,-se,se,X+.15,Math.abs(Te),0,R.height),Re(s.painted,-se-.025,se+.025,X+.14,Math.abs(Te),1.99,2.06);for(let Ke=0;Ke<=8;Ke++){const zt=-.9+.091*Ke,r0=Ke===0||Ke===8?.018:.009;Re(s.ironG,zt-r0,zt+r0,X-.044,X-.016,.045,1.99)}for(const Ke of[.045,.26,1.01,1.78,1.96])Re(s.ironG,-.92,-.15,X-.05,X,Ke,Ke+.032);for(const Ke of[.23,1.54])Re(s.ironB,-.22,-.1,X-.06,X+.04,Ke,Ke+.07);const Ce=Ne>0?1.36:1.15;Re(s.painted,.13,8.75,Ce,Ce+.18,0,Ne>0?2.78:1.88),Re(s.painted,.13,8.75,Ce-.025,Ce+.205,1.87,1.94);const Be=Ne>0?2.55:1.02,He=Ne>0?1.62:1.07;Re(s.timberDark,Be,Be+He,Ce-.03,Ce,.62,2.02);for(let Ke=0;Ke<28;Ke++)Re(s.timber,Be,Be+He,Ce-.045,Ce-.03,.63+Ke*.049,.67+Ke*.049);Re(s.painted,Be-.065,Be+He+.065,Ce-.22,Ce,.51,.6),Re(s.terra,Be-.08,Be+He+.08,Ce-.24,Ce,.6,.635);for(let Ke=0;Ke<=12;Ke++){const zt=Be+He*Ke/12;Re(s.ironG,zt-.011,zt+.011,Ce-.212,Ce-.19,.63,2.07)}for(const Ke of[.7,1.46,2.04]){Re(s.ironG,Be,Be+He,Ce-.22,Ce-.18,Ke,Ke+.028);for(const zt of[Be,Be+He])Re(s.ironG,zt-.012,zt+.012,Ce-.2,Ce,Ke,Ke+.028)}for(const Ke of[1.3,2.2,4.7,5.6,6.5,7.4])Re(s.painted,Ke-.4,Ke+.4,.79,Ce,0,.31),Re(s.coir,Ke-.36,Ke+.36,.84,Ce-.05,.31,.32);const[Ue,rt]=$(z0,.16,Ne*1.01),[et,it]=$(z0,.16,Ne*2.38);h.push({p:[Ue,rt],q:[et,it],n:[-z0.ax,-z0.az],top:2.42,base:1.65})}const O=va.walls.find(be=>be.id==="elena-north-corner-patio-wall");for(let be=0;be<2;be++){const Te=O.points[be],Ne=O.points[be+1],Re=Math.hypot(Ne[0]-Te[0],Ne[1]-Te[1]),Ce=[(Ne[0]-Te[0])/Re,(Ne[1]-Te[1])/Re],Be=[Ce[1],-Ce[0]],He={p:Te,d:Ce,n:Be,H:O.height},Ue=vo(He);Ue(s.stucco,be===1?.012:-.12,Re,-O.thickness,0,0,O.height),Ue(s.painted,-.14,Re+.14,-O.thickness-.03,.04,O.height,O.height+.065);const rt=(et,it=0)=>[Te[0]+et*Ce[0]+it*Be[0],Te[1]+et*Ce[1]+it*Be[1]];if(be)m2(s,He,o,e,a,da.lamp.out+O.thickness/2);else{const{centre:et,y:it,tileW:Ke,words:zt,gap:r0}=da.sign,[d0,l0]=rt(et-.04);i.push({x:d0,z:l0,y:it,nx:Be[0],nz:Be[1],text:zt.join(" "),w:zt.join("").length*Ke+2*r0});const st=O.doors[0],At=Math.hypot(st.at[0]-Te[0],st.at[1]-Te[1]);for(let Bt=0;Bt<10;Bt++){const u0=At+st.width*(Bt/10-.5);Ue(s.timberDark,u0,u0+st.width/10-.003,0,.046,0,st.height)}Ue(s.ironB,At-.07,At-.035,.04,.1,1.07,1.14)}for(const et of da.climbers.filter(it=>it.segment===be))h.push({p:rt(et.from),q:rt(et.to),n:Be,top:et.base+et.height-.17,base:et.base,stemAt:be===0?.36:void 0})}const ve=m0.doorWidth/2;ht(s.painted,c,-2.5/2,m0.wallWidth/2,-.09,.09,0,m0.wallHeight+m0.rise);const De=s.painted.seed,pe=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const be of m0.steps){ht(s.painted,c,-be.width/2,be.width/2,be.front,be.back,0,be.top-.02),ht(s.painted,c,-be.width/2+.001,be.width/2-.001,be.front+.002,be.back-.001,be.top-.02,be.top-.003);for(let Te=0;Te<6;Te++){const Ne=be.width*(Te/6-.5);ht(s.terra,c,Ne,Ne+be.width/6-.004,be.front,be.back-.004,be.top-.02,be.top)}}s.painted.seed=De,s.terra.seed=pe;{const{height:be,ring:Te}=m0.bed,[Ne,Re]=m0.steps,[Ce,Be]=ot(c,Te[0][0],Te[0][1]),[He,Ue]=ot(c,...$(mt,0,.92)),rt=Re.width/2,et=Ne.width/2+.14,it=-.18/2,Ke=(st,At)=>$(c,st,At),zt=[Ke(rt,it),Ke(rt,Re.back),Ke(rt,Ne.back),Ke(et-.003,Ne.back),Ke(et-.003,Ue-.003),Ke(He,Ue-.003),Ke(He,it)],r0=(st,At,Bt)=>s.painted.quad([At[0],Bt,At[1]],[st[0],Bt,st[1]],[st[0],be,st[1]],[At[0],be,At[1]]);r0(zt[1],zt[2],Re.top-.02);for(let st=2;st<zt.length-1;st++)r0(zt[st],zt[st+1],st===2?Ne.top-.02:-.012);const d0=be-.06,l0=[Ke(et+.035,Be+.105),Ke(et+.035,Ne.back+.035),Ke(Ce+.014,Ne.back+.035),Ke(Ce+.014,it-.11),Ke(He-.06,it-.11),Ke(He-.06,Be+.105)];s.painted.horizontal(zt,be,!0,void 0,[l0]);for(let st=0;st<l0.length;st++)r0(l0[st],l0[(st+1)%l0.length],d0);s.coir.horizontal(l0,d0)}{const{ring:be,height:Te}=m0.eastPlanter,[,,[Ne],[,Re],[Ce]]=be.map(([st,At])=>ot(c,st,At)),[Be,He,Ue]=m0.steps,rt=-He.width/2,et=-.18/2,it=(st,At)=>$(c,st,At),Ke=Ce+.12,zt=[it(rt,et),it(rt,Ue.front),it(rt,He.back-.004),it(rt,Be.back),it(-Be.width/2,Be.back),it(Ne,Be.back),it(Ne,Re+.03),it(Ne-.009,Re+.009),it(Ne-.03,Re),it(Ke,Re),it(Ke,-1.119),it(Ce-.018,-1.119),it(Ce-.018,et),it(-2.5/2,et)],r0=(st,At,Bt)=>{for(let u0=0;u0<Bt;u0++){const[w0,E0]=st[u0],[s0,y]=st[(u0+1)%st.length],z=At[u0]??-.012;z>=Te||s.painted.quad([w0,z,E0],[s0,z,y],[s0,Te,y],[w0,Te,E0])}};r0(zt,[Ue.top,He.top-.02,He.top,Be.top-.02],zt.length-1);const d0=[it(Ce+.1,Re+.12),it(Ne,Re+.12),it(Ne,et-.09),it(Ce+.1,et-.09)];s.painted.horizontal(zt,Te,!0,void 0,[d0]);const l0=Te-.065;r0(d0,d0.map(()=>l0),d0.length),s.coir.horizontal(d0,l0)}{const be=m0.rise,Te=be+m0.doorHeight,Ne=ve-.054,Re=Ne-.077,Ce=s.timberDark,Be=Ce.seed,He=(st,At,Bt)=>{const[u0,w0]=$(c,st,At);return[u0,Bt,w0]},Ue=[[be+.009,be+.124],[be+.67,be+.819],[Te-.168,Te-.079]];ht(Ce,c,-ve,ve,-.098,-.086,be,Te);for(const[st,At]of[[Ue[0][1],Ue[1][0]],[Ue[1][1],Ue[2][0]]]){const Bt=At-st,u0=Le+fo+.1;Ce.seed=-Bt;for(let w0=0;w0<4;w0++){const E0=Re*(w0*.5-1),s0=E0+Re*.5,y=(q,D)=>[w0%2?.106-q:q,u0+(w0<2?D:Bt-D)],z=(q,D,T,_,C,G)=>Ce.quadUV(He(q,D,st),He(q,D,At),He(_,C,At),He(_,C,st),y(T,0),y(T,Bt),y(G,Bt),y(G,0));z(E0,-.098,0,E0+.005,-.108,.003),z(E0+.005,-.108,.003,s0-.005,-.108,.103),z(s0-.005,-.108,.103,s0,-.098,.106)}}Ce.seed=Be;for(const st of[-1,1]){const At=(Bt,u0,w0,E0)=>ht(Ce,c,st>0?Bt:-u0,st>0?u0:-Bt,w0,-.097,be,E0);At(Re,Ne,-.13,Te-.079),At(Ne+.009,ve,-.125,Te-.046),At(Ne+.017,Ne+.032,-.142,Te-.061)}ht(Ce,c,-ve,ve,-.125,-.097,Te-.046,Te),ht(Ce,c,-Ne-.032,Ne+.032,-.142,-.097,Te-.061,Te-.046),Ce.horizontal(t0(c,-Ne-.032,Ne+.032,-.142,-.098),Te-.061,!1);for(const[st,At]of Ue){const Bt=(u0,w0,E0,s0)=>Ce.quadUV(He(-Re,w0,u0),He(-Re,s0,E0),He(Re,s0,E0),He(Re,w0,u0),[u0,0],[E0,0],[E0,2*Re],[u0,2*Re]);Bt(st,-.098,st,-.124),Bt(st,-.124,st+.007,-.13),Bt(st+.007,-.13,At-.007,-.13),Bt(At-.007,-.13,At,-.124),Bt(At,-.124,At,-.098)}const rt=-Ne+.041,et=be+.81;ht(s.ironB,c,rt-.017,rt+.017,-.141,-.128,et-.126,et+.058),ht(s.ironB,c,rt-.009,rt+.009,-.18,-.139,et-.009,et+.009),ht(s.ironB,c,rt-.012,rt+.079,-.184,-.17,et-.009,et+.009);const[it,Ke]=$(c,rt+.049,-.129),zt=new j(-c.cx,0,-c.cz),r0=new $o().setFromUnitVectors(new j(0,1,0),zt),d0=no([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);q0.push(d0.applyQuaternion(r0).translate(it,et-.091,Ke));for(const st of[-ve-m0.frame.width,ve])ht(s.painted,c,st,st+m0.frame.width,-.15,.1,0,2.36);ht(s.painted,c,-ve,ve,-.15,.1,Te,2.36),s.painted.horizontal(t0(c,-ve,ve,-.15,-.125),Te,!1);const l0=(st,At,Bt,u0,w0)=>{const E0=y=>{const z=st*(y/8-1),q=.0275*(1+Math.cos(Math.PI*z/st)),D=(T,_)=>{const[C,G]=$(c,z,T);return[C,_+q,G]};return[D(At-.06,u0),D(-At,u0),D(-At,Bt),D(At-.06,Bt)]};let s0=E0(0);s.painted.quad(s0[0],s0[1],s0[2],s0[3]);for(let y=1;y<=16;y++){const z=E0(y);for(let q=w0?0:1;q<4;q++){const D=(q+1)%4;s.painted.quad(s0[q],z[q],z[D],s0[D])}s0=z}s.painted.quad(s0[3],s0[2],s0[1],s0[0])};l0(m0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),l0(m0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ge=va.walls.find(be=>be.id==="cervantes-north-garden-wall-west"),[tt,ft]=Ge.points,dt=Kt(ft,[tt[0]-ft[0],tt[1]-ft[1]]),lt=Math.hypot(tt[0]-ft[0],tt[1]-ft[1]);ht(s.painted,dt,0,lt,-.11,.11,0,Ge.height+Pt),ht(s.painted,dt,0,lt,-.14,.14,Ge.height+Pt,Ge.height+Pt+.065);for(const be of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:$(dt,be,-.13),q:$(dt,be+2.12,-.13),n:[-dt.cx,-dt.cz],top:2.75,base:1.25});for(const be of[-.535,-.175])ht(s.ironB,mt,-1.015,-.665,be-.175,be+.175,0,.004),ht(t,mt,-1.004,-.676,be-.164,be+.164,.004,.006);L0.forEach((be,Te)=>{const Ne=Pt*(Te+1)/L0.length,[Re,Ce,Be,He]=t0(mt,be,L0[Te+1]??_0,.02,.78),Ue=(rt,et,it=0)=>s.painted.quad([rt[0],it,rt[1]],[et[0],it,et[1]],[et[0],Ne,et[1]],[rt[0],Ne,rt[1]],0,it);Ue(Ce,Re),Ue(He,Be),Ue(Re,He,Pt*Te/L0.length),Te===L0.length-1&&Ue(Be,Ce),ht(t,mt,be-.016,be+.095,.01,.78,Ne-.043,Ne+.004)})}Qc(s,e,o,i,h);const pt=v0,Xt=6.05;ht(s.stucco,pt,eo,j0,-Yt-.3,-Yt,0,Xt),ht(s.stucco,pt,eo,j0,Yt,Yt+.3,0,Xt),ht(s.painted,pt,eo,j0,-Yt,Yt,ao,ao+.25),ht(s.stucco,pt,eo,j0,-Yt-.3,Yt+.3,Xt-.2,Xt),s.soffit.horizontal(t0(pt,eo,j0,-Yt,Yt),ao,!1),k.push(Oo(pt,eo-.3,Yt+.3,0,Xt,Yt-.1,Pt+1.48,.3)),k.push(Oo(pt,j0-.3,Yt+.3,0,Xt,1.1,Pt+1.73,.3));{const[R,X]=$(pt,3.4,0);Ja(s,pt,3.4,ao),r.push({x:R,y:ao-.39,z:X}),a.push({x:R,y:ao-.39,z:X,hanging:!0});const se=$(pt,eo-.3,-Yt-.3),fe=$(pt,eo-.3,Yt+.3),ye=fe[0]-se[0],de=fe[1]-se[1],ge=Math.hypot(ye,de),Me=[ye/ge,de/ge];qs(s,{p:se,d:Me,n:[-pt.ax,-pt.az],len:ge,H:Xt});const ze=$(pt,1.68,Yt-.01);i.push({x:ze[0],y:Pt+1.74,z:ze[1],nx:-pt.cx,nz:-pt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Ae of[-1,1]){const Ie=(F,O,ve,De,pe,Ge,tt)=>ht(F,pt,O,ve,Ae*Yt-Math.max(Ae*De,Ae*pe),Ae*Yt-Math.min(Ae*De,Ae*pe),Pt+Ge,Pt+tt);Ie(s.painted,eo,7.1,0,.045,0,.14),Ie(s.timberDark,2.24,3.96,0,.084,0,2.3),Ie(s.painted,2.18,4.02,0,.26,0,.095),Ie(s.terra,2.23,3.97,.08,.24,.095,.11);for(const F of[2.33,3.11]){Ie(s.timber,F,F+.76,.084,.11,.11,2.22);for(const[O,ve]of[[.2,.86],[.97,2.13]])Ie(s.timberDark,F+.08,F+.68,.11,.132,O,ve),Ie(s.timber,F+.11,F+.65,.132,.145,O+.035,ve-.035)}for(const F of[3.02,3.16])Ie(s.ironB,F,F+.034,.11,.19,.92,.98);Ie(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let F=0;F<18;F++)Ie(s.timber,5.16,5.88,.035,.056,1.04+.055*F,1.08+.055*F);Ie(s.terra,5.08,5.96,0,.13,.96,1)}}{const R=to.find(F=>F.id==="miguel-inner"),X=R.pts[R.pts.length-2],se=R.pts[R.pts.length-1],fe=Kt(X,[se[0]-X[0],se[1]-X[1]]),ye=Math.hypot(se[0]-X[0],se[1]-X[1]);k.push(Oo(fe,ye-.6,2.6,0,3.6,.85,Pt+2,.35));for(const F of[-1,1]){const O=(pe,Ge,tt,ft,dt,lt,be)=>ht(pe,i0,Ge,tt,F>0?ft:-dt,F>0?dt:-ft,Pt+lt,Pt+be);O(s.painted,-.36,H0-.94,1.27,1.55,0,3.4),O(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const pe of[1.14,1.85]){for(const[Ge,tt]of[[.12,.84],[.95,2.15]])O(s.timber,pe,pe+.65,1.18,1.2,Ge,tt);O(s.ironB,pe+.53,pe+.58,1.13,1.19,.89,.95)}O(s.painted,1.03,2.63,1.03,1.265,0,.08);const ve=$(i0,H0-1,F*.54),De=$(i0,H0-1,F*1.7);h.push({p:ve,q:De,n:[-i0.ax,-i0.az],top:3.28,base:2.48})}s.soffit.horizontal(t0(i0,-.35,H0,-1.27,1.27),ao,!1),ht(s.painted,i0,-.35,H0,-1.4,1.4,ao,ao+.24);for(const F of[2.55,7.35])Ja(s,i0,F,ao);for(const F of[-1,1]){const O=1.27*F,ve=Math.min(O,O-F*.05),De=Math.max(O,O-F*.05);ht(s.timberDark,i0,6.35,7.26,ve,De,Pt,Pt+2.14);for(let pe=0;pe<3;pe++)ht(s.timber,i0,6.43,7.18,ve-.02,De+.02,Pt+.16+pe*.63,Pt+.71+pe*.63)}k.push(Oo(i0,H0-1.18,1.55,0,4,1.05,Pt+1.68,.24));const de=$(fe,ye-.6,2.6),ge=$(fe,ye-.6,-2.6),Me=ge[0]-de[0],ze=ge[1]-de[1],Ae=Math.hypot(Me,ze),Ie=[Me/Ae,ze/Ae];qs(s,{p:de,d:Ie,n:[Ie[1],-Ie[0]],len:Ae,H:3.6})}const p0=(R,X)=>{const[se,fe]=ot(mt,R,X);return se>-.95&&se<4.3&&fe<0},f0=(R,X)=>o1(p,R,X),Tt=(R,X)=>U0(W0[1],R,X,.35)||U0(W0[2],R,X,.35)||U0(W0[3],R,X,.35)||U0(W0[0],R,X,.1);for(const R of to){let X=0;for(let se=0;se+1<R.pts.length;se++){const fe=R.pts[se],ye=R.pts[se+1],de=Math.hypot(ye[0]-fe[0],ye[1]-fe[1]),ge=[(ye[0]-fe[0])/de,(ye[1]-fe[1])/de];for(const Me of[-1,1]){const ze=[-ge[1]*Me,ge[0]*Me],Ae=.3;let Ie=null,F=null;const O=De=>{if(Ie===null)return;const pe=Ie,Ge=De,tt=fe[0]+ge[0]*((pe+Ge)/2)+ze[0]*(R.hw+.06),ft=fe[1]+ge[1]*((pe+Ge)/2)+ze[1]*(R.hw+.06),dt=q1(tt,ft);if(R.id==="cervantes"&&Me>0&&(se===2||se===1&&pe>de-1.3)){Ie=null;return}if(R.id==="cervantes"&&se===1&&Me<0&&Math.abs(Ge-12.6)<.01&&pe<11.28){const lt=(et,it,Ke)=>[fe[0]+ge[0]*et+ze[0]*it,Ke,fe[1]+ge[1]*et+ze[1]*it],be=[[pe,.75,.87,dt+.2],[11.28,.75,.87,dt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([et,it,Ke,zt])=>[lt(et,it,0),lt(et,Ke,0),lt(et,it,zt),lt(et,Ke,zt)]),[Te,Ne,Re,Ce]=be[0];s.painted.quad(Ne,Te,Re,Ce);for(let et=1;et<be.length;et++){const[it,Ke,zt,r0]=be[et-1],[d0,l0,st,At]=be[et];s.painted.quad(it,d0,st,zt),s.painted.quad(l0,Ke,r0,At),s.painted.quad(r0,zt,st,At)}const[Be,He,Ue,rt]=be[be.length-1];s.painted.quad(Be,He,rt,Ue),Ie=null;return}if(R.id==="cervantes"&&se===2){const lt=(Te,Ne,Re)=>[fe[0]+ge[0]*Te+ze[0]*Ne,Re,fe[1]+ge[1]*Te+ze[1]*Ne],be=[pe,...pe<_0&&Ge>_0?[_0]:[],Ge];for(let Te=1;Te<be.length;Te++){const Ne=be[Te-1],Re=be[Te],Ce=.18+Pt*Math.min(1,Ne/_0),Be=.18+Pt*Math.min(1,Re/_0),He=Me>0?.75:.87,Ue=1.62-He;s.painted.quad(lt(Ne,He,Ce),lt(Ne,Ue,Ce),lt(Re,Ue,Be),lt(Re,He,Be)),s.painted.quad(lt(Ne,He,0),lt(Ne,He,Ce),lt(Re,He,Be),lt(Re,He,0)),s.painted.quad(lt(Re,Ue,0),lt(Re,Ue,Be),lt(Ne,Ue,Ce),lt(Ne,Ue,0))}Ie=null;return}s.painted.obox(tt,ft,ge[0],ge[1],Ge-pe,.12,0,dt+.2),Ie=null},ve=De=>{if(F===null)return;const pe=F,Ge=De;if(Ge-pe>.5){const tt=R.front+.13,ft=fe[0]+ge[0]*((pe+Ge)/2)+ze[0]*tt,dt=fe[1]+ge[1]*((pe+Ge)/2)+ze[1]*tt,lt=se===2&&Me<0&&Math.abs(pe-4.2)<.01&&Ge===de,be=R.id==="cervantes"&&(lt||tn(ft,dt))?lo([s.stucco.idx,s.painted.idx]):void 0,Te=1.85;s.stucco.obox(ft,dt,ge[0],ge[1],Ge-pe,.26,-.02,Te),s.painted.obox(ft,dt,ge[0],ge[1],Ge-pe+.02,.32,Te,Te+.06),s.painted.obox(ft,dt,ge[0],ge[1],Ge-pe,.2,Te+.06,Te+.12),be==null||be();const Ne=[fe[0]+ge[0]*pe+ze[0]*R.front,fe[1]+ge[1]*pe+ze[1]*R.front],Re=[fe[0]+ge[0]*Ge+ze[0]*R.front,fe[1]+ge[1]*Ge+ze[1]*R.front];h.push({p:Ne,q:Re,n:[-ze[0],-ze[1]],top:Te+.1})}F=null};for(let De=0;De<de;De+=Ae){const pe=De+Ae/2,Ge=fe[0]+ge[0]*pe+ze[0]*(R.hw+.06),tt=fe[1]+ge[1]*pe+ze[1]*(R.hw+.06);let ft=!f0(Ge,tt)&&!Tt(Ge,tt);for(const zt of to)zt!==R&&Bo(zt,Ge,tt).d<zt.hw+.1&&(ft=!1);for(const zt of W0)U0(zt,Ge,tt,.05)&&(ft=!1);Ge>Mt.x0&&Ge<Mt.x1&&tt>Mt.z0&&tt<Mt.z1&&(ft=!1);const dt=R.id==="pool-link"||R.id==="elena-north"&&pe<P1+8.8,lt=R.id==="cervantes"&&Me>0&&Math.abs(ot(c,Ge,tt)[0])<.72,be=R===E1||R===An&&(se>0||pe>29.6||pe<(Me>0?18.6:10)),Te=R.id==="cervantes"&&Me<0&&p0(Ge,tt);(lt||dt||be||Te)&&(ft=!1);const Ne=R.id==="cervantes"&&tn(Ge,tt);ft&&!Ne&&Ie===null&&(Ie=De),(!ft||Ne)&&O(De);const Re=fe[0]+ge[0]*pe+ze[0]*(R.front+.15),Ce=fe[1]+ge[1]*pe+ze[1]*(R.front+.15);let Be=!f0(Re,Ce)&&!Tt(Re,Ce)&&!pn(Re,Ce,.3);for(const zt of to)zt!==R&&Bo(zt,Re,Ce).d<zt.front+.05&&(Be=!1);Math.hypot(Re+145.08,Ce-52.69)<3.3&&(Be=!1),(be||Te||dt||R.id==="elena-north"&&Me>0&&pe>33||R.id==="cervantes"&&Me>0&&X+pe>12.5)&&(Be=!1),Be&&F===null&&(F=De),Be||ve(De);const He=(R.hw+.15+R.front)/2,Ue=fe[0]+ge[0]*pe+ze[0]*He,rt=fe[1]+ge[1]*pe+ze[1]*He,[et,it]=ot(mt,Ue,rt);!(et>-.8&&et<4.2&&it<-.7&&it>-3)&&ft&&!f0(Ue,rt)&&!pn(Ue,rt,.1)&&Math.round(pe/Ae)%2===0&&l.push({x:Ue,z:rt,nx:ze[0],nz:ze[1],width:R.front-R.hw-.2,lane:R.id,s:X+pe})}O(de),ve(de)}X+=de}}s.painted.obox((Mt.x0+Mt.x1)/2,Mt.z1+.1,1,0,Mt.x1-Mt.x0,.2,0,.5),e2(s),Rc(s),jc(o,e);const Ct=(R,X,se=!0,fe="")=>{if(!R.vertexCount)return;const ye=new xt(R.build(),X);ye.castShadow=se,ye.receiveShadow=!0,ye.name=fe,o.add(ye)};Ct(Ut,kt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ct(Ve,kt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:io},surface:`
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
  vec2 centre = axis*(${I0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ct(n,R1(),!0,"eva-whitewash"),Ct(s.stucco,e.stucco,!0,"stucco"),Ct(s.painted,e.painted,!0,"painted"),Ct(s.glass,e.glass,!1,"glass"),Ct(s.timber,e.timber,!0,"timber"),Ct(s.timberDark,e.timberDark,!0,"timberDark"),Ct(s.ironG,e.ironGreen,!0,"ironG"),Ct(s.ironB,e.ironBlack,!0,"ironB"),Ct(s.terra,e.terracotta,!0,"terra"),Ct(s.eaveClay,e.pot,!0,"eave-course"),Ct(s.roof,e.roof,!0,"roof"),Ct(s.soffit,e.painted,!1,"soffit"),Ct(s.lantern,e.lanternPane,!1,"lantern"),Ct(s.pane,e.lanternPane,!1,"lantern-panes");{const R=new fa(.032,12,8);for(const X of r){const se=new xt(R,e.bulb);se.position.set(X.x,X.y,X.z),se.scale.set(1,1.35,1),o.add(se)}}if(q0.length){const R=new xt(Uo(q0),e.ironBlack);R.castShadow=!0,R.receiveShadow=!0,R.name="lantern-iron",o.add(R)}if(ms.length){const R=new xt(Uo(ms),e.terracotta);R.castShadow=!0,R.receiveShadow=!0,R.name="tile-mouths",o.add(R)}Ct(t,e.junctionStone,!0,"elena-inserts"),Ct(n0,i2(),!1,"elena-lion-border"),Ct(s.ceramic,e.ceramicBlue,!1,"ceramic"),Ct(s.awning,e.awning,!0,"awnings"),Ct(s.shutterG,e.timberGreen,!0,"shutters-green"),Ct(s.coir,e.coir,!1,"doormats"),Ct(s.hose,e.hose,!0,"hose"),Ct(s.rubber,e.rubber,!1,"rubber");for(const[R,X]of k.entries()){const se=new xt(X,R<2?e.painted:e.stucco);se.castShadow=!0,se.receiveShadow=!0,o.add(se)}{const[R,X]=$(Fe,$0/2,0),[se,fe]=$(v0,j0/2,0),ye=ge=>Math.min(Math.hypot(ge[0]-R,ge[1]-X),Math.hypot(ge[0]-se,ge[1]-fe)),de=ma.slice().sort((ge,Me)=>ye(ge)-ye(Me)).slice(0,24);ut.uStains.value.forEach((ge,Me)=>de[Me]?ge.set(de[Me][0],de[Me][1],de[Me][2],de[Me][3]):ge.set(0,0,0,0))}return{group:o,masses:p,lanterns:a,climbers:h,beds:l,signs:i,bulbs:r}}function x2(){return{stucco:Kn(),stuccoWarm:Kn(new Ye(1,.97,.92),"stuccoWarm"),painted:ac(),glass:lc(),timber:sa(new Ye(.3,.15,.07),"timber"),timberDark:sa(new Ye(.16,.085,.045),"timberDark"),timberBench:sa(new Ye(.11,.07,.045),"timberBench"),ironGreen:fn(new Ye(.035,.085,.055),"ironGreen"),ironBlack:fn(new Ye(.018,.018,.02),"ironBlack"),terracotta:rc(),rubber:ic(),roof:cc(),leaves:Ba("leaves",.72),bracts:Ba("bracts",.6),fronds:Ba("fronds",.5),bark:ya(),palmBark:ya(new Ye(.24,.19,.13),"palmbark"),pot:fc(),ceramicBlue:Ma(null,new Ye(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ma(null,new Ye(.8,.8,.76),"ceramicWhite"),coping:dc(),steel:mc(),poolTile:gc(),awning:hc(),lantern:Jn(7),lanternPane:wc(),bulb:Jn(55),foliageCore:pc(),brass:uc(),lawnLime:kt({key:"elena-rim",surface:`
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
}`}),junctionStone:kt({key:"elena-aggregate",surface:C1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${mt.ox},${mt.oz});
  vec2 axis = vec2(${mt.ax},${mt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${L0[0]} : (course < 2.5 ? ${L0[1]} : ${L0[2]});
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
}`}),lawn:kt({key:"elena-turf",uniforms:{uPoolPlan:{value:k1()}},surface:`
${S1}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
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
}`}),cushion:hs(new Ye(.72,.68,.6),"cushion"),lounger:hs(new Ye(.75,.74,.72),"loungerframe"),lifeRing:hs(new Ye(.75,.12,.06),"lifering"),lifeRingWhite:hs(new Ye(.8,.8,.78),"liferingw"),soil:hs(new Ye(.12,.08,.05),"soil"),timberGreen:sa(new Ye(.035,.11,.06),"timberGreen"),coir:xc(),hose:hs(new Ye(.03,.22,.06),"hose"),soilMound:bc()}}function b2(e,t,o){const{water:n,id:s}=t,r=new wt,a=new wt,h=new wt;h.horizontal(n,Yi);const l=n.map(([i,f],d)=>{const[p,u]=n[(d+n.length-1)%n.length],[m,x]=n[(d+1)%n.length],M=Math.hypot(x-u,m-p);return(g,v)=>[i+(x-u)*g/M,v,f-(m-p)*g/M]});let c=0;for(let i=0;i<n.length;i++){const f=(i+1)%n.length,d=l[i],p=l[f],u=c+Math.hypot(n[i][0]-n[f][0],n[i][1]-n[f][1]);a.quadUV(d(0,-.4),p(0,-.4),p(0,0),d(0,0),[c,-.4],[u,-.4],[u,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<m.length;x++){const M=m[x-1],g=m[x];r.quadUV(d(...M),p(...M),p(...g),d(...g),[c,0],[u,0],[u,.03],[c,.03])}c=u}for(const[i,f,d]of[[a,o.poolTile,"mosaic"],[r,o.coping,"coping"],[h,vc(t),"water"]]){const p=new xt(i.build(),f);p.name=s+"-"+d,p.receiveShadow=!0,p.castShadow=d==="coping",e.add(p)}}function y2(e,t){const o=new O0;o.name="pool-gardens";const n=[];for(const d of t)b2(o,d,e);const s=[],r=(d,p=.022)=>{const u=new Os(d.map(m=>new j(...m)));s.push(new Bs(u,d.length*7,p,10,!1))},a=(d,p)=>{s.push(new D0(.055,.07,.028,16).translate(d,.014,p))};function h(d,p,u){const[m,x]=u,M=p[0]-d[0],g=p[1]-d[1],v=Math.hypot(M,g);for(const S of[-1,1]){const[P,A]=S<0?d:p,k=m+M*S/2,b=x+g*S/2;a(P,A),r([[P,0,A],[P,.59,A],[(P+k)/2,.79,(A+b)/2],[k,.56,b],[k,-.96,b]]),n.push({x:P,z:A,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new ho(v,.028,.1).rotateY(-Math.atan2(g,M)).translate(m,S,x))}for(const d of t)for(const p of d.ladders??[])h(...p);for(const{steps:d}of t){if(!d)continue;const{start:[p,u],forward:[m,x]}=d;for(const M of[-.35,.35]){const g=(S,P)=>[p+S*m-M*x,P,u+S*x+M*m],v=g(-.35,0);a(v[0],v[2]),r([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:v[0],z:v[2],r:.08})}}for(const[d,p]of t.flatMap(u=>u.showers??[]))a(d,p),r([[d,0,p],[d,1.8,p],[d-.03,1.99,p],[d-.19,2.13,p],[d-.33,2.13,p],[d-.36,2.09,p]],.024),s.push(new D0(.031,.068,.046,20).translate(d-.36,2.07,p)),s.push(new D0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,p)),n.push({x:d,z:p,r:.07});const l=[],c=[];for(const[d,p]of t.flatMap(u=>u.covers??[]))l.push(new D0(.14,.14,.008,48).translate(d,.004,p)),c.push(new D0(.012,.012,.003,12).translate(d+.08,.009,p));for(const[d,p]of t.flatMap(u=>u.drains??[])){const u=new wt;u.box(d-.19,0,p-.19,d+.19,.006,p+.19),l.push(u.build()),c.push(new D0(.15,.15,.006,48).translate(d,.009,p));for(const m of[.054,.079,.104,.129])s.push(new jo(m,.004,6,48).rotateX(Math.PI/2).translate(d,.013,p));for(let m=0;m<4;m++)s.push(new ho(.27,.005,.008).rotateY(m*Math.PI/4).translate(d,.014,p));s.push(new D0(.042,.042,.01,24).translate(d,.015,p))}for(const[d,p]of[[l,e.coping],[c,e.ironBlack]]){if(!d.length)continue;const u=new xt(Uo(d),p);u.receiveShadow=!0,o.add(u)}const i=[],f=[];for(const{centre:d,rings:p}of t)for(const[u,m]of p??[]){const x=Math.atan2(d[0]-u,d[1]-m);a(u,m),s.push(new D0(.025,.031,1.23,12).translate(u,.615,m));const M=g=>g.translate(0,0,.104).rotateY(x).translate(u,.92,m);s.push(new ho(.042,.04,.21).rotateY(x).translate(u+.08*Math.sin(x),1.135,m+.08*Math.cos(x))),i.push(M(new jo(.287,.064,14,56)));for(let g=0;g<4;g++)f.push(M(new jo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),f.push(M(new jo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:u,z:m,r:.13})}for(const[d,p]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!d.length)continue;const u=new xt(Uo(d),p);u.castShadow=u.receiveShadow=!0,o.add(u)}return{group:o,obstacles:n}}function M2(e){const{group:t,obstacles:o}=y2(e,[Ia,Ca]);z2({group:t,obstacles:o},e);const n=new wt,s=new wt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;s.box(a-.235,.048,.45,a+.235,.477,.454);for(let h=0;h<10;h++)n.box(a-.228,.062+.04*h,.454,a+.228,.09+.04*h,.472);s.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[s,e.ironBlack]]){const h=new xt(r.build(),a);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,t.add(h)}return o.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:o}}function z2(e,t){const o=[],n=[],s=(d,p,u,m=0)=>new D0(d,d,u-p,16).translate(0,(p+u)/2,m);o.push(s(.085,0,.018),s(.024,.015,2.02),s(.032,1.04,1.12),s(.024,1.97,2.02,.38));const r=new jo(.19,.024,10,28,Math.PI);o.push(r.rotateY(Math.PI/2).translate(0,2.02,.19),new D0(.026,.058,.08,20).translate(0,1.94,.38),new D0(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new D0(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),s(.011,.31,.36,.13)),n.push(s(.052,1.895,1.901,.38));const a=new O0;for(const[d,p]of[[o,t.steel],[n,t.ironBlack]]){const u=new xt(Uo(d),p);u.castShadow=u.receiveShadow=!0,a.add(u)}for(const d of Dn.showers.filter(p=>p.id.startsWith("np-shower-north-"))){const[p,u]=d.at,m=a.clone();m.name=d.id,m.position.set(p,0,u),m.rotation.y=Et.degToRad(d.turn),e.group.add(m),e.obstacles.push({x:p,z:u,r:.085})}const h=Dn.hatches.find(d=>d.id==="np-east-deck-hatch"),[l,c]=h.size,i=kt({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${l},${c});
  vec2 edge = vec2(${l},${c})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  float along = edge.x<edge.y ? q.y : q.x;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((rim-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = edge.x<edge.y ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,rim));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = vnoise2(q*140.);
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  stone = mix(vec3(.68,.56,.40),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`}),f=new xt(new Mn(l,c).rotateX(-Math.PI/2),i);f.name=h.id,f.rotation.y=Et.degToRad(h.turn),f.position.set(h.at[0],0,h.at[1]),f.receiveShadow=!0,e.group.add(f)}function S2(e,t,o=!1){const s=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const h=Math.max(1,Math.round(t/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let c=1;c<h;c++)a.beginPath(),a.moveTo(c/h*512,0),a.lineTo(c/h*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let c=0;for(const i of e.split(" ")){const f=i.length*34;a.fillStyle="#14181e",a.fillRect(c,15,f,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,c+f/2,50,f-6),c+=f+12}}if(o||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(a.fillStyle="#181923",a.fillRect(f*c+1,0,c-2,s),a.fillStyle="#fffced",a.fillText(i,(f+.5)*c,s*.54,c-5))})}const l=new Aa(r);return l.colorSpace=yn,l.anisotropy=4,l}function Ds(e,t=18){return new u1(e.map(([o,n])=>new b0(o,n)),t)}function k2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new wt,o=64,n=t.vertex([0,-.008,0],[0,-1,0],0,0),s=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[l,c,i]of e){const f=i*Math.PI/180,d=Array.from({length:o},(p,u)=>{const m=2*Math.PI*u/o,x=Math.cos(m),M=Math.sin(m),g=x*l/1e3,v=M*l/1e3;return t.vertex([g,c/1e3,v],[x*Math.sin(f),Math.cos(f),M*Math.sin(f)],g,v)});for(let p=0;p<o;p++){const u=(p+1)%o;r.length?(t.tri(r[p],d[p],d[u]),t.tri(r[p],d[u],r[u])):t.tri(n,d[p],d[u])}r=d}for(let l=0;l<o;l++)t.tri(s,r[(l+1)%o],r[l]);const a=kt({key:"elena-lawn-cover",surface:`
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
}`}),h=new xt(t.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function P2(e,t){const o=new O0;o.name="props";const n=[],s=[];for(const v of t.signs){const S=v.h??(v.text.length<=3?.18:.22),P=new Mn(v.w,S),A=Ma(S2(v.text,v.w,v.darkTiles),new Ye(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),k=new xt(P,A);k.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),k.lookAt(v.x+v.nx,v.y,v.z+v.nz),o.add(k)}const r=Ds([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Ds([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Ds([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=Ds([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Ds(c,32),f=i.getIndex().array,d=(c.length-1)*6,p=[],u=[];for(let v=0;v<f.length;v+=d){const S=v+d;p.push(...f.subarray(v,S-6)),u.push(...f.subarray(S-6,S))}i.setIndex(p.concat(u)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,u.length,1);const m=kt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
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
    }`}),x=(v,S,P,A,k="none",b=!1,E=0)=>{const I=E?new xt(i,[m,e.soil]):new xt(b?h:A?r:a,b?e.ceramicBlue:e.pot);E&&!A&&I.scale.set(.66,.64,.66),I.position.set(v,S+(E?.012*(A?1:.7):.03),P);const B=new xt(l,E?m:e.pot);B.position.set(v,S,P),B.scale.setScalar(A?1:.7),B.receiveShadow=!0,o.add(B),I.rotation.y=v*3.1,I.castShadow=!0,I.receiveShadow=!0,o.add(I);const Y=A?.5:b?.55:.31;n.push({x:v,y:S+Y+(E&&A?.47-E*.055:A?.45:.26),z:P,r:E&&A?.46:A?.48:.28,n:A?520:180,flower:k,hall:!!E}),s.push({x:v,z:P,r:A?.38:.25})};for(const v of[-1,1]){const[S,P]=$(Fe,8.25,v);x(S,Le,P,!0,"none",!1,v)}const M=new wt,g=new wt;for(const[v,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,A]=$(Fe,v,S),k=(b,E,I,B,Y,N,W)=>{const[he,we]=$(Fe,v+E,S+I);b.obox(he,we,Fe.ax,Fe.az,B,Y,Le+N,Le+W)};k(M,0,0,.677,.395,0,.255),k(g,0,0,.636,.357,.255,.292);for(const b of[-1,1])k(M,b*.33,0,.04,.42,.255,.314),k(M,0,b*.19,.62,.04,.255,.314);s.push({x:P,z:A,r:.25}),n.push({x:P,y:Le+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[E,I]=$(Fe,v+.24*b,S);n.push({x:E,y:Le+.81+b*.23+(S>0?.12:0),z:I,r:.34+.03*b,n:235,hall:!0})}}for(const v of[new xt(M.build(),e.painted),new xt(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",o.add(v);for(const[v,S,P]of[[1.78,-Yt+.35,!0],[1.68,Yt-.35,!0],[5.6,-Yt+.3,!1]]){const[A,k]=$(v0,v,S);x(A,Pt,k,P,"none",!P)}for(const v of[-1,1]){const[S,P]=$(i0,H0-1.72,v*.86);x(S,Pt,P,!1,"red")}for(const[v,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(v,0,S,!1,"red");{const v=new wt,[S,P]=$(v0,5.75,Yt-.28),A=v0.ax,k=v0.az;for(let E=-2;E<=2;E++)v.obox(S+v0.cx*E*.082,P+v0.cz*E*.082,A,k,1.5,.074,.42,.46);for(const E of[.55,.67,.79])v.obox(S+v0.cx*.17,P+v0.cz*.17,A,k,1.5,.045,E,E+.105);for(const E of[-.65,.65])v.obox(S+A*E,P+k*E,A,k,.06,.4,0,.42),v.obox(S+A*E+v0.cx*.17,P+k*E+v0.cz*.17,A,k,.05,.05,.42,.9);const b=new xt(v.build().translate(0,Pt,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,o.add(b),s.push({x:S+A*.5,z:P+k*.5,r:.35},{x:S-A*.5,z:P-k*.5,r:.35})}return o.add(k2()),{group:o,balls:n,obstacles:s}}const A2=`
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
}`,E2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function T2(e){const t=new O0;t.name="motes";const o=[];for(const s of e){const r=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let u=0;u<s.n;u++)a[u*4]=Math.random(),a[u*4+1]=Math.random(),a[u*4+2]=Math.random(),a[u*4+3]=Math.random();const h=new ro;h.setAttribute("position",new Cn(r,3)),h.setAttribute("aSeed",new Cn(a,4));const l=s.a1-s.a0,c=s.c1-s.c0,i=new xn({vertexShader:A2,fragmentShader:E2,uniforms:{uTime:ut.uTime,uSunColor:ut.uSunColor,tShadow:{value:null},uShadowMat:{value:new A0},uBoxMin:{value:new j(0,s.y0,0)},uBoxSize:{value:new j(l,s.y1-s.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:zr,depthWrite:!1,transparent:!0}),f=new Sr(h,i);f.frustumCulled=!1;const[d,p]=$(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new j(s.f.ax,0,s.f.az),new j(0,1,0),new j(s.f.cx,0,s.f.cz)),f.matrix.setPosition(d,0,p),f.renderOrder=20,t.add(f),o.push(i)}return{group:t,bind:(s,r)=>{const a=s.shadow.map;for(const h of o)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function q2(e,t,o){const n=new O0;n.name="world";const s=x2(),r=()=>new Promise(L=>setTimeout(L,0));t(.05,"Laying the terracotta");const a=nc(Sc(Pc)),h=new xt(Vc(F1),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const L=new ro,H=[[1,$0,-at,.12],[I0.level.rampLength,$0,.12,at],[$0,c0.a1,-c0.hw,c0.hw],[k0.a0,k0.a1+.3,-1.7,k0.hw]],oe=[],ae=[];for(const[vt,_t,Ut,n0]of H){const e0=oe.length/3;for(const[jt,$t]of[[vt,Ut],[_t,Ut],[_t,n0],[vt,n0]]){const[Jt,y0]=$(Fe,jt,$t);oe.push(Jt,Le,y0)}ae.push(e0,e0+2,e0+1,e0,e0+3,e0+2)}if(L.setAttribute("position",new a0(oe,3)),L.setAttribute("normal",new a0(oe.map((vt,_t)=>_t%3===1?1:0),3)),L.setAttribute("uv",new a0(new Array(oe.length/3*2).fill(0),2)),L.setIndex(ae),L.computeVertexNormals(),L.getAttribute("normal").getY(0)<0){for(let vt=0;vt<ae.length;vt+=3)[ae[vt+1],ae[vt+2]]=[ae[vt+2],ae[vt+1]];L.setIndex(ae),L.computeVertexNormals()}const Je=new xt(L,a);Je.receiveShadow=!0,n.add(Je)}await r();const l=new wt,c=(L,H,oe,ae,je,Je,vt=Je)=>{const _t=(Ut,n0,e0)=>{const[jt,$t]=$(L,Ut,n0);return[jt,e0,$t]};l.quad(_t(H,ae,Je),_t(H,je,Je),_t(oe,je,vt),_t(oe,ae,vt))},i=-1.075;c(mt,0,_0,i,.02,0,Pt);const[f,d]=$(mt,0,i),[p,u]=$(mt,_0,i),m=[-mt.cx,0,-mt.cz];l.tri(l.vertex([f,0,d],m,0,0),l.vertex([p,Pt,u],m,_0,Pt),l.vertex([p,0,u],m,_0,0)),L0.forEach((L,H)=>c(mt,L,L0[H+1]??_0,.02,.78,Pt*(H+1)/L0.length)),n.add(Xc(s,a)),n.add(Uc(s)),n.add(Nc(s,a)),n.add(Hc(s,o.foliageDensity)),c(mt,_0,v1,-1.12,1.12,Pt);const x=(L,H=!1)=>{const oe=vt=>ot(mt,...$(v0,vt,L))[1],ae=H?j0:(-1.12-oe(0))/(oe(1)-oe(0)),[je,Je]=$(v0,ae,L);return[je,Pt+(H?.001:0),Je]};l.quad(x(-Yt),x(Yt),x(Yt,!0),x(-Yt,!0)),c(K0,0,Rt.end,-.64,Rt.across[0],0,.5),Rt.risers.forEach((L,H)=>c(K0,L+Zo,Rt.risers[H+1]??Rt.end,Rt.across[0],Rt.across[1],.5*(H+1)/Rt.risers.length)),n.add(Zc(s));const M=to.find(L=>L.id==="miguel-inner");for(let L=1;L<M.pts.length;L++){const[H,oe]=M.pts[L-1],[ae,je]=M.pts[L],Je=Kt([H,oe],[ae-H,je-oe]);c(Je,-.07,Math.hypot(ae-H,je-oe)+.07,-1.15,1.15,Pt+5e-4*L)}const g=(L,H)=>{const[oe,ae]=$(i0,-.35,L);if(H)return[oe,Pt+.002,ae];const Je=(-1.5-ot(S0,oe,ae)[1])/(i0.ax*S0.cx+i0.az*S0.cz);return[oe+i0.ax*Je,Pt,ae+i0.az*Je]};l.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),A1.draw(l);const v=new xt(l.build(),a);v.receiveShadow=!0,v.name="cervantes-upper-lane",n.add(v),t(.2,"Raising the walls");const S=w2(s);S.signs.push(...Xr),n.add(S.group),n.add(Mc(s,o.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const P=M2(s);n.add(P.group);const A=P2(s,S);n.add(A.group),await r();const k=[...P.obstacles,...A.obstacles],b=(L,H)=>{if(Ic(L,H))return!1;const[oe,ae]=ot(Fe,L,H);if(oe>=c0.a1-.34&&oe<=k0.a1&&Math.abs(ae)<k0.hw)return!1;const je=oe>$0-.55?1.15:at;let Je=oe>=-1.38&&oe<c0.a1-.34&&Math.abs(ae)<je-.22;if(rn(oe,ae,.22)&&(Je=!0),oe>=0&&oe<c0.a1&&Math.abs(ae)<at&&!Je)return!1;for(const Ft of to){const Ve=Bo(Ft,L,H);Ve.d<=Ft.hw-.05&&Ve.s>=Ft.walk[0]&&Ve.s<=Ft.walk[1]&&(Je=!0)}if(!Je)for(const Ft of W0)U0(Ft,L,H,-.22)&&(Je=!0);!Je&&L>Mt.x0+.25&&L<Mt.x1&&H>Mt.z0+.25&&H<Mt.z1-.25&&(Je=!0),!Je&&L>-137.65&&L<-119.7&&H>85.8&&H<99.3&&(Je=nn(L,H)||L>-137.58+Math.max(0,H-89.43)*.45&&L<-121&&H>86.3&&H<98);const[vt,_t]=ot(Zs,L,H);vt>=-.56&&vt<Xo-.22&&Math.abs(_t)<.31&&(Je=!0);const[Ut,n0]=ot(K0,L,H);if(Ut>=0&&Ut<Rt.end&&(n0<-.6||n0>Rt.across[1])&&Math.abs(n0)<1.4||Ut>2.4&&Ut<3.7&&Math.abs(n0)>.61&&Math.abs(n0)<1.4||(Je=Fr(L,H)||ji(L,H)||Fn(L,H)||(Br(L,H)??Je),jr(L,H)||!Je&&!Rr(L,H))||H>89&&H<101&&L<-134&&L>-140&&(Po(L,H,un)||Tr(L,H,un)<.22))return!1;const[e0,jt]=ot(i0,L,H);if(e0>H0-1.39&&e0<H0-.78&&Math.abs(jt)>.8&&Math.abs(jt)<1.8||e0>-.78&&e0<.1&&Math.abs(jt)>.63&&Math.abs(jt)<1.9)return!1;const[$t,Jt]=ot(z0,L,H);if($t>-1&&$t<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[y0,g0]=ot(v0,L,H);if(Math.abs(y0-j0+.15)<.36&&Math.abs(g0)>.9&&Math.abs(g0)<Yt+.3||y0>eo-.48&&y0<eo+.15&&Math.abs(g0)>1.14&&Math.abs(g0)<1.94||Bi(L,H,.38)||$i(L,H,.38))return!1;for(const Ft of k)if(Math.hypot(L-Ft.x,H-Ft.z)<Ft.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const E=s2(s,S,o.foliageDensity,(L,H,oe)=>pn(L,H,oe),A.balls);n.add(E.group);const I=Ac(E.group,s,o.foliageDensity);for(const L of E.obstacles)k.push(L);await r();const B=[];for(const L of S.lanterns.filter(H=>H.hanging)){const H=new kr(16761993,1.3,6.5,2);H.position.set(L.x,L.y-.9,L.z),H.castShadow=!1,n.add(H),B.push(H)}const Y=[];{const[L,H]=$(Fe,$0/2,0);Y.push([L,H,Fe.ax,Fe.az,$0/2,at,Eo,2.4]);const[oe,ae]=$(v0,(j0+eo)/2,0),[je,Je]=$(i0,H0/2,0);Y.push([je,Je,i0.ax,i0.az,H0/2,1.27,ao,1.5]),Y.push([oe,ae,v0.ax,v0.az,(j0-eo)/2,Yt,ao,2.2])}ks("covered passages",Y.length,ut.uCoverA.value.length),Y.forEach((L,H)=>{ut.uCoverA.value[H].set(L[0],L[1],L[2],L[3]),ut.uCoverB.value[H].set(L[4],L[5],L[6],L[7])});const N=Y.map(L=>({cx:L[0],cz:L[1],ax:L[2],az:L[3],halfLen:L[4]+1.2,halfWidth:L[5]+.2,height:L[6]+.2,density:.2}));{const L=c0.a0,H=k0.a1,[oe,ae]=$(Fe,(L+H)/2,0);N.push({cx:oe,cz:ae,ax:Fe.ax,az:Fe.az,halfLen:(H-L)/2,halfWidth:c0.hw+.2,height:3.6,density:.18})}ks("shaft air boxes",N.length,h0.air);const W=(L,H)=>{for(const oe of Y){const ae=L-oe[0],je=H-oe[1],Je=ae*oe[2]+je*oe[3],vt=-ae*oe[3]+je*oe[2];if(Math.abs(Je)<oe[4]&&Math.abs(vt)<oe[5]+.1)return Math.min(1,(oe[4]-Math.abs(Je))/2)}return 0},he=(L,H)=>{for(const je of j1.mats){const Je=L-je.x,vt=H-je.z,_t=Math.cos(je.angle),Ut=Math.sin(je.angle);if(Math.abs(_t*Je+Ut*vt)<je.along&&Math.abs(-Ut*Je+_t*vt)<je.across)return"pebble"}const[oe,ae]=ot(Fe,L,H);if(rn(oe,ae)&&Math.abs(ae)>at)return"tile";if(oe>0&&oe<1.65&&ae>.12&&ae<at)return"rubber";for(const je of W0)if(U0(je,L,H)&&je.kind===2)return"glaze";if(Fn(L,H)&&g1(L,H)[0]>=.15)return"tile";if(nn(L,H)||H>85&&L>-139)return"deck";for(const je of to)if(Bo(je,L,H).d<je.hw&&je.kind===2)return"glaze";return"tile"},we=T2([{f:Fe,a0:.2,a1:$0,c0:-at+.05,c1:at-.05,y0:Le+.1,y1:Eo-.1,n:1400},{f:Fe,a0:$0,a1:k0.a1,c0:-1.7,c1:k0.hw,y0:Le+.1,y1:3.3,n:1600}]);n.add(we.group),e.add(n),t(1,"Ready");const me=[...E.emitters,{x:ln[0],z:ln[1],kind:"pool"},{x:cn[0],z:cn[1],kind:"pool"}];return{group:n,sections:I,mats:s,arch:S,walkable:b,groundY:q1,surfaceAt:he,coverAt:W,airs:N,lights:B,emitters:me,motes:we}}const D2=2.1,n1=3.8,I2=.75;class C2{constructor(t){ke(this,"x",0);ke(this,"z",0);ke(this,"yaw",0);ke(this,"pitch",0);ke(this,"eye",1.62);ke(this,"y",0);ke(this,"vx",0);ke(this,"vz",0);ke(this,"phase",0);ke(this,"crouchT",0);ke(this,"yawVel",0);ke(this,"dip",0);ke(this,"lastGround",0);ke(this,"onStep",null);ke(this,"speed",0);this.env=t}teleport(t,o,n,s,r){this.x=t,this.z=o,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,o),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,o,n){var A;this.yaw+=o.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-o.lookDY)),this.yawVel=this.yawVel*.85+o.lookDX/Math.max(t,.001)*.15;const s=o.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,t*8);const r=o.crouch?I2:o.run?n1:D2,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=a*o.move.y+l*o.move.x,f=h*o.move.y+c*o.move.x;const d=Math.hypot(i,f);d>1&&(i/=d,f/=d);const p=i*r,u=f*r,m=d>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*m),this.vz+=(u-this.vz)*Math.min(1,t*m);const x=this.x,M=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let k=0;k<g;k++){const b=this.vx*t/g,E=this.vz*t/g,I=this.x+b,B=this.z+E;this.env.walkable(I,B)?(this.x=I,this.z=B):this.env.walkable(I,this.z)?(this.x=I,this.vz*=.5):this.env.walkable(this.x,B)?(this.z=B,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-x,this.z-M);this.speed=t>0?v/t:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const P=this.phase;this.phase+=v*(o.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(t,o,n){const s=this.eye-(this.eye-1.05)*this.crouchT,r=o,a=Math.min(1,this.speed/n1),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(n*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);t.position.set(this.x+i*l,this.y+s+h+c-this.dip*r,this.z+f*l),t.rotation.order="YXZ";const d=Et.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;t.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,d)}}function r1(e,t,o=!1){const n=Math.floor(e.sampleRate*t),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let h=0,l=0,c=0;for(let i=0;i<n;i++){const f=Math.random()*2-1;o?(h=.99765*h+f*.099,l=.963*l+f*.2965,c=.57*c+f*1.0526,a[i]=(h+l+c+f*.1848)*.18):a[i]=f}}return s}function i1(e,t,o){const n=Math.floor(e.sampleRate*t),s=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);for(let h=0;h<n;h++){const l=h/e.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-l/t,3)*.5}for(const h of o){const l=Math.floor((h+r*.0031)*e.sampleRate);l<n&&(a[l]+=.6*(1-h/t))}}return s}class G2{constructor(t){ke(this,"ctx",null);ke(this,"master");ke(this,"dry");ke(this,"wetIn");ke(this,"wetOut");ke(this,"passageSend");ke(this,"courtSend");ke(this,"noise");ke(this,"pink");ke(this,"cicadas",[]);ke(this,"pools");ke(this,"poolGain");ke(this,"poolPanner");ke(this,"outside");ke(this,"nextSong",0);ke(this,"nextVoice",0);ke(this,"birds");ke(this,"whistle");ke(this,"enabled",!0);this.pools=t.filter(o=>o.kind==="pool"),this.birds=t.filter(o=>o.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t;this.ctx=o,o.resume(),this.noise=r1(o,3),this.pink=r1(o,6,!0);const n=o.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=o.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=o.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,o.currentTime,.18),this.master.connect(n).connect(s).connect(o.destination),this.dry=o.createGain(),this.dry.connect(this.master),this.outside=o.createGain(),this.outside.connect(this.dry),this.wetIn=o.createGain(),this.wetOut=o.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=o.createConvolver();r.buffer=i1(o,.75,[.009,.018,.027,.041,.055]);const a=o.createConvolver();a.buffer=i1(o,1.3,[.03,.07]),this.passageSend=o.createGain(),this.courtSend=o.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),o.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,o=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=o,n.loopStart=Math.random()*.5,n.start(0,Math.random()*t.duration),n}panner(t,o,n,s=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=r,a.positionX.value=t,a.positionY.value=o,a.positionZ.value=n,a}beds(){const t=this.ctx;{const s=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=t.createGain();a.gain.value=.016;const h=t.createOscillator();h.frequency.value=.07;const l=t.createGain();l.gain.value=.009,h.connect(l).connect(a.gain),h.start(),s.connect(r).connect(a).connect(this.outside)}for(const[s,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const l=t.createGain();l.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(l.gain);const f=t.createGain();f.gain.value=420,c.connect(f).connect(h.frequency),c.start(),this.loop(this.pink,a).connect(h).connect(l).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const o=this.birds,n=[];for(const s of o)n.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const r=this.loop(this.noise,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=t.createGain();h.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,l.connect(c).connect(h.gain),l.start();const i=t.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(a).connect(h).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const a=t.createOscillator();a.frequency.value=.6;const h=t.createGain();h.gain.value=300,a.connect(h).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,o){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const d=Math.hypot(t-f.x,o-f.z);return d>5&&d<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const l=.91+Math.random()*.18;let c=n.currentTime+.04;const i=(f,d,p,u,m)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const M=f*(.9+Math.random()*.2);x.frequency.setValueAtTime(d*l,c),x.frequency.exponentialRampToValueAtTime(p*l,c+M*.32),x.frequency.exponentialRampToValueAtTime(u*l,c+M*.86),x.frequency.exponentialRampToValueAtTime(u*l*.92,c+M);const g=n.createGain();g.gain.setValueAtTime(0,c);const v=m*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,c+.012),g.gain.exponentialRampToValueAtTime(v*.65,c+M*.62),g.gain.linearRampToValueAtTime(0,c+M),x.connect(g).connect(h),x.start(c),x.stop(c+M),c+=M+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const f=3+Math.floor(Math.random()*4);for(let d=0;d<f;d++){const p=3420-d*95;i(.062,p,p*1.15,p*.75,.012-d*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,o,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const h=s.createBiquadFilter(),l=s.createBiquadFilter(),c=s.createGain(),i=(n?.4:1)*(.5+Math.min(.5,o/5))*(.94+Math.random()*.12);let f=.06;switch(t){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,f=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,f=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,f=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,f=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,f=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+f),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),a.start(r,Math.random()*2,f+.02),t==="pebble")for(let d=1;d<3;d++){const p=s.createBufferSource();p.buffer=this.noise;const u=s.createGain();u.gain.setValueAtTime(0,r+d*.025),u.gain.linearRampToValueAtTime(.12*i,r+d*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+d*.025+.04),p.connect(h),p.connect(u).connect(this.dry),p.start(r+d*.025,Math.random()*2,.05)}}update(t,o,n,s,r,a){if(!this.ctx)return;const h=this.ctx,l=h.listener,c=h.currentTime;l.positionX&&(l.positionX.setTargetAtTime(t,c,.05),l.positionY.setTargetAtTime(o,c,.05),l.positionZ.setTargetAtTime(n,c,.05),l.forwardX.setTargetAtTime(Math.sin(s),c,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),c,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((d,p)=>{const u=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));d.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),c,.5)});let i=1/0,f;for(const d of this.pools){const p=Math.hypot(t-d.x,n-d.z);p<i&&(i=p,f=d)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,n)}}const H1=Kt([-100.46,74.56],[45.08,-26.42]),_2=(e,t)=>$(H1,e,t),K2=(e,t)=>ot(H1,e,t),R2={x0:-125,x1:-46,z0:38,z1:154};function ds(e,t,o,n,s,r,a){const[h,l]=_2(n,s);return{id:e,label:t,photo:"IMG_"+o,x:h,z:l,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ia=[ds("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ds("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ds("E2B","Eva · bench",2727,38.4,0,235,-20),ds("E2C","Teodoro · inland",2493,0,40,329.6,-15),ds("E2D","Eva · paving",2732,18.8,0,218,-45),ds("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ca,c1]=Q1.find(e=>e.id==="jorge").points,W2=Kt([ca[0],ca[1]],[c1[0]-ca[0],c1[1]-ca[1]]),j2=(e,t)=>$(W2,e,t),L2={x0:-140,x1:-15,z0:100,z1:198};function us(e,t,o,n,s,r,a,h){const[l,c]=j2(n,s);return{id:e,label:t,photo:"IMG_"+o,x:l,z:c,yaw:r,pitch:a,fov:62,note:h}}const la=[us("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),us("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),us("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),us("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),us("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),us("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],F2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),N2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],V2={x0:-130,x1:49,z0:90,z1:245},ha=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...N2,...F2],Ot=e=>document.getElementById(e);function Is(e,t){Ot("loader-bar").style.width=Math.round(e*100)+"%",Ot("loader-text").textContent=t}function vn(e){const t=Ot("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ot("loader").hidden=!0}const U2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function $2(e,t){if(U0(W0[1],e,t)||U0(W0[2],e,t))return"Calle Elena · covered walkway";if(U0(W0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>Mt.x0&&e<Mt.x1&&t>Mt.z0&&t<Mt.z1)return"North pool";let o="",n=9;for(const s of to){const r=Bo(s,e,t).d;r<n&&(n=r,o=s.name)}return o}async function B2(){var Ie;const e=ai(),t=ha.find(F=>{var O;return F.id===((O=e.cam)==null?void 0:O.toUpperCase())}),o=ia.find(F=>{var O;return F.id===((O=e.cam)==null?void 0:O.toUpperCase())}),n=la.find(F=>{var O;return F.id===((O=e.cam)==null?void 0:O.toUpperCase())}),s=o?ia[0]:n?la[0]:t?ha[0]:an[0];!o&&!t&&!n&&Ec();{const F=new URLSearchParams(location.search);F.get("el")&&(xs.el=Number(F.get("el"))),F.get("az")&&(xs.az=Number(F.get("az")))}Ts&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Ot("view"),a=new e1(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Ts&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=e1.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let h;try{h=new ki(r,()=>a.value)}catch(F){vn("WebGL 2 is required. "+F.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){vn("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const l=h.renderer,c=new wn,i=new Pr(62,16/9,.05,400);c.add(i),Is(.05,"Lighting the sky");const f=new Ii(l);c.add(f.dome);const d=new Ar(16777215,1);d.castShadow=!0,c.add(d,d.target),h.sun=d;const p=new Er(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let u=s.shafts??1;h.viewEV=s.ev??0;let m=Vn(a.value.time);const x=()=>{m=Vn(a.value.time),d.color.copy(m.colour),d.intensity=ut.uSunIntensity.value,h.sunColor.copy(m.colour).multiplyScalar(ut.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*u,h.flare=a.value.time==="midday"?.5:1,Tc(d,m.dir,as[a.value.quality].shadowSize,o?R2:n?L2:t&&V2),l.shadowMap.needsUpdate=!0,f.refreshEnvironment(c);const F=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),O=ut.uSunIntensity.value*Math.pow(F,.6)*.42*(1+.9*ut.uSkyWarm.value);ut.uGroundBounce.value.setRGB(m.colour.r*.4*O,m.colour.g*.26*O,m.colour.b*.17*O)},M=as[a.value.quality];h.setQuality(M);const g=()=>Math.min(window.devicePixelRatio||1,2),v=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[F,O]=v();h.fit(F,O,e.w?1:g()),i.aspect=F/O,i.fov=F<O?78:62,i.updateProjectionMatrix()};S(),x(),Is(.15,o?"Building Eva and Teodoro":n?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await U2();const P=o||n||t?null:qc().catch(F=>(console.warn("Miguel banana unavailable",F),null)),A=o?(await Ga(async()=>{const{buildEva:F}=await import("./index-CqUl0XeT.js");return{buildEva:F}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):n?(await Ga(async()=>{const{buildJorge:F}=await import("./index-BZhNRlYJ.js");return{buildJorge:F}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await Ga(async()=>{const{buildCoast:F}=await import("./index-rTr7OZak.js");return{buildCoast:F}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await q2(c,(F,O)=>Is(.15+.7*F,O),M),k=await P;k&&((Ie=A.group.getObjectByName("W1"))==null||Ie.add(k)),h.setAirBoxes(A.airs),l.shadowMap.needsUpdate=!0;const b=new C2({walkable:A.walkable,groundY:A.groundY});function E(F=!1){var O;(O=A.sections)!=null&&O.update(b.x,b.z,F)&&(l.shadowMap.needsUpdate=!0)}const I=new G2(A.emitters);I.setEnabled(a.value.sound);const B=o??n??t??si(e.cam),Y=(F,O=!0)=>{b.teleport(F.x,F.z,F.yaw,F.pitch,F.y),E(!0);const ve=F.time??"golden";O&&(h.viewEV=F.ev??0);const De=F.sunEl??NaN,pe=F.sunAz??NaN,Ge=O?F.warm??0:ut.uSkyWarm.value,tt=!(Object.is(No.el,De)&&Object.is(No.az,pe))||Ge!==ut.uSkyWarm.value;if(ut.uSkyWarm.value=Ge,O&&(u=F.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*u,No.el=De,No.az=pe),O&&(!e.time&&a.value.time!==ve||tt)){e.time||(a.value.time=ve),x();const dt=document.getElementById("s-time");dt&&(dt.value=ve)}if(h.glareWorld=null,h.glareAmt=0,O&&F.glare){b.apply(i,0,0),i.updateMatrixWorld();const lt=new j(F.glare[0]*2-1,F.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(lt,11),h.glareAmt=F.glare[2]}const ft=Ot("compare");ft.src="photos-ref/"+F.photo+".jpg"};Y(B??s,!!B),b.apply(i,0,0),Is(.92,"Compiling shaders"),await l.compileAsync(c,i),Is(1,"Ready"),Ot("loader").hidden=!0;let N=e.autostart||!e.hud?"play":"title",he=!!B&&(!e.hud||e.autostart)&&!e.hud;const we=new Set,me={move:new b0,run:!1,crouch:!1,lookDX:0,lookDY:0};let L=!1,H=!1;const oe={id:-1,x:0,y:0,cx:0,cy:0},ae={id:-1,x:0,y:0};let je=!1,Je=0,vt=0;const _t=.0022,Ut=Ot("hud"),n0=Ot("panel"),e0=Ot("title"),jt=F=>{const O=Ot("toast");O.textContent=F,O.classList.add("show"),clearTimeout(jt.h),jt.h=window.setTimeout(()=>O.classList.remove("show"),1800)},$t=F=>{N=F,e0.hidden=F!=="title",Ut.hidden=F==="title"||!e.hud,n0.hidden=F!=="pause",F!=="play"&&document.pointerLockElement&&document.exitPointerLock()};$t(N);const Jt=()=>{N==="play"&&a.value.sound&&I.start()};window.addEventListener("click",Jt),window.addEventListener("pointerdown",Jt),window.addEventListener("touchend",Jt,{passive:!0});const y0=()=>{if(!(Ts||!e.hud))try{const F=r.requestPointerLock();F&&typeof F.catch=="function"&&F.catch(()=>{})}catch{}};Ot("explore").addEventListener("click",()=>{he=!1,$t("play"),y0()});const g0=()=>$t("pause");Ot("title-gear").addEventListener("click",g0),Ot("btn-pause").addEventListener("click",g0),Ot("panel-close").addEventListener("click",()=>$t(e0.hidden||N!=="title"?"play":"title")),Ot("btn-resume").addEventListener("click",()=>{$t("play"),y0()}),Ot("btn-restart").addEventListener("click",()=>{Y(s),$t("play"),y0(),jt(o?"Back at the Eva lawn":n?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!Ts&&$t("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&y0()}),window.addEventListener("keydown",F=>{var O,ve;F.repeat||Jt(),we.add(F.code),F.code==="Escape"&&(N==="pause"?($t("play"),y0()):N==="play"&&$t("pause")),N==="play"&&(F.code==="KeyF"&&!F.shiftKey&&(a.set("flashlight",!a.value.flashlight),jt(a.value.flashlight?"Torch on":"Torch off")),F.code==="KeyF"&&F.shiftKey&&((ve=(O=document.documentElement).requestFullscreen)==null||ve.call(O)),F.code==="KeyG"&&(a.set("bounce",!a.value.bounce),jt(a.value.bounce?"Bounced light on":"Bounced light off")),F.code==="KeyC"&&(L=!L),F.code==="KeyP"&&R())}),window.addEventListener("keyup",F=>we.delete(F.code)),window.addEventListener("blur",()=>we.clear()),document.addEventListener("mousemove",F=>{N==="play"&&(document.pointerLockElement===r?(me.lookDX+=F.movementX*_t,me.lookDY+=F.movementY*_t):je&&(me.lookDX+=(F.clientX-Je)*_t*1.4,me.lookDY+=(F.clientY-vt)*_t*1.4,Je=F.clientX,vt=F.clientY))}),r.addEventListener("mousedown",F=>{je=!0,Je=F.clientX,vt=F.clientY}),window.addEventListener("mouseup",()=>je=!1);const Ft=Ot("stick"),Ve=Ft.querySelector("i");Ft.addEventListener("touchstart",F=>{const O=F.changedTouches[0],ve=Ft.getBoundingClientRect();oe.id=O.identifier,oe.cx=ve.left+ve.width/2,oe.cy=ve.top+ve.height/2,oe.x=(O.clientX-oe.cx)/(ve.width/2),oe.y=(O.clientY-oe.cy)/(ve.height/2),F.preventDefault()},{passive:!1});const Dt=F=>{for(const O of Array.from(F.changedTouches))if(O.identifier===oe.id){const ve=Ft.getBoundingClientRect();let De=(O.clientX-oe.cx)/(ve.width/2),pe=(O.clientY-oe.cy)/(ve.height/2);const Ge=Math.hypot(De,pe);Ge>1&&(De/=Ge,pe/=Ge),oe.x=De,oe.y=pe,Ve.style.transform="translate("+De*34+"px,"+pe*34+"px)"}else O.identifier===ae.id&&(me.lookDX+=(O.clientX-ae.x)*.0048,me.lookDY+=(O.clientY-ae.y)*.0048,ae.x=O.clientX,ae.y=O.clientY);F.preventDefault()},Wt=F=>{for(const O of Array.from(F.changedTouches))O.identifier===oe.id&&(oe.id=-1,oe.x=oe.y=0,Ve.style.transform=""),O.identifier===ae.id&&(ae.id=-1)};r.addEventListener("touchstart",F=>{if(N!=="play")return;const O=F.changedTouches[0];ae.id<0&&(ae.id=O.identifier,ae.x=O.clientX,ae.y=O.clientY),F.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Dt,{passive:!1}),window.addEventListener("touchend",Wt),window.addEventListener("touchcancel",Wt),Ot("btn-crouch").addEventListener("click",()=>L=!L),Ot("btn-run").addEventListener("click",()=>{H=!H,Ot("btn-run").classList.toggle("on",H)}),Ot("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const P0=[["exposure",F=>(F>=0?"+":"")+F.toFixed(1)+" EV"],["bodycam",F=>Math.round(F*100)+"%"],["motion",F=>Math.round(F*100)+"%"],["sharpness",F=>Math.round(F*100)+"%"]];for(const[F,O]of P0){const ve=Ot("s-"+F),De=Ot("o-"+F);ve.value=String(a.value[F]),De.textContent=O(Number(ve.value)),ve.addEventListener("input",()=>{a.set(F,Number(ve.value)),De.textContent=O(Number(ve.value))})}const pt=Ot("s-quality"),Xt=()=>pt.querySelectorAll("button").forEach(F=>F.classList.toggle("on",F.dataset.q===a.value.quality));Xt(),pt.querySelectorAll("button").forEach(F=>F.addEventListener("click",()=>{const O=F.dataset.q;a.set("quality",O),h.setQuality(as[O]),S(),x(),Xt(),jt(as[O].label)}));const p0=Ot("s-time");p0.value=a.value.time,p0.addEventListener("change",()=>{a.set("time",p0.value),x()});const f0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[F,O]of f0){const ve=Ot(F);ve.checked=!!a.value[O],ve.addEventListener("change",()=>a.set(O,ve.checked))}a.on((F,O)=>{for(const[ve,De]of f0)De===O&&(Ot(ve).checked=!!F[De]);O==="sound"&&(I.setEnabled(F.sound),F.sound&&I.start())});const Tt=Ot("photo-views");for(const F of[...an,...ha,...la,...ia]){const O=document.createElement("button");O.innerHTML="<b>"+F.id+"</b>"+F.label,O.title=F.note+" ("+F.photo+")",O.addEventListener("click",()=>{if(ia.includes(F)!==!!o||ha.includes(F)!==!!t||la.includes(F)!==!!n){const ve=new URL(location.href);ve.searchParams.set("cam",F.id),location.assign(ve);return}Y(F),$t("play"),y0()}),Tt.appendChild(O)}const Ct=Ot("t-compare");Ct.addEventListener("change",()=>Ot("compare").hidden=!Ct.checked);const R=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const F=r.toDataURL("image/jpeg",.92),O=document.createElement("a"),ve=new Date,De=pe=>String(pe).padStart(2,"0");O.download="villacana-"+ve.getFullYear()+"-"+De(ve.getMonth()+1)+"-"+De(ve.getDate())+"T"+De(ve.getHours())+"-"+De(ve.getMinutes())+"-"+De(ve.getSeconds())+".jpg",O.href=F,O.click(),jt("Still saved")};Ot("btn-save").addEventListener("click",R),window.addEventListener("resize",S);let X=performance.now(),se=0,fe=0,ye=0,de=0,ge="",Me=0;const ze={camera:i,pipeline:h,scene:c,store:a,world:A,player:b,frames:0,fps:0,openPanel:g0,goHero:Y};window.__pilot=ze;const Ae=F=>{const O=Math.min(.1,(F-X)/1e3);X=F;const ve=F/1e3;ut.uTime.value=ve;const De=a.value;if(ut.uBounce.value+=((De.bounce?1:0)-ut.uBounce.value)*Math.min(1,O*6),p.intensity=De.flashlight?14:0,N==="play"&&!he){const pe=Ge=>we.has(Ge)?1:0;me.move.set(pe("KeyD")-pe("KeyA")+oe.x,pe("KeyW")+pe("ArrowUp")-pe("KeyS")-pe("ArrowDown")-oe.y),me.lookDX+=(pe("ArrowRight")-pe("ArrowLeft"))*O*1.8,me.run=we.has("ShiftLeft")||we.has("ShiftRight")||H||Math.hypot(oe.x,oe.y)>.95,me.crouch=L,b.update(O,me,De.motion)}else N==="title"&&(me.lookDX=Math.sin(ve*.15)*6e-4,me.lookDY=0,me.move.set(0,0),b.update(O,me,De.motion));if(me.lookDX=0,me.lookDY=0,b.apply(i,he?0:De.motion,ve),E(),f.follow(i),I.update(i.position.x,i.position.y,i.position.z,b.yaw,A.coverAt(b.x,b.z),ve),N==="play"&&e.hud){const pe=o?"Eva · Teodoro · provisional":n?"Jorge · provisional":t?"Paseo · provisional":$2(b.x,b.z);pe!==ge&&(ge=pe,Me=ve,Ot("place").textContent=pe),Ot("place").style.opacity=ve-Me<3.5?"1":"0"}A.motes.group.visible=De.shafts,A.motes.bind(d,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:ve,dt:O}),se++,de++,ye+=O,ye>1&&(fe=de/ye,de=0,ye=0),ze.frames=se,ze.fps=Math.round(fe),requestAnimationFrame(Ae)};b.onStep=F=>I.step(A.surfaceAt(b.x,b.z),F,me.crouch),requestAnimationFrame(Ae)}B2().catch(e=>vn(String(e&&e.message?e.message:e)));export{wt as M,H1 as a,T2 as b,W2 as c,j2 as d,M1 as e,y2 as f,x2 as g,Po as h,Tr as i,K2 as l,We as m,Pn as p,o0 as r,ot as t,T0 as x};
