const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DIbs7PwI.js","./asset-Bs08ZrUl.js","./RoundedBoxGeometry-Cu98pNIq.js","./skeleton-DFbt8Vyp.js","./materials-CQ5uf7l1.js","./materials-C-TGnGPh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-CHSThEOF.js","./junction_lawns-VMulb-x5.js","./index-G2FXNvLM.js","./jorge-lane-DjJehvWN.js","./pool-levels-DB2j_qRk.js","./index-DVkP4-wj.js","./smooth-path-B11MmKoU.js","./paseo-details-C45r4fwG.js","./catalog-gESAIYcr.js"])))=>i.map(i=>d[i]);
var $r=Object.defineProperty;var Ur=(e,o,s)=>o in e?$r(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Ne=(e,o,s)=>Ur(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Q1,a as d0,g as na,l as Hr,c as Is,m as ta,d as Ko,e as y1,n as no,w as B0,f as xa,p as c1,h as I0,G as Or,i as $n,j as _a,k as is,o as M1,s as Yr,_ as Sn}from"./middle_pool-CHSThEOF.js";import{V as xo,C as tt,b as W,D as Xr,R as l1,H as vn,B as qo,F as G0,O as Kr,S as h1,M as Kt,c as f1,W as er,L as Da,d as H0,e as U0,U as Un,A as Zr,f as Jr,g as Qr,N as ei,h as ti,P as oi,i as si,j as ai,I as $o,k as ni,l as ri,m as ii,n as ci,o as gn,p as tr,q as or,r as li,s as hi,t as Bo,G as Co,u as wn,v as Nt,w as z1,a as fi,x as Hs,y as d1,Q as fs,z as ts,E as sr,J as di,K as ui,T as u1,X as ko,Y as cs,Z as ar,_ as Hn,$ as Aa,a0 as Go,a1 as jo,a2 as pi,a3 as mi,a4 as vi,a5 as k1,a6 as qa,a7 as Ss,a8 as nr,a9 as gi,aa as wi,ab as xi,ac as bi,ad as yi,ae as Mi,af as zi}from"./asset-Bs08ZrUl.js";import{c as so,a as xn,d as S1,b as Pn,e as ds,l as P1,f as ki,g as sn}from"./junction_lawns-VMulb-x5.js";function an(e){let o=0;for(let s=0;s<e.length;s++){const n=e[s],t=e[(s+1)%e.length];o+=n[0]*t[1]-t[0]*n[1]}return o/2}function us(e,o,s){let n=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const a=s[t][0],h=s[t][1],f=s[r][0],i=s[r][1];h>o!=i>o&&e<(f-a)*(o-h)/(i-h)+a&&(n=!n)}return n}function rr(e,o,s,n,t,r){const a=t-s,h=r-n,f=a*a+h*h;let i=f>0?((e-s)*a+(o-n)*h)/f:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(e-(s+i*a),o-(n+i*h))}function Si(e,o,s){let n=1/0;for(let t=0;t+1<s.length;t++)n=Math.min(n,rr(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return n}function Pi(e){let o=1/0,s=1/0,n=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),n=Math.max(n,r[0]),t=Math.max(t,r[1]);return[o,s,n,t]}function b0(e,o){const s=Math.hypot(o[0],o[1]),n=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:n,az:t,cx:-t,cz:n}}function ut(e,o,s){const n=o-e.ox,t=s-e.oz;return[n*e.ax+t*e.az,n*e.cx+t*e.cz]}function J(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Wa=(e,o,s)=>Math.max(o,Math.min(s,e)),Po={axis:Q1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},m0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:d0.end,stoneFrom:d0.across[0]}},A1={along:8*m0.ramp.pitch-m0.gate,across:2*m0.ramp.pitch-(m0.ramp.crossPhase+1.5*m0.ramp.pitch)},Ie=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:E1,apron:An,lane:En}=Po,ir=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${E1.along.map(Ie)}));
  vec2 d = p - vec2(${E1.origin.map(Ie)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ie(Po.crossing)};
  pitch = apron ? ${Ie(An.pitch)} : ${Ie(En.pitch)};
  edge = (apron ? ${Ie(An.edge)} : ${Ie(En.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ie(Po.slot)} : ${Ie(Po.crossing)}),
              w.y + (apron ? ${Ie(An.crossPhase)} : ${Ie(En.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ie(Po.slot)}) < ${Ie(Po.slotHalfBand)}
      || abs(w.x-${Ie(Po.crossing)}) < ${Ie(Po.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:T1,ramp:Ai,porch:I1}=m0,Ei=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ie(T1.phase)},0.);
  vec2 landing = (p + vec2(${Ie(A1.along)},${Ie(A1.across)}))
                  * (${Ie(T1.pitch)}/${Ie(Ai.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ie(I1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ie(I1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ti=`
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
`,Ns=b0(Po.axis.origin,Po.axis.along),Qo=(e,o)=>ut(Ns,e,o),bo=(e,o)=>J(Ns,e,o),cr=30,Ii=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),p1=e=>J(Ii,cr,-e),bn=Qo(...p1(0))[0],ra=[[2,.85],[6.4,.95],[Po.slot,.57],[Po.crossing,.57],[bn,.6]];function oa(e){for(let o=1;o<ra.length;o++){const[s,n]=ra[o-1],[t,r]=ra[o];if(e<=t)return n+(r-n)*Math.max(0,(e-s)/(t-s))}return .6}function Gi(e,o){const[s,n]=Qo(e,o);return s>=2&&s<bn&&Math.abs(n)<1.15?oa(s):void 0}function _i(e,o){const[s,n]=Qo(e,o);return s>=2.2&&s<bn+.35&&Math.abs(n)<(s<=11.45?.78:.69)}function On(e,o){const[s,n]=Qo(e,o);return s<25.6&&Math.abs(n)<2.3}function Di(e,o){const[s,n]=Qo(e,o);return s>14&&s<25.7&&n>0&&n<2.25}function qi(e,o){const[s,n]=Qo(e,o);return n>0&&n<1.25&&(Math.abs(s-17.48)<.93&&n>.67||Math.abs(s-22.83)<.86&&n>.54)}function po(e){const o=e.map(s=>s.length);return()=>e.forEach((s,n)=>{s.length=o[n]})}const Ps={x:-170.47,z:63.99,turn:-45,soil:.6},Ea=93.6,ba=Ea-xn.end,h0=-.27,ya=-xn.across[0],Ws=xn.risers.map(e=>Ea-e),sa=71.7,yn=123;function Qs(e,o){return o<ya?h0*Ws.filter(s=>e>s).length/Ws.length:h0*Wa((e-ba)/xn.end,0,1)}function Ci(e,o){const[s,n]=Qo(e,o);if(s>=sa&&s<=yn&&Math.abs(n)<=.95)return Qs(s,n);if(s>=94.6&&s<=96.6&&n>=-2&&n<-.95)return h0}function ji(e,o){const[s,n]=Qo(e,o);return s>=64&&s<yn-.35&&Math.abs(n)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&n>-1.76&&n<0}function Tn(e,o){const[s,n]=bo(e,o);return{x:s,z:n}}const Wi=[[26,-.45,1.5],[29.7,-.45,1.5]],bs=b0(na.center,na.forward),ps=(e,o)=>J(bs,e,o),lr=(e,o)=>ut(bs,e,o),{beds:Li,openings:Ri,doorway:In,paving:Yn}=Hr,Xn=[...Yn.sections,...Wi],ia=Xn.slice(1).flatMap(([e,o,s],n)=>{const[t,r,a]=Xn[n];return t<e?[{a:t,b:e,l:r,r:o,t:a,s}]:[]});function G1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,n]=lr(e,o),t=.23;if(s<-7.6||s>Xn.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(n)<na.opening/2-t;const r=ia.find(h=>s<=h.b),a=(s-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+t&&n<r.t+(r.s-r.t)*a-t}const hr=Ri.map(e=>{const[o,s]=e.facade,n=s[0]-o[0],t=s[1]-o[1],r=b0(o,[n,t]);return{...e,frame:r,mid:Math.hypot(n,t)*e.at}}),oo=b0([...m0.origin],[...m0.along]),J0=m0.end,Ma=[0,10,18,20.78,22.212226,23.61,29.5,J0],Io=e=>-.88552083*Math.max(0,(e-29.5)/(J0-29.5)),ss=(e,o=0)=>J(oo,e,o+Io(e)),Gn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(m0.gate-m0.ramp.end)/13.2];function P0(e){const o=Math.max(1,Ma.findIndex(s=>s>=e));return Gn[o-1]+(Gn[o]-Gn[o-1])*(e-Ma[o-1])/(Ma[o]-Ma[o-1])}function Mn(e,o){const[s,n]=ut(oo,e,o);return[s,n-Io(s)]}function Fi(e,o){const[s,n]=Mn(e,o);if(Math.abs(s-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(s>=-1e-7&&s<=J0&&Math.abs(n)<=1)return P0(s)}function Ni(e,o){const[s,n]=Mn(e,o);if(!(s<-.5||s>J0||Math.abs(n)>1.5))return Math.abs(s-22.212226)<.77&&n<-.74?!0:s>=-1e-7&&Math.abs(n)<(s>J0-.45?.61:.77)}const Vi=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,n])=>[[e,s],[o,s],[o,n],[e,n]].map(([t,r])=>J(oo,t,r)));function Bi(e,o){const[s,n]=ut(oo,e,o);return s>11&&s<34.6&&n>-4.2&&n<5.4}const $i=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,n,t])=>{const[r,a]=ss(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:a,yaw:Number(s),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ui=[{s:11.45,c:-2.34,y:2.29,nx:-oo.ax,nz:-oo.az},{s:26.68,c:1.04,y:2.03,nx:-oo.cx,nz:-oo.cz}].map(({s:e,c:o,y:s,nx:n,nz:t})=>{const[r,a]=J(oo,e,o);return{x:r,y:s,z:a,nx:n,nz:t,w:.69,text:"CALLE EVA"}}),za={x0:-186,x1:-117,z0:10,z1:126},Hi={x0:-250,x1:-100,z0:-20,z1:140},Oi=36.4552,Yi=-5.05,[Xi,Ki]=ps(-1.45,0),[Zi,Ji]=ps(12,.14),Kn=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...$i,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Tn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Tn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Tn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Xi,z:Ki,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Zi,z:Ji,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Qi(e){if(!e)return null;const o=e.toUpperCase();return Kn.find(s=>s.id===o)??null}const Vs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ba={grain:.019,halo:.032,fringe:0,distort:.103},_1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ec(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),n=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Vs?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const ma=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function $a(){const e=new Xr(new Uint16Array(4),1,1,1);return e.format=l1,e.type=vn,e.needsUpdate=!0,e}const $t={uTime:{value:0},uSunDir:{value:new W(0,1,0)},uSunColor:{value:new tt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new tt(.8,.6,.4)},uSkyZenith:{value:new tt(.1,.2,.4)},uSkyMid:{value:new tt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new tt(1,.5,.2)},uSkyGround:{value:new tt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:$a()},uProbeB:{value:$a()},uProbeC:{value:$a()},uProbeD:{value:$a()},uProbeOrigin:{value:new W(0,0,0)},uProbeSize:{value:new W(1,1,1)},uProbeOn:{value:0},uPcss:{value:new xo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new xo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new xo(0,0,-100,1))},uGroundBounce:{value:new tt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new xo(0,0,0,0))},uSkyWarm:{value:0}},m1=new qo;m1.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));m1.setAttribute("uv",new G0([0,0,2,0,0,2],2));const tc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",La=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,oc=new Kr(-1,1,1,-1,0,1),fr=new h1,v1=new Kt(m1,void 0);v1.frustumCulled=!1;fr.add(v1);function Zo(e,o,s={}){return new f1({vertexShader:tc,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Jo(e,o,s){v1.material=o,e.setRenderTarget(s),e.render(fr,oc)}function ns(e,o,s={}){return new er(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:vn,format:l1,minFilter:Da,magFilter:Da,depthBuffer:!1,generateMipmaps:!1,...s})}const sc=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${La}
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
}`,ac=`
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
}`;class nc{constructor(o,s){Ne(this,"rt");Ne(this,"tmp");Ne(this,"gtao");Ne(this,"blur");Ne(this,"frame",0);this.rt=ns(o,s,{type:Un}),this.tmp=ns(o,s,{type:Un}),this.gtao=Zo(sc,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new U0},uProj:{value:new U0},uRes:{value:new H0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Zo(ac,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new H0(1/o,1/s)},uProjInv:{value:new U0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,n,t){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Jo(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(s.projectionMatrixInverse),Jo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const rc=`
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
}`,ic=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class cc{constructor(o,s){Ne(this,"down",[]);Ne(this,"up",[]);Ne(this,"downMat");Ne(this,"upMat");Ne(this,"levels",5);this.downMat=Zo(rc,{tSrc:{value:null},uTexel:{value:new H0},uClamp:{value:40}}),this.upMat=Zo(ic,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new H0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const t=Math.pow(2,n+1);this.down.push(ns(o/t,s/t)),this.up.push(ns(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,n,t){let r=s,a=n,h=t;for(let c=0;c<this.levels;c++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Jo(o,this.downMat,this.down[c]),r=this.down[c].texture,a=this.down[c].width,h=this.down[c].height;let f=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let c=this.levels-1;c>=0;c--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[c].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/l),this.upMat.uniforms.uMix.value=c===this.levels-1?0:.85,Jo(o,this.upMat,this.up[c]),f=this.up[c].texture,i=this.up[c].width,l=this.up[c].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const lc=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${La}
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
}`,hc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${La}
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
}`,fc=`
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
}`;class dc{constructor(o,s){Ne(this,"merged");Ne(this,"ldr");Ne(this,"fxaa");Ne(this,"merge");Ne(this,"comp");this.merged=ns(o,s,{generateMipmaps:!0,minFilter:Jr}),this.ldr=ns(o,s,{type:Un}),this.fxaa=Zo(fc,{tSrc:{value:null},uRes:{value:new H0(o,s)}}),this.merge=Zo(lc,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new U0},uShaftRes:{value:new H0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new xo(0,0,0,0)},uGRes:{value:new H0(o,s)}}),this.comp=Zo(hc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new H0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ba.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ba.halo},uFringe:{value:Ba.fringe},uDistort:{value:Ba.distort},uAutoExp:{value:1},uSunUV:{value:new W},uSunCol:{value:new tt},uFlare:{value:1},uGlare:{value:new W},uWarm:$t.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,n,t){this.merge.uniforms.uHazeCol.value.set(o,s,n,t)}mergeInputs(o,s,n,t,r,a,h,f,i,l=!1){const c=this.merge.uniforms;c.tDepth.value=h??null,c.uLocalDaylight.value=!!(l&&h&&(f!=null&&f.isPerspectiveCamera)&&!(f instanceof Zr)&&!o.xr.isPresenting),f&&c.uLocalDaylight.value&&c.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(f.matrixWorld).multiply(f.projectionMatrixInverse),f&&(c.uNear.value=f.near,c.uFar.value=f.far),i&&c.uShaftRes.value.copy(i),c.tColor.value=s,c.tG.value=n,c.tAO.value=t,c.tShaft.value=r,c.tSSR.value=a,c.uAO.value=t?1:0,c.uShaft.value=r?1:0,c.uSSR.value=a?1:0,Jo(o,this.merge,this.merged)}finish(o,s,n,t,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=s,a.tBloom.value=n,a.tExp.value=t,a.tG.value=r.gbuf,a.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Jo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Jo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const uc=`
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
}`;class pc{constructor(){Ne(this,"a",ns(1,1));Ne(this,"b",ns(1,1));Ne(this,"mat");Ne(this,"first",1);this.mat=Zo(uc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new H0(1,1)}})}get texture(){return this.a.texture}render(o,s,n,t,r,a){const h=this.mat.uniforms;h.tColor.value=s,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(n,t),this.first=0,Jo(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const V0={segments:24,rectangles:8,mats:4,air:4};function ca(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function Ys(e){return{value:Array.from({length:e},()=>new xo(0,0,0,0))}}function Ua(e,o){const s=new Map;for(const n of e){if(!n.id||s.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);s.set(n.id,n)}return s}function mc(e){const o=Ua(e,"section"),s=new Map;let n=0,t=0,r=0;for(const M of o.values()){s.set(M.id,Ua(M.lanes,M.id+" lane")),Ua(M.rectangles,M.id+" rectangle"),Ua(M.mats,M.id+" mat");for(const b of M.lanes){if(b.pts.length<2)throw Error(`Empty lane ${M.id}/${b.id}`);n+=b.pts.length-1}t+=M.rectangles.length,r+=M.mats.length}ca("lane segments",n,V0.segments),ca("rectangles",t,V0.rectangles),ca("mats",r,V0.mats);const a=Ys(V0.segments),h=Ys(V0.segments),f=Ys(V0.rectangles),i=Ys(V0.rectangles),l=Ys(V0.rectangles),c=Ys(V0.mats),u={value:new xo(0,0,0,0)};let p=0,m=0,v=0;for(const M of o.values()){const b=s.get(M.id);for(const y of[...b.keys()].sort()){const S=b.get(y);let k=0;for(let T=1;T<S.pts.length;T++){const[P,z]=S.pts[T-1],[D,H]=S.pts[T],ee=Math.hypot(D-P,H-z);if(!(ee>0&&Number.isFinite(ee)&&S.hw>0))throw Error(`Invalid segment ${M.id}/${y}/${T-1}`);a.value[p].set(P,z,D,H),h.value[p++].set(S.hw,S.front,k,S.kind),k+=ee}}for(const y of M.rectangles)f.value[m].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),i.value[m].set(y.a0,y.a1,y.c0,y.c1),l.value[m++].set(y.kind,y.y,0,0);for(const y of M.mats)c.value[v].set(y.x,y.z,y.along,y.angle),u.value.setComponent(v++,y.across)}function x(M,b,y){var k,T;const S=(T=(k=s.get(M))==null?void 0:k.get(b))==null?void 0:T.pts;if(!(S!=null&&S[y])||!S[y+1])throw Error(`Missing paving axis ${M}/${b}/${y}`);return{value:new xo(...S[y],...S[y+1])}}return{segment:x,uniforms:{uLaneA:a,uLaneB:h,uRectA:f,uRectB:i,uRectC:l,uMatA:c,uMatAcross:u}}}const vc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${V0.air}]; uniform vec4 uAirB[${V0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${La}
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
  for (int i = 0; i < ${V0.air}; i++) {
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
  for (int i = 0; i < ${V0.air}; i++) {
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
}`;class gc{constructor(o,s,n,t){Ne(this,"rt");Ne(this,"mat");Ne(this,"frame",0);Ne(this,"invVP",new U0);ca("shaft air boxes",t.length,V0.air),this.rt=ns(o,s);const r=Array.from({length:V0.air},()=>new xo),a=Array.from({length:V0.air},()=>new xo);t.forEach((h,f)=>{r[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[f].set(h.ax,h.az,h.density,h.height)}),this.mat=Zo(vc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new U0},uCam:{value:new W},uSunDir:{value:new W},uSunColor:{value:new tt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r,a){const h=t.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=h.texture,f.uShadowMat.value.copy(t.shadow.matrix),f.uCam.value.copy(s.position),f.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),f.uSunColor.value.copy(r),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=s.near,f.uFar.value=s.far,f.uGain.value=a,f.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,Jo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const wc=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${La}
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
}`;class xc{constructor(o,s,n){Ne(this,"rt");Ne(this,"mat");Ne(this,"frame",0);this.rt=ns(o,s),this.mat=Zo(wc,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new U0},uProjInv:{value:new U0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=t,a.tG.value=r,a.uProj.value.copy(s.projectionMatrix),a.uProjInv.value.copy(s.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Jo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const bc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class yc{constructor(o,s){Ne(this,"renderer");Ne(this,"sceneRT");Ne(this,"width",2);Ne(this,"height",2);Ne(this,"preset",Vs.balanced);Ne(this,"caps");Ne(this,"ao",null);Ne(this,"shafts",null);Ne(this,"ssr",null);Ne(this,"bloom");Ne(this,"exposure",new pc);Ne(this,"comp");Ne(this,"debugMat",Zo(bc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ne(this,"airs",[]);Ne(this,"sun",null);Ne(this,"sunColor",new tt(1,1,1));Ne(this,"shaftGain",1);Ne(this,"flare",1);Ne(this,"glareWorld",null);Ne(this,"glareAmt",0);Ne(this,"glareV",new W);Ne(this,"hazeDensity",.03);Ne(this,"hazeScale",1.1);Ne(this,"preRender",[]);Ne(this,"debug",null);Ne(this,"fixedExposure",null);Ne(this,"viewEV",0);Ne(this,"sunUV",new W);Ne(this,"sunTmp",new W);Ne(this,"camera",null);Ne(this,"shaftResV",new H0(1,1));this.settings=s;const n=new Qr({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=ei,n.outputColorSpace=ti,n.shadowMap.enabled=!0,n.shadowMap.type=oi,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const t=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=$t.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,n,t=1){let r=o*n,a=s*n;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(r*a)))*t;r=Math.max(2,Math.round(r*f)),a=Math.max(2,Math.round(a*f)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var i,l,c,u;const o=this.width,s=this.height,n=this.preset,t=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=t,(i=this.sceneRT)==null||i.dispose();const r=new si(o,s);r.type=ai,this.sceneRT=new er(o,s,{type:vn,format:l1,count:2,samples:t,minFilter:Da,magFilter:Da,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(s*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,n.gtao!=="off"){const[p,m]=a(n.gtao==="half"?.5:1);this.ao=new nc(p,m)}(c=this.shafts)==null||c.dispose();const[h,f]=a(n.rayScale);if(this.shafts=new gc(h,f,n.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,n.ssr!=="off"){const[p,m]=a(n.ssr==="half"?.5:1);this.ssr=new xc(p,m,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new cc(o,s),this.comp?this.comp.resize(o,s):this.comp=new dc(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,n){const t=this.renderer,r=this.settings();for(const u of this.preRender)u(t,o,s);this.camera=s,$t.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(t,s,a,f),i=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let c=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,h,a,f),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,h,f,i,l,c,a,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,n,r),t.setRenderTarget(null)}finishFrom(o,s,n){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,Jo(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new W(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new W(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:s.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const n=this.renderer,t=this.settings();for(const c of this.preRender)c(n,o,s);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,s);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&t.ao&&(this.ao.render(n,s,r,h),f=this.ao.rt.texture);let i=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(n,s,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;return this.ssr&&t.reflections&&(this.ssr.render(n,s,a,r,h),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,f,i,l,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const os=Math.PI/180;function Mc(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,a=(357.528+.9856003*t)%360*os,h=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*os,f=(23.439-4e-7*t)*os,i=Math.asin(Math.sin(f)*Math.sin(h)),l=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),u=((280.46061837+360.98564736629*t)%360+s)*os-l,p=o*os,m=Math.sin(p)*Math.sin(i)+Math.cos(p)*Math.cos(i)*Math.cos(u),v=Math.asin(m),x=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(p)-Math.tan(i)*Math.cos(p))+Math.PI;return{elevation:v/os,azimuth:(x/os%360+360)%360}}function zc(e){const o=e.elevation*os,s=e.azimuth*os;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function kc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*os)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(a=>Math.exp(-a*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const Sc={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},aa={el:NaN,az:NaN},As={el:NaN,az:NaN};function D1(e){const o=Sc[e],s=Mc(new Date(o.when),Oi,Yi);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(As.el)&&Number.isFinite(As.az)&&(s.elevation=As.el,s.azimuth=As.az),Number.isFinite(aa.el)&&(s.elevation=aa.el),Number.isFinite(aa.az)&&(s.azimuth=aa.az);const n=zc(s),t=new W(n[0],n[1],n[2]).normalize(),r=kc(e==="golden"?Math.min(s.elevation,$t.uSkyWarm.value>0?5.5:8.5):s.elevation),a=new tt(r[0],r[1],r[2]);return $t.uSunDir.value.copy(t),$t.uSunColor.value.copy(a),$t.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),$t.uSkyHorizon.value.setRGB(...o.horizon),$t.uSkyMid.value.setRGB(...o.mid),$t.uSkyZenith.value.setRGB(...o.zenith),$t.uSkyGlow.value.setRGB(...o.glow),$t.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:a}}const Pc=`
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
}`,Ac=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,q1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Pc}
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
}`;function C1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const n=e?q1:q1.replace("layout(location = 1) out highp vec4 gNormal;","");return new f1({vertexShader:Ac,fragmentShader:n,defines:s,uniforms:{uSunDir:$t.uSunDir,uSunColor:$t.uSunColor,uSkyHorizon:$t.uSkyHorizon,uSkyMid:$t.uSkyMid,uSkyGain:e?$t.uSkyGain:{value:1},uExpTex:$t.uExpTex,uSkyZenith:$t.uSkyZenith,uSkyGlow:$t.uSkyGlow,uSkyGround:$t.uSkyGround,uSkyWarm:$t.uSkyWarm,uDisc:{value:60}},side:ci,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ec{constructor(o){Ne(this,"dome");Ne(this,"cubeRT");Ne(this,"cubeCam");Ne(this,"capScene",new h1);Ne(this,"pmrem");Ne(this,"envRT",null);this.renderer=o;const s=new $o(1,3);this.dome=new Kt(s,C1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Kt(s,C1(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new ni(128,{type:vn,generateMipmaps:!1}),this.cubeCam=new ri(.1,10,this.cubeRT),this.pmrem=new ii(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ot{constructor(){Ne(this,"pos",[]);Ne(this,"nor",[]);Ne(this,"uv",[]);Ne(this,"idx",[]);Ne(this,"seeds",[]);Ne(this,"seed",0);Ne(this,"extra",{});Ne(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,n,t,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(n,t),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],i=r&&r[h]?r[h]:new Array(f).fill(0);for(let l=0;l<f;l++)this.extra[h].push(i[l])}return a}tri(o,s,n){this.idx.push(o,s,n)}quad(o,s,n,t,r=0,a=0,h){const f=Zn(o,s,t),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),c=this.vertex(o,f,r,a,h),u=this.vertex(s,f,r+i,a,h),p=this.vertex(n,f,r+i,a+l,h),m=this.vertex(t,f,r,a+l,h);this.tri(c,u,p),this.tri(c,p,m)}quadUV(o,s,n,t,r,a,h,f){const i=Zn(o,s,t),l=this.vertex(o,i,r[0],r[1]),c=this.vertex(s,i,a[0],a[1]),u=this.vertex(n,i,h[0],h[1]),p=this.vertex(t,i,f[0],f[1]);this.tri(l,c,u),this.tri(l,u,p)}box(o,s,n,t,r,a){this.quad([o,s,a],[t,s,a],[t,r,a],[o,r,a],o,s),this.quad([t,s,n],[o,s,n],[o,r,n],[t,r,n],-t,s),this.quad([t,s,a],[t,s,n],[t,r,n],[t,r,a],a,s),this.quad([o,s,n],[o,s,a],[o,r,a],[o,r,n],-n,s),this.quad([o,r,a],[t,r,a],[t,r,n],[o,r,n],o,-a),this.quad([o,s,n],[t,s,n],[t,s,a],[o,s,a],o,n)}obox(o,s,n,t,r,a,h,f){const i=-t,l=n,c=r/2,u=a/2,p=(y,S)=>[o+n*y+i*S,s+t*y+l*S],m=p(-c,-u),v=p(c,-u),x=p(c,u),M=p(-c,u),b=(y,S)=>this.quad([y[0],h,y[1]],[S[0],h,S[1]],[S[0],f,S[1]],[y[0],f,y[1]],0,h);b(v,m),b(x,v),b(M,x),b(m,M),this.quad([m[0],f,m[1]],[M[0],f,M[1]],[x[0],f,x[1]],[v[0],f,v[1]],0,0)}horizontal(o,s,n=!0,t,r=[]){const a=[...o];for(const u of r)a.push(...u);const h=o.map(u=>new H0(u[0],u[1])),f=r.map(u=>u.map(p=>new H0(p[0],p[1]))),i=gn.triangulateShape(h,f),l=n?[0,1,0]:[0,-1,0],c=this.vertexCount;for(const u of a){const p=t?t(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],s,u[1]],l,p[0],p[1])}for(const u of i){const p=a[u[0]],m=a[u[1]],v=a[u[2]];(m[0]-p[0])*(v[1]-p[1])-(m[1]-p[1])*(v[0]-p[0])<0===n?this.tri(c+u[0],c+u[1],c+u[2]):this.tri(c+u[0],c+u[2],c+u[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+s)}build(){const o=new qo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new G0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new tr(this.idx,1):new or(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Zn(e,o,s){const n=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],a=s[0]-e[0],h=s[1]-e[1],f=s[2]-e[2];let i=t*f-r*h,l=r*a-n*f,c=n*h-t*a;const u=Math.hypot(i,l,c)||1;return i/=u,l/=u,c/=u,[i,l,c]}const Tc=`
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
`,Ic=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Gc=`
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
    vec2 footPos = vec2(${so.foot.join(",")});
    vec2 climb = normalize(vec2(${so.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Is.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Is.axis.along.join(",")}));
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
      float wall = vertical*(.28+.72*smoothstep(.015,.55,vPWorld.y));
      vec2 offDeck = abs(vPWorld.xz-vec2(-176.65,20.1))-vec2(8.35,9.50);
      float house = smoothstep(.01,1.,max(offDeck.x,offDeck.y));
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
    iblIrradiance += laneSky*courtMask*cosine*skyArea*strength;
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
`;function o0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new li({...o,clearcoat:1}):new hi(o);return s.shadowSide=Bo,s.onBeforeCompile=n=>{if(n.uniforms.uTime=$t.uTime,n.uniforms.uWind=$t.uWind,n.uniforms.uSunDir=$t.uSunDir,n.uniforms.uSunColor=$t.uSunColor,n.uniforms.uBounce=$t.uBounce,n.uniforms.uProbeOn=$t.uProbeOn,n.uniforms.uProbeA=$t.uProbeA,n.uniforms.uProbeB=$t.uProbeB,n.uniforms.uProbeC=$t.uProbeC,n.uniforms.uProbeD=$t.uProbeD,n.uniforms.uProbeOrigin=$t.uProbeOrigin,n.uniforms.uProbeSize=$t.uProbeSize,n.uniforms.uPcss=$t.uPcss,n.uniforms.uFlash=$t.uFlash,n.uniforms.uCoverA=$t.uCoverA,n.uniforms.uCoverB=$t.uCoverB,n.uniforms.uGroundBounce=$t.uGroundBounce,n.uniforms.uSkyWarm=$t.uSkyWarm,e.uniforms)for(const i of Object.keys(e.uniforms))n.uniforms[i]=e.uniforms[i];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Ic}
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
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${e.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let t=n.fragmentShader;t=t.replace("#include <common>",`#include <common>
${Tc}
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
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm",a=e.key==="bark"?"ELENA_BARK":e.key==="brass"||e.key==="ironBlack"||e.key==="glass"?"ELENA_FITTING":e.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Gc;t=t.replace("#include <lights_fragment_maps>",a?`#define ${a}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=t},s.customProgramCacheKey=()=>e.key,s}function Te(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function hs(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function d(e,o,s){return o+(s-o)*e()}function qt(e,o,s){const[n,t]=bo(e,o);return new W(n,s,t)}const ho=e=>[e.x,e.y,e.z];function D0(e,o,s,n,t=n,r=6){const a=s.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new W(1,0,0):new W(0,1,0)).normalize(),f=a.clone().cross(h),i=l=>h.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(f,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const c=i(l),u=i(l+1);if(r>=6&&n>=.01)for(const[p,m,v]of[[o,n,-1],[s,t,1]]){const x=ho(a.clone().multiplyScalar(v)),M=e.vertex(ho(p),x,0,0),b=y=>e.vertex(ho(p.clone().addScaledVector(y,m)),x,y.dot(h)*m,y.dot(f)*m);e.tri(M,b(v>0?c:u),b(v>0?u:c))}e.quad(ho(o.clone().addScaledVector(c,n)),ho(o.clone().addScaledVector(u,n)),ho(s.clone().addScaledVector(u,t)),ho(s.clone().addScaledVector(c,t)))}}const gs=(e,o,s)=>new W(o*Math.cos(e),s,o*Math.sin(e));function g1(e,o,s,n){function t(f,i,l){s(f,i,.005,.0015,3);const c=e()*.5;for(let u=0;u<11;u++){const p=u*2.4+i.x*.9,m=u%2===0||o>=.75,v=.06+e()*.085,x=.023+e()*.025,M=.035+e()*.086,b=.045+e()*.075,y=c+.18*e();m&&n(f.clone().lerp(i,u/10),p,v,x,M,b,y)}if(l&&e()<.34)for(let u=0;u<6;u++)n(i,u*1.047,.044,.03,.055+e()*.029,.025,l)}function r(f,i,l,c,u=0){for(let p=0;p<8;p++){const m=p*2.4+i,v=f.clone().add(gs(m,c*.58,l*(.34+e()*.31)));s(f,v,.017,.006,5);for(let x=0;x<5;x++){const M=m+x*.91-1.82,b=v.clone().add(gs(M,c*(.34+e()*.45),l*(.08+e()*.35)));t(v,b,u)}}}function a(f,i,l,c){s(f,i,.026,.017),s(i,l,.018,.009);for(let u=0;u<8;u++){const p=l.clone().lerp(i,e()**2),m=p.clone().add(gs(2.4*u,.19+e()*.24,e()*.45-.12));s(p,m,.009,.004,4);for(let v=0;v<4;v++)t(m,m.clone().add(gs(v*1.57,.12+e()*.15,e()*.43-.22)),c)}}function h(f,i,l){s(f,i,.133,.085,9);for(const c of l)s(i,c,.078,.051,9);for(let c=0;c<13;c++){const u=l[c%l.length],p=u.clone().add(gs(c*2.4,.23+e()*.23,.04+e()*.2)),m=p.clone().add(gs(c*2.4+.38,.39+e()*.64,.11+e()*.84));s(u,p,.042,.03),s(p,m,.03,.013);for(let v=0;v<12;v++){const x=m.clone().add(gs(v*2.4,.52,e()*.83-.31));s(m,x,.014,.004,4);for(let M=0;M<6;M++)t(x,x.clone().add(gs(M,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:h}}const j1=new W(0,1,0),Ha=(e,o,s)=>new W(o*Math.cos(e),s,o*Math.sin(e));function _c(e,o){const s=new Co;s.name="W1-planting";let n=Te(3090);const t=new Ot,r=new Ot,a=new Ot;function h(x,M,b,y,S,k,T,P=2){const z=Ha(M+Math.PI/2,1,0),D=Ha(M,b,S);t.seed=T;const H=z.clone().multiplyScalar(8e-4);let ee=[x.clone().sub(H),x,x.clone().add(H)];for(let re=1;re<=P;re++){const Y=re/P,Q=x.clone().addScaledVector(D,Y).addScaledVector(j1,-k*Y*Y),he=y*(.035+.965*Math.sin(Y*Math.PI)**.64),me=Q.clone().addScaledVector(j1,-.24*he),we=[me.clone().addScaledVector(z,-he),Q,me.clone().addScaledVector(z,he)];for(let N=0;N<2;N++)t.quadUV(ho(ee[N]),ho(we[N]),ho(we[N+1]),ho(ee[N+1]),[N/2,(re-1)/P],[N/2,Y],[(N+1)/2,Y],[(N+1)/2,(re-1)/P]);ee=we}}const{climber:f,shrub:i,tree:l}=g1(()=>n(),o,(x,M,b,y,S)=>{if(D0(r,x,M,Math.max(b,.007),Math.max(y,.0035),S),S===5&&x.y<.69)for(let k=1;k<=6;k++)h(x.clone().lerp(M,k/7),k*2.4+M.z,.118,.052,.095,.064,.29)},(x,M,b,y,S,k,T)=>{const P=T>.7?.93:x.y>1.55?1.57:1.17;h(x,M,b*P,y*P,S,k*P,T)});for(let x=11.82;x<25.6;x+=.245+n()*.1)i(qt(x,-1.31,.678),x,.59+.19*n(),.22);n=Te(4094428816);for(const[x,M,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=qt(x,-1.76,.67);for(let S=-2;S<=2;S++){const k=y.clone().lerp(qt(x+S*.38,-1.68,.69+M),.62),T=qt(x+S*.43,-1.73+n()*.14,.67+M+n()*.37);f(y,k,T,b)}}n=Te(3092);for(let x=-3;x<=3;x++)f(qt(28.25,-1.76,.68),qt(28.25+x*.18,-1.8,1.46),qt(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=Te(3685289768);for(const x of[19.13,23.93,24.33]){const M=qt(x,-1.4,1.43+n()*.35);D0(r,qt(x+.09,-1.39,.67),M,.038,.023);for(let b=0;b<23;b++)h(M,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Te(687629809);const c=qt(7.5,-2.03,2.36);D0(a,qt(7.26,-1.85,1.37),c,.165,.121,9);for(let x=0;x<17;x++){const M=x*2.4,b=c.clone().add(Ha(M,.48,.71-x*.056));D0(r,c,b,.026,.015);for(let y=-8;y<=8;y++)h(b,M+y*.123,.69-.003*y*y,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=Te(2770714907);for(let x=6.57;x<8.82;x+=.31)i(qt(x,-1.3,1.38),x,.19,.24,.81);n=Te(724199201);const u=qt(11.84,-1.65,1.31);D0(a,qt(11.82,-1.54,.684),u,.14,.109,9);for(let x=0;x<19;x++){const M=x*2.4,b=.63+.15*n(),y=.95-.032*x;let S=u;for(let k=1;k<=20;k++){const T=k/20,P=u.clone().add(Ha(M,b*T,y*T-.38*T*T));if(D0(r,S,P,.009,.007,3),k>=3)for(const z of[-1,1])h(P,M+z*1.12,.176*Math.sin(T*2.99),.011,.088,.045,.24);S=P}}n=Te(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(qt(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=Te(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])i(qt(x,-1.43,.68),x,1.39+n()*.38,.29);n=Te(1925033327);const p=qt(13.43,2.26,2.57);l(qt(13.75,2.33,0),p,[qt(13.04,2.37,3.15),qt(13.79,2.13,2.96),qt(13.39,1.76,3.34)]);const m=o0({key:"W1-garden",translucency:!0,surface:`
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
}`});m.side=Bo;const v=new Kt(t.build(),m);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[x,M,b]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const y=new Kt(M.build(),b);y.name=x,y.castShadow=y.receiveShadow=!0,s.add(y)}return s.userData.dispose=()=>{s.removeFromParent();for(const x of s.children)x instanceof Kt&&x.geometry.dispose();m.dispose()},s}const cn=b0(bo(0,0),[22.77,45.73]),Bs=(e,o=0)=>J(cn,e,-o);function ys(e,o){const[s,n]=ut(cn,e,o);return[s,-n]}const Ms=e=>.85-.04*Wa((e-2)/42,0,1),ms=[1.35,2.8],fa=ms[0]-.38,ln=e=>{const o=Wa((1.56-e)/.56,0,1);return ms[0]-(ms[0]-fa)*o*o},dr=(e,o)=>P0(e)-.39*Wa((o-1)/4.3,0,1);function Dc(e,o){const[s,n]=ys(e,o);if(!(s<-2||s>53||n<-2.4||n>10.5)){if(s>44){const[t,r]=Mn(e,o);if(t>=ln(r)&&t<=ms[1]&&r>=1&&r<=5.3)return dr(t,r);if(t<=0&&Math.abs(r)<=1)return Ms(s)}if(n<=1.85||Qo(e,o)[0]<=2&&s<2)return Ms(s)}}function qc(e,o){const[s,n]=ys(e,o);if(s<-1.45||s>53||n<-1.83||n>10.5)return!1;if(s<47.75&&n<1.72)return!0;if(s<2){const[a,h]=Qo(e,o);return a<2.35&&Math.abs(h)<.77}if(s<44)return!1;const[t,r]=Mn(e,o);return t<=.05&&Math.abs(r)<.76||t>ln(r)+.2&&t<ms[1]-.2&&r>.65&&r<5.05}const ls=.5,qs=Ko.steps.end+.65;function Cc(e,o){const s=[],n=([Q,he],me)=>[Q,me,he],t=(Q,he,me)=>n(J(e,Q,he),me),r=(Q,he,me)=>n(J(o,Q,he),me),a=Ko.steps.width/2,h=Ko.steps.risers[0],f=Ko.steps.end,i=ta.planter.ring,l=n(i[5],0),c=n(i[4],0),u=n(i[3],0),p=t(h,-a,0),m=t(f,-a,ls),v=t(qs,-a,ls),x=t(qs,a,ls),M=r(d0.end,d0.across[1],ls),b=r(d0.end,1.05,ls),y=[-139.4,ls,99.8],S=[-141.1,0,99.8],k=t(qs+1.6,-a,0),T=(Q,he,me,we)=>s.push([Q,he,me],[Q,me,we]);T(p,m,y,l),s.push([l,y,c],[c,y,u]),s.push([u,y,b]),T(m,v,S,y),s.push([v,k,S],[S,b,y]);const P=n(ss(J0,-1),P0(J0)),z=34.18,D=n(ss(z,-1),P0(z)),H=n(ss(z,-1.45),0);s.push([S,P,b],[S,H,P],[P,H,D]),T(u,b,M,r(.62,d0.across[1],0));const ee=t(f,a,ls),re=t(qs,1.6,0);T(m,ee,x,v),T(v,x,t(qs+1.6,a,0),k),T(ee,x,re,t(h,a,0)),s.push([x,re,t(qs+1.6,a,0)]);const Y=s.map(([Q,he,me])=>{const we=he[0]-Q[0],N=he[2]-Q[2],ce=me[0]-Q[0],pe=me[2]-Q[2],je=we*pe-N*ce,Ye=he[1]-Q[1],_t=me[1]-Q[1],Ke=(N*_t-Ye*pe)/je,Jt=(Ye*ce-we*_t)/je,y0=Math.hypot(Ke,1,Jt),g0=[Ke/y0,1/y0,Jt/y0];return{a:Q,b:he,c:me,dx:we,dz:N,ex:ce,ez:pe,det:je,normal:g0}});return{height(Q,he){if(!(Q<-146||Q>-135||he<87||he>102))for(const{a:me,b:we,c:N,dx:ce,dz:pe,ex:je,ez:Ye,det:_t}of Y){const Ke=((Q-me[0])*Ye-(he-me[2])*je)/_t,Jt=((he-me[2])*ce-(Q-me[0])*pe)/_t;if(Ke>=-1e-8&&Jt>=-1e-8&&Ke+Jt<=1+1e-8)return(1-Ke-Jt)*me[1]+Ke*we[1]+Jt*N[1]}},draw(Q){for(const{a:he,b:me,c:we,det:N,normal:ce}of Y){const pe=je=>Q.vertex(je,ce,je[0],je[2]);Q.tri(pe(he),pe(N<0?me:we),pe(N<0?we:me))}}}}const _n=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],jc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Wc=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Lc=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],ur=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Rc=jc;function W1(e){const[o,s,n,t]=Pi(e);return(r,a,h=0)=>{if(r<o-h||r>n+h||a<s-h||a>t+h)return!1;if(us(r,a,e))return!0;if(h>0){for(let f=0,i=e.length-1;f<e.length;i=f++)if(rr(r,a,...e[i],...e[f])<h)return!0}return!1}}function pr(e){const o=e.water,s=gn.area(o.map(([t,r])=>new H0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],a)=>{const[h,f]=o[(a+1)%o.length],[i,l]=o[(a+2)%o.length];return h===t&&f===r||i===t&&l===r}))throw Error("Invalid water outline: "+e.id);const n=s<0?[...o].reverse():o;return{...e,water:n,wet:W1(n),apron:W1(e.deck)}}const zn=pr({id:"north",centre:[-176.66,20.09],water:Rc,deck:Wc,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),kn=pr({id:"middle",centre:[-128.57,91.95],water:Lc,deck:ur,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Fc=zn.wet,Nc=kn.wet;function hn(e,o){return zn.apron(e,o)||kn.apron(e,o)}function mr(e){function o(n,t){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=t,e.fill()}function s(n,t){e.strokeStyle=t,e.lineWidth=n,e.stroke()}return{draw:o,edge:s}}function Vc(e,{deck:o,water:s}){e.save();const{draw:n,edge:t}=mr(e);n(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),n(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Dn;const vr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function gr(){if(Dn)return Dn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:n,edge:t}=mr(o);for(const[a,h,f,i]of[[0,-189,8,zn],[1024,-141,80,kn]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,a-h*s,-f*s),o.lineJoin="round",!a){const l=y1.surfaces.find(c=>c.id==="north-pool-lawn");n(l.outline,"#004000");for(const c of y1.surfaces)if(c.finish==="crazy-paving"){c.outline&&n(c.outline,"#400000");for(const u of c.lines??[]){o.beginPath();for(const[p,m]of u)o.lineTo(p,m);t(c.width,"#400000")}}}Vc(o,i),o.restore()}const r=new wn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Da,Dn=r,r}const[qn,L1]=no.gateway.points,ka=b0(no.lane.from,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),Ta=b0(qn,[L1[0]-qn[0],L1[1]-qn[1]]),wr=-ut(Ta,ka.ox,ka.oz)[1]/(Ta.cx*ka.ax+Ta.cz*ka.az),Ht=b0(J(ka,wr,0),[Ta.cx,Ta.cz]),mt=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),i0=.6,mo=so.end,wo=so.risers,{foot:Cn,toward:R1}=Ko.steps,Ra=b0(Cn,[R1[0]-Cn[0],R1[1]-Cn[1]]),to=b0(Is.axis.origin,Is.axis.along),w1={id:"elena-south",name:"Calle Elena (south)",pts:[Is.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Do=b0(d0.foot,[d0.toward[0]-d0.foot[0],d0.toward[1]-d0.foot[1]]),xr=Cc(Ra,Do),x1=15.8,la=[-154.45,99.4],fn=J(Do,x1,0),R0=b0(la,[fn[0]-la[0],fn[1]-la[1]]),Ao=Math.hypot(fn[0]-la[0],fn[1]-la[1]),br={id:"eva-west",name:"Calle Eva",pts:[w1.pts[3],d0.foot,J(Do,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},yr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],la],hw:.85,front:2.3,walk:[0,99],kind:2},No=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[no.lane.from,no.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},w1,yr,br],Le=b0(B0.frame.origin,B0.frame.along),So=B0.frame.length,Ze=B0.frame.halfWidth,Oe=B0.level.rise,as=Oe+2.65,Ro=.087,ha=.94,Os=.94,da=B0.doors.map(e=>{const o=Math.max(e.along,B0.level.rampLength+Os+.26+e.width/2),s=e.width/2+.26+Os/2;return{...e,along:o,bays:[o-s,o+s]}});function Jn(e,o,s=0){return Math.abs(o)<=Ze+ha-s&&da.some(n=>n.side*o>0&&n.bays.some(t=>Math.abs(t-e)<Os/2-s))}const Oa=xa.points.map(([e,o])=>ut(Le,e,o)),C0={a0:So,a1:(Oa[0][0]+Oa[1][0])/2,hw:Math.abs(Oa[0][1]-Oa[1][1])/2},Bc={a0:-1.6},ao={a0:C0.a1,a1:C0.a1+5,hw:1.7,path:.95},K0=b0([-170.75,68.45],[.3,.954]),Lo=1.15,go=7.4,k0=1.45,Uo=i0+2.85,Qn=[-176.66,20.09],e1=[-128.57,91.95],$c=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:Le,a0:Bc.a0,a1:.02,c0:-Ze,c1:Ze,kind:1,y:0},{id:"walkway",f:Le,a0:0,a1:So,c0:-Ze,c1:Ze,kind:2,y:Oe},{id:"walk-court",f:Le,a0:C0.a0,a1:C0.a1,c0:-C0.hw,c1:C0.hw,kind:2,y:Oe},{id:"miguel",f:K0,a0:0,a1:go,c0:-k0,c1:k0,kind:2,y:i0},{id:"junction",f:b0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Le,a0:ao.a0,a1:ao.a1-.5,c0:-.95,c1:ao.path,kind:1,y:Oe},{id:"miguel-return",f:R0,a0:-.25,a1:Ao,c0:-1.27,c1:1.27,kind:2,y:i0}];function Uc(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:n,risers:t}=B0.level;return o>s[0]?Math.min(1,e/n)*Oe:Oe*t.filter(r=>e>=r).length/t.length}function Hc(e,o){return e<0?0:e>=d0.end?.5+(i0-.5)*Math.min(1,(e-d0.end)/(x1-d0.end)):o>=d0.across[0]&&o<=d0.across[1]?.5*d0.risers.filter(s=>e>=s).length/d0.risers.length:.5*e/d0.end}function Mr(e,o){const s=Ci(e,o);if(s!==void 0)return s;const n=Gi(e,o);if(n!==void 0)return n;const t=Fi(e,o);if(t!==void 0)return t;const r=Dc(e,o);if(r!==void 0)return r;const[a,h]=ut(Le,e,o);if(a>=0&&a<=So&&Math.abs(h)<=Ze)return Uc(a,h);if(Jn(a,h))return Oe+Ro;if(a>So&&a<=C0.a1&&Math.abs(h)<=C0.hw||a>C0.a1&&a<=ao.a1+.3&&Math.abs(h)<=ao.hw+.3)return Oe;const[f,i]=ut(Ra,e,o);if(f>=0&&f<=Ko.steps.end&&Math.abs(i)<=Ko.steps.width/2)return ls*Ko.steps.risers.filter(y=>f>=y).length/Ko.steps.count;const l=xr.height(e,o);if(l!==void 0)return l;const[c,u]=ut(mt,e,o);if(c>0&&Math.abs(u)<2.2)return c>=mo?i0:u>=so.across[0]?i0*wo.filter(y=>c>=y).length/wo.length:i0*c/mo;const[p,m]=ut(Do,e,o);if(p>=0&&p<x1+1.1&&Math.abs(m)<1.1)return Hc(p,m);const[v,x]=ut(R0,e,o);if(v>-.5&&v<=Ao&&Math.abs(x)<1.4)return i0;const[M,b]=ut(K0,e,o);return M>-1&&M<go+1&&Math.abs(b)<2||Ts(yr,e,o).d<2?i0:0}function Ts(e,o,s){let n={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],h=e.pts[r+1],f=h[0]-a[0],i=h[1]-a[1],l=Math.hypot(f,i);let c=((o-a[0])*f+(s-a[1])*i)/(l*l);c=Math.max(0,Math.min(1,c));const u=a[0]+f*c,p=a[1]+i*c,m=Math.hypot(o-u,s-p);m<n.d&&(n={d:m,s:t+c*l,side:Math.sign(f*(s-a[1])-i*(o-a[0]))}),t+=l}return n}function zo(e,o,s,n=0){const[t,r]=ut(e.f,o,s);return t>=e.a0-n&&t<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function f0(e,o,s,n,t){return[J(e,o,n),J(e,s,n),J(e,s,t),J(e,o,t)]}function Oc(e,o){const s=[];for(let n=0;n+1<e.pts.length;n++){const t=e.pts[n],r=e.pts[n+1],a=r[0]-t[0],h=r[1]-t[1],f=Math.hypot(a,h),i=a/f,l=h/f,c=-l*o,u=i*o,p=.02;if(s.push([[t[0]-i*p+c,t[1]-l*p+u],[r[0]+i*p+c,r[1]+l*p+u],[r[0]+i*p-c,r[1]+l*p-u],[t[0]-i*p-c,t[1]-l*p-u]]),n>0){const m=[];for(let v=0;v<16;v++){const x=v/16*Math.PI*2;m.push([t[0]+Math.cos(x)*o,t[1]+Math.sin(x)*o])}s.push(m)}}return s}function Vo(e,o,s,n){const t=o.map(([r,a,h])=>[r,n??a-s,h]);if(t.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(t[r],t[a],o[a],o[r])}}function dn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let c=1;c<=s;c++){const u=o[c-1],p=o[c];for(let m=0;m<4;m++){const v=(m+1)%4;e.quad(u[m],u[v],p[v],p[m])}}const[n,t,r,a]=o[0];e.quad(a,r,t,n);const[h,f,i,l]=o[s];e.quad(h,f,i,l)}function F1(e,o){dn(e,o.map(({left:s,right:n,base:t,top:r})=>{if(!(r>t)||s[0]===n[0]&&s[1]===n[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[n[0],r,n[1]],[n[0],t,n[1]]]}))}function t1(e,o,s,n,t,r=[]){if(!(n>s))throw Error("Wall needs positive thickness");const a=[t,...r].map((c,u)=>{const p=c[0],m=c.at(-1);m&&p[0]===m[0]&&p[1]===m[1]&&(c=c.slice(0,-1));const v=an(c);if(!v)throw Error("Empty wall contour");return v>0==(u===0)?c:[...c].reverse()}),h=([c,u],p)=>{const[m,v]=J(o,c,p);return[m,u,v]},f=a.map(c=>c.map(([u,p])=>new H0(u,p))),i=gn.triangulateShape(f[0],f.slice(1)),l=a.flat();for(const c of[-1,1]){const u=e.vertexCount,p=[o.cx*c,0,o.cz*c];for(const m of l)e.vertex(h(m,c<0?s:n),p,...m);for(const[m,v,x]of i)c>0?e.tri(u+m,u+v,u+x):e.tri(u+m,u+x,u+v)}for(const c of a)c.forEach((u,p)=>{const m=c[(p+1)%c.length];e.quad(h(u,s),h(m,s),h(m,n),h(u,n))})}const Yc=()=>o0({key:"eva-mat",surface:`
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
}`}),Xc=()=>o0({key:"eva-cover",surface:`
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
}`});function zr(e,o,s){const n=Te(2708),t=e(o0({key:"eva-leaf",params:{side:Bo},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new W(0,1,0),h=z=>z.toArray();function f(z,D,H,ee=H*.65){ee=Math.max(ee,.0035);const re=D.clone().sub(z).normalize(),Y=re.clone().cross(Math.abs(re.y)>.96?new W(1,0,0):a).normalize(),Q=re.clone().cross(Y),he=H>.036?8:3;let me=z.clone().addScaledVector(Y,H),we=D.clone().addScaledVector(Y,ee);for(let N=1;N<=he;N++){const ce=Math.PI*2*N/he,pe=Y.clone().multiplyScalar(Math.cos(ce)).addScaledVector(Q,Math.sin(ce)),je=z.clone().addScaledVector(pe,H),Ye=D.clone().addScaledVector(pe,ee);r.quad(h(me),h(je),h(Ye),h(we)),H>.024&&(r.quad(h(z),h(je),h(je),h(me)),r.quad(h(D),h(we),h(we),h(Ye))),me=je,we=Ye}}function i(z,D,H,ee,re,Y=0,Q=n,he=1){if(H<.001)return;const me=Math.cos(D),we=Math.sin(D),N=z.clone().add(new W(me*H,ee,we*H*he)),ce=z.clone().lerp(N,.49);ce.y+=H*.21,t.seed=Y+Q();for(const pe of[-1,1]){const je=ce.clone().add(new W(we*re*pe,-re*.38,-me*re*pe*he)),Ye=z.clone().lerp(N,.81).add(new W(we*re*pe*.66,H*.08,-me*re*pe*he*.66));t.quadUV(h(z),h(je),h(Ye),h(N),[.5,0],[.5+pe*.5,.48],[.5+pe*.33,.81],[.5,1])}}function l(z,D,H,ee=0,re=1){const Y=n()*6;for(let Q=0;Q<H;Q++){const he=D*(.51+.6*n());i(z,Y+Q*2.4,he,he*(n()*1.9-.96),he*(ee?.43:.24),ee,n,re)}}function c(z,D,H,ee,re=0){const Y=r.idx.length,Q=t.idx.length;for(let he=0;he<ee*(.55+s*.45);he++){const me=he*2.4,we=H*Math.sqrt(n()),N=z.clone().add(new W(Math.cos(me)*we,D*(.5+n()*.51),Math.sin(me)*we));f(z,N,.009,.003);for(let ce=1;ce<=3;ce++)l(z.clone().lerp(N,ce/3),.089+H*.13,6);re&&n()<.23&&l(N,.048,7,re)}z.x>fa-H-.12&&z.x<ms[1]+H+.12&&z.z>1&&(r.idx.length=Y,t.idx.length=Q)}for(const[z,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let H=z;H<D;H+=.14)c(new W(H,P0(H)+.05,1.31),.35+n()*.059,.137,9);for(let H=z+.51;H<D;H+=1.26+n()*.75)c(new W(H,P0(H)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[z,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let H=z;H<D;H+=.26)c(new W(H,z>32?.66:P0(z)+.26,z>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function u(z,D,H,ee,re){const Y=z.clone().add(new W(Math.cos(D)*H,H*(.31+n()),Math.sin(D)*H));if(z.x<22?(ee===3&&(Y.y+=.76*H),Y.z=Math.max(-1.24,Math.min(Y.y<2.98?-.99:.72,Y.z))):Y.z=Math.max(-3.19,Math.min(-2.28,Y.z)),re>.035){const Q=z.clone().lerp(Y,.43);Q.y-=.09*H,Q.x+=.11*H*Math.sin(D),f(z,Q,re,re*.83),f(Q,Y,re*.83,re*.64)}else f(z,Y,re,re*.64);if(ee)for(let Q=0;Q<3;Q++)u(Y,D+Q*2.1+n(),H*.66,ee-1,re*.56);else{const Q=z.x<22?.315:.263;for(let he=0;he<4;he++)l(z.clone().lerp(Y,.25*(he+1)),Q,9)}}const p=new W(31.47,.82,-3.05),m=e(o.pot);for(let z=0;z<20;z++){const D=(H,ee,re)=>[p.x+Math.cos(H*Math.PI/10)*ee,re,p.z+Math.sin(H*Math.PI/10)*ee];m.quad(D(z,.18,.82),D(z,.265,1.24),D(z+1,.265,1.24),D(z+1,.18,.82)),m.quad(D(z,.27,1.19),D(z,.27,1.26),D(z+1,.27,1.26),D(z+1,.27,1.19)),e(o.soil).quad(D(z,0,1.24),D(z+1,.27,1.24),D(z+1,.27,1.24),D(z,.27,1.24))}const v=new W(31.31,2.14,-2.91);f(p,v,.042);for(let z=0;z<8;z++)u(v,z*2.4,.23+.03*z,1,.018);c(new W(31.47,1.21,-3.05),.32,.21,14);const x=new W(17.34,.87,-1.31),M=new W(17.04,2.73,-1.03),b=new W(17.37,1.63,-1.26),y=[[x,.135],[x.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(M,.22),.099],[M,.078]];for(let z=0;z<12;z++){let D=function(H,ee){const[re,Y]=y[H],Q=ee*Math.PI/6;return h(re.clone().add(new W(Math.cos(Q)*Y,0,Math.sin(Q)*Y)))};for(let H=1;H<y.length;H++)r.quad(D(H-1,z),D(H,z),D(H,z+1),D(H-1,z+1));r.quad(h(M),D(4,z+1),D(4,z+1),D(4,z))}for(const z of[-1,1]){const D=b.clone().lerp(M,z<0?.39:.68),H=D.clone().add(new W(z*.24,.32,.055)),ee=H.clone().add(new W(z*.46,.43,.19));f(D,H,.069,.054),f(H,ee,.057,.039),u(ee,z<0?2.7:.31,.58,2,.039)}for(let z=0;z<12;z++)u(M,z*2.4,.32+n()*.2,2,.028);for(let z=0;z<6;z++)u(M,z*1.04,.73+n()*.36,3,.081);for(let z=0;z<5;z++){const D=new W(8.97+n()*.77,.83,-2.98+n()*.5),H=D.clone().add(new W(n()*.48-.24,1.1+n(),n()*.54-.27));f(D,H,.094,.063);for(let ee=0;ee<9;ee++){const re=.5+z*.82+ee*Math.PI+.24*n(),Y=H.clone().add(new W(Math.cos(re)*n()*.83,.32+n()*.76,Math.sin(re)*n()*.87));f(H,Y,.03,.015);const Q=.29+n()*.73,he=.53+n()*.91,me=.213+n()*.14;t.seed=.18+n()*.77;const we=Math.cos(re),N=Math.sin(re);for(const ce of[-1,1]){let pe=Y,je=Y.clone().add(new W(N*.005*ce,0,-we*.005*ce));for(let Ye=1;Ye<=9;Ye++){const _t=Ye/9,Ke=me*Math.pow(Math.sin(Math.PI*_t),.56),Jt=.24*Math.sin(_t*Math.PI),y0=Y.clone().add(new W(we*Q*_t,he*_t+Jt,N*Q*_t)),g0=y0.clone().add(new W(N*Ke*ce,-Ke*(.35+.27*Math.sin(_t*11+z)),-we*Ke*ce)),M0=(Ye-1)/9;if(Ye===1||Ye===9||(ee+3*z+Ye*2+ce)%13!==0)t.quadUV(h(pe),h(y0),h(g0),h(je),[.5,M0],[.5,_t],[.5+.5*ce,_t],[.5+.5*ce,M0]);else{const q0=je.clone().lerp(g0,.8);t.quadUV(h(pe),h(y0),h(q0),h(je),[.5,M0],[.5,_t],[.5+.5*ce,_t],[.5+.5*ce,M0])}pe=y0,je=g0}}}}const S=Te(2706);function k(z){let D=z;const H=3+Math.floor(S()*5);for(let ee=0;ee<H;ee++){const re=D.clone().add(new W(S()*.13-.065,-.108,-.027));f(D,re,.008,.006);for(let Y=0;Y<6;Y++){const Q=.086+S()*.105;i(re,Y*2.4+ee,Q,Q*(S()-.72),Q*.32,0,S)}D=re}}function T(z,D,H,ee,re=1){const Y=(he,me,we,N=0)=>l(he,me,we,N,re),Q=z.clone().lerp(D,.68);z.x>33&&Q.set(34.25,2.98,-2.12),Q.x-=.16,f(z,Q,.032),f(Q,D,.024);for(let he=0;he<6;he++){const me=.28+.12*he,we=z.clone().lerp(Q,me),N=he%2?1:-1,ce=we.clone().add(new W((.09+n()*.21)*N,.21+n()*.19,(z.z>0?-.06:.06)*re));for(let pe=1;pe<=3;pe++){const je=we.clone().lerp(ce,pe/4),Ye=je.clone().add(new W(N*(.06+.17*n()),n()*.29-.095,(z.z>0?-1:1)*.085*re));f(je,Ye,.005,.002),Y(Ye,.165,6),ee&&he>2&&n()<.42&&Y(Ye,.065,6,ee)}f(we,ce,.009),Y(ce,.177,9),Y(we,.126,6)}for(const he of[-1,1]){let me=D;for(let we=1;we<=12;we++){const N=D.clone().addScaledVector(H,we*he/12);N.y+=.13*Math.sin(we*.75)+.16*Math.sin(we*.49+z.x)-.095*n(),f(me,N,.014),N.z>3&&N.x>7.45&&N.x<14.2&&we%2===0&&k(N);for(let ce=0;ce<6;ce++){const pe=N.clone().add(new W(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*re));f(N,pe,.004),Y(pe,.194,8),Y(N.clone().lerp(pe,.49),.154,5),ee&&n()<.71&&Y(pe,.099,9,ee)}me=N}}}for(const[z,D,H]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])T(new W(z,P0(z),D),new W(z,P0(z)+2.06,D-.04),new W(z===16.63?1.34:z===22?1.02:1.81,0,0),H);T(new W(27.6,.94,.94),new W(27.6,2.78,.935),new W(.78,0,0),1,.165),T(new W(28.87,.86,-1.22),new W(28.68,3.68,-1.19),new W(1.49,0,0),1),T(new W(33.73,.66,-2.05),new W(34.33,3.38,-.89),new W(0,0,1.32),1),T(new W(11.27,.77,-5.43),new W(11.24,2.67,-4.58),new W(0,0,1.68),1),T(new W(24.05,.63,1.69),new W(24.09,2.74,2.16),new W(0,0,.94),1);for(let z=32.2;z<34.1;z+=.13){const D=new W(z,.68,-2.03);for(let H=0;H<13;H++)i(D,H*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let z=16.58;z<20.63;z+=.3){const D=new W(z,P0(16.3)+.295,-1.13);for(let H=0;H<9;H++)i(D,H*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const z of[18.52,20.86]){const D=new W(z,.65,4.1);f(D,D.clone().addScaledVector(a,2.54),.048);for(let H=0;H<10;H++)c(D.clone().addScaledVector(a,.236*H),.36,H>7?.12:.23,13)}const P=new W(17.86,3.17,3.82);f(new W(18,.65,3.82),P,.103,.082);for(let z=0;z<14;z++){const D=z*2.4,H=Math.cos(D),ee=Math.sin(D);let re=P;for(let Y=1;Y<=17;Y++){const Q=Y/17,he=P.clone().add(new W(H*Q*1.43,2.37*Q-(1.1+z*.128)*Q*Q,ee*Q*1.43));f(re,he,.013*(1-Q*.8));for(const me of[-1,1])i(he,D+me*1.24,.38*Math.sin(Math.PI*Q)+.04,-.215*Q,.032);re=he}}for(const z of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])c(new W(z,P0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const z of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)c(new W(z,P0(z)+.05,1.47+D*.125),.25+n()*.13,.092,7)}const Kc=`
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
`,[Zc,Ya]=ia,Jc=`
  vec2 offsetMP=wp.xz-vec2(${Ie(bs.ox)},${Ie(bs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ie(bs.ax)},${Ie(bs.az)})),
               dot(offsetMP,vec2(${Ie(bs.cx)},${Ie(bs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ie(na.paving.along[0])} && mp.x<${Ie(ia[0].a)} &&
       mp.y>=${Ie(na.paving.across[0])} && mp.y<=${Ie(na.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ia.map(({a:e,b:o,l:s,r:n,t,s:r})=>`
    if(mp.x>=${Ie(e)} && mp.x<${Ie(o)}) bounds=mix(vec2(${Ie(s)},${Ie(t)}),vec2(${Ie(n)},${Ie(r)}),(mp.x-${Ie(e)})/${Ie(o-e)});`).join("")}
    bool apron=mp.x>=${Ie(In.along[0])} && mp.x<${Ie(In.along[1])} && mp.y<${Ie(In.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ie(Yn.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ie(Ya.a)} && mp.x<${Ie(Ya.b)})
        right=mix(${Ie(Zc.s)},right,smoothstep(${Ie(Ya.a)},${Ie(Ya.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ie(Yn.columns)}*pitch/(right-bounds.x),mp.x-${Ie(ia[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Qc=new xo(Le.ox,Le.oz,Le.ax,Le.az),kr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function N1(e=new tt(1,1,1),o="stucco"){return o0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Qc},uStains:$t.uStains},surface:kr+`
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
}`})}const Sr=`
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
`;function e2(){const{risers:e,stepAcross:o}=B0.level;return o0({key:"painted",surface:kr+Sr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ie(mt.ax)},${Ie(mt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ie(mt.ox)},${Ie(mt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ie(wo[0])} : (course < 1.5 ? ${Ie(wo[1])} : ${Ie(wo[2])});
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

  vec2 axis = vec2(${Ie(Le.ax)},${Ie(Le.az)});
  vec2 rel = wp.xz - vec2(${Ie(Le.ox)},${Ie(Le.oz)});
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
  float pitch = ${Ie(e[1]-e[0])};
  float rise = ${Ie(Oe/e.length)};
  float indexStep = floor((along - ${Ie(e[0])}) / pitch + .5);
  float lip = along - (${Ie(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ie(e.length)}
      && across > ${Ie(o[0])} && across < ${Ie(o[1])}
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
}`})}const Pr=`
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
    vec2 lo = vec2(${Ie(B0.pebbleMat.along[0])},${Ie(B0.pebbleMat.across[0])});
    vec2 hi = vec2(${Ie(B0.pebbleMat.along[1])},${Ie(B0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${Ie(B0.frame.length)}/.06)) {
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
`;function t2(e){const o=c1.hatches.find(n=>n.id==="np-east-deck-hatch"),s=Nt.degToRad(o.turn);return o0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:gr()}},surface:Pr+ir+Ti+`
uniform vec4 uLaneA[${V0.segments}]; uniform vec4 uLaneB[${V0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${V0.rectangles}]; uniform vec4 uRectB[${V0.rectangles}]; uniform vec4 uRectC[${V0.rectangles}];
uniform vec4 uMatA[${V0.mats}];
${vr}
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
  for (int i = 0; i < ${V0.segments}; i++) {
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
  for (int i = 0; i < ${V0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ie(Le.ox)},${Ie(Le.oz)})) < 0.01;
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
  // IMG_3170. Fit the last pieces of stone against the rounded white
  // planter instead of leaving a straight strip of lawn at its foot.
  // This is a finish on the flat gate approach only.
  float planterToe=1.;
  if (garden<-.14 && garden> -4.26 && gateSide>.76 && gateSide<2.18 &&
      abs(wp.y)<.001 && kind>=4. && p.x>uDeck.y) {
    float end=max(0.,-garden-3.60);
    float radial=length(vec2(end,gateSide-1.60))-.244;
    planterToe=max(radial,garden+.30);
    float width=1.53+.09*smoothstep(3.4,3.82,-garden)-.43*smoothstep(3.89,4.24,-garden);
    if (gateSide<width) kind=5.;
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
    kind=eva.x<${Ie(m0.ramp.end)} && eva.y>=${Ie(m0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ie(m0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ie(Po.miguelInset)};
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
    float pitch = upperEva ? ${Ie(m0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ie(Po.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ie(Po.aggregate)} : 0.115;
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
    // IMG_3170. Broken bedding, cooler seams and fine grey veins stop
    // at the gate approach. Stone courses and wear are provisional.
    float apron = smoothstep(.14,.46,-garden)*(1.-smoothstep(3.54,4.25,-garden))
      *(1.-smoothstep(1.35,1.9,abs(gateSide)))*smoothstep(uDeck.y,uDeck.y+.5,p.x);
    vec2 slab = p;
    if (apron>0. && abs(wp.y)<.001) {
      vec2 chips = vec2(vnoise2(p*31.),vnoise2(p*33.+11.))-.5;
      slab += apron*(.013*chips*resolved(.035)+.016*(vec2(vnoise2(p*6.),vnoise2(p*7.))-.5));
    }
    c = brokenStone(slab, g_fw, rough, h);
    if (apron>0. && abs(wp.y)<.001) {
      vec2 course = vec2(.87*p.x+.49*p.y,.87*p.y-.49*p.x);
      float fines = (vnoise2(p*84.)-.5)*resolved(.022);
      float fleck = (vnoise2(p*44.)-.5)*resolved(.043);
      float cloud = vnoise2(course*vec2(4.,11.))-.5;
      float fault = abs(vnoise2(course*vec2(3.,8.2)+.27*fleck)-.52);
      float strand = (1.-smoothstep(.008,.034+g_fw*3.,fault))*resolved(.039);
      float scuff = smoothstep(.41,.72,vnoise2(p*4.7+1.3));
      float stain = .24*cloud + .29*fleck + .34*fines - .43*strand*scuff;
      vec3 mineral = mix(c,vec3(.68,.57,.50),.21)*vec3(.99,1.01,1.08);
      c = mix(c,mineral*(1.+stain),apron);
      h += apron*(.0017*fleck+.00085*fines-.0019*strand*scuff);
    }
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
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
      vec2 q = p-vec2(${o.at.map(Ie).join(",")});
      vec2 cs = vec2(${Ie(Math.cos(s))},${Ie(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(Ie).join(",")});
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
      c = mix(c,turf,gardenTurf);
      h = mix(h,.002+.003*clump+.003*shoot+.002*tip-.002*wear,gardenTurf);
    }
    // IMG_3170. Short, sun-bleached grass on the gate approach only.
    // Provisional clump scales. Keep the pool link, deck and all
    // stone edges on their existing surfaces.
    if (abs(wp.y)<.001 && garden<-.18 && garden> -8.43 && abs(gateSide)<2.75) {
      float verge = smoothstep(.18,.86,-garden)*(1.-smoothstep(7.46,8.43,-garden))
        *(1.-smoothstep(1.62,2.75,abs(gateSide)))*smoothstep(2.45,3.30,northGrid.x)
        *smoothstep(uDeck.y+.35,uDeck.y+1.,p.x);
      // IMG_3170. The long gate-axis tufts streak when seen from
      // across the path. Shorter provisional tufts grow at alternating
      // angles. Filter each spacing against the footprint in metres.
      vec2 field = northGrid;
      float coarse = (vnoise2(p*7.)-.5)*(1.-smoothstep(.48,1.03,7.*g_fw));
      vec2 pixel = .86*northPixel;
      float stalk = (vnoise2(mat2(13.,-3.,5.,28.)*field+.40*coarse)-.5)
        *(1.-smoothstep(.50,1.17,max(13.*pixel.x+5.*pixel.y,3.*pixel.x+28.*pixel.y)));
      float tuft = (vnoise2(mat2(24.,9.,-10.,49.)*field-.27*stalk)-.5)
        *(1.-smoothstep(.49,1.09,max(24.*pixel.x+10.*pixel.y,9.*pixel.x+49.*pixel.y)));
      float blade = (vnoise2(field*vec2(57.,75.)+.41*tuft)-.5)
        *(1.-smoothstep(.57,1.18,max(57.*pixel.x,75.*pixel.y)));
      // The dry fringe grades back into the lawn before the fine
      // detail fades away. Keep the stone-side wear at full strength.
      float straw = clamp(.30+.45*coarse+.31*tuft,.04,.63);
      vec3 turf = mix(c*vec3(1.03,.99,1.24),vec3(.26,.244,.146),straw);
      turf = mix(turf,c,.77*smoothstep(1.14,2.75,abs(gateSide)));
      turf *= max(.37,1.01+.49*coarse+.77*stalk+.87*tuft+.84*blade);
      // Dust and exposed roots break up the lawn side of the joint.
      float wear = mix(.5,vnoise2(field*vec2(7.,29.)+1.9),
        1.-smoothstep(.65,1.30,max(7.*northPixel.x,29.*northPixel.y)));
      float joint = clayEdge-.36;
      float edge = 1.-smoothstep(.002,.024+.116*wear,northPixel.y*.18+joint-.057*stalk);
      turf = mix(turf,vec3(.269,.194,.123)*(.95+.91*stalk+.55*tuft),.85*edge);
      c = mix(c,turf,verge);
      h += verge*(.003*coarse+.0036*stalk+.002*tuft+.001*blade-.003*edge);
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
  for (int i = 0; i < ${V0.mats}; i++) {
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
  // IMG_3169 and 3170. Occlude indirect light beneath the leaning yucca
  // and the two runs of flowers in gateBorder. Estimated contact radii
  // in GATE metres, continuous across the lawn and broken stone.
  if (abs(wp.y)<.001 && kind>3.5 && garden< -4.8 && garden> -8.9 && gateSide>1. && gateSide<2.45) {
    vec2 q=vec2(-garden,gateSide);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    s.ao*=1.-max(.43*flowers,.66*(1.-smoothstep(.20,.52,foot)));
  }
  if (planterToe<.32) {
    // Broad occlusion under the hedge, then a narrow line where plaster
    // meets the bedding. Break the dusty edge at the limestone joints.
    float toe=max(0.,planterToe);
    float dust=(1.-smoothstep(.012,.093,toe))*(.32+.41*vnoise2(p*19.));
    float shade=1.-smoothstep(.015,.32,toe);
    s.ao*=1.-.36*shade-.28*(1.-smoothstep(.004,.047,toe));
    c*=1.-dust*vec3(.23,.25,.29);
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
  ${Kc}
  ${Jc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function o2(e="terracotta"){const o=I0.steps.map(({front:s,back:n,width:t,top:r})=>`vec4(${[s,n,t,r].map(Ie).join(",")})`);return o0({key:e,surface:Pr+`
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
    vec2 d = wp.xz-vec2(${I0.origin.map(Ie).join(",")});
    vec2 along = vec2(${I0.along.map(Ie).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Ie(I0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Ie(I0.tile)}+.5);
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
}`})}function s2(){return o0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${Ie(Le.ox)},${Ie(Le.oz)});
  vec2 axis = vec2(${Ie(Le.ax)},${Ie(Le.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${Ie(B0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${Ie(B0.level.rampLength)},${Ie(Ze-B0.level.rampAcross[0])});
  vec2 grid = sheet*vec2(60.,54.);
  float fw = max(length(dFdx(grid)),length(dFdy(grid)));
  float fade = (1.-smoothstep(.22,.76,fw))*smoothstep(.4,.9,wn.y);
  float radius = length(fract(grid)-.5);
  float rim = .06+min(.19,.38*fw);
  float stud = 1.-smoothstep(.33-rim,.33+rim,radius);
  vec2 cut = abs(fract(sheet*vec2(4.,3.)+.5)-.5)*vec2(15.,18.);
  float joint = (1.-smoothstep(.04,.105+.4*fw,min(cut.x,cut.y)))*fade;
  float dust = fbm2(p*6.);
  float wear = (dust-.46)*.48+.1*(vnoise2(p*24.)-.5);
  float top = mix(.34,stud,fade);
  s.albedo = mix(vec3(.217,.061,.060),vec3(.32,.094,.098),top)*(1.+wear-.26*joint);
  s.rough = .87-.2*top;
  s.height = (.00185*stud-.00058*radius)*fade-.00065*joint;
  return s;
}`})}function a2(){return o0({key:"roof",surface:`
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
}`})}function Xa(e=new tt(.28,.14,.07),o="timber"){return o0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${Ie(Oe+Ro)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${Ie(Oe+Ro)};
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
  // The garden door still encodes its inset board heights as negative seeds.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${Ie(Oe+Ro)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function o1(e,o){return o0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function n2(){return o0({key:"glass",physical:!0,surface:`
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
}`})}function r2(){const e=o0({key:"awning",surface:`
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
}`});return e.side=Bo,e}function jn(e="leaves",o=.55){const s=o0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=Bo,s}function Ca(e=new tt(.2,.15,.11),o="bark"){return o0({key:o,uniforms:{uBark:{value:e}},surface:`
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
    float coarse = 1.-smoothstep(.013,.036,pixel);
    float fine = 1.-smoothstep(.005,.015,pixel);
    float fibre = vnoise(grain*vec3(36.,5.7,36.));
    float crack = smoothstep(.54,.77,fibre+.2*(f-.5));
    float scales = vnoise(grain*vec3(83.,45.,83.));
    float chip = smoothstep(.46,.79,scales);
    float relief = coarse*(.13-.56*crack+.57*(f-.5))+fine*(.68*chip-.23);
    s.albedo = vec3(.354,.273,.228)*max(.23,.72+.56*n+relief);
    s.height += coarse*(.0014*(f-.5)-.0025*crack)+.0012*fine*chip;
  }`:""}
  ${o==="elena-east-bark"?`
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
}`})}function i2(){return o0({key:"pot",surface:`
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
}`})}function ja(e=null,o=new tt(.78,.78,.74),s="ceramic"){return o0({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function c2(){return o0({key:"coping",surface:`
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
}`})}function l2(){return o0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function h2(){return o0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function f2(){return o0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function d2({centre:e,depths:o,steps:s}){return o0({key:"water",uniforms:{uBasin:{value:new xo(...e,...o)},uFlight:{value:s?new xo(...s.start,...s.forward):new xo},uBend:{value:new W(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function u2(){return o0({key:"pooltile",physical:!0,surface:`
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
}`})}function V1(e=6){return o0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function p2(){const e=o0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Bo,e}function Xs(e,o){return o0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function m2(){return o0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ie(Le.ox)},${Ie(Le.oz)});
  vec2 axis = vec2(${Ie(Le.ax)},${Ie(Le.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ie(da.find(e=>e.side>0).bays[1])}
                          : ${Ie(da.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${Ie(Ze+.49)} : ${Ie(Ze+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ie(Oe+Ro+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .301) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.y-matP.x,matP.x+matP.y)*.7071-vec2(.083,.028);
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.07+.056*row,.0735),vec2(.14,.147)) - vec2(.07,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.14+.5+.4*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      // Filter the individual fibres once several tufts share a pixel.
      // Keep the printed shapes distinct on the shaded threshold.
      float fine = 1.-smoothstep(.004,.019,aa);
      vec3 weave = mix(vec3(.414,.213,.101),vec3(.007,.004,.003),ink*(1.-worn));
      c = weave * (.62 + .64*mix(.25,f,fine) + .36*n);
      s.bump = .22+.78*fine;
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
}`})}function v2(){return o0({key:"soilmound",surface:`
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
}`})}function g2(e,o,s){const n=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),dn(o(n),Array.from({length:25},(l,c)=>{const u=-5.22+c*.052,p=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,p,u],[11.36,p,u],[11.36,2.69,u]]}));for(let l=0;l<12;l++){const c=-5.074+l*.079;s(r,11.51,11.55,c,c+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){s(n,11.65,11.78,l-.63,l+.63,4,5.92),s(r,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let c=0;c<24;c++)s(r,11.592,11.633,l-.48,l+.48,4.11+c*.066,4.161+c*.066);s(n,11.55,11.79,l-.66,l+.66,5.73,5.85)}function a(l,c,u,p,m,v,x){const M=l-u/2,b=l+u/2,y=(T,P,z,D,H,ee,re)=>s(T,P,z,c+(v>0?D:-H),c+(v>0?H:-D),p+ee,p+re),S=x==="gate";S||y(e.glass,M,b,0,.035,0,m);for(const T of[M-.06,b])y(n,T,T+.06,-.012,S?.11:.122,-.04,m+.065);if(y(n,M-.09,b+.09,0,.11,m,m+.085),y(e.terracotta,M-.08,b+.08,0,.14,-.04,0),x==="grille"){for(let T=M;T<=b;T+=.106)y(t,T,T+.016,.118,.134,0,m);for(const T of[0,.19,m*.53,m-.18,m-.025])y(t,M,b,.104,.126,T,T+.024);for(const T of[M,b-.032])y(t,T,T+.032,.035,.14,0,m);y(r,l-.024,l+.024,.034,.06,0,m);return}const k=Math.ceil(u/.088);for(let T=0;T<k;T++){const P=M+T*u/k;y(T%5===1?e.timberBench:r,P,P+u/k-.003,.034,.063,.01,m)}for(const T of[M,l-.024,b-.048])y(r,T,T+.048,.06,.081,0,m);if(S){for(const T of[.01,m-.13])y(r,M,b,.064,.085,T,T+.112);y(e.brass,b-.14,b-.084,.064,.108,.89,1.04),y(e.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let T=.07;T<m-.06;T+=.06)y(r,M+.04,b-.04,.061,.09,T,T+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,c,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(l,c,u,1.58,1.55,1,"grille");for(const[l,c,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(l,c,u,4.19,1.56,1,"shutter");for(const[l,c]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(l,c,1.38,4.05,1.63,-1,"shutter");for(const[l,c,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(n,l,c,u-.22,u+.108,6.18,6.36),s(n,l,c,u-.16,u+.045,6.36,6.47);s(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])s(r,l,l+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){const c=l<31;s(n,c?l-.03:32,c?29.68:32.18,-1.9,-1.635,.32,1.15),s(n,c?l:32,c?29.68:l+.17,-1.86,-1.67,1.15,3.2),s(n,l-.03,l+.2,-1.9,-1.64,1.57,1.606)}dn(o(n),Array.from({length:43},(l,c)=>{const u=Math.cos(Math.PI*(1-c/42)),p=30.845+1.155*u,m=3.12-.63*(1-Math.sqrt(1-u*u));return[[p,m,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,m,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(n,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])s(n,l,l+.06,.875,1.035,.42,.998);for(const[l,c]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(n,l,c,.947,1.08,.41,.91),s(n,l,c,.932,1.08,.91,.938);s(n,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const c of[-1.44,-1.226])s(t,l,l+.02,c,c+.02,2.58,2.89);const h=o1(new tt(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=Xc();f.name="cast-lid";const i=o(f);for(let l=0;l<48;l++){let c=function(m,v){const x=29.99+Math.cos(m)*.192;return[x,P0(x)+v,-.63+Math.sin(m)*.192]};const u=l*Math.PI/24,p=(l+1)*Math.PI/24;for(const m of[1,-1]){const v=m>0?.004:-.01,x=[0,m,0],M=i.vertex([29.99,P0(29.99)+v,-.63],x,0,0),b=y=>i.vertex(c(y,v),x,.192*Math.cos(y),.192*Math.sin(y));i.tri(M,b(m>0?p:u),b(m>0?u:p))}i.quad(c(u,-.01),c(u,.004),c(p,.004),c(p,-.01))}for(const[l,c,u]of[[0,9.79,-1.06],[0,fa,1.06],[ms[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=l;p<c;p+=.54){const m=Math.min(c,p+.54);s(n,p,m,u-.06,u+.06,.21,P0(p)+.114),s(n,p,m,u-.049,u+.049,P0(p)+.112,P0(p)+.124)}for(const l of[.45,26.08]){const c=P0(l);for(let u=0;u<57;u++)s(h,l-.055,l+.055,-1+u*.035,-.982+u*.035,c-.004,c+.007);for(const u of[l-.066,l+.055])s(h,u,u+.011,-1,1,c-.008,c+.008)}for(const[l,c,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=P0(l)+(l<4?.075:.007);s(h,l-u/2,l+u/2,c-u*.42,c+u*.42,p-.03,p),s(h,l-u*.46,l+u*.46,c-u*.38,c+u*.38,p,p+.004);for(let m=-5;m<=5;m++){const v=l+m*u*.075;s(h,v-.004,v+.004,c-u*.34,c+u*.34,p+.004,p+.006)}}for(const[l,c]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=P0(l),p=l===1.8?2.83:.61;if(s(e.ironGreen,l-.065,l+.065,c-.065,c+.065,u,u+p),s(e.lanternPane,l-.11,l+.11,c-.11,c+.11,u+p-.16,u+p+.042),s(t,l-.133,l+.133,c-.133,c+.133,u+p+.04,u+p+.086),p>1){for(let m=0;m<9;m++){const v=.18-.017*m;s(t,l-v,l+v,c-v,c+v,u+p+.086+m*.02,u+p+.106+m*.02)}s(e.steel,l-.16,l+.16,c-.02,c+.086,u+2.28,u+2.39)}}}const Ar=()=>o0({key:"eva-pressed-clay",surface:Ei+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ie(m0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ie(m0.face.porch)};
  bool tread=face==${Ie(m0.face.tread)};
  float approach=smoothstep(${Ie(m0.blendStart)},${Ie(m0.end)},uv.x);
  float pitch=(porch||tread)?${Ie(m0.porch.pitch)}:${Ie(m0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ie(m0.porch.halfJoint)}:mix(${Ie(m0.clay.halfJoint)},${Ie(m0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ie(m0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Er=()=>o0({key:"eva-lime",surface:`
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
}`}),Tr=()=>o0({key:"eva-earth",surface:`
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
}`});function w2(e,o=1,s=!0){const n=new Co;n.name="W2",n.position.set(oo.ox,0,oo.oz),n.rotation.y=Math.atan2(-oo.az,oo.ax);const t=Ar(),r=Er(),a=Tr(),h=new Map;function f(P){return h.has(P)||h.set(P,new Ot),h.get(P)}function i(P,z,D,H,ee,re,Y){f(P).box(z,re,H,D,Y,ee)}function l(P,z,D,H,ee,re=0,Y=!1){const Q=[z,...Ma.filter(me=>me>z&&me<D),D];function he(me,we){return[me,P0(me)+re,we+(Y?Io(me):0)]}for(let me=1;me<Q.length;me++){const we=Q[me-1],N=Q[me];f(P).quadUV(he(we,H),he(we,ee),he(N,ee),he(N,H),[we,H],[we,ee],[N,ee],[N,H])}}let c=0;for(const P of m0.drains)l(t,c,P-m0.drainHalfWidth,-1,1),l(e.ironBlack,P-m0.drainHalfWidth,P+m0.drainHalfWidth,-1,1),c=P+m0.drainHalfWidth;l(t,c,J0,-1,1,0,!0);const u=P=>{const[z,D]=ut(oo,...J(Do,m0.ramp.end,-P));return[z,.5,D]};f(t).quadUV([J0,P0(J0),Io(J0)-1],[J0,P0(J0),Io(J0)+1],u(1.05),u(-1.05),[J0,-1],[J0,1],[J0+m0.gate-m0.ramp.end,1.05],[J0+m0.gate-m0.ramp.end,-1.05]),l(e.lawn,0,9.9,-6,-1,.07);for(const[P,z,D]of[[0,fa,3.6],[ms[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])l(a,P,z,1,D,.06);for(const[P,z,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){l(t,P,z,1,D);for(const H of[P-.11,z])i(r,H,H+.11,1.1,D,.25,P0(H)+.115)}l(t,20.78,23.61,-1.5,-1),l(t,11.45,16.3,-1.82,-1),l(t,9.9,11.45,-5.15,-1),i(r,9.79,9.9,-6,-1,.26,P0(9.9)+.12),l(a,9.9,11.45,-6,-5.15,.06),i(r,9.9,11.45,-5.25,-5.15,.26,.918),l(t,24.24,29.5,1,1.24),i(r,24.32,28.55,1.21,3.24,.3,.67);function p(P,z,D,H,ee=2){i(r,P,z,D,H,0,P0((P+z)/2)+ee)}p(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])p(P,P+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),i(e.timber,6.025,6.975,3.58,3.67,.73,2.69),i(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),i(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),i(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),i(r,11.92,12.94,-3.52,-1.8,2.91,6.45),i(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),i(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,z]of[[16.3,20.78],[23.61,29.54]]){i(e.painted,P,z,-1.5,-1,0,P0(P)+.29);const H=P0(P)+.29;i(a,P+.066,z-.066,-1.5+.01,-1.078,H,H+.022),i(r,P,z,-1.078,-.992,H,H+.067);for(const ee of[P,z-.066])i(r,ee,ee+.066,-1.5,-1.078,H,H+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),i(r,29.68,32,-3.51,-1.8,3.13,6.31);function m(P,z,D,H,ee,re,Y=m0.face.tread){const Q=f(e.terracotta),he=[[P,re,D],[P,re,H],[z,re,H],[z,re,D]],me=he.map(([N,,ce])=>[N,ee,ce]);Q.quad(me[3],me[2],me[1],me[0]);for(let N=0;N<4;N++){const ce=(N+1)%4;Q.quad(me[N],me[ce],he[ce],he[N])}const we=f(t);we.seed=Y,we.quadUV([P,re,D],[P,re,H],[z,re,H],[z,re,D],[P,D],[P,H],[z,H],[z,D]),we.seed=m0.face.lane}m(29.68,32,-3.51,-1.8,.3,.82,m0.face.porch),i(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),i(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),m(29.68,30.82,-1.57,-1.235,.68,.696),m(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,z)=>[P,P0(P)+z,Io(P)-1],x=(P,z)=>[[30.82,z,-1.8],v(30.82,P),v(32,P),[32,z,-1.8]];Vo(f(e.painted),x(0,.805),0,.32);const M=Yc();M.name="porch-mat",Vo(f(M),x(.015,.82),.015);for(const[P,z,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const H=(re,Y)=>[re,P0(re),Y],ee=re=>Io(re)-1;f(t).quadUV(H(P,D),H(P,ee(P)),H(z,ee(z)),H(z,D),[P,D-Io(P)],[P,-1],[z,-1],[z,D-Io(z)])}function b(P,z,D,H,ee,re){const Y=(Q,he)=>[Q,P0(Q)+ee,he];Vo(f(re),[Y(P,H),Y(P,Io(P)-1-D),Y(z,Io(z)-1-D),Y(z,H)],0,.25)}const y=34.18,S=(P,z)=>[P,P0(P)+.19,z];b(32.08,y-.08,0,-2.27,.17,r),Vo(f(a),[S(32.08,-2.27),S(32.08,Io(32.08)-1.081),S(y-.08,Io(y-.08)-1.081),S(y-.08,-2.27)],.02);for(const P of[32,y-.08])b(P,P+.08,0,-2.27,.24,r);const k=(P,z)=>[P,P0(P)+.24,Io(P)-1-z];Vo(f(r),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),b(y,J0,0,-1.96,.17,r),p(34.18,J0,-2.32,-1.91,2.27);const T=J0-32.94;f(r).obox(32.94+T/2,.85,.985,-.1724,T*1.024,1,0,2.78),l(t,29.5,J0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),i(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),dn(f(e.painted),Array.from({length:31},(P,z)=>{const D=24.82+z*.047,H=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,H,.98],[D,H,1.32],[D,2.66,1.32]]}));for(const P of[24.9,26.02])i(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,z]of[[24.24,24.9],[26.13,28.42]])i(r,P,z,1.006,1.262,2.61,2.716);i(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),i(r,28.65,29.84,1.04,3.42,3.01,6.26),i(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),i(e.painted,28.65,29.84,.93,1.96,.45,.71),i(e.painted,28.65,29.84,1.22,1.96,.71,.87),i(r,28.42,28.65,1.04,3.43,.42,6.26),i(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),i(r,32.04,32.94,.46,3.42,2.7,6.26),i(e.terracotta,32.04,32.94,.43,.66,.4,.57),i(r,31.91,32.04,.46,1.02,.31,6.26),i(r,32.94,33.05,.44,1.03,.31,6.26),m(28.65,29.84,.918,1.23,.71,.725),m(28.65,29.84,1.216,1.96,.87,.885),g2(e,f,i),s&&zr(f,e,o);for(const[P,z]of h){const D=new Kt(z.build(),P);D.name=P===t?"W2-clay":P===r?"W2-lime":P===a?"W2-earth":"W2-"+(Object.keys(e).find(H=>e[H]===P)??(P.name||"leaves")),D.castShadow=D.receiveShadow=!0,n.add(D)}return n}function x2(e,o){const s=new Co;s.name="W2-planting",s.position.set(oo.ox,0,oo.oz),s.rotation.y=Math.atan2(-oo.az,oo.ax);const n=new Map;zr(a=>(n.has(a)||n.set(a,new Ot),n.get(a)),e,o);const t=new Set(Object.values(e)),r=Array.from(n,([a,h])=>{const f=new Kt(h.build(),a);return f.name="W2-"+(Object.keys(e).find(i=>e[i]===a)??"leaves"),f.castShadow=f.receiveShadow=!0,s.add(f),f});return n.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const a of r)a.geometry.dispose(),t.has(a.material)||a.material.dispose()},s}function Wn(e,o,s,n,t,r=t*.86){const[a,h]=J(o,s,n);return{id:e,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:Ka,across:Za}=B0.pebbleMat,Ir={id:"B0",lanes:No,rectangles:vo,mats:[Wn("walkway",Le,(Ka[0]+Ka[1])/2,(Za[0]+Za[1])/2,(Ka[1]-Ka[0])/2,(Za[1]-Za[0])/2),Wn("inner",R0,4.85,0,.76),Wn("miguel",K0,4.9,0,.8)]};function Ln(e){return{value:new xo(e.ox,e.oz,e.ax,e.az)}}function b2(e){const o=mc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ln(Do),uSouth:Ln(to),uGateway:Ln(Ht),uDeck:{value:new xo(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function Ls(e,o){const s=e.map(t=>t[0]),n=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Gr(e){return Ls(e.flatMap(({x0:o,x1:s,z0:n,z1:t})=>[[o,n],[s,t]]),0)}const ws={cervantes:p1(0),west:bo(2,0),eva:ss(0),east:ss(J0),south:ps(0,0),alberto:bo(sa,0)},$s=[{id:"B0",bounds:za,joins:["cervantes","east","south","alberto"],surface:Ir},{id:"E1",bounds:Ls([ws.alberto,bo(yn,0)],6),joins:["alberto"]},{id:"W1",bounds:Ls([ws.west,ws.cervantes,bo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ls([Bs(-2,-2),Bs(-2,10.5),Bs(53,-2),Bs(53,10.5),ws.west,ws.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ls([ws.eva,ws.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ls(ia.flatMap(({a:e,b:o,l:s,r:n,t,s:r})=>[ps(e,s),ps(e,t),ps(o,n),ps(o,r)]),4),joins:["south"]}],Sa=Gr($s.map(e=>e.bounds)),y2={x0:-245,x1:-75,z0:-35,z1:135},_r=Gr([y2,Hi,Ls([[Sa.x0,Sa.z0],[Sa.x1,Sa.z1]],12)]),M2=$s.flatMap(e=>e.surface?[e.surface]:[]);function z2(e,o,s){const n=[{id:"W1",build:()=>_c(o,s)},{id:"W2",build:()=>x2(o,s)}],t=new Set($s.map(a=>a.id));if(t.size!==$s.length)throw Error("Duplicate section ID");for(const[a,[h,f]]of Object.entries(ws)){const i=$s.filter(l=>l.joins.includes(a));if(i.length!==2||i.some(({bounds:l})=>h<l.x0||h>l.x1||f<l.z0||f>l.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:h})=>{if(!t.delete(a))throw Error("Unknown or duplicate garden "+a);const f=$s.find(u=>u.id===a).bounds;let i;function l(){i==null||i.userData.dispose(),i=void 0}function c(u,p,m){const v=Math.hypot(Math.max(0,f.x0-u,u-f.x1),Math.max(0,f.z0-p,p-f.z1));if(!i&&v<=26)i=h(),e.add(i),i.updateWorldMatrix(!0,!0);else if(i&&v>(m?26:32))l();else return!1;return!0}return{update:c,release:l}});return{update(a,h,f=!1){let i=!1;for(const l of r)l.update(a,h,f)&&(i=!0);return i},dispose(){for(const a of r)a.release()}}}function k2(){const e=z1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;z1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function S2(e,o,s,n){const t=n??Sa,r=n??_r,a=new W((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(h),f.lookAt(a),f.updateMatrixWorld(!0);const i=f.matrixWorldInverse.copy(f.matrixWorld).invert(),l=n?[n]:$s.map(D=>D.bounds);let c=1/0,u=-1/0,p=1/0,m=-1/0;const v=new W;for(const D of l)for(const H of[D.x0-3,D.x1+3])for(const ee of[D.z0-3,D.z1+3])for(const re of[n?-4:-.5,8])v.set(H,re,ee).applyMatrix4(i),c=Math.min(c,v.x),u=Math.max(u,v.x),p=Math.min(p,v.y),m=Math.max(m,v.y);let x=1/0,M=-1/0;for(const D of[r.x0,r.x1])for(const H of[r.z0,r.z1])for(const ee of[n?-4:-1,14])v.set(D,ee,H).applyMatrix4(i),x=Math.min(x,-v.z),M=Math.max(M,-v.z);f.left=c,f.right=u,f.bottom=p,f.top=m,f.near=Math.max(.5,x-5),f.far=M+5,f.updateProjectionMatrix();const b=u-c,y=m-p,S=s/Math.max(b,y),k=Math.min(s,Math.max(256,Math.ceil(b*S/64)*64)),T=Math.min(s,Math.max(256,Math.ceil(y*S/64)*64));e.shadow.mapSize.set(k,T),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=f.far-f.near,z=Math.max(b,y)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=z*2.6,e.shadow.radius=1,$t.uPcss.value.set(P,z,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:z}}const B1="villacana-pilot-settings-v2";class $1{constructor(o={}){Ne(this,"value");Ne(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(B1)??"{}")}catch{}this.value={..._1,...s,...o},this.value.quality in Vs||(this.value.quality=_1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(B1,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function P2(){const{scene:e}=await new Or().loadAsync(fi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Ps.x,Ps.soil-.012,Ps.z),e.rotation.y=Ps.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof Kt))return;const s=o.material,n=s.name==="banana-leaf";o.material=o0({key:s.name,params:{side:Bo,map:s.map,alphaTest:s.alphaTest},translucency:n,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(s.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Pa=29.04,un=[1.3,2.2,4.7,5.6,6.5,7.4];function A2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(n,t,r,a)=>{const h=Math.max(n-e,0,e-t),f=Math.max(r-o,0,o-a);return h*h+f*f<.2*.2};if(e<-.1){const n=o<0?-1:1;return s(-.916,-.885,n*.729-.016,n*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const n of un)if(s(n-.4,n+.4,.79,1.36))return!0;return!1}function E2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<Ze-.326||s>Ze+.53)return!1;const n=(r,a,h,f)=>{const i=Math.max(r-e,0,e-a),l=Math.max(h-s,0,s-f);return i*i+l*l<.2*.2},t=Ze+.3;return o<0?n(-.33,.048,Ze-.126,t+.028)||n(-.36,-.28,Ze-.05,t):n(-.317,.043,Ze-.123,t+.026)||n(-.329,-.317,1.622,t+.026)||n(-.332,.036,Ze-.097,t+.022)||n(-.344,-.332,1.622,t+.022)}const Us=b0(no.lane.to,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),Dr=.0101,Yo=.742,T2=(e,o)=>J(Us,-e+Dr*o,o);function I2(e,o){if(Math.abs(e-Us.ox)>2.1||Math.abs(o-Us.oz)>2.1)return!1;const[s,n]=ut(Us,e,o),t=-s+Dr*n;return Math.abs(n)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(n)>.705}function G2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=i=>{const l=-.544+i,c=[J(Ht,l,1.6-i)];for(let u=0;u<=32;u++){const p=u*Math.PI/32;c.push(J(Ht,-3.6-i*Math.sin(p),1.6-i*Math.cos(p)))}return c.push(J(Ht,l,1.6+i)),c},a=e.painted,h=t.map(([i])=>r(i));a.horizontal(h[0],t[0][1],!1);const f=(i,l)=>{const[c,u]=h[i][l];return[c,t[i][1],u]};for(let i=0;i<h[0].length;i++){const l=(i+1)%h[0].length;for(let c=1;c<t.length;c++)a.quad(f(c-1,i),f(c-1,l),f(c,l),f(c,i))}e.coir.horizontal(h[h.length-1],t[t.length-1][1])}function _2(e){const o=(s,n,t,r)=>{const a=r.map(([h,f])=>T2(h,n*f));n<0&&a.reverse(),s.horizontal(a,t);for(let h=0;h<a.length;h++){const[f,i]=a[h],[l,c]=a[(h+1)%a.length];s.quad([f,-.012,i],[l,-.012,c],[l,t,c],[f,t,i])}};for(const s of[1,-1]){const n=s>0,t=n?5.91:1.67,r=n?7.34:1.81,a=Yo,h=.886,f=h-.006,i=e.painted.seed;e.painted.seed=n?2800:2197,o(e.painted,s,n?.5:.208,[[a,a],[t,a],[t,h],[h,h],[h,r],[a,r]]),e.painted.seed=i,n?o(e.coir,s,.385,[[f,f],[t,f],[t,2.09],[1.93,2.09],[1.93,r],[f,r]]):o(e.coir,s,.138,[[f,f],[t,f],[t,r],[f,r]])}}function D2(e){const[,o,s]=No.find(h=>h.id==="cervantes").pts,n=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(h,f,i,l,c,u,p)=>{const[m,v,x,M]=f0(n,f,i,-c,-l),b=([y,S],k)=>[y,k,S];h.quad(b(M,u),b(x,u),b(x,p),b(M,p)),h.quad(b(v,u),b(m,u),b(m,p),b(v,p)),h.horizontal([m,v,x,M],p)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),lo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),lo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=J(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function q2(e){const o=new Ot,s=(r,a,h,f,i,l)=>{const[c,u]=J(Us,-(r+a)/2,(h+f)/2);o.obox(c,u,Us.ax,Us.az,a-r,f-h,i,l)};o.seed=-1,s(.768,1.205,-Yo,Yo,-.006,.0015),o.seed=0,s(.9,1.06,-Yo,Yo,.0015,.003),o.seed=1,s(.9,.914,-Yo,Yo,.003,.006),s(1.046,1.06,-Yo,Yo,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;s(.914,1.046,Math.max(-Yo,a-.008),Math.min(Yo,a+.008),.003,.006)}const n=o0({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = normalize(vec2(19.67,33.76));
  vec2 rel = wp.xz-vec2(-145.08,52.69);
  float along = dot(rel,vec2(-axis.y,axis.x));
  float across = -dot(rel,axis);
  float span = length(vec2(dFdx(along),dFdy(along)));
  float pixel = max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
  float grit = (vnoise2(wp.xz*155.)-.5)*(1.-smoothstep(.003,.009,pixel));
  float chip = (vnoise2(wp.xz*62.)-.5)*(1.-smoothstep(.008,.021,pixel));
  if (vPSeed < -.5) {
    // Pale exposed chips and a narrow dirt line against the iron.
    float dirt = 1.-smoothstep(.080,.099,abs(across-.98));
    s.albedo = vec3(.40,.377,.341)*(.97+1.02*grit+.79*chip)*(1.-.28*dirt);
    s.height = grit*.0011+chip*.0015;
    s.rough = .91;
  } else {
    // IMG_2967. Weathered oxide-red ribs over a darker seat. When
    // individual bars are unresolved, blend both towards their 16:14
    // area average. The longitudinal rails remain continuous.
    float rust = vnoise2(wp.xz*16.);
    float ribs = 1.-smoothstep(.009,.022,span);
    float rail = smoothstep(.063,.069,abs(across-.98));
    float cover = mix(16./30.,step(.5,vPSeed),max(ribs,rail));
    vec3 red = vec3(.41,.091,.087)*(.88+.25*rust+.26*grit);
    s.albedo = mix(vec3(.019,.009,.007),red,cover);
    float sky = uBounce*smoothstep(.12,.63,uSunDir.y);
    // Keep the indirect term weighted by the brighter ribs at distance.
    float reflected = cover/(cover+.058*(1.-cover));
    s.ao = mix(.34,1.+1.4*sky,reflected);
    s.rough = mix(.88,.66,cover)+.09*chip;
    s.metal = .07*cover;
  }
  return s;
}`}),t=new Kt(o.build(),n);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function lo(e,o,s,n,t,r,a){e.horizontal(f0(o,n,t,r,a),s,!1)}function C2(e){const{from:o,to:s}=no.lane,n=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(S,k,T,P,z,D,H)=>{const[ee,re]=J(n,(k+T)/2,(P+z)/2);S.obox(ee,re,n.ax,n.az,T-k,z-P,D,H)},r=(S,k,T,[P,z,D,H],[ee,re,Y,Q])=>{t(S,P,z,D,H,k,T),P<ee&&lo(S,n,k,P,ee,D,H),re<z&&lo(S,n,k,re,z,D,H),D<Y&&lo(S,n,k,ee,re,D,Y),Q<H&&lo(S,n,k,ee,re,Q,H)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:f}=no.gardenWindow,i=-1.5-f/2,l=-1.5+f/2,c=a+h;t(e.timberDark,19.675,19.715,i,l,a,c);for(let S=0;S<24;S++){const k=a+S*h/24;t(e.timberDark,19.713,19.73,i+.025,l-.025,k,k+h/24-.007),S>0&&lo(e.timberDark,n,k,19.715,19.73,i+.025,l-.025)}t(e.painted,19.66,19.84,i-.045,l+.045,a-.075,a-.021),lo(e.painted,n,a-.075,19.68,19.84,i-.045,l+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,i-.053,l+.053],[19.66,19.84,i-.045,l+.045]);for(let S=0;S<=6;S++){const k=i+.02+S*(f-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,a,c)}for(const S of[a+.05,c-.055]){t(e.ironG,19.798,19.822,i,l,S,S+.023);for(const k of[i+.02,l-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,S,S+.023)}const u=J(n,18.55,1.16),p=J(n,19.55,.819),m=p[0]-u[0],v=p[1]-u[1],x=Math.hypot(m,v);e.painted.obox((u[0]+p[0])/2,(u[1]+p[1])/2,m/x,v/x,x,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const T=e.ironB,P=(he,me,we)=>{const[N,ce]=J(n,19.952+he,me);return[N,we,ce]},z=(he,me,we,N,ce,pe)=>{t(T,19.952+he,19.952+me,we,N,ce,pe),lo(T,n,ce,19.952+he,19.952+me,we,N)};z(.002,.045,1.253,1.349,1.807,2.035),z(-.014,.014,.913,1.318,1.973,1.993);const D=(he,me,we)=>{for(let N=0;N<me.length;N++){const ce=(N+1)%me.length;he.quad(me[N],me[ce],we[ce],we[N])}},H=new Hs([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([he,me])=>new W(0,me,he))),ee=he=>{const me=H.getPoint(he),we=H.getTangent(he),N=(ce,pe)=>P(ce,me.z-pe*we.y,me.y+pe*we.z);return[N(-.006,-.005),N(.006,-.005),N(.006,.005),N(-.006,.005)]};let re=ee(0);T.quad(re[3],re[2],re[1],re[0]);for(let he=1;he<=54;he++){const me=ee(he/54);D(T,re,me),re=me}T.quad(re[0],re[1],re[2],re[3]);const Y=(he,me,we=0,N=.954)=>[P(we+he,N+he,me),P(we+he,N-he,me),P(we-he,N-he,me),P(we-he,N+he,me)];z(-.074,.074,.954-.074,.954+.074,2.054,2.072),D(e.ceramic,Y(.063,2.07),Y(.107,2.304));for(const he of[-1,1])for(const me of[-1,1])D(T,Y(.007,2.069,.062*he,.954+.062*me),Y(.007,2.305,.106*he,.954+.106*me));z(-.118,.118,.954-.118,.954+.118,2.302,2.315),z(-.128,.128,.954-.128,.954+.128,2.314,2.329),D(T,Y(.114,2.327),Y(.077,2.418)),z(-.079,.079,.954-.079,.954+.079,2.416,2.423);const Q=he=>{const me=([N,ce])=>Array.from({length:10},(pe,je)=>{const Ye=je*Math.PI/5;return P(N*Math.cos(Ye),.954-N*Math.sin(Ye),ce)});let we=me(he[0]);for(const N of he.slice(1)){const ce=me(N);D(T,we,ce),we=ce}T.horizontal(we.map(([N,,ce])=>[N,ce]),we[0][1])};Q([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),Q([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((u[0]+p[0])/2+.15*n.cx,(u[1]+p[1])/2+.15*n.cz,m/x,v/x,x,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const M=Pa,b=(S,k,T,P,z,D,H)=>t(S,M+k,M+T,P,z,D,H);b(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(e.painted,-.565,.565,1.925,2.04,.34,1.82),b(e.painted,-.63,.63,1.57,2.02,.055,.37),lo(e.painted,n,.055,M-.63,M+.63,1.57,2.02),lo(e.terra,n,.37,M-.657,M-.63,1.546,2.02),lo(e.terra,n,.37,M+.63,M+.657,1.546,2.02),lo(e.terra,n,.37,M-.63,M+.63,1.546,1.57),b(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[M-.564,M+.564,1.858,1.925],[M-.563,M+.563,1.882,1.925]);for(const S of[-.474,.438])b(e.painted,S,S+.036,1.822,1.929,1.403,2.486);b(e.painted,-.438,.438,1.823,1.927,2.429,2.487),lo(e.painted,n,2.429,M-.438,M+.438,1.823,1.925),lo(e.terra,n,1.365,M-.475,M+.475,1.805,1.925),lo(e.stucco,n,1.81,M-.565,M+.565,2.04,2.415),r(e.painted,2.485,2.585,[M-.6,M+.6,1.79,2.41],[M-.565,M+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){b(e.ironG,-.557,.557,1.606,1.629,S,S+.018),lo(e.ironG,n,S,M-.557,M+.557,1.606,1.629);for(const k of[-.548,.548])b(e.ironG,k-.01,k+.01,1.615,1.932,S,S+.018),lo(e.ironG,n,S,M+k-.01,M+k+.01,1.629,1.925)}const y=(S,k,T)=>{const[P,z]=J(n,M+S,k);return[P,T,z]};for(let S=0;S<11;S++){const k=(S-5)*.109,T=S%2===1,P=(H,ee)=>{const re=T?20:1,Y=(Q,he)=>{const me=Math.PI*(4*Q/re+he/2+.25);return y(k+.013*Math.cos(me),1.608+.013*Math.sin(me),H+(ee-H)*Q/re)};for(let Q=0;Q<re;Q++)for(let he=0;he<4;he++)e.ironG.quad(Y(Q,he),Y(Q+1,he),Y(Q+1,he+1),Y(Q,he+1))},z=.013*Math.SQRT1_2;if(e.ironG.horizontal(f0(n,M+k-z,M+k+z,1.608-z,1.608+z),2.409),!T){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const D=(H,ee,re)=>{const Y=Math.PI*H/8;return y(k+(.045+ee)*Math.cos(Y),re,1.59+(.069+ee)*Math.sin(Y))};for(let H=0;H<16;H++){for(const ee of[1.598,1.618]){const re=ee===1.618?H:H+1,Y=2*H+1-re;e.ironG.quad(D(re,.008,ee),D(Y,.008,ee),D(Y,-.008,ee),D(re,-.008,ee))}for(const ee of[-.008,.008]){const re=ee<0?H:H+1,Y=2*H+1-re;e.ironG.quad(D(re,ee,1.618),D(Y,ee,1.618),D(Y,ee,1.598),D(re,ee,1.598))}}}G2(e),_2(e),D2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function j2(e,o){const s=new Ot,n=(a,h,f,i,l,c)=>{const[u,p]=J(o,Pa+a,(f+i)/2);s.obox(u,p,o.ax,o.az,h,i-f,l,c)};s.seed=-3,n(0,1.314,1.546,2.02,.37,.405),s.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){s.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const f=Pa+a;h>1.404&&lo(s,o,h,f-.172,f+.172,1.852,1.896)}for(const h of[0,1])for(let f=0;f<15;f++){s.seed=1+f+15*h+(a>0?30:0);const i=1.4595+.486*h+.0287*f,l=(u,p,m)=>{const[v,x]=J(o,Pa+a+u*.174,1.859+p);return[v,i+m,x]},c=(u,p,m,v)=>s.quad(l(1,u,p),l(-1,u,p),l(-1,m,v),l(1,m,v));c(0,0,0,.005),c(0,.005,.0025,.0075),c(.0025,.0075,.041,.025),c(.041,.0175,0,0)}}const t=o0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Pa};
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
  // IMG_2461. A cooler return from the open lane reaches the timber
  // between the projecting blades. The slat lips already receive a
  // stronger return than the backing. Keep the relief at the stiles.
  float sky = uBounce*smoothstep(.19,.64,uSunDir.y)
    *(.77+.23*smoothstep(1.44,2.28,wp.y));
  bool backing = vPSeed < -.5;
  float recess = backing ? 1. : (slat ? 1.-edge : .18);
  // Provisional faded stain in diffuse daylight. The shared bay
  // lighting also reads ao on the slats, so limit the leading edge.
  s.albedo *= 1.+sky*(vec3(.16,.32,.55)+vec3(.40,.48,.61)*recess);
  s.ao *= 1.+sky*(backing ? .95 : .17+.38*recess);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),r=new Kt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function W2(e,o){const{from:s,to:n}=no.lane,t=b0(s,[n[0]-s[0],n[1]-s[1]]);j2(e,t),q2(e);const r=(k,T,P)=>{const[z,D]=J(t,k,T);return new W(z,P,D)},a=Te(2461),h=new Ot,f=[],i=[],l=new W(0,1,0),c=(k,T,P,z)=>{const D=T.clone().sub(k).normalize(),H=new W(-t.cx,0,-t.cz).cross(D).normalize(),ee=D.clone().cross(H),re=(he,me,we)=>{const N=we*Math.PI/3;return he.clone().addScaledVector(H,me*Math.cos(N)).addScaledVector(ee,me*Math.sin(N)).toArray()},Y=k.clone().addScaledVector(D,-P*.55),Q=T.clone().addScaledVector(D,z*.55);for(let he=0;he<6;he++)h.quad(re(Y,P,he),re(Y,P,he+1),re(Q,z,he+1),re(Q,z,he))},u=(k,T,P=!1)=>{c(k,T,.007,.002);for(let z=0;z<9;z++){const D=k.clone().lerp(T,.2+.1*z),H=z*2.4+a()*.5,ee=new W(Math.cos(H),a()-(P?.87:.53),Math.sin(H)).normalize(),re=new fs().setFromUnitVectors(l,ee);re.multiply(new fs().setFromAxisAngle(l,a()*Math.PI));const Y=P?.072+.057*a():.061+.047*a();f.push(new U0().compose(D,re,new W(Y,Y,Y))),i.push((P?new tt(.046,.064,.031):new tt(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},p=(k,T,P)=>{const z=new Hs(k),D=6*(k.length-1),H=z.getPoints(D),ee=new W(-t.cx,0,-t.cz),re=H.map((Y,Q)=>{const he=z.getTangent(Q/D),me=ee.clone().cross(he).normalize(),we=he.clone().cross(me),N=Nt.lerp(T,P,Q/D)*(1+.06*Math.cos(1.2*Q));return Array.from({length:10},(ce,pe)=>{const je=pe*Math.PI/5+.016*Q,Ye=N*(1+.09*Math.cos(3*je+.13*Q));return Y.clone().addScaledVector(me,Ye*Math.cos(je)).addScaledVector(we,Ye*Math.sin(je)).toArray()})});for(let Y=1;Y<re.length;Y++){const Q=re[Y-1],he=re[Y];for(let me=0;me<10;me++)h.quad(Q[me],Q[(me+1)%10],he[(me+1)%10],he[me])}for(const Y of[0,D]){const Q=z.getTangent(Y/D).multiplyScalar(Y?1:-1).toArray(),he=h.vertex(H[Y].toArray(),Q,0,0),me=re[Y].map(we=>h.vertex(we,Q,we[0],we[2]));for(let we=0;we<10;we++){const N=(we+1)%10;h.tri(he,me[Y?we:N],me[Y?N:we])}}return H},m=r(28.264,1.861,.961),v=p([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),m,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[p([m,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),p([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),p([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),p([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],M=(k,T)=>{const P=k.clone().add(T),[z,D]=ut(t,P.x,P.z);u(k,r(Math.min(z,28.31-.035*Math.sin(7*P.y)**2),Math.min(D,1.759),P.y),!0)};for(const k of x)for(let T=0;T<7;T++){const P=k[Math.round((k.length-1)*(.46+.089*T))],z=new W((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);M(P,z.addScaledVector(new W(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const T=18.65+.1*k,P=Math.max(1.04,1.32-.341*(T-18.55)),z=r(T,P,.15),D=r(T,P,.35+a()*.09);c(z,D,.016,.011);for(let H=0;H<11;H++){const ee=H*2.4+a()*.3,re=r(T+.105*Math.cos(ee),P+.15*Math.sin(ee),.43+a()*.21);u(z.clone().lerp(D,.35+.065*H),re)}}for(const k of[v[13],v[16],v[36],v[47],x[0][16],x[0][21],x[0][24],x[1][12],x[2][14],x[2][22],x[3][14],x[4][10]])for(const T of[-.085,.093])M(k,new W(.17*(a()-.5),.24*a()-.113,T));const b=new qo;b.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const y=new d1(b,o.leaves,f.length);f.forEach((k,T)=>{y.setMatrixAt(T,k),y.setColorAt(T,i[T])});const S=new Kt(h.build(),Ca(new tt(.2,.15,.11),"elena-fork-bark"));S.name="elena-grille-cane",y.name="elena-grille-leaves";for(const k of[S,y])k.castShadow=k.receiveShadow=!0,e.add(k)}function L2(e,o){const s=Te(2446),n=o(e.bark),t=o(o0({key:"e1-garden",params:{side:Bo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=g1(s,.65,(u,p,m,v,x)=>D0(n,u,p,m,v,x),(u,p,m,v,x,M,b)=>{const y=new W(-Math.sin(p),0,Math.cos(p)).multiplyScalar(v*.5),S=u.clone().add(new W(Math.cos(p)*m,x-M,Math.sin(p)*m)),k=u.clone().lerp(S,.48);k.y+=M*.26,t.seed=b,t.quad(ho(u),ho(k.clone().add(y)),ho(S),ho(k.sub(y)))}),{pollardedTree:a,floweringShrub:h,lantern:f}=S1.furtherNorthLawn,i=qt(a.s,a.o,h0+1.78);D0(n,qt(a.s,a.o,h0),i,.21,.16,9);for(let u=0;u<7;u++){const p=qt(a.s+.48*Math.cos(u*2.4),a.o+.46*Math.sin(u*2.4),h0+2.25+s()*.44);D0(n,i,p,.11,.064,8),r.shrub(p,u,.42,.21)}r.shrub(qt(h.s,h.o,h0),h.s,h.height,h.radius,1.2);for(const u of[-1,1])r.climber(qt(104.2+u*.83,-4.35,h0),qt(104.2+u*.76,-4.38,1.43),qt(104.2+u*1.63,-4.39,1.83),1.25);const l=o(e.ironGreen);D0(l,qt(f.s,f.o,h0),qt(f.s,f.o,f.height+h0),.048,.033,10),D0(l,qt(f.s,f.o,f.height+h0),qt(f.s,f.o,f.height+h0+.08),.09,.2,8),D0(o(e.ceramicWhite),qt(f.s,f.o,f.height+h0+.08),qt(f.s,f.o,f.height+h0+.35),.15,.21,8),D0(l,qt(f.s,f.o,f.height+h0+.35),qt(f.s,f.o,f.height+h0+.55),.26,.017,8);const c=o(e.timberGreen);for(const u of S1.candelabraCacti.items){const p=qt(u.s,u.o,.88);D0(n,qt(u.s,u.o,-.36),p,u.trunkRadius,u.trunkRadius*.68,9);for(let m=0;m<22;m++){const v=m*2.4,x=(.12+.32*s())*u.spread,M=u.s+Math.cos(v)*x,b=u.o+Math.sin(v)*x*.68,y=qt(M,b,1.5+s()*.61),S=qt(M,b,u.height-.9*s());D0(c,p,y,.105,.086,6),D0(c,y,S,.091,.045,6);const k=qt(M+.19*Math.cos(v),b+.19*Math.sin(v),y.y+.35);D0(c,y,k,.071,.056,6),D0(c,k,qt(M+.19*Math.cos(v),b+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return r}const R2=()=>o0({key:"e1-clay",surface:ir+`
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
}`});function F2(e,o){const s=new Co;s.name="E1";const n=new Map;function t(m){return n.has(m)||n.set(m,new Ot),n.get(m)}function r(m,v,x){const[M,b]=bo(m,v);return[M,x,b]}function a(m,v,x,M,b,y,S,k=S){Vo(t(m),[r(v,M,S),r(v,b,S),r(x,b,k),r(x,M,k)],0,y)}const h=t(o),f=[[sa,0],[sa+.5,-.012],[90.8,-.012],[93.1,h0-.014],[128,h0-.014],[130,0]];for(let m=1;m<f.length;m++){const[v,x]=f[m-1],[M,b]=f[m];h.quad(r(v,-6,0),r(v,-5,x),r(M,-5,b),r(M,-6,0)),h.quad(r(v,-5,x),r(v,2,x),r(M,2,b),r(M,-5,b)),h.quad(r(v,2,x),r(v,3,0),r(M,3,0),r(M,2,b))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const i=R2();a(i,sa,ba,-.95,.95,-.4,0),a(i,ba,Ea,ya,.95,-.4,0,h0);for(const[m,v]of[ba,Ws[1],Ws[0]].entries()){const x=[Ws[1],Ws[0],Ea][m],M=Qs((v+x)/2,-.4);a(e.stucco,v,x,-.95,ya,-.4,M-.032);const b=m===2?x:x-.085;a(i,v,b,-.95,ya,M-.032,M),b<x&&a(e.junctionStone,b,x,-.95,ya,M-.032,M)}a(i,Ea,96.6,-.95,.95,-.4,h0),a(i,94.6,96.6,-2,-.95,-.4,h0),a(i,96.6,128,-.95,.95,-.4,h0),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,h0);const l=Pn.gardenWall;a(e.stucco,...Ks(l.s),-4.76,-4.54,-.4,h0+l.heightStart,h0+l.heightEnd),a(e.stucco,...Ks(l.s),-4.23,-4.07,-.4,h0+.15,h0+.38),a(e.stucco,sa,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Qs(93,.6));for(const m of[83.5,90]){a(e.timberDark,m-.47,m+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(e.timber,m-.45+v*.114,m-.344+v*.114,1.18,1.21,.02,1.86)}for(let m=0;m<24;m++){const v=l.door.s-.575+m*.048,x=M=>Math.sqrt(Math.max(0,M*M-(v+.024-l.door.s)**2));a(e.painted,v,v+.048,-4.55,-4.46,h0,h0+1.58+x(.58)),Math.abs(v+.024-l.door.s)<.46&&a(e.timberDark,v,v+.047,-4.47,-4.44,h0,h0+1.49+x(.46))}const c=L2(e,t);for(const m of Q1.planters){const[v,x]=m.s;if(v<71||x>yn)continue;const[M,b]=[...m.o].sort((k,T)=>k-T),y=k=>Math.max(Qs(k,M),Qs(k,b),Qs(k,.5))+m.height,S=[v,ba,...Ws.slice().reverse(),x].filter(k=>k>=v&&k<=x);for(let k=1;k<S.length;k++){const T=S[k-1],P=S[k];a(e.painted,T,P,M,b,-.4,y(T),y(P));const z=Math.min(.055,(b-M)*.2);a(e.soil,T+.025,P-.025,M+z,b-z,-.38,y(T)+.006,y(P)+.006);const D=m.height>.3||m.id==="cervantes-alberto-corner-bed";D&&m.coping!=="brick"&&a(e.foliageCore,T+.008,P-.008,M+.074,b-.074,Math.min(y(T),y(P)),y(T)+.89,y(P)+.89);const H=Math.ceil((P-T)/.5);for(let ee=0;ee<H;ee++){const re=(ee+.5)/H,Y=T+(P-T)*re,Q=qt(Y,(M+b)/2,y(T)*(1-re)+y(P)*re);c.shrub(Q,Y,m.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(b-M)*.4),D?0:1.25)}}m.coping==="brick"&&a(e.terracotta,v,x,M-.015,M+.135,y(v),y(v)+.038)}const u=Pn.seatPillar;a(e.stucco,...Ks(u.s),-1.8,-.95,-.4,h0+u.seatHeight),a(e.stucco,...Ks(u.s),-1.8,-1.37,h0+u.seatHeight,h0+u.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,h0+u.pillarHeight,h0+u.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,h0+.54,h0+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,h0+.57,h0+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,h0+1.15,h0+1.36);const p=Pn.brickSteps;for(let m=0;m<p.risers;m++){const v=-.95-m*.28,x=h0+p.totalRise*(m+1)/p.risers;a(e.painted,...Ks(p.s),v-.28,v,-.4,x-.036);for(let M=0;M<6;M++){const b=p.s[0]+M*.126;a(e.terracotta,b,b+.124,v-.28,v+.015,x-.036,x)}}a(e.terracotta,...Ks(p.s),-2.18,-1.79,-.4,h0+p.totalRise);for(const[m,v]of n){const x=new Kt(v.build(),m);x.receiveShadow=!0,x.castShadow=m!==o,x.name="E1-"+m.name,s.add(x)}return s}function Ks(e){return[e[0],e[1]]}function N2({x0:e,x1:o,z0:s,z1:n}){const t=new ts([[e,-n],[e,-s],[o,-s],[o,-n]].map(([r,a])=>new H0(r,a)));return t.holes.push(new sr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[h,f]=bo(r,a);return new H0(h,-f)}))),new di(t).rotateX(-Math.PI/2)}function V2(e){const o=new Co;o.name="D2";const s=o0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function t(b){return n.has(b)||n.set(b,new Ot),n.get(b)}function r(b,y,S=Ms(b)){const[k,T]=Bs(b,y);return[k,S,T]}const a=[[-70,2],[-2,2],[...ys(...bo(2,-1.03))],[...ys(...bo(2,1.03))],[2,6.49],[44,6.49],[...ys(...ss(0,-1))],[...ys(...ss(0,1))],[...ys(...ss(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[y,S]=a[b-1],[k,T]=a[b];t(s).quadUV(r(y,-2.4),r(k,-2.4),r(k,T),r(y,S),[y,-2.4],[k,-2.4],[k,T],[y,S]),t(e.stucco).quad(r(y,S),r(k,T),r(k,T,0),r(y,S,0))}function h(b,y,S,k,T,P,z){const[D,H]=Bs((y+S)/2,(k+T)/2);t(b).obox(D,H,cn.ax,cn.az,S-y,T-k,P,z)}for(let b=-70;b<105;b++){const y=Ms(b);h(e.painted,b,b+1,-2.46,-2.19,0,y+.12),h(e.stucco,b,b+1,-2.65,-2.4,y+.1,y+.42),h(e.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),y+.4,y+1.96+.05*Math.sin(b))}const f=Te(2269),i=new d1(new $o(1,1),e.foliageCore,352),l=new ui;for(let b=0;b<16;b++){const y=-64+b*11+f()*3,S=6+f()*5;h(e.bark,y-.17,y+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const T=k*2.4,[P,z]=Bs(y+Math.min(2.4,k*.23)*Math.sin(T),-5.6+Math.min(2.4,k*.23)*Math.cos(T));l.position.set(P,S-1.6+f()*3.6,z),l.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),l.rotation.set(.22*f(),T,.33*f()),l.updateMatrix(),i.setMatrixAt(b*22+k,l.matrix)}}i.name="D2-west-screen",i.castShadow=i.receiveShadow=!0,o.add(i);for(const[b,y]of[[-160,-24],[50,180]])t(e.lawn).quad(r(b,-35,-.12),r(y,-35,-.12),r(y,48,-.12),r(b,48,-.12));for(const[b,y]of[[-70,-2],[51,105]])t(e.lawn).quad(r(b,2),r(y,2),r(y,6.5),r(b,6.5));for(const b of[-69,103])h(e.lawn,b-1,b+1,2,14,0,.78),h(e.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const y=Ms(b);if(h(e.painted,b,b+1,6.46,6.58,0,y+.1),b>=3&&b<40){const S=k=>Ms(k)-.23*Wa((35.5-k)/16,0,1);Vo(t(e.lawn),[r(b,6.58,y+.04),r(b+1,6.58,Ms(b+1)+.04),r(b+1,9.1,S(b+1)),r(b,9.1,S(b))],0,0)}}for(const[b,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=ys(b,y),k=6.78,T=Ms(S);h(e.stucco,S-.14,S+.14,k-.14,k+.14,T-.04,T+.052);const P=(z,D,H,ee)=>h(z,S-D,S+D,k-D,k+D,T+H,T+ee);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const z of[-.14,.14])for(const D of[-.14,.14])h(e.ironBlack,S+z-.013,S+z+.013,k+D-.013,k+D+.013,T+2.72,T+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const y=(D,H,ee)=>{const[re,Y]=bo(D,H*b);return[re,ee,Y]},S=b<0?-2:2,k=y(2,1.08,.87),T=y(6.4,1.1,.94),P=r(S,6.49,.89),z=r(S,2,.87);if(b>0){const D=y(6.4,2.22,.938);Vo(t(e.lawn),[k,P,D,T],0,0)}else Vo(t(e.lawn),[z,k,T,P],0,0)}const[c,u]=ms,p=t(Ar());function m(b,y,S=dr(b,y)){const[k,T]=ss(b,y);return[k,S,T]}const v=t(e.painted),x=t(Tr()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<M.length;b++){const y=M[b-1],S=M[b],k=ln(y),T=ln(S);if(p.quadUV(m(k,y),m(T,S),m(u,S),m(u,y),[k,y],[T,S],[u,S],[u,y]),S<=3.6){const P=(z,D)=>m(z,D,.88-.001*z);x.quad(P(fa,y),P(fa,S),P(T,S),b===1?P(T,S):P(k,y))}for(const[P,z]of[[k-.1,T-.1],[u,u]]){const D=(H,ee)=>m(H,ee,.93);v.quad(D(P,y),D(z,S),D(z+.1,S),D(P+.1,y)),v.quad(m(P,y,0),m(z,S,0),D(z,S),D(P,y)),v.quad(D(P+.1,y),D(z+.1,S),m(z+.1,S,0),m(P+.1,y,0)),b===1&&v.quad(m(P,y,0),D(P,y),D(P+.1,y),m(P+.1,y,0)),b===M.length-1&&v.quad(D(z,S),m(z,S,0),m(z+.1,S,0),D(z+.1,S))}}Vo(t(e.lawn),[m(0,5.3,.41),m(0,10,.41),m(2.9,10,.41),m(2.9,5.3,.41)],0,0),Vo(t(e.lawn),[m(0,3.6,.83),m(0,5.3,.83),m(c-.1,5.3,.83),m(c-.1,3.6,.83)],0,0),t(e.stucco).quad(m(c,5.3),m(c,5.3,0),m(u,5.3,0),m(u,5.3)),x.quad(m(0,3.6,.88),m(0,3.6,0),m(c-.1,3.6,0),m(c-.1,3.6,.88)),x.quad(m(0,1,0),m(0,3.6,0),m(0,3.6,.88),m(0,1,.88));for(const[b,y]of n){const S=new Kt(y.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==s&&y!==p,o.add(S)}return o}function B2(e,o,s,n){const t=e.outline,r=t.length;function a(b,y){return t.map(([S,k],T)=>{const P=t[(T+r-1)%r],z=t[(T+1)%r],[D,H]=ps(S-b*Math.sign(z[1]-P[1]),k+b*Math.sign(z[0]-P[0]));return[D,y,H]})}const h=e.height,f=e.wall,i=h-.052,l=a(.012,0),c=a(.012,h-.04),u=a(0,h-.04),p=a(0,h),m=a(f,h),v=a(f,i);function x(b,y,S){for(let k=0;k<r;k++){const T=(k+1)%r;b.quad(y[k],S[k],S[T],y[T])}}x(o,l,c),x(s,c,u),x(s,u,p),x(s,p,m),x(o,m,v);function M(b,y,S){const k=y.map(T=>b.vertex(T,[0,S,0],T[0],T[2]));for(const[T,P,z]of gn.triangulateShape(y.map(([D,,H])=>new H0(D,H)),[]))b.tri(k[T],k[S>0?z:P],k[S>0?P:z])}return M(n,v,1),M(o,l,-1),i}function $2(e,o,s,n){const{width:t,bottom:r,height:a,projection:h,bars:f,mid:i,frame:l}=e;function c(v,x,M,b,y,S,k){const T=(P,z)=>{const[D,H]=J(l,i+P,-z);return[D,k,H]};Vo(v,[T(x,y),T(x,b),T(M,b),T(M,y)],k-S)}const u=t/2,p=h,m=r+a;c(n,-u-.07,u+.07,0,p+.035,r-.055,r),c(o,-u,u,0,.038,r,m);for(const v of[-u,0,u])c(o,v-.025,v+.025,.038,.073,r,m);for(let v=r+.045;v<m-.05;v+=.088)for(const x of[-1,1]){const M=x*u/2;c(o,M-u/2+.028,M+u/2-.028,.038,.06,v,v+.078)}for(let v=0;v<f;v++){const x=-u+v*t/(f-1);c(s,x-.012,x+.012,p-.012,p+.012,r,m)}for(const v of[-1,1]){const x=v*u;c(s,x-.012,x+.012,p/2-.012,p/2+.012,r,m);for(const M of[r+.04,r+.48,m-.1])c(s,x-.016,x+.016,.065,p-.012,M,M+.03)}for(const v of[r+.04,r+.48,m-.1])c(s,-u-.025,u+.025,p+.012,p+.04,v,v+.03)}function U2(e,o){const s=new Co;s.name="MP2";const n=new Map;function t(l){return n.has(l)||n.set(l,new Ot),n.get(l)}const r=new Ot,a=t("bark");function h(l,c,u,p,m,v,x){const M=new W(Math.cos(c),0,Math.sin(c)),b=new W(-M.z,0,M.x);r.seed=x;const y=(S,k)=>ho(l.clone().addScaledVector(M,u*S).addScaledVector(b,p*k).add(new W(0,m*S-v*S*S-.26*p*Math.abs(k),0)));for(const S of[-1,1])r.quad(y(0,0),y(.48,0),y(.48,S),y(0,S*.03)),r.quad(y(.48,0),y(1,0),y(1,S*.035),y(.48,S))}for(const l of Li){const c=B2(l,t("stucco"),t("coping"),t("soilMound")),u=l.planting;for(let p=0,m=u.along[0];m<=u.along[1]+1e-6;m+=u.spacing,p++){const v=Te(hs(l.id+"-"+p)),[x,M]=ps(m,u.across),b=new W(x,c-.009,M);if(u.kind==="mixed"&&p%2)for(let y=0;y<30;y++)h(b,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=g1(v,o,(k,T,P,z,D)=>D0(a,k,T,P,z,D),h),S=u.scale*(l.id==="south-lane-right-far-bed"&&p===0?.42:.68);y.shrub(b,v()*6.28,u.scale*u.heightScale*(.93+.16*v()),S)}}}for(const l of hr)$2(l,t("timberDark"),t("ironBlack"),t("terracotta"));const f=o0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=Bo;function i(l,c,u){const p=new Kt(c.build(),u);p.name="MP2-"+l,p.castShadow=p.receiveShadow=!0,s.add(p)}i("leaves",r,f);for(const[l,c]of n)i(l,c,e[l]);return s.userData.dispose=()=>{s.removeFromParent();for(const l of s.children)l instanceof Kt&&l.geometry.dispose();f.dispose()},s}const s1=.026,qr=46,Es=qr*s1/2;function H2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const n=s.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const t=new wn(s);t.colorSpace=u1;const r=ja(t,new tt(.95,.94,.89),"W1-letters"),a=[],h=[],f=[];let i=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){i-=.09;continue}n.fillText(p,(l+.5)*116,149,88),o("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[v,x]of[[0,1],[1,1],[0,0],[1,0]])a.push(...ho(qt(i+(.5-v)*.079,.968,2.063+(x-.5)*.167))),h.push((l+v)*116/1536,x);const m=l*4;f.push(m,m+2,m+1,m+2,m+3,m+1),i-=.085,l++}const c=new qo;c.setAttribute("position",new G0(a,3)),c.setAttribute("uv",new G0(h,2)),c.setAttribute("aSeed",new G0(new Array(a.length/3).fill(0),1)),c.setIndex(f),c.computeVertexNormals(),r.side=Bo;const u=new Kt(c,r);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function O2(e,o,s,n){const t=s("ironBlack"),r=s("ironGreen");function a(i,l,c,u){const p=u/2;o("lanternPane",i-p*.82,i+p*.82,l-p*.82,l+p*.82,c,c+u*1.32);for(const v of[-1,1])for(const x of[-1,1]){const M=qt(i+v*p*.78,l+x*p*.78,c),b=qt(i+v*p,l+x*p,c+u*1.35);D0(t,M,b,.01),D0(t,b,qt(i,l,c+u*1.87),.018)}o("ironBlack",i-p*.86,i+p*.86,l-p*.86,l+p*.86,c-.014,c+.014),o("ironBlack",i-p*1.15,i+p*1.15,l-p*1.15,l+p*1.15,c+u*1.31,c+u*1.36);const m=(v,x,M)=>ho(qt(i+(v===0||v===3?-x:x),l+(v<2?-x:x),c+u*M));for(let v=0;v<4;v++){const x=(v+1)%4;t.quad(m(x,p*1.15,1.36),m(v,p*1.15,1.36),m(v,.018,1.86),m(x,.018,1.86))}D0(t,qt(i,l,c+u*1.72),qt(i,l,c+u*2.07),.035,.012)}function h(i,l,c,u,p){const m=i-c/2,v=i+c/2;o("painted",m-.055,v+.055,l-.19,l+.08,u-.19,u),o("terracotta",m-.05,v+.05,l-.205,l+.12,u,u+.032),o("painted",m-.07,v+.07,l-.18,l+.08,p,p+.085),o("painted",m-.105,v+.105,l-.21,l+.04,p+.085,p+.14);const x=Math.round(c/.109);for(let M=0;M<=x;M++){const b=m+M*c/x;o("ironGreen",b-.009,b+.009,l-.169,l-.15,u+.03,p)}for(const M of[u+.08,u+.48,u+.56,p-.55,p-.47,p-.04]){o("ironGreen",m-.012,v+.012,l-.178,l-.153,M,M+.021);for(const b of[m,v])o("ironGreen",b-.011,b+.011,l-.16,l+.06,M,M+.021)}}n.forEach(({s:i,face:l,width:c,sill:u,head:p},m)=>{if(m)for(const x of[-1,1]){const M=i+x*c*.25;o("timberBench",M-c*.245,M+c*.245,l+.077,l+.122,u,p);for(const b of[-1,1]){const y=M+b*(c*.25-.032);o("timberDark",y-.029,y+.029,l+.047,l+.079,u,p)}for(let b=u+.09;b<p-.05;b+=.055)o("timberDark",M-c*.25+.061,M+c*.25-.061,l+.064,l+.08,b,b+.043)}if(!m){o("timberBench",i-.405,i+.405,l+.092,l+.122,u,p),o("timber",i-.322,i+.322,l+.07,l+.092,u+.092,p-.1),o("timberBench",i-.295,i+.295,l+.062,l+.07,u+.123,p-.128);for(const M of[-1,1]){const b=i+M*.37;o("timberDark",b-.036,b+.036,l+.035,l+.1,u,p)}for(let M=0;M<48;M++){const b=i-.48+M*.02;o("painted",b,b+.02,l-.064,l+.014,u-.15-.045*Math.sin(Math.PI*(M%12)/12),u)}o("terracotta",i-.5,i+.5,l-.052,l+.119,u-.044,u+.011);for(const M of[-1,1]){const b=i+M*(c/2+.055);o("painted",b-.055,b+.055,l-.047,l+.02,u-.14,p+.043)}const x=[[i-Es,p]];for(let M=0;M<qr;M++){const b=M*s1-Es,y=i+((M+1)*s1-Es),S=2.59+.122*Math.cos(5.1*b);x.push([i+b,S],[y,S]),o("painted",i+b,y,.804,1.32,S-.006,S+.065),o("coping",i+b,y,.846,.99,S-.043,S-.005)}x.push([i+Es,p]),t1(s("stucco"),Ns,.985,1.26,x);return}o("stucco",i-c/2,i+c/2,l,l+.047,u,u+.49),o("stucco",i-c/2,i+c/2,l,l+.047,p-.23,p),o("terracotta",i-c/2,i+c/2,l-.02,l+.06,u+.49,u+.515),o("stucco",i-c/2-.035,i+c/2+.035,l-.148,l+.005,0,u-.19),o("painted",i-c/2-.05,i+c/2+.05,l-.175,l-.14,0,.756),h(i,l,c,u,p),o("timberDark",i-.48,i+.48,l-.011,l+.025,4.18,5.54),h(i,l,.96,4.18,5.54);const v=i+.99;o("ironBlack",v-.05,v+.05,l-.045,l+.02,2.42,2.86),D0(t,qt(v,l,2.56),qt(v,l-.45,2.56),.017);for(let x=0;x<22;x++){const M=b=>qt(v,l-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));D0(t,M(x*.237),M((x+1)*.237),.008)}for(const x of[.093,.303]){const M=b=>qt(v,l-x+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)D0(t,M(.3*b),M(.3*(b+1)),.006)}a(v,l-.44,2.565,.225)}),H2(e,o);for(const[i,l,c]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",i,l,c-.032,c,3.52,3.6),o("stucco",i,l,c-.12,1.93,6.23,6.36),o("coping",i,l,c-.19,c-.12,6.29,6.36);const u=Math.ceil((l-i)/.166);for(let p=0;p<u;p++){const m=i+(p+.5)*(l-i)/u;D0(s("roof"),qt(m,c-.2,6.39),qt(m,1.95,6.54),.083,.071,10)}}D0(s("painted"),qt(19.63,1.046,.59),qt(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),D0(r,qt(19.63,1.046,i),qt(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const l=-1.93+i*.031,c=2.02+.14*Math.sin(i*Math.PI/30);o("stucco",8.84,9.16,l,l+.031,1.97,c),o("painted",8.8,9.2,l,l+.031,c-.01,c+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),D0(r,qt(9.58,-1.88,1.05),qt(9.58,-1.88,3.58),.057,.034,10),D0(r,qt(9.58,-1.88,1.05),qt(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const l=-.905+i*.0314;o("steel",10.046,10.152,l,l+.006,.577,.581)}for(let i=0;i<3;i++)for(let l=0;l<2;l++)o("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function f(i,l,c,u,p,m){const v=(b,y)=>ho(qt(b,y,oa(b)+m)),x=[v(l,u),v(l,p),v(c,p),v(c,u)];s(i).quad(x[0],x[1],x[2],x[3]);const M=m<=.005?m+.001:m-.0049;for(let b=0;b<4;b++){const y=x[b],S=x[(b+1)%4];s(i).quad([y[0],y[1]-M,y[2]],[S[0],S[1]-M,S[2]],S,y)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)f("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,l,c,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-u/2,m=l+u/2,v=i-c/2,x=i+c/2;if(f("ironBlack",v,x,p,m,.003),f(i<15?"coping":"ironGreen",v+.012,x-.012,p+.012,m-.012,.005),i>15){for(let M=p+.025;M<m-.018;M+=.016)f("ironBlack",v+.018,x-.018,M,M+.005,.0065);if(i<29)for(let M=v+.025;M<x-.018;M+=.022)f("ironBlack",M,M+.004,p+.018,m-.018,.0075);for(const M of[-.019,.019])f("ironBlack",i-.01,i+.01,l+M-.015,l+M+.015,.009)}else f("ironBlack",i-.013,i+.013,l-.011,l+.011,.007)}}const U1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Y2(e,o){const s=new Co;s.name="W1";const n=new Map;function t(m){return n.has(m)||n.set(m,new Ot),n.get(m)}const r=(m,v,x)=>{const[M,b]=m===bn?p1(v):bo(m,v);return[M,x,b]},a=(m,v,x,M,b,y,S)=>{if(m==="coping"){Vo(t(m),[r(v,M,S),r(v,b,S),r(x,b,S),r(x,M,S)],S-y);return}const[k,T]=bo((v+x)/2,(M+b)/2);y>0&&t(m).quad(r(v,M,y),r(x,M,y),r(x,b,y),r(v,b,y)),t(m).obox(k,T,Ns.ax,Ns.az,x-v,b-M,y,S)};function h(m,v,x,M=!0){const b=new Kt(v.build(),x);b.name=m,b.receiveShadow=!0,b.castShadow=M,s.add(b)}const f=new Ot;for(let m=1;m<ra.length;m++){const[v,x]=ra[m-1],[M,b]=ra[m],y=m===4?1.12:1.03;f.quad(r(v,-y,x),r(v,y,x),r(M,y,b),r(M,-y,b));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=y*S,T=[r(v,k,0),r(M,k,0),r(M,k,b),r(v,k,x)];S<0&&T.reverse(),t("stucco").quad(T[0],T[1],T[2],T[3])}}const i=t("stucco");f.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(m,v,x,M){i.quad(r(m,v,0),r(m,x,0),r(m,x,M),r(m,v,M))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const m of[-1,1]){const v=m<0?-1.08:.99,x=v+.09,M=t("painted"),b=oa(2)+.023,y=oa(6.4)+.023;M.quad(r(2,v,b),r(2,x,b),r(6.4,x,y),r(6.4,v,y));for(const[S,k,T]of[[2,6.4,x],[6.4,2,v]])M.quad(r(S,T,0),r(k,T,0),r(k,T,oa(k)+.023),r(S,T,oa(S)+.023));M.quad(r(2,v,0),r(2,x,0),r(2,x,b),r(2,v,b)),M.quad(r(6.4,x,0),r(6.4,v,0),r(6.4,v,y),r(6.4,x,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const c=(m,v,x,M)=>({left:bo(m,v),right:bo(m,x),base:0,top:M});F1(t("painted"),[c(11.5,-.99,-.91,.707),c(24.95,-.99,-.91,.707),c(25.78,-.878,-.758,.8)]),F1(t("soil"),[c(11.5,-1.9,-.94,.69),c(24.95,-1.9,-.94,.69),c(25.78,-1.9,-.82,.69),c(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(m,v,x,M){const{s:b,face:y,width:S,sill:k,head:T}=U1[m],P=b-S/2,z=b+S/2,D=m===0?1.26:1.91;m===0?t1(t("stucco"),Ns,y,D,[[v,0],[x,0],[x,M],[b+Es,M],[b+Es,T],[z,T],[z,k],[P,k],[P,T],[b-Es,T],[b-Es,M],[v,M]]):t1(t("stucco"),Ns,y,D,[[v,0],[x,0],[x,M],[v,M]],[[[P,k],[z,k],[z,T],[P,T]]]),a("timberDark",P,z,y+.12,y+.18,k,T),m&&a("painted",v,x,y-.05,y,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new Kt(new ko(.48,1.05,Ps.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(Ps.x,Ps.soil/2,Ps.z),p.receiveShadow=!0,s.add(p),O2(s,a,t,U1),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(m=>{var v;m instanceof Kt&&(m.geometry.dispose(),(m.name.startsWith("banana-")||m.name==="W1-sign")&&((v=m.material.map)==null||v.dispose(),m.material.dispose()))})};for(const[m,v]of n)h("W1-"+m,v,e[m]);return s}const Cs=.051;function X2(e){const o=new Co;o.name="Eva-steps",o.position.set(Do.ox,0,Do.oz),o.rotation.y=Math.atan2(-Do.az,Do.ax);const s=new Ot,n=new Ot,[t,r]=d0.across;d0.risers.forEach((f,i)=>{const l=d0.risers[i+1]??d0.end,c=.5*(i+1)/d0.risers.length,u=c-Cs;s.box(f,0,t,l,u,r),n.box(f,u,t,f+Cs,c,r),n.quad([f+Cs,u,t],[f+Cs,c,t],[l,c,t],[l,u,t]),n.quad([l,u,r],[l,c,r],[f+Cs,c,r],[f+Cs,u,r]),n.quad([l,u,t],[l,c,t],[l,c,r],[l,u,r])});function a(f,i,l){const c=(v,x)=>s.vertex([v,x,f],[0,0,l],v,x),u=c(0,0),p=c(i,0),m=c(i,.5*i/d0.end);s.tri(u,l>0?p:m,l>0?m:p)}a(-.64,d0.end,-1),a(t,d0.risers[0],1);for(const[f,i]of[[-1.05,-.64],[r,1.05]])s.quad([d0.end,0,f],[d0.end,0,i],[d0.end,.5,i],[d0.end,.5,f]);const h=o0({key:"eva-stone",surface:`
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
}`});for(const f of[new Kt(s.build(),e.painted),new Kt(n.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const pn=$n.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),K2="elena-south-lawn-west-wall",js=(e,o)=>b0(e,[o[0]-e[0],o[1]-e[1]]),nn=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function xs(e){return(o,s,n,t,r,a,h)=>{const[f,i]=J(e,(s+n)/2,(t+r)/2);o.obox(f,i,e.ax,e.az,Math.abs(n-s),Math.abs(r-t),a,h)}}function Rn(e,o,s,n){for(let t=1;t<o.length;t++){const r=o[t-1],a=o[t];xs(js(r,a))(e,-.012,nn(r,a)+.012,-s/2,s/2,0,n)}}function Fn(e,o,s,n,t=!1,r=!1,a){const h=s/2,f=Math.min(.02,h*.68),i=o.map(([p,m])=>new H0(p,m)),l=[],c=(p,m,v=0)=>{const x=[];a!==void 0&&(v=Math.max(v,a-n));const M=(b,y,S,k)=>x.push(e.vertex([p.x-m.y*b,y>0?y+v:0,p.y+m.x*b],[-m.y*S,k,m.x*S],b,y));M(-h,0,-1,0);for(const b of[-1,1])for(let y=0;y<=5;y++){const S=(b<0?y:5-y)*Math.PI/10;M(b*(h-f+f*Math.cos(S)),n-f+f*Math.sin(S),b*Math.cos(S),Math.sin(S))}M(h,0,1,0),l.push(x)},u=i.length;i.forEach((p,m)=>{const v=p.clone().sub(i[(m+u-1)%u]).normalize(),x=i[(m+1)%u].clone().sub(p).normalize();if(!t&&(m===0||m===u-1)){if(c(p,m===0?x:v,r&&m===0?i0:0),r&&m===0){const k=ut(mt,p.x,p.y)[0],T=x.x*mt.ax+x.y*mt.az;c(p.clone().addScaledVector(x,(mo-k)/T),x,i0)}return}const M=Math.atan2(v.cross(x),v.dot(x));if(Math.abs(M)<.001){c(p,x);return}const b=h+.006,y=p.clone().addScaledVector(v,-b*Math.tan(Math.abs(M)/2)),S=y.clone().addScaledVector(new H0(-v.y,v.x),Math.sign(M)*b);for(let k=0;k<=10;k++){const T=M*k/10,P=y.clone().rotateAround(S,T),z=r&&m===1?i0*ut(mt,P.x,P.y)[0]/mo:0;c(P,new H0(Math.cos(v.angle()+T),Math.sin(v.angle()+T)),z)}}),t&&l.push(l[0]);for(let p=1;p<l.length;p++){const m=l[p-1],v=l[p];for(let x=1;x<m.length;x++)e.tri(m[x-1],m[x],v[x]),e.tri(m[x-1],v[x],v[x-1])}if(!t)for(const p of[l[0].slice().reverse(),l[l.length-1]]){const m=p.map(M=>e.pos.slice(M*3,M*3+3)),v=new W().subVectors(new W(...m[1]),new W(...m[0])).cross(new W().subVectors(new W(...m[m.length-1]),new W(...m[0]))).normalize(),x=m.map(M=>e.vertex(M,[v.x,v.y,v.z],0,M[1]));for(let M=2;M<x.length;M++)e.tri(x[0],x[M-1],x[M])}}function Cr(e){const o=I0.steps[0],s=.14,[n,t]=ut(e,...J(mt,0,.85)),r=o.width/2+s/2,a=o.front+s/2;return{width:s,end:n,far:t,near:a,bend:r,shoulder:n-s,start:r+.15}}function Z2(e){const{s:o,o:s}=ds.lamp,n=(r,a)=>J(to,o+r,s+a),t=(r,a,h=16,f=[0,0])=>{const i=a.map(([c,u])=>Array.from({length:h},(p,m)=>{const v=.081+(c-2.802)*.045/.333,x=(m+.5)*2*Math.PI/h,M=h===4?Math.SQRT2:1,[b,y]=n(u*M*Math.cos(x)+f[0]*v,u*M*Math.sin(x)+f[1]*v);return[b,c,y]})),l=(c,u)=>r.horizontal(i[c].map(([p,,m])=>[p,m]),a[c][0],u);l(0,!1);for(let c=1;c<i.length;c++)for(let u=0;u<h;u++){const p=(u+1)%h;r.quad(i[c-1][u],i[c][u],i[c][p],i[c-1][p])}l(i.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function J2(e,o,s,n,t){const r=new Ot;for(const vt of pn)r.horizontal(vt,.098);const a=new Kt(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,s.add(a);const h=new Ot;for(const vt of $n.borders){const s0=vt.id==="cervantes-elena-lawn-1-curb",w0=s0?[pn[0][3],...vt.points]:vt.points;Fn(h,w0,.106,.145,!1,s0)}const f=$n.regions.find(vt=>vt.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const vt of Is.planters)Fn(h,vt.ring,vt.wall,vt.height,!0);const i=b0(I0.origin,I0.along),{width:l,far:c,near:u,bend:p,shoulder:m,start:v}=Cr(i),x=.235,M=(I0.bed.height-x)*mo/i0,b=[J(mt,5.02,.85),J(mt,M,.85),J(i,m,c),J(i,v,u),J(i,p,u),J(i,p,I0.steps[0].back)];Fn(h,b,l,x,!1,!0,I0.bed.height);const y=new Kt(h.build(),o.lawnLime);y.name="elena-lawn-lime",y.receiveShadow=y.castShadow=!0,s.add(y);const S=(vt,s0,w0,Z0,a0)=>{const Y0=xs(vt),E0=s0-w0/2,L0=s0+w0/2,co=Math.sign(a0);for(let Qt=0;Qt<10;Qt++){const F=E0+w0*Qt/10;Y0(e.timberDark,F,F+w0/10-.004,a0,a0+co*.033,.07,Z0)}for(const Qt of[E0-.09,L0])Y0(e.painted,Qt,Qt+.09,a0,a0+co*.085,0,Z0+.12);Y0(e.painted,E0-.1,L0+.1,a0,a0+co*.12,Z0,Z0+.12),Y0(e.terra,E0-.04,L0+.04,a0,a0+co*.2,0,.1),Y0(e.ironB,L0-.17,L0-.08,a0+co*.03,a0+co*.094,1,1.046)};for(const vt of _a.walls.filter(s0=>s0.id.startsWith("elena-south-")))for(let s0=1;s0<vt.points.length;s0++){const w0=vt.points[s0-1],Z0=vt.points[s0],a0=js(w0,Z0),Y0=nn(w0,Z0),E0=vt.thickness/2,L0=xs(a0),co=vt.id==="elena-south-mouth-patio-wall"&&s0===1,Qt=co?.765:0,F=co?.142:0;if(co&&L0(e.painted,0,Y0,-E0,E0,0,F),L0(e.painted,Qt,Y0,-E0,E0,F,vt.height),L0(e.painted,Qt-.025,Y0+.025,-E0-.03,E0+.03,vt.height,vt.height+.065),co){const oe=E0+.03;e.painted.horizontal([J(a0,Qt-.025,-oe),J(a0,Y0+.025,-oe),J(a0,Y0+.025,oe),J(a0,Qt-.025,oe)],vt.height,!1)}for(const oe of vt.doors){const[ue]=ut(a0,oe.at[0],oe.at[1]);ue>0&&ue<Y0&&S(a0,ue,oe.width,oe.height,-E0)}for(const oe of ds.climbers.filter(ue=>ue.wall===vt.id&&ue.segment===s0-1)){const ue=oe.side==="west"?1:-1;t.push({p:J(a0,oe.from,ue*E0),q:J(a0,oe.to,ue*E0),n:[ue*a0.cx,ue*a0.cz],top:oe.height+.24,base:oe.height*.46})}if(vt.id===K2&&s0===1){const oe=ds.sign;[...oe.plaques].reverse().forEach((ue,ge)=>{const[Ge,ve]=J(a0,oe.from+oe.plaqueWidth/2+ge*(oe.plaqueWidth+oe.gap),-E0);n.push({x:Ge,z:ve,y:oe.y,nx:-a0.cx,nz:-a0.cz,text:ue,w:oe.plaqueWidth,h:oe.plaqueHeight,darkTiles:!0})})}}for(const vt of ds.facade){const s0=xs(js(vt.face[0],vt.face[1]));for(const w0 of vt.boxes)s0(e.painted,w0.along[0],w0.along[1],-w0.out[1],-w0.out[0],w0.y[0],w0.y[1])}const k=Is.planters.find(vt=>vt.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),Z2(e);const{wall:T,pergola:P,steps:z}=Ko,[D,H]=T.points,ee=js(D,H);Rn(e.painted,T.points,T.thickness,T.height),Rn(e.painted,T.points,T.thickness+.05,.14),S(ee,T.door.along,T.door.width,T.door.height,T.thickness/2);const[re,Y]=P.points,Q=js(re,Y),he=nn(re,Y),me=xs(Q),we=P.depth/2,N=P.width/2;for(const vt of[0,he])me(e.ironG,vt-N/2,vt+N/2,-.05,.05,0,P.height),me(e.ironG,vt-N,vt+N,-.08,.08,0,.18),me(e.painted,vt-N,vt+N,-we,we,P.height-.1,P.height+.04);const ce=new ts;ce.moveTo(-.1,0),ce.quadraticCurveTo(he/2,.36,he+.1,0),ce.lineTo(he+.1,.13),ce.quadraticCurveTo(he/2,.49,-.1,.13),ce.closePath();const pe=new cs(ce,{depth:.094,bevelEnabled:!1,curveSegments:24});pe.rotateY(-Math.atan2(Q.az,Q.ax));for(const vt of[-we,0,we-.094]){const s0=new Kt(pe,o.painted),[w0,Z0]=J(Q,0,vt);s0.position.set(w0,P.height,Z0),s0.castShadow=s0.receiveShadow=!0,s.add(s0)}for(let vt=0;vt<=12;vt++){const s0=vt/12,w0=P.height+.105+.18*(1-(2*s0-1)**2);me(e.timberDark,s0*he-.022,s0*he+.022,-we-.06,we+.06,w0,w0+.05)}const je=ta.planter,Ye=a1;Rn(e.painted,[...Ye,Ye[0]],je.wall,je.height),e.coir.horizontal(Ye,je.height-.025);const _t=xs(Ra);_t(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((vt,s0)=>{const w0=z.risers[s0+1]??z.end,Z0=ls*(s0+1)/z.count;_t(e.painted,vt,w0,-.41,.41,0,Z0),_t(e.terra,vt+.065,w0,-.39,.39,Z0,Z0+.004)});const Ke=xs(Do),Jt=is.gatewayAlong,y0=is.opening/2,g0=.51+is.height;for(const vt of[-1,1]){Ke(e.painted,Jt-.15,Jt+.15,vt*y0,vt*(y0+is.pierWidth),0,g0);for(let s0=0;s0<=9;s0++){const w0=Jt-.95+s0*.09;Ke(e.ironG,w0-.01,w0+.01,vt*.816,vt*.842,.54,g0-.08)}for(const s0 of[.54,.73,1.52,g0-.3,g0-.1])Ke(e.ironG,Jt-.97,Jt-.12,vt*.807,vt*.85,s0,s0+.03)}Ke(e.painted,Jt-.15,Jt+.15,-y0-is.pierWidth,y0+is.pierWidth,g0,g0+is.headHeight),Ke(e.painted,Jt-.2,Jt+.2,-y0-.33,y0+.33,g0+is.headHeight,g0+is.headHeight+.07);const M0=ta.gateway,[q0,A0]=M0.points,j0=js(q0,A0),v0=xs(j0),fo=js(ta.lane.from,ta.lane.to),W0=-ut(fo,...q0)[1]/(j0.ax*fo.cx+j0.az*fo.cz),[ro,Eo]=M0.opening.map(vt=>W0+vt),O0=M0.pier;v0(e.painted,0,ro,-.125,.125,0,M0.height),v0(e.painted,Eo,nn(q0,A0),-.125,.125,0,M0.height);for(const vt of[ro-O0.width,Eo])v0(e.painted,vt,vt+O0.width,-.37/2,O0.depth/2,0,O0.height);v0(e.painted,ro,Eo,-.125,.125,M0.height,O0.height),v0(e.painted,ro-.46,Eo+.46,-.23,.23,O0.height,O0.height+.1);for(let vt=0;vt<14;vt++)v0(e.ironB,Eo-.042,Eo,.11+vt*.106,.126+vt*.106,.05,1.95);for(const vt of[.05,.88,1.92])v0(e.ironB,Eo-.046,Eo,.11,1.51,vt,vt+.04)}const a1=[...ta.planter.ring,...Ko.cap.ring.slice(1,-1).reverse()],jr=(as-.12-1.72)/(Ze-.05);function Q2(e){const o=Ze+.3,s=Ze+ha+.12,n=Os/2+.04;for(const{side:t,bays:r}of da){const a=(h,f,i,l,c,u,p)=>{const[m,v]=J(Le,(f+i)/2,t*(l+c)/2);h.obox(m,v,Le.ax,Le.az,i-f,c-l,u,p),u>0&&h.horizontal(f0(Le,f,i,t*l,t*c),u,!1)};for(const h of r)a(e.stucco,h-n-.005,h+n+.005,o-.005,s+.005,as-.005,5.8),a(e.stucco,h-n-.005,h+n+.005,s-.06,s+.005,0,as);if(a(e.stucco,.003,1.02,o-.005,Ze+1.005,as-.005,5.76),t>0){const h=(c,u,p,m,v)=>{const x=S=>[J(Le,c-S,p-S),J(Le,u+S,p-S),J(Le,u+S,m+S),J(Le,c-.012-S,m+S),J(Le,c-.012-S,1.622),J(Le,c-S,1.622)];let[M,b]=v[0],y=x(b);M>0&&e.painted.horizontal(y,M,!1);for(const[S,k]of v.slice(1)){const T=x(k);for(let P=0;P<y.length;P++){const z=(P+1)%y.length,[D,H]=y[P],[ee,re]=y[z],[Y,Q]=T[z],[he,me]=T[P];e.painted.quad([ee,M,re],[D,M,H],[he,S,me],[Y,S,Q])}M=S,y=T}e.painted.horizontal(y,M)};h(-.309,.035,Ze-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,Ze-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const f=c=>{const u=Math.max(0,c)*Math.PI/56,p=Math.max(0,c-6)/10,m=-.308+.033*p,v=.018-.033*p,x=Ze-.07+.033*p,M=Ze+.076;return[[m,x],[v,x],[v,M],[m-.019,M],[m-.019,1.648],[m,1.648]].map(([b,y])=>{const[S,k]=J(Le,b,y*Math.cos(u));return[S,c<0?.91:1.72+y*jr*Math.sin(u),k]})};let i=f(-1);const l=(c,u)=>{const[p,m,v,x,M,b]=c;u?(e.painted.quad(p,m,v,b),e.painted.quad(b,v,x,M)):(e.painted.quad(b,v,m,p),e.painted.quad(M,x,v,b))};l(i,!0);for(let c=0;c<=16;c++){const u=f(c);for(let p=0;p<u.length;p++){const m=(p+1)%u.length;e.painted.quad(i[m],i[p],u[p],u[m])}i=u}l(i,!1);continue}a(e.painted,-.32,.035,Ze-.115,o+.018,0,.74),a(e.painted,-.33,.048,Ze-.126,o+.028,.74,.776)}}class Wo{constructor(o,s,n=!0){Ne(this,"mats",[]);Ne(this,"cols",[]);this.geo=o,this.mat=s,this.cast=n}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new d1(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)s.setMatrixAt(n,this.mats[n]),s.setColorAt(n,this.cols[n]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function Ja(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],n=[],t=[];for(const[h,f]of o)s.push(h,f,-Math.abs(h)*.35),n.push(h/e+.5,f),t.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const a=new qo;return a.setAttribute("position",new G0(s,3)),a.setAttribute("normal",new G0(t,3)),a.setAttribute("uv",new G0(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Nn(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],t=[];for(const[h,f]of s)n.push(h,f,-Math.abs(h)*o-f*f*.12),t.push(h/e+.5,f);const r=[];for(let h=1;h<s.length-1;h++)r.push(0,h,h+1);const a=new qo;return a.setAttribute("position",new G0(n,3)),a.setAttribute("uv",new G0(t,2)),a.setIndex(r),a.computeVertexNormals(),a}function Vn(e=3){const o=[],s=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let i=0;i<=6;i++){const l=(i/6-.5)*1.6,c=1-Math.abs(l)*.3,u=a+l*.55;f.push([Math.cos(u)*c,Math.sin(u)*c,.25+Math.abs(l)*.1])}for(const i of f)o.push(i[0],i[2],i[1]),s.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<f.length-1;i++)n.push(h,h+i,h+i+1)}const t=new qo;return t.setAttribute("position",new G0(o,3)),t.setAttribute("uv",new G0(s,2)),t.setIndex(n),t.computeVertexNormals(),t}function el(e=22,o=.75){const s=[],n=[],t=[],a=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),t.push(a,a+1,a+2,a,a+2,a+3);for(let f=0;f<e;f++){const i=(f/(e-1)-.5)*Math.PI*.892,l=Math.sin(i),c=Math.cos(i),u=o*(.94+.06*Math.cos(8.4*f)-.08*Math.abs(l)),p=s.length/3,m=x=>-x*x*(.14+.04*Math.sin(4*f))*(.6+Math.abs(i)),v=4;for(let x=0;x<=v;x++){const M=x/v,b=M*u,y=[.002,.011,.025,.026,.002][x],S=l*b,k=.55+c*b,T=m(M)+Math.abs(l)*.05*M;s.push(S-c*y,k+l*y,T,S,k,T+y*.52,S+c*y,k-l*y,T-y*.15),n.push(0,M,.5,M,1,M)}for(let x=0;x<v;x++)for(let M=0;M<2;M++){const b=p+x*3+M;t.push(b,b+1,b+4,b,b+4,b+3)}}const h=new qo;return h.setAttribute("position",new G0(s,3)),h.setAttribute("uv",new G0(n,2)),h.setIndex(t),h.computeVertexNormals(),h}function tl(e=2.6,o=34){const s=[],n=[],t=[],r=i=>new W(0,e*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*e),a=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const l=s.length/3;for(let c=0;c<=14;c++){const u=c/14,p=r(u),m=.035*(1-u*.8);s.push(p.x-m,p.y+.01,p.z,p.x+m,p.y+.01,p.z),n.push(.45,u,.55,u)}for(let c=0;c<14;c++){const u=l+c*2;t.push(u,u+1,u+3,u,u+3,u+2)}}const h=new W(0,1,0);for(let i=0;i<o;i++){const l=.1+i/o*.88,c=r(l),u=a(l);for(const p of[-1,1]){const m=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(p>0?3:0))%5)/5),v=new W(p*.78,.3-l*.35,0).addScaledVector(u,.5).normalize(),x=s.length/3,M=3;for(let b=0;b<=M;b++){const y=b/M,S=c.clone().addScaledVector(v,m*y).addScaledVector(h,-.22*m*y*y),k=.042*(1-y*.75);s.push(S.x-u.x*k,S.y-u.y*k,S.z-u.z*k,S.x+u.x*k,S.y+u.y*k+.004,S.z+u.z*k),n.push(0,y,1,y)}for(let b=0;b<M;b++){const y=x+b*2;t.push(y,y+1,y+3,y,y+3,y+2)}}}const f=new qo;return f.setAttribute("position",new G0(s,3)),f.setAttribute("uv",new G0(n,2)),f.setIndex(t),f.computeVertexNormals(),f}const Rs=new U0,Ia=new fs,zs=new pi,Ga=new W,Fs=new W;function Qe(e,o,s,n,t,r,a,h,f){zs.set(t,r,a,"YXZ"),Ia.setFromEuler(zs),Ga.set(o,s,n),Fs.set(h,h,h),Rs.compose(Ga,Ia,Fs),e.add(Rs,f)}function St(e,o=0){return o===1?new tt(d(e,.04,.075),d(e,.12,.2),d(e,.03,.055)):o===2?new tt(d(e,.09,.15),d(e,.18,.27),d(e,.045,.08)):new tt(d(e,.05,.11),d(e,.15,.27),d(e,.03,.065))}function Oo(e){return new tt(d(e,.55,.78),d(e,.015,.05),d(e,.2,.36))}function ol(e,o,s,n,t=[]){var b1;const r=new Co;r.name="foliage";const a=Te(20261212),h=new Wo(Ja(),e.leaves),f=new Wo(Ja(.55),e.leaves),i=new Wo(Ja(.7),e.leaves),l=new Wo(Vn(3),e.bracts),c=new Wo(Vn(5),e.bracts,!1),u=new Wo(el(),e.fronds),p=new Wo(tl(),e.fronds),m=new Wo(Nn(.16),e.fronds),v=new Wo(Nn(.05,.2),e.leaves,!1),x=[],M=[],b=new Wo(Vn(3),e.bracts,!1),y=new Wo(Ja(.5),e.bark,!1),S=new Wo(Nn(.035,.15),e.leaves,!0),k=Te(4242),T=new Ot,P=[],z=[],D=[],H=[],ee=[],re=[],Y=Math.max(.3,s),Q=(g,w,q,G,E,j,A,_,C=P)=>{const I=Math.hypot(G-g,E-w,j-q),R=new ko(_,A,I,7,1,!0);R.translate(0,I/2,0);const K=new W(G-g,E-w,j-q).normalize();R.applyQuaternion(new fs().setFromUnitVectors(new W(0,1,0),K)),R.translate(g,w,q),C.push(R)},he=(g,w)=>.055*Math.sin(18*g.x+13*g.y+22*g.z+w),me=(g,w,q,G,E)=>{const j=new $o(G,G>.3?2:1),A=j.getAttribute("position");for(let _=0;_<A.count;_++){const C=new W().fromBufferAttribute(A,_),I=1+he(C,g);A.setXYZ(_,C.x*I,C.y*I*E,C.z*I)}j.translate(g,w,q),x.push(j)},we=(g,w,q,G,E,j,A=h,_=.09,C,I=a)=>{me(g,w,q,G*.94,.85);const R=Math.round(E*Y);for(let K=0;K<R;K++){const Z=I()*2-1,V=I()*Math.PI*2,$=G*(.79+.14*Math.cbrt(I())),L=Math.sqrt(1-Z*Z)*Math.cos(V),U=Math.sqrt(1-Z*Z)*Math.sin(V),O=g+L*$,X=w+Z*$*.85,ne=q+U*$;if(!(X<.02))if(C&&I()<C.frac)Qe(C.sc,O,X,ne,I()*6,I()*6,I()*6,C.size*d(I,.7,1.3),C.col());else{const ae=Math.atan2(L,U);Qe(A,O,X,ne,Math.acos(Math.max(-1,Math.min(1,Z)))+d(I,-.5,.5),ae+d(I,-.6,.6),d(I,-.6,.6),_*d(I,.75,1.25),St(I,j))}}};for(const g of t){const w=g.hall?po([h.mats,h.cols,x]):void 0;we(g.x,g.y,g.z,g.r,Math.round(g.n*1.6),1,h,.092,g.flower==="red"?{col:()=>new tt(.72,d(a,.01,.05),.03),frac:.14,sc:c,size:.032}:void 0),w==null||w()}const N=Te(2520),ce=g=>{const w=g<0,q=Te(w?25202519:26902520),G=(Z,V,$)=>{const[L,U]=J(Le,8.25+Z,g+V);return new W(L,Oe+$,U)},E=(Z,V,$)=>(Q(Z.x,Z.y,Z.z,V.x,V.y,V.z,$,$*.58),V),j=[],A=w?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[Z,V,$]of A){const L=G(.31*Z,.34*V,.425),U=E(L,G(.59*Z,.59*V,.52+($-.72)*.355),d(q,.014,.024)),O=E(U,G(Z,V,$),.011);for(let X=0;X<7;X++){const ne=X*2.4+q(),ae=d(q,-.11,.12),le=U.clone().lerp(O,d(q,.1,.72)),ie=G(Z+.096*Math.cos(ne),V+.135*Math.sin(ne),Math.max(.709,$+ae));j.push([le,E(le,ie,.0045)])}}const _=new W,C=G(0,0,0);let I=j[0],R=0,K=0;for(let Z=0;Z<1450*Y;Z++){const V=j[Math.floor(N()*j.length)],$=N(),L=N(),U=d(N,-1.22,1.22),O=Z%9,X=O<4;O===0&&(I=V,R=.48+.48*$,K=Math.atan2(I[1].x-C.x,I[1].z-C.z)+U);const[ne,ae]=X?I:V;_.lerpVectors(ne,ae,X?R+.038*(L-.5):.15+.85*(.83*$+.17*L));const le=X?K+O*1.72+.32*U:Math.atan2(_.x-C.x,_.z-C.z)+U,ie=Nt.smoothstep(_.y-Oe,w?.89:.84,w?1.32:1.142),de=X?d(N,1.17,1.97)-.67*ie+.092*O:d(N,.58,2.68)-.32*ie,fe=St(N,1).multiplyScalar(d(N,.34,.69)+ie*.15);X&&fe.multiplyScalar(.93+.27*ie),fe.r*=1.36+.49*ie,fe.b*=.91;const be=(.575-Math.hypot(_.x-C.x,_.z-C.z))/1.094;Qe(h,_.x,_.y,_.z,de,le,d(N,-1.19,1.19),Math.min(X?d(N,.117,.179):d(N,.155,.193),be,(_.y-Oe-.503)/1.094),fe)}};ce(-1),ce(1);const pe=(g,w,q,G,E,j,A,_)=>{const C=Oe+(G+q)/2,[I,R]=J(Le,g,w),K=Oe+q+.04;Q(I,Oe+.28,R,I,K,R,.029,.019);for(const O of[-1,1]){const[X,ne]=J(Le,g+E*O*.45,w+j*O*.4);Q(I,K,R,X,C,ne,.017,.007)}const Z=new $o(1,4),V=Z.getAttribute("position"),$=O=>Math.sign(O)*Math.pow(Math.abs(O),.51);for(let O=0;O<V.count;O++){const X=V.getX(O),ne=V.getY(O),ae=V.getZ(O),ie=1+.047*Math.sin(X*7+ne*6+ae*5+g*w),[de,fe]=J(Le,g+$(X)*E*ie,w+A*ne+$(ae)*j*ie*(.94+.1*ne));V.setXYZ(O,de,C+($(ne)*ie+A*ae*2)*(G-q)/2,fe)}Z.computeVertexNormals(),x.push(Z);const L=new W,U=new W;for(let O=0;O<_*Y;O++){const X=Math.floor(N()*V.count/3)*3;L.fromBufferAttribute(V,X).lerp(U.fromBufferAttribute(V,X+1),N()),L.lerp(U.fromBufferAttribute(V,X+2),N()**2);const ne=Math.atan2(L.x-I,L.z-R)+d(N,-.85,.85),ae=Math.PI/2-(L.y-C)*1.8+d(N,-.7,.7),le=Nt.smoothstep((L.y-C)/(G-q),.11,.46),ie=St(N,1).multiplyScalar(d(N,.55,1.22)+(L.y-C)*.45);ie.multiply(new tt(.71+1.85*le,.77+1.21*le,.78+.24*le)),Qe(h,L.x,L.y,L.z,ae,ne,N()*6.28,d(N,.055,O%9===0?.19:.12),ie)}};pe(9.55,-.91,.34,1.22,.72,.31,-.02,1300),pe(10.08,.92,.35,1.37,.73,.37,.02,1550),pe(11.15,-.93,.35,1.36,.73,.3,.015,1300),pe(11.55,.94,.35,1.48,.68,.36,-.03,1500);const je=Te(2202),[Ye,_t]=J(Le,9.66,-.94),Ke=Oe+1.99,[Jt,y0]=J(Le,9.636,-.93);Q(Jt,Oe+.28,y0,Ye,Ke,_t,.055,.034);const g0=new ar(1,1,1,9),M0=g0.getAttribute("position");for(let g=0;g<M0.count;g++){const w=Math.floor(g/2)/9;M0.setXYZ(g,M0.getX(g)*.043*(1-w**3),.26*w-1.06*w*w,.45*(1-(1-w)**2))}g0.computeVertexNormals();const q0=new Wo(g0,e.fronds),A0=Te(2519);for(let g=0;g<86;g++){const w=g%5===0,q=w?d(A0,-1.65,-1.16):d(A0,-.41,.18),G=g*2.4,E=d(A0,-.42,.42),j=w?d(A0,.39,.69):d(A0,.7,1.14),_=-(Le.cx*Math.sin(G)+Le.cz*Math.cos(G))*(.45*Math.cos(q)-.8*Math.sin(q)),C=(C0.hw-.97)/Math.max(.01,_);Qe(q0,Ye,Ke,_t,q,G,E,Math.min(j,C),St(A0,2).multiplyScalar(d(A0,.32,1.02)))}for(let g=0;g<290;g++)je();for(const g of[-1,1]){const[w,q]=J(Le,g<0?11.15:11.55,g*.94),G=Oe+2.44;Q(w,Oe+.25,q,w,G,q,.046,.025);for(let E=0;E<8;E++){const j=E===0,A=d(je,10,12.8),_=g*d(je,.23,1),C=d(je,3.24,3.61),[I,R]=j?J(Le,g<0?10.48:11.06,g<0?-.17:.09):J(Le,A,_),K=j?g<0?3.5:3.38:C;Q(w,G,q,I,K,R,.021,.006),we(I,K,R,d(je,.24,.43),240,2,h,.12,{col:()=>Oo(je),frac:.027,sc:l,size:.054},je)}}const j0=Te(2521);for(const g of[-1,1]){const[w,q]=J(Le,g<0?11.15:11.55,g*.94),[G,E]=J(Le,g<0?10.35:10.83,g*.17),j=Oe+2.75;Q(w,Oe+2.44,q,G,j,E,.018,.009);for(let A=0;A<7;A++){const _=.22+.13*A,C=[w+(G-w)*_,j-.31*(1-_),q+(E-q)*_],I=g<0?10.5:11,[R,K]=J(Le,I+d(j0,-.32,.32),g*(.64-.79*_+d(j0,-.14,.14))),Z=d(j0,2.82,3.13);Q(...C,R,Z,K,.008,.002);for(let V=0;V<56*Y;V++){const $=d(j0,.18,1);Qe(h,C[0]+$*(R-C[0]),C[1]+$*(Z-C[1]),C[2]+$*(K-C[2]),d(j0,.3,2.95),V*2.4,j0()*6.28,d(j0,.068,.145),St(j0,2).multiplyScalar(d(j0,.7,1.65)))}}}for(const g of[-1,1]){const w=ao.a0+(g<0?1.7:1.1),[q,G]=J(Le,w,g*(ao.path+.14)),E=Oe+.49;Q(q,Oe,G,q,E,G,.032,.019);for(let j=0;j<5;j++){const[A,_]=J(Le,w+d(je,-.35,.35),g*d(je,.5,1.02)),C=E+d(je,.08,g<0?.86:.49);Q(q,E,G,A,C,_,.014,.005),we(A,C,_,d(je,.18,.32),118,2,h,.115,void 0,je)}}const v0=Te(3164),{from:fo,to:W0}=no.lane,ro=b0(W0,[W0[0]-fo[0],W0[1]-fo[1]]),Eo=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],O0=(g,w,q)=>{const[G,E]=J(ro,-g,w);Q(G,.359,E,G,q,E,.056,.039);const j=new vi(.039,7,-Math.PI/2);return P.push(j.rotateX(-Math.PI/2).translate(G,q,E)),new W(G,q,E)},vt=[];for(const[g,[w,q,G,E]]of Eo.entries()){const j=O0(w,q,G+d(v0,-.04,.04)),{x:A,y:_,z:C}=j,I=g===1||g===3;I&&vt.push(j);for(let R=0;R<19;R++){const K=.08+.081*R+d(v0,-.12,.12),Z=E*d(v0,.74,1.03)*(I?1-.195*Math.sin(K)**2:1),V=St(v0,2).multiplyScalar((I?.535:.445)-R*.011);V.r*=1.28,V.b*=1.21,!(!I&&R>=13)&&Qe(u,A,_,C,-K,2.4*R+g,.53*Math.sin(3*g+R),Z,V)}}const s0=Te(28002967),w0=(g,w,q,G,E)=>{const j=s0()*Math.PI*2;for(let A=0;A<w;A++){const _=A/(w-1),C=q+G*_+d(s0,-.13,.13),I=j+2.4*A+d(s0,-.24,.24),R=d(s0,-.64,.64),K=E*d(s0,.78,1),Z=St(s0,2).multiplyScalar(d(s0,.218,.381));Z.r*=1.17+.43*_,Z.b*=1.22,Qe(u,g.x,g.y,g.z,-C,I,R,K,Z)}};for(const g of vt)w0(g,15,1.53,1.12,.471);w0(O0(1.424,1.454,.836),16,.27,1.93,.442),w0(O0(1.476,1.876,.923),16,.15,2.04,.475),w0(O0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*un.length*3*32;for(let g=0;g<Z0*5;g++)v0();const a0=new Float32Array(m.geo.getAttribute("position").count);m.geo.setAttribute("aSeed",new Hn(a0.fill(Z0),1));const Y0=P1.trees[0],[E0,L0]=Y0.point,co=po([h.mats,h.cols,x]);we(E0,1.65,L0,.65,820,1,h,.08),co(),ee.push({x:E0,z:L0,r:.14});const Qt=(g=!1)=>po([...[h,f,i,l,c,u,p,m,v,b,y,S].flatMap(w=>[w.mats,w.cols]),...g?[]:[ee,re],x,M,P,D,H,T.idx]),F=b0(I0.origin,I0.along),oe=o.beds;let ue,ge=!1,Ge=!1,ve=!1;for(let g=0;g<oe.length;g++){const w=oe[g];if(w.width<.3)continue;const[q,G]=ut(to,w.x,w.z),E=q>.7&&q<2.2&&G<0&&G>-1.55,[j,A]=ut(Le,w.x,w.z),_=w.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(A)<2.42,[C,I]=ut(F,w.x,w.z),R=w.lane==="cervantes"&&Math.abs(C-.72)<.1&&Math.abs(I+.6)<.1,K=w.lane==="cervantes"&&Math.abs(C+1.08)<.1&&Math.abs(I+.6)<.1,Z=Math.abs(G+1.643)<.04,V=w.lane==="cervantes"&&Math.abs(q-1.44)<.04&&(Z||Math.abs(G+2.243)<.04),[$,L]=ut(mt,w.x,w.z),U=w.lane==="cervantes"&&$>-7.91&&$<-4.59&&Math.abs(L-1.397)<.01;U&&(ge=!0);const O=w.lane==="cervantes"&&$>-7.31&&$<-3.98&&Math.abs(L+1.403)<.01;O&&(Ge=!0);const X=w.lane==="cervantes"&&$>-8.51&&$<-7.85&&Math.abs(L+1.404)<.01;X&&(ve=!0);const ne=U||O||X?po([x,h.mats,h.cols,i.mats,i.cols,c.mats,c.cols,m.mats,m.cols,S.mats,S.cols]):V?po([x,h.mats,h.cols,c.mats,c.cols]):R||K?po([x,M,h.mats,h.cols,c.mats,c.cols]):_?Qt(!0):w.lane==="cervantes"&&(E||On(w.x,w.z))?Qt():void 0,le=w.lane==="cervantes"&&Math.abs(I+.6)<.1&&C>-1.8&&C<-1.4?po([x,M,h.mats,h.cols,c.mats,c.cols]):void 0,ie=oe[g-1];ie&&ie.lane===w.lane&&Math.hypot(ie.x-w.x,ie.z-w.z)<.9;const de=Math.floor(w.s/6.5)+(w.nx>0?100:0),fe=Te(de*7919+w.lane.length*31)(),be=w.width,Ce=w.lane==="elena-north"&&w.nx<0&&w.s>28&&w.s<30,Je=h.mats.length,Ue=c.mats.length,yt=m.mats.length,wt=Ce?po([x,h.mats,h.cols,c.mats,c.cols,m.mats,m.cols]):void 0,Yt=w.lane==="elena-north"&&w.nx<0&&w.s>33.2&&w.s<37.3?po([x,h.mats,h.cols]):void 0;let Et=0,r0=0,e0=0;{const ft=Math.min(.42,be*.55),Tt=[new tt(.85,.8,.72),new tt(.75,.22,.42),new tt(.45,.3,.75),new tt(.9,.55,.08)][Math.floor(Te(de*31+7)()*4)];be>.8&&g%3===1&&we(w.x,.45,w.z,Math.min(.5,be*.4),180,0,h,.08);const Rt=w.lane==="elena-north"&&Math.abs(j)<.05&&Math.abs(A+1.92)<.025,[Wt,Ct]=Rt?J(Le,-.12,-2.46):[w.x,w.z];we(Wt,.18,Ct,ft,150,0,h,.07,{col:()=>Tt.clone().multiplyScalar(d(a,.8,1.1)),frac:.16,sc:c,size:.026}),w.lane==="cervantes"&&Math.abs($+3.399)<.01&&Math.abs(L+1.402)<.01&&(ue=x[x.length-1])}{const ft=w.lane==="garden"?Oe:0,Tt=-w.nz,Rt=w.nx;if(g%2===0&&be>.35){const Ct=new Aa(1,12,6,0,Math.PI*2,0,Math.PI/2);Ct.scale(Math.min(.6,be*.6),.2+.06*k(),.45),Ct.rotateY(Math.atan2(w.nx,w.nz)),Ct.translate(w.x,ft+.08,w.z),M.push(Ct);const jt=Te(g*977+de)();if(jt<.5){const It=Math.min(.62,be*.5)*d(k,.85,1.15);we(w.x,ft+.14+It*.75,w.z,It,560,0,h,.095,k()<.35?{col:()=>new tt(.9,.86,.8),frac:.06,sc:c,size:.02}:void 0,k),Ce&&Math.abs(w.s-29.25)<.1&&(e0=4*Math.round(560*Math.sqrt(Y)))}else if(jt<.72){Et=c.mats.length;const It=jt>.56,kt=Math.round(120*Y);for(let Ut=0;Ut<kt;Ut++){const Xt=k()*Math.PI*2,n0=Math.sqrt(k())*Math.min(.32,be*.4),xt=w.x+Math.cos(Xt)*n0,Ft=w.z+Math.sin(Xt)*n0,t0=d(k,.5,.9)*(1-n0*.8),Gt=new tt(d(k,.12,.2),d(k,.2,.28),d(k,.12,.18));Qe(S,xt,ft+.1,Ft,d(k,-.35,.35)+(n0>.2?.2:0),k()*6.3,d(k,-.3,.3),t0,Gt),It&&k()<.45&&Qe(c,xt+d(k,-.03,.03),ft+.1+t0*.95,Ft+d(k,-.03,.03),k()*6,k()*6,k()*6,.022,new tt(d(k,.32,.42),d(k,.2,.26),d(k,.62,.78)))}r0=c.mats.length}else{for(let kt=0;kt<16;kt++){const Ut=kt/16*Math.PI*2+k()*.3,Xt=kt<5?d(k,.15,.4):d(k,.6,1.15),n0=new tt(d(k,.17,.22),d(k,.26,.32),d(k,.22,.27));Qe(m,w.x,ft+.16,w.z,-Xt,Ut,0,d(k,.75,1),n0)}ee.push({x:w.x,z:w.z,r:.3})}}const Wt=Math.round(d(k,2,6)*Y);for(let Ct=0;Ct<Wt;Ct++){const jt=be/2+.16+Math.pow(k(),2)*.4,It=d(k,-.35,.35),kt=w.x-w.nx*jt+Tt*It,Ut=w.z-w.nz*jt+Rt*It;k()<.7?Qe(b,kt,ft+.004,Ut,-Math.PI/2+d(k,-.2,.2),k()*6.3,0,d(k,.025,.04),Oo(k)):Qe(y,kt,ft+.006,Ut,-Math.PI/2+d(k,-.25,.25),k()*6.3,0,d(k,.05,.08),new tt(d(k,.45,.6),d(k,.3,.4),d(k,.12,.18)))}}if(fe<.2){const ft=.75+.35*Te(de*13)(),Tt=new Go(.62,ft,Math.min(be,.95)*.9);Tt.lookAt(new W(w.nx,0,w.nz)),Tt.translate(w.x,ft/2,w.z),x.push(Tt);const Rt=340;for(let Wt=0;Wt<Rt*Y;Wt++){const Ct=a(),jt=d(a,-.3,.3),It=Math.min(be,.95)*.45,kt=Ct<.35?d(a,-It,It):(Ct<.7?-1:1)*(It-.002),Ut=w.x-w.nz*jt+w.nx*kt,Xt=w.z+w.nx*jt+w.nz*kt,n0=Ct<.35?ft-.002:d(a,.05,ft);Qe(f,Ut,n0,Xt,d(a,-1.5,1.5),a()*6.3,d(a,-1,1),.065*d(a,.8,1.2),St(a,1))}}else if(fe<.62){if(g%2===0){const ft=Math.min(.55,be*.55),Tt=fe<.52;we(w.x,ft*.95,w.z,ft,160,0,h,.07,Tt?{col:()=>new tt(d(a,.3,.4),d(a,.45,.55),d(a,.75,.9)),frac:.22,sc:c,size:.018}:{col:()=>new tt(.75,d(a,.02,.06),.04),frac:.08,sc:c,size:.025})}}else if(fe<.8){if(g%2===0){const ft=Math.round(16*Y);for(let Tt=0;Tt<ft;Tt++){const Rt=a()*Math.PI*2,Wt=d(a,.3,1.1);Qe(i,w.x+d(a,-.2,.2),d(a,.05,.3),w.z+d(a,-.2,.2),-Wt,Rt,0,d(a,.22,.38),St(a,0))}}}else if(fe<.88&&g%6===0&&be>.6){for(let ft=0;ft<3;ft++){const Tt=ft/3*Math.PI*2+a(),Rt=d(a,.38,.5);we(w.x+Math.cos(Tt)*.22,Rt*.95+d(a,0,.25),w.z+Math.sin(Tt)*.22,Rt,200,0,h,.075,{col:()=>new tt(.9,.86,.78),frac:.05,sc:c,size:.02})}ee.push({x:w.x,z:w.z,r:.35})}else we(w.x,.18,w.z,.3,90,0,h,.07);if(Yt){const ft=h.mats.length-Je;Yt();const Tt=24552800+Math.round(w.s*100),Rt=Te(Tt),Wt=Te(Tt+1),Ct=(xt,Ft,t0)=>new W(w.x+w.nz*xt+w.nx*(Ft-1.45),t0,w.z-w.nx*xt+w.nz*(Ft-1.45)),jt=(xt,Ft,t0,Gt)=>(Q(xt.x,xt.y,xt.z,Ft.x,Ft.y,Ft.z,t0,Gt),Ft),It=jt(Ct(d(Rt,-.13,.13),1.27,.361),Ct(-.01,1.25,d(Rt,.43,.483)),.013,.009),kt=[],Ut=w.s>35&&w.s<35.5?.62:.376;for(let xt=0;xt<6;xt++){const Ft=Ut*((xt+Rt())/3-1),t0=d(Rt,1.072,1.33),Gt=jt(It,Ct(.59*Ft,t0,d(Rt,.474,.612)),.008,.005);for(let Mt=0;Mt<3;Mt++){const c0=d(Rt,1.071,1.21)+.116*Mt,x0=.719+.074*Math.sin(4*(w.s+Ft))+.038*Mt-(xt%3===0&&!Mt?.147:0),N0=Ct(Ft+d(Rt,-.106,.106),c0,x0+d(Rt,-.08,.074));kt.push([Gt,jt(Gt,N0,.005,.0018)])}}const Xt=new W,n0=xt=>{const[Ft,t0]=kt[xt%kt.length];Xt.lerpVectors(Ft,t0,d(Wt,.13,1));const Gt=St(Wt,Xt.y>.715?2:1).multiplyScalar(d(Wt,.24,.48));return Gt.r*=1.43,Gt};for(let xt=0;xt<ft;xt++){const Ft=n0(xt);Qe(h,Xt.x,Xt.y,Xt.z,d(Wt,.48,2.48),xt*2.4,d(Wt,-.87,.87),d(Wt,.093,.159),Ft)}for(let xt=Ue;xt<c.mats.length;xt++)xt>=Et&&xt<r0||(c.cols[xt]=n0(xt-Ue),c.mats[xt].setPosition(Xt))}if(wt){const ft=h.mats.length-Je,Tt=c.mats.length-Ue,Rt=m.mats.length-yt;wt();const Wt=2461+Math.round(w.s*100),Ct=Te(Wt),jt=Te(Wt+3172),It=(Gt,Mt,c0)=>new W(w.x+w.nz*Gt+w.nx*(Mt-1.45),c0,w.z-w.nx*Gt+w.nz*(Mt-1.45)),kt=(Gt,Mt,c0,x0)=>(Q(Gt.x,Gt.y,Gt.z,Mt.x,Mt.y,Mt.z,c0,x0),Mt),Ut=e0?.614:w.s>29?.53:w.s<28.4?.668:.441,Xt=It(0,1.275,0),n0=kt(Xt,It(.018,1.275,Ut*.46),.023,.015),xt=[],Ft=e0?8:4;for(let Gt=0;Gt<Ft;Gt++){const Mt=Gt*2.4+.5,c0=e0&&Gt===1,x0=e0?-.196:w.s<28.4?-.137:0,N0=kt(n0,It(c0?-.455:x0+.202*Math.cos(Mt),1.234+.095*Math.sin(Mt),c0?.355:Ut*d(Ct,.69,.89)),.011,.006);for(let X0=0;X0<(e0?5:4);X0++){const eo=Mt+d(Ct,-1.08,1.08),uo=c0?d(Ct,.261,.408):X0===0?d(Ct,.26,.345):Ut*d(Ct,.79,1.04),yo=c0?-.56-X0*.114:x0+d(Ct,.284,.429)*Math.cos(eo),pa=1.221+d(Ct,.111,.151)*Math.sin(eo),Va=c0&&X0>=3?1.319:pa,rs=e0&&!c0&&!X0?It(-.425+.069*Gt,1.061+.019*Math.sin(eo),uo-.092):It(yo,Va,uo);xt.push([N0,kt(N0,rs,.004,.0015)])}}const t0=new W;for(const[Gt,Mt]of[[h,ft],[f,e0],[c,Tt]])for(let c0=0;c0<Mt;c0++){const[x0,N0]=xt[c0%xt.length],X0=Gt===c;t0.lerpVectors(x0,N0,d(jt,X0?.85:.14,1));const uo=(t0.y>Ut*.82&&jt()<.13?new tt(.249,.259,.069):new tt(.072,.096,.039)).multiplyScalar(d(jt,.57,1.55)),yo=X0?.021:e0?d(jt,.066,.11):d(jt,.082,.136);Qe(Gt,t0.x,t0.y,t0.z,d(jt,.34,2.22),c0*2.4,d(jt,-.93,.93),yo,uo)}for(let Gt=0;Gt<Rt;Gt++){const Mt=new tt(.115,.154,.044).multiplyScalar(d(jt,.78,1.43));Qe(m,Xt.x,.198,Xt.z,-d(jt,.27,.94),Gt*2.4,0,d(jt,.165,.238),Mt)}}if(le){le();const ft=Te(25392463),Tt=Te(24632539),Rt=(n0,xt,Ft)=>{const[t0,Gt]=J(F,n0,xt);return new W(t0,Ft,Gt)},Wt=new Go(2,2,2,12,9,6).toNonIndexed(),Ct=Wt.getAttribute("position"),jt=new W,It=new W;for(let n0=0;n0<Ct.count;n0++){jt.fromBufferAttribute(Ct,n0),It.copy(jt).clampScalar(-.73,.73),jt.sub(It).setLength(.27).add(It);const{x:xt,y:Ft,z:t0}=jt,Mt=.356+(1.125-.071*xt+.029*Math.sin(6*xt+2*t0)+.015*Math.sin(13*xt-4*t0)-.356)*(.5+.5*Ft),c0=Nt.smoothstep(Mt,.51,.67),x0=-.872+.153*t0+c0*(.061*t0-.055+.013*Math.sin(8*xt+5*Ft)),N0=Rt(-2.074+.49*xt+.008*Math.sin(5*Ft+3*t0),x0,Mt);Ct.setXYZ(n0,N0.x,N0.y,N0.z)}Wt.computeVertexNormals(),x.push(Wt);const kt=new jo,Ut=new W,Xt=new W;for(let n0=0;n0<Ct.count;n0+=3){kt.setFromAttributeAndIndices(Ct,n0,n0+1,n0+2).getNormal(Ut);const Ft=-(Ut.x*F.cx+Ut.z*F.cz)<-.65?530:2450,t0=Math.floor(kt.getArea()*Ft*Math.sqrt(Y)+ft());for(let Gt=0;Gt<t0;Gt++){if(Xt.lerpVectors(kt.a,kt.b,ft()).lerp(kt.c,1-Math.sqrt(ft())),Xt.y<.54)continue;const Mt=St(ft,1).multiplyScalar(d(ft,.78,1.52)+.43*Ut.y);Mt.r*=1.45,Mt.b*=.78;const c0=d(ft,.038,.067)*Nt.smoothstep(Xt.y,.53,.613);Qe(f,Xt.x,Xt.y,Xt.z,d(ft,.25,2.7),ft()*6.28,ft()*6.28,c0,Mt)}}for(const n0 of[-1.76,-1.974,-2.21,-2.406]){const xt=Rt(n0,-.473,.369),Ft=Rt(n0-.03,-.527,.908);Q(xt.x,xt.y,xt.z,Ft.x,Ft.y,Ft.z,.014,.008);for(let t0=0;t0<5;t0++){const Gt=Rt(n0+d(Tt,-.114,.106),d(Tt,-.639,-.412),d(Tt,1.102,1.316));Q(Ft.x,Ft.y,Ft.z,Gt.x,Gt.y,Gt.z,.006,.002);for(let Mt=0;Mt<40*Y;Mt++)Xt.lerpVectors(Ft,Gt,Math.sqrt(Tt())),Qe(h,Xt.x,Xt.y,Xt.z,d(Tt,.18,2.4),Mt*2.4,Tt()*6.28,d(Tt,.045,.083),St(Tt,2).multiplyScalar(d(Tt,.73,1.37)));if(t0%2===0)for(let Mt=0;Mt<5;Mt++)Xt.lerpVectors(Ft,Gt,d(Tt,.91,1)),Qe(c,Xt.x,Xt.y,Xt.z,Tt()*3,Mt*2.4,Tt()*6.28,d(Tt,.016,.026),new tt(.39,.51,.92))}}}if(ne==null||ne(),V){const ft=Te(Z?22652539:25392265),Tt=new $o(1,3),Rt=Tt.getAttribute("position"),Wt=xt=>Math.sign(xt)*Math.pow(Math.abs(xt),.69);for(let xt=0;xt<Rt.count;xt++){const Ft=Wt(Rt.getX(xt)),t0=Wt(Rt.getY(xt)),Gt=Wt(Rt.getZ(xt)),Mt=.013*Math.sin(10*Gt+4*Ft)+.009*Math.cos(9*Ft-3*Gt),c0=(Z?.248-.094*Gt:.435-.047*Gt)+Mt,x0=Z?-.122+Gt*.198:Gt*.368,N0=Z?-.012:.096,[X0,eo]=J(to,q+Ft*((Z?.327:.389)+Mt),G+x0);Rt.setXYZ(xt,X0,N0+(.5+.5*t0)*(c0-N0),eo)}Tt.computeVertexNormals(),x.push(Tt);const Ct=new jo,jt=new W,It=new W,kt=new W,Ut=new W,Xt=new W,n0=new U0;for(let xt=0;xt<Rt.count;xt+=3){Ct.setFromAttributeAndIndices(Rt,xt,xt+1,xt+2).getNormal(jt);const Ft=-jt.x*to.ax-jt.z*to.az,t0=Math.floor(2350*Math.sqrt(Y)*Ct.getArea()*Math.max(.12,Ft,.88*jt.y)+ft());for(let Gt=0;Gt<t0;Gt++){if(It.lerpVectors(Ct.a,Ct.b,ft()).lerp(Ct.c,1-Math.sqrt(ft())),It.y<(Z?.124:.185))continue;kt.set(0,1,0),Math.abs(jt.y)>.94&&kt.set(1,0,0),kt.cross(jt).normalize().applyAxisAngle(jt,ft()*6.28).addScaledVector(jt,d(ft,.31,1.03)).normalize(),Ut.crossVectors(kt,jt).normalize().applyAxisAngle(kt,d(ft,-.68,.68)),n0.makeBasis(Ut,kt,Xt.crossVectors(Ut,kt));const Mt=St(ft,2).multiplyScalar(d(ft,1.05,1.93)+.55*Math.max(0,jt.y));Mt.r*=1.38,Mt.b*=.71;const[,c0]=ut(to,It.x,It.z),x0=Math.min(d(ft,.048,.076),.82*(-1.53-c0));f.add(n0.scale(Xt.set(1.18*x0,x0,x0)).setPosition(It),Mt)}}}}if(ge){const g=Te(24632539),w=new Go(2,2,2,22,8,6).toNonIndexed(),q=w.getAttribute("position"),G=new W,E=new W;for(let I=0;I<q.count;I++){G.fromBufferAttribute(q,I),E.copy(G).clampScalar(-.73,.73),G.sub(E).setLength(.27).add(E);const{x:R,y:K,z:Z}=G,V=Nt.smoothstep(-R,.53,1),$=V*(1.075-.148*K*K-.079*Z*Z),U=.36+(1.22-.032*R+.047*Math.sin(6*R+1.8*Z)+.026*Math.sin(14*R-3*Z)-V*(.188+.039*Math.sin(14*R+2*Z))-.36)*(.5+.5*K),O=Nt.smoothstep(U,.515,.695),X=1.172+.202*Z+O*(.043*Z-.036+.018*Math.sin(9*R+4*K)),[ne,ae]=J(mt,-5.55+1.285*R-$,X);q.setXYZ(I,ne,U,ae)}w.computeVertexNormals(),x.push(w);const j=new jo,A=new W;for(let I=0;I<q.count;I+=3){j.setFromAttributeAndIndices(q,I,I+1,I+2).getNormal(A);const K=-A.x*mt.cx-A.z*mt.cz<-.6?320:1900,Z=Math.floor(K*j.getArea()*Math.sqrt(Y)+g());for(let V=0;V<Z;V++){if(G.lerpVectors(j.a,j.b,g()).lerp(j.c,1-Math.sqrt(g())),G.y<.528)continue;const $=St(g,2).multiplyScalar(d(g,.63,1.31)+.26*A.y);$.b*=.76;const L=d(g,.042,.074)*Nt.smoothstep(G.y,.52,.61);Qe(f,G.x,G.y,G.z,d(g,.24,2.58),g()*6.28,g()*6.28,L,$)}}const _=Te(28002463),C=Te(24552463);for(const I of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[R,K]=J(mt,I,1.56),[Z,V]=J(mt,I+.026,1.48),$=.18*Nt.smoothstep(-I,6.6,7.76),L=1.018-$;Q(R,.364,K,Z,L,V,.016,.009);for(let U=0;U<5;U++){const[O,X]=J(mt,I+d(_,-.145,.114),d(_,1.34,1.56)),ne=d(_,1.23,1.446)-$;Q(Z,L,V,O,ne,X,.006,.002);for(let ae=0;ae<Math.round(31*Y);ae++){const le=Math.sqrt(C());Qe(h,Z+le*(O-Z),L+le*(ne-L),V+le*(X-V),d(C,.2,2.41),ae*2.4,C()*6,d(C,.041,.079),St(C,2))}if(U===1||U===4)for(let ae=0;ae<4;ae++){const le=I*11+U+ae*2.0944+d(_,-.22,.22),ie=ae===3?.006:.03,de=d(_,.022,.038)+(ae===3?.025:0),fe=ie*Math.cos(le),be=ie*Math.sin(le)-.014,Ce=fe*mt.ax+be*mt.cx,Je=fe*mt.az+be*mt.cz;Q(O,ne,X,O+Ce,ne+de,X+Je,.0016,.001),Qe(c,O+Ce,ne+de,X+Je,Math.atan2(Math.hypot(Ce,Je),de),Math.atan2(Ce,Je),0,d(_,.014,.019),new tt(.37,.49,.85))}}}}const Pe=g=>{const w=Te(g?22652455:25392464),q=new Go(2,2,2,g?14:30,7,6).toNonIndexed(),G=q.getAttribute("position"),E=new W,j=new W,A=L=>g?.387+.475*Math.exp(-(((L+8.49)/.337)**2))+.29*Math.exp(-(((L+7.86)/.265)**2)):.438+.43*Math.exp(-(((L+6.07)/.684)**2))+.391*Math.exp(-(((L+4.61)/.505)**2))+.078*Math.sin(5*L-1.58);for(let L=0;L<G.count;L++){E.fromBufferAttribute(G,L),j.copy(E).clampScalar(-.62,.62),E.sub(j).setLength(.38).add(j);const{x:U,y:O,z:X}=E,ne=g?-8.185+.785*U:-5.635+1.96*U,ae=A(ne)+.041*Math.sin(8*ne+3*X)+.019*Math.cos(13*ne-7*X),le=-.013+(.5+.5*O)*(ae+.013),ie=-1.363+.294*X+.048*Math.sin(4*ne+O)+.023*Math.sin(10*ne+4*O)-.04*O*O,[de,fe]=J(mt,ne,ie);G.setXYZ(L,de,le,fe)}q.computeVertexNormals(),x.push(q);const _=new jo,C=new W,I=new W,R=new W,K=new W,Z=new U0;for(let L=0;L<G.count;L+=3){_.setFromAttributeAndIndices(G,L,L+1,L+2).getNormal(C);const U=C.x*mt.cx+C.z*mt.cz,O=g?Math.abs(C.x*mt.ax+C.z*mt.az):0,X=1730*Math.max(.125,U,.86*C.y,.84*O),ne=Math.floor(_.getArea()*X*Math.sqrt(Y)+w());for(let ae=0;ae<ne;ae++){if(E.lerpVectors(_.a,_.b,w()).lerp(_.c,1-Math.sqrt(w())),E.y<.128)continue;I.set(0,1,0),Math.abs(C.y)>.94&&I.set(1,0,0),I.cross(C).normalize().applyAxisAngle(C,w()*6.28).addScaledVector(C,d(w,.29,1.19)).normalize(),R.crossVectors(I,C).normalize().applyAxisAngle(I,d(w,-.68,.68)),Z.makeBasis(R,I,K.crossVectors(R,I));const le=d(w,.056,.092),ie=St(w,2).multiplyScalar(d(w,.85,1.57)+.43*C.y);ie.b*=.81,f.add(Z.scale(K.set(1.18*le,le,le)).setPosition(E),ie)}}if(g)return;const V=Te(24642265),$=Te(22652464);for(const L of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[U,O]=J(mt,L,-1.402),[X,ne]=J(mt,L+.023,-1.264),ae=.67*A(L);Q(U,-.012,O,X,ae,ne,.014,.008);for(let le=0;le<5;le++){const ie=L+d(V,-.17,.16),[de,fe]=J(mt,ie,d(V,-1.325,-1.018)),be=A(ie)+d(V,.02,.168);Q(X,ae,ne,de,be,fe,.006,.002);for(let Ce=0;Ce<Math.round(24*Y);Ce++){const Je=Math.sqrt($());Qe(h,X+Je*(de-X),ae+Je*(be-ae),ne+Je*(fe-ne),d($,.18,2.24),Ce*2.4,$()*6,d($,.046,.085),St($,2).multiplyScalar(d($,.91,1.57)))}if(le===1||le===4)for(let Ce=0;Ce<5;Ce++)Qe(c,de,be,fe,V()*6,Ce*2.4,V()*6,d(V,.014,.025),new tt(.75,d(V,.059,.153),.034))}}};Ge&&Pe(!1),ve&&Pe(!0);const Re=(g,w=z)=>{const q=new Hs(g.map(([R,K,Z])=>{const[V,$]=J(Le,R,K);return new W(V,Z,$)})),G=q.getLength(),E=g.length*3,j=10,A=new qa(q,E,1,j),_=A.getAttribute("position"),C=A.getAttribute("normal"),I=new W;for(let R=0;R<=E;R++){const K=R/E;q.getPointAt(K,I);const Z=q.getUtoTmapping(K,K*G)*(g.length-1),V=Math.min(g.length-2,Math.floor(Z)),$=Nt.lerp(g[V][3],g[V+1][3],Z-V);for(let L=0;L<=j;L++){const U=R*(j+1)+L,O=$*(1+.075*Math.sin(6*Math.PI*L/j+3*K));_.setXYZ(U,I.x+O*C.getX(U),I.y+O*C.getY(U),I.z+O*C.getZ(U))}}return w.push(A),q},B=[],se=g=>Re(g.map(([w,q,G,E])=>{const[j,A]=ut(Le,E0+w,L0+q);return[j,A,G,E]}),B);se([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const xe=[],He=(g,w,q,G)=>{const E=new $o(1,1),j=E.getAttribute("position");for(let A=0;A<j.count;A++){const _=j.getX(A),C=j.getZ(A),I=j.getY(A),R=G*(1+.08*Math.sin(5*_+3*C+12*g)+.06*Math.cos(6*C-4*I));j.setXYZ(A,E0+g+_*R,q+I*R*1.25,L0+w+C*R)}xe.push(E),x.push(E)};He(.013,.014,1.605,.168);const nt=Te(23422540);for(let g=0;g<7;g++){const w=g*2.4,q=Math.sin(w),G=Math.cos(w);g<3&&se([[0,.006,.228,.028],[q*.075,G*.075,.119,.026],[q*.125,G*.125,.067,.009]]);const E=d(nt,1.17,1.39),j=.321+.029*Math.sin(2*w+.51)-.1*Math.max(0,q*mt.cx+G*mt.cz-.55),A=q*j+.042,_=G*j+.064;se([[.014,.01,.94+g*.015,.033],[q*.16,G*.16,1.033+g*.016,.021],[A,_,E,.008]]),He(A,_,E+.086,.143+.012*Math.cos(3*w))}const qe=1.432,ot=new $o(1,5).getAttribute("position");for(let g=0;g<ot.count;g++){const w=ot.getX(g),q=ot.getY(g),G=ot.getZ(g),E=.493+.027*Math.sin(10*w+4*G)+.022*Math.cos(13*G-7*q)-.063*q,j=Math.max(.459*q,-.28+.067*q);ot.setXYZ(g,E0+.061+w*E,qe+j,L0+.088+G*E)}const Ee=new jo,_e=new W,Xe=new W,bt=Math.min(1,Math.sqrt(.5/Y)),At=new W,te=new W;for(let g=0;g<Math.round(650*Y);g++){const w=3*Math.floor(nt()*ot.count/3);At.fromBufferAttribute(ot,w).lerp(te.fromBufferAttribute(ot,w+1),nt()),At.lerp(te.fromBufferAttribute(ot,w+2),1-Math.sqrt(nt()));const q=Math.atan2(At.x-E0,At.z-L0),G=Math.acos(Nt.clamp((At.y-qe)/.48,-1,1)),E=At.clone().add(new W(At.x-E0,At.y-qe,At.z-L0).normalize().multiplyScalar(d(nt,.044,.103))),j=.6*Math.max(0,(E.x-E0)*mt.cx+(E.z-L0)*mt.cz-.21);E.x-=j*mt.cx,E.z-=j*mt.cz;let A=1/0;for(const I of xe){const R=I.getAttribute("position");for(let K=0;K<R.count;K+=3){Ee.setFromAttributeAndIndices(R,K,K+1,K+2).closestPointToPoint(E,_e);const Z=_e.distanceToSquared(E);Z<A&&(A=Z,Xe.copy(_e))}}E.sub(Xe).clampLength(0,.196).add(Xe),Q(Xe.x,Xe.y,Xe.z,E.x,E.y,E.z,.0035,.0016,B);const _=nt()<.16,C=d(nt,.68,1.25);for(let I=0;I<4;I++){te.lerpVectors(Xe,E,.37+.21*I);const R=St(nt,2).multiplyScalar(C*(.56+I*.105));R.r*=1.46,R.b*=1.64,_&&I>=2?R.setRGB(.225,.063,.037).multiplyScalar(C):I===3&&nt()<.21&&R.multiplyScalar(1.64),Qe(h,te.x,te.y,te.z,G*.46+d(nt,-.36,.35),q+(I%2?1:-1)*d(nt,.45,1.37),d(nt,-.8,.8),d(nt,.068,.106)*bt,R)}}const Se=Te(2538),ze=Te(2456),ye=Te(24581),Ae=Te(24582),Fe=(g,w,q)=>{const G=g+d(ye,-.026,.026),E=w?-2.522+d(ze,-.01,.01):(Math.abs(G)<.62?-3.207:-3.155)+d(ye,-.009,.011),[j,A]=J(Le,E+.009*G,G),_=w?d(Se,.158,.177):d(Se,.135,.235),C=w?_*q:.053+.086*q;Q(j,0,A,j,C,A,.012,.006,z);const I=w?f:h,R=I.mats.length,K=w?.58:.4,Z=w?.89:.84;we(j,_,A,w?d(ze,.146,.162):.17,w?91:48,1,I,.048,void 0,Se);const V=Math.atan2(Le.az,Le.ax);x[x.length-1].translate(-j,-_,-A).rotateY(V).scale(K,w?q*.87:.34,Z).rotateY(-V).translate(j,C,A);const $=[];for(const U of[-1,1]){const O=new W(j,C*d(ye,.54,.81),A),X=Math.min(d(ye,.131,.178),2.48-U*G),ne=(ie,de,fe)=>new W(j+ie*Le.ax+U*de*Le.cx,fe,A+ie*Le.az+U*de*Le.cz),ae=ne(w?.058+U*.015:U*.023,X*.53,C*d(ye,1.02,1.35)),le=ne(w?.046:U*.017,X,C*d(ye,1.14,1.52));for(const ie of[new k1(O,ae),new k1(ae,le)]){const{start:de,end:fe}=ie;Q(de.x,de.y,de.z,fe.x,fe.y,fe.z,de===O?.005:.003,de===O?.003:.0013,z),$.push(ie)}}const L=new W;for(let U=R;U<I.mats.length;U++){const O=I.mats[U],X=U-R;X%9===8?L.set(j,C*d(Ae,.76,1),A):$[X%4].at(d(Ae,.08,1),L),O.setPosition(L);const ne=Math.min(w?1.03:1.2,L.y/.066);O.scale(L.setScalar(ne));const ae=Nt.smoothstep(O.elements[13],C*.65,C*1.28);I.cols[U].multiplyScalar(.57+.82*ae),I.cols[U].r*=1.21+.55*ae}};for(let g=0;g<22;g++){const w=2.39-g*.226+d(ze,-.016,.016),q=Nt.smoothstep(Math.abs(w),.54,1.64);Fe(w,!0,d(ze,.15,.34)+.42*q),Fe(w,!1,d(ze,.28,.62))}const Ve=Te(22032),Be=Te(25381),We=new W;for(const[g,w,q]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[G,E]=J(Le,d(Ve,-2.955,-2.84),.36+(w-.36)*.36),[j,A]=J(Le,g,w);Q(G,0,E,j,q,A,.014,.003,z);for(let _=0;_<6;_++){const C=.38+_*.101,I=new W(G+(j-G)*C,q*C,E+(A-E)*C),R=d(Ve,-.115,.095),K=(_%2?-1:1)*d(Ve,.085,.19),Z=I.clone().add(new W(R*Le.ax+K*Le.cx,d(Ve,.075,.185),R*Le.az+K*Le.cz));Q(I.x,I.y,I.z,Z.x,Z.y,Z.z,.004,.0015,z);for(let V=0;V<Math.round(52*Y);V++){We.lerpVectors(I,Z,d(Be,.17,1));const $=St(Be,2).multiplyScalar(d(Be,.53,1.14));$.b*=1.29,Qe(h,We.x,We.y,We.z,d(Be,.35,2.18),V*2.4+_,d(Be,-.65,.65),d(Be,.046,.093),$)}}}{((G,E,j,A,_)=>{for(let C=0;C<_*Y;C++){const I=k()*E,K=(k()<.5?-1:1)*(j-.03-Math.pow(k(),3)*.4),Z=G.ox+G.ax*I+G.cx*K,V=G.oz+G.az*I+G.cz*K;k()<.62?Qe(b,Z,A+.006,V,-Math.PI/2+d(k,-.45,.45),k()*6.3,d(k,-.3,.3),d(k,.04,.065),Oo(k).multiplyScalar(d(k,.85,1.25))):Qe(y,Z,A+.012,V,-Math.PI/2+d(k,-.6,.6),k()*6.3,d(k,-.6,.6),d(k,.07,.11),new tt(d(k,.42,.58),d(k,.28,.38),d(k,.1,.16)))}})(K0,go,k0,i0,64);const w=Te(60613);((G,E,j,A,_,C)=>{for(let I=0;I<C;I++){const R=d(w,E,j),Z=(I%2===0?-1:1)*(A-d(w,.28,.8)),V=Math.round(d(w,7,15));for(let $=0;$<V;$++){const L=Math.pow(w(),.7)*d(w,.16,.32),U=w()*Math.PI*2,O=R+Math.cos(U)*L*1.6,X=Math.max(-A+.22,Math.min(A-.22,Z+Math.sin(U)*L)),ne=G.ox+G.ax*O+G.cx*X,ae=G.oz+G.az*O+G.cz*X;if(w()<.72)Qe(b,ne,_+.006+$*4e-4,ae,-Math.PI/2+d(w,-.3,.3),w()*6.3,d(w,-.25,.25),d(w,.075,.11),Oo(w).multiplyScalar(d(w,1,1.3)));else{const ie=w()<.5?new tt(d(w,.5,.62),d(w,.33,.42),d(w,.1,.15)):new tt(d(w,.32,.42),d(w,.2,.26),d(w,.08,.12));Qe(y,ne,_+.02,ae,-Math.PI/2+d(w,-.7,.7),w()*6.3,d(w,-.9,.9),d(w,.11,.16),ie)}}}})(K0,1,go-.3,k0,i0,3)}const ke=[],rt=()=>{if(!ke.length)return;const g=Te(31702974),w=new W,q=Math.atan2(-Ht.ax,-Ht.az);for(let G=0;G<Math.round(1888*Y);G++){const[E,j]=ke[G%ke.length];w.lerpVectors(E,j,d(g,.06,1));const[A,_]=ut(Ht,w.x,w.z),C=Math.min(.79+A,-.18-A,-_-.97),I=Math.min(d(g,.145,.218),.83*C),R=(g()<.17?new tt(.103,.154,.052):new tt(.05,.079,.039)).multiplyScalar(d(g,.62,1.44)),K=q+d(g,-1.3,1.3);zs.set(d(g,.92,2.97),K,d(g,-1.06,1.06),"YXZ"),Fs.set(I*d(g,1.46,1.87),I,I),h.add(Rs.compose(w,Ia.setFromEuler(zs),Fs),R)}},et=(g,w,q)=>{const G=g<0,E=Te(G?2363:2974),j=Te(G?29742363:23632974),A=(R,K,Z)=>{const[V,$]=J(Ht,R,g*K);return new W(V,Z,$)},_=[],C=(R,K,Z,V=0)=>{Q(R.x,R.y,R.z,K.x,K.y,K.z,Z,Z*.72);for(let $=0;$<V;$++){const L=R.clone().lerp(K,($+d(E,.27,.99))/V),[U,O]=ut(Ht,L.x,L.z),X=U>.301,ne=O*g<1.048,ae=O*g+d(E,ne?-.185:-.121,.132),le=!G&&L.y<2.64&&!ne?Math.max(1.159,ae):ae,ie=U+d(E,-.087,.104),de=X?L.y-d(E,.05,.151):ne?Math.max(no.gateway.top+.155-.145*(le/.98)**2,L.y+d(E,.036,.104)+.065*Math.sin(8*O)**4):L.y+d(E,-.108,.143),fe=A(X?d(E,.32,.383):!G&&le>1.19?Math.min(ie,-.03):ie,le,de);Q(L.x,L.y,L.z,fe.x,fe.y,fe.z,.0034,.0014),_.push([L,fe,E()<.4&&fe.y>2.25])}return K};if(G){const R=C(A(-.198,1.74,0),A(-.202,1.81,.52),.043),K=C(R,A(-.216,1.762,.937),.031),Z=C(K,A(-.213,1.32,1.32),.021),V=C(Z,A(-.223,1.22,1.87),.013),$=C(V,A(-.152,1.31,2.285),.011),L=C(K,A(-.224,1.914,1.56),.022),U=C(L,A(-.205,1.745,2.285),.013),O=Te(31702363),X=(ie,de,fe)=>{const be=C(ie,A(d(O,-.509,-.431),de,fe),.011);for(let Ce=0;Ce<8;Ce++){const Je=Ce*2.4+O(),Ue=A(d(O,-.611,-.376),Math.max(1.089,de+d(O,.184,.342)*Math.cos(Je)),fe+d(O,.174,.331)*Math.sin(Je)),yt=ie.clone().lerp(be,d(O,.71,1));ke.push([yt,C(yt,Ue,.005)])}};X(Z,1.41,1.597),X(V,1.306,1.911),X($,1.772,2.134),X(U,2.254,2.112),X(L,1.858,1.711),X(L,2.276,1.473),X(L,2.649,1.884),X(K,2.115,1.034),C(U,A(.05,1.376,2.37),.009,8),C(U,A(.13,2.153,2.28),.008,7);const ne=C($,A(.064,1.128,2.62),.01,6),ae=C(ne,A(.241,1.462,2.435),.008,6);C(ae,A(.277,1.124,2.205),.006,7),C(ne,A(-.021,1.345,2.712),.007,5);let le=ne;for(const ie of[.932,.745,.556,.367,.178,-.011,-.2]){const de=no.gateway.top+.08-.145*(ie/.98)**2;le=C(le,A(.187+.012*Math.sin(ie*6),ie,de+.009),.009,3),ie===.745&&C(le,A(.383,.619,2.629),.004,3)}}else{const R=C(A(-.191,1.43,0),A(-.192,1.356,.72),.023),K=C(R,A(-.193,1.536,1.53),.018),Z=C(K,A(-.22,1.295,2.231),.013),V=C(Z,A(.005,1.16,2.555),.011,8);C(V,A(.091,1.167,2.353),.008,5),C(V,A(.015,1.576,2.68),.009,6);const $=C(V,A(.176,.924,2.516),.007,2),L=C($,A(.197,.705,2.567),.006,3);C(L,A(.337,.34,2.65),.005,2),C(Z,A(-.122,1.77,2.448),.008,6),C(Z,A(.025,1.181,2.289),.007,6)}const I=new W;for(let R=0;R<w;R++){const[K,Z]=_[R%_.length];I.lerpVectors(K,Z,d(j,.195,1));const V=St(j,R%5?1:2).multiplyScalar(d(j,.62,1.28)),[$,L]=ut(Ht,I.x,I.z),U=Math.abs(L)<1.106&&$<.329,O=U?d(j,.66,1.257):d(j,.45,2.67);Qe(h,I.x,I.y,I.z,O,R*2.4,d(j,-.39,.39),d(j,.059,U?.105:.128),V)}for(let R=0;R<q;R++){const[K,Z,V]=_[R%_.length],$=V&&j()<(G?.67:.48);I.lerpVectors(K,Z,d(j,$?.78:.68,1));const L=$?new tt(d(j,.26,.55),d(j,.012,.04),d(j,.17,.38)):St(j,1).multiplyScalar(d(j,.44,1));Qe(l,I.x,I.y,I.z,j()*6,j()*6,j()*6,d(j,.021,$?.043:.05),L)}},gt=[];for(const g of o.climbers){const w=g.q[0]-g.p[0],q=g.q[1]-g.p[1],G=Math.hypot(w,q);if(G<1)continue;const E=w/G,j=q/G,[A,_]=Qo(...g.p),C=A>29&&A<29.6&&_<-1.7&&_>-2.1,I=g.p[0]===-184.28&&g.p[1]===9.32&&g.q[0]===-187.71&&g.q[1]===11.38,R=g.shadeHost||I||A>8&&A<26.1&&Math.abs(_)<2.3||C?Qt():void 0,[K,Z]=ut(Le,...g.p),V=Math.hypot(K+3.384,Z-2.459)<.05&&Math.abs(G-17.1)<.05&&Math.abs(g.top-1.95)<.01,[$,L]=ut(to,...g.p),U=Math.abs($-1.205)<.02&&Math.abs(L+1.261)<.02,[O,X]=ut(mt,...g.p),ne=Math.abs(O+8.048)<.01&&Math.abs(X+1.904)<.01&&Math.abs(G-6)<.01,[ae,le]=ut(ro,...g.p),ie=Math.abs(ae+15.2)<.06&&Math.abs(G-4.664)<.02,de=(ie||Math.abs(ae+10.57)<.05&&Math.abs(G-4.5)<.01)&&le>1.8&&le<2.3&&g.base===void 0,fe=Math.max(1,Math.floor(G/3.2));for(let be=0;be<fe;be++){const Ce=a()>.8&&g.base===void 0;if(Ce&&!ne&&!de)continue;const Ue=Ce?de?ie?2.649977:2.82019:3.48:(be+.5)*(G/fe)+(g.base===void 0?d(a,-.6,.6):0),yt=Ce?0:g.base===void 0?d(a,1.4,2.6):G,wt=g.p[0]+E*(g.stemAt??Ue)+g.n[0]*.12,Yt=g.p[1]+j*(g.stemAt??Ue)+g.n[1]*.12;if(n(wt,Yt,.05))continue;const Et=V&&be===0?Qt():void 0,r0=g.top===2.42&&g.base===1.65&&Math.abs(ut(Ht,...g.p)[0]-.16)<.001,e0=h.mats.length,ft=l.mats.length,Tt=r0?po([P,h.mats,h.cols,l.mats,l.cols]):void 0,Rt=de?po([P,h.mats,h.cols,l.mats,l.cols]):void 0,Wt=0;Q(wt-g.n[0]*.06,Wt,Yt-g.n[1]*.06,wt-g.n[0]*.04,g.top*.7,Yt-g.n[1]*.04,.045,.028);const Ct=ne?po([P,h.mats,h.cols,l.mats,l.cols]):void 0;for(let It=0;!Ce&&It<2;It++){const kt=d(a,-.5,.5);a(),Q(wt-g.n[0]*.04,g.top*.45,Yt-g.n[1]*.04,wt+E*kt-g.n[0]*.03,g.top-d(a,.3,.6),Yt+j*kt-g.n[1]*.03,.018,.01)}const jt=Math.round(yt*62*Y);for(let It=0;It<jt;It++){const kt=d(a,-.5,.5)*yt,Ut=Math.pow(a(),.7),Xt=g.top+.2-Ut*(g.base===void 0?Math.min(2.4,g.top*.85):g.top-g.base)*(.55+.45*Math.cos(kt*1.4));if(Xt<.25)continue;const n0=.08+d(a,0,.3)*(1-Ut*.6)+(Xt>g.top-.25?d(a,-.35,.05):0),xt=d(a,.14,.26),Ft=a(),t0=Math.round(d(a,14,26)),Gt=Oo(a);Ft<.25&&Gt.setRGB(d(a,.42,.55),d(a,.01,.03),d(a,.08,.14));for(let Mt=0;Mt<t0+14;Mt++){const c0=d(a,-1,1)*xt,x0=d(a,-1,.6)*xt,N0=d(a,-.4,1)*xt,X0=g.p[0]+E*(Ue+kt+c0)+g.n[0]*(n0+N0),eo=Xt+x0,uo=g.p[1]+j*(Ue+kt+c0)+g.n[1]*(n0+N0);if(eo<.15||n(X0,uo,-.05)&&eo<2)continue;const yo=U&&ut(to,X0,uo)[0]<1.99?po([h.mats,h.cols,l.mats,l.cols]):void 0;if(Mt<t0){const pa=Gt.clone().multiplyScalar(d(a,.8,1.15));Qe(l,X0,eo,uo,a()*6,a()*6,a()*6,d(a,.045,.07),pa)}else Qe(h,X0,eo,uo,a()*6,a()*6,a()*6,d(a,.08,.12),St(a,1));yo==null||yo()}}if(Rt){const It=Ce?ie?910:1036:h.mats.length-e0,kt=Ce?ie?1329:1464:l.mats.length-ft;Rt();const Ut=Te(ie?24612455:24552800),Xt=(Mt,c0,x0)=>new W(g.p[0]+E*Mt+g.n[0]*x0,c0,g.p[1]+j*Mt+g.n[1]*x0),n0=(Mt,c0,x0)=>Q(Mt.x,Mt.y,Mt.z,c0.x,c0.y,c0.z,x0,.56*x0),xt=Xt(Ue,-.01,.103),Ft=Xt(Ue,.91,.142);n0(xt,Ft,.033);const t0=[];for(const[Mt,c0]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const x0=c0+(ie?.93+.42*Mt:0),N0=Xt(Ue+Mt*.38,x0*.79,.175);n0(Ft,N0,.014);const X0=Xt(Ue+Mt,x0,d(Ut,.19,.27));n0(N0,X0,.009);for(let eo=0;eo<12;eo++){const uo=N0.clone().lerp(X0,.08+eo/12),yo=uo.clone().addScaledVector(new W(E,0,j),d(Ut,-.18,.18)).addScaledVector(new W(g.n[0],0,g.n[1]),d(Ut,.015,.16));yo.y+=d(Ut,-.205,.12),n0(uo,yo,.0035),t0.push([uo,yo])}}const Gt=()=>{const Mt=new W;for(let c0=0;c0<It+kt;c0++){const x0=c0>=It,[N0,X0]=t0[c0%t0.length];Mt.lerpVectors(N0,X0,d(Ut,x0?.71:.06,1));const eo=x0?Oo(Ut).multiplyScalar(d(Ut,.36,.83)):St(Ut,1).multiplyScalar(d(Ut,.66,1.04));x0&&(eo.g*=.6),Qe(x0?l:h,Mt.x,Mt.y,Mt.z,Ut()*6.28,Ut()*6.28,Ut()*6.28,x0?d(Ut,.022,.044):d(Ut,.082,.124),eo)}};Ce?gt.push(Gt):Gt()}if(Tt){const It=h.mats.length-e0,kt=l.mats.length-ft;Tt(),et(Math.sign(ut(Ht,...g.p)[1]),It,kt)}if(Ct){Ct();const It=Te(24642265),kt=Te(25392196),Ut=(t0,Gt,Mt)=>new W(wt+E*t0+g.n[0]*(Mt-.12),Gt,Yt+j*t0+g.n[1]*(Mt-.12)),Xt=(t0,Gt,Mt,c0)=>Q(t0.x,t0.y,t0.z,Gt.x,Gt.y,Gt.z,Mt,c0),n0=Ut(0,g.top*.7,.08),xt=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Ft=new W;for(const t0 of xt){let Gt=n0;for(const[Mt,[c0,x0]]of t0.entries()){const N0=Ut(c0,x0,d(It,.16,.24));Xt(Gt,N0,.015-.002*Mt,.013-.002*Mt);const X0=Mt===0?4:7;for(let eo=0;eo<X0;eo++){const uo=Gt.clone().lerp(N0,(eo+.5)/X0),yo=Ut(c0+d(It,-.165,.173),x0+d(It,-.155,.128),d(It,.25,.46));Xt(uo,yo,.004,.0017);const pa=It()<(x0>1.66?.42:.14),Va=Math.round(28*Y);for(let rs=0;rs<Va;rs++){Ft.lerpVectors(uo,yo,Math.sqrt((rs+kt())/Va));const Br=St(kt,kt()<.37?2:1).multiplyScalar(d(kt,.72,1.48));Qe(h,Ft.x,Ft.y,Ft.z,d(kt,.38,2.62),rs*2.4,kt()*6.28,d(kt,.058,.11),Br)}if(pa)for(let rs=0;rs<Math.round(8*Y);rs++)Ft.lerpVectors(uo,yo,d(kt,.72,1)),Qe(l,Ft.x,Ft.y,Ft.z,kt()*6,kt()*6,kt()*6,d(kt,.028,.054),new tt(d(kt,.65,.94),d(kt,.045,.137),.027))}Gt=N0}}}if(!Ce){for(const It of[1.2,2,2.8]){if(ne||Rt||g.base!==void 0||It>g.top-.15||It<Wt+.3)continue;const kt=g.p[0]+E*Ue+g.n[0]*.035,Ut=g.p[1]+j*Ue+g.n[1]*.035;T.obox(kt,Ut,E,j,yt+.4,.008,It-.004,It+.004)}Et==null||Et(),re.push({x:wt,z:Yt,kind:"cicada"})}}if(V){const be=Te(2203),Ce=Te(22033),Je=Math.atan2(g.n[0],g.n[1]),Ue=(yt,wt,Yt,Et=!1)=>{const r0=Re(yt.map(([ft,Tt],Rt)=>{const[Wt,Ct]=ut(Le,g.p[0]+E*ft+g.n[0]*.094,g.p[1]+j*ft+g.n[1]*.094);return[Wt,Ct,Tt,wt*.79**Rt]})),e0=yt[0][0]>2.5;for(let ft=Yt;ft<yt.length;ft++)for(let Tt=0;Tt<4;Tt++){const Rt=r0.getPoint((ft-1+(Tt+.85)/4)/(yt.length-1)),Wt=(Tt%2?-1:1)*d(Ce,.041,.133),Ct=d(Ce,.014,.06),jt=Rt.clone().add(new W(E*Wt+g.n[0]*Ct,d(Ce,-.17,.08),j*Wt+g.n[1]*Ct));Q(Rt.x,Rt.y,Rt.z,jt.x,jt.y,jt.z,.005,.0018,z);for(let It=0;It<Math.round(17*Y);It++){const{x:kt,y:Ut,z:Xt}=Rt.clone().lerp(jt,be());Et&&It%5===0&&Qe(l,kt,Ut,Xt,be()*6,be()*6,be()*6,.051,Oo(be));const n0=It%3?2.68:.42;Qe(h,kt,Ut,Xt,n0+d(be,-.24,.24),Je+d(be,-.42,.42),d(be,-1.18,1.18),d(be,.094,e0?.188:.158),St(be,1).multiplyScalar(d(be,.21,e0?.57:.76)))}}};Ue([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Ue([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Ue([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Ue([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Ue([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Ue([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Ue([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Ue([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Ue([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Ue([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Ue([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Ue([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(R==null||R(),I)for(const be of[1,-1]){const Ce=be<0,Je=Ce?"np-bougainvillea-1":"np-bougainvillea-2",Ue=c1.climbers.find(Wt=>Wt.id===Je),[yt,wt]=Ue.at,Yt=Te(hs(Je)),Et=Te(hs(Je+"-leaves")),r0=(Wt,Ct,jt)=>new W(yt+E*be*Wt+g.n[0]*jt,Ct,wt+j*be*Wt+g.n[1]*jt),e0=(Wt,Ct,jt)=>Q(Wt.x,Wt.y,Wt.z,Ct.x,Ct.y,Ct.z,jt,.78*jt),ft=Ue.from??1;let Tt=r0(0,-.025,.108);if(Ce){const Wt=r0(.06,.85,.09),Ct=r0(.032,1.96,.15);e0(Tt,Wt,.051),e0(Wt,Ct,.043),Tt=Ct}const Rt=Ce?10:15;for(let Wt=0;Wt<Rt;Wt++){const Ct=ft+(Ue.height-ft-.18)*Wt/(Rt-1),jt=r0(.105+.07*Math.sin(Wt*.81),Ct,.12+.02*Math.cos(Wt));e0(Tt,jt,.035-.022*Wt/Rt),Tt=jt;const It=r0(d(Yt,.08,.33),Ct+.05,.24);e0(jt,It,.011);const kt=Wt>Rt*.37&&Yt()<.72;for(let Ut=0;Ut<8;Ut++){const Xt=r0(d(Yt,.06,.49),Ct+d(Yt,-.17,.14),d(Yt,.31,.54));e0(It,Xt,.004);for(let n0=0;n0<Math.ceil(10*Y);n0++){const xt=It.clone().lerp(Xt,Et());if(Qe(h,xt.x,xt.y,xt.z,Et()*6,Et()*6,Et()*6,d(Et,.075,.124),St(Et,1)),kt&&n0%2===0){const Ft=It.clone().lerp(Xt,d(Et,.72,1));Qe(l,Ft.x,Ft.y,Ft.z,Et()*6,Et()*6,Et()*6,d(Et,.044,.061),Oo(Et))}}}}}}const pt=(g,w,q,G,E,j=!1)=>{const A=g===-168.46&&w===11.7&&!hn(g,w);if(!A&&n(g,w,.3))return;const _=Te(Math.round(g*1009+w*1709)),C=Te(Math.round(w*1777+g*379)),I=new W(g+d(_,-.14,.14),q*.49,w+d(_,-.14,.14));j&&(I.y=2.69),Q(g,j||A?-.02:0,w,I.x,I.y,I.z,.16,.11);const R=E?6:5;for(let K=0;K<=R;K++){const Z=K*2*Math.PI/R+d(_,-.25,.25),V=K===R?0:G*d(_,.36,.52),$=new W(g+Math.cos(Z)*V,q*(K===R?.87:d(_,.65,.78)),w+Math.sin(Z)*V);if(j&&K<R){const[,L]=ut(mt,$.x,$.z),U=Nt.smoothstep(L,-2.12,-1.34);$.y+=U*(.285+.033*Math.sin(3.7*Z)),$.x-=.11*U*mt.cx,$.z-=.11*U*mt.cz}Q(I.x,I.y,I.z,$.x,$.y,$.z,.084,.043);for(let L=0;L<6;L++){const U=Z+L*2.4,O=G*d(_,.11,.27),X=$.clone().add(new W(O*Math.cos(U),G*d(_,-.025,.21),O*Math.sin(U)));Q($.x,$.y,$.z,X.x,X.y,X.z,.034,.012);const ne=G*d(_,.14,.21),ae=j&&K<R?.68+.055*Math.sin(U*3.7):.82;me(X.x,X.y,X.z,ne*ae,.84);for(let le=0;le<18;le++){const ie=le*2.4+U,de=(le+.5)/9-1,fe=Math.sqrt(1-de*de),be=new W(Math.cos(ie)*fe,de*.84,Math.sin(ie)*fe).multiplyScalar(ne);j&&K<R&&(be.multiplyScalar(.93+.1*Math.cos(7*ie)),be.y+=ne*.09);const Ce=X.clone().addScaledVector(be,.53),Je=X.clone().add(be);Q(X.x,X.y,X.z,Je.x,Je.y,Je.z,.011,.004);for(let Ue=0;Ue<Math.ceil(6+6*Y);Ue++){const yt=Je.clone().lerp(Ce,C()*.42);Qe(h,yt.x,yt.y,yt.z,d(C,.55,2.25),Math.PI/2-ie+d(C,-1.35,1.35),d(C,-.75,.75),d(C,.1,.18),St(C,L%3===0?2:0))}}}}return ee.push({x:g,z:w,r:.3}),re.push({x:g,z:w,kind:"cicada"}),I},st=(g,w,q)=>{const G=g+d(a,-.4,.4),E=w+d(a,-.4,.4);Q(g,0,w,G,q,E,.26,.2,D),Q(G,q-.6,E,G,q+.15,E,.3,.34,D);const j=26;for(let A=0;A<j;A++){const _=A%3===0,C=_?d(a,.35,.75):d(a,-.45,.1),I=A*2.399+a()*.25;Qe(p,G,q+(_?.12:0),E,C,I,d(a,-.15,.15),(_?.75:1)*d(a,.9,1.15),St(a,2))}ee.push({x:g,z:w,r:.35})},at=(g,w,q)=>{Q(g,0,w,g,q*.3,w,.12,.1);const G=new ko(.06,.5,q-.7,10,6),E=G.getAttribute("position");for(let A=0;A<E.count;A++){const _=E.getY(A)/(q-.7)+.5,C=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,I=Math.atan2(E.getZ(A),E.getX(A)),R=C*(.9+.15*Math.sin(I*5+_*9));E.setXYZ(A,Math.cos(I)*R,E.getY(A),Math.sin(I)*R)}G.computeVertexNormals(),G.translate(g,.7+(q-.7)/2,w),x.push(G);const j=Math.round(1700*Y);for(let A=0;A<j;A++){const _=a(),C=.6+_*(q-.6),I=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,R=a()*Math.PI*2;Qe(f,g+Math.cos(R)*I,C,w+Math.sin(R)*I,d(a,-1.2,0),R+Math.PI/2,d(a,-.5,.5),d(a,.13,.18),St(a,1))}},[Me,De]=J(Le,-2.93,-.24);if(!n(Me,De,.3)){const g=Te(22031),w=I=>{const R=Re(I),K=z[z.length-1],{radialSegments:Z,tubularSegments:V}=K.parameters,$=K.getAttribute("position"),L=$.count-Z-1,U=new qo,O=[];for(let X=1;X<Z-1;X++)O.push(0,X+1,X);return U.setFromPoints(Array.from({length:Z},(X,ne)=>new W().fromBufferAttribute($,L+ne))),U.setIndex(O),U.computeVertexNormals(),z.push(U),{limb:R,steps:V,tube:K}},{tube:q}=w([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),G=q.getAttribute("position"),E=q.getAttribute("normal"),j=q.getAttribute("uv");for(let I=0;I<G.count;I++){const R=G.getY(I),K=E.getX(I),Z=E.getZ(I),V=K*Le.cx+Z*Le.cz,$=K*Le.ax+Z*Le.az;if(j.setXY(I,-2+.112*$,.112*V),R<=.01||R>=1.95)continue;const L=(X,ne)=>1-Nt.smoothstep(Math.abs(R-X),0,ne),U=.025*L(.68,.66)-.017*L(1.42,.49),O=.021*L(.11,.21)+.009*L(.79,.17)+(.009+.021*Math.max(0,$+.35*V))*L(1.26,.24)+.012*L(1.8,.15);G.setXYZ(I,G.getX(I)+K*O+Le.cx*U,R,G.getZ(I)+Z*O+Le.cz*U)}w([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),w([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),w([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),w([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const A=Te(22034),_=new W,C=(I,R,K)=>{const{limb:Z,steps:V}=w([I,R,K]),$=[];for(let U=0;U<11;U++){const O=Z.getPointAt(1-Math.floor((10-U)/2)/V),X=U*2.4+g(),ne=d(g,.083,.235),ae=O.clone().add(new W(ne*Math.sin(X),d(g,-.08,.2),ne*Math.cos(X)));Q(O.x,O.y,O.z,ae.x,ae.y,ae.z,.009,.003,z),$.push([O,ae])}const L=Math.round(162*Y)+Math.round(59*Y);for(let U=0;U<L;U++){const[O,X]=$[U%$.length];_.lerpVectors(O,X,d(A,.56,1));const ne=Math.atan2(X.x-O.x,X.z-O.z)+2.4*Math.floor(U/$.length),ae=Nt.smoothstep(_.y,2.58,3.32),le=St(A,1).multiplyScalar(d(A,.24,.55)+.19*ae);le.r*=1.1,le.b*=1.94,Qe(h,_.x,_.y,_.z,d(A,.9,2.67),ne,d(A,-.72,.72),d(A,.13,.222),le)}};C([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),C([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),C([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),C([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),C([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),C([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),C([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),C([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),C([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),C([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}pt(-149.3,37,4.6,2.6,!0),pt(-147.2,42.8,4.2,2.4,!0),pt(-168.46,11.7,6,3.4,!1),pt(-163,15.9,5.2,3,!1);{const q=25*Math.PI/180,G=(A,_,C)=>new W(-175.35+A*Math.cos(q)+C*Math.sin(q),_,7-A*Math.sin(q)+C*Math.cos(q)),E=A=>{const _=A.map(([C,I,R])=>G(C,I,R));for(let C=1;C<_.length;C++){const I=_[C-1],R=_[C],K=A[C][3];Q(I.x,I.y,I.z,R.x,R.y,R.z,A[C-1][3],K),P.push(new Aa(K,10,8).translate(R.x,R.y,R.z))}};E([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]]),E([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),E([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),E([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),E([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const j=Te(122205);for(const[A,_,C,I]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const R=G(A,_,C);for(let K=0;K<16;K++){const Z=K*2.4;Qe(h,R.x+I*.68*Math.cos(Z),R.y+I*.68,R.z+I*.68*Math.sin(Z),d(j,.2,1.4),Z,0,d(j,.07,.14),St(j,2))}}ee.push({x:-175.35,z:7,r:.3}),re.push({x:-175.35,z:7,kind:"cicada"})}const $e=pt(-158.37,62.56,4,2.2,!0,!0);pt(-139,47,5,3,!1),pt(-166.5,79.7,4.2,2.4,!0);const dt=Qt();st(-188.4,75.6,9),dt();for(const[g,w,q]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])st(g,w,q);for(const[g,w,q]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])at(g,w,q);const it=(g,w,q)=>{for(let E=0;E<34;E++){const j=E/34,A=.15+j*1.15,_=new tt(d(a,.1,.14),d(a,.2,.25),d(a,.15,.19));Qe(m,g,.04,w,-A,E*2.399+a()*.2,0,q*(1.05-j*.45)*d(a,.9,1.1),_)}ee.push({x:g,z:w,r:.35*q+.2})},lt=(g,w,q=1)=>{for(let G=0;G<12;G++){const E=a()*6.3,j=d(a,.1,.6);Q(g,0,w,g+Math.sin(E)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,w+Math.cos(E)*Math.sin(j)*.5*q,.012*q,.01*q),Qe(m,g+Math.sin(E)*Math.sin(j)*.5*q,Math.cos(j)*.5*q,w+Math.cos(E)*Math.sin(j)*.5*q,-j-.2,E,d(a,-.3,.3),d(a,.5,.75)*q,St(a,0))}for(let G=0;G<4;G++){const E=g+d(a,-.25,.25),j=d(a,.85,1.1)*q,A=w+d(a,-.25,.25);Q(g,0,w,E,j,A,.009*q,.005*q),Qe(c,E,j,A,0,a()*6,1.4,.06,new tt(.8,.28,.03))}ee.push({x:g,z:w,r:.4})},ct=Qt();st(-169.9,11.6,5.4),ct(),st(-169.7,28.4,4.3),lt(-178.87,26.5,2.4),lt(-178.15,26.19,2.1),lt(-172.2,28.4),it(-178,28.1,.75),it(-183.1,12.5,.9),it(-169.4,12.2,.7);const zt=(g,w,q,G,E,j,A=0,_=0)=>{const C=Math.hypot(q-g,G-w),I=(q-g)/C,R=(G-w)/C,K=new Go(C-A,E-.08,j-.1);if(_>0){const V=K.getAttribute("position");for(let $=0;$<V.count;$++)V.getX($)<0&&V.setX($,V.getX($)+_)}K.rotateY(-Math.atan2(R,I)),K.translate((g+q-A*I)/2,(E-.08)/2,(w+G-A*R)/2),x.push(K);const Z=Math.round(C*j*260*Y);for(let V=0;V<Z;V++){const $=d(a,0,C-A),L=a();let U=d(a,-.5,.5)*j,O=d(a,.05,E);L<.4?O=E+d(a,-.04,.02):U=(L<.7?-.5:.5)*j+d(a,-.03,.03);const X=$<_?po([f.mats,f.cols]):void 0;Qe(f,g+I*$-R*U,O,w+R*$+I*U,d(a,-1.5,1.5),a()*6.3,d(a,-1,1),.07*d(a,.8,1.2),St(a,1)),X==null||X()}for(let V=.3;V<C-A;V+=.6)ee.push({x:g+I*V,z:w+R*V,r:j*.5+.05})};for(const[g,w,q]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const G=g<=.2?Qt(!0):void 0,E=g===3.1?4.75-g:0;zt(...J(mt,g,1.23),...J(mt,w,1.23),q,.59,0,E);for(let j=g+.28;j<w;j+=.47){const[A,_]=J(mt,j,1.11),C=j<g+E?Qt(!0):void 0;we(A,q-.1,_,.24,95,0,h,.072,{col:()=>new tt(.36,.45,.84),frac:.24,sc:c,size:.043}),C==null||C()}G==null||G()}{const g=Te(22862540),w=new Go(2,2,2,27,9,6).toNonIndexed(),q=w.getAttribute("position");for(let ae=0;ae<q.count;ae++){const le=q.getX(ae),ie=q.getY(ae),de=q.getZ(ae),fe=Nt.smoothstep(ie,.35,1),be=1-Nt.smoothstep(le,-1,-.74),Ce=1.63+1.49*le+be*(.093*de*de+.06*fe),Je=Nt.smoothstep(Ce,2.02,3.1),Ue=1.29-.15*be+.044*Math.sin(Ce*5+de)+.024*Math.cos(13*Ce-de)-.047*de*de,yt=Nt.lerp(Ue,1.46,Je),wt=ie===-1?-.01:.24+(yt-.24)*(.5+.5*ie),Yt=Nt.clamp(.235+.2*Ce,.425,.835),Et=1-Nt.smoothstep(wt-Yt,.03,.35),r0=1.284+de*(.235-.042*fe-.046*be)+.013*Math.sin(9*Ce+ie),e0=Nt.lerp(r0,1.23+.245*de,Je),ft=Nt.lerp(e0,.984+.009*Math.sin(13*Ce),Et*Math.max(0,-de)),[Tt,Rt]=J(mt,Ce,ft);q.setXYZ(ae,Tt,wt,Rt)}w.computeVertexNormals(),x.push(w);const G=new W,E=new W,j=new W,A=new W,_=new W,C=new W,I=new W,R=new U0,K=new W,Z=new W,V=Te(25402286),$=Te(22862541),L=new jo(G,E,j);for(let ae=0;ae<q.count;ae+=3){G.fromBufferAttribute(q,ae),E.fromBufferAttribute(q,ae+1),j.fromBufferAttribute(q,ae+2),L.getNormal(A);const le=-A.x*mt.cx-A.z*mt.cz,ie=-A.x*mt.ax-A.z*mt.az,de=Math.max(.08,le,ie*1.52,A.y*.55),fe=Math.floor(685*Math.sqrt(Y)*L.getArea()*de+g());for(let be=0;be<fe;be++){I.lerpVectors(G,E,g()).lerp(j,1-Math.sqrt(g()));const[Ce,Je]=ut(mt,I.x,I.z);if(I.y<Math.min(.87,Math.max(.45,.26+.2*Ce)))continue;C.set(0,1,0),Math.abs(A.y)>.94&&C.set(1,0,0),C.cross(A).normalize().applyAxisAngle(A,V()*Math.PI);const Ue=Nt.smoothstep(I.y,.58,1.37),yt=Nt.smoothstep(Ce,2.16,3.1),wt=Nt.smoothstep(Ce,.31,2.95)*(.36+.64*Ue),Yt=St(V,V()<.26+.55*wt?2:1).multiplyScalar((d(V,.86,1.51)+.28*Ue)*(1+.19*wt));Yt.r*=1+.28*Ue+.21*wt,Yt.b*=1-.14*Ue-.17*wt;for(const Et of[-1,1]){_.copy(C).multiplyScalar(Et).addScaledVector(A,d(V,.27,.83)),_.y+=d(V,-.21,.16)+.25*Ue,_.normalize(),K.crossVectors(_,A).normalize().applyAxisAngle(_,d(V,-.62,.62)),R.makeBasis(K,_,Z.crossVectors(K,_));const r0=.89*(Je-.921);R.scale(Z.setScalar(Math.min(r0,d(V,.049-.01*yt,.09-.025*yt)))).setPosition(I),f.add(R,Yt.clone().multiplyScalar(d(V,.79,1.18)))}if(I.y>1.01&&Je<1.26&&$()<.031){const Et=new tt(.35,.48,.91).multiplyScalar(d($,.81,1.13));for(let r0=0;r0<4;r0++)Qe(c,I.x,I.y,I.z,$()*6,r0*2.4,$()*6,d($,.024,.043),Et)}}}const U=new Go(2,2,2,20,9,5).toNonIndexed(),O=U.getAttribute("position");for(let ae=0;ae<O.count;ae++){const le=O.getX(ae),ie=O.getY(ae),de=O.getZ(ae),fe=4.033+.941*le,be=Nt.smoothstep(fe,3.1,3.44),Ce=Nt.smoothstep(fe,3.77,4.38),Je=Ce*Math.sin(Math.PI*Nt.clamp((fe-3.77)/1.31,0,1)),Ue=de*de*Nt.smoothstep(ie,.48,1),wt=.588+(1.46+be*(.029+.019*Math.sin(fe*9+de)-.043*Ue)+Je*(.21-.109*Ue+.016*Math.cos(21*fe))-.588)*(.5+.5*ie),Yt=Nt.smoothstep(wt,.845,1.22),r0=1.23+(.245+be*(.009*Math.sin(fe*11+ie)-.046*Ue)+Je*(.02-.08*ie*ie))*de+be*(.042-.018*Ce)*(1-Yt),[e0,ft]=J(mt,fe,r0);O.setXYZ(ae,e0,wt,ft)}U.computeVertexNormals(),x.push(U);const X=Te(22862544),ne=Te(22862555);for(let ae=0;ae<O.count;ae+=3){L.setFromAttributeAndIndices(O,ae,ae+1,ae+2),L.getNormal(A);const le=-A.x*mt.cx-A.z*mt.cz,ie=Math.max(0,le,A.y*.36),de=Math.floor(1990*Math.sqrt(Y)*L.getArea()*ie+X());for(let fe=0;fe<de;fe++){I.lerpVectors(G,E,X()).lerp(j,1-Math.sqrt(X()));const[be,Ce]=ut(mt,I.x,I.z);if(I.y<.865)continue;const Je=Nt.smoothstep(be,3.82,4.49),Ue=d(X,.042,.067)+Je*d(X,.009,.032),yt=Math.min(Ue,.88*(5.02-be),.88*(Ce-.922));if(yt<.029)continue;C.set(0,1,0),Math.abs(A.y)>.94&&C.set(1,0,0),C.cross(A).normalize().applyAxisAngle(A,X()*6.28),_.copy(C).addScaledVector(A,d(X,.36,1.12)),_.y+=d(X,-.17,.56),_.normalize(),K.crossVectors(_,A).normalize().applyAxisAngle(_,d(X,-.58,.58)),R.makeBasis(K,_,Z.crossVectors(K,_)),R.scale(Z.setScalar(yt)).setPosition(I);const wt=Nt.smoothstep(I.y,.86,1.45),Yt=Nt.smoothstep(be+.055*Math.sin(18*I.y),4.13,4.97),Et=St(X,X()<.81-.19*Je?2:0);Et.r*=1.31+.19*wt-.09*Je,Et.b*=.78-.09*wt+.12*Je,Et.multiplyScalar((d(X,.94,1.82)+wt*.42)*(.8+.2*wt)*(1-.35*Yt)),f.add(R,Et),le>.55&&ne()<Je*(.13+.32*Yt)*wt&&(_.applyAxisAngle(A,d(ne,1.45,3.17)),K.crossVectors(_,A).normalize(),R.makeBasis(K,_,Z.crossVectors(K,_)),R.scale(Z.setScalar(yt*d(ne,.72,.98))).setPosition(I),f.add(R,Et.multiplyScalar(d(ne,1.15,1.45))))}}}const Pt=Te(31702363),Vt=[];for(const g of[-1,1]){const w=J(Ht,-.3,g*1.6),q=J(Ht,-3.7,g*1.6),G=g>0,E=f.mats.length;zt(...w,...q,G?1.1:.74,.68),(b1=x.pop())==null||b1.dispose();const j=new Go(2,2,2,32,7,8).toNonIndexed(),A=j.getAttribute("position");for(let $=0;$<A.count;$++){const L=A.getX($),U=A.getY($),O=A.getZ($),X=.5+.5*U,ne=Nt.smoothstep(L,.76,1),le=(G?.159+.056*Nt.smoothstep(X,.03,.21):.182+.021*Math.cos(14*L)-.082*U*U)*(1-.19*X**7),ie=(G?.375-.156*Nt.smoothstep(X,.07,.27):.36)*(1-L)/2+1.8*(1+L)+ne*le*Math.sqrt(Math.max(0,1-O*O)),de=G?1.63-.087*ie-.061*O*O+.042*Math.sin(5*ie+O)-.09*ne:.135+.4*Math.exp(-((ie-.68)**2)/.32)+.053*Math.sin(8*ie)+.026*Math.cos(17*ie+O),fe=Nt.lerp(G?.448:-.009,de,X),[be,Ce]=J(Ht,-ie,1.6*g-O*le+.008*Math.sin(11*ie+U));A.setXYZ($,be,fe,Ce)}j.computeVertexNormals(),x.push(j);const _=new jo,C=new W,I=new W,R=new W,K=new W,Z=new W(0,1,0);let V=E;for(let $=0;$<A.count;$+=3){if(_.a.fromBufferAttribute(A,$),_.b.fromBufferAttribute(A,$+1),_.c.fromBufferAttribute(A,$+2),_.getNormal(C),C.y<-.6)continue;const L=-g*(C.x*Ht.cx+C.z*Ht.cz),U=Math.max(.35,L,C.y*.81),O=Math.floor(575*Math.sqrt(Y)*U*_.getArea()+Pt());for(let X=0;X<O;X++){if(I.lerpVectors(_.a,_.b,Pt()).lerp(_.c,1-Math.sqrt(Pt())),I.y<(G?.568:.039))continue;const[ne,ae]=ut(Ht,I.x,I.z);if(ne>-.32)continue;K.copy(Math.abs(C.y)>.95?new W(1,0,0):Z).cross(C).normalize().applyAxisAngle(C,Pt()*Math.PI*2),R.copy(K).addScaledVector(C,d(Pt,.44,1.41)),R.y+=d(Pt,-.48,.21),R.normalize(),K.crossVectors(R,C).normalize().applyAxisAngle(R,d(Pt,-.58,.58));const le=Math.min(3.6,Math.max(.6,Math.round(-ne/.6)*.6)),ie=ne>-.87?.12:.389-Math.hypot(ne+le,ae-1.6*g),de=Math.min(d(Pt,.053,.091),ie/1.1,(I.y-(G?.508:0))/1.1),fe=new U0().makeBasis(K,R,K.clone().cross(R)).scale(new W(de,de,de)).setPosition(I),be=St(Pt,Pt()<.36?2:1).multiplyScalar(d(Pt,.68,1.49));be.r*=1.21,V<f.mats.length?(f.mats[V]=fe,f.cols[V++]=be):Vt.push([fe,be])}}}zt(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),zt(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),zt(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const g=(I,R,K)=>{const[Z,V]=J(Ht,I,R);return new W(Z,K,V)},w=(I,R,K)=>{const Z=new Hs(I),V=6*(I.length-1),$=[],L=[],U=[],O=(R[0]+R[R.length-1])*.5;for(let le=0;le<=V;le++){const ie=Z.getPoint(le/V),de=Math.min(I.length-2,Math.floor(le/6)),fe=Nt.lerp(R[de],R[de+1],le/6-de);for(let be=0;be<K;be++){const Ce=be*2*Math.PI/K,Je=.032*Math.sin(5*Ce+le*.113)+.022*Math.cos(9*Ce-le*.12),Ue=fe*(1+Je+.031*Math.sin(2.44*le+2*Ce));if(U.push(-2+O*Math.cos(Ce),O*Math.sin(Ce)),$.push(ie.x+Ue*Math.cos(Ce),ie.y+(le===0||le===V?0:.008*Math.sin(3*Ce+le)),ie.z+Ue*Math.sin(Ce)),le===V)continue;const yt=le*K+be,wt=le*K+(be+1)%K;L.push(yt,yt+K,wt,wt,yt+K,wt+K)}}const X=V*K,ne=X+K;$.push(...I[0].toArray(),...I[I.length-1].toArray());for(let le=0;le<K;le++){const ie=(le+1)%K;L.push(ne,le,ie,ne+1,X+ie,X+le)}const ae=new qo;ae.setAttribute("position",new G0($,3)),U.push(-2,0,-2,0),ae.setAttribute("uv",new G0(U,2)),ae.setIndex(L),ae.computeVertexNormals(),P.push(ae)},q=g(-6.022,1.554,2.236),G=g(-5.93,1.078,2.84),E=g(-5.75,.55,3.5),j=g(-5.88,.046,4.39),A=g(-5.49,1.26,3.946);w([g(-7.567,1.724,-.051),g(-7.28,1.66,.6),g(-6.78,1.619,1.25),g(-6.36,1.58,1.75),q,G,E],[.202,.177,.161,.146,.142,.123,.109],20),w([G,g(-5.993,.71,3.491),j],[.086,.072,.054],12),w([q,g(-5.711,1.624,2.903),g(-5.638,1.463,3.268),A],[.107,.092,.074,.056],12);const _=Te(31702974),C=(I,R,K)=>{const Z=_()*6.28;for(let V=0;V<R;V++){const $=V/(R-1),L=-2.49+2.69*$+d(_,-.17,.17),U=Z+2.4*V+d(_,-.146,.146),O=K*d(_,.69,1)*(1-.35*(1-$)**4),X=St(_,2).multiplyScalar(d(_,.71,1.32)*(1-.57*$));X.r*=1.13+.89*$**6,X.b*=.78,Qe(q0,I.x,I.y,I.z,L,U,d(_,-.36,.36),O,X)}};C(E,104,1.175),C(j,87,1.034),C(A,78,.96)}{const g=20*Math.PI/180,w=Math.cos(g),q=Math.sin(g),G=Math.round(9e3*Y);for(let E=0;E<G;E++){const j=d(a,Zt.x0+.9,Zt.x1-.3),A=d(a,Zt.z0+.9,Zt.z1-1);if(hn(j,A))continue;const _=new tt(d(a,.05,.1),d(a,.12,.2),d(a,.025,.045)),C=d(a,-.35,.35),I=a()*6.3,R=d(a,-.3,.3),K=d(a,.06,.11),Z=j+169.65,V=A-18.1;Math.abs(w*Z-q*V)<.59+.06&&Math.abs(q*Z+w*V)<.42+.06||Qe(v,j,0,A,C,I,R,K,_)}}for(const g of P1.trees.slice(1)){const[w,q]=g.point;Q(w,0,q,w,g.trunk+.54,q,.065,.04),we(w,g.trunk+g.crownHeight/2,q,g.crown/2,960,1,h,.076),ee.push({x:w,z:q,r:.15})}for(const g of ds.cypresses)at(g.at[0],g.at[1],g.height);for(const g of Is.planters){const w=g.id===ds.lamp.bed?Qt(!0):void 0,q=(g.o[0]+g.o[1])/2;zt(...J(to,g.s[0],q),...J(to,g.s[1],q),g.planting.height,.34);for(let G=g.s[0]+.2;G<g.s[1];G+=.37){const[E,j]=J(to,G,q),A=g.id==="elena-south-east-bed-mouth"&&G<1.8,_=d(v0,1.14,1.38);we(E,A?_-.075:_,j,A?.159:.245,126,0,h,.068,{col:()=>new tt(.85,.15,.025),frac:.12,sc:c,size:.044})}w==null||w()}{const g=Te(23302358),w=Te(23302367),q=new Go(2,2,2,32,10,4).toNonIndexed(),G=q.getAttribute("position");for(let fe=0;fe<G.count;fe++){const be=G.getX(fe),Ce=G.getY(fe),Je=G.getZ(fe),Ue=1-Nt.smoothstep(be,-1,-.72),yt=Nt.smoothstep(Ce,.38,1),wt=3.51+1.64*be+Ue*.07*Je*Je-.035*(1-Ue)*yt,Et=.097+(1.28-.94*Ue+.042*Math.cos(6*wt+Je)+.026*Math.sin(15*wt)-.042*Je*Je-.097)*(.5+.5*Ce),r0=Nt.smoothstep(Et,.16,.39),e0=.012*Math.sin(11*wt+5*Ce),ft=-1.125+.072*Je+r0*(.041-.014*yt+e0+Je*(.047-.021*yt-.021*Ue)),[Tt,Rt]=J(to,wt,ft);G.setXYZ(fe,Tt,Et,Rt)}q.computeVertexNormals(),x.push(q);const E=new jo,j=new W,A=new W;for(let fe=0;fe<G.count;fe+=3){E.setFromAttributeAndIndices(G,fe,fe+1,fe+2),E.getNormal(j);const be=j.x*to.cx+j.z*to.cz,Ce=Math.max(be,Math.abs(j.x*to.ax+j.z*to.az),j.y,0),Je=Math.floor(E.getArea()*Ce*2130*Math.sqrt(Y)+g());for(let Ue=0;Ue<Je;Ue++){A.lerpVectors(E.a,E.b,g()).lerp(E.c,1-Math.sqrt(g()));const[,yt]=ut(to,A.x,A.z),wt=Math.min(d(g,.052,.085),.87*(yt+1.222),.87*(A.y-.153));if(wt<.036)continue;const Yt=St(g,g()<.24?2:0).multiplyScalar(d(g,.86,1.53)+.32*A.y);if(Qe(f,A.x,A.y,A.z,d(g,.34,2.57),g()*6.28,g()*6.28,wt,Yt),A.y>1.13&&be>.2&&w()<.012)for(let Et=0;Et<4;Et++)Qe(c,A.x,A.y,A.z,w()*6,Et*2.4,w()*6,.036,new tt(.87,.081,.018))}}const _=Te(23302196),C=ds.lamp,I=m.geo.getAttribute("position");for(const[fe,be,Ce]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Je=0;Je<46;Je++){const[Ue,yt]=J(to,fe+d(_,-.036,.036),be+d(_,-.018,.018)),wt=d(_,.54,1.18)*Ce;zs.set(-d(_,.16,1.08),2.4*Je,d(_,-.3,.3),"YXZ"),Rs.compose(Ga.set(Ue,.104,yt),Ia.setFromEuler(zs),Fs.setScalar(wt));let Yt=!0;for(let Et=0;Et<I.count;Et++){A.fromBufferAttribute(I,Et).applyMatrix4(Rs);const[r0,e0]=ut(to,A.x,A.z),ft=.094*wt*Math.abs(I.getY(Et));if(e0-ft<-1.239||e0+ft>-.856||Math.hypot(r0-C.s,e0-C.o)<.096+ft||A.y-ft<.168&&(r0-ft<.982||e0-ft<-1.218||e0+ft>-1.032)){Yt=!1;break}}Yt&&m.add(Rs,St(_,2).multiplyScalar(d(_,.71,1.85)))}const R=Te(2265067);for(let fe=0;fe<24;fe++){const[be,Ce]=J(to,1.143+d(R,-.012,.012),-1.541+d(R,-.012,.012)),Je=d(R,.19,1.03);Qe(m,be,-.001,Ce,-Je,.55+d(R,-.23,.305),d(R,-.09,.09),d(R,.073,.114)+.033*Je,St(R,2).multiplyScalar(d(R,.82,1.68)))}const K=(fe,be,Ce)=>{const[Je,Ue]=J(to,fe,be);return new W(Je,Ce,Ue)},Z=Te(22872330),V=new W,$=(fe,be,Ce,Je)=>Q(fe.x,fe.y,fe.z,be.x,be.y,be.z,Ce,Je),L=[1.848,-1.073,1.288];let U=K(1.88,-1.146,.096);for(const[fe,be,Ce,Je]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...L,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Ue=K(fe,be,Ce);$(U,Ue,.015,.011),U=Ue;for(let yt=0;yt<4;yt++){const wt=fe-Je*(1-.45*yt),Yt=yt===0?-.963:d(Z,-1.09,-.976),Et=K(wt,Yt,Ce+d(Z,-.075,.156));$(Ue,Et,.007,.003);for(let r0=0;r0<Math.round(48*Y);r0++)V.lerpVectors(Ue,Et,Z()),Qe(h,V.x,V.y,V.z,Z()*3,2.4*r0,Z()*6,d(Z,.038,.081),St(Z).multiplyScalar(d(Z,.92,1.64)));if(yt===0&&(Ce<.4||Ce>1.2))for(let r0=0;r0<9;r0++)V.lerpVectors(Ue,Et,d(Z,.7,1)),Qe(c,V.x,V.y,V.z,2.4*r0,Z()*6,Z()*6,d(Z,.023,.043),new tt(.92,d(Z,.035,.14),.012))}}const O=Te(22872358),X=(fe,be,Ce,Je=1)=>{const Ue=new W,yt=new W,wt=new W,Yt=new W,Et=new W,r0=new U0;let e0=O()*Math.PI;for(const[ft,Tt,Rt]of be){const Wt=K(ft,Tt,Rt);$(fe,Wt,Ce,.76*Ce),Ce*=.76,Ue.subVectors(Wt,fe).normalize();const Ct=.011/(Y*fe.distanceTo(Wt));for(let jt=Ct*O();jt<1;jt+=Ct*d(O,.49,1.69)){V.lerpVectors(fe,Wt,jt),e0+=d(O,.88,2.18),yt.set(0,1,0),Math.abs(Ue.y)>.93&&yt.set(1,0,0),yt.cross(Ue).normalize().applyAxisAngle(Ue,e0);const It=Je*d(O,.039,.067)*(.83+Math.min(.25,55*Ce));for(const kt of[-1,1]){wt.copy(yt).multiplyScalar(kt).applyAxisAngle(Ue,d(O,-.35,.35)),wt.addScaledVector(Ue,d(O,.16,.85)),wt.y+=d(O,-.24,.42),wt.normalize(),Yt.crossVectors(wt,Ue).normalize().applyAxisAngle(wt,d(O,-.89,.89)),r0.makeBasis(Yt,wt,Et.crossVectors(Yt,wt)),r0.scale(Et.setScalar(It*d(O,.72,1.07))).setPosition(V);const Ut=St(O,O()<.3?2:0).multiplyScalar(d(O,.79,1.53));h.add(r0,Ut)}}fe=Wt}return fe},ne=X(K(...L),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ae=X(ne,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),le=X(ne,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);X(ae,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),X(ae,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ie=X(K(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),de=X(ie,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);X(ie,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),X(ie,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),X(de,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),X(de,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),X(de,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),X(le,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),X(le,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const g of pn){const[w,q,G,E]=g;for(let j=0;j<3800*Y;j++){const A=a(),_=a(),C=L=>(1-_)*(w[L]+(q[L]-w[L])*A)+_*(E[L]+(G[L]-E[L])*A),I=C(0),R=C(1),K=d(a,-.38,.38),Z=a()*6.28,V=d(a,.035,.076),$=St(a,2);Math.hypot(I+154.68,R-61.42)<.445||Qe(v,I,.098,R,K,Z,0,V,$)}}{const g=Te(23422539);for(let w=0;w<3;w++){const q=w*2.4;for(let G=0;G<5;G++){const E=q+d(g,-.35,.39),j=.094+.016*G+d(g,-.007,.007),A=new $o(1,0);A.scale(d(g,.013,.027),d(g,.007,.014),d(g,.021,.043)),A.rotateY(E+d(g,-.82,.82)),A.translate(E0+j*Math.sin(E),.095,L0+j*Math.cos(E)),M.push(A)}}for(let w=0;w<37;w++){const q=g()*Math.PI*2,G=d(g,.137,.257),E=E0+G*Math.sin(q),j=L0+G*Math.cos(q),A=g()<.39,_=Math.floor(d(g,3,8));for(let C=0;C<_;C++){const I=A?new tt(.29,.19,.058):St(g,2),R=d(g,.022,.047);zs.set(d(g,.43,1.26),q+C*2.4,d(g,-.21,.21),"YXZ"),Ga.set(E+d(g,-.009,.009),.097,j+d(g,-.009,.009)),Fs.set(R*d(g,1.55,2.65),R,R),v.add(Rs.compose(Ga,Ia.setFromEuler(zs),Fs),I.multiplyScalar(d(g,.61,1.32)))}}}for(const g of[-1,1]){const[w,q]=J(R0,-1.55,g*1.34);for(let j=0;j<24;j++)Qe(i,w,i0+.08,q,-d(v0,.14,.83),j*2.4,0,d(v0,.65,1.42),St(v0,0));const[G,E]=J(R0,Ao-1.65,g*.83);T.obox(G,E,1,0,.013,.013,2.82,3.46),we(G,2.78,E,.36,325,1,h,.075);for(let j=0;j<6;j++){const A=j*2.39;for(let _=0;_<11;_++)Qe(h,G+Math.cos(A)*.22,2.73-_*.05,E+Math.sin(A)*.22,2.1,A+_,0,.135,St(v0,0))}}st(-122.57,81.95,7.1),pt(-138.07,82.45,4.3,2.2,!0),pt(-142.07,86.45,5.7,3.4,!1),pt(-139.07,98.45,5.5,2.6,!1);for(const[g,w]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])lt(g,w,2.6);zt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let g=0;g<32;g++){const w=g/32,q=-138.39+w*3.68,G=90.36+w*8.22;we(q,d(v0,1.27,1.48),G,d(v0,.21,.32),90,1,h,.085,{col:()=>new tt(.71,.024,.04),frac:.085,sc:c,size:.057})}zt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let g=0;g<9;g++)we(-134.95-g*.2,1.37,98.66+g*.12,.235,80,1,h,.08,{col:()=>new tt(.71,.024,.04),frac:.09,sc:c,size:.055});zt(-135.95,83.3,-125,82.1,1.15,.65),zt(-124.9,82.1,-118.3,83.5,1.14,.69),zt(-118.2,86.22,-117.1,93.57,1.04,.85),zt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[g,w]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])lt(g,w,2.38);pt(-112.4,84.9,5.7,3.3,!1),st(-111.8,89.3,8.7),at(-115.2,86.8,5.4);const ht=Te(23612202);for(const g of[-1,1]){const w=(A,_,C)=>{const[I,R]=J(Le,ao.a0+A,g*_);return[I,Oe+C,R]},q=w(.58,1.18,0),G=w(.26,1.09,1.19),E=w(.205,.99,2.28);Q(...q,...G,.031,.019),Q(...G,...E,.019,.013);const j=g>0?6:3;for(let A=0;A<j;A++){const _=.24+.77*A/(j-1),C=g>0&&(A===2||A===4||A===5),I=w(.095,_+.08,2.47+ht()*.055),R=w(-.21,_,C?2.74+ht()*.26:2.45+ht()*.12);Q(...E,...I,.01,.007),Q(...I,...R,.007,.004);const K=w(-.25,_-.08,R[1]-Oe-.16);Q(...R,...K,.004,.002);for(const[Z,V]of[[I,R],[R,K]])for(let $=0;$<29*Y;$++){const L=ht(),U=Z[0]+L*(V[0]-Z[0]),O=Z[1]+L*(V[1]-Z[1]),X=Z[2]+L*(V[2]-Z[2]);Qe(h,U,O,X,ht()*3,$*2.4,ht()*6,d(ht,.064,.125),St(ht,1).multiplyScalar(d(ht,.78,1.68))),C&&$%4===0&&Qe(l,U,O,X,ht()*6,ht()*6,ht()*6,.078,Oo(ht))}}}const l0=Te(2361),u0=(g,w,q=.065)=>{const[G,E]=J(Le,ao.a1-q,g);return[G,Oe+w,E]},_0=u0(-.74,.65),p0=u0(-.49,1.06);Q(...u0(-1.09,0,.2),..._0,.026,.018),Q(..._0,...p0,.018,.012);for(const g of[-.96,-.69,-.38,-.16,.31,.72,.94]){const w=u0(g*.78-.13,d(l0,1.43,1.89)),q=u0(g,d(l0,1.94,2.24),.1);Q(...p0,...w,.008,.005),Q(...w,...q,.005,.002);for(let G=0;G<42*Y;G++){const E=l0(),j=w[0]+E*(q[0]-w[0]),A=w[1]+E*(q[1]-w[1]),_=w[2]+E*(q[2]-w[2]);Qe(h,j,A,_,l0()*3,G*2.4,l0()*6,d(l0,.055,.098),St(l0,1))}}const Dt=(g,w,q,G,E,j,A)=>{const _=w<0||g<0,C=_?.138:.385,I=Te(A),R=new $o(1,3),K=R.getAttribute("position"),Z=U=>Math.sign(U)*Math.pow(Math.abs(U),_?.47:.86),V=C+E*.42;for(let U=0;U<K.count;U++){const O=K.getX(U),X=K.getY(U),ne=K.getZ(U),ae=Math.sin(8*O+4*X+12*ne+A),le=w+G*Z(ne),[ie,de]=J(ro,-g+q*Z(O)+.0101*le,le);K.setXYZ(U,ie,V+E*Z(X)*(.58+.045*ae),de)}R.computeVertexNormals(),x.push(R);const $=new W,L=new W;for(let U=0;U<j*Y;U++){const O=3*Math.floor(I()*K.count/3);if($.fromBufferAttribute(K,O).lerp(L.fromBufferAttribute(K,O+1),I()),$.lerp(L.fromBufferAttribute(K,O+2),1-Math.sqrt(I())),$.y<(_?.198:C+.004))continue;const X=Nt.smoothstep($.y,V,C+E),ne=St(I,1).multiplyScalar(d(I,.65,1.28)+.46*X);_||ne.multiplyScalar(.68),ne.r*=1.18+.3*X,Qe(f,$.x,$.y,$.z,d(I,.25,1.82),U*2.4,I()*6.28,d(I,.036,_?.063:.074),ne)}};Dt(1.128,-1.347,.162,.382,.235,2950,28001),Dt(1.38,-1.128,.205,.161,.224,1820,28002);const Bt=po([x,f.mats,f.cols]),T0=f.mats.length;Dt(1.17,1.27,.16,.22,.13,400,29671),Dt(1.46,1.55,.21,.18,.16,460,29672),Dt(1.23,1.91,.19,.22,.19,510,29673);const $0=f.mats.length-T0;Bt();{const g=Te(29672800),w=[],q=(E,j,A)=>{const[_,C]=J(ro,-E,j);return new W(_,A,C)};for(const[E,j]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const A=q(E,j,.369);for(let _=0;_<12;_++){const C=g()*6.28,I=q(E+.109*Math.cos(C),j+.119*Math.sin(C),d(g,.457,.662));Q(A.x,A.y,A.z,I.x,I.y,I.z,.004,.001),w.push([A,I])}}const G=new W;for(let E=0;E<$0;E++){const[j,A]=w[E%w.length];G.lerpVectors(j,A,d(g,.46,1));const _=St(g,1).multiplyScalar(d(g,.32,.74));_.r*=1.36,Qe(f,G.x,G.y,G.z,d(g,.39,1.84),E*2.4,g()*6.28,d(g,.046,.091),_)}}for(const[g,[w,q,G,E]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Dt(-1.15,w,G,q,E,610,21970+g);const F0=Te(2197),S0=Te(2799),To=[],io=(g,w,q)=>{const[G,E]=J(ro,g+.0101*w,w);return new W(G,q,E)},Gs=(g,w,q)=>{Q(g.x,g.y,g.z,w.x,w.y,w.z,q?.005:.009,.002,q?P:To);const G=new W,E=Math.round((q?16:24)*Y);for(let j=0;j<E;j++){G.lerpVectors(g,w,.09+.91*(j+1)/E);const A=q?d(S0,.22,1.44):d(S0,1.32,2.68),_=q?d(S0,.031,.068):d(S0,.075,.148),C=St(S0,1).multiplyScalar(d(S0,.54,1.26));q?C.multiply(new tt(1.74,1.11,1.44)):C.multiply(new tt(1.48,1.23,1.06)),Qe(q?f:h,G.x,G.y,G.z,A,2.4*j,S0()*6.28,_,C)}};for(let g=0;g<28;g++){const w=-1.53+g*.112,q=io(1.15,w,.115),G=io(d(F0,1.1,1.19),w,d(F0,.19,.28));Q(q.x,q.y,q.z,G.x,G.y,G.z,.014,.009);for(let E=0;E<6;E++){const j=io(d(F0,1.01,1.3),w+d(F0,-.096,.096),d(F0,.34,.43)+.027*Math.cos(g*.45));Gs(G,j,!0)}}const es=g=>Re(g.map(([w,q,G,E])=>{const j=io(w,q,G),[A,_]=ut(Le,j.x,j.z);return[A,_,G,E]}),To),Fa=[es([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),es([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];es([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),es([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),es([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),es([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const vs=Te(21972799);for(const[g,w]of Fa.entries()){const q=g===0?11:31;for(let G=0;G<q;G++){const E=w.getPointAt((g===0?.59:.38)+(g===0?.41:.62)*G/(q-1)),[j,A]=ut(ro,E.x,E.z),_=io(d(F0,1.38,1.66),A+d(F0,-.13,.13),E.y+d(F0,-.33,.26));Gs(E,_,!1);const C=E.clone().lerp(_,.64);Gs(C,io(j-.0101*A-.12,A+d(F0,-.16,.16),_.y+.14),!1);const I=2+Math.floor(4*vs());for(let R=0;R<I;R++){const K=E.clone().lerp(_,d(vs,.22,.98)),Z=io(d(vs,1.26,1.62),A+d(vs,-.12,.12),K.y+d(vs,-.23,.09));Gs(K,Z,!1)}}}{const g=_a.walls.find(V=>V.id===ds.sign.wall),[w,q]=g.points,G=b0(w,[q[0]-w[0],q[1]-w[1]]),E=(V,$,L)=>{const[U,O]=J(G,V,-g.thickness/2-L);return new W(U,$,O)},j=Te(23422286),A=Te(22862342),_=(V,$,L,U,O)=>{Q(V.x,V.y,V.z,$.x,$.y,$.z,L,U);const X=new W;for(let ne=0;ne<Math.round(O*Y);ne++){X.lerpVectors(V,$,j());const ae=St(j,1).multiplyScalar(d(j,.85,1.72));Qe(h,X.x,X.y,X.z,d(j,.44,2.62),ne*2.4,d(j,-.8,.8),d(j,.041,.083),ae)}},C=E(1.76,.064,.29),I=E(1.65,.52,.139),R=E(1.71,.93,.115),K=E(1.44,1.34,.136);_(C,I,.026,.019,8),_(I,R,.019,.014,16),_(R,K,.014,.009,25);const Z=[[K,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[K,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[R,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[I,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[V,$]of Z){let L=V;for(const[U,[O,X]]of $.entries()){const ne=E(O,X,d(j,.11,.195));_(L,ne,.009-.0014*U,.006-.001*U,U===0?19:10);const ae=E(O+.04,X+d(j,-.07,.054),d(j,.2,.26));_(ne,ae,.003,.001,12);const le=X>1?5:3;for(let ie=0;ie<le;ie++){const de=L.clone().lerp(ne,(ie+.5)/le),[fe]=ut(G,de.x,de.z),be=E(fe+d(A,-.035,.075),Math.min(1.51,de.y+d(A,-.108,.072)),d(A,.206,.312));_(de,be,.003,.001,29)}L=ne}}for(let V=0;V<52;V++){const $=E(d(j,1.42,1.95),.07,d(j,.255,.36)),L=E(d(j,1.16,2.17),d(j,.24,.56),d(j,.15,.56));_($,L,.007,.002,23)}}{const g=Te(228719),w=Te(228759),q=new $o(1,2),G=q.getAttribute("position"),E=V=>Math.sign(V)*Math.pow(Math.abs(V),.65);for(let V=0;V<G.count;V++){const $=E(G.getX(V)),L=E(G.getY(V)),U=E(G.getZ(V)),[O,X]=J(F,-1.014+.29*$,-.952+.052*U),ne=.348-.045*$+.014*Math.sin(7*$+3*U);G.setXYZ(V,O,.052+(.5+.5*L)*(ne-.052),X)}q.computeVertexNormals(),x.push(q);for(const[V,$]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let L=0;L<9;L++){const[U,O]=J(F,V+d(g,-.021,.021),d(g,-.974,-.935)),X=L%3-1,[ne,ae]=J(F,V+d(g,-.038,.043),-.948+X*.047+d(g,-.013,.013)),le=$+d(g,-.032,.023)-.022*Math.abs(X);Q(U,0,O,ne,le,ae,.003,.001);for(let ie=0;ie<3;ie++)Qe(h,ne,le,ae,d(g,.46,1.37),L*1.84+ie*2.14,d(g,-.49,.49),d(g,.029,.048),St(g,2))}const j=new jo,A=new W,_=new W,C=new W,I=new W,R=new W,K=new U0,Z=Te(228764);for(let V=0;V<G.count;V+=3){j.setFromAttributeAndIndices(G,V,V+1,V+2).getNormal(_);const $=-_.x*F.cx-_.z*F.cz,L=_.x*F.ax+_.z*F.az,U=Math.max(.09,$,-L,.87*_.y),O=Math.floor(5400*Math.sqrt(Y)*j.getArea()*U+w());for(let X=0;X<O;X++){A.lerpVectors(j.a,j.b,w()).lerp(j.c,1-Math.sqrt(w()));const ne=A.y<.177;if(ne&&(A.y<.074||$<.15))continue;const ae=ne?Z:w;C.set(0,1,0),Math.abs(_.y)>.95&&C.set(1,0,0),C.cross(_).normalize().applyAxisAngle(_,ae()*6.28).addScaledVector(_,d(ae,.29,.96)).normalize(),I.crossVectors(C,_).normalize().applyAxisAngle(C,d(ae,-.64,.64)),K.makeBasis(I,C,R.crossVectors(I,C));const[le,ie]=ut(F,A.x,A.z),de=Math.min(d(ae,.037,.059),.88*(le+1.356),.88*(-.818-ie)),fe=St(ae,2).multiplyScalar(d(ae,.65,1.31)+.48*Nt.smoothstep(A.y,.21,.39));fe.r*=1.23,fe.b*=.63,h.add(K.scale(R.setScalar(de)).setPosition(A),fe)}}}{const g=Te(23582367),w=Te(21962245),q=($,L,U)=>{const[O,X]=J(F,$,L);return new W(O,U,X)},G=$=>{Re($.map(([X,ne,ae,le])=>{const[ie,de]=ut(Le,...J(F,X,ne));return[ie,de,ae,le]}),To);const[L,U,O]=$[$.length-1];return q(L,U,O)},E=($,L,U,O)=>Q($.x,$.y,$.z,L.x,L.y,L.z,U,O,To);G([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const j=G([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),A=G([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),_=G([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),C=[[j,-.862,.51,2.72],[j,-.96,.73,2.98],[j,-1.18,.64,3.18],[j,-1.29,.91,2.92],[j,-1.33,.37,3.14],[_,-1.13,1.09,3.22],[_,-1.39,.82,3.435],[_,-1.63,.51,3.43],[_,-1.71,1.1,3.16],[_,-1.89,.81,3.448],[A,-1.66,.56,2.81],[A,-1.93,.42,3.15],[A,-2.18,.59,3.01],[A,-2.12,.88,3.31],[A,-2.02,1.09,2.94],[A,-1.99,.56,2.76],[j,-1.21,.65,2.635],[_,-1.66,.69,3.2],[A,-1.99,.59,3.3]],I=new W;for(const[$,L,U,O]of C){const X=q(L,U,O);E($,X,d(g,.009,.015),.006);for(let ne=0;ne<12;ne++){const ae=ne*2.4+d(g,-.44,.44),le=d(g,.072,.213),ie=$.clone().lerp(X,d(g,.26,.98)),de=O+d(g,-.12,.186),fe=Math.max(Math.min(de,ie.y)<2.98?.444:.22,U+le*Math.cos(ae)),be=q(L+le*Math.sin(ae),fe,de);E(ie,be,.004,.002);const Ce=Nt.smoothstep(de,2.68,3.49),Je=Math.round(42*Y);for(let Ue=0;Ue<Je;Ue++){const yt=Math.sqrt((Ue+w())/Je);I.lerpVectors(ie,be,yt);const wt=Ce*yt,Yt=St(w,w()<.39+.61*wt?2:1).multiplyScalar(d(w,.73,1.48)+wt*1.17);Yt.r*=1.05+.51*wt,Qe(h,I.x,I.y,I.z,d(w,.38,2.65)-.29*wt,ae+2.4*Ue,w()*6.28,d(w,.05,.091),Yt)}}}const R=q(-1.64,.36,3.124),K=q(-1.48,-.05,3.018),Z=q(-1.454,-.247,2.862);E(_,R,.014,.011),E(R,K,.011,.009),E(K,Z,.009,.008);const V=Te(21962248);for(const[$,L,U,O]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const X=q($,L,U);E(Z,X,.007,.004);for(let ne=0;ne<7;ne++){const ae=2.4*ne,le=Z.clone().lerp(X,d(V,.31,.98)),ie=q($+O*Math.cos(ae),L+.038*Math.sin(ae),U+d(V,-.107,.073));E(le,ie,.003,.0015);const de=Math.round(34*Y);for(let fe=0;fe<de;fe++){I.lerpVectors(le,ie,Math.sqrt((fe+V())/de));const be=St(V,V()<.39?2:1).multiplyScalar(d(V,.73,1.48));Qe(h,I.x,I.y,I.z,d(V,.87,2.73),ae+fe*2.4,V()*6.28,d(V,.043,.079),be)}}}}{const g=Te(21962287),w=Te(22872197),q=(Z,V,$)=>{const[L,U]=J(F,Z,-$);return new W(L,V,U)},G=(Z,V,$,L)=>Q(Z.x,Z.y,Z.z,V.x,V.y,V.z,$,L),E=q(1.13,.31,.34),j=q(1.19,1.39,.27),A=q(1.04,1.67,.236),_=q(.82,2.08,.268);G(E,j,.032,.022),G(j,A,.022,.016),G(A,_,.016,.011);const C=[[_,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[_,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[A,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[_,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[_,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[A,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Z,V]of C){let $=Z;for(const[L,[U,O]]of V.entries()){const X=q(U,O,d(g,.295,.359));G($,X,.011-.0015*L,.009-.0014*L);const ne=O>2.3?10:4;for(let ae=0;ae<ne;ae++){const le=$.clone().lerp(X,(ae+.5)/ne),ie=q(U+d(g,-.018,.098),O+d(g,Math.abs(U)<.46?-.01:-.075,.132),d(g,.326,.459));G(le,ie,.004,.0018);const de=new W;for(let be=0;be<Math.round(9*Y);be++)de.lerpVectors(le,ie,w()),Qe(h,de.x,de.y,de.z,d(w,.42,2.41),be*2.4,w()*6.28,d(w,.048,.103),St(w,1));if(ae%4===0)continue;const fe=Oo(w);for(let be=0;be<Math.round(13*Y);be++)de.lerpVectors(le,ie,d(w,.42,1)),Qe(l,de.x,de.y,de.z,w()*6,w()*6,w()*6,d(w,.027,.059),fe.clone().multiplyScalar(d(w,.65,1.34)))}$=X}}const I=Te(228741),R=Te(219641),K=[[_,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[_,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[A,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[A,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[_,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[_,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[_,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Z,V]of K){let $=Z;for(const[L,U]of V){const O=q(L,U,d(I,.355,.452));G($,O,$===Z?.016:.01,.007);for(let X=0;X<8;X++){const ne=$.clone().lerp(O,(X+.5)/8),[ae]=ut(F,ne.x,ne.z),le=d(I,-.132,.205),ie=q(ae+d(I,-.094,.094),Math.max(Math.abs(ae)<.6?2.56:0,ne.y+le),d(I,.367,.592));G(ne,ie,.004,.0015);const de=new W;for(let fe=0;fe<Math.round(24*Y);fe++)de.lerpVectors(ne,ie,R()),Qe(h,de.x,de.y,de.z,d(R,.32,2.7),fe*2.4,R()*6,d(R,.046,.091),St(R).multiplyScalar(d(R,.86,1.72)));if(I()<.17)for(let fe=0;fe<6;fe++)de.lerpVectors(ne,ie,d(R,.7,1)),Qe(l,de.x,de.y,de.z,R()*6,R()*6,R()*6,d(R,.026,.051),Oo(R))}$=O}}}{const g=Te(22872196),w=new $o(1,7),q=w.getAttribute("position"),G=L=>Math.sign(L)*Math.pow(Math.abs(L),.58);for(let L=0;L<q.count;L++){const U=q.getX(L),O=q.getY(L),X=q.getZ(L),ne=.014*Math.sin(13*U+9*X+8*O),ae=G(O),le=.068*Math.sin(5*U+1.7*X)+.044*Math.cos(8*X-3*U),ie=.86+.545*ae+(.5+.5*ae)*le,de=Nt.smoothstep(ae,-.96,-.08),fe=Nt.smoothstep(ie,.427,.62),be=fe*Nt.smoothstep(U,-.14,.75),Ce=1.145+.125*de+G(U)*(.47+.111*de+ne-.055*ae*ae)+be*(.269-.062*ae+.026*Math.cos(8*X+4*O)),Je=-.56-.04*de+G(X)*(.291+.024*de+ne-.052*ae*ae)-fe*(.042+.029*Math.max(0,-X))-.026*be,[Ue,yt]=J(F,Ce,Je);q.setXYZ(L,Ue,ie,yt)}w.computeVertexNormals(),x.push(w);const E=new W,j=new W,A=L=>{const U=3*Math.floor(L()*q.count/3);E.fromBufferAttribute(q,U).lerp(j.fromBufferAttribute(q,U+1),L()),E.lerp(j.fromBufferAttribute(q,U+2),1-Math.sqrt(L()))};for(let L=0;L<Math.round(4900*Y);L++){if(A(g),E.y<.522)continue;const U=Nt.smoothstep(E.y,.34,1.4),O=St(g,2).multiplyScalar(d(g,.75,1.46)+U*.69);Qe(h,E.x,E.y,E.z,d(g,.12,2.36),L*2.4,g()*6.28,d(g,.052,.082),O)}const _=Te(22872143),C=Te(21962328);for(let L=0;L<38;L++){const U=.783+.835*(L+_())/38,O=.303*Nt.smoothstep(U,1.4,1.61),X=.815+.0635*Math.floor(L/3),ne=-.81-.079*(X-.775),[ae,le]=J(F,X,ne),[ie,de]=J(F,X+.018*Math.sin(31*X),ne-.019),fe=.453+.012*Math.sin(22*X);L%3===0&&Q(ae,.349,le,ie,fe,de,.009,.006);const be=U+O+d(_,-.07,.117),[Ce,Je]=J(F,be,d(_,-.968,-.922)),Ue=d(_,.524,.736),yt=-1.04-.18*Nt.smoothstep(U,.82,1.58)+.265*Nt.smoothstep(U+O,1.4,1.54),[wt,Yt]=J(F,U+O+d(C,-.055,.05),yt+d(C,.008,.083)),Et=d(C,.465,.505);Q(ie,fe,de,wt,Et,Yt,.004,.003),Q(wt,Et,Yt,Ce,Ue,Je,.003,.002);for(let r0=0;r0<Math.round(37*Y);r0++){const e0=_(),ft=St(_,_()<.44?2:0).multiplyScalar(d(_,.82,1.51)),Tt=e0<.43?e0/.43:(1-e0)/.57,Rt=Et+Tt*((e0<.43?fe:Ue)-Et);Qe(f,wt+Tt*((e0<.43?ie:Ce)-wt),Rt,Yt+Tt*((e0<.43?de:Je)-Yt),d(_,.31,2.24),r0*2.4,_()*6,Math.min(.82*(Rt-.425),d(_,.043,.079)),ft)}}const I=Te(25402196),R=Te(21962286);for(let L=0;L<340;L++){A(R);const[U,O]=ut(F,E.x,E.z);if(E.y<.76||U>.89||O>-.51)continue;const[X,ne]=J(F,Math.max(.592,U-d(R,.08,.175)),O-.066),ae=E.y+d(R,-.018,.131);Q(E.x,E.y,E.z,X,ae,ne,.005,.002);for(let le=0;le<Math.round(15*Y);le++){const ie=R();Qe(f,E.x+(X-E.x)*ie,E.y+(ae-E.y)*ie,E.z+(ne-E.z)*ie,d(R,.27,2.1),le*2.4,R()*6,d(R,.045,.073),St(R,2))}if(L%2)for(let le=0;le<5;le++)Qe(f,X,ae,ne,R()*6,le*2.4,R()*6,d(R,.023,.045),St(I,2))}const K=Te(21962327);for(let L=0;L<192;L++){A(K);const[U,O]=ut(F,E.x,E.z);if(E.y<.55||O>-.77&&E.y<1.25)continue;const[X,ne]=J(F,U+d(K,-.024,.024),Math.max(-1.023,O-(O<-.77?.044:.016))),ae=E.y+d(K,.012,.061);Q(E.x,E.y,E.z,X,ae,ne,.004,.002);const le=3+Math.floor(K()*4),ie=O<-.83&&U>.89&&ae>.77&&ae<1.24&&(U>1.58||L%2===0),de=Math.abs(U-.85)<.035&&ae>1.3&&ae<1.4&&O>-.86&&O<-.68||Math.abs(U-1.71)<.08&&ae>1.37&&O>-.8&&O<-.71;for(let fe=0;fe<le;fe++){const be=d(K,.68,1.25),Ce=ie?new tt(.49*be,.63*be,.99*be):St(I,2).multiplyScalar(be);de&&Ce.setRGB(.42*be,.56*be,.95*be),Qe(ie?c:f,X,ae,ne,d(K,.15,2.45),fe*2.4+L,K()*6.28,d(K,.021,.044),Ce)}}const Z=Te(22872146),V=new mi,$=new jo;V.direction.set(F.cx,0,F.cz);for(const[L,U]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[O,X]=J(F,L+d(Z,-.036,.051),-1.12);V.origin.set(O,U-.052,X);let ne=1/0;for(let de=0;de<q.count;de+=3)$.setFromAttributeAndIndices(q,de,de+1,de+2),V.intersectTriangle($.a,$.b,$.c,!1,j)&&(ne=Math.min(ne,j.distanceTo(V.origin)));if(!Number.isFinite(ne))continue;V.at(ne,E);const[ae,le]=J(F,L,d(Z,-1.026,-1.011));Q(E.x,E.y,E.z,ae,U,le,.0038,.002);for(let de=0;de<8;de++){const fe=(de+Z())*.096,be=St(Z,2).multiplyScalar(d(Z,.83,1.38));Qe(f,E.x+fe*(ae-E.x),E.y+fe*(U-E.y),E.z+fe*(le-E.z),d(Z,.33,2.18),de*2.4,Z()*6,d(Z,.029,.046),be)}const ie=4+Math.floor(4*Z());for(let de=0;de<ie;de++){const fe=2.4*de,be=.025*Math.sqrt(de/ie),[Ce,Je]=J(F,L+be*Math.cos(fe),-1.036),Ue=U+be*Math.sin(fe);Q(ae,U,le,Ce,Ue,Je,.0016,.001);const yt=d(Z,.89,1.38);Qe(c,Ce,Ue,Je,d(Z,.69,1.84),d(Z,-.43,1.44),fe,d(Z,.016,.027),new tt(.46*yt,.61*yt,1.04*yt))}}}const ua=new $o(1,4);{const g=F,w=Te(21962287),q=Te(2287591),G=ua,E=G.getAttribute("position"),j=L=>Math.sign(L)*Math.pow(Math.abs(L),.66);for(let L=0;L<E.count;L++){const U=E.getX(L),O=E.getY(L),X=E.getZ(L),ne=.018*Math.sin(7*U+9*X+5*O),ae=1-.24*Nt.smoothstep(O,-.36,.91),[le,ie]=J(g,-1-.035*O+j(U)*(.251+ne)*ae,-.43+j(X)*(.134+ne)*ae);E.setXYZ(L,le,.815+j(O)*(.462+ne)-.044*U+.028*X,ie)}G.computeVertexNormals(),x.push(G);const A=G.getAttribute("normal"),_=new W,C=new W,I=new W,R=new W,K=new W,Z=new W,V=new U0,$=new jo;for(let L=0;L<E.count;L+=3){$.setFromAttributeAndIndices(E,L,L+1,L+2),I.fromBufferAttribute(A,L);const U=-I.x*g.cx-I.z*g.cz,O=.18+.82*Nt.smoothstep(U,-.45,.68),X=Math.floor($.getArea()*O*2950*Math.sqrt(Y)+w());for(let ne=0;ne<X;ne++){if(_.lerpVectors($.a,$.b,w()).lerp($.c,1-Math.sqrt(w())),_.y<.458)continue;R.set(0,1,0),Math.abs(I.y)>.94&&R.set(1,0,0),R.cross(I).normalize().applyAxisAngle(I,w()*Math.PI);const ae=Nt.smoothstep(_.y+d(w,-.108,.108),.68,1.32),le=Nt.smoothstep(.55*I.y+.36*U+d(q,-.42,.42),-.25,.93),ie=St(w,2).multiplyScalar(d(w,.58,1.12)+.72*le+.19*ae);ie.r*=1.08+.34*le,ie.b*=.61,_.y>1.17&&w()<.1&&ie.setRGB(.37,.13,.036);for(const de of[-1,1]){K.copy(R).multiplyScalar(de).applyAxisAngle(I,d(q,-.51,.51)).addScaledVector(I,d(w,.26,1.08)),K.y+=d(w,-.27,.31)+.54*ae,K.normalize(),Z.crossVectors(K,I).normalize().applyAxisAngle(K,d(w,-.78,.78)),V.makeBasis(Z,K,C.crossVectors(Z,K));const fe=d(w,.03,.051+.007*ae)*(.93+.18*le)*Nt.smoothstep(_.y,.39,.49);V.scale(C.set(fe*d(q,.68,1.05),fe,fe)).setPosition(_),f.add(V,ie.clone().multiplyScalar(d(w,.64,1.26)))}}}}if(ue){const g=ue.getAttribute("position"),w=new W,q=new W,G=new jo,E=new W,j=new W,A=new W,_=new U0,C=Te(246422651);for(let I=0;I<g.count;I+=3){G.setFromAttributeAndIndices(g,I,I+1,I+2).getNormal(q);const R=q.x*mt.cx+q.z*mt.cz,K=q.x*mt.ax+q.z*mt.az,Z=Math.floor(2380*Math.sqrt(Y)*G.getArea()*Math.max(K,R,q.y,0)+C());for(let V=0;V<Z;V++){w.lerpVectors(G.a,G.b,C()).lerp(G.c,1-Math.sqrt(C()));const[$,L]=ut(mt,w.x,w.z);if(w.y<.164||L<-1.666||$<-3.627)continue;const U=St(C,2).multiplyScalar(d(C,1.05,1.84)+.39*Math.max(0,q.y));U.r*=1.23,U.b*=.78,E.set(0,1,0),Math.abs(q.y)>.94&&E.set(1,0,0),E.cross(q).normalize().applyAxisAngle(q,C()*6.28).addScaledVector(q,d(C,.25,.98)).normalize(),j.crossVectors(E,q).normalize().applyAxisAngle(E,d(C,-.63,.63)),_.makeBasis(j,E,A.crossVectors(j,E));const O=Math.min(d(C,.059,.094),.88*(-L-.944));f.add(_.scale(A.set(1.18*O,O,O)).setPosition(w),U)}}}{const g=ua.getAttribute("position"),w=Te(23272287),q=new jo,G=new W,E=new W,j=new W,A=new W,_=new W,C=new U0;for(let I=0;I<g.count;I+=3){if(q.setFromAttributeAndIndices(g,I,I+1,I+2).getNormal(E),Math.min(q.a.y,q.b.y,q.c.y)>.52)continue;const R=Math.floor(5100*Math.sqrt(Y)*q.getArea()+w());for(let K=0;K<R;K++){if(G.lerpVectors(q.a,q.b,w()).lerp(q.c,1-Math.sqrt(w())),G.y<.405||G.y>.52)continue;const[Z,V]=ut(F,G.x,G.z);if(V>-.35)continue;const $=Math.min(d(w,.049,.086),.78*(G.y-.388),.8*Math.min(Z+1.37,-.63-Z,V+.67,-.19-V));if($<.015)continue;const L=St(w,2).multiplyScalar(d(w,.95,1.65));L.r*=1.23,L.b*=.65,j.set(0,1,0).cross(E).normalize().applyAxisAngle(E,w()*6.28).addScaledVector(E,d(w,.33,1.26)),j.y+=.41,j.normalize(),A.crossVectors(j,E).normalize().applyAxisAngle(j,d(w,-.61,.61)),C.makeBasis(A,j,_.crossVectors(A,j)),f.add(C.scale(_.set($*1.12,$,$)).setPosition(G),L)}}}if($e){const g=_a.walls.find(K=>K.id===ds.sign.wall),[w,q]=g.points,G=b0(w,[q[0]-w[0],q[1]-w[1]]),E=g.height+.065,j=(K,Z,V)=>{const[$,L]=J(G,K,Z);return new W($,E+V,L)},A=(K,Z,V,$)=>Q(K.x,K.y,K.z,Z.x,Z.y,Z.z,V,$),_=j(.74,.34,.166);A($e,_,.047,.029);const C=Te(23282464),I=Te(24642540),R=new W;for(let K=0;K<8;K++){const Z=.448+.134*K,V=.108+.111*Math.sin(K*.44)+d(C,-.043,.041),$=j(Z,d(C,.043,.147),V);A(_,$,.016,.007);for(let L=0;L<10;L++){const U=L*2.4+d(C,-.52,.52),O=d(C,-.11,.191),X=j(Z+.118*Math.sin(U),-.066+.137*Math.cos(U),Math.max(.089,V+O));A($,X,.004,.0018);const ne=O>.058&&C()<.21,ae=Math.round(15*Y);for(let le=0;le<ae;le++){const ie=Math.sqrt((le+I())/ae);R.lerpVectors($,X,ie);const de=St(I,2).multiplyScalar(d(I,.75,1.49)*(.74+.53*ie));de.r*=1.48,ne&&ie>.82&&de.setRGB(.43,.083,.035);const fe=Math.min(.84*(R.y-E),d(I,.061,.1)*Math.sqrt(.5/Y));Qe(f,R.x,R.y,R.z,d(I,.29,2.22),U+2.4*le,d(I,-.9,.9),fe,de)}}}}{const g=Te(29742363),w=Te(22012972),q=(U,O,X)=>{const[ne,ae]=J(Ht,U,O);return new W(ne,X,ae)},G=(U,O)=>U+O>2.45&&U-O<4.27||U+O>6.31&&U-O<8.11,E=new W,j=Math.round(6+7*Y);for(const U of un){const O=U>6?.713:U<3?.69:.644;for(const X of[-.3,0,.3]){const ne=U+X,ae=G(ne,.32)?.968:1.015,le=q(ne,ae,.316),ie=q(ne,ae,d(g,.363,.384)),de=q(ne+d(g,-.033,.033),ae,d(g,.495,.527));Q(le.x,le.y,le.z,ie.x,ie.y,ie.z,.015,.012),Q(ie.x,ie.y,ie.z,de.x,de.y,de.z,.012,.007);const fe=d(g,.83,1.27),be=O+d(g,-.018,.023)+(ne>7.59?.084:0);for(const[Ce,Je,Ue]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[be,.975,2]]){const yt=Ce<.48?ie:de;for(const wt of[-.154,-.052,.052,.154]){const Yt=ne+wt+d(g,-.022,.022),Et=q(Yt,Je+d(g,-.014,.014),Ce+d(g,-1,1)*(Ue?.031:.008));Q(yt.x,yt.y,yt.z,Et.x,Et.y,Et.z,.0045,.0017);const r0=w()*Math.PI*2;for(let e0=0;e0<j;e0++){E.lerpVectors(yt,Et,d(w,.59,1));const[ft,Tt]=ut(Ht,E.x,E.z),Wt=G(ft,.17)?Je>1.1?.498-E.y:1.111-Tt:1.34-Tt,Ct=.89*Math.min(Tt-.797,Wt),jt=d(w,.095,.133)*Math.pow(.5/Y,.27),It=St(w,2).multiplyScalar(fe*(.77+.21*Ue)*d(w,.78,1.33));It.r*=1.27;const kt=Ue?d(w,.61,1.98)-.14*Ue:d(w,.62,1.69);Qe(f,E.x,E.y,E.z,kt,r0+e0*2.4,d(w,-.44,.44),Math.min(jt,Ct,(E.y-.322)*(Ue?2.35:4.45)),It)}}}}}const A=(U,O,X,ne,ae)=>{const le=q(O,X,ne);return Q(U.x,U.y,U.z,le.x,le.y,le.z,ae,ae*.72),le},_=Te(31722974),C=Te(31712363),I=(U,O,X,ne,ae)=>{const le=A(U,O,X,ne,.014);for(let ie=0;ie<10;ie++){const de=U.clone().lerp(le,d(_,.44,1)),[fe,be]=ut(Ht,de.x,de.z),Ce=ie*2.4+d(_,-.4,.4),Je=A(de,fe+Math.cos(Ce)*ae,Nt.clamp(be+Math.sin(Ce)*.096,.948,G(fe,.32)?.961:1.159),de.y+d(_,-.09,.155),.004),Ue=Je.y>1.41&&C()<.33,yt=d(C,.109,.151)*(Ue?.82:1),wt=d(C,.69,1.22),Yt=7+Math.round(2*Y);for(let Et=0;Et<Yt;Et++){const r0=Ce+(Et+d(C,-.17,.17))*Math.PI*2/Yt,e0=Ue?St(C,2).multiplyScalar(1.63):new tt(.039,.095,.058);e0.multiplyScalar(wt*d(C,.78,1.25));const ft=d(C,1.05,2.07)-(Ue?.54:0);Qe(i,Je.x,Je.y,Je.z,ft,r0,d(C,-.19,.19),yt*d(C,.81,1),e0)}}},R=A(q(5.773,1.144,.316),5.773,1.144,.64,.047),K=A(R,6.045,.942,.918,.037),Z=A(K,5.893,1.104,1.18,.028),V=A(Z,5.985,1.077,1.57,.022),$=A(K,6.264,.96,1.21,.025),L=A($,6.372,.951,1.568,.019);I(R,5.59,1.079,.844,.134),I(K,5.648,1.04,.939,.121),I(Z,5.664,1.096,1.369,.134),I(V,5.728,1.109,1.765,.134),I(V,6.111,1.026,1.685,.143),I(L,6.243,.954,1.831,.132),I(L,6.521,.958,1.725,.135),I($,6.495,.948,1.324,.127),I($,6.124,1.022,1.323,.141)}rt();for(const g of gt)g();(()=>{const g=Te(3170755),w=Te(3170756),q=(_,C,I)=>{const[R,K]=J(Ht,-_,C);return new W(R,I,K)},G=(_,C,I)=>(Q(_.x,_.y,_.z,C.x,C.y,C.z,I,I*.43),C),E=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],j=Te(3170180),A=new W;for(const[_,C,I]of E){const R=_>7.8,K=_>=7&&!R,Z=G(q(_,C,-.009),q(_,C,I*.36),.008),V=g()*Math.PI*2,$=g()>.45;for(let L=0;L<10;L++){const U=V+L*2.4,O=_<7&&C<1.68&&L%3===1,X=d(g,.093,.165)+(O?.079:0),ne=_+X*Math.cos(U),ae=_<7?Math.min(O?7.012:6.964,ne):R?Math.max(7.872,ne):ne,le=Math.max(K?2.041:1.211+.038*ae,ae>6.964&&O?1.477:C+X*Math.sin(U)),ie=L%3!==0,de=I*d(g,ie?.84:.34,ie?1.09:.71)+(ie?.031:0),fe=G(Z,q(ae,le,de),.0036);for(let be=0;be<9;be++){A.lerpVectors(Z,fe,d(w,.19,ie?.79:.99));const[Ce,Je]=ut(Ht,A.x,A.z),Ue=_<7?Math.hypot(7.28+Ce,Math.max(0,1.66-Je))-.255:R?-Ce-7.805:Je-1.975,yt=Math.min(Je-1.15+.038*Ce,-Ce-5.12,8.54+Ce,A.y,Ue),wt=St(w,1).multiplyScalar(d(w,1.04,2.02));wt.r*=1.58,wt.b*=1.13,Qe(i,A.x,A.y,A.z,d(w,.51,2.13),U+be*2.4,d(w,-.65,.65),Math.min(.86*yt,d(w,.078,.135)),wt)}if(ie&&w()<($?.97:.64)){const be=($?new tt(1.63,.61,1.32):new tt(1.41,.3,1.13)).multiplyScalar(d(w,.86,1.02));Qe(c,fe.x,fe.y,fe.z,d(w,.44,.98),Math.PI+d(w,-.71,.93),d(w,-.46,.46),d(w,.034,.048),be),O&&j()>.29&&(A.lerpVectors(Z,fe,d(j,.68,.83)),Qe(c,A.x,A.y,A.z,d(j,.21,.73),U,.35,d(j,.022,.034),be.clone().multiplyScalar(.87)))}}}})();for(const[g,w]of Vt)f.add(g,w);const Vr=[h.build("leaves"),f.build("hedge-leaves"),i.build("big-leaves"),l.build("bougainvillea"),c.build("flowers"),u.build("fan-palms"),p.build("feather-palms"),m.build("blades"),v.build("lawn-tufts"),b.build("fallen-petals"),y.build("dry-leaves"),S.build("herbs"),q0.build("elena-straps")];if(T.vertexCount){const g=new Kt(T.build(),e.ironBlack);g.castShadow=!0,g.receiveShadow=!0,r.add(g)}for(const g of Vr)g&&r.add(g);const _s=(g,w,q)=>{if(!g.length)return;const G=ks(g),E=new Kt(G,w);E.castShadow=!0,E.receiveShadow=!0,E.name=q,r.add(E)};return _s(P,e.bark,"trunks"),z.length&&_s(z,Ca(new tt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),To.push(...B),_s(To,Ca(new tt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),_s(D,e.palmBark,"palm-trunks"),_s(H,e.foliageCore,"hedge-cores"),_s(x,e.foliageCore,"foliage-cores"),_s(M,e.soilMound,"soil-mounds"),{group:r,obstacles:ee,emitters:re}}function ks(e){const o=[],s=[],n=[],t=[];for(const a of e){const h=(a.index,a),f=o.length/3,i=h.getAttribute("position"),l=h.getAttribute("normal"),c=h.getAttribute("uv");for(let u=0;u<i.count;u++)o.push(i.getX(u),i.getY(u),i.getZ(u)),l?s.push(l.getX(u),l.getY(u),l.getZ(u)):s.push(0,1,0),c?n.push(c.getX(u),c.getY(u)):n.push(0,0);if(h.index)for(let u=0;u<h.index.count;u++)t.push(h.index.getX(u)+f);else for(let u=0;u<i.count;u++)t.push(f+u);a.dispose()}const r=new qo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("normal",new G0(s,3)),r.setAttribute("uv",new G0(n,2)),r.setIndex(o.length/3>65535?new tr(t,1):new or(t,1)),r.computeBoundingSphere(),r}let Q0=[],ea=[];function Fo(e,o,s,n,t=28){const r=new nr(e.map(([a,h])=>new H0(a,h)),t);return r.translate(o,s,n),r}function n1(e,o,s=0){for(const n of No)if(Ts(n,e,o).d<=n.hw+s)return!0;for(const n of vo)if(zo(n,e,o,s))return!0;return e>Zt.x0-s&&e<Zt.x1+s&&o>Zt.z0-s&&o<Zt.z1+s}function sl(){const e=[];for(const s of No)for(const n of Oc(s,s.front))e.push([Mo(n)]);e.push([Mo(f0(Le,-2.6,So+.01,-Ze-.3,Ze+.3))]);for(const{side:s,bays:n}of da)for(const t of n)e.push([Mo(f0(Le,t-Os/2-.04,t+Os/2+.04,s*(Ze+.25),s*(Ze+ha+.12)))]);e.push([Mo(f0(Le,C0.a0,C0.a1,-C0.hw,C0.hw))]),e.push([Mo(f0(Le,ao.a0-.01,ao.a1+.3,-1.7-.32,ao.hw+.32))]),e.push([Mo(f0(K0,-1,go+1.05,-k0-.3,k0+.3))]),e.push([Mo([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const s of pn)e.push([Mo(s)]);e.push([Mo(ur)]),e.push([Mo(f0(Ra,-.4,4.55,-.6,.6))]),e.push([Mo(f0(R0,-1.2,Ao+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([Mo(o)]),e}function Mo(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],n=o[o.length-1];return(s[0]!==n[0]||s[1]!==n[1])&&o.push([s[0],s[1]]),o}function H1(e,o,s){for(const n of e){if(!us(o,s,n[0]))continue;let t=!1;for(let r=1;r<n.length;r++)us(o,s,n[r])&&(t=!0);if(!t)return!0}return!1}function Ho(e){return(o,s,n,t,r,a,h)=>{const f=(s+n)/2,i=(t+r)/2,l=e.p[0]+e.d[0]*f+e.n[0]*i,c=e.p[1]+e.d[1]*f+e.n[1]*i;o.obox(l,c,e.d[0],e.d[1],Math.abs(n-s),Math.abs(r-t),a,h)}}function al(e,o,s,n,t,r){const a=(p,m)=>[o.p[0]+o.d[0]*p+o.n[0]*m,o.p[1]+o.d[1]*p+o.n[1]*m],h=a(s,.02),f=a(n,.02),i=a(n,r),l=a(s,r),c=t-r*.38;e.awning.quad([h[0],t,h[1]],[l[0],c,l[1]],[i[0],c,i[1]],[f[0],t,f[1]]),e.awning.quad([l[0],c,l[1]],[l[0],c-.2,l[1]],[i[0],c-.2,i[1]],[i[0],c,i[1]]);const u=Ho(o);for(const p of[s+.05,n-.05])u(e.ironB,p-.01,p+.01,0,r,c-.02,c)}function nl(e,o,s,n,t){const r=Ho(o),a=t/2;Xo(e,r,s,.85,n+.1,n+2.15),r(e.timberDark,s-a,s+a,0,.95,n-.12,n);for(const m of[s-a+.1,s,s+a-.1])r(e.timberDark,m-.05,m+.05,0,.85,n-.3,n-.12);r(e.timber,s-a,s+a,.88,.95,n+.95,n+1);for(let m=s-a+.04;m<=s+a-.03;m+=.12)r(e.ironB,m-.009,m+.009,.9,.92,n,n+.95);for(const m of[-1,1]){r(e.timber,s+m*a-.035,s+m*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+m*a-.009,s+m*a+.009,v-.009,v+.009,n,n+.95)}const h=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],f=n+2.55,i=h(s-a-.15,0),l=h(s+a+.15,0),c=h(s+a+.15,1.15),u=h(s-a-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([u[0],f-.42,u[1]],[c[0],f-.42,c[1]],[l[0],f,l[1]],[i[0],f,i[1]],[0,0],[t+.3,0],[t+.3,p],[0,p]),e.soffit.quad([i[0],f-.05,i[1]],[l[0],f-.05,l[1]],[c[0],f-.46,c[1]],[u[0],f-.46,u[1]]),r(e.terra,s-a-.15,s+a+.15,1.08,1.15,f-.5,f-.42);for(const m of[-1,1])r(e.timberDark,s+m*(a+.05)-.05,s+m*(a+.05)+.05,0,1.05,f-.5,f-.42),r(e.timberDark,s+m*(a+.05)-.04,s+m*(a+.05)+.04,0,.08,f-1.1,f-.42)}function rl(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new wn(e);return s.colorSpace=u1,s.anisotropy=4,o0({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Bn(e,o,s,n,t=e.pane){const r=n-.51,[a,h]=J(o,s,0);for(const f of[-.077,.077])for(const i of[-.077,.077])Lt(e.ironB,o,s+f-.006,s+f+.006,i-.006,i+.006,r,r+.245);if(o===Le){Q0.push(Fo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,h));for(const[c,u]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new Ss(u,.004,6,24).rotateX(Math.PI/2).translate(a,r+c,h));const f=f0(o,s-.074,s+.074,-.074,.074);for(let c=0;c<f.length;c++){const[u,p]=f[c],[m,v]=f[(c+1)%f.length];t.quad([u,r,p],[m,r,v],[m,r+.244,v],[u,r+.244,p])}e.ironB.horizontal(f0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let i=f0(o,s-.09,s+.09,-.09,.09),l=r-.012;for(const[c,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=f0(o,s-c,s+c,-c,c);for(let m=0;m<4;++m){const v=(m+1)%4;e.ironB.quad([i[m][0],l,i[m][1]],[i[v][0],l,i[v][1]],[p[v][0],r-u,p[v][1]],[p[m][0],r-u,p[m][1]])}i=p,l=r-u}e.ironB.horizontal(i,l,!1)}else Lt(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);Lt(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),Q0.push(Fo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,h)),o===Le?Q0.push(Fo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,h)):Q0.push(Fo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,h))}function O1(e,o,s,n,t,r,a,h){const f=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],i=o.p[0]+o.d[0]*s+o.n[0]*.03,l=o.p[1]+o.d[1]*s+o.n[1]*.03,c=i+f[0]*(n/2),u=l+f[1]*(n/2),p=[f[0]*h,f[1]*h];e.timber.obox(c,u,p[0],p[1],n,.035,t,t+.06),e.timber.obox(c,u,p[0],p[1],n,.035,r-.06,r);for(const m of[-1,1])e.timber.obox(c+f[0]*m*(n/2-.025),u+f[1]*m*(n/2-.025),p[0],p[1],.05,.035,t,r);for(let m=t+.08;m<r-.08;m+=.055)e.timber.obox(c,u,p[0],p[1],n-.08,.026,m,m+.035)}function _o(e,o,s,n,t,r,a,h=e.timber){o(h,s,s+.05,a,a+.035,t,r),o(h,n-.05,n,a,a+.035,t,r),o(h,s,n,a,a+.035,t,t+.06),o(h,s,n,a,a+.035,r-.06,r);for(let i=t+.08;i<r-.08;i+=.055)o(h,s+.04,n-.04,a+.005,a+.035-.004,i,i+.035)}function mn(e,o,s,n,t,r,a,h=!1){const f=n/2+.06,i=.016,l=h?-.005:.01;for(let c=s-f+.05;c<=s+f-.04;c+=.105)o(e.ironG,c-i/2,c+i/2,a-i,a,t-.02,r+.02);for(const c of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-f,s+f,a-i*1.4,a+.004,c-.012,c+.012),o(e.ironG,s-f-.01,s-f+.01,l,a,c-.01,c+.01),o(e.ironG,s+f-.01,s+f+.01,l,a,c-.01,c+.01);if(h)for(const c of[s-f,s+f])o(e.ironG,c-.008,c+.008,a-i,a,t-.02,r+.02);else for(let c=t+.2;c<r-.1;c+=.3)o(e.ironG,s-f-.008,s-f+.008,.02,a,c-.008,c+.008),o(e.ironG,s+f-.008,s+f+.008,.02,a,c-.008,c+.008);o(e.painted,s-f-.08,s+f+.08,0,a+.07,r+.03,r+.1),o(e.painted,s-f-.04,s+f+.04,0,a+.04,r+.1,r+.15),o(e.terra,s-f-.05,s+f+.05,0,a+.05,t-.1,t-.03)}let rn=[];function Wr(e,o,s,n){e({obox:(r,a,h,f,i,l,c)=>rn.push([r,a,c,n])},o-.01,o+.01,0,.002,s,s+.01)}function Xo(e,o,s,n,t,r){const a=n/2;Wr(o,s,t-.11,a+.08);const h=.17;o(e.glass,s-a,s+a,-.02,.006,t,r),o(e.painted,s-a-.12,s-a,0,h,t-.02,r+.12),o(e.painted,s+a,s+a+.12,0,h,t-.02,r+.12),o(e.painted,s-a-.12,s+a+.12,0,h,r,r+.12),o(e.painted,s-a-.17,s+a+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-a,s+a,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-a-.14,s+a+.14,0,h+.07,t-.06,t),o(e.painted,s-a-.1,s+a+.1,0,h-.02,t-.11,t-.06)}function il(e,o,s,n,t){const r=n/2,a=2.12,h=t()<.7?e.timber:e.timberDark;o(h,s-r,s+r,-.04,0,0,a);const f=n>1.15?2:1,i=n/f;for(let l=0;l<f;l++){const c=s-r+l*i;for(let u=0;u<3;u++){const p=.18+u*.64;o(h,c+.09,c+i-.09,0,.022,p,p+.52)}o(e.ironB,c+i*(l===0?.85:.15)-.015,c+i*(l===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,a+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,a+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,a,a+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,a+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,a+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,a+.09,a+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),Wr(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function Lr(e,o,s,n){o(e.painted,s-.13,s+.13,0,.03,n-.08,n+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,n+t*.028-.006,n+t*.028+.006)}function r1(e,o,s,n){o(e.painted,s-.045,s+.045,.04,.13,.12,n-.15);for(let t=.6;t<n-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,n-.22,n-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function Rr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function cl(e,o,s){const n=Ho(o),t=(p,m,v=0)=>[o.p[0]+p*o.d[0]+v*o.n[0],m,o.p[1]+p*o.d[1]+v*o.n[1]],r=s?3.01:3.45,a=s?5.035:4.62,h=.1,f=-.17,i=s?.84:.76,l=s?.11:.98,c=l+i+(s?.3:.18),u=(p,m,v,x=v,M=o.H)=>{e.stucco.quadUV(t(m,x),t(p,v),t(p,M),t(m,M),[o.len-m,x],[o.len-p,v],[o.len-p,M],[o.len-m,M])};u(0,o.len,-.02,-.02,r),u(0,l,r),u(l+i,c,r),u(c+i,o.len,r);for(const p of[l,c]){const m=p+i;e.stucco.quad(t(p,r,f),t(p,r),t(p,a),t(p,a,f)),e.stucco.quad(t(m,r),t(m,r,f),t(m,a,f),t(m,a)),n(e.painted,p,m,f,.018,r-.036,r),e.painted.quad(t(p,r-.036),t(p,r-.036,.018),t(m,r-.036,.018),t(m,r-.036));const v=y=>a+4*h*y*(1-y);for(let y=0;y<12;y++){const S=p+i*y/12,k=p+i*(y+1)/12,T=v(y/12),P=v((y+1)/12);u(S,k,T,P),e.stucco.quad(t(S,T,f),t(S,T),t(k,P),t(k,P,f)),e.timberDark.quad(t(k,a-.04,f),t(S,a-.04,f),t(S,T,f),t(k,P,f))}e.glass.quad(t(m,r,f),t(p,r,f),t(p,a-.04,f),t(m,a-.04,f)),n(e.timberDark,p,m,f,-.08,a-.055,a-.024),e.timberDark.quad(t(p,a-.055,f),t(p,a-.055,-.08),t(m,a-.055,-.08),t(m,a-.055,f));for(const y of[p,m-.032])n(e.timberDark,y,y+.032,f,-.08,r,a-.055);const x=s?.385:.345,M=r+.014,b=a-.059;for(const y of[!1,!0]){const S=!s&&y&&p===l?80*Math.PI/180:0,k=Math.cos(S),T=Math.sin(S),P=y?m-.033-x*k:p+.033,z=-.073+x*T,D=(N,ce,pe)=>t(P+N*k+pe*T,ce,z-N*T+pe*k),[H,,ee]=D(0,0,0),re=Ho({p:[H,ee],d:[o.d[0]*k-o.n[0]*T,o.d[1]*k-o.n[1]*T],n:[o.n[0]*k+o.d[0]*T,o.n[1]*k+o.d[1]*T]}),Y=y?m-.033:p+.033;for(const N of[M+.12,b-.17])n(e.ironB,Y-.011,Y+.011,-.092,-.052,N,N+.05);const Q=.036,he=(N,ce,pe,je)=>{re(e.timber,N,ce,-.019,.019,pe,je),e.timber.quad(D(N,pe,-.019),D(N,pe,.019),D(ce,pe,.019),D(ce,pe,-.019))};he(0,Q,M,b),he(x-Q,x,M,b);const me=(M+b)/2,we=s?21:11;for(const[N,ce]of[[M,M+.05],[me-.03,me+.03],[b-.05,b]])he(Q,x-Q,N,ce);for(const N of[M+.05,me+.03])for(let ce=0;ce<we;ce++){const pe=N+.003+ce*(s?.0425:.041),je=Q,Ye=x-Q;e.timber.quad(D(Ye,pe,.015),D(je,pe,.015),D(je,pe+.032,-.014),D(Ye,pe+.032,-.014)),e.timberDark.quad(D(je,pe,.015),D(Ye,pe,.015),D(Ye,pe+.026,-.014),D(je,pe+.026,-.014)),e.timberDark.quad(D(je,pe+.026,-.014),D(Ye,pe+.026,-.014),D(Ye,pe+.032,-.014),D(je,pe+.032,-.014))}}}}function ll(e,o){const s=Ho(o),n=(b,y,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],y,o.p[1]+b*o.d[1]+S*o.n[1]],t=(b,y,S,k,T,P,z)=>{s(b,y,S,k,T,P,z),b.quad(n(y,P,k),n(y,P,T),n(S,P,T),n(S,P,k))},r=2.96,a=5.16,h=o.len-.095,f=b=>o.len-.126*b,i=(b,y,S)=>{const k=Q=>[n(0,Q,0),n(o.len,Q,0),n(f(.945),Q,.945),n(0,Q,.945)],[T,P,z,D]=k(y),[H,ee,re,Y]=k(S);b.quad(T,D,z,P),b.quad(H,ee,re,Y),b.quad(z,D,Y,re),b.quad(D,T,H,Y),b.quad(P,z,re,ee)};i(e.painted,r-.17,r-.025),i(e.terra,r-.025,r),t(e.timberDark,0,h,.77,.895,a,a+.105),t(e.painted,0,h,.79,.946,a+.105,a+.21),t(e.painted,0,h,.93,.967,a+.116,a+.139);const l=[.19,1.31,2.52,h-.19];for(const b of l){t(e.timber,b-.05,b+.05,.78,.88,r,a-.068);for(const[y,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,b-S,b+S,.763,.895,a+y,a+Math.min(0,y+.025))}const c=(b,y)=>{t(e.timber,b,y,.803,.863,r+.845,r+.89),t(e.timber,b,y,.807,.859,r+.055,r+.09);const S=Math.ceil((y-b)/.115);for(let k=1;k<S;k++){const T=b+(y-b)*k/S;s(e.timberDark,T-.012,T+.012,.818,.848,r+.09,r+.845)}};let u=0;for(const b of l)c(u,b-.05),u=b+.05;c(u,h);const p=.99,m=o.H-.09,v=a+.21,x=b=>n(b*o.len/f(p),m-.085,0),M=b=>n(b,v-.085,p);e.soffit.quad(x(0),M(0),M(f(p)),x(f(p)));for(let b=0;b<17;b++){const y=f(p)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const T=(b+k/6)*y,P=(b+(k+1)/6)*y,z=S(k),D=S(k+1),H=n(T*o.len/f(p),m+z,0),ee=n(P*o.len/f(p),m+D,0),re=n(P,v+D,p),Y=n(T,v+z,p);e.eaveClay.quad(H,ee,re,Y);const Q=n(T,v+z-.032,p),he=n(P,v+D-.032,p);e.eaveClay.quad(he,Q,Y,re),e.painted.quad(M(P),M(T),Q,he),!b&&!k&&e.painted.quad(M(T),x(T),H,Y),b===16&&k===5&&e.painted.quad(x(P),M(P),re,ee)}}}function hl(e,o,s){const n=Ho(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),a=t/r,h=hr.some(({facade:i})=>[o.p,o.q].every(([l,c])=>i.some(([u,p])=>Math.hypot(l-u,c-p)<.001))),f=o.H>4.5;for(let i=0;i<r;i++){const l=a*(i+.5),c=s(),u=c<.62&&s()<.55;if(!h&&c<.62?(Xo(e,n,l,.8,1,2),u?(_o(e,n,l-.41,l-.01,1.01,1.99,.03,e.shutterG),_o(e,n,l+.01,l+.41,1.01,1.99,.03,e.shutterG)):(_o(e,n,l-.98,l-.56,1.01,1.99,0,e.shutterG),_o(e,n,l+.56,l+.98,1.01,1.99,0,e.shutterG))):!h&&c<.8&&(Xo(e,n,l,.5,1.45,1.95),mn(e,n,l,.5,1.45,1.95,.1)),f&&s()<.85){const p=s()<.5;Rr(o.p,o.q)||(Xo(e,n,l,.8,3.55,4.75),p?(_o(e,n,l-.98,l-.56,3.56,4.74,0,e.shutterG),_o(e,n,l+.56,l+.98,3.56,4.74,0,e.shutterG)):(_o(e,n,l-.41,l-.01,3.56,4.74,.03,e.timber),_o(e,n,l+.01,l+.41,3.56,4.74,.03,e.timber)))}s()<.3&&Lr(e,n,l+.9,.3)}t>3&&s()<.6&&r1(e,n,t-.25,o.H)}function fl(e,o,s,n,t){e.stucco.obox(o,s,1,0,.6,.48,n,n+t),e.painted.obox(o,s,1,0,.7,.58,n+t,n+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,n+t+.06,n+t+.3);e.terra.obox(o,s,1,0,.8,.66,n+t+.3,n+t+.36),e.roof.obox(o,s,1,0,.74,.6,n+t+.36,n+t+.44)}function dl(e,o,s,n){Xo(e,o,s,.85,n+.1,n+2.15),o(e.painted,s-.85,s+.85,0,.55,n-.1,n),o(e.ironB,s-.85,s+.85,.5,.54,n+.92,n+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,n,n+.93);o(e.ironB,s-.86,s-.84,0,.54,n+.92,n+.96),o(e.ironB,s+.84,s+.86,0,.54,n+.92,n+.96)}function ul(e,o,s,n,t,r){o(e.ironB,s-.015,s+.015,0,.26,n+.33,n+.36),o(e.ironB,s-.04,s+.04,0,.02,n+.2,n+.42),o(e.lantern,s-.07,s+.07,.17,.31,n,n+.28),o(e.ironB,s-.095,s+.095,.145,.335,n+.28,n+.33),o(e.ironB,s-.05,s+.05,.19,.29,n+.33,n+.38),o(e.ironB,s-.08,s+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*s+r.n[0]*.24,h=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:a,y:n+.14,z:h,hanging:!1})}function pl(e,o,s,n,t,r){const{at:a,y:h}=sn.lamp,f=h-.12,i=h+.27,l=Ho(o),c=(P,z,D)=>[o.p[0]+o.d[0]*(a+P)+o.n[0]*z,D,o.p[1]+o.d[1]*(a+P)+o.n[1]*z],[u,,p]=c(0,r,f);l(e.ironB,a-.05,a+.05,0,.025,f-.32,f-.035),l(e.ironB,a-.014,a+.014,.022,r+.012,f-.109,f-.085);const m=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,z])=>new W(...c(0,P,f+z)));Q0.push(new qa(new Hs(m),24,.011,6,!1)),Q0.push(Fo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,f-.104,p));const v=new Ot,x=(P,z)=>[c(-P,r-P,z),c(P,r-P,z),c(P,r+P,z),c(-P,r+P,z)],M=x(.079,f),b=x(.142,i),y=x(.167,i+.03),S=x(.063,i+.164);for(let P=0;P<4;P++){const z=(P+1)%4;v.quad(M[P],M[z],b[z],b[P]),e.ironB.quad(y[P],y[z],S[z],S[P]);const D=new gi(new W(...M[P]),new W(...b[P]));Q0.push(new qa(D,1,.012,6,!1))}for(const[P,z,D]of[[.092,f-.026,f],[.17,i,i+.03],[.066,i+.164,i+.195]])l(e.ironB,a-P,a+P,r-P,r+P,z,D);Q0.push(Fo([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,i+.195,p));const k=new Kt(v.build(),o0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Bo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const T=new Kt(Fo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,f,p,12),n.ceramicWhite);T.name="elena-corner-unlit-globe",s.add(k,T),t.push({x:u,y:f+.11,z:p,hanging:!1})}const ml=ki.fronts.filter(e=>e.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(e.id));function Fr({p:e,q:o}){return e[0]===-174.06&&e[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function vl(e){const o=c1.awnings.find(v=>v.id==="np-awning-grey"),[s,n]=o.wall,t=Math.hypot(n[0]-s[0],n[1]-s[1]),r=[(n[0]-s[0])/t,(n[1]-s[1])/t],a=o.out,h=Ho({p:s,d:r,n:a}),f=Math.min(1.85,o.depth),i=1.22-.82+o.height+o.drop,l=i-o.drop*f/o.depth,c=new Ot,u=(v,x,M)=>[s[0]+r[0]*v+a[0]*x,M,s[1]+r[1]*v+a[1]*x],p=u(0,f,l),m=u(t,f,l);c.quad(p,m,u(t,0,i),u(0,0,i)),c.quad(u(0,f,l-.22),u(t,f,l-.22),m,p),h(e.painted,0,t,-.018,.065,i-.055,i+.028),h(e.painted,0,t,f-.072,f+.008,l-.04,l+.02);for(const v of[.06,t-.06])h(e.ironB,v-.014,v+.014,-.01,.046,l-.04,i),h(e.ironB,v-.014,v+.014,.045,f-.06,l-.035,l-.008);return c}function gl(e,o,s,n){const t=Ho(o),r=o.len;if(r<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,f=ml.some(({box:[u,p,m,v],facing:x})=>a>=u&&a<=m&&h>=p&&h<=v&&x[0]*o.n[0]+x[1]*o.n[1]>.5),i=Math.max(1,Math.floor((r-.6)/2.5)),l=r/i,c=o.H>4.5;for(let u=0;u<i;u++){const p=l*(u+.5),m=u===0&&Fr(o)?3.62:3.4,v=s();if(v<.42?(Xo(e,t,p,.95,.85,1.95),s()<.6&&(_o(e,t,p-.46,p-.01,.86,1.94,.008),_o(e,t,p+.01,p+.46,.86,1.94,.008)),mn(e,t,p,.95,.85,1.95,.26),s()<.5&&Lr(e,t,p+.85,.32)):v<.62?il(e,t,p,s()<.5?1:1.4,s):v<.78&&(Xo(e,t,p,.6,1.25,1.85),mn(e,t,p,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&s()<.6&&!f&&al(e,o,p-Math.min(1,l*.42),p+Math.min(1,l*.42),2.45,1.15),c&&o.kind==="pool"&&s()<.5)f?Xo(e,t,p,.85,m,5.45):nl(e,o,p,3.3,Math.min(1.9,l*.8));else if(c){const x=s();if(x<.55){Xo(e,t,p,.9,3.55,4.85);const M=Y1(s)*1.3+.15,b=Y1(s)*1.3+.15;O1(e,o,p-.58,.46,3.55,4.85,Math.PI-M,1),O1(e,o,p+.58,.46,3.55,4.85,b,1)}else x<.75?f?Xo(e,t,p,.85,m,5.45):dl(e,t,p,3.3):x<.85&&(Xo(e,t,p,.9,3.55,4.85),_o(e,t,p-.46,p-.01,3.56,4.84,.06),_o(e,t,p+.01,p+.46,3.56,4.84,.06))}u%3===1&&s()<.7&&ul(e,t,Math.min(r-.3,p+l*.5),2.25,n,o)}r>3&&s()<.75&&r1(e,t,.25,o.H),r>7&&s()<.5&&r1(e,t,r-.25,o.H)}function Y1(e){return e()}function wl(e,o){const s=Ho(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function va(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,a=o.H-.06,h=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],f=h(-.05,.55),i=h(o.len+.05,.55),l=h(o.len+.05,-t),c=h(-.05,-t),u=Math.hypot(.55+t,r);e.roof.quadUV([f[0],a,f[1]],[i[0],a,i[1]],[l[0],a+r,l[1]],[c[0],a+r,c[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([i[0],a-.05,i[1]],[f[0],a-.05,f[1]],[c[0],a+r-.05,c[1]],[l[0],a+r-.05,l[1]]),e.soffit.quad([f[0],a-.05,f[1]],[i[0],a-.05,i[1]],[l[0],a+r-.05,l[1]],[c[0],a+r-.05,c[1]]);const p=Ho(o);for(let m=.18;m<o.len-.1;m+=.5)p(e.timberDark,m-.04,m+.04,0,.55-.12,a-.13,a-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[m,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const M=new ko(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(m+o.d[0]*x-o.n[0]*.028,a+.018,v+o.d[1]*x-o.n[1]*.028),ea.push(M)}}p(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,a+r),p(e.terra,-.06,o.len+.06,-t-.12,-t+.1,a+r-.02,a+r+.07),p(e.terra,-.06,o.len+.06,-t-.08,-t+.06,a+r+.07,a+r+.12);for(const m of[-.05,o.len+.05]){const v=h(m,.55),x=h(m,-t);e.stucco.quad([v[0],a-.05,v[1]],[x[0],a-.05,x[1]],[x[0],a+r-.03,x[1]],[v[0],a-.03,v[1]]),e.stucco.quad([v[0],a-.03,v[1]],[x[0],a+r-.03,x[1]],[x[0],a-.05,x[1]],[v[0],a-.05,v[1]])}}function Ds(e,o,s,n,t,r,a,h,f=r){const i=new ts;i.moveTo(-s,n),i.lineTo(-r,n),i.lineTo(-r,a),i.absellipse(0,a,r,f,Math.PI,0,!0),i.lineTo(r,n),i.lineTo(s,n),i.lineTo(s,t),i.lineTo(-s,t),i.lineTo(-s,n);const l=new cs(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[c,u]=J(e,o,0),p=new U0().makeBasis(new W(e.az,0,-e.ax),new W(0,1,0),new W(e.ax,0,e.az));return p.setPosition(c,0,u),l.applyMatrix4(p),l}function Lt(e,o,s,n,t,r,a,h){const[f,i]=J(o,(s+n)/2,(t+r)/2);e.obox(f,i,o.ax,o.az,n-s,r-t,a,h)}function xl(e){const o=new Ot,s=new Co;s.name="architecture";const n=new Ot,t={stucco:new Ot,painted:new Ot,glass:new Ot,timber:new Ot,timberDark:new Ot,ironG:new Ot,ironB:new Ot,terra:new Ot,eaveClay:new Ot,roof:new Ot,lantern:new Ot,ceramic:new Ot,rubber:new Ot,soffit:new Ot,pane:new Ot,awning:new Ot,shutterG:new Ot,coir:new Ot,hose:new Ot},r=[],a=[],h=[],f=[],i=b0(I0.origin,I0.along),l=[];Q0=[],ea=[],rn=[];const c=sl();for(const F of Vi)c.push([Mo(F)]);const u=_n.filter(F=>!F.passage||F.passage==="Calle Elena covered walkway").map(F=>[Mo(F.ring),...F.holes.map(Mo)]);let p=[];try{p=M1.difference(M1.union(u[0],...u.slice(1)),...c)}catch(F){console.warn("pilot: clipping failed",F),p=u.map(oe=>oe)}const m=(F,oe)=>{for(const ue of _n)if(us(F,oe,ue.ring)){const ge=hs(ue.id)/4294967296;return ue.floors>=2?5.75+ge*.5:ue.floors===1?3.15+ge*.3:2.6}return 5.9};for(const F of p){const oe=F[0];if(Math.abs(an(oe))<1.5)continue;let ue=0,ge=0;for(const Re of oe)ue+=Re[0],ge+=Re[1];ue/=oe.length,ge/=oe.length;let Ge=m(ue,ge);if(!us(ue,ge,oe)){const Re=oe[0],B=oe[1];Ge=m((Re[0]+B[0])/2+.01,(Re[1]+B[1])/2+.01)}t.stucco.seed=hs(String(ue.toFixed(1)))%997/997;const ve=Te(hs(ue.toFixed(1)+"/"+ge.toFixed(1)))()<.62,Pe=F.map((Re,B)=>{const se=Re.slice(0,-1),xe=an(se);return(B===0?xe>0:xe<0)?se:se.slice().reverse()});for(const Re of Pe)for(let B=0;B<Re.length;B++){const se=Re[B],xe=Re[(B+1)%Re.length],He=xe[0]-se[0],nt=xe[1]-se[1],qe=Math.hypot(He,nt);if(qe<.05)continue;const ot=[He/qe,nt/qe],Ee=[ot[1],-ot[0]],[_e,Xe]=ut(oo,(se[0]+xe[0])/2,(se[1]+xe[1])/2),bt=_e>-2&&_e<32&&Math.abs(Xe)<12?n:t.stucco,At=Rr(se,xe);At?cl(t,{p:se,d:ot,n:Ee,len:qe,H:Ge},At==="loggia"):bt.quad([xe[0],-.02,xe[1]],[se[0],-.02,se[1]],[se[0],Ge,se[1]],[xe[0],Ge,xe[1]],0,-.02);const te=(se[0]+xe[0])/2+Ee[0]*.5,Se=(se[1]+xe[1])/2+Ee[1]*.5;if(Bi(te,Se))continue;let ze="back";for(const We of No)Ts(We,te,Se).d<We.front+.6&&(ze="lane");te>Zt.x0&&te<Zt.x1&&Se>Zt.z0&&Se<Zt.z1&&(ze="pool");{const We=Se>68?e1:Qn,ke=We[0]-te,rt=We[1]-Se,et=Math.hypot(ke,rt);ze==="back"&&et<30&&(ke*Ee[0]+rt*Ee[1])/et>.55&&qe>2.5&&(ze="pool")}const ye=zo(vo[0],te,Se,.6)||zo(vo[1],te,Se,.8)||zo(vo[3],te,Se,.8);ye&&(ze="back");const Fe=Di(te,Se)?po([...Object.values(t).map(We=>We.idx),Q0,ea,a,rn]):void 0,Ve={p:se,q:xe,d:ot,n:Ee,len:qe,H:Ge,kind:ze};let Be=.2;{const We=(se[0]+xe[0])/2,ke=(se[1]+xe[1])/2;for(;Be<8&&us(We-Ee[0]*Be,ke-Ee[1]*Be,oe);)Be+=.2}if(ze==="back"&&!ye&&Re===Pe[0]&&qe>2.4){const We=(se[0]+xe[0])/2+Ee[0]*1.6,ke=(se[1]+xe[1])/2+Ee[1]*1.6;let et=We>za.x0-12&&We<za.x1+12&&ke>za.z0-12&&ke<za.z1+12&&!H1(p,We,ke);for(const gt of vo)zo(gt,We,ke,.6)&&(et=!1);et&&hl(t,Ve,Te(hs("b"+se[0].toFixed(2)+","+se[1].toFixed(2))))}if(ze==="lane"||ze==="pool"){const We=Te(hs(se[0].toFixed(2)+","+se[1].toFixed(2)));gl(t,Ve,We,a),We()<.35&&qe>2&&h.push({p:se,q:xe,n:Ee,top:Math.min(Ge,3.2),shadeHost:Fr(Ve)})}B<0||Re!==Pe[0]||(ve||ze==="lane"||ze==="pool"?qe>.8&&va(t,Ve,Be/2-.05):At==="loggia"?ll(t,Ve):qe>.3&&wl(t,Ve)),Fe==null||Fe()}if(ve&&Math.abs(an(oe))>28&&us(ue,ge,oe)){const Re=Te(hs("ch"+ue.toFixed(1))),B=ue+(Re()-.5)*1.5,se=ge+(Re()-.5)*1.5;us(B,se,oe)&&fl(t,B,se,Ge-.1,1.7+Re()*.5)}try{t.painted.horizontal(Pe[0],Ge,!0,void 0,Pe.slice(1))}catch{}}const v=Le,x=6.15,M=So;t.painted.horizontal(f0(v,0,M,-Ze-.26,Ze+.26),as,!1),Lt(t.stucco,v,0,M,-Ze-.3,Ze+.3,as,x);const{risers:b,rampLength:y,rampAcross:S}=B0.level,k=(F,oe,ue,ge)=>{const Ge=f0(v,F,oe,ue,ge);for(let ve=0;ve<4;ve++){const[Pe,Re]=Ge[ve],[B,se]=Ge[(ve+1)%4];t.terra.quad([Pe,0,Re],[Pe,Oe,Re],[B,Oe,se],[B,0,se])}t.terra.horizontal(Ge,0,!1)};k(b[2]+.04,M,-Ze,S[0]),k(B0.level.rampLength,M,S[0],Ze),k(C0.a0,C0.a1,-C0.hw,C0.hw);const T=Oe/b.length;for(let F=0;F<2;F++){const oe=b[F];Lt(t.painted,v,oe,b[F+1],-Ze,S[0],0,(F+1)*T-.03),Lt(t.terra,v,oe+.04,b[F+1],-Ze,S[0],(F+1)*T-.03,(F+1)*T),Lt(t.painted,v,oe,oe+.04,-Ze,S[0],(F+1)*T-.03,(F+1)*T+.004)}Lt(t.painted,v,b[2],b[2]+.04,-Ze,S[0],0,Oe+.004);{const F=S[0],oe=Ze,ue=J(v,0,F),ge=J(v,0,oe),Ge=J(v,y,F),ve=J(v,y,oe);t.rubber.quad([ue[0],0,ue[1]],[ge[0],0,ge[1]],[ge[0],.005,ge[1]],[ue[0],.005,ue[1]]),t.rubber.quad([ue[0],.005,ue[1]],[ge[0],.005,ge[1]],[ve[0],Oe,ve[1]],[Ge[0],Oe,Ge[1]]),t.painted.quad([ue[0],0,ue[1]],[Ge[0],0,Ge[1]],[Ge[0],Oe,Ge[1]],[ue[0],.005,ue[1]])}const P=[],z=Ze-.05;P.push(Ds(v,-.3,Ze+.3,0,x,z,1.72,.3,z*jr)),P.push(Ds(v,M-.3,Ze+.3,Oe-.01,x,1.15,Oe+1.42,.32));const D=new Set(P),H=(F,oe)=>{const ue=F.map(([ge,Ge])=>J(v,ge,Ge));t.painted.horizontal(ue,oe,!1),t.painted.horizontal(ue,oe+.08);for(let ge=0;ge<ue.length;ge++){const[Ge,ve]=ue[ge],[Pe,Re]=ue[(ge+1)%ue.length];t.painted.quad([Pe,oe,Re],[Ge,oe,ve],[Ge,oe+.08,ve],[Pe,oe+.08,Re])}};for(const F of[-1,1]){const oe=Ze+.004,ue=C0.hw+.004,ge=[[M-.36,1.11],[M+.08,1.11],[M+.08,ue],[M+.016,ue],[M+.016,1.154],[M-.296,1.154],[M-.296,oe],[M-.36,oe]];F<0&&ge.reverse(),H(ge.map(([Ge,ve])=>[Ge,ve*F]),Oe+1.37)}H([[-.36,-Ze-.3],[-.28,-Ze-.296],[-.28,-Ze+.046],[-.36,-Ze+.05]],1.67);const ee=C0;Lt(t.stucco,v,ee.a0,ee.a1+.3,-ee.hw-.3,-ee.hw,0,3.4);const re=(F,oe,ue,ge,Ge,ve,Pe)=>{const Re=Ge>0?Math.min(ue,ee.a1-.205):ue;Lt(F,v,oe,Re,ee.hw-Ge,ee.hw-ge,ve,Pe),ve>0&&F.horizontal(f0(v,oe,Re,ee.hw-Ge,ee.hw-ge),ve,!1)},Y=.165;re(t.stucco,ee.a0,ee.a1+.3,-.3,-Y,0,3.4);let Q=ee.a0;for(const[F,oe,ue,ge]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ge=F-oe,ve=F+oe;re(t.stucco,Q,Ge,-Y,0,0,3.4),re(t.terra,Ge,ve,-Y,0,0,Oe+.04);const Pe=new ts;Pe.moveTo(-oe,ue),Pe.quadraticCurveTo(0,ue+2*ge,oe,ue),Pe.lineTo(oe,3.4),Pe.lineTo(-oe,3.4),Pe.closePath();const Re=new cs(Pe,{depth:Y,bevelEnabled:!1,curveSegments:16}),[B,se]=J(v,F,ee.hw);Re.applyMatrix4(new U0().makeBasis(new W(v.ax,0,v.az),new W(0,1,0),new W(v.cx,0,v.cz)).setPosition(B,0,se)),P.push(Re);for(let xe=0;xe<8;xe++){const He=1.38+.084*xe;re(t.ceramic,F-.04,F+.04,-Y,-Y+.012,He,He+.081)}Q=ve}re(t.painted,11.4,12.16,0,.07,2.52,2.63),re(t.painted,11.36,12.17,0,.1,2.63,2.68),re(t.stucco,Q,12.33,-Y,0,0,3.4),re(t.stucco,12.71,ee.a1+.3,-Y,0,0,3.4),re(t.stucco,12.33,12.71,-Y,0,0,.82),re(t.stucco,12.33,12.71,-Y,0,2.46,3.4),re(t.timberDark,12.33,12.71,-Y,-.12,.82,2.46),mn(t,re,12.52,.38,.85,2.43,.095,!0);const he=xa.opening/2+xa.pierWidth/2,me=.075,we=he-xa.pierWidth/2,N=(we+me)/2,ce=Oe+2,pe=ce-Oe-.06,je=pe/2,Ye=ee.a1;for(const F of[-he,0,he]){const oe=F===0?me:xa.pierWidth/2;Lt(t.painted,v,Ye-.13,Ye+.13,F-oe,F+oe,Oe,ce),Lt(t.painted,v,Ye-.17,Ye+.17,F-oe-.04,F+oe+.04,ce-.055,ce)}const _t=(F,oe,ue,ge,Ge,ve)=>{const Pe=Re=>{const B=Math.abs(Re),se=B<ge?B/ge:1+(B-ge)/(ue-ge);return Ge+ve*(.74-.26*Math.cos(se*Math.PI))};for(const Re of[!1,!0]){const B=new ts,se=Re?.36:.28;B.moveTo(-ue,Re?Pe(-ue)-.044:Ge);for(let qe=1;qe<=24;qe++){const ot=ue*(qe/12-1);B.lineTo(ot,Re?Pe(ot)-.044:Ge)}for(let qe=24;qe>=0;qe--){const ot=ue*(qe/12-1);B.lineTo(ot,Pe(ot)-(Re?0:.044))}B.closePath();const xe=new cs(B,{depth:se,bevelEnabled:!1}),[He,nt]=J(v,F-se/2,oe);xe.applyMatrix4(new U0().makeBasis(new W(-v.cx,0,-v.cz),new W(0,1,0),new W(v.ax,0,v.az)).setPosition(He,0,nt)),P.push(xe)}};_t(Ye,0,ee.hw,N,ce,.16);for(const F of[-1,1]){const oe=F*N,ue=(we-me)/2,ge=oe-.0425,Ge=oe+.0425,ve=ce+.014;Lt(t.ironB,v,Ye-.151,Ye-.138,ge,Ge,ve,ve+.08),t.ironB.horizontal(f0(v,Ye-.151,Ye-.138,ge,Ge),ve,!1);const Pe=(se,xe,He,nt)=>Lt(t.ironB,v,Ye-xe,Ye+xe,oe+se-xe,oe+se+xe,Oe+He,Oe+nt);for(const se of[-1,1]){Pe(se*(ue-.02),.019,.05,pe);const xe=se*(ue-.02)*.63;Pe(xe,.011,.05,je-.042),Pe(xe,.011,je+.042,pe);const[He,nt]=J(v,Ye,oe+xe),qe=new Ss(.045,.01,6,16);qe.rotateY(Math.atan2(-v.cz,v.cx)).translate(He,Oe+je,nt),Q0.push(qe),Pe(se*(ue-.02)*.31,.009,.05,pe);for(const ot of[-1,1]){const Ee=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([_e,Xe])=>{const[bt,At]=J(v,Ye,oe+se*_e);return new W(bt,Oe+je+ot*Xe,At)});Q0.push(new qa(new Hs(Ee),14,.007,5,!1))}}Pe(0,.01,.05,pe);const Re=oe+F*(ue-.02),B=oe-F*(ue-.055);Lt(t.ironB,v,Ye-.041,Ye+.029,B-.05,B+.05,Oe+je-.15,Oe+je+.025);for(const se of[.17,pe-.405]){Lt(t.ironB,v,Ye-.031,Ye+.031,Re-.049,Re+.049,Oe+se,Oe+se+.045);const[xe,He]=J(v,Ye-.028,Re);Q0.push(Fo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],xe,Oe+se-.02,He,10))}for(const se of[.05,pe-.045])Lt(t.ironB,v,Ye-.034,Ye+.034,oe-ue,oe+ue,Oe+se,Oe+se+.045)}const Ke=ao,Jt=Oe+2.25;for(const F of[-1,1]){const oe=(Ge,ve,Pe,Re,B,se,xe)=>Lt(Ge,v,ve,Pe,F>0?Re:-B,F>0?B:-Re,se,xe);oe(t.stucco,Ke.a0,Ke.a1+.3,Ke.hw,Ke.hw+.3,0,Jt),oe(t.painted,Ke.a0,Ke.a1+.3,Ke.hw-.04,Ke.hw+.34,Jt,Jt+.07),oe(t.painted,Ke.a0+.3,Ke.a1-.3,Ke.path,Ke.path+.1,Oe,Oe+.16);const ue=J(v,F>0?Ke.a0+.4:Ke.a1-.4,F*Ke.hw),ge=J(v,F>0?Ke.a1-.4:Ke.a0+.4,F*Ke.hw);h.push({p:ue,q:ge,n:[-v.cx*F,-v.cz*F],top:Jt+.05});for(let Ge=Ke.a0+.6;Ge<Ke.a1-.4;Ge+=.6){const[ve,Pe]=J(v,Ge,F*(Ke.path+Ke.hw)/2+F*.05);f.push({x:ve,z:Pe,nx:v.cx*F,nz:v.cz*F,width:Ke.hw-Ke.path-.12,lane:"garden",s:Ge})}}for(const F of[-1,1]){const oe=(Ge,ve,Pe,Re,B,se,xe)=>Lt(Ge,v,ve,Pe,F>0?Re:-B,F>0?B:-Re,se,xe);oe(t.stucco,ee.a0,ee.a1+.3,ee.hw,ee.hw+.3,3.4,6.14),oe(t.painted,ee.a0,ee.a1+.32,ee.hw-.025,ee.hw+.32,6.14,6.22),oe(t.stucco,ee.a1+.1,ee.a1+.3,ee.hw+.3,Ke.hw,0,6.14),oe(t.painted,ee.a1+.08,ee.a1+.32,ee.hw+.32,Ke.hw,6.14,6.22),oe(t.stucco,Ke.a0,Ke.a1+.3,Ke.hw,Ke.hw+.3,Jt+.07,6.14),oe(t.painted,Ke.a0,Ke.a1+.3,Ke.hw-.025,Ke.hw+.32,6.14,6.22);const ue=ee.a1-(F>0?.98:1.38),ge=F>0?3.63:3.82;oe(t.timberDark,ue-.44,ue+.44,ee.hw-.055,ee.hw,ge,5.25);for(let Ge=0;Ge<2;Ge++){const ve=ue-.395+.405*Ge;oe(t.shutterG,ve,ve+.385,ee.hw-.071,ee.hw-.055,ge+.04,5.21)}oe(t.terra,ue-.5,ue+.5,ee.hw-.2,ee.hw,ge-.065,ge),t.painted.horizontal(f0(v,ue-.5,ue+.5,F*ee.hw,F*(ee.hw-.2)),ge-.065,!1);for(let Ge=-4;Ge<=4;Ge++)oe(t.ironB,ue+Ge*.11-.009,ue+Ge*.11+.009,ee.hw-.168,ee.hw-.15,ge,ge+.88);oe(t.ironB,ue-.46,ue+.46,ee.hw-.18,ee.hw-.14,ge+.88,ge+.915);for(const Ge of[ue-.46,ue+.44])oe(t.ironB,Ge,Ge+.02,ee.hw-.14,ee.hw,ge+.88,ge+.915)}{const ue=(ge,Ge,ve,Pe,Re,B)=>Lt(ge,v,27.85-Pe,27.85+Pe,-.52+Ge,-.52+ve,Re,B);for(const ge of[-1,1]){const Ge=ge*.575;ue(t.painted,Math.min(.99*ge,1.54*ge),Math.max(.99*ge,1.54*ge),.14,0,2.56);for(let ve=-3;ve<=3;ve++){const Pe=Ge+ve*.135;ue(t.ironB,Pe-.013,Pe+.013,.017,.04,2.3)}for(const ve of[.04,2.26])ue(t.ironB,Ge-.415,Ge+.415,.021,ve,ve+.04);if(ge<0)for(let ve=0;ve<6;ve++){const Pe=Ge-.405+ve*.135;Lt(t.timber,v,27.85+.028,27.85+.075,-.52+Pe,-.52+Pe+.133,0,2.3)}}ue(t.painted,-.16,.16,.14,0,2.3),ue(t.painted,-.99,.99,.14,2.3,2.56),_t(27.85,-.52,1.27,.575,2.56,.16),Lt(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Lt(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const y0=_n.find(F=>F.id==="6265201UF1366N_part2");if(y0){const[F,oe]=[...y0.ring].sort((ot,Ee)=>ut(v,...ot)[0]-ut(v,...Ee)[0]).slice(0,2).sort((ot,Ee)=>ut(v,...ot)[1]-ut(v,...Ee)[1]),ue=oe[0]-F[0],ge=oe[1]-F[1],Ge=Math.hypot(ue,ge),ve=Ge/2,Pe=b0([(F[0]+oe[0])/2,(F[1]+oe[1])/2],[ge,-ue]),Re=(ot,Ee,_e,Xe,bt,At,te)=>Lt(ot,Pe,Ee,_e,Xe,bt,At,te),B=2.17,se=1.08,xe=4.22,He=5.7,nt=6.06,qe=2.2;P.push(Ds(Pe,0,ve,0,xe,se,B,.32)),Re(t.stucco,.32,qe,-ve,ve,B+se,nt),t.soffit.horizontal(f0(Pe,.32,qe,-se,se),B+se,!1),Re(t.painted,0,.32,-ve,ve,He,nt),Re(t.painted,-.035,.32,-.083,.083,xe,He),Re(t.painted,-.055,0,-ve,ve,He,He+.07),Re(t.painted,-.052,0,-ve,ve,xe-.1,xe),Re(t.ironB,-.065,0,-.054,.054,3.55,3.92),Re(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),Re(t.pane,-.342,-.158,-.092,.092,3.51,3.83),Re(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),Re(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ot of[-.092,.092])Re(t.ironB,-.353,-.329,ot-.012,ot+.012,3.51,3.83);for(const ot of[-1,1]){const Ee=(_e,Xe,bt,At,te,Se,ze)=>Re(_e,Xe,bt,ot>0?At:-te,ot>0?te:-At,Se,ze);Ee(t.stucco,.32,qe,se,ve,0,B+se),Ee(t.painted,0,.32,ve-.16,ve,xe,He),Ee(t.timberDark,.12,.32,.083,ve-.16,xe,He);for(let _e=0;_e<3;_e++){const Xe=(ve-.3)/3,bt=.12+_e*Xe;if(_e===2){Ee(t.timberDark,.065,.12,bt,bt+Xe-.035,xe+.06,He-.065);for(let At=0;At<18;At++){const te=xe+.092+.074*At;Ee(t.timber,.043,.065,bt+.023,bt+Xe-.058,te,te+.042)}}else Ee(t.glass,.1,.12,bt,bt+Xe-.035,xe+.06,He-.065);_e<2&&Ee(t.timberDark,.085,.1,bt,bt+Xe-.035,xe+.67,xe+.703)}}for(const ot of[-1,1]){const Ee=ot<0?-ve+.16:.083,_e=ot<0?-.083:ve-.16;Re(t.painted,-.075,.12,Ee,_e,xe,xe+.045),t.painted.horizontal(f0(Pe,-.075,0,Ee,_e),xe,!1)}for(let ot=0;ot<16;ot++){const[Ee,_e]=J(Pe,-.589,(ot-7.5)*Ge/16),Xe=new Ss(.074,.012,5,9,Math.PI);Xe.rotateY(Math.atan2(-Pe.cz,Pe.cx)).translate(Ee,nt-.081,_e),ea.push(Xe)}va(t,{p:oe,d:[-Pe.cx,-Pe.cz],n:[-Pe.ax,-Pe.az],len:Ge,H:nt},1.7)}Lt(t.painted,v,Ke.a1-.032,Ke.a1+.232,-1.7,Ke.hw,Jt,Jt+.055),k(Ke.a0,Ke.a1+.3,-1.7,Ke.hw),Lt(t.painted,v,Ke.a1,Ke.a1+.2,-1.7,Ke.hw,Oe,Jt),h.push({p:J(v,ee.a0+.2,ee.hw),q:J(v,ee.a1-.2,ee.hw),n:[-v.cx,-v.cz],top:3.4}),h.push({p:J(v,ee.a1-.2,-ee.hw),q:J(v,ee.a0+.2,-ee.hw),n:[v.cx,v.cz],top:3.4});const g0=[],M0=[],q0=new Ot,A0=new Ot,j0=(F,oe,ue,ge)=>{const[Ge,ve]=J(v,F,oe),Pe=new W(-Math.sign(oe)*v.cx,0,-Math.sign(oe)*v.cz),Re=new fs().setFromUnitVectors(new W(0,1,0),Pe),B=Fo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);g0.push(B.applyQuaternion(Re).translate(Ge,Oe+ue,ve)),g0.push(new Aa(ge,14,10).translate(Ge+.045*Pe.x,Oe+ue,ve+.045*Pe.z))};for(const{side:F,along:oe,width:ue,height:ge,bays:Ge}of da){const ve=(qe,ot,Ee,_e,Xe,bt,At)=>Lt(qe,v,ot,Ee,F*Ze-Math.max(F*_e,F*Xe),F*Ze-Math.min(F*_e,F*Xe),Oe+bt,Oe+At),Pe=oe-ue/2,Re=oe+ue/2,B=6.55,se=Os/2,xe=Ge[0]-se,He=Ge[1]+se;for(const[qe,ot]of[[0,xe],[Ge[0]+se,Pe-.1],[Re+.1,Ge[1]-se],[He,B-.44],[B+.44,M]])if(F<0&&qe===0){const Ee=b[1],_e=ot-.16,Xe=-ha-.06;ve(t.painted,qe,Ee,Xe,0,-Oe,2.65),ve(t.painted,Ee,_e,Xe,-.18,-Oe,2.65),ve(t.painted,_e,ot,Xe,0,-Oe,2.65),ve(t.painted,Ee,_e,-.18,0,-Oe,-.008),ve(t.terra,Ee,_e,-.18,0,-.008,0)}else ve(t.painted,qe,ot,-ha-.06,0,-Oe,2.65);ve(q0,xe,He,-.025,.016,-.04,Ro),ve(t.painted,Pe-.1,Re+.1,-.3,0,ge+.08,2.65),t.painted.horizontal(f0(v,Pe-.1,Re+.1,F*Ze,F*(Ze+.27)),Oe+ge+.08,!1),ve(t.terra,Pe-.1,Re+.1,-.26,-.025,0,Ro);for(const qe of Ge){const ot=qe-se,Ee=qe+se,_e=ha,Xe=Ro;ve(t.terra,ot,Ee,-_e-.04,-.025,0,Xe);const bt=new ts;bt.moveTo(-se,2.1),bt.quadraticCurveTo(0,2.32,se,2.1),bt.lineTo(se,2.65),bt.lineTo(-se,2.65),bt.closePath();const At=new cs(bt,{depth:_e+.05,bevelEnabled:!1,curveSegments:18}),[te,Se]=J(v,qe,F*Ze+Math.min(F,0)*(_e+.05));At.applyMatrix4(new U0().makeBasis(new W(v.ax,0,v.az),new W(0,1,0),new W(v.cx,0,v.cz)).setPosition(te,Oe,Se));const ze=new Kt(At,e.painted);ze.castShadow=ze.receiveShadow=!0,s.add(ze);const ye=F>0&&qe===Ge[1],Ae=ye?t.timberDark:t.timber,Fe=(Me,De,$e,dt,it,lt,ct)=>ve(Me,qe+De,qe+$e,dt-_e,it-_e,Xe+lt,Xe+ct);Fe(t.timberDark,-se,se,-.07,-.015,0,2.14),Fe(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const Ve=Ae.seed;for(const Me of[-1,1])Fe(t.timberDark,Me*.438-.023,Me*.438+.023,-.016,.036,0,2.045),Ae.seed=2,Fe(Ae,Me*.373-.036,Me*.373+.036,.007,.026,.02,1.98),Ae.seed=Ve;const Be=.337;Ae.seed=3;for(const Me of[.02,.82,1.9])Fe(Ae,-Be,Be,.007,.026,Me,Me+.08);for(let Me=0;Me<6;Me++){const De=-.33+Me*.11;Ae.seed=(ye?-1:1)*(4+Me);for(const[$e,dt]of[[.1,.82],[.9,1.9]])Fe(Ae,De,De+.106,.008,.017,$e,dt)}Ae.seed=Ve;const We=F<0&&qe===Ge[1],ke=ye?1.52:1.36,rt=ye?Q0:M0,et=(Me,De,$e,dt,it,lt)=>{const ct=F*(Ze+_e-it),zt=F*(Ze+_e-dt);Me.horizontal(f0(v,qe+De,qe+$e,Math.min(ct,zt),Math.max(ct,zt)),Oe+Xe+lt,!1)};et(t.timberDark,-.415,.415,-.015,.008,.015),Ae.seed=3,et(Ae,-.409,.409,.008,.026,.02);for(const Me of[.82,1.9]){et(Ae,-Be,Be,.017,.026,Me),et(Ae,-Be,-.33,.008,.017,Me),et(Ae,.326,Be,.008,.017,Me);for(let De=1;De<6;De++){const $e=-.33+De*.11;et(Ae,$e-.004,$e,.008,.017,Me)}}if(Ae.seed=Ve,ye)Fe(t.ironB,-.096,.096,.016,.019,ke-.1,ke+.1),Fe(t.glass,-.089,.089,.019,.021,ke-.093,ke+.093),et(t.glass,-.089,.089,.019,.021,ke-.093),et(t.ironB,-.096,.096,.017,.019,ke-.1),et(t.ironB,-.004,0,.016,.017,ke-.1);else if(We){const Me=($e,dt)=>[[-$e,-$e],[$e,-$e],[$e,$e],[-$e,$e]].map(([it,lt])=>{const[ct,zt]=J(v,qe+it,-Ze-_e+dt);return[ct,Oe+Xe+ke+lt,zt]});let De=Me(.095,.008);for(const[$e,dt]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const it=Me($e,dt);for(let lt=0;lt<4;lt++){const ct=(lt+1)%4;Ae.quad(De[lt],De[ct],it[ct],it[lt])}De=it}Fe(t.glass,-.057,.057,.008,.02,ke-.057,ke+.057),et(t.glass,-.057,.057,.017,.02,ke-.057)}else Fe(t.glass,-.117,.117,.017,.02,1.23,1.49),et(t.glass,-.117,.117,.017,.02,1.23);const gt=ye?.008:.011,pt=ye?.276:.36,st=Me=>{const De=Me.getAttribute("uv");for(let $e=0;$e<De.count;$e++)De.setX($e,-512);rt.push(Me)};if(We){const[Me,De]=J(v,qe,-Ze-_e),$e=new U0().makeBasis(new W(v.ax,0,v.az),new W(0,1,0),new W(v.cx,0,v.cz)).setPosition(Me,Oe+Xe+ke,De),dt=.045,it=dt-.0068,lt=dt+.0068,ct=[];for(let Pt=0;Pt<4;Pt++)for(const[Vt,ht]of[[-lt,-lt],[-lt,-.1343],[-it,-.1343],[-it,-lt],[it,-lt],[it,-.1343],[lt,-.1343]])ct.push(new H0(Vt,ht).rotateAround(new H0,Pt*Math.PI/2));const zt=new ts(ct);zt.holes.push(new sr().moveTo(-it,-it).lineTo(-it,it).lineTo(it,it).lineTo(it,-it).closePath()),st(new cs(zt,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4($e));for(const Pt of[-dt,dt])for(const Vt of[-.127,.127])for(const[ht,l0]of[[Pt,Vt],[Vt,Pt]])st(new Go(.012,.012,.02).translate(ht,l0,.026).applyMatrix4($e))}else for(const Me of ye?[-.044,.044]:[-.11,0,.11]){const[De,$e]=J(v,qe+Me,F*(Ze+_e-(ye?.03:.034)));st(new ko(gt,gt,pt,10).translate(De,Oe+Xe+ke,$e));for(const zt of ye?[ke-.126,ke+.126]:[1.19,1.53]){const[Pt,Vt]=J(v,qe+Me,F*(Ze+_e-.023));Q0.push(new Aa(.017,10,6).translate(Pt,Oe+Xe+zt,Vt))}const[dt,it]=J(v,qe,F*(Ze+_e-(ye?.044:.051))),lt=new fs().setFromUnitVectors(new W(0,1,0),new W(v.ax,0,v.az)),ct=ye?.008:.01;st(new ko(ct,ct,pt,10).applyQuaternion(lt).translate(dt,Oe+Xe+ke+Me,it))}if(ye){const Me=new ts;Me.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const De=new Kt(new cs(Me,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),ja(null,new tt(.012,.019,.038),"elenaBlankTile")),[$e,dt]=J(v,qe,Ze-.009);De.name="elena-blank-tile",De.position.set($e,Oe+2.325,dt),De.rotation.y=Math.atan2(-v.az,v.ax),De.receiveShadow=!0,s.add(De);const it=(ht,l0)=>{const u0=(p0,Dt)=>{const[Bt,T0]=J(v,qe+p0,Ze+_e-l0);return[Bt,Oe+Xe+Dt,T0]},_0=1.976+(ht-.406);return[u0(-ht,0),u0(-ht,_0),u0(ht,_0),u0(ht,0)]};let lt=it(.406,.007);for(const[ht,l0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const u0=it(ht,l0);for(let _0=0;_0<3;_0++)Ae.quad(lt[_0],u0[_0],u0[_0+1],lt[_0+1],ht,0);lt=u0}Fe(t.ironB,-se,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(f0(v,ot,qe-.431,Ze+_e-.078,Ze+_e-.034),Oe+Xe+1.49,!1);const[ct,zt]=J(v,qe-.32,Ze+_e-.024),Pt=new fs().setFromUnitVectors(new W(0,1,0),new W(-v.cx,0,-v.cz)),Vt=ht=>Fo(ht,0,0,0,14).applyQuaternion(Pt).translate(ct,Oe+Xe+.86,zt);Q0.push(Vt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),g0.push(Vt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else j0(qe-.32,F*(Ze+_e-.025),Xe+.86,.03);const at=(Me,De,$e)=>{const dt=F*(Ze+De),it=$e/2,lt=f0(v,Me-it,Me+it,dt-it,dt+it);if(ye)for(let ct=0;ct<4;ct++){const[zt,Pt]=lt[ct],[Vt,ht]=lt[(ct+1)%4],l0=Oe+Xe+.004,u0=l0+.002;t.terra.quad([zt,l0,Pt],[zt,u0,Pt],[Vt,u0,ht],[Vt,l0,ht])}A0.horizontal(lt,Oe+Xe+.006,!0,(ct,zt)=>{const[Pt,Vt]=ut(v,ct,zt);return[.5-F*(Pt-Me)/$e,.5+F*(Vt-dt)/$e]})};if(ye){ve(t.terra,qe-.36,qe+.36,-.76,-.16,Xe,Xe+.004);for(let Me=0;Me<12;Me++)at(qe+(Me-5.5)*.06,.19,.057);for(const Me of[-1,1])for(let De=1;De<=9;De++)at(qe+Me*.33,.19+De*.06,.057);ve(t.coir,qe-.3,qe+.3,-.76,-.22,Xe+.004,Xe+.019)}else{ve(t.painted,qe-.37,qe+.37,-.82,-.14,Xe,Xe+.004);for(let Me=0;Me<10;Me++)at(qe+(Me-4.5)*.073,.18,.07);for(const Me of[-1,1])for(let De=1;De<=8;De++)at(qe+Me*.3285,.18+De*.073,.07);ve(t.coir,qe-.29,qe+.29,-.81,-.22,Xe+.004,Xe+.019)}ve(t.painted,ot,ot+.022,-.46,-.38,1.16,1.25)}ve(t.timberDark,Pe-.1,Re+.1,-.25,-.19,Ro,ge+.08);for(const qe of[Pe-.1,Re])ve(t.timberDark,qe,qe+.1,-.19,-.135,Ro,ge),ve(t.timber,qe+.016,qe+.084,-.135,-.128,Ro,ge);ve(t.timberDark,Pe-.1,Re+.1,-.19,-.135,ge,ge+.08),ve(t.timber,Pe-.084,Re+.084,-.135,-.128,ge,ge+.064);for(const qe of[Pe,oe]){const ot=qe+ue/2;ve(t.timberDark,qe+.004,ot-.004,-.19,-.16,Ro+.004,ge);for(const[Ee,_e]of[[.12,.79],[.9,ge-.1]]){const Xe=(At,te)=>{const Se=qe+.06+At,ze=ot-.06-At,ye=Ee+At,Ae=_e-At,Fe=(Be,We)=>{const[ke,rt]=J(v,Be,F*(Ze+te));return[ke,Oe+We,rt]},Ve=[Fe(Se,ye),Fe(ze,ye),Fe(ze,Ae),Fe(Se,Ae)];return F===1?Ve.reverse():Ve};let bt=Xe(0,.16);for(const[At,te]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Se=Xe(At,te);for(let ze=0;ze<4;++ze){const ye=(ze+1)%4;(At===.028||At===.037?t.timber:t.timberDark).quad(bt[ze],bt[ye],Se[ye],Se[ze])}bt=Se}t.timber.quad(bt[0],bt[1],bt[2],bt[3],qe,Ee)}}for(const qe of[-.042,.042])for(const ot of[.24,.85,1.81]){const[Ee,_e]=J(v,oe+qe,F*(Ze+.154));g0.push(Fo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Ee,Oe+ot-.03,_e,10))}j0(oe+F*(ue/2-.042),F*(Ze+.16),.85,.021),ve(t.painted,B-.44,B+.44,-.3,0,0,.97),ve(t.painted,B-.44,B+.44,-.3,0,2.08,2.65),t.painted.horizontal(f0(v,B-.44,B+.44,F*Ze,F*(Ze+.17)),Oe+2.08,!1);const nt=F>0?.019:.065;if(ve(t.terra,B-.46,B+.46,-.25,nt,.96,1),t.terra.horizontal(f0(v,B-.46,B+.46,F*Ze,F*(Ze-nt)),Oe+.96,!1),ve(t.timberDark,B-.44,B+.44,-.25,-.17,1,2.08),F>0){const qe=(_e,Xe,bt,At,te,Se,ze)=>{ve(_e,Xe,bt,At,te,Se,ze),_e.horizontal(f0(v,Xe,bt,Ze-te,Ze-At),Oe+Se,!1)};for(const _e of[B-.438,B+.002]){const Xe=_e+.068,bt=_e+.368;for(const te of[_e,bt])qe(t.timberDark,te,te+.068,-.17,-.11,1,2.08);for(const[te,Se]of[[1,1.095],[1.51,1.58],[1.995,2.08]])qe(t.timberDark,Xe,bt,-.17,-.11,te,Se);const At=(te,Se,ze)=>{const[ye,Ae]=J(v,te,Ze+ze);return[ye,Oe+Se,Ae]};for(const te of[1.095,1.58])for(let Se=0;Se<12;Se++){const ze=te+.006+Se*.034,ye=[[ze,.118],[ze+.01,.118],[ze+.029,.154],[ze+.019,.154]];for(let Ae=0;Ae<4;Ae++){const[Fe,Ve]=ye[Ae],[Be,We]=ye[(Ae+1)%4];t.timberDark.quad(At(Xe,Fe,Ve),At(Xe,Be,We),At(bt,Be,We),At(bt,Fe,Ve),ze,Xe)}}}const ot=6.17,Ee=(_e,Xe,bt,At,te,Se,ze)=>qe(_e,ot+Xe,ot+bt,At,te,Se,ze);Ee(t.ironB,-.178,.178,0,.003,.13,.39);for(const _e of[-.178,.166])Ee(t.painted,_e,_e+.012,.003,.015,.13,.39);for(const _e of[.13,.378])Ee(t.painted,-.166,.166,.003,.015,_e,_e+.012);Ee(t.painted,-.162,.162,.003,.009,.146,.374),Ee(t.painted,-.111,.111,.009,.016,.151,.369);for(const _e of[.166,.326])Ee(t.painted,.153,.174,.009,.019,_e,_e+.032);Ee(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}_o(t,ve,B-.44,B,1,2.08,-.16,t.timberDark),_o(t,ve,B,B+.44,1,2.08,-.16,t.timberDark),ve(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const qe of[5.575,5.876])ve(t.painted,qe,qe+.029,0,.019,.17,.45);for(const qe of[.17,.422])ve(t.painted,5.604,5.876,0,.019,qe,qe+.028);for(let qe=0;qe<10;qe++){const ot=.198+.0224*qe;ve(t.painted,5.604,5.876,.004,.014,ot,ot+.019)}}const v0=new Kt(ks(M0),e.ironGreen);v0.name="elena-door-grilles",v0.castShadow=v0.receiveShadow=!0,s.add(v0);const fo=new Kt(ks(g0),e.brass);fo.name="elena-brass-knobs",s.add(fo);const W0=B0.signs[0],[ro,Eo]=J(v,Math.min(W0.along,y-W0.width/2-.05),Ze);l.push({x:ro,z:Eo,y:Oe+W0.up,nx:-v.cx,nz:-v.cz,text:W0.text.join(" "),w:W0.width});const O0=B0.hatch;Lt(t.painted,v,O0.along-O0.width/2,O0.along+O0.width/2,Ze-.025,Ze,O0.up-O0.height/2,O0.up+O0.height/2);const vt=new Ot;Bn(t,v,B0.lantern.along,as,vt);const[s0,w0]=J(v,B0.lantern.along,0),Z0=new Kt(Fo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],s0,as-.386,w0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const F=J(v,-.3,Ze+.3),oe=J(v,-.3,-Ze-.3),ue=oe[0]-F[0],ge=oe[1]-F[1],Ge=Math.hypot(ue,ge),ve=[ue/Ge,ge/Ge];va(t,{p:F,d:ve,n:[ve[1],-ve[0]],len:Ge,H:x})}{const F=no.gateway,oe=F.opening[1],ue=F.thickness/2,ge=new ts;ge.moveTo(-oe-.16,0),ge.lineTo(-oe,0);const Ge=F.archCrown+.033;ge.lineTo(-oe,Ge),ge.lineTo(oe,Ge),ge.lineTo(oe,0),ge.lineTo(oe+.16,0),ge.lineTo(oe+.16,F.top-.13),ge.quadraticCurveTo(0,F.top+.13,-oe-.16,F.top-.13);const ve=new cs(ge,{depth:F.thickness,bevelEnabled:!1,curveSegments:24});ve.rotateY(Math.atan2(Ht.ax,Ht.az));const[Pe,Re]=J(Ht,-ue,0);ve.translate(Pe,0,Re),D.add(ve),P.push(ve);const B=(te,Se,ze,ye)=>{const Ae=new ts,Fe=.145*(te/.98)**2,Ve=F.top-.005-Fe-ze;Ae.moveTo(-te,Ve),Ae.quadraticCurveTo(0,Ve+2*Fe,te,Ve),Ae.lineTo(te,Ve+ye),Ae.quadraticCurveTo(0,Ve+ye+2*Fe,-te,Ve+ye);const Be=new cs(Ae,{depth:2*Se,bevelEnabled:!1,curveSegments:24}),[We,ke]=J(Ht,-Se,0);return Be.rotateY(Math.atan2(Ht.ax,Ht.az)).translate(We,0,ke)},se=ks([B(.98,.21,0,.085),B(.94,.178,.059,.063)]);D.add(se),P.push(se),Lt(t.ironB,Ht,-.141,.01,-oe,oe,F.archCrown,Ge+.002),t.ironB.horizontal(f0(Ht,-.141,.01,-oe,oe),F.archCrown,!1);const xe=t.ironB.seed;for(const[te,Se,ze,ye]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ae=ye/2,Fe=Ae-ze;Lt(t.ironB,Ht,te-Ae,te+Ae,Se-Ae,Se+Ae,-.004,.002),t.ironB.seed=-3170,Lt(t.ironB,Ht,te-Fe,te+Fe,Se-Fe,Se+Fe,.002,.004),t.ironB.seed=xe;for(const Ve of[-1,1]){const Be=te+Ve*(Fe-.045);Lt(t.ironB,Ht,Be-.018,Be+.018,Se-.006,Se+.006,.004,.005)}}Lt(t.ironB,Ht,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const te of[-.39,-.164])Lt(t.ironB,Ht,-3.45,-3.19,te,te+.014,.002,.005);for(let te=0;te<9;te++){const Se=-3.45+.03*te;Lt(t.ironB,Ht,Se,Se+.02,-.376,-.164,.002,.005)}t.ironB.seed=xe;for(const te of F.points){const Se=ut(Ht,te[0],te[1])[1],ze=Math.sign(Se),ye=(st,at,Me,De,$e,dt,it)=>Lt(st,Ht,at,Me,Math.min(De*ze,$e*ze),Math.max(De*ze,$e*ze),dt,it);ye(t.painted,-ue,ue,oe+.16,Math.abs(Se),0,F.height),ye(t.painted,-ue-.025,ue+.025,oe+.14,Math.abs(Se),1.99,2.06);for(const st of[-ue-.025,ue])t.painted.horizontal(f0(Ht,st,st+.025,ze*(oe+.14),Se),1.99,!1);const Ae=J(Ht,-.915,ze*(oe-.022)),Fe=b0(Ae,[Ht.ax+ze*.039*Ht.cx,Ht.az+ze*.039*Ht.cz]),Ve=(st,at,Me,De,$e)=>{Lt(t.ironB,Fe,st,at,-Me,Me,De,$e),t.ironB.horizontal(f0(Fe,st,at,-Me,Me),De,!1)},Be=.72/6,We=1.085;Ve(0,.75,.014,.045,.076),Ve(0,.75,.014,2.094,2.125);for(const st of[.015,.735])Ve(st-.014,st+.014,.015,.073,2.097);for(const st of[We-.335,We+.335])Ve(.026,.724,.009,st-.006,st+.006);for(let st=1;st<=5;st++){const at=.015+Be*st;if(st===1||st===5){Ve(at-.007,at+.007,.0055,.074,We-.041),Ve(at-.007,at+.007,.0055,We+.041,2.096);const[Me,De]=J(Fe,at,0);Q0.push(new Ss(.041,.007,6,16).rotateY(-Math.atan2(Fe.az,Fe.ax)).translate(Me,We,De))}else Ve(at-.006,at+.006,.005,.074,2.096)}for(const st of[-1,1])for(const at of[-1,1]){const[Me,De]=J(Fe,.375+st*Be/2,0);Q0.push(new Go(.009,Math.hypot(Be,.21),.009).rotateZ(Math.atan2(-st*Be,at*.21)).rotateY(-Math.atan2(Fe.az,Fe.ax)).translate(Me,We+at*.105,De))}ye(t.ironB,-.14,-.101,oe-.026,oe+.002,0,F.archCrown+.003);for(const st of[.23,1.54])ye(t.ironB,-.22,-.112,oe-.037,oe+.04,st,st+.07),t.ironB.horizontal(f0(Ht,-.22,-.112,ze*(oe-.037),ze*(oe+.04)),st,!1);const ke=ze>0?1.36:1.15;ye(t.painted,.13,8.75,ke,ke+.18,0,ze>0?2.78:1.88),ye(t.painted,.13,8.75,ke-.025,ke+.205,1.87,1.94);for(const st of[ke-.025,ke+.18])t.painted.horizontal(f0(Ht,.13,8.75,ze*st,ze*(st+.025)),1.87,!1);if(ze>0){const st=(at,Me,De)=>{const dt=at+1.62,it=(Dt,Bt,T0,$0,F0,S0)=>Dt.horizontal(f0(Ht,Bt,T0,$0,F0),S0,!1);ye(t.timberDark,at,dt,ke-.03,ke,.62,Me);const lt=Math.round((Me-.65)/.049),ct=(Me-.65)/lt;for(let Dt=0;Dt<lt;Dt++){const Bt=.635+Dt*ct;ye(t.timber,at,dt,ke-.045,ke-.03,Bt,Bt+ct-.009),it(t.timber,at,dt,ke-.045,ke-.03,Bt)}if(De)for(const Dt of[at+.027,at+.81,dt-.027])ye(t.timberDark,Dt-.026,Dt+.026,ke-.052,ke-.045,.635,Me);const zt=at-.065,Pt=dt+.065;ye(t.painted,zt,Pt,ke-.22,ke,.51,.6),ye(t.terra,at-.08,dt+.08,ke-.24,ke,.6,.635),it(t.painted,zt,Pt,ke-.22,ke,.51),it(t.terra,zt,Pt,ke-.24,ke-.22,.6);for(const[Dt,Bt]of[[at-.08,zt],[Pt,dt+.08]])it(t.terra,Dt,Bt,ke-.24,ke,.6);const Vt=De?16:12,ht=De?.008:.011,l0=De?t.ironB:t.ironG,u0=Me+.05;for(let Dt=0;Dt<=Vt;Dt++){const Bt=at+1.62*Dt/Vt;ye(l0,Bt-ht,Bt+ht,ke-.212,ke-.19,.63,u0)}const _0=De?[.68,1.22,1.295,1.96,2.035,u0-.035]:[.7,1.46,2.04],p0=De?.014:.028;for(const Dt of _0){ye(l0,at,dt,ke-.22,ke-.185,Dt,Dt+p0),it(l0,at,dt,ke-.22,ke-.185,Dt);for(const Bt of[at,dt])ye(l0,Bt-.01,Bt+.01,ke-.185,ke,Dt,Dt+p0),it(l0,Bt-.01,Bt+.01,ke-.185,ke,Dt)}};st(2.55,2.02,!1),st(6.4,2.61,!0);for(const at of un)ye(t.painted,at-.4,at+.4,.79,ke,0,.31),ye(t.coir,at-.36,at+.36,.84,ke-.05,.31,.32)}const[rt,et]=J(Ht,.16,ze*1.01),[gt,pt]=J(Ht,.16,ze*2.38);h.push({p:[rt,et],q:[gt,pt],n:[-Ht.ax,-Ht.az],top:2.42,base:1.65})}{let te=function(gt,pt,st,at,Me,De,$e,dt=0,it=0,lt=0){const ct=(Vt,ht)=>[We(pt+ht,at===0?at:at+ht,Vt),We(st-ht,at===0?at:at+ht,Vt),We(st-ht,Me===1.87?Me:Me+lt-ht,Vt),We(pt+ht,Me===1.87?Me:Me-ht,Vt)],zt=ct(De,0),Pt=ct($e,dt);gt.quad(Pt[0],Pt[1],Pt[2],Pt[3],pt+it,at);for(let Vt=at===0?1:0;Vt<4;Vt++){if(Vt===2&&Me===1.87)continue;const ht=(Vt+1)%4;gt.quad(zt[Vt],zt[ht],Pt[ht],Pt[Vt])}};const Se=no.walls.find(gt=>gt.id==="elena-north-patio-east").doors[0],ze=4.4,ye=.625,Ae=Se.width/2,Fe=Se.height,Ve=ye+Ae+.1,Be=Ve+.035,We=(gt,pt,st)=>{const[at,Me]=J(Ht,ze+gt,st-1.15);return[at,pt,Me]};te(t.painted,-Ve,Ve,0,1.87,0,.004),te(t.painted,-ye+Ae,ye-Ae,0,1.87,.004,.022,.003);const ke=new fs().setFromUnitVectors(new W(0,1,0),new W(Ht.cx,0,Ht.cz));for(const gt of[-1,1]){const pt=gt*ye,st=pt-Ae,at=pt+Ae;te(t.ironB,st,at,0,Fe,.004,.006);const Me=gt<0,De=Me?.018:.031,$e=st+De+.007,dt=at-De-.007,it=Fe-De-.007;if(te(t.timberDark,st+.002,st+De,.004,Fe-.002,.006,.018,.003),te(t.timberDark,at-De,at-.002,.004,Fe-.002,.006,.018,.003),te(t.timberDark,st+De+.001,at-De-.001,Fe-De,Fe-.002,.006,.018,.003),Me){te(t.timberDark,$e,dt,.012,it,.006,.008);const ht=(dt-$e)/10;for(let l0=0;l0<10;l0++){const u0=$e+l0*ht;te(t.timber,u0+.001,u0+ht-.001,.014,it-.002,.008,.012,.0025,.317*l0)}}else{const ht=$e+.081,l0=dt-.081,u0=(l0-ht)/7;for(const Bt of[$e,l0+.001])te(t.timberDark,Bt,Bt+.08,.012,it,.006,.015,.005);for(const[Bt,T0]of[[.012,.098],[.669,.782]])te(t.timberDark,ht,l0,Bt,T0,.006,.016,.005);const _0=Bt=>Fe-.166+.047*(1-(2*Bt/7-1)**2),p0=Bt=>{const T0=ht+Bt*u0,$0=_0(Bt);return[We(T0,$0,.006),We(T0,$0+.008,.016),We(T0,it,.016),We(T0,it,.006)]};let Dt=p0(0);t.timberDark.quad(Dt[0],Dt[1],Dt[2],Dt[3]);for(let Bt=0;Bt<7;Bt++){const T0=ht+Bt*u0,$0=T0+u0,F0=p0(Bt+1);for(let S0=0;S0<3;S0++)t.timberDark.quad(Dt[S0],F0[S0],F0[S0+1],Dt[S0+1],T0,Dt[S0][1]);Dt=F0,te(t.timberDark,T0+.001,$0-.001,.1,.667,.006,.01,.002,.23*Bt),te(t.timberDark,T0+.001,$0-.001,.784,_0(Bt)-.002,.006,.01,.002,.23*Bt,_0(Bt+1)-_0(Bt))}t.timberDark.quad(Dt[3],Dt[2],Dt[1],Dt[0])}const lt=gt<0?st-.1:at;if(te(t.painted,lt,lt+.1,0,1.87,.004,.019,.003),Me)te(t.ironB,lt+.011,lt+.089,1.35,1.46,.019,.021),te(t.painted,lt+.018,lt+.082,1.357,1.453,.021,.024);else{const ht=Ve+.15;te(t.ironB,ht-.074,ht+.074,1.536,1.684,-.001,.01,.002),te(t.ironB,ht-.106,ht+.106,1.304,1.416,-.001,.008,.002),te(t.painted,ht-.094,ht+.094,1.316,1.404,.008,.011,.001)}const[ct,zt,Pt]=We(pt+gt*(Ae-.065),.83,.0175),Vt=new ko(.026,.016,.013,12);Q0.push(Vt.applyQuaternion(ke).translate(ct,zt,Pt))}const rt=gt=>{const pt=2.025-.035*Math.cos(2*Math.PI*gt/Be);return[We(gt,1.94,.022),We(gt,pt,.022),We(gt,pt,-.194),We(gt,1.94,-.194)]};let et=rt(-Be);t.painted.quad(et[0],et[1],et[2],et[3]);for(let gt=1;gt<=40;gt++){const pt=rt(Be*(gt/20-1));for(let st=0;st<3;st++)t.painted.quad(et[st],pt[st],pt[st+1],et[st+1]);et=pt}t.painted.quad(et[3],et[2],et[1],et[0])}const He=_a.walls.find(te=>te.id==="elena-north-corner-patio-wall");for(let te=0;te<2;te++){const Se=He.points[te],ze=He.points[te+1],ye=Math.hypot(ze[0]-Se[0],ze[1]-Se[1]),Ae=[(ze[0]-Se[0])/ye,(ze[1]-Se[1])/ye],Fe=[Ae[1],-Ae[0]],Ve={p:Se,d:Ae,n:Fe,H:He.height},Be=Ho(Ve);Be(t.stucco,te===1?.012:-.12,ye,-He.thickness,0,0,He.height),Be(t.painted,-.14,ye+.14,-He.thickness-.03,.04,He.height,He.height+.065);const We=(ke,rt=0)=>[Se[0]+ke*Ae[0]+rt*Fe[0],Se[1]+ke*Ae[1]+rt*Fe[1]];if(te)pl(t,Ve,s,e,a,sn.lamp.out+He.thickness/2);else{const{centre:ke,y:rt,tileW:et,words:gt,gap:pt}=sn.sign,[st,at]=We(ke-.04);l.push({x:st,z:at,y:rt,nx:Fe[0],nz:Fe[1],text:gt.join(" "),w:gt.join("").length*et+2*pt});const Me=He.doors[0],De=Math.hypot(Me.at[0]-Se[0],Me.at[1]-Se[1]);for(let $e=0;$e<10;$e++){const dt=De+Me.width*($e/10-.5);Be(t.timberDark,dt,dt+Me.width/10-.003,0,.046,0,Me.height)}Be(t.ironB,De-.07,De-.035,.04,.1,1.07,1.14)}for(const ke of sn.climbers.filter(rt=>rt.segment===te))h.push({p:We(ke.from),q:We(ke.to),n:Fe,top:ke.base+ke.height-.17,base:ke.base,stemAt:te===0?.36:void 0})}const nt=I0.doorWidth/2;Lt(t.painted,i,-2.5/2,I0.wallWidth/2,-.09,.09,0,I0.wallHeight+I0.rise);const qe=t.painted.seed,ot=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const te of I0.steps){const Se=te.radius??0,ze=te.width/2,ye=(Be,We,ke,rt,et,gt,pt)=>{const st=ze-Se,at=te.front+Se;if(!Se||rt>=at||We>=-st&&ke<=st){Lt(Be,i,We,ke,rt,et,gt,pt);return}const Me=[J(i,We,et),J(i,ke,et)],De=new Map;for(const $e of[1,-1]){let dt=$e>0?ke:We;if($e*dt<=st){Me.push(J(i,dt,rt));continue}$e>0&&Be===t.painted&&gt>0&&(Me.push(J(i,ke,at)),dt-=.004);for(let it=0;it<=16;it++){const lt=($e>0?it:16-it)*Math.PI/32,ct=$e*st+(dt-$e*st)*Math.cos(lt),zt=Math.cos(lt)/(dt-$e*st),Pt=Math.sin(lt)/(rt-at),Vt=Math.hypot(zt,Pt);De.set(Me.length,[(i.ax*zt+i.cx*Pt)/Vt,0,(i.az*zt+i.cz*Pt)/Vt]),Me.push(J(i,ct,at+(rt-at)*Math.sin(lt)))}}Be.horizontal(Me,pt),Me.forEach(([$e,dt],it)=>{const lt=(it+1)%Me.length,[ct,zt]=Me[lt],Pt=De.get(it),Vt=De.get(lt);if(!Pt||!Vt||Pt[0]*Vt[0]+Pt[2]*Vt[2]>.999999){Be.quad([$e,gt,dt],[ct,gt,zt],[ct,pt,zt],[$e,pt,dt]);return}const ht=Math.hypot(ct-$e,zt-dt),l0=Be.vertex([$e,gt,dt],Pt,0,0),u0=Be.vertex([ct,gt,zt],Vt,ht,0),_0=Be.vertex([ct,pt,zt],Vt,ht,pt-gt),p0=Be.vertex([$e,pt,dt],Pt,0,pt-gt);Be.tri(l0,u0,_0),Be.tri(l0,_0,p0)})};ye(t.painted,-te.width/2,te.width/2,te.front,te.back,0,te.top-.02),ye(t.painted,-te.width/2+.001,te.width/2-.001,te.front+.002,te.back-.001,te.top-.02,te.top-.003);const Ae=Math.round(te.width/I0.tile),Fe=te.width/Ae,Ve=(te.back-te.front)/2;for(let Be=0;Be<2;Be++){const We=te.front+Be*Ve;for(let ke=0;ke<Ae;ke++){const rt=ke*Fe-te.width/2;ye(t.terra,rt,rt+Fe-.004,We,We+Ve-.004,te.top-.02,te.top)}}}t.painted.seed=qe,t.terra.seed=ot;{const{height:te,ring:Se}=I0.bed,[ze,ye]=I0.steps,[Ae,Fe]=ut(i,Se[0][0],Se[0][1]),{width:Ve,end:Be,far:We,near:ke,bend:rt,shoulder:et,start:gt}=Cr(i),pt=ye.width/2,st=rt+Ve/2,at=-.18/2,Me=Ve/2-.003,De=(ct,zt)=>J(i,ct,zt),$e=[De(pt,at),De(pt,ye.back),De(pt,ze.back),De(rt+Me,ze.back),De(rt+Me,ke+Me),De(gt,ke+Me),De(et,We+Me),De(Be,We+Me),De(Be,at)],dt=(ct,zt,Pt)=>t.painted.quad([zt[0],Pt,zt[1]],[ct[0],Pt,ct[1]],[ct[0],te,ct[1]],[zt[0],te,zt[1]]);dt($e[1],$e[2],ye.top-.02);for(let ct=2;ct<$e.length-1;ct++)dt($e[ct],$e[ct+1],ct===2?ze.top-.02:-.012);const it=te-.06,lt=[De(st+.035,ke+Ve/2+.035),De(st+.035,ze.back+.035),De(Ae+.014,ze.back+.035),De(Ae+.014,at-.11),De(Be-.06,at-.11),De(Be-.06,Fe+.105)];t.painted.horizontal($e,te,!0,void 0,[lt]);for(let ct=0;ct<lt.length;ct++)dt(lt[ct],lt[(ct+1)%lt.length],it);t.coir.horizontal(lt,it)}{const{ring:te,height:Se}=I0.eastPlanter,[,,[ze],[,ye],[Ae]]=te.map(([p0,Dt])=>ut(i,p0,Dt)),[Fe,Ve,Be]=I0.steps,We=-Ve.width/2,ke=-.18/2,rt=(p0,Dt)=>J(i,p0,Dt),et=Ae+.12,gt=[rt(We,ke),rt(We,Be.front),rt(We,Ve.back-.004),rt(We,Fe.back),rt(-Fe.width/2,Fe.back),rt(ze,Fe.back),rt(ze,ye+.03),rt(ze-.009,ye+.009),rt(ze-.03,ye),rt(et,ye),rt(et,-1.119),rt(Ae-.018,-1.119),rt(Ae-.018,ke),rt(-2.5/2,ke)],pt=(p0,Dt,Bt)=>{for(let T0=0;T0<Bt;T0++){const[$0,F0]=p0[T0],[S0,To]=p0[(T0+1)%p0.length],io=Dt[T0]??-.012;io>=Se||t.painted.quad([$0,io,F0],[S0,io,To],[S0,Se,To],[$0,Se,F0])}};pt(gt,[Be.top,Ve.top-.02,Ve.top,Fe.top-.02],4),pt(gt.slice(10),[],gt.length-11);const st=gt.slice(),at=.022,Me=t.painted,De=(p0,Dt)=>{const[Bt,T0]=gt[p0],$0=Math.max(0,Math.min(2,p0-6))*Math.PI/4,F0=i.ax*Math.cos($0)-i.cx*Math.sin($0),S0=i.az*Math.cos($0)-i.cz*Math.sin($0),To=[];for(let io=-1;io<=5;io++){const Gs=Math.max(io,0)*Math.PI/10,es=Math.cos(Gs),Fa=Math.sin(Gs),vs=at*(1-es),ua=io<0?-.012:Se-at*(1-Fa),Na=[Bt-F0*vs,T0-S0*vs];io===5&&(st[p0]=Na),To.push(Me.vertex([Na[0],ua,Na[1]],Dt?[Dt[0],0,Dt[1]]:[F0*es,Fa,S0*es],p0,ua))}return To};let $e=De(5);for(let p0=6;p0<=9;p0++){const Dt=De(p0);for(let Bt=1;Bt<$e.length;Bt++)Me.tri($e[Bt-1],Dt[Bt-1],Dt[Bt]),Me.tri($e[Bt-1],Dt[Bt],$e[Bt]);$e=Dt}const dt=(p0,Dt,Bt)=>{const T0=([S0,To],io)=>Me.vertex([S0,io,To],[Bt[0],0,Bt[1]],p0,io),$0=[T0(gt[Dt],-.012),...De(p0,Bt)],F0=T0(gt[Dt],Se);Dt>p0&&$0.reverse();for(let S0=1;S0<$0.length;S0++)Me.tri(F0,$0[S0-1],$0[S0])};dt(5,4,[-i.cx,-i.cz]),dt(9,10,[i.ax,i.az]);const it=-Fe.width/2+5e-4,lt=Fe.top-5e-4,ct=Fe.back-.004,zt=rt(it,ye),Pt=gt[8],Vt=rt(it,ct),ht=rt(ze,ct),l0=(p0,[Dt,Bt],[T0,$0],F0,S0)=>p0.quad([Dt,F0,Bt],[T0,F0,$0],[T0,S0,$0],[Dt,S0,Bt]);t.painted.seed=t.terra.seed=-1,l0(t.painted,zt,Pt,-.012,Fe.top-.02),l0(t.terra,zt,Pt,Fe.top-.02,lt),t.terra.horizontal([zt,Pt,gt[7],gt[6],ht,Vt],lt),l0(t.terra,ht,rt(-Fe.width/2,ct),lt-.003,lt),t.painted.horizontal([rt(it+.001,ct),ht,gt[5],rt(it+.001,Fe.back)],lt-.003),t.painted.seed=qe,t.terra.seed=ot;const u0=[rt(Ae+.1,ye+.12),rt(ze,ye+.12),rt(ze,ke-.09),rt(Ae+.1,ke-.09)];t.painted.horizontal(st,Se,!0,void 0,[u0]);const _0=Se-.065;pt(u0,u0.map(()=>_0),u0.length),t.coir.horizontal(u0,_0)}{const te=I0.rise,Se=te+I0.doorHeight,ze=nt-.054,ye=ze-.077,Ae=t.timberDark,Fe=Ae.seed,Ve=(Me,De,$e)=>{const[dt,it]=J(i,Me,De);return[dt,$e,it]},Be=[[te+.009,te+.124],[te+.67,te+.819],[Se-.168,Se-.079]];Lt(Ae,i,-nt,nt,-.098,-.086,te,Se);for(const[Me,De]of[[Be[0][1],Be[1][0]],[Be[1][1],Be[2][0]]]){const $e=De-Me,dt=Oe+Ro+.1;Ae.seed=-$e;for(let it=0;it<4;it++){const lt=ye*(it*.5-1),ct=lt+ye*.5,zt=(Vt,ht)=>[it%2?.106-Vt:Vt,dt+(it<2?ht:$e-ht)],Pt=(Vt,ht,l0,u0,_0,p0)=>Ae.quadUV(Ve(Vt,ht,Me),Ve(Vt,ht,De),Ve(u0,_0,De),Ve(u0,_0,Me),zt(l0,0),zt(l0,$e),zt(p0,$e),zt(p0,0));Pt(lt,-.098,0,lt+.005,-.108,.003),Pt(lt+.005,-.108,.003,ct-.005,-.108,.103),Pt(ct-.005,-.108,.103,ct,-.098,.106)}}Ae.seed=Fe;for(const Me of[-1,1]){const De=($e,dt,it,lt)=>Lt(Ae,i,Me>0?$e:-dt,Me>0?dt:-$e,it,-.097,te,lt);De(ye,ze,-.13,Se-.079),De(ze+.009,nt,-.125,Se-.046),De(ze+.017,ze+.032,-.142,Se-.061)}Lt(Ae,i,-nt,nt,-.125,-.097,Se-.046,Se),Lt(Ae,i,-ze-.032,ze+.032,-.142,-.097,Se-.061,Se-.046),Ae.horizontal(f0(i,-ze-.032,ze+.032,-.142,-.098),Se-.061,!1);for(const[Me,De]of Be){const $e=(dt,it,lt,ct)=>Ae.quadUV(Ve(-ye,it,dt),Ve(-ye,ct,lt),Ve(ye,ct,lt),Ve(ye,it,dt),[dt,0],[lt,0],[lt,2*ye],[dt,2*ye]);$e(Me,-.098,Me,-.124),$e(Me,-.124,Me+.007,-.13),$e(Me+.007,-.13,De-.007,-.13),$e(De-.007,-.13,De,-.124),$e(De,-.124,De,-.098)}const We=-ze+.041,ke=te+.81;Lt(t.ironB,i,We-.017,We+.017,-.141,-.128,ke-.126,ke+.058),Lt(t.ironB,i,We-.009,We+.009,-.18,-.139,ke-.009,ke+.009),Lt(t.ironB,i,We-.012,We+.079,-.184,-.17,ke-.009,ke+.009);const[rt,et]=J(i,We+.049,-.129),gt=new W(-i.cx,0,-i.cz),pt=new fs().setFromUnitVectors(new W(0,1,0),gt),st=Fo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(st.applyQuaternion(pt).translate(rt,ke-.091,et));for(const Me of[-nt-I0.frame.width,nt])Lt(t.painted,i,Me,Me+I0.frame.width,-.15,.1,0,2.36);Lt(t.painted,i,-nt,nt,-.15,.1,Se,2.36),t.painted.horizontal(f0(i,-nt,nt,-.15,-.125),Se,!1);const at=(Me,De,$e,dt,it)=>{const lt=zt=>{const Pt=Me*(zt/8-1),Vt=.0275*(1+Math.cos(Math.PI*Pt/Me)),ht=(l0,u0)=>{const[_0,p0]=J(i,Pt,l0);return[_0,u0+Vt,p0]};return[ht(De-.06,dt),ht(-De,dt),ht(-De,$e),ht(De-.06,$e)]};let ct=lt(0);t.painted.quad(ct[0],ct[1],ct[2],ct[3]);for(let zt=1;zt<=16;zt++){const Pt=lt(zt);for(let Vt=it?0:1;Vt<4;Vt++){const ht=(Vt+1)%4;t.painted.quad(ct[Vt],Pt[Vt],Pt[ht],ct[ht])}ct=Pt}t.painted.quad(ct[3],ct[2],ct[1],ct[0])};at(I0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),at(I0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ee=_a.walls.find(te=>te.id==="cervantes-north-garden-wall-west"),[_e,Xe]=Ee.points,bt=b0(Xe,[_e[0]-Xe[0],_e[1]-Xe[1]]),At=Math.hypot(_e[0]-Xe[0],_e[1]-Xe[1]);Lt(t.painted,bt,0,At,-.11,.11,0,Ee.height+i0),Lt(t.painted,bt,0,At,-.14,.14,Ee.height+i0,Ee.height+i0+.065);for(const te of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:J(bt,te,-.13),q:J(bt,te+2.12,-.13),n:[-bt.cx,-bt.cz],top:2.75,base:1.25});for(const te of[-.535,-.175])Lt(t.ironB,mt,-1.015,-.665,te-.175,te+.175,0,.004),Lt(o,mt,-1.004,-.676,te-.164,te+.164,.004,.006);wo.forEach((te,Se)=>{const ze=i0*(Se+1)/wo.length,[ye,Ae,Fe,Ve]=f0(mt,te,wo[Se+1]??mo,.02,.78),Be=(We,ke,rt=0)=>t.painted.quad([We[0],rt,We[1]],[ke[0],rt,ke[1]],[ke[0],ze,ke[1]],[We[0],ze,We[1]],0,rt);Be(Ae,ye),Be(Ve,Fe),Be(ye,Ve,i0*Se/wo.length),Se===wo.length-1&&Be(Fe,Ae),Lt(o,mt,te-.016,te+.095,.01,.78,ze-.043,ze+.004)})}J2(t,e,s,l,h);const a0=K0,Y0=6.05;Lt(t.stucco,a0,Lo,go,-k0-.3,-k0,0,Y0),Lt(t.stucco,a0,Lo,go,k0,k0+.3,0,Y0),Lt(t.painted,a0,Lo,go,-k0,k0,Uo,Uo+.25),Lt(t.stucco,a0,Lo,go,-k0-.3,k0+.3,Y0-.2,Y0),t.soffit.horizontal(f0(a0,Lo,go,-k0,k0),Uo,!1),P.push(Ds(a0,Lo-.3,k0+.3,0,Y0,k0-.1,i0+1.48,.3)),P.push(Ds(a0,go-.3,k0+.3,0,Y0,1.1,i0+1.73,.3));{const[F,oe]=J(a0,3.4,0);Bn(t,a0,3.4,Uo),r.push({x:F,y:Uo-.39,z:oe}),a.push({x:F,y:Uo-.39,z:oe,hanging:!0});const ue=J(a0,Lo-.3,-k0-.3),ge=J(a0,Lo-.3,k0+.3),Ge=ge[0]-ue[0],ve=ge[1]-ue[1],Pe=Math.hypot(Ge,ve),Re=[Ge/Pe,ve/Pe];va(t,{p:ue,d:Re,n:[-a0.ax,-a0.az],len:Pe,H:Y0});const B=J(a0,1.68,k0-.01);l.push({x:B[0],y:i0+1.74,z:B[1],nx:-a0.cx,nz:-a0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const se of[-1,1]){const xe=(He,nt,qe,ot,Ee,_e,Xe)=>Lt(He,a0,nt,qe,se*k0-Math.max(se*ot,se*Ee),se*k0-Math.min(se*ot,se*Ee),i0+_e,i0+Xe);xe(t.painted,Lo,7.1,0,.045,0,.14),xe(t.timberDark,2.24,3.96,0,.084,0,2.3),xe(t.painted,2.18,4.02,0,.26,0,.095),xe(t.terra,2.23,3.97,.08,.24,.095,.11);for(const He of[2.33,3.11]){xe(t.timber,He,He+.76,.084,.11,.11,2.22);for(const[nt,qe]of[[.2,.86],[.97,2.13]])xe(t.timberDark,He+.08,He+.68,.11,.132,nt,qe),xe(t.timber,He+.11,He+.65,.132,.145,nt+.035,qe-.035)}for(const He of[3.02,3.16])xe(t.ironB,He,He+.034,.11,.19,.92,.98);xe(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let He=0;He<18;He++)xe(t.timber,5.16,5.88,.035,.056,1.04+.055*He,1.08+.055*He);xe(t.terra,5.08,5.96,0,.13,.96,1)}}{const F=No.find(He=>He.id==="miguel-inner"),oe=F.pts[F.pts.length-2],ue=F.pts[F.pts.length-1],ge=b0(oe,[ue[0]-oe[0],ue[1]-oe[1]]),Ge=Math.hypot(ue[0]-oe[0],ue[1]-oe[1]);P.push(Ds(ge,Ge-.6,2.6,0,3.6,.85,i0+2,.35));for(const He of[-1,1]){const nt=(Ee,_e,Xe,bt,At,te,Se)=>Lt(Ee,R0,_e,Xe,He>0?bt:-At,He>0?At:-bt,i0+te,i0+Se);nt(t.painted,-.36,Ao-.94,1.27,1.55,0,3.4),nt(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ee of[1.14,1.85]){for(const[_e,Xe]of[[.12,.84],[.95,2.15]])nt(t.timber,Ee,Ee+.65,1.18,1.2,_e,Xe);nt(t.ironB,Ee+.53,Ee+.58,1.13,1.19,.89,.95)}nt(t.painted,1.03,2.63,1.03,1.265,0,.08);const qe=J(R0,Ao-1,He*.54),ot=J(R0,Ao-1,He*1.7);h.push({p:qe,q:ot,n:[-R0.ax,-R0.az],top:3.28,base:2.48})}t.soffit.horizontal(f0(R0,-.35,Ao,-1.27,1.27),Uo,!1),Lt(t.painted,R0,-.35,Ao,-1.4,1.4,Uo,Uo+.24);for(const He of[2.55,7.35])Bn(t,R0,He,Uo);for(const He of[-1,1]){const nt=1.27*He,qe=Math.min(nt,nt-He*.05),ot=Math.max(nt,nt-He*.05);Lt(t.timberDark,R0,6.35,7.26,qe,ot,i0,i0+2.14);for(let Ee=0;Ee<3;Ee++)Lt(t.timber,R0,6.43,7.18,qe-.02,ot+.02,i0+.16+Ee*.63,i0+.71+Ee*.63)}P.push(Ds(R0,Ao-1.18,1.55,0,4,1.05,i0+1.68,.24));const ve=J(ge,Ge-.6,2.6),Pe=J(ge,Ge-.6,-2.6),Re=Pe[0]-ve[0],B=Pe[1]-ve[1],se=Math.hypot(Re,B),xe=[Re/se,B/se];va(t,{p:ve,d:xe,n:[xe[1],-xe[0]],len:se,H:3.6})}const E0=(F,oe)=>{const[ue,ge]=ut(mt,F,oe);return ue>-.95&&ue<4.3&&ge<0},L0=(F,oe)=>H1(p,F,oe),co=(F,oe)=>zo(vo[1],F,oe,.35)||zo(vo[2],F,oe,.35)||zo(vo[3],F,oe,.35)||zo(vo[0],F,oe,.1);for(const F of No){let oe=0;for(let ue=0;ue+1<F.pts.length;ue++){const ge=F.pts[ue],Ge=F.pts[ue+1],ve=Math.hypot(Ge[0]-ge[0],Ge[1]-ge[1]),Pe=[(Ge[0]-ge[0])/ve,(Ge[1]-ge[1])/ve];for(const Re of[-1,1]){const B=[-Pe[1]*Re,Pe[0]*Re],se=.3;let xe=null,He=null;const nt=ot=>{if(xe===null)return;const Ee=xe,_e=ot,Xe=ge[0]+Pe[0]*((Ee+_e)/2)+B[0]*(F.hw+.06),bt=ge[1]+Pe[1]*((Ee+_e)/2)+B[1]*(F.hw+.06),At=Mr(Xe,bt);if(F.id==="cervantes"&&Re>0&&(ue===2||ue===1&&Ee>ve-1.3)){xe=null;return}if(F.id==="elena-north"&&Re>0&&Math.abs(Ee-23.7)<.01&&_e>Ee+1){const te=(et,gt,pt)=>[ge[0]+Pe[0]*et+B[0]*gt,pt,ge[1]+Pe[1]*et+B[1]*gt],Se=et=>[te(et,.75,0),te(et,.75,.055),te(et,.762,.083),te(et,.79,.095),te(et,.87,.095),te(et,.87,0)],ze=et=>[te(et,.75,0),te(et,.75,.2),te(et,.87,.2),te(et,.87,0)],ye=Se(Ee),Ae=Se(Ee+.12),Fe=ze(Ee+.74),Ve=ze(_e);for(let et=0;et<4;et++)t.painted.quad(ye[et],ye[et+1],Ae[et+1],Ae[et]);t.painted.quad(ye[0],ye[5],ye[4],ye[1]),t.painted.quad(ye[1],ye[4],ye[3],ye[2]),t.painted.quad(Ae[0],Ae[1],Fe[1],Fe[0]);for(const et of[1,2]){const gt=Ae[et],pt=Ae[et+1],st=Fe[1],at=Zn(gt,pt,st),Me=Math.hypot(pt[0]-gt[0],pt[1]-gt[1],pt[2]-gt[2]);t.painted.tri(t.painted.vertex(gt,at,0,0),t.painted.vertex(pt,at,Me,0),t.painted.vertex(st,at,0,.62))}t.painted.quad(Ae[3],Ae[4],Fe[2],Fe[1]),t.painted.quad(Ae[4],Ae[5],Fe[3],Fe[2]);for(let et=0;et<3;et++)t.painted.quad(Fe[et],Fe[et+1],Ve[et+1],Ve[et]);t.painted.quad(Ve[0],Ve[1],Ve[2],Ve[3]);const Be=te(Ee,1.108,0),We=te(Ee,1.108,.095),ke=te(Ee+.12,1.108,0),rt=te(Ee+.12,1.108,.095);t.painted.quad(ye[5],Be,We,ye[4]),t.painted.quad(ye[4],We,rt,Ae[4]),t.painted.quad(Ae[4],rt,ke,Ae[5]),t.painted.quad(We,Be,ke,rt),xe=null;return}if(F.id==="elena-north"&&Re<0&&Math.abs(Ee-19.5)<.01&&_e>24.25){const te=(Ve,Be,We)=>[ge[0]+Pe[0]*Ve+B[0]*Be,We,ge[1]+Pe[1]*Ve+B[1]*Be],Se=[[Ee,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[_e,.2,0]].map(([Ve,Be,We])=>[te(Ve,.75,0),te(Ve,.75,Be-We),te(Ve,.765,Be),te(Ve,.87,Be),te(Ve,.87,0)]);for(let Ve=1;Ve<Se.length;Ve++){const Be=Se[Ve-1],We=Se[Ve];for(let ke=0;ke<4;ke++)t.painted.quad(Be[ke],We[ke],We[ke+1],Be[ke+1])}const ze=Se[0],ye=Se[Se.length-1],Ae=te(Ee,.765,0),Fe=te(_e,.765,0);t.painted.quad(ze[4],Ae,ze[2],ze[3]),t.painted.quad(Ae,ze[0],ze[1],ze[2]),t.painted.quad(ye[0],Fe,ye[2],ye[1]),t.painted.quad(Fe,ye[4],ye[3],ye[2]),xe=null;return}if(F.id==="cervantes"&&ue===1&&Re<0&&Math.abs(_e-12.6)<.01&&Ee<11.28){const te=(rt,et,gt)=>[ge[0]+Pe[0]*rt+B[0]*et,gt,ge[1]+Pe[1]*rt+B[1]*et],Se=[[Ee,.75,.87,At+.2],[11.28,.75,.87,At+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([rt,et,gt,pt])=>[te(rt,et,0),te(rt,gt,0),te(rt,et,pt),te(rt,gt,pt)]),[ze,ye,Ae,Fe]=Se[0];t.painted.quad(ye,ze,Ae,Fe);for(let rt=1;rt<Se.length;rt++){const[et,gt,pt,st]=Se[rt-1],[at,Me,De,$e]=Se[rt];t.painted.quad(et,at,De,pt),t.painted.quad(Me,gt,st,$e),t.painted.quad(st,pt,De,$e)}const[Ve,Be,We,ke]=Se[Se.length-1];t.painted.quad(Ve,Be,ke,We),xe=null;return}if(F.id==="cervantes"&&ue===2){const te=(ze,ye,Ae)=>[ge[0]+Pe[0]*ze+B[0]*ye,Ae,ge[1]+Pe[1]*ze+B[1]*ye],Se=[Ee,...Ee<mo&&_e>mo?[mo]:[],_e];for(let ze=1;ze<Se.length;ze++){const ye=Se[ze-1],Ae=Se[ze],Fe=.18+i0*Math.min(1,ye/mo),Ve=.18+i0*Math.min(1,Ae/mo),Be=Re>0?.75:.87,We=1.62-Be;t.painted.quad(te(ye,Be,Fe),te(ye,We,Fe),te(Ae,We,Ve),te(Ae,Be,Ve)),t.painted.quad(te(ye,Be,0),te(ye,Be,Fe),te(Ae,Be,Ve),te(Ae,Be,0)),t.painted.quad(te(Ae,We,0),te(Ae,We,Ve),te(ye,We,Fe),te(ye,We,0))}xe=null;return}t.painted.obox(Xe,bt,Pe[0],Pe[1],_e-Ee,.12,0,At+.2),xe=null},qe=ot=>{if(He===null)return;const Ee=He,_e=ot;if(_e-Ee>.5){const Xe=F.front+.13,bt=ge[0]+Pe[0]*((Ee+_e)/2)+B[0]*Xe,At=ge[1]+Pe[1]*((Ee+_e)/2)+B[1]*Xe,te=ue===2&&Re<0&&Math.abs(Ee-4.2)<.01&&_e===ve,Se=F.id==="cervantes"&&(te||On(bt,At))?po([t.stucco.idx,t.painted.idx]):void 0,ze=1.85;t.stucco.obox(bt,At,Pe[0],Pe[1],_e-Ee,.26,-.02,ze),t.painted.obox(bt,At,Pe[0],Pe[1],_e-Ee+.02,.32,ze,ze+.06),t.painted.obox(bt,At,Pe[0],Pe[1],_e-Ee,.2,ze+.06,ze+.12);const ye=b0([bt,At],Pe),Ae=(_e-Ee)/2,Fe=f0(ye,-Ae-.01,Ae+.01,-.16,.16),Ve=f0(ye,-Ae,Ae,-.13,.13);t.painted.horizontal(Fe,ze,!1,void 0,[Ve]),Se==null||Se();const Be=[ge[0]+Pe[0]*Ee+B[0]*F.front,ge[1]+Pe[1]*Ee+B[1]*F.front],We=[ge[0]+Pe[0]*_e+B[0]*F.front,ge[1]+Pe[1]*_e+B[1]*F.front];h.push({p:Be,q:We,n:[-B[0],-B[1]],top:ze+.1})}He=null};for(let ot=0;ot<ve;ot+=se){const Ee=ot+se/2,_e=ge[0]+Pe[0]*Ee+B[0]*(F.hw+.06),Xe=ge[1]+Pe[1]*Ee+B[1]*(F.hw+.06);let bt=!L0(_e,Xe)&&!co(_e,Xe);for(const pt of No)pt!==F&&Ts(pt,_e,Xe).d<pt.hw+.1&&(bt=!1);for(const pt of vo)zo(pt,_e,Xe,.05)&&(bt=!1);_e>Zt.x0&&_e<Zt.x1&&Xe>Zt.z0&&Xe<Zt.z1&&(bt=!1);const At=F.id==="pool-link"||F.id==="elena-north"&&Ee<wr+8.8,te=F.id==="cervantes"&&Re>0&&Math.abs(ut(i,_e,Xe)[0])<.72,Se=F===br||F===w1&&(ue>0||Ee>29.6||Ee<(Re>0?18.6:10)),ze=F.id==="cervantes"&&Re<0&&E0(_e,Xe);(te||At||Se||ze)&&(bt=!1);const ye=F.id==="cervantes"&&On(_e,Xe);bt&&!ye&&xe===null&&(xe=ot),(!bt||ye)&&nt(ot);const Ae=ge[0]+Pe[0]*Ee+B[0]*(F.front+.15),Fe=ge[1]+Pe[1]*Ee+B[1]*(F.front+.15);let Ve=!L0(Ae,Fe)&&!co(Ae,Fe)&&!n1(Ae,Fe,.3);for(const pt of No)pt!==F&&Ts(pt,Ae,Fe).d<pt.front+.05&&(Ve=!1);Math.hypot(Ae+145.08,Fe-52.69)<3.3&&(Ve=!1),(Se||ze||At||F.id==="elena-north"&&Re>0&&Ee>33||F.id==="cervantes"&&Re>0&&oe+Ee>12.5)&&(Ve=!1),Ve&&He===null&&(He=ot),Ve||qe(ot);const Be=(F.hw+.15+F.front)/2,We=ge[0]+Pe[0]*Ee+B[0]*Be,ke=ge[1]+Pe[1]*Ee+B[1]*Be,[rt,et]=ut(mt,We,ke);!(rt>-.8&&rt<4.2&&et<-.7&&et>-3)&&bt&&!L0(We,ke)&&!n1(We,ke,.1)&&Math.round(Ee/se)%2===0&&f.push({x:We,z:ke,nx:B[0],nz:B[1],width:F.front-F.hw-.2,lane:F.id,s:oe+Ee})}nt(ve),qe(ve)}oe+=ve}}t.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),Q2(t),C2(t),W2(s,e);const Qt=(F,oe,ue=!0,ge="")=>{if(!F.vertexCount)return;const Ge=new Kt(F.build(),oe);Ge.castShadow=ue,Ge.receiveShadow=!0,Ge.name=ge,s.add(Ge)};Qt(q0,o0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Qt(vt,o0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Bo},surface:`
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
  vec2 centre = axis*(${B0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Qt(n,Er(),!0,"eva-whitewash"),Qt(vl(t),o0({key:"np-awning-grey",params:{side:Bo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Qt(t.stucco,e.stucco,!0,"stucco"),Qt(t.painted,e.painted,!0,"painted"),Qt(t.glass,e.glass,!1,"glass"),Qt(t.timber,e.timber,!0,"timber"),Qt(t.timberDark,e.timberDark,!0,"timberDark"),Qt(t.ironG,e.ironGreen,!0,"ironG"),Qt(t.ironB,e.ironBlack,!0,"ironB"),Qt(t.terra,e.terracotta,!0,"terra"),Qt(t.eaveClay,e.pot,!0,"eave-course"),Qt(t.roof,e.roof,!0,"roof"),Qt(t.soffit,e.painted,!1,"soffit"),Qt(t.lantern,e.lanternPane,!1,"lantern"),Qt(t.pane,e.lanternPane,!1,"lantern-panes");{const F=new Aa(.032,12,8);for(const oe of r){const ue=new Kt(F,e.bulb);ue.position.set(oe.x,oe.y,oe.z),ue.scale.set(1,1.35,1),s.add(ue)}}if(Q0.length){const F=new Kt(ks(Q0),e.ironBlack);F.castShadow=!0,F.receiveShadow=!0,F.name="lantern-iron",s.add(F)}if(ea.length){const F=new Kt(ks(ea),e.terracotta);F.castShadow=!0,F.receiveShadow=!0,F.name="tile-mouths",s.add(F)}Qt(o,e.junctionStone,!0,"elena-inserts"),Qt(A0,rl(),!1,"elena-lion-border"),Qt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Qt(t.awning,e.awning,!0,"awnings"),Qt(t.shutterG,e.timberGreen,!0,"shutters-green"),Qt(t.coir,e.coir,!1,"doormats"),Qt(t.hose,e.hose,!0,"hose"),Qt(t.rubber,e.rubber,!1,"rubber");for(const F of P){const oe=new Kt(F,D.has(F)?e.painted:e.stucco);oe.castShadow=!0,oe.receiveShadow=!0,s.add(oe)}{const[F,oe]=J(Le,So/2,0),[ue,ge]=J(K0,go/2,0),Ge=Pe=>Math.min(Math.hypot(Pe[0]-F,Pe[1]-oe),Math.hypot(Pe[0]-ue,Pe[1]-ge)),ve=rn.slice().sort((Pe,Re)=>Ge(Pe)-Ge(Re)).slice(0,24);$t.uStains.value.forEach((Pe,Re)=>ve[Re]?Pe.set(ve[Re][0],ve[Re][1],ve[Re][2],ve[Re][3]):Pe.set(0,0,0,0))}return{group:s,masses:p,lanterns:a,climbers:h,beds:f,signs:l,bulbs:r}}function bl(){return{stucco:N1(),stuccoWarm:N1(new tt(1,.97,.92),"stuccoWarm"),painted:e2(),glass:n2(),timber:Xa(new tt(.3,.15,.07),"timber"),timberDark:Xa(new tt(.16,.085,.045),"timberDark"),timberBench:Xa(new tt(.11,.07,.045),"timberBench"),ironGreen:o1(new tt(.035,.085,.055),"ironGreen"),ironBlack:o1(new tt(.018,.018,.02),"ironBlack"),terracotta:o2(),rubber:s2(),roof:a2(),leaves:jn("leaves",.72),bracts:jn("bracts",.6),fronds:jn("fronds",.5),bark:Ca(),palmBark:Ca(new tt(.24,.19,.13),"palmbark"),pot:i2(),ceramicBlue:ja(null,new tt(.55,.62,.78),"ceramicBlue"),ceramicWhite:ja(null,new tt(.8,.8,.76),"ceramicWhite"),coping:c2(),steel:f2(),poolTile:u2(),awning:r2(),lantern:V1(7),lanternPane:p2(),bulb:V1(55),foliageCore:h2(),brass:l2(),lawnLime:o0({key:"elena-rim",surface:`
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
}`}),junctionStone:o0({key:"elena-aggregate",surface:Sr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${mt.ox},${mt.oz});
  vec2 axis = vec2(${mt.ax},${mt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${wo[0]} : (course < 2.5 ? ${wo[1]} : ${wo[2]});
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
}`}),lawn:o0({key:"elena-turf",uniforms:{uPoolPlan:{value:gr()}},surface:`
${vr}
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
}`}),cushion:Xs(new tt(.72,.68,.6),"cushion"),lounger:Xs(new tt(.75,.74,.72),"loungerframe"),lifeRing:Xs(new tt(.75,.12,.06),"lifering"),lifeRingWhite:Xs(new tt(.8,.8,.78),"liferingw"),soil:Xs(new tt(.12,.08,.05),"soil"),timberGreen:Xa(new tt(.035,.11,.06),"timberGreen"),coir:m2(),hose:Xs(new tt(.03,.22,.06),"hose"),soilMound:v2()}}function yl(e,o,s){const{water:n,id:t}=o,r=new Ot,a=new Ot,h=new Ot;h.horizontal(n,$c);const f=n.map(([l,c],u)=>{const[p,m]=n[(u+n.length-1)%n.length],[v,x]=n[(u+1)%n.length],M=Math.hypot(x-m,v-p);return(b,y)=>[l+(x-m)*b/M,y,c-(v-p)*b/M]});let i=0;for(let l=0;l<n.length;l++){const c=(l+1)%n.length,u=f[l],p=f[c],m=i+Math.hypot(n[l][0]-n[c][0],n[l][1]-n[c][1]);a.quadUV(u(0,-.4),p(0,-.4),p(0,0),u(0,0),[i,-.4],[m,-.4],[m,0],[i,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<v.length;x++){const M=v[x-1],b=v[x];r.quadUV(u(...M),p(...M),p(...b),u(...b),[i,0],[m,0],[m,.03],[i,.03])}i=m}for(const[l,c,u]of[[a,s.poolTile,"mosaic"],[r,s.coping,"coping"],[h,d2(o),"water"]]){const p=new Kt(l.build(),c);p.name=t+"-"+u,p.receiveShadow=!0,p.castShadow=u==="coping",e.add(p)}}function Ml(e,o){const s=new Co;s.name="pool-gardens";const n=[];for(const u of o)yl(s,u,e);const t=[],r=(u,p=.022)=>{const m=new Hs(u.map(v=>new W(...v)));t.push(new qa(m,u.length*7,p,10,!1))},a=(u,p)=>{t.push(new ko(.055,.07,.028,16).translate(u,.014,p))};function h(u,p,m){const[v,x]=m,M=p[0]-u[0],b=p[1]-u[1],y=Math.hypot(M,b);for(const S of[-1,1]){const[k,T]=S<0?u:p,P=v+M*S/2,z=x+b*S/2;a(k,T),r([[k,0,T],[k,.59,T],[(k+P)/2,.79,(T+z)/2],[P,.56,z],[P,-.96,z]]),n.push({x:k,z:T,r:.09})}for(const S of[-.12,-.44,-.76])t.push(new Go(y,.028,.1).rotateY(-Math.atan2(b,M)).translate(v,S,x))}for(const u of o)for(const p of u.ladders??[])h(...p);for(const{steps:u}of o){if(!u)continue;const{start:[p,m],forward:[v,x]}=u;for(const M of[-.35,.35]){const b=(S,k)=>[p+S*v-M*x,k,m+S*x+M*v],y=b(-.35,0);a(y[0],y[2]),r([y,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),n.push({x:y[0],z:y[2],r:.08})}}for(const[u,p]of o.flatMap(m=>m.showers??[]))a(u,p),r([[u,0,p],[u,1.8,p],[u-.03,1.99,p],[u-.19,2.13,p],[u-.33,2.13,p],[u-.36,2.09,p]],.024),t.push(new ko(.031,.068,.046,20).translate(u-.36,2.07,p)),t.push(new ko(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,p)),n.push({x:u,z:p,r:.07});const f=[],i=[];for(const[u,p]of o.flatMap(m=>m.covers??[]))f.push(new ko(.14,.14,.008,48).translate(u,.004,p)),i.push(new ko(.012,.012,.003,12).translate(u+.08,.009,p));for(const[u,p]of o.flatMap(m=>m.drains??[])){const m=new Ot;m.box(u-.19,0,p-.19,u+.19,.006,p+.19),f.push(m.build()),i.push(new ko(.15,.15,.006,48).translate(u,.009,p));for(const v of[.054,.079,.104,.129])t.push(new Ss(v,.004,6,48).rotateX(Math.PI/2).translate(u,.013,p));for(let v=0;v<4;v++)t.push(new Go(.27,.005,.008).rotateY(v*Math.PI/4).translate(u,.014,p));t.push(new ko(.042,.042,.01,24).translate(u,.015,p))}for(const[u,p]of[[f,e.coping],[i,e.ironBlack]]){if(!u.length)continue;const m=new Kt(ks(u),p);m.receiveShadow=!0,s.add(m)}const l=[],c=[];for(const{centre:u,rings:p}of o)for(const[m,v]of p??[]){const x=Math.atan2(u[0]-m,u[1]-v);a(m,v),t.push(new ko(.025,.031,1.23,12).translate(m,.615,v));const M=b=>b.translate(0,0,.104).rotateY(x).translate(m,.92,v);t.push(new Go(.042,.04,.21).rotateY(x).translate(m+.08*Math.sin(x),1.135,v+.08*Math.cos(x))),l.push(M(new Ss(.287,.064,14,56)));for(let b=0;b<4;b++)c.push(M(new Ss(.287,.066,14,6,.32).rotateZ(b*Math.PI/2-.16))),c.push(M(new Ss(.351,.006,6,16,Math.PI/2).rotateZ(b*Math.PI/2)));n.push({x:m,z:v,r:.13})}for(const[u,p]of[[t,e.steel],[l,e.lifeRing],[c,e.lifeRingWhite]]){if(!u.length)continue;const m=new Kt(ks(u),p);m.castShadow=m.receiveShadow=!0,s.add(m)}return{group:s,obstacles:n}}function zl(e){const{group:o,obstacles:s}=Ml(e,[zn,kn]),n=new Ot,t=new Ot;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;t.box(a-.235,.048,.45,a+.235,.477,.454);for(let h=0;h<10;h++)n.box(a-.228,.062+.04*h,.454,a+.228,.09+.04*h,.472);t.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[t,e.ironBlack]]){const h=new Kt(r.build(),a);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function kl(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,t);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let i=1;i<h;i++)a.beginPath(),a.moveTo(i/h*512,0),a.lineTo(i/h*512,t),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=t*.06,a.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,t);let i=0;for(const l of e.split(" ")){const c=l.length*34;a.fillStyle="#14181e",a.fillRect(i,15,c,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(l,i+c/2,50,c-6),i+=c+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const i=512/e.length;a.clearRect(0,0,512,t),a.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((l,c)=>{l!==" "&&(a.fillStyle="#181923",a.fillRect(c*i+1,0,i-2,t),a.fillStyle="#fffced",a.fillText(l,(c+.5)*i,t*.54,i-5))})}const f=new wn(r);return f.colorSpace=u1,f.anisotropy=4,f}function ga(e,o=18){return new nr(e.map(([s,n])=>new H0(s,n)),o)}function Sl(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ot,s=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[f,i,l]of e){const c=l*Math.PI/180,u=Array.from({length:s},(p,m)=>{const v=2*Math.PI*m/s,x=Math.cos(v),M=Math.sin(v),b=x*f/1e3,y=M*f/1e3;return o.vertex([b,i/1e3,y],[x*Math.sin(c),Math.cos(c),M*Math.sin(c)],b,y)});for(let p=0;p<s;p++){const m=(p+1)%s;r.length?(o.tri(r[p],u[p],u[m]),o.tri(r[p],u[m],r[m])):o.tri(n,u[p],u[m])}r=u}for(let f=0;f<s;f++)o.tri(t,r[(f+1)%s],r[f]);const a=o0({key:"elena-lawn-cover",surface:`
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
}`}),h=new Kt(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Pl(e,o){const s=new Co;s.name="props";const n=[],t=[];for(const y of o.signs){const S=y.h??(y.text.length<=3?.18:.22),k=new ar(y.w,S),T=ja(kl(y.text,y.w,y.darkTiles),new tt(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),P=new Kt(k,T);P.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),P.lookAt(y.x+y.nx,y.y,y.z+y.nz),s.add(P)}const r=ga([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ga([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=ga([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=ga([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],l=ga(i,32),c=l.getIndex().array,u=(i.length-1)*6,p=[],m=[];for(let y=0;y<c.length;y+=u){const S=y+u;p.push(...c.subarray(y,S-6)),m.push(...c.subarray(S-6,S))}l.setIndex(p.concat(m)),l.clearGroups(),l.addGroup(0,p.length,0),l.addGroup(p.length,m.length,1);const v=o0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Oe.toFixed(4)};
      vec2 delta = wp.xz - vec2(${Le.ox},${Le.oz});
      float across = dot(delta, vec2(${Le.cx},${Le.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${Le.ax},${Le.az}));
        vec2 p = vec2(across + 1., height);
        float ring = abs(length((p - vec2(.008,.217)) * vec2(.71,1.)) - .058);
        float crust = .19*(1. - smoothstep(.012,.059,ring));
        crust += .18*(1. - smoothstep(.015,.092,length(p - vec2(.106,.277))));
        crust += .35*(1. - smoothstep(.009,.028,length(p - vec2(.12,.412))));
        crust += .17*(1. - smoothstep(.083,.139,height));
        lime = smoothstep(.56,.72,patchiness + crust*smoothstep(.015,.15,front))
             * smoothstep(.041,.066,height) * (1. - smoothstep(.43,.47,height));
      }
      vec3 clay = vec3(.142,.038,.017) * (.64 + .52*patchiness + .19*grain);
      float collar = smoothstep(.361,.38,height) - smoothstep(.383,.396,height);
      float bead = smoothstep(.448,.466,height) - smoothstep(.47,.482,height);
      float shade = .61 + .39*smoothstep(.022,.11,height);
      shade *= (1. - .32*collar) * (1. - .41*bead) * (1. - .22*smoothstep(.39,.49,height));
      s.albedo = mix(clay * (across < 0. ? .60 : .79), vec3(.31,.237,.166), lime) * shade;
      s.rough = .87;
      s.height = grain*.0007 + lime*.0013;
      return s;
    }`}),x=(y,S,k,T,P="none",z=!1,D=0)=>{const H=D?new Kt(l,[v,e.soil]):new Kt(z?h:T?r:a,z?e.ceramicBlue:e.pot);D&&!T&&H.scale.set(.66,.64,.66),H.position.set(y,S+(D?.012*(T?1:.7):.03),k);const ee=new Kt(f,D?v:e.pot);ee.position.set(y,S,k),ee.scale.setScalar(T?1:.7),ee.receiveShadow=!0,s.add(ee),H.rotation.y=y*3.1,H.castShadow=!0,H.receiveShadow=!0,s.add(H);const re=T?.5:z?.55:.31;n.push({x:y,y:S+re+(D&&T?.47-D*.055:T?.45:.26),z:k,r:D&&T?.46:T?.48:.28,n:T?520:180,flower:P,hall:!!D}),t.push({x:y,z:k,r:T?.38:.25})};for(const y of[-1,1]){const[S,k]=J(Le,8.25,y);x(S,Oe,k,!0,"none",!1,y)}const M=new Ot,b=new Ot;for(const[y,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,T]=J(Le,y,S),P=(z,D,H,ee,re,Y,Q)=>{const[he,me]=J(Le,y+D,S+H);z.obox(he,me,Le.ax,Le.az,ee,re,Oe+Y,Oe+Q)};P(M,0,0,.677,.395,0,.255),P(b,0,0,.636,.357,.255,.292);for(const z of[-1,1])P(M,z*.33,0,.04,.42,.255,.314),P(M,0,z*.19,.62,.04,.255,.314);t.push({x:k,z:T,r:.25}),n.push({x:k,y:Oe+.57,z:T,r:.28,n:180,flower:"none",hall:!0});for(let z=0;z<3;z++){const[D,H]=J(Le,y+.24*z,S);n.push({x:D,y:Oe+.81+z*.23+(S>0?.12:0),z:H,r:.34+.03*z,n:235,hall:!0})}}for(const y of[new Kt(M.build(),e.painted),new Kt(b.build(),e.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",s.add(y);for(const[y,S,k]of[[1.78,-k0+.35,!0],[1.68,k0-.35,!0],[5.6,-k0+.3,!1]]){const[T,P]=J(K0,y,S);x(T,i0,P,k,"none",!k)}for(const y of[-1,1]){const[S,k]=J(R0,Ao-1.72,y*.86);x(S,i0,k,!1,"red")}for(const[y,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(y,0,S,!1,"red");{const y=new Ot,[S,k]=J(K0,5.75,k0-.28),T=K0.ax,P=K0.az;for(let D=-2;D<=2;D++)y.obox(S+K0.cx*D*.082,k+K0.cz*D*.082,T,P,1.5,.074,.42,.46);for(const D of[.55,.67,.79])y.obox(S+K0.cx*.17,k+K0.cz*.17,T,P,1.5,.045,D,D+.105);for(const D of[-.65,.65])y.obox(S+T*D,k+P*D,T,P,.06,.4,0,.42),y.obox(S+T*D+K0.cx*.17,k+P*D+K0.cz*.17,T,P,.05,.05,.42,.9);const z=new Kt(y.build().translate(0,i0,0),e.timberBench);z.castShadow=!0,z.receiveShadow=!0,s.add(z),t.push({x:S+T*.5,z:k+P*.5,r:.35},{x:S-T*.5,z:k-P*.5,r:.35})}return s.add(Sl()),{group:s,balls:n,obstacles:t}}const Al=`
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
}`,El=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Tl(e){const o=new Co;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),a=new Float32Array(t.n*4);for(let m=0;m<t.n;m++)a[m*4]=Math.random(),a[m*4+1]=Math.random(),a[m*4+2]=Math.random(),a[m*4+3]=Math.random();const h=new qo;h.setAttribute("position",new Hn(r,3)),h.setAttribute("aSeed",new Hn(a,4));const f=t.a1-t.a0,i=t.c1-t.c0,l=new f1({vertexShader:Al,fragmentShader:El,uniforms:{uTime:$t.uTime,uSunColor:$t.uSunColor,tShadow:{value:null},uShadowMat:{value:new U0},uBoxMin:{value:new W(0,t.y0,0)},uBoxSize:{value:new W(f,t.y1-t.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:wi,depthWrite:!1,transparent:!0}),c=new xi(h,l);c.frustumCulled=!1;const[u,p]=J(t.f,t.a0,t.c0);c.matrixAutoUpdate=!1,c.matrix.makeBasis(new W(t.f.ax,0,t.f.az),new W(0,1,0),new W(t.f.cx,0,t.f.cz)),c.matrix.setPosition(u,0,p),c.renderOrder=20,o.add(c),s.push(l)}return{group:o,bind:(t,r)=>{const a=t.shadow.map;for(const h of s)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(t.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function Il(e,o,s){const n=new Co;n.name="world";const t=bl(),r=()=>new Promise(N=>setTimeout(N,0));o(.05,"Laying the terracotta");const a=t2(b2(M2)),h=new Kt(N2(_r),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const N=new qo,ce=[[1,So,-Ze,.12],[B0.level.rampLength,So,.12,Ze],[So,C0.a1,-C0.hw,C0.hw],[ao.a0,ao.a1+.3,-1.7,ao.hw]],pe=[],je=[];for(const[Ke,Jt,y0,g0]of ce){const M0=pe.length/3;for(const[q0,A0]of[[Ke,y0],[Jt,y0],[Jt,g0],[Ke,g0]]){const[j0,v0]=J(Le,q0,A0);pe.push(j0,Oe,v0)}je.push(M0,M0+2,M0+1,M0,M0+3,M0+2)}if(N.setAttribute("position",new G0(pe,3)),N.setAttribute("normal",new G0(pe.map((Ke,Jt)=>Jt%3===1?1:0),3)),N.setAttribute("uv",new G0(new Array(pe.length/3*2).fill(0),2)),N.setIndex(je),N.computeVertexNormals(),N.getAttribute("normal").getY(0)<0){for(let Ke=0;Ke<je.length;Ke+=3)[je[Ke+1],je[Ke+2]]=[je[Ke+2],je[Ke+1]];N.setIndex(je),N.computeVertexNormals()}const _t=new Kt(N,a);_t.receiveShadow=!0,n.add(_t)}await r();const f=new Ot,i=(N,ce,pe,je,Ye,_t,Ke=_t)=>{const Jt=(y0,g0,M0)=>{const[q0,A0]=J(N,y0,g0);return[q0,M0,A0]};f.quad(Jt(ce,je,_t),Jt(ce,Ye,_t),Jt(pe,Ye,Ke),Jt(pe,je,Ke))},l=-1.075;i(mt,0,mo,l,.02,0,i0);const[c,u]=J(mt,0,l),[p,m]=J(mt,mo,l),v=[-mt.cx,0,-mt.cz];f.tri(f.vertex([c,0,u],v,0,0),f.vertex([p,i0,m],v,mo,i0),f.vertex([p,0,m],v,mo,0)),wo.forEach((N,ce)=>i(mt,N,wo[ce+1]??mo,.02,.78,i0*(ce+1)/wo.length)),n.add(Y2(t,a)),n.add(V2(t)),n.add(F2(t,a)),n.add(U2(t,s.foliageDensity)),i(mt,mo,cr,-1.12,1.12,i0);const x=(N,ce=!1)=>{const pe=Ke=>ut(mt,...J(K0,Ke,N))[1],je=ce?go:(-1.12-pe(0))/(pe(1)-pe(0)),[Ye,_t]=J(K0,je,N);return[Ye,i0+(ce?.001:0),_t]};f.quad(x(-k0),x(k0),x(k0,!0),x(-k0,!0)),i(Do,0,d0.end,-.64,d0.across[0],0,.5),d0.risers.forEach((N,ce)=>i(Do,N+Cs,d0.risers[ce+1]??d0.end,d0.across[0],d0.across[1],.5*(ce+1)/d0.risers.length)),n.add(X2(t));const M=No.find(N=>N.id==="miguel-inner");for(let N=1;N<M.pts.length;N++){const[ce,pe]=M.pts[N-1],[je,Ye]=M.pts[N],_t=b0([ce,pe],[je-ce,Ye-pe]);i(_t,-.07,Math.hypot(je-ce,Ye-pe)+.07,-1.15,1.15,i0+5e-4*N)}const b=(N,ce)=>{const[pe,je]=J(R0,-.35,N);if(ce)return[pe,i0+.002,je];const _t=(-1.5-ut(oo,pe,je)[1])/(R0.ax*oo.cx+R0.az*oo.cz);return[pe+R0.ax*_t,i0,je+R0.az*_t]};f.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),xr.draw(f);const y=new Kt(f.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const S=xl(t);S.signs.push(...Ui),n.add(S.group),n.add(w2(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=zl(t);n.add(k.group);const T=Pl(t,S);n.add(T.group),await r();const P=[...k.obstacles,...T.obstacles],z=(N,ce)=>{if(I2(N,ce))return!1;const[pe,je]=ut(Le,N,ce);if(E2(pe,je)||pe>=C0.a1-.34&&pe<=ao.a1&&Math.abs(je)<ao.hw)return!1;const Ye=pe>So-.55?1.15:Ze;let _t=pe>=-1.38&&pe<C0.a1-.34&&Math.abs(je)<Ye-.22;if(Jn(pe,je,.22)&&(_t=!0),pe>=0&&pe<C0.a1&&Math.abs(je)<Ze&&!_t)return!1;for(const W0 of No){const ro=Ts(W0,N,ce);ro.d<=W0.hw-.05&&ro.s>=W0.walk[0]&&ro.s<=W0.walk[1]&&(_t=!0)}if(!_t)for(const W0 of vo)zo(W0,N,ce,-.22)&&(_t=!0);!_t&&N>Zt.x0+.25&&N<Zt.x1&&ce>Zt.z0+.25&&ce<Zt.z1-.25&&(_t=!0),!_t&&N>-137.65&&N<-119.7&&ce>85.8&&ce<99.3&&(_t=hn(N,ce)||N>-137.58+Math.max(0,ce-89.43)*.45&&N<-121&&ce>86.3&&ce<98);const[Ke,Jt]=ut(Ra,N,ce);Ke>=-.56&&Ke<qs-.22&&Math.abs(Jt)<.31&&(_t=!0);const[y0,g0]=ut(Do,N,ce);if(y0>=0&&y0<d0.end&&(g0<-.6||g0>d0.across[1])&&Math.abs(g0)<1.4||y0>2.4&&y0<3.7&&Math.abs(g0)>.61&&Math.abs(g0)<1.4||(_t=ji(N,ce)||qc(N,ce)||G1(N,ce)||(Ni(N,ce)??_t),qi(N,ce)||!_t&&!_i(N,ce))||ce>89&&ce<101&&N<-134&&N>-140&&(us(N,ce,a1)||Si(N,ce,a1)<.22))return!1;const[M0,q0]=ut(R0,N,ce);if(M0>Ao-1.39&&M0<Ao-.78&&Math.abs(q0)>.8&&Math.abs(q0)<1.8||M0>-.78&&M0<.1&&Math.abs(q0)>.63&&Math.abs(q0)<1.9)return!1;const[A0,j0]=ut(Ht,N,ce);if(A2(A0,j0)||A0>-1&&A0<.4&&Math.abs(j0)>.51&&Math.abs(j0)<3.9)return!1;const[v0,fo]=ut(K0,N,ce);if(Math.abs(v0-go+.15)<.36&&Math.abs(fo)>.9&&Math.abs(fo)<k0+.3||v0>Lo-.48&&v0<Lo+.15&&Math.abs(fo)>1.14&&Math.abs(fo)<1.94||Nc(N,ce,.38)||Fc(N,ce,.38))return!1;for(const W0 of P)if(Math.hypot(N-W0.x,ce-W0.z)<W0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=ol(t,S,s.foliageDensity,(N,ce,pe)=>n1(N,ce,pe),T.balls);n.add(D.group);const H=z2(D.group,t,s.foliageDensity);for(const N of D.obstacles)P.push(N);await r();const ee=[];for(const N of S.lanterns.filter(ce=>ce.hanging)){const ce=new bi(16761993,1.3,6.5,2);ce.position.set(N.x,N.y-.9,N.z),ce.castShadow=!1,n.add(ce),ee.push(ce)}const re=[];{const[N,ce]=J(Le,So/2,0);re.push([N,ce,Le.ax,Le.az,So/2,Ze,as,2.4]);const[pe,je]=J(K0,(go+Lo)/2,0),[Ye,_t]=J(R0,Ao/2,0);re.push([Ye,_t,R0.ax,R0.az,Ao/2,1.27,Uo,1.5]),re.push([pe,je,K0.ax,K0.az,(go-Lo)/2,k0,Uo,2.2])}ca("covered passages",re.length,$t.uCoverA.value.length),re.forEach((N,ce)=>{$t.uCoverA.value[ce].set(N[0],N[1],N[2],N[3]),$t.uCoverB.value[ce].set(N[4],N[5],N[6],N[7])});const Y=re.map(N=>({cx:N[0],cz:N[1],ax:N[2],az:N[3],halfLen:N[4]+1.2,halfWidth:N[5]+.2,height:N[6]+.2,density:.2}));{const N=C0.a0,ce=ao.a1,[pe,je]=J(Le,(N+ce)/2,0);Y.push({cx:pe,cz:je,ax:Le.ax,az:Le.az,halfLen:(ce-N)/2,halfWidth:C0.hw+.2,height:3.6,density:.18})}ca("shaft air boxes",Y.length,V0.air);const Q=(N,ce)=>{for(const pe of re){const je=N-pe[0],Ye=ce-pe[1],_t=je*pe[2]+Ye*pe[3],Ke=-je*pe[3]+Ye*pe[2];if(Math.abs(_t)<pe[4]&&Math.abs(Ke)<pe[5]+.1)return Math.min(1,(pe[4]-Math.abs(_t))/2)}return 0},he=(N,ce)=>{for(const Ye of Ir.mats){const _t=N-Ye.x,Ke=ce-Ye.z,Jt=Math.cos(Ye.angle),y0=Math.sin(Ye.angle);if(Math.abs(Jt*_t+y0*Ke)<Ye.along&&Math.abs(-y0*_t+Jt*Ke)<Ye.across)return"pebble"}const[pe,je]=ut(Le,N,ce);if(Jn(pe,je)&&Math.abs(je)>Ze)return"tile";if(pe>0&&pe<1.65&&je>.12&&je<Ze)return"rubber";for(const Ye of vo)if(zo(Ye,N,ce)&&Ye.kind===2)return"glaze";if(G1(N,ce)&&lr(N,ce)[0]>=.15)return"tile";if(hn(N,ce)||ce>85&&N>-139)return"deck";for(const Ye of No)if(Ts(Ye,N,ce).d<Ye.hw&&Ye.kind===2)return"glaze";return"tile"},me=Tl([{f:Le,a0:.2,a1:So,c0:-Ze+.05,c1:Ze-.05,y0:Oe+.1,y1:as-.1,n:1400},{f:Le,a0:So,a1:ao.a1,c0:-1.7,c1:ao.hw,y0:Oe+.1,y1:3.3,n:1600}]);n.add(me.group),e.add(n),o(1,"Ready");const we=[...D.emitters,{x:e1[0],z:e1[1],kind:"pool"},{x:Qn[0],z:Qn[1],kind:"pool"}];return{group:n,sections:H,mats:t,arch:S,walkable:z,groundY:Mr,surfaceAt:he,coverAt:Q,airs:Y,lights:ee,emitters:we,motes:me}}const Gl=2.1,X1=3.8,_l=.75;class Dl{constructor(o){Ne(this,"x",0);Ne(this,"z",0);Ne(this,"yaw",0);Ne(this,"pitch",0);Ne(this,"eye",1.62);Ne(this,"y",0);Ne(this,"vx",0);Ne(this,"vz",0);Ne(this,"phase",0);Ne(this,"crouchT",0);Ne(this,"yawVel",0);Ne(this,"dip",0);Ne(this,"lastGround",0);Ne(this,"onStep",null);Ne(this,"speed",0);this.env=o}teleport(o,s,n,t,r){this.x=o,this.z=s,this.yaw=n*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,n){var T;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?_l:s.run?X1:Gl,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),i=Math.sin(this.yaw);let l=a*s.move.y+f*s.move.x,c=h*s.move.y+i*s.move.x;const u=Math.hypot(l,c);u>1&&(l/=u,c/=u);const p=l*r,m=c*r,v=u>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*v),this.vz+=(m-this.vz)*Math.min(1,o*v);const x=this.x,M=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const z=this.vx*o/b,D=this.vz*o/b,H=this.x+z,ee=this.z+D;this.env.walkable(H,ee)?(this.x=H,this.z=ee):this.env.walkable(H,this.z)?(this.x=H,this.vz*=.5):this.env.walkable(this.x,ee)?(this.z=ee,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-x,this.z-M);this.speed=o>0?y/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((T=this.onStep)==null||T.call(this,this.speed))}apply(o,s,n){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,a=Math.min(1,this.speed/X1),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(n*1.6)*.004*r,l=Math.cos(this.yaw),c=Math.sin(this.yaw);o.position.set(this.x+l*f,this.y+t+h+i-this.dip*r,this.z+c*f),o.rotation.order="YXZ";const u=Nt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,u)}}function K1(e,o,s=!1){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);let h=0,f=0,i=0;for(let l=0;l<n;l++){const c=Math.random()*2-1;s?(h=.99765*h+c*.099,f=.963*f+c*.2965,i=.57*i+c*1.0526,a[l]=(h+f+i+c*.1848)*.18):a[l]=c}}return t}function Z1(e,o,s){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);for(let h=0;h<n;h++){const f=h/e.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of s){const f=Math.floor((h+r*.0031)*e.sampleRate);f<n&&(a[f]+=.6*(1-h/o))}}return t}class ql{constructor(o){Ne(this,"ctx",null);Ne(this,"master");Ne(this,"dry");Ne(this,"wetIn");Ne(this,"wetOut");Ne(this,"passageSend");Ne(this,"courtSend");Ne(this,"noise");Ne(this,"pink");Ne(this,"cicadas",[]);Ne(this,"pools");Ne(this,"poolGain");Ne(this,"poolPanner");Ne(this,"outside");Ne(this,"nextSong",0);Ne(this,"nextVoice",0);Ne(this,"birds");Ne(this,"whistle");Ne(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=K1(s,3),this.pink=K1(s,6,!0);const n=s.createBiquadFilter();n.type="highpass",n.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(n).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=Z1(s,.75,[.009,.018,.027,.041,.055]);const a=s.createConvolver();a.buffer=Z1(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=s,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,s,n,t=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=t,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=s,a.positionZ.value=n,a}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const f=o.createGain();f.gain.value=.009,h.connect(f).connect(a.gain),h.start(),t.connect(r).connect(a).connect(this.outside)}for(const[t,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const f=o.createGain();f.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/r;const l=o.createGain();l.gain.value=.022,i.connect(l).connect(f.gain);const c=o.createGain();c.gain.value=420,i.connect(c).connect(h.frequency),i.start(),this.loop(this.pink,a).connect(h).connect(f).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,n=[];for(const t of s)n.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&n.push(t);for(const t of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const f=o.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const i=o.createGain();i.gain.value=.5,f.connect(i).connect(h.gain),f.start();const l=o.createGain();l.gain.value=0;const c=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(a).connect(h).connect(l).connect(c),c.connect(this.dry),c.connect(this.wetIn),this.cicadas.push({g:l,p:c,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const n=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(c=>{const u=Math.hypot(o-c.x,s-c.z);return u>5&&u<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let i=n.currentTime+.04;const l=(c,u,p,m,v)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const M=c*(.9+Math.random()*.2);x.frequency.setValueAtTime(u*f,i),x.frequency.exponentialRampToValueAtTime(p*f,i+M*.32),x.frequency.exponentialRampToValueAtTime(m*f,i+M*.86),x.frequency.exponentialRampToValueAtTime(m*f*.92,i+M);const b=n.createGain();b.gain.setValueAtTime(0,i);const y=v*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(y,i+.012),b.gain.exponentialRampToValueAtTime(y*.65,i+M*.62),b.gain.linearRampToValueAtTime(0,i+M),x.connect(b).connect(h),x.start(i),x.stop(i+M),i+=M+.008+Math.random()*.014};if(!t)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),i+=.1;const c=3+Math.floor(Math.random()*4);for(let u=0;u<c;u++){const p=3420-u*95;l(.062,p,p*1.15,p*.75,.012-u*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(o,s,n){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,a=t.createBufferSource();a.buffer=this.noise;const h=t.createBiquadFilter(),f=t.createBiquadFilter(),i=t.createGain(),l=(n?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let c=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,c=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,c=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,c=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,c=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,c=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*l,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+c),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(f).connect(i),i.connect(this.dry),i.connect(this.wetIn),a.start(r,Math.random()*2,c+.02),o==="pebble")for(let u=1;u<3;u++){const p=t.createBufferSource();p.buffer=this.noise;const m=t.createGain();m.gain.setValueAtTime(0,r+u*.025),m.gain.linearRampToValueAtTime(.12*l,r+u*.025+.003),m.gain.exponentialRampToValueAtTime(.001,r+u*.025+.04),p.connect(h),p.connect(m).connect(this.dry),p.start(r+u*.025,Math.random()*2,.05)}}update(o,s,n,t,r,a){if(!this.ctx)return;const h=this.ctx,f=h.listener,i=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,i,.05),f.positionY.setTargetAtTime(s,i,.05),f.positionZ.setTargetAtTime(n,i,.05),f.forwardX.setTargetAtTime(Math.sin(t),i,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(t),i,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((u,p)=>{const m=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));u.g.gain.setTargetAtTime(.019*m*m*(1-.6*r),i,.5)});let l=1/0,c;for(const u of this.pools){const p=Math.hypot(o-u.x,n-u.z);p<l&&(l=p,c=u)}c&&(this.poolPanner.positionX.value=c.x,this.poolPanner.positionZ.value=c.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(o,n)}}const Nr=b0([-100.46,74.56],[45.08,-26.42]),Cl=(e,o)=>J(Nr,e,o),Zl=(e,o)=>ut(Nr,e,o),jl={x0:-125,x1:-46,z0:38,z1:154};function Zs(e,o,s,n,t,r,a){const[h,f]=Cl(n,t);return{id:e,label:o,photo:"IMG_"+s,x:h,z:f,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Qa=[Zs("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Zs("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Zs("E2B","Eva · bench",2727,38.4,0,235,-20),Zs("E2C","Teodoro · inland",2493,0,40,329.6,-15),Zs("E2D","Eva · paving",2732,18.8,0,218,-45),Zs("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[en,J1]=Yr.find(e=>e.id==="jorge").points,Wl=b0([en[0],en[1]],[J1[0]-en[0],J1[1]-en[1]]),Ll=(e,o)=>J(Wl,e,o),Rl={x0:-140,x1:-15,z0:100,z1:198};function Js(e,o,s,n,t,r,a,h){const[f,i]=Ll(n,t);return{id:e,label:o,photo:"IMG_"+s,x:f,z:i,yaw:r,pitch:a,fov:62,note:h}}const tn=[Js("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Js("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Js("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Js("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Js("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Js("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Fl=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Nl=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Vl={x0:-130,x1:49,z0:90,z1:245},on=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Nl,...Fl],z0=e=>document.getElementById(e);function wa(e,o){z0("loader-bar").style.width=Math.round(e*100)+"%",z0("loader-text").textContent=o}function i1(e){const o=z0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",z0("loader").hidden=!0}const Bl=()=>new Promise(e=>requestAnimationFrame(()=>e()));function $l(e,o){if(zo(vo[1],e,o)||zo(vo[2],e,o))return"Calle Elena · covered walkway";if(zo(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";let s="",n=9;for(const t of No){const r=Ts(t,e,o).d;r<n&&(n=r,s=t.name)}return s}async function Ul(){var Re;const e=ec(),o=on.find(B=>{var se;return B.id===((se=e.cam)==null?void 0:se.toUpperCase())}),s=Qa.find(B=>{var se;return B.id===((se=e.cam)==null?void 0:se.toUpperCase())}),n=tn.find(B=>{var se;return B.id===((se=e.cam)==null?void 0:se.toUpperCase())}),t=s?Qa[0]:n?tn[0]:o?on[0]:Kn[0];!s&&!o&&!n&&k2();{const B=new URLSearchParams(location.search);B.get("el")&&(aa.el=Number(B.get("el"))),B.get("az")&&(aa.az=Number(B.get("az")))}ma&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=z0("view"),a=new $1(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:ma&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=$1.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let h;try{h=new yc(r,()=>a.value)}catch(B){i1("WebGL 2 is required. "+B.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){i1("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const f=h.renderer,i=new h1,l=new yi(62,16/9,.05,400);i.add(l),wa(.05,"Lighting the sky");const c=new Ec(f);i.add(c.dome);const u=new Mi(16777215,1);u.castShadow=!0,i.add(u,u.target),h.sun=u;const p=new zi(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),l.add(p,p.target);let m=t.shafts??1;h.viewEV=t.ev??0;let v=D1(a.value.time);const x=()=>{v=D1(a.value.time),u.color.copy(v.colour),u.intensity=$t.uSunIntensity.value,h.sunColor.copy(v.colour).multiplyScalar($t.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*m,h.flare=a.value.time==="midday"?.5:1,S2(u,v.dir,Vs[a.value.quality].shadowSize,s?jl:n?Rl:o&&Vl),f.shadowMap.needsUpdate=!0,c.refreshEnvironment(i);const B=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),se=$t.uSunIntensity.value*Math.pow(B,.6)*.42*(1+.9*$t.uSkyWarm.value);$t.uGroundBounce.value.setRGB(v.colour.r*.4*se,v.colour.g*.26*se,v.colour.b*.17*se)},M=Vs[a.value.quality];h.setQuality(M);const b=()=>Math.min(window.devicePixelRatio||1,2),y=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[B,se]=y();h.fit(B,se,e.w?1:b()),l.aspect=B/se,l.fov=B<se?78:62,l.updateProjectionMatrix()};S(),x(),wa(.15,s?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Bl();const k=s||n||o?null:P2().catch(B=>(console.warn("Miguel banana unavailable",B),null)),T=s?(await Sn(async()=>{const{buildEva:B}=await import("./index-DIbs7PwI.js");return{buildEva:B}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(i):n?(await Sn(async()=>{const{buildJorge:B}=await import("./index-G2FXNvLM.js");return{buildJorge:B}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(i):o?await(await Sn(async()=>{const{buildCoast:B}=await import("./index-DVkP4-wj.js");return{buildCoast:B}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(i):await Il(i,(B,se)=>wa(.15+.7*B,se),M),P=await k;P&&((Re=T.group.getObjectByName("W1"))==null||Re.add(P)),h.setAirBoxes(T.airs),f.shadowMap.needsUpdate=!0;const z=new Dl({walkable:T.walkable,groundY:T.groundY});function D(B=!1){var se;(se=T.sections)!=null&&se.update(z.x,z.z,B)&&(f.shadowMap.needsUpdate=!0)}const H=new ql(T.emitters);H.setEnabled(a.value.sound);const ee=s??n??o??Qi(e.cam),re=(B,se=!0)=>{z.teleport(B.x,B.z,B.yaw,B.pitch,B.y),D(!0);const xe=B.time??"golden";se&&(h.viewEV=B.ev??0);const He=B.sunEl??NaN,nt=B.sunAz??NaN,qe=se?B.warm??0:$t.uSkyWarm.value,ot=!(Object.is(As.el,He)&&Object.is(As.az,nt))||qe!==$t.uSkyWarm.value;if($t.uSkyWarm.value=qe,se&&(m=B.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*m,As.el=He,As.az=nt),se&&(!e.time&&a.value.time!==xe||ot)){e.time||(a.value.time=xe),x();const _e=document.getElementById("s-time");_e&&(_e.value=xe)}if(h.glareWorld=null,h.glareAmt=0,se&&B.glare){z.apply(l,0,0),l.updateMatrixWorld();const Xe=new W(B.glare[0]*2-1,B.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();h.glareWorld=l.position.clone().addScaledVector(Xe,11),h.glareAmt=B.glare[2]}const Ee=z0("compare");Ee.src="photos-ref/"+B.photo+".jpg"};re(ee??t,!!ee),z.apply(l,0,0),wa(.92,"Compiling shaders"),await f.compileAsync(i,l),wa(1,"Ready"),z0("loader").hidden=!0;let Y=e.autostart||!e.hud?"play":"title",he=!!ee&&(!e.hud||e.autostart)&&!e.hud;const me=new Set,we={move:new H0,run:!1,crouch:!1,lookDX:0,lookDY:0};let N=!1,ce=!1;const pe={id:-1,x:0,y:0,cx:0,cy:0},je={id:-1,x:0,y:0};let Ye=!1,_t=0,Ke=0;const Jt=.0022,y0=z0("hud"),g0=z0("panel"),M0=z0("title"),q0=B=>{const se=z0("toast");se.textContent=B,se.classList.add("show"),clearTimeout(q0.h),q0.h=window.setTimeout(()=>se.classList.remove("show"),1800)},A0=B=>{Y=B,M0.hidden=B!=="title",y0.hidden=B==="title"||!e.hud,g0.hidden=B!=="pause",B!=="play"&&document.pointerLockElement&&document.exitPointerLock()};A0(Y);const j0=()=>{Y==="play"&&a.value.sound&&H.start()};window.addEventListener("click",j0),window.addEventListener("pointerdown",j0),window.addEventListener("touchend",j0,{passive:!0});const v0=()=>{if(!(ma||!e.hud))try{const B=r.requestPointerLock();B&&typeof B.catch=="function"&&B.catch(()=>{})}catch{}};z0("explore").addEventListener("click",()=>{he=!1,A0("play"),v0()});const fo=()=>A0("pause");z0("title-gear").addEventListener("click",fo),z0("btn-pause").addEventListener("click",fo),z0("panel-close").addEventListener("click",()=>A0(M0.hidden||Y!=="title"?"play":"title")),z0("btn-resume").addEventListener("click",()=>{A0("play"),v0()}),z0("btn-restart").addEventListener("click",()=>{re(t),A0("play"),v0(),q0(s?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Y==="play"&&!ma&&A0("pause")}),r.addEventListener("click",()=>{Y==="play"&&!document.pointerLockElement&&v0()}),window.addEventListener("keydown",B=>{var se,xe;B.repeat||j0(),me.add(B.code),B.code==="Escape"&&(Y==="pause"?(A0("play"),v0()):Y==="play"&&A0("pause")),Y==="play"&&(B.code==="KeyF"&&!B.shiftKey&&(a.set("flashlight",!a.value.flashlight),q0(a.value.flashlight?"Torch on":"Torch off")),B.code==="KeyF"&&B.shiftKey&&((xe=(se=document.documentElement).requestFullscreen)==null||xe.call(se)),B.code==="KeyG"&&(a.set("bounce",!a.value.bounce),q0(a.value.bounce?"Bounced light on":"Bounced light off")),B.code==="KeyC"&&(N=!N),B.code==="KeyP"&&L0())}),window.addEventListener("keyup",B=>me.delete(B.code)),window.addEventListener("blur",()=>me.clear()),document.addEventListener("mousemove",B=>{Y==="play"&&(document.pointerLockElement===r?(we.lookDX+=B.movementX*Jt,we.lookDY+=B.movementY*Jt):Ye&&(we.lookDX+=(B.clientX-_t)*Jt*1.4,we.lookDY+=(B.clientY-Ke)*Jt*1.4,_t=B.clientX,Ke=B.clientY))}),r.addEventListener("mousedown",B=>{Ye=!0,_t=B.clientX,Ke=B.clientY}),window.addEventListener("mouseup",()=>Ye=!1);const W0=z0("stick"),ro=W0.querySelector("i");W0.addEventListener("touchstart",B=>{const se=B.changedTouches[0],xe=W0.getBoundingClientRect();pe.id=se.identifier,pe.cx=xe.left+xe.width/2,pe.cy=xe.top+xe.height/2,pe.x=(se.clientX-pe.cx)/(xe.width/2),pe.y=(se.clientY-pe.cy)/(xe.height/2),B.preventDefault()},{passive:!1});const Eo=B=>{for(const se of Array.from(B.changedTouches))if(se.identifier===pe.id){const xe=W0.getBoundingClientRect();let He=(se.clientX-pe.cx)/(xe.width/2),nt=(se.clientY-pe.cy)/(xe.height/2);const qe=Math.hypot(He,nt);qe>1&&(He/=qe,nt/=qe),pe.x=He,pe.y=nt,ro.style.transform="translate("+He*34+"px,"+nt*34+"px)"}else se.identifier===je.id&&(we.lookDX+=(se.clientX-je.x)*.0048,we.lookDY+=(se.clientY-je.y)*.0048,je.x=se.clientX,je.y=se.clientY);B.preventDefault()},O0=B=>{for(const se of Array.from(B.changedTouches))se.identifier===pe.id&&(pe.id=-1,pe.x=pe.y=0,ro.style.transform=""),se.identifier===je.id&&(je.id=-1)};r.addEventListener("touchstart",B=>{if(Y!=="play")return;const se=B.changedTouches[0];je.id<0&&(je.id=se.identifier,je.x=se.clientX,je.y=se.clientY),B.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Eo,{passive:!1}),window.addEventListener("touchend",O0),window.addEventListener("touchcancel",O0),z0("btn-crouch").addEventListener("click",()=>N=!N),z0("btn-run").addEventListener("click",()=>{ce=!ce,z0("btn-run").classList.toggle("on",ce)}),z0("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const vt=[["exposure",B=>(B>=0?"+":"")+B.toFixed(1)+" EV"],["bodycam",B=>Math.round(B*100)+"%"],["motion",B=>Math.round(B*100)+"%"],["sharpness",B=>Math.round(B*100)+"%"]];for(const[B,se]of vt){const xe=z0("s-"+B),He=z0("o-"+B);xe.value=String(a.value[B]),He.textContent=se(Number(xe.value)),xe.addEventListener("input",()=>{a.set(B,Number(xe.value)),He.textContent=se(Number(xe.value))})}const s0=z0("s-quality"),w0=()=>s0.querySelectorAll("button").forEach(B=>B.classList.toggle("on",B.dataset.q===a.value.quality));w0(),s0.querySelectorAll("button").forEach(B=>B.addEventListener("click",()=>{const se=B.dataset.q;a.set("quality",se),h.setQuality(Vs[se]),S(),x(),w0(),q0(Vs[se].label)}));const Z0=z0("s-time");Z0.value=a.value.time,Z0.addEventListener("change",()=>{a.set("time",Z0.value),x()});const a0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[B,se]of a0){const xe=z0(B);xe.checked=!!a.value[se],xe.addEventListener("change",()=>a.set(se,xe.checked))}a.on((B,se)=>{for(const[xe,He]of a0)He===se&&(z0(xe).checked=!!B[He]);se==="sound"&&(H.setEnabled(B.sound),B.sound&&H.start())});const Y0=z0("photo-views");for(const B of[...Kn,...on,...tn,...Qa]){const se=document.createElement("button");se.innerHTML="<b>"+B.id+"</b>"+B.label,se.title=B.note+" ("+B.photo+")",se.addEventListener("click",()=>{if(Qa.includes(B)!==!!s||on.includes(B)!==!!o||tn.includes(B)!==!!n){const xe=new URL(location.href);xe.searchParams.set("cam",B.id),location.assign(xe);return}re(B),A0("play"),v0()}),Y0.appendChild(se)}const E0=z0("t-compare");E0.addEventListener("change",()=>z0("compare").hidden=!E0.checked);const L0=()=>{h.render(i,l,{time:performance.now()/1e3,dt:1/60});const B=r.toDataURL("image/jpeg",.92),se=document.createElement("a"),xe=new Date,He=nt=>String(nt).padStart(2,"0");se.download="villacana-"+xe.getFullYear()+"-"+He(xe.getMonth()+1)+"-"+He(xe.getDate())+"T"+He(xe.getHours())+"-"+He(xe.getMinutes())+"-"+He(xe.getSeconds())+".jpg",se.href=B,se.click(),q0("Still saved")};z0("btn-save").addEventListener("click",L0),window.addEventListener("resize",S);let co=performance.now(),Qt=0,F=0,oe=0,ue=0,ge="",Ge=0;const ve={camera:l,pipeline:h,scene:i,store:a,world:T,player:z,frames:0,fps:0,openPanel:fo,goHero:re};window.__pilot=ve;const Pe=B=>{const se=Math.min(.1,(B-co)/1e3);co=B;const xe=B/1e3;$t.uTime.value=xe;const He=a.value;if($t.uBounce.value+=((He.bounce?1:0)-$t.uBounce.value)*Math.min(1,se*6),p.intensity=He.flashlight?14:0,Y==="play"&&!he){const nt=qe=>me.has(qe)?1:0;we.move.set(nt("KeyD")-nt("KeyA")+pe.x,nt("KeyW")+nt("ArrowUp")-nt("KeyS")-nt("ArrowDown")-pe.y),we.lookDX+=(nt("ArrowRight")-nt("ArrowLeft"))*se*1.8,we.run=me.has("ShiftLeft")||me.has("ShiftRight")||ce||Math.hypot(pe.x,pe.y)>.95,we.crouch=N,z.update(se,we,He.motion)}else Y==="title"&&(we.lookDX=Math.sin(xe*.15)*6e-4,we.lookDY=0,we.move.set(0,0),z.update(se,we,He.motion));if(we.lookDX=0,we.lookDY=0,z.apply(l,he?0:He.motion,xe),D(),c.follow(l),H.update(l.position.x,l.position.y,l.position.z,z.yaw,T.coverAt(z.x,z.z),xe),Y==="play"&&e.hud){const nt=s?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":$l(z.x,z.z);nt!==ge&&(ge=nt,Ge=xe,z0("place").textContent=nt),z0("place").style.opacity=xe-Ge<3.5?"1":"0"}T.motes.group.visible=He.shafts,T.motes.bind(u,h.height/(2*Math.tan(l.fov*Math.PI/360))),h.render(i,l,{time:xe,dt:se}),Qt++,ue++,oe+=se,oe>1&&(F=ue/oe,ue=0,oe=0),ve.frames=Qt,ve.fps=Math.round(F),requestAnimationFrame(Pe)};z.onStep=B=>H.step(T.surfaceAt(z.x,z.z),B,we.crouch),requestAnimationFrame(Pe)}Ul().catch(e=>i1(String(e&&e.message?e.message:e)));export{Ot as M,Nr as a,Tl as b,Wl as c,Ll as d,pr as e,Ml as f,bl as g,us as h,Si as i,Zl as l,Te as m,g1 as p,D0 as r,ut as t,ho as x};
