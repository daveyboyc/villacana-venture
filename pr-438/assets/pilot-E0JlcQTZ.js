const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CThUriJd.js","./asset-BlG5oQ1J.js","./paseo-details-Dkfw_Hb3.js","./smooth-path-0tYqsLrc.js","./middle_pool-BRBFQ4zd.js","./materials-B05WD0dz.js","./catalog-7nyaY0PX.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-CobQDYWF.js"])))=>i.map(i=>d[i]);
var hs=Object.defineProperty;var ds=(e,o,t)=>o in e?hs(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Y=(e,o,t)=>ds(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as An,a as Fe,g as I0,l as ps,m as E0,c as _t,d as B1,n as Xt,e as so,w as xt,f as d0,G as vs,h as c1,i as l1,j as Ot,k as Ct,o as H1,_ as ms}from"./middle_pool-BRBFQ4zd.js";import{V as Pt,C as be,b as X,D as gs,R as C1,H as Fo,B as Wt,F as Ke,O as ws,S as E1,M as Ie,c as A1,W as qn,L as ao,d as st,e as Lt,U as u1,f as xs,g as bs,N as ys,h as Ss,P as Ms,i as ks,j as zs,I as q1,k as Ps,l as Ds,m as Ts,n as Cs,o as R1,p as Rn,q as Gn,r as Es,s as As,t as Ht,G as Dt,u as G1,v as O1,a as qs,w as _0,x as Rs,y as Gs,z as In,A as Is,E as _n,J as qt,K as J0,Q as f1,T as eo,X as Ln,Y as _s,Z as Fn,_ as uo,$ as Ls,a0 as Fs,a1 as js,a2 as Y1,a3 as Ws,a4 as Ns,a5 as Us,a6 as Vs,a7 as $s,a8 as Bs,a9 as Hs}from"./asset-BlG5oQ1J.js";import{c as zt,a as jo,d as X1,b as Ho,e as t0,l as K1,f as fo}from"./junction_lawns-CobQDYWF.js";function Do(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function Kt(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const r=t[n][0],f=t[n][1],l=t[a][0],i=t[a][1];f>o!=i>o&&e<(l-r)*(o-f)/(i-f)+r&&(s=!s)}return s}function jn(e,o,t,s,n,a){const r=n-t,f=a-s,l=r*r+f*f;let i=l>0?((e-t)*r+(o-s)*f)/l:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(e-(t+i*r),o-(s+i*f))}function Os(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,jn(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Ys(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function at(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Ve(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function ie(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const ro=(e,o,t)=>Math.max(o,Math.min(t,e)),gt={axis:An.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Fe.end,stoneFrom:Fe.across[0]}},Z1={along:8*Le.ramp.pitch-Le.gate,across:2*Le.ramp.pitch-(Le.ramp.crossPhase+1.5*Le.ramp.pitch)},ve=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Q1,apron:Oo,lane:Yo}=gt,Wn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Q1.along.map(ve)}));
  vec2 d = p - vec2(${Q1.origin.map(ve)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ve(gt.crossing)};
  pitch = apron ? ${ve(Oo.pitch)} : ${ve(Yo.pitch)};
  edge = (apron ? ${ve(Oo.edge)} : ${ve(Yo.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ve(gt.slot)} : ${ve(gt.crossing)}),
              w.y + (apron ? ${ve(Oo.crossPhase)} : ${ve(Yo.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ve(gt.slot)}) < ${ve(gt.slotHalfBand)}
      || abs(w.x-${ve(gt.crossing)}) < ${ve(gt.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:J1,ramp:Xs,porch:en}=Le,Ks=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ve(J1.phase)},0.);
  vec2 landing = (p + vec2(${ve(Z1.along)},${ve(Z1.across)}))
                  * (${ve(J1.pitch)}/${ve(Xs.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ve(en.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ve(en.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Zs=`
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
`,x0=at(gt.axis.origin,gt.axis.along),Nt=(e,o)=>Ve(x0,e,o),ft=(e,o)=>ie(x0,e,o),Nn=30,Qs=at(zt.foot,[zt.toward[0]-zt.foot[0],zt.toward[1]-zt.foot[1]]),I1=e=>ie(Qs,Nn,-e),Wo=Nt(...I1(0))[0],L0=[[2,.85],[6.4,.95],[gt.slot,.57],[gt.crossing,.57],[Wo,.6]];function A0(e){for(let o=1;o<L0.length;o++){const[t,s]=L0[o-1],[n,a]=L0[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function Js(e,o){const[t,s]=Nt(e,o);return t>=2&&t<Wo&&Math.abs(s)<1.15?A0(t):void 0}function ea(e,o){const[t,s]=Nt(e,o);return t>=2.2&&t<Wo+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function h1(e,o){const[t,s]=Nt(e,o);return t<25.6&&Math.abs(s)<2.3}function ta(e,o){const[t,s]=Nt(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function oa(e,o){const[t,s]=Nt(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function d1(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const i0={x:-170.47,z:63.99,turn:-45,soil:.6},to=93.6,H0=to-jo.end,Re=-.27,O0=-jo.across[0],g0=jo.risers.map(e=>to-e),q0=71.7,No=123;function C0(e,o){return o<O0?Re*g0.filter(t=>e>t).length/g0.length:Re*ro((e-H0)/jo.end,0,1)}function na(e,o){const[t,s]=Nt(e,o);if(t>=q0&&t<=No&&Math.abs(s)<=.95)return C0(t,s);if(t>=94.6&&t<=96.6&&s>=-2&&s<-.95)return Re}function sa(e,o){const[t,s]=Nt(e,o);return t>=64&&t<No-.35&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0}function Xo(e,o){const[t,s]=ft(e,o);return{x:t,z:s}}const aa=[[26,-.45,1.5],[29.7,-.45,1.5]],s0=at(I0.center,I0.forward),Zt=(e,o)=>ie(s0,e,o),Un=(e,o)=>Ve(s0,e,o),{beds:ra,openings:ia,doorway:Ko,paving:p1}=ps,v1=[...p1.sections,...aa],F0=v1.slice(1).flatMap(([e,o,t],s)=>{const[n,a,r]=v1[s];return n<e?[{a:n,b:e,l:a,r:o,t:r,s:t}]:[]});function tn(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Un(e,o),n=.23;if(t<-7.6||t>v1.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<I0.opening/2-n;const a=F0.find(f=>t<=f.b),r=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*r+n&&s<a.t+(a.s-a.t)*r-n}const Vn=ia.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=at(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),nt=at([...Le.origin],[...Le.along]),et=Le.end,Y0=[0,10,18,20.78,22.212226,23.61,29.5,et],dt=e=>-.88552083*Math.max(0,(e-29.5)/(et-29.5)),Vt=(e,o=0)=>ie(nt,e,o+dt(e)),Zo=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Le.gate-Le.ramp.end)/13.2];function We(e){const o=Math.max(1,Y0.findIndex(t=>t>=e));return Zo[o-1]+(Zo[o]-Zo[o-1])*(e-Y0[o-1])/(Y0[o]-Y0[o-1])}function Uo(e,o){const[t,s]=Ve(nt,e,o);return[t,s-dt(t)]}function ca(e,o){const[t,s]=Uo(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=et&&Math.abs(s)<=1)return We(t)}function la(e,o){const[t,s]=Uo(e,o);if(!(t<-.5||t>et||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>et-.45?.61:.77)}const ua=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>ie(nt,n,a)));function fa(e,o){const[t,s]=Ve(nt,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const ha=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,r]=Vt(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),da=[{s:11.45,c:-2.34,y:2.29,nx:-nt.ax,nz:-nt.az},{s:26.68,c:1.04,y:2.03,nx:-nt.cx,nz:-nt.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,r]=ie(nt,e,o);return{x:a,y:t,z:r,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),X0={x0:-186,x1:-117,z0:10,z1:126},pa={x0:-250,x1:-100,z0:-20,z1:140},va=36.4552,ma=-5.05,[ga,wa]=Zt(-1.45,0),[xa,ba]=Zt(12,.14),m1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ha,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Xo(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Xo(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Xo(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ga,z:wa,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:xa,z:ba,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function ya(e){if(!e)return null;const o=e.toUpperCase();return m1.find(t=>t.id===o)??null}const b0={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ho={grain:.019,halo:.032,fringe:0,distort:.103},on={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Sa(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in b0?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const $0=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function po(){const e=new gs(new Uint16Array(4),1,1,1);return e.format=C1,e.type=Fo,e.needsUpdate=!0,e}const ke={uTime:{value:0},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new be(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new be(.8,.6,.4)},uSkyZenith:{value:new be(.1,.2,.4)},uSkyMid:{value:new be(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new be(1,.5,.2)},uSkyGround:{value:new be(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:po()},uProbeB:{value:po()},uProbeC:{value:po()},uProbeD:{value:po()},uProbeOrigin:{value:new X(0,0,0)},uProbeSize:{value:new X(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Pt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Pt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Pt(0,0,-100,1))},uGroundBounce:{value:new be(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Pt(0,0,0,0))},uSkyWarm:{value:0}},_1=new Wt;_1.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));_1.setAttribute("uv",new Ke([0,0,2,0,0,2],2));const Ma="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",io=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ka=new ws(-1,1,1,-1,0,1),$n=new E1,L1=new Ie(_1,void 0);L1.frustumCulled=!1;$n.add(L1);function Ft(e,o,t={}){return new A1({vertexShader:Ma,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function jt(e,o,t){L1.material=o,e.setRenderTarget(t),e.render($n,ka)}function Bt(e,o,t={}){return new qn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Fo,format:C1,minFilter:ao,magFilter:ao,depthBuffer:!1,generateMipmaps:!1,...t})}const za=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${io}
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
}`,Pa=`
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
}`;class Da{constructor(o,t){Y(this,"rt");Y(this,"tmp");Y(this,"gtao");Y(this,"blur");Y(this,"frame",0);this.rt=Bt(o,t,{type:u1}),this.tmp=Bt(o,t,{type:u1}),this.gtao=Ft(za,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Lt},uProj:{value:new Lt},uRes:{value:new st(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ft(Pa,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new st(1/o,1/t)},uProjInv:{value:new Lt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,jt(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),jt(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ta=`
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
}`,Ca=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ea{constructor(o,t){Y(this,"down",[]);Y(this,"up",[]);Y(this,"downMat");Y(this,"upMat");Y(this,"levels",5);this.downMat=Ft(Ta,{tSrc:{value:null},uTexel:{value:new st},uClamp:{value:40}}),this.upMat=Ft(Ca,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new st},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(Bt(o/n,t/n)),this.up.push(Bt(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,r=s,f=n;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/f),jt(o,this.downMat,this.down[h]),a=this.down[h].texture,r=this.down[h].width,f=this.down[h].height;let l=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,c=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/c),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,jt(o,this.upMat,this.up[h]),l=this.up[h].texture,i=this.up[h].width,c=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Aa=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${io}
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
}`,qa=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${io}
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
}`,Ra=`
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
}`;class Ga{constructor(o,t){Y(this,"merged");Y(this,"ldr");Y(this,"fxaa");Y(this,"merge");Y(this,"comp");this.merged=Bt(o,t,{generateMipmaps:!0,minFilter:xs}),this.ldr=Bt(o,t,{type:u1}),this.fxaa=Ft(Ra,{tSrc:{value:null},uRes:{value:new st(o,t)}}),this.merge=Ft(Aa,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new st(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Pt(0,0,0,0)},uGRes:{value:new st(o,t)}}),this.comp=Ft(qa,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new st(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ho.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ho.halo},uFringe:{value:ho.fringe},uDistort:{value:ho.distort},uAutoExp:{value:1},uSunUV:{value:new X},uSunCol:{value:new be},uFlare:{value:1},uGlare:{value:new X},uWarm:ke.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,r,f,l,i){const c=this.merge.uniforms;c.tDepth.value=f??null,l&&(c.uNear.value=l.near,c.uFar.value=l.far),i&&c.uShaftRes.value.copy(i),c.tColor.value=t,c.tG.value=s,c.tAO.value=n,c.tShaft.value=a,c.tSSR.value=r,c.uAO.value=n?1:0,c.uShaft.value=a?1:0,c.uSSR.value=r?1:0,jt(o,this.merge,this.merged)}finish(o,t,s,n,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=s,r.tExp.value=n,r.tG.value=a.gbuf,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,jt(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,jt(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Ia=`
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
}`;class _a{constructor(){Y(this,"a",Bt(1,1));Y(this,"b",Bt(1,1));Y(this,"mat");Y(this,"first",1);this.mat=Ft(Ia,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new st(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,r){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=r,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(a,.1),f.uFirst.value=this.first,f.uSize.value.set(s,n),this.first=0,jt(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ze={segments:24,rectangles:8,mats:4,air:4};function j0(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function z0(e){return{value:Array.from({length:e},()=>new Pt(0,0,0,0))}}function vo(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function La(e){const o=vo(e,"section"),t=new Map;let s=0,n=0,a=0;for(const g of o.values()){t.set(g.id,vo(g.lanes,g.id+" lane")),vo(g.rectangles,g.id+" rectangle"),vo(g.mats,g.id+" mat");for(const w of g.lanes){if(w.pts.length<2)throw Error(`Empty lane ${g.id}/${w.id}`);s+=w.pts.length-1}n+=g.rectangles.length,a+=g.mats.length}j0("lane segments",s,Ze.segments),j0("rectangles",n,Ze.rectangles),j0("mats",a,Ze.mats);const r=z0(Ze.segments),f=z0(Ze.segments),l=z0(Ze.rectangles),i=z0(Ze.rectangles),c=z0(Ze.rectangles),h=z0(Ze.mats),u={value:new Pt(0,0,0,0)};let v=0,d=0,p=0;for(const g of o.values()){const w=t.get(g.id);for(const y of[...w.keys()].sort()){const x=w.get(y);let S=0;for(let b=1;b<x.pts.length;b++){const[k,D]=x.pts[b-1],[G,W]=x.pts[b],I=Math.hypot(G-k,W-D);if(!(I>0&&Number.isFinite(I)&&x.hw>0))throw Error(`Invalid segment ${g.id}/${y}/${b-1}`);r.value[v].set(k,D,G,W),f.value[v++].set(x.hw,x.front,S,x.kind),S+=I}}for(const y of g.rectangles)l.value[d].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),i.value[d].set(y.a0,y.a1,y.c0,y.c1),c.value[d++].set(y.kind,y.y,0,0);for(const y of g.mats)h.value[p].set(y.x,y.z,y.along,y.angle),u.value.setComponent(p++,y.across)}function m(g,w,y){var S,b;const x=(b=(S=t.get(g))==null?void 0:S.get(w))==null?void 0:b.pts;if(!(x!=null&&x[y])||!x[y+1])throw Error(`Missing paving axis ${g}/${w}/${y}`);return{value:new Pt(...x[y],...x[y+1])}}return{segment:m,uniforms:{uLaneA:r,uLaneB:f,uRectA:l,uRectB:i,uRectC:c,uMatA:h,uMatAcross:u}}}const Fa=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ze.air}]; uniform vec4 uAirB[${Ze.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${io}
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
}`;class ja{constructor(o,t,s,n){Y(this,"rt");Y(this,"mat");Y(this,"frame",0);Y(this,"invVP",new Lt);j0("shaft air boxes",n.length,Ze.air),this.rt=Bt(o,t);const a=Array.from({length:Ze.air},()=>new Pt),r=Array.from({length:Ze.air},()=>new Pt);n.forEach((f,l)=>{a[l].set(f.cx,f.cz,f.halfLen,f.halfWidth),r[l].set(f.ax,f.az,f.density,f.height)}),this.mat=Ft(Fa,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Lt},uCam:{value:new X},uSunDir:{value:new X},uSunColor:{value:new be},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,r){const f=n.shadow.map;if(!f)return!1;const l=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=f.texture,l.uShadowMat.value.copy(n.shadow.matrix),l.uCam.value.copy(t.position),l.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=t.near,l.uFar.value=t.far,l.uGain.value=r,l.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,jt(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Wa=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${io}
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
}`;class Na{constructor(o,t,s){Y(this,"rt");Y(this,"mat");Y(this,"frame",0);this.rt=Bt(o,t),this.mat=Ft(Wa,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Lt},uProjInv:{value:new Lt},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const r=this.mat.uniforms;r.tColor.value=s,r.tDepth.value=n,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,jt(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Ua=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Va{constructor(o,t){Y(this,"renderer");Y(this,"sceneRT");Y(this,"width",2);Y(this,"height",2);Y(this,"preset",b0.balanced);Y(this,"caps");Y(this,"ao",null);Y(this,"shafts",null);Y(this,"ssr",null);Y(this,"bloom");Y(this,"exposure",new _a);Y(this,"comp");Y(this,"debugMat",Ft(Ua,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Y(this,"airs",[]);Y(this,"sun",null);Y(this,"sunColor",new be(1,1,1));Y(this,"shaftGain",1);Y(this,"flare",1);Y(this,"glareWorld",null);Y(this,"glareAmt",0);Y(this,"glareV",new X);Y(this,"hazeDensity",.03);Y(this,"hazeScale",1.1);Y(this,"preRender",[]);Y(this,"debug",null);Y(this,"fixedExposure",null);Y(this,"viewEV",0);Y(this,"sunUV",new X);Y(this,"sunTmp",new X);Y(this,"camera",null);Y(this,"shaftResV",new st(1,1));this.settings=t;const s=new bs({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=ys,s.outputColorSpace=Ss,s.shadowMap.enabled=!0,s.shadowMap.type=Ms,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=ke.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,r=t*s;const f=this.preset.maxPixels,l=Math.min(1,Math.sqrt(f/(a*r)))*n;a=Math.max(2,Math.round(a*l)),r=Math.max(2,Math.round(r*l)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var i,c,h,u;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(i=this.sceneRT)==null||i.dispose();const a=new ks(o,t);a.type=zs,this.sceneRT=new qn(o,t,{type:Fo,format:C1,count:2,samples:n,minFilter:ao,magFilter:ao,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((c=this.ao)==null||c.dispose(),this.ao=null,s.gtao!=="off"){const[v,d]=r(s.gtao==="half"?.5:1);this.ao=new Da(v,d)}(h=this.shafts)==null||h.dispose();const[f,l]=r(s.rayScale);if(this.shafts=new ja(f,l,s.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,s.ssr!=="off"){const[v,d]=r(s.ssr==="half"?.5:1);this.ssr=new Na(v,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Ea(o,t),this.comp?this.comp.resize(o,t):this.comp=new Ga(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const u of this.preRender)u(n,o,t);this.camera=t,ke.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const r=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let i=null;this.ao&&a.ao&&(this.ao.render(n,t,r,l),i=this.ao.rt.texture);let c=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let h=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,f,r,l),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,f,l,i,c,h,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const a=this.debugMat.uniforms;let r=o;a.uMode.value=0,this.debug==="ao"&&this.ao?(r=this.ao.rt.texture,a.uMode.value=0):this.debug==="shafts"&&this.shafts?(r=this.shafts.rt.texture,a.uMode.value=2,a.uScale.value=1):this.debug==="g"?(r=this.sceneRT.textures[1],a.uMode.value=2,a.uScale.value=1):this.debug==="depth"?(r=this.sceneRT.depthTexture,a.uMode.value=1):this.debug==="ssr"&&this.ssr?(r=this.ssr.rt.texture,a.uMode.value=2):this.debug==="bloom"?(r=this.bloom.output,a.uMode.value=2,a.uScale.value=1):this.debug==="hdr"&&(r=this.sceneRT.textures[0],a.uMode.value=2,a.uScale.value=.3),a.tSrc.value=r,jt(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const a=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),r=a.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new X(0,0,-1).applyQuaternion(this.camera.quaternion).dot(a)>0&&Math.abs(r.x)<.98&&Math.abs(r.y)<.98&&this.sunUV.set(r.x*.5+.5,r.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const a=this.glareWorld.clone().project(this.camera),r=this.glareWorld.clone().sub(this.camera.position),f=new X(0,0,-1).applyQuaternion(this.camera.quaternion);r.dot(f)>0&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95&&this.glareV.set(a.x*.5+.5,a.y*.5+.5,this.glareAmt)}this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const h of this.preRender)h(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let l=null;this.ao&&n.ao&&(this.ao.render(s,t,a,f),l=this.ao.rt.texture);let i=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let c=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,r,a,f),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,f,l,i,c,a,t,this.shaftRes()),this.comp.merged.texture}}const Ut=Math.PI/180;function $a(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,r=(357.528+.9856003*n)%360*Ut,f=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Ut,l=(23.439-4e-7*n)*Ut,i=Math.asin(Math.sin(l)*Math.sin(f)),c=Math.atan2(Math.cos(l)*Math.sin(f),Math.cos(f)),u=((280.46061837+360.98564736629*n)%360+t)*Ut-c,v=o*Ut,d=Math.sin(v)*Math.sin(i)+Math.cos(v)*Math.cos(i)*Math.cos(u),p=Math.asin(d),m=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(v)-Math.tan(i)*Math.cos(v))+Math.PI;return{elevation:p/Ut,azimuth:(m/Ut%360+360)%360}}function Ba(e){const o=e.elevation*Ut,t=e.azimuth*Ut;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ha(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Ut)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const Oa={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},R0={el:NaN,az:NaN},c0={el:NaN,az:NaN};function nn(e){const o=Oa[e],t=$a(new Date(o.when),va,ma);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(c0.el)&&Number.isFinite(c0.az)&&(t.elevation=c0.el,t.azimuth=c0.az),Number.isFinite(R0.el)&&(t.elevation=R0.el),Number.isFinite(R0.az)&&(t.azimuth=R0.az);const s=Ba(t),n=new X(s[0],s[1],s[2]).normalize(),a=Ha(e==="golden"?Math.min(t.elevation,ke.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new be(a[0],a[1],a[2]);return ke.uSunDir.value.copy(n),ke.uSunColor.value.copy(r),ke.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),ke.uSkyHorizon.value.setRGB(...o.horizon),ke.uSkyMid.value.setRGB(...o.mid),ke.uSkyZenith.value.setRGB(...o.zenith),ke.uSkyGlow.value.setRGB(...o.glow),ke.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:r}}const Ya=`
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
}`,Xa=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,sn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ya}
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
}`;function an(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?sn:sn.replace("layout(location = 1) out highp vec4 gNormal;","");return new A1({vertexShader:Xa,fragmentShader:s,defines:t,uniforms:{uSunDir:ke.uSunDir,uSunColor:ke.uSunColor,uSkyHorizon:ke.uSkyHorizon,uSkyMid:ke.uSkyMid,uSkyGain:e?ke.uSkyGain:{value:1},uExpTex:ke.uExpTex,uSkyZenith:ke.uSkyZenith,uSkyGlow:ke.uSkyGlow,uSkyGround:ke.uSkyGround,uSkyWarm:ke.uSkyWarm,uDisc:{value:60}},side:Cs,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ka{constructor(o){Y(this,"dome");Y(this,"cubeRT");Y(this,"cubeCam");Y(this,"capScene",new E1);Y(this,"pmrem");Y(this,"envRT",null);this.renderer=o;const t=new q1(1,3);this.dome=new Ie(t,an(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Ie(t,an(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Ps(128,{type:Fo,generateMipmaps:!1}),this.cubeCam=new Ds(.1,10,this.cubeRT),this.pmrem=new Ts(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ge{constructor(){Y(this,"pos",[]);Y(this,"nor",[]);Y(this,"uv",[]);Y(this,"idx",[]);Y(this,"seeds",[]);Y(this,"seed",0);Y(this,"extra",{});Y(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const l=this.extraSize[f],i=a&&a[f]?a[f]:new Array(l).fill(0);for(let c=0;c<l;c++)this.extra[f].push(i[c])}return r}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,r=0,f){const l=rn(o,t,n),i=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),c=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),h=this.vertex(o,l,a,r,f),u=this.vertex(t,l,a+i,r,f),v=this.vertex(s,l,a+i,r+c,f),d=this.vertex(n,l,a,r+c,f);this.tri(h,u,v),this.tri(h,v,d)}quadUV(o,t,s,n,a,r,f,l){const i=rn(o,t,n),c=this.vertex(o,i,a[0],a[1]),h=this.vertex(t,i,r[0],r[1]),u=this.vertex(s,i,f[0],f[1]),v=this.vertex(n,i,l[0],l[1]);this.tri(c,h,u),this.tri(c,u,v)}box(o,t,s,n,a,r){this.quad([o,t,r],[n,t,r],[n,a,r],[o,a,r],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,r],[n,t,s],[n,a,s],[n,a,r],r,t),this.quad([o,t,s],[o,t,r],[o,a,r],[o,a,s],-s,t),this.quad([o,a,r],[n,a,r],[n,a,s],[o,a,s],o,-r),this.quad([o,t,s],[n,t,s],[n,t,r],[o,t,r],o,s)}obox(o,t,s,n,a,r,f,l){const i=-n,c=s,h=a/2,u=r/2,v=(y,x)=>[o+s*y+i*x,t+n*y+c*x],d=v(-h,-u),p=v(h,-u),m=v(h,u),g=v(-h,u),w=(y,x)=>this.quad([y[0],f,y[1]],[x[0],f,x[1]],[x[0],l,x[1]],[y[0],l,y[1]],0,f);w(p,d),w(m,p),w(g,m),w(d,g),this.quad([d[0],l,d[1]],[g[0],l,g[1]],[m[0],l,m[1]],[p[0],l,p[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const r=[...o];for(const u of a)r.push(...u);const f=o.map(u=>new st(u[0],u[1])),l=a.map(u=>u.map(v=>new st(v[0],v[1]))),i=R1.triangulateShape(f,l),c=s?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const u of r){const v=n?n(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],t,u[1]],c,v[0],v[1])}for(const u of i){const v=r[u[0]],d=r[u[1]],p=r[u[2]];(d[0]-v[0])*(p[1]-v[1])-(d[1]-v[1])*(p[0]-v[0])<0===s?this.tri(h+u[0],h+u[1],h+u[2]):this.tri(h+u[0],h+u[2],h+u[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Wt;o.setAttribute("position",new Ke(this.pos,3)),o.setAttribute("normal",new Ke(this.nor,3)),o.setAttribute("uv",new Ke(this.uv,2)),o.setAttribute("aSeed",new Ke(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Ke(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Rn(this.idx,1):new Gn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function rn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],f=t[1]-e[1],l=t[2]-e[2];let i=n*l-a*f,c=a*r-s*l,h=s*f-n*r;const u=Math.hypot(i,c,h)||1;return i/=u,c/=u,h/=u,[i,c,h]}const Za=`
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
`,Qa=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ja=`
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
`;function je(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Es({...o,clearcoat:1}):new As(o);return t.shadowSide=Ht,t.onBeforeCompile=s=>{if(s.uniforms.uTime=ke.uTime,s.uniforms.uWind=ke.uWind,s.uniforms.uSunDir=ke.uSunDir,s.uniforms.uSunColor=ke.uSunColor,s.uniforms.uBounce=ke.uBounce,s.uniforms.uProbeOn=ke.uProbeOn,s.uniforms.uProbeA=ke.uProbeA,s.uniforms.uProbeB=ke.uProbeB,s.uniforms.uProbeC=ke.uProbeC,s.uniforms.uProbeD=ke.uProbeD,s.uniforms.uProbeOrigin=ke.uProbeOrigin,s.uniforms.uProbeSize=ke.uProbeSize,s.uniforms.uPcss=ke.uPcss,s.uniforms.uFlash=ke.uFlash,s.uniforms.uCoverA=ke.uCoverA,s.uniforms.uCoverB=ke.uCoverB,s.uniforms.uGroundBounce=ke.uGroundBounce,s.uniforms.uSkyWarm=ke.uSkyWarm,e.uniforms)for(const a of Object.keys(e.uniforms))s.uniforms[a]=e.uniforms[a];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Qa}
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
${Za}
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
      #endif`),n=n.replace("#include <lights_fragment_maps>",Ja),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function p0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function C(e,o,t){return o+(t-o)*e()}function xe(e,o,t){const[s,n]=ft(e,o);return new X(s,t,n)}const rt=e=>[e.x,e.y,e.z];function Be(e,o,t,s,n=s,a=6){const r=t.clone().sub(o).normalize(),f=r.clone().cross(Math.abs(r.y)>.9?new X(1,0,0):new X(0,1,0)).normalize(),l=r.clone().cross(f),i=c=>f.clone().multiplyScalar(Math.cos(c*2*Math.PI/a)).addScaledVector(l,Math.sin(c*2*Math.PI/a));for(let c=0;c<a;c++){const h=i(c),u=i(c+1);if(a>=6&&s>=.01)for(const[v,d,p]of[[o,s,-1],[t,n,1]]){const m=rt(r.clone().multiplyScalar(p)),g=e.vertex(rt(v),m,0,0),w=y=>e.vertex(rt(v.clone().addScaledVector(y,d)),m,y.dot(f)*d,y.dot(l)*d);e.tri(g,w(p>0?h:u),w(p>0?u:h))}e.quad(rt(o.clone().addScaledVector(h,s)),rt(o.clone().addScaledVector(u,s)),rt(t.clone().addScaledVector(u,n)),rt(t.clone().addScaledVector(h,n)))}}const e0=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function F1(e,o,t,s){function n(l,i,c){t(l,i,.005,.0015,3);const h=e()*.5;for(let u=0;u<11;u++){const v=u*2.4+i.x*.9,d=u%2===0||o>=.75,p=.06+e()*.085,m=.023+e()*.025,g=.035+e()*.086,w=.045+e()*.075,y=h+.18*e();d&&s(l.clone().lerp(i,u/10),v,p,m,g,w,y)}if(c&&e()<.34)for(let u=0;u<6;u++)s(i,u*1.047,.044,.03,.055+e()*.029,.025,c)}function a(l,i,c,h,u=0){for(let v=0;v<8;v++){const d=v*2.4+i,p=l.clone().add(e0(d,h*.58,c*(.34+e()*.31)));t(l,p,.017,.006,5);for(let m=0;m<5;m++){const g=d+m*.91-1.82,w=p.clone().add(e0(g,h*(.34+e()*.45),c*(.08+e()*.35)));n(p,w,u)}}}function r(l,i,c,h){t(l,i,.026,.017),t(i,c,.018,.009);for(let u=0;u<8;u++){const v=c.clone().lerp(i,e()**2),d=v.clone().add(e0(2.4*u,.19+e()*.24,e()*.45-.12));t(v,d,.009,.004,4);for(let p=0;p<4;p++)n(d,d.clone().add(e0(p*1.57,.12+e()*.15,e()*.43-.22)),h)}}function f(l,i,c){t(l,i,.133,.085,9);for(const h of c)t(i,h,.078,.051,9);for(let h=0;h<13;h++){const u=c[h%c.length],v=u.clone().add(e0(h*2.4,.23+e()*.23,.04+e()*.2)),d=v.clone().add(e0(h*2.4+.38,.39+e()*.64,.11+e()*.84));t(u,v,.042,.03),t(v,d,.03,.013);for(let p=0;p<12;p++){const m=d.clone().add(e0(p*2.4,.52,e()*.83-.31));t(d,m,.014,.004,4);for(let g=0;g<6;g++)n(m,m.clone().add(e0(g,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:f}}const cn=new X(0,1,0),mo=(e,o,t)=>new X(o*Math.cos(e),t,o*Math.sin(e));function er(e,o){const t=new Dt;t.name="W1-planting";let s=Ye(3090);const n=new Ge,a=new Ge,r=new Ge;function f(m,g,w,y,x,S,b,k=2){const D=mo(g+Math.PI/2,1,0),G=mo(g,w,x);n.seed=b;const W=D.clone().multiplyScalar(8e-4);let I=[m.clone().sub(W),m,m.clone().add(W)];for(let J=1;J<=k;J++){const re=J/k,de=m.clone().addScaledVector(G,re).addScaledVector(cn,-S*re*re),te=y*(.035+.965*Math.sin(re*Math.PI)**.64),ue=de.clone().addScaledVector(cn,-.24*te),Se=[ue.clone().addScaledVector(D,-te),de,ue.clone().addScaledVector(D,te)];for(let E=0;E<2;E++)n.quadUV(rt(I[E]),rt(Se[E]),rt(Se[E+1]),rt(I[E+1]),[E/2,(J-1)/k],[E/2,re],[(E+1)/2,re],[(E+1)/2,(J-1)/k]);I=Se}}const{climber:l,shrub:i,tree:c}=F1(()=>s(),o,(m,g,w,y,x)=>Be(a,m,g,w,y,x),f);for(let m=11.82;m<25.6;m+=.245+s()*.1)i(xe(m,-1.245,.678),m,.48+.22*s(),.235);s=Ye(4094428816);for(const[m,g,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=xe(m,-1.76,.67);for(let x=-2;x<=2;x++){const S=y.clone().lerp(xe(m+x*.38,-1.68,.69+g),.62),b=xe(m+x*.43,-1.63+s()*.21,.67+g+s()*.37);l(y,S,b,w)}}s=Ye(3092);for(let m=-3;m<=3;m++)l(xe(28.25,-1.76,.68),xe(28.25+m*.18,-1.8,1.46),xe(28.25+m*.41,-1.69,1.87+.17*s()),.91);s=Ye(3685289768);for(const m of[19.13,23.93,24.33]){const g=xe(m,-1.36,1.43+s()*.35);Be(a,xe(m+.09,-1.39,.67),g,.038,.023);for(let w=0;w<23;w++)f(g,w*2.4,.3+s()*.25,.058,.26+s()*.48,.14+w*.04,.735,8)}s=Ye(687629809);const h=xe(7.5,-1.83,2.36);Be(r,xe(7.26,-1.85,1.37),h,.165,.121,9);for(let m=0;m<17;m++){const g=m*2.4,w=h.clone().add(mo(g,.48,.71-m*.056));Be(a,h,w,.026,.015);for(let y=-8;y<=8;y++)f(w,g+y*.123,.69-.003*y*y,.047,.75-m*.044,.25+s()*.31,.33+s()*.29,4)}s=Ye(2770714907);for(let m=6.57;m<8.82;m+=.31)i(xe(m,-1.3,1.38),m,.19,.24,.81);s=Ye(724199201);const u=xe(11.84,-1.54,1.31);Be(r,xe(11.82,-1.54,.684),u,.14,.109,9);for(let m=0;m<19;m++){const g=m*2.4,w=.63+.15*s(),y=.95-.032*m;let x=u;for(let S=1;S<=20;S++){const b=S/20,k=u.clone().add(mo(g,w*b,y*b-.38*b*b));if(Be(a,x,k,.009,.007,3),S>=3)for(const D of[-1,1])f(k,g+D*1.12,.176*Math.sin(b*2.99),.011,.088,.045,.24);x=k}}s=Ye(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(xe(m,-1.45,.68),m,.9+.47*s(),.42,m<13?.81:.91);s=Ye(1925033327);const v=xe(13.43,2.26,2.57);c(xe(13.75,2.33,0),v,[xe(13.04,2.37,3.15),xe(13.79,2.13,2.96),xe(13.39,1.76,3.34)]);const d=je({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=Ht;const p=new Ie(n.build(),d);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,t.add(p);for(const[m,g,w]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const y=new Ie(g.build(),w);y.name=m,y.castShadow=y.receiveShadow=!0,t.add(y)}return t.userData.dispose=()=>{t.removeFromParent();for(const m of t.children)m instanceof Ie&&m.geometry.dispose();d.dispose()},t}const Ao=at(ft(0,0),[22.77,45.73]),y0=(e,o=0)=>ie(Ao,e,-o);function a0(e,o){const[t,s]=Ve(Ao,e,o);return[t,-s]}const r0=e=>.85-.04*ro((e-2)/42,0,1),Jt=[1.35,2.8],N0=Jt[0]-.38,qo=e=>{const o=ro((1.56-e)/.56,0,1);return Jt[0]-(Jt[0]-N0)*o*o},Bn=(e,o)=>We(e)-.39*ro((o-1)/4.3,0,1);function tr(e,o){const[t,s]=a0(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Uo(e,o);if(n>=qo(a)&&n<=Jt[1]&&a>=1&&a<=5.3)return Bn(n,a);if(n<=0&&Math.abs(a)<=1)return r0(t)}if(s<=1.85||Nt(e,o)[0]<=2&&t<2)return r0(t)}}function or(e,o){const[t,s]=a0(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[r,f]=Nt(e,o);return r<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[n,a]=Uo(e,o);return n<=.05&&Math.abs(a)<.76||n>qo(a)+.2&&n<Jt[1]-.2&&a>.65&&a<5.05}const Yt=.5,v0=_t.steps.end+.65;function nr(e,o){const t=[],s=([de,te],ue)=>[de,ue,te],n=(de,te,ue)=>s(ie(e,de,te),ue),a=(de,te,ue)=>s(ie(o,de,te),ue),r=_t.steps.width/2,f=_t.steps.risers[0],l=_t.steps.end,i=E0.planter.ring,c=s(i[5],0),h=s(i[4],0),u=s(i[3],0),v=n(f,-r,0),d=n(l,-r,Yt),p=n(v0,-r,Yt),m=n(v0,r,Yt),g=a(Fe.end,Fe.across[1],Yt),w=a(Fe.end,1.05,Yt),y=[-139.4,Yt,99.8],x=[-141.1,0,99.8],S=n(v0+1.6,-r,0),b=(de,te,ue,Se)=>t.push([de,te,ue],[de,ue,Se]);b(v,d,y,c),t.push([c,y,h],[h,y,u]),t.push([u,y,w]),b(d,p,x,y),t.push([p,S,x],[x,w,y]);const k=s(Vt(et,-1),We(et)),D=34.18,G=s(Vt(D,-1),We(D)),W=s(Vt(D,-1.45),0);t.push([x,k,w],[x,W,k],[k,W,G]),b(u,w,g,a(.62,Fe.across[1],0));const I=n(l,r,Yt),J=n(v0,1.6,0);b(d,I,m,p),b(p,m,n(v0+1.6,r,0),S),b(I,m,J,n(f,r,0)),t.push([m,J,n(v0+1.6,r,0)]);const re=t.map(([de,te,ue])=>{const Se=te[0]-de[0],E=te[2]-de[2],L=ue[0]-de[0],se=ue[2]-de[2],pe=Se*se-E*L,De=te[1]-de[1],ye=ue[1]-de[1],Te=(E*ye-De*se)/pe,me=(De*L-Se*ye)/pe,P=Math.hypot(Te,1,me),U=[Te/P,1/P,me/P];return{a:de,b:te,c:ue,dx:Se,dz:E,ex:L,ez:se,det:pe,normal:U}});return{height(de,te){if(!(de<-146||de>-135||te<87||te>102))for(const{a:ue,b:Se,c:E,dx:L,dz:se,ex:pe,ez:De,det:ye}of re){const Te=((de-ue[0])*De-(te-ue[2])*pe)/ye,me=((te-ue[2])*L-(de-ue[0])*se)/ye;if(Te>=-1e-8&&me>=-1e-8&&Te+me<=1+1e-8)return(1-Te-me)*ue[1]+Te*Se[1]+me*E[1]}},draw(de){for(const{a:te,b:ue,c:Se,det:E,normal:L}of re){const se=pe=>de.vertex(pe,L,pe[0],pe[2]);de.tri(se(te),se(E<0?ue:Se),se(E<0?Se:ue))}}}}const ln=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],sr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Hn=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],j1=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],W1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],N1=sr;function Vo(e){const[o,t,s,n]=Ys(e);return(a,r,f=0)=>{if(a<o-f||a>s+f||r<t-f||r>n+f)return!1;if(Kt(a,r,e))return!0;if(f>0){for(let l=0,i=e.length-1;l<e.length;i=l++)if(jn(a,r,...e[i],...e[l])<f)return!0}return!1}}const ar=Vo(N1),rr=Vo(j1),ir=Vo(Hn),cr=Vo(W1);function g1(e,o){return ir(e,o)||cr(e,o)}function lr(){const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24;function s(r,f){o.beginPath();for(const[l,i]of r)o.lineTo(l,i);o.closePath(),o.fillStyle=f,o.fill()}function n(r,f){o.strokeStyle=f,o.lineWidth=r,o.stroke()}for(const[r,f,l,i,c]of[[0,-189,8,N1,Hn],[1024,-141,80,j1,W1]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-f*t,-l*t),o.lineJoin="round",!r){const h=B1.surfaces.find(u=>u.id==="north-pool-lawn");s(h.outline,"#004000");for(const u of B1.surfaces)if(u.finish==="crazy-paving"){u.outline&&s(u.outline,"#400000");for(const v of u.lines??[]){o.beginPath();for(const[d,p]of v)o.lineTo(d,p);n(u.width,"#400000")}}}s(c,"#00ff00"),n(.1,"rgba(0,255,115,0.42)"),s(i,"#ffff00"),n(.055,"#00ff00"),o.globalCompositeOperation="lighter";for(let h=0;h<8;h++)n(.72+h*.03,"#00000e");o.restore()}const a=new G1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=ao,a}const[Qo,un]=Xt.gateway.points,K0=at(Xt.lane.from,[Xt.lane.to[0]-Xt.lane.from[0],Xt.lane.to[1]-Xt.lane.from[1]]),oo=at(Qo,[un[0]-Qo[0],un[1]-Qo[1]]),On=-Ve(oo,K0.ox,K0.oz)[1]/(oo.cx*K0.ax+oo.cz*K0.az),ot=at(ie(K0,On,0),[oo.cx,oo.cz]),tt=at(zt.foot,[zt.toward[0]-zt.foot[0],zt.toward[1]-zt.foot[1]]),qe=.6,ut=zt.end,u0=zt.risers,{foot:Jo,toward:fn}=_t.steps,co=at(Jo,[fn[0]-Jo[0],fn[1]-Jo[1]]),kt=at(so.axis.origin,so.axis.along),U1={id:"elena-south",name:"Calle Elena (south)",pts:[so.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},$t=at(Fe.foot,[Fe.toward[0]-Fe.foot[0],Fe.toward[1]-Fe.foot[1]]),Yn=nr(co,$t),V1=15.8,W0=[-154.45,99.4],Ro=ie($t,V1,0),Xe=at(W0,[Ro[0]-W0[0],Ro[1]-W0[1]]),wt=Math.hypot(Ro[0]-W0[0],Ro[1]-W0[1]),Xn={id:"eva-west",name:"Calle Eva",pts:[U1.pts[3],Fe.foot,ie($t,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Kn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],W0],hw:.85,front:2.3,walk:[0,99],kind:2},Rt=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xt.lane.from,Xt.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},U1,Kn,Xn],$e=at(xt.frame.origin,xt.frame.along),mt=xt.frame.length,Ae=xt.frame.halfWidth,Ee=xt.level.rise,no=Ee+2.65,To=.087,Go=.94,U0=.94,$1=xt.doors.map(e=>{const o=Math.max(e.along,xt.level.rampLength+U0+.26+e.width/2),t=e.width/2+.26+U0/2;return{...e,along:o,bays:[o-t,o+t]}});function w1(e,o,t=0){return Math.abs(o)<=Ae+Go-t&&$1.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<U0/2-t))}const go=d0.points.map(([e,o])=>Ve($e,e,o)),Qe={a0:mt,a1:(go[0][0]+go[1][0])/2,hw:Math.abs(go[0][1]-go[1][1])/2},ur={a0:-1.6},it={a0:Qe.a1,a1:Qe.a1+5,hw:1.7,path:.95},Je=at([-170.75,68.45],[.3,.954]),Mt=1.15,lt=7.4,Ue=1.45,At=qe+2.85,x1=[-176.66,20.09],b1=[-128.57,91.95],fr=-.16,Ce={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ct=[{id:"walk-apron",f:$e,a0:ur.a0,a1:.02,c0:-Ae,c1:Ae,kind:1,y:0},{id:"walkway",f:$e,a0:0,a1:mt,c0:-Ae,c1:Ae,kind:2,y:Ee},{id:"walk-court",f:$e,a0:Qe.a0,a1:Qe.a1,c0:-Qe.hw,c1:Qe.hw,kind:2,y:Ee},{id:"miguel",f:Je,a0:0,a1:lt,c0:-Ue,c1:Ue,kind:2,y:qe},{id:"junction",f:at([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:$e,a0:it.a0,a1:it.a1-.5,c0:-.95,c1:it.path,kind:1,y:Ee},{id:"miguel-return",f:Xe,a0:-.25,a1:wt,c0:-1.27,c1:1.27,kind:2,y:qe}];function hr(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=xt.level;return o>t[0]?Math.min(1,e/s)*Ee:Ee*n.filter(a=>e>=a).length/n.length}function dr(e,o){return e<0?0:e>=Fe.end?.5+(qe-.5)*Math.min(1,(e-Fe.end)/(V1-Fe.end)):o>=Fe.across[0]&&o<=Fe.across[1]?.5*Fe.risers.filter(t=>e>=t).length/Fe.risers.length:.5*e/Fe.end}function Zn(e,o){const t=na(e,o);if(t!==void 0)return t;const s=Js(e,o);if(s!==void 0)return s;const n=ca(e,o);if(n!==void 0)return n;const a=tr(e,o);if(a!==void 0)return a;const[r,f]=Ve($e,e,o);if(r>=0&&r<=mt&&Math.abs(f)<=Ae)return hr(r,f);if(w1(r,f))return Ee+To;if(r>mt&&r<=Qe.a1&&Math.abs(f)<=Qe.hw||r>Qe.a1&&r<=it.a1+.3&&Math.abs(f)<=it.hw+.3)return Ee;const[l,i]=Ve(co,e,o);if(l>=0&&l<=_t.steps.end&&Math.abs(i)<=_t.steps.width/2)return Yt*_t.steps.risers.filter(y=>l>=y).length/_t.steps.count;const c=Yn.height(e,o);if(c!==void 0)return c;const[h,u]=Ve(tt,e,o);if(h>0&&Math.abs(u)<2.2)return h>=ut?qe:u>=zt.across[0]?qe*u0.filter(y=>h>=y).length/u0.length:qe*h/ut;const[v,d]=Ve($t,e,o);if(v>=0&&v<V1+1.1&&Math.abs(d)<1.1)return dr(v,d);const[p,m]=Ve(Xe,e,o);if(p>-.5&&p<=wt&&Math.abs(m)<1.4)return qe;const[g,w]=Ve(Je,e,o);return g>-1&&g<lt+1&&Math.abs(w)<2||f0(Kn,e,o).d<2?qe:0}function f0(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],f=e.pts[a+1],l=f[0]-r[0],i=f[1]-r[1],c=Math.hypot(l,i);let h=((o-r[0])*l+(t-r[1])*i)/(c*c);h=Math.max(0,Math.min(1,h));const u=r[0]+l*h,v=r[1]+i*h,d=Math.hypot(o-u,t-v);d<s.d&&(s={d,s:n+h*c,side:Math.sign(l*(t-r[1])-i*(o-r[0]))}),n+=c}return s}function vt(e,o,t,s=0){const[n,a]=Ve(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function It(e,o,t,s,n){return[ie(e,o,s),ie(e,t,s),ie(e,t,n),ie(e,o,n)]}function pr(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],r=a[0]-n[0],f=a[1]-n[1],l=Math.hypot(r,f),i=r/l,c=f/l,h=-c*o,u=i*o,v=.02;if(t.push([[n[0]-i*v+h,n[1]-c*v+u],[a[0]+i*v+h,a[1]+c*v+u],[a[0]+i*v-h,a[1]+c*v-u],[n[0]-i*v-h,n[1]-c*v-u]]),s>0){const d=[];for(let p=0;p<16;p++){const m=p/16*Math.PI*2;d.push([n[0]+Math.cos(m)*o,n[1]+Math.sin(m)*o])}t.push(d)}}return t}function Gt(e,o,t,s){const n=o.map(([a,r,f])=>[a,s??r-t,f]);if(n.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(n[a],n[r],o[r],o[a])}}function Io(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let h=1;h<=t;h++){const u=o[h-1],v=o[h];for(let d=0;d<4;d++){const p=(d+1)%4;e.quad(u[d],u[p],v[p],v[d])}}const[s,n,a,r]=o[0];e.quad(r,a,n,s);const[f,l,i,c]=o[t];e.quad(f,l,i,c)}function hn(e,o){Io(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function y1(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const r=[n,...a].map((h,u)=>{const v=h[0],d=h.at(-1);d&&v[0]===d[0]&&v[1]===d[1]&&(h=h.slice(0,-1));const p=Do(h);if(!p)throw Error("Empty wall contour");return p>0==(u===0)?h:[...h].reverse()}),f=([h,u],v)=>{const[d,p]=ie(o,h,v);return[d,u,p]},l=r.map(h=>h.map(([u,v])=>new st(u,v))),i=R1.triangulateShape(l[0],l.slice(1)),c=r.flat();for(const h of[-1,1]){const u=e.vertexCount,v=[o.cx*h,0,o.cz*h];for(const d of c)e.vertex(f(d,h<0?t:s),v,...d);for(const[d,p,m]of i)h>0?e.tri(u+d,u+p,u+m):e.tri(u+d,u+m,u+p)}for(const h of r)h.forEach((u,v)=>{const d=h[(v+1)%h.length];e.quad(f(u,t),f(d,t),f(d,s),f(u,s))})}function Qn(e,o,t){const s=Ye(2708),n=e(je({key:"eva-leaf",params:{side:Ht},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new X(0,1,0),f=b=>b.toArray();function l(b,k,D,G=D*.65){const W=k.clone().sub(b).normalize(),I=W.clone().cross(Math.abs(W.y)>.96?new X(1,0,0):r).normalize(),J=W.clone().cross(I),re=D>.036?8:3;let de=b.clone().addScaledVector(I,D),te=k.clone().addScaledVector(I,G);for(let ue=1;ue<=re;ue++){const Se=Math.PI*2*ue/re,E=I.clone().multiplyScalar(Math.cos(Se)).addScaledVector(J,Math.sin(Se)),L=b.clone().addScaledVector(E,D),se=k.clone().addScaledVector(E,G);a.quad(f(de),f(L),f(se),f(te)),D>.024&&(a.quad(f(b),f(L),f(L),f(de)),a.quad(f(k),f(te),f(te),f(se))),de=L,te=se}}function i(b,k,D,G,W,I=0){if(D<.001)return;const J=Math.cos(k),re=Math.sin(k),de=b.clone().add(new X(J*D,G,re*D)),te=b.clone().lerp(de,.49);te.y+=D*.21,n.seed=I+s();for(const ue of[-1,1]){const Se=te.clone().add(new X(re*W*ue,-W*.38,-J*W*ue)),E=b.clone().lerp(de,.81).add(new X(re*W*ue*.66,D*.08,-J*W*ue*.66));n.quadUV(f(b),f(Se),f(E),f(de),[.5,0],[.5+ue*.5,.48],[.5+ue*.33,.81],[.5,1])}}function c(b,k,D,G=0){const W=s()*6;for(let I=0;I<D;I++){const J=k*(.51+.6*s());i(b,W+I*2.4,J,J*(s()*1.9-.96),J*(G?.43:.24),G)}}function h(b,k,D,G,W=0){const I=a.idx.length,J=n.idx.length;for(let re=0;re<G*(.55+t*.45);re++){const de=re*2.4,te=D*Math.sqrt(s()),ue=b.clone().add(new X(Math.cos(de)*te,k*(.5+s()*.51),Math.sin(de)*te));l(b,ue,.009,.003);for(let Se=1;Se<=3;Se++)c(b.clone().lerp(ue,Se/3),.067+D*.13,6);W&&s()<.23&&c(ue,.048,7,W)}b.x>N0-D-.12&&b.x<Jt[1]+D+.12&&b.z>1&&(a.idx.length=I,n.idx.length=J)}for(const[b,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=b;D<k;D+=.14)h(new X(D,We(D)+.05,1.31),.24+s()*.092,.111,9);for(let D=b+.51;D<k;D+=1.26+s()*.75)h(new X(D,We(D)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=b;D<k;D+=.26)h(new X(D,b>32?.66:We(b)+.26,b>32?-2.067:-1.26),.33+s()*.43,.17,14,s()<.5?2:1);function u(b,k,D,G,W){const I=b.clone().add(new X(Math.cos(k)*D,D*(.31+s()),Math.sin(k)*D));if(b.x<22?I.z=Math.max(-1.14,I.z):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),W>.035){const J=b.clone().lerp(I,.43);J.y-=.09*D,J.x+=.11*D*Math.sin(k),l(b,J,W,W*.83),l(J,I,W*.83,W*.64)}else l(b,I,W,W*.64);if(G)for(let J=0;J<3;J++)u(I,k+J*2.1+s(),D*.66,G-1,W*.56);else for(let J=0;J<4;J++)c(b.clone().lerp(I,.25*(J+1)),.263,9)}const v=new X(31.47,.82,-3.05),d=e(o.pot);for(let b=0;b<20;b++){const k=(D,G,W)=>[v.x+Math.cos(D*Math.PI/10)*G,W,v.z+Math.sin(D*Math.PI/10)*G];d.quad(k(b,.18,.82),k(b,.265,1.24),k(b+1,.265,1.24),k(b+1,.18,.82)),d.quad(k(b,.27,1.19),k(b,.27,1.26),k(b+1,.27,1.26),k(b+1,.27,1.19)),e(o.soil).quad(k(b,0,1.24),k(b+1,.27,1.24),k(b+1,.27,1.24),k(b,.27,1.24))}const p=new X(31.31,2.14,-2.91);l(v,p,.042);for(let b=0;b<8;b++)u(p,b*2.4,.23+.03*b,1,.018);h(new X(31.47,1.21,-3.05),.32,.21,14);const m=new X(17.34,.87,-1.31),g=new X(17.21,2.62,-1.21),w=new X(17.43,1.63,-1.26),y=[[m,.135],[m.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(g,.22),.099],[g,.078]];for(let b=0;b<12;b++){let k=function(D,G){const[W,I]=y[D],J=G*Math.PI/6;return f(W.clone().add(new X(Math.cos(J)*I,0,Math.sin(J)*I)))};for(let D=1;D<y.length;D++)a.quad(k(D-1,b),k(D,b),k(D,b+1),k(D-1,b+1));a.quad(f(g),k(4,b+1),k(4,b+1),k(4,b))}for(const b of[-1,1]){const k=w.clone().lerp(g,b<0?.39:.68),D=k.clone().add(new X(b*.24,.32,.055)),G=D.clone().add(new X(b*.46,.43,.19));l(k,D,.069,.054),l(D,G,.057,.039),u(G,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)u(g,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)u(g,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const k=new X(8.97+s()*.77,.83,-2.98+s()*.5),D=k.clone().add(new X(s()*.48-.24,1.1+s(),s()*.54-.27));l(k,D,.094,.063);for(let G=0;G<9;G++){const W=.5+b*.82+G*Math.PI+.24*s(),I=D.clone().add(new X(Math.cos(W)*s()*.83,.32+s()*.76,Math.sin(W)*s()*.87));l(D,I,.03,.015);const J=.29+s()*.73,re=.53+s()*.91,de=.213+s()*.14;n.seed=.18+s()*.77;const te=Math.cos(W),ue=Math.sin(W);for(const Se of[-1,1]){let E=I,L=I.clone().add(new X(ue*.005*Se,0,-te*.005*Se));for(let se=1;se<=9;se++){const pe=se/9,De=de*Math.pow(Math.sin(Math.PI*pe),.56),ye=.24*Math.sin(pe*Math.PI),Te=I.clone().add(new X(te*J*pe,re*pe+ye,ue*J*pe)),me=Te.clone().add(new X(ue*De*Se,-De*(.35+.27*Math.sin(pe*11+b)),-te*De*Se)),P=(se-1)/9;if(se===1||se===9||(G+3*b+se*2+Se)%13!==0)n.quadUV(f(E),f(Te),f(me),f(L),[.5,P],[.5,pe],[.5+.5*Se,pe],[.5+.5*Se,P]);else{const U=L.clone().lerp(me,.8);n.quadUV(f(E),f(Te),f(U),f(L),[.5,P],[.5,pe],[.5+.5*Se,pe],[.5+.5*Se,P])}E=Te,L=me}}}}function x(b,k,D,G){const W=b.clone().lerp(k,.68);b.x>33&&W.set(34.25,2.86,-2.02),W.x-=.16,l(b,W,.032),l(W,k,.024);for(let I=0;I<6;I++){const J=.28+.12*I,re=b.clone().lerp(W,J),de=I%2?1:-1,te=re.clone().add(new X((.09+s()*.21)*de,.21+s()*.19,b.z>0?-.06:.06));for(let ue=1;ue<=3;ue++){const Se=re.clone().lerp(te,ue/4),E=Se.clone().add(new X(de*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085));l(Se,E,.005,.002),c(E,.114,6),G&&I>2&&s()<.42&&c(E,.065,6,G)}l(re,te,.009),c(te,.14,9),c(re,.09,6)}for(const I of[-1,1]){let J=k;for(let re=1;re<=12;re++){const de=k.clone().addScaledVector(D,re*I/12);de.y+=.13*Math.sin(re*.75)+.16*Math.sin(re*.49+b.x)-.095*s(),l(J,de,.014);for(let te=0;te<6;te++){const ue=de.clone().add(new X(s()*.38-.19,s()*.66-.36,s()*.36-.18));l(de,ue,.004),c(ue,.134,8),c(de.clone().lerp(ue,.49),.113,5),G&&s()<.71&&c(ue,.099,9,G)}J=de}}}for(const[b,k,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,.925,1]])x(new X(b,We(b),k),new X(b,We(b)+2.06,k-.04),new X(b>27?.81:b===16.63?1.34:b===22?1.02:1.81,0,0),D);x(new X(28.87,.86,-1.22),new X(28.68,3.68,-1.19),new X(1.49,0,0),1),x(new X(33.73,.66,-2.05),new X(34.33,2.96,-.89),new X(0,0,1.32),1),x(new X(11.27,.77,-5.43),new X(11.24,2.67,-4.58),new X(0,0,1.68),1),x(new X(24.05,.63,1.69),new X(24.09,2.74,2.16),new X(0,0,1.23),1);for(let b=32.2;b<34.1;b+=.13){const k=new X(b,.68,-2.03);for(let D=0;D<13;D++)i(k,D*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const k=new X(b,We(16.3)+.295,-1.13);for(let D=0;D<9;D++)i(k,D*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const k=new X(b,.65,4.1);l(k,k.clone().addScaledVector(r,2.54),.048);for(let D=0;D<10;D++)h(k.clone().addScaledVector(r,.236*D),.36,D>7?.12:.23,13)}const S=new X(17.86,3.17,3.82);l(new X(18,.65,3.82),S,.103,.082);for(let b=0;b<14;b++){const k=b*2.4,D=Math.cos(k),G=Math.sin(k);let W=S;for(let I=1;I<=17;I++){const J=I/17,re=S.clone().add(new X(D*J*1.43,2.37*J-(1.1+b*.128)*J*J,G*J*1.43));l(W,re,.013*(1-J*.8));for(const de of[-1,1])i(re,k+de*1.24,.38*Math.sin(Math.PI*J)+.04,-.215*J,.032);W=re}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new X(b,We(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)h(new X(b,We(b)+.05,1.47+k*.125),.25+s()*.13,.092,7)}const[vr,wo]=F0,mr=`
  vec2 offsetMP=wp.xz-vec2(${ve(s0.ox)},${ve(s0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ve(s0.ax)},${ve(s0.az)})),
               dot(offsetMP,vec2(${ve(s0.cx)},${ve(s0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ve(I0.paving.along[0])} && mp.x<${ve(F0[0].a)} &&
       mp.y>=${ve(I0.paving.across[0])} && mp.y<=${ve(I0.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${F0.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${ve(e)} && mp.x<${ve(o)}) bounds=mix(vec2(${ve(t)},${ve(n)}),vec2(${ve(s)},${ve(a)}),(mp.x-${ve(e)})/${ve(o-e)});`).join("")}
    bool apron=mp.x>=${ve(Ko.along[0])} && mp.x<${ve(Ko.along[1])} && mp.y<${ve(Ko.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ve(p1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ve(wo.a)} && mp.x<${ve(wo.b)})
        right=mix(${ve(vr.s)},right,smoothstep(${ve(wo.a)},${ve(wo.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ve(p1.columns)}*pitch/(right-bounds.x),mp.x-${ve(F0[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,gr=new Pt($e.ox,$e.oz,$e.ax,$e.az),Jn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function dn(e=new be(1,1,1),o="stucco"){return je({key:o,uniforms:{uTint:{value:e},uWalkF:{value:gr},uStains:ke.uStains},surface:Jn+`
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
}`})}function wr(){return je({key:"painted",surface:Jn+`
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
}`})}const es=`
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
`;function xr(e){return je({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:lr()}},surface:es+Wn+Zs+`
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
    kind=eva.x<${ve(Le.ramp.end)} && eva.y>=${ve(Le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ve(Le.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ve(gt.miguelInset)};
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
    float pitch = upperEva ? ${ve(Le.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ve(gt.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ve(gt.aggregate)} : 0.115;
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
  ${mr}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function br(e="terracotta"){return je({key:e,surface:es+`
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
}`})}function yr(){return je({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Sr(){return je({key:"roof",surface:`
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
}`})}function xo(e=new be(.28,.14,.07),o="timber"){return je({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function S1(e,o){return je({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Mr(){return je({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function kr(){const e=je({key:"awning",surface:`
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
}`});return e.side=Ht,e}function e1(e="leaves",o=.55){const t=je({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Ht,t}function pn(e=new be(.2,.15,.11),o="bark"){return je({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function zr(){return je({key:"pot",surface:`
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
}`})}function _o(e=null,o=new be(.78,.78,.74),t="ceramic"){return je({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Pr(){return je({key:"coping",surface:`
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
}`})}function Dr(){return je({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Tr(){return je({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Cr(){return je({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Er(){return je({key:"water",physical:!0,surface:`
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
}`})}function Ar(){return je({key:"pooltile",physical:!0,surface:`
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
}`})}function vn(e=6){return je({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function qr(){const e=je({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Ht,e}function P0(e,o){return je({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Rr(){return je({key:"coir",surface:`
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
}`})}function Gr(){return je({key:"soilmound",surface:`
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
}`})}function Ir(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Io(o(s),Array.from({length:25},(l,i)=>{const c=-5.22+i*.052,h=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,h,c],[11.36,h,c],[11.36,2.69,c]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;t(a,11.51,11.55,i,i+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){t(s,11.65,11.78,l-.63,l+.63,4,5.92),t(a,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)t(a,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);t(s,11.55,11.79,l-.66,l+.66,5.73,5.85)}function r(l,i,c,h,u,v,d){const p=l-c/2,m=l+c/2,g=(x,S,b,k,D,G,W)=>t(x,S,b,i+(v>0?k:-D),i+(v>0?D:-k),h+G,h+W),w=d==="gate";w||g(e.glass,p,m,0,.035,0,u);for(const x of[p-.06,m])g(s,x,x+.06,-.012,w?.11:.122,-.04,u+.065);if(g(s,p-.09,m+.09,0,.11,u,u+.085),g(e.terracotta,p-.08,m+.08,0,.14,-.04,0),d==="grille"){for(let x=p;x<=m;x+=.106)g(n,x,x+.016,.118,.134,0,u);for(const x of[0,.19,u*.53,u-.18,u-.025])g(n,p,m,.104,.126,x,x+.024);for(const x of[p,m-.032])g(n,x,x+.032,.035,.14,0,u);g(a,l-.024,l+.024,.034,.06,0,u);return}const y=Math.ceil(c/.088);for(let x=0;x<y;x++){const S=p+x*c/y;g(x%5===1?e.timberBench:a,S,S+c/y-.003,.034,.063,.01,u)}for(const x of[p,l-.024,m-.048])g(a,x,x+.048,.06,.081,0,u);if(w){for(const x of[.01,u-.13])g(a,p,m,.064,.085,x,x+.112);g(e.brass,m-.14,m-.084,.064,.108,.89,1.04),g(e.steel,m-.22,m-.085,.106,.135,.96,.985)}else for(let x=.07;x<u-.06;x+=.06)g(a,p+.04,m-.04,.061,.09,x,x+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(l,i,c,1.58,1.55,1,"grille");for(const[l,i,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(l,i,c,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,l,i,c-.22,c+.108,6.18,6.36),t(s,l,i,c-.16,c+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])t(a,l,l+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){t(s,l,l+.17,-1.86,-1.67,.59,3.2);for(const i of[.62,1.55,2.89])t(s,l>31&&i<1?32:l-.03,l+.2,-1.9,-1.64,i,i+.08)}Io(o(s),Array.from({length:43},(l,i)=>{const c=Math.cos(Math.PI*(1-i/42)),h=30.845+1.155*c,u=3.12-.63*(1-Math.sqrt(1-c*c));return[[h,u,-2.08],[h,3.15,-2.08],[h,3.15,-1.765],[h,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])t(s,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,l,i,.947,1.08,.41,.91),t(s,l,i,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])t(n,l,l+.02,i,i+.02,2.58,2.89);const f=S1(new be(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";for(let l=0;l<48;l++){let i=function(d,p,m){const g=29.99+Math.cos(d)*p;return[g,We(g)+m,-.63+Math.sin(d)*p]},c=function(d,p,m,g){const w=o(f);w.quad(i(h,d,m),i(u,d,m),i(u,p,m),i(h,p,m)),w.quad(i(h,p,g),i(h,p,m),i(u,p,m),i(u,p,g)),d>0&&w.quad(i(u,d,g),i(u,d,m),i(h,d,m),i(h,d,g))};const h=l*Math.PI/24,u=(l+1)*Math.PI/24,v=o(f);v.quad(i(h,0,.003),i(u,.192,.003),i(u,.192,.003),i(h,.192,.003)),v.quad(i(h,.192,-.01),i(h,.192,.003),i(u,.192,.003),i(u,.192,-.01));for(const d of[.033,.073,.113,.146,.181])c(d,d+.008,.007,.003);if(l%3===0){const[d,p,m]=i(h,.166,.003);t(e.steel,d-.005,d+.005,m-.005,m+.005,p-.001,p+.003)}}for(let l=-7;l<=7;l++){const i=29.99+l*.017,c=Math.sqrt(.138**2-(i-29.99)**2);t(f,i-.0025,i+.0025,-.63-c,-.63+c,We(i)+.002,We(i)+.0055)}for(const[l,i,c]of[[0,9.79,-1.06],[0,N0,1.06],[Jt[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let h=l;h<i;h+=.54){const u=Math.min(i,h+.54);t(s,h,u,c-.06,c+.06,.21,We(h)+.114),t(s,h,u,c-.049,c+.049,We(h)+.112,We(h)+.124)}for(const l of[.45,26.08]){const i=We(l);for(let c=0;c<57;c++)t(f,l-.055,l+.055,-1+c*.035,-.982+c*.035,i-.004,i+.007);for(const c of[l-.066,l+.055])t(f,c,c+.011,-1,1,i-.008,i+.008)}for(const[l,i,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const h=We(l)+(l<4?.075:.007);t(f,l-c/2,l+c/2,i-c*.42,i+c*.42,h-.03,h),t(f,l-c*.46,l+c*.46,i-c*.38,i+c*.38,h,h+.004);for(let u=-5;u<=5;u++){const v=l+u*c*.075;t(f,v-.004,v+.004,i-c*.34,i+c*.34,h+.004,h+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=We(l),h=l===1.8?2.83:.61;if(t(e.ironGreen,l-.065,l+.065,i-.065,i+.065,c,c+h),t(e.lanternPane,l-.11,l+.11,i-.11,i+.11,c+h-.16,c+h+.042),t(n,l-.133,l+.133,i-.133,i+.133,c+h+.04,c+h+.086),h>1){for(let u=0;u<9;u++){const v=.18-.017*u;t(n,l-v,l+v,i-v,i+v,c+h+.086+u*.02,c+h+.106+u*.02)}t(e.steel,l-.16,l+.16,i-.02,i+.086,c+2.28,c+2.39)}}}const ts=()=>je({key:"eva-pressed-clay",surface:Ks+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ve(Le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ve(Le.face.porch)};
  bool tread=face==${ve(Le.face.tread)};
  float approach=smoothstep(${ve(Le.blendStart)},${ve(Le.end)},uv.x);
  float pitch=(porch||tread)?${ve(Le.porch.pitch)}:${ve(Le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ve(Le.porch.halfJoint)}:mix(${ve(Le.clay.halfJoint)},${ve(Le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ve(Le.clay.halfBand)} && abs(uv.y)<=1.){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),os=()=>je({key:"eva-lime",surface:`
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
}`}),ns=()=>je({key:"eva-earth",surface:`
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
}`});function _r(e,o=1,t=!0){const s=new Dt;s.name="W2",s.position.set(nt.ox,0,nt.oz),s.rotation.y=Math.atan2(-nt.az,nt.ax);const n=ts(),a=os(),r=ns(),f=new Map;function l(x){return f.has(x)||f.set(x,new Ge),f.get(x)}function i(x,S,b,k,D,G,W){l(x).box(S,G,k,b,W,D)}function c(x,S,b,k,D,G=0,W=!1){const I=[S,...Y0.filter(re=>re>S&&re<b),b];function J(re,de){return[re,We(re)+G,de+(W?dt(re):0)]}for(let re=1;re<I.length;re++){const de=I[re-1],te=I[re];l(x).quadUV(J(de,k),J(de,D),J(te,D),J(te,k),[de,k],[de,D],[te,D],[te,k])}}let h=0;for(const x of Le.drains)c(n,h,x-Le.drainHalfWidth,-1,1),c(e.ironBlack,x-Le.drainHalfWidth,x+Le.drainHalfWidth,-1,1),h=x+Le.drainHalfWidth;c(n,h,et,-1,1,0,!0);const u=x=>{const[S,b]=Ve(nt,...ie($t,Le.ramp.end,-x));return[S,.5,b]};l(n).quadUV([et,We(et),dt(et)-1],[et,We(et),dt(et)+1],u(1.05),u(-1.05),[et,-1],[et,1],[et+Le.gate-Le.ramp.end,1.05],[et+Le.gate-Le.ramp.end,-1.05]),c(e.lawn,0,9.9,-6,-1,.07);for(const[x,S,b]of[[0,N0,3.6],[Jt[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])c(r,x,S,1,b,.06);for(const[x,S,b]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){c(n,x,S,1,b);for(const k of[x-.11,S])i(a,k,k+.11,1.1,b,.25,We(k)+.115)}c(n,20.78,23.61,-1.5,-1),c(n,11.45,16.3,-1.82,-1),c(n,9.9,11.45,-5.15,-1),i(a,9.79,9.9,-6,-1,.26,We(9.9)+.12),c(r,9.9,11.45,-6,-5.15,.06),i(a,9.9,11.45,-5.25,-5.15,.26,.918),c(n,24.24,29.5,1,1.24),i(a,24.32,28.55,1.21,3.24,.3,.67);function v(x,S,b,k,D=2){i(a,x,S,b,k,0,We((x+S)/2)+D)}v(2.9,3.12,3.6,10.1);for(const x of[6.5,10.84,15.19])v(x,x+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),i(e.timber,6.025,6.975,3.58,3.67,.73,2.69),i(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),i(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),i(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),i(a,11.92,12.94,-3.52,-1.8,2.91,6.45),i(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),i(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[x,S]of[[16.3,20.78],[23.61,29.54]]){i(e.painted,x,S,-1.5,-1,0,We(x)+.29);const k=We(x)+.29;i(r,x+.066,S-.066,-1.5+.01,-1.078,k,k+.022),i(a,x,S,-1.078,-.992,k,k+.067);for(const D of[x,S-.066])i(a,D,D+.066,-1.5,-1.078,k,k+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),i(a,29.68,32,-3.51,-1.8,3.13,6.31);function d(x,S,b,k,D,G,W=Le.face.tread){const I=l(e.terracotta),J=[[x,G,b],[x,G,k],[S,G,k],[S,G,b]],re=J.map(([te,,ue])=>[te,D,ue]);I.quad(re[3],re[2],re[1],re[0]);for(let te=0;te<4;te++){const ue=(te+1)%4;I.quad(re[te],re[ue],J[ue],J[te])}const de=l(n);de.seed=W,de.quadUV([x,G,b],[x,G,k],[S,G,k],[S,G,b],[x,b],[x,k],[S,k],[S,b]),de.seed=Le.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,Le.face.porch),i(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),i(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.58,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82),Gt(l(e.rubber),[[30.82,.82,-1.8],[30.82,We(30.82),dt(30.82)-1],[32,We(32),dt(32)-1],[32,.82,-1.8]],0,.32);for(const[x,S,b]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const k=(G,W)=>[G,We(G),W],D=G=>dt(G)-1;l(n).quadUV(k(x,b),k(x,D(x)),k(S,D(S)),k(S,b),[x,b-dt(x)],[x,-1],[S,-1],[S,b-dt(S)])}function p(x,S,b,k,D,G){const W=(I,J)=>[I,We(I)+D,J];Gt(l(G),[W(x,k),W(x,dt(x)-1-b),W(S,dt(S)-1-b),W(S,k)],0,.25)}const m=34.18,g=(x,S)=>[x,We(x)+.19,S];p(32.08,m-.08,0,-2.27,.17,a),Gt(l(r),[g(32.08,-2.27),g(32.08,dt(32.08)-1.081),g(m-.08,dt(m-.08)-1.081),g(m-.08,-2.27)],.02);for(const x of[32,m-.08])p(x,x+.08,0,-2.27,.24,a);const w=(x,S)=>[x,We(x)+.24,dt(x)-1-S];Gt(l(a),[w(32.08,.081),w(32.08,0),w(m-.08,0),w(m-.08,.081)],.07),p(m,et,0,-1.96,.17,a),v(34.18,et,-2.32,-1.91,2.27);const y=et-32.94;l(a).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),c(n,29.5,et,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),i(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Io(l(e.painted),Array.from({length:31},(x,S)=>{const b=24.82+S*.047,k=2.91-.31*(b-25.5)**2;return[[b,2.66,.98],[b,k,.98],[b,k,1.32],[b,2.66,1.32]]}));for(const x of[24.9,26.02])i(a,x,x+.11,.986,1.31,.32,2.69);for(const[x,S]of[[24.24,24.9],[26.13,28.42]])i(a,x,S,1.006,1.262,2.61,2.716);i(a,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),i(a,28.65,29.84,1.04,3.42,3.01,6.26),i(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),i(e.painted,28.65,29.84,.93,1.96,.45,.71),i(e.painted,28.65,29.84,1.22,1.96,.71,.87),i(a,28.42,28.65,1.04,3.43,.42,6.26),i(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),i(a,32.04,32.94,.46,3.42,2.7,6.26),i(e.terracotta,32.04,32.94,.43,.66,.4,.57),i(a,31.91,32.04,.46,1.02,.31,6.26),i(a,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),Ir(e,l,i),t&&Qn(l,e,o);for(const[x,S]of f){const b=new Ie(S.build(),x);b.name=x===n?"W2-clay":x===a?"W2-lime":x===r?"W2-earth":"W2-"+(Object.keys(e).find(k=>e[k]===x)??(x.name||"leaves")),b.castShadow=b.receiveShadow=!0,s.add(b)}return s}function Lr(e,o){const t=new Dt;t.name="W2-planting",t.position.set(nt.ox,0,nt.oz),t.rotation.y=Math.atan2(-nt.az,nt.ax);const s=new Map;Qn(r=>(s.has(r)||s.set(r,new Ge),s.get(r)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([r,f])=>{const l=new Ie(f.build(),r);return l.name="W2-"+(Object.keys(e).find(i=>e[i]===r)??"leaves"),l.castShadow=l.receiveShadow=!0,t.add(l),l});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const r of a)r.geometry.dispose(),n.has(r.material)||r.material.dispose()},t}function t1(e,o,t,s,n,a=n*.86){const[r,f]=ie(o,t,s);return{id:e,x:r,z:f,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:bo,across:yo}=xt.pebbleMat,ss={id:"B0",lanes:Rt,rectangles:ct,mats:[t1("walkway",$e,(bo[0]+bo[1])/2,(yo[0]+yo[1])/2,(bo[1]-bo[0])/2,(yo[1]-yo[0])/2),t1("inner",Xe,4.85,0,.76),t1("miguel",Je,4.9,0,.8)]};function o1(e){return{value:new Pt(e.ox,e.oz,e.ax,e.az)}}function Fr(e){const o=La(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:o1($t),uSouth:o1(kt),uGateway:o1(ot),uDeck:{value:new Pt(Ce.x0,Ce.x1,Ce.z0,Ce.z1)}}}function w0(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function as(e){return w0(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const o0={cervantes:I1(0),west:ft(2,0),eva:Vt(0),east:Vt(et),south:Zt(0,0),alberto:ft(q0,0)},S0=[{id:"B0",bounds:X0,joins:["cervantes","east","south","alberto"],surface:ss},{id:"E1",bounds:w0([o0.alberto,ft(No,0)],6),joins:["alberto"]},{id:"W1",bounds:w0([o0.west,o0.cervantes,ft(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:w0([y0(-2,-2),y0(-2,10.5),y0(53,-2),y0(53,10.5),o0.west,o0.eva],3),joins:["west","eva"]},{id:"W2",bounds:w0([o0.eva,o0.east],4),joins:["eva","east"]},{id:"MP2",bounds:w0(F0.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[Zt(e,t),Zt(e,s),Zt(o,n),Zt(o,a)]),4),joins:["south"]}],Z0=as(S0.map(e=>e.bounds)),jr={x0:-245,x1:-75,z0:-35,z1:135},rs=as([jr,pa,w0([[Z0.x0,Z0.z0],[Z0.x1,Z0.z1]],12)]),Wr=S0.flatMap(e=>e.surface?[e.surface]:[]);function Nr(e,o,t){const s=[{id:"W1",build:()=>er(o,t)},{id:"W2",build:()=>Lr(o,t)}],n=new Set(S0.map(r=>r.id));if(n.size!==S0.length)throw Error("Duplicate section ID");for(const[r,[f,l]]of Object.entries(o0)){const i=S0.filter(c=>c.joins.includes(r));if(i.length!==2||i.some(({bounds:c})=>f<c.x0||f>c.x1||l<c.z0||l>c.z1))throw Error("Unpaired or uncovered join "+r)}const a=s.map(({id:r,build:f})=>{if(!n.delete(r))throw Error("Unknown or duplicate garden "+r);const l=S0.find(u=>u.id===r).bounds;let i;function c(){i==null||i.userData.dispose(),i=void 0}function h(u,v,d){const p=Math.hypot(Math.max(0,l.x0-u,u-l.x1),Math.max(0,l.z0-v,v-l.z1));if(!i&&p<=26)i=f(),e.add(i),i.updateWorldMatrix(!0,!0);else if(i&&p>(d?26:32))c();else return!1;return!0}return{update:h,release:c}});return{update(r,f,l=!1){let i=!1;for(const c of a)c.update(r,f,l)&&(i=!0);return i},dispose(){for(const r of a)r.release()}}}function Ur(){const e=O1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;O1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Vr(e,o,t,s){const n=s??Z0,a=s??rs,r=new X((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const f=r.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(f),l.lookAt(r),l.updateMatrixWorld(!0);const i=l.matrixWorldInverse.copy(l.matrixWorld).invert(),c=s?[s]:S0.map(G=>G.bounds);let h=1/0,u=-1/0,v=1/0,d=-1/0;const p=new X;for(const G of c)for(const W of[G.x0-3,G.x1+3])for(const I of[G.z0-3,G.z1+3])for(const J of[s?-4:-.5,8])p.set(W,J,I).applyMatrix4(i),h=Math.min(h,p.x),u=Math.max(u,p.x),v=Math.min(v,p.y),d=Math.max(d,p.y);let m=1/0,g=-1/0;for(const G of[a.x0,a.x1])for(const W of[a.z0,a.z1])for(const I of[s?-4:-1,14])p.set(G,I,W).applyMatrix4(i),m=Math.min(m,-p.z),g=Math.max(g,-p.z);l.left=h,l.right=u,l.bottom=v,l.top=d,l.near=Math.max(.5,m-5),l.far=g+5,l.updateProjectionMatrix();const w=u-h,y=d-v,x=t/Math.max(w,y),S=Math.min(t,Math.max(256,Math.ceil(w*x/64)*64)),b=Math.min(t,Math.max(256,Math.ceil(y*x/64)*64));e.shadow.mapSize.set(S,b),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const k=l.far-l.near,D=Math.max(w,y)/t;return e.shadow.bias=-.05/k,e.shadow.normalBias=D*2.6,e.shadow.radius=1,ke.uPcss.value.set(k,D,2*Math.tan(.265*Math.PI/180),14),{range:k,texelM:D}}const mn="villacana-pilot-settings-v2";class gn{constructor(o={}){Y(this,"value");Y(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(mn)??"{}")}catch{}this.value={...on,...t,...o},this.value.quality in b0||(this.value.quality=on.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(mn,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function $r(){const{scene:e}=await new vs().loadAsync(qs("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(i0.x,i0.soil-.012,i0.z),e.rotation.y=i0.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Ie))return;const t=o.material,s=t.name==="banana-leaf";o.material=je({key:t.name,params:{side:Ht,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}function Br(e,o){const t=Ye(2446),s=o(e.bark),n=o(je({key:"e1-garden",params:{side:Ht},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=F1(t,.65,(u,v,d,p,m)=>Be(s,u,v,d,p,m),(u,v,d,p,m,g,w)=>{const y=new X(-Math.sin(v),0,Math.cos(v)).multiplyScalar(p*.5),x=u.clone().add(new X(Math.cos(v)*d,m-g,Math.sin(v)*d)),S=u.clone().lerp(x,.48);S.y+=g*.26,n.seed=w,n.quad(rt(u),rt(S.clone().add(y)),rt(x),rt(S.sub(y)))}),{pollardedTree:r,floweringShrub:f,lantern:l}=X1.furtherNorthLawn,i=xe(r.s,r.o,Re+1.78);Be(s,xe(r.s,r.o,Re),i,.21,.16,9);for(let u=0;u<7;u++){const v=xe(r.s+.48*Math.cos(u*2.4),r.o+.46*Math.sin(u*2.4),Re+2.25+t()*.44);Be(s,i,v,.11,.064,8),a.shrub(v,u,.42,.21)}a.shrub(xe(f.s,f.o,Re),f.s,f.height,f.radius,1.2);for(const u of[-1,1])a.climber(xe(104.2+u*.83,-4.35,Re),xe(104.2+u*.76,-4.38,1.43),xe(104.2+u*1.63,-4.39,1.83),1.25);const c=o(e.ironGreen);Be(c,xe(l.s,l.o,Re),xe(l.s,l.o,l.height+Re),.048,.033,10),Be(c,xe(l.s,l.o,l.height+Re),xe(l.s,l.o,l.height+Re+.08),.09,.2,8),Be(o(e.ceramicWhite),xe(l.s,l.o,l.height+Re+.08),xe(l.s,l.o,l.height+Re+.35),.15,.21,8),Be(c,xe(l.s,l.o,l.height+Re+.35),xe(l.s,l.o,l.height+Re+.55),.26,.017,8);const h=o(e.timberGreen);for(const u of X1.candelabraCacti.items){const v=xe(u.s,u.o,.88);Be(s,xe(u.s,u.o,-.36),v,u.trunkRadius,u.trunkRadius*.68,9);for(let d=0;d<22;d++){const p=d*2.4,m=(.12+.32*t())*u.spread,g=u.s+Math.cos(p)*m,w=u.o+Math.sin(p)*m*.68,y=xe(g,w,1.5+t()*.61),x=xe(g,w,u.height-.9*t());Be(h,v,y,.105,.086,6),Be(h,y,x,.091,.045,6);const S=xe(g+.19*Math.cos(p),w+.19*Math.sin(p),y.y+.35);Be(h,y,S,.071,.056,6),Be(h,S,xe(g+.19*Math.cos(p),w+.19*Math.sin(p),x.y-.26),.055,.027,6)}}return a}const Hr=()=>je({key:"e1-clay",surface:Wn+`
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
}`});function Or(e,o){const t=new Dt;t.name="E1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Ge),s.get(d)}function a(d,p,m){const[g,w]=ft(d,p);return[g,m,w]}function r(d,p,m,g,w,y,x,S=x){Gt(n(d),[a(p,g,x),a(p,w,x),a(m,w,S),a(m,g,S)],0,y)}const f=n(o),l=[[q0,0],[q0+.5,-.012],[90.8,-.012],[93.1,Re-.014],[128,Re-.014],[130,0]];for(let d=1;d<l.length;d++){const[p,m]=l[d-1],[g,w]=l[d];f.quad(a(p,-6,0),a(p,-5,m),a(g,-5,w),a(g,-6,0)),f.quad(a(p,-5,m),a(p,2,m),a(g,2,w),a(g,-5,w)),f.quad(a(p,2,m),a(p,3,0),a(g,3,0),a(g,2,w))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const i=Hr();r(i,q0,H0,-.95,.95,-.4,0),r(i,H0,to,O0,.95,-.4,0,Re);for(const[d,p]of[H0,g0[1],g0[0]].entries()){const m=[g0[1],g0[0],to][d],g=C0((p+m)/2,-.4);r(e.stucco,p,m,-.95,O0,-.4,g-.032);const w=d===2?m:m-.085;r(i,p,w,-.95,O0,g-.032,g),w<m&&r(e.junctionStone,w,m,-.95,O0,g-.032,g)}r(i,to,96.6,-.95,.95,-.4,Re),r(i,94.6,96.6,-2,-.95,-.4,Re),r(i,96.6,128,-.95,.95,-.4,Re),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,Re);const c=Ho.gardenWall;r(e.stucco,...D0(c.s),-4.76,-4.54,-.4,Re+c.heightStart,Re+c.heightEnd),r(e.stucco,...D0(c.s),-4.23,-4.07,-.4,Re+.15,Re+.38),r(e.stucco,q0,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+C0(93,.6));for(const d of[83.5,90]){r(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)r(e.timber,d-.45+p*.114,d-.344+p*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const p=c.door.s-.575+d*.048,m=g=>Math.sqrt(Math.max(0,g*g-(p+.024-c.door.s)**2));r(e.painted,p,p+.048,-4.55,-4.46,Re,Re+1.58+m(.58)),Math.abs(p+.024-c.door.s)<.46&&r(e.timberDark,p,p+.047,-4.47,-4.44,Re,Re+1.49+m(.46))}const h=Br(e,n);for(const d of An.planters){const[p,m]=d.s;if(p<71||m>No)continue;const[g,w]=[...d.o].sort((S,b)=>S-b),y=S=>Math.max(C0(S,g),C0(S,w),C0(S,.5))+d.height,x=[p,H0,...g0.slice().reverse(),m].filter(S=>S>=p&&S<=m);for(let S=1;S<x.length;S++){const b=x[S-1],k=x[S];r(e.painted,b,k,g,w,-.4,y(b),y(k));const D=Math.min(.055,(w-g)*.2);r(e.soil,b+.025,k-.025,g+D,w-D,-.38,y(b)+.006,y(k)+.006);const G=d.height>.3||d.id==="cervantes-alberto-corner-bed";G&&d.coping!=="brick"&&r(e.foliageCore,b+.008,k-.008,g+.074,w-.074,Math.min(y(b),y(k)),y(b)+.89,y(k)+.89);const W=Math.ceil((k-b)/.5);for(let I=0;I<W;I++){const J=(I+.5)/W,re=b+(k-b)*J,de=xe(re,(g+w)/2,y(b)*(1-J)+y(k)*J);h.shrub(de,re,d.coping==="brick"?.36:G?1.16:.44,Math.min(.315,(w-g)*.4),G?0:1.25)}}d.coping==="brick"&&r(e.terracotta,p,m,g-.015,g+.135,y(p),y(p)+.038)}const u=Ho.seatPillar;r(e.stucco,...D0(u.s),-1.8,-.95,-.4,Re+u.seatHeight),r(e.stucco,...D0(u.s),-1.8,-1.37,Re+u.seatHeight,Re+u.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,Re+u.pillarHeight,Re+u.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,Re+.54,Re+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,Re+.57,Re+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Re+1.15,Re+1.36);const v=Ho.brickSteps;for(let d=0;d<v.risers;d++){const p=-.95-d*.28,m=Re+v.totalRise*(d+1)/v.risers;r(e.painted,...D0(v.s),p-.28,p,-.4,m-.036);for(let g=0;g<6;g++){const w=v.s[0]+g*.126;r(e.terracotta,w,w+.124,p-.28,p+.015,m-.036,m)}}r(e.terracotta,...D0(v.s),-2.18,-1.79,-.4,Re+v.totalRise);for(const[d,p]of s){const m=new Ie(p.build(),d);m.receiveShadow=!0,m.castShadow=d!==o,m.name="E1-"+d.name,t.add(m)}return t}function D0(e){return[e[0],e[1]]}function Yr({x0:e,x1:o,z0:t,z1:s}){const n=new _0([[e,-s],[e,-t],[o,-t],[o,-s]].map(([a,r])=>new st(a,r)));return n.holes.push(new Rs([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([a,r])=>{const[f,l]=ft(a,r);return new st(f,-l)}))),new Gs(n).rotateX(-Math.PI/2)}function Xr(e){const o=new Dt;o.name="D2";const t=je({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(w){return s.has(w)||s.set(w,new Ge),s.get(w)}function a(w,y,x=r0(w)){const[S,b]=y0(w,y);return[S,x,b]}const r=[[-70,2],[-2,2],[...a0(...ft(2,-1.03))],[...a0(...ft(2,1.03))],[2,6.49],[44,6.49],[...a0(...Vt(0,-1))],[...a0(...Vt(0,1))],[...a0(...Vt(0,3.6))],[51,2],[105,2]];for(let w=1;w<r.length;w++){const[y,x]=r[w-1],[S,b]=r[w];n(t).quadUV(a(y,-2.4),a(S,-2.4),a(S,b),a(y,x),[y,-2.4],[S,-2.4],[S,b],[y,x]),n(e.stucco).quad(a(y,x),a(S,b),a(S,b,0),a(y,x,0))}function f(w,y,x,S,b,k,D){const[G,W]=y0((y+x)/2,(S+b)/2);n(w).obox(G,W,Ao.ax,Ao.az,x-y,b-S,k,D)}for(let w=-70;w<105;w++){const y=r0(w);f(e.painted,w,w+1,-2.46,-2.19,0,y+.12),f(e.stucco,w,w+1,-2.65,-2.4,y+.1,y+.42),f(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),y+.4,y+1.96+.05*Math.sin(w))}const l=Ye(2269),i=new In(new q1(1,1),e.foliageCore,352),c=new Is;for(let w=0;w<16;w++){const y=-64+w*11+l()*3,x=6+l()*5;f(e.bark,y-.17,y+.17,-5.78,-5.44,0,x);for(let S=0;S<22;S++){const b=S*2.4,[k,D]=y0(y+Math.min(2.4,S*.23)*Math.sin(b),-5.6+Math.min(2.4,S*.23)*Math.cos(b));c.position.set(k,x-1.6+l()*3.6,D),c.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),c.rotation.set(.22*l(),b,.33*l()),c.updateMatrix(),i.setMatrixAt(w*22+S,c.matrix)}}i.name="D2-west-screen",i.castShadow=i.receiveShadow=!0,o.add(i);for(const[w,y]of[[-160,-24],[50,180]])n(e.lawn).quad(a(w,-35,-.12),a(y,-35,-.12),a(y,48,-.12),a(w,48,-.12));for(const[w,y]of[[-70,-2],[51,105]])n(e.lawn).quad(a(w,2),a(y,2),a(y,6.5),a(w,6.5));for(const w of[-69,103])f(e.lawn,w-1,w+1,2,14,0,.78),f(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const y=r0(w);if(f(e.painted,w,w+1,6.46,6.58,0,y+.1),w>=3&&w<40){const x=S=>r0(S)-.23*ro((35.5-S)/16,0,1);Gt(n(e.lawn),[a(w,6.58,y+.04),a(w+1,6.58,r0(w+1)+.04),a(w+1,9.1,x(w+1)),a(w,9.1,x(w))],0,0)}}for(const[w,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[x]=a0(w,y),S=6.78,b=r0(x);f(e.stucco,x-.14,x+.14,S-.14,S+.14,b-.04,b+.052);const k=(D,G,W,I)=>f(D,x-G,x+G,S-G,S+G,b+W,b+I);k(e.ironBlack,.1,0,.29),k(e.ironBlack,.049,.27,2.65),k(e.ironBlack,.17,2.65,2.72),k(e.lanternPane,.135,2.72,3.09);for(const D of[-.14,.14])for(const G of[-.14,.14])f(e.ironBlack,x+D-.013,x+D+.013,S+G-.013,S+G+.013,b+2.72,b+3.09);k(e.ironBlack,.2,3.09,3.15),k(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const y=(G,W,I)=>{const[J,re]=ft(G,W*w);return[J,I,re]},x=w<0?-2:2,S=y(2,1.08,.87),b=y(6.4,1.1,.94),k=a(x,6.49,.89),D=a(x,2,.87);if(w>0){const G=y(6.4,2.22,.938);Gt(n(e.lawn),[S,k,G,b],0,0)}else Gt(n(e.lawn),[D,S,b,k],0,0)}const[h,u]=Jt,v=n(ts());function d(w,y,x=Bn(w,y)){const[S,b]=Vt(w,y);return[S,x,b]}const p=n(e.painted),m=n(ns()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<g.length;w++){const y=g[w-1],x=g[w],S=qo(y),b=qo(x);if(v.quadUV(d(S,y),d(b,x),d(u,x),d(u,y),[S,y],[b,x],[u,x],[u,y]),x<=3.6){const k=(D,G)=>d(D,G,.88-.001*D);m.quad(k(N0,y),k(N0,x),k(b,x),w===1?k(b,x):k(S,y))}for(const[k,D]of[[S-.1,b-.1],[u,u]]){const G=(W,I)=>d(W,I,.93);p.quad(G(k,y),G(D,x),G(D+.1,x),G(k+.1,y)),p.quad(d(k,y,0),d(D,x,0),G(D,x),G(k,y)),p.quad(G(k+.1,y),G(D+.1,x),d(D+.1,x,0),d(k+.1,y,0)),w===1&&p.quad(d(k,y,0),G(k,y),G(k+.1,y),d(k+.1,y,0)),w===g.length-1&&p.quad(G(D,x),d(D,x,0),d(D+.1,x,0),G(D+.1,x))}}Gt(n(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Gt(n(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(h-.1,5.3,.83),d(h-.1,3.6,.83)],0,0),n(e.stucco).quad(d(h,5.3),d(h,5.3,0),d(u,5.3,0),d(u,5.3)),m.quad(d(0,3.6,.88),d(0,3.6,0),d(h-.1,3.6,0),d(h-.1,3.6,.88)),m.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[w,y]of s){const x=new Ie(y.build(),w);x.name="D2-"+w.name,x.receiveShadow=!0,x.castShadow=w!==t&&y!==v,o.add(x)}return o}function Kr(e,o,t,s){const n=e.outline,a=n.length;function r(w,y){return n.map(([x,S],b)=>{const k=n[(b+a-1)%a],D=n[(b+1)%a],[G,W]=Zt(x-w*Math.sign(D[1]-k[1]),S+w*Math.sign(D[0]-k[0]));return[G,y,W]})}const f=e.height,l=e.wall,i=f-.052,c=r(.012,0),h=r(.012,f-.04),u=r(0,f-.04),v=r(0,f),d=r(l,f),p=r(l,i);function m(w,y,x){for(let S=0;S<a;S++){const b=(S+1)%a;w.quad(y[S],x[S],x[b],y[b])}}m(o,c,h),m(t,h,u),m(t,u,v),m(t,v,d),m(o,d,p);function g(w,y,x){const S=y.map(b=>w.vertex(b,[0,x,0],b[0],b[2]));for(const[b,k,D]of R1.triangulateShape(y.map(([G,,W])=>new st(G,W)),[]))w.tri(S[b],S[x>0?D:k],S[x>0?k:D])}return g(s,p,1),g(o,c,-1),i}function Zr(e,o,t,s){const{width:n,bottom:a,height:r,projection:f,bars:l,mid:i,frame:c}=e;function h(p,m,g,w,y,x,S){const b=(k,D)=>{const[G,W]=ie(c,i+k,-D);return[G,S,W]};Gt(p,[b(m,y),b(m,w),b(g,w),b(g,y)],S-x)}const u=n/2,v=f,d=a+r;h(s,-u-.07,u+.07,0,v+.035,a-.055,a),h(o,-u,u,0,.038,a,d);for(const p of[-u,0,u])h(o,p-.025,p+.025,.038,.073,a,d);for(let p=a+.045;p<d-.05;p+=.088)for(const m of[-1,1]){const g=m*u/2;h(o,g-u/2+.028,g+u/2-.028,.038,.06,p,p+.078)}for(let p=0;p<l;p++){const m=-u+p*n/(l-1);h(t,m-.012,m+.012,v-.012,v+.012,a,d)}for(const p of[-1,1]){const m=p*u;h(t,m-.012,m+.012,v/2-.012,v/2+.012,a,d);for(const g of[a+.04,a+.48,d-.1])h(t,m-.016,m+.016,.065,v-.012,g,g+.03)}for(const p of[a+.04,a+.48,d-.1])h(t,-u-.025,u+.025,v+.012,v+.04,p,p+.03)}function Qr(e,o){const t=new Dt;t.name="MP2";const s=new Map;function n(c){return s.has(c)||s.set(c,new Ge),s.get(c)}const a=new Ge,r=n("bark");function f(c,h,u,v,d,p,m){const g=new X(Math.cos(h),0,Math.sin(h)),w=new X(-g.z,0,g.x);a.seed=m;const y=(x,S)=>rt(c.clone().addScaledVector(g,u*x).addScaledVector(w,v*S).add(new X(0,d*x-p*x*x-.26*v*Math.abs(S),0)));for(const x of[-1,1])a.quad(y(0,0),y(.48,0),y(.48,x),y(0,x*.03)),a.quad(y(.48,0),y(1,0),y(1,x*.035),y(.48,x))}for(const c of ra){const h=Kr(c,n("stucco"),n("coping"),n("soilMound")),u=c.planting;for(let v=0,d=u.along[0];d<=u.along[1]+1e-6;d+=u.spacing,v++){const p=Ye(p0(c.id+"-"+v)),[m,g]=Zt(d,u.across),w=new X(m,h-.009,g);if(u.kind==="mixed"&&v%2)for(let y=0;y<30;y++)f(w,y*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const y=F1(p,o,(S,b,k,D,G)=>Be(r,S,b,k,D,G),f),x=u.scale*(c.id==="south-lane-right-far-bed"&&v===0?.42:.68);y.shrub(w,p()*6.28,u.scale*u.heightScale*(.93+.16*p()),x)}}}for(const c of Vn)Zr(c,n("timberDark"),n("ironBlack"),n("terracotta"));const l=je({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=Ht;function i(c,h,u){const v=new Ie(h.build(),u);v.name="MP2-"+c,v.castShadow=v.receiveShadow=!0,t.add(v)}i("leaves",a,l);for(const[c,h]of s)i(c,h,e[c]);return t.userData.dispose=()=>{t.removeFromParent();for(const c of t.children)c instanceof Ie&&c.geometry.dispose();l.dispose()},t}const M1=.026,is=46,l0=is*M1/2;function Jr(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new G1(t);n.colorSpace=_n;const a=_o(n,new be(.95,.94,.89),"W1-letters"),r=[],f=[],l=[];let i=13.21,c=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){i-=.09;continue}s.fillText(v,(c+.5)*116,149,88),o("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[p,m]of[[0,1],[1,1],[0,0],[1,0]])r.push(...rt(xe(i+(.5-p)*.079,.968,2.063+(m-.5)*.167))),f.push((c+p)*116/1536,m);const d=c*4;l.push(d,d+2,d+1,d+2,d+3,d+1),i-=.085,c++}const h=new Wt;h.setAttribute("position",new Ke(r,3)),h.setAttribute("uv",new Ke(f,2)),h.setAttribute("aSeed",new Ke(new Array(r.length/3).fill(0),1)),h.setIndex(l),h.computeVertexNormals(),a.side=Ht;const u=new Ie(h,a);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function ei(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function r(i,c,h,u){const v=u/2;o("lanternPane",i-v*.82,i+v*.82,c-v*.82,c+v*.82,h,h+u*1.32);for(const p of[-1,1])for(const m of[-1,1]){const g=xe(i+p*v*.78,c+m*v*.78,h),w=xe(i+p*v,c+m*v,h+u*1.35);Be(n,g,w,.01),Be(n,w,xe(i,c,h+u*1.87),.018)}o("ironBlack",i-v*.86,i+v*.86,c-v*.86,c+v*.86,h-.014,h+.014),o("ironBlack",i-v*1.15,i+v*1.15,c-v*1.15,c+v*1.15,h+u*1.31,h+u*1.36);const d=(p,m,g)=>rt(xe(i+(p===0||p===3?-m:m),c+(p<2?-m:m),h+u*g));for(let p=0;p<4;p++){const m=(p+1)%4;n.quad(d(m,v*1.15,1.36),d(p,v*1.15,1.36),d(p,.018,1.86),d(m,.018,1.86))}Be(n,xe(i,c,h+u*1.72),xe(i,c,h+u*2.07),.035,.012)}function f(i,c,h,u,v){const d=i-h/2,p=i+h/2;o("painted",d-.055,p+.055,c-.19,c+.08,u-.19,u),o("terracotta",d-.05,p+.05,c-.205,c+.12,u,u+.032),o("painted",d-.07,p+.07,c-.18,c+.08,v,v+.085),o("painted",d-.105,p+.105,c-.21,c+.04,v+.085,v+.14);const m=Math.round(h/.109);for(let g=0;g<=m;g++){const w=d+g*h/m;o("ironGreen",w-.009,w+.009,c-.169,c-.15,u+.03,v)}for(const g of[u+.08,u+.48,u+.56,v-.55,v-.47,v-.04]){o("ironGreen",d-.012,p+.012,c-.178,c-.153,g,g+.021);for(const w of[d,p])o("ironGreen",w-.011,w+.011,c-.16,c+.06,g,g+.021)}}s.forEach(({s:i,face:c,width:h,sill:u,head:v},d)=>{if(d)for(const m of[-1,1]){const g=i+m*h*.25;o("timberBench",g-h*.245,g+h*.245,c+.077,c+.122,u,v);for(const w of[-1,1]){const y=g+w*(h*.25-.032);o("timberDark",y-.029,y+.029,c+.047,c+.079,u,v)}for(let w=u+.09;w<v-.05;w+=.055)o("timberDark",g-h*.25+.061,g+h*.25-.061,c+.064,c+.08,w,w+.043)}if(!d){o("timberBench",i-.405,i+.405,c+.092,c+.122,u,v),o("timber",i-.322,i+.322,c+.07,c+.092,u+.092,v-.1),o("timberBench",i-.295,i+.295,c+.062,c+.07,u+.123,v-.128);for(const g of[-1,1]){const w=i+g*.37;o("timberDark",w-.036,w+.036,c+.035,c+.1,u,v)}for(let g=0;g<48;g++){const w=i-.48+g*.02;o("painted",w,w+.02,c-.064,c+.014,u-.15-.045*Math.sin(Math.PI*(g%12)/12),u)}o("terracotta",i-.5,i+.5,c-.052,c+.119,u-.044,u+.011);for(const g of[-1,1]){const w=i+g*(h/2+.055);o("painted",w-.055,w+.055,c-.047,c+.02,u-.14,v+.043)}const m=[[i-l0,v]];for(let g=0;g<is;g++){const w=g*M1-l0,y=i+((g+1)*M1-l0),x=2.59+.122*Math.cos(5.1*w);m.push([i+w,x],[y,x]),o("painted",i+w,y,.804,1.32,x-.006,x+.065),o("coping",i+w,y,.846,.99,x-.043,x-.005)}m.push([i+l0,v]),y1(t("stucco"),x0,.985,1.26,m);return}o("stucco",i-h/2,i+h/2,c,c+.047,u,u+.49),o("stucco",i-h/2,i+h/2,c,c+.047,v-.23,v),o("terracotta",i-h/2,i+h/2,c-.02,c+.06,u+.49,u+.515),o("stucco",i-h/2-.035,i+h/2+.035,c-.148,c+.005,0,u-.19),o("painted",i-h/2-.05,i+h/2+.05,c-.175,c-.14,0,.756),f(i,c,h,u,v),o("timberDark",i-.48,i+.48,c-.011,c+.025,4.18,5.54),f(i,c,.96,4.18,5.54);const p=i+.99;o("ironBlack",p-.05,p+.05,c-.045,c+.02,2.42,2.86),Be(n,xe(p,c,2.56),xe(p,c-.45,2.56),.017);for(let m=0;m<22;m++){const g=w=>xe(p,c-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));Be(n,g(m*.237),g((m+1)*.237),.008)}for(const m of[.093,.303]){const g=w=>xe(p,c-m+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)Be(n,g(.3*w),g(.3*(w+1)),.006)}r(p,c-.44,2.565,.225)}),Jr(e,o);for(const[i,c,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",i,c,h-.032,h,3.52,3.6),o("stucco",i,c,h-.12,1.93,6.23,6.36),o("coping",i,c,h-.19,h-.12,6.29,6.36);const u=Math.ceil((c-i)/.166);for(let v=0;v<u;v++){const d=i+(v+.5)*(c-i)/u;Be(t("roof"),xe(d,h-.2,6.39),xe(d,1.95,6.54),.083,.071,10)}}Be(t("painted"),xe(19.63,1.046,.59),xe(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),Be(a,xe(19.63,1.046,i),xe(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const c=-1.93+i*.031,h=2.02+.14*Math.sin(i*Math.PI/30);o("stucco",8.84,9.16,c,c+.031,1.97,h),o("painted",8.8,9.2,c,c+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Be(a,xe(9.58,-1.88,1.05),xe(9.58,-1.88,3.58),.057,.034,10),Be(a,xe(9.58,-1.88,1.05),xe(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const c=-.905+i*.0314;o("steel",10.046,10.152,c,c+.006,.577,.581)}for(let i=0;i<3;i++)for(let c=0;c<2;c++)o("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*c,-1.17+.11*c,.578,.581);function l(i,c,h,u,v,d){const p=(w,y)=>rt(xe(w,y,A0(w)+d)),m=[p(c,u),p(c,v),p(h,v),p(h,u)];t(i).quad(m[0],m[1],m[2],m[3]);const g=d<=.005?d+.001:d-.0049;for(let w=0;w<4;w++){const y=m[w],x=m[(w+1)%4];t(i).quad([y[0],y[1]-g,y[2]],[x[0],x[1]-g,x[2]],x,y)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)l("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,c,h,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=c-u/2,d=c+u/2,p=i-h/2,m=i+h/2;if(l("ironBlack",p,m,v,d,.003),l(i<15?"coping":"ironGreen",p+.012,m-.012,v+.012,d-.012,.005),i>15){for(let g=v+.025;g<d-.018;g+=.016)l("ironBlack",p+.018,m-.018,g,g+.005,.0065);if(i<29)for(let g=p+.025;g<m-.018;g+=.022)l("ironBlack",g,g+.004,v+.018,d-.018,.0075);for(const g of[-.019,.019])l("ironBlack",i-.01,i+.01,c+g-.015,c+g+.015,.009)}else l("ironBlack",i-.013,i+.013,c-.011,c+.011,.007)}}const wn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ti(e,o){const t=new Dt;t.name="W1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Ge),s.get(d)}const a=(d,p,m)=>{const[g,w]=d===Wo?I1(p):ft(d,p);return[g,m,w]},r=(d,p,m,g,w,y,x)=>{if(d==="coping"){Gt(n(d),[a(p,g,x),a(p,w,x),a(m,w,x),a(m,g,x)],x-y);return}const[S,b]=ft((p+m)/2,(g+w)/2);y>0&&n(d).quad(a(p,g,y),a(m,g,y),a(m,w,y),a(p,w,y)),n(d).obox(S,b,x0.ax,x0.az,m-p,w-g,y,x)};function f(d,p,m,g=!0){const w=new Ie(p.build(),m);w.name=d,w.receiveShadow=!0,w.castShadow=g,t.add(w)}const l=new Ge;for(let d=1;d<L0.length;d++){const[p,m]=L0[d-1],[g,w]=L0[d],y=d===4?1.12:1.03;l.quad(a(p,-y,m),a(p,y,m),a(g,y,w),a(g,-y,w));for(const x of[-1,1]){if(x<0&&p===10.1)continue;const S=y*x,b=[a(p,S,0),a(g,S,0),a(g,S,w),a(p,S,m)];x<0&&b.reverse(),n("stucco").quad(b[0],b[1],b[2],b[3])}}const i=n("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),i.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function c(d,p,m,g){i.quad(a(d,p,0),a(d,m,0),a(d,m,g),a(d,p,g))}c(2,-1.03,1.03,.85),c(11.5,-1.12,-1.5,.57),c(11.5,1.03,1.12,.57),f("W1-paving",l,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,m=p+.09,g=n("painted"),w=A0(2)+.023,y=A0(6.4)+.023;g.quad(a(2,p,w),a(2,m,w),a(6.4,m,y),a(6.4,p,y));for(const[x,S,b]of[[2,6.4,m],[6.4,2,p]])g.quad(a(x,b,0),a(S,b,0),a(S,b,A0(S)+.023),a(x,b,A0(x)+.023));g.quad(a(2,p,0),a(2,m,0),a(2,m,w),a(2,p,w)),g.quad(a(6.4,m,0),a(6.4,p,0),a(6.4,p,y),a(6.4,m,y))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(d,p,m,g)=>({left:ft(d,p),right:ft(d,m),base:0,top:g});hn(n("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),hn(n("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(d,p,m,g){const{s:w,face:y,width:x,sill:S,head:b}=wn[d],k=w-x/2,D=w+x/2,G=d===0?1.26:1.91;d===0?y1(n("stucco"),x0,y,G,[[p,0],[m,0],[m,g],[w+l0,g],[w+l0,b],[D,b],[D,S],[k,S],[k,b],[w-l0,b],[w-l0,g],[p,g]]):y1(n("stucco"),x0,y,G,[[p,0],[m,0],[m,g],[p,g]],[[[k,S],[D,S],[D,b],[k,b]]]),r("timberDark",k,D,y+.12,y+.18,S,b),d&&r("painted",p,m,y-.05,y,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ie(new qt(.48,1.05,i0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(i0.x,i0.soil/2,i0.z),v.receiveShadow=!0,t.add(v),ei(t,r,n,wn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var p;d instanceof Ie&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of s)f("W1-"+d,p,e[d]);return t}const Lo=c1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),oi="elena-south-lawn-west-wall",m0=(e,o)=>at(e,[o[0]-e[0],o[1]-e[1]]),Co=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function n0(e){return(o,t,s,n,a,r,f)=>{const[l,i]=ie(e,(t+s)/2,(n+a)/2);o.obox(l,i,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),r,f)}}function n1(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],r=o[n];n0(m0(a,r))(e,-.012,Co(a,r)+.012,-t/2,t/2,0,s)}}function s1(e,o,t,s,n=!1,a=!1){const r=t/2,f=Math.min(.02,r*.68),l=o.map(([u,v])=>new st(u,v)),i=[],c=(u,v,d=0)=>{const p=[],m=(g,w,y,x)=>p.push(e.vertex([u.x-v.y*g,w>0?w+d:0,u.y+v.x*g],[-v.y*y,x,v.x*y],g,w));m(-r,0,-1,0);for(const g of[-1,1])for(let w=0;w<=5;w++){const y=(g<0?w:5-w)*Math.PI/10;m(g*(r-f+f*Math.cos(y)),s-f+f*Math.sin(y),g*Math.cos(y),Math.sin(y))}m(r,0,1,0),i.push(p)},h=l.length;l.forEach((u,v)=>{const d=u.clone().sub(l[(v+h-1)%h]).normalize(),p=l[(v+1)%h].clone().sub(u).normalize();if(!n&&(v===0||v===h-1)){if(c(u,v===0?p:d,a&&v===0?qe:0),a&&v===0){const x=Ve(tt,u.x,u.y)[0],S=p.x*tt.ax+p.y*tt.az;c(u.clone().addScaledVector(p,(ut-x)/S),p,qe)}return}const m=Math.atan2(d.cross(p),d.dot(p));if(Math.abs(m)<.001){c(u,p);return}const g=r+.006,w=u.clone().addScaledVector(d,-g*Math.tan(Math.abs(m)/2)),y=w.clone().addScaledVector(new st(-d.y,d.x),Math.sign(m)*g);for(let x=0;x<=10;x++){const S=m*x/10,b=w.clone().rotateAround(y,S),k=a&&v===1?qe*Ve(tt,b.x,b.y)[0]/ut:0;c(b,new st(Math.cos(d.angle()+S),Math.sin(d.angle()+S)),k)}}),n&&i.push(i[0]);for(let u=1;u<i.length;u++){const v=i[u-1],d=i[u];for(let p=1;p<v.length;p++)e.tri(v[p-1],v[p],d[p]),e.tri(v[p-1],d[p],d[p-1])}if(!n)for(const u of[i[0].slice().reverse(),i[i.length-1]]){const v=u.map(m=>e.pos.slice(m*3,m*3+3)),d=new X().subVectors(new X(...v[1]),new X(...v[0])).cross(new X().subVectors(new X(...v[v.length-1]),new X(...v[0]))).normalize(),p=v.map(m=>e.vertex(m,[d.x,d.y,d.z],0,m[1]));for(let m=2;m<p.length;m++)e.tri(p[0],p[m-1],p[m])}}function ni(e,o,t,s,n){const a=new Ge;for(const q of Lo)a.horizontal(q,.098);const r=new Ie(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const f=new Ge;for(const q of c1.borders){const N=q.id==="cervantes-elena-lawn-1-curb",K=N?[Lo[0][3],...q.points]:q.points;s1(f,K,.106,.145,!1,N)}const l=c1.regions.find(q=>q.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const q of so.planters)s1(f,q.ring,q.wall,q.height,!0);s1(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([q,N])=>ie(tt,q,N)),.14,.235,!1,!0);const c=new Ie(f.build(),o.lawnLime);c.name="elena-lawn-lime",c.receiveShadow=c.castShadow=!0,t.add(c);const h=(q,N,K,fe,M)=>{const z=n0(q),R=N-K/2,F=N+K/2,A=Math.sign(M);for(let _=0;_<10;_++){const Z=R+K*_/10;z(e.timberDark,Z,Z+K/10-.004,M,M+A*.033,.07,fe)}for(const _ of[R-.09,F])z(e.painted,_,_+.09,M,M+A*.085,0,fe+.12);z(e.painted,R-.1,F+.1,M,M+A*.12,fe,fe+.12),z(e.terra,R-.04,F+.04,M,M+A*.2,0,.1),z(e.ironB,F-.17,F-.08,M+A*.03,M+A*.094,1,1.046)};for(const q of l1.walls.filter(N=>N.id.startsWith("elena-south-")))for(let N=1;N<q.points.length;N++){const K=q.points[N-1],fe=q.points[N],M=m0(K,fe),z=Co(K,fe),R=q.thickness/2,F=n0(M);F(e.painted,0,z,-R,R,0,q.height),F(e.painted,-.025,z+.025,-R-.03,R+.03,q.height,q.height+.065);for(const A of q.doors){const[_]=Ve(M,A.at[0],A.at[1]);_>0&&_<z&&h(M,_,A.width,A.height,-R)}for(const A of t0.climbers.filter(_=>_.wall===q.id&&_.segment===N-1)){const _=A.side==="west"?1:-1;n.push({p:ie(M,A.from,_*R),q:ie(M,A.to,_*R),n:[_*M.cx,_*M.cz],top:A.height+.24,base:A.height*.46})}if(q.id===oi&&N===1){const A=t0.sign;A.plaques.forEach((_,Z)=>{const[j,O]=ie(M,A.from+A.plaqueWidth/2+Z*(A.plaqueWidth+A.gap),-R);s.push({x:j,z:O,y:A.y,nx:-M.cx,nz:-M.cz,text:_,w:A.plaqueWidth})})}}for(const q of t0.facade){const N=n0(m0(q.face[0],q.face[1]));for(const K of q.boxes)N(e.painted,K.along[0],K.along[1],-K.out[1],-K.out[0],K.y[0],K.y[1])}const[u,v]=ie(kt,t0.lamp.s,t0.lamp.o);for(const[q,N,K]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(u,v,kt.ax,kt.az,q,q,N,K);e.lantern.obox(u,v,kt.ax,kt.az,.17,.17,2.16,2.45);for(const q of[-.09,.09])for(const N of[-.09,.09]){const[K,fe]=ie(kt,t0.lamp.s+q,t0.lamp.o+N);e.ironB.obox(K,fe,kt.ax,kt.az,.015,.015,2.16,2.46)}const{wall:d,pergola:p,steps:m}=_t,[g,w]=d.points,y=m0(g,w);n1(e.painted,d.points,d.thickness,d.height),n1(e.painted,d.points,d.thickness+.05,.14),h(y,d.door.along,d.door.width,d.door.height,d.thickness/2);const[x,S]=p.points,b=m0(x,S),k=Co(x,S),D=n0(b),G=p.depth/2,W=p.width/2;for(const q of[0,k])D(e.ironG,q-W/2,q+W/2,-.05,.05,0,p.height),D(e.ironG,q-W,q+W,-.08,.08,0,.18),D(e.painted,q-W,q+W,-G,G,p.height-.1,p.height+.04);const I=new _0;I.moveTo(-.1,0),I.quadraticCurveTo(k/2,.36,k+.1,0),I.lineTo(k+.1,.13),I.quadraticCurveTo(k/2,.49,-.1,.13),I.closePath();const J=new J0(I,{depth:.094,bevelEnabled:!1,curveSegments:24});J.rotateY(-Math.atan2(b.az,b.ax));for(const q of[-G,0,G-.094]){const N=new Ie(J,o.painted),[K,fe]=ie(b,0,q);N.position.set(K,p.height,fe),N.castShadow=N.receiveShadow=!0,t.add(N)}for(let q=0;q<=12;q++){const N=q/12,K=p.height+.105+.18*(1-(2*N-1)**2);D(e.timberDark,N*k-.022,N*k+.022,-G-.06,G+.06,K,K+.05)}const re=E0.planter,de=k1;n1(e.painted,[...de,de[0]],re.wall,re.height),e.coir.horizontal(de,re.height-.025);const te=n0(co);te(e.painted,0,m.risers[0],-.41,.41,-.04,.005),m.risers.forEach((q,N)=>{const K=m.risers[N+1]??m.end,fe=Yt*(N+1)/m.count;te(e.painted,q,K,-.41,.41,0,fe),te(e.terra,q+.065,K,-.39,.39,fe,fe+.004)});const ue=n0($t);Fe.risers.forEach((q,N)=>{const K=.5*(N+1)/Fe.risers.length;ue(e.painted,q,Fe.risers[N+1]??Fe.end,Fe.across[0],Fe.across[1],0,K-.005),ue(e.painted,q-.015,q+.04,Fe.across[0],Fe.across[1],K-.045,K+.006)});const Se=Ot.gatewayAlong,E=Ot.opening/2,L=.51+Ot.height;for(const q of[-1,1]){ue(e.painted,Se-.15,Se+.15,q*E,q*(E+Ot.pierWidth),0,L);for(let N=0;N<=9;N++){const K=Se-.95+N*.09;ue(e.ironG,K-.01,K+.01,q*.816,q*.842,.54,L-.08)}for(const N of[.54,.73,1.52,L-.3,L-.1])ue(e.ironG,Se-.97,Se-.12,q*.807,q*.85,N,N+.03)}ue(e.painted,Se-.15,Se+.15,-E-Ot.pierWidth,E+Ot.pierWidth,L,L+Ot.headHeight),ue(e.painted,Se-.2,Se+.2,-E-.33,E+.33,L+Ot.headHeight,L+Ot.headHeight+.07);const se=E0.gateway,[pe,De]=se.points,ye=m0(pe,De),Te=n0(ye),me=m0(E0.lane.from,E0.lane.to),P=-Ve(me,...pe)[1]/(ye.ax*me.cx+ye.az*me.cz),[U,B]=se.opening.map(q=>P+q),ee=se.pier;Te(e.painted,0,U,-.125,.125,0,se.height),Te(e.painted,B,Co(pe,De),-.125,.125,0,se.height);for(const q of[U-ee.width,B])Te(e.painted,q,q+ee.width,-.37/2,ee.depth/2,0,ee.height);Te(e.painted,U,B,-.125,.125,se.height,ee.height),Te(e.painted,U-.46,B+.46,-.23,.23,ee.height,ee.height+.1);for(let q=0;q<14;q++)Te(e.ironB,B-.042,B,.11+q*.106,.126+q*.106,.05,1.95);for(const q of[.05,.88,1.92])Te(e.ironB,B-.046,B,.11,1.51,q,q+.04)}const k1=[...E0.planter.ring,..._t.cap.ring.slice(1,-1).reverse()];class Et{constructor(o,t,s=!0){Y(this,"mats",[]);Y(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new In(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function So(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[f,l]of o)t.push(f,l,-Math.abs(f)*.35),s.push(f/e+.5,l),n.push(0,0,1);const a=[];for(let f=1;f<o.length-1;f++)a.push(0,f,f+1);const r=new Wt;return r.setAttribute("position",new Ke(t,3)),r.setAttribute("normal",new Ke(n,3)),r.setAttribute("uv",new Ke(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function a1(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[f,l]of t)s.push(f,l,-Math.abs(f)*o-l*l*.12),n.push(f/e+.5,l);const a=[];for(let f=1;f<t.length-1;f++)a.push(0,f,f+1);const r=new Wt;return r.setAttribute("position",new Ke(s,3)),r.setAttribute("uv",new Ke(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function r1(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,f=o.length/3,l=[[0,0,0]];for(let i=0;i<=6;i++){const c=(i/6-.5)*1.6,h=1-Math.abs(c)*.3,u=r+c*.55;l.push([Math.cos(u)*h,Math.sin(u)*h,.25+Math.abs(c)*.1])}for(const i of l)o.push(i[0],i[2],i[1]),t.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<l.length-1;i++)s.push(f,f+i,f+i+1)}const n=new Wt;return n.setAttribute("position",new Ke(o,3)),n.setAttribute("uv",new Ke(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function si(e=22,o=.75){const t=[],s=[],n=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(r,r+1,r+2,r,r+2,r+3);for(let l=0;l<e;l++){const i=(l/(e-1)-.5)*Math.PI*1.25,c=Math.sin(i),h=Math.cos(i),u=.028,v=t.length/3,d=m=>-m*m*.18*(.6+Math.abs(i)),p=4;for(let m=0;m<=p;m++){const g=m/p,w=g*o,y=u*(1-g*.6),x=c*w,S=.55+h*w,b=d(g)+Math.abs(c)*.05*g;t.push(x-h*y,S+c*y,b,x+h*y,S-c*y,b-.01),s.push(0,g,1,g)}for(let m=0;m<p;m++){const g=v+m*2;n.push(g,g+1,g+3,g,g+3,g+2)}}const f=new Wt;return f.setAttribute("position",new Ke(t,3)),f.setAttribute("uv",new Ke(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function ai(e=2.6,o=34){const t=[],s=[],n=[],a=i=>new X(0,e*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*e),r=i=>a(Math.min(1,i+.01)).sub(a(Math.max(0,i-.01))).normalize();{const c=t.length/3;for(let h=0;h<=14;h++){const u=h/14,v=a(u),d=.035*(1-u*.8);t.push(v.x-d,v.y+.01,v.z,v.x+d,v.y+.01,v.z),s.push(.45,u,.55,u)}for(let h=0;h<14;h++){const u=c+h*2;n.push(u,u+1,u+3,u,u+3,u+2)}}const f=new X(0,1,0);for(let i=0;i<o;i++){const c=.1+i/o*.88,h=a(c),u=r(c);for(const v of[-1,1]){const d=(.7*Math.sin(Math.min(1,c*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(v>0?3:0))%5)/5),p=new X(v*.78,.3-c*.35,0).addScaledVector(u,.5).normalize(),m=t.length/3,g=3;for(let w=0;w<=g;w++){const y=w/g,x=h.clone().addScaledVector(p,d*y).addScaledVector(f,-.22*d*y*y),S=.042*(1-y*.75);t.push(x.x-u.x*S,x.y-u.y*S,x.z-u.z*S,x.x+u.x*S,x.y+u.y*S+.004,x.z+u.z*S),s.push(0,y,1,y)}for(let w=0;w<g;w++){const y=m+w*2;n.push(y,y+1,y+3,y,y+3,y+2)}}}const l=new Wt;return l.setAttribute("position",new Ke(t,3)),l.setAttribute("uv",new Ke(s,2)),l.setIndex(n),l.computeVertexNormals(),l}const xn=new Lt,bn=new Ln,yn=new _s,Sn=new X,Mn=new X;function Oe(e,o,t,s,n,a,r,f,l){yn.set(n,a,r,"YXZ"),bn.setFromEuler(yn),Sn.set(o,t,s),Mn.set(f,f,f),xn.compose(Sn,bn,Mn),e.add(xn,l)}function ht(e,o=0){return o===1?new be(C(e,.04,.075),C(e,.12,.2),C(e,.03,.055)):o===2?new be(C(e,.09,.15),C(e,.18,.27),C(e,.045,.08)):new be(C(e,.05,.11),C(e,.15,.27),C(e,.03,.065))}function Mo(e){return new be(C(e,.55,.78),C(e,.015,.05),C(e,.2,.36))}function ri(e,o,t,s,n=[]){const a=new Dt;a.name="foliage";const r=Ye(20261212),f=new Et(So(),e.leaves),l=new Et(So(.55),e.leaves),i=new Et(So(.7),e.leaves),c=new Et(r1(3),e.bracts),h=new Et(r1(5),e.bracts,!1),u=new Et(si(),e.fronds),v=new Et(ai(),e.fronds),d=new Et(a1(.16),e.fronds),p=new Et(a1(.05,.2),e.leaves,!1),m=[],g=[],w=new Et(r1(3),e.bracts,!1),y=new Et(So(.5),e.bark,!1),x=new Et(a1(.035,.15),e.leaves,!0),S=Ye(4242),b=new Ge,k=[],D=[],G=[],W=[],I=[],J=Math.max(.3,t),re=(M,z,R,F,A,_,Z,j,O=k)=>{const V=Math.hypot(F-M,A-z,_-R),he=new qt(j,Z,V,7,1,!0);he.translate(0,V/2,0);const $=new X(F-M,A-z,_-R).normalize();he.applyQuaternion(new Ln().setFromUnitVectors(new X(0,1,0),$)),he.translate(M,z,R),O.push(he)},de=(M,z,R,F,A)=>{const _=new q1(F,F>.3?2:1),Z=_.getAttribute("position");for(let j=0;j<Z.count;j++){const O=new X().fromBufferAttribute(Z,j),V=1+.055*Math.sin(18*O.x+13*O.y+22*O.z+M);Z.setXYZ(j,O.x*V,O.y*V*A,O.z*V)}_.translate(M,z,R),m.push(_)},te=(M,z,R,F,A,_,Z=f,j=.09,O,V=r)=>{de(M,z,R,F*.94,.85);const he=Math.round(A*J);for(let $=0;$<he;$++){const H=V()*2-1,le=V()*Math.PI*2,ae=F*(.79+.14*Math.cbrt(V())),oe=Math.sqrt(1-H*H)*Math.cos(le),ce=Math.sqrt(1-H*H)*Math.sin(le),Me=M+oe*ae,ge=z+H*ae*.85,we=R+ce*ae;if(!(ge<.02))if(O&&V()<O.frac)Oe(O.sc,Me,ge,we,V()*6,V()*6,V()*6,O.size*C(V,.7,1.3),O.col());else{const T=Math.atan2(oe,ce);Oe(Z,Me,ge,we,Math.acos(Math.max(-1,Math.min(1,H)))+C(V,-.5,.5),T+C(V,-.6,.6),C(V,-.6,.6),j*C(V,.75,1.25),ht(V,_))}}};for(const M of n)te(M.x,M.y,M.z,M.r,Math.round(M.n*1.6),1,f,.092,M.flower==="red"?{col:()=>new be(.72,C(r,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0);const ue=Ye(2202),[Se,E]=ie($e,9.66,-.94);re(Se,Ee,E,Se,2.43,E,.055,.034);for(let M=0;M<58;M++){const z=C(ue,.18,1.95);Oe(d,Se,2.43,E,-z,M*2.4,0,C(ue,.48,.83),ht(ue,2))}for(let M=0;M<16;M++){const[z,R]=ie($e,C(ue,10,12.8),C(ue,-1,1));te(z,C(ue,3.12,3.54),R,C(ue,.36,.67),280,2,f,.12,void 0,ue)}const L=Ye(3164);for(let M=0;M<7;M++){const z=1.45+M*.64,R=-145.1-.5036*z-1.32,F=52.7-.864*z+.77,A=C(L,.39,.7);re(R,0,F,R,A,F,.095,.073);for(let _=0;_<19;_++)Oe(u,R,A,F,-C(L,.2,1.32),2.4*_+M,0,C(L,.51,.86),ht(L,2))}for(const M of[-1,1])for(const z of[1.3,2.2,4.7,5.6,6.5,7.4]){const[R,F]=ie(ot,z,M*.97);for(const A of[-.23,0,.23])for(let _=0;_<32;_++)Oe(d,R+A*ot.ax,.313,F+A*ot.az,-C(L,.18,1.35),2.4*_,0,C(L,.25,.49),ht(L,2).multiplyScalar(_%4?1:2.4))}const se=K1.trees[0],[pe,De]=se.point;re(pe,0,De,pe,1.55,De,.068,.044),te(pe,1.65,De,.65,820,1,f,.08),W.push({x:pe,z:De,r:.14});const ye=()=>d1([...[f,l,i,c,h,u,v,d,p,w,y,x].flatMap(M=>[M.mats,M.cols]),W,I,m,g,k,D,G,b.idx]),Te=o.beds;for(let M=0;M<Te.length;M++){const z=Te[M];if(z.width<.3)continue;const[R,F]=Ve(kt,z.x,z.z),A=R>.7&&R<2.2&&F<0&&F>-1.55,_=z.lane==="cervantes"&&(A||h1(z.x,z.z))?ye():void 0,Z=Te[M-1];Z&&Z.lane===z.lane&&Math.hypot(Z.x-z.x,Z.z-z.z)<.9;const j=Math.floor(z.s/6.5)+(z.nx>0?100:0),O=Ye(j*7919+z.lane.length*31)(),V=z.width;{const he=Math.min(.42,V*.55),$=[new be(.85,.8,.72),new be(.75,.22,.42),new be(.45,.3,.75),new be(.9,.55,.08)][Math.floor(Ye(j*31+7)()*4)];V>.8&&M%3===1&&te(z.x,.45,z.z,Math.min(.5,V*.4),180,0,f,.08),te(z.x,.18,z.z,he,150,0,f,.07,{col:()=>$.clone().multiplyScalar(C(r,.8,1.1)),frac:.16,sc:h,size:.026})}{const he=z.lane==="garden"?Ee:0,$=-z.nz,H=z.nx;if(M%2===0&&V>.35){const ae=new f1(1,12,6,0,Math.PI*2,0,Math.PI/2);ae.scale(Math.min(.6,V*.6),.2+.06*S(),.45),ae.rotateY(Math.atan2(z.nx,z.nz)),ae.translate(z.x,he+.08,z.z),g.push(ae);const oe=Ye(M*977+j)();if(oe<.5){const ce=Math.min(.62,V*.5)*C(S,.85,1.15);te(z.x,he+.14+ce*.75,z.z,ce,560,0,f,.095,S()<.35?{col:()=>new be(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,S)}else if(oe<.72){const ce=oe>.56,Me=Math.round(120*J);for(let ge=0;ge<Me;ge++){const we=S()*Math.PI*2,T=Math.sqrt(S())*Math.min(.32,V*.4),Q=z.x+Math.cos(we)*T,ne=z.z+Math.sin(we)*T,ze=C(S,.5,.9)*(1-T*.8),_e=new be(C(S,.12,.2),C(S,.2,.28),C(S,.12,.18));Oe(x,Q,he+.1,ne,C(S,-.35,.35)+(T>.2?.2:0),S()*6.3,C(S,-.3,.3),ze,_e),ce&&S()<.45&&Oe(h,Q+C(S,-.03,.03),he+.1+ze*.95,ne+C(S,-.03,.03),S()*6,S()*6,S()*6,.022,new be(C(S,.32,.42),C(S,.2,.26),C(S,.62,.78)))}}else{for(let Me=0;Me<16;Me++){const ge=Me/16*Math.PI*2+S()*.3,we=Me<5?C(S,.15,.4):C(S,.6,1.15),T=new be(C(S,.17,.22),C(S,.26,.32),C(S,.22,.27));Oe(d,z.x,he+.16,z.z,-we,ge,0,C(S,.75,1),T)}W.push({x:z.x,z:z.z,r:.3})}}const le=Math.round(C(S,2,6)*J);for(let ae=0;ae<le;ae++){const oe=V/2+.16+Math.pow(S(),2)*.4,ce=C(S,-.35,.35),Me=z.x-z.nx*oe+$*ce,ge=z.z-z.nz*oe+H*ce;S()<.7?Oe(w,Me,he+.004,ge,-Math.PI/2+C(S,-.2,.2),S()*6.3,0,C(S,.025,.04),Mo(S)):Oe(y,Me,he+.006,ge,-Math.PI/2+C(S,-.25,.25),S()*6.3,0,C(S,.05,.08),new be(C(S,.45,.6),C(S,.3,.4),C(S,.12,.18)))}}if(O<.2){const he=.75+.35*Ye(j*13)(),$=new eo(.62,he,Math.min(V,.95)*.9);$.lookAt(new X(z.nx,0,z.nz)),$.translate(z.x,he/2,z.z),m.push($);const H=340;for(let le=0;le<H*J;le++){const ae=r(),oe=C(r,-.3,.3),ce=Math.min(V,.95)*.45,Me=ae<.35?C(r,-ce,ce):(ae<.7?-1:1)*(ce-.002),ge=z.x-z.nz*oe+z.nx*Me,we=z.z+z.nx*oe+z.nz*Me,T=ae<.35?he-.002:C(r,.05,he);Oe(l,ge,T,we,C(r,-1.5,1.5),r()*6.3,C(r,-1,1),.065*C(r,.8,1.2),ht(r,1))}}else if(O<.62){if(M%2===0){const he=Math.min(.55,V*.55),$=O<.52;te(z.x,he*.95,z.z,he,160,0,f,.07,$?{col:()=>new be(C(r,.3,.4),C(r,.45,.55),C(r,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new be(.75,C(r,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(O<.8){if(M%2===0){const he=Math.round(16*J);for(let $=0;$<he;$++){const H=r()*Math.PI*2,le=C(r,.3,1.1);Oe(i,z.x+C(r,-.2,.2),C(r,.05,.3),z.z+C(r,-.2,.2),-le,H,0,C(r,.22,.38),ht(r,0))}}}else if(O<.88&&M%6===0&&V>.6){for(let he=0;he<3;he++){const $=he/3*Math.PI*2+r(),H=C(r,.38,.5);te(z.x+Math.cos($)*.22,H*.95+C(r,0,.25),z.z+Math.sin($)*.22,H,200,0,f,.075,{col:()=>new be(.9,.86,.78),frac:.05,sc:h,size:.02})}W.push({x:z.x,z:z.z,r:.35})}else te(z.x,.18,z.z,.3,90,0,f,.07);_==null||_()}{((F,A,_,Z,j)=>{for(let O=0;O<j*J;O++){const V=S()*A,$=(S()<.5?-1:1)*(_-.03-Math.pow(S(),3)*.4),H=F.ox+F.ax*V+F.cx*$,le=F.oz+F.az*V+F.cz*$;S()<.62?Oe(w,H,Z+.006,le,-Math.PI/2+C(S,-.45,.45),S()*6.3,C(S,-.3,.3),C(S,.04,.065),Mo(S).multiplyScalar(C(S,.85,1.25))):Oe(y,H,Z+.012,le,-Math.PI/2+C(S,-.6,.6),S()*6.3,C(S,-.6,.6),C(S,.07,.11),new be(C(S,.42,.58),C(S,.28,.38),C(S,.1,.16)))}})(Je,lt,Ue,qe,64);const z=Ye(60613);((F,A,_,Z,j,O)=>{for(let V=0;V<O;V++){const he=C(z,A,_),H=(V%2===0?-1:1)*(Z-C(z,.28,.8)),le=Math.round(C(z,7,15));for(let ae=0;ae<le;ae++){const oe=Math.pow(z(),.7)*C(z,.16,.32),ce=z()*Math.PI*2,Me=he+Math.cos(ce)*oe*1.6,ge=Math.max(-Z+.22,Math.min(Z-.22,H+Math.sin(ce)*oe)),we=F.ox+F.ax*Me+F.cx*ge,T=F.oz+F.az*Me+F.cz*ge;if(z()<.72)Oe(w,we,j+.006+ae*4e-4,T,-Math.PI/2+C(z,-.3,.3),z()*6.3,C(z,-.25,.25),C(z,.075,.11),Mo(z).multiplyScalar(C(z,1,1.3)));else{const ne=z()<.5?new be(C(z,.5,.62),C(z,.33,.42),C(z,.1,.15)):new be(C(z,.32,.42),C(z,.2,.26),C(z,.08,.12));Oe(y,we,j+.02,T,-Math.PI/2+C(z,-.7,.7),z()*6.3,C(z,-.9,.9),C(z,.11,.16),ne)}}}})(Je,1,lt-.3,Ue,qe,3)}for(const M of o.climbers){const z=M.q[0]-M.p[0],R=M.q[1]-M.p[1],F=Math.hypot(z,R);if(F<1)continue;const A=z/F,_=R/F,[Z,j]=Nt(...M.p),O=Z>29&&Z<29.6&&j<-1.7&&j>-2.1,V=Z>8&&Z<26.1&&Math.abs(j)<2.3||O?ye():void 0,he=Math.max(1,Math.floor(F/3.2));for(let $=0;$<he;$++){if(r()>.8&&M.base===void 0)continue;const H=($+.5)*(F/he)+(M.base===void 0?C(r,-.6,.6):0),le=M.base===void 0?C(r,1.4,2.6):F,ae=M.p[0]+A*(M.stemAt??H)+M.n[0]*.12,oe=M.p[1]+_*(M.stemAt??H)+M.n[1]*.12;if(s(ae,oe,.05))continue;const ce=0;re(ae-M.n[0]*.06,ce,oe-M.n[1]*.06,ae-M.n[0]*.04,M.top*.7,oe-M.n[1]*.04,.045,.028);for(let ge=0;ge<2;ge++){const we=C(r,-.5,.5);r(),re(ae-M.n[0]*.04,M.top*.45,oe-M.n[1]*.04,ae+A*we-M.n[0]*.03,M.top-C(r,.3,.6),oe+_*we-M.n[1]*.03,.018,.01)}const Me=Math.round(le*62*J);for(let ge=0;ge<Me;ge++){const we=C(r,-.5,.5)*le,T=Math.pow(r(),.7),Q=M.top+.2-T*(M.base===void 0?Math.min(2.4,M.top*.85):M.top-M.base)*(.55+.45*Math.cos(we*1.4));if(Q<.25)continue;const ne=.08+C(r,0,.3)*(1-T*.6)+(Q>M.top-.25?C(r,-.35,.05):0),ze=C(r,.14,.26),_e=r(),He=Math.round(C(r,14,26)),yt=Mo(r);_e<.25&&yt.setRGB(C(r,.42,.55),C(r,.01,.03),C(r,.08,.14));for(let St=0;St<He+14;St++){const Tt=C(r,-1,1)*ze,h0=C(r,-1,.6)*ze,V0=C(r,-.4,1)*ze,$o=M.p[0]+A*(H+we+Tt)+M.n[0]*(ne+V0),lo=Q+h0,Bo=M.p[1]+_*(H+we+Tt)+M.n[1]*(ne+V0);if(!(lo<.15)&&!(s($o,Bo,-.05)&&lo<2))if(St<He){const fs=yt.clone().multiplyScalar(C(r,.8,1.15));Oe(c,$o,lo,Bo,r()*6,r()*6,r()*6,C(r,.045,.07),fs)}else Oe(f,$o,lo,Bo,r()*6,r()*6,r()*6,C(r,.08,.12),ht(r,1))}}for(const ge of[1.2,2,2.8]){if(M.base!==void 0||ge>M.top-.15||ge<ce+.3)continue;const we=M.p[0]+A*H+M.n[0]*.035,T=M.p[1]+_*H+M.n[1]*.035;b.obox(we,T,A,_,le+.4,.008,ge-.004,ge+.004)}I.push({x:ae,z:oe,kind:"cicada"})}V==null||V()}const me=(M,z,R,F,A)=>{if(s(M,z,.3))return;const _=Ye(Math.round(M*1009+z*1709)),Z=Ye(Math.round(z*1777+M*379)),j=new X(M+C(_,-.14,.14),R*.49,z+C(_,-.14,.14));re(M,0,z,j.x,j.y,j.z,.16,.11);const O=A?6:5;for(let V=0;V<=O;V++){const he=V*2*Math.PI/O+C(_,-.25,.25),$=V===O?0:F*C(_,.36,.52),H=new X(M+Math.cos(he)*$,R*(V===O?.87:C(_,.65,.78)),z+Math.sin(he)*$);re(j.x,j.y,j.z,H.x,H.y,H.z,.084,.043);for(let le=0;le<6;le++){const ae=he+le*2.4,oe=F*C(_,.11,.27),ce=H.clone().add(new X(oe*Math.cos(ae),F*C(_,-.025,.21),oe*Math.sin(ae)));re(H.x,H.y,H.z,ce.x,ce.y,ce.z,.034,.012);const Me=F*C(_,.14,.21);de(ce.x,ce.y,ce.z,Me*.82,.84);for(let ge=0;ge<18;ge++){const we=ge*2.4+ae,T=(ge+.5)/9-1,Q=Math.sqrt(1-T*T),ne=new X(Math.cos(we)*Q,T*.84,Math.sin(we)*Q).multiplyScalar(Me),ze=ce.clone().addScaledVector(ne,.53),_e=ce.clone().add(ne);re(ce.x,ce.y,ce.z,_e.x,_e.y,_e.z,.011,.004);for(let He=0;He<Math.ceil(6+6*J);He++){const yt=_e.clone().lerp(ze,Z()*.42);Oe(f,yt.x,yt.y,yt.z,C(Z,.55,2.25),Math.PI/2-we+C(Z,-1.35,1.35),C(Z,-.75,.75),C(Z,.1,.18),ht(Z,le%3===0?2:0))}}}}W.push({x:M,z,r:.3}),I.push({x:M,z,kind:"cicada"})},P=(M,z,R)=>{const F=M+C(r,-.4,.4),A=z+C(r,-.4,.4);re(M,0,z,F,R,A,.26,.2,D),re(F,R-.6,A,F,R+.15,A,.3,.34,D);const _=26;for(let Z=0;Z<_;Z++){const j=Z%3===0,O=j?C(r,.35,.75):C(r,-.45,.1),V=Z*2.399+r()*.25;Oe(v,F,R+(j?.12:0),A,O,V,C(r,-.15,.15),(j?.75:1)*C(r,.9,1.15),ht(r,2))}W.push({x:M,z,r:.35})},U=(M,z,R)=>{re(M,0,z,M,R*.3,z,.12,.1);const F=new qt(.06,.5,R-.7,10,6),A=F.getAttribute("position");for(let Z=0;Z<A.count;Z++){const j=A.getY(Z)/(R-.7)+.5,O=Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*.5+.04,V=Math.atan2(A.getZ(Z),A.getX(Z)),he=O*(.9+.15*Math.sin(V*5+j*9));A.setXYZ(Z,Math.cos(V)*he,A.getY(Z),Math.sin(V)*he)}F.computeVertexNormals(),F.translate(M,.7+(R-.7)/2,z),m.push(F);const _=Math.round(1700*J);for(let Z=0;Z<_;Z++){const j=r(),O=.6+j*(R-.6),V=.55*Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,he=r()*Math.PI*2;Oe(l,M+Math.cos(he)*V,O,z+Math.sin(he)*V,C(r,-1.2,0),he+Math.PI/2,C(r,-.5,.5),C(r,.13,.18),ht(r,1))}};me(-149.3,37,4.6,2.6,!0),me(-147.2,42.8,4.2,2.4,!0),me(-168.46,11.7,6,3.4,!1),me(-163,15.9,5.2,3,!1),me(-175.35,7,4.4,3,!0),me(-157.2,61.8,4,2.2,!0),me(-139,47,5,3,!1),me(-166.5,79.7,4.2,2.4,!0);const B=ye();P(-188.4,75.6,9),B();for(const[M,z,R]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])P(M,z,R);for(const[M,z,R]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])U(M,z,R);const ee=(M,z,R)=>{for(let A=0;A<34;A++){const _=A/34,Z=.15+_*1.15,j=new be(C(r,.1,.14),C(r,.2,.25),C(r,.15,.19));Oe(d,M,.04,z,-Z,A*2.399+r()*.2,0,R*(1.05-_*.45)*C(r,.9,1.1),j)}W.push({x:M,z,r:.35*R+.2})},q=(M,z,R=1)=>{for(let F=0;F<12;F++){const A=r()*6.3,_=C(r,.1,.6);re(M,0,z,M+Math.sin(A)*Math.sin(_)*.5*R,Math.cos(_)*.5*R,z+Math.cos(A)*Math.sin(_)*.5*R,.012*R,.01*R),Oe(d,M+Math.sin(A)*Math.sin(_)*.5*R,Math.cos(_)*.5*R,z+Math.cos(A)*Math.sin(_)*.5*R,-_-.2,A,C(r,-.3,.3),C(r,.5,.75)*R,ht(r,0))}for(let F=0;F<4;F++){const A=M+C(r,-.25,.25),_=C(r,.85,1.1)*R,Z=z+C(r,-.25,.25);re(M,0,z,A,_,Z,.009*R,.005*R),Oe(h,A,_,Z,0,r()*6,1.4,.06,new be(.8,.28,.03))}W.push({x:M,z,r:.4})};P(-169.9,11.6,5.4),P(-169.7,28.4,4.3),q(-178.87,26.5,2.4),q(-178.15,26.19,2.1),q(-172.2,28.4),ee(-178,28.1,.75),ee(-183.1,12.5,.9),ee(-169.4,12.2,.7);const N=(M,z,R,F,A,_,Z=0)=>{const j=Math.hypot(R-M,F-z),O=(R-M)/j,V=(F-z)/j,he=new eo(j-Z,A-.08,_-.1);he.rotateY(-Math.atan2(V,O)),he.translate((M+R-Z*O)/2,(A-.08)/2,(z+F-Z*V)/2),m.push(he);const $=Math.round(j*_*260*J);for(let H=0;H<$;H++){const le=C(r,0,j-Z),ae=r();let oe=C(r,-.5,.5)*_,ce=C(r,.05,A);ae<.4?ce=A+C(r,-.04,.02):oe=(ae<.7?-.5:.5)*_+C(r,-.03,.03),Oe(l,M+O*le-V*oe,ce,z+V*le+O*oe,C(r,-1.5,1.5),r()*6.3,C(r,-1,1),.07*C(r,.8,1.2),ht(r,1))}for(let H=.3;H<j-Z;H+=.6)W.push({x:M+O*H,z:z+V*H,r:_*.5+.05})};for(const[M,z,R]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){N(...ie(tt,M,1.23),...ie(tt,z,1.23),R,.59);for(let F=M+.28;F<z;F+=.47){const[A,_]=ie(tt,F,1.11);te(A,R-.1,_,.24,95,0,f,.072,{col:()=>new be(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const M of[-1,1]){const z=ie(ot,-.3,M*1.6),R=ie(ot,-3.7,M*1.6);N(...z,...R,M>0?1.1:.74,.68)}N(Ce.x0+.6,Ce.z1-.55,Ce.x1-2.2,Ce.z1-.55,.85,.7),N(Ce.x0+.5,Ce.z0+.8,Ce.x0+.5,Ce.z1-2.6,.95,.7),N(Ce.x0+1.2,Ce.z0+.5,Ce.x1-3,Ce.z0+.5,.8,.6);{const M=Math.round(9e3*J);for(let z=0;z<M;z++){const R=C(r,Ce.x0+.9,Ce.x1-.3),F=C(r,Ce.z0+.9,Ce.z1-1);if(g1(R,F))continue;const A=new be(C(r,.05,.1),C(r,.12,.2),C(r,.025,.045));Oe(p,R,0,F,C(r,-.35,.35),r()*6.3,C(r,-.3,.3),C(r,.06,.11),A)}}for(const M of K1.trees.slice(1)){const[z,R]=M.point;re(z,0,R,z,M.trunk+.54,R,.065,.04),te(z,M.trunk+M.crownHeight/2,R,M.crown/2,960,1,f,.076),W.push({x:z,z:R,r:.15})}for(const M of t0.cypresses)U(M.at[0],M.at[1],M.height);for(const M of so.planters){const z=(M.o[0]+M.o[1])/2;N(...ie(kt,M.s[0],z),...ie(kt,M.s[1],z),M.planting.height,.34);for(let R=M.s[0]+.2;R<M.s[1];R+=.37){const[F,A]=ie(kt,R,z);te(F,C(L,1.14,1.38),A,.245,126,0,f,.068,{col:()=>new be(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const M of Lo){const[z,R,F,A]=M;for(let _=0;_<3800*J;_++){const Z=r(),j=r(),O=V=>(1-j)*(z[V]+(R[V]-z[V])*Z)+j*(A[V]+(F[V]-A[V])*Z);Oe(p,O(0),.098,O(1),C(r,-.38,.38),r()*6.28,0,C(r,.035,.076),ht(r,2))}}for(const M of[-1,1]){const[z,R]=ie(Xe,-1.55,M*1.34);for(let _=0;_<24;_++)Oe(i,z,qe+.08,R,-C(L,.14,.83),_*2.4,0,C(L,.65,1.42),ht(L,0));const[F,A]=ie(Xe,wt-1.65,M*.83);b.obox(F,A,1,0,.013,.013,2.82,3.46),te(F,2.78,A,.36,325,1,f,.075);for(let _=0;_<6;_++){const Z=_*2.39;for(let j=0;j<11;j++)Oe(f,F+Math.cos(Z)*.22,2.73-j*.05,A+Math.sin(Z)*.22,2.1,Z+j,0,.135,ht(L,0))}}P(-122.57,81.95,7.1),me(-138.07,82.45,4.3,2.2,!0),me(-142.07,86.45,5.7,3.4,!1),me(-139.07,98.45,5.5,2.6,!1);for(const[M,z]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])q(M,z,2.6);N(-138.64,90.42,-134.84,98.71,1.44,.8);for(let M=0;M<32;M++){const z=M/32,R=-138.39+z*3.68,F=90.36+z*8.22;te(R,C(L,1.27,1.48),F,C(L,.21,.32),90,1,f,.085,{col:()=>new be(.71,.024,.04),frac:.085,sc:h,size:.057})}N(-134.96,98.59,-136.61,99.59,1.42,.66);for(let M=0;M<9;M++)te(-134.95-M*.2,1.37,98.66+M*.12,.235,80,1,f,.08,{col:()=>new be(.71,.024,.04),frac:.09,sc:h,size:.055});N(-135.95,83.3,-125,82.1,1.15,.65),N(-124.9,82.1,-118.3,83.5,1.14,.69),N(-118.2,86.22,-117.1,93.57,1.04,.85),N(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[M,z]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])q(M,z,2.38);me(-112.4,84.9,5.7,3.3,!1),P(-111.8,89.3,8.7),U(-115.2,86.8,5.4);const K=[f.build("leaves"),l.build("hedge-leaves"),i.build("big-leaves"),c.build("bougainvillea"),h.build("flowers"),u.build("fan-palms"),v.build("feather-palms"),d.build("blades"),p.build("lawn-tufts"),w.build("fallen-petals"),y.build("dry-leaves"),x.build("herbs")];if(b.vertexCount){const M=new Ie(b.build(),e.ironBlack);M.castShadow=!0,M.receiveShadow=!0,a.add(M)}for(const M of K)M&&a.add(M);const fe=(M,z,R)=>{if(!M.length)return;const F=M0(M),A=new Ie(F,z);A.castShadow=!0,A.receiveShadow=!0,A.name=R,a.add(A)};return fe(k,e.bark,"trunks"),fe(D,e.palmBark,"palm-trunks"),fe(G,e.foliageCore,"hedge-cores"),fe(m,e.foliageCore,"foliage-cores"),fe(g,e.soilMound,"soil-mounds"),{group:a,obstacles:W,emitters:I}}function M0(e){const o=[],t=[],s=[],n=[];for(const r of e){const f=(r.index,r),l=o.length/3,i=f.getAttribute("position"),c=f.getAttribute("normal"),h=f.getAttribute("uv");for(let u=0;u<i.count;u++)o.push(i.getX(u),i.getY(u),i.getZ(u)),c?t.push(c.getX(u),c.getY(u),c.getZ(u)):t.push(0,1,0),h?s.push(h.getX(u),h.getY(u)):s.push(0,0);if(f.index)for(let u=0;u<f.index.count;u++)n.push(f.index.getX(u)+l);else for(let u=0;u<i.count;u++)n.push(l+u);r.dispose()}const a=new Wt;return a.setAttribute("position",new Ke(o,3)),a.setAttribute("normal",new Ke(t,3)),a.setAttribute("uv",new Ke(s,2)),a.setIndex(o.length/3>65535?new Rn(n,1):new Gn(n,1)),a.computeBoundingSphere(),a}let G0=[],Q0=[];function kn(e,o,t,s,n=28){const a=new Fn(e.map(([r,f])=>new st(r,f)),n);return a.translate(o,t,s),a}function z1(e,o,t=0){for(const s of Rt)if(f0(s,e,o).d<=s.hw+t)return!0;for(const s of ct)if(vt(s,e,o,t))return!0;return e>Ce.x0-t&&e<Ce.x1+t&&o>Ce.z0-t&&o<Ce.z1+t}function ii(){const e=[];for(const t of Rt)for(const s of pr(t,t.front))e.push([pt(s)]);e.push([pt(It($e,-2.6,mt+.01,-Ae-.3,Ae+.3))]);for(const{side:t,bays:s}of $1)for(const n of s)e.push([pt(It($e,n-U0/2-.04,n+U0/2+.04,t*(Ae+.25),t*(Ae+Go+.12)))]);e.push([pt(It($e,Qe.a0,Qe.a1,-Qe.hw,Qe.hw))]),e.push([pt(It($e,it.a0-.01,it.a1+.3,-1.7-.32,it.hw+.32))]),e.push([pt(It(Je,-1,lt+1.05,-Ue-.3,Ue+.3))]),e.push([pt([[Ce.x0,Ce.z0],[Ce.x1,Ce.z0],[Ce.x1,Ce.z1],[Ce.x0,Ce.z1]])]);for(const t of Lo)e.push([pt(t)]);e.push([pt(W1)]),e.push([pt(It(co,-.4,4.55,-.6,.6))]),e.push([pt(It(Xe,-1.2,wt+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([pt(o)]),e}function pt(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function zn(e,o,t){for(const s of e){if(!Kt(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)Kt(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function k0(e){return(o,t,s,n,a,r,f)=>{const l=(t+s)/2,i=(n+a)/2,c=e.p[0]+e.d[0]*l+e.n[0]*i,h=e.p[1]+e.d[1]*l+e.n[1]*i;o.obox(c,h,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),r,f)}}function ci(e,o,t,s,n,a){const r=(v,d)=>[o.p[0]+o.d[0]*v+o.n[0]*d,o.p[1]+o.d[1]*v+o.n[1]*d],f=r(t,.02),l=r(s,.02),i=r(s,a),c=r(t,a),h=n-a*.38;e.awning.quad([f[0],n,f[1]],[c[0],h,c[1]],[i[0],h,i[1]],[l[0],n,l[1]]),e.awning.quad([c[0],h,c[1]],[c[0],h-.2,c[1]],[i[0],h-.2,i[1]],[i[0],h,i[1]]);const u=k0(o);for(const v of[t+.05,s-.05])u(e.ironB,v-.01,v+.01,0,a,h-.02,h)}function li(e,o,t,s,n){const a=k0(o),r=n/2;Qt(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-r,t+r,0,.95,s-.12,s);for(const d of[t-r+.1,t,t+r-.1])a(e.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);a(e.timber,t-r,t+r,.88,.95,s+.95,s+1);for(let d=t-r+.04;d<=t+r-.03;d+=.12)a(e.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){a(e.timber,t+d*r-.035,t+d*r+.035,0,.95,s+.95,s+1);for(let p=.08;p<.9;p+=.12)a(e.ironB,t+d*r-.009,t+d*r+.009,p-.009,p+.009,s,s+.95)}const f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=s+2.55,i=f(t-r-.15,0),c=f(t+r+.15,0),h=f(t+r+.15,1.15),u=f(t-r-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([u[0],l-.42,u[1]],[h[0],l-.42,h[1]],[c[0],l,c[1]],[i[0],l,i[1]],[0,0],[n+.3,0],[n+.3,v],[0,v]),e.soffit.quad([i[0],l-.05,i[1]],[c[0],l-.05,c[1]],[h[0],l-.46,h[1]],[u[0],l-.46,u[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,l-.5,l-.42);for(const d of[-1,1])a(e.timberDark,t+d*(r+.05)-.05,t+d*(r+.05)+.05,0,1.05,l-.5,l-.42),a(e.timberDark,t+d*(r+.05)-.04,t+d*(r+.05)+.04,0,.08,l-1.1,l-.42)}function i1(e,o,t,s){const n=s-.51,[a,r]=ie(o,t,0);for(const f of[-.077,.077])for(const l of[-.077,.077])Pe(e.ironB,o,t+f-.006,t+f+.006,l-.006,l+.006,n,n+.245);Pe(e.pane,o,t-.074,t+.074,-.074,.074,n,n+.245),Pe(e.ironB,o,t-.09,t+.09,-.09,.09,n-.012,n+.01),G0.push(kn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,r)),G0.push(kn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,r))}function Pn(e,o,t,s,n,a,r,f){const l=[o.d[0]*Math.cos(r)*f+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*f+o.n[1]*Math.sin(r)],i=o.p[0]+o.d[0]*t+o.n[0]*.03,c=o.p[1]+o.d[1]*t+o.n[1]*.03,h=i+l[0]*(s/2),u=c+l[1]*(s/2),v=[l[0]*f,l[1]*f];e.timber.obox(h,u,v[0],v[1],s,.035,n,n+.06),e.timber.obox(h,u,v[0],v[1],s,.035,a-.06,a);for(const d of[-1,1])e.timber.obox(h+l[0]*d*(s/2-.025),u+l[1]*d*(s/2-.025),v[0],v[1],.05,.035,n,a);for(let d=n+.08;d<a-.08;d+=.055)e.timber.obox(h,u,v[0],v[1],s-.08,.026,d,d+.035)}function bt(e,o,t,s,n,a,r,f=e.timber){o(f,t,t+.05,r,r+.035,n,a),o(f,s-.05,s,r,r+.035,n,a),o(f,t,s,r,r+.035,n,n+.06),o(f,t,s,r,r+.035,a-.06,a);for(let i=n+.08;i<a-.08;i+=.055)o(f,t+.04,s-.04,r+.005,r+.035-.004,i,i+.035)}function P1(e,o,t,s,n,a,r){const f=s/2+.06,l=.016;for(let i=t-f+.05;i<=t+f-.04;i+=.105)o(e.ironG,i-l/2,i+l/2,r-l,r,n-.02,a+.02);for(const i of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,r-l*1.4,r+.004,i-.012,i+.012),o(e.ironG,t-f-.01,t-f+.01,.01,r,i-.01,i+.01),o(e.ironG,t+f-.01,t+f+.01,.01,r,i-.01,i+.01);for(let i=n+.2;i<a-.1;i+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,r,i-.008,i+.008),o(e.ironG,t+f-.008,t+f+.008,.02,r,i-.008,i+.008);o(e.painted,t-f-.08,t+f+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,r+.05,n-.1,n-.03)}let Eo=[];function cs(e,o,t,s){e({obox:(a,r,f,l,i,c,h)=>Eo.push([a,r,h,s])},o-.01,o+.01,0,.002,t,t+.01)}function Qt(e,o,t,s,n,a){const r=s/2;cs(o,t,n-.11,r+.08);const f=.17;o(e.glass,t-r,t+r,-.02,.006,n,a),o(e.painted,t-r-.12,t-r,0,f,n-.02,a+.12),o(e.painted,t+r,t+r+.12,0,f,n-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,f,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,f-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-r,t+r,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,f+.07,n-.06,n),o(e.painted,t-r-.1,t+r+.1,0,f-.02,n-.11,n-.06)}function ui(e,o,t,s,n){const a=s/2,r=2.12,f=n()<.7?e.timber:e.timberDark;o(f,t-a,t+a,-.04,0,0,r);const l=s>1.15?2:1,i=s/l;for(let c=0;c<l;c++){const h=t-a+c*i;for(let u=0;u<3;u++){const v=.18+u*.64;o(f,h+.09,h+i-.09,0,.022,v,v+.52)}o(e.ironB,h+i*(c===0?.85:.15)-.015,h+i*(c===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),cs(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function ls(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function D1(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function fi(e,o,t){const s=k0(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),r=n/a,f=Vn.some(({facade:i})=>[o.p,o.q].every(([c,h])=>i.some(([u,v])=>Math.hypot(c-u,h-v)<.001))),l=o.H>4.5;for(let i=0;i<a;i++){const c=r*(i+.5),h=t(),u=h<.62&&t()<.55;!f&&h<.62?(Qt(e,s,c,.8,1,2),u?(bt(e,s,c-.41,c-.01,1.01,1.99,.03,e.shutterG),bt(e,s,c+.01,c+.41,1.01,1.99,.03,e.shutterG)):(bt(e,s,c-.98,c-.56,1.01,1.99,0,e.shutterG),bt(e,s,c+.56,c+.98,1.01,1.99,0,e.shutterG))):!f&&h<.8&&(Qt(e,s,c,.5,1.45,1.95),P1(e,s,c,.5,1.45,1.95,.1)),l&&t()<.85&&(Qt(e,s,c,.8,3.55,4.75),t()<.5?(bt(e,s,c-.98,c-.56,3.56,4.74,0,e.shutterG),bt(e,s,c+.56,c+.98,3.56,4.74,0,e.shutterG)):(bt(e,s,c-.41,c-.01,3.56,4.74,.03,e.timber),bt(e,s,c+.01,c+.41,3.56,4.74,.03,e.timber))),t()<.3&&ls(e,s,c+.9,.3)}n>3&&t()<.6&&D1(e,s,n-.25,o.H)}function hi(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function di(e,o,t,s){Qt(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function us(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,f=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:r,y:s+.14,z:f,hanging:!1})}function pi(e,o,t,s){const n=k0(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),f=a/r,l=o.H>4.5;for(let i=0;i<r;i++){const c=f*(i+.5),h=t();if(h<.42?(Qt(e,n,c,.95,.85,1.95),t()<.6&&(bt(e,n,c-.46,c-.01,.86,1.94,.008),bt(e,n,c+.01,c+.46,.86,1.94,.008)),P1(e,n,c,.95,.85,1.95,.26),t()<.5&&ls(e,n,c+.85,.32)):h<.62?ui(e,n,c,t()<.5?1:1.4,t):h<.78&&(Qt(e,n,c,.6,1.25,1.85),P1(e,n,c,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&t()<.6&&ci(e,o,c-Math.min(1,f*.42),c+Math.min(1,f*.42),2.45,1.15),l&&o.kind==="pool"&&t()<.5)li(e,o,c,3.3,Math.min(1.9,f*.8));else if(l){const u=t();if(u<.55){Qt(e,n,c,.9,3.55,4.85);const v=Dn(t)*1.3+.15,d=Dn(t)*1.3+.15;Pn(e,o,c-.58,.46,3.55,4.85,Math.PI-v,1),Pn(e,o,c+.58,.46,3.55,4.85,d,1)}else u<.75?di(e,n,c,3.3):u<.85&&(Qt(e,n,c,.9,3.55,4.85),bt(e,n,c-.46,c-.01,3.56,4.84,.06),bt(e,n,c+.01,c+.46,3.56,4.84,.06))}i%3===1&&t()<.7&&us(e,n,Math.min(a-.3,c+f*.5),2.25,s,o)}a>3&&t()<.75&&D1(e,n,.25,o.H),a>7&&t()<.5&&D1(e,n,a-.25,o.H)}function Dn(e){return e()}function vi(e,o){const t=k0(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function ko(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,r=o.H-.06,f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],l=f(-.05,.55),i=f(o.len+.05,.55),c=f(o.len+.05,-n),h=f(-.05,-n),u=Math.hypot(.55+n,a);e.roof.quadUV([l[0],r,l[1]],[i[0],r,i[1]],[c[0],r+a,c[1]],[h[0],r+a,h[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([i[0],r-.05,i[1]],[l[0],r-.05,l[1]],[h[0],r+a-.05,h[1]],[c[0],r+a-.05,c[1]]),e.soffit.quad([l[0],r-.05,l[1]],[i[0],r-.05,i[1]],[c[0],r+a-.05,c[1]],[h[0],r+a-.05,h[1]]);const v=k0(o);for(let d=.18;d<o.len-.1;d+=.5)v(e.timberDark,d-.04,d+.04,0,.55-.12,r-.13,r-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const g=new qt(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(d+o.d[0]*m-o.n[0]*.028,r+.018,p+o.d[1]*m-o.n[1]*.028),Q0.push(g)}}v(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,r+a),v(e.terra,-.06,o.len+.06,-n-.12,-n+.1,r+a-.02,r+a+.07),v(e.terra,-.06,o.len+.06,-n-.08,-n+.06,r+a+.07,r+a+.12);for(const d of[-.05,o.len+.05]){const p=f(d,.55),m=f(d,-n);e.stucco.quad([p[0],r-.05,p[1]],[m[0],r-.05,m[1]],[m[0],r+a-.03,m[1]],[p[0],r-.03,p[1]]),e.stucco.quad([p[0],r-.03,p[1]],[m[0],r+a-.03,m[1]],[m[0],r-.05,m[1]],[p[0],r-.05,p[1]])}}function T0(e,o,t,s,n,a,r,f){const l=new _0;l.moveTo(-t,s),l.lineTo(-a,s),l.lineTo(-a,r),l.absarc(0,r,a,Math.PI,0,!0),l.lineTo(a,s),l.lineTo(t,s),l.lineTo(t,n),l.lineTo(-t,n),l.lineTo(-t,s);const i=new J0(l,{depth:f,bevelEnabled:!1,curveSegments:28}),[c,h]=ie(e,o,0),u=new Lt().makeBasis(new X(e.az,0,-e.ax),new X(0,1,0),new X(e.ax,0,e.az));return u.setPosition(c,0,h),i.applyMatrix4(u),i}function Pe(e,o,t,s,n,a,r,f){const[l,i]=ie(o,(t+s)/2,(n+a)/2);e.obox(l,i,o.ax,o.az,s-t,a-n,r,f)}function mi(e){const o=new Ge,t=new Dt;t.name="architecture";const s=new Ge,n={stucco:new Ge,painted:new Ge,glass:new Ge,timber:new Ge,timberDark:new Ge,ironG:new Ge,ironB:new Ge,terra:new Ge,eaveClay:new Ge,roof:new Ge,lantern:new Ge,ceramic:new Ge,rubber:new Ge,soffit:new Ge,pane:new Ge,awning:new Ge,shutterG:new Ge,coir:new Ge,hose:new Ge},a=[],r=[],f=[],l=[],i=at(Ct.origin,Ct.along),c=[];G0=[],Q0=[],Eo=[];const h=ii();for(const P of ua)h.push([pt(P)]);const u=ln.filter(P=>!P.passage||P.passage==="Calle Elena covered walkway").map(P=>[pt(P.ring),...P.holes.map(pt)]);let v=[];try{v=H1.difference(H1.union(u[0],...u.slice(1)),...h)}catch(P){console.warn("pilot: clipping failed",P),v=u.map(U=>U)}const d=(P,U)=>{for(const B of ln)if(Kt(P,U,B.ring)){const ee=p0(B.id)/4294967296;return B.floors>=2?5.75+ee*.5:B.floors===1?3.15+ee*.3:2.6}return 5.9};for(const P of v){const U=P[0];if(Math.abs(Do(U))<1.5)continue;let B=0,ee=0;for(const fe of U)B+=fe[0],ee+=fe[1];B/=U.length,ee/=U.length;let q=d(B,ee);if(!Kt(B,ee,U)){const fe=U[0],M=U[1];q=d((fe[0]+M[0])/2+.01,(fe[1]+M[1])/2+.01)}n.stucco.seed=p0(String(B.toFixed(1)))%997/997;const N=Ye(p0(B.toFixed(1)+"/"+ee.toFixed(1)))()<.62,K=P.map((fe,M)=>{const z=fe.slice(0,-1),R=Do(z);return(M===0?R>0:R<0)?z:z.slice().reverse()});for(const fe of K)for(let M=0;M<fe.length;M++){const z=fe[M],R=fe[(M+1)%fe.length],F=R[0]-z[0],A=R[1]-z[1],_=Math.hypot(F,A);if(_<.05)continue;const Z=[F/_,A/_],j=[Z[1],-Z[0]],[O,V]=Ve(nt,(z[0]+R[0])/2,(z[1]+R[1])/2);(O>-2&&O<32&&Math.abs(V)<12?s:n.stucco).quad([R[0],-.02,R[1]],[z[0],-.02,z[1]],[z[0],q,z[1]],[R[0],q,R[1]],0,-.02);const $=(z[0]+R[0])/2+j[0]*.5,H=(z[1]+R[1])/2+j[1]*.5;if(fa($,H))continue;let le="back";for(const we of Rt)f0(we,$,H).d<we.front+.6&&(le="lane");$>Ce.x0&&$<Ce.x1&&H>Ce.z0&&H<Ce.z1&&(le="pool");{const we=H>68?b1:x1,T=we[0]-$,Q=we[1]-H,ne=Math.hypot(T,Q);le==="back"&&ne<30&&(T*j[0]+Q*j[1])/ne>.55&&_>2.5&&(le="pool")}const ae=vt(ct[0],$,H,.6)||vt(ct[1],$,H,.8)||vt(ct[3],$,H,.8);ae&&(le="back");const ce=ta($,H)?d1([...Object.values(n).map(we=>we.idx),G0,Q0,r,Eo]):void 0,Me={p:z,q:R,d:Z,n:j,len:_,H:q,kind:le};let ge=.2;{const we=(z[0]+R[0])/2,T=(z[1]+R[1])/2;for(;ge<8&&Kt(we-j[0]*ge,T-j[1]*ge,U);)ge+=.2}if(le==="back"&&!ae&&fe===K[0]&&_>2.4){const we=(z[0]+R[0])/2+j[0]*1.6,T=(z[1]+R[1])/2+j[1]*1.6;let ne=we>X0.x0-12&&we<X0.x1+12&&T>X0.z0-12&&T<X0.z1+12&&!zn(v,we,T);for(const ze of ct)vt(ze,we,T,.6)&&(ne=!1);ne&&fi(n,Me,Ye(p0("b"+z[0].toFixed(2)+","+z[1].toFixed(2))))}if(le==="lane"||le==="pool"){const we=Ye(p0(z[0].toFixed(2)+","+z[1].toFixed(2)));pi(n,Me,we,r),we()<.35&&_>2&&f.push({p:z,q:R,n:j,top:Math.min(q,3.2)})}M<0||fe!==K[0]||(N||le==="lane"||le==="pool"?_>.8&&ko(n,Me,ge/2-.05):_>.3&&vi(n,Me)),ce==null||ce()}if(N&&Math.abs(Do(U))>28&&Kt(B,ee,U)){const fe=Ye(p0("ch"+B.toFixed(1))),M=B+(fe()-.5)*1.5,z=ee+(fe()-.5)*1.5;Kt(M,z,U)&&hi(n,M,z,q-.1,1.7+fe()*.5)}try{n.painted.horizontal(K[0],q,!0,void 0,K.slice(1))}catch{}}const p=$e,m=6.15,g=mt;n.painted.horizontal(It(p,0,g,-Ae-.26,Ae+.26),no,!1),Pe(n.stucco,p,0,g,-Ae-.3,Ae+.3,no,m);const{risers:w,rampLength:y,rampAcross:x}=xt.level;Pe(n.terra,p,w[2]+.04,g,-Ae,x[0],0,Ee-.001),Pe(n.terra,p,xt.level.rampLength,g,x[0],Ae,0,Ee-.001),Pe(n.terra,p,Qe.a0,Qe.a1,-Qe.hw,Qe.hw,0,Ee-.001);const S=Ee/w.length;for(let P=0;P<2;P++){const U=w[P];Pe(n.painted,p,U,w[P+1],-Ae,x[0],0,(P+1)*S-.03),Pe(n.terra,p,U+.04,w[P+1],-Ae,x[0],(P+1)*S-.03,(P+1)*S),Pe(n.painted,p,U,U+.04,-Ae,x[0],(P+1)*S-.03,(P+1)*S+.004)}Pe(n.painted,p,w[2],w[2]+.04,-Ae,x[0],0,Ee+.004);{const P=x[0],U=Ae,B=ie(p,0,P),ee=ie(p,0,U),q=ie(p,y,P),N=ie(p,y,U);n.rubber.quad([B[0],.005,B[1]],[ee[0],.005,ee[1]],[N[0],Ee,N[1]],[q[0],Ee,q[1]]),n.painted.quad([B[0],0,B[1]],[q[0],0,q[1]],[q[0],Ee,q[1]],[B[0],.005,B[1]])}const b=[];b.push(T0(p,-.3,Ae+.3,0,m,Ae-.05,1.72,.3)),b.push(T0(p,g-.3,Ae+.3,Ee-.01,m,1.15,Ee+1.42,.32));for(const[P,U]of[[g-.36,g-.3],[g+.02,g+.08]])for(const B of[-1,1])Pe(n.painted,p,P,U,B*1.15,B*Ae,Ee+1.37,Ee+1.45);for(const P of[-1,1])Pe(n.painted,p,g-.36,g+.08,P*1.15-.04,P*1.15+.04,Ee+1.37,Ee+1.45);for(const P of[-1,1])Pe(n.painted,p,-.36,-.28,P*(Ae-.05),P*(Ae+.3),1.67,1.75);const k=Qe;Pe(n.stucco,p,k.a0,k.a1+.3,-k.hw-.3,-k.hw,0,3.4),Pe(n.stucco,p,k.a0,k.a1+.3,k.hw,k.hw+.3,0,3.4);const D=d0.opening/2+d0.pierWidth/2,G=Ee+d0.height,W=k.a1;for(const P of[-D,0,D]){const U=d0.pierWidth/2;Pe(n.painted,p,W-.13,W+.13,P-U,P+U,Ee,G),Pe(n.painted,p,W-.17,W+.17,P-U-.04,P+U+.04,G-.12,G)}Pe(n.painted,p,W-.14,W+.14,-k.hw,k.hw,G,G+d0.headHeight);for(const P of[-1,1]){const U=P*D/2,B=(D-d0.pierWidth)/2;for(let ee=-4;ee<=4;ee++){const q=U+ee*(B-.02)/4;Pe(n.ironG,p,W-.02,W+.02,q-.011,q+.011,Ee+.04,G-.08)}for(const ee of[.05,.95,1.84,2.05])Pe(n.ironG,p,W-.034,W+.034,U-B,U+B,Ee+ee,Ee+ee+.045)}const I=it,J=Ee+2.25;for(const P of[-1,1]){Pe(n.stucco,p,I.a0,I.a1+.3,P*I.hw,P*(I.hw+.3),0,J),Pe(n.painted,p,I.a0,I.a1+.3,P*(I.hw-.04),P*(I.hw+.34),J,J+.07),Pe(n.painted,p,I.a0+.3,I.a1-.3,P*I.path,P*(I.path+.1),Ee,Ee+.16);const U=ie(p,P>0?I.a0+.4:I.a1-.4,P*I.hw),B=ie(p,P>0?I.a1-.4:I.a0+.4,P*I.hw);f.push({p:U,q:B,n:[-p.cx*P,-p.cz*P],top:J+.05});for(let ee=I.a0+.6;ee<I.a1-.4;ee+=.6){const[q,N]=ie(p,ee,P*(I.path+I.hw)/2+P*.05);l.push({x:q,z:N,nx:p.cx*P,nz:p.cz*P,width:I.hw-I.path-.12,lane:"garden",s:ee})}}Pe(n.terra,p,I.a0,I.a1+.3,-1.7,I.hw,0,Ee-.001),Pe(n.painted,p,I.a1,I.a1+.2,-1.7,I.hw,Ee,J),f.push({p:ie(p,k.a0+.2,k.hw),q:ie(p,k.a1-.2,k.hw),n:[-p.cx,-p.cz],top:3.4}),f.push({p:ie(p,k.a1-.2,-k.hw),q:ie(p,k.a0+.2,-k.hw),n:[p.cx,p.cz],top:3.4});const re=[],de=(P,U,B,ee)=>{const[q,N]=ie(p,P,U);re.push(new f1(ee,14,10).translate(q,Ee+B,N))};for(const{side:P,along:U,width:B,height:ee,bays:q}of $1){const N=(A,_,Z,j,O,V,he)=>Pe(A,p,_,Z,P*Ae-Math.max(P*j,P*O),P*Ae-Math.min(P*j,P*O),Ee+V,Ee+he),K=U-B/2,fe=U+B/2,M=6.55,z=U0/2,R=q[0]-z,F=q[1]+z;for(const[A,_]of[[0,R],[q[0]+z,K-.1],[fe+.1,q[1]-z],[F,M-.44],[M+.44,g]])N(n.painted,A,_,-Go-.06,0,-Ee,2.65);N(n.painted,R,F,-.025,.016,-.04,To),N(n.painted,K-.1,fe+.1,-.3,0,ee+.08,2.65),n.painted.horizontal(It(p,K-.1,fe+.1,P*Ae,P*(Ae+.27)),Ee+ee+.08,!1),N(n.terra,K-.1,fe+.1,-.26,-.025,0,To);for(const A of q){const _=A-z,Z=A+z,j=Go,O=To;N(n.terra,_,Z,-j-.04,-.025,0,O);const V=new _0;V.moveTo(-z,2.1),V.quadraticCurveTo(0,2.32,z,2.1),V.lineTo(z,2.65),V.lineTo(-z,2.65),V.closePath();const he=new J0(V,{depth:j+.05,bevelEnabled:!1,curveSegments:18}),[$,H]=ie(p,A,P*Ae+Math.min(P,0)*(j+.05));he.applyMatrix4(new Lt().makeBasis(new X(p.ax,0,p.az),new X(0,1,0),new X(p.cx,0,p.cz)).setPosition($,Ee,H));const le=new Ie(he,e.painted);le.castShadow=le.receiveShadow=!0,t.add(le);const ae=(oe,ce,Me,ge,we,T,Q)=>N(oe,A+ce,A+Me,ge-j,we-j,O+T,O+Q);ae(n.timberDark,-z,z,-.07,-.015,0,2.14),ae(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const oe of[-1,1])ae(n.timberDark,oe*.438-.023,oe*.438+.023,-.016,.036,0,2.045),ae(n.timber,oe*.373-.036,oe*.373+.036,.007,.026,.02,1.98);for(const oe of[.02,.82,1.9])ae(n.timber,-.34,.34,.007,.026,oe,oe+.08);for(let oe=0;oe<6;oe++){const ce=-.33+oe*.11;ae(n.timberDark,ce,ce+.106,.008,.017,.1,1.9)}ae(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const oe of[-.11,0,.11])ae(n.ironG,oe-.01,oe+.01,.021,.047,1.18,1.54),ae(n.ironG,-.18,.18,.04,.059,1.35+oe,1.37+oe);de(A-.32,P*(Ae+j-.05),O+.86,.034),N(n.painted,A-.37,A+.37,-.82,-.14,O,O+.004);for(let oe=0;oe<9;oe++){const ce=A-.32+.08*oe;N(n.ceramic,ce-.026,ce+.026,-.207,-.155,O+.004,O+.006)}for(const oe of[-1,1])for(let ce=0;ce<7;ce++){const Me=A+oe*.327,ge=-.28-ce*.08;N(n.ceramic,Me-.026,Me+.026,ge,ge+.05,O+.004,O+.006)}N(n.coir,A-.29,A+.29,-.81,-.22,O+.004,O+.019),N(n.painted,_,_+.022,-.46,-.38,1.16,1.25)}N(n.timberDark,K-.1,fe+.1,-.25,-.19,0,ee+.08);for(const A of[K,U]){const _=A+B/2;N(n.timberDark,A+.004,_-.004,-.19,-.16,.02,ee);for(const[Z,j]of[[.12,.79],[.9,ee-.1]]){for(const[O,V]of[[0,.134],[.017,.126]]){const he=A+.06+O,$=_-.06-O,H=Z+O,le=j-O;for(const ae of[he,$-.017])N(n.timberDark,ae,ae+.017,-.16,-V,H,le);for(const ae of[H,le-.017])N(n.timberDark,he+.017,$-.017,-.16,-V,ae,ae+.017)}N(n.timber,A+.1,_-.1,-.151,-.144,Z+.04,j-.04)}}for(const A of[-.055,.055])de(U+A,P*(Ae+.132),.85,.03);N(n.painted,M-.44,M+.44,-.3,0,0,.97),N(n.painted,M-.44,M+.44,-.3,0,2.08,2.65),N(n.terra,M-.46,M+.46,-.25,.065,.96,1),N(n.timberDark,M-.44,M+.44,-.25,-.17,1,2.08),bt(n,N,M-.44,M,1,2.08,-.16),bt(n,N,M,M+.44,1,2.08,-.16),N(n.ceramic,K-.245,K-.115,0,.016,1.53,1.66),N(n.painted,5.58,5.9,0,.012,.17,.38);for(let A=0;A<5;A++)N(n.painted,5.62,5.86,.012,.025,.21+A*.03,.223+A*.03)}const te=new Ie(M0(re),e.brass);te.name="elena-brass-knobs",t.add(te);const ue=xt.signs[0],[Se,E]=ie(p,Math.min(ue.along,y-ue.width/2-.05),Ae);c.push({x:Se,z:E,y:Ee+ue.up,nx:-p.cx,nz:-p.cz,text:ue.text.join(" "),w:ue.width});const L=xt.hatch;Pe(n.painted,p,L.along-L.width/2,L.along+L.width/2,Ae-.025,Ae,L.up-L.height/2,L.up+L.height/2);for(const P of[xt.lantern.along,6.95])i1(n,p,P,no);{const P=ie(p,-.3,Ae+.3),U=ie(p,-.3,-Ae-.3),B=U[0]-P[0],ee=U[1]-P[1],q=Math.hypot(B,ee),N=[B/q,ee/q];ko(n,{p:P,d:N,n:[N[1],-N[0]],len:q,H:m})}{const P=Xt.gateway,U=P.opening[1],B=P.thickness/2,ee=new _0;ee.moveTo(-U-.16,0),ee.lineTo(-U,0),ee.lineTo(-U,P.archSpring),ee.absellipse(0,P.archSpring,U,P.archCrown-P.archSpring,Math.PI,0,!0,0),ee.lineTo(U,0),ee.lineTo(U+.16,0),ee.lineTo(U+.16,P.top-.13),ee.quadraticCurveTo(0,P.top+.13,-U-.16,P.top-.13);const q=new J0(ee,{depth:P.thickness,bevelEnabled:!1,curveSegments:24});q.rotateY(Math.atan2(ot.ax,ot.az));const[N,K]=ie(ot,-B,0);q.translate(N,0,K),b.push(q);const fe=new _0,M=P.top-.13;fe.moveTo(-.98,M-.02),fe.quadraticCurveTo(0,M+.27,.98,M-.02),fe.lineTo(.98,M+.065),fe.quadraticCurveTo(0,M+.355,-.98,M+.065);const z=new J0(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[R,F]=ie(ot,-.21,0);z.rotateY(Math.atan2(ot.ax,ot.az)).translate(R,0,F),b.push(z);for(const[$,H,le]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ae=le/2;Pe(n.ironB,ot,$-ae,$+ae,H-ae,H+ae,0,.004),Pe(n.rubber,ot,$-ae+.011,$+ae-.011,H-ae+.011,H+ae-.011,.004,.007),Pe(n.ironB,ot,$-.016,$+.016,H-.04,H+.04,.007,.009)}for(const $ of P.points){const H=Ve(ot,$[0],$[1])[1],le=Math.sign(H),ae=(ne,ze,_e,He,yt,St,Tt)=>Pe(ne,ot,ze,_e,Math.min(He*le,yt*le),Math.max(He*le,yt*le),St,Tt);ae(n.stucco,-B,B,U+.15,Math.abs(H),0,P.height),ae(n.painted,-B-.025,B+.025,U+.14,Math.abs(H),1.99,2.06);for(let ne=0;ne<=8;ne++){const ze=-.9+.091*ne,_e=ne===0||ne===8?.018:.009;ae(n.ironG,ze-_e,ze+_e,U-.044,U-.016,.045,1.99)}for(const ne of[.045,.26,1.01,1.78,1.96])ae(n.ironG,-.92,-.15,U-.05,U,ne,ne+.032);for(const ne of[.23,1.54])ae(n.ironB,-.22,-.1,U-.06,U+.04,ne,ne+.07);const oe=le>0?1.36:1.15;ae(n.painted,.13,8.75,oe,oe+.18,0,le>0?2.78:1.88),ae(n.painted,.13,8.75,oe-.025,oe+.205,1.87,1.94);const ce=le>0?2.55:1.02,Me=le>0?1.62:1.07;ae(n.timberDark,ce,ce+Me,oe-.03,oe,.62,2.02);for(let ne=0;ne<28;ne++)ae(n.timber,ce,ce+Me,oe-.045,oe-.03,.63+ne*.049,.67+ne*.049);ae(n.painted,ce-.065,ce+Me+.065,oe-.22,oe,.51,.6),ae(n.terra,ce-.08,ce+Me+.08,oe-.24,oe,.6,.635);for(let ne=0;ne<=12;ne++){const ze=ce+Me*ne/12;ae(n.ironG,ze-.011,ze+.011,oe-.212,oe-.19,.63,2.07)}for(const ne of[.7,1.46,2.04]){ae(n.ironG,ce,ce+Me,oe-.22,oe-.18,ne,ne+.028);for(const ze of[ce,ce+Me])ae(n.ironG,ze-.012,ze+.012,oe-.2,oe,ne,ne+.028)}for(const ne of[1.3,2.2,4.7,5.6,6.5,7.4])ae(n.painted,ne-.4,ne+.4,.79,oe,0,.31),ae(n.coir,ne-.36,ne+.36,.84,oe-.05,.31,.32);const[ge,we]=ie(ot,.16,le*1.01),[T,Q]=ie(ot,.16,le*2.38);f.push({p:[ge,we],q:[T,Q],n:[-ot.ax,-ot.az],top:2.42,base:1.65})}const A=l1.walls.find($=>$.id==="elena-north-corner-patio-wall");for(let $=0;$<2;$++){const H=A.points[$],le=A.points[$+1],ae=Math.hypot(le[0]-H[0],le[1]-H[1]),oe=[(le[0]-H[0])/ae,(le[1]-H[1])/ae],ce=[oe[1],-oe[0]],Me={p:H,d:oe,n:ce,H:A.height},ge=k0(Me);ge(n.stucco,$===1?.012:-.12,ae,-A.thickness,0,0,A.height),ge(n.painted,-.14,ae+.14,-A.thickness-.03,.04,A.height,A.height+.065);const we=(T,Q=0)=>[H[0]+T*oe[0]+Q*ce[0],H[1]+T*oe[1]+Q*ce[1]];if($)us(n,ge,fo.lamp.at,fo.lamp.y-.33,r,Me);else{const{centre:T,y:Q,tileW:ne,words:ze,gap:_e}=fo.sign,[He,yt]=we(T-.04);c.push({x:He,z:yt,y:Q,nx:ce[0],nz:ce[1],text:ze.join(" "),w:ze.join("").length*ne+2*_e});const St=A.doors[0],Tt=Math.hypot(St.at[0]-H[0],St.at[1]-H[1]);for(let h0=0;h0<10;h0++){const V0=Tt+St.width*(h0/10-.5);ge(n.timberDark,V0,V0+St.width/10-.003,0,.046,0,St.height)}ge(n.ironB,Tt-.07,Tt-.035,.04,.1,1.07,1.14)}for(const T of fo.climbers.filter(Q=>Q.segment===$))f.push({p:we(T.from),q:we(T.to),n:ce,top:T.base+T.height-.17,base:T.base,stemAt:$===0?.36:void 0})}const _=Ct.doorWidth/2;Pe(n.painted,i,-2.5/2,Ct.wallWidth/2,-.09,.09,0,Ct.wallHeight+Ct.rise);for(const $ of Ct.steps){Pe(n.painted,i,-$.width/2,$.width/2,$.front,$.back,0,$.top-.02);for(let H=0;H<6;H++){const le=$.width*(H/6-.5);Pe(n.terra,i,le,le+$.width/6-.004,$.front,$.back-.004,$.top-.02,$.top)}}for(let $=0;$<9;$++){const H=_*(2*$/9-1);Pe(n.timberDark,i,H,H+2*_/9-.003,-.115,-.086,Ct.rise,Ct.rise+Ct.doorHeight)}for(const $ of[-_-Ct.frame.width,_])Pe(n.painted,i,$,$+Ct.frame.width,-.15,.1,0,2.36);Pe(n.painted,i,-.55,.55,-.19,.14,2.35,2.425),Pe(n.ironB,i,.21,.27,-.165,-.11,1.31,1.37);const Z=l1.walls.find($=>$.id==="cervantes-north-garden-wall-west"),[j,O]=Z.points,V=at(O,[j[0]-O[0],j[1]-O[1]]),he=Math.hypot(j[0]-O[0],j[1]-O[1]);Pe(n.painted,V,0,he,-.11,.11,0,Z.height+qe),Pe(n.painted,V,0,he,-.14,.14,Z.height+qe,Z.height+qe+.065);for(const $ of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:ie(V,$,-.13),q:ie(V,$+2.12,-.13),n:[-V.cx,-V.cz],top:2.75,base:1.25});for(const $ of[-.535,-.175])Pe(n.ironB,tt,-1.015,-.665,$-.175,$+.175,0,.004),Pe(o,tt,-1.004,-.676,$-.164,$+.164,.004,.006);u0.forEach(($,H)=>{const le=qe*(H+1)/u0.length;Pe(n.painted,tt,$,u0[H+1]??ut,.02,.78,0,le-.005),Pe(o,tt,$-.016,$+.095,.01,.78,le-.043,le+.004)})}ni(n,e,t,c,f);const se=Je,pe=6.05;Pe(n.stucco,se,Mt,lt,-Ue-.3,-Ue,0,pe),Pe(n.stucco,se,Mt,lt,Ue,Ue+.3,0,pe),Pe(n.painted,se,Mt,lt,-Ue,Ue,At,At+.25),Pe(n.stucco,se,Mt,lt,-Ue-.3,Ue+.3,pe-.2,pe),n.soffit.horizontal(It(se,Mt,lt,-Ue,Ue),At,!1),b.push(T0(se,Mt-.3,Ue+.3,0,pe,Ue-.1,qe+1.48,.3)),b.push(T0(se,lt-.3,Ue+.3,0,pe,1.1,qe+1.73,.3));{const[P,U]=ie(se,3.4,0);i1(n,se,3.4,At),a.push({x:P,y:At-.39,z:U}),r.push({x:P,y:At-.39,z:U,hanging:!0});const B=ie(se,Mt-.3,-Ue-.3),ee=ie(se,Mt-.3,Ue+.3),q=ee[0]-B[0],N=ee[1]-B[1],K=Math.hypot(q,N),fe=[q/K,N/K];ko(n,{p:B,d:fe,n:[fe[1],-fe[0]],len:K,H:pe});const M=ie(se,1.68,Ue-.01);c.push({x:M[0],y:qe+1.74,z:M[1],nx:-se.cx,nz:-se.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const z of[-1,1]){const R=(F,A,_,Z,j,O,V)=>Pe(F,se,A,_,z*Ue-Math.max(z*Z,z*j),z*Ue-Math.min(z*Z,z*j),qe+O,qe+V);R(n.painted,Mt,7.1,0,.045,0,.14),R(n.timberDark,2.24,3.96,0,.084,0,2.3),R(n.painted,2.18,4.02,0,.26,0,.095),R(n.terra,2.23,3.97,.08,.24,.095,.11);for(const F of[2.33,3.11]){R(n.timber,F,F+.76,.084,.11,.11,2.22);for(const[A,_]of[[.2,.86],[.97,2.13]])R(n.timberDark,F+.08,F+.68,.11,.132,A,_),R(n.timber,F+.11,F+.65,.132,.145,A+.035,_-.035)}for(const F of[3.02,3.16])R(n.ironB,F,F+.034,.11,.19,.92,.98);R(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let F=0;F<18;F++)R(n.timber,5.16,5.88,.035,.056,1.04+.055*F,1.08+.055*F);R(n.terra,5.08,5.96,0,.13,.96,1)}}{const P=Rt.find(F=>F.id==="miguel-inner"),U=P.pts[P.pts.length-2],B=P.pts[P.pts.length-1],ee=at(U,[B[0]-U[0],B[1]-U[1]]),q=Math.hypot(B[0]-U[0],B[1]-U[1]);b.push(T0(ee,q-.6,2.6,0,3.6,.85,qe+2,.35));for(const F of[-1,1]){const A=(j,O,V,he,$,H,le)=>Pe(j,Xe,O,V,F>0?he:-$,F>0?$:-he,qe+H,qe+le);A(n.painted,-.36,wt-.94,1.27,1.55,0,3.4),A(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const j of[1.14,1.85]){for(const[O,V]of[[.12,.84],[.95,2.15]])A(n.timber,j,j+.65,1.18,1.2,O,V);A(n.ironB,j+.53,j+.58,1.13,1.19,.89,.95)}A(n.painted,1.03,2.63,1.03,1.265,0,.08);const _=ie(Xe,wt-1,F*.54),Z=ie(Xe,wt-1,F*1.7);f.push({p:_,q:Z,n:[-Xe.ax,-Xe.az],top:3.28,base:2.48})}n.soffit.horizontal(It(Xe,-.35,wt,-1.27,1.27),At,!1),Pe(n.painted,Xe,-.35,wt,-1.4,1.4,At,At+.24);for(const F of[2.55,7.35])i1(n,Xe,F,At);for(const F of[-1,1]){const A=1.27*F,_=Math.min(A,A-F*.05),Z=Math.max(A,A-F*.05);Pe(n.timberDark,Xe,6.35,7.26,_,Z,qe,qe+2.14);for(let j=0;j<3;j++)Pe(n.timber,Xe,6.43,7.18,_-.02,Z+.02,qe+.16+j*.63,qe+.71+j*.63)}b.push(T0(Xe,wt-1.18,1.55,0,4,1.05,qe+1.68,.24));const N=ie(ee,q-.6,2.6),K=ie(ee,q-.6,-2.6),fe=K[0]-N[0],M=K[1]-N[1],z=Math.hypot(fe,M),R=[fe/z,M/z];ko(n,{p:N,d:R,n:[R[1],-R[0]],len:z,H:3.6})}const De=(P,U)=>{const[B,ee]=Ve(tt,P,U);return B>-.95&&B<4.3&&ee<0},ye=(P,U)=>zn(v,P,U),Te=(P,U)=>vt(ct[1],P,U,.35)||vt(ct[2],P,U,.35)||vt(ct[3],P,U,.35)||vt(ct[0],P,U,.1);for(const P of Rt){let U=0;for(let B=0;B+1<P.pts.length;B++){const ee=P.pts[B],q=P.pts[B+1],N=Math.hypot(q[0]-ee[0],q[1]-ee[1]),K=[(q[0]-ee[0])/N,(q[1]-ee[1])/N];for(const fe of[-1,1]){const M=[-K[1]*fe,K[0]*fe],z=.3;let R=null,F=null;const A=Z=>{if(R===null)return;const j=R,O=Z,V=ee[0]+K[0]*((j+O)/2)+M[0]*(P.hw+.06),he=ee[1]+K[1]*((j+O)/2)+M[1]*(P.hw+.06),$=Zn(V,he);if(P.id==="cervantes"&&fe>0&&(B===2||B===1&&j>N-1.3)){R=null;return}if(P.id==="cervantes"&&B===2){const H=(ae,oe,ce)=>[ee[0]+K[0]*ae+M[0]*oe,ce,ee[1]+K[1]*ae+M[1]*oe],le=[j,...j<ut&&O>ut?[ut]:[],O];for(let ae=1;ae<le.length;ae++){const oe=le[ae-1],ce=le[ae],Me=.18+qe*Math.min(1,oe/ut),ge=.18+qe*Math.min(1,ce/ut),we=fe>0?.75:.87,T=1.62-we;n.painted.quad(H(oe,we,Me),H(oe,T,Me),H(ce,T,ge),H(ce,we,ge)),n.painted.quad(H(oe,we,0),H(oe,we,Me),H(ce,we,ge),H(ce,we,0)),n.painted.quad(H(ce,T,0),H(ce,T,ge),H(oe,T,Me),H(oe,T,0))}R=null;return}n.painted.obox(V,he,K[0],K[1],O-j,.12,0,$+.2),R=null},_=Z=>{if(F===null)return;const j=F,O=Z;if(O-j>.5){const V=P.front+.13,he=ee[0]+K[0]*((j+O)/2)+M[0]*V,$=ee[1]+K[1]*((j+O)/2)+M[1]*V,H=P.id==="cervantes"&&h1(he,$)?d1([n.stucco.idx,n.painted.idx]):void 0,le=1.85;n.stucco.obox(he,$,K[0],K[1],O-j,.26,-.02,le),n.painted.obox(he,$,K[0],K[1],O-j+.02,.32,le,le+.06),n.painted.obox(he,$,K[0],K[1],O-j,.2,le+.06,le+.12),H==null||H();const ae=[ee[0]+K[0]*j+M[0]*P.front,ee[1]+K[1]*j+M[1]*P.front],oe=[ee[0]+K[0]*O+M[0]*P.front,ee[1]+K[1]*O+M[1]*P.front];f.push({p:ae,q:oe,n:[-M[0],-M[1]],top:le+.1})}F=null};for(let Z=0;Z<N;Z+=z){const j=Z+z/2,O=ee[0]+K[0]*j+M[0]*(P.hw+.06),V=ee[1]+K[1]*j+M[1]*(P.hw+.06);let he=!ye(O,V)&&!Te(O,V);for(const He of Rt)He!==P&&f0(He,O,V).d<He.hw+.1&&(he=!1);for(const He of ct)vt(He,O,V,.05)&&(he=!1);O>Ce.x0&&O<Ce.x1&&V>Ce.z0&&V<Ce.z1&&(he=!1);const $=P.id==="pool-link"||P.id==="elena-north"&&j<On+8.8,H=P.id==="cervantes"&&fe>0&&Math.abs(Ve(i,O,V)[0])<.72,le=P===Xn||P===U1&&(B>0||j>29.6||j<(fe>0?18.6:10)),ae=P.id==="cervantes"&&fe<0&&De(O,V);(H||$||le||ae)&&(he=!1);const oe=P.id==="cervantes"&&h1(O,V);he&&!oe&&R===null&&(R=Z),(!he||oe)&&A(Z);const ce=ee[0]+K[0]*j+M[0]*(P.front+.15),Me=ee[1]+K[1]*j+M[1]*(P.front+.15);let ge=!ye(ce,Me)&&!Te(ce,Me)&&!z1(ce,Me,.3);for(const He of Rt)He!==P&&f0(He,ce,Me).d<He.front+.05&&(ge=!1);Math.hypot(ce+145.08,Me-52.69)<3.3&&(ge=!1),(le||ae||$||P.id==="elena-north"&&fe>0&&j>33||P.id==="cervantes"&&fe>0&&U+j>12.5)&&(ge=!1),ge&&F===null&&(F=Z),ge||_(Z);const we=(P.hw+.15+P.front)/2,T=ee[0]+K[0]*j+M[0]*we,Q=ee[1]+K[1]*j+M[1]*we,[ne,ze]=Ve(tt,T,Q);!(ne>-.8&&ne<4.2&&ze<-.7&&ze>-3)&&he&&!ye(T,Q)&&!z1(T,Q,.1)&&Math.round(j/z)%2===0&&l.push({x:T,z:Q,nx:M[0],nz:M[1],width:P.front-P.hw-.2,lane:P.id,s:U+j})}A(N),_(N)}U+=N}}n.painted.obox((Ce.x0+Ce.x1)/2,Ce.z1+.1,1,0,Ce.x1-Ce.x0,.2,0,.5);const me=(P,U,B=!0,ee="")=>{if(!P.vertexCount)return;const q=new Ie(P.build(),U);q.castShadow=B,q.receiveShadow=!0,q.name=ee,t.add(q)};me(s,os(),!0,"eva-whitewash"),me(n.stucco,e.stucco,!0,"stucco"),me(n.painted,e.painted,!0,"painted"),me(n.glass,e.glass,!1,"glass"),me(n.timber,e.timber,!0,"timber"),me(n.timberDark,e.timberDark,!0,"timberDark"),me(n.ironG,e.ironGreen,!0,"ironG"),me(n.ironB,e.ironBlack,!0,"ironB"),me(n.terra,e.terracotta,!0,"terra"),me(n.eaveClay,e.pot,!0,"eave-course"),me(n.roof,e.roof,!0,"roof"),me(n.soffit,e.painted,!1,"soffit"),me(n.lantern,e.lanternPane,!1,"lantern"),me(n.pane,e.lanternPane,!1,"lantern-panes");{const P=new f1(.032,12,8);for(const U of a){const B=new Ie(P,e.bulb);B.position.set(U.x,U.y,U.z),B.scale.set(1,1.35,1),t.add(B)}}if(G0.length){const P=new Ie(M0(G0),e.ironBlack);P.castShadow=!0,P.receiveShadow=!0,P.name="lantern-iron",t.add(P)}if(Q0.length){const P=new Ie(M0(Q0),e.terracotta);P.castShadow=!0,P.receiveShadow=!0,P.name="tile-mouths",t.add(P)}me(o,e.junctionStone,!0,"elena-inserts"),me(n.ceramic,e.ceramicBlue,!1,"ceramic"),me(n.awning,e.awning,!0,"awnings"),me(n.shutterG,e.timberGreen,!0,"shutters-green"),me(n.coir,e.coir,!1,"doormats"),me(n.hose,e.hose,!0,"hose"),me(n.rubber,e.rubber,!1,"rubber");for(const[P,U]of b.entries()){const B=new Ie(U,P<2?e.painted:e.stucco);B.castShadow=!0,B.receiveShadow=!0,t.add(B)}{const[P,U]=ie($e,mt/2,0),[B,ee]=ie(Je,lt/2,0),q=K=>Math.min(Math.hypot(K[0]-P,K[1]-U),Math.hypot(K[0]-B,K[1]-ee)),N=Eo.slice().sort((K,fe)=>q(K)-q(fe)).slice(0,24);ke.uStains.value.forEach((K,fe)=>N[fe]?K.set(N[fe][0],N[fe][1],N[fe][2],N[fe][3]):K.set(0,0,0,0))}return{group:t,masses:v,lanterns:r,climbers:f,beds:l,signs:c,bulbs:a}}function gi(){return{stucco:dn(),stuccoWarm:dn(new be(1,.97,.92),"stuccoWarm"),painted:wr(),glass:Mr(),timber:xo(new be(.3,.15,.07),"timber"),timberDark:xo(new be(.16,.085,.045),"timberDark"),timberBench:xo(new be(.11,.07,.045),"timberBench"),ironGreen:S1(new be(.035,.085,.055),"ironGreen"),ironBlack:S1(new be(.018,.018,.02),"ironBlack"),terracotta:br(),rubber:yr(),roof:Sr(),leaves:e1("leaves",.72),bracts:e1("bracts",.6),fronds:e1("fronds",.5),bark:pn(),palmBark:pn(new be(.24,.19,.13),"palmbark"),pot:zr(),ceramicBlue:_o(null,new be(.55,.62,.78),"ceramicBlue"),ceramicWhite:_o(null,new be(.8,.8,.76),"ceramicWhite"),coping:Pr(),steel:Cr(),water:Er(),poolTile:Ar(),awning:kr(),lantern:vn(7),lanternPane:qr(),bulb:vn(55),foliageCore:Tr(),brass:Dr(),lawnLime:je({key:"elena-rim",surface:`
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
}`}),junctionStone:je({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:je({key:"elena-turf",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  return s;
}`}),cushion:P0(new be(.72,.68,.6),"cushion"),lounger:P0(new be(.75,.74,.72),"loungerframe"),lifeRing:P0(new be(.75,.12,.06),"lifering"),lifeRingWhite:P0(new be(.8,.8,.78),"liferingw"),soil:P0(new be(.12,.08,.05),"soil"),timberGreen:xo(new be(.035,.11,.06),"timberGreen"),coir:Rr(),hose:P0(new be(.03,.22,.06),"hose"),soilMound:Gr()}}function Tn(e,o,t,s){const n=new Ge,a=new Ge,r=new Ge;r.horizontal(o,fr);const f=o.map(([i,c],h)=>{const[u,v]=o[(h+o.length-1)%o.length],[d,p]=o[(h+1)%o.length],m=Math.hypot(p-v,d-u);return(g,w)=>[i+(p-v)*g/m,w,c-(d-u)*g/m]});let l=0;for(let i=0;i<o.length;i++){const c=(i+1)%o.length,h=f[i],u=f[c],v=l+Math.hypot(o[i][0]-o[c][0],o[i][1]-o[c][1]);a.quadUV(h(0,-.4),u(0,-.4),u(0,0),h(0,0),[l,-.4],[v,-.4],[v,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<d.length;p++){const m=d[p-1],g=d[p];n.quadUV(h(...m),u(...m),u(...g),h(...g),[l,0],[v,0],[v,.03],[l,.03])}l=v}for(const[i,c,h]of[[a,t.poolTile,"mosaic"],[n,t.coping,"coping"],[r,t.water,"water"]]){const u=new Ie(i.build(),c);u.name=s+"-"+h,u.receiveShadow=!0,u.castShadow=h==="coping",e.add(u)}}function wi(e){const o=new Dt;o.name="pool-gardens";const t=[];Tn(o,N1,e,"north"),Tn(o,j1,e,"middle");const s=[],n=(g,w=.022)=>{const y=new Ls(g.map(x=>new X(...x)));s.push(new Fs(y,g.length*7,w,10,!1))},a=(g,w)=>{s.push(new qt(.055,.07,.028,16).translate(g,.014,w))};function r(g,w,y){const[x,S]=y,b=w[0]-g[0],k=w[1]-g[1],D=Math.hypot(b,k);for(const G of[-1,1]){const[W,I]=G<0?g:w,J=x+b*G/2,re=S+k*G/2;a(W,I),n([[W,0,I],[W,.59,I],[(W+J)/2,.79,(I+re)/2],[J,.56,re],[J,-.96,re]]),t.push({x:W,z:I,r:.09})}for(const G of[-.12,-.44,-.76])s.push(new eo(D,.028,.1).rotateY(-Math.atan2(k,b)).translate(x,G,S))}r([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]),r([-172.45,17.46],[-172,17.43],[-172.72,16.35]),r([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);for(const[g,w,y,x]of[[-179.26,17.59,.44,.898],[-125.17,87.38,.25,.968]])for(const S of[-.35,.35]){const b=(D,G)=>[g+D*y-S*x,G,w+D*x+S*y],k=b(-.35,0);a(k[0],k[2]),n([k,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),t.push({x:k[0],z:k[2],r:.08})}for(const g of[90.21,90.59])a(-121.7,g),n([[-121.7,0,g],[-121.7,1.8,g],[-121.7-.03,1.99,g],[-121.7-.19,2.13,g],[-121.7-.33,2.13,g],[-121.7-.36,2.09,g]],.024),s.push(new qt(.031,.068,.046,20).translate(-121.7-.36,2.07,g)),s.push(new qt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(-121.7-.041,1.04,g)),t.push({x:-121.7,z:g,r:.07});const f=new Ge;f.box(-136.69,0,92.81,-136.31,.006,93.19);const l=new qt(.14,.14,.008,48).translate(-135.1,.004,93.7),i=new Ie(M0([f.build(),l]),e.coping);i.receiveShadow=!0,o.add(i);const c=new qt(.15,.15,.006,48).translate(-136.5,.009,93),h=new qt(.012,.012,.003,12).translate(-135.02,.009,93.7),u=new Ie(M0([c,h]),e.ironBlack);u.receiveShadow=!0,o.add(u);for(const g of[.054,.079,.104,.129])s.push(new uo(g,.004,6,48).rotateX(Math.PI/2).translate(-136.5,.013,93));for(let g=0;g<4;g++)s.push(new eo(.27,.005,.008).rotateY(g*Math.PI/4).translate(-136.5,.014,93));s.push(new qt(.042,.042,.01,24).translate(-136.5,.015,93));const v=[],d=[];for(const[g,w]of[[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]){const y=Math.atan2((w>80?-128.57:-176.66)-g,(w>80?91.95:20.09)-w);a(g,w),s.push(new qt(.025,.031,1.23,12).translate(g,.615,w));const x=S=>S.translate(0,0,.104).rotateY(y).translate(g,.92,w);s.push(new eo(.042,.04,.21).rotateY(y).translate(g+.08*Math.sin(y),1.135,w+.08*Math.cos(y))),v.push(x(new uo(.287,.064,14,56)));for(let S=0;S<4;S++)d.push(x(new uo(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),d.push(x(new uo(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));t.push({x:g,z:w,r:.13})}for(const[g,w]of[[s,e.steel],[v,e.lifeRing],[d,e.lifeRingWhite]]){const y=new Ie(M0(g),w);y.castShadow=y.receiveShadow=!0,o.add(y)}const p=new Ge,m=new Ge;p.box(-.55,0,-.45,.55,.51,.45),p.box(-.575,.51,-.475,.575,.57,.475);for(const g of[-1,1]){const w=g*.265;m.box(w-.235,.048,.45,w+.235,.477,.454);for(let y=0;y<10;y++)p.box(w-.228,.062+.04*y,.454,w+.228,.09+.04*y,.472);m.box(w-.02,.38,.471,w+.02,.42,.485)}for(const[g,w]of[[p,e.painted],[m,e.ironBlack]]){const y=new Ie(g.build(),w);y.position.set(-171.28,0,19.6),y.rotation.y=40.1*Math.PI/180,y.castShadow=y.receiveShadow=!0,o.add(y)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function xi(e,o){const s=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=s;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let l=1;l<r;l++)a.beginPath(),a.moveTo(l/r*512,0),a.lineTo(l/r*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let l=0;for(const i of e.split(" ")){const c=i.length*34;a.fillStyle="#14181e",a.fillRect(l,15,c,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,l+c/2,50,c-6),l+=c+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=e.includes("MIGUEL"),i=512/e.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((c,h)=>{c!==" "&&(a.fillStyle=l?"#181923":"#fffced",a.fillRect(h*i+1,0,i-2,s),a.fillStyle=l?"#fffced":"#171827",a.fillText(c,(h+.5)*i,s*.54,i-5))})}const f=new G1(n);return f.colorSpace=_n,f.anisotropy=4,f}function zo(e,o=18){return new Fn(e.map(([t,s])=>new st(t,s)),o)}function bi(e,o){const t=new Dt;t.name="props";const s=[],n=[];for(const c of o.signs){const h=c.text.length<=3?.18:.22,u=new js(c.w,h),v=_o(xi(c.text,c.w),new be(.8,.8,.76),"sign-"+c.text.replace(/\s/g,"")),d=new Ie(u,v);d.position.set(c.x+c.nx*.012,c.y,c.z+c.nz*.012),d.lookAt(c.x+c.nx,c.y,c.z+c.nz),t.add(d)}const a=zo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=zo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=zo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=zo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=(c,h,u,v,d="none",p=!1)=>{const m=new Ie(p?f:v?a:r,p?e.ceramicBlue:e.pot);m.position.set(c,h+.03,u);const g=new Ie(l,e.pot);g.position.set(c,h,u),g.scale.setScalar(v?1:.7),g.receiveShadow=!0,t.add(g),m.rotation.y=c*3.1,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const w=v?.5:p?.55:.31;s.push({x:c,y:h+w+(v?.45:.26),z:u,r:v?.48:.28,n:v?520:180,flower:d}),n.push({x:c,z:u,r:v?.38:.25})};for(const c of[-1,1]){const[h,u]=ie($e,8.25,c);i(h,Ee,u,!0)}for(const[c,h]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[u,v]=ie($e,c,h);i(u,Ee,v,!1);for(let d=0;d<3;d++){const[p,m]=ie($e,c+.24*d,h);s.push({x:p,y:Ee+.81+d*.23+(h>0?.12:0),z:m,r:.34+.03*d,n:235})}}for(const[c,h,u]of[[1.78,-Ue+.35,!0],[1.68,Ue-.35,!0],[5.6,-Ue+.3,!1]]){const[v,d]=ie(Je,c,h);i(v,qe,d,u,"none",!u)}for(const c of[-1,1]){const[h,u]=ie(Xe,wt-1.72,c*.86);i(h,qe,u,!1,"red")}for(const[c,h]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])i(c,0,h,!1,"red");{const c=new Ge,[h,u]=ie(Je,5.75,Ue-.28),v=Je.ax,d=Je.az;for(let m=-2;m<=2;m++)c.obox(h+Je.cx*m*.082,u+Je.cz*m*.082,v,d,1.5,.074,.42,.46);for(const m of[.55,.67,.79])c.obox(h+Je.cx*.17,u+Je.cz*.17,v,d,1.5,.045,m,m+.105);for(const m of[-.65,.65])c.obox(h+v*m,u+d*m,v,d,.06,.4,0,.42),c.obox(h+v*m+Je.cx*.17,u+d*m+Je.cz*.17,v,d,.05,.05,.42,.9);const p=new Ie(c.build().translate(0,qe,0),e.timberBench);p.castShadow=!0,p.receiveShadow=!0,t.add(p),n.push({x:h+v*.5,z:u+d*.5,r:.35},{x:h-v*.5,z:u-d*.5,r:.35})}return{group:t,balls:s,obstacles:n}}const yi=`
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
}`,Si=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Mi(e){const o=new Dt;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),r=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)r[d*4]=Math.random(),r[d*4+1]=Math.random(),r[d*4+2]=Math.random(),r[d*4+3]=Math.random();const f=new Wt;f.setAttribute("position",new Y1(a,3)),f.setAttribute("aSeed",new Y1(r,4));const l=n.a1-n.a0,i=n.c1-n.c0,c=new A1({vertexShader:yi,fragmentShader:Si,uniforms:{uTime:ke.uTime,uSunColor:ke.uSunColor,tShadow:{value:null},uShadowMat:{value:new Lt},uBoxMin:{value:new X(0,n.y0,0)},uBoxSize:{value:new X(l,n.y1-n.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ws,depthWrite:!1,transparent:!0}),h=new Ns(f,c);h.frustumCulled=!1;const[u,v]=ie(n.f,n.a0,n.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new X(n.f.ax,0,n.f.az),new X(0,1,0),new X(n.f.cx,0,n.f.cz)),h.matrix.setPosition(u,0,v),h.renderOrder=20,o.add(h),t.push(c)}return{group:o,bind:(n,a)=>{const r=n.shadow.map;for(const f of t)f.uniforms.tShadow.value=r?r.texture:null,f.uniforms.uShadowMat.value.copy(n.shadow.matrix),f.uniforms.uPx.value=a,f.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,f.visible=!!r}}}async function ki(e,o,t){const s=new Dt;s.name="world";const n=gi(),a=()=>new Promise(E=>setTimeout(E,0));o(.05,"Laying the terracotta");const r=xr(Fr(Wr)),f=new Ie(Yr(rs),r);f.receiveShadow=!0,f.name="ground",s.add(f);{const E=new Wt,L=[[1,mt,-Ae,.12],[xt.level.rampLength,mt,.12,Ae],[mt,Qe.a1,-Qe.hw,Qe.hw],[it.a0,it.a1+.3,-1.7,it.hw]],se=[],pe=[];for(const[Te,me,P,U]of L){const B=se.length/3;for(const[ee,q]of[[Te,P],[me,P],[me,U],[Te,U]]){const[N,K]=ie($e,ee,q);se.push(N,Ee,K)}pe.push(B,B+2,B+1,B,B+3,B+2)}if(E.setAttribute("position",new Ke(se,3)),E.setAttribute("normal",new Ke(se.map((Te,me)=>me%3===1?1:0),3)),E.setAttribute("uv",new Ke(new Array(se.length/3*2).fill(0),2)),E.setIndex(pe),E.computeVertexNormals(),E.getAttribute("normal").getY(0)<0){for(let Te=0;Te<pe.length;Te+=3)[pe[Te+1],pe[Te+2]]=[pe[Te+2],pe[Te+1]];E.setIndex(pe),E.computeVertexNormals()}const ye=new Ie(E,r);ye.receiveShadow=!0,s.add(ye)}await a();const l=new Ge,i=(E,L,se,pe,De,ye,Te=ye)=>{const me=(P,U,B)=>{const[ee,q]=ie(E,P,U);return[ee,B,q]};l.quad(me(L,pe,ye),me(L,De,ye),me(se,De,Te),me(se,pe,Te))},c=-1.075;i(tt,0,ut,c,.02,0,qe);const[h,u]=ie(tt,0,c),[v,d]=ie(tt,ut,c),p=[-tt.cx,0,-tt.cz];l.tri(l.vertex([h,0,u],p,0,0),l.vertex([v,qe,d],p,ut,qe),l.vertex([v,0,d],p,ut,0)),u0.forEach((E,L)=>i(tt,E,u0[L+1]??ut,.02,.77,qe*(L+1)/u0.length)),s.add(ti(n,r)),s.add(Xr(n)),s.add(Or(n,r)),s.add(Qr(n,t.foliageDensity)),i(tt,ut,Nn,-1.12,1.12,qe);const m=(E,L=!1)=>{const se=Te=>Ve(tt,...ie(Je,Te,E))[1],pe=L?lt:(-1.12-se(0))/(se(1)-se(0)),[De,ye]=ie(Je,pe,E);return[De,qe+(L?.001:0),ye]};l.quad(m(-Ue),m(Ue),m(Ue,!0),m(-Ue,!0)),i($t,0,Fe.end,-.64,Fe.across[0],0,.5),Fe.risers.forEach((E,L)=>i($t,E,Fe.risers[L+1]??Fe.end,Fe.across[0],Fe.across[1],.5*(L+1)/Fe.risers.length));const g=Rt.find(E=>E.id==="miguel-inner");for(let E=1;E<g.pts.length;E++){const[L,se]=g.pts[E-1],[pe,De]=g.pts[E],ye=at([L,se],[pe-L,De-se]);i(ye,-.07,Math.hypot(pe-L,De-se)+.07,-1.15,1.15,qe+5e-4*E)}const w=(E,L)=>{const[se,pe]=ie(Xe,-.35,E);if(L)return[se,qe+.002,pe];const ye=(-1.5-Ve(nt,se,pe)[1])/(Xe.ax*nt.cx+Xe.az*nt.cz);return[se+Xe.ax*ye,qe,pe+Xe.az*ye]};l.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Yn.draw(l);const y=new Ie(l.build(),r);y.receiveShadow=!0,y.name="cervantes-upper-lane",s.add(y),o(.2,"Raising the walls");const x=mi(n);x.signs.push(...da),s.add(x.group),s.add(_r(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const S=wi(n);s.add(S.group);const b=bi(n,x);s.add(b.group),await a();const k=[...S.obstacles,...b.obstacles],D=(E,L)=>{const[se,pe]=Ve($e,E,L);if(se>=Qe.a1-.34&&se<=it.a1&&Math.abs(pe)<it.hw)return!1;const De=se>mt-.55?1.15:Ae;let ye=se>=-1.38&&se<Qe.a1-.34&&Math.abs(pe)<De-.22;if(w1(se,pe,.22)&&(ye=!0),se>=0&&se<Qe.a1&&Math.abs(pe)<Ae&&!ye)return!1;for(const M of Rt){const z=f0(M,E,L);z.d<=M.hw-.05&&z.s>=M.walk[0]&&z.s<=M.walk[1]&&(ye=!0)}if(!ye)for(const M of ct)vt(M,E,L,-.22)&&(ye=!0);!ye&&E>Ce.x0+.25&&E<Ce.x1&&L>Ce.z0+.25&&L<Ce.z1-.25&&(ye=!0),!ye&&E>-137.65&&E<-119.7&&L>85.8&&L<99.3&&(ye=g1(E,L)||E>-137.58+Math.max(0,L-89.43)*.45&&E<-121&&L>86.3&&L<98);const[Te,me]=Ve(co,E,L);Te>=-.56&&Te<v0-.22&&Math.abs(me)<.31&&(ye=!0);const[P,U]=Ve($t,E,L);if(P>=0&&P<Fe.end&&(U<-.6||U>Fe.across[1])&&Math.abs(U)<1.4||P>2.4&&P<3.7&&Math.abs(U)>.61&&Math.abs(U)<1.4||(ye=sa(E,L)||or(E,L)||tn(E,L)||(la(E,L)??ye),oa(E,L)||!ye&&!ea(E,L))||L>89&&L<101&&E<-134&&E>-140&&(Kt(E,L,k1)||Os(E,L,k1)<.22))return!1;const[B,ee]=Ve(Xe,E,L);if(B>wt-1.39&&B<wt-.78&&Math.abs(ee)>.8&&Math.abs(ee)<1.8||B>-.78&&B<.1&&Math.abs(ee)>.63&&Math.abs(ee)<1.9)return!1;const[q,N]=Ve(ot,E,L);if(q>-1&&q<.4&&Math.abs(N)>.51&&Math.abs(N)<3.9)return!1;const[K,fe]=Ve(Je,E,L);if(Math.abs(K-lt+.15)<.36&&Math.abs(fe)>.9&&Math.abs(fe)<Ue+.3||K>Mt-.48&&K<Mt+.15&&Math.abs(fe)>1.14&&Math.abs(fe)<1.94||rr(E,L,.38)||ar(E,L,.38))return!1;for(const M of k)if(Math.hypot(E-M.x,L-M.z)<M.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const G=ri(n,x,t.foliageDensity,(E,L,se)=>z1(E,L,se),b.balls);s.add(G.group);const W=Nr(G.group,n,t.foliageDensity);for(const E of G.obstacles)k.push(E);await a();const I=[];for(const E of x.lanterns.filter(L=>L.hanging)){const L=new Us(16761993,1.3,6.5,2);L.position.set(E.x,E.y-.9,E.z),L.castShadow=!1,s.add(L),I.push(L)}const J=[];{const[E,L]=ie($e,mt/2,0);J.push([E,L,$e.ax,$e.az,mt/2,Ae,no,2.4]);const[se,pe]=ie(Je,(lt+Mt)/2,0),[De,ye]=ie(Xe,wt/2,0);J.push([De,ye,Xe.ax,Xe.az,wt/2,1.27,At,1.5]),J.push([se,pe,Je.ax,Je.az,(lt-Mt)/2,Ue,At,2.2])}j0("covered passages",J.length,ke.uCoverA.value.length),J.forEach((E,L)=>{ke.uCoverA.value[L].set(E[0],E[1],E[2],E[3]),ke.uCoverB.value[L].set(E[4],E[5],E[6],E[7])});const re=J.map(E=>({cx:E[0],cz:E[1],ax:E[2],az:E[3],halfLen:E[4]+1.2,halfWidth:E[5]+.2,height:E[6]+.2,density:.2}));{const E=Qe.a0,L=it.a1,[se,pe]=ie($e,(E+L)/2,0);re.push({cx:se,cz:pe,ax:$e.ax,az:$e.az,halfLen:(L-E)/2,halfWidth:Qe.hw+.2,height:3.6,density:.18})}j0("shaft air boxes",re.length,Ze.air);const de=(E,L)=>{for(const se of J){const pe=E-se[0],De=L-se[1],ye=pe*se[2]+De*se[3],Te=-pe*se[3]+De*se[2];if(Math.abs(ye)<se[4]&&Math.abs(Te)<se[5]+.1)return Math.min(1,(se[4]-Math.abs(ye))/2)}return 0},te=(E,L)=>{for(const De of ss.mats){const ye=E-De.x,Te=L-De.z,me=Math.cos(De.angle),P=Math.sin(De.angle);if(Math.abs(me*ye+P*Te)<De.along&&Math.abs(-P*ye+me*Te)<De.across)return"pebble"}const[se,pe]=Ve($e,E,L);if(w1(se,pe)&&Math.abs(pe)>Ae)return"tile";if(se>0&&se<1.65&&pe>.12&&pe<Ae)return"rubber";for(const De of ct)if(vt(De,E,L)&&De.kind===2)return"glaze";if(tn(E,L)&&Un(E,L)[0]>=.15)return"tile";if(g1(E,L)||L>85&&E>-139)return"deck";for(const De of Rt)if(f0(De,E,L).d<De.hw&&De.kind===2)return"glaze";return"tile"},ue=Mi([{f:$e,a0:.2,a1:mt,c0:-Ae+.05,c1:Ae-.05,y0:Ee+.1,y1:no-.1,n:1400},{f:$e,a0:mt,a1:it.a1,c0:-1.7,c1:it.hw,y0:Ee+.1,y1:3.3,n:1600}]);s.add(ue.group),e.add(s),o(1,"Ready");const Se=[...G.emitters,{x:b1[0],z:b1[1],kind:"pool"},{x:x1[0],z:x1[1],kind:"pool"}];return{group:s,sections:W,mats:n,arch:x,walkable:D,groundY:Zn,surfaceAt:te,coverAt:de,airs:re,lights:I,emitters:Se,motes:ue}}class zi{constructor(o){Y(this,"x",0);Y(this,"z",0);Y(this,"yaw",0);Y(this,"pitch",0);Y(this,"eye",1.62);Y(this,"y",0);Y(this,"vx",0);Y(this,"vz",0);Y(this,"phase",0);Y(this,"crouchT",0);Y(this,"yawVel",0);Y(this,"dip",0);Y(this,"lastGround",0);Y(this,"onStep",null);Y(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?.75:t.run?2.7:1.4,r=Math.sin(this.yaw),f=-Math.cos(this.yaw),l=Math.cos(this.yaw),i=Math.sin(this.yaw);let c=r*t.move.y+l*t.move.x,h=f*t.move.y+i*t.move.x;const u=Math.hypot(c,h);u>1&&(c/=u,h/=u);const v=c*a,d=h*a,p=u>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const m=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let x=0;x<m;x++){const S=this.vx*o/m,b=this.vz*o/m,k=this.x+S,D=this.z+b;this.env.walkable(k,D)?(this.x=k,this.z=D):this.env.walkable(k,this.z)?(this.x=k,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}this.speed=Math.hypot(this.vx,this.vz);const g=this.env.groundY(this.x,this.z);Math.abs(g-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=g,this.y+=(g-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const w=this.phase;this.phase+=this.speed*o*(t.run?2.15:2.6),Math.floor(w/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/2.7),f=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),i=Math.sin(s*1.6)*.004*a,c=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+c*l,this.y+n+f+i-this.dip*a,this.z+h*l),o.rotation.order="YXZ";const u=Vs.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,u)}}function Cn(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);let f=0,l=0,i=0;for(let c=0;c<s;c++){const h=Math.random()*2-1;t?(f=.99765*f+h*.099,l=.963*l+h*.2965,i=.57*i+h*1.0526,r[c]=(f+l+i+h*.1848)*.18):r[c]=h}}return n}function En(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const r=n.getChannelData(a);for(let f=0;f<s;f++){const l=f/e.sampleRate;r[f]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const f of t){const l=Math.floor((f+a*.0031)*e.sampleRate);l<s&&(r[l]+=.6*(1-f/o))}}return n}class Pi{constructor(o){Y(this,"ctx",null);Y(this,"master");Y(this,"dry");Y(this,"wetIn");Y(this,"wetOut");Y(this,"passageSend");Y(this,"courtSend");Y(this,"noise");Y(this,"pink");Y(this,"cicadas",[]);Y(this,"pools");Y(this,"poolGain");Y(this,"poolPanner");Y(this,"outside");Y(this,"nextSong",0);Y(this,"nextVoice",0);Y(this,"birds");Y(this,"whistle");Y(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Cn(t,3),this.pink=Cn(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=En(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=En(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=n,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=s,r}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const r=o.createGain();r.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const l=o.createGain();l.gain.value=.009,f.connect(l).connect(r.gain),f.start(),n.connect(a).connect(r).connect(this.outside)}for(const[n,a,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const l=o.createGain();l.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/a;const c=o.createGain();c.gain.value=.022,i.connect(c).connect(l.gain);const h=o.createGain();h.gain.value=420,i.connect(h).connect(f.frequency),i.start(),this.loop(this.pink,r).connect(f).connect(l).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const f=o.createGain();f.gain.value=0;const l=o.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const i=o.createGain();i.gain.value=.5,l.connect(i).connect(f.gain),l.start();const c=o.createGain();c.gain.value=0;const h=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(r).connect(f).connect(c).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:c,p:h,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const f=o.createGain();f.gain.value=300,r.connect(f).connect(a.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(h=>{const u=Math.hypot(o-h.x,t-h.z);return u>5&&u<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const f=this.panner(r.x,4.4,r.z,8,.65);f.connect(this.outside);const l=.91+Math.random()*.18;let i=s.currentTime+.04;const c=(h,u,v,d,p)=>{const m=s.createOscillator();m.setPeriodicWave(this.whistle);const g=h*(.9+Math.random()*.2);m.frequency.setValueAtTime(u*l,i),m.frequency.exponentialRampToValueAtTime(v*l,i+g*.32),m.frequency.exponentialRampToValueAtTime(d*l,i+g*.86),m.frequency.exponentialRampToValueAtTime(d*l*.92,i+g);const w=s.createGain();w.gain.setValueAtTime(0,i);const y=p*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(y,i+.012),w.gain.exponentialRampToValueAtTime(y*.65,i+g*.62),w.gain.linearRampToValueAtTime(0,i+g),m.connect(w).connect(f),m.start(i),m.stop(i+g),i+=g+.008+Math.random()*.014};if(!n)c(.19,1740,2310,2100,.021),c(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,c(.13,1470,1690,2590,.019),Math.random()<.7&&c(.15,2610,2490,1780,.014);else{c(.095,2980,3550,2460,.012),i+=.1;const h=3+Math.floor(Math.random()*4);for(let u=0;u<h;u++){const v=3420-u*95;c(.062,v,v*1.15,v*.75,.012-u*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;const f=n.createBiquadFilter(),l=n.createBiquadFilter(),i=n.createGain(),c=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,h=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,h=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,h=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,h=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,h=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.32*c,a+.004),i.gain.exponentialRampToValueAtTime(.001,a+h),r.playbackRate.value=.94+Math.random()*.12,r.connect(f).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),r.start(a,Math.random()*2,h+.02),o==="pebble")for(let u=1;u<3;u++){const v=n.createBufferSource();v.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,a+u*.025),d.gain.linearRampToValueAtTime(.12*c,a+u*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+u*.025+.04),v.connect(f),v.connect(d).connect(this.dry),v.start(a+u*.025,Math.random()*2,.05)}}update(o,t,s,n,a,r){if(!this.ctx)return;const f=this.ctx,l=f.listener,i=f.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,i,.05),l.positionY.setTargetAtTime(t,i,.05),l.positionZ.setTargetAtTime(s,i,.05),l.forwardX.setTargetAtTime(Math.sin(n),i,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(n),i,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),i,.3),this.cicadas.forEach((u,v)=>{const d=Math.max(0,Math.sin(r*(.09+v*.013)+v*2.1));u.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),i,.5)});let c=1/0,h;for(const u of this.pools){const v=Math.hypot(o-u.x,s-u.z);v<c&&(c=v,h=u)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-c/14),i,.4),this.outside.gain.setTargetAtTime(1-a*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(o,s)}}const Di={x0:-130,x1:34,z0:90,z1:245},Po=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"}],Ne=e=>document.getElementById(e);function B0(e,o){Ne("loader-bar").style.width=Math.round(e*100)+"%",Ne("loader-text").textContent=o}function T1(e){const o=Ne("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",Ne("loader").hidden=!0}const Ti=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Ci(e,o){if(vt(ct[1],e,o)||vt(ct[2],e,o))return"Calle Elena · covered walkway";if(vt(ct[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ce.x0&&e<Ce.x1&&o>Ce.z0&&o<Ce.z1)return"North pool";let t="",s=9;for(const n of Rt){const a=f0(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function Ei(){var we;const e=Sa(),o=Po.find(T=>{var Q;return T.id===((Q=e.cam)==null?void 0:Q.toUpperCase())}),t=o?Po[0]:m1[0];o||Ur();{const T=new URLSearchParams(location.search);T.get("el")&&(R0.el=Number(T.get("el"))),T.get("az")&&(R0.az=Number(T.get("az")))}$0&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=Ne("view"),n=new gn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:$0&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=gn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let a;try{a=new Va(s,()=>n.value)}catch(T){T1("WebGL 2 is required. "+T.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){T1("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=e.debug;const r=a.renderer,f=new E1,l=new $s(62,16/9,.05,400);f.add(l),B0(.05,"Lighting the sky");const i=new Ka(r);f.add(i.dome);const c=new Bs(16777215,1);c.castShadow=!0,f.add(c,c.target),a.sun=c;const h=new Hs(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),l.add(h,h.target);let u=t.shafts??1;a.viewEV=t.ev??0;let v=nn(n.value.time);const d=()=>{v=nn(n.value.time),c.color.copy(v.colour),c.intensity=ke.uSunIntensity.value,a.sunColor.copy(v.colour).multiplyScalar(ke.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*u,a.flare=n.value.time==="midday"?.5:1,Vr(c,v.dir,b0[n.value.quality].shadowSize,o&&Di),r.shadowMap.needsUpdate=!0,i.refreshEnvironment(f);const T=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),Q=ke.uSunIntensity.value*Math.pow(T,.6)*.42*(1+.9*ke.uSkyWarm.value);ke.uGroundBounce.value.setRGB(v.colour.r*.4*Q,v.colour.g*.26*Q,v.colour.b*.17*Q)},p=b0[n.value.quality];a.setQuality(p);const m=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],w=()=>{const[T,Q]=g();a.fit(T,Q,e.w?1:m()),l.aspect=T/Q,l.fov=T<Q?78:62,l.updateProjectionMatrix()};w(),d(),B0(.15,o?"Building the Paseo":"Building Calle Elena"),await Ti();const y=o?null:$r().catch(T=>(console.warn("Miguel banana unavailable",T),null)),x=o?await(await ms(async()=>{const{buildCoast:T}=await import("./index-CThUriJd.js");return{buildCoast:T}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildCoast(f):await ki(f,(T,Q)=>B0(.15+.7*T,Q),p),S=await y;S&&((we=x.group.getObjectByName("W1"))==null||we.add(S)),a.setAirBoxes(x.airs),r.shadowMap.needsUpdate=!0;const b=new zi({walkable:x.walkable,groundY:x.groundY});function k(T=!1){var Q;(Q=x.sections)!=null&&Q.update(b.x,b.z,T)&&(r.shadowMap.needsUpdate=!0)}const D=new Pi(x.emitters);D.setEnabled(n.value.sound);const G=o??ya(e.cam),W=(T,Q=!0)=>{b.teleport(T.x,T.z,T.yaw,T.pitch,T.y),k(!0);const ne=T.time??"golden";Q&&(a.viewEV=T.ev??0);const ze=T.sunEl??NaN,_e=T.sunAz??NaN,He=Q?T.warm??0:ke.uSkyWarm.value,yt=!(Object.is(c0.el,ze)&&Object.is(c0.az,_e))||He!==ke.uSkyWarm.value;if(ke.uSkyWarm.value=He,Q&&(u=T.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*u,c0.el=ze,c0.az=_e),Q&&(!e.time&&n.value.time!==ne||yt)){e.time||(n.value.time=ne),d();const Tt=document.getElementById("s-time");Tt&&(Tt.value=ne)}if(a.glareWorld=null,a.glareAmt=0,Q&&T.glare){b.apply(l,0,0),l.updateMatrixWorld();const h0=new X(T.glare[0]*2-1,T.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();a.glareWorld=l.position.clone().addScaledVector(h0,11),a.glareAmt=T.glare[2]}const St=Ne("compare");St.src="photos-ref/"+T.photo+".jpg"};W(G??t,!!G),b.apply(l,0,0),B0(.92,"Compiling shaders"),await r.compileAsync(f,l),B0(1,"Ready"),Ne("loader").hidden=!0;let I=e.autostart||!e.hud?"play":"title",re=!!G&&(!e.hud||e.autostart)&&!e.hud;const de=new Set,te={move:new st,run:!1,crouch:!1,lookDX:0,lookDY:0};let ue=!1,Se=!1;const E={id:-1,x:0,y:0,cx:0,cy:0},L={id:-1,x:0,y:0};let se=!1,pe=0,De=0;const ye=.0022,Te=Ne("hud"),me=Ne("panel"),P=Ne("title"),U=T=>{const Q=Ne("toast");Q.textContent=T,Q.classList.add("show"),clearTimeout(U.h),U.h=window.setTimeout(()=>Q.classList.remove("show"),1800)},B=T=>{I=T,P.hidden=T!=="title",Te.hidden=T==="title"||!e.hud,me.hidden=T!=="pause",T!=="play"&&document.pointerLockElement&&document.exitPointerLock()};B(I);const ee=()=>{I==="play"&&n.value.sound&&D.start()};window.addEventListener("click",ee),window.addEventListener("pointerdown",ee),window.addEventListener("touchend",ee,{passive:!0});const q=()=>{if(!($0||!e.hud))try{const T=s.requestPointerLock();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}};Ne("explore").addEventListener("click",()=>{re=!1,B("play"),q()});const N=()=>B("pause");Ne("title-gear").addEventListener("click",N),Ne("btn-pause").addEventListener("click",N),Ne("panel-close").addEventListener("click",()=>B(P.hidden||I!=="title"?"play":"title")),Ne("btn-resume").addEventListener("click",()=>{B("play"),q()}),Ne("btn-restart").addEventListener("click",()=>{W(t),B("play"),q(),U(o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&I==="play"&&!$0&&B("pause")}),s.addEventListener("click",()=>{I==="play"&&!document.pointerLockElement&&q()}),window.addEventListener("keydown",T=>{var Q,ne;T.repeat||ee(),de.add(T.code),T.code==="Escape"&&(I==="pause"?(B("play"),q()):I==="play"&&B("pause")),I==="play"&&(T.code==="KeyF"&&!T.shiftKey&&(n.set("flashlight",!n.value.flashlight),U(n.value.flashlight?"Torch on":"Torch off")),T.code==="KeyF"&&T.shiftKey&&((ne=(Q=document.documentElement).requestFullscreen)==null||ne.call(Q)),T.code==="KeyG"&&(n.set("bounce",!n.value.bounce),U(n.value.bounce?"Bounced light on":"Bounced light off")),T.code==="KeyC"&&(ue=!ue),T.code==="KeyP"&&V())}),window.addEventListener("keyup",T=>de.delete(T.code)),window.addEventListener("blur",()=>de.clear()),document.addEventListener("mousemove",T=>{I==="play"&&(document.pointerLockElement===s?(te.lookDX+=T.movementX*ye,te.lookDY+=T.movementY*ye):se&&(te.lookDX+=(T.clientX-pe)*ye*1.4,te.lookDY+=(T.clientY-De)*ye*1.4,pe=T.clientX,De=T.clientY))}),s.addEventListener("mousedown",T=>{se=!0,pe=T.clientX,De=T.clientY}),window.addEventListener("mouseup",()=>se=!1);const K=Ne("stick"),fe=K.querySelector("i");K.addEventListener("touchstart",T=>{const Q=T.changedTouches[0],ne=K.getBoundingClientRect();E.id=Q.identifier,E.cx=ne.left+ne.width/2,E.cy=ne.top+ne.height/2,E.x=(Q.clientX-E.cx)/(ne.width/2),E.y=(Q.clientY-E.cy)/(ne.height/2),T.preventDefault()},{passive:!1});const M=T=>{for(const Q of Array.from(T.changedTouches))if(Q.identifier===E.id){const ne=K.getBoundingClientRect();let ze=(Q.clientX-E.cx)/(ne.width/2),_e=(Q.clientY-E.cy)/(ne.height/2);const He=Math.hypot(ze,_e);He>1&&(ze/=He,_e/=He),E.x=ze,E.y=_e,fe.style.transform="translate("+ze*34+"px,"+_e*34+"px)"}else Q.identifier===L.id&&(te.lookDX+=(Q.clientX-L.x)*.0048,te.lookDY+=(Q.clientY-L.y)*.0048,L.x=Q.clientX,L.y=Q.clientY);T.preventDefault()},z=T=>{for(const Q of Array.from(T.changedTouches))Q.identifier===E.id&&(E.id=-1,E.x=E.y=0,fe.style.transform=""),Q.identifier===L.id&&(L.id=-1)};s.addEventListener("touchstart",T=>{if(I!=="play")return;const Q=T.changedTouches[0];L.id<0&&(L.id=Q.identifier,L.x=Q.clientX,L.y=Q.clientY),T.preventDefault()},{passive:!1}),window.addEventListener("touchmove",M,{passive:!1}),window.addEventListener("touchend",z),window.addEventListener("touchcancel",z),Ne("btn-crouch").addEventListener("click",()=>ue=!ue),Ne("btn-run").addEventListener("click",()=>{Se=!Se,Ne("btn-run").classList.toggle("on",Se)}),Ne("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const R=[["exposure",T=>(T>=0?"+":"")+T.toFixed(1)+" EV"],["bodycam",T=>Math.round(T*100)+"%"],["motion",T=>Math.round(T*100)+"%"],["sharpness",T=>Math.round(T*100)+"%"]];for(const[T,Q]of R){const ne=Ne("s-"+T),ze=Ne("o-"+T);ne.value=String(n.value[T]),ze.textContent=Q(Number(ne.value)),ne.addEventListener("input",()=>{n.set(T,Number(ne.value)),ze.textContent=Q(Number(ne.value))})}const F=Ne("s-quality"),A=()=>F.querySelectorAll("button").forEach(T=>T.classList.toggle("on",T.dataset.q===n.value.quality));A(),F.querySelectorAll("button").forEach(T=>T.addEventListener("click",()=>{const Q=T.dataset.q;n.set("quality",Q),a.setQuality(b0[Q]),w(),d(),A(),U(b0[Q].label)}));const _=Ne("s-time");_.value=n.value.time,_.addEventListener("change",()=>{n.set("time",_.value),d()});const Z=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[T,Q]of Z){const ne=Ne(T);ne.checked=!!n.value[Q],ne.addEventListener("change",()=>n.set(Q,ne.checked))}n.on((T,Q)=>{for(const[ne,ze]of Z)ze===Q&&(Ne(ne).checked=!!T[ze]);Q==="sound"&&(D.setEnabled(T.sound),T.sound&&D.start())});const j=Ne("photo-views");for(const T of[...m1,...Po]){const Q=document.createElement("button");Q.innerHTML="<b>"+T.id+"</b>"+T.label,Q.title=T.note+" ("+T.photo+")",Q.addEventListener("click",()=>{if(Po.includes(T)!==!!o){const ne=new URL(location.href);ne.searchParams.set("cam",T.id),location.assign(ne);return}W(T),B("play"),q()}),j.appendChild(Q)}const O=Ne("t-compare");O.addEventListener("change",()=>Ne("compare").hidden=!O.checked);const V=()=>{a.render(f,l,{time:performance.now()/1e3,dt:1/60});const T=s.toDataURL("image/jpeg",.92),Q=document.createElement("a"),ne=new Date,ze=_e=>String(_e).padStart(2,"0");Q.download="villacana-"+ne.getFullYear()+"-"+ze(ne.getMonth()+1)+"-"+ze(ne.getDate())+"T"+ze(ne.getHours())+"-"+ze(ne.getMinutes())+"-"+ze(ne.getSeconds())+".jpg",Q.href=T,Q.click(),U("Still saved")};Ne("btn-save").addEventListener("click",V),window.addEventListener("resize",w);let he=performance.now(),$=0,H=0,le=0,ae=0,oe="",ce=0;const Me={camera:l,pipeline:a,scene:f,store:n,world:x,player:b,frames:0,fps:0,openPanel:N,goHero:W};window.__pilot=Me;const ge=T=>{const Q=Math.min(.1,(T-he)/1e3);he=T;const ne=T/1e3;ke.uTime.value=ne;const ze=n.value;if(ke.uBounce.value+=((ze.bounce?1:0)-ke.uBounce.value)*Math.min(1,Q*6),h.intensity=ze.flashlight?14:0,I==="play"&&!re){const _e=He=>de.has(He)?1:0;te.move.set(_e("KeyD")-_e("KeyA")+E.x,_e("KeyW")+_e("ArrowUp")-_e("KeyS")-_e("ArrowDown")-E.y),te.lookDX+=(_e("ArrowRight")-_e("ArrowLeft"))*Q*1.8,te.run=de.has("ShiftLeft")||de.has("ShiftRight")||Se||Math.hypot(E.x,E.y)>.95,te.crouch=ue,b.update(Q,te,ze.motion)}else I==="title"&&(te.lookDX=Math.sin(ne*.15)*6e-4,te.lookDY=0,te.move.set(0,0),b.update(Q,te,ze.motion));if(te.lookDX=0,te.lookDY=0,b.apply(l,re?0:ze.motion,ne),k(),i.follow(l),D.update(l.position.x,l.position.y,l.position.z,b.yaw,x.coverAt(b.x,b.z),ne),I==="play"&&e.hud){const _e=o?"Paseo · provisional":Ci(b.x,b.z);_e!==oe&&(oe=_e,ce=ne,Ne("place").textContent=_e),Ne("place").style.opacity=ne-ce<3.5?"1":"0"}x.motes.group.visible=ze.shafts,x.motes.bind(c,a.height/(2*Math.tan(l.fov*Math.PI/360))),a.render(f,l,{time:ne,dt:Q}),$++,ae++,le+=Q,le>1&&(H=ae/le,ae=0,le=0),Me.frames=$,Me.fps=Math.round(H),requestAnimationFrame(ge)};b.onStep=T=>D.step(x.surfaceAt(b.x,b.z),T,te.crouch),requestAnimationFrame(ge)}Ei().catch(e=>T1(String(e&&e.message?e.message:e)));export{Mi as b};
