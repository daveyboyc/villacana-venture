const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-k-cDrCTb.js","./asset-BlG5oQ1J.js","./paseo-details-Dkfw_Hb3.js","./smooth-path-0tYqsLrc.js","./middle_pool-BRBFQ4zd.js","./materials-B05WD0dz.js","./catalog-7nyaY0PX.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-CobQDYWF.js"])))=>i.map(i=>d[i]);
var ms=Object.defineProperty;var gs=(e,o,t)=>o in e?ms(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var K=(e,o,t)=>gs(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as An,a as Ie,g as I0,l as ws,m as E0,c as Ft,d as $1,n as Xt,e as ao,w as xt,f as d0,G as xs,h as h1,i as d1,j as Ot,k as At,o as H1,_ as bs}from"./middle_pool-BRBFQ4zd.js";import{V as ft,C as ye,b as X,D as ys,R as R1,H as jo,B as Nt,F as Ke,O as Ss,S as G1,M as _e,c as I1,W as qn,L as ro,d as ot,e as Lt,U as p1,f as Ms,g as ks,N as zs,h as Ps,P as Ds,i as Ts,j as Cs,I as _1,k as Es,l as As,m as qs,n as Rs,o as Wo,p as Rn,q as Gn,r as Gs,s as Is,t as Ht,G as Mt,u as F1,v as O1,a as _s,w as _0,x as Fs,y as Ls,z as In,A as js,E as _n,J as Gt,K as eo,Q as v1,T as to,X as Fn,Y as Ws,Z as Ln,_ as fo,$ as Ns,a0 as Us,a1 as Vs,a2 as Y1,a3 as Bs,a4 as $s,a5 as Hs,a6 as Os,a7 as Ys,a8 as Xs,a9 as Ks}from"./asset-BlG5oQ1J.js";import{c as Tt,a as No,d as X1,b as Xo,e as t0,l as K1,f as ho}from"./junction_lawns-CobQDYWF.js";function To(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Kt(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const r=t[n][0],h=t[n][1],d=t[a][0],l=t[a][1];h>o!=l>o&&e<(d-r)*(o-h)/(l-h)+r&&(s=!s)}return s}function jn(e,o,t,s,n,a){const r=n-t,h=a-s,d=r*r+h*h;let l=d>0?((e-t)*r+(o-s)*h)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*r),o-(s+l*h))}function Zs(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,jn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Qs(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function at(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Ue(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ie(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const io=(e,o,t)=>Math.max(o,Math.min(t,e)),gt={axis:An.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},je={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ie.end,stoneFrom:Ie.across[0]}},Z1={along:8*je.ramp.pitch-je.gate,across:2*je.ramp.pitch-(je.ramp.crossPhase+1.5*je.ramp.pitch)},me=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Q1,apron:Ko,lane:Zo}=gt,Wn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Q1.along.map(me)}));
  vec2 d = p - vec2(${Q1.origin.map(me)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${me(gt.crossing)};
  pitch = apron ? ${me(Ko.pitch)} : ${me(Zo.pitch)};
  edge = (apron ? ${me(Ko.edge)} : ${me(Zo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${me(gt.slot)} : ${me(gt.crossing)}),
              w.y + (apron ? ${me(Ko.crossPhase)} : ${me(Zo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${me(gt.slot)}) < ${me(gt.slotHalfBand)}
      || abs(w.x-${me(gt.crossing)}) < ${me(gt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:J1,ramp:Js,porch:en}=je,ea=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${me(J1.phase)},0.);
  vec2 landing = (p + vec2(${me(Z1.along)},${me(Z1.across)}))
                  * (${me(J1.pitch)}/${me(Js.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${me(en.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${me(en.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,ta=`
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
`,b0=at(gt.axis.origin,gt.axis.along),Ut=(e,o)=>Ue(b0,e,o),ht=(e,o)=>ie(b0,e,o),Nn=30,oa=at(Tt.foot,[Tt.toward[0]-Tt.foot[0],Tt.toward[1]-Tt.foot[1]]),L1=e=>ie(oa,Nn,-e),Uo=Ut(...L1(0))[0],F0=[[2,.85],[6.4,.95],[gt.slot,.57],[gt.crossing,.57],[Uo,.6]];function A0(e){for(let o=1;o<F0.length;o++){const[t,s]=F0[o-1],[n,a]=F0[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function na(e,o){const[t,s]=Ut(e,o);return t>=2&&t<Uo&&Math.abs(s)<1.15?A0(t):void 0}function sa(e,o){const[t,s]=Ut(e,o);return t>=2.2&&t<Uo+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function m1(e,o){const[t,s]=Ut(e,o);return t<25.6&&Math.abs(s)<2.3}function aa(e,o){const[t,s]=Ut(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function ra(e,o){const[t,s]=Ut(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function g1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const i0={x:-170.47,z:63.99,turn:-45,soil:.6},oo=93.6,O0=oo-No.end,Ge=-.27,Y0=-No.across[0],w0=No.risers.map(e=>oo-e),q0=71.7,Vo=123;function C0(e,o){return o<Y0?Ge*w0.filter(t=>e>t).length/w0.length:Ge*io((e-O0)/No.end,0,1)}function ia(e,o){const[t,s]=Ut(e,o);if(t>=q0&&t<=Vo&&Math.abs(s)<=.95)return C0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Ge}function ca(e,o){const[t,s]=Ut(e,o);return t>=64&&t<Vo-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function Qo(e,o){const[t,s]=ht(e,o);return{x:t,z:s}}const la=[[26,-.45,1.5],[29.7,-.45,1.5]],s0=at(I0.center,I0.forward),Zt=(e,o)=>ie(s0,e,o),Un=(e,o)=>Ue(s0,e,o),{beds:ua,openings:fa,doorway:Jo,paving:w1}=ws,x1=[...w1.sections,...la],L0=x1.slice(1).flatMap(([e,o,t],s)=>{const[n,a,r]=x1[s];return n<e?[{a:n,b:e,l:a,r:o,t:r,s:t}]:[]});function tn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Un(e,o),n=.23;if(t<-7.6||t>x1.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<I0.opening/2-n;const a=L0.find(h=>t<=h.b),r=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const Vn=fa.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=at(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),st=at([...je.origin],[...je.along]),et=je.end,X0=[0,10,18,20.78,22.212226,23.61,29.5,et],bt=e=>-.88552083*Math.max(0,(e-29.5)/(et-29.5)),Bt=(e,o=0)=>ie(st,e,o+bt(e)),e1=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(je.gate-je.ramp.end)/13.2];function Ve(e){const o=Math.max(1,X0.findIndex(t=>t>=e));return e1[o-1]+(e1[o]-e1[o-1])*(e-X0[o-1])/(X0[o]-X0[o-1])}function Bo(e,o){const[t,s]=Ue(st,e,o);return[t,s-bt(t)]}function ha(e,o){const[t,s]=Bo(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=et&&Math.abs(s)<=1)return Ve(t)}function da(e,o){const[t,s]=Bo(e,o);if(!(t<-.5||t>et||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>et-.45?.61:.77)}const pa=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>ie(st,n,a)));function va(e,o){const[t,s]=Ue(st,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const ma=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,r]=Bt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),ga=[{s:11.45,c:-2.34,y:2.29,nx:-st.ax,nz:-st.az},{s:26.68,c:1.04,y:2.03,nx:-st.cx,nz:-st.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,r]=ie(st,e,o);return{x:a,y:t,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),K0={x0:-186,x1:-117,z0:10,z1:126},wa={x0:-250,x1:-100,z0:-20,z1:140},xa=36.4552,ba=-5.05,[ya,Sa]=Zt(-1.45,0),[Ma,ka]=Zt(12,.14),b1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ma,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Qo(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Qo(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Qo(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ya,z:Sa,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Ma,z:ka,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function za(e){if(!e)return null;const o=e.toUpperCase();return b1.find(t=>t.id===o)??null}const y0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},po={grain:.019,halo:.032,fringe:0,distort:.103},on={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Pa(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in y0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const $0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function vo(){const e=new ys(new Uint16Array(4),1,1,1);return e.format=R1,e.type=jo,e.needsUpdate=!0,e}const ke={uTime:{value:0},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new ye(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ye(.8,.6,.4)},uSkyZenith:{value:new ye(.1,.2,.4)},uSkyMid:{value:new ye(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ye(1,.5,.2)},uSkyGround:{value:new ye(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:vo()},uProbeB:{value:vo()},uProbeC:{value:vo()},uProbeD:{value:vo()},uProbeOrigin:{value:new X(0,0,0)},uProbeSize:{value:new X(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ft(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ft(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ft(0,0,-100,1))},uGroundBounce:{value:new ye(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ft(0,0,0,0))},uSkyWarm:{value:0}},j1=new Nt;j1.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));j1.setAttribute("uv",new Ke([0,0,2,0,0,2],2));const Da="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",co=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ta=new Ss(-1,1,1,-1,0,1),Bn=new G1,W1=new _e(j1,void 0);W1.frustumCulled=!1;Bn.add(W1);function jt(e,o,t={}){return new I1({vertexShader:Da,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Wt(e,o,t){W1.material=o,e.setRenderTarget(t),e.render(Bn,Ta)}function $t(e,o,t={}){return new qn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:jo,format:R1,minFilter:ro,magFilter:ro,depthBuffer:!1,generateMipmaps:!1,...t})}const Ca=`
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
}`,Ea=`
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
}`;class Aa{constructor(o,t){K(this,"rt");K(this,"tmp");K(this,"gtao");K(this,"blur");K(this,"frame",0);this.rt=$t(o,t,{type:p1}),this.tmp=$t(o,t,{type:p1}),this.gtao=jt(Ca,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Lt},uProj:{value:new Lt},uRes:{value:new ot(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=jt(Ea,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new ot(1/o,1/t)},uProjInv:{value:new Lt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Wt(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),Wt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const qa=`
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
}`,Ra=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ga{constructor(o,t){K(this,"down",[]);K(this,"up",[]);K(this,"downMat");K(this,"upMat");K(this,"levels",5);this.downMat=jt(qa,{tSrc:{value:null},uTexel:{value:new ot},uClamp:{value:40}}),this.upMat=jt(Ra,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new ot},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push($t(o/n,t/n)),this.up.push($t(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,r=s,h=n;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/h),Wt(o,this.downMat,this.down[u]),a=this.down[u].texture,r=this.down[u].width,h=this.down[u].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,Wt(o,this.upMat,this.up[u]),d=this.up[u].texture,l=this.up[u].width,i=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Ia=`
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
}`,_a=`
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
}`,Fa=`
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
}`;class La{constructor(o,t){K(this,"merged");K(this,"ldr");K(this,"fxaa");K(this,"merge");K(this,"comp");this.merged=$t(o,t,{generateMipmaps:!0,minFilter:Ms}),this.ldr=$t(o,t,{type:p1}),this.fxaa=jt(Fa,{tSrc:{value:null},uRes:{value:new ot(o,t)}}),this.merge=jt(Ia,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new ot(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ft(0,0,0,0)},uGRes:{value:new ot(o,t)}}),this.comp=jt(_a,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new ot(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:po.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:po.halo},uFringe:{value:po.fringe},uDistort:{value:po.distort},uAutoExp:{value:1},uSunUV:{value:new X},uSunCol:{value:new ye},uFlare:{value:1},uGlare:{value:new X},uWarm:ke.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,r,h,d,l){const i=this.merge.uniforms;i.tDepth.value=h??null,d&&(i.uNear.value=d.near,i.uFar.value=d.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=s,i.tAO.value=n,i.tShaft.value=a,i.tSSR.value=r,i.uAO.value=n?1:0,i.uShaft.value=a?1:0,i.uSSR.value=r?1:0,Wt(o,this.merge,this.merged)}finish(o,t,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,Wt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Wt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ja=`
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
}`;class Wa{constructor(){K(this,"a",$t(1,1));K(this,"b",$t(1,1));K(this,"mat");K(this,"first",1);this.mat=jt(ja,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new ot(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,r){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=r,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(s,n),this.first=0,Wt(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ze={segments:24,rectangles:8,mats:4,air:4};function j0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function z0(e){return{value:Array.from({length:e},()=>new ft(0,0,0,0))}}function mo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Na(e){const o=mo(e,"section"),t=new Map;let s=0,n=0,a=0;for(const w of o.values()){t.set(w.id,mo(w.lanes,w.id+" lane")),mo(w.rectangles,w.id+" rectangle"),mo(w.mats,w.id+" mat");for(const g of w.lanes){if(g.pts.length<2)throw Error(`Empty lane ${w.id}/${g.id}`);s+=g.pts.length-1}n+=w.rectangles.length,a+=w.mats.length}j0("lane segments",s,Ze.segments),j0("rectangles",n,Ze.rectangles),j0("mats",a,Ze.mats);const r=z0(Ze.segments),h=z0(Ze.segments),d=z0(Ze.rectangles),l=z0(Ze.rectangles),i=z0(Ze.rectangles),u=z0(Ze.mats),c={value:new ft(0,0,0,0)};let p=0,f=0,v=0;for(const w of o.values()){const g=t.get(w.id);for(const b of[...g.keys()].sort()){const k=g.get(b);let z=0;for(let x=1;x<k.pts.length;x++){const[y,P]=k.pts[x-1],[q,R]=k.pts[x],I=Math.hypot(q-y,R-P);if(!(I>0&&Number.isFinite(I)&&k.hw>0))throw Error(`Invalid segment ${w.id}/${b}/${x-1}`);r.value[p].set(y,P,q,R),h.value[p++].set(k.hw,k.front,z,k.kind),z+=I}}for(const b of w.rectangles)d.value[f].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),l.value[f].set(b.a0,b.a1,b.c0,b.c1),i.value[f++].set(b.kind,b.y,0,0);for(const b of w.mats)u.value[v].set(b.x,b.z,b.along,b.angle),c.value.setComponent(v++,b.across)}function m(w,g,b){var z,x;const k=(x=(z=t.get(w))==null?void 0:z.get(g))==null?void 0:x.pts;if(!(k!=null&&k[b])||!k[b+1])throw Error(`Missing paving axis ${w}/${g}/${b}`);return{value:new ft(...k[b],...k[b+1])}}return{segment:m,uniforms:{uLaneA:r,uLaneB:h,uRectA:d,uRectB:l,uRectC:i,uMatA:u,uMatAcross:c}}}const Ua=`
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
}`;class Va{constructor(o,t,s,n){K(this,"rt");K(this,"mat");K(this,"frame",0);K(this,"invVP",new Lt);j0("shaft air boxes",n.length,Ze.air),this.rt=$t(o,t);const a=Array.from({length:Ze.air},()=>new ft),r=Array.from({length:Ze.air},()=>new ft);n.forEach((h,d)=>{a[d].set(h.cx,h.cz,h.halfLen,h.halfWidth),r[d].set(h.ax,h.az,h.density,h.height)}),this.mat=jt(Ua,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Lt},uCam:{value:new X},uSunDir:{value:new X},uSunColor:{value:new ye},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,r){const h=n.shadow.map;if(!h)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=s,d.tShadow.value=h.texture,d.uShadowMat.value.copy(n.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),d.uSunColor.value.copy(a),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=r,d.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Wt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Ba=`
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
}`;class $a{constructor(o,t,s){K(this,"rt");K(this,"mat");K(this,"frame",0);this.rt=$t(o,t),this.mat=jt(Ba,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Lt},uProjInv:{value:new Lt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,Wt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Ha=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Oa{constructor(o,t){K(this,"renderer");K(this,"sceneRT");K(this,"width",2);K(this,"height",2);K(this,"preset",y0.balanced);K(this,"caps");K(this,"ao",null);K(this,"shafts",null);K(this,"ssr",null);K(this,"bloom");K(this,"exposure",new Wa);K(this,"comp");K(this,"debugMat",jt(Ha,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));K(this,"airs",[]);K(this,"sun",null);K(this,"sunColor",new ye(1,1,1));K(this,"shaftGain",1);K(this,"flare",1);K(this,"glareWorld",null);K(this,"glareAmt",0);K(this,"glareV",new X);K(this,"hazeDensity",.03);K(this,"hazeScale",1.1);K(this,"preRender",[]);K(this,"debug",null);K(this,"fixedExposure",null);K(this,"viewEV",0);K(this,"sunUV",new X);K(this,"sunTmp",new X);K(this,"camera",null);K(this,"shaftResV",new ot(1,1));this.settings=t;const s=new ks({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=zs,s.outputColorSpace=Ps,s.shadowMap.enabled=!0,s.shadowMap.type=Ds,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=ke.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,r=t*s;const h=this.preset.maxPixels,d=Math.min(1,Math.sqrt(h/(a*r)))*n;a=Math.max(2,Math.round(a*d)),r=Math.max(2,Math.round(r*d)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var l,i,u,c;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(l=this.sceneRT)==null||l.dispose();const a=new Ts(o,t);a.type=Cs,this.sceneRT=new qn(o,t,{type:jo,format:R1,count:2,samples:n,minFilter:ro,magFilter:ro,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(t*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,s.gtao!=="off"){const[p,f]=r(s.gtao==="half"?.5:1);this.ao=new Aa(p,f)}(u=this.shafts)==null||u.dispose();const[h,d]=r(s.rayScale);if(this.shafts=new Va(h,d,s.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,s.ssr!=="off"){const[p,f]=r(s.ssr==="half"?.5:1);this.ssr=new $a(p,f,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Ga(o,t),this.comp?this.comp.resize(o,t):this.comp=new La(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const c of this.preRender)c(n,o,t);this.camera=t,ke.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(n,t,r,d),l=this.ao.rt.texture);let i=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let u=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,h,r,d),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,h,d,l,i,u,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,Wt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new X(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),h=new X(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(h)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const u of this.preRender)u(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let d=null;this.ao&&n.ao&&(this.ao.render(s,t,a,h),d=this.ao.rt.texture);let l=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,r,a,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,h,d,l,i,a,t,this.shaftRes()),this.comp.merged.texture}}const Vt=Math.PI/180;function Ya(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Vt,h=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Vt,d=(23.439-4e-7*n)*Vt,l=Math.asin(Math.sin(d)*Math.sin(h)),i=Math.atan2(Math.cos(d)*Math.sin(h),Math.cos(h)),c=((280.46061837+360.98564736629*n)%360+t)*Vt-i,p=o*Vt,f=Math.sin(p)*Math.sin(l)+Math.cos(p)*Math.cos(l)*Math.cos(c),v=Math.asin(f),m=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(p)-Math.tan(l)*Math.cos(p))+Math.PI;return{elevation:v/Vt,azimuth:(m/Vt%360+360)%360}}function Xa(e){const o=e.elevation*Vt,t=e.azimuth*Vt;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ka(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Vt)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const Za={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},R0={el:NaN,az:NaN},c0={el:NaN,az:NaN};function nn(e){const o=Za[e],t=Ya(new Date(o.when),xa,ba);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(c0.el)&&Number.isFinite(c0.az)&&(t.elevation=c0.el,t.azimuth=c0.az),Number.isFinite(R0.el)&&(t.elevation=R0.el),Number.isFinite(R0.az)&&(t.azimuth=R0.az);const s=Xa(t),n=new X(s[0],s[1],s[2]).normalize(),a=Ka(e==="golden"?Math.min(t.elevation,ke.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new ye(a[0],a[1],a[2]);return ke.uSunDir.value.copy(n),ke.uSunColor.value.copy(r),ke.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),ke.uSkyHorizon.value.setRGB(...o.horizon),ke.uSkyMid.value.setRGB(...o.mid),ke.uSkyZenith.value.setRGB(...o.zenith),ke.uSkyGlow.value.setRGB(...o.glow),ke.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:r}}const Qa=`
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
}`,Ja=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,sn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Qa}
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
}`;function an(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?sn:sn.replace("layout(location = 1) out highp vec4 gNormal;","");return new I1({vertexShader:Ja,fragmentShader:s,defines:t,uniforms:{uSunDir:ke.uSunDir,uSunColor:ke.uSunColor,uSkyHorizon:ke.uSkyHorizon,uSkyMid:ke.uSkyMid,uSkyGain:e?ke.uSkyGain:{value:1},uExpTex:ke.uExpTex,uSkyZenith:ke.uSkyZenith,uSkyGlow:ke.uSkyGlow,uSkyGround:ke.uSkyGround,uSkyWarm:ke.uSkyWarm,uDisc:{value:60}},side:Rs,depthWrite:!1,depthTest:!1,toneMapped:!1})}class er{constructor(o){K(this,"dome");K(this,"cubeRT");K(this,"cubeCam");K(this,"capScene",new G1);K(this,"pmrem");K(this,"envRT",null);this.renderer=o;const t=new _1(1,3);this.dome=new _e(t,an(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new _e(t,an(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Es(128,{type:jo,generateMipmaps:!1}),this.cubeCam=new As(.1,10,this.cubeRT),this.pmrem=new qs(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Re{constructor(){K(this,"pos",[]);K(this,"nor",[]);K(this,"uv",[]);K(this,"idx",[]);K(this,"seeds",[]);K(this,"seed",0);K(this,"extra",{});K(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const d=this.extraSize[h],l=a&&a[h]?a[h]:new Array(d).fill(0);for(let i=0;i<d;i++)this.extra[h].push(l[i])}return r}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,r=0,h){const d=rn(o,t,n),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),u=this.vertex(o,d,a,r,h),c=this.vertex(t,d,a+l,r,h),p=this.vertex(s,d,a+l,r+i,h),f=this.vertex(n,d,a,r+i,h);this.tri(u,c,p),this.tri(u,p,f)}quadUV(o,t,s,n,a,r,h,d){const l=rn(o,t,n),i=this.vertex(o,l,a[0],a[1]),u=this.vertex(t,l,r[0],r[1]),c=this.vertex(s,l,h[0],h[1]),p=this.vertex(n,l,d[0],d[1]);this.tri(i,u,c),this.tri(i,c,p)}box(o,t,s,n,a,r){this.quad([o,t,r],[n,t,r],[n,a,r],[o,a,r],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,r],[n,t,s],[n,a,s],[n,a,r],r,t),this.quad([o,t,s],[o,t,r],[o,a,r],[o,a,s],-s,t),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,t,s],[n,t,s],[n,t,r],[o,t,r],o,s)}obox(o,t,s,n,a,r,h,d){const l=-n,i=s,u=a/2,c=r/2,p=(b,k)=>[o+s*b+l*k,t+n*b+i*k],f=p(-u,-c),v=p(u,-c),m=p(u,c),w=p(-u,c),g=(b,k)=>this.quad([b[0],h,b[1]],[k[0],h,k[1]],[k[0],d,k[1]],[b[0],d,b[1]],0,h);g(v,f),g(m,v),g(w,m),g(f,w),this.quad([f[0],d,f[1]],[w[0],d,w[1]],[m[0],d,m[1]],[v[0],d,v[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const r=[...o];for(const c of a)r.push(...c);const h=o.map(c=>new ot(c[0],c[1])),d=a.map(c=>c.map(p=>new ot(p[0],p[1]))),l=Wo.triangulateShape(h,d),i=s?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const c of r){const p=n?n(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,p[0],p[1])}for(const c of l){const p=r[c[0]],f=r[c[1]],v=r[c[2]];(f[0]-p[0])*(v[1]-p[1])-(f[1]-p[1])*(v[0]-p[0])<0===s?this.tri(u+c[0],u+c[1],u+c[2]):this.tri(u+c[0],u+c[2],u+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Nt;o.setAttribute("position",new Ke(this.pos,3)),o.setAttribute("normal",new Ke(this.nor,3)),o.setAttribute("uv",new Ke(this.uv,2)),o.setAttribute("aSeed",new Ke(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Ke(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Rn(this.idx,1):new Gn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function rn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],h=t[1]-e[1],d=t[2]-e[2];let l=n*d-a*h,i=a*r-s*d,u=s*h-n*r;const c=Math.hypot(l,i,u)||1;return l/=c,i/=c,u/=c,[l,i,u]}const tr=`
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
`,or=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,nr=`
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
`;function Fe(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Gs({...o,clearcoat:1}):new Is(o);return t.shadowSide=Ht,t.onBeforeCompile=s=>{if(s.uniforms.uTime=ke.uTime,s.uniforms.uWind=ke.uWind,s.uniforms.uSunDir=ke.uSunDir,s.uniforms.uSunColor=ke.uSunColor,s.uniforms.uBounce=ke.uBounce,s.uniforms.uProbeOn=ke.uProbeOn,s.uniforms.uProbeA=ke.uProbeA,s.uniforms.uProbeB=ke.uProbeB,s.uniforms.uProbeC=ke.uProbeC,s.uniforms.uProbeD=ke.uProbeD,s.uniforms.uProbeOrigin=ke.uProbeOrigin,s.uniforms.uProbeSize=ke.uProbeSize,s.uniforms.uPcss=ke.uPcss,s.uniforms.uFlash=ke.uFlash,s.uniforms.uCoverA=ke.uCoverA,s.uniforms.uCoverB=ke.uCoverB,s.uniforms.uGroundBounce=ke.uGroundBounce,s.uniforms.uSkyWarm=ke.uSkyWarm,e.uniforms)for(const a of Object.keys(e.uniforms))s.uniforms[a]=e.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${or}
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
${tr}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",nr),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function p0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}function be(e,o,t){const[s,n]=ht(e,o);return new X(s,t,n)}const rt=e=>[e.x,e.y,e.z];function $e(e,o,t,s,n=s,a=6){const r=t.clone().sub(o).normalize(),h=r.clone().cross(Math.abs(r.y)>.9?new X(1,0,0):new X(0,1,0)).normalize(),d=r.clone().cross(h),l=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/a)).addScaledVector(d,Math.sin(i*2*Math.PI/a));for(let i=0;i<a;i++){const u=l(i),c=l(i+1);if(a>=6&&s>=.01)for(const[p,f,v]of[[o,s,-1],[t,n,1]]){const m=rt(r.clone().multiplyScalar(v)),w=e.vertex(rt(p),m,0,0),g=b=>e.vertex(rt(p.clone().addScaledVector(b,f)),m,b.dot(h)*f,b.dot(d)*f);e.tri(w,g(v>0?u:c),g(v>0?c:u))}e.quad(rt(o.clone().addScaledVector(u,s)),rt(o.clone().addScaledVector(c,s)),rt(t.clone().addScaledVector(c,n)),rt(t.clone().addScaledVector(u,n)))}}const e0=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function N1(e,o,t,s){function n(d,l,i){t(d,l,.005,.0015,3);const u=e()*.5;for(let c=0;c<11;c++){const p=c*2.4+l.x*.9,f=c%2===0||o>=.75,v=.06+e()*.085,m=.023+e()*.025,w=.035+e()*.086,g=.045+e()*.075,b=u+.18*e();f&&s(d.clone().lerp(l,c/10),p,v,m,w,g,b)}if(i&&e()<.34)for(let c=0;c<6;c++)s(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function a(d,l,i,u,c=0){for(let p=0;p<8;p++){const f=p*2.4+l,v=d.clone().add(e0(f,u*.58,i*(.34+e()*.31)));t(d,v,.017,.006,5);for(let m=0;m<5;m++){const w=f+m*.91-1.82,g=v.clone().add(e0(w,u*(.34+e()*.45),i*(.08+e()*.35)));n(v,g,c)}}}function r(d,l,i,u){t(d,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const p=i.clone().lerp(l,e()**2),f=p.clone().add(e0(2.4*c,.19+e()*.24,e()*.45-.12));t(p,f,.009,.004,4);for(let v=0;v<4;v++)n(f,f.clone().add(e0(v*1.57,.12+e()*.15,e()*.43-.22)),u)}}function h(d,l,i){t(d,l,.133,.085,9);for(const u of i)t(l,u,.078,.051,9);for(let u=0;u<13;u++){const c=i[u%i.length],p=c.clone().add(e0(u*2.4,.23+e()*.23,.04+e()*.2)),f=p.clone().add(e0(u*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,p,.042,.03),t(p,f,.03,.013);for(let v=0;v<12;v++){const m=f.clone().add(e0(v*2.4,.52,e()*.83-.31));t(f,m,.014,.004,4);for(let w=0;w<6;w++)n(m,m.clone().add(e0(w,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:h}}const cn=new X(0,1,0),go=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function sr(e,o){const t=new Mt;t.name="W1-planting";let s=Ye(3090);const n=new Re,a=new Re,r=new Re;function h(m,w,g,b,k,z,x,y=2){const P=go(w+Math.PI/2,1,0),q=go(w,g,k);n.seed=x;const R=P.clone().multiplyScalar(8e-4);let I=[m.clone().sub(R),m,m.clone().add(R)];for(let $=1;$<=y;$++){const ue=$/y,de=m.clone().addScaledVector(q,ue).addScaledVector(cn,-z*ue*ue),se=b*(.035+.965*Math.sin(ue*Math.PI)**.64),te=de.clone().addScaledVector(cn,-.24*se),ve=[te.clone().addScaledVector(P,-se),de,te.clone().addScaledVector(P,se)];for(let C=0;C<2;C++)n.quadUV(rt(I[C]),rt(ve[C]),rt(ve[C+1]),rt(I[C+1]),[C/2,($-1)/y],[C/2,ue],[(C+1)/2,ue],[(C+1)/2,($-1)/y]);I=ve}}const{climber:d,shrub:l,tree:i}=N1(()=>s(),o,(m,w,g,b,k)=>$e(a,m,w,g,b,k),h);for(let m=11.82;m<25.6;m+=.245+s()*.1)l(be(m,-1.245,.678),m,.48+.22*s(),.235);s=Ye(4094428816);for(const[m,w,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const b=be(m,-1.76,.67);for(let k=-2;k<=2;k++){const z=b.clone().lerp(be(m+k*.38,-1.68,.69+w),.62),x=be(m+k*.43,-1.63+s()*.21,.67+w+s()*.37);d(b,z,x,g)}}s=Ye(3092);for(let m=-3;m<=3;m++)d(be(28.25,-1.76,.68),be(28.25+m*.18,-1.8,1.46),be(28.25+m*.41,-1.69,1.87+.17*s()),.91);s=Ye(3685289768);for(const m of[19.13,23.93,24.33]){const w=be(m,-1.36,1.43+s()*.35);$e(a,be(m+.09,-1.39,.67),w,.038,.023);for(let g=0;g<23;g++)h(w,g*2.4,.3+s()*.25,.058,.26+s()*.48,.14+g*.04,.735,8)}s=Ye(687629809);const u=be(7.5,-1.83,2.36);$e(r,be(7.26,-1.85,1.37),u,.165,.121,9);for(let m=0;m<17;m++){const w=m*2.4,g=u.clone().add(go(w,.48,.71-m*.056));$e(a,u,g,.026,.015);for(let b=-8;b<=8;b++)h(g,w+b*.123,.69-.003*b*b,.047,.75-m*.044,.25+s()*.31,.33+s()*.29,4)}s=Ye(2770714907);for(let m=6.57;m<8.82;m+=.31)l(be(m,-1.3,1.38),m,.19,.24,.81);s=Ye(724199201);const c=be(11.84,-1.54,1.31);$e(r,be(11.82,-1.54,.684),c,.14,.109,9);for(let m=0;m<19;m++){const w=m*2.4,g=.63+.15*s(),b=.95-.032*m;let k=c;for(let z=1;z<=20;z++){const x=z/20,y=c.clone().add(go(w,g*x,b*x-.38*x*x));if($e(a,k,y,.009,.007,3),z>=3)for(const P of[-1,1])h(y,w+P*1.12,.176*Math.sin(x*2.99),.011,.088,.045,.24);k=y}}s=Ye(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(be(m,-1.45,.68),m,.9+.47*s(),.42,m<13?.81:.91);s=Ye(1925033327);const p=be(13.43,2.26,2.57);i(be(13.75,2.33,0),p,[be(13.04,2.37,3.15),be(13.79,2.13,2.96),be(13.39,1.76,3.34)]);const f=Fe({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=Ht;const v=new _e(n.build(),f);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,t.add(v);for(const[m,w,g]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const b=new _e(w.build(),g);b.name=m,b.castShadow=b.receiveShadow=!0,t.add(b)}return t.userData.dispose=()=>{t.removeFromParent();for(const m of t.children)m instanceof _e&&m.geometry.dispose();f.dispose()},t}const qo=at(ht(0,0),[22.77,45.73]),S0=(e,o=0)=>ie(qo,e,-o);function a0(e,o){const[t,s]=Ue(qo,e,o);return[t,-s]}const r0=e=>.85-.04*io((e-2)/42,0,1),Jt=[1.35,2.8],U0=Jt[0]-.38,Ro=e=>{const o=io((1.56-e)/.56,0,1);return Jt[0]-(Jt[0]-U0)*o*o},$n=(e,o)=>Ve(e)-.39*io((o-1)/4.3,0,1);function ar(e,o){const[t,s]=a0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Bo(e,o);if(n>=Ro(a)&&n<=Jt[1]&&a>=1&&a<=5.3)return $n(n,a);if(n<=0&&Math.abs(a)<=1)return r0(t)}if(s<=1.85||Ut(e,o)[0]<=2&&t<2)return r0(t)}}function rr(e,o){const[t,s]=a0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[r,h]=Ut(e,o);return r<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[n,a]=Bo(e,o);return n<=.05&&Math.abs(a)<.76||n>Ro(a)+.2&&n<Jt[1]-.2&&a>.65&&a<5.05}const Yt=.5,v0=Ft.steps.end+.65;function ir(e,o){const t=[],s=([de,se],te)=>[de,te,se],n=(de,se,te)=>s(ie(e,de,se),te),a=(de,se,te)=>s(ie(o,de,se),te),r=Ft.steps.width/2,h=Ft.steps.risers[0],d=Ft.steps.end,l=E0.planter.ring,i=s(l[5],0),u=s(l[4],0),c=s(l[3],0),p=n(h,-r,0),f=n(d,-r,Yt),v=n(v0,-r,Yt),m=n(v0,r,Yt),w=a(Ie.end,Ie.across[1],Yt),g=a(Ie.end,1.05,Yt),b=[-139.4,Yt,99.8],k=[-141.1,0,99.8],z=n(v0+1.6,-r,0),x=(de,se,te,ve)=>t.push([de,se,te],[de,te,ve]);x(p,f,b,i),t.push([i,b,u],[u,b,c]),t.push([c,b,g]),x(f,v,k,b),t.push([v,z,k],[k,g,b]);const y=s(Bt(et,-1),Ve(et)),P=34.18,q=s(Bt(P,-1),Ve(P)),R=s(Bt(P,-1.45),0);t.push([k,y,g],[k,R,y],[y,R,q]),x(c,g,w,a(.62,Ie.across[1],0));const I=n(d,r,Yt),$=n(v0,1.6,0);x(f,I,m,v),x(v,m,n(v0+1.6,r,0),z),x(I,m,$,n(h,r,0)),t.push([m,$,n(v0+1.6,r,0)]);const ue=t.map(([de,se,te])=>{const ve=se[0]-de[0],C=se[2]-de[2],F=te[0]-de[0],ae=te[2]-de[2],pe=ve*ae-C*F,De=se[1]-de[1],Se=te[1]-de[1],Te=(C*Se-De*ae)/pe,ge=(De*F-ve*Se)/pe,D=Math.hypot(Te,1,ge),N=[Te/D,1/D,ge/D];return{a:de,b:se,c:te,dx:ve,dz:C,ex:F,ez:ae,det:pe,normal:N}});return{height(de,se){if(!(de<-146||de>-135||se<87||se>102))for(const{a:te,b:ve,c:C,dx:F,dz:ae,ex:pe,ez:De,det:Se}of ue){const Te=((de-te[0])*De-(se-te[2])*pe)/Se,ge=((se-te[2])*F-(de-te[0])*ae)/Se;if(Te>=-1e-8&&ge>=-1e-8&&Te+ge<=1+1e-8)return(1-Te-ge)*te[1]+Te*ve[1]+ge*C[1]}},draw(de){for(const{a:se,b:te,c:ve,det:C,normal:F}of ue){const ae=pe=>de.vertex(pe,F,pe[0],pe[2]);de.tri(ae(se),ae(C<0?te:ve),ae(C<0?ve:te))}}}}const ln=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],cr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],lr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ur=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Hn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],fr=cr;function un(e){const[o,t,s,n]=Qs(e);return(a,r,h=0)=>{if(a<o-h||a>s+h||r<t-h||r>n+h)return!1;if(Kt(a,r,e))return!0;if(h>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(jn(a,r,...e[l],...e[d])<h)return!0}return!1}}function On(e){const o=e.water,t=Wo.area(o.map(([n,a])=>new ot(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],r)=>{const[h,d]=o[(r+1)%o.length],[l,i]=o[(r+2)%o.length];return h===n&&d===a||l===n&&i===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:un(s),apron:un(e.deck)}}const $o=On({id:"north",centre:[-176.66,20.09],water:fr,deck:lr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ho=On({id:"middle",centre:[-128.57,91.95],water:ur,deck:Hn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),hr=$o.wet,dr=Ho.wet;function y1(e,o){return $o.apron(e,o)||Ho.apron(e,o)}function Yn(e){function o(s,n){e.beginPath();for(const[a,r]of s)e.lineTo(a,r);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function pr(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=Yn(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let t1;const Xn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Kn(){if(t1)return t1;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=Yn(o);for(const[r,h,d,l]of[[0,-189,8,$o],[1024,-141,80,Ho]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-h*t,-d*t),o.lineJoin="round",!r){const i=$1.surfaces.find(u=>u.id==="north-pool-lawn");s(i.outline,"#004000");for(const u of $1.surfaces)if(u.finish==="crazy-paving"){u.outline&&s(u.outline,"#400000");for(const c of u.lines??[]){o.beginPath();for(const[p,f]of c)o.lineTo(p,f);n(u.width,"#400000")}}}pr(o,l),o.restore()}const a=new F1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=ro,t1=a,a}const[o1,fn]=Xt.gateway.points,Z0=at(Xt.lane.from,[Xt.lane.to[0]-Xt.lane.from[0],Xt.lane.to[1]-Xt.lane.from[1]]),no=at(o1,[fn[0]-o1[0],fn[1]-o1[1]]),Zn=-Ue(no,Z0.ox,Z0.oz)[1]/(no.cx*Z0.ax+no.cz*Z0.az),nt=at(ie(Z0,Zn,0),[no.cx,no.cz]),tt=at(Tt.foot,[Tt.toward[0]-Tt.foot[0],Tt.toward[1]-Tt.foot[1]]),qe=.6,ut=Tt.end,u0=Tt.risers,{foot:n1,toward:hn}=Ft.steps,lo=at(n1,[hn[0]-n1[0],hn[1]-n1[1]]),Dt=at(ao.axis.origin,ao.axis.along),U1={id:"elena-south",name:"Calle Elena (south)",pts:[ao.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},St=at(Ie.foot,[Ie.toward[0]-Ie.foot[0],Ie.toward[1]-Ie.foot[1]]),Qn=ir(lo,St),V1=15.8,W0=[-154.45,99.4],Go=ie(St,V1,0),Xe=at(W0,[Go[0]-W0[0],Go[1]-W0[1]]),wt=Math.hypot(Go[0]-W0[0],Go[1]-W0[1]),Jn={id:"eva-west",name:"Calle Eva",pts:[U1.pts[3],Ie.foot,ie(St,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},es={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],W0],hw:.85,front:2.3,walk:[0,99],kind:2},It=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xt.lane.from,Xt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},U1,es,Jn],Be=at(xt.frame.origin,xt.frame.along),mt=xt.frame.length,Ae=xt.frame.halfWidth,Ee=xt.level.rise,so=Ee+2.65,Co=.087,Io=.94,V0=.94,B1=xt.doors.map(e=>{const o=Math.max(e.along,xt.level.rampLength+V0+.26+e.width/2),t=e.width/2+.26+V0/2;return{...e,along:o,bays:[o-t,o+t]}});function S1(e,o,t=0){return Math.abs(o)<=Ae+Io-t&&B1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<V0/2-t))}const wo=d0.points.map(([e,o])=>Ue(Be,e,o)),Qe={a0:mt,a1:(wo[0][0]+wo[1][0])/2,hw:Math.abs(wo[0][1]-wo[1][1])/2},vr={a0:-1.6},it={a0:Qe.a1,a1:Qe.a1+5,hw:1.7,path:.95},Je=at([-170.75,68.45],[.3,.954]),Pt=1.15,lt=7.4,Ne=1.45,Rt=qe+2.85,M1=[-176.66,20.09],k1=[-128.57,91.95],mr=-.16,Ce={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ct=[{id:"walk-apron",f:Be,a0:vr.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:Be,a0:0,a1:mt,c0:-Ae,c1:Ae,kind:2,y:Ee},{id:"walk-court",f:Be,a0:Qe.a0,a1:Qe.a1,c0:-Qe.hw,c1:Qe.hw,kind:2,y:Ee},{id:"miguel",f:Je,a0:0,a1:lt,c0:-Ne,c1:Ne,kind:2,y:qe},{id:"junction",f:at([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Be,a0:it.a0,a1:it.a1-.5,c0:-.95,c1:it.path,kind:1,y:Ee},{id:"miguel-return",f:Xe,a0:-.25,a1:wt,c0:-1.27,c1:1.27,kind:2,y:qe}];function gr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=xt.level;return o>t[0]?Math.min(1,e/s)*Ee:Ee*n.filter(a=>e>=a).length/n.length}function wr(e,o){return e<0?0:e>=Ie.end?.5+(qe-.5)*Math.min(1,(e-Ie.end)/(V1-Ie.end)):o>=Ie.across[0]&&o<=Ie.across[1]?.5*Ie.risers.filter(t=>e>=t).length/Ie.risers.length:.5*e/Ie.end}function ts(e,o){const t=ia(e,o);if(t!==void 0)return t;const s=na(e,o);if(s!==void 0)return s;const n=ha(e,o);if(n!==void 0)return n;const a=ar(e,o);if(a!==void 0)return a;const[r,h]=Ue(Be,e,o);if(r>=0&&r<=mt&&Math.abs(h)<=Ae)return gr(r,h);if(S1(r,h))return Ee+Co;if(r>mt&&r<=Qe.a1&&Math.abs(h)<=Qe.hw||r>Qe.a1&&r<=it.a1+.3&&Math.abs(h)<=it.hw+.3)return Ee;const[d,l]=Ue(lo,e,o);if(d>=0&&d<=Ft.steps.end&&Math.abs(l)<=Ft.steps.width/2)return Yt*Ft.steps.risers.filter(b=>d>=b).length/Ft.steps.count;const i=Qn.height(e,o);if(i!==void 0)return i;const[u,c]=Ue(tt,e,o);if(u>0&&Math.abs(c)<2.2)return u>=ut?qe:c>=Tt.across[0]?qe*u0.filter(b=>u>=b).length/u0.length:qe*u/ut;const[p,f]=Ue(St,e,o);if(p>=0&&p<V1+1.1&&Math.abs(f)<1.1)return wr(p,f);const[v,m]=Ue(Xe,e,o);if(v>-.5&&v<=wt&&Math.abs(m)<1.4)return qe;const[w,g]=Ue(Je,e,o);return w>-1&&w<lt+1&&Math.abs(g)<2||f0(es,e,o).d<2?qe:0}function f0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],h=e.pts[a+1],d=h[0]-r[0],l=h[1]-r[1],i=Math.hypot(d,l);let u=((o-r[0])*d+(t-r[1])*l)/(i*i);u=Math.max(0,Math.min(1,u));const c=r[0]+d*u,p=r[1]+l*u,f=Math.hypot(o-c,t-p);f<s.d&&(s={d:f,s:n+u*i,side:Math.sign(d*(t-r[1])-l*(o-r[0]))}),n+=i}return s}function vt(e,o,t,s=0){const[n,a]=Ue(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function _t(e,o,t,s,n){return[ie(e,o,s),ie(e,t,s),ie(e,t,n),ie(e,o,n)]}function xr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],r=a[0]-n[0],h=a[1]-n[1],d=Math.hypot(r,h),l=r/d,i=h/d,u=-i*o,c=l*o,p=.02;if(t.push([[n[0]-l*p+u,n[1]-i*p+c],[a[0]+l*p+u,a[1]+i*p+c],[a[0]+l*p-u,a[1]+i*p-c],[n[0]-l*p-u,n[1]-i*p-c]]),s>0){const f=[];for(let v=0;v<16;v++){const m=v/16*Math.PI*2;f.push([n[0]+Math.cos(m)*o,n[1]+Math.sin(m)*o])}t.push(f)}}return t}function Ct(e,o,t,s){const n=o.map(([a,r,h])=>[a,s??r-t,h]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(n[a],n[r],o[r],o[a])}}function _o(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let u=1;u<=t;u++){const c=o[u-1],p=o[u];for(let f=0;f<4;f++){const v=(f+1)%4;e.quad(c[f],c[v],p[v],p[f])}}const[s,n,a,r]=o[0];e.quad(r,a,n,s);const[h,d,l,i]=o[t];e.quad(h,d,l,i)}function dn(e,o){_o(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function z1(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const r=[n,...a].map((u,c)=>{const p=u[0],f=u.at(-1);f&&p[0]===f[0]&&p[1]===f[1]&&(u=u.slice(0,-1));const v=To(u);if(!v)throw Error("Empty wall contour");return v>0==(c===0)?u:[...u].reverse()}),h=([u,c],p)=>{const[f,v]=ie(o,u,p);return[f,c,v]},d=r.map(u=>u.map(([c,p])=>new ot(c,p))),l=Wo.triangulateShape(d[0],d.slice(1)),i=r.flat();for(const u of[-1,1]){const c=e.vertexCount,p=[o.cx*u,0,o.cz*u];for(const f of i)e.vertex(h(f,u<0?t:s),p,...f);for(const[f,v,m]of l)u>0?e.tri(c+f,c+v,c+m):e.tri(c+f,c+m,c+v)}for(const u of r)u.forEach((c,p)=>{const f=u[(p+1)%u.length];e.quad(h(c,t),h(f,t),h(f,s),h(c,s))})}const br=()=>Fe({key:"eva-mat",surface:`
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
}`}),yr=()=>Fe({key:"eva-cover",surface:`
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
}`});function os(e,o,t){const s=Ye(2708),n=e(Fe({key:"eva-leaf",params:{side:Ht},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new X(0,1,0),h=x=>x.toArray();function d(x,y,P,q=P*.65){const R=y.clone().sub(x).normalize(),I=R.clone().cross(Math.abs(R.y)>.96?new X(1,0,0):r).normalize(),$=R.clone().cross(I),ue=P>.036?8:3;let de=x.clone().addScaledVector(I,P),se=y.clone().addScaledVector(I,q);for(let te=1;te<=ue;te++){const ve=Math.PI*2*te/ue,C=I.clone().multiplyScalar(Math.cos(ve)).addScaledVector($,Math.sin(ve)),F=x.clone().addScaledVector(C,P),ae=y.clone().addScaledVector(C,q);a.quad(h(de),h(F),h(ae),h(se)),P>.024&&(a.quad(h(x),h(F),h(F),h(de)),a.quad(h(y),h(se),h(se),h(ae))),de=F,se=ae}}function l(x,y,P,q,R,I=0){if(P<.001)return;const $=Math.cos(y),ue=Math.sin(y),de=x.clone().add(new X($*P,q,ue*P)),se=x.clone().lerp(de,.49);se.y+=P*.21,n.seed=I+s();for(const te of[-1,1]){const ve=se.clone().add(new X(ue*R*te,-R*.38,-$*R*te)),C=x.clone().lerp(de,.81).add(new X(ue*R*te*.66,P*.08,-$*R*te*.66));n.quadUV(h(x),h(ve),h(C),h(de),[.5,0],[.5+te*.5,.48],[.5+te*.33,.81],[.5,1])}}function i(x,y,P,q=0){const R=s()*6;for(let I=0;I<P;I++){const $=y*(.51+.6*s());l(x,R+I*2.4,$,$*(s()*1.9-.96),$*(q?.43:.24),q)}}function u(x,y,P,q,R=0){const I=a.idx.length,$=n.idx.length;for(let ue=0;ue<q*(.55+t*.45);ue++){const de=ue*2.4,se=P*Math.sqrt(s()),te=x.clone().add(new X(Math.cos(de)*se,y*(.5+s()*.51),Math.sin(de)*se));d(x,te,.009,.003);for(let ve=1;ve<=3;ve++)i(x.clone().lerp(te,ve/3),.067+P*.13,6);R&&s()<.23&&i(te,.048,7,R)}x.x>U0-P-.12&&x.x<Jt[1]+P+.12&&x.z>1&&(a.idx.length=I,n.idx.length=$)}for(const[x,y]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=x;P<y;P+=.14)u(new X(P,Ve(P)+.05,1.31),.24+s()*.092,.111,9);for(let P=x+.51;P<y;P+=1.26+s()*.75)u(new X(P,Ve(P)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[x,y]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=x;P<y;P+=.26)u(new X(P,x>32?.66:Ve(x)+.26,x>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function c(x,y,P,q,R){const I=x.clone().add(new X(Math.cos(y)*P,P*(.31+s()),Math.sin(y)*P));if(x.x<22?I.z=Math.max(-1.14,I.z):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),R>.035){const $=x.clone().lerp(I,.43);$.y-=.09*P,$.x+=.11*P*Math.sin(y),d(x,$,R,R*.83),d($,I,R*.83,R*.64)}else d(x,I,R,R*.64);if(q)for(let $=0;$<3;$++)c(I,y+$*2.1+s(),P*.66,q-1,R*.56);else for(let $=0;$<4;$++)i(x.clone().lerp(I,.25*($+1)),.263,9)}const p=new X(31.47,.82,-3.05),f=e(o.pot);for(let x=0;x<20;x++){const y=(P,q,R)=>[p.x+Math.cos(P*Math.PI/10)*q,R,p.z+Math.sin(P*Math.PI/10)*q];f.quad(y(x,.18,.82),y(x,.265,1.24),y(x+1,.265,1.24),y(x+1,.18,.82)),f.quad(y(x,.27,1.19),y(x,.27,1.26),y(x+1,.27,1.26),y(x+1,.27,1.19)),e(o.soil).quad(y(x,0,1.24),y(x+1,.27,1.24),y(x+1,.27,1.24),y(x,.27,1.24))}const v=new X(31.31,2.14,-2.91);d(p,v,.042);for(let x=0;x<8;x++)c(v,x*2.4,.23+.03*x,1,.018);u(new X(31.47,1.21,-3.05),.32,.21,14);const m=new X(17.34,.87,-1.31),w=new X(17.21,2.62,-1.21),g=new X(17.43,1.63,-1.26),b=[[m,.135],[m.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(w,.22),.099],[w,.078]];for(let x=0;x<12;x++){let y=function(P,q){const[R,I]=b[P],$=q*Math.PI/6;return h(R.clone().add(new X(Math.cos($)*I,0,Math.sin($)*I)))};for(let P=1;P<b.length;P++)a.quad(y(P-1,x),y(P,x),y(P,x+1),y(P-1,x+1));a.quad(h(w),y(4,x+1),y(4,x+1),y(4,x))}for(const x of[-1,1]){const y=g.clone().lerp(w,x<0?.39:.68),P=y.clone().add(new X(x*.24,.32,.055)),q=P.clone().add(new X(x*.46,.43,.19));d(y,P,.069,.054),d(P,q,.057,.039),c(q,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)c(w,x*2.4,.32+s()*.2,2,.028);for(let x=0;x<6;x++)c(w,x*1.04,.73+s()*.36,3,.081);for(let x=0;x<5;x++){const y=new X(8.97+s()*.77,.83,-2.98+s()*.5),P=y.clone().add(new X(s()*.48-.24,1.1+s(),s()*.54-.27));d(y,P,.094,.063);for(let q=0;q<9;q++){const R=.5+x*.82+q*Math.PI+.24*s(),I=P.clone().add(new X(Math.cos(R)*s()*.83,.32+s()*.76,Math.sin(R)*s()*.87));d(P,I,.03,.015);const $=.29+s()*.73,ue=.53+s()*.91,de=.213+s()*.14;n.seed=.18+s()*.77;const se=Math.cos(R),te=Math.sin(R);for(const ve of[-1,1]){let C=I,F=I.clone().add(new X(te*.005*ve,0,-se*.005*ve));for(let ae=1;ae<=9;ae++){const pe=ae/9,De=de*Math.pow(Math.sin(Math.PI*pe),.56),Se=.24*Math.sin(pe*Math.PI),Te=I.clone().add(new X(se*$*pe,ue*pe+Se,te*$*pe)),ge=Te.clone().add(new X(te*De*ve,-De*(.35+.27*Math.sin(pe*11+x)),-se*De*ve)),D=(ae-1)/9;if(ae===1||ae===9||(q+3*x+ae*2+ve)%13!==0)n.quadUV(h(C),h(Te),h(ge),h(F),[.5,D],[.5,pe],[.5+.5*ve,pe],[.5+.5*ve,D]);else{const N=F.clone().lerp(ge,.8);n.quadUV(h(C),h(Te),h(N),h(F),[.5,D],[.5,pe],[.5+.5*ve,pe],[.5+.5*ve,D])}C=Te,F=ge}}}}function k(x,y,P,q){const R=x.clone().lerp(y,.68);x.x>33&&R.set(34.25,2.86,-2.02),R.x-=.16,d(x,R,.032),d(R,y,.024);for(let I=0;I<6;I++){const $=.28+.12*I,ue=x.clone().lerp(R,$),de=I%2?1:-1,se=ue.clone().add(new X((.09+s()*.21)*de,.21+s()*.19,x.z>0?-.06:.06));for(let te=1;te<=3;te++){const ve=ue.clone().lerp(se,te/4),C=ve.clone().add(new X(de*(.06+.17*s()),s()*.29-.095,(x.z>0?-1:1)*.085));d(ve,C,.005,.002),i(C,.114,6),q&&I>2&&s()<.42&&i(C,.065,6,q)}d(ue,se,.009),i(se,.14,9),i(ue,.09,6)}for(const I of[-1,1]){let $=y;for(let ue=1;ue<=12;ue++){const de=y.clone().addScaledVector(P,ue*I/12);de.y+=.13*Math.sin(ue*.75)+.16*Math.sin(ue*.49+x.x)-.095*s(),d($,de,.014);for(let se=0;se<6;se++){const te=de.clone().add(new X(s()*.38-.19,s()*.66-.36,s()*.36-.18));d(de,te,.004),i(te,.134,8),i(de.clone().lerp(te,.49),.113,5),q&&s()<.71&&i(te,.099,9,q)}$=de}}}for(const[x,y,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])k(new X(x,Ve(x),y),new X(x,Ve(x)+2.06,y-.04),new X(x>27?.81:x===16.63?1.34:x===22?1.02:1.81,0,0),P);k(new X(28.87,.86,-1.22),new X(28.68,3.68,-1.19),new X(1.49,0,0),1),k(new X(33.73,.66,-2.05),new X(34.33,2.96,-.89),new X(0,0,1.32),1),k(new X(11.27,.77,-5.43),new X(11.24,2.67,-4.58),new X(0,0,1.68),1),k(new X(24.05,.63,1.69),new X(24.09,2.74,2.16),new X(0,0,1.23),1);for(let x=32.2;x<34.1;x+=.13){const y=new X(x,.68,-2.03);for(let P=0;P<13;P++)l(y,P*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const y=new X(x,Ve(16.3)+.295,-1.13);for(let P=0;P<9;P++)l(y,P*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const x of[18.52,20.86]){const y=new X(x,.65,4.1);d(y,y.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)u(y.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const z=new X(17.86,3.17,3.82);d(new X(18,.65,3.82),z,.103,.082);for(let x=0;x<14;x++){const y=x*2.4,P=Math.cos(y),q=Math.sin(y);let R=z;for(let I=1;I<=17;I++){const $=I/17,ue=z.clone().add(new X(P*$*1.43,2.37*$-(1.1+x*.128)*$*$,q*$*1.43));d(R,ue,.013*(1-$*.8));for(const de of[-1,1])l(ue,y+de*1.24,.38*Math.sin(Math.PI*$)+.04,-.215*$,.032);R=ue}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new X(x,Ve(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let y=0;y<5;y++)u(new X(x,Ve(x)+.05,1.47+y*.125),.25+s()*.13,.092,7)}const[Sr,xo]=L0,Mr=`
  vec2 offsetMP=wp.xz-vec2(${me(s0.ox)},${me(s0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${me(s0.ax)},${me(s0.az)})),
               dot(offsetMP,vec2(${me(s0.cx)},${me(s0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${me(I0.paving.along[0])} && mp.x<${me(L0[0].a)} &&
       mp.y>=${me(I0.paving.across[0])} && mp.y<=${me(I0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${L0.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${me(e)} && mp.x<${me(o)}) bounds=mix(vec2(${me(t)},${me(n)}),vec2(${me(s)},${me(a)}),(mp.x-${me(e)})/${me(o-e)});`).join("")}
    bool apron=mp.x>=${me(Jo.along[0])} && mp.x<${me(Jo.along[1])} && mp.y<${me(Jo.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${me(w1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${me(xo.a)} && mp.x<${me(xo.b)})
        right=mix(${me(Sr.s)},right,smoothstep(${me(xo.a)},${me(xo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${me(w1.columns)}*pitch/(right-bounds.x),mp.x-${me(L0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,kr=new ft(Be.ox,Be.oz,Be.ax,Be.az),ns=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function pn(e=new ye(1,1,1),o="stucco"){return Fe({key:o,uniforms:{uTint:{value:e},uWalkF:{value:kr},uStains:ke.uStains},surface:ns+`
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
}`})}function zr(){return Fe({key:"painted",surface:ns+`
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
}`})}const ss=`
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
`;function Pr(e){return Fe({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Kn()}},surface:ss+Wn+ta+`
uniform vec4 uLaneA[${Ze.segments}]; uniform vec4 uLaneB[${Ze.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ze.rectangles}]; uniform vec4 uRectB[${Ze.rectangles}]; uniform vec4 uRectC[${Ze.rectangles}];
uniform vec4 uMatA[${Ze.mats}];
${Xn}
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
  bool inlaid=kind==2. && w1.y>${me(gt.miguelInset)};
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
      bool ramp=w1.x<${me(gt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${me(gt.aggregate)} : 0.115;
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
  ${Mr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Dr(e="terracotta"){return Fe({key:e,surface:ss+`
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
}`})}function Tr(){return Fe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Cr(){return Fe({key:"roof",surface:`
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
}`})}function bo(e=new ye(.28,.14,.07),o="timber"){return Fe({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function P1(e,o){return Fe({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Er(){return Fe({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Ar(){const e=Fe({key:"awning",surface:`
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
}`});return e.side=Ht,e}function s1(e="leaves",o=.55){const t=Fe({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Ht,t}function vn(e=new ye(.2,.15,.11),o="bark"){return Fe({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function qr(){return Fe({key:"pot",surface:`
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
}`})}function Fo(e=null,o=new ye(.78,.78,.74),t="ceramic"){return Fe({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Rr(){return Fe({key:"coping",surface:`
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
}`})}function Gr(){return Fe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Ir(){return Fe({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function _r(){return Fe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Fr({centre:e,depths:o,steps:t}){return Fe({key:"water",uniforms:{uBasin:{value:new ft(...e,...o)},uFlight:{value:t?new ft(...t.start,...t.forward):new ft},uBend:{value:new X(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Lr(){return Fe({key:"pooltile",physical:!0,surface:`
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
}`})}function mn(e=6){return Fe({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function jr(){const e=Fe({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Ht,e}function P0(e,o){return Fe({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Wr(){return Fe({key:"coir",surface:`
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
}`})}function Nr(){return Fe({key:"soilmound",surface:`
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
}`})}function Ur(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),_o(o(s),Array.from({length:25},(i,u)=>{const c=-5.22+u*.052,p=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,p,c],[11.36,p,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const u=-5.074+i*.079;t(a,11.51,11.55,u,u+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(s,11.65,11.78,i-.63,i+.63,4,5.92),t(a,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let u=0;u<24;u++)t(a,11.592,11.633,i-.48,i+.48,4.11+u*.066,4.161+u*.066);t(s,11.55,11.79,i-.66,i+.66,5.73,5.85)}function r(i,u,c,p,f,v,m){const w=i-c/2,g=i+c/2,b=(x,y,P,q,R,I,$)=>t(x,y,P,u+(v>0?q:-R),u+(v>0?R:-q),p+I,p+$),k=m==="gate";k||b(e.glass,w,g,0,.035,0,f);for(const x of[w-.06,g])b(s,x,x+.06,-.012,k?.11:.122,-.04,f+.065);if(b(s,w-.09,g+.09,0,.11,f,f+.085),b(e.terracotta,w-.08,g+.08,0,.14,-.04,0),m==="grille"){for(let x=w;x<=g;x+=.106)b(n,x,x+.016,.118,.134,0,f);for(const x of[0,.19,f*.53,f-.18,f-.025])b(n,w,g,.104,.126,x,x+.024);for(const x of[w,g-.032])b(n,x,x+.032,.035,.14,0,f);b(a,i-.024,i+.024,.034,.06,0,f);return}const z=Math.ceil(c/.088);for(let x=0;x<z;x++){const y=w+x*c/z;b(x%5===1?e.timberBench:a,y,y+c/z-.003,.034,.063,.01,f)}for(const x of[w,i-.024,g-.048])b(a,x,x+.048,.06,.081,0,f);if(k){for(const x of[.01,f-.13])b(a,w,g,.064,.085,x,x+.112);b(e.brass,g-.14,g-.084,.064,.108,.89,1.04),b(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let x=.07;x<f-.06;x+=.06)b(a,w+.04,g-.04,.061,.09,x,x+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,u,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(i,u,c,1.58,1.55,1,"grille");for(const[i,u,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(i,u,c,4.19,1.56,1,"shutter");for(const[i,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(i,u,1.38,4.05,1.63,-1,"shutter");for(const[i,u,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,i,u,c-.22,c+.108,6.18,6.36),t(s,i,u,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(a,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const u=i<31;t(s,u?i-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,u?i:32,u?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(s,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}_o(o(s),Array.from({length:43},(i,u)=>{const c=Math.cos(Math.PI*(1-u/42)),p=30.845+1.155*c,f=3.12-.63*(1-Math.sqrt(1-c*c));return[[p,f,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,f,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(s,i,i+.06,.875,1.035,.42,.998);for(const[i,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,i,u,.947,1.08,.41,.91),t(s,i,u,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const u of[-1.44,-1.226])t(n,i,i+.02,u,u+.02,2.58,2.89);const h=P1(new ye(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const d=yr();d.name="cast-lid";const l=o(d);for(let i=0;i<48;i++){let u=function(f,v){const m=29.99+Math.cos(f)*.192;return[m,Ve(m)+v,-.63+Math.sin(f)*.192]};const c=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const f of[1,-1]){const v=f>0?.004:-.01,m=[0,f,0],w=l.vertex([29.99,Ve(29.99)+v,-.63],m,0,0),g=b=>l.vertex(u(b,v),m,.192*Math.cos(b),.192*Math.sin(b));l.tri(w,g(f>0?p:c),g(f>0?c:p))}l.quad(u(c,-.01),u(c,.004),u(p,.004),u(p,-.01))}for(const[i,u,c]of[[0,9.79,-1.06],[0,U0,1.06],[Jt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<u;p+=.54){const f=Math.min(u,p+.54);t(s,p,f,c-.06,c+.06,.21,Ve(p)+.114),t(s,p,f,c-.049,c+.049,Ve(p)+.112,Ve(p)+.124)}for(const i of[.45,26.08]){const u=Ve(i);for(let c=0;c<57;c++)t(h,i-.055,i+.055,-1+c*.035,-.982+c*.035,u-.004,u+.007);for(const c of[i-.066,i+.055])t(h,c,c+.011,-1,1,u-.008,u+.008)}for(const[i,u,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=Ve(i)+(i<4?.075:.007);t(h,i-c/2,i+c/2,u-c*.42,u+c*.42,p-.03,p),t(h,i-c*.46,i+c*.46,u-c*.38,u+c*.38,p,p+.004);for(let f=-5;f<=5;f++){const v=i+f*c*.075;t(h,v-.004,v+.004,u-c*.34,u+c*.34,p+.004,p+.006)}}for(const[i,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=Ve(i),p=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,u-.065,u+.065,c,c+p),t(e.lanternPane,i-.11,i+.11,u-.11,u+.11,c+p-.16,c+p+.042),t(n,i-.133,i+.133,u-.133,u+.133,c+p+.04,c+p+.086),p>1){for(let f=0;f<9;f++){const v=.18-.017*f;t(n,i-v,i+v,u-v,u+v,c+p+.086+f*.02,c+p+.106+f*.02)}t(e.steel,i-.16,i+.16,u-.02,u+.086,c+2.28,c+2.39)}}}const as=()=>Fe({key:"eva-pressed-clay",surface:ea+`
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
}`}),rs=()=>Fe({key:"eva-lime",surface:`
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
}`}),is=()=>Fe({key:"eva-earth",surface:`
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
}`});function Vr(e,o=1,t=!0){const s=new Mt;s.name="W2",s.position.set(st.ox,0,st.oz),s.rotation.y=Math.atan2(-st.az,st.ax);const n=as(),a=rs(),r=is(),h=new Map;function d(y){return h.has(y)||h.set(y,new Re),h.get(y)}function l(y,P,q,R,I,$,ue){d(y).box(P,$,R,q,ue,I)}function i(y,P,q,R,I,$=0,ue=!1){const de=[P,...X0.filter(te=>te>P&&te<q),q];function se(te,ve){return[te,Ve(te)+$,ve+(ue?bt(te):0)]}for(let te=1;te<de.length;te++){const ve=de[te-1],C=de[te];d(y).quadUV(se(ve,R),se(ve,I),se(C,I),se(C,R),[ve,R],[ve,I],[C,I],[C,R])}}let u=0;for(const y of je.drains)i(n,u,y-je.drainHalfWidth,-1,1),i(e.ironBlack,y-je.drainHalfWidth,y+je.drainHalfWidth,-1,1),u=y+je.drainHalfWidth;i(n,u,et,-1,1,0,!0);const c=y=>{const[P,q]=Ue(st,...ie(St,je.ramp.end,-y));return[P,.5,q]};d(n).quadUV([et,Ve(et),bt(et)-1],[et,Ve(et),bt(et)+1],c(1.05),c(-1.05),[et,-1],[et,1],[et+je.gate-je.ramp.end,1.05],[et+je.gate-je.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[y,P,q]of[[0,U0,3.6],[Jt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(r,y,P,1,q,.06);for(const[y,P,q]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(n,y,P,1,q);for(const R of[y-.11,P])l(a,R,R+.11,1.1,q,.25,Ve(R)+.115)}i(n,20.78,23.61,-1.5,-1),i(n,11.45,16.3,-1.82,-1),i(n,9.9,11.45,-5.15,-1),l(a,9.79,9.9,-6,-1,.26,Ve(9.9)+.12),i(r,9.9,11.45,-6,-5.15,.06),l(a,9.9,11.45,-5.25,-5.15,.26,.918),i(n,24.24,29.5,1,1.24),l(a,24.32,28.55,1.21,3.24,.3,.67);function p(y,P,q,R,I=2){l(a,y,P,q,R,0,Ve((y+P)/2)+I)}p(2.9,3.12,3.6,10.1);for(const y of[6.5,10.84,15.19])p(y,y+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(a,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),l(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[y,P]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,y,P,-1.5,-1,0,Ve(y)+.29);const R=Ve(y)+.29;l(r,y+.066,P-.066,-1.5+.01,-1.078,R,R+.022),l(a,y,P,-1.078,-.992,R,R+.067);for(const I of[y,P-.066])l(a,I,I+.066,-1.5,-1.078,R,R+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),l(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(y,P,q,R,I,$,ue=je.face.tread){const de=d(e.terracotta),se=[[y,$,q],[y,$,R],[P,$,R],[P,$,q]],te=se.map(([C,,F])=>[C,I,F]);de.quad(te[3],te[2],te[1],te[0]);for(let C=0;C<4;C++){const F=(C+1)%4;de.quad(te[C],te[F],se[F],se[C])}const ve=d(n);ve.seed=ue,ve.quadUV([y,$,q],[y,$,R],[P,$,R],[P,$,q],[y,q],[y,R],[P,R],[P,q]),ve.seed=je.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,je.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const v=(y,P)=>[y,Ve(y)+P,bt(y)-1],m=(y,P)=>[[30.82,P,-1.8],v(30.82,y),v(32,y),[32,P,-1.8]];Ct(d(e.painted),m(0,.805),0,.32);const w=br();w.name="porch-mat",Ct(d(w),m(.015,.82),.015);for(const[y,P,q]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const R=($,ue)=>[$,Ve($),ue],I=$=>bt($)-1;d(n).quadUV(R(y,q),R(y,I(y)),R(P,I(P)),R(P,q),[y,q-bt(y)],[y,-1],[P,-1],[P,q-bt(P)])}function g(y,P,q,R,I,$){const ue=(de,se)=>[de,Ve(de)+I,se];Ct(d($),[ue(y,R),ue(y,bt(y)-1-q),ue(P,bt(P)-1-q),ue(P,R)],0,.25)}const b=34.18,k=(y,P)=>[y,Ve(y)+.19,P];g(32.08,b-.08,0,-2.27,.17,a),Ct(d(r),[k(32.08,-2.27),k(32.08,bt(32.08)-1.081),k(b-.08,bt(b-.08)-1.081),k(b-.08,-2.27)],.02);for(const y of[32,b-.08])g(y,y+.08,0,-2.27,.24,a);const z=(y,P)=>[y,Ve(y)+.24,bt(y)-1-P];Ct(d(a),[z(32.08,.081),z(32.08,0),z(b-.08,0),z(b-.08,.081)],.07),g(b,et,0,-1.96,.17,a),p(34.18,et,-2.32,-1.91,2.27);const x=et-32.94;d(a).obox(32.94+x/2,.85,.985,-.1724,x*1.024,1,0,2.78),i(n,29.5,et,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),_o(d(e.painted),Array.from({length:31},(y,P)=>{const q=24.82+P*.047,R=2.91-.31*(q-25.5)**2;return[[q,2.66,.98],[q,R,.98],[q,R,1.32],[q,2.66,1.32]]}));for(const y of[24.9,26.02])l(a,y,y+.11,.986,1.31,.32,2.69);for(const[y,P]of[[24.24,24.9],[26.13,28.42]])l(a,y,P,1.006,1.262,2.61,2.716);l(a,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),l(a,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(a,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(a,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(a,31.91,32.04,.46,1.02,.31,6.26),l(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),Ur(e,d,l),t&&os(d,e,o);for(const[y,P]of h){const q=new _e(P.build(),y);q.name=y===n?"W2-clay":y===a?"W2-lime":y===r?"W2-earth":"W2-"+(Object.keys(e).find(R=>e[R]===y)??(y.name||"leaves")),q.castShadow=q.receiveShadow=!0,s.add(q)}return s}function Br(e,o){const t=new Mt;t.name="W2-planting",t.position.set(st.ox,0,st.oz),t.rotation.y=Math.atan2(-st.az,st.ax);const s=new Map;os(r=>(s.has(r)||s.set(r,new Re),s.get(r)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([r,h])=>{const d=new _e(h.build(),r);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===r)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const r of a)r.geometry.dispose(),n.has(r.material)||r.material.dispose()},t}function a1(e,o,t,s,n,a=n*.86){const[r,h]=ie(o,t,s);return{id:e,x:r,z:h,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:yo,across:So}=xt.pebbleMat,cs={id:"B0",lanes:It,rectangles:ct,mats:[a1("walkway",Be,(yo[0]+yo[1])/2,(So[0]+So[1])/2,(yo[1]-yo[0])/2,(So[1]-So[0])/2),a1("inner",Xe,4.85,0,.76),a1("miguel",Je,4.9,0,.8)]};function r1(e){return{value:new ft(e.ox,e.oz,e.ax,e.az)}}function $r(e){const o=Na(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:r1(St),uSouth:r1(Dt),uGateway:r1(nt),uDeck:{value:new ft(Ce.x0,Ce.x1,Ce.z0,Ce.z1)}}}function x0(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function ls(e){return x0(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const o0={cervantes:L1(0),west:ht(2,0),eva:Bt(0),east:Bt(et),south:Zt(0,0),alberto:ht(q0,0)},M0=[{id:"B0",bounds:K0,joins:["cervantes","east","south","alberto"],surface:cs},{id:"E1",bounds:x0([o0.alberto,ht(Vo,0)],6),joins:["alberto"]},{id:"W1",bounds:x0([o0.west,o0.cervantes,ht(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:x0([S0(-2,-2),S0(-2,10.5),S0(53,-2),S0(53,10.5),o0.west,o0.eva],3),joins:["west","eva"]},{id:"W2",bounds:x0([o0.eva,o0.east],4),joins:["eva","east"]},{id:"MP2",bounds:x0(L0.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[Zt(e,t),Zt(e,n),Zt(o,s),Zt(o,a)]),4),joins:["south"]}],Q0=ls(M0.map(e=>e.bounds)),Hr={x0:-245,x1:-75,z0:-35,z1:135},us=ls([Hr,wa,x0([[Q0.x0,Q0.z0],[Q0.x1,Q0.z1]],12)]),Or=M0.flatMap(e=>e.surface?[e.surface]:[]);function Yr(e,o,t){const s=[{id:"W1",build:()=>sr(o,t)},{id:"W2",build:()=>Br(o,t)}],n=new Set(M0.map(r=>r.id));if(n.size!==M0.length)throw Error("Duplicate section ID");for(const[r,[h,d]]of Object.entries(o0)){const l=M0.filter(i=>i.joins.includes(r));if(l.length!==2||l.some(({bounds:i})=>h<i.x0||h>i.x1||d<i.z0||d>i.z1))throw Error("Unpaired or uncovered join "+r)}const a=s.map(({id:r,build:h})=>{if(!n.delete(r))throw Error("Unknown or duplicate garden "+r);const d=M0.find(c=>c.id===r).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function u(c,p,f){const v=Math.hypot(Math.max(0,d.x0-c,c-d.x1),Math.max(0,d.z0-p,p-d.z1));if(!l&&v<=26)l=h(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&v>(f?26:32))i();else return!1;return!0}return{update:u,release:i}});return{update(r,h,d=!1){let l=!1;for(const i of a)i.update(r,h,d)&&(l=!0);return l},dispose(){for(const r of a)r.release()}}}function Xr(){const e=O1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;O1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Kr(e,o,t,s){const n=s??Q0,a=s??us,r=new X((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const h=r.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(h),d.lookAt(r),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),i=s?[s]:M0.map(q=>q.bounds);let u=1/0,c=-1/0,p=1/0,f=-1/0;const v=new X;for(const q of i)for(const R of[q.x0-3,q.x1+3])for(const I of[q.z0-3,q.z1+3])for(const $ of[s?-4:-.5,8])v.set(R,$,I).applyMatrix4(l),u=Math.min(u,v.x),c=Math.max(c,v.x),p=Math.min(p,v.y),f=Math.max(f,v.y);let m=1/0,w=-1/0;for(const q of[a.x0,a.x1])for(const R of[a.z0,a.z1])for(const I of[s?-4:-1,14])v.set(q,I,R).applyMatrix4(l),m=Math.min(m,-v.z),w=Math.max(w,-v.z);d.left=u,d.right=c,d.bottom=p,d.top=f,d.near=Math.max(.5,m-5),d.far=w+5,d.updateProjectionMatrix();const g=c-u,b=f-p,k=t/Math.max(g,b),z=Math.min(t,Math.max(256,Math.ceil(g*k/64)*64)),x=Math.min(t,Math.max(256,Math.ceil(b*k/64)*64));e.shadow.mapSize.set(z,x),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const y=d.far-d.near,P=Math.max(g,b)/t;return e.shadow.bias=-.05/y,e.shadow.normalBias=P*2.6,e.shadow.radius=1,ke.uPcss.value.set(y,P,2*Math.tan(.265*Math.PI/180),14),{range:y,texelM:P}}const gn="villacana-pilot-settings-v2";class wn{constructor(o={}){K(this,"value");K(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(gn)??"{}")}catch{}this.value={...on,...t,...o},this.value.quality in y0||(this.value.quality=on.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(gn,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Zr(){const{scene:e}=await new xs().loadAsync(_s("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(i0.x,i0.soil-.012,i0.z),e.rotation.y=i0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof _e))return;const t=o.material,s=t.name==="banana-leaf";o.material=Fe({key:t.name,params:{side:Ht,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}function Qr(e,o){const t=Ye(2446),s=o(e.bark),n=o(Fe({key:"e1-garden",params:{side:Ht},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=N1(t,.65,(c,p,f,v,m)=>$e(s,c,p,f,v,m),(c,p,f,v,m,w,g)=>{const b=new X(-Math.sin(p),0,Math.cos(p)).multiplyScalar(v*.5),k=c.clone().add(new X(Math.cos(p)*f,m-w,Math.sin(p)*f)),z=c.clone().lerp(k,.48);z.y+=w*.26,n.seed=g,n.quad(rt(c),rt(z.clone().add(b)),rt(k),rt(z.sub(b)))}),{pollardedTree:r,floweringShrub:h,lantern:d}=X1.furtherNorthLawn,l=be(r.s,r.o,Ge+1.78);$e(s,be(r.s,r.o,Ge),l,.21,.16,9);for(let c=0;c<7;c++){const p=be(r.s+.48*Math.cos(c*2.4),r.o+.46*Math.sin(c*2.4),Ge+2.25+t()*.44);$e(s,l,p,.11,.064,8),a.shrub(p,c,.42,.21)}a.shrub(be(h.s,h.o,Ge),h.s,h.height,h.radius,1.2);for(const c of[-1,1])a.climber(be(104.2+c*.83,-4.35,Ge),be(104.2+c*.76,-4.38,1.43),be(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);$e(i,be(d.s,d.o,Ge),be(d.s,d.o,d.height+Ge),.048,.033,10),$e(i,be(d.s,d.o,d.height+Ge),be(d.s,d.o,d.height+Ge+.08),.09,.2,8),$e(o(e.ceramicWhite),be(d.s,d.o,d.height+Ge+.08),be(d.s,d.o,d.height+Ge+.35),.15,.21,8),$e(i,be(d.s,d.o,d.height+Ge+.35),be(d.s,d.o,d.height+Ge+.55),.26,.017,8);const u=o(e.timberGreen);for(const c of X1.candelabraCacti.items){const p=be(c.s,c.o,.88);$e(s,be(c.s,c.o,-.36),p,c.trunkRadius,c.trunkRadius*.68,9);for(let f=0;f<22;f++){const v=f*2.4,m=(.12+.32*t())*c.spread,w=c.s+Math.cos(v)*m,g=c.o+Math.sin(v)*m*.68,b=be(w,g,1.5+t()*.61),k=be(w,g,c.height-.9*t());$e(u,p,b,.105,.086,6),$e(u,b,k,.091,.045,6);const z=be(w+.19*Math.cos(v),g+.19*Math.sin(v),b.y+.35);$e(u,b,z,.071,.056,6),$e(u,z,be(w+.19*Math.cos(v),g+.19*Math.sin(v),k.y-.26),.055,.027,6)}}return a}const Jr=()=>Fe({key:"e1-clay",surface:Wn+`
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
}`});function ei(e,o){const t=new Mt;t.name="E1";const s=new Map;function n(f){return s.has(f)||s.set(f,new Re),s.get(f)}function a(f,v,m){const[w,g]=ht(f,v);return[w,m,g]}function r(f,v,m,w,g,b,k,z=k){Ct(n(f),[a(v,w,k),a(v,g,k),a(m,g,z),a(m,w,z)],0,b)}const h=n(o),d=[[q0,0],[q0+.5,-.012],[90.8,-.012],[93.1,Ge-.014],[128,Ge-.014],[130,0]];for(let f=1;f<d.length;f++){const[v,m]=d[f-1],[w,g]=d[f];h.quad(a(v,-6,0),a(v,-5,m),a(w,-5,g),a(w,-6,0)),h.quad(a(v,-5,m),a(v,2,m),a(w,2,g),a(w,-5,g)),h.quad(a(v,2,m),a(v,3,0),a(w,3,0),a(w,2,g))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Jr();r(l,q0,O0,-.95,.95,-.4,0),r(l,O0,oo,Y0,.95,-.4,0,Ge);for(const[f,v]of[O0,w0[1],w0[0]].entries()){const m=[w0[1],w0[0],oo][f],w=C0((v+m)/2,-.4);r(e.stucco,v,m,-.95,Y0,-.4,w-.032);const g=f===2?m:m-.085;r(l,v,g,-.95,Y0,w-.032,w),g<m&&r(e.junctionStone,g,m,-.95,Y0,w-.032,w)}r(l,oo,96.6,-.95,.95,-.4,Ge),r(l,94.6,96.6,-2,-.95,-.4,Ge),r(l,96.6,128,-.95,.95,-.4,Ge),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ge);const i=Xo.gardenWall;r(e.stucco,...D0(i.s),-4.76,-4.54,-.4,Ge+i.heightStart,Ge+i.heightEnd),r(e.stucco,...D0(i.s),-4.23,-4.07,-.4,Ge+.15,Ge+.38),r(e.stucco,q0,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+C0(93,.6));for(const f of[83.5,90]){r(e.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)r(e.timber,f-.45+v*.114,f-.344+v*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const v=i.door.s-.575+f*.048,m=w=>Math.sqrt(Math.max(0,w*w-(v+.024-i.door.s)**2));r(e.painted,v,v+.048,-4.55,-4.46,Ge,Ge+1.58+m(.58)),Math.abs(v+.024-i.door.s)<.46&&r(e.timberDark,v,v+.047,-4.47,-4.44,Ge,Ge+1.49+m(.46))}const u=Qr(e,n);for(const f of An.planters){const[v,m]=f.s;if(v<71||m>Vo)continue;const[w,g]=[...f.o].sort((z,x)=>z-x),b=z=>Math.max(C0(z,w),C0(z,g),C0(z,.5))+f.height,k=[v,O0,...w0.slice().reverse(),m].filter(z=>z>=v&&z<=m);for(let z=1;z<k.length;z++){const x=k[z-1],y=k[z];r(e.painted,x,y,w,g,-.4,b(x),b(y));const P=Math.min(.055,(g-w)*.2);r(e.soil,x+.025,y-.025,w+P,g-P,-.38,b(x)+.006,b(y)+.006);const q=f.height>.3||f.id==="cervantes-alberto-corner-bed";q&&f.coping!=="brick"&&r(e.foliageCore,x+.008,y-.008,w+.074,g-.074,Math.min(b(x),b(y)),b(x)+.89,b(y)+.89);const R=Math.ceil((y-x)/.5);for(let I=0;I<R;I++){const $=(I+.5)/R,ue=x+(y-x)*$,de=be(ue,(w+g)/2,b(x)*(1-$)+b(y)*$);u.shrub(de,ue,f.coping==="brick"?.36:q?1.16:.44,Math.min(.315,(g-w)*.4),q?0:1.25)}}f.coping==="brick"&&r(e.terracotta,v,m,w-.015,w+.135,b(v),b(v)+.038)}const c=Xo.seatPillar;r(e.stucco,...D0(c.s),-1.8,-.95,-.4,Ge+c.seatHeight),r(e.stucco,...D0(c.s),-1.8,-1.37,Ge+c.seatHeight,Ge+c.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,Ge+c.pillarHeight,Ge+c.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,Ge+.54,Ge+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,Ge+.57,Ge+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ge+1.15,Ge+1.36);const p=Xo.brickSteps;for(let f=0;f<p.risers;f++){const v=-.95-f*.28,m=Ge+p.totalRise*(f+1)/p.risers;r(e.painted,...D0(p.s),v-.28,v,-.4,m-.036);for(let w=0;w<6;w++){const g=p.s[0]+w*.126;r(e.terracotta,g,g+.124,v-.28,v+.015,m-.036,m)}}r(e.terracotta,...D0(p.s),-2.18,-1.79,-.4,Ge+p.totalRise);for(const[f,v]of s){const m=new _e(v.build(),f);m.receiveShadow=!0,m.castShadow=f!==o,m.name="E1-"+f.name,t.add(m)}return t}function D0(e){return[e[0],e[1]]}function ti({x0:e,x1:o,z0:t,z1:s}){const n=new _0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([a,r])=>new ot(a,r)));return n.holes.push(new Fs([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([a,r])=>{const[h,d]=ht(a,r);return new ot(h,-d)}))),new Ls(n).rotateX(-Math.PI/2)}function oi(e){const o=new Mt;o.name="D2";const t=Fe({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(g){return s.has(g)||s.set(g,new Re),s.get(g)}function a(g,b,k=r0(g)){const[z,x]=S0(g,b);return[z,k,x]}const r=[[-70,2],[-2,2],[...a0(...ht(2,-1.03))],[...a0(...ht(2,1.03))],[2,6.49],[44,6.49],[...a0(...Bt(0,-1))],[...a0(...Bt(0,1))],[...a0(...Bt(0,3.6))],[51,2],[105,2]];for(let g=1;g<r.length;g++){const[b,k]=r[g-1],[z,x]=r[g];n(t).quadUV(a(b,-2.4),a(z,-2.4),a(z,x),a(b,k),[b,-2.4],[z,-2.4],[z,x],[b,k]),n(e.stucco).quad(a(b,k),a(z,x),a(z,x,0),a(b,k,0))}function h(g,b,k,z,x,y,P){const[q,R]=S0((b+k)/2,(z+x)/2);n(g).obox(q,R,qo.ax,qo.az,k-b,x-z,y,P)}for(let g=-70;g<105;g++){const b=r0(g);h(e.painted,g,g+1,-2.46,-2.19,0,b+.12),h(e.stucco,g,g+1,-2.65,-2.4,b+.1,b+.42),h(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),b+.4,b+1.96+.05*Math.sin(g))}const d=Ye(2269),l=new In(new _1(1,1),e.foliageCore,352),i=new js;for(let g=0;g<16;g++){const b=-64+g*11+d()*3,k=6+d()*5;h(e.bark,b-.17,b+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const x=z*2.4,[y,P]=S0(b+Math.min(2.4,z*.23)*Math.sin(x),-5.6+Math.min(2.4,z*.23)*Math.cos(x));i.position.set(y,k-1.6+d()*3.6,P),i.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),i.rotation.set(.22*d(),x,.33*d()),i.updateMatrix(),l.setMatrixAt(g*22+z,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[g,b]of[[-160,-24],[50,180]])n(e.lawn).quad(a(g,-35,-.12),a(b,-35,-.12),a(b,48,-.12),a(g,48,-.12));for(const[g,b]of[[-70,-2],[51,105]])n(e.lawn).quad(a(g,2),a(b,2),a(b,6.5),a(g,6.5));for(const g of[-69,103])h(e.lawn,g-1,g+1,2,14,0,.78),h(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const b=r0(g);if(h(e.painted,g,g+1,6.46,6.58,0,b+.1),g>=3&&g<40){const k=z=>r0(z)-.23*io((35.5-z)/16,0,1);Ct(n(e.lawn),[a(g,6.58,b+.04),a(g+1,6.58,r0(g+1)+.04),a(g+1,9.1,k(g+1)),a(g,9.1,k(g))],0,0)}}for(const[g,b]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=a0(g,b),z=6.78,x=r0(k);h(e.stucco,k-.14,k+.14,z-.14,z+.14,x-.04,x+.052);const y=(P,q,R,I)=>h(P,k-q,k+q,z-q,z+q,x+R,x+I);y(e.ironBlack,.1,0,.29),y(e.ironBlack,.049,.27,2.65),y(e.ironBlack,.17,2.65,2.72),y(e.lanternPane,.135,2.72,3.09);for(const P of[-.14,.14])for(const q of[-.14,.14])h(e.ironBlack,k+P-.013,k+P+.013,z+q-.013,z+q+.013,x+2.72,x+3.09);y(e.ironBlack,.2,3.09,3.15),y(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const b=(q,R,I)=>{const[$,ue]=ht(q,R*g);return[$,I,ue]},k=g<0?-2:2,z=b(2,1.08,.87),x=b(6.4,1.1,.94),y=a(k,6.49,.89),P=a(k,2,.87);if(g>0){const q=b(6.4,2.22,.938);Ct(n(e.lawn),[z,y,q,x],0,0)}else Ct(n(e.lawn),[P,z,x,y],0,0)}const[u,c]=Jt,p=n(as());function f(g,b,k=$n(g,b)){const[z,x]=Bt(g,b);return[z,k,x]}const v=n(e.painted),m=n(is()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<w.length;g++){const b=w[g-1],k=w[g],z=Ro(b),x=Ro(k);if(p.quadUV(f(z,b),f(x,k),f(c,k),f(c,b),[z,b],[x,k],[c,k],[c,b]),k<=3.6){const y=(P,q)=>f(P,q,.88-.001*P);m.quad(y(U0,b),y(U0,k),y(x,k),g===1?y(x,k):y(z,b))}for(const[y,P]of[[z-.1,x-.1],[c,c]]){const q=(R,I)=>f(R,I,.93);v.quad(q(y,b),q(P,k),q(P+.1,k),q(y+.1,b)),v.quad(f(y,b,0),f(P,k,0),q(P,k),q(y,b)),v.quad(q(y+.1,b),q(P+.1,k),f(P+.1,k,0),f(y+.1,b,0)),g===1&&v.quad(f(y,b,0),q(y,b),q(y+.1,b),f(y+.1,b,0)),g===w.length-1&&v.quad(q(P,k),f(P,k,0),f(P+.1,k,0),q(P+.1,k))}}Ct(n(e.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Ct(n(e.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(u-.1,5.3,.83),f(u-.1,3.6,.83)],0,0),n(e.stucco).quad(f(u,5.3),f(u,5.3,0),f(c,5.3,0),f(c,5.3)),m.quad(f(0,3.6,.88),f(0,3.6,0),f(u-.1,3.6,0),f(u-.1,3.6,.88)),m.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[g,b]of s){const k=new _e(b.build(),g);k.name="D2-"+g.name,k.receiveShadow=!0,k.castShadow=g!==t&&b!==p,o.add(k)}return o}function ni(e,o,t,s){const n=e.outline,a=n.length;function r(g,b){return n.map(([k,z],x)=>{const y=n[(x+a-1)%a],P=n[(x+1)%a],[q,R]=Zt(k-g*Math.sign(P[1]-y[1]),z+g*Math.sign(P[0]-y[0]));return[q,b,R]})}const h=e.height,d=e.wall,l=h-.052,i=r(.012,0),u=r(.012,h-.04),c=r(0,h-.04),p=r(0,h),f=r(d,h),v=r(d,l);function m(g,b,k){for(let z=0;z<a;z++){const x=(z+1)%a;g.quad(b[z],k[z],k[x],b[x])}}m(o,i,u),m(t,u,c),m(t,c,p),m(t,p,f),m(o,f,v);function w(g,b,k){const z=b.map(x=>g.vertex(x,[0,k,0],x[0],x[2]));for(const[x,y,P]of Wo.triangulateShape(b.map(([q,,R])=>new ot(q,R)),[]))g.tri(z[x],z[k>0?P:y],z[k>0?y:P])}return w(s,v,1),w(o,i,-1),l}function si(e,o,t,s){const{width:n,bottom:a,height:r,projection:h,bars:d,mid:l,frame:i}=e;function u(v,m,w,g,b,k,z){const x=(y,P)=>{const[q,R]=ie(i,l+y,-P);return[q,z,R]};Ct(v,[x(m,b),x(m,g),x(w,g),x(w,b)],z-k)}const c=n/2,p=h,f=a+r;u(s,-c-.07,c+.07,0,p+.035,a-.055,a),u(o,-c,c,0,.038,a,f);for(const v of[-c,0,c])u(o,v-.025,v+.025,.038,.073,a,f);for(let v=a+.045;v<f-.05;v+=.088)for(const m of[-1,1]){const w=m*c/2;u(o,w-c/2+.028,w+c/2-.028,.038,.06,v,v+.078)}for(let v=0;v<d;v++){const m=-c+v*n/(d-1);u(t,m-.012,m+.012,p-.012,p+.012,a,f)}for(const v of[-1,1]){const m=v*c;u(t,m-.012,m+.012,p/2-.012,p/2+.012,a,f);for(const w of[a+.04,a+.48,f-.1])u(t,m-.016,m+.016,.065,p-.012,w,w+.03)}for(const v of[a+.04,a+.48,f-.1])u(t,-c-.025,c+.025,p+.012,p+.04,v,v+.03)}function ai(e,o){const t=new Mt;t.name="MP2";const s=new Map;function n(i){return s.has(i)||s.set(i,new Re),s.get(i)}const a=new Re,r=n("bark");function h(i,u,c,p,f,v,m){const w=new X(Math.cos(u),0,Math.sin(u)),g=new X(-w.z,0,w.x);a.seed=m;const b=(k,z)=>rt(i.clone().addScaledVector(w,c*k).addScaledVector(g,p*z).add(new X(0,f*k-v*k*k-.26*p*Math.abs(z),0)));for(const k of[-1,1])a.quad(b(0,0),b(.48,0),b(.48,k),b(0,k*.03)),a.quad(b(.48,0),b(1,0),b(1,k*.035),b(.48,k))}for(const i of ua){const u=ni(i,n("stucco"),n("coping"),n("soilMound")),c=i.planting;for(let p=0,f=c.along[0];f<=c.along[1]+1e-6;f+=c.spacing,p++){const v=Ye(p0(i.id+"-"+p)),[m,w]=Zt(f,c.across),g=new X(m,u-.009,w);if(c.kind==="mixed"&&p%2)for(let b=0;b<30;b++)h(g,b*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const b=N1(v,o,(z,x,y,P,q)=>$e(r,z,x,y,P,q),h),k=c.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);b.shrub(g,v()*6.28,c.scale*c.heightScale*(.93+.16*v()),k)}}}for(const i of Vn)si(i,n("timberDark"),n("ironBlack"),n("terracotta"));const d=Fe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Ht;function l(i,u,c){const p=new _e(u.build(),c);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,t.add(p)}l("leaves",a,d);for(const[i,u]of s)l(i,u,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof _e&&i.geometry.dispose();d.dispose()},t}const D1=.026,fs=46,l0=fs*D1/2;function ri(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new F1(t);n.colorSpace=_n;const a=Fo(n,new ye(.95,.94,.89),"W1-letters"),r=[],h=[],d=[];let l=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){l-=.09;continue}s.fillText(p,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[v,m]of[[0,1],[1,1],[0,0],[1,0]])r.push(...rt(be(l+(.5-v)*.079,.968,2.063+(m-.5)*.167))),h.push((i+v)*116/1536,m);const f=i*4;d.push(f,f+2,f+1,f+2,f+3,f+1),l-=.085,i++}const u=new Nt;u.setAttribute("position",new Ke(r,3)),u.setAttribute("uv",new Ke(h,2)),u.setAttribute("aSeed",new Ke(new Array(r.length/3).fill(0),1)),u.setIndex(d),u.computeVertexNormals(),a.side=Ht;const c=new _e(u,a);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function ii(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function r(l,i,u,c){const p=c/2;o("lanternPane",l-p*.82,l+p*.82,i-p*.82,i+p*.82,u,u+c*1.32);for(const v of[-1,1])for(const m of[-1,1]){const w=be(l+v*p*.78,i+m*p*.78,u),g=be(l+v*p,i+m*p,u+c*1.35);$e(n,w,g,.01),$e(n,g,be(l,i,u+c*1.87),.018)}o("ironBlack",l-p*.86,l+p*.86,i-p*.86,i+p*.86,u-.014,u+.014),o("ironBlack",l-p*1.15,l+p*1.15,i-p*1.15,i+p*1.15,u+c*1.31,u+c*1.36);const f=(v,m,w)=>rt(be(l+(v===0||v===3?-m:m),i+(v<2?-m:m),u+c*w));for(let v=0;v<4;v++){const m=(v+1)%4;n.quad(f(m,p*1.15,1.36),f(v,p*1.15,1.36),f(v,.018,1.86),f(m,.018,1.86))}$e(n,be(l,i,u+c*1.72),be(l,i,u+c*2.07),.035,.012)}function h(l,i,u,c,p){const f=l-u/2,v=l+u/2;o("painted",f-.055,v+.055,i-.19,i+.08,c-.19,c),o("terracotta",f-.05,v+.05,i-.205,i+.12,c,c+.032),o("painted",f-.07,v+.07,i-.18,i+.08,p,p+.085),o("painted",f-.105,v+.105,i-.21,i+.04,p+.085,p+.14);const m=Math.round(u/.109);for(let w=0;w<=m;w++){const g=f+w*u/m;o("ironGreen",g-.009,g+.009,i-.169,i-.15,c+.03,p)}for(const w of[c+.08,c+.48,c+.56,p-.55,p-.47,p-.04]){o("ironGreen",f-.012,v+.012,i-.178,i-.153,w,w+.021);for(const g of[f,v])o("ironGreen",g-.011,g+.011,i-.16,i+.06,w,w+.021)}}s.forEach(({s:l,face:i,width:u,sill:c,head:p},f)=>{if(f)for(const m of[-1,1]){const w=l+m*u*.25;o("timberBench",w-u*.245,w+u*.245,i+.077,i+.122,c,p);for(const g of[-1,1]){const b=w+g*(u*.25-.032);o("timberDark",b-.029,b+.029,i+.047,i+.079,c,p)}for(let g=c+.09;g<p-.05;g+=.055)o("timberDark",w-u*.25+.061,w+u*.25-.061,i+.064,i+.08,g,g+.043)}if(!f){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,p),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,p-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,p-.128);for(const w of[-1,1]){const g=l+w*.37;o("timberDark",g-.036,g+.036,i+.035,i+.1,c,p)}for(let w=0;w<48;w++){const g=l-.48+w*.02;o("painted",g,g+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(w%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const w of[-1,1]){const g=l+w*(u/2+.055);o("painted",g-.055,g+.055,i-.047,i+.02,c-.14,p+.043)}const m=[[l-l0,p]];for(let w=0;w<fs;w++){const g=w*D1-l0,b=l+((w+1)*D1-l0),k=2.59+.122*Math.cos(5.1*g);m.push([l+g,k],[b,k]),o("painted",l+g,b,.804,1.32,k-.006,k+.065),o("coping",l+g,b,.846,.99,k-.043,k-.005)}m.push([l+l0,p]),z1(t("stucco"),b0,.985,1.26,m);return}o("stucco",l-u/2,l+u/2,i,i+.047,c,c+.49),o("stucco",l-u/2,l+u/2,i,i+.047,p-.23,p),o("terracotta",l-u/2,l+u/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-u/2-.035,l+u/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-u/2-.05,l+u/2+.05,i-.175,i-.14,0,.756),h(l,i,u,c,p),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),h(l,i,.96,4.18,5.54);const v=l+.99;o("ironBlack",v-.05,v+.05,i-.045,i+.02,2.42,2.86),$e(n,be(v,i,2.56),be(v,i-.45,2.56),.017);for(let m=0;m<22;m++){const w=g=>be(v,i-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));$e(n,w(m*.237),w((m+1)*.237),.008)}for(const m of[.093,.303]){const w=g=>be(v,i-m+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)$e(n,w(.3*g),w(.3*(g+1)),.006)}r(v,i-.44,2.565,.225)}),ri(e,o);for(const[l,i,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,u-.032,u,3.52,3.6),o("stucco",l,i,u-.12,1.93,6.23,6.36),o("coping",l,i,u-.19,u-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let p=0;p<c;p++){const f=l+(p+.5)*(i-l)/c;$e(t("roof"),be(f,u-.2,6.39),be(f,1.95,6.54),.083,.071,10)}}$e(t("painted"),be(19.63,1.046,.59),be(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),$e(a,be(19.63,1.046,l),be(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,u=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,u),o("painted",8.8,9.2,i,i+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),$e(a,be(9.58,-1.88,1.05),be(9.58,-1.88,3.58),.057,.034,10),$e(a,be(9.58,-1.88,1.05),be(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function d(l,i,u,c,p,f){const v=(g,b)=>rt(be(g,b,A0(g)+f)),m=[v(i,c),v(i,p),v(u,p),v(u,c)];t(l).quad(m[0],m[1],m[2],m[3]);const w=f<=.005?f+.001:f-.0049;for(let g=0;g<4;g++){const b=m[g],k=m[(g+1)%4];t(l).quad([b[0],b[1]-w,b[2]],[k[0],k[1]-w,k[2]],k,b)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,u,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-c/2,f=i+c/2,v=l-u/2,m=l+u/2;if(d("ironBlack",v,m,p,f,.003),d(l<15?"coping":"ironGreen",v+.012,m-.012,p+.012,f-.012,.005),l>15){for(let w=p+.025;w<f-.018;w+=.016)d("ironBlack",v+.018,m-.018,w,w+.005,.0065);if(l<29)for(let w=v+.025;w<m-.018;w+=.022)d("ironBlack",w,w+.004,p+.018,f-.018,.0075);for(const w of[-.019,.019])d("ironBlack",l-.01,l+.01,i+w-.015,i+w+.015,.009)}else d("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const xn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ci(e,o){const t=new Mt;t.name="W1";const s=new Map;function n(f){return s.has(f)||s.set(f,new Re),s.get(f)}const a=(f,v,m)=>{const[w,g]=f===Uo?L1(v):ht(f,v);return[w,m,g]},r=(f,v,m,w,g,b,k)=>{if(f==="coping"){Ct(n(f),[a(v,w,k),a(v,g,k),a(m,g,k),a(m,w,k)],k-b);return}const[z,x]=ht((v+m)/2,(w+g)/2);b>0&&n(f).quad(a(v,w,b),a(m,w,b),a(m,g,b),a(v,g,b)),n(f).obox(z,x,b0.ax,b0.az,m-v,g-w,b,k)};function h(f,v,m,w=!0){const g=new _e(v.build(),m);g.name=f,g.receiveShadow=!0,g.castShadow=w,t.add(g)}const d=new Re;for(let f=1;f<F0.length;f++){const[v,m]=F0[f-1],[w,g]=F0[f],b=f===4?1.12:1.03;d.quad(a(v,-b,m),a(v,b,m),a(w,b,g),a(w,-b,g));for(const k of[-1,1]){if(k<0&&v===10.1)continue;const z=b*k,x=[a(v,z,0),a(w,z,0),a(w,z,g),a(v,z,m)];k<0&&x.reverse(),n("stucco").quad(x[0],x[1],x[2],x[3])}}const l=n("stucco");d.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),l.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function i(f,v,m,w){l.quad(a(f,v,0),a(f,m,0),a(f,m,w),a(f,v,w))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",d,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const v=f<0?-1.08:.99,m=v+.09,w=n("painted"),g=A0(2)+.023,b=A0(6.4)+.023;w.quad(a(2,v,g),a(2,m,g),a(6.4,m,b),a(6.4,v,b));for(const[k,z,x]of[[2,6.4,m],[6.4,2,v]])w.quad(a(k,x,0),a(z,x,0),a(z,x,A0(z)+.023),a(k,x,A0(k)+.023));w.quad(a(2,v,0),a(2,m,0),a(2,m,g),a(2,v,g)),w.quad(a(6.4,m,0),a(6.4,v,0),a(6.4,v,b),a(6.4,m,b))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(f,v,m,w)=>({left:ht(f,v),right:ht(f,m),base:0,top:w});dn(n("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),dn(n("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(f,v,m,w){const{s:g,face:b,width:k,sill:z,head:x}=xn[f],y=g-k/2,P=g+k/2,q=f===0?1.26:1.91;f===0?z1(n("stucco"),b0,b,q,[[v,0],[m,0],[m,w],[g+l0,w],[g+l0,x],[P,x],[P,z],[y,z],[y,x],[g-l0,x],[g-l0,w],[v,w]]):z1(n("stucco"),b0,b,q,[[v,0],[m,0],[m,w],[v,w]],[[[y,z],[P,z],[P,x],[y,x]]]),r("timberDark",y,P,b+.12,b+.18,z,x),f&&r("painted",v,m,b-.05,b,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new _e(new Gt(.48,1.05,i0.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(i0.x,i0.soil/2,i0.z),p.receiveShadow=!0,t.add(p),ii(t,r,n,xn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(f=>{var v;f instanceof _e&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((v=f.material.map)==null||v.dispose(),f.material.dispose()))})};for(const[f,v]of s)h("W1-"+f,v,e[f]);return t}const m0=.051;function li(e){const o=new Mt;o.name="Eva-steps",o.position.set(St.ox,0,St.oz),o.rotation.y=Math.atan2(-St.az,St.ax);const t=new Re,s=new Re,[n,a]=Ie.across;Ie.risers.forEach((d,l)=>{const i=Ie.risers[l+1]??Ie.end,u=.5*(l+1)/Ie.risers.length,c=u-m0;t.box(d,0,n,i,c,a),s.box(d,c,n,d+m0,u,a),s.quad([d+m0,c,n],[d+m0,u,n],[i,u,n],[i,c,n]),s.quad([i,c,a],[i,u,a],[d+m0,u,a],[d+m0,c,a]),s.quad([i,c,n],[i,u,n],[i,u,a],[i,c,a])});function r(d,l,i){const u=(v,m)=>t.vertex([v,m,d],[0,0,i],v,m),c=u(0,0),p=u(l,0),f=u(l,.5*l/Ie.end);t.tri(c,i>0?p:f,i>0?f:p)}r(-.64,Ie.end,-1),r(n,Ie.risers[0],1);for(const[d,l]of[[-1.05,-.64],[a,1.05]])t.quad([Ie.end,0,d],[Ie.end,0,l],[Ie.end,.5,l],[Ie.end,.5,d]);const h=Fe({key:"eva-stone",surface:`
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
}`});for(const d of[new _e(t.build(),e.painted),new _e(s.build(),h)])d.name=d.material===h?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Lo=h1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),ui="elena-south-lawn-west-wall",g0=(e,o)=>at(e,[o[0]-e[0],o[1]-e[1]]),Eo=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function n0(e){return(o,t,s,n,a,r,h)=>{const[d,l]=ie(e,(t+s)/2,(n+a)/2);o.obox(d,l,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),r,h)}}function i1(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];n0(g0(a,r))(e,-.012,Eo(a,r)+.012,-t/2,t/2,0,s)}}function c1(e,o,t,s,n=!1,a=!1){const r=t/2,h=Math.min(.02,r*.68),d=o.map(([c,p])=>new ot(c,p)),l=[],i=(c,p,f=0)=>{const v=[],m=(w,g,b,k)=>v.push(e.vertex([c.x-p.y*w,g>0?g+f:0,c.y+p.x*w],[-p.y*b,k,p.x*b],w,g));m(-r,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const b=(w<0?g:5-g)*Math.PI/10;m(w*(r-h+h*Math.cos(b)),s-h+h*Math.sin(b),w*Math.cos(b),Math.sin(b))}m(r,0,1,0),l.push(v)},u=d.length;d.forEach((c,p)=>{const f=c.clone().sub(d[(p+u-1)%u]).normalize(),v=d[(p+1)%u].clone().sub(c).normalize();if(!n&&(p===0||p===u-1)){if(i(c,p===0?v:f,a&&p===0?qe:0),a&&p===0){const k=Ue(tt,c.x,c.y)[0],z=v.x*tt.ax+v.y*tt.az;i(c.clone().addScaledVector(v,(ut-k)/z),v,qe)}return}const m=Math.atan2(f.cross(v),f.dot(v));if(Math.abs(m)<.001){i(c,v);return}const w=r+.006,g=c.clone().addScaledVector(f,-w*Math.tan(Math.abs(m)/2)),b=g.clone().addScaledVector(new ot(-f.y,f.x),Math.sign(m)*w);for(let k=0;k<=10;k++){const z=m*k/10,x=g.clone().rotateAround(b,z),y=a&&p===1?qe*Ue(tt,x.x,x.y)[0]/ut:0;i(x,new ot(Math.cos(f.angle()+z),Math.sin(f.angle()+z)),y)}}),n&&l.push(l[0]);for(let c=1;c<l.length;c++){const p=l[c-1],f=l[c];for(let v=1;v<p.length;v++)e.tri(p[v-1],p[v],f[v]),e.tri(p[v-1],f[v],f[v-1])}if(!n)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const p=c.map(m=>e.pos.slice(m*3,m*3+3)),f=new X().subVectors(new X(...p[1]),new X(...p[0])).cross(new X().subVectors(new X(...p[p.length-1]),new X(...p[0]))).normalize(),v=p.map(m=>e.vertex(m,[f.x,f.y,f.z],0,m[1]));for(let m=2;m<v.length;m++)e.tri(v[0],v[m-1],v[m])}}function fi(e,o,t,s,n){const a=new Re;for(const _ of Lo)a.horizontal(_,.098);const r=new _e(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const h=new Re;for(const _ of h1.borders){const U=_.id==="cervantes-elena-lawn-1-curb",ee=U?[Lo[0][3],..._.points]:_.points;c1(h,ee,.106,.145,!1,U)}const d=h1.regions.find(_=>_.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const _ of ao.planters)c1(h,_.ring,_.wall,_.height,!0);c1(h,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([_,U])=>ie(tt,_,U)),.14,.235,!1,!0);const i=new _e(h.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const u=(_,U,ee,fe,S)=>{const M=n0(_),G=U-ee/2,j=U+ee/2,A=Math.sign(S);for(let L=0;L<10;L++){const Z=G+ee*L/10;M(e.timberDark,Z,Z+ee/10-.004,S,S+A*.033,.07,fe)}for(const L of[G-.09,j])M(e.painted,L,L+.09,S,S+A*.085,0,fe+.12);M(e.painted,G-.1,j+.1,S,S+A*.12,fe,fe+.12),M(e.terra,G-.04,j+.04,S,S+A*.2,0,.1),M(e.ironB,j-.17,j-.08,S+A*.03,S+A*.094,1,1.046)};for(const _ of d1.walls.filter(U=>U.id.startsWith("elena-south-")))for(let U=1;U<_.points.length;U++){const ee=_.points[U-1],fe=_.points[U],S=g0(ee,fe),M=Eo(ee,fe),G=_.thickness/2,j=n0(S);j(e.painted,0,M,-G,G,0,_.height),j(e.painted,-.025,M+.025,-G-.03,G+.03,_.height,_.height+.065);for(const A of _.doors){const[L]=Ue(S,A.at[0],A.at[1]);L>0&&L<M&&u(S,L,A.width,A.height,-G)}for(const A of t0.climbers.filter(L=>L.wall===_.id&&L.segment===U-1)){const L=A.side==="west"?1:-1;n.push({p:ie(S,A.from,L*G),q:ie(S,A.to,L*G),n:[L*S.cx,L*S.cz],top:A.height+.24,base:A.height*.46})}if(_.id===ui&&U===1){const A=t0.sign;A.plaques.forEach((L,Z)=>{const[W,Y]=ie(S,A.from+A.plaqueWidth/2+Z*(A.plaqueWidth+A.gap),-G);s.push({x:W,z:Y,y:A.y,nx:-S.cx,nz:-S.cz,text:L,w:A.plaqueWidth})})}}for(const _ of t0.facade){const U=n0(g0(_.face[0],_.face[1]));for(const ee of _.boxes)U(e.painted,ee.along[0],ee.along[1],-ee.out[1],-ee.out[0],ee.y[0],ee.y[1])}const[c,p]=ie(Dt,t0.lamp.s,t0.lamp.o);for(const[_,U,ee]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,p,Dt.ax,Dt.az,_,_,U,ee);e.lantern.obox(c,p,Dt.ax,Dt.az,.17,.17,2.16,2.45);for(const _ of[-.09,.09])for(const U of[-.09,.09]){const[ee,fe]=ie(Dt,t0.lamp.s+_,t0.lamp.o+U);e.ironB.obox(ee,fe,Dt.ax,Dt.az,.015,.015,2.16,2.46)}const{wall:f,pergola:v,steps:m}=Ft,[w,g]=f.points,b=g0(w,g);i1(e.painted,f.points,f.thickness,f.height),i1(e.painted,f.points,f.thickness+.05,.14),u(b,f.door.along,f.door.width,f.door.height,f.thickness/2);const[k,z]=v.points,x=g0(k,z),y=Eo(k,z),P=n0(x),q=v.depth/2,R=v.width/2;for(const _ of[0,y])P(e.ironG,_-R/2,_+R/2,-.05,.05,0,v.height),P(e.ironG,_-R,_+R,-.08,.08,0,.18),P(e.painted,_-R,_+R,-q,q,v.height-.1,v.height+.04);const I=new _0;I.moveTo(-.1,0),I.quadraticCurveTo(y/2,.36,y+.1,0),I.lineTo(y+.1,.13),I.quadraticCurveTo(y/2,.49,-.1,.13),I.closePath();const $=new eo(I,{depth:.094,bevelEnabled:!1,curveSegments:24});$.rotateY(-Math.atan2(x.az,x.ax));for(const _ of[-q,0,q-.094]){const U=new _e($,o.painted),[ee,fe]=ie(x,0,_);U.position.set(ee,v.height,fe),U.castShadow=U.receiveShadow=!0,t.add(U)}for(let _=0;_<=12;_++){const U=_/12,ee=v.height+.105+.18*(1-(2*U-1)**2);P(e.timberDark,U*y-.022,U*y+.022,-q-.06,q+.06,ee,ee+.05)}const ue=E0.planter,de=T1;i1(e.painted,[...de,de[0]],ue.wall,ue.height),e.coir.horizontal(de,ue.height-.025);const se=n0(lo);se(e.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((_,U)=>{const ee=m.risers[U+1]??m.end,fe=Yt*(U+1)/m.count;se(e.painted,_,ee,-.41,.41,0,fe),se(e.terra,_+.065,ee,-.39,.39,fe,fe+.004)});const te=n0(St),ve=Ot.gatewayAlong,C=Ot.opening/2,F=.51+Ot.height;for(const _ of[-1,1]){te(e.painted,ve-.15,ve+.15,_*C,_*(C+Ot.pierWidth),0,F);for(let U=0;U<=9;U++){const ee=ve-.95+U*.09;te(e.ironG,ee-.01,ee+.01,_*.816,_*.842,.54,F-.08)}for(const U of[.54,.73,1.52,F-.3,F-.1])te(e.ironG,ve-.97,ve-.12,_*.807,_*.85,U,U+.03)}te(e.painted,ve-.15,ve+.15,-C-Ot.pierWidth,C+Ot.pierWidth,F,F+Ot.headHeight),te(e.painted,ve-.2,ve+.2,-C-.33,C+.33,F+Ot.headHeight,F+Ot.headHeight+.07);const ae=E0.gateway,[pe,De]=ae.points,Se=g0(pe,De),Te=n0(Se),ge=g0(E0.lane.from,E0.lane.to),D=-Ue(ge,...pe)[1]/(Se.ax*ge.cx+Se.az*ge.cz),[N,H]=ae.opening.map(_=>D+_),J=ae.pier;Te(e.painted,0,N,-.125,.125,0,ae.height),Te(e.painted,H,Eo(pe,De),-.125,.125,0,ae.height);for(const _ of[N-J.width,H])Te(e.painted,_,_+J.width,-.37/2,J.depth/2,0,J.height);Te(e.painted,N,H,-.125,.125,ae.height,J.height),Te(e.painted,N-.46,H+.46,-.23,.23,J.height,J.height+.1);for(let _=0;_<14;_++)Te(e.ironB,H-.042,H,.11+_*.106,.126+_*.106,.05,1.95);for(const _ of[.05,.88,1.92])Te(e.ironB,H-.046,H,.11,1.51,_,_+.04)}const T1=[...E0.planter.ring,...Ft.cap.ring.slice(1,-1).reverse()];class qt{constructor(o,t,s=!0){K(this,"mats",[]);K(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new In(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Mo(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[h,d]of o)t.push(h,d,-Math.abs(h)*.35),s.push(h/e+.5,d),n.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const r=new Nt;return r.setAttribute("position",new Ke(t,3)),r.setAttribute("normal",new Ke(n,3)),r.setAttribute("uv",new Ke(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function l1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[h,d]of t)s.push(h,d,-Math.abs(h)*o-d*d*.12),n.push(h/e+.5,d);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const r=new Nt;return r.setAttribute("position",new Ke(s,3)),r.setAttribute("uv",new Ke(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function u1(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,h=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,u=1-Math.abs(i)*.3,c=r+i*.55;d.push([Math.cos(c)*u,Math.sin(c)*u,.25+Math.abs(i)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)s.push(h,h+l,h+l+1)}const n=new Nt;return n.setAttribute("position",new Ke(o,3)),n.setAttribute("uv",new Ke(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function hi(e=22,o=.75){const t=[],s=[],n=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),u=Math.cos(l),c=.028,p=t.length/3,f=m=>-m*m*.18*(.6+Math.abs(l)),v=4;for(let m=0;m<=v;m++){const w=m/v,g=w*o,b=c*(1-w*.6),k=i*g,z=.55+u*g,x=f(w)+Math.abs(i)*.05*w;t.push(k-u*b,z+i*b,x,k+u*b,z-i*b,x-.01),s.push(0,w,1,w)}for(let m=0;m<v;m++){const w=p+m*2;n.push(w,w+1,w+3,w,w+3,w+2)}}const h=new Nt;return h.setAttribute("position",new Ke(t,3)),h.setAttribute("uv",new Ke(s,2)),h.setIndex(n),h.computeVertexNormals(),h}function di(e=2.6,o=34){const t=[],s=[],n=[],a=l=>new X(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),r=l=>a(Math.min(1,l+.01)).sub(a(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let u=0;u<=14;u++){const c=u/14,p=a(c),f=.035*(1-c*.8);t.push(p.x-f,p.y+.01,p.z,p.x+f,p.y+.01,p.z),s.push(.45,c,.55,c)}for(let u=0;u<14;u++){const c=i+u*2;n.push(c,c+1,c+3,c,c+3,c+2)}}const h=new X(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,u=a(i),c=r(i);for(const p of[-1,1]){const f=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(p>0?3:0))%5)/5),v=new X(p*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),m=t.length/3,w=3;for(let g=0;g<=w;g++){const b=g/w,k=u.clone().addScaledVector(v,f*b).addScaledVector(h,-.22*f*b*b),z=.042*(1-b*.75);t.push(k.x-c.x*z,k.y-c.y*z,k.z-c.z*z,k.x+c.x*z,k.y+c.y*z+.004,k.z+c.z*z),s.push(0,b,1,b)}for(let g=0;g<w;g++){const b=m+g*2;n.push(b,b+1,b+3,b,b+3,b+2)}}}const d=new Nt;return d.setAttribute("position",new Ke(t,3)),d.setAttribute("uv",new Ke(s,2)),d.setIndex(n),d.computeVertexNormals(),d}const bn=new Lt,yn=new Fn,Sn=new Ws,Mn=new X,kn=new X;function Oe(e,o,t,s,n,a,r,h,d){Sn.set(n,a,r,"YXZ"),yn.setFromEuler(Sn),Mn.set(o,t,s),kn.set(h,h,h),bn.compose(Mn,yn,kn),e.add(bn,d)}function dt(e,o=0){return o===1?new ye(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new ye(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new ye(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function ko(e){return new ye(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function pi(e,o,t,s,n=[]){const a=new Mt;a.name="foliage";const r=Ye(20261212),h=new qt(Mo(),e.leaves),d=new qt(Mo(.55),e.leaves),l=new qt(Mo(.7),e.leaves),i=new qt(u1(3),e.bracts),u=new qt(u1(5),e.bracts,!1),c=new qt(hi(),e.fronds),p=new qt(di(),e.fronds),f=new qt(l1(.16),e.fronds),v=new qt(l1(.05,.2),e.leaves,!1),m=[],w=[],g=new qt(u1(3),e.bracts,!1),b=new qt(Mo(.5),e.bark,!1),k=new qt(l1(.035,.15),e.leaves,!0),z=Ye(4242),x=new Re,y=[],P=[],q=[],R=[],I=[],$=Math.max(.3,t),ue=(S,M,G,j,A,L,Z,W,Y=y)=>{const V=Math.hypot(j-S,A-M,L-G),he=new Gt(W,Z,V,7,1,!0);he.translate(0,V/2,0);const B=new X(j-S,A-M,L-G).normalize();he.applyQuaternion(new Fn().setFromUnitVectors(new X(0,1,0),B)),he.translate(S,M,G),Y.push(he)},de=(S,M,G,j,A)=>{const L=new _1(j,j>.3?2:1),Z=L.getAttribute("position");for(let W=0;W<Z.count;W++){const Y=new X().fromBufferAttribute(Z,W),V=1+.055*Math.sin(18*Y.x+13*Y.y+22*Y.z+S);Z.setXYZ(W,Y.x*V,Y.y*V*A,Y.z*V)}L.translate(S,M,G),m.push(L)},se=(S,M,G,j,A,L,Z=h,W=.09,Y,V=r)=>{de(S,M,G,j*.94,.85);const he=Math.round(A*$);for(let B=0;B<he;B++){const O=V()*2-1,le=V()*Math.PI*2,re=j*(.79+.14*Math.cbrt(V())),oe=Math.sqrt(1-O*O)*Math.cos(le),ce=Math.sqrt(1-O*O)*Math.sin(le),Me=S+oe*re,we=M+O*re*.85,xe=G+ce*re;if(!(we<.02))if(Y&&V()<Y.frac)Oe(Y.sc,Me,we,xe,V()*6,V()*6,V()*6,Y.size*E(V,.7,1.3),Y.col());else{const T=Math.atan2(oe,ce);Oe(Z,Me,we,xe,Math.acos(Math.max(-1,Math.min(1,O)))+E(V,-.5,.5),T+E(V,-.6,.6),E(V,-.6,.6),W*E(V,.75,1.25),dt(V,L))}}};for(const S of n)se(S.x,S.y,S.z,S.r,Math.round(S.n*1.6),1,h,.092,S.flower==="red"?{col:()=>new ye(.72,E(r,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0);const te=Ye(2202),[ve,C]=ie(Be,9.66,-.94);ue(ve,Ee,C,ve,2.43,C,.055,.034);for(let S=0;S<58;S++){const M=E(te,.18,1.95);Oe(f,ve,2.43,C,-M,S*2.4,0,E(te,.48,.83),dt(te,2))}for(let S=0;S<16;S++){const[M,G]=ie(Be,E(te,10,12.8),E(te,-1,1));se(M,E(te,3.12,3.54),G,E(te,.36,.67),280,2,h,.12,void 0,te)}const F=Ye(3164);for(let S=0;S<7;S++){const M=1.45+S*.64,G=-145.1-.5036*M-1.32,j=52.7-.864*M+.77,A=E(F,.39,.7);ue(G,0,j,G,A,j,.095,.073);for(let L=0;L<19;L++)Oe(c,G,A,j,-E(F,.2,1.32),2.4*L+S,0,E(F,.51,.86),dt(F,2))}for(const S of[-1,1])for(const M of[1.3,2.2,4.7,5.6,6.5,7.4]){const[G,j]=ie(nt,M,S*.97);for(const A of[-.23,0,.23])for(let L=0;L<32;L++)Oe(f,G+A*nt.ax,.313,j+A*nt.az,-E(F,.18,1.35),2.4*L,0,E(F,.25,.49),dt(F,2).multiplyScalar(L%4?1:2.4))}const ae=K1.trees[0],[pe,De]=ae.point;ue(pe,0,De,pe,1.55,De,.068,.044),se(pe,1.65,De,.65,820,1,h,.08),R.push({x:pe,z:De,r:.14});const Se=()=>g1([...[h,d,l,i,u,c,p,f,v,g,b,k].flatMap(S=>[S.mats,S.cols]),R,I,m,w,y,P,q,x.idx]),Te=o.beds;for(let S=0;S<Te.length;S++){const M=Te[S];if(M.width<.3)continue;const[G,j]=Ue(Dt,M.x,M.z),A=G>.7&&G<2.2&&j<0&&j>-1.55,L=M.lane==="cervantes"&&(A||m1(M.x,M.z))?Se():void 0,Z=Te[S-1];Z&&Z.lane===M.lane&&Math.hypot(Z.x-M.x,Z.z-M.z)<.9;const W=Math.floor(M.s/6.5)+(M.nx>0?100:0),Y=Ye(W*7919+M.lane.length*31)(),V=M.width;{const he=Math.min(.42,V*.55),B=[new ye(.85,.8,.72),new ye(.75,.22,.42),new ye(.45,.3,.75),new ye(.9,.55,.08)][Math.floor(Ye(W*31+7)()*4)];V>.8&&S%3===1&&se(M.x,.45,M.z,Math.min(.5,V*.4),180,0,h,.08),se(M.x,.18,M.z,he,150,0,h,.07,{col:()=>B.clone().multiplyScalar(E(r,.8,1.1)),frac:.16,sc:u,size:.026})}{const he=M.lane==="garden"?Ee:0,B=-M.nz,O=M.nx;if(S%2===0&&V>.35){const re=new v1(1,12,6,0,Math.PI*2,0,Math.PI/2);re.scale(Math.min(.6,V*.6),.2+.06*z(),.45),re.rotateY(Math.atan2(M.nx,M.nz)),re.translate(M.x,he+.08,M.z),w.push(re);const oe=Ye(S*977+W)();if(oe<.5){const ce=Math.min(.62,V*.5)*E(z,.85,1.15);se(M.x,he+.14+ce*.75,M.z,ce,560,0,h,.095,z()<.35?{col:()=>new ye(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,z)}else if(oe<.72){const ce=oe>.56,Me=Math.round(120*$);for(let we=0;we<Me;we++){const xe=z()*Math.PI*2,T=Math.sqrt(z())*Math.min(.32,V*.4),Q=M.x+Math.cos(xe)*T,ne=M.z+Math.sin(xe)*T,ze=E(z,.5,.9)*(1-T*.8),Le=new ye(E(z,.12,.2),E(z,.2,.28),E(z,.12,.18));Oe(k,Q,he+.1,ne,E(z,-.35,.35)+(T>.2?.2:0),z()*6.3,E(z,-.3,.3),ze,Le),ce&&z()<.45&&Oe(u,Q+E(z,-.03,.03),he+.1+ze*.95,ne+E(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ye(E(z,.32,.42),E(z,.2,.26),E(z,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const we=Me/16*Math.PI*2+z()*.3,xe=Me<5?E(z,.15,.4):E(z,.6,1.15),T=new ye(E(z,.17,.22),E(z,.26,.32),E(z,.22,.27));Oe(f,M.x,he+.16,M.z,-xe,we,0,E(z,.75,1),T)}R.push({x:M.x,z:M.z,r:.3})}}const le=Math.round(E(z,2,6)*$);for(let re=0;re<le;re++){const oe=V/2+.16+Math.pow(z(),2)*.4,ce=E(z,-.35,.35),Me=M.x-M.nx*oe+B*ce,we=M.z-M.nz*oe+O*ce;z()<.7?Oe(g,Me,he+.004,we,-Math.PI/2+E(z,-.2,.2),z()*6.3,0,E(z,.025,.04),ko(z)):Oe(b,Me,he+.006,we,-Math.PI/2+E(z,-.25,.25),z()*6.3,0,E(z,.05,.08),new ye(E(z,.45,.6),E(z,.3,.4),E(z,.12,.18)))}}if(Y<.2){const he=.75+.35*Ye(W*13)(),B=new to(.62,he,Math.min(V,.95)*.9);B.lookAt(new X(M.nx,0,M.nz)),B.translate(M.x,he/2,M.z),m.push(B);const O=340;for(let le=0;le<O*$;le++){const re=r(),oe=E(r,-.3,.3),ce=Math.min(V,.95)*.45,Me=re<.35?E(r,-ce,ce):(re<.7?-1:1)*(ce-.002),we=M.x-M.nz*oe+M.nx*Me,xe=M.z+M.nx*oe+M.nz*Me,T=re<.35?he-.002:E(r,.05,he);Oe(d,we,T,xe,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.065*E(r,.8,1.2),dt(r,1))}}else if(Y<.62){if(S%2===0){const he=Math.min(.55,V*.55),B=Y<.52;se(M.x,he*.95,M.z,he,160,0,h,.07,B?{col:()=>new ye(E(r,.3,.4),E(r,.45,.55),E(r,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new ye(.75,E(r,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(Y<.8){if(S%2===0){const he=Math.round(16*$);for(let B=0;B<he;B++){const O=r()*Math.PI*2,le=E(r,.3,1.1);Oe(l,M.x+E(r,-.2,.2),E(r,.05,.3),M.z+E(r,-.2,.2),-le,O,0,E(r,.22,.38),dt(r,0))}}}else if(Y<.88&&S%6===0&&V>.6){for(let he=0;he<3;he++){const B=he/3*Math.PI*2+r(),O=E(r,.38,.5);se(M.x+Math.cos(B)*.22,O*.95+E(r,0,.25),M.z+Math.sin(B)*.22,O,200,0,h,.075,{col:()=>new ye(.9,.86,.78),frac:.05,sc:u,size:.02})}R.push({x:M.x,z:M.z,r:.35})}else se(M.x,.18,M.z,.3,90,0,h,.07);L==null||L()}{((j,A,L,Z,W)=>{for(let Y=0;Y<W*$;Y++){const V=z()*A,B=(z()<.5?-1:1)*(L-.03-Math.pow(z(),3)*.4),O=j.ox+j.ax*V+j.cx*B,le=j.oz+j.az*V+j.cz*B;z()<.62?Oe(g,O,Z+.006,le,-Math.PI/2+E(z,-.45,.45),z()*6.3,E(z,-.3,.3),E(z,.04,.065),ko(z).multiplyScalar(E(z,.85,1.25))):Oe(b,O,Z+.012,le,-Math.PI/2+E(z,-.6,.6),z()*6.3,E(z,-.6,.6),E(z,.07,.11),new ye(E(z,.42,.58),E(z,.28,.38),E(z,.1,.16)))}})(Je,lt,Ne,qe,64);const M=Ye(60613);((j,A,L,Z,W,Y)=>{for(let V=0;V<Y;V++){const he=E(M,A,L),O=(V%2===0?-1:1)*(Z-E(M,.28,.8)),le=Math.round(E(M,7,15));for(let re=0;re<le;re++){const oe=Math.pow(M(),.7)*E(M,.16,.32),ce=M()*Math.PI*2,Me=he+Math.cos(ce)*oe*1.6,we=Math.max(-Z+.22,Math.min(Z-.22,O+Math.sin(ce)*oe)),xe=j.ox+j.ax*Me+j.cx*we,T=j.oz+j.az*Me+j.cz*we;if(M()<.72)Oe(g,xe,W+.006+re*4e-4,T,-Math.PI/2+E(M,-.3,.3),M()*6.3,E(M,-.25,.25),E(M,.075,.11),ko(M).multiplyScalar(E(M,1,1.3)));else{const ne=M()<.5?new ye(E(M,.5,.62),E(M,.33,.42),E(M,.1,.15)):new ye(E(M,.32,.42),E(M,.2,.26),E(M,.08,.12));Oe(b,xe,W+.02,T,-Math.PI/2+E(M,-.7,.7),M()*6.3,E(M,-.9,.9),E(M,.11,.16),ne)}}}})(Je,1,lt-.3,Ne,qe,3)}for(const S of o.climbers){const M=S.q[0]-S.p[0],G=S.q[1]-S.p[1],j=Math.hypot(M,G);if(j<1)continue;const A=M/j,L=G/j,[Z,W]=Ut(...S.p),Y=Z>29&&Z<29.6&&W<-1.7&&W>-2.1,V=Z>8&&Z<26.1&&Math.abs(W)<2.3||Y?Se():void 0,he=Math.max(1,Math.floor(j/3.2));for(let B=0;B<he;B++){if(r()>.8&&S.base===void 0)continue;const O=(B+.5)*(j/he)+(S.base===void 0?E(r,-.6,.6):0),le=S.base===void 0?E(r,1.4,2.6):j,re=S.p[0]+A*(S.stemAt??O)+S.n[0]*.12,oe=S.p[1]+L*(S.stemAt??O)+S.n[1]*.12;if(s(re,oe,.05))continue;const ce=0;ue(re-S.n[0]*.06,ce,oe-S.n[1]*.06,re-S.n[0]*.04,S.top*.7,oe-S.n[1]*.04,.045,.028);for(let we=0;we<2;we++){const xe=E(r,-.5,.5);r(),ue(re-S.n[0]*.04,S.top*.45,oe-S.n[1]*.04,re+A*xe-S.n[0]*.03,S.top-E(r,.3,.6),oe+L*xe-S.n[1]*.03,.018,.01)}const Me=Math.round(le*62*$);for(let we=0;we<Me;we++){const xe=E(r,-.5,.5)*le,T=Math.pow(r(),.7),Q=S.top+.2-T*(S.base===void 0?Math.min(2.4,S.top*.85):S.top-S.base)*(.55+.45*Math.cos(xe*1.4));if(Q<.25)continue;const ne=.08+E(r,0,.3)*(1-T*.6)+(Q>S.top-.25?E(r,-.35,.05):0),ze=E(r,.14,.26),Le=r(),He=Math.round(E(r,14,26)),kt=ko(r);Le<.25&&kt.setRGB(E(r,.42,.55),E(r,.01,.03),E(r,.08,.14));for(let zt=0;zt<He+14;zt++){const Et=E(r,-1,1)*ze,h0=E(r,-1,.6)*ze,B0=E(r,-.4,1)*ze,Oo=S.p[0]+A*(O+xe+Et)+S.n[0]*(ne+B0),uo=Q+h0,Yo=S.p[1]+L*(O+xe+Et)+S.n[1]*(ne+B0);if(!(uo<.15)&&!(s(Oo,Yo,-.05)&&uo<2))if(zt<He){const vs=kt.clone().multiplyScalar(E(r,.8,1.15));Oe(i,Oo,uo,Yo,r()*6,r()*6,r()*6,E(r,.045,.07),vs)}else Oe(h,Oo,uo,Yo,r()*6,r()*6,r()*6,E(r,.08,.12),dt(r,1))}}for(const we of[1.2,2,2.8]){if(S.base!==void 0||we>S.top-.15||we<ce+.3)continue;const xe=S.p[0]+A*O+S.n[0]*.035,T=S.p[1]+L*O+S.n[1]*.035;x.obox(xe,T,A,L,le+.4,.008,we-.004,we+.004)}I.push({x:re,z:oe,kind:"cicada"})}V==null||V()}const ge=(S,M,G,j,A)=>{if(s(S,M,.3))return;const L=Ye(Math.round(S*1009+M*1709)),Z=Ye(Math.round(M*1777+S*379)),W=new X(S+E(L,-.14,.14),G*.49,M+E(L,-.14,.14));ue(S,0,M,W.x,W.y,W.z,.16,.11);const Y=A?6:5;for(let V=0;V<=Y;V++){const he=V*2*Math.PI/Y+E(L,-.25,.25),B=V===Y?0:j*E(L,.36,.52),O=new X(S+Math.cos(he)*B,G*(V===Y?.87:E(L,.65,.78)),M+Math.sin(he)*B);ue(W.x,W.y,W.z,O.x,O.y,O.z,.084,.043);for(let le=0;le<6;le++){const re=he+le*2.4,oe=j*E(L,.11,.27),ce=O.clone().add(new X(oe*Math.cos(re),j*E(L,-.025,.21),oe*Math.sin(re)));ue(O.x,O.y,O.z,ce.x,ce.y,ce.z,.034,.012);const Me=j*E(L,.14,.21);de(ce.x,ce.y,ce.z,Me*.82,.84);for(let we=0;we<18;we++){const xe=we*2.4+re,T=(we+.5)/9-1,Q=Math.sqrt(1-T*T),ne=new X(Math.cos(xe)*Q,T*.84,Math.sin(xe)*Q).multiplyScalar(Me),ze=ce.clone().addScaledVector(ne,.53),Le=ce.clone().add(ne);ue(ce.x,ce.y,ce.z,Le.x,Le.y,Le.z,.011,.004);for(let He=0;He<Math.ceil(6+6*$);He++){const kt=Le.clone().lerp(ze,Z()*.42);Oe(h,kt.x,kt.y,kt.z,E(Z,.55,2.25),Math.PI/2-xe+E(Z,-1.35,1.35),E(Z,-.75,.75),E(Z,.1,.18),dt(Z,le%3===0?2:0))}}}}R.push({x:S,z:M,r:.3}),I.push({x:S,z:M,kind:"cicada"})},D=(S,M,G)=>{const j=S+E(r,-.4,.4),A=M+E(r,-.4,.4);ue(S,0,M,j,G,A,.26,.2,P),ue(j,G-.6,A,j,G+.15,A,.3,.34,P);const L=26;for(let Z=0;Z<L;Z++){const W=Z%3===0,Y=W?E(r,.35,.75):E(r,-.45,.1),V=Z*2.399+r()*.25;Oe(p,j,G+(W?.12:0),A,Y,V,E(r,-.15,.15),(W?.75:1)*E(r,.9,1.15),dt(r,2))}R.push({x:S,z:M,r:.35})},N=(S,M,G)=>{ue(S,0,M,S,G*.3,M,.12,.1);const j=new Gt(.06,.5,G-.7,10,6),A=j.getAttribute("position");for(let Z=0;Z<A.count;Z++){const W=A.getY(Z)/(G-.7)+.5,Y=Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(A.getZ(Z),A.getX(Z)),he=Y*(.9+.15*Math.sin(V*5+W*9));A.setXYZ(Z,Math.cos(V)*he,A.getY(Z),Math.sin(V)*he)}j.computeVertexNormals(),j.translate(S,.7+(G-.7)/2,M),m.push(j);const L=Math.round(1700*$);for(let Z=0;Z<L;Z++){const W=r(),Y=.6+W*(G-.6),V=.55*Math.sin(Math.min(1,(1-W)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,he=r()*Math.PI*2;Oe(d,S+Math.cos(he)*V,Y,M+Math.sin(he)*V,E(r,-1.2,0),he+Math.PI/2,E(r,-.5,.5),E(r,.13,.18),dt(r,1))}};ge(-149.3,37,4.6,2.6,!0),ge(-147.2,42.8,4.2,2.4,!0),ge(-168.46,11.7,6,3.4,!1),ge(-163,15.9,5.2,3,!1),ge(-175.35,7,4.4,3,!0),ge(-157.2,61.8,4,2.2,!0),ge(-139,47,5,3,!1),ge(-166.5,79.7,4.2,2.4,!0);const H=Se();D(-188.4,75.6,9),H();for(const[S,M,G]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])D(S,M,G);for(const[S,M,G]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])N(S,M,G);const J=(S,M,G)=>{for(let A=0;A<34;A++){const L=A/34,Z=.15+L*1.15,W=new ye(E(r,.1,.14),E(r,.2,.25),E(r,.15,.19));Oe(f,S,.04,M,-Z,A*2.399+r()*.2,0,G*(1.05-L*.45)*E(r,.9,1.1),W)}R.push({x:S,z:M,r:.35*G+.2})},_=(S,M,G=1)=>{for(let j=0;j<12;j++){const A=r()*6.3,L=E(r,.1,.6);ue(S,0,M,S+Math.sin(A)*Math.sin(L)*.5*G,Math.cos(L)*.5*G,M+Math.cos(A)*Math.sin(L)*.5*G,.012*G,.01*G),Oe(f,S+Math.sin(A)*Math.sin(L)*.5*G,Math.cos(L)*.5*G,M+Math.cos(A)*Math.sin(L)*.5*G,-L-.2,A,E(r,-.3,.3),E(r,.5,.75)*G,dt(r,0))}for(let j=0;j<4;j++){const A=S+E(r,-.25,.25),L=E(r,.85,1.1)*G,Z=M+E(r,-.25,.25);ue(S,0,M,A,L,Z,.009*G,.005*G),Oe(u,A,L,Z,0,r()*6,1.4,.06,new ye(.8,.28,.03))}R.push({x:S,z:M,r:.4})};D(-169.9,11.6,5.4),D(-169.7,28.4,4.3),_(-178.87,26.5,2.4),_(-178.15,26.19,2.1),_(-172.2,28.4),J(-178,28.1,.75),J(-183.1,12.5,.9),J(-169.4,12.2,.7);const U=(S,M,G,j,A,L,Z=0)=>{const W=Math.hypot(G-S,j-M),Y=(G-S)/W,V=(j-M)/W,he=new to(W-Z,A-.08,L-.1);he.rotateY(-Math.atan2(V,Y)),he.translate((S+G-Z*Y)/2,(A-.08)/2,(M+j-Z*V)/2),m.push(he);const B=Math.round(W*L*260*$);for(let O=0;O<B;O++){const le=E(r,0,W-Z),re=r();let oe=E(r,-.5,.5)*L,ce=E(r,.05,A);re<.4?ce=A+E(r,-.04,.02):oe=(re<.7?-.5:.5)*L+E(r,-.03,.03),Oe(d,S+Y*le-V*oe,ce,M+V*le+Y*oe,E(r,-1.5,1.5),r()*6.3,E(r,-1,1),.07*E(r,.8,1.2),dt(r,1))}for(let O=.3;O<W-Z;O+=.6)R.push({x:S+Y*O,z:M+V*O,r:L*.5+.05})};for(const[S,M,G]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){U(...ie(tt,S,1.23),...ie(tt,M,1.23),G,.59);for(let j=S+.28;j<M;j+=.47){const[A,L]=ie(tt,j,1.11);se(A,G-.1,L,.24,95,0,h,.072,{col:()=>new ye(.36,.45,.84),frac:.24,sc:u,size:.043})}}for(const S of[-1,1]){const M=ie(nt,-.3,S*1.6),G=ie(nt,-3.7,S*1.6);U(...M,...G,S>0?1.1:.74,.68)}U(Ce.x0+.6,Ce.z1-.55,Ce.x1-2.2,Ce.z1-.55,.85,.7),U(Ce.x0+.5,Ce.z0+.8,Ce.x0+.5,Ce.z1-2.6,.95,.7),U(Ce.x0+1.2,Ce.z0+.5,Ce.x1-3,Ce.z0+.5,.8,.6);{const S=Math.round(9e3*$);for(let M=0;M<S;M++){const G=E(r,Ce.x0+.9,Ce.x1-.3),j=E(r,Ce.z0+.9,Ce.z1-1);if(y1(G,j))continue;const A=new ye(E(r,.05,.1),E(r,.12,.2),E(r,.025,.045));Oe(v,G,0,j,E(r,-.35,.35),r()*6.3,E(r,-.3,.3),E(r,.06,.11),A)}}for(const S of K1.trees.slice(1)){const[M,G]=S.point;ue(M,0,G,M,S.trunk+.54,G,.065,.04),se(M,S.trunk+S.crownHeight/2,G,S.crown/2,960,1,h,.076),R.push({x:M,z:G,r:.15})}for(const S of t0.cypresses)N(S.at[0],S.at[1],S.height);for(const S of ao.planters){const M=(S.o[0]+S.o[1])/2;U(...ie(Dt,S.s[0],M),...ie(Dt,S.s[1],M),S.planting.height,.34);for(let G=S.s[0]+.2;G<S.s[1];G+=.37){const[j,A]=ie(Dt,G,M);se(j,E(F,1.14,1.38),A,.245,126,0,h,.068,{col:()=>new ye(.85,.15,.025),frac:.12,sc:u,size:.044})}}for(const S of Lo){const[M,G,j,A]=S;for(let L=0;L<3800*$;L++){const Z=r(),W=r(),Y=V=>(1-W)*(M[V]+(G[V]-M[V])*Z)+W*(A[V]+(j[V]-A[V])*Z);Oe(v,Y(0),.098,Y(1),E(r,-.38,.38),r()*6.28,0,E(r,.035,.076),dt(r,2))}}for(const S of[-1,1]){const[M,G]=ie(Xe,-1.55,S*1.34);for(let L=0;L<24;L++)Oe(l,M,qe+.08,G,-E(F,.14,.83),L*2.4,0,E(F,.65,1.42),dt(F,0));const[j,A]=ie(Xe,wt-1.65,S*.83);x.obox(j,A,1,0,.013,.013,2.82,3.46),se(j,2.78,A,.36,325,1,h,.075);for(let L=0;L<6;L++){const Z=L*2.39;for(let W=0;W<11;W++)Oe(h,j+Math.cos(Z)*.22,2.73-W*.05,A+Math.sin(Z)*.22,2.1,Z+W,0,.135,dt(F,0))}}D(-122.57,81.95,7.1),ge(-138.07,82.45,4.3,2.2,!0),ge(-142.07,86.45,5.7,3.4,!1),ge(-139.07,98.45,5.5,2.6,!1);for(const[S,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])_(S,M,2.6);U(-138.64,90.42,-134.84,98.71,1.44,.8);for(let S=0;S<32;S++){const M=S/32,G=-138.39+M*3.68,j=90.36+M*8.22;se(G,E(F,1.27,1.48),j,E(F,.21,.32),90,1,h,.085,{col:()=>new ye(.71,.024,.04),frac:.085,sc:u,size:.057})}U(-134.96,98.59,-136.61,99.59,1.42,.66);for(let S=0;S<9;S++)se(-134.95-S*.2,1.37,98.66+S*.12,.235,80,1,h,.08,{col:()=>new ye(.71,.024,.04),frac:.09,sc:u,size:.055});U(-135.95,83.3,-125,82.1,1.15,.65),U(-124.9,82.1,-118.3,83.5,1.14,.69),U(-118.2,86.22,-117.1,93.57,1.04,.85),U(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[S,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])_(S,M,2.38);ge(-112.4,84.9,5.7,3.3,!1),D(-111.8,89.3,8.7),N(-115.2,86.8,5.4);const ee=[h.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),u.build("flowers"),c.build("fan-palms"),p.build("feather-palms"),f.build("blades"),v.build("lawn-tufts"),g.build("fallen-petals"),b.build("dry-leaves"),k.build("herbs")];if(x.vertexCount){const S=new _e(x.build(),e.ironBlack);S.castShadow=!0,S.receiveShadow=!0,a.add(S)}for(const S of ee)S&&a.add(S);const fe=(S,M,G)=>{if(!S.length)return;const j=N0(S),A=new _e(j,M);A.castShadow=!0,A.receiveShadow=!0,A.name=G,a.add(A)};return fe(y,e.bark,"trunks"),fe(P,e.palmBark,"palm-trunks"),fe(q,e.foliageCore,"hedge-cores"),fe(m,e.foliageCore,"foliage-cores"),fe(w,e.soilMound,"soil-mounds"),{group:a,obstacles:R,emitters:I}}function N0(e){const o=[],t=[],s=[],n=[];for(const r of e){const h=(r.index,r),d=o.length/3,l=h.getAttribute("position"),i=h.getAttribute("normal"),u=h.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),u?s.push(u.getX(c),u.getY(c)):s.push(0,0);if(h.index)for(let c=0;c<h.index.count;c++)n.push(h.index.getX(c)+d);else for(let c=0;c<l.count;c++)n.push(d+c);r.dispose()}const a=new Nt;return a.setAttribute("position",new Ke(o,3)),a.setAttribute("normal",new Ke(t,3)),a.setAttribute("uv",new Ke(s,2)),a.setIndex(o.length/3>65535?new Rn(n,1):new Gn(n,1)),a.computeBoundingSphere(),a}let G0=[],J0=[];function zn(e,o,t,s,n=28){const a=new Ln(e.map(([r,h])=>new ot(r,h)),n);return a.translate(o,t,s),a}function C1(e,o,t=0){for(const s of It)if(f0(s,e,o).d<=s.hw+t)return!0;for(const s of ct)if(vt(s,e,o,t))return!0;return e>Ce.x0-t&&e<Ce.x1+t&&o>Ce.z0-t&&o<Ce.z1+t}function vi(){const e=[];for(const t of It)for(const s of xr(t,t.front))e.push([pt(s)]);e.push([pt(_t(Be,-2.6,mt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:s}of B1)for(const n of s)e.push([pt(_t(Be,n-V0/2-.04,n+V0/2+.04,t*(Ae+.25),t*(Ae+Io+.12)))]);e.push([pt(_t(Be,Qe.a0,Qe.a1,-Qe.hw,Qe.hw))]),e.push([pt(_t(Be,it.a0-.01,it.a1+.3,-1.7-.32,it.hw+.32))]),e.push([pt(_t(Je,-1,lt+1.05,-Ne-.3,Ne+.3))]),e.push([pt([[Ce.x0,Ce.z0],[Ce.x1,Ce.z0],[Ce.x1,Ce.z1],[Ce.x0,Ce.z1]])]);for(const t of Lo)e.push([pt(t)]);e.push([pt(Hn)]),e.push([pt(_t(lo,-.4,4.55,-.6,.6))]),e.push([pt(_t(Xe,-1.2,wt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([pt(o)]),e}function pt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function Pn(e,o,t){for(const s of e){if(!Kt(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)Kt(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function k0(e){return(o,t,s,n,a,r,h)=>{const d=(t+s)/2,l=(n+a)/2,i=e.p[0]+e.d[0]*d+e.n[0]*l,u=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(i,u,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),r,h)}}function mi(e,o,t,s,n,a){const r=(p,f)=>[o.p[0]+o.d[0]*p+o.n[0]*f,o.p[1]+o.d[1]*p+o.n[1]*f],h=r(t,.02),d=r(s,.02),l=r(s,a),i=r(t,a),u=n-a*.38;e.awning.quad([h[0],n,h[1]],[i[0],u,i[1]],[l[0],u,l[1]],[d[0],n,d[1]]),e.awning.quad([i[0],u,i[1]],[i[0],u-.2,i[1]],[l[0],u-.2,l[1]],[l[0],u,l[1]]);const c=k0(o);for(const p of[t+.05,s-.05])c(e.ironB,p-.01,p+.01,0,a,u-.02,u)}function gi(e,o,t,s,n){const a=k0(o),r=n/2;Qt(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-r,t+r,0,.95,s-.12,s);for(const f of[t-r+.1,t,t+r-.1])a(e.timberDark,f-.05,f+.05,0,.85,s-.3,s-.12);a(e.timber,t-r,t+r,.88,.95,s+.95,s+1);for(let f=t-r+.04;f<=t+r-.03;f+=.12)a(e.ironB,f-.009,f+.009,.9,.92,s,s+.95);for(const f of[-1,1]){a(e.timber,t+f*r-.035,t+f*r+.035,0,.95,s+.95,s+1);for(let v=.08;v<.9;v+=.12)a(e.ironB,t+f*r-.009,t+f*r+.009,v-.009,v+.009,s,s+.95)}const h=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],d=s+2.55,l=h(t-r-.15,0),i=h(t+r+.15,0),u=h(t+r+.15,1.15),c=h(t-r-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([c[0],d-.42,c[1]],[u[0],d-.42,u[1]],[i[0],d,i[1]],[l[0],d,l[1]],[0,0],[n+.3,0],[n+.3,p],[0,p]),e.soffit.quad([l[0],d-.05,l[1]],[i[0],d-.05,i[1]],[u[0],d-.46,u[1]],[c[0],d-.46,c[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,d-.5,d-.42);for(const f of[-1,1])a(e.timberDark,t+f*(r+.05)-.05,t+f*(r+.05)+.05,0,1.05,d-.5,d-.42),a(e.timberDark,t+f*(r+.05)-.04,t+f*(r+.05)+.04,0,.08,d-1.1,d-.42)}function f1(e,o,t,s){const n=s-.51,[a,r]=ie(o,t,0);for(const h of[-.077,.077])for(const d of[-.077,.077])Pe(e.ironB,o,t+h-.006,t+h+.006,d-.006,d+.006,n,n+.245);Pe(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),Pe(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),G0.push(zn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),G0.push(zn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function Dn(e,o,t,s,n,a,r,h){const d=[o.d[0]*Math.cos(r)*h+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*h+o.n[1]*Math.sin(r)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,u=l+d[0]*(s/2),c=i+d[1]*(s/2),p=[d[0]*h,d[1]*h];e.timber.obox(u,c,p[0],p[1],s,.035,n,n+.06),e.timber.obox(u,c,p[0],p[1],s,.035,a-.06,a);for(const f of[-1,1])e.timber.obox(u+d[0]*f*(s/2-.025),c+d[1]*f*(s/2-.025),p[0],p[1],.05,.035,n,a);for(let f=n+.08;f<a-.08;f+=.055)e.timber.obox(u,c,p[0],p[1],s-.08,.026,f,f+.035)}function yt(e,o,t,s,n,a,r,h=e.timber){o(h,t,t+.05,r,r+.035,n,a),o(h,s-.05,s,r,r+.035,n,a),o(h,t,s,r,r+.035,n,n+.06),o(h,t,s,r,r+.035,a-.06,a);for(let l=n+.08;l<a-.08;l+=.055)o(h,t+.04,s-.04,r+.005,r+.035-.004,l,l+.035)}function E1(e,o,t,s,n,a,r){const h=s/2+.06,d=.016;for(let l=t-h+.05;l<=t+h-.04;l+=.105)o(e.ironG,l-d/2,l+d/2,r-d,r,n-.02,a+.02);for(const l of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-h,t+h,r-d*1.4,r+.004,l-.012,l+.012),o(e.ironG,t-h-.01,t-h+.01,.01,r,l-.01,l+.01),o(e.ironG,t+h-.01,t+h+.01,.01,r,l-.01,l+.01);for(let l=n+.2;l<a-.1;l+=.3)o(e.ironG,t-h-.008,t-h+.008,.02,r,l-.008,l+.008),o(e.ironG,t+h-.008,t+h+.008,.02,r,l-.008,l+.008);o(e.painted,t-h-.08,t+h+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-h-.04,t+h+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-h-.05,t+h+.05,0,r+.05,n-.1,n-.03)}let Ao=[];function hs(e,o,t,s){e({obox:(a,r,h,d,l,i,u)=>Ao.push([a,r,u,s])},o-.01,o+.01,0,.002,t,t+.01)}function Qt(e,o,t,s,n,a){const r=s/2;hs(o,t,n-.11,r+.08);const h=.17;o(e.glass,t-r,t+r,-.02,.006,n,a),o(e.painted,t-r-.12,t-r,0,h,n-.02,a+.12),o(e.painted,t+r,t+r+.12,0,h,n-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,h,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,h-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-r,t+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,h+.07,n-.06,n),o(e.painted,t-r-.1,t+r+.1,0,h-.02,n-.11,n-.06)}function wi(e,o,t,s,n){const a=s/2,r=2.12,h=n()<.7?e.timber:e.timberDark;o(h,t-a,t+a,-.04,0,0,r);const d=s>1.15?2:1,l=s/d;for(let i=0;i<d;i++){const u=t-a+i*l;for(let c=0;c<3;c++){const p=.18+c*.64;o(h,u+.09,u+l-.09,0,.022,p,p+.52)}o(e.ironB,u+l*(i===0?.85:.15)-.015,u+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),hs(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function ds(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function A1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function xi(e,o,t){const s=k0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,h=Vn.some(({facade:l})=>[o.p,o.q].every(([i,u])=>l.some(([c,p])=>Math.hypot(i-c,u-p)<.001))),d=o.H>4.5;for(let l=0;l<a;l++){const i=r*(l+.5),u=t(),c=u<.62&&t()<.55;!h&&u<.62?(Qt(e,s,i,.8,1,2),c?(yt(e,s,i-.41,i-.01,1.01,1.99,.03,e.shutterG),yt(e,s,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(yt(e,s,i-.98,i-.56,1.01,1.99,0,e.shutterG),yt(e,s,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&u<.8&&(Qt(e,s,i,.5,1.45,1.95),E1(e,s,i,.5,1.45,1.95,.1)),d&&t()<.85&&(Qt(e,s,i,.8,3.55,4.75),t()<.5?(yt(e,s,i-.98,i-.56,3.56,4.74,0,e.shutterG),yt(e,s,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(yt(e,s,i-.41,i-.01,3.56,4.74,.03,e.timber),yt(e,s,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&ds(e,s,i+.9,.3)}n>3&&t()<.6&&A1(e,s,n-.25,o.H)}function bi(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function yi(e,o,t,s){Qt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function ps(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,h=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:r,y:s+.14,z:h,hanging:!1})}function Si(e,o,t,s){const n=k0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),h=a/r,d=o.H>4.5;for(let l=0;l<r;l++){const i=h*(l+.5),u=t();if(u<.42?(Qt(e,n,i,.95,.85,1.95),t()<.6&&(yt(e,n,i-.46,i-.01,.86,1.94,.008),yt(e,n,i+.01,i+.46,.86,1.94,.008)),E1(e,n,i,.95,.85,1.95,.26),t()<.5&&ds(e,n,i+.85,.32)):u<.62?wi(e,n,i,t()<.5?1:1.4,t):u<.78&&(Qt(e,n,i,.6,1.25,1.85),E1(e,n,i,.6,1.25,1.85,.12)),o.kind==="pool"&&u<.78&&t()<.6&&mi(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)gi(e,o,i,3.3,Math.min(1.9,h*.8));else if(d){const c=t();if(c<.55){Qt(e,n,i,.9,3.55,4.85);const p=Tn(t)*1.3+.15,f=Tn(t)*1.3+.15;Dn(e,o,i-.58,.46,3.55,4.85,Math.PI-p,1),Dn(e,o,i+.58,.46,3.55,4.85,f,1)}else c<.75?yi(e,n,i,3.3):c<.85&&(Qt(e,n,i,.9,3.55,4.85),yt(e,n,i-.46,i-.01,3.56,4.84,.06),yt(e,n,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&ps(e,n,Math.min(a-.3,i+h*.5),2.25,s,o)}a>3&&t()<.75&&A1(e,n,.25,o.H),a>7&&t()<.5&&A1(e,n,a-.25,o.H)}function Tn(e){return e()}function Mi(e,o){const t=k0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function zo(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,r=o.H-.06,h=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],d=h(-.05,.55),l=h(o.len+.05,.55),i=h(o.len+.05,-n),u=h(-.05,-n),c=Math.hypot(.55+n,a);e.roof.quadUV([d[0],r,d[1]],[l[0],r,l[1]],[i[0],r+a,i[1]],[u[0],r+a,u[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],r-.05,l[1]],[d[0],r-.05,d[1]],[u[0],r+a-.05,u[1]],[i[0],r+a-.05,i[1]]),e.soffit.quad([d[0],r-.05,d[1]],[l[0],r-.05,l[1]],[i[0],r+a-.05,i[1]],[u[0],r+a-.05,u[1]]);const p=k0(o);for(let f=.18;f<o.len-.1;f+=.5)p(e.timberDark,f-.04,f+.04,0,.55-.12,r-.13,r-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[f,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const w=new Gt(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*m-o.n[0]*.028,r+.018,v+o.d[1]*m-o.n[1]*.028),J0.push(w)}}p(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),p(e.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),p(e.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const f of[-.05,o.len+.05]){const v=h(f,.55),m=h(f,-n);e.stucco.quad([v[0],r-.05,v[1]],[m[0],r-.05,m[1]],[m[0],r+a-.03,m[1]],[v[0],r-.03,v[1]]),e.stucco.quad([v[0],r-.03,v[1]],[m[0],r+a-.03,m[1]],[m[0],r-.05,m[1]],[v[0],r-.05,v[1]])}}function T0(e,o,t,s,n,a,r,h){const d=new _0;d.moveTo(-t,s),d.lineTo(-a,s),d.lineTo(-a,r),d.absarc(0,r,a,Math.PI,0,!0),d.lineTo(a,s),d.lineTo(t,s),d.lineTo(t,n),d.lineTo(-t,n),d.lineTo(-t,s);const l=new eo(d,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,u]=ie(e,o,0),c=new Lt().makeBasis(new X(e.az,0,-e.ax),new X(0,1,0),new X(e.ax,0,e.az));return c.setPosition(i,0,u),l.applyMatrix4(c),l}function Pe(e,o,t,s,n,a,r,h){const[d,l]=ie(o,(t+s)/2,(n+a)/2);e.obox(d,l,o.ax,o.az,s-t,a-n,r,h)}function ki(e){const o=new Re,t=new Mt;t.name="architecture";const s=new Re,n={stucco:new Re,painted:new Re,glass:new Re,timber:new Re,timberDark:new Re,ironG:new Re,ironB:new Re,terra:new Re,eaveClay:new Re,roof:new Re,lantern:new Re,ceramic:new Re,rubber:new Re,soffit:new Re,pane:new Re,awning:new Re,shutterG:new Re,coir:new Re,hose:new Re},a=[],r=[],h=[],d=[],l=at(At.origin,At.along),i=[];G0=[],J0=[],Ao=[];const u=vi();for(const D of pa)u.push([pt(D)]);const c=ln.filter(D=>!D.passage||D.passage==="Calle Elena covered walkway").map(D=>[pt(D.ring),...D.holes.map(pt)]);let p=[];try{p=H1.difference(H1.union(c[0],...c.slice(1)),...u)}catch(D){console.warn("pilot: clipping failed",D),p=c.map(N=>N)}const f=(D,N)=>{for(const H of ln)if(Kt(D,N,H.ring)){const J=p0(H.id)/4294967296;return H.floors>=2?5.75+J*.5:H.floors===1?3.15+J*.3:2.6}return 5.9};for(const D of p){const N=D[0];if(Math.abs(To(N))<1.5)continue;let H=0,J=0;for(const fe of N)H+=fe[0],J+=fe[1];H/=N.length,J/=N.length;let _=f(H,J);if(!Kt(H,J,N)){const fe=N[0],S=N[1];_=f((fe[0]+S[0])/2+.01,(fe[1]+S[1])/2+.01)}n.stucco.seed=p0(String(H.toFixed(1)))%997/997;const U=Ye(p0(H.toFixed(1)+"/"+J.toFixed(1)))()<.62,ee=D.map((fe,S)=>{const M=fe.slice(0,-1),G=To(M);return(S===0?G>0:G<0)?M:M.slice().reverse()});for(const fe of ee)for(let S=0;S<fe.length;S++){const M=fe[S],G=fe[(S+1)%fe.length],j=G[0]-M[0],A=G[1]-M[1],L=Math.hypot(j,A);if(L<.05)continue;const Z=[j/L,A/L],W=[Z[1],-Z[0]],[Y,V]=Ue(st,(M[0]+G[0])/2,(M[1]+G[1])/2);(Y>-2&&Y<32&&Math.abs(V)<12?s:n.stucco).quad([G[0],-.02,G[1]],[M[0],-.02,M[1]],[M[0],_,M[1]],[G[0],_,G[1]],0,-.02);const B=(M[0]+G[0])/2+W[0]*.5,O=(M[1]+G[1])/2+W[1]*.5;if(va(B,O))continue;let le="back";for(const xe of It)f0(xe,B,O).d<xe.front+.6&&(le="lane");B>Ce.x0&&B<Ce.x1&&O>Ce.z0&&O<Ce.z1&&(le="pool");{const xe=O>68?k1:M1,T=xe[0]-B,Q=xe[1]-O,ne=Math.hypot(T,Q);le==="back"&&ne<30&&(T*W[0]+Q*W[1])/ne>.55&&L>2.5&&(le="pool")}const re=vt(ct[0],B,O,.6)||vt(ct[1],B,O,.8)||vt(ct[3],B,O,.8);re&&(le="back");const ce=aa(B,O)?g1([...Object.values(n).map(xe=>xe.idx),G0,J0,r,Ao]):void 0,Me={p:M,q:G,d:Z,n:W,len:L,H:_,kind:le};let we=.2;{const xe=(M[0]+G[0])/2,T=(M[1]+G[1])/2;for(;we<8&&Kt(xe-W[0]*we,T-W[1]*we,N);)we+=.2}if(le==="back"&&!re&&fe===ee[0]&&L>2.4){const xe=(M[0]+G[0])/2+W[0]*1.6,T=(M[1]+G[1])/2+W[1]*1.6;let ne=xe>K0.x0-12&&xe<K0.x1+12&&T>K0.z0-12&&T<K0.z1+12&&!Pn(p,xe,T);for(const ze of ct)vt(ze,xe,T,.6)&&(ne=!1);ne&&xi(n,Me,Ye(p0("b"+M[0].toFixed(2)+","+M[1].toFixed(2))))}if(le==="lane"||le==="pool"){const xe=Ye(p0(M[0].toFixed(2)+","+M[1].toFixed(2)));Si(n,Me,xe,r),xe()<.35&&L>2&&h.push({p:M,q:G,n:W,top:Math.min(_,3.2)})}S<0||fe!==ee[0]||(U||le==="lane"||le==="pool"?L>.8&&zo(n,Me,we/2-.05):L>.3&&Mi(n,Me)),ce==null||ce()}if(U&&Math.abs(To(N))>28&&Kt(H,J,N)){const fe=Ye(p0("ch"+H.toFixed(1))),S=H+(fe()-.5)*1.5,M=J+(fe()-.5)*1.5;Kt(S,M,N)&&bi(n,S,M,_-.1,1.7+fe()*.5)}try{n.painted.horizontal(ee[0],_,!0,void 0,ee.slice(1))}catch{}}const v=Be,m=6.15,w=mt;n.painted.horizontal(_t(v,0,w,-Ae-.26,Ae+.26),so,!1),Pe(n.stucco,v,0,w,-Ae-.3,Ae+.3,so,m);const{risers:g,rampLength:b,rampAcross:k}=xt.level;Pe(n.terra,v,g[2]+.04,w,-Ae,k[0],0,Ee-.001),Pe(n.terra,v,xt.level.rampLength,w,k[0],Ae,0,Ee-.001),Pe(n.terra,v,Qe.a0,Qe.a1,-Qe.hw,Qe.hw,0,Ee-.001);const z=Ee/g.length;for(let D=0;D<2;D++){const N=g[D];Pe(n.painted,v,N,g[D+1],-Ae,k[0],0,(D+1)*z-.03),Pe(n.terra,v,N+.04,g[D+1],-Ae,k[0],(D+1)*z-.03,(D+1)*z),Pe(n.painted,v,N,N+.04,-Ae,k[0],(D+1)*z-.03,(D+1)*z+.004)}Pe(n.painted,v,g[2],g[2]+.04,-Ae,k[0],0,Ee+.004);{const D=k[0],N=Ae,H=ie(v,0,D),J=ie(v,0,N),_=ie(v,b,D),U=ie(v,b,N);n.rubber.quad([H[0],.005,H[1]],[J[0],.005,J[1]],[U[0],Ee,U[1]],[_[0],Ee,_[1]]),n.painted.quad([H[0],0,H[1]],[_[0],0,_[1]],[_[0],Ee,_[1]],[H[0],.005,H[1]])}const x=[];x.push(T0(v,-.3,Ae+.3,0,m,Ae-.05,1.72,.3)),x.push(T0(v,w-.3,Ae+.3,Ee-.01,m,1.15,Ee+1.42,.32));for(const[D,N]of[[w-.36,w-.3],[w+.02,w+.08]])for(const H of[-1,1])Pe(n.painted,v,D,N,H*1.15,H*Ae,Ee+1.37,Ee+1.45);for(const D of[-1,1])Pe(n.painted,v,w-.36,w+.08,D*1.15-.04,D*1.15+.04,Ee+1.37,Ee+1.45);for(const D of[-1,1])Pe(n.painted,v,-.36,-.28,D*(Ae-.05),D*(Ae+.3),1.67,1.75);const y=Qe;Pe(n.stucco,v,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4),Pe(n.stucco,v,y.a0,y.a1+.3,y.hw,y.hw+.3,0,3.4);const P=d0.opening/2+d0.pierWidth/2,q=Ee+d0.height,R=y.a1;for(const D of[-P,0,P]){const N=d0.pierWidth/2;Pe(n.painted,v,R-.13,R+.13,D-N,D+N,Ee,q),Pe(n.painted,v,R-.17,R+.17,D-N-.04,D+N+.04,q-.12,q)}Pe(n.painted,v,R-.14,R+.14,-y.hw,y.hw,q,q+d0.headHeight);for(const D of[-1,1]){const N=D*P/2,H=(P-d0.pierWidth)/2;for(let J=-4;J<=4;J++){const _=N+J*(H-.02)/4;Pe(n.ironG,v,R-.02,R+.02,_-.011,_+.011,Ee+.04,q-.08)}for(const J of[.05,.95,1.84,2.05])Pe(n.ironG,v,R-.034,R+.034,N-H,N+H,Ee+J,Ee+J+.045)}const I=it,$=Ee+2.25;for(const D of[-1,1]){Pe(n.stucco,v,I.a0,I.a1+.3,D*I.hw,D*(I.hw+.3),0,$),Pe(n.painted,v,I.a0,I.a1+.3,D*(I.hw-.04),D*(I.hw+.34),$,$+.07),Pe(n.painted,v,I.a0+.3,I.a1-.3,D*I.path,D*(I.path+.1),Ee,Ee+.16);const N=ie(v,D>0?I.a0+.4:I.a1-.4,D*I.hw),H=ie(v,D>0?I.a1-.4:I.a0+.4,D*I.hw);h.push({p:N,q:H,n:[-v.cx*D,-v.cz*D],top:$+.05});for(let J=I.a0+.6;J<I.a1-.4;J+=.6){const[_,U]=ie(v,J,D*(I.path+I.hw)/2+D*.05);d.push({x:_,z:U,nx:v.cx*D,nz:v.cz*D,width:I.hw-I.path-.12,lane:"garden",s:J})}}Pe(n.terra,v,I.a0,I.a1+.3,-1.7,I.hw,0,Ee-.001),Pe(n.painted,v,I.a1,I.a1+.2,-1.7,I.hw,Ee,$),h.push({p:ie(v,y.a0+.2,y.hw),q:ie(v,y.a1-.2,y.hw),n:[-v.cx,-v.cz],top:3.4}),h.push({p:ie(v,y.a1-.2,-y.hw),q:ie(v,y.a0+.2,-y.hw),n:[v.cx,v.cz],top:3.4});const ue=[],de=(D,N,H,J)=>{const[_,U]=ie(v,D,N);ue.push(new v1(J,14,10).translate(_,Ee+H,U))};for(const{side:D,along:N,width:H,height:J,bays:_}of B1){const U=(A,L,Z,W,Y,V,he)=>Pe(A,v,L,Z,D*Ae-Math.max(D*W,D*Y),D*Ae-Math.min(D*W,D*Y),Ee+V,Ee+he),ee=N-H/2,fe=N+H/2,S=6.55,M=V0/2,G=_[0]-M,j=_[1]+M;for(const[A,L]of[[0,G],[_[0]+M,ee-.1],[fe+.1,_[1]-M],[j,S-.44],[S+.44,w]])U(n.painted,A,L,-Io-.06,0,-Ee,2.65);U(n.painted,G,j,-.025,.016,-.04,Co),U(n.painted,ee-.1,fe+.1,-.3,0,J+.08,2.65),n.painted.horizontal(_t(v,ee-.1,fe+.1,D*Ae,D*(Ae+.27)),Ee+J+.08,!1),U(n.terra,ee-.1,fe+.1,-.26,-.025,0,Co);for(const A of _){const L=A-M,Z=A+M,W=Io,Y=Co;U(n.terra,L,Z,-W-.04,-.025,0,Y);const V=new _0;V.moveTo(-M,2.1),V.quadraticCurveTo(0,2.32,M,2.1),V.lineTo(M,2.65),V.lineTo(-M,2.65),V.closePath();const he=new eo(V,{depth:W+.05,bevelEnabled:!1,curveSegments:18}),[B,O]=ie(v,A,D*Ae+Math.min(D,0)*(W+.05));he.applyMatrix4(new Lt().makeBasis(new X(v.ax,0,v.az),new X(0,1,0),new X(v.cx,0,v.cz)).setPosition(B,Ee,O));const le=new _e(he,e.painted);le.castShadow=le.receiveShadow=!0,t.add(le);const re=(oe,ce,Me,we,xe,T,Q)=>U(oe,A+ce,A+Me,we-W,xe-W,Y+T,Y+Q);re(n.timberDark,-M,M,-.07,-.015,0,2.14),re(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])re(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),re(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])re(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const ce=-.33+oe*.11;re(n.timberDark,ce,ce+.106,.008,.017,.1,1.9)}re(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])re(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),re(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);de(A-.32,D*(Ae+W-.05),Y+.86,.034),U(n.painted,A-.37,A+.37,-.82,-.14,Y,Y+.004);for(let oe=0;oe<9;oe++){const ce=A-.32+.08*oe;U(n.ceramic,ce-.026,ce+.026,-.207,-.155,Y+.004,Y+.006)}for(const oe of[-1,1])for(let ce=0;ce<7;ce++){const Me=A+oe*.327,we=-.28-ce*.08;U(n.ceramic,Me-.026,Me+.026,we,we+.05,Y+.004,Y+.006)}U(n.coir,A-.29,A+.29,-.81,-.22,Y+.004,Y+.019),U(n.painted,L,L+.022,-.46,-.38,1.16,1.25)}U(n.timberDark,ee-.1,fe+.1,-.25,-.19,0,J+.08);for(const A of[ee,N]){const L=A+H/2;U(n.timberDark,A+.004,L-.004,-.19,-.16,.02,J);for(const[Z,W]of[[.12,.79],[.9,J-.1]]){for(const[Y,V]of[[0,.134],[.017,.126]]){const he=A+.06+Y,B=L-.06-Y,O=Z+Y,le=W-Y;for(const re of[he,B-.017])U(n.timberDark,re,re+.017,-.16,-V,O,le);for(const re of[O,le-.017])U(n.timberDark,he+.017,B-.017,-.16,-V,re,re+.017)}U(n.timber,A+.1,L-.1,-.151,-.144,Z+.04,W-.04)}}for(const A of[-.055,.055])de(N+A,D*(Ae+.132),.85,.03);U(n.painted,S-.44,S+.44,-.3,0,0,.97),U(n.painted,S-.44,S+.44,-.3,0,2.08,2.65),U(n.terra,S-.46,S+.46,-.25,.065,.96,1),U(n.timberDark,S-.44,S+.44,-.25,-.17,1,2.08),yt(n,U,S-.44,S,1,2.08,-.16),yt(n,U,S,S+.44,1,2.08,-.16),U(n.ceramic,ee-.245,ee-.115,0,.016,1.53,1.66),U(n.painted,5.58,5.9,0,.012,.17,.38);for(let A=0;A<5;A++)U(n.painted,5.62,5.86,.012,.025,.21+A*.03,.223+A*.03)}const se=new _e(N0(ue),e.brass);se.name="elena-brass-knobs",t.add(se);const te=xt.signs[0],[ve,C]=ie(v,Math.min(te.along,b-te.width/2-.05),Ae);i.push({x:ve,z:C,y:Ee+te.up,nx:-v.cx,nz:-v.cz,text:te.text.join(" "),w:te.width});const F=xt.hatch;Pe(n.painted,v,F.along-F.width/2,F.along+F.width/2,Ae-.025,Ae,F.up-F.height/2,F.up+F.height/2);for(const D of[xt.lantern.along,6.95])f1(n,v,D,so);{const D=ie(v,-.3,Ae+.3),N=ie(v,-.3,-Ae-.3),H=N[0]-D[0],J=N[1]-D[1],_=Math.hypot(H,J),U=[H/_,J/_];zo(n,{p:D,d:U,n:[U[1],-U[0]],len:_,H:m})}{const D=Xt.gateway,N=D.opening[1],H=D.thickness/2,J=new _0;J.moveTo(-N-.16,0),J.lineTo(-N,0),J.lineTo(-N,D.archSpring),J.absellipse(0,D.archSpring,N,D.archCrown-D.archSpring,Math.PI,0,!0,0),J.lineTo(N,0),J.lineTo(N+.16,0),J.lineTo(N+.16,D.top-.13),J.quadraticCurveTo(0,D.top+.13,-N-.16,D.top-.13);const _=new eo(J,{depth:D.thickness,bevelEnabled:!1,curveSegments:24});_.rotateY(Math.atan2(nt.ax,nt.az));const[U,ee]=ie(nt,-H,0);_.translate(U,0,ee),x.push(_);const fe=new _0,S=D.top-.13;fe.moveTo(-.98,S-.02),fe.quadraticCurveTo(0,S+.27,.98,S-.02),fe.lineTo(.98,S+.065),fe.quadraticCurveTo(0,S+.355,-.98,S+.065);const M=new eo(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[G,j]=ie(nt,-.21,0);M.rotateY(Math.atan2(nt.ax,nt.az)).translate(G,0,j),x.push(M);for(const[B,O,le]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const re=le/2;Pe(n.ironB,nt,B-re,B+re,O-re,O+re,0,.004),Pe(n.rubber,nt,B-re+.011,B+re-.011,O-re+.011,O+re-.011,.004,.007),Pe(n.ironB,nt,B-.016,B+.016,O-.04,O+.04,.007,.009)}for(const B of D.points){const O=Ue(nt,B[0],B[1])[1],le=Math.sign(O),re=(ne,ze,Le,He,kt,zt,Et)=>Pe(ne,nt,ze,Le,Math.min(He*le,kt*le),Math.max(He*le,kt*le),zt,Et);re(n.stucco,-H,H,N+.15,Math.abs(O),0,D.height),re(n.painted,-H-.025,H+.025,N+.14,Math.abs(O),1.99,2.06);for(let ne=0;ne<=8;ne++){const ze=-.9+.091*ne,Le=ne===0||ne===8?.018:.009;re(n.ironG,ze-Le,ze+Le,N-.044,N-.016,.045,1.99)}for(const ne of[.045,.26,1.01,1.78,1.96])re(n.ironG,-.92,-.15,N-.05,N,ne,ne+.032);for(const ne of[.23,1.54])re(n.ironB,-.22,-.1,N-.06,N+.04,ne,ne+.07);const oe=le>0?1.36:1.15;re(n.painted,.13,8.75,oe,oe+.18,0,le>0?2.78:1.88),re(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const ce=le>0?2.55:1.02,Me=le>0?1.62:1.07;re(n.timberDark,ce,ce+Me,oe-.03,oe,.62,2.02);for(let ne=0;ne<28;ne++)re(n.timber,ce,ce+Me,oe-.045,oe-.03,.63+ne*.049,.67+ne*.049);re(n.painted,ce-.065,ce+Me+.065,oe-.22,oe,.51,.6),re(n.terra,ce-.08,ce+Me+.08,oe-.24,oe,.6,.635);for(let ne=0;ne<=12;ne++){const ze=ce+Me*ne/12;re(n.ironG,ze-.011,ze+.011,oe-.212,oe-.19,.63,2.07)}for(const ne of[.7,1.46,2.04]){re(n.ironG,ce,ce+Me,oe-.22,oe-.18,ne,ne+.028);for(const ze of[ce,ce+Me])re(n.ironG,ze-.012,ze+.012,oe-.2,oe,ne,ne+.028)}for(const ne of[1.3,2.2,4.7,5.6,6.5,7.4])re(n.painted,ne-.4,ne+.4,.79,oe,0,.31),re(n.coir,ne-.36,ne+.36,.84,oe-.05,.31,.32);const[we,xe]=ie(nt,.16,le*1.01),[T,Q]=ie(nt,.16,le*2.38);h.push({p:[we,xe],q:[T,Q],n:[-nt.ax,-nt.az],top:2.42,base:1.65})}const A=d1.walls.find(B=>B.id==="elena-north-corner-patio-wall");for(let B=0;B<2;B++){const O=A.points[B],le=A.points[B+1],re=Math.hypot(le[0]-O[0],le[1]-O[1]),oe=[(le[0]-O[0])/re,(le[1]-O[1])/re],ce=[oe[1],-oe[0]],Me={p:O,d:oe,n:ce,H:A.height},we=k0(Me);we(n.stucco,B===1?.012:-.12,re,-A.thickness,0,0,A.height),we(n.painted,-.14,re+.14,-A.thickness-.03,.04,A.height,A.height+.065);const xe=(T,Q=0)=>[O[0]+T*oe[0]+Q*ce[0],O[1]+T*oe[1]+Q*ce[1]];if(B)ps(n,we,ho.lamp.at,ho.lamp.y-.33,r,Me);else{const{centre:T,y:Q,tileW:ne,words:ze,gap:Le}=ho.sign,[He,kt]=xe(T-.04);i.push({x:He,z:kt,y:Q,nx:ce[0],nz:ce[1],text:ze.join(" "),w:ze.join("").length*ne+2*Le});const zt=A.doors[0],Et=Math.hypot(zt.at[0]-O[0],zt.at[1]-O[1]);for(let h0=0;h0<10;h0++){const B0=Et+zt.width*(h0/10-.5);we(n.timberDark,B0,B0+zt.width/10-.003,0,.046,0,zt.height)}we(n.ironB,Et-.07,Et-.035,.04,.1,1.07,1.14)}for(const T of ho.climbers.filter(Q=>Q.segment===B))h.push({p:xe(T.from),q:xe(T.to),n:ce,top:T.base+T.height-.17,base:T.base,stemAt:B===0?.36:void 0})}const L=At.doorWidth/2;Pe(n.painted,l,-2.5/2,At.wallWidth/2,-.09,.09,0,At.wallHeight+At.rise);for(const B of At.steps){Pe(n.painted,l,-B.width/2,B.width/2,B.front,B.back,0,B.top-.02);for(let O=0;O<6;O++){const le=B.width*(O/6-.5);Pe(n.terra,l,le,le+B.width/6-.004,B.front,B.back-.004,B.top-.02,B.top)}}for(let B=0;B<9;B++){const O=L*(2*B/9-1);Pe(n.timberDark,l,O,O+2*L/9-.003,-.115,-.086,At.rise,At.rise+At.doorHeight)}for(const B of[-L-At.frame.width,L])Pe(n.painted,l,B,B+At.frame.width,-.15,.1,0,2.36);Pe(n.painted,l,-.55,.55,-.19,.14,2.35,2.425),Pe(n.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const Z=d1.walls.find(B=>B.id==="cervantes-north-garden-wall-west"),[W,Y]=Z.points,V=at(Y,[W[0]-Y[0],W[1]-Y[1]]),he=Math.hypot(W[0]-Y[0],W[1]-Y[1]);Pe(n.painted,V,0,he,-.11,.11,0,Z.height+qe),Pe(n.painted,V,0,he,-.14,.14,Z.height+qe,Z.height+qe+.065);for(const B of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:ie(V,B,-.13),q:ie(V,B+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const B of[-.535,-.175])Pe(n.ironB,tt,-1.015,-.665,B-.175,B+.175,0,.004),Pe(o,tt,-1.004,-.676,B-.164,B+.164,.004,.006);u0.forEach((B,O)=>{const le=qe*(O+1)/u0.length;Pe(n.painted,tt,B,u0[O+1]??ut,.02,.78,0,le-.005),Pe(o,tt,B-.016,B+.095,.01,.78,le-.043,le+.004)})}fi(n,e,t,i,h);const ae=Je,pe=6.05;Pe(n.stucco,ae,Pt,lt,-Ne-.3,-Ne,0,pe),Pe(n.stucco,ae,Pt,lt,Ne,Ne+.3,0,pe),Pe(n.painted,ae,Pt,lt,-Ne,Ne,Rt,Rt+.25),Pe(n.stucco,ae,Pt,lt,-Ne-.3,Ne+.3,pe-.2,pe),n.soffit.horizontal(_t(ae,Pt,lt,-Ne,Ne),Rt,!1),x.push(T0(ae,Pt-.3,Ne+.3,0,pe,Ne-.1,qe+1.48,.3)),x.push(T0(ae,lt-.3,Ne+.3,0,pe,1.1,qe+1.73,.3));{const[D,N]=ie(ae,3.4,0);f1(n,ae,3.4,Rt),a.push({x:D,y:Rt-.39,z:N}),r.push({x:D,y:Rt-.39,z:N,hanging:!0});const H=ie(ae,Pt-.3,-Ne-.3),J=ie(ae,Pt-.3,Ne+.3),_=J[0]-H[0],U=J[1]-H[1],ee=Math.hypot(_,U),fe=[_/ee,U/ee];zo(n,{p:H,d:fe,n:[fe[1],-fe[0]],len:ee,H:pe});const S=ie(ae,1.68,Ne-.01);i.push({x:S[0],y:qe+1.74,z:S[1],nx:-ae.cx,nz:-ae.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M of[-1,1]){const G=(j,A,L,Z,W,Y,V)=>Pe(j,ae,A,L,M*Ne-Math.max(M*Z,M*W),M*Ne-Math.min(M*Z,M*W),qe+Y,qe+V);G(n.painted,Pt,7.1,0,.045,0,.14),G(n.timberDark,2.24,3.96,0,.084,0,2.3),G(n.painted,2.18,4.02,0,.26,0,.095),G(n.terra,2.23,3.97,.08,.24,.095,.11);for(const j of[2.33,3.11]){G(n.timber,j,j+.76,.084,.11,.11,2.22);for(const[A,L]of[[.2,.86],[.97,2.13]])G(n.timberDark,j+.08,j+.68,.11,.132,A,L),G(n.timber,j+.11,j+.65,.132,.145,A+.035,L-.035)}for(const j of[3.02,3.16])G(n.ironB,j,j+.034,.11,.19,.92,.98);G(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let j=0;j<18;j++)G(n.timber,5.16,5.88,.035,.056,1.04+.055*j,1.08+.055*j);G(n.terra,5.08,5.96,0,.13,.96,1)}}{const D=It.find(j=>j.id==="miguel-inner"),N=D.pts[D.pts.length-2],H=D.pts[D.pts.length-1],J=at(N,[H[0]-N[0],H[1]-N[1]]),_=Math.hypot(H[0]-N[0],H[1]-N[1]);x.push(T0(J,_-.6,2.6,0,3.6,.85,qe+2,.35));for(const j of[-1,1]){const A=(W,Y,V,he,B,O,le)=>Pe(W,Xe,Y,V,j>0?he:-B,j>0?B:-he,qe+O,qe+le);A(n.painted,-.36,wt-.94,1.27,1.55,0,3.4),A(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const W of[1.14,1.85]){for(const[Y,V]of[[.12,.84],[.95,2.15]])A(n.timber,W,W+.65,1.18,1.2,Y,V);A(n.ironB,W+.53,W+.58,1.13,1.19,.89,.95)}A(n.painted,1.03,2.63,1.03,1.265,0,.08);const L=ie(Xe,wt-1,j*.54),Z=ie(Xe,wt-1,j*1.7);h.push({p:L,q:Z,n:[-Xe.ax,-Xe.az],top:3.28,base:2.48})}n.soffit.horizontal(_t(Xe,-.35,wt,-1.27,1.27),Rt,!1),Pe(n.painted,Xe,-.35,wt,-1.4,1.4,Rt,Rt+.24);for(const j of[2.55,7.35])f1(n,Xe,j,Rt);for(const j of[-1,1]){const A=1.27*j,L=Math.min(A,A-j*.05),Z=Math.max(A,A-j*.05);Pe(n.timberDark,Xe,6.35,7.26,L,Z,qe,qe+2.14);for(let W=0;W<3;W++)Pe(n.timber,Xe,6.43,7.18,L-.02,Z+.02,qe+.16+W*.63,qe+.71+W*.63)}x.push(T0(Xe,wt-1.18,1.55,0,4,1.05,qe+1.68,.24));const U=ie(J,_-.6,2.6),ee=ie(J,_-.6,-2.6),fe=ee[0]-U[0],S=ee[1]-U[1],M=Math.hypot(fe,S),G=[fe/M,S/M];zo(n,{p:U,d:G,n:[G[1],-G[0]],len:M,H:3.6})}const De=(D,N)=>{const[H,J]=Ue(tt,D,N);return H>-.95&&H<4.3&&J<0},Se=(D,N)=>Pn(p,D,N),Te=(D,N)=>vt(ct[1],D,N,.35)||vt(ct[2],D,N,.35)||vt(ct[3],D,N,.35)||vt(ct[0],D,N,.1);for(const D of It){let N=0;for(let H=0;H+1<D.pts.length;H++){const J=D.pts[H],_=D.pts[H+1],U=Math.hypot(_[0]-J[0],_[1]-J[1]),ee=[(_[0]-J[0])/U,(_[1]-J[1])/U];for(const fe of[-1,1]){const S=[-ee[1]*fe,ee[0]*fe],M=.3;let G=null,j=null;const A=Z=>{if(G===null)return;const W=G,Y=Z,V=J[0]+ee[0]*((W+Y)/2)+S[0]*(D.hw+.06),he=J[1]+ee[1]*((W+Y)/2)+S[1]*(D.hw+.06),B=ts(V,he);if(D.id==="cervantes"&&fe>0&&(H===2||H===1&&W>U-1.3)){G=null;return}if(D.id==="cervantes"&&H===2){const O=(re,oe,ce)=>[J[0]+ee[0]*re+S[0]*oe,ce,J[1]+ee[1]*re+S[1]*oe],le=[W,...W<ut&&Y>ut?[ut]:[],Y];for(let re=1;re<le.length;re++){const oe=le[re-1],ce=le[re],Me=.18+qe*Math.min(1,oe/ut),we=.18+qe*Math.min(1,ce/ut),xe=fe>0?.75:.87,T=1.62-xe;n.painted.quad(O(oe,xe,Me),O(oe,T,Me),O(ce,T,we),O(ce,xe,we)),n.painted.quad(O(oe,xe,0),O(oe,xe,Me),O(ce,xe,we),O(ce,xe,0)),n.painted.quad(O(ce,T,0),O(ce,T,we),O(oe,T,Me),O(oe,T,0))}G=null;return}n.painted.obox(V,he,ee[0],ee[1],Y-W,.12,0,B+.2),G=null},L=Z=>{if(j===null)return;const W=j,Y=Z;if(Y-W>.5){const V=D.front+.13,he=J[0]+ee[0]*((W+Y)/2)+S[0]*V,B=J[1]+ee[1]*((W+Y)/2)+S[1]*V,O=D.id==="cervantes"&&m1(he,B)?g1([n.stucco.idx,n.painted.idx]):void 0,le=1.85;n.stucco.obox(he,B,ee[0],ee[1],Y-W,.26,-.02,le),n.painted.obox(he,B,ee[0],ee[1],Y-W+.02,.32,le,le+.06),n.painted.obox(he,B,ee[0],ee[1],Y-W,.2,le+.06,le+.12),O==null||O();const re=[J[0]+ee[0]*W+S[0]*D.front,J[1]+ee[1]*W+S[1]*D.front],oe=[J[0]+ee[0]*Y+S[0]*D.front,J[1]+ee[1]*Y+S[1]*D.front];h.push({p:re,q:oe,n:[-S[0],-S[1]],top:le+.1})}j=null};for(let Z=0;Z<U;Z+=M){const W=Z+M/2,Y=J[0]+ee[0]*W+S[0]*(D.hw+.06),V=J[1]+ee[1]*W+S[1]*(D.hw+.06);let he=!Se(Y,V)&&!Te(Y,V);for(const He of It)He!==D&&f0(He,Y,V).d<He.hw+.1&&(he=!1);for(const He of ct)vt(He,Y,V,.05)&&(he=!1);Y>Ce.x0&&Y<Ce.x1&&V>Ce.z0&&V<Ce.z1&&(he=!1);const B=D.id==="pool-link"||D.id==="elena-north"&&W<Zn+8.8,O=D.id==="cervantes"&&fe>0&&Math.abs(Ue(l,Y,V)[0])<.72,le=D===Jn||D===U1&&(H>0||W>29.6||W<(fe>0?18.6:10)),re=D.id==="cervantes"&&fe<0&&De(Y,V);(O||B||le||re)&&(he=!1);const oe=D.id==="cervantes"&&m1(Y,V);he&&!oe&&G===null&&(G=Z),(!he||oe)&&A(Z);const ce=J[0]+ee[0]*W+S[0]*(D.front+.15),Me=J[1]+ee[1]*W+S[1]*(D.front+.15);let we=!Se(ce,Me)&&!Te(ce,Me)&&!C1(ce,Me,.3);for(const He of It)He!==D&&f0(He,ce,Me).d<He.front+.05&&(we=!1);Math.hypot(ce+145.08,Me-52.69)<3.3&&(we=!1),(le||re||B||D.id==="elena-north"&&fe>0&&W>33||D.id==="cervantes"&&fe>0&&N+W>12.5)&&(we=!1),we&&j===null&&(j=Z),we||L(Z);const xe=(D.hw+.15+D.front)/2,T=J[0]+ee[0]*W+S[0]*xe,Q=J[1]+ee[1]*W+S[1]*xe,[ne,ze]=Ue(tt,T,Q);!(ne>-.8&&ne<4.2&&ze<-.7&&ze>-3)&&he&&!Se(T,Q)&&!C1(T,Q,.1)&&Math.round(W/M)%2===0&&d.push({x:T,z:Q,nx:S[0],nz:S[1],width:D.front-D.hw-.2,lane:D.id,s:N+W})}A(U),L(U)}N+=U}}n.painted.obox((Ce.x0+Ce.x1)/2,Ce.z1+.1,1,0,Ce.x1-Ce.x0,.2,0,.5);const ge=(D,N,H=!0,J="")=>{if(!D.vertexCount)return;const _=new _e(D.build(),N);_.castShadow=H,_.receiveShadow=!0,_.name=J,t.add(_)};ge(s,rs(),!0,"eva-whitewash"),ge(n.stucco,e.stucco,!0,"stucco"),ge(n.painted,e.painted,!0,"painted"),ge(n.glass,e.glass,!1,"glass"),ge(n.timber,e.timber,!0,"timber"),ge(n.timberDark,e.timberDark,!0,"timberDark"),ge(n.ironG,e.ironGreen,!0,"ironG"),ge(n.ironB,e.ironBlack,!0,"ironB"),ge(n.terra,e.terracotta,!0,"terra"),ge(n.eaveClay,e.pot,!0,"eave-course"),ge(n.roof,e.roof,!0,"roof"),ge(n.soffit,e.painted,!1,"soffit"),ge(n.lantern,e.lanternPane,!1,"lantern"),ge(n.pane,e.lanternPane,!1,"lantern-panes");{const D=new v1(.032,12,8);for(const N of a){const H=new _e(D,e.bulb);H.position.set(N.x,N.y,N.z),H.scale.set(1,1.35,1),t.add(H)}}if(G0.length){const D=new _e(N0(G0),e.ironBlack);D.castShadow=!0,D.receiveShadow=!0,D.name="lantern-iron",t.add(D)}if(J0.length){const D=new _e(N0(J0),e.terracotta);D.castShadow=!0,D.receiveShadow=!0,D.name="tile-mouths",t.add(D)}ge(o,e.junctionStone,!0,"elena-inserts"),ge(n.ceramic,e.ceramicBlue,!1,"ceramic"),ge(n.awning,e.awning,!0,"awnings"),ge(n.shutterG,e.timberGreen,!0,"shutters-green"),ge(n.coir,e.coir,!1,"doormats"),ge(n.hose,e.hose,!0,"hose"),ge(n.rubber,e.rubber,!1,"rubber");for(const[D,N]of x.entries()){const H=new _e(N,D<2?e.painted:e.stucco);H.castShadow=!0,H.receiveShadow=!0,t.add(H)}{const[D,N]=ie(Be,mt/2,0),[H,J]=ie(Je,lt/2,0),_=ee=>Math.min(Math.hypot(ee[0]-D,ee[1]-N),Math.hypot(ee[0]-H,ee[1]-J)),U=Ao.slice().sort((ee,fe)=>_(ee)-_(fe)).slice(0,24);ke.uStains.value.forEach((ee,fe)=>U[fe]?ee.set(U[fe][0],U[fe][1],U[fe][2],U[fe][3]):ee.set(0,0,0,0))}return{group:t,masses:p,lanterns:r,climbers:h,beds:d,signs:i,bulbs:a}}function zi(){return{stucco:pn(),stuccoWarm:pn(new ye(1,.97,.92),"stuccoWarm"),painted:zr(),glass:Er(),timber:bo(new ye(.3,.15,.07),"timber"),timberDark:bo(new ye(.16,.085,.045),"timberDark"),timberBench:bo(new ye(.11,.07,.045),"timberBench"),ironGreen:P1(new ye(.035,.085,.055),"ironGreen"),ironBlack:P1(new ye(.018,.018,.02),"ironBlack"),terracotta:Dr(),rubber:Tr(),roof:Cr(),leaves:s1("leaves",.72),bracts:s1("bracts",.6),fronds:s1("fronds",.5),bark:vn(),palmBark:vn(new ye(.24,.19,.13),"palmbark"),pot:qr(),ceramicBlue:Fo(null,new ye(.55,.62,.78),"ceramicBlue"),ceramicWhite:Fo(null,new ye(.8,.8,.76),"ceramicWhite"),coping:Rr(),steel:_r(),poolTile:Lr(),awning:Ar(),lantern:mn(7),lanternPane:jr(),bulb:mn(55),foliageCore:Ir(),brass:Gr(),lawnLime:Fe({key:"elena-rim",surface:`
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
}`}),junctionStone:Fe({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Fe({key:"elena-turf",uniforms:{uPoolPlan:{value:Kn()}},surface:`
${Xn}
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
}`}),cushion:P0(new ye(.72,.68,.6),"cushion"),lounger:P0(new ye(.75,.74,.72),"loungerframe"),lifeRing:P0(new ye(.75,.12,.06),"lifering"),lifeRingWhite:P0(new ye(.8,.8,.78),"liferingw"),soil:P0(new ye(.12,.08,.05),"soil"),timberGreen:bo(new ye(.035,.11,.06),"timberGreen"),coir:Wr(),hose:P0(new ye(.03,.22,.06),"hose"),soilMound:Nr()}}function Pi(e,o,t){const{water:s,id:n}=o,a=new Re,r=new Re,h=new Re;h.horizontal(s,mr);const d=s.map(([i,u],c)=>{const[p,f]=s[(c+s.length-1)%s.length],[v,m]=s[(c+1)%s.length],w=Math.hypot(m-f,v-p);return(g,b)=>[i+(m-f)*g/w,b,u-(v-p)*g/w]});let l=0;for(let i=0;i<s.length;i++){const u=(i+1)%s.length,c=d[i],p=d[u],f=l+Math.hypot(s[i][0]-s[u][0],s[i][1]-s[u][1]);r.quadUV(c(0,-.4),p(0,-.4),p(0,0),c(0,0),[l,-.4],[f,-.4],[f,0],[l,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let m=1;m<v.length;m++){const w=v[m-1],g=v[m];a.quadUV(c(...w),p(...w),p(...g),c(...g),[l,0],[f,0],[f,.03],[l,.03])}l=f}for(const[i,u,c]of[[r,t.poolTile,"mosaic"],[a,t.coping,"coping"],[h,Fr(o),"water"]]){const p=new _e(i.build(),u);p.name=n+"-"+c,p.receiveShadow=!0,p.castShadow=c==="coping",e.add(p)}}function Di(e,o){const t=new Mt;t.name="pool-gardens";const s=[];for(const c of o)Pi(t,c,e);const n=[],a=(c,p=.022)=>{const f=new Ns(c.map(v=>new X(...v)));n.push(new Us(f,c.length*7,p,10,!1))},r=(c,p)=>{n.push(new Gt(.055,.07,.028,16).translate(c,.014,p))};function h(c,p,f){const[v,m]=f,w=p[0]-c[0],g=p[1]-c[1],b=Math.hypot(w,g);for(const k of[-1,1]){const[z,x]=k<0?c:p,y=v+w*k/2,P=m+g*k/2;r(z,x),a([[z,0,x],[z,.59,x],[(z+y)/2,.79,(x+P)/2],[y,.56,P],[y,-.96,P]]),s.push({x:z,z:x,r:.09})}for(const k of[-.12,-.44,-.76])n.push(new to(b,.028,.1).rotateY(-Math.atan2(g,w)).translate(v,k,m))}for(const c of o)for(const p of c.ladders??[])h(...p);for(const{steps:c}of o){if(!c)continue;const{start:[p,f],forward:[v,m]}=c;for(const w of[-.35,.35]){const g=(k,z)=>[p+k*v-w*m,z,f+k*m+w*v],b=g(-.35,0);r(b[0],b[2]),a([b,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),s.push({x:b[0],z:b[2],r:.08})}}for(const[c,p]of o.flatMap(f=>f.showers??[]))r(c,p),a([[c,0,p],[c,1.8,p],[c-.03,1.99,p],[c-.19,2.13,p],[c-.33,2.13,p],[c-.36,2.09,p]],.024),n.push(new Gt(.031,.068,.046,20).translate(c-.36,2.07,p)),n.push(new Gt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,p)),s.push({x:c,z:p,r:.07});const d=[],l=[];for(const[c,p]of o.flatMap(f=>f.covers??[]))d.push(new Gt(.14,.14,.008,48).translate(c,.004,p)),l.push(new Gt(.012,.012,.003,12).translate(c+.08,.009,p));for(const[c,p]of o.flatMap(f=>f.drains??[])){const f=new Re;f.box(c-.19,0,p-.19,c+.19,.006,p+.19),d.push(f.build()),l.push(new Gt(.15,.15,.006,48).translate(c,.009,p));for(const v of[.054,.079,.104,.129])n.push(new fo(v,.004,6,48).rotateX(Math.PI/2).translate(c,.013,p));for(let v=0;v<4;v++)n.push(new to(.27,.005,.008).rotateY(v*Math.PI/4).translate(c,.014,p));n.push(new Gt(.042,.042,.01,24).translate(c,.015,p))}for(const[c,p]of[[d,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const f=new _e(N0(c),p);f.receiveShadow=!0,t.add(f)}const i=[],u=[];for(const{centre:c,rings:p}of o)for(const[f,v]of p??[]){const m=Math.atan2(c[0]-f,c[1]-v);r(f,v),n.push(new Gt(.025,.031,1.23,12).translate(f,.615,v));const w=g=>g.translate(0,0,.104).rotateY(m).translate(f,.92,v);n.push(new to(.042,.04,.21).rotateY(m).translate(f+.08*Math.sin(m),1.135,v+.08*Math.cos(m))),i.push(w(new fo(.287,.064,14,56)));for(let g=0;g<4;g++)u.push(w(new fo(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),u.push(w(new fo(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));s.push({x:f,z:v,r:.13})}for(const[c,p]of[[n,e.steel],[i,e.lifeRing],[u,e.lifeRingWhite]]){if(!c.length)continue;const f=new _e(N0(c),p);f.castShadow=f.receiveShadow=!0,t.add(f)}return{group:t,obstacles:s}}function Ti(e){const{group:o,obstacles:t}=Di(e,[$o,Ho]),s=new Re,n=new Re;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const r=a*.265;n.box(r-.235,.048,.45,r+.235,.477,.454);for(let h=0;h<10;h++)s.box(r-.228,.062+.04*h,.454,r+.228,.09+.04*h,.472);n.box(r-.02,.38,.471,r+.02,.42,.485)}for(const[a,r]of[[s,e.painted],[n,e.ironBlack]]){const h=new _e(a.build(),r);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Ci(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let d=1;d<r;d++)a.beginPath(),a.moveTo(d/r*512,0),a.lineTo(d/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let d=0;for(const l of e.split(" ")){const i=l.length*34;a.fillStyle="#14181e",a.fillRect(d,15,i,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(l,d+i/2,50,i-6),d+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=e.includes("MIGUEL"),l=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((i,u)=>{i!==" "&&(a.fillStyle=d?"#181923":"#fffced",a.fillRect(u*l+1,0,l-2,s),a.fillStyle=d?"#fffced":"#171827",a.fillText(i,(u+.5)*l,s*.54,l-5))})}const h=new F1(n);return h.colorSpace=_n,h.anisotropy=4,h}function Po(e,o=18){return new Ln(e.map(([t,s])=>new ot(t,s)),o)}function Ei(e,o){const t=new Mt;t.name="props";const s=[],n=[];for(const i of o.signs){const u=i.text.length<=3?.18:.22,c=new Vs(i.w,u),p=Fo(Ci(i.text,i.w),new ye(.8,.8,.76),"sign-"+i.text.replace(/\s/g,"")),f=new _e(c,p);f.position.set(i.x+i.nx*.012,i.y,i.z+i.nz*.012),f.lookAt(i.x+i.nx,i.y,i.z+i.nz),t.add(f)}const a=Po([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=Po([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Po([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=Po([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=(i,u,c,p,f="none",v=!1)=>{const m=new _e(v?h:p?a:r,v?e.ceramicBlue:e.pot);m.position.set(i,u+.03,c);const w=new _e(d,e.pot);w.position.set(i,u,c),w.scale.setScalar(p?1:.7),w.receiveShadow=!0,t.add(w),m.rotation.y=i*3.1,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const g=p?.5:v?.55:.31;s.push({x:i,y:u+g+(p?.45:.26),z:c,r:p?.48:.28,n:p?520:180,flower:f}),n.push({x:i,z:c,r:p?.38:.25})};for(const i of[-1,1]){const[u,c]=ie(Be,8.25,i);l(u,Ee,c,!0)}for(const[i,u]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[c,p]=ie(Be,i,u);l(c,Ee,p,!1);for(let f=0;f<3;f++){const[v,m]=ie(Be,i+.24*f,u);s.push({x:v,y:Ee+.81+f*.23+(u>0?.12:0),z:m,r:.34+.03*f,n:235})}}for(const[i,u,c]of[[1.78,-Ne+.35,!0],[1.68,Ne-.35,!0],[5.6,-Ne+.3,!1]]){const[p,f]=ie(Je,i,u);l(p,qe,f,c,"none",!c)}for(const i of[-1,1]){const[u,c]=ie(Xe,wt-1.72,i*.86);l(u,qe,c,!1,"red")}for(const[i,u]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])l(i,0,u,!1,"red");{const i=new Re,[u,c]=ie(Je,5.75,Ne-.28),p=Je.ax,f=Je.az;for(let m=-2;m<=2;m++)i.obox(u+Je.cx*m*.082,c+Je.cz*m*.082,p,f,1.5,.074,.42,.46);for(const m of[.55,.67,.79])i.obox(u+Je.cx*.17,c+Je.cz*.17,p,f,1.5,.045,m,m+.105);for(const m of[-.65,.65])i.obox(u+p*m,c+f*m,p,f,.06,.4,0,.42),i.obox(u+p*m+Je.cx*.17,c+f*m+Je.cz*.17,p,f,.05,.05,.42,.9);const v=new _e(i.build().translate(0,qe,0),e.timberBench);v.castShadow=!0,v.receiveShadow=!0,t.add(v),n.push({x:u+p*.5,z:c+f*.5,r:.35},{x:u-p*.5,z:c-f*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const Ai=`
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
}`,qi=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ri(e){const o=new Mt;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let f=0;f<n.n;f++)r[f*4]=Math.random(),r[f*4+1]=Math.random(),r[f*4+2]=Math.random(),r[f*4+3]=Math.random();const h=new Nt;h.setAttribute("position",new Y1(a,3)),h.setAttribute("aSeed",new Y1(r,4));const d=n.a1-n.a0,l=n.c1-n.c0,i=new I1({vertexShader:Ai,fragmentShader:qi,uniforms:{uTime:ke.uTime,uSunColor:ke.uSunColor,tShadow:{value:null},uShadowMat:{value:new Lt},uBoxMin:{value:new X(0,n.y0,0)},uBoxSize:{value:new X(d,n.y1-n.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Bs,depthWrite:!1,transparent:!0}),u=new $s(h,i);u.frustumCulled=!1;const[c,p]=ie(n.f,n.a0,n.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new X(n.f.ax,0,n.f.az),new X(0,1,0),new X(n.f.cx,0,n.f.cz)),u.matrix.setPosition(c,0,p),u.renderOrder=20,o.add(u),t.push(i)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const h of t)h.uniforms.tShadow.value=r?r.texture:null,h.uniforms.uShadowMat.value.copy(n.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,h.visible=!!r}}}async function Gi(e,o,t){const s=new Mt;s.name="world";const n=zi(),a=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const r=Pr($r(Or)),h=new _e(ti(us),r);h.receiveShadow=!0,h.name="ground",s.add(h);{const C=new Nt,F=[[1,mt,-Ae,.12],[xt.level.rampLength,mt,.12,Ae],[mt,Qe.a1,-Qe.hw,Qe.hw],[it.a0,it.a1+.3,-1.7,it.hw]],ae=[],pe=[];for(const[Te,ge,D,N]of F){const H=ae.length/3;for(const[J,_]of[[Te,D],[ge,D],[ge,N],[Te,N]]){const[U,ee]=ie(Be,J,_);ae.push(U,Ee,ee)}pe.push(H,H+2,H+1,H,H+3,H+2)}if(C.setAttribute("position",new Ke(ae,3)),C.setAttribute("normal",new Ke(ae.map((Te,ge)=>ge%3===1?1:0),3)),C.setAttribute("uv",new Ke(new Array(ae.length/3*2).fill(0),2)),C.setIndex(pe),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Te=0;Te<pe.length;Te+=3)[pe[Te+1],pe[Te+2]]=[pe[Te+2],pe[Te+1]];C.setIndex(pe),C.computeVertexNormals()}const Se=new _e(C,r);Se.receiveShadow=!0,s.add(Se)}await a();const d=new Re,l=(C,F,ae,pe,De,Se,Te=Se)=>{const ge=(D,N,H)=>{const[J,_]=ie(C,D,N);return[J,H,_]};d.quad(ge(F,pe,Se),ge(F,De,Se),ge(ae,De,Te),ge(ae,pe,Te))},i=-1.075;l(tt,0,ut,i,.02,0,qe);const[u,c]=ie(tt,0,i),[p,f]=ie(tt,ut,i),v=[-tt.cx,0,-tt.cz];d.tri(d.vertex([u,0,c],v,0,0),d.vertex([p,qe,f],v,ut,qe),d.vertex([p,0,f],v,ut,0)),u0.forEach((C,F)=>l(tt,C,u0[F+1]??ut,.02,.77,qe*(F+1)/u0.length)),s.add(ci(n,r)),s.add(oi(n)),s.add(ei(n,r)),s.add(ai(n,t.foliageDensity)),l(tt,ut,Nn,-1.12,1.12,qe);const m=(C,F=!1)=>{const ae=Te=>Ue(tt,...ie(Je,Te,C))[1],pe=F?lt:(-1.12-ae(0))/(ae(1)-ae(0)),[De,Se]=ie(Je,pe,C);return[De,qe+(F?.001:0),Se]};d.quad(m(-Ne),m(Ne),m(Ne,!0),m(-Ne,!0)),l(St,0,Ie.end,-.64,Ie.across[0],0,.5),Ie.risers.forEach((C,F)=>l(St,C+m0,Ie.risers[F+1]??Ie.end,Ie.across[0],Ie.across[1],.5*(F+1)/Ie.risers.length)),s.add(li(n));const w=It.find(C=>C.id==="miguel-inner");for(let C=1;C<w.pts.length;C++){const[F,ae]=w.pts[C-1],[pe,De]=w.pts[C],Se=at([F,ae],[pe-F,De-ae]);l(Se,-.07,Math.hypot(pe-F,De-ae)+.07,-1.15,1.15,qe+5e-4*C)}const g=(C,F)=>{const[ae,pe]=ie(Xe,-.35,C);if(F)return[ae,qe+.002,pe];const Se=(-1.5-Ue(st,ae,pe)[1])/(Xe.ax*st.cx+Xe.az*st.cz);return[ae+Xe.ax*Se,qe,pe+Xe.az*Se]};d.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),Qn.draw(d);const b=new _e(d.build(),r);b.receiveShadow=!0,b.name="cervantes-upper-lane",s.add(b),o(.2,"Raising the walls");const k=ki(n);k.signs.push(...ga),s.add(k.group),s.add(Vr(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Ti(n);s.add(z.group);const x=Ei(n,k);s.add(x.group),await a();const y=[...z.obstacles,...x.obstacles],P=(C,F)=>{const[ae,pe]=Ue(Be,C,F);if(ae>=Qe.a1-.34&&ae<=it.a1&&Math.abs(pe)<it.hw)return!1;const De=ae>mt-.55?1.15:Ae;let Se=ae>=-1.38&&ae<Qe.a1-.34&&Math.abs(pe)<De-.22;if(S1(ae,pe,.22)&&(Se=!0),ae>=0&&ae<Qe.a1&&Math.abs(pe)<Ae&&!Se)return!1;for(const S of It){const M=f0(S,C,F);M.d<=S.hw-.05&&M.s>=S.walk[0]&&M.s<=S.walk[1]&&(Se=!0)}if(!Se)for(const S of ct)vt(S,C,F,-.22)&&(Se=!0);!Se&&C>Ce.x0+.25&&C<Ce.x1&&F>Ce.z0+.25&&F<Ce.z1-.25&&(Se=!0),!Se&&C>-137.65&&C<-119.7&&F>85.8&&F<99.3&&(Se=y1(C,F)||C>-137.58+Math.max(0,F-89.43)*.45&&C<-121&&F>86.3&&F<98);const[Te,ge]=Ue(lo,C,F);Te>=-.56&&Te<v0-.22&&Math.abs(ge)<.31&&(Se=!0);const[D,N]=Ue(St,C,F);if(D>=0&&D<Ie.end&&(N<-.6||N>Ie.across[1])&&Math.abs(N)<1.4||D>2.4&&D<3.7&&Math.abs(N)>.61&&Math.abs(N)<1.4||(Se=ca(C,F)||rr(C,F)||tn(C,F)||(da(C,F)??Se),ra(C,F)||!Se&&!sa(C,F))||F>89&&F<101&&C<-134&&C>-140&&(Kt(C,F,T1)||Zs(C,F,T1)<.22))return!1;const[H,J]=Ue(Xe,C,F);if(H>wt-1.39&&H<wt-.78&&Math.abs(J)>.8&&Math.abs(J)<1.8||H>-.78&&H<.1&&Math.abs(J)>.63&&Math.abs(J)<1.9)return!1;const[_,U]=Ue(nt,C,F);if(_>-1&&_<.4&&Math.abs(U)>.51&&Math.abs(U)<3.9)return!1;const[ee,fe]=Ue(Je,C,F);if(Math.abs(ee-lt+.15)<.36&&Math.abs(fe)>.9&&Math.abs(fe)<Ne+.3||ee>Pt-.48&&ee<Pt+.15&&Math.abs(fe)>1.14&&Math.abs(fe)<1.94||dr(C,F,.38)||hr(C,F,.38))return!1;for(const S of y)if(Math.hypot(C-S.x,F-S.z)<S.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const q=pi(n,k,t.foliageDensity,(C,F,ae)=>C1(C,F,ae),x.balls);s.add(q.group);const R=Yr(q.group,n,t.foliageDensity);for(const C of q.obstacles)y.push(C);await a();const I=[];for(const C of k.lanterns.filter(F=>F.hanging)){const F=new Hs(16761993,1.3,6.5,2);F.position.set(C.x,C.y-.9,C.z),F.castShadow=!1,s.add(F),I.push(F)}const $=[];{const[C,F]=ie(Be,mt/2,0);$.push([C,F,Be.ax,Be.az,mt/2,Ae,so,2.4]);const[ae,pe]=ie(Je,(lt+Pt)/2,0),[De,Se]=ie(Xe,wt/2,0);$.push([De,Se,Xe.ax,Xe.az,wt/2,1.27,Rt,1.5]),$.push([ae,pe,Je.ax,Je.az,(lt-Pt)/2,Ne,Rt,2.2])}j0("covered passages",$.length,ke.uCoverA.value.length),$.forEach((C,F)=>{ke.uCoverA.value[F].set(C[0],C[1],C[2],C[3]),ke.uCoverB.value[F].set(C[4],C[5],C[6],C[7])});const ue=$.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=Qe.a0,F=it.a1,[ae,pe]=ie(Be,(C+F)/2,0);ue.push({cx:ae,cz:pe,ax:Be.ax,az:Be.az,halfLen:(F-C)/2,halfWidth:Qe.hw+.2,height:3.6,density:.18})}j0("shaft air boxes",ue.length,Ze.air);const de=(C,F)=>{for(const ae of $){const pe=C-ae[0],De=F-ae[1],Se=pe*ae[2]+De*ae[3],Te=-pe*ae[3]+De*ae[2];if(Math.abs(Se)<ae[4]&&Math.abs(Te)<ae[5]+.1)return Math.min(1,(ae[4]-Math.abs(Se))/2)}return 0},se=(C,F)=>{for(const De of cs.mats){const Se=C-De.x,Te=F-De.z,ge=Math.cos(De.angle),D=Math.sin(De.angle);if(Math.abs(ge*Se+D*Te)<De.along&&Math.abs(-D*Se+ge*Te)<De.across)return"pebble"}const[ae,pe]=Ue(Be,C,F);if(S1(ae,pe)&&Math.abs(pe)>Ae)return"tile";if(ae>0&&ae<1.65&&pe>.12&&pe<Ae)return"rubber";for(const De of ct)if(vt(De,C,F)&&De.kind===2)return"glaze";if(tn(C,F)&&Un(C,F)[0]>=.15)return"tile";if(y1(C,F)||F>85&&C>-139)return"deck";for(const De of It)if(f0(De,C,F).d<De.hw&&De.kind===2)return"glaze";return"tile"},te=Ri([{f:Be,a0:.2,a1:mt,c0:-Ae+.05,c1:Ae-.05,y0:Ee+.1,y1:so-.1,n:1400},{f:Be,a0:mt,a1:it.a1,c0:-1.7,c1:it.hw,y0:Ee+.1,y1:3.3,n:1600}]);s.add(te.group),e.add(s),o(1,"Ready");const ve=[...q.emitters,{x:k1[0],z:k1[1],kind:"pool"},{x:M1[0],z:M1[1],kind:"pool"}];return{group:s,sections:R,mats:n,arch:k,walkable:P,groundY:ts,surfaceAt:se,coverAt:de,airs:ue,lights:I,emitters:ve,motes:te}}class Ii{constructor(o){K(this,"x",0);K(this,"z",0);K(this,"yaw",0);K(this,"pitch",0);K(this,"eye",1.62);K(this,"y",0);K(this,"vx",0);K(this,"vz",0);K(this,"phase",0);K(this,"crouchT",0);K(this,"yawVel",0);K(this,"dip",0);K(this,"lastGround",0);K(this,"onStep",null);K(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var b;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?.75:t.run?2.7:1.4,r=Math.sin(this.yaw),h=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=r*t.move.y+d*t.move.x,u=h*t.move.y+l*t.move.x;const c=Math.hypot(i,u);c>1&&(i/=c,u/=c);const p=i*a,f=u*a,v=c>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*v),this.vz+=(f-this.vz)*Math.min(1,o*v);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let k=0;k<m;k++){const z=this.vx*o/m,x=this.vz*o/m,y=this.x+z,P=this.z+x;this.env.walkable(y,P)?(this.x=y,this.z=P):this.env.walkable(y,this.z)?(this.x=y,this.vz*=.5):this.env.walkable(this.x,P)?(this.z=P,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const w=this.env.groundY(this.x,this.z);Math.abs(w-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=w,this.y+=(w-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const g=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(g/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((b=this.onStep)==null||b.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/2.7),h=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(s*1.6)*.004*a,i=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+i*d,this.y+n+h+l-this.dip*a,this.z+u*d),o.rotation.order="YXZ";const c=Os.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,c)}}function Cn(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let h=0,d=0,l=0;for(let i=0;i<s;i++){const u=Math.random()*2-1;t?(h=.99765*h+u*.099,d=.963*d+u*.2965,l=.57*l+u*1.0526,r[i]=(h+d+l+u*.1848)*.18):r[i]=u}}return n}function En(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let h=0;h<s;h++){const d=h/e.sampleRate;r[h]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const h of t){const d=Math.floor((h+a*.0031)*e.sampleRate);d<s&&(r[d]+=.6*(1-h/o))}}return n}class _i{constructor(o){K(this,"ctx",null);K(this,"master");K(this,"dry");K(this,"wetIn");K(this,"wetOut");K(this,"passageSend");K(this,"courtSend");K(this,"noise");K(this,"pink");K(this,"cicadas",[]);K(this,"pools");K(this,"poolGain");K(this,"poolPanner");K(this,"outside");K(this,"nextSong",0);K(this,"nextVoice",0);K(this,"birds");K(this,"whistle");K(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Cn(t,3),this.pink=Cn(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=En(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=En(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const d=o.createGain();d.gain.value=.009,h.connect(d).connect(r.gain),h.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const d=o.createGain();d.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/a;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(d.gain);const u=o.createGain();u.gain.value=420,l.connect(u).connect(h.frequency),l.start(),this.loop(this.pink,r).connect(h).connect(d).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const h=o.createGain();h.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,d.connect(l).connect(h.gain),d.start();const i=o.createGain();i.gain.value=0;const u=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(h).connect(i).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:i,p:u,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const h=o.createGain();h.gain.value=300,r.connect(h).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(u=>{const c=Math.hypot(o-u.x,t-u.z);return c>5&&c<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const h=this.panner(r.x,4.4,r.z,8,.65);h.connect(this.outside);const d=.91+Math.random()*.18;let l=s.currentTime+.04;const i=(u,c,p,f,v)=>{const m=s.createOscillator();m.setPeriodicWave(this.whistle);const w=u*(.9+Math.random()*.2);m.frequency.setValueAtTime(c*d,l),m.frequency.exponentialRampToValueAtTime(p*d,l+w*.32),m.frequency.exponentialRampToValueAtTime(f*d,l+w*.86),m.frequency.exponentialRampToValueAtTime(f*d*.92,l+w);const g=s.createGain();g.gain.setValueAtTime(0,l);const b=v*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(b,l+.012),g.gain.exponentialRampToValueAtTime(b*.65,l+w*.62),g.gain.linearRampToValueAtTime(0,l+w),m.connect(g).connect(h),m.start(l),m.stop(l+w),l+=w+.008+Math.random()*.014};if(!n)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const u=3+Math.floor(Math.random()*4);for(let c=0;c<u;c++){const p=3420-c*95;i(.062,p,p*1.15,p*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const h=n.createBiquadFilter(),d=n.createBiquadFilter(),l=n.createGain(),i=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let u=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,u=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,u=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,u=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,u=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,u=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*i,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+u),r.playbackRate.value=.94+Math.random()*.12,r.connect(h).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),r.start(a,Math.random()*2,u+.02),o==="pebble")for(let c=1;c<3;c++){const p=n.createBufferSource();p.buffer=this.noise;const f=n.createGain();f.gain.setValueAtTime(0,a+c*.025),f.gain.linearRampToValueAtTime(.12*i,a+c*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+c*.025+.04),p.connect(h),p.connect(f).connect(this.dry),p.start(a+c*.025,Math.random()*2,.05)}}update(o,t,s,n,a,r){if(!this.ctx)return;const h=this.ctx,d=h.listener,l=h.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(s,l,.05),d.forwardX.setTargetAtTime(Math.sin(n),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(n),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((c,p)=>{const f=Math.max(0,Math.sin(r*(.09+p*.013)+p*2.1));c.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),l,.5)});let i=1/0,u;for(const c of this.pools){const p=Math.hypot(o-c.x,s-c.z);p<i&&(i=p,u=c)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-a*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,s)}}const Fi={x0:-130,x1:34,z0:90,z1:245},Do=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],We=e=>document.getElementById(e);function H0(e,o){We("loader-bar").style.width=Math.round(e*100)+"%",We("loader-text").textContent=o}function q1(e){const o=We("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",We("loader").hidden=!0}const Li=()=>new Promise(e=>requestAnimationFrame(()=>e()));function ji(e,o){if(vt(ct[1],e,o)||vt(ct[2],e,o))return"Calle Elena · covered walkway";if(vt(ct[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ce.x0&&e<Ce.x1&&o>Ce.z0&&o<Ce.z1)return"North pool";let t="",s=9;for(const n of It){const a=f0(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function Wi(){var xe;const e=Pa(),o=Do.find(T=>{var Q;return T.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),t=o?Do[0]:b1[0];o||Xr();{const T=new URLSearchParams(location.search);T.get("el")&&(R0.el=Number(T.get("el"))),T.get("az")&&(R0.az=Number(T.get("az")))}$0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=We("view"),n=new wn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:$0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=wn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let a;try{a=new Oa(s,()=>n.value)}catch(T){q1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){q1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=e.debug;const r=a.renderer,h=new G1,d=new Ys(62,16/9,.05,400);h.add(d),H0(.05,"Lighting the sky");const l=new er(r);h.add(l.dome);const i=new Xs(16777215,1);i.castShadow=!0,h.add(i,i.target),a.sun=i;const u=new Ks(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),d.add(u,u.target);let c=t.shafts??1;a.viewEV=t.ev??0;let p=nn(n.value.time);const f=()=>{p=nn(n.value.time),i.color.copy(p.colour),i.intensity=ke.uSunIntensity.value,a.sunColor.copy(p.colour).multiplyScalar(ke.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*c,a.flare=n.value.time==="midday"?.5:1,Kr(i,p.dir,y0[n.value.quality].shadowSize,o&&Fi),r.shadowMap.needsUpdate=!0,l.refreshEnvironment(h);const T=Math.max(.1,Math.sin(p.sun.elevation*Math.PI/180)),Q=ke.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*ke.uSkyWarm.value);ke.uGroundBounce.value.setRGB(p.colour.r*.4*Q,p.colour.g*.26*Q,p.colour.b*.17*Q)},v=y0[n.value.quality];a.setQuality(v);const m=()=>Math.min(window.devicePixelRatio||1,2),w=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],g=()=>{const[T,Q]=w();a.fit(T,Q,e.w?1:m()),d.aspect=T/Q,d.fov=T<Q?78:62,d.updateProjectionMatrix()};g(),f(),H0(.15,o?"Building the Paseo":"Building Calle Elena"),await Li();const b=o?null:Zr().catch(T=>(console.warn("Miguel banana unavailable",T),null)),k=o?await(await bs(async()=>{const{buildCoast:T}=await import("./index-k-cDrCTb.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(h):await Gi(h,(T,Q)=>H0(.15+.7*T,Q),v),z=await b;z&&((xe=k.group.getObjectByName("W1"))==null||xe.add(z)),a.setAirBoxes(k.airs),r.shadowMap.needsUpdate=!0;const x=new Ii({walkable:k.walkable,groundY:k.groundY});function y(T=!1){var Q;(Q=k.sections)!=null&&Q.update(x.x,x.z,T)&&(r.shadowMap.needsUpdate=!0)}const P=new _i(k.emitters);P.setEnabled(n.value.sound);const q=o??za(e.cam),R=(T,Q=!0)=>{x.teleport(T.x,T.z,T.yaw,T.pitch,T.y),y(!0);const ne=T.time??"golden";Q&&(a.viewEV=T.ev??0);const ze=T.sunEl??NaN,Le=T.sunAz??NaN,He=Q?T.warm??0:ke.uSkyWarm.value,kt=!(Object.is(c0.el,ze)&&Object.is(c0.az,Le))||He!==ke.uSkyWarm.value;if(ke.uSkyWarm.value=He,Q&&(c=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*c,c0.el=ze,c0.az=Le),Q&&(!e.time&&n.value.time!==ne||kt)){e.time||(n.value.time=ne),f();const Et=document.getElementById("s-time");Et&&(Et.value=ne)}if(a.glareWorld=null,a.glareAmt=0,Q&&T.glare){x.apply(d,0,0),d.updateMatrixWorld();const h0=new X(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();a.glareWorld=d.position.clone().addScaledVector(h0,11),a.glareAmt=T.glare[2]}const zt=We("compare");zt.src="photos-ref/"+T.photo+".jpg"};R(q??t,!!q),x.apply(d,0,0),H0(.92,"Compiling shaders"),await r.compileAsync(h,d),H0(1,"Ready"),We("loader").hidden=!0;let I=e.autostart||!e.hud?"play":"title",ue=!!q&&(!e.hud||e.autostart)&&!e.hud;const de=new Set,se={move:new ot,run:!1,crouch:!1,lookDX:0,lookDY:0};let te=!1,ve=!1;const C={id:-1,x:0,y:0,cx:0,cy:0},F={id:-1,x:0,y:0};let ae=!1,pe=0,De=0;const Se=.0022,Te=We("hud"),ge=We("panel"),D=We("title"),N=T=>{const Q=We("toast");Q.textContent=T,Q.classList.add("show"),clearTimeout(N.h),N.h=window.setTimeout(()=>Q.classList.remove("show"),1800)},H=T=>{I=T,D.hidden=T!=="title",Te.hidden=T==="title"||!e.hud,ge.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};H(I);const J=()=>{I==="play"&&n.value.sound&&P.start()};window.addEventListener("click",J),window.addEventListener("pointerdown",J),window.addEventListener("touchend",J,{passive:!0});const _=()=>{if(!($0||!e.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};We("explore").addEventListener("click",()=>{ue=!1,H("play"),_()});const U=()=>H("pause");We("title-gear").addEventListener("click",U),We("btn-pause").addEventListener("click",U),We("panel-close").addEventListener("click",()=>H(D.hidden||I!=="title"?"play":"title")),We("btn-resume").addEventListener("click",()=>{H("play"),_()}),We("btn-restart").addEventListener("click",()=>{R(t),H("play"),_(),N(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&I==="play"&&!$0&&H("pause")}),s.addEventListener("click",()=>{I==="play"&&!document.pointerLockElement&&_()}),window.addEventListener("keydown",T=>{var Q,ne;T.repeat||J(),de.add(T.code),T.code==="Escape"&&(I==="pause"?(H("play"),_()):I==="play"&&H("pause")),I==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),N(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ne=(Q=document.documentElement).requestFullscreen)==null||ne.call(Q)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),N(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(te=!te),T.code==="KeyP"&&V())}),window.addEventListener("keyup",T=>de.delete(T.code)),window.addEventListener("blur",()=>de.clear()),document.addEventListener("mousemove",T=>{I==="play"&&(document.pointerLockElement===s?(se.lookDX+=T.movementX*Se,se.lookDY+=T.movementY*Se):ae&&(se.lookDX+=(T.clientX-pe)*Se*1.4,se.lookDY+=(T.clientY-De)*Se*1.4,pe=T.clientX,De=T.clientY))}),s.addEventListener("mousedown",T=>{ae=!0,pe=T.clientX,De=T.clientY}),window.addEventListener("mouseup",()=>ae=!1);const ee=We("stick"),fe=ee.querySelector("i");ee.addEventListener("touchstart",T=>{const Q=T.changedTouches[0],ne=ee.getBoundingClientRect();C.id=Q.identifier,C.cx=ne.left+ne.width/2,C.cy=ne.top+ne.height/2,C.x=(Q.clientX-C.cx)/(ne.width/2),C.y=(Q.clientY-C.cy)/(ne.height/2),T.preventDefault()},{passive:!1});const S=T=>{for(const Q of Array.from(T.changedTouches))if(Q.identifier===C.id){const ne=ee.getBoundingClientRect();let ze=(Q.clientX-C.cx)/(ne.width/2),Le=(Q.clientY-C.cy)/(ne.height/2);const He=Math.hypot(ze,Le);He>1&&(ze/=He,Le/=He),C.x=ze,C.y=Le,fe.style.transform="translate("+ze*34+"px,"+Le*34+"px)"}else Q.identifier===F.id&&(se.lookDX+=(Q.clientX-F.x)*.0048,se.lookDY+=(Q.clientY-F.y)*.0048,F.x=Q.clientX,F.y=Q.clientY);T.preventDefault()},M=T=>{for(const Q of Array.from(T.changedTouches))Q.identifier===C.id&&(C.id=-1,C.x=C.y=0,fe.style.transform=""),Q.identifier===F.id&&(F.id=-1)};s.addEventListener("touchstart",T=>{if(I!=="play")return;const Q=T.changedTouches[0];F.id<0&&(F.id=Q.identifier,F.x=Q.clientX,F.y=Q.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",S,{passive:!1}),window.addEventListener("touchend",M),window.addEventListener("touchcancel",M),We("btn-crouch").addEventListener("click",()=>te=!te),We("btn-run").addEventListener("click",()=>{ve=!ve,We("btn-run").classList.toggle("on",ve)}),We("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const G=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,Q]of G){const ne=We("s-"+T),ze=We("o-"+T);ne.value=String(n.value[T]),ze.textContent=Q(Number(ne.value)),ne.addEventListener("input",()=>{n.set(T,Number(ne.value)),ze.textContent=Q(Number(ne.value))})}const j=We("s-quality"),A=()=>j.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));A(),j.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const Q=T.dataset.q;n.set("quality",Q),a.setQuality(y0[Q]),g(),f(),A(),N(y0[Q].label)}));const L=We("s-time");L.value=n.value.time,L.addEventListener("change",()=>{n.set("time",L.value),f()});const Z=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,Q]of Z){const ne=We(T);ne.checked=!!n.value[Q],ne.addEventListener("change",()=>n.set(Q,ne.checked))}n.on((T,Q)=>{for(const[ne,ze]of Z)ze===Q&&(We(ne).checked=!!T[ze]);Q==="sound"&&(P.setEnabled(T.sound),T.sound&&P.start())});const W=We("photo-views");for(const T of[...b1,...Do]){const Q=document.createElement("button");Q.innerHTML="<b>"+T.id+"</b>"+T.label,Q.title=T.note+" ("+T.photo+")",Q.addEventListener("click",()=>{if(Do.includes(T)!==!!o){const ne=new URL(location.href);ne.searchParams.set("cam",T.id),location.assign(ne);return}R(T),H("play"),_()}),W.appendChild(Q)}const Y=We("t-compare");Y.addEventListener("change",()=>We("compare").hidden=!Y.checked);const V=()=>{a.render(h,d,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),Q=document.createElement("a"),ne=new Date,ze=Le=>String(Le).padStart(2,"0");Q.download="villacana-"+ne.getFullYear()+"-"+ze(ne.getMonth()+1)+"-"+ze(ne.getDate())+"T"+ze(ne.getHours())+"-"+ze(ne.getMinutes())+"-"+ze(ne.getSeconds())+".jpg",Q.href=T,Q.click(),N("Still saved")};We("btn-save").addEventListener("click",V),window.addEventListener("resize",g);let he=performance.now(),B=0,O=0,le=0,re=0,oe="",ce=0;const Me={camera:d,pipeline:a,scene:h,store:n,world:k,player:x,frames:0,fps:0,openPanel:U,goHero:R};window.__pilot=Me;const we=T=>{const Q=Math.min(.1,(T-he)/1e3);he=T;const ne=T/1e3;ke.uTime.value=ne;const ze=n.value;if(ke.uBounce.value+=((ze.bounce?1:0)-ke.uBounce.value)*Math.min(1,Q*6),u.intensity=ze.flashlight?14:0,I==="play"&&!ue){const Le=He=>de.has(He)?1:0;se.move.set(Le("KeyD")-Le("KeyA")+C.x,Le("KeyW")+Le("ArrowUp")-Le("KeyS")-Le("ArrowDown")-C.y),se.lookDX+=(Le("ArrowRight")-Le("ArrowLeft"))*Q*1.8,se.run=de.has("ShiftLeft")||de.has("ShiftRight")||ve||Math.hypot(C.x,C.y)>.95,se.crouch=te,x.update(Q,se,ze.motion)}else I==="title"&&(se.lookDX=Math.sin(ne*.15)*6e-4,se.lookDY=0,se.move.set(0,0),x.update(Q,se,ze.motion));if(se.lookDX=0,se.lookDY=0,x.apply(d,ue?0:ze.motion,ne),y(),l.follow(d),P.update(d.position.x,d.position.y,d.position.z,x.yaw,k.coverAt(x.x,x.z),ne),I==="play"&&e.hud){const Le=o?"Paseo · provisional":ji(x.x,x.z);Le!==oe&&(oe=Le,ce=ne,We("place").textContent=Le),We("place").style.opacity=ne-ce<3.5?"1":"0"}k.motes.group.visible=ze.shafts,k.motes.bind(i,a.height/(2*Math.tan(d.fov*Math.PI/360))),a.render(h,d,{time:ne,dt:Q}),B++,re++,le+=Q,le>1&&(O=re/le,re=0,le=0),Me.frames=B,Me.fps=Math.round(O),requestAnimationFrame(we)};x.onStep=T=>P.step(k.surfaceAt(x.x,x.z),T,se.crouch),requestAnimationFrame(we)}Wi().catch(e=>q1(String(e&&e.message?e.message:e)));export{Ri as b};
