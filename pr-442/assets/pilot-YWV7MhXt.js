const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-0-BfT9Bd.js","./asset-BlG5oQ1J.js","./paseo-details-Dkfw_Hb3.js","./smooth-path-0tYqsLrc.js","./middle_pool-BRBFQ4zd.js","./materials-B05WD0dz.js","./catalog-7nyaY0PX.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-CobQDYWF.js"])))=>i.map(i=>d[i]);
var ds=Object.defineProperty;var ps=(e,o,t)=>o in e?ds(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var X=(e,o,t)=>ps(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as qn,a as _e,g as _0,l as vs,m as A0,c as Lt,d as H1,n as Xt,e as ao,w as wt,f as d0,G as ms,h as l1,i as u1,j as Ot,k as At,o as O1,_ as gs}from"./middle_pool-BRBFQ4zd.js";import{V as Ct,C as ye,b as K,D as ws,R as E1,H as jo,B as Nt,F as Ke,O as xs,S as A1,M as Ie,c as q1,W as Rn,L as ro,d as st,e as Ft,U as f1,f as bs,g as ys,N as Ss,h as Ms,P as ks,i as zs,j as Ps,I as R1,k as Ds,l as Ts,m as Cs,n as Es,o as G1,p as Gn,q as In,r as As,s as qs,t as Ht,G as St,u as I1,v as Y1,a as Rs,w as L0,x as Gs,y as Is,z as _n,A as _s,E as Ln,J as Gt,K as eo,Q as h1,T as to,X as Fn,Y as Ls,Z as jn,_ as fo,$ as Fs,a0 as js,a1 as Ws,a2 as X1,a3 as Ns,a4 as Us,a5 as Vs,a6 as Bs,a7 as $s,a8 as Hs,a9 as Os}from"./asset-BlG5oQ1J.js";import{c as Dt,a as Wo,d as K1,b as Oo,e as t0,l as Z1,f as ho}from"./junction_lawns-CobQDYWF.js";function To(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Kt(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const r=t[n][0],f=t[n][1],h=t[a][0],c=t[a][1];f>o!=c>o&&e<(h-r)*(o-f)/(c-f)+r&&(s=!s)}return s}function Wn(e,o,t,s,n,a){const r=n-t,f=a-s,h=r*r+f*f;let c=h>0?((e-t)*r+(o-s)*f)/h:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(t+c*r),o-(s+c*f))}function Ys(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Wn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Xs(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function at(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Ue(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ie(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const io=(e,o,t)=>Math.max(o,Math.min(t,e)),mt={axis:qn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},je={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:_e.end,stoneFrom:_e.across[0]}},Q1={along:8*je.ramp.pitch-je.gate,across:2*je.ramp.pitch-(je.ramp.crossPhase+1.5*je.ramp.pitch)},me=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:J1,apron:Yo,lane:Xo}=mt,Nn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${J1.along.map(me)}));
  vec2 d = p - vec2(${J1.origin.map(me)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${me(mt.crossing)};
  pitch = apron ? ${me(Yo.pitch)} : ${me(Xo.pitch)};
  edge = (apron ? ${me(Yo.edge)} : ${me(Xo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${me(mt.slot)} : ${me(mt.crossing)}),
              w.y + (apron ? ${me(Yo.crossPhase)} : ${me(Xo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${me(mt.slot)}) < ${me(mt.slotHalfBand)}
      || abs(w.x-${me(mt.crossing)}) < ${me(mt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:en,ramp:Ks,porch:tn}=je,Zs=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${me(en.phase)},0.);
  vec2 landing = (p + vec2(${me(Q1.along)},${me(Q1.across)}))
                  * (${me(en.pitch)}/${me(Ks.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${me(tn.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${me(tn.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Qs=`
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
`,b0=at(mt.axis.origin,mt.axis.along),Ut=(e,o)=>Ue(b0,e,o),ft=(e,o)=>ie(b0,e,o),Un=30,Js=at(Dt.foot,[Dt.toward[0]-Dt.foot[0],Dt.toward[1]-Dt.foot[1]]),_1=e=>ie(Js,Un,-e),No=Ut(..._1(0))[0],F0=[[2,.85],[6.4,.95],[mt.slot,.57],[mt.crossing,.57],[No,.6]];function q0(e){for(let o=1;o<F0.length;o++){const[t,s]=F0[o-1],[n,a]=F0[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function ea(e,o){const[t,s]=Ut(e,o);return t>=2&&t<No&&Math.abs(s)<1.15?q0(t):void 0}function ta(e,o){const[t,s]=Ut(e,o);return t>=2.2&&t<No+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function d1(e,o){const[t,s]=Ut(e,o);return t<25.6&&Math.abs(s)<2.3}function oa(e,o){const[t,s]=Ut(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function na(e,o){const[t,s]=Ut(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function p1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const i0={x:-170.47,z:63.99,turn:-45,soil:.6},oo=93.6,O0=oo-Wo.end,Ge=-.27,Y0=-Wo.across[0],w0=Wo.risers.map(e=>oo-e),R0=71.7,Uo=123;function E0(e,o){return o<Y0?Ge*w0.filter(t=>e>t).length/w0.length:Ge*io((e-O0)/Wo.end,0,1)}function sa(e,o){const[t,s]=Ut(e,o);if(t>=R0&&t<=Uo&&Math.abs(s)<=.95)return E0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Ge}function aa(e,o){const[t,s]=Ut(e,o);return t>=64&&t<Uo-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function Ko(e,o){const[t,s]=ft(e,o);return{x:t,z:s}}const ra=[[26,-.45,1.5],[29.7,-.45,1.5]],s0=at(_0.center,_0.forward),Zt=(e,o)=>ie(s0,e,o),Vn=(e,o)=>Ue(s0,e,o),{beds:ia,openings:ca,doorway:Zo,paving:v1}=vs,m1=[...v1.sections,...ra],j0=m1.slice(1).flatMap(([e,o,t],s)=>{const[n,a,r]=m1[s];return n<e?[{a:n,b:e,l:a,r:o,t:r,s:t}]:[]});function on(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Vn(e,o),n=.23;if(t<-7.6||t>m1.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<_0.opening/2-n;const a=j0.find(f=>t<=f.b),r=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const Bn=ca.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=at(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),nt=at([...je.origin],[...je.along]),et=je.end,X0=[0,10,18,20.78,22.212226,23.61,29.5,et],xt=e=>-.88552083*Math.max(0,(e-29.5)/(et-29.5)),Bt=(e,o=0)=>ie(nt,e,o+xt(e)),Qo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(je.gate-je.ramp.end)/13.2];function Ve(e){const o=Math.max(1,X0.findIndex(t=>t>=e));return Qo[o-1]+(Qo[o]-Qo[o-1])*(e-X0[o-1])/(X0[o]-X0[o-1])}function Vo(e,o){const[t,s]=Ue(nt,e,o);return[t,s-xt(t)]}function la(e,o){const[t,s]=Vo(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=et&&Math.abs(s)<=1)return Ve(t)}function ua(e,o){const[t,s]=Vo(e,o);if(!(t<-.5||t>et||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>et-.45?.61:.77)}const fa=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>ie(nt,n,a)));function ha(e,o){const[t,s]=Ue(nt,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const da=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,r]=Bt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),pa=[{s:11.45,c:-2.34,y:2.29,nx:-nt.ax,nz:-nt.az},{s:26.68,c:1.04,y:2.03,nx:-nt.cx,nz:-nt.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,r]=ie(nt,e,o);return{x:a,y:t,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),K0={x0:-186,x1:-117,z0:10,z1:126},va={x0:-250,x1:-100,z0:-20,z1:140},ma=36.4552,ga=-5.05,[wa,xa]=Zt(-1.45,0),[ba,ya]=Zt(12,.14),g1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...da,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ko(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ko(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ko(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:wa,z:xa,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ba,z:ya,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Sa(e){if(!e)return null;const o=e.toUpperCase();return g1.find(t=>t.id===o)??null}const y0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},po={grain:.019,halo:.032,fringe:0,distort:.103},nn={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ma(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in y0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const $0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function vo(){const e=new ws(new Uint16Array(4),1,1,1);return e.format=E1,e.type=jo,e.needsUpdate=!0,e}const ke={uTime:{value:0},uSunDir:{value:new K(0,1,0)},uSunColor:{value:new ye(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ye(.8,.6,.4)},uSkyZenith:{value:new ye(.1,.2,.4)},uSkyMid:{value:new ye(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ye(1,.5,.2)},uSkyGround:{value:new ye(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:vo()},uProbeB:{value:vo()},uProbeC:{value:vo()},uProbeD:{value:vo()},uProbeOrigin:{value:new K(0,0,0)},uProbeSize:{value:new K(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Ct(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Ct(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Ct(0,0,-100,1))},uGroundBounce:{value:new ye(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Ct(0,0,0,0))},uSkyWarm:{value:0}},L1=new Nt;L1.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));L1.setAttribute("uv",new Ke([0,0,2,0,0,2],2));const ka="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",co=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,za=new xs(-1,1,1,-1,0,1),$n=new A1,F1=new Ie(L1,void 0);F1.frustumCulled=!1;$n.add(F1);function jt(e,o,t={}){return new q1({vertexShader:ka,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Wt(e,o,t){F1.material=o,e.setRenderTarget(t),e.render($n,za)}function $t(e,o,t={}){return new Rn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:jo,format:E1,minFilter:ro,magFilter:ro,depthBuffer:!1,generateMipmaps:!1,...t})}const Pa=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${co}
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
}`,Da=`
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
}`;class Ta{constructor(o,t){X(this,"rt");X(this,"tmp");X(this,"gtao");X(this,"blur");X(this,"frame",0);this.rt=$t(o,t,{type:f1}),this.tmp=$t(o,t,{type:f1}),this.gtao=jt(Pa,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ft},uProj:{value:new Ft},uRes:{value:new st(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=jt(Da,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new st(1/o,1/t)},uProjInv:{value:new Ft}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Wt(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),Wt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ca=`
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
}`,Ea=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Aa{constructor(o,t){X(this,"down",[]);X(this,"up",[]);X(this,"downMat");X(this,"upMat");X(this,"levels",5);this.downMat=jt(Ca,{tSrc:{value:null},uTexel:{value:new st},uClamp:{value:40}}),this.upMat=jt(Ea,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new st},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push($t(o/n,t/n)),this.up.push($t(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,r=s,f=n;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/f),Wt(o,this.downMat,this.down[u]),a=this.down[u].texture,r=this.down[u].width,f=this.down[u].height;let h=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=h,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,Wt(o,this.upMat,this.up[u]),h=this.up[u].texture,c=this.up[u].width,i=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const qa=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${co}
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
}`,Ra=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${co}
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
}`,Ga=`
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
}`;class Ia{constructor(o,t){X(this,"merged");X(this,"ldr");X(this,"fxaa");X(this,"merge");X(this,"comp");this.merged=$t(o,t,{generateMipmaps:!0,minFilter:bs}),this.ldr=$t(o,t,{type:f1}),this.fxaa=jt(Ga,{tSrc:{value:null},uRes:{value:new st(o,t)}}),this.merge=jt(qa,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new st(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Ct(0,0,0,0)},uGRes:{value:new st(o,t)}}),this.comp=jt(Ra,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new st(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:po.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:po.halo},uFringe:{value:po.fringe},uDistort:{value:po.distort},uAutoExp:{value:1},uSunUV:{value:new K},uSunCol:{value:new ye},uFlare:{value:1},uGlare:{value:new K},uWarm:ke.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,r,f,h,c){const i=this.merge.uniforms;i.tDepth.value=f??null,h&&(i.uNear.value=h.near,i.uFar.value=h.far),c&&i.uShaftRes.value.copy(c),i.tColor.value=t,i.tG.value=s,i.tAO.value=n,i.tShaft.value=a,i.tSSR.value=r,i.uAO.value=n?1:0,i.uShaft.value=a?1:0,i.uSSR.value=r?1:0,Wt(o,this.merge,this.merged)}finish(o,t,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Wt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Wt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const _a=`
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
}`;class La{constructor(){X(this,"a",$t(1,1));X(this,"b",$t(1,1));X(this,"mat");X(this,"first",1);this.mat=jt(_a,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new st(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,r){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=r,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(a,.1),f.uFirst.value=this.first,f.uSize.value.set(s,n),this.first=0,Wt(o,this.mat,this.b);const h=this.a;this.a=this.b,this.b=h}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ze={segments:24,rectangles:8,mats:4,air:4};function W0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function P0(e){return{value:Array.from({length:e},()=>new Ct(0,0,0,0))}}function mo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Fa(e){const o=mo(e,"section"),t=new Map;let s=0,n=0,a=0;for(const w of o.values()){t.set(w.id,mo(w.lanes,w.id+" lane")),mo(w.rectangles,w.id+" rectangle"),mo(w.mats,w.id+" mat");for(const m of w.lanes){if(m.pts.length<2)throw Error(`Empty lane ${w.id}/${m.id}`);s+=m.pts.length-1}n+=w.rectangles.length,a+=w.mats.length}W0("lane segments",s,Ze.segments),W0("rectangles",n,Ze.rectangles),W0("mats",a,Ze.mats);const r=P0(Ze.segments),f=P0(Ze.segments),h=P0(Ze.rectangles),c=P0(Ze.rectangles),i=P0(Ze.rectangles),u=P0(Ze.mats),l={value:new Ct(0,0,0,0)};let v=0,d=0,p=0;for(const w of o.values()){const m=t.get(w.id);for(const x of[...m.keys()].sort()){const k=m.get(x);let z=0;for(let b=1;b<k.pts.length;b++){const[y,P]=k.pts[b-1],[A,R]=k.pts[b],G=Math.hypot(A-y,R-P);if(!(G>0&&Number.isFinite(G)&&k.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${b-1}`);r.value[v].set(y,P,A,R),f.value[v++].set(k.hw,k.front,z,k.kind),z+=G}}for(const x of w.rectangles)h.value[d].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),c.value[d].set(x.a0,x.a1,x.c0,x.c1),i.value[d++].set(x.kind,x.y,0,0);for(const x of w.mats)u.value[p].set(x.x,x.z,x.along,x.angle),l.value.setComponent(p++,x.across)}function g(w,m,x){var z,b;const k=(b=(z=t.get(w))==null?void 0:z.get(m))==null?void 0:b.pts;if(!(k!=null&&k[x])||!k[x+1])throw Error(`Missing paving axis ${w}/${m}/${x}`);return{value:new Ct(...k[x],...k[x+1])}}return{segment:g,uniforms:{uLaneA:r,uLaneB:f,uRectA:h,uRectB:c,uRectC:i,uMatA:u,uMatAcross:l}}}const ja=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ze.air}]; uniform vec4 uAirB[${Ze.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${co}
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
  for (int i = 0; i < ${Ze.air}; i++) {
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
  for (int i = 0; i < ${Ze.air}; i++) {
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
}`;class Wa{constructor(o,t,s,n){X(this,"rt");X(this,"mat");X(this,"frame",0);X(this,"invVP",new Ft);W0("shaft air boxes",n.length,Ze.air),this.rt=$t(o,t);const a=Array.from({length:Ze.air},()=>new Ct),r=Array.from({length:Ze.air},()=>new Ct);n.forEach((f,h)=>{a[h].set(f.cx,f.cz,f.halfLen,f.halfWidth),r[h].set(f.ax,f.az,f.density,f.height)}),this.mat=jt(ja,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ft},uCam:{value:new K},uSunDir:{value:new K},uSunColor:{value:new ye},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,r){const f=n.shadow.map;if(!f)return!1;const h=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),h.tDepth.value=s,h.tShadow.value=f.texture,h.uShadowMat.value.copy(n.shadow.matrix),h.uCam.value.copy(t.position),h.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),h.uSunColor.value.copy(a),h.uFrame.value=this.frame++%32,h.uTime.value=performance.now()/1e3,h.uNear.value=t.near,h.uFar.value=t.far,h.uGain.value=r,h.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Wt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Na=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${co}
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
}`;class Ua{constructor(o,t,s){X(this,"rt");X(this,"mat");X(this,"frame",0);this.rt=$t(o,t),this.mat=jt(Na,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ft},uProjInv:{value:new Ft},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Wt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Va=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Ba{constructor(o,t){X(this,"renderer");X(this,"sceneRT");X(this,"width",2);X(this,"height",2);X(this,"preset",y0.balanced);X(this,"caps");X(this,"ao",null);X(this,"shafts",null);X(this,"ssr",null);X(this,"bloom");X(this,"exposure",new La);X(this,"comp");X(this,"debugMat",jt(Va,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));X(this,"airs",[]);X(this,"sun",null);X(this,"sunColor",new ye(1,1,1));X(this,"shaftGain",1);X(this,"flare",1);X(this,"glareWorld",null);X(this,"glareAmt",0);X(this,"glareV",new K);X(this,"hazeDensity",.03);X(this,"hazeScale",1.1);X(this,"preRender",[]);X(this,"debug",null);X(this,"fixedExposure",null);X(this,"viewEV",0);X(this,"sunUV",new K);X(this,"sunTmp",new K);X(this,"camera",null);X(this,"shaftResV",new st(1,1));this.settings=t;const s=new ys({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Ss,s.outputColorSpace=Ms,s.shadowMap.enabled=!0,s.shadowMap.type=ks,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=ke.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,r=t*s;const f=this.preset.maxPixels,h=Math.min(1,Math.sqrt(f/(a*r)))*n;a=Math.max(2,Math.round(a*h)),r=Math.max(2,Math.round(r*h)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var c,i,u,l;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(c=this.sceneRT)==null||c.dispose();const a=new zs(o,t);a.type=Ps,this.sceneRT=new Rn(o,t,{type:jo,format:E1,count:2,samples:n,minFilter:ro,magFilter:ro,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[v,d]=r(s.gtao==="half"?.5:1);this.ao=new Ta(v,d)}(u=this.shafts)==null||u.dispose();const[f,h]=r(s.rayScale);if(this.shafts=new Wa(f,h,s.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,s.ssr!=="off"){const[v,d]=r(s.ssr==="half"?.5:1);this.ssr=new Ua(v,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Aa(o,t),this.comp?this.comp.resize(o,t):this.comp=new Ia(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const l of this.preRender)l(n,o,t);this.camera=t,ke.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let c=null;this.ao&&a.ao&&(this.ao.render(n,t,r,h),c=this.ao.rt.texture);let i=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let u=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,f,r,h),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,f,h,c,i,u,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,Wt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new K(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),f=new K(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(f)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const u of this.preRender)u(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let h=null;this.ao&&n.ao&&(this.ao.render(s,t,a,f),h=this.ao.rt.texture);let c=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,r,a,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,f,h,c,i,a,t,this.shaftRes()),this.comp.merged.texture}}const Vt=Math.PI/180;function $a(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Vt,f=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Vt,h=(23.439-4e-7*n)*Vt,c=Math.asin(Math.sin(h)*Math.sin(f)),i=Math.atan2(Math.cos(h)*Math.sin(f),Math.cos(f)),l=((280.46061837+360.98564736629*n)%360+t)*Vt-i,v=o*Vt,d=Math.sin(v)*Math.sin(c)+Math.cos(v)*Math.cos(c)*Math.cos(l),p=Math.asin(d),g=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(v)-Math.tan(c)*Math.cos(v))+Math.PI;return{elevation:p/Vt,azimuth:(g/Vt%360+360)%360}}function Ha(e){const o=e.elevation*Vt,t=e.azimuth*Vt;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Oa(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Vt)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const Ya={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},G0={el:NaN,az:NaN},c0={el:NaN,az:NaN};function sn(e){const o=Ya[e],t=$a(new Date(o.when),ma,ga);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(c0.el)&&Number.isFinite(c0.az)&&(t.elevation=c0.el,t.azimuth=c0.az),Number.isFinite(G0.el)&&(t.elevation=G0.el),Number.isFinite(G0.az)&&(t.azimuth=G0.az);const s=Ha(t),n=new K(s[0],s[1],s[2]).normalize(),a=Oa(e==="golden"?Math.min(t.elevation,ke.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new ye(a[0],a[1],a[2]);return ke.uSunDir.value.copy(n),ke.uSunColor.value.copy(r),ke.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),ke.uSkyHorizon.value.setRGB(...o.horizon),ke.uSkyMid.value.setRGB(...o.mid),ke.uSkyZenith.value.setRGB(...o.zenith),ke.uSkyGlow.value.setRGB(...o.glow),ke.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:r}}const Xa=`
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
}`,Ka=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,an=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Xa}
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
}`;function rn(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?an:an.replace("layout(location = 1) out highp vec4 gNormal;","");return new q1({vertexShader:Ka,fragmentShader:s,defines:t,uniforms:{uSunDir:ke.uSunDir,uSunColor:ke.uSunColor,uSkyHorizon:ke.uSkyHorizon,uSkyMid:ke.uSkyMid,uSkyGain:e?ke.uSkyGain:{value:1},uExpTex:ke.uExpTex,uSkyZenith:ke.uSkyZenith,uSkyGlow:ke.uSkyGlow,uSkyGround:ke.uSkyGround,uSkyWarm:ke.uSkyWarm,uDisc:{value:60}},side:Es,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Za{constructor(o){X(this,"dome");X(this,"cubeRT");X(this,"cubeCam");X(this,"capScene",new A1);X(this,"pmrem");X(this,"envRT",null);this.renderer=o;const t=new R1(1,3);this.dome=new Ie(t,rn(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Ie(t,rn(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Ds(128,{type:jo,generateMipmaps:!1}),this.cubeCam=new Ts(.1,10,this.cubeRT),this.pmrem=new Cs(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Re{constructor(){X(this,"pos",[]);X(this,"nor",[]);X(this,"uv",[]);X(this,"idx",[]);X(this,"seeds",[]);X(this,"seed",0);X(this,"extra",{});X(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const h=this.extraSize[f],c=a&&a[f]?a[f]:new Array(h).fill(0);for(let i=0;i<h;i++)this.extra[f].push(c[i])}return r}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,r=0,f){const h=cn(o,t,n),c=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),u=this.vertex(o,h,a,r,f),l=this.vertex(t,h,a+c,r,f),v=this.vertex(s,h,a+c,r+i,f),d=this.vertex(n,h,a,r+i,f);this.tri(u,l,v),this.tri(u,v,d)}quadUV(o,t,s,n,a,r,f,h){const c=cn(o,t,n),i=this.vertex(o,c,a[0],a[1]),u=this.vertex(t,c,r[0],r[1]),l=this.vertex(s,c,f[0],f[1]),v=this.vertex(n,c,h[0],h[1]);this.tri(i,u,l),this.tri(i,l,v)}box(o,t,s,n,a,r){this.quad([o,t,r],[n,t,r],[n,a,r],[o,a,r],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,r],[n,t,s],[n,a,s],[n,a,r],r,t),this.quad([o,t,s],[o,t,r],[o,a,r],[o,a,s],-s,t),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,t,s],[n,t,s],[n,t,r],[o,t,r],o,s)}obox(o,t,s,n,a,r,f,h){const c=-n,i=s,u=a/2,l=r/2,v=(x,k)=>[o+s*x+c*k,t+n*x+i*k],d=v(-u,-l),p=v(u,-l),g=v(u,l),w=v(-u,l),m=(x,k)=>this.quad([x[0],f,x[1]],[k[0],f,k[1]],[k[0],h,k[1]],[x[0],h,x[1]],0,f);m(p,d),m(g,p),m(w,g),m(d,w),this.quad([d[0],h,d[1]],[w[0],h,w[1]],[g[0],h,g[1]],[p[0],h,p[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const r=[...o];for(const l of a)r.push(...l);const f=o.map(l=>new st(l[0],l[1])),h=a.map(l=>l.map(v=>new st(v[0],v[1]))),c=G1.triangulateShape(f,h),i=s?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const l of r){const v=n?n(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],t,l[1]],i,v[0],v[1])}for(const l of c){const v=r[l[0]],d=r[l[1]],p=r[l[2]];(d[0]-v[0])*(p[1]-v[1])-(d[1]-v[1])*(p[0]-v[0])<0===s?this.tri(u+l[0],u+l[1],u+l[2]):this.tri(u+l[0],u+l[2],u+l[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Nt;o.setAttribute("position",new Ke(this.pos,3)),o.setAttribute("normal",new Ke(this.nor,3)),o.setAttribute("uv",new Ke(this.uv,2)),o.setAttribute("aSeed",new Ke(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Ke(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Gn(this.idx,1):new In(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function cn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],f=t[1]-e[1],h=t[2]-e[2];let c=n*h-a*f,i=a*r-s*h,u=s*f-n*r;const l=Math.hypot(c,i,u)||1;return c/=l,i/=l,u/=l,[c,i,u]}const Qa=`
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
`,Ja=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,er=`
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
  iblIrradiance += vec3(8.2,8.5,7.6) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
  pSkyVis = mix( 1.0 - 0.8 * pCov, pSkyVis, pInside );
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
`;function Le(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new As({...o,clearcoat:1}):new qs(o);return t.shadowSide=Ht,t.onBeforeCompile=s=>{if(s.uniforms.uTime=ke.uTime,s.uniforms.uWind=ke.uWind,s.uniforms.uSunDir=ke.uSunDir,s.uniforms.uSunColor=ke.uSunColor,s.uniforms.uBounce=ke.uBounce,s.uniforms.uProbeOn=ke.uProbeOn,s.uniforms.uProbeA=ke.uProbeA,s.uniforms.uProbeB=ke.uProbeB,s.uniforms.uProbeC=ke.uProbeC,s.uniforms.uProbeD=ke.uProbeD,s.uniforms.uProbeOrigin=ke.uProbeOrigin,s.uniforms.uProbeSize=ke.uProbeSize,s.uniforms.uPcss=ke.uPcss,s.uniforms.uFlash=ke.uFlash,s.uniforms.uCoverA=ke.uCoverA,s.uniforms.uCoverB=ke.uCoverB,s.uniforms.uGroundBounce=ke.uGroundBounce,s.uniforms.uSkyWarm=ke.uSkyWarm,e.uniforms)for(const a of Object.keys(e.uniforms))s.uniforms[a]=e.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Ja}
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
 #endif`);let n=s.fragmentShader;n=n.replace("#include <common>",`#include <common>
${Qa}
${e.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`),n=n.replace("#include <lights_fragment_maps>",er),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function p0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}function be(e,o,t){const[s,n]=ft(e,o);return new K(s,t,n)}const rt=e=>[e.x,e.y,e.z];function $e(e,o,t,s,n=s,a=6){const r=t.clone().sub(o).normalize(),f=r.clone().cross(Math.abs(r.y)>.9?new K(1,0,0):new K(0,1,0)).normalize(),h=r.clone().cross(f),c=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/a)).addScaledVector(h,Math.sin(i*2*Math.PI/a));for(let i=0;i<a;i++){const u=c(i),l=c(i+1);if(a>=6&&s>=.01)for(const[v,d,p]of[[o,s,-1],[t,n,1]]){const g=rt(r.clone().multiplyScalar(p)),w=e.vertex(rt(v),g,0,0),m=x=>e.vertex(rt(v.clone().addScaledVector(x,d)),g,x.dot(f)*d,x.dot(h)*d);e.tri(w,m(p>0?u:l),m(p>0?l:u))}e.quad(rt(o.clone().addScaledVector(u,s)),rt(o.clone().addScaledVector(l,s)),rt(t.clone().addScaledVector(l,n)),rt(t.clone().addScaledVector(u,n)))}}const e0=(e,o,t)=>new K(o*Math.cos(e),t,o*Math.sin(e));function j1(e,o,t,s){function n(h,c,i){t(h,c,.005,.0015,3);const u=e()*.5;for(let l=0;l<11;l++){const v=l*2.4+c.x*.9,d=l%2===0||o>=.75,p=.06+e()*.085,g=.023+e()*.025,w=.035+e()*.086,m=.045+e()*.075,x=u+.18*e();d&&s(h.clone().lerp(c,l/10),v,p,g,w,m,x)}if(i&&e()<.34)for(let l=0;l<6;l++)s(c,l*1.047,.044,.03,.055+e()*.029,.025,i)}function a(h,c,i,u,l=0){for(let v=0;v<8;v++){const d=v*2.4+c,p=h.clone().add(e0(d,u*.58,i*(.34+e()*.31)));t(h,p,.017,.006,5);for(let g=0;g<5;g++){const w=d+g*.91-1.82,m=p.clone().add(e0(w,u*(.34+e()*.45),i*(.08+e()*.35)));n(p,m,l)}}}function r(h,c,i,u){t(h,c,.026,.017),t(c,i,.018,.009);for(let l=0;l<8;l++){const v=i.clone().lerp(c,e()**2),d=v.clone().add(e0(2.4*l,.19+e()*.24,e()*.45-.12));t(v,d,.009,.004,4);for(let p=0;p<4;p++)n(d,d.clone().add(e0(p*1.57,.12+e()*.15,e()*.43-.22)),u)}}function f(h,c,i){t(h,c,.133,.085,9);for(const u of i)t(c,u,.078,.051,9);for(let u=0;u<13;u++){const l=i[u%i.length],v=l.clone().add(e0(u*2.4,.23+e()*.23,.04+e()*.2)),d=v.clone().add(e0(u*2.4+.38,.39+e()*.64,.11+e()*.84));t(l,v,.042,.03),t(v,d,.03,.013);for(let p=0;p<12;p++){const g=d.clone().add(e0(p*2.4,.52,e()*.83-.31));t(d,g,.014,.004,4);for(let w=0;w<6;w++)n(g,g.clone().add(e0(w,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:f}}const ln=new K(0,1,0),go=(e,o,t)=>new K(o*Math.cos(e),t,o*Math.sin(e));function tr(e,o){const t=new St;t.name="W1-planting";let s=Ye(3090);const n=new Re,a=new Re,r=new Re;function f(g,w,m,x,k,z,b,y=2){const P=go(w+Math.PI/2,1,0),A=go(w,m,k);n.seed=b;const R=P.clone().multiplyScalar(8e-4);let G=[g.clone().sub(R),g,g.clone().add(R)];for(let V=1;V<=y;V++){const ue=V/y,de=g.clone().addScaledVector(A,ue).addScaledVector(ln,-z*ue*ue),se=x*(.035+.965*Math.sin(ue*Math.PI)**.64),te=de.clone().addScaledVector(ln,-.24*se),ve=[te.clone().addScaledVector(P,-se),de,te.clone().addScaledVector(P,se)];for(let C=0;C<2;C++)n.quadUV(rt(G[C]),rt(ve[C]),rt(ve[C+1]),rt(G[C+1]),[C/2,(V-1)/y],[C/2,ue],[(C+1)/2,ue],[(C+1)/2,(V-1)/y]);G=ve}}const{climber:h,shrub:c,tree:i}=j1(()=>s(),o,(g,w,m,x,k)=>$e(a,g,w,m,x,k),f);for(let g=11.82;g<25.6;g+=.245+s()*.1)c(be(g,-1.245,.678),g,.48+.22*s(),.235);s=Ye(4094428816);for(const[g,w,m]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=be(g,-1.76,.67);for(let k=-2;k<=2;k++){const z=x.clone().lerp(be(g+k*.38,-1.68,.69+w),.62),b=be(g+k*.43,-1.63+s()*.21,.67+w+s()*.37);h(x,z,b,m)}}s=Ye(3092);for(let g=-3;g<=3;g++)h(be(28.25,-1.76,.68),be(28.25+g*.18,-1.8,1.46),be(28.25+g*.41,-1.69,1.87+.17*s()),.91);s=Ye(3685289768);for(const g of[19.13,23.93,24.33]){const w=be(g,-1.36,1.43+s()*.35);$e(a,be(g+.09,-1.39,.67),w,.038,.023);for(let m=0;m<23;m++)f(w,m*2.4,.3+s()*.25,.058,.26+s()*.48,.14+m*.04,.735,8)}s=Ye(687629809);const u=be(7.5,-1.83,2.36);$e(r,be(7.26,-1.85,1.37),u,.165,.121,9);for(let g=0;g<17;g++){const w=g*2.4,m=u.clone().add(go(w,.48,.71-g*.056));$e(a,u,m,.026,.015);for(let x=-8;x<=8;x++)f(m,w+x*.123,.69-.003*x*x,.047,.75-g*.044,.25+s()*.31,.33+s()*.29,4)}s=Ye(2770714907);for(let g=6.57;g<8.82;g+=.31)c(be(g,-1.3,1.38),g,.19,.24,.81);s=Ye(724199201);const l=be(11.84,-1.54,1.31);$e(r,be(11.82,-1.54,.684),l,.14,.109,9);for(let g=0;g<19;g++){const w=g*2.4,m=.63+.15*s(),x=.95-.032*g;let k=l;for(let z=1;z<=20;z++){const b=z/20,y=l.clone().add(go(w,m*b,x*b-.38*b*b));if($e(a,k,y,.009,.007,3),z>=3)for(const P of[-1,1])f(y,w+P*1.12,.176*Math.sin(b*2.99),.011,.088,.045,.24);k=y}}s=Ye(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(be(g,-1.45,.68),g,.9+.47*s(),.42,g<13?.81:.91);s=Ye(1925033327);const v=be(13.43,2.26,2.57);i(be(13.75,2.33,0),v,[be(13.04,2.37,3.15),be(13.79,2.13,2.96),be(13.39,1.76,3.34)]);const d=Le({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=Ht;const p=new Ie(n.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[g,w,m]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const x=new Ie(w.build(),m);x.name=g,x.castShadow=x.receiveShadow=!0,t.add(x)}return t.userData.dispose=()=>{t.removeFromParent();for(const g of t.children)g instanceof Ie&&g.geometry.dispose();d.dispose()},t}const qo=at(ft(0,0),[22.77,45.73]),S0=(e,o=0)=>ie(qo,e,-o);function a0(e,o){const[t,s]=Ue(qo,e,o);return[t,-s]}const r0=e=>.85-.04*io((e-2)/42,0,1),Jt=[1.35,2.8],U0=Jt[0]-.38,Ro=e=>{const o=io((1.56-e)/.56,0,1);return Jt[0]-(Jt[0]-U0)*o*o},Hn=(e,o)=>Ve(e)-.39*io((o-1)/4.3,0,1);function or(e,o){const[t,s]=a0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Vo(e,o);if(n>=Ro(a)&&n<=Jt[1]&&a>=1&&a<=5.3)return Hn(n,a);if(n<=0&&Math.abs(a)<=1)return r0(t)}if(s<=1.85||Ut(e,o)[0]<=2&&t<2)return r0(t)}}function nr(e,o){const[t,s]=a0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[r,f]=Ut(e,o);return r<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[n,a]=Vo(e,o);return n<=.05&&Math.abs(a)<.76||n>Ro(a)+.2&&n<Jt[1]-.2&&a>.65&&a<5.05}const Yt=.5,v0=Lt.steps.end+.65;function sr(e,o){const t=[],s=([de,se],te)=>[de,te,se],n=(de,se,te)=>s(ie(e,de,se),te),a=(de,se,te)=>s(ie(o,de,se),te),r=Lt.steps.width/2,f=Lt.steps.risers[0],h=Lt.steps.end,c=A0.planter.ring,i=s(c[5],0),u=s(c[4],0),l=s(c[3],0),v=n(f,-r,0),d=n(h,-r,Yt),p=n(v0,-r,Yt),g=n(v0,r,Yt),w=a(_e.end,_e.across[1],Yt),m=a(_e.end,1.05,Yt),x=[-139.4,Yt,99.8],k=[-141.1,0,99.8],z=n(v0+1.6,-r,0),b=(de,se,te,ve)=>t.push([de,se,te],[de,te,ve]);b(v,d,x,i),t.push([i,x,u],[u,x,l]),t.push([l,x,m]),b(d,p,k,x),t.push([p,z,k],[k,m,x]);const y=s(Bt(et,-1),Ve(et)),P=34.18,A=s(Bt(P,-1),Ve(P)),R=s(Bt(P,-1.45),0);t.push([k,y,m],[k,R,y],[y,R,A]),b(l,m,w,a(.62,_e.across[1],0));const G=n(h,r,Yt),V=n(v0,1.6,0);b(d,G,g,p),b(p,g,n(v0+1.6,r,0),z),b(G,g,V,n(f,r,0)),t.push([g,V,n(v0+1.6,r,0)]);const ue=t.map(([de,se,te])=>{const ve=se[0]-de[0],C=se[2]-de[2],L=te[0]-de[0],ae=te[2]-de[2],pe=ve*ae-C*L,De=se[1]-de[1],Se=te[1]-de[1],Te=(C*Se-De*ae)/pe,ge=(De*L-ve*Se)/pe,D=Math.hypot(Te,1,ge),N=[Te/D,1/D,ge/D];return{a:de,b:se,c:te,dx:ve,dz:C,ex:L,ez:ae,det:pe,normal:N}});return{height(de,se){if(!(de<-146||de>-135||se<87||se>102))for(const{a:te,b:ve,c:C,dx:L,dz:ae,ex:pe,ez:De,det:Se}of ue){const Te=((de-te[0])*De-(se-te[2])*pe)/Se,ge=((se-te[2])*L-(de-te[0])*ae)/Se;if(Te>=-1e-8&&ge>=-1e-8&&Te+ge<=1+1e-8)return(1-Te-ge)*te[1]+Te*ve[1]+ge*C[1]}},draw(de){for(const{a:se,b:te,c:ve,det:C,normal:L}of ue){const ae=pe=>de.vertex(pe,L,pe[0],pe[2]);de.tri(ae(se),ae(C<0?te:ve),ae(C<0?ve:te))}}}}const un=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],ar=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],On=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],W1=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],N1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],U1=ar;function Bo(e){const[o,t,s,n]=Xs(e);return(a,r,f=0)=>{if(a<o-f||a>s+f||r<t-f||r>n+f)return!1;if(Kt(a,r,e))return!0;if(f>0){for(let h=0,c=e.length-1;h<e.length;c=h++)if(Wn(a,r,...e[c],...e[h])<f)return!0}return!1}}const rr=Bo(U1),ir=Bo(W1),cr=Bo(On),lr=Bo(N1);function w1(e,o){return cr(e,o)||lr(e,o)}function ur(){const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24;function s(r,f){o.beginPath();for(const[h,c]of r)o.lineTo(h,c);o.closePath(),o.fillStyle=f,o.fill()}function n(r,f){o.strokeStyle=f,o.lineWidth=r,o.stroke()}for(const[r,f,h,c,i]of[[0,-189,8,U1,On],[1024,-141,80,W1,N1]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-f*t,-h*t),o.lineJoin="round",!r){const u=H1.surfaces.find(l=>l.id==="north-pool-lawn");s(u.outline,"#004000");for(const l of H1.surfaces)if(l.finish==="crazy-paving"){l.outline&&s(l.outline,"#400000");for(const v of l.lines??[]){o.beginPath();for(const[d,p]of v)o.lineTo(d,p);n(l.width,"#400000")}}}s(i,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),s(c,"#ffff00"),n(.055,"#00ff00"),o.globalCompositeOperation="lighter";for(let u=0;u<8;u++)n(.72+u*.03,"#00000e");o.restore()}const a=new I1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=ro,a}const[Jo,fn]=Xt.gateway.points,Z0=at(Xt.lane.from,[Xt.lane.to[0]-Xt.lane.from[0],Xt.lane.to[1]-Xt.lane.from[1]]),no=at(Jo,[fn[0]-Jo[0],fn[1]-Jo[1]]),Yn=-Ue(no,Z0.ox,Z0.oz)[1]/(no.cx*Z0.ax+no.cz*Z0.az),ot=at(ie(Z0,Yn,0),[no.cx,no.cz]),tt=at(Dt.foot,[Dt.toward[0]-Dt.foot[0],Dt.toward[1]-Dt.foot[1]]),qe=.6,ut=Dt.end,u0=Dt.risers,{foot:e1,toward:hn}=Lt.steps,lo=at(e1,[hn[0]-e1[0],hn[1]-e1[1]]),Pt=at(ao.axis.origin,ao.axis.along),V1={id:"elena-south",name:"Calle Elena (south)",pts:[ao.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},yt=at(_e.foot,[_e.toward[0]-_e.foot[0],_e.toward[1]-_e.foot[1]]),Xn=sr(lo,yt),B1=15.8,N0=[-154.45,99.4],Go=ie(yt,B1,0),Xe=at(N0,[Go[0]-N0[0],Go[1]-N0[1]]),gt=Math.hypot(Go[0]-N0[0],Go[1]-N0[1]),Kn={id:"eva-west",name:"Calle Eva",pts:[V1.pts[3],_e.foot,ie(yt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Zn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],N0],hw:.85,front:2.3,walk:[0,99],kind:2},It=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xt.lane.from,Xt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},V1,Zn,Kn],Be=at(wt.frame.origin,wt.frame.along),vt=wt.frame.length,Ae=wt.frame.halfWidth,Ee=wt.level.rise,so=Ee+2.65,Co=.087,Io=.94,V0=.94,$1=wt.doors.map(e=>{const o=Math.max(e.along,wt.level.rampLength+V0+.26+e.width/2),t=e.width/2+.26+V0/2;return{...e,along:o,bays:[o-t,o+t]}});function x1(e,o,t=0){return Math.abs(o)<=Ae+Io-t&&$1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<V0/2-t))}const wo=d0.points.map(([e,o])=>Ue(Be,e,o)),Qe={a0:vt,a1:(wo[0][0]+wo[1][0])/2,hw:Math.abs(wo[0][1]-wo[1][1])/2},fr={a0:-1.6},it={a0:Qe.a1,a1:Qe.a1+5,hw:1.7,path:.95},Je=at([-170.75,68.45],[.3,.954]),zt=1.15,lt=7.4,Ne=1.45,Rt=qe+2.85,b1=[-176.66,20.09],y1=[-128.57,91.95],hr=-.16,Ce={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ct=[{id:"walk-apron",f:Be,a0:fr.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:Be,a0:0,a1:vt,c0:-Ae,c1:Ae,kind:2,y:Ee},{id:"walk-court",f:Be,a0:Qe.a0,a1:Qe.a1,c0:-Qe.hw,c1:Qe.hw,kind:2,y:Ee},{id:"miguel",f:Je,a0:0,a1:lt,c0:-Ne,c1:Ne,kind:2,y:qe},{id:"junction",f:at([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Be,a0:it.a0,a1:it.a1-.5,c0:-.95,c1:it.path,kind:1,y:Ee},{id:"miguel-return",f:Xe,a0:-.25,a1:gt,c0:-1.27,c1:1.27,kind:2,y:qe}];function dr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=wt.level;return o>t[0]?Math.min(1,e/s)*Ee:Ee*n.filter(a=>e>=a).length/n.length}function pr(e,o){return e<0?0:e>=_e.end?.5+(qe-.5)*Math.min(1,(e-_e.end)/(B1-_e.end)):o>=_e.across[0]&&o<=_e.across[1]?.5*_e.risers.filter(t=>e>=t).length/_e.risers.length:.5*e/_e.end}function Qn(e,o){const t=sa(e,o);if(t!==void 0)return t;const s=ea(e,o);if(s!==void 0)return s;const n=la(e,o);if(n!==void 0)return n;const a=or(e,o);if(a!==void 0)return a;const[r,f]=Ue(Be,e,o);if(r>=0&&r<=vt&&Math.abs(f)<=Ae)return dr(r,f);if(x1(r,f))return Ee+Co;if(r>vt&&r<=Qe.a1&&Math.abs(f)<=Qe.hw||r>Qe.a1&&r<=it.a1+.3&&Math.abs(f)<=it.hw+.3)return Ee;const[h,c]=Ue(lo,e,o);if(h>=0&&h<=Lt.steps.end&&Math.abs(c)<=Lt.steps.width/2)return Yt*Lt.steps.risers.filter(x=>h>=x).length/Lt.steps.count;const i=Xn.height(e,o);if(i!==void 0)return i;const[u,l]=Ue(tt,e,o);if(u>0&&Math.abs(l)<2.2)return u>=ut?qe:l>=Dt.across[0]?qe*u0.filter(x=>u>=x).length/u0.length:qe*u/ut;const[v,d]=Ue(yt,e,o);if(v>=0&&v<B1+1.1&&Math.abs(d)<1.1)return pr(v,d);const[p,g]=Ue(Xe,e,o);if(p>-.5&&p<=gt&&Math.abs(g)<1.4)return qe;const[w,m]=Ue(Je,e,o);return w>-1&&w<lt+1&&Math.abs(m)<2||f0(Zn,e,o).d<2?qe:0}function f0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],f=e.pts[a+1],h=f[0]-r[0],c=f[1]-r[1],i=Math.hypot(h,c);let u=((o-r[0])*h+(t-r[1])*c)/(i*i);u=Math.max(0,Math.min(1,u));const l=r[0]+h*u,v=r[1]+c*u,d=Math.hypot(o-l,t-v);d<s.d&&(s={d,s:n+u*i,side:Math.sign(h*(t-r[1])-c*(o-r[0]))}),n+=i}return s}function pt(e,o,t,s=0){const[n,a]=Ue(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function _t(e,o,t,s,n){return[ie(e,o,s),ie(e,t,s),ie(e,t,n),ie(e,o,n)]}function vr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],r=a[0]-n[0],f=a[1]-n[1],h=Math.hypot(r,f),c=r/h,i=f/h,u=-i*o,l=c*o,v=.02;if(t.push([[n[0]-c*v+u,n[1]-i*v+l],[a[0]+c*v+u,a[1]+i*v+l],[a[0]+c*v-u,a[1]+i*v-l],[n[0]-c*v-u,n[1]-i*v-l]]),s>0){const d=[];for(let p=0;p<16;p++){const g=p/16*Math.PI*2;d.push([n[0]+Math.cos(g)*o,n[1]+Math.sin(g)*o])}t.push(d)}}return t}function Tt(e,o,t,s){const n=o.map(([a,r,f])=>[a,s??r-t,f]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(n[a],n[r],o[r],o[a])}}function _o(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let u=1;u<=t;u++){const l=o[u-1],v=o[u];for(let d=0;d<4;d++){const p=(d+1)%4;e.quad(l[d],l[p],v[p],v[d])}}const[s,n,a,r]=o[0];e.quad(r,a,n,s);const[f,h,c,i]=o[t];e.quad(f,h,c,i)}function dn(e,o){_o(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function S1(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const r=[n,...a].map((u,l)=>{const v=u[0],d=u.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(u=u.slice(0,-1));const p=To(u);if(!p)throw Error("Empty wall contour");return p>0==(l===0)?u:[...u].reverse()}),f=([u,l],v)=>{const[d,p]=ie(o,u,v);return[d,l,p]},h=r.map(u=>u.map(([l,v])=>new st(l,v))),c=G1.triangulateShape(h[0],h.slice(1)),i=r.flat();for(const u of[-1,1]){const l=e.vertexCount,v=[o.cx*u,0,o.cz*u];for(const d of i)e.vertex(f(d,u<0?t:s),v,...d);for(const[d,p,g]of c)u>0?e.tri(l+d,l+p,l+g):e.tri(l+d,l+g,l+p)}for(const u of r)u.forEach((l,v)=>{const d=u[(v+1)%u.length];e.quad(f(l,t),f(d,t),f(d,s),f(l,s))})}const mr=()=>Le({key:"eva-mat",surface:`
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
}`}),gr=()=>Le({key:"eva-cover",surface:`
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
}`});function Jn(e,o,t){const s=Ye(2708),n=e(Le({key:"eva-leaf",params:{side:Ht},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new K(0,1,0),f=b=>b.toArray();function h(b,y,P,A=P*.65){const R=y.clone().sub(b).normalize(),G=R.clone().cross(Math.abs(R.y)>.96?new K(1,0,0):r).normalize(),V=R.clone().cross(G),ue=P>.036?8:3;let de=b.clone().addScaledVector(G,P),se=y.clone().addScaledVector(G,A);for(let te=1;te<=ue;te++){const ve=Math.PI*2*te/ue,C=G.clone().multiplyScalar(Math.cos(ve)).addScaledVector(V,Math.sin(ve)),L=b.clone().addScaledVector(C,P),ae=y.clone().addScaledVector(C,A);a.quad(f(de),f(L),f(ae),f(se)),P>.024&&(a.quad(f(b),f(L),f(L),f(de)),a.quad(f(y),f(se),f(se),f(ae))),de=L,se=ae}}function c(b,y,P,A,R,G=0){if(P<.001)return;const V=Math.cos(y),ue=Math.sin(y),de=b.clone().add(new K(V*P,A,ue*P)),se=b.clone().lerp(de,.49);se.y+=P*.21,n.seed=G+s();for(const te of[-1,1]){const ve=se.clone().add(new K(ue*R*te,-R*.38,-V*R*te)),C=b.clone().lerp(de,.81).add(new K(ue*R*te*.66,P*.08,-V*R*te*.66));n.quadUV(f(b),f(ve),f(C),f(de),[.5,0],[.5+te*.5,.48],[.5+te*.33,.81],[.5,1])}}function i(b,y,P,A=0){const R=s()*6;for(let G=0;G<P;G++){const V=y*(.51+.6*s());c(b,R+G*2.4,V,V*(s()*1.9-.96),V*(A?.43:.24),A)}}function u(b,y,P,A,R=0){const G=a.idx.length,V=n.idx.length;for(let ue=0;ue<A*(.55+t*.45);ue++){const de=ue*2.4,se=P*Math.sqrt(s()),te=b.clone().add(new K(Math.cos(de)*se,y*(.5+s()*.51),Math.sin(de)*se));h(b,te,.009,.003);for(let ve=1;ve<=3;ve++)i(b.clone().lerp(te,ve/3),.067+P*.13,6);R&&s()<.23&&i(te,.048,7,R)}b.x>U0-P-.12&&b.x<Jt[1]+P+.12&&b.z>1&&(a.idx.length=G,n.idx.length=V)}for(const[b,y]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=b;P<y;P+=.14)u(new K(P,Ve(P)+.05,1.31),.24+s()*.092,.111,9);for(let P=b+.51;P<y;P+=1.26+s()*.75)u(new K(P,Ve(P)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,y]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=b;P<y;P+=.26)u(new K(P,b>32?.66:Ve(b)+.26,b>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function l(b,y,P,A,R){const G=b.clone().add(new K(Math.cos(y)*P,P*(.31+s()),Math.sin(y)*P));if(b.x<22?G.z=Math.max(-1.14,G.z):G.z=Math.max(-3.19,Math.min(-2.28,G.z)),R>.035){const V=b.clone().lerp(G,.43);V.y-=.09*P,V.x+=.11*P*Math.sin(y),h(b,V,R,R*.83),h(V,G,R*.83,R*.64)}else h(b,G,R,R*.64);if(A)for(let V=0;V<3;V++)l(G,y+V*2.1+s(),P*.66,A-1,R*.56);else for(let V=0;V<4;V++)i(b.clone().lerp(G,.25*(V+1)),.263,9)}const v=new K(31.47,.82,-3.05),d=e(o.pot);for(let b=0;b<20;b++){const y=(P,A,R)=>[v.x+Math.cos(P*Math.PI/10)*A,R,v.z+Math.sin(P*Math.PI/10)*A];d.quad(y(b,.18,.82),y(b,.265,1.24),y(b+1,.265,1.24),y(b+1,.18,.82)),d.quad(y(b,.27,1.19),y(b,.27,1.26),y(b+1,.27,1.26),y(b+1,.27,1.19)),e(o.soil).quad(y(b,0,1.24),y(b+1,.27,1.24),y(b+1,.27,1.24),y(b,.27,1.24))}const p=new K(31.31,2.14,-2.91);h(v,p,.042);for(let b=0;b<8;b++)l(p,b*2.4,.23+.03*b,1,.018);u(new K(31.47,1.21,-3.05),.32,.21,14);const g=new K(17.34,.87,-1.31),w=new K(17.21,2.62,-1.21),m=new K(17.43,1.63,-1.26),x=[[g,.135],[g.clone().lerp(m,.68),.111],[m,.11],[m.clone().lerp(w,.22),.099],[w,.078]];for(let b=0;b<12;b++){let y=function(P,A){const[R,G]=x[P],V=A*Math.PI/6;return f(R.clone().add(new K(Math.cos(V)*G,0,Math.sin(V)*G)))};for(let P=1;P<x.length;P++)a.quad(y(P-1,b),y(P,b),y(P,b+1),y(P-1,b+1));a.quad(f(w),y(4,b+1),y(4,b+1),y(4,b))}for(const b of[-1,1]){const y=m.clone().lerp(w,b<0?.39:.68),P=y.clone().add(new K(b*.24,.32,.055)),A=P.clone().add(new K(b*.46,.43,.19));h(y,P,.069,.054),h(P,A,.057,.039),l(A,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)l(w,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)l(w,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const y=new K(8.97+s()*.77,.83,-2.98+s()*.5),P=y.clone().add(new K(s()*.48-.24,1.1+s(),s()*.54-.27));h(y,P,.094,.063);for(let A=0;A<9;A++){const R=.5+b*.82+A*Math.PI+.24*s(),G=P.clone().add(new K(Math.cos(R)*s()*.83,.32+s()*.76,Math.sin(R)*s()*.87));h(P,G,.03,.015);const V=.29+s()*.73,ue=.53+s()*.91,de=.213+s()*.14;n.seed=.18+s()*.77;const se=Math.cos(R),te=Math.sin(R);for(const ve of[-1,1]){let C=G,L=G.clone().add(new K(te*.005*ve,0,-se*.005*ve));for(let ae=1;ae<=9;ae++){const pe=ae/9,De=de*Math.pow(Math.sin(Math.PI*pe),.56),Se=.24*Math.sin(pe*Math.PI),Te=G.clone().add(new K(se*V*pe,ue*pe+Se,te*V*pe)),ge=Te.clone().add(new K(te*De*ve,-De*(.35+.27*Math.sin(pe*11+b)),-se*De*ve)),D=(ae-1)/9;if(ae===1||ae===9||(A+3*b+ae*2+ve)%13!==0)n.quadUV(f(C),f(Te),f(ge),f(L),[.5,D],[.5,pe],[.5+.5*ve,pe],[.5+.5*ve,D]);else{const N=L.clone().lerp(ge,.8);n.quadUV(f(C),f(Te),f(N),f(L),[.5,D],[.5,pe],[.5+.5*ve,pe],[.5+.5*ve,D])}C=Te,L=ge}}}}function k(b,y,P,A){const R=b.clone().lerp(y,.68);b.x>33&&R.set(34.25,2.86,-2.02),R.x-=.16,h(b,R,.032),h(R,y,.024);for(let G=0;G<6;G++){const V=.28+.12*G,ue=b.clone().lerp(R,V),de=G%2?1:-1,se=ue.clone().add(new K((.09+s()*.21)*de,.21+s()*.19,b.z>0?-.06:.06));for(let te=1;te<=3;te++){const ve=ue.clone().lerp(se,te/4),C=ve.clone().add(new K(de*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085));h(ve,C,.005,.002),i(C,.114,6),A&&G>2&&s()<.42&&i(C,.065,6,A)}h(ue,se,.009),i(se,.14,9),i(ue,.09,6)}for(const G of[-1,1]){let V=y;for(let ue=1;ue<=12;ue++){const de=y.clone().addScaledVector(P,ue*G/12);de.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+b.x)-.095*s(),h(V,de,.014);for(let se=0;se<6;se++){const te=de.clone().add(new K(s()*.38-.19,s()*.66-.36,s()*.36-.18));h(de,te,.004),i(te,.134,8),i(de.clone().lerp(te,.49),.113,5),A&&s()<.71&&i(te,.099,9,A)}V=de}}}for(const[b,y,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new K(b,Ve(b),y),new K(b,Ve(b)+2.06,y-.04),new K(b>27?.81:b===16.63?1.34:b===22?1.02:1.81,0,0),P);k(new K(28.87,.86,-1.22),new K(28.68,3.68,-1.19),new K(1.49,0,0),1),k(new K(33.73,.66,-2.05),new K(34.33,2.96,-.89),new K(0,0,1.32),1),k(new K(11.27,.77,-5.43),new K(11.24,2.67,-4.58),new K(0,0,1.68),1),k(new K(24.05,.63,1.69),new K(24.09,2.74,2.16),new K(0,0,1.23),1);for(let b=32.2;b<34.1;b+=.13){const y=new K(b,.68,-2.03);for(let P=0;P<13;P++)c(y,P*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const y=new K(b,Ve(16.3)+.295,-1.13);for(let P=0;P<9;P++)c(y,P*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const y=new K(b,.65,4.1);h(y,y.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)u(y.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const z=new K(17.86,3.17,3.82);h(new K(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const y=b*2.4,P=Math.cos(y),A=Math.sin(y);let R=z;for(let G=1;G<=17;G++){const V=G/17,ue=z.clone().add(new K(P*V*1.43,2.37*V-(1.1+b*.128)*V*V,A*V*1.43));h(R,ue,.013*(1-V*.8));for(const de of[-1,1])c(ue,y+de*1.24,.38*Math.sin(Math.PI*V)+.04,-.215*V,.032);R=ue}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new K(b,Ve(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let y=0;y<5;y++)u(new K(b,Ve(b)+.05,1.47+y*.125),.25+s()*.13,.092,7)}const[wr,xo]=j0,xr=`
  vec2 offsetMP=wp.xz-vec2(${me(s0.ox)},${me(s0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${me(s0.ax)},${me(s0.az)})),
               dot(offsetMP,vec2(${me(s0.cx)},${me(s0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${me(_0.paving.along[0])} && mp.x<${me(j0[0].a)} &&
       mp.y>=${me(_0.paving.across[0])} && mp.y<=${me(_0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${j0.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${me(e)} && mp.x<${me(o)}) bounds=mix(vec2(${me(t)},${me(n)}),vec2(${me(s)},${me(a)}),(mp.x-${me(e)})/${me(o-e)});`).join("")}
    bool apron=mp.x>=${me(Zo.along[0])} && mp.x<${me(Zo.along[1])} && mp.y<${me(Zo.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${me(v1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${me(xo.a)} && mp.x<${me(xo.b)})
        right=mix(${me(wr.s)},right,smoothstep(${me(xo.a)},${me(xo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${me(v1.columns)}*pitch/(right-bounds.x),mp.x-${me(j0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,br=new Ct(Be.ox,Be.oz,Be.ax,Be.az),es=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function pn(e=new ye(1,1,1),o="stucco"){return Le({key:o,uniforms:{uTint:{value:e},uWalkF:{value:br},uStains:ke.uStains},surface:es+`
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
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  // hand-rendered lime: big uneven undulations, trowel fans, mid bumps, micro pits; rough matte with smoother trowelled ridges
  float bumps = fbm2(q * 2.2 + 13.0);
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * rFine;
  float rMid2 = 1.0 - smoothstep(0.02, 0.05, fw);
  s.rough = clamp(0.97 - 0.16 * stroke - 0.1 * patchy + 0.06 * pits - 0.08 * trowel, 0.55, 1.0);
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035 - flake * 0.004 - foot * 0.002 * fine * rFine;
  return s;
}`})}function yr(){return Le({key:"painted",surface:es+`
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
}`})}const ts=`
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
vec3 elenaTile(vec2 p, out float rough, out float h, out float glaze){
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
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  return mix(col, vec3(0.38,0.31,0.24), grout * resolved(0.018));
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
`;function Sr(e){return Le({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ur()}},surface:ts+Nn+Qs+`
uniform vec4 uLaneA[${Ze.segments}]; uniform vec4 uLaneB[${Ze.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ze.rectangles}]; uniform vec4 uRectB[${Ze.rectangles}]; uniform vec4 uRectC[${Ze.rectangles}];
uniform vec4 uMatA[${Ze.mats}];
uniform sampler2D uPoolPlan;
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
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  vec3 plan = vec3(0.0);
  if (max(abs(local.x-0.5),abs(local.y-0.5)) < 0.5) {
    plan = texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
    if (wp.y < 0.05 && plan.r > 0.5) discard;
  }
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Ze.segments}; i++) {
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
  for (int i = 0; i < ${Ze.rectangles}; i++) {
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
    kind=eva.x<${me(je.ramp.end)} && eva.y>=${me(je.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${me(je.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${me(mt.miguelInset)};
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
    float pitch = upperEva ? ${me(je.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${me(mt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${me(mt.aggregate)} : 0.115;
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
    if (elena) c = elenaTile(lp, rough, h, glaze);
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
  for (int i = 0; i < ${Ze.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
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
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
  if (elena) {
    // Contact shadows beneath the two rows of pots and at the wall returns.
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    shade += 0.24 * smoothstep(1.42,1.65,abs(lp.y));
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
  }
  if (elena && glaze > 0.0) {
    // Broad reflection of the two bright openings on worn glaze. Project
    // the reflected eye ray into the passage frame, fading off the jambs.
    vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
    vec2 axis = uCoverA[0].zw;
    float da = dot(ray.xz,axis);
    float dc = dot(ray.xz,vec2(-axis.y,axis.x));
    float dist = (da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
    float off = lp.y + dc * dist;
    float blur = 0.4 + rough * dist;
    float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
    s.emissive += vec3(0.78,0.89,1.02) * light * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
  }
  ${xr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Mr(e="terracotta"){return Le({key:e,surface:ts+`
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
}`})}function kr(){return Le({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function zr(){return Le({key:"roof",surface:`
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
}`})}function bo(e=new ye(.28,.14,.07),o="timber"){return Le({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  s.albedo = c;
  s.rough = 0.48 + 0.2 * grain;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function M1(e,o){return Le({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Pr(){return Le({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Dr(){const e=Le({key:"awning",surface:`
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
}`});return e.side=Ht,e}function t1(e="leaves",o=.55){const t=Le({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Ht,t}function vn(e=new ye(.2,.15,.11),o="bark"){return Le({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Tr(){return Le({key:"pot",surface:`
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
}`})}function Lo(e=null,o=new ye(.78,.78,.74),t="ceramic"){return Le({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Cr(){return Le({key:"coping",surface:`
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
}`})}function Er(){return Le({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Ar(){return Le({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function qr(){return Le({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Rr(){return Le({key:"water",physical:!0,surface:`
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
  bool middle = p.y > 82.0;
  float dc = length(p - (middle ? vec2(-128.57,91.95) : vec2(-176.66,20.09)));
  // deep end around the centre of the clover, shallow toward the rim and the north steps
  float depth = 1.78 - 0.88 * smoothstep(0.5, 5.5, dc);
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  vec2 flight = fp - vec2(-179.26,17.59);
  vec2 bend = fp - vec2(-124.56,89.45);
  float run = middle ? 2.14-length(bend) : dot(flight,vec2(0.44,0.898));
  float span = middle ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(0.898,-0.44))));
  float steps = span * step(-0.12,run) * step(run,1.14);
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
}`})}function Gr(){return Le({key:"pooltile",physical:!0,surface:`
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
}`})}function mn(e=6){return Le({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ir(){const e=Le({key:"lanternpane",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Ht,e}function D0(e,o){return Le({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function _r(){return Le({key:"coir",surface:`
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
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function Lr(){return Le({key:"soilmound",surface:`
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
}`})}function Fr(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),_o(o(s),Array.from({length:25},(i,u)=>{const l=-5.22+u*.052,v=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,v,l],[11.36,v,l],[11.36,2.69,l]]}));for(let i=0;i<12;i++){const u=-5.074+i*.079;t(a,11.51,11.55,u,u+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(s,11.65,11.78,i-.63,i+.63,4,5.92),t(a,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let u=0;u<24;u++)t(a,11.592,11.633,i-.48,i+.48,4.11+u*.066,4.161+u*.066);t(s,11.55,11.79,i-.66,i+.66,5.73,5.85)}function r(i,u,l,v,d,p,g){const w=i-l/2,m=i+l/2,x=(b,y,P,A,R,G,V)=>t(b,y,P,u+(p>0?A:-R),u+(p>0?R:-A),v+G,v+V),k=g==="gate";k||x(e.glass,w,m,0,.035,0,d);for(const b of[w-.06,m])x(s,b,b+.06,-.012,k?.11:.122,-.04,d+.065);if(x(s,w-.09,m+.09,0,.11,d,d+.085),x(e.terracotta,w-.08,m+.08,0,.14,-.04,0),g==="grille"){for(let b=w;b<=m;b+=.106)x(n,b,b+.016,.118,.134,0,d);for(const b of[0,.19,d*.53,d-.18,d-.025])x(n,w,m,.104,.126,b,b+.024);for(const b of[w,m-.032])x(n,b,b+.032,.035,.14,0,d);x(a,i-.024,i+.024,.034,.06,0,d);return}const z=Math.ceil(l/.088);for(let b=0;b<z;b++){const y=w+b*l/z;x(b%5===1?e.timberBench:a,y,y+l/z-.003,.034,.063,.01,d)}for(const b of[w,i-.024,m-.048])x(a,b,b+.048,.06,.081,0,d);if(k){for(const b of[.01,d-.13])x(a,w,m,.064,.085,b,b+.112);x(e.brass,m-.14,m-.084,.064,.108,.89,1.04),x(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let b=.07;b<d-.06;b+=.06)x(a,w+.04,m-.04,.061,.09,b,b+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,u,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(i,u,l,1.58,1.55,1,"grille");for(const[i,u,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(i,u,l,4.19,1.56,1,"shutter");for(const[i,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(i,u,1.38,4.05,1.63,-1,"shutter");for(const[i,u,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,i,u,l-.22,l+.108,6.18,6.36),t(s,i,u,l-.16,l+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(a,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const u=i<31;t(s,u?i-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,u?i:32,u?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(s,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}_o(o(s),Array.from({length:43},(i,u)=>{const l=Math.cos(Math.PI*(1-u/42)),v=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[v,d,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,d,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(s,i,i+.06,.875,1.035,.42,.998);for(const[i,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,i,u,.947,1.08,.41,.91),t(s,i,u,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const u of[-1.44,-1.226])t(n,i,i+.02,u,u+.02,2.58,2.89);const f=M1(new ye(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const h=gr();h.name="cast-lid";const c=o(h);for(let i=0;i<48;i++){let u=function(d,p){const g=29.99+Math.cos(d)*.192;return[g,Ve(g)+p,-.63+Math.sin(d)*.192]};const l=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const d of[1,-1]){const p=d>0?.004:-.01,g=[0,d,0],w=c.vertex([29.99,Ve(29.99)+p,-.63],g,0,0),m=x=>c.vertex(u(x,p),g,.192*Math.cos(x),.192*Math.sin(x));c.tri(w,m(d>0?v:l),m(d>0?l:v))}c.quad(u(l,-.01),u(l,.004),u(v,.004),u(v,-.01))}for(const[i,u,l]of[[0,9.79,-1.06],[0,U0,1.06],[Jt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<u;v+=.54){const d=Math.min(u,v+.54);t(s,v,d,l-.06,l+.06,.21,Ve(v)+.114),t(s,v,d,l-.049,l+.049,Ve(v)+.112,Ve(v)+.124)}for(const i of[.45,26.08]){const u=Ve(i);for(let l=0;l<57;l++)t(f,i-.055,i+.055,-1+l*.035,-.982+l*.035,u-.004,u+.007);for(const l of[i-.066,i+.055])t(f,l,l+.011,-1,1,u-.008,u+.008)}for(const[i,u,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=Ve(i)+(i<4?.075:.007);t(f,i-l/2,i+l/2,u-l*.42,u+l*.42,v-.03,v),t(f,i-l*.46,i+l*.46,u-l*.38,u+l*.38,v,v+.004);for(let d=-5;d<=5;d++){const p=i+d*l*.075;t(f,p-.004,p+.004,u-l*.34,u+l*.34,v+.004,v+.006)}}for(const[i,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=Ve(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,u-.065,u+.065,l,l+v),t(e.lanternPane,i-.11,i+.11,u-.11,u+.11,l+v-.16,l+v+.042),t(n,i-.133,i+.133,u-.133,u+.133,l+v+.04,l+v+.086),v>1){for(let d=0;d<9;d++){const p=.18-.017*d;t(n,i-p,i+p,u-p,u+p,l+v+.086+d*.02,l+v+.106+d*.02)}t(e.steel,i-.16,i+.16,u-.02,u+.086,l+2.28,l+2.39)}}}const os=()=>Le({key:"eva-pressed-clay",surface:Zs+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${me(je.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${me(je.face.porch)};
  bool tread=face==${me(je.face.tread)};
  float approach=smoothstep(${me(je.blendStart)},${me(je.end)},uv.x);
  float pitch=(porch||tread)?${me(je.porch.pitch)}:${me(je.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${me(je.porch.halfJoint)}:mix(${me(je.clay.halfJoint)},${me(je.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${me(je.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ns=()=>Le({key:"eva-lime",surface:`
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
}`}),ss=()=>Le({key:"eva-earth",surface:`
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
}`});function jr(e,o=1,t=!0){const s=new St;s.name="W2",s.position.set(nt.ox,0,nt.oz),s.rotation.y=Math.atan2(-nt.az,nt.ax);const n=os(),a=ns(),r=ss(),f=new Map;function h(y){return f.has(y)||f.set(y,new Re),f.get(y)}function c(y,P,A,R,G,V,ue){h(y).box(P,V,R,A,ue,G)}function i(y,P,A,R,G,V=0,ue=!1){const de=[P,...X0.filter(te=>te>P&&te<A),A];function se(te,ve){return[te,Ve(te)+V,ve+(ue?xt(te):0)]}for(let te=1;te<de.length;te++){const ve=de[te-1],C=de[te];h(y).quadUV(se(ve,R),se(ve,G),se(C,G),se(C,R),[ve,R],[ve,G],[C,G],[C,R])}}let u=0;for(const y of je.drains)i(n,u,y-je.drainHalfWidth,-1,1),i(e.ironBlack,y-je.drainHalfWidth,y+je.drainHalfWidth,-1,1),u=y+je.drainHalfWidth;i(n,u,et,-1,1,0,!0);const l=y=>{const[P,A]=Ue(nt,...ie(yt,je.ramp.end,-y));return[P,.5,A]};h(n).quadUV([et,Ve(et),xt(et)-1],[et,Ve(et),xt(et)+1],l(1.05),l(-1.05),[et,-1],[et,1],[et+je.gate-je.ramp.end,1.05],[et+je.gate-je.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[y,P,A]of[[0,U0,3.6],[Jt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,y,P,1,A,.06);for(const[y,P,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,y,P,1,A);for(const R of[y-.11,P])c(a,R,R+.11,1.1,A,.25,Ve(R)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),c(a,9.79,9.9,-6,-1,.26,Ve(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),c(a,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),c(a,24.32,28.55,1.21,3.24,.3,.67);function v(y,P,A,R,G=2){c(a,y,P,A,R,0,Ve((y+P)/2)+G)}v(2.9,3.12,3.6,10.1);for(const y of[6.5,10.84,15.19])v(y,y+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(a,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),c(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[y,P]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,y,P,-1.5,-1,0,Ve(y)+.29);const R=Ve(y)+.29;c(r,y+.066,P-.066,-1.5+.01,-1.078,R,R+.022),c(a,y,P,-1.078,-.992,R,R+.067);for(const G of[y,P-.066])c(a,G,G+.066,-1.5,-1.078,R,R+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),c(a,29.68,32,-3.51,-1.8,3.13,6.31);function d(y,P,A,R,G,V,ue=je.face.tread){const de=h(e.terracotta),se=[[y,V,A],[y,V,R],[P,V,R],[P,V,A]],te=se.map(([C,,L])=>[C,G,L]);de.quad(te[3],te[2],te[1],te[0]);for(let C=0;C<4;C++){const L=(C+1)%4;de.quad(te[C],te[L],se[L],se[C])}const ve=h(n);ve.seed=ue,ve.quadUV([y,V,A],[y,V,R],[P,V,R],[P,V,A],[y,A],[y,R],[P,R],[P,A]),ve.seed=je.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,je.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const p=(y,P)=>[y,Ve(y)+P,xt(y)-1],g=(y,P)=>[[30.82,P,-1.8],p(30.82,y),p(32,y),[32,P,-1.8]];Tt(h(e.painted),g(0,.805),0,.32);const w=mr();w.name="porch-mat",Tt(h(w),g(.015,.82),.015);for(const[y,P,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const R=(V,ue)=>[V,Ve(V),ue],G=V=>xt(V)-1;h(n).quadUV(R(y,A),R(y,G(y)),R(P,G(P)),R(P,A),[y,A-xt(y)],[y,-1],[P,-1],[P,A-xt(P)])}function m(y,P,A,R,G,V){const ue=(de,se)=>[de,Ve(de)+G,se];Tt(h(V),[ue(y,R),ue(y,xt(y)-1-A),ue(P,xt(P)-1-A),ue(P,R)],0,.25)}const x=34.18,k=(y,P)=>[y,Ve(y)+.19,P];m(32.08,x-.08,0,-2.27,.17,a),Tt(h(r),[k(32.08,-2.27),k(32.08,xt(32.08)-1.081),k(x-.08,xt(x-.08)-1.081),k(x-.08,-2.27)],.02);for(const y of[32,x-.08])m(y,y+.08,0,-2.27,.24,a);const z=(y,P)=>[y,Ve(y)+.24,xt(y)-1-P];Tt(h(a),[z(32.08,.081),z(32.08,0),z(x-.08,0),z(x-.08,.081)],.07),m(x,et,0,-1.96,.17,a),v(34.18,et,-2.32,-1.91,2.27);const b=et-32.94;h(a).obox(32.94+b/2,.85,.985,-.1724,b*1.024,1,0,2.78),i(n,29.5,et,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),_o(h(e.painted),Array.from({length:31},(y,P)=>{const A=24.82+P*.047,R=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,R,.98],[A,R,1.32],[A,2.66,1.32]]}));for(const y of[24.9,26.02])c(a,y,y+.11,.986,1.31,.32,2.69);for(const[y,P]of[[24.24,24.9],[26.13,28.42]])c(a,y,P,1.006,1.262,2.61,2.716);c(a,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),c(a,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(a,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(a,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(a,31.91,32.04,.46,1.02,.31,6.26),c(a,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),Fr(e,h,c),t&&Jn(h,e,o);for(const[y,P]of f){const A=new Ie(P.build(),y);A.name=y===n?"W2-clay":y===a?"W2-lime":y===r?"W2-earth":"W2-"+(Object.keys(e).find(R=>e[R]===y)??(y.name||"leaves")),A.castShadow=A.receiveShadow=!0,s.add(A)}return s}function Wr(e,o){const t=new St;t.name="W2-planting",t.position.set(nt.ox,0,nt.oz),t.rotation.y=Math.atan2(-nt.az,nt.ax);const s=new Map;Jn(r=>(s.has(r)||s.set(r,new Re),s.get(r)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([r,f])=>{const h=new Ie(f.build(),r);return h.name="W2-"+(Object.keys(e).find(c=>e[c]===r)??"leaves"),h.castShadow=h.receiveShadow=!0,t.add(h),h});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const r of a)r.geometry.dispose(),n.has(r.material)||r.material.dispose()},t}function o1(e,o,t,s,n,a=n*.86){const[r,f]=ie(o,t,s);return{id:e,x:r,z:f,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:yo,across:So}=wt.pebbleMat,as={id:"B0",lanes:It,rectangles:ct,mats:[o1("walkway",Be,(yo[0]+yo[1])/2,(So[0]+So[1])/2,(yo[1]-yo[0])/2,(So[1]-So[0])/2),o1("inner",Xe,4.85,0,.76),o1("miguel",Je,4.9,0,.8)]};function n1(e){return{value:new Ct(e.ox,e.oz,e.ax,e.az)}}function Nr(e){const o=Fa(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:n1(yt),uSouth:n1(Pt),uGateway:n1(ot),uDeck:{value:new Ct(Ce.x0,Ce.x1,Ce.z0,Ce.z1)}}}function x0(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function rs(e){return x0(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const o0={cervantes:_1(0),west:ft(2,0),eva:Bt(0),east:Bt(et),south:Zt(0,0),alberto:ft(R0,0)},M0=[{id:"B0",bounds:K0,joins:["cervantes","east","south","alberto"],surface:as},{id:"E1",bounds:x0([o0.alberto,ft(Uo,0)],6),joins:["alberto"]},{id:"W1",bounds:x0([o0.west,o0.cervantes,ft(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:x0([S0(-2,-2),S0(-2,10.5),S0(53,-2),S0(53,10.5),o0.west,o0.eva],3),joins:["west","eva"]},{id:"W2",bounds:x0([o0.eva,o0.east],4),joins:["eva","east"]},{id:"MP2",bounds:x0(j0.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[Zt(e,t),Zt(e,n),Zt(o,s),Zt(o,a)]),4),joins:["south"]}],Q0=rs(M0.map(e=>e.bounds)),Ur={x0:-245,x1:-75,z0:-35,z1:135},is=rs([Ur,va,x0([[Q0.x0,Q0.z0],[Q0.x1,Q0.z1]],12)]),Vr=M0.flatMap(e=>e.surface?[e.surface]:[]);function Br(e,o,t){const s=[{id:"W1",build:()=>tr(o,t)},{id:"W2",build:()=>Wr(o,t)}],n=new Set(M0.map(r=>r.id));if(n.size!==M0.length)throw Error("Duplicate section ID");for(const[r,[f,h]]of Object.entries(o0)){const c=M0.filter(i=>i.joins.includes(r));if(c.length!==2||c.some(({bounds:i})=>f<i.x0||f>i.x1||h<i.z0||h>i.z1))throw Error("Unpaired or uncovered join "+r)}const a=s.map(({id:r,build:f})=>{if(!n.delete(r))throw Error("Unknown or duplicate garden "+r);const h=M0.find(l=>l.id===r).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function u(l,v,d){const p=Math.hypot(Math.max(0,h.x0-l,l-h.x1),Math.max(0,h.z0-v,v-h.z1));if(!c&&p<=26)c=f(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&p>(d?26:32))i();else return!1;return!0}return{update:u,release:i}});return{update(r,f,h=!1){let c=!1;for(const i of a)i.update(r,f,h)&&(c=!0);return c},dispose(){for(const r of a)r.release()}}}function $r(){const e=Y1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Y1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Hr(e,o,t,s){const n=s??Q0,a=s??is,r=new K((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const f=r.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const h=e.shadow.camera;h.position.copy(f),h.lookAt(r),h.updateMatrixWorld(!0);const c=h.matrixWorldInverse.copy(h.matrixWorld).invert(),i=s?[s]:M0.map(A=>A.bounds);let u=1/0,l=-1/0,v=1/0,d=-1/0;const p=new K;for(const A of i)for(const R of[A.x0-3,A.x1+3])for(const G of[A.z0-3,A.z1+3])for(const V of[s?-4:-.5,8])p.set(R,V,G).applyMatrix4(c),u=Math.min(u,p.x),l=Math.max(l,p.x),v=Math.min(v,p.y),d=Math.max(d,p.y);let g=1/0,w=-1/0;for(const A of[a.x0,a.x1])for(const R of[a.z0,a.z1])for(const G of[s?-4:-1,14])p.set(A,G,R).applyMatrix4(c),g=Math.min(g,-p.z),w=Math.max(w,-p.z);h.left=u,h.right=l,h.bottom=v,h.top=d,h.near=Math.max(.5,g-5),h.far=w+5,h.updateProjectionMatrix();const m=l-u,x=d-v,k=t/Math.max(m,x),z=Math.min(t,Math.max(256,Math.ceil(m*k/64)*64)),b=Math.min(t,Math.max(256,Math.ceil(x*k/64)*64));e.shadow.mapSize.set(z,b),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const y=h.far-h.near,P=Math.max(m,x)/t;return e.shadow.bias=-.05/y,e.shadow.normalBias=P*2.6,e.shadow.radius=1,ke.uPcss.value.set(y,P,2*Math.tan(.265*Math.PI/180),14),{range:y,texelM:P}}const gn="villacana-pilot-settings-v2";class wn{constructor(o={}){X(this,"value");X(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(gn)??"{}")}catch{}this.value={...nn,...t,...o},this.value.quality in y0||(this.value.quality=nn.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(gn,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Or(){const{scene:e}=await new ms().loadAsync(Rs("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(i0.x,i0.soil-.012,i0.z),e.rotation.y=i0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Ie))return;const t=o.material,s=t.name==="banana-leaf";o.material=Le({key:t.name,params:{side:Ht,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}function Yr(e,o){const t=Ye(2446),s=o(e.bark),n=o(Le({key:"e1-garden",params:{side:Ht},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=j1(t,.65,(l,v,d,p,g)=>$e(s,l,v,d,p,g),(l,v,d,p,g,w,m)=>{const x=new K(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),k=l.clone().add(new K(Math.cos(v)*d,g-w,Math.sin(v)*d)),z=l.clone().lerp(k,.48);z.y+=w*.26,n.seed=m,n.quad(rt(l),rt(z.clone().add(x)),rt(k),rt(z.sub(x)))}),{pollardedTree:r,floweringShrub:f,lantern:h}=K1.furtherNorthLawn,c=be(r.s,r.o,Ge+1.78);$e(s,be(r.s,r.o,Ge),c,.21,.16,9);for(let l=0;l<7;l++){const v=be(r.s+.48*Math.cos(l*2.4),r.o+.46*Math.sin(l*2.4),Ge+2.25+t()*.44);$e(s,c,v,.11,.064,8),a.shrub(v,l,.42,.21)}a.shrub(be(f.s,f.o,Ge),f.s,f.height,f.radius,1.2);for(const l of[-1,1])a.climber(be(104.2+l*.83,-4.35,Ge),be(104.2+l*.76,-4.38,1.43),be(104.2+l*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);$e(i,be(h.s,h.o,Ge),be(h.s,h.o,h.height+Ge),.048,.033,10),$e(i,be(h.s,h.o,h.height+Ge),be(h.s,h.o,h.height+Ge+.08),.09,.2,8),$e(o(e.ceramicWhite),be(h.s,h.o,h.height+Ge+.08),be(h.s,h.o,h.height+Ge+.35),.15,.21,8),$e(i,be(h.s,h.o,h.height+Ge+.35),be(h.s,h.o,h.height+Ge+.55),.26,.017,8);const u=o(e.timberGreen);for(const l of K1.candelabraCacti.items){const v=be(l.s,l.o,.88);$e(s,be(l.s,l.o,-.36),v,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const p=d*2.4,g=(.12+.32*t())*l.spread,w=l.s+Math.cos(p)*g,m=l.o+Math.sin(p)*g*.68,x=be(w,m,1.5+t()*.61),k=be(w,m,l.height-.9*t());$e(u,v,x,.105,.086,6),$e(u,x,k,.091,.045,6);const z=be(w+.19*Math.cos(p),m+.19*Math.sin(p),x.y+.35);$e(u,x,z,.071,.056,6),$e(u,z,be(w+.19*Math.cos(p),m+.19*Math.sin(p),k.y-.26),.055,.027,6)}}return a}const Xr=()=>Le({key:"e1-clay",surface:Nn+`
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
}`});function Kr(e,o){const t=new St;t.name="E1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Re),s.get(d)}function a(d,p,g){const[w,m]=ft(d,p);return[w,g,m]}function r(d,p,g,w,m,x,k,z=k){Tt(n(d),[a(p,w,k),a(p,m,k),a(g,m,z),a(g,w,z)],0,x)}const f=n(o),h=[[R0,0],[R0+.5,-.012],[90.8,-.012],[93.1,Ge-.014],[128,Ge-.014],[130,0]];for(let d=1;d<h.length;d++){const[p,g]=h[d-1],[w,m]=h[d];f.quad(a(p,-6,0),a(p,-5,g),a(w,-5,m),a(w,-6,0)),f.quad(a(p,-5,g),a(p,2,g),a(w,2,m),a(w,-5,m)),f.quad(a(p,2,g),a(p,3,0),a(w,3,0),a(w,2,m))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=Xr();r(c,R0,O0,-.95,.95,-.4,0),r(c,O0,oo,Y0,.95,-.4,0,Ge);for(const[d,p]of[O0,w0[1],w0[0]].entries()){const g=[w0[1],w0[0],oo][d],w=E0((p+g)/2,-.4);r(e.stucco,p,g,-.95,Y0,-.4,w-.032);const m=d===2?g:g-.085;r(c,p,m,-.95,Y0,w-.032,w),m<g&&r(e.junctionStone,m,g,-.95,Y0,w-.032,w)}r(c,oo,96.6,-.95,.95,-.4,Ge),r(c,94.6,96.6,-2,-.95,-.4,Ge),r(c,96.6,128,-.95,.95,-.4,Ge),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ge);const i=Oo.gardenWall;r(e.stucco,...T0(i.s),-4.76,-4.54,-.4,Ge+i.heightStart,Ge+i.heightEnd),r(e.stucco,...T0(i.s),-4.23,-4.07,-.4,Ge+.15,Ge+.38),r(e.stucco,R0,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+E0(93,.6));for(const d of[83.5,90]){r(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)r(e.timber,d-.45+p*.114,d-.344+p*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const p=i.door.s-.575+d*.048,g=w=>Math.sqrt(Math.max(0,w*w-(p+.024-i.door.s)**2));r(e.painted,p,p+.048,-4.55,-4.46,Ge,Ge+1.58+g(.58)),Math.abs(p+.024-i.door.s)<.46&&r(e.timberDark,p,p+.047,-4.47,-4.44,Ge,Ge+1.49+g(.46))}const u=Yr(e,n);for(const d of qn.planters){const[p,g]=d.s;if(p<71||g>Uo)continue;const[w,m]=[...d.o].sort((z,b)=>z-b),x=z=>Math.max(E0(z,w),E0(z,m),E0(z,.5))+d.height,k=[p,O0,...w0.slice().reverse(),g].filter(z=>z>=p&&z<=g);for(let z=1;z<k.length;z++){const b=k[z-1],y=k[z];r(e.painted,b,y,w,m,-.4,x(b),x(y));const P=Math.min(.055,(m-w)*.2);r(e.soil,b+.025,y-.025,w+P,m-P,-.38,x(b)+.006,x(y)+.006);const A=d.height>.3||d.id==="cervantes-alberto-corner-bed";A&&d.coping!=="brick"&&r(e.foliageCore,b+.008,y-.008,w+.074,m-.074,Math.min(x(b),x(y)),x(b)+.89,x(y)+.89);const R=Math.ceil((y-b)/.5);for(let G=0;G<R;G++){const V=(G+.5)/R,ue=b+(y-b)*V,de=be(ue,(w+m)/2,x(b)*(1-V)+x(y)*V);u.shrub(de,ue,d.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(m-w)*.4),A?0:1.25)}}d.coping==="brick"&&r(e.terracotta,p,g,w-.015,w+.135,x(p),x(p)+.038)}const l=Oo.seatPillar;r(e.stucco,...T0(l.s),-1.8,-.95,-.4,Ge+l.seatHeight),r(e.stucco,...T0(l.s),-1.8,-1.37,Ge+l.seatHeight,Ge+l.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,Ge+l.pillarHeight,Ge+l.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,Ge+.54,Ge+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,Ge+.57,Ge+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ge+1.15,Ge+1.36);const v=Oo.brickSteps;for(let d=0;d<v.risers;d++){const p=-.95-d*.28,g=Ge+v.totalRise*(d+1)/v.risers;r(e.painted,...T0(v.s),p-.28,p,-.4,g-.036);for(let w=0;w<6;w++){const m=v.s[0]+w*.126;r(e.terracotta,m,m+.124,p-.28,p+.015,g-.036,g)}}r(e.terracotta,...T0(v.s),-2.18,-1.79,-.4,Ge+v.totalRise);for(const[d,p]of s){const g=new Ie(p.build(),d);g.receiveShadow=!0,g.castShadow=d!==o,g.name="E1-"+d.name,t.add(g)}return t}function T0(e){return[e[0],e[1]]}function Zr({x0:e,x1:o,z0:t,z1:s}){const n=new L0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([a,r])=>new st(a,r)));return n.holes.push(new Gs([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([a,r])=>{const[f,h]=ft(a,r);return new st(f,-h)}))),new Is(n).rotateX(-Math.PI/2)}function Qr(e){const o=new St;o.name="D2";const t=Le({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(m){return s.has(m)||s.set(m,new Re),s.get(m)}function a(m,x,k=r0(m)){const[z,b]=S0(m,x);return[z,k,b]}const r=[[-70,2],[-2,2],[...a0(...ft(2,-1.03))],[...a0(...ft(2,1.03))],[2,6.49],[44,6.49],[...a0(...Bt(0,-1))],[...a0(...Bt(0,1))],[...a0(...Bt(0,3.6))],[51,2],[105,2]];for(let m=1;m<r.length;m++){const[x,k]=r[m-1],[z,b]=r[m];n(t).quadUV(a(x,-2.4),a(z,-2.4),a(z,b),a(x,k),[x,-2.4],[z,-2.4],[z,b],[x,k]),n(e.stucco).quad(a(x,k),a(z,b),a(z,b,0),a(x,k,0))}function f(m,x,k,z,b,y,P){const[A,R]=S0((x+k)/2,(z+b)/2);n(m).obox(A,R,qo.ax,qo.az,k-x,b-z,y,P)}for(let m=-70;m<105;m++){const x=r0(m);f(e.painted,m,m+1,-2.46,-2.19,0,x+.12),f(e.stucco,m,m+1,-2.65,-2.4,x+.1,x+.42),f(e.foliageCore,m,m+1,-3.8,-2.36+.035*Math.sin(m*2),x+.4,x+1.96+.05*Math.sin(m))}const h=Ye(2269),c=new _n(new R1(1,1),e.foliageCore,352),i=new _s;for(let m=0;m<16;m++){const x=-64+m*11+h()*3,k=6+h()*5;f(e.bark,x-.17,x+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const b=z*2.4,[y,P]=S0(x+Math.min(2.4,z*.23)*Math.sin(b),-5.6+Math.min(2.4,z*.23)*Math.cos(b));i.position.set(y,k-1.6+h()*3.6,P),i.scale.set(1.1+h(),1.35+h()*1.7,1.1+h()),i.rotation.set(.22*h(),b,.33*h()),i.updateMatrix(),c.setMatrixAt(m*22+z,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[m,x]of[[-160,-24],[50,180]])n(e.lawn).quad(a(m,-35,-.12),a(x,-35,-.12),a(x,48,-.12),a(m,48,-.12));for(const[m,x]of[[-70,-2],[51,105]])n(e.lawn).quad(a(m,2),a(x,2),a(x,6.5),a(m,6.5));for(const m of[-69,103])f(e.lawn,m-1,m+1,2,14,0,.78),f(e.foliageCore,m-1,m+1,2,14,.79,2.55);for(let m=2;m<44;m++){const x=r0(m);if(f(e.painted,m,m+1,6.46,6.58,0,x+.1),m>=3&&m<40){const k=z=>r0(z)-.23*io((35.5-z)/16,0,1);Tt(n(e.lawn),[a(m,6.58,x+.04),a(m+1,6.58,r0(m+1)+.04),a(m+1,9.1,k(m+1)),a(m,9.1,k(m))],0,0)}}for(const[m,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=a0(m,x),z=6.78,b=r0(k);f(e.stucco,k-.14,k+.14,z-.14,z+.14,b-.04,b+.052);const y=(P,A,R,G)=>f(P,k-A,k+A,z-A,z+A,b+R,b+G);y(e.ironBlack,.1,0,.29),y(e.ironBlack,.049,.27,2.65),y(e.ironBlack,.17,2.65,2.72),y(e.lanternPane,.135,2.72,3.09);for(const P of[-.14,.14])for(const A of[-.14,.14])f(e.ironBlack,k+P-.013,k+P+.013,z+A-.013,z+A+.013,b+2.72,b+3.09);y(e.ironBlack,.2,3.09,3.15),y(e.ironBlack,.13,3.15,3.2)}for(const m of[-1,1]){const x=(A,R,G)=>{const[V,ue]=ft(A,R*m);return[V,G,ue]},k=m<0?-2:2,z=x(2,1.08,.87),b=x(6.4,1.1,.94),y=a(k,6.49,.89),P=a(k,2,.87);if(m>0){const A=x(6.4,2.22,.938);Tt(n(e.lawn),[z,y,A,b],0,0)}else Tt(n(e.lawn),[P,z,b,y],0,0)}const[u,l]=Jt,v=n(os());function d(m,x,k=Hn(m,x)){const[z,b]=Bt(m,x);return[z,k,b]}const p=n(e.painted),g=n(ss()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let m=1;m<w.length;m++){const x=w[m-1],k=w[m],z=Ro(x),b=Ro(k);if(v.quadUV(d(z,x),d(b,k),d(l,k),d(l,x),[z,x],[b,k],[l,k],[l,x]),k<=3.6){const y=(P,A)=>d(P,A,.88-.001*P);g.quad(y(U0,x),y(U0,k),y(b,k),m===1?y(b,k):y(z,x))}for(const[y,P]of[[z-.1,b-.1],[l,l]]){const A=(R,G)=>d(R,G,.93);p.quad(A(y,x),A(P,k),A(P+.1,k),A(y+.1,x)),p.quad(d(y,x,0),d(P,k,0),A(P,k),A(y,x)),p.quad(A(y+.1,x),A(P+.1,k),d(P+.1,k,0),d(y+.1,x,0)),m===1&&p.quad(d(y,x,0),A(y,x),A(y+.1,x),d(y+.1,x,0)),m===w.length-1&&p.quad(A(P,k),d(P,k,0),d(P+.1,k,0),A(P+.1,k))}}Tt(n(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Tt(n(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(u-.1,5.3,.83),d(u-.1,3.6,.83)],0,0),n(e.stucco).quad(d(u,5.3),d(u,5.3,0),d(l,5.3,0),d(l,5.3)),g.quad(d(0,3.6,.88),d(0,3.6,0),d(u-.1,3.6,0),d(u-.1,3.6,.88)),g.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[m,x]of s){const k=new Ie(x.build(),m);k.name="D2-"+m.name,k.receiveShadow=!0,k.castShadow=m!==t&&x!==v,o.add(k)}return o}function Jr(e,o,t,s){const n=e.outline,a=n.length;function r(m,x){return n.map(([k,z],b)=>{const y=n[(b+a-1)%a],P=n[(b+1)%a],[A,R]=Zt(k-m*Math.sign(P[1]-y[1]),z+m*Math.sign(P[0]-y[0]));return[A,x,R]})}const f=e.height,h=e.wall,c=f-.052,i=r(.012,0),u=r(.012,f-.04),l=r(0,f-.04),v=r(0,f),d=r(h,f),p=r(h,c);function g(m,x,k){for(let z=0;z<a;z++){const b=(z+1)%a;m.quad(x[z],k[z],k[b],x[b])}}g(o,i,u),g(t,u,l),g(t,l,v),g(t,v,d),g(o,d,p);function w(m,x,k){const z=x.map(b=>m.vertex(b,[0,k,0],b[0],b[2]));for(const[b,y,P]of G1.triangulateShape(x.map(([A,,R])=>new st(A,R)),[]))m.tri(z[b],z[k>0?P:y],z[k>0?y:P])}return w(s,p,1),w(o,i,-1),c}function ei(e,o,t,s){const{width:n,bottom:a,height:r,projection:f,bars:h,mid:c,frame:i}=e;function u(p,g,w,m,x,k,z){const b=(y,P)=>{const[A,R]=ie(i,c+y,-P);return[A,z,R]};Tt(p,[b(g,x),b(g,m),b(w,m),b(w,x)],z-k)}const l=n/2,v=f,d=a+r;u(s,-l-.07,l+.07,0,v+.035,a-.055,a),u(o,-l,l,0,.038,a,d);for(const p of[-l,0,l])u(o,p-.025,p+.025,.038,.073,a,d);for(let p=a+.045;p<d-.05;p+=.088)for(const g of[-1,1]){const w=g*l/2;u(o,w-l/2+.028,w+l/2-.028,.038,.06,p,p+.078)}for(let p=0;p<h;p++){const g=-l+p*n/(h-1);u(t,g-.012,g+.012,v-.012,v+.012,a,d)}for(const p of[-1,1]){const g=p*l;u(t,g-.012,g+.012,v/2-.012,v/2+.012,a,d);for(const w of[a+.04,a+.48,d-.1])u(t,g-.016,g+.016,.065,v-.012,w,w+.03)}for(const p of[a+.04,a+.48,d-.1])u(t,-l-.025,l+.025,v+.012,v+.04,p,p+.03)}function ti(e,o){const t=new St;t.name="MP2";const s=new Map;function n(i){return s.has(i)||s.set(i,new Re),s.get(i)}const a=new Re,r=n("bark");function f(i,u,l,v,d,p,g){const w=new K(Math.cos(u),0,Math.sin(u)),m=new K(-w.z,0,w.x);a.seed=g;const x=(k,z)=>rt(i.clone().addScaledVector(w,l*k).addScaledVector(m,v*z).add(new K(0,d*k-p*k*k-.26*v*Math.abs(z),0)));for(const k of[-1,1])a.quad(x(0,0),x(.48,0),x(.48,k),x(0,k*.03)),a.quad(x(.48,0),x(1,0),x(1,k*.035),x(.48,k))}for(const i of ia){const u=Jr(i,n("stucco"),n("coping"),n("soilMound")),l=i.planting;for(let v=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,v++){const p=Ye(p0(i.id+"-"+v)),[g,w]=Zt(d,l.across),m=new K(g,u-.009,w);if(l.kind==="mixed"&&v%2)for(let x=0;x<30;x++)f(m,x*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const x=j1(p,o,(z,b,y,P,A)=>$e(r,z,b,y,P,A),f),k=l.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);x.shrub(m,p()*6.28,l.scale*l.heightScale*(.93+.16*p()),k)}}}for(const i of Bn)ei(i,n("timberDark"),n("ironBlack"),n("terracotta"));const h=Le({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});h.side=Ht;function c(i,u,l){const v=new Ie(u.build(),l);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}c("leaves",a,h);for(const[i,u]of s)c(i,u,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Ie&&i.geometry.dispose();h.dispose()},t}const k1=.026,cs=46,l0=cs*k1/2;function oi(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new I1(t);n.colorSpace=Ln;const a=Lo(n,new ye(.95,.94,.89),"W1-letters"),r=[],f=[],h=[];let c=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){c-=.09;continue}s.fillText(v,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[p,g]of[[0,1],[1,1],[0,0],[1,0]])r.push(...rt(be(c+(.5-p)*.079,.968,2.063+(g-.5)*.167))),f.push((i+p)*116/1536,g);const d=i*4;h.push(d,d+2,d+1,d+2,d+3,d+1),c-=.085,i++}const u=new Nt;u.setAttribute("position",new Ke(r,3)),u.setAttribute("uv",new Ke(f,2)),u.setAttribute("aSeed",new Ke(new Array(r.length/3).fill(0),1)),u.setIndex(h),u.computeVertexNormals(),a.side=Ht;const l=new Ie(u,a);l.name="W1-sign",l.receiveShadow=!0,e.add(l)}function ni(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function r(c,i,u,l){const v=l/2;o("lanternPane",c-v*.82,c+v*.82,i-v*.82,i+v*.82,u,u+l*1.32);for(const p of[-1,1])for(const g of[-1,1]){const w=be(c+p*v*.78,i+g*v*.78,u),m=be(c+p*v,i+g*v,u+l*1.35);$e(n,w,m,.01),$e(n,m,be(c,i,u+l*1.87),.018)}o("ironBlack",c-v*.86,c+v*.86,i-v*.86,i+v*.86,u-.014,u+.014),o("ironBlack",c-v*1.15,c+v*1.15,i-v*1.15,i+v*1.15,u+l*1.31,u+l*1.36);const d=(p,g,w)=>rt(be(c+(p===0||p===3?-g:g),i+(p<2?-g:g),u+l*w));for(let p=0;p<4;p++){const g=(p+1)%4;n.quad(d(g,v*1.15,1.36),d(p,v*1.15,1.36),d(p,.018,1.86),d(g,.018,1.86))}$e(n,be(c,i,u+l*1.72),be(c,i,u+l*2.07),.035,.012)}function f(c,i,u,l,v){const d=c-u/2,p=c+u/2;o("painted",d-.055,p+.055,i-.19,i+.08,l-.19,l),o("terracotta",d-.05,p+.05,i-.205,i+.12,l,l+.032),o("painted",d-.07,p+.07,i-.18,i+.08,v,v+.085),o("painted",d-.105,p+.105,i-.21,i+.04,v+.085,v+.14);const g=Math.round(u/.109);for(let w=0;w<=g;w++){const m=d+w*u/g;o("ironGreen",m-.009,m+.009,i-.169,i-.15,l+.03,v)}for(const w of[l+.08,l+.48,l+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,p+.012,i-.178,i-.153,w,w+.021);for(const m of[d,p])o("ironGreen",m-.011,m+.011,i-.16,i+.06,w,w+.021)}}s.forEach(({s:c,face:i,width:u,sill:l,head:v},d)=>{if(d)for(const g of[-1,1]){const w=c+g*u*.25;o("timberBench",w-u*.245,w+u*.245,i+.077,i+.122,l,v);for(const m of[-1,1]){const x=w+m*(u*.25-.032);o("timberDark",x-.029,x+.029,i+.047,i+.079,l,v)}for(let m=l+.09;m<v-.05;m+=.055)o("timberDark",w-u*.25+.061,w+u*.25-.061,i+.064,i+.08,m,m+.043)}if(!d){o("timberBench",c-.405,c+.405,i+.092,i+.122,l,v),o("timber",c-.322,c+.322,i+.07,i+.092,l+.092,v-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,l+.123,v-.128);for(const w of[-1,1]){const m=c+w*.37;o("timberDark",m-.036,m+.036,i+.035,i+.1,l,v)}for(let w=0;w<48;w++){const m=c-.48+w*.02;o("painted",m,m+.02,i-.064,i+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",c-.5,c+.5,i-.052,i+.119,l-.044,l+.011);for(const w of[-1,1]){const m=c+w*(u/2+.055);o("painted",m-.055,m+.055,i-.047,i+.02,l-.14,v+.043)}const g=[[c-l0,v]];for(let w=0;w<cs;w++){const m=w*k1-l0,x=c+((w+1)*k1-l0),k=2.59+.122*Math.cos(5.1*m);g.push([c+m,k],[x,k]),o("painted",c+m,x,.804,1.32,k-.006,k+.065),o("coping",c+m,x,.846,.99,k-.043,k-.005)}g.push([c+l0,v]),S1(t("stucco"),b0,.985,1.26,g);return}o("stucco",c-u/2,c+u/2,i,i+.047,l,l+.49),o("stucco",c-u/2,c+u/2,i,i+.047,v-.23,v),o("terracotta",c-u/2,c+u/2,i-.02,i+.06,l+.49,l+.515),o("stucco",c-u/2-.035,c+u/2+.035,i-.148,i+.005,0,l-.19),o("painted",c-u/2-.05,c+u/2+.05,i-.175,i-.14,0,.756),f(c,i,u,l,v),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),f(c,i,.96,4.18,5.54);const p=c+.99;o("ironBlack",p-.05,p+.05,i-.045,i+.02,2.42,2.86),$e(n,be(p,i,2.56),be(p,i-.45,2.56),.017);for(let g=0;g<22;g++){const w=m=>be(p,i-.22+.17*Math.cos(m),2.44+.12*Math.sin(m));$e(n,w(g*.237),w((g+1)*.237),.008)}for(const g of[.093,.303]){const w=m=>be(p,i-g+.072*Math.cos(m)*(1-m/10),2.485+.067*Math.sin(m)*(1-m/10));for(let m=0;m<20;m++)$e(n,w(.3*m),w(.3*(m+1)),.006)}r(p,i-.44,2.565,.225)}),oi(e,o);for(const[c,i,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,u-.032,u,3.52,3.6),o("stucco",c,i,u-.12,1.93,6.23,6.36),o("coping",c,i,u-.19,u-.12,6.29,6.36);const l=Math.ceil((i-c)/.166);for(let v=0;v<l;v++){const d=c+(v+.5)*(i-c)/l;$e(t("roof"),be(d,u-.2,6.39),be(d,1.95,6.54),.083,.071,10)}}$e(t("painted"),be(19.63,1.046,.59),be(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),$e(a,be(19.63,1.046,c),be(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,u=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,u),o("painted",8.8,9.2,i,i+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),$e(a,be(9.58,-1.88,1.05),be(9.58,-1.88,3.58),.057,.034,10),$e(a,be(9.58,-1.88,1.05),be(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function h(c,i,u,l,v,d){const p=(m,x)=>rt(be(m,x,q0(m)+d)),g=[p(i,l),p(i,v),p(u,v),p(u,l)];t(c).quad(g[0],g[1],g[2],g[3]);const w=d<=.005?d+.001:d-.0049;for(let m=0;m<4;m++){const x=g[m],k=g[(m+1)%4];t(c).quad([x[0],x[1]-w,x[2]],[k[0],k[1]-w,k[2]],k,x)}}h("ironBlack",8.51,8.89,-.514,-.124,.003),h("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)h("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);h("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,u,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-l/2,d=i+l/2,p=c-u/2,g=c+u/2;if(h("ironBlack",p,g,v,d,.003),h(c<15?"coping":"ironGreen",p+.012,g-.012,v+.012,d-.012,.005),c>15){for(let w=v+.025;w<d-.018;w+=.016)h("ironBlack",p+.018,g-.018,w,w+.005,.0065);if(c<29)for(let w=p+.025;w<g-.018;w+=.022)h("ironBlack",w,w+.004,v+.018,d-.018,.0075);for(const w of[-.019,.019])h("ironBlack",c-.01,c+.01,i+w-.015,i+w+.015,.009)}else h("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const xn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function si(e,o){const t=new St;t.name="W1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Re),s.get(d)}const a=(d,p,g)=>{const[w,m]=d===No?_1(p):ft(d,p);return[w,g,m]},r=(d,p,g,w,m,x,k)=>{if(d==="coping"){Tt(n(d),[a(p,w,k),a(p,m,k),a(g,m,k),a(g,w,k)],k-x);return}const[z,b]=ft((p+g)/2,(w+m)/2);x>0&&n(d).quad(a(p,w,x),a(g,w,x),a(g,m,x),a(p,m,x)),n(d).obox(z,b,b0.ax,b0.az,g-p,m-w,x,k)};function f(d,p,g,w=!0){const m=new Ie(p.build(),g);m.name=d,m.receiveShadow=!0,m.castShadow=w,t.add(m)}const h=new Re;for(let d=1;d<F0.length;d++){const[p,g]=F0[d-1],[w,m]=F0[d],x=d===4?1.12:1.03;h.quad(a(p,-x,g),a(p,x,g),a(w,x,m),a(w,-x,m));for(const k of[-1,1]){if(k<0&&p===10.1)continue;const z=x*k,b=[a(p,z,0),a(w,z,0),a(w,z,m),a(p,z,g)];k<0&&b.reverse(),n("stucco").quad(b[0],b[1],b[2],b[3])}}const c=n("stucco");h.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),c.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function i(d,p,g,w){c.quad(a(d,p,0),a(d,g,0),a(d,g,w),a(d,p,w))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",h,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,g=p+.09,w=n("painted"),m=q0(2)+.023,x=q0(6.4)+.023;w.quad(a(2,p,m),a(2,g,m),a(6.4,g,x),a(6.4,p,x));for(const[k,z,b]of[[2,6.4,g],[6.4,2,p]])w.quad(a(k,b,0),a(z,b,0),a(z,b,q0(z)+.023),a(k,b,q0(k)+.023));w.quad(a(2,p,0),a(2,g,0),a(2,g,m),a(2,p,m)),w.quad(a(6.4,g,0),a(6.4,p,0),a(6.4,p,x),a(6.4,g,x))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(d,p,g,w)=>({left:ft(d,p),right:ft(d,g),base:0,top:w});dn(n("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),dn(n("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,p,g,w){const{s:m,face:x,width:k,sill:z,head:b}=xn[d],y=m-k/2,P=m+k/2,A=d===0?1.26:1.91;d===0?S1(n("stucco"),b0,x,A,[[p,0],[g,0],[g,w],[m+l0,w],[m+l0,b],[P,b],[P,z],[y,z],[y,b],[m-l0,b],[m-l0,w],[p,w]]):S1(n("stucco"),b0,x,A,[[p,0],[g,0],[g,w],[p,w]],[[[y,z],[P,z],[P,b],[y,b]]]),r("timberDark",y,P,x+.12,x+.18,z,b),d&&r("painted",p,g,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ie(new Gt(.48,1.05,i0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(i0.x,i0.soil/2,i0.z),v.receiveShadow=!0,t.add(v),ni(t,r,n,xn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var p;d instanceof Ie&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of s)f("W1-"+d,p,e[d]);return t}const m0=.051;function ai(e){const o=new St;o.name="Eva-steps",o.position.set(yt.ox,0,yt.oz),o.rotation.y=Math.atan2(-yt.az,yt.ax);const t=new Re,s=new Re,[n,a]=_e.across;_e.risers.forEach((h,c)=>{const i=_e.risers[c+1]??_e.end,u=.5*(c+1)/_e.risers.length,l=u-m0;t.box(h,0,n,i,l,a),s.box(h,l,n,h+m0,u,a),s.quad([h+m0,l,n],[h+m0,u,n],[i,u,n],[i,l,n]),s.quad([i,l,a],[i,u,a],[h+m0,u,a],[h+m0,l,a]),s.quad([i,l,n],[i,u,n],[i,u,a],[i,l,a])});function r(h,c,i){const u=(p,g)=>t.vertex([p,g,h],[0,0,i],p,g),l=u(0,0),v=u(c,0),d=u(c,.5*c/_e.end);t.tri(l,i>0?v:d,i>0?d:v)}r(-.64,_e.end,-1),r(n,_e.risers[0],1);for(const[h,c]of[[-1.05,-.64],[a,1.05]])t.quad([_e.end,0,h],[_e.end,0,c],[_e.end,.5,c],[_e.end,.5,h]);const f=Le({key:"eva-stone",surface:`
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
}`});for(const h of[new Ie(t.build(),e.painted),new Ie(s.build(),f)])h.name=h.material===f?"Eva-stone":"Eva-risers",h.castShadow=h.receiveShadow=!0,o.add(h);return o}const Fo=l1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),ri="elena-south-lawn-west-wall",g0=(e,o)=>at(e,[o[0]-e[0],o[1]-e[1]]),Eo=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function n0(e){return(o,t,s,n,a,r,f)=>{const[h,c]=ie(e,(t+s)/2,(n+a)/2);o.obox(h,c,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),r,f)}}function s1(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];n0(g0(a,r))(e,-.012,Eo(a,r)+.012,-t/2,t/2,0,s)}}function a1(e,o,t,s,n=!1,a=!1){const r=t/2,f=Math.min(.02,r*.68),h=o.map(([l,v])=>new st(l,v)),c=[],i=(l,v,d=0)=>{const p=[],g=(w,m,x,k)=>p.push(e.vertex([l.x-v.y*w,m>0?m+d:0,l.y+v.x*w],[-v.y*x,k,v.x*x],w,m));g(-r,0,-1,0);for(const w of[-1,1])for(let m=0;m<=5;m++){const x=(w<0?m:5-m)*Math.PI/10;g(w*(r-f+f*Math.cos(x)),s-f+f*Math.sin(x),w*Math.cos(x),Math.sin(x))}g(r,0,1,0),c.push(p)},u=h.length;h.forEach((l,v)=>{const d=l.clone().sub(h[(v+u-1)%u]).normalize(),p=h[(v+1)%u].clone().sub(l).normalize();if(!n&&(v===0||v===u-1)){if(i(l,v===0?p:d,a&&v===0?qe:0),a&&v===0){const k=Ue(tt,l.x,l.y)[0],z=p.x*tt.ax+p.y*tt.az;i(l.clone().addScaledVector(p,(ut-k)/z),p,qe)}return}const g=Math.atan2(d.cross(p),d.dot(p));if(Math.abs(g)<.001){i(l,p);return}const w=r+.006,m=l.clone().addScaledVector(d,-w*Math.tan(Math.abs(g)/2)),x=m.clone().addScaledVector(new st(-d.y,d.x),Math.sign(g)*w);for(let k=0;k<=10;k++){const z=g*k/10,b=m.clone().rotateAround(x,z),y=a&&v===1?qe*Ue(tt,b.x,b.y)[0]/ut:0;i(b,new st(Math.cos(d.angle()+z),Math.sin(d.angle()+z)),y)}}),n&&c.push(c[0]);for(let l=1;l<c.length;l++){const v=c[l-1],d=c[l];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],d[p]),e.tri(v[p-1],d[p],d[p-1])}if(!n)for(const l of[c[0].slice().reverse(),c[c.length-1]]){const v=l.map(g=>e.pos.slice(g*3,g*3+3)),d=new K().subVectors(new K(...v[1]),new K(...v[0])).cross(new K().subVectors(new K(...v[v.length-1]),new K(...v[0]))).normalize(),p=v.map(g=>e.vertex(g,[d.x,d.y,d.z],0,g[1]));for(let g=2;g<p.length;g++)e.tri(p[0],p[g-1],p[g])}}function ii(e,o,t,s,n){const a=new Re;for(const _ of Fo)a.horizontal(_,.098);const r=new Ie(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const f=new Re;for(const _ of l1.borders){const U=_.id==="cervantes-elena-lawn-1-curb",ee=U?[Fo[0][3],..._.points]:_.points;a1(f,ee,.106,.145,!1,U)}const h=l1.regions.find(_=>_.id==="cervantes-lawn-door-path");e.terra.horizontal(h.ring,.006);for(const _ of ao.planters)a1(f,_.ring,_.wall,_.height,!0);a1(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([_,U])=>ie(tt,_,U)),.14,.235,!1,!0);const i=new Ie(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const u=(_,U,ee,fe,S)=>{const M=n0(_),I=U-ee/2,j=U+ee/2,q=Math.sign(S);for(let F=0;F<10;F++){const Z=I+ee*F/10;M(e.timberDark,Z,Z+ee/10-.004,S,S+q*.033,.07,fe)}for(const F of[I-.09,j])M(e.painted,F,F+.09,S,S+q*.085,0,fe+.12);M(e.painted,I-.1,j+.1,S,S+q*.12,fe,fe+.12),M(e.terra,I-.04,j+.04,S,S+q*.2,0,.1),M(e.ironB,j-.17,j-.08,S+q*.03,S+q*.094,1,1.046)};for(const _ of u1.walls.filter(U=>U.id.startsWith("elena-south-")))for(let U=1;U<_.points.length;U++){const ee=_.points[U-1],fe=_.points[U],S=g0(ee,fe),M=Eo(ee,fe),I=_.thickness/2,j=n0(S);j(e.painted,0,M,-I,I,0,_.height),j(e.painted,-.025,M+.025,-I-.03,I+.03,_.height,_.height+.065);for(const q of _.doors){const[F]=Ue(S,q.at[0],q.at[1]);F>0&&F<M&&u(S,F,q.width,q.height,-I)}for(const q of t0.climbers.filter(F=>F.wall===_.id&&F.segment===U-1)){const F=q.side==="west"?1:-1;n.push({p:ie(S,q.from,F*I),q:ie(S,q.to,F*I),n:[F*S.cx,F*S.cz],top:q.height+.24,base:q.height*.46})}if(_.id===ri&&U===1){const q=t0.sign;q.plaques.forEach((F,Z)=>{const[W,Y]=ie(S,q.from+q.plaqueWidth/2+Z*(q.plaqueWidth+q.gap),-I);s.push({x:W,z:Y,y:q.y,nx:-S.cx,nz:-S.cz,text:F,w:q.plaqueWidth})})}}for(const _ of t0.facade){const U=n0(g0(_.face[0],_.face[1]));for(const ee of _.boxes)U(e.painted,ee.along[0],ee.along[1],-ee.out[1],-ee.out[0],ee.y[0],ee.y[1])}const[l,v]=ie(Pt,t0.lamp.s,t0.lamp.o);for(const[_,U,ee]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(l,v,Pt.ax,Pt.az,_,_,U,ee);e.lantern.obox(l,v,Pt.ax,Pt.az,.17,.17,2.16,2.45);for(const _ of[-.09,.09])for(const U of[-.09,.09]){const[ee,fe]=ie(Pt,t0.lamp.s+_,t0.lamp.o+U);e.ironB.obox(ee,fe,Pt.ax,Pt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:p,steps:g}=Lt,[w,m]=d.points,x=g0(w,m);s1(e.painted,d.points,d.thickness,d.height),s1(e.painted,d.points,d.thickness+.05,.14),u(x,d.door.along,d.door.width,d.door.height,d.thickness/2);const[k,z]=p.points,b=g0(k,z),y=Eo(k,z),P=n0(b),A=p.depth/2,R=p.width/2;for(const _ of[0,y])P(e.ironG,_-R/2,_+R/2,-.05,.05,0,p.height),P(e.ironG,_-R,_+R,-.08,.08,0,.18),P(e.painted,_-R,_+R,-A,A,p.height-.1,p.height+.04);const G=new L0;G.moveTo(-.1,0),G.quadraticCurveTo(y/2,.36,y+.1,0),G.lineTo(y+.1,.13),G.quadraticCurveTo(y/2,.49,-.1,.13),G.closePath();const V=new eo(G,{depth:.094,bevelEnabled:!1,curveSegments:24});V.rotateY(-Math.atan2(b.az,b.ax));for(const _ of[-A,0,A-.094]){const U=new Ie(V,o.painted),[ee,fe]=ie(b,0,_);U.position.set(ee,p.height,fe),U.castShadow=U.receiveShadow=!0,t.add(U)}for(let _=0;_<=12;_++){const U=_/12,ee=p.height+.105+.18*(1-(2*U-1)**2);P(e.timberDark,U*y-.022,U*y+.022,-A-.06,A+.06,ee,ee+.05)}const ue=A0.planter,de=z1;s1(e.painted,[...de,de[0]],ue.wall,ue.height),e.coir.horizontal(de,ue.height-.025);const se=n0(lo);se(e.painted,0,g.risers[0],-.41,.41,-.04,.005),g.risers.forEach((_,U)=>{const ee=g.risers[U+1]??g.end,fe=Yt*(U+1)/g.count;se(e.painted,_,ee,-.41,.41,0,fe),se(e.terra,_+.065,ee,-.39,.39,fe,fe+.004)});const te=n0(yt),ve=Ot.gatewayAlong,C=Ot.opening/2,L=.51+Ot.height;for(const _ of[-1,1]){te(e.painted,ve-.15,ve+.15,_*C,_*(C+Ot.pierWidth),0,L);for(let U=0;U<=9;U++){const ee=ve-.95+U*.09;te(e.ironG,ee-.01,ee+.01,_*.816,_*.842,.54,L-.08)}for(const U of[.54,.73,1.52,L-.3,L-.1])te(e.ironG,ve-.97,ve-.12,_*.807,_*.85,U,U+.03)}te(e.painted,ve-.15,ve+.15,-C-Ot.pierWidth,C+Ot.pierWidth,L,L+Ot.headHeight),te(e.painted,ve-.2,ve+.2,-C-.33,C+.33,L+Ot.headHeight,L+Ot.headHeight+.07);const ae=A0.gateway,[pe,De]=ae.points,Se=g0(pe,De),Te=n0(Se),ge=g0(A0.lane.from,A0.lane.to),D=-Ue(ge,...pe)[1]/(Se.ax*ge.cx+Se.az*ge.cz),[N,H]=ae.opening.map(_=>D+_),J=ae.pier;Te(e.painted,0,N,-.125,.125,0,ae.height),Te(e.painted,H,Eo(pe,De),-.125,.125,0,ae.height);for(const _ of[N-J.width,H])Te(e.painted,_,_+J.width,-.37/2,J.depth/2,0,J.height);Te(e.painted,N,H,-.125,.125,ae.height,J.height),Te(e.painted,N-.46,H+.46,-.23,.23,J.height,J.height+.1);for(let _=0;_<14;_++)Te(e.ironB,H-.042,H,.11+_*.106,.126+_*.106,.05,1.95);for(const _ of[.05,.88,1.92])Te(e.ironB,H-.046,H,.11,1.51,_,_+.04)}const z1=[...A0.planter.ring,...Lt.cap.ring.slice(1,-1).reverse()];class qt{constructor(o,t,s=!0){X(this,"mats",[]);X(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new _n(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Mo(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[f,h]of o)t.push(f,h,-Math.abs(f)*.35),s.push(f/e+.5,h),n.push(0,0,1);const a=[];for(let f=1;f<o.length-1;f++)a.push(0,f,f+1);const r=new Nt;return r.setAttribute("position",new Ke(t,3)),r.setAttribute("normal",new Ke(n,3)),r.setAttribute("uv",new Ke(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function r1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[f,h]of t)s.push(f,h,-Math.abs(f)*o-h*h*.12),n.push(f/e+.5,h);const a=[];for(let f=1;f<t.length-1;f++)a.push(0,f,f+1);const r=new Nt;return r.setAttribute("position",new Ke(s,3)),r.setAttribute("uv",new Ke(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function i1(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,f=o.length/3,h=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,u=1-Math.abs(i)*.3,l=r+i*.55;h.push([Math.cos(l)*u,Math.sin(l)*u,.25+Math.abs(i)*.1])}for(const c of h)o.push(c[0],c[2],c[1]),t.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<h.length-1;c++)s.push(f,f+c,f+c+1)}const n=new Nt;return n.setAttribute("position",new Ke(o,3)),n.setAttribute("uv",new Ke(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function ci(e=22,o=.75){const t=[],s=[],n=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let h=0;h<e;h++){const c=(h/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),u=Math.cos(c),l=.028,v=t.length/3,d=g=>-g*g*.18*(.6+Math.abs(c)),p=4;for(let g=0;g<=p;g++){const w=g/p,m=w*o,x=l*(1-w*.6),k=i*m,z=.55+u*m,b=d(w)+Math.abs(i)*.05*w;t.push(k-u*x,z+i*x,b,k+u*x,z-i*x,b-.01),s.push(0,w,1,w)}for(let g=0;g<p;g++){const w=v+g*2;n.push(w,w+1,w+3,w,w+3,w+2)}}const f=new Nt;return f.setAttribute("position",new Ke(t,3)),f.setAttribute("uv",new Ke(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function li(e=2.6,o=34){const t=[],s=[],n=[],a=c=>new K(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),r=c=>a(Math.min(1,c+.01)).sub(a(Math.max(0,c-.01))).normalize();{const i=t.length/3;for(let u=0;u<=14;u++){const l=u/14,v=a(l),d=.035*(1-l*.8);t.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),s.push(.45,l,.55,l)}for(let u=0;u<14;u++){const l=i+u*2;n.push(l,l+1,l+3,l,l+3,l+2)}}const f=new K(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,u=a(i),l=r(i);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(v>0?3:0))%5)/5),p=new K(v*.78,.3-i*.35,0).addScaledVector(l,.5).normalize(),g=t.length/3,w=3;for(let m=0;m<=w;m++){const x=m/w,k=u.clone().addScaledVector(p,d*x).addScaledVector(f,-.22*d*x*x),z=.042*(1-x*.75);t.push(k.x-l.x*z,k.y-l.y*z,k.z-l.z*z,k.x+l.x*z,k.y+l.y*z+.004,k.z+l.z*z),s.push(0,x,1,x)}for(let m=0;m<w;m++){const x=g+m*2;n.push(x,x+1,x+3,x,x+3,x+2)}}}const h=new Nt;return h.setAttribute("position",new Ke(t,3)),h.setAttribute("uv",new Ke(s,2)),h.setIndex(n),h.computeVertexNormals(),h}const bn=new Ft,yn=new Fn,Sn=new Ls,Mn=new K,kn=new K;function Oe(e,o,t,s,n,a,r,f,h){Sn.set(n,a,r,"YXZ"),yn.setFromEuler(Sn),Mn.set(o,t,s),kn.set(f,f,f),bn.compose(Mn,yn,kn),e.add(bn,h)}function ht(e,o=0){return o===1?new ye(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new ye(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new ye(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function ko(e){return new ye(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function ui(e,o,t,s,n=[]){const a=new St;a.name="foliage";const r=Ye(20261212),f=new qt(Mo(),e.leaves),h=new qt(Mo(.55),e.leaves),c=new qt(Mo(.7),e.leaves),i=new qt(i1(3),e.bracts),u=new qt(i1(5),e.bracts,!1),l=new qt(ci(),e.fronds),v=new qt(li(),e.fronds),d=new qt(r1(.16),e.fronds),p=new qt(r1(.05,.2),e.leaves,!1),g=[],w=[],m=new qt(i1(3),e.bracts,!1),x=new qt(Mo(.5),e.bark,!1),k=new qt(r1(.035,.15),e.leaves,!0),z=Ye(4242),b=new Re,y=[],P=[],A=[],R=[],G=[],V=Math.max(.3,t),ue=(S,M,I,j,q,F,Z,W,Y=y)=>{const B=Math.hypot(j-S,q-M,F-I),he=new Gt(W,Z,B,7,1,!0);he.translate(0,B/2,0);const $=new K(j-S,q-M,F-I).normalize();he.applyQuaternion(new Fn().setFromUnitVectors(new K(0,1,0),$)),he.translate(S,M,I),Y.push(he)},de=(S,M,I,j,q)=>{const F=new R1(j,j>.3?2:1),Z=F.getAttribute("position");for(let W=0;W<Z.count;W++){const Y=new K().fromBufferAttribute(Z,W),B=1+.055*Math.sin(18*Y.x+13*Y.y+22*Y.z+S);Z.setXYZ(W,Y.x*B,Y.y*B*q,Y.z*B)}F.translate(S,M,I),g.push(F)},se=(S,M,I,j,q,F,Z=f,W=.09,Y,B=r)=>{de(S,M,I,j*.94,.85);const he=Math.round(q*V);for(let $=0;$<he;$++){const O=B()*2-1,le=B()*Math.PI*2,re=j*(.79+.14*Math.cbrt(B())),oe=Math.sqrt(1-O*O)*Math.cos(le),ce=Math.sqrt(1-O*O)*Math.sin(le),Me=S+oe*re,we=M+O*re*.85,xe=I+ce*re;if(!(we<.02))if(Y&&B()<Y.frac)Oe(Y.sc,Me,we,xe,B()*6,B()*6,B()*6,Y.size*E(B,.7,1.3),Y.col());else{const T=Math.atan2(oe,ce);Oe(Z,Me,we,xe,Math.acos(Math.max(-1,Math.min(1,O)))+E(B,-.5,.5),T+E(B,-.6,.6),E(B,-.6,.6),W*E(B,.75,1.25),ht(B,F))}}};for(const S of n)se(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,f,.092,S.flower==="red"?{col:()=>new ye(.72,E(r,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const te=Ye(2202),[ve,C]=ie(Be,9.66,-.94);ue(ve,Ee,C,ve,2.43,C,.055,.034);for(let S=0;S<58;S++){const M=E(te,.18,1.95);Oe(d,ve,2.43,C,-M,S*2.4,0,E(te,.48,.83),ht(te,2))}for(let S=0;S<16;S++){const[M,I]=ie(Be,E(te,10,12.8),E(te,-1,1));se(M,E(te,3.12,3.54),I,E(te,.36,.67),280,2,f,.12,void 0,te)}const L=Ye(3164);for(let S=0;S<7;S++){const M=1.45+S*.64,I=-145.1-.5036*M-1.32,j=52.7-.864*M+.77,q=E(L,.39,.7);ue(I,0,j,I,q,j,.095,.073);for(let F=0;F<19;F++)Oe(l,I,q,j,-E(L,.2,1.32),2.4*F+S,0,E(L,.51,.86),ht(L,2))}for(const S of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[I,j]=ie(ot,M,S*.97);for(const q of[-.23,0,.23])for(let F=0;F<32;F++)Oe(d,I+q*ot.ax,.313,j+q*ot.az,-E(L,.18,1.35),2.4*F,0,E(L,.25,.49),ht(L,2).multiplyScalar(F%4?1:2.4))}const ae=Z1.trees[0],[pe,De]=ae.point;ue(pe,0,De,pe,1.55,De,.068,.044),se(pe,1.65,De,.65,820,1,f,.08),R.push({x:pe,z:De,r:.14});const Se=()=>p1([...[f,h,c,i,u,l,v,d,p,m,x,k].flatMap(S=>[S.mats,S.cols]),R,G,g,w,y,P,A,b.idx]),Te=o.beds;for(let S=0;S<Te.length;S++){const M=Te[S];if(M.width<.3)continue;const[I,j]=Ue(Pt,M.x,M.z),q=I>.7&&I<2.2&&j<0&&j>-1.55,F=M.lane==="cervantes"&&(q||d1(M.x,M.z))?Se():void 0,Z=Te[S-1];Z&&Z.lane===M.lane&&Math.hypot(Z.x-M.x,Z.z-M.z)<.9;const W=Math.floor(M.s/6.5)+(M.nx>0?100:0),Y=Ye(W*7919+M.lane.length*31)(),B=M.width;{const he=Math.min(.42,B*.55),$=[new ye(.85,.8,.72),new ye(.75,.22,.42),new ye(.45,.3,.75),new ye(.9,.55,.08)][Math.floor(Ye(W*31+7)()*4)];B>.8&&S%3===1&&se(M.x,.45,M.z,Math.min(.5,B*.4),180,0,f,.08),se(M.x,.18,M.z,he,150,0,f,.07,{col:()=>$.clone().multiplyScalar(E(r,.8,1.1)),frac:.16,sc:u,size:.026})}{const he=M.lane==="garden"?Ee:0,$=-M.nz,O=M.nx;if(S%2===0&&B>.35){const re=new h1(1,12,6,0,Math.PI*2,0,Math.PI/2);re.scale(Math.min(.6,B*.6),.2+.06*z(),.45),re.rotateY(Math.atan2(M.nx,M.nz)),re.translate(M.x,he+.08,M.z),w.push(re);const oe=Ye(S*977+W)();if(oe<.5){const ce=Math.min(.62,B*.5)*E(z,.85,1.15);se(M.x,he+.14+ce*.75,M.z,ce,560,0,f,.095,z()<.35?{col:()=>new ye(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,z)}else if(oe<.72){const ce=oe>.56,Me=Math.round(120*V);for(let we=0;we<Me;we++){const xe=z()*Math.PI*2,T=Math.sqrt(z())*Math.min(.32,B*.4),Q=M.x+Math.cos(xe)*T,ne=M.z+Math.sin(xe)*T,ze=E(z,.5,.9)*(1-T*.8),Fe=new ye(E(z,.12,.2),E(z,.2,.28),E(z,.12,.18));Oe(k,Q,he+.1,ne,E(z,-.35,.35)+(T>.2?.2:0),z()*6.3,E(z,-.3,.3),ze,Fe),ce&&z()<.45&&Oe(u,Q+E(z,-.03,.03),he+.1+ze*.95,ne+E(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ye(E(z,.32,.42),E(z,.2,.26),E(z,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const we=Me/16*Math.PI*2+z()*.3,xe=Me<5?E(z,.15,.4):E(z,.6,1.15),T=new ye(E(z,.17,.22),E(z,.26,.32),E(z,.22,.27));Oe(d,M.x,he+.16,M.z,-xe,we,0,E(z,.75,1),T)}R.push({x:M.x,z:M.z,r:.3})}}const le=Math.round(E(z,2,6)*V);for(let re=0;re<le;re++){const oe=B/2+.16+Math.pow(z(),2)*.4,ce=E(z,-.35,.35),Me=M.x-M.nx*oe+$*ce,we=M.z-M.nz*oe+O*ce;z()<.7?Oe(m,Me,he+.004,we,-Math.PI/2+E(z,-.2,.2),z()*6.3,0,E(z,.025,.04),ko(z)):Oe(x,Me,he+.006,we,-Math.PI/2+E(z,-.25,.25),z()*6.3,0,E(z,.05,.08),new ye(E(z,.45,.6),E(z,.3,.4),E(z,.12,.18)))}}if(Y<.2){const he=.75+.35*Ye(W*13)(),$=new to(.62,he,Math.min(B,.95)*.9);$.lookAt(new K(M.nx,0,M.nz)),$.translate(M.x,he/2,M.z),g.push($);const O=340;for(let le=0;le<O*V;le++){const re=r(),oe=E(r,-.3,.3),ce=Math.min(B,.95)*.45,Me=re<.35?E(r,-ce,ce):(re<.7?-1:1)*(ce-.002),we=M.x-M.nz*oe+M.nx*Me,xe=M.z+M.nx*oe+M.nz*Me,T=re<.35?he-.002:E(r,.05,he);Oe(h,we,T,xe,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.065*E(r,.8,1.2),ht(r,1))}}else if(Y<.62){if(S%2===0){const he=Math.min(.55,B*.55),$=Y<.52;se(M.x,he*.95,M.z,he,160,0,f,.07,$?{col:()=>new ye(E(r,.3,.4),E(r,.45,.55),E(r,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new ye(.75,E(r,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(Y<.8){if(S%2===0){const he=Math.round(16*V);for(let $=0;$<he;$++){const O=r()*Math.PI*2,le=E(r,.3,1.1);Oe(c,M.x+E(r,-.2,.2),E(r,.05,.3),M.z+E(r,-.2,.2),-le,O,0,E(r,.22,.38),ht(r,0))}}}else if(Y<.88&&S%6===0&&B>.6){for(let he=0;he<3;he++){const $=he/3*Math.PI*2+r(),O=E(r,.38,.5);se(M.x+Math.cos($)*.22,O*.95+E(r,0,.25),M.z+Math.sin($)*.22,O,200,0,f,.075,{col:()=>new ye(.9,.86,.78),frac:.05,sc:u,size:.02})}R.push({x:M.x,z:M.z,r:.35})}else se(M.x,.18,M.z,.3,90,0,f,.07);F==null||F()}{((j,q,F,Z,W)=>{for(let Y=0;Y<W*V;Y++){const B=z()*q,$=(z()<.5?-1:1)*(F-.03-Math.pow(z(),3)*.4),O=j.ox+j.ax*B+j.cx*$,le=j.oz+j.az*B+j.cz*$;z()<.62?Oe(m,O,Z+.006,le,-Math.PI/2+E(z,-.45,.45),z()*6.3,E(z,-.3,.3),E(z,.04,.065),ko(z).multiplyScalar(E(z,.85,1.25))):Oe(x,O,Z+.012,le,-Math.PI/2+E(z,-.6,.6),z()*6.3,E(z,-.6,.6),E(z,.07,.11),new ye(E(z,.42,.58),E(z,.28,.38),E(z,.1,.16)))}})(Je,lt,Ne,qe,64);const M=Ye(60613);((j,q,F,Z,W,Y)=>{for(let B=0;B<Y;B++){const he=E(M,q,F),O=(B%2===0?-1:1)*(Z-E(M,.28,.8)),le=Math.round(E(M,7,15));for(let re=0;re<le;re++){const oe=Math.pow(M(),.7)*E(M,.16,.32),ce=M()*Math.PI*2,Me=he+Math.cos(ce)*oe*1.6,we=Math.max(-Z+.22,Math.min(Z-.22,O+Math.sin(ce)*oe)),xe=j.ox+j.ax*Me+j.cx*we,T=j.oz+j.az*Me+j.cz*we;if(M()<.72)Oe(m,xe,W+.006+re*4e-4,T,-Math.PI/2+E(M,-.3,.3),M()*6.3,E(M,-.25,.25),E(M,.075,.11),ko(M).multiplyScalar(E(M,1,1.3)));else{const ne=M()<.5?new ye(E(M,.5,.62),E(M,.33,.42),E(M,.1,.15)):new ye(E(M,.32,.42),E(M,.2,.26),E(M,.08,.12));Oe(x,xe,W+.02,T,-Math.PI/2+E(M,-.7,.7),M()*6.3,E(M,-.9,.9),E(M,.11,.16),ne)}}}})(Je,1,lt-.3,Ne,qe,3)}for(const S of o.climbers){const M=S.q[0]-S.p[0],I=S.q[1]-S.p[1],j=Math.hypot(M,I);if(j<1)continue;const q=M/j,F=I/j,[Z,W]=Ut(...S.p),Y=Z>29&&Z<29.6&&W<-1.7&&W>-2.1,B=Z>8&&Z<26.1&&Math.abs(W)<2.3||Y?Se():void 0,he=Math.max(1,Math.floor(j/3.2));for(let $=0;$<he;$++){if(r()>.8&&S.base===void 0)continue;const O=($+.5)*(j/he)+(S.base===void 0?E(r,-.6,.6):0),le=S.base===void 0?E(r,1.4,2.6):j,re=S.p[0]+q*(S.stemAt??O)+S.n[0]*.12,oe=S.p[1]+F*(S.stemAt??O)+S.n[1]*.12;if(s(re,oe,.05))continue;const ce=0;ue(re-S.n[0]*.06,ce,oe-S.n[1]*.06,re-S.n[0]*.04,S.top*.7,oe-S.n[1]*.04,.045,.028);for(let we=0;we<2;we++){const xe=E(r,-.5,.5);r(),ue(re-S.n[0]*.04,S.top*.45,oe-S.n[1]*.04,re+q*xe-S.n[0]*.03,S.top-E(r,.3,.6),oe+F*xe-S.n[1]*.03,.018,.01)}const Me=Math.round(le*62*V);for(let we=0;we<Me;we++){const xe=E(r,-.5,.5)*le,T=Math.pow(r(),.7),Q=S.top+.2-T*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(xe*1.4));if(Q<.25)continue;const ne=.08+E(r,0,.3)*(1-T*.6)+(Q>S.top-.25?E(r,-.35,.05):0),ze=E(r,.14,.26),Fe=r(),He=Math.round(E(r,14,26)),Mt=ko(r);Fe<.25&&Mt.setRGB(E(r,.42,.55),E(r,.01,.03),E(r,.08,.14));for(let kt=0;kt<He+14;kt++){const Et=E(r,-1,1)*ze,h0=E(r,-1,.6)*ze,B0=E(r,-.4,1)*ze,$o=S.p[0]+q*(O+xe+Et)+S.n[0]*(ne+B0),uo=Q+h0,Ho=S.p[1]+F*(O+xe+Et)+S.n[1]*(ne+B0);if(!(uo<.15)&&!(s($o,Ho,-.05)&&uo<2))if(kt<He){const hs=Mt.clone().multiplyScalar(E(r,.8,1.15));Oe(i,$o,uo,Ho,r()*6,r()*6,r()*6,E(r,.045,.07),hs)}else Oe(f,$o,uo,Ho,r()*6,r()*6,r()*6,E(r,.08,.12),ht(r,1))}}for(const we of[1.2,2,2.8]){if(S.base!==void 0||we>S.top-.15||we<ce+.3)continue;const xe=S.p[0]+q*O+S.n[0]*.035,T=S.p[1]+F*O+S.n[1]*.035;b.obox(xe,T,q,F,le+.4,.008,we-.004,we+.004)}G.push({x:re,z:oe,kind:"cicada"})}B==null||B()}const ge=(S,M,I,j,q)=>{if(s(S,M,.3))return;const F=Ye(Math.round(S*1009+M*1709)),Z=Ye(Math.round(M*1777+S*379)),W=new K(S+E(F,-.14,.14),I*.49,M+E(F,-.14,.14));ue(S,0,M,W.x,W.y,W.z,.16,.11);const Y=q?6:5;for(let B=0;B<=Y;B++){const he=B*2*Math.PI/Y+E(F,-.25,.25),$=B===Y?0:j*E(F,.36,.52),O=new K(S+Math.cos(he)*$,I*(B===Y?.87:E(F,.65,.78)),M+Math.sin(he)*$);ue(W.x,W.y,W.z,O.x,O.y,O.z,.084,.043);for(let le=0;le<6;le++){const re=he+le*2.4,oe=j*E(F,.11,.27),ce=O.clone().add(new K(oe*Math.cos(re),j*E(F,-.025,.21),oe*Math.sin(re)));ue(O.x,O.y,O.z,ce.x,ce.y,ce.z,.034,.012);const Me=j*E(F,.14,.21);de(ce.x,ce.y,ce.z,Me*.82,.84);for(let we=0;we<18;we++){const xe=we*2.4+re,T=(we+.5)/9-1,Q=Math.sqrt(1-T*T),ne=new K(Math.cos(xe)*Q,T*.84,Math.sin(xe)*Q).multiplyScalar(Me),ze=ce.clone().addScaledVector(ne,.53),Fe=ce.clone().add(ne);ue(ce.x,ce.y,ce.z,Fe.x,Fe.y,Fe.z,.011,.004);for(let He=0;He<Math.ceil(6+6*V);He++){const Mt=Fe.clone().lerp(ze,Z()*.42);Oe(f,Mt.x,Mt.y,Mt.z,E(Z,.55,2.25),Math.PI/2-xe+E(Z,-1.35,1.35),E(Z,-.75,.75),E(Z,.1,.18),ht(Z,le%3===0?2:0))}}}}R.push({x:S,z:M,r:.3}),G.push({x:S,z:M,kind:"cicada"})},D=(S,M,I)=>{const j=S+E(r,-.4,.4),q=M+E(r,-.4,.4);ue(S,0,M,j,I,q,.26,.2,P),ue(j,I-.6,q,j,I+.15,q,.3,.34,P);const F=26;for(let Z=0;Z<F;Z++){const W=Z%3===0,Y=W?E(r,.35,.75):E(r,-.45,.1),B=Z*2.399+r()*.25;Oe(v,j,I+(W?.12:0),q,Y,B,E(r,-.15,.15),(W?.75:1)*E(r,.9,1.15),ht(r,2))}R.push({x:S,z:M,r:.35})},N=(S,M,I)=>{ue(S,0,M,S,I*.3,M,.12,.1);const j=new Gt(.06,.5,I-.7,10,6),q=j.getAttribute("position");for(let Z=0;Z<q.count;Z++){const W=q.getY(Z)/(I-.7)+.5,Y=Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*.5+.04,B=Math.atan2(q.getZ(Z),q.getX(Z)),he=Y*(.9+.15*Math.sin(B*5+W*9));q.setXYZ(Z,Math.cos(B)*he,q.getY(Z),Math.sin(B)*he)}j.computeVertexNormals(),j.translate(S,.7+(I-.7)/2,M),g.push(j);const F=Math.round(1700*V);for(let Z=0;Z<F;Z++){const W=r(),Y=.6+W*(I-.6),B=.55*Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,he=r()*Math.PI*2;Oe(h,S+Math.cos(he)*B,Y,M+Math.sin(he)*B,E(r,-1.2,0),he+Math.PI/2,E(r,-.5,.5),E(r,.13,.18),ht(r,1))}};ge(-149.3,37,4.6,2.6,!0),ge(-147.2,42.8,4.2,2.4,!0),ge(-168.46,11.7,6,3.4,!1),ge(-163,15.9,5.2,3,!1),ge(-175.35,7,4.4,3,!0),ge(-157.2,61.8,4,2.2,!0),ge(-139,47,5,3,!1),ge(-166.5,79.7,4.2,2.4,!0);const H=Se();D(-188.4,75.6,9),H();for(const[S,M,I]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])D(S,M,I);for(const[S,M,I]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])N(S,M,I);const J=(S,M,I)=>{for(let q=0;q<34;q++){const F=q/34,Z=.15+F*1.15,W=new ye(E(r,.1,.14),E(r,.2,.25),E(r,.15,.19));Oe(d,S,.04,M,-Z,q*2.399+r()*.2,0,I*(1.05-F*.45)*E(r,.9,1.1),W)}R.push({x:S,z:M,r:.35*I+.2})},_=(S,M,I=1)=>{for(let j=0;j<12;j++){const q=r()*6.3,F=E(r,.1,.6);ue(S,0,M,S+Math.sin(q)*Math.sin(F)*.5*I,Math.cos(F)*.5*I,M+Math.cos(q)*Math.sin(F)*.5*I,.012*I,.01*I),Oe(d,S+Math.sin(q)*Math.sin(F)*.5*I,Math.cos(F)*.5*I,M+Math.cos(q)*Math.sin(F)*.5*I,-F-.2,q,E(r,-.3,.3),E(r,.5,.75)*I,ht(r,0))}for(let j=0;j<4;j++){const q=S+E(r,-.25,.25),F=E(r,.85,1.1)*I,Z=M+E(r,-.25,.25);ue(S,0,M,q,F,Z,.009*I,.005*I),Oe(u,q,F,Z,0,r()*6,1.4,.06,new ye(.8,.28,.03))}R.push({x:S,z:M,r:.4})};D(-169.9,11.6,5.4),D(-169.7,28.4,4.3),_(-178.87,26.5,2.4),_(-178.15,26.19,2.1),_(-172.2,28.4),J(-178,28.1,.75),J(-183.1,12.5,.9),J(-169.4,12.2,.7);const U=(S,M,I,j,q,F,Z=0)=>{const W=Math.hypot(I-S,j-M),Y=(I-S)/W,B=(j-M)/W,he=new to(W-Z,q-.08,F-.1);he.rotateY(-Math.atan2(B,Y)),he.translate((S+I-Z*Y)/2,(q-.08)/2,(M+j-Z*B)/2),g.push(he);const $=Math.round(W*F*260*V);for(let O=0;O<$;O++){const le=E(r,0,W-Z),re=r();let oe=E(r,-.5,.5)*F,ce=E(r,.05,q);re<.4?ce=q+E(r,-.04,.02):oe=(re<.7?-.5:.5)*F+E(r,-.03,.03),Oe(h,S+Y*le-B*oe,ce,M+B*le+Y*oe,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.07*E(r,.8,1.2),ht(r,1))}for(let O=.3;O<W-Z;O+=.6)R.push({x:S+Y*O,z:M+B*O,r:F*.5+.05})};for(const[S,M,I]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){U(...ie(tt,S,1.23),...ie(tt,M,1.23),I,.59);for(let j=S+.28;j<M;j+=.47){const[q,F]=ie(tt,j,1.11);se(q,I-.1,F,.24,95,0,f,.072,{col:()=>new ye(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const S of[-1,1]){const M=ie(ot,-.3,S*1.6),I=ie(ot,-3.7,S*1.6);U(...M,...I,S>0?1.1:.74,.68)}U(Ce.x0+.6,Ce.z1-.55,Ce.x1-2.2,Ce.z1-.55,.85,.7),U(Ce.x0+.5,Ce.z0+.8,Ce.x0+.5,Ce.z1-2.6,.95,.7),U(Ce.x0+1.2,Ce.z0+.5,Ce.x1-3,Ce.z0+.5,.8,.6);{const S=Math.round(9e3*V);for(let M=0;M<S;M++){const I=E(r,Ce.x0+.9,Ce.x1-.3),j=E(r,Ce.z0+.9,Ce.z1-1);if(w1(I,j))continue;const q=new ye(E(r,.05,.1),E(r,.12,.2),E(r,.025,.045));Oe(p,I,0,j,E(r,-.35,.35),r()*6.3,E(r,-.3,.3),E(r,.06,.11),q)}}for(const S of Z1.trees.slice(1)){const[M,I]=S.point;ue(M,0,I,M,S.trunk+.54,I,.065,.04),se(M,S.trunk+S.crownHeight/2,I,S.crown/2,960,1,f,.076),R.push({x:M,z:I,r:.15})}for(const S of t0.cypresses)N(S.at[0],S.at[1],S.height);for(const S of ao.planters){const M=(S.o[0]+S.o[1])/2;U(...ie(Pt,S.s[0],M),...ie(Pt,S.s[1],M),S.planting.height,.34);for(let I=S.s[0]+.2;I<S.s[1];I+=.37){const[j,q]=ie(Pt,I,M);se(j,E(L,1.14,1.38),q,.245,126,0,f,.068,{col:()=>new ye(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const S of Fo){const[M,I,j,q]=S;for(let F=0;F<3800*V;F++){const Z=r(),W=r(),Y=B=>(1-W)*(M[B]+(I[B]-M[B])*Z)+W*(q[B]+(j[B]-q[B])*Z);Oe(p,Y(0),.098,Y(1),E(r,-.38,.38),r()*6.28,0,E(r,.035,.076),ht(r,2))}}for(const S of[-1,1]){const[M,I]=ie(Xe,-1.55,S*1.34);for(let F=0;F<24;F++)Oe(c,M,qe+.08,I,-E(L,.14,.83),F*2.4,0,E(L,.65,1.42),ht(L,0));const[j,q]=ie(Xe,gt-1.65,S*.83);b.obox(j,q,1,0,.013,.013,2.82,3.46),se(j,2.78,q,.36,325,1,f,.075);for(let F=0;F<6;F++){const Z=F*2.39;for(let W=0;W<11;W++)Oe(f,j+Math.cos(Z)*.22,2.73-W*.05,q+Math.sin(Z)*.22,2.1,Z+W,0,.135,ht(L,0))}}D(-122.57,81.95,7.1),ge(-138.07,82.45,4.3,2.2,!0),ge(-142.07,86.45,5.7,3.4,!1),ge(-139.07,98.45,5.5,2.6,!1);for(const[S,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])_(S,M,2.6);U(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const M=S/32,I=-138.39+M*3.68,j=90.36+M*8.22;se(I,E(L,1.27,1.48),j,E(L,.21,.32),90,1,f,.085,{col:()=>new ye(.71,.024,.04),frac:.085,sc:u,size:.057})}U(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)se(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,f,.08,{col:()=>new ye(.71,.024,.04),frac:.09,sc:u,size:.055});U(-135.95,83.3,-125,82.1,1.15,.65),U(-124.9,82.1,-118.3,83.5,1.14,.69),U(-118.2,86.22,-117.1,93.57,1.04,.85),U(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])_(S,M,2.38);ge(-112.4,84.9,5.7,3.3,!1),D(-111.8,89.3,8.7),N(-115.2,86.8,5.4);const ee=[f.build("leaves"),h.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),u.build("flowers"),l.build("fan-palms"),v.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),m.build("fallen-petals"),x.build("dry-leaves"),k.build("herbs")];if(b.vertexCount){const S=new Ie(b.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,a.add(S)}for(const S of ee)S&&a.add(S);const fe=(S,M,I)=>{if(!S.length)return;const j=k0(S),q=new Ie(j,M);q.castShadow=!0,q.receiveShadow=!0,q.name=I,a.add(q)};return fe(y,e.bark,"trunks"),fe(P,e.palmBark,"palm-trunks"),fe(A,e.foliageCore,"hedge-cores"),fe(g,e.foliageCore,"foliage-cores"),fe(w,e.soilMound,"soil-mounds"),{group:a,obstacles:R,emitters:G}}function k0(e){const o=[],t=[],s=[],n=[];for(const r of e){const f=(r.index,r),h=o.length/3,c=f.getAttribute("position"),i=f.getAttribute("normal"),u=f.getAttribute("uv");for(let l=0;l<c.count;l++)o.push(c.getX(l),c.getY(l),c.getZ(l)),i?t.push(i.getX(l),i.getY(l),i.getZ(l)):t.push(0,1,0),u?s.push(u.getX(l),u.getY(l)):s.push(0,0);if(f.index)for(let l=0;l<f.index.count;l++)n.push(f.index.getX(l)+h);else for(let l=0;l<c.count;l++)n.push(h+l);r.dispose()}const a=new Nt;return a.setAttribute("position",new Ke(o,3)),a.setAttribute("normal",new Ke(t,3)),a.setAttribute("uv",new Ke(s,2)),a.setIndex(o.length/3>65535?new Gn(n,1):new In(n,1)),a.computeBoundingSphere(),a}let I0=[],J0=[];function zn(e,o,t,s,n=28){const a=new jn(e.map(([r,f])=>new st(r,f)),n);return a.translate(o,t,s),a}function P1(e,o,t=0){for(const s of It)if(f0(s,e,o).d<=s.hw+t)return!0;for(const s of ct)if(pt(s,e,o,t))return!0;return e>Ce.x0-t&&e<Ce.x1+t&&o>Ce.z0-t&&o<Ce.z1+t}function fi(){const e=[];for(const t of It)for(const s of vr(t,t.front))e.push([dt(s)]);e.push([dt(_t(Be,-2.6,vt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:s}of $1)for(const n of s)e.push([dt(_t(Be,n-V0/2-.04,n+V0/2+.04,t*(Ae+.25),t*(Ae+Io+.12)))]);e.push([dt(_t(Be,Qe.a0,Qe.a1,-Qe.hw,Qe.hw))]),e.push([dt(_t(Be,it.a0-.01,it.a1+.3,-1.7-.32,it.hw+.32))]),e.push([dt(_t(Je,-1,lt+1.05,-Ne-.3,Ne+.3))]),e.push([dt([[Ce.x0,Ce.z0],[Ce.x1,Ce.z0],[Ce.x1,Ce.z1],[Ce.x0,Ce.z1]])]);for(const t of Fo)e.push([dt(t)]);e.push([dt(N1)]),e.push([dt(_t(lo,-.4,4.55,-.6,.6))]),e.push([dt(_t(Xe,-1.2,gt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([dt(o)]),e}function dt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function Pn(e,o,t){for(const s of e){if(!Kt(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)Kt(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function z0(e){return(o,t,s,n,a,r,f)=>{const h=(t+s)/2,c=(n+a)/2,i=e.p[0]+e.d[0]*h+e.n[0]*c,u=e.p[1]+e.d[1]*h+e.n[1]*c;o.obox(i,u,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),r,f)}}function hi(e,o,t,s,n,a){const r=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],f=r(t,.02),h=r(s,.02),c=r(s,a),i=r(t,a),u=n-a*.38;e.awning.quad([f[0],n,f[1]],[i[0],u,i[1]],[c[0],u,c[1]],[h[0],n,h[1]]),e.awning.quad([i[0],u,i[1]],[i[0],u-.2,i[1]],[c[0],u-.2,c[1]],[c[0],u,c[1]]);const l=z0(o);for(const v of[t+.05,s-.05])l(e.ironB,v-.01,v+.01,0,a,u-.02,u)}function di(e,o,t,s,n){const a=z0(o),r=n/2;Qt(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-r,t+r,0,.95,s-.12,s);for(const d of[t-r+.1,t,t+r-.1])a(e.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);a(e.timber,t-r,t+r,.88,.95,s+.95,s+1);for(let d=t-r+.04;d<=t+r-.03;d+=.12)a(e.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){a(e.timber,t+d*r-.035,t+d*r+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)a(e.ironB,t+d*r-.009,t+d*r+.009,p-.009,p+.009,s,s+.95)}const f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],h=s+2.55,c=f(t-r-.15,0),i=f(t+r+.15,0),u=f(t+r+.15,1.15),l=f(t-r-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([l[0],h-.42,l[1]],[u[0],h-.42,u[1]],[i[0],h,i[1]],[c[0],h,c[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),e.soffit.quad([c[0],h-.05,c[1]],[i[0],h-.05,i[1]],[u[0],h-.46,u[1]],[l[0],h-.46,l[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,h-.5,h-.42);for(const d of[-1,1])a(e.timberDark,t+d*(r+.05)-.05,t+d*(r+.05)+.05,0,1.05,h-.5,h-.42),a(e.timberDark,t+d*(r+.05)-.04,t+d*(r+.05)+.04,0,.08,h-1.1,h-.42)}function c1(e,o,t,s){const n=s-.51,[a,r]=ie(o,t,0);for(const f of[-.077,.077])for(const h of[-.077,.077])Pe(e.ironB,o,t+f-.006,t+f+.006,h-.006,h+.006,n,n+.245);Pe(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),Pe(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),I0.push(zn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),I0.push(zn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function Dn(e,o,t,s,n,a,r,f){const h=[o.d[0]*Math.cos(r)*f+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*f+o.n[1]*Math.sin(r)],c=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,u=c+h[0]*(s/2),l=i+h[1]*(s/2),v=[h[0]*f,h[1]*f];e.timber.obox(u,l,v[0],v[1],s,.035,n,n+.06),e.timber.obox(u,l,v[0],v[1],s,.035,a-.06,a);for(const d of[-1,1])e.timber.obox(u+h[0]*d*(s/2-.025),l+h[1]*d*(s/2-.025),v[0],v[1],.05,.035,n,a);for(let d=n+.08;d<a-.08;d+=.055)e.timber.obox(u,l,v[0],v[1],s-.08,.026,d,d+.035)}function bt(e,o,t,s,n,a,r,f=e.timber){o(f,t,t+.05,r,r+.035,n,a),o(f,s-.05,s,r,r+.035,n,a),o(f,t,s,r,r+.035,n,n+.06),o(f,t,s,r,r+.035,a-.06,a);for(let c=n+.08;c<a-.08;c+=.055)o(f,t+.04,s-.04,r+.005,r+.035-.004,c,c+.035)}function D1(e,o,t,s,n,a,r){const f=s/2+.06,h=.016;for(let c=t-f+.05;c<=t+f-.04;c+=.105)o(e.ironG,c-h/2,c+h/2,r-h,r,n-.02,a+.02);for(const c of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,r-h*1.4,r+.004,c-.012,c+.012),o(e.ironG,t-f-.01,t-f+.01,.01,r,c-.01,c+.01),o(e.ironG,t+f-.01,t+f+.01,.01,r,c-.01,c+.01);for(let c=n+.2;c<a-.1;c+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,r,c-.008,c+.008),o(e.ironG,t+f-.008,t+f+.008,.02,r,c-.008,c+.008);o(e.painted,t-f-.08,t+f+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,r+.05,n-.1,n-.03)}let Ao=[];function ls(e,o,t,s){e({obox:(a,r,f,h,c,i,u)=>Ao.push([a,r,u,s])},o-.01,o+.01,0,.002,t,t+.01)}function Qt(e,o,t,s,n,a){const r=s/2;ls(o,t,n-.11,r+.08);const f=.17;o(e.glass,t-r,t+r,-.02,.006,n,a),o(e.painted,t-r-.12,t-r,0,f,n-.02,a+.12),o(e.painted,t+r,t+r+.12,0,f,n-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,f,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,f-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-r,t+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,f+.07,n-.06,n),o(e.painted,t-r-.1,t+r+.1,0,f-.02,n-.11,n-.06)}function pi(e,o,t,s,n){const a=s/2,r=2.12,f=n()<.7?e.timber:e.timberDark;o(f,t-a,t+a,-.04,0,0,r);const h=s>1.15?2:1,c=s/h;for(let i=0;i<h;i++){const u=t-a+i*c;for(let l=0;l<3;l++){const v=.18+l*.64;o(f,u+.09,u+c-.09,0,.022,v,v+.52)}o(e.ironB,u+c*(i===0?.85:.15)-.015,u+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ls(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function us(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function T1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function vi(e,o,t){const s=z0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,f=Bn.some(({facade:c})=>[o.p,o.q].every(([i,u])=>c.some(([l,v])=>Math.hypot(i-l,u-v)<.001))),h=o.H>4.5;for(let c=0;c<a;c++){const i=r*(c+.5),u=t(),l=u<.62&&t()<.55;!f&&u<.62?(Qt(e,s,i,.8,1,2),l?(bt(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),bt(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(bt(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),bt(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&u<.8&&(Qt(e,s,i,.5,1.45,1.95),D1(e,s,i,.5,1.45,1.95,.1)),h&&t()<.85&&(Qt(e,s,i,.8,3.55,4.75),t()<.5?(bt(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),bt(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(bt(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),bt(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&us(e,s,i+.9,.3)}n>3&&t()<.6&&T1(e,s,n-.25,o.H)}function mi(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function gi(e,o,t,s){Qt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function fs(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,f=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:r,y:s+.14,z:f,hanging:!1})}function wi(e,o,t,s){const n=z0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),f=a/r,h=o.H>4.5;for(let c=0;c<r;c++){const i=f*(c+.5),u=t();if(u<.42?(Qt(e,n,i,.95,.85,1.95),t()<.6&&(bt(e,n,i-.46,i-.01,.86,1.94,.008),bt(e,n,i+.01,i+.46,.86,1.94,.008)),D1(e,n,i,.95,.85,1.95,.26),t()<.5&&us(e,n,i+.85,.32)):u<.62?pi(e,n,i,t()<.5?1:1.4,t):u<.78&&(Qt(e,n,i,.6,1.25,1.85),D1(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&u<.78&&t()<.6&&hi(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),h&&o.kind==="pool"&&t()<.5)di(e,o,i,3.3,Math.min(1.9,f*.8));else if(h){const l=t();if(l<.55){Qt(e,n,i,.9,3.55,4.85);const v=Tn(t)*1.3+.15,d=Tn(t)*1.3+.15;Dn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),Dn(e,o,i+.58,.46,3.55,4.85,d,1)}else l<.75?gi(e,n,i,3.3):l<.85&&(Qt(e,n,i,.9,3.55,4.85),bt(e,n,i-.46,i-.01,3.56,4.84,.06),bt(e,n,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&t()<.7&&fs(e,n,Math.min(a-.3,i+f*.5),2.25,s,o)}a>3&&t()<.75&&T1(e,n,.25,o.H),a>7&&t()<.5&&T1(e,n,a-.25,o.H)}function Tn(e){return e()}function xi(e,o){const t=z0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function zo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,r=o.H-.06,f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],h=f(-.05,.55),c=f(o.len+.05,.55),i=f(o.len+.05,-n),u=f(-.05,-n),l=Math.hypot(.55+n,a);e.roof.quadUV([h[0],r,h[1]],[c[0],r,c[1]],[i[0],r+a,i[1]],[u[0],r+a,u[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),e.soffit.quad([c[0],r-.05,c[1]],[h[0],r-.05,h[1]],[u[0],r+a-.05,u[1]],[i[0],r+a-.05,i[1]]),e.soffit.quad([h[0],r-.05,h[1]],[c[0],r-.05,c[1]],[i[0],r+a-.05,i[1]],[u[0],r+a-.05,u[1]]);const v=z0(o);for(let d=.18;d<o.len-.1;d+=.5)v(e.timberDark,d-.04,d+.04,0,.55-.12,r-.13,r-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const w=new Gt(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(d+o.d[0]*g-o.n[0]*.028,r+.018,p+o.d[1]*g-o.n[1]*.028),J0.push(w)}}v(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),v(e.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),v(e.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const d of[-.05,o.len+.05]){const p=f(d,.55),g=f(d,-n);e.stucco.quad([p[0],r-.05,p[1]],[g[0],r-.05,g[1]],[g[0],r+a-.03,g[1]],[p[0],r-.03,p[1]]),e.stucco.quad([p[0],r-.03,p[1]],[g[0],r+a-.03,g[1]],[g[0],r-.05,g[1]],[p[0],r-.05,p[1]])}}function C0(e,o,t,s,n,a,r,f){const h=new L0;h.moveTo(-t,s),h.lineTo(-a,s),h.lineTo(-a,r),h.absarc(0,r,a,Math.PI,0,!0),h.lineTo(a,s),h.lineTo(t,s),h.lineTo(t,n),h.lineTo(-t,n),h.lineTo(-t,s);const c=new eo(h,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,u]=ie(e,o,0),l=new Ft().makeBasis(new K(e.az,0,-e.ax),new K(0,1,0),new K(e.ax,0,e.az));return l.setPosition(i,0,u),c.applyMatrix4(l),c}function Pe(e,o,t,s,n,a,r,f){const[h,c]=ie(o,(t+s)/2,(n+a)/2);e.obox(h,c,o.ax,o.az,s-t,a-n,r,f)}function bi(e){const o=new Re,t=new St;t.name="architecture";const s=new Re,n={stucco:new Re,painted:new Re,glass:new Re,timber:new Re,timberDark:new Re,ironG:new Re,ironB:new Re,terra:new Re,eaveClay:new Re,roof:new Re,lantern:new Re,ceramic:new Re,rubber:new Re,soffit:new Re,pane:new Re,awning:new Re,shutterG:new Re,coir:new Re,hose:new Re},a=[],r=[],f=[],h=[],c=at(At.origin,At.along),i=[];I0=[],J0=[],Ao=[];const u=fi();for(const D of fa)u.push([dt(D)]);const l=un.filter(D=>!D.passage||D.passage==="Calle Elena covered walkway").map(D=>[dt(D.ring),...D.holes.map(dt)]);let v=[];try{v=O1.difference(O1.union(l[0],...l.slice(1)),...u)}catch(D){console.warn("pilot: clipping failed",D),v=l.map(N=>N)}const d=(D,N)=>{for(const H of un)if(Kt(D,N,H.ring)){const J=p0(H.id)/4294967296;return H.floors>=2?5.75+J*.5:H.floors===1?3.15+J*.3:2.6}return 5.9};for(const D of v){const N=D[0];if(Math.abs(To(N))<1.5)continue;let H=0,J=0;for(const fe of N)H+=fe[0],J+=fe[1];H/=N.length,J/=N.length;let _=d(H,J);if(!Kt(H,J,N)){const fe=N[0],S=N[1];_=d((fe[0]+S[0])/2+.01,(fe[1]+S[1])/2+.01)}n.stucco.seed=p0(String(H.toFixed(1)))%997/997;const U=Ye(p0(H.toFixed(1)+"/"+J.toFixed(1)))()<.62,ee=D.map((fe,S)=>{const M=fe.slice(0,-1),I=To(M);return(S===0?I>0:I<0)?M:M.slice().reverse()});for(const fe of ee)for(let S=0;S<fe.length;S++){const M=fe[S],I=fe[(S+1)%fe.length],j=I[0]-M[0],q=I[1]-M[1],F=Math.hypot(j,q);if(F<.05)continue;const Z=[j/F,q/F],W=[Z[1],-Z[0]],[Y,B]=Ue(nt,(M[0]+I[0])/2,(M[1]+I[1])/2);(Y>-2&&Y<32&&Math.abs(B)<12?s:n.stucco).quad([I[0],-.02,I[1]],[M[0],-.02,M[1]],[M[0],_,M[1]],[I[0],_,I[1]],0,-.02);const $=(M[0]+I[0])/2+W[0]*.5,O=(M[1]+I[1])/2+W[1]*.5;if(ha($,O))continue;let le="back";for(const xe of It)f0(xe,$,O).d<xe.front+.6&&(le="lane");$>Ce.x0&&$<Ce.x1&&O>Ce.z0&&O<Ce.z1&&(le="pool");{const xe=O>68?y1:b1,T=xe[0]-$,Q=xe[1]-O,ne=Math.hypot(T,Q);le==="back"&&ne<30&&(T*W[0]+Q*W[1])/ne>.55&&F>2.5&&(le="pool")}const re=pt(ct[0],$,O,.6)||pt(ct[1],$,O,.8)||pt(ct[3],$,O,.8);re&&(le="back");const ce=oa($,O)?p1([...Object.values(n).map(xe=>xe.idx),I0,J0,r,Ao]):void 0,Me={p:M,q:I,d:Z,n:W,len:F,H:_,kind:le};let we=.2;{const xe=(M[0]+I[0])/2,T=(M[1]+I[1])/2;for(;we<8&&Kt(xe-W[0]*we,T-W[1]*we,N);)we+=.2}if(le==="back"&&!re&&fe===ee[0]&&F>2.4){const xe=(M[0]+I[0])/2+W[0]*1.6,T=(M[1]+I[1])/2+W[1]*1.6;let ne=xe>K0.x0-12&&xe<K0.x1+12&&T>K0.z0-12&&T<K0.z1+12&&!Pn(v,xe,T);for(const ze of ct)pt(ze,xe,T,.6)&&(ne=!1);ne&&vi(n,Me,Ye(p0("b"+M[0].toFixed(2)+","+M[1].toFixed(2))))}if(le==="lane"||le==="pool"){const xe=Ye(p0(M[0].toFixed(2)+","+M[1].toFixed(2)));wi(n,Me,xe,r),xe()<.35&&F>2&&f.push({p:M,q:I,n:W,top:Math.min(_,3.2)})}S<0||fe!==ee[0]||(U||le==="lane"||le==="pool"?F>.8&&zo(n,Me,we/2-.05):F>.3&&xi(n,Me)),ce==null||ce()}if(U&&Math.abs(To(N))>28&&Kt(H,J,N)){const fe=Ye(p0("ch"+H.toFixed(1))),S=H+(fe()-.5)*1.5,M=J+(fe()-.5)*1.5;Kt(S,M,N)&&mi(n,S,M,_-.1,1.7+fe()*.5)}try{n.painted.horizontal(ee[0],_,!0,void 0,ee.slice(1))}catch{}}const p=Be,g=6.15,w=vt;n.painted.horizontal(_t(p,0,w,-Ae-.26,Ae+.26),so,!1),Pe(n.stucco,p,0,w,-Ae-.3,Ae+.3,so,g);const{risers:m,rampLength:x,rampAcross:k}=wt.level;Pe(n.terra,p,m[2]+.04,w,-Ae,k[0],0,Ee-.001),Pe(n.terra,p,wt.level.rampLength,w,k[0],Ae,0,Ee-.001),Pe(n.terra,p,Qe.a0,Qe.a1,-Qe.hw,Qe.hw,0,Ee-.001);const z=Ee/m.length;for(let D=0;D<2;D++){const N=m[D];Pe(n.painted,p,N,m[D+1],-Ae,k[0],0,(D+1)*z-.03),Pe(n.terra,p,N+.04,m[D+1],-Ae,k[0],(D+1)*z-.03,(D+1)*z),Pe(n.painted,p,N,N+.04,-Ae,k[0],(D+1)*z-.03,(D+1)*z+.004)}Pe(n.painted,p,m[2],m[2]+.04,-Ae,k[0],0,Ee+.004);{const D=k[0],N=Ae,H=ie(p,0,D),J=ie(p,0,N),_=ie(p,x,D),U=ie(p,x,N);n.rubber.quad([H[0],.005,H[1]],[J[0],.005,J[1]],[U[0],Ee,U[1]],[_[0],Ee,_[1]]),n.painted.quad([H[0],0,H[1]],[_[0],0,_[1]],[_[0],Ee,_[1]],[H[0],.005,H[1]])}const b=[];b.push(C0(p,-.3,Ae+.3,0,g,Ae-.05,1.72,.3)),b.push(C0(p,w-.3,Ae+.3,Ee-.01,g,1.15,Ee+1.42,.32));for(const[D,N]of[[w-.36,w-.3],[w+.02,w+.08]])for(const H of[-1,1])Pe(n.painted,p,D,N,H*1.15,H*Ae,Ee+1.37,Ee+1.45);for(const D of[-1,1])Pe(n.painted,p,w-.36,w+.08,D*1.15-.04,D*1.15+.04,Ee+1.37,Ee+1.45);for(const D of[-1,1])Pe(n.painted,p,-.36,-.28,D*(Ae-.05),D*(Ae+.3),1.67,1.75);const y=Qe;Pe(n.stucco,p,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4),Pe(n.stucco,p,y.a0,y.a1+.3,y.hw,y.hw+.3,0,3.4);const P=d0.opening/2+d0.pierWidth/2,A=Ee+d0.height,R=y.a1;for(const D of[-P,0,P]){const N=d0.pierWidth/2;Pe(n.painted,p,R-.13,R+.13,D-N,D+N,Ee,A),Pe(n.painted,p,R-.17,R+.17,D-N-.04,D+N+.04,A-.12,A)}Pe(n.painted,p,R-.14,R+.14,-y.hw,y.hw,A,A+d0.headHeight);for(const D of[-1,1]){const N=D*P/2,H=(P-d0.pierWidth)/2;for(let J=-4;J<=4;J++){const _=N+J*(H-.02)/4;Pe(n.ironG,p,R-.02,R+.02,_-.011,_+.011,Ee+.04,A-.08)}for(const J of[.05,.95,1.84,2.05])Pe(n.ironG,p,R-.034,R+.034,N-H,N+H,Ee+J,Ee+J+.045)}const G=it,V=Ee+2.25;for(const D of[-1,1]){Pe(n.stucco,p,G.a0,G.a1+.3,D*G.hw,D*(G.hw+.3),0,V),Pe(n.painted,p,G.a0,G.a1+.3,D*(G.hw-.04),D*(G.hw+.34),V,V+.07),Pe(n.painted,p,G.a0+.3,G.a1-.3,D*G.path,D*(G.path+.1),Ee,Ee+.16);const N=ie(p,D>0?G.a0+.4:G.a1-.4,D*G.hw),H=ie(p,D>0?G.a1-.4:G.a0+.4,D*G.hw);f.push({p:N,q:H,n:[-p.cx*D,-p.cz*D],top:V+.05});for(let J=G.a0+.6;J<G.a1-.4;J+=.6){const[_,U]=ie(p,J,D*(G.path+G.hw)/2+D*.05);h.push({x:_,z:U,nx:p.cx*D,nz:p.cz*D,width:G.hw-G.path-.12,lane:"garden",s:J})}}Pe(n.terra,p,G.a0,G.a1+.3,-1.7,G.hw,0,Ee-.001),Pe(n.painted,p,G.a1,G.a1+.2,-1.7,G.hw,Ee,V),f.push({p:ie(p,y.a0+.2,y.hw),q:ie(p,y.a1-.2,y.hw),n:[-p.cx,-p.cz],top:3.4}),f.push({p:ie(p,y.a1-.2,-y.hw),q:ie(p,y.a0+.2,-y.hw),n:[p.cx,p.cz],top:3.4});const ue=[],de=(D,N,H,J)=>{const[_,U]=ie(p,D,N);ue.push(new h1(J,14,10).translate(_,Ee+H,U))};for(const{side:D,along:N,width:H,height:J,bays:_}of $1){const U=(q,F,Z,W,Y,B,he)=>Pe(q,p,F,Z,D*Ae-Math.max(D*W,D*Y),D*Ae-Math.min(D*W,D*Y),Ee+B,Ee+he),ee=N-H/2,fe=N+H/2,S=6.55,M=V0/2,I=_[0]-M,j=_[1]+M;for(const[q,F]of[[0,I],[_[0]+M,ee-.1],[fe+.1,_[1]-M],[j,S-.44],[S+.44,w]])U(n.painted,q,F,-Io-.06,0,-Ee,2.65);U(n.painted,I,j,-.025,.016,-.04,Co),U(n.painted,ee-.1,fe+.1,-.3,0,J+.08,2.65),n.painted.horizontal(_t(p,ee-.1,fe+.1,D*Ae,D*(Ae+.27)),Ee+J+.08,!1),U(n.terra,ee-.1,fe+.1,-.26,-.025,0,Co);for(const q of _){const F=q-M,Z=q+M,W=Io,Y=Co;U(n.terra,F,Z,-W-.04,-.025,0,Y);const B=new L0;B.moveTo(-M,2.1),B.quadraticCurveTo(0,2.32,M,2.1),B.lineTo(M,2.65),B.lineTo(-M,2.65),B.closePath();const he=new eo(B,{depth:W+.05,bevelEnabled:!1,curveSegments:18}),[$,O]=ie(p,q,D*Ae+Math.min(D,0)*(W+.05));he.applyMatrix4(new Ft().makeBasis(new K(p.ax,0,p.az),new K(0,1,0),new K(p.cx,0,p.cz)).setPosition($,Ee,O));const le=new Ie(he,e.painted);le.castShadow=le.receiveShadow=!0,t.add(le);const re=(oe,ce,Me,we,xe,T,Q)=>U(oe,q+ce,q+Me,we-W,xe-W,Y+T,Y+Q);re(n.timberDark,-M,M,-.07,-.015,0,2.14),re(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])re(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),re(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])re(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const ce=-.33+oe*.11;re(n.timberDark,ce,ce+.106,.008,.017,.1,1.9)}re(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])re(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),re(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);de(q-.32,D*(Ae+W-.05),Y+.86,.034),U(n.painted,q-.37,q+.37,-.82,-.14,Y,Y+.004);for(let oe=0;oe<9;oe++){const ce=q-.32+.08*oe;U(n.ceramic,ce-.026,ce+.026,-.207,-.155,Y+.004,Y+.006)}for(const oe of[-1,1])for(let ce=0;ce<7;ce++){const Me=q+oe*.327,we=-.28-ce*.08;U(n.ceramic,Me-.026,Me+.026,we,we+.05,Y+.004,Y+.006)}U(n.coir,q-.29,q+.29,-.81,-.22,Y+.004,Y+.019),U(n.painted,F,F+.022,-.46,-.38,1.16,1.25)}U(n.timberDark,ee-.1,fe+.1,-.25,-.19,0,J+.08);for(const q of[ee,N]){const F=q+H/2;U(n.timberDark,q+.004,F-.004,-.19,-.16,.02,J);for(const[Z,W]of[[.12,.79],[.9,J-.1]]){for(const[Y,B]of[[0,.134],[.017,.126]]){const he=q+.06+Y,$=F-.06-Y,O=Z+Y,le=W-Y;for(const re of[he,$-.017])U(n.timberDark,re,re+.017,-.16,-B,O,le);for(const re of[O,le-.017])U(n.timberDark,he+.017,$-.017,-.16,-B,re,re+.017)}U(n.timber,q+.1,F-.1,-.151,-.144,Z+.04,W-.04)}}for(const q of[-.055,.055])de(N+q,D*(Ae+.132),.85,.03);U(n.painted,S-.44,S+.44,-.3,0,0,.97),U(n.painted,S-.44,S+.44,-.3,0,2.08,2.65),U(n.terra,S-.46,S+.46,-.25,.065,.96,1),U(n.timberDark,S-.44,S+.44,-.25,-.17,1,2.08),bt(n,U,S-.44,S,1,2.08,-.16),bt(n,U,S,S+.44,1,2.08,-.16),U(n.ceramic,ee-.245,ee-.115,0,.016,1.53,1.66),U(n.painted,5.58,5.9,0,.012,.17,.38);for(let q=0;q<5;q++)U(n.painted,5.62,5.86,.012,.025,.21+q*.03,.223+q*.03)}const se=new Ie(k0(ue),e.brass);se.name="elena-brass-knobs",t.add(se);const te=wt.signs[0],[ve,C]=ie(p,Math.min(te.along,x-te.width/2-.05),Ae);i.push({x:ve,z:C,y:Ee+te.up,nx:-p.cx,nz:-p.cz,text:te.text.join(" "),w:te.width});const L=wt.hatch;Pe(n.painted,p,L.along-L.width/2,L.along+L.width/2,Ae-.025,Ae,L.up-L.height/2,L.up+L.height/2);for(const D of[wt.lantern.along,6.95])c1(n,p,D,so);{const D=ie(p,-.3,Ae+.3),N=ie(p,-.3,-Ae-.3),H=N[0]-D[0],J=N[1]-D[1],_=Math.hypot(H,J),U=[H/_,J/_];zo(n,{p:D,d:U,n:[U[1],-U[0]],len:_,H:g})}{const D=Xt.gateway,N=D.opening[1],H=D.thickness/2,J=new L0;J.moveTo(-N-.16,0),J.lineTo(-N,0),J.lineTo(-N,D.archSpring),J.absellipse(0,D.archSpring,N,D.archCrown-D.archSpring,Math.PI,0,!0,0),J.lineTo(N,0),J.lineTo(N+.16,0),J.lineTo(N+.16,D.top-.13),J.quadraticCurveTo(0,D.top+.13,-N-.16,D.top-.13);const _=new eo(J,{depth:D.thickness,bevelEnabled:!1,curveSegments:24});_.rotateY(Math.atan2(ot.ax,ot.az));const[U,ee]=ie(ot,-H,0);_.translate(U,0,ee),b.push(_);const fe=new L0,S=D.top-.13;fe.moveTo(-.98,S-.02),fe.quadraticCurveTo(0,S+.27,.98,S-.02),fe.lineTo(.98,S+.065),fe.quadraticCurveTo(0,S+.355,-.98,S+.065);const M=new eo(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[I,j]=ie(ot,-.21,0);M.rotateY(Math.atan2(ot.ax,ot.az)).translate(I,0,j),b.push(M);for(const[$,O,le]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const re=le/2;Pe(n.ironB,ot,$-re,$+re,O-re,O+re,0,.004),Pe(n.rubber,ot,$-re+.011,$+re-.011,O-re+.011,O+re-.011,.004,.007),Pe(n.ironB,ot,$-.016,$+.016,O-.04,O+.04,.007,.009)}for(const $ of D.points){const O=Ue(ot,$[0],$[1])[1],le=Math.sign(O),re=(ne,ze,Fe,He,Mt,kt,Et)=>Pe(ne,ot,ze,Fe,Math.min(He*le,Mt*le),Math.max(He*le,Mt*le),kt,Et);re(n.stucco,-H,H,N+.15,Math.abs(O),0,D.height),re(n.painted,-H-.025,H+.025,N+.14,Math.abs(O),1.99,2.06);for(let ne=0;ne<=8;ne++){const ze=-.9+.091*ne,Fe=ne===0||ne===8?.018:.009;re(n.ironG,ze-Fe,ze+Fe,N-.044,N-.016,.045,1.99)}for(const ne of[.045,.26,1.01,1.78,1.96])re(n.ironG,-.92,-.15,N-.05,N,ne,ne+.032);for(const ne of[.23,1.54])re(n.ironB,-.22,-.1,N-.06,N+.04,ne,ne+.07);const oe=le>0?1.36:1.15;re(n.painted,.13,8.75,oe,oe+.18,0,le>0?2.78:1.88),re(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const ce=le>0?2.55:1.02,Me=le>0?1.62:1.07;re(n.timberDark,ce,ce+Me,oe-.03,oe,.62,2.02);for(let ne=0;ne<28;ne++)re(n.timber,ce,ce+Me,oe-.045,oe-.03,.63+ne*.049,.67+ne*.049);re(n.painted,ce-.065,ce+Me+.065,oe-.22,oe,.51,.6),re(n.terra,ce-.08,ce+Me+.08,oe-.24,oe,.6,.635);for(let ne=0;ne<=12;ne++){const ze=ce+Me*ne/12;re(n.ironG,ze-.011,ze+.011,oe-.212,oe-.19,.63,2.07)}for(const ne of[.7,1.46,2.04]){re(n.ironG,ce,ce+Me,oe-.22,oe-.18,ne,ne+.028);for(const ze of[ce,ce+Me])re(n.ironG,ze-.012,ze+.012,oe-.2,oe,ne,ne+.028)}for(const ne of[1.3,2.2,4.7,5.6,6.5,7.4])re(n.painted,ne-.4,ne+.4,.79,oe,0,.31),re(n.coir,ne-.36,ne+.36,.84,oe-.05,.31,.32);const[we,xe]=ie(ot,.16,le*1.01),[T,Q]=ie(ot,.16,le*2.38);f.push({p:[we,xe],q:[T,Q],n:[-ot.ax,-ot.az],top:2.42,base:1.65})}const q=u1.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const O=q.points[$],le=q.points[$+1],re=Math.hypot(le[0]-O[0],le[1]-O[1]),oe=[(le[0]-O[0])/re,(le[1]-O[1])/re],ce=[oe[1],-oe[0]],Me={p:O,d:oe,n:ce,H:q.height},we=z0(Me);we(n.stucco,$===1?.012:-.12,re,-q.thickness,0,0,q.height),we(n.painted,-.14,re+.14,-q.thickness-.03,.04,q.height,q.height+.065);const xe=(T,Q=0)=>[O[0]+T*oe[0]+Q*ce[0],O[1]+T*oe[1]+Q*ce[1]];if($)fs(n,we,ho.lamp.at,ho.lamp.y-.33,r,Me);else{const{centre:T,y:Q,tileW:ne,words:ze,gap:Fe}=ho.sign,[He,Mt]=xe(T-.04);i.push({x:He,z:Mt,y:Q,nx:ce[0],nz:ce[1],text:ze.join(" "),w:ze.join("").length*ne+2*Fe});const kt=q.doors[0],Et=Math.hypot(kt.at[0]-O[0],kt.at[1]-O[1]);for(let h0=0;h0<10;h0++){const B0=Et+kt.width*(h0/10-.5);we(n.timberDark,B0,B0+kt.width/10-.003,0,.046,0,kt.height)}we(n.ironB,Et-.07,Et-.035,.04,.1,1.07,1.14)}for(const T of ho.climbers.filter(Q=>Q.segment===$))f.push({p:xe(T.from),q:xe(T.to),n:ce,top:T.base+T.height-.17,base:T.base,stemAt:$===0?.36:void 0})}const F=At.doorWidth/2;Pe(n.painted,c,-2.5/2,At.wallWidth/2,-.09,.09,0,At.wallHeight+At.rise);for(const $ of At.steps){Pe(n.painted,c,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let O=0;O<6;O++){const le=$.width*(O/6-.5);Pe(n.terra,c,le,le+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const O=F*(2*$/9-1);Pe(n.timberDark,c,O,O+2*F/9-.003,-.115,-.086,At.rise,At.rise+At.doorHeight)}for(const $ of[-F-At.frame.width,F])Pe(n.painted,c,$,$+At.frame.width,-.15,.1,0,2.36);Pe(n.painted,c,-.55,.55,-.19,.14,2.35,2.425),Pe(n.ironB,c,.21,.27,-.165,-.11,1.31,1.37);const Z=u1.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[W,Y]=Z.points,B=at(Y,[W[0]-Y[0],W[1]-Y[1]]),he=Math.hypot(W[0]-Y[0],W[1]-Y[1]);Pe(n.painted,B,0,he,-.11,.11,0,Z.height+qe),Pe(n.painted,B,0,he,-.14,.14,Z.height+qe,Z.height+qe+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:ie(B,$,-.13),q:ie(B,$+2.12,-.13),n:[-B.cx,-B.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])Pe(n.ironB,tt,-1.015,-.665,$-.175,$+.175,0,.004),Pe(o,tt,-1.004,-.676,$-.164,$+.164,.004,.006);u0.forEach(($,O)=>{const le=qe*(O+1)/u0.length;Pe(n.painted,tt,$,u0[O+1]??ut,.02,.78,0,le-.005),Pe(o,tt,$-.016,$+.095,.01,.78,le-.043,le+.004)})}ii(n,e,t,i,f);const ae=Je,pe=6.05;Pe(n.stucco,ae,zt,lt,-Ne-.3,-Ne,0,pe),Pe(n.stucco,ae,zt,lt,Ne,Ne+.3,0,pe),Pe(n.painted,ae,zt,lt,-Ne,Ne,Rt,Rt+.25),Pe(n.stucco,ae,zt,lt,-Ne-.3,Ne+.3,pe-.2,pe),n.soffit.horizontal(_t(ae,zt,lt,-Ne,Ne),Rt,!1),b.push(C0(ae,zt-.3,Ne+.3,0,pe,Ne-.1,qe+1.48,.3)),b.push(C0(ae,lt-.3,Ne+.3,0,pe,1.1,qe+1.73,.3));{const[D,N]=ie(ae,3.4,0);c1(n,ae,3.4,Rt),a.push({x:D,y:Rt-.39,z:N}),r.push({x:D,y:Rt-.39,z:N,hanging:!0});const H=ie(ae,zt-.3,-Ne-.3),J=ie(ae,zt-.3,Ne+.3),_=J[0]-H[0],U=J[1]-H[1],ee=Math.hypot(_,U),fe=[_/ee,U/ee];zo(n,{p:H,d:fe,n:[fe[1],-fe[0]],len:ee,H:pe});const S=ie(ae,1.68,Ne-.01);i.push({x:S[0],y:qe+1.74,z:S[1],nx:-ae.cx,nz:-ae.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M of[-1,1]){const I=(j,q,F,Z,W,Y,B)=>Pe(j,ae,q,F,M*Ne-Math.max(M*Z,M*W),M*Ne-Math.min(M*Z,M*W),qe+Y,qe+B);I(n.painted,zt,7.1,0,.045,0,.14),I(n.timberDark,2.24,3.96,0,.084,0,2.3),I(n.painted,2.18,4.02,0,.26,0,.095),I(n.terra,2.23,3.97,.08,.24,.095,.11);for(const j of[2.33,3.11]){I(n.timber,j,j+.76,.084,.11,.11,2.22);for(const[q,F]of[[.2,.86],[.97,2.13]])I(n.timberDark,j+.08,j+.68,.11,.132,q,F),I(n.timber,j+.11,j+.65,.132,.145,q+.035,F-.035)}for(const j of[3.02,3.16])I(n.ironB,j,j+.034,.11,.19,.92,.98);I(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let j=0;j<18;j++)I(n.timber,5.16,5.88,.035,.056,1.04+.055*j,1.08+.055*j);I(n.terra,5.08,5.96,0,.13,.96,1)}}{const D=It.find(j=>j.id==="miguel-inner"),N=D.pts[D.pts.length-2],H=D.pts[D.pts.length-1],J=at(N,[H[0]-N[0],H[1]-N[1]]),_=Math.hypot(H[0]-N[0],H[1]-N[1]);b.push(C0(J,_-.6,2.6,0,3.6,.85,qe+2,.35));for(const j of[-1,1]){const q=(W,Y,B,he,$,O,le)=>Pe(W,Xe,Y,B,j>0?he:-$,j>0?$:-he,qe+O,qe+le);q(n.painted,-.36,gt-.94,1.27,1.55,0,3.4),q(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const W of[1.14,1.85]){for(const[Y,B]of[[.12,.84],[.95,2.15]])q(n.timber,W,W+.65,1.18,1.2,Y,B);q(n.ironB,W+.53,W+.58,1.13,1.19,.89,.95)}q(n.painted,1.03,2.63,1.03,1.265,0,.08);const F=ie(Xe,gt-1,j*.54),Z=ie(Xe,gt-1,j*1.7);f.push({p:F,q:Z,n:[-Xe.ax,-Xe.az],top:3.28,base:2.48})}n.soffit.horizontal(_t(Xe,-.35,gt,-1.27,1.27),Rt,!1),Pe(n.painted,Xe,-.35,gt,-1.4,1.4,Rt,Rt+.24);for(const j of[2.55,7.35])c1(n,Xe,j,Rt);for(const j of[-1,1]){const q=1.27*j,F=Math.min(q,q-j*.05),Z=Math.max(q,q-j*.05);Pe(n.timberDark,Xe,6.35,7.26,F,Z,qe,qe+2.14);for(let W=0;W<3;W++)Pe(n.timber,Xe,6.43,7.18,F-.02,Z+.02,qe+.16+W*.63,qe+.71+W*.63)}b.push(C0(Xe,gt-1.18,1.55,0,4,1.05,qe+1.68,.24));const U=ie(J,_-.6,2.6),ee=ie(J,_-.6,-2.6),fe=ee[0]-U[0],S=ee[1]-U[1],M=Math.hypot(fe,S),I=[fe/M,S/M];zo(n,{p:U,d:I,n:[I[1],-I[0]],len:M,H:3.6})}const De=(D,N)=>{const[H,J]=Ue(tt,D,N);return H>-.95&&H<4.3&&J<0},Se=(D,N)=>Pn(v,D,N),Te=(D,N)=>pt(ct[1],D,N,.35)||pt(ct[2],D,N,.35)||pt(ct[3],D,N,.35)||pt(ct[0],D,N,.1);for(const D of It){let N=0;for(let H=0;H+1<D.pts.length;H++){const J=D.pts[H],_=D.pts[H+1],U=Math.hypot(_[0]-J[0],_[1]-J[1]),ee=[(_[0]-J[0])/U,(_[1]-J[1])/U];for(const fe of[-1,1]){const S=[-ee[1]*fe,ee[0]*fe],M=.3;let I=null,j=null;const q=Z=>{if(I===null)return;const W=I,Y=Z,B=J[0]+ee[0]*((W+Y)/2)+S[0]*(D.hw+.06),he=J[1]+ee[1]*((W+Y)/2)+S[1]*(D.hw+.06),$=Qn(B,he);if(D.id==="cervantes"&&fe>0&&(H===2||H===1&&W>U-1.3)){I=null;return}if(D.id==="cervantes"&&H===2){const O=(re,oe,ce)=>[J[0]+ee[0]*re+S[0]*oe,ce,J[1]+ee[1]*re+S[1]*oe],le=[W,...W<ut&&Y>ut?[ut]:[],Y];for(let re=1;re<le.length;re++){const oe=le[re-1],ce=le[re],Me=.18+qe*Math.min(1,oe/ut),we=.18+qe*Math.min(1,ce/ut),xe=fe>0?.75:.87,T=1.62-xe;n.painted.quad(O(oe,xe,Me),O(oe,T,Me),O(ce,T,we),O(ce,xe,we)),n.painted.quad(O(oe,xe,0),O(oe,xe,Me),O(ce,xe,we),O(ce,xe,0)),n.painted.quad(O(ce,T,0),O(ce,T,we),O(oe,T,Me),O(oe,T,0))}I=null;return}n.painted.obox(B,he,ee[0],ee[1],Y-W,.12,0,$+.2),I=null},F=Z=>{if(j===null)return;const W=j,Y=Z;if(Y-W>.5){const B=D.front+.13,he=J[0]+ee[0]*((W+Y)/2)+S[0]*B,$=J[1]+ee[1]*((W+Y)/2)+S[1]*B,O=D.id==="cervantes"&&d1(he,$)?p1([n.stucco.idx,n.painted.idx]):void 0,le=1.85;n.stucco.obox(he,$,ee[0],ee[1],Y-W,.26,-.02,le),n.painted.obox(he,$,ee[0],ee[1],Y-W+.02,.32,le,le+.06),n.painted.obox(he,$,ee[0],ee[1],Y-W,.2,le+.06,le+.12),O==null||O();const re=[J[0]+ee[0]*W+S[0]*D.front,J[1]+ee[1]*W+S[1]*D.front],oe=[J[0]+ee[0]*Y+S[0]*D.front,J[1]+ee[1]*Y+S[1]*D.front];f.push({p:re,q:oe,n:[-S[0],-S[1]],top:le+.1})}j=null};for(let Z=0;Z<U;Z+=M){const W=Z+M/2,Y=J[0]+ee[0]*W+S[0]*(D.hw+.06),B=J[1]+ee[1]*W+S[1]*(D.hw+.06);let he=!Se(Y,B)&&!Te(Y,B);for(const He of It)He!==D&&f0(He,Y,B).d<He.hw+.1&&(he=!1);for(const He of ct)pt(He,Y,B,.05)&&(he=!1);Y>Ce.x0&&Y<Ce.x1&&B>Ce.z0&&B<Ce.z1&&(he=!1);const $=D.id==="pool-link"||D.id==="elena-north"&&W<Yn+8.8,O=D.id==="cervantes"&&fe>0&&Math.abs(Ue(c,Y,B)[0])<.72,le=D===Kn||D===V1&&(H>0||W>29.6||W<(fe>0?18.6:10)),re=D.id==="cervantes"&&fe<0&&De(Y,B);(O||$||le||re)&&(he=!1);const oe=D.id==="cervantes"&&d1(Y,B);he&&!oe&&I===null&&(I=Z),(!he||oe)&&q(Z);const ce=J[0]+ee[0]*W+S[0]*(D.front+.15),Me=J[1]+ee[1]*W+S[1]*(D.front+.15);let we=!Se(ce,Me)&&!Te(ce,Me)&&!P1(ce,Me,.3);for(const He of It)He!==D&&f0(He,ce,Me).d<He.front+.05&&(we=!1);Math.hypot(ce+145.08,Me-52.69)<3.3&&(we=!1),(le||re||$||D.id==="elena-north"&&fe>0&&W>33||D.id==="cervantes"&&fe>0&&N+W>12.5)&&(we=!1),we&&j===null&&(j=Z),we||F(Z);const xe=(D.hw+.15+D.front)/2,T=J[0]+ee[0]*W+S[0]*xe,Q=J[1]+ee[1]*W+S[1]*xe,[ne,ze]=Ue(tt,T,Q);!(ne>-.8&&ne<4.2&&ze<-.7&&ze>-3)&&he&&!Se(T,Q)&&!P1(T,Q,.1)&&Math.round(W/M)%2===0&&h.push({x:T,z:Q,nx:S[0],nz:S[1],width:D.front-D.hw-.2,lane:D.id,s:N+W})}q(U),F(U)}N+=U}}n.painted.obox((Ce.x0+Ce.x1)/2,Ce.z1+.1,1,0,Ce.x1-Ce.x0,.2,0,.5);const ge=(D,N,H=!0,J="")=>{if(!D.vertexCount)return;const _=new Ie(D.build(),N);_.castShadow=H,_.receiveShadow=!0,_.name=J,t.add(_)};ge(s,ns(),!0,"eva-whitewash"),ge(n.stucco,e.stucco,!0,"stucco"),ge(n.painted,e.painted,!0,"painted"),ge(n.glass,e.glass,!1,"glass"),ge(n.timber,e.timber,!0,"timber"),ge(n.timberDark,e.timberDark,!0,"timberDark"),ge(n.ironG,e.ironGreen,!0,"ironG"),ge(n.ironB,e.ironBlack,!0,"ironB"),ge(n.terra,e.terracotta,!0,"terra"),ge(n.eaveClay,e.pot,!0,"eave-course"),ge(n.roof,e.roof,!0,"roof"),ge(n.soffit,e.painted,!1,"soffit"),ge(n.lantern,e.lanternPane,!1,"lantern"),ge(n.pane,e.lanternPane,!1,"lantern-panes");{const D=new h1(.032,12,8);for(const N of a){const H=new Ie(D,e.bulb);H.position.set(N.x,N.y,N.z),H.scale.set(1,1.35,1),t.add(H)}}if(I0.length){const D=new Ie(k0(I0),e.ironBlack);D.castShadow=!0,D.receiveShadow=!0,D.name="lantern-iron",t.add(D)}if(J0.length){const D=new Ie(k0(J0),e.terracotta);D.castShadow=!0,D.receiveShadow=!0,D.name="tile-mouths",t.add(D)}ge(o,e.junctionStone,!0,"elena-inserts"),ge(n.ceramic,e.ceramicBlue,!1,"ceramic"),ge(n.awning,e.awning,!0,"awnings"),ge(n.shutterG,e.timberGreen,!0,"shutters-green"),ge(n.coir,e.coir,!1,"doormats"),ge(n.hose,e.hose,!0,"hose"),ge(n.rubber,e.rubber,!1,"rubber");for(const[D,N]of b.entries()){const H=new Ie(N,D<2?e.painted:e.stucco);H.castShadow=!0,H.receiveShadow=!0,t.add(H)}{const[D,N]=ie(Be,vt/2,0),[H,J]=ie(Je,lt/2,0),_=ee=>Math.min(Math.hypot(ee[0]-D,ee[1]-N),Math.hypot(ee[0]-H,ee[1]-J)),U=Ao.slice().sort((ee,fe)=>_(ee)-_(fe)).slice(0,24);ke.uStains.value.forEach((ee,fe)=>U[fe]?ee.set(U[fe][0],U[fe][1],U[fe][2],U[fe][3]):ee.set(0,0,0,0))}return{group:t,masses:v,lanterns:r,climbers:f,beds:h,signs:i,bulbs:a}}function yi(){return{stucco:pn(),stuccoWarm:pn(new ye(1,.97,.92),"stuccoWarm"),painted:yr(),glass:Pr(),timber:bo(new ye(.3,.15,.07),"timber"),timberDark:bo(new ye(.16,.085,.045),"timberDark"),timberBench:bo(new ye(.11,.07,.045),"timberBench"),ironGreen:M1(new ye(.035,.085,.055),"ironGreen"),ironBlack:M1(new ye(.018,.018,.02),"ironBlack"),terracotta:Mr(),rubber:kr(),roof:zr(),leaves:t1("leaves",.72),bracts:t1("bracts",.6),fronds:t1("fronds",.5),bark:vn(),palmBark:vn(new ye(.24,.19,.13),"palmbark"),pot:Tr(),ceramicBlue:Lo(null,new ye(.55,.62,.78),"ceramicBlue"),ceramicWhite:Lo(null,new ye(.8,.8,.76),"ceramicWhite"),coping:Cr(),steel:qr(),water:Rr(),poolTile:Gr(),awning:Dr(),lantern:mn(7),lanternPane:Ir(),bulb:mn(55),foliageCore:Ar(),brass:Er(),lawnLime:Le({key:"elena-rim",surface:`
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
}`}),junctionStone:Le({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Le({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:D0(new ye(.72,.68,.6),"cushion"),lounger:D0(new ye(.75,.74,.72),"loungerframe"),lifeRing:D0(new ye(.75,.12,.06),"lifering"),lifeRingWhite:D0(new ye(.8,.8,.78),"liferingw"),soil:D0(new ye(.12,.08,.05),"soil"),timberGreen:bo(new ye(.035,.11,.06),"timberGreen"),coir:_r(),hose:D0(new ye(.03,.22,.06),"hose"),soilMound:Lr()}}function Cn(e,o,t,s){const n=new Re,a=new Re,r=new Re;r.horizontal(o,hr);const f=o.map(([c,i],u)=>{const[l,v]=o[(u+o.length-1)%o.length],[d,p]=o[(u+1)%o.length],g=Math.hypot(p-v,d-l);return(w,m)=>[c+(p-v)*w/g,m,i-(d-l)*w/g]});let h=0;for(let c=0;c<o.length;c++){const i=(c+1)%o.length,u=f[c],l=f[i],v=h+Math.hypot(o[c][0]-o[i][0],o[c][1]-o[i][1]);a.quadUV(u(0,-.4),l(0,-.4),l(0,0),u(0,0),[h,-.4],[v,-.4],[v,0],[h,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<d.length;p++){const g=d[p-1],w=d[p];n.quadUV(u(...g),l(...g),l(...w),u(...w),[h,0],[v,0],[v,.03],[h,.03])}h=v}for(const[c,i,u]of[[a,t.poolTile,"mosaic"],[n,t.coping,"coping"],[r,t.water,"water"]]){const l=new Ie(c.build(),i);l.name=s+"-"+u,l.receiveShadow=!0,l.castShadow=u==="coping",e.add(l)}}function Si(e){const o=new St;o.name="pool-gardens";const t=[];Cn(o,U1,e,"north"),Cn(o,W1,e,"middle");const s=[],n=(w,m=.022)=>{const x=new Fs(w.map(k=>new K(...k)));s.push(new js(x,w.length*7,m,10,!1))},a=(w,m)=>{s.push(new Gt(.055,.07,.028,16).translate(w,.014,m))};function r(w,m,x){const[k,z]=x,b=m[0]-w[0],y=m[1]-w[1],P=Math.hypot(b,y);for(const A of[-1,1]){const[R,G]=A<0?w:m,V=k+b*A/2,ue=z+y*A/2;a(R,G),n([[R,0,G],[R,.59,G],[(R+V)/2,.79,(G+ue)/2],[V,.56,ue],[V,-.96,ue]]),t.push({x:R,z:G,r:.09})}for(const A of[-.12,-.44,-.76])s.push(new to(P,.028,.1).rotateY(-Math.atan2(y,b)).translate(k,A,z))}r([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),r([-172.45,17.46],[-172,17.43],[-172.72,16.35]),r([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[w,m,x,k]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const z of[-.35,.35]){const b=(P,A)=>[w+P*x-z*k,A,m+P*k+z*x],y=b(-.35,0);a(y[0],y[2]),n([y,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),t.push({x:y[0],z:y[2],r:.08})}for(const w of[90.21,90.59])a(-121.7,w),n([[-121.7,0,w],[-121.7,1.8,w],[-121.7-.03,1.99,w],[-121.7-.19,2.13,w],[-121.7-.33,2.13,w],[-121.7-.36,2.09,w]],.024),s.push(new Gt(.031,.068,.046,20).translate(-121.7-.36,2.07,w)),s.push(new Gt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,w)),t.push({x:-121.7,z:w,r:.07});const f=new Re;f.box(-136.69,0,92.81,-136.31,.006,93.19);const h=new Gt(.14,.14,.008,48).translate(-135.1,.004,93.7),c=new Ie(k0([f.build(),h]),e.coping);c.receiveShadow=!0,o.add(c);const i=new Gt(.15,.15,.006,48).translate(-136.5,.009,93),u=new Gt(.012,.012,.003,12).translate(-135.02,.009,93.7),l=new Ie(k0([i,u]),e.ironBlack);l.receiveShadow=!0,o.add(l);for(const w of[.054,.079,.104,.129])s.push(new fo(w,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let w=0;w<4;w++)s.push(new to(.27,.005,.008).rotateY(w*Math.PI/4).translate(-136.5,.014,93));s.push(new Gt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],d=[];for(const[w,m]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const x=Math.atan2((m>80?-128.57:-176.66)-w,(m>80?91.95:20.09)-m);a(w,m),s.push(new Gt(.025,.031,1.23,12).translate(w,.615,m));const k=z=>z.translate(0,0,.104).rotateY(x).translate(w,.92,m);s.push(new to(.042,.04,.21).rotateY(x).translate(w+.08*Math.sin(x),1.135,m+.08*Math.cos(x))),v.push(k(new fo(.287,.064,14,56)));for(let z=0;z<4;z++)d.push(k(new fo(.287,.066,14,6,.32).rotateZ(z*Math.PI/2-.16))),d.push(k(new fo(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));t.push({x:w,z:m,r:.13})}for(const[w,m]of[[s,e.steel],[v,e.lifeRing],[d,e.lifeRingWhite]]){const x=new Ie(k0(w),m);x.castShadow=x.receiveShadow=!0,o.add(x)}const p=new Re,g=new Re;p.box(-.55,0,-.45,.55,.51,.45),p.box(-.575,.51,-.475,.575,.57,.475);for(const w of[-1,1]){const m=w*.265;g.box(m-.235,.048,.45,m+.235,.477,.454);for(let x=0;x<10;x++)p.box(m-.228,.062+.04*x,.454,m+.228,.09+.04*x,.472);g.box(m-.02,.38,.471,m+.02,.42,.485)}for(const[w,m]of[[p,e.painted],[g,e.ironBlack]]){const x=new Ie(w.build(),m);x.position.set(-171.28,0,19.6),x.rotation.y=40.1*Math.PI/180,x.castShadow=x.receiveShadow=!0,o.add(x)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Mi(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let h=1;h<r;h++)a.beginPath(),a.moveTo(h/r*512,0),a.lineTo(h/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let h=0;for(const c of e.split(" ")){const i=c.length*34;a.fillStyle="#14181e",a.fillRect(h,15,i,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(c,h+i/2,50,i-6),h+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const h=e.includes("MIGUEL"),c=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,u)=>{i!==" "&&(a.fillStyle=h?"#181923":"#fffced",a.fillRect(u*c+1,0,c-2,s),a.fillStyle=h?"#fffced":"#171827",a.fillText(i,(u+.5)*c,s*.54,c-5))})}const f=new I1(n);return f.colorSpace=Ln,f.anisotropy=4,f}function Po(e,o=18){return new jn(e.map(([t,s])=>new st(t,s)),o)}function ki(e,o){const t=new St;t.name="props";const s=[],n=[];for(const i of o.signs){const u=i.text.length<=3?.18:.22,l=new Ws(i.w,u),v=Lo(Mi(i.text,i.w),new ye(.8,.8,.76),"sign-"+i.text.replace(/\s/g,"")),d=new Ie(l,v);d.position.set(i.x+i.nx*.012,i.y,i.z+i.nz*.012),d.lookAt(i.x+i.nx,i.y,i.z+i.nz),t.add(d)}const a=Po([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=Po([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Po([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),h=Po([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=(i,u,l,v,d="none",p=!1)=>{const g=new Ie(p?f:v?a:r,p?e.ceramicBlue:e.pot);g.position.set(i,u+.03,l);const w=new Ie(h,e.pot);w.position.set(i,u,l),w.scale.setScalar(v?1:.7),w.receiveShadow=!0,t.add(w),g.rotation.y=i*3.1,g.castShadow=!0,g.receiveShadow=!0,t.add(g);const m=v?.5:p?.55:.31;s.push({x:i,y:u+m+(v?.45:.26),z:l,r:v?.48:.28,n:v?520:180,flower:d}),n.push({x:i,z:l,r:v?.38:.25})};for(const i of[-1,1]){const[u,l]=ie(Be,8.25,i);c(u,Ee,l,!0)}for(const[i,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[l,v]=ie(Be,i,u);c(l,Ee,v,!1);for(let d=0;d<3;d++){const[p,g]=ie(Be,i+.24*d,u);s.push({x:p,y:Ee+.81+d*.23+(u>0?.12:0),z:g,r:.34+.03*d,n:235})}}for(const[i,u,l]of[[1.78,-Ne+.35,!0],[1.68,Ne-.35,!0],[5.6,-Ne+.3,!1]]){const[v,d]=ie(Je,i,u);c(v,qe,d,l,"none",!l)}for(const i of[-1,1]){const[u,l]=ie(Xe,gt-1.72,i*.86);c(u,qe,l,!1,"red")}for(const[i,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])c(i,0,u,!1,"red");{const i=new Re,[u,l]=ie(Je,5.75,Ne-.28),v=Je.ax,d=Je.az;for(let g=-2;g<=2;g++)i.obox(u+Je.cx*g*.082,l+Je.cz*g*.082,v,d,1.5,.074,.42,.46);for(const g of[.55,.67,.79])i.obox(u+Je.cx*.17,l+Je.cz*.17,v,d,1.5,.045,g,g+.105);for(const g of[-.65,.65])i.obox(u+v*g,l+d*g,v,d,.06,.4,0,.42),i.obox(u+v*g+Je.cx*.17,l+d*g+Je.cz*.17,v,d,.05,.05,.42,.9);const p=new Ie(i.build().translate(0,qe,0),e.timberBench);p.castShadow=!0,p.receiveShadow=!0,t.add(p),n.push({x:u+v*.5,z:l+d*.5,r:.35},{x:u-v*.5,z:l-d*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const zi=`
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
}`,Pi=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Di(e){const o=new St;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)r[d*4]=Math.random(),r[d*4+1]=Math.random(),r[d*4+2]=Math.random(),r[d*4+3]=Math.random();const f=new Nt;f.setAttribute("position",new X1(a,3)),f.setAttribute("aSeed",new X1(r,4));const h=n.a1-n.a0,c=n.c1-n.c0,i=new q1({vertexShader:zi,fragmentShader:Pi,uniforms:{uTime:ke.uTime,uSunColor:ke.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ft},uBoxMin:{value:new K(0,n.y0,0)},uBoxSize:{value:new K(h,n.y1-n.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ns,depthWrite:!1,transparent:!0}),u=new Us(f,i);u.frustumCulled=!1;const[l,v]=ie(n.f,n.a0,n.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new K(n.f.ax,0,n.f.az),new K(0,1,0),new K(n.f.cx,0,n.f.cz)),u.matrix.setPosition(l,0,v),u.renderOrder=20,o.add(u),t.push(i)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const f of t)f.uniforms.tShadow.value=r?r.texture:null,f.uniforms.uShadowMat.value.copy(n.shadow.matrix),f.uniforms.uPx.value=a,f.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,f.visible=!!r}}}async function Ti(e,o,t){const s=new St;s.name="world";const n=yi(),a=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const r=Sr(Nr(Vr)),f=new Ie(Zr(is),r);f.receiveShadow=!0,f.name="ground",s.add(f);{const C=new Nt,L=[[1,vt,-Ae,.12],[wt.level.rampLength,vt,.12,Ae],[vt,Qe.a1,-Qe.hw,Qe.hw],[it.a0,it.a1+.3,-1.7,it.hw]],ae=[],pe=[];for(const[Te,ge,D,N]of L){const H=ae.length/3;for(const[J,_]of[[Te,D],[ge,D],[ge,N],[Te,N]]){const[U,ee]=ie(Be,J,_);ae.push(U,Ee,ee)}pe.push(H,H+2,H+1,H,H+3,H+2)}if(C.setAttribute("position",new Ke(ae,3)),C.setAttribute("normal",new Ke(ae.map((Te,ge)=>ge%3===1?1:0),3)),C.setAttribute("uv",new Ke(new Array(ae.length/3*2).fill(0),2)),C.setIndex(pe),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Te=0;Te<pe.length;Te+=3)[pe[Te+1],pe[Te+2]]=[pe[Te+2],pe[Te+1]];C.setIndex(pe),C.computeVertexNormals()}const Se=new Ie(C,r);Se.receiveShadow=!0,s.add(Se)}await a();const h=new Re,c=(C,L,ae,pe,De,Se,Te=Se)=>{const ge=(D,N,H)=>{const[J,_]=ie(C,D,N);return[J,H,_]};h.quad(ge(L,pe,Se),ge(L,De,Se),ge(ae,De,Te),ge(ae,pe,Te))},i=-1.075;c(tt,0,ut,i,.02,0,qe);const[u,l]=ie(tt,0,i),[v,d]=ie(tt,ut,i),p=[-tt.cx,0,-tt.cz];h.tri(h.vertex([u,0,l],p,0,0),h.vertex([v,qe,d],p,ut,qe),h.vertex([v,0,d],p,ut,0)),u0.forEach((C,L)=>c(tt,C,u0[L+1]??ut,.02,.77,qe*(L+1)/u0.length)),s.add(si(n,r)),s.add(Qr(n)),s.add(Kr(n,r)),s.add(ti(n,t.foliageDensity)),c(tt,ut,Un,-1.12,1.12,qe);const g=(C,L=!1)=>{const ae=Te=>Ue(tt,...ie(Je,Te,C))[1],pe=L?lt:(-1.12-ae(0))/(ae(1)-ae(0)),[De,Se]=ie(Je,pe,C);return[De,qe+(L?.001:0),Se]};h.quad(g(-Ne),g(Ne),g(Ne,!0),g(-Ne,!0)),c(yt,0,_e.end,-.64,_e.across[0],0,.5),_e.risers.forEach((C,L)=>c(yt,C+m0,_e.risers[L+1]??_e.end,_e.across[0],_e.across[1],.5*(L+1)/_e.risers.length)),s.add(ai(n));const w=It.find(C=>C.id==="miguel-inner");for(let C=1;C<w.pts.length;C++){const[L,ae]=w.pts[C-1],[pe,De]=w.pts[C],Se=at([L,ae],[pe-L,De-ae]);c(Se,-.07,Math.hypot(pe-L,De-ae)+.07,-1.15,1.15,qe+5e-4*C)}const m=(C,L)=>{const[ae,pe]=ie(Xe,-.35,C);if(L)return[ae,qe+.002,pe];const Se=(-1.5-Ue(nt,ae,pe)[1])/(Xe.ax*nt.cx+Xe.az*nt.cz);return[ae+Xe.ax*Se,qe,pe+Xe.az*Se]};h.quad(m(-1.27,!0),m(1.27,!0),m(1.27,!1),m(-1.27,!1)),Xn.draw(h);const x=new Ie(h.build(),r);x.receiveShadow=!0,x.name="cervantes-upper-lane",s.add(x),o(.2,"Raising the walls");const k=bi(n);k.signs.push(...pa),s.add(k.group),s.add(jr(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Si(n);s.add(z.group);const b=ki(n,k);s.add(b.group),await a();const y=[...z.obstacles,...b.obstacles],P=(C,L)=>{const[ae,pe]=Ue(Be,C,L);if(ae>=Qe.a1-.34&&ae<=it.a1&&Math.abs(pe)<it.hw)return!1;const De=ae>vt-.55?1.15:Ae;let Se=ae>=-1.38&&ae<Qe.a1-.34&&Math.abs(pe)<De-.22;if(x1(ae,pe,.22)&&(Se=!0),ae>=0&&ae<Qe.a1&&Math.abs(pe)<Ae&&!Se)return!1;for(const S of It){const M=f0(S,C,L);M.d<=S.hw-.05&&M.s>=S.walk[0]&&M.s<=S.walk[1]&&(Se=!0)}if(!Se)for(const S of ct)pt(S,C,L,-.22)&&(Se=!0);!Se&&C>Ce.x0+.25&&C<Ce.x1&&L>Ce.z0+.25&&L<Ce.z1-.25&&(Se=!0),!Se&&C>-137.65&&C<-119.7&&L>85.8&&L<99.3&&(Se=w1(C,L)||C>-137.58+Math.max(0,L-89.43)*.45&&C<-121&&L>86.3&&L<98);const[Te,ge]=Ue(lo,C,L);Te>=-.56&&Te<v0-.22&&Math.abs(ge)<.31&&(Se=!0);const[D,N]=Ue(yt,C,L);if(D>=0&&D<_e.end&&(N<-.6||N>_e.across[1])&&Math.abs(N)<1.4||D>2.4&&D<3.7&&Math.abs(N)>.61&&Math.abs(N)<1.4||(Se=aa(C,L)||nr(C,L)||on(C,L)||(ua(C,L)??Se),na(C,L)||!Se&&!ta(C,L))||L>89&&L<101&&C<-134&&C>-140&&(Kt(C,L,z1)||Ys(C,L,z1)<.22))return!1;const[H,J]=Ue(Xe,C,L);if(H>gt-1.39&&H<gt-.78&&Math.abs(J)>.8&&Math.abs(J)<1.8||H>-.78&&H<.1&&Math.abs(J)>.63&&Math.abs(J)<1.9)return!1;const[_,U]=Ue(ot,C,L);if(_>-1&&_<.4&&Math.abs(U)>.51&&Math.abs(U)<3.9)return!1;const[ee,fe]=Ue(Je,C,L);if(Math.abs(ee-lt+.15)<.36&&Math.abs(fe)>.9&&Math.abs(fe)<Ne+.3||ee>zt-.48&&ee<zt+.15&&Math.abs(fe)>1.14&&Math.abs(fe)<1.94||ir(C,L,.38)||rr(C,L,.38))return!1;for(const S of y)if(Math.hypot(C-S.x,L-S.z)<S.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=ui(n,k,t.foliageDensity,(C,L,ae)=>P1(C,L,ae),b.balls);s.add(A.group);const R=Br(A.group,n,t.foliageDensity);for(const C of A.obstacles)y.push(C);await a();const G=[];for(const C of k.lanterns.filter(L=>L.hanging)){const L=new Vs(16761993,1.3,6.5,2);L.position.set(C.x,C.y-.9,C.z),L.castShadow=!1,s.add(L),G.push(L)}const V=[];{const[C,L]=ie(Be,vt/2,0);V.push([C,L,Be.ax,Be.az,vt/2,Ae,so,2.4]);const[ae,pe]=ie(Je,(lt+zt)/2,0),[De,Se]=ie(Xe,gt/2,0);V.push([De,Se,Xe.ax,Xe.az,gt/2,1.27,Rt,1.5]),V.push([ae,pe,Je.ax,Je.az,(lt-zt)/2,Ne,Rt,2.2])}W0("covered passages",V.length,ke.uCoverA.value.length),V.forEach((C,L)=>{ke.uCoverA.value[L].set(C[0],C[1],C[2],C[3]),ke.uCoverB.value[L].set(C[4],C[5],C[6],C[7])});const ue=V.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Qe.a0,L=it.a1,[ae,pe]=ie(Be,(C+L)/2,0);ue.push({cx:ae,cz:pe,ax:Be.ax,az:Be.az,halfLen:(L-C)/2,halfWidth:Qe.hw+.2,height:3.6,density:.18})}W0("shaft air boxes",ue.length,Ze.air);const de=(C,L)=>{for(const ae of V){const pe=C-ae[0],De=L-ae[1],Se=pe*ae[2]+De*ae[3],Te=-pe*ae[3]+De*ae[2];if(Math.abs(Se)<ae[4]&&Math.abs(Te)<ae[5]+.1)return Math.min(1,(ae[4]-Math.abs(Se))/2)}return 0},se=(C,L)=>{for(const De of as.mats){const Se=C-De.x,Te=L-De.z,ge=Math.cos(De.angle),D=Math.sin(De.angle);if(Math.abs(ge*Se+D*Te)<De.along&&Math.abs(-D*Se+ge*Te)<De.across)return"pebble"}const[ae,pe]=Ue(Be,C,L);if(x1(ae,pe)&&Math.abs(pe)>Ae)return"tile";if(ae>0&&ae<1.65&&pe>.12&&pe<Ae)return"rubber";for(const De of ct)if(pt(De,C,L)&&De.kind===2)return"glaze";if(on(C,L)&&Vn(C,L)[0]>=.15)return"tile";if(w1(C,L)||L>85&&C>-139)return"deck";for(const De of It)if(f0(De,C,L).d<De.hw&&De.kind===2)return"glaze";return"tile"},te=Di([{f:Be,a0:.2,a1:vt,c0:-Ae+.05,c1:Ae-.05,y0:Ee+.1,y1:so-.1,n:1400},{f:Be,a0:vt,a1:it.a1,c0:-1.7,c1:it.hw,y0:Ee+.1,y1:3.3,n:1600}]);s.add(te.group),e.add(s),o(1,"Ready");const ve=[...A.emitters,{x:y1[0],z:y1[1],kind:"pool"},{x:b1[0],z:b1[1],kind:"pool"}];return{group:s,sections:R,mats:n,arch:k,walkable:P,groundY:Qn,surfaceAt:se,coverAt:de,airs:ue,lights:G,emitters:ve,motes:te}}class Ci{constructor(o){X(this,"x",0);X(this,"z",0);X(this,"yaw",0);X(this,"pitch",0);X(this,"eye",1.62);X(this,"y",0);X(this,"vx",0);X(this,"vz",0);X(this,"phase",0);X(this,"crouchT",0);X(this,"yawVel",0);X(this,"dip",0);X(this,"lastGround",0);X(this,"onStep",null);X(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?.75:t.run?2.7:1.4,r=Math.sin(this.yaw),f=-Math.cos(this.yaw),h=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=r*t.move.y+h*t.move.x,u=f*t.move.y+c*t.move.x;const l=Math.hypot(i,u);l>1&&(i/=l,u/=l);const v=i*a,d=u*a,p=l>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let k=0;k<g;k++){const z=this.vx*o/g,b=this.vz*o/g,y=this.x+z,P=this.z+b;this.env.walkable(y,P)?(this.x=y,this.z=P):this.env.walkable(y,this.z)?(this.x=y,this.vz*=.5):this.env.walkable(this.x,P)?(this.z=P,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const w=this.env.groundY(this.x,this.z);Math.abs(w-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=w,this.y+=(w-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const m=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(m/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),h=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),c=Math.sin(s*1.6)*.004*a,i=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+i*h,this.y+n+f+c-this.dip*a,this.z+u*h),o.rotation.order="YXZ";const l=Bs.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,l)}}function En(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let f=0,h=0,c=0;for(let i=0;i<s;i++){const u=Math.random()*2-1;t?(f=.99765*f+u*.099,h=.963*h+u*.2965,c=.57*c+u*1.0526,r[i]=(f+h+c+u*.1848)*.18):r[i]=u}}return n}function An(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let f=0;f<s;f++){const h=f/e.sampleRate;r[f]=(Math.random()*2-1)*Math.pow(1-h/o,3)*.5}for(const f of t){const h=Math.floor((f+a*.0031)*e.sampleRate);h<s&&(r[h]+=.6*(1-f/o))}}return n}class Ei{constructor(o){X(this,"ctx",null);X(this,"master");X(this,"dry");X(this,"wetIn");X(this,"wetOut");X(this,"passageSend");X(this,"courtSend");X(this,"noise");X(this,"pink");X(this,"cicadas",[]);X(this,"pools");X(this,"poolGain");X(this,"poolPanner");X(this,"outside");X(this,"nextSong",0);X(this,"nextVoice",0);X(this,"birds");X(this,"whistle");X(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=En(t,3),this.pink=En(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=An(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=An(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const h=o.createGain();h.gain.value=.009,f.connect(h).connect(r.gain),f.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const h=o.createGain();h.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/a;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(h.gain);const u=o.createGain();u.gain.value=420,c.connect(u).connect(f.frequency),c.start(),this.loop(this.pink,r).connect(f).connect(h).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const f=o.createGain();f.gain.value=0;const h=o.createOscillator();h.type="square",h.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,h.connect(c).connect(f.gain),h.start();const i=o.createGain();i.gain.value=0;const u=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(f).connect(i).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:i,p:u,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const f=o.createGain();f.gain.value=300,r.connect(f).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(u=>{const l=Math.hypot(o-u.x,t-u.z);return l>5&&l<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const f=this.panner(r.x,4.4,r.z,8,.65);f.connect(this.outside);const h=.91+Math.random()*.18;let c=s.currentTime+.04;const i=(u,l,v,d,p)=>{const g=s.createOscillator();g.setPeriodicWave(this.whistle);const w=u*(.9+Math.random()*.2);g.frequency.setValueAtTime(l*h,c),g.frequency.exponentialRampToValueAtTime(v*h,c+w*.32),g.frequency.exponentialRampToValueAtTime(d*h,c+w*.86),g.frequency.exponentialRampToValueAtTime(d*h*.92,c+w);const m=s.createGain();m.gain.setValueAtTime(0,c);const x=p*(2+Math.random()*.5);m.gain.linearRampToValueAtTime(x,c+.012),m.gain.exponentialRampToValueAtTime(x*.65,c+w*.62),m.gain.linearRampToValueAtTime(0,c+w),g.connect(m).connect(f),g.start(c),g.stop(c+w),c+=w+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const u=3+Math.floor(Math.random()*4);for(let l=0;l<u;l++){const v=3420-l*95;i(.062,v,v*1.15,v*.75,.012-l*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const f=n.createBiquadFilter(),h=n.createBiquadFilter(),c=n.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let u=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,u=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,u=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,u=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,u=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,u=.06}if(h.type="peaking",h.frequency.value=350,h.gain.value=8,c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.32*i,a+.004),c.gain.exponentialRampToValueAtTime(.001,a+u),r.playbackRate.value=.94+Math.random()*.12,r.connect(f).connect(h).connect(c),c.connect(this.dry),c.connect(this.wetIn),r.start(a,Math.random()*2,u+.02),o==="pebble")for(let l=1;l<3;l++){const v=n.createBufferSource();v.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,a+l*.025),d.gain.linearRampToValueAtTime(.12*i,a+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+l*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(a+l*.025,Math.random()*2,.05)}}update(o,t,s,n,a,r){if(!this.ctx)return;const f=this.ctx,h=f.listener,c=f.currentTime;h.positionX&&(h.positionX.setTargetAtTime(o,c,.05),h.positionY.setTargetAtTime(t,c,.05),h.positionZ.setTargetAtTime(s,c,.05),h.forwardX.setTargetAtTime(Math.sin(n),c,.05),h.forwardY.value=0,h.forwardZ.setTargetAtTime(-Math.cos(n),c,.05),h.upX.value=0,h.upY.value=1,h.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),c,.3),this.cicadas.forEach((l,v)=>{const d=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),c,.5)});let i=1/0,u;for(const l of this.pools){const v=Math.hypot(o-l.x,s-l.z);v<i&&(i=v,u=l)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-a*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,s)}}const Ai={x0:-130,x1:34,z0:90,z1:245},Do=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],We=e=>document.getElementById(e);function H0(e,o){We("loader-bar").style.width=Math.round(e*100)+"%",We("loader-text").textContent=o}function C1(e){const o=We("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",We("loader").hidden=!0}const qi=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Ri(e,o){if(pt(ct[1],e,o)||pt(ct[2],e,o))return"Calle Elena · covered walkway";if(pt(ct[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ce.x0&&e<Ce.x1&&o>Ce.z0&&o<Ce.z1)return"North pool";let t="",s=9;for(const n of It){const a=f0(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function Gi(){var xe;const e=Ma(),o=Do.find(T=>{var Q;return T.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),t=o?Do[0]:g1[0];o||$r();{const T=new URLSearchParams(location.search);T.get("el")&&(G0.el=Number(T.get("el"))),T.get("az")&&(G0.az=Number(T.get("az")))}$0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=We("view"),n=new wn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:$0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=wn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let a;try{a=new Ba(s,()=>n.value)}catch(T){C1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){C1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=e.debug;const r=a.renderer,f=new A1,h=new $s(62,16/9,.05,400);f.add(h),H0(.05,"Lighting the sky");const c=new Za(r);f.add(c.dome);const i=new Hs(16777215,1);i.castShadow=!0,f.add(i,i.target),a.sun=i;const u=new Os(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),h.add(u,u.target);let l=t.shafts??1;a.viewEV=t.ev??0;let v=sn(n.value.time);const d=()=>{v=sn(n.value.time),i.color.copy(v.colour),i.intensity=ke.uSunIntensity.value,a.sunColor.copy(v.colour).multiplyScalar(ke.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*l,a.flare=n.value.time==="midday"?.5:1,Hr(i,v.dir,y0[n.value.quality].shadowSize,o&&Ai),r.shadowMap.needsUpdate=!0,c.refreshEnvironment(f);const T=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),Q=ke.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*ke.uSkyWarm.value);ke.uGroundBounce.value.setRGB(v.colour.r*.4*Q,v.colour.g*.26*Q,v.colour.b*.17*Q)},p=y0[n.value.quality];a.setQuality(p);const g=()=>Math.min(window.devicePixelRatio||1,2),w=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],m=()=>{const[T,Q]=w();a.fit(T,Q,e.w?1:g()),h.aspect=T/Q,h.fov=T<Q?78:62,h.updateProjectionMatrix()};m(),d(),H0(.15,o?"Building the Paseo":"Building Calle Elena"),await qi();const x=o?null:Or().catch(T=>(console.warn("Miguel banana unavailable",T),null)),k=o?await(await gs(async()=>{const{buildCoast:T}=await import("./index-0-BfT9Bd.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(f):await Ti(f,(T,Q)=>H0(.15+.7*T,Q),p),z=await x;z&&((xe=k.group.getObjectByName("W1"))==null||xe.add(z)),a.setAirBoxes(k.airs),r.shadowMap.needsUpdate=!0;const b=new Ci({walkable:k.walkable,groundY:k.groundY});function y(T=!1){var Q;(Q=k.sections)!=null&&Q.update(b.x,b.z,T)&&(r.shadowMap.needsUpdate=!0)}const P=new Ei(k.emitters);P.setEnabled(n.value.sound);const A=o??Sa(e.cam),R=(T,Q=!0)=>{b.teleport(T.x,T.z,T.yaw,T.pitch,T.y),y(!0);const ne=T.time??"golden";Q&&(a.viewEV=T.ev??0);const ze=T.sunEl??NaN,Fe=T.sunAz??NaN,He=Q?T.warm??0:ke.uSkyWarm.value,Mt=!(Object.is(c0.el,ze)&&Object.is(c0.az,Fe))||He!==ke.uSkyWarm.value;if(ke.uSkyWarm.value=He,Q&&(l=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*l,c0.el=ze,c0.az=Fe),Q&&(!e.time&&n.value.time!==ne||Mt)){e.time||(n.value.time=ne),d();const Et=document.getElementById("s-time");Et&&(Et.value=ne)}if(a.glareWorld=null,a.glareAmt=0,Q&&T.glare){b.apply(h,0,0),h.updateMatrixWorld();const h0=new K(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(h).sub(h.position).normalize();a.glareWorld=h.position.clone().addScaledVector(h0,11),a.glareAmt=T.glare[2]}const kt=We("compare");kt.src="photos-ref/"+T.photo+".jpg"};R(A??t,!!A),b.apply(h,0,0),H0(.92,"Compiling shaders"),await r.compileAsync(f,h),H0(1,"Ready"),We("loader").hidden=!0;let G=e.autostart||!e.hud?"play":"title",ue=!!A&&(!e.hud||e.autostart)&&!e.hud;const de=new Set,se={move:new st,run:!1,crouch:!1,lookDX:0,lookDY:0};let te=!1,ve=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},L={id:-1,x:0,y:0};let ae=!1,pe=0,De=0;const Se=.0022,Te=We("hud"),ge=We("panel"),D=We("title"),N=T=>{const Q=We("toast");Q.textContent=T,Q.classList.add("show"),clearTimeout(N.h),N.h=window.setTimeout(()=>Q.classList.remove("show"),1800)},H=T=>{G=T,D.hidden=T!=="title",Te.hidden=T==="title"||!e.hud,ge.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};H(G);const J=()=>{G==="play"&&n.value.sound&&P.start()};window.addEventListener("click",J),window.addEventListener("pointerdown",J),window.addEventListener("touchend",J,{passive:!0});const _=()=>{if(!($0||!e.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};We("explore").addEventListener("click",()=>{ue=!1,H("play"),_()});const U=()=>H("pause");We("title-gear").addEventListener("click",U),We("btn-pause").addEventListener("click",U),We("panel-close").addEventListener("click",()=>H(D.hidden||G!=="title"?"play":"title")),We("btn-resume").addEventListener("click",()=>{H("play"),_()}),We("btn-restart").addEventListener("click",()=>{R(t),H("play"),_(),N(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&G==="play"&&!$0&&H("pause")}),s.addEventListener("click",()=>{G==="play"&&!document.pointerLockElement&&_()}),window.addEventListener("keydown",T=>{var Q,ne;T.repeat||J(),de.add(T.code),T.code==="Escape"&&(G==="pause"?(H("play"),_()):G==="play"&&H("pause")),G==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),N(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ne=(Q=document.documentElement).requestFullscreen)==null||ne.call(Q)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),N(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(te=!te),T.code==="KeyP"&&B())}),window.addEventListener("keyup",T=>de.delete(T.code)),window.addEventListener("blur",()=>de.clear()),document.addEventListener("mousemove",T=>{G==="play"&&(document.pointerLockElement===s?(se.lookDX+=T.movementX*Se,se.lookDY+=T.movementY*Se):ae&&(se.lookDX+=(T.clientX-pe)*Se*1.4,se.lookDY+=(T.clientY-De)*Se*1.4,pe=T.clientX,De=T.clientY))}),s.addEventListener("mousedown",T=>{ae=!0,pe=T.clientX,De=T.clientY}),window.addEventListener("mouseup",()=>ae=!1);const ee=We("stick"),fe=ee.querySelector("i");ee.addEventListener("touchstart",T=>{const Q=T.changedTouches[0],ne=ee.getBoundingClientRect();C.id=Q.identifier,C.cx=ne.left+ne.width/2,C.cy=ne.top+ne.height/2,C.x=(Q.clientX-C.cx)/(ne.width/2),C.y=(Q.clientY-C.cy)/(ne.height/2),T.preventDefault()},{passive:!1});const S=T=>{for(const Q of Array.from(T.changedTouches))if(Q.identifier===C.id){const ne=ee.getBoundingClientRect();let ze=(Q.clientX-C.cx)/(ne.width/2),Fe=(Q.clientY-C.cy)/(ne.height/2);const He=Math.hypot(ze,Fe);He>1&&(ze/=He,Fe/=He),C.x=ze,C.y=Fe,fe.style.transform="translate("+ze*34+"px,"+Fe*34+"px)"}else Q.identifier===L.id&&(se.lookDX+=(Q.clientX-L.x)*.0048,se.lookDY+=(Q.clientY-L.y)*.0048,L.x=Q.clientX,L.y=Q.clientY);T.preventDefault()},M=T=>{for(const Q of Array.from(T.changedTouches))Q.identifier===C.id&&(C.id=-1,C.x=C.y=0,fe.style.transform=""),Q.identifier===L.id&&(L.id=-1)};s.addEventListener("touchstart",T=>{if(G!=="play")return;const Q=T.changedTouches[0];L.id<0&&(L.id=Q.identifier,L.x=Q.clientX,L.y=Q.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",S,{passive:!1}),window.addEventListener("touchend",M),window.addEventListener("touchcancel",M),We("btn-crouch").addEventListener("click",()=>te=!te),We("btn-run").addEventListener("click",()=>{ve=!ve,We("btn-run").classList.toggle("on",ve)}),We("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const I=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,Q]of I){const ne=We("s-"+T),ze=We("o-"+T);ne.value=String(n.value[T]),ze.textContent=Q(Number(ne.value)),ne.addEventListener("input",()=>{n.set(T,Number(ne.value)),ze.textContent=Q(Number(ne.value))})}const j=We("s-quality"),q=()=>j.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));q(),j.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const Q=T.dataset.q;n.set("quality",Q),a.setQuality(y0[Q]),m(),d(),q(),N(y0[Q].label)}));const F=We("s-time");F.value=n.value.time,F.addEventListener("change",()=>{n.set("time",F.value),d()});const Z=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,Q]of Z){const ne=We(T);ne.checked=!!n.value[Q],ne.addEventListener("change",()=>n.set(Q,ne.checked))}n.on((T,Q)=>{for(const[ne,ze]of Z)ze===Q&&(We(ne).checked=!!T[ze]);Q==="sound"&&(P.setEnabled(T.sound),T.sound&&P.start())});const W=We("photo-views");for(const T of[...g1,...Do]){const Q=document.createElement("button");Q.innerHTML="<b>"+T.id+"</b>"+T.label,Q.title=T.note+" ("+T.photo+")",Q.addEventListener("click",()=>{if(Do.includes(T)!==!!o){const ne=new URL(location.href);ne.searchParams.set("cam",T.id),location.assign(ne);return}R(T),H("play"),_()}),W.appendChild(Q)}const Y=We("t-compare");Y.addEventListener("change",()=>We("compare").hidden=!Y.checked);const B=()=>{a.render(f,h,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),Q=document.createElement("a"),ne=new Date,ze=Fe=>String(Fe).padStart(2,"0");Q.download="villacana-"+ne.getFullYear()+"-"+ze(ne.getMonth()+1)+"-"+ze(ne.getDate())+"T"+ze(ne.getHours())+"-"+ze(ne.getMinutes())+"-"+ze(ne.getSeconds())+".jpg",Q.href=T,Q.click(),N("Still saved")};We("btn-save").addEventListener("click",B),window.addEventListener("resize",m);let he=performance.now(),$=0,O=0,le=0,re=0,oe="",ce=0;const Me={camera:h,pipeline:a,scene:f,store:n,world:k,player:b,frames:0,fps:0,openPanel:U,goHero:R};window.__pilot=Me;const we=T=>{const Q=Math.min(.1,(T-he)/1e3);he=T;const ne=T/1e3;ke.uTime.value=ne;const ze=n.value;if(ke.uBounce.value+=((ze.bounce?1:0)-ke.uBounce.value)*Math.min(1,Q*6),u.intensity=ze.flashlight?14:0,G==="play"&&!ue){const Fe=He=>de.has(He)?1:0;se.move.set(Fe("KeyD")-Fe("KeyA")+C.x,Fe("KeyW")+Fe("ArrowUp")-Fe("KeyS")-Fe("ArrowDown")-C.y),se.lookDX+=(Fe("ArrowRight")-Fe("ArrowLeft"))*Q*1.8,se.run=de.has("ShiftLeft")||de.has("ShiftRight")||ve||Math.hypot(C.x,C.y)>.95,se.crouch=te,b.update(Q,se,ze.motion)}else G==="title"&&(se.lookDX=Math.sin(ne*.15)*6e-4,se.lookDY=0,se.move.set(0,0),b.update(Q,se,ze.motion));if(se.lookDX=0,se.lookDY=0,b.apply(h,ue?0:ze.motion,ne),y(),c.follow(h),P.update(h.position.x,h.position.y,h.position.z,b.yaw,k.coverAt(b.x,b.z),ne),G==="play"&&e.hud){const Fe=o?"Paseo · provisional":Ri(b.x,b.z);Fe!==oe&&(oe=Fe,ce=ne,We("place").textContent=Fe),We("place").style.opacity=ne-ce<3.5?"1":"0"}k.motes.group.visible=ze.shafts,k.motes.bind(i,a.height/(2*Math.tan(h.fov*Math.PI/360))),a.render(f,h,{time:ne,dt:Q}),$++,re++,le+=Q,le>1&&(O=re/le,re=0,le=0),Me.frames=$,Me.fps=Math.round(O),requestAnimationFrame(we)};b.onStep=T=>P.step(k.surfaceAt(b.x,b.z),T,se.crouch),requestAnimationFrame(we)}Gi().catch(e=>C1(String(e&&e.message?e.message:e)));export{Di as b};
