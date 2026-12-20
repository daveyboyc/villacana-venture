const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DFjYBs3s.js","./asset-BFaWC1Gu.js","./RoundedBoxGeometry-fJy0-yap.js","./skeleton-DFbt8Vyp.js","./materials-gZUSZFDr.js","./materials-4JVLdXni.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BUvK0LCo.js","./junction_lawns-CobQDYWF.js","./index-UREGvDJN.js","./jorge-lane-CjqngPHA.js","./pool-levels-B26Dzl3m.js","./index-D23g4qHT.js","./smooth-path-CgIt6PFx.js","./paseo-details-rsdk2Z-k.js","./catalog-DwJFq4o7.js"])))=>i.map(i=>d[i]);
var pr=Object.defineProperty;var mr=(e,o,s)=>o in e?pr(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Ae=(e,o,s)=>mr(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as T1,a as t0,g as Ls,l as vr,c as fs,m as Gs,d as qo,e as Za,n as O0,w as J0,f as Ks,h as y0,G as gr,i as ya,j as hn,k as No,o as Ka,s as wr,_ as oa}from"./middle_pool-BUvK0LCo.js";import{V as no,C as et,b as R,D as xr,R as La,H as Hn,B as Ao,F as k0,O as br,S as Fa,M as qt,c as Na,W as E1,L as fn,d as W0,e as j0,U as Ma,A as yr,f as Mr,g as zr,N as Sr,h as kr,P as Pr,i as Ar,j as Tr,I as zo,k as Er,l as Dr,m as Ir,n as qr,o as On,p as D1,q as I1,r as Gr,s as Cr,t as To,G as go,u as Yn,v as Ja,a as _r,w as Hs,x as Va,Q as as,y as Rt,z as ss,E as jr,J as Wr,K as Rr,T as Ua,X as co,Y as gs,Z as q1,_ as Lr,$ as za,a0 as In,a1 as ko,a2 as Mo,a3 as Fr,a4 as Nr,a5 as dn,a6 as rs,a7 as G1,a8 as Vr,a9 as Ur,aa as $r,ab as Br,ac as Hr,ad as Or,ae as Yr}from"./asset-BFaWC1Gu.js";import{c as V0,a as Xn,d as Qa,b as sa,e as $o,l as e1,f as qn}from"./junction_lawns-CobQDYWF.js";function Gn(e){let o=0;for(let s=0;s<e.length;s++){const a=e[s],t=e[(s+1)%e.length];o+=a[0]*t[1]-t[0]*a[1]}return o/2}function Bo(e,o,s){let a=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const n=s[t][0],h=s[t][1],f=s[r][0],c=s[r][1];h>o!=c>o&&e<(f-n)*(o-h)/(c-h)+n&&(a=!a)}return a}function C1(e,o,s,a,t,r){const n=t-s,h=r-a,f=n*n+h*h;let c=f>0?((e-s)*n+(o-a)*h)/f:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(s+c*n),o-(a+c*h))}function Xr(e,o,s){let a=1/0;for(let t=0;t+1<s.length;t++)a=Math.min(a,C1(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return a}function Zr(e){let o=1/0,s=1/0,a=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),a=Math.max(a,r[0]),t=Math.max(t,r[1]);return[o,s,a,t]}function f0(e,o){const s=Math.hypot(o[0],o[1]),a=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:a,az:t,cx:-t,cz:a}}function rt(e,o,s){const a=o-e.ox,t=s-e.oz;return[a*e.ax+t*e.az,a*e.cx+t*e.cz]}function B(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const pn=(e,o,s)=>Math.max(o,Math.min(s,e)),ho={axis:T1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},r0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:t0.end,stoneFrom:t0.across[0]}},t1={along:8*r0.ramp.pitch-r0.gate,across:2*r0.ramp.pitch-(r0.ramp.crossPhase+1.5*r0.ramp.pitch)},Ce=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:o1,apron:na,lane:aa}=ho,_1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${o1.along.map(Ce)}));
  vec2 d = p - vec2(${o1.origin.map(Ce)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ce(ho.crossing)};
  pitch = apron ? ${Ce(na.pitch)} : ${Ce(aa.pitch)};
  edge = (apron ? ${Ce(na.edge)} : ${Ce(aa.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ce(ho.slot)} : ${Ce(ho.crossing)}),
              w.y + (apron ? ${Ce(na.crossPhase)} : ${Ce(aa.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ce(ho.slot)}) < ${Ce(ho.slotHalfBand)}
      || abs(w.x-${Ce(ho.crossing)}) < ${Ce(ho.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:s1,ramp:Kr,porch:n1}=r0,Jr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ce(s1.phase)},0.);
  vec2 landing = (p + vec2(${Ce(t1.along)},${Ce(t1.across)}))
                  * (${Ce(s1.pitch)}/${Ce(Kr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ce(n1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ce(n1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Qr=`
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
`,bs=f0(ho.axis.origin,ho.axis.along),jo=(e,o)=>rt(bs,e,o),ao=(e,o)=>B(bs,e,o),j1=30,ei=f0(V0.foot,[V0.toward[0]-V0.foot[0],V0.toward[1]-V0.foot[1]]),$a=e=>B(ei,j1,-e),Zn=jo(...$a(0))[0],Fs=[[2,.85],[6.4,.95],[ho.slot,.57],[ho.crossing,.57],[Zn,.6]];function Cs(e){for(let o=1;o<Fs.length;o++){const[s,a]=Fs[o-1],[t,r]=Fs[o];if(e<=t)return a+(r-a)*Math.max(0,(e-s)/(t-s))}return .6}function ti(e,o){const[s,a]=jo(e,o);return s>=2&&s<Zn&&Math.abs(a)<1.15?Cs(s):void 0}function oi(e,o){const[s,a]=jo(e,o);return s>=2.2&&s<Zn+.35&&Math.abs(a)<(s<=11.45?.78:.69)}function Sa(e,o){const[s,a]=jo(e,o);return s<25.6&&Math.abs(a)<2.3}function si(e,o){const[s,a]=jo(e,o);return s>14&&s<25.7&&a>0&&a<2.25}function ni(e,o){const[s,a]=jo(e,o);return a>0&&a<1.25&&(Math.abs(s-17.48)<.93&&a>.67||Math.abs(s-22.83)<.86&&a>.54)}function uo(e){const o=e.map(s=>s.length);return()=>e.forEach((s,a)=>{s.length=o[a]})}const is={x:-170.47,z:63.99,turn:-45,soil:.6},an=93.6,Js=an-Xn.end,Qt=-.27,Qs=-Xn.across[0],ws=Xn.risers.map(e=>an-e),_s=71.7,Kn=123;function Is(e,o){return o<Qs?Qt*ws.filter(s=>e>s).length/ws.length:Qt*pn((e-Js)/Xn.end,0,1)}function ai(e,o){const[s,a]=jo(e,o);if(s>=_s&&s<=Kn&&Math.abs(a)<=.95)return Is(s,a);if(s>=94.6&&s<=96.6&&a>=-2&&a<-.95)return Qt}function ri(e,o){const[s,a]=jo(e,o);return s>=64&&s<Kn-.35&&Math.abs(a)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&a>-1.76&&a<0}function ra(e,o){const[s,a]=ao(e,o);return{x:s,z:a}}const ii=[[26,-.45,1.5],[29.7,-.45,1.5]],es=f0(Ls.center,Ls.forward),Ho=(e,o)=>B(es,e,o),W1=(e,o)=>rt(es,e,o),{beds:ci,openings:li,doorway:ia,paving:ka}=vr,Pa=[...ka.sections,...ii],Ns=Pa.slice(1).flatMap(([e,o,s],a)=>{const[t,r,n]=Pa[a];return t<e?[{a:t,b:e,l:r,r:o,t:n,s}]:[]});function a1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,a]=W1(e,o),t=.23;if(s<-7.6||s>Pa.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(a)<Ls.opening/2-t;const r=Ns.find(h=>s<=h.b),n=(s-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+t&&a<r.t+(r.s-r.t)*n-t}const R1=li.map(e=>{const[o,s]=e.facade,a=s[0]-o[0],t=s[1]-o[1],r=f0(o,[a,t]);return{...e,frame:r,mid:Math.hypot(a,t)*e.at}}),F0=f0([...r0.origin],[...r0.along]),_0=r0.end,en=[0,10,18,20.78,22.212226,23.61,29.5,_0],po=e=>-.88552083*Math.max(0,(e-29.5)/(_0-29.5)),Lo=(e,o=0)=>B(F0,e,o+po(e)),ca=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(r0.gate-r0.ramp.end)/13.2];function w0(e){const o=Math.max(1,en.findIndex(s=>s>=e));return ca[o-1]+(ca[o]-ca[o-1])*(e-en[o-1])/(en[o]-en[o-1])}function Jn(e,o){const[s,a]=rt(F0,e,o);return[s,a-po(s)]}function hi(e,o){const[s,a]=Jn(e,o);if(Math.abs(s-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(s>=-1e-7&&s<=_0&&Math.abs(a)<=1)return w0(s)}function fi(e,o){const[s,a]=Jn(e,o);if(!(s<-.5||s>_0||Math.abs(a)>1.5))return Math.abs(s-22.212226)<.77&&a<-.74?!0:s>=-1e-7&&Math.abs(a)<(s>_0-.45?.61:.77)}const di=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,a])=>[[e,s],[o,s],[o,a],[e,a]].map(([t,r])=>B(F0,t,r)));function ui(e,o){const[s,a]=rt(F0,e,o);return s>11&&s<34.6&&a>-4.2&&a<5.4}const pi=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,a,t])=>{const[r,n]=Lo(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:n,yaw:Number(s),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),mi=[{s:11.45,c:-2.34,y:2.29,nx:-F0.ax,nz:-F0.az},{s:26.68,c:1.04,y:2.03,nx:-F0.cx,nz:-F0.cz}].map(({s:e,c:o,y:s,nx:a,nz:t})=>{const[r,n]=B(F0,e,o);return{x:r,y:s,z:n,nx:a,nz:t,w:.69,text:"CALLE EVA"}}),tn={x0:-186,x1:-117,z0:10,z1:126},vi={x0:-250,x1:-100,z0:-20,z1:140},gi=36.4552,wi=-5.05,[xi,bi]=Ho(-1.45,0),[yi,Mi]=Ho(12,.14),Aa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...pi,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ra(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ra(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ra(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:xi,z:bi,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:yi,z:Mi,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function zi(e){if(!e)return null;const o=e.toUpperCase();return Aa.find(s=>s.id===o)??null}const ys={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},gn={grain:.019,halo:.032,fringe:0,distort:.103},r1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Si(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),a=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in ys?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Os=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function wn(){const e=new xr(new Uint16Array(4),1,1,1);return e.format=La,e.type=Hn,e.needsUpdate=!0,e}const zt={uTime:{value:0},uSunDir:{value:new R(0,1,0)},uSunColor:{value:new et(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new et(.8,.6,.4)},uSkyZenith:{value:new et(.1,.2,.4)},uSkyMid:{value:new et(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new et(1,.5,.2)},uSkyGround:{value:new et(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:wn()},uProbeB:{value:wn()},uProbeC:{value:wn()},uProbeD:{value:wn()},uProbeOrigin:{value:new R(0,0,0)},uProbeSize:{value:new R(1,1,1)},uProbeOn:{value:0},uPcss:{value:new no(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new no(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new no(0,0,-100,1))},uGroundBounce:{value:new et(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new no(0,0,0,0))},uSkyWarm:{value:0}},Ba=new Ao;Ba.setAttribute("position",new k0([-1,-1,0,3,-1,0,-1,3,0],3));Ba.setAttribute("uv",new k0([0,0,2,0,0,2],2));const ki="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",mn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Pi=new br(-1,1,1,-1,0,1),L1=new Fa,Ha=new qt(Ba,void 0);Ha.frustumCulled=!1;L1.add(Ha);function Go(e,o,s={}){return new Na({vertexShader:ki,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Co(e,o,s){Ha.material=o,e.setRenderTarget(s),e.render(L1,Pi)}function Fo(e,o,s={}){return new E1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Hn,format:La,minFilter:fn,magFilter:fn,depthBuffer:!1,generateMipmaps:!1,...s})}const Ai=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${mn}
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
}`,Ti=`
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
}`;class Ei{constructor(o,s){Ae(this,"rt");Ae(this,"tmp");Ae(this,"gtao");Ae(this,"blur");Ae(this,"frame",0);this.rt=Fo(o,s,{type:Ma}),this.tmp=Fo(o,s,{type:Ma}),this.gtao=Go(Ai,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new j0},uProj:{value:new j0},uRes:{value:new W0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Go(Ti,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new W0(1/o,1/s)},uProjInv:{value:new j0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,a,t){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Co(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(s.projectionMatrixInverse),Co(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Di=`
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
}`,Ii=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class qi{constructor(o,s){Ae(this,"down",[]);Ae(this,"up",[]);Ae(this,"downMat");Ae(this,"upMat");Ae(this,"levels",5);this.downMat=Go(Di,{tSrc:{value:null},uTexel:{value:new W0},uClamp:{value:40}}),this.upMat=Go(Ii,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new W0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const t=Math.pow(2,a+1);this.down.push(Fo(o/t,s/t)),this.up.push(Fo(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,a,t){let r=s,n=a,h=t;for(let l=0;l<this.levels;l++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/h),Co(o,this.downMat,this.down[l]),r=this.down[l].texture,n=this.down[l].width,h=this.down[l].height;let f=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let l=this.levels-1;l>=0;l--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[l].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=l===this.levels-1?0:.85,Co(o,this.upMat,this.up[l]),f=this.up[l].texture,c=this.up[l].width,i=this.up[l].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Gi=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${mn}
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
}`,Ci=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${mn}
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
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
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
}`,_i=`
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
}`;class ji{constructor(o,s){Ae(this,"merged");Ae(this,"ldr");Ae(this,"fxaa");Ae(this,"merge");Ae(this,"comp");this.merged=Fo(o,s,{generateMipmaps:!0,minFilter:Mr}),this.ldr=Fo(o,s,{type:Ma}),this.fxaa=Go(_i,{tSrc:{value:null},uRes:{value:new W0(o,s)}}),this.merge=Go(Gi,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new j0},uShaftRes:{value:new W0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new no(0,0,0,0)},uGRes:{value:new W0(o,s)}}),this.comp=Go(Ci,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new W0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:gn.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:gn.halo},uFringe:{value:gn.fringe},uDistort:{value:gn.distort},uAutoExp:{value:1},uSunUV:{value:new R},uSunCol:{value:new et},uFlare:{value:1},uGlare:{value:new R},uWarm:zt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,a,t){this.merge.uniforms.uHazeCol.value.set(o,s,a,t)}mergeInputs(o,s,a,t,r,n,h,f,c,i=!1){const l=this.merge.uniforms;l.tDepth.value=h??null,l.uLocalDaylight.value=!!(i&&h&&(f!=null&&f.isPerspectiveCamera)&&!(f instanceof yr)&&!o.xr.isPresenting),f&&l.uLocalDaylight.value&&l.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(f.matrixWorld).multiply(f.projectionMatrixInverse),f&&(l.uNear.value=f.near,l.uFar.value=f.far),c&&l.uShaftRes.value.copy(c),l.tColor.value=s,l.tG.value=a,l.tAO.value=t,l.tShaft.value=r,l.tSSR.value=n,l.uAO.value=t?1:0,l.uShaft.value=r?1:0,l.uSSR.value=n?1:0,Co(o,this.merge,this.merged)}finish(o,s,a,t,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=s,n.tBloom.value=a,n.tExp.value=t,n.tG.value=r.gbuf,n.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,Co(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Co(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Wi=`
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
}`;class Ri{constructor(){Ae(this,"a",Fo(1,1));Ae(this,"b",Fo(1,1));Ae(this,"mat");Ae(this,"first",1);this.mat=Go(Wi,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new W0(1,1)}})}get texture(){return this.a.texture}render(o,s,a,t,r,n){const h=this.mat.uniforms;h.tColor.value=s,h.tG.value=n,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(a,t),this.first=0,Co(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const I0={segments:24,rectangles:8,mats:4,air:4};function Vs(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function Ps(e){return{value:Array.from({length:e},()=>new no(0,0,0,0))}}function xn(e,o){const s=new Map;for(const a of e){if(!a.id||s.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);s.set(a.id,a)}return s}function Li(e){const o=xn(e,"section"),s=new Map;let a=0,t=0,r=0;for(const M of o.values()){s.set(M.id,xn(M.lanes,M.id+" lane")),xn(M.rectangles,M.id+" rectangle"),xn(M.mats,M.id+" mat");for(const w of M.lanes){if(w.pts.length<2)throw Error(`Empty lane ${M.id}/${w.id}`);a+=w.pts.length-1}t+=M.rectangles.length,r+=M.mats.length}Vs("lane segments",a,I0.segments),Vs("rectangles",t,I0.rectangles),Vs("mats",r,I0.mats);const n=Ps(I0.segments),h=Ps(I0.segments),f=Ps(I0.rectangles),c=Ps(I0.rectangles),i=Ps(I0.rectangles),l=Ps(I0.mats),d={value:new no(0,0,0,0)};let p=0,u=0,m=0;for(const M of o.values()){const w=s.get(M.id);for(const x of[...w.keys()].sort()){const k=w.get(x);let S=0;for(let T=1;T<k.pts.length;T++){const[A,z]=k.pts[T-1],[P,_]=k.pts[T],Z=Math.hypot(P-A,_-z);if(!(Z>0&&Number.isFinite(Z)&&k.hw>0))throw Error(`Invalid segment ${M.id}/${x}/${T-1}`);n.value[p].set(A,z,P,_),h.value[p++].set(k.hw,k.front,S,k.kind),S+=Z}}for(const x of M.rectangles)f.value[u].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),c.value[u].set(x.a0,x.a1,x.c0,x.c1),i.value[u++].set(x.kind,x.y,0,0);for(const x of M.mats)l.value[m].set(x.x,x.z,x.along,x.angle),d.value.setComponent(m++,x.across)}function b(M,w,x){var S,T;const k=(T=(S=s.get(M))==null?void 0:S.get(w))==null?void 0:T.pts;if(!(k!=null&&k[x])||!k[x+1])throw Error(`Missing paving axis ${M}/${w}/${x}`);return{value:new no(...k[x],...k[x+1])}}return{segment:b,uniforms:{uLaneA:n,uLaneB:h,uRectA:f,uRectB:c,uRectC:i,uMatA:l,uMatAcross:d}}}const Fi=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${I0.air}]; uniform vec4 uAirB[${I0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${mn}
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
  for (int i = 0; i < ${I0.air}; i++) {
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
  for (int i = 0; i < ${I0.air}; i++) {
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
}`;class Ni{constructor(o,s,a,t){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);Ae(this,"invVP",new j0);Vs("shaft air boxes",t.length,I0.air),this.rt=Fo(o,s);const r=Array.from({length:I0.air},()=>new no),n=Array.from({length:I0.air},()=>new no);t.forEach((h,f)=>{r[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),n[f].set(h.ax,h.az,h.density,h.height)}),this.mat=Go(Fi,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new j0},uCam:{value:new R},uSunDir:{value:new R},uSunColor:{value:new et},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r,n){const h=t.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),f.tDepth.value=a,f.tShadow.value=h.texture,f.uShadowMat.value.copy(t.shadow.matrix),f.uCam.value.copy(s.position),f.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),f.uSunColor.value.copy(r),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=s.near,f.uFar.value=s.far,f.uGain.value=n,f.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,Co(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Vi=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${mn}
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
}`;class Ui{constructor(o,s,a){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);this.rt=Fo(o,s),this.mat=Go(Vi,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new j0},uProjInv:{value:new j0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=t,n.tG.value=r,n.uProj.value.copy(s.projectionMatrix),n.uProjInv.value.copy(s.projectionMatrixInverse),n.uFrame.value=this.frame++%16,Co(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const $i=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Bi{constructor(o,s){Ae(this,"renderer");Ae(this,"sceneRT");Ae(this,"width",2);Ae(this,"height",2);Ae(this,"preset",ys.balanced);Ae(this,"caps");Ae(this,"ao",null);Ae(this,"shafts",null);Ae(this,"ssr",null);Ae(this,"bloom");Ae(this,"exposure",new Ri);Ae(this,"comp");Ae(this,"debugMat",Go($i,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ae(this,"airs",[]);Ae(this,"sun",null);Ae(this,"sunColor",new et(1,1,1));Ae(this,"shaftGain",1);Ae(this,"flare",1);Ae(this,"glareWorld",null);Ae(this,"glareAmt",0);Ae(this,"glareV",new R);Ae(this,"hazeDensity",.03);Ae(this,"hazeScale",1.1);Ae(this,"preRender",[]);Ae(this,"debug",null);Ae(this,"fixedExposure",null);Ae(this,"viewEV",0);Ae(this,"sunUV",new R);Ae(this,"sunTmp",new R);Ae(this,"camera",null);Ae(this,"shaftResV",new W0(1,1));this.settings=s;const a=new zr({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=Sr,a.outputColorSpace=kr,a.shadowMap.enabled=!0,a.shadowMap.type=Pr,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const t=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=zt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,a,t=1){let r=o*a,n=s*a;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(r*n)))*t;r=Math.max(2,Math.round(r*f)),n=Math.max(2,Math.round(n*f)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,l,d;const o=this.width,s=this.height,a=this.preset,t=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=t,(c=this.sceneRT)==null||c.dispose();const r=new Ar(o,s);r.type=Tr,this.sceneRT=new E1(o,s,{type:Hn,format:La,count:2,samples:t,minFilter:fn,magFilter:fn,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(s*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[p,u]=n(a.gtao==="half"?.5:1);this.ao=new Ei(p,u)}(l=this.shafts)==null||l.dispose();const[h,f]=n(a.rayScale);if(this.shafts=new Ni(h,f,a.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,a.ssr!=="off"){const[p,u]=n(a.ssr==="half"?.5:1);this.ssr=new Ui(p,u,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new qi(o,s),this.comp?this.comp.resize(o,s):this.comp=new ji(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,a){const t=this.renderer,r=this.settings();for(const d of this.preRender)d(t,o,s);this.camera=s,zt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const n=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(t,s,n,f),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,h,n,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,h,f,c,i,l,n,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,a,r),t.setRenderTarget(null)}finishFrom(o,s,a){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,Co(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new R(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),h=new R(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(a),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:s.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const a=this.renderer,t=this.settings();for(const l of this.preRender)l(a,o,s);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,s);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&t.ao&&(this.ao.render(a,s,r,h),f=this.ao.rt.texture);let c=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(a,s,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&t.reflections&&(this.ssr.render(a,s,n,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,h,f,c,i,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const Ro=Math.PI/180;function Hi(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,n=(357.528+.9856003*t)%360*Ro,h=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*Ro,f=(23.439-4e-7*t)*Ro,c=Math.asin(Math.sin(f)*Math.sin(h)),i=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),d=((280.46061837+360.98564736629*t)%360+s)*Ro-i,p=o*Ro,u=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(d),m=Math.asin(u),b=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/Ro,azimuth:(b/Ro%360+360)%360}}function Oi(e){const o=e.elevation*Ro,s=e.azimuth*Ro;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function Yi(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*Ro)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(n=>Math.exp(-n*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const Xi={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},js={el:NaN,az:NaN},cs={el:NaN,az:NaN};function i1(e){const o=Xi[e],s=Hi(new Date(o.when),gi,wi);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(cs.el)&&Number.isFinite(cs.az)&&(s.elevation=cs.el,s.azimuth=cs.az),Number.isFinite(js.el)&&(s.elevation=js.el),Number.isFinite(js.az)&&(s.azimuth=js.az);const a=Oi(s),t=new R(a[0],a[1],a[2]).normalize(),r=Yi(e==="golden"?Math.min(s.elevation,zt.uSkyWarm.value>0?5.5:8.5):s.elevation),n=new et(r[0],r[1],r[2]);return zt.uSunDir.value.copy(t),zt.uSunColor.value.copy(n),zt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),zt.uSkyHorizon.value.setRGB(...o.horizon),zt.uSkyMid.value.setRGB(...o.mid),zt.uSkyZenith.value.setRGB(...o.zenith),zt.uSkyGlow.value.setRGB(...o.glow),zt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:n}}const Zi=`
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
}`,Ki=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,c1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Zi}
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
}`;function l1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const a=e?c1:c1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Na({vertexShader:Ki,fragmentShader:a,defines:s,uniforms:{uSunDir:zt.uSunDir,uSunColor:zt.uSunColor,uSkyHorizon:zt.uSkyHorizon,uSkyMid:zt.uSkyMid,uSkyGain:e?zt.uSkyGain:{value:1},uExpTex:zt.uExpTex,uSkyZenith:zt.uSkyZenith,uSkyGlow:zt.uSkyGlow,uSkyGround:zt.uSkyGround,uSkyWarm:zt.uSkyWarm,uDisc:{value:60}},side:qr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ji{constructor(o){Ae(this,"dome");Ae(this,"cubeRT");Ae(this,"cubeCam");Ae(this,"capScene",new Fa);Ae(this,"pmrem");Ae(this,"envRT",null);this.renderer=o;const s=new zo(1,3);this.dome=new qt(s,l1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new qt(s,l1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Er(128,{type:Hn,generateMipmaps:!1}),this.cubeCam=new Dr(.1,10,this.cubeRT),this.pmrem=new Ir(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Tt{constructor(){Ae(this,"pos",[]);Ae(this,"nor",[]);Ae(this,"uv",[]);Ae(this,"idx",[]);Ae(this,"seeds",[]);Ae(this,"seed",0);Ae(this,"extra",{});Ae(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,a,t,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(a,t),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],c=r&&r[h]?r[h]:new Array(f).fill(0);for(let i=0;i<f;i++)this.extra[h].push(c[i])}return n}tri(o,s,a){this.idx.push(o,s,a)}quad(o,s,a,t,r=0,n=0,h){const f=h1(o,s,t),c=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),i=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),l=this.vertex(o,f,r,n,h),d=this.vertex(s,f,r+c,n,h),p=this.vertex(a,f,r+c,n+i,h),u=this.vertex(t,f,r,n+i,h);this.tri(l,d,p),this.tri(l,p,u)}quadUV(o,s,a,t,r,n,h,f){const c=h1(o,s,t),i=this.vertex(o,c,r[0],r[1]),l=this.vertex(s,c,n[0],n[1]),d=this.vertex(a,c,h[0],h[1]),p=this.vertex(t,c,f[0],f[1]);this.tri(i,l,d),this.tri(i,d,p)}box(o,s,a,t,r,n){this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],o,s),this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],-t,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],n,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],-a,s),this.quad([o,r,n],[t,r,n],[t,r,a],[o,r,a],o,-n),this.quad([o,s,a],[t,s,a],[t,s,n],[o,s,n],o,a)}obox(o,s,a,t,r,n,h,f){const c=-t,i=a,l=r/2,d=n/2,p=(x,k)=>[o+a*x+c*k,s+t*x+i*k],u=p(-l,-d),m=p(l,-d),b=p(l,d),M=p(-l,d),w=(x,k)=>this.quad([x[0],h,x[1]],[k[0],h,k[1]],[k[0],f,k[1]],[x[0],f,x[1]],0,h);w(m,u),w(b,m),w(M,b),w(u,M),this.quad([u[0],f,u[1]],[M[0],f,M[1]],[b[0],f,b[1]],[m[0],f,m[1]],0,0)}horizontal(o,s,a=!0,t,r=[]){const n=[...o];for(const d of r)n.push(...d);const h=o.map(d=>new W0(d[0],d[1])),f=r.map(d=>d.map(p=>new W0(p[0],p[1]))),c=On.triangulateShape(h,f),i=a?[0,1,0]:[0,-1,0],l=this.vertexCount;for(const d of n){const p=t?t(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],s,d[1]],i,p[0],p[1])}for(const d of c){const p=n[d[0]],u=n[d[1]],m=n[d[2]];(u[0]-p[0])*(m[1]-p[1])-(u[1]-p[1])*(m[0]-p[0])<0===a?this.tri(l+d[0],l+d[1],l+d[2]):this.tri(l+d[0],l+d[2],l+d[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+s)}build(){const o=new Ao;o.setAttribute("position",new k0(this.pos,3)),o.setAttribute("normal",new k0(this.nor,3)),o.setAttribute("uv",new k0(this.uv,2)),o.setAttribute("aSeed",new k0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new k0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new D1(this.idx,1):new I1(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function h1(e,o,s){const a=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],n=s[0]-e[0],h=s[1]-e[1],f=s[2]-e[2];let c=t*f-r*h,i=r*n-a*f,l=a*h-t*n;const d=Math.hypot(c,i,l)||1;return c/=d,i/=d,l/=d,[c,i,l]}const Qi=`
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
`,ec=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,tc=`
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
        faceLight *= vPSeed == -1. ? .1 : ps.ao;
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
    vec2 footPos = vec2(${V0.foot.join(",")});
    vec2 climb = normalize(vec2(${V0.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${V0.foot.join(",")});
      vec2 up = normalize(vec2(${V0.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${V0.foot.join(",")});
      vec2 up = normalize(vec2(${V0.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${V0.foot.join(",")});
      vec2 up = normalize(vec2(${V0.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${fs.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${fs.axis.along.join(",")}));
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
  float lawnSpread = lowSun*(1.-smoothstep(1.,7.,station));
  // The pool link ends at station .80, including the radius of
  // its paving. Keep this return strictly on the Elena approach.
  float lawn = smoothstep(.81,2.8,station)*smoothstep(2.8-8.8*lowSun,7.,station)
    *(1.-smoothstep(9.8,11.2,station))
    *(1.-smoothstep(1.8,3.7+2.4*lawnSpread,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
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
`;function Nt(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Gr({...o,clearcoat:1}):new Cr(o);return s.shadowSide=To,s.onBeforeCompile=a=>{if(a.uniforms.uTime=zt.uTime,a.uniforms.uWind=zt.uWind,a.uniforms.uSunDir=zt.uSunDir,a.uniforms.uSunColor=zt.uSunColor,a.uniforms.uBounce=zt.uBounce,a.uniforms.uProbeOn=zt.uProbeOn,a.uniforms.uProbeA=zt.uProbeA,a.uniforms.uProbeB=zt.uProbeB,a.uniforms.uProbeC=zt.uProbeC,a.uniforms.uProbeD=zt.uProbeD,a.uniforms.uProbeOrigin=zt.uProbeOrigin,a.uniforms.uProbeSize=zt.uProbeSize,a.uniforms.uPcss=zt.uPcss,a.uniforms.uFlash=zt.uFlash,a.uniforms.uCoverA=zt.uCoverA,a.uniforms.uCoverB=zt.uCoverB,a.uniforms.uGroundBounce=zt.uGroundBounce,a.uniforms.uSkyWarm=zt.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${ec}
${e.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${e.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(a.vertexShader=a.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${e.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let t=a.fragmentShader;t=t.replace("#include <common>",`#include <common>
${Qi}
${e.surface}`),t=t.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),t=t.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),t=t.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),t=t.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),t=t.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),t=t.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm",n=e.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+tc;t=t.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+f:f),t=t.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),t=t.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),t=t.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=t},s.customProgramCacheKey=()=>e.key,s}function qe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function us(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function v(e,o,s){return o+(s-o)*e()}function wt(e,o,s){const[a,t]=ao(e,o);return new R(a,s,t)}const Z0=e=>[e.x,e.y,e.z];function z0(e,o,s,a,t=a,r=6){const n=s.clone().sub(o).normalize(),h=n.clone().cross(Math.abs(n.y)>.9?new R(1,0,0):new R(0,1,0)).normalize(),f=n.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(f,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const l=c(i),d=c(i+1);if(r>=6&&a>=.01)for(const[p,u,m]of[[o,a,-1],[s,t,1]]){const b=Z0(n.clone().multiplyScalar(m)),M=e.vertex(Z0(p),b,0,0),w=x=>e.vertex(Z0(p.clone().addScaledVector(x,u)),b,x.dot(h)*u,x.dot(f)*u);e.tri(M,w(m>0?l:d),w(m>0?d:l))}e.quad(Z0(o.clone().addScaledVector(l,a)),Z0(o.clone().addScaledVector(d,a)),Z0(s.clone().addScaledVector(d,t)),Z0(s.clone().addScaledVector(l,t)))}}const Ko=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function Oa(e,o,s,a){function t(f,c,i){s(f,c,.005,.0015,3);const l=e()*.5;for(let d=0;d<11;d++){const p=d*2.4+c.x*.9,u=d%2===0||o>=.75,m=.06+e()*.085,b=.023+e()*.025,M=.035+e()*.086,w=.045+e()*.075,x=l+.18*e();u&&a(f.clone().lerp(c,d/10),p,m,b,M,w,x)}if(i&&e()<.34)for(let d=0;d<6;d++)a(c,d*1.047,.044,.03,.055+e()*.029,.025,i)}function r(f,c,i,l,d=0){for(let p=0;p<8;p++){const u=p*2.4+c,m=f.clone().add(Ko(u,l*.58,i*(.34+e()*.31)));s(f,m,.017,.006,5);for(let b=0;b<5;b++){const M=u+b*.91-1.82,w=m.clone().add(Ko(M,l*(.34+e()*.45),i*(.08+e()*.35)));t(m,w,d)}}}function n(f,c,i,l){s(f,c,.026,.017),s(c,i,.018,.009);for(let d=0;d<8;d++){const p=i.clone().lerp(c,e()**2),u=p.clone().add(Ko(2.4*d,.19+e()*.24,e()*.45-.12));s(p,u,.009,.004,4);for(let m=0;m<4;m++)t(u,u.clone().add(Ko(m*1.57,.12+e()*.15,e()*.43-.22)),l)}}function h(f,c,i){s(f,c,.133,.085,9);for(const l of i)s(c,l,.078,.051,9);for(let l=0;l<13;l++){const d=i[l%i.length],p=d.clone().add(Ko(l*2.4,.23+e()*.23,.04+e()*.2)),u=p.clone().add(Ko(l*2.4+.38,.39+e()*.64,.11+e()*.84));s(d,p,.042,.03),s(p,u,.03,.013);for(let m=0;m<12;m++){const b=u.clone().add(Ko(m*2.4,.52,e()*.83-.31));s(u,b,.014,.004,4);for(let M=0;M<6;M++)t(b,b.clone().add(Ko(M,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:h}}const f1=new R(0,1,0),bn=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function oc(e,o){const s=new go;s.name="W1-planting";let a=qe(3090);const t=new Tt,r=new Tt,n=new Tt;function h(b,M,w,x,k,S,T,A=2){const z=bn(M+Math.PI/2,1,0),P=bn(M,w,k);t.seed=T;const _=z.clone().multiplyScalar(8e-4);let Z=[b.clone().sub(_),b,b.clone().add(_)];for(let ee=1;ee<=A;ee++){const $=ee/A,U=b.clone().addScaledVector(P,$).addScaledVector(f1,-S*$*$),ce=x*(.035+.965*Math.sin($*Math.PI)**.64),de=U.clone().addScaledVector(f1,-.24*ce),he=[de.clone().addScaledVector(z,-ce),U,de.clone().addScaledVector(z,ce)];for(let j=0;j<2;j++)t.quadUV(Z0(Z[j]),Z0(he[j]),Z0(he[j+1]),Z0(Z[j+1]),[j/2,(ee-1)/A],[j/2,$],[(j+1)/2,$],[(j+1)/2,(ee-1)/A]);Z=he}}const{climber:f,shrub:c,tree:i}=Oa(()=>a(),o,(b,M,w,x,k)=>{if(z0(r,b,M,Math.max(w,.007),Math.max(x,.0035),k),k===5&&b.y<.69)for(let S=1;S<=6;S++)h(b.clone().lerp(M,S/7),S*2.4+M.z,.118,.052,.095,.064,.29)},(b,M,w,x,k,S,T)=>{const A=T>.7?.93:b.y>1.55?1.57:1.17;h(b,M,w*A,x*A,k,S*A,T)});for(let b=11.82;b<25.6;b+=.245+a()*.1)c(wt(b,-1.31,.678),b,.59+.19*a(),.22);a=qe(4094428816);for(const[b,M,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=wt(b,-1.76,.67);for(let k=-2;k<=2;k++){const S=x.clone().lerp(wt(b+k*.38,-1.68,.69+M),.62),T=wt(b+k*.43,-1.73+a()*.14,.67+M+a()*.37);f(x,S,T,w)}}a=qe(3092);for(let b=-3;b<=3;b++)f(wt(28.25,-1.76,.68),wt(28.25+b*.18,-1.8,1.46),wt(28.25+b*.41,-1.69,1.87+.17*a()),.91);a=qe(3685289768);for(const b of[19.13,23.93,24.33]){const M=wt(b,-1.4,1.43+a()*.35);z0(r,wt(b+.09,-1.39,.67),M,.038,.023);for(let w=0;w<23;w++)h(M,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=qe(687629809);const l=wt(7.5,-2.03,2.36);z0(n,wt(7.26,-1.85,1.37),l,.165,.121,9);for(let b=0;b<17;b++){const M=b*2.4,w=l.clone().add(bn(M,.48,.71-b*.056));z0(r,l,w,.026,.015);for(let x=-8;x<=8;x++)h(w,M+x*.123,.69-.003*x*x,.047,.75-b*.044,.25+a()*.31,.33+a()*.29,4)}a=qe(2770714907);for(let b=6.57;b<8.82;b+=.31)c(wt(b,-1.3,1.38),b,.19,.24,.81);a=qe(724199201);const d=wt(11.84,-1.65,1.31);z0(n,wt(11.82,-1.54,.684),d,.14,.109,9);for(let b=0;b<19;b++){const M=b*2.4,w=.63+.15*a(),x=.95-.032*b;let k=d;for(let S=1;S<=20;S++){const T=S/20,A=d.clone().add(bn(M,w*T,x*T-.38*T*T));if(z0(r,k,A,.009,.007,3),S>=3)for(const z of[-1,1])h(A,M+z*1.12,.176*Math.sin(T*2.99),.011,.088,.045,.24);k=A}}a=qe(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(wt(b,-1.53,.68),b,(b<14?1.51:.91)+.39*a(),.35,b<13?.81:.91);a=qe(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])c(wt(b,-1.43,.68),b,1.39+a()*.38,.29);a=qe(1925033327);const p=wt(13.43,2.26,2.57);i(wt(13.75,2.33,0),p,[wt(13.04,2.37,3.15),wt(13.79,2.13,2.96),wt(13.39,1.76,3.34)]);const u=Nt({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=To;const m=new qt(t.build(),u);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,s.add(m);for(const[b,M,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const x=new qt(M.build(),w);x.name=b,x.castShadow=x.receiveShadow=!0,s.add(x)}return s.userData.dispose=()=>{s.removeFromParent();for(const b of s.children)b instanceof qt&&b.geometry.dispose();u.dispose()},s}const jn=f0(ao(0,0),[22.77,45.73]),Ms=(e,o=0)=>B(jn,e,-o);function ts(e,o){const[s,a]=rt(jn,e,o);return[s,-a]}const os=e=>.85-.04*pn((e-2)/42,0,1),Xo=[1.35,2.8],$s=Xo[0]-.38,Wn=e=>{const o=pn((1.56-e)/.56,0,1);return Xo[0]-(Xo[0]-$s)*o*o},F1=(e,o)=>w0(e)-.39*pn((o-1)/4.3,0,1);function sc(e,o){const[s,a]=ts(e,o);if(!(s<-2||s>53||a<-2.4||a>10.5)){if(s>44){const[t,r]=Jn(e,o);if(t>=Wn(r)&&t<=Xo[1]&&r>=1&&r<=5.3)return F1(t,r);if(t<=0&&Math.abs(r)<=1)return os(s)}if(a<=1.85||jo(e,o)[0]<=2&&s<2)return os(s)}}function nc(e,o){const[s,a]=ts(e,o);if(s<-1.45||s>53||a<-1.83||a>10.5)return!1;if(s<47.75&&a<1.72)return!0;if(s<2){const[n,h]=jo(e,o);return n<2.35&&Math.abs(h)<.77}if(s<44)return!1;const[t,r]=Jn(e,o);return t<=.05&&Math.abs(r)<.76||t>Wn(r)+.2&&t<Xo[1]-.2&&r>.65&&r<5.05}const Uo=.5,ps=qo.steps.end+.65;function ac(e,o){const s=[],a=([U,ce],de)=>[U,de,ce],t=(U,ce,de)=>a(B(e,U,ce),de),r=(U,ce,de)=>a(B(o,U,ce),de),n=qo.steps.width/2,h=qo.steps.risers[0],f=qo.steps.end,c=Gs.planter.ring,i=a(c[5],0),l=a(c[4],0),d=a(c[3],0),p=t(h,-n,0),u=t(f,-n,Uo),m=t(ps,-n,Uo),b=t(ps,n,Uo),M=r(t0.end,t0.across[1],Uo),w=r(t0.end,1.05,Uo),x=[-139.4,Uo,99.8],k=[-141.1,0,99.8],S=t(ps+1.6,-n,0),T=(U,ce,de,he)=>s.push([U,ce,de],[U,de,he]);T(p,u,x,i),s.push([i,x,l],[l,x,d]),s.push([d,x,w]),T(u,m,k,x),s.push([m,S,k],[k,w,x]);const A=a(Lo(_0,-1),w0(_0)),z=34.18,P=a(Lo(z,-1),w0(z)),_=a(Lo(z,-1.45),0);s.push([k,A,w],[k,_,A],[A,_,P]),T(d,w,M,r(.62,t0.across[1],0));const Z=t(f,n,Uo),ee=t(ps,1.6,0);T(u,Z,b,m),T(m,b,t(ps+1.6,n,0),S),T(Z,b,ee,t(h,n,0)),s.push([b,ee,t(ps+1.6,n,0)]);const $=s.map(([U,ce,de])=>{const he=ce[0]-U[0],j=ce[2]-U[2],J=de[0]-U[0],te=de[2]-U[2],je=he*te-j*J,Me=ce[1]-U[1],lt=de[1]-U[1],Ct=(j*lt-Me*te)/je,Ot=(Me*J-he*lt)/je,i0=Math.hypot(Ct,1,Ot),u0=[Ct/i0,1/i0,Ot/i0];return{a:U,b:ce,c:de,dx:he,dz:j,ex:J,ez:te,det:je,normal:u0}});return{height(U,ce){if(!(U<-146||U>-135||ce<87||ce>102))for(const{a:de,b:he,c:j,dx:J,dz:te,ex:je,ez:Me,det:lt}of $){const Ct=((U-de[0])*Me-(ce-de[2])*je)/lt,Ot=((ce-de[2])*J-(U-de[0])*te)/lt;if(Ct>=-1e-8&&Ot>=-1e-8&&Ct+Ot<=1+1e-8)return(1-Ct-Ot)*de[1]+Ct*he[1]+Ot*j[1]}},draw(U){for(const{a:ce,b:de,c:he,det:j,normal:J}of $){const te=je=>U.vertex(je,J,je[0],je[2]);U.tri(te(ce),te(j<0?de:he),te(j<0?he:de))}}}}const la=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],rc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],ic=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],cc=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],N1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],lc=rc;function d1(e){const[o,s,a,t]=Zr(e);return(r,n,h=0)=>{if(r<o-h||r>a+h||n<s-h||n>t+h)return!1;if(Bo(r,n,e))return!0;if(h>0){for(let f=0,c=e.length-1;f<e.length;c=f++)if(C1(r,n,...e[c],...e[f])<h)return!0}return!1}}function V1(e){const o=e.water,s=On.area(o.map(([t,r])=>new W0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],n)=>{const[h,f]=o[(n+1)%o.length],[c,i]=o[(n+2)%o.length];return h===t&&f===r||c===t&&i===r}))throw Error("Invalid water outline: "+e.id);const a=s<0?[...o].reverse():o;return{...e,water:a,wet:d1(a),apron:d1(e.deck)}}const Qn=V1({id:"north",centre:[-176.66,20.09],water:lc,deck:ic,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ea=V1({id:"middle",centre:[-128.57,91.95],water:cc,deck:N1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),hc=Qn.wet,fc=ea.wet;function Ta(e,o){return Qn.apron(e,o)||ea.apron(e,o)}function U1(e){function o(a,t){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=t,e.fill()}function s(a,t){e.strokeStyle=t,e.lineWidth=a,e.stroke()}return{draw:o,edge:s}}function dc(e,{deck:o,water:s}){e.save();const{draw:a,edge:t}=U1(e);a(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),a(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let ha;const $1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function B1(){if(ha)return ha;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:a,edge:t}=U1(o);for(const[n,h,f,c]of[[0,-189,8,Qn],[1024,-141,80,ea]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,n-h*s,-f*s),o.lineJoin="round",!n){const i=Za.surfaces.find(l=>l.id==="north-pool-lawn");a(i.outline,"#004000");for(const l of Za.surfaces)if(l.finish==="crazy-paving"){l.outline&&a(l.outline,"#400000");for(const d of l.lines??[]){o.beginPath();for(const[p,u]of d)o.lineTo(p,u);t(l.width,"#400000")}}}dc(o,c),o.restore()}const r=new Yn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=fn,ha=r,r}const[fa,u1]=O0.gateway.points,on=f0(O0.lane.from,[O0.lane.to[0]-O0.lane.from[0],O0.lane.to[1]-O0.lane.from[1]]),rn=f0(fa,[u1[0]-fa[0],u1[1]-fa[1]]),H1=-rt(rn,on.ox,on.oz)[1]/(rn.cx*on.ax+rn.cz*on.az),Jt=f0(B(on,H1,0),[rn.cx,rn.cz]),st=f0(V0.foot,[V0.toward[0]-V0.foot[0],V0.toward[1]-V0.foot[1]]),Bt=.6,Q0=V0.end,so=V0.risers,{foot:da,toward:p1}=qo.steps,vn=f0(da,[p1[0]-da[0],p1[1]-da[1]]),L0=f0(fs.axis.origin,fs.axis.along),Ya={id:"elena-south",name:"Calle Elena (south)",pts:[fs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},vo=f0(t0.foot,[t0.toward[0]-t0.foot[0],t0.toward[1]-t0.foot[1]]),O1=ac(vn,vo),Xa=15.8,Us=[-154.45,99.4],Rn=B(vo,Xa,0),E0=f0(Us,[Rn[0]-Us[0],Rn[1]-Us[1]]),fo=Math.hypot(Rn[0]-Us[0],Rn[1]-Us[1]),Y1={id:"eva-west",name:"Calle Eva",pts:[Ya.pts[3],t0.foot,B(vo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},X1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Us],hw:.85,front:2.3,walk:[0,99],kind:2},bo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[O0.lane.from,O0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ya,X1,Y1],Ne=f0(J0.frame.origin,J0.frame.along),lo=J0.frame.length,at=J0.frame.halfWidth,Xe=J0.level.rise,Oo=Xe+2.65,Io=.087,un=.94,ks=.94,Bs=J0.doors.map(e=>{const o=Math.max(e.along,J0.level.rampLength+ks+.26+e.width/2),s=e.width/2+.26+ks/2;return{...e,along:o,bays:[o-s,o+s]}});function Ea(e,o,s=0){return Math.abs(o)<=at+un-s&&Bs.some(a=>a.side*o>0&&a.bays.some(t=>Math.abs(t-e)<ks/2-s))}const yn=Ks.points.map(([e,o])=>rt(Ne,e,o)),D0={a0:lo,a1:(yn[0][0]+yn[1][0])/2,hw:Math.abs(yn[0][1]-yn[1][1])/2},uc={a0:-1.6},U0={a0:D0.a1,a1:D0.a1+5,hw:1.7,path:.95},C0=f0([-170.75,68.45],[.3,.954]),xo=1.15,oo=7.4,v0=1.45,So=Bt+2.85,Da=[-176.66,20.09],Ia=[-128.57,91.95],pc=-.16,It={x0:-185,x1:-168.3,z0:10.6,z1:29.4},to=[{id:"walk-apron",f:Ne,a0:uc.a0,a1:.02,c0:-at,c1:at,kind:1,y:0},{id:"walkway",f:Ne,a0:0,a1:lo,c0:-at,c1:at,kind:2,y:Xe},{id:"walk-court",f:Ne,a0:D0.a0,a1:D0.a1,c0:-D0.hw,c1:D0.hw,kind:2,y:Xe},{id:"miguel",f:C0,a0:0,a1:oo,c0:-v0,c1:v0,kind:2,y:Bt},{id:"junction",f:f0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ne,a0:U0.a0,a1:U0.a1-.5,c0:-.95,c1:U0.path,kind:1,y:Xe},{id:"miguel-return",f:E0,a0:-.25,a1:fo,c0:-1.27,c1:1.27,kind:2,y:Bt}];function mc(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:a,risers:t}=J0.level;return o>s[0]?Math.min(1,e/a)*Xe:Xe*t.filter(r=>e>=r).length/t.length}function vc(e,o){return e<0?0:e>=t0.end?.5+(Bt-.5)*Math.min(1,(e-t0.end)/(Xa-t0.end)):o>=t0.across[0]&&o<=t0.across[1]?.5*t0.risers.filter(s=>e>=s).length/t0.risers.length:.5*e/t0.end}function Z1(e,o){const s=ai(e,o);if(s!==void 0)return s;const a=ti(e,o);if(a!==void 0)return a;const t=hi(e,o);if(t!==void 0)return t;const r=sc(e,o);if(r!==void 0)return r;const[n,h]=rt(Ne,e,o);if(n>=0&&n<=lo&&Math.abs(h)<=at)return mc(n,h);if(Ea(n,h))return Xe+Io;if(n>lo&&n<=D0.a1&&Math.abs(h)<=D0.hw||n>D0.a1&&n<=U0.a1+.3&&Math.abs(h)<=U0.hw+.3)return Xe;const[f,c]=rt(vn,e,o);if(f>=0&&f<=qo.steps.end&&Math.abs(c)<=qo.steps.width/2)return Uo*qo.steps.risers.filter(x=>f>=x).length/qo.steps.count;const i=O1.height(e,o);if(i!==void 0)return i;const[l,d]=rt(st,e,o);if(l>0&&Math.abs(d)<2.2)return l>=Q0?Bt:d>=V0.across[0]?Bt*so.filter(x=>l>=x).length/so.length:Bt*l/Q0;const[p,u]=rt(vo,e,o);if(p>=0&&p<Xa+1.1&&Math.abs(u)<1.1)return vc(p,u);const[m,b]=rt(E0,e,o);if(m>-.5&&m<=fo&&Math.abs(b)<1.4)return Bt;const[M,w]=rt(C0,e,o);return M>-1&&M<oo+1&&Math.abs(w)<2||hs(X1,e,o).d<2?Bt:0}function hs(e,o,s){let a={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],h=e.pts[r+1],f=h[0]-n[0],c=h[1]-n[1],i=Math.hypot(f,c);let l=((o-n[0])*f+(s-n[1])*c)/(i*i);l=Math.max(0,Math.min(1,l));const d=n[0]+f*l,p=n[1]+c*l,u=Math.hypot(o-d,s-p);u<a.d&&(a={d:u,s:t+l*i,side:Math.sign(f*(s-n[1])-c*(o-n[0]))}),t+=i}return a}function io(e,o,s,a=0){const[t,r]=rt(e.f,o,s);return t>=e.a0-a&&t<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function a0(e,o,s,a,t){return[B(e,o,a),B(e,s,a),B(e,s,t),B(e,o,t)]}function gc(e,o){const s=[];for(let a=0;a+1<e.pts.length;a++){const t=e.pts[a],r=e.pts[a+1],n=r[0]-t[0],h=r[1]-t[1],f=Math.hypot(n,h),c=n/f,i=h/f,l=-i*o,d=c*o,p=.02;if(s.push([[t[0]-c*p+l,t[1]-i*p+d],[r[0]+c*p+l,r[1]+i*p+d],[r[0]+c*p-l,r[1]+i*p-d],[t[0]-c*p-l,t[1]-i*p-d]]),a>0){const u=[];for(let m=0;m<16;m++){const b=m/16*Math.PI*2;u.push([t[0]+Math.cos(b)*o,t[1]+Math.sin(b)*o])}s.push(u)}}return s}function yo(e,o,s,a){const t=o.map(([r,n,h])=>[r,a??n-s,h]);if(t.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(t[r],t[n],o[n],o[r])}}function Ln(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let l=1;l<=s;l++){const d=o[l-1],p=o[l];for(let u=0;u<4;u++){const m=(u+1)%4;e.quad(d[u],d[m],p[m],p[u])}}const[a,t,r,n]=o[0];e.quad(n,r,t,a);const[h,f,c,i]=o[s];e.quad(h,f,c,i)}function m1(e,o){Ln(e,o.map(({left:s,right:a,base:t,top:r})=>{if(!(r>t)||s[0]===a[0]&&s[1]===a[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],t,a[1]]]}))}function qa(e,o,s,a,t,r=[]){if(!(a>s))throw Error("Wall needs positive thickness");const n=[t,...r].map((l,d)=>{const p=l[0],u=l.at(-1);u&&p[0]===u[0]&&p[1]===u[1]&&(l=l.slice(0,-1));const m=Gn(l);if(!m)throw Error("Empty wall contour");return m>0==(d===0)?l:[...l].reverse()}),h=([l,d],p)=>{const[u,m]=B(o,l,p);return[u,d,m]},f=n.map(l=>l.map(([d,p])=>new W0(d,p))),c=On.triangulateShape(f[0],f.slice(1)),i=n.flat();for(const l of[-1,1]){const d=e.vertexCount,p=[o.cx*l,0,o.cz*l];for(const u of i)e.vertex(h(u,l<0?s:a),p,...u);for(const[u,m,b]of c)l>0?e.tri(d+u,d+m,d+b):e.tri(d+u,d+b,d+m)}for(const l of n)l.forEach((d,p)=>{const u=l[(p+1)%l.length];e.quad(h(d,s),h(u,s),h(u,a),h(d,a))})}const wc=()=>Nt({key:"eva-mat",surface:`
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
}`}),xc=()=>Nt({key:"eva-cover",surface:`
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
}`});function K1(e,o,s){const a=qe(2708),t=e(Nt({key:"eva-leaf",params:{side:To},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new R(0,1,0),h=z=>z.toArray();function f(z,P,_,Z=_*.65){Z=Math.max(Z,.0035);const ee=P.clone().sub(z).normalize(),$=ee.clone().cross(Math.abs(ee.y)>.96?new R(1,0,0):n).normalize(),U=ee.clone().cross($),ce=_>.036?8:3;let de=z.clone().addScaledVector($,_),he=P.clone().addScaledVector($,Z);for(let j=1;j<=ce;j++){const J=Math.PI*2*j/ce,te=$.clone().multiplyScalar(Math.cos(J)).addScaledVector(U,Math.sin(J)),je=z.clone().addScaledVector(te,_),Me=P.clone().addScaledVector(te,Z);r.quad(h(de),h(je),h(Me),h(he)),_>.024&&(r.quad(h(z),h(je),h(je),h(de)),r.quad(h(P),h(he),h(he),h(Me))),de=je,he=Me}}function c(z,P,_,Z,ee,$=0,U=a,ce=1){if(_<.001)return;const de=Math.cos(P),he=Math.sin(P),j=z.clone().add(new R(de*_,Z,he*_*ce)),J=z.clone().lerp(j,.49);J.y+=_*.21,t.seed=$+U();for(const te of[-1,1]){const je=J.clone().add(new R(he*ee*te,-ee*.38,-de*ee*te*ce)),Me=z.clone().lerp(j,.81).add(new R(he*ee*te*.66,_*.08,-de*ee*te*ce*.66));t.quadUV(h(z),h(je),h(Me),h(j),[.5,0],[.5+te*.5,.48],[.5+te*.33,.81],[.5,1])}}function i(z,P,_,Z=0,ee=1){const $=a()*6;for(let U=0;U<_;U++){const ce=P*(.51+.6*a());c(z,$+U*2.4,ce,ce*(a()*1.9-.96),ce*(Z?.43:.24),Z,a,ee)}}function l(z,P,_,Z,ee=0){const $=r.idx.length,U=t.idx.length;for(let ce=0;ce<Z*(.55+s*.45);ce++){const de=ce*2.4,he=_*Math.sqrt(a()),j=z.clone().add(new R(Math.cos(de)*he,P*(.5+a()*.51),Math.sin(de)*he));f(z,j,.009,.003);for(let J=1;J<=3;J++)i(z.clone().lerp(j,J/3),.089+_*.13,6);ee&&a()<.23&&i(j,.048,7,ee)}z.x>$s-_-.12&&z.x<Xo[1]+_+.12&&z.z>1&&(r.idx.length=$,t.idx.length=U)}for(const[z,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let _=z;_<P;_+=.14)l(new R(_,w0(_)+.05,1.31),.35+a()*.059,.137,9);for(let _=z+.51;_<P;_+=1.26+a()*.75)l(new R(_,w0(_)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[z,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let _=z;_<P;_+=.26)l(new R(_,z>32?.66:w0(z)+.26,z>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function d(z,P,_,Z,ee){const $=z.clone().add(new R(Math.cos(P)*_,_*(.31+a()),Math.sin(P)*_));if(z.x<22?(Z===3&&($.y+=.76*_),$.z=Math.max(-1.24,Math.min($.y<2.98?-.99:.72,$.z))):$.z=Math.max(-3.19,Math.min(-2.28,$.z)),ee>.035){const U=z.clone().lerp($,.43);U.y-=.09*_,U.x+=.11*_*Math.sin(P),f(z,U,ee,ee*.83),f(U,$,ee*.83,ee*.64)}else f(z,$,ee,ee*.64);if(Z)for(let U=0;U<3;U++)d($,P+U*2.1+a(),_*.66,Z-1,ee*.56);else{const U=z.x<22?.315:.263;for(let ce=0;ce<4;ce++)i(z.clone().lerp($,.25*(ce+1)),U,9)}}const p=new R(31.47,.82,-3.05),u=e(o.pot);for(let z=0;z<20;z++){const P=(_,Z,ee)=>[p.x+Math.cos(_*Math.PI/10)*Z,ee,p.z+Math.sin(_*Math.PI/10)*Z];u.quad(P(z,.18,.82),P(z,.265,1.24),P(z+1,.265,1.24),P(z+1,.18,.82)),u.quad(P(z,.27,1.19),P(z,.27,1.26),P(z+1,.27,1.26),P(z+1,.27,1.19)),e(o.soil).quad(P(z,0,1.24),P(z+1,.27,1.24),P(z+1,.27,1.24),P(z,.27,1.24))}const m=new R(31.31,2.14,-2.91);f(p,m,.042);for(let z=0;z<8;z++)d(m,z*2.4,.23+.03*z,1,.018);l(new R(31.47,1.21,-3.05),.32,.21,14);const b=new R(17.34,.87,-1.31),M=new R(17.04,2.73,-1.03),w=new R(17.37,1.63,-1.26),x=[[b,.135],[b.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(M,.22),.099],[M,.078]];for(let z=0;z<12;z++){let P=function(_,Z){const[ee,$]=x[_],U=Z*Math.PI/6;return h(ee.clone().add(new R(Math.cos(U)*$,0,Math.sin(U)*$)))};for(let _=1;_<x.length;_++)r.quad(P(_-1,z),P(_,z),P(_,z+1),P(_-1,z+1));r.quad(h(M),P(4,z+1),P(4,z+1),P(4,z))}for(const z of[-1,1]){const P=w.clone().lerp(M,z<0?.39:.68),_=P.clone().add(new R(z*.24,.32,.055)),Z=_.clone().add(new R(z*.46,.43,.19));f(P,_,.069,.054),f(_,Z,.057,.039),d(Z,z<0?2.7:.31,.58,2,.039)}for(let z=0;z<12;z++)d(M,z*2.4,.32+a()*.2,2,.028);for(let z=0;z<6;z++)d(M,z*1.04,.73+a()*.36,3,.081);for(let z=0;z<5;z++){const P=new R(8.97+a()*.77,.83,-2.98+a()*.5),_=P.clone().add(new R(a()*.48-.24,1.1+a(),a()*.54-.27));f(P,_,.094,.063);for(let Z=0;Z<9;Z++){const ee=.5+z*.82+Z*Math.PI+.24*a(),$=_.clone().add(new R(Math.cos(ee)*a()*.83,.32+a()*.76,Math.sin(ee)*a()*.87));f(_,$,.03,.015);const U=.29+a()*.73,ce=.53+a()*.91,de=.213+a()*.14;t.seed=.18+a()*.77;const he=Math.cos(ee),j=Math.sin(ee);for(const J of[-1,1]){let te=$,je=$.clone().add(new R(j*.005*J,0,-he*.005*J));for(let Me=1;Me<=9;Me++){const lt=Me/9,Ct=de*Math.pow(Math.sin(Math.PI*lt),.56),Ot=.24*Math.sin(lt*Math.PI),i0=$.clone().add(new R(he*U*lt,ce*lt+Ot,j*U*lt)),u0=i0.clone().add(new R(j*Ct*J,-Ct*(.35+.27*Math.sin(lt*11+z)),-he*Ct*J)),p0=(Me-1)/9;if(Me===1||Me===9||(Z+3*z+Me*2+J)%13!==0)t.quadUV(h(te),h(i0),h(u0),h(je),[.5,p0],[.5,lt],[.5+.5*J,lt],[.5+.5*J,p0]);else{const g0=je.clone().lerp(u0,.8);t.quadUV(h(te),h(i0),h(g0),h(je),[.5,p0],[.5,lt],[.5+.5*J,lt],[.5+.5*J,p0])}te=i0,je=u0}}}}const k=qe(2706);function S(z){let P=z;const _=3+Math.floor(k()*5);for(let Z=0;Z<_;Z++){const ee=P.clone().add(new R(k()*.13-.065,-.108,-.027));f(P,ee,.008,.006);for(let $=0;$<6;$++){const U=.086+k()*.105;c(ee,$*2.4+Z,U,U*(k()-.72),U*.32,0,k)}P=ee}}function T(z,P,_,Z,ee=1){const $=(ce,de,he,j=0)=>i(ce,de,he,j,ee),U=z.clone().lerp(P,.68);z.x>33&&U.set(34.25,2.98,-2.12),U.x-=.16,f(z,U,.032),f(U,P,.024);for(let ce=0;ce<6;ce++){const de=.28+.12*ce,he=z.clone().lerp(U,de),j=ce%2?1:-1,J=he.clone().add(new R((.09+a()*.21)*j,.21+a()*.19,(z.z>0?-.06:.06)*ee));for(let te=1;te<=3;te++){const je=he.clone().lerp(J,te/4),Me=je.clone().add(new R(j*(.06+.17*a()),a()*.29-.095,(z.z>0?-1:1)*.085*ee));f(je,Me,.005,.002),$(Me,.165,6),Z&&ce>2&&a()<.42&&$(Me,.065,6,Z)}f(he,J,.009),$(J,.177,9),$(he,.126,6)}for(const ce of[-1,1]){let de=P;for(let he=1;he<=12;he++){const j=P.clone().addScaledVector(_,he*ce/12);j.y+=.13*Math.sin(he*.75)+.16*Math.sin(he*.49+z.x)-.095*a(),f(de,j,.014),j.z>3&&j.x>7.45&&j.x<14.2&&he%2===0&&S(j);for(let J=0;J<6;J++){const te=j.clone().add(new R(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*ee));f(j,te,.004),$(te,.194,8),$(j.clone().lerp(te,.49),.154,5),Z&&a()<.71&&$(te,.099,9,Z)}de=j}}}for(const[z,P,_]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])T(new R(z,w0(z),P),new R(z,w0(z)+2.06,P-.04),new R(z===16.63?1.34:z===22?1.02:1.81,0,0),_);T(new R(27.6,.94,.94),new R(27.6,2.78,.935),new R(.78,0,0),1,.165),T(new R(28.87,.86,-1.22),new R(28.68,3.68,-1.19),new R(1.49,0,0),1),T(new R(33.73,.66,-2.05),new R(34.33,3.38,-.89),new R(0,0,1.32),1),T(new R(11.27,.77,-5.43),new R(11.24,2.67,-4.58),new R(0,0,1.68),1),T(new R(24.05,.63,1.69),new R(24.09,2.74,2.16),new R(0,0,.94),1);for(let z=32.2;z<34.1;z+=.13){const P=new R(z,.68,-2.03);for(let _=0;_<13;_++)c(P,_*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let z=16.58;z<20.63;z+=.3){const P=new R(z,w0(16.3)+.295,-1.13);for(let _=0;_<9;_++)c(P,_*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const z of[18.52,20.86]){const P=new R(z,.65,4.1);f(P,P.clone().addScaledVector(n,2.54),.048);for(let _=0;_<10;_++)l(P.clone().addScaledVector(n,.236*_),.36,_>7?.12:.23,13)}const A=new R(17.86,3.17,3.82);f(new R(18,.65,3.82),A,.103,.082);for(let z=0;z<14;z++){const P=z*2.4,_=Math.cos(P),Z=Math.sin(P);let ee=A;for(let $=1;$<=17;$++){const U=$/17,ce=A.clone().add(new R(_*U*1.43,2.37*U-(1.1+z*.128)*U*U,Z*U*1.43));f(ee,ce,.013*(1-U*.8));for(const de of[-1,1])c(ce,P+de*1.24,.38*Math.sin(Math.PI*U)+.04,-.215*U,.032);ee=ce}}for(const z of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])l(new R(z,w0(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const z of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)l(new R(z,w0(z)+.05,1.47+P*.125),.25+a()*.13,.092,7)}const bc=`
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
`,[yc,Mn]=Ns,Mc=`
  vec2 offsetMP=wp.xz-vec2(${Ce(es.ox)},${Ce(es.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ce(es.ax)},${Ce(es.az)})),
               dot(offsetMP,vec2(${Ce(es.cx)},${Ce(es.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ce(Ls.paving.along[0])} && mp.x<${Ce(Ns[0].a)} &&
       mp.y>=${Ce(Ls.paving.across[0])} && mp.y<=${Ce(Ls.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ns.map(({a:e,b:o,l:s,r:a,t,s:r})=>`
    if(mp.x>=${Ce(e)} && mp.x<${Ce(o)}) bounds=mix(vec2(${Ce(s)},${Ce(t)}),vec2(${Ce(a)},${Ce(r)}),(mp.x-${Ce(e)})/${Ce(o-e)});`).join("")}
    bool apron=mp.x>=${Ce(ia.along[0])} && mp.x<${Ce(ia.along[1])} && mp.y<${Ce(ia.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ce(ka.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ce(Mn.a)} && mp.x<${Ce(Mn.b)})
        right=mix(${Ce(yc.s)},right,smoothstep(${Ce(Mn.a)},${Ce(Mn.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ce(ka.columns)}*pitch/(right-bounds.x),mp.x-${Ce(Ns[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,zc=new no(Ne.ox,Ne.oz,Ne.ax,Ne.az),J1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function v1(e=new et(1,1,1),o="stucco"){return Nt({key:o,uniforms:{uTint:{value:e},uWalkF:{value:zc},uStains:zt.uStains},surface:J1+`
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
}`})}const Q1=`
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
`;function Sc(){const{risers:e,stepAcross:o}=J0.level;return Nt({key:"painted",surface:J1+Q1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ce(st.ax)},${Ce(st.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ce(st.ox)},${Ce(st.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ce(so[0])} : (course < 1.5 ? ${Ce(so[1])} : ${Ce(so[2])});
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
  vec2 axis = vec2(${Ce(Ne.ax)},${Ce(Ne.az)});
  vec2 rel = wp.xz - vec2(${Ce(Ne.ox)},${Ce(Ne.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Ce(e[1]-e[0])};
  float rise = ${Ce(Xe/e.length)};
  float indexStep = floor((along - ${Ce(e[0])}) / pitch + .5);
  float lip = along - (${Ce(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ce(e.length)}
      && across > ${Ce(o[0])} && across < ${Ce(o[1])}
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
}`})}const er=`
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
`;function kc(e){return Nt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:B1()}},surface:er+_1+Qr+`
uniform vec4 uLaneA[${I0.segments}]; uniform vec4 uLaneB[${I0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${I0.rectangles}]; uniform vec4 uRectB[${I0.rectangles}]; uniform vec4 uRectC[${I0.rectangles}];
uniform vec4 uMatA[${I0.mats}];
${$1}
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
  for (int i = 0; i < ${I0.segments}; i++) {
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
  for (int i = 0; i < ${I0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ce(Ne.ox)},${Ce(Ne.oz)})) < 0.01;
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
  // IMG_2974 / 2201 / 2363. The arch and paving axes diverge.
  // Continue the aggregate to the patio wall and opposite troughs
  // instead of showing mulch. Follow the last planter's angled return.
  float gateSide=dot(gDelta,vec2(-uGateway.w,uGateway.z));
  bool gateRun=abs(wp.y)<.001 && garden>=-.14 && garden<8.75 && abs(gateSide)<1.16;
  if (gateRun && kind==0. && gateSide> -1.151 && gateSide<.791
      && northGrid.y<max(.75,1.11-.341*(northGrid.x-18.55))) kind=1.;
  // IMG_2974. The planter ends at station 20.099. Continue the
  // flush pebble strip around its foot to the angled apron, leaving
  // both the bed behind the return and the tiled apron untouched.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>=20.099 && northGrid.x<20.30
      && northGrid.y>=.75 && northGrid.y<1.11) kind=1.;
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
    kind=eva.x<${Ce(r0.ramp.end)} && eva.y>=${Ce(r0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ce(r0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ce(ho.miguelInset)};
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
    float pitch = upperEva ? ${Ce(r0.ramp.pitch)} : 0.42;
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
      if (gateRun) {
        // The longitudinal joints remain distinct when the transverse
        // joints recede. Filter each estimated 22 mm stripe separately.
        vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
        float halfJoint=.011+slab.edge-edge;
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
      // IMG_2974 and reverse IMG_3172. Provisional drying marks follow
      // the east side across joints. The gate and west edge are drier.
      if (gateRun) {
        float reach=smoothstep(-.14,.20,garden)*(1.-smoothstep(8.05,8.75,garden))
          *(1.-smoothstep(.65,.74,abs(northGrid.y)));
        float drift=vnoise2(northGrid*vec2(1.3,2.6)+3.1)-.5;
        float grit=(vnoise2(northGrid*37.)-.5)*resolved(.052);
        float path=(1.-smoothstep(-.23,.24,northGrid.y+.34*drift))
          *smoothstep(2.15,5.3,garden+1.25*drift);
        float retained=.47+(wear-.47)*(.25+.75*resolved(.10))
          +.16*grit+.13*grain+.16*drift+.12*(seed-.5);
        vec2 poolOffset=slab.uv-.5+vec2(.36*(seed-.5),.44*drift);
        float broken=smoothstep(.39,.59,retained+.045*path-.29*dot(poolOffset,poolOffset));
        float trace=(.13+.87*path)*(.09+.91*broken)*(1.-.71*rim);
        stain=mix(stain,trace,reach);
        joint*=1.+reach*(.34*grit+.17*drift-.13-.16*path);
        fired*=1.+reach*(.12*grit-.23*smoothstep(.32,.49,grit));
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
      bool ramp=w1.x<${Ce(ho.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ce(ho.aggregate)} : 0.115;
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
  for (int i = 0; i < ${I0.mats}; i++) {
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
  ${bc}
  ${Mc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Pc(e="terracotta"){const o=y0.steps.map(({front:s,back:a,width:t,top:r})=>`vec4(${[s,a,t,r].map(Ce).join(",")})`);return Nt({key:e,surface:er+`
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
    vec2 d = wp.xz-vec2(${y0.origin.map(Ce).join(",")});
    vec2 along = vec2(${y0.along.map(Ce).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Ce(y0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Ce(y0.tile)}+.5);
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
}`})}function Ac(){return Nt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Tc(){return Nt({key:"roof",surface:`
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
}`})}function zn(e=new et(.28,.14,.07),o="timber"){return Nt({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${Ce(Xe+Io)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ga(e,o){return Nt({key:o,uniforms:{uIron:{value:e}},surface:`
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
  float chip = smoothstep(0.68, 0.74, fbm3(wp * 23.0 + 3.0));
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function Ec(){return Nt({key:"glass",physical:!0,surface:`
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
}`})}function Dc(){const e=Nt({key:"awning",surface:`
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
}`});return e.side=To,e}function ua(e="leaves",o=.55){const s=Nt({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=To,s}function Fn(e=new et(.2,.15,.11),o="bark"){return Nt({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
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
}`})}function Ic(){return Nt({key:"pot",surface:`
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
}`})}function Nn(e=null,o=new et(.78,.78,.74),s="ceramic"){return Nt({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function qc(){return Nt({key:"coping",surface:`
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
}`})}function Gc(){return Nt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Cc(){return Nt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function _c(){return Nt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function jc({centre:e,depths:o,steps:s}){return Nt({key:"water",uniforms:{uBasin:{value:new no(...e,...o)},uFlight:{value:s?new no(...s.start,...s.forward):new no},uBend:{value:new R(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function Wc(){return Nt({key:"pooltile",physical:!0,surface:`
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
}`})}function g1(e=6){return Nt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Rc(){const e=Nt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=To,e}function As(e,o){return Nt({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Lc(){return Nt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ce(Ne.ox)},${Ce(Ne.oz)});
  vec2 axis = vec2(${Ce(Ne.ax)},${Ce(Ne.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ce(Bs.find(e=>e.side>0).bays[1])}
                          : ${Ce(Bs.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Ce(at+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ce(Xe+Io+.019)}) < .002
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
}`})}function Fc(){return Nt({key:"soilmound",surface:`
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
}`})}function Nc(e,o,s){const a=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),Ln(o(a),Array.from({length:25},(i,l)=>{const d=-5.22+l*.052,p=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,p,d],[11.36,p,d],[11.36,2.69,d]]}));for(let i=0;i<12;i++){const l=-5.074+i*.079;s(r,11.51,11.55,l,l+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){s(a,11.65,11.78,i-.63,i+.63,4,5.92),s(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let l=0;l<24;l++)s(r,11.592,11.633,i-.48,i+.48,4.11+l*.066,4.161+l*.066);s(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,l,d,p,u,m,b){const M=i-d/2,w=i+d/2,x=(T,A,z,P,_,Z,ee)=>s(T,A,z,l+(m>0?P:-_),l+(m>0?_:-P),p+Z,p+ee),k=b==="gate";k||x(e.glass,M,w,0,.035,0,u);for(const T of[M-.06,w])x(a,T,T+.06,-.012,k?.11:.122,-.04,u+.065);if(x(a,M-.09,w+.09,0,.11,u,u+.085),x(e.terracotta,M-.08,w+.08,0,.14,-.04,0),b==="grille"){for(let T=M;T<=w;T+=.106)x(t,T,T+.016,.118,.134,0,u);for(const T of[0,.19,u*.53,u-.18,u-.025])x(t,M,w,.104,.126,T,T+.024);for(const T of[M,w-.032])x(t,T,T+.032,.035,.14,0,u);x(r,i-.024,i+.024,.034,.06,0,u);return}const S=Math.ceil(d/.088);for(let T=0;T<S;T++){const A=M+T*d/S;x(T%5===1?e.timberBench:r,A,A+d/S-.003,.034,.063,.01,u)}for(const T of[M,i-.024,w-.048])x(r,T,T+.048,.06,.081,0,u);if(k){for(const T of[.01,u-.13])x(r,M,w,.064,.085,T,T+.112);x(e.brass,w-.14,w-.084,.064,.108,.89,1.04),x(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let T=.07;T<u-.06;T+=.06)x(r,M+.04,w-.04,.061,.09,T,T+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,l,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,l,d,1.58,1.55,1,"grille");for(const[i,l,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,l,d,4.19,1.56,1,"shutter");for(const[i,l]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,l,1.38,4.05,1.63,-1,"shutter");for(const[i,l,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(a,i,l,d-.22,d+.108,6.18,6.36),s(a,i,l,d-.16,d+.045,6.36,6.47);s(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])s(r,i,i+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const l=i<31;s(a,l?i-.03:32,l?29.68:32.18,-1.9,-1.635,.32,1.15),s(a,l?i:32,l?29.68:i+.17,-1.86,-1.67,1.15,3.2),s(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Ln(o(a),Array.from({length:43},(i,l)=>{const d=Math.cos(Math.PI*(1-l/42)),p=30.845+1.155*d,u=3.12-.63*(1-Math.sqrt(1-d*d));return[[p,u,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,u,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])s(a,i,i+.06,.875,1.035,.42,.998);for(const[i,l]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(a,i,l,.947,1.08,.41,.91),s(a,i,l,.932,1.08,.91,.938);s(a,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const l of[-1.44,-1.226])s(t,i,i+.02,l,l+.02,2.58,2.89);const h=Ga(new et(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=xc();f.name="cast-lid";const c=o(f);for(let i=0;i<48;i++){let l=function(u,m){const b=29.99+Math.cos(u)*.192;return[b,w0(b)+m,-.63+Math.sin(u)*.192]};const d=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const u of[1,-1]){const m=u>0?.004:-.01,b=[0,u,0],M=c.vertex([29.99,w0(29.99)+m,-.63],b,0,0),w=x=>c.vertex(l(x,m),b,.192*Math.cos(x),.192*Math.sin(x));c.tri(M,w(u>0?p:d),w(u>0?d:p))}c.quad(l(d,-.01),l(d,.004),l(p,.004),l(p,-.01))}for(const[i,l,d]of[[0,9.79,-1.06],[0,$s,1.06],[Xo[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<l;p+=.54){const u=Math.min(l,p+.54);s(a,p,u,d-.06,d+.06,.21,w0(p)+.114),s(a,p,u,d-.049,d+.049,w0(p)+.112,w0(p)+.124)}for(const i of[.45,26.08]){const l=w0(i);for(let d=0;d<57;d++)s(h,i-.055,i+.055,-1+d*.035,-.982+d*.035,l-.004,l+.007);for(const d of[i-.066,i+.055])s(h,d,d+.011,-1,1,l-.008,l+.008)}for(const[i,l,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=w0(i)+(i<4?.075:.007);s(h,i-d/2,i+d/2,l-d*.42,l+d*.42,p-.03,p),s(h,i-d*.46,i+d*.46,l-d*.38,l+d*.38,p,p+.004);for(let u=-5;u<=5;u++){const m=i+u*d*.075;s(h,m-.004,m+.004,l-d*.34,l+d*.34,p+.004,p+.006)}}for(const[i,l]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=w0(i),p=i===1.8?2.83:.61;if(s(e.ironGreen,i-.065,i+.065,l-.065,l+.065,d,d+p),s(e.lanternPane,i-.11,i+.11,l-.11,l+.11,d+p-.16,d+p+.042),s(t,i-.133,i+.133,l-.133,l+.133,d+p+.04,d+p+.086),p>1){for(let u=0;u<9;u++){const m=.18-.017*u;s(t,i-m,i+m,l-m,l+m,d+p+.086+u*.02,d+p+.106+u*.02)}s(e.steel,i-.16,i+.16,l-.02,l+.086,d+2.28,d+2.39)}}}const tr=()=>Nt({key:"eva-pressed-clay",surface:Jr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ce(r0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ce(r0.face.porch)};
  bool tread=face==${Ce(r0.face.tread)};
  float approach=smoothstep(${Ce(r0.blendStart)},${Ce(r0.end)},uv.x);
  float pitch=(porch||tread)?${Ce(r0.porch.pitch)}:${Ce(r0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ce(r0.porch.halfJoint)}:mix(${Ce(r0.clay.halfJoint)},${Ce(r0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ce(r0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),or=()=>Nt({key:"eva-lime",surface:`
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
}`}),sr=()=>Nt({key:"eva-earth",surface:`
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
}`});function Vc(e,o=1,s=!0){const a=new go;a.name="W2",a.position.set(F0.ox,0,F0.oz),a.rotation.y=Math.atan2(-F0.az,F0.ax);const t=tr(),r=or(),n=sr(),h=new Map;function f(A){return h.has(A)||h.set(A,new Tt),h.get(A)}function c(A,z,P,_,Z,ee,$){f(A).box(z,ee,_,P,$,Z)}function i(A,z,P,_,Z,ee=0,$=!1){const U=[z,...en.filter(de=>de>z&&de<P),P];function ce(de,he){return[de,w0(de)+ee,he+($?po(de):0)]}for(let de=1;de<U.length;de++){const he=U[de-1],j=U[de];f(A).quadUV(ce(he,_),ce(he,Z),ce(j,Z),ce(j,_),[he,_],[he,Z],[j,Z],[j,_])}}let l=0;for(const A of r0.drains)i(t,l,A-r0.drainHalfWidth,-1,1),i(e.ironBlack,A-r0.drainHalfWidth,A+r0.drainHalfWidth,-1,1),l=A+r0.drainHalfWidth;i(t,l,_0,-1,1,0,!0);const d=A=>{const[z,P]=rt(F0,...B(vo,r0.ramp.end,-A));return[z,.5,P]};f(t).quadUV([_0,w0(_0),po(_0)-1],[_0,w0(_0),po(_0)+1],d(1.05),d(-1.05),[_0,-1],[_0,1],[_0+r0.gate-r0.ramp.end,1.05],[_0+r0.gate-r0.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[A,z,P]of[[0,$s,3.6],[Xo[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,A,z,1,P,.06);for(const[A,z,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(t,A,z,1,P);for(const _ of[A-.11,z])c(r,_,_+.11,1.1,P,.25,w0(_)+.115)}i(t,20.78,23.61,-1.5,-1),i(t,11.45,16.3,-1.82,-1),i(t,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,w0(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(t,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(A,z,P,_,Z=2){c(r,A,z,P,_,0,w0((A+z)/2)+Z)}p(2.9,3.12,3.6,10.1);for(const A of[6.5,10.84,15.19])p(A,A+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[A,z]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,A,z,-1.5,-1,0,w0(A)+.29);const _=w0(A)+.29;c(n,A+.066,z-.066,-1.5+.01,-1.078,_,_+.022),c(r,A,z,-1.078,-.992,_,_+.067);for(const Z of[A,z-.066])c(r,Z,Z+.066,-1.5,-1.078,_,_+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(A,z,P,_,Z,ee,$=r0.face.tread){const U=f(e.terracotta),ce=[[A,ee,P],[A,ee,_],[z,ee,_],[z,ee,P]],de=ce.map(([j,,J])=>[j,Z,J]);U.quad(de[3],de[2],de[1],de[0]);for(let j=0;j<4;j++){const J=(j+1)%4;U.quad(de[j],de[J],ce[J],ce[j])}const he=f(t);he.seed=$,he.quadUV([A,ee,P],[A,ee,_],[z,ee,_],[z,ee,P],[A,P],[A,_],[z,_],[z,P]),he.seed=r0.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,r0.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const m=(A,z)=>[A,w0(A)+z,po(A)-1],b=(A,z)=>[[30.82,z,-1.8],m(30.82,A),m(32,A),[32,z,-1.8]];yo(f(e.painted),b(0,.805),0,.32);const M=wc();M.name="porch-mat",yo(f(M),b(.015,.82),.015);for(const[A,z,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const _=(ee,$)=>[ee,w0(ee),$],Z=ee=>po(ee)-1;f(t).quadUV(_(A,P),_(A,Z(A)),_(z,Z(z)),_(z,P),[A,P-po(A)],[A,-1],[z,-1],[z,P-po(z)])}function w(A,z,P,_,Z,ee){const $=(U,ce)=>[U,w0(U)+Z,ce];yo(f(ee),[$(A,_),$(A,po(A)-1-P),$(z,po(z)-1-P),$(z,_)],0,.25)}const x=34.18,k=(A,z)=>[A,w0(A)+.19,z];w(32.08,x-.08,0,-2.27,.17,r),yo(f(n),[k(32.08,-2.27),k(32.08,po(32.08)-1.081),k(x-.08,po(x-.08)-1.081),k(x-.08,-2.27)],.02);for(const A of[32,x-.08])w(A,A+.08,0,-2.27,.24,r);const S=(A,z)=>[A,w0(A)+.24,po(A)-1-z];yo(f(r),[S(32.08,.081),S(32.08,0),S(x-.08,0),S(x-.08,.081)],.07),w(x,_0,0,-1.96,.17,r),p(34.18,_0,-2.32,-1.91,2.27);const T=_0-32.94;f(r).obox(32.94+T/2,.85,.985,-.1724,T*1.024,1,0,2.78),i(t,29.5,_0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ln(f(e.painted),Array.from({length:31},(A,z)=>{const P=24.82+z*.047,_=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,_,.98],[P,_,1.32],[P,2.66,1.32]]}));for(const A of[24.9,26.02])c(r,A,A+.11,.986,1.31,.32,2.69);for(const[A,z]of[[24.24,24.9],[26.13,28.42]])c(r,A,z,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Nc(e,f,c),s&&K1(f,e,o);for(const[A,z]of h){const P=new qt(z.build(),A);P.name=A===t?"W2-clay":A===r?"W2-lime":A===n?"W2-earth":"W2-"+(Object.keys(e).find(_=>e[_]===A)??(A.name||"leaves")),P.castShadow=P.receiveShadow=!0,a.add(P)}return a}function Uc(e,o){const s=new go;s.name="W2-planting",s.position.set(F0.ox,0,F0.oz),s.rotation.y=Math.atan2(-F0.az,F0.ax);const a=new Map;K1(n=>(a.has(n)||a.set(n,new Tt),a.get(n)),e,o);const t=new Set(Object.values(e)),r=Array.from(a,([n,h])=>{const f=new qt(h.build(),n);return f.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),f.castShadow=f.receiveShadow=!0,s.add(f),f});return a.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const n of r)n.geometry.dispose(),t.has(n.material)||n.material.dispose()},s}function pa(e,o,s,a,t,r=t*.86){const[n,h]=B(o,s,a);return{id:e,x:n,z:h,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:Sn,across:kn}=J0.pebbleMat,nr={id:"B0",lanes:bo,rectangles:to,mats:[pa("walkway",Ne,(Sn[0]+Sn[1])/2,(kn[0]+kn[1])/2,(Sn[1]-Sn[0])/2,(kn[1]-kn[0])/2),pa("inner",E0,4.85,0,.76),pa("miguel",C0,4.9,0,.8)]};function ma(e){return{value:new no(e.ox,e.oz,e.ax,e.az)}}function $c(e){const o=Li(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:ma(vo),uSouth:ma(L0),uGateway:ma(Jt),uDeck:{value:new no(It.x0,It.x1,It.z0,It.z1)}}}function xs(e,o){const s=e.map(t=>t[0]),a=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function ar(e){return xs(e.flatMap(({x0:o,x1:s,z0:a,z1:t})=>[[o,a],[s,t]]),0)}const Jo={cervantes:$a(0),west:ao(2,0),eva:Lo(0),east:Lo(_0),south:Ho(0,0),alberto:ao(_s,0)},zs=[{id:"B0",bounds:tn,joins:["cervantes","east","south","alberto"],surface:nr},{id:"E1",bounds:xs([Jo.alberto,ao(Kn,0)],6),joins:["alberto"]},{id:"W1",bounds:xs([Jo.west,Jo.cervantes,ao(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:xs([Ms(-2,-2),Ms(-2,10.5),Ms(53,-2),Ms(53,10.5),Jo.west,Jo.eva],3),joins:["west","eva"]},{id:"W2",bounds:xs([Jo.eva,Jo.east],4),joins:["eva","east"]},{id:"MP2",bounds:xs(Ns.flatMap(({a:e,b:o,l:s,r:a,t,s:r})=>[Ho(e,s),Ho(e,t),Ho(o,a),Ho(o,r)]),4),joins:["south"]}],sn=ar(zs.map(e=>e.bounds)),Bc={x0:-245,x1:-75,z0:-35,z1:135},rr=ar([Bc,vi,xs([[sn.x0,sn.z0],[sn.x1,sn.z1]],12)]),Hc=zs.flatMap(e=>e.surface?[e.surface]:[]);function Oc(e,o,s){const a=[{id:"W1",build:()=>oc(o,s)},{id:"W2",build:()=>Uc(o,s)}],t=new Set(zs.map(n=>n.id));if(t.size!==zs.length)throw Error("Duplicate section ID");for(const[n,[h,f]]of Object.entries(Jo)){const c=zs.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||f<i.z0||f>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:h})=>{if(!t.delete(n))throw Error("Unknown or duplicate garden "+n);const f=zs.find(d=>d.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function l(d,p,u){const m=Math.hypot(Math.max(0,f.x0-d,d-f.x1),Math.max(0,f.z0-p,p-f.z1));if(!c&&m<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(u?26:32))i();else return!1;return!0}return{update:l,release:i}});return{update(n,h,f=!1){let c=!1;for(const i of r)i.update(n,h,f)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function Yc(){const e=Ja.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Ja.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Xc(e,o,s,a){const t=a??sn,r=a??rr,n=new R((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const h=n.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(h),f.lookAt(n),f.updateMatrixWorld(!0);const c=f.matrixWorldInverse.copy(f.matrixWorld).invert(),i=a?[a]:zs.map(P=>P.bounds);let l=1/0,d=-1/0,p=1/0,u=-1/0;const m=new R;for(const P of i)for(const _ of[P.x0-3,P.x1+3])for(const Z of[P.z0-3,P.z1+3])for(const ee of[a?-4:-.5,8])m.set(_,ee,Z).applyMatrix4(c),l=Math.min(l,m.x),d=Math.max(d,m.x),p=Math.min(p,m.y),u=Math.max(u,m.y);let b=1/0,M=-1/0;for(const P of[r.x0,r.x1])for(const _ of[r.z0,r.z1])for(const Z of[a?-4:-1,14])m.set(P,Z,_).applyMatrix4(c),b=Math.min(b,-m.z),M=Math.max(M,-m.z);f.left=l,f.right=d,f.bottom=p,f.top=u,f.near=Math.max(.5,b-5),f.far=M+5,f.updateProjectionMatrix();const w=d-l,x=u-p,k=s/Math.max(w,x),S=Math.min(s,Math.max(256,Math.ceil(w*k/64)*64)),T=Math.min(s,Math.max(256,Math.ceil(x*k/64)*64));e.shadow.mapSize.set(S,T),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const A=f.far-f.near,z=Math.max(w,x)/s;return e.shadow.bias=-.05/A,e.shadow.normalBias=z*2.6,e.shadow.radius=1,zt.uPcss.value.set(A,z,2*Math.tan(.265*Math.PI/180),14),{range:A,texelM:z}}const w1="villacana-pilot-settings-v2";class x1{constructor(o={}){Ae(this,"value");Ae(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(w1)??"{}")}catch{}this.value={...r1,...s,...o},this.value.quality in ys||(this.value.quality=r1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(w1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Zc(){const{scene:e}=await new gr().loadAsync(_r("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(is.x,is.soil-.012,is.z),e.rotation.y=is.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof qt))return;const s=o.material,a=s.name==="banana-leaf";o.material=Nt({key:s.name,params:{side:To,map:s.map,alphaTest:s.alphaTest},translucency:a,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(s.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const nn=29.04,Vn=[1.3,2.2,4.7,5.6,6.5,7.4];function Kc(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(a,t,r,n)=>{const h=Math.max(a-e,0,e-t),f=Math.max(r-o,0,o-n);return h*h+f*f<.2*.2};if(e<-.1){const a=o<0?-1:1;return s(-.916,-.885,a*.729-.016,a*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const a of Vn)if(s(a-.4,a+.4,.79,1.36))return!0;return!1}function Jc(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<at-.326||s>at+.53)return!1;const a=(r,n,h,f)=>{const c=Math.max(r-e,0,e-n),i=Math.max(h-s,0,s-f);return c*c+i*i<.2*.2},t=at+.3;return o<0?a(-.33,.048,at-.126,t+.028)||a(-.36,-.28,at-.05,t):a(-.317,.043,at-.123,t+.026)||a(-.329,-.317,1.622,t+.026)||a(-.332,.036,at-.097,t+.022)||a(-.344,-.332,1.622,t+.022)}const Ss=f0(O0.lane.to,[O0.lane.to[0]-O0.lane.from[0],O0.lane.to[1]-O0.lane.from[1]]),ir=.0101,Do=.742,Qc=(e,o)=>B(Ss,-e+ir*o,o);function e2(e,o){if(Math.abs(e-Ss.ox)>2.1||Math.abs(o-Ss.oz)>2.1)return!1;const[s,a]=rt(Ss,e,o),t=-s+ir*a;return Math.abs(a)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(a)>.705}function t2(e){const o=(s,a,t,r)=>{const n=r.map(([h,f])=>Qc(h,a*f));a<0&&n.reverse(),s.horizontal(n,t);for(let h=0;h<n.length;h++){const[f,c]=n[h],[i,l]=n[(h+1)%n.length];s.quad([f,-.012,c],[i,-.012,l],[i,t,l],[f,t,c])}};for(const s of[1,-1]){const a=s>0,t=a?5.91:1.67,r=a?7.34:1.81,n=Do,h=.886,f=h-.006;o(e.painted,s,a?.5:.208,[[n,n],[t,n],[t,h],[h,h],[h,r],[n,r]]),a?o(e.coir,s,.385,[[f,f],[t,f],[t,2.09],[1.93,2.09],[1.93,r],[f,r]]):o(e.coir,s,.138,[[f,f],[t,f],[t,r],[f,r]])}}function o2(e){const[,o,s]=bo.find(h=>h.id==="cervantes").pts,a=f0(o,[s[0]-o[0],s[1]-o[1]]),t=(h,f,c,i,l,d,p)=>{const[u,m,b,M]=a0(a,f,c,-l,-i),w=([x,k],S)=>[x,S,k];h.quad(w(M,d),w(b,d),w(b,p),w(M,p)),h.quad(w(m,d),w(u,d),w(u,p),w(m,p)),h.horizontal([u,m,b,M],p)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),X0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),X0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=B(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function s2(e){const o=new Tt,s=(r,n,h,f,c,i)=>{const[l,d]=B(Ss,-(r+n)/2,(h+f)/2);o.obox(l,d,Ss.ax,Ss.az,n-r,f-h,c,i)};o.seed=-1,s(.768,1.205,-Do,Do,-.006,.0015),o.seed=0,s(.9,1.06,-Do,Do,.0015,.003),o.seed=1,s(.9,.914,-Do,Do,.003,.006),s(1.046,1.06,-Do,Do,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;s(.914,1.046,Math.max(-Do,n-.008),Math.min(Do,n+.008),.003,.006)}const a=Nt({key:"elena-corner-drain",surface:`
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
}`}),t=new qt(o.build(),a);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function X0(e,o,s,a,t,r,n){e.horizontal(a0(o,a,t,r,n),s,!1)}function n2(e){const{from:o,to:s}=O0.lane,a=f0(o,[s[0]-o[0],s[1]-o[1]]),t=(k,S,T,A,z,P,_)=>{const[Z,ee]=B(a,(S+T)/2,(A+z)/2);k.obox(Z,ee,a.ax,a.az,T-S,z-A,P,_)},r=(k,S,T,[A,z,P,_],[Z,ee,$,U])=>{t(k,A,z,P,_,S,T),A<Z&&X0(k,a,S,A,Z,P,_),ee<z&&X0(k,a,S,ee,z,P,_),P<$&&X0(k,a,S,Z,ee,P,$),U<_&&X0(k,a,S,Z,ee,U,_)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:h,width:f}=O0.gardenWindow,c=-1.5-f/2,i=-1.5+f/2,l=n+h;t(e.timberDark,19.675,19.715,c,i,n,l);for(let k=0;k<24;k++){const S=n+k*h/24;t(e.timberDark,19.713,19.73,c+.025,i-.025,S,S+h/24-.007),k>0&&X0(e.timberDark,a,S,19.715,19.73,c+.025,i-.025)}t(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),X0(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let k=0;k<=6;k++){const S=c+.02+k*(f-.04)/6;t(e.ironG,19.782,19.802,S-.009,S+.009,n,l)}for(const k of[n+.05,l-.055]){t(e.ironG,19.798,19.822,c,i,k,k+.023);for(const S of[c+.02,i-.02])t(e.ironG,19.672,19.8,S-.012,S+.012,k,k+.023)}const d=B(a,18.55,1.16),p=B(a,19.55,.819),u=p[0]-d[0],m=p[1]-d[1],b=Math.hypot(u,m);e.painted.obox((d[0]+p[0])/2,(d[1]+p[1])/2,u/b,m/b,b,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const T=e.ironB,A=(ce,de,he)=>{const[j,J]=B(a,19.952+ce,de);return[j,he,J]},z=(ce,de,he,j,J,te)=>{t(T,19.952+ce,19.952+de,he,j,J,te),X0(T,a,J,19.952+ce,19.952+de,he,j)};z(.002,.045,1.253,1.349,1.807,2.035),z(-.014,.014,.913,1.318,1.973,1.993);const P=(ce,de,he)=>{for(let j=0;j<de.length;j++){const J=(j+1)%de.length;ce.quad(de[j],de[J],he[J],he[j])}},_=new Hs([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([ce,de])=>new R(0,de,ce))),Z=ce=>{const de=_.getPoint(ce),he=_.getTangent(ce),j=(J,te)=>A(J,de.z-te*he.y,de.y+te*he.z);return[j(-.006,-.005),j(.006,-.005),j(.006,.005),j(-.006,.005)]};let ee=Z(0);T.quad(ee[3],ee[2],ee[1],ee[0]);for(let ce=1;ce<=54;ce++){const de=Z(ce/54);P(T,ee,de),ee=de}T.quad(ee[0],ee[1],ee[2],ee[3]);const $=(ce,de,he=0,j=.954)=>[A(he+ce,j+ce,de),A(he+ce,j-ce,de),A(he-ce,j-ce,de),A(he-ce,j+ce,de)];z(-.074,.074,.954-.074,.954+.074,2.054,2.072),P(e.ceramic,$(.063,2.07),$(.107,2.304));for(const ce of[-1,1])for(const de of[-1,1])P(T,$(.007,2.069,.062*ce,.954+.062*de),$(.007,2.305,.106*ce,.954+.106*de));z(-.118,.118,.954-.118,.954+.118,2.302,2.315),z(-.128,.128,.954-.128,.954+.128,2.314,2.329),P(T,$(.114,2.327),$(.077,2.418)),z(-.079,.079,.954-.079,.954+.079,2.416,2.423);const U=ce=>{const de=([j,J])=>Array.from({length:10},(te,je)=>{const Me=je*Math.PI/5;return A(j*Math.cos(Me),.954-j*Math.sin(Me),J)});let he=de(ce[0]);for(const j of ce.slice(1)){const J=de(j);P(T,he,J),he=J}T.horizontal(he.map(([j,,J])=>[j,J]),he[0][1])};U([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),U([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((d[0]+p[0])/2+.15*a.cx,(d[1]+p[1])/2+.15*a.cz,u/b,m/b,b,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const M=nn,w=(k,S,T,A,z,P,_)=>t(k,M+S,M+T,A,z,P,_);w(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),w(e.painted,-.565,.565,1.925,2.04,.34,1.82),w(e.painted,-.63,.63,1.57,2.02,.055,.37),X0(e.painted,a,.055,M-.63,M+.63,1.57,2.02),X0(e.terra,a,.37,M-.657,M-.63,1.546,2.02),X0(e.terra,a,.37,M+.63,M+.657,1.546,2.02),X0(e.terra,a,.37,M-.63,M+.63,1.546,1.57),w(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[M-.564,M+.564,1.858,1.925],[M-.563,M+.563,1.882,1.925]);for(const k of[-.474,.438])w(e.painted,k,k+.036,1.822,1.929,1.403,2.486);w(e.painted,-.438,.438,1.823,1.927,2.429,2.487),X0(e.painted,a,2.429,M-.438,M+.438,1.823,1.925),X0(e.terra,a,1.365,M-.475,M+.475,1.805,1.925),X0(e.stucco,a,1.81,M-.565,M+.565,2.04,2.415),r(e.painted,2.485,2.585,[M-.6,M+.6,1.79,2.41],[M-.565,M+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){w(e.ironG,-.557,.557,1.606,1.629,k,k+.018),X0(e.ironG,a,k,M-.557,M+.557,1.606,1.629);for(const S of[-.548,.548])w(e.ironG,S-.01,S+.01,1.615,1.932,k,k+.018),X0(e.ironG,a,k,M+S-.01,M+S+.01,1.629,1.925)}const x=(k,S,T)=>{const[A,z]=B(a,M+k,S);return[A,T,z]};for(let k=0;k<11;k++){const S=(k-5)*.109,T=k%2===1,A=(_,Z)=>{const ee=T?20:1,$=(U,ce)=>{const de=Math.PI*(4*U/ee+ce/2+.25);return x(S+.013*Math.cos(de),1.608+.013*Math.sin(de),_+(Z-_)*U/ee)};for(let U=0;U<ee;U++)for(let ce=0;ce<4;ce++)e.ironG.quad($(U,ce),$(U+1,ce),$(U+1,ce+1),$(U,ce+1))},z=.013*Math.SQRT1_2;if(e.ironG.horizontal(a0(a,M+S-z,M+S+z,1.608-z,1.608+z),2.409),!T){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const P=(_,Z,ee)=>{const $=Math.PI*_/8;return x(S+(.045+Z)*Math.cos($),ee,1.59+(.069+Z)*Math.sin($))};for(let _=0;_<16;_++){for(const Z of[1.598,1.618]){const ee=Z===1.618?_:_+1,$=2*_+1-ee;e.ironG.quad(P(ee,.008,Z),P($,.008,Z),P($,-.008,Z),P(ee,-.008,Z))}for(const Z of[-.008,.008]){const ee=Z<0?_:_+1,$=2*_+1-ee;e.ironG.quad(P(ee,Z,1.618),P($,Z,1.618),P($,Z,1.598),P(ee,Z,1.598))}}}t2(e),o2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function a2(e,o){const s=new Tt,a=(n,h,f,c,i,l)=>{const[d,p]=B(o,nn+n,(f+c)/2);s.obox(d,p,o.ax,o.az,h,c-f,i,l)};s.seed=-3,a(0,1.314,1.546,2.02,.37,.405),s.seed=-2,a(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){s.seed=0;for(const h of[n-.194,n+.194])a(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,h,h+.052);const f=nn+n;h>1.404&&X0(s,o,h,f-.172,f+.172,1.852,1.896)}for(let h=0;h<22;h++){s.seed=1+h+(n>0?22:0);const f=1.456+.039*h+(h>=11?.052:0),c=(l,d,p)=>{const[u,m]=B(o,nn+n+l*.174,1.852+d);return[u,f+p,m]},i=(l,d,p,u)=>s.quad(c(1,l,d),c(-1,l,d),c(-1,p,u),c(1,p,u));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const t=Nt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${nn};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  float span=max(fwidth(u),.001);
  if (vPSeed < -1.5) {
    // IMG_2461. Estimate seven and five cut clay tiles. Carry the
    // same fine joints down the red edge, filtered at grazing angles.
    bool lower=vPSeed < -2.5;
    float halfWidth=lower?.657:.475;
    float pitch=2.*halfWidth/(lower?7.:5.);
    float tile=(u+halfWidth)/pitch;
    float gap=abs(fract(tile+.5)-.5)*pitch;
    float joint=clamp((.002-gap)/span+.5,0.,1.)-clamp((-.002-gap)/span+.5,0.,1.);
    joint*=1.-smoothstep(halfWidth-.008,halfWidth-.003,abs(u));
    float kiln=hash11(floor(tile)+vPSeed*7.);
    float wear=vnoise(wp*27.)-.5;
    s.albedo=mix(vec3(.254,.062,.039),vec3(.35,.105,.068),kiln)*(.98+.29*wear);
    s.albedo=mix(s.albedo,vec3(.21,.137,.103),joint);
    s.rough=.78+.12*wear;
    s.height=.00023*wear-.00052*joint;
    return s;
  }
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
  s.albedo=mix(s.albedo,vec3(dot(s.albedo,vec3(.2126,.7152,.0722))),.23);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),r=new qt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function r2(e,o){const{from:s,to:a}=O0.lane,t=f0(s,[a[0]-s[0],a[1]-s[1]]);a2(e,t),s2(e);const r=(S,T,A)=>{const[z,P]=B(t,S,T);return new R(z,A,P)},n=qe(2461),h=new Tt,f=[],c=[],i=new R(0,1,0),l=(S,T,A,z)=>{const P=T.clone().sub(S).normalize(),_=new R(-t.cx,0,-t.cz).cross(P).normalize(),Z=P.clone().cross(_),ee=(ce,de,he)=>{const j=he*Math.PI/3;return ce.clone().addScaledVector(_,de*Math.cos(j)).addScaledVector(Z,de*Math.sin(j)).toArray()},$=S.clone().addScaledVector(P,-A*.55),U=T.clone().addScaledVector(P,z*.55);for(let ce=0;ce<6;ce++)h.quad(ee($,A,ce),ee($,A,ce+1),ee(U,z,ce+1),ee(U,z,ce))},d=(S,T,A=!1)=>{l(S,T,.007,.002);for(let z=0;z<9;z++){const P=S.clone().lerp(T,.2+.1*z),_=z*2.4+n()*.5,Z=new R(Math.cos(_),n()-(A?.87:.53),Math.sin(_)).normalize(),ee=new as().setFromUnitVectors(i,Z);ee.multiply(new as().setFromAxisAngle(i,n()*Math.PI));const $=A?.072+.057*n():.061+.047*n();f.push(new j0().compose(P,ee,new R($,$,$))),c.push((A?new et(.027,.056,.036):new et(.066,.147,.031)).multiplyScalar(.58+n()*.83))}},p=(S,T,A)=>{const z=new Hs(S),P=6*(S.length-1),_=z.getPoints(P),Z=new R(-t.cx,0,-t.cz),ee=_.map(($,U)=>{const ce=z.getTangent(U/P),de=Z.clone().cross(ce).normalize(),he=ce.clone().cross(de),j=Rt.lerp(T,A,U/P)*(1+.06*Math.cos(1.2*U));return Array.from({length:10},(J,te)=>{const je=te*Math.PI/5+.016*U,Me=j*(1+.09*Math.cos(3*je+.13*U));return $.clone().addScaledVector(de,Me*Math.cos(je)).addScaledVector(he,Me*Math.sin(je)).toArray()})});for(let $=1;$<ee.length;$++){const U=ee[$-1],ce=ee[$];for(let de=0;de<10;de++)h.quad(U[de],U[(de+1)%10],ce[(de+1)%10],ce[de])}for(const $ of[0,P]){const U=z.getTangent($/P).multiplyScalar($?1:-1).toArray(),ce=h.vertex(_[$].toArray(),U,0,0),de=ee[$].map(he=>h.vertex(he,U,he[0],he[2]));for(let he=0;he<10;he++){const j=(he+1)%10;h.tri(ce,de[$?he:j],de[$?j:he])}}return _},u=r(28.33,1.875,1.015),m=p([r(28.28,1.83,-.012),r(28.29,1.87,.48),r(28.31,1.89,.82),u,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),b=[p([u,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)],M=(S,T)=>{const A=S.clone().add(T),[z,P]=rt(t,A.x,A.z);d(S,r(Math.min(z,28.297),Math.min(P,1.759),A.y),!0)};for(const S of b)for(let T=0;T<7;T++){const A=S[Math.round((S.length-1)*(.13+.14*T))],z=new R((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);M(A,z.addScaledVector(new R(t.cx,0,t.cz),-.105))}for(let S=0;S<13;S++){const T=18.65+.1*S,A=Math.max(1.04,1.32-.341*(T-18.55)),z=r(T,A,.15),P=r(T,A,.35+n()*.09);l(z,P,.016,.011);for(let _=0;_<11;_++){const Z=_*2.4+n()*.3,ee=r(T+.105*Math.cos(Z),A+.15*Math.sin(Z),.43+n()*.21);d(z.clone().lerp(P,.35+.065*_),ee)}}for(const S of[12,15,17,20,22,24,28,32,37,41,45,48]){const T=m[S];for(const A of[-.085,.093])M(T,new R(.17*(n()-.5),.24*n()-.113,A))}const w=new Ao;w.setAttribute("position",new k0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new k0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const x=new Va(w,o.leaves,f.length);f.forEach((S,T)=>{x.setMatrixAt(T,S),x.setColorAt(T,c[T])});const k=new qt(h.build(),o.bark);k.name="elena-grille-cane",x.name="elena-grille-leaves";for(const S of[k,x])S.castShadow=S.receiveShadow=!0,e.add(S)}function i2(e,o){const s=qe(2446),a=o(e.bark),t=o(Nt({key:"e1-garden",params:{side:To},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Oa(s,.65,(d,p,u,m,b)=>z0(a,d,p,u,m,b),(d,p,u,m,b,M,w)=>{const x=new R(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),k=d.clone().add(new R(Math.cos(p)*u,b-M,Math.sin(p)*u)),S=d.clone().lerp(k,.48);S.y+=M*.26,t.seed=w,t.quad(Z0(d),Z0(S.clone().add(x)),Z0(k),Z0(S.sub(x)))}),{pollardedTree:n,floweringShrub:h,lantern:f}=Qa.furtherNorthLawn,c=wt(n.s,n.o,Qt+1.78);z0(a,wt(n.s,n.o,Qt),c,.21,.16,9);for(let d=0;d<7;d++){const p=wt(n.s+.48*Math.cos(d*2.4),n.o+.46*Math.sin(d*2.4),Qt+2.25+s()*.44);z0(a,c,p,.11,.064,8),r.shrub(p,d,.42,.21)}r.shrub(wt(h.s,h.o,Qt),h.s,h.height,h.radius,1.2);for(const d of[-1,1])r.climber(wt(104.2+d*.83,-4.35,Qt),wt(104.2+d*.76,-4.38,1.43),wt(104.2+d*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);z0(i,wt(f.s,f.o,Qt),wt(f.s,f.o,f.height+Qt),.048,.033,10),z0(i,wt(f.s,f.o,f.height+Qt),wt(f.s,f.o,f.height+Qt+.08),.09,.2,8),z0(o(e.ceramicWhite),wt(f.s,f.o,f.height+Qt+.08),wt(f.s,f.o,f.height+Qt+.35),.15,.21,8),z0(i,wt(f.s,f.o,f.height+Qt+.35),wt(f.s,f.o,f.height+Qt+.55),.26,.017,8);const l=o(e.timberGreen);for(const d of Qa.candelabraCacti.items){const p=wt(d.s,d.o,.88);z0(a,wt(d.s,d.o,-.36),p,d.trunkRadius,d.trunkRadius*.68,9);for(let u=0;u<22;u++){const m=u*2.4,b=(.12+.32*s())*d.spread,M=d.s+Math.cos(m)*b,w=d.o+Math.sin(m)*b*.68,x=wt(M,w,1.5+s()*.61),k=wt(M,w,d.height-.9*s());z0(l,p,x,.105,.086,6),z0(l,x,k,.091,.045,6);const S=wt(M+.19*Math.cos(m),w+.19*Math.sin(m),x.y+.35);z0(l,x,S,.071,.056,6),z0(l,S,wt(M+.19*Math.cos(m),w+.19*Math.sin(m),k.y-.26),.055,.027,6)}}return r}const c2=()=>Nt({key:"e1-clay",surface:_1+`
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
}`});function l2(e,o){const s=new go;s.name="E1";const a=new Map;function t(u){return a.has(u)||a.set(u,new Tt),a.get(u)}function r(u,m,b){const[M,w]=ao(u,m);return[M,b,w]}function n(u,m,b,M,w,x,k,S=k){yo(t(u),[r(m,M,k),r(m,w,k),r(b,w,S),r(b,M,S)],0,x)}const h=t(o),f=[[_s,0],[_s+.5,-.012],[90.8,-.012],[93.1,Qt-.014],[128,Qt-.014],[130,0]];for(let u=1;u<f.length;u++){const[m,b]=f[u-1],[M,w]=f[u];h.quad(r(m,-6,0),r(m,-5,b),r(M,-5,w),r(M,-6,0)),h.quad(r(m,-5,b),r(m,2,b),r(M,2,w),r(M,-5,w)),h.quad(r(m,2,b),r(m,3,0),r(M,3,0),r(M,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=c2();n(c,_s,Js,-.95,.95,-.4,0),n(c,Js,an,Qs,.95,-.4,0,Qt);for(const[u,m]of[Js,ws[1],ws[0]].entries()){const b=[ws[1],ws[0],an][u],M=Is((m+b)/2,-.4);n(e.stucco,m,b,-.95,Qs,-.4,M-.032);const w=u===2?b:b-.085;n(c,m,w,-.95,Qs,M-.032,M),w<b&&n(e.junctionStone,w,b,-.95,Qs,M-.032,M)}n(c,an,96.6,-.95,.95,-.4,Qt),n(c,94.6,96.6,-2,-.95,-.4,Qt),n(c,96.6,128,-.95,.95,-.4,Qt),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Qt);const i=sa.gardenWall;n(e.stucco,...Ts(i.s),-4.76,-4.54,-.4,Qt+i.heightStart,Qt+i.heightEnd),n(e.stucco,...Ts(i.s),-4.23,-4.07,-.4,Qt+.15,Qt+.38),n(e.stucco,_s,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Is(93,.6));for(const u of[83.5,90]){n(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)n(e.timber,u-.45+m*.114,u-.344+m*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const m=i.door.s-.575+u*.048,b=M=>Math.sqrt(Math.max(0,M*M-(m+.024-i.door.s)**2));n(e.painted,m,m+.048,-4.55,-4.46,Qt,Qt+1.58+b(.58)),Math.abs(m+.024-i.door.s)<.46&&n(e.timberDark,m,m+.047,-4.47,-4.44,Qt,Qt+1.49+b(.46))}const l=i2(e,t);for(const u of T1.planters){const[m,b]=u.s;if(m<71||b>Kn)continue;const[M,w]=[...u.o].sort((S,T)=>S-T),x=S=>Math.max(Is(S,M),Is(S,w),Is(S,.5))+u.height,k=[m,Js,...ws.slice().reverse(),b].filter(S=>S>=m&&S<=b);for(let S=1;S<k.length;S++){const T=k[S-1],A=k[S];n(e.painted,T,A,M,w,-.4,x(T),x(A));const z=Math.min(.055,(w-M)*.2);n(e.soil,T+.025,A-.025,M+z,w-z,-.38,x(T)+.006,x(A)+.006);const P=u.height>.3||u.id==="cervantes-alberto-corner-bed";P&&u.coping!=="brick"&&n(e.foliageCore,T+.008,A-.008,M+.074,w-.074,Math.min(x(T),x(A)),x(T)+.89,x(A)+.89);const _=Math.ceil((A-T)/.5);for(let Z=0;Z<_;Z++){const ee=(Z+.5)/_,$=T+(A-T)*ee,U=wt($,(M+w)/2,x(T)*(1-ee)+x(A)*ee);l.shrub(U,$,u.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(w-M)*.4),P?0:1.25)}}u.coping==="brick"&&n(e.terracotta,m,b,M-.015,M+.135,x(m),x(m)+.038)}const d=sa.seatPillar;n(e.stucco,...Ts(d.s),-1.8,-.95,-.4,Qt+d.seatHeight),n(e.stucco,...Ts(d.s),-1.8,-1.37,Qt+d.seatHeight,Qt+d.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Qt+d.pillarHeight,Qt+d.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Qt+.54,Qt+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Qt+.57,Qt+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Qt+1.15,Qt+1.36);const p=sa.brickSteps;for(let u=0;u<p.risers;u++){const m=-.95-u*.28,b=Qt+p.totalRise*(u+1)/p.risers;n(e.painted,...Ts(p.s),m-.28,m,-.4,b-.036);for(let M=0;M<6;M++){const w=p.s[0]+M*.126;n(e.terracotta,w,w+.124,m-.28,m+.015,b-.036,b)}}n(e.terracotta,...Ts(p.s),-2.18,-1.79,-.4,Qt+p.totalRise);for(const[u,m]of a){const b=new qt(m.build(),u);b.receiveShadow=!0,b.castShadow=u!==o,b.name="E1-"+u.name,s.add(b)}return s}function Ts(e){return[e[0],e[1]]}function h2({x0:e,x1:o,z0:s,z1:a}){const t=new ss([[e,-a],[e,-s],[o,-s],[o,-a]].map(([r,n])=>new W0(r,n)));return t.holes.push(new jr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[h,f]=ao(r,n);return new W0(h,-f)}))),new Wr(t).rotateX(-Math.PI/2)}function f2(e){const o=new go;o.name="D2";const s=Nt({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function t(w){return a.has(w)||a.set(w,new Tt),a.get(w)}function r(w,x,k=os(w)){const[S,T]=Ms(w,x);return[S,k,T]}const n=[[-70,2],[-2,2],[...ts(...ao(2,-1.03))],[...ts(...ao(2,1.03))],[2,6.49],[44,6.49],[...ts(...Lo(0,-1))],[...ts(...Lo(0,1))],[...ts(...Lo(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[x,k]=n[w-1],[S,T]=n[w];t(s).quadUV(r(x,-2.4),r(S,-2.4),r(S,T),r(x,k),[x,-2.4],[S,-2.4],[S,T],[x,k]),t(e.stucco).quad(r(x,k),r(S,T),r(S,T,0),r(x,k,0))}function h(w,x,k,S,T,A,z){const[P,_]=Ms((x+k)/2,(S+T)/2);t(w).obox(P,_,jn.ax,jn.az,k-x,T-S,A,z)}for(let w=-70;w<105;w++){const x=os(w);h(e.painted,w,w+1,-2.46,-2.19,0,x+.12),h(e.stucco,w,w+1,-2.65,-2.4,x+.1,x+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),x+.4,x+1.96+.05*Math.sin(w))}const f=qe(2269),c=new Va(new zo(1,1),e.foliageCore,352),i=new Rr;for(let w=0;w<16;w++){const x=-64+w*11+f()*3,k=6+f()*5;h(e.bark,x-.17,x+.17,-5.78,-5.44,0,k);for(let S=0;S<22;S++){const T=S*2.4,[A,z]=Ms(x+Math.min(2.4,S*.23)*Math.sin(T),-5.6+Math.min(2.4,S*.23)*Math.cos(T));i.position.set(A,k-1.6+f()*3.6,z),i.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),i.rotation.set(.22*f(),T,.33*f()),i.updateMatrix(),c.setMatrixAt(w*22+S,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[w,x]of[[-160,-24],[50,180]])t(e.lawn).quad(r(w,-35,-.12),r(x,-35,-.12),r(x,48,-.12),r(w,48,-.12));for(const[w,x]of[[-70,-2],[51,105]])t(e.lawn).quad(r(w,2),r(x,2),r(x,6.5),r(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const x=os(w);if(h(e.painted,w,w+1,6.46,6.58,0,x+.1),w>=3&&w<40){const k=S=>os(S)-.23*pn((35.5-S)/16,0,1);yo(t(e.lawn),[r(w,6.58,x+.04),r(w+1,6.58,os(w+1)+.04),r(w+1,9.1,k(w+1)),r(w,9.1,k(w))],0,0)}}for(const[w,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=ts(w,x),S=6.78,T=os(k);h(e.stucco,k-.14,k+.14,S-.14,S+.14,T-.04,T+.052);const A=(z,P,_,Z)=>h(z,k-P,k+P,S-P,S+P,T+_,T+Z);A(e.ironBlack,.1,0,.29),A(e.ironBlack,.049,.27,2.65),A(e.ironBlack,.17,2.65,2.72),A(e.lanternPane,.135,2.72,3.09);for(const z of[-.14,.14])for(const P of[-.14,.14])h(e.ironBlack,k+z-.013,k+z+.013,S+P-.013,S+P+.013,T+2.72,T+3.09);A(e.ironBlack,.2,3.09,3.15),A(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const x=(P,_,Z)=>{const[ee,$]=ao(P,_*w);return[ee,Z,$]},k=w<0?-2:2,S=x(2,1.08,.87),T=x(6.4,1.1,.94),A=r(k,6.49,.89),z=r(k,2,.87);if(w>0){const P=x(6.4,2.22,.938);yo(t(e.lawn),[S,A,P,T],0,0)}else yo(t(e.lawn),[z,S,T,A],0,0)}const[l,d]=Xo,p=t(tr());function u(w,x,k=F1(w,x)){const[S,T]=Lo(w,x);return[S,k,T]}const m=t(e.painted),b=t(sr()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<M.length;w++){const x=M[w-1],k=M[w],S=Wn(x),T=Wn(k);if(p.quadUV(u(S,x),u(T,k),u(d,k),u(d,x),[S,x],[T,k],[d,k],[d,x]),k<=3.6){const A=(z,P)=>u(z,P,.88-.001*z);b.quad(A($s,x),A($s,k),A(T,k),w===1?A(T,k):A(S,x))}for(const[A,z]of[[S-.1,T-.1],[d,d]]){const P=(_,Z)=>u(_,Z,.93);m.quad(P(A,x),P(z,k),P(z+.1,k),P(A+.1,x)),m.quad(u(A,x,0),u(z,k,0),P(z,k),P(A,x)),m.quad(P(A+.1,x),P(z+.1,k),u(z+.1,k,0),u(A+.1,x,0)),w===1&&m.quad(u(A,x,0),P(A,x),P(A+.1,x),u(A+.1,x,0)),w===M.length-1&&m.quad(P(z,k),u(z,k,0),u(z+.1,k,0),P(z+.1,k))}}yo(t(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),yo(t(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(l-.1,5.3,.83),u(l-.1,3.6,.83)],0,0),t(e.stucco).quad(u(l,5.3),u(l,5.3,0),u(d,5.3,0),u(d,5.3)),b.quad(u(0,3.6,.88),u(0,3.6,0),u(l-.1,3.6,0),u(l-.1,3.6,.88)),b.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[w,x]of a){const k=new qt(x.build(),w);k.name="D2-"+w.name,k.receiveShadow=!0,k.castShadow=w!==s&&x!==p,o.add(k)}return o}function d2(e,o,s,a){const t=e.outline,r=t.length;function n(w,x){return t.map(([k,S],T)=>{const A=t[(T+r-1)%r],z=t[(T+1)%r],[P,_]=Ho(k-w*Math.sign(z[1]-A[1]),S+w*Math.sign(z[0]-A[0]));return[P,x,_]})}const h=e.height,f=e.wall,c=h-.052,i=n(.012,0),l=n(.012,h-.04),d=n(0,h-.04),p=n(0,h),u=n(f,h),m=n(f,c);function b(w,x,k){for(let S=0;S<r;S++){const T=(S+1)%r;w.quad(x[S],k[S],k[T],x[T])}}b(o,i,l),b(s,l,d),b(s,d,p),b(s,p,u),b(o,u,m);function M(w,x,k){const S=x.map(T=>w.vertex(T,[0,k,0],T[0],T[2]));for(const[T,A,z]of On.triangulateShape(x.map(([P,,_])=>new W0(P,_)),[]))w.tri(S[T],S[k>0?z:A],S[k>0?A:z])}return M(a,m,1),M(o,i,-1),c}function u2(e,o,s,a){const{width:t,bottom:r,height:n,projection:h,bars:f,mid:c,frame:i}=e;function l(m,b,M,w,x,k,S){const T=(A,z)=>{const[P,_]=B(i,c+A,-z);return[P,S,_]};yo(m,[T(b,x),T(b,w),T(M,w),T(M,x)],S-k)}const d=t/2,p=h,u=r+n;l(a,-d-.07,d+.07,0,p+.035,r-.055,r),l(o,-d,d,0,.038,r,u);for(const m of[-d,0,d])l(o,m-.025,m+.025,.038,.073,r,u);for(let m=r+.045;m<u-.05;m+=.088)for(const b of[-1,1]){const M=b*d/2;l(o,M-d/2+.028,M+d/2-.028,.038,.06,m,m+.078)}for(let m=0;m<f;m++){const b=-d+m*t/(f-1);l(s,b-.012,b+.012,p-.012,p+.012,r,u)}for(const m of[-1,1]){const b=m*d;l(s,b-.012,b+.012,p/2-.012,p/2+.012,r,u);for(const M of[r+.04,r+.48,u-.1])l(s,b-.016,b+.016,.065,p-.012,M,M+.03)}for(const m of[r+.04,r+.48,u-.1])l(s,-d-.025,d+.025,p+.012,p+.04,m,m+.03)}function p2(e,o){const s=new go;s.name="MP2";const a=new Map;function t(i){return a.has(i)||a.set(i,new Tt),a.get(i)}const r=new Tt,n=t("bark");function h(i,l,d,p,u,m,b){const M=new R(Math.cos(l),0,Math.sin(l)),w=new R(-M.z,0,M.x);r.seed=b;const x=(k,S)=>Z0(i.clone().addScaledVector(M,d*k).addScaledVector(w,p*S).add(new R(0,u*k-m*k*k-.26*p*Math.abs(S),0)));for(const k of[-1,1])r.quad(x(0,0),x(.48,0),x(.48,k),x(0,k*.03)),r.quad(x(.48,0),x(1,0),x(1,k*.035),x(.48,k))}for(const i of ci){const l=d2(i,t("stucco"),t("coping"),t("soilMound")),d=i.planting;for(let p=0,u=d.along[0];u<=d.along[1]+1e-6;u+=d.spacing,p++){const m=qe(us(i.id+"-"+p)),[b,M]=Ho(u,d.across),w=new R(b,l-.009,M);if(d.kind==="mixed"&&p%2)for(let x=0;x<30;x++)h(w,x*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const x=Oa(m,o,(S,T,A,z,P)=>z0(n,S,T,A,z,P),h),k=d.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);x.shrub(w,m()*6.28,d.scale*d.heightScale*(.93+.16*m()),k)}}}for(const i of R1)u2(i,t("timberDark"),t("ironBlack"),t("terracotta"));const f=Nt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=To;function c(i,l,d){const p=new qt(l.build(),d);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,s.add(p)}c("leaves",r,f);for(const[i,l]of a)c(i,l,e[i]);return s.userData.dispose=()=>{s.removeFromParent();for(const i of s.children)i instanceof qt&&i.geometry.dispose();f.dispose()},s}const Ca=.026,cr=46,ls=cr*Ca/2;function m2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const a=s.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const t=new Yn(s);t.colorSpace=Ua;const r=Nn(t,new et(.95,.94,.89),"W1-letters"),n=[],h=[],f=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}a.fillText(p,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,b]of[[0,1],[1,1],[0,0],[1,0]])n.push(...Z0(wt(c+(.5-m)*.079,.968,2.063+(b-.5)*.167))),h.push((i+m)*116/1536,b);const u=i*4;f.push(u,u+2,u+1,u+2,u+3,u+1),c-=.085,i++}const l=new Ao;l.setAttribute("position",new k0(n,3)),l.setAttribute("uv",new k0(h,2)),l.setAttribute("aSeed",new k0(new Array(n.length/3).fill(0),1)),l.setIndex(f),l.computeVertexNormals(),r.side=To;const d=new qt(l,r);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function v2(e,o,s,a){const t=s("ironBlack"),r=s("ironGreen");function n(c,i,l,d){const p=d/2;o("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,l,l+d*1.32);for(const m of[-1,1])for(const b of[-1,1]){const M=wt(c+m*p*.78,i+b*p*.78,l),w=wt(c+m*p,i+b*p,l+d*1.35);z0(t,M,w,.01),z0(t,w,wt(c,i,l+d*1.87),.018)}o("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,l-.014,l+.014),o("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,l+d*1.31,l+d*1.36);const u=(m,b,M)=>Z0(wt(c+(m===0||m===3?-b:b),i+(m<2?-b:b),l+d*M));for(let m=0;m<4;m++){const b=(m+1)%4;t.quad(u(b,p*1.15,1.36),u(m,p*1.15,1.36),u(m,.018,1.86),u(b,.018,1.86))}z0(t,wt(c,i,l+d*1.72),wt(c,i,l+d*2.07),.035,.012)}function h(c,i,l,d,p){const u=c-l/2,m=c+l/2;o("painted",u-.055,m+.055,i-.19,i+.08,d-.19,d),o("terracotta",u-.05,m+.05,i-.205,i+.12,d,d+.032),o("painted",u-.07,m+.07,i-.18,i+.08,p,p+.085),o("painted",u-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const b=Math.round(l/.109);for(let M=0;M<=b;M++){const w=u+M*l/b;o("ironGreen",w-.009,w+.009,i-.169,i-.15,d+.03,p)}for(const M of[d+.08,d+.48,d+.56,p-.55,p-.47,p-.04]){o("ironGreen",u-.012,m+.012,i-.178,i-.153,M,M+.021);for(const w of[u,m])o("ironGreen",w-.011,w+.011,i-.16,i+.06,M,M+.021)}}a.forEach(({s:c,face:i,width:l,sill:d,head:p},u)=>{if(u)for(const b of[-1,1]){const M=c+b*l*.25;o("timberBench",M-l*.245,M+l*.245,i+.077,i+.122,d,p);for(const w of[-1,1]){const x=M+w*(l*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,d,p)}for(let w=d+.09;w<p-.05;w+=.055)o("timberDark",M-l*.25+.061,M+l*.25-.061,i+.064,i+.08,w,w+.043)}if(!u){o("timberBench",c-.405,c+.405,i+.092,i+.122,d,p),o("timber",c-.322,c+.322,i+.07,i+.092,d+.092,p-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,d+.123,p-.128);for(const M of[-1,1]){const w=c+M*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,d,p)}for(let M=0;M<48;M++){const w=c-.48+M*.02;o("painted",w,w+.02,i-.064,i+.014,d-.15-.045*Math.sin(Math.PI*(M%12)/12),d)}o("terracotta",c-.5,c+.5,i-.052,i+.119,d-.044,d+.011);for(const M of[-1,1]){const w=c+M*(l/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,d-.14,p+.043)}const b=[[c-ls,p]];for(let M=0;M<cr;M++){const w=M*Ca-ls,x=c+((M+1)*Ca-ls),k=2.59+.122*Math.cos(5.1*w);b.push([c+w,k],[x,k]),o("painted",c+w,x,.804,1.32,k-.006,k+.065),o("coping",c+w,x,.846,.99,k-.043,k-.005)}b.push([c+ls,p]),qa(s("stucco"),bs,.985,1.26,b);return}o("stucco",c-l/2,c+l/2,i,i+.047,d,d+.49),o("stucco",c-l/2,c+l/2,i,i+.047,p-.23,p),o("terracotta",c-l/2,c+l/2,i-.02,i+.06,d+.49,d+.515),o("stucco",c-l/2-.035,c+l/2+.035,i-.148,i+.005,0,d-.19),o("painted",c-l/2-.05,c+l/2+.05,i-.175,i-.14,0,.756),h(c,i,l,d,p),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const m=c+.99;o("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),z0(t,wt(m,i,2.56),wt(m,i-.45,2.56),.017);for(let b=0;b<22;b++){const M=w=>wt(m,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));z0(t,M(b*.237),M((b+1)*.237),.008)}for(const b of[.093,.303]){const M=w=>wt(m,i-b+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)z0(t,M(.3*w),M(.3*(w+1)),.006)}n(m,i-.44,2.565,.225)}),m2(e,o);for(const[c,i,l]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,l-.032,l,3.52,3.6),o("stucco",c,i,l-.12,1.93,6.23,6.36),o("coping",c,i,l-.19,l-.12,6.29,6.36);const d=Math.ceil((i-c)/.166);for(let p=0;p<d;p++){const u=c+(p+.5)*(i-c)/d;z0(s("roof"),wt(u,l-.2,6.39),wt(u,1.95,6.54),.083,.071,10)}}z0(s("painted"),wt(19.63,1.046,.59),wt(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),z0(r,wt(19.63,1.046,c),wt(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,l=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,l),o("painted",8.8,9.2,i,i+.031,l-.01,l+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),z0(r,wt(9.58,-1.88,1.05),wt(9.58,-1.88,3.58),.057,.034,10),z0(r,wt(9.58,-1.88,1.05),wt(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function f(c,i,l,d,p,u){const m=(w,x)=>Z0(wt(w,x,Cs(w)+u)),b=[m(i,d),m(i,p),m(l,p),m(l,d)];s(c).quad(b[0],b[1],b[2],b[3]);const M=u<=.005?u+.001:u-.0049;for(let w=0;w<4;w++){const x=b[w],k=b[(w+1)%4];s(c).quad([x[0],x[1]-M,x[2]],[k[0],k[1]-M,k[2]],k,x)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)f("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,l,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-d/2,u=i+d/2,m=c-l/2,b=c+l/2;if(f("ironBlack",m,b,p,u,.003),f(c<15?"coping":"ironGreen",m+.012,b-.012,p+.012,u-.012,.005),c>15){for(let M=p+.025;M<u-.018;M+=.016)f("ironBlack",m+.018,b-.018,M,M+.005,.0065);if(c<29)for(let M=m+.025;M<b-.018;M+=.022)f("ironBlack",M,M+.004,p+.018,u-.018,.0075);for(const M of[-.019,.019])f("ironBlack",c-.01,c+.01,i+M-.015,i+M+.015,.009)}else f("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const b1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function g2(e,o){const s=new go;s.name="W1";const a=new Map;function t(u){return a.has(u)||a.set(u,new Tt),a.get(u)}const r=(u,m,b)=>{const[M,w]=u===Zn?$a(m):ao(u,m);return[M,b,w]},n=(u,m,b,M,w,x,k)=>{if(u==="coping"){yo(t(u),[r(m,M,k),r(m,w,k),r(b,w,k),r(b,M,k)],k-x);return}const[S,T]=ao((m+b)/2,(M+w)/2);x>0&&t(u).quad(r(m,M,x),r(b,M,x),r(b,w,x),r(m,w,x)),t(u).obox(S,T,bs.ax,bs.az,b-m,w-M,x,k)};function h(u,m,b,M=!0){const w=new qt(m.build(),b);w.name=u,w.receiveShadow=!0,w.castShadow=M,s.add(w)}const f=new Tt;for(let u=1;u<Fs.length;u++){const[m,b]=Fs[u-1],[M,w]=Fs[u],x=u===4?1.12:1.03;f.quad(r(m,-x,b),r(m,x,b),r(M,x,w),r(M,-x,w));for(const k of[-1,1]){if(k<0&&m===10.1)continue;const S=x*k,T=[r(m,S,0),r(M,S,0),r(M,S,w),r(m,S,b)];k<0&&T.reverse(),t("stucco").quad(T[0],T[1],T[2],T[3])}}const c=t("stucco");f.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(u,m,b,M){c.quad(r(u,m,0),r(u,b,0),r(u,b,M),r(u,m,M))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const m=u<0?-1.08:.99,b=m+.09,M=t("painted"),w=Cs(2)+.023,x=Cs(6.4)+.023;M.quad(r(2,m,w),r(2,b,w),r(6.4,b,x),r(6.4,m,x));for(const[k,S,T]of[[2,6.4,b],[6.4,2,m]])M.quad(r(k,T,0),r(S,T,0),r(S,T,Cs(S)+.023),r(k,T,Cs(k)+.023));M.quad(r(2,m,0),r(2,b,0),r(2,b,w),r(2,m,w)),M.quad(r(6.4,b,0),r(6.4,m,0),r(6.4,m,x),r(6.4,b,x))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const l=(u,m,b,M)=>({left:ao(u,m),right:ao(u,b),base:0,top:M});m1(t("painted"),[l(11.5,-.99,-.91,.707),l(24.95,-.99,-.91,.707),l(25.78,-.878,-.758,.8)]),m1(t("soil"),[l(11.5,-1.9,-.94,.69),l(24.95,-1.9,-.94,.69),l(25.78,-1.9,-.82,.69),l(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(u,m,b,M){const{s:w,face:x,width:k,sill:S,head:T}=b1[u],A=w-k/2,z=w+k/2,P=u===0?1.26:1.91;u===0?qa(t("stucco"),bs,x,P,[[m,0],[b,0],[b,M],[w+ls,M],[w+ls,T],[z,T],[z,S],[A,S],[A,T],[w-ls,T],[w-ls,M],[m,M]]):qa(t("stucco"),bs,x,P,[[m,0],[b,0],[b,M],[m,M]],[[[A,S],[z,S],[z,T],[A,T]]]),n("timberDark",A,z,x+.12,x+.18,S,T),u&&n("painted",m,b,x-.05,x,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new qt(new co(.48,1.05,is.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(is.x,is.soil/2,is.z),p.receiveShadow=!0,s.add(p),v2(s,n,t,b1),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(u=>{var m;u instanceof qt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((m=u.material.map)==null||m.dispose(),u.material.dispose()))})};for(const[u,m]of a)h("W1-"+u,m,e[u]);return s}const ms=.051;function w2(e){const o=new go;o.name="Eva-steps",o.position.set(vo.ox,0,vo.oz),o.rotation.y=Math.atan2(-vo.az,vo.ax);const s=new Tt,a=new Tt,[t,r]=t0.across;t0.risers.forEach((f,c)=>{const i=t0.risers[c+1]??t0.end,l=.5*(c+1)/t0.risers.length,d=l-ms;s.box(f,0,t,i,d,r),a.box(f,d,t,f+ms,l,r),a.quad([f+ms,d,t],[f+ms,l,t],[i,l,t],[i,d,t]),a.quad([i,d,r],[i,l,r],[f+ms,l,r],[f+ms,d,r]),a.quad([i,d,t],[i,l,t],[i,l,r],[i,d,r])});function n(f,c,i){const l=(m,b)=>s.vertex([m,b,f],[0,0,i],m,b),d=l(0,0),p=l(c,0),u=l(c,.5*c/t0.end);s.tri(d,i>0?p:u,i>0?u:p)}n(-.64,t0.end,-1),n(t,t0.risers[0],1);for(const[f,c]of[[-1.05,-.64],[r,1.05]])s.quad([t0.end,0,f],[t0.end,0,c],[t0.end,.5,c],[t0.end,.5,f]);const h=Nt({key:"eva-stone",surface:`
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
}`});for(const f of[new qt(s.build(),e.painted),new qt(a.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const Un=ya.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),x2="elena-south-lawn-west-wall",vs=(e,o)=>f0(e,[o[0]-e[0],o[1]-e[1]]),Cn=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Qo(e){return(o,s,a,t,r,n,h)=>{const[f,c]=B(e,(s+a)/2,(t+r)/2);o.obox(f,c,e.ax,e.az,Math.abs(a-s),Math.abs(r-t),n,h)}}function va(e,o,s,a){for(let t=1;t<o.length;t++){const r=o[t-1],n=o[t];Qo(vs(r,n))(e,-.012,Cn(r,n)+.012,-s/2,s/2,0,a)}}function ga(e,o,s,a,t=!1,r=!1,n){const h=s/2,f=Math.min(.02,h*.68),c=o.map(([p,u])=>new W0(p,u)),i=[],l=(p,u,m=0)=>{const b=[];n!==void 0&&(m=Math.max(m,n-a));const M=(w,x,k,S)=>b.push(e.vertex([p.x-u.y*w,x>0?x+m:0,p.y+u.x*w],[-u.y*k,S,u.x*k],w,x));M(-h,0,-1,0);for(const w of[-1,1])for(let x=0;x<=5;x++){const k=(w<0?x:5-x)*Math.PI/10;M(w*(h-f+f*Math.cos(k)),a-f+f*Math.sin(k),w*Math.cos(k),Math.sin(k))}M(h,0,1,0),i.push(b)},d=c.length;c.forEach((p,u)=>{const m=p.clone().sub(c[(u+d-1)%d]).normalize(),b=c[(u+1)%d].clone().sub(p).normalize();if(!t&&(u===0||u===d-1)){if(l(p,u===0?b:m,r&&u===0?Bt:0),r&&u===0){const S=rt(st,p.x,p.y)[0],T=b.x*st.ax+b.y*st.az;l(p.clone().addScaledVector(b,(Q0-S)/T),b,Bt)}return}const M=Math.atan2(m.cross(b),m.dot(b));if(Math.abs(M)<.001){l(p,b);return}const w=h+.006,x=p.clone().addScaledVector(m,-w*Math.tan(Math.abs(M)/2)),k=x.clone().addScaledVector(new W0(-m.y,m.x),Math.sign(M)*w);for(let S=0;S<=10;S++){const T=M*S/10,A=x.clone().rotateAround(k,T),z=r&&u===1?Bt*rt(st,A.x,A.y)[0]/Q0:0;l(A,new W0(Math.cos(m.angle()+T),Math.sin(m.angle()+T)),z)}}),t&&i.push(i[0]);for(let p=1;p<i.length;p++){const u=i[p-1],m=i[p];for(let b=1;b<u.length;b++)e.tri(u[b-1],u[b],m[b]),e.tri(u[b-1],m[b],m[b-1])}if(!t)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const u=p.map(M=>e.pos.slice(M*3,M*3+3)),m=new R().subVectors(new R(...u[1]),new R(...u[0])).cross(new R().subVectors(new R(...u[u.length-1]),new R(...u[0]))).normalize(),b=u.map(M=>e.vertex(M,[m.x,m.y,m.z],0,M[1]));for(let M=2;M<b.length;M++)e.tri(b[0],b[M-1],b[M])}}function lr(e){const o=y0.steps[0],s=.14,[a,t]=rt(e,...B(st,0,.85)),r=o.width/2+s/2,n=o.front+s/2;return{width:s,end:a,far:t,near:n,bend:r,shoulder:a-s,start:r+.15}}function b2(e){const{s:o,o:s}=$o.lamp,a=(r,n)=>B(L0,o+r,s+n),t=(r,n,h=16,f=[0,0])=>{const c=n.map(([l,d])=>Array.from({length:h},(p,u)=>{const m=.081+(l-2.802)*.045/.333,b=(u+.5)*2*Math.PI/h,M=h===4?Math.SQRT2:1,[w,x]=a(d*M*Math.cos(b)+f[0]*m,d*M*Math.sin(b)+f[1]*m);return[w,l,x]})),i=(l,d)=>r.horizontal(c[l].map(([p,,u])=>[p,u]),n[l][0],d);i(0,!1);for(let l=1;l<c.length;l++)for(let d=0;d<h;d++){const p=(d+1)%h;r.quad(c[l-1][d],c[l][d],c[l][p],c[l-1][p])}i(c.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function y2(e,o,s,a,t){const r=new Tt;for(const it of Un)r.horizontal(it,.098);const n=new qt(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,s.add(n);const h=new Tt;for(const it of ya.borders){const Kt=it.id==="cervantes-elena-lawn-1-curb",_t=Kt?[Un[0][3],...it.points]:it.points;ga(h,_t,.106,.145,!1,Kt)}const f=ya.regions.find(it=>it.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const it of fs.planters)ga(h,it.ring,it.wall,it.height,!0);const c=f0(y0.origin,y0.along),{width:i,far:l,near:d,bend:p,shoulder:u,start:m}=lr(c),b=.235,M=(y0.bed.height-b)*Q0/Bt,w=[B(st,5.02,.85),B(st,M,.85),B(c,u,l),B(c,m,d),B(c,p,d),B(c,p,y0.steps[0].back)];ga(h,w,i,b,!1,!0,y0.bed.height);const x=new qt(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,s.add(x);const k=(it,Kt,_t,h0,e0)=>{const B0=Qo(it),b0=Kt-_t/2,ft=Kt+_t/2,N=Math.sign(e0);for(let ne=0;ne<10;ne++){const me=b0+_t*ne/10;B0(e.timberDark,me,me+_t/10-.004,e0,e0+N*.033,.07,h0)}for(const ne of[b0-.09,ft])B0(e.painted,ne,ne+.09,e0,e0+N*.085,0,h0+.12);B0(e.painted,b0-.1,ft+.1,e0,e0+N*.12,h0,h0+.12),B0(e.terra,b0-.04,ft+.04,e0,e0+N*.2,0,.1),B0(e.ironB,ft-.17,ft-.08,e0+N*.03,e0+N*.094,1,1.046)};for(const it of hn.walls.filter(Kt=>Kt.id.startsWith("elena-south-")))for(let Kt=1;Kt<it.points.length;Kt++){const _t=it.points[Kt-1],h0=it.points[Kt],e0=vs(_t,h0),B0=Cn(_t,h0),b0=it.thickness/2,ft=Qo(e0),N=it.id==="elena-south-mouth-patio-wall"&&Kt===1,ne=N?.765:0,me=N?.142:0;if(N&&ft(e.painted,0,B0,-b0,b0,0,me),ft(e.painted,ne,B0,-b0,b0,me,it.height),ft(e.painted,ne-.025,B0+.025,-b0-.03,b0+.03,it.height,it.height+.065),N){const le=b0+.03;e.painted.horizontal([B(e0,ne-.025,-le),B(e0,B0+.025,-le),B(e0,B0+.025,le),B(e0,ne-.025,le)],it.height,!1)}for(const le of it.doors){const[be]=rt(e0,le.at[0],le.at[1]);be>0&&be<B0&&k(e0,be,le.width,le.height,-b0)}for(const le of $o.climbers.filter(be=>be.wall===it.id&&be.segment===Kt-1)){const be=le.side==="west"?1:-1;t.push({p:B(e0,le.from,be*b0),q:B(e0,le.to,be*b0),n:[be*e0.cx,be*e0.cz],top:le.height+.24,base:le.height*.46})}if(it.id===x2&&Kt===1){const le=$o.sign;[...le.plaques].reverse().forEach((be,ge)=>{const[we,Ee]=B(e0,le.from+le.plaqueWidth/2+ge*(le.plaqueWidth+le.gap),-b0);a.push({x:we,z:Ee,y:le.y,nx:-e0.cx,nz:-e0.cz,text:be,w:le.plaqueWidth,h:le.plaqueHeight,darkTiles:!0})})}}for(const it of $o.facade){const Kt=Qo(vs(it.face[0],it.face[1]));for(const _t of it.boxes)Kt(e.painted,_t.along[0],_t.along[1],-_t.out[1],-_t.out[0],_t.y[0],_t.y[1])}const S=fs.planters.find(it=>it.id==="elena-south-east-bed-mouth");e.coir.horizontal(S.ring,.108),b2(e);const{wall:T,pergola:A,steps:z}=qo,[P,_]=T.points,Z=vs(P,_);va(e.painted,T.points,T.thickness,T.height),va(e.painted,T.points,T.thickness+.05,.14),k(Z,T.door.along,T.door.width,T.door.height,T.thickness/2);const[ee,$]=A.points,U=vs(ee,$),ce=Cn(ee,$),de=Qo(U),he=A.depth/2,j=A.width/2;for(const it of[0,ce])de(e.ironG,it-j/2,it+j/2,-.05,.05,0,A.height),de(e.ironG,it-j,it+j,-.08,.08,0,.18),de(e.painted,it-j,it+j,-he,he,A.height-.1,A.height+.04);const J=new ss;J.moveTo(-.1,0),J.quadraticCurveTo(ce/2,.36,ce+.1,0),J.lineTo(ce+.1,.13),J.quadraticCurveTo(ce/2,.49,-.1,.13),J.closePath();const te=new gs(J,{depth:.094,bevelEnabled:!1,curveSegments:24});te.rotateY(-Math.atan2(U.az,U.ax));for(const it of[-he,0,he-.094]){const Kt=new qt(te,o.painted),[_t,h0]=B(U,0,it);Kt.position.set(_t,A.height,h0),Kt.castShadow=Kt.receiveShadow=!0,s.add(Kt)}for(let it=0;it<=12;it++){const Kt=it/12,_t=A.height+.105+.18*(1-(2*Kt-1)**2);de(e.timberDark,Kt*ce-.022,Kt*ce+.022,-he-.06,he+.06,_t,_t+.05)}const je=Gs.planter,Me=_a;va(e.painted,[...Me,Me[0]],je.wall,je.height),e.coir.horizontal(Me,je.height-.025);const lt=Qo(vn);lt(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((it,Kt)=>{const _t=z.risers[Kt+1]??z.end,h0=Uo*(Kt+1)/z.count;lt(e.painted,it,_t,-.41,.41,0,h0),lt(e.terra,it+.065,_t,-.39,.39,h0,h0+.004)});const Ct=Qo(vo),Ot=No.gatewayAlong,i0=No.opening/2,u0=.51+No.height;for(const it of[-1,1]){Ct(e.painted,Ot-.15,Ot+.15,it*i0,it*(i0+No.pierWidth),0,u0);for(let Kt=0;Kt<=9;Kt++){const _t=Ot-.95+Kt*.09;Ct(e.ironG,_t-.01,_t+.01,it*.816,it*.842,.54,u0-.08)}for(const Kt of[.54,.73,1.52,u0-.3,u0-.1])Ct(e.ironG,Ot-.97,Ot-.12,it*.807,it*.85,Kt,Kt+.03)}Ct(e.painted,Ot-.15,Ot+.15,-i0-No.pierWidth,i0+No.pierWidth,u0,u0+No.headHeight),Ct(e.painted,Ot-.2,Ot+.2,-i0-.33,i0+.33,u0+No.headHeight,u0+No.headHeight+.07);const p0=Gs.gateway,[g0,l0]=p0.points,M0=vs(g0,l0),S0=Qo(M0),K0=vs(Gs.lane.from,Gs.lane.to),q0=-rt(K0,...g0)[1]/(M0.ax*K0.cx+M0.az*K0.cz),[R0,eo]=p0.opening.map(it=>q0+it),$0=p0.pier;S0(e.painted,0,R0,-.125,.125,0,p0.height),S0(e.painted,eo,Cn(g0,l0),-.125,.125,0,p0.height);for(const it of[R0-$0.width,eo])S0(e.painted,it,it+$0.width,-.37/2,$0.depth/2,0,$0.height);S0(e.painted,R0,eo,-.125,.125,p0.height,$0.height),S0(e.painted,R0-.46,eo+.46,-.23,.23,$0.height,$0.height+.1);for(let it=0;it<14;it++)S0(e.ironB,eo-.042,eo,.11+it*.106,.126+it*.106,.05,1.95);for(const it of[.05,.88,1.92])S0(e.ironB,eo-.046,eo,.11,1.51,it,it+.04)}const _a=[...Gs.planter.ring,...qo.cap.ring.slice(1,-1).reverse()];function M2(e){const o=at+.3,s=at+un+.12,a=ks/2+.04;for(const{side:t,bays:r}of Bs){const n=(h,f,c,i,l,d,p)=>{const[u,m]=B(Ne,(f+c)/2,t*(i+l)/2);h.obox(u,m,Ne.ax,Ne.az,c-f,l-i,d,p),d>0&&h.horizontal(a0(Ne,f,c,t*i,t*l),d,!1)};for(const h of r)n(e.stucco,h-a-.005,h+a+.005,o-.005,s+.005,Oo-.005,5.8),n(e.stucco,h-a-.005,h+a+.005,s-.06,s+.005,0,Oo);if(n(e.stucco,.003,1.02,o-.005,at+1.005,Oo-.005,5.76),t>0){const h=(l,d,p,u,m)=>{const b=k=>[B(Ne,l-k,p-k),B(Ne,d+k,p-k),B(Ne,d+k,u+k),B(Ne,l-.012-k,u+k),B(Ne,l-.012-k,1.622),B(Ne,l-k,1.622)];let[M,w]=m[0],x=b(w);M>0&&e.painted.horizontal(x,M,!1);for(const[k,S]of m.slice(1)){const T=b(S);for(let A=0;A<x.length;A++){const z=(A+1)%x.length,[P,_]=x[A],[Z,ee]=x[z],[$,U]=T[z],[ce,de]=T[A];e.painted.quad([Z,M,ee],[P,M,_],[ce,k,de],[$,k,U])}M=k,x=T}e.painted.horizontal(x,M)};h(-.309,.035,at-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,at-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const f=l=>{const d=Math.max(0,l)*Math.PI/56,p=Math.max(0,l-6)/10,u=-.308+.033*p,m=.018-.033*p,b=at-.07+.033*p,M=at+.076;return[[u,b],[m,b],[m,M],[u-.019,M],[u-.019,1.648],[u,1.648]].map(([w,x])=>{const[k,S]=B(Ne,w,x*Math.cos(d));return[k,l<0?.91:1.72+x*Math.sin(d),S]})};let c=f(-1);const i=(l,d)=>{const[p,u,m,b,M,w]=l;d?(e.painted.quad(p,u,m,w),e.painted.quad(w,m,b,M)):(e.painted.quad(w,m,u,p),e.painted.quad(M,b,m,w))};i(c,!0);for(let l=0;l<=16;l++){const d=f(l);for(let p=0;p<d.length;p++){const u=(p+1)%d.length;e.painted.quad(c[u],c[p],d[p],d[u])}c=d}i(c,!1);continue}n(e.painted,-.32,.035,at-.115,o+.018,0,.74),n(e.painted,-.33,.048,at-.126,o+.028,.74,.776)}}class wo{constructor(o,s,a=!0){Ae(this,"mats",[]);Ae(this,"cols",[]);this.geo=o,this.mat=s,this.cast=a}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new Va(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)s.setMatrixAt(a,this.mats[a]),s.setColorAt(a,this.cols[a]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function Pn(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],a=[],t=[];for(const[h,f]of o)s.push(h,f,-Math.abs(h)*.35),a.push(h/e+.5,f),t.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const n=new Ao;return n.setAttribute("position",new k0(s,3)),n.setAttribute("normal",new k0(t,3)),n.setAttribute("uv",new k0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function wa(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],t=[];for(const[h,f]of s)a.push(h,f,-Math.abs(h)*o-f*f*.12),t.push(h/e+.5,f);const r=[];for(let h=1;h<s.length-1;h++)r.push(0,h,h+1);const n=new Ao;return n.setAttribute("position",new k0(a,3)),n.setAttribute("uv",new k0(t,2)),n.setIndex(r),n.computeVertexNormals(),n}function xa(e=3){const o=[],s=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,l=1-Math.abs(i)*.3,d=n+i*.55;f.push([Math.cos(d)*l,Math.sin(d)*l,.25+Math.abs(i)*.1])}for(const c of f)o.push(c[0],c[2],c[1]),s.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<f.length-1;c++)a.push(h,h+c,h+c+1)}const t=new Ao;return t.setAttribute("position",new k0(o,3)),t.setAttribute("uv",new k0(s,2)),t.setIndex(a),t.computeVertexNormals(),t}function z2(e=22,o=.75){const s=[],a=[],t=[],n=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),t.push(n,n+1,n+2,n,n+2,n+3);for(let f=0;f<e;f++){const c=(f/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),l=Math.cos(c),d=o*(.94+.06*Math.cos(8.4*f)),p=s.length/3,u=b=>-b*b*(.14+.04*Math.sin(4*f))*(.6+Math.abs(c)),m=4;for(let b=0;b<=m;b++){const M=b/m,w=M*d,x=[.003,.021,.018,.014,.004][b],k=i*w,S=.55+l*w,T=u(M)+Math.abs(i)*.05*M;s.push(k-l*x,S+i*x,T,k,S,T+x*.52,k+l*x,S-i*x,T-x*.15),a.push(0,M,.5,M,1,M)}for(let b=0;b<m;b++)for(let M=0;M<2;M++){const w=p+b*3+M;t.push(w,w+1,w+4,w,w+4,w+3)}}const h=new Ao;return h.setAttribute("position",new k0(s,3)),h.setAttribute("uv",new k0(a,2)),h.setIndex(t),h.computeVertexNormals(),h}function S2(e=2.6,o=34){const s=[],a=[],t=[],r=c=>new R(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=s.length/3;for(let l=0;l<=14;l++){const d=l/14,p=r(d),u=.035*(1-d*.8);s.push(p.x-u,p.y+.01,p.z,p.x+u,p.y+.01,p.z),a.push(.45,d,.55,d)}for(let l=0;l<14;l++){const d=i+l*2;t.push(d,d+1,d+3,d,d+3,d+2)}}const h=new R(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,l=r(i),d=n(i);for(const p of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new R(p*.78,.3-i*.35,0).addScaledVector(d,.5).normalize(),b=s.length/3,M=3;for(let w=0;w<=M;w++){const x=w/M,k=l.clone().addScaledVector(m,u*x).addScaledVector(h,-.22*u*x*x),S=.042*(1-x*.75);s.push(k.x-d.x*S,k.y-d.y*S,k.z-d.z*S,k.x+d.x*S,k.y+d.y*S+.004,k.z+d.z*S),a.push(0,x,1,x)}for(let w=0;w<M;w++){const x=b+w*2;t.push(x,x+1,x+3,x,x+3,x+2)}}}const f=new Ao;return f.setAttribute("position",new k0(s,3)),f.setAttribute("uv",new k0(a,2)),f.setIndex(t),f.computeVertexNormals(),f}const Ws=new j0,$n=new as,Rs=new Fr,cn=new R,ln=new R;function ot(e,o,s,a,t,r,n,h,f){Rs.set(t,r,n,"YXZ"),$n.setFromEuler(Rs),cn.set(o,s,a),ln.set(h,h,h),Ws.compose(cn,$n,ln),e.add(Ws,f)}function Mt(e,o=0){return o===1?new et(v(e,.04,.075),v(e,.12,.2),v(e,.03,.055)):o===2?new et(v(e,.09,.15),v(e,.18,.27),v(e,.045,.08)):new et(v(e,.05,.11),v(e,.15,.27),v(e,.03,.065))}function Vo(e){return new et(v(e,.55,.78),v(e,.015,.05),v(e,.2,.36))}function k2(e,o,s,a,t=[]){const r=new go;r.name="foliage";const n=qe(20261212),h=new wo(Pn(),e.leaves),f=new wo(Pn(.55),e.leaves),c=new wo(Pn(.7),e.leaves),i=new wo(xa(3),e.bracts),l=new wo(xa(5),e.bracts,!1),d=new wo(z2(),e.fronds),p=new wo(S2(),e.fronds),u=new wo(wa(.16),e.fronds),m=new wo(wa(.05,.2),e.leaves,!1),b=[],M=[],w=new wo(xa(3),e.bracts,!1),x=new wo(Pn(.5),e.bark,!1),k=new wo(wa(.035,.15),e.leaves,!0),S=qe(4242),T=new Tt,A=[],z=[],P=[],_=[],Z=[],ee=[],$=Math.max(.3,s),U=(g,y,D,q,E,G,I,W,F=A)=>{const C=Math.hypot(q-g,E-y,G-D),H=new co(W,I,C,7,1,!0);H.translate(0,C/2,0);const ae=new R(q-g,E-y,G-D).normalize();H.applyQuaternion(new as().setFromUnitVectors(new R(0,1,0),ae)),H.translate(g,y,D),F.push(H)},ce=(g,y)=>.055*Math.sin(18*g.x+13*g.y+22*g.z+y),de=(g,y,D,q,E)=>{const G=new zo(q,q>.3?2:1),I=G.getAttribute("position");for(let W=0;W<I.count;W++){const F=new R().fromBufferAttribute(I,W),C=1+ce(F,g);I.setXYZ(W,F.x*C,F.y*C*E,F.z*C)}G.translate(g,y,D),b.push(G)},he=(g,y,D,q,E,G,I=h,W=.09,F,C=n)=>{de(g,y,D,q*.94,.85);const H=Math.round(E*$);for(let ae=0;ae<H;ae++){const K=C()*2-1,O=C()*Math.PI*2,X=q*(.79+.14*Math.cbrt(C())),V=Math.sqrt(1-K*K)*Math.cos(O),se=Math.sqrt(1-K*K)*Math.sin(O),Y=g+V*X,re=y+K*X*.85,fe=D+se*X;if(!(re<.02))if(F&&C()<F.frac)ot(F.sc,Y,re,fe,C()*6,C()*6,C()*6,F.size*v(C,.7,1.3),F.col());else{const Q=Math.atan2(V,se);ot(I,Y,re,fe,Math.acos(Math.max(-1,Math.min(1,K)))+v(C,-.5,.5),Q+v(C,-.6,.6),v(C,-.6,.6),W*v(C,.75,1.25),Mt(C,G))}}};for(const g of t){const y=g.hall?uo([h.mats,h.cols,b]):void 0;he(g.x,g.y,g.z,g.r,Math.round(g.n*1.6),1,h,.092,g.flower==="red"?{col:()=>new et(.72,v(n,.01,.05),.03),frac:.14,sc:l,size:.032}:void 0),y==null||y()}const j=qe(2520),J=(g,y,D,q,E,G,I,W)=>{const F=Xe+(q+D)/2,[C,H]=B(Ne,g,y),ae=Xe+D+.04;U(C,Xe+(g===8.25?.43:.28),H,C,ae,H,.029,.019);for(const Y of[-1,1]){const[re,fe]=B(Ne,g+E*Y*.45,y+G*Y*.4);U(C,ae,H,re,F,fe,.017,.007)}const K=new zo(1,4),O=K.getAttribute("position"),X=Y=>Math.sign(Y)*Math.pow(Math.abs(Y),g===8.25?.72:.51);for(let Y=0;Y<O.count;Y++){const re=O.getX(Y),fe=O.getY(Y),Q=O.getZ(Y),ye=Math.sin(re*7+fe*6+Q*5+g*y),ue=g===8.25?1+.095*ye+.075*Math.cos(10*Q-5*re+y)+.08*fe:1+.047*ye,[xe,ve]=B(Ne,g+X(re)*E*ue,y+I*fe+X(Q)*G*ue*(.94+.1*fe));O.setXYZ(Y,xe,F+(X(fe)*ue+I*Q*2)*(q-D)/2,ve)}K.computeVertexNormals(),b.push(K);const V=new R,se=new R;for(let Y=0;Y<W*$;Y++){const re=Math.floor(j()*O.count/3)*3;V.fromBufferAttribute(O,re).lerp(se.fromBufferAttribute(O,re+1),j()),V.lerp(se.fromBufferAttribute(O,re+2),j()**2);const fe=Math.atan2(V.x-C,V.z-H)+v(j,-.85,.85),Q=Math.PI/2-(V.y-F)*1.8+v(j,-.7,.7),ye=Rt.smoothstep((V.y-F)/(q-D),.11,.46),ue=Mt(j,1).multiplyScalar(v(j,.55,1.22)+(V.y-F)*.45);g===8.25&&ue.multiplyScalar(.57+.23*ye),ue.multiply(new et(.71+1.85*ye,.77+1.21*ye,.78+.24*ye)),ot(h,V.x,V.y,V.z,Q,fe,j()*6.28,v(j,.055,Y%9===0?.19:.12),ue)}};J(8.25,-1,.49,1.36,.41,.42,-.065,1450),J(8.25,1,.47,1.16,.42,.47,.087,1450),J(9.55,-.91,.34,1.22,.72,.31,-.02,1300),J(10.08,.92,.35,1.37,.73,.37,.02,1550),J(11.15,-.93,.35,1.36,.73,.3,.015,1300),J(11.55,.94,.35,1.48,.68,.36,-.03,1500);const te=qe(2202),[je,Me]=B(Ne,9.66,-.94),lt=Xe+1.99,[Ct,Ot]=B(Ne,9.636,-.93);U(Ct,Xe+.28,Ot,je,lt,Me,.055,.034);const i0=new q1(1,1,1,9),u0=i0.getAttribute("position");for(let g=0;g<u0.count;g++){const y=Math.floor(g/2)/9;u0.setXYZ(g,u0.getX(g)*.043*(1-y**3),.26*y-1.06*y*y,.45*(1-(1-y)**2))}i0.computeVertexNormals();const p0=new wo(i0,e.fronds),g0=qe(2519);for(let g=0;g<86;g++){const y=g%5===0,D=y?v(g0,-1.65,-1.16):v(g0,-.41,.18),q=g*2.4,E=v(g0,-.42,.42),G=y?v(g0,.39,.69):v(g0,.7,1.14),W=-(Ne.cx*Math.sin(q)+Ne.cz*Math.cos(q))*(.45*Math.cos(D)-.8*Math.sin(D)),F=(D0.hw-.97)/Math.max(.01,W);ot(p0,je,lt,Me,D,q,E,Math.min(G,F),Mt(g0,2).multiplyScalar(v(g0,.32,1.02)))}for(let g=0;g<290;g++)te();for(const g of[-1,1]){const[y,D]=B(Ne,g<0?11.15:11.55,g*.94),q=Xe+2.44;U(y,Xe+.25,D,y,q,D,.046,.025);for(let E=0;E<8;E++){const G=E===0,I=v(te,10,12.8),W=g*v(te,.23,1),F=v(te,3.24,3.61),[C,H]=G?B(Ne,g<0?10.48:11.06,g<0?-.17:.09):B(Ne,I,W),ae=G?g<0?3.5:3.38:F;U(y,q,D,C,ae,H,.021,.006),he(C,ae,H,v(te,.24,.43),240,2,h,.12,{col:()=>Vo(te),frac:.027,sc:i,size:.054},te)}}const l0=qe(2521);for(const g of[-1,1]){const[y,D]=B(Ne,g<0?11.15:11.55,g*.94),[q,E]=B(Ne,g<0?10.35:10.83,g*.17),G=Xe+2.75;U(y,Xe+2.44,D,q,G,E,.018,.009);for(let I=0;I<7;I++){const W=.22+.13*I,F=[y+(q-y)*W,G-.31*(1-W),D+(E-D)*W],C=g<0?10.5:11,[H,ae]=B(Ne,C+v(l0,-.32,.32),g*(.64-.79*W+v(l0,-.14,.14))),K=v(l0,2.82,3.13);U(...F,H,K,ae,.008,.002);for(let O=0;O<56*$;O++){const X=v(l0,.18,1);ot(h,F[0]+X*(H-F[0]),F[1]+X*(K-F[1]),F[2]+X*(ae-F[2]),v(l0,.3,2.95),O*2.4,l0()*6.28,v(l0,.068,.145),Mt(l0,2).multiplyScalar(v(l0,.7,1.65)))}}}for(const g of[-1,1]){const y=U0.a0+(g<0?1.7:1.1),[D,q]=B(Ne,y,g*(U0.path+.14)),E=Xe+.49;U(D,Xe,q,D,E,q,.032,.019);for(let G=0;G<5;G++){const[I,W]=B(Ne,y+v(te,-.35,.35),g*v(te,.5,1.02)),F=E+v(te,.08,g<0?.86:.49);U(D,E,q,I,F,W,.014,.005),he(I,F,W,v(te,.18,.32),118,2,h,.115,void 0,te)}}const M0=qe(3164),{from:S0,to:K0}=O0.lane,q0=f0(K0,[K0[0]-S0[0],K0[1]-S0[1]]),R0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],eo=[];for(const[g,[y,D,q,E]]of R0.entries()){const[G,I]=B(q0,-y,D),W=q+v(M0,-.04,.04);U(G,0,I,G,W,I,.078,.055);const F=g===1||g===3;if(F){eo.push(new R(G,W,I));const C=new Lr(.055,7,-Math.PI/2);A.push(C.rotateX(-Math.PI/2).translate(G,W,I))}for(let C=0;C<19;C++){const H=(C<6?.15:.66)+M0()*.61,ae=E*v(M0,.64,1.04),K=Mt(M0,2);F&&K.multiplyScalar(C<6?.71:.52),ot(d,G,W,I,-H,2.4*C+g,.19*Math.sin(3*g+C),ae,K)}}const $0=qe(28002967);for(const{x:g,y,z:D}of eo){const q=$0()*Math.PI*2;for(let E=0;E<24;E++){const G=E/23,I=1.07+1.43*G+v($0,-.18,.18),W=q+2.4*E+v($0,-.24,.24),F=v($0,-.5,.5),C=v($0,.33,.435),H=Mt($0,2).multiplyScalar(v($0,.37,.65));H.r*=1+.37*G,ot(d,g,y,D,-I,W,F,C,H)}}const it=2*Vn.length*3*32;for(let g=0;g<it*5;g++)M0();const Kt=new Float32Array(u.geo.getAttribute("position").count);u.geo.setAttribute("aSeed",new za(Kt.fill(it),1));const _t=e1.trees[0],[h0,e0]=_t.point,B0=uo([h.mats,h.cols,b]);he(h0,1.65,e0,.65,820,1,h,.08),B0(),Z.push({x:h0,z:e0,r:.14});const b0=(g=!1)=>uo([...[h,f,c,i,l,d,p,u,m,w,x,k].flatMap(y=>[y.mats,y.cols]),...g?[]:[Z,ee],b,M,A,P,_,T.idx]),ft=f0(y0.origin,y0.along),N=o.beds;let ne,me=!1,le=!1,be=!1;for(let g=0;g<N.length;g++){const y=N[g];if(y.width<.3)continue;const[D,q]=rt(L0,y.x,y.z),E=D>.7&&D<2.2&&q<0&&q>-1.55,[G,I]=rt(Ne,y.x,y.z),W=y.lane==="elena-north"&&Math.abs(G+2.86)<.12&&Math.abs(I)<2.42,[F,C]=rt(ft,y.x,y.z),H=y.lane==="cervantes"&&Math.abs(F-.72)<.1&&Math.abs(C+.6)<.1,ae=y.lane==="cervantes"&&Math.abs(F+1.08)<.1&&Math.abs(C+.6)<.1,K=Math.abs(q+1.643)<.04,O=y.lane==="cervantes"&&Math.abs(D-1.44)<.04&&(K||Math.abs(q+2.243)<.04),[X,V]=rt(st,y.x,y.z),se=y.lane==="cervantes"&&X>-7.91&&X<-4.59&&Math.abs(V-1.397)<.01;se&&(me=!0);const Y=y.lane==="cervantes"&&X>-7.31&&X<-3.98&&Math.abs(V+1.403)<.01;Y&&(le=!0);const re=y.lane==="cervantes"&&X>-8.51&&X<-7.85&&Math.abs(V+1.404)<.01;re&&(be=!0);const fe=se||Y||re?uo([b,h.mats,h.cols,c.mats,c.cols,l.mats,l.cols,u.mats,u.cols,k.mats,k.cols]):O?uo([b,h.mats,h.cols,l.mats,l.cols]):H||ae?uo([b,M,h.mats,h.cols,l.mats,l.cols]):W?b0(!0):y.lane==="cervantes"&&(E||Sa(y.x,y.z))?b0():void 0,ye=y.lane==="cervantes"&&Math.abs(C+.6)<.1&&F>-1.8&&F<-1.4?uo([b,M,h.mats,h.cols,l.mats,l.cols]):void 0,ue=N[g-1];ue&&ue.lane===y.lane&&Math.hypot(ue.x-y.x,ue.z-y.z)<.9;const xe=Math.floor(y.s/6.5)+(y.nx>0?100:0),ve=qe(xe*7919+y.lane.length*31)(),_e=y.width,Ye=y.lane==="elena-north"&&y.nx<0&&y.s>28&&y.s<30,Qe=h.mats.length,tt=l.mats.length,kt=u.mats.length,yt=Ye?uo([b,h.mats,h.cols,l.mats,l.cols,u.mats,u.cols]):void 0;let Ft=0;{const We=Math.min(.42,_e*.55),nt=[new et(.85,.8,.72),new et(.75,.22,.42),new et(.45,.3,.75),new et(.9,.55,.08)][Math.floor(qe(xe*31+7)()*4)];_e>.8&&g%3===1&&he(y.x,.45,y.z,Math.min(.5,_e*.4),180,0,h,.08),he(y.x,.18,y.z,We,150,0,h,.07,{col:()=>nt.clone().multiplyScalar(v(n,.8,1.1)),frac:.16,sc:l,size:.026}),y.lane==="cervantes"&&Math.abs(X+3.399)<.01&&Math.abs(V+1.402)<.01&&(ne=b[b.length-1])}{const We=y.lane==="garden"?Xe:0,nt=-y.nz,ct=y.nx;if(g%2===0&&_e>.35){const At=new In(1,12,6,0,Math.PI*2,0,Math.PI/2);At.scale(Math.min(.6,_e*.6),.2+.06*S(),.45),At.rotateY(Math.atan2(y.nx,y.nz)),At.translate(y.x,We+.08,y.z),M.push(At);const Dt=qe(g*977+xe)();if(Dt<.5){const s0=Math.min(.62,_e*.5)*v(S,.85,1.15);he(y.x,We+.14+s0*.75,y.z,s0,560,0,h,.095,S()<.35?{col:()=>new et(.9,.86,.8),frac:.06,sc:l,size:.02}:void 0,S),Ye&&Math.abs(y.s-29.25)<.1&&(Ft=4*Math.round(560*Math.sqrt($)))}else if(Dt<.72){const s0=Dt>.56,o0=Math.round(120*$);for(let n0=0;n0<o0;n0++){const Zt=S()*Math.PI*2,Ht=Math.sqrt(S())*Math.min(.32,_e*.4),Wt=y.x+Math.cos(Zt)*Ht,d0=y.z+Math.sin(Zt)*Ht,x0=v(S,.5,.9)*(1-Ht*.8),$t=new et(v(S,.12,.2),v(S,.2,.28),v(S,.12,.18));ot(k,Wt,We+.1,d0,v(S,-.35,.35)+(Ht>.2?.2:0),S()*6.3,v(S,-.3,.3),x0,$t),s0&&S()<.45&&ot(l,Wt+v(S,-.03,.03),We+.1+x0*.95,d0+v(S,-.03,.03),S()*6,S()*6,S()*6,.022,new et(v(S,.32,.42),v(S,.2,.26),v(S,.62,.78)))}}else{for(let o0=0;o0<16;o0++){const n0=o0/16*Math.PI*2+S()*.3,Zt=o0<5?v(S,.15,.4):v(S,.6,1.15),Ht=new et(v(S,.17,.22),v(S,.26,.32),v(S,.22,.27));ot(u,y.x,We+.16,y.z,-Zt,n0,0,v(S,.75,1),Ht)}Z.push({x:y.x,z:y.z,r:.3})}}const pt=Math.round(v(S,2,6)*$);for(let At=0;At<pt;At++){const Dt=_e/2+.16+Math.pow(S(),2)*.4,s0=v(S,-.35,.35),o0=y.x-y.nx*Dt+nt*s0,n0=y.z-y.nz*Dt+ct*s0;S()<.7?ot(w,o0,We+.004,n0,-Math.PI/2+v(S,-.2,.2),S()*6.3,0,v(S,.025,.04),Vo(S)):ot(x,o0,We+.006,n0,-Math.PI/2+v(S,-.25,.25),S()*6.3,0,v(S,.05,.08),new et(v(S,.45,.6),v(S,.3,.4),v(S,.12,.18)))}}if(ve<.2){const We=.75+.35*qe(xe*13)(),nt=new ko(.62,We,Math.min(_e,.95)*.9);nt.lookAt(new R(y.nx,0,y.nz)),nt.translate(y.x,We/2,y.z),b.push(nt);const ct=340;for(let pt=0;pt<ct*$;pt++){const At=n(),Dt=v(n,-.3,.3),s0=Math.min(_e,.95)*.45,o0=At<.35?v(n,-s0,s0):(At<.7?-1:1)*(s0-.002),n0=y.x-y.nz*Dt+y.nx*o0,Zt=y.z+y.nx*Dt+y.nz*o0,Ht=At<.35?We-.002:v(n,.05,We);ot(f,n0,Ht,Zt,v(n,-1.5,1.5),n()*6.3,v(n,-1,1),.065*v(n,.8,1.2),Mt(n,1))}}else if(ve<.62){if(g%2===0){const We=Math.min(.55,_e*.55),nt=ve<.52;he(y.x,We*.95,y.z,We,160,0,h,.07,nt?{col:()=>new et(v(n,.3,.4),v(n,.45,.55),v(n,.75,.9)),frac:.22,sc:l,size:.018}:{col:()=>new et(.75,v(n,.02,.06),.04),frac:.08,sc:l,size:.025})}}else if(ve<.8){if(g%2===0){const We=Math.round(16*$);for(let nt=0;nt<We;nt++){const ct=n()*Math.PI*2,pt=v(n,.3,1.1);ot(c,y.x+v(n,-.2,.2),v(n,.05,.3),y.z+v(n,-.2,.2),-pt,ct,0,v(n,.22,.38),Mt(n,0))}}}else if(ve<.88&&g%6===0&&_e>.6){for(let We=0;We<3;We++){const nt=We/3*Math.PI*2+n(),ct=v(n,.38,.5);he(y.x+Math.cos(nt)*.22,ct*.95+v(n,0,.25),y.z+Math.sin(nt)*.22,ct,200,0,h,.075,{col:()=>new et(.9,.86,.78),frac:.05,sc:l,size:.02})}Z.push({x:y.x,z:y.z,r:.35})}else he(y.x,.18,y.z,.3,90,0,h,.07);if(yt){const We=h.mats.length-Qe,nt=l.mats.length-tt,ct=u.mats.length-kt;yt();const pt=2461+Math.round(y.s*100),At=qe(pt),Dt=qe(pt+3172),s0=($t,Xt,T0)=>new R(y.x+y.nz*$t+y.nx*(Xt-1.45),T0,y.z-y.nx*$t+y.nz*(Xt-1.45)),o0=($t,Xt,T0,G0)=>(U($t.x,$t.y,$t.z,Xt.x,Xt.y,Xt.z,T0,G0),Xt),n0=Ft?.738:y.s>29?.623:y.s<28.4?.527:.397,Zt=s0(0,1.275,0),Ht=o0(Zt,s0(.018,1.275,n0*.46),.023,.015),Wt=[],d0=Ft?8:4;for(let $t=0;$t<d0;$t++){const Xt=$t*2.4+.5,T0=o0(Ht,s0(.177*Math.cos(Xt),1.247+.101*Math.sin(Xt),n0*v(At,.61,.86)),.011,.006);for(let G0=0;G0<(Ft?5:4);G0++){const Y0=Xt+v(At,-1.08,1.08),Wo=G0===0?v(At,.282,.365):n0*v(At,.76,1.04),Zo=s0(v(At,.226,.344)*Math.cos(Y0),1.232+v(At,.112,.169)*Math.sin(Y0),Wo);Wt.push([T0,o0(T0,Zo,.004,.0015)])}}const x0=new R;for(const[$t,Xt]of[[h,We],[f,Ft],[l,nt]])for(let T0=0;T0<Xt;T0++){const[G0,Y0]=Wt[T0%Wt.length],Wo=$t===l;x0.lerpVectors(G0,Y0,v(Dt,Wo?.85:.14,1));const Zo=x0.y>n0*.85&&Dt()<.36,Eo=Mt(Dt,Zo?2:1).multiplyScalar(v(Dt,.63,1.31));Eo.r*=1.57,Eo.b*=.82;const ta=Wo?.021:v(Dt,.063,.113);ot($t,x0.x,x0.y,x0.z,v(Dt,.34,2.22),T0*2.4,v(Dt,-.93,.93),ta,Eo)}for(let $t=0;$t<ct;$t++){const Xt=Mt(Dt,2).multiplyScalar(v(Dt,.88,1.67));Xt.r*=1.48,ot(u,Zt.x,.198,Zt.z,-v(Dt,.27,.94),$t*2.4,0,v(Dt,.165,.238),Xt)}}if(ye){ye();const We=qe(25392463),nt=qe(24632539),ct=(Ht,Wt,d0)=>{const[x0,$t]=B(ft,Ht,Wt);return new R(x0,d0,$t)},pt=new ko(2,2,2,12,9,6).toNonIndexed(),At=pt.getAttribute("position"),Dt=new R,s0=new R;for(let Ht=0;Ht<At.count;Ht++){Dt.fromBufferAttribute(At,Ht),s0.copy(Dt).clampScalar(-.73,.73),Dt.sub(s0).setLength(.27).add(s0);const{x:Wt,y:d0,z:x0}=Dt,Xt=.356+(1.125-.071*Wt+.029*Math.sin(6*Wt+2*x0)+.015*Math.sin(13*Wt-4*x0)-.356)*(.5+.5*d0),T0=Rt.smoothstep(Xt,.51,.67),G0=-.872+.153*x0+T0*(.061*x0-.055+.013*Math.sin(8*Wt+5*d0)),Y0=ct(-2.074+.49*Wt+.008*Math.sin(5*d0+3*x0),G0,Xt);At.setXYZ(Ht,Y0.x,Y0.y,Y0.z)}pt.computeVertexNormals(),b.push(pt);const o0=new Mo,n0=new R,Zt=new R;for(let Ht=0;Ht<At.count;Ht+=3){o0.setFromAttributeAndIndices(At,Ht,Ht+1,Ht+2).getNormal(n0);const d0=-(n0.x*ft.cx+n0.z*ft.cz)<-.65?530:2450,x0=Math.floor(o0.getArea()*d0*Math.sqrt($)+We());for(let $t=0;$t<x0;$t++){if(Zt.lerpVectors(o0.a,o0.b,We()).lerp(o0.c,1-Math.sqrt(We())),Zt.y<.54)continue;const Xt=Mt(We,1).multiplyScalar(v(We,.78,1.52)+.43*n0.y);Xt.r*=1.45,Xt.b*=.78;const T0=v(We,.038,.067)*Rt.smoothstep(Zt.y,.53,.613);ot(f,Zt.x,Zt.y,Zt.z,v(We,.25,2.7),We()*6.28,We()*6.28,T0,Xt)}}for(const Ht of[-1.76,-1.974,-2.21,-2.406]){const Wt=ct(Ht,-.473,.369),d0=ct(Ht-.03,-.527,.908);U(Wt.x,Wt.y,Wt.z,d0.x,d0.y,d0.z,.014,.008);for(let x0=0;x0<5;x0++){const $t=ct(Ht+v(nt,-.114,.106),v(nt,-.639,-.412),v(nt,1.102,1.316));U(d0.x,d0.y,d0.z,$t.x,$t.y,$t.z,.006,.002);for(let Xt=0;Xt<40*$;Xt++)Zt.lerpVectors(d0,$t,Math.sqrt(nt())),ot(h,Zt.x,Zt.y,Zt.z,v(nt,.18,2.4),Xt*2.4,nt()*6.28,v(nt,.045,.083),Mt(nt,2).multiplyScalar(v(nt,.73,1.37)));if(x0%2===0)for(let Xt=0;Xt<5;Xt++)Zt.lerpVectors(d0,$t,v(nt,.91,1)),ot(l,Zt.x,Zt.y,Zt.z,nt()*3,Xt*2.4,nt()*6.28,v(nt,.016,.026),new et(.39,.51,.92))}}}if(fe==null||fe(),O){const We=qe(K?22652539:25392265),nt=new zo(1,3),ct=nt.getAttribute("position"),pt=Wt=>Math.sign(Wt)*Math.pow(Math.abs(Wt),.69);for(let Wt=0;Wt<ct.count;Wt++){const d0=pt(ct.getX(Wt)),x0=pt(ct.getY(Wt)),$t=pt(ct.getZ(Wt)),Xt=.013*Math.sin(10*$t+4*d0)+.009*Math.cos(9*d0-3*$t),T0=(K?.248-.094*$t:.435-.047*$t)+Xt,G0=K?-.122+$t*.198:$t*.368,Y0=K?-.012:.096,[Wo,Zo]=B(L0,D+d0*((K?.327:.389)+Xt),q+G0);ct.setXYZ(Wt,Wo,Y0+(.5+.5*x0)*(T0-Y0),Zo)}nt.computeVertexNormals(),b.push(nt);const At=new Mo,Dt=new R,s0=new R,o0=new R,n0=new R,Zt=new R,Ht=new j0;for(let Wt=0;Wt<ct.count;Wt+=3){At.setFromAttributeAndIndices(ct,Wt,Wt+1,Wt+2).getNormal(Dt);const d0=-Dt.x*L0.ax-Dt.z*L0.az,x0=Math.floor(2350*Math.sqrt($)*At.getArea()*Math.max(.12,d0,.88*Dt.y)+We());for(let $t=0;$t<x0;$t++){if(s0.lerpVectors(At.a,At.b,We()).lerp(At.c,1-Math.sqrt(We())),s0.y<(K?.124:.185))continue;o0.set(0,1,0),Math.abs(Dt.y)>.94&&o0.set(1,0,0),o0.cross(Dt).normalize().applyAxisAngle(Dt,We()*6.28).addScaledVector(Dt,v(We,.31,1.03)).normalize(),n0.crossVectors(o0,Dt).normalize().applyAxisAngle(o0,v(We,-.68,.68)),Ht.makeBasis(n0,o0,Zt.crossVectors(n0,o0));const Xt=Mt(We,2).multiplyScalar(v(We,1.05,1.93)+.55*Math.max(0,Dt.y));Xt.r*=1.38,Xt.b*=.71;const[,T0]=rt(L0,s0.x,s0.z),G0=Math.min(v(We,.048,.076),.82*(-1.53-T0));f.add(Ht.scale(Zt.set(1.18*G0,G0,G0)).setPosition(s0),Xt)}}}}if(me){const g=qe(24632539),y=new ko(2,2,2,22,8,6).toNonIndexed(),D=y.getAttribute("position"),q=new R,E=new R;for(let C=0;C<D.count;C++){q.fromBufferAttribute(D,C),E.copy(q).clampScalar(-.73,.73),q.sub(E).setLength(.27).add(E);const{x:H,y:ae,z:K}=q,O=Rt.smoothstep(-H,.53,1),X=O*(1.075-.148*ae*ae-.079*K*K),se=.36+(1.22-.032*H+.047*Math.sin(6*H+1.8*K)+.026*Math.sin(14*H-3*K)-O*(.188+.039*Math.sin(14*H+2*K))-.36)*(.5+.5*ae),Y=Rt.smoothstep(se,.515,.695),re=1.172+.202*K+Y*(.043*K-.036+.018*Math.sin(9*H+4*ae)),[fe,Q]=B(st,-5.55+1.285*H-X,re);D.setXYZ(C,fe,se,Q)}y.computeVertexNormals(),b.push(y);const G=new Mo,I=new R;for(let C=0;C<D.count;C+=3){G.setFromAttributeAndIndices(D,C,C+1,C+2).getNormal(I);const ae=-I.x*st.cx-I.z*st.cz<-.6?320:1900,K=Math.floor(ae*G.getArea()*Math.sqrt($)+g());for(let O=0;O<K;O++){if(q.lerpVectors(G.a,G.b,g()).lerp(G.c,1-Math.sqrt(g())),q.y<.528)continue;const X=Mt(g,2).multiplyScalar(v(g,.63,1.31)+.26*I.y);X.b*=.76;const V=v(g,.042,.074)*Rt.smoothstep(q.y,.52,.61);ot(f,q.x,q.y,q.z,v(g,.24,2.58),g()*6.28,g()*6.28,V,X)}}const W=qe(28002463),F=qe(24552463);for(const C of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[H,ae]=B(st,C,1.56),[K,O]=B(st,C+.026,1.48),X=.18*Rt.smoothstep(-C,6.6,7.76),V=1.018-X;U(H,.364,ae,K,V,O,.016,.009);for(let se=0;se<5;se++){const[Y,re]=B(st,C+v(W,-.145,.114),v(W,1.34,1.56)),fe=v(W,1.23,1.446)-X;U(K,V,O,Y,fe,re,.006,.002);for(let Q=0;Q<Math.round(31*$);Q++){const ye=Math.sqrt(F());ot(h,K+ye*(Y-K),V+ye*(fe-V),O+ye*(re-O),v(F,.2,2.41),Q*2.4,F()*6,v(F,.041,.079),Mt(F,2))}if(se===1||se===4)for(let Q=0;Q<4;Q++){const ye=C*11+se+Q*2.0944+v(W,-.22,.22),ue=Q===3?.006:.03,xe=v(W,.022,.038)+(Q===3?.025:0),ve=ue*Math.cos(ye),_e=ue*Math.sin(ye)-.014,Ye=ve*st.ax+_e*st.cx,Qe=ve*st.az+_e*st.cz;U(Y,fe,re,Y+Ye,fe+xe,re+Qe,.0016,.001),ot(l,Y+Ye,fe+xe,re+Qe,Math.atan2(Math.hypot(Ye,Qe),xe),Math.atan2(Ye,Qe),0,v(W,.014,.019),new et(.37,.49,.85))}}}}const ge=g=>{const y=qe(g?22652455:25392464),D=new ko(2,2,2,g?14:30,7,6).toNonIndexed(),q=D.getAttribute("position"),E=new R,G=new R,I=V=>g?.387+.475*Math.exp(-(((V+8.49)/.337)**2))+.29*Math.exp(-(((V+7.86)/.265)**2)):.438+.43*Math.exp(-(((V+6.07)/.684)**2))+.391*Math.exp(-(((V+4.61)/.505)**2))+.078*Math.sin(5*V-1.58);for(let V=0;V<q.count;V++){E.fromBufferAttribute(q,V),G.copy(E).clampScalar(-.62,.62),E.sub(G).setLength(.38).add(G);const{x:se,y:Y,z:re}=E,fe=g?-8.185+.785*se:-5.635+1.96*se,Q=I(fe)+.041*Math.sin(8*fe+3*re)+.019*Math.cos(13*fe-7*re),ye=-.013+(.5+.5*Y)*(Q+.013),ue=-1.363+.294*re+.048*Math.sin(4*fe+Y)+.023*Math.sin(10*fe+4*Y)-.04*Y*Y,[xe,ve]=B(st,fe,ue);q.setXYZ(V,xe,ye,ve)}D.computeVertexNormals(),b.push(D);const W=new Mo,F=new R,C=new R,H=new R,ae=new R,K=new j0;for(let V=0;V<q.count;V+=3){W.setFromAttributeAndIndices(q,V,V+1,V+2).getNormal(F);const se=F.x*st.cx+F.z*st.cz,Y=g?Math.abs(F.x*st.ax+F.z*st.az):0,re=1730*Math.max(.125,se,.86*F.y,.84*Y),fe=Math.floor(W.getArea()*re*Math.sqrt($)+y());for(let Q=0;Q<fe;Q++){if(E.lerpVectors(W.a,W.b,y()).lerp(W.c,1-Math.sqrt(y())),E.y<.128)continue;C.set(0,1,0),Math.abs(F.y)>.94&&C.set(1,0,0),C.cross(F).normalize().applyAxisAngle(F,y()*6.28).addScaledVector(F,v(y,.29,1.19)).normalize(),H.crossVectors(C,F).normalize().applyAxisAngle(C,v(y,-.68,.68)),K.makeBasis(H,C,ae.crossVectors(H,C));const ye=v(y,.056,.092),ue=Mt(y,2).multiplyScalar(v(y,.85,1.57)+.43*F.y);ue.b*=.81,f.add(K.scale(ae.set(1.18*ye,ye,ye)).setPosition(E),ue)}}if(g)return;const O=qe(24642265),X=qe(22652464);for(const V of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[se,Y]=B(st,V,-1.402),[re,fe]=B(st,V+.023,-1.264),Q=.67*I(V);U(se,-.012,Y,re,Q,fe,.014,.008);for(let ye=0;ye<5;ye++){const ue=V+v(O,-.17,.16),[xe,ve]=B(st,ue,v(O,-1.325,-1.018)),_e=I(ue)+v(O,.02,.168);U(re,Q,fe,xe,_e,ve,.006,.002);for(let Ye=0;Ye<Math.round(24*$);Ye++){const Qe=Math.sqrt(X());ot(h,re+Qe*(xe-re),Q+Qe*(_e-Q),fe+Qe*(ve-fe),v(X,.18,2.24),Ye*2.4,X()*6,v(X,.046,.085),Mt(X,2).multiplyScalar(v(X,.91,1.57)))}if(ye===1||ye===4)for(let Ye=0;Ye<5;Ye++)ot(l,xe,_e,ve,O()*6,Ye*2.4,O()*6,v(O,.014,.025),new et(.75,v(O,.059,.153),.034))}}};le&&ge(!1),be&&ge(!0);const we=(g,y=z)=>{const D=new Hs(g.map(([H,ae,K])=>{const[O,X]=B(Ne,H,ae);return new R(O,K,X)})),q=D.getLength(),E=g.length*3,G=10,I=new dn(D,E,1,G),W=I.getAttribute("position"),F=I.getAttribute("normal"),C=new R;for(let H=0;H<=E;H++){const ae=H/E;D.getPointAt(ae,C);const K=D.getUtoTmapping(ae,ae*q)*(g.length-1),O=Math.min(g.length-2,Math.floor(K)),X=Rt.lerp(g[O][3],g[O+1][3],K-O);for(let V=0;V<=G;V++){const se=H*(G+1)+V,Y=X*(1+.075*Math.sin(6*Math.PI*V/G+3*ae));W.setXYZ(se,C.x+Y*F.getX(se),C.y+Y*F.getY(se),C.z+Y*F.getZ(se))}}return y.push(I),D},Ee=[],De=g=>we(g.map(([y,D,q,E])=>{const[G,I]=rt(Ne,h0+y,e0+D);return[G,I,q,E]}),Ee);De([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const Ge=[],L=(g,y,D,q)=>{const E=new zo(1,1),G=E.getAttribute("position");for(let I=0;I<G.count;I++){const W=G.getX(I),F=G.getZ(I),C=G.getY(I),H=q*(1+.08*Math.sin(5*W+3*F+12*g)+.06*Math.cos(6*F-4*C));G.setXYZ(I,h0+g+W*H,D+C*H*1.25,e0+y+F*H)}Ge.push(E),b.push(E)};L(.013,.014,1.605,.168);const oe=qe(23422540);for(let g=0;g<7;g++){const y=g*2.4,D=Math.sin(y),q=Math.cos(y);g<3&&De([[0,.006,.228,.028],[D*.075,q*.075,.119,.026],[D*.125,q*.125,.067,.009]]);const E=v(oe,1.17,1.39),G=.321+.029*Math.sin(2*y+.51)-.1*Math.max(0,D*st.cx+q*st.cz-.55),I=D*G+.042,W=q*G+.064;De([[.014,.01,.94+g*.015,.033],[D*.16,q*.16,1.033+g*.016,.021],[I,W,E,.008]]),L(I,W,E+.086,.143+.012*Math.cos(3*y))}const pe=1.432,Le=new zo(1,5).getAttribute("position");for(let g=0;g<Le.count;g++){const y=Le.getX(g),D=Le.getY(g),q=Le.getZ(g),E=.493+.027*Math.sin(10*y+4*q)+.022*Math.cos(13*q-7*D)-.063*D,G=Math.max(.459*D,-.28+.067*D);Le.setXYZ(g,h0+.061+y*E,pe+G,e0+.088+q*E)}const Be=new Mo,ze=new R,$e=new R,mt=Math.min(1,Math.sqrt(.5/$)),ht=new R,Vt=new R;for(let g=0;g<Math.round(650*$);g++){const y=3*Math.floor(oe()*Le.count/3);ht.fromBufferAttribute(Le,y).lerp(Vt.fromBufferAttribute(Le,y+1),oe()),ht.lerp(Vt.fromBufferAttribute(Le,y+2),1-Math.sqrt(oe()));const D=Math.atan2(ht.x-h0,ht.z-e0),q=Math.acos(Rt.clamp((ht.y-pe)/.48,-1,1)),E=ht.clone().add(new R(ht.x-h0,ht.y-pe,ht.z-e0).normalize().multiplyScalar(v(oe,.044,.103))),G=.6*Math.max(0,(E.x-h0)*st.cx+(E.z-e0)*st.cz-.21);E.x-=G*st.cx,E.z-=G*st.cz;let I=1/0;for(const C of Ge){const H=C.getAttribute("position");for(let ae=0;ae<H.count;ae+=3){Be.setFromAttributeAndIndices(H,ae,ae+1,ae+2).closestPointToPoint(E,ze);const K=ze.distanceToSquared(E);K<I&&(I=K,$e.copy(ze))}}E.sub($e).clampLength(0,.196).add($e),U($e.x,$e.y,$e.z,E.x,E.y,E.z,.0035,.0016,Ee);const W=oe()<.16,F=v(oe,.68,1.25);for(let C=0;C<4;C++){Vt.lerpVectors($e,E,.37+.21*C);const H=Mt(oe,2).multiplyScalar(F*(.56+C*.105));H.r*=1.46,H.b*=1.64,W&&C>=2?H.setRGB(.225,.063,.037).multiplyScalar(F):C===3&&oe()<.21&&H.multiplyScalar(1.64),ot(h,Vt.x,Vt.y,Vt.z,q*.46+v(oe,-.36,.35),D+(C%2?1:-1)*v(oe,.45,1.37),v(oe,-.8,.8),v(oe,.068,.106)*mt,H)}}const ie=qe(2538);for(let g=0;g<22;g++){const y=2.45-g*.228,[D,q]=B(Ne,-2.49+.01*y,y),E=v(ie,.275,.33);U(D,0,q,D,E,q,.022,.012,z),he(D,E,q,.166,91,1,f,.061,void 0,ie);const[G,I]=B(Ne,-3.18+.01*y,y);U(G,0,I,G,.145,I,.014,.007,z),he(G,v(ie,.135,.235),I,.17,48,1,h,.081,void 0,ie)}const Se=qe(22032),[Te,Re]=B(Ne,-2.96,.36);for(let g=0;g<8;g++){const y=v(Se,-3.05,-2.82),D=.045+g*.084,[q,E]=B(Ne,y,D),G=v(Se,.68,.85)-.28*Math.abs(D-.38);U(Te,0,Re,q,G,E,.017,.006,z);for(let I=0;I<3;I++){const W=.33+I*.23,[F,C]=B(Ne,y+v(Se,-.055,.078),D+v(Se,-.045,.045)),H=G*W+.105;U(Te+(q-Te)*W,G*W,Re+(E-Re)*W,F,H,C,.006,.002,z),he(F,H,C,v(Se,.112,.156),52,I===2?2:1,h,.084,void 0,ie)}}{((q,E,G,I,W)=>{for(let F=0;F<W*$;F++){const C=S()*E,ae=(S()<.5?-1:1)*(G-.03-Math.pow(S(),3)*.4),K=q.ox+q.ax*C+q.cx*ae,O=q.oz+q.az*C+q.cz*ae;S()<.62?ot(w,K,I+.006,O,-Math.PI/2+v(S,-.45,.45),S()*6.3,v(S,-.3,.3),v(S,.04,.065),Vo(S).multiplyScalar(v(S,.85,1.25))):ot(x,K,I+.012,O,-Math.PI/2+v(S,-.6,.6),S()*6.3,v(S,-.6,.6),v(S,.07,.11),new et(v(S,.42,.58),v(S,.28,.38),v(S,.1,.16)))}})(C0,oo,v0,Bt,64);const y=qe(60613);((q,E,G,I,W,F)=>{for(let C=0;C<F;C++){const H=v(y,E,G),K=(C%2===0?-1:1)*(I-v(y,.28,.8)),O=Math.round(v(y,7,15));for(let X=0;X<O;X++){const V=Math.pow(y(),.7)*v(y,.16,.32),se=y()*Math.PI*2,Y=H+Math.cos(se)*V*1.6,re=Math.max(-I+.22,Math.min(I-.22,K+Math.sin(se)*V)),fe=q.ox+q.ax*Y+q.cx*re,Q=q.oz+q.az*Y+q.cz*re;if(y()<.72)ot(w,fe,W+.006+X*4e-4,Q,-Math.PI/2+v(y,-.3,.3),y()*6.3,v(y,-.25,.25),v(y,.075,.11),Vo(y).multiplyScalar(v(y,1,1.3)));else{const ue=y()<.5?new et(v(y,.5,.62),v(y,.33,.42),v(y,.1,.15)):new et(v(y,.32,.42),v(y,.2,.26),v(y,.08,.12));ot(x,fe,W+.02,Q,-Math.PI/2+v(y,-.7,.7),y()*6.3,v(y,-.9,.9),v(y,.11,.16),ue)}}}})(C0,1,oo-.3,v0,Bt,3)}const Ve=(g,y,D)=>{const q=g<0,E=qe(q?2363:2974),G=qe(q?29742363:23632974),I=(H,ae,K)=>{const[O,X]=B(Jt,H,g*ae);return new R(O,K,X)},W=[],F=(H,ae,K,O=0)=>{U(H.x,H.y,H.z,ae.x,ae.y,ae.z,K,K*.72);for(let X=0;X<O;X++){const V=H.clone().lerp(ae,(X+v(E,.27,.99))/O),[se,Y]=rt(Jt,V.x,V.z),re=Y*g+v(E,-.133,.133),fe=!q&&V.y<2.64?Math.max(1.158,re):re,Q=Y*g<1.03,ye=se+v(E,-.095,.095),ue=I(!q&&fe>1.19?Math.min(ye,-.03):ye,fe,V.y+(Q?v(E,.108,.205):v(E,-.113,.154)));U(V.x,V.y,V.z,ue.x,ue.y,ue.z,.0034,.0014),W.push([V,ue,E()<.4&&ue.y>2.25])}return ae};if(q){const H=F(I(-.19,1.74,0),I(-.192,1.795,.52),.032),ae=F(H,I(-.203,1.65,1.07),.025),K=F(ae,I(-.201,1.32,1.32),.017),O=F(K,I(-.223,1.22,1.87),.013),X=F(O,I(-.11,1.31,2.285),.011),V=F(ae,I(-.207,1.914,1.56),.016),se=F(V,I(-.205,1.745,2.285),.013);F(se,I(.05,1.376,2.37),.009,8),F(se,I(.13,2.153,2.28),.008,7);const Y=F(X,I(.064,1.128,2.62),.01,6),re=F(Y,I(.241,1.462,2.435),.008,6);F(re,I(.277,1.124,2.205),.006,7),F(Y,I(-.021,1.345,2.788),.007,5);let fe=Y;for(const Q of[.932,.745,.556,.367,.178,-.011,-.2]){const ye=O0.gateway.top+.08-.145*(Q/.98)**2;fe=F(fe,I(.187+.012*Math.sin(Q*6),Q,ye+.009),.009,3),Q===.745&&F(fe,I(-.04,.572,2.873),.004,3)}}else{const H=F(I(-.191,1.43,0),I(-.192,1.356,.72),.023),ae=F(H,I(-.193,1.536,1.53),.018),K=F(ae,I(-.22,1.295,2.231),.013),O=F(K,I(.005,1.16,2.555),.011,8);F(O,I(.091,1.167,2.353),.008,5),F(O,I(.015,1.576,2.734),.009,6),F(O,I(.104,.909,2.682),.007,9),F(K,I(-.122,1.77,2.448),.008,6),F(K,I(.025,1.181,2.289),.007,6)}const C=new R;for(let H=0;H<y;H++){const[ae,K]=W[H%W.length];C.lerpVectors(ae,K,v(G,.086,1));const O=Mt(G,H%5?1:2).multiplyScalar(v(G,.62,1.28)),V=Math.abs(rt(Jt,C.x,C.z)[1])<1.06?v(G,.21,1.32):v(G,.36,2.6);ot(h,C.x,C.y,C.z,V,H*2.4,v(G,-.39,.39),v(G,.078,q?.139:.125),O)}for(let H=0;H<D;H++){const[ae,K,O]=W[H%W.length],X=O&&G()<.63;C.lerpVectors(ae,K,v(G,X?.73:.5,1));const V=X?new et(v(G,.26,.55),v(G,.012,.04),v(G,.17,.38)):Mt(G,1).multiplyScalar(v(G,.44,1));ot(i,C.x,C.y,C.z,G()*6,G()*6,G()*6,v(G,.021,X?.046:.037),V)}};for(const g of o.climbers){const y=g.q[0]-g.p[0],D=g.q[1]-g.p[1],q=Math.hypot(y,D);if(q<1)continue;const E=y/q,G=D/q,[I,W]=jo(...g.p),F=I>29&&I<29.6&&W<-1.7&&W>-2.1,C=I>8&&I<26.1&&Math.abs(W)<2.3||F?b0():void 0,[H,ae]=rt(Ne,...g.p),K=Math.hypot(H+3.384,ae-2.459)<.05&&Math.abs(q-17.1)<.05&&Math.abs(g.top-1.95)<.01,[O,X]=rt(L0,...g.p),V=Math.abs(O-1.205)<.02&&Math.abs(X+1.261)<.02,[se,Y]=rt(st,...g.p),re=Math.abs(se+8.048)<.01&&Math.abs(Y+1.904)<.01&&Math.abs(q-6)<.01,fe=Math.max(1,Math.floor(q/3.2));for(let Q=0;Q<fe;Q++){const ye=n()>.8&&g.base===void 0;if(ye&&!re)continue;const ue=ye?3.48:(Q+.5)*(q/fe)+(g.base===void 0?v(n,-.6,.6):0),xe=ye?0:g.base===void 0?v(n,1.4,2.6):q,ve=g.p[0]+E*(g.stemAt??ue)+g.n[0]*.12,_e=g.p[1]+G*(g.stemAt??ue)+g.n[1]*.12;if(a(ve,_e,.05))continue;const Ye=K&&Q===0?b0():void 0,Qe=g.top===2.42&&g.base===1.65&&Math.abs(rt(Jt,...g.p)[0]-.16)<.001,tt=h.mats.length,kt=i.mats.length,yt=Qe?uo([A,h.mats,h.cols,i.mats,i.cols]):void 0,Ft=0;U(ve-g.n[0]*.06,Ft,_e-g.n[1]*.06,ve-g.n[0]*.04,g.top*.7,_e-g.n[1]*.04,.045,.028);const We=re?uo([A,h.mats,h.cols,i.mats,i.cols]):void 0;for(let ct=0;!ye&&ct<2;ct++){const pt=v(n,-.5,.5);n(),U(ve-g.n[0]*.04,g.top*.45,_e-g.n[1]*.04,ve+E*pt-g.n[0]*.03,g.top-v(n,.3,.6),_e+G*pt-g.n[1]*.03,.018,.01)}const nt=Math.round(xe*62*$);for(let ct=0;ct<nt;ct++){const pt=v(n,-.5,.5)*xe,At=Math.pow(n(),.7),Dt=g.top+.2-At*(g.base===void 0?Math.min(2.4,g.top*.85):g.top-g.base)*(.55+.45*Math.cos(pt*1.4));if(Dt<.25)continue;const s0=.08+v(n,0,.3)*(1-At*.6)+(Dt>g.top-.25?v(n,-.35,.05):0),o0=v(n,.14,.26),n0=n(),Zt=Math.round(v(n,14,26)),Ht=Vo(n);n0<.25&&Ht.setRGB(v(n,.42,.55),v(n,.01,.03),v(n,.08,.14));for(let Wt=0;Wt<Zt+14;Wt++){const d0=v(n,-1,1)*o0,x0=v(n,-1,.6)*o0,$t=v(n,-.4,1)*o0,Xt=g.p[0]+E*(ue+pt+d0)+g.n[0]*(s0+$t),T0=Dt+x0,G0=g.p[1]+G*(ue+pt+d0)+g.n[1]*(s0+$t);if(T0<.15||a(Xt,G0,-.05)&&T0<2)continue;const Y0=V&&rt(L0,Xt,G0)[0]<1.99?uo([h.mats,h.cols,i.mats,i.cols]):void 0;if(Wt<Zt){const Wo=Ht.clone().multiplyScalar(v(n,.8,1.15));ot(i,Xt,T0,G0,n()*6,n()*6,n()*6,v(n,.045,.07),Wo)}else ot(h,Xt,T0,G0,n()*6,n()*6,n()*6,v(n,.08,.12),Mt(n,1));Y0==null||Y0()}}if(yt){const ct=h.mats.length-tt,pt=i.mats.length-kt;yt(),Ve(Math.sign(rt(Jt,...g.p)[1]),ct,pt)}if(We){We();const ct=qe(24642265),pt=qe(25392196),At=(Zt,Ht,Wt)=>new R(ve+E*Zt+g.n[0]*(Wt-.12),Ht,_e+G*Zt+g.n[1]*(Wt-.12)),Dt=(Zt,Ht,Wt,d0)=>U(Zt.x,Zt.y,Zt.z,Ht.x,Ht.y,Ht.z,Wt,d0),s0=At(0,g.top*.7,.08),o0=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],n0=new R;for(const Zt of o0){let Ht=s0;for(const[Wt,[d0,x0]]of Zt.entries()){const $t=At(d0,x0,v(ct,.16,.24));Dt(Ht,$t,.015-.002*Wt,.013-.002*Wt);const Xt=Wt===0?4:7;for(let T0=0;T0<Xt;T0++){const G0=Ht.clone().lerp($t,(T0+.5)/Xt),Y0=At(d0+v(ct,-.165,.173),x0+v(ct,-.155,.128),v(ct,.25,.46));Dt(G0,Y0,.004,.0017);const Wo=ct()<(x0>1.66?.42:.14),Zo=Math.round(28*$);for(let Eo=0;Eo<Zo;Eo++){n0.lerpVectors(G0,Y0,Math.sqrt((Eo+pt())/Zo));const ta=Mt(pt,pt()<.37?2:1).multiplyScalar(v(pt,.72,1.48));ot(h,n0.x,n0.y,n0.z,v(pt,.38,2.62),Eo*2.4,pt()*6.28,v(pt,.058,.11),ta)}if(Wo)for(let Eo=0;Eo<Math.round(8*$);Eo++)n0.lerpVectors(G0,Y0,v(pt,.72,1)),ot(i,n0.x,n0.y,n0.z,pt()*6,pt()*6,pt()*6,v(pt,.028,.054),new et(v(pt,.65,.94),v(pt,.045,.137),.027))}Ht=$t}}}if(!ye){for(const ct of[1.2,2,2.8]){if(re||g.base!==void 0||ct>g.top-.15||ct<Ft+.3)continue;const pt=g.p[0]+E*ue+g.n[0]*.035,At=g.p[1]+G*ue+g.n[1]*.035;T.obox(pt,At,E,G,xe+.4,.008,ct-.004,ct+.004)}Ye==null||Ye(),ee.push({x:ve,z:_e,kind:"cicada"})}}if(K){const Q=qe(2203),ye=qe(22033),ue=(xe,ve,_e=!1)=>{const Ye=we(xe.map(([Qe,tt],kt)=>{const[yt,Ft]=rt(Ne,g.p[0]+E*Qe+g.n[0]*.094,g.p[1]+G*Qe+g.n[1]*.094);return[yt,Ft,tt,ve*.77**kt]}));for(let Qe=1;Qe<xe.length;Qe++)if(!(xe[Qe][1]<.9))for(let tt=0;tt<4;tt++){const kt=Ye.getPoint((Qe-1+(tt+.85)/4)/(xe.length-1)),yt=(tt%2?-1:1)*v(ye,.065,.19),Ft=v(ye,.032,.125),We=kt.clone().add(new R(E*yt+g.n[0]*Ft,v(ye,-.14,.09),G*yt+g.n[1]*Ft));U(kt.x,kt.y,kt.z,We.x,We.y,We.z,.004,.0015,z);for(let nt=0;nt<Math.round(17*$);nt++){const{x:ct,y:pt,z:At}=kt.clone().lerp(We,Q());_e&&nt%5===0&&ot(i,ct,pt,At,Q()*6,Q()*6,Q()*6,.063,Vo(Q)),ot(h,ct,pt,At,v(Q,.2,2.9),Q()*6.28,Q()*6.28,v(Q,.082,.153),Mt(Q,1).multiplyScalar(v(Q,.4,.95)))}}};ue([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ue([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ue([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ue([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ue([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ue([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ue([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ue([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),ue([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),ue([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),ue([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}C==null||C()}const Pe=(g,y,D,q,E,G=!1)=>{if(a(g,y,.3))return;const I=qe(Math.round(g*1009+y*1709)),W=qe(Math.round(y*1777+g*379)),F=new R(g+v(I,-.14,.14),D*.49,y+v(I,-.14,.14));G&&(F.y=2.69),U(g,G?-.02:0,y,F.x,F.y,F.z,.16,.11);const C=E?6:5;for(let H=0;H<=C;H++){const ae=H*2*Math.PI/C+v(I,-.25,.25),K=H===C?0:q*v(I,.36,.52),O=new R(g+Math.cos(ae)*K,D*(H===C?.87:v(I,.65,.78)),y+Math.sin(ae)*K);if(G&&H<C){const[,X]=rt(st,O.x,O.z),V=Rt.smoothstep(X,-2.12,-1.34);O.y+=V*(.285+.033*Math.sin(3.7*ae)),O.x-=.11*V*st.cx,O.z-=.11*V*st.cz}U(F.x,F.y,F.z,O.x,O.y,O.z,.084,.043);for(let X=0;X<6;X++){const V=ae+X*2.4,se=q*v(I,.11,.27),Y=O.clone().add(new R(se*Math.cos(V),q*v(I,-.025,.21),se*Math.sin(V)));U(O.x,O.y,O.z,Y.x,Y.y,Y.z,.034,.012);const re=q*v(I,.14,.21),fe=G&&H<C?.68+.055*Math.sin(V*3.7):.82;de(Y.x,Y.y,Y.z,re*fe,.84);for(let Q=0;Q<18;Q++){const ye=Q*2.4+V,ue=(Q+.5)/9-1,xe=Math.sqrt(1-ue*ue),ve=new R(Math.cos(ye)*xe,ue*.84,Math.sin(ye)*xe).multiplyScalar(re);G&&H<C&&(ve.multiplyScalar(.93+.1*Math.cos(7*ye)),ve.y+=re*.09);const _e=Y.clone().addScaledVector(ve,.53),Ye=Y.clone().add(ve);U(Y.x,Y.y,Y.z,Ye.x,Ye.y,Ye.z,.011,.004);for(let Qe=0;Qe<Math.ceil(6+6*$);Qe++){const tt=Ye.clone().lerp(_e,W()*.42);ot(h,tt.x,tt.y,tt.z,v(W,.55,2.25),Math.PI/2-ye+v(W,-1.35,1.35),v(W,-.75,.75),v(W,.1,.18),Mt(W,X%3===0?2:0))}}}}return Z.push({x:g,z:y,r:.3}),ee.push({x:g,z:y,kind:"cicada"}),F},Fe=(g,y,D)=>{const q=g+v(n,-.4,.4),E=y+v(n,-.4,.4);U(g,0,y,q,D,E,.26,.2,P),U(q,D-.6,E,q,D+.15,E,.3,.34,P);const G=26;for(let I=0;I<G;I++){const W=I%3===0,F=W?v(n,.35,.75):v(n,-.45,.1),C=I*2.399+n()*.25;ot(p,q,D+(W?.12:0),E,F,C,v(n,-.15,.15),(W?.75:1)*v(n,.9,1.15),Mt(n,2))}Z.push({x:g,z:y,r:.35})},Ue=(g,y,D)=>{U(g,0,y,g,D*.3,y,.12,.1);const q=new co(.06,.5,D-.7,10,6),E=q.getAttribute("position");for(let I=0;I<E.count;I++){const W=E.getY(I)/(D-.7)+.5,F=Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*.5+.04,C=Math.atan2(E.getZ(I),E.getX(I)),H=F*(.9+.15*Math.sin(C*5+W*9));E.setXYZ(I,Math.cos(C)*H,E.getY(I),Math.sin(C)*H)}q.computeVertexNormals(),q.translate(g,.7+(D-.7)/2,y),b.push(q);const G=Math.round(1700*$);for(let I=0;I<G;I++){const W=n(),F=.6+W*(D-.6),C=.55*Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,H=n()*Math.PI*2;ot(f,g+Math.cos(H)*C,F,y+Math.sin(H)*C,v(n,-1.2,0),H+Math.PI/2,v(n,-.5,.5),v(n,.13,.18),Mt(n,1))}},[Ie,ke]=B(Ne,-2.93,-.24);if(!a(Ie,ke,.3)){const g=qe(22031);we([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),we([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const y=qe(22034);for(const D of[-1,1]){const q=D<0?-.88:.36,E=D<0?2.24:2.56;for(let G=0;G<5;G++){const I=v(g,-3.05,-2.42),W=D*(.32+G*.29),F=v(g,2.71,3.16),C=we([[-2.86,q,E,.033],[(I-2.86)/2,q*.45+W*.55,E+(F-E)*.37,.021],[I,W,F,.008]]),[H,ae]=B(Ne,I,W);he(H,F,ae,v(g,.26,.41),162,1,h,.155,void 0,y);const K=C.getPoint(.64),[O,X]=B(Ne,I+.115,W+D*.09),V=Math.max(2.45,F-.28);U(K.x,K.y,K.z,O,V,X,.014,.003,z),he(O,V,X,v(g,.124,.195),59,1,h,.14,void 0,y)}}}Pe(-149.3,37,4.6,2.6,!0),Pe(-147.2,42.8,4.2,2.4,!0),Pe(-168.46,11.7,6,3.4,!1),Pe(-163,15.9,5.2,3,!1),Pe(-175.35,7,4.4,3,!0);const Ke=Pe(-158.37,62.56,4,2.2,!0,!0);Pe(-139,47,5,3,!1),Pe(-166.5,79.7,4.2,2.4,!0);const Gt=b0();Fe(-188.4,75.6,9),Gt();for(const[g,y,D]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Fe(g,y,D);for(const[g,y,D]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ue(g,y,D);const dt=(g,y,D)=>{for(let E=0;E<34;E++){const G=E/34,I=.15+G*1.15,W=new et(v(n,.1,.14),v(n,.2,.25),v(n,.15,.19));ot(u,g,.04,y,-I,E*2.399+n()*.2,0,D*(1.05-G*.45)*v(n,.9,1.1),W)}Z.push({x:g,z:y,r:.35*D+.2})},bt=(g,y,D=1)=>{for(let q=0;q<12;q++){const E=n()*6.3,G=v(n,.1,.6);U(g,0,y,g+Math.sin(E)*Math.sin(G)*.5*D,Math.cos(G)*.5*D,y+Math.cos(E)*Math.sin(G)*.5*D,.012*D,.01*D),ot(u,g+Math.sin(E)*Math.sin(G)*.5*D,Math.cos(G)*.5*D,y+Math.cos(E)*Math.sin(G)*.5*D,-G-.2,E,v(n,-.3,.3),v(n,.5,.75)*D,Mt(n,0))}for(let q=0;q<4;q++){const E=g+v(n,-.25,.25),G=v(n,.85,1.1)*D,I=y+v(n,-.25,.25);U(g,0,y,E,G,I,.009*D,.005*D),ot(l,E,G,I,0,n()*6,1.4,.06,new et(.8,.28,.03))}Z.push({x:g,z:y,r:.4})};Fe(-169.9,11.6,5.4),Fe(-169.7,28.4,4.3),bt(-178.87,26.5,2.4),bt(-178.15,26.19,2.1),bt(-172.2,28.4),dt(-178,28.1,.75),dt(-183.1,12.5,.9),dt(-169.4,12.2,.7);const Je=(g,y,D,q,E,G,I=0,W=0)=>{const F=Math.hypot(D-g,q-y),C=(D-g)/F,H=(q-y)/F,ae=new ko(F-I,E-.08,G-.1);if(W>0){const O=ae.getAttribute("position");for(let X=0;X<O.count;X++)O.getX(X)<0&&O.setX(X,O.getX(X)+W)}ae.rotateY(-Math.atan2(H,C)),ae.translate((g+D-I*C)/2,(E-.08)/2,(y+q-I*H)/2),b.push(ae);const K=Math.round(F*G*260*$);for(let O=0;O<K;O++){const X=v(n,0,F-I),V=n();let se=v(n,-.5,.5)*G,Y=v(n,.05,E);V<.4?Y=E+v(n,-.04,.02):se=(V<.7?-.5:.5)*G+v(n,-.03,.03);const re=X<W?uo([f.mats,f.cols]):void 0;ot(f,g+C*X-H*se,Y,y+H*X+C*se,v(n,-1.5,1.5),n()*6.3,v(n,-1,1),.07*v(n,.8,1.2),Mt(n,1)),re==null||re()}for(let O=.3;O<F-I;O+=.6)Z.push({x:g+C*O,z:y+H*O,r:G*.5+.05})};for(const[g,y,D]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const q=g<=.2?b0(!0):void 0,E=g===3.1?4.75-g:0;Je(...B(st,g,1.23),...B(st,y,1.23),D,.59,0,E);for(let G=g+.28;G<y;G+=.47){const[I,W]=B(st,G,1.11),F=G<g+E?b0(!0):void 0;he(I,D-.1,W,.24,95,0,h,.072,{col:()=>new et(.36,.45,.84),frac:.24,sc:l,size:.043}),F==null||F()}q==null||q()}{const g=qe(22862540),y=new ko(2,2,2,27,9,6).toNonIndexed(),D=y.getAttribute("position");for(let Q=0;Q<D.count;Q++){const ye=D.getX(Q),ue=D.getY(Q),xe=D.getZ(Q),ve=Rt.smoothstep(ue,.35,1),_e=1-Rt.smoothstep(ye,-1,-.74),Ye=1.63+1.49*ye+_e*(.093*xe*xe+.06*ve),Qe=Rt.smoothstep(Ye,2.02,3.1),tt=1.29-.15*_e+.044*Math.sin(Ye*5+xe)+.024*Math.cos(13*Ye-xe)-.047*xe*xe,kt=Rt.lerp(tt,1.46,Qe),yt=ue===-1?-.01:.24+(kt-.24)*(.5+.5*ue),Ft=Rt.clamp(.235+.2*Ye,.425,.835),We=1-Rt.smoothstep(yt-Ft,.03,.35),nt=1.284+xe*(.235-.042*ve-.046*_e)+.013*Math.sin(9*Ye+ue),ct=Rt.lerp(nt,1.23+.245*xe,Qe),pt=Rt.lerp(ct,.984+.009*Math.sin(13*Ye),We*Math.max(0,-xe)),[At,Dt]=B(st,Ye,pt);D.setXYZ(Q,At,yt,Dt)}y.computeVertexNormals(),b.push(y);const q=new R,E=new R,G=new R,I=new R,W=new R,F=new R,C=new R,H=new j0,ae=new R,K=new R,O=qe(25402286),X=qe(22862541),V=new Mo(q,E,G);for(let Q=0;Q<D.count;Q+=3){q.fromBufferAttribute(D,Q),E.fromBufferAttribute(D,Q+1),G.fromBufferAttribute(D,Q+2),V.getNormal(I);const ye=-I.x*st.cx-I.z*st.cz,ue=-I.x*st.ax-I.z*st.az,xe=Math.max(.08,ye,ue*1.52,I.y*.55),ve=Math.floor(685*Math.sqrt($)*V.getArea()*xe+g());for(let _e=0;_e<ve;_e++){C.lerpVectors(q,E,g()).lerp(G,1-Math.sqrt(g()));const[Ye,Qe]=rt(st,C.x,C.z);if(C.y<Math.min(.87,Math.max(.45,.26+.2*Ye)))continue;F.set(0,1,0),Math.abs(I.y)>.94&&F.set(1,0,0),F.cross(I).normalize().applyAxisAngle(I,O()*Math.PI);const tt=Rt.smoothstep(C.y,.58,1.37),kt=Rt.smoothstep(Ye,2.16,3.1),yt=Rt.smoothstep(Ye,.31,2.95)*(.36+.64*tt),Ft=Mt(O,O()<.26+.55*yt?2:1).multiplyScalar((v(O,.86,1.51)+.28*tt)*(1+.19*yt));Ft.r*=1+.28*tt+.21*yt,Ft.b*=1-.14*tt-.17*yt;for(const We of[-1,1]){W.copy(F).multiplyScalar(We).addScaledVector(I,v(O,.27,.83)),W.y+=v(O,-.21,.16)+.25*tt,W.normalize(),ae.crossVectors(W,I).normalize().applyAxisAngle(W,v(O,-.62,.62)),H.makeBasis(ae,W,K.crossVectors(ae,W));const nt=.89*(Qe-.921);H.scale(K.setScalar(Math.min(nt,v(O,.049-.01*kt,.09-.025*kt)))).setPosition(C),f.add(H,Ft.clone().multiplyScalar(v(O,.79,1.18)))}if(C.y>1.01&&Qe<1.26&&X()<.031){const We=new et(.35,.48,.91).multiplyScalar(v(X,.81,1.13));for(let nt=0;nt<4;nt++)ot(l,C.x,C.y,C.z,X()*6,nt*2.4,X()*6,v(X,.024,.043),We)}}}const se=new ko(2,2,2,20,9,5).toNonIndexed(),Y=se.getAttribute("position");for(let Q=0;Q<Y.count;Q++){const ye=Y.getX(Q),ue=Y.getY(Q),xe=Y.getZ(Q),ve=4.033+.941*ye,_e=Rt.smoothstep(ve,3.1,3.44),Ye=Rt.smoothstep(ve,3.77,4.38),Qe=Ye*Math.sin(Math.PI*Rt.clamp((ve-3.77)/1.31,0,1)),tt=xe*xe*Rt.smoothstep(ue,.48,1),yt=.588+(1.46+_e*(.029+.019*Math.sin(ve*9+xe)-.043*tt)+Qe*(.21-.109*tt+.016*Math.cos(21*ve))-.588)*(.5+.5*ue),Ft=Rt.smoothstep(yt,.845,1.22),nt=1.23+(.245+_e*(.009*Math.sin(ve*11+ue)-.046*tt)+Qe*(.02-.08*ue*ue))*xe+_e*(.042-.018*Ye)*(1-Ft),[ct,pt]=B(st,ve,nt);Y.setXYZ(Q,ct,yt,pt)}se.computeVertexNormals(),b.push(se);const re=qe(22862544),fe=qe(22862555);for(let Q=0;Q<Y.count;Q+=3){V.setFromAttributeAndIndices(Y,Q,Q+1,Q+2),V.getNormal(I);const ye=-I.x*st.cx-I.z*st.cz,ue=Math.max(0,ye,I.y*.36),xe=Math.floor(1990*Math.sqrt($)*V.getArea()*ue+re());for(let ve=0;ve<xe;ve++){C.lerpVectors(q,E,re()).lerp(G,1-Math.sqrt(re()));const[_e,Ye]=rt(st,C.x,C.z);if(C.y<.865)continue;const Qe=Rt.smoothstep(_e,3.82,4.49),tt=v(re,.042,.067)+Qe*v(re,.009,.032),kt=Math.min(tt,.88*(5.02-_e),.88*(Ye-.922));if(kt<.029)continue;F.set(0,1,0),Math.abs(I.y)>.94&&F.set(1,0,0),F.cross(I).normalize().applyAxisAngle(I,re()*6.28),W.copy(F).addScaledVector(I,v(re,.36,1.12)),W.y+=v(re,-.17,.56),W.normalize(),ae.crossVectors(W,I).normalize().applyAxisAngle(W,v(re,-.58,.58)),H.makeBasis(ae,W,K.crossVectors(ae,W)),H.scale(K.setScalar(kt)).setPosition(C);const yt=Rt.smoothstep(C.y,.86,1.45),Ft=Rt.smoothstep(_e+.055*Math.sin(18*C.y),4.13,4.97),We=Mt(re,re()<.81-.19*Qe?2:0);We.r*=1.31+.19*yt-.09*Qe,We.b*=.78-.09*yt+.12*Qe,We.multiplyScalar((v(re,.94,1.82)+yt*.42)*(.8+.2*yt)*(1-.35*Ft)),f.add(H,We),ye>.55&&fe()<Qe*(.13+.32*Ft)*yt&&(W.applyAxisAngle(I,v(fe,1.45,3.17)),ae.crossVectors(W,I).normalize(),H.makeBasis(ae,W,K.crossVectors(ae,W)),H.scale(K.setScalar(kt*v(fe,.72,.98))).setPosition(C),f.add(H,We.multiplyScalar(v(fe,1.15,1.45))))}}}for(const g of[-1,1]){const y=B(Jt,-.3,g*1.6),D=B(Jt,-3.7,g*1.6);Je(...y,...D,g>0?1.1:.74,.68)}Je(It.x0+.6,It.z1-.55,It.x1-2.2,It.z1-.55,.85,.7),Je(It.x0+.5,It.z0+.8,It.x0+.5,It.z1-2.6,.95,.7),Je(It.x0+1.2,It.z0+.5,It.x1-3,It.z0+.5,.8,.6);{const g=Math.round(9e3*$);for(let y=0;y<g;y++){const D=v(n,It.x0+.9,It.x1-.3),q=v(n,It.z0+.9,It.z1-1);if(Ta(D,q))continue;const E=new et(v(n,.05,.1),v(n,.12,.2),v(n,.025,.045));ot(m,D,0,q,v(n,-.35,.35),n()*6.3,v(n,-.3,.3),v(n,.06,.11),E)}}for(const g of e1.trees.slice(1)){const[y,D]=g.point;U(y,0,D,y,g.trunk+.54,D,.065,.04),he(y,g.trunk+g.crownHeight/2,D,g.crown/2,960,1,h,.076),Z.push({x:y,z:D,r:.15})}for(const g of $o.cypresses)Ue(g.at[0],g.at[1],g.height);for(const g of fs.planters){const y=g.id===$o.lamp.bed?b0(!0):void 0,D=(g.o[0]+g.o[1])/2;Je(...B(L0,g.s[0],D),...B(L0,g.s[1],D),g.planting.height,.34);for(let q=g.s[0]+.2;q<g.s[1];q+=.37){const[E,G]=B(L0,q,D),I=g.id==="elena-south-east-bed-mouth"&&q<1.8,W=v(M0,1.14,1.38);he(E,I?W-.075:W,G,I?.159:.245,126,0,h,.068,{col:()=>new et(.85,.15,.025),frac:.12,sc:l,size:.044})}y==null||y()}{const g=qe(23302358),y=qe(23302367),D=new ko(2,2,2,32,10,4).toNonIndexed(),q=D.getAttribute("position");for(let ve=0;ve<q.count;ve++){const _e=q.getX(ve),Ye=q.getY(ve),Qe=q.getZ(ve),tt=1-Rt.smoothstep(_e,-1,-.72),kt=Rt.smoothstep(Ye,.38,1),yt=3.51+1.64*_e+tt*.07*Qe*Qe-.035*(1-tt)*kt,We=.097+(1.28-.94*tt+.042*Math.cos(6*yt+Qe)+.026*Math.sin(15*yt)-.042*Qe*Qe-.097)*(.5+.5*Ye),nt=Rt.smoothstep(We,.16,.39),ct=.012*Math.sin(11*yt+5*Ye),pt=-1.125+.072*Qe+nt*(.041-.014*kt+ct+Qe*(.047-.021*kt-.021*tt)),[At,Dt]=B(L0,yt,pt);q.setXYZ(ve,At,We,Dt)}D.computeVertexNormals(),b.push(D);const E=new Mo,G=new R,I=new R;for(let ve=0;ve<q.count;ve+=3){E.setFromAttributeAndIndices(q,ve,ve+1,ve+2),E.getNormal(G);const _e=G.x*L0.cx+G.z*L0.cz,Ye=Math.max(_e,Math.abs(G.x*L0.ax+G.z*L0.az),G.y,0),Qe=Math.floor(E.getArea()*Ye*2130*Math.sqrt($)+g());for(let tt=0;tt<Qe;tt++){I.lerpVectors(E.a,E.b,g()).lerp(E.c,1-Math.sqrt(g()));const[,kt]=rt(L0,I.x,I.z),yt=Math.min(v(g,.052,.085),.87*(kt+1.222),.87*(I.y-.153));if(yt<.036)continue;const Ft=Mt(g,g()<.24?2:0).multiplyScalar(v(g,.86,1.53)+.32*I.y);if(ot(f,I.x,I.y,I.z,v(g,.34,2.57),g()*6.28,g()*6.28,yt,Ft),I.y>1.13&&_e>.2&&y()<.012)for(let We=0;We<4;We++)ot(l,I.x,I.y,I.z,y()*6,We*2.4,y()*6,.036,new et(.87,.081,.018))}}const W=qe(23302196),F=$o.lamp,C=u.geo.getAttribute("position");for(const[ve,_e,Ye]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Qe=0;Qe<46;Qe++){const[tt,kt]=B(L0,ve+v(W,-.036,.036),_e+v(W,-.018,.018)),yt=v(W,.54,1.18)*Ye;Rs.set(-v(W,.16,1.08),2.4*Qe,v(W,-.3,.3),"YXZ"),Ws.compose(cn.set(tt,.104,kt),$n.setFromEuler(Rs),ln.setScalar(yt));let Ft=!0;for(let We=0;We<C.count;We++){I.fromBufferAttribute(C,We).applyMatrix4(Ws);const[nt,ct]=rt(L0,I.x,I.z),pt=.094*yt*Math.abs(C.getY(We));if(ct-pt<-1.239||ct+pt>-.856||Math.hypot(nt-F.s,ct-F.o)<.096+pt||I.y-pt<.168&&(nt-pt<.982||ct-pt<-1.218||ct+pt>-1.032)){Ft=!1;break}}Ft&&u.add(Ws,Mt(W,2).multiplyScalar(v(W,.71,1.85)))}const H=qe(2265067);for(let ve=0;ve<24;ve++){const[_e,Ye]=B(L0,1.143+v(H,-.012,.012),-1.541+v(H,-.012,.012)),Qe=v(H,.19,1.03);ot(u,_e,-.001,Ye,-Qe,.55+v(H,-.23,.305),v(H,-.09,.09),v(H,.073,.114)+.033*Qe,Mt(H,2).multiplyScalar(v(H,.82,1.68)))}const ae=(ve,_e,Ye)=>{const[Qe,tt]=B(L0,ve,_e);return new R(Qe,Ye,tt)},K=qe(22872330),O=new R,X=(ve,_e,Ye,Qe)=>U(ve.x,ve.y,ve.z,_e.x,_e.y,_e.z,Ye,Qe),V=[1.848,-1.073,1.288];let se=ae(1.88,-1.146,.096);for(const[ve,_e,Ye,Qe]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...V,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const tt=ae(ve,_e,Ye);X(se,tt,.015,.011),se=tt;for(let kt=0;kt<4;kt++){const yt=ve-Qe*(1-.45*kt),Ft=kt===0?-.963:v(K,-1.09,-.976),We=ae(yt,Ft,Ye+v(K,-.075,.156));X(tt,We,.007,.003);for(let nt=0;nt<Math.round(48*$);nt++)O.lerpVectors(tt,We,K()),ot(h,O.x,O.y,O.z,K()*3,2.4*nt,K()*6,v(K,.038,.081),Mt(K).multiplyScalar(v(K,.92,1.64)));if(kt===0&&(Ye<.4||Ye>1.2))for(let nt=0;nt<9;nt++)O.lerpVectors(tt,We,v(K,.7,1)),ot(l,O.x,O.y,O.z,2.4*nt,K()*6,K()*6,v(K,.023,.043),new et(.92,v(K,.035,.14),.012))}}const Y=qe(22872358),re=(ve,_e,Ye,Qe=1)=>{const tt=new R,kt=new R,yt=new R,Ft=new R,We=new R,nt=new j0;let ct=Y()*Math.PI;for(const[pt,At,Dt]of _e){const s0=ae(pt,At,Dt);X(ve,s0,Ye,.76*Ye),Ye*=.76,tt.subVectors(s0,ve).normalize();const o0=.011/($*ve.distanceTo(s0));for(let n0=o0*Y();n0<1;n0+=o0*v(Y,.49,1.69)){O.lerpVectors(ve,s0,n0),ct+=v(Y,.88,2.18),kt.set(0,1,0),Math.abs(tt.y)>.93&&kt.set(1,0,0),kt.cross(tt).normalize().applyAxisAngle(tt,ct);const Zt=Qe*v(Y,.039,.067)*(.83+Math.min(.25,55*Ye));for(const Ht of[-1,1]){yt.copy(kt).multiplyScalar(Ht).applyAxisAngle(tt,v(Y,-.35,.35)),yt.addScaledVector(tt,v(Y,.16,.85)),yt.y+=v(Y,-.24,.42),yt.normalize(),Ft.crossVectors(yt,tt).normalize().applyAxisAngle(yt,v(Y,-.89,.89)),nt.makeBasis(Ft,yt,We.crossVectors(Ft,yt)),nt.scale(We.setScalar(Zt*v(Y,.72,1.07))).setPosition(O);const Wt=Mt(Y,Y()<.3?2:0).multiplyScalar(v(Y,.79,1.53));h.add(nt,Wt)}}ve=s0}return ve},fe=re(ae(...V),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),Q=re(fe,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),ye=re(fe,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);re(Q,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),re(Q,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ue=re(ae(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),xe=re(ue,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);re(ue,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),re(ue,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),re(xe,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),re(xe,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),re(xe,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),re(ye,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),re(ye,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const g of Un){const[y,D,q,E]=g;for(let G=0;G<3800*$;G++){const I=n(),W=n(),F=V=>(1-W)*(y[V]+(D[V]-y[V])*I)+W*(E[V]+(q[V]-E[V])*I),C=F(0),H=F(1),ae=v(n,-.38,.38),K=n()*6.28,O=v(n,.035,.076),X=Mt(n,2);Math.hypot(C+154.68,H-61.42)<.445||ot(m,C,.098,H,ae,K,0,O,X)}}{const g=qe(23422539);for(let y=0;y<3;y++){const D=y*2.4;for(let q=0;q<5;q++){const E=D+v(g,-.35,.39),G=.094+.016*q+v(g,-.007,.007),I=new zo(1,0);I.scale(v(g,.013,.027),v(g,.007,.014),v(g,.021,.043)),I.rotateY(E+v(g,-.82,.82)),I.translate(h0+G*Math.sin(E),.095,e0+G*Math.cos(E)),M.push(I)}}for(let y=0;y<37;y++){const D=g()*Math.PI*2,q=v(g,.137,.257),E=h0+q*Math.sin(D),G=e0+q*Math.cos(D),I=g()<.39,W=Math.floor(v(g,3,8));for(let F=0;F<W;F++){const C=I?new et(.29,.19,.058):Mt(g,2),H=v(g,.022,.047);Rs.set(v(g,.43,1.26),D+F*2.4,v(g,-.21,.21),"YXZ"),cn.set(E+v(g,-.009,.009),.097,G+v(g,-.009,.009)),ln.set(H*v(g,1.55,2.65),H,H),m.add(Ws.compose(cn,$n.setFromEuler(Rs),ln),C.multiplyScalar(v(g,.61,1.32)))}}}for(const g of[-1,1]){const[y,D]=B(E0,-1.55,g*1.34);for(let G=0;G<24;G++)ot(c,y,Bt+.08,D,-v(M0,.14,.83),G*2.4,0,v(M0,.65,1.42),Mt(M0,0));const[q,E]=B(E0,fo-1.65,g*.83);T.obox(q,E,1,0,.013,.013,2.82,3.46),he(q,2.78,E,.36,325,1,h,.075);for(let G=0;G<6;G++){const I=G*2.39;for(let W=0;W<11;W++)ot(h,q+Math.cos(I)*.22,2.73-W*.05,E+Math.sin(I)*.22,2.1,I+W,0,.135,Mt(M0,0))}}Fe(-122.57,81.95,7.1),Pe(-138.07,82.45,4.3,2.2,!0),Pe(-142.07,86.45,5.7,3.4,!1),Pe(-139.07,98.45,5.5,2.6,!1);for(const[g,y]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])bt(g,y,2.6);Je(-138.64,90.42,-134.84,98.71,1.44,.8);for(let g=0;g<32;g++){const y=g/32,D=-138.39+y*3.68,q=90.36+y*8.22;he(D,v(M0,1.27,1.48),q,v(M0,.21,.32),90,1,h,.085,{col:()=>new et(.71,.024,.04),frac:.085,sc:l,size:.057})}Je(-134.96,98.59,-136.61,99.59,1.42,.66);for(let g=0;g<9;g++)he(-134.95-g*.2,1.37,98.66+g*.12,.235,80,1,h,.08,{col:()=>new et(.71,.024,.04),frac:.09,sc:l,size:.055});Je(-135.95,83.3,-125,82.1,1.15,.65),Je(-124.9,82.1,-118.3,83.5,1.14,.69),Je(-118.2,86.22,-117.1,93.57,1.04,.85),Je(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[g,y]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])bt(g,y,2.38);Pe(-112.4,84.9,5.7,3.3,!1),Fe(-111.8,89.3,8.7),Ue(-115.2,86.8,5.4);const Oe=qe(23612202);for(const g of[-1,1]){const y=(I,W,F)=>{const[C,H]=B(Ne,U0.a0+I,g*W);return[C,Xe+F,H]},D=y(.58,1.18,0),q=y(.26,1.09,1.19),E=y(.205,.99,2.28);U(...D,...q,.031,.019),U(...q,...E,.019,.013);const G=g>0?6:3;for(let I=0;I<G;I++){const W=.24+.77*I/(G-1),F=g>0&&(I===2||I===4||I===5),C=y(.095,W+.08,2.47+Oe()*.055),H=y(-.21,W,F?2.74+Oe()*.26:2.45+Oe()*.12);U(...E,...C,.01,.007),U(...C,...H,.007,.004);const ae=y(-.25,W-.08,H[1]-Xe-.16);U(...H,...ae,.004,.002);for(const[K,O]of[[C,H],[H,ae]])for(let X=0;X<29*$;X++){const V=Oe(),se=K[0]+V*(O[0]-K[0]),Y=K[1]+V*(O[1]-K[1]),re=K[2]+V*(O[2]-K[2]);ot(h,se,Y,re,Oe()*3,X*2.4,Oe()*6,v(Oe,.064,.125),Mt(Oe,1).multiplyScalar(v(Oe,.78,1.68))),F&&X%4===0&&ot(i,se,Y,re,Oe()*6,Oe()*6,Oe()*6,.078,Vo(Oe))}}}const He=qe(2361),Ze=(g,y,D=.065)=>{const[q,E]=B(Ne,U0.a1-D,g);return[q,Xe+y,E]},ut=Ze(-.74,.65),St=Ze(-.49,1.06);U(...Ze(-1.09,0,.2),...ut,.026,.018),U(...ut,...St,.018,.012);for(const g of[-.96,-.69,-.38,-.16,.31,.72,.94]){const y=Ze(g*.78-.13,v(He,1.43,1.89)),D=Ze(g,v(He,1.94,2.24),.1);U(...St,...y,.008,.005),U(...y,...D,.005,.002);for(let q=0;q<42*$;q++){const E=He(),G=y[0]+E*(D[0]-y[0]),I=y[1]+E*(D[1]-y[1]),W=y[2]+E*(D[2]-y[2]);ot(h,G,I,W,He()*3,q*2.4,He()*6,v(He,.055,.098),Mt(He,1))}}const Et=(g,y,D,q,E,G,I)=>{const W=y<0||g<0,F=W?.138:.385,C=qe(I),H=new zo(1,3),ae=H.getAttribute("position"),K=se=>Math.sign(se)*Math.pow(Math.abs(se),W?.47:.86),O=F+E*.42;for(let se=0;se<ae.count;se++){const Y=ae.getX(se),re=ae.getY(se),fe=ae.getZ(se),Q=Math.sin(8*Y+4*re+12*fe+I),ye=y+q*K(fe),[ue,xe]=B(q0,-g+D*K(Y)+.0101*ye,ye);ae.setXYZ(se,ue,O+E*K(re)*(.58+.045*Q),xe)}H.computeVertexNormals(),b.push(H);const X=new R,V=new R;for(let se=0;se<G*$;se++){const Y=3*Math.floor(C()*ae.count/3);if(X.fromBufferAttribute(ae,Y).lerp(V.fromBufferAttribute(ae,Y+1),C()),X.lerp(V.fromBufferAttribute(ae,Y+2),1-Math.sqrt(C())),X.y<(W?.198:F+.004))continue;const re=Rt.smoothstep(X.y,O,F+E),fe=Mt(C,1).multiplyScalar(v(C,.65,1.28)+.46*re);W||fe.multiplyScalar(.68),fe.r*=1.18+.3*re,ot(f,X.x,X.y,X.z,v(C,.25,1.82),se*2.4,C()*6.28,v(C,.036,W?.063:.074),fe)}};Et(1.128,-1.347,.162,.382,.235,2950,28001),Et(1.38,-1.128,.205,.161,.224,1820,28002),Et(1.17,1.27,.16,.22,.13,400,29671),Et(1.46,1.55,.21,.18,.16,460,29672),Et(1.23,1.91,.19,.22,.19,510,29673);for(const[g,[y,D,q,E]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Et(-1.15,y,q,D,E,610,21970+g);const Pt=qe(2197),vt=qe(2799),Ut=[],Lt=(g,y,D)=>{const[q,E]=B(q0,g+.0101*y,y);return new R(q,D,E)},Yt=(g,y,D)=>{U(g.x,g.y,g.z,y.x,y.y,y.z,D?.005:.009,.002,D?A:Ut);const q=new R,E=Math.round((D?16:24)*$);for(let G=0;G<E;G++){q.lerpVectors(g,y,.09+.91*(G+1)/E);const I=D?v(vt,.22,1.44):v(vt,1.32,2.68),W=D?v(vt,.031,.068):v(vt,.075,.148),F=Mt(vt,1).multiplyScalar(v(vt,.54,1.26));D?F.multiply(new et(1.74,1.11,1.44)):F.multiply(new et(1.48,1.23,1.06)),ot(D?f:h,q.x,q.y,q.z,I,2.4*G,vt()*6.28,W,F)}};for(let g=0;g<28;g++){const y=-1.53+g*.112,D=Lt(1.15,y,.115),q=Lt(v(Pt,1.1,1.19),y,v(Pt,.19,.28));U(D.x,D.y,D.z,q.x,q.y,q.z,.014,.009);for(let E=0;E<6;E++){const G=Lt(v(Pt,1.01,1.3),y+v(Pt,-.096,.096),v(Pt,.34,.43)+.027*Math.cos(g*.45));Yt(q,G,!0)}}const jt=g=>we(g.map(([y,D,q,E])=>{const G=Lt(y,D,q),[I,W]=rt(Ne,G.x,G.z);return[I,W,q,E]}),Ut),P0=[jt([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),jt([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];jt([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),jt([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),jt([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),jt([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const A0=qe(21972799);for(const[g,y]of P0.entries()){const D=g===0?11:31;for(let q=0;q<D;q++){const E=y.getPointAt((g===0?.59:.38)+(g===0?.41:.62)*q/(D-1)),[G,I]=rt(q0,E.x,E.z),W=Lt(v(Pt,1.38,1.66),I+v(Pt,-.13,.13),E.y+v(Pt,-.33,.26));Yt(E,W,!1);const F=E.clone().lerp(W,.64);Yt(F,Lt(G-.0101*I-.12,I+v(Pt,-.16,.16),W.y+.14),!1);const C=2+Math.floor(4*A0());for(let H=0;H<C;H++){const ae=E.clone().lerp(W,v(A0,.22,.98)),K=Lt(v(A0,1.26,1.62),I+v(A0,-.12,.12),ae.y+v(A0,-.23,.09));Yt(ae,K,!1)}}}{const g=hn.walls.find(O=>O.id===$o.sign.wall),[y,D]=g.points,q=f0(y,[D[0]-y[0],D[1]-y[1]]),E=(O,X,V)=>{const[se,Y]=B(q,O,-g.thickness/2-V);return new R(se,X,Y)},G=qe(23422286),I=qe(22862342),W=(O,X,V,se,Y)=>{U(O.x,O.y,O.z,X.x,X.y,X.z,V,se);const re=new R;for(let fe=0;fe<Math.round(Y*$);fe++){re.lerpVectors(O,X,G());const Q=Mt(G,1).multiplyScalar(v(G,.85,1.72));ot(h,re.x,re.y,re.z,v(G,.44,2.62),fe*2.4,v(G,-.8,.8),v(G,.041,.083),Q)}},F=E(1.76,.064,.29),C=E(1.65,.52,.139),H=E(1.71,.93,.115),ae=E(1.44,1.34,.136);W(F,C,.026,.019,8),W(C,H,.019,.014,16),W(H,ae,.014,.009,25);const K=[[ae,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ae,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[H,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[C,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[O,X]of K){let V=O;for(const[se,[Y,re]]of X.entries()){const fe=E(Y,re,v(G,.11,.195));W(V,fe,.009-.0014*se,.006-.001*se,se===0?19:10);const Q=E(Y+.04,re+v(G,-.07,.054),v(G,.2,.26));W(fe,Q,.003,.001,12);const ye=re>1?5:3;for(let ue=0;ue<ye;ue++){const xe=V.clone().lerp(fe,(ue+.5)/ye),[ve]=rt(q,xe.x,xe.z),_e=E(ve+v(I,-.035,.075),Math.min(1.51,xe.y+v(I,-.108,.072)),v(I,.206,.312));W(xe,_e,.003,.001,29)}V=fe}}for(let O=0;O<52;O++){const X=E(v(G,1.42,1.95),.07,v(G,.255,.36)),V=E(v(G,1.16,2.17),v(G,.24,.56),v(G,.15,.56));W(X,V,.007,.002,23)}}{const g=qe(228719),y=qe(228759),D=new zo(1,2),q=D.getAttribute("position"),E=O=>Math.sign(O)*Math.pow(Math.abs(O),.65);for(let O=0;O<q.count;O++){const X=E(q.getX(O)),V=E(q.getY(O)),se=E(q.getZ(O)),[Y,re]=B(ft,-1.014+.29*X,-.952+.052*se),fe=.348-.045*X+.014*Math.sin(7*X+3*se);q.setXYZ(O,Y,.052+(.5+.5*V)*(fe-.052),re)}D.computeVertexNormals(),b.push(D);for(const[O,X]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let V=0;V<9;V++){const[se,Y]=B(ft,O+v(g,-.021,.021),v(g,-.974,-.935)),re=V%3-1,[fe,Q]=B(ft,O+v(g,-.038,.043),-.948+re*.047+v(g,-.013,.013)),ye=X+v(g,-.032,.023)-.022*Math.abs(re);U(se,0,Y,fe,ye,Q,.003,.001);for(let ue=0;ue<3;ue++)ot(h,fe,ye,Q,v(g,.46,1.37),V*1.84+ue*2.14,v(g,-.49,.49),v(g,.029,.048),Mt(g,2))}const G=new Mo,I=new R,W=new R,F=new R,C=new R,H=new R,ae=new j0,K=qe(228764);for(let O=0;O<q.count;O+=3){G.setFromAttributeAndIndices(q,O,O+1,O+2).getNormal(W);const X=-W.x*ft.cx-W.z*ft.cz,V=W.x*ft.ax+W.z*ft.az,se=Math.max(.09,X,-V,.87*W.y),Y=Math.floor(5400*Math.sqrt($)*G.getArea()*se+y());for(let re=0;re<Y;re++){I.lerpVectors(G.a,G.b,y()).lerp(G.c,1-Math.sqrt(y()));const fe=I.y<.177;if(fe&&(I.y<.074||X<.15))continue;const Q=fe?K:y;F.set(0,1,0),Math.abs(W.y)>.95&&F.set(1,0,0),F.cross(W).normalize().applyAxisAngle(W,Q()*6.28).addScaledVector(W,v(Q,.29,.96)).normalize(),C.crossVectors(F,W).normalize().applyAxisAngle(F,v(Q,-.64,.64)),ae.makeBasis(C,F,H.crossVectors(C,F));const[ye,ue]=rt(ft,I.x,I.z),xe=Math.min(v(Q,.037,.059),.88*(ye+1.356),.88*(-.818-ue)),ve=Mt(Q,2).multiplyScalar(v(Q,.65,1.31)+.48*Rt.smoothstep(I.y,.21,.39));ve.r*=1.23,ve.b*=.63,h.add(ae.scale(H.setScalar(xe)).setPosition(I),ve)}}}{const g=qe(23582367),y=qe(21962245),D=(X,V,se)=>{const[Y,re]=B(ft,X,V);return new R(Y,se,re)},q=X=>{we(X.map(([re,fe,Q,ye])=>{const[ue,xe]=rt(Ne,...B(ft,re,fe));return[ue,xe,Q,ye]}),Ut);const[V,se,Y]=X[X.length-1];return D(V,se,Y)},E=(X,V,se,Y)=>U(X.x,X.y,X.z,V.x,V.y,V.z,se,Y,Ut);q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const G=q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),I=q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),W=q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),F=[[G,-.862,.51,2.72],[G,-.96,.73,2.98],[G,-1.18,.64,3.18],[G,-1.29,.91,2.92],[G,-1.33,.37,3.14],[W,-1.13,1.09,3.22],[W,-1.39,.82,3.435],[W,-1.63,.51,3.43],[W,-1.71,1.1,3.16],[W,-1.89,.81,3.448],[I,-1.66,.56,2.81],[I,-1.93,.42,3.15],[I,-2.18,.59,3.01],[I,-2.12,.88,3.31],[I,-2.02,1.09,2.94],[I,-1.99,.56,2.76],[G,-1.21,.65,2.635],[W,-1.66,.69,3.2],[I,-1.99,.59,3.3]],C=new R;for(const[X,V,se,Y]of F){const re=D(V,se,Y);E(X,re,v(g,.009,.015),.006);for(let fe=0;fe<12;fe++){const Q=fe*2.4+v(g,-.44,.44),ye=v(g,.072,.213),ue=X.clone().lerp(re,v(g,.26,.98)),xe=Y+v(g,-.12,.186),ve=Math.max(Math.min(xe,ue.y)<2.98?.444:.22,se+ye*Math.cos(Q)),_e=D(V+ye*Math.sin(Q),ve,xe);E(ue,_e,.004,.002);const Ye=Rt.smoothstep(xe,2.68,3.49),Qe=Math.round(42*$);for(let tt=0;tt<Qe;tt++){const kt=Math.sqrt((tt+y())/Qe);C.lerpVectors(ue,_e,kt);const yt=Ye*kt,Ft=Mt(y,y()<.39+.61*yt?2:1).multiplyScalar(v(y,.73,1.48)+yt*1.17);Ft.r*=1.05+.51*yt,ot(h,C.x,C.y,C.z,v(y,.38,2.65)-.29*yt,Q+2.4*tt,y()*6.28,v(y,.05,.091),Ft)}}}const H=D(-1.64,.36,3.124),ae=D(-1.48,-.05,3.018),K=D(-1.454,-.247,2.862);E(W,H,.014,.011),E(H,ae,.011,.009),E(ae,K,.009,.008);const O=qe(21962248);for(const[X,V,se,Y]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const re=D(X,V,se);E(K,re,.007,.004);for(let fe=0;fe<7;fe++){const Q=2.4*fe,ye=K.clone().lerp(re,v(O,.31,.98)),ue=D(X+Y*Math.cos(Q),V+.038*Math.sin(Q),se+v(O,-.107,.073));E(ye,ue,.003,.0015);const xe=Math.round(34*$);for(let ve=0;ve<xe;ve++){C.lerpVectors(ye,ue,Math.sqrt((ve+O())/xe));const _e=Mt(O,O()<.39?2:1).multiplyScalar(v(O,.73,1.48));ot(h,C.x,C.y,C.z,v(O,.87,2.73),Q+ve*2.4,O()*6.28,v(O,.043,.079),_e)}}}}{const g=qe(21962287),y=qe(22872197),D=(K,O,X)=>{const[V,se]=B(ft,K,-X);return new R(V,O,se)},q=(K,O,X,V)=>U(K.x,K.y,K.z,O.x,O.y,O.z,X,V),E=D(1.13,.31,.34),G=D(1.19,1.39,.27),I=D(1.04,1.67,.236),W=D(.82,2.08,.268);q(E,G,.032,.022),q(G,I,.022,.016),q(I,W,.016,.011);const F=[[W,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[W,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[I,[[.81,1.92],[.69,1.86],[.65,1.61]]],[G,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[W,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[W,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[I,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[K,O]of F){let X=K;for(const[V,[se,Y]]of O.entries()){const re=D(se,Y,v(g,.295,.359));q(X,re,.011-.0015*V,.009-.0014*V);const fe=Y>2.3?10:4;for(let Q=0;Q<fe;Q++){const ye=X.clone().lerp(re,(Q+.5)/fe),ue=D(se+v(g,-.018,.098),Y+v(g,Math.abs(se)<.46?-.01:-.075,.132),v(g,.326,.459));q(ye,ue,.004,.0018);const xe=new R;for(let _e=0;_e<Math.round(9*$);_e++)xe.lerpVectors(ye,ue,y()),ot(h,xe.x,xe.y,xe.z,v(y,.42,2.41),_e*2.4,y()*6.28,v(y,.048,.103),Mt(y,1));if(Q%4===0)continue;const ve=Vo(y);for(let _e=0;_e<Math.round(13*$);_e++)xe.lerpVectors(ye,ue,v(y,.42,1)),ot(i,xe.x,xe.y,xe.z,y()*6,y()*6,y()*6,v(y,.027,.059),ve.clone().multiplyScalar(v(y,.65,1.34)))}X=re}}const C=qe(228741),H=qe(219641),ae=[[W,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[W,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[I,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[I,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[W,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[W,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[W,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[K,O]of ae){let X=K;for(const[V,se]of O){const Y=D(V,se,v(C,.355,.452));q(X,Y,X===K?.016:.01,.007);for(let re=0;re<8;re++){const fe=X.clone().lerp(Y,(re+.5)/8),[Q]=rt(ft,fe.x,fe.z),ye=v(C,-.132,.205),ue=D(Q+v(C,-.094,.094),Math.max(Math.abs(Q)<.6?2.56:0,fe.y+ye),v(C,.367,.592));q(fe,ue,.004,.0015);const xe=new R;for(let ve=0;ve<Math.round(24*$);ve++)xe.lerpVectors(fe,ue,H()),ot(h,xe.x,xe.y,xe.z,v(H,.32,2.7),ve*2.4,H()*6,v(H,.046,.091),Mt(H).multiplyScalar(v(H,.86,1.72)));if(C()<.17)for(let ve=0;ve<6;ve++)xe.lerpVectors(fe,ue,v(H,.7,1)),ot(i,xe.x,xe.y,xe.z,H()*6,H()*6,H()*6,v(H,.026,.051),Vo(H))}X=Y}}}{const g=qe(22872196),y=new zo(1,7),D=y.getAttribute("position"),q=V=>Math.sign(V)*Math.pow(Math.abs(V),.58);for(let V=0;V<D.count;V++){const se=D.getX(V),Y=D.getY(V),re=D.getZ(V),fe=.014*Math.sin(13*se+9*re+8*Y),Q=q(Y),ye=.068*Math.sin(5*se+1.7*re)+.044*Math.cos(8*re-3*se),ue=.86+.545*Q+(.5+.5*Q)*ye,xe=Rt.smoothstep(Q,-.96,-.08),ve=Rt.smoothstep(ue,.427,.62),_e=ve*Rt.smoothstep(se,-.14,.75),Ye=1.145+.125*xe+q(se)*(.47+.111*xe+fe-.055*Q*Q)+_e*(.269-.062*Q+.026*Math.cos(8*re+4*Y)),Qe=-.56-.04*xe+q(re)*(.291+.024*xe+fe-.052*Q*Q)-ve*(.042+.029*Math.max(0,-re))-.026*_e,[tt,kt]=B(ft,Ye,Qe);D.setXYZ(V,tt,ue,kt)}y.computeVertexNormals(),b.push(y);const E=new R,G=new R,I=V=>{const se=3*Math.floor(V()*D.count/3);E.fromBufferAttribute(D,se).lerp(G.fromBufferAttribute(D,se+1),V()),E.lerp(G.fromBufferAttribute(D,se+2),1-Math.sqrt(V()))};for(let V=0;V<Math.round(4900*$);V++){if(I(g),E.y<.522)continue;const se=Rt.smoothstep(E.y,.34,1.4),Y=Mt(g,2).multiplyScalar(v(g,.75,1.46)+se*.69);ot(h,E.x,E.y,E.z,v(g,.12,2.36),V*2.4,g()*6.28,v(g,.052,.082),Y)}const W=qe(22872143),F=qe(21962328);for(let V=0;V<38;V++){const se=.783+.835*(V+W())/38,Y=.303*Rt.smoothstep(se,1.4,1.61),re=.815+.0635*Math.floor(V/3),fe=-.81-.079*(re-.775),[Q,ye]=B(ft,re,fe),[ue,xe]=B(ft,re+.018*Math.sin(31*re),fe-.019),ve=.453+.012*Math.sin(22*re);V%3===0&&U(Q,.349,ye,ue,ve,xe,.009,.006);const _e=se+Y+v(W,-.07,.117),[Ye,Qe]=B(ft,_e,v(W,-.968,-.922)),tt=v(W,.524,.736),kt=-1.04-.18*Rt.smoothstep(se,.82,1.58)+.265*Rt.smoothstep(se+Y,1.4,1.54),[yt,Ft]=B(ft,se+Y+v(F,-.055,.05),kt+v(F,.008,.083)),We=v(F,.465,.505);U(ue,ve,xe,yt,We,Ft,.004,.003),U(yt,We,Ft,Ye,tt,Qe,.003,.002);for(let nt=0;nt<Math.round(37*$);nt++){const ct=W(),pt=Mt(W,W()<.44?2:0).multiplyScalar(v(W,.82,1.51)),At=ct<.43?ct/.43:(1-ct)/.57,Dt=We+At*((ct<.43?ve:tt)-We);ot(f,yt+At*((ct<.43?ue:Ye)-yt),Dt,Ft+At*((ct<.43?xe:Qe)-Ft),v(W,.31,2.24),nt*2.4,W()*6,Math.min(.82*(Dt-.425),v(W,.043,.079)),pt)}}const C=qe(25402196),H=qe(21962286);for(let V=0;V<340;V++){I(H);const[se,Y]=rt(ft,E.x,E.z);if(E.y<.76||se>.89||Y>-.51)continue;const[re,fe]=B(ft,Math.max(.592,se-v(H,.08,.175)),Y-.066),Q=E.y+v(H,-.018,.131);U(E.x,E.y,E.z,re,Q,fe,.005,.002);for(let ye=0;ye<Math.round(15*$);ye++){const ue=H();ot(f,E.x+(re-E.x)*ue,E.y+(Q-E.y)*ue,E.z+(fe-E.z)*ue,v(H,.27,2.1),ye*2.4,H()*6,v(H,.045,.073),Mt(H,2))}if(V%2)for(let ye=0;ye<5;ye++)ot(f,re,Q,fe,H()*6,ye*2.4,H()*6,v(H,.023,.045),Mt(C,2))}const ae=qe(21962327);for(let V=0;V<192;V++){I(ae);const[se,Y]=rt(ft,E.x,E.z);if(E.y<.55||Y>-.77&&E.y<1.25)continue;const[re,fe]=B(ft,se+v(ae,-.024,.024),Math.max(-1.023,Y-(Y<-.77?.044:.016))),Q=E.y+v(ae,.012,.061);U(E.x,E.y,E.z,re,Q,fe,.004,.002);const ye=3+Math.floor(ae()*4),ue=Y<-.83&&se>.89&&Q>.77&&Q<1.24&&(se>1.58||V%2===0),xe=Math.abs(se-.85)<.035&&Q>1.3&&Q<1.4&&Y>-.86&&Y<-.68||Math.abs(se-1.71)<.08&&Q>1.37&&Y>-.8&&Y<-.71;for(let ve=0;ve<ye;ve++){const _e=v(ae,.68,1.25),Ye=ue?new et(.49*_e,.63*_e,.99*_e):Mt(C,2).multiplyScalar(_e);xe&&Ye.setRGB(.42*_e,.56*_e,.95*_e),ot(ue?l:f,re,Q,fe,v(ae,.15,2.45),ve*2.4+V,ae()*6.28,v(ae,.021,.044),Ye)}}const K=qe(22872146),O=new Nr,X=new Mo;O.direction.set(ft.cx,0,ft.cz);for(const[V,se]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Y,re]=B(ft,V+v(K,-.036,.051),-1.12);O.origin.set(Y,se-.052,re);let fe=1/0;for(let xe=0;xe<D.count;xe+=3)X.setFromAttributeAndIndices(D,xe,xe+1,xe+2),O.intersectTriangle(X.a,X.b,X.c,!1,G)&&(fe=Math.min(fe,G.distanceTo(O.origin)));if(!Number.isFinite(fe))continue;O.at(fe,E);const[Q,ye]=B(ft,V,v(K,-1.026,-1.011));U(E.x,E.y,E.z,Q,se,ye,.0038,.002);for(let xe=0;xe<8;xe++){const ve=(xe+K())*.096,_e=Mt(K,2).multiplyScalar(v(K,.83,1.38));ot(f,E.x+ve*(Q-E.x),E.y+ve*(se-E.y),E.z+ve*(ye-E.z),v(K,.33,2.18),xe*2.4,K()*6,v(K,.029,.046),_e)}const ue=4+Math.floor(4*K());for(let xe=0;xe<ue;xe++){const ve=2.4*xe,_e=.025*Math.sqrt(xe/ue),[Ye,Qe]=B(ft,V+_e*Math.cos(ve),-1.036),tt=se+_e*Math.sin(ve);U(Q,se,ye,Ye,tt,Qe,.0016,.001);const kt=v(K,.89,1.38);ot(l,Ye,tt,Qe,v(K,.69,1.84),v(K,-.43,1.44),ve,v(K,.016,.027),new et(.46*kt,.61*kt,1.04*kt))}}}const H0=new zo(1,4);{const g=ft,y=qe(21962287),D=qe(2287591),q=H0,E=q.getAttribute("position"),G=V=>Math.sign(V)*Math.pow(Math.abs(V),.66);for(let V=0;V<E.count;V++){const se=E.getX(V),Y=E.getY(V),re=E.getZ(V),fe=.018*Math.sin(7*se+9*re+5*Y),Q=1-.24*Rt.smoothstep(Y,-.36,.91),[ye,ue]=B(g,-1-.035*Y+G(se)*(.251+fe)*Q,-.43+G(re)*(.134+fe)*Q);E.setXYZ(V,ye,.815+G(Y)*(.462+fe)-.044*se+.028*re,ue)}q.computeVertexNormals(),b.push(q);const I=q.getAttribute("normal"),W=new R,F=new R,C=new R,H=new R,ae=new R,K=new R,O=new j0,X=new Mo;for(let V=0;V<E.count;V+=3){X.setFromAttributeAndIndices(E,V,V+1,V+2),C.fromBufferAttribute(I,V);const se=-C.x*g.cx-C.z*g.cz,Y=.18+.82*Rt.smoothstep(se,-.45,.68),re=Math.floor(X.getArea()*Y*2950*Math.sqrt($)+y());for(let fe=0;fe<re;fe++){if(W.lerpVectors(X.a,X.b,y()).lerp(X.c,1-Math.sqrt(y())),W.y<.458)continue;H.set(0,1,0),Math.abs(C.y)>.94&&H.set(1,0,0),H.cross(C).normalize().applyAxisAngle(C,y()*Math.PI);const Q=Rt.smoothstep(W.y+v(y,-.108,.108),.68,1.32),ye=Rt.smoothstep(.55*C.y+.36*se+v(D,-.42,.42),-.25,.93),ue=Mt(y,2).multiplyScalar(v(y,.58,1.12)+.72*ye+.19*Q);ue.r*=1.08+.34*ye,ue.b*=.61,W.y>1.17&&y()<.1&&ue.setRGB(.37,.13,.036);for(const xe of[-1,1]){ae.copy(H).multiplyScalar(xe).applyAxisAngle(C,v(D,-.51,.51)).addScaledVector(C,v(y,.26,1.08)),ae.y+=v(y,-.27,.31)+.54*Q,ae.normalize(),K.crossVectors(ae,C).normalize().applyAxisAngle(ae,v(y,-.78,.78)),O.makeBasis(K,ae,F.crossVectors(K,ae));const ve=v(y,.03,.051+.007*Q)*(.93+.18*ye)*Rt.smoothstep(W.y,.39,.49);O.scale(F.set(ve*v(D,.68,1.05),ve,ve)).setPosition(W),f.add(O,ue.clone().multiplyScalar(v(y,.64,1.26)))}}}}if(ne){const g=ne.getAttribute("position"),y=new R,D=new R,q=new Mo,E=new R,G=new R,I=new R,W=new j0,F=qe(246422651);for(let C=0;C<g.count;C+=3){q.setFromAttributeAndIndices(g,C,C+1,C+2).getNormal(D);const H=D.x*st.cx+D.z*st.cz,ae=D.x*st.ax+D.z*st.az,K=Math.floor(2380*Math.sqrt($)*q.getArea()*Math.max(ae,H,D.y,0)+F());for(let O=0;O<K;O++){y.lerpVectors(q.a,q.b,F()).lerp(q.c,1-Math.sqrt(F()));const[X,V]=rt(st,y.x,y.z);if(y.y<.164||V<-1.666||X<-3.627)continue;const se=Mt(F,2).multiplyScalar(v(F,1.05,1.84)+.39*Math.max(0,D.y));se.r*=1.23,se.b*=.78,E.set(0,1,0),Math.abs(D.y)>.94&&E.set(1,0,0),E.cross(D).normalize().applyAxisAngle(D,F()*6.28).addScaledVector(D,v(F,.25,.98)).normalize(),G.crossVectors(E,D).normalize().applyAxisAngle(E,v(F,-.63,.63)),W.makeBasis(G,E,I.crossVectors(G,E));const Y=Math.min(v(F,.059,.094),.88*(-V-.944));f.add(W.scale(I.set(1.18*Y,Y,Y)).setPosition(y),se)}}}{const g=H0.getAttribute("position"),y=qe(23272287),D=new Mo,q=new R,E=new R,G=new R,I=new R,W=new R,F=new j0;for(let C=0;C<g.count;C+=3){if(D.setFromAttributeAndIndices(g,C,C+1,C+2).getNormal(E),Math.min(D.a.y,D.b.y,D.c.y)>.52)continue;const H=Math.floor(5100*Math.sqrt($)*D.getArea()+y());for(let ae=0;ae<H;ae++){if(q.lerpVectors(D.a,D.b,y()).lerp(D.c,1-Math.sqrt(y())),q.y<.405||q.y>.52)continue;const[K,O]=rt(ft,q.x,q.z);if(O>-.35)continue;const X=Math.min(v(y,.049,.086),.78*(q.y-.388),.8*Math.min(K+1.37,-.63-K,O+.67,-.19-O));if(X<.015)continue;const V=Mt(y,2).multiplyScalar(v(y,.95,1.65));V.r*=1.23,V.b*=.65,G.set(0,1,0).cross(E).normalize().applyAxisAngle(E,y()*6.28).addScaledVector(E,v(y,.33,1.26)),G.y+=.41,G.normalize(),I.crossVectors(G,E).normalize().applyAxisAngle(G,v(y,-.61,.61)),F.makeBasis(I,G,W.crossVectors(I,G)),f.add(F.scale(W.set(X*1.12,X,X)).setPosition(q),V)}}}if(Ke){const g=hn.walls.find(ae=>ae.id===$o.sign.wall),[y,D]=g.points,q=f0(y,[D[0]-y[0],D[1]-y[1]]),E=g.height+.065,G=(ae,K,O)=>{const[X,V]=B(q,ae,K);return new R(X,E+O,V)},I=(ae,K,O,X)=>U(ae.x,ae.y,ae.z,K.x,K.y,K.z,O,X),W=G(.74,.34,.166);I(Ke,W,.047,.029);const F=qe(23282464),C=qe(24642540),H=new R;for(let ae=0;ae<8;ae++){const K=.448+.134*ae,O=.108+.111*Math.sin(ae*.44)+v(F,-.043,.041),X=G(K,v(F,.043,.147),O);I(W,X,.016,.007);for(let V=0;V<10;V++){const se=V*2.4+v(F,-.52,.52),Y=v(F,-.11,.191),re=G(K+.118*Math.sin(se),-.066+.137*Math.cos(se),Math.max(.089,O+Y));I(X,re,.004,.0018);const fe=Y>.058&&F()<.21,Q=Math.round(15*$);for(let ye=0;ye<Q;ye++){const ue=Math.sqrt((ye+C())/Q);H.lerpVectors(X,re,ue);const xe=Mt(C,2).multiplyScalar(v(C,.75,1.49)*(.74+.53*ue));xe.r*=1.48,fe&&ue>.82&&xe.setRGB(.43,.083,.035);const ve=Math.min(.84*(H.y-E),v(C,.061,.1)*Math.sqrt(.5/$));ot(f,H.x,H.y,H.z,v(C,.29,2.22),se+2.4*ye,v(C,-.9,.9),ve,xe)}}}}{const g=qe(29742363),y=qe(22012972),D=(se,Y,re)=>{const[fe,Q]=B(Jt,se,Y);return new R(fe,re,Q)},q=(se,Y)=>se+Y>2.45&&se-Y<4.27||se+Y>6.31&&se-Y<8.11,E=new R,G=Math.round(6+7*$);for(const se of Vn){const Y=se>6?.713:se<3?.69:.644;for(const re of[-.3,0,.3]){const fe=se+re,Q=q(fe,.32)?.968:1.015,ye=D(fe,Q,.316),ue=D(fe,Q,v(g,.363,.384)),xe=D(fe+v(g,-.033,.033),Q,v(g,.495,.527));U(ye.x,ye.y,ye.z,ue.x,ue.y,ue.z,.015,.012),U(ue.x,ue.y,ue.z,xe.x,xe.y,xe.z,.012,.007);const ve=v(g,.83,1.27),_e=Y+v(g,-.018,.023)+(fe>7.59?.084:0);for(const[Ye,Qe,tt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[_e,.975,2]]){const kt=Ye<.48?ue:xe;for(const yt of[-.154,-.052,.052,.154]){const Ft=fe+yt+v(g,-.022,.022),We=D(Ft,Qe+v(g,-.014,.014),Ye+v(g,-1,1)*(tt?.031:.008));U(kt.x,kt.y,kt.z,We.x,We.y,We.z,.0045,.0017);const nt=y()*Math.PI*2;for(let ct=0;ct<G;ct++){E.lerpVectors(kt,We,v(y,.59,1));const[pt,At]=rt(Jt,E.x,E.z),s0=q(pt,.17)?Qe>1.1?.498-E.y:1.111-At:1.34-At,o0=.89*Math.min(At-.797,s0),n0=v(y,.095,.133)*Math.pow(.5/$,.27),Zt=Mt(y,2).multiplyScalar(ve*(.77+.21*tt)*v(y,.78,1.33));Zt.r*=1.27;const Ht=tt?v(y,.61,1.98)-.14*tt:v(y,.62,1.69);ot(f,E.x,E.y,E.z,Ht,nt+ct*2.4,v(y,-.44,.44),Math.min(n0,o0,(E.y-.322)*(tt?2.35:4.45)),Zt)}}}}}const I=(se,Y,re,fe,Q)=>{const ye=D(Y,re,fe);return U(se.x,se.y,se.z,ye.x,ye.y,ye.z,Q,Q*.72),ye},W=qe(31722974),F=qe(31712363),C=(se,Y,re,fe,Q)=>{const ye=I(se,Y,re,fe,.014);for(let ue=0;ue<10;ue++){const xe=se.clone().lerp(ye,v(W,.44,1)),[ve,_e]=rt(Jt,xe.x,xe.z),Ye=ue*2.4+v(W,-.4,.4),Qe=I(xe,ve+Math.cos(Ye)*Q,Rt.clamp(_e+Math.sin(Ye)*.096,.948,q(ve,.32)?.961:1.159),xe.y+v(W,-.09,.155),.004),tt=Qe.y>1.41&&F()<.33,kt=v(F,.109,.151)*(tt?.82:1),yt=v(F,.69,1.22),Ft=7+Math.round(2*$);for(let We=0;We<Ft;We++){const nt=Ye+(We+v(F,-.17,.17))*Math.PI*2/Ft,ct=tt?Mt(F,2).multiplyScalar(1.63):new et(.039,.095,.058);ct.multiplyScalar(yt*v(F,.78,1.25));const pt=v(F,1.05,2.07)-(tt?.54:0);ot(c,Qe.x,Qe.y,Qe.z,pt,nt,v(F,-.19,.19),kt*v(F,.81,1),ct)}}},H=I(D(5.773,1.144,.316),5.773,1.144,.64,.047),ae=I(H,6.045,.942,.918,.037),K=I(ae,5.893,1.104,1.18,.028),O=I(K,5.985,1.077,1.57,.022),X=I(ae,6.264,.96,1.21,.025),V=I(X,6.372,.951,1.568,.019);C(H,5.59,1.079,.844,.134),C(ae,5.648,1.04,.939,.121),C(K,5.664,1.096,1.369,.134),C(O,5.728,1.109,1.765,.134),C(O,6.111,1.026,1.685,.143),C(V,6.243,.954,1.831,.132),C(V,6.521,.958,1.725,.135),C(X,6.495,.948,1.324,.127),C(X,6.124,1.022,1.323,.141)}const c0=[h.build("leaves"),f.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),l.build("flowers"),d.build("fan-palms"),p.build("feather-palms"),u.build("blades"),m.build("lawn-tufts"),w.build("fallen-petals"),x.build("dry-leaves"),k.build("herbs"),p0.build("elena-straps")];if(T.vertexCount){const g=new qt(T.build(),e.ironBlack);g.castShadow=!0,g.receiveShadow=!0,r.add(g)}for(const g of c0)g&&r.add(g);const xt=(g,y,D)=>{if(!g.length)return;const q=ns(g),E=new qt(q,y);E.castShadow=!0,E.receiveShadow=!0,E.name=D,r.add(E)};return xt(A,e.bark,"trunks"),z.length&&xt(z,Fn(new et(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ut.push(...Ee),xt(Ut,Fn(new et(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),xt(P,e.palmBark,"palm-trunks"),xt(_,e.foliageCore,"hedge-cores"),xt(b,e.foliageCore,"foliage-cores"),xt(M,e.soilMound,"soil-mounds"),{group:r,obstacles:Z,emitters:ee}}function ns(e){const o=[],s=[],a=[],t=[];for(const n of e){const h=(n.index,n),f=o.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),l=h.getAttribute("uv");for(let d=0;d<c.count;d++)o.push(c.getX(d),c.getY(d),c.getZ(d)),i?s.push(i.getX(d),i.getY(d),i.getZ(d)):s.push(0,1,0),l?a.push(l.getX(d),l.getY(d)):a.push(0,0);if(h.index)for(let d=0;d<h.index.count;d++)t.push(h.index.getX(d)+f);else for(let d=0;d<c.count;d++)t.push(f+d);n.dispose()}const r=new Ao;return r.setAttribute("position",new k0(o,3)),r.setAttribute("normal",new k0(s,3)),r.setAttribute("uv",new k0(a,2)),r.setIndex(o.length/3>65535?new D1(t,1):new I1(t,1)),r.computeBoundingSphere(),r}let N0=[],qs=[];function Po(e,o,s,a,t=28){const r=new G1(e.map(([n,h])=>new W0(n,h)),t);return r.translate(o,s,a),r}function ja(e,o,s=0){for(const a of bo)if(hs(a,e,o).d<=a.hw+s)return!0;for(const a of to)if(io(a,e,o,s))return!0;return e>It.x0-s&&e<It.x1+s&&o>It.z0-s&&o<It.z1+s}function P2(){const e=[];for(const s of bo)for(const a of gc(s,s.front))e.push([ro(a)]);e.push([ro(a0(Ne,-2.6,lo+.01,-at-.3,at+.3))]);for(const{side:s,bays:a}of Bs)for(const t of a)e.push([ro(a0(Ne,t-ks/2-.04,t+ks/2+.04,s*(at+.25),s*(at+un+.12)))]);e.push([ro(a0(Ne,D0.a0,D0.a1,-D0.hw,D0.hw))]),e.push([ro(a0(Ne,U0.a0-.01,U0.a1+.3,-1.7-.32,U0.hw+.32))]),e.push([ro(a0(C0,-1,oo+1.05,-v0-.3,v0+.3))]),e.push([ro([[It.x0,It.z0],[It.x1,It.z0],[It.x1,It.z1],[It.x0,It.z1]])]);for(const s of Un)e.push([ro(s)]);e.push([ro(N1)]),e.push([ro(a0(vn,-.4,4.55,-.6,.6))]),e.push([ro(a0(E0,-1.2,fo+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([ro(o)]),e}function ro(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],a=o[o.length-1];return(s[0]!==a[0]||s[1]!==a[1])&&o.push([s[0],s[1]]),o}function y1(e,o,s){for(const a of e){if(!Bo(o,s,a[0]))continue;let t=!1;for(let r=1;r<a.length;r++)Bo(o,s,a[r])&&(t=!0);if(!t)return!0}return!1}function _o(e){return(o,s,a,t,r,n,h)=>{const f=(s+a)/2,c=(t+r)/2,i=e.p[0]+e.d[0]*f+e.n[0]*c,l=e.p[1]+e.d[1]*f+e.n[1]*c;o.obox(i,l,e.d[0],e.d[1],Math.abs(a-s),Math.abs(r-t),n,h)}}function A2(e,o,s,a,t,r){const n=(p,u)=>[o.p[0]+o.d[0]*p+o.n[0]*u,o.p[1]+o.d[1]*p+o.n[1]*u],h=n(s,.02),f=n(a,.02),c=n(a,r),i=n(s,r),l=t-r*.38;e.awning.quad([h[0],t,h[1]],[i[0],l,i[1]],[c[0],l,c[1]],[f[0],t,f[1]]),e.awning.quad([i[0],l,i[1]],[i[0],l-.2,i[1]],[c[0],l-.2,c[1]],[c[0],l,c[1]]);const d=_o(o);for(const p of[s+.05,a-.05])d(e.ironB,p-.01,p+.01,0,r,l-.02,l)}function T2(e,o,s,a,t){const r=_o(o),n=t/2;Yo(e,r,s,.85,a+.1,a+2.15),r(e.timberDark,s-n,s+n,0,.95,a-.12,a);for(const u of[s-n+.1,s,s+n-.1])r(e.timberDark,u-.05,u+.05,0,.85,a-.3,a-.12);r(e.timber,s-n,s+n,.88,.95,a+.95,a+1);for(let u=s-n+.04;u<=s+n-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,a,a+.95);for(const u of[-1,1]){r(e.timber,s+u*n-.035,s+u*n+.035,0,.95,a+.95,a+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,s+u*n-.009,s+u*n+.009,m-.009,m+.009,a,a+.95)}const h=(u,m)=>[o.p[0]+o.d[0]*u+o.n[0]*m,o.p[1]+o.d[1]*u+o.n[1]*m],f=a+2.55,c=h(s-n-.15,0),i=h(s+n+.15,0),l=h(s+n+.15,1.15),d=h(s-n-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([d[0],f-.42,d[1]],[l[0],f-.42,l[1]],[i[0],f,i[1]],[c[0],f,c[1]],[0,0],[t+.3,0],[t+.3,p],[0,p]),e.soffit.quad([c[0],f-.05,c[1]],[i[0],f-.05,i[1]],[l[0],f-.46,l[1]],[d[0],f-.46,d[1]]),r(e.terra,s-n-.15,s+n+.15,1.08,1.15,f-.5,f-.42);for(const u of[-1,1])r(e.timberDark,s+u*(n+.05)-.05,s+u*(n+.05)+.05,0,1.05,f-.5,f-.42),r(e.timberDark,s+u*(n+.05)-.04,s+u*(n+.05)+.04,0,.08,f-1.1,f-.42)}function E2(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new Yn(e);return s.colorSpace=Ua,s.anisotropy=4,Nt({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ba(e,o,s,a,t=e.pane){const r=a-.51,[n,h]=B(o,s,0);for(const f of[-.077,.077])for(const c of[-.077,.077])gt(e.ironB,o,s+f-.006,s+f+.006,c-.006,c+.006,r,r+.245);if(o===Ne){N0.push(Po([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,h));for(const[l,d]of[[.252,.132],[.28,.084],[.345,.019]])N0.push(new rs(d,.004,6,24).rotateX(Math.PI/2).translate(n,r+l,h));const f=a0(o,s-.074,s+.074,-.074,.074);for(let l=0;l<f.length;l++){const[d,p]=f[l],[u,m]=f[(l+1)%f.length];t.quad([d,r,p],[u,r,m],[u,r+.244,m],[d,r+.244,p])}e.ironB.horizontal(a0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let c=a0(o,s-.09,s+.09,-.09,.09),i=r-.012;for(const[l,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=a0(o,s-l,s+l,-l,l);for(let u=0;u<4;++u){const m=(u+1)%4;e.ironB.quad([c[u][0],i,c[u][1]],[c[m][0],i,c[m][1]],[p[m][0],r-d,p[m][1]],[p[u][0],r-d,p[u][1]])}c=p,i=r-d}e.ironB.horizontal(c,i,!1)}else gt(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);gt(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),N0.push(Po([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,h)),o===Ne?N0.push(Po([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,h)):N0.push(Po([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,h))}function M1(e,o,s,a,t,r,n,h){const f=[o.d[0]*Math.cos(n)*h+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*h+o.n[1]*Math.sin(n)],c=o.p[0]+o.d[0]*s+o.n[0]*.03,i=o.p[1]+o.d[1]*s+o.n[1]*.03,l=c+f[0]*(a/2),d=i+f[1]*(a/2),p=[f[0]*h,f[1]*h];e.timber.obox(l,d,p[0],p[1],a,.035,t,t+.06),e.timber.obox(l,d,p[0],p[1],a,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(l+f[0]*u*(a/2-.025),d+f[1]*u*(a/2-.025),p[0],p[1],.05,.035,t,r);for(let u=t+.08;u<r-.08;u+=.055)e.timber.obox(l,d,p[0],p[1],a-.08,.026,u,u+.035)}function mo(e,o,s,a,t,r,n,h=e.timber){o(h,s,s+.05,n,n+.035,t,r),o(h,a-.05,a,n,n+.035,t,r),o(h,s,a,n,n+.035,t,t+.06),o(h,s,a,n,n+.035,r-.06,r);for(let c=t+.08;c<r-.08;c+=.055)o(h,s+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function Bn(e,o,s,a,t,r,n,h=!1){const f=a/2+.06,c=.016,i=h?-.005:.01;for(let l=s-f+.05;l<=s+f-.04;l+=.105)o(e.ironG,l-c/2,l+c/2,n-c,n,t-.02,r+.02);for(const l of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-f,s+f,n-c*1.4,n+.004,l-.012,l+.012),o(e.ironG,s-f-.01,s-f+.01,i,n,l-.01,l+.01),o(e.ironG,s+f-.01,s+f+.01,i,n,l-.01,l+.01);if(h)for(const l of[s-f,s+f])o(e.ironG,l-.008,l+.008,n-c,n,t-.02,r+.02);else for(let l=t+.2;l<r-.1;l+=.3)o(e.ironG,s-f-.008,s-f+.008,.02,n,l-.008,l+.008),o(e.ironG,s+f-.008,s+f+.008,.02,n,l-.008,l+.008);o(e.painted,s-f-.08,s+f+.08,0,n+.07,r+.03,r+.1),o(e.painted,s-f-.04,s+f+.04,0,n+.04,r+.1,r+.15),o(e.terra,s-f-.05,s+f+.05,0,n+.05,t-.1,t-.03)}let _n=[];function hr(e,o,s,a){e({obox:(r,n,h,f,c,i,l)=>_n.push([r,n,l,a])},o-.01,o+.01,0,.002,s,s+.01)}function Yo(e,o,s,a,t,r){const n=a/2;hr(o,s,t-.11,n+.08);const h=.17;o(e.glass,s-n,s+n,-.02,.006,t,r),o(e.painted,s-n-.12,s-n,0,h,t-.02,r+.12),o(e.painted,s+n,s+n+.12,0,h,t-.02,r+.12),o(e.painted,s-n-.12,s+n+.12,0,h,r,r+.12),o(e.painted,s-n-.17,s+n+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-n,s+n,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-n-.14,s+n+.14,0,h+.07,t-.06,t),o(e.painted,s-n-.1,s+n+.1,0,h-.02,t-.11,t-.06)}function D2(e,o,s,a,t){const r=a/2,n=2.12,h=t()<.7?e.timber:e.timberDark;o(h,s-r,s+r,-.04,0,0,n);const f=a>1.15?2:1,c=a/f;for(let i=0;i<f;i++){const l=s-r+i*c;for(let d=0;d<3;d++){const p=.18+d*.64;o(h,l+.09,l+c-.09,0,.022,p,p+.52)}o(e.ironB,l+c*(i===0?.85:.15)-.015,l+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,n+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,n+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,n,n+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,n+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,n+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,n+.09,n+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),hr(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function fr(e,o,s,a){o(e.painted,s-.13,s+.13,0,.03,a-.08,a+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,a+t*.028-.006,a+t*.028+.006)}function Wa(e,o,s,a){o(e.painted,s-.045,s+.045,.04,.13,.12,a-.15);for(let t=.6;t<a-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,a-.22,a-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function dr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function I2(e,o,s){const a=_o(o),t=(p,u,m=0)=>[o.p[0]+p*o.d[0]+m*o.n[0],u,o.p[1]+p*o.d[1]+m*o.n[1]],r=s?3.01:3.45,n=s?5.035:4.62,h=.1,f=-.17,c=s?.84:.76,i=s?.11:.98,l=i+c+(s?.3:.18),d=(p,u,m,b=m,M=o.H)=>{e.stucco.quadUV(t(u,b),t(p,m),t(p,M),t(u,M),[o.len-u,b],[o.len-p,m],[o.len-p,M],[o.len-u,M])};d(0,o.len,-.02,-.02,r),d(0,i,r),d(i+c,l,r),d(l+c,o.len,r);for(const p of[i,l]){const u=p+c;e.stucco.quad(t(p,r,f),t(p,r),t(p,n),t(p,n,f)),e.stucco.quad(t(u,r),t(u,r,f),t(u,n,f),t(u,n)),a(e.painted,p,u,f,.018,r-.036,r),e.painted.quad(t(p,r-.036),t(p,r-.036,.018),t(u,r-.036,.018),t(u,r-.036));const m=x=>n+4*h*x*(1-x);for(let x=0;x<12;x++){const k=p+c*x/12,S=p+c*(x+1)/12,T=m(x/12),A=m((x+1)/12);d(k,S,T,A),e.stucco.quad(t(k,T,f),t(k,T),t(S,A),t(S,A,f)),e.timberDark.quad(t(S,n-.04,f),t(k,n-.04,f),t(k,T,f),t(S,A,f))}e.glass.quad(t(u,r,f),t(p,r,f),t(p,n-.04,f),t(u,n-.04,f)),a(e.timberDark,p,u,f,-.08,n-.055,n-.024),e.timberDark.quad(t(p,n-.055,f),t(p,n-.055,-.08),t(u,n-.055,-.08),t(u,n-.055,f));for(const x of[p,u-.032])a(e.timberDark,x,x+.032,f,-.08,r,n-.055);const b=s?.385:.345,M=r+.014,w=n-.059;for(const x of[!1,!0]){const k=!s&&x&&p===i?80*Math.PI/180:0,S=Math.cos(k),T=Math.sin(k),A=x?u-.033-b*S:p+.033,z=-.073+b*T,P=(j,J,te)=>t(A+j*S+te*T,J,z-j*T+te*S),[_,,Z]=P(0,0,0),ee=_o({p:[_,Z],d:[o.d[0]*S-o.n[0]*T,o.d[1]*S-o.n[1]*T],n:[o.n[0]*S+o.d[0]*T,o.n[1]*S+o.d[1]*T]}),$=x?u-.033:p+.033;for(const j of[M+.12,w-.17])a(e.ironB,$-.011,$+.011,-.092,-.052,j,j+.05);const U=.036,ce=(j,J,te,je)=>{ee(e.timber,j,J,-.019,.019,te,je),e.timber.quad(P(j,te,-.019),P(j,te,.019),P(J,te,.019),P(J,te,-.019))};ce(0,U,M,w),ce(b-U,b,M,w);const de=(M+w)/2,he=s?21:11;for(const[j,J]of[[M,M+.05],[de-.03,de+.03],[w-.05,w]])ce(U,b-U,j,J);for(const j of[M+.05,de+.03])for(let J=0;J<he;J++){const te=j+.003+J*(s?.0425:.041),je=U,Me=b-U;e.timber.quad(P(Me,te,.015),P(je,te,.015),P(je,te+.032,-.014),P(Me,te+.032,-.014)),e.timberDark.quad(P(je,te,.015),P(Me,te,.015),P(Me,te+.026,-.014),P(je,te+.026,-.014)),e.timberDark.quad(P(je,te+.026,-.014),P(Me,te+.026,-.014),P(Me,te+.032,-.014),P(je,te+.032,-.014))}}}}function q2(e,o){const s=_o(o),a=(w,x,k)=>[o.p[0]+w*o.d[0]+k*o.n[0],x,o.p[1]+w*o.d[1]+k*o.n[1]],t=(w,x,k,S,T,A,z)=>{s(w,x,k,S,T,A,z),w.quad(a(x,A,S),a(x,A,T),a(k,A,T),a(k,A,S))},r=2.96,n=5.16,h=o.len-.095,f=w=>o.len-.126*w,c=(w,x,k)=>{const S=U=>[a(0,U,0),a(o.len,U,0),a(f(.945),U,.945),a(0,U,.945)],[T,A,z,P]=S(x),[_,Z,ee,$]=S(k);w.quad(T,P,z,A),w.quad(_,Z,ee,$),w.quad(z,P,$,ee),w.quad(P,T,_,$),w.quad(A,z,ee,Z)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),t(e.timberDark,0,h,.77,.895,n,n+.105),t(e.painted,0,h,.79,.946,n+.105,n+.21),t(e.painted,0,h,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,h-.19];for(const w of i){t(e.timber,w-.05,w+.05,.78,.88,r,n-.068);for(const[x,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,w-k,w+k,.763,.895,n+x,n+Math.min(0,x+.025))}const l=(w,x)=>{t(e.timber,w,x,.803,.863,r+.845,r+.89),t(e.timber,w,x,.807,.859,r+.055,r+.09);const k=Math.ceil((x-w)/.115);for(let S=1;S<k;S++){const T=w+(x-w)*S/k;s(e.timberDark,T-.012,T+.012,.818,.848,r+.09,r+.845)}};let d=0;for(const w of i)l(d,w-.05),d=w+.05;l(d,h);const p=.99,u=o.H-.09,m=n+.21,b=w=>a(w*o.len/f(p),u-.085,0),M=w=>a(w,m-.085,p);e.soffit.quad(b(0),M(0),M(f(p)),b(f(p)));for(let w=0;w<17;w++){const x=f(p)/17,k=S=>.038*(1-Math.cos(S*Math.PI/3));for(let S=0;S<6;S++){const T=(w+S/6)*x,A=(w+(S+1)/6)*x,z=k(S),P=k(S+1),_=a(T*o.len/f(p),u+z,0),Z=a(A*o.len/f(p),u+P,0),ee=a(A,m+P,p),$=a(T,m+z,p);e.eaveClay.quad(_,Z,ee,$);const U=a(T,m+z-.032,p),ce=a(A,m+P-.032,p);e.eaveClay.quad(ce,U,$,ee),e.painted.quad(M(A),M(T),U,ce),!w&&!S&&e.painted.quad(M(T),b(T),_,$),w===16&&S===5&&e.painted.quad(b(A),M(A),ee,Z)}}}function G2(e,o,s){const a=_o(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),n=t/r,h=R1.some(({facade:c})=>[o.p,o.q].every(([i,l])=>c.some(([d,p])=>Math.hypot(i-d,l-p)<.001))),f=o.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),l=s(),d=l<.62&&s()<.55;if(!h&&l<.62?(Yo(e,a,i,.8,1,2),d?(mo(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),mo(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(mo(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),mo(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&l<.8&&(Yo(e,a,i,.5,1.45,1.95),Bn(e,a,i,.5,1.45,1.95,.1)),f&&s()<.85){const p=s()<.5;dr(o.p,o.q)||(Yo(e,a,i,.8,3.55,4.75),p?(mo(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),mo(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(mo(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),mo(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}s()<.3&&fr(e,a,i+.9,.3)}t>3&&s()<.6&&Wa(e,a,t-.25,o.H)}function C2(e,o,s,a,t){e.stucco.obox(o,s,1,0,.6,.48,a,a+t),e.painted.obox(o,s,1,0,.7,.58,a+t,a+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,a+t+.06,a+t+.3);e.terra.obox(o,s,1,0,.8,.66,a+t+.3,a+t+.36),e.roof.obox(o,s,1,0,.74,.6,a+t+.36,a+t+.44)}function _2(e,o,s,a){Yo(e,o,s,.85,a+.1,a+2.15),o(e.painted,s-.85,s+.85,0,.55,a-.1,a),o(e.ironB,s-.85,s+.85,.5,.54,a+.92,a+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,a,a+.93);o(e.ironB,s-.86,s-.84,0,.54,a+.92,a+.96),o(e.ironB,s+.84,s+.86,0,.54,a+.92,a+.96)}function j2(e,o,s,a,t,r){o(e.ironB,s-.015,s+.015,0,.26,a+.33,a+.36),o(e.ironB,s-.04,s+.04,0,.02,a+.2,a+.42),o(e.lantern,s-.07,s+.07,.17,.31,a,a+.28),o(e.ironB,s-.095,s+.095,.145,.335,a+.28,a+.33),o(e.ironB,s-.05,s+.05,.19,.29,a+.33,a+.38),o(e.ironB,s-.08,s+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*s+r.n[0]*.24,h=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:n,y:a+.14,z:h,hanging:!1})}function W2(e,o,s,a,t,r){const{at:n,y:h}=qn.lamp,f=h-.12,c=h+.27,i=_o(o),l=(A,z,P)=>[o.p[0]+o.d[0]*(n+A)+o.n[0]*z,P,o.p[1]+o.d[1]*(n+A)+o.n[1]*z],[d,,p]=l(0,r,f);i(e.ironB,n-.05,n+.05,0,.025,f-.32,f-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,f-.109,f-.085);const u=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([A,z])=>new R(...l(0,A,f+z)));N0.push(new dn(new Hs(u),24,.011,6,!1)),N0.push(Po([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,f-.104,p));const m=new Tt,b=(A,z)=>[l(-A,r-A,z),l(A,r-A,z),l(A,r+A,z),l(-A,r+A,z)],M=b(.079,f),w=b(.142,c),x=b(.167,c+.03),k=b(.063,c+.164);for(let A=0;A<4;A++){const z=(A+1)%4;m.quad(M[A],M[z],w[z],w[A]),e.ironB.quad(x[A],x[z],k[z],k[A]);const P=new Vr(new R(...M[A]),new R(...w[A]));N0.push(new dn(P,1,.012,6,!1))}for(const[A,z,P]of[[.092,f-.026,f],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-A,n+A,r-A,r+A,z,P);N0.push(Po([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,c+.195,p));const S=new qt(m.build(),Nt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));S.name="elena-corner-frost",S.receiveShadow=!0;const T=new qt(Po([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,f,p,12),a.ceramicWhite);T.name="elena-corner-unlit-globe",s.add(S,T),t.push({x:d,y:f+.11,z:p,hanging:!1})}function R2(e,o,s,a){const t=_o(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),h=r/n,f=o.H>4.5;for(let c=0;c<n;c++){const i=h*(c+.5),l=s();if(l<.42?(Yo(e,t,i,.95,.85,1.95),s()<.6&&(mo(e,t,i-.46,i-.01,.86,1.94,.008),mo(e,t,i+.01,i+.46,.86,1.94,.008)),Bn(e,t,i,.95,.85,1.95,.26),s()<.5&&fr(e,t,i+.85,.32)):l<.62?D2(e,t,i,s()<.5?1:1.4,s):l<.78&&(Yo(e,t,i,.6,1.25,1.85),Bn(e,t,i,.6,1.25,1.85,.12)),o.kind==="pool"&&l<.78&&s()<.6&&A2(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),f&&o.kind==="pool"&&s()<.5)T2(e,o,i,3.3,Math.min(1.9,h*.8));else if(f){const d=s();if(d<.55){Yo(e,t,i,.9,3.55,4.85);const p=z1(s)*1.3+.15,u=z1(s)*1.3+.15;M1(e,o,i-.58,.46,3.55,4.85,Math.PI-p,1),M1(e,o,i+.58,.46,3.55,4.85,u,1)}else d<.75?_2(e,t,i,3.3):d<.85&&(Yo(e,t,i,.9,3.55,4.85),mo(e,t,i-.46,i-.01,3.56,4.84,.06),mo(e,t,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&s()<.7&&j2(e,t,Math.min(r-.3,i+h*.5),2.25,a,o)}r>3&&s()<.75&&Wa(e,t,.25,o.H),r>7&&s()<.5&&Wa(e,t,r-.25,o.H)}function z1(e){return e()}function L2(e,o){const s=_o(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ys(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,n=o.H-.06,h=(u,m)=>[o.p[0]+o.d[0]*u+o.n[0]*m,o.p[1]+o.d[1]*u+o.n[1]*m],f=h(-.05,.55),c=h(o.len+.05,.55),i=h(o.len+.05,-t),l=h(-.05,-t),d=Math.hypot(.55+t,r);e.roof.quadUV([f[0],n,f[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[l[0],n+r,l[1]],[0,0],[o.len+.1,0],[o.len+.1,d],[0,d]),e.soffit.quad([c[0],n-.05,c[1]],[f[0],n-.05,f[1]],[l[0],n+r-.05,l[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([f[0],n-.05,f[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[l[0],n+r-.05,l[1]]);const p=_o(o);for(let u=.18;u<o.len-.1;u+=.5)p(e.timberDark,u-.04,u+.04,0,.55-.12,n-.13,n-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[u,m]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const M=new co(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(u+o.d[0]*b-o.n[0]*.028,n+.018,m+o.d[1]*b-o.n[1]*.028),qs.push(M)}}p(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,n+r),p(e.terra,-.06,o.len+.06,-t-.12,-t+.1,n+r-.02,n+r+.07),p(e.terra,-.06,o.len+.06,-t-.08,-t+.06,n+r+.07,n+r+.12);for(const u of[-.05,o.len+.05]){const m=h(u,.55),b=h(u,-t);e.stucco.quad([m[0],n-.05,m[1]],[b[0],n-.05,b[1]],[b[0],n+r-.03,b[1]],[m[0],n-.03,m[1]]),e.stucco.quad([m[0],n-.03,m[1]],[b[0],n+r-.03,b[1]],[b[0],n-.05,b[1]],[m[0],n-.05,m[1]])}}function ds(e,o,s,a,t,r,n,h){const f=new ss;f.moveTo(-s,a),f.lineTo(-r,a),f.lineTo(-r,n),f.absarc(0,n,r,Math.PI,0,!0),f.lineTo(r,a),f.lineTo(s,a),f.lineTo(s,t),f.lineTo(-s,t),f.lineTo(-s,a);const c=new gs(f,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,l]=B(e,o,0),d=new j0().makeBasis(new R(e.az,0,-e.ax),new R(0,1,0),new R(e.ax,0,e.az));return d.setPosition(i,0,l),c.applyMatrix4(d),c}function gt(e,o,s,a,t,r,n,h){const[f,c]=B(o,(s+a)/2,(t+r)/2);e.obox(f,c,o.ax,o.az,a-s,r-t,n,h)}function F2(e){const o=new Tt,s=new go;s.name="architecture";const a=new Tt,t={stucco:new Tt,painted:new Tt,glass:new Tt,timber:new Tt,timberDark:new Tt,ironG:new Tt,ironB:new Tt,terra:new Tt,eaveClay:new Tt,roof:new Tt,lantern:new Tt,ceramic:new Tt,rubber:new Tt,soffit:new Tt,pane:new Tt,awning:new Tt,shutterG:new Tt,coir:new Tt,hose:new Tt},r=[],n=[],h=[],f=[],c=f0(y0.origin,y0.along),i=[];N0=[],qs=[],_n=[];const l=P2();for(const N of di)l.push([ro(N)]);const d=la.filter(N=>!N.passage||N.passage==="Calle Elena covered walkway").map(N=>[ro(N.ring),...N.holes.map(ro)]);let p=[];try{p=Ka.difference(Ka.union(d[0],...d.slice(1)),...l)}catch(N){console.warn("pilot: clipping failed",N),p=d.map(ne=>ne)}const u=(N,ne)=>{for(const me of la)if(Bo(N,ne,me.ring)){const le=us(me.id)/4294967296;return me.floors>=2?5.75+le*.5:me.floors===1?3.15+le*.3:2.6}return 5.9};for(const N of p){const ne=N[0];if(Math.abs(Gn(ne))<1.5)continue;let me=0,le=0;for(const Ee of ne)me+=Ee[0],le+=Ee[1];me/=ne.length,le/=ne.length;let be=u(me,le);if(!Bo(me,le,ne)){const Ee=ne[0],De=ne[1];be=u((Ee[0]+De[0])/2+.01,(Ee[1]+De[1])/2+.01)}t.stucco.seed=us(String(me.toFixed(1)))%997/997;const ge=qe(us(me.toFixed(1)+"/"+le.toFixed(1)))()<.62,we=N.map((Ee,De)=>{const Ge=Ee.slice(0,-1),L=Gn(Ge);return(De===0?L>0:L<0)?Ge:Ge.slice().reverse()});for(const Ee of we)for(let De=0;De<Ee.length;De++){const Ge=Ee[De],L=Ee[(De+1)%Ee.length],oe=L[0]-Ge[0],pe=L[1]-Ge[1],Le=Math.hypot(oe,pe);if(Le<.05)continue;const Be=[oe/Le,pe/Le],ze=[Be[1],-Be[0]],[$e,mt]=rt(F0,(Ge[0]+L[0])/2,(Ge[1]+L[1])/2),ht=$e>-2&&$e<32&&Math.abs(mt)<12?a:t.stucco,Vt=dr(Ge,L);Vt?I2(t,{p:Ge,d:Be,n:ze,len:Le,H:be},Vt==="loggia"):ht.quad([L[0],-.02,L[1]],[Ge[0],-.02,Ge[1]],[Ge[0],be,Ge[1]],[L[0],be,L[1]],0,-.02);const ie=(Ge[0]+L[0])/2+ze[0]*.5,Se=(Ge[1]+L[1])/2+ze[1]*.5;if(ui(ie,Se))continue;let Te="back";for(const Ie of bo)hs(Ie,ie,Se).d<Ie.front+.6&&(Te="lane");ie>It.x0&&ie<It.x1&&Se>It.z0&&Se<It.z1&&(Te="pool");{const Ie=Se>68?Ia:Da,ke=Ie[0]-ie,Ke=Ie[1]-Se,Gt=Math.hypot(ke,Ke);Te==="back"&&Gt<30&&(ke*ze[0]+Ke*ze[1])/Gt>.55&&Le>2.5&&(Te="pool")}const Re=io(to[0],ie,Se,.6)||io(to[1],ie,Se,.8)||io(to[3],ie,Se,.8);Re&&(Te="back");const Pe=si(ie,Se)?uo([...Object.values(t).map(Ie=>Ie.idx),N0,qs,n,_n]):void 0,Fe={p:Ge,q:L,d:Be,n:ze,len:Le,H:be,kind:Te};let Ue=.2;{const Ie=(Ge[0]+L[0])/2,ke=(Ge[1]+L[1])/2;for(;Ue<8&&Bo(Ie-ze[0]*Ue,ke-ze[1]*Ue,ne);)Ue+=.2}if(Te==="back"&&!Re&&Ee===we[0]&&Le>2.4){const Ie=(Ge[0]+L[0])/2+ze[0]*1.6,ke=(Ge[1]+L[1])/2+ze[1]*1.6;let Gt=Ie>tn.x0-12&&Ie<tn.x1+12&&ke>tn.z0-12&&ke<tn.z1+12&&!y1(p,Ie,ke);for(const dt of to)io(dt,Ie,ke,.6)&&(Gt=!1);Gt&&G2(t,Fe,qe(us("b"+Ge[0].toFixed(2)+","+Ge[1].toFixed(2))))}if(Te==="lane"||Te==="pool"){const Ie=qe(us(Ge[0].toFixed(2)+","+Ge[1].toFixed(2)));R2(t,Fe,Ie,n),Ie()<.35&&Le>2&&h.push({p:Ge,q:L,n:ze,top:Math.min(be,3.2)})}De<0||Ee!==we[0]||(ge||Te==="lane"||Te==="pool"?Le>.8&&Ys(t,Fe,Ue/2-.05):Vt==="loggia"?q2(t,Fe):Le>.3&&L2(t,Fe)),Pe==null||Pe()}if(ge&&Math.abs(Gn(ne))>28&&Bo(me,le,ne)){const Ee=qe(us("ch"+me.toFixed(1))),De=me+(Ee()-.5)*1.5,Ge=le+(Ee()-.5)*1.5;Bo(De,Ge,ne)&&C2(t,De,Ge,be-.1,1.7+Ee()*.5)}try{t.painted.horizontal(we[0],be,!0,void 0,we.slice(1))}catch{}}const m=Ne,b=6.15,M=lo;t.painted.horizontal(a0(m,0,M,-at-.26,at+.26),Oo,!1),gt(t.stucco,m,0,M,-at-.3,at+.3,Oo,b);const{risers:w,rampLength:x,rampAcross:k}=J0.level,S=(N,ne,me,le)=>{const be=a0(m,N,ne,me,le);for(let ge=0;ge<4;ge++){const[we,Ee]=be[ge],[De,Ge]=be[(ge+1)%4];t.terra.quad([we,0,Ee],[we,Xe,Ee],[De,Xe,Ge],[De,0,Ge])}t.terra.horizontal(be,0,!1)};S(w[2]+.04,M,-at,k[0]),S(J0.level.rampLength,M,k[0],at),S(D0.a0,D0.a1,-D0.hw,D0.hw);const T=Xe/w.length;for(let N=0;N<2;N++){const ne=w[N];gt(t.painted,m,ne,w[N+1],-at,k[0],0,(N+1)*T-.03),gt(t.terra,m,ne+.04,w[N+1],-at,k[0],(N+1)*T-.03,(N+1)*T),gt(t.painted,m,ne,ne+.04,-at,k[0],(N+1)*T-.03,(N+1)*T+.004)}gt(t.painted,m,w[2],w[2]+.04,-at,k[0],0,Xe+.004);{const N=k[0],ne=at,me=B(m,0,N),le=B(m,0,ne),be=B(m,x,N),ge=B(m,x,ne);t.rubber.quad([me[0],.005,me[1]],[le[0],.005,le[1]],[ge[0],Xe,ge[1]],[be[0],Xe,be[1]]),t.painted.quad([me[0],0,me[1]],[be[0],0,be[1]],[be[0],Xe,be[1]],[me[0],.005,me[1]])}const A=[];A.push(ds(m,-.3,at+.3,0,b,at-.05,1.72,.3)),A.push(ds(m,M-.3,at+.3,Xe-.01,b,1.15,Xe+1.42,.32));const z=new Set(A);for(const[N,ne]of[[M-.36,M-.3],[M+.02,M+.08]])for(const me of[-1,1]){const le=me<0?-at:1.15,be=me<0?-1.15:at;gt(t.painted,m,N,ne,le,be,Xe+1.37,Xe+1.45),t.painted.horizontal(a0(m,N,ne,le,be),Xe+1.37,!1)}for(const N of[-1,1])gt(t.painted,m,M-.36,M+.08,N*1.15-.04,N*1.15+.04,Xe+1.37,Xe+1.45);gt(t.painted,m,-.36,-.28,-at+.05,-at-.3,1.67,1.75);const P=D0;gt(t.stucco,m,P.a0,P.a1+.3,-P.hw-.3,-P.hw,0,3.4);const _=(N,ne,me,le,be,ge,we)=>{const Ee=be>0?Math.min(me,P.a1-.205):me;gt(N,m,ne,Ee,P.hw-be,P.hw-le,ge,we),ge>0&&N.horizontal(a0(m,ne,Ee,P.hw-be,P.hw-le),ge,!1)},Z=.165;_(t.stucco,P.a0,P.a1+.3,-.3,-Z,0,3.4);let ee=P.a0;for(const[N,ne,me,le]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const be=N-ne,ge=N+ne;_(t.stucco,ee,be,-Z,0,0,3.4),_(t.terra,be,ge,-Z,0,0,Xe+.04);const we=new ss;we.moveTo(-ne,me),we.quadraticCurveTo(0,me+2*le,ne,me),we.lineTo(ne,3.4),we.lineTo(-ne,3.4),we.closePath();const Ee=new gs(we,{depth:Z,bevelEnabled:!1,curveSegments:16}),[De,Ge]=B(m,N,P.hw);Ee.applyMatrix4(new j0().makeBasis(new R(m.ax,0,m.az),new R(0,1,0),new R(m.cx,0,m.cz)).setPosition(De,0,Ge)),A.push(Ee);for(let L=0;L<8;L++){const oe=1.38+.084*L;_(t.ceramic,N-.04,N+.04,-Z,-Z+.012,oe,oe+.081)}ee=ge}_(t.painted,11.4,12.16,0,.07,2.52,2.63),_(t.painted,11.36,12.17,0,.1,2.63,2.68),_(t.stucco,ee,12.33,-Z,0,0,3.4),_(t.stucco,12.71,P.a1+.3,-Z,0,0,3.4),_(t.stucco,12.33,12.71,-Z,0,0,.82),_(t.stucco,12.33,12.71,-Z,0,2.46,3.4),_(t.timberDark,12.33,12.71,-Z,-.12,.82,2.46),Bn(t,_,12.52,.38,.85,2.43,.095,!0);const $=Ks.opening/2+Ks.pierWidth/2,U=.075,ce=$-Ks.pierWidth/2,de=(ce+U)/2,he=Xe+2,j=he-Xe-.06,J=j/2,te=P.a1;for(const N of[-$,0,$]){const ne=N===0?U:Ks.pierWidth/2;gt(t.painted,m,te-.13,te+.13,N-ne,N+ne,Xe,he),gt(t.painted,m,te-.17,te+.17,N-ne-.04,N+ne+.04,he-.055,he)}const je=(N,ne,me,le,be,ge)=>{const we=Ee=>{const De=Math.abs(Ee),Ge=De<le?De/le:1+(De-le)/(me-le);return be+ge*(.74-.26*Math.cos(Ge*Math.PI))};for(const Ee of[!1,!0]){const De=new ss,Ge=Ee?.36:.28;De.moveTo(-me,Ee?we(-me)-.044:be);for(let Le=1;Le<=24;Le++){const Be=me*(Le/12-1);De.lineTo(Be,Ee?we(Be)-.044:be)}for(let Le=24;Le>=0;Le--){const Be=me*(Le/12-1);De.lineTo(Be,we(Be)-(Ee?0:.044))}De.closePath();const L=new gs(De,{depth:Ge,bevelEnabled:!1}),[oe,pe]=B(m,N-Ge/2,ne);L.applyMatrix4(new j0().makeBasis(new R(-m.cx,0,-m.cz),new R(0,1,0),new R(m.ax,0,m.az)).setPosition(oe,0,pe)),A.push(L)}};je(te,0,P.hw,de,he,.16);for(const N of[-1,1]){const ne=N*de,me=(ce-U)/2,le=ne-.0425,be=ne+.0425,ge=he+.014;gt(t.ironB,m,te-.151,te-.138,le,be,ge,ge+.08),t.ironB.horizontal(a0(m,te-.151,te-.138,le,be),ge,!1);const we=(Ge,L,oe,pe)=>gt(t.ironB,m,te-L,te+L,ne+Ge-L,ne+Ge+L,Xe+oe,Xe+pe);for(const Ge of[-1,1]){we(Ge*(me-.02),.019,.05,j);const L=Ge*(me-.02)*.63;we(L,.011,.05,J-.042),we(L,.011,J+.042,j);const[oe,pe]=B(m,te,ne+L),Le=new rs(.045,.01,6,16);Le.rotateY(Math.atan2(-m.cz,m.cx)).translate(oe,Xe+J,pe),N0.push(Le),we(Ge*(me-.02)*.31,.009,.05,j);for(const Be of[-1,1]){const ze=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([$e,mt])=>{const[ht,Vt]=B(m,te,ne+Ge*$e);return new R(ht,Xe+J+Be*mt,Vt)});N0.push(new dn(new Hs(ze),14,.007,5,!1))}}we(0,.01,.05,j);const Ee=ne+N*(me-.02),De=ne-N*(me-.055);gt(t.ironB,m,te-.041,te+.029,De-.05,De+.05,Xe+J-.15,Xe+J+.025);for(const Ge of[.17,j-.405]){gt(t.ironB,m,te-.031,te+.031,Ee-.049,Ee+.049,Xe+Ge,Xe+Ge+.045);const[L,oe]=B(m,te-.028,Ee);N0.push(Po([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],L,Xe+Ge-.02,oe,10))}for(const Ge of[.05,j-.045])gt(t.ironB,m,te-.034,te+.034,ne-me,ne+me,Xe+Ge,Xe+Ge+.045)}const Me=U0,lt=Xe+2.25;for(const N of[-1,1]){const ne=(be,ge,we,Ee,De,Ge,L)=>gt(be,m,ge,we,N>0?Ee:-De,N>0?De:-Ee,Ge,L);ne(t.stucco,Me.a0,Me.a1+.3,Me.hw,Me.hw+.3,0,lt),ne(t.painted,Me.a0,Me.a1+.3,Me.hw-.04,Me.hw+.34,lt,lt+.07),ne(t.painted,Me.a0+.3,Me.a1-.3,Me.path,Me.path+.1,Xe,Xe+.16);const me=B(m,N>0?Me.a0+.4:Me.a1-.4,N*Me.hw),le=B(m,N>0?Me.a1-.4:Me.a0+.4,N*Me.hw);h.push({p:me,q:le,n:[-m.cx*N,-m.cz*N],top:lt+.05});for(let be=Me.a0+.6;be<Me.a1-.4;be+=.6){const[ge,we]=B(m,be,N*(Me.path+Me.hw)/2+N*.05);f.push({x:ge,z:we,nx:m.cx*N,nz:m.cz*N,width:Me.hw-Me.path-.12,lane:"garden",s:be})}}for(const N of[-1,1]){const ne=(be,ge,we,Ee,De,Ge,L)=>gt(be,m,ge,we,N>0?Ee:-De,N>0?De:-Ee,Ge,L);ne(t.stucco,P.a0,P.a1+.3,P.hw,P.hw+.3,3.4,6.14),ne(t.painted,P.a0,P.a1+.32,P.hw-.025,P.hw+.32,6.14,6.22),ne(t.stucco,P.a1+.1,P.a1+.3,P.hw+.3,Me.hw,0,6.14),ne(t.painted,P.a1+.08,P.a1+.32,P.hw+.32,Me.hw,6.14,6.22),ne(t.stucco,Me.a0,Me.a1+.3,Me.hw,Me.hw+.3,lt+.07,6.14),ne(t.painted,Me.a0,Me.a1+.3,Me.hw-.025,Me.hw+.32,6.14,6.22);const me=P.a1-(N>0?.98:1.38),le=N>0?3.63:3.82;ne(t.timberDark,me-.44,me+.44,P.hw-.055,P.hw,le,5.25);for(let be=0;be<2;be++){const ge=me-.395+.405*be;ne(t.shutterG,ge,ge+.385,P.hw-.071,P.hw-.055,le+.04,5.21)}ne(t.terra,me-.5,me+.5,P.hw-.2,P.hw,le-.065,le),t.painted.horizontal(a0(m,me-.5,me+.5,N*P.hw,N*(P.hw-.2)),le-.065,!1);for(let be=-4;be<=4;be++)ne(t.ironB,me+be*.11-.009,me+be*.11+.009,P.hw-.168,P.hw-.15,le,le+.88);ne(t.ironB,me-.46,me+.46,P.hw-.18,P.hw-.14,le+.88,le+.915);for(const be of[me-.46,me+.44])ne(t.ironB,be,be+.02,P.hw-.14,P.hw,le+.88,le+.915)}{const me=(le,be,ge,we,Ee,De)=>gt(le,m,27.85-we,27.85+we,-.52+be,-.52+ge,Ee,De);for(const le of[-1,1]){const be=le*.575;me(t.painted,Math.min(.99*le,1.54*le),Math.max(.99*le,1.54*le),.14,0,2.56);for(let ge=-3;ge<=3;ge++){const we=be+ge*.135;me(t.ironB,we-.013,we+.013,.017,.04,2.3)}for(const ge of[.04,2.26])me(t.ironB,be-.415,be+.415,.021,ge,ge+.04);if(le<0)for(let ge=0;ge<6;ge++){const we=be-.405+ge*.135;gt(t.timber,m,27.85+.028,27.85+.075,-.52+we,-.52+we+.133,0,2.3)}}me(t.painted,-.16,.16,.14,0,2.3),me(t.painted,-.99,.99,.14,2.3,2.56),je(27.85,-.52,1.27,.575,2.56,.16),gt(t.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),gt(t.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Ct=la.find(N=>N.id==="6265201UF1366N_part2");if(Ct){const[N,ne]=[...Ct.ring].sort((Be,ze)=>rt(m,...Be)[0]-rt(m,...ze)[0]).slice(0,2).sort((Be,ze)=>rt(m,...Be)[1]-rt(m,...ze)[1]),me=ne[0]-N[0],le=ne[1]-N[1],be=Math.hypot(me,le),ge=be/2,we=f0([(N[0]+ne[0])/2,(N[1]+ne[1])/2],[le,-me]),Ee=(Be,ze,$e,mt,ht,Vt,ie)=>gt(Be,we,ze,$e,mt,ht,Vt,ie),De=2.17,Ge=1.08,L=4.22,oe=5.7,pe=6.06,Le=2.2;A.push(ds(we,0,ge,0,L,Ge,De,.32)),Ee(t.stucco,.32,Le,-ge,ge,De+Ge,pe),t.soffit.horizontal(a0(we,.32,Le,-Ge,Ge),De+Ge,!1),Ee(t.painted,0,.32,-ge,ge,oe,pe),Ee(t.painted,-.035,.32,-.083,.083,L,oe),Ee(t.painted,-.055,0,-ge,ge,oe,oe+.07),Ee(t.painted,-.052,0,-ge,ge,L-.1,L),Ee(t.ironB,-.065,0,-.054,.054,3.55,3.92),Ee(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),Ee(t.pane,-.342,-.158,-.092,.092,3.51,3.83),Ee(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),Ee(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Be of[-.092,.092])Ee(t.ironB,-.353,-.329,Be-.012,Be+.012,3.51,3.83);for(const Be of[-1,1]){const ze=($e,mt,ht,Vt,ie,Se,Te)=>Ee($e,mt,ht,Be>0?Vt:-ie,Be>0?ie:-Vt,Se,Te);ze(t.stucco,.32,Le,Ge,ge,0,De+Ge),ze(t.painted,0,.32,ge-.16,ge,L,oe),ze(t.timberDark,.12,.32,.083,ge-.16,L,oe);for(let $e=0;$e<3;$e++){const mt=(ge-.3)/3,ht=.12+$e*mt;if($e===2){ze(t.timberDark,.065,.12,ht,ht+mt-.035,L+.06,oe-.065);for(let Vt=0;Vt<18;Vt++){const ie=L+.092+.074*Vt;ze(t.timber,.043,.065,ht+.023,ht+mt-.058,ie,ie+.042)}}else ze(t.glass,.1,.12,ht,ht+mt-.035,L+.06,oe-.065);$e<2&&ze(t.timberDark,.085,.1,ht,ht+mt-.035,L+.67,L+.703)}}for(const Be of[-1,1]){const ze=Be<0?-ge+.16:.083,$e=Be<0?-.083:ge-.16;Ee(t.painted,-.075,.12,ze,$e,L,L+.045),t.painted.horizontal(a0(we,-.075,0,ze,$e),L,!1)}for(let Be=0;Be<16;Be++){const[ze,$e]=B(we,-.589,(Be-7.5)*be/16),mt=new rs(.074,.012,5,9,Math.PI);mt.rotateY(Math.atan2(-we.cz,we.cx)).translate(ze,pe-.081,$e),qs.push(mt)}Ys(t,{p:ne,d:[-we.cx,-we.cz],n:[-we.ax,-we.az],len:be,H:pe},1.7)}gt(t.painted,m,Me.a1-.032,Me.a1+.232,-1.7,Me.hw,lt,lt+.055),S(Me.a0,Me.a1+.3,-1.7,Me.hw),gt(t.painted,m,Me.a1,Me.a1+.2,-1.7,Me.hw,Xe,lt),h.push({p:B(m,P.a0+.2,P.hw),q:B(m,P.a1-.2,P.hw),n:[-m.cx,-m.cz],top:3.4}),h.push({p:B(m,P.a1-.2,-P.hw),q:B(m,P.a0+.2,-P.hw),n:[m.cx,m.cz],top:3.4});const Ot=[],i0=[],u0=new Tt,p0=new Tt,g0=(N,ne,me,le)=>{const[be,ge]=B(m,N,ne),we=new R(-Math.sign(ne)*m.cx,0,-Math.sign(ne)*m.cz),Ee=new as().setFromUnitVectors(new R(0,1,0),we),De=Po([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Ot.push(De.applyQuaternion(Ee).translate(be,Xe+me,ge)),Ot.push(new In(le,14,10).translate(be+.045*we.x,Xe+me,ge+.045*we.z))};for(const{side:N,along:ne,width:me,height:le,bays:be}of Bs){const ge=(pe,Le,Be,ze,$e,mt,ht)=>gt(pe,m,Le,Be,N*at-Math.max(N*ze,N*$e),N*at-Math.min(N*ze,N*$e),Xe+mt,Xe+ht),we=ne-me/2,Ee=ne+me/2,De=6.55,Ge=ks/2,L=be[0]-Ge,oe=be[1]+Ge;for(const[pe,Le]of[[0,L],[be[0]+Ge,we-.1],[Ee+.1,be[1]-Ge],[oe,De-.44],[De+.44,M]])ge(t.painted,pe,Le,-un-.06,0,-Xe,2.65);ge(u0,L,oe,-.025,.016,-.04,Io),ge(t.painted,we-.1,Ee+.1,-.3,0,le+.08,2.65),t.painted.horizontal(a0(m,we-.1,Ee+.1,N*at,N*(at+.27)),Xe+le+.08,!1),ge(t.terra,we-.1,Ee+.1,-.26,-.025,0,Io);for(const pe of be){const Le=pe-Ge,Be=pe+Ge,ze=un,$e=Io;ge(t.terra,Le,Be,-ze-.04,-.025,0,$e);const mt=new ss;mt.moveTo(-Ge,2.1),mt.quadraticCurveTo(0,2.32,Ge,2.1),mt.lineTo(Ge,2.65),mt.lineTo(-Ge,2.65),mt.closePath();const ht=new gs(mt,{depth:ze+.05,bevelEnabled:!1,curveSegments:18}),[Vt,ie]=B(m,pe,N*at+Math.min(N,0)*(ze+.05));ht.applyMatrix4(new j0().makeBasis(new R(m.ax,0,m.az),new R(0,1,0),new R(m.cx,0,m.cz)).setPosition(Vt,Xe,ie));const Se=new qt(ht,e.painted);Se.castShadow=Se.receiveShadow=!0,s.add(Se);const Te=N>0&&pe===be[1],Re=Te?t.timberDark:t.timber,Ve=(Pe,Fe,Ue,Ie,ke,Ke,Gt)=>ge(Pe,pe+Fe,pe+Ue,Ie-ze,ke-ze,$e+Ke,$e+Gt);Ve(t.timberDark,-Ge,Ge,-.07,-.015,0,2.14),Ve(t.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Pe of[-1,1])Ve(t.timberDark,Pe*.438-.023,Pe*.438+.023,-.016,.036,0,2.045),Ve(Re,Pe*.373-.036,Pe*.373+.036,.007,.026,.02,1.98);for(const Pe of[.02,.82,1.9])Ve(Re,-.34,.34,.007,.026,Pe,Pe+.08);for(let Pe=0;Pe<6;Pe++){const Fe=-.33+Pe*.11,Ue=Re.seed;for(const[Ie,ke]of[[.1,.82],[.9,1.9]])Te&&(Re.seed=-(ke-Ie)),Ve(Re,Fe,Fe+.106,.008,.017,Ie,ke);Re.seed=Ue}Ve(t.glass,-.117,.117,.017,.02,1.23,1.49);for(const Pe of[-.11,0,.11]){const[Fe,Ue]=B(m,pe+Pe,N*(at+ze-.034));i0.push(new co(.011,.011,.36,10).translate(Fe,Xe+$e+1.36,Ue));for(const Gt of[1.19,1.53]){const[dt,bt]=B(m,pe+Pe,N*(at+ze-.023));N0.push(new In(.017,10,6).translate(dt,Xe+$e+Gt,bt))}const[Ie,ke]=B(m,pe,N*(at+ze-.051)),Ke=new as().setFromUnitVectors(new R(0,1,0),new R(m.ax,0,m.az));i0.push(new co(.01,.01,.36,10).applyQuaternion(Ke).translate(Ie,Xe+$e+1.36+Pe,ke))}if(g0(pe-.32,N*(at+ze-.025),$e+.86,.03),Te)ge(t.terra,pe-.307,pe+.307,-.82,-.203,$e,$e+.004);else{ge(t.painted,pe-.37,pe+.37,-.82,-.14,$e,$e+.004);const Pe=(Fe,Ue)=>{const Ie=N*(at+Ue);p0.horizontal(a0(m,Fe-.035,Fe+.035,Ie-.035,Ie+.035),Xe+$e+.006,!0,(ke,Ke)=>{const[Gt,dt]=rt(m,ke,Ke);return[.5-N*(Gt-Fe)/.07,.5+N*(dt-Ie)/.07]})};for(let Fe=0;Fe<10;Fe++)Pe(pe+(Fe-4.5)*.073,.18);for(const Fe of[-1,1])for(let Ue=1;Ue<=8;Ue++)Pe(pe+Fe*.3285,.18+Ue*.073)}ge(t.coir,pe-.29,pe+.29,-.81,-.22,$e+.004,$e+.019),ge(t.painted,Le,Le+.022,-.46,-.38,1.16,1.25)}ge(t.timberDark,we-.1,Ee+.1,-.25,-.19,Io,le+.08);for(const pe of[we-.1,Ee])ge(t.timberDark,pe,pe+.1,-.19,-.135,Io,le),ge(t.timber,pe+.016,pe+.084,-.135,-.128,Io,le);ge(t.timberDark,we-.1,Ee+.1,-.19,-.135,le,le+.08),ge(t.timber,we-.084,Ee+.084,-.135,-.128,le,le+.064);for(const pe of[we,ne]){const Le=pe+me/2;ge(t.timberDark,pe+.004,Le-.004,-.19,-.16,Io+.004,le);for(const[Be,ze]of[[.12,.79],[.9,le-.1]]){const $e=(ht,Vt)=>{const ie=pe+.06+ht,Se=Le-.06-ht,Te=Be+ht,Re=ze-ht,Ve=(Fe,Ue)=>{const[Ie,ke]=B(m,Fe,N*(at+Vt));return[Ie,Xe+Ue,ke]},Pe=[Ve(ie,Te),Ve(Se,Te),Ve(Se,Re),Ve(ie,Re)];return N===1?Pe.reverse():Pe};let mt=$e(0,.16);for(const[ht,Vt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ie=$e(ht,Vt);for(let Se=0;Se<4;++Se){const Te=(Se+1)%4;(ht===.028||ht===.037?t.timber:t.timberDark).quad(mt[Se],mt[Te],ie[Te],ie[Se])}mt=ie}t.timber.quad(mt[0],mt[1],mt[2],mt[3],pe,Be)}}for(const pe of[-.042,.042])for(const Le of[.24,.85,1.81]){const[Be,ze]=B(m,ne+pe,N*(at+.154));Ot.push(Po([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Be,Xe+Le-.03,ze,10))}g0(ne+N*(me/2-.042),N*(at+.16),.85,.021),ge(t.painted,De-.44,De+.44,-.3,0,0,.97),ge(t.painted,De-.44,De+.44,-.3,0,2.08,2.65),t.painted.horizontal(a0(m,De-.44,De+.44,N*at,N*(at+.17)),Xe+2.08,!1),ge(t.terra,De-.46,De+.46,-.25,.065,.96,1),t.terra.horizontal(a0(m,De-.46,De+.46,N*at,N*(at-.065)),Xe+.96,!1),ge(t.timberDark,De-.44,De+.44,-.25,-.17,1,2.08),mo(t,ge,De-.44,De,1,2.08,-.16,t.timberDark),mo(t,ge,De,De+.44,1,2.08,-.16,t.timberDark),ge(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const pe of[5.575,5.876])ge(t.painted,pe,pe+.029,0,.019,.17,.45);for(const pe of[.17,.422])ge(t.painted,5.604,5.876,0,.019,pe,pe+.028);for(let pe=0;pe<10;pe++){const Le=.198+.0224*pe;ge(t.painted,5.604,5.876,.004,.014,Le,Le+.019)}}const l0=new qt(ns(i0),e.ironGreen);l0.name="elena-door-grilles",l0.castShadow=l0.receiveShadow=!0,s.add(l0);const M0=new qt(ns(Ot),e.brass);M0.name="elena-brass-knobs",s.add(M0);const S0=J0.signs[0],[K0,q0]=B(m,Math.min(S0.along,x-S0.width/2-.05),at);i.push({x:K0,z:q0,y:Xe+S0.up,nx:-m.cx,nz:-m.cz,text:S0.text.join(" "),w:S0.width});const R0=J0.hatch;gt(t.painted,m,R0.along-R0.width/2,R0.along+R0.width/2,at-.025,at,R0.up-R0.height/2,R0.up+R0.height/2);const eo=new Tt;ba(t,m,J0.lantern.along,Oo,eo);const[$0,it]=B(m,J0.lantern.along,0),Kt=new qt(Po([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],$0,Oo-.386,it,16),e.ceramicWhite);Kt.name="elena-unlit-globe",s.add(Kt);{const N=B(m,-.3,at+.3),ne=B(m,-.3,-at-.3),me=ne[0]-N[0],le=ne[1]-N[1],be=Math.hypot(me,le),ge=[me/be,le/be];Ys(t,{p:N,d:ge,n:[ge[1],-ge[0]],len:be,H:b})}{const N=O0.gateway,ne=N.opening[1],me=N.thickness/2,le=new ss;le.moveTo(-ne-.16,0),le.lineTo(-ne,0);const be=N.archCrown+.033;le.lineTo(-ne,be),le.lineTo(ne,be),le.lineTo(ne,0),le.lineTo(ne+.16,0),le.lineTo(ne+.16,N.top-.13),le.quadraticCurveTo(0,N.top+.13,-ne-.16,N.top-.13);const ge=new gs(le,{depth:N.thickness,bevelEnabled:!1,curveSegments:24});ge.rotateY(Math.atan2(Jt.ax,Jt.az));const[we,Ee]=B(Jt,-me,0);ge.translate(we,0,Ee),z.add(ge),A.push(ge);const De=(ie,Se,Te,Re)=>{const Ve=new ss,Pe=.145*(ie/.98)**2,Fe=N.top-.005-Pe-Te;Ve.moveTo(-ie,Fe),Ve.quadraticCurveTo(0,Fe+2*Pe,ie,Fe),Ve.lineTo(ie,Fe+Re),Ve.quadraticCurveTo(0,Fe+Re+2*Pe,-ie,Fe+Re);const Ue=new gs(Ve,{depth:2*Se,bevelEnabled:!1,curveSegments:24}),[Ie,ke]=B(Jt,-Se,0);return Ue.rotateY(Math.atan2(Jt.ax,Jt.az)).translate(Ie,0,ke)},Ge=ns([De(.98,.21,0,.085),De(.94,.178,.059,.063)]);z.add(Ge),A.push(Ge),gt(t.ironB,Jt,-.141,.01,-ne,ne,N.archCrown,be+.002),t.ironB.horizontal(a0(Jt,-.141,.01,-ne,ne),N.archCrown,!1);const L=t.ironB.seed;for(const[ie,Se,Te,Re]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ve=Re/2,Pe=Ve-Te;gt(t.ironB,Jt,ie-Ve,ie+Ve,Se-Ve,Se+Ve,-.004,.002),t.ironB.seed=-3170,gt(t.ironB,Jt,ie-Pe,ie+Pe,Se-Pe,Se+Pe,.002,.004),t.ironB.seed=L;for(const Fe of[-1,1]){const Ue=ie+Fe*(Pe-.045);gt(t.ironB,Jt,Ue-.018,Ue+.018,Se-.006,Se+.006,.004,.005)}}gt(t.ironB,Jt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const ie of[-.39,-.164])gt(t.ironB,Jt,-3.45,-3.19,ie,ie+.014,.002,.005);for(let ie=0;ie<9;ie++){const Se=-3.45+.03*ie;gt(t.ironB,Jt,Se,Se+.02,-.376,-.164,.002,.005)}t.ironB.seed=L;for(const ie of N.points){const Se=rt(Jt,ie[0],ie[1])[1],Te=Math.sign(Se),Re=(Je,Oe,He,Ze,ut,St,Et)=>gt(Je,Jt,Oe,He,Math.min(Ze*Te,ut*Te),Math.max(Ze*Te,ut*Te),St,Et);Re(t.painted,-me,me,ne+.16,Math.abs(Se),0,N.height),Re(t.painted,-me-.025,me+.025,ne+.14,Math.abs(Se),1.99,2.06);for(const Je of[-me-.025,me])t.painted.horizontal(a0(Jt,Je,Je+.025,Te*(ne+.14),Se),1.99,!1);const Ve=B(Jt,-.915,Te*(ne-.022)),Pe=f0(Ve,[Jt.ax+Te*.039*Jt.cx,Jt.az+Te*.039*Jt.cz]),Fe=(Je,Oe,He,Ze,ut)=>{gt(t.ironB,Pe,Je,Oe,-He,He,Ze,ut),t.ironB.horizontal(a0(Pe,Je,Oe,-He,He),Ze,!1)},Ue=.72/6,Ie=1.085;Fe(0,.75,.014,.045,.076),Fe(0,.75,.014,2.094,2.125);for(const Je of[.015,.735])Fe(Je-.014,Je+.014,.015,.073,2.097);for(const Je of[Ie-.335,Ie+.335])Fe(.026,.724,.009,Je-.006,Je+.006);for(let Je=1;Je<=5;Je++){const Oe=.015+Ue*Je;if(Je===1||Je===5){Fe(Oe-.007,Oe+.007,.0055,.074,Ie-.041),Fe(Oe-.007,Oe+.007,.0055,Ie+.041,2.096);const[He,Ze]=B(Pe,Oe,0);N0.push(new rs(.041,.007,6,16).rotateY(-Math.atan2(Pe.az,Pe.ax)).translate(He,Ie,Ze))}else Fe(Oe-.006,Oe+.006,.005,.074,2.096)}for(const Je of[-1,1])for(const Oe of[-1,1]){const[He,Ze]=B(Pe,.375+Je*Ue/2,0);N0.push(new ko(.009,Math.hypot(Ue,.21),.009).rotateZ(Math.atan2(-Je*Ue,Oe*.21)).rotateY(-Math.atan2(Pe.az,Pe.ax)).translate(He,Ie+Oe*.105,Ze))}Re(t.ironB,-.14,-.101,ne-.026,ne+.002,0,N.archCrown+.003);for(const Je of[.23,1.54])Re(t.ironB,-.22,-.112,ne-.037,ne+.04,Je,Je+.07),t.ironB.horizontal(a0(Jt,-.22,-.112,Te*(ne-.037),Te*(ne+.04)),Je,!1);const ke=Te>0?1.36:1.15;Re(t.painted,.13,8.75,ke,ke+.18,0,Te>0?2.78:1.88),Re(t.painted,.13,8.75,ke-.025,ke+.205,1.87,1.94);for(const Je of[ke-.025,ke+.18])t.painted.horizontal(a0(Jt,.13,8.75,Te*Je,Te*(Je+.025)),1.87,!1);if(Te>0){const Je=(Oe,He,Ze)=>{const St=Oe+1.62,Et=(xt,g,y,D,q,E)=>xt.horizontal(a0(Jt,g,y,D,q),E,!1);Re(t.timberDark,Oe,St,ke-.03,ke,.62,He);const Pt=Math.round((He-.65)/.049),vt=(He-.65)/Pt;for(let xt=0;xt<Pt;xt++){const g=.635+xt*vt;Re(t.timber,Oe,St,ke-.045,ke-.03,g,g+vt-.009),Et(t.timber,Oe,St,ke-.045,ke-.03,g)}if(Ze)for(const xt of[Oe+.027,Oe+.81,St-.027])Re(t.timberDark,xt-.026,xt+.026,ke-.052,ke-.045,.635,He);const Ut=Oe-.065,Lt=St+.065;Re(t.painted,Ut,Lt,ke-.22,ke,.51,.6),Re(t.terra,Oe-.08,St+.08,ke-.24,ke,.6,.635),Et(t.painted,Ut,Lt,ke-.22,ke,.51),Et(t.terra,Ut,Lt,ke-.24,ke-.22,.6);for(const[xt,g]of[[Oe-.08,Ut],[Lt,St+.08]])Et(t.terra,xt,g,ke-.24,ke,.6);const Yt=Ze?16:12,jt=Ze?.008:.011,P0=Ze?t.ironB:t.ironG,A0=He+.05;for(let xt=0;xt<=Yt;xt++){const g=Oe+1.62*xt/Yt;Re(P0,g-jt,g+jt,ke-.212,ke-.19,.63,A0)}const H0=Ze?[.68,1.22,1.295,1.96,2.035,A0-.035]:[.7,1.46,2.04],c0=Ze?.014:.028;for(const xt of H0){Re(P0,Oe,St,ke-.22,ke-.185,xt,xt+c0),Et(P0,Oe,St,ke-.22,ke-.185,xt);for(const g of[Oe,St])Re(P0,g-.01,g+.01,ke-.185,ke,xt,xt+c0),Et(P0,g-.01,g+.01,ke-.185,ke,xt)}};Je(2.55,2.02,!1),Je(6.4,2.61,!0);for(const Oe of Vn)Re(t.painted,Oe-.4,Oe+.4,.79,ke,0,.31),Re(t.coir,Oe-.36,Oe+.36,.84,ke-.05,.31,.32)}const[Ke,Gt]=B(Jt,.16,Te*1.01),[dt,bt]=B(Jt,.16,Te*2.38);h.push({p:[Ke,Gt],q:[dt,bt],n:[-Jt.ax,-Jt.az],top:2.42,base:1.65})}{let ie=function(dt,bt,Je,Oe,He,Ze,ut,St=0,Et=0,Pt=0){const vt=(Yt,jt)=>[Ie(bt+jt,Oe===0?Oe:Oe+jt,Yt),Ie(Je-jt,Oe===0?Oe:Oe+jt,Yt),Ie(Je-jt,He===1.87?He:He+Pt-jt,Yt),Ie(bt+jt,He===1.87?He:He-jt,Yt)],Ut=vt(Ze,0),Lt=vt(ut,St);dt.quad(Lt[0],Lt[1],Lt[2],Lt[3],bt+Et,Oe);for(let Yt=Oe===0?1:0;Yt<4;Yt++){if(Yt===2&&He===1.87)continue;const jt=(Yt+1)%4;dt.quad(Ut[Yt],Ut[jt],Lt[jt],Lt[Yt])}};const Se=O0.walls.find(dt=>dt.id==="elena-north-patio-east").doors[0],Te=4.4,Re=.625,Ve=Se.width/2,Pe=Se.height,Fe=Re+Ve+.1,Ue=Fe+.035,Ie=(dt,bt,Je)=>{const[Oe,He]=B(Jt,Te+dt,Je-1.15);return[Oe,bt,He]};ie(t.painted,-Fe,Fe,0,1.87,0,.004),ie(t.painted,-Re+Ve,Re-Ve,0,1.87,.004,.022,.003);const ke=new as().setFromUnitVectors(new R(0,1,0),new R(Jt.cx,0,Jt.cz));for(const dt of[-1,1]){const bt=dt*Re,Je=bt-Ve,Oe=bt+Ve;ie(t.ironB,Je,Oe,0,Pe,.004,.006);const He=dt<0,Ze=He?.018:.031,ut=Je+Ze+.007,St=Oe-Ze-.007,Et=Pe-Ze-.007;if(ie(t.timberDark,Je+.002,Je+Ze,.004,Pe-.002,.006,.018,.003),ie(t.timberDark,Oe-Ze,Oe-.002,.004,Pe-.002,.006,.018,.003),ie(t.timberDark,Je+Ze+.001,Oe-Ze-.001,Pe-Ze,Pe-.002,.006,.018,.003),He){ie(t.timberDark,ut,St,.012,Et,.006,.008);const jt=(St-ut)/10;for(let P0=0;P0<10;P0++){const A0=ut+P0*jt;ie(t.timber,A0+.001,A0+jt-.001,.014,Et-.002,.008,.012,.0025,.317*P0)}}else{const jt=ut+.081,P0=St-.081,A0=(P0-jt)/7;for(const g of[ut,P0+.001])ie(t.timberDark,g,g+.08,.012,Et,.006,.015,.005);for(const[g,y]of[[.012,.098],[.669,.782]])ie(t.timberDark,jt,P0,g,y,.006,.016,.005);const H0=g=>Pe-.166+.047*(1-(2*g/7-1)**2),c0=g=>{const y=jt+g*A0,D=H0(g);return[Ie(y,D,.006),Ie(y,D+.008,.016),Ie(y,Et,.016),Ie(y,Et,.006)]};let xt=c0(0);t.timberDark.quad(xt[0],xt[1],xt[2],xt[3]);for(let g=0;g<7;g++){const y=jt+g*A0,D=y+A0,q=c0(g+1);for(let E=0;E<3;E++)t.timberDark.quad(xt[E],q[E],q[E+1],xt[E+1],y,xt[E][1]);xt=q,ie(t.timberDark,y+.001,D-.001,.1,.667,.006,.01,.002,.23*g),ie(t.timberDark,y+.001,D-.001,.784,H0(g)-.002,.006,.01,.002,.23*g,H0(g+1)-H0(g))}t.timberDark.quad(xt[3],xt[2],xt[1],xt[0])}const Pt=dt<0?Je-.1:Oe;ie(t.painted,Pt,Pt+.1,0,1.87,.004,.019,.003),ie(t.ironB,Pt+.011,Pt+.089,1.35,1.46,.019,.021),ie(t.painted,Pt+.018,Pt+.082,1.357,1.453,.021,.024);const[vt,Ut,Lt]=Ie(bt+dt*(Ve-.065),.83,.0175),Yt=new co(.026,.016,.013,12);N0.push(Yt.applyQuaternion(ke).translate(vt,Ut,Lt))}const Ke=dt=>{const bt=2.025-.035*Math.cos(2*Math.PI*dt/Ue);return[Ie(dt,1.94,.022),Ie(dt,bt,.022),Ie(dt,bt,-.194),Ie(dt,1.94,-.194)]};let Gt=Ke(-Ue);t.painted.quad(Gt[0],Gt[1],Gt[2],Gt[3]);for(let dt=1;dt<=40;dt++){const bt=Ke(Ue*(dt/20-1));for(let Je=0;Je<3;Je++)t.painted.quad(Gt[Je],bt[Je],bt[Je+1],Gt[Je+1]);Gt=bt}t.painted.quad(Gt[3],Gt[2],Gt[1],Gt[0])}const oe=hn.walls.find(ie=>ie.id==="elena-north-corner-patio-wall");for(let ie=0;ie<2;ie++){const Se=oe.points[ie],Te=oe.points[ie+1],Re=Math.hypot(Te[0]-Se[0],Te[1]-Se[1]),Ve=[(Te[0]-Se[0])/Re,(Te[1]-Se[1])/Re],Pe=[Ve[1],-Ve[0]],Fe={p:Se,d:Ve,n:Pe,H:oe.height},Ue=_o(Fe);Ue(t.stucco,ie===1?.012:-.12,Re,-oe.thickness,0,0,oe.height),Ue(t.painted,-.14,Re+.14,-oe.thickness-.03,.04,oe.height,oe.height+.065);const Ie=(ke,Ke=0)=>[Se[0]+ke*Ve[0]+Ke*Pe[0],Se[1]+ke*Ve[1]+Ke*Pe[1]];if(ie)W2(t,Fe,s,e,n,qn.lamp.out+oe.thickness/2);else{const{centre:ke,y:Ke,tileW:Gt,words:dt,gap:bt}=qn.sign,[Je,Oe]=Ie(ke-.04);i.push({x:Je,z:Oe,y:Ke,nx:Pe[0],nz:Pe[1],text:dt.join(" "),w:dt.join("").length*Gt+2*bt});const He=oe.doors[0],Ze=Math.hypot(He.at[0]-Se[0],He.at[1]-Se[1]);for(let ut=0;ut<10;ut++){const St=Ze+He.width*(ut/10-.5);Ue(t.timberDark,St,St+He.width/10-.003,0,.046,0,He.height)}Ue(t.ironB,Ze-.07,Ze-.035,.04,.1,1.07,1.14)}for(const ke of qn.climbers.filter(Ke=>Ke.segment===ie))h.push({p:Ie(ke.from),q:Ie(ke.to),n:Pe,top:ke.base+ke.height-.17,base:ke.base,stemAt:ie===0?.36:void 0})}const pe=y0.doorWidth/2;gt(t.painted,c,-2.5/2,y0.wallWidth/2,-.09,.09,0,y0.wallHeight+y0.rise);const Le=t.painted.seed,Be=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const ie of y0.steps){const Se=ie.radius??0,Te=ie.width/2,Re=(Ue,Ie,ke,Ke,Gt,dt,bt)=>{const Je=Te-Se,Oe=ie.front+Se;if(!Se||Ke>=Oe||Ie>=-Je&&ke<=Je){gt(Ue,c,Ie,ke,Ke,Gt,dt,bt);return}const He=[B(c,Ie,Gt),B(c,ke,Gt)],Ze=new Map;for(const ut of[1,-1]){let St=ut>0?ke:Ie;if(ut*St<=Je){He.push(B(c,St,Ke));continue}ut>0&&Ue===t.painted&&dt>0&&(He.push(B(c,ke,Oe)),St-=.004);for(let Et=0;Et<=16;Et++){const Pt=(ut>0?Et:16-Et)*Math.PI/32,vt=ut*Je+(St-ut*Je)*Math.cos(Pt),Ut=Math.cos(Pt)/(St-ut*Je),Lt=Math.sin(Pt)/(Ke-Oe),Yt=Math.hypot(Ut,Lt);Ze.set(He.length,[(c.ax*Ut+c.cx*Lt)/Yt,0,(c.az*Ut+c.cz*Lt)/Yt]),He.push(B(c,vt,Oe+(Ke-Oe)*Math.sin(Pt)))}}Ue.horizontal(He,bt),He.forEach(([ut,St],Et)=>{const Pt=(Et+1)%He.length,[vt,Ut]=He[Pt],Lt=Ze.get(Et),Yt=Ze.get(Pt);if(!Lt||!Yt||Lt[0]*Yt[0]+Lt[2]*Yt[2]>.999999){Ue.quad([ut,dt,St],[vt,dt,Ut],[vt,bt,Ut],[ut,bt,St]);return}const jt=Math.hypot(vt-ut,Ut-St),P0=Ue.vertex([ut,dt,St],Lt,0,0),A0=Ue.vertex([vt,dt,Ut],Yt,jt,0),H0=Ue.vertex([vt,bt,Ut],Yt,jt,bt-dt),c0=Ue.vertex([ut,bt,St],Lt,0,bt-dt);Ue.tri(P0,A0,H0),Ue.tri(P0,H0,c0)})};Re(t.painted,-ie.width/2,ie.width/2,ie.front,ie.back,0,ie.top-.02),Re(t.painted,-ie.width/2+.001,ie.width/2-.001,ie.front+.002,ie.back-.001,ie.top-.02,ie.top-.003);const Ve=Math.round(ie.width/y0.tile),Pe=ie.width/Ve,Fe=(ie.back-ie.front)/2;for(let Ue=0;Ue<2;Ue++){const Ie=ie.front+Ue*Fe;for(let ke=0;ke<Ve;ke++){const Ke=ke*Pe-ie.width/2;Re(t.terra,Ke,Ke+Pe-.004,Ie,Ie+Fe-.004,ie.top-.02,ie.top)}}}t.painted.seed=Le,t.terra.seed=Be;{const{height:ie,ring:Se}=y0.bed,[Te,Re]=y0.steps,[Ve,Pe]=rt(c,Se[0][0],Se[0][1]),{width:Fe,end:Ue,far:Ie,near:ke,bend:Ke,shoulder:Gt,start:dt}=lr(c),bt=Re.width/2,Je=Ke+Fe/2,Oe=-.18/2,He=Fe/2-.003,Ze=(vt,Ut)=>B(c,vt,Ut),ut=[Ze(bt,Oe),Ze(bt,Re.back),Ze(bt,Te.back),Ze(Ke+He,Te.back),Ze(Ke+He,ke+He),Ze(dt,ke+He),Ze(Gt,Ie+He),Ze(Ue,Ie+He),Ze(Ue,Oe)],St=(vt,Ut,Lt)=>t.painted.quad([Ut[0],Lt,Ut[1]],[vt[0],Lt,vt[1]],[vt[0],ie,vt[1]],[Ut[0],ie,Ut[1]]);St(ut[1],ut[2],Re.top-.02);for(let vt=2;vt<ut.length-1;vt++)St(ut[vt],ut[vt+1],vt===2?Te.top-.02:-.012);const Et=ie-.06,Pt=[Ze(Je+.035,ke+Fe/2+.035),Ze(Je+.035,Te.back+.035),Ze(Ve+.014,Te.back+.035),Ze(Ve+.014,Oe-.11),Ze(Ue-.06,Oe-.11),Ze(Ue-.06,Pe+.105)];t.painted.horizontal(ut,ie,!0,void 0,[Pt]);for(let vt=0;vt<Pt.length;vt++)St(Pt[vt],Pt[(vt+1)%Pt.length],Et);t.coir.horizontal(Pt,Et)}{const{ring:ie,height:Se}=y0.eastPlanter,[,,[Te],[,Re],[Ve]]=ie.map(([c0,xt])=>rt(c,c0,xt)),[Pe,Fe,Ue]=y0.steps,Ie=-Fe.width/2,ke=-.18/2,Ke=(c0,xt)=>B(c,c0,xt),Gt=Ve+.12,dt=[Ke(Ie,ke),Ke(Ie,Ue.front),Ke(Ie,Fe.back-.004),Ke(Ie,Pe.back),Ke(-Pe.width/2,Pe.back),Ke(Te,Pe.back),Ke(Te,Re+.03),Ke(Te-.009,Re+.009),Ke(Te-.03,Re),Ke(Gt,Re),Ke(Gt,-1.119),Ke(Ve-.018,-1.119),Ke(Ve-.018,ke),Ke(-2.5/2,ke)],bt=(c0,xt,g)=>{for(let y=0;y<g;y++){const[D,q]=c0[y],[E,G]=c0[(y+1)%c0.length],I=xt[y]??-.012;I>=Se||t.painted.quad([D,I,q],[E,I,G],[E,Se,G],[D,Se,q])}};bt(dt,[Ue.top,Fe.top-.02,Fe.top,Pe.top-.02],4),bt(dt.slice(10),[],dt.length-11);const Je=dt.slice(),Oe=.022,He=t.painted,Ze=(c0,xt)=>{const[g,y]=dt[c0],D=Math.max(0,Math.min(2,c0-6))*Math.PI/4,q=c.ax*Math.cos(D)-c.cx*Math.sin(D),E=c.az*Math.cos(D)-c.cz*Math.sin(D),G=[];for(let I=-1;I<=5;I++){const W=Math.max(I,0)*Math.PI/10,F=Math.cos(W),C=Math.sin(W),H=Oe*(1-F),ae=I<0?-.012:Se-Oe*(1-C),K=[g-q*H,y-E*H];I===5&&(Je[c0]=K),G.push(He.vertex([K[0],ae,K[1]],xt?[xt[0],0,xt[1]]:[q*F,C,E*F],c0,ae))}return G};let ut=Ze(5);for(let c0=6;c0<=9;c0++){const xt=Ze(c0);for(let g=1;g<ut.length;g++)He.tri(ut[g-1],xt[g-1],xt[g]),He.tri(ut[g-1],xt[g],ut[g]);ut=xt}const St=(c0,xt,g)=>{const y=([E,G],I)=>He.vertex([E,I,G],[g[0],0,g[1]],c0,I),D=[y(dt[xt],-.012),...Ze(c0,g)],q=y(dt[xt],Se);xt>c0&&D.reverse();for(let E=1;E<D.length;E++)He.tri(q,D[E-1],D[E])};St(5,4,[-c.cx,-c.cz]),St(9,10,[c.ax,c.az]);const Et=-Pe.width/2+5e-4,Pt=Pe.top-5e-4,vt=Pe.back-.004,Ut=Ke(Et,Re),Lt=dt[8],Yt=Ke(Et,vt),jt=Ke(Te,vt),P0=(c0,[xt,g],[y,D],q,E)=>c0.quad([xt,q,g],[y,q,D],[y,E,D],[xt,E,g]);t.painted.seed=t.terra.seed=-1,P0(t.painted,Ut,Lt,-.012,Pe.top-.02),P0(t.terra,Ut,Lt,Pe.top-.02,Pt),t.terra.horizontal([Ut,Lt,dt[7],dt[6],jt,Yt],Pt),P0(t.terra,jt,Ke(-Pe.width/2,vt),Pt-.003,Pt),t.painted.horizontal([Ke(Et+.001,vt),jt,dt[5],Ke(Et+.001,Pe.back)],Pt-.003),t.painted.seed=Le,t.terra.seed=Be;const A0=[Ke(Ve+.1,Re+.12),Ke(Te,Re+.12),Ke(Te,ke-.09),Ke(Ve+.1,ke-.09)];t.painted.horizontal(Je,Se,!0,void 0,[A0]);const H0=Se-.065;bt(A0,A0.map(()=>H0),A0.length),t.coir.horizontal(A0,H0)}{const ie=y0.rise,Se=ie+y0.doorHeight,Te=pe-.054,Re=Te-.077,Ve=t.timberDark,Pe=Ve.seed,Fe=(He,Ze,ut)=>{const[St,Et]=B(c,He,Ze);return[St,ut,Et]},Ue=[[ie+.009,ie+.124],[ie+.67,ie+.819],[Se-.168,Se-.079]];gt(Ve,c,-pe,pe,-.098,-.086,ie,Se);for(const[He,Ze]of[[Ue[0][1],Ue[1][0]],[Ue[1][1],Ue[2][0]]]){const ut=Ze-He,St=Xe+Io+.1;Ve.seed=-ut;for(let Et=0;Et<4;Et++){const Pt=Re*(Et*.5-1),vt=Pt+Re*.5,Ut=(Yt,jt)=>[Et%2?.106-Yt:Yt,St+(Et<2?jt:ut-jt)],Lt=(Yt,jt,P0,A0,H0,c0)=>Ve.quadUV(Fe(Yt,jt,He),Fe(Yt,jt,Ze),Fe(A0,H0,Ze),Fe(A0,H0,He),Ut(P0,0),Ut(P0,ut),Ut(c0,ut),Ut(c0,0));Lt(Pt,-.098,0,Pt+.005,-.108,.003),Lt(Pt+.005,-.108,.003,vt-.005,-.108,.103),Lt(vt-.005,-.108,.103,vt,-.098,.106)}}Ve.seed=Pe;for(const He of[-1,1]){const Ze=(ut,St,Et,Pt)=>gt(Ve,c,He>0?ut:-St,He>0?St:-ut,Et,-.097,ie,Pt);Ze(Re,Te,-.13,Se-.079),Ze(Te+.009,pe,-.125,Se-.046),Ze(Te+.017,Te+.032,-.142,Se-.061)}gt(Ve,c,-pe,pe,-.125,-.097,Se-.046,Se),gt(Ve,c,-Te-.032,Te+.032,-.142,-.097,Se-.061,Se-.046),Ve.horizontal(a0(c,-Te-.032,Te+.032,-.142,-.098),Se-.061,!1);for(const[He,Ze]of Ue){const ut=(St,Et,Pt,vt)=>Ve.quadUV(Fe(-Re,Et,St),Fe(-Re,vt,Pt),Fe(Re,vt,Pt),Fe(Re,Et,St),[St,0],[Pt,0],[Pt,2*Re],[St,2*Re]);ut(He,-.098,He,-.124),ut(He,-.124,He+.007,-.13),ut(He+.007,-.13,Ze-.007,-.13),ut(Ze-.007,-.13,Ze,-.124),ut(Ze,-.124,Ze,-.098)}const Ie=-Te+.041,ke=ie+.81;gt(t.ironB,c,Ie-.017,Ie+.017,-.141,-.128,ke-.126,ke+.058),gt(t.ironB,c,Ie-.009,Ie+.009,-.18,-.139,ke-.009,ke+.009),gt(t.ironB,c,Ie-.012,Ie+.079,-.184,-.17,ke-.009,ke+.009);const[Ke,Gt]=B(c,Ie+.049,-.129),dt=new R(-c.cx,0,-c.cz),bt=new as().setFromUnitVectors(new R(0,1,0),dt),Je=Po([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);N0.push(Je.applyQuaternion(bt).translate(Ke,ke-.091,Gt));for(const He of[-pe-y0.frame.width,pe])gt(t.painted,c,He,He+y0.frame.width,-.15,.1,0,2.36);gt(t.painted,c,-pe,pe,-.15,.1,Se,2.36),t.painted.horizontal(a0(c,-pe,pe,-.15,-.125),Se,!1);const Oe=(He,Ze,ut,St,Et)=>{const Pt=Ut=>{const Lt=He*(Ut/8-1),Yt=.0275*(1+Math.cos(Math.PI*Lt/He)),jt=(P0,A0)=>{const[H0,c0]=B(c,Lt,P0);return[H0,A0+Yt,c0]};return[jt(Ze-.06,St),jt(-Ze,St),jt(-Ze,ut),jt(Ze-.06,ut)]};let vt=Pt(0);t.painted.quad(vt[0],vt[1],vt[2],vt[3]);for(let Ut=1;Ut<=16;Ut++){const Lt=Pt(Ut);for(let Yt=Et?0:1;Yt<4;Yt++){const jt=(Yt+1)%4;t.painted.quad(vt[Yt],Lt[Yt],Lt[jt],vt[jt])}vt=Lt}t.painted.quad(vt[3],vt[2],vt[1],vt[0])};Oe(y0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Oe(y0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const ze=hn.walls.find(ie=>ie.id==="cervantes-north-garden-wall-west"),[$e,mt]=ze.points,ht=f0(mt,[$e[0]-mt[0],$e[1]-mt[1]]),Vt=Math.hypot($e[0]-mt[0],$e[1]-mt[1]);gt(t.painted,ht,0,Vt,-.11,.11,0,ze.height+Bt),gt(t.painted,ht,0,Vt,-.14,.14,ze.height+Bt,ze.height+Bt+.065);for(const ie of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:B(ht,ie,-.13),q:B(ht,ie+2.12,-.13),n:[-ht.cx,-ht.cz],top:2.75,base:1.25});for(const ie of[-.535,-.175])gt(t.ironB,st,-1.015,-.665,ie-.175,ie+.175,0,.004),gt(o,st,-1.004,-.676,ie-.164,ie+.164,.004,.006);so.forEach((ie,Se)=>{const Te=Bt*(Se+1)/so.length,[Re,Ve,Pe,Fe]=a0(st,ie,so[Se+1]??Q0,.02,.78),Ue=(Ie,ke,Ke=0)=>t.painted.quad([Ie[0],Ke,Ie[1]],[ke[0],Ke,ke[1]],[ke[0],Te,ke[1]],[Ie[0],Te,Ie[1]],0,Ke);Ue(Ve,Re),Ue(Fe,Pe),Ue(Re,Fe,Bt*Se/so.length),Se===so.length-1&&Ue(Pe,Ve),gt(o,st,ie-.016,ie+.095,.01,.78,Te-.043,Te+.004)})}y2(t,e,s,i,h);const _t=C0,h0=6.05;gt(t.stucco,_t,xo,oo,-v0-.3,-v0,0,h0),gt(t.stucco,_t,xo,oo,v0,v0+.3,0,h0),gt(t.painted,_t,xo,oo,-v0,v0,So,So+.25),gt(t.stucco,_t,xo,oo,-v0-.3,v0+.3,h0-.2,h0),t.soffit.horizontal(a0(_t,xo,oo,-v0,v0),So,!1),A.push(ds(_t,xo-.3,v0+.3,0,h0,v0-.1,Bt+1.48,.3)),A.push(ds(_t,oo-.3,v0+.3,0,h0,1.1,Bt+1.73,.3));{const[N,ne]=B(_t,3.4,0);ba(t,_t,3.4,So),r.push({x:N,y:So-.39,z:ne}),n.push({x:N,y:So-.39,z:ne,hanging:!0});const me=B(_t,xo-.3,-v0-.3),le=B(_t,xo-.3,v0+.3),be=le[0]-me[0],ge=le[1]-me[1],we=Math.hypot(be,ge),Ee=[be/we,ge/we];Ys(t,{p:me,d:Ee,n:[-_t.ax,-_t.az],len:we,H:h0});const De=B(_t,1.68,v0-.01);i.push({x:De[0],y:Bt+1.74,z:De[1],nx:-_t.cx,nz:-_t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Ge of[-1,1]){const L=(oe,pe,Le,Be,ze,$e,mt)=>gt(oe,_t,pe,Le,Ge*v0-Math.max(Ge*Be,Ge*ze),Ge*v0-Math.min(Ge*Be,Ge*ze),Bt+$e,Bt+mt);L(t.painted,xo,7.1,0,.045,0,.14),L(t.timberDark,2.24,3.96,0,.084,0,2.3),L(t.painted,2.18,4.02,0,.26,0,.095),L(t.terra,2.23,3.97,.08,.24,.095,.11);for(const oe of[2.33,3.11]){L(t.timber,oe,oe+.76,.084,.11,.11,2.22);for(const[pe,Le]of[[.2,.86],[.97,2.13]])L(t.timberDark,oe+.08,oe+.68,.11,.132,pe,Le),L(t.timber,oe+.11,oe+.65,.132,.145,pe+.035,Le-.035)}for(const oe of[3.02,3.16])L(t.ironB,oe,oe+.034,.11,.19,.92,.98);L(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let oe=0;oe<18;oe++)L(t.timber,5.16,5.88,.035,.056,1.04+.055*oe,1.08+.055*oe);L(t.terra,5.08,5.96,0,.13,.96,1)}}{const N=bo.find(oe=>oe.id==="miguel-inner"),ne=N.pts[N.pts.length-2],me=N.pts[N.pts.length-1],le=f0(ne,[me[0]-ne[0],me[1]-ne[1]]),be=Math.hypot(me[0]-ne[0],me[1]-ne[1]);A.push(ds(le,be-.6,2.6,0,3.6,.85,Bt+2,.35));for(const oe of[-1,1]){const pe=(ze,$e,mt,ht,Vt,ie,Se)=>gt(ze,E0,$e,mt,oe>0?ht:-Vt,oe>0?Vt:-ht,Bt+ie,Bt+Se);pe(t.painted,-.36,fo-.94,1.27,1.55,0,3.4),pe(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ze of[1.14,1.85]){for(const[$e,mt]of[[.12,.84],[.95,2.15]])pe(t.timber,ze,ze+.65,1.18,1.2,$e,mt);pe(t.ironB,ze+.53,ze+.58,1.13,1.19,.89,.95)}pe(t.painted,1.03,2.63,1.03,1.265,0,.08);const Le=B(E0,fo-1,oe*.54),Be=B(E0,fo-1,oe*1.7);h.push({p:Le,q:Be,n:[-E0.ax,-E0.az],top:3.28,base:2.48})}t.soffit.horizontal(a0(E0,-.35,fo,-1.27,1.27),So,!1),gt(t.painted,E0,-.35,fo,-1.4,1.4,So,So+.24);for(const oe of[2.55,7.35])ba(t,E0,oe,So);for(const oe of[-1,1]){const pe=1.27*oe,Le=Math.min(pe,pe-oe*.05),Be=Math.max(pe,pe-oe*.05);gt(t.timberDark,E0,6.35,7.26,Le,Be,Bt,Bt+2.14);for(let ze=0;ze<3;ze++)gt(t.timber,E0,6.43,7.18,Le-.02,Be+.02,Bt+.16+ze*.63,Bt+.71+ze*.63)}A.push(ds(E0,fo-1.18,1.55,0,4,1.05,Bt+1.68,.24));const ge=B(le,be-.6,2.6),we=B(le,be-.6,-2.6),Ee=we[0]-ge[0],De=we[1]-ge[1],Ge=Math.hypot(Ee,De),L=[Ee/Ge,De/Ge];Ys(t,{p:ge,d:L,n:[L[1],-L[0]],len:Ge,H:3.6})}const e0=(N,ne)=>{const[me,le]=rt(st,N,ne);return me>-.95&&me<4.3&&le<0},B0=(N,ne)=>y1(p,N,ne),b0=(N,ne)=>io(to[1],N,ne,.35)||io(to[2],N,ne,.35)||io(to[3],N,ne,.35)||io(to[0],N,ne,.1);for(const N of bo){let ne=0;for(let me=0;me+1<N.pts.length;me++){const le=N.pts[me],be=N.pts[me+1],ge=Math.hypot(be[0]-le[0],be[1]-le[1]),we=[(be[0]-le[0])/ge,(be[1]-le[1])/ge];for(const Ee of[-1,1]){const De=[-we[1]*Ee,we[0]*Ee],Ge=.3;let L=null,oe=null;const pe=Be=>{if(L===null)return;const ze=L,$e=Be,mt=le[0]+we[0]*((ze+$e)/2)+De[0]*(N.hw+.06),ht=le[1]+we[1]*((ze+$e)/2)+De[1]*(N.hw+.06),Vt=Z1(mt,ht);if(N.id==="cervantes"&&Ee>0&&(me===2||me===1&&ze>ge-1.3)){L=null;return}if(N.id==="cervantes"&&me===1&&Ee<0&&Math.abs($e-12.6)<.01&&ze<11.28){const ie=(Ke,Gt,dt)=>[le[0]+we[0]*Ke+De[0]*Gt,dt,le[1]+we[1]*Ke+De[1]*Gt],Se=[[ze,.75,.87,Vt+.2],[11.28,.75,.87,Vt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ke,Gt,dt,bt])=>[ie(Ke,Gt,0),ie(Ke,dt,0),ie(Ke,Gt,bt),ie(Ke,dt,bt)]),[Te,Re,Ve,Pe]=Se[0];t.painted.quad(Re,Te,Ve,Pe);for(let Ke=1;Ke<Se.length;Ke++){const[Gt,dt,bt,Je]=Se[Ke-1],[Oe,He,Ze,ut]=Se[Ke];t.painted.quad(Gt,Oe,Ze,bt),t.painted.quad(He,dt,Je,ut),t.painted.quad(Je,bt,Ze,ut)}const[Fe,Ue,Ie,ke]=Se[Se.length-1];t.painted.quad(Fe,Ue,ke,Ie),L=null;return}if(N.id==="cervantes"&&me===2){const ie=(Te,Re,Ve)=>[le[0]+we[0]*Te+De[0]*Re,Ve,le[1]+we[1]*Te+De[1]*Re],Se=[ze,...ze<Q0&&$e>Q0?[Q0]:[],$e];for(let Te=1;Te<Se.length;Te++){const Re=Se[Te-1],Ve=Se[Te],Pe=.18+Bt*Math.min(1,Re/Q0),Fe=.18+Bt*Math.min(1,Ve/Q0),Ue=Ee>0?.75:.87,Ie=1.62-Ue;t.painted.quad(ie(Re,Ue,Pe),ie(Re,Ie,Pe),ie(Ve,Ie,Fe),ie(Ve,Ue,Fe)),t.painted.quad(ie(Re,Ue,0),ie(Re,Ue,Pe),ie(Ve,Ue,Fe),ie(Ve,Ue,0)),t.painted.quad(ie(Ve,Ie,0),ie(Ve,Ie,Fe),ie(Re,Ie,Pe),ie(Re,Ie,0))}L=null;return}t.painted.obox(mt,ht,we[0],we[1],$e-ze,.12,0,Vt+.2),L=null},Le=Be=>{if(oe===null)return;const ze=oe,$e=Be;if($e-ze>.5){const mt=N.front+.13,ht=le[0]+we[0]*((ze+$e)/2)+De[0]*mt,Vt=le[1]+we[1]*((ze+$e)/2)+De[1]*mt,ie=me===2&&Ee<0&&Math.abs(ze-4.2)<.01&&$e===ge,Se=N.id==="cervantes"&&(ie||Sa(ht,Vt))?uo([t.stucco.idx,t.painted.idx]):void 0,Te=1.85;t.stucco.obox(ht,Vt,we[0],we[1],$e-ze,.26,-.02,Te),t.painted.obox(ht,Vt,we[0],we[1],$e-ze+.02,.32,Te,Te+.06),t.painted.obox(ht,Vt,we[0],we[1],$e-ze,.2,Te+.06,Te+.12);const Re=f0([ht,Vt],we),Ve=($e-ze)/2,Pe=a0(Re,-Ve-.01,Ve+.01,-.16,.16),Fe=a0(Re,-Ve,Ve,-.13,.13);t.painted.horizontal(Pe,Te,!1,void 0,[Fe]),Se==null||Se();const Ue=[le[0]+we[0]*ze+De[0]*N.front,le[1]+we[1]*ze+De[1]*N.front],Ie=[le[0]+we[0]*$e+De[0]*N.front,le[1]+we[1]*$e+De[1]*N.front];h.push({p:Ue,q:Ie,n:[-De[0],-De[1]],top:Te+.1})}oe=null};for(let Be=0;Be<ge;Be+=Ge){const ze=Be+Ge/2,$e=le[0]+we[0]*ze+De[0]*(N.hw+.06),mt=le[1]+we[1]*ze+De[1]*(N.hw+.06);let ht=!B0($e,mt)&&!b0($e,mt);for(const bt of bo)bt!==N&&hs(bt,$e,mt).d<bt.hw+.1&&(ht=!1);for(const bt of to)io(bt,$e,mt,.05)&&(ht=!1);$e>It.x0&&$e<It.x1&&mt>It.z0&&mt<It.z1&&(ht=!1);const Vt=N.id==="pool-link"||N.id==="elena-north"&&ze<H1+8.8,ie=N.id==="cervantes"&&Ee>0&&Math.abs(rt(c,$e,mt)[0])<.72,Se=N===Y1||N===Ya&&(me>0||ze>29.6||ze<(Ee>0?18.6:10)),Te=N.id==="cervantes"&&Ee<0&&e0($e,mt);(ie||Vt||Se||Te)&&(ht=!1);const Re=N.id==="cervantes"&&Sa($e,mt);ht&&!Re&&L===null&&(L=Be),(!ht||Re)&&pe(Be);const Ve=le[0]+we[0]*ze+De[0]*(N.front+.15),Pe=le[1]+we[1]*ze+De[1]*(N.front+.15);let Fe=!B0(Ve,Pe)&&!b0(Ve,Pe)&&!ja(Ve,Pe,.3);for(const bt of bo)bt!==N&&hs(bt,Ve,Pe).d<bt.front+.05&&(Fe=!1);Math.hypot(Ve+145.08,Pe-52.69)<3.3&&(Fe=!1),(Se||Te||Vt||N.id==="elena-north"&&Ee>0&&ze>33||N.id==="cervantes"&&Ee>0&&ne+ze>12.5)&&(Fe=!1),Fe&&oe===null&&(oe=Be),Fe||Le(Be);const Ue=(N.hw+.15+N.front)/2,Ie=le[0]+we[0]*ze+De[0]*Ue,ke=le[1]+we[1]*ze+De[1]*Ue,[Ke,Gt]=rt(st,Ie,ke);!(Ke>-.8&&Ke<4.2&&Gt<-.7&&Gt>-3)&&ht&&!B0(Ie,ke)&&!ja(Ie,ke,.1)&&Math.round(ze/Ge)%2===0&&f.push({x:Ie,z:ke,nx:De[0],nz:De[1],width:N.front-N.hw-.2,lane:N.id,s:ne+ze})}pe(ge),Le(ge)}ne+=ge}}t.painted.obox((It.x0+It.x1)/2,It.z1+.1,1,0,It.x1-It.x0,.2,0,.5),M2(t),n2(t),r2(s,e);const ft=(N,ne,me=!0,le="")=>{if(!N.vertexCount)return;const be=new qt(N.build(),ne);be.castShadow=me,be.receiveShadow=!0,be.name=le,s.add(be)};ft(u0,Nt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),ft(eo,Nt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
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
  vec2 centre = axis*(${J0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),ft(a,or(),!0,"eva-whitewash"),ft(t.stucco,e.stucco,!0,"stucco"),ft(t.painted,e.painted,!0,"painted"),ft(t.glass,e.glass,!1,"glass"),ft(t.timber,e.timber,!0,"timber"),ft(t.timberDark,e.timberDark,!0,"timberDark"),ft(t.ironG,e.ironGreen,!0,"ironG"),ft(t.ironB,e.ironBlack,!0,"ironB"),ft(t.terra,e.terracotta,!0,"terra"),ft(t.eaveClay,e.pot,!0,"eave-course"),ft(t.roof,e.roof,!0,"roof"),ft(t.soffit,e.painted,!1,"soffit"),ft(t.lantern,e.lanternPane,!1,"lantern"),ft(t.pane,e.lanternPane,!1,"lantern-panes");{const N=new In(.032,12,8);for(const ne of r){const me=new qt(N,e.bulb);me.position.set(ne.x,ne.y,ne.z),me.scale.set(1,1.35,1),s.add(me)}}if(N0.length){const N=new qt(ns(N0),e.ironBlack);N.castShadow=!0,N.receiveShadow=!0,N.name="lantern-iron",s.add(N)}if(qs.length){const N=new qt(ns(qs),e.terracotta);N.castShadow=!0,N.receiveShadow=!0,N.name="tile-mouths",s.add(N)}ft(o,e.junctionStone,!0,"elena-inserts"),ft(p0,E2(),!1,"elena-lion-border"),ft(t.ceramic,e.ceramicBlue,!1,"ceramic"),ft(t.awning,e.awning,!0,"awnings"),ft(t.shutterG,e.timberGreen,!0,"shutters-green"),ft(t.coir,e.coir,!1,"doormats"),ft(t.hose,e.hose,!0,"hose"),ft(t.rubber,e.rubber,!1,"rubber");for(const N of A){const ne=new qt(N,z.has(N)?e.painted:e.stucco);ne.castShadow=!0,ne.receiveShadow=!0,s.add(ne)}{const[N,ne]=B(Ne,lo/2,0),[me,le]=B(C0,oo/2,0),be=we=>Math.min(Math.hypot(we[0]-N,we[1]-ne),Math.hypot(we[0]-me,we[1]-le)),ge=_n.slice().sort((we,Ee)=>be(we)-be(Ee)).slice(0,24);zt.uStains.value.forEach((we,Ee)=>ge[Ee]?we.set(ge[Ee][0],ge[Ee][1],ge[Ee][2],ge[Ee][3]):we.set(0,0,0,0))}return{group:s,masses:p,lanterns:n,climbers:h,beds:f,signs:i,bulbs:r}}function N2(){return{stucco:v1(),stuccoWarm:v1(new et(1,.97,.92),"stuccoWarm"),painted:Sc(),glass:Ec(),timber:zn(new et(.3,.15,.07),"timber"),timberDark:zn(new et(.16,.085,.045),"timberDark"),timberBench:zn(new et(.11,.07,.045),"timberBench"),ironGreen:Ga(new et(.035,.085,.055),"ironGreen"),ironBlack:Ga(new et(.018,.018,.02),"ironBlack"),terracotta:Pc(),rubber:Ac(),roof:Tc(),leaves:ua("leaves",.72),bracts:ua("bracts",.6),fronds:ua("fronds",.5),bark:Fn(),palmBark:Fn(new et(.24,.19,.13),"palmbark"),pot:Ic(),ceramicBlue:Nn(null,new et(.55,.62,.78),"ceramicBlue"),ceramicWhite:Nn(null,new et(.8,.8,.76),"ceramicWhite"),coping:qc(),steel:_c(),poolTile:Wc(),awning:Dc(),lantern:g1(7),lanternPane:Rc(),bulb:g1(55),foliageCore:Cc(),brass:Gc(),lawnLime:Nt({key:"elena-rim",surface:`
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
}`}),junctionStone:Nt({key:"elena-aggregate",surface:Q1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${st.ox},${st.oz});
  vec2 axis = vec2(${st.ax},${st.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${so[0]} : (course < 2.5 ? ${so[1]} : ${so[2]});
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
}`}),lawn:Nt({key:"elena-turf",uniforms:{uPoolPlan:{value:B1()}},surface:`
${$1}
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
}`}),cushion:As(new et(.72,.68,.6),"cushion"),lounger:As(new et(.75,.74,.72),"loungerframe"),lifeRing:As(new et(.75,.12,.06),"lifering"),lifeRingWhite:As(new et(.8,.8,.78),"liferingw"),soil:As(new et(.12,.08,.05),"soil"),timberGreen:zn(new et(.035,.11,.06),"timberGreen"),coir:Lc(),hose:As(new et(.03,.22,.06),"hose"),soilMound:Fc()}}function V2(e,o,s){const{water:a,id:t}=o,r=new Tt,n=new Tt,h=new Tt;h.horizontal(a,pc);const f=a.map(([i,l],d)=>{const[p,u]=a[(d+a.length-1)%a.length],[m,b]=a[(d+1)%a.length],M=Math.hypot(b-u,m-p);return(w,x)=>[i+(b-u)*w/M,x,l-(m-p)*w/M]});let c=0;for(let i=0;i<a.length;i++){const l=(i+1)%a.length,d=f[i],p=f[l],u=c+Math.hypot(a[i][0]-a[l][0],a[i][1]-a[l][1]);n.quadUV(d(0,-.4),p(0,-.4),p(0,0),d(0,0),[c,-.4],[u,-.4],[u,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<m.length;b++){const M=m[b-1],w=m[b];r.quadUV(d(...M),p(...M),p(...w),d(...w),[c,0],[u,0],[u,.03],[c,.03])}c=u}for(const[i,l,d]of[[n,s.poolTile,"mosaic"],[r,s.coping,"coping"],[h,jc(o),"water"]]){const p=new qt(i.build(),l);p.name=t+"-"+d,p.receiveShadow=!0,p.castShadow=d==="coping",e.add(p)}}function U2(e,o){const s=new go;s.name="pool-gardens";const a=[];for(const d of o)V2(s,d,e);const t=[],r=(d,p=.022)=>{const u=new Hs(d.map(m=>new R(...m)));t.push(new dn(u,d.length*7,p,10,!1))},n=(d,p)=>{t.push(new co(.055,.07,.028,16).translate(d,.014,p))};function h(d,p,u){const[m,b]=u,M=p[0]-d[0],w=p[1]-d[1],x=Math.hypot(M,w);for(const k of[-1,1]){const[S,T]=k<0?d:p,A=m+M*k/2,z=b+w*k/2;n(S,T),r([[S,0,T],[S,.59,T],[(S+A)/2,.79,(T+z)/2],[A,.56,z],[A,-.96,z]]),a.push({x:S,z:T,r:.09})}for(const k of[-.12,-.44,-.76])t.push(new ko(x,.028,.1).rotateY(-Math.atan2(w,M)).translate(m,k,b))}for(const d of o)for(const p of d.ladders??[])h(...p);for(const{steps:d}of o){if(!d)continue;const{start:[p,u],forward:[m,b]}=d;for(const M of[-.35,.35]){const w=(k,S)=>[p+k*m-M*b,S,u+k*b+M*m],x=w(-.35,0);n(x[0],x[2]),r([x,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:x[0],z:x[2],r:.08})}}for(const[d,p]of o.flatMap(u=>u.showers??[]))n(d,p),r([[d,0,p],[d,1.8,p],[d-.03,1.99,p],[d-.19,2.13,p],[d-.33,2.13,p],[d-.36,2.09,p]],.024),t.push(new co(.031,.068,.046,20).translate(d-.36,2.07,p)),t.push(new co(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,p)),a.push({x:d,z:p,r:.07});const f=[],c=[];for(const[d,p]of o.flatMap(u=>u.covers??[]))f.push(new co(.14,.14,.008,48).translate(d,.004,p)),c.push(new co(.012,.012,.003,12).translate(d+.08,.009,p));for(const[d,p]of o.flatMap(u=>u.drains??[])){const u=new Tt;u.box(d-.19,0,p-.19,d+.19,.006,p+.19),f.push(u.build()),c.push(new co(.15,.15,.006,48).translate(d,.009,p));for(const m of[.054,.079,.104,.129])t.push(new rs(m,.004,6,48).rotateX(Math.PI/2).translate(d,.013,p));for(let m=0;m<4;m++)t.push(new ko(.27,.005,.008).rotateY(m*Math.PI/4).translate(d,.014,p));t.push(new co(.042,.042,.01,24).translate(d,.015,p))}for(const[d,p]of[[f,e.coping],[c,e.ironBlack]]){if(!d.length)continue;const u=new qt(ns(d),p);u.receiveShadow=!0,s.add(u)}const i=[],l=[];for(const{centre:d,rings:p}of o)for(const[u,m]of p??[]){const b=Math.atan2(d[0]-u,d[1]-m);n(u,m),t.push(new co(.025,.031,1.23,12).translate(u,.615,m));const M=w=>w.translate(0,0,.104).rotateY(b).translate(u,.92,m);t.push(new ko(.042,.04,.21).rotateY(b).translate(u+.08*Math.sin(b),1.135,m+.08*Math.cos(b))),i.push(M(new rs(.287,.064,14,56)));for(let w=0;w<4;w++)l.push(M(new rs(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),l.push(M(new rs(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:u,z:m,r:.13})}for(const[d,p]of[[t,e.steel],[i,e.lifeRing],[l,e.lifeRingWhite]]){if(!d.length)continue;const u=new qt(ns(d),p);u.castShadow=u.receiveShadow=!0,s.add(u)}return{group:s,obstacles:a}}function $2(e){const{group:o,obstacles:s}=U2(e,[Qn,ea]),a=new Tt,t=new Tt;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;t.box(n-.235,.048,.45,n+.235,.477,.454);for(let h=0;h<10;h++)a.box(n-.228,.062+.04*h,.454,n+.228,.09+.04*h,.472);t.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[t,e.ironBlack]]){const h=new qt(r.build(),n);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function B2(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,t);const h=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<h;c++)n.beginPath(),n.moveTo(c/h*512,0),n.lineTo(c/h*512,t),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=t*.06,n.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,t);let c=0;for(const i of e.split(" ")){const l=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,l,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+l/2,50,l-6),c+=l+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,t),n.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((i,l)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(l*c+1,0,c-2,t),n.fillStyle="#fffced",n.fillText(i,(l+.5)*c,t*.54,c-5))})}const f=new Yn(r);return f.colorSpace=Ua,f.anisotropy=4,f}function Xs(e,o=18){return new G1(e.map(([s,a])=>new W0(s,a)),o)}function H2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Tt,s=64,a=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[f,c,i]of e){const l=i*Math.PI/180,d=Array.from({length:s},(p,u)=>{const m=2*Math.PI*u/s,b=Math.cos(m),M=Math.sin(m),w=b*f/1e3,x=M*f/1e3;return o.vertex([w,c/1e3,x],[b*Math.sin(l),Math.cos(l),M*Math.sin(l)],w,x)});for(let p=0;p<s;p++){const u=(p+1)%s;r.length?(o.tri(r[p],d[p],d[u]),o.tri(r[p],d[u],r[u])):o.tri(a,d[p],d[u])}r=d}for(let f=0;f<s;f++)o.tri(t,r[(f+1)%s],r[f]);const n=Nt({key:"elena-lawn-cover",surface:`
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
}`}),h=new qt(o.build(),n);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function O2(e,o){const s=new go;s.name="props";const a=[],t=[];for(const x of o.signs){const k=x.h??(x.text.length<=3?.18:.22),S=new q1(x.w,k),T=Nn(B2(x.text,x.w,x.darkTiles),new et(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),A=new qt(S,T);A.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),A.lookAt(x.x+x.nx,x.y,x.z+x.nz),s.add(A)}const r=Xs([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Xs([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Xs([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=Xs([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Xs(c,32),l=i.getIndex().array,d=(c.length-1)*6,p=[],u=[];for(let x=0;x<l.length;x+=d){const k=x+d;p.push(...l.subarray(x,k-6)),u.push(...l.subarray(k-6,k))}i.setIndex(p.concat(u)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,u.length,1);const m=Nt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Xe.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Ne.ox},${Ne.oz}), vec2(${Ne.cx},${Ne.cz})));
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
    }`}),b=(x,k,S,T,A="none",z=!1,P=0)=>{const _=P?new qt(i,[m,e.soil]):new qt(z?h:T?r:n,z?e.ceramicBlue:e.pot);P&&!T&&_.scale.set(.66,.64,.66),_.position.set(x,k+(P?.012*(T?1:.7):.03),S);const Z=new qt(f,P?m:e.pot);Z.position.set(x,k,S),Z.scale.setScalar(T?1:.7),Z.receiveShadow=!0,s.add(Z),_.rotation.y=x*3.1,_.castShadow=!0,_.receiveShadow=!0,s.add(_);const ee=T?.5:z?.55:.31;a.push({x,y:k+ee+(P&&T?.47-P*.055:T?.45:.26),z:S,r:P&&T?.46:T?.48:.28,n:T?520:180,flower:A,hall:!!P}),t.push({x,z:S,r:T?.38:.25})};for(const x of[-1,1]){const[k,S]=B(Ne,8.25,x);b(k,Xe,S,!0,"none",!1,x)}const M=new Tt,w=new Tt;for(const[x,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,T]=B(Ne,x,k),A=(z,P,_,Z,ee,$,U)=>{const[ce,de]=B(Ne,x+P,k+_);z.obox(ce,de,Ne.ax,Ne.az,Z,ee,Xe+$,Xe+U)};A(M,0,0,.677,.395,0,.255),A(w,0,0,.636,.357,.255,.292);for(const z of[-1,1])A(M,z*.33,0,.04,.42,.255,.314),A(M,0,z*.19,.62,.04,.255,.314);t.push({x:S,z:T,r:.25}),a.push({x:S,y:Xe+.57,z:T,r:.28,n:180,flower:"none",hall:!0});for(let z=0;z<3;z++){const[P,_]=B(Ne,x+.24*z,k);a.push({x:P,y:Xe+.81+z*.23+(k>0?.12:0),z:_,r:.34+.03*z,n:235,hall:!0})}}for(const x of[new qt(M.build(),e.painted),new qt(w.build(),e.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",s.add(x);for(const[x,k,S]of[[1.78,-v0+.35,!0],[1.68,v0-.35,!0],[5.6,-v0+.3,!1]]){const[T,A]=B(C0,x,k);b(T,Bt,A,S,"none",!S)}for(const x of[-1,1]){const[k,S]=B(E0,fo-1.72,x*.86);b(k,Bt,S,!1,"red")}for(const[x,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(x,0,k,!1,"red");{const x=new Tt,[k,S]=B(C0,5.75,v0-.28),T=C0.ax,A=C0.az;for(let P=-2;P<=2;P++)x.obox(k+C0.cx*P*.082,S+C0.cz*P*.082,T,A,1.5,.074,.42,.46);for(const P of[.55,.67,.79])x.obox(k+C0.cx*.17,S+C0.cz*.17,T,A,1.5,.045,P,P+.105);for(const P of[-.65,.65])x.obox(k+T*P,S+A*P,T,A,.06,.4,0,.42),x.obox(k+T*P+C0.cx*.17,S+A*P+C0.cz*.17,T,A,.05,.05,.42,.9);const z=new qt(x.build().translate(0,Bt,0),e.timberBench);z.castShadow=!0,z.receiveShadow=!0,s.add(z),t.push({x:k+T*.5,z:S+A*.5,r:.35},{x:k-T*.5,z:S-A*.5,r:.35})}return s.add(H2()),{group:s,balls:a,obstacles:t}}const Y2=`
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
}`,X2=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Z2(e){const o=new go;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),n=new Float32Array(t.n*4);for(let u=0;u<t.n;u++)n[u*4]=Math.random(),n[u*4+1]=Math.random(),n[u*4+2]=Math.random(),n[u*4+3]=Math.random();const h=new Ao;h.setAttribute("position",new za(r,3)),h.setAttribute("aSeed",new za(n,4));const f=t.a1-t.a0,c=t.c1-t.c0,i=new Na({vertexShader:Y2,fragmentShader:X2,uniforms:{uTime:zt.uTime,uSunColor:zt.uSunColor,tShadow:{value:null},uShadowMat:{value:new j0},uBoxMin:{value:new R(0,t.y0,0)},uBoxSize:{value:new R(f,t.y1-t.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ur,depthWrite:!1,transparent:!0}),l=new $r(h,i);l.frustumCulled=!1;const[d,p]=B(t.f,t.a0,t.c0);l.matrixAutoUpdate=!1,l.matrix.makeBasis(new R(t.f.ax,0,t.f.az),new R(0,1,0),new R(t.f.cx,0,t.f.cz)),l.matrix.setPosition(d,0,p),l.renderOrder=20,o.add(l),s.push(i)}return{group:o,bind:(t,r)=>{const n=t.shadow.map;for(const h of s)h.uniforms.tShadow.value=n?n.texture:null,h.uniforms.uShadowMat.value.copy(t.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,h.visible=!!n}}}async function K2(e,o,s){const a=new go;a.name="world";const t=N2(),r=()=>new Promise(j=>setTimeout(j,0));o(.05,"Laying the terracotta");const n=kc($c(Hc)),h=new qt(h2(rr),n);h.receiveShadow=!0,h.name="ground",a.add(h);{const j=new Ao,J=[[1,lo,-at,.12],[J0.level.rampLength,lo,.12,at],[lo,D0.a1,-D0.hw,D0.hw],[U0.a0,U0.a1+.3,-1.7,U0.hw]],te=[],je=[];for(const[Ct,Ot,i0,u0]of J){const p0=te.length/3;for(const[g0,l0]of[[Ct,i0],[Ot,i0],[Ot,u0],[Ct,u0]]){const[M0,S0]=B(Ne,g0,l0);te.push(M0,Xe,S0)}je.push(p0,p0+2,p0+1,p0,p0+3,p0+2)}if(j.setAttribute("position",new k0(te,3)),j.setAttribute("normal",new k0(te.map((Ct,Ot)=>Ot%3===1?1:0),3)),j.setAttribute("uv",new k0(new Array(te.length/3*2).fill(0),2)),j.setIndex(je),j.computeVertexNormals(),j.getAttribute("normal").getY(0)<0){for(let Ct=0;Ct<je.length;Ct+=3)[je[Ct+1],je[Ct+2]]=[je[Ct+2],je[Ct+1]];j.setIndex(je),j.computeVertexNormals()}const lt=new qt(j,n);lt.receiveShadow=!0,a.add(lt)}await r();const f=new Tt,c=(j,J,te,je,Me,lt,Ct=lt)=>{const Ot=(i0,u0,p0)=>{const[g0,l0]=B(j,i0,u0);return[g0,p0,l0]};f.quad(Ot(J,je,lt),Ot(J,Me,lt),Ot(te,Me,Ct),Ot(te,je,Ct))},i=-1.075;c(st,0,Q0,i,.02,0,Bt);const[l,d]=B(st,0,i),[p,u]=B(st,Q0,i),m=[-st.cx,0,-st.cz];f.tri(f.vertex([l,0,d],m,0,0),f.vertex([p,Bt,u],m,Q0,Bt),f.vertex([p,0,u],m,Q0,0)),so.forEach((j,J)=>c(st,j,so[J+1]??Q0,.02,.78,Bt*(J+1)/so.length)),a.add(g2(t,n)),a.add(f2(t)),a.add(l2(t,n)),a.add(p2(t,s.foliageDensity)),c(st,Q0,j1,-1.12,1.12,Bt);const b=(j,J=!1)=>{const te=Ct=>rt(st,...B(C0,Ct,j))[1],je=J?oo:(-1.12-te(0))/(te(1)-te(0)),[Me,lt]=B(C0,je,j);return[Me,Bt+(J?.001:0),lt]};f.quad(b(-v0),b(v0),b(v0,!0),b(-v0,!0)),c(vo,0,t0.end,-.64,t0.across[0],0,.5),t0.risers.forEach((j,J)=>c(vo,j+ms,t0.risers[J+1]??t0.end,t0.across[0],t0.across[1],.5*(J+1)/t0.risers.length)),a.add(w2(t));const M=bo.find(j=>j.id==="miguel-inner");for(let j=1;j<M.pts.length;j++){const[J,te]=M.pts[j-1],[je,Me]=M.pts[j],lt=f0([J,te],[je-J,Me-te]);c(lt,-.07,Math.hypot(je-J,Me-te)+.07,-1.15,1.15,Bt+5e-4*j)}const w=(j,J)=>{const[te,je]=B(E0,-.35,j);if(J)return[te,Bt+.002,je];const lt=(-1.5-rt(F0,te,je)[1])/(E0.ax*F0.cx+E0.az*F0.cz);return[te+E0.ax*lt,Bt,je+E0.az*lt]};f.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),O1.draw(f);const x=new qt(f.build(),n);x.receiveShadow=!0,x.name="cervantes-upper-lane",a.add(x),o(.2,"Raising the walls");const k=F2(t);k.signs.push(...mi),a.add(k.group),a.add(Vc(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const S=$2(t);a.add(S.group);const T=O2(t,k);a.add(T.group),await r();const A=[...S.obstacles,...T.obstacles],z=(j,J)=>{if(e2(j,J))return!1;const[te,je]=rt(Ne,j,J);if(Jc(te,je)||te>=D0.a1-.34&&te<=U0.a1&&Math.abs(je)<U0.hw)return!1;const Me=te>lo-.55?1.15:at;let lt=te>=-1.38&&te<D0.a1-.34&&Math.abs(je)<Me-.22;if(Ea(te,je,.22)&&(lt=!0),te>=0&&te<D0.a1&&Math.abs(je)<at&&!lt)return!1;for(const q0 of bo){const R0=hs(q0,j,J);R0.d<=q0.hw-.05&&R0.s>=q0.walk[0]&&R0.s<=q0.walk[1]&&(lt=!0)}if(!lt)for(const q0 of to)io(q0,j,J,-.22)&&(lt=!0);!lt&&j>It.x0+.25&&j<It.x1&&J>It.z0+.25&&J<It.z1-.25&&(lt=!0),!lt&&j>-137.65&&j<-119.7&&J>85.8&&J<99.3&&(lt=Ta(j,J)||j>-137.58+Math.max(0,J-89.43)*.45&&j<-121&&J>86.3&&J<98);const[Ct,Ot]=rt(vn,j,J);Ct>=-.56&&Ct<ps-.22&&Math.abs(Ot)<.31&&(lt=!0);const[i0,u0]=rt(vo,j,J);if(i0>=0&&i0<t0.end&&(u0<-.6||u0>t0.across[1])&&Math.abs(u0)<1.4||i0>2.4&&i0<3.7&&Math.abs(u0)>.61&&Math.abs(u0)<1.4||(lt=ri(j,J)||nc(j,J)||a1(j,J)||(fi(j,J)??lt),ni(j,J)||!lt&&!oi(j,J))||J>89&&J<101&&j<-134&&j>-140&&(Bo(j,J,_a)||Xr(j,J,_a)<.22))return!1;const[p0,g0]=rt(E0,j,J);if(p0>fo-1.39&&p0<fo-.78&&Math.abs(g0)>.8&&Math.abs(g0)<1.8||p0>-.78&&p0<.1&&Math.abs(g0)>.63&&Math.abs(g0)<1.9)return!1;const[l0,M0]=rt(Jt,j,J);if(Kc(l0,M0)||l0>-1&&l0<.4&&Math.abs(M0)>.51&&Math.abs(M0)<3.9)return!1;const[S0,K0]=rt(C0,j,J);if(Math.abs(S0-oo+.15)<.36&&Math.abs(K0)>.9&&Math.abs(K0)<v0+.3||S0>xo-.48&&S0<xo+.15&&Math.abs(K0)>1.14&&Math.abs(K0)<1.94||fc(j,J,.38)||hc(j,J,.38))return!1;for(const q0 of A)if(Math.hypot(j-q0.x,J-q0.z)<q0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=k2(t,k,s.foliageDensity,(j,J,te)=>ja(j,J,te),T.balls);a.add(P.group);const _=Oc(P.group,t,s.foliageDensity);for(const j of P.obstacles)A.push(j);await r();const Z=[];for(const j of k.lanterns.filter(J=>J.hanging)){const J=new Br(16761993,1.3,6.5,2);J.position.set(j.x,j.y-.9,j.z),J.castShadow=!1,a.add(J),Z.push(J)}const ee=[];{const[j,J]=B(Ne,lo/2,0);ee.push([j,J,Ne.ax,Ne.az,lo/2,at,Oo,2.4]);const[te,je]=B(C0,(oo+xo)/2,0),[Me,lt]=B(E0,fo/2,0);ee.push([Me,lt,E0.ax,E0.az,fo/2,1.27,So,1.5]),ee.push([te,je,C0.ax,C0.az,(oo-xo)/2,v0,So,2.2])}Vs("covered passages",ee.length,zt.uCoverA.value.length),ee.forEach((j,J)=>{zt.uCoverA.value[J].set(j[0],j[1],j[2],j[3]),zt.uCoverB.value[J].set(j[4],j[5],j[6],j[7])});const $=ee.map(j=>({cx:j[0],cz:j[1],ax:j[2],az:j[3],halfLen:j[4]+1.2,halfWidth:j[5]+.2,height:j[6]+.2,density:.2}));{const j=D0.a0,J=U0.a1,[te,je]=B(Ne,(j+J)/2,0);$.push({cx:te,cz:je,ax:Ne.ax,az:Ne.az,halfLen:(J-j)/2,halfWidth:D0.hw+.2,height:3.6,density:.18})}Vs("shaft air boxes",$.length,I0.air);const U=(j,J)=>{for(const te of ee){const je=j-te[0],Me=J-te[1],lt=je*te[2]+Me*te[3],Ct=-je*te[3]+Me*te[2];if(Math.abs(lt)<te[4]&&Math.abs(Ct)<te[5]+.1)return Math.min(1,(te[4]-Math.abs(lt))/2)}return 0},ce=(j,J)=>{for(const Me of nr.mats){const lt=j-Me.x,Ct=J-Me.z,Ot=Math.cos(Me.angle),i0=Math.sin(Me.angle);if(Math.abs(Ot*lt+i0*Ct)<Me.along&&Math.abs(-i0*lt+Ot*Ct)<Me.across)return"pebble"}const[te,je]=rt(Ne,j,J);if(Ea(te,je)&&Math.abs(je)>at)return"tile";if(te>0&&te<1.65&&je>.12&&je<at)return"rubber";for(const Me of to)if(io(Me,j,J)&&Me.kind===2)return"glaze";if(a1(j,J)&&W1(j,J)[0]>=.15)return"tile";if(Ta(j,J)||J>85&&j>-139)return"deck";for(const Me of bo)if(hs(Me,j,J).d<Me.hw&&Me.kind===2)return"glaze";return"tile"},de=Z2([{f:Ne,a0:.2,a1:lo,c0:-at+.05,c1:at-.05,y0:Xe+.1,y1:Oo-.1,n:1400},{f:Ne,a0:lo,a1:U0.a1,c0:-1.7,c1:U0.hw,y0:Xe+.1,y1:3.3,n:1600}]);a.add(de.group),e.add(a),o(1,"Ready");const he=[...P.emitters,{x:Ia[0],z:Ia[1],kind:"pool"},{x:Da[0],z:Da[1],kind:"pool"}];return{group:a,sections:_,mats:t,arch:k,walkable:z,groundY:Z1,surfaceAt:ce,coverAt:U,airs:$,lights:Z,emitters:he,motes:de}}const J2=2.1,S1=3.8,Q2=.75;class el{constructor(o){Ae(this,"x",0);Ae(this,"z",0);Ae(this,"yaw",0);Ae(this,"pitch",0);Ae(this,"eye",1.62);Ae(this,"y",0);Ae(this,"vx",0);Ae(this,"vz",0);Ae(this,"phase",0);Ae(this,"crouchT",0);Ae(this,"yawVel",0);Ae(this,"dip",0);Ae(this,"lastGround",0);Ae(this,"onStep",null);Ae(this,"speed",0);this.env=o}teleport(o,s,a,t,r){this.x=o,this.z=s,this.yaw=a*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,a){var T;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?Q2:s.run?S1:J2,n=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*s.move.y+f*s.move.x,l=h*s.move.y+c*s.move.x;const d=Math.hypot(i,l);d>1&&(i/=d,l/=d);const p=i*r,u=l*r,m=d>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*m),this.vz+=(u-this.vz)*Math.min(1,o*m);const b=this.x,M=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let A=0;A<w;A++){const z=this.vx*o/w,P=this.vz*o/w,_=this.x+z,Z=this.z+P;this.env.walkable(_,Z)?(this.x=_,this.z=Z):this.env.walkable(_,this.z)?(this.x=_,this.vz*=.5):this.env.walkable(this.x,Z)?(this.z=Z,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-b,this.z-M);this.speed=o>0?x/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=x*(s.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((T=this.onStep)==null||T.call(this,this.speed))}apply(o,s,a){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,n=Math.min(1,this.speed/S1),h=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),l=Math.sin(this.yaw);o.position.set(this.x+i*f,this.y+t+h+c-this.dip*r,this.z+l*f),o.rotation.order="YXZ";const d=Rt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,d)}}function k1(e,o,s=!1){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);let h=0,f=0,c=0;for(let i=0;i<a;i++){const l=Math.random()*2-1;s?(h=.99765*h+l*.099,f=.963*f+l*.2965,c=.57*c+l*1.0526,n[i]=(h+f+c+l*.1848)*.18):n[i]=l}}return t}function P1(e,o,s){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);for(let h=0;h<a;h++){const f=h/e.sampleRate;n[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of s){const f=Math.floor((h+r*.0031)*e.sampleRate);f<a&&(n[f]+=.6*(1-h/o))}}return t}class tl{constructor(o){Ae(this,"ctx",null);Ae(this,"master");Ae(this,"dry");Ae(this,"wetIn");Ae(this,"wetOut");Ae(this,"passageSend");Ae(this,"courtSend");Ae(this,"noise");Ae(this,"pink");Ae(this,"cicadas",[]);Ae(this,"pools");Ae(this,"poolGain");Ae(this,"poolPanner");Ae(this,"outside");Ae(this,"nextSong",0);Ae(this,"nextVoice",0);Ae(this,"birds");Ae(this,"whistle");Ae(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=k1(s,3),this.pink=k1(s,6,!0);const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(a).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=P1(s,.75,[.009,.018,.027,.041,.055]);const n=s.createConvolver();n.buffer=P1(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=s,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,s,a,t=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=s,n.positionZ.value=a,n}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const f=o.createGain();f.gain.value=.009,h.connect(f).connect(n.gain),h.start(),t.connect(r).connect(n).connect(this.outside)}for(const[t,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const f=o.createGain();f.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(f.gain);const l=o.createGain();l.gain.value=420,c.connect(l).connect(h.frequency),c.start(),this.loop(this.pink,n).connect(h).connect(f).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,a=[];for(const t of s)a.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&a.push(t);for(const t of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const h=o.createGain();h.gain.value=0;const f=o.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,f.connect(c).connect(h.gain),f.start();const i=o.createGain();i.gain.value=0;const l=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(n).connect(h).connect(i).connect(l),l.connect(this.dry),l.connect(this.wetIn),this.cicadas.push({g:i,p:l,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const h=o.createGain();h.gain.value=300,n.connect(h).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const a=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(l=>{const d=Math.hypot(o-l.x,s-l.z);return d>5&&d<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const h=this.panner(n.x,4.4,n.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(l,d,p,u,m)=>{const b=a.createOscillator();b.setPeriodicWave(this.whistle);const M=l*(.9+Math.random()*.2);b.frequency.setValueAtTime(d*f,c),b.frequency.exponentialRampToValueAtTime(p*f,c+M*.32),b.frequency.exponentialRampToValueAtTime(u*f,c+M*.86),b.frequency.exponentialRampToValueAtTime(u*f*.92,c+M);const w=a.createGain();w.gain.setValueAtTime(0,c);const x=m*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(x,c+.012),w.gain.exponentialRampToValueAtTime(x*.65,c+M*.62),w.gain.linearRampToValueAtTime(0,c+M),b.connect(w).connect(h),b.start(c),b.stop(c+M),c+=M+.008+Math.random()*.014};if(!t)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const l=3+Math.floor(Math.random()*4);for(let d=0;d<l;d++){const p=3420-d*95;i(.062,p,p*1.15,p*.75,.012-d*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,s,a){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const h=t.createBiquadFilter(),f=t.createBiquadFilter(),c=t.createGain(),i=(a?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let l=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,l=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,l=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,l=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,l=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,l=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+l),n.playbackRate.value=.94+Math.random()*.12,n.connect(h).connect(f).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,l+.02),o==="pebble")for(let d=1;d<3;d++){const p=t.createBufferSource();p.buffer=this.noise;const u=t.createGain();u.gain.setValueAtTime(0,r+d*.025),u.gain.linearRampToValueAtTime(.12*i,r+d*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+d*.025+.04),p.connect(h),p.connect(u).connect(this.dry),p.start(r+d*.025,Math.random()*2,.05)}}update(o,s,a,t,r,n){if(!this.ctx)return;const h=this.ctx,f=h.listener,c=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,c,.05),f.positionY.setTargetAtTime(s,c,.05),f.positionZ.setTargetAtTime(a,c,.05),f.forwardX.setTargetAtTime(Math.sin(t),c,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(t),c,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((d,p)=>{const u=Math.max(0,Math.sin(n*(.09+p*.013)+p*2.1));d.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),c,.5)});let i=1/0,l;for(const d of this.pools){const p=Math.hypot(o-d.x,a-d.z);p<i&&(i=p,l=d)}l&&(this.poolPanner.positionX.value=l.x,this.poolPanner.positionZ.value=l.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,a)}}const ur=f0([-100.46,74.56],[45.08,-26.42]),ol=(e,o)=>B(ur,e,o),wl=(e,o)=>rt(ur,e,o),sl={x0:-125,x1:-46,z0:38,z1:154};function Es(e,o,s,a,t,r,n){const[h,f]=ol(a,t);return{id:e,label:o,photo:"IMG_"+s,x:h,z:f,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const An=[Es("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Es("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Es("E2B","Eva · bench",2727,38.4,0,235,-20),Es("E2C","Teodoro · inland",2493,0,40,329.6,-15),Es("E2D","Eva · paving",2732,18.8,0,218,-45),Es("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Tn,A1]=wr.find(e=>e.id==="jorge").points,nl=f0([Tn[0],Tn[1]],[A1[0]-Tn[0],A1[1]-Tn[1]]),al=(e,o)=>B(nl,e,o),rl={x0:-140,x1:-15,z0:100,z1:198};function Ds(e,o,s,a,t,r,n,h){const[f,c]=al(a,t);return{id:e,label:o,photo:"IMG_"+s,x:f,z:c,yaw:r,pitch:n,fov:62,note:h}}const En=[Ds("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ds("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ds("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ds("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ds("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ds("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],il=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),cl=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],ll={x0:-130,x1:49,z0:90,z1:245},Dn=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...cl,...il],m0=e=>document.getElementById(e);function Zs(e,o){m0("loader-bar").style.width=Math.round(e*100)+"%",m0("loader-text").textContent=o}function Ra(e){const o=m0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",m0("loader").hidden=!0}const hl=()=>new Promise(e=>requestAnimationFrame(()=>e()));function fl(e,o){if(io(to[1],e,o)||io(to[2],e,o))return"Calle Elena · covered walkway";if(io(to[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>It.x0&&e<It.x1&&o>It.z0&&o<It.z1)return"North pool";let s="",a=9;for(const t of bo){const r=hs(t,e,o).d;r<a&&(a=r,s=t.name)}return s}async function dl(){var Ge;const e=Si(),o=Dn.find(L=>{var oe;return L.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),s=An.find(L=>{var oe;return L.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),a=En.find(L=>{var oe;return L.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),t=s?An[0]:a?En[0]:o?Dn[0]:Aa[0];!s&&!o&&!a&&Yc();{const L=new URLSearchParams(location.search);L.get("el")&&(js.el=Number(L.get("el"))),L.get("az")&&(js.az=Number(L.get("az")))}Os&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=m0("view"),n=new x1(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Os&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=x1.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let h;try{h=new Bi(r,()=>n.value)}catch(L){Ra("WebGL 2 is required. "+L.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Ra("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const f=h.renderer,c=new Fa,i=new Hr(62,16/9,.05,400);c.add(i),Zs(.05,"Lighting the sky");const l=new Ji(f);c.add(l.dome);const d=new Or(16777215,1);d.castShadow=!0,c.add(d,d.target),h.sun=d;const p=new Yr(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let u=t.shafts??1;h.viewEV=t.ev??0;let m=i1(n.value.time);const b=()=>{m=i1(n.value.time),d.color.copy(m.colour),d.intensity=zt.uSunIntensity.value,h.sunColor.copy(m.colour).multiplyScalar(zt.uSunIntensity.value/7),h.shaftGain=(n.value.time==="golden"?3.45:1)*u,h.flare=n.value.time==="midday"?.5:1,Xc(d,m.dir,ys[n.value.quality].shadowSize,s?sl:a?rl:o&&ll),f.shadowMap.needsUpdate=!0,l.refreshEnvironment(c);const L=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),oe=zt.uSunIntensity.value*Math.pow(L,.6)*.42*(1+.9*zt.uSkyWarm.value);zt.uGroundBounce.value.setRGB(m.colour.r*.4*oe,m.colour.g*.26*oe,m.colour.b*.17*oe)},M=ys[n.value.quality];h.setQuality(M);const w=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[L,oe]=x();h.fit(L,oe,e.w?1:w()),i.aspect=L/oe,i.fov=L<oe?78:62,i.updateProjectionMatrix()};k(),b(),Zs(.15,s?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await hl();const S=s||a||o?null:Zc().catch(L=>(console.warn("Miguel banana unavailable",L),null)),T=s?(await oa(async()=>{const{buildEva:L}=await import("./index-DFjYBs3s.js");return{buildEva:L}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await oa(async()=>{const{buildJorge:L}=await import("./index-UREGvDJN.js");return{buildJorge:L}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):o?await(await oa(async()=>{const{buildCoast:L}=await import("./index-D23g4qHT.js");return{buildCoast:L}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await K2(c,(L,oe)=>Zs(.15+.7*L,oe),M),A=await S;A&&((Ge=T.group.getObjectByName("W1"))==null||Ge.add(A)),h.setAirBoxes(T.airs),f.shadowMap.needsUpdate=!0;const z=new el({walkable:T.walkable,groundY:T.groundY});function P(L=!1){var oe;(oe=T.sections)!=null&&oe.update(z.x,z.z,L)&&(f.shadowMap.needsUpdate=!0)}const _=new tl(T.emitters);_.setEnabled(n.value.sound);const Z=s??a??o??zi(e.cam),ee=(L,oe=!0)=>{z.teleport(L.x,L.z,L.yaw,L.pitch,L.y),P(!0);const pe=L.time??"golden";oe&&(h.viewEV=L.ev??0);const Le=L.sunEl??NaN,Be=L.sunAz??NaN,ze=oe?L.warm??0:zt.uSkyWarm.value,$e=!(Object.is(cs.el,Le)&&Object.is(cs.az,Be))||ze!==zt.uSkyWarm.value;if(zt.uSkyWarm.value=ze,oe&&(u=L.shafts??1,h.shaftGain=(n.value.time==="golden"?3.45:1)*u,cs.el=Le,cs.az=Be),oe&&(!e.time&&n.value.time!==pe||$e)){e.time||(n.value.time=pe),b();const ht=document.getElementById("s-time");ht&&(ht.value=pe)}if(h.glareWorld=null,h.glareAmt=0,oe&&L.glare){z.apply(i,0,0),i.updateMatrixWorld();const Vt=new R(L.glare[0]*2-1,L.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(Vt,11),h.glareAmt=L.glare[2]}const mt=m0("compare");mt.src="photos-ref/"+L.photo+".jpg"};ee(Z??t,!!Z),z.apply(i,0,0),Zs(.92,"Compiling shaders"),await f.compileAsync(c,i),Zs(1,"Ready"),m0("loader").hidden=!0;let $=e.autostart||!e.hud?"play":"title",ce=!!Z&&(!e.hud||e.autostart)&&!e.hud;const de=new Set,he={move:new W0,run:!1,crouch:!1,lookDX:0,lookDY:0};let j=!1,J=!1;const te={id:-1,x:0,y:0,cx:0,cy:0},je={id:-1,x:0,y:0};let Me=!1,lt=0,Ct=0;const Ot=.0022,i0=m0("hud"),u0=m0("panel"),p0=m0("title"),g0=L=>{const oe=m0("toast");oe.textContent=L,oe.classList.add("show"),clearTimeout(g0.h),g0.h=window.setTimeout(()=>oe.classList.remove("show"),1800)},l0=L=>{$=L,p0.hidden=L!=="title",i0.hidden=L==="title"||!e.hud,u0.hidden=L!=="pause",L!=="play"&&document.pointerLockElement&&document.exitPointerLock()};l0($);const M0=()=>{$==="play"&&n.value.sound&&_.start()};window.addEventListener("click",M0),window.addEventListener("pointerdown",M0),window.addEventListener("touchend",M0,{passive:!0});const S0=()=>{if(!(Os||!e.hud))try{const L=r.requestPointerLock();L&&typeof L.catch=="function"&&L.catch(()=>{})}catch{}};m0("explore").addEventListener("click",()=>{ce=!1,l0("play"),S0()});const K0=()=>l0("pause");m0("title-gear").addEventListener("click",K0),m0("btn-pause").addEventListener("click",K0),m0("panel-close").addEventListener("click",()=>l0(p0.hidden||$!=="title"?"play":"title")),m0("btn-resume").addEventListener("click",()=>{l0("play"),S0()}),m0("btn-restart").addEventListener("click",()=>{ee(t),l0("play"),S0(),g0(s?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&$==="play"&&!Os&&l0("pause")}),r.addEventListener("click",()=>{$==="play"&&!document.pointerLockElement&&S0()}),window.addEventListener("keydown",L=>{var oe,pe;L.repeat||M0(),de.add(L.code),L.code==="Escape"&&($==="pause"?(l0("play"),S0()):$==="play"&&l0("pause")),$==="play"&&(L.code==="KeyF"&&!L.shiftKey&&(n.set("flashlight",!n.value.flashlight),g0(n.value.flashlight?"Torch on":"Torch off")),L.code==="KeyF"&&L.shiftKey&&((pe=(oe=document.documentElement).requestFullscreen)==null||pe.call(oe)),L.code==="KeyG"&&(n.set("bounce",!n.value.bounce),g0(n.value.bounce?"Bounced light on":"Bounced light off")),L.code==="KeyC"&&(j=!j),L.code==="KeyP"&&ft())}),window.addEventListener("keyup",L=>de.delete(L.code)),window.addEventListener("blur",()=>de.clear()),document.addEventListener("mousemove",L=>{$==="play"&&(document.pointerLockElement===r?(he.lookDX+=L.movementX*Ot,he.lookDY+=L.movementY*Ot):Me&&(he.lookDX+=(L.clientX-lt)*Ot*1.4,he.lookDY+=(L.clientY-Ct)*Ot*1.4,lt=L.clientX,Ct=L.clientY))}),r.addEventListener("mousedown",L=>{Me=!0,lt=L.clientX,Ct=L.clientY}),window.addEventListener("mouseup",()=>Me=!1);const q0=m0("stick"),R0=q0.querySelector("i");q0.addEventListener("touchstart",L=>{const oe=L.changedTouches[0],pe=q0.getBoundingClientRect();te.id=oe.identifier,te.cx=pe.left+pe.width/2,te.cy=pe.top+pe.height/2,te.x=(oe.clientX-te.cx)/(pe.width/2),te.y=(oe.clientY-te.cy)/(pe.height/2),L.preventDefault()},{passive:!1});const eo=L=>{for(const oe of Array.from(L.changedTouches))if(oe.identifier===te.id){const pe=q0.getBoundingClientRect();let Le=(oe.clientX-te.cx)/(pe.width/2),Be=(oe.clientY-te.cy)/(pe.height/2);const ze=Math.hypot(Le,Be);ze>1&&(Le/=ze,Be/=ze),te.x=Le,te.y=Be,R0.style.transform="translate("+Le*34+"px,"+Be*34+"px)"}else oe.identifier===je.id&&(he.lookDX+=(oe.clientX-je.x)*.0048,he.lookDY+=(oe.clientY-je.y)*.0048,je.x=oe.clientX,je.y=oe.clientY);L.preventDefault()},$0=L=>{for(const oe of Array.from(L.changedTouches))oe.identifier===te.id&&(te.id=-1,te.x=te.y=0,R0.style.transform=""),oe.identifier===je.id&&(je.id=-1)};r.addEventListener("touchstart",L=>{if($!=="play")return;const oe=L.changedTouches[0];je.id<0&&(je.id=oe.identifier,je.x=oe.clientX,je.y=oe.clientY),L.preventDefault()},{passive:!1}),window.addEventListener("touchmove",eo,{passive:!1}),window.addEventListener("touchend",$0),window.addEventListener("touchcancel",$0),m0("btn-crouch").addEventListener("click",()=>j=!j),m0("btn-run").addEventListener("click",()=>{J=!J,m0("btn-run").classList.toggle("on",J)}),m0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const it=[["exposure",L=>(L>=0?"+":"")+L.toFixed(1)+" EV"],["bodycam",L=>Math.round(L*100)+"%"],["motion",L=>Math.round(L*100)+"%"],["sharpness",L=>Math.round(L*100)+"%"]];for(const[L,oe]of it){const pe=m0("s-"+L),Le=m0("o-"+L);pe.value=String(n.value[L]),Le.textContent=oe(Number(pe.value)),pe.addEventListener("input",()=>{n.set(L,Number(pe.value)),Le.textContent=oe(Number(pe.value))})}const Kt=m0("s-quality"),_t=()=>Kt.querySelectorAll("button").forEach(L=>L.classList.toggle("on",L.dataset.q===n.value.quality));_t(),Kt.querySelectorAll("button").forEach(L=>L.addEventListener("click",()=>{const oe=L.dataset.q;n.set("quality",oe),h.setQuality(ys[oe]),k(),b(),_t(),g0(ys[oe].label)}));const h0=m0("s-time");h0.value=n.value.time,h0.addEventListener("change",()=>{n.set("time",h0.value),b()});const e0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[L,oe]of e0){const pe=m0(L);pe.checked=!!n.value[oe],pe.addEventListener("change",()=>n.set(oe,pe.checked))}n.on((L,oe)=>{for(const[pe,Le]of e0)Le===oe&&(m0(pe).checked=!!L[Le]);oe==="sound"&&(_.setEnabled(L.sound),L.sound&&_.start())});const B0=m0("photo-views");for(const L of[...Aa,...Dn,...En,...An]){const oe=document.createElement("button");oe.innerHTML="<b>"+L.id+"</b>"+L.label,oe.title=L.note+" ("+L.photo+")",oe.addEventListener("click",()=>{if(An.includes(L)!==!!s||Dn.includes(L)!==!!o||En.includes(L)!==!!a){const pe=new URL(location.href);pe.searchParams.set("cam",L.id),location.assign(pe);return}ee(L),l0("play"),S0()}),B0.appendChild(oe)}const b0=m0("t-compare");b0.addEventListener("change",()=>m0("compare").hidden=!b0.checked);const ft=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const L=r.toDataURL("image/jpeg",.92),oe=document.createElement("a"),pe=new Date,Le=Be=>String(Be).padStart(2,"0");oe.download="villacana-"+pe.getFullYear()+"-"+Le(pe.getMonth()+1)+"-"+Le(pe.getDate())+"T"+Le(pe.getHours())+"-"+Le(pe.getMinutes())+"-"+Le(pe.getSeconds())+".jpg",oe.href=L,oe.click(),g0("Still saved")};m0("btn-save").addEventListener("click",ft),window.addEventListener("resize",k);let N=performance.now(),ne=0,me=0,le=0,be=0,ge="",we=0;const Ee={camera:i,pipeline:h,scene:c,store:n,world:T,player:z,frames:0,fps:0,openPanel:K0,goHero:ee};window.__pilot=Ee;const De=L=>{const oe=Math.min(.1,(L-N)/1e3);N=L;const pe=L/1e3;zt.uTime.value=pe;const Le=n.value;if(zt.uBounce.value+=((Le.bounce?1:0)-zt.uBounce.value)*Math.min(1,oe*6),p.intensity=Le.flashlight?14:0,$==="play"&&!ce){const Be=ze=>de.has(ze)?1:0;he.move.set(Be("KeyD")-Be("KeyA")+te.x,Be("KeyW")+Be("ArrowUp")-Be("KeyS")-Be("ArrowDown")-te.y),he.lookDX+=(Be("ArrowRight")-Be("ArrowLeft"))*oe*1.8,he.run=de.has("ShiftLeft")||de.has("ShiftRight")||J||Math.hypot(te.x,te.y)>.95,he.crouch=j,z.update(oe,he,Le.motion)}else $==="title"&&(he.lookDX=Math.sin(pe*.15)*6e-4,he.lookDY=0,he.move.set(0,0),z.update(oe,he,Le.motion));if(he.lookDX=0,he.lookDY=0,z.apply(i,ce?0:Le.motion,pe),P(),l.follow(i),_.update(i.position.x,i.position.y,i.position.z,z.yaw,T.coverAt(z.x,z.z),pe),$==="play"&&e.hud){const Be=s?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":fl(z.x,z.z);Be!==ge&&(ge=Be,we=pe,m0("place").textContent=Be),m0("place").style.opacity=pe-we<3.5?"1":"0"}T.motes.group.visible=Le.shafts,T.motes.bind(d,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:pe,dt:oe}),ne++,be++,le+=oe,le>1&&(me=be/le,be=0,le=0),Ee.frames=ne,Ee.fps=Math.round(me),requestAnimationFrame(De)};z.onStep=L=>_.step(T.surfaceAt(z.x,z.z),L,he.crouch),requestAnimationFrame(De)}dl().catch(e=>Ra(String(e&&e.message?e.message:e)));export{Tt as M,ur as a,Z2 as b,nl as c,al as d,V1 as e,U2 as f,N2 as g,Bo as h,Xr as i,wl as l,qe as m,Oa as p,z0 as r,rt as t,Z0 as x};
