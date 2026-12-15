const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DHrXCbh0.js","./asset-Cv7vEIud.js","./RoundedBoxGeometry-G-ZJrSrI.js","./skeleton-DFbt8Vyp.js","./materials-dLYzCJ1r.js","./materials-BaW31OQy.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-D8QKMq7_.js","./junction_lawns-CobQDYWF.js","./index-eoOPRfU0.js","./jorge-lane-DUhSeIR-.js","./pool-levels-B0SnHwL3.js","./index-BvsmqVA7.js","./smooth-path-BfmgghR9.js","./paseo-details-nGlmBZFt.js","./catalog-BNilto_4.js"])))=>i.map(i=>d[i]);
var s1=Object.defineProperty;var a1=(e,o,t)=>o in e?s1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ae=(e,o,t)=>a1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as wn,a as Je,g as vo,l as n1,m as lo,c as c0,d as Ga,n as n0,e as Lo,w as Rt,f as j0,G as r1,h as Zs,i as Qs,j as w0,k as s0,o as qa,s as i1,_ as Gs}from"./middle_pool-D8QKMq7_.js";import{V as _t,C as Te,b as Y,D as c1,R as wa,H as xs,B as i0,F as ut,O as l1,S as xa,M as Ue,c as ba,W as xn,L as Fo,d as St,e as o0,U as Js,f as f1,g as h1,N as u1,h as d1,P as p1,i as v1,j as m1,I as hs,k as g1,l as w1,m as x1,n as b1,o as bs,p as bn,q as yn,r as y1,s as M1,t as h0,G as Xt,u as ys,v as Ra,a as S1,w as O0,x as k1,y as z1,z as ya,A as P1,E as Ma,J as Ht,K as fo,Q as Ms,T as bo,X as Mn,Y as is,Z as Io,_ as ea,$ as D1,a0 as Sa,a1 as Y0,a2 as Sn,a3 as Ia,a4 as A1,a5 as E1,a6 as T1,a7 as C1,a8 as G1,a9 as q1}from"./asset-Cv7vEIud.js";import{c as e0,a as Ss,d as _a,b as qs,e as P0,l as Wa,f as Ho}from"./junction_lawns-CobQDYWF.js";function cs(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function b0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],f=t[s][1],p=t[r][0],l=t[r][1];f>o!=l>o&&e<(p-n)*(o-f)/(l-f)+n&&(a=!a)}return a}function kn(e,o,t,a,s,r){const n=s-t,f=r-a,p=n*n+f*f;let l=p>0?((e-t)*n+(o-a)*f)/p:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(a+l*f))}function R1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,kn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function I1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function mt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Ke(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function O(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const No=(e,o,t)=>Math.max(o,Math.min(t,e)),Nt={axis:wn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},tt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Je.end,stoneFrom:Je.across[0]}},La={along:8*tt.ramp.pitch-tt.gate,across:2*tt.ramp.pitch-(tt.ramp.crossPhase+1.5*tt.ramp.pitch)},xe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Fa,apron:Rs,lane:Is}=Nt,zn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Fa.along.map(xe)}));
  vec2 d = p - vec2(${Fa.origin.map(xe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${xe(Nt.crossing)};
  pitch = apron ? ${xe(Rs.pitch)} : ${xe(Is.pitch)};
  edge = (apron ? ${xe(Rs.edge)} : ${xe(Is.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${xe(Nt.slot)} : ${xe(Nt.crossing)}),
              w.y + (apron ? ${xe(Rs.crossPhase)} : ${xe(Is.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${xe(Nt.slot)}) < ${xe(Nt.slotHalfBand)}
      || abs(w.x-${xe(Nt.crossing)}) < ${xe(Nt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ja,ramp:_1,porch:Na}=tt,W1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${xe(ja.phase)},0.);
  vec2 landing = (p + vec2(${xe(La.along)},${xe(La.across)}))
                  * (${xe(ja.pitch)}/${xe(_1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${xe(Na.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${xe(Na.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,L1=`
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
`,X0=mt(Nt.axis.origin,Nt.axis.along),u0=(e,o)=>Ke(X0,e,o),Wt=(e,o)=>O(X0,e,o),Pn=30,F1=mt(e0.foot,[e0.toward[0]-e0.foot[0],e0.toward[1]-e0.foot[1]]),ka=e=>O(F1,Pn,-e),ks=u0(...ka(0))[0],mo=[[2,.85],[6.4,.95],[Nt.slot,.57],[Nt.crossing,.57],[ks,.6]];function ho(e){for(let o=1;o<mo.length;o++){const[t,a]=mo[o-1],[s,r]=mo[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function j1(e,o){const[t,a]=u0(e,o);return t>=2&&t<ks&&Math.abs(a)<1.15?ho(t):void 0}function N1(e,o){const[t,a]=u0(e,o);return t>=2.2&&t<ks+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function ta(e,o){const[t,a]=u0(e,o);return t<25.6&&Math.abs(a)<2.3}function V1(e,o){const[t,a]=u0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function U1(e,o){const[t,a]=u0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function us(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const G0={x:-170.47,z:63.99,turn:-45,soil:.6},_o=93.6,Eo=_o-Ss.end,Ye=-.27,To=-Ss.across[0],B0=Ss.risers.map(e=>_o-e),uo=71.7,zs=123;function io(e,o){return o<To?Ye*B0.filter(t=>e>t).length/B0.length:Ye*No((e-Eo)/Ss.end,0,1)}function $1(e,o){const[t,a]=u0(e,o);if(t>=uo&&t<=zs&&Math.abs(a)<=.95)return io(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Ye}function B1(e,o){const[t,a]=u0(e,o);return t>=64&&t<zs-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function _s(e,o){const[t,a]=Wt(e,o);return{x:t,z:a}}const H1=[[26,-.45,1.5],[29.7,-.45,1.5]],E0=mt(vo.center,vo.forward),y0=(e,o)=>O(E0,e,o),Dn=(e,o)=>Ke(E0,e,o),{beds:O1,openings:Y1,doorway:Ws,paving:oa}=n1,sa=[...oa.sections,...H1],go=sa.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=sa[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function Va(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=Dn(e,o),s=.23;if(t<-7.6||t>sa.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<vo.opening/2-s;const r=go.find(f=>t<=f.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const An=Y1.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=mt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),Pt=mt([...tt.origin],[...tt.along]),bt=tt.end,Co=[0,10,18,20.78,22.212226,23.61,29.5,bt],Bt=e=>-.88552083*Math.max(0,(e-29.5)/(bt-29.5)),v0=(e,o=0)=>O(Pt,e,o+Bt(e)),Ls=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(tt.gate-tt.ramp.end)/13.2];function it(e){const o=Math.max(1,Co.findIndex(t=>t>=e));return Ls[o-1]+(Ls[o]-Ls[o-1])*(e-Co[o-1])/(Co[o]-Co[o-1])}function Ps(e,o){const[t,a]=Ke(Pt,e,o);return[t,a-Bt(t)]}function X1(e,o){const[t,a]=Ps(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=bt&&Math.abs(a)<=1)return it(t)}function K1(e,o){const[t,a]=Ps(e,o);if(!(t<-.5||t>bt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>bt-.45?.61:.77)}const Z1=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>O(Pt,s,r)));function Q1(e,o){const[t,a]=Ke(Pt,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const J1=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=v0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),er=[{s:11.45,c:-2.34,y:2.29,nx:-Pt.ax,nz:-Pt.az},{s:26.68,c:1.04,y:2.03,nx:-Pt.cx,nz:-Pt.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=O(Pt,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Go={x0:-186,x1:-117,z0:10,z1:126},tr={x0:-250,x1:-100,z0:-20,z1:140},or=36.4552,sr=-5.05,[ar,nr]=y0(-1.45,0),[rr,ir]=y0(12,.14),aa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...J1,{id:"E1",label:"Alberto approach",photo:"IMG_2449",..._s(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",..._s(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",..._s(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ar,z:nr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:rr,z:ir,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function cr(e){if(!e)return null;const o=e.toUpperCase();return aa.find(t=>t.id===o)??null}const K0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Oo={grain:.019,halo:.032,fringe:0,distort:.103},Ua={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function lr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in K0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const zo=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Yo(){const e=new c1(new Uint16Array(4),1,1,1);return e.format=wa,e.type=xs,e.needsUpdate=!0,e}const qe={uTime:{value:0},uSunDir:{value:new Y(0,1,0)},uSunColor:{value:new Te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Te(.8,.6,.4)},uSkyZenith:{value:new Te(.1,.2,.4)},uSkyMid:{value:new Te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Te(1,.5,.2)},uSkyGround:{value:new Te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Yo()},uProbeB:{value:Yo()},uProbeC:{value:Yo()},uProbeD:{value:Yo()},uProbeOrigin:{value:new Y(0,0,0)},uProbeSize:{value:new Y(1,1,1)},uProbeOn:{value:0},uPcss:{value:new _t(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new _t(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new _t(0,0,-100,1))},uGroundBounce:{value:new Te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new _t(0,0,0,0))},uSkyWarm:{value:0}},za=new i0;za.setAttribute("position",new ut([-1,-1,0,3,-1,0,-1,3,0],3));za.setAttribute("uv",new ut([0,0,2,0,0,2],2));const fr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Vo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,hr=new l1(-1,1,1,-1,0,1),En=new xa,Pa=new Ue(za,void 0);Pa.frustumCulled=!1;En.add(Pa);function l0(e,o,t={}){return new ba({vertexShader:fr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function f0(e,o,t){Pa.material=o,e.setRenderTarget(t),e.render(En,hr)}function m0(e,o,t={}){return new xn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:xs,format:wa,minFilter:Fo,magFilter:Fo,depthBuffer:!1,generateMipmaps:!1,...t})}const ur=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Vo}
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
}`,dr=`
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
}`;class pr{constructor(o,t){ae(this,"rt");ae(this,"tmp");ae(this,"gtao");ae(this,"blur");ae(this,"frame",0);this.rt=m0(o,t,{type:Js}),this.tmp=m0(o,t,{type:Js}),this.gtao=l0(ur,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new o0},uProj:{value:new o0},uRes:{value:new St(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=l0(dr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new St(1/o,1/t)},uProjInv:{value:new o0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,f0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),f0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const vr=`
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
}`,mr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class gr{constructor(o,t){ae(this,"down",[]);ae(this,"up",[]);ae(this,"downMat");ae(this,"upMat");ae(this,"levels",5);this.downMat=l0(vr,{tSrc:{value:null},uTexel:{value:new St},uClamp:{value:40}}),this.upMat=l0(mr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new St},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(m0(o/s,t/s)),this.up.push(m0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,f=s;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/f),f0(o,this.downMat,this.down[h]),r=this.down[h].texture,n=this.down[h].width,f=this.down[h].height;let p=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,f0(o,this.upMat,this.up[h]),p=this.up[h].texture,l=this.up[h].width,i=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const wr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Vo}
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
}`,xr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Vo}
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
}`,br=`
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
}`;class yr{constructor(o,t){ae(this,"merged");ae(this,"ldr");ae(this,"fxaa");ae(this,"merge");ae(this,"comp");this.merged=m0(o,t,{generateMipmaps:!0,minFilter:f1}),this.ldr=m0(o,t,{type:Js}),this.fxaa=l0(br,{tSrc:{value:null},uRes:{value:new St(o,t)}}),this.merge=l0(wr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new St(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new _t(0,0,0,0)},uGRes:{value:new St(o,t)}}),this.comp=l0(xr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new St(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Oo.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Oo.halo},uFringe:{value:Oo.fringe},uDistort:{value:Oo.distort},uAutoExp:{value:1},uSunUV:{value:new Y},uSunCol:{value:new Te},uFlare:{value:1},uGlare:{value:new Y},uWarm:qe.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,f,p,l){const i=this.merge.uniforms;i.tDepth.value=f??null,p&&(i.uNear.value=p.near,i.uFar.value=p.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,f0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,f0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,f0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Mr=`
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
}`;class Sr{constructor(){ae(this,"a",m0(1,1));ae(this,"b",m0(1,1));ae(this,"mat");ae(this,"first",1);this.mat=l0(Mr,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new St(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=n,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(a,s),this.first=0,f0(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const gt={segments:24,rectangles:8,mats:4,air:4};function wo(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function oo(e){return{value:Array.from({length:e},()=>new _t(0,0,0,0))}}function Xo(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function kr(e){const o=Xo(e,"section"),t=new Map;let a=0,s=0,r=0;for(const M of o.values()){t.set(M.id,Xo(M.lanes,M.id+" lane")),Xo(M.rectangles,M.id+" rectangle"),Xo(M.mats,M.id+" mat");for(const x of M.lanes){if(x.pts.length<2)throw Error(`Empty lane ${M.id}/${x.id}`);a+=x.pts.length-1}s+=M.rectangles.length,r+=M.mats.length}wo("lane segments",a,gt.segments),wo("rectangles",s,gt.rectangles),wo("mats",r,gt.mats);const n=oo(gt.segments),f=oo(gt.segments),p=oo(gt.rectangles),l=oo(gt.rectangles),i=oo(gt.rectangles),h=oo(gt.mats),c={value:new _t(0,0,0,0)};let v=0,d=0,u=0;for(const M of o.values()){const x=t.get(M.id);for(const m of[...x.keys()].sort()){const k=x.get(m);let S=0;for(let P=1;P<k.pts.length;P++){const[z,y]=k.pts[P-1],[D,E]=k.pts[P],_=Math.hypot(D-z,E-y);if(!(_>0&&Number.isFinite(_)&&k.hw>0))throw Error(`Invalid segment ${M.id}/${m}/${P-1}`);n.value[v].set(z,y,D,E),f.value[v++].set(k.hw,k.front,S,k.kind),S+=_}}for(const m of M.rectangles)p.value[d].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),l.value[d].set(m.a0,m.a1,m.c0,m.c1),i.value[d++].set(m.kind,m.y,0,0);for(const m of M.mats)h.value[u].set(m.x,m.z,m.along,m.angle),c.value.setComponent(u++,m.across)}function w(M,x,m){var S,P;const k=(P=(S=t.get(M))==null?void 0:S.get(x))==null?void 0:P.pts;if(!(k!=null&&k[m])||!k[m+1])throw Error(`Missing paving axis ${M}/${x}/${m}`);return{value:new _t(...k[m],...k[m+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:f,uRectA:p,uRectB:l,uRectC:i,uMatA:h,uMatAcross:c}}}const zr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${gt.air}]; uniform vec4 uAirB[${gt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Vo}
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
  for (int i = 0; i < ${gt.air}; i++) {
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
  for (int i = 0; i < ${gt.air}; i++) {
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
}`;class Pr{constructor(o,t,a,s){ae(this,"rt");ae(this,"mat");ae(this,"frame",0);ae(this,"invVP",new o0);wo("shaft air boxes",s.length,gt.air),this.rt=m0(o,t);const r=Array.from({length:gt.air},()=>new _t),n=Array.from({length:gt.air},()=>new _t);s.forEach((f,p)=>{r[p].set(f.cx,f.cz,f.halfLen,f.halfWidth),n[p].set(f.ax,f.az,f.density,f.height)}),this.mat=l0(zr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new o0},uCam:{value:new Y},uSunDir:{value:new Y},uSunColor:{value:new Te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const f=s.shadow.map;if(!f)return!1;const p=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),p.tDepth.value=a,p.tShadow.value=f.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(t.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=t.near,p.uFar.value=t.far,p.uGain.value=n,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,f0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Dr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Vo}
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
}`;class Ar{constructor(o,t,a){ae(this,"rt");ae(this,"mat");ae(this,"frame",0);this.rt=m0(o,t),this.mat=l0(Dr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new o0},uProjInv:{value:new o0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,f0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Er=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Tr{constructor(o,t){ae(this,"renderer");ae(this,"sceneRT");ae(this,"width",2);ae(this,"height",2);ae(this,"preset",K0.balanced);ae(this,"caps");ae(this,"ao",null);ae(this,"shafts",null);ae(this,"ssr",null);ae(this,"bloom");ae(this,"exposure",new Sr);ae(this,"comp");ae(this,"debugMat",l0(Er,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ae(this,"airs",[]);ae(this,"sun",null);ae(this,"sunColor",new Te(1,1,1));ae(this,"shaftGain",1);ae(this,"flare",1);ae(this,"glareWorld",null);ae(this,"glareAmt",0);ae(this,"glareV",new Y);ae(this,"hazeDensity",.03);ae(this,"hazeScale",1.1);ae(this,"preRender",[]);ae(this,"debug",null);ae(this,"fixedExposure",null);ae(this,"viewEV",0);ae(this,"sunUV",new Y);ae(this,"sunTmp",new Y);ae(this,"camera",null);ae(this,"shaftResV",new St(1,1));this.settings=t;const a=new h1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=u1,a.outputColorSpace=d1,a.shadowMap.enabled=!0,a.shadowMap.type=p1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=qe.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const f=this.preset.maxPixels,p=Math.min(1,Math.sqrt(f/(r*n)))*s;r=Math.max(2,Math.round(r*p)),n=Math.max(2,Math.round(n*p)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,h,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const r=new v1(o,t);r.type=m1,this.sceneRT=new xn(o,t,{type:xs,format:wa,count:2,samples:s,minFilter:Fo,magFilter:Fo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,d]=n(a.gtao==="half"?.5:1);this.ao=new pr(v,d)}(h=this.shafts)==null||h.dispose();const[f,p]=n(a.rayScale);if(this.shafts=new Pr(f,p,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,d]=n(a.ssr==="half"?.5:1);this.ssr=new Ar(v,d,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new gr(o,t),this.comp?this.comp.resize(o,t):this.comp=new yr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,qe.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,t,n,p),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,f,n,p),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,p,l,i,h,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,f0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Y(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),f=new Y(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const h of this.preRender)h(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(a,t,r,f),p=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,f,p,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const d0=Math.PI/180;function Cr(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*d0,f=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*d0,p=(23.439-4e-7*s)*d0,l=Math.asin(Math.sin(p)*Math.sin(f)),i=Math.atan2(Math.cos(p)*Math.sin(f),Math.cos(f)),c=((280.46061837+360.98564736629*s)%360+t)*d0-i,v=o*d0,d=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),u=Math.asin(d),w=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:u/d0,azimuth:(w/d0%360+360)%360}}function Gr(e){const o=e.elevation*d0,t=e.azimuth*d0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function qr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*d0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Rr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},po={el:NaN,az:NaN},q0={el:NaN,az:NaN};function $a(e){const o=Rr[e],t=Cr(new Date(o.when),or,sr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(q0.el)&&Number.isFinite(q0.az)&&(t.elevation=q0.el,t.azimuth=q0.az),Number.isFinite(po.el)&&(t.elevation=po.el),Number.isFinite(po.az)&&(t.azimuth=po.az);const a=Gr(t),s=new Y(a[0],a[1],a[2]).normalize(),r=qr(e==="golden"?Math.min(t.elevation,qe.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Te(r[0],r[1],r[2]);return qe.uSunDir.value.copy(s),qe.uSunColor.value.copy(n),qe.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),qe.uSkyHorizon.value.setRGB(...o.horizon),qe.uSkyMid.value.setRGB(...o.mid),qe.uSkyZenith.value.setRGB(...o.zenith),qe.uSkyGlow.value.setRGB(...o.glow),qe.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const Ir=`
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
}`,_r=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ba=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ir}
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
}`;function Ha(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?Ba:Ba.replace("layout(location = 1) out highp vec4 gNormal;","");return new ba({vertexShader:_r,fragmentShader:a,defines:t,uniforms:{uSunDir:qe.uSunDir,uSunColor:qe.uSunColor,uSkyHorizon:qe.uSkyHorizon,uSkyMid:qe.uSkyMid,uSkyGain:e?qe.uSkyGain:{value:1},uExpTex:qe.uExpTex,uSkyZenith:qe.uSkyZenith,uSkyGlow:qe.uSkyGlow,uSkyGround:qe.uSkyGround,uSkyWarm:qe.uSkyWarm,uDisc:{value:60}},side:b1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Wr{constructor(o){ae(this,"dome");ae(this,"cubeRT");ae(this,"cubeCam");ae(this,"capScene",new xa);ae(this,"pmrem");ae(this,"envRT",null);this.renderer=o;const t=new hs(1,3);this.dome=new Ue(t,Ha(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Ue(t,Ha(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new g1(128,{type:xs,generateMipmaps:!1}),this.cubeCam=new w1(.1,10,this.cubeRT),this.pmrem=new x1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ne{constructor(){ae(this,"pos",[]);ae(this,"nor",[]);ae(this,"uv",[]);ae(this,"idx",[]);ae(this,"seeds",[]);ae(this,"seed",0);ae(this,"extra",{});ae(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const p=this.extraSize[f],l=r&&r[f]?r[f]:new Array(p).fill(0);for(let i=0;i<p;i++)this.extra[f].push(l[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,f){const p=Oa(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),h=this.vertex(o,p,r,n,f),c=this.vertex(t,p,r+l,n,f),v=this.vertex(a,p,r+l,n+i,f),d=this.vertex(s,p,r,n+i,f);this.tri(h,c,v),this.tri(h,v,d)}quadUV(o,t,a,s,r,n,f,p){const l=Oa(o,t,s),i=this.vertex(o,l,r[0],r[1]),h=this.vertex(t,l,n[0],n[1]),c=this.vertex(a,l,f[0],f[1]),v=this.vertex(s,l,p[0],p[1]);this.tri(i,h,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,f,p){const l=-s,i=a,h=r/2,c=n/2,v=(m,k)=>[o+a*m+l*k,t+s*m+i*k],d=v(-h,-c),u=v(h,-c),w=v(h,c),M=v(-h,c),x=(m,k)=>this.quad([m[0],f,m[1]],[k[0],f,k[1]],[k[0],p,k[1]],[m[0],p,m[1]],0,f);x(u,d),x(w,u),x(M,w),x(d,M),this.quad([d[0],p,d[1]],[M[0],p,M[1]],[w[0],p,w[1]],[u[0],p,u[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const f=o.map(c=>new St(c[0],c[1])),p=r.map(c=>c.map(v=>new St(v[0],v[1]))),l=bs.triangulateShape(f,p),i=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],d=n[c[1]],u=n[c[2]];(d[0]-v[0])*(u[1]-v[1])-(d[1]-v[1])*(u[0]-v[0])<0===a?this.tri(h+c[0],h+c[1],h+c[2]):this.tri(h+c[0],h+c[2],h+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new i0;o.setAttribute("position",new ut(this.pos,3)),o.setAttribute("normal",new ut(this.nor,3)),o.setAttribute("uv",new ut(this.uv,2)),o.setAttribute("aSeed",new ut(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ut(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new bn(this.idx,1):new yn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Oa(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2];let l=s*p-r*f,i=r*n-a*p,h=a*f-s*n;const c=Math.hypot(l,i,h)||1;return l/=c,i/=c,h/=c,[l,i,h]}const Lr=`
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
`,Fr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ya=`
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
  // IMG_2461 and 2800. A broad source of indirect light on the
  // shaded side of each leaf is the opposing limewashed wall. Estimate
  // the projected area on the back face rather than lifting the soil.
  if (ps.trans > 0.) {
    float hedge = smoothstep(24.8,27.8,station)*(1.-smoothstep(33.5,35.6,station))
      *smoothstep(.18,.84,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
      *(1.-smoothstep(1.6,2.55,vPWorld.y))*smoothstep(.05,.42,vPWorld.y);
    float backSky = .42+.58*abs(dot(nWorld.xz,vec2(-northAxis.y,northAxis.x)));
    iblIrradiance += laneSky*lane*hedge*ps.trans*(17.+28.*backSky);
  }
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
`;function Oe(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new y1({...o,clearcoat:1}):new M1(o);return t.shadowSide=h0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=qe.uTime,a.uniforms.uWind=qe.uWind,a.uniforms.uSunDir=qe.uSunDir,a.uniforms.uSunColor=qe.uSunColor,a.uniforms.uBounce=qe.uBounce,a.uniforms.uProbeOn=qe.uProbeOn,a.uniforms.uProbeA=qe.uProbeA,a.uniforms.uProbeB=qe.uProbeB,a.uniforms.uProbeC=qe.uProbeC,a.uniforms.uProbeD=qe.uProbeD,a.uniforms.uProbeOrigin=qe.uProbeOrigin,a.uniforms.uProbeSize=qe.uProbeSize,a.uniforms.uPcss=qe.uPcss,a.uniforms.uFlash=qe.uFlash,a.uniforms.uCoverA=qe.uCoverA,a.uniforms.uCoverB=qe.uCoverB,a.uniforms.uGroundBounce=qe.uGroundBounce,a.uniforms.uSkyWarm=qe.uSkyWarm,e.uniforms)for(const n of Object.keys(e.uniforms))a.uniforms[n]=e.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Fr}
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
${Lr}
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
`+Ya:Ya),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Qe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function N0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function G(e,o,t){return o+(t-o)*e()}function Ee(e,o,t){const[a,s]=Wt(e,o);return new Y(a,t,s)}const Ct=e=>[e.x,e.y,e.z];function ft(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),f=n.clone().cross(Math.abs(n.y)>.9?new Y(1,0,0):new Y(0,1,0)).normalize(),p=n.clone().cross(f),l=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(p,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const h=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,d,u]of[[o,a,-1],[t,s,1]]){const w=Ct(n.clone().multiplyScalar(u)),M=e.vertex(Ct(v),w,0,0),x=m=>e.vertex(Ct(v.clone().addScaledVector(m,d)),w,m.dot(f)*d,m.dot(p)*d);e.tri(M,x(u>0?h:c),x(u>0?c:h))}e.quad(Ct(o.clone().addScaledVector(h,a)),Ct(o.clone().addScaledVector(c,a)),Ct(t.clone().addScaledVector(c,s)),Ct(t.clone().addScaledVector(h,s)))}}const z0=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function Da(e,o,t,a){function s(p,l,i){t(p,l,.005,.0015,3);const h=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,d=c%2===0||o>=.75,u=.06+e()*.085,w=.023+e()*.025,M=.035+e()*.086,x=.045+e()*.075,m=h+.18*e();d&&a(p.clone().lerp(l,c/10),v,u,w,M,x,m)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(p,l,i,h,c=0){for(let v=0;v<8;v++){const d=v*2.4+l,u=p.clone().add(z0(d,h*.58,i*(.34+e()*.31)));t(p,u,.017,.006,5);for(let w=0;w<5;w++){const M=d+w*.91-1.82,x=u.clone().add(z0(M,h*(.34+e()*.45),i*(.08+e()*.35)));s(u,x,c)}}}function n(p,l,i,h){t(p,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),d=v.clone().add(z0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,d,.009,.004,4);for(let u=0;u<4;u++)s(d,d.clone().add(z0(u*1.57,.12+e()*.15,e()*.43-.22)),h)}}function f(p,l,i){t(p,l,.133,.085,9);for(const h of i)t(l,h,.078,.051,9);for(let h=0;h<13;h++){const c=i[h%i.length],v=c.clone().add(z0(h*2.4,.23+e()*.23,.04+e()*.2)),d=v.clone().add(z0(h*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,d,.03,.013);for(let u=0;u<12;u++){const w=d.clone().add(z0(u*2.4,.52,e()*.83-.31));t(d,w,.014,.004,4);for(let M=0;M<6;M++)s(w,w.clone().add(z0(M,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:f}}const Xa=new Y(0,1,0),Ko=(e,o,t)=>new Y(o*Math.cos(e),t,o*Math.sin(e));function jr(e,o){const t=new Xt;t.name="W1-planting";let a=Qe(3090);const s=new Ne,r=new Ne,n=new Ne;function f(w,M,x,m,k,S,P,z=2){const y=Ko(M+Math.PI/2,1,0),D=Ko(M,x,k);s.seed=P;const E=y.clone().multiplyScalar(8e-4);let _=[w.clone().sub(E),w,w.clone().add(E)];for(let V=1;V<=z;V++){const L=V/z,F=w.clone().addScaledVector(D,L).addScaledVector(Xa,-S*L*L),U=m*(.035+.965*Math.sin(L*Math.PI)**.64),Z=F.clone().addScaledVector(Xa,-.24*U),ne=[Z.clone().addScaledVector(y,-U),F,Z.clone().addScaledVector(y,U)];for(let R=0;R<2;R++)s.quadUV(Ct(_[R]),Ct(ne[R]),Ct(ne[R+1]),Ct(_[R+1]),[R/2,(V-1)/z],[R/2,L],[(R+1)/2,L],[(R+1)/2,(V-1)/z]);_=ne}}const{climber:p,shrub:l,tree:i}=Da(()=>a(),o,(w,M,x,m,k)=>{if(ft(r,w,M,Math.max(x,.007),Math.max(m,.0035),k),k===5&&w.y<.69)for(let S=1;S<=6;S++)f(w.clone().lerp(M,S/7),S*2.4+M.z,.118,.052,.095,.064,.29)},(w,M,x,m,k,S,P)=>{const z=P>.7?.93:w.y>1.55?1.57:1.17;f(w,M,x*z,m*z,k,S*z,P)});for(let w=11.82;w<25.6;w+=.245+a()*.1)l(Ee(w,-1.31,.678),w,.59+.19*a(),.22);a=Qe(4094428816);for(const[w,M,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Ee(w,-1.76,.67);for(let k=-2;k<=2;k++){const S=m.clone().lerp(Ee(w+k*.38,-1.68,.69+M),.62),P=Ee(w+k*.43,-1.73+a()*.14,.67+M+a()*.37);p(m,S,P,x)}}a=Qe(3092);for(let w=-3;w<=3;w++)p(Ee(28.25,-1.76,.68),Ee(28.25+w*.18,-1.8,1.46),Ee(28.25+w*.41,-1.69,1.87+.17*a()),.91);a=Qe(3685289768);for(const w of[19.13,23.93,24.33]){const M=Ee(w,-1.4,1.43+a()*.35);ft(r,Ee(w+.09,-1.39,.67),M,.038,.023);for(let x=0;x<23;x++)f(M,x*2.4,.3+a()*.25,.078,.26+a()*.48,.14+x*.04,.735,8)}a=Qe(687629809);const h=Ee(7.5,-2.03,2.36);ft(n,Ee(7.26,-1.85,1.37),h,.165,.121,9);for(let w=0;w<17;w++){const M=w*2.4,x=h.clone().add(Ko(M,.48,.71-w*.056));ft(r,h,x,.026,.015);for(let m=-8;m<=8;m++)f(x,M+m*.123,.69-.003*m*m,.047,.75-w*.044,.25+a()*.31,.33+a()*.29,4)}a=Qe(2770714907);for(let w=6.57;w<8.82;w+=.31)l(Ee(w,-1.3,1.38),w,.19,.24,.81);a=Qe(724199201);const c=Ee(11.84,-1.65,1.31);ft(n,Ee(11.82,-1.54,.684),c,.14,.109,9);for(let w=0;w<19;w++){const M=w*2.4,x=.63+.15*a(),m=.95-.032*w;let k=c;for(let S=1;S<=20;S++){const P=S/20,z=c.clone().add(Ko(M,x*P,m*P-.38*P*P));if(ft(r,k,z,.009,.007,3),S>=3)for(const y of[-1,1])f(z,M+y*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);k=z}}a=Qe(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Ee(w,-1.53,.68),w,(w<14?1.51:.91)+.39*a(),.35,w<13?.81:.91);a=Qe(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(Ee(w,-1.43,.68),w,1.39+a()*.38,.29);a=Qe(1925033327);const v=Ee(13.43,2.26,2.57);i(Ee(13.75,2.33,0),v,[Ee(13.04,2.37,3.15),Ee(13.79,2.13,2.96),Ee(13.39,1.76,3.34)]);const d=Oe({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=h0;const u=new Ue(s.build(),d);u.name="W1-garden",u.castShadow=u.receiveShadow=!0,t.add(u);for(const[w,M,x]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const m=new Ue(M.build(),x);m.name=w,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof Ue&&w.geometry.dispose();d.dispose()},t}const ds=mt(Wt(0,0),[22.77,45.73]),Z0=(e,o=0)=>O(ds,e,-o);function T0(e,o){const[t,a]=Ke(ds,e,o);return[t,-a]}const C0=e=>.85-.04*No((e-2)/42,0,1),k0=[1.35,2.8],yo=k0[0]-.38,ps=e=>{const o=No((1.56-e)/.56,0,1);return k0[0]-(k0[0]-yo)*o*o},Tn=(e,o)=>it(e)-.39*No((o-1)/4.3,0,1);function Nr(e,o){const[t,a]=T0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=Ps(e,o);if(s>=ps(r)&&s<=k0[1]&&r>=1&&r<=5.3)return Tn(s,r);if(s<=0&&Math.abs(r)<=1)return C0(t)}if(a<=1.85||u0(e,o)[0]<=2&&t<2)return C0(t)}}function Vr(e,o){const[t,a]=T0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,f]=u0(e,o);return n<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[s,r]=Ps(e,o);return s<=.05&&Math.abs(r)<.76||s>ps(r)+.2&&s<k0[1]-.2&&r>.65&&r<5.05}const x0=.5,V0=c0.steps.end+.65;function Ur(e,o){const t=[],a=([F,U],Z)=>[F,Z,U],s=(F,U,Z)=>a(O(e,F,U),Z),r=(F,U,Z)=>a(O(o,F,U),Z),n=c0.steps.width/2,f=c0.steps.risers[0],p=c0.steps.end,l=lo.planter.ring,i=a(l[5],0),h=a(l[4],0),c=a(l[3],0),v=s(f,-n,0),d=s(p,-n,x0),u=s(V0,-n,x0),w=s(V0,n,x0),M=r(Je.end,Je.across[1],x0),x=r(Je.end,1.05,x0),m=[-139.4,x0,99.8],k=[-141.1,0,99.8],S=s(V0+1.6,-n,0),P=(F,U,Z,ne)=>t.push([F,U,Z],[F,Z,ne]);P(v,d,m,i),t.push([i,m,h],[h,m,c]),t.push([c,m,x]),P(d,u,k,m),t.push([u,S,k],[k,x,m]);const z=a(v0(bt,-1),it(bt)),y=34.18,D=a(v0(y,-1),it(y)),E=a(v0(y,-1.45),0);t.push([k,z,x],[k,E,z],[z,E,D]),P(c,x,M,r(.62,Je.across[1],0));const _=s(p,n,x0),V=s(V0,1.6,0);P(d,_,w,u),P(u,w,s(V0+1.6,n,0),S),P(_,w,V,s(f,n,0)),t.push([w,V,s(V0+1.6,n,0)]);const L=t.map(([F,U,Z])=>{const ne=U[0]-F[0],R=U[2]-F[2],N=Z[0]-F[0],ee=Z[2]-F[2],ve=ne*ee-R*N,Pe=U[1]-F[1],ze=Z[1]-F[1],Le=(R*ze-Pe*ee)/ve,Xe=(Pe*N-ne*ze)/ve,ct=Math.hypot(Le,1,Xe),dt=[Le/ct,1/ct,Xe/ct];return{a:F,b:U,c:Z,dx:ne,dz:R,ex:N,ez:ee,det:ve,normal:dt}});return{height(F,U){if(!(F<-146||F>-135||U<87||U>102))for(const{a:Z,b:ne,c:R,dx:N,dz:ee,ex:ve,ez:Pe,det:ze}of L){const Le=((F-Z[0])*Pe-(U-Z[2])*ve)/ze,Xe=((U-Z[2])*N-(F-Z[0])*ee)/ze;if(Le>=-1e-8&&Xe>=-1e-8&&Le+Xe<=1+1e-8)return(1-Le-Xe)*Z[1]+Le*ne[1]+Xe*R[1]}},draw(F){for(const{a:U,b:Z,c:ne,det:R,normal:N}of L){const ee=ve=>F.vertex(ve,N,ve[0],ve[2]);F.tri(ee(U),ee(R<0?Z:ne),ee(R<0?ne:Z))}}}}const Fs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],$r=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Br=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Hr=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Cn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Or=$r;function Ka(e){const[o,t,a,s]=I1(e);return(r,n,f=0)=>{if(r<o-f||r>a+f||n<t-f||n>s+f)return!1;if(b0(r,n,e))return!0;if(f>0){for(let p=0,l=e.length-1;p<e.length;l=p++)if(kn(r,n,...e[l],...e[p])<f)return!0}return!1}}function Gn(e){const o=e.water,t=bs.area(o.map(([s,r])=>new St(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[f,p]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return f===s&&p===r||l===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:Ka(a),apron:Ka(e.deck)}}const Ds=Gn({id:"north",centre:[-176.66,20.09],water:Or,deck:Br,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),As=Gn({id:"middle",centre:[-128.57,91.95],water:Hr,deck:Cn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Yr=Ds.wet,Xr=As.wet;function na(e,o){return Ds.apron(e,o)||As.apron(e,o)}function qn(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function Kr(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=qn(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let js;const Rn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function In(){if(js)return js;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=qn(o);for(const[n,f,p,l]of[[0,-189,8,Ds],[1024,-141,80,As]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-f*t,-p*t),o.lineJoin="round",!n){const i=Ga.surfaces.find(h=>h.id==="north-pool-lawn");a(i.outline,"#004000");for(const h of Ga.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const c of h.lines??[]){o.beginPath();for(const[v,d]of c)o.lineTo(v,d);s(h.width,"#400000")}}}Kr(o,l),o.restore()}const r=new ys(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Fo,js=r,r}const[Ns,Za]=n0.gateway.points,qo=mt(n0.lane.from,[n0.lane.to[0]-n0.lane.from[0],n0.lane.to[1]-n0.lane.from[1]]),Wo=mt(Ns,[Za[0]-Ns[0],Za[1]-Ns[1]]),_n=-Ke(Wo,qo.ox,qo.oz)[1]/(Wo.cx*qo.ax+Wo.cz*qo.az),zt=mt(O(qo,_n,0),[Wo.cx,Wo.cz]),Mt=mt(e0.foot,[e0.toward[0]-e0.foot[0],e0.toward[1]-e0.foot[1]]),Be=.6,It=e0.end,_0=e0.risers,{foot:Vs,toward:Qa}=c0.steps,Uo=mt(Vs,[Qa[0]-Vs[0],Qa[1]-Vs[1]]),Qt=mt(Lo.axis.origin,Lo.axis.along),Aa={id:"elena-south",name:"Calle Elena (south)",pts:[Lo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Yt=mt(Je.foot,[Je.toward[0]-Je.foot[0],Je.toward[1]-Je.foot[1]]),Wn=Ur(Uo,Yt),Ea=15.8,xo=[-154.45,99.4],vs=O(Yt,Ea,0),pt=mt(xo,[vs[0]-xo[0],vs[1]-xo[1]]),Vt=Math.hypot(vs[0]-xo[0],vs[1]-xo[1]),Ln={id:"eva-west",name:"Calle Eva",pts:[Aa.pts[3],Je.foot,O(Yt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Fn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xo],hw:.85,front:2.3,walk:[0,99],kind:2},r0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[n0.lane.from,n0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Aa,Fn,Ln],be=mt(Rt.frame.origin,Rt.frame.along),jt=Rt.frame.length,Ae=Rt.frame.halfWidth,me=Rt.level.rise,M0=me+2.65,p0=.087,jo=.94,eo=.94,Mo=Rt.doors.map(e=>{const o=Math.max(e.along,Rt.level.rampLength+eo+.26+e.width/2),t=e.width/2+.26+eo/2;return{...e,along:o,bays:[o-t,o+t]}});function ra(e,o,t=0){return Math.abs(o)<=Ae+jo-t&&Mo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<eo/2-t))}const Zo=j0.points.map(([e,o])=>Ke(be,e,o)),vt={a0:jt,a1:(Zo[0][0]+Zo[1][0])/2,hw:Math.abs(Zo[0][1]-Zo[1][1])/2},Zr={a0:-1.6},Dt={a0:vt.a1,a1:vt.a1+5,hw:1.7,path:.95},xt=mt([-170.75,68.45],[.3,.954]),Zt=1.15,qt=7.4,rt=1.45,a0=Be+2.85,ia=[-176.66,20.09],ca=[-128.57,91.95],Qr=-.16,We={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Gt=[{id:"walk-apron",f:be,a0:Zr.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:be,a0:0,a1:jt,c0:-Ae,c1:Ae,kind:2,y:me},{id:"walk-court",f:be,a0:vt.a0,a1:vt.a1,c0:-vt.hw,c1:vt.hw,kind:2,y:me},{id:"miguel",f:xt,a0:0,a1:qt,c0:-rt,c1:rt,kind:2,y:Be},{id:"junction",f:mt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:be,a0:Dt.a0,a1:Dt.a1-.5,c0:-.95,c1:Dt.path,kind:1,y:me},{id:"miguel-return",f:pt,a0:-.25,a1:Vt,c0:-1.27,c1:1.27,kind:2,y:Be}];function Jr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Rt.level;return o>t[0]?Math.min(1,e/a)*me:me*s.filter(r=>e>=r).length/s.length}function ei(e,o){return e<0?0:e>=Je.end?.5+(Be-.5)*Math.min(1,(e-Je.end)/(Ea-Je.end)):o>=Je.across[0]&&o<=Je.across[1]?.5*Je.risers.filter(t=>e>=t).length/Je.risers.length:.5*e/Je.end}function jn(e,o){const t=$1(e,o);if(t!==void 0)return t;const a=j1(e,o);if(a!==void 0)return a;const s=X1(e,o);if(s!==void 0)return s;const r=Nr(e,o);if(r!==void 0)return r;const[n,f]=Ke(be,e,o);if(n>=0&&n<=jt&&Math.abs(f)<=Ae)return Jr(n,f);if(ra(n,f))return me+p0;if(n>jt&&n<=vt.a1&&Math.abs(f)<=vt.hw||n>vt.a1&&n<=Dt.a1+.3&&Math.abs(f)<=Dt.hw+.3)return me;const[p,l]=Ke(Uo,e,o);if(p>=0&&p<=c0.steps.end&&Math.abs(l)<=c0.steps.width/2)return x0*c0.steps.risers.filter(m=>p>=m).length/c0.steps.count;const i=Wn.height(e,o);if(i!==void 0)return i;const[h,c]=Ke(Mt,e,o);if(h>0&&Math.abs(c)<2.2)return h>=It?Be:c>=e0.across[0]?Be*_0.filter(m=>h>=m).length/_0.length:Be*h/It;const[v,d]=Ke(Yt,e,o);if(v>=0&&v<Ea+1.1&&Math.abs(d)<1.1)return ei(v,d);const[u,w]=Ke(pt,e,o);if(u>-.5&&u<=Vt&&Math.abs(w)<1.4)return Be;const[M,x]=Ke(xt,e,o);return M>-1&&M<qt+1&&Math.abs(x)<2||W0(Fn,e,o).d<2?Be:0}function W0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],f=e.pts[r+1],p=f[0]-n[0],l=f[1]-n[1],i=Math.hypot(p,l);let h=((o-n[0])*p+(t-n[1])*l)/(i*i);h=Math.max(0,Math.min(1,h));const c=n[0]+p*h,v=n[1]+l*h,d=Math.hypot(o-c,t-v);d<a.d&&(a={d,s:s+h*i,side:Math.sign(p*(t-n[1])-l*(o-n[0]))}),s+=i}return a}function Ft(e,o,t,a=0){const[s,r]=Ke(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function yt(e,o,t,a,s){return[O(e,o,a),O(e,t,a),O(e,t,s),O(e,o,s)]}function ti(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],f=r[1]-s[1],p=Math.hypot(n,f),l=n/p,i=f/p,h=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+h,s[1]-i*v+c],[r[0]+l*v+h,r[1]+i*v+c],[r[0]+l*v-h,r[1]+i*v-c],[s[0]-l*v-h,s[1]-i*v-c]]),a>0){const d=[];for(let u=0;u<16;u++){const w=u/16*Math.PI*2;d.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(d)}}return t}function t0(e,o,t,a){const s=o.map(([r,n,f])=>[r,a??n-t,f]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function ms(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let h=1;h<=t;h++){const c=o[h-1],v=o[h];for(let d=0;d<4;d++){const u=(d+1)%4;e.quad(c[d],c[u],v[u],v[d])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[f,p,l,i]=o[t];e.quad(f,p,l,i)}function Ja(e,o){ms(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function la(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((h,c)=>{const v=h[0],d=h.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(h=h.slice(0,-1));const u=cs(h);if(!u)throw Error("Empty wall contour");return u>0==(c===0)?h:[...h].reverse()}),f=([h,c],v)=>{const[d,u]=O(o,h,v);return[d,c,u]},p=n.map(h=>h.map(([c,v])=>new St(c,v))),l=bs.triangulateShape(p[0],p.slice(1)),i=n.flat();for(const h of[-1,1]){const c=e.vertexCount,v=[o.cx*h,0,o.cz*h];for(const d of i)e.vertex(f(d,h<0?t:a),v,...d);for(const[d,u,w]of l)h>0?e.tri(c+d,c+u,c+w):e.tri(c+d,c+w,c+u)}for(const h of n)h.forEach((c,v)=>{const d=h[(v+1)%h.length];e.quad(f(c,t),f(d,t),f(d,a),f(c,a))})}const oi=()=>Oe({key:"eva-mat",surface:`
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
}`}),si=()=>Oe({key:"eva-cover",surface:`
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
}`});function Nn(e,o,t){const a=Qe(2708),s=e(Oe({key:"eva-leaf",params:{side:h0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new Y(0,1,0),f=y=>y.toArray();function p(y,D,E,_=E*.65){_=Math.max(_,.0035);const V=D.clone().sub(y).normalize(),L=V.clone().cross(Math.abs(V.y)>.96?new Y(1,0,0):n).normalize(),F=V.clone().cross(L),U=E>.036?8:3;let Z=y.clone().addScaledVector(L,E),ne=D.clone().addScaledVector(L,_);for(let R=1;R<=U;R++){const N=Math.PI*2*R/U,ee=L.clone().multiplyScalar(Math.cos(N)).addScaledVector(F,Math.sin(N)),ve=y.clone().addScaledVector(ee,E),Pe=D.clone().addScaledVector(ee,_);r.quad(f(Z),f(ve),f(Pe),f(ne)),E>.024&&(r.quad(f(y),f(ve),f(ve),f(Z)),r.quad(f(D),f(ne),f(ne),f(Pe))),Z=ve,ne=Pe}}function l(y,D,E,_,V,L=0,F=a,U=1){if(E<.001)return;const Z=Math.cos(D),ne=Math.sin(D),R=y.clone().add(new Y(Z*E,_,ne*E*U)),N=y.clone().lerp(R,.49);N.y+=E*.21,s.seed=L+F();for(const ee of[-1,1]){const ve=N.clone().add(new Y(ne*V*ee,-V*.38,-Z*V*ee*U)),Pe=y.clone().lerp(R,.81).add(new Y(ne*V*ee*.66,E*.08,-Z*V*ee*U*.66));s.quadUV(f(y),f(ve),f(Pe),f(R),[.5,0],[.5+ee*.5,.48],[.5+ee*.33,.81],[.5,1])}}function i(y,D,E,_=0,V=1){const L=a()*6;for(let F=0;F<E;F++){const U=D*(.51+.6*a());l(y,L+F*2.4,U,U*(a()*1.9-.96),U*(_?.43:.24),_,a,V)}}function h(y,D,E,_,V=0){const L=r.idx.length,F=s.idx.length;for(let U=0;U<_*(.55+t*.45);U++){const Z=U*2.4,ne=E*Math.sqrt(a()),R=y.clone().add(new Y(Math.cos(Z)*ne,D*(.5+a()*.51),Math.sin(Z)*ne));p(y,R,.009,.003);for(let N=1;N<=3;N++)i(y.clone().lerp(R,N/3),.089+E*.13,6);V&&a()<.23&&i(R,.048,7,V)}y.x>yo-E-.12&&y.x<k0[1]+E+.12&&y.z>1&&(r.idx.length=L,s.idx.length=F)}for(const[y,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=y;E<D;E+=.14)h(new Y(E,it(E)+.05,1.31),.35+a()*.059,.137,9);for(let E=y+.51;E<D;E+=1.26+a()*.75)h(new Y(E,it(E)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[y,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=y;E<D;E+=.26)h(new Y(E,y>32?.66:it(y)+.26,y>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(y,D,E,_,V){const L=y.clone().add(new Y(Math.cos(D)*E,E*(.31+a()),Math.sin(D)*E));if(y.x<22?(_===3&&(L.y+=.76*E),L.z=Math.max(-1.24,Math.min(L.y<2.98?-.99:.72,L.z))):L.z=Math.max(-3.19,Math.min(-2.28,L.z)),V>.035){const F=y.clone().lerp(L,.43);F.y-=.09*E,F.x+=.11*E*Math.sin(D),p(y,F,V,V*.83),p(F,L,V*.83,V*.64)}else p(y,L,V,V*.64);if(_)for(let F=0;F<3;F++)c(L,D+F*2.1+a(),E*.66,_-1,V*.56);else{const F=y.x<22?.315:.263;for(let U=0;U<4;U++)i(y.clone().lerp(L,.25*(U+1)),F,9)}}const v=new Y(31.47,.82,-3.05),d=e(o.pot);for(let y=0;y<20;y++){const D=(E,_,V)=>[v.x+Math.cos(E*Math.PI/10)*_,V,v.z+Math.sin(E*Math.PI/10)*_];d.quad(D(y,.18,.82),D(y,.265,1.24),D(y+1,.265,1.24),D(y+1,.18,.82)),d.quad(D(y,.27,1.19),D(y,.27,1.26),D(y+1,.27,1.26),D(y+1,.27,1.19)),e(o.soil).quad(D(y,0,1.24),D(y+1,.27,1.24),D(y+1,.27,1.24),D(y,.27,1.24))}const u=new Y(31.31,2.14,-2.91);p(v,u,.042);for(let y=0;y<8;y++)c(u,y*2.4,.23+.03*y,1,.018);h(new Y(31.47,1.21,-3.05),.32,.21,14);const w=new Y(17.34,.87,-1.31),M=new Y(17.04,2.73,-1.03),x=new Y(17.37,1.63,-1.26),m=[[w,.135],[w.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(M,.22),.099],[M,.078]];for(let y=0;y<12;y++){let D=function(E,_){const[V,L]=m[E],F=_*Math.PI/6;return f(V.clone().add(new Y(Math.cos(F)*L,0,Math.sin(F)*L)))};for(let E=1;E<m.length;E++)r.quad(D(E-1,y),D(E,y),D(E,y+1),D(E-1,y+1));r.quad(f(M),D(4,y+1),D(4,y+1),D(4,y))}for(const y of[-1,1]){const D=x.clone().lerp(M,y<0?.39:.68),E=D.clone().add(new Y(y*.24,.32,.055)),_=E.clone().add(new Y(y*.46,.43,.19));p(D,E,.069,.054),p(E,_,.057,.039),c(_,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)c(M,y*2.4,.32+a()*.2,2,.028);for(let y=0;y<6;y++)c(M,y*1.04,.73+a()*.36,3,.081);for(let y=0;y<5;y++){const D=new Y(8.97+a()*.77,.83,-2.98+a()*.5),E=D.clone().add(new Y(a()*.48-.24,1.1+a(),a()*.54-.27));p(D,E,.094,.063);for(let _=0;_<9;_++){const V=.5+y*.82+_*Math.PI+.24*a(),L=E.clone().add(new Y(Math.cos(V)*a()*.83,.32+a()*.76,Math.sin(V)*a()*.87));p(E,L,.03,.015);const F=.29+a()*.73,U=.53+a()*.91,Z=.213+a()*.14;s.seed=.18+a()*.77;const ne=Math.cos(V),R=Math.sin(V);for(const N of[-1,1]){let ee=L,ve=L.clone().add(new Y(R*.005*N,0,-ne*.005*N));for(let Pe=1;Pe<=9;Pe++){const ze=Pe/9,Le=Z*Math.pow(Math.sin(Math.PI*ze),.56),Xe=.24*Math.sin(ze*Math.PI),ct=L.clone().add(new Y(ne*F*ze,U*ze+Xe,R*F*ze)),dt=ct.clone().add(new Y(R*Le*N,-Le*(.35+.27*Math.sin(ze*11+y)),-ne*Le*N)),$e=(Pe-1)/9;if(Pe===1||Pe===9||(_+3*y+Pe*2+N)%13!==0)s.quadUV(f(ee),f(ct),f(dt),f(ve),[.5,$e],[.5,ze],[.5+.5*N,ze],[.5+.5*N,$e]);else{const et=ve.clone().lerp(dt,.8);s.quadUV(f(ee),f(ct),f(et),f(ve),[.5,$e],[.5,ze],[.5+.5*N,ze],[.5+.5*N,$e])}ee=ct,ve=dt}}}}const k=Qe(2706);function S(y){let D=y;const E=3+Math.floor(k()*5);for(let _=0;_<E;_++){const V=D.clone().add(new Y(k()*.13-.065,-.108,-.027));p(D,V,.008,.006);for(let L=0;L<6;L++){const F=.086+k()*.105;l(V,L*2.4+_,F,F*(k()-.72),F*.32,0,k)}D=V}}function P(y,D,E,_,V=1){const L=(U,Z,ne,R=0)=>i(U,Z,ne,R,V),F=y.clone().lerp(D,.68);y.x>33&&F.set(34.25,2.98,-2.12),F.x-=.16,p(y,F,.032),p(F,D,.024);for(let U=0;U<6;U++){const Z=.28+.12*U,ne=y.clone().lerp(F,Z),R=U%2?1:-1,N=ne.clone().add(new Y((.09+a()*.21)*R,.21+a()*.19,(y.z>0?-.06:.06)*V));for(let ee=1;ee<=3;ee++){const ve=ne.clone().lerp(N,ee/4),Pe=ve.clone().add(new Y(R*(.06+.17*a()),a()*.29-.095,(y.z>0?-1:1)*.085*V));p(ve,Pe,.005,.002),L(Pe,.165,6),_&&U>2&&a()<.42&&L(Pe,.065,6,_)}p(ne,N,.009),L(N,.177,9),L(ne,.126,6)}for(const U of[-1,1]){let Z=D;for(let ne=1;ne<=12;ne++){const R=D.clone().addScaledVector(E,ne*U/12);R.y+=.13*Math.sin(ne*.75)+.16*Math.sin(ne*.49+y.x)-.095*a(),p(Z,R,.014),R.z>3&&R.x>7.45&&R.x<14.2&&ne%2===0&&S(R);for(let N=0;N<6;N++){const ee=R.clone().add(new Y(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*V));p(R,ee,.004),L(ee,.194,8),L(R.clone().lerp(ee,.49),.154,5),_&&a()<.71&&L(ee,.099,9,_)}Z=R}}}for(const[y,D,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new Y(y,it(y),D),new Y(y,it(y)+2.06,D-.04),new Y(y===16.63?1.34:y===22?1.02:1.81,0,0),E);P(new Y(27.6,.94,.94),new Y(27.6,2.78,.935),new Y(.78,0,0),1,.165),P(new Y(28.87,.86,-1.22),new Y(28.68,3.68,-1.19),new Y(1.49,0,0),1),P(new Y(33.73,.66,-2.05),new Y(34.33,3.38,-.89),new Y(0,0,1.32),1),P(new Y(11.27,.77,-5.43),new Y(11.24,2.67,-4.58),new Y(0,0,1.68),1),P(new Y(24.05,.63,1.69),new Y(24.09,2.74,2.16),new Y(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const D=new Y(y,.68,-2.03);for(let E=0;E<13;E++)l(D,E*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const D=new Y(y,it(16.3)+.295,-1.13);for(let E=0;E<9;E++)l(D,E*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const y of[18.52,20.86]){const D=new Y(y,.65,4.1);p(D,D.clone().addScaledVector(n,2.54),.048);for(let E=0;E<10;E++)h(D.clone().addScaledVector(n,.236*E),.36,E>7?.12:.23,13)}const z=new Y(17.86,3.17,3.82);p(new Y(18,.65,3.82),z,.103,.082);for(let y=0;y<14;y++){const D=y*2.4,E=Math.cos(D),_=Math.sin(D);let V=z;for(let L=1;L<=17;L++){const F=L/17,U=z.clone().add(new Y(E*F*1.43,2.37*F-(1.1+y*.128)*F*F,_*F*1.43));p(V,U,.013*(1-F*.8));for(const Z of[-1,1])l(U,D+Z*1.24,.38*Math.sin(Math.PI*F)+.04,-.215*F,.032);V=U}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new Y(y,it(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)h(new Y(y,it(y)+.05,1.47+D*.125),.25+a()*.13,.092,7)}const ai=`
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
`,[ni,Qo]=go,ri=`
  vec2 offsetMP=wp.xz-vec2(${xe(E0.ox)},${xe(E0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${xe(E0.ax)},${xe(E0.az)})),
               dot(offsetMP,vec2(${xe(E0.cx)},${xe(E0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${xe(vo.paving.along[0])} && mp.x<${xe(go[0].a)} &&
       mp.y>=${xe(vo.paving.across[0])} && mp.y<=${xe(vo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${go.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${xe(e)} && mp.x<${xe(o)}) bounds=mix(vec2(${xe(t)},${xe(s)}),vec2(${xe(a)},${xe(r)}),(mp.x-${xe(e)})/${xe(o-e)});`).join("")}
    bool apron=mp.x>=${xe(Ws.along[0])} && mp.x<${xe(Ws.along[1])} && mp.y<${xe(Ws.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${xe(oa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${xe(Qo.a)} && mp.x<${xe(Qo.b)})
        right=mix(${xe(ni.s)},right,smoothstep(${xe(Qo.a)},${xe(Qo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${xe(oa.columns)}*pitch/(right-bounds.x),mp.x-${xe(go[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,ii=new _t(be.ox,be.oz,be.ax,be.az),Vn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function en(e=new Te(1,1,1),o="stucco"){return Oe({key:o,uniforms:{uTint:{value:e},uWalkF:{value:ii},uStains:qe.uStains},surface:Vn+`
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
}`})}function ci(){return Oe({key:"painted",surface:Vn+`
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
}`})}const Un=`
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
`;function li(e){return Oe({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:In()}},surface:Un+zn+L1+`
uniform vec4 uLaneA[${gt.segments}]; uniform vec4 uLaneB[${gt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${gt.rectangles}]; uniform vec4 uRectB[${gt.rectangles}]; uniform vec4 uRectC[${gt.rectangles}];
uniform vec4 uMatA[${gt.mats}];
${Rn}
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
  for (int i = 0; i < ${gt.segments}; i++) {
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
  for (int i = 0; i < ${gt.rectangles}; i++) {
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
    kind=eva.x<${xe(tt.ramp.end)} && eva.y>=${xe(tt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${xe(tt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${xe(Nt.miguelInset)};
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
    float pitch = upperEva ? ${xe(tt.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${xe(Nt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${xe(Nt.aggregate)} : 0.115;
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
  for (int i = 0; i < ${gt.mats}; i++) {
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
  ${ai}
  ${ri}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function fi(e="terracotta"){return Oe({key:e,surface:Un+`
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
}`})}function hi(){return Oe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function ui(){return Oe({key:"roof",surface:`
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
}`})}function Jo(e=new Te(.28,.14,.07),o="timber"){return Oe({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${xe(me+p0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function fa(e,o){return Oe({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function di(){return Oe({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function pi(){const e=Oe({key:"awning",surface:`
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
}`});return e.side=h0,e}function Us(e="leaves",o=.55){const t=Oe({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=h0,t}function ha(e=new Te(.2,.15,.11),o="bark"){return Oe({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function vi(){return Oe({key:"pot",surface:`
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
}`})}function gs(e=null,o=new Te(.78,.78,.74),t="ceramic"){return Oe({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function mi(){return Oe({key:"coping",surface:`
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
}`})}function gi(){return Oe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function wi(){return Oe({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function xi(){return Oe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function bi({centre:e,depths:o,steps:t}){return Oe({key:"water",uniforms:{uBasin:{value:new _t(...e,...o)},uFlight:{value:t?new _t(...t.start,...t.forward):new _t},uBend:{value:new Y(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function yi(){return Oe({key:"pooltile",physical:!0,surface:`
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
}`})}function tn(e=6){return Oe({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Mi(){const e=Oe({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=h0,e}function so(e,o){return Oe({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Si(){return Oe({key:"coir",surface:`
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
  float mid = across > 0. ? ${xe(Mo.find(e=>e.side>0).bays[1])}
                          : ${xe(Mo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${xe(Ae+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${xe(me+p0+.019)}) < .002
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
}`})}function ki(){return Oe({key:"soilmound",surface:`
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
}`})}function zi(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),ms(o(a),Array.from({length:25},(i,h)=>{const c=-5.22+h*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const h=-5.074+i*.079;t(r,11.51,11.55,h,h+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let h=0;h<24;h++)t(r,11.592,11.633,i-.48,i+.48,4.11+h*.066,4.161+h*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,h,c,v,d,u,w){const M=i-c/2,x=i+c/2,m=(P,z,y,D,E,_,V)=>t(P,z,y,h+(u>0?D:-E),h+(u>0?E:-D),v+_,v+V),k=w==="gate";k||m(e.glass,M,x,0,.035,0,d);for(const P of[M-.06,x])m(a,P,P+.06,-.012,k?.11:.122,-.04,d+.065);if(m(a,M-.09,x+.09,0,.11,d,d+.085),m(e.terracotta,M-.08,x+.08,0,.14,-.04,0),w==="grille"){for(let P=M;P<=x;P+=.106)m(s,P,P+.016,.118,.134,0,d);for(const P of[0,.19,d*.53,d-.18,d-.025])m(s,M,x,.104,.126,P,P+.024);for(const P of[M,x-.032])m(s,P,P+.032,.035,.14,0,d);m(r,i-.024,i+.024,.034,.06,0,d);return}const S=Math.ceil(c/.088);for(let P=0;P<S;P++){const z=M+P*c/S;m(P%5===1?e.timberBench:r,z,z+c/S-.003,.034,.063,.01,d)}for(const P of[M,i-.024,x-.048])m(r,P,P+.048,.06,.081,0,d);if(k){for(const P of[.01,d-.13])m(r,M,x,.064,.085,P,P+.112);m(e.brass,x-.14,x-.084,.064,.108,.89,1.04),m(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let P=.07;P<d-.06;P+=.06)m(r,M+.04,x-.04,.061,.09,P,P+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,h,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,h,c,1.58,1.55,1,"grille");for(const[i,h,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,h,c,4.19,1.56,1,"shutter");for(const[i,h]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,h,1.38,4.05,1.63,-1,"shutter");for(const[i,h,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,h,c-.22,c+.108,6.18,6.36),t(a,i,h,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const h=i<31;t(a,h?i-.03:32,h?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,h?i:32,h?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ms(o(a),Array.from({length:43},(i,h)=>{const c=Math.cos(Math.PI*(1-h/42)),v=30.845+1.155*c,d=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,d,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,d,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,h]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,h,.947,1.08,.41,.91),t(a,i,h,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const h of[-1.44,-1.226])t(s,i,i+.02,h,h+.02,2.58,2.89);const f=fa(new Te(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const p=si();p.name="cast-lid";const l=o(p);for(let i=0;i<48;i++){let h=function(d,u){const w=29.99+Math.cos(d)*.192;return[w,it(w)+u,-.63+Math.sin(d)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const d of[1,-1]){const u=d>0?.004:-.01,w=[0,d,0],M=l.vertex([29.99,it(29.99)+u,-.63],w,0,0),x=m=>l.vertex(h(m,u),w,.192*Math.cos(m),.192*Math.sin(m));l.tri(M,x(d>0?v:c),x(d>0?c:v))}l.quad(h(c,-.01),h(c,.004),h(v,.004),h(v,-.01))}for(const[i,h,c]of[[0,9.79,-1.06],[0,yo,1.06],[k0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<h;v+=.54){const d=Math.min(h,v+.54);t(a,v,d,c-.06,c+.06,.21,it(v)+.114),t(a,v,d,c-.049,c+.049,it(v)+.112,it(v)+.124)}for(const i of[.45,26.08]){const h=it(i);for(let c=0;c<57;c++)t(f,i-.055,i+.055,-1+c*.035,-.982+c*.035,h-.004,h+.007);for(const c of[i-.066,i+.055])t(f,c,c+.011,-1,1,h-.008,h+.008)}for(const[i,h,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=it(i)+(i<4?.075:.007);t(f,i-c/2,i+c/2,h-c*.42,h+c*.42,v-.03,v),t(f,i-c*.46,i+c*.46,h-c*.38,h+c*.38,v,v+.004);for(let d=-5;d<=5;d++){const u=i+d*c*.075;t(f,u-.004,u+.004,h-c*.34,h+c*.34,v+.004,v+.006)}}for(const[i,h]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=it(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,h-.065,h+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,h-.11,h+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,h-.133,h+.133,c+v+.04,c+v+.086),v>1){for(let d=0;d<9;d++){const u=.18-.017*d;t(s,i-u,i+u,h-u,h+u,c+v+.086+d*.02,c+v+.106+d*.02)}t(e.steel,i-.16,i+.16,h-.02,h+.086,c+2.28,c+2.39)}}}const $n=()=>Oe({key:"eva-pressed-clay",surface:W1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${xe(tt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${xe(tt.face.porch)};
  bool tread=face==${xe(tt.face.tread)};
  float approach=smoothstep(${xe(tt.blendStart)},${xe(tt.end)},uv.x);
  float pitch=(porch||tread)?${xe(tt.porch.pitch)}:${xe(tt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${xe(tt.porch.halfJoint)}:mix(${xe(tt.clay.halfJoint)},${xe(tt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${xe(tt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Bn=()=>Oe({key:"eva-lime",surface:`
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
}`}),Hn=()=>Oe({key:"eva-earth",surface:`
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
}`});function Pi(e,o=1,t=!0){const a=new Xt;a.name="W2",a.position.set(Pt.ox,0,Pt.oz),a.rotation.y=Math.atan2(-Pt.az,Pt.ax);const s=$n(),r=Bn(),n=Hn(),f=new Map;function p(z){return f.has(z)||f.set(z,new Ne),f.get(z)}function l(z,y,D,E,_,V,L){p(z).box(y,V,E,D,L,_)}function i(z,y,D,E,_,V=0,L=!1){const F=[y,...Co.filter(Z=>Z>y&&Z<D),D];function U(Z,ne){return[Z,it(Z)+V,ne+(L?Bt(Z):0)]}for(let Z=1;Z<F.length;Z++){const ne=F[Z-1],R=F[Z];p(z).quadUV(U(ne,E),U(ne,_),U(R,_),U(R,E),[ne,E],[ne,_],[R,_],[R,E])}}let h=0;for(const z of tt.drains)i(s,h,z-tt.drainHalfWidth,-1,1),i(e.ironBlack,z-tt.drainHalfWidth,z+tt.drainHalfWidth,-1,1),h=z+tt.drainHalfWidth;i(s,h,bt,-1,1,0,!0);const c=z=>{const[y,D]=Ke(Pt,...O(Yt,tt.ramp.end,-z));return[y,.5,D]};p(s).quadUV([bt,it(bt),Bt(bt)-1],[bt,it(bt),Bt(bt)+1],c(1.05),c(-1.05),[bt,-1],[bt,1],[bt+tt.gate-tt.ramp.end,1.05],[bt+tt.gate-tt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[z,y,D]of[[0,yo,3.6],[k0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,z,y,1,D,.06);for(const[z,y,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,z,y,1,D);for(const E of[z-.11,y])l(r,E,E+.11,1.1,D,.25,it(E)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,it(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(z,y,D,E,_=2){l(r,z,y,D,E,0,it((z+y)/2)+_)}v(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])v(z,z+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,y]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,y,-1.5,-1,0,it(z)+.29);const E=it(z)+.29;l(n,z+.066,y-.066,-1.5+.01,-1.078,E,E+.022),l(r,z,y,-1.078,-.992,E,E+.067);for(const _ of[z,y-.066])l(r,_,_+.066,-1.5,-1.078,E,E+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function d(z,y,D,E,_,V,L=tt.face.tread){const F=p(e.terracotta),U=[[z,V,D],[z,V,E],[y,V,E],[y,V,D]],Z=U.map(([R,,N])=>[R,_,N]);F.quad(Z[3],Z[2],Z[1],Z[0]);for(let R=0;R<4;R++){const N=(R+1)%4;F.quad(Z[R],Z[N],U[N],U[R])}const ne=p(s);ne.seed=L,ne.quadUV([z,V,D],[z,V,E],[y,V,E],[y,V,D],[z,D],[z,E],[y,E],[y,D]),ne.seed=tt.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,tt.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const u=(z,y)=>[z,it(z)+y,Bt(z)-1],w=(z,y)=>[[30.82,y,-1.8],u(30.82,z),u(32,z),[32,y,-1.8]];t0(p(e.painted),w(0,.805),0,.32);const M=oi();M.name="porch-mat",t0(p(M),w(.015,.82),.015);for(const[z,y,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(V,L)=>[V,it(V),L],_=V=>Bt(V)-1;p(s).quadUV(E(z,D),E(z,_(z)),E(y,_(y)),E(y,D),[z,D-Bt(z)],[z,-1],[y,-1],[y,D-Bt(y)])}function x(z,y,D,E,_,V){const L=(F,U)=>[F,it(F)+_,U];t0(p(V),[L(z,E),L(z,Bt(z)-1-D),L(y,Bt(y)-1-D),L(y,E)],0,.25)}const m=34.18,k=(z,y)=>[z,it(z)+.19,y];x(32.08,m-.08,0,-2.27,.17,r),t0(p(n),[k(32.08,-2.27),k(32.08,Bt(32.08)-1.081),k(m-.08,Bt(m-.08)-1.081),k(m-.08,-2.27)],.02);for(const z of[32,m-.08])x(z,z+.08,0,-2.27,.24,r);const S=(z,y)=>[z,it(z)+.24,Bt(z)-1-y];t0(p(r),[S(32.08,.081),S(32.08,0),S(m-.08,0),S(m-.08,.081)],.07),x(m,bt,0,-1.96,.17,r),v(34.18,bt,-2.32,-1.91,2.27);const P=bt-32.94;p(r).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),i(s,29.5,bt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ms(p(e.painted),Array.from({length:31},(z,y)=>{const D=24.82+y*.047,E=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,E,.98],[D,E,1.32],[D,2.66,1.32]]}));for(const z of[24.9,26.02])l(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,y]of[[24.24,24.9],[26.13,28.42]])l(r,z,y,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),zi(e,p,l),t&&Nn(p,e,o);for(const[z,y]of f){const D=new Ue(y.build(),z);D.name=z===s?"W2-clay":z===r?"W2-lime":z===n?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===z)??(z.name||"leaves")),D.castShadow=D.receiveShadow=!0,a.add(D)}return a}function Di(e,o){const t=new Xt;t.name="W2-planting",t.position.set(Pt.ox,0,Pt.oz),t.rotation.y=Math.atan2(-Pt.az,Pt.ax);const a=new Map;Nn(n=>(a.has(n)||a.set(n,new Ne),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,f])=>{const p=new Ue(f.build(),n);return p.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),p.castShadow=p.receiveShadow=!0,t.add(p),p});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function $s(e,o,t,a,s,r=s*.86){const[n,f]=O(o,t,a);return{id:e,x:n,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:es,across:ts}=Rt.pebbleMat,On={id:"B0",lanes:r0,rectangles:Gt,mats:[$s("walkway",be,(es[0]+es[1])/2,(ts[0]+ts[1])/2,(es[1]-es[0])/2,(ts[1]-ts[0])/2),$s("inner",pt,4.85,0,.76),$s("miguel",xt,4.9,0,.8)]};function Bs(e){return{value:new _t(e.ox,e.oz,e.ax,e.az)}}function Ai(e){const o=kr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Bs(Yt),uSouth:Bs(Qt),uGateway:Bs(zt),uDeck:{value:new _t(We.x0,We.x1,We.z0,We.z1)}}}function H0(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function Yn(e){return H0(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const D0={cervantes:ka(0),west:Wt(2,0),eva:v0(0),east:v0(bt),south:y0(0,0),alberto:Wt(uo,0)},Q0=[{id:"B0",bounds:Go,joins:["cervantes","east","south","alberto"],surface:On},{id:"E1",bounds:H0([D0.alberto,Wt(zs,0)],6),joins:["alberto"]},{id:"W1",bounds:H0([D0.west,D0.cervantes,Wt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:H0([Z0(-2,-2),Z0(-2,10.5),Z0(53,-2),Z0(53,10.5),D0.west,D0.eva],3),joins:["west","eva"]},{id:"W2",bounds:H0([D0.eva,D0.east],4),joins:["eva","east"]},{id:"MP2",bounds:H0(go.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[y0(e,t),y0(e,s),y0(o,a),y0(o,r)]),4),joins:["south"]}],Ro=Yn(Q0.map(e=>e.bounds)),Ei={x0:-245,x1:-75,z0:-35,z1:135},Xn=Yn([Ei,tr,H0([[Ro.x0,Ro.z0],[Ro.x1,Ro.z1]],12)]),Ti=Q0.flatMap(e=>e.surface?[e.surface]:[]);function Ci(e,o,t){const a=[{id:"W1",build:()=>jr(o,t)},{id:"W2",build:()=>Di(o,t)}],s=new Set(Q0.map(n=>n.id));if(s.size!==Q0.length)throw Error("Duplicate section ID");for(const[n,[f,p]]of Object.entries(D0)){const l=Q0.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>f<i.x0||f>i.x1||p<i.z0||p>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:f})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const p=Q0.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function h(c,v,d){const u=Math.hypot(Math.max(0,p.x0-c,c-p.x1),Math.max(0,p.z0-v,v-p.z1));if(!l&&u<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&u>(d?26:32))i();else return!1;return!0}return{update:h,release:i}});return{update(n,f,p=!1){let l=!1;for(const i of r)i.update(n,f,p)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function Gi(){const e=Ra.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Ra.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function qi(e,o,t,a){const s=a??Ro,r=a??Xn,n=new Y((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const f=n.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(f),p.lookAt(n),p.updateMatrixWorld(!0);const l=p.matrixWorldInverse.copy(p.matrixWorld).invert(),i=a?[a]:Q0.map(D=>D.bounds);let h=1/0,c=-1/0,v=1/0,d=-1/0;const u=new Y;for(const D of i)for(const E of[D.x0-3,D.x1+3])for(const _ of[D.z0-3,D.z1+3])for(const V of[a?-4:-.5,8])u.set(E,V,_).applyMatrix4(l),h=Math.min(h,u.x),c=Math.max(c,u.x),v=Math.min(v,u.y),d=Math.max(d,u.y);let w=1/0,M=-1/0;for(const D of[r.x0,r.x1])for(const E of[r.z0,r.z1])for(const _ of[a?-4:-1,14])u.set(D,_,E).applyMatrix4(l),w=Math.min(w,-u.z),M=Math.max(M,-u.z);p.left=h,p.right=c,p.bottom=v,p.top=d,p.near=Math.max(.5,w-5),p.far=M+5,p.updateProjectionMatrix();const x=c-h,m=d-v,k=t/Math.max(x,m),S=Math.min(t,Math.max(256,Math.ceil(x*k/64)*64)),P=Math.min(t,Math.max(256,Math.ceil(m*k/64)*64));e.shadow.mapSize.set(S,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=p.far-p.near,y=Math.max(x,m)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=y*2.6,e.shadow.radius=1,qe.uPcss.value.set(z,y,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:y}}const on="villacana-pilot-settings-v2";class sn{constructor(o={}){ae(this,"value");ae(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(on)??"{}")}catch{}this.value={...Ua,...t,...o},this.value.quality in K0||(this.value.quality=Ua.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(on,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Ri(){const{scene:e}=await new r1().loadAsync(S1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(G0.x,G0.soil-.012,G0.z),e.rotation.y=G0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Ue))return;const t=o.material,a=t.name==="banana-leaf";o.material=Oe({key:t.name,params:{side:h0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function Ii(e,o){const t=Qe(2446),a=o(e.bark),s=o(Oe({key:"e1-garden",params:{side:h0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Da(t,.65,(c,v,d,u,w)=>ft(a,c,v,d,u,w),(c,v,d,u,w,M,x)=>{const m=new Y(-Math.sin(v),0,Math.cos(v)).multiplyScalar(u*.5),k=c.clone().add(new Y(Math.cos(v)*d,w-M,Math.sin(v)*d)),S=c.clone().lerp(k,.48);S.y+=M*.26,s.seed=x,s.quad(Ct(c),Ct(S.clone().add(m)),Ct(k),Ct(S.sub(m)))}),{pollardedTree:n,floweringShrub:f,lantern:p}=_a.furtherNorthLawn,l=Ee(n.s,n.o,Ye+1.78);ft(a,Ee(n.s,n.o,Ye),l,.21,.16,9);for(let c=0;c<7;c++){const v=Ee(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),Ye+2.25+t()*.44);ft(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Ee(f.s,f.o,Ye),f.s,f.height,f.radius,1.2);for(const c of[-1,1])r.climber(Ee(104.2+c*.83,-4.35,Ye),Ee(104.2+c*.76,-4.38,1.43),Ee(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);ft(i,Ee(p.s,p.o,Ye),Ee(p.s,p.o,p.height+Ye),.048,.033,10),ft(i,Ee(p.s,p.o,p.height+Ye),Ee(p.s,p.o,p.height+Ye+.08),.09,.2,8),ft(o(e.ceramicWhite),Ee(p.s,p.o,p.height+Ye+.08),Ee(p.s,p.o,p.height+Ye+.35),.15,.21,8),ft(i,Ee(p.s,p.o,p.height+Ye+.35),Ee(p.s,p.o,p.height+Ye+.55),.26,.017,8);const h=o(e.timberGreen);for(const c of _a.candelabraCacti.items){const v=Ee(c.s,c.o,.88);ft(a,Ee(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let d=0;d<22;d++){const u=d*2.4,w=(.12+.32*t())*c.spread,M=c.s+Math.cos(u)*w,x=c.o+Math.sin(u)*w*.68,m=Ee(M,x,1.5+t()*.61),k=Ee(M,x,c.height-.9*t());ft(h,v,m,.105,.086,6),ft(h,m,k,.091,.045,6);const S=Ee(M+.19*Math.cos(u),x+.19*Math.sin(u),m.y+.35);ft(h,m,S,.071,.056,6),ft(h,S,Ee(M+.19*Math.cos(u),x+.19*Math.sin(u),k.y-.26),.055,.027,6)}}return r}const _i=()=>Oe({key:"e1-clay",surface:zn+`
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
}`});function Wi(e,o){const t=new Xt;t.name="E1";const a=new Map;function s(d){return a.has(d)||a.set(d,new Ne),a.get(d)}function r(d,u,w){const[M,x]=Wt(d,u);return[M,w,x]}function n(d,u,w,M,x,m,k,S=k){t0(s(d),[r(u,M,k),r(u,x,k),r(w,x,S),r(w,M,S)],0,m)}const f=s(o),p=[[uo,0],[uo+.5,-.012],[90.8,-.012],[93.1,Ye-.014],[128,Ye-.014],[130,0]];for(let d=1;d<p.length;d++){const[u,w]=p[d-1],[M,x]=p[d];f.quad(r(u,-6,0),r(u,-5,w),r(M,-5,x),r(M,-6,0)),f.quad(r(u,-5,w),r(u,2,w),r(M,2,x),r(M,-5,x)),f.quad(r(u,2,w),r(u,3,0),r(M,3,0),r(M,2,x))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=_i();n(l,uo,Eo,-.95,.95,-.4,0),n(l,Eo,_o,To,.95,-.4,0,Ye);for(const[d,u]of[Eo,B0[1],B0[0]].entries()){const w=[B0[1],B0[0],_o][d],M=io((u+w)/2,-.4);n(e.stucco,u,w,-.95,To,-.4,M-.032);const x=d===2?w:w-.085;n(l,u,x,-.95,To,M-.032,M),x<w&&n(e.junctionStone,x,w,-.95,To,M-.032,M)}n(l,_o,96.6,-.95,.95,-.4,Ye),n(l,94.6,96.6,-2,-.95,-.4,Ye),n(l,96.6,128,-.95,.95,-.4,Ye),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ye);const i=qs.gardenWall;n(e.stucco,...ao(i.s),-4.76,-4.54,-.4,Ye+i.heightStart,Ye+i.heightEnd),n(e.stucco,...ao(i.s),-4.23,-4.07,-.4,Ye+.15,Ye+.38),n(e.stucco,uo,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+io(93,.6));for(const d of[83.5,90]){n(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let u=0;u<8;u++)n(e.timber,d-.45+u*.114,d-.344+u*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const u=i.door.s-.575+d*.048,w=M=>Math.sqrt(Math.max(0,M*M-(u+.024-i.door.s)**2));n(e.painted,u,u+.048,-4.55,-4.46,Ye,Ye+1.58+w(.58)),Math.abs(u+.024-i.door.s)<.46&&n(e.timberDark,u,u+.047,-4.47,-4.44,Ye,Ye+1.49+w(.46))}const h=Ii(e,s);for(const d of wn.planters){const[u,w]=d.s;if(u<71||w>zs)continue;const[M,x]=[...d.o].sort((S,P)=>S-P),m=S=>Math.max(io(S,M),io(S,x),io(S,.5))+d.height,k=[u,Eo,...B0.slice().reverse(),w].filter(S=>S>=u&&S<=w);for(let S=1;S<k.length;S++){const P=k[S-1],z=k[S];n(e.painted,P,z,M,x,-.4,m(P),m(z));const y=Math.min(.055,(x-M)*.2);n(e.soil,P+.025,z-.025,M+y,x-y,-.38,m(P)+.006,m(z)+.006);const D=d.height>.3||d.id==="cervantes-alberto-corner-bed";D&&d.coping!=="brick"&&n(e.foliageCore,P+.008,z-.008,M+.074,x-.074,Math.min(m(P),m(z)),m(P)+.89,m(z)+.89);const E=Math.ceil((z-P)/.5);for(let _=0;_<E;_++){const V=(_+.5)/E,L=P+(z-P)*V,F=Ee(L,(M+x)/2,m(P)*(1-V)+m(z)*V);h.shrub(F,L,d.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(x-M)*.4),D?0:1.25)}}d.coping==="brick"&&n(e.terracotta,u,w,M-.015,M+.135,m(u),m(u)+.038)}const c=qs.seatPillar;n(e.stucco,...ao(c.s),-1.8,-.95,-.4,Ye+c.seatHeight),n(e.stucco,...ao(c.s),-1.8,-1.37,Ye+c.seatHeight,Ye+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Ye+c.pillarHeight,Ye+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Ye+.54,Ye+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Ye+.57,Ye+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ye+1.15,Ye+1.36);const v=qs.brickSteps;for(let d=0;d<v.risers;d++){const u=-.95-d*.28,w=Ye+v.totalRise*(d+1)/v.risers;n(e.painted,...ao(v.s),u-.28,u,-.4,w-.036);for(let M=0;M<6;M++){const x=v.s[0]+M*.126;n(e.terracotta,x,x+.124,u-.28,u+.015,w-.036,w)}}n(e.terracotta,...ao(v.s),-2.18,-1.79,-.4,Ye+v.totalRise);for(const[d,u]of a){const w=new Ue(u.build(),d);w.receiveShadow=!0,w.castShadow=d!==o,w.name="E1-"+d.name,t.add(w)}return t}function ao(e){return[e[0],e[1]]}function Li({x0:e,x1:o,z0:t,z1:a}){const s=new O0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new St(r,n)));return s.holes.push(new k1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[f,p]=Wt(r,n);return new St(f,-p)}))),new z1(s).rotateX(-Math.PI/2)}function Fi(e){const o=new Xt;o.name="D2";const t=Oe({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(x){return a.has(x)||a.set(x,new Ne),a.get(x)}function r(x,m,k=C0(x)){const[S,P]=Z0(x,m);return[S,k,P]}const n=[[-70,2],[-2,2],[...T0(...Wt(2,-1.03))],[...T0(...Wt(2,1.03))],[2,6.49],[44,6.49],[...T0(...v0(0,-1))],[...T0(...v0(0,1))],[...T0(...v0(0,3.6))],[51,2],[105,2]];for(let x=1;x<n.length;x++){const[m,k]=n[x-1],[S,P]=n[x];s(t).quadUV(r(m,-2.4),r(S,-2.4),r(S,P),r(m,k),[m,-2.4],[S,-2.4],[S,P],[m,k]),s(e.stucco).quad(r(m,k),r(S,P),r(S,P,0),r(m,k,0))}function f(x,m,k,S,P,z,y){const[D,E]=Z0((m+k)/2,(S+P)/2);s(x).obox(D,E,ds.ax,ds.az,k-m,P-S,z,y)}for(let x=-70;x<105;x++){const m=C0(x);f(e.painted,x,x+1,-2.46,-2.19,0,m+.12),f(e.stucco,x,x+1,-2.65,-2.4,m+.1,m+.42),f(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),m+.4,m+1.96+.05*Math.sin(x))}const p=Qe(2269),l=new ya(new hs(1,1),e.foliageCore,352),i=new P1;for(let x=0;x<16;x++){const m=-64+x*11+p()*3,k=6+p()*5;f(e.bark,m-.17,m+.17,-5.78,-5.44,0,k);for(let S=0;S<22;S++){const P=S*2.4,[z,y]=Z0(m+Math.min(2.4,S*.23)*Math.sin(P),-5.6+Math.min(2.4,S*.23)*Math.cos(P));i.position.set(z,k-1.6+p()*3.6,y),i.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),i.rotation.set(.22*p(),P,.33*p()),i.updateMatrix(),l.setMatrixAt(x*22+S,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[x,m]of[[-160,-24],[50,180]])s(e.lawn).quad(r(x,-35,-.12),r(m,-35,-.12),r(m,48,-.12),r(x,48,-.12));for(const[x,m]of[[-70,-2],[51,105]])s(e.lawn).quad(r(x,2),r(m,2),r(m,6.5),r(x,6.5));for(const x of[-69,103])f(e.lawn,x-1,x+1,2,14,0,.78),f(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const m=C0(x);if(f(e.painted,x,x+1,6.46,6.58,0,m+.1),x>=3&&x<40){const k=S=>C0(S)-.23*No((35.5-S)/16,0,1);t0(s(e.lawn),[r(x,6.58,m+.04),r(x+1,6.58,C0(x+1)+.04),r(x+1,9.1,k(x+1)),r(x,9.1,k(x))],0,0)}}for(const[x,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=T0(x,m),S=6.78,P=C0(k);f(e.stucco,k-.14,k+.14,S-.14,S+.14,P-.04,P+.052);const z=(y,D,E,_)=>f(y,k-D,k+D,S-D,S+D,P+E,P+_);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const D of[-.14,.14])f(e.ironBlack,k+y-.013,k+y+.013,S+D-.013,S+D+.013,P+2.72,P+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const m=(D,E,_)=>{const[V,L]=Wt(D,E*x);return[V,_,L]},k=x<0?-2:2,S=m(2,1.08,.87),P=m(6.4,1.1,.94),z=r(k,6.49,.89),y=r(k,2,.87);if(x>0){const D=m(6.4,2.22,.938);t0(s(e.lawn),[S,z,D,P],0,0)}else t0(s(e.lawn),[y,S,P,z],0,0)}const[h,c]=k0,v=s($n());function d(x,m,k=Tn(x,m)){const[S,P]=v0(x,m);return[S,k,P]}const u=s(e.painted),w=s(Hn()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<M.length;x++){const m=M[x-1],k=M[x],S=ps(m),P=ps(k);if(v.quadUV(d(S,m),d(P,k),d(c,k),d(c,m),[S,m],[P,k],[c,k],[c,m]),k<=3.6){const z=(y,D)=>d(y,D,.88-.001*y);w.quad(z(yo,m),z(yo,k),z(P,k),x===1?z(P,k):z(S,m))}for(const[z,y]of[[S-.1,P-.1],[c,c]]){const D=(E,_)=>d(E,_,.93);u.quad(D(z,m),D(y,k),D(y+.1,k),D(z+.1,m)),u.quad(d(z,m,0),d(y,k,0),D(y,k),D(z,m)),u.quad(D(z+.1,m),D(y+.1,k),d(y+.1,k,0),d(z+.1,m,0)),x===1&&u.quad(d(z,m,0),D(z,m),D(z+.1,m),d(z+.1,m,0)),x===M.length-1&&u.quad(D(y,k),d(y,k,0),d(y+.1,k,0),D(y+.1,k))}}t0(s(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),t0(s(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),s(e.stucco).quad(d(h,5.3),d(h,5.3,0),d(c,5.3,0),d(c,5.3)),w.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),w.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,m]of a){const k=new Ue(m.build(),x);k.name="D2-"+x.name,k.receiveShadow=!0,k.castShadow=x!==t&&m!==v,o.add(k)}return o}function ji(e,o,t,a){const s=e.outline,r=s.length;function n(x,m){return s.map(([k,S],P)=>{const z=s[(P+r-1)%r],y=s[(P+1)%r],[D,E]=y0(k-x*Math.sign(y[1]-z[1]),S+x*Math.sign(y[0]-z[0]));return[D,m,E]})}const f=e.height,p=e.wall,l=f-.052,i=n(.012,0),h=n(.012,f-.04),c=n(0,f-.04),v=n(0,f),d=n(p,f),u=n(p,l);function w(x,m,k){for(let S=0;S<r;S++){const P=(S+1)%r;x.quad(m[S],k[S],k[P],m[P])}}w(o,i,h),w(t,h,c),w(t,c,v),w(t,v,d),w(o,d,u);function M(x,m,k){const S=m.map(P=>x.vertex(P,[0,k,0],P[0],P[2]));for(const[P,z,y]of bs.triangulateShape(m.map(([D,,E])=>new St(D,E)),[]))x.tri(S[P],S[k>0?y:z],S[k>0?z:y])}return M(a,u,1),M(o,i,-1),l}function Ni(e,o,t,a){const{width:s,bottom:r,height:n,projection:f,bars:p,mid:l,frame:i}=e;function h(u,w,M,x,m,k,S){const P=(z,y)=>{const[D,E]=O(i,l+z,-y);return[D,S,E]};t0(u,[P(w,m),P(w,x),P(M,x),P(M,m)],S-k)}const c=s/2,v=f,d=r+n;h(a,-c-.07,c+.07,0,v+.035,r-.055,r),h(o,-c,c,0,.038,r,d);for(const u of[-c,0,c])h(o,u-.025,u+.025,.038,.073,r,d);for(let u=r+.045;u<d-.05;u+=.088)for(const w of[-1,1]){const M=w*c/2;h(o,M-c/2+.028,M+c/2-.028,.038,.06,u,u+.078)}for(let u=0;u<p;u++){const w=-c+u*s/(p-1);h(t,w-.012,w+.012,v-.012,v+.012,r,d)}for(const u of[-1,1]){const w=u*c;h(t,w-.012,w+.012,v/2-.012,v/2+.012,r,d);for(const M of[r+.04,r+.48,d-.1])h(t,w-.016,w+.016,.065,v-.012,M,M+.03)}for(const u of[r+.04,r+.48,d-.1])h(t,-c-.025,c+.025,v+.012,v+.04,u,u+.03)}function Vi(e,o){const t=new Xt;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new Ne),a.get(i)}const r=new Ne,n=s("bark");function f(i,h,c,v,d,u,w){const M=new Y(Math.cos(h),0,Math.sin(h)),x=new Y(-M.z,0,M.x);r.seed=w;const m=(k,S)=>Ct(i.clone().addScaledVector(M,c*k).addScaledVector(x,v*S).add(new Y(0,d*k-u*k*k-.26*v*Math.abs(S),0)));for(const k of[-1,1])r.quad(m(0,0),m(.48,0),m(.48,k),m(0,k*.03)),r.quad(m(.48,0),m(1,0),m(1,k*.035),m(.48,k))}for(const i of O1){const h=ji(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,d=c.along[0];d<=c.along[1]+1e-6;d+=c.spacing,v++){const u=Qe(N0(i.id+"-"+v)),[w,M]=y0(d,c.across),x=new Y(w,h-.009,M);if(c.kind==="mixed"&&v%2)for(let m=0;m<30;m++)f(x,m*2.4,.09+.16*u(),.012+.015*u(),.34+.37*u(),.075+.22*u(),.35+.35*u());else{const m=Da(u,o,(S,P,z,y,D)=>ft(n,S,P,z,y,D),f),k=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);m.shrub(x,u()*6.28,c.scale*c.heightScale*(.93+.16*u()),k)}}}for(const i of An)Ni(i,s("timberDark"),s("ironBlack"),s("terracotta"));const p=Oe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=h0;function l(i,h,c){const v=new Ue(h.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,p);for(const[i,h]of a)l(i,h,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Ue&&i.geometry.dispose();p.dispose()},t}const ua=.026,Kn=46,R0=Kn*ua/2;function Ui(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new ys(t);s.colorSpace=Ma;const r=gs(s,new Te(.95,.94,.89),"W1-letters"),n=[],f=[],p=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[u,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...Ct(Ee(l+(.5-u)*.079,.968,2.063+(w-.5)*.167))),f.push((i+u)*116/1536,w);const d=i*4;p.push(d,d+2,d+1,d+2,d+3,d+1),l-=.085,i++}const h=new i0;h.setAttribute("position",new ut(n,3)),h.setAttribute("uv",new ut(f,2)),h.setAttribute("aSeed",new ut(new Array(n.length/3).fill(0),1)),h.setIndex(p),h.computeVertexNormals(),r.side=h0;const c=new Ue(h,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function $i(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(l,i,h,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,h,h+c*1.32);for(const u of[-1,1])for(const w of[-1,1]){const M=Ee(l+u*v*.78,i+w*v*.78,h),x=Ee(l+u*v,i+w*v,h+c*1.35);ft(s,M,x,.01),ft(s,x,Ee(l,i,h+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,h-.014,h+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,h+c*1.31,h+c*1.36);const d=(u,w,M)=>Ct(Ee(l+(u===0||u===3?-w:w),i+(u<2?-w:w),h+c*M));for(let u=0;u<4;u++){const w=(u+1)%4;s.quad(d(w,v*1.15,1.36),d(u,v*1.15,1.36),d(u,.018,1.86),d(w,.018,1.86))}ft(s,Ee(l,i,h+c*1.72),Ee(l,i,h+c*2.07),.035,.012)}function f(l,i,h,c,v){const d=l-h/2,u=l+h/2;o("painted",d-.055,u+.055,i-.19,i+.08,c-.19,c),o("terracotta",d-.05,u+.05,i-.205,i+.12,c,c+.032),o("painted",d-.07,u+.07,i-.18,i+.08,v,v+.085),o("painted",d-.105,u+.105,i-.21,i+.04,v+.085,v+.14);const w=Math.round(h/.109);for(let M=0;M<=w;M++){const x=d+M*h/w;o("ironGreen",x-.009,x+.009,i-.169,i-.15,c+.03,v)}for(const M of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,u+.012,i-.178,i-.153,M,M+.021);for(const x of[d,u])o("ironGreen",x-.011,x+.011,i-.16,i+.06,M,M+.021)}}a.forEach(({s:l,face:i,width:h,sill:c,head:v},d)=>{if(d)for(const w of[-1,1]){const M=l+w*h*.25;o("timberBench",M-h*.245,M+h*.245,i+.077,i+.122,c,v);for(const x of[-1,1]){const m=M+x*(h*.25-.032);o("timberDark",m-.029,m+.029,i+.047,i+.079,c,v)}for(let x=c+.09;x<v-.05;x+=.055)o("timberDark",M-h*.25+.061,M+h*.25-.061,i+.064,i+.08,x,x+.043)}if(!d){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const M of[-1,1]){const x=l+M*.37;o("timberDark",x-.036,x+.036,i+.035,i+.1,c,v)}for(let M=0;M<48;M++){const x=l-.48+M*.02;o("painted",x,x+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(M%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const M of[-1,1]){const x=l+M*(h/2+.055);o("painted",x-.055,x+.055,i-.047,i+.02,c-.14,v+.043)}const w=[[l-R0,v]];for(let M=0;M<Kn;M++){const x=M*ua-R0,m=l+((M+1)*ua-R0),k=2.59+.122*Math.cos(5.1*x);w.push([l+x,k],[m,k]),o("painted",l+x,m,.804,1.32,k-.006,k+.065),o("coping",l+x,m,.846,.99,k-.043,k-.005)}w.push([l+R0,v]),la(t("stucco"),X0,.985,1.26,w);return}o("stucco",l-h/2,l+h/2,i,i+.047,c,c+.49),o("stucco",l-h/2,l+h/2,i,i+.047,v-.23,v),o("terracotta",l-h/2,l+h/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-h/2-.035,l+h/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-h/2-.05,l+h/2+.05,i-.175,i-.14,0,.756),f(l,i,h,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),f(l,i,.96,4.18,5.54);const u=l+.99;o("ironBlack",u-.05,u+.05,i-.045,i+.02,2.42,2.86),ft(s,Ee(u,i,2.56),Ee(u,i-.45,2.56),.017);for(let w=0;w<22;w++){const M=x=>Ee(u,i-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));ft(s,M(w*.237),M((w+1)*.237),.008)}for(const w of[.093,.303]){const M=x=>Ee(u,i-w+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)ft(s,M(.3*x),M(.3*(x+1)),.006)}n(u,i-.44,2.565,.225)}),Ui(e,o);for(const[l,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,h-.032,h,3.52,3.6),o("stucco",l,i,h-.12,1.93,6.23,6.36),o("coping",l,i,h-.19,h-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const d=l+(v+.5)*(i-l)/c;ft(t("roof"),Ee(d,h-.2,6.39),Ee(d,1.95,6.54),.083,.071,10)}}ft(t("painted"),Ee(19.63,1.046,.59),Ee(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),ft(r,Ee(19.63,1.046,l),Ee(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,h=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,h),o("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),ft(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,3.58),.057,.034,10),ft(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function p(l,i,h,c,v,d){const u=(x,m)=>Ct(Ee(x,m,ho(x)+d)),w=[u(i,c),u(i,v),u(h,v),u(h,c)];t(l).quad(w[0],w[1],w[2],w[3]);const M=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const m=w[x],k=w[(x+1)%4];t(l).quad([m[0],m[1]-M,m[2]],[k[0],k[1]-M,k[2]],k,m)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)p("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,h,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,d=i+c/2,u=l-h/2,w=l+h/2;if(p("ironBlack",u,w,v,d,.003),p(l<15?"coping":"ironGreen",u+.012,w-.012,v+.012,d-.012,.005),l>15){for(let M=v+.025;M<d-.018;M+=.016)p("ironBlack",u+.018,w-.018,M,M+.005,.0065);if(l<29)for(let M=u+.025;M<w-.018;M+=.022)p("ironBlack",M,M+.004,v+.018,d-.018,.0075);for(const M of[-.019,.019])p("ironBlack",l-.01,l+.01,i+M-.015,i+M+.015,.009)}else p("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const an=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Bi(e,o){const t=new Xt;t.name="W1";const a=new Map;function s(d){return a.has(d)||a.set(d,new Ne),a.get(d)}const r=(d,u,w)=>{const[M,x]=d===ks?ka(u):Wt(d,u);return[M,w,x]},n=(d,u,w,M,x,m,k)=>{if(d==="coping"){t0(s(d),[r(u,M,k),r(u,x,k),r(w,x,k),r(w,M,k)],k-m);return}const[S,P]=Wt((u+w)/2,(M+x)/2);m>0&&s(d).quad(r(u,M,m),r(w,M,m),r(w,x,m),r(u,x,m)),s(d).obox(S,P,X0.ax,X0.az,w-u,x-M,m,k)};function f(d,u,w,M=!0){const x=new Ue(u.build(),w);x.name=d,x.receiveShadow=!0,x.castShadow=M,t.add(x)}const p=new Ne;for(let d=1;d<mo.length;d++){const[u,w]=mo[d-1],[M,x]=mo[d],m=d===4?1.12:1.03;p.quad(r(u,-m,w),r(u,m,w),r(M,m,x),r(M,-m,x));for(const k of[-1,1]){if(k<0&&u===10.1)continue;const S=m*k,P=[r(u,S,0),r(M,S,0),r(M,S,x),r(u,S,w)];k<0&&P.reverse(),s("stucco").quad(P[0],P[1],P[2],P[3])}}const l=s("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(d,u,w,M){l.quad(r(d,u,0),r(d,w,0),r(d,w,M),r(d,u,M))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",p,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const u=d<0?-1.08:.99,w=u+.09,M=s("painted"),x=ho(2)+.023,m=ho(6.4)+.023;M.quad(r(2,u,x),r(2,w,x),r(6.4,w,m),r(6.4,u,m));for(const[k,S,P]of[[2,6.4,w],[6.4,2,u]])M.quad(r(k,P,0),r(S,P,0),r(S,P,ho(S)+.023),r(k,P,ho(k)+.023));M.quad(r(2,u,0),r(2,w,0),r(2,w,x),r(2,u,x)),M.quad(r(6.4,w,0),r(6.4,u,0),r(6.4,u,m),r(6.4,w,m))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,u,w,M)=>({left:Wt(d,u),right:Wt(d,w),base:0,top:M});Ja(s("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),Ja(s("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(d,u,w,M){const{s:x,face:m,width:k,sill:S,head:P}=an[d],z=x-k/2,y=x+k/2,D=d===0?1.26:1.91;d===0?la(s("stucco"),X0,m,D,[[u,0],[w,0],[w,M],[x+R0,M],[x+R0,P],[y,P],[y,S],[z,S],[z,P],[x-R0,P],[x-R0,M],[u,M]]):la(s("stucco"),X0,m,D,[[u,0],[w,0],[w,M],[u,M]],[[[z,S],[y,S],[y,P],[z,P]]]),n("timberDark",z,y,m+.12,m+.18,S,P),d&&n("painted",u,w,m-.05,m,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ue(new Ht(.48,1.05,G0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(G0.x,G0.soil/2,G0.z),v.receiveShadow=!0,t.add(v),$i(t,n,s,an),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var u;d instanceof Ue&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((u=d.material.map)==null||u.dispose(),d.material.dispose()))})};for(const[d,u]of a)f("W1-"+d,u,e[d]);return t}const U0=.051;function Hi(e){const o=new Xt;o.name="Eva-steps",o.position.set(Yt.ox,0,Yt.oz),o.rotation.y=Math.atan2(-Yt.az,Yt.ax);const t=new Ne,a=new Ne,[s,r]=Je.across;Je.risers.forEach((p,l)=>{const i=Je.risers[l+1]??Je.end,h=.5*(l+1)/Je.risers.length,c=h-U0;t.box(p,0,s,i,c,r),a.box(p,c,s,p+U0,h,r),a.quad([p+U0,c,s],[p+U0,h,s],[i,h,s],[i,c,s]),a.quad([i,c,r],[i,h,r],[p+U0,h,r],[p+U0,c,r]),a.quad([i,c,s],[i,h,s],[i,h,r],[i,c,r])});function n(p,l,i){const h=(u,w)=>t.vertex([u,w,p],[0,0,i],u,w),c=h(0,0),v=h(l,0),d=h(l,.5*l/Je.end);t.tri(c,i>0?v:d,i>0?d:v)}n(-.64,Je.end,-1),n(s,Je.risers[0],1);for(const[p,l]of[[-1.05,-.64],[r,1.05]])t.quad([Je.end,0,p],[Je.end,0,l],[Je.end,.5,l],[Je.end,.5,p]);const f=Oe({key:"eva-stone",surface:`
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
}`});for(const p of[new Ue(t.build(),e.painted),new Ue(a.build(),f)])p.name=p.material===f?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const ws=Zs.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Oi="elena-south-lawn-west-wall",$0=(e,o)=>mt(e,[o[0]-e[0],o[1]-e[1]]),ls=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function A0(e){return(o,t,a,s,r,n,f)=>{const[p,l]=O(e,(t+a)/2,(s+r)/2);o.obox(p,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,f)}}function Hs(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];A0($0(r,n))(e,-.012,ls(r,n)+.012,-t/2,t/2,0,a)}}function Os(e,o,t,a,s=!1,r=!1){const n=t/2,f=Math.min(.02,n*.68),p=o.map(([c,v])=>new St(c,v)),l=[],i=(c,v,d=0)=>{const u=[],w=(M,x,m,k)=>u.push(e.vertex([c.x-v.y*M,x>0?x+d:0,c.y+v.x*M],[-v.y*m,k,v.x*m],M,x));w(-n,0,-1,0);for(const M of[-1,1])for(let x=0;x<=5;x++){const m=(M<0?x:5-x)*Math.PI/10;w(M*(n-f+f*Math.cos(m)),a-f+f*Math.sin(m),M*Math.cos(m),Math.sin(m))}w(n,0,1,0),l.push(u)},h=p.length;p.forEach((c,v)=>{const d=c.clone().sub(p[(v+h-1)%h]).normalize(),u=p[(v+1)%h].clone().sub(c).normalize();if(!s&&(v===0||v===h-1)){if(i(c,v===0?u:d,r&&v===0?Be:0),r&&v===0){const k=Ke(Mt,c.x,c.y)[0],S=u.x*Mt.ax+u.y*Mt.az;i(c.clone().addScaledVector(u,(It-k)/S),u,Be)}return}const w=Math.atan2(d.cross(u),d.dot(u));if(Math.abs(w)<.001){i(c,u);return}const M=n+.006,x=c.clone().addScaledVector(d,-M*Math.tan(Math.abs(w)/2)),m=x.clone().addScaledVector(new St(-d.y,d.x),Math.sign(w)*M);for(let k=0;k<=10;k++){const S=w*k/10,P=x.clone().rotateAround(m,S),z=r&&v===1?Be*Ke(Mt,P.x,P.y)[0]/It:0;i(P,new St(Math.cos(d.angle()+S),Math.sin(d.angle()+S)),z)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],d=l[c];for(let u=1;u<v.length;u++)e.tri(v[u-1],v[u],d[u]),e.tri(v[u-1],d[u],d[u-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(w=>e.pos.slice(w*3,w*3+3)),d=new Y().subVectors(new Y(...v[1]),new Y(...v[0])).cross(new Y().subVectors(new Y(...v[v.length-1]),new Y(...v[0]))).normalize(),u=v.map(w=>e.vertex(w,[d.x,d.y,d.z],0,w[1]));for(let w=2;w<u.length;w++)e.tri(u[0],u[w-1],u[w])}}function Yi(e,o,t,a,s){const r=new Ne;for(const re of ws)r.horizontal(re,.098);const n=new Ue(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const f=new Ne;for(const re of Zs.borders){const _e=re.id==="cervantes-elena-lawn-1-curb",Fe=_e?[ws[0][3],...re.points]:re.points;Os(f,Fe,.106,.145,!1,_e)}const p=Zs.regions.find(re=>re.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const re of Lo.planters)Os(f,re.ring,re.wall,re.height,!0);Os(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([re,_e])=>O(Mt,re,_e)),.14,.235,!1,!0);const i=new Ue(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const h=(re,_e,Fe,He,je)=>{const kt=A0(re),wt=_e-Fe/2,At=_e+Fe/2,Re=Math.sign(je);for(let T=0;T<10;T++){const H=wt+Fe*T/10;kt(e.timberDark,H,H+Fe/10-.004,je,je+Re*.033,.07,He)}for(const T of[wt-.09,At])kt(e.painted,T,T+.09,je,je+Re*.085,0,He+.12);kt(e.painted,wt-.1,At+.1,je,je+Re*.12,He,He+.12),kt(e.terra,wt-.04,At+.04,je,je+Re*.2,0,.1),kt(e.ironB,At-.17,At-.08,je+Re*.03,je+Re*.094,1,1.046)};for(const re of Qs.walls.filter(_e=>_e.id.startsWith("elena-south-")))for(let _e=1;_e<re.points.length;_e++){const Fe=re.points[_e-1],He=re.points[_e],je=$0(Fe,He),kt=ls(Fe,He),wt=re.thickness/2,At=A0(je);At(e.painted,0,kt,-wt,wt,0,re.height),At(e.painted,-.025,kt+.025,-wt-.03,wt+.03,re.height,re.height+.065);for(const Re of re.doors){const[T]=Ke(je,Re.at[0],Re.at[1]);T>0&&T<kt&&h(je,T,Re.width,Re.height,-wt)}for(const Re of P0.climbers.filter(T=>T.wall===re.id&&T.segment===_e-1)){const T=Re.side==="west"?1:-1;s.push({p:O(je,Re.from,T*wt),q:O(je,Re.to,T*wt),n:[T*je.cx,T*je.cz],top:Re.height+.24,base:Re.height*.46})}if(re.id===Oi&&_e===1){const Re=P0.sign;Re.plaques.forEach((T,H)=>{const[X,Q]=O(je,Re.from+Re.plaqueWidth/2+H*(Re.plaqueWidth+Re.gap),-wt);a.push({x:X,z:Q,y:Re.y,nx:-je.cx,nz:-je.cz,text:T,w:Re.plaqueWidth})})}}for(const re of P0.facade){const _e=A0($0(re.face[0],re.face[1]));for(const Fe of re.boxes)_e(e.painted,Fe.along[0],Fe.along[1],-Fe.out[1],-Fe.out[0],Fe.y[0],Fe.y[1])}const[c,v]=O(Qt,P0.lamp.s,P0.lamp.o);for(const[re,_e,Fe]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,Qt.ax,Qt.az,re,re,_e,Fe);e.lantern.obox(c,v,Qt.ax,Qt.az,.17,.17,2.16,2.45);for(const re of[-.09,.09])for(const _e of[-.09,.09]){const[Fe,He]=O(Qt,P0.lamp.s+re,P0.lamp.o+_e);e.ironB.obox(Fe,He,Qt.ax,Qt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:u,steps:w}=c0,[M,x]=d.points,m=$0(M,x);Hs(e.painted,d.points,d.thickness,d.height),Hs(e.painted,d.points,d.thickness+.05,.14),h(m,d.door.along,d.door.width,d.door.height,d.thickness/2);const[k,S]=u.points,P=$0(k,S),z=ls(k,S),y=A0(P),D=u.depth/2,E=u.width/2;for(const re of[0,z])y(e.ironG,re-E/2,re+E/2,-.05,.05,0,u.height),y(e.ironG,re-E,re+E,-.08,.08,0,.18),y(e.painted,re-E,re+E,-D,D,u.height-.1,u.height+.04);const _=new O0;_.moveTo(-.1,0),_.quadraticCurveTo(z/2,.36,z+.1,0),_.lineTo(z+.1,.13),_.quadraticCurveTo(z/2,.49,-.1,.13),_.closePath();const V=new fo(_,{depth:.094,bevelEnabled:!1,curveSegments:24});V.rotateY(-Math.atan2(P.az,P.ax));for(const re of[-D,0,D-.094]){const _e=new Ue(V,o.painted),[Fe,He]=O(P,0,re);_e.position.set(Fe,u.height,He),_e.castShadow=_e.receiveShadow=!0,t.add(_e)}for(let re=0;re<=12;re++){const _e=re/12,Fe=u.height+.105+.18*(1-(2*_e-1)**2);y(e.timberDark,_e*z-.022,_e*z+.022,-D-.06,D+.06,Fe,Fe+.05)}const L=lo.planter,F=da;Hs(e.painted,[...F,F[0]],L.wall,L.height),e.coir.horizontal(F,L.height-.025);const U=A0(Uo);U(e.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((re,_e)=>{const Fe=w.risers[_e+1]??w.end,He=x0*(_e+1)/w.count;U(e.painted,re,Fe,-.41,.41,0,He),U(e.terra,re+.065,Fe,-.39,.39,He,He+.004)});const Z=A0(Yt),ne=w0.gatewayAlong,R=w0.opening/2,N=.51+w0.height;for(const re of[-1,1]){Z(e.painted,ne-.15,ne+.15,re*R,re*(R+w0.pierWidth),0,N);for(let _e=0;_e<=9;_e++){const Fe=ne-.95+_e*.09;Z(e.ironG,Fe-.01,Fe+.01,re*.816,re*.842,.54,N-.08)}for(const _e of[.54,.73,1.52,N-.3,N-.1])Z(e.ironG,ne-.97,ne-.12,re*.807,re*.85,_e,_e+.03)}Z(e.painted,ne-.15,ne+.15,-R-w0.pierWidth,R+w0.pierWidth,N,N+w0.headHeight),Z(e.painted,ne-.2,ne+.2,-R-.33,R+.33,N+w0.headHeight,N+w0.headHeight+.07);const ee=lo.gateway,[ve,Pe]=ee.points,ze=$0(ve,Pe),Le=A0(ze),Xe=$0(lo.lane.from,lo.lane.to),ct=-Ke(Xe,...ve)[1]/(ze.ax*Xe.cx+ze.az*Xe.cz),[dt,$e]=ee.opening.map(re=>ct+re),et=ee.pier;Le(e.painted,0,dt,-.125,.125,0,ee.height),Le(e.painted,$e,ls(ve,Pe),-.125,.125,0,ee.height);for(const re of[dt-et.width,$e])Le(e.painted,re,re+et.width,-.37/2,et.depth/2,0,et.height);Le(e.painted,dt,$e,-.125,.125,ee.height,et.height),Le(e.painted,dt-.46,$e+.46,-.23,.23,et.height,et.height+.1);for(let re=0;re<14;re++)Le(e.ironB,$e-.042,$e,.11+re*.106,.126+re*.106,.05,1.95);for(const re of[.05,.88,1.92])Le(e.ironB,$e-.046,$e,.11,1.51,re,re+.04)}const da=[...lo.planter.ring,...c0.cap.ring.slice(1,-1).reverse()];function Xi(e){const o=Ae+.3,t=Ae+jo+.12,a=eo/2+.04;for(const{side:s,bays:r}of Mo){const n=(f,p,l,i,h,c,v)=>{const[d,u]=O(be,(p+l)/2,s*(i+h)/2);f.obox(d,u,be.ax,be.az,l-p,h-i,c,v),c>0&&f.horizontal(yt(be,p,l,s*i,s*h),c,!1)};for(const f of r)n(e.stucco,f-a-.005,f+a+.005,o-.005,t+.005,M0-.005,5.8),n(e.stucco,f-a-.005,f+a+.005,t-.06,t+.005,0,M0);n(e.stucco,.003,1.02,o-.005,Ae+1.005,M0-.005,5.76),n(e.painted,-.32,.035,Ae-.115,o+.018,0,.74),n(e.painted,-.33,.048,Ae-.126,o+.028,.74,.776)}}function Ki(e){const{from:o,to:t}=n0.lane,a=mt(o,[t[0]-o[0],t[1]-o[1]]),s=(S,P,z,y,D,E,_)=>{const[V,L]=O(a,(P+z)/2,(y+D)/2);S.obox(V,L,a.ax,a.az,z-P,D-y,E,_)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(e.painted,19.43,19.71,-2.19,-.915,1.89,1.96);const{sill:r,height:n,width:f}=n0.gardenWindow,p=-1.5-f/2,l=-1.5+f/2,i=r+n;s(e.timberDark,19.675,19.715,p,l,r,i);for(let S=0;S<24;S++){const P=r+S*n/24;s(e.timberDark,19.713,19.73,p+.025,l-.025,P,P+n/24-.007)}s(e.painted,19.66,19.84,p-.045,l+.045,r-.075,r-.021),s(e.terra,19.66,19.855,p-.053,l+.053,r-.021,r+.005);for(let S=0;S<=6;S++){const P=p+.02+S*(f-.04)/6;s(e.ironG,19.782,19.802,P-.009,P+.009,r,i)}for(const S of[r+.05,i-.055]){s(e.ironG,19.798,19.822,p,l,S,S+.023);for(const P of[p+.02,l-.02])s(e.ironG,19.672,19.8,P-.012,P+.012,S,S+.023)}const h=O(a,18.55,1.16),c=O(a,19.55,.819),v=c[0]-h[0],d=c[1]-h[1],u=Math.hypot(v,d);e.painted.obox((h[0]+c[0])/2,(h[1]+c[1])/2,v/u,d/u,u,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const w=(S,P,z,y,D)=>s(S,19.78-P,19.78+P,.954-y,.954+y,z,D);w(e.ironB,.081,2.04,.081,2.066),w(e.ironB,.129,2.292,.129,2.316),w(e.ironB,.032,2.36,.032,2.431);const M=(S,P,z,y,D,E)=>{const _=(V,L,F,U=0)=>{const Z=V%4<2?1:-1,ne=(V+1)%4<2?1:-1,[R,N]=O(a,19.78+Z*L-ne*U,.954+ne*L+Z*U);return[R,F,N]};for(let V=0;V<4;V++)if(S.quad(_(V,z,P),_(V+1,z,P),_(V+1,D,y),_(V,D,y)),E)for(const L of[V,V+1]){const F=L===V?E:-E,U=_(L,z+.002,P),Z=_(L,z+.002,P,F),ne=_(L,D+.002,y,F),R=_(L,D+.002,y);F>0?e.ironB.quad(U,Z,ne,R):e.ironB.quad(Z,U,R,ne)}};M(e.ceramic,2.065,.072,2.294,.112,.012),M(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+c[0])/2+.15*a.cx,(h[1]+c[1])/2+.15*a.cz,v/u,d/u,u,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(e.painted,10.625,10.885,2.37,2.58,2.01,2.075);const x=29.04,m=(S,P,z,y,D,E,_)=>s(S,x+P,x+z,y,D,E,_);m(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),m(e.painted,-.565,.565,1.925,2.04,.34,1.82),m(e.painted,-.63,.63,1.57,2.02,.055,.37),m(e.terra,-.657,.657,1.546,2.02,.37,.405),m(e.terra,-.475,.475,1.805,1.95,1.365,1.404),m(e.timberDark,-.44,.44,1.896,1.95,1.4,2.425);for(const S of[-.22,.22]){for(const P of[S-.194,S+.194])m(e.timberDark,P-.022,P+.022,1.853,1.904,1.403,2.43);for(const P of[1.403,1.889,2.377])m(e.timberDark,S-.175,S+.175,1.852,1.905,P,P+.052);for(let P=0;P<22;P++){const z=1.456+.039*P+(P>=11?.052:0),y=(D,E,_)=>{const[V,L]=O(a,x+S+D*.174,1.852+E*.048);return[V,z+.024*E+.01*_,L]};e.timberDark.quad(y(1,0,0),y(-1,0,0),y(-1,0,1),y(1,0,1)),e.timberDark.quad(y(-1,0,1),y(-1,1,1),y(1,1,1),y(1,0,1)),e.timberDark.quad(y(-1,0,0),y(1,0,0),y(1,1,0),y(-1,1,0))}}m(e.painted,-.6,.6,1.79,2.41,2.485,2.585);for(const S of[.46,1.14,1.98,2.39]){m(e.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const P of[-.548,.548])m(e.ironG,P-.01,P+.01,1.615,1.932,S,S+.018)}const k=(S,P,z)=>{const[y,D]=O(a,x+S,P);return[y,z,D]};for(let S=0;S<11;S++){const P=(S-5)*.109,z=S%2===1,y=(E,_)=>{const V=z?20:1,L=(F,U)=>{const Z=Math.PI*(4*F/V+U/2+.25);return k(P+.013*Math.cos(Z),1.608+.013*Math.sin(Z),E+(_-E)*F/V)};for(let F=0;F<V;F++)for(let U=0;U<4;U++)e.ironG.quad(L(F,U),L(F+1,U),L(F+1,U+1),L(F,U+1))};if(!z){y(.4,2.409);continue}y(.4,1.526),y(1.654,2.409);const D=(E,_,V)=>{const L=Math.PI*E/8;return k(P+(.045+_)*Math.cos(L),V,1.59+(.069+_)*Math.sin(L))};for(let E=0;E<16;E++){for(const _ of[1.598,1.618]){const V=_===1.618?E:E+1,L=2*E+1-V;e.ironG.quad(D(V,.008,_),D(L,.008,_),D(L,-.008,_),D(V,-.008,_))}for(const _ of[-.008,.008]){const V=_<0?E:E+1,L=2*E+1-V;e.ironG.quad(D(V,_,1.618),D(L,_,1.618),D(L,_,1.598),D(V,_,1.598))}}}s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Zi(e,o){const{from:t,to:a}=n0.lane,s=mt(t,[a[0]-t[0],a[1]-t[1]]),r=(k,S,P)=>{const[z,y]=O(s,k,S);return new Y(z,P,y)},n=Qe(2461),f=new Ne,p=[],l=[],i=new Y(0,1,0),h=(k,S,P,z)=>{const y=S.clone().sub(k).normalize(),D=new Y(-s.cx,0,-s.cz).cross(y).normalize(),E=y.clone().cross(D),_=(F,U,Z)=>{const ne=Z*Math.PI/3;return F.clone().addScaledVector(D,U*Math.cos(ne)).addScaledVector(E,U*Math.sin(ne)).toArray()},V=k.clone().addScaledVector(y,-P*.55),L=S.clone().addScaledVector(y,z*.55);for(let F=0;F<6;F++)f.quad(_(V,P,F),_(V,P,F+1),_(L,z,F+1),_(L,z,F))},c=(k,S)=>{h(k,S,.007,.002);for(let P=0;P<9;P++){const z=k.clone().lerp(S,.2+.1*P),y=P*2.4+n()*.5,D=new Y(Math.cos(y),n()-.53,Math.sin(y)).normalize(),E=new bo().setFromUnitVectors(i,D);E.multiply(new bo().setFromAxisAngle(i,n()*Math.PI));const _=.061+.047*n();p.push(new o0().compose(z,E,new Y(_,_,_))),l.push(new Te(.066,.147,.031).multiplyScalar(.58+n()*.83))}},v=[r(28.28,1.83,0),r(28.29,1.89,.6),r(28.36,1.9,1.03),r(28.24,1.88,1.3),r(28.32,1.89,1.61),r(28.15,1.88,1.91),r(28.08,1.9,2.24)],u=new Ms(v).getPoints(6*(v.length-1)),w=k=>(.042-.005*k/6)*(1+.075*Math.sin(k*1.7));for(let k=1;k<u.length;k++)if(h(u[k-1],u[k],w(k-1),w(k)),k%6===0&&k<u.length-1){const S=u[k].clone().addScaledVector(new Y(s.cx,-.55,s.cz),-1.4*w(k));h(u[k],S,w(k)*.55,w(k)*.33)}for(const[k,S,P]of[[2,27.95,1.15],[3,28.5,1.55],[4,27.88,1.76],[5,28.43,2.22],[6,27.73,2.46]]){const z=r(S,1.81,P);h(v[k],z,.021,.008);for(let y=0;y<7;y++){const D=v[k].clone().lerp(z,.13+.14*y),E=new Y((n()-.5)*.32,n()*.26-.07,(n()-.5)*.32);c(D,D.clone().add(E).addScaledVector(new Y(s.cx,0,s.cz),-.1))}}for(let k=0;k<13;k++){const S=18.65+.1*k,P=Math.max(1.04,1.32-.341*(S-18.55)),z=r(S,P,.15),y=r(S,P,.35+n()*.09);h(z,y,.016,.011);for(let D=0;D<11;D++){const E=D*2.4+n()*.3,_=r(S+.105*Math.cos(E),P+.15*Math.sin(E),.43+n()*.21);c(z.clone().lerp(y,.35+.065*D),_)}}const M=new i0;M.setAttribute("position",new ut([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),M.setAttribute("uv",new ut([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),M.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),M.computeVertexNormals();const x=new ya(M,o.leaves,p.length);p.forEach((k,S)=>{x.setMatrixAt(S,k),x.setColorAt(S,l[S])});const m=new Ue(f.build(),o.bark);m.name="elena-grille-cane",x.name="elena-grille-leaves";for(const k of[m,x])k.castShadow=k.receiveShadow=!0,e.add(k)}class Kt{constructor(o,t,a=!0){ae(this,"mats",[]);ae(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new ya(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function os(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[f,p]of o)t.push(f,p,-Math.abs(f)*.35),a.push(f/e+.5,p),s.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const n=new i0;return n.setAttribute("position",new ut(t,3)),n.setAttribute("normal",new ut(s,3)),n.setAttribute("uv",new ut(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Ys(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[f,p]of t)a.push(f,p,-Math.abs(f)*o-p*p*.12),s.push(f/e+.5,p);const r=[];for(let f=1;f<t.length-1;f++)r.push(0,f,f+1);const n=new i0;return n.setAttribute("position",new ut(a,3)),n.setAttribute("uv",new ut(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function Xs(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,f=o.length/3,p=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,h=1-Math.abs(i)*.3,c=n+i*.55;p.push([Math.cos(c)*h,Math.sin(c)*h,.25+Math.abs(i)*.1])}for(const l of p)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<p.length-1;l++)a.push(f,f+l,f+l+1)}const s=new i0;return s.setAttribute("position",new ut(o,3)),s.setAttribute("uv",new ut(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function Qi(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let p=0;p<e;p++){const l=(p/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),h=Math.cos(l),c=.028,v=t.length/3,d=w=>-w*w*.18*(.6+Math.abs(l)),u=4;for(let w=0;w<=u;w++){const M=w/u,x=M*o,m=c*(1-M*.6),k=i*x,S=.55+h*x,P=d(M)+Math.abs(i)*.05*M;t.push(k-h*m,S+i*m,P,k+h*m,S-i*m,P-.01),a.push(0,M,1,M)}for(let w=0;w<u;w++){const M=v+w*2;s.push(M,M+1,M+3,M,M+3,M+2)}}const f=new i0;return f.setAttribute("position",new ut(t,3)),f.setAttribute("uv",new ut(a,2)),f.setIndex(s),f.computeVertexNormals(),f}function Ji(e=2.6,o=34){const t=[],a=[],s=[],r=l=>new Y(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let h=0;h<=14;h++){const c=h/14,v=r(c),d=.035*(1-c*.8);t.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let h=0;h<14;h++){const c=i+h*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const f=new Y(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,h=r(i),c=n(i);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),u=new Y(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),w=t.length/3,M=3;for(let x=0;x<=M;x++){const m=x/M,k=h.clone().addScaledVector(u,d*m).addScaledVector(f,-.22*d*m*m),S=.042*(1-m*.75);t.push(k.x-c.x*S,k.y-c.y*S,k.z-c.z*S,k.x+c.x*S,k.y+c.y*S+.004,k.z+c.z*S),a.push(0,m,1,m)}for(let x=0;x<M;x++){const m=w+x*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const p=new i0;return p.setAttribute("position",new ut(t,3)),p.setAttribute("uv",new ut(a,2)),p.setIndex(s),p.computeVertexNormals(),p}const nn=new o0,rn=new bo,cn=new D1,ln=new Y,fn=new Y;function at(e,o,t,a,s,r,n,f,p){cn.set(s,r,n,"YXZ"),rn.setFromEuler(cn),ln.set(o,t,a),fn.set(f,f,f),nn.compose(ln,rn,fn),e.add(nn,p)}function Et(e,o=0){return o===1?new Te(G(e,.04,.075),G(e,.12,.2),G(e,.03,.055)):o===2?new Te(G(e,.09,.15),G(e,.18,.27),G(e,.045,.08)):new Te(G(e,.05,.11),G(e,.15,.27),G(e,.03,.065))}function L0(e){return new Te(G(e,.55,.78),G(e,.015,.05),G(e,.2,.36))}function ec(e,o,t,a,s=[]){const r=new Xt;r.name="foliage";const n=Qe(20261212),f=new Kt(os(),e.leaves),p=new Kt(os(.55),e.leaves),l=new Kt(os(.7),e.leaves),i=new Kt(Xs(3),e.bracts),h=new Kt(Xs(5),e.bracts,!1),c=new Kt(Qi(),e.fronds),v=new Kt(Ji(),e.fronds),d=new Kt(Ys(.16),e.fronds),u=new Kt(Ys(.05,.2),e.leaves,!1),w=[],M=[],x=new Kt(Xs(3),e.bracts,!1),m=new Kt(os(.5),e.bark,!1),k=new Kt(Ys(.035,.15),e.leaves,!0),S=Qe(4242),P=new Ne,z=[],y=[],D=[],E=[],_=[],V=[],L=Math.max(.3,t),F=(g,b,A,C,I,W,j,$,K=z)=>{const B=Math.hypot(C-g,I-b,W-A),se=new Ht($,j,B,7,1,!0);se.translate(0,B/2,0);const ke=new Y(C-g,I-b,W-A).normalize();se.applyQuaternion(new bo().setFromUnitVectors(new Y(0,1,0),ke)),se.translate(g,b,A),K.push(se)},U=(g,b,A,C,I)=>{const W=new hs(C,C>.3?2:1),j=W.getAttribute("position");for(let $=0;$<j.count;$++){const K=new Y().fromBufferAttribute(j,$),B=1+.055*Math.sin(18*K.x+13*K.y+22*K.z+g);j.setXYZ($,K.x*B,K.y*B*I,K.z*B)}W.translate(g,b,A),w.push(W)},Z=(g,b,A,C,I,W,j=f,$=.09,K,B=n)=>{U(g,b,A,C*.94,.85);const se=Math.round(I*L);for(let ke=0;ke<se;ke++){const J=B()*2-1,ue=B()*Math.PI*2,we=C*(.79+.14*Math.cbrt(B())),Me=Math.sqrt(1-J*J)*Math.cos(ue),Ie=Math.sqrt(1-J*J)*Math.sin(ue),Ce=g+Me*we,Ve=b+J*we*.85,Ze=A+Ie*we;if(!(Ve<.02))if(K&&B()<K.frac)at(K.sc,Ce,Ve,Ze,B()*6,B()*6,B()*6,K.size*G(B,.7,1.3),K.col());else{const st=Math.atan2(Me,Ie);at(j,Ce,Ve,Ze,Math.acos(Math.max(-1,Math.min(1,J)))+G(B,-.5,.5),st+G(B,-.6,.6),G(B,-.6,.6),$*G(B,.75,1.25),Et(B,W))}}};for(const g of s){const b=g.hall?us([f.mats,f.cols,w]):void 0;Z(g.x,g.y,g.z,g.r,Math.round(g.n*1.6),1,f,.092,g.flower==="red"?{col:()=>new Te(.72,G(n,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0),b==null||b()}const ne=Qe(2520),R=(g,b,A,C,I,W,j,$)=>{const K=me+(C+A)/2,[B,se]=O(be,g,b),ke=me+A+.04;F(B,me+(g===8.25?.43:.28),se,B,ke,se,.029,.019);for(const Ce of[-1,1]){const[Ve,Ze]=O(be,g+I*Ce*.45,b+W*Ce*.4);F(B,ke,se,Ve,K,Ze,.017,.007)}const J=new hs(1,4),ue=J.getAttribute("position"),we=Ce=>Math.sign(Ce)*Math.pow(Math.abs(Ce),g===8.25?.72:.51);for(let Ce=0;Ce<ue.count;Ce++){const Ve=ue.getX(Ce),Ze=ue.getY(Ce),st=ue.getZ(Ce),lt=Math.sin(Ve*7+Ze*6+st*5+g*b),ot=g===8.25?1+.095*lt+.075*Math.cos(10*st-5*Ve+b)+.08*Ze:1+.047*lt,[ht,Tt]=O(be,g+we(Ve)*I*ot,b+j*Ze+we(st)*W*ot*(.94+.1*Ze));ue.setXYZ(Ce,ht,K+(we(Ze)*ot+j*st*2)*(C-A)/2,Tt)}J.computeVertexNormals(),w.push(J);const Me=new Y,Ie=new Y;for(let Ce=0;Ce<$*L;Ce++){const Ve=Math.floor(ne()*ue.count/3)*3;Me.fromBufferAttribute(ue,Ve).lerp(Ie.fromBufferAttribute(ue,Ve+1),ne()),Me.lerp(Ie.fromBufferAttribute(ue,Ve+2),ne()**2);const Ze=Math.atan2(Me.x-B,Me.z-se)+G(ne,-.85,.85),st=Math.PI/2-(Me.y-K)*1.8+G(ne,-.7,.7),lt=ea.smoothstep((Me.y-K)/(C-A),.11,.46),ot=Et(ne,1).multiplyScalar(G(ne,.55,1.22)+(Me.y-K)*.45);g===8.25&&ot.multiplyScalar(.57+.23*lt),ot.multiply(new Te(.71+1.85*lt,.77+1.21*lt,.78+.24*lt)),at(f,Me.x,Me.y,Me.z,st,Ze,ne()*6.28,G(ne,.055,Ce%9===0?.19:.12),ot)}};R(8.25,-1,.49,1.36,.41,.42,-.065,1450),R(8.25,1,.47,1.16,.42,.47,.087,1450),R(9.55,-.91,.34,1.22,.72,.31,-.02,1300),R(10.08,.92,.35,1.37,.73,.37,.02,1550),R(11.15,-.93,.35,1.36,.73,.3,.015,1300),R(11.55,.94,.35,1.48,.68,.36,-.03,1500);const N=Qe(2202),[ee,ve]=O(be,9.66,-.94),Pe=me+1.99,[ze,Le]=O(be,9.636,-.93);F(ze,me+.28,Le,ee,Pe,ve,.055,.034);const Xe=new Mn(1,1,1,9),ct=Xe.getAttribute("position");for(let g=0;g<ct.count;g++){const b=Math.floor(g/2)/9;ct.setXYZ(g,ct.getX(g)*.043*(1-b**3),.26*b-1.06*b*b,.45*(1-(1-b)**2))}Xe.computeVertexNormals();const dt=new Kt(Xe,e.fronds),$e=Qe(2519);for(let g=0;g<86;g++){const b=g%5===0,A=b?G($e,-1.65,-1.16):G($e,-.41,.18),C=g*2.4,I=G($e,-.42,.42),W=b?G($e,.39,.69):G($e,.7,1.14),$=-(be.cx*Math.sin(C)+be.cz*Math.cos(C))*(.45*Math.cos(A)-.8*Math.sin(A)),K=(vt.hw-.97)/Math.max(.01,$);at(dt,ee,Pe,ve,A,C,I,Math.min(W,K),Et($e,2).multiplyScalar(G($e,.32,1.02)))}for(let g=0;g<290;g++)N();for(const g of[-1,1]){const[b,A]=O(be,g<0?11.15:11.55,g*.94),C=me+2.44;F(b,me+.25,A,b,C,A,.046,.025);for(let I=0;I<8;I++){const W=I===0,j=G(N,10,12.8),$=g*G(N,.23,1),K=G(N,3.24,3.61),[B,se]=W?O(be,g<0?10.48:11.06,g<0?-.17:.09):O(be,j,$),ke=W?g<0?3.5:3.38:K;F(b,C,A,B,ke,se,.021,.006),Z(B,ke,se,G(N,.24,.43),240,2,f,.12,{col:()=>L0(N),frac:.027,sc:i,size:.054},N)}}const et=Qe(2521);for(const g of[-1,1]){const[b,A]=O(be,g<0?11.15:11.55,g*.94),[C,I]=O(be,g<0?10.35:10.83,g*.17),W=me+2.75;F(b,me+2.44,A,C,W,I,.018,.009);for(let j=0;j<7;j++){const $=.22+.13*j,K=[b+(C-b)*$,W-.31*(1-$),A+(I-A)*$],B=g<0?10.5:11,[se,ke]=O(be,B+G(et,-.32,.32),g*(.64-.79*$+G(et,-.14,.14))),J=G(et,2.82,3.13);F(...K,se,J,ke,.008,.002);for(let ue=0;ue<56*L;ue++){const we=G(et,.18,1);at(f,K[0]+we*(se-K[0]),K[1]+we*(J-K[1]),K[2]+we*(ke-K[2]),G(et,.3,2.95),ue*2.4,et()*6.28,G(et,.068,.145),Et(et,2).multiplyScalar(G(et,.7,1.65)))}}}for(const g of[-1,1]){const b=Dt.a0+(g<0?1.7:1.1),[A,C]=O(be,b,g*(Dt.path+.14)),I=me+.49;F(A,me,C,A,I,C,.032,.019);for(let W=0;W<5;W++){const[j,$]=O(be,b+G(N,-.35,.35),g*G(N,.5,1.02)),K=I+G(N,.08,g<0?.86:.49);F(A,I,C,j,K,$,.014,.005),Z(j,K,$,G(N,.18,.32),118,2,f,.115,void 0,N)}}const re=Qe(3164);for(let g=0;g<7;g++){const b=1.45+g*.64,A=-145.1-.5036*b-1.32,C=52.7-.864*b+.77,I=G(re,.39,.7);F(A,0,C,A,I,C,.095,.073);for(let W=0;W<19;W++)at(c,A,I,C,-G(re,.2,1.32),2.4*W+g,0,G(re,.51,.86),Et(re,2))}for(const g of[-1,1])for(const b of[1.3,2.2,4.7,5.6,6.5,7.4]){const[A,C]=O(zt,b,g*.97);for(const I of[-.23,0,.23])for(let W=0;W<32;W++)at(d,A+I*zt.ax,.313,C+I*zt.az,-G(re,.18,1.35),2.4*W,0,G(re,.25,.49),Et(re,2).multiplyScalar(W%4?1:2.4))}const _e=Wa.trees[0],[Fe,He]=_e.point;F(Fe,0,He,Fe,1.55,He,.068,.044),Z(Fe,1.65,He,.65,820,1,f,.08),_.push({x:Fe,z:He,r:.14});const je=(g=!1)=>us([...[f,p,l,i,h,c,v,d,u,x,m,k].flatMap(b=>[b.mats,b.cols]),...g?[]:[_,V],w,M,z,D,E,P.idx]),kt=o.beds;for(let g=0;g<kt.length;g++){const b=kt[g];if(b.width<.3)continue;const[A,C]=Ke(Qt,b.x,b.z),I=A>.7&&A<2.2&&C<0&&C>-1.55,[W,j]=Ke(be,b.x,b.z),K=b.lane==="elena-north"&&Math.abs(W+2.86)<.12&&Math.abs(j)<2.42?je(!0):b.lane==="cervantes"&&(I||ta(b.x,b.z))?je():void 0,B=kt[g-1];B&&B.lane===b.lane&&Math.hypot(B.x-b.x,B.z-b.z)<.9;const se=Math.floor(b.s/6.5)+(b.nx>0?100:0),ke=Qe(se*7919+b.lane.length*31)(),J=b.width;{const ue=Math.min(.42,J*.55),we=[new Te(.85,.8,.72),new Te(.75,.22,.42),new Te(.45,.3,.75),new Te(.9,.55,.08)][Math.floor(Qe(se*31+7)()*4)];J>.8&&g%3===1&&Z(b.x,.45,b.z,Math.min(.5,J*.4),180,0,f,.08),Z(b.x,.18,b.z,ue,150,0,f,.07,{col:()=>we.clone().multiplyScalar(G(n,.8,1.1)),frac:.16,sc:h,size:.026})}{const ue=b.lane==="garden"?me:0,we=-b.nz,Me=b.nx;if(g%2===0&&J>.35){const Ce=new is(1,12,6,0,Math.PI*2,0,Math.PI/2);Ce.scale(Math.min(.6,J*.6),.2+.06*S(),.45),Ce.rotateY(Math.atan2(b.nx,b.nz)),Ce.translate(b.x,ue+.08,b.z),M.push(Ce);const Ve=Qe(g*977+se)();if(Ve<.5){const Ze=Math.min(.62,J*.5)*G(S,.85,1.15);Z(b.x,ue+.14+Ze*.75,b.z,Ze,560,0,f,.095,S()<.35?{col:()=>new Te(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,S)}else if(Ve<.72){const Ze=Ve>.56,st=Math.round(120*L);for(let lt=0;lt<st;lt++){const ot=S()*Math.PI*2,ht=Math.sqrt(S())*Math.min(.32,J*.4),Tt=b.x+Math.cos(ot)*ht,Ut=b.z+Math.sin(ot)*ht,$t=G(S,.5,.9)*(1-ht*.8),g0=new Te(G(S,.12,.2),G(S,.2,.28),G(S,.12,.18));at(k,Tt,ue+.1,Ut,G(S,-.35,.35)+(ht>.2?.2:0),S()*6.3,G(S,-.3,.3),$t,g0),Ze&&S()<.45&&at(h,Tt+G(S,-.03,.03),ue+.1+$t*.95,Ut+G(S,-.03,.03),S()*6,S()*6,S()*6,.022,new Te(G(S,.32,.42),G(S,.2,.26),G(S,.62,.78)))}}else{for(let st=0;st<16;st++){const lt=st/16*Math.PI*2+S()*.3,ot=st<5?G(S,.15,.4):G(S,.6,1.15),ht=new Te(G(S,.17,.22),G(S,.26,.32),G(S,.22,.27));at(d,b.x,ue+.16,b.z,-ot,lt,0,G(S,.75,1),ht)}_.push({x:b.x,z:b.z,r:.3})}}const Ie=Math.round(G(S,2,6)*L);for(let Ce=0;Ce<Ie;Ce++){const Ve=J/2+.16+Math.pow(S(),2)*.4,Ze=G(S,-.35,.35),st=b.x-b.nx*Ve+we*Ze,lt=b.z-b.nz*Ve+Me*Ze;S()<.7?at(x,st,ue+.004,lt,-Math.PI/2+G(S,-.2,.2),S()*6.3,0,G(S,.025,.04),L0(S)):at(m,st,ue+.006,lt,-Math.PI/2+G(S,-.25,.25),S()*6.3,0,G(S,.05,.08),new Te(G(S,.45,.6),G(S,.3,.4),G(S,.12,.18)))}}if(ke<.2){const ue=.75+.35*Qe(se*13)(),we=new Io(.62,ue,Math.min(J,.95)*.9);we.lookAt(new Y(b.nx,0,b.nz)),we.translate(b.x,ue/2,b.z),w.push(we);const Me=340;for(let Ie=0;Ie<Me*L;Ie++){const Ce=n(),Ve=G(n,-.3,.3),Ze=Math.min(J,.95)*.45,st=Ce<.35?G(n,-Ze,Ze):(Ce<.7?-1:1)*(Ze-.002),lt=b.x-b.nz*Ve+b.nx*st,ot=b.z+b.nx*Ve+b.nz*st,ht=Ce<.35?ue-.002:G(n,.05,ue);at(p,lt,ht,ot,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.065*G(n,.8,1.2),Et(n,1))}}else if(ke<.62){if(g%2===0){const ue=Math.min(.55,J*.55),we=ke<.52;Z(b.x,ue*.95,b.z,ue,160,0,f,.07,we?{col:()=>new Te(G(n,.3,.4),G(n,.45,.55),G(n,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new Te(.75,G(n,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(ke<.8){if(g%2===0){const ue=Math.round(16*L);for(let we=0;we<ue;we++){const Me=n()*Math.PI*2,Ie=G(n,.3,1.1);at(l,b.x+G(n,-.2,.2),G(n,.05,.3),b.z+G(n,-.2,.2),-Ie,Me,0,G(n,.22,.38),Et(n,0))}}}else if(ke<.88&&g%6===0&&J>.6){for(let ue=0;ue<3;ue++){const we=ue/3*Math.PI*2+n(),Me=G(n,.38,.5);Z(b.x+Math.cos(we)*.22,Me*.95+G(n,0,.25),b.z+Math.sin(we)*.22,Me,200,0,f,.075,{col:()=>new Te(.9,.86,.78),frac:.05,sc:h,size:.02})}_.push({x:b.x,z:b.z,r:.35})}else Z(b.x,.18,b.z,.3,90,0,f,.07);K==null||K()}const wt=g=>{const b=new Ms(g.map(([B,se,ke])=>{const[J,ue]=O(be,B,se);return new Y(J,ke,ue)})),A=b.getLength(),C=g.length*3,I=10,W=new Sa(b,C,1,I),j=W.getAttribute("position"),$=W.getAttribute("normal"),K=new Y;for(let B=0;B<=C;B++){const se=B/C;b.getPointAt(se,K);const ke=b.getUtoTmapping(se,se*A)*(g.length-1),J=Math.min(g.length-2,Math.floor(ke)),ue=ea.lerp(g[J][3],g[J+1][3],ke-J);for(let we=0;we<=I;we++){const Me=B*(I+1)+we,Ie=ue*(1+.075*Math.sin(6*Math.PI*we/I+3*se));j.setXYZ(Me,K.x+Ie*$.getX(Me),K.y+Ie*$.getY(Me),K.z+Ie*$.getZ(Me))}}return y.push(W),b},At=Qe(2538);for(let g=0;g<22;g++){const b=2.45-g*.228,[A,C]=O(be,-2.49+.01*b,b),I=G(At,.275,.33);F(A,0,C,A,I,C,.022,.012,y),Z(A,I,C,.166,91,1,p,.061,void 0,At);const[W,j]=O(be,-3.18+.01*b,b);F(W,0,j,W,.145,j,.014,.007,y),Z(W,G(At,.135,.235),j,.17,48,1,f,.081,void 0,At)}const Re=Qe(22032),[T,H]=O(be,-2.96,.36);for(let g=0;g<8;g++){const b=G(Re,-3.05,-2.82),A=.045+g*.084,[C,I]=O(be,b,A),W=G(Re,.68,.85)-.28*Math.abs(A-.38);F(T,0,H,C,W,I,.017,.006,y);for(let j=0;j<3;j++){const $=.33+j*.23,[K,B]=O(be,b+G(Re,-.055,.078),A+G(Re,-.045,.045)),se=W*$+.105;F(T+(C-T)*$,W*$,H+(I-H)*$,K,se,B,.006,.002,y),Z(K,se,B,G(Re,.112,.156),52,j===2?2:1,f,.084,void 0,At)}}{((C,I,W,j,$)=>{for(let K=0;K<$*L;K++){const B=S()*I,ke=(S()<.5?-1:1)*(W-.03-Math.pow(S(),3)*.4),J=C.ox+C.ax*B+C.cx*ke,ue=C.oz+C.az*B+C.cz*ke;S()<.62?at(x,J,j+.006,ue,-Math.PI/2+G(S,-.45,.45),S()*6.3,G(S,-.3,.3),G(S,.04,.065),L0(S).multiplyScalar(G(S,.85,1.25))):at(m,J,j+.012,ue,-Math.PI/2+G(S,-.6,.6),S()*6.3,G(S,-.6,.6),G(S,.07,.11),new Te(G(S,.42,.58),G(S,.28,.38),G(S,.1,.16)))}})(xt,qt,rt,Be,64);const b=Qe(60613);((C,I,W,j,$,K)=>{for(let B=0;B<K;B++){const se=G(b,I,W),J=(B%2===0?-1:1)*(j-G(b,.28,.8)),ue=Math.round(G(b,7,15));for(let we=0;we<ue;we++){const Me=Math.pow(b(),.7)*G(b,.16,.32),Ie=b()*Math.PI*2,Ce=se+Math.cos(Ie)*Me*1.6,Ve=Math.max(-j+.22,Math.min(j-.22,J+Math.sin(Ie)*Me)),Ze=C.ox+C.ax*Ce+C.cx*Ve,st=C.oz+C.az*Ce+C.cz*Ve;if(b()<.72)at(x,Ze,$+.006+we*4e-4,st,-Math.PI/2+G(b,-.3,.3),b()*6.3,G(b,-.25,.25),G(b,.075,.11),L0(b).multiplyScalar(G(b,1,1.3)));else{const ot=b()<.5?new Te(G(b,.5,.62),G(b,.33,.42),G(b,.1,.15)):new Te(G(b,.32,.42),G(b,.2,.26),G(b,.08,.12));at(m,Ze,$+.02,st,-Math.PI/2+G(b,-.7,.7),b()*6.3,G(b,-.9,.9),G(b,.11,.16),ot)}}}})(xt,1,qt-.3,rt,Be,3)}for(const g of o.climbers){const b=g.q[0]-g.p[0],A=g.q[1]-g.p[1],C=Math.hypot(b,A);if(C<1)continue;const I=b/C,W=A/C,[j,$]=u0(...g.p),K=j>29&&j<29.6&&$<-1.7&&$>-2.1,B=j>8&&j<26.1&&Math.abs($)<2.3||K?je():void 0,[se,ke]=Ke(be,...g.p),J=Math.hypot(se+3.384,ke-2.459)<.05&&Math.abs(C-17.1)<.05&&Math.abs(g.top-1.95)<.01,ue=Math.max(1,Math.floor(C/3.2));for(let we=0;we<ue;we++){if(n()>.8&&g.base===void 0)continue;const Me=(we+.5)*(C/ue)+(g.base===void 0?G(n,-.6,.6):0),Ie=g.base===void 0?G(n,1.4,2.6):C,Ce=g.p[0]+I*(g.stemAt??Me)+g.n[0]*.12,Ve=g.p[1]+W*(g.stemAt??Me)+g.n[1]*.12;if(a(Ce,Ve,.05))continue;const Ze=J&&we===0?je():void 0,st=0;F(Ce-g.n[0]*.06,st,Ve-g.n[1]*.06,Ce-g.n[0]*.04,g.top*.7,Ve-g.n[1]*.04,.045,.028);for(let ot=0;ot<2;ot++){const ht=G(n,-.5,.5);n(),F(Ce-g.n[0]*.04,g.top*.45,Ve-g.n[1]*.04,Ce+I*ht-g.n[0]*.03,g.top-G(n,.3,.6),Ve+W*ht-g.n[1]*.03,.018,.01)}const lt=Math.round(Ie*62*L);for(let ot=0;ot<lt;ot++){const ht=G(n,-.5,.5)*Ie,Tt=Math.pow(n(),.7),Ut=g.top+.2-Tt*(g.base===void 0?Math.min(2.4,g.top*.85):g.top-g.base)*(.55+.45*Math.cos(ht*1.4));if(Ut<.25)continue;const $t=.08+G(n,0,.3)*(1-Tt*.6)+(Ut>g.top-.25?G(n,-.35,.05):0),g0=G(n,.14,.26),$o=n(),So=Math.round(G(n,14,26)),ko=L0(n);$o<.25&&ko.setRGB(G(n,.42,.55),G(n,.01,.03),G(n,.08,.14));for(let Es=0;Es<So+14;Es++){const Ta=G(n,-1,1)*g0,t1=G(n,-1,.6)*g0,Ca=G(n,-.4,1)*g0,Ts=g.p[0]+I*(Me+ht+Ta)+g.n[0]*($t+Ca),Bo=Ut+t1,Cs=g.p[1]+W*(Me+ht+Ta)+g.n[1]*($t+Ca);if(!(Bo<.15)&&!(a(Ts,Cs,-.05)&&Bo<2))if(Es<So){const o1=ko.clone().multiplyScalar(G(n,.8,1.15));at(i,Ts,Bo,Cs,n()*6,n()*6,n()*6,G(n,.045,.07),o1)}else at(f,Ts,Bo,Cs,n()*6,n()*6,n()*6,G(n,.08,.12),Et(n,1))}}for(const ot of[1.2,2,2.8]){if(g.base!==void 0||ot>g.top-.15||ot<st+.3)continue;const ht=g.p[0]+I*Me+g.n[0]*.035,Tt=g.p[1]+W*Me+g.n[1]*.035;P.obox(ht,Tt,I,W,Ie+.4,.008,ot-.004,ot+.004)}Ze==null||Ze(),V.push({x:Ce,z:Ve,kind:"cicada"})}if(J){const we=Qe(2203),Me=Qe(22033),Ie=(Ce,Ve,Ze=!1)=>{const st=wt(Ce.map(([lt,ot],ht)=>{const[Tt,Ut]=Ke(be,g.p[0]+I*lt+g.n[0]*.094,g.p[1]+W*lt+g.n[1]*.094);return[Tt,Ut,ot,Ve*.77**ht]}));for(let lt=1;lt<Ce.length;lt++)if(!(Ce[lt][1]<.9))for(let ot=0;ot<4;ot++){const ht=st.getPoint((lt-1+(ot+.85)/4)/(Ce.length-1)),Tt=(ot%2?-1:1)*G(Me,.065,.19),Ut=G(Me,.032,.125),$t=ht.clone().add(new Y(I*Tt+g.n[0]*Ut,G(Me,-.14,.09),W*Tt+g.n[1]*Ut));F(ht.x,ht.y,ht.z,$t.x,$t.y,$t.z,.004,.0015,y);for(let g0=0;g0<Math.round(17*L);g0++){const{x:$o,y:So,z:ko}=ht.clone().lerp($t,we());Ze&&g0%5===0&&at(i,$o,So,ko,we()*6,we()*6,we()*6,.063,L0(we)),at(f,$o,So,ko,G(we,.2,2.9),we()*6.28,we()*6.28,G(we,.082,.153),Et(we,1).multiplyScalar(G(we,.4,.95)))}}};Ie([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Ie([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Ie([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Ie([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Ie([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Ie([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Ie([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Ie([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Ie([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Ie([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Ie([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}B==null||B()}const X=(g,b,A,C,I)=>{if(a(g,b,.3))return;const W=Qe(Math.round(g*1009+b*1709)),j=Qe(Math.round(b*1777+g*379)),$=new Y(g+G(W,-.14,.14),A*.49,b+G(W,-.14,.14));F(g,0,b,$.x,$.y,$.z,.16,.11);const K=I?6:5;for(let B=0;B<=K;B++){const se=B*2*Math.PI/K+G(W,-.25,.25),ke=B===K?0:C*G(W,.36,.52),J=new Y(g+Math.cos(se)*ke,A*(B===K?.87:G(W,.65,.78)),b+Math.sin(se)*ke);F($.x,$.y,$.z,J.x,J.y,J.z,.084,.043);for(let ue=0;ue<6;ue++){const we=se+ue*2.4,Me=C*G(W,.11,.27),Ie=J.clone().add(new Y(Me*Math.cos(we),C*G(W,-.025,.21),Me*Math.sin(we)));F(J.x,J.y,J.z,Ie.x,Ie.y,Ie.z,.034,.012);const Ce=C*G(W,.14,.21);U(Ie.x,Ie.y,Ie.z,Ce*.82,.84);for(let Ve=0;Ve<18;Ve++){const Ze=Ve*2.4+we,st=(Ve+.5)/9-1,lt=Math.sqrt(1-st*st),ot=new Y(Math.cos(Ze)*lt,st*.84,Math.sin(Ze)*lt).multiplyScalar(Ce),ht=Ie.clone().addScaledVector(ot,.53),Tt=Ie.clone().add(ot);F(Ie.x,Ie.y,Ie.z,Tt.x,Tt.y,Tt.z,.011,.004);for(let Ut=0;Ut<Math.ceil(6+6*L);Ut++){const $t=Tt.clone().lerp(ht,j()*.42);at(f,$t.x,$t.y,$t.z,G(j,.55,2.25),Math.PI/2-Ze+G(j,-1.35,1.35),G(j,-.75,.75),G(j,.1,.18),Et(j,ue%3===0?2:0))}}}}_.push({x:g,z:b,r:.3}),V.push({x:g,z:b,kind:"cicada"})},Q=(g,b,A)=>{const C=g+G(n,-.4,.4),I=b+G(n,-.4,.4);F(g,0,b,C,A,I,.26,.2,D),F(C,A-.6,I,C,A+.15,I,.3,.34,D);const W=26;for(let j=0;j<W;j++){const $=j%3===0,K=$?G(n,.35,.75):G(n,-.45,.1),B=j*2.399+n()*.25;at(v,C,A+($?.12:0),I,K,B,G(n,-.15,.15),($?.75:1)*G(n,.9,1.15),Et(n,2))}_.push({x:g,z:b,r:.35})},fe=(g,b,A)=>{F(g,0,b,g,A*.3,b,.12,.1);const C=new Ht(.06,.5,A-.7,10,6),I=C.getAttribute("position");for(let j=0;j<I.count;j++){const $=I.getY(j)/(A-.7)+.5,K=Math.sin(Math.min(1,(1-$)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(I.getZ(j),I.getX(j)),se=K*(.9+.15*Math.sin(B*5+$*9));I.setXYZ(j,Math.cos(B)*se,I.getY(j),Math.sin(B)*se)}C.computeVertexNormals(),C.translate(g,.7+(A-.7)/2,b),w.push(C);const W=Math.round(1700*L);for(let j=0;j<W;j++){const $=n(),K=.6+$*(A-.6),B=.55*Math.sin(Math.min(1,(1-$)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,se=n()*Math.PI*2;at(p,g+Math.cos(se)*B,K,b+Math.sin(se)*B,G(n,-1.2,0),se+Math.PI/2,G(n,-.5,.5),G(n,.13,.18),Et(n,1))}},[oe,te]=O(be,-2.93,-.24);if(!a(oe,te,.3)){const g=Qe(22031);wt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),wt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const b=Qe(22034);for(const A of[-1,1]){const C=A<0?-.88:.36,I=A<0?2.24:2.56;for(let W=0;W<5;W++){const j=G(g,-3.05,-2.42),$=A*(.32+W*.29),K=G(g,2.71,3.16),B=wt([[-2.86,C,I,.033],[(j-2.86)/2,C*.45+$*.55,I+(K-I)*.37,.021],[j,$,K,.008]]),[se,ke]=O(be,j,$);Z(se,K,ke,G(g,.26,.41),162,1,f,.155,void 0,b);const J=B.getPoint(.64),[ue,we]=O(be,j+.115,$+A*.09),Me=Math.max(2.45,K-.28);F(J.x,J.y,J.z,ue,Me,we,.014,.003,y),Z(ue,Me,we,G(g,.124,.195),59,1,f,.14,void 0,b)}}}X(-149.3,37,4.6,2.6,!0),X(-147.2,42.8,4.2,2.4,!0),X(-168.46,11.7,6,3.4,!1),X(-163,15.9,5.2,3,!1),X(-175.35,7,4.4,3,!0),X(-157.2,61.8,4,2.2,!0),X(-139,47,5,3,!1),X(-166.5,79.7,4.2,2.4,!0);const ie=je();Q(-188.4,75.6,9),ie();for(const[g,b,A]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Q(g,b,A);for(const[g,b,A]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])fe(g,b,A);const ce=(g,b,A)=>{for(let I=0;I<34;I++){const W=I/34,j=.15+W*1.15,$=new Te(G(n,.1,.14),G(n,.2,.25),G(n,.15,.19));at(d,g,.04,b,-j,I*2.399+n()*.2,0,A*(1.05-W*.45)*G(n,.9,1.1),$)}_.push({x:g,z:b,r:.35*A+.2})},pe=(g,b,A=1)=>{for(let C=0;C<12;C++){const I=n()*6.3,W=G(n,.1,.6);F(g,0,b,g+Math.sin(I)*Math.sin(W)*.5*A,Math.cos(W)*.5*A,b+Math.cos(I)*Math.sin(W)*.5*A,.012*A,.01*A),at(d,g+Math.sin(I)*Math.sin(W)*.5*A,Math.cos(W)*.5*A,b+Math.cos(I)*Math.sin(W)*.5*A,-W-.2,I,G(n,-.3,.3),G(n,.5,.75)*A,Et(n,0))}for(let C=0;C<4;C++){const I=g+G(n,-.25,.25),W=G(n,.85,1.1)*A,j=b+G(n,-.25,.25);F(g,0,b,I,W,j,.009*A,.005*A),at(h,I,W,j,0,n()*6,1.4,.06,new Te(.8,.28,.03))}_.push({x:g,z:b,r:.4})};Q(-169.9,11.6,5.4),Q(-169.7,28.4,4.3),pe(-178.87,26.5,2.4),pe(-178.15,26.19,2.1),pe(-172.2,28.4),ce(-178,28.1,.75),ce(-183.1,12.5,.9),ce(-169.4,12.2,.7);const de=(g,b,A,C,I,W,j=0)=>{const $=Math.hypot(A-g,C-b),K=(A-g)/$,B=(C-b)/$,se=new Io($-j,I-.08,W-.1);se.rotateY(-Math.atan2(B,K)),se.translate((g+A-j*K)/2,(I-.08)/2,(b+C-j*B)/2),w.push(se);const ke=Math.round($*W*260*L);for(let J=0;J<ke;J++){const ue=G(n,0,$-j),we=n();let Me=G(n,-.5,.5)*W,Ie=G(n,.05,I);we<.4?Ie=I+G(n,-.04,.02):Me=(we<.7?-.5:.5)*W+G(n,-.03,.03),at(p,g+K*ue-B*Me,Ie,b+B*ue+K*Me,G(n,-1.5,1.5),n()*6.3,G(n,-1,1),.07*G(n,.8,1.2),Et(n,1))}for(let J=.3;J<$-j;J+=.6)_.push({x:g+K*J,z:b+B*J,r:W*.5+.05})};for(const[g,b,A]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){de(...O(Mt,g,1.23),...O(Mt,b,1.23),A,.59);for(let C=g+.28;C<b;C+=.47){const[I,W]=O(Mt,C,1.11);Z(I,A-.1,W,.24,95,0,f,.072,{col:()=>new Te(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const g of[-1,1]){const b=O(zt,-.3,g*1.6),A=O(zt,-3.7,g*1.6);de(...b,...A,g>0?1.1:.74,.68)}de(We.x0+.6,We.z1-.55,We.x1-2.2,We.z1-.55,.85,.7),de(We.x0+.5,We.z0+.8,We.x0+.5,We.z1-2.6,.95,.7),de(We.x0+1.2,We.z0+.5,We.x1-3,We.z0+.5,.8,.6);{const g=Math.round(9e3*L);for(let b=0;b<g;b++){const A=G(n,We.x0+.9,We.x1-.3),C=G(n,We.z0+.9,We.z1-1);if(na(A,C))continue;const I=new Te(G(n,.05,.1),G(n,.12,.2),G(n,.025,.045));at(u,A,0,C,G(n,-.35,.35),n()*6.3,G(n,-.3,.3),G(n,.06,.11),I)}}for(const g of Wa.trees.slice(1)){const[b,A]=g.point;F(b,0,A,b,g.trunk+.54,A,.065,.04),Z(b,g.trunk+g.crownHeight/2,A,g.crown/2,960,1,f,.076),_.push({x:b,z:A,r:.15})}for(const g of P0.cypresses)fe(g.at[0],g.at[1],g.height);for(const g of Lo.planters){const b=(g.o[0]+g.o[1])/2;de(...O(Qt,g.s[0],b),...O(Qt,g.s[1],b),g.planting.height,.34);for(let A=g.s[0]+.2;A<g.s[1];A+=.37){const[C,I]=O(Qt,A,b);Z(C,G(re,1.14,1.38),I,.245,126,0,f,.068,{col:()=>new Te(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const g of ws){const[b,A,C,I]=g;for(let W=0;W<3800*L;W++){const j=n(),$=n(),K=B=>(1-$)*(b[B]+(A[B]-b[B])*j)+$*(I[B]+(C[B]-I[B])*j);at(u,K(0),.098,K(1),G(n,-.38,.38),n()*6.28,0,G(n,.035,.076),Et(n,2))}}for(const g of[-1,1]){const[b,A]=O(pt,-1.55,g*1.34);for(let W=0;W<24;W++)at(l,b,Be+.08,A,-G(re,.14,.83),W*2.4,0,G(re,.65,1.42),Et(re,0));const[C,I]=O(pt,Vt-1.65,g*.83);P.obox(C,I,1,0,.013,.013,2.82,3.46),Z(C,2.78,I,.36,325,1,f,.075);for(let W=0;W<6;W++){const j=W*2.39;for(let $=0;$<11;$++)at(f,C+Math.cos(j)*.22,2.73-$*.05,I+Math.sin(j)*.22,2.1,j+$,0,.135,Et(re,0))}}Q(-122.57,81.95,7.1),X(-138.07,82.45,4.3,2.2,!0),X(-142.07,86.45,5.7,3.4,!1),X(-139.07,98.45,5.5,2.6,!1);for(const[g,b]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])pe(g,b,2.6);de(-138.64,90.42,-134.84,98.71,1.44,.8);for(let g=0;g<32;g++){const b=g/32,A=-138.39+b*3.68,C=90.36+b*8.22;Z(A,G(re,1.27,1.48),C,G(re,.21,.32),90,1,f,.085,{col:()=>new Te(.71,.024,.04),frac:.085,sc:h,size:.057})}de(-134.96,98.59,-136.61,99.59,1.42,.66);for(let g=0;g<9;g++)Z(-134.95-g*.2,1.37,98.66+g*.12,.235,80,1,f,.08,{col:()=>new Te(.71,.024,.04),frac:.09,sc:h,size:.055});de(-135.95,83.3,-125,82.1,1.15,.65),de(-124.9,82.1,-118.3,83.5,1.14,.69),de(-118.2,86.22,-117.1,93.57,1.04,.85),de(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[g,b]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])pe(g,b,2.38);X(-112.4,84.9,5.7,3.3,!1),Q(-111.8,89.3,8.7),fe(-115.2,86.8,5.4);const ye=Qe(23612202);for(const g of[-1,1]){const b=(j,$,K)=>{const[B,se]=O(be,Dt.a0+j,g*$);return[B,me+K,se]},A=b(.58,1.18,0),C=b(.26,1.09,1.19),I=b(.205,.99,2.28);F(...A,...C,.031,.019),F(...C,...I,.019,.013);const W=g>0?6:3;for(let j=0;j<W;j++){const $=.24+.77*j/(W-1),K=g>0&&(j===2||j===4||j===5),B=b(.095,$+.08,2.47+ye()*.055),se=b(-.21,$,K?2.74+ye()*.26:2.45+ye()*.12);F(...I,...B,.01,.007),F(...B,...se,.007,.004);const ke=b(-.25,$-.08,se[1]-me-.16);F(...se,...ke,.004,.002);for(const[J,ue]of[[B,se],[se,ke]])for(let we=0;we<29*L;we++){const Me=ye(),Ie=J[0]+Me*(ue[0]-J[0]),Ce=J[1]+Me*(ue[1]-J[1]),Ve=J[2]+Me*(ue[2]-J[2]);at(f,Ie,Ce,Ve,ye()*3,we*2.4,ye()*6,G(ye,.064,.125),Et(ye,1).multiplyScalar(G(ye,.78,1.68))),K&&we%4===0&&at(i,Ie,Ce,Ve,ye()*6,ye()*6,ye()*6,.078,L0(ye))}}}const he=Qe(2361),De=(g,b,A=.065)=>{const[C,I]=O(be,Dt.a1-A,g);return[C,me+b,I]},Se=De(-.74,.65),le=De(-.49,1.06);F(...De(-1.09,0,.2),...Se,.026,.018),F(...Se,...le,.018,.012);for(const g of[-.96,-.69,-.38,-.16,.31,.72,.94]){const b=De(g*.78-.13,G(he,1.43,1.89)),A=De(g,G(he,1.94,2.24),.1);F(...le,...b,.008,.005),F(...b,...A,.005,.002);for(let C=0;C<42*L;C++){const I=he(),W=b[0]+I*(A[0]-b[0]),j=b[1]+I*(A[1]-b[1]),$=b[2]+I*(A[2]-b[2]);at(f,W,j,$,he()*3,C*2.4,he()*6,G(he,.055,.098),Et(he,1))}}const ge=[f.build("leaves"),p.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),d.build("blades"),u.build("lawn-tufts"),x.build("fallen-petals"),m.build("dry-leaves"),k.build("herbs"),dt.build("elena-straps")];if(P.vertexCount){const g=new Ue(P.build(),e.ironBlack);g.castShadow=!0,g.receiveShadow=!0,r.add(g)}for(const g of ge)g&&r.add(g);const q=(g,b,A)=>{if(!g.length)return;const C=J0(g),I=new Ue(C,b);I.castShadow=!0,I.receiveShadow=!0,I.name=A,r.add(I)};return q(z,e.bark,"trunks"),y.length&&q(y,ha(new Te(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),q(D,e.palmBark,"palm-trunks"),q(E,e.foliageCore,"hedge-cores"),q(w,e.foliageCore,"foliage-cores"),q(M,e.soilMound,"soil-mounds"),{group:r,obstacles:_,emitters:V}}function J0(e){const o=[],t=[],a=[],s=[];for(const n of e){const f=(n.index,n),p=o.length/3,l=f.getAttribute("position"),i=f.getAttribute("normal"),h=f.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),h?a.push(h.getX(c),h.getY(c)):a.push(0,0);if(f.index)for(let c=0;c<f.index.count;c++)s.push(f.index.getX(c)+p);else for(let c=0;c<l.count;c++)s.push(p+c);n.dispose()}const r=new i0;return r.setAttribute("position",new ut(o,3)),r.setAttribute("normal",new ut(t,3)),r.setAttribute("uv",new ut(a,2)),r.setIndex(o.length/3>65535?new bn(s,1):new yn(s,1)),r.computeBoundingSphere(),r}let Jt=[],co=[];function I0(e,o,t,a,s=28){const r=new Sn(e.map(([n,f])=>new St(n,f)),s);return r.translate(o,t,a),r}function pa(e,o,t=0){for(const a of r0)if(W0(a,e,o).d<=a.hw+t)return!0;for(const a of Gt)if(Ft(a,e,o,t))return!0;return e>We.x0-t&&e<We.x1+t&&o>We.z0-t&&o<We.z1+t}function tc(){const e=[];for(const t of r0)for(const a of ti(t,t.front))e.push([Lt(a)]);e.push([Lt(yt(be,-2.6,jt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:a}of Mo)for(const s of a)e.push([Lt(yt(be,s-eo/2-.04,s+eo/2+.04,t*(Ae+.25),t*(Ae+jo+.12)))]);e.push([Lt(yt(be,vt.a0,vt.a1,-vt.hw,vt.hw))]),e.push([Lt(yt(be,Dt.a0-.01,Dt.a1+.3,-1.7-.32,Dt.hw+.32))]),e.push([Lt(yt(xt,-1,qt+1.05,-rt-.3,rt+.3))]),e.push([Lt([[We.x0,We.z0],[We.x1,We.z0],[We.x1,We.z1],[We.x0,We.z1]])]);for(const t of ws)e.push([Lt(t)]);e.push([Lt(Cn)]),e.push([Lt(yt(Uo,-.4,4.55,-.6,.6))]),e.push([Lt(yt(pt,-1.2,Vt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([Lt(o)]),e}function Lt(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function hn(e,o,t){for(const a of e){if(!b0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)b0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function to(e){return(o,t,a,s,r,n,f)=>{const p=(t+a)/2,l=(s+r)/2,i=e.p[0]+e.d[0]*p+e.n[0]*l,h=e.p[1]+e.d[1]*p+e.n[1]*l;o.obox(i,h,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,f)}}function oc(e,o,t,a,s,r){const n=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],f=n(t,.02),p=n(a,.02),l=n(a,r),i=n(t,r),h=s-r*.38;e.awning.quad([f[0],s,f[1]],[i[0],h,i[1]],[l[0],h,l[1]],[p[0],s,p[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[l[0],h-.2,l[1]],[l[0],h,l[1]]);const c=to(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,h-.02,h)}function sc(e,o,t,a,s){const r=to(o),n=s/2;S0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const d of[t-n+.1,t,t+n-.1])r(e.timberDark,d-.05,d+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let d=t-n+.04;d<=t+n-.03;d+=.12)r(e.ironB,d-.009,d+.009,.9,.92,a,a+.95);for(const d of[-1,1]){r(e.timber,t+d*n-.035,t+d*n+.035,0,.95,a+.95,a+1);for(let u=.08;u<.9;u+=.12)r(e.ironB,t+d*n-.009,t+d*n+.009,u-.009,u+.009,a,a+.95)}const f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],p=a+2.55,l=f(t-n-.15,0),i=f(t+n+.15,0),h=f(t+n+.15,1.15),c=f(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],p-.42,c[1]],[h[0],p-.42,h[1]],[i[0],p,i[1]],[l[0],p,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],p-.05,l[1]],[i[0],p-.05,i[1]],[h[0],p-.46,h[1]],[c[0],p-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,p-.5,p-.42);for(const d of[-1,1])r(e.timberDark,t+d*(n+.05)-.05,t+d*(n+.05)+.05,0,1.05,p-.5,p-.42),r(e.timberDark,t+d*(n+.05)-.04,t+d*(n+.05)+.04,0,.08,p-1.1,p-.42)}function ac(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new ys(e);return t.colorSpace=Ma,t.anisotropy=4,Oe({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ks(e,o,t,a,s=e.pane){const r=a-.51,[n,f]=O(o,t,0);for(const p of[-.077,.077])for(const l of[-.077,.077])Ge(e.ironB,o,t+p-.006,t+p+.006,l-.006,l+.006,r,r+.245);if(o===be){Jt.push(I0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,f));for(const[h,c]of[[.252,.132],[.28,.084],[.345,.019]])Jt.push(new Y0(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+h,f));const p=yt(o,t-.074,t+.074,-.074,.074);for(let h=0;h<p.length;h++){const[c,v]=p[h],[d,u]=p[(h+1)%p.length];s.quad([c,r,v],[d,r,u],[d,r+.244,u],[c,r+.244,v])}e.ironB.horizontal(yt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=yt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[h,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=yt(o,t-h,t+h,-h,h);for(let d=0;d<4;++d){const u=(d+1)%4;e.ironB.quad([l[d][0],i,l[d][1]],[l[u][0],i,l[u][1]],[v[u][0],r-c,v[u][1]],[v[d][0],r-c,v[d][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else Ge(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Ge(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Jt.push(I0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,f)),o===be?Jt.push(I0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,f)):Jt.push(I0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,f))}function un(e,o,t,a,s,r,n,f){const p=[o.d[0]*Math.cos(n)*f+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*f+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,h=l+p[0]*(a/2),c=i+p[1]*(a/2),v=[p[0]*f,p[1]*f];e.timber.obox(h,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(h,c,v[0],v[1],a,.035,r-.06,r);for(const d of[-1,1])e.timber.obox(h+p[0]*d*(a/2-.025),c+p[1]*d*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let d=s+.08;d<r-.08;d+=.055)e.timber.obox(h,c,v[0],v[1],a-.08,.026,d,d+.035)}function Ot(e,o,t,a,s,r,n,f=e.timber){o(f,t,t+.05,n,n+.035,s,r),o(f,a-.05,a,n,n+.035,s,r),o(f,t,a,n,n+.035,s,s+.06),o(f,t,a,n,n+.035,r-.06,r);for(let l=s+.08;l<r-.08;l+=.055)o(f,t+.04,a-.04,n+.005,n+.035-.004,l,l+.035)}function va(e,o,t,a,s,r,n){const f=a/2+.06,p=.016;for(let l=t-f+.05;l<=t+f-.04;l+=.105)o(e.ironG,l-p/2,l+p/2,n-p,n,s-.02,r+.02);for(const l of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-f,t+f,n-p*1.4,n+.004,l-.012,l+.012),o(e.ironG,t-f-.01,t-f+.01,.01,n,l-.01,l+.01),o(e.ironG,t+f-.01,t+f+.01,.01,n,l-.01,l+.01);for(let l=s+.2;l<r-.1;l+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,n,l-.008,l+.008),o(e.ironG,t+f-.008,t+f+.008,.02,n,l-.008,l+.008);o(e.painted,t-f-.08,t+f+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-f-.04,t+f+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-f-.05,t+f+.05,0,n+.05,s-.1,s-.03)}let fs=[];function Zn(e,o,t,a){e({obox:(r,n,f,p,l,i,h)=>fs.push([r,n,h,a])},o-.01,o+.01,0,.002,t,t+.01)}function S0(e,o,t,a,s,r){const n=a/2;Zn(o,t,s-.11,n+.08);const f=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,f,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,f,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,f,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,f+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,f-.02,s-.11,s-.06)}function nc(e,o,t,a,s){const r=a/2,n=2.12,f=s()<.7?e.timber:e.timberDark;o(f,t-r,t+r,-.04,0,0,n);const p=a>1.15?2:1,l=a/p;for(let i=0;i<p;i++){const h=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(f,h+.09,h+l-.09,0,.022,v,v+.52)}o(e.ironB,h+l*(i===0?.85:.15)-.015,h+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),Zn(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function Qn(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function ma(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function rc(e,o,t){const a=to(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,f=An.some(({facade:l})=>[o.p,o.q].every(([i,h])=>l.some(([c,v])=>Math.hypot(i-c,h-v)<.001))),p=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),h=t(),c=h<.62&&t()<.55;!f&&h<.62?(S0(e,a,i,.8,1,2),c?(Ot(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Ot(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Ot(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Ot(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&h<.8&&(S0(e,a,i,.5,1.45,1.95),va(e,a,i,.5,1.45,1.95,.1)),p&&t()<.85&&(S0(e,a,i,.8,3.55,4.75),t()<.5?(Ot(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Ot(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Ot(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Ot(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Qn(e,a,i+.9,.3)}s>3&&t()<.6&&ma(e,a,s-.25,o.H)}function ic(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function cc(e,o,t,a){S0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Jn(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,f=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:f,hanging:!1})}function lc(e,o,t,a){const s=to(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),f=r/n,p=o.H>4.5;for(let l=0;l<n;l++){const i=f*(l+.5),h=t();if(h<.42?(S0(e,s,i,.95,.85,1.95),t()<.6&&(Ot(e,s,i-.46,i-.01,.86,1.94,.008),Ot(e,s,i+.01,i+.46,.86,1.94,.008)),va(e,s,i,.95,.85,1.95,.26),t()<.5&&Qn(e,s,i+.85,.32)):h<.62?nc(e,s,i,t()<.5?1:1.4,t):h<.78&&(S0(e,s,i,.6,1.25,1.85),va(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&t()<.6&&oc(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),p&&o.kind==="pool"&&t()<.5)sc(e,o,i,3.3,Math.min(1.9,f*.8));else if(p){const c=t();if(c<.55){S0(e,s,i,.9,3.55,4.85);const v=dn(t)*1.3+.15,d=dn(t)*1.3+.15;un(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),un(e,o,i+.58,.46,3.55,4.85,d,1)}else c<.75?cc(e,s,i,3.3):c<.85&&(S0(e,s,i,.9,3.55,4.85),Ot(e,s,i-.46,i-.01,3.56,4.84,.06),Ot(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&Jn(e,s,Math.min(r-.3,i+f*.5),2.25,a,o)}r>3&&t()<.75&&ma(e,s,.25,o.H),r>7&&t()<.5&&ma(e,s,r-.25,o.H)}function dn(e){return e()}function fc(e,o){const t=to(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Po(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,f=(d,u)=>[o.p[0]+o.d[0]*d+o.n[0]*u,o.p[1]+o.d[1]*d+o.n[1]*u],p=f(-.05,.55),l=f(o.len+.05,.55),i=f(o.len+.05,-s),h=f(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([p[0],n,p[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[h[0],n+r,h[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[p[0],n-.05,p[1]],[h[0],n+r-.05,h[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([p[0],n-.05,p[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[h[0],n+r-.05,h[1]]);const v=to(o);for(let d=.18;d<o.len-.1;d+=.5)v(e.timberDark,d-.04,d+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[d,u]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const M=new Ht(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(d+o.d[0]*w-o.n[0]*.028,n+.018,u+o.d[1]*w-o.n[1]*.028),co.push(M)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const d of[-.05,o.len+.05]){const u=f(d,.55),w=f(d,-s);e.stucco.quad([u[0],n-.05,u[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[u[0],n-.03,u[1]]),e.stucco.quad([u[0],n-.03,u[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[u[0],n-.05,u[1]])}}function F0(e,o,t,a,s,r,n,f){const p=new O0;p.moveTo(-t,a),p.lineTo(-r,a),p.lineTo(-r,n),p.absarc(0,n,r,Math.PI,0,!0),p.lineTo(r,a),p.lineTo(t,a),p.lineTo(t,s),p.lineTo(-t,s),p.lineTo(-t,a);const l=new fo(p,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,h]=O(e,o,0),c=new o0().makeBasis(new Y(e.az,0,-e.ax),new Y(0,1,0),new Y(e.ax,0,e.az));return c.setPosition(i,0,h),l.applyMatrix4(c),l}function Ge(e,o,t,a,s,r,n,f){const[p,l]=O(o,(t+a)/2,(s+r)/2);e.obox(p,l,o.ax,o.az,a-t,r-s,n,f)}function hc(e){const o=new Ne,t=new Xt;t.name="architecture";const a=new Ne,s={stucco:new Ne,painted:new Ne,glass:new Ne,timber:new Ne,timberDark:new Ne,ironG:new Ne,ironB:new Ne,terra:new Ne,eaveClay:new Ne,roof:new Ne,lantern:new Ne,ceramic:new Ne,rubber:new Ne,soffit:new Ne,pane:new Ne,awning:new Ne,shutterG:new Ne,coir:new Ne,hose:new Ne},r=[],n=[],f=[],p=[],l=mt(s0.origin,s0.along),i=[];Jt=[],co=[],fs=[];const h=tc();for(const T of Z1)h.push([Lt(T)]);const c=Fs.filter(T=>!T.passage||T.passage==="Calle Elena covered walkway").map(T=>[Lt(T.ring),...T.holes.map(Lt)]);let v=[];try{v=qa.difference(qa.union(c[0],...c.slice(1)),...h)}catch(T){console.warn("pilot: clipping failed",T),v=c.map(H=>H)}const d=(T,H)=>{for(const X of Fs)if(b0(T,H,X.ring)){const Q=N0(X.id)/4294967296;return X.floors>=2?5.75+Q*.5:X.floors===1?3.15+Q*.3:2.6}return 5.9};for(const T of v){const H=T[0];if(Math.abs(cs(H))<1.5)continue;let X=0,Q=0;for(const ie of H)X+=ie[0],Q+=ie[1];X/=H.length,Q/=H.length;let fe=d(X,Q);if(!b0(X,Q,H)){const ie=H[0],ce=H[1];fe=d((ie[0]+ce[0])/2+.01,(ie[1]+ce[1])/2+.01)}s.stucco.seed=N0(String(X.toFixed(1)))%997/997;const oe=Qe(N0(X.toFixed(1)+"/"+Q.toFixed(1)))()<.62,te=T.map((ie,ce)=>{const pe=ie.slice(0,-1),de=cs(pe);return(ce===0?de>0:de<0)?pe:pe.slice().reverse()});for(const ie of te)for(let ce=0;ce<ie.length;ce++){const pe=ie[ce],de=ie[(ce+1)%ie.length],ye=de[0]-pe[0],he=de[1]-pe[1],De=Math.hypot(ye,he);if(De<.05)continue;const Se=[ye/De,he/De],le=[Se[1],-Se[0]],[ge,q]=Ke(Pt,(pe[0]+de[0])/2,(pe[1]+de[1])/2);(ge>-2&&ge<32&&Math.abs(q)<12?a:s.stucco).quad([de[0],-.02,de[1]],[pe[0],-.02,pe[1]],[pe[0],fe,pe[1]],[de[0],fe,de[1]],0,-.02);const b=(pe[0]+de[0])/2+le[0]*.5,A=(pe[1]+de[1])/2+le[1]*.5;if(Q1(b,A))continue;let C="back";for(const B of r0)W0(B,b,A).d<B.front+.6&&(C="lane");b>We.x0&&b<We.x1&&A>We.z0&&A<We.z1&&(C="pool");{const B=A>68?ca:ia,se=B[0]-b,ke=B[1]-A,J=Math.hypot(se,ke);C==="back"&&J<30&&(se*le[0]+ke*le[1])/J>.55&&De>2.5&&(C="pool")}const I=Ft(Gt[0],b,A,.6)||Ft(Gt[1],b,A,.8)||Ft(Gt[3],b,A,.8);I&&(C="back");const j=V1(b,A)?us([...Object.values(s).map(B=>B.idx),Jt,co,n,fs]):void 0,$={p:pe,q:de,d:Se,n:le,len:De,H:fe,kind:C};let K=.2;{const B=(pe[0]+de[0])/2,se=(pe[1]+de[1])/2;for(;K<8&&b0(B-le[0]*K,se-le[1]*K,H);)K+=.2}if(C==="back"&&!I&&ie===te[0]&&De>2.4){const B=(pe[0]+de[0])/2+le[0]*1.6,se=(pe[1]+de[1])/2+le[1]*1.6;let J=B>Go.x0-12&&B<Go.x1+12&&se>Go.z0-12&&se<Go.z1+12&&!hn(v,B,se);for(const ue of Gt)Ft(ue,B,se,.6)&&(J=!1);J&&rc(s,$,Qe(N0("b"+pe[0].toFixed(2)+","+pe[1].toFixed(2))))}if(C==="lane"||C==="pool"){const B=Qe(N0(pe[0].toFixed(2)+","+pe[1].toFixed(2)));lc(s,$,B,n),B()<.35&&De>2&&f.push({p:pe,q:de,n:le,top:Math.min(fe,3.2)})}ce<0||ie!==te[0]||(oe||C==="lane"||C==="pool"?De>.8&&Po(s,$,K/2-.05):De>.3&&fc(s,$)),j==null||j()}if(oe&&Math.abs(cs(H))>28&&b0(X,Q,H)){const ie=Qe(N0("ch"+X.toFixed(1))),ce=X+(ie()-.5)*1.5,pe=Q+(ie()-.5)*1.5;b0(ce,pe,H)&&ic(s,ce,pe,fe-.1,1.7+ie()*.5)}try{s.painted.horizontal(te[0],fe,!0,void 0,te.slice(1))}catch{}}const u=be,w=6.15,M=jt;s.painted.horizontal(yt(u,0,M,-Ae-.26,Ae+.26),M0,!1),Ge(s.stucco,u,0,M,-Ae-.3,Ae+.3,M0,w);const{risers:x,rampLength:m,rampAcross:k}=Rt.level;Ge(s.terra,u,x[2]+.04,M,-Ae,k[0],0,me-.001),Ge(s.terra,u,Rt.level.rampLength,M,k[0],Ae,0,me-.001),Ge(s.terra,u,vt.a0,vt.a1,-vt.hw,vt.hw,0,me-.001);const S=me/x.length;for(let T=0;T<2;T++){const H=x[T];Ge(s.painted,u,H,x[T+1],-Ae,k[0],0,(T+1)*S-.03),Ge(s.terra,u,H+.04,x[T+1],-Ae,k[0],(T+1)*S-.03,(T+1)*S),Ge(s.painted,u,H,H+.04,-Ae,k[0],(T+1)*S-.03,(T+1)*S+.004)}Ge(s.painted,u,x[2],x[2]+.04,-Ae,k[0],0,me+.004);{const T=k[0],H=Ae,X=O(u,0,T),Q=O(u,0,H),fe=O(u,m,T),oe=O(u,m,H);s.rubber.quad([X[0],.005,X[1]],[Q[0],.005,Q[1]],[oe[0],me,oe[1]],[fe[0],me,fe[1]]),s.painted.quad([X[0],0,X[1]],[fe[0],0,fe[1]],[fe[0],me,fe[1]],[X[0],.005,X[1]])}const P=[];P.push(F0(u,-.3,Ae+.3,0,w,Ae-.05,1.72,.3)),P.push(F0(u,M-.3,Ae+.3,me-.01,w,1.15,me+1.42,.32));for(const[T,H]of[[M-.36,M-.3],[M+.02,M+.08]])for(const X of[-1,1]){const Q=X<0?-Ae:1.15,fe=X<0?-1.15:Ae;Ge(s.painted,u,T,H,Q,fe,me+1.37,me+1.45),s.painted.horizontal(yt(u,T,H,Q,fe),me+1.37,!1)}for(const T of[-1,1])Ge(s.painted,u,M-.36,M+.08,T*1.15-.04,T*1.15+.04,me+1.37,me+1.45);for(const T of[-1,1])Ge(s.painted,u,-.36,-.28,T*(Ae-.05),T*(Ae+.3),1.67,1.75);const z=vt;Ge(s.stucco,u,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4),Ge(s.stucco,u,z.a0,z.a1+.3,z.hw,z.hw+.3,0,3.4);const y=j0.opening/2+j0.pierWidth/2,D=.075,E=y-j0.pierWidth/2,_=(E+D)/2,V=me+j0.height,L=z.a1;for(const T of[-y,0,y]){const H=T===0?D:j0.pierWidth/2;Ge(s.painted,u,L-.13,L+.13,T-H,T+H,me,V),Ge(s.painted,u,L-.17,L+.17,T-H-.04,T+H+.04,V-.12,V)}const F=(T,H,X,Q,fe,oe)=>{const te=ie=>{const ce=Math.abs(ie),pe=ce<Q?ce/Q:1+(ce-Q)/(X-Q);return fe+oe*(.74-.26*Math.cos(pe*Math.PI))};for(const ie of[!1,!0]){const ce=new O0,pe=ie?.36:.28;ce.moveTo(-X,ie?te(-X)-.044:fe);for(let De=1;De<=24;De++){const Se=X*(De/12-1);ce.lineTo(Se,ie?te(Se)-.044:fe)}for(let De=24;De>=0;De--){const Se=X*(De/12-1);ce.lineTo(Se,te(Se)-(ie?0:.044))}ce.closePath();const de=new fo(ce,{depth:pe,bevelEnabled:!1}),[ye,he]=O(u,T-pe/2,H);de.applyMatrix4(new o0().makeBasis(new Y(-u.cx,0,-u.cz),new Y(0,1,0),new Y(u.ax,0,u.az)).setPosition(ye,0,he)),P.push(de)}};F(L,0,z.hw,_,V,j0.headHeight);for(const T of[-1,1]){const H=T*_,X=(E-D)/2,Q=(te,ie,ce,pe)=>Ge(s.ironB,u,L-ie,L+ie,H+te-ie,H+te+ie,me+ce,me+pe);for(const te of[-1,1]){Q(te*(X-.02),.019,.05,2.095);const ie=te*(X-.02)*.63;Q(ie,.011,.05,.998),Q(ie,.011,1.082,2.095);const[ce,pe]=O(u,L,H+ie),de=new Y0(.045,.01,6,16);de.rotateY(Math.atan2(-u.cz,u.cx)).translate(ce,me+1.04,pe),Jt.push(de),Q(te*(X-.02)*.31,.009,.05,2.095);for(const ye of[-1,1]){const he=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([De,Se])=>{const[le,ge]=O(u,L,H+te*De);return new Y(le,me+1.04+ye*Se,ge)});Jt.push(new Sa(new Ms(he),14,.007,5,!1))}}Q(0,.01,.05,2.095);const fe=H+T*(X-.02),oe=H-T*(X-.055);Ge(s.ironB,u,L-.041,L+.029,oe-.05,oe+.05,me+.89,me+1.065);for(const te of[.17,1.69]){Ge(s.ironB,u,L-.031,L+.031,fe-.049,fe+.049,me+te,me+te+.045);const[ie,ce]=O(u,L-.028,fe);Jt.push(I0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ie,me+te-.02,ce,10))}for(const te of[.05,2.05])Ge(s.ironB,u,L-.034,L+.034,H-X,H+X,me+te,me+te+.045)}const U=Dt,Z=me+2.25;for(const T of[-1,1]){const H=(fe,oe,te,ie,ce,pe,de)=>Ge(fe,u,oe,te,T>0?ie:-ce,T>0?ce:-ie,pe,de);H(s.stucco,U.a0,U.a1+.3,U.hw,U.hw+.3,0,Z),H(s.painted,U.a0,U.a1+.3,U.hw-.04,U.hw+.34,Z,Z+.07),H(s.painted,U.a0+.3,U.a1-.3,U.path,U.path+.1,me,me+.16);const X=O(u,T>0?U.a0+.4:U.a1-.4,T*U.hw),Q=O(u,T>0?U.a1-.4:U.a0+.4,T*U.hw);f.push({p:X,q:Q,n:[-u.cx*T,-u.cz*T],top:Z+.05});for(let fe=U.a0+.6;fe<U.a1-.4;fe+=.6){const[oe,te]=O(u,fe,T*(U.path+U.hw)/2+T*.05);p.push({x:oe,z:te,nx:u.cx*T,nz:u.cz*T,width:U.hw-U.path-.12,lane:"garden",s:fe})}}for(const T of[-1,1]){const H=(fe,oe,te,ie,ce,pe,de)=>Ge(fe,u,oe,te,T>0?ie:-ce,T>0?ce:-ie,pe,de);H(s.stucco,z.a0,z.a1+.3,z.hw,z.hw+.3,3.4,6.14),H(s.painted,z.a0,z.a1+.32,z.hw-.025,z.hw+.32,6.14,6.22),H(s.stucco,z.a1+.1,z.a1+.3,z.hw+.3,U.hw,0,6.14),H(s.painted,z.a1+.08,z.a1+.32,z.hw+.32,U.hw,6.14,6.22),H(s.stucco,U.a0,U.a1+.3,U.hw,U.hw+.3,Z+.07,6.14),H(s.painted,U.a0,U.a1+.3,U.hw-.025,U.hw+.32,6.14,6.22);const X=z.a1-(T>0?.98:1.38),Q=T>0?3.63:3.82;H(s.timberDark,X-.44,X+.44,z.hw-.055,z.hw,Q,5.25);for(let fe=0;fe<2;fe++){const oe=X-.395+.405*fe;H(s.shutterG,oe,oe+.385,z.hw-.071,z.hw-.055,Q+.04,5.21)}H(s.terra,X-.5,X+.5,z.hw-.2,z.hw,Q-.065,Q),s.painted.horizontal(yt(u,X-.5,X+.5,T*z.hw,T*(z.hw-.2)),Q-.065,!1);for(let fe=-4;fe<=4;fe++)H(s.ironB,X+fe*.11-.009,X+fe*.11+.009,z.hw-.168,z.hw-.15,Q,Q+.88);H(s.ironB,X-.46,X+.46,z.hw-.18,z.hw-.14,Q+.88,Q+.915);for(const fe of[X-.46,X+.44])H(s.ironB,fe,fe+.02,z.hw-.14,z.hw,Q+.88,Q+.915)}{const X=(Q,fe,oe,te,ie,ce)=>Ge(Q,u,27.85-te,27.85+te,-.52+fe,-.52+oe,ie,ce);for(const Q of[-1,1]){const fe=Q*.575;X(s.painted,Math.min(.99*Q,1.54*Q),Math.max(.99*Q,1.54*Q),.14,0,2.56);for(let oe=-3;oe<=3;oe++){const te=fe+oe*.135;X(s.ironB,te-.013,te+.013,.017,.04,2.3)}for(const oe of[.04,2.26])X(s.ironB,fe-.415,fe+.415,.021,oe,oe+.04);if(Q<0)for(let oe=0;oe<6;oe++){const te=fe-.405+oe*.135;Ge(s.timber,u,27.85+.028,27.85+.075,-.52+te,-.52+te+.133,0,2.3)}}X(s.painted,-.16,.16,.14,0,2.3),X(s.painted,-.99,.99,.14,2.3,2.56),F(27.85,-.52,1.27,.575,2.56,.16),Ge(s.painted,u,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ge(s.stucco,u,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const ne=Fs.find(T=>T.id==="6265201UF1366N_part2");if(ne){const[T,H]=[...ne.ring].sort((Se,le)=>Ke(u,...Se)[0]-Ke(u,...le)[0]).slice(0,2).sort((Se,le)=>Ke(u,...Se)[1]-Ke(u,...le)[1]),X=H[0]-T[0],Q=H[1]-T[1],fe=Math.hypot(X,Q),oe=fe/2,te=mt([(T[0]+H[0])/2,(T[1]+H[1])/2],[Q,-X]),ie=(Se,le,ge,q,g,b,A)=>Ge(Se,te,le,ge,q,g,b,A),ce=2.17,pe=1.08,de=4.22,ye=5.44,he=6.06,De=2.2;P.push(F0(te,0,oe,0,de,pe,ce,.32)),ie(s.stucco,.32,De,-oe,oe,ce+pe,he),s.soffit.horizontal(yt(te,.32,De,-pe,pe),ce+pe,!1),ie(s.painted,0,.32,-oe,oe,ye,he),ie(s.painted,-.035,.32,-.083,.083,de,ye),ie(s.painted,-.055,0,-oe,oe,ye,ye+.07),ie(s.painted,-.052,0,-oe,oe,de-.1,de),ie(s.ironB,-.065,0,-.054,.054,3.55,3.92),ie(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ie(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ie(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ie(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Se of[-.092,.092])ie(s.ironB,-.353,-.329,Se-.012,Se+.012,3.51,3.83);for(const Se of[-1,1]){const le=(ge,q,g,b,A,C,I)=>ie(ge,q,g,Se>0?b:-A,Se>0?A:-b,C,I);le(s.stucco,.32,De,pe,oe,0,ce+pe),le(s.painted,0,.32,oe-.16,oe,de,ye),le(s.timberDark,.12,.32,.083,oe-.16,de,ye);for(let ge=0;ge<3;ge++){const q=(oe-.3)/3,g=.12+ge*q;if(ge===2){le(s.timberDark,.065,.12,g,g+q-.035,de+.06,ye-.065);for(let b=0;b<14;b++){const A=de+.092+.074*b;le(s.timber,.043,.065,g+.023,g+q-.058,A,A+.042)}}else le(s.glass,.1,.12,g,g+q-.035,de+.06,ye-.065);ge<2&&le(s.timberDark,.085,.1,g,g+q-.035,de+.67,de+.703)}}for(const Se of[-1,1]){const le=Se<0?-oe+.16:.083,ge=Se<0?-.083:oe-.16;ie(s.painted,-.075,.12,le,ge,de,de+.045),s.painted.horizontal(yt(te,-.075,0,le,ge),de,!1)}for(let Se=0;Se<16;Se++){const[le,ge]=O(te,-.589,(Se-7.5)*fe/16),q=new Y0(.074,.012,5,9,Math.PI);q.rotateY(Math.atan2(-te.cz,te.cx)).translate(le,he-.081,ge),co.push(q)}Po(s,{p:H,d:[-te.cx,-te.cz],n:[-te.ax,-te.az],len:fe,H:he},1.7)}Ge(s.painted,u,U.a1-.032,U.a1+.232,-1.7,U.hw,Z,Z+.055),Ge(s.terra,u,U.a0,U.a1+.3,-1.7,U.hw,0,me-.001),Ge(s.painted,u,U.a1,U.a1+.2,-1.7,U.hw,me,Z),f.push({p:O(u,z.a0+.2,z.hw),q:O(u,z.a1-.2,z.hw),n:[-u.cx,-u.cz],top:3.4}),f.push({p:O(u,z.a1-.2,-z.hw),q:O(u,z.a0+.2,-z.hw),n:[u.cx,u.cz],top:3.4});const R=[],N=[],ee=new Ne,ve=new Ne,Pe=(T,H,X,Q)=>{const[fe,oe]=O(u,T,H),te=new Y(-Math.sign(H)*u.cx,0,-Math.sign(H)*u.cz),ie=new bo().setFromUnitVectors(new Y(0,1,0),te),ce=I0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);R.push(ce.applyQuaternion(ie).translate(fe,me+X,oe)),R.push(new is(Q,14,10).translate(fe+.045*te.x,me+X,oe+.045*te.z))};for(const{side:T,along:H,width:X,height:Q,bays:fe}of Mo){const oe=(he,De,Se,le,ge,q,g)=>Ge(he,u,De,Se,T*Ae-Math.max(T*le,T*ge),T*Ae-Math.min(T*le,T*ge),me+q,me+g),te=H-X/2,ie=H+X/2,ce=6.55,pe=eo/2,de=fe[0]-pe,ye=fe[1]+pe;for(const[he,De]of[[0,de],[fe[0]+pe,te-.1],[ie+.1,fe[1]-pe],[ye,ce-.44],[ce+.44,M]])oe(s.painted,he,De,-jo-.06,0,-me,2.65);oe(ee,de,ye,-.025,.016,-.04,p0),oe(s.painted,te-.1,ie+.1,-.3,0,Q+.08,2.65),s.painted.horizontal(yt(u,te-.1,ie+.1,T*Ae,T*(Ae+.27)),me+Q+.08,!1),oe(s.terra,te-.1,ie+.1,-.26,-.025,0,p0);for(const he of fe){const De=he-pe,Se=he+pe,le=jo,ge=p0;oe(s.terra,De,Se,-le-.04,-.025,0,ge);const q=new O0;q.moveTo(-pe,2.1),q.quadraticCurveTo(0,2.32,pe,2.1),q.lineTo(pe,2.65),q.lineTo(-pe,2.65),q.closePath();const g=new fo(q,{depth:le+.05,bevelEnabled:!1,curveSegments:18}),[b,A]=O(u,he,T*Ae+Math.min(T,0)*(le+.05));g.applyMatrix4(new o0().makeBasis(new Y(u.ax,0,u.az),new Y(0,1,0),new Y(u.cx,0,u.cz)).setPosition(b,me,A));const C=new Ue(g,e.painted);C.castShadow=C.receiveShadow=!0,t.add(C);const I=T>0&&he===fe[1],W=I?s.timberDark:s.timber,j=($,K,B,se,ke,J,ue)=>oe($,he+K,he+B,se-le,ke-le,ge+J,ge+ue);j(s.timberDark,-pe,pe,-.07,-.015,0,2.14),j(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const $ of[-1,1])j(s.timberDark,$*.438-.023,$*.438+.023,-.016,.036,0,2.045),j(W,$*.373-.036,$*.373+.036,.007,.026,.02,1.98);for(const $ of[.02,.82,1.9])j(W,-.34,.34,.007,.026,$,$+.08);for(let $=0;$<6;$++){const K=-.33+$*.11,B=W.seed;for(const[se,ke]of[[.1,.82],[.9,1.9]])I&&(W.seed=-(ke-se)),j(W,K,K+.106,.008,.017,se,ke);W.seed=B}j(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const $ of[-.11,0,.11]){const[K,B]=O(u,he+$,T*(Ae+le-.034));N.push(new Ht(.011,.011,.36,10).translate(K,me+ge+1.36,B));for(const ue of[1.19,1.53]){const[we,Me]=O(u,he+$,T*(Ae+le-.023));Jt.push(new is(.017,10,6).translate(we,me+ge+ue,Me))}const[se,ke]=O(u,he,T*(Ae+le-.051)),J=new bo().setFromUnitVectors(new Y(0,1,0),new Y(u.ax,0,u.az));N.push(new Ht(.01,.01,.36,10).applyQuaternion(J).translate(se,me+ge+1.36+$,ke))}if(Pe(he-.32,T*(Ae+le-.025),ge+.86,.03),I)oe(s.terra,he-.307,he+.307,-.82,-.203,ge,ge+.004);else{oe(s.painted,he-.37,he+.37,-.82,-.14,ge,ge+.004);const $=(K,B)=>{const se=T*(Ae+B);ve.horizontal(yt(u,K-.035,K+.035,se-.035,se+.035),me+ge+.006,!0,(ke,J)=>{const[ue,we]=Ke(u,ke,J);return[.5-T*(ue-K)/.07,.5+T*(we-se)/.07]})};for(let K=0;K<10;K++)$(he+(K-4.5)*.073,.18);for(const K of[-1,1])for(let B=1;B<=8;B++)$(he+K*.3285,.18+B*.073)}oe(s.coir,he-.29,he+.29,-.81,-.22,ge+.004,ge+.019),oe(s.painted,De,De+.022,-.46,-.38,1.16,1.25)}oe(s.timberDark,te-.1,ie+.1,-.25,-.19,p0,Q+.08);for(const he of[te-.1,ie])oe(s.timberDark,he,he+.1,-.19,-.135,p0,Q),oe(s.timber,he+.016,he+.084,-.135,-.128,p0,Q);oe(s.timberDark,te-.1,ie+.1,-.19,-.135,Q,Q+.08),oe(s.timber,te-.084,ie+.084,-.135,-.128,Q,Q+.064);for(const he of[te,H]){const De=he+X/2;oe(s.timberDark,he+.004,De-.004,-.19,-.16,p0+.004,Q);for(const[Se,le]of[[.12,.79],[.9,Q-.1]]){const ge=(g,b)=>{const A=he+.06+g,C=De-.06-g,I=Se+g,W=le-g,j=(K,B)=>{const[se,ke]=O(u,K,T*(Ae+b));return[se,me+B,ke]},$=[j(A,I),j(C,I),j(C,W),j(A,W)];return T===1?$.reverse():$};let q=ge(0,.16);for(const[g,b]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const A=ge(g,b);for(let C=0;C<4;++C){const I=(C+1)%4;(g===.028||g===.037?s.timber:s.timberDark).quad(q[C],q[I],A[I],A[C])}q=A}s.timber.quad(q[0],q[1],q[2],q[3],he,Se)}}for(const he of[-.042,.042])for(const De of[.24,.85,1.81]){const[Se,le]=O(u,H+he,T*(Ae+.154));R.push(I0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Se,me+De-.03,le,10))}Pe(H+T*(X/2-.042),T*(Ae+.16),.85,.021),oe(s.painted,ce-.44,ce+.44,-.3,0,0,.97),oe(s.painted,ce-.44,ce+.44,-.3,0,2.08,2.65),s.painted.horizontal(yt(u,ce-.44,ce+.44,T*Ae,T*(Ae+.17)),me+2.08,!1),oe(s.terra,ce-.46,ce+.46,-.25,.065,.96,1),s.terra.horizontal(yt(u,ce-.46,ce+.46,T*Ae,T*(Ae-.065)),me+.96,!1),oe(s.timberDark,ce-.44,ce+.44,-.25,-.17,1,2.08),Ot(s,oe,ce-.44,ce,1,2.08,-.16,s.timberDark),Ot(s,oe,ce,ce+.44,1,2.08,-.16,s.timberDark),oe(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])oe(s.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])oe(s.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const De=.198+.0224*he;oe(s.painted,5.604,5.876,.004,.014,De,De+.019)}}const ze=new Ue(J0(N),e.ironGreen);ze.name="elena-door-grilles",ze.castShadow=ze.receiveShadow=!0,t.add(ze);const Le=new Ue(J0(R),e.brass);Le.name="elena-brass-knobs",t.add(Le);const Xe=Rt.signs[0],[ct,dt]=O(u,Math.min(Xe.along,m-Xe.width/2-.05),Ae);i.push({x:ct,z:dt,y:me+Xe.up,nx:-u.cx,nz:-u.cz,text:Xe.text.join(" "),w:Xe.width});const $e=Rt.hatch;Ge(s.painted,u,$e.along-$e.width/2,$e.along+$e.width/2,Ae-.025,Ae,$e.up-$e.height/2,$e.up+$e.height/2);const et=new Ne;Ks(s,u,Rt.lantern.along,M0,et);const[re,_e]=O(u,Rt.lantern.along,0),Fe=new Ue(I0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],re,M0-.386,_e,16),e.ceramicWhite);Fe.name="elena-unlit-globe",t.add(Fe);{const T=O(u,-.3,Ae+.3),H=O(u,-.3,-Ae-.3),X=H[0]-T[0],Q=H[1]-T[1],fe=Math.hypot(X,Q),oe=[X/fe,Q/fe];Po(s,{p:T,d:oe,n:[oe[1],-oe[0]],len:fe,H:w})}{const T=n0.gateway,H=T.opening[1],X=T.thickness/2,Q=new O0;Q.moveTo(-H-.16,0),Q.lineTo(-H,0),Q.lineTo(-H,T.archSpring),Q.absellipse(0,T.archSpring,H,T.archCrown-T.archSpring,Math.PI,0,!0,0),Q.lineTo(H,0),Q.lineTo(H+.16,0),Q.lineTo(H+.16,T.top-.13),Q.quadraticCurveTo(0,T.top+.13,-H-.16,T.top-.13);const fe=new fo(Q,{depth:T.thickness,bevelEnabled:!1,curveSegments:24});fe.rotateY(Math.atan2(zt.ax,zt.az));const[oe,te]=O(zt,-X,0);fe.translate(oe,0,te),P.push(fe);const ie=new O0,ce=T.top-.13;ie.moveTo(-.98,ce-.02),ie.quadraticCurveTo(0,ce+.27,.98,ce-.02),ie.lineTo(.98,ce+.065),ie.quadraticCurveTo(0,ce+.355,-.98,ce+.065);const pe=new fo(ie,{depth:.42,bevelEnabled:!1,curveSegments:24}),[de,ye]=O(zt,-.21,0);pe.rotateY(Math.atan2(zt.ax,zt.az)).translate(de,0,ye),P.push(pe);for(const[b,A,C]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const I=C/2;Ge(s.ironB,zt,b-I,b+I,A-I,A+I,0,.004),Ge(s.rubber,zt,b-I+.011,b+I-.011,A-I+.011,A+I-.011,.004,.007),Ge(s.ironB,zt,b-.016,b+.016,A-.04,A+.04,.007,.009)}for(const b of T.points){const A=Ke(zt,b[0],b[1])[1],C=Math.sign(A),I=(J,ue,we,Me,Ie,Ce,Ve)=>Ge(J,zt,ue,we,Math.min(Me*C,Ie*C),Math.max(Me*C,Ie*C),Ce,Ve);I(s.stucco,-X,X,H+.15,Math.abs(A),0,T.height),I(s.painted,-X-.025,X+.025,H+.14,Math.abs(A),1.99,2.06);for(let J=0;J<=8;J++){const ue=-.9+.091*J,we=J===0||J===8?.018:.009;I(s.ironG,ue-we,ue+we,H-.044,H-.016,.045,1.99)}for(const J of[.045,.26,1.01,1.78,1.96])I(s.ironG,-.92,-.15,H-.05,H,J,J+.032);for(const J of[.23,1.54])I(s.ironB,-.22,-.1,H-.06,H+.04,J,J+.07);const W=C>0?1.36:1.15;I(s.painted,.13,8.75,W,W+.18,0,C>0?2.78:1.88),I(s.painted,.13,8.75,W-.025,W+.205,1.87,1.94);const j=C>0?2.55:1.02,$=C>0?1.62:1.07;I(s.timberDark,j,j+$,W-.03,W,.62,2.02);for(let J=0;J<28;J++)I(s.timber,j,j+$,W-.045,W-.03,.63+J*.049,.67+J*.049);I(s.painted,j-.065,j+$+.065,W-.22,W,.51,.6),I(s.terra,j-.08,j+$+.08,W-.24,W,.6,.635);for(let J=0;J<=12;J++){const ue=j+$*J/12;I(s.ironG,ue-.011,ue+.011,W-.212,W-.19,.63,2.07)}for(const J of[.7,1.46,2.04]){I(s.ironG,j,j+$,W-.22,W-.18,J,J+.028);for(const ue of[j,j+$])I(s.ironG,ue-.012,ue+.012,W-.2,W,J,J+.028)}for(const J of[1.3,2.2,4.7,5.6,6.5,7.4])I(s.painted,J-.4,J+.4,.79,W,0,.31),I(s.coir,J-.36,J+.36,.84,W-.05,.31,.32);const[K,B]=O(zt,.16,C*1.01),[se,ke]=O(zt,.16,C*2.38);f.push({p:[K,B],q:[se,ke],n:[-zt.ax,-zt.az],top:2.42,base:1.65})}const he=Qs.walls.find(b=>b.id==="elena-north-corner-patio-wall");for(let b=0;b<2;b++){const A=he.points[b],C=he.points[b+1],I=Math.hypot(C[0]-A[0],C[1]-A[1]),W=[(C[0]-A[0])/I,(C[1]-A[1])/I],j=[W[1],-W[0]],$={p:A,d:W,n:j,H:he.height},K=to($);K(s.stucco,b===1?.012:-.12,I,-he.thickness,0,0,he.height),K(s.painted,-.14,I+.14,-he.thickness-.03,.04,he.height,he.height+.065);const B=(se,ke=0)=>[A[0]+se*W[0]+ke*j[0],A[1]+se*W[1]+ke*j[1]];if(b)Jn(s,K,Ho.lamp.at,Ho.lamp.y-.33,n,$);else{const{centre:se,y:ke,tileW:J,words:ue,gap:we}=Ho.sign,[Me,Ie]=B(se-.04);i.push({x:Me,z:Ie,y:ke,nx:j[0],nz:j[1],text:ue.join(" "),w:ue.join("").length*J+2*we});const Ce=he.doors[0],Ve=Math.hypot(Ce.at[0]-A[0],Ce.at[1]-A[1]);for(let Ze=0;Ze<10;Ze++){const st=Ve+Ce.width*(Ze/10-.5);K(s.timberDark,st,st+Ce.width/10-.003,0,.046,0,Ce.height)}K(s.ironB,Ve-.07,Ve-.035,.04,.1,1.07,1.14)}for(const se of Ho.climbers.filter(ke=>ke.segment===b))f.push({p:B(se.from),q:B(se.to),n:j,top:se.base+se.height-.17,base:se.base,stemAt:b===0?.36:void 0})}const De=s0.doorWidth/2;Ge(s.painted,l,-2.5/2,s0.wallWidth/2,-.09,.09,0,s0.wallHeight+s0.rise);for(const b of s0.steps){Ge(s.painted,l,-b.width/2,b.width/2,b.front,b.back,0,b.top-.02);for(let A=0;A<6;A++){const C=b.width*(A/6-.5);Ge(s.terra,l,C,C+b.width/6-.004,b.front,b.back-.004,b.top-.02,b.top)}}for(let b=0;b<9;b++){const A=De*(2*b/9-1);Ge(s.timberDark,l,A,A+2*De/9-.003,-.115,-.086,s0.rise,s0.rise+s0.doorHeight)}for(const b of[-De-s0.frame.width,De])Ge(s.painted,l,b,b+s0.frame.width,-.15,.1,0,2.36);Ge(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),Ge(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const Se=Qs.walls.find(b=>b.id==="cervantes-north-garden-wall-west"),[le,ge]=Se.points,q=mt(ge,[le[0]-ge[0],le[1]-ge[1]]),g=Math.hypot(le[0]-ge[0],le[1]-ge[1]);Ge(s.painted,q,0,g,-.11,.11,0,Se.height+Be),Ge(s.painted,q,0,g,-.14,.14,Se.height+Be,Se.height+Be+.065);for(const b of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:O(q,b,-.13),q:O(q,b+2.12,-.13),n:[-q.cx,-q.cz],top:2.75,base:1.25});for(const b of[-.535,-.175])Ge(s.ironB,Mt,-1.015,-.665,b-.175,b+.175,0,.004),Ge(o,Mt,-1.004,-.676,b-.164,b+.164,.004,.006);_0.forEach((b,A)=>{const C=Be*(A+1)/_0.length;Ge(s.painted,Mt,b,_0[A+1]??It,.02,.78,0,C-.005),Ge(o,Mt,b-.016,b+.095,.01,.78,C-.043,C+.004)})}Yi(s,e,t,i,f);const He=xt,je=6.05;Ge(s.stucco,He,Zt,qt,-rt-.3,-rt,0,je),Ge(s.stucco,He,Zt,qt,rt,rt+.3,0,je),Ge(s.painted,He,Zt,qt,-rt,rt,a0,a0+.25),Ge(s.stucco,He,Zt,qt,-rt-.3,rt+.3,je-.2,je),s.soffit.horizontal(yt(He,Zt,qt,-rt,rt),a0,!1),P.push(F0(He,Zt-.3,rt+.3,0,je,rt-.1,Be+1.48,.3)),P.push(F0(He,qt-.3,rt+.3,0,je,1.1,Be+1.73,.3));{const[T,H]=O(He,3.4,0);Ks(s,He,3.4,a0),r.push({x:T,y:a0-.39,z:H}),n.push({x:T,y:a0-.39,z:H,hanging:!0});const X=O(He,Zt-.3,-rt-.3),Q=O(He,Zt-.3,rt+.3),fe=Q[0]-X[0],oe=Q[1]-X[1],te=Math.hypot(fe,oe),ie=[fe/te,oe/te];Po(s,{p:X,d:ie,n:[ie[1],-ie[0]],len:te,H:je});const ce=O(He,1.68,rt-.01);i.push({x:ce[0],y:Be+1.74,z:ce[1],nx:-He.cx,nz:-He.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const pe of[-1,1]){const de=(ye,he,De,Se,le,ge,q)=>Ge(ye,He,he,De,pe*rt-Math.max(pe*Se,pe*le),pe*rt-Math.min(pe*Se,pe*le),Be+ge,Be+q);de(s.painted,Zt,7.1,0,.045,0,.14),de(s.timberDark,2.24,3.96,0,.084,0,2.3),de(s.painted,2.18,4.02,0,.26,0,.095),de(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ye of[2.33,3.11]){de(s.timber,ye,ye+.76,.084,.11,.11,2.22);for(const[he,De]of[[.2,.86],[.97,2.13]])de(s.timberDark,ye+.08,ye+.68,.11,.132,he,De),de(s.timber,ye+.11,ye+.65,.132,.145,he+.035,De-.035)}for(const ye of[3.02,3.16])de(s.ironB,ye,ye+.034,.11,.19,.92,.98);de(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ye=0;ye<18;ye++)de(s.timber,5.16,5.88,.035,.056,1.04+.055*ye,1.08+.055*ye);de(s.terra,5.08,5.96,0,.13,.96,1)}}{const T=r0.find(ye=>ye.id==="miguel-inner"),H=T.pts[T.pts.length-2],X=T.pts[T.pts.length-1],Q=mt(H,[X[0]-H[0],X[1]-H[1]]),fe=Math.hypot(X[0]-H[0],X[1]-H[1]);P.push(F0(Q,fe-.6,2.6,0,3.6,.85,Be+2,.35));for(const ye of[-1,1]){const he=(le,ge,q,g,b,A,C)=>Ge(le,pt,ge,q,ye>0?g:-b,ye>0?b:-g,Be+A,Be+C);he(s.painted,-.36,Vt-.94,1.27,1.55,0,3.4),he(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const le of[1.14,1.85]){for(const[ge,q]of[[.12,.84],[.95,2.15]])he(s.timber,le,le+.65,1.18,1.2,ge,q);he(s.ironB,le+.53,le+.58,1.13,1.19,.89,.95)}he(s.painted,1.03,2.63,1.03,1.265,0,.08);const De=O(pt,Vt-1,ye*.54),Se=O(pt,Vt-1,ye*1.7);f.push({p:De,q:Se,n:[-pt.ax,-pt.az],top:3.28,base:2.48})}s.soffit.horizontal(yt(pt,-.35,Vt,-1.27,1.27),a0,!1),Ge(s.painted,pt,-.35,Vt,-1.4,1.4,a0,a0+.24);for(const ye of[2.55,7.35])Ks(s,pt,ye,a0);for(const ye of[-1,1]){const he=1.27*ye,De=Math.min(he,he-ye*.05),Se=Math.max(he,he-ye*.05);Ge(s.timberDark,pt,6.35,7.26,De,Se,Be,Be+2.14);for(let le=0;le<3;le++)Ge(s.timber,pt,6.43,7.18,De-.02,Se+.02,Be+.16+le*.63,Be+.71+le*.63)}P.push(F0(pt,Vt-1.18,1.55,0,4,1.05,Be+1.68,.24));const oe=O(Q,fe-.6,2.6),te=O(Q,fe-.6,-2.6),ie=te[0]-oe[0],ce=te[1]-oe[1],pe=Math.hypot(ie,ce),de=[ie/pe,ce/pe];Po(s,{p:oe,d:de,n:[de[1],-de[0]],len:pe,H:3.6})}const kt=(T,H)=>{const[X,Q]=Ke(Mt,T,H);return X>-.95&&X<4.3&&Q<0},wt=(T,H)=>hn(v,T,H),At=(T,H)=>Ft(Gt[1],T,H,.35)||Ft(Gt[2],T,H,.35)||Ft(Gt[3],T,H,.35)||Ft(Gt[0],T,H,.1);for(const T of r0){let H=0;for(let X=0;X+1<T.pts.length;X++){const Q=T.pts[X],fe=T.pts[X+1],oe=Math.hypot(fe[0]-Q[0],fe[1]-Q[1]),te=[(fe[0]-Q[0])/oe,(fe[1]-Q[1])/oe];for(const ie of[-1,1]){const ce=[-te[1]*ie,te[0]*ie],pe=.3;let de=null,ye=null;const he=Se=>{if(de===null)return;const le=de,ge=Se,q=Q[0]+te[0]*((le+ge)/2)+ce[0]*(T.hw+.06),g=Q[1]+te[1]*((le+ge)/2)+ce[1]*(T.hw+.06),b=jn(q,g);if(T.id==="cervantes"&&ie>0&&(X===2||X===1&&le>oe-1.3)){de=null;return}if(T.id==="cervantes"&&X===2){const A=(I,W,j)=>[Q[0]+te[0]*I+ce[0]*W,j,Q[1]+te[1]*I+ce[1]*W],C=[le,...le<It&&ge>It?[It]:[],ge];for(let I=1;I<C.length;I++){const W=C[I-1],j=C[I],$=.18+Be*Math.min(1,W/It),K=.18+Be*Math.min(1,j/It),B=ie>0?.75:.87,se=1.62-B;s.painted.quad(A(W,B,$),A(W,se,$),A(j,se,K),A(j,B,K)),s.painted.quad(A(W,B,0),A(W,B,$),A(j,B,K),A(j,B,0)),s.painted.quad(A(j,se,0),A(j,se,K),A(W,se,$),A(W,se,0))}de=null;return}s.painted.obox(q,g,te[0],te[1],ge-le,.12,0,b+.2),de=null},De=Se=>{if(ye===null)return;const le=ye,ge=Se;if(ge-le>.5){const q=T.front+.13,g=Q[0]+te[0]*((le+ge)/2)+ce[0]*q,b=Q[1]+te[1]*((le+ge)/2)+ce[1]*q,A=T.id==="cervantes"&&ta(g,b)?us([s.stucco.idx,s.painted.idx]):void 0,C=1.85;s.stucco.obox(g,b,te[0],te[1],ge-le,.26,-.02,C),s.painted.obox(g,b,te[0],te[1],ge-le+.02,.32,C,C+.06),s.painted.obox(g,b,te[0],te[1],ge-le,.2,C+.06,C+.12),A==null||A();const I=[Q[0]+te[0]*le+ce[0]*T.front,Q[1]+te[1]*le+ce[1]*T.front],W=[Q[0]+te[0]*ge+ce[0]*T.front,Q[1]+te[1]*ge+ce[1]*T.front];f.push({p:I,q:W,n:[-ce[0],-ce[1]],top:C+.1})}ye=null};for(let Se=0;Se<oe;Se+=pe){const le=Se+pe/2,ge=Q[0]+te[0]*le+ce[0]*(T.hw+.06),q=Q[1]+te[1]*le+ce[1]*(T.hw+.06);let g=!wt(ge,q)&&!At(ge,q);for(const Me of r0)Me!==T&&W0(Me,ge,q).d<Me.hw+.1&&(g=!1);for(const Me of Gt)Ft(Me,ge,q,.05)&&(g=!1);ge>We.x0&&ge<We.x1&&q>We.z0&&q<We.z1&&(g=!1);const b=T.id==="pool-link"||T.id==="elena-north"&&le<_n+8.8,A=T.id==="cervantes"&&ie>0&&Math.abs(Ke(l,ge,q)[0])<.72,C=T===Ln||T===Aa&&(X>0||le>29.6||le<(ie>0?18.6:10)),I=T.id==="cervantes"&&ie<0&&kt(ge,q);(A||b||C||I)&&(g=!1);const W=T.id==="cervantes"&&ta(ge,q);g&&!W&&de===null&&(de=Se),(!g||W)&&he(Se);const j=Q[0]+te[0]*le+ce[0]*(T.front+.15),$=Q[1]+te[1]*le+ce[1]*(T.front+.15);let K=!wt(j,$)&&!At(j,$)&&!pa(j,$,.3);for(const Me of r0)Me!==T&&W0(Me,j,$).d<Me.front+.05&&(K=!1);Math.hypot(j+145.08,$-52.69)<3.3&&(K=!1),(C||I||b||T.id==="elena-north"&&ie>0&&le>33||T.id==="cervantes"&&ie>0&&H+le>12.5)&&(K=!1),K&&ye===null&&(ye=Se),K||De(Se);const B=(T.hw+.15+T.front)/2,se=Q[0]+te[0]*le+ce[0]*B,ke=Q[1]+te[1]*le+ce[1]*B,[J,ue]=Ke(Mt,se,ke);!(J>-.8&&J<4.2&&ue<-.7&&ue>-3)&&g&&!wt(se,ke)&&!pa(se,ke,.1)&&Math.round(le/pe)%2===0&&p.push({x:se,z:ke,nx:ce[0],nz:ce[1],width:T.front-T.hw-.2,lane:T.id,s:H+le})}he(oe),De(oe)}H+=oe}}s.painted.obox((We.x0+We.x1)/2,We.z1+.1,1,0,We.x1-We.x0,.2,0,.5),Xi(s),Ki(s),Zi(t,e);const Re=(T,H,X=!0,Q="")=>{if(!T.vertexCount)return;const fe=new Ue(T.build(),H);fe.castShadow=X,fe.receiveShadow=!0,fe.name=Q,t.add(fe)};Re(ee,Oe({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Re(et,Oe({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:h0},surface:`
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
}`}),!1,"elena-pendant-glass"),Re(a,Bn(),!0,"eva-whitewash"),Re(s.stucco,e.stucco,!0,"stucco"),Re(s.painted,e.painted,!0,"painted"),Re(s.glass,e.glass,!1,"glass"),Re(s.timber,e.timber,!0,"timber"),Re(s.timberDark,e.timberDark,!0,"timberDark"),Re(s.ironG,e.ironGreen,!0,"ironG"),Re(s.ironB,e.ironBlack,!0,"ironB"),Re(s.terra,e.terracotta,!0,"terra"),Re(s.eaveClay,e.pot,!0,"eave-course"),Re(s.roof,e.roof,!0,"roof"),Re(s.soffit,e.painted,!1,"soffit"),Re(s.lantern,e.lanternPane,!1,"lantern"),Re(s.pane,e.lanternPane,!1,"lantern-panes");{const T=new is(.032,12,8);for(const H of r){const X=new Ue(T,e.bulb);X.position.set(H.x,H.y,H.z),X.scale.set(1,1.35,1),t.add(X)}}if(Jt.length){const T=new Ue(J0(Jt),e.ironBlack);T.castShadow=!0,T.receiveShadow=!0,T.name="lantern-iron",t.add(T)}if(co.length){const T=new Ue(J0(co),e.terracotta);T.castShadow=!0,T.receiveShadow=!0,T.name="tile-mouths",t.add(T)}Re(o,e.junctionStone,!0,"elena-inserts"),Re(ve,ac(),!1,"elena-lion-border"),Re(s.ceramic,e.ceramicBlue,!1,"ceramic"),Re(s.awning,e.awning,!0,"awnings"),Re(s.shutterG,e.timberGreen,!0,"shutters-green"),Re(s.coir,e.coir,!1,"doormats"),Re(s.hose,e.hose,!0,"hose"),Re(s.rubber,e.rubber,!1,"rubber");for(const[T,H]of P.entries()){const X=new Ue(H,T<2?e.painted:e.stucco);X.castShadow=!0,X.receiveShadow=!0,t.add(X)}{const[T,H]=O(be,jt/2,0),[X,Q]=O(xt,qt/2,0),fe=te=>Math.min(Math.hypot(te[0]-T,te[1]-H),Math.hypot(te[0]-X,te[1]-Q)),oe=fs.slice().sort((te,ie)=>fe(te)-fe(ie)).slice(0,24);qe.uStains.value.forEach((te,ie)=>oe[ie]?te.set(oe[ie][0],oe[ie][1],oe[ie][2],oe[ie][3]):te.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:f,beds:p,signs:i,bulbs:r}}function uc(){return{stucco:en(),stuccoWarm:en(new Te(1,.97,.92),"stuccoWarm"),painted:ci(),glass:di(),timber:Jo(new Te(.3,.15,.07),"timber"),timberDark:Jo(new Te(.16,.085,.045),"timberDark"),timberBench:Jo(new Te(.11,.07,.045),"timberBench"),ironGreen:fa(new Te(.035,.085,.055),"ironGreen"),ironBlack:fa(new Te(.018,.018,.02),"ironBlack"),terracotta:fi(),rubber:hi(),roof:ui(),leaves:Us("leaves",.72),bracts:Us("bracts",.6),fronds:Us("fronds",.5),bark:ha(),palmBark:ha(new Te(.24,.19,.13),"palmbark"),pot:vi(),ceramicBlue:gs(null,new Te(.55,.62,.78),"ceramicBlue"),ceramicWhite:gs(null,new Te(.8,.8,.76),"ceramicWhite"),coping:mi(),steel:xi(),poolTile:yi(),awning:pi(),lantern:tn(7),lanternPane:Mi(),bulb:tn(55),foliageCore:wi(),brass:gi(),lawnLime:Oe({key:"elena-rim",surface:`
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
}`}),junctionStone:Oe({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Oe({key:"elena-turf",uniforms:{uPoolPlan:{value:In()}},surface:`
${Rn}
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
}`}),cushion:so(new Te(.72,.68,.6),"cushion"),lounger:so(new Te(.75,.74,.72),"loungerframe"),lifeRing:so(new Te(.75,.12,.06),"lifering"),lifeRingWhite:so(new Te(.8,.8,.78),"liferingw"),soil:so(new Te(.12,.08,.05),"soil"),timberGreen:Jo(new Te(.035,.11,.06),"timberGreen"),coir:Si(),hose:so(new Te(.03,.22,.06),"hose"),soilMound:ki()}}function dc(e,o,t){const{water:a,id:s}=o,r=new Ne,n=new Ne,f=new Ne;f.horizontal(a,Qr);const p=a.map(([i,h],c)=>{const[v,d]=a[(c+a.length-1)%a.length],[u,w]=a[(c+1)%a.length],M=Math.hypot(w-d,u-v);return(x,m)=>[i+(w-d)*x/M,m,h-(u-v)*x/M]});let l=0;for(let i=0;i<a.length;i++){const h=(i+1)%a.length,c=p[i],v=p[h],d=l+Math.hypot(a[i][0]-a[h][0],a[i][1]-a[h][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[d,-.4],[d,0],[l,0]);const u=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<u.length;w++){const M=u[w-1],x=u[w];r.quadUV(c(...M),v(...M),v(...x),c(...x),[l,0],[d,0],[d,.03],[l,.03])}l=d}for(const[i,h,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[f,bi(o),"water"]]){const v=new Ue(i.build(),h);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function pc(e,o){const t=new Xt;t.name="pool-gardens";const a=[];for(const c of o)dc(t,c,e);const s=[],r=(c,v=.022)=>{const d=new Ms(c.map(u=>new Y(...u)));s.push(new Sa(d,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new Ht(.055,.07,.028,16).translate(c,.014,v))};function f(c,v,d){const[u,w]=d,M=v[0]-c[0],x=v[1]-c[1],m=Math.hypot(M,x);for(const k of[-1,1]){const[S,P]=k<0?c:v,z=u+M*k/2,y=w+x*k/2;n(S,P),r([[S,0,P],[S,.59,P],[(S+z)/2,.79,(P+y)/2],[z,.56,y],[z,-.96,y]]),a.push({x:S,z:P,r:.09})}for(const k of[-.12,-.44,-.76])s.push(new Io(m,.028,.1).rotateY(-Math.atan2(x,M)).translate(u,k,w))}for(const c of o)for(const v of c.ladders??[])f(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,d],forward:[u,w]}=c;for(const M of[-.35,.35]){const x=(k,S)=>[v+k*u-M*w,S,d+k*w+M*u],m=x(-.35,0);n(m[0],m[2]),r([m,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),a.push({x:m[0],z:m[2],r:.08})}}for(const[c,v]of o.flatMap(d=>d.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Ht(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Ht(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const p=[],l=[];for(const[c,v]of o.flatMap(d=>d.covers??[]))p.push(new Ht(.14,.14,.008,48).translate(c,.004,v)),l.push(new Ht(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(d=>d.drains??[])){const d=new Ne;d.box(c-.19,0,v-.19,c+.19,.006,v+.19),p.push(d.build()),l.push(new Ht(.15,.15,.006,48).translate(c,.009,v));for(const u of[.054,.079,.104,.129])s.push(new Y0(u,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let u=0;u<4;u++)s.push(new Io(.27,.005,.008).rotateY(u*Math.PI/4).translate(c,.014,v));s.push(new Ht(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[p,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const d=new Ue(J0(c),v);d.receiveShadow=!0,t.add(d)}const i=[],h=[];for(const{centre:c,rings:v}of o)for(const[d,u]of v??[]){const w=Math.atan2(c[0]-d,c[1]-u);n(d,u),s.push(new Ht(.025,.031,1.23,12).translate(d,.615,u));const M=x=>x.translate(0,0,.104).rotateY(w).translate(d,.92,u);s.push(new Io(.042,.04,.21).rotateY(w).translate(d+.08*Math.sin(w),1.135,u+.08*Math.cos(w))),i.push(M(new Y0(.287,.064,14,56)));for(let x=0;x<4;x++)h.push(M(new Y0(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),h.push(M(new Y0(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));a.push({x:d,z:u,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!c.length)continue;const d=new Ue(J0(c),v);d.castShadow=d.receiveShadow=!0,t.add(d)}return{group:t,obstacles:a}}function vc(e){const{group:o,obstacles:t}=pc(e,[Ds,As]),a=new Ne,s=new Ne;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let f=0;f<10;f++)a.box(n-.228,.062+.04*f,.454,n+.228,.09+.04*f,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const f=new Ue(r.build(),n);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function mc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<n;p++)r.beginPath(),r.moveTo(p/n*512,0),r.lineTo(p/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let p=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(p,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,p+i/2,50,i-6),p+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const p=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(r.fillStyle="#181923",r.fillRect(i*p+1,0,p-2,a),r.fillStyle="#fffced",r.fillText(l,(i+.5)*p,a*.54,p-5))})}const f=new ys(s);return f.colorSpace=Ma,f.anisotropy=4,f}function Do(e,o=18){return new Sn(e.map(([t,a])=>new St(t,a)),o)}function gc(e,o){const t=new Xt;t.name="props";const a=[],s=[];for(const m of o.signs){const k=m.text.length<=3?.18:.22,S=new Mn(m.w,k),P=gs(mc(m.text,m.w),new Te(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),z=new Ue(S,P);z.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),z.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(z)}const r=Do([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Do([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Do([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Do([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Do(l,32),h=i.getIndex().array,c=(l.length-1)*6,v=[],d=[];for(let m=0;m<h.length;m+=c){const k=m+c;v.push(...h.subarray(m,k-6)),d.push(...h.subarray(k-6,k))}i.setIndex(v.concat(d)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,d.length,1);const u=Oe({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${me.toFixed(4)};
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
    }`}),w=(m,k,S,P,z="none",y=!1,D=0)=>{const E=D?new Ue(i,[u,e.soil]):new Ue(y?f:P?r:n,y?e.ceramicBlue:e.pot);D&&!P&&E.scale.set(.66,.64,.66),E.position.set(m,k+(D?.012*(P?1:.7):.03),S);const _=new Ue(p,D?u:e.pot);_.position.set(m,k,S),_.scale.setScalar(P?1:.7),_.receiveShadow=!0,t.add(_),E.rotation.y=m*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const V=P?.5:y?.55:.31;a.push({x:m,y:k+V+(D&&P?.47-D*.055:P?.45:.26),z:S,r:D&&P?.46:P?.48:.28,n:P?520:180,flower:z,hall:!!D}),s.push({x:m,z:S,r:P?.38:.25})};for(const m of[-1,1]){const[k,S]=O(be,8.25,m);w(k,me,S,!0,"none",!1,m)}const M=new Ne,x=new Ne;for(const[m,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,P]=O(be,m,k),z=(y,D,E,_,V,L,F)=>{const[U,Z]=O(be,m+D,k+E);y.obox(U,Z,be.ax,be.az,_,V,me+L,me+F)};z(M,0,0,.677,.395,0,.255),z(x,0,0,.636,.357,.255,.292);for(const y of[-1,1])z(M,y*.33,0,.04,.42,.255,.314),z(M,0,y*.19,.62,.04,.255,.314);s.push({x:S,z:P,r:.25}),a.push({x:S,y:me+.57,z:P,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[D,E]=O(be,m+.24*y,k);a.push({x:D,y:me+.81+y*.23+(k>0?.12:0),z:E,r:.34+.03*y,n:235,hall:!0})}}for(const m of[new Ue(M.build(),e.painted),new Ue(x.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,k,S]of[[1.78,-rt+.35,!0],[1.68,rt-.35,!0],[5.6,-rt+.3,!1]]){const[P,z]=O(xt,m,k);w(P,Be,z,S,"none",!S)}for(const m of[-1,1]){const[k,S]=O(pt,Vt-1.72,m*.86);w(k,Be,S,!1,"red")}for(const[m,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(m,0,k,!1,"red");{const m=new Ne,[k,S]=O(xt,5.75,rt-.28),P=xt.ax,z=xt.az;for(let D=-2;D<=2;D++)m.obox(k+xt.cx*D*.082,S+xt.cz*D*.082,P,z,1.5,.074,.42,.46);for(const D of[.55,.67,.79])m.obox(k+xt.cx*.17,S+xt.cz*.17,P,z,1.5,.045,D,D+.105);for(const D of[-.65,.65])m.obox(k+P*D,S+z*D,P,z,.06,.4,0,.42),m.obox(k+P*D+xt.cx*.17,S+z*D+xt.cz*.17,P,z,.05,.05,.42,.9);const y=new Ue(m.build().translate(0,Be,0),e.timberBench);y.castShadow=!0,y.receiveShadow=!0,t.add(y),s.push({x:k+P*.5,z:S+z*.5,r:.35},{x:k-P*.5,z:S-z*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const wc=`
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
}`,xc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function bc(e){const o=new Xt;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)n[d*4]=Math.random(),n[d*4+1]=Math.random(),n[d*4+2]=Math.random(),n[d*4+3]=Math.random();const f=new i0;f.setAttribute("position",new Ia(r,3)),f.setAttribute("aSeed",new Ia(n,4));const p=s.a1-s.a0,l=s.c1-s.c0,i=new ba({vertexShader:wc,fragmentShader:xc,uniforms:{uTime:qe.uTime,uSunColor:qe.uSunColor,tShadow:{value:null},uShadowMat:{value:new o0},uBoxMin:{value:new Y(0,s.y0,0)},uBoxSize:{value:new Y(p,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:A1,depthWrite:!1,transparent:!0}),h=new E1(f,i);h.frustumCulled=!1;const[c,v]=O(s.f,s.a0,s.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new Y(s.f.ax,0,s.f.az),new Y(0,1,0),new Y(s.f.cx,0,s.f.cz)),h.matrix.setPosition(c,0,v),h.renderOrder=20,o.add(h),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const f of t)f.uniforms.tShadow.value=n?n.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!n}}}async function yc(e,o,t){const a=new Xt;a.name="world";const s=uc(),r=()=>new Promise(R=>setTimeout(R,0));o(.05,"Laying the terracotta");const n=li(Ai(Ti)),f=new Ue(Li(Xn),n);f.receiveShadow=!0,f.name="ground",a.add(f);{const R=new i0,N=[[1,jt,-Ae,.12],[Rt.level.rampLength,jt,.12,Ae],[jt,vt.a1,-vt.hw,vt.hw],[Dt.a0,Dt.a1+.3,-1.7,Dt.hw]],ee=[],ve=[];for(const[Le,Xe,ct,dt]of N){const $e=ee.length/3;for(const[et,re]of[[Le,ct],[Xe,ct],[Xe,dt],[Le,dt]]){const[_e,Fe]=O(be,et,re);ee.push(_e,me,Fe)}ve.push($e,$e+2,$e+1,$e,$e+3,$e+2)}if(R.setAttribute("position",new ut(ee,3)),R.setAttribute("normal",new ut(ee.map((Le,Xe)=>Xe%3===1?1:0),3)),R.setAttribute("uv",new ut(new Array(ee.length/3*2).fill(0),2)),R.setIndex(ve),R.computeVertexNormals(),R.getAttribute("normal").getY(0)<0){for(let Le=0;Le<ve.length;Le+=3)[ve[Le+1],ve[Le+2]]=[ve[Le+2],ve[Le+1]];R.setIndex(ve),R.computeVertexNormals()}const ze=new Ue(R,n);ze.receiveShadow=!0,a.add(ze)}await r();const p=new Ne,l=(R,N,ee,ve,Pe,ze,Le=ze)=>{const Xe=(ct,dt,$e)=>{const[et,re]=O(R,ct,dt);return[et,$e,re]};p.quad(Xe(N,ve,ze),Xe(N,Pe,ze),Xe(ee,Pe,Le),Xe(ee,ve,Le))},i=-1.075;l(Mt,0,It,i,.02,0,Be);const[h,c]=O(Mt,0,i),[v,d]=O(Mt,It,i),u=[-Mt.cx,0,-Mt.cz];p.tri(p.vertex([h,0,c],u,0,0),p.vertex([v,Be,d],u,It,Be),p.vertex([v,0,d],u,It,0)),_0.forEach((R,N)=>l(Mt,R,_0[N+1]??It,.02,.77,Be*(N+1)/_0.length)),a.add(Bi(s,n)),a.add(Fi(s)),a.add(Wi(s,n)),a.add(Vi(s,t.foliageDensity)),l(Mt,It,Pn,-1.12,1.12,Be);const w=(R,N=!1)=>{const ee=Le=>Ke(Mt,...O(xt,Le,R))[1],ve=N?qt:(-1.12-ee(0))/(ee(1)-ee(0)),[Pe,ze]=O(xt,ve,R);return[Pe,Be+(N?.001:0),ze]};p.quad(w(-rt),w(rt),w(rt,!0),w(-rt,!0)),l(Yt,0,Je.end,-.64,Je.across[0],0,.5),Je.risers.forEach((R,N)=>l(Yt,R+U0,Je.risers[N+1]??Je.end,Je.across[0],Je.across[1],.5*(N+1)/Je.risers.length)),a.add(Hi(s));const M=r0.find(R=>R.id==="miguel-inner");for(let R=1;R<M.pts.length;R++){const[N,ee]=M.pts[R-1],[ve,Pe]=M.pts[R],ze=mt([N,ee],[ve-N,Pe-ee]);l(ze,-.07,Math.hypot(ve-N,Pe-ee)+.07,-1.15,1.15,Be+5e-4*R)}const x=(R,N)=>{const[ee,ve]=O(pt,-.35,R);if(N)return[ee,Be+.002,ve];const ze=(-1.5-Ke(Pt,ee,ve)[1])/(pt.ax*Pt.cx+pt.az*Pt.cz);return[ee+pt.ax*ze,Be,ve+pt.az*ze]};p.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Wn.draw(p);const m=new Ue(p.build(),n);m.receiveShadow=!0,m.name="cervantes-upper-lane",a.add(m),o(.2,"Raising the walls");const k=hc(s);k.signs.push(...er),a.add(k.group),a.add(Pi(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const S=vc(s);a.add(S.group);const P=gc(s,k);a.add(P.group),await r();const z=[...S.obstacles,...P.obstacles],y=(R,N)=>{const[ee,ve]=Ke(be,R,N);if(ee>=vt.a1-.34&&ee<=Dt.a1&&Math.abs(ve)<Dt.hw)return!1;const Pe=ee>jt-.55?1.15:Ae;let ze=ee>=-1.38&&ee<vt.a1-.34&&Math.abs(ve)<Pe-.22;if(ra(ee,ve,.22)&&(ze=!0),ee>=0&&ee<vt.a1&&Math.abs(ve)<Ae&&!ze)return!1;for(const je of r0){const kt=W0(je,R,N);kt.d<=je.hw-.05&&kt.s>=je.walk[0]&&kt.s<=je.walk[1]&&(ze=!0)}if(!ze)for(const je of Gt)Ft(je,R,N,-.22)&&(ze=!0);!ze&&R>We.x0+.25&&R<We.x1&&N>We.z0+.25&&N<We.z1-.25&&(ze=!0),!ze&&R>-137.65&&R<-119.7&&N>85.8&&N<99.3&&(ze=na(R,N)||R>-137.58+Math.max(0,N-89.43)*.45&&R<-121&&N>86.3&&N<98);const[Le,Xe]=Ke(Uo,R,N);Le>=-.56&&Le<V0-.22&&Math.abs(Xe)<.31&&(ze=!0);const[ct,dt]=Ke(Yt,R,N);if(ct>=0&&ct<Je.end&&(dt<-.6||dt>Je.across[1])&&Math.abs(dt)<1.4||ct>2.4&&ct<3.7&&Math.abs(dt)>.61&&Math.abs(dt)<1.4||(ze=B1(R,N)||Vr(R,N)||Va(R,N)||(K1(R,N)??ze),U1(R,N)||!ze&&!N1(R,N))||N>89&&N<101&&R<-134&&R>-140&&(b0(R,N,da)||R1(R,N,da)<.22))return!1;const[$e,et]=Ke(pt,R,N);if($e>Vt-1.39&&$e<Vt-.78&&Math.abs(et)>.8&&Math.abs(et)<1.8||$e>-.78&&$e<.1&&Math.abs(et)>.63&&Math.abs(et)<1.9)return!1;const[re,_e]=Ke(zt,R,N);if(re>-1&&re<.4&&Math.abs(_e)>.51&&Math.abs(_e)<3.9)return!1;const[Fe,He]=Ke(xt,R,N);if(Math.abs(Fe-qt+.15)<.36&&Math.abs(He)>.9&&Math.abs(He)<rt+.3||Fe>Zt-.48&&Fe<Zt+.15&&Math.abs(He)>1.14&&Math.abs(He)<1.94||Xr(R,N,.38)||Yr(R,N,.38))return!1;for(const je of z)if(Math.hypot(R-je.x,N-je.z)<je.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=ec(s,k,t.foliageDensity,(R,N,ee)=>pa(R,N,ee),P.balls);a.add(D.group);const E=Ci(D.group,s,t.foliageDensity);for(const R of D.obstacles)z.push(R);await r();const _=[];for(const R of k.lanterns.filter(N=>N.hanging)){const N=new T1(16761993,1.3,6.5,2);N.position.set(R.x,R.y-.9,R.z),N.castShadow=!1,a.add(N),_.push(N)}const V=[];{const[R,N]=O(be,jt/2,0);V.push([R,N,be.ax,be.az,jt/2,Ae,M0,2.4]);const[ee,ve]=O(xt,(qt+Zt)/2,0),[Pe,ze]=O(pt,Vt/2,0);V.push([Pe,ze,pt.ax,pt.az,Vt/2,1.27,a0,1.5]),V.push([ee,ve,xt.ax,xt.az,(qt-Zt)/2,rt,a0,2.2])}wo("covered passages",V.length,qe.uCoverA.value.length),V.forEach((R,N)=>{qe.uCoverA.value[N].set(R[0],R[1],R[2],R[3]),qe.uCoverB.value[N].set(R[4],R[5],R[6],R[7])});const L=V.map(R=>({cx:R[0],cz:R[1],ax:R[2],az:R[3],halfLen:R[4]+1.2,halfWidth:R[5]+.2,height:R[6]+.2,density:.2}));{const R=vt.a0,N=Dt.a1,[ee,ve]=O(be,(R+N)/2,0);L.push({cx:ee,cz:ve,ax:be.ax,az:be.az,halfLen:(N-R)/2,halfWidth:vt.hw+.2,height:3.6,density:.18})}wo("shaft air boxes",L.length,gt.air);const F=(R,N)=>{for(const ee of V){const ve=R-ee[0],Pe=N-ee[1],ze=ve*ee[2]+Pe*ee[3],Le=-ve*ee[3]+Pe*ee[2];if(Math.abs(ze)<ee[4]&&Math.abs(Le)<ee[5]+.1)return Math.min(1,(ee[4]-Math.abs(ze))/2)}return 0},U=(R,N)=>{for(const Pe of On.mats){const ze=R-Pe.x,Le=N-Pe.z,Xe=Math.cos(Pe.angle),ct=Math.sin(Pe.angle);if(Math.abs(Xe*ze+ct*Le)<Pe.along&&Math.abs(-ct*ze+Xe*Le)<Pe.across)return"pebble"}const[ee,ve]=Ke(be,R,N);if(ra(ee,ve)&&Math.abs(ve)>Ae)return"tile";if(ee>0&&ee<1.65&&ve>.12&&ve<Ae)return"rubber";for(const Pe of Gt)if(Ft(Pe,R,N)&&Pe.kind===2)return"glaze";if(Va(R,N)&&Dn(R,N)[0]>=.15)return"tile";if(na(R,N)||N>85&&R>-139)return"deck";for(const Pe of r0)if(W0(Pe,R,N).d<Pe.hw&&Pe.kind===2)return"glaze";return"tile"},Z=bc([{f:be,a0:.2,a1:jt,c0:-Ae+.05,c1:Ae-.05,y0:me+.1,y1:M0-.1,n:1400},{f:be,a0:jt,a1:Dt.a1,c0:-1.7,c1:Dt.hw,y0:me+.1,y1:3.3,n:1600}]);a.add(Z.group),e.add(a),o(1,"Ready");const ne=[...D.emitters,{x:ca[0],z:ca[1],kind:"pool"},{x:ia[0],z:ia[1],kind:"pool"}];return{group:a,sections:E,mats:s,arch:k,walkable:y,groundY:jn,surfaceAt:U,coverAt:F,airs:L,lights:_,emitters:ne,motes:Z}}const Mc=2.1,pn=3.8,Sc=.75;class kc{constructor(o){ae(this,"x",0);ae(this,"z",0);ae(this,"yaw",0);ae(this,"pitch",0);ae(this,"eye",1.62);ae(this,"y",0);ae(this,"vx",0);ae(this,"vz",0);ae(this,"phase",0);ae(this,"crouchT",0);ae(this,"yawVel",0);ae(this,"dip",0);ae(this,"lastGround",0);ae(this,"onStep",null);ae(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var P;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?Sc:t.run?pn:Mc,n=Math.sin(this.yaw),f=-Math.cos(this.yaw),p=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+p*t.move.x,h=f*t.move.y+l*t.move.x;const c=Math.hypot(i,h);c>1&&(i/=c,h/=c);const v=i*r,d=h*r,u=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*u),this.vz+=(d-this.vz)*Math.min(1,o*u);const w=this.x,M=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<x;z++){const y=this.vx*o/x,D=this.vz*o/x,E=this.x+y,_=this.z+D;this.env.walkable(E,_)?(this.x=E,this.z=_):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-w,this.z-M);this.speed=o>0?m/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((P=this.onStep)==null||P.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/pn),f=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+i*p,this.y+s+f+l-this.dip*r,this.z+h*p),o.rotation.order="YXZ";const c=ea.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function vn(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let f=0,p=0,l=0;for(let i=0;i<a;i++){const h=Math.random()*2-1;t?(f=.99765*f+h*.099,p=.963*p+h*.2965,l=.57*l+h*1.0526,n[i]=(f+p+l+h*.1848)*.18):n[i]=h}}return s}function mn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let f=0;f<a;f++){const p=f/e.sampleRate;n[f]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const f of t){const p=Math.floor((f+r*.0031)*e.sampleRate);p<a&&(n[p]+=.6*(1-f/o))}}return s}class zc{constructor(o){ae(this,"ctx",null);ae(this,"master");ae(this,"dry");ae(this,"wetIn");ae(this,"wetOut");ae(this,"passageSend");ae(this,"courtSend");ae(this,"noise");ae(this,"pink");ae(this,"cicadas",[]);ae(this,"pools");ae(this,"poolGain");ae(this,"poolPanner");ae(this,"outside");ae(this,"nextSong",0);ae(this,"nextVoice",0);ae(this,"birds");ae(this,"whistle");ae(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=vn(t,3),this.pink=vn(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=mn(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=mn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const p=o.createGain();p.gain.value=.009,f.connect(p).connect(n.gain),f.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const p=o.createGain();p.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(p.gain);const h=o.createGain();h.gain.value=420,l.connect(h).connect(f.frequency),l.start(),this.loop(this.pink,n).connect(f).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const f=o.createGain();f.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,p.connect(l).connect(f.gain),p.start();const i=o.createGain();i.gain.value=0;const h=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(f).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const f=o.createGain();f.gain.value=300,n.connect(f).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(h=>{const c=Math.hypot(o-h.x,t-h.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const f=this.panner(n.x,4.4,n.z,8,.65);f.connect(this.outside);const p=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(h,c,v,d,u)=>{const w=a.createOscillator();w.setPeriodicWave(this.whistle);const M=h*(.9+Math.random()*.2);w.frequency.setValueAtTime(c*p,l),w.frequency.exponentialRampToValueAtTime(v*p,l+M*.32),w.frequency.exponentialRampToValueAtTime(d*p,l+M*.86),w.frequency.exponentialRampToValueAtTime(d*p*.92,l+M);const x=a.createGain();x.gain.setValueAtTime(0,l);const m=u*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(m,l+.012),x.gain.exponentialRampToValueAtTime(m*.65,l+M*.62),x.gain.linearRampToValueAtTime(0,l+M),w.connect(x).connect(f),w.start(l),w.stop(l+M),l+=M+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const h=3+Math.floor(Math.random()*4);for(let c=0;c<h;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const f=s.createBiquadFilter(),p=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,h=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,h=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,h=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,h=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,h=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+h),n.playbackRate.value=.94+Math.random()*.12,n.connect(f).connect(p).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,h+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,r+c*.025),d.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),d.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const f=this.ctx,p=f.listener,l=f.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,l,.05),p.positionY.setTargetAtTime(t,l,.05),p.positionZ.setTargetAtTime(a,l,.05),p.forwardX.setTargetAtTime(Math.sin(s),l,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const d=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*d*d*(1-.6*r),l,.5)});let i=1/0,h;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,h=c)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const e1=mt([-100.46,74.56],[45.08,-26.42]),Pc=(e,o)=>O(e1,e,o),Vc=(e,o)=>Ke(e1,e,o),Dc={x0:-125,x1:-46,z0:38,z1:154};function no(e,o,t,a,s,r,n){const[f,p]=Pc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:p,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ss=[no("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),no("E2A","Eva · pool gate",2504,.045,0,239.6,-12),no("E2B","Eva · bench",2727,38.4,0,235,-20),no("E2C","Teodoro · inland",2493,0,40,329.6,-15),no("E2D","Eva · paving",2732,18.8,0,218,-45),no("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[as,gn]=i1.find(e=>e.id==="jorge").points,Ac=mt([as[0],as[1]],[gn[0]-as[0],gn[1]-as[1]]),Ec=(e,o)=>O(Ac,e,o),Tc={x0:-140,x1:-15,z0:100,z1:198};function ro(e,o,t,a,s,r,n,f){const[p,l]=Ec(a,s);return{id:e,label:o,photo:"IMG_"+t,x:p,z:l,yaw:r,pitch:n,fov:62,note:f}}const ns=[ro("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),ro("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),ro("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),ro("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),ro("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),ro("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Cc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Gc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],qc={x0:-130,x1:49,z0:90,z1:245},rs=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Gc,...Cc],nt=e=>document.getElementById(e);function Ao(e,o){nt("loader-bar").style.width=Math.round(e*100)+"%",nt("loader-text").textContent=o}function ga(e){const o=nt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",nt("loader").hidden=!0}const Rc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Ic(e,o){if(Ft(Gt[1],e,o)||Ft(Gt[2],e,o))return"Calle Elena · covered walkway";if(Ft(Gt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>We.x0&&e<We.x1&&o>We.z0&&o<We.z1)return"North pool";let t="",a=9;for(const s of r0){const r=W0(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function _c(){var ge;const e=lr(),o=rs.find(q=>{var g;return q.id===((g=e.cam)==null?void 0:g.toUpperCase())}),t=ss.find(q=>{var g;return q.id===((g=e.cam)==null?void 0:g.toUpperCase())}),a=ns.find(q=>{var g;return q.id===((g=e.cam)==null?void 0:g.toUpperCase())}),s=t?ss[0]:a?ns[0]:o?rs[0]:aa[0];!t&&!o&&!a&&Gi();{const q=new URLSearchParams(location.search);q.get("el")&&(po.el=Number(q.get("el"))),q.get("az")&&(po.az=Number(q.get("az")))}zo&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=nt("view"),n=new sn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:zo&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=sn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let f;try{f=new Tr(r,()=>n.value)}catch(q){ga("WebGL 2 is required. "+q.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){ga("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const p=f.renderer,l=new xa,i=new C1(62,16/9,.05,400);l.add(i),Ao(.05,"Lighting the sky");const h=new Wr(p);l.add(h.dome);const c=new G1(16777215,1);c.castShadow=!0,l.add(c,c.target),f.sun=c;const v=new q1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let d=s.shafts??1;f.viewEV=s.ev??0;let u=$a(n.value.time);const w=()=>{u=$a(n.value.time),c.color.copy(u.colour),c.intensity=qe.uSunIntensity.value,f.sunColor.copy(u.colour).multiplyScalar(qe.uSunIntensity.value/7),f.shaftGain=(n.value.time==="golden"?3.45:1)*d,f.flare=n.value.time==="midday"?.5:1,qi(c,u.dir,K0[n.value.quality].shadowSize,t?Dc:a?Tc:o&&qc),p.shadowMap.needsUpdate=!0,h.refreshEnvironment(l);const q=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),g=qe.uSunIntensity.value*Math.pow(q,.6)*.42*(1+.9*qe.uSkyWarm.value);qe.uGroundBounce.value.setRGB(u.colour.r*.4*g,u.colour.g*.26*g,u.colour.b*.17*g)},M=K0[n.value.quality];f.setQuality(M);const x=()=>Math.min(window.devicePixelRatio||1,2),m=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[q,g]=m();f.fit(q,g,e.w?1:x()),i.aspect=q/g,i.fov=q<g?78:62,i.updateProjectionMatrix()};k(),w(),Ao(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Rc();const S=t||a||o?null:Ri().catch(q=>(console.warn("Miguel banana unavailable",q),null)),P=t?(await Gs(async()=>{const{buildEva:q}=await import("./index-DHrXCbh0.js");return{buildEva:q}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await Gs(async()=>{const{buildJorge:q}=await import("./index-eoOPRfU0.js");return{buildJorge:q}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Gs(async()=>{const{buildCoast:q}=await import("./index-BvsmqVA7.js");return{buildCoast:q}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await yc(l,(q,g)=>Ao(.15+.7*q,g),M),z=await S;z&&((ge=P.group.getObjectByName("W1"))==null||ge.add(z)),f.setAirBoxes(P.airs),p.shadowMap.needsUpdate=!0;const y=new kc({walkable:P.walkable,groundY:P.groundY});function D(q=!1){var g;(g=P.sections)!=null&&g.update(y.x,y.z,q)&&(p.shadowMap.needsUpdate=!0)}const E=new zc(P.emitters);E.setEnabled(n.value.sound);const _=t??a??o??cr(e.cam),V=(q,g=!0)=>{y.teleport(q.x,q.z,q.yaw,q.pitch,q.y),D(!0);const b=q.time??"golden";g&&(f.viewEV=q.ev??0);const A=q.sunEl??NaN,C=q.sunAz??NaN,I=g?q.warm??0:qe.uSkyWarm.value,W=!(Object.is(q0.el,A)&&Object.is(q0.az,C))||I!==qe.uSkyWarm.value;if(qe.uSkyWarm.value=I,g&&(d=q.shafts??1,f.shaftGain=(n.value.time==="golden"?3.45:1)*d,q0.el=A,q0.az=C),g&&(!e.time&&n.value.time!==b||W)){e.time||(n.value.time=b),w();const $=document.getElementById("s-time");$&&($.value=b)}if(f.glareWorld=null,f.glareAmt=0,g&&q.glare){y.apply(i,0,0),i.updateMatrixWorld();const K=new Y(q.glare[0]*2-1,q.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();f.glareWorld=i.position.clone().addScaledVector(K,11),f.glareAmt=q.glare[2]}const j=nt("compare");j.src="photos-ref/"+q.photo+".jpg"};V(_??s,!!_),y.apply(i,0,0),Ao(.92,"Compiling shaders"),await p.compileAsync(l,i),Ao(1,"Ready"),nt("loader").hidden=!0;let L=e.autostart||!e.hud?"play":"title",U=!!_&&(!e.hud||e.autostart)&&!e.hud;const Z=new Set,ne={move:new St,run:!1,crouch:!1,lookDX:0,lookDY:0};let R=!1,N=!1;const ee={id:-1,x:0,y:0,cx:0,cy:0},ve={id:-1,x:0,y:0};let Pe=!1,ze=0,Le=0;const Xe=.0022,ct=nt("hud"),dt=nt("panel"),$e=nt("title"),et=q=>{const g=nt("toast");g.textContent=q,g.classList.add("show"),clearTimeout(et.h),et.h=window.setTimeout(()=>g.classList.remove("show"),1800)},re=q=>{L=q,$e.hidden=q!=="title",ct.hidden=q==="title"||!e.hud,dt.hidden=q!=="pause",q!=="play"&&document.pointerLockElement&&document.exitPointerLock()};re(L);const _e=()=>{L==="play"&&n.value.sound&&E.start()};window.addEventListener("click",_e),window.addEventListener("pointerdown",_e),window.addEventListener("touchend",_e,{passive:!0});const Fe=()=>{if(!(zo||!e.hud))try{const q=r.requestPointerLock();q&&typeof q.catch=="function"&&q.catch(()=>{})}catch{}};nt("explore").addEventListener("click",()=>{U=!1,re("play"),Fe()});const He=()=>re("pause");nt("title-gear").addEventListener("click",He),nt("btn-pause").addEventListener("click",He),nt("panel-close").addEventListener("click",()=>re($e.hidden||L!=="title"?"play":"title")),nt("btn-resume").addEventListener("click",()=>{re("play"),Fe()}),nt("btn-restart").addEventListener("click",()=>{V(s),re("play"),Fe(),et(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!zo&&re("pause")}),r.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&Fe()}),window.addEventListener("keydown",q=>{var g,b;q.repeat||_e(),Z.add(q.code),q.code==="Escape"&&(L==="pause"?(re("play"),Fe()):L==="play"&&re("pause")),L==="play"&&(q.code==="KeyF"&&!q.shiftKey&&(n.set("flashlight",!n.value.flashlight),et(n.value.flashlight?"Torch on":"Torch off")),q.code==="KeyF"&&q.shiftKey&&((b=(g=document.documentElement).requestFullscreen)==null||b.call(g)),q.code==="KeyG"&&(n.set("bounce",!n.value.bounce),et(n.value.bounce?"Bounced light on":"Bounced light off")),q.code==="KeyC"&&(R=!R),q.code==="KeyP"&&te())}),window.addEventListener("keyup",q=>Z.delete(q.code)),window.addEventListener("blur",()=>Z.clear()),document.addEventListener("mousemove",q=>{L==="play"&&(document.pointerLockElement===r?(ne.lookDX+=q.movementX*Xe,ne.lookDY+=q.movementY*Xe):Pe&&(ne.lookDX+=(q.clientX-ze)*Xe*1.4,ne.lookDY+=(q.clientY-Le)*Xe*1.4,ze=q.clientX,Le=q.clientY))}),r.addEventListener("mousedown",q=>{Pe=!0,ze=q.clientX,Le=q.clientY}),window.addEventListener("mouseup",()=>Pe=!1);const je=nt("stick"),kt=je.querySelector("i");je.addEventListener("touchstart",q=>{const g=q.changedTouches[0],b=je.getBoundingClientRect();ee.id=g.identifier,ee.cx=b.left+b.width/2,ee.cy=b.top+b.height/2,ee.x=(g.clientX-ee.cx)/(b.width/2),ee.y=(g.clientY-ee.cy)/(b.height/2),q.preventDefault()},{passive:!1});const wt=q=>{for(const g of Array.from(q.changedTouches))if(g.identifier===ee.id){const b=je.getBoundingClientRect();let A=(g.clientX-ee.cx)/(b.width/2),C=(g.clientY-ee.cy)/(b.height/2);const I=Math.hypot(A,C);I>1&&(A/=I,C/=I),ee.x=A,ee.y=C,kt.style.transform="translate("+A*34+"px,"+C*34+"px)"}else g.identifier===ve.id&&(ne.lookDX+=(g.clientX-ve.x)*.0048,ne.lookDY+=(g.clientY-ve.y)*.0048,ve.x=g.clientX,ve.y=g.clientY);q.preventDefault()},At=q=>{for(const g of Array.from(q.changedTouches))g.identifier===ee.id&&(ee.id=-1,ee.x=ee.y=0,kt.style.transform=""),g.identifier===ve.id&&(ve.id=-1)};r.addEventListener("touchstart",q=>{if(L!=="play")return;const g=q.changedTouches[0];ve.id<0&&(ve.id=g.identifier,ve.x=g.clientX,ve.y=g.clientY),q.preventDefault()},{passive:!1}),window.addEventListener("touchmove",wt,{passive:!1}),window.addEventListener("touchend",At),window.addEventListener("touchcancel",At),nt("btn-crouch").addEventListener("click",()=>R=!R),nt("btn-run").addEventListener("click",()=>{N=!N,nt("btn-run").classList.toggle("on",N)}),nt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const Re=[["exposure",q=>(q>=0?"+":"")+q.toFixed(1)+" EV"],["bodycam",q=>Math.round(q*100)+"%"],["motion",q=>Math.round(q*100)+"%"],["sharpness",q=>Math.round(q*100)+"%"]];for(const[q,g]of Re){const b=nt("s-"+q),A=nt("o-"+q);b.value=String(n.value[q]),A.textContent=g(Number(b.value)),b.addEventListener("input",()=>{n.set(q,Number(b.value)),A.textContent=g(Number(b.value))})}const T=nt("s-quality"),H=()=>T.querySelectorAll("button").forEach(q=>q.classList.toggle("on",q.dataset.q===n.value.quality));H(),T.querySelectorAll("button").forEach(q=>q.addEventListener("click",()=>{const g=q.dataset.q;n.set("quality",g),f.setQuality(K0[g]),k(),w(),H(),et(K0[g].label)}));const X=nt("s-time");X.value=n.value.time,X.addEventListener("change",()=>{n.set("time",X.value),w()});const Q=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[q,g]of Q){const b=nt(q);b.checked=!!n.value[g],b.addEventListener("change",()=>n.set(g,b.checked))}n.on((q,g)=>{for(const[b,A]of Q)A===g&&(nt(b).checked=!!q[A]);g==="sound"&&(E.setEnabled(q.sound),q.sound&&E.start())});const fe=nt("photo-views");for(const q of[...aa,...rs,...ns,...ss]){const g=document.createElement("button");g.innerHTML="<b>"+q.id+"</b>"+q.label,g.title=q.note+" ("+q.photo+")",g.addEventListener("click",()=>{if(ss.includes(q)!==!!t||rs.includes(q)!==!!o||ns.includes(q)!==!!a){const b=new URL(location.href);b.searchParams.set("cam",q.id),location.assign(b);return}V(q),re("play"),Fe()}),fe.appendChild(g)}const oe=nt("t-compare");oe.addEventListener("change",()=>nt("compare").hidden=!oe.checked);const te=()=>{f.render(l,i,{time:performance.now()/1e3,dt:1/60});const q=r.toDataURL("image/jpeg",.92),g=document.createElement("a"),b=new Date,A=C=>String(C).padStart(2,"0");g.download="villacana-"+b.getFullYear()+"-"+A(b.getMonth()+1)+"-"+A(b.getDate())+"T"+A(b.getHours())+"-"+A(b.getMinutes())+"-"+A(b.getSeconds())+".jpg",g.href=q,g.click(),et("Still saved")};nt("btn-save").addEventListener("click",te),window.addEventListener("resize",k);let ie=performance.now(),ce=0,pe=0,de=0,ye=0,he="",De=0;const Se={camera:i,pipeline:f,scene:l,store:n,world:P,player:y,frames:0,fps:0,openPanel:He,goHero:V};window.__pilot=Se;const le=q=>{const g=Math.min(.1,(q-ie)/1e3);ie=q;const b=q/1e3;qe.uTime.value=b;const A=n.value;if(qe.uBounce.value+=((A.bounce?1:0)-qe.uBounce.value)*Math.min(1,g*6),v.intensity=A.flashlight?14:0,L==="play"&&!U){const C=I=>Z.has(I)?1:0;ne.move.set(C("KeyD")-C("KeyA")+ee.x,C("KeyW")+C("ArrowUp")-C("KeyS")-C("ArrowDown")-ee.y),ne.lookDX+=(C("ArrowRight")-C("ArrowLeft"))*g*1.8,ne.run=Z.has("ShiftLeft")||Z.has("ShiftRight")||N||Math.hypot(ee.x,ee.y)>.95,ne.crouch=R,y.update(g,ne,A.motion)}else L==="title"&&(ne.lookDX=Math.sin(b*.15)*6e-4,ne.lookDY=0,ne.move.set(0,0),y.update(g,ne,A.motion));if(ne.lookDX=0,ne.lookDY=0,y.apply(i,U?0:A.motion,b),D(),h.follow(i),E.update(i.position.x,i.position.y,i.position.z,y.yaw,P.coverAt(y.x,y.z),b),L==="play"&&e.hud){const C=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":Ic(y.x,y.z);C!==he&&(he=C,De=b,nt("place").textContent=C),nt("place").style.opacity=b-De<3.5?"1":"0"}P.motes.group.visible=A.shafts,P.motes.bind(c,f.height/(2*Math.tan(i.fov*Math.PI/360))),f.render(l,i,{time:b,dt:g}),ce++,ye++,de+=g,de>1&&(pe=ye/de,ye=0,de=0),Se.frames=ce,Se.fps=Math.round(pe),requestAnimationFrame(le)};y.onStep=q=>E.step(P.surfaceAt(y.x,y.z),q,ne.crouch),requestAnimationFrame(le)}_c().catch(e=>ga(String(e&&e.message?e.message:e)));export{Ne as M,e1 as a,bc as b,Ac as c,Ec as d,Gn as e,pc as f,uc as g,b0 as h,R1 as i,Vc as l,Qe as m,Da as p,ft as r,Ke as t,Ct as x};
