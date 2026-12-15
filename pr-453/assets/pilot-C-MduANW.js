const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-C48iYEoa.js","./asset-Cv7vEIud.js","./RoundedBoxGeometry-G-ZJrSrI.js","./skeleton-DFbt8Vyp.js","./materials-dLYzCJ1r.js","./materials-BaW31OQy.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-D8QKMq7_.js","./junction_lawns-CobQDYWF.js","./index-CBxBwDmz.js","./jorge-lane-DUhSeIR-.js","./pool-levels-B0SnHwL3.js","./index-BpI3KHU2.js","./smooth-path-BfmgghR9.js","./paseo-details-nGlmBZFt.js","./catalog-BNilto_4.js"])))=>i.map(i=>d[i]);
var t1=Object.defineProperty;var o1=(e,o,t)=>o in e?t1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var oe=(e,o,t)=>o1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as vn,a as He,g as uo,l as s1,m as io,c as r0,d as Ea,n as o0,e as Wo,w as Gt,f as F0,G as a1,h as Ys,i as Xs,j as v0,k as e0,o as Ta,s as n1,_ as Es}from"./middle_pool-D8QKMq7_.js";import{V as Rt,C as Te,b as U,D as r1,R as va,H as ws,B as a0,F as ht,O as i1,S as ma,M as je,c as ga,W as mn,L as Fo,d as Mt,e as Jt,U as Ks,f as c1,g as l1,N as f1,h as h1,P as u1,i as d1,j as p1,I as fs,k as v1,l as m1,m as g1,n as w1,o as xs,p as gn,q as wn,r as x1,s as b1,t as l0,G as Bt,u as wa,v as Ca,a as y1,w as B0,x as M1,y as S1,z as xa,A as k1,E as xn,J as Vt,K as co,Q as bs,T as wo,X as bn,Y as rs,Z as Ro,_ as Zs,$ as z1,a0 as ba,a1 as H0,a2 as yn,a3 as Ga,a4 as P1,a5 as A1,a6 as D1,a7 as E1,a8 as T1,a9 as C1}from"./asset-Cv7vEIud.js";import{c as Zt,a as ys,d as qa,b as Ts,e as k0,l as Ra,f as Bo}from"./junction_lawns-CobQDYWF.js";function is(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function g0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],f=t[s][1],p=t[r][0],l=t[r][1];f>o!=l>o&&e<(p-n)*(o-f)/(l-f)+n&&(a=!a)}return a}function Mn(e,o,t,a,s,r){const n=s-t,f=r-a,p=n*n+f*f;let l=p>0?((e-t)*n+(o-a)*f)/p:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(a+l*f))}function G1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,Mn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function q1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function vt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Ye(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function $(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const jo=(e,o,t)=>Math.max(o,Math.min(t,e)),Lt={axis:vn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Qe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:He.end,stoneFrom:He.across[0]}},Ia={along:8*Qe.ramp.pitch-Qe.gate,across:2*Qe.ramp.pitch-(Qe.ramp.crossPhase+1.5*Qe.ramp.pitch)},xe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:_a,apron:Cs,lane:Gs}=Lt,Sn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${_a.along.map(xe)}));
  vec2 d = p - vec2(${_a.origin.map(xe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${xe(Lt.crossing)};
  pitch = apron ? ${xe(Cs.pitch)} : ${xe(Gs.pitch)};
  edge = (apron ? ${xe(Cs.edge)} : ${xe(Gs.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${xe(Lt.slot)} : ${xe(Lt.crossing)}),
              w.y + (apron ? ${xe(Cs.crossPhase)} : ${xe(Gs.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${xe(Lt.slot)}) < ${xe(Lt.slotHalfBand)}
      || abs(w.x-${xe(Lt.crossing)}) < ${xe(Lt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Wa,ramp:R1,porch:Fa}=Qe,I1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${xe(Wa.phase)},0.);
  vec2 landing = (p + vec2(${xe(Ia.along)},${xe(Ia.across)}))
                  * (${xe(Wa.pitch)}/${xe(R1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${xe(Fa.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${xe(Fa.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,_1=`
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
`,O0=vt(Lt.axis.origin,Lt.axis.along),f0=(e,o)=>Ye(O0,e,o),It=(e,o)=>$(O0,e,o),kn=30,W1=vt(Zt.foot,[Zt.toward[0]-Zt.foot[0],Zt.toward[1]-Zt.foot[1]]),ya=e=>$(W1,kn,-e),Ms=f0(...ya(0))[0],po=[[2,.85],[6.4,.95],[Lt.slot,.57],[Lt.crossing,.57],[Ms,.6]];function lo(e){for(let o=1;o<po.length;o++){const[t,a]=po[o-1],[s,r]=po[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function F1(e,o){const[t,a]=f0(e,o);return t>=2&&t<Ms&&Math.abs(a)<1.15?lo(t):void 0}function L1(e,o){const[t,a]=f0(e,o);return t>=2.2&&t<Ms+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function Qs(e,o){const[t,a]=f0(e,o);return t<25.6&&Math.abs(a)<2.3}function j1(e,o){const[t,a]=f0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function N1(e,o){const[t,a]=f0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function hs(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const T0={x:-170.47,z:63.99,turn:-45,soil:.6},Io=93.6,Do=Io-ys.end,$e=-.27,Eo=-ys.across[0],U0=ys.risers.map(e=>Io-e),fo=71.7,Ss=123;function no(e,o){return o<Eo?$e*U0.filter(t=>e>t).length/U0.length:$e*jo((e-Do)/ys.end,0,1)}function V1(e,o){const[t,a]=f0(e,o);if(t>=fo&&t<=Ss&&Math.abs(a)<=.95)return no(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return $e}function U1(e,o){const[t,a]=f0(e,o);return t>=64&&t<Ss-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function qs(e,o){const[t,a]=It(e,o);return{x:t,z:a}}const $1=[[26,-.45,1.5],[29.7,-.45,1.5]],A0=vt(uo.center,uo.forward),w0=(e,o)=>$(A0,e,o),zn=(e,o)=>Ye(A0,e,o),{beds:B1,openings:H1,doorway:Rs,paving:Js}=s1,ea=[...Js.sections,...$1],vo=ea.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=ea[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function La(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=zn(e,o),s=.23;if(t<-7.6||t>ea.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<uo.opening/2-s;const r=vo.find(f=>t<=f.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const Pn=H1.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=vt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),zt=vt([...Qe.origin],[...Qe.along]),bt=Qe.end,To=[0,10,18,20.78,22.212226,23.61,29.5,bt],Nt=e=>-.88552083*Math.max(0,(e-29.5)/(bt-29.5)),d0=(e,o=0)=>$(zt,e,o+Nt(e)),Is=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Qe.gate-Qe.ramp.end)/13.2];function it(e){const o=Math.max(1,To.findIndex(t=>t>=e));return Is[o-1]+(Is[o]-Is[o-1])*(e-To[o-1])/(To[o]-To[o-1])}function ks(e,o){const[t,a]=Ye(zt,e,o);return[t,a-Nt(t)]}function O1(e,o){const[t,a]=ks(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=bt&&Math.abs(a)<=1)return it(t)}function Y1(e,o){const[t,a]=ks(e,o);if(!(t<-.5||t>bt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>bt-.45?.61:.77)}const X1=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>$(zt,s,r)));function K1(e,o){const[t,a]=Ye(zt,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const Z1=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=d0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Q1=[{s:11.45,c:-2.34,y:2.29,nx:-zt.ax,nz:-zt.az},{s:26.68,c:1.04,y:2.03,nx:-zt.cx,nz:-zt.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=$(zt,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Co={x0:-186,x1:-117,z0:10,z1:126},J1={x0:-250,x1:-100,z0:-20,z1:140},er=36.4552,tr=-5.05,[or,sr]=w0(-1.45,0),[ar,nr]=w0(12,.14),ta=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Z1,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...qs(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...qs(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...qs(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:or,z:sr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ar,z:nr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function rr(e){if(!e)return null;const o=e.toUpperCase();return ta.find(t=>t.id===o)??null}const Y0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ho={grain:.019,halo:.032,fringe:0,distort:.103},ja={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function ir(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Y0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const ko=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Oo(){const e=new r1(new Uint16Array(4),1,1,1);return e.format=va,e.type=ws,e.needsUpdate=!0,e}const Ie={uTime:{value:0},uSunDir:{value:new U(0,1,0)},uSunColor:{value:new Te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Te(.8,.6,.4)},uSkyZenith:{value:new Te(.1,.2,.4)},uSkyMid:{value:new Te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Te(1,.5,.2)},uSkyGround:{value:new Te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Oo()},uProbeB:{value:Oo()},uProbeC:{value:Oo()},uProbeD:{value:Oo()},uProbeOrigin:{value:new U(0,0,0)},uProbeSize:{value:new U(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Rt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Rt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Rt(0,0,-100,1))},uGroundBounce:{value:new Te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Rt(0,0,0,0))},uSkyWarm:{value:0}},Ma=new a0;Ma.setAttribute("position",new ht([-1,-1,0,3,-1,0,-1,3,0],3));Ma.setAttribute("uv",new ht([0,0,2,0,0,2],2));const cr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",No=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,lr=new i1(-1,1,1,-1,0,1),An=new ma,Sa=new je(Ma,void 0);Sa.frustumCulled=!1;An.add(Sa);function i0(e,o,t={}){return new ga({vertexShader:cr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function c0(e,o,t){Sa.material=o,e.setRenderTarget(t),e.render(An,lr)}function p0(e,o,t={}){return new mn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ws,format:va,minFilter:Fo,magFilter:Fo,depthBuffer:!1,generateMipmaps:!1,...t})}const fr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${No}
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
}`,hr=`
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
}`;class ur{constructor(o,t){oe(this,"rt");oe(this,"tmp");oe(this,"gtao");oe(this,"blur");oe(this,"frame",0);this.rt=p0(o,t,{type:Ks}),this.tmp=p0(o,t,{type:Ks}),this.gtao=i0(fr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Jt},uProj:{value:new Jt},uRes:{value:new Mt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=i0(hr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Mt(1/o,1/t)},uProjInv:{value:new Jt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,c0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),c0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const dr=`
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
}`,pr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class vr{constructor(o,t){oe(this,"down",[]);oe(this,"up",[]);oe(this,"downMat");oe(this,"upMat");oe(this,"levels",5);this.downMat=i0(dr,{tSrc:{value:null},uTexel:{value:new Mt},uClamp:{value:40}}),this.upMat=i0(pr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Mt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(p0(o/s,t/s)),this.up.push(p0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,f=s;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/f),c0(o,this.downMat,this.down[h]),r=this.down[h].texture,n=this.down[h].width,f=this.down[h].height;let p=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,c0(o,this.upMat,this.up[h]),p=this.up[h].texture,l=this.up[h].width,i=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const mr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${No}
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
}`,gr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${No}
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
}`,wr=`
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
}`;class xr{constructor(o,t){oe(this,"merged");oe(this,"ldr");oe(this,"fxaa");oe(this,"merge");oe(this,"comp");this.merged=p0(o,t,{generateMipmaps:!0,minFilter:c1}),this.ldr=p0(o,t,{type:Ks}),this.fxaa=i0(wr,{tSrc:{value:null},uRes:{value:new Mt(o,t)}}),this.merge=i0(mr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Mt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Rt(0,0,0,0)},uGRes:{value:new Mt(o,t)}}),this.comp=i0(gr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Mt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ho.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ho.halo},uFringe:{value:Ho.fringe},uDistort:{value:Ho.distort},uAutoExp:{value:1},uSunUV:{value:new U},uSunCol:{value:new Te},uFlare:{value:1},uGlare:{value:new U},uWarm:Ie.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,f,p,l){const i=this.merge.uniforms;i.tDepth.value=f??null,p&&(i.uNear.value=p.near,i.uFar.value=p.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,c0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,c0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,c0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const br=`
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
}`;class yr{constructor(){oe(this,"a",p0(1,1));oe(this,"b",p0(1,1));oe(this,"mat");oe(this,"first",1);this.mat=i0(br,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Mt(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=n,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(a,s),this.first=0,c0(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const mt={segments:24,rectangles:8,mats:4,air:4};function mo(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function eo(e){return{value:Array.from({length:e},()=>new Rt(0,0,0,0))}}function Yo(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function Mr(e){const o=Yo(e,"section"),t=new Map;let a=0,s=0,r=0;for(const b of o.values()){t.set(b.id,Yo(b.lanes,b.id+" lane")),Yo(b.rectangles,b.id+" rectangle"),Yo(b.mats,b.id+" mat");for(const x of b.lanes){if(x.pts.length<2)throw Error(`Empty lane ${b.id}/${x.id}`);a+=x.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}mo("lane segments",a,mt.segments),mo("rectangles",s,mt.rectangles),mo("mats",r,mt.mats);const n=eo(mt.segments),f=eo(mt.segments),p=eo(mt.rectangles),l=eo(mt.rectangles),i=eo(mt.rectangles),h=eo(mt.mats),c={value:new Rt(0,0,0,0)};let v=0,d=0,u=0;for(const b of o.values()){const x=t.get(b.id);for(const g of[...x.keys()].sort()){const y=x.get(g);let P=0;for(let A=1;A<y.pts.length;A++){const[z,M]=y.pts[A-1],[D,C]=y.pts[A],F=Math.hypot(D-z,C-M);if(!(F>0&&Number.isFinite(F)&&y.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${A-1}`);n.value[v].set(z,M,D,C),f.value[v++].set(y.hw,y.front,P,y.kind),P+=F}}for(const g of b.rectangles)p.value[d].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),l.value[d].set(g.a0,g.a1,g.c0,g.c1),i.value[d++].set(g.kind,g.y,0,0);for(const g of b.mats)h.value[u].set(g.x,g.z,g.along,g.angle),c.value.setComponent(u++,g.across)}function w(b,x,g){var P,A;const y=(A=(P=t.get(b))==null?void 0:P.get(x))==null?void 0:A.pts;if(!(y!=null&&y[g])||!y[g+1])throw Error(`Missing paving axis ${b}/${x}/${g}`);return{value:new Rt(...y[g],...y[g+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:f,uRectA:p,uRectB:l,uRectC:i,uMatA:h,uMatAcross:c}}}const Sr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${mt.air}]; uniform vec4 uAirB[${mt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${No}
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
  for (int i = 0; i < ${mt.air}; i++) {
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
  for (int i = 0; i < ${mt.air}; i++) {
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
}`;class kr{constructor(o,t,a,s){oe(this,"rt");oe(this,"mat");oe(this,"frame",0);oe(this,"invVP",new Jt);mo("shaft air boxes",s.length,mt.air),this.rt=p0(o,t);const r=Array.from({length:mt.air},()=>new Rt),n=Array.from({length:mt.air},()=>new Rt);s.forEach((f,p)=>{r[p].set(f.cx,f.cz,f.halfLen,f.halfWidth),n[p].set(f.ax,f.az,f.density,f.height)}),this.mat=i0(Sr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Jt},uCam:{value:new U},uSunDir:{value:new U},uSunColor:{value:new Te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const f=s.shadow.map;if(!f)return!1;const p=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),p.tDepth.value=a,p.tShadow.value=f.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(t.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=t.near,p.uFar.value=t.far,p.uGain.value=n,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,c0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const zr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${No}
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
}`;class Pr{constructor(o,t,a){oe(this,"rt");oe(this,"mat");oe(this,"frame",0);this.rt=p0(o,t),this.mat=i0(zr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Jt},uProjInv:{value:new Jt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,c0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Ar=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Dr{constructor(o,t){oe(this,"renderer");oe(this,"sceneRT");oe(this,"width",2);oe(this,"height",2);oe(this,"preset",Y0.balanced);oe(this,"caps");oe(this,"ao",null);oe(this,"shafts",null);oe(this,"ssr",null);oe(this,"bloom");oe(this,"exposure",new yr);oe(this,"comp");oe(this,"debugMat",i0(Ar,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));oe(this,"airs",[]);oe(this,"sun",null);oe(this,"sunColor",new Te(1,1,1));oe(this,"shaftGain",1);oe(this,"flare",1);oe(this,"glareWorld",null);oe(this,"glareAmt",0);oe(this,"glareV",new U);oe(this,"hazeDensity",.03);oe(this,"hazeScale",1.1);oe(this,"preRender",[]);oe(this,"debug",null);oe(this,"fixedExposure",null);oe(this,"viewEV",0);oe(this,"sunUV",new U);oe(this,"sunTmp",new U);oe(this,"camera",null);oe(this,"shaftResV",new Mt(1,1));this.settings=t;const a=new l1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=f1,a.outputColorSpace=h1,a.shadowMap.enabled=!0,a.shadowMap.type=u1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ie.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const f=this.preset.maxPixels,p=Math.min(1,Math.sqrt(f/(r*n)))*s;r=Math.max(2,Math.round(r*p)),n=Math.max(2,Math.round(n*p)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,h,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const r=new d1(o,t);r.type=p1,this.sceneRT=new mn(o,t,{type:ws,format:va,count:2,samples:s,minFilter:Fo,magFilter:Fo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,d]=n(a.gtao==="half"?.5:1);this.ao=new ur(v,d)}(h=this.shafts)==null||h.dispose();const[f,p]=n(a.rayScale);if(this.shafts=new kr(f,p,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,d]=n(a.ssr==="half"?.5:1);this.ssr=new Pr(v,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new vr(o,t),this.comp?this.comp.resize(o,t):this.comp=new xr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Ie.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,t,n,p),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,f,n,p),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,p,l,i,h,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,c0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new U(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),f=new U(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const h of this.preRender)h(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(a,t,r,f),p=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,f,p,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const h0=Math.PI/180;function Er(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*h0,f=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*h0,p=(23.439-4e-7*s)*h0,l=Math.asin(Math.sin(p)*Math.sin(f)),i=Math.atan2(Math.cos(p)*Math.sin(f),Math.cos(f)),c=((280.46061837+360.98564736629*s)%360+t)*h0-i,v=o*h0,d=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),u=Math.asin(d),w=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:u/h0,azimuth:(w/h0%360+360)%360}}function Tr(e){const o=e.elevation*h0,t=e.azimuth*h0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Cr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*h0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Gr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ho={el:NaN,az:NaN},C0={el:NaN,az:NaN};function Na(e){const o=Gr[e],t=Er(new Date(o.when),er,tr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(C0.el)&&Number.isFinite(C0.az)&&(t.elevation=C0.el,t.azimuth=C0.az),Number.isFinite(ho.el)&&(t.elevation=ho.el),Number.isFinite(ho.az)&&(t.azimuth=ho.az);const a=Tr(t),s=new U(a[0],a[1],a[2]).normalize(),r=Cr(e==="golden"?Math.min(t.elevation,Ie.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Te(r[0],r[1],r[2]);return Ie.uSunDir.value.copy(s),Ie.uSunColor.value.copy(n),Ie.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ie.uSkyHorizon.value.setRGB(...o.horizon),Ie.uSkyMid.value.setRGB(...o.mid),Ie.uSkyZenith.value.setRGB(...o.zenith),Ie.uSkyGlow.value.setRGB(...o.glow),Ie.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const qr=`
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
}`,Rr=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Va=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${qr}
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
}`;function Ua(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?Va:Va.replace("layout(location = 1) out highp vec4 gNormal;","");return new ga({vertexShader:Rr,fragmentShader:a,defines:t,uniforms:{uSunDir:Ie.uSunDir,uSunColor:Ie.uSunColor,uSkyHorizon:Ie.uSkyHorizon,uSkyMid:Ie.uSkyMid,uSkyGain:e?Ie.uSkyGain:{value:1},uExpTex:Ie.uExpTex,uSkyZenith:Ie.uSkyZenith,uSkyGlow:Ie.uSkyGlow,uSkyGround:Ie.uSkyGround,uSkyWarm:Ie.uSkyWarm,uDisc:{value:60}},side:w1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ir{constructor(o){oe(this,"dome");oe(this,"cubeRT");oe(this,"cubeCam");oe(this,"capScene",new ma);oe(this,"pmrem");oe(this,"envRT",null);this.renderer=o;const t=new fs(1,3);this.dome=new je(t,Ua(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new je(t,Ua(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new v1(128,{type:ws,generateMipmaps:!1}),this.cubeCam=new m1(.1,10,this.cubeRT),this.pmrem=new g1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Le{constructor(){oe(this,"pos",[]);oe(this,"nor",[]);oe(this,"uv",[]);oe(this,"idx",[]);oe(this,"seeds",[]);oe(this,"seed",0);oe(this,"extra",{});oe(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const p=this.extraSize[f],l=r&&r[f]?r[f]:new Array(p).fill(0);for(let i=0;i<p;i++)this.extra[f].push(l[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,f){const p=$a(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),h=this.vertex(o,p,r,n,f),c=this.vertex(t,p,r+l,n,f),v=this.vertex(a,p,r+l,n+i,f),d=this.vertex(s,p,r,n+i,f);this.tri(h,c,v),this.tri(h,v,d)}quadUV(o,t,a,s,r,n,f,p){const l=$a(o,t,s),i=this.vertex(o,l,r[0],r[1]),h=this.vertex(t,l,n[0],n[1]),c=this.vertex(a,l,f[0],f[1]),v=this.vertex(s,l,p[0],p[1]);this.tri(i,h,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,f,p){const l=-s,i=a,h=r/2,c=n/2,v=(g,y)=>[o+a*g+l*y,t+s*g+i*y],d=v(-h,-c),u=v(h,-c),w=v(h,c),b=v(-h,c),x=(g,y)=>this.quad([g[0],f,g[1]],[y[0],f,y[1]],[y[0],p,y[1]],[g[0],p,g[1]],0,f);x(u,d),x(w,u),x(b,w),x(d,b),this.quad([d[0],p,d[1]],[b[0],p,b[1]],[w[0],p,w[1]],[u[0],p,u[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const f=o.map(c=>new Mt(c[0],c[1])),p=r.map(c=>c.map(v=>new Mt(v[0],v[1]))),l=xs.triangulateShape(f,p),i=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],d=n[c[1]],u=n[c[2]];(d[0]-v[0])*(u[1]-v[1])-(d[1]-v[1])*(u[0]-v[0])<0===a?this.tri(h+c[0],h+c[1],h+c[2]):this.tri(h+c[0],h+c[2],h+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new a0;o.setAttribute("position",new ht(this.pos,3)),o.setAttribute("normal",new ht(this.nor,3)),o.setAttribute("uv",new ht(this.uv,2)),o.setAttribute("aSeed",new ht(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ht(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new gn(this.idx,1):new wn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function $a(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2];let l=s*p-r*f,i=r*n-a*p,h=a*f-s*n;const c=Math.hypot(l,i,h)||1;return l/=c,i/=c,h/=c,[l,i,h]}const _r=`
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
`,Wr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ba=`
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
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.42*sill*inside;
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
      +tileReturn*(9.-6.*jamb)+lip*13.);
    // The deeply shaded side reveals frame bright jambs in IMG_2520.
    // Attenuate reflected light as less of the two portals is visible.
    float reveal = smoothstep(1.64,1.88,across)*(1.-smoothstep(2.16,2.58,across));
    iblIrradiance *= 1.-.56*reveal*wallFacing*inside*(1.-litEnd);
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
  // smaller pots on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    float smallPot = min(min(length(q-vec2(9.55,-.91)),length(q-vec2(10.08,.92))),
                         min(length(q-vec2(11.15,-.93)),length(q-vec2(11.55,.94))));
    float radius = min(largePot,smallPot/.7);
    float contact = (1.-smoothstep(.18,.39,radius))*(1.-smoothstep(.41,.57,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,smallPot));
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
`;function Be(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new x1({...o,clearcoat:1}):new b1(o);return t.shadowSide=l0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Ie.uTime,a.uniforms.uWind=Ie.uWind,a.uniforms.uSunDir=Ie.uSunDir,a.uniforms.uSunColor=Ie.uSunColor,a.uniforms.uBounce=Ie.uBounce,a.uniforms.uProbeOn=Ie.uProbeOn,a.uniforms.uProbeA=Ie.uProbeA,a.uniforms.uProbeB=Ie.uProbeB,a.uniforms.uProbeC=Ie.uProbeC,a.uniforms.uProbeD=Ie.uProbeD,a.uniforms.uProbeOrigin=Ie.uProbeOrigin,a.uniforms.uProbeSize=Ie.uProbeSize,a.uniforms.uPcss=Ie.uPcss,a.uniforms.uFlash=Ie.uFlash,a.uniforms.uCoverA=Ie.uCoverA,a.uniforms.uCoverB=Ie.uCoverB,a.uniforms.uGroundBounce=Ie.uGroundBounce,a.uniforms.uSkyWarm=Ie.uSkyWarm,e.uniforms)for(const n of Object.keys(e.uniforms))a.uniforms[n]=e.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Wr}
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
${_r}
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
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm";s=s.replace("#include <lights_fragment_maps>",r?`#define ELENA_LIME
`+Ba:Ba),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Ze(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function L0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function G(e,o,t){return o+(t-o)*e()}function Ae(e,o,t){const[a,s]=It(e,o);return new U(a,t,s)}const Dt=e=>[e.x,e.y,e.z];function lt(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),f=n.clone().cross(Math.abs(n.y)>.9?new U(1,0,0):new U(0,1,0)).normalize(),p=n.clone().cross(f),l=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(p,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const h=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,d,u]of[[o,a,-1],[t,s,1]]){const w=Dt(n.clone().multiplyScalar(u)),b=e.vertex(Dt(v),w,0,0),x=g=>e.vertex(Dt(v.clone().addScaledVector(g,d)),w,g.dot(f)*d,g.dot(p)*d);e.tri(b,x(u>0?h:c),x(u>0?c:h))}e.quad(Dt(o.clone().addScaledVector(h,a)),Dt(o.clone().addScaledVector(c,a)),Dt(t.clone().addScaledVector(c,s)),Dt(t.clone().addScaledVector(h,s)))}}const S0=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function ka(e,o,t,a){function s(p,l,i){t(p,l,.005,.0015,3);const h=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,d=c%2===0||o>=.75,u=.06+e()*.085,w=.023+e()*.025,b=.035+e()*.086,x=.045+e()*.075,g=h+.18*e();d&&a(p.clone().lerp(l,c/10),v,u,w,b,x,g)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(p,l,i,h,c=0){for(let v=0;v<8;v++){const d=v*2.4+l,u=p.clone().add(S0(d,h*.58,i*(.34+e()*.31)));t(p,u,.017,.006,5);for(let w=0;w<5;w++){const b=d+w*.91-1.82,x=u.clone().add(S0(b,h*(.34+e()*.45),i*(.08+e()*.35)));s(u,x,c)}}}function n(p,l,i,h){t(p,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),d=v.clone().add(S0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,d,.009,.004,4);for(let u=0;u<4;u++)s(d,d.clone().add(S0(u*1.57,.12+e()*.15,e()*.43-.22)),h)}}function f(p,l,i){t(p,l,.133,.085,9);for(const h of i)t(l,h,.078,.051,9);for(let h=0;h<13;h++){const c=i[h%i.length],v=c.clone().add(S0(h*2.4,.23+e()*.23,.04+e()*.2)),d=v.clone().add(S0(h*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,d,.03,.013);for(let u=0;u<12;u++){const w=d.clone().add(S0(u*2.4,.52,e()*.83-.31));t(d,w,.014,.004,4);for(let b=0;b<6;b++)s(w,w.clone().add(S0(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:f}}const Ha=new U(0,1,0),Xo=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function Fr(e,o){const t=new Bt;t.name="W1-planting";let a=Ze(3090);const s=new Le,r=new Le,n=new Le;function f(w,b,x,g,y,P,A,z=2){const M=Xo(b+Math.PI/2,1,0),D=Xo(b,x,y);s.seed=A;const C=M.clone().multiplyScalar(8e-4);let F=[w.clone().sub(C),w,w.clone().add(C)];for(let X=1;X<=z;X++){const N=X/z,j=w.clone().addScaledVector(D,N).addScaledVector(Ha,-P*N*N),B=g*(.035+.965*Math.sin(N*Math.PI)**.64),Z=j.clone().addScaledVector(Ha,-.24*B),ie=[Z.clone().addScaledVector(M,-B),j,Z.clone().addScaledVector(M,B)];for(let R=0;R<2;R++)s.quadUV(Dt(F[R]),Dt(ie[R]),Dt(ie[R+1]),Dt(F[R+1]),[R/2,(X-1)/z],[R/2,N],[(R+1)/2,N],[(R+1)/2,(X-1)/z]);F=ie}}const{climber:p,shrub:l,tree:i}=ka(()=>a(),o,(w,b,x,g,y)=>{if(lt(r,w,b,Math.max(x,.007),Math.max(g,.0035),y),y===5&&w.y<.69)for(let P=1;P<=6;P++)f(w.clone().lerp(b,P/7),P*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,x,g,y,P,A)=>{const z=A>.7?.93:w.y>1.55?1.57:1.17;f(w,b,x*z,g*z,y,P*z,A)});for(let w=11.82;w<25.6;w+=.245+a()*.1)l(Ae(w,-1.31,.678),w,.59+.19*a(),.22);a=Ze(4094428816);for(const[w,b,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=Ae(w,-1.76,.67);for(let y=-2;y<=2;y++){const P=g.clone().lerp(Ae(w+y*.38,-1.68,.69+b),.62),A=Ae(w+y*.43,-1.73+a()*.14,.67+b+a()*.37);p(g,P,A,x)}}a=Ze(3092);for(let w=-3;w<=3;w++)p(Ae(28.25,-1.76,.68),Ae(28.25+w*.18,-1.8,1.46),Ae(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=Ze(3685289768);for(const w of[19.13,23.93,24.33]){const b=Ae(w,-1.4,1.43+a()*.35);lt(r,Ae(w+.09,-1.39,.67),b,.038,.023);for(let x=0;x<23;x++)f(b,x*2.4,.3+a()*.25,.078,.26+a()*.48,.14+x*.04,.735,8)}a=Ze(687629809);const h=Ae(7.5,-2.03,2.36);lt(n,Ae(7.26,-1.85,1.37),h,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,x=h.clone().add(Xo(b,.48,.71-w*.056));lt(r,h,x,.026,.015);for(let g=-8;g<=8;g++)f(x,b+g*.123,.69-.003*g*g,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=Ze(2770714907);for(let w=6.57;w<8.82;w+=.31)l(Ae(w,-1.3,1.38),w,.19,.24,.81);a=Ze(724199201);const c=Ae(11.84,-1.65,1.31);lt(n,Ae(11.82,-1.54,.684),c,.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,x=.63+.15*a(),g=.95-.032*w;let y=c;for(let P=1;P<=20;P++){const A=P/20,z=c.clone().add(Xo(b,x*A,g*A-.38*A*A));if(lt(r,y,z,.009,.007,3),P>=3)for(const M of[-1,1])f(z,b+M*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);y=z}}a=Ze(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Ae(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=Ze(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(Ae(w,-1.43,.68),w,1.39+a()*.38,.29);a=Ze(1925033327);const v=Ae(13.43,2.26,2.57);i(Ae(13.75,2.33,0),v,[Ae(13.04,2.37,3.15),Ae(13.79,2.13,2.96),Ae(13.39,1.76,3.34)]);const d=Be({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=l0;const u=new je(s.build(),d);u.name="W1-garden",u.castShadow=u.receiveShadow=!0,t.add(u);for(const[w,b,x]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const g=new je(b.build(),x);g.name=w,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof je&&w.geometry.dispose();d.dispose()},t}const us=vt(It(0,0),[22.77,45.73]),X0=(e,o=0)=>$(us,e,-o);function D0(e,o){const[t,a]=Ye(us,e,o);return[t,-a]}const E0=e=>.85-.04*jo((e-2)/42,0,1),y0=[1.35,2.8],xo=y0[0]-.38,ds=e=>{const o=jo((1.56-e)/.56,0,1);return y0[0]-(y0[0]-xo)*o*o},Dn=(e,o)=>it(e)-.39*jo((o-1)/4.3,0,1);function Lr(e,o){const[t,a]=D0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=ks(e,o);if(s>=ds(r)&&s<=y0[1]&&r>=1&&r<=5.3)return Dn(s,r);if(s<=0&&Math.abs(r)<=1)return E0(t)}if(a<=1.85||f0(e,o)[0]<=2&&t<2)return E0(t)}}function jr(e,o){const[t,a]=D0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,f]=f0(e,o);return n<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[s,r]=ks(e,o);return s<=.05&&Math.abs(r)<.76||s>ds(r)+.2&&s<y0[1]-.2&&r>.65&&r<5.05}const m0=.5,j0=r0.steps.end+.65;function Nr(e,o){const t=[],a=([j,B],Z)=>[j,Z,B],s=(j,B,Z)=>a($(e,j,B),Z),r=(j,B,Z)=>a($(o,j,B),Z),n=r0.steps.width/2,f=r0.steps.risers[0],p=r0.steps.end,l=io.planter.ring,i=a(l[5],0),h=a(l[4],0),c=a(l[3],0),v=s(f,-n,0),d=s(p,-n,m0),u=s(j0,-n,m0),w=s(j0,n,m0),b=r(He.end,He.across[1],m0),x=r(He.end,1.05,m0),g=[-139.4,m0,99.8],y=[-141.1,0,99.8],P=s(j0+1.6,-n,0),A=(j,B,Z,ie)=>t.push([j,B,Z],[j,Z,ie]);A(v,d,g,i),t.push([i,g,h],[h,g,c]),t.push([c,g,x]),A(d,u,y,g),t.push([u,P,y],[y,x,g]);const z=a(d0(bt,-1),it(bt)),M=34.18,D=a(d0(M,-1),it(M)),C=a(d0(M,-1.45),0);t.push([y,z,x],[y,C,z],[z,C,D]),A(c,x,b,r(.62,He.across[1],0));const F=s(p,n,m0),X=s(j0,1.6,0);A(d,F,w,u),A(u,w,s(j0+1.6,n,0),P),A(F,w,X,s(f,n,0)),t.push([w,X,s(j0+1.6,n,0)]);const N=t.map(([j,B,Z])=>{const ie=B[0]-j[0],R=B[2]-j[2],L=Z[0]-j[0],Q=Z[2]-j[2],me=ie*Q-R*L,Se=B[1]-j[1],ze=Z[1]-j[1],We=(R*ze-Se*Q)/me,Ke=(Se*L-ie*ze)/me,ct=Math.hypot(We,1,Ke),st=[We/ct,1/ct,Ke/ct];return{a:j,b:B,c:Z,dx:ie,dz:R,ex:L,ez:Q,det:me,normal:st}});return{height(j,B){if(!(j<-146||j>-135||B<87||B>102))for(const{a:Z,b:ie,c:R,dx:L,dz:Q,ex:me,ez:Se,det:ze}of N){const We=((j-Z[0])*Se-(B-Z[2])*me)/ze,Ke=((B-Z[2])*L-(j-Z[0])*Q)/ze;if(We>=-1e-8&&Ke>=-1e-8&&We+Ke<=1+1e-8)return(1-We-Ke)*Z[1]+We*ie[1]+Ke*R[1]}},draw(j){for(const{a:B,b:Z,c:ie,det:R,normal:L}of N){const Q=me=>j.vertex(me,L,me[0],me[2]);j.tri(Q(B),Q(R<0?Z:ie),Q(R<0?ie:Z))}}}}const _s=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Vr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ur=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],$r=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],En=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Br=Vr;function Oa(e){const[o,t,a,s]=q1(e);return(r,n,f=0)=>{if(r<o-f||r>a+f||n<t-f||n>s+f)return!1;if(g0(r,n,e))return!0;if(f>0){for(let p=0,l=e.length-1;p<e.length;l=p++)if(Mn(r,n,...e[l],...e[p])<f)return!0}return!1}}function Tn(e){const o=e.water,t=xs.area(o.map(([s,r])=>new Mt(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[f,p]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return f===s&&p===r||l===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:Oa(a),apron:Oa(e.deck)}}const zs=Tn({id:"north",centre:[-176.66,20.09],water:Br,deck:Ur,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ps=Tn({id:"middle",centre:[-128.57,91.95],water:$r,deck:En,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Hr=zs.wet,Or=Ps.wet;function oa(e,o){return zs.apron(e,o)||Ps.apron(e,o)}function Cn(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function Yr(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=Cn(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let Ws;const Gn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function qn(){if(Ws)return Ws;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=Cn(o);for(const[n,f,p,l]of[[0,-189,8,zs],[1024,-141,80,Ps]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-f*t,-p*t),o.lineJoin="round",!n){const i=Ea.surfaces.find(h=>h.id==="north-pool-lawn");a(i.outline,"#004000");for(const h of Ea.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const c of h.lines??[]){o.beginPath();for(const[v,d]of c)o.lineTo(v,d);s(h.width,"#400000")}}}Yr(o,l),o.restore()}const r=new wa(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Fo,Ws=r,r}const[Fs,Ya]=o0.gateway.points,Go=vt(o0.lane.from,[o0.lane.to[0]-o0.lane.from[0],o0.lane.to[1]-o0.lane.from[1]]),_o=vt(Fs,[Ya[0]-Fs[0],Ya[1]-Fs[1]]),Rn=-Ye(_o,Go.ox,Go.oz)[1]/(_o.cx*Go.ax+_o.cz*Go.az),St=vt($(Go,Rn,0),[_o.cx,_o.cz]),yt=vt(Zt.foot,[Zt.toward[0]-Zt.foot[0],Zt.toward[1]-Zt.foot[1]]),Ve=.6,qt=Zt.end,R0=Zt.risers,{foot:Ls,toward:Xa}=r0.steps,Vo=vt(Ls,[Xa[0]-Ls[0],Xa[1]-Ls[1]]),Xt=vt(Wo.axis.origin,Wo.axis.along),za={id:"elena-south",name:"Calle Elena (south)",pts:[Wo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},$t=vt(He.foot,[He.toward[0]-He.foot[0],He.toward[1]-He.foot[1]]),In=Nr(Vo,$t),Pa=15.8,go=[-154.45,99.4],ps=$($t,Pa,0),dt=vt(go,[ps[0]-go[0],ps[1]-go[1]]),jt=Math.hypot(ps[0]-go[0],ps[1]-go[1]),_n={id:"eva-west",name:"Calle Eva",pts:[za.pts[3],He.foot,$($t,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Wn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],go],hw:.85,front:2.3,walk:[0,99],kind:2},s0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[o0.lane.from,o0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},za,Wn,_n],be=vt(Gt.frame.origin,Gt.frame.along),Ft=Gt.frame.length,Ee=Gt.frame.halfWidth,we=Gt.level.rise,x0=we+2.65,u0=.087,Lo=.94,Q0=.94,bo=Gt.doors.map(e=>{const o=Math.max(e.along,Gt.level.rampLength+Q0+.26+e.width/2),t=e.width/2+.26+Q0/2;return{...e,along:o,bays:[o-t,o+t]}});function sa(e,o,t=0){return Math.abs(o)<=Ee+Lo-t&&bo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<Q0/2-t))}const Ko=F0.points.map(([e,o])=>Ye(be,e,o)),pt={a0:Ft,a1:(Ko[0][0]+Ko[1][0])/2,hw:Math.abs(Ko[0][1]-Ko[1][1])/2},Xr={a0:-1.6},Pt={a0:pt.a1,a1:pt.a1+5,hw:1.7,path:.95},xt=vt([-170.75,68.45],[.3,.954]),Yt=1.15,Ct=7.4,rt=1.45,t0=Ve+2.85,aa=[-176.66,20.09],na=[-128.57,91.95],Kr=-.16,Fe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Tt=[{id:"walk-apron",f:be,a0:Xr.a0,a1:.02,c0:-Ee,c1:Ee,kind:1,y:0},{id:"walkway",f:be,a0:0,a1:Ft,c0:-Ee,c1:Ee,kind:2,y:we},{id:"walk-court",f:be,a0:pt.a0,a1:pt.a1,c0:-pt.hw,c1:pt.hw,kind:2,y:we},{id:"miguel",f:xt,a0:0,a1:Ct,c0:-rt,c1:rt,kind:2,y:Ve},{id:"junction",f:vt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:be,a0:Pt.a0,a1:Pt.a1-.5,c0:-.95,c1:Pt.path,kind:1,y:we},{id:"miguel-return",f:dt,a0:-.25,a1:jt,c0:-1.27,c1:1.27,kind:2,y:Ve}];function Zr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Gt.level;return o>t[0]?Math.min(1,e/a)*we:we*s.filter(r=>e>=r).length/s.length}function Qr(e,o){return e<0?0:e>=He.end?.5+(Ve-.5)*Math.min(1,(e-He.end)/(Pa-He.end)):o>=He.across[0]&&o<=He.across[1]?.5*He.risers.filter(t=>e>=t).length/He.risers.length:.5*e/He.end}function Fn(e,o){const t=V1(e,o);if(t!==void 0)return t;const a=F1(e,o);if(a!==void 0)return a;const s=O1(e,o);if(s!==void 0)return s;const r=Lr(e,o);if(r!==void 0)return r;const[n,f]=Ye(be,e,o);if(n>=0&&n<=Ft&&Math.abs(f)<=Ee)return Zr(n,f);if(sa(n,f))return we+u0;if(n>Ft&&n<=pt.a1&&Math.abs(f)<=pt.hw||n>pt.a1&&n<=Pt.a1+.3&&Math.abs(f)<=Pt.hw+.3)return we;const[p,l]=Ye(Vo,e,o);if(p>=0&&p<=r0.steps.end&&Math.abs(l)<=r0.steps.width/2)return m0*r0.steps.risers.filter(g=>p>=g).length/r0.steps.count;const i=In.height(e,o);if(i!==void 0)return i;const[h,c]=Ye(yt,e,o);if(h>0&&Math.abs(c)<2.2)return h>=qt?Ve:c>=Zt.across[0]?Ve*R0.filter(g=>h>=g).length/R0.length:Ve*h/qt;const[v,d]=Ye($t,e,o);if(v>=0&&v<Pa+1.1&&Math.abs(d)<1.1)return Qr(v,d);const[u,w]=Ye(dt,e,o);if(u>-.5&&u<=jt&&Math.abs(w)<1.4)return Ve;const[b,x]=Ye(xt,e,o);return b>-1&&b<Ct+1&&Math.abs(x)<2||I0(Wn,e,o).d<2?Ve:0}function I0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],f=e.pts[r+1],p=f[0]-n[0],l=f[1]-n[1],i=Math.hypot(p,l);let h=((o-n[0])*p+(t-n[1])*l)/(i*i);h=Math.max(0,Math.min(1,h));const c=n[0]+p*h,v=n[1]+l*h,d=Math.hypot(o-c,t-v);d<a.d&&(a={d,s:s+h*i,side:Math.sign(p*(t-n[1])-l*(o-n[0]))}),s+=i}return a}function Wt(e,o,t,a=0){const[s,r]=Ye(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function kt(e,o,t,a,s){return[$(e,o,a),$(e,t,a),$(e,t,s),$(e,o,s)]}function Jr(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],f=r[1]-s[1],p=Math.hypot(n,f),l=n/p,i=f/p,h=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+h,s[1]-i*v+c],[r[0]+l*v+h,r[1]+i*v+c],[r[0]+l*v-h,r[1]+i*v-c],[s[0]-l*v-h,s[1]-i*v-c]]),a>0){const d=[];for(let u=0;u<16;u++){const w=u/16*Math.PI*2;d.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(d)}}return t}function Qt(e,o,t,a){const s=o.map(([r,n,f])=>[r,a??n-t,f]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function vs(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let h=1;h<=t;h++){const c=o[h-1],v=o[h];for(let d=0;d<4;d++){const u=(d+1)%4;e.quad(c[d],c[u],v[u],v[d])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[f,p,l,i]=o[t];e.quad(f,p,l,i)}function Ka(e,o){vs(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function ra(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((h,c)=>{const v=h[0],d=h.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(h=h.slice(0,-1));const u=is(h);if(!u)throw Error("Empty wall contour");return u>0==(c===0)?h:[...h].reverse()}),f=([h,c],v)=>{const[d,u]=$(o,h,v);return[d,c,u]},p=n.map(h=>h.map(([c,v])=>new Mt(c,v))),l=xs.triangulateShape(p[0],p.slice(1)),i=n.flat();for(const h of[-1,1]){const c=e.vertexCount,v=[o.cx*h,0,o.cz*h];for(const d of i)e.vertex(f(d,h<0?t:a),v,...d);for(const[d,u,w]of l)h>0?e.tri(c+d,c+u,c+w):e.tri(c+d,c+w,c+u)}for(const h of n)h.forEach((c,v)=>{const d=h[(v+1)%h.length];e.quad(f(c,t),f(d,t),f(d,a),f(c,a))})}const ei=()=>Be({key:"eva-mat",surface:`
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
}`}),ti=()=>Be({key:"eva-cover",surface:`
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
}`});function Ln(e,o,t){const a=Ze(2708),s=e(Be({key:"eva-leaf",params:{side:l0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new U(0,1,0),f=M=>M.toArray();function p(M,D,C,F=C*.65){F=Math.max(F,.0035);const X=D.clone().sub(M).normalize(),N=X.clone().cross(Math.abs(X.y)>.96?new U(1,0,0):n).normalize(),j=X.clone().cross(N),B=C>.036?8:3;let Z=M.clone().addScaledVector(N,C),ie=D.clone().addScaledVector(N,F);for(let R=1;R<=B;R++){const L=Math.PI*2*R/B,Q=N.clone().multiplyScalar(Math.cos(L)).addScaledVector(j,Math.sin(L)),me=M.clone().addScaledVector(Q,C),Se=D.clone().addScaledVector(Q,F);r.quad(f(Z),f(me),f(Se),f(ie)),C>.024&&(r.quad(f(M),f(me),f(me),f(Z)),r.quad(f(D),f(ie),f(ie),f(Se))),Z=me,ie=Se}}function l(M,D,C,F,X,N=0,j=a,B=1){if(C<.001)return;const Z=Math.cos(D),ie=Math.sin(D),R=M.clone().add(new U(Z*C,F,ie*C*B)),L=M.clone().lerp(R,.49);L.y+=C*.21,s.seed=N+j();for(const Q of[-1,1]){const me=L.clone().add(new U(ie*X*Q,-X*.38,-Z*X*Q*B)),Se=M.clone().lerp(R,.81).add(new U(ie*X*Q*.66,C*.08,-Z*X*Q*B*.66));s.quadUV(f(M),f(me),f(Se),f(R),[.5,0],[.5+Q*.5,.48],[.5+Q*.33,.81],[.5,1])}}function i(M,D,C,F=0,X=1){const N=a()*6;for(let j=0;j<C;j++){const B=D*(.51+.6*a());l(M,N+j*2.4,B,B*(a()*1.9-.96),B*(F?.43:.24),F,a,X)}}function h(M,D,C,F,X=0){const N=r.idx.length,j=s.idx.length;for(let B=0;B<F*(.55+t*.45);B++){const Z=B*2.4,ie=C*Math.sqrt(a()),R=M.clone().add(new U(Math.cos(Z)*ie,D*(.5+a()*.51),Math.sin(Z)*ie));p(M,R,.009,.003);for(let L=1;L<=3;L++)i(M.clone().lerp(R,L/3),.089+C*.13,6);X&&a()<.23&&i(R,.048,7,X)}M.x>xo-C-.12&&M.x<y0[1]+C+.12&&M.z>1&&(r.idx.length=N,s.idx.length=j)}for(const[M,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let C=M;C<D;C+=.14)h(new U(C,it(C)+.05,1.31),.35+a()*.059,.137,9);for(let C=M+.51;C<D;C+=1.26+a()*.75)h(new U(C,it(C)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[M,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let C=M;C<D;C+=.26)h(new U(C,M>32?.66:it(M)+.26,M>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(M,D,C,F,X){const N=M.clone().add(new U(Math.cos(D)*C,C*(.31+a()),Math.sin(D)*C));if(M.x<22?(F===3&&(N.y+=.76*C),N.z=Math.max(-1.24,Math.min(N.y<2.98?-.99:.72,N.z))):N.z=Math.max(-3.19,Math.min(-2.28,N.z)),X>.035){const j=M.clone().lerp(N,.43);j.y-=.09*C,j.x+=.11*C*Math.sin(D),p(M,j,X,X*.83),p(j,N,X*.83,X*.64)}else p(M,N,X,X*.64);if(F)for(let j=0;j<3;j++)c(N,D+j*2.1+a(),C*.66,F-1,X*.56);else{const j=M.x<22?.315:.263;for(let B=0;B<4;B++)i(M.clone().lerp(N,.25*(B+1)),j,9)}}const v=new U(31.47,.82,-3.05),d=e(o.pot);for(let M=0;M<20;M++){const D=(C,F,X)=>[v.x+Math.cos(C*Math.PI/10)*F,X,v.z+Math.sin(C*Math.PI/10)*F];d.quad(D(M,.18,.82),D(M,.265,1.24),D(M+1,.265,1.24),D(M+1,.18,.82)),d.quad(D(M,.27,1.19),D(M,.27,1.26),D(M+1,.27,1.26),D(M+1,.27,1.19)),e(o.soil).quad(D(M,0,1.24),D(M+1,.27,1.24),D(M+1,.27,1.24),D(M,.27,1.24))}const u=new U(31.31,2.14,-2.91);p(v,u,.042);for(let M=0;M<8;M++)c(u,M*2.4,.23+.03*M,1,.018);h(new U(31.47,1.21,-3.05),.32,.21,14);const w=new U(17.34,.87,-1.31),b=new U(17.04,2.73,-1.03),x=new U(17.37,1.63,-1.26),g=[[w,.135],[w.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(b,.22),.099],[b,.078]];for(let M=0;M<12;M++){let D=function(C,F){const[X,N]=g[C],j=F*Math.PI/6;return f(X.clone().add(new U(Math.cos(j)*N,0,Math.sin(j)*N)))};for(let C=1;C<g.length;C++)r.quad(D(C-1,M),D(C,M),D(C,M+1),D(C-1,M+1));r.quad(f(b),D(4,M+1),D(4,M+1),D(4,M))}for(const M of[-1,1]){const D=x.clone().lerp(b,M<0?.39:.68),C=D.clone().add(new U(M*.24,.32,.055)),F=C.clone().add(new U(M*.46,.43,.19));p(D,C,.069,.054),p(C,F,.057,.039),c(F,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)c(b,M*2.4,.32+a()*.2,2,.028);for(let M=0;M<6;M++)c(b,M*1.04,.73+a()*.36,3,.081);for(let M=0;M<5;M++){const D=new U(8.97+a()*.77,.83,-2.98+a()*.5),C=D.clone().add(new U(a()*.48-.24,1.1+a(),a()*.54-.27));p(D,C,.094,.063);for(let F=0;F<9;F++){const X=.5+M*.82+F*Math.PI+.24*a(),N=C.clone().add(new U(Math.cos(X)*a()*.83,.32+a()*.76,Math.sin(X)*a()*.87));p(C,N,.03,.015);const j=.29+a()*.73,B=.53+a()*.91,Z=.213+a()*.14;s.seed=.18+a()*.77;const ie=Math.cos(X),R=Math.sin(X);for(const L of[-1,1]){let Q=N,me=N.clone().add(new U(R*.005*L,0,-ie*.005*L));for(let Se=1;Se<=9;Se++){const ze=Se/9,We=Z*Math.pow(Math.sin(Math.PI*ze),.56),Ke=.24*Math.sin(ze*Math.PI),ct=N.clone().add(new U(ie*j*ze,B*ze+Ke,R*j*ze)),st=ct.clone().add(new U(R*We*L,-We*(.35+.27*Math.sin(ze*11+M)),-ie*We*L)),Oe=(Se-1)/9;if(Se===1||Se===9||(F+3*M+Se*2+L)%13!==0)s.quadUV(f(Q),f(ct),f(st),f(me),[.5,Oe],[.5,ze],[.5+.5*L,ze],[.5+.5*L,Oe]);else{const Je=me.clone().lerp(st,.8);s.quadUV(f(Q),f(ct),f(Je),f(me),[.5,Oe],[.5,ze],[.5+.5*L,ze],[.5+.5*L,Oe])}Q=ct,me=st}}}}const y=Ze(2706);function P(M){let D=M;const C=3+Math.floor(y()*5);for(let F=0;F<C;F++){const X=D.clone().add(new U(y()*.13-.065,-.108,-.027));p(D,X,.008,.006);for(let N=0;N<6;N++){const j=.086+y()*.105;l(X,N*2.4+F,j,j*(y()-.72),j*.32,0,y)}D=X}}function A(M,D,C,F,X=1){const N=(B,Z,ie,R=0)=>i(B,Z,ie,R,X),j=M.clone().lerp(D,.68);M.x>33&&j.set(34.25,2.98,-2.12),j.x-=.16,p(M,j,.032),p(j,D,.024);for(let B=0;B<6;B++){const Z=.28+.12*B,ie=M.clone().lerp(j,Z),R=B%2?1:-1,L=ie.clone().add(new U((.09+a()*.21)*R,.21+a()*.19,(M.z>0?-.06:.06)*X));for(let Q=1;Q<=3;Q++){const me=ie.clone().lerp(L,Q/4),Se=me.clone().add(new U(R*(.06+.17*a()),a()*.29-.095,(M.z>0?-1:1)*.085*X));p(me,Se,.005,.002),N(Se,.165,6),F&&B>2&&a()<.42&&N(Se,.065,6,F)}p(ie,L,.009),N(L,.177,9),N(ie,.126,6)}for(const B of[-1,1]){let Z=D;for(let ie=1;ie<=12;ie++){const R=D.clone().addScaledVector(C,ie*B/12);R.y+=.13*Math.sin(ie*.75)+.16*Math.sin(ie*.49+M.x)-.095*a(),p(Z,R,.014),R.z>3&&R.x>7.45&&R.x<14.2&&ie%2===0&&P(R);for(let L=0;L<6;L++){const Q=R.clone().add(new U(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*X));p(R,Q,.004),N(Q,.194,8),N(R.clone().lerp(Q,.49),.154,5),F&&a()<.71&&N(Q,.099,9,F)}Z=R}}}for(const[M,D,C]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new U(M,it(M),D),new U(M,it(M)+2.06,D-.04),new U(M===16.63?1.34:M===22?1.02:1.81,0,0),C);A(new U(27.6,.94,.94),new U(27.6,2.78,.935),new U(.78,0,0),1,.165),A(new U(28.87,.86,-1.22),new U(28.68,3.68,-1.19),new U(1.49,0,0),1),A(new U(33.73,.66,-2.05),new U(34.33,3.38,-.89),new U(0,0,1.32),1),A(new U(11.27,.77,-5.43),new U(11.24,2.67,-4.58),new U(0,0,1.68),1),A(new U(24.05,.63,1.69),new U(24.09,2.74,2.16),new U(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const D=new U(M,.68,-2.03);for(let C=0;C<13;C++)l(D,C*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const D=new U(M,it(16.3)+.295,-1.13);for(let C=0;C<9;C++)l(D,C*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const M of[18.52,20.86]){const D=new U(M,.65,4.1);p(D,D.clone().addScaledVector(n,2.54),.048);for(let C=0;C<10;C++)h(D.clone().addScaledVector(n,.236*C),.36,C>7?.12:.23,13)}const z=new U(17.86,3.17,3.82);p(new U(18,.65,3.82),z,.103,.082);for(let M=0;M<14;M++){const D=M*2.4,C=Math.cos(D),F=Math.sin(D);let X=z;for(let N=1;N<=17;N++){const j=N/17,B=z.clone().add(new U(C*j*1.43,2.37*j-(1.1+M*.128)*j*j,F*j*1.43));p(X,B,.013*(1-j*.8));for(const Z of[-1,1])l(B,D+Z*1.24,.38*Math.sin(Math.PI*j)+.04,-.215*j,.032);X=B}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new U(M,it(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)h(new U(M,it(M)+.05,1.47+D*.125),.25+a()*.13,.092,7)}const oi=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    shade += 0.24 * smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four court pots.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(vec2(min(d.x,d.y),abs(lp.y)-0.93));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.46 * (1.0 - smoothstep(0.08,0.29,small));
      shade += 0.25 * smoothstep(1.57,1.65,abs(lp.y));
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
`,[si,Zo]=vo,ai=`
  vec2 offsetMP=wp.xz-vec2(${xe(A0.ox)},${xe(A0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${xe(A0.ax)},${xe(A0.az)})),
               dot(offsetMP,vec2(${xe(A0.cx)},${xe(A0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${xe(uo.paving.along[0])} && mp.x<${xe(vo[0].a)} &&
       mp.y>=${xe(uo.paving.across[0])} && mp.y<=${xe(uo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${vo.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${xe(e)} && mp.x<${xe(o)}) bounds=mix(vec2(${xe(t)},${xe(s)}),vec2(${xe(a)},${xe(r)}),(mp.x-${xe(e)})/${xe(o-e)});`).join("")}
    bool apron=mp.x>=${xe(Rs.along[0])} && mp.x<${xe(Rs.along[1])} && mp.y<${xe(Rs.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${xe(Js.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${xe(Zo.a)} && mp.x<${xe(Zo.b)})
        right=mix(${xe(si.s)},right,smoothstep(${xe(Zo.a)},${xe(Zo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${xe(Js.columns)}*pitch/(right-bounds.x),mp.x-${xe(vo[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,ni=new Rt(be.ox,be.oz,be.ax,be.az),jn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Za(e=new Te(1,1,1),o="stucco"){return Be({key:o,uniforms:{uTint:{value:e},uWalkF:{value:ni},uStains:Ie.uStains},surface:jn+`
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
}`})}function ri(){return Be({key:"painted",surface:jn+`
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
  return s;
}`})}const Nn=`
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
`;function ii(e){return Be({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:qn()}},surface:Nn+Sn+_1+`
uniform vec4 uLaneA[${mt.segments}]; uniform vec4 uLaneB[${mt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${mt.rectangles}]; uniform vec4 uRectB[${mt.rectangles}]; uniform vec4 uRectC[${mt.rectangles}];
uniform vec4 uMatA[${mt.mats}];
${Gn}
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
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${mt.segments}; i++) {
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
  for (int i = 0; i < ${mt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${xe(be.ox)},${xe(be.oz)})) < 0.01;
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
    kind=eva.x<${xe(Qe.ramp.end)} && eva.y>=${xe(Qe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${xe(Qe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${xe(Lt.miguelInset)};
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
    float pitch = upperEva ? ${xe(Qe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${xe(Lt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${xe(Lt.aggregate)} : 0.115;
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
    if(foot && abs(verge.x)<.074 && verge.y> -1.055 && verge.y<.75) {
      float rib=abs(fract(verge.y/.031)-.5);
      float slot=(1.-smoothstep(.23,.34,rib))*(1.-smoothstep(.048,.057,abs(verge.x)));
      slot=mix(.42,slot,resolved(.04));
      float rim=smoothstep(.056,.061,abs(verge.x))*(1.-smoothstep(.065,.072,abs(verge.x)));
      float seam=1.-smoothstep(.001,.004,abs(fract(verge.y/.465)-.5)*.465);
      c=vec3(.17,.102,.074)*(.68+.55*grit+.65*rim)*(1.-.94*slot)*(1.-.8*seam);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      c+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      rough=.74;
      h=-.001-.002*slot;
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
  for (int i = 0; i < ${mt.mats}; i++) {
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
  ${oi}
  ${ai}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function ci(e="terracotta"){return Be({key:e,surface:Nn+`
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
}`})}function li(){return Be({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function fi(){return Be({key:"roof",surface:`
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
}`})}function Qo(e=new Te(.28,.14,.07),o="timber"){return Be({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${xe(we+u0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ia(e,o){return Be({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function hi(){return Be({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function ui(){const e=Be({key:"awning",surface:`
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
}`});return e.side=l0,e}function js(e="leaves",o=.55){const t=Be({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  s.height = vein * 0.0004;
  return s;
}`});return t.side=l0,t}function ca(e=new Te(.2,.15,.11),o="bark"){return Be({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function di(){return Be({key:"pot",surface:`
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
}`})}function ms(e=null,o=new Te(.78,.78,.74),t="ceramic"){return Be({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function pi(){return Be({key:"coping",surface:`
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
}`})}function vi(){return Be({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function mi(){return Be({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function gi(){return Be({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function wi({centre:e,depths:o,steps:t}){return Be({key:"water",uniforms:{uBasin:{value:new Rt(...e,...o)},uFlight:{value:t?new Rt(...t.start,...t.forward):new Rt},uBend:{value:new U(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function xi(){return Be({key:"pooltile",physical:!0,surface:`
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
}`})}function Qa(e=6){return Be({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function bi(){const e=Be({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=l0,e}function to(e,o){return Be({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function yi(){return Be({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${xe(be.ox)},${xe(be.oz)});
  vec2 axis = vec2(${xe(be.ax)},${xe(be.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${xe(bo.find(e=>e.side>0).bays[1])}
                          : ${xe(bo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${xe(Ee+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${xe(we+u0+.019)}) < .002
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
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function Mi(){return Be({key:"soilmound",surface:`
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
}`})}function Si(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),vs(o(a),Array.from({length:25},(i,h)=>{const c=-5.22+h*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const h=-5.074+i*.079;t(r,11.51,11.55,h,h+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let h=0;h<24;h++)t(r,11.592,11.633,i-.48,i+.48,4.11+h*.066,4.161+h*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,h,c,v,d,u,w){const b=i-c/2,x=i+c/2,g=(A,z,M,D,C,F,X)=>t(A,z,M,h+(u>0?D:-C),h+(u>0?C:-D),v+F,v+X),y=w==="gate";y||g(e.glass,b,x,0,.035,0,d);for(const A of[b-.06,x])g(a,A,A+.06,-.012,y?.11:.122,-.04,d+.065);if(g(a,b-.09,x+.09,0,.11,d,d+.085),g(e.terracotta,b-.08,x+.08,0,.14,-.04,0),w==="grille"){for(let A=b;A<=x;A+=.106)g(s,A,A+.016,.118,.134,0,d);for(const A of[0,.19,d*.53,d-.18,d-.025])g(s,b,x,.104,.126,A,A+.024);for(const A of[b,x-.032])g(s,A,A+.032,.035,.14,0,d);g(r,i-.024,i+.024,.034,.06,0,d);return}const P=Math.ceil(c/.088);for(let A=0;A<P;A++){const z=b+A*c/P;g(A%5===1?e.timberBench:r,z,z+c/P-.003,.034,.063,.01,d)}for(const A of[b,i-.024,x-.048])g(r,A,A+.048,.06,.081,0,d);if(y){for(const A of[.01,d-.13])g(r,b,x,.064,.085,A,A+.112);g(e.brass,x-.14,x-.084,.064,.108,.89,1.04),g(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let A=.07;A<d-.06;A+=.06)g(r,b+.04,x-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,h,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,h,c,1.58,1.55,1,"grille");for(const[i,h,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,h,c,4.19,1.56,1,"shutter");for(const[i,h]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,h,1.38,4.05,1.63,-1,"shutter");for(const[i,h,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,h,c-.22,c+.108,6.18,6.36),t(a,i,h,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const h=i<31;t(a,h?i-.03:32,h?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,h?i:32,h?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}vs(o(a),Array.from({length:43},(i,h)=>{const c=Math.cos(Math.PI*(1-h/42)),v=30.845+1.155*c,d=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,d,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,d,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,h]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,h,.947,1.08,.41,.91),t(a,i,h,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const h of[-1.44,-1.226])t(s,i,i+.02,h,h+.02,2.58,2.89);const f=ia(new Te(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const p=ti();p.name="cast-lid";const l=o(p);for(let i=0;i<48;i++){let h=function(d,u){const w=29.99+Math.cos(d)*.192;return[w,it(w)+u,-.63+Math.sin(d)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const d of[1,-1]){const u=d>0?.004:-.01,w=[0,d,0],b=l.vertex([29.99,it(29.99)+u,-.63],w,0,0),x=g=>l.vertex(h(g,u),w,.192*Math.cos(g),.192*Math.sin(g));l.tri(b,x(d>0?v:c),x(d>0?c:v))}l.quad(h(c,-.01),h(c,.004),h(v,.004),h(v,-.01))}for(const[i,h,c]of[[0,9.79,-1.06],[0,xo,1.06],[y0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<h;v+=.54){const d=Math.min(h,v+.54);t(a,v,d,c-.06,c+.06,.21,it(v)+.114),t(a,v,d,c-.049,c+.049,it(v)+.112,it(v)+.124)}for(const i of[.45,26.08]){const h=it(i);for(let c=0;c<57;c++)t(f,i-.055,i+.055,-1+c*.035,-.982+c*.035,h-.004,h+.007);for(const c of[i-.066,i+.055])t(f,c,c+.011,-1,1,h-.008,h+.008)}for(const[i,h,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=it(i)+(i<4?.075:.007);t(f,i-c/2,i+c/2,h-c*.42,h+c*.42,v-.03,v),t(f,i-c*.46,i+c*.46,h-c*.38,h+c*.38,v,v+.004);for(let d=-5;d<=5;d++){const u=i+d*c*.075;t(f,u-.004,u+.004,h-c*.34,h+c*.34,v+.004,v+.006)}}for(const[i,h]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=it(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,h-.065,h+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,h-.11,h+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,h-.133,h+.133,c+v+.04,c+v+.086),v>1){for(let d=0;d<9;d++){const u=.18-.017*d;t(s,i-u,i+u,h-u,h+u,c+v+.086+d*.02,c+v+.106+d*.02)}t(e.steel,i-.16,i+.16,h-.02,h+.086,c+2.28,c+2.39)}}}const Vn=()=>Be({key:"eva-pressed-clay",surface:I1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${xe(Qe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${xe(Qe.face.porch)};
  bool tread=face==${xe(Qe.face.tread)};
  float approach=smoothstep(${xe(Qe.blendStart)},${xe(Qe.end)},uv.x);
  float pitch=(porch||tread)?${xe(Qe.porch.pitch)}:${xe(Qe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${xe(Qe.porch.halfJoint)}:mix(${xe(Qe.clay.halfJoint)},${xe(Qe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${xe(Qe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Un=()=>Be({key:"eva-lime",surface:`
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
}`}),$n=()=>Be({key:"eva-earth",surface:`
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
}`});function ki(e,o=1,t=!0){const a=new Bt;a.name="W2",a.position.set(zt.ox,0,zt.oz),a.rotation.y=Math.atan2(-zt.az,zt.ax);const s=Vn(),r=Un(),n=$n(),f=new Map;function p(z){return f.has(z)||f.set(z,new Le),f.get(z)}function l(z,M,D,C,F,X,N){p(z).box(M,X,C,D,N,F)}function i(z,M,D,C,F,X=0,N=!1){const j=[M,...To.filter(Z=>Z>M&&Z<D),D];function B(Z,ie){return[Z,it(Z)+X,ie+(N?Nt(Z):0)]}for(let Z=1;Z<j.length;Z++){const ie=j[Z-1],R=j[Z];p(z).quadUV(B(ie,C),B(ie,F),B(R,F),B(R,C),[ie,C],[ie,F],[R,F],[R,C])}}let h=0;for(const z of Qe.drains)i(s,h,z-Qe.drainHalfWidth,-1,1),i(e.ironBlack,z-Qe.drainHalfWidth,z+Qe.drainHalfWidth,-1,1),h=z+Qe.drainHalfWidth;i(s,h,bt,-1,1,0,!0);const c=z=>{const[M,D]=Ye(zt,...$($t,Qe.ramp.end,-z));return[M,.5,D]};p(s).quadUV([bt,it(bt),Nt(bt)-1],[bt,it(bt),Nt(bt)+1],c(1.05),c(-1.05),[bt,-1],[bt,1],[bt+Qe.gate-Qe.ramp.end,1.05],[bt+Qe.gate-Qe.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,M,D]of[[0,xo,3.6],[y0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,z,M,1,D,.06);for(const[z,M,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,z,M,1,D);for(const C of[z-.11,M])l(r,C,C+.11,1.1,D,.25,it(C)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,it(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(z,M,D,C,F=2){l(r,z,M,D,C,0,it((z+M)/2)+F)}v(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])v(z,z+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,M]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,M,-1.5,-1,0,it(z)+.29);const C=it(z)+.29;l(n,z+.066,M-.066,-1.5+.01,-1.078,C,C+.022),l(r,z,M,-1.078,-.992,C,C+.067);for(const F of[z,M-.066])l(r,F,F+.066,-1.5,-1.078,C,C+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function d(z,M,D,C,F,X,N=Qe.face.tread){const j=p(e.terracotta),B=[[z,X,D],[z,X,C],[M,X,C],[M,X,D]],Z=B.map(([R,,L])=>[R,F,L]);j.quad(Z[3],Z[2],Z[1],Z[0]);for(let R=0;R<4;R++){const L=(R+1)%4;j.quad(Z[R],Z[L],B[L],B[R])}const ie=p(s);ie.seed=N,ie.quadUV([z,X,D],[z,X,C],[M,X,C],[M,X,D],[z,D],[z,C],[M,C],[M,D]),ie.seed=Qe.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,Qe.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const u=(z,M)=>[z,it(z)+M,Nt(z)-1],w=(z,M)=>[[30.82,M,-1.8],u(30.82,z),u(32,z),[32,M,-1.8]];Qt(p(e.painted),w(0,.805),0,.32);const b=ei();b.name="porch-mat",Qt(p(b),w(.015,.82),.015);for(const[z,M,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const C=(X,N)=>[X,it(X),N],F=X=>Nt(X)-1;p(s).quadUV(C(z,D),C(z,F(z)),C(M,F(M)),C(M,D),[z,D-Nt(z)],[z,-1],[M,-1],[M,D-Nt(M)])}function x(z,M,D,C,F,X){const N=(j,B)=>[j,it(j)+F,B];Qt(p(X),[N(z,C),N(z,Nt(z)-1-D),N(M,Nt(M)-1-D),N(M,C)],0,.25)}const g=34.18,y=(z,M)=>[z,it(z)+.19,M];x(32.08,g-.08,0,-2.27,.17,r),Qt(p(n),[y(32.08,-2.27),y(32.08,Nt(32.08)-1.081),y(g-.08,Nt(g-.08)-1.081),y(g-.08,-2.27)],.02);for(const z of[32,g-.08])x(z,z+.08,0,-2.27,.24,r);const P=(z,M)=>[z,it(z)+.24,Nt(z)-1-M];Qt(p(r),[P(32.08,.081),P(32.08,0),P(g-.08,0),P(g-.08,.081)],.07),x(g,bt,0,-1.96,.17,r),v(34.18,bt,-2.32,-1.91,2.27);const A=bt-32.94;p(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(s,29.5,bt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),vs(p(e.painted),Array.from({length:31},(z,M)=>{const D=24.82+M*.047,C=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,C,.98],[D,C,1.32],[D,2.66,1.32]]}));for(const z of[24.9,26.02])l(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,M]of[[24.24,24.9],[26.13,28.42]])l(r,z,M,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),Si(e,p,l),t&&Ln(p,e,o);for(const[z,M]of f){const D=new je(M.build(),z);D.name=z===s?"W2-clay":z===r?"W2-lime":z===n?"W2-earth":"W2-"+(Object.keys(e).find(C=>e[C]===z)??(z.name||"leaves")),D.castShadow=D.receiveShadow=!0,a.add(D)}return a}function zi(e,o){const t=new Bt;t.name="W2-planting",t.position.set(zt.ox,0,zt.oz),t.rotation.y=Math.atan2(-zt.az,zt.ax);const a=new Map;Ln(n=>(a.has(n)||a.set(n,new Le),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,f])=>{const p=new je(f.build(),n);return p.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),p.castShadow=p.receiveShadow=!0,t.add(p),p});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function Ns(e,o,t,a,s,r=s*.86){const[n,f]=$(o,t,a);return{id:e,x:n,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:Jo,across:es}=Gt.pebbleMat,Bn={id:"B0",lanes:s0,rectangles:Tt,mats:[Ns("walkway",be,(Jo[0]+Jo[1])/2,(es[0]+es[1])/2,(Jo[1]-Jo[0])/2,(es[1]-es[0])/2),Ns("inner",dt,4.85,0,.76),Ns("miguel",xt,4.9,0,.8)]};function Vs(e){return{value:new Rt(e.ox,e.oz,e.ax,e.az)}}function Pi(e){const o=Mr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Vs($t),uSouth:Vs(Xt),uGateway:Vs(St),uDeck:{value:new Rt(Fe.x0,Fe.x1,Fe.z0,Fe.z1)}}}function $0(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function Hn(e){return $0(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const z0={cervantes:ya(0),west:It(2,0),eva:d0(0),east:d0(bt),south:w0(0,0),alberto:It(fo,0)},K0=[{id:"B0",bounds:Co,joins:["cervantes","east","south","alberto"],surface:Bn},{id:"E1",bounds:$0([z0.alberto,It(Ss,0)],6),joins:["alberto"]},{id:"W1",bounds:$0([z0.west,z0.cervantes,It(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$0([X0(-2,-2),X0(-2,10.5),X0(53,-2),X0(53,10.5),z0.west,z0.eva],3),joins:["west","eva"]},{id:"W2",bounds:$0([z0.eva,z0.east],4),joins:["eva","east"]},{id:"MP2",bounds:$0(vo.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[w0(e,t),w0(e,s),w0(o,a),w0(o,r)]),4),joins:["south"]}],qo=Hn(K0.map(e=>e.bounds)),Ai={x0:-245,x1:-75,z0:-35,z1:135},On=Hn([Ai,J1,$0([[qo.x0,qo.z0],[qo.x1,qo.z1]],12)]),Di=K0.flatMap(e=>e.surface?[e.surface]:[]);function Ei(e,o,t){const a=[{id:"W1",build:()=>Fr(o,t)},{id:"W2",build:()=>zi(o,t)}],s=new Set(K0.map(n=>n.id));if(s.size!==K0.length)throw Error("Duplicate section ID");for(const[n,[f,p]]of Object.entries(z0)){const l=K0.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>f<i.x0||f>i.x1||p<i.z0||p>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:f})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const p=K0.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function h(c,v,d){const u=Math.hypot(Math.max(0,p.x0-c,c-p.x1),Math.max(0,p.z0-v,v-p.z1));if(!l&&u<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&u>(d?26:32))i();else return!1;return!0}return{update:h,release:i}});return{update(n,f,p=!1){let l=!1;for(const i of r)i.update(n,f,p)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function Ti(){const e=Ca.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Ca.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ci(e,o,t,a){const s=a??qo,r=a??On,n=new U((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const f=n.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(f),p.lookAt(n),p.updateMatrixWorld(!0);const l=p.matrixWorldInverse.copy(p.matrixWorld).invert(),i=a?[a]:K0.map(D=>D.bounds);let h=1/0,c=-1/0,v=1/0,d=-1/0;const u=new U;for(const D of i)for(const C of[D.x0-3,D.x1+3])for(const F of[D.z0-3,D.z1+3])for(const X of[a?-4:-.5,8])u.set(C,X,F).applyMatrix4(l),h=Math.min(h,u.x),c=Math.max(c,u.x),v=Math.min(v,u.y),d=Math.max(d,u.y);let w=1/0,b=-1/0;for(const D of[r.x0,r.x1])for(const C of[r.z0,r.z1])for(const F of[a?-4:-1,14])u.set(D,F,C).applyMatrix4(l),w=Math.min(w,-u.z),b=Math.max(b,-u.z);p.left=h,p.right=c,p.bottom=v,p.top=d,p.near=Math.max(.5,w-5),p.far=b+5,p.updateProjectionMatrix();const x=c-h,g=d-v,y=t/Math.max(x,g),P=Math.min(t,Math.max(256,Math.ceil(x*y/64)*64)),A=Math.min(t,Math.max(256,Math.ceil(g*y/64)*64));e.shadow.mapSize.set(P,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=p.far-p.near,M=Math.max(x,g)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=M*2.6,e.shadow.radius=1,Ie.uPcss.value.set(z,M,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:M}}const Ja="villacana-pilot-settings-v2";class en{constructor(o={}){oe(this,"value");oe(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Ja)??"{}")}catch{}this.value={...ja,...t,...o},this.value.quality in Y0||(this.value.quality=ja.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Ja,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Gi(){const{scene:e}=await new a1().loadAsync(y1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(T0.x,T0.soil-.012,T0.z),e.rotation.y=T0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof je))return;const t=o.material,a=t.name==="banana-leaf";o.material=Be({key:t.name,params:{side:l0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${a?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function qi(e,o){const t=Ze(2446),a=o(e.bark),s=o(Be({key:"e1-garden",params:{side:l0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=ka(t,.65,(c,v,d,u,w)=>lt(a,c,v,d,u,w),(c,v,d,u,w,b,x)=>{const g=new U(-Math.sin(v),0,Math.cos(v)).multiplyScalar(u*.5),y=c.clone().add(new U(Math.cos(v)*d,w-b,Math.sin(v)*d)),P=c.clone().lerp(y,.48);P.y+=b*.26,s.seed=x,s.quad(Dt(c),Dt(P.clone().add(g)),Dt(y),Dt(P.sub(g)))}),{pollardedTree:n,floweringShrub:f,lantern:p}=qa.furtherNorthLawn,l=Ae(n.s,n.o,$e+1.78);lt(a,Ae(n.s,n.o,$e),l,.21,.16,9);for(let c=0;c<7;c++){const v=Ae(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),$e+2.25+t()*.44);lt(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Ae(f.s,f.o,$e),f.s,f.height,f.radius,1.2);for(const c of[-1,1])r.climber(Ae(104.2+c*.83,-4.35,$e),Ae(104.2+c*.76,-4.38,1.43),Ae(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);lt(i,Ae(p.s,p.o,$e),Ae(p.s,p.o,p.height+$e),.048,.033,10),lt(i,Ae(p.s,p.o,p.height+$e),Ae(p.s,p.o,p.height+$e+.08),.09,.2,8),lt(o(e.ceramicWhite),Ae(p.s,p.o,p.height+$e+.08),Ae(p.s,p.o,p.height+$e+.35),.15,.21,8),lt(i,Ae(p.s,p.o,p.height+$e+.35),Ae(p.s,p.o,p.height+$e+.55),.26,.017,8);const h=o(e.timberGreen);for(const c of qa.candelabraCacti.items){const v=Ae(c.s,c.o,.88);lt(a,Ae(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let d=0;d<22;d++){const u=d*2.4,w=(.12+.32*t())*c.spread,b=c.s+Math.cos(u)*w,x=c.o+Math.sin(u)*w*.68,g=Ae(b,x,1.5+t()*.61),y=Ae(b,x,c.height-.9*t());lt(h,v,g,.105,.086,6),lt(h,g,y,.091,.045,6);const P=Ae(b+.19*Math.cos(u),x+.19*Math.sin(u),g.y+.35);lt(h,g,P,.071,.056,6),lt(h,P,Ae(b+.19*Math.cos(u),x+.19*Math.sin(u),y.y-.26),.055,.027,6)}}return r}const Ri=()=>Be({key:"e1-clay",surface:Sn+`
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
}`});function Ii(e,o){const t=new Bt;t.name="E1";const a=new Map;function s(d){return a.has(d)||a.set(d,new Le),a.get(d)}function r(d,u,w){const[b,x]=It(d,u);return[b,w,x]}function n(d,u,w,b,x,g,y,P=y){Qt(s(d),[r(u,b,y),r(u,x,y),r(w,x,P),r(w,b,P)],0,g)}const f=s(o),p=[[fo,0],[fo+.5,-.012],[90.8,-.012],[93.1,$e-.014],[128,$e-.014],[130,0]];for(let d=1;d<p.length;d++){const[u,w]=p[d-1],[b,x]=p[d];f.quad(r(u,-6,0),r(u,-5,w),r(b,-5,x),r(b,-6,0)),f.quad(r(u,-5,w),r(u,2,w),r(b,2,x),r(b,-5,x)),f.quad(r(u,2,w),r(u,3,0),r(b,3,0),r(b,2,x))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Ri();n(l,fo,Do,-.95,.95,-.4,0),n(l,Do,Io,Eo,.95,-.4,0,$e);for(const[d,u]of[Do,U0[1],U0[0]].entries()){const w=[U0[1],U0[0],Io][d],b=no((u+w)/2,-.4);n(e.stucco,u,w,-.95,Eo,-.4,b-.032);const x=d===2?w:w-.085;n(l,u,x,-.95,Eo,b-.032,b),x<w&&n(e.junctionStone,x,w,-.95,Eo,b-.032,b)}n(l,Io,96.6,-.95,.95,-.4,$e),n(l,94.6,96.6,-2,-.95,-.4,$e),n(l,96.6,128,-.95,.95,-.4,$e),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,$e);const i=Ts.gardenWall;n(e.stucco,...oo(i.s),-4.76,-4.54,-.4,$e+i.heightStart,$e+i.heightEnd),n(e.stucco,...oo(i.s),-4.23,-4.07,-.4,$e+.15,$e+.38),n(e.stucco,fo,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+no(93,.6));for(const d of[83.5,90]){n(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let u=0;u<8;u++)n(e.timber,d-.45+u*.114,d-.344+u*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const u=i.door.s-.575+d*.048,w=b=>Math.sqrt(Math.max(0,b*b-(u+.024-i.door.s)**2));n(e.painted,u,u+.048,-4.55,-4.46,$e,$e+1.58+w(.58)),Math.abs(u+.024-i.door.s)<.46&&n(e.timberDark,u,u+.047,-4.47,-4.44,$e,$e+1.49+w(.46))}const h=qi(e,s);for(const d of vn.planters){const[u,w]=d.s;if(u<71||w>Ss)continue;const[b,x]=[...d.o].sort((P,A)=>P-A),g=P=>Math.max(no(P,b),no(P,x),no(P,.5))+d.height,y=[u,Do,...U0.slice().reverse(),w].filter(P=>P>=u&&P<=w);for(let P=1;P<y.length;P++){const A=y[P-1],z=y[P];n(e.painted,A,z,b,x,-.4,g(A),g(z));const M=Math.min(.055,(x-b)*.2);n(e.soil,A+.025,z-.025,b+M,x-M,-.38,g(A)+.006,g(z)+.006);const D=d.height>.3||d.id==="cervantes-alberto-corner-bed";D&&d.coping!=="brick"&&n(e.foliageCore,A+.008,z-.008,b+.074,x-.074,Math.min(g(A),g(z)),g(A)+.89,g(z)+.89);const C=Math.ceil((z-A)/.5);for(let F=0;F<C;F++){const X=(F+.5)/C,N=A+(z-A)*X,j=Ae(N,(b+x)/2,g(A)*(1-X)+g(z)*X);h.shrub(j,N,d.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(x-b)*.4),D?0:1.25)}}d.coping==="brick"&&n(e.terracotta,u,w,b-.015,b+.135,g(u),g(u)+.038)}const c=Ts.seatPillar;n(e.stucco,...oo(c.s),-1.8,-.95,-.4,$e+c.seatHeight),n(e.stucco,...oo(c.s),-1.8,-1.37,$e+c.seatHeight,$e+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,$e+c.pillarHeight,$e+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,$e+.54,$e+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,$e+.57,$e+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,$e+1.15,$e+1.36);const v=Ts.brickSteps;for(let d=0;d<v.risers;d++){const u=-.95-d*.28,w=$e+v.totalRise*(d+1)/v.risers;n(e.painted,...oo(v.s),u-.28,u,-.4,w-.036);for(let b=0;b<6;b++){const x=v.s[0]+b*.126;n(e.terracotta,x,x+.124,u-.28,u+.015,w-.036,w)}}n(e.terracotta,...oo(v.s),-2.18,-1.79,-.4,$e+v.totalRise);for(const[d,u]of a){const w=new je(u.build(),d);w.receiveShadow=!0,w.castShadow=d!==o,w.name="E1-"+d.name,t.add(w)}return t}function oo(e){return[e[0],e[1]]}function _i({x0:e,x1:o,z0:t,z1:a}){const s=new B0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new Mt(r,n)));return s.holes.push(new M1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[f,p]=It(r,n);return new Mt(f,-p)}))),new S1(s).rotateX(-Math.PI/2)}function Wi(e){const o=new Bt;o.name="D2";const t=Be({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(x){return a.has(x)||a.set(x,new Le),a.get(x)}function r(x,g,y=E0(x)){const[P,A]=X0(x,g);return[P,y,A]}const n=[[-70,2],[-2,2],[...D0(...It(2,-1.03))],[...D0(...It(2,1.03))],[2,6.49],[44,6.49],[...D0(...d0(0,-1))],[...D0(...d0(0,1))],[...D0(...d0(0,3.6))],[51,2],[105,2]];for(let x=1;x<n.length;x++){const[g,y]=n[x-1],[P,A]=n[x];s(t).quadUV(r(g,-2.4),r(P,-2.4),r(P,A),r(g,y),[g,-2.4],[P,-2.4],[P,A],[g,y]),s(e.stucco).quad(r(g,y),r(P,A),r(P,A,0),r(g,y,0))}function f(x,g,y,P,A,z,M){const[D,C]=X0((g+y)/2,(P+A)/2);s(x).obox(D,C,us.ax,us.az,y-g,A-P,z,M)}for(let x=-70;x<105;x++){const g=E0(x);f(e.painted,x,x+1,-2.46,-2.19,0,g+.12),f(e.stucco,x,x+1,-2.65,-2.4,g+.1,g+.42),f(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),g+.4,g+1.96+.05*Math.sin(x))}const p=Ze(2269),l=new xa(new fs(1,1),e.foliageCore,352),i=new k1;for(let x=0;x<16;x++){const g=-64+x*11+p()*3,y=6+p()*5;f(e.bark,g-.17,g+.17,-5.78,-5.44,0,y);for(let P=0;P<22;P++){const A=P*2.4,[z,M]=X0(g+Math.min(2.4,P*.23)*Math.sin(A),-5.6+Math.min(2.4,P*.23)*Math.cos(A));i.position.set(z,y-1.6+p()*3.6,M),i.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),i.rotation.set(.22*p(),A,.33*p()),i.updateMatrix(),l.setMatrixAt(x*22+P,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[x,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(x,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(x,48,-.12));for(const[x,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(x,2),r(g,2),r(g,6.5),r(x,6.5));for(const x of[-69,103])f(e.lawn,x-1,x+1,2,14,0,.78),f(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const g=E0(x);if(f(e.painted,x,x+1,6.46,6.58,0,g+.1),x>=3&&x<40){const y=P=>E0(P)-.23*jo((35.5-P)/16,0,1);Qt(s(e.lawn),[r(x,6.58,g+.04),r(x+1,6.58,E0(x+1)+.04),r(x+1,9.1,y(x+1)),r(x,9.1,y(x))],0,0)}}for(const[x,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=D0(x,g),P=6.78,A=E0(y);f(e.stucco,y-.14,y+.14,P-.14,P+.14,A-.04,A+.052);const z=(M,D,C,F)=>f(M,y-D,y+D,P-D,P+D,A+C,A+F);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const D of[-.14,.14])f(e.ironBlack,y+M-.013,y+M+.013,P+D-.013,P+D+.013,A+2.72,A+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const g=(D,C,F)=>{const[X,N]=It(D,C*x);return[X,F,N]},y=x<0?-2:2,P=g(2,1.08,.87),A=g(6.4,1.1,.94),z=r(y,6.49,.89),M=r(y,2,.87);if(x>0){const D=g(6.4,2.22,.938);Qt(s(e.lawn),[P,z,D,A],0,0)}else Qt(s(e.lawn),[M,P,A,z],0,0)}const[h,c]=y0,v=s(Vn());function d(x,g,y=Dn(x,g)){const[P,A]=d0(x,g);return[P,y,A]}const u=s(e.painted),w=s($n()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<b.length;x++){const g=b[x-1],y=b[x],P=ds(g),A=ds(y);if(v.quadUV(d(P,g),d(A,y),d(c,y),d(c,g),[P,g],[A,y],[c,y],[c,g]),y<=3.6){const z=(M,D)=>d(M,D,.88-.001*M);w.quad(z(xo,g),z(xo,y),z(A,y),x===1?z(A,y):z(P,g))}for(const[z,M]of[[P-.1,A-.1],[c,c]]){const D=(C,F)=>d(C,F,.93);u.quad(D(z,g),D(M,y),D(M+.1,y),D(z+.1,g)),u.quad(d(z,g,0),d(M,y,0),D(M,y),D(z,g)),u.quad(D(z+.1,g),D(M+.1,y),d(M+.1,y,0),d(z+.1,g,0)),x===1&&u.quad(d(z,g,0),D(z,g),D(z+.1,g),d(z+.1,g,0)),x===b.length-1&&u.quad(D(M,y),d(M,y,0),d(M+.1,y,0),D(M+.1,y))}}Qt(s(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Qt(s(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),s(e.stucco).quad(d(h,5.3),d(h,5.3,0),d(c,5.3,0),d(c,5.3)),w.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),w.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,g]of a){const y=new je(g.build(),x);y.name="D2-"+x.name,y.receiveShadow=!0,y.castShadow=x!==t&&g!==v,o.add(y)}return o}function Fi(e,o,t,a){const s=e.outline,r=s.length;function n(x,g){return s.map(([y,P],A)=>{const z=s[(A+r-1)%r],M=s[(A+1)%r],[D,C]=w0(y-x*Math.sign(M[1]-z[1]),P+x*Math.sign(M[0]-z[0]));return[D,g,C]})}const f=e.height,p=e.wall,l=f-.052,i=n(.012,0),h=n(.012,f-.04),c=n(0,f-.04),v=n(0,f),d=n(p,f),u=n(p,l);function w(x,g,y){for(let P=0;P<r;P++){const A=(P+1)%r;x.quad(g[P],y[P],y[A],g[A])}}w(o,i,h),w(t,h,c),w(t,c,v),w(t,v,d),w(o,d,u);function b(x,g,y){const P=g.map(A=>x.vertex(A,[0,y,0],A[0],A[2]));for(const[A,z,M]of xs.triangulateShape(g.map(([D,,C])=>new Mt(D,C)),[]))x.tri(P[A],P[y>0?M:z],P[y>0?z:M])}return b(a,u,1),b(o,i,-1),l}function Li(e,o,t,a){const{width:s,bottom:r,height:n,projection:f,bars:p,mid:l,frame:i}=e;function h(u,w,b,x,g,y,P){const A=(z,M)=>{const[D,C]=$(i,l+z,-M);return[D,P,C]};Qt(u,[A(w,g),A(w,x),A(b,x),A(b,g)],P-y)}const c=s/2,v=f,d=r+n;h(a,-c-.07,c+.07,0,v+.035,r-.055,r),h(o,-c,c,0,.038,r,d);for(const u of[-c,0,c])h(o,u-.025,u+.025,.038,.073,r,d);for(let u=r+.045;u<d-.05;u+=.088)for(const w of[-1,1]){const b=w*c/2;h(o,b-c/2+.028,b+c/2-.028,.038,.06,u,u+.078)}for(let u=0;u<p;u++){const w=-c+u*s/(p-1);h(t,w-.012,w+.012,v-.012,v+.012,r,d)}for(const u of[-1,1]){const w=u*c;h(t,w-.012,w+.012,v/2-.012,v/2+.012,r,d);for(const b of[r+.04,r+.48,d-.1])h(t,w-.016,w+.016,.065,v-.012,b,b+.03)}for(const u of[r+.04,r+.48,d-.1])h(t,-c-.025,c+.025,v+.012,v+.04,u,u+.03)}function ji(e,o){const t=new Bt;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new Le),a.get(i)}const r=new Le,n=s("bark");function f(i,h,c,v,d,u,w){const b=new U(Math.cos(h),0,Math.sin(h)),x=new U(-b.z,0,b.x);r.seed=w;const g=(y,P)=>Dt(i.clone().addScaledVector(b,c*y).addScaledVector(x,v*P).add(new U(0,d*y-u*y*y-.26*v*Math.abs(P),0)));for(const y of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,y),g(0,y*.03)),r.quad(g(.48,0),g(1,0),g(1,y*.035),g(.48,y))}for(const i of B1){const h=Fi(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,d=c.along[0];d<=c.along[1]+1e-6;d+=c.spacing,v++){const u=Ze(L0(i.id+"-"+v)),[w,b]=w0(d,c.across),x=new U(w,h-.009,b);if(c.kind==="mixed"&&v%2)for(let g=0;g<30;g++)f(x,g*2.4,.09+.16*u(),.012+.015*u(),.34+.37*u(),.075+.22*u(),.35+.35*u());else{const g=ka(u,o,(P,A,z,M,D)=>lt(n,P,A,z,M,D),f),y=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);g.shrub(x,u()*6.28,c.scale*c.heightScale*(.93+.16*u()),y)}}}for(const i of Pn)Li(i,s("timberDark"),s("ironBlack"),s("terracotta"));const p=Be({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=l0;function l(i,h,c){const v=new je(h.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,p);for(const[i,h]of a)l(i,h,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof je&&i.geometry.dispose();p.dispose()},t}const la=.026,Yn=46,G0=Yn*la/2;function Ni(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new wa(t);s.colorSpace=xn;const r=ms(s,new Te(.95,.94,.89),"W1-letters"),n=[],f=[],p=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[u,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...Dt(Ae(l+(.5-u)*.079,.968,2.063+(w-.5)*.167))),f.push((i+u)*116/1536,w);const d=i*4;p.push(d,d+2,d+1,d+2,d+3,d+1),l-=.085,i++}const h=new a0;h.setAttribute("position",new ht(n,3)),h.setAttribute("uv",new ht(f,2)),h.setAttribute("aSeed",new ht(new Array(n.length/3).fill(0),1)),h.setIndex(p),h.computeVertexNormals(),r.side=l0;const c=new je(h,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Vi(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(l,i,h,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,h,h+c*1.32);for(const u of[-1,1])for(const w of[-1,1]){const b=Ae(l+u*v*.78,i+w*v*.78,h),x=Ae(l+u*v,i+w*v,h+c*1.35);lt(s,b,x,.01),lt(s,x,Ae(l,i,h+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,h-.014,h+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,h+c*1.31,h+c*1.36);const d=(u,w,b)=>Dt(Ae(l+(u===0||u===3?-w:w),i+(u<2?-w:w),h+c*b));for(let u=0;u<4;u++){const w=(u+1)%4;s.quad(d(w,v*1.15,1.36),d(u,v*1.15,1.36),d(u,.018,1.86),d(w,.018,1.86))}lt(s,Ae(l,i,h+c*1.72),Ae(l,i,h+c*2.07),.035,.012)}function f(l,i,h,c,v){const d=l-h/2,u=l+h/2;o("painted",d-.055,u+.055,i-.19,i+.08,c-.19,c),o("terracotta",d-.05,u+.05,i-.205,i+.12,c,c+.032),o("painted",d-.07,u+.07,i-.18,i+.08,v,v+.085),o("painted",d-.105,u+.105,i-.21,i+.04,v+.085,v+.14);const w=Math.round(h/.109);for(let b=0;b<=w;b++){const x=d+b*h/w;o("ironGreen",x-.009,x+.009,i-.169,i-.15,c+.03,v)}for(const b of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,u+.012,i-.178,i-.153,b,b+.021);for(const x of[d,u])o("ironGreen",x-.011,x+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:l,face:i,width:h,sill:c,head:v},d)=>{if(d)for(const w of[-1,1]){const b=l+w*h*.25;o("timberBench",b-h*.245,b+h*.245,i+.077,i+.122,c,v);for(const x of[-1,1]){const g=b+x*(h*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,c,v)}for(let x=c+.09;x<v-.05;x+=.055)o("timberDark",b-h*.25+.061,b+h*.25-.061,i+.064,i+.08,x,x+.043)}if(!d){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const b of[-1,1]){const x=l+b*.37;o("timberDark",x-.036,x+.036,i+.035,i+.1,c,v)}for(let b=0;b<48;b++){const x=l-.48+b*.02;o("painted",x,x+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(b%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const b of[-1,1]){const x=l+b*(h/2+.055);o("painted",x-.055,x+.055,i-.047,i+.02,c-.14,v+.043)}const w=[[l-G0,v]];for(let b=0;b<Yn;b++){const x=b*la-G0,g=l+((b+1)*la-G0),y=2.59+.122*Math.cos(5.1*x);w.push([l+x,y],[g,y]),o("painted",l+x,g,.804,1.32,y-.006,y+.065),o("coping",l+x,g,.846,.99,y-.043,y-.005)}w.push([l+G0,v]),ra(t("stucco"),O0,.985,1.26,w);return}o("stucco",l-h/2,l+h/2,i,i+.047,c,c+.49),o("stucco",l-h/2,l+h/2,i,i+.047,v-.23,v),o("terracotta",l-h/2,l+h/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-h/2-.035,l+h/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-h/2-.05,l+h/2+.05,i-.175,i-.14,0,.756),f(l,i,h,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),f(l,i,.96,4.18,5.54);const u=l+.99;o("ironBlack",u-.05,u+.05,i-.045,i+.02,2.42,2.86),lt(s,Ae(u,i,2.56),Ae(u,i-.45,2.56),.017);for(let w=0;w<22;w++){const b=x=>Ae(u,i-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));lt(s,b(w*.237),b((w+1)*.237),.008)}for(const w of[.093,.303]){const b=x=>Ae(u,i-w+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)lt(s,b(.3*x),b(.3*(x+1)),.006)}n(u,i-.44,2.565,.225)}),Ni(e,o);for(const[l,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,h-.032,h,3.52,3.6),o("stucco",l,i,h-.12,1.93,6.23,6.36),o("coping",l,i,h-.19,h-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const d=l+(v+.5)*(i-l)/c;lt(t("roof"),Ae(d,h-.2,6.39),Ae(d,1.95,6.54),.083,.071,10)}}lt(t("painted"),Ae(19.63,1.046,.59),Ae(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),lt(r,Ae(19.63,1.046,l),Ae(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,h=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,h),o("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),lt(r,Ae(9.58,-1.88,1.05),Ae(9.58,-1.88,3.58),.057,.034,10),lt(r,Ae(9.58,-1.88,1.05),Ae(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function p(l,i,h,c,v,d){const u=(x,g)=>Dt(Ae(x,g,lo(x)+d)),w=[u(i,c),u(i,v),u(h,v),u(h,c)];t(l).quad(w[0],w[1],w[2],w[3]);const b=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const g=w[x],y=w[(x+1)%4];t(l).quad([g[0],g[1]-b,g[2]],[y[0],y[1]-b,y[2]],y,g)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)p("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,h,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,d=i+c/2,u=l-h/2,w=l+h/2;if(p("ironBlack",u,w,v,d,.003),p(l<15?"coping":"ironGreen",u+.012,w-.012,v+.012,d-.012,.005),l>15){for(let b=v+.025;b<d-.018;b+=.016)p("ironBlack",u+.018,w-.018,b,b+.005,.0065);if(l<29)for(let b=u+.025;b<w-.018;b+=.022)p("ironBlack",b,b+.004,v+.018,d-.018,.0075);for(const b of[-.019,.019])p("ironBlack",l-.01,l+.01,i+b-.015,i+b+.015,.009)}else p("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const tn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ui(e,o){const t=new Bt;t.name="W1";const a=new Map;function s(d){return a.has(d)||a.set(d,new Le),a.get(d)}const r=(d,u,w)=>{const[b,x]=d===Ms?ya(u):It(d,u);return[b,w,x]},n=(d,u,w,b,x,g,y)=>{if(d==="coping"){Qt(s(d),[r(u,b,y),r(u,x,y),r(w,x,y),r(w,b,y)],y-g);return}const[P,A]=It((u+w)/2,(b+x)/2);g>0&&s(d).quad(r(u,b,g),r(w,b,g),r(w,x,g),r(u,x,g)),s(d).obox(P,A,O0.ax,O0.az,w-u,x-b,g,y)};function f(d,u,w,b=!0){const x=new je(u.build(),w);x.name=d,x.receiveShadow=!0,x.castShadow=b,t.add(x)}const p=new Le;for(let d=1;d<po.length;d++){const[u,w]=po[d-1],[b,x]=po[d],g=d===4?1.12:1.03;p.quad(r(u,-g,w),r(u,g,w),r(b,g,x),r(b,-g,x));for(const y of[-1,1]){if(y<0&&u===10.1)continue;const P=g*y,A=[r(u,P,0),r(b,P,0),r(b,P,x),r(u,P,w)];y<0&&A.reverse(),s("stucco").quad(A[0],A[1],A[2],A[3])}}const l=s("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(d,u,w,b){l.quad(r(d,u,0),r(d,w,0),r(d,w,b),r(d,u,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",p,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const u=d<0?-1.08:.99,w=u+.09,b=s("painted"),x=lo(2)+.023,g=lo(6.4)+.023;b.quad(r(2,u,x),r(2,w,x),r(6.4,w,g),r(6.4,u,g));for(const[y,P,A]of[[2,6.4,w],[6.4,2,u]])b.quad(r(y,A,0),r(P,A,0),r(P,A,lo(P)+.023),r(y,A,lo(y)+.023));b.quad(r(2,u,0),r(2,w,0),r(2,w,x),r(2,u,x)),b.quad(r(6.4,w,0),r(6.4,u,0),r(6.4,u,g),r(6.4,w,g))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,u,w,b)=>({left:It(d,u),right:It(d,w),base:0,top:b});Ka(s("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),Ka(s("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(d,u,w,b){const{s:x,face:g,width:y,sill:P,head:A}=tn[d],z=x-y/2,M=x+y/2,D=d===0?1.26:1.91;d===0?ra(s("stucco"),O0,g,D,[[u,0],[w,0],[w,b],[x+G0,b],[x+G0,A],[M,A],[M,P],[z,P],[z,A],[x-G0,A],[x-G0,b],[u,b]]):ra(s("stucco"),O0,g,D,[[u,0],[w,0],[w,b],[u,b]],[[[z,P],[M,P],[M,A],[z,A]]]),n("timberDark",z,M,g+.12,g+.18,P,A),d&&n("painted",u,w,g-.05,g,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new je(new Vt(.48,1.05,T0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(T0.x,T0.soil/2,T0.z),v.receiveShadow=!0,t.add(v),Vi(t,n,s,tn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var u;d instanceof je&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((u=d.material.map)==null||u.dispose(),d.material.dispose()))})};for(const[d,u]of a)f("W1-"+d,u,e[d]);return t}const N0=.051;function $i(e){const o=new Bt;o.name="Eva-steps",o.position.set($t.ox,0,$t.oz),o.rotation.y=Math.atan2(-$t.az,$t.ax);const t=new Le,a=new Le,[s,r]=He.across;He.risers.forEach((p,l)=>{const i=He.risers[l+1]??He.end,h=.5*(l+1)/He.risers.length,c=h-N0;t.box(p,0,s,i,c,r),a.box(p,c,s,p+N0,h,r),a.quad([p+N0,c,s],[p+N0,h,s],[i,h,s],[i,c,s]),a.quad([i,c,r],[i,h,r],[p+N0,h,r],[p+N0,c,r]),a.quad([i,c,s],[i,h,s],[i,h,r],[i,c,r])});function n(p,l,i){const h=(u,w)=>t.vertex([u,w,p],[0,0,i],u,w),c=h(0,0),v=h(l,0),d=h(l,.5*l/He.end);t.tri(c,i>0?v:d,i>0?d:v)}n(-.64,He.end,-1),n(s,He.risers[0],1);for(const[p,l]of[[-1.05,-.64],[r,1.05]])t.quad([He.end,0,p],[He.end,0,l],[He.end,.5,l],[He.end,.5,p]);const f=Be({key:"eva-stone",surface:`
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
}`});for(const p of[new je(t.build(),e.painted),new je(a.build(),f)])p.name=p.material===f?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const gs=Ys.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Bi="elena-south-lawn-west-wall",V0=(e,o)=>vt(e,[o[0]-e[0],o[1]-e[1]]),cs=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function P0(e){return(o,t,a,s,r,n,f)=>{const[p,l]=$(e,(t+a)/2,(s+r)/2);o.obox(p,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,f)}}function Us(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];P0(V0(r,n))(e,-.012,cs(r,n)+.012,-t/2,t/2,0,a)}}function $s(e,o,t,a,s=!1,r=!1){const n=t/2,f=Math.min(.02,n*.68),p=o.map(([c,v])=>new Mt(c,v)),l=[],i=(c,v,d=0)=>{const u=[],w=(b,x,g,y)=>u.push(e.vertex([c.x-v.y*b,x>0?x+d:0,c.y+v.x*b],[-v.y*g,y,v.x*g],b,x));w(-n,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const g=(b<0?x:5-x)*Math.PI/10;w(b*(n-f+f*Math.cos(g)),a-f+f*Math.sin(g),b*Math.cos(g),Math.sin(g))}w(n,0,1,0),l.push(u)},h=p.length;p.forEach((c,v)=>{const d=c.clone().sub(p[(v+h-1)%h]).normalize(),u=p[(v+1)%h].clone().sub(c).normalize();if(!s&&(v===0||v===h-1)){if(i(c,v===0?u:d,r&&v===0?Ve:0),r&&v===0){const y=Ye(yt,c.x,c.y)[0],P=u.x*yt.ax+u.y*yt.az;i(c.clone().addScaledVector(u,(qt-y)/P),u,Ve)}return}const w=Math.atan2(d.cross(u),d.dot(u));if(Math.abs(w)<.001){i(c,u);return}const b=n+.006,x=c.clone().addScaledVector(d,-b*Math.tan(Math.abs(w)/2)),g=x.clone().addScaledVector(new Mt(-d.y,d.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const P=w*y/10,A=x.clone().rotateAround(g,P),z=r&&v===1?Ve*Ye(yt,A.x,A.y)[0]/qt:0;i(A,new Mt(Math.cos(d.angle()+P),Math.sin(d.angle()+P)),z)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],d=l[c];for(let u=1;u<v.length;u++)e.tri(v[u-1],v[u],d[u]),e.tri(v[u-1],d[u],d[u-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(w=>e.pos.slice(w*3,w*3+3)),d=new U().subVectors(new U(...v[1]),new U(...v[0])).cross(new U().subVectors(new U(...v[v.length-1]),new U(...v[0]))).normalize(),u=v.map(w=>e.vertex(w,[d.x,d.y,d.z],0,w[1]));for(let w=2;w<u.length;w++)e.tri(u[0],u[w-1],u[w])}}function Hi(e,o,t,a,s){const r=new Le;for(const ae of gs)r.horizontal(ae,.098);const n=new je(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const f=new Le;for(const ae of Ys.borders){const _e=ae.id==="cervantes-elena-lawn-1-curb",Pe=_e?[gs[0][3],...ae.points]:ae.points;$s(f,Pe,.106,.145,!1,_e)}const p=Ys.regions.find(ae=>ae.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const ae of Wo.planters)$s(f,ae.ring,ae.wall,ae.height,!0);$s(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([ae,_e])=>$(yt,ae,_e)),.14,.235,!1,!0);const i=new je(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const h=(ae,_e,Pe,et,Ne)=>{const gt=P0(ae),ut=_e-Pe/2,tt=_e+Pe/2,T=Math.sign(Ne);for(let _=0;_<10;_++){const O=ut+Pe*_/10;gt(e.timberDark,O,O+Pe/10-.004,Ne,Ne+T*.033,.07,et)}for(const _ of[ut-.09,tt])gt(e.painted,_,_+.09,Ne,Ne+T*.085,0,et+.12);gt(e.painted,ut-.1,tt+.1,Ne,Ne+T*.12,et,et+.12),gt(e.terra,ut-.04,tt+.04,Ne,Ne+T*.2,0,.1),gt(e.ironB,tt-.17,tt-.08,Ne+T*.03,Ne+T*.094,1,1.046)};for(const ae of Xs.walls.filter(_e=>_e.id.startsWith("elena-south-")))for(let _e=1;_e<ae.points.length;_e++){const Pe=ae.points[_e-1],et=ae.points[_e],Ne=V0(Pe,et),gt=cs(Pe,et),ut=ae.thickness/2,tt=P0(Ne);tt(e.painted,0,gt,-ut,ut,0,ae.height),tt(e.painted,-.025,gt+.025,-ut-.03,ut+.03,ae.height,ae.height+.065);for(const T of ae.doors){const[_]=Ye(Ne,T.at[0],T.at[1]);_>0&&_<gt&&h(Ne,_,T.width,T.height,-ut)}for(const T of k0.climbers.filter(_=>_.wall===ae.id&&_.segment===_e-1)){const _=T.side==="west"?1:-1;s.push({p:$(Ne,T.from,_*ut),q:$(Ne,T.to,_*ut),n:[_*Ne.cx,_*Ne.cz],top:T.height+.24,base:T.height*.46})}if(ae.id===Bi&&_e===1){const T=k0.sign;T.plaques.forEach((_,O)=>{const[K,ce]=$(Ne,T.from+T.plaqueWidth/2+O*(T.plaqueWidth+T.gap),-ut);a.push({x:K,z:ce,y:T.y,nx:-Ne.cx,nz:-Ne.cz,text:_,w:T.plaqueWidth})})}}for(const ae of k0.facade){const _e=P0(V0(ae.face[0],ae.face[1]));for(const Pe of ae.boxes)_e(e.painted,Pe.along[0],Pe.along[1],-Pe.out[1],-Pe.out[0],Pe.y[0],Pe.y[1])}const[c,v]=$(Xt,k0.lamp.s,k0.lamp.o);for(const[ae,_e,Pe]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,Xt.ax,Xt.az,ae,ae,_e,Pe);e.lantern.obox(c,v,Xt.ax,Xt.az,.17,.17,2.16,2.45);for(const ae of[-.09,.09])for(const _e of[-.09,.09]){const[Pe,et]=$(Xt,k0.lamp.s+ae,k0.lamp.o+_e);e.ironB.obox(Pe,et,Xt.ax,Xt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:u,steps:w}=r0,[b,x]=d.points,g=V0(b,x);Us(e.painted,d.points,d.thickness,d.height),Us(e.painted,d.points,d.thickness+.05,.14),h(g,d.door.along,d.door.width,d.door.height,d.thickness/2);const[y,P]=u.points,A=V0(y,P),z=cs(y,P),M=P0(A),D=u.depth/2,C=u.width/2;for(const ae of[0,z])M(e.ironG,ae-C/2,ae+C/2,-.05,.05,0,u.height),M(e.ironG,ae-C,ae+C,-.08,.08,0,.18),M(e.painted,ae-C,ae+C,-D,D,u.height-.1,u.height+.04);const F=new B0;F.moveTo(-.1,0),F.quadraticCurveTo(z/2,.36,z+.1,0),F.lineTo(z+.1,.13),F.quadraticCurveTo(z/2,.49,-.1,.13),F.closePath();const X=new co(F,{depth:.094,bevelEnabled:!1,curveSegments:24});X.rotateY(-Math.atan2(A.az,A.ax));for(const ae of[-D,0,D-.094]){const _e=new je(X,o.painted),[Pe,et]=$(A,0,ae);_e.position.set(Pe,u.height,et),_e.castShadow=_e.receiveShadow=!0,t.add(_e)}for(let ae=0;ae<=12;ae++){const _e=ae/12,Pe=u.height+.105+.18*(1-(2*_e-1)**2);M(e.timberDark,_e*z-.022,_e*z+.022,-D-.06,D+.06,Pe,Pe+.05)}const N=io.planter,j=fa;Us(e.painted,[...j,j[0]],N.wall,N.height),e.coir.horizontal(j,N.height-.025);const B=P0(Vo);B(e.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((ae,_e)=>{const Pe=w.risers[_e+1]??w.end,et=m0*(_e+1)/w.count;B(e.painted,ae,Pe,-.41,.41,0,et),B(e.terra,ae+.065,Pe,-.39,.39,et,et+.004)});const Z=P0($t),ie=v0.gatewayAlong,R=v0.opening/2,L=.51+v0.height;for(const ae of[-1,1]){Z(e.painted,ie-.15,ie+.15,ae*R,ae*(R+v0.pierWidth),0,L);for(let _e=0;_e<=9;_e++){const Pe=ie-.95+_e*.09;Z(e.ironG,Pe-.01,Pe+.01,ae*.816,ae*.842,.54,L-.08)}for(const _e of[.54,.73,1.52,L-.3,L-.1])Z(e.ironG,ie-.97,ie-.12,ae*.807,ae*.85,_e,_e+.03)}Z(e.painted,ie-.15,ie+.15,-R-v0.pierWidth,R+v0.pierWidth,L,L+v0.headHeight),Z(e.painted,ie-.2,ie+.2,-R-.33,R+.33,L+v0.headHeight,L+v0.headHeight+.07);const Q=io.gateway,[me,Se]=Q.points,ze=V0(me,Se),We=P0(ze),Ke=V0(io.lane.from,io.lane.to),ct=-Ye(Ke,...me)[1]/(ze.ax*Ke.cx+ze.az*Ke.cz),[st,Oe]=Q.opening.map(ae=>ct+ae),Je=Q.pier;We(e.painted,0,st,-.125,.125,0,Q.height),We(e.painted,Oe,cs(me,Se),-.125,.125,0,Q.height);for(const ae of[st-Je.width,Oe])We(e.painted,ae,ae+Je.width,-.37/2,Je.depth/2,0,Je.height);We(e.painted,st,Oe,-.125,.125,Q.height,Je.height),We(e.painted,st-.46,Oe+.46,-.23,.23,Je.height,Je.height+.1);for(let ae=0;ae<14;ae++)We(e.ironB,Oe-.042,Oe,.11+ae*.106,.126+ae*.106,.05,1.95);for(const ae of[.05,.88,1.92])We(e.ironB,Oe-.046,Oe,.11,1.51,ae,ae+.04)}const fa=[...io.planter.ring,...r0.cap.ring.slice(1,-1).reverse()];function Oi(e){const o=Ee+.3,t=Ee+Lo+.12,a=Q0/2+.04;for(const{side:s,bays:r}of bo){const n=(f,p,l,i,h,c,v)=>{const[d,u]=$(be,(p+l)/2,s*(i+h)/2);f.obox(d,u,be.ax,be.az,l-p,h-i,c,v),c>0&&f.horizontal(kt(be,p,l,s*i,s*h),c,!1)};for(const f of r)n(e.stucco,f-a-.005,f+a+.005,o-.005,t+.005,x0-.005,5.8),n(e.stucco,f-a-.005,f+a+.005,t-.06,t+.005,0,x0);n(e.stucco,.003,1.02,o-.005,Ee+1.005,x0-.005,5.76),n(e.painted,-.32,.035,Ee-.115,o+.018,0,.74),n(e.painted,-.33,.048,Ee-.126,o+.028,.74,.776)}}function Yi(e){const{from:o,to:t}=o0.lane,a=vt(o,[t[0]-o[0],t[1]-o[1]]),s=(g,y,P,A,z,M,D)=>{const[C,F]=$(a,(y+P)/2,(A+z)/2);g.obox(C,F,a.ax,a.az,P-y,z-A,M,D)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(e.painted,19.43,19.71,-2.19,-.915,1.89,1.96);const{sill:r,height:n,width:f}=o0.gardenWindow,p=-1.5-f/2,l=-1.5+f/2,i=r+n;s(e.timberDark,19.675,19.715,p,l,r,i);for(let g=0;g<24;g++){const y=r+g*n/24;s(e.timberDark,19.713,19.73,p+.025,l-.025,y,y+n/24-.007)}s(e.painted,19.66,19.84,p-.045,l+.045,r-.075,r-.021),s(e.terra,19.66,19.855,p-.053,l+.053,r-.021,r+.005);for(let g=0;g<=6;g++){const y=p+.02+g*(f-.04)/6;s(e.ironG,19.782,19.802,y-.009,y+.009,r,i)}for(const g of[r+.05,i-.055]){s(e.ironG,19.798,19.822,p,l,g,g+.023);for(const y of[p+.02,l-.02])s(e.ironG,19.672,19.8,y-.012,y+.012,g,g+.023)}const h=$(a,18.55,1.16),c=$(a,19.55,.819),v=c[0]-h[0],d=c[1]-h[1],u=Math.hypot(v,d);e.painted.obox((h[0]+c[0])/2,(h[1]+c[1])/2,v/u,d/u,u,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(e.painted,10.625,10.885,2.37,2.58,2.01,2.075);const w=29.04,b=(g,y,P,A,z,M,D)=>s(g,w+y,w+P,A,z,M,D);b(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(e.painted,-.565,.565,1.925,2.04,.34,1.82),b(e.painted,-.63,.63,1.57,2.02,.055,.37),b(e.terra,-.657,.657,1.546,2.02,.37,.405),b(e.terra,-.475,.475,1.805,1.95,1.365,1.404),b(e.timberDark,-.44,.44,1.896,1.95,1.4,2.425);for(const g of[-.22,.22]){for(const y of[g-.194,g+.194])b(e.timberDark,y-.022,y+.022,1.853,1.904,1.403,2.43);for(const y of[1.403,1.889,2.377])b(e.timberDark,g-.175,g+.175,1.852,1.905,y,y+.052);for(let y=0;y<22;y++){const P=1.456+.039*y+(y>=11?.052:0),A=(z,M,D)=>{const[C,F]=$(a,w+g+z*.174,1.852+M*.048);return[C,P+.024*M+.01*D,F]};e.timberDark.quad(A(1,0,0),A(-1,0,0),A(-1,0,1),A(1,0,1)),e.timberDark.quad(A(-1,0,1),A(-1,1,1),A(1,1,1),A(1,0,1)),e.timberDark.quad(A(-1,0,0),A(1,0,0),A(1,1,0),A(-1,1,0))}}b(e.painted,-.6,.6,1.79,2.41,2.485,2.585);for(const g of[.46,1.14,1.98,2.39]){b(e.ironG,-.557,.557,1.606,1.629,g,g+.018);for(const y of[-.548,.548])b(e.ironG,y-.01,y+.01,1.615,1.932,g,g+.018)}const x=(g,y,P)=>{const[A,z]=$(a,w+g,y);return[A,P,z]};for(let g=0;g<11;g++){const y=(g-5)*.109,P=g%2===1,A=(M,D)=>{const C=P?20:1,F=(X,N)=>{const j=Math.PI*(4*X/C+N/2+.25);return x(y+.013*Math.cos(j),1.608+.013*Math.sin(j),M+(D-M)*X/C)};for(let X=0;X<C;X++)for(let N=0;N<4;N++)e.ironG.quad(F(X,N),F(X+1,N),F(X+1,N+1),F(X,N+1))};if(!P){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const z=(M,D,C)=>{const F=Math.PI*M/8;return x(y+(.045+D)*Math.cos(F),C,1.59+(.069+D)*Math.sin(F))};for(let M=0;M<16;M++){for(const D of[1.598,1.618]){const C=D===1.618?M:M+1,F=2*M+1-C;e.ironG.quad(z(C,.008,D),z(F,.008,D),z(F,-.008,D),z(C,-.008,D))}for(const D of[-.008,.008]){const C=D<0?M:M+1,F=2*M+1-C;e.ironG.quad(z(C,D,1.618),z(F,D,1.618),z(F,D,1.598),z(C,D,1.598))}}}s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Xi(e,o){const{from:t,to:a}=o0.lane,s=vt(t,[a[0]-t[0],a[1]-t[1]]),r=(y,P,A)=>{const[z,M]=$(s,y,P);return new U(z,A,M)},n=Ze(2461),f=new Le,p=[],l=[],i=new U(0,1,0),h=(y,P,A,z)=>{const M=P.clone().sub(y).normalize(),D=new U(-s.cx,0,-s.cz).cross(M).normalize(),C=M.clone().cross(D),F=(j,B,Z)=>{const ie=Z*Math.PI/3;return j.clone().addScaledVector(D,B*Math.cos(ie)).addScaledVector(C,B*Math.sin(ie)).toArray()},X=y.clone().addScaledVector(M,-A*.55),N=P.clone().addScaledVector(M,z*.55);for(let j=0;j<6;j++)f.quad(F(X,A,j),F(X,A,j+1),F(N,z,j+1),F(N,z,j))},c=(y,P)=>{h(y,P,.007,.002);for(let A=0;A<9;A++){const z=y.clone().lerp(P,.2+.1*A),M=A*2.4+n()*.5,D=new U(Math.cos(M),n()-.53,Math.sin(M)).normalize(),C=new wo().setFromUnitVectors(i,D);C.multiply(new wo().setFromAxisAngle(i,n()*Math.PI));const F=.061+.047*n();p.push(new Jt().compose(z,C,new U(F,F,F))),l.push(new Te(.066,.147,.031).multiplyScalar(.58+n()*.83))}},v=[r(28.28,1.83,0),r(28.29,1.89,.6),r(28.36,1.9,1.03),r(28.24,1.88,1.3),r(28.32,1.89,1.61),r(28.15,1.88,1.91),r(28.08,1.9,2.24)],u=new bs(v).getPoints(6*(v.length-1)),w=y=>(.042-.005*y/6)*(1+.075*Math.sin(y*1.7));for(let y=1;y<u.length;y++)if(h(u[y-1],u[y],w(y-1),w(y)),y%6===0&&y<u.length-1){const P=u[y].clone().addScaledVector(new U(s.cx,-.55,s.cz),-1.4*w(y));h(u[y],P,w(y)*.55,w(y)*.33)}for(const[y,P,A]of[[2,27.95,1.15],[3,28.5,1.55],[4,27.88,1.76],[5,28.43,2.22],[6,27.73,2.46]]){const z=r(P,1.81,A);h(v[y],z,.021,.008);for(let M=0;M<7;M++){const D=v[y].clone().lerp(z,.13+.14*M),C=new U((n()-.5)*.32,n()*.26-.07,(n()-.5)*.32);c(D,D.clone().add(C).addScaledVector(new U(s.cx,0,s.cz),-.1))}}const b=new a0;b.setAttribute("position",new ht([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new ht([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new xa(b,o.leaves,p.length);p.forEach((y,P)=>{x.setMatrixAt(P,y),x.setColorAt(P,l[P])});const g=new je(f.build(),o.bark);g.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[g,x])y.castShadow=y.receiveShadow=!0,e.add(y)}class Ot{constructor(o,t,a=!0){oe(this,"mats",[]);oe(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new xa(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function ts(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[f,p]of o)t.push(f,p,-Math.abs(f)*.35),a.push(f/e+.5,p),s.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const n=new a0;return n.setAttribute("position",new ht(t,3)),n.setAttribute("normal",new ht(s,3)),n.setAttribute("uv",new ht(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Bs(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[f,p]of t)a.push(f,p,-Math.abs(f)*o-p*p*.12),s.push(f/e+.5,p);const r=[];for(let f=1;f<t.length-1;f++)r.push(0,f,f+1);const n=new a0;return n.setAttribute("position",new ht(a,3)),n.setAttribute("uv",new ht(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Hs(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,f=o.length/3,p=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,h=1-Math.abs(i)*.3,c=n+i*.55;p.push([Math.cos(c)*h,Math.sin(c)*h,.25+Math.abs(i)*.1])}for(const l of p)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<p.length-1;l++)a.push(f,f+l,f+l+1)}const s=new a0;return s.setAttribute("position",new ht(o,3)),s.setAttribute("uv",new ht(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function Ki(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let p=0;p<e;p++){const l=(p/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),h=Math.cos(l),c=.028,v=t.length/3,d=w=>-w*w*.18*(.6+Math.abs(l)),u=4;for(let w=0;w<=u;w++){const b=w/u,x=b*o,g=c*(1-b*.6),y=i*x,P=.55+h*x,A=d(b)+Math.abs(i)*.05*b;t.push(y-h*g,P+i*g,A,y+h*g,P-i*g,A-.01),a.push(0,b,1,b)}for(let w=0;w<u;w++){const b=v+w*2;s.push(b,b+1,b+3,b,b+3,b+2)}}const f=new a0;return f.setAttribute("position",new ht(t,3)),f.setAttribute("uv",new ht(a,2)),f.setIndex(s),f.computeVertexNormals(),f}function Zi(e=2.6,o=34){const t=[],a=[],s=[],r=l=>new U(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let h=0;h<=14;h++){const c=h/14,v=r(c),d=.035*(1-c*.8);t.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let h=0;h<14;h++){const c=i+h*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const f=new U(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,h=r(i),c=n(i);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),u=new U(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),w=t.length/3,b=3;for(let x=0;x<=b;x++){const g=x/b,y=h.clone().addScaledVector(u,d*g).addScaledVector(f,-.22*d*g*g),P=.042*(1-g*.75);t.push(y.x-c.x*P,y.y-c.y*P,y.z-c.z*P,y.x+c.x*P,y.y+c.y*P+.004,y.z+c.z*P),a.push(0,g,1,g)}for(let x=0;x<b;x++){const g=w+x*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const p=new a0;return p.setAttribute("position",new ht(t,3)),p.setAttribute("uv",new ht(a,2)),p.setIndex(s),p.computeVertexNormals(),p}const on=new Jt,sn=new wo,an=new z1,nn=new U,rn=new U;function ot(e,o,t,a,s,r,n,f,p){an.set(s,r,n,"YXZ"),sn.setFromEuler(an),nn.set(o,t,a),rn.set(f,f,f),on.compose(nn,sn,rn),e.add(on,p)}function At(e,o=0){return o===1?new Te(G(e,.04,.075),G(e,.12,.2),G(e,.03,.055)):o===2?new Te(G(e,.09,.15),G(e,.18,.27),G(e,.045,.08)):new Te(G(e,.05,.11),G(e,.15,.27),G(e,.03,.065))}function _0(e){return new Te(G(e,.55,.78),G(e,.015,.05),G(e,.2,.36))}function Qi(e,o,t,a,s=[]){const r=new Bt;r.name="foliage";const n=Ze(20261212),f=new Ot(ts(),e.leaves),p=new Ot(ts(.55),e.leaves),l=new Ot(ts(.7),e.leaves),i=new Ot(Hs(3),e.bracts),h=new Ot(Hs(5),e.bracts,!1),c=new Ot(Ki(),e.fronds),v=new Ot(Zi(),e.fronds),d=new Ot(Bs(.16),e.fronds),u=new Ot(Bs(.05,.2),e.leaves,!1),w=[],b=[],x=new Ot(Hs(3),e.bracts,!1),g=new Ot(ts(.5),e.bark,!1),y=new Ot(Bs(.035,.15),e.leaves,!0),P=Ze(4242),A=new Le,z=[],M=[],D=[],C=[],F=[],X=[],N=Math.max(.3,t),j=(k,m,S,E,q,I,W,V,H=z)=>{const Y=Math.hypot(E-k,q-m,I-S),le=new Vt(V,W,Y,7,1,!0);le.translate(0,Y/2,0);const ve=new U(E-k,q-m,I-S).normalize();le.applyQuaternion(new wo().setFromUnitVectors(new U(0,1,0),ve)),le.translate(k,m,S),H.push(le)},B=(k,m,S,E,q)=>{const I=new fs(E,E>.3?2:1),W=I.getAttribute("position");for(let V=0;V<W.count;V++){const H=new U().fromBufferAttribute(W,V),Y=1+.055*Math.sin(18*H.x+13*H.y+22*H.z+k);W.setXYZ(V,H.x*Y,H.y*Y*q,H.z*Y)}I.translate(k,m,S),w.push(I)},Z=(k,m,S,E,q,I,W=f,V=.09,H,Y=n)=>{B(k,m,S,E*.94,.85);const le=Math.round(q*N);for(let ve=0;ve<le;ve++){const ue=Y()*2-1,ee=Y()*Math.PI*2,ge=E*(.79+.14*Math.cbrt(Y())),Ge=Math.sqrt(1-ue*ue)*Math.cos(ee),ke=Math.sqrt(1-ue*ue)*Math.sin(ee),De=k+Ge*ge,Re=m+ue*ge*.85,Ue=S+ke*ge;if(!(Re<.02))if(H&&Y()<H.frac)ot(H.sc,De,Re,Ue,Y()*6,Y()*6,Y()*6,H.size*G(Y,.7,1.3),H.col());else{const Xe=Math.atan2(Ge,ke);ot(W,De,Re,Ue,Math.acos(Math.max(-1,Math.min(1,ue)))+G(Y,-.5,.5),Xe+G(Y,-.6,.6),G(Y,-.6,.6),V*G(Y,.75,1.25),At(Y,I))}}};for(const k of s){const m=k.hall?hs([f.mats,f.cols,w]):void 0;Z(k.x,k.y,k.z,k.r,Math.round(k.n*1.6),1,f,.092,k.flower==="red"?{col:()=>new Te(.72,G(n,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0),m==null||m()}const ie=Ze(2520),R=(k,m,S,E,q,I,W,V)=>{const H=we+(E+S)/2,[Y,le]=$(be,k,m),ve=we+S+.04;j(Y,we+(k===8.25?.43:.28),le,Y,ve,le,.029,.019);for(const De of[-1,1]){const[Re,Ue]=$(be,k+q*De*.45,m+I*De*.4);j(Y,ve,le,Re,H,Ue,.017,.007)}const ue=new fs(1,4),ee=ue.getAttribute("position"),ge=De=>Math.sign(De)*Math.pow(Math.abs(De),k===8.25?.72:.51);for(let De=0;De<ee.count;De++){const Re=ee.getX(De),Ue=ee.getY(De),Xe=ee.getZ(De),ft=Math.sin(Re*7+Ue*6+Xe*5+k*m),at=k===8.25?1+.095*ft+.075*Math.cos(10*Xe-5*Re+m)+.08*Ue:1+.047*ft,[wt,Et]=$(be,k+ge(Re)*q*at,m+W*Ue+ge(Xe)*I*at*(.94+.1*Ue));ee.setXYZ(De,wt,H+(ge(Ue)*at+W*Xe*2)*(E-S)/2,Et)}ue.computeVertexNormals(),w.push(ue);const Ge=new U,ke=new U;for(let De=0;De<V*N;De++){const Re=Math.floor(ie()*ee.count/3)*3;Ge.fromBufferAttribute(ee,Re).lerp(ke.fromBufferAttribute(ee,Re+1),ie()),Ge.lerp(ke.fromBufferAttribute(ee,Re+2),ie()**2);const Ue=Math.atan2(Ge.x-Y,Ge.z-le)+G(ie,-.85,.85),Xe=Math.PI/2-(Ge.y-H)*1.8+G(ie,-.7,.7),ft=Zs.smoothstep((Ge.y-H)/(E-S),.11,.46),at=At(ie,1).multiplyScalar(G(ie,.55,1.22)+(Ge.y-H)*.45);k===8.25&&at.multiplyScalar(.57+.23*ft),at.multiply(new Te(.71+1.85*ft,.77+1.21*ft,.78+.24*ft)),ot(f,Ge.x,Ge.y,Ge.z,Xe,Ue,ie()*6.28,G(ie,.055,De%9===0?.19:.12),at)}};R(8.25,-1,.49,1.36,.41,.42,-.065,1450),R(8.25,1,.47,1.16,.42,.47,.087,1450),R(9.55,-.91,.34,1.22,.72,.31,-.02,1300),R(10.08,.92,.35,1.37,.73,.37,.02,1550),R(11.15,-.93,.35,1.36,.73,.3,.015,1300),R(11.55,.94,.35,1.48,.68,.36,-.03,1500);const L=Ze(2202),[Q,me]=$(be,9.66,-.94),Se=we+1.99,[ze,We]=$(be,9.636,-.93);j(ze,we+.28,We,Q,Se,me,.055,.034);const Ke=new bn(1,1,1,9),ct=Ke.getAttribute("position");for(let k=0;k<ct.count;k++){const m=Math.floor(k/2)/9;ct.setXYZ(k,ct.getX(k)*.043*(1-m**3),.26*m-1.06*m*m,.45*(1-(1-m)**2))}Ke.computeVertexNormals();const st=new Ot(Ke,e.fronds),Oe=Ze(2519);for(let k=0;k<86;k++){const m=k%5===0,S=m?G(Oe,-1.65,-1.16):G(Oe,-.41,.18),E=k*2.4,q=G(Oe,-.42,.42),I=m?G(Oe,.39,.69):G(Oe,.7,1.14),V=-(be.cx*Math.sin(E)+be.cz*Math.cos(E))*(.45*Math.cos(S)-.8*Math.sin(S)),H=(pt.hw-.97)/Math.max(.01,V);ot(st,Q,Se,me,S,E,q,Math.min(I,H),At(Oe,2).multiplyScalar(G(Oe,.32,1.02)))}for(let k=0;k<290;k++)L();for(const k of[-1,1]){const[m,S]=$(be,k<0?11.15:11.55,k*.94),E=we+2.44;j(m,we+.25,S,m,E,S,.046,.025);for(let q=0;q<8;q++){const[I,W]=$(be,G(L,10,12.8),k*G(L,.23,1)),V=G(L,3.24,3.61);j(m,E,S,I,V,W,.021,.006),Z(I,V,W,G(L,.24,.43),240,2,f,.12,{col:()=>_0(L),frac:.027,sc:i,size:.054},L)}}const Je=Ze(2521);for(const k of[-1,1]){const[m,S]=$(be,k<0?11.15:11.55,k*.94),[E,q]=$(be,10.28,k*.51),I=we+2.75;j(m,we+2.44,S,E,I,q,.018,.009);for(let W=0;W<7;W++){const V=.22+.13*W,H=[m+(E-m)*V,I-.31*(1-V),S+(q-S)*V],[Y,le]=$(be,G(Je,9.66,10.6),k*G(Je,.12,.74)),ve=G(Je,2.77,3.17);j(...H,Y,ve,le,.008,.002);for(let ue=0;ue<56*N;ue++){const ee=G(Je,.18,1);ot(f,H[0]+ee*(Y-H[0]),H[1]+ee*(ve-H[1]),H[2]+ee*(le-H[2]),G(Je,.3,2.95),ue*2.4,Je()*6.28,G(Je,.068,.145),At(Je,2).multiplyScalar(G(Je,.7,1.65)))}}}for(const k of[-1,1]){const m=Pt.a0+(k<0?1.7:1.1),[S,E]=$(be,m,k*(Pt.path+.14)),q=we+.49;j(S,we,E,S,q,E,.032,.019);for(let I=0;I<5;I++){const[W,V]=$(be,m+G(L,-.35,.35),k*G(L,.5,1.02)),H=q+G(L,.08,k<0?.86:.49);j(S,q,E,W,H,V,.014,.005),Z(W,H,V,G(L,.18,.32),118,2,f,.115,void 0,L)}}const ae=Ze(3164);for(let k=0;k<7;k++){const m=1.45+k*.64,S=-145.1-.5036*m-1.32,E=52.7-.864*m+.77,q=G(ae,.39,.7);j(S,0,E,S,q,E,.095,.073);for(let I=0;I<19;I++)ot(c,S,q,E,-G(ae,.2,1.32),2.4*I+k,0,G(ae,.51,.86),At(ae,2))}for(const k of[-1,1])for(const m of[1.3,2.2,4.7,5.6,6.5,7.4]){const[S,E]=$(St,m,k*.97);for(const q of[-.23,0,.23])for(let I=0;I<32;I++)ot(d,S+q*St.ax,.313,E+q*St.az,-G(ae,.18,1.35),2.4*I,0,G(ae,.25,.49),At(ae,2).multiplyScalar(I%4?1:2.4))}const _e=Ra.trees[0],[Pe,et]=_e.point;j(Pe,0,et,Pe,1.55,et,.068,.044),Z(Pe,1.65,et,.65,820,1,f,.08),F.push({x:Pe,z:et,r:.14});const Ne=(k=!1)=>hs([...[f,p,l,i,h,c,v,d,u,x,g,y].flatMap(m=>[m.mats,m.cols]),...k?[]:[F,X],w,b,z,D,C,A.idx]),gt=o.beds;for(let k=0;k<gt.length;k++){const m=gt[k];if(m.width<.3)continue;const[S,E]=Ye(Xt,m.x,m.z),q=S>.7&&S<2.2&&E<0&&E>-1.55,[I,W]=Ye(be,m.x,m.z),H=m.lane==="elena-north"&&Math.abs(I+2.86)<.12&&Math.abs(W)<2.42?Ne(!0):m.lane==="cervantes"&&(q||Qs(m.x,m.z))?Ne():void 0,Y=gt[k-1];Y&&Y.lane===m.lane&&Math.hypot(Y.x-m.x,Y.z-m.z)<.9;const le=Math.floor(m.s/6.5)+(m.nx>0?100:0),ve=Ze(le*7919+m.lane.length*31)(),ue=m.width;{const ee=Math.min(.42,ue*.55),ge=[new Te(.85,.8,.72),new Te(.75,.22,.42),new Te(.45,.3,.75),new Te(.9,.55,.08)][Math.floor(Ze(le*31+7)()*4)];ue>.8&&k%3===1&&Z(m.x,.45,m.z,Math.min(.5,ue*.4),180,0,f,.08),Z(m.x,.18,m.z,ee,150,0,f,.07,{col:()=>ge.clone().multiplyScalar(G(n,.8,1.1)),frac:.16,sc:h,size:.026})}{const ee=m.lane==="garden"?we:0,ge=-m.nz,Ge=m.nx;if(k%2===0&&ue>.35){const De=new rs(1,12,6,0,Math.PI*2,0,Math.PI/2);De.scale(Math.min(.6,ue*.6),.2+.06*P(),.45),De.rotateY(Math.atan2(m.nx,m.nz)),De.translate(m.x,ee+.08,m.z),b.push(De);const Re=Ze(k*977+le)();if(Re<.5){const Ue=Math.min(.62,ue*.5)*G(P,.85,1.15);Z(m.x,ee+.14+Ue*.75,m.z,Ue,560,0,f,.095,P()<.35?{col:()=>new Te(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,P)}else if(Re<.72){const Ue=Re>.56,Xe=Math.round(120*N);for(let ft=0;ft<Xe;ft++){const at=P()*Math.PI*2,wt=Math.sqrt(P())*Math.min(.32,ue*.4),Et=m.x+Math.cos(at)*wt,Ht=m.z+Math.sin(at)*wt,n0=G(P,.5,.9)*(1-wt*.8),M0=new Te(G(P,.12,.2),G(P,.2,.28),G(P,.12,.18));ot(y,Et,ee+.1,Ht,G(P,-.35,.35)+(wt>.2?.2:0),P()*6.3,G(P,-.3,.3),n0,M0),Ue&&P()<.45&&ot(h,Et+G(P,-.03,.03),ee+.1+n0*.95,Ht+G(P,-.03,.03),P()*6,P()*6,P()*6,.022,new Te(G(P,.32,.42),G(P,.2,.26),G(P,.62,.78)))}}else{for(let Xe=0;Xe<16;Xe++){const ft=Xe/16*Math.PI*2+P()*.3,at=Xe<5?G(P,.15,.4):G(P,.6,1.15),wt=new Te(G(P,.17,.22),G(P,.26,.32),G(P,.22,.27));ot(d,m.x,ee+.16,m.z,-at,ft,0,G(P,.75,1),wt)}F.push({x:m.x,z:m.z,r:.3})}}const ke=Math.round(G(P,2,6)*N);for(let De=0;De<ke;De++){const Re=ue/2+.16+Math.pow(P(),2)*.4,Ue=G(P,-.35,.35),Xe=m.x-m.nx*Re+ge*Ue,ft=m.z-m.nz*Re+Ge*Ue;P()<.7?ot(x,Xe,ee+.004,ft,-Math.PI/2+G(P,-.2,.2),P()*6.3,0,G(P,.025,.04),_0(P)):ot(g,Xe,ee+.006,ft,-Math.PI/2+G(P,-.25,.25),P()*6.3,0,G(P,.05,.08),new Te(G(P,.45,.6),G(P,.3,.4),G(P,.12,.18)))}}if(ve<.2){const ee=.75+.35*Ze(le*13)(),ge=new Ro(.62,ee,Math.min(ue,.95)*.9);ge.lookAt(new U(m.nx,0,m.nz)),ge.translate(m.x,ee/2,m.z),w.push(ge);const Ge=340;for(let ke=0;ke<Ge*N;ke++){const De=n(),Re=G(n,-.3,.3),Ue=Math.min(ue,.95)*.45,Xe=De<.35?G(n,-Ue,Ue):(De<.7?-1:1)*(Ue-.002),ft=m.x-m.nz*Re+m.nx*Xe,at=m.z+m.nx*Re+m.nz*Xe,wt=De<.35?ee-.002:G(n,.05,ee);ot(p,ft,wt,at,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.065*G(n,.8,1.2),At(n,1))}}else if(ve<.62){if(k%2===0){const ee=Math.min(.55,ue*.55),ge=ve<.52;Z(m.x,ee*.95,m.z,ee,160,0,f,.07,ge?{col:()=>new Te(G(n,.3,.4),G(n,.45,.55),G(n,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new Te(.75,G(n,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(ve<.8){if(k%2===0){const ee=Math.round(16*N);for(let ge=0;ge<ee;ge++){const Ge=n()*Math.PI*2,ke=G(n,.3,1.1);ot(l,m.x+G(n,-.2,.2),G(n,.05,.3),m.z+G(n,-.2,.2),-ke,Ge,0,G(n,.22,.38),At(n,0))}}}else if(ve<.88&&k%6===0&&ue>.6){for(let ee=0;ee<3;ee++){const ge=ee/3*Math.PI*2+n(),Ge=G(n,.38,.5);Z(m.x+Math.cos(ge)*.22,Ge*.95+G(n,0,.25),m.z+Math.sin(ge)*.22,Ge,200,0,f,.075,{col:()=>new Te(.9,.86,.78),frac:.05,sc:h,size:.02})}F.push({x:m.x,z:m.z,r:.35})}else Z(m.x,.18,m.z,.3,90,0,f,.07);H==null||H()}const ut=Ze(2538);for(let k=0;k<22;k++){const m=2.45-k*.228,[S,E]=$(be,-2.49+.01*m,m),q=G(ut,.275,.33);j(S,0,E,S,q,E,.022,.012,M),Z(S,q,E,.166,91,1,p,.061,void 0,ut);const[I,W]=$(be,-3.18+.01*m,m);j(I,0,W,I,.145,W,.014,.007,M),Z(I,G(ut,.135,.235),W,.17,48,1,f,.081,void 0,ut)}const[tt,T]=$(be,-2.96,.36);for(let k=0;k<5;k++){const[m,S]=$(be,G(ut,-3.09,-2.82),.12+k*.114),E=G(ut,.62,.87);j(tt,0,T,m,E,S,.017,.006,M),Z(m,E,S,G(ut,.139,.21),91,2,f,.079,void 0,ut)}{((E,q,I,W,V)=>{for(let H=0;H<V*N;H++){const Y=P()*q,ve=(P()<.5?-1:1)*(I-.03-Math.pow(P(),3)*.4),ue=E.ox+E.ax*Y+E.cx*ve,ee=E.oz+E.az*Y+E.cz*ve;P()<.62?ot(x,ue,W+.006,ee,-Math.PI/2+G(P,-.45,.45),P()*6.3,G(P,-.3,.3),G(P,.04,.065),_0(P).multiplyScalar(G(P,.85,1.25))):ot(g,ue,W+.012,ee,-Math.PI/2+G(P,-.6,.6),P()*6.3,G(P,-.6,.6),G(P,.07,.11),new Te(G(P,.42,.58),G(P,.28,.38),G(P,.1,.16)))}})(xt,Ct,rt,Ve,64);const m=Ze(60613);((E,q,I,W,V,H)=>{for(let Y=0;Y<H;Y++){const le=G(m,q,I),ue=(Y%2===0?-1:1)*(W-G(m,.28,.8)),ee=Math.round(G(m,7,15));for(let ge=0;ge<ee;ge++){const Ge=Math.pow(m(),.7)*G(m,.16,.32),ke=m()*Math.PI*2,De=le+Math.cos(ke)*Ge*1.6,Re=Math.max(-W+.22,Math.min(W-.22,ue+Math.sin(ke)*Ge)),Ue=E.ox+E.ax*De+E.cx*Re,Xe=E.oz+E.az*De+E.cz*Re;if(m()<.72)ot(x,Ue,V+.006+ge*4e-4,Xe,-Math.PI/2+G(m,-.3,.3),m()*6.3,G(m,-.25,.25),G(m,.075,.11),_0(m).multiplyScalar(G(m,1,1.3)));else{const at=m()<.5?new Te(G(m,.5,.62),G(m,.33,.42),G(m,.1,.15)):new Te(G(m,.32,.42),G(m,.2,.26),G(m,.08,.12));ot(g,Ue,V+.02,Xe,-Math.PI/2+G(m,-.7,.7),m()*6.3,G(m,-.9,.9),G(m,.11,.16),at)}}}})(xt,1,Ct-.3,rt,Ve,3)}for(const k of o.climbers){const m=k.q[0]-k.p[0],S=k.q[1]-k.p[1],E=Math.hypot(m,S);if(E<1)continue;const q=m/E,I=S/E,[W,V]=f0(...k.p),H=W>29&&W<29.6&&V<-1.7&&V>-2.1,Y=W>8&&W<26.1&&Math.abs(V)<2.3||H?Ne():void 0,[le,ve]=Ye(be,...k.p),ue=Math.hypot(le+3.384,ve-2.459)<.05&&Math.abs(E-17.1)<.05&&Math.abs(k.top-1.95)<.01,ee=Math.max(1,Math.floor(E/3.2));for(let ge=0;ge<ee;ge++){if(n()>.8&&k.base===void 0)continue;const Ge=(ge+.5)*(E/ee)+(k.base===void 0?G(n,-.6,.6):0),ke=k.base===void 0?G(n,1.4,2.6):E,De=k.p[0]+q*(k.stemAt??Ge)+k.n[0]*.12,Re=k.p[1]+I*(k.stemAt??Ge)+k.n[1]*.12;if(a(De,Re,.05))continue;const Ue=ue&&ge===0?Ne():void 0,Xe=0;j(De-k.n[0]*.06,Xe,Re-k.n[1]*.06,De-k.n[0]*.04,k.top*.7,Re-k.n[1]*.04,.045,.028);for(let at=0;at<2;at++){const wt=G(n,-.5,.5);n(),j(De-k.n[0]*.04,k.top*.45,Re-k.n[1]*.04,De+q*wt-k.n[0]*.03,k.top-G(n,.3,.6),Re+I*wt-k.n[1]*.03,.018,.01)}const ft=Math.round(ke*62*N);for(let at=0;at<ft;at++){const wt=G(n,-.5,.5)*ke,Et=Math.pow(n(),.7),Ht=k.top+.2-Et*(k.base===void 0?Math.min(2.4,k.top*.85):k.top-k.base)*(.55+.45*Math.cos(wt*1.4));if(Ht<.25)continue;const n0=.08+G(n,0,.3)*(1-Et*.6)+(Ht>k.top-.25?G(n,-.35,.05):0),M0=G(n,.14,.26),Uo=n(),yo=Math.round(G(n,14,26)),Mo=_0(n);Uo<.25&&Mo.setRGB(G(n,.42,.55),G(n,.01,.03),G(n,.08,.14));for(let So=0;So<yo+14;So++){const Aa=G(n,-1,1)*M0,Jn=G(n,-1,.6)*M0,Da=G(n,-.4,1)*M0,As=k.p[0]+q*(Ge+wt+Aa)+k.n[0]*(n0+Da),$o=Ht+Jn,Ds=k.p[1]+I*(Ge+wt+Aa)+k.n[1]*(n0+Da);if(!($o<.15)&&!(a(As,Ds,-.05)&&$o<2))if(So<yo){const e1=Mo.clone().multiplyScalar(G(n,.8,1.15));ot(i,As,$o,Ds,n()*6,n()*6,n()*6,G(n,.045,.07),e1)}else ot(f,As,$o,Ds,n()*6,n()*6,n()*6,G(n,.08,.12),At(n,1))}}for(const at of[1.2,2,2.8]){if(k.base!==void 0||at>k.top-.15||at<Xe+.3)continue;const wt=k.p[0]+q*Ge+k.n[0]*.035,Et=k.p[1]+I*Ge+k.n[1]*.035;A.obox(wt,Et,q,I,ke+.4,.008,at-.004,at+.004)}Ue==null||Ue(),X.push({x:De,z:Re,kind:"cicada"})}if(ue){const ge=Ze(2203),Ge=(De,Re)=>[k.p[0]+q*De+k.n[0]*.084,Re,k.p[1]+I*De+k.n[1]*.084],ke=(De,Re,Ue=!1)=>{for(let Xe=1;Xe<De.length;Xe++){const ft=Ge(...De[Xe-1]),at=Ge(...De[Xe]),wt=Re*.79;if(j(...ft,...at,Re,wt,M),Re=wt,at[1]<.9)continue;const Et=Math.round(59*N);for(let Ht=0;Ht<Et;Ht++){const n0=G(ge,.25,1),[M0,Uo,yo]=ft.map((Mo,So)=>Mo+n0*(at[So]-Mo));Ue&&Ht%5===0&&ot(i,M0,Uo,yo,ge()*6,ge()*6,ge()*6,.062,_0(ge)),ot(f,M0,Uo,yo,G(ge,.2,2.9),ge()*6.28,ge()*6.28,G(ge,.07,.155),At(ge,1))}}};ke([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ke([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ke([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ke([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ke([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ke([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ke([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ke([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019)}Y==null||Y()}const _=(k,m,S,E,q)=>{if(a(k,m,.3))return;const I=Ze(Math.round(k*1009+m*1709)),W=Ze(Math.round(m*1777+k*379)),V=new U(k+G(I,-.14,.14),S*.49,m+G(I,-.14,.14));j(k,0,m,V.x,V.y,V.z,.16,.11);const H=q?6:5;for(let Y=0;Y<=H;Y++){const le=Y*2*Math.PI/H+G(I,-.25,.25),ve=Y===H?0:E*G(I,.36,.52),ue=new U(k+Math.cos(le)*ve,S*(Y===H?.87:G(I,.65,.78)),m+Math.sin(le)*ve);j(V.x,V.y,V.z,ue.x,ue.y,ue.z,.084,.043);for(let ee=0;ee<6;ee++){const ge=le+ee*2.4,Ge=E*G(I,.11,.27),ke=ue.clone().add(new U(Ge*Math.cos(ge),E*G(I,-.025,.21),Ge*Math.sin(ge)));j(ue.x,ue.y,ue.z,ke.x,ke.y,ke.z,.034,.012);const De=E*G(I,.14,.21);B(ke.x,ke.y,ke.z,De*.82,.84);for(let Re=0;Re<18;Re++){const Ue=Re*2.4+ge,Xe=(Re+.5)/9-1,ft=Math.sqrt(1-Xe*Xe),at=new U(Math.cos(Ue)*ft,Xe*.84,Math.sin(Ue)*ft).multiplyScalar(De),wt=ke.clone().addScaledVector(at,.53),Et=ke.clone().add(at);j(ke.x,ke.y,ke.z,Et.x,Et.y,Et.z,.011,.004);for(let Ht=0;Ht<Math.ceil(6+6*N);Ht++){const n0=Et.clone().lerp(wt,W()*.42);ot(f,n0.x,n0.y,n0.z,G(W,.55,2.25),Math.PI/2-Ue+G(W,-1.35,1.35),G(W,-.75,.75),G(W,.1,.18),At(W,ee%3===0?2:0))}}}}F.push({x:k,z:m,r:.3}),X.push({x:k,z:m,kind:"cicada"})},O=(k,m,S)=>{const E=k+G(n,-.4,.4),q=m+G(n,-.4,.4);j(k,0,m,E,S,q,.26,.2,D),j(E,S-.6,q,E,S+.15,q,.3,.34,D);const I=26;for(let W=0;W<I;W++){const V=W%3===0,H=V?G(n,.35,.75):G(n,-.45,.1),Y=W*2.399+n()*.25;ot(v,E,S+(V?.12:0),q,H,Y,G(n,-.15,.15),(V?.75:1)*G(n,.9,1.15),At(n,2))}F.push({x:k,z:m,r:.35})},K=(k,m,S)=>{j(k,0,m,k,S*.3,m,.12,.1);const E=new Vt(.06,.5,S-.7,10,6),q=E.getAttribute("position");for(let W=0;W<q.count;W++){const V=q.getY(W)/(S-.7)+.5,H=Math.sin(Math.min(1,(1-V)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(q.getZ(W),q.getX(W)),le=H*(.9+.15*Math.sin(Y*5+V*9));q.setXYZ(W,Math.cos(Y)*le,q.getY(W),Math.sin(Y)*le)}E.computeVertexNormals(),E.translate(k,.7+(S-.7)/2,m),w.push(E);const I=Math.round(1700*N);for(let W=0;W<I;W++){const V=n(),H=.6+V*(S-.6),Y=.55*Math.sin(Math.min(1,(1-V)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,le=n()*Math.PI*2;ot(p,k+Math.cos(le)*Y,H,m+Math.sin(le)*Y,G(n,-1.2,0),le+Math.PI/2,G(n,-.5,.5),G(n,.13,.18),At(n,1))}},[ce,te]=$(be,-2.93,-.24);if(!a(ce,te,.3)){const k=Ze(22031),m=S=>{const E=new bs(S.map(([ve,ue,ee])=>{const[ge,Ge]=$(be,ve,ue);return new U(ge,ee,Ge)})),q=E.getLength(),I=S.length*3,W=10,V=new ba(E,I,1,W),H=V.getAttribute("position"),Y=V.getAttribute("normal"),le=new U;for(let ve=0;ve<=I;ve++){const ue=ve/I;E.getPointAt(ue,le);const ee=E.getUtoTmapping(ue,ue*q)*(S.length-1),ge=Math.min(S.length-2,Math.floor(ee)),Ge=Zs.lerp(S[ge][3],S[ge+1][3],ee-ge);for(let ke=0;ke<=W;ke++){const De=ve*(W+1)+ke,Re=Ge*(1+.075*Math.sin(6*Math.PI*ke/W+3*ue));H.setXYZ(De,le.x+Re*Y.getX(De),le.y+Re*Y.getY(De),le.z+Re*Y.getZ(De))}}M.push(V)};m([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),m([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);for(const S of[-1,1]){const[E,q]=$(be,-2.86,S<0?-.88:.36);for(let I=0;I<5;I++){const[W,V]=$(be,G(k,-3.05,-2.32),S*(.32+I*.29)),H=G(k,2.74,3.23);j(E,S<0?2.24:2.56,q,W,H,V,.035,.009,M),Z(W,H,V,G(k,.23,.42),164,2,f,.135,void 0,k)}}}_(-149.3,37,4.6,2.6,!0),_(-147.2,42.8,4.2,2.4,!0),_(-168.46,11.7,6,3.4,!1),_(-163,15.9,5.2,3,!1),_(-175.35,7,4.4,3,!0),_(-157.2,61.8,4,2.2,!0),_(-139,47,5,3,!1),_(-166.5,79.7,4.2,2.4,!0);const J=Ne();O(-188.4,75.6,9),J();for(const[k,m,S]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])O(k,m,S);for(const[k,m,S]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])K(k,m,S);const se=(k,m,S)=>{for(let q=0;q<34;q++){const I=q/34,W=.15+I*1.15,V=new Te(G(n,.1,.14),G(n,.2,.25),G(n,.15,.19));ot(d,k,.04,m,-W,q*2.399+n()*.2,0,S*(1.05-I*.45)*G(n,.9,1.1),V)}F.push({x:k,z:m,r:.35*S+.2})},ne=(k,m,S=1)=>{for(let E=0;E<12;E++){const q=n()*6.3,I=G(n,.1,.6);j(k,0,m,k+Math.sin(q)*Math.sin(I)*.5*S,Math.cos(I)*.5*S,m+Math.cos(q)*Math.sin(I)*.5*S,.012*S,.01*S),ot(d,k+Math.sin(q)*Math.sin(I)*.5*S,Math.cos(I)*.5*S,m+Math.cos(q)*Math.sin(I)*.5*S,-I-.2,q,G(n,-.3,.3),G(n,.5,.75)*S,At(n,0))}for(let E=0;E<4;E++){const q=k+G(n,-.25,.25),I=G(n,.85,1.1)*S,W=m+G(n,-.25,.25);j(k,0,m,q,I,W,.009*S,.005*S),ot(h,q,I,W,0,n()*6,1.4,.06,new Te(.8,.28,.03))}F.push({x:k,z:m,r:.4})};O(-169.9,11.6,5.4),O(-169.7,28.4,4.3),ne(-178.87,26.5,2.4),ne(-178.15,26.19,2.1),ne(-172.2,28.4),se(-178,28.1,.75),se(-183.1,12.5,.9),se(-169.4,12.2,.7);const fe=(k,m,S,E,q,I,W=0)=>{const V=Math.hypot(S-k,E-m),H=(S-k)/V,Y=(E-m)/V,le=new Ro(V-W,q-.08,I-.1);le.rotateY(-Math.atan2(Y,H)),le.translate((k+S-W*H)/2,(q-.08)/2,(m+E-W*Y)/2),w.push(le);const ve=Math.round(V*I*260*N);for(let ue=0;ue<ve;ue++){const ee=G(n,0,V-W),ge=n();let Ge=G(n,-.5,.5)*I,ke=G(n,.05,q);ge<.4?ke=q+G(n,-.04,.02):Ge=(ge<.7?-.5:.5)*I+G(n,-.03,.03),ot(p,k+H*ee-Y*Ge,ke,m+Y*ee+H*Ge,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.07*G(n,.8,1.2),At(n,1))}for(let ue=.3;ue<V-W;ue+=.6)F.push({x:k+H*ue,z:m+Y*ue,r:I*.5+.05})};for(const[k,m,S]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){fe(...$(yt,k,1.23),...$(yt,m,1.23),S,.59);for(let E=k+.28;E<m;E+=.47){const[q,I]=$(yt,E,1.11);Z(q,S-.1,I,.24,95,0,f,.072,{col:()=>new Te(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const k of[-1,1]){const m=$(St,-.3,k*1.6),S=$(St,-3.7,k*1.6);fe(...m,...S,k>0?1.1:.74,.68)}fe(Fe.x0+.6,Fe.z1-.55,Fe.x1-2.2,Fe.z1-.55,.85,.7),fe(Fe.x0+.5,Fe.z0+.8,Fe.x0+.5,Fe.z1-2.6,.95,.7),fe(Fe.x0+1.2,Fe.z0+.5,Fe.x1-3,Fe.z0+.5,.8,.6);{const k=Math.round(9e3*N);for(let m=0;m<k;m++){const S=G(n,Fe.x0+.9,Fe.x1-.3),E=G(n,Fe.z0+.9,Fe.z1-1);if(oa(S,E))continue;const q=new Te(G(n,.05,.1),G(n,.12,.2),G(n,.025,.045));ot(u,S,0,E,G(n,-.35,.35),n()*6.3,G(n,-.3,.3),G(n,.06,.11),q)}}for(const k of Ra.trees.slice(1)){const[m,S]=k.point;j(m,0,S,m,k.trunk+.54,S,.065,.04),Z(m,k.trunk+k.crownHeight/2,S,k.crown/2,960,1,f,.076),F.push({x:m,z:S,r:.15})}for(const k of k0.cypresses)K(k.at[0],k.at[1],k.height);for(const k of Wo.planters){const m=(k.o[0]+k.o[1])/2;fe(...$(Xt,k.s[0],m),...$(Xt,k.s[1],m),k.planting.height,.34);for(let S=k.s[0]+.2;S<k.s[1];S+=.37){const[E,q]=$(Xt,S,m);Z(E,G(ae,1.14,1.38),q,.245,126,0,f,.068,{col:()=>new Te(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const k of gs){const[m,S,E,q]=k;for(let I=0;I<3800*N;I++){const W=n(),V=n(),H=Y=>(1-V)*(m[Y]+(S[Y]-m[Y])*W)+V*(q[Y]+(E[Y]-q[Y])*W);ot(u,H(0),.098,H(1),G(n,-.38,.38),n()*6.28,0,G(n,.035,.076),At(n,2))}}for(const k of[-1,1]){const[m,S]=$(dt,-1.55,k*1.34);for(let I=0;I<24;I++)ot(l,m,Ve+.08,S,-G(ae,.14,.83),I*2.4,0,G(ae,.65,1.42),At(ae,0));const[E,q]=$(dt,jt-1.65,k*.83);A.obox(E,q,1,0,.013,.013,2.82,3.46),Z(E,2.78,q,.36,325,1,f,.075);for(let I=0;I<6;I++){const W=I*2.39;for(let V=0;V<11;V++)ot(f,E+Math.cos(W)*.22,2.73-V*.05,q+Math.sin(W)*.22,2.1,W+V,0,.135,At(ae,0))}}O(-122.57,81.95,7.1),_(-138.07,82.45,4.3,2.2,!0),_(-142.07,86.45,5.7,3.4,!1),_(-139.07,98.45,5.5,2.6,!1);for(const[k,m]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ne(k,m,2.6);fe(-138.64,90.42,-134.84,98.71,1.44,.8);for(let k=0;k<32;k++){const m=k/32,S=-138.39+m*3.68,E=90.36+m*8.22;Z(S,G(ae,1.27,1.48),E,G(ae,.21,.32),90,1,f,.085,{col:()=>new Te(.71,.024,.04),frac:.085,sc:h,size:.057})}fe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let k=0;k<9;k++)Z(-134.95-k*.2,1.37,98.66+k*.12,.235,80,1,f,.08,{col:()=>new Te(.71,.024,.04),frac:.09,sc:h,size:.055});fe(-135.95,83.3,-125,82.1,1.15,.65),fe(-124.9,82.1,-118.3,83.5,1.14,.69),fe(-118.2,86.22,-117.1,93.57,1.04,.85),fe(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[k,m]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ne(k,m,2.38);_(-112.4,84.9,5.7,3.3,!1),O(-111.8,89.3,8.7),K(-115.2,86.8,5.4);const de=Ze(23612202);for(const k of[-1,1]){const m=(W,V,H)=>{const[Y,le]=$(be,Pt.a0+W,k*V);return[Y,we+H,le]},S=m(.58,1.18,0),E=m(.26,1.09,1.19),q=m(.205,.99,2.28);j(...S,...E,.031,.019),j(...E,...q,.019,.013);const I=k>0?6:3;for(let W=0;W<I;W++){const V=.24+.77*W/(I-1),H=k>0&&(W===2||W===4||W===5),Y=m(.095,V+.08,2.47+de()*.055),le=m(-.21,V,H?2.74+de()*.26:2.45+de()*.12);j(...q,...Y,.01,.007),j(...Y,...le,.007,.004);const ve=m(-.25,V-.08,le[1]-we-.16);j(...le,...ve,.004,.002);for(const[ue,ee]of[[Y,le],[le,ve]])for(let ge=0;ge<29*N;ge++){const Ge=de(),ke=ue[0]+Ge*(ee[0]-ue[0]),De=ue[1]+Ge*(ee[1]-ue[1]),Re=ue[2]+Ge*(ee[2]-ue[2]);ot(f,ke,De,Re,de()*3,ge*2.4,de()*6,G(de,.064,.125),At(de,1).multiplyScalar(G(de,.78,1.68))),H&&ge%4===0&&ot(i,ke,De,Re,de()*6,de()*6,de()*6,.078,_0(de))}}}const ye=Ze(2361),he=(k,m,S=.065)=>{const[E,q]=$(be,Pt.a1-S,k);return[E,we+m,q]},Ce=he(-.74,.65),Me=he(-.49,1.06);j(...he(-1.09,0,.2),...Ce,.026,.018),j(...Ce,...Me,.018,.012);for(const k of[-.96,-.69,-.38,-.16,.31,.72,.94]){const m=he(k*.78-.13,G(ye,1.43,1.89)),S=he(k,G(ye,1.94,2.24),.1);j(...Me,...m,.008,.005),j(...m,...S,.005,.002);for(let E=0;E<42*N;E++){const q=ye(),I=m[0]+q*(S[0]-m[0]),W=m[1]+q*(S[1]-m[1]),V=m[2]+q*(S[2]-m[2]);ot(f,I,W,V,ye()*3,E*2.4,ye()*6,G(ye,.055,.098),At(ye,1))}}const re=[f.build("leaves"),p.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),d.build("blades"),u.build("lawn-tufts"),x.build("fallen-petals"),g.build("dry-leaves"),y.build("herbs"),st.build("elena-straps")];if(A.vertexCount){const k=new je(A.build(),e.ironBlack);k.castShadow=!0,k.receiveShadow=!0,r.add(k)}for(const k of re)k&&r.add(k);const pe=(k,m,S)=>{if(!k.length)return;const E=Z0(k),q=new je(E,m);q.castShadow=!0,q.receiveShadow=!0,q.name=S,r.add(q)};return pe(z,e.bark,"trunks"),M.length&&pe(M,ca(new Te(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),pe(D,e.palmBark,"palm-trunks"),pe(C,e.foliageCore,"hedge-cores"),pe(w,e.foliageCore,"foliage-cores"),pe(b,e.soilMound,"soil-mounds"),{group:r,obstacles:F,emitters:X}}function Z0(e){const o=[],t=[],a=[],s=[];for(const n of e){const f=(n.index,n),p=o.length/3,l=f.getAttribute("position"),i=f.getAttribute("normal"),h=f.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),h?a.push(h.getX(c),h.getY(c)):a.push(0,0);if(f.index)for(let c=0;c<f.index.count;c++)s.push(f.index.getX(c)+p);else for(let c=0;c<l.count;c++)s.push(p+c);n.dispose()}const r=new a0;return r.setAttribute("position",new ht(o,3)),r.setAttribute("normal",new ht(t,3)),r.setAttribute("uv",new ht(a,2)),r.setIndex(o.length/3>65535?new gn(s,1):new wn(s,1)),r.computeBoundingSphere(),r}let Kt=[],ro=[];function q0(e,o,t,a,s=28){const r=new yn(e.map(([n,f])=>new Mt(n,f)),s);return r.translate(o,t,a),r}function ha(e,o,t=0){for(const a of s0)if(I0(a,e,o).d<=a.hw+t)return!0;for(const a of Tt)if(Wt(a,e,o,t))return!0;return e>Fe.x0-t&&e<Fe.x1+t&&o>Fe.z0-t&&o<Fe.z1+t}function Ji(){const e=[];for(const t of s0)for(const a of Jr(t,t.front))e.push([_t(a)]);e.push([_t(kt(be,-2.6,Ft+.01,-Ee-.3,Ee+.3))]);for(const{side:t,bays:a}of bo)for(const s of a)e.push([_t(kt(be,s-Q0/2-.04,s+Q0/2+.04,t*(Ee+.25),t*(Ee+Lo+.12)))]);e.push([_t(kt(be,pt.a0,pt.a1,-pt.hw,pt.hw))]),e.push([_t(kt(be,Pt.a0-.01,Pt.a1+.3,-1.7-.32,Pt.hw+.32))]),e.push([_t(kt(xt,-1,Ct+1.05,-rt-.3,rt+.3))]),e.push([_t([[Fe.x0,Fe.z0],[Fe.x1,Fe.z0],[Fe.x1,Fe.z1],[Fe.x0,Fe.z1]])]);for(const t of gs)e.push([_t(t)]);e.push([_t(En)]),e.push([_t(kt(Vo,-.4,4.55,-.6,.6))]),e.push([_t(kt(dt,-1.2,jt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([_t(o)]),e}function _t(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function cn(e,o,t){for(const a of e){if(!g0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)g0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function J0(e){return(o,t,a,s,r,n,f)=>{const p=(t+a)/2,l=(s+r)/2,i=e.p[0]+e.d[0]*p+e.n[0]*l,h=e.p[1]+e.d[1]*p+e.n[1]*l;o.obox(i,h,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,f)}}function ec(e,o,t,a,s,r){const n=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],f=n(t,.02),p=n(a,.02),l=n(a,r),i=n(t,r),h=s-r*.38;e.awning.quad([f[0],s,f[1]],[i[0],h,i[1]],[l[0],h,l[1]],[p[0],s,p[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[l[0],h-.2,l[1]],[l[0],h,l[1]]);const c=J0(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,h-.02,h)}function tc(e,o,t,a,s){const r=J0(o),n=s/2;b0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const d of[t-n+.1,t,t+n-.1])r(e.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let d=t-n+.04;d<=t+n-.03;d+=.12)r(e.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(e.timber,t+d*n-.035,t+d*n+.035,0,.95,a+.95,a+1);for(let u=.08;u<.9;u+=.12)r(e.ironB,t+d*n-.009,t+d*n+.009,u-.009,u+.009,a,a+.95)}const f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],p=a+2.55,l=f(t-n-.15,0),i=f(t+n+.15,0),h=f(t+n+.15,1.15),c=f(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],p-.42,c[1]],[h[0],p-.42,h[1]],[i[0],p,i[1]],[l[0],p,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],p-.05,l[1]],[i[0],p-.05,i[1]],[h[0],p-.46,h[1]],[c[0],p-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,p-.5,p-.42);for(const d of[-1,1])r(e.timberDark,t+d*(n+.05)-.05,t+d*(n+.05)+.05,0,1.05,p-.5,p-.42),r(e.timberDark,t+d*(n+.05)-.04,t+d*(n+.05)+.04,0,.08,p-1.1,p-.42)}function Os(e,o,t,a,s=e.pane){const r=a-.51,[n,f]=$(o,t,0);for(const p of[-.077,.077])for(const l of[-.077,.077])qe(e.ironB,o,t+p-.006,t+p+.006,l-.006,l+.006,r,r+.245);if(o===be){Kt.push(q0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,f));for(const[h,c]of[[.252,.132],[.28,.084],[.345,.019]])Kt.push(new H0(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+h,f));const p=kt(o,t-.074,t+.074,-.074,.074);for(let h=0;h<p.length;h++){const[c,v]=p[h],[d,u]=p[(h+1)%p.length];s.quad([c,r,v],[d,r,u],[d,r+.244,u],[c,r+.244,v])}e.ironB.horizontal(kt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=kt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[h,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=kt(o,t-h,t+h,-h,h);for(let d=0;d<4;++d){const u=(d+1)%4;e.ironB.quad([l[d][0],i,l[d][1]],[l[u][0],i,l[u][1]],[v[u][0],r-c,v[u][1]],[v[d][0],r-c,v[d][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else qe(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);qe(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Kt.push(q0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,f)),o===be?Kt.push(q0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,f)):Kt.push(q0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,f))}function ln(e,o,t,a,s,r,n,f){const p=[o.d[0]*Math.cos(n)*f+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*f+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,h=l+p[0]*(a/2),c=i+p[1]*(a/2),v=[p[0]*f,p[1]*f];e.timber.obox(h,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(h,c,v[0],v[1],a,.035,r-.06,r);for(const d of[-1,1])e.timber.obox(h+p[0]*d*(a/2-.025),c+p[1]*d*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let d=s+.08;d<r-.08;d+=.055)e.timber.obox(h,c,v[0],v[1],a-.08,.026,d,d+.035)}function Ut(e,o,t,a,s,r,n,f=e.timber){o(f,t,t+.05,n,n+.035,s,r),o(f,a-.05,a,n,n+.035,s,r),o(f,t,a,n,n+.035,s,s+.06),o(f,t,a,n,n+.035,r-.06,r);for(let l=s+.08;l<r-.08;l+=.055)o(f,t+.04,a-.04,n+.005,n+.035-.004,l,l+.035)}function ua(e,o,t,a,s,r,n){const f=a/2+.06,p=.016;for(let l=t-f+.05;l<=t+f-.04;l+=.105)o(e.ironG,l-p/2,l+p/2,n-p,n,s-.02,r+.02);for(const l of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-f,t+f,n-p*1.4,n+.004,l-.012,l+.012),o(e.ironG,t-f-.01,t-f+.01,.01,n,l-.01,l+.01),o(e.ironG,t+f-.01,t+f+.01,.01,n,l-.01,l+.01);for(let l=s+.2;l<r-.1;l+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,n,l-.008,l+.008),o(e.ironG,t+f-.008,t+f+.008,.02,n,l-.008,l+.008);o(e.painted,t-f-.08,t+f+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-f-.04,t+f+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-f-.05,t+f+.05,0,n+.05,s-.1,s-.03)}let ls=[];function Xn(e,o,t,a){e({obox:(r,n,f,p,l,i,h)=>ls.push([r,n,h,a])},o-.01,o+.01,0,.002,t,t+.01)}function b0(e,o,t,a,s,r){const n=a/2;Xn(o,t,s-.11,n+.08);const f=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,f,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,f,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,f,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,f+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,f-.02,s-.11,s-.06)}function oc(e,o,t,a,s){const r=a/2,n=2.12,f=s()<.7?e.timber:e.timberDark;o(f,t-r,t+r,-.04,0,0,n);const p=a>1.15?2:1,l=a/p;for(let i=0;i<p;i++){const h=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(f,h+.09,h+l-.09,0,.022,v,v+.52)}o(e.ironB,h+l*(i===0?.85:.15)-.015,h+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),Xn(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function Kn(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function da(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function sc(e,o,t){const a=J0(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,f=Pn.some(({facade:l})=>[o.p,o.q].every(([i,h])=>l.some(([c,v])=>Math.hypot(i-c,h-v)<.001))),p=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),h=t(),c=h<.62&&t()<.55;!f&&h<.62?(b0(e,a,i,.8,1,2),c?(Ut(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Ut(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Ut(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Ut(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&h<.8&&(b0(e,a,i,.5,1.45,1.95),ua(e,a,i,.5,1.45,1.95,.1)),p&&t()<.85&&(b0(e,a,i,.8,3.55,4.75),t()<.5?(Ut(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Ut(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Ut(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Ut(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Kn(e,a,i+.9,.3)}s>3&&t()<.6&&da(e,a,s-.25,o.H)}function ac(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function nc(e,o,t,a){b0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Zn(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,f=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:f,hanging:!1})}function rc(e,o,t,a){const s=J0(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),f=r/n,p=o.H>4.5;for(let l=0;l<n;l++){const i=f*(l+.5),h=t();if(h<.42?(b0(e,s,i,.95,.85,1.95),t()<.6&&(Ut(e,s,i-.46,i-.01,.86,1.94,.008),Ut(e,s,i+.01,i+.46,.86,1.94,.008)),ua(e,s,i,.95,.85,1.95,.26),t()<.5&&Kn(e,s,i+.85,.32)):h<.62?oc(e,s,i,t()<.5?1:1.4,t):h<.78&&(b0(e,s,i,.6,1.25,1.85),ua(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&t()<.6&&ec(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),p&&o.kind==="pool"&&t()<.5)tc(e,o,i,3.3,Math.min(1.9,f*.8));else if(p){const c=t();if(c<.55){b0(e,s,i,.9,3.55,4.85);const v=fn(t)*1.3+.15,d=fn(t)*1.3+.15;ln(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),ln(e,o,i+.58,.46,3.55,4.85,d,1)}else c<.75?nc(e,s,i,3.3):c<.85&&(b0(e,s,i,.9,3.55,4.85),Ut(e,s,i-.46,i-.01,3.56,4.84,.06),Ut(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Zn(e,s,Math.min(r-.3,i+f*.5),2.25,a,o)}r>3&&t()<.75&&da(e,s,.25,o.H),r>7&&t()<.5&&da(e,s,r-.25,o.H)}function fn(e){return e()}function ic(e,o){const t=J0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function zo(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],p=f(-.05,.55),l=f(o.len+.05,.55),i=f(o.len+.05,-s),h=f(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([p[0],n,p[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[h[0],n+r,h[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[p[0],n-.05,p[1]],[h[0],n+r-.05,h[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([p[0],n-.05,p[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[h[0],n+r-.05,h[1]]);const v=J0(o);for(let d=.18;d<o.len-.1;d+=.5)v(e.timberDark,d-.04,d+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[d,u]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const b=new Vt(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(d+o.d[0]*w-o.n[0]*.028,n+.018,u+o.d[1]*w-o.n[1]*.028),ro.push(b)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const d of[-.05,o.len+.05]){const u=f(d,.55),w=f(d,-s);e.stucco.quad([u[0],n-.05,u[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[u[0],n-.03,u[1]]),e.stucco.quad([u[0],n-.03,u[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[u[0],n-.05,u[1]])}}function W0(e,o,t,a,s,r,n,f){const p=new B0;p.moveTo(-t,a),p.lineTo(-r,a),p.lineTo(-r,n),p.absarc(0,n,r,Math.PI,0,!0),p.lineTo(r,a),p.lineTo(t,a),p.lineTo(t,s),p.lineTo(-t,s),p.lineTo(-t,a);const l=new co(p,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,h]=$(e,o,0),c=new Jt().makeBasis(new U(e.az,0,-e.ax),new U(0,1,0),new U(e.ax,0,e.az));return c.setPosition(i,0,h),l.applyMatrix4(c),l}function qe(e,o,t,a,s,r,n,f){const[p,l]=$(o,(t+a)/2,(s+r)/2);e.obox(p,l,o.ax,o.az,a-t,r-s,n,f)}function cc(e){const o=new Le,t=new Bt;t.name="architecture";const a=new Le,s={stucco:new Le,painted:new Le,glass:new Le,timber:new Le,timberDark:new Le,ironG:new Le,ironB:new Le,terra:new Le,eaveClay:new Le,roof:new Le,lantern:new Le,ceramic:new Le,rubber:new Le,soffit:new Le,pane:new Le,awning:new Le,shutterG:new Le,coir:new Le,hose:new Le},r=[],n=[],f=[],p=[],l=vt(e0.origin,e0.along),i=[];Kt=[],ro=[],ls=[];const h=Ji();for(const T of X1)h.push([_t(T)]);const c=_s.filter(T=>!T.passage||T.passage==="Calle Elena covered walkway").map(T=>[_t(T.ring),...T.holes.map(_t)]);let v=[];try{v=Ta.difference(Ta.union(c[0],...c.slice(1)),...h)}catch(T){console.warn("pilot: clipping failed",T),v=c.map(_=>_)}const d=(T,_)=>{for(const O of _s)if(g0(T,_,O.ring)){const K=L0(O.id)/4294967296;return O.floors>=2?5.75+K*.5:O.floors===1?3.15+K*.3:2.6}return 5.9};for(const T of v){const _=T[0];if(Math.abs(is(_))<1.5)continue;let O=0,K=0;for(const se of _)O+=se[0],K+=se[1];O/=_.length,K/=_.length;let ce=d(O,K);if(!g0(O,K,_)){const se=_[0],ne=_[1];ce=d((se[0]+ne[0])/2+.01,(se[1]+ne[1])/2+.01)}s.stucco.seed=L0(String(O.toFixed(1)))%997/997;const te=Ze(L0(O.toFixed(1)+"/"+K.toFixed(1)))()<.62,J=T.map((se,ne)=>{const fe=se.slice(0,-1),de=is(fe);return(ne===0?de>0:de<0)?fe:fe.slice().reverse()});for(const se of J)for(let ne=0;ne<se.length;ne++){const fe=se[ne],de=se[(ne+1)%se.length],ye=de[0]-fe[0],he=de[1]-fe[1],Ce=Math.hypot(ye,he);if(Ce<.05)continue;const Me=[ye/Ce,he/Ce],re=[Me[1],-Me[0]],[pe,k]=Ye(zt,(fe[0]+de[0])/2,(fe[1]+de[1])/2);(pe>-2&&pe<32&&Math.abs(k)<12?a:s.stucco).quad([de[0],-.02,de[1]],[fe[0],-.02,fe[1]],[fe[0],ce,fe[1]],[de[0],ce,de[1]],0,-.02);const S=(fe[0]+de[0])/2+re[0]*.5,E=(fe[1]+de[1])/2+re[1]*.5;if(K1(S,E))continue;let q="back";for(const le of s0)I0(le,S,E).d<le.front+.6&&(q="lane");S>Fe.x0&&S<Fe.x1&&E>Fe.z0&&E<Fe.z1&&(q="pool");{const le=E>68?na:aa,ve=le[0]-S,ue=le[1]-E,ee=Math.hypot(ve,ue);q==="back"&&ee<30&&(ve*re[0]+ue*re[1])/ee>.55&&Ce>2.5&&(q="pool")}const I=Wt(Tt[0],S,E,.6)||Wt(Tt[1],S,E,.8)||Wt(Tt[3],S,E,.8);I&&(q="back");const V=j1(S,E)?hs([...Object.values(s).map(le=>le.idx),Kt,ro,n,ls]):void 0,H={p:fe,q:de,d:Me,n:re,len:Ce,H:ce,kind:q};let Y=.2;{const le=(fe[0]+de[0])/2,ve=(fe[1]+de[1])/2;for(;Y<8&&g0(le-re[0]*Y,ve-re[1]*Y,_);)Y+=.2}if(q==="back"&&!I&&se===J[0]&&Ce>2.4){const le=(fe[0]+de[0])/2+re[0]*1.6,ve=(fe[1]+de[1])/2+re[1]*1.6;let ee=le>Co.x0-12&&le<Co.x1+12&&ve>Co.z0-12&&ve<Co.z1+12&&!cn(v,le,ve);for(const ge of Tt)Wt(ge,le,ve,.6)&&(ee=!1);ee&&sc(s,H,Ze(L0("b"+fe[0].toFixed(2)+","+fe[1].toFixed(2))))}if(q==="lane"||q==="pool"){const le=Ze(L0(fe[0].toFixed(2)+","+fe[1].toFixed(2)));rc(s,H,le,n),le()<.35&&Ce>2&&f.push({p:fe,q:de,n:re,top:Math.min(ce,3.2)})}ne<0||se!==J[0]||(te||q==="lane"||q==="pool"?Ce>.8&&zo(s,H,Y/2-.05):Ce>.3&&ic(s,H)),V==null||V()}if(te&&Math.abs(is(_))>28&&g0(O,K,_)){const se=Ze(L0("ch"+O.toFixed(1))),ne=O+(se()-.5)*1.5,fe=K+(se()-.5)*1.5;g0(ne,fe,_)&&ac(s,ne,fe,ce-.1,1.7+se()*.5)}try{s.painted.horizontal(J[0],ce,!0,void 0,J.slice(1))}catch{}}const u=be,w=6.15,b=Ft;s.painted.horizontal(kt(u,0,b,-Ee-.26,Ee+.26),x0,!1),qe(s.stucco,u,0,b,-Ee-.3,Ee+.3,x0,w);const{risers:x,rampLength:g,rampAcross:y}=Gt.level;qe(s.terra,u,x[2]+.04,b,-Ee,y[0],0,we-.001),qe(s.terra,u,Gt.level.rampLength,b,y[0],Ee,0,we-.001),qe(s.terra,u,pt.a0,pt.a1,-pt.hw,pt.hw,0,we-.001);const P=we/x.length;for(let T=0;T<2;T++){const _=x[T];qe(s.painted,u,_,x[T+1],-Ee,y[0],0,(T+1)*P-.03),qe(s.terra,u,_+.04,x[T+1],-Ee,y[0],(T+1)*P-.03,(T+1)*P),qe(s.painted,u,_,_+.04,-Ee,y[0],(T+1)*P-.03,(T+1)*P+.004)}qe(s.painted,u,x[2],x[2]+.04,-Ee,y[0],0,we+.004);{const T=y[0],_=Ee,O=$(u,0,T),K=$(u,0,_),ce=$(u,g,T),te=$(u,g,_);s.rubber.quad([O[0],.005,O[1]],[K[0],.005,K[1]],[te[0],we,te[1]],[ce[0],we,ce[1]]),s.painted.quad([O[0],0,O[1]],[ce[0],0,ce[1]],[ce[0],we,ce[1]],[O[0],.005,O[1]])}const A=[];A.push(W0(u,-.3,Ee+.3,0,w,Ee-.05,1.72,.3)),A.push(W0(u,b-.3,Ee+.3,we-.01,w,1.15,we+1.42,.32));for(const[T,_]of[[b-.36,b-.3],[b+.02,b+.08]])for(const O of[-1,1]){const K=O<0?-Ee:1.15,ce=O<0?-1.15:Ee;qe(s.painted,u,T,_,K,ce,we+1.37,we+1.45),s.painted.horizontal(kt(u,T,_,K,ce),we+1.37,!1)}for(const T of[-1,1])qe(s.painted,u,b-.36,b+.08,T*1.15-.04,T*1.15+.04,we+1.37,we+1.45);for(const T of[-1,1])qe(s.painted,u,-.36,-.28,T*(Ee-.05),T*(Ee+.3),1.67,1.75);const z=pt;qe(s.stucco,u,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),qe(s.stucco,u,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const M=F0.opening/2+F0.pierWidth/2,D=.075,C=M-F0.pierWidth/2,F=(C+D)/2,X=we+F0.height,N=z.a1;for(const T of[-M,0,M]){const _=T===0?D:F0.pierWidth/2;qe(s.painted,u,N-.13,N+.13,T-_,T+_,we,X),qe(s.painted,u,N-.17,N+.17,T-_-.04,T+_+.04,X-.12,X)}const j=(T,_,O,K,ce,te)=>{const J=se=>{const ne=Math.abs(se),fe=ne<K?ne/K:1+(ne-K)/(O-K);return ce+te*(.74-.26*Math.cos(fe*Math.PI))};for(const se of[!1,!0]){const ne=new B0,fe=se?.36:.28;ne.moveTo(-O,se?J(-O)-.044:ce);for(let Ce=1;Ce<=24;Ce++){const Me=O*(Ce/12-1);ne.lineTo(Me,se?J(Me)-.044:ce)}for(let Ce=24;Ce>=0;Ce--){const Me=O*(Ce/12-1);ne.lineTo(Me,J(Me)-(se?0:.044))}ne.closePath();const de=new co(ne,{depth:fe,bevelEnabled:!1}),[ye,he]=$(u,T-fe/2,_);de.applyMatrix4(new Jt().makeBasis(new U(-u.cx,0,-u.cz),new U(0,1,0),new U(u.ax,0,u.az)).setPosition(ye,0,he)),A.push(de)}};j(N,0,z.hw,F,X,F0.headHeight);for(const T of[-1,1]){const _=T*F,O=(C-D)/2,K=(J,se,ne,fe)=>qe(s.ironB,u,N-se,N+se,_+J-se,_+J+se,we+ne,we+fe);for(const J of[-1,1]){K(J*(O-.02),.019,.05,2.095);const se=J*(O-.02)*.63;K(se,.011,.05,.998),K(se,.011,1.082,2.095);const[ne,fe]=$(u,N,_+se),de=new H0(.045,.01,6,16);de.rotateY(Math.atan2(-u.cz,u.cx)).translate(ne,we+1.04,fe),Kt.push(de),K(J*(O-.02)*.31,.009,.05,2.095);for(const ye of[-1,1]){const he=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ce,Me])=>{const[re,pe]=$(u,N,_+J*Ce);return new U(re,we+1.04+ye*Me,pe)});Kt.push(new ba(new bs(he),14,.007,5,!1))}}K(0,.01,.05,2.095);const ce=_+T*(O-.02),te=_-T*(O-.055);qe(s.ironB,u,N-.041,N+.029,te-.05,te+.05,we+.89,we+1.065);for(const J of[.17,1.69]){qe(s.ironB,u,N-.031,N+.031,ce-.049,ce+.049,we+J,we+J+.045);const[se,ne]=$(u,N-.028,ce);Kt.push(q0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],se,we+J-.02,ne,10))}for(const J of[.05,2.05])qe(s.ironB,u,N-.034,N+.034,_-O,_+O,we+J,we+J+.045)}const B=Pt,Z=we+2.25;for(const T of[-1,1]){const _=(ce,te,J,se,ne,fe,de)=>qe(ce,u,te,J,T>0?se:-ne,T>0?ne:-se,fe,de);_(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,Z),_(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,Z,Z+.07),_(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,we,we+.16);const O=$(u,T>0?B.a0+.4:B.a1-.4,T*B.hw),K=$(u,T>0?B.a1-.4:B.a0+.4,T*B.hw);f.push({p:O,q:K,n:[-u.cx*T,-u.cz*T],top:Z+.05});for(let ce=B.a0+.6;ce<B.a1-.4;ce+=.6){const[te,J]=$(u,ce,T*(B.path+B.hw)/2+T*.05);p.push({x:te,z:J,nx:u.cx*T,nz:u.cz*T,width:B.hw-B.path-.12,lane:"garden",s:ce})}}for(const T of[-1,1]){const _=(ce,te,J,se,ne,fe,de)=>qe(ce,u,te,J,T>0?se:-ne,T>0?ne:-se,fe,de);_(s.stucco,z.a0,z.a1+.3,z.hw,z.hw+.3,3.4,6.14),_(s.painted,z.a0,z.a1+.32,z.hw-.025,z.hw+.32,6.14,6.22),_(s.stucco,z.a1+.1,z.a1+.3,z.hw+.3,B.hw,0,6.14),_(s.painted,z.a1+.08,z.a1+.32,z.hw+.32,B.hw,6.14,6.22),_(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,Z+.07,6.14),_(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const O=z.a1-(T>0?.98:1.38),K=T>0?3.63:3.82;_(s.timberDark,O-.44,O+.44,z.hw-.055,z.hw,K,5.25);for(let ce=0;ce<2;ce++){const te=O-.395+.405*ce;_(s.shutterG,te,te+.385,z.hw-.071,z.hw-.055,K+.04,5.21)}_(s.terra,O-.5,O+.5,z.hw-.2,z.hw,K-.065,K),s.painted.horizontal(kt(u,O-.5,O+.5,T*z.hw,T*(z.hw-.2)),K-.065,!1);for(let ce=-4;ce<=4;ce++)_(s.ironB,O+ce*.11-.009,O+ce*.11+.009,z.hw-.168,z.hw-.15,K,K+.88);_(s.ironB,O-.46,O+.46,z.hw-.18,z.hw-.14,K+.88,K+.915);for(const ce of[O-.46,O+.44])_(s.ironB,ce,ce+.02,z.hw-.14,z.hw,K+.88,K+.915)}{const O=(K,ce,te,J,se,ne)=>qe(K,u,27.85-J,27.85+J,-.52+ce,-.52+te,se,ne);for(const K of[-1,1]){const ce=K*.575;O(s.painted,Math.min(.99*K,1.54*K),Math.max(.99*K,1.54*K),.14,0,2.56);for(let te=-3;te<=3;te++){const J=ce+te*.135;O(s.ironB,J-.013,J+.013,.017,.04,2.3)}for(const te of[.04,2.26])O(s.ironB,ce-.415,ce+.415,.021,te,te+.04);if(K<0)for(let te=0;te<6;te++){const J=ce-.405+te*.135;qe(s.timber,u,27.85+.028,27.85+.075,-.52+J,-.52+J+.133,0,2.3)}}O(s.painted,-.16,.16,.14,0,2.3),O(s.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),qe(s.painted,u,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),qe(s.stucco,u,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const ie=_s.find(T=>T.id==="6265201UF1366N_part2");if(ie){const[T,_]=[...ie.ring].sort((Me,re)=>Ye(u,...Me)[0]-Ye(u,...re)[0]).slice(0,2).sort((Me,re)=>Ye(u,...Me)[1]-Ye(u,...re)[1]),O=_[0]-T[0],K=_[1]-T[1],ce=Math.hypot(O,K),te=ce/2,J=vt([(T[0]+_[0])/2,(T[1]+_[1])/2],[K,-O]),se=(Me,re,pe,k,m,S,E)=>qe(Me,J,re,pe,k,m,S,E),ne=2.17,fe=1.08,de=4.22,ye=5.44,he=6.06,Ce=2.2;A.push(W0(J,0,te,0,de,fe,ne,.32)),se(s.stucco,.32,Ce,-te,te,ne+fe,he),s.soffit.horizontal(kt(J,.32,Ce,-fe,fe),ne+fe,!1),se(s.painted,0,.32,-te,te,ye,he),se(s.painted,-.035,.32,-.083,.083,de,ye),se(s.painted,-.055,0,-te,te,ye,ye+.07),se(s.painted,-.052,0,-te,te,de-.1,de),se(s.ironB,-.065,0,-.054,.054,3.55,3.92),se(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),se(s.pane,-.342,-.158,-.092,.092,3.51,3.83),se(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),se(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Me of[-.092,.092])se(s.ironB,-.353,-.329,Me-.012,Me+.012,3.51,3.83);for(const Me of[-1,1]){const re=(pe,k,m,S,E,q,I)=>se(pe,k,m,Me>0?S:-E,Me>0?E:-S,q,I);re(s.stucco,.32,Ce,fe,te,0,ne+fe),re(s.painted,0,.32,te-.16,te,de,ye),re(s.timberDark,.12,.32,.083,te-.16,de,ye);for(let pe=0;pe<3;pe++){const k=(te-.3)/3,m=.12+pe*k;if(pe===2){re(s.timberDark,.065,.12,m,m+k-.035,de+.06,ye-.065);for(let S=0;S<14;S++){const E=de+.092+.074*S;re(s.timber,.043,.065,m+.023,m+k-.058,E,E+.042)}}else re(s.glass,.1,.12,m,m+k-.035,de+.06,ye-.065);pe<2&&re(s.timberDark,.085,.1,m,m+k-.035,de+.67,de+.703)}}for(const Me of[-1,1]){const re=Me<0?-te+.16:.083,pe=Me<0?-.083:te-.16;se(s.painted,-.075,.12,re,pe,de,de+.045),s.painted.horizontal(kt(J,-.075,0,re,pe),de,!1)}for(let Me=0;Me<16;Me++){const[re,pe]=$(J,-.589,(Me-7.5)*ce/16),k=new H0(.074,.012,5,9,Math.PI);k.rotateY(Math.atan2(-J.cz,J.cx)).translate(re,he-.081,pe),ro.push(k)}zo(s,{p:_,d:[-J.cx,-J.cz],n:[-J.ax,-J.az],len:ce,H:he},1.7)}qe(s.painted,u,B.a1-.032,B.a1+.232,-1.7,B.hw,Z,Z+.055),qe(s.terra,u,B.a0,B.a1+.3,-1.7,B.hw,0,we-.001),qe(s.painted,u,B.a1,B.a1+.2,-1.7,B.hw,we,Z),f.push({p:$(u,z.a0+.2,z.hw),q:$(u,z.a1-.2,z.hw),n:[-u.cx,-u.cz],top:3.4}),f.push({p:$(u,z.a1-.2,-z.hw),q:$(u,z.a0+.2,-z.hw),n:[u.cx,u.cz],top:3.4});const R=[],L=[],Q=new Le,me=(T,_,O,K)=>{const[ce,te]=$(u,T,_),J=new U(-Math.sign(_)*u.cx,0,-Math.sign(_)*u.cz),se=new wo().setFromUnitVectors(new U(0,1,0),J),ne=q0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);R.push(ne.applyQuaternion(se).translate(ce,we+O,te)),R.push(new rs(K,14,10).translate(ce+.045*J.x,we+O,te+.045*J.z))};for(const{side:T,along:_,width:O,height:K,bays:ce}of bo){const te=(he,Ce,Me,re,pe,k,m)=>qe(he,u,Ce,Me,T*Ee-Math.max(T*re,T*pe),T*Ee-Math.min(T*re,T*pe),we+k,we+m),J=_-O/2,se=_+O/2,ne=6.55,fe=Q0/2,de=ce[0]-fe,ye=ce[1]+fe;for(const[he,Ce]of[[0,de],[ce[0]+fe,J-.1],[se+.1,ce[1]-fe],[ye,ne-.44],[ne+.44,b]])te(s.painted,he,Ce,-Lo-.06,0,-we,2.65);te(Q,de,ye,-.025,.016,-.04,u0),te(s.painted,J-.1,se+.1,-.3,0,K+.08,2.65),s.painted.horizontal(kt(u,J-.1,se+.1,T*Ee,T*(Ee+.27)),we+K+.08,!1),te(s.terra,J-.1,se+.1,-.26,-.025,0,u0);for(const he of ce){const Ce=he-fe,Me=he+fe,re=Lo,pe=u0;te(s.terra,Ce,Me,-re-.04,-.025,0,pe);const k=new B0;k.moveTo(-fe,2.1),k.quadraticCurveTo(0,2.32,fe,2.1),k.lineTo(fe,2.65),k.lineTo(-fe,2.65),k.closePath();const m=new co(k,{depth:re+.05,bevelEnabled:!1,curveSegments:18}),[S,E]=$(u,he,T*Ee+Math.min(T,0)*(re+.05));m.applyMatrix4(new Jt().makeBasis(new U(u.ax,0,u.az),new U(0,1,0),new U(u.cx,0,u.cz)).setPosition(S,we,E));const q=new je(m,e.painted);q.castShadow=q.receiveShadow=!0,t.add(q);const I=T>0&&he===ce[1],W=I?s.timberDark:s.timber,V=(H,Y,le,ve,ue,ee,ge)=>te(H,he+Y,he+le,ve-re,ue-re,pe+ee,pe+ge);V(s.timberDark,-fe,fe,-.07,-.015,0,2.14),V(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const H of[-1,1])V(s.timberDark,H*.438-.023,H*.438+.023,-.016,.036,0,2.045),V(W,H*.373-.036,H*.373+.036,.007,.026,.02,1.98);for(const H of[.02,.82,1.9])V(W,-.34,.34,.007,.026,H,H+.08);for(let H=0;H<6;H++){const Y=-.33+H*.11,le=W.seed;for(const[ve,ue]of[[.1,.82],[.9,1.9]])I&&(W.seed=-(ue-ve)),V(W,Y,Y+.106,.008,.017,ve,ue);W.seed=le}V(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const H of[-.11,0,.11]){const[Y,le]=$(u,he+H,T*(Ee+re-.034));L.push(new Vt(.011,.011,.36,10).translate(Y,we+pe+1.36,le));for(const ge of[1.19,1.53]){const[Ge,ke]=$(u,he+H,T*(Ee+re-.023));Kt.push(new rs(.017,10,6).translate(Ge,we+pe+ge,ke))}const[ve,ue]=$(u,he,T*(Ee+re-.051)),ee=new wo().setFromUnitVectors(new U(0,1,0),new U(u.ax,0,u.az));L.push(new Vt(.01,.01,.36,10).applyQuaternion(ee).translate(ve,we+pe+1.36+H,ue))}if(me(he-.32,T*(Ee+re-.025),pe+.86,.03),I)te(s.terra,he-.307,he+.307,-.82,-.203,pe,pe+.004);else{te(s.painted,he-.37,he+.37,-.82,-.14,pe,pe+.004);for(let H=0;H<9;H++){const Y=he-.32+.08*H;te(s.ceramic,Y-.026,Y+.026,-.207,-.155,pe+.004,pe+.006)}for(const H of[-1,1])for(let Y=0;Y<7;Y++){const le=he+H*.327,ve=-.28-Y*.08;te(s.ceramic,le-.026,le+.026,ve,ve+.05,pe+.004,pe+.006)}}te(s.coir,he-.29,he+.29,-.81,-.22,pe+.004,pe+.019),te(s.painted,Ce,Ce+.022,-.46,-.38,1.16,1.25)}te(s.timberDark,J-.1,se+.1,-.25,-.19,u0,K+.08);for(const he of[J-.1,se])te(s.timberDark,he,he+.1,-.19,-.135,u0,K),te(s.timber,he+.016,he+.084,-.135,-.128,u0,K);te(s.timberDark,J-.1,se+.1,-.19,-.135,K,K+.08),te(s.timber,J-.084,se+.084,-.135,-.128,K,K+.064);for(const he of[J,_]){const Ce=he+O/2;te(s.timberDark,he+.004,Ce-.004,-.19,-.16,u0+.004,K);for(const[Me,re]of[[.12,.79],[.9,K-.1]]){const pe=(m,S)=>{const E=he+.06+m,q=Ce-.06-m,I=Me+m,W=re-m,V=(Y,le)=>{const[ve,ue]=$(u,Y,T*(Ee+S));return[ve,we+le,ue]},H=[V(E,I),V(q,I),V(q,W),V(E,W)];return T===1?H.reverse():H};let k=pe(0,.16);for(const[m,S]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const E=pe(m,S);for(let q=0;q<4;++q){const I=(q+1)%4;(m===.028||m===.037?s.timber:s.timberDark).quad(k[q],k[I],E[I],E[q])}k=E}s.timber.quad(k[0],k[1],k[2],k[3],he,Me)}}for(const he of[-.042,.042])for(const Ce of[.24,.85,1.81]){const[Me,re]=$(u,_+he,T*(Ee+.154));R.push(q0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Me,we+Ce-.03,re,10))}me(_+T*(O/2-.042),T*(Ee+.16),.85,.021),te(s.painted,ne-.44,ne+.44,-.3,0,0,.97),te(s.painted,ne-.44,ne+.44,-.3,0,2.08,2.65),s.painted.horizontal(kt(u,ne-.44,ne+.44,T*Ee,T*(Ee+.17)),we+2.08,!1),te(s.terra,ne-.46,ne+.46,-.25,.065,.96,1),s.terra.horizontal(kt(u,ne-.46,ne+.46,T*Ee,T*(Ee-.065)),we+.96,!1),te(s.timberDark,ne-.44,ne+.44,-.25,-.17,1,2.08),Ut(s,te,ne-.44,ne,1,2.08,-.16,s.timberDark),Ut(s,te,ne,ne+.44,1,2.08,-.16,s.timberDark),te(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])te(s.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])te(s.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const Ce=.198+.0224*he;te(s.painted,5.604,5.876,.004,.014,Ce,Ce+.019)}}const Se=new je(Z0(L),e.ironGreen);Se.name="elena-door-grilles",Se.castShadow=Se.receiveShadow=!0,t.add(Se);const ze=new je(Z0(R),e.brass);ze.name="elena-brass-knobs",t.add(ze);const We=Gt.signs[0],[Ke,ct]=$(u,Math.min(We.along,g-We.width/2-.05),Ee);i.push({x:Ke,z:ct,y:we+We.up,nx:-u.cx,nz:-u.cz,text:We.text.join(" "),w:We.width});const st=Gt.hatch;qe(s.painted,u,st.along-st.width/2,st.along+st.width/2,Ee-.025,Ee,st.up-st.height/2,st.up+st.height/2);const Oe=new Le;Os(s,u,Gt.lantern.along,x0,Oe);const[Je,ae]=$(u,Gt.lantern.along,0),_e=new je(q0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Je,x0-.386,ae,16),e.ceramicWhite);_e.name="elena-unlit-globe",t.add(_e);{const T=$(u,-.3,Ee+.3),_=$(u,-.3,-Ee-.3),O=_[0]-T[0],K=_[1]-T[1],ce=Math.hypot(O,K),te=[O/ce,K/ce];zo(s,{p:T,d:te,n:[te[1],-te[0]],len:ce,H:w})}{const T=o0.gateway,_=T.opening[1],O=T.thickness/2,K=new B0;K.moveTo(-_-.16,0),K.lineTo(-_,0),K.lineTo(-_,T.archSpring),K.absellipse(0,T.archSpring,_,T.archCrown-T.archSpring,Math.PI,0,!0,0),K.lineTo(_,0),K.lineTo(_+.16,0),K.lineTo(_+.16,T.top-.13),K.quadraticCurveTo(0,T.top+.13,-_-.16,T.top-.13);const ce=new co(K,{depth:T.thickness,bevelEnabled:!1,curveSegments:24});ce.rotateY(Math.atan2(St.ax,St.az));const[te,J]=$(St,-O,0);ce.translate(te,0,J),A.push(ce);const se=new B0,ne=T.top-.13;se.moveTo(-.98,ne-.02),se.quadraticCurveTo(0,ne+.27,.98,ne-.02),se.lineTo(.98,ne+.065),se.quadraticCurveTo(0,ne+.355,-.98,ne+.065);const fe=new co(se,{depth:.42,bevelEnabled:!1,curveSegments:24}),[de,ye]=$(St,-.21,0);fe.rotateY(Math.atan2(St.ax,St.az)).translate(de,0,ye),A.push(fe);for(const[S,E,q]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const I=q/2;qe(s.ironB,St,S-I,S+I,E-I,E+I,0,.004),qe(s.rubber,St,S-I+.011,S+I-.011,E-I+.011,E+I-.011,.004,.007),qe(s.ironB,St,S-.016,S+.016,E-.04,E+.04,.007,.009)}for(const S of T.points){const E=Ye(St,S[0],S[1])[1],q=Math.sign(E),I=(ee,ge,Ge,ke,De,Re,Ue)=>qe(ee,St,ge,Ge,Math.min(ke*q,De*q),Math.max(ke*q,De*q),Re,Ue);I(s.stucco,-O,O,_+.15,Math.abs(E),0,T.height),I(s.painted,-O-.025,O+.025,_+.14,Math.abs(E),1.99,2.06);for(let ee=0;ee<=8;ee++){const ge=-.9+.091*ee,Ge=ee===0||ee===8?.018:.009;I(s.ironG,ge-Ge,ge+Ge,_-.044,_-.016,.045,1.99)}for(const ee of[.045,.26,1.01,1.78,1.96])I(s.ironG,-.92,-.15,_-.05,_,ee,ee+.032);for(const ee of[.23,1.54])I(s.ironB,-.22,-.1,_-.06,_+.04,ee,ee+.07);const W=q>0?1.36:1.15;I(s.painted,.13,8.75,W,W+.18,0,q>0?2.78:1.88),I(s.painted,.13,8.75,W-.025,W+.205,1.87,1.94);const V=q>0?2.55:1.02,H=q>0?1.62:1.07;I(s.timberDark,V,V+H,W-.03,W,.62,2.02);for(let ee=0;ee<28;ee++)I(s.timber,V,V+H,W-.045,W-.03,.63+ee*.049,.67+ee*.049);I(s.painted,V-.065,V+H+.065,W-.22,W,.51,.6),I(s.terra,V-.08,V+H+.08,W-.24,W,.6,.635);for(let ee=0;ee<=12;ee++){const ge=V+H*ee/12;I(s.ironG,ge-.011,ge+.011,W-.212,W-.19,.63,2.07)}for(const ee of[.7,1.46,2.04]){I(s.ironG,V,V+H,W-.22,W-.18,ee,ee+.028);for(const ge of[V,V+H])I(s.ironG,ge-.012,ge+.012,W-.2,W,ee,ee+.028)}for(const ee of[1.3,2.2,4.7,5.6,6.5,7.4])I(s.painted,ee-.4,ee+.4,.79,W,0,.31),I(s.coir,ee-.36,ee+.36,.84,W-.05,.31,.32);const[Y,le]=$(St,.16,q*1.01),[ve,ue]=$(St,.16,q*2.38);f.push({p:[Y,le],q:[ve,ue],n:[-St.ax,-St.az],top:2.42,base:1.65})}const he=Xs.walls.find(S=>S.id==="elena-north-corner-patio-wall");for(let S=0;S<2;S++){const E=he.points[S],q=he.points[S+1],I=Math.hypot(q[0]-E[0],q[1]-E[1]),W=[(q[0]-E[0])/I,(q[1]-E[1])/I],V=[W[1],-W[0]],H={p:E,d:W,n:V,H:he.height},Y=J0(H);Y(s.stucco,S===1?.012:-.12,I,-he.thickness,0,0,he.height),Y(s.painted,-.14,I+.14,-he.thickness-.03,.04,he.height,he.height+.065);const le=(ve,ue=0)=>[E[0]+ve*W[0]+ue*V[0],E[1]+ve*W[1]+ue*V[1]];if(S)Zn(s,Y,Bo.lamp.at,Bo.lamp.y-.33,n,H);else{const{centre:ve,y:ue,tileW:ee,words:ge,gap:Ge}=Bo.sign,[ke,De]=le(ve-.04);i.push({x:ke,z:De,y:ue,nx:V[0],nz:V[1],text:ge.join(" "),w:ge.join("").length*ee+2*Ge});const Re=he.doors[0],Ue=Math.hypot(Re.at[0]-E[0],Re.at[1]-E[1]);for(let Xe=0;Xe<10;Xe++){const ft=Ue+Re.width*(Xe/10-.5);Y(s.timberDark,ft,ft+Re.width/10-.003,0,.046,0,Re.height)}Y(s.ironB,Ue-.07,Ue-.035,.04,.1,1.07,1.14)}for(const ve of Bo.climbers.filter(ue=>ue.segment===S))f.push({p:le(ve.from),q:le(ve.to),n:V,top:ve.base+ve.height-.17,base:ve.base,stemAt:S===0?.36:void 0})}const Ce=e0.doorWidth/2;qe(s.painted,l,-2.5/2,e0.wallWidth/2,-.09,.09,0,e0.wallHeight+e0.rise);for(const S of e0.steps){qe(s.painted,l,-S.width/2,S.width/2,S.front,S.back,0,S.top-.02);for(let E=0;E<6;E++){const q=S.width*(E/6-.5);qe(s.terra,l,q,q+S.width/6-.004,S.front,S.back-.004,S.top-.02,S.top)}}for(let S=0;S<9;S++){const E=Ce*(2*S/9-1);qe(s.timberDark,l,E,E+2*Ce/9-.003,-.115,-.086,e0.rise,e0.rise+e0.doorHeight)}for(const S of[-Ce-e0.frame.width,Ce])qe(s.painted,l,S,S+e0.frame.width,-.15,.1,0,2.36);qe(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),qe(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const Me=Xs.walls.find(S=>S.id==="cervantes-north-garden-wall-west"),[re,pe]=Me.points,k=vt(pe,[re[0]-pe[0],re[1]-pe[1]]),m=Math.hypot(re[0]-pe[0],re[1]-pe[1]);qe(s.painted,k,0,m,-.11,.11,0,Me.height+Ve),qe(s.painted,k,0,m,-.14,.14,Me.height+Ve,Me.height+Ve+.065);for(const S of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:$(k,S,-.13),q:$(k,S+2.12,-.13),n:[-k.cx,-k.cz],top:2.75,base:1.25});for(const S of[-.535,-.175])qe(s.ironB,yt,-1.015,-.665,S-.175,S+.175,0,.004),qe(o,yt,-1.004,-.676,S-.164,S+.164,.004,.006);R0.forEach((S,E)=>{const q=Ve*(E+1)/R0.length;qe(s.painted,yt,S,R0[E+1]??qt,.02,.78,0,q-.005),qe(o,yt,S-.016,S+.095,.01,.78,q-.043,q+.004)})}Hi(s,e,t,i,f);const Pe=xt,et=6.05;qe(s.stucco,Pe,Yt,Ct,-rt-.3,-rt,0,et),qe(s.stucco,Pe,Yt,Ct,rt,rt+.3,0,et),qe(s.painted,Pe,Yt,Ct,-rt,rt,t0,t0+.25),qe(s.stucco,Pe,Yt,Ct,-rt-.3,rt+.3,et-.2,et),s.soffit.horizontal(kt(Pe,Yt,Ct,-rt,rt),t0,!1),A.push(W0(Pe,Yt-.3,rt+.3,0,et,rt-.1,Ve+1.48,.3)),A.push(W0(Pe,Ct-.3,rt+.3,0,et,1.1,Ve+1.73,.3));{const[T,_]=$(Pe,3.4,0);Os(s,Pe,3.4,t0),r.push({x:T,y:t0-.39,z:_}),n.push({x:T,y:t0-.39,z:_,hanging:!0});const O=$(Pe,Yt-.3,-rt-.3),K=$(Pe,Yt-.3,rt+.3),ce=K[0]-O[0],te=K[1]-O[1],J=Math.hypot(ce,te),se=[ce/J,te/J];zo(s,{p:O,d:se,n:[se[1],-se[0]],len:J,H:et});const ne=$(Pe,1.68,rt-.01);i.push({x:ne[0],y:Ve+1.74,z:ne[1],nx:-Pe.cx,nz:-Pe.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const fe of[-1,1]){const de=(ye,he,Ce,Me,re,pe,k)=>qe(ye,Pe,he,Ce,fe*rt-Math.max(fe*Me,fe*re),fe*rt-Math.min(fe*Me,fe*re),Ve+pe,Ve+k);de(s.painted,Yt,7.1,0,.045,0,.14),de(s.timberDark,2.24,3.96,0,.084,0,2.3),de(s.painted,2.18,4.02,0,.26,0,.095),de(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ye of[2.33,3.11]){de(s.timber,ye,ye+.76,.084,.11,.11,2.22);for(const[he,Ce]of[[.2,.86],[.97,2.13]])de(s.timberDark,ye+.08,ye+.68,.11,.132,he,Ce),de(s.timber,ye+.11,ye+.65,.132,.145,he+.035,Ce-.035)}for(const ye of[3.02,3.16])de(s.ironB,ye,ye+.034,.11,.19,.92,.98);de(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ye=0;ye<18;ye++)de(s.timber,5.16,5.88,.035,.056,1.04+.055*ye,1.08+.055*ye);de(s.terra,5.08,5.96,0,.13,.96,1)}}{const T=s0.find(ye=>ye.id==="miguel-inner"),_=T.pts[T.pts.length-2],O=T.pts[T.pts.length-1],K=vt(_,[O[0]-_[0],O[1]-_[1]]),ce=Math.hypot(O[0]-_[0],O[1]-_[1]);A.push(W0(K,ce-.6,2.6,0,3.6,.85,Ve+2,.35));for(const ye of[-1,1]){const he=(re,pe,k,m,S,E,q)=>qe(re,dt,pe,k,ye>0?m:-S,ye>0?S:-m,Ve+E,Ve+q);he(s.painted,-.36,jt-.94,1.27,1.55,0,3.4),he(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const re of[1.14,1.85]){for(const[pe,k]of[[.12,.84],[.95,2.15]])he(s.timber,re,re+.65,1.18,1.2,pe,k);he(s.ironB,re+.53,re+.58,1.13,1.19,.89,.95)}he(s.painted,1.03,2.63,1.03,1.265,0,.08);const Ce=$(dt,jt-1,ye*.54),Me=$(dt,jt-1,ye*1.7);f.push({p:Ce,q:Me,n:[-dt.ax,-dt.az],top:3.28,base:2.48})}s.soffit.horizontal(kt(dt,-.35,jt,-1.27,1.27),t0,!1),qe(s.painted,dt,-.35,jt,-1.4,1.4,t0,t0+.24);for(const ye of[2.55,7.35])Os(s,dt,ye,t0);for(const ye of[-1,1]){const he=1.27*ye,Ce=Math.min(he,he-ye*.05),Me=Math.max(he,he-ye*.05);qe(s.timberDark,dt,6.35,7.26,Ce,Me,Ve,Ve+2.14);for(let re=0;re<3;re++)qe(s.timber,dt,6.43,7.18,Ce-.02,Me+.02,Ve+.16+re*.63,Ve+.71+re*.63)}A.push(W0(dt,jt-1.18,1.55,0,4,1.05,Ve+1.68,.24));const te=$(K,ce-.6,2.6),J=$(K,ce-.6,-2.6),se=J[0]-te[0],ne=J[1]-te[1],fe=Math.hypot(se,ne),de=[se/fe,ne/fe];zo(s,{p:te,d:de,n:[de[1],-de[0]],len:fe,H:3.6})}const Ne=(T,_)=>{const[O,K]=Ye(yt,T,_);return O>-.95&&O<4.3&&K<0},gt=(T,_)=>cn(v,T,_),ut=(T,_)=>Wt(Tt[1],T,_,.35)||Wt(Tt[2],T,_,.35)||Wt(Tt[3],T,_,.35)||Wt(Tt[0],T,_,.1);for(const T of s0){let _=0;for(let O=0;O+1<T.pts.length;O++){const K=T.pts[O],ce=T.pts[O+1],te=Math.hypot(ce[0]-K[0],ce[1]-K[1]),J=[(ce[0]-K[0])/te,(ce[1]-K[1])/te];for(const se of[-1,1]){const ne=[-J[1]*se,J[0]*se],fe=.3;let de=null,ye=null;const he=Me=>{if(de===null)return;const re=de,pe=Me,k=K[0]+J[0]*((re+pe)/2)+ne[0]*(T.hw+.06),m=K[1]+J[1]*((re+pe)/2)+ne[1]*(T.hw+.06),S=Fn(k,m);if(T.id==="cervantes"&&se>0&&(O===2||O===1&&re>te-1.3)){de=null;return}if(T.id==="cervantes"&&O===2){const E=(I,W,V)=>[K[0]+J[0]*I+ne[0]*W,V,K[1]+J[1]*I+ne[1]*W],q=[re,...re<qt&&pe>qt?[qt]:[],pe];for(let I=1;I<q.length;I++){const W=q[I-1],V=q[I],H=.18+Ve*Math.min(1,W/qt),Y=.18+Ve*Math.min(1,V/qt),le=se>0?.75:.87,ve=1.62-le;s.painted.quad(E(W,le,H),E(W,ve,H),E(V,ve,Y),E(V,le,Y)),s.painted.quad(E(W,le,0),E(W,le,H),E(V,le,Y),E(V,le,0)),s.painted.quad(E(V,ve,0),E(V,ve,Y),E(W,ve,H),E(W,ve,0))}de=null;return}s.painted.obox(k,m,J[0],J[1],pe-re,.12,0,S+.2),de=null},Ce=Me=>{if(ye===null)return;const re=ye,pe=Me;if(pe-re>.5){const k=T.front+.13,m=K[0]+J[0]*((re+pe)/2)+ne[0]*k,S=K[1]+J[1]*((re+pe)/2)+ne[1]*k,E=T.id==="cervantes"&&Qs(m,S)?hs([s.stucco.idx,s.painted.idx]):void 0,q=1.85;s.stucco.obox(m,S,J[0],J[1],pe-re,.26,-.02,q),s.painted.obox(m,S,J[0],J[1],pe-re+.02,.32,q,q+.06),s.painted.obox(m,S,J[0],J[1],pe-re,.2,q+.06,q+.12),E==null||E();const I=[K[0]+J[0]*re+ne[0]*T.front,K[1]+J[1]*re+ne[1]*T.front],W=[K[0]+J[0]*pe+ne[0]*T.front,K[1]+J[1]*pe+ne[1]*T.front];f.push({p:I,q:W,n:[-ne[0],-ne[1]],top:q+.1})}ye=null};for(let Me=0;Me<te;Me+=fe){const re=Me+fe/2,pe=K[0]+J[0]*re+ne[0]*(T.hw+.06),k=K[1]+J[1]*re+ne[1]*(T.hw+.06);let m=!gt(pe,k)&&!ut(pe,k);for(const ke of s0)ke!==T&&I0(ke,pe,k).d<ke.hw+.1&&(m=!1);for(const ke of Tt)Wt(ke,pe,k,.05)&&(m=!1);pe>Fe.x0&&pe<Fe.x1&&k>Fe.z0&&k<Fe.z1&&(m=!1);const S=T.id==="pool-link"||T.id==="elena-north"&&re<Rn+8.8,E=T.id==="cervantes"&&se>0&&Math.abs(Ye(l,pe,k)[0])<.72,q=T===_n||T===za&&(O>0||re>29.6||re<(se>0?18.6:10)),I=T.id==="cervantes"&&se<0&&Ne(pe,k);(E||S||q||I)&&(m=!1);const W=T.id==="cervantes"&&Qs(pe,k);m&&!W&&de===null&&(de=Me),(!m||W)&&he(Me);const V=K[0]+J[0]*re+ne[0]*(T.front+.15),H=K[1]+J[1]*re+ne[1]*(T.front+.15);let Y=!gt(V,H)&&!ut(V,H)&&!ha(V,H,.3);for(const ke of s0)ke!==T&&I0(ke,V,H).d<ke.front+.05&&(Y=!1);Math.hypot(V+145.08,H-52.69)<3.3&&(Y=!1),(q||I||S||T.id==="elena-north"&&se>0&&re>33||T.id==="cervantes"&&se>0&&_+re>12.5)&&(Y=!1),Y&&ye===null&&(ye=Me),Y||Ce(Me);const le=(T.hw+.15+T.front)/2,ve=K[0]+J[0]*re+ne[0]*le,ue=K[1]+J[1]*re+ne[1]*le,[ee,ge]=Ye(yt,ve,ue);!(ee>-.8&&ee<4.2&&ge<-.7&&ge>-3)&&m&&!gt(ve,ue)&&!ha(ve,ue,.1)&&Math.round(re/fe)%2===0&&p.push({x:ve,z:ue,nx:ne[0],nz:ne[1],width:T.front-T.hw-.2,lane:T.id,s:_+re})}he(te),Ce(te)}_+=te}}s.painted.obox((Fe.x0+Fe.x1)/2,Fe.z1+.1,1,0,Fe.x1-Fe.x0,.2,0,.5),Oi(s),Yi(s),Xi(t,e);const tt=(T,_,O=!0,K="")=>{if(!T.vertexCount)return;const ce=new je(T.build(),_);ce.castShadow=O,ce.receiveShadow=!0,ce.name=K,t.add(ce)};tt(Q,Be({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),tt(Oe,Be({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:l0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),3.);
  vec3 ray = reflect(-eye,wn);
  float portal = smoothstep(.60,.98,abs(dot(ray.xz,uCoverA[0].zw)));
  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.003,.012,min(rim.x,rim.y));
  float dust = fbm3(wp*37.);
  s.albedo = mix(vec3(.42,.48,.5),vec3(.9,.94,.98),.6*portal+.4*seal);
  s.alpha = .20+.28*grazing+.12*dust+.19*portal+.16*seal;
  s.rough = .10+.12*dust;
  s.clear = .83;
  s.ccRough = .09;
  return s;
}`}),!1,"elena-pendant-glass"),tt(a,Un(),!0,"eva-whitewash"),tt(s.stucco,e.stucco,!0,"stucco"),tt(s.painted,e.painted,!0,"painted"),tt(s.glass,e.glass,!1,"glass"),tt(s.timber,e.timber,!0,"timber"),tt(s.timberDark,e.timberDark,!0,"timberDark"),tt(s.ironG,e.ironGreen,!0,"ironG"),tt(s.ironB,e.ironBlack,!0,"ironB"),tt(s.terra,e.terracotta,!0,"terra"),tt(s.eaveClay,e.pot,!0,"eave-course"),tt(s.roof,e.roof,!0,"roof"),tt(s.soffit,e.painted,!1,"soffit"),tt(s.lantern,e.lanternPane,!1,"lantern"),tt(s.pane,e.lanternPane,!1,"lantern-panes");{const T=new rs(.032,12,8);for(const _ of r){const O=new je(T,e.bulb);O.position.set(_.x,_.y,_.z),O.scale.set(1,1.35,1),t.add(O)}}if(Kt.length){const T=new je(Z0(Kt),e.ironBlack);T.castShadow=!0,T.receiveShadow=!0,T.name="lantern-iron",t.add(T)}if(ro.length){const T=new je(Z0(ro),e.terracotta);T.castShadow=!0,T.receiveShadow=!0,T.name="tile-mouths",t.add(T)}tt(o,e.junctionStone,!0,"elena-inserts"),tt(s.ceramic,e.ceramicBlue,!1,"ceramic"),tt(s.awning,e.awning,!0,"awnings"),tt(s.shutterG,e.timberGreen,!0,"shutters-green"),tt(s.coir,e.coir,!1,"doormats"),tt(s.hose,e.hose,!0,"hose"),tt(s.rubber,e.rubber,!1,"rubber");for(const[T,_]of A.entries()){const O=new je(_,T<2?e.painted:e.stucco);O.castShadow=!0,O.receiveShadow=!0,t.add(O)}{const[T,_]=$(be,Ft/2,0),[O,K]=$(xt,Ct/2,0),ce=J=>Math.min(Math.hypot(J[0]-T,J[1]-_),Math.hypot(J[0]-O,J[1]-K)),te=ls.slice().sort((J,se)=>ce(J)-ce(se)).slice(0,24);Ie.uStains.value.forEach((J,se)=>te[se]?J.set(te[se][0],te[se][1],te[se][2],te[se][3]):J.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:f,beds:p,signs:i,bulbs:r}}function lc(){return{stucco:Za(),stuccoWarm:Za(new Te(1,.97,.92),"stuccoWarm"),painted:ri(),glass:hi(),timber:Qo(new Te(.3,.15,.07),"timber"),timberDark:Qo(new Te(.16,.085,.045),"timberDark"),timberBench:Qo(new Te(.11,.07,.045),"timberBench"),ironGreen:ia(new Te(.035,.085,.055),"ironGreen"),ironBlack:ia(new Te(.018,.018,.02),"ironBlack"),terracotta:ci(),rubber:li(),roof:fi(),leaves:js("leaves",.72),bracts:js("bracts",.6),fronds:js("fronds",.5),bark:ca(),palmBark:ca(new Te(.24,.19,.13),"palmbark"),pot:di(),ceramicBlue:ms(null,new Te(.55,.62,.78),"ceramicBlue"),ceramicWhite:ms(null,new Te(.8,.8,.76),"ceramicWhite"),coping:pi(),steel:gi(),poolTile:xi(),awning:ui(),lantern:Qa(7),lanternPane:bi(),bulb:Qa(55),foliageCore:mi(),brass:vi(),lawnLime:Be({key:"elena-rim",surface:`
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
}`}),junctionStone:Be({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Be({key:"elena-turf",uniforms:{uPoolPlan:{value:qn()}},surface:`
${Gn}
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
  return s;
}`}),cushion:to(new Te(.72,.68,.6),"cushion"),lounger:to(new Te(.75,.74,.72),"loungerframe"),lifeRing:to(new Te(.75,.12,.06),"lifering"),lifeRingWhite:to(new Te(.8,.8,.78),"liferingw"),soil:to(new Te(.12,.08,.05),"soil"),timberGreen:Qo(new Te(.035,.11,.06),"timberGreen"),coir:yi(),hose:to(new Te(.03,.22,.06),"hose"),soilMound:Mi()}}function fc(e,o,t){const{water:a,id:s}=o,r=new Le,n=new Le,f=new Le;f.horizontal(a,Kr);const p=a.map(([i,h],c)=>{const[v,d]=a[(c+a.length-1)%a.length],[u,w]=a[(c+1)%a.length],b=Math.hypot(w-d,u-v);return(x,g)=>[i+(w-d)*x/b,g,h-(u-v)*x/b]});let l=0;for(let i=0;i<a.length;i++){const h=(i+1)%a.length,c=p[i],v=p[h],d=l+Math.hypot(a[i][0]-a[h][0],a[i][1]-a[h][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[d,-.4],[d,0],[l,0]);const u=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<u.length;w++){const b=u[w-1],x=u[w];r.quadUV(c(...b),v(...b),v(...x),c(...x),[l,0],[d,0],[d,.03],[l,.03])}l=d}for(const[i,h,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[f,wi(o),"water"]]){const v=new je(i.build(),h);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function hc(e,o){const t=new Bt;t.name="pool-gardens";const a=[];for(const c of o)fc(t,c,e);const s=[],r=(c,v=.022)=>{const d=new bs(c.map(u=>new U(...u)));s.push(new ba(d,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new Vt(.055,.07,.028,16).translate(c,.014,v))};function f(c,v,d){const[u,w]=d,b=v[0]-c[0],x=v[1]-c[1],g=Math.hypot(b,x);for(const y of[-1,1]){const[P,A]=y<0?c:v,z=u+b*y/2,M=w+x*y/2;n(P,A),r([[P,0,A],[P,.59,A],[(P+z)/2,.79,(A+M)/2],[z,.56,M],[z,-.96,M]]),a.push({x:P,z:A,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Ro(g,.028,.1).rotateY(-Math.atan2(x,b)).translate(u,y,w))}for(const c of o)for(const v of c.ladders??[])f(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,d],forward:[u,w]}=c;for(const b of[-.35,.35]){const x=(y,P)=>[v+y*u-b*w,P,d+y*w+b*u],g=x(-.35,0);n(g[0],g[2]),r([g,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),a.push({x:g[0],z:g[2],r:.08})}}for(const[c,v]of o.flatMap(d=>d.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Vt(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Vt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const p=[],l=[];for(const[c,v]of o.flatMap(d=>d.covers??[]))p.push(new Vt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Vt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(d=>d.drains??[])){const d=new Le;d.box(c-.19,0,v-.19,c+.19,.006,v+.19),p.push(d.build()),l.push(new Vt(.15,.15,.006,48).translate(c,.009,v));for(const u of[.054,.079,.104,.129])s.push(new H0(u,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let u=0;u<4;u++)s.push(new Ro(.27,.005,.008).rotateY(u*Math.PI/4).translate(c,.014,v));s.push(new Vt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[p,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const d=new je(Z0(c),v);d.receiveShadow=!0,t.add(d)}const i=[],h=[];for(const{centre:c,rings:v}of o)for(const[d,u]of v??[]){const w=Math.atan2(c[0]-d,c[1]-u);n(d,u),s.push(new Vt(.025,.031,1.23,12).translate(d,.615,u));const b=x=>x.translate(0,0,.104).rotateY(w).translate(d,.92,u);s.push(new Ro(.042,.04,.21).rotateY(w).translate(d+.08*Math.sin(w),1.135,u+.08*Math.cos(w))),i.push(b(new H0(.287,.064,14,56)));for(let x=0;x<4;x++)h.push(b(new H0(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),h.push(b(new H0(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));a.push({x:d,z:u,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!c.length)continue;const d=new je(Z0(c),v);d.castShadow=d.receiveShadow=!0,t.add(d)}return{group:t,obstacles:a}}function uc(e){const{group:o,obstacles:t}=hc(e,[zs,Ps]),a=new Le,s=new Le;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let f=0;f<10;f++)a.box(n-.228,.062+.04*f,.454,n+.228,.09+.04*f,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const f=new je(r.build(),n);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function dc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<n;p++)r.beginPath(),r.moveTo(p/n*512,0),r.lineTo(p/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let p=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(p,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,p+i/2,50,i-6),p+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const p=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(r.fillStyle="#181923",r.fillRect(i*p+1,0,p-2,a),r.fillStyle="#fffced",r.fillText(l,(i+.5)*p,a*.54,p-5))})}const f=new wa(s);return f.colorSpace=xn,f.anisotropy=4,f}function Po(e,o=18){return new yn(e.map(([t,a])=>new Mt(t,a)),o)}function pc(e,o){const t=new Bt;t.name="props";const a=[],s=[];for(const g of o.signs){const y=g.text.length<=3?.18:.22,P=new bn(g.w,y),A=ms(dc(g.text,g.w),new Te(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),z=new je(P,A);z.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),z.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(z)}const r=Po([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Po([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Po([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Po([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Po(l,32),h=i.getIndex().array,c=(l.length-1)*6,v=[],d=[];for(let g=0;g<h.length;g+=c){const y=g+c;v.push(...h.subarray(g,y-6)),d.push(...h.subarray(y-6,y))}i.setIndex(v.concat(d)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,d.length,1);const u=Be({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${we.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${be.ox},${be.oz}), vec2(${be.cx},${be.cz})));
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
    }`}),w=(g,y,P,A,z="none",M=!1,D=0)=>{const C=D?new je(i,[u,e.soil]):new je(M?f:A?r:n,M?e.ceramicBlue:e.pot);D&&!A&&C.scale.set(.66,.64,.66),C.position.set(g,y+(D?.012*(A?1:.7):.03),P);const F=new je(p,D?u:e.pot);F.position.set(g,y,P),F.scale.setScalar(A?1:.7),F.receiveShadow=!0,t.add(F),C.rotation.y=g*3.1,C.castShadow=!0,C.receiveShadow=!0,t.add(C);const X=A?.5:M?.55:.31;a.push({x:g,y:y+X+(D&&A?.47-D*.055:A?.45:.26),z:P,r:D&&A?.46:A?.48:.28,n:A?520:180,flower:z,hall:!!D}),s.push({x:g,z:P,r:A?.38:.25})};for(const g of[-1,1]){const[y,P]=$(be,8.25,g);w(y,we,P,!0,"none",!1,g)}const b=new Le,x=new Le;for(const[g,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[P,A]=$(be,g,y),z=(M,D,C,F,X,N,j)=>{const[B,Z]=$(be,g+D,y+C);M.obox(B,Z,be.ax,be.az,F,X,we+N,we+j)};z(b,0,0,.677,.395,0,.255),z(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])z(b,M*.33,0,.04,.42,.255,.314),z(b,0,M*.19,.62,.04,.255,.314);s.push({x:P,z:A,r:.25}),a.push({x:P,y:we+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[D,C]=$(be,g+.24*M,y);a.push({x:D,y:we+.81+M*.23+(y>0?.12:0),z:C,r:.34+.03*M,n:235,hall:!0})}}for(const g of[new je(b.build(),e.painted),new je(x.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,y,P]of[[1.78,-rt+.35,!0],[1.68,rt-.35,!0],[5.6,-rt+.3,!1]]){const[A,z]=$(xt,g,y);w(A,Ve,z,P,"none",!P)}for(const g of[-1,1]){const[y,P]=$(dt,jt-1.72,g*.86);w(y,Ve,P,!1,"red")}for(const[g,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(g,0,y,!1,"red");{const g=new Le,[y,P]=$(xt,5.75,rt-.28),A=xt.ax,z=xt.az;for(let D=-2;D<=2;D++)g.obox(y+xt.cx*D*.082,P+xt.cz*D*.082,A,z,1.5,.074,.42,.46);for(const D of[.55,.67,.79])g.obox(y+xt.cx*.17,P+xt.cz*.17,A,z,1.5,.045,D,D+.105);for(const D of[-.65,.65])g.obox(y+A*D,P+z*D,A,z,.06,.4,0,.42),g.obox(y+A*D+xt.cx*.17,P+z*D+xt.cz*.17,A,z,.05,.05,.42,.9);const M=new je(g.build().translate(0,Ve,0),e.timberBench);M.castShadow=!0,M.receiveShadow=!0,t.add(M),s.push({x:y+A*.5,z:P+z*.5,r:.35},{x:y-A*.5,z:P-z*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const vc=`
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
}`,mc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function gc(e){const o=new Bt;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)n[d*4]=Math.random(),n[d*4+1]=Math.random(),n[d*4+2]=Math.random(),n[d*4+3]=Math.random();const f=new a0;f.setAttribute("position",new Ga(r,3)),f.setAttribute("aSeed",new Ga(n,4));const p=s.a1-s.a0,l=s.c1-s.c0,i=new ga({vertexShader:vc,fragmentShader:mc,uniforms:{uTime:Ie.uTime,uSunColor:Ie.uSunColor,tShadow:{value:null},uShadowMat:{value:new Jt},uBoxMin:{value:new U(0,s.y0,0)},uBoxSize:{value:new U(p,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:P1,depthWrite:!1,transparent:!0}),h=new A1(f,i);h.frustumCulled=!1;const[c,v]=$(s.f,s.a0,s.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new U(s.f.ax,0,s.f.az),new U(0,1,0),new U(s.f.cx,0,s.f.cz)),h.matrix.setPosition(c,0,v),h.renderOrder=20,o.add(h),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const f of t)f.uniforms.tShadow.value=n?n.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!n}}}async function wc(e,o,t){const a=new Bt;a.name="world";const s=lc(),r=()=>new Promise(R=>setTimeout(R,0));o(.05,"Laying the terracotta");const n=ii(Pi(Di)),f=new je(_i(On),n);f.receiveShadow=!0,f.name="ground",a.add(f);{const R=new a0,L=[[1,Ft,-Ee,.12],[Gt.level.rampLength,Ft,.12,Ee],[Ft,pt.a1,-pt.hw,pt.hw],[Pt.a0,Pt.a1+.3,-1.7,Pt.hw]],Q=[],me=[];for(const[We,Ke,ct,st]of L){const Oe=Q.length/3;for(const[Je,ae]of[[We,ct],[Ke,ct],[Ke,st],[We,st]]){const[_e,Pe]=$(be,Je,ae);Q.push(_e,we,Pe)}me.push(Oe,Oe+2,Oe+1,Oe,Oe+3,Oe+2)}if(R.setAttribute("position",new ht(Q,3)),R.setAttribute("normal",new ht(Q.map((We,Ke)=>Ke%3===1?1:0),3)),R.setAttribute("uv",new ht(new Array(Q.length/3*2).fill(0),2)),R.setIndex(me),R.computeVertexNormals(),R.getAttribute("normal").getY(0)<0){for(let We=0;We<me.length;We+=3)[me[We+1],me[We+2]]=[me[We+2],me[We+1]];R.setIndex(me),R.computeVertexNormals()}const ze=new je(R,n);ze.receiveShadow=!0,a.add(ze)}await r();const p=new Le,l=(R,L,Q,me,Se,ze,We=ze)=>{const Ke=(ct,st,Oe)=>{const[Je,ae]=$(R,ct,st);return[Je,Oe,ae]};p.quad(Ke(L,me,ze),Ke(L,Se,ze),Ke(Q,Se,We),Ke(Q,me,We))},i=-1.075;l(yt,0,qt,i,.02,0,Ve);const[h,c]=$(yt,0,i),[v,d]=$(yt,qt,i),u=[-yt.cx,0,-yt.cz];p.tri(p.vertex([h,0,c],u,0,0),p.vertex([v,Ve,d],u,qt,Ve),p.vertex([v,0,d],u,qt,0)),R0.forEach((R,L)=>l(yt,R,R0[L+1]??qt,.02,.77,Ve*(L+1)/R0.length)),a.add(Ui(s,n)),a.add(Wi(s)),a.add(Ii(s,n)),a.add(ji(s,t.foliageDensity)),l(yt,qt,kn,-1.12,1.12,Ve);const w=(R,L=!1)=>{const Q=We=>Ye(yt,...$(xt,We,R))[1],me=L?Ct:(-1.12-Q(0))/(Q(1)-Q(0)),[Se,ze]=$(xt,me,R);return[Se,Ve+(L?.001:0),ze]};p.quad(w(-rt),w(rt),w(rt,!0),w(-rt,!0)),l($t,0,He.end,-.64,He.across[0],0,.5),He.risers.forEach((R,L)=>l($t,R+N0,He.risers[L+1]??He.end,He.across[0],He.across[1],.5*(L+1)/He.risers.length)),a.add($i(s));const b=s0.find(R=>R.id==="miguel-inner");for(let R=1;R<b.pts.length;R++){const[L,Q]=b.pts[R-1],[me,Se]=b.pts[R],ze=vt([L,Q],[me-L,Se-Q]);l(ze,-.07,Math.hypot(me-L,Se-Q)+.07,-1.15,1.15,Ve+5e-4*R)}const x=(R,L)=>{const[Q,me]=$(dt,-.35,R);if(L)return[Q,Ve+.002,me];const ze=(-1.5-Ye(zt,Q,me)[1])/(dt.ax*zt.cx+dt.az*zt.cz);return[Q+dt.ax*ze,Ve,me+dt.az*ze]};p.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),In.draw(p);const g=new je(p.build(),n);g.receiveShadow=!0,g.name="cervantes-upper-lane",a.add(g),o(.2,"Raising the walls");const y=cc(s);y.signs.push(...Q1),a.add(y.group),a.add(ki(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const P=uc(s);a.add(P.group);const A=pc(s,y);a.add(A.group),await r();const z=[...P.obstacles,...A.obstacles],M=(R,L)=>{const[Q,me]=Ye(be,R,L);if(Q>=pt.a1-.34&&Q<=Pt.a1&&Math.abs(me)<Pt.hw)return!1;const Se=Q>Ft-.55?1.15:Ee;let ze=Q>=-1.38&&Q<pt.a1-.34&&Math.abs(me)<Se-.22;if(sa(Q,me,.22)&&(ze=!0),Q>=0&&Q<pt.a1&&Math.abs(me)<Ee&&!ze)return!1;for(const Ne of s0){const gt=I0(Ne,R,L);gt.d<=Ne.hw-.05&&gt.s>=Ne.walk[0]&&gt.s<=Ne.walk[1]&&(ze=!0)}if(!ze)for(const Ne of Tt)Wt(Ne,R,L,-.22)&&(ze=!0);!ze&&R>Fe.x0+.25&&R<Fe.x1&&L>Fe.z0+.25&&L<Fe.z1-.25&&(ze=!0),!ze&&R>-137.65&&R<-119.7&&L>85.8&&L<99.3&&(ze=oa(R,L)||R>-137.58+Math.max(0,L-89.43)*.45&&R<-121&&L>86.3&&L<98);const[We,Ke]=Ye(Vo,R,L);We>=-.56&&We<j0-.22&&Math.abs(Ke)<.31&&(ze=!0);const[ct,st]=Ye($t,R,L);if(ct>=0&&ct<He.end&&(st<-.6||st>He.across[1])&&Math.abs(st)<1.4||ct>2.4&&ct<3.7&&Math.abs(st)>.61&&Math.abs(st)<1.4||(ze=U1(R,L)||jr(R,L)||La(R,L)||(Y1(R,L)??ze),N1(R,L)||!ze&&!L1(R,L))||L>89&&L<101&&R<-134&&R>-140&&(g0(R,L,fa)||G1(R,L,fa)<.22))return!1;const[Oe,Je]=Ye(dt,R,L);if(Oe>jt-1.39&&Oe<jt-.78&&Math.abs(Je)>.8&&Math.abs(Je)<1.8||Oe>-.78&&Oe<.1&&Math.abs(Je)>.63&&Math.abs(Je)<1.9)return!1;const[ae,_e]=Ye(St,R,L);if(ae>-1&&ae<.4&&Math.abs(_e)>.51&&Math.abs(_e)<3.9)return!1;const[Pe,et]=Ye(xt,R,L);if(Math.abs(Pe-Ct+.15)<.36&&Math.abs(et)>.9&&Math.abs(et)<rt+.3||Pe>Yt-.48&&Pe<Yt+.15&&Math.abs(et)>1.14&&Math.abs(et)<1.94||Or(R,L,.38)||Hr(R,L,.38))return!1;for(const Ne of z)if(Math.hypot(R-Ne.x,L-Ne.z)<Ne.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=Qi(s,y,t.foliageDensity,(R,L,Q)=>ha(R,L,Q),A.balls);a.add(D.group);const C=Ei(D.group,s,t.foliageDensity);for(const R of D.obstacles)z.push(R);await r();const F=[];for(const R of y.lanterns.filter(L=>L.hanging)){const L=new D1(16761993,1.3,6.5,2);L.position.set(R.x,R.y-.9,R.z),L.castShadow=!1,a.add(L),F.push(L)}const X=[];{const[R,L]=$(be,Ft/2,0);X.push([R,L,be.ax,be.az,Ft/2,Ee,x0,2.4]);const[Q,me]=$(xt,(Ct+Yt)/2,0),[Se,ze]=$(dt,jt/2,0);X.push([Se,ze,dt.ax,dt.az,jt/2,1.27,t0,1.5]),X.push([Q,me,xt.ax,xt.az,(Ct-Yt)/2,rt,t0,2.2])}mo("covered passages",X.length,Ie.uCoverA.value.length),X.forEach((R,L)=>{Ie.uCoverA.value[L].set(R[0],R[1],R[2],R[3]),Ie.uCoverB.value[L].set(R[4],R[5],R[6],R[7])});const N=X.map(R=>({cx:R[0],cz:R[1],ax:R[2],az:R[3],halfLen:R[4]+1.2,halfWidth:R[5]+.2,height:R[6]+.2,density:.2}));{const R=pt.a0,L=Pt.a1,[Q,me]=$(be,(R+L)/2,0);N.push({cx:Q,cz:me,ax:be.ax,az:be.az,halfLen:(L-R)/2,halfWidth:pt.hw+.2,height:3.6,density:.18})}mo("shaft air boxes",N.length,mt.air);const j=(R,L)=>{for(const Q of X){const me=R-Q[0],Se=L-Q[1],ze=me*Q[2]+Se*Q[3],We=-me*Q[3]+Se*Q[2];if(Math.abs(ze)<Q[4]&&Math.abs(We)<Q[5]+.1)return Math.min(1,(Q[4]-Math.abs(ze))/2)}return 0},B=(R,L)=>{for(const Se of Bn.mats){const ze=R-Se.x,We=L-Se.z,Ke=Math.cos(Se.angle),ct=Math.sin(Se.angle);if(Math.abs(Ke*ze+ct*We)<Se.along&&Math.abs(-ct*ze+Ke*We)<Se.across)return"pebble"}const[Q,me]=Ye(be,R,L);if(sa(Q,me)&&Math.abs(me)>Ee)return"tile";if(Q>0&&Q<1.65&&me>.12&&me<Ee)return"rubber";for(const Se of Tt)if(Wt(Se,R,L)&&Se.kind===2)return"glaze";if(La(R,L)&&zn(R,L)[0]>=.15)return"tile";if(oa(R,L)||L>85&&R>-139)return"deck";for(const Se of s0)if(I0(Se,R,L).d<Se.hw&&Se.kind===2)return"glaze";return"tile"},Z=gc([{f:be,a0:.2,a1:Ft,c0:-Ee+.05,c1:Ee-.05,y0:we+.1,y1:x0-.1,n:1400},{f:be,a0:Ft,a1:Pt.a1,c0:-1.7,c1:Pt.hw,y0:we+.1,y1:3.3,n:1600}]);a.add(Z.group),e.add(a),o(1,"Ready");const ie=[...D.emitters,{x:na[0],z:na[1],kind:"pool"},{x:aa[0],z:aa[1],kind:"pool"}];return{group:a,sections:C,mats:s,arch:y,walkable:M,groundY:Fn,surfaceAt:B,coverAt:j,airs:N,lights:F,emitters:ie,motes:Z}}const xc=2.1,hn=3.8,bc=.75;class yc{constructor(o){oe(this,"x",0);oe(this,"z",0);oe(this,"yaw",0);oe(this,"pitch",0);oe(this,"eye",1.62);oe(this,"y",0);oe(this,"vx",0);oe(this,"vz",0);oe(this,"phase",0);oe(this,"crouchT",0);oe(this,"yawVel",0);oe(this,"dip",0);oe(this,"lastGround",0);oe(this,"onStep",null);oe(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var A;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?bc:t.run?hn:xc,n=Math.sin(this.yaw),f=-Math.cos(this.yaw),p=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+p*t.move.x,h=f*t.move.y+l*t.move.x;const c=Math.hypot(i,h);c>1&&(i/=c,h/=c);const v=i*r,d=h*r,u=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*u),this.vz+=(d-this.vz)*Math.min(1,o*u);const w=this.x,b=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<x;z++){const M=this.vx*o/x,D=this.vz*o/x,C=this.x+M,F=this.z+D;this.env.walkable(C,F)?(this.x=C,this.z=F):this.env.walkable(C,this.z)?(this.x=C,this.vz*=.5):this.env.walkable(this.x,F)?(this.z=F,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-w,this.z-b);this.speed=o>0?g/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const P=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(P/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/hn),f=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+i*p,this.y+s+f+l-this.dip*r,this.z+h*p),o.rotation.order="YXZ";const c=Zs.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function un(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let f=0,p=0,l=0;for(let i=0;i<a;i++){const h=Math.random()*2-1;t?(f=.99765*f+h*.099,p=.963*p+h*.2965,l=.57*l+h*1.0526,n[i]=(f+p+l+h*.1848)*.18):n[i]=h}}return s}function dn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let f=0;f<a;f++){const p=f/e.sampleRate;n[f]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const f of t){const p=Math.floor((f+r*.0031)*e.sampleRate);p<a&&(n[p]+=.6*(1-f/o))}}return s}class Mc{constructor(o){oe(this,"ctx",null);oe(this,"master");oe(this,"dry");oe(this,"wetIn");oe(this,"wetOut");oe(this,"passageSend");oe(this,"courtSend");oe(this,"noise");oe(this,"pink");oe(this,"cicadas",[]);oe(this,"pools");oe(this,"poolGain");oe(this,"poolPanner");oe(this,"outside");oe(this,"nextSong",0);oe(this,"nextVoice",0);oe(this,"birds");oe(this,"whistle");oe(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=un(t,3),this.pink=un(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=dn(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=dn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const p=o.createGain();p.gain.value=.009,f.connect(p).connect(n.gain),f.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const p=o.createGain();p.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(p.gain);const h=o.createGain();h.gain.value=420,l.connect(h).connect(f.frequency),l.start(),this.loop(this.pink,n).connect(f).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const f=o.createGain();f.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,p.connect(l).connect(f.gain),p.start();const i=o.createGain();i.gain.value=0;const h=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(f).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const f=o.createGain();f.gain.value=300,n.connect(f).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(h=>{const c=Math.hypot(o-h.x,t-h.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const f=this.panner(n.x,4.4,n.z,8,.65);f.connect(this.outside);const p=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(h,c,v,d,u)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const b=h*(.9+Math.random()*.2);w.frequency.setValueAtTime(c*p,l),w.frequency.exponentialRampToValueAtTime(v*p,l+b*.32),w.frequency.exponentialRampToValueAtTime(d*p,l+b*.86),w.frequency.exponentialRampToValueAtTime(d*p*.92,l+b);const x=a.createGain();x.gain.setValueAtTime(0,l);const g=u*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(g,l+.012),x.gain.exponentialRampToValueAtTime(g*.65,l+b*.62),x.gain.linearRampToValueAtTime(0,l+b),w.connect(x).connect(f),w.start(l),w.stop(l+b),l+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const h=3+Math.floor(Math.random()*4);for(let c=0;c<h;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const f=s.createBiquadFilter(),p=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,h=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,h=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,h=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,h=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,h=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+h),n.playbackRate.value=.94+Math.random()*.12,n.connect(f).connect(p).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,h+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,r+c*.025),d.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const f=this.ctx,p=f.listener,l=f.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,l,.05),p.positionY.setTargetAtTime(t,l,.05),p.positionZ.setTargetAtTime(a,l,.05),p.forwardX.setTargetAtTime(Math.sin(s),l,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const d=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),l,.5)});let i=1/0,h;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,h=c)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const Qn=vt([-100.46,74.56],[45.08,-26.42]),Sc=(e,o)=>$(Qn,e,o),Lc=(e,o)=>Ye(Qn,e,o),kc={x0:-125,x1:-46,z0:38,z1:154};function so(e,o,t,a,s,r,n){const[f,p]=Sc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:p,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const os=[so("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),so("E2A","Eva · pool gate",2504,.045,0,239.6,-12),so("E2B","Eva · bench",2727,38.4,0,235,-20),so("E2C","Teodoro · inland",2493,0,40,329.6,-15),so("E2D","Eva · paving",2732,18.8,0,218,-45),so("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ss,pn]=n1.find(e=>e.id==="jorge").points,zc=vt([ss[0],ss[1]],[pn[0]-ss[0],pn[1]-ss[1]]),Pc=(e,o)=>$(zc,e,o),Ac={x0:-140,x1:-15,z0:100,z1:198};function ao(e,o,t,a,s,r,n,f){const[p,l]=Pc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:p,z:l,yaw:r,pitch:n,fov:62,note:f}}const as=[ao("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),ao("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),ao("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),ao("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),ao("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),ao("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Dc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Ec=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Tc={x0:-130,x1:49,z0:90,z1:245},ns=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Ec,...Dc],nt=e=>document.getElementById(e);function Ao(e,o){nt("loader-bar").style.width=Math.round(e*100)+"%",nt("loader-text").textContent=o}function pa(e){const o=nt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",nt("loader").hidden=!0}const Cc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Gc(e,o){if(Wt(Tt[1],e,o)||Wt(Tt[2],e,o))return"Calle Elena · covered walkway";if(Wt(Tt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Fe.x0&&e<Fe.x1&&o>Fe.z0&&o<Fe.z1)return"North pool";let t="",a=9;for(const s of s0){const r=I0(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function qc(){var k;const e=ir(),o=ns.find(m=>{var S;return m.id===((S=e.cam)==null?void 0:S.toUpperCase())}),t=os.find(m=>{var S;return m.id===((S=e.cam)==null?void 0:S.toUpperCase())}),a=as.find(m=>{var S;return m.id===((S=e.cam)==null?void 0:S.toUpperCase())}),s=t?os[0]:a?as[0]:o?ns[0]:ta[0];!t&&!o&&!a&&Ti();{const m=new URLSearchParams(location.search);m.get("el")&&(ho.el=Number(m.get("el"))),m.get("az")&&(ho.az=Number(m.get("az")))}ko&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=nt("view"),n=new en(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:ko&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=en.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let f;try{f=new Dr(r,()=>n.value)}catch(m){pa("WebGL 2 is required. "+m.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){pa("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const p=f.renderer,l=new ma,i=new E1(62,16/9,.05,400);l.add(i),Ao(.05,"Lighting the sky");const h=new Ir(p);l.add(h.dome);const c=new T1(16777215,1);c.castShadow=!0,l.add(c,c.target),f.sun=c;const v=new C1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let d=s.shafts??1;f.viewEV=s.ev??0;let u=Na(n.value.time);const w=()=>{u=Na(n.value.time),c.color.copy(u.colour),c.intensity=Ie.uSunIntensity.value,f.sunColor.copy(u.colour).multiplyScalar(Ie.uSunIntensity.value/7),f.shaftGain=(n.value.time==="golden"?3.45:1)*d,f.flare=n.value.time==="midday"?.5:1,Ci(c,u.dir,Y0[n.value.quality].shadowSize,t?kc:a?Ac:o&&Tc),p.shadowMap.needsUpdate=!0,h.refreshEnvironment(l);const m=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),S=Ie.uSunIntensity.value*Math.pow(m,.6)*.42*(1+.9*Ie.uSkyWarm.value);Ie.uGroundBounce.value.setRGB(u.colour.r*.4*S,u.colour.g*.26*S,u.colour.b*.17*S)},b=Y0[n.value.quality];f.setQuality(b);const x=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],y=()=>{const[m,S]=g();f.fit(m,S,e.w?1:x()),i.aspect=m/S,i.fov=m<S?78:62,i.updateProjectionMatrix()};y(),w(),Ao(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Cc();const P=t||a||o?null:Gi().catch(m=>(console.warn("Miguel banana unavailable",m),null)),A=t?(await Es(async()=>{const{buildEva:m}=await import("./index-C48iYEoa.js");return{buildEva:m}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await Es(async()=>{const{buildJorge:m}=await import("./index-CBxBwDmz.js");return{buildJorge:m}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Es(async()=>{const{buildCoast:m}=await import("./index-BpI3KHU2.js");return{buildCoast:m}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await wc(l,(m,S)=>Ao(.15+.7*m,S),b),z=await P;z&&((k=A.group.getObjectByName("W1"))==null||k.add(z)),f.setAirBoxes(A.airs),p.shadowMap.needsUpdate=!0;const M=new yc({walkable:A.walkable,groundY:A.groundY});function D(m=!1){var S;(S=A.sections)!=null&&S.update(M.x,M.z,m)&&(p.shadowMap.needsUpdate=!0)}const C=new Mc(A.emitters);C.setEnabled(n.value.sound);const F=t??a??o??rr(e.cam),X=(m,S=!0)=>{M.teleport(m.x,m.z,m.yaw,m.pitch,m.y),D(!0);const E=m.time??"golden";S&&(f.viewEV=m.ev??0);const q=m.sunEl??NaN,I=m.sunAz??NaN,W=S?m.warm??0:Ie.uSkyWarm.value,V=!(Object.is(C0.el,q)&&Object.is(C0.az,I))||W!==Ie.uSkyWarm.value;if(Ie.uSkyWarm.value=W,S&&(d=m.shafts??1,f.shaftGain=(n.value.time==="golden"?3.45:1)*d,C0.el=q,C0.az=I),S&&(!e.time&&n.value.time!==E||V)){e.time||(n.value.time=E),w();const Y=document.getElementById("s-time");Y&&(Y.value=E)}if(f.glareWorld=null,f.glareAmt=0,S&&m.glare){M.apply(i,0,0),i.updateMatrixWorld();const le=new U(m.glare[0]*2-1,m.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();f.glareWorld=i.position.clone().addScaledVector(le,11),f.glareAmt=m.glare[2]}const H=nt("compare");H.src="photos-ref/"+m.photo+".jpg"};X(F??s,!!F),M.apply(i,0,0),Ao(.92,"Compiling shaders"),await p.compileAsync(l,i),Ao(1,"Ready"),nt("loader").hidden=!0;let N=e.autostart||!e.hud?"play":"title",B=!!F&&(!e.hud||e.autostart)&&!e.hud;const Z=new Set,ie={move:new Mt,run:!1,crouch:!1,lookDX:0,lookDY:0};let R=!1,L=!1;const Q={id:-1,x:0,y:0,cx:0,cy:0},me={id:-1,x:0,y:0};let Se=!1,ze=0,We=0;const Ke=.0022,ct=nt("hud"),st=nt("panel"),Oe=nt("title"),Je=m=>{const S=nt("toast");S.textContent=m,S.classList.add("show"),clearTimeout(Je.h),Je.h=window.setTimeout(()=>S.classList.remove("show"),1800)},ae=m=>{N=m,Oe.hidden=m!=="title",ct.hidden=m==="title"||!e.hud,st.hidden=m!=="pause",m!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ae(N);const _e=()=>{N==="play"&&n.value.sound&&C.start()};window.addEventListener("click",_e),window.addEventListener("pointerdown",_e),window.addEventListener("touchend",_e,{passive:!0});const Pe=()=>{if(!(ko||!e.hud))try{const m=r.requestPointerLock();m&&typeof m.catch=="function"&&m.catch(()=>{})}catch{}};nt("explore").addEventListener("click",()=>{B=!1,ae("play"),Pe()});const et=()=>ae("pause");nt("title-gear").addEventListener("click",et),nt("btn-pause").addEventListener("click",et),nt("panel-close").addEventListener("click",()=>ae(Oe.hidden||N!=="title"?"play":"title")),nt("btn-resume").addEventListener("click",()=>{ae("play"),Pe()}),nt("btn-restart").addEventListener("click",()=>{X(s),ae("play"),Pe(),Je(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!ko&&ae("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&Pe()}),window.addEventListener("keydown",m=>{var S,E;m.repeat||_e(),Z.add(m.code),m.code==="Escape"&&(N==="pause"?(ae("play"),Pe()):N==="play"&&ae("pause")),N==="play"&&(m.code==="KeyF"&&!m.shiftKey&&(n.set("flashlight",!n.value.flashlight),Je(n.value.flashlight?"Torch on":"Torch off")),m.code==="KeyF"&&m.shiftKey&&((E=(S=document.documentElement).requestFullscreen)==null||E.call(S)),m.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Je(n.value.bounce?"Bounced light on":"Bounced light off")),m.code==="KeyC"&&(R=!R),m.code==="KeyP"&&se())}),window.addEventListener("keyup",m=>Z.delete(m.code)),window.addEventListener("blur",()=>Z.clear()),document.addEventListener("mousemove",m=>{N==="play"&&(document.pointerLockElement===r?(ie.lookDX+=m.movementX*Ke,ie.lookDY+=m.movementY*Ke):Se&&(ie.lookDX+=(m.clientX-ze)*Ke*1.4,ie.lookDY+=(m.clientY-We)*Ke*1.4,ze=m.clientX,We=m.clientY))}),r.addEventListener("mousedown",m=>{Se=!0,ze=m.clientX,We=m.clientY}),window.addEventListener("mouseup",()=>Se=!1);const Ne=nt("stick"),gt=Ne.querySelector("i");Ne.addEventListener("touchstart",m=>{const S=m.changedTouches[0],E=Ne.getBoundingClientRect();Q.id=S.identifier,Q.cx=E.left+E.width/2,Q.cy=E.top+E.height/2,Q.x=(S.clientX-Q.cx)/(E.width/2),Q.y=(S.clientY-Q.cy)/(E.height/2),m.preventDefault()},{passive:!1});const ut=m=>{for(const S of Array.from(m.changedTouches))if(S.identifier===Q.id){const E=Ne.getBoundingClientRect();let q=(S.clientX-Q.cx)/(E.width/2),I=(S.clientY-Q.cy)/(E.height/2);const W=Math.hypot(q,I);W>1&&(q/=W,I/=W),Q.x=q,Q.y=I,gt.style.transform="translate("+q*34+"px,"+I*34+"px)"}else S.identifier===me.id&&(ie.lookDX+=(S.clientX-me.x)*.0048,ie.lookDY+=(S.clientY-me.y)*.0048,me.x=S.clientX,me.y=S.clientY);m.preventDefault()},tt=m=>{for(const S of Array.from(m.changedTouches))S.identifier===Q.id&&(Q.id=-1,Q.x=Q.y=0,gt.style.transform=""),S.identifier===me.id&&(me.id=-1)};r.addEventListener("touchstart",m=>{if(N!=="play")return;const S=m.changedTouches[0];me.id<0&&(me.id=S.identifier,me.x=S.clientX,me.y=S.clientY),m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ut,{passive:!1}),window.addEventListener("touchend",tt),window.addEventListener("touchcancel",tt),nt("btn-crouch").addEventListener("click",()=>R=!R),nt("btn-run").addEventListener("click",()=>{L=!L,nt("btn-run").classList.toggle("on",L)}),nt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const T=[["exposure",m=>(m>=0?"+":"")+m.toFixed(1)+" EV"],["bodycam",m=>Math.round(m*100)+"%"],["motion",m=>Math.round(m*100)+"%"],["sharpness",m=>Math.round(m*100)+"%"]];for(const[m,S]of T){const E=nt("s-"+m),q=nt("o-"+m);E.value=String(n.value[m]),q.textContent=S(Number(E.value)),E.addEventListener("input",()=>{n.set(m,Number(E.value)),q.textContent=S(Number(E.value))})}const _=nt("s-quality"),O=()=>_.querySelectorAll("button").forEach(m=>m.classList.toggle("on",m.dataset.q===n.value.quality));O(),_.querySelectorAll("button").forEach(m=>m.addEventListener("click",()=>{const S=m.dataset.q;n.set("quality",S),f.setQuality(Y0[S]),y(),w(),O(),Je(Y0[S].label)}));const K=nt("s-time");K.value=n.value.time,K.addEventListener("change",()=>{n.set("time",K.value),w()});const ce=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[m,S]of ce){const E=nt(m);E.checked=!!n.value[S],E.addEventListener("change",()=>n.set(S,E.checked))}n.on((m,S)=>{for(const[E,q]of ce)q===S&&(nt(E).checked=!!m[q]);S==="sound"&&(C.setEnabled(m.sound),m.sound&&C.start())});const te=nt("photo-views");for(const m of[...ta,...ns,...as,...os]){const S=document.createElement("button");S.innerHTML="<b>"+m.id+"</b>"+m.label,S.title=m.note+" ("+m.photo+")",S.addEventListener("click",()=>{if(os.includes(m)!==!!t||ns.includes(m)!==!!o||as.includes(m)!==!!a){const E=new URL(location.href);E.searchParams.set("cam",m.id),location.assign(E);return}X(m),ae("play"),Pe()}),te.appendChild(S)}const J=nt("t-compare");J.addEventListener("change",()=>nt("compare").hidden=!J.checked);const se=()=>{f.render(l,i,{time:performance.now()/1e3,dt:1/60});const m=r.toDataURL("image/jpeg",.92),S=document.createElement("a"),E=new Date,q=I=>String(I).padStart(2,"0");S.download="villacana-"+E.getFullYear()+"-"+q(E.getMonth()+1)+"-"+q(E.getDate())+"T"+q(E.getHours())+"-"+q(E.getMinutes())+"-"+q(E.getSeconds())+".jpg",S.href=m,S.click(),Je("Still saved")};nt("btn-save").addEventListener("click",se),window.addEventListener("resize",y);let ne=performance.now(),fe=0,de=0,ye=0,he=0,Ce="",Me=0;const re={camera:i,pipeline:f,scene:l,store:n,world:A,player:M,frames:0,fps:0,openPanel:et,goHero:X};window.__pilot=re;const pe=m=>{const S=Math.min(.1,(m-ne)/1e3);ne=m;const E=m/1e3;Ie.uTime.value=E;const q=n.value;if(Ie.uBounce.value+=((q.bounce?1:0)-Ie.uBounce.value)*Math.min(1,S*6),v.intensity=q.flashlight?14:0,N==="play"&&!B){const I=W=>Z.has(W)?1:0;ie.move.set(I("KeyD")-I("KeyA")+Q.x,I("KeyW")+I("ArrowUp")-I("KeyS")-I("ArrowDown")-Q.y),ie.lookDX+=(I("ArrowRight")-I("ArrowLeft"))*S*1.8,ie.run=Z.has("ShiftLeft")||Z.has("ShiftRight")||L||Math.hypot(Q.x,Q.y)>.95,ie.crouch=R,M.update(S,ie,q.motion)}else N==="title"&&(ie.lookDX=Math.sin(E*.15)*6e-4,ie.lookDY=0,ie.move.set(0,0),M.update(S,ie,q.motion));if(ie.lookDX=0,ie.lookDY=0,M.apply(i,B?0:q.motion,E),D(),h.follow(i),C.update(i.position.x,i.position.y,i.position.z,M.yaw,A.coverAt(M.x,M.z),E),N==="play"&&e.hud){const I=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":Gc(M.x,M.z);I!==Ce&&(Ce=I,Me=E,nt("place").textContent=I),nt("place").style.opacity=E-Me<3.5?"1":"0"}A.motes.group.visible=q.shafts,A.motes.bind(c,f.height/(2*Math.tan(i.fov*Math.PI/360))),f.render(l,i,{time:E,dt:S}),fe++,he++,ye+=S,ye>1&&(de=he/ye,he=0,ye=0),re.frames=fe,re.fps=Math.round(de),requestAnimationFrame(pe)};M.onStep=m=>C.step(A.surfaceAt(M.x,M.z),m,ie.crouch),requestAnimationFrame(pe)}qc().catch(e=>pa(String(e&&e.message?e.message:e)));export{Le as M,Qn as a,gc as b,zc as c,Pc as d,Tn as e,hc as f,lc as g,g0 as h,G1 as i,Lc as l,Ze as m,ka as p,lt as r,Ye as t,Dt as x};
