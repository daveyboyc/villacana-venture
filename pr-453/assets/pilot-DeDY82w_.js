const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-B6XzskPl.js","./asset-Dmoq9oWo.js","./RoundedBoxGeometry-CMp0UJ3W.js","./skeleton-DFbt8Vyp.js","./materials-DwACiG2d.js","./materials-B149YnZC.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BXOhG-cq.js","./junction_lawns-CobQDYWF.js","./index-sOP1zZVG.js","./jorge-lane-DVrX7ela.js","./pool-levels-DVtZWSIh.js","./index-DcHbu2Kp.js","./smooth-path-YYMmdo4Z.js","./paseo-details-CgZYDa7-.js","./catalog-Bp-AZfJ7.js"])))=>i.map(i=>d[i]);
var Xn=Object.defineProperty;var Kn=(e,o,t)=>o in e?Xn(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Q=(e,o,t)=>Kn(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as nn,a as Be,g as so,l as Zn,m as Q0,c as Jt,d as bs,n as f0,e as Eo,w as At,f as D0,G as Qn,h as Na,i as Ua,j as l0,k as Ot,o as ys,s as Jn,_ as Sa}from"./middle_pool-BXOhG-cq.js";import{V as Dt,C as Te,b as U,D as e1,R as cs,H as da,B as o0,F as lt,O as t1,S as ls,M as Ne,c as us,W as rn,L as Do,d as gt,e as Kt,U as Va,f as o1,g as a1,N as s1,h as n1,P as r1,i as i1,j as c1,I as aa,k as l1,l as u1,m as f1,n as h1,o as pa,p as cn,q as ln,r as d1,s as p1,t as a0,G as Nt,u as fs,v as Ms,a as v1,w as W0,x as m1,y as g1,z as un,A as w1,E as fn,J as Lt,K as J0,Q as hn,T as Jo,X as Po,Y as Ba,Z as sa,_ as x1,$ as dn,a0 as pn,a1 as vn,a2 as wo,a3 as Ss,a4 as b1,a5 as y1,a6 as M1,a7 as S1,a8 as k1,a9 as z1}from"./asset-Dmoq9oWo.js";import{c as $t,a as va,d as ks,b as ka,e as w0,l as zs,f as Wo}from"./junction_lawns-CobQDYWF.js";function ea(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],a=e[(t+1)%e.length];o+=s[0]*a[1]-a[0]*s[1]}return o/2}function h0(e,o,t){let s=!1;for(let a=0,r=t.length-1;a<t.length;r=a++){const n=t[a][0],u=t[a][1],d=t[r][0],l=t[r][1];u>o!=l>o&&e<(d-n)*(o-u)/(l-u)+n&&(s=!s)}return s}function mn(e,o,t,s,a,r){const n=a-t,u=r-s,d=n*n+u*u;let l=d>0?((e-t)*n+(o-s)*u)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(s+l*u))}function P1(e,o,t){let s=1/0;for(let a=0;a+1<t.length;a++)s=Math.min(s,mn(e,o,t[a][0],t[a][1],t[a+1][0],t[a+1][1]));return s}function T1(e){let o=1/0,t=1/0,s=-1/0,a=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),s=Math.max(s,r[0]),a=Math.max(a,r[1]);return[o,t,s,a]}function dt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,a=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:a,cx:-a,cz:s}}function Ze(e,o,t){const s=o-e.ox,a=t-e.oz;return[s*e.ax+a*e.az,s*e.cx+a*e.cz]}function $(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const qo=(e,o,t)=>Math.max(o,Math.min(t,e)),It={axis:nn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Oe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Be.end,stoneFrom:Be.across[0]}},Ps={along:8*Oe.ramp.pitch-Oe.gate,across:2*Oe.ramp.pitch-(Oe.ramp.crossPhase+1.5*Oe.ramp.pitch)},he=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Ts,apron:za,lane:Pa}=It,gn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ts.along.map(he)}));
  vec2 d = p - vec2(${Ts.origin.map(he)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${he(It.crossing)};
  pitch = apron ? ${he(za.pitch)} : ${he(Pa.pitch)};
  edge = (apron ? ${he(za.edge)} : ${he(Pa.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${he(It.slot)} : ${he(It.crossing)}),
              w.y + (apron ? ${he(za.crossPhase)} : ${he(Pa.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${he(It.slot)}) < ${he(It.slotHalfBand)}
      || abs(w.x-${he(It.crossing)}) < ${he(It.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:As,ramp:A1,porch:Es}=Oe,E1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${he(As.phase)},0.);
  vec2 landing = (p + vec2(${he(Ps.along)},${he(Ps.across)}))
                  * (${he(As.pitch)}/${he(A1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${he(Es.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${he(Es.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,D1=`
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
`,L0=dt(It.axis.origin,It.axis.along),s0=(e,o)=>Ze(L0,e,o),Ct=(e,o)=>$(L0,e,o),wn=30,C1=dt($t.foot,[$t.toward[0]-$t.foot[0],$t.toward[1]-$t.foot[1]]),hs=e=>$(C1,wn,-e),ma=s0(...hs(0))[0],no=[[2,.85],[6.4,.95],[It.slot,.57],[It.crossing,.57],[ma,.6]];function eo(e){for(let o=1;o<no.length;o++){const[t,s]=no[o-1],[a,r]=no[o];if(e<=a)return s+(r-s)*Math.max(0,(e-t)/(a-t))}return .6}function q1(e,o){const[t,s]=s0(e,o);return t>=2&&t<ma&&Math.abs(s)<1.15?eo(t):void 0}function R1(e,o){const[t,s]=s0(e,o);return t>=2.2&&t<ma+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function $a(e,o){const[t,s]=s0(e,o);return t<25.6&&Math.abs(s)<2.3}function G1(e,o){const[t,s]=s0(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function I1(e,o){const[t,s]=s0(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function na(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const k0={x:-170.47,z:63.99,turn:-45,soil:.6},To=93.6,xo=To-va.end,Ue=-.27,bo=-va.across[0],I0=va.risers.map(e=>To-e),to=71.7,ga=123;function Z0(e,o){return o<bo?Ue*I0.filter(t=>e>t).length/I0.length:Ue*qo((e-xo)/va.end,0,1)}function _1(e,o){const[t,s]=s0(e,o);if(t>=to&&t<=ga&&Math.abs(s)<=.95)return Z0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Ue}function W1(e,o){const[t,s]=s0(e,o);return t>=64&&t<ga-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function Ta(e,o){const[t,s]=Ct(e,o);return{x:t,z:s}}const L1=[[26,-.45,1.5],[29.7,-.45,1.5]],y0=dt(so.center,so.forward),d0=(e,o)=>$(y0,e,o),xn=(e,o)=>Ze(y0,e,o),{beds:F1,openings:j1,doorway:Aa,paving:Ha}=Zn,Oa=[...Ha.sections,...L1],ro=Oa.slice(1).flatMap(([e,o,t],s)=>{const[a,r,n]=Oa[s];return a<e?[{a,b:e,l:r,r:o,t:n,s:t}]:[]});function Ds(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=xn(e,o),a=.23;if(t<-7.6||t>Oa.at(-1)[0]-a)return!1;if(t<.35)return Math.abs(s)<so.opening/2-a;const r=ro.find(u=>t<=u.b),n=(t-r.a)/(r.b-r.a);return s>r.l+(r.r-r.l)*n+a&&s<r.t+(r.s-r.t)*n-a}const bn=j1.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],a=t[1]-o[1],r=dt(o,[s,a]);return{...e,frame:r,mid:Math.hypot(s,a)*e.at}}),xt=dt([...Oe.origin],[...Oe.along]),vt=Oe.end,yo=[0,10,18,20.78,22.212226,23.61,29.5,vt],Wt=e=>-.88552083*Math.max(0,(e-29.5)/(vt-29.5)),i0=(e,o=0)=>$(xt,e,o+Wt(e)),Ea=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Oe.gate-Oe.ramp.end)/13.2];function ot(e){const o=Math.max(1,yo.findIndex(t=>t>=e));return Ea[o-1]+(Ea[o]-Ea[o-1])*(e-yo[o-1])/(yo[o]-yo[o-1])}function wa(e,o){const[t,s]=Ze(xt,e,o);return[t,s-Wt(t)]}function N1(e,o){const[t,s]=wa(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=vt&&Math.abs(s)<=1)return ot(t)}function U1(e,o){const[t,s]=wa(e,o);if(!(t<-.5||t>vt||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>vt-.45?.61:.77)}const V1=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([a,r])=>$(xt,a,r)));function B1(e,o){const[t,s]=Ze(xt,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const $1=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,a])=>{const[r,n]=i0(Number(o));return{id:"W2-"+e,label:String(a),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),H1=[{s:11.45,c:-2.34,y:2.29,nx:-xt.ax,nz:-xt.az},{s:26.68,c:1.04,y:2.03,nx:-xt.cx,nz:-xt.cz}].map(({s:e,c:o,y:t,nx:s,nz:a})=>{const[r,n]=$(xt,e,o);return{x:r,y:t,z:n,nx:s,nz:a,w:.69,text:"CALLE EVA"}}),Mo={x0:-186,x1:-117,z0:10,z1:126},O1={x0:-250,x1:-100,z0:-20,z1:140},Y1=36.4552,X1=-5.05,[K1,Z1]=d0(-1.45,0),[Q1,J1]=d0(12,.14),Ya=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...$1,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ta(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ta(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ta(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:K1,z:Z1,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Q1,z:J1,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function er(e){if(!e)return null;const o=e.toUpperCase();return Ya.find(t=>t.id===o)??null}const F0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Lo={grain:.019,halo:.032,fringe:0,distort:.103},Cs={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function tr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=a=>{const r=e.get(a);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in F0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const vo=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Fo(){const e=new e1(new Uint16Array(4),1,1,1);return e.format=cs,e.type=da,e.needsUpdate=!0,e}const Ee={uTime:{value:0},uSunDir:{value:new U(0,1,0)},uSunColor:{value:new Te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Te(.8,.6,.4)},uSkyZenith:{value:new Te(.1,.2,.4)},uSkyMid:{value:new Te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Te(1,.5,.2)},uSkyGround:{value:new Te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Fo()},uProbeB:{value:Fo()},uProbeC:{value:Fo()},uProbeD:{value:Fo()},uProbeOrigin:{value:new U(0,0,0)},uProbeSize:{value:new U(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Dt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Dt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Dt(0,0,-100,1))},uGroundBounce:{value:new Te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Dt(0,0,0,0))},uSkyWarm:{value:0}},ds=new o0;ds.setAttribute("position",new lt([-1,-1,0,3,-1,0,-1,3,0],3));ds.setAttribute("uv",new lt([0,0,2,0,0,2],2));const or="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ro=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ar=new t1(-1,1,1,-1,0,1),yn=new ls,ps=new Ne(ds,void 0);ps.frustumCulled=!1;yn.add(ps);function e0(e,o,t={}){return new us({vertexShader:or,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function t0(e,o,t){ps.material=o,e.setRenderTarget(t),e.render(yn,ar)}function c0(e,o,t={}){return new rn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:da,format:cs,minFilter:Do,magFilter:Do,depthBuffer:!1,generateMipmaps:!1,...t})}const sr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Ro}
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
}`,nr=`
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
}`;class rr{constructor(o,t){Q(this,"rt");Q(this,"tmp");Q(this,"gtao");Q(this,"blur");Q(this,"frame",0);this.rt=c0(o,t,{type:Va}),this.tmp=c0(o,t,{type:Va}),this.gtao=e0(sr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Kt},uProj:{value:new Kt},uRes:{value:new gt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=e0(nr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new gt(1/o,1/t)},uProjInv:{value:new Kt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,a){const r=this.gtao.uniforms;r.tDepth.value=s,r.tG.value=a,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,t0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=s,n.uProjInv.value.copy(t.projectionMatrixInverse),t0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ir=`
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
}`,cr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class lr{constructor(o,t){Q(this,"down",[]);Q(this,"up",[]);Q(this,"downMat");Q(this,"upMat");Q(this,"levels",5);this.downMat=e0(ir,{tSrc:{value:null},uTexel:{value:new gt},uClamp:{value:40}}),this.upMat=e0(cr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new gt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const a=Math.pow(2,s+1);this.down.push(c0(o/a,t/a)),this.up.push(c0(o/a,t/a))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,a){let r=t,n=s,u=a;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/u),t0(o,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,u=this.down[f].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,t0(o,this.upMat,this.up[f]),d=this.up[f].texture,l=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const ur=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Ro}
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
}`,fr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Ro}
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
}`,hr=`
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
}`;class dr{constructor(o,t){Q(this,"merged");Q(this,"ldr");Q(this,"fxaa");Q(this,"merge");Q(this,"comp");this.merged=c0(o,t,{generateMipmaps:!0,minFilter:o1}),this.ldr=c0(o,t,{type:Va}),this.fxaa=e0(hr,{tSrc:{value:null},uRes:{value:new gt(o,t)}}),this.merge=e0(ur,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new gt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Dt(0,0,0,0)},uGRes:{value:new gt(o,t)}}),this.comp=e0(fr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new gt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Lo.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Lo.halo},uFringe:{value:Lo.fringe},uDistort:{value:Lo.distort},uAutoExp:{value:1},uSunUV:{value:new U},uSunCol:{value:new Te},uFlare:{value:1},uGlare:{value:new U},uWarm:Ee.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,a){this.merge.uniforms.uHazeCol.value.set(o,t,s,a)}mergeInputs(o,t,s,a,r,n,u,d,l){const i=this.merge.uniforms;i.tDepth.value=u??null,d&&(i.uNear.value=d.near,i.uFar.value=d.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=s,i.tAO.value=a,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=a?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,t0(o,this.merge,this.merged)}finish(o,t,s,a,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=s,n.tExp.value=a,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,t0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,t0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const pr=`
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
}`;class vr{constructor(){Q(this,"a",c0(1,1));Q(this,"b",c0(1,1));Q(this,"mat");Q(this,"first",1);this.mat=e0(pr,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new gt(1,1)}})}get texture(){return this.a.texture}render(o,t,s,a,r,n){const u=this.mat.uniforms;u.tColor.value=t,u.tG.value=n,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(s,a),this.first=0,t0(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ut={segments:24,rectangles:8,mats:4,air:4};function io(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function B0(e){return{value:Array.from({length:e},()=>new Dt(0,0,0,0))}}function jo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function mr(e){const o=jo(e,"section"),t=new Map;let s=0,a=0,r=0;for(const g of o.values()){t.set(g.id,jo(g.lanes,g.id+" lane")),jo(g.rectangles,g.id+" rectangle"),jo(g.mats,g.id+" mat");for(const m of g.lanes){if(m.pts.length<2)throw Error(`Empty lane ${g.id}/${m.id}`);s+=m.pts.length-1}a+=g.rectangles.length,r+=g.mats.length}io("lane segments",s,ut.segments),io("rectangles",a,ut.rectangles),io("mats",r,ut.mats);const n=B0(ut.segments),u=B0(ut.segments),d=B0(ut.rectangles),l=B0(ut.rectangles),i=B0(ut.rectangles),f=B0(ut.mats),c={value:new Dt(0,0,0,0)};let v=0,h=0,p=0;for(const g of o.values()){const m=t.get(g.id);for(const x of[...m.keys()].sort()){const S=m.get(x);let k=0;for(let A=1;A<S.pts.length;A++){const[P,y]=S.pts[A-1],[E,R]=S.pts[A],O=Math.hypot(E-P,R-y);if(!(O>0&&Number.isFinite(O)&&S.hw>0))throw Error(`Invalid segment ${g.id}/${x}/${A-1}`);n.value[v].set(P,y,E,R),u.value[v++].set(S.hw,S.front,k,S.kind),k+=O}}for(const x of g.rectangles)d.value[h].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),l.value[h].set(x.a0,x.a1,x.c0,x.c1),i.value[h++].set(x.kind,x.y,0,0);for(const x of g.mats)f.value[p].set(x.x,x.z,x.along,x.angle),c.value.setComponent(p++,x.across)}function w(g,m,x){var k,A;const S=(A=(k=t.get(g))==null?void 0:k.get(m))==null?void 0:A.pts;if(!(S!=null&&S[x])||!S[x+1])throw Error(`Missing paving axis ${g}/${m}/${x}`);return{value:new Dt(...S[x],...S[x+1])}}return{segment:w,uniforms:{uLaneA:n,uLaneB:u,uRectA:d,uRectB:l,uRectC:i,uMatA:f,uMatAcross:c}}}const gr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${ut.air}]; uniform vec4 uAirB[${ut.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Ro}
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
  for (int i = 0; i < ${ut.air}; i++) {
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
  for (int i = 0; i < ${ut.air}; i++) {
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
}`;class wr{constructor(o,t,s,a){Q(this,"rt");Q(this,"mat");Q(this,"frame",0);Q(this,"invVP",new Kt);io("shaft air boxes",a.length,ut.air),this.rt=c0(o,t);const r=Array.from({length:ut.air},()=>new Dt),n=Array.from({length:ut.air},()=>new Dt);a.forEach((u,d)=>{r[d].set(u.cx,u.cz,u.halfLen,u.halfWidth),n[d].set(u.ax,u.az,u.density,u.height)}),this.mat=e0(gr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Kt},uCam:{value:new U},uSunDir:{value:new U},uSunColor:{value:new Te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,a,r,n){const u=a.shadow.map;if(!u)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=s,d.tShadow.value=u.texture,d.uShadowMat.value.copy(a.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(a.position).sub(a.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=n,d.uBias.value=Math.abs(a.shadow.bias)*1.5+2e-4,t0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const xr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Ro}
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
}`;class br{constructor(o,t,s){Q(this,"rt");Q(this,"mat");Q(this,"frame",0);this.rt=c0(o,t),this.mat=e0(xr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Kt},uProjInv:{value:new Kt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,a,r){const n=this.mat.uniforms;n.tColor.value=s,n.tDepth.value=a,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,t0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const yr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Mr{constructor(o,t){Q(this,"renderer");Q(this,"sceneRT");Q(this,"width",2);Q(this,"height",2);Q(this,"preset",F0.balanced);Q(this,"caps");Q(this,"ao",null);Q(this,"shafts",null);Q(this,"ssr",null);Q(this,"bloom");Q(this,"exposure",new vr);Q(this,"comp");Q(this,"debugMat",e0(yr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Q(this,"airs",[]);Q(this,"sun",null);Q(this,"sunColor",new Te(1,1,1));Q(this,"shaftGain",1);Q(this,"flare",1);Q(this,"glareWorld",null);Q(this,"glareAmt",0);Q(this,"glareV",new U);Q(this,"hazeDensity",.03);Q(this,"hazeScale",1.1);Q(this,"preRender",[]);Q(this,"debug",null);Q(this,"fixedExposure",null);Q(this,"viewEV",0);Q(this,"sunUV",new U);Q(this,"sunTmp",new U);Q(this,"camera",null);Q(this,"shaftResV",new gt(1,1));this.settings=t;const s=new a1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=s1,s.outputColorSpace=n1,s.shadowMap.enabled=!0,s.shadowMap.type=r1,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const a=s.getContext(),r=typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!a.getExtension("EXT_color_buffer_half_float")||!!a.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?a.getParameter(a.MAX_SAMPLES):0}}setMergeHaze(){const o=Ee.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,a=1){let r=o*s,n=t*s;const u=this.preset.maxPixels,d=Math.min(1,Math.sqrt(u/(r*n)))*a;r=Math.max(2,Math.round(r*d)),n=Math.max(2,Math.round(n*d)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,f,c;const o=this.width,t=this.height,s=this.preset,a=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=a,(l=this.sceneRT)==null||l.dispose();const r=new i1(o,t);r.type=c1,this.sceneRT=new rn(o,t,{type:da,format:cs,count:2,samples:a,minFilter:Do,magFilter:Do,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[v,h]=n(s.gtao==="half"?.5:1);this.ao=new rr(v,h)}(f=this.shafts)==null||f.dispose();const[u,d]=n(s.rayScale);if(this.shafts=new wr(u,d,s.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,s.ssr!=="off"){const[v,h]=n(s.ssr==="half"?.5:1);this.ssr=new br(v,h,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new lr(o,t),this.comp?this.comp.resize(o,t):this.comp=new dr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const a=this.renderer,r=this.settings();for(const c of this.preRender)c(a,o,t);this.camera=t,Ee.uExpTex.value=this.exposure.texture,a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const n=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(a,t,n,d),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(a,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(a,t,u,n,d),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,u,d,l,i,f,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,r),a.setRenderTarget(null)}finishFrom(o,t,s){const a=this.renderer;if(this.bloom.render(a,o,this.width,this.height),this.exposure.render(a,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,t0(a,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new U(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),u=new U(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(u)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(a,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,a=this.settings();for(const f of this.preRender)f(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,r,u),d=this.ao.rt.texture);let l=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&a.reflections&&(this.ssr.render(s,t,n,r,u),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,n,u,d,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const n0=Math.PI/180;function Sr(e,o,t){const a=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*a)%360,n=(357.528+.9856003*a)%360*n0,u=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*n0,d=(23.439-4e-7*a)*n0,l=Math.asin(Math.sin(d)*Math.sin(u)),i=Math.atan2(Math.cos(d)*Math.sin(u),Math.cos(u)),c=((280.46061837+360.98564736629*a)%360+t)*n0-i,v=o*n0,h=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),p=Math.asin(h),w=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:p/n0,azimuth:(w/n0%360+360)%360}}function kr(e){const o=e.elevation*n0,t=e.azimuth*n0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function zr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*n0)+.15*Math.pow(o+3.885,-1.253)),a=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...a);return[a[0]/r,a[1]/r,a[2]/r]}const Pr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},oo={el:NaN,az:NaN},z0={el:NaN,az:NaN};function qs(e){const o=Pr[e],t=Sr(new Date(o.when),Y1,X1);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(z0.el)&&Number.isFinite(z0.az)&&(t.elevation=z0.el,t.azimuth=z0.az),Number.isFinite(oo.el)&&(t.elevation=oo.el),Number.isFinite(oo.az)&&(t.azimuth=oo.az);const s=kr(t),a=new U(s[0],s[1],s[2]).normalize(),r=zr(e==="golden"?Math.min(t.elevation,Ee.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Te(r[0],r[1],r[2]);return Ee.uSunDir.value.copy(a),Ee.uSunColor.value.copy(n),Ee.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ee.uSkyHorizon.value.setRGB(...o.horizon),Ee.uSkyMid.value.setRGB(...o.mid),Ee.uSkyZenith.value.setRGB(...o.zenith),Ee.uSkyGlow.value.setRGB(...o.glow),Ee.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:a,colour:n}}const Tr=`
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
}`,Ar=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Rs=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Tr}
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
}`;function Gs(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?Rs:Rs.replace("layout(location = 1) out highp vec4 gNormal;","");return new us({vertexShader:Ar,fragmentShader:s,defines:t,uniforms:{uSunDir:Ee.uSunDir,uSunColor:Ee.uSunColor,uSkyHorizon:Ee.uSkyHorizon,uSkyMid:Ee.uSkyMid,uSkyGain:e?Ee.uSkyGain:{value:1},uExpTex:Ee.uExpTex,uSkyZenith:Ee.uSkyZenith,uSkyGlow:Ee.uSkyGlow,uSkyGround:Ee.uSkyGround,uSkyWarm:Ee.uSkyWarm,uDisc:{value:60}},side:h1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Er{constructor(o){Q(this,"dome");Q(this,"cubeRT");Q(this,"cubeCam");Q(this,"capScene",new ls);Q(this,"pmrem");Q(this,"envRT",null);this.renderer=o;const t=new aa(1,3);this.dome=new Ne(t,Gs(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Ne(t,Gs(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new l1(128,{type:da,generateMipmaps:!1}),this.cubeCam=new u1(.1,10,this.cubeRT),this.pmrem=new f1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Fe{constructor(){Q(this,"pos",[]);Q(this,"nor",[]);Q(this,"uv",[]);Q(this,"idx",[]);Q(this,"seeds",[]);Q(this,"seed",0);Q(this,"extra",{});Q(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,a,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,a),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const d=this.extraSize[u],l=r&&r[u]?r[u]:new Array(d).fill(0);for(let i=0;i<d;i++)this.extra[u].push(l[i])}return n}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,a,r=0,n=0,u){const d=Is(o,t,a),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2]),f=this.vertex(o,d,r,n,u),c=this.vertex(t,d,r+l,n,u),v=this.vertex(s,d,r+l,n+i,u),h=this.vertex(a,d,r,n+i,u);this.tri(f,c,v),this.tri(f,v,h)}quadUV(o,t,s,a,r,n,u,d){const l=Is(o,t,a),i=this.vertex(o,l,r[0],r[1]),f=this.vertex(t,l,n[0],n[1]),c=this.vertex(s,l,u[0],u[1]),v=this.vertex(a,l,d[0],d[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,s,a,r,n){this.quad([o,t,n],[a,t,n],[a,r,n],[o,r,n],o,t),this.quad([a,t,s],[o,t,s],[o,r,s],[a,r,s],-a,t),this.quad([a,t,n],[a,t,s],[a,r,s],[a,r,n],n,t),this.quad([o,t,s],[o,t,n],[o,r,n],[o,r,s],-s,t),this.quad([o,r,n],[a,r,n],[a,r,s],[o,r,s],o,-n),this.quad([o,t,s],[a,t,s],[a,t,n],[o,t,n],o,s)}obox(o,t,s,a,r,n,u,d){const l=-a,i=s,f=r/2,c=n/2,v=(x,S)=>[o+s*x+l*S,t+a*x+i*S],h=v(-f,-c),p=v(f,-c),w=v(f,c),g=v(-f,c),m=(x,S)=>this.quad([x[0],u,x[1]],[S[0],u,S[1]],[S[0],d,S[1]],[x[0],d,x[1]],0,u);m(p,h),m(w,p),m(g,w),m(h,g),this.quad([h[0],d,h[1]],[g[0],d,g[1]],[w[0],d,w[1]],[p[0],d,p[1]],0,0)}horizontal(o,t,s=!0,a,r=[]){const n=[...o];for(const c of r)n.push(...c);const u=o.map(c=>new gt(c[0],c[1])),d=r.map(c=>c.map(v=>new gt(v[0],v[1]))),l=pa.triangulateShape(u,d),i=s?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of n){const v=a?a(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],h=n[c[1]],p=n[c[2]];(h[0]-v[0])*(p[1]-v[1])-(h[1]-v[1])*(p[0]-v[0])<0===s?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new o0;o.setAttribute("position",new lt(this.pos,3)),o.setAttribute("normal",new lt(this.nor,3)),o.setAttribute("uv",new lt(this.uv,2)),o.setAttribute("aSeed",new lt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new lt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new cn(this.idx,1):new ln(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Is(e,o,t){const s=o[0]-e[0],a=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2];let l=a*d-r*u,i=r*n-s*d,f=s*u-a*n;const c=Math.hypot(l,i,f)||1;return l/=c,i/=c,f/=c,[l,i,f]}const Dr=`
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
`,Cr=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,_s=`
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
  iblIrradiance += vec3(18.4,18.6,15.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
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
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(12.,14.,8.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float east = along + uCoverB[0].x;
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
  #ifdef ELENA_LIME
    // The lime wall beyond the east bed faces the lane. Only its exposed
    // upper course receives unobstructed sky (IMG_2203).
    float lime = (1.-smoothstep(.58,1.15,abs(east+10.5)))
      *(1.-smoothstep(2.1,3.4,across))*smoothstep(1.8,2.65,vPWorld.y)
      *(1.-smoothstep(3.25,4.1,vPWorld.y));
    iblIrradiance += laneSky*lime*(23.+26.*max(0.,dot(nWorld.xz,axis)));
  #endif
  if (inside > 0.) {
    float wallFacing = 1.-abs(nWorld.y);
    float litEnd = smoothstep(3.7,8.9,east);
    vec3 returnLight = mix(laneSky, plaster, litEnd);
    float headroom = smoothstep(.0,.57,ceiling);
    float wallFill = wallFacing * (8.+14.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (3.+20.*fan);
    iblIrradiance += returnLight * inside * (wallFill + soffit) * (.38+.62*fill) * occ;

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
`;function Ve(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new d1({...o,clearcoat:1}):new p1(o);return t.shadowSide=a0,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Ee.uTime,s.uniforms.uWind=Ee.uWind,s.uniforms.uSunDir=Ee.uSunDir,s.uniforms.uSunColor=Ee.uSunColor,s.uniforms.uBounce=Ee.uBounce,s.uniforms.uProbeOn=Ee.uProbeOn,s.uniforms.uProbeA=Ee.uProbeA,s.uniforms.uProbeB=Ee.uProbeB,s.uniforms.uProbeC=Ee.uProbeC,s.uniforms.uProbeD=Ee.uProbeD,s.uniforms.uProbeOrigin=Ee.uProbeOrigin,s.uniforms.uProbeSize=Ee.uProbeSize,s.uniforms.uPcss=Ee.uPcss,s.uniforms.uFlash=Ee.uFlash,s.uniforms.uCoverA=Ee.uCoverA,s.uniforms.uCoverB=Ee.uCoverB,s.uniforms.uGroundBounce=Ee.uGroundBounce,s.uniforms.uSkyWarm=Ee.uSkyWarm,e.uniforms)for(const n of Object.keys(e.uniforms))s.uniforms[n]=e.uniforms[n];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Cr}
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
 #endif`);let a=s.fragmentShader;a=a.replace("#include <common>",`#include <common>
${Dr}
${e.surface}`),a=a.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),a=a.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),a=a.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),a=a.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm";a=a.replace("#include <lights_fragment_maps>",r?`#define ELENA_LIME
`+_s:_s),a=a.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),a=a.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=a},t.customProgramCacheKey=()=>e.key,t}function Qe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function C0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function D(e,o,t){return o+(t-o)*e()}function ze(e,o,t){const[s,a]=Ct(e,o);return new U(s,t,a)}const yt=e=>[e.x,e.y,e.z];function rt(e,o,t,s,a=s,r=6){const n=t.clone().sub(o).normalize(),u=n.clone().cross(Math.abs(n.y)>.9?new U(1,0,0):new U(0,1,0)).normalize(),d=n.clone().cross(u),l=i=>u.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(d,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=l(i),c=l(i+1);if(r>=6&&s>=.01)for(const[v,h,p]of[[o,s,-1],[t,a,1]]){const w=yt(n.clone().multiplyScalar(p)),g=e.vertex(yt(v),w,0,0),m=x=>e.vertex(yt(v.clone().addScaledVector(x,h)),w,x.dot(u)*h,x.dot(d)*h);e.tri(g,m(p>0?f:c),m(p>0?c:f))}e.quad(yt(o.clone().addScaledVector(f,s)),yt(o.clone().addScaledVector(c,s)),yt(t.clone().addScaledVector(c,a)),yt(t.clone().addScaledVector(f,a)))}}const g0=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function vs(e,o,t,s){function a(d,l,i){t(d,l,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,h=c%2===0||o>=.75,p=.06+e()*.085,w=.023+e()*.025,g=.035+e()*.086,m=.045+e()*.075,x=f+.18*e();h&&s(d.clone().lerp(l,c/10),v,p,w,g,m,x)}if(i&&e()<.34)for(let c=0;c<6;c++)s(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(d,l,i,f,c=0){for(let v=0;v<8;v++){const h=v*2.4+l,p=d.clone().add(g0(h,f*.58,i*(.34+e()*.31)));t(d,p,.017,.006,5);for(let w=0;w<5;w++){const g=h+w*.91-1.82,m=p.clone().add(g0(g,f*(.34+e()*.45),i*(.08+e()*.35)));a(p,m,c)}}}function n(d,l,i,f){t(d,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),h=v.clone().add(g0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,h,.009,.004,4);for(let p=0;p<4;p++)a(h,h.clone().add(g0(p*1.57,.12+e()*.15,e()*.43-.22)),f)}}function u(d,l,i){t(d,l,.133,.085,9);for(const f of i)t(l,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(g0(f*2.4,.23+e()*.23,.04+e()*.2)),h=v.clone().add(g0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,h,.03,.013);for(let p=0;p<12;p++){const w=h.clone().add(g0(p*2.4,.52,e()*.83-.31));t(h,w,.014,.004,4);for(let g=0;g<6;g++)a(w,w.clone().add(g0(g,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:u}}const Ws=new U(0,1,0),No=(e,o,t)=>new U(o*Math.cos(e),t,o*Math.sin(e));function qr(e,o){const t=new Nt;t.name="W1-planting";let s=Qe(3090);const a=new Fe,r=new Fe,n=new Fe;function u(w,g,m,x,S,k,A,P=2){const y=No(g+Math.PI/2,1,0),E=No(g,m,S);a.seed=A;const R=y.clone().multiplyScalar(8e-4);let O=[w.clone().sub(R),w,w.clone().add(R)];for(let ee=1;ee<=P;ee++){const X=ee/P,V=w.clone().addScaledVector(E,X).addScaledVector(Ws,-k*X*X),Z=x*(.035+.965*Math.sin(X*Math.PI)**.64),J=V.clone().addScaledVector(Ws,-.24*Z),ne=[J.clone().addScaledVector(y,-Z),V,J.clone().addScaledVector(y,Z)];for(let G=0;G<2;G++)a.quadUV(yt(O[G]),yt(ne[G]),yt(ne[G+1]),yt(O[G+1]),[G/2,(ee-1)/P],[G/2,X],[(G+1)/2,X],[(G+1)/2,(ee-1)/P]);O=ne}}const{climber:d,shrub:l,tree:i}=vs(()=>s(),o,(w,g,m,x,S)=>{if(rt(r,w,g,Math.max(m,.007),Math.max(x,.0035),S),S===5&&w.y<.69)for(let k=1;k<=6;k++)u(w.clone().lerp(g,k/7),k*2.4+g.z,.118,.052,.095,.064,.29)},(w,g,m,x,S,k,A)=>{const P=A>.7?.93:w.y>1.55?1.57:1.17;u(w,g,m*P,x*P,S,k*P,A)});for(let w=11.82;w<25.6;w+=.245+s()*.1)l(ze(w,-1.31,.678),w,.59+.19*s(),.22);s=Qe(4094428816);for(const[w,g,m]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=ze(w,-1.76,.67);for(let S=-2;S<=2;S++){const k=x.clone().lerp(ze(w+S*.38,-1.68,.69+g),.62),A=ze(w+S*.43,-1.73+s()*.14,.67+g+s()*.37);d(x,k,A,m)}}s=Qe(3092);for(let w=-3;w<=3;w++)d(ze(28.25,-1.76,.68),ze(28.25+w*.18,-1.8,1.46),ze(28.25+w*.41,-1.69,1.87+.17*s()),.91);s=Qe(3685289768);for(const w of[19.13,23.93,24.33]){const g=ze(w,-1.4,1.43+s()*.35);rt(r,ze(w+.09,-1.39,.67),g,.038,.023);for(let m=0;m<23;m++)u(g,m*2.4,.3+s()*.25,.078,.26+s()*.48,.14+m*.04,.735,8)}s=Qe(687629809);const f=ze(7.5,-2.03,2.36);rt(n,ze(7.26,-1.85,1.37),f,.165,.121,9);for(let w=0;w<17;w++){const g=w*2.4,m=f.clone().add(No(g,.48,.71-w*.056));rt(r,f,m,.026,.015);for(let x=-8;x<=8;x++)u(m,g+x*.123,.69-.003*x*x,.047,.75-w*.044,.25+s()*.31,.33+s()*.29,4)}s=Qe(2770714907);for(let w=6.57;w<8.82;w+=.31)l(ze(w,-1.3,1.38),w,.19,.24,.81);s=Qe(724199201);const c=ze(11.84,-1.65,1.31);rt(n,ze(11.82,-1.54,.684),c,.14,.109,9);for(let w=0;w<19;w++){const g=w*2.4,m=.63+.15*s(),x=.95-.032*w;let S=c;for(let k=1;k<=20;k++){const A=k/20,P=c.clone().add(No(g,m*A,x*A-.38*A*A));if(rt(r,S,P,.009,.007,3),k>=3)for(const y of[-1,1])u(P,g+y*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=P}}s=Qe(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(ze(w,-1.53,.68),w,(w<14?1.51:.91)+.39*s(),.35,w<13?.81:.91);s=Qe(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(ze(w,-1.43,.68),w,1.39+s()*.38,.29);s=Qe(1925033327);const v=ze(13.43,2.26,2.57);i(ze(13.75,2.33,0),v,[ze(13.04,2.37,3.15),ze(13.79,2.13,2.96),ze(13.39,1.76,3.34)]);const h=Ve({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=a0;const p=new Ne(a.build(),h);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[w,g,m]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const x=new Ne(g.build(),m);x.name=w,x.castShadow=x.receiveShadow=!0,t.add(x)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof Ne&&w.geometry.dispose();h.dispose()},t}const ra=dt(Ct(0,0),[22.77,45.73]),j0=(e,o=0)=>$(ra,e,-o);function M0(e,o){const[t,s]=Ze(ra,e,o);return[t,-s]}const S0=e=>.85-.04*qo((e-2)/42,0,1),v0=[1.35,2.8],lo=v0[0]-.38,ia=e=>{const o=qo((1.56-e)/.56,0,1);return v0[0]-(v0[0]-lo)*o*o},Mn=(e,o)=>ot(e)-.39*qo((o-1)/4.3,0,1);function Rr(e,o){const[t,s]=M0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[a,r]=wa(e,o);if(a>=ia(r)&&a<=v0[1]&&r>=1&&r<=5.3)return Mn(a,r);if(a<=0&&Math.abs(r)<=1)return S0(t)}if(s<=1.85||s0(e,o)[0]<=2&&t<2)return S0(t)}}function Gr(e,o){const[t,s]=M0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[n,u]=s0(e,o);return n<2.35&&Math.abs(u)<.77}if(t<44)return!1;const[a,r]=wa(e,o);return a<=.05&&Math.abs(r)<.76||a>ia(r)+.2&&a<v0[1]-.2&&r>.65&&r<5.05}const u0=.5,q0=Jt.steps.end+.65;function Ir(e,o){const t=[],s=([V,Z],J)=>[V,J,Z],a=(V,Z,J)=>s($(e,V,Z),J),r=(V,Z,J)=>s($(o,V,Z),J),n=Jt.steps.width/2,u=Jt.steps.risers[0],d=Jt.steps.end,l=Q0.planter.ring,i=s(l[5],0),f=s(l[4],0),c=s(l[3],0),v=a(u,-n,0),h=a(d,-n,u0),p=a(q0,-n,u0),w=a(q0,n,u0),g=r(Be.end,Be.across[1],u0),m=r(Be.end,1.05,u0),x=[-139.4,u0,99.8],S=[-141.1,0,99.8],k=a(q0+1.6,-n,0),A=(V,Z,J,ne)=>t.push([V,Z,J],[V,J,ne]);A(v,h,x,i),t.push([i,x,f],[f,x,c]),t.push([c,x,m]),A(h,p,S,x),t.push([p,k,S],[S,m,x]);const P=s(i0(vt,-1),ot(vt)),y=34.18,E=s(i0(y,-1),ot(y)),R=s(i0(y,-1.45),0);t.push([S,P,m],[S,R,P],[P,R,E]),A(c,m,g,r(.62,Be.across[1],0));const O=a(d,n,u0),ee=a(q0,1.6,0);A(h,O,w,p),A(p,w,a(q0+1.6,n,0),k),A(O,w,ee,a(u,n,0)),t.push([w,ee,a(q0+1.6,n,0)]);const X=t.map(([V,Z,J])=>{const ne=Z[0]-V[0],G=Z[2]-V[2],L=J[0]-V[0],Y=J[2]-V[2],ue=ne*Y-G*L,Se=Z[1]-V[1],ye=J[1]-V[1],Ge=(G*ye-Se*Y)/ue,$e=(Se*L-ne*ye)/ue,Ye=Math.hypot(Ge,1,$e),it=[Ge/Ye,1/Ye,$e/Ye];return{a:V,b:Z,c:J,dx:ne,dz:G,ex:L,ez:Y,det:ue,normal:it}});return{height(V,Z){if(!(V<-146||V>-135||Z<87||Z>102))for(const{a:J,b:ne,c:G,dx:L,dz:Y,ex:ue,ez:Se,det:ye}of X){const Ge=((V-J[0])*Se-(Z-J[2])*ue)/ye,$e=((Z-J[2])*L-(V-J[0])*Y)/ye;if(Ge>=-1e-8&&$e>=-1e-8&&Ge+$e<=1+1e-8)return(1-Ge-$e)*J[1]+Ge*ne[1]+$e*G[1]}},draw(V){for(const{a:Z,b:J,c:ne,det:G,normal:L}of X){const Y=ue=>V.vertex(ue,L,ue[0],ue[2]);V.tri(Y(Z),Y(G<0?J:ne),Y(G<0?ne:J))}}}}const Ls=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],_r=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Wr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Lr=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Sn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Fr=_r;function Fs(e){const[o,t,s,a]=T1(e);return(r,n,u=0)=>{if(r<o-u||r>s+u||n<t-u||n>a+u)return!1;if(h0(r,n,e))return!0;if(u>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(mn(r,n,...e[l],...e[d])<u)return!0}return!1}}function kn(e){const o=e.water,t=pa.area(o.map(([a,r])=>new gt(a,r)));if(!Number.isFinite(t)||!t||o.some(([a,r],n)=>{const[u,d]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return u===a&&d===r||l===a&&i===r}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:Fs(s),apron:Fs(e.deck)}}const xa=kn({id:"north",centre:[-176.66,20.09],water:Fr,deck:Wr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ba=kn({id:"middle",centre:[-128.57,91.95],water:Lr,deck:Sn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),jr=xa.wet,Nr=ba.wet;function Xa(e,o){return xa.apron(e,o)||ba.apron(e,o)}function zn(e){function o(s,a){e.beginPath();for(const[r,n]of s)e.lineTo(r,n);e.closePath(),e.fillStyle=a,e.fill()}function t(s,a){e.strokeStyle=a,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function Ur(e,{deck:o,water:t}){e.save();const{draw:s,edge:a}=zn(e);s(o,"#00ff00"),a(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),a(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)a(.72+r*.03,"#00000e");e.restore()}let Da;const Pn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Tn(){if(Da)return Da;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:a}=zn(o);for(const[n,u,d,l]of[[0,-189,8,xa],[1024,-141,80,ba]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-u*t,-d*t),o.lineJoin="round",!n){const i=bs.surfaces.find(f=>f.id==="north-pool-lawn");s(i.outline,"#004000");for(const f of bs.surfaces)if(f.finish==="crazy-paving"){f.outline&&s(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,h]of c)o.lineTo(v,h);a(f.width,"#400000")}}}Ur(o,l),o.restore()}const r=new fs(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Do,Da=r,r}const[Ca,js]=f0.gateway.points,So=dt(f0.lane.from,[f0.lane.to[0]-f0.lane.from[0],f0.lane.to[1]-f0.lane.from[1]]),Ao=dt(Ca,[js[0]-Ca[0],js[1]-Ca[1]]),An=-Ze(Ao,So.ox,So.oz)[1]/(Ao.cx*So.ax+Ao.cz*So.az),wt=dt($(So,An,0),[Ao.cx,Ao.cz]),mt=dt($t.foot,[$t.toward[0]-$t.foot[0],$t.toward[1]-$t.foot[1]]),je=.6,Et=$t.end,A0=$t.risers,{foot:qa,toward:Ns}=Jt.steps,Go=dt(qa,[Ns[0]-qa[0],Ns[1]-qa[1]]),Bt=dt(Eo.axis.origin,Eo.axis.along),ms={id:"elena-south",name:"Calle Elena (south)",pts:[Eo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},jt=dt(Be.foot,[Be.toward[0]-Be.foot[0],Be.toward[1]-Be.foot[1]]),En=Ir(Go,jt),gs=15.8,co=[-154.45,99.4],ca=$(jt,gs,0),ct=dt(co,[ca[0]-co[0],ca[1]-co[1]]),_t=Math.hypot(ca[0]-co[0],ca[1]-co[1]),Dn={id:"eva-west",name:"Calle Eva",pts:[ms.pts[3],Be.foot,$(jt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Cn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],co],hw:.85,front:2.3,walk:[0,99],kind:2},Xt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[f0.lane.from,f0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ms,Cn,Dn],ke=dt(At.frame.origin,At.frame.along),Gt=At.frame.length,Ae=At.frame.halfWidth,de=At.level.rise,ao=de+2.65,r0=.087,la=.94,uo=.94,Co=At.doors.map(e=>{const o=Math.max(e.along,At.level.rampLength+uo+.26+e.width/2),t=e.width/2+.26+uo/2;return{...e,along:o,bays:[o-t,o+t]}});function Ka(e,o,t=0){return Math.abs(o)<=Ae+la-t&&Co.some(s=>s.side*o>0&&s.bays.some(a=>Math.abs(a-e)<uo/2-t))}const Uo=D0.points.map(([e,o])=>Ze(ke,e,o)),ft={a0:Gt,a1:(Uo[0][0]+Uo[1][0])/2,hw:Math.abs(Uo[0][1]-Uo[1][1])/2},Vr={a0:-1.6},bt={a0:ft.a1,a1:ft.a1+5,hw:1.7,path:.95},ht=dt([-170.75,68.45],[.3,.954]),Vt=1.15,Tt=7.4,et=1.45,Yt=je+2.85,Za=[-176.66,20.09],Qa=[-128.57,91.95],Br=-.16,qe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Pt=[{id:"walk-apron",f:ke,a0:Vr.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:ke,a0:0,a1:Gt,c0:-Ae,c1:Ae,kind:2,y:de},{id:"walk-court",f:ke,a0:ft.a0,a1:ft.a1,c0:-ft.hw,c1:ft.hw,kind:2,y:de},{id:"miguel",f:ht,a0:0,a1:Tt,c0:-et,c1:et,kind:2,y:je},{id:"junction",f:dt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ke,a0:bt.a0,a1:bt.a1-.5,c0:-.95,c1:bt.path,kind:1,y:de},{id:"miguel-return",f:ct,a0:-.25,a1:_t,c0:-1.27,c1:1.27,kind:2,y:je}];function $r(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:a}=At.level;return o>t[0]?Math.min(1,e/s)*de:de*a.filter(r=>e>=r).length/a.length}function Hr(e,o){return e<0?0:e>=Be.end?.5+(je-.5)*Math.min(1,(e-Be.end)/(gs-Be.end)):o>=Be.across[0]&&o<=Be.across[1]?.5*Be.risers.filter(t=>e>=t).length/Be.risers.length:.5*e/Be.end}function qn(e,o){const t=_1(e,o);if(t!==void 0)return t;const s=q1(e,o);if(s!==void 0)return s;const a=N1(e,o);if(a!==void 0)return a;const r=Rr(e,o);if(r!==void 0)return r;const[n,u]=Ze(ke,e,o);if(n>=0&&n<=Gt&&Math.abs(u)<=Ae)return $r(n,u);if(Ka(n,u))return de+r0;if(n>Gt&&n<=ft.a1&&Math.abs(u)<=ft.hw||n>ft.a1&&n<=bt.a1+.3&&Math.abs(u)<=bt.hw+.3)return de;const[d,l]=Ze(Go,e,o);if(d>=0&&d<=Jt.steps.end&&Math.abs(l)<=Jt.steps.width/2)return u0*Jt.steps.risers.filter(x=>d>=x).length/Jt.steps.count;const i=En.height(e,o);if(i!==void 0)return i;const[f,c]=Ze(mt,e,o);if(f>0&&Math.abs(c)<2.2)return f>=Et?je:c>=$t.across[0]?je*A0.filter(x=>f>=x).length/A0.length:je*f/Et;const[v,h]=Ze(jt,e,o);if(v>=0&&v<gs+1.1&&Math.abs(h)<1.1)return Hr(v,h);const[p,w]=Ze(ct,e,o);if(p>-.5&&p<=_t&&Math.abs(w)<1.4)return je;const[g,m]=Ze(ht,e,o);return g>-1&&g<Tt+1&&Math.abs(m)<2||E0(Cn,e,o).d<2?je:0}function E0(e,o,t){let s={d:1/0,s:0,side:0},a=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],u=e.pts[r+1],d=u[0]-n[0],l=u[1]-n[1],i=Math.hypot(d,l);let f=((o-n[0])*d+(t-n[1])*l)/(i*i);f=Math.max(0,Math.min(1,f));const c=n[0]+d*f,v=n[1]+l*f,h=Math.hypot(o-c,t-v);h<s.d&&(s={d:h,s:a+f*i,side:Math.sign(d*(t-n[1])-l*(o-n[0]))}),a+=i}return s}function Rt(e,o,t,s=0){const[a,r]=Ze(e.f,o,t);return a>=e.a0-s&&a<=e.a1+s&&r>=e.c0-s&&r<=e.c1+s}function kt(e,o,t,s,a){return[$(e,o,s),$(e,t,s),$(e,t,a),$(e,o,a)]}function Or(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const a=e.pts[s],r=e.pts[s+1],n=r[0]-a[0],u=r[1]-a[1],d=Math.hypot(n,u),l=n/d,i=u/d,f=-i*o,c=l*o,v=.02;if(t.push([[a[0]-l*v+f,a[1]-i*v+c],[r[0]+l*v+f,r[1]+i*v+c],[r[0]+l*v-f,r[1]+i*v-c],[a[0]-l*v-f,a[1]-i*v-c]]),s>0){const h=[];for(let p=0;p<16;p++){const w=p/16*Math.PI*2;h.push([a[0]+Math.cos(w)*o,a[1]+Math.sin(w)*o])}t.push(h)}}return t}function Ht(e,o,t,s){const a=o.map(([r,n,u])=>[r,s??n-t,u]);if(a.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(a[3],a[2],a[1],a[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(a[r],a[n],o[n],o[r])}}function ua(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let h=0;h<4;h++){const p=(h+1)%4;e.quad(c[h],c[p],v[p],v[h])}}const[s,a,r,n]=o[0];e.quad(n,r,a,s);const[u,d,l,i]=o[t];e.quad(u,d,l,i)}function Us(e,o){ua(e,o.map(({left:t,right:s,base:a,top:r})=>{if(!(r>a)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],a,t[1]],[t[0],r,t[1]],[s[0],r,s[1]],[s[0],a,s[1]]]}))}function Ja(e,o,t,s,a,r=[]){if(!(s>t))throw Error("Wall needs positive thickness");const n=[a,...r].map((f,c)=>{const v=f[0],h=f.at(-1);h&&v[0]===h[0]&&v[1]===h[1]&&(f=f.slice(0,-1));const p=ea(f);if(!p)throw Error("Empty wall contour");return p>0==(c===0)?f:[...f].reverse()}),u=([f,c],v)=>{const[h,p]=$(o,f,v);return[h,c,p]},d=n.map(f=>f.map(([c,v])=>new gt(c,v))),l=pa.triangulateShape(d[0],d.slice(1)),i=n.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const h of i)e.vertex(u(h,f<0?t:s),v,...h);for(const[h,p,w]of l)f>0?e.tri(c+h,c+p,c+w):e.tri(c+h,c+w,c+p)}for(const f of n)f.forEach((c,v)=>{const h=f[(v+1)%f.length];e.quad(u(c,t),u(h,t),u(h,s),u(c,s))})}const Yr=()=>Ve({key:"eva-mat",surface:`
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
}`}),Xr=()=>Ve({key:"eva-cover",surface:`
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
}`});function Rn(e,o,t){const s=Qe(2708),a=e(Ve({key:"eva-leaf",params:{side:a0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new U(0,1,0),u=y=>y.toArray();function d(y,E,R,O=R*.65){O=Math.max(O,.0035);const ee=E.clone().sub(y).normalize(),X=ee.clone().cross(Math.abs(ee.y)>.96?new U(1,0,0):n).normalize(),V=ee.clone().cross(X),Z=R>.036?8:3;let J=y.clone().addScaledVector(X,R),ne=E.clone().addScaledVector(X,O);for(let G=1;G<=Z;G++){const L=Math.PI*2*G/Z,Y=X.clone().multiplyScalar(Math.cos(L)).addScaledVector(V,Math.sin(L)),ue=y.clone().addScaledVector(Y,R),Se=E.clone().addScaledVector(Y,O);r.quad(u(J),u(ue),u(Se),u(ne)),R>.024&&(r.quad(u(y),u(ue),u(ue),u(J)),r.quad(u(E),u(ne),u(ne),u(Se))),J=ue,ne=Se}}function l(y,E,R,O,ee,X=0,V=s,Z=1){if(R<.001)return;const J=Math.cos(E),ne=Math.sin(E),G=y.clone().add(new U(J*R,O,ne*R*Z)),L=y.clone().lerp(G,.49);L.y+=R*.21,a.seed=X+V();for(const Y of[-1,1]){const ue=L.clone().add(new U(ne*ee*Y,-ee*.38,-J*ee*Y*Z)),Se=y.clone().lerp(G,.81).add(new U(ne*ee*Y*.66,R*.08,-J*ee*Y*Z*.66));a.quadUV(u(y),u(ue),u(Se),u(G),[.5,0],[.5+Y*.5,.48],[.5+Y*.33,.81],[.5,1])}}function i(y,E,R,O=0,ee=1){const X=s()*6;for(let V=0;V<R;V++){const Z=E*(.51+.6*s());l(y,X+V*2.4,Z,Z*(s()*1.9-.96),Z*(O?.43:.24),O,s,ee)}}function f(y,E,R,O,ee=0){const X=r.idx.length,V=a.idx.length;for(let Z=0;Z<O*(.55+t*.45);Z++){const J=Z*2.4,ne=R*Math.sqrt(s()),G=y.clone().add(new U(Math.cos(J)*ne,E*(.5+s()*.51),Math.sin(J)*ne));d(y,G,.009,.003);for(let L=1;L<=3;L++)i(y.clone().lerp(G,L/3),.089+R*.13,6);ee&&s()<.23&&i(G,.048,7,ee)}y.x>lo-R-.12&&y.x<v0[1]+R+.12&&y.z>1&&(r.idx.length=X,a.idx.length=V)}for(const[y,E]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let R=y;R<E;R+=.14)f(new U(R,ot(R)+.05,1.31),.35+s()*.059,.137,9);for(let R=y+.51;R<E;R+=1.26+s()*.75)f(new U(R,ot(R)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[y,E]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let R=y;R<E;R+=.26)f(new U(R,y>32?.66:ot(y)+.26,y>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function c(y,E,R,O,ee){const X=y.clone().add(new U(Math.cos(E)*R,R*(.31+s()),Math.sin(E)*R));if(y.x<22?(O===3&&(X.y+=.76*R),X.z=Math.max(-1.24,Math.min(X.y<2.98?-.99:.72,X.z))):X.z=Math.max(-3.19,Math.min(-2.28,X.z)),ee>.035){const V=y.clone().lerp(X,.43);V.y-=.09*R,V.x+=.11*R*Math.sin(E),d(y,V,ee,ee*.83),d(V,X,ee*.83,ee*.64)}else d(y,X,ee,ee*.64);if(O)for(let V=0;V<3;V++)c(X,E+V*2.1+s(),R*.66,O-1,ee*.56);else{const V=y.x<22?.315:.263;for(let Z=0;Z<4;Z++)i(y.clone().lerp(X,.25*(Z+1)),V,9)}}const v=new U(31.47,.82,-3.05),h=e(o.pot);for(let y=0;y<20;y++){const E=(R,O,ee)=>[v.x+Math.cos(R*Math.PI/10)*O,ee,v.z+Math.sin(R*Math.PI/10)*O];h.quad(E(y,.18,.82),E(y,.265,1.24),E(y+1,.265,1.24),E(y+1,.18,.82)),h.quad(E(y,.27,1.19),E(y,.27,1.26),E(y+1,.27,1.26),E(y+1,.27,1.19)),e(o.soil).quad(E(y,0,1.24),E(y+1,.27,1.24),E(y+1,.27,1.24),E(y,.27,1.24))}const p=new U(31.31,2.14,-2.91);d(v,p,.042);for(let y=0;y<8;y++)c(p,y*2.4,.23+.03*y,1,.018);f(new U(31.47,1.21,-3.05),.32,.21,14);const w=new U(17.34,.87,-1.31),g=new U(17.04,2.73,-1.03),m=new U(17.37,1.63,-1.26),x=[[w,.135],[w.clone().lerp(m,.68),.111],[m,.11],[m.clone().lerp(g,.22),.099],[g,.078]];for(let y=0;y<12;y++){let E=function(R,O){const[ee,X]=x[R],V=O*Math.PI/6;return u(ee.clone().add(new U(Math.cos(V)*X,0,Math.sin(V)*X)))};for(let R=1;R<x.length;R++)r.quad(E(R-1,y),E(R,y),E(R,y+1),E(R-1,y+1));r.quad(u(g),E(4,y+1),E(4,y+1),E(4,y))}for(const y of[-1,1]){const E=m.clone().lerp(g,y<0?.39:.68),R=E.clone().add(new U(y*.24,.32,.055)),O=R.clone().add(new U(y*.46,.43,.19));d(E,R,.069,.054),d(R,O,.057,.039),c(O,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)c(g,y*2.4,.32+s()*.2,2,.028);for(let y=0;y<6;y++)c(g,y*1.04,.73+s()*.36,3,.081);for(let y=0;y<5;y++){const E=new U(8.97+s()*.77,.83,-2.98+s()*.5),R=E.clone().add(new U(s()*.48-.24,1.1+s(),s()*.54-.27));d(E,R,.094,.063);for(let O=0;O<9;O++){const ee=.5+y*.82+O*Math.PI+.24*s(),X=R.clone().add(new U(Math.cos(ee)*s()*.83,.32+s()*.76,Math.sin(ee)*s()*.87));d(R,X,.03,.015);const V=.29+s()*.73,Z=.53+s()*.91,J=.213+s()*.14;a.seed=.18+s()*.77;const ne=Math.cos(ee),G=Math.sin(ee);for(const L of[-1,1]){let Y=X,ue=X.clone().add(new U(G*.005*L,0,-ne*.005*L));for(let Se=1;Se<=9;Se++){const ye=Se/9,Ge=J*Math.pow(Math.sin(Math.PI*ye),.56),$e=.24*Math.sin(ye*Math.PI),Ye=X.clone().add(new U(ne*V*ye,Z*ye+$e,G*V*ye)),it=Ye.clone().add(new U(G*Ge*L,-Ge*(.35+.27*Math.sin(ye*11+y)),-ne*Ge*L)),Xe=(Se-1)/9;if(Se===1||Se===9||(O+3*y+Se*2+L)%13!==0)a.quadUV(u(Y),u(Ye),u(it),u(ue),[.5,Xe],[.5,ye],[.5+.5*L,ye],[.5+.5*L,Xe]);else{const Ke=ue.clone().lerp(it,.8);a.quadUV(u(Y),u(Ye),u(Ke),u(ue),[.5,Xe],[.5,ye],[.5+.5*L,ye],[.5+.5*L,Xe])}Y=Ye,ue=it}}}}const S=Qe(2706);function k(y){let E=y;const R=3+Math.floor(S()*5);for(let O=0;O<R;O++){const ee=E.clone().add(new U(S()*.13-.065,-.108,-.027));d(E,ee,.008,.006);for(let X=0;X<6;X++){const V=.086+S()*.105;l(ee,X*2.4+O,V,V*(S()-.72),V*.32,0,S)}E=ee}}function A(y,E,R,O,ee=1){const X=(Z,J,ne,G=0)=>i(Z,J,ne,G,ee),V=y.clone().lerp(E,.68);y.x>33&&V.set(34.25,2.98,-2.12),V.x-=.16,d(y,V,.032),d(V,E,.024);for(let Z=0;Z<6;Z++){const J=.28+.12*Z,ne=y.clone().lerp(V,J),G=Z%2?1:-1,L=ne.clone().add(new U((.09+s()*.21)*G,.21+s()*.19,(y.z>0?-.06:.06)*ee));for(let Y=1;Y<=3;Y++){const ue=ne.clone().lerp(L,Y/4),Se=ue.clone().add(new U(G*(.06+.17*s()),s()*.29-.095,(y.z>0?-1:1)*.085*ee));d(ue,Se,.005,.002),X(Se,.165,6),O&&Z>2&&s()<.42&&X(Se,.065,6,O)}d(ne,L,.009),X(L,.177,9),X(ne,.126,6)}for(const Z of[-1,1]){let J=E;for(let ne=1;ne<=12;ne++){const G=E.clone().addScaledVector(R,ne*Z/12);G.y+=.13*Math.sin(ne*.75)+.16*Math.sin(ne*.49+y.x)-.095*s(),d(J,G,.014),G.z>3&&G.x>7.45&&G.x<14.2&&ne%2===0&&k(G);for(let L=0;L<6;L++){const Y=G.clone().add(new U(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*ee));d(G,Y,.004),X(Y,.194,8),X(G.clone().lerp(Y,.49),.154,5),O&&s()<.71&&X(Y,.099,9,O)}J=G}}}for(const[y,E,R]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new U(y,ot(y),E),new U(y,ot(y)+2.06,E-.04),new U(y===16.63?1.34:y===22?1.02:1.81,0,0),R);A(new U(27.6,.94,.94),new U(27.6,2.78,.935),new U(.78,0,0),1,.165),A(new U(28.87,.86,-1.22),new U(28.68,3.68,-1.19),new U(1.49,0,0),1),A(new U(33.73,.66,-2.05),new U(34.33,3.38,-.89),new U(0,0,1.32),1),A(new U(11.27,.77,-5.43),new U(11.24,2.67,-4.58),new U(0,0,1.68),1),A(new U(24.05,.63,1.69),new U(24.09,2.74,2.16),new U(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const E=new U(y,.68,-2.03);for(let R=0;R<13;R++)l(E,R*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const E=new U(y,ot(16.3)+.295,-1.13);for(let R=0;R<9;R++)l(E,R*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const y of[18.52,20.86]){const E=new U(y,.65,4.1);d(E,E.clone().addScaledVector(n,2.54),.048);for(let R=0;R<10;R++)f(E.clone().addScaledVector(n,.236*R),.36,R>7?.12:.23,13)}const P=new U(17.86,3.17,3.82);d(new U(18,.65,3.82),P,.103,.082);for(let y=0;y<14;y++){const E=y*2.4,R=Math.cos(E),O=Math.sin(E);let ee=P;for(let X=1;X<=17;X++){const V=X/17,Z=P.clone().add(new U(R*V*1.43,2.37*V-(1.1+y*.128)*V*V,O*V*1.43));d(ee,Z,.013*(1-V*.8));for(const J of[-1,1])l(Z,E+J*1.24,.38*Math.sin(Math.PI*V)+.04,-.215*V,.032);ee=Z}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new U(y,ot(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let E=0;E<5;E++)f(new U(y,ot(y)+.05,1.47+E*.125),.25+s()*.13,.092,7)}const Kr=`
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
`,[Zr,Vo]=ro,Qr=`
  vec2 offsetMP=wp.xz-vec2(${he(y0.ox)},${he(y0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${he(y0.ax)},${he(y0.az)})),
               dot(offsetMP,vec2(${he(y0.cx)},${he(y0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${he(so.paving.along[0])} && mp.x<${he(ro[0].a)} &&
       mp.y>=${he(so.paving.across[0])} && mp.y<=${he(so.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ro.map(({a:e,b:o,l:t,r:s,t:a,s:r})=>`
    if(mp.x>=${he(e)} && mp.x<${he(o)}) bounds=mix(vec2(${he(t)},${he(a)}),vec2(${he(s)},${he(r)}),(mp.x-${he(e)})/${he(o-e)});`).join("")}
    bool apron=mp.x>=${he(Aa.along[0])} && mp.x<${he(Aa.along[1])} && mp.y<${he(Aa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${he(Ha.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${he(Vo.a)} && mp.x<${he(Vo.b)})
        right=mix(${he(Zr.s)},right,smoothstep(${he(Vo.a)},${he(Vo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${he(Ha.columns)}*pitch/(right-bounds.x),mp.x-${he(ro[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Jr=new Dt(ke.ox,ke.oz,ke.ax,ke.az),Gn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Vs(e=new Te(1,1,1),o="stucco"){return Ve({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Jr},uStains:Ee.uStains},surface:Gn+`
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
}`})}function ei(){return Ve({key:"painted",surface:Gn+`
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
}`})}const In=`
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
`;function ti(e){return Ve({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Tn()}},surface:In+gn+D1+`
uniform vec4 uLaneA[${ut.segments}]; uniform vec4 uLaneB[${ut.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ut.rectangles}]; uniform vec4 uRectB[${ut.rectangles}]; uniform vec4 uRectC[${ut.rectangles}];
uniform vec4 uMatA[${ut.mats}];
${Pn}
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
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${ut.segments}; i++) {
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
  for (int i = 0; i < ${ut.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${he(ke.ox)},${he(ke.oz)})) < 0.01;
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
    kind=eva.x<${he(Oe.ramp.end)} && eva.y>=${he(Oe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${he(Oe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${he(It.miguelInset)};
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
    float pitch = upperEva ? ${he(Oe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${he(It.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${he(It.aggregate)} : 0.115;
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
  for (int i = 0; i < ${ut.mats}; i++) {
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
  ${Kr}
  ${Qr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function oi(e="terracotta"){return Ve({key:e,surface:In+`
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
}`})}function ai(){return Ve({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function si(){return Ve({key:"roof",surface:`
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
}`})}function Bo(e=new Te(.28,.14,.07),o="timber"){return Ve({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${he(de+r0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function es(e,o){return Ve({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function ni(){return Ve({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function ri(){const e=Ve({key:"awning",surface:`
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
}`});return e.side=a0,e}function Ra(e="leaves",o=.55){const t=Ve({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=a0,t}function ts(e=new Te(.2,.15,.11),o="bark"){return Ve({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ii(){return Ve({key:"pot",surface:`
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
}`})}function fa(e=null,o=new Te(.78,.78,.74),t="ceramic"){return Ve({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ci(){return Ve({key:"coping",surface:`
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
}`})}function li(){return Ve({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ui(){return Ve({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function fi(){return Ve({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function hi({centre:e,depths:o,steps:t}){return Ve({key:"water",uniforms:{uBasin:{value:new Dt(...e,...o)},uFlight:{value:t?new Dt(...t.start,...t.forward):new Dt},uBend:{value:new U(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function di(){return Ve({key:"pooltile",physical:!0,surface:`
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
}`})}function Bs(e=6){return Ve({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function pi(){const e=Ve({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=a0,e}function $0(e,o){return Ve({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vi(){return Ve({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${he(ke.ox)},${he(ke.oz)});
  vec2 axis = vec2(${he(ke.ax)},${he(ke.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${he(Co.find(e=>e.side>0).bays[1])}
                          : ${he(Co.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${he(Ae+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${he(de+r0+.019)}) < .002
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
}`})}function mi(){return Ve({key:"soilmound",surface:`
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
}`})}function gi(e,o,t){const s=e.painted,a=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(a,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),ua(o(s),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(s,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(s,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,c,v,h,p,w){const g=i-c/2,m=i+c/2,x=(A,P,y,E,R,O,ee)=>t(A,P,y,f+(p>0?E:-R),f+(p>0?R:-E),v+O,v+ee),S=w==="gate";S||x(e.glass,g,m,0,.035,0,h);for(const A of[g-.06,m])x(s,A,A+.06,-.012,S?.11:.122,-.04,h+.065);if(x(s,g-.09,m+.09,0,.11,h,h+.085),x(e.terracotta,g-.08,m+.08,0,.14,-.04,0),w==="grille"){for(let A=g;A<=m;A+=.106)x(a,A,A+.016,.118,.134,0,h);for(const A of[0,.19,h*.53,h-.18,h-.025])x(a,g,m,.104,.126,A,A+.024);for(const A of[g,m-.032])x(a,A,A+.032,.035,.14,0,h);x(r,i-.024,i+.024,.034,.06,0,h);return}const k=Math.ceil(c/.088);for(let A=0;A<k;A++){const P=g+A*c/k;x(A%5===1?e.timberBench:r,P,P+c/k-.003,.034,.063,.01,h)}for(const A of[g,i-.024,m-.048])x(r,A,A+.048,.06,.081,0,h);if(S){for(const A of[.01,h-.13])x(r,g,m,.064,.085,A,A+.112);x(e.brass,m-.14,m-.084,.064,.108,.89,1.04),x(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let A=.07;A<h-.06;A+=.06)x(r,g+.04,m-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,i,f,c-.22,c+.108,6.18,6.36),t(s,i,f,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(s,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(s,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ua(o(s),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,h=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,h,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(s,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,i,f,.947,1.08,.41,.91),t(s,i,f,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(a,31.95,32.02,-1.88,-1.21,2.95,3.006),t(a,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(a,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(a,i,i+.02,f,f+.02,2.58,2.89);const u=es(new Te(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";const d=Xr();d.name="cast-lid";const l=o(d);for(let i=0;i<48;i++){let f=function(h,p){const w=29.99+Math.cos(h)*.192;return[w,ot(w)+p,-.63+Math.sin(h)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const h of[1,-1]){const p=h>0?.004:-.01,w=[0,h,0],g=l.vertex([29.99,ot(29.99)+p,-.63],w,0,0),m=x=>l.vertex(f(x,p),w,.192*Math.cos(x),.192*Math.sin(x));l.tri(g,m(h>0?v:c),m(h>0?c:v))}l.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,lo,1.06],[v0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const h=Math.min(f,v+.54);t(s,v,h,c-.06,c+.06,.21,ot(v)+.114),t(s,v,h,c-.049,c+.049,ot(v)+.112,ot(v)+.124)}for(const i of[.45,26.08]){const f=ot(i);for(let c=0;c<57;c++)t(u,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(u,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=ot(i)+(i<4?.075:.007);t(u,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(u,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let h=-5;h<=5;h++){const p=i+h*c*.075;t(u,p-.004,p+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=ot(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(a,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let h=0;h<9;h++){const p=.18-.017*h;t(a,i-p,i+p,f-p,f+p,c+v+.086+h*.02,c+v+.106+h*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const _n=()=>Ve({key:"eva-pressed-clay",surface:E1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${he(Oe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${he(Oe.face.porch)};
  bool tread=face==${he(Oe.face.tread)};
  float approach=smoothstep(${he(Oe.blendStart)},${he(Oe.end)},uv.x);
  float pitch=(porch||tread)?${he(Oe.porch.pitch)}:${he(Oe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${he(Oe.porch.halfJoint)}:mix(${he(Oe.clay.halfJoint)},${he(Oe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${he(Oe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Wn=()=>Ve({key:"eva-lime",surface:`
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
}`}),Ln=()=>Ve({key:"eva-earth",surface:`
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
}`});function wi(e,o=1,t=!0){const s=new Nt;s.name="W2",s.position.set(xt.ox,0,xt.oz),s.rotation.y=Math.atan2(-xt.az,xt.ax);const a=_n(),r=Wn(),n=Ln(),u=new Map;function d(P){return u.has(P)||u.set(P,new Fe),u.get(P)}function l(P,y,E,R,O,ee,X){d(P).box(y,ee,R,E,X,O)}function i(P,y,E,R,O,ee=0,X=!1){const V=[y,...yo.filter(J=>J>y&&J<E),E];function Z(J,ne){return[J,ot(J)+ee,ne+(X?Wt(J):0)]}for(let J=1;J<V.length;J++){const ne=V[J-1],G=V[J];d(P).quadUV(Z(ne,R),Z(ne,O),Z(G,O),Z(G,R),[ne,R],[ne,O],[G,O],[G,R])}}let f=0;for(const P of Oe.drains)i(a,f,P-Oe.drainHalfWidth,-1,1),i(e.ironBlack,P-Oe.drainHalfWidth,P+Oe.drainHalfWidth,-1,1),f=P+Oe.drainHalfWidth;i(a,f,vt,-1,1,0,!0);const c=P=>{const[y,E]=Ze(xt,...$(jt,Oe.ramp.end,-P));return[y,.5,E]};d(a).quadUV([vt,ot(vt),Wt(vt)-1],[vt,ot(vt),Wt(vt)+1],c(1.05),c(-1.05),[vt,-1],[vt,1],[vt+Oe.gate-Oe.ramp.end,1.05],[vt+Oe.gate-Oe.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[P,y,E]of[[0,lo,3.6],[v0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,P,y,1,E,.06);for(const[P,y,E]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(a,P,y,1,E);for(const R of[P-.11,y])l(r,R,R+.11,1.1,E,.25,ot(R)+.115)}i(a,20.78,23.61,-1.5,-1),i(a,11.45,16.3,-1.82,-1),i(a,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,ot(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(a,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(P,y,E,R,O=2){l(r,P,y,E,R,0,ot((P+y)/2)+O)}v(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])v(P,P+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,y]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,P,y,-1.5,-1,0,ot(P)+.29);const R=ot(P)+.29;l(n,P+.066,y-.066,-1.5+.01,-1.078,R,R+.022),l(r,P,y,-1.078,-.992,R,R+.067);for(const O of[P,y-.066])l(r,O,O+.066,-1.5,-1.078,R,R+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function h(P,y,E,R,O,ee,X=Oe.face.tread){const V=d(e.terracotta),Z=[[P,ee,E],[P,ee,R],[y,ee,R],[y,ee,E]],J=Z.map(([G,,L])=>[G,O,L]);V.quad(J[3],J[2],J[1],J[0]);for(let G=0;G<4;G++){const L=(G+1)%4;V.quad(J[G],J[L],Z[L],Z[G])}const ne=d(a);ne.seed=X,ne.quadUV([P,ee,E],[P,ee,R],[y,ee,R],[y,ee,E],[P,E],[P,R],[y,R],[y,E]),ne.seed=Oe.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,Oe.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const p=(P,y)=>[P,ot(P)+y,Wt(P)-1],w=(P,y)=>[[30.82,y,-1.8],p(30.82,P),p(32,P),[32,y,-1.8]];Ht(d(e.painted),w(0,.805),0,.32);const g=Yr();g.name="porch-mat",Ht(d(g),w(.015,.82),.015);for(const[P,y,E]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const R=(ee,X)=>[ee,ot(ee),X],O=ee=>Wt(ee)-1;d(a).quadUV(R(P,E),R(P,O(P)),R(y,O(y)),R(y,E),[P,E-Wt(P)],[P,-1],[y,-1],[y,E-Wt(y)])}function m(P,y,E,R,O,ee){const X=(V,Z)=>[V,ot(V)+O,Z];Ht(d(ee),[X(P,R),X(P,Wt(P)-1-E),X(y,Wt(y)-1-E),X(y,R)],0,.25)}const x=34.18,S=(P,y)=>[P,ot(P)+.19,y];m(32.08,x-.08,0,-2.27,.17,r),Ht(d(n),[S(32.08,-2.27),S(32.08,Wt(32.08)-1.081),S(x-.08,Wt(x-.08)-1.081),S(x-.08,-2.27)],.02);for(const P of[32,x-.08])m(P,P+.08,0,-2.27,.24,r);const k=(P,y)=>[P,ot(P)+.24,Wt(P)-1-y];Ht(d(r),[k(32.08,.081),k(32.08,0),k(x-.08,0),k(x-.08,.081)],.07),m(x,vt,0,-1.96,.17,r),v(34.18,vt,-2.32,-1.91,2.27);const A=vt-32.94;d(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(a,29.5,vt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ua(d(e.painted),Array.from({length:31},(P,y)=>{const E=24.82+y*.047,R=2.91-.31*(E-25.5)**2;return[[E,2.66,.98],[E,R,.98],[E,R,1.32],[E,2.66,1.32]]}));for(const P of[24.9,26.02])l(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,y]of[[24.24,24.9],[26.13,28.42]])l(r,P,y,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),gi(e,d,l),t&&Rn(d,e,o);for(const[P,y]of u){const E=new Ne(y.build(),P);E.name=P===a?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(R=>e[R]===P)??(P.name||"leaves")),E.castShadow=E.receiveShadow=!0,s.add(E)}return s}function xi(e,o){const t=new Nt;t.name="W2-planting",t.position.set(xt.ox,0,xt.oz),t.rotation.y=Math.atan2(-xt.az,xt.ax);const s=new Map;Rn(n=>(s.has(n)||s.set(n,new Fe),s.get(n)),e,o);const a=new Set(Object.values(e)),r=Array.from(s,([n,u])=>{const d=new Ne(u.build(),n);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),a.has(n.material)||n.material.dispose()},t}function Ga(e,o,t,s,a,r=a*.86){const[n,u]=$(o,t,s);return{id:e,x:n,z:u,angle:Math.atan2(o.az,o.ax),along:a,across:r}}const{along:$o,across:Ho}=At.pebbleMat,Fn={id:"B0",lanes:Xt,rectangles:Pt,mats:[Ga("walkway",ke,($o[0]+$o[1])/2,(Ho[0]+Ho[1])/2,($o[1]-$o[0])/2,(Ho[1]-Ho[0])/2),Ga("inner",ct,4.85,0,.76),Ga("miguel",ht,4.9,0,.8)]};function Ia(e){return{value:new Dt(e.ox,e.oz,e.ax,e.az)}}function bi(e){const o=mr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ia(jt),uSouth:Ia(Bt),uGateway:Ia(wt),uDeck:{value:new Dt(qe.x0,qe.x1,qe.z0,qe.z1)}}}function _0(e,o){const t=e.map(a=>a[0]),s=e.map(a=>a[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function jn(e){return _0(e.flatMap(({x0:o,x1:t,z0:s,z1:a})=>[[o,s],[t,a]]),0)}const x0={cervantes:hs(0),west:Ct(2,0),eva:i0(0),east:i0(vt),south:d0(0,0),alberto:Ct(to,0)},N0=[{id:"B0",bounds:Mo,joins:["cervantes","east","south","alberto"],surface:Fn},{id:"E1",bounds:_0([x0.alberto,Ct(ga,0)],6),joins:["alberto"]},{id:"W1",bounds:_0([x0.west,x0.cervantes,Ct(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:_0([j0(-2,-2),j0(-2,10.5),j0(53,-2),j0(53,10.5),x0.west,x0.eva],3),joins:["west","eva"]},{id:"W2",bounds:_0([x0.eva,x0.east],4),joins:["eva","east"]},{id:"MP2",bounds:_0(ro.flatMap(({a:e,b:o,l:t,r:s,t:a,s:r})=>[d0(e,t),d0(e,a),d0(o,s),d0(o,r)]),4),joins:["south"]}],ko=jn(N0.map(e=>e.bounds)),yi={x0:-245,x1:-75,z0:-35,z1:135},Nn=jn([yi,O1,_0([[ko.x0,ko.z0],[ko.x1,ko.z1]],12)]),Mi=N0.flatMap(e=>e.surface?[e.surface]:[]);function Si(e,o,t){const s=[{id:"W1",build:()=>qr(o,t)},{id:"W2",build:()=>xi(o,t)}],a=new Set(N0.map(n=>n.id));if(a.size!==N0.length)throw Error("Duplicate section ID");for(const[n,[u,d]]of Object.entries(x0)){const l=N0.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>u<i.x0||u>i.x1||d<i.z0||d>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=s.map(({id:n,build:u})=>{if(!a.delete(n))throw Error("Unknown or duplicate garden "+n);const d=N0.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function f(c,v,h){const p=Math.hypot(Math.max(0,d.x0-c,c-d.x1),Math.max(0,d.z0-v,v-d.z1));if(!l&&p<=26)l=u(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&p>(h?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,u,d=!1){let l=!1;for(const i of r)i.update(n,u,d)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function ki(){const e=Ms.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Ms.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function zi(e,o,t,s){const a=s??ko,r=s??Nn,n=new U((a.x0+a.x1)/2,2,(a.z0+a.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const u=n.clone().addScaledVector(o,200);e.position.copy(u),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(u),d.lookAt(n),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),i=s?[s]:N0.map(E=>E.bounds);let f=1/0,c=-1/0,v=1/0,h=-1/0;const p=new U;for(const E of i)for(const R of[E.x0-3,E.x1+3])for(const O of[E.z0-3,E.z1+3])for(const ee of[s?-4:-.5,8])p.set(R,ee,O).applyMatrix4(l),f=Math.min(f,p.x),c=Math.max(c,p.x),v=Math.min(v,p.y),h=Math.max(h,p.y);let w=1/0,g=-1/0;for(const E of[r.x0,r.x1])for(const R of[r.z0,r.z1])for(const O of[s?-4:-1,14])p.set(E,O,R).applyMatrix4(l),w=Math.min(w,-p.z),g=Math.max(g,-p.z);d.left=f,d.right=c,d.bottom=v,d.top=h,d.near=Math.max(.5,w-5),d.far=g+5,d.updateProjectionMatrix();const m=c-f,x=h-v,S=t/Math.max(m,x),k=Math.min(t,Math.max(256,Math.ceil(m*S/64)*64)),A=Math.min(t,Math.max(256,Math.ceil(x*S/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=d.far-d.near,y=Math.max(m,x)/t;return e.shadow.bias=-.05/P,e.shadow.normalBias=y*2.6,e.shadow.radius=1,Ee.uPcss.value.set(P,y,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:y}}const $s="villacana-pilot-settings-v2";class Hs{constructor(o={}){Q(this,"value");Q(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem($s)??"{}")}catch{}this.value={...Cs,...t,...o},this.value.quality in F0||(this.value.quality=Cs.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem($s,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Pi(){const{scene:e}=await new Qn().loadAsync(v1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(k0.x,k0.soil-.012,k0.z),e.rotation.y=k0.turn*Math.PI/180,e.traverse(o=>{var a;if(!(o instanceof Ne))return;const t=o.material,s=t.name==="banana-leaf";o.material=Ve({key:t.name,params:{side:a0,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(a=t.normalMap)==null||a.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function Ti(e,o){const t=Qe(2446),s=o(e.bark),a=o(Ve({key:"e1-garden",params:{side:a0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=vs(t,.65,(c,v,h,p,w)=>rt(s,c,v,h,p,w),(c,v,h,p,w,g,m)=>{const x=new U(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),S=c.clone().add(new U(Math.cos(v)*h,w-g,Math.sin(v)*h)),k=c.clone().lerp(S,.48);k.y+=g*.26,a.seed=m,a.quad(yt(c),yt(k.clone().add(x)),yt(S),yt(k.sub(x)))}),{pollardedTree:n,floweringShrub:u,lantern:d}=ks.furtherNorthLawn,l=ze(n.s,n.o,Ue+1.78);rt(s,ze(n.s,n.o,Ue),l,.21,.16,9);for(let c=0;c<7;c++){const v=ze(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),Ue+2.25+t()*.44);rt(s,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(ze(u.s,u.o,Ue),u.s,u.height,u.radius,1.2);for(const c of[-1,1])r.climber(ze(104.2+c*.83,-4.35,Ue),ze(104.2+c*.76,-4.38,1.43),ze(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);rt(i,ze(d.s,d.o,Ue),ze(d.s,d.o,d.height+Ue),.048,.033,10),rt(i,ze(d.s,d.o,d.height+Ue),ze(d.s,d.o,d.height+Ue+.08),.09,.2,8),rt(o(e.ceramicWhite),ze(d.s,d.o,d.height+Ue+.08),ze(d.s,d.o,d.height+Ue+.35),.15,.21,8),rt(i,ze(d.s,d.o,d.height+Ue+.35),ze(d.s,d.o,d.height+Ue+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of ks.candelabraCacti.items){const v=ze(c.s,c.o,.88);rt(s,ze(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let h=0;h<22;h++){const p=h*2.4,w=(.12+.32*t())*c.spread,g=c.s+Math.cos(p)*w,m=c.o+Math.sin(p)*w*.68,x=ze(g,m,1.5+t()*.61),S=ze(g,m,c.height-.9*t());rt(f,v,x,.105,.086,6),rt(f,x,S,.091,.045,6);const k=ze(g+.19*Math.cos(p),m+.19*Math.sin(p),x.y+.35);rt(f,x,k,.071,.056,6),rt(f,k,ze(g+.19*Math.cos(p),m+.19*Math.sin(p),S.y-.26),.055,.027,6)}}return r}const Ai=()=>Ve({key:"e1-clay",surface:gn+`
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
}`});function Ei(e,o){const t=new Nt;t.name="E1";const s=new Map;function a(h){return s.has(h)||s.set(h,new Fe),s.get(h)}function r(h,p,w){const[g,m]=Ct(h,p);return[g,w,m]}function n(h,p,w,g,m,x,S,k=S){Ht(a(h),[r(p,g,S),r(p,m,S),r(w,m,k),r(w,g,k)],0,x)}const u=a(o),d=[[to,0],[to+.5,-.012],[90.8,-.012],[93.1,Ue-.014],[128,Ue-.014],[130,0]];for(let h=1;h<d.length;h++){const[p,w]=d[h-1],[g,m]=d[h];u.quad(r(p,-6,0),r(p,-5,w),r(g,-5,m),r(g,-6,0)),u.quad(r(p,-5,w),r(p,2,w),r(g,2,m),r(g,-5,m)),u.quad(r(p,2,w),r(p,3,0),r(g,3,0),r(g,2,m))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Ai();n(l,to,xo,-.95,.95,-.4,0),n(l,xo,To,bo,.95,-.4,0,Ue);for(const[h,p]of[xo,I0[1],I0[0]].entries()){const w=[I0[1],I0[0],To][h],g=Z0((p+w)/2,-.4);n(e.stucco,p,w,-.95,bo,-.4,g-.032);const m=h===2?w:w-.085;n(l,p,m,-.95,bo,g-.032,g),m<w&&n(e.junctionStone,m,w,-.95,bo,g-.032,g)}n(l,To,96.6,-.95,.95,-.4,Ue),n(l,94.6,96.6,-2,-.95,-.4,Ue),n(l,96.6,128,-.95,.95,-.4,Ue),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ue);const i=ka.gardenWall;n(e.stucco,...H0(i.s),-4.76,-4.54,-.4,Ue+i.heightStart,Ue+i.heightEnd),n(e.stucco,...H0(i.s),-4.23,-4.07,-.4,Ue+.15,Ue+.38),n(e.stucco,to,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Z0(93,.6));for(const h of[83.5,90]){n(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)n(e.timber,h-.45+p*.114,h-.344+p*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const p=i.door.s-.575+h*.048,w=g=>Math.sqrt(Math.max(0,g*g-(p+.024-i.door.s)**2));n(e.painted,p,p+.048,-4.55,-4.46,Ue,Ue+1.58+w(.58)),Math.abs(p+.024-i.door.s)<.46&&n(e.timberDark,p,p+.047,-4.47,-4.44,Ue,Ue+1.49+w(.46))}const f=Ti(e,a);for(const h of nn.planters){const[p,w]=h.s;if(p<71||w>ga)continue;const[g,m]=[...h.o].sort((k,A)=>k-A),x=k=>Math.max(Z0(k,g),Z0(k,m),Z0(k,.5))+h.height,S=[p,xo,...I0.slice().reverse(),w].filter(k=>k>=p&&k<=w);for(let k=1;k<S.length;k++){const A=S[k-1],P=S[k];n(e.painted,A,P,g,m,-.4,x(A),x(P));const y=Math.min(.055,(m-g)*.2);n(e.soil,A+.025,P-.025,g+y,m-y,-.38,x(A)+.006,x(P)+.006);const E=h.height>.3||h.id==="cervantes-alberto-corner-bed";E&&h.coping!=="brick"&&n(e.foliageCore,A+.008,P-.008,g+.074,m-.074,Math.min(x(A),x(P)),x(A)+.89,x(P)+.89);const R=Math.ceil((P-A)/.5);for(let O=0;O<R;O++){const ee=(O+.5)/R,X=A+(P-A)*ee,V=ze(X,(g+m)/2,x(A)*(1-ee)+x(P)*ee);f.shrub(V,X,h.coping==="brick"?.36:E?1.16:.44,Math.min(.315,(m-g)*.4),E?0:1.25)}}h.coping==="brick"&&n(e.terracotta,p,w,g-.015,g+.135,x(p),x(p)+.038)}const c=ka.seatPillar;n(e.stucco,...H0(c.s),-1.8,-.95,-.4,Ue+c.seatHeight),n(e.stucco,...H0(c.s),-1.8,-1.37,Ue+c.seatHeight,Ue+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Ue+c.pillarHeight,Ue+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Ue+.54,Ue+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Ue+.57,Ue+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ue+1.15,Ue+1.36);const v=ka.brickSteps;for(let h=0;h<v.risers;h++){const p=-.95-h*.28,w=Ue+v.totalRise*(h+1)/v.risers;n(e.painted,...H0(v.s),p-.28,p,-.4,w-.036);for(let g=0;g<6;g++){const m=v.s[0]+g*.126;n(e.terracotta,m,m+.124,p-.28,p+.015,w-.036,w)}}n(e.terracotta,...H0(v.s),-2.18,-1.79,-.4,Ue+v.totalRise);for(const[h,p]of s){const w=new Ne(p.build(),h);w.receiveShadow=!0,w.castShadow=h!==o,w.name="E1-"+h.name,t.add(w)}return t}function H0(e){return[e[0],e[1]]}function Di({x0:e,x1:o,z0:t,z1:s}){const a=new W0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([r,n])=>new gt(r,n)));return a.holes.push(new m1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[u,d]=Ct(r,n);return new gt(u,-d)}))),new g1(a).rotateX(-Math.PI/2)}function Ci(e){const o=new Nt;o.name="D2";const t=Ve({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function a(m){return s.has(m)||s.set(m,new Fe),s.get(m)}function r(m,x,S=S0(m)){const[k,A]=j0(m,x);return[k,S,A]}const n=[[-70,2],[-2,2],[...M0(...Ct(2,-1.03))],[...M0(...Ct(2,1.03))],[2,6.49],[44,6.49],[...M0(...i0(0,-1))],[...M0(...i0(0,1))],[...M0(...i0(0,3.6))],[51,2],[105,2]];for(let m=1;m<n.length;m++){const[x,S]=n[m-1],[k,A]=n[m];a(t).quadUV(r(x,-2.4),r(k,-2.4),r(k,A),r(x,S),[x,-2.4],[k,-2.4],[k,A],[x,S]),a(e.stucco).quad(r(x,S),r(k,A),r(k,A,0),r(x,S,0))}function u(m,x,S,k,A,P,y){const[E,R]=j0((x+S)/2,(k+A)/2);a(m).obox(E,R,ra.ax,ra.az,S-x,A-k,P,y)}for(let m=-70;m<105;m++){const x=S0(m);u(e.painted,m,m+1,-2.46,-2.19,0,x+.12),u(e.stucco,m,m+1,-2.65,-2.4,x+.1,x+.42),u(e.foliageCore,m,m+1,-3.8,-2.36+.035*Math.sin(m*2),x+.4,x+1.96+.05*Math.sin(m))}const d=Qe(2269),l=new un(new aa(1,1),e.foliageCore,352),i=new w1;for(let m=0;m<16;m++){const x=-64+m*11+d()*3,S=6+d()*5;u(e.bark,x-.17,x+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const A=k*2.4,[P,y]=j0(x+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));i.position.set(P,S-1.6+d()*3.6,y),i.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),i.rotation.set(.22*d(),A,.33*d()),i.updateMatrix(),l.setMatrixAt(m*22+k,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[m,x]of[[-160,-24],[50,180]])a(e.lawn).quad(r(m,-35,-.12),r(x,-35,-.12),r(x,48,-.12),r(m,48,-.12));for(const[m,x]of[[-70,-2],[51,105]])a(e.lawn).quad(r(m,2),r(x,2),r(x,6.5),r(m,6.5));for(const m of[-69,103])u(e.lawn,m-1,m+1,2,14,0,.78),u(e.foliageCore,m-1,m+1,2,14,.79,2.55);for(let m=2;m<44;m++){const x=S0(m);if(u(e.painted,m,m+1,6.46,6.58,0,x+.1),m>=3&&m<40){const S=k=>S0(k)-.23*qo((35.5-k)/16,0,1);Ht(a(e.lawn),[r(m,6.58,x+.04),r(m+1,6.58,S0(m+1)+.04),r(m+1,9.1,S(m+1)),r(m,9.1,S(m))],0,0)}}for(const[m,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=M0(m,x),k=6.78,A=S0(S);u(e.stucco,S-.14,S+.14,k-.14,k+.14,A-.04,A+.052);const P=(y,E,R,O)=>u(y,S-E,S+E,k-E,k+E,A+R,A+O);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const E of[-.14,.14])u(e.ironBlack,S+y-.013,S+y+.013,k+E-.013,k+E+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const m of[-1,1]){const x=(E,R,O)=>{const[ee,X]=Ct(E,R*m);return[ee,O,X]},S=m<0?-2:2,k=x(2,1.08,.87),A=x(6.4,1.1,.94),P=r(S,6.49,.89),y=r(S,2,.87);if(m>0){const E=x(6.4,2.22,.938);Ht(a(e.lawn),[k,P,E,A],0,0)}else Ht(a(e.lawn),[y,k,A,P],0,0)}const[f,c]=v0,v=a(_n());function h(m,x,S=Mn(m,x)){const[k,A]=i0(m,x);return[k,S,A]}const p=a(e.painted),w=a(Ln()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let m=1;m<g.length;m++){const x=g[m-1],S=g[m],k=ia(x),A=ia(S);if(v.quadUV(h(k,x),h(A,S),h(c,S),h(c,x),[k,x],[A,S],[c,S],[c,x]),S<=3.6){const P=(y,E)=>h(y,E,.88-.001*y);w.quad(P(lo,x),P(lo,S),P(A,S),m===1?P(A,S):P(k,x))}for(const[P,y]of[[k-.1,A-.1],[c,c]]){const E=(R,O)=>h(R,O,.93);p.quad(E(P,x),E(y,S),E(y+.1,S),E(P+.1,x)),p.quad(h(P,x,0),h(y,S,0),E(y,S),E(P,x)),p.quad(E(P+.1,x),E(y+.1,S),h(y+.1,S,0),h(P+.1,x,0)),m===1&&p.quad(h(P,x,0),E(P,x),E(P+.1,x),h(P+.1,x,0)),m===g.length-1&&p.quad(E(y,S),h(y,S,0),h(y+.1,S,0),E(y+.1,S))}}Ht(a(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),Ht(a(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(f-.1,5.3,.83),h(f-.1,3.6,.83)],0,0),a(e.stucco).quad(h(f,5.3),h(f,5.3,0),h(c,5.3,0),h(c,5.3)),w.quad(h(0,3.6,.88),h(0,3.6,0),h(f-.1,3.6,0),h(f-.1,3.6,.88)),w.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[m,x]of s){const S=new Ne(x.build(),m);S.name="D2-"+m.name,S.receiveShadow=!0,S.castShadow=m!==t&&x!==v,o.add(S)}return o}function qi(e,o,t,s){const a=e.outline,r=a.length;function n(m,x){return a.map(([S,k],A)=>{const P=a[(A+r-1)%r],y=a[(A+1)%r],[E,R]=d0(S-m*Math.sign(y[1]-P[1]),k+m*Math.sign(y[0]-P[0]));return[E,x,R]})}const u=e.height,d=e.wall,l=u-.052,i=n(.012,0),f=n(.012,u-.04),c=n(0,u-.04),v=n(0,u),h=n(d,u),p=n(d,l);function w(m,x,S){for(let k=0;k<r;k++){const A=(k+1)%r;m.quad(x[k],S[k],S[A],x[A])}}w(o,i,f),w(t,f,c),w(t,c,v),w(t,v,h),w(o,h,p);function g(m,x,S){const k=x.map(A=>m.vertex(A,[0,S,0],A[0],A[2]));for(const[A,P,y]of pa.triangulateShape(x.map(([E,,R])=>new gt(E,R)),[]))m.tri(k[A],k[S>0?y:P],k[S>0?P:y])}return g(s,p,1),g(o,i,-1),l}function Ri(e,o,t,s){const{width:a,bottom:r,height:n,projection:u,bars:d,mid:l,frame:i}=e;function f(p,w,g,m,x,S,k){const A=(P,y)=>{const[E,R]=$(i,l+P,-y);return[E,k,R]};Ht(p,[A(w,x),A(w,m),A(g,m),A(g,x)],k-S)}const c=a/2,v=u,h=r+n;f(s,-c-.07,c+.07,0,v+.035,r-.055,r),f(o,-c,c,0,.038,r,h);for(const p of[-c,0,c])f(o,p-.025,p+.025,.038,.073,r,h);for(let p=r+.045;p<h-.05;p+=.088)for(const w of[-1,1]){const g=w*c/2;f(o,g-c/2+.028,g+c/2-.028,.038,.06,p,p+.078)}for(let p=0;p<d;p++){const w=-c+p*a/(d-1);f(t,w-.012,w+.012,v-.012,v+.012,r,h)}for(const p of[-1,1]){const w=p*c;f(t,w-.012,w+.012,v/2-.012,v/2+.012,r,h);for(const g of[r+.04,r+.48,h-.1])f(t,w-.016,w+.016,.065,v-.012,g,g+.03)}for(const p of[r+.04,r+.48,h-.1])f(t,-c-.025,c+.025,v+.012,v+.04,p,p+.03)}function Gi(e,o){const t=new Nt;t.name="MP2";const s=new Map;function a(i){return s.has(i)||s.set(i,new Fe),s.get(i)}const r=new Fe,n=a("bark");function u(i,f,c,v,h,p,w){const g=new U(Math.cos(f),0,Math.sin(f)),m=new U(-g.z,0,g.x);r.seed=w;const x=(S,k)=>yt(i.clone().addScaledVector(g,c*S).addScaledVector(m,v*k).add(new U(0,h*S-p*S*S-.26*v*Math.abs(k),0)));for(const S of[-1,1])r.quad(x(0,0),x(.48,0),x(.48,S),x(0,S*.03)),r.quad(x(.48,0),x(1,0),x(1,S*.035),x(.48,S))}for(const i of F1){const f=qi(i,a("stucco"),a("coping"),a("soilMound")),c=i.planting;for(let v=0,h=c.along[0];h<=c.along[1]+1e-6;h+=c.spacing,v++){const p=Qe(C0(i.id+"-"+v)),[w,g]=d0(h,c.across),m=new U(w,f-.009,g);if(c.kind==="mixed"&&v%2)for(let x=0;x<30;x++)u(m,x*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const x=vs(p,o,(k,A,P,y,E)=>rt(n,k,A,P,y,E),u),S=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);x.shrub(m,p()*6.28,c.scale*c.heightScale*(.93+.16*p()),S)}}}for(const i of bn)Ri(i,a("timberDark"),a("ironBlack"),a("terracotta"));const d=Ve({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=a0;function l(i,f,c){const v=new Ne(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,d);for(const[i,f]of s)l(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Ne&&i.geometry.dispose();d.dispose()},t}const os=.026,Un=46,P0=Un*os/2;function Ii(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const a=new fs(t);a.colorSpace=fn;const r=fa(a,new Te(.95,.94,.89),"W1-letters"),n=[],u=[],d=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}s.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[p,w]of[[0,1],[1,1],[0,0],[1,0]])n.push(...yt(ze(l+(.5-p)*.079,.968,2.063+(w-.5)*.167))),u.push((i+p)*116/1536,w);const h=i*4;d.push(h,h+2,h+1,h+2,h+3,h+1),l-=.085,i++}const f=new o0;f.setAttribute("position",new lt(n,3)),f.setAttribute("uv",new lt(u,2)),f.setAttribute("aSeed",new lt(new Array(n.length/3).fill(0),1)),f.setIndex(d),f.computeVertexNormals(),r.side=a0;const c=new Ne(f,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function _i(e,o,t,s){const a=t("ironBlack"),r=t("ironGreen");function n(l,i,f,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const p of[-1,1])for(const w of[-1,1]){const g=ze(l+p*v*.78,i+w*v*.78,f),m=ze(l+p*v,i+w*v,f+c*1.35);rt(a,g,m,.01),rt(a,m,ze(l,i,f+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const h=(p,w,g)=>yt(ze(l+(p===0||p===3?-w:w),i+(p<2?-w:w),f+c*g));for(let p=0;p<4;p++){const w=(p+1)%4;a.quad(h(w,v*1.15,1.36),h(p,v*1.15,1.36),h(p,.018,1.86),h(w,.018,1.86))}rt(a,ze(l,i,f+c*1.72),ze(l,i,f+c*2.07),.035,.012)}function u(l,i,f,c,v){const h=l-f/2,p=l+f/2;o("painted",h-.055,p+.055,i-.19,i+.08,c-.19,c),o("terracotta",h-.05,p+.05,i-.205,i+.12,c,c+.032),o("painted",h-.07,p+.07,i-.18,i+.08,v,v+.085),o("painted",h-.105,p+.105,i-.21,i+.04,v+.085,v+.14);const w=Math.round(f/.109);for(let g=0;g<=w;g++){const m=h+g*f/w;o("ironGreen",m-.009,m+.009,i-.169,i-.15,c+.03,v)}for(const g of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",h-.012,p+.012,i-.178,i-.153,g,g+.021);for(const m of[h,p])o("ironGreen",m-.011,m+.011,i-.16,i+.06,g,g+.021)}}s.forEach(({s:l,face:i,width:f,sill:c,head:v},h)=>{if(h)for(const w of[-1,1]){const g=l+w*f*.25;o("timberBench",g-f*.245,g+f*.245,i+.077,i+.122,c,v);for(const m of[-1,1]){const x=g+m*(f*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,c,v)}for(let m=c+.09;m<v-.05;m+=.055)o("timberDark",g-f*.25+.061,g+f*.25-.061,i+.064,i+.08,m,m+.043)}if(!h){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const g of[-1,1]){const m=l+g*.37;o("timberDark",m-.036,m+.036,i+.035,i+.1,c,v)}for(let g=0;g<48;g++){const m=l-.48+g*.02;o("painted",m,m+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(g%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const g of[-1,1]){const m=l+g*(f/2+.055);o("painted",m-.055,m+.055,i-.047,i+.02,c-.14,v+.043)}const w=[[l-P0,v]];for(let g=0;g<Un;g++){const m=g*os-P0,x=l+((g+1)*os-P0),S=2.59+.122*Math.cos(5.1*m);w.push([l+m,S],[x,S]),o("painted",l+m,x,.804,1.32,S-.006,S+.065),o("coping",l+m,x,.846,.99,S-.043,S-.005)}w.push([l+P0,v]),Ja(t("stucco"),L0,.985,1.26,w);return}o("stucco",l-f/2,l+f/2,i,i+.047,c,c+.49),o("stucco",l-f/2,l+f/2,i,i+.047,v-.23,v),o("terracotta",l-f/2,l+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-f/2-.035,l+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-f/2-.05,l+f/2+.05,i-.175,i-.14,0,.756),u(l,i,f,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),u(l,i,.96,4.18,5.54);const p=l+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),rt(a,ze(p,i,2.56),ze(p,i-.45,2.56),.017);for(let w=0;w<22;w++){const g=m=>ze(p,i-.22+.17*Math.cos(m),2.44+.12*Math.sin(m));rt(a,g(w*.237),g((w+1)*.237),.008)}for(const w of[.093,.303]){const g=m=>ze(p,i-w+.072*Math.cos(m)*(1-m/10),2.485+.067*Math.sin(m)*(1-m/10));for(let m=0;m<20;m++)rt(a,g(.3*m),g(.3*(m+1)),.006)}n(p,i-.44,2.565,.225)}),Ii(e,o);for(const[l,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,f-.032,f,3.52,3.6),o("stucco",l,i,f-.12,1.93,6.23,6.36),o("coping",l,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const h=l+(v+.5)*(i-l)/c;rt(t("roof"),ze(h,f-.2,6.39),ze(h,1.95,6.54),.083,.071,10)}}rt(t("painted"),ze(19.63,1.046,.59),ze(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),rt(r,ze(19.63,1.046,l),ze(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,f=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),rt(r,ze(9.58,-1.88,1.05),ze(9.58,-1.88,3.58),.057,.034,10),rt(r,ze(9.58,-1.88,1.05),ze(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function d(l,i,f,c,v,h){const p=(m,x)=>yt(ze(m,x,eo(m)+h)),w=[p(i,c),p(i,v),p(f,v),p(f,c)];t(l).quad(w[0],w[1],w[2],w[3]);const g=h<=.005?h+.001:h-.0049;for(let m=0;m<4;m++){const x=w[m],S=w[(m+1)%4];t(l).quad([x[0],x[1]-g,x[2]],[S[0],S[1]-g,S[2]],S,x)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,h=i+c/2,p=l-f/2,w=l+f/2;if(d("ironBlack",p,w,v,h,.003),d(l<15?"coping":"ironGreen",p+.012,w-.012,v+.012,h-.012,.005),l>15){for(let g=v+.025;g<h-.018;g+=.016)d("ironBlack",p+.018,w-.018,g,g+.005,.0065);if(l<29)for(let g=p+.025;g<w-.018;g+=.022)d("ironBlack",g,g+.004,v+.018,h-.018,.0075);for(const g of[-.019,.019])d("ironBlack",l-.01,l+.01,i+g-.015,i+g+.015,.009)}else d("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const Os=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Wi(e,o){const t=new Nt;t.name="W1";const s=new Map;function a(h){return s.has(h)||s.set(h,new Fe),s.get(h)}const r=(h,p,w)=>{const[g,m]=h===ma?hs(p):Ct(h,p);return[g,w,m]},n=(h,p,w,g,m,x,S)=>{if(h==="coping"){Ht(a(h),[r(p,g,S),r(p,m,S),r(w,m,S),r(w,g,S)],S-x);return}const[k,A]=Ct((p+w)/2,(g+m)/2);x>0&&a(h).quad(r(p,g,x),r(w,g,x),r(w,m,x),r(p,m,x)),a(h).obox(k,A,L0.ax,L0.az,w-p,m-g,x,S)};function u(h,p,w,g=!0){const m=new Ne(p.build(),w);m.name=h,m.receiveShadow=!0,m.castShadow=g,t.add(m)}const d=new Fe;for(let h=1;h<no.length;h++){const[p,w]=no[h-1],[g,m]=no[h],x=h===4?1.12:1.03;d.quad(r(p,-x,w),r(p,x,w),r(g,x,m),r(g,-x,m));for(const S of[-1,1]){if(S<0&&p===10.1)continue;const k=x*S,A=[r(p,k,0),r(g,k,0),r(g,k,m),r(p,k,w)];S<0&&A.reverse(),a("stucco").quad(A[0],A[1],A[2],A[3])}}const l=a("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(h,p,w,g){l.quad(r(h,p,0),r(h,w,0),r(h,w,g),r(h,p,g))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),u("W1-paving",d,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const p=h<0?-1.08:.99,w=p+.09,g=a("painted"),m=eo(2)+.023,x=eo(6.4)+.023;g.quad(r(2,p,m),r(2,w,m),r(6.4,w,x),r(6.4,p,x));for(const[S,k,A]of[[2,6.4,w],[6.4,2,p]])g.quad(r(S,A,0),r(k,A,0),r(k,A,eo(k)+.023),r(S,A,eo(S)+.023));g.quad(r(2,p,0),r(2,w,0),r(2,w,m),r(2,p,m)),g.quad(r(6.4,w,0),r(6.4,p,0),r(6.4,p,x),r(6.4,w,x))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(h,p,w,g)=>({left:Ct(h,p),right:Ct(h,w),base:0,top:g});Us(a("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),Us(a("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(h,p,w,g){const{s:m,face:x,width:S,sill:k,head:A}=Os[h],P=m-S/2,y=m+S/2,E=h===0?1.26:1.91;h===0?Ja(a("stucco"),L0,x,E,[[p,0],[w,0],[w,g],[m+P0,g],[m+P0,A],[y,A],[y,k],[P,k],[P,A],[m-P0,A],[m-P0,g],[p,g]]):Ja(a("stucco"),L0,x,E,[[p,0],[w,0],[w,g],[p,g]],[[[P,k],[y,k],[y,A],[P,A]]]),n("timberDark",P,y,x+.12,x+.18,k,A),h&&n("painted",p,w,x-.05,x,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ne(new Lt(.48,1.05,k0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(k0.x,k0.soil/2,k0.z),v.receiveShadow=!0,t.add(v),_i(t,n,a,Os),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(h=>{var p;h instanceof Ne&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((p=h.material.map)==null||p.dispose(),h.material.dispose()))})};for(const[h,p]of s)u("W1-"+h,p,e[h]);return t}const R0=.051;function Li(e){const o=new Nt;o.name="Eva-steps",o.position.set(jt.ox,0,jt.oz),o.rotation.y=Math.atan2(-jt.az,jt.ax);const t=new Fe,s=new Fe,[a,r]=Be.across;Be.risers.forEach((d,l)=>{const i=Be.risers[l+1]??Be.end,f=.5*(l+1)/Be.risers.length,c=f-R0;t.box(d,0,a,i,c,r),s.box(d,c,a,d+R0,f,r),s.quad([d+R0,c,a],[d+R0,f,a],[i,f,a],[i,c,a]),s.quad([i,c,r],[i,f,r],[d+R0,f,r],[d+R0,c,r]),s.quad([i,c,a],[i,f,a],[i,f,r],[i,c,r])});function n(d,l,i){const f=(p,w)=>t.vertex([p,w,d],[0,0,i],p,w),c=f(0,0),v=f(l,0),h=f(l,.5*l/Be.end);t.tri(c,i>0?v:h,i>0?h:v)}n(-.64,Be.end,-1),n(a,Be.risers[0],1);for(const[d,l]of[[-1.05,-.64],[r,1.05]])t.quad([Be.end,0,d],[Be.end,0,l],[Be.end,.5,l],[Be.end,.5,d]);const u=Ve({key:"eva-stone",surface:`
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
}`});for(const d of[new Ne(t.build(),e.painted),new Ne(s.build(),u)])d.name=d.material===u?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const ha=Na.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Fi="elena-south-lawn-west-wall",G0=(e,o)=>dt(e,[o[0]-e[0],o[1]-e[1]]),ta=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function b0(e){return(o,t,s,a,r,n,u)=>{const[d,l]=$(e,(t+s)/2,(a+r)/2);o.obox(d,l,e.ax,e.az,Math.abs(s-t),Math.abs(r-a),n,u)}}function _a(e,o,t,s){for(let a=1;a<o.length;a++){const r=o[a-1],n=o[a];b0(G0(r,n))(e,-.012,ta(r,n)+.012,-t/2,t/2,0,s)}}function Wa(e,o,t,s,a=!1,r=!1){const n=t/2,u=Math.min(.02,n*.68),d=o.map(([c,v])=>new gt(c,v)),l=[],i=(c,v,h=0)=>{const p=[],w=(g,m,x,S)=>p.push(e.vertex([c.x-v.y*g,m>0?m+h:0,c.y+v.x*g],[-v.y*x,S,v.x*x],g,m));w(-n,0,-1,0);for(const g of[-1,1])for(let m=0;m<=5;m++){const x=(g<0?m:5-m)*Math.PI/10;w(g*(n-u+u*Math.cos(x)),s-u+u*Math.sin(x),g*Math.cos(x),Math.sin(x))}w(n,0,1,0),l.push(p)},f=d.length;d.forEach((c,v)=>{const h=c.clone().sub(d[(v+f-1)%f]).normalize(),p=d[(v+1)%f].clone().sub(c).normalize();if(!a&&(v===0||v===f-1)){if(i(c,v===0?p:h,r&&v===0?je:0),r&&v===0){const S=Ze(mt,c.x,c.y)[0],k=p.x*mt.ax+p.y*mt.az;i(c.clone().addScaledVector(p,(Et-S)/k),p,je)}return}const w=Math.atan2(h.cross(p),h.dot(p));if(Math.abs(w)<.001){i(c,p);return}const g=n+.006,m=c.clone().addScaledVector(h,-g*Math.tan(Math.abs(w)/2)),x=m.clone().addScaledVector(new gt(-h.y,h.x),Math.sign(w)*g);for(let S=0;S<=10;S++){const k=w*S/10,A=m.clone().rotateAround(x,k),P=r&&v===1?je*Ze(mt,A.x,A.y)[0]/Et:0;i(A,new gt(Math.cos(h.angle()+k),Math.sin(h.angle()+k)),P)}}),a&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],h=l[c];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],h[p]),e.tri(v[p-1],h[p],h[p-1])}if(!a)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(w=>e.pos.slice(w*3,w*3+3)),h=new U().subVectors(new U(...v[1]),new U(...v[0])).cross(new U().subVectors(new U(...v[v.length-1]),new U(...v[0]))).normalize(),p=v.map(w=>e.vertex(w,[h.x,h.y,h.z],0,w[1]));for(let w=2;w<p.length;w++)e.tri(p[0],p[w-1],p[w])}}function ji(e,o,t,s,a){const r=new Fe;for(const te of ha)r.horizontal(te,.098);const n=new Ne(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const u=new Fe;for(const te of Na.borders){const be=te.id==="cervantes-elena-lawn-1-curb",De=be?[ha[0][3],...te.points]:te.points;Wa(u,De,.106,.145,!1,be)}const d=Na.regions.find(te=>te.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const te of Eo.planters)Wa(u,te.ring,te.wall,te.height,!0);Wa(u,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([te,be])=>$(mt,te,be)),.14,.235,!1,!0);const i=new Ne(u.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(te,be,De,at,_e)=>{const pt=b0(te),We=be-De/2,q=be+De/2,N=Math.sign(_e);for(let H=0;H<10;H++){const re=We+De*H/10;pt(e.timberDark,re,re+De/10-.004,_e,_e+N*.033,.07,at)}for(const H of[We-.09,q])pt(e.painted,H,H+.09,_e,_e+N*.085,0,at+.12);pt(e.painted,We-.1,q+.1,_e,_e+N*.12,at,at+.12),pt(e.terra,We-.04,q+.04,_e,_e+N*.2,0,.1),pt(e.ironB,q-.17,q-.08,_e+N*.03,_e+N*.094,1,1.046)};for(const te of Ua.walls.filter(be=>be.id.startsWith("elena-south-")))for(let be=1;be<te.points.length;be++){const De=te.points[be-1],at=te.points[be],_e=G0(De,at),pt=ta(De,at),We=te.thickness/2,q=b0(_e);q(e.painted,0,pt,-We,We,0,te.height),q(e.painted,-.025,pt+.025,-We-.03,We+.03,te.height,te.height+.065);for(const N of te.doors){const[H]=Ze(_e,N.at[0],N.at[1]);H>0&&H<pt&&f(_e,H,N.width,N.height,-We)}for(const N of w0.climbers.filter(H=>H.wall===te.id&&H.segment===be-1)){const H=N.side==="west"?1:-1;a.push({p:$(_e,N.from,H*We),q:$(_e,N.to,H*We),n:[H*_e.cx,H*_e.cz],top:N.height+.24,base:N.height*.46})}if(te.id===Fi&&be===1){const N=w0.sign;N.plaques.forEach((H,re)=>{const[we,fe]=$(_e,N.from+N.plaqueWidth/2+re*(N.plaqueWidth+N.gap),-We);s.push({x:we,z:fe,y:N.y,nx:-_e.cx,nz:-_e.cz,text:H,w:N.plaqueWidth})})}}for(const te of w0.facade){const be=b0(G0(te.face[0],te.face[1]));for(const De of te.boxes)be(e.painted,De.along[0],De.along[1],-De.out[1],-De.out[0],De.y[0],De.y[1])}const[c,v]=$(Bt,w0.lamp.s,w0.lamp.o);for(const[te,be,De]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,Bt.ax,Bt.az,te,te,be,De);e.lantern.obox(c,v,Bt.ax,Bt.az,.17,.17,2.16,2.45);for(const te of[-.09,.09])for(const be of[-.09,.09]){const[De,at]=$(Bt,w0.lamp.s+te,w0.lamp.o+be);e.ironB.obox(De,at,Bt.ax,Bt.az,.015,.015,2.16,2.46)}const{wall:h,pergola:p,steps:w}=Jt,[g,m]=h.points,x=G0(g,m);_a(e.painted,h.points,h.thickness,h.height),_a(e.painted,h.points,h.thickness+.05,.14),f(x,h.door.along,h.door.width,h.door.height,h.thickness/2);const[S,k]=p.points,A=G0(S,k),P=ta(S,k),y=b0(A),E=p.depth/2,R=p.width/2;for(const te of[0,P])y(e.ironG,te-R/2,te+R/2,-.05,.05,0,p.height),y(e.ironG,te-R,te+R,-.08,.08,0,.18),y(e.painted,te-R,te+R,-E,E,p.height-.1,p.height+.04);const O=new W0;O.moveTo(-.1,0),O.quadraticCurveTo(P/2,.36,P+.1,0),O.lineTo(P+.1,.13),O.quadraticCurveTo(P/2,.49,-.1,.13),O.closePath();const ee=new J0(O,{depth:.094,bevelEnabled:!1,curveSegments:24});ee.rotateY(-Math.atan2(A.az,A.ax));for(const te of[-E,0,E-.094]){const be=new Ne(ee,o.painted),[De,at]=$(A,0,te);be.position.set(De,p.height,at),be.castShadow=be.receiveShadow=!0,t.add(be)}for(let te=0;te<=12;te++){const be=te/12,De=p.height+.105+.18*(1-(2*be-1)**2);y(e.timberDark,be*P-.022,be*P+.022,-E-.06,E+.06,De,De+.05)}const X=Q0.planter,V=as;_a(e.painted,[...V,V[0]],X.wall,X.height),e.coir.horizontal(V,X.height-.025);const Z=b0(Go);Z(e.painted,0,w.risers[0],-.41,.41,-.04,.005),w.risers.forEach((te,be)=>{const De=w.risers[be+1]??w.end,at=u0*(be+1)/w.count;Z(e.painted,te,De,-.41,.41,0,at),Z(e.terra,te+.065,De,-.39,.39,at,at+.004)});const J=b0(jt),ne=l0.gatewayAlong,G=l0.opening/2,L=.51+l0.height;for(const te of[-1,1]){J(e.painted,ne-.15,ne+.15,te*G,te*(G+l0.pierWidth),0,L);for(let be=0;be<=9;be++){const De=ne-.95+be*.09;J(e.ironG,De-.01,De+.01,te*.816,te*.842,.54,L-.08)}for(const be of[.54,.73,1.52,L-.3,L-.1])J(e.ironG,ne-.97,ne-.12,te*.807,te*.85,be,be+.03)}J(e.painted,ne-.15,ne+.15,-G-l0.pierWidth,G+l0.pierWidth,L,L+l0.headHeight),J(e.painted,ne-.2,ne+.2,-G-.33,G+.33,L+l0.headHeight,L+l0.headHeight+.07);const Y=Q0.gateway,[ue,Se]=Y.points,ye=G0(ue,Se),Ge=b0(ye),$e=G0(Q0.lane.from,Q0.lane.to),Ye=-Ze($e,...ue)[1]/(ye.ax*$e.cx+ye.az*$e.cz),[it,Xe]=Y.opening.map(te=>Ye+te),Ke=Y.pier;Ge(e.painted,0,it,-.125,.125,0,Y.height),Ge(e.painted,Xe,ta(ue,Se),-.125,.125,0,Y.height);for(const te of[it-Ke.width,Xe])Ge(e.painted,te,te+Ke.width,-.37/2,Ke.depth/2,0,Ke.height);Ge(e.painted,it,Xe,-.125,.125,Y.height,Ke.height),Ge(e.painted,it-.46,Xe+.46,-.23,.23,Ke.height,Ke.height+.1);for(let te=0;te<14;te++)Ge(e.ironB,Xe-.042,Xe,.11+te*.106,.126+te*.106,.05,1.95);for(const te of[.05,.88,1.92])Ge(e.ironB,Xe-.046,Xe,.11,1.51,te,te+.04)}const as=[...Q0.planter.ring,...Jt.cap.ring.slice(1,-1).reverse()];class Ut{constructor(o,t,s=!0){Q(this,"mats",[]);Q(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new un(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Oo(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],a=[];for(const[u,d]of o)t.push(u,d,-Math.abs(u)*.35),s.push(u/e+.5,d),a.push(0,0,1);const r=[];for(let u=1;u<o.length-1;u++)r.push(0,u,u+1);const n=new o0;return n.setAttribute("position",new lt(t,3)),n.setAttribute("normal",new lt(a,3)),n.setAttribute("uv",new lt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function La(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],a=[];for(const[u,d]of t)s.push(u,d,-Math.abs(u)*o-d*d*.12),a.push(u/e+.5,d);const r=[];for(let u=1;u<t.length-1;u++)r.push(0,u,u+1);const n=new o0;return n.setAttribute("position",new lt(s,3)),n.setAttribute("uv",new lt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Fa(e=3){const o=[],t=[],s=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,u=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,f=1-Math.abs(i)*.3,c=n+i*.55;d.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)s.push(u,u+l,u+l+1)}const a=new o0;return a.setAttribute("position",new lt(o,3)),a.setAttribute("uv",new lt(t,2)),a.setIndex(s),a.computeVertexNormals(),a}function Ni(e=22,o=.75){const t=[],s=[],a=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),a.push(n,n+1,n+2,n,n+2,n+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),f=Math.cos(l),c=.028,v=t.length/3,h=w=>-w*w*.18*(.6+Math.abs(l)),p=4;for(let w=0;w<=p;w++){const g=w/p,m=g*o,x=c*(1-g*.6),S=i*m,k=.55+f*m,A=h(g)+Math.abs(i)*.05*g;t.push(S-f*x,k+i*x,A,S+f*x,k-i*x,A-.01),s.push(0,g,1,g)}for(let w=0;w<p;w++){const g=v+w*2;a.push(g,g+1,g+3,g,g+3,g+2)}}const u=new o0;return u.setAttribute("position",new lt(t,3)),u.setAttribute("uv",new lt(s,2)),u.setIndex(a),u.computeVertexNormals(),u}function Ui(e=2.6,o=34){const t=[],s=[],a=[],r=l=>new U(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=r(c),h=.035*(1-c*.8);t.push(v.x-h,v.y+.01,v.z,v.x+h,v.y+.01,v.z),s.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;a.push(c,c+1,c+3,c,c+3,c+2)}}const u=new U(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,f=r(i),c=n(i);for(const v of[-1,1]){const h=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),p=new U(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),w=t.length/3,g=3;for(let m=0;m<=g;m++){const x=m/g,S=f.clone().addScaledVector(p,h*x).addScaledVector(u,-.22*h*x*x),k=.042*(1-x*.75);t.push(S.x-c.x*k,S.y-c.y*k,S.z-c.z*k,S.x+c.x*k,S.y+c.y*k+.004,S.z+c.z*k),s.push(0,x,1,x)}for(let m=0;m<g;m++){const x=w+m*2;a.push(x,x+1,x+3,x,x+3,x+2)}}}const d=new o0;return d.setAttribute("position",new lt(t,3)),d.setAttribute("uv",new lt(s,2)),d.setIndex(a),d.computeVertexNormals(),d}const Ys=new Kt,Xs=new sa,Ks=new x1,Zs=new U,Qs=new U;function tt(e,o,t,s,a,r,n,u,d){Ks.set(a,r,n,"YXZ"),Xs.setFromEuler(Ks),Zs.set(o,t,s),Qs.set(u,u,u),Ys.compose(Zs,Xs,Qs),e.add(Ys,d)}function St(e,o=0){return o===1?new Te(D(e,.04,.075),D(e,.12,.2),D(e,.03,.055)):o===2?new Te(D(e,.09,.15),D(e,.18,.27),D(e,.045,.08)):new Te(D(e,.05,.11),D(e,.15,.27),D(e,.03,.065))}function O0(e){return new Te(D(e,.55,.78),D(e,.015,.05),D(e,.2,.36))}function Vi(e,o,t,s,a=[]){const r=new Nt;r.name="foliage";const n=Qe(20261212),u=new Ut(Oo(),e.leaves),d=new Ut(Oo(.55),e.leaves),l=new Ut(Oo(.7),e.leaves),i=new Ut(Fa(3),e.bracts),f=new Ut(Fa(5),e.bracts,!1),c=new Ut(Ni(),e.fronds),v=new Ut(Ui(),e.fronds),h=new Ut(La(.16),e.fronds),p=new Ut(La(.05,.2),e.leaves,!1),w=[],g=[],m=new Ut(Fa(3),e.bracts,!1),x=new Ut(Oo(.5),e.bark,!1),S=new Ut(La(.035,.15),e.leaves,!0),k=Qe(4242),A=new Fe,P=[],y=[],E=[],R=[],O=[],ee=[],X=Math.max(.3,t),V=(M,z,C,I,F,j,b,T,_=P)=>{const W=Math.hypot(I-M,F-z,j-C),B=new Lt(T,b,W,7,1,!0);B.translate(0,W/2,0);const ie=new U(I-M,F-z,j-C).normalize();B.applyQuaternion(new sa().setFromUnitVectors(new U(0,1,0),ie)),B.translate(M,z,C),_.push(B)},Z=(M,z,C,I,F)=>{const j=new aa(I,I>.3?2:1),b=j.getAttribute("position");for(let T=0;T<b.count;T++){const _=new U().fromBufferAttribute(b,T),W=1+.055*Math.sin(18*_.x+13*_.y+22*_.z+M);b.setXYZ(T,_.x*W,_.y*W*F,_.z*W)}j.translate(M,z,C),w.push(j)},J=(M,z,C,I,F,j,b=u,T=.09,_,W=n)=>{Z(M,z,C,I*.94,.85);const B=Math.round(F*X);for(let ie=0;ie<B;ie++){const K=W()*2-1,ae=W()*Math.PI*2,oe=I*(.79+.14*Math.cbrt(W())),ce=Math.sqrt(1-K*K)*Math.cos(ae),ve=Math.sqrt(1-K*K)*Math.sin(ae),se=M+ce*oe,xe=z+K*oe*.85,Le=C+ve*oe;if(!(xe<.02))if(_&&W()<_.frac)tt(_.sc,se,xe,Le,W()*6,W()*6,W()*6,_.size*D(W,.7,1.3),_.col());else{const Re=Math.atan2(ce,ve);tt(b,se,xe,Le,Math.acos(Math.max(-1,Math.min(1,K)))+D(W,-.5,.5),Re+D(W,-.6,.6),D(W,-.6,.6),T*D(W,.75,1.25),St(W,j))}}};for(const M of a){const z=M.hall?na([u.mats,u.cols,w]):void 0;J(M.x,M.y,M.z,M.r,Math.round(M.n*1.6),1,u,.092,M.flower==="red"?{col:()=>new Te(.72,D(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),z==null||z()}const ne=Qe(2520),G=(M,z,C,I,F,j,b,T)=>{const _=de+(I+C)/2,[W,B]=$(ke,M,z),ie=de+C+.04;V(W,de+(M===8.25?.43:.28),B,W,ie,B,.029,.019);for(const se of[-1,1]){const[xe,Le]=$(ke,M+F*se*.45,z+j*se*.4);V(W,ie,B,xe,_,Le,.017,.007)}const K=new aa(1,4),ae=K.getAttribute("position"),oe=se=>Math.sign(se)*Math.pow(Math.abs(se),M===8.25?.72:.51);for(let se=0;se<ae.count;se++){const xe=ae.getX(se),Le=ae.getY(se),Re=ae.getZ(se),st=1+.068*Math.sin(xe*7+Le*6+Re*5+M*z),[He,nt]=$(ke,M+oe(xe)*F*st,z+b*Le+oe(Re)*j*st*(.94+.1*Le));ae.setXYZ(se,He,_+(oe(Le)*st+b*Re*2)*(I-C)/2,nt)}K.computeVertexNormals(),w.push(K);const ce=new U,ve=new U;for(let se=0;se<T*X;se++){const xe=Math.floor(ne()*ae.count/3)*3;ce.fromBufferAttribute(ae,xe).lerp(ve.fromBufferAttribute(ae,xe+1),ne()),ce.lerp(ve.fromBufferAttribute(ae,xe+2),ne()**2);const Le=Math.atan2(ce.x-W,ce.z-B)+D(ne,-.85,.85),Re=Math.PI/2-(ce.y-_)*1.8+D(ne,-.7,.7),st=Ba.smoothstep((ce.y-_)/(I-C),.11,.46),He=St(ne,1).multiplyScalar(D(ne,.55,1.22)+(ce.y-_)*.45);He.multiply(new Te(.71+1.85*st,.77+1.21*st,.78+.24*st)),tt(u,ce.x,ce.y,ce.z,Re,Le,ne()*6.28,D(ne,.06,.13),He)}};G(8.25,-1,.49,1.41,.38,.39,-.035,1300),G(8.25,1,.47,1.22,.39,.44,.049,1300),G(9.55,-.91,.34,.94,.39,.28,-.02,800),G(10.08,.92,.35,1.39,.53,.34,.02,1250),G(11.15,-.93,.35,.88,.42,.26,.015,750),G(11.55,.94,.35,1.46,.54,.32,-.03,1250);const L=Qe(2202),[Y,ue]=$(ke,9.66,-.94),Se=de+1.99,[ye,Ge]=$(ke,9.636,-.93);V(ye,de+.28,Ge,Y,Se,ue,.055,.034);const $e=new hn(1,1,1,9),Ye=$e.getAttribute("position");for(let M=0;M<Ye.count;M++){const z=Math.floor(M/2)/9;Ye.setXYZ(M,Ye.getX(M)*.03*(1-z**2),.31*z-1.26*z*z,.43*(1-(1-z)**3))}$e.computeVertexNormals();const it=new Ut($e,e.fronds),Xe=Qe(2519);for(let M=0;M<86;M++)tt(it,Y,Se,ue,D(Xe,-.09,.14),M*2.4,D(Xe,-.08,.08),D(Xe,.55,1.06),St(Xe,2).multiplyScalar(D(Xe,.72,1.85)));for(let M=0;M<290;M++)L();for(const M of[-1,1]){const[z,C]=$(ke,M<0?11.15:11.55,M*.94),I=de+2.44;V(z,de+.25,C,z,I,C,.046,.025);for(let F=0;F<8;F++){const[j,b]=$(ke,D(L,10,12.8),M*D(L,.23,1)),T=D(L,3.24,3.61);V(z,I,C,j,T,b,.021,.006),J(j,T,b,D(L,.24,.43),240,2,u,.12,{col:()=>O0(L),frac:.027,sc:i,size:.054},L)}}const Ke=Qe(2521);for(const M of[-1,1]){const[z,C]=$(ke,M<0?11.15:11.55,M*.94),[I,F]=$(ke,10.28,M*.51),j=de+2.75;V(z,de+2.44,C,I,j,F,.018,.009);for(let b=0;b<7;b++){const T=.22+.13*b,_=[z+(I-z)*T,j-.31*(1-T),C+(F-C)*T],[W,B]=$(ke,D(Ke,9.66,10.6),M*D(Ke,.12,.74)),ie=D(Ke,2.77,3.17);V(..._,W,ie,B,.008,.002);for(let K=0;K<56*X;K++){const ae=D(Ke,.18,1);tt(u,_[0]+ae*(W-_[0]),_[1]+ae*(ie-_[1]),_[2]+ae*(B-_[2]),D(Ke,.3,2.95),K*2.4,Ke()*6.28,D(Ke,.068,.145),St(Ke,2).multiplyScalar(D(Ke,.7,1.65)))}}}for(const M of[-1,1]){const z=bt.a0+(M<0?1.7:1.1),[C,I]=$(ke,z,M*(bt.path+.14)),F=de+.49;V(C,de,I,C,F,I,.032,.019);for(let j=0;j<5;j++){const[b,T]=$(ke,z+D(L,-.35,.35),M*D(L,.5,1.02)),_=F+D(L,.08,M<0?.86:.49);V(C,F,I,b,_,T,.014,.005),J(b,_,T,D(L,.18,.32),118,2,u,.115,void 0,L)}}const te=Qe(3164);for(let M=0;M<7;M++){const z=1.45+M*.64,C=-145.1-.5036*z-1.32,I=52.7-.864*z+.77,F=D(te,.39,.7);V(C,0,I,C,F,I,.095,.073);for(let j=0;j<19;j++)tt(c,C,F,I,-D(te,.2,1.32),2.4*j+M,0,D(te,.51,.86),St(te,2))}for(const M of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[C,I]=$(wt,z,M*.97);for(const F of[-.23,0,.23])for(let j=0;j<32;j++)tt(h,C+F*wt.ax,.313,I+F*wt.az,-D(te,.18,1.35),2.4*j,0,D(te,.25,.49),St(te,2).multiplyScalar(j%4?1:2.4))}const be=zs.trees[0],[De,at]=be.point;V(De,0,at,De,1.55,at,.068,.044),J(De,1.65,at,.65,820,1,u,.08),O.push({x:De,z:at,r:.14});const _e=(M=!1)=>na([...[u,d,l,i,f,c,v,h,p,m,x,S].flatMap(z=>[z.mats,z.cols]),...M?[]:[O,ee],w,g,P,E,R,A.idx]),pt=o.beds;for(let M=0;M<pt.length;M++){const z=pt[M];if(z.width<.3)continue;const[C,I]=Ze(Bt,z.x,z.z),F=C>.7&&C<2.2&&I<0&&I>-1.55,[j,b]=Ze(ke,z.x,z.z),_=z.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(b)<2.42?_e(!0):z.lane==="cervantes"&&(F||$a(z.x,z.z))?_e():void 0,W=pt[M-1];W&&W.lane===z.lane&&Math.hypot(W.x-z.x,W.z-z.z)<.9;const B=Math.floor(z.s/6.5)+(z.nx>0?100:0),ie=Qe(B*7919+z.lane.length*31)(),K=z.width;{const ae=Math.min(.42,K*.55),oe=[new Te(.85,.8,.72),new Te(.75,.22,.42),new Te(.45,.3,.75),new Te(.9,.55,.08)][Math.floor(Qe(B*31+7)()*4)];K>.8&&M%3===1&&J(z.x,.45,z.z,Math.min(.5,K*.4),180,0,u,.08),J(z.x,.18,z.z,ae,150,0,u,.07,{col:()=>oe.clone().multiplyScalar(D(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const ae=z.lane==="garden"?de:0,oe=-z.nz,ce=z.nx;if(M%2===0&&K>.35){const se=new Jo(1,12,6,0,Math.PI*2,0,Math.PI/2);se.scale(Math.min(.6,K*.6),.2+.06*k(),.45),se.rotateY(Math.atan2(z.nx,z.nz)),se.translate(z.x,ae+.08,z.z),g.push(se);const xe=Qe(M*977+B)();if(xe<.5){const Le=Math.min(.62,K*.5)*D(k,.85,1.15);J(z.x,ae+.14+Le*.75,z.z,Le,560,0,u,.095,k()<.35?{col:()=>new Te(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,k)}else if(xe<.72){const Le=xe>.56,Re=Math.round(120*X);for(let st=0;st<Re;st++){const He=k()*Math.PI*2,nt=Math.sqrt(k())*Math.min(.32,K*.4),Mt=z.x+Math.cos(He)*nt,zt=z.z+Math.sin(He)*nt,Zt=D(k,.5,.9)*(1-nt*.8),m0=new Te(D(k,.12,.2),D(k,.2,.28),D(k,.12,.18));tt(S,Mt,ae+.1,zt,D(k,-.35,.35)+(nt>.2?.2:0),k()*6.3,D(k,-.3,.3),Zt,m0),Le&&k()<.45&&tt(f,Mt+D(k,-.03,.03),ae+.1+Zt*.95,zt+D(k,-.03,.03),k()*6,k()*6,k()*6,.022,new Te(D(k,.32,.42),D(k,.2,.26),D(k,.62,.78)))}}else{for(let Re=0;Re<16;Re++){const st=Re/16*Math.PI*2+k()*.3,He=Re<5?D(k,.15,.4):D(k,.6,1.15),nt=new Te(D(k,.17,.22),D(k,.26,.32),D(k,.22,.27));tt(h,z.x,ae+.16,z.z,-He,st,0,D(k,.75,1),nt)}O.push({x:z.x,z:z.z,r:.3})}}const ve=Math.round(D(k,2,6)*X);for(let se=0;se<ve;se++){const xe=K/2+.16+Math.pow(k(),2)*.4,Le=D(k,-.35,.35),Re=z.x-z.nx*xe+oe*Le,st=z.z-z.nz*xe+ce*Le;k()<.7?tt(m,Re,ae+.004,st,-Math.PI/2+D(k,-.2,.2),k()*6.3,0,D(k,.025,.04),O0(k)):tt(x,Re,ae+.006,st,-Math.PI/2+D(k,-.25,.25),k()*6.3,0,D(k,.05,.08),new Te(D(k,.45,.6),D(k,.3,.4),D(k,.12,.18)))}}if(ie<.2){const ae=.75+.35*Qe(B*13)(),oe=new Po(.62,ae,Math.min(K,.95)*.9);oe.lookAt(new U(z.nx,0,z.nz)),oe.translate(z.x,ae/2,z.z),w.push(oe);const ce=340;for(let ve=0;ve<ce*X;ve++){const se=n(),xe=D(n,-.3,.3),Le=Math.min(K,.95)*.45,Re=se<.35?D(n,-Le,Le):(se<.7?-1:1)*(Le-.002),st=z.x-z.nz*xe+z.nx*Re,He=z.z+z.nx*xe+z.nz*Re,nt=se<.35?ae-.002:D(n,.05,ae);tt(d,st,nt,He,D(n,-1.5,1.5),n()*6.3,D(n,-1,1),.065*D(n,.8,1.2),St(n,1))}}else if(ie<.62){if(M%2===0){const ae=Math.min(.55,K*.55),oe=ie<.52;J(z.x,ae*.95,z.z,ae,160,0,u,.07,oe?{col:()=>new Te(D(n,.3,.4),D(n,.45,.55),D(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Te(.75,D(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(ie<.8){if(M%2===0){const ae=Math.round(16*X);for(let oe=0;oe<ae;oe++){const ce=n()*Math.PI*2,ve=D(n,.3,1.1);tt(l,z.x+D(n,-.2,.2),D(n,.05,.3),z.z+D(n,-.2,.2),-ve,ce,0,D(n,.22,.38),St(n,0))}}}else if(ie<.88&&M%6===0&&K>.6){for(let ae=0;ae<3;ae++){const oe=ae/3*Math.PI*2+n(),ce=D(n,.38,.5);J(z.x+Math.cos(oe)*.22,ce*.95+D(n,0,.25),z.z+Math.sin(oe)*.22,ce,200,0,u,.075,{col:()=>new Te(.9,.86,.78),frac:.05,sc:f,size:.02})}O.push({x:z.x,z:z.z,r:.35})}else J(z.x,.18,z.z,.3,90,0,u,.07);_==null||_()}const We=Qe(2538);for(let M=0;M<22;M++){const z=2.45-M*.228,[C,I]=$(ke,-2.49+.01*z,z),F=D(We,.275,.33);V(C,0,I,C,F,I,.022,.012,y),J(C,F,I,.166,91,1,d,.061,void 0,We);const[j,b]=$(ke,-3.18+.01*z,z);V(j,0,b,j,.145,b,.014,.007,y),J(j,D(We,.135,.235),b,.17,48,1,u,.081,void 0,We)}const[q,N]=$(ke,-2.96,.36);for(let M=0;M<5;M++){const[z,C]=$(ke,D(We,-3.09,-2.82),.12+M*.114),I=D(We,.62,.87);V(q,0,N,z,I,C,.017,.006,y),J(z,I,C,D(We,.139,.21),91,2,u,.079,void 0,We)}{((I,F,j,b,T)=>{for(let _=0;_<T*X;_++){const W=k()*F,ie=(k()<.5?-1:1)*(j-.03-Math.pow(k(),3)*.4),K=I.ox+I.ax*W+I.cx*ie,ae=I.oz+I.az*W+I.cz*ie;k()<.62?tt(m,K,b+.006,ae,-Math.PI/2+D(k,-.45,.45),k()*6.3,D(k,-.3,.3),D(k,.04,.065),O0(k).multiplyScalar(D(k,.85,1.25))):tt(x,K,b+.012,ae,-Math.PI/2+D(k,-.6,.6),k()*6.3,D(k,-.6,.6),D(k,.07,.11),new Te(D(k,.42,.58),D(k,.28,.38),D(k,.1,.16)))}})(ht,Tt,et,je,64);const z=Qe(60613);((I,F,j,b,T,_)=>{for(let W=0;W<_;W++){const B=D(z,F,j),K=(W%2===0?-1:1)*(b-D(z,.28,.8)),ae=Math.round(D(z,7,15));for(let oe=0;oe<ae;oe++){const ce=Math.pow(z(),.7)*D(z,.16,.32),ve=z()*Math.PI*2,se=B+Math.cos(ve)*ce*1.6,xe=Math.max(-b+.22,Math.min(b-.22,K+Math.sin(ve)*ce)),Le=I.ox+I.ax*se+I.cx*xe,Re=I.oz+I.az*se+I.cz*xe;if(z()<.72)tt(m,Le,T+.006+oe*4e-4,Re,-Math.PI/2+D(z,-.3,.3),z()*6.3,D(z,-.25,.25),D(z,.075,.11),O0(z).multiplyScalar(D(z,1,1.3)));else{const He=z()<.5?new Te(D(z,.5,.62),D(z,.33,.42),D(z,.1,.15)):new Te(D(z,.32,.42),D(z,.2,.26),D(z,.08,.12));tt(x,Le,T+.02,Re,-Math.PI/2+D(z,-.7,.7),z()*6.3,D(z,-.9,.9),D(z,.11,.16),He)}}}})(ht,1,Tt-.3,et,je,3)}for(const M of o.climbers){const z=M.q[0]-M.p[0],C=M.q[1]-M.p[1],I=Math.hypot(z,C);if(I<1)continue;const F=z/I,j=C/I,[b,T]=s0(...M.p),_=b>29&&b<29.6&&T<-1.7&&T>-2.1,W=b>8&&b<26.1&&Math.abs(T)<2.3||_?_e():void 0,[B,ie]=Ze(ke,...M.p),K=Math.hypot(B+3.384,ie-2.459)<.05&&Math.abs(I-17.1)<.05&&Math.abs(M.top-1.95)<.01,ae=Math.max(1,Math.floor(I/3.2));for(let oe=0;oe<ae;oe++){if(n()>.8&&M.base===void 0)continue;const ce=(oe+.5)*(I/ae)+(M.base===void 0?D(n,-.6,.6):0),ve=M.base===void 0?D(n,1.4,2.6):I,se=M.p[0]+F*(M.stemAt??ce)+M.n[0]*.12,xe=M.p[1]+j*(M.stemAt??ce)+M.n[1]*.12;if(s(se,xe,.05))continue;const Le=K&&oe===0?_e():void 0,Re=0;V(se-M.n[0]*.06,Re,xe-M.n[1]*.06,se-M.n[0]*.04,M.top*.7,xe-M.n[1]*.04,.045,.028);for(let He=0;He<2;He++){const nt=D(n,-.5,.5);n(),V(se-M.n[0]*.04,M.top*.45,xe-M.n[1]*.04,se+F*nt-M.n[0]*.03,M.top-D(n,.3,.6),xe+j*nt-M.n[1]*.03,.018,.01)}const st=Math.round(ve*62*X);for(let He=0;He<st;He++){const nt=D(n,-.5,.5)*ve,Mt=Math.pow(n(),.7),zt=M.top+.2-Mt*(M.base===void 0?Math.min(2.4,M.top*.85):M.top-M.base)*(.55+.45*Math.cos(nt*1.4));if(zt<.25)continue;const Zt=.08+D(n,0,.3)*(1-Mt*.6)+(zt>M.top-.25?D(n,-.35,.05):0),m0=D(n,.14,.26),Io=n(),fo=Math.round(D(n,14,26)),ho=O0(n);Io<.25&&ho.setRGB(D(n,.42,.55),D(n,.01,.03),D(n,.08,.14));for(let po=0;po<fo+14;po++){const ws=D(n,-1,1)*m0,On=D(n,-1,.6)*m0,xs=D(n,-.4,1)*m0,ya=M.p[0]+F*(ce+nt+ws)+M.n[0]*(Zt+xs),_o=zt+On,Ma=M.p[1]+j*(ce+nt+ws)+M.n[1]*(Zt+xs);if(!(_o<.15)&&!(s(ya,Ma,-.05)&&_o<2))if(po<fo){const Yn=ho.clone().multiplyScalar(D(n,.8,1.15));tt(i,ya,_o,Ma,n()*6,n()*6,n()*6,D(n,.045,.07),Yn)}else tt(u,ya,_o,Ma,n()*6,n()*6,n()*6,D(n,.08,.12),St(n,1))}}for(const He of[1.2,2,2.8]){if(M.base!==void 0||He>M.top-.15||He<Re+.3)continue;const nt=M.p[0]+F*ce+M.n[0]*.035,Mt=M.p[1]+j*ce+M.n[1]*.035;A.obox(nt,Mt,F,j,ve+.4,.008,He-.004,He+.004)}Le==null||Le(),ee.push({x:se,z:xe,kind:"cicada"})}if(K){const oe=Qe(2203),ce=(se,xe)=>[M.p[0]+F*se+M.n[0]*.084,xe,M.p[1]+j*se+M.n[1]*.084],ve=(se,xe,Le=!1)=>{for(let Re=1;Re<se.length;Re++){const st=ce(...se[Re-1]),He=ce(...se[Re]),nt=xe*.79;if(V(...st,...He,xe,nt,y),xe=nt,He[1]<.9)continue;const Mt=Math.round(59*X);for(let zt=0;zt<Mt;zt++){const Zt=D(oe,.25,1),[m0,Io,fo]=st.map((ho,po)=>ho+Zt*(He[po]-ho));Le&&zt%5===0&&tt(i,m0,Io,fo,oe()*6,oe()*6,oe()*6,.062,O0(oe)),tt(u,m0,Io,fo,D(oe,.2,2.9),oe()*6.28,oe()*6.28,D(oe,.07,.155),St(oe,1))}}};ve([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ve([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ve([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ve([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ve([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ve([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ve([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ve([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019)}W==null||W()}const H=(M,z,C,I,F)=>{if(s(M,z,.3))return;const j=Qe(Math.round(M*1009+z*1709)),b=Qe(Math.round(z*1777+M*379)),T=new U(M+D(j,-.14,.14),C*.49,z+D(j,-.14,.14));V(M,0,z,T.x,T.y,T.z,.16,.11);const _=F?6:5;for(let W=0;W<=_;W++){const B=W*2*Math.PI/_+D(j,-.25,.25),ie=W===_?0:I*D(j,.36,.52),K=new U(M+Math.cos(B)*ie,C*(W===_?.87:D(j,.65,.78)),z+Math.sin(B)*ie);V(T.x,T.y,T.z,K.x,K.y,K.z,.084,.043);for(let ae=0;ae<6;ae++){const oe=B+ae*2.4,ce=I*D(j,.11,.27),ve=K.clone().add(new U(ce*Math.cos(oe),I*D(j,-.025,.21),ce*Math.sin(oe)));V(K.x,K.y,K.z,ve.x,ve.y,ve.z,.034,.012);const se=I*D(j,.14,.21);Z(ve.x,ve.y,ve.z,se*.82,.84);for(let xe=0;xe<18;xe++){const Le=xe*2.4+oe,Re=(xe+.5)/9-1,st=Math.sqrt(1-Re*Re),He=new U(Math.cos(Le)*st,Re*.84,Math.sin(Le)*st).multiplyScalar(se),nt=ve.clone().addScaledVector(He,.53),Mt=ve.clone().add(He);V(ve.x,ve.y,ve.z,Mt.x,Mt.y,Mt.z,.011,.004);for(let zt=0;zt<Math.ceil(6+6*X);zt++){const Zt=Mt.clone().lerp(nt,b()*.42);tt(u,Zt.x,Zt.y,Zt.z,D(b,.55,2.25),Math.PI/2-Le+D(b,-1.35,1.35),D(b,-.75,.75),D(b,.1,.18),St(b,ae%3===0?2:0))}}}}O.push({x:M,z,r:.3}),ee.push({x:M,z,kind:"cicada"})},re=(M,z,C)=>{const I=M+D(n,-.4,.4),F=z+D(n,-.4,.4);V(M,0,z,I,C,F,.26,.2,E),V(I,C-.6,F,I,C+.15,F,.3,.34,E);const j=26;for(let b=0;b<j;b++){const T=b%3===0,_=T?D(n,.35,.75):D(n,-.45,.1),W=b*2.399+n()*.25;tt(v,I,C+(T?.12:0),F,_,W,D(n,-.15,.15),(T?.75:1)*D(n,.9,1.15),St(n,2))}O.push({x:M,z,r:.35})},we=(M,z,C)=>{V(M,0,z,M,C*.3,z,.12,.1);const I=new Lt(.06,.5,C-.7,10,6),F=I.getAttribute("position");for(let b=0;b<F.count;b++){const T=F.getY(b)/(C-.7)+.5,_=Math.sin(Math.min(1,(1-T)*1.25)*Math.PI*.5)*.5+.04,W=Math.atan2(F.getZ(b),F.getX(b)),B=_*(.9+.15*Math.sin(W*5+T*9));F.setXYZ(b,Math.cos(W)*B,F.getY(b),Math.sin(W)*B)}I.computeVertexNormals(),I.translate(M,.7+(C-.7)/2,z),w.push(I);const j=Math.round(1700*X);for(let b=0;b<j;b++){const T=n(),_=.6+T*(C-.6),W=.55*Math.sin(Math.min(1,(1-T)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,B=n()*Math.PI*2;tt(d,M+Math.cos(B)*W,_,z+Math.sin(B)*W,D(n,-1.2,0),B+Math.PI/2,D(n,-.5,.5),D(n,.13,.18),St(n,1))}},[fe,me]=$(ke,-2.93,-.24);if(!s(fe,me,.3)){const M=Qe(22031),z=C=>{const I=new dn(C.map(([ie,K,ae])=>{const[oe,ce]=$(ke,ie,K);return new U(oe,ae,ce)})),F=I.getLength(),j=C.length*3,b=10,T=new pn(I,j,1,b),_=T.getAttribute("position"),W=T.getAttribute("normal"),B=new U;for(let ie=0;ie<=j;ie++){const K=ie/j;I.getPointAt(K,B);const ae=I.getUtoTmapping(K,K*F)*(C.length-1),oe=Math.min(C.length-2,Math.floor(ae)),ce=Ba.lerp(C[oe][3],C[oe+1][3],ae-oe);for(let ve=0;ve<=b;ve++){const se=ie*(b+1)+ve,xe=ce*(1+.075*Math.sin(6*Math.PI*ve/b+3*K));_.setXYZ(se,B.x+xe*W.getX(se),B.y+xe*W.getY(se),B.z+xe*W.getZ(se))}}y.push(T)};z([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),z([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);for(const C of[-1,1]){const[I,F]=$(ke,-2.86,C<0?-.88:.36);for(let j=0;j<5;j++){const[b,T]=$(ke,D(M,-3.05,-2.32),C*(.32+j*.29)),_=D(M,2.74,3.23);V(I,C<0?2.24:2.56,F,b,_,T,.035,.009,y),J(b,_,T,D(M,.23,.42),164,2,u,.135,void 0,M)}}}H(-149.3,37,4.6,2.6,!0),H(-147.2,42.8,4.2,2.4,!0),H(-168.46,11.7,6,3.4,!1),H(-163,15.9,5.2,3,!1),H(-175.35,7,4.4,3,!0),H(-157.2,61.8,4,2.2,!0),H(-139,47,5,3,!1),H(-166.5,79.7,4.2,2.4,!0);const ge=_e();re(-188.4,75.6,9),ge();for(const[M,z,C]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])re(M,z,C);for(const[M,z,C]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])we(M,z,C);const pe=(M,z,C)=>{for(let F=0;F<34;F++){const j=F/34,b=.15+j*1.15,T=new Te(D(n,.1,.14),D(n,.2,.25),D(n,.15,.19));tt(h,M,.04,z,-b,F*2.399+n()*.2,0,C*(1.05-j*.45)*D(n,.9,1.1),T)}O.push({x:M,z,r:.35*C+.2})},Me=(M,z,C=1)=>{for(let I=0;I<12;I++){const F=n()*6.3,j=D(n,.1,.6);V(M,0,z,M+Math.sin(F)*Math.sin(j)*.5*C,Math.cos(j)*.5*C,z+Math.cos(F)*Math.sin(j)*.5*C,.012*C,.01*C),tt(h,M+Math.sin(F)*Math.sin(j)*.5*C,Math.cos(j)*.5*C,z+Math.cos(F)*Math.sin(j)*.5*C,-j-.2,F,D(n,-.3,.3),D(n,.5,.75)*C,St(n,0))}for(let I=0;I<4;I++){const F=M+D(n,-.25,.25),j=D(n,.85,1.1)*C,b=z+D(n,-.25,.25);V(M,0,z,F,j,b,.009*C,.005*C),tt(f,F,j,b,0,n()*6,1.4,.06,new Te(.8,.28,.03))}O.push({x:M,z,r:.4})};re(-169.9,11.6,5.4),re(-169.7,28.4,4.3),Me(-178.87,26.5,2.4),Me(-178.15,26.19,2.1),Me(-172.2,28.4),pe(-178,28.1,.75),pe(-183.1,12.5,.9),pe(-169.4,12.2,.7);const Pe=(M,z,C,I,F,j,b=0)=>{const T=Math.hypot(C-M,I-z),_=(C-M)/T,W=(I-z)/T,B=new Po(T-b,F-.08,j-.1);B.rotateY(-Math.atan2(W,_)),B.translate((M+C-b*_)/2,(F-.08)/2,(z+I-b*W)/2),w.push(B);const ie=Math.round(T*j*260*X);for(let K=0;K<ie;K++){const ae=D(n,0,T-b),oe=n();let ce=D(n,-.5,.5)*j,ve=D(n,.05,F);oe<.4?ve=F+D(n,-.04,.02):ce=(oe<.7?-.5:.5)*j+D(n,-.03,.03),tt(d,M+_*ae-W*ce,ve,z+W*ae+_*ce,D(n,-1.5,1.5),n()*6.3,D(n,-1,1),.07*D(n,.8,1.2),St(n,1))}for(let K=.3;K<T-b;K+=.6)O.push({x:M+_*K,z:z+W*K,r:j*.5+.05})};for(const[M,z,C]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){Pe(...$(mt,M,1.23),...$(mt,z,1.23),C,.59);for(let I=M+.28;I<z;I+=.47){const[F,j]=$(mt,I,1.11);J(F,C-.1,j,.24,95,0,u,.072,{col:()=>new Te(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const M of[-1,1]){const z=$(wt,-.3,M*1.6),C=$(wt,-3.7,M*1.6);Pe(...z,...C,M>0?1.1:.74,.68)}Pe(qe.x0+.6,qe.z1-.55,qe.x1-2.2,qe.z1-.55,.85,.7),Pe(qe.x0+.5,qe.z0+.8,qe.x0+.5,qe.z1-2.6,.95,.7),Pe(qe.x0+1.2,qe.z0+.5,qe.x1-3,qe.z0+.5,.8,.6);{const M=Math.round(9e3*X);for(let z=0;z<M;z++){const C=D(n,qe.x0+.9,qe.x1-.3),I=D(n,qe.z0+.9,qe.z1-1);if(Xa(C,I))continue;const F=new Te(D(n,.05,.1),D(n,.12,.2),D(n,.025,.045));tt(p,C,0,I,D(n,-.35,.35),n()*6.3,D(n,-.3,.3),D(n,.06,.11),F)}}for(const M of zs.trees.slice(1)){const[z,C]=M.point;V(z,0,C,z,M.trunk+.54,C,.065,.04),J(z,M.trunk+M.crownHeight/2,C,M.crown/2,960,1,u,.076),O.push({x:z,z:C,r:.15})}for(const M of w0.cypresses)we(M.at[0],M.at[1],M.height);for(const M of Eo.planters){const z=(M.o[0]+M.o[1])/2;Pe(...$(Bt,M.s[0],z),...$(Bt,M.s[1],z),M.planting.height,.34);for(let C=M.s[0]+.2;C<M.s[1];C+=.37){const[I,F]=$(Bt,C,z);J(I,D(te,1.14,1.38),F,.245,126,0,u,.068,{col:()=>new Te(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const M of ha){const[z,C,I,F]=M;for(let j=0;j<3800*X;j++){const b=n(),T=n(),_=W=>(1-T)*(z[W]+(C[W]-z[W])*b)+T*(F[W]+(I[W]-F[W])*b);tt(p,_(0),.098,_(1),D(n,-.38,.38),n()*6.28,0,D(n,.035,.076),St(n,2))}}for(const M of[-1,1]){const[z,C]=$(ct,-1.55,M*1.34);for(let j=0;j<24;j++)tt(l,z,je+.08,C,-D(te,.14,.83),j*2.4,0,D(te,.65,1.42),St(te,0));const[I,F]=$(ct,_t-1.65,M*.83);A.obox(I,F,1,0,.013,.013,2.82,3.46),J(I,2.78,F,.36,325,1,u,.075);for(let j=0;j<6;j++){const b=j*2.39;for(let T=0;T<11;T++)tt(u,I+Math.cos(b)*.22,2.73-T*.05,F+Math.sin(b)*.22,2.1,b+T,0,.135,St(te,0))}}re(-122.57,81.95,7.1),H(-138.07,82.45,4.3,2.2,!0),H(-142.07,86.45,5.7,3.4,!1),H(-139.07,98.45,5.5,2.6,!1);for(const[M,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Me(M,z,2.6);Pe(-138.64,90.42,-134.84,98.71,1.44,.8);for(let M=0;M<32;M++){const z=M/32,C=-138.39+z*3.68,I=90.36+z*8.22;J(C,D(te,1.27,1.48),I,D(te,.21,.32),90,1,u,.085,{col:()=>new Te(.71,.024,.04),frac:.085,sc:f,size:.057})}Pe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let M=0;M<9;M++)J(-134.95-M*.2,1.37,98.66+M*.12,.235,80,1,u,.08,{col:()=>new Te(.71,.024,.04),frac:.09,sc:f,size:.055});Pe(-135.95,83.3,-125,82.1,1.15,.65),Pe(-124.9,82.1,-118.3,83.5,1.14,.69),Pe(-118.2,86.22,-117.1,93.57,1.04,.85),Pe(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[M,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Me(M,z,2.38);H(-112.4,84.9,5.7,3.3,!1),re(-111.8,89.3,8.7),we(-115.2,86.8,5.4);const Ie=[u.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),h.build("blades"),p.build("lawn-tufts"),m.build("fallen-petals"),x.build("dry-leaves"),S.build("herbs"),it.build("elena-straps")];if(A.vertexCount){const M=new Ne(A.build(),e.ironBlack);M.castShadow=!0,M.receiveShadow=!0,r.add(M)}for(const M of Ie)M&&r.add(M);const le=(M,z,C)=>{if(!M.length)return;const I=U0(M),F=new Ne(I,z);F.castShadow=!0,F.receiveShadow=!0,F.name=C,r.add(F)};return le(P,e.bark,"trunks"),y.length&&le(y,ts(new Te(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),le(E,e.palmBark,"palm-trunks"),le(R,e.foliageCore,"hedge-cores"),le(w,e.foliageCore,"foliage-cores"),le(g,e.soilMound,"soil-mounds"),{group:r,obstacles:O,emitters:ee}}function U0(e){const o=[],t=[],s=[],a=[];for(const n of e){const u=(n.index,n),d=o.length/3,l=u.getAttribute("position"),i=u.getAttribute("normal"),f=u.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?s.push(f.getX(c),f.getY(c)):s.push(0,0);if(u.index)for(let c=0;c<u.index.count;c++)a.push(u.index.getX(c)+d);else for(let c=0;c<l.count;c++)a.push(d+c);n.dispose()}const r=new o0;return r.setAttribute("position",new lt(o,3)),r.setAttribute("normal",new lt(t,3)),r.setAttribute("uv",new lt(s,2)),r.setIndex(o.length/3>65535?new cn(a,1):new ln(a,1)),r.computeBoundingSphere(),r}let Qt=[],zo=[];function T0(e,o,t,s,a=28){const r=new vn(e.map(([n,u])=>new gt(n,u)),a);return r.translate(o,t,s),r}function ss(e,o,t=0){for(const s of Xt)if(E0(s,e,o).d<=s.hw+t)return!0;for(const s of Pt)if(Rt(s,e,o,t))return!0;return e>qe.x0-t&&e<qe.x1+t&&o>qe.z0-t&&o<qe.z1+t}function Bi(){const e=[];for(const t of Xt)for(const s of Or(t,t.front))e.push([qt(s)]);e.push([qt(kt(ke,-2.6,Gt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:s}of Co)for(const a of s)e.push([qt(kt(ke,a-uo/2-.04,a+uo/2+.04,t*(Ae+.25),t*(Ae+la+.12)))]);e.push([qt(kt(ke,ft.a0,ft.a1,-ft.hw,ft.hw))]),e.push([qt(kt(ke,bt.a0-.01,bt.a1+.3,-1.7-.32,bt.hw+.32))]),e.push([qt(kt(ht,-1,Tt+1.05,-et-.3,et+.3))]),e.push([qt([[qe.x0,qe.z0],[qe.x1,qe.z0],[qe.x1,qe.z1],[qe.x0,qe.z1]])]);for(const t of ha)e.push([qt(t)]);e.push([qt(Sn)]),e.push([qt(kt(Go,-.4,4.55,-.6,.6))]),e.push([qt(kt(ct,-1.2,_t+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([qt(o)]),e}function qt(e){const o=e.map(a=>[a[0],a[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function Js(e,o,t){for(const s of e){if(!h0(o,t,s[0]))continue;let a=!1;for(let r=1;r<s.length;r++)h0(o,t,s[r])&&(a=!0);if(!a)return!0}return!1}function V0(e){return(o,t,s,a,r,n,u)=>{const d=(t+s)/2,l=(a+r)/2,i=e.p[0]+e.d[0]*d+e.n[0]*l,f=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(i,f,e.d[0],e.d[1],Math.abs(s-t),Math.abs(r-a),n,u)}}function $i(e,o,t,s,a,r){const n=(v,h)=>[o.p[0]+o.d[0]*v+o.n[0]*h,o.p[1]+o.d[1]*v+o.n[1]*h],u=n(t,.02),d=n(s,.02),l=n(s,r),i=n(t,r),f=a-r*.38;e.awning.quad([u[0],a,u[1]],[i[0],f,i[1]],[l[0],f,l[1]],[d[0],a,d[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[l[0],f-.2,l[1]],[l[0],f,l[1]]);const c=V0(o);for(const v of[t+.05,s-.05])c(e.ironB,v-.01,v+.01,0,r,f-.02,f)}function Hi(e,o,t,s,a){const r=V0(o),n=a/2;p0(e,r,t,.85,s+.1,s+2.15),r(e.timberDark,t-n,t+n,0,.95,s-.12,s);for(const h of[t-n+.1,t,t+n-.1])r(e.timberDark,h-.05,h+.05,0,.85,s-.3,s-.12);r(e.timber,t-n,t+n,.88,.95,s+.95,s+1);for(let h=t-n+.04;h<=t+n-.03;h+=.12)r(e.ironB,h-.009,h+.009,.9,.92,s,s+.95);for(const h of[-1,1]){r(e.timber,t+h*n-.035,t+h*n+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)r(e.ironB,t+h*n-.009,t+h*n+.009,p-.009,p+.009,s,s+.95)}const u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=s+2.55,l=u(t-n-.15,0),i=u(t+n+.15,0),f=u(t+n+.15,1.15),c=u(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],d-.42,c[1]],[f[0],d-.42,f[1]],[i[0],d,i[1]],[l[0],d,l[1]],[0,0],[a+.3,0],[a+.3,v],[0,v]),e.soffit.quad([l[0],d-.05,l[1]],[i[0],d-.05,i[1]],[f[0],d-.46,f[1]],[c[0],d-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,d-.5,d-.42);for(const h of[-1,1])r(e.timberDark,t+h*(n+.05)-.05,t+h*(n+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,t+h*(n+.05)-.04,t+h*(n+.05)+.04,0,.08,d-1.1,d-.42)}function ja(e,o,t,s,a=e.pane){const r=s-.51,[n,u]=$(o,t,0);for(const d of[-.077,.077])for(const l of[-.077,.077])Ce(e.ironB,o,t+d-.006,t+d+.006,l-.006,l+.006,r,r+.245);if(o===ke){Qt.push(T0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,u));for(const[f,c]of[[.252,.132],[.28,.084],[.345,.019]])Qt.push(new wo(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,u));const d=kt(o,t-.074,t+.074,-.074,.074);for(let f=0;f<d.length;f++){const[c,v]=d[f],[h,p]=d[(f+1)%d.length];a.quad([c,r,v],[h,r,p],[h,r+.244,p],[c,r+.244,v])}e.ironB.horizontal(kt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=kt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[f,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=kt(o,t-f,t+f,-f,f);for(let h=0;h<4;++h){const p=(h+1)%4;e.ironB.quad([l[h][0],i,l[h][1]],[l[p][0],i,l[p][1]],[v[p][0],r-c,v[p][1]],[v[h][0],r-c,v[h][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else Ce(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Ce(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Qt.push(T0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,u)),o===ke?Qt.push(T0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,u)):Qt.push(T0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,u))}function en(e,o,t,s,a,r,n,u){const d=[o.d[0]*Math.cos(n)*u+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*u+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=l+d[0]*(s/2),c=i+d[1]*(s/2),v=[d[0]*u,d[1]*u];e.timber.obox(f,c,v[0],v[1],s,.035,a,a+.06),e.timber.obox(f,c,v[0],v[1],s,.035,r-.06,r);for(const h of[-1,1])e.timber.obox(f+d[0]*h*(s/2-.025),c+d[1]*h*(s/2-.025),v[0],v[1],.05,.035,a,r);for(let h=a+.08;h<r-.08;h+=.055)e.timber.obox(f,c,v[0],v[1],s-.08,.026,h,h+.035)}function Ft(e,o,t,s,a,r,n,u=e.timber){o(u,t,t+.05,n,n+.035,a,r),o(u,s-.05,s,n,n+.035,a,r),o(u,t,s,n,n+.035,a,a+.06),o(u,t,s,n,n+.035,r-.06,r);for(let l=a+.08;l<r-.08;l+=.055)o(u,t+.04,s-.04,n+.005,n+.035-.004,l,l+.035)}function ns(e,o,t,s,a,r,n){const u=s/2+.06,d=.016;for(let l=t-u+.05;l<=t+u-.04;l+=.105)o(e.ironG,l-d/2,l+d/2,n-d,n,a-.02,r+.02);for(const l of[a+.05,(a+r)/2,r-.05])o(e.ironG,t-u,t+u,n-d*1.4,n+.004,l-.012,l+.012),o(e.ironG,t-u-.01,t-u+.01,.01,n,l-.01,l+.01),o(e.ironG,t+u-.01,t+u+.01,.01,n,l-.01,l+.01);for(let l=a+.2;l<r-.1;l+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,n,l-.008,l+.008),o(e.ironG,t+u-.008,t+u+.008,.02,n,l-.008,l+.008);o(e.painted,t-u-.08,t+u+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,n+.05,a-.1,a-.03)}let oa=[];function Vn(e,o,t,s){e({obox:(r,n,u,d,l,i,f)=>oa.push([r,n,f,s])},o-.01,o+.01,0,.002,t,t+.01)}function p0(e,o,t,s,a,r){const n=s/2;Vn(o,t,a-.11,n+.08);const u=.17;o(e.glass,t-n,t+n,-.02,.006,a,r),o(e.painted,t-n-.12,t-n,0,u,a-.02,r+.12),o(e.painted,t+n,t+n+.12,0,u,a-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,u,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,u-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,a,r),o(e.timberDark,t-n,t+n,0,.02,a+(r-a)*.62,a+(r-a)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,u+.07,a-.06,a),o(e.painted,t-n-.1,t+n+.1,0,u-.02,a-.11,a-.06)}function Oi(e,o,t,s,a){const r=s/2,n=2.12,u=a()<.7?e.timber:e.timberDark;o(u,t-r,t+r,-.04,0,0,n);const d=s>1.15?2:1,l=s/d;for(let i=0;i<d;i++){const f=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(u,f+.09,f+l-.09,0,.022,v,v+.52)}o(e.ironB,f+l*(i===0?.85:.15)-.015,f+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),a()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),Vn(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function Bn(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let a=-2;a<=2;a++)o(e.ironB,t-.1,t+.1,0,.035,s+a*.028-.006,s+a*.028+.006)}function rs(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let a=.6;a<s-.3;a+=1.2)o(e.ironB,t-.06,t+.06,0,.05,a,a+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Yi(e,o,t){const s=V0(o),a=o.len;if(a<2.4)return;const r=Math.max(1,Math.floor((a-.6)/2.7)),n=a/r,u=bn.some(({facade:l})=>[o.p,o.q].every(([i,f])=>l.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),d=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),f=t(),c=f<.62&&t()<.55;!u&&f<.62?(p0(e,s,i,.8,1,2),c?(Ft(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Ft(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Ft(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),Ft(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!u&&f<.8&&(p0(e,s,i,.5,1.45,1.95),ns(e,s,i,.5,1.45,1.95,.1)),d&&t()<.85&&(p0(e,s,i,.8,3.55,4.75),t()<.5?(Ft(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),Ft(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Ft(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),Ft(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&Bn(e,s,i+.9,.3)}a>3&&t()<.6&&rs(e,s,a-.25,o.H)}function Xi(e,o,t,s,a){e.stucco.obox(o,t,1,0,.6,.48,s,s+a),e.painted.obox(o,t,1,0,.7,.58,s+a,s+a+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,s+a+.06,s+a+.3);e.terra.obox(o,t,1,0,.8,.66,s+a+.3,s+a+.36),e.roof.obox(o,t,1,0,.74,.6,s+a+.36,s+a+.44)}function Ki(e,o,t,s){p0(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let a=t-.82;a<=t+.83;a+=.11)o(e.ironB,a-.007,a+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function $n(e,o,t,s,a,r){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,u=r.p[1]+r.d[1]*t+r.n[1]*.24;a.push({x:n,y:s+.14,z:u,hanging:!1})}function Zi(e,o,t,s){const a=V0(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),u=r/n,d=o.H>4.5;for(let l=0;l<n;l++){const i=u*(l+.5),f=t();if(f<.42?(p0(e,a,i,.95,.85,1.95),t()<.6&&(Ft(e,a,i-.46,i-.01,.86,1.94,.008),Ft(e,a,i+.01,i+.46,.86,1.94,.008)),ns(e,a,i,.95,.85,1.95,.26),t()<.5&&Bn(e,a,i+.85,.32)):f<.62?Oi(e,a,i,t()<.5?1:1.4,t):f<.78&&(p0(e,a,i,.6,1.25,1.85),ns(e,a,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&$i(e,o,i-Math.min(1,u*.42),i+Math.min(1,u*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)Hi(e,o,i,3.3,Math.min(1.9,u*.8));else if(d){const c=t();if(c<.55){p0(e,a,i,.9,3.55,4.85);const v=tn(t)*1.3+.15,h=tn(t)*1.3+.15;en(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),en(e,o,i+.58,.46,3.55,4.85,h,1)}else c<.75?Ki(e,a,i,3.3):c<.85&&(p0(e,a,i,.9,3.55,4.85),Ft(e,a,i-.46,i-.01,3.56,4.84,.06),Ft(e,a,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&$n(e,a,Math.min(r-.3,i+u*.5),2.25,s,o)}r>3&&t()<.75&&rs(e,a,.25,o.H),r>7&&t()<.5&&rs(e,a,r-.25,o.H)}function tn(e){return e()}function Qi(e,o){const t=V0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Yo(e,o,t=1){const a=Math.max(.7,Math.min(2.2,t)),r=(.55+a)*.4,n=o.H-.06,u=(h,p)=>[o.p[0]+o.d[0]*h+o.n[0]*p,o.p[1]+o.d[1]*h+o.n[1]*p],d=u(-.05,.55),l=u(o.len+.05,.55),i=u(o.len+.05,-a),f=u(-.05,-a),c=Math.hypot(.55+a,r);e.roof.quadUV([d[0],n,d[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[d[0],n-.05,d[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([d[0],n-.05,d[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const v=V0(o);for(let h=.18;h<o.len-.1;h+=.5)v(e.timberDark,h-.04,h+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[h,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const g=new Lt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(h+o.d[0]*w-o.n[0]*.028,n+.018,p+o.d[1]*w-o.n[1]*.028),zo.push(g)}}v(e.stucco,-.05,o.len+.05,-a-.14,-a+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-a-.12,-a+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-a-.08,-a+.06,n+r+.07,n+r+.12);for(const h of[-.05,o.len+.05]){const p=u(h,.55),w=u(h,-a);e.stucco.quad([p[0],n-.05,p[1]],[w[0],n-.05,w[1]],[w[0],n+r-.03,w[1]],[p[0],n-.03,p[1]]),e.stucco.quad([p[0],n-.03,p[1]],[w[0],n+r-.03,w[1]],[w[0],n-.05,w[1]],[p[0],n-.05,p[1]])}}function Y0(e,o,t,s,a,r,n,u){const d=new W0;d.moveTo(-t,s),d.lineTo(-r,s),d.lineTo(-r,n),d.absarc(0,n,r,Math.PI,0,!0),d.lineTo(r,s),d.lineTo(t,s),d.lineTo(t,a),d.lineTo(-t,a),d.lineTo(-t,s);const l=new J0(d,{depth:u,bevelEnabled:!1,curveSegments:28}),[i,f]=$(e,o,0),c=new Kt().makeBasis(new U(e.az,0,-e.ax),new U(0,1,0),new U(e.ax,0,e.az));return c.setPosition(i,0,f),l.applyMatrix4(c),l}function Ce(e,o,t,s,a,r,n,u){const[d,l]=$(o,(t+s)/2,(a+r)/2);e.obox(d,l,o.ax,o.az,s-t,r-a,n,u)}function Ji(e){const o=new Fe,t=new Nt;t.name="architecture";const s=new Fe,a={stucco:new Fe,painted:new Fe,glass:new Fe,timber:new Fe,timberDark:new Fe,ironG:new Fe,ironB:new Fe,terra:new Fe,eaveClay:new Fe,roof:new Fe,lantern:new Fe,ceramic:new Fe,rubber:new Fe,soffit:new Fe,pane:new Fe,awning:new Fe,shutterG:new Fe,coir:new Fe,hose:new Fe},r=[],n=[],u=[],d=[],l=dt(Ot.origin,Ot.along),i=[];Qt=[],zo=[],oa=[];const f=Bi();for(const q of V1)f.push([qt(q)]);const c=Ls.filter(q=>!q.passage||q.passage==="Calle Elena covered walkway").map(q=>[qt(q.ring),...q.holes.map(qt)]);let v=[];try{v=ys.difference(ys.union(c[0],...c.slice(1)),...f)}catch(q){console.warn("pilot: clipping failed",q),v=c.map(N=>N)}const h=(q,N)=>{for(const H of Ls)if(h0(q,N,H.ring)){const re=C0(H.id)/4294967296;return H.floors>=2?5.75+re*.5:H.floors===1?3.15+re*.3:2.6}return 5.9};for(const q of v){const N=q[0];if(Math.abs(ea(N))<1.5)continue;let H=0,re=0;for(const ge of N)H+=ge[0],re+=ge[1];H/=N.length,re/=N.length;let we=h(H,re);if(!h0(H,re,N)){const ge=N[0],pe=N[1];we=h((ge[0]+pe[0])/2+.01,(ge[1]+pe[1])/2+.01)}a.stucco.seed=C0(String(H.toFixed(1)))%997/997;const fe=Qe(C0(H.toFixed(1)+"/"+re.toFixed(1)))()<.62,me=q.map((ge,pe)=>{const Me=ge.slice(0,-1),Pe=ea(Me);return(pe===0?Pe>0:Pe<0)?Me:Me.slice().reverse()});for(const ge of me)for(let pe=0;pe<ge.length;pe++){const Me=ge[pe],Pe=ge[(pe+1)%ge.length],Ie=Pe[0]-Me[0],le=Pe[1]-Me[1],M=Math.hypot(Ie,le);if(M<.05)continue;const z=[Ie/M,le/M],C=[z[1],-z[0]],[I,F]=Ze(xt,(Me[0]+Pe[0])/2,(Me[1]+Pe[1])/2);(I>-2&&I<32&&Math.abs(F)<12?s:a.stucco).quad([Pe[0],-.02,Pe[1]],[Me[0],-.02,Me[1]],[Me[0],we,Me[1]],[Pe[0],we,Pe[1]],0,-.02);const b=(Me[0]+Pe[0])/2+C[0]*.5,T=(Me[1]+Pe[1])/2+C[1]*.5;if(B1(b,T))continue;let _="back";for(const oe of Xt)E0(oe,b,T).d<oe.front+.6&&(_="lane");b>qe.x0&&b<qe.x1&&T>qe.z0&&T<qe.z1&&(_="pool");{const oe=T>68?Qa:Za,ce=oe[0]-b,ve=oe[1]-T,se=Math.hypot(ce,ve);_==="back"&&se<30&&(ce*C[0]+ve*C[1])/se>.55&&M>2.5&&(_="pool")}const W=Rt(Pt[0],b,T,.6)||Rt(Pt[1],b,T,.8)||Rt(Pt[3],b,T,.8);W&&(_="back");const ie=G1(b,T)?na([...Object.values(a).map(oe=>oe.idx),Qt,zo,n,oa]):void 0,K={p:Me,q:Pe,d:z,n:C,len:M,H:we,kind:_};let ae=.2;{const oe=(Me[0]+Pe[0])/2,ce=(Me[1]+Pe[1])/2;for(;ae<8&&h0(oe-C[0]*ae,ce-C[1]*ae,N);)ae+=.2}if(_==="back"&&!W&&ge===me[0]&&M>2.4){const oe=(Me[0]+Pe[0])/2+C[0]*1.6,ce=(Me[1]+Pe[1])/2+C[1]*1.6;let se=oe>Mo.x0-12&&oe<Mo.x1+12&&ce>Mo.z0-12&&ce<Mo.z1+12&&!Js(v,oe,ce);for(const xe of Pt)Rt(xe,oe,ce,.6)&&(se=!1);se&&Yi(a,K,Qe(C0("b"+Me[0].toFixed(2)+","+Me[1].toFixed(2))))}if(_==="lane"||_==="pool"){const oe=Qe(C0(Me[0].toFixed(2)+","+Me[1].toFixed(2)));Zi(a,K,oe,n),oe()<.35&&M>2&&u.push({p:Me,q:Pe,n:C,top:Math.min(we,3.2)})}pe<0||ge!==me[0]||(fe||_==="lane"||_==="pool"?M>.8&&Yo(a,K,ae/2-.05):M>.3&&Qi(a,K)),ie==null||ie()}if(fe&&Math.abs(ea(N))>28&&h0(H,re,N)){const ge=Qe(C0("ch"+H.toFixed(1))),pe=H+(ge()-.5)*1.5,Me=re+(ge()-.5)*1.5;h0(pe,Me,N)&&Xi(a,pe,Me,we-.1,1.7+ge()*.5)}try{a.painted.horizontal(me[0],we,!0,void 0,me.slice(1))}catch{}}const p=ke,w=6.15,g=Gt;a.painted.horizontal(kt(p,0,g,-Ae-.26,Ae+.26),ao,!1),Ce(a.stucco,p,0,g,-Ae-.3,Ae+.3,ao,w);const{risers:m,rampLength:x,rampAcross:S}=At.level;Ce(a.terra,p,m[2]+.04,g,-Ae,S[0],0,de-.001),Ce(a.terra,p,At.level.rampLength,g,S[0],Ae,0,de-.001),Ce(a.terra,p,ft.a0,ft.a1,-ft.hw,ft.hw,0,de-.001);const k=de/m.length;for(let q=0;q<2;q++){const N=m[q];Ce(a.painted,p,N,m[q+1],-Ae,S[0],0,(q+1)*k-.03),Ce(a.terra,p,N+.04,m[q+1],-Ae,S[0],(q+1)*k-.03,(q+1)*k),Ce(a.painted,p,N,N+.04,-Ae,S[0],(q+1)*k-.03,(q+1)*k+.004)}Ce(a.painted,p,m[2],m[2]+.04,-Ae,S[0],0,de+.004);{const q=S[0],N=Ae,H=$(p,0,q),re=$(p,0,N),we=$(p,x,q),fe=$(p,x,N);a.rubber.quad([H[0],.005,H[1]],[re[0],.005,re[1]],[fe[0],de,fe[1]],[we[0],de,we[1]]),a.painted.quad([H[0],0,H[1]],[we[0],0,we[1]],[we[0],de,we[1]],[H[0],.005,H[1]])}const A=[];A.push(Y0(p,-.3,Ae+.3,0,w,Ae-.05,1.72,.3)),A.push(Y0(p,g-.3,Ae+.3,de-.01,w,1.15,de+1.42,.32));for(const[q,N]of[[g-.36,g-.3],[g+.02,g+.08]])for(const H of[-1,1]){const re=H<0?-Ae:1.15,we=H<0?-1.15:Ae;Ce(a.painted,p,q,N,re,we,de+1.37,de+1.45),a.painted.horizontal(kt(p,q,N,re,we),de+1.37,!1)}for(const q of[-1,1])Ce(a.painted,p,g-.36,g+.08,q*1.15-.04,q*1.15+.04,de+1.37,de+1.45);for(const q of[-1,1])Ce(a.painted,p,-.36,-.28,q*(Ae-.05),q*(Ae+.3),1.67,1.75);const P=ft;Ce(a.stucco,p,P.a0,P.a1+.3,-P.hw-.3,-P.hw,0,3.4),Ce(a.stucco,p,P.a0,P.a1+.3,P.hw,P.hw+.3,0,3.4);const y=D0.opening/2+D0.pierWidth/2,E=de+D0.height,R=P.a1;for(const q of[-y,0,y]){const N=D0.pierWidth/2;Ce(a.painted,p,R-.13,R+.13,q-N,q+N,de,E),Ce(a.painted,p,R-.17,R+.17,q-N-.04,q+N+.04,E-.12,E)}const O=new W0;O.moveTo(-P.hw,E),O.lineTo(P.hw,E);for(const q of[P.hw,y/2,0,-y/2,-P.hw])O.lineTo(q,E+D0.headHeight*(Math.abs(q)===y/2?1:.55));O.closePath();const ee=new J0(O,{depth:.28,bevelEnabled:!1}),[X,V]=$(p,R-.14,0);ee.applyMatrix4(new Kt().makeBasis(new U(-p.cx,0,-p.cz),new U(0,1,0),new U(p.ax,0,p.az)).setPosition(X,0,V)),A.push(ee);for(const q of[-1,1]){const N=q*y/2,H=(y-D0.pierWidth)/2;for(let fe=-3;fe<=3;fe++){const me=N+fe*(H-.02)/3,ge=Math.abs(fe)===3?.018:.007;Ce(a.ironG,p,R-ge,R+ge,me-ge,me+ge,de+.05,de+2.095)}const re=N+q*(H-.02),we=N-q*(H-.055);Ce(a.ironG,p,R-.041,R+.029,we-.05,we+.05,de+.89,de+1.065);for(const fe of[.17,1.69]){Ce(a.ironG,p,R-.031,R+.031,re-.049,re+.049,de+fe,de+fe+.045);const[me,ge]=$(p,R-.028,re);Qt.push(T0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],me,de+fe-.02,ge,10))}for(const fe of[.05,.95,1.84,2.05])Ce(a.ironG,p,R-.034,R+.034,N-H,N+H,de+fe,de+fe+.045)}const Z=bt,J=de+2.25;for(const q of[-1,1]){Ce(a.stucco,p,Z.a0,Z.a1+.3,q*Z.hw,q*(Z.hw+.3),0,J),Ce(a.painted,p,Z.a0,Z.a1+.3,q*(Z.hw-.04),q*(Z.hw+.34),J,J+.07),Ce(a.painted,p,Z.a0+.3,Z.a1-.3,q*Z.path,q*(Z.path+.1),de,de+.16);const N=$(p,q>0?Z.a0+.4:Z.a1-.4,q*Z.hw),H=$(p,q>0?Z.a1-.4:Z.a0+.4,q*Z.hw);u.push({p:N,q:H,n:[-p.cx*q,-p.cz*q],top:J+.05});for(let re=Z.a0+.6;re<Z.a1-.4;re+=.6){const[we,fe]=$(p,re,q*(Z.path+Z.hw)/2+q*.05);d.push({x:we,z:fe,nx:p.cx*q,nz:p.cz*q,width:Z.hw-Z.path-.12,lane:"garden",s:re})}}Ce(a.terra,p,Z.a0,Z.a1+.3,-1.7,Z.hw,0,de-.001),Ce(a.painted,p,Z.a1,Z.a1+.2,-1.7,Z.hw,de,J),u.push({p:$(p,P.a0+.2,P.hw),q:$(p,P.a1-.2,P.hw),n:[-p.cx,-p.cz],top:3.4}),u.push({p:$(p,P.a1-.2,-P.hw),q:$(p,P.a0+.2,-P.hw),n:[p.cx,p.cz],top:3.4});const ne=[],G=[],L=new Fe,Y=(q,N,H,re)=>{const[we,fe]=$(p,q,N),me=new U(-Math.sign(N)*p.cx,0,-Math.sign(N)*p.cz),ge=new sa().setFromUnitVectors(new U(0,1,0),me),pe=T0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);ne.push(pe.applyQuaternion(ge).translate(we,de+H,fe)),ne.push(new Jo(re,14,10).translate(we+.045*me.x,de+H,fe+.045*me.z))};for(const{side:q,along:N,width:H,height:re,bays:we}of Co){const fe=(le,M,z,C,I,F,j)=>Ce(le,p,M,z,q*Ae-Math.max(q*C,q*I),q*Ae-Math.min(q*C,q*I),de+F,de+j),me=N-H/2,ge=N+H/2,pe=6.55,Me=uo/2,Pe=we[0]-Me,Ie=we[1]+Me;for(const[le,M]of[[0,Pe],[we[0]+Me,me-.1],[ge+.1,we[1]-Me],[Ie,pe-.44],[pe+.44,g]])fe(a.painted,le,M,-la-.06,0,-de,2.65);fe(L,Pe,Ie,-.025,.016,-.04,r0),fe(a.painted,me-.1,ge+.1,-.3,0,re+.08,2.65),a.painted.horizontal(kt(p,me-.1,ge+.1,q*Ae,q*(Ae+.27)),de+re+.08,!1),fe(a.terra,me-.1,ge+.1,-.26,-.025,0,r0);for(const le of we){const M=le-Me,z=le+Me,C=la,I=r0;fe(a.terra,M,z,-C-.04,-.025,0,I);const F=new W0;F.moveTo(-Me,2.1),F.quadraticCurveTo(0,2.32,Me,2.1),F.lineTo(Me,2.65),F.lineTo(-Me,2.65),F.closePath();const j=new J0(F,{depth:C+.05,bevelEnabled:!1,curveSegments:18}),[b,T]=$(p,le,q*Ae+Math.min(q,0)*(C+.05));j.applyMatrix4(new Kt().makeBasis(new U(p.ax,0,p.az),new U(0,1,0),new U(p.cx,0,p.cz)).setPosition(b,de,T));const _=new Ne(j,e.painted);_.castShadow=_.receiveShadow=!0,t.add(_);const W=q>0&&le===we[1],B=W?a.timberDark:a.timber,ie=(K,ae,oe,ce,ve,se,xe)=>fe(K,le+ae,le+oe,ce-C,ve-C,I+se,I+xe);ie(a.timberDark,-Me,Me,-.07,-.015,0,2.14),ie(a.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const K of[-1,1])ie(a.timberDark,K*.438-.023,K*.438+.023,-.016,.036,0,2.045),ie(B,K*.373-.036,K*.373+.036,.007,.026,.02,1.98);for(const K of[.02,.82,1.9])ie(B,-.34,.34,.007,.026,K,K+.08);for(let K=0;K<6;K++){const ae=-.33+K*.11,oe=B.seed;for(const[ce,ve]of[[.1,.82],[.9,1.9]])W&&(B.seed=-(ve-ce)),ie(B,ae,ae+.106,.008,.017,ce,ve);B.seed=oe}ie(a.glass,-.117,.117,.017,.02,1.23,1.49);for(const K of[-.11,0,.11]){const[ae,oe]=$(p,le+K,q*(Ae+C-.034));G.push(new Lt(.011,.011,.36,10).translate(ae,de+I+1.36,oe));for(const xe of[1.19,1.53]){const[Le,Re]=$(p,le+K,q*(Ae+C-.023));Qt.push(new Jo(.017,10,6).translate(Le,de+I+xe,Re))}const[ce,ve]=$(p,le,q*(Ae+C-.051)),se=new sa().setFromUnitVectors(new U(0,1,0),new U(p.ax,0,p.az));G.push(new Lt(.01,.01,.36,10).applyQuaternion(se).translate(ce,de+I+1.36+K,ve))}if(Y(le-.32,q*(Ae+C-.025),I+.86,.03),W)fe(a.terra,le-.307,le+.307,-.82,-.203,I,I+.004);else{fe(a.painted,le-.37,le+.37,-.82,-.14,I,I+.004);for(let K=0;K<9;K++){const ae=le-.32+.08*K;fe(a.ceramic,ae-.026,ae+.026,-.207,-.155,I+.004,I+.006)}for(const K of[-1,1])for(let ae=0;ae<7;ae++){const oe=le+K*.327,ce=-.28-ae*.08;fe(a.ceramic,oe-.026,oe+.026,ce,ce+.05,I+.004,I+.006)}}fe(a.coir,le-.29,le+.29,-.81,-.22,I+.004,I+.019),fe(a.painted,M,M+.022,-.46,-.38,1.16,1.25)}fe(a.timberDark,me-.1,ge+.1,-.25,-.19,r0,re+.08);for(const le of[me-.1,ge])fe(a.timberDark,le,le+.1,-.19,-.135,r0,re),fe(a.timber,le+.016,le+.084,-.135,-.128,r0,re);fe(a.timberDark,me-.1,ge+.1,-.19,-.135,re,re+.08),fe(a.timber,me-.084,ge+.084,-.135,-.128,re,re+.064);for(const le of[me,N]){const M=le+H/2;fe(a.timberDark,le+.004,M-.004,-.19,-.16,r0+.004,re);for(const[z,C]of[[.12,.79],[.9,re-.1]]){const I=(j,b)=>{const T=le+.06+j,_=M-.06-j,W=z+j,B=C-j,ie=(ae,oe)=>{const[ce,ve]=$(p,ae,q*(Ae+b));return[ce,de+oe,ve]},K=[ie(T,W),ie(_,W),ie(_,B),ie(T,B)];return q===1?K.reverse():K};let F=I(0,.16);for(const[j,b]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const T=I(j,b);for(let _=0;_<4;++_){const W=(_+1)%4;(j===.028||j===.037?a.timber:a.timberDark).quad(F[_],F[W],T[W],T[_])}F=T}a.timber.quad(F[0],F[1],F[2],F[3],le,z)}}for(const le of[-.042,.042])for(const M of[.24,.85,1.81]){const[z,C]=$(p,N+le,q*(Ae+.154));ne.push(T0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],z,de+M-.03,C,10))}Y(N+q*(H/2-.042),q*(Ae+.16),.85,.021),fe(a.painted,pe-.44,pe+.44,-.3,0,0,.97),fe(a.painted,pe-.44,pe+.44,-.3,0,2.08,2.65),a.painted.horizontal(kt(p,pe-.44,pe+.44,q*Ae,q*(Ae+.17)),de+2.08,!1),fe(a.terra,pe-.46,pe+.46,-.25,.065,.96,1),a.terra.horizontal(kt(p,pe-.46,pe+.46,q*Ae,q*(Ae-.065)),de+.96,!1),fe(a.timberDark,pe-.44,pe+.44,-.25,-.17,1,2.08),Ft(a,fe,pe-.44,pe,1,2.08,-.16),Ft(a,fe,pe,pe+.44,1,2.08,-.16),fe(a.ironB,5.6,5.88,.001,.004,.196,.426);for(const le of[5.575,5.876])fe(a.painted,le,le+.029,0,.019,.17,.45);for(const le of[.17,.422])fe(a.painted,5.604,5.876,0,.019,le,le+.028);for(let le=0;le<10;le++){const M=.198+.0224*le;fe(a.painted,5.604,5.876,.004,.014,M,M+.019)}}const ue=new Ne(U0(G),e.ironGreen);ue.name="elena-door-grilles",ue.castShadow=ue.receiveShadow=!0,t.add(ue);const Se=new Ne(U0(ne),e.brass);Se.name="elena-brass-knobs",t.add(Se);const ye=At.signs[0],[Ge,$e]=$(p,Math.min(ye.along,x-ye.width/2-.05),Ae);i.push({x:Ge,z:$e,y:de+ye.up,nx:-p.cx,nz:-p.cz,text:ye.text.join(" "),w:ye.width});const Ye=At.hatch;Ce(a.painted,p,Ye.along-Ye.width/2,Ye.along+Ye.width/2,Ae-.025,Ae,Ye.up-Ye.height/2,Ye.up+Ye.height/2);const it=new Fe;ja(a,p,At.lantern.along,ao,it);const[Xe,Ke]=$(p,At.lantern.along,0),te=new Ne(T0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Xe,ao-.386,Ke,16),e.ceramicWhite);te.name="elena-unlit-globe",t.add(te);{const q=$(p,-.3,Ae+.3),N=$(p,-.3,-Ae-.3),H=N[0]-q[0],re=N[1]-q[1],we=Math.hypot(H,re),fe=[H/we,re/we];Yo(a,{p:q,d:fe,n:[fe[1],-fe[0]],len:we,H:w})}{const q=f0.gateway,N=q.opening[1],H=q.thickness/2,re=new W0;re.moveTo(-N-.16,0),re.lineTo(-N,0),re.lineTo(-N,q.archSpring),re.absellipse(0,q.archSpring,N,q.archCrown-q.archSpring,Math.PI,0,!0,0),re.lineTo(N,0),re.lineTo(N+.16,0),re.lineTo(N+.16,q.top-.13),re.quadraticCurveTo(0,q.top+.13,-N-.16,q.top-.13);const we=new J0(re,{depth:q.thickness,bevelEnabled:!1,curveSegments:24});we.rotateY(Math.atan2(wt.ax,wt.az));const[fe,me]=$(wt,-H,0);we.translate(fe,0,me),A.push(we);const ge=new W0,pe=q.top-.13;ge.moveTo(-.98,pe-.02),ge.quadraticCurveTo(0,pe+.27,.98,pe-.02),ge.lineTo(.98,pe+.065),ge.quadraticCurveTo(0,pe+.355,-.98,pe+.065);const Me=new J0(ge,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Pe,Ie]=$(wt,-.21,0);Me.rotateY(Math.atan2(wt.ax,wt.az)).translate(Pe,0,Ie),A.push(Me);for(const[b,T,_]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const W=_/2;Ce(a.ironB,wt,b-W,b+W,T-W,T+W,0,.004),Ce(a.rubber,wt,b-W+.011,b+W-.011,T-W+.011,T+W-.011,.004,.007),Ce(a.ironB,wt,b-.016,b+.016,T-.04,T+.04,.007,.009)}for(const b of q.points){const T=Ze(wt,b[0],b[1])[1],_=Math.sign(T),W=(se,xe,Le,Re,st,He,nt)=>Ce(se,wt,xe,Le,Math.min(Re*_,st*_),Math.max(Re*_,st*_),He,nt);W(a.stucco,-H,H,N+.15,Math.abs(T),0,q.height),W(a.painted,-H-.025,H+.025,N+.14,Math.abs(T),1.99,2.06);for(let se=0;se<=8;se++){const xe=-.9+.091*se,Le=se===0||se===8?.018:.009;W(a.ironG,xe-Le,xe+Le,N-.044,N-.016,.045,1.99)}for(const se of[.045,.26,1.01,1.78,1.96])W(a.ironG,-.92,-.15,N-.05,N,se,se+.032);for(const se of[.23,1.54])W(a.ironB,-.22,-.1,N-.06,N+.04,se,se+.07);const B=_>0?1.36:1.15;W(a.painted,.13,8.75,B,B+.18,0,_>0?2.78:1.88),W(a.painted,.13,8.75,B-.025,B+.205,1.87,1.94);const ie=_>0?2.55:1.02,K=_>0?1.62:1.07;W(a.timberDark,ie,ie+K,B-.03,B,.62,2.02);for(let se=0;se<28;se++)W(a.timber,ie,ie+K,B-.045,B-.03,.63+se*.049,.67+se*.049);W(a.painted,ie-.065,ie+K+.065,B-.22,B,.51,.6),W(a.terra,ie-.08,ie+K+.08,B-.24,B,.6,.635);for(let se=0;se<=12;se++){const xe=ie+K*se/12;W(a.ironG,xe-.011,xe+.011,B-.212,B-.19,.63,2.07)}for(const se of[.7,1.46,2.04]){W(a.ironG,ie,ie+K,B-.22,B-.18,se,se+.028);for(const xe of[ie,ie+K])W(a.ironG,xe-.012,xe+.012,B-.2,B,se,se+.028)}for(const se of[1.3,2.2,4.7,5.6,6.5,7.4])W(a.painted,se-.4,se+.4,.79,B,0,.31),W(a.coir,se-.36,se+.36,.84,B-.05,.31,.32);const[ae,oe]=$(wt,.16,_*1.01),[ce,ve]=$(wt,.16,_*2.38);u.push({p:[ae,oe],q:[ce,ve],n:[-wt.ax,-wt.az],top:2.42,base:1.65})}const le=Ua.walls.find(b=>b.id==="elena-north-corner-patio-wall");for(let b=0;b<2;b++){const T=le.points[b],_=le.points[b+1],W=Math.hypot(_[0]-T[0],_[1]-T[1]),B=[(_[0]-T[0])/W,(_[1]-T[1])/W],ie=[B[1],-B[0]],K={p:T,d:B,n:ie,H:le.height},ae=V0(K);ae(a.stucco,b===1?.012:-.12,W,-le.thickness,0,0,le.height),ae(a.painted,-.14,W+.14,-le.thickness-.03,.04,le.height,le.height+.065);const oe=(ce,ve=0)=>[T[0]+ce*B[0]+ve*ie[0],T[1]+ce*B[1]+ve*ie[1]];if(b)$n(a,ae,Wo.lamp.at,Wo.lamp.y-.33,n,K);else{const{centre:ce,y:ve,tileW:se,words:xe,gap:Le}=Wo.sign,[Re,st]=oe(ce-.04);i.push({x:Re,z:st,y:ve,nx:ie[0],nz:ie[1],text:xe.join(" "),w:xe.join("").length*se+2*Le});const He=le.doors[0],nt=Math.hypot(He.at[0]-T[0],He.at[1]-T[1]);for(let Mt=0;Mt<10;Mt++){const zt=nt+He.width*(Mt/10-.5);ae(a.timberDark,zt,zt+He.width/10-.003,0,.046,0,He.height)}ae(a.ironB,nt-.07,nt-.035,.04,.1,1.07,1.14)}for(const ce of Wo.climbers.filter(ve=>ve.segment===b))u.push({p:oe(ce.from),q:oe(ce.to),n:ie,top:ce.base+ce.height-.17,base:ce.base,stemAt:b===0?.36:void 0})}const M=Ot.doorWidth/2;Ce(a.painted,l,-2.5/2,Ot.wallWidth/2,-.09,.09,0,Ot.wallHeight+Ot.rise);for(const b of Ot.steps){Ce(a.painted,l,-b.width/2,b.width/2,b.front,b.back,0,b.top-.02);for(let T=0;T<6;T++){const _=b.width*(T/6-.5);Ce(a.terra,l,_,_+b.width/6-.004,b.front,b.back-.004,b.top-.02,b.top)}}for(let b=0;b<9;b++){const T=M*(2*b/9-1);Ce(a.timberDark,l,T,T+2*M/9-.003,-.115,-.086,Ot.rise,Ot.rise+Ot.doorHeight)}for(const b of[-M-Ot.frame.width,M])Ce(a.painted,l,b,b+Ot.frame.width,-.15,.1,0,2.36);Ce(a.painted,l,-.55,.55,-.19,.14,2.35,2.425),Ce(a.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const z=Ua.walls.find(b=>b.id==="cervantes-north-garden-wall-west"),[C,I]=z.points,F=dt(I,[C[0]-I[0],C[1]-I[1]]),j=Math.hypot(C[0]-I[0],C[1]-I[1]);Ce(a.painted,F,0,j,-.11,.11,0,z.height+je),Ce(a.painted,F,0,j,-.14,.14,z.height+je,z.height+je+.065);for(const b of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:$(F,b,-.13),q:$(F,b+2.12,-.13),n:[-F.cx,-F.cz],top:2.75,base:1.25});for(const b of[-.535,-.175])Ce(a.ironB,mt,-1.015,-.665,b-.175,b+.175,0,.004),Ce(o,mt,-1.004,-.676,b-.164,b+.164,.004,.006);A0.forEach((b,T)=>{const _=je*(T+1)/A0.length;Ce(a.painted,mt,b,A0[T+1]??Et,.02,.78,0,_-.005),Ce(o,mt,b-.016,b+.095,.01,.78,_-.043,_+.004)})}ji(a,e,t,i,u);const be=ht,De=6.05;Ce(a.stucco,be,Vt,Tt,-et-.3,-et,0,De),Ce(a.stucco,be,Vt,Tt,et,et+.3,0,De),Ce(a.painted,be,Vt,Tt,-et,et,Yt,Yt+.25),Ce(a.stucco,be,Vt,Tt,-et-.3,et+.3,De-.2,De),a.soffit.horizontal(kt(be,Vt,Tt,-et,et),Yt,!1),A.push(Y0(be,Vt-.3,et+.3,0,De,et-.1,je+1.48,.3)),A.push(Y0(be,Tt-.3,et+.3,0,De,1.1,je+1.73,.3));{const[q,N]=$(be,3.4,0);ja(a,be,3.4,Yt),r.push({x:q,y:Yt-.39,z:N}),n.push({x:q,y:Yt-.39,z:N,hanging:!0});const H=$(be,Vt-.3,-et-.3),re=$(be,Vt-.3,et+.3),we=re[0]-H[0],fe=re[1]-H[1],me=Math.hypot(we,fe),ge=[we/me,fe/me];Yo(a,{p:H,d:ge,n:[ge[1],-ge[0]],len:me,H:De});const pe=$(be,1.68,et-.01);i.push({x:pe[0],y:je+1.74,z:pe[1],nx:-be.cx,nz:-be.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Me of[-1,1]){const Pe=(Ie,le,M,z,C,I,F)=>Ce(Ie,be,le,M,Me*et-Math.max(Me*z,Me*C),Me*et-Math.min(Me*z,Me*C),je+I,je+F);Pe(a.painted,Vt,7.1,0,.045,0,.14),Pe(a.timberDark,2.24,3.96,0,.084,0,2.3),Pe(a.painted,2.18,4.02,0,.26,0,.095),Pe(a.terra,2.23,3.97,.08,.24,.095,.11);for(const Ie of[2.33,3.11]){Pe(a.timber,Ie,Ie+.76,.084,.11,.11,2.22);for(const[le,M]of[[.2,.86],[.97,2.13]])Pe(a.timberDark,Ie+.08,Ie+.68,.11,.132,le,M),Pe(a.timber,Ie+.11,Ie+.65,.132,.145,le+.035,M-.035)}for(const Ie of[3.02,3.16])Pe(a.ironB,Ie,Ie+.034,.11,.19,.92,.98);Pe(a.timberDark,5.13,5.91,0,.035,1,2.08);for(let Ie=0;Ie<18;Ie++)Pe(a.timber,5.16,5.88,.035,.056,1.04+.055*Ie,1.08+.055*Ie);Pe(a.terra,5.08,5.96,0,.13,.96,1)}}{const q=Xt.find(Ie=>Ie.id==="miguel-inner"),N=q.pts[q.pts.length-2],H=q.pts[q.pts.length-1],re=dt(N,[H[0]-N[0],H[1]-N[1]]),we=Math.hypot(H[0]-N[0],H[1]-N[1]);A.push(Y0(re,we-.6,2.6,0,3.6,.85,je+2,.35));for(const Ie of[-1,1]){const le=(C,I,F,j,b,T,_)=>Ce(C,ct,I,F,Ie>0?j:-b,Ie>0?b:-j,je+T,je+_);le(a.painted,-.36,_t-.94,1.27,1.55,0,3.4),le(a.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const C of[1.14,1.85]){for(const[I,F]of[[.12,.84],[.95,2.15]])le(a.timber,C,C+.65,1.18,1.2,I,F);le(a.ironB,C+.53,C+.58,1.13,1.19,.89,.95)}le(a.painted,1.03,2.63,1.03,1.265,0,.08);const M=$(ct,_t-1,Ie*.54),z=$(ct,_t-1,Ie*1.7);u.push({p:M,q:z,n:[-ct.ax,-ct.az],top:3.28,base:2.48})}a.soffit.horizontal(kt(ct,-.35,_t,-1.27,1.27),Yt,!1),Ce(a.painted,ct,-.35,_t,-1.4,1.4,Yt,Yt+.24);for(const Ie of[2.55,7.35])ja(a,ct,Ie,Yt);for(const Ie of[-1,1]){const le=1.27*Ie,M=Math.min(le,le-Ie*.05),z=Math.max(le,le-Ie*.05);Ce(a.timberDark,ct,6.35,7.26,M,z,je,je+2.14);for(let C=0;C<3;C++)Ce(a.timber,ct,6.43,7.18,M-.02,z+.02,je+.16+C*.63,je+.71+C*.63)}A.push(Y0(ct,_t-1.18,1.55,0,4,1.05,je+1.68,.24));const fe=$(re,we-.6,2.6),me=$(re,we-.6,-2.6),ge=me[0]-fe[0],pe=me[1]-fe[1],Me=Math.hypot(ge,pe),Pe=[ge/Me,pe/Me];Yo(a,{p:fe,d:Pe,n:[Pe[1],-Pe[0]],len:Me,H:3.6})}const at=(q,N)=>{const[H,re]=Ze(mt,q,N);return H>-.95&&H<4.3&&re<0},_e=(q,N)=>Js(v,q,N),pt=(q,N)=>Rt(Pt[1],q,N,.35)||Rt(Pt[2],q,N,.35)||Rt(Pt[3],q,N,.35)||Rt(Pt[0],q,N,.1);for(const q of Xt){let N=0;for(let H=0;H+1<q.pts.length;H++){const re=q.pts[H],we=q.pts[H+1],fe=Math.hypot(we[0]-re[0],we[1]-re[1]),me=[(we[0]-re[0])/fe,(we[1]-re[1])/fe];for(const ge of[-1,1]){const pe=[-me[1]*ge,me[0]*ge],Me=.3;let Pe=null,Ie=null;const le=z=>{if(Pe===null)return;const C=Pe,I=z,F=re[0]+me[0]*((C+I)/2)+pe[0]*(q.hw+.06),j=re[1]+me[1]*((C+I)/2)+pe[1]*(q.hw+.06),b=qn(F,j);if(q.id==="cervantes"&&ge>0&&(H===2||H===1&&C>fe-1.3)){Pe=null;return}if(q.id==="cervantes"&&H===2){const T=(W,B,ie)=>[re[0]+me[0]*W+pe[0]*B,ie,re[1]+me[1]*W+pe[1]*B],_=[C,...C<Et&&I>Et?[Et]:[],I];for(let W=1;W<_.length;W++){const B=_[W-1],ie=_[W],K=.18+je*Math.min(1,B/Et),ae=.18+je*Math.min(1,ie/Et),oe=ge>0?.75:.87,ce=1.62-oe;a.painted.quad(T(B,oe,K),T(B,ce,K),T(ie,ce,ae),T(ie,oe,ae)),a.painted.quad(T(B,oe,0),T(B,oe,K),T(ie,oe,ae),T(ie,oe,0)),a.painted.quad(T(ie,ce,0),T(ie,ce,ae),T(B,ce,K),T(B,ce,0))}Pe=null;return}a.painted.obox(F,j,me[0],me[1],I-C,.12,0,b+.2),Pe=null},M=z=>{if(Ie===null)return;const C=Ie,I=z;if(I-C>.5){const F=q.front+.13,j=re[0]+me[0]*((C+I)/2)+pe[0]*F,b=re[1]+me[1]*((C+I)/2)+pe[1]*F,T=q.id==="cervantes"&&$a(j,b)?na([a.stucco.idx,a.painted.idx]):void 0,_=1.85;a.stucco.obox(j,b,me[0],me[1],I-C,.26,-.02,_),a.painted.obox(j,b,me[0],me[1],I-C+.02,.32,_,_+.06),a.painted.obox(j,b,me[0],me[1],I-C,.2,_+.06,_+.12),T==null||T();const W=[re[0]+me[0]*C+pe[0]*q.front,re[1]+me[1]*C+pe[1]*q.front],B=[re[0]+me[0]*I+pe[0]*q.front,re[1]+me[1]*I+pe[1]*q.front];u.push({p:W,q:B,n:[-pe[0],-pe[1]],top:_+.1})}Ie=null};for(let z=0;z<fe;z+=Me){const C=z+Me/2,I=re[0]+me[0]*C+pe[0]*(q.hw+.06),F=re[1]+me[1]*C+pe[1]*(q.hw+.06);let j=!_e(I,F)&&!pt(I,F);for(const Re of Xt)Re!==q&&E0(Re,I,F).d<Re.hw+.1&&(j=!1);for(const Re of Pt)Rt(Re,I,F,.05)&&(j=!1);I>qe.x0&&I<qe.x1&&F>qe.z0&&F<qe.z1&&(j=!1);const b=q.id==="pool-link"||q.id==="elena-north"&&C<An+8.8,T=q.id==="cervantes"&&ge>0&&Math.abs(Ze(l,I,F)[0])<.72,_=q===Dn||q===ms&&(H>0||C>29.6||C<(ge>0?18.6:10)),W=q.id==="cervantes"&&ge<0&&at(I,F);(T||b||_||W)&&(j=!1);const B=q.id==="cervantes"&&$a(I,F);j&&!B&&Pe===null&&(Pe=z),(!j||B)&&le(z);const ie=re[0]+me[0]*C+pe[0]*(q.front+.15),K=re[1]+me[1]*C+pe[1]*(q.front+.15);let ae=!_e(ie,K)&&!pt(ie,K)&&!ss(ie,K,.3);for(const Re of Xt)Re!==q&&E0(Re,ie,K).d<Re.front+.05&&(ae=!1);Math.hypot(ie+145.08,K-52.69)<3.3&&(ae=!1),(_||W||b||q.id==="elena-north"&&ge>0&&C>33||q.id==="cervantes"&&ge>0&&N+C>12.5)&&(ae=!1),ae&&Ie===null&&(Ie=z),ae||M(z);const oe=(q.hw+.15+q.front)/2,ce=re[0]+me[0]*C+pe[0]*oe,ve=re[1]+me[1]*C+pe[1]*oe,[se,xe]=Ze(mt,ce,ve);!(se>-.8&&se<4.2&&xe<-.7&&xe>-3)&&j&&!_e(ce,ve)&&!ss(ce,ve,.1)&&Math.round(C/Me)%2===0&&d.push({x:ce,z:ve,nx:pe[0],nz:pe[1],width:q.front-q.hw-.2,lane:q.id,s:N+C})}le(fe),M(fe)}N+=fe}}a.painted.obox((qe.x0+qe.x1)/2,qe.z1+.1,1,0,qe.x1-qe.x0,.2,0,.5);const We=(q,N,H=!0,re="")=>{if(!q.vertexCount)return;const we=new Ne(q.build(),N);we.castShadow=H,we.receiveShadow=!0,we.name=re,t.add(we)};We(L,Ve({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),We(it,Ve({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:a0},surface:`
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
}`}),!1,"elena-pendant-glass"),We(s,Wn(),!0,"eva-whitewash"),We(a.stucco,e.stucco,!0,"stucco"),We(a.painted,e.painted,!0,"painted"),We(a.glass,e.glass,!1,"glass"),We(a.timber,e.timber,!0,"timber"),We(a.timberDark,e.timberDark,!0,"timberDark"),We(a.ironG,e.ironGreen,!0,"ironG"),We(a.ironB,e.ironBlack,!0,"ironB"),We(a.terra,e.terracotta,!0,"terra"),We(a.eaveClay,e.pot,!0,"eave-course"),We(a.roof,e.roof,!0,"roof"),We(a.soffit,e.painted,!1,"soffit"),We(a.lantern,e.lanternPane,!1,"lantern"),We(a.pane,e.lanternPane,!1,"lantern-panes");{const q=new Jo(.032,12,8);for(const N of r){const H=new Ne(q,e.bulb);H.position.set(N.x,N.y,N.z),H.scale.set(1,1.35,1),t.add(H)}}if(Qt.length){const q=new Ne(U0(Qt),e.ironBlack);q.castShadow=!0,q.receiveShadow=!0,q.name="lantern-iron",t.add(q)}if(zo.length){const q=new Ne(U0(zo),e.terracotta);q.castShadow=!0,q.receiveShadow=!0,q.name="tile-mouths",t.add(q)}We(o,e.junctionStone,!0,"elena-inserts"),We(a.ceramic,e.ceramicBlue,!1,"ceramic"),We(a.awning,e.awning,!0,"awnings"),We(a.shutterG,e.timberGreen,!0,"shutters-green"),We(a.coir,e.coir,!1,"doormats"),We(a.hose,e.hose,!0,"hose"),We(a.rubber,e.rubber,!1,"rubber");for(const[q,N]of A.entries()){const H=new Ne(N,q<2?e.painted:e.stucco);H.castShadow=!0,H.receiveShadow=!0,t.add(H)}{const[q,N]=$(ke,Gt/2,0),[H,re]=$(ht,Tt/2,0),we=me=>Math.min(Math.hypot(me[0]-q,me[1]-N),Math.hypot(me[0]-H,me[1]-re)),fe=oa.slice().sort((me,ge)=>we(me)-we(ge)).slice(0,24);Ee.uStains.value.forEach((me,ge)=>fe[ge]?me.set(fe[ge][0],fe[ge][1],fe[ge][2],fe[ge][3]):me.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:u,beds:d,signs:i,bulbs:r}}function ec(){return{stucco:Vs(),stuccoWarm:Vs(new Te(1,.97,.92),"stuccoWarm"),painted:ei(),glass:ni(),timber:Bo(new Te(.3,.15,.07),"timber"),timberDark:Bo(new Te(.16,.085,.045),"timberDark"),timberBench:Bo(new Te(.11,.07,.045),"timberBench"),ironGreen:es(new Te(.035,.085,.055),"ironGreen"),ironBlack:es(new Te(.018,.018,.02),"ironBlack"),terracotta:oi(),rubber:ai(),roof:si(),leaves:Ra("leaves",.72),bracts:Ra("bracts",.6),fronds:Ra("fronds",.5),bark:ts(),palmBark:ts(new Te(.24,.19,.13),"palmbark"),pot:ii(),ceramicBlue:fa(null,new Te(.55,.62,.78),"ceramicBlue"),ceramicWhite:fa(null,new Te(.8,.8,.76),"ceramicWhite"),coping:ci(),steel:fi(),poolTile:di(),awning:ri(),lantern:Bs(7),lanternPane:pi(),bulb:Bs(55),foliageCore:ui(),brass:li(),lawnLime:Ve({key:"elena-rim",surface:`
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
}`}),junctionStone:Ve({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Ve({key:"elena-turf",uniforms:{uPoolPlan:{value:Tn()}},surface:`
${Pn}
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
}`}),cushion:$0(new Te(.72,.68,.6),"cushion"),lounger:$0(new Te(.75,.74,.72),"loungerframe"),lifeRing:$0(new Te(.75,.12,.06),"lifering"),lifeRingWhite:$0(new Te(.8,.8,.78),"liferingw"),soil:$0(new Te(.12,.08,.05),"soil"),timberGreen:Bo(new Te(.035,.11,.06),"timberGreen"),coir:vi(),hose:$0(new Te(.03,.22,.06),"hose"),soilMound:mi()}}function tc(e,o,t){const{water:s,id:a}=o,r=new Fe,n=new Fe,u=new Fe;u.horizontal(s,Br);const d=s.map(([i,f],c)=>{const[v,h]=s[(c+s.length-1)%s.length],[p,w]=s[(c+1)%s.length],g=Math.hypot(w-h,p-v);return(m,x)=>[i+(w-h)*m/g,x,f-(p-v)*m/g]});let l=0;for(let i=0;i<s.length;i++){const f=(i+1)%s.length,c=d[i],v=d[f],h=l+Math.hypot(s[i][0]-s[f][0],s[i][1]-s[f][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[h,-.4],[h,0],[l,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<p.length;w++){const g=p[w-1],m=p[w];r.quadUV(c(...g),v(...g),v(...m),c(...m),[l,0],[h,0],[h,.03],[l,.03])}l=h}for(const[i,f,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[u,hi(o),"water"]]){const v=new Ne(i.build(),f);v.name=a+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function oc(e,o){const t=new Nt;t.name="pool-gardens";const s=[];for(const c of o)tc(t,c,e);const a=[],r=(c,v=.022)=>{const h=new dn(c.map(p=>new U(...p)));a.push(new pn(h,c.length*7,v,10,!1))},n=(c,v)=>{a.push(new Lt(.055,.07,.028,16).translate(c,.014,v))};function u(c,v,h){const[p,w]=h,g=v[0]-c[0],m=v[1]-c[1],x=Math.hypot(g,m);for(const S of[-1,1]){const[k,A]=S<0?c:v,P=p+g*S/2,y=w+m*S/2;n(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+y)/2],[P,.56,y],[P,-.96,y]]),s.push({x:k,z:A,r:.09})}for(const S of[-.12,-.44,-.76])a.push(new Po(x,.028,.1).rotateY(-Math.atan2(m,g)).translate(p,S,w))}for(const c of o)for(const v of c.ladders??[])u(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,h],forward:[p,w]}=c;for(const g of[-.35,.35]){const m=(S,k)=>[v+S*p-g*w,k,h+S*w+g*p],x=m(-.35,0);n(x[0],x[2]),r([x,m(-.35,.68),m(-.21,.86),m(.12,.8),m(.95,.39),m(1.11,.21),m(1.11,-.74)]),s.push({x:x[0],z:x[2],r:.08})}}for(const[c,v]of o.flatMap(h=>h.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),a.push(new Lt(.031,.068,.046,20).translate(c-.36,2.07,v)),a.push(new Lt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),s.push({x:c,z:v,r:.07});const d=[],l=[];for(const[c,v]of o.flatMap(h=>h.covers??[]))d.push(new Lt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Lt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(h=>h.drains??[])){const h=new Fe;h.box(c-.19,0,v-.19,c+.19,.006,v+.19),d.push(h.build()),l.push(new Lt(.15,.15,.006,48).translate(c,.009,v));for(const p of[.054,.079,.104,.129])a.push(new wo(p,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let p=0;p<4;p++)a.push(new Po(.27,.005,.008).rotateY(p*Math.PI/4).translate(c,.014,v));a.push(new Lt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[d,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const h=new Ne(U0(c),v);h.receiveShadow=!0,t.add(h)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[h,p]of v??[]){const w=Math.atan2(c[0]-h,c[1]-p);n(h,p),a.push(new Lt(.025,.031,1.23,12).translate(h,.615,p));const g=m=>m.translate(0,0,.104).rotateY(w).translate(h,.92,p);a.push(new Po(.042,.04,.21).rotateY(w).translate(h+.08*Math.sin(w),1.135,p+.08*Math.cos(w))),i.push(g(new wo(.287,.064,14,56)));for(let m=0;m<4;m++)f.push(g(new wo(.287,.066,14,6,.32).rotateZ(m*Math.PI/2-.16))),f.push(g(new wo(.351,.006,6,16,Math.PI/2).rotateZ(m*Math.PI/2)));s.push({x:h,z:p,r:.13})}for(const[c,v]of[[a,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const h=new Ne(U0(c),v);h.castShadow=h.receiveShadow=!0,t.add(h)}return{group:t,obstacles:s}}function ac(e){const{group:o,obstacles:t}=oc(e,[xa,ba]),s=new Fe,a=new Fe;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;a.box(n-.235,.048,.45,n+.235,.477,.454);for(let u=0;u<10;u++)s.box(n-.228,.062+.04*u,.454,n+.228,.09+.04*u,.472);a.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[s,e.painted],[a,e.ironBlack]]){const u=new Ne(r.build(),n);u.position.set(-171.28,0,19.6),u.rotation.y=40.1*Math.PI/180,u.castShadow=u.receiveShadow=!0,o.add(u)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function sc(e,o){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let d=1;d<n;d++)r.beginPath(),r.moveTo(d/n*512,0),r.lineTo(d/n*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let d=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(d,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,d+i/2,50,i-6),d+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=e.includes("MIGUEL"),l=512/e.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,f)=>{i!==" "&&(r.fillStyle=d?"#181923":"#fffced",r.fillRect(f*l+1,0,l-2,s),r.fillStyle=d?"#fffced":"#171827",r.fillText(i,(f+.5)*l,s*.54,l-5))})}const u=new fs(a);return u.colorSpace=fn,u.anisotropy=4,u}function mo(e,o=18){return new vn(e.map(([t,s])=>new gt(t,s)),o)}function nc(e,o){const t=new Nt;t.name="props";const s=[],a=[];for(const g of o.signs){const m=g.text.length<=3?.18:.22,x=new hn(g.w,m),S=fa(sc(g.text,g.w),new Te(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),k=new Ne(x,S);k.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),k.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(k)}const r=mo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=mo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=mo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=mo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=mo(l,32),f=i.getIndex().array,c=(l.length-1)*6,v=[],h=[];for(let g=0;g<f.length;g+=c){const m=g+c;v.push(...f.subarray(g,m-6)),h.push(...f.subarray(m-6,m))}i.setIndex(v.concat(h)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,h.length,1);const p=Ve({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${de.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ke.ox},${ke.oz}), vec2(${ke.cx},${ke.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.58,.70,patchiness + .054*south - .41*height);
      vec3 clay = vec3(.30,.086,.041) * (.72 + .42*patchiness + .12*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.15,.87,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),w=(g,m,x,S,k="none",A=!1,P=0)=>{const y=P?new Ne(i,[p,e.soil]):new Ne(A?u:S?r:n,A?e.ceramicBlue:e.pot);P&&!S&&y.scale.set(.66,.64,.66),y.position.set(g,m+(P?.012*(S?1:.7):.03),x);const E=new Ne(d,P?p:e.pot);E.position.set(g,m,x),E.scale.setScalar(S?1:.7),E.receiveShadow=!0,t.add(E),y.rotation.y=g*3.1,y.castShadow=!0,y.receiveShadow=!0,t.add(y);const R=S?.5:A?.55:.31;s.push({x:g,y:m+R+(P&&S?.47-P*.055:S?.45:.26),z:x,r:P&&S?.46:S?.48:.28,n:S?520:180,flower:k,hall:!!P}),a.push({x:g,z:x,r:S?.38:.25})};for(const g of[-1,1]){const[m,x]=$(ke,8.25,g);w(m,de,x,!0,"none",!1,g)}for(const[g,m]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[x,S]=$(ke,g,m);w(x,de,S,!1,"none",!1,Math.sign(m));for(let k=0;k<3;k++){const[A,P]=$(ke,g+.24*k,m);s.push({x:A,y:de+.81+k*.23+(m>0?.12:0),z:P,r:.34+.03*k,n:235,hall:!0})}}for(const[g,m,x]of[[1.78,-et+.35,!0],[1.68,et-.35,!0],[5.6,-et+.3,!1]]){const[S,k]=$(ht,g,m);w(S,je,k,x,"none",!x)}for(const g of[-1,1]){const[m,x]=$(ct,_t-1.72,g*.86);w(m,je,x,!1,"red")}for(const[g,m]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(g,0,m,!1,"red");{const g=new Fe,[m,x]=$(ht,5.75,et-.28),S=ht.ax,k=ht.az;for(let P=-2;P<=2;P++)g.obox(m+ht.cx*P*.082,x+ht.cz*P*.082,S,k,1.5,.074,.42,.46);for(const P of[.55,.67,.79])g.obox(m+ht.cx*.17,x+ht.cz*.17,S,k,1.5,.045,P,P+.105);for(const P of[-.65,.65])g.obox(m+S*P,x+k*P,S,k,.06,.4,0,.42),g.obox(m+S*P+ht.cx*.17,x+k*P+ht.cz*.17,S,k,.05,.05,.42,.9);const A=new Ne(g.build().translate(0,je,0),e.timberBench);A.castShadow=!0,A.receiveShadow=!0,t.add(A),a.push({x:m+S*.5,z:x+k*.5,r:.35},{x:m-S*.5,z:x-k*.5,r:.35})}return{group:t,balls:s,obstacles:a}}const rc=`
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
}`,ic=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function cc(e){const o=new Nt;o.name="motes";const t=[];for(const a of e){const r=new Float32Array(a.n*3),n=new Float32Array(a.n*4);for(let h=0;h<a.n;h++)n[h*4]=Math.random(),n[h*4+1]=Math.random(),n[h*4+2]=Math.random(),n[h*4+3]=Math.random();const u=new o0;u.setAttribute("position",new Ss(r,3)),u.setAttribute("aSeed",new Ss(n,4));const d=a.a1-a.a0,l=a.c1-a.c0,i=new us({vertexShader:rc,fragmentShader:ic,uniforms:{uTime:Ee.uTime,uSunColor:Ee.uSunColor,tShadow:{value:null},uShadowMat:{value:new Kt},uBoxMin:{value:new U(0,a.y0,0)},uBoxSize:{value:new U(d,a.y1-a.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:b1,depthWrite:!1,transparent:!0}),f=new y1(u,i);f.frustumCulled=!1;const[c,v]=$(a.f,a.a0,a.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new U(a.f.ax,0,a.f.az),new U(0,1,0),new U(a.f.cx,0,a.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(a,r)=>{const n=a.shadow.map;for(const u of t)u.uniforms.tShadow.value=n?n.texture:null,u.uniforms.uShadowMat.value.copy(a.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(a.shadow.bias)*1.5+3e-4,u.visible=!!n}}}async function lc(e,o,t){const s=new Nt;s.name="world";const a=ec(),r=()=>new Promise(G=>setTimeout(G,0));o(.05,"Laying the terracotta");const n=ti(bi(Mi)),u=new Ne(Di(Nn),n);u.receiveShadow=!0,u.name="ground",s.add(u);{const G=new o0,L=[[1,Gt,-Ae,.12],[At.level.rampLength,Gt,.12,Ae],[Gt,ft.a1,-ft.hw,ft.hw],[bt.a0,bt.a1+.3,-1.7,bt.hw]],Y=[],ue=[];for(const[Ge,$e,Ye,it]of L){const Xe=Y.length/3;for(const[Ke,te]of[[Ge,Ye],[$e,Ye],[$e,it],[Ge,it]]){const[be,De]=$(ke,Ke,te);Y.push(be,de,De)}ue.push(Xe,Xe+2,Xe+1,Xe,Xe+3,Xe+2)}if(G.setAttribute("position",new lt(Y,3)),G.setAttribute("normal",new lt(Y.map((Ge,$e)=>$e%3===1?1:0),3)),G.setAttribute("uv",new lt(new Array(Y.length/3*2).fill(0),2)),G.setIndex(ue),G.computeVertexNormals(),G.getAttribute("normal").getY(0)<0){for(let Ge=0;Ge<ue.length;Ge+=3)[ue[Ge+1],ue[Ge+2]]=[ue[Ge+2],ue[Ge+1]];G.setIndex(ue),G.computeVertexNormals()}const ye=new Ne(G,n);ye.receiveShadow=!0,s.add(ye)}await r();const d=new Fe,l=(G,L,Y,ue,Se,ye,Ge=ye)=>{const $e=(Ye,it,Xe)=>{const[Ke,te]=$(G,Ye,it);return[Ke,Xe,te]};d.quad($e(L,ue,ye),$e(L,Se,ye),$e(Y,Se,Ge),$e(Y,ue,Ge))},i=-1.075;l(mt,0,Et,i,.02,0,je);const[f,c]=$(mt,0,i),[v,h]=$(mt,Et,i),p=[-mt.cx,0,-mt.cz];d.tri(d.vertex([f,0,c],p,0,0),d.vertex([v,je,h],p,Et,je),d.vertex([v,0,h],p,Et,0)),A0.forEach((G,L)=>l(mt,G,A0[L+1]??Et,.02,.77,je*(L+1)/A0.length)),s.add(Wi(a,n)),s.add(Ci(a)),s.add(Ei(a,n)),s.add(Gi(a,t.foliageDensity)),l(mt,Et,wn,-1.12,1.12,je);const w=(G,L=!1)=>{const Y=Ge=>Ze(mt,...$(ht,Ge,G))[1],ue=L?Tt:(-1.12-Y(0))/(Y(1)-Y(0)),[Se,ye]=$(ht,ue,G);return[Se,je+(L?.001:0),ye]};d.quad(w(-et),w(et),w(et,!0),w(-et,!0)),l(jt,0,Be.end,-.64,Be.across[0],0,.5),Be.risers.forEach((G,L)=>l(jt,G+R0,Be.risers[L+1]??Be.end,Be.across[0],Be.across[1],.5*(L+1)/Be.risers.length)),s.add(Li(a));const g=Xt.find(G=>G.id==="miguel-inner");for(let G=1;G<g.pts.length;G++){const[L,Y]=g.pts[G-1],[ue,Se]=g.pts[G],ye=dt([L,Y],[ue-L,Se-Y]);l(ye,-.07,Math.hypot(ue-L,Se-Y)+.07,-1.15,1.15,je+5e-4*G)}const m=(G,L)=>{const[Y,ue]=$(ct,-.35,G);if(L)return[Y,je+.002,ue];const ye=(-1.5-Ze(xt,Y,ue)[1])/(ct.ax*xt.cx+ct.az*xt.cz);return[Y+ct.ax*ye,je,ue+ct.az*ye]};d.quad(m(-1.27,!0),m(1.27,!0),m(1.27,!1),m(-1.27,!1)),En.draw(d);const x=new Ne(d.build(),n);x.receiveShadow=!0,x.name="cervantes-upper-lane",s.add(x),o(.2,"Raising the walls");const S=Ji(a);S.signs.push(...H1),s.add(S.group),s.add(wi(a,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=ac(a);s.add(k.group);const A=nc(a,S);s.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],y=(G,L)=>{const[Y,ue]=Ze(ke,G,L);if(Y>=ft.a1-.34&&Y<=bt.a1&&Math.abs(ue)<bt.hw)return!1;const Se=Y>Gt-.55?1.15:Ae;let ye=Y>=-1.38&&Y<ft.a1-.34&&Math.abs(ue)<Se-.22;if(Ka(Y,ue,.22)&&(ye=!0),Y>=0&&Y<ft.a1&&Math.abs(ue)<Ae&&!ye)return!1;for(const _e of Xt){const pt=E0(_e,G,L);pt.d<=_e.hw-.05&&pt.s>=_e.walk[0]&&pt.s<=_e.walk[1]&&(ye=!0)}if(!ye)for(const _e of Pt)Rt(_e,G,L,-.22)&&(ye=!0);!ye&&G>qe.x0+.25&&G<qe.x1&&L>qe.z0+.25&&L<qe.z1-.25&&(ye=!0),!ye&&G>-137.65&&G<-119.7&&L>85.8&&L<99.3&&(ye=Xa(G,L)||G>-137.58+Math.max(0,L-89.43)*.45&&G<-121&&L>86.3&&L<98);const[Ge,$e]=Ze(Go,G,L);Ge>=-.56&&Ge<q0-.22&&Math.abs($e)<.31&&(ye=!0);const[Ye,it]=Ze(jt,G,L);if(Ye>=0&&Ye<Be.end&&(it<-.6||it>Be.across[1])&&Math.abs(it)<1.4||Ye>2.4&&Ye<3.7&&Math.abs(it)>.61&&Math.abs(it)<1.4||(ye=W1(G,L)||Gr(G,L)||Ds(G,L)||(U1(G,L)??ye),I1(G,L)||!ye&&!R1(G,L))||L>89&&L<101&&G<-134&&G>-140&&(h0(G,L,as)||P1(G,L,as)<.22))return!1;const[Xe,Ke]=Ze(ct,G,L);if(Xe>_t-1.39&&Xe<_t-.78&&Math.abs(Ke)>.8&&Math.abs(Ke)<1.8||Xe>-.78&&Xe<.1&&Math.abs(Ke)>.63&&Math.abs(Ke)<1.9)return!1;const[te,be]=Ze(wt,G,L);if(te>-1&&te<.4&&Math.abs(be)>.51&&Math.abs(be)<3.9)return!1;const[De,at]=Ze(ht,G,L);if(Math.abs(De-Tt+.15)<.36&&Math.abs(at)>.9&&Math.abs(at)<et+.3||De>Vt-.48&&De<Vt+.15&&Math.abs(at)>1.14&&Math.abs(at)<1.94||Nr(G,L,.38)||jr(G,L,.38))return!1;for(const _e of P)if(Math.hypot(G-_e.x,L-_e.z)<_e.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const E=Vi(a,S,t.foliageDensity,(G,L,Y)=>ss(G,L,Y),A.balls);s.add(E.group);const R=Si(E.group,a,t.foliageDensity);for(const G of E.obstacles)P.push(G);await r();const O=[];for(const G of S.lanterns.filter(L=>L.hanging)){const L=new M1(16761993,1.3,6.5,2);L.position.set(G.x,G.y-.9,G.z),L.castShadow=!1,s.add(L),O.push(L)}const ee=[];{const[G,L]=$(ke,Gt/2,0);ee.push([G,L,ke.ax,ke.az,Gt/2,Ae,ao,2.4]);const[Y,ue]=$(ht,(Tt+Vt)/2,0),[Se,ye]=$(ct,_t/2,0);ee.push([Se,ye,ct.ax,ct.az,_t/2,1.27,Yt,1.5]),ee.push([Y,ue,ht.ax,ht.az,(Tt-Vt)/2,et,Yt,2.2])}io("covered passages",ee.length,Ee.uCoverA.value.length),ee.forEach((G,L)=>{Ee.uCoverA.value[L].set(G[0],G[1],G[2],G[3]),Ee.uCoverB.value[L].set(G[4],G[5],G[6],G[7])});const X=ee.map(G=>({cx:G[0],cz:G[1],ax:G[2],az:G[3],halfLen:G[4]+1.2,halfWidth:G[5]+.2,height:G[6]+.2,density:.2}));{const G=ft.a0,L=bt.a1,[Y,ue]=$(ke,(G+L)/2,0);X.push({cx:Y,cz:ue,ax:ke.ax,az:ke.az,halfLen:(L-G)/2,halfWidth:ft.hw+.2,height:3.6,density:.18})}io("shaft air boxes",X.length,ut.air);const V=(G,L)=>{for(const Y of ee){const ue=G-Y[0],Se=L-Y[1],ye=ue*Y[2]+Se*Y[3],Ge=-ue*Y[3]+Se*Y[2];if(Math.abs(ye)<Y[4]&&Math.abs(Ge)<Y[5]+.1)return Math.min(1,(Y[4]-Math.abs(ye))/2)}return 0},Z=(G,L)=>{for(const Se of Fn.mats){const ye=G-Se.x,Ge=L-Se.z,$e=Math.cos(Se.angle),Ye=Math.sin(Se.angle);if(Math.abs($e*ye+Ye*Ge)<Se.along&&Math.abs(-Ye*ye+$e*Ge)<Se.across)return"pebble"}const[Y,ue]=Ze(ke,G,L);if(Ka(Y,ue)&&Math.abs(ue)>Ae)return"tile";if(Y>0&&Y<1.65&&ue>.12&&ue<Ae)return"rubber";for(const Se of Pt)if(Rt(Se,G,L)&&Se.kind===2)return"glaze";if(Ds(G,L)&&xn(G,L)[0]>=.15)return"tile";if(Xa(G,L)||L>85&&G>-139)return"deck";for(const Se of Xt)if(E0(Se,G,L).d<Se.hw&&Se.kind===2)return"glaze";return"tile"},J=cc([{f:ke,a0:.2,a1:Gt,c0:-Ae+.05,c1:Ae-.05,y0:de+.1,y1:ao-.1,n:1400},{f:ke,a0:Gt,a1:bt.a1,c0:-1.7,c1:bt.hw,y0:de+.1,y1:3.3,n:1600}]);s.add(J.group),e.add(s),o(1,"Ready");const ne=[...E.emitters,{x:Qa[0],z:Qa[1],kind:"pool"},{x:Za[0],z:Za[1],kind:"pool"}];return{group:s,sections:R,mats:a,arch:S,walkable:y,groundY:qn,surfaceAt:Z,coverAt:V,airs:X,lights:O,emitters:ne,motes:J}}class uc{constructor(o){Q(this,"x",0);Q(this,"z",0);Q(this,"yaw",0);Q(this,"pitch",0);Q(this,"eye",1.62);Q(this,"y",0);Q(this,"vx",0);Q(this,"vz",0);Q(this,"phase",0);Q(this,"crouchT",0);Q(this,"yawVel",0);Q(this,"dip",0);Q(this,"lastGround",0);Q(this,"onStep",null);Q(this,"speed",0);this.env=o}teleport(o,t,s,a,r){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=a*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,s){var x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const a=t.crouch?1:0;this.crouchT+=(a-this.crouchT)*Math.min(1,o*8);const r=t.crouch?.75:t.run?2.7:1.4,n=Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+d*t.move.x,f=u*t.move.y+l*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*r,h=f*r,p=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(h-this.vz)*Math.min(1,o*p);const w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<w;S++){const k=this.vx*o/w,A=this.vz*o/w,P=this.x+k,y=this.z+A;this.env.walkable(P,y)?(this.x=P,this.z=y):this.env.walkable(P,this.z)?(this.x=P,this.vz*=.5):this.env.walkable(this.x,y)?(this.z=y,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const m=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(m/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,s){const a=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/2.7),u=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(s*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*d,this.y+a+u+l-this.dip*r,this.z+f*d),o.rotation.order="YXZ";const c=Ba.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*r,-this.yaw,c)}}function on(e,o,t=!1){const s=Math.floor(e.sampleRate*o),a=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const n=a.getChannelData(r);let u=0,d=0,l=0;for(let i=0;i<s;i++){const f=Math.random()*2-1;t?(u=.99765*u+f*.099,d=.963*d+f*.2965,l=.57*l+f*1.0526,n[i]=(u+d+l+f*.1848)*.18):n[i]=f}}return a}function an(e,o,t){const s=Math.floor(e.sampleRate*o),a=e.createBuffer(2,s,e.sampleRate);for(let r=0;r<2;r++){const n=a.getChannelData(r);for(let u=0;u<s;u++){const d=u/e.sampleRate;n[u]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const u of t){const d=Math.floor((u+r*.0031)*e.sampleRate);d<s&&(n[d]+=.6*(1-u/o))}}return a}class fc{constructor(o){Q(this,"ctx",null);Q(this,"master");Q(this,"dry");Q(this,"wetIn");Q(this,"wetOut");Q(this,"passageSend");Q(this,"courtSend");Q(this,"noise");Q(this,"pink");Q(this,"cicadas",[]);Q(this,"pools");Q(this,"poolGain");Q(this,"poolPanner");Q(this,"outside");Q(this,"nextSong",0);Q(this,"nextVoice",0);Q(this,"birds");Q(this,"whistle");Q(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=on(t,3),this.pink=on(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const a=t.createDynamicsCompressor();a.threshold.value=-18,a.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(a).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=an(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=an(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,a=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=a,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=s,n}beds(){const o=this.ctx;{const a=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const d=o.createGain();d.gain.value=.009,u.connect(d).connect(n.gain),u.start(),a.connect(r).connect(n).connect(this.outside)}for(const[a,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const d=o.createGain();d.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(d.gain);const f=o.createGain();f.gain.value=420,l.connect(f).connect(u.frequency),l.start(),this.loop(this.pink,n).connect(u).connect(d).connect(this.panner(a,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const a of t)s.every(r=>Math.hypot(r.x-a.x,r.z-a.z)>12)&&s.push(a);for(const a of s.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const u=o.createGain();u.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,d.connect(l).connect(u.gain),d.start();const i=o.createGain();i.gain.value=0;const f=this.panner(a.x,3.5,a.z,2.5,1.4);r.connect(n).connect(u).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:a.x,z:a.z})}{const a=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const u=o.createGain();u.gain.value=300,n.connect(u).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),a.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,a=this.nextVoice;this.nextVoice=1-a;const r=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const u=this.panner(n.x,4.4,n.z,8,.65);u.connect(this.outside);const d=.91+Math.random()*.18;let l=s.currentTime+.04;const i=(f,c,v,h,p)=>{const w=s.createOscillator();w.setPeriodicWave(this.whistle);const g=f*(.9+Math.random()*.2);w.frequency.setValueAtTime(c*d,l),w.frequency.exponentialRampToValueAtTime(v*d,l+g*.32),w.frequency.exponentialRampToValueAtTime(h*d,l+g*.86),w.frequency.exponentialRampToValueAtTime(h*d*.92,l+g);const m=s.createGain();m.gain.setValueAtTime(0,l);const x=p*(2+Math.random()*.5);m.gain.linearRampToValueAtTime(x,l+.012),m.gain.exponentialRampToValueAtTime(x*.65,l+g*.62),m.gain.linearRampToValueAtTime(0,l+g),w.connect(m).connect(u),w.start(l),w.stop(l+g),l+=g+.008+Math.random()*.014};if(!a)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const a=this.ctx,r=a.currentTime,n=a.createBufferSource();n.buffer=this.noise;const u=a.createBiquadFilter(),d=a.createBiquadFilter(),l=a.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,f=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,f=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,f=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,f=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,f=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(u).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=a.createBufferSource();v.buffer=this.noise;const h=a.createGain();h.gain.setValueAtTime(0,r+c*.025),h.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),h.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(u),v.connect(h).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,s,a,r,n){if(!this.ctx)return;const u=this.ctx,d=u.listener,l=u.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(s,l,.05),d.forwardX.setTargetAtTime(Math.sin(a),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(a),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const h=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*h*h*(1-.6*r),l,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,s-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,s)}}const Hn=dt([-100.46,74.56],[45.08,-26.42]),hc=(e,o)=>$(Hn,e,o),Ac=(e,o)=>Ze(Hn,e,o),dc={x0:-125,x1:-46,z0:38,z1:154};function X0(e,o,t,s,a,r,n){const[u,d]=hc(s,a);return{id:e,label:o,photo:"IMG_"+t,x:u,z:d,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Xo=[X0("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),X0("E2A","Eva · pool gate",2504,.045,0,239.6,-12),X0("E2B","Eva · bench",2727,38.4,0,235,-20),X0("E2C","Teodoro · inland",2493,0,40,329.6,-15),X0("E2D","Eva · paving",2732,18.8,0,218,-45),X0("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Ko,sn]=Jn.find(e=>e.id==="jorge").points,pc=dt([Ko[0],Ko[1]],[sn[0]-Ko[0],sn[1]-Ko[1]]),vc=(e,o)=>$(pc,e,o),mc={x0:-140,x1:-15,z0:100,z1:198};function K0(e,o,t,s,a,r,n,u){const[d,l]=vc(s,a);return{id:e,label:o,photo:"IMG_"+t,x:d,z:l,yaw:r,pitch:n,fov:62,note:u}}const Zo=[K0("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),K0("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),K0("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),K0("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),K0("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),K0("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],gc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),wc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],xc={x0:-130,x1:49,z0:90,z1:245},Qo=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...wc,...gc],Je=e=>document.getElementById(e);function go(e,o){Je("loader-bar").style.width=Math.round(e*100)+"%",Je("loader-text").textContent=o}function is(e){const o=Je("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Je("loader").hidden=!0}const bc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function yc(e,o){if(Rt(Pt[1],e,o)||Rt(Pt[2],e,o))return"Calle Elena · covered walkway";if(Rt(Pt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>qe.x0&&e<qe.x1&&o>qe.z0&&o<qe.z1)return"North pool";let t="",s=9;for(const a of Xt){const r=E0(a,e,o).d;r<s&&(s=r,t=a.name)}return t}async function Mc(){var j;const e=tr(),o=Qo.find(b=>{var T;return b.id===((T=e.cam)==null?void 0:T.toUpperCase())}),t=Xo.find(b=>{var T;return b.id===((T=e.cam)==null?void 0:T.toUpperCase())}),s=Zo.find(b=>{var T;return b.id===((T=e.cam)==null?void 0:T.toUpperCase())}),a=t?Xo[0]:s?Zo[0]:o?Qo[0]:Ya[0];!t&&!o&&!s&&ki();{const b=new URLSearchParams(location.search);b.get("el")&&(oo.el=Number(b.get("el"))),b.get("az")&&(oo.az=Number(b.get("az")))}vo&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=Je("view"),n=new Hs(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:vo&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=Hs.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let u;try{u=new Mr(r,()=>n.value)}catch(b){is("WebGL 2 is required. "+b.message);return}if(!u.caps.webgl2||!u.caps.halfFloat){is("This browser lacks WebGL 2 with half-float render targets.");return}u.debug=e.debug;const d=u.renderer,l=new ls,i=new S1(62,16/9,.05,400);l.add(i),go(.05,"Lighting the sky");const f=new Er(d);l.add(f.dome);const c=new k1(16777215,1);c.castShadow=!0,l.add(c,c.target),u.sun=c;const v=new z1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let h=a.shafts??1;u.viewEV=a.ev??0;let p=qs(n.value.time);const w=()=>{p=qs(n.value.time),c.color.copy(p.colour),c.intensity=Ee.uSunIntensity.value,u.sunColor.copy(p.colour).multiplyScalar(Ee.uSunIntensity.value/7),u.shaftGain=(n.value.time==="golden"?3.45:1)*h,u.flare=n.value.time==="midday"?.5:1,zi(c,p.dir,F0[n.value.quality].shadowSize,t?dc:s?mc:o&&xc),d.shadowMap.needsUpdate=!0,f.refreshEnvironment(l);const b=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),T=Ee.uSunIntensity.value*Math.pow(b,.6)*.42*(1+.9*Ee.uSkyWarm.value);Ee.uGroundBounce.value.setRGB(p.colour.r*.4*T,p.colour.g*.26*T,p.colour.b*.17*T)},g=F0[n.value.quality];u.setQuality(g);const m=()=>Math.min(window.devicePixelRatio||1,2),x=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[b,T]=x();u.fit(b,T,e.w?1:m()),i.aspect=b/T,i.fov=b<T?78:62,i.updateProjectionMatrix()};S(),w(),go(.15,t?"Building Eva and Teodoro":s?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await bc();const k=t||s||o?null:Pi().catch(b=>(console.warn("Miguel banana unavailable",b),null)),A=t?(await Sa(async()=>{const{buildEva:b}=await import("./index-B6XzskPl.js");return{buildEva:b}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):s?(await Sa(async()=>{const{buildJorge:b}=await import("./index-sOP1zZVG.js");return{buildJorge:b}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Sa(async()=>{const{buildCoast:b}=await import("./index-DcHbu2Kp.js");return{buildCoast:b}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await lc(l,(b,T)=>go(.15+.7*b,T),g),P=await k;P&&((j=A.group.getObjectByName("W1"))==null||j.add(P)),u.setAirBoxes(A.airs),d.shadowMap.needsUpdate=!0;const y=new uc({walkable:A.walkable,groundY:A.groundY});function E(b=!1){var T;(T=A.sections)!=null&&T.update(y.x,y.z,b)&&(d.shadowMap.needsUpdate=!0)}const R=new fc(A.emitters);R.setEnabled(n.value.sound);const O=t??s??o??er(e.cam),ee=(b,T=!0)=>{y.teleport(b.x,b.z,b.yaw,b.pitch,b.y),E(!0);const _=b.time??"golden";T&&(u.viewEV=b.ev??0);const W=b.sunEl??NaN,B=b.sunAz??NaN,ie=T?b.warm??0:Ee.uSkyWarm.value,K=!(Object.is(z0.el,W)&&Object.is(z0.az,B))||ie!==Ee.uSkyWarm.value;if(Ee.uSkyWarm.value=ie,T&&(h=b.shafts??1,u.shaftGain=(n.value.time==="golden"?3.45:1)*h,z0.el=W,z0.az=B),T&&(!e.time&&n.value.time!==_||K)){e.time||(n.value.time=_),w();const oe=document.getElementById("s-time");oe&&(oe.value=_)}if(u.glareWorld=null,u.glareAmt=0,T&&b.glare){y.apply(i,0,0),i.updateMatrixWorld();const ce=new U(b.glare[0]*2-1,b.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();u.glareWorld=i.position.clone().addScaledVector(ce,11),u.glareAmt=b.glare[2]}const ae=Je("compare");ae.src="photos-ref/"+b.photo+".jpg"};ee(O??a,!!O),y.apply(i,0,0),go(.92,"Compiling shaders"),await d.compileAsync(l,i),go(1,"Ready"),Je("loader").hidden=!0;let X=e.autostart||!e.hud?"play":"title",Z=!!O&&(!e.hud||e.autostart)&&!e.hud;const J=new Set,ne={move:new gt,run:!1,crouch:!1,lookDX:0,lookDY:0};let G=!1,L=!1;const Y={id:-1,x:0,y:0,cx:0,cy:0},ue={id:-1,x:0,y:0};let Se=!1,ye=0,Ge=0;const $e=.0022,Ye=Je("hud"),it=Je("panel"),Xe=Je("title"),Ke=b=>{const T=Je("toast");T.textContent=b,T.classList.add("show"),clearTimeout(Ke.h),Ke.h=window.setTimeout(()=>T.classList.remove("show"),1800)},te=b=>{X=b,Xe.hidden=b!=="title",Ye.hidden=b==="title"||!e.hud,it.hidden=b!=="pause",b!=="play"&&document.pointerLockElement&&document.exitPointerLock()};te(X);const be=()=>{X==="play"&&n.value.sound&&R.start()};window.addEventListener("click",be),window.addEventListener("pointerdown",be),window.addEventListener("touchend",be,{passive:!0});const De=()=>{if(!(vo||!e.hud))try{const b=r.requestPointerLock();b&&typeof b.catch=="function"&&b.catch(()=>{})}catch{}};Je("explore").addEventListener("click",()=>{Z=!1,te("play"),De()});const at=()=>te("pause");Je("title-gear").addEventListener("click",at),Je("btn-pause").addEventListener("click",at),Je("panel-close").addEventListener("click",()=>te(Xe.hidden||X!=="title"?"play":"title")),Je("btn-resume").addEventListener("click",()=>{te("play"),De()}),Je("btn-restart").addEventListener("click",()=>{ee(a),te("play"),De(),Ke(t?"Back at the Eva lawn":s?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&X==="play"&&!vo&&te("pause")}),r.addEventListener("click",()=>{X==="play"&&!document.pointerLockElement&&De()}),window.addEventListener("keydown",b=>{var T,_;b.repeat||be(),J.add(b.code),b.code==="Escape"&&(X==="pause"?(te("play"),De()):X==="play"&&te("pause")),X==="play"&&(b.code==="KeyF"&&!b.shiftKey&&(n.set("flashlight",!n.value.flashlight),Ke(n.value.flashlight?"Torch on":"Torch off")),b.code==="KeyF"&&b.shiftKey&&((_=(T=document.documentElement).requestFullscreen)==null||_.call(T)),b.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Ke(n.value.bounce?"Bounced light on":"Bounced light off")),b.code==="KeyC"&&(G=!G),b.code==="KeyP"&&pe())}),window.addEventListener("keyup",b=>J.delete(b.code)),window.addEventListener("blur",()=>J.clear()),document.addEventListener("mousemove",b=>{X==="play"&&(document.pointerLockElement===r?(ne.lookDX+=b.movementX*$e,ne.lookDY+=b.movementY*$e):Se&&(ne.lookDX+=(b.clientX-ye)*$e*1.4,ne.lookDY+=(b.clientY-Ge)*$e*1.4,ye=b.clientX,Ge=b.clientY))}),r.addEventListener("mousedown",b=>{Se=!0,ye=b.clientX,Ge=b.clientY}),window.addEventListener("mouseup",()=>Se=!1);const _e=Je("stick"),pt=_e.querySelector("i");_e.addEventListener("touchstart",b=>{const T=b.changedTouches[0],_=_e.getBoundingClientRect();Y.id=T.identifier,Y.cx=_.left+_.width/2,Y.cy=_.top+_.height/2,Y.x=(T.clientX-Y.cx)/(_.width/2),Y.y=(T.clientY-Y.cy)/(_.height/2),b.preventDefault()},{passive:!1});const We=b=>{for(const T of Array.from(b.changedTouches))if(T.identifier===Y.id){const _=_e.getBoundingClientRect();let W=(T.clientX-Y.cx)/(_.width/2),B=(T.clientY-Y.cy)/(_.height/2);const ie=Math.hypot(W,B);ie>1&&(W/=ie,B/=ie),Y.x=W,Y.y=B,pt.style.transform="translate("+W*34+"px,"+B*34+"px)"}else T.identifier===ue.id&&(ne.lookDX+=(T.clientX-ue.x)*.0048,ne.lookDY+=(T.clientY-ue.y)*.0048,ue.x=T.clientX,ue.y=T.clientY);b.preventDefault()},q=b=>{for(const T of Array.from(b.changedTouches))T.identifier===Y.id&&(Y.id=-1,Y.x=Y.y=0,pt.style.transform=""),T.identifier===ue.id&&(ue.id=-1)};r.addEventListener("touchstart",b=>{if(X!=="play")return;const T=b.changedTouches[0];ue.id<0&&(ue.id=T.identifier,ue.x=T.clientX,ue.y=T.clientY),b.preventDefault()},{passive:!1}),window.addEventListener("touchmove",We,{passive:!1}),window.addEventListener("touchend",q),window.addEventListener("touchcancel",q),Je("btn-crouch").addEventListener("click",()=>G=!G),Je("btn-run").addEventListener("click",()=>{L=!L,Je("btn-run").classList.toggle("on",L)}),Je("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const N=[["exposure",b=>(b>=0?"+":"")+b.toFixed(1)+" EV"],["bodycam",b=>Math.round(b*100)+"%"],["motion",b=>Math.round(b*100)+"%"],["sharpness",b=>Math.round(b*100)+"%"]];for(const[b,T]of N){const _=Je("s-"+b),W=Je("o-"+b);_.value=String(n.value[b]),W.textContent=T(Number(_.value)),_.addEventListener("input",()=>{n.set(b,Number(_.value)),W.textContent=T(Number(_.value))})}const H=Je("s-quality"),re=()=>H.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.q===n.value.quality));re(),H.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const T=b.dataset.q;n.set("quality",T),u.setQuality(F0[T]),S(),w(),re(),Ke(F0[T].label)}));const we=Je("s-time");we.value=n.value.time,we.addEventListener("change",()=>{n.set("time",we.value),w()});const fe=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[b,T]of fe){const _=Je(b);_.checked=!!n.value[T],_.addEventListener("change",()=>n.set(T,_.checked))}n.on((b,T)=>{for(const[_,W]of fe)W===T&&(Je(_).checked=!!b[W]);T==="sound"&&(R.setEnabled(b.sound),b.sound&&R.start())});const me=Je("photo-views");for(const b of[...Ya,...Qo,...Zo,...Xo]){const T=document.createElement("button");T.innerHTML="<b>"+b.id+"</b>"+b.label,T.title=b.note+" ("+b.photo+")",T.addEventListener("click",()=>{if(Xo.includes(b)!==!!t||Qo.includes(b)!==!!o||Zo.includes(b)!==!!s){const _=new URL(location.href);_.searchParams.set("cam",b.id),location.assign(_);return}ee(b),te("play"),De()}),me.appendChild(T)}const ge=Je("t-compare");ge.addEventListener("change",()=>Je("compare").hidden=!ge.checked);const pe=()=>{u.render(l,i,{time:performance.now()/1e3,dt:1/60});const b=r.toDataURL("image/jpeg",.92),T=document.createElement("a"),_=new Date,W=B=>String(B).padStart(2,"0");T.download="villacana-"+_.getFullYear()+"-"+W(_.getMonth()+1)+"-"+W(_.getDate())+"T"+W(_.getHours())+"-"+W(_.getMinutes())+"-"+W(_.getSeconds())+".jpg",T.href=b,T.click(),Ke("Still saved")};Je("btn-save").addEventListener("click",pe),window.addEventListener("resize",S);let Me=performance.now(),Pe=0,Ie=0,le=0,M=0,z="",C=0;const I={camera:i,pipeline:u,scene:l,store:n,world:A,player:y,frames:0,fps:0,openPanel:at,goHero:ee};window.__pilot=I;const F=b=>{const T=Math.min(.1,(b-Me)/1e3);Me=b;const _=b/1e3;Ee.uTime.value=_;const W=n.value;if(Ee.uBounce.value+=((W.bounce?1:0)-Ee.uBounce.value)*Math.min(1,T*6),v.intensity=W.flashlight?14:0,X==="play"&&!Z){const B=ie=>J.has(ie)?1:0;ne.move.set(B("KeyD")-B("KeyA")+Y.x,B("KeyW")+B("ArrowUp")-B("KeyS")-B("ArrowDown")-Y.y),ne.lookDX+=(B("ArrowRight")-B("ArrowLeft"))*T*1.8,ne.run=J.has("ShiftLeft")||J.has("ShiftRight")||L||Math.hypot(Y.x,Y.y)>.95,ne.crouch=G,y.update(T,ne,W.motion)}else X==="title"&&(ne.lookDX=Math.sin(_*.15)*6e-4,ne.lookDY=0,ne.move.set(0,0),y.update(T,ne,W.motion));if(ne.lookDX=0,ne.lookDY=0,y.apply(i,Z?0:W.motion,_),E(),f.follow(i),R.update(i.position.x,i.position.y,i.position.z,y.yaw,A.coverAt(y.x,y.z),_),X==="play"&&e.hud){const B=t?"Eva · Teodoro · provisional":s?"Jorge · provisional":o?"Paseo · provisional":yc(y.x,y.z);B!==z&&(z=B,C=_,Je("place").textContent=B),Je("place").style.opacity=_-C<3.5?"1":"0"}A.motes.group.visible=W.shafts,A.motes.bind(c,u.height/(2*Math.tan(i.fov*Math.PI/360))),u.render(l,i,{time:_,dt:T}),Pe++,M++,le+=T,le>1&&(Ie=M/le,M=0,le=0),I.frames=Pe,I.fps=Math.round(Ie),requestAnimationFrame(F)};y.onStep=b=>R.step(A.surfaceAt(y.x,y.z),b,ne.crouch),requestAnimationFrame(F)}Mc().catch(e=>is(String(e&&e.message?e.message:e)));export{Fe as M,Hn as a,cc as b,pc as c,vc as d,kn as e,oc as f,ec as g,h0 as h,P1 as i,Ac as l,Qe as m,vs as p,rt as r,Ze as t,yt as x};
