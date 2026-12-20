const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-D7eQMexY.js","./asset-DktKfVt0.js","./RoundedBoxGeometry-CFaF0KcB.js","./skeleton-DFbt8Vyp.js","./materials-OU1JlSG1.js","./materials-BTVoQfrN.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-CUM8O0G5.js","./junction_lawns-CobQDYWF.js","./index-Do1s6lpD.js","./jorge-lane-JaMf700i.js","./pool-levels-CExbjhJz.js","./index-BTZzXl8t.js","./smooth-path-id9g3kaU.js","./paseo-details-LnDl6pUz.js","./catalog-C0WAxSoY.js"])))=>i.map(i=>d[i]);
var pr=Object.defineProperty;var mr=(e,t,s)=>t in e?pr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var qe=(e,t,s)=>mr(e,typeof t!="symbol"?t+"":t,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as A1,a as Bt,g as Ls,l as vr,c as ns,m as Cs,d as ko,e as Xn,n as R0,w as F0,f as Zs,h as f0,G as gr,i as xn,j as ia,k as Co,o as Zn,s as wr,_ as Qa}from"./middle_pool-CUM8O0G5.js";import{V as X0,C as ot,b as R,D as xr,R as jn,H as Ua,B as yo,F as p0,O as br,S as Rn,M as Et,c as Ln,W as T1,L as ca,d as A0,e as P0,U as bn,A as yr,f as Mr,g as zr,N as Sr,h as kr,P as Pr,i as Ar,j as Tr,I as vo,k as Dr,l as Ir,m as Er,n as qr,o as $a,p as D1,q as I1,r as Cr,s as Gr,t as Mo,G as co,u as Ba,v as Kn,a as _r,w as Fn,x as fa,Q as Ro,y as _t,z as Jo,E as Wr,J as jr,K as Rr,T as Vn,X as to,Y as ms,Z as E1,_ as Lr,$ as yn,a0 as Da,a1 as xo,a2 as mo,a3 as Fr,a4 as Vr,a5 as la,a6 as es,a7 as q1,a8 as Nr,a9 as Ur,aa as $r,ab as Br,ac as Hr,ad as Or,ae as Yr}from"./asset-DktKfVt0.js";import{c as q0,a as Ha,d as Jn,b as en,e as Wo,l as Qn,f as Ia}from"./junction_lawns-CobQDYWF.js";function Ea(e){let t=0;for(let s=0;s<e.length;s++){const n=e[s],o=e[(s+1)%e.length];t+=n[0]*o[1]-o[0]*n[1]}return t/2}function jo(e,t,s){let n=!1;for(let o=0,r=s.length-1;o<s.length;r=o++){const a=s[o][0],l=s[o][1],f=s[r][0],c=s[r][1];l>t!=c>t&&e<(f-a)*(t-l)/(c-l)+a&&(n=!n)}return n}function C1(e,t,s,n,o,r){const a=o-s,l=r-n,f=a*a+l*l;let c=f>0?((e-s)*a+(t-n)*l)/f:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(s+c*a),t-(n+c*l))}function Xr(e,t,s){let n=1/0;for(let o=0;o+1<s.length;o++)n=Math.min(n,C1(e,t,s[o][0],s[o][1],s[o+1][0],s[o+1][1]));return n}function Zr(e){let t=1/0,s=1/0,n=-1/0,o=-1/0;for(const r of e)t=Math.min(t,r[0]),s=Math.min(s,r[1]),n=Math.max(n,r[0]),o=Math.max(o,r[1]);return[t,s,n,o]}function Jt(e,t){const s=Math.hypot(t[0],t[1]),n=t[0]/s,o=t[1]/s;return{ox:e[0],oz:e[1],ax:n,az:o,cx:-o,cz:n}}function ct(e,t,s){const n=t-e.ox,o=s-e.oz;return[n*e.ax+o*e.az,n*e.cx+o*e.cz]}function B(e,t,s){return[e.ox+e.ax*t+e.cx*s,e.oz+e.az*t+e.cz*s]}const da=(e,t,s)=>Math.max(t,Math.min(s,e)),so={axis:A1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Xt={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Bt.end,stoneFrom:Bt.across[0]}},e1={along:8*Xt.ramp.pitch-Xt.gate,across:2*Xt.ramp.pitch-(Xt.ramp.crossPhase+1.5*Xt.ramp.pitch)},je=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:t1,apron:tn,lane:on}=so,G1=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${t1.along.map(je)}));
  vec2 d = p - vec2(${t1.origin.map(je)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${je(so.crossing)};
  pitch = apron ? ${je(tn.pitch)} : ${je(on.pitch)};
  edge = (apron ? ${je(tn.edge)} : ${je(on.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${je(so.slot)} : ${je(so.crossing)}),
              w.y + (apron ? ${je(tn.crossPhase)} : ${je(on.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${je(so.slot)}) < ${je(so.slotHalfBand)}
      || abs(w.x-${je(so.crossing)}) < ${je(so.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:o1,ramp:Kr,porch:s1}=Xt,Jr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${je(o1.phase)},0.);
  vec2 landing = (p + vec2(${je(e1.along)},${je(e1.across)}))
                  * (${je(o1.pitch)}/${je(Kr.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${je(s1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${je(s1.insert)}) return clay;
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
`,bs=Jt(so.axis.origin,so.axis.along),Do=(e,t)=>ct(bs,e,t),Z0=(e,t)=>B(bs,e,t),_1=30,ei=Jt(q0.foot,[q0.toward[0]-q0.foot[0],q0.toward[1]-q0.foot[1]]),Nn=e=>B(ei,_1,-e),Oa=Do(...Nn(0))[0],Fs=[[2,.85],[6.4,.95],[so.slot,.57],[so.crossing,.57],[Oa,.6]];function Gs(e){for(let t=1;t<Fs.length;t++){const[s,n]=Fs[t-1],[o,r]=Fs[t];if(e<=o)return n+(r-n)*Math.max(0,(e-s)/(o-s))}return .6}function ti(e,t){const[s,n]=Do(e,t);return s>=2&&s<Oa&&Math.abs(n)<1.15?Gs(s):void 0}function oi(e,t){const[s,n]=Do(e,t);return s>=2.2&&s<Oa+.35&&Math.abs(n)<(s<=11.45?.78:.69)}function Mn(e,t){const[s,n]=Do(e,t);return s<25.6&&Math.abs(n)<2.3}function si(e,t){const[s,n]=Do(e,t);return s>14&&s<25.7&&n>0&&n<2.25}function ai(e,t){const[s,n]=Do(e,t);return n>0&&n<1.25&&(Math.abs(s-17.48)<.93&&n>.67||Math.abs(s-22.83)<.86&&n>.54)}function ho(e){const t=e.map(s=>s.length);return()=>e.forEach((s,n)=>{s.length=t[n]})}const ts={x:-170.47,z:63.99,turn:-45,soil:.6},aa=93.6,Ks=aa-Ha.end,Ut=-.27,Js=-Ha.across[0],vs=Ha.risers.map(e=>aa-e),_s=71.7,Ya=123;function Es(e,t){return t<Js?Ut*vs.filter(s=>e>s).length/vs.length:Ut*da((e-Ks)/Ha.end,0,1)}function ni(e,t){const[s,n]=Do(e,t);if(s>=_s&&s<=Ya&&Math.abs(n)<=.95)return Es(s,n);if(s>=94.6&&s<=96.6&&n>=-2&&n<-.95)return Ut}function ri(e,t){const[s,n]=Do(e,t);return s>=64&&s<Ya-.35&&Math.abs(n)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&n>-1.76&&n<0}function sn(e,t){const[s,n]=Z0(e,t);return{x:s,z:n}}const ii=[[26,-.45,1.5],[29.7,-.45,1.5]],Xo=Jt(Ls.center,Ls.forward),Lo=(e,t)=>B(Xo,e,t),W1=(e,t)=>ct(Xo,e,t),{beds:ci,openings:li,doorway:an,paving:zn}=vr,Sn=[...zn.sections,...ii],Vs=Sn.slice(1).flatMap(([e,t,s],n)=>{const[o,r,a]=Sn[n];return o<e?[{a:o,b:e,l:r,r:t,t:a,s}]:[]});function a1(e,t){if(t<96||t>131||e<-132||e>-110)return!1;const[s,n]=W1(e,t),o=.23;if(s<-7.6||s>Sn.at(-1)[0]-o)return!1;if(s<.35)return Math.abs(n)<Ls.opening/2-o;const r=Vs.find(l=>s<=l.b),a=(s-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+o&&n<r.t+(r.s-r.t)*a-o}const j1=li.map(e=>{const[t,s]=e.facade,n=s[0]-t[0],o=s[1]-t[1],r=Jt(t,[n,o]);return{...e,frame:r,mid:Math.hypot(n,o)*e.at}}),I0=Jt([...Xt.origin],[...Xt.along]),k0=Xt.end,Qs=[0,10,18,20.78,22.212226,23.61,29.5,k0],no=e=>-.88552083*Math.max(0,(e-29.5)/(k0-29.5)),Eo=(e,t=0)=>B(I0,e,t+no(e)),nn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Xt.gate-Xt.ramp.end)/13.2];function r0(e){const t=Math.max(1,Qs.findIndex(s=>s>=e));return nn[t-1]+(nn[t]-nn[t-1])*(e-Qs[t-1])/(Qs[t]-Qs[t-1])}function Xa(e,t){const[s,n]=ct(I0,e,t);return[s,n-no(s)]}function hi(e,t){const[s,n]=Xa(e,t);if(Math.abs(s-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(s>=-1e-7&&s<=k0&&Math.abs(n)<=1)return r0(s)}function fi(e,t){const[s,n]=Xa(e,t);if(!(s<-.5||s>k0||Math.abs(n)>1.5))return Math.abs(s-22.212226)<.77&&n<-.74?!0:s>=-1e-7&&Math.abs(n)<(s>k0-.45?.61:.77)}const di=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,t,s,n])=>[[e,s],[t,s],[t,n],[e,n]].map(([o,r])=>B(I0,o,r)));function ui(e,t){const[s,n]=ct(I0,e,t);return s>11&&s<34.6&&n>-4.2&&n<5.4}const pi=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,t,s,n,o])=>{const[r,a]=Eo(Number(t));return{id:"W2-"+e,label:String(o),photo:"IMG_"+e,x:r,z:a,yaw:Number(s),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),mi=[{s:11.45,c:-2.34,y:2.29,nx:-I0.ax,nz:-I0.az},{s:26.68,c:1.04,y:2.03,nx:-I0.cx,nz:-I0.cz}].map(({s:e,c:t,y:s,nx:n,nz:o})=>{const[r,a]=B(I0,e,t);return{x:r,y:s,z:a,nx:n,nz:o,w:.69,text:"CALLE EVA"}}),ea={x0:-186,x1:-117,z0:10,z1:126},vi={x0:-250,x1:-100,z0:-20,z1:140},gi=36.4552,wi=-5.05,[xi,bi]=Lo(-1.45,0),[yi,Mi]=Lo(12,.14),kn=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...pi,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...sn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...sn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...sn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:xi,z:bi,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:yi,z:Mi,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function zi(e){if(!e)return null;const t=e.toUpperCase();return kn.find(s=>s.id===t)??null}const ys={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ma={grain:.019,halo:.032,fringe:0,distort:.103},n1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Si(){const e=new URLSearchParams(location.search),t=e.get("q"),s=e.get("t"),n=o=>{const r=e.get(o);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:t&&t in ys?t:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Hs=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function va(){const e=new xr(new Uint16Array(4),1,1,1);return e.format=jn,e.type=Ua,e.needsUpdate=!0,e}const St={uTime:{value:0},uSunDir:{value:new R(0,1,0)},uSunColor:{value:new ot(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ot(.8,.6,.4)},uSkyZenith:{value:new ot(.1,.2,.4)},uSkyMid:{value:new ot(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ot(1,.5,.2)},uSkyGround:{value:new ot(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:va()},uProbeB:{value:va()},uProbeC:{value:va()},uProbeD:{value:va()},uProbeOrigin:{value:new R(0,0,0)},uProbeSize:{value:new R(1,1,1)},uProbeOn:{value:0},uPcss:{value:new X0(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new X0(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new X0(0,0,-100,1))},uGroundBounce:{value:new ot(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new X0(0,0,0,0))},uSkyWarm:{value:0}},Un=new yo;Un.setAttribute("position",new p0([-1,-1,0,3,-1,0,-1,3,0],3));Un.setAttribute("uv",new p0([0,0,2,0,0,2],2));const ki="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ua=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Pi=new br(-1,1,1,-1,0,1),R1=new Rn,$n=new Et(Un,void 0);$n.frustumCulled=!1;R1.add($n);function Po(e,t,s={}){return new Ln({vertexShader:ki,fragmentShader:e,uniforms:t,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ao(e,t,s){$n.material=t,e.setRenderTarget(s),e.render(R1,Pi)}function qo(e,t,s={}){return new T1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:Ua,format:jn,minFilter:ca,magFilter:ca,depthBuffer:!1,generateMipmaps:!1,...s})}const Ai=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${ua}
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
}`;class Di{constructor(t,s){qe(this,"rt");qe(this,"tmp");qe(this,"gtao");qe(this,"blur");qe(this,"frame",0);this.rt=qo(t,s,{type:bn}),this.tmp=qo(t,s,{type:bn}),this.gtao=Po(Ai,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new P0},uProj:{value:new P0},uRes:{value:new A0(t,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Po(Ti,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new A0(1/t,1/s)},uProjInv:{value:new P0}})}resize(t,s){this.rt.setSize(t,s),this.tmp.setSize(t,s),this.gtao.uniforms.uRes.value.set(t,s),this.blur.uniforms.uTexel.value.set(1/t,1/s)}render(t,s,n,o){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=o,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Ao(t,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(s.projectionMatrixInverse),Ao(t,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ii=`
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
}`,Ei=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class qi{constructor(t,s){qe(this,"down",[]);qe(this,"up",[]);qe(this,"downMat");qe(this,"upMat");qe(this,"levels",5);this.downMat=Po(Ii,{tSrc:{value:null},uTexel:{value:new A0},uClamp:{value:40}}),this.upMat=Po(Ei,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new A0},uMix:{value:.9}}),this.build(t,s)}build(t,s){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const o=Math.pow(2,n+1);this.down.push(qo(t/o,s/o)),this.up.push(qo(t/o,s/o))}}resize(t,s){this.build(t,s)}get output(){return this.up[0].texture}render(t,s,n,o){let r=s,a=n,l=o;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/l),Ao(t,this.downMat,this.down[h]),r=this.down[h].texture,a=this.down[h].width,l=this.down[h].height;let f=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,Ao(t,this.upMat,this.up[h]),f=this.up[h].texture,c=this.up[h].width,i=this.up[h].height}dispose(){for(const t of[...this.down,...this.up])t.dispose()}}const Ci=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${ua}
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
}`,Gi=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${ua}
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
}`;class Wi{constructor(t,s){qe(this,"merged");qe(this,"ldr");qe(this,"fxaa");qe(this,"merge");qe(this,"comp");this.merged=qo(t,s,{generateMipmaps:!0,minFilter:Mr}),this.ldr=qo(t,s,{type:bn}),this.fxaa=Po(_i,{tSrc:{value:null},uRes:{value:new A0(t,s)}}),this.merge=Po(Ci,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new P0},uShaftRes:{value:new A0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new X0(0,0,0,0)},uGRes:{value:new A0(t,s)}}),this.comp=Po(Gi,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new A0(t,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ma.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ma.halo},uFringe:{value:ma.fringe},uDistort:{value:ma.distort},uAutoExp:{value:1},uSunUV:{value:new R},uSunCol:{value:new ot},uFlare:{value:1},uGlare:{value:new R},uWarm:St.uSkyWarm})}resize(t,s){this.merged.setSize(t,s),this.ldr.setSize(t,s),this.comp.uniforms.uRes.value.set(t,s),this.fxaa.uniforms.uRes.value.set(t,s),this.merge.uniforms.uGRes.value.set(t,s)}setHaze(t,s,n,o){this.merge.uniforms.uHazeCol.value.set(t,s,n,o)}mergeInputs(t,s,n,o,r,a,l,f,c,i=!1){const h=this.merge.uniforms;h.tDepth.value=l??null,h.uLocalDaylight.value=!!(i&&l&&(f!=null&&f.isPerspectiveCamera)&&!(f instanceof yr)&&!t.xr.isPresenting),f&&h.uLocalDaylight.value&&h.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(f.matrixWorld).multiply(f.projectionMatrixInverse),f&&(h.uNear.value=f.near,h.uFar.value=f.far),c&&h.uShaftRes.value.copy(c),h.tColor.value=s,h.tG.value=n,h.tAO.value=o,h.tShaft.value=r,h.tSSR.value=a,h.uAO.value=o?1:0,h.uShaft.value=r?1:0,h.uSSR.value=a?1:0,Ao(t,this.merge,this.merged)}finish(t,s,n,o,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=s,a.tBloom.value=n,a.tExp.value=o,a.tG.value=r.gbuf,a.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Ao(t,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ao(t,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const ji=`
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
}`;class Ri{constructor(){qe(this,"a",qo(1,1));qe(this,"b",qo(1,1));qe(this,"mat");qe(this,"first",1);this.mat=Po(ji,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new A0(1,1)}})}get texture(){return this.a.texture}render(t,s,n,o,r,a){const l=this.mat.uniforms;l.tColor.value=s,l.tG.value=a,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(n,o),this.first=0,Ao(t,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const b0={segments:24,rectangles:8,mats:4,air:4};function Ns(e,t,s){if(t>s)throw new RangeError(`Pilot ${e}: ${t} entries exceed capacity ${s}`)}function Ps(e){return{value:Array.from({length:e},()=>new X0(0,0,0,0))}}function ga(e,t){const s=new Map;for(const n of e){if(!n.id||s.has(n.id))throw Error(`Invalid or duplicate ${t} ID: ${n.id}`);s.set(n.id,n)}return s}function Li(e){const t=ga(e,"section"),s=new Map;let n=0,o=0,r=0;for(const z of t.values()){s.set(z.id,ga(z.lanes,z.id+" lane")),ga(z.rectangles,z.id+" rectangle"),ga(z.mats,z.id+" mat");for(const w of z.lanes){if(w.pts.length<2)throw Error(`Empty lane ${z.id}/${w.id}`);n+=w.pts.length-1}o+=z.rectangles.length,r+=z.mats.length}Ns("lane segments",n,b0.segments),Ns("rectangles",o,b0.rectangles),Ns("mats",r,b0.mats);const a=Ps(b0.segments),l=Ps(b0.segments),f=Ps(b0.rectangles),c=Ps(b0.rectangles),i=Ps(b0.rectangles),h=Ps(b0.mats),d={value:new X0(0,0,0,0)};let p=0,u=0,m=0;for(const z of t.values()){const w=s.get(z.id);for(const g of[...w.keys()].sort()){const k=w.get(g);let A=0;for(let P=1;P<k.pts.length;P++){const[S,y]=k.pts[P-1],[T,W]=k.pts[P],Q=Math.hypot(T-S,W-y);if(!(Q>0&&Number.isFinite(Q)&&k.hw>0))throw Error(`Invalid segment ${z.id}/${g}/${P-1}`);a.value[p].set(S,y,T,W),l.value[p++].set(k.hw,k.front,A,k.kind),A+=Q}}for(const g of z.rectangles)f.value[u].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),c.value[u].set(g.a0,g.a1,g.c0,g.c1),i.value[u++].set(g.kind,g.y,0,0);for(const g of z.mats)h.value[m].set(g.x,g.z,g.along,g.angle),d.value.setComponent(m++,g.across)}function x(z,w,g){var A,P;const k=(P=(A=s.get(z))==null?void 0:A.get(w))==null?void 0:P.pts;if(!(k!=null&&k[g])||!k[g+1])throw Error(`Missing paving axis ${z}/${w}/${g}`);return{value:new X0(...k[g],...k[g+1])}}return{segment:x,uniforms:{uLaneA:a,uLaneB:l,uRectA:f,uRectB:c,uRectC:i,uMatA:h,uMatAcross:d}}}const Fi=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${b0.air}]; uniform vec4 uAirB[${b0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${ua}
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
  for (int i = 0; i < ${b0.air}; i++) {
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
  for (int i = 0; i < ${b0.air}; i++) {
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
}`;class Vi{constructor(t,s,n,o){qe(this,"rt");qe(this,"mat");qe(this,"frame",0);qe(this,"invVP",new P0);Ns("shaft air boxes",o.length,b0.air),this.rt=qo(t,s);const r=Array.from({length:b0.air},()=>new X0),a=Array.from({length:b0.air},()=>new X0);o.forEach((l,f)=>{r[f].set(l.cx,l.cz,l.halfLen,l.halfWidth),a[f].set(l.ax,l.az,l.density,l.height)}),this.mat=Po(Fi,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new P0},uCam:{value:new R},uSunDir:{value:new R},uSunColor:{value:new ot},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(t){this.mat.defines.STEPS=String(t),this.mat.needsUpdate=!0}resize(t,s){this.rt.setSize(t,s)}render(t,s,n,o,r,a){const l=o.shadow.map;if(!l)return!1;const f=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=l.texture,f.uShadowMat.value.copy(o.shadow.matrix),f.uCam.value.copy(s.position),f.uSunDir.value.copy(o.position).sub(o.target.position).normalize(),f.uSunColor.value.copy(r),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=s.near,f.uFar.value=s.far,f.uGain.value=a,f.uBias.value=Math.abs(o.shadow.bias)*1.5+2e-4,Ao(t,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Ni=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${ua}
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
}`;class Ui{constructor(t,s,n){qe(this,"rt");qe(this,"mat");qe(this,"frame",0);this.rt=qo(t,s),this.mat=Po(Ni,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new P0},uProjInv:{value:new P0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(t,s){this.rt.setSize(t,s)}render(t,s,n,o,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=o,a.tG.value=r,a.uProj.value.copy(s.projectionMatrix),a.uProjInv.value.copy(s.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Ao(t,this.mat,this.rt)}dispose(){this.rt.dispose()}}const $i=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Bi{constructor(t,s){qe(this,"renderer");qe(this,"sceneRT");qe(this,"width",2);qe(this,"height",2);qe(this,"preset",ys.balanced);qe(this,"caps");qe(this,"ao",null);qe(this,"shafts",null);qe(this,"ssr",null);qe(this,"bloom");qe(this,"exposure",new Ri);qe(this,"comp");qe(this,"debugMat",Po($i,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));qe(this,"airs",[]);qe(this,"sun",null);qe(this,"sunColor",new ot(1,1,1));qe(this,"shaftGain",1);qe(this,"flare",1);qe(this,"glareWorld",null);qe(this,"glareAmt",0);qe(this,"glareV",new R);qe(this,"hazeDensity",.03);qe(this,"hazeScale",1.1);qe(this,"preRender",[]);qe(this,"debug",null);qe(this,"fixedExposure",null);qe(this,"viewEV",0);qe(this,"sunUV",new R);qe(this,"sunTmp",new R);qe(this,"camera",null);qe(this,"shaftResV",new A0(1,1));this.settings=s;const n=new zr({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Sr,n.outputColorSpace=kr,n.shadowMap.enabled=!0,n.shadowMap.type=Pr,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const o=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!o.getExtension("EXT_color_buffer_half_float")||!!o.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?o.getParameter(o.MAX_SAMPLES):0}}setMergeHaze(){const t=St.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,t>0?this.hazeDensity*t:0)}courtEnabled(t){return t.time==="midday"&&t.tone==="filmic"&&this.fixedExposure===null}setQuality(t){this.preset=t,this.build()}fit(t,s,n,o=1){let r=t*n,a=s*n;const l=this.preset.maxPixels,f=Math.min(1,Math.sqrt(l/(r*a)))*o;r=Math.max(2,Math.round(r*f)),a=Math.max(2,Math.round(a*f)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var c,i,h,d;const t=this.width,s=this.height,n=this.preset,o=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=o,(c=this.sceneRT)==null||c.dispose();const r=new Ar(t,s);r.type=Tr,this.sceneRT=new T1(t,s,{type:Ua,format:jn,count:2,samples:o,minFilter:ca,magFilter:ca,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(t*p)),Math.max(2,Math.round(s*p))];if((i=this.ao)==null||i.dispose(),this.ao=null,n.gtao!=="off"){const[p,u]=a(n.gtao==="half"?.5:1);this.ao=new Di(p,u)}(h=this.shafts)==null||h.dispose();const[l,f]=a(n.rayScale);if(this.shafts=new Vi(l,f,n.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,n.ssr!=="off"){const[p,u]=a(n.ssr==="half"?.5:1);this.ssr=new Ui(p,u,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(t,s):this.bloom=new qi(t,s),this.comp?this.comp.resize(t,s):this.comp=new Wi(t,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(t){this.airs=t,this.sceneRT&&this.build()}render(t,s,n){const o=this.renderer,r=this.settings();for(const d of this.preRender)d(o,t,s);this.camera=s,St.uExpTex.value=this.exposure.texture,o.setRenderTarget(this.sceneRT),o.setClearColor(0,1),o.clear(!0,!0,!0),o.render(t,s);const a=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(o,s,a,f),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(o,s,a,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&r.reflections&&(this.ssr.render(o,s,l,a,f),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(o,l,f,c,i,h,a,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,n,r),o.setRenderTarget(null)}finishFrom(t,s,n){const o=this.renderer;if(this.bloom.render(o,t,this.width,this.height),this.exposure.render(o,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=t;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,Ao(o,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new R(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),l=new R(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(o,t,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:s.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(t,s){const n=this.renderer,o=this.settings();for(const h of this.preRender)h(n,t,s);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(t,s);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let f=null;this.ao&&o.ao&&(this.ao.render(n,s,r,l),f=this.ao.rt.texture);let c=null;this.shafts&&o.shafts&&this.sun&&this.shafts.render(n,s,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&o.reflections&&(this.ssr.render(n,s,a,r,l),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,l,f,c,i,r,s,this.shaftRes(),this.courtEnabled(o)),this.comp.merged.texture}}const Io=Math.PI/180;function Hi(e,t,s){const o=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*o)%360,a=(357.528+.9856003*o)%360*Io,l=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Io,f=(23.439-4e-7*o)*Io,c=Math.asin(Math.sin(f)*Math.sin(l)),i=Math.atan2(Math.cos(f)*Math.sin(l),Math.cos(l)),d=((280.46061837+360.98564736629*o)%360+s)*Io-i,p=t*Io,u=Math.sin(p)*Math.sin(c)+Math.cos(p)*Math.cos(c)*Math.cos(d),m=Math.asin(u),x=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(p)-Math.tan(c)*Math.cos(p))+Math.PI;return{elevation:m/Io,azimuth:(x/Io%360+360)%360}}function Oi(e){const t=e.elevation*Io,s=e.azimuth*Io;return[Math.sin(s)*Math.cos(t),Math.sin(t),-Math.cos(s)*Math.cos(t)]}function Yi(e){const t=Math.max(e,1.5),s=1/(Math.sin(t*Io)+.15*Math.pow(t+3.885,-1.253)),o=[.115,.17,.27].map(a=>Math.exp(-a*s)),r=Math.max(...o);return[o[0]/r,o[1]/r,o[2]/r]}const Xi={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ws={el:NaN,az:NaN},os={el:NaN,az:NaN};function r1(e){const t=Xi[e],s=Hi(new Date(t.when),gi,wi);t.el!==void 0&&t.az!==void 0&&(s.elevation=t.el,s.azimuth=t.az),e==="golden"&&Number.isFinite(os.el)&&Number.isFinite(os.az)&&(s.elevation=os.el,s.azimuth=os.az),Number.isFinite(Ws.el)&&(s.elevation=Ws.el),Number.isFinite(Ws.az)&&(s.azimuth=Ws.az);const n=Oi(s),o=new R(n[0],n[1],n[2]).normalize(),r=Yi(e==="golden"?Math.min(s.elevation,St.uSkyWarm.value>0?5.5:8.5):s.elevation),a=new ot(r[0],r[1],r[2]);return St.uSunDir.value.copy(o),St.uSunColor.value.copy(a),St.uSunIntensity.value=t.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),St.uSkyHorizon.value.setRGB(...t.horizon),St.uSkyMid.value.setRGB(...t.mid),St.uSkyZenith.value.setRGB(...t.zenith),St.uSkyGlow.value.setRGB(...t.glow),St.uSkyGround.value.setRGB(...t.ground),{preset:e,sun:s,dir:o,colour:a}}const Zi=`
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
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,i1=`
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
}`;function c1(e,t){const s={};e?s.MRT="1":s.ENVCOOL="1",t&&(s.DISC="1",s.MOUNTAINS="1");const n=e?i1:i1.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ln({vertexShader:Ki,fragmentShader:n,defines:s,uniforms:{uSunDir:St.uSunDir,uSunColor:St.uSunColor,uSkyHorizon:St.uSkyHorizon,uSkyMid:St.uSkyMid,uSkyGain:e?St.uSkyGain:{value:1},uExpTex:St.uExpTex,uSkyZenith:St.uSkyZenith,uSkyGlow:St.uSkyGlow,uSkyGround:St.uSkyGround,uSkyWarm:St.uSkyWarm,uDisc:{value:60}},side:qr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Ji{constructor(t){qe(this,"dome");qe(this,"cubeRT");qe(this,"cubeCam");qe(this,"capScene",new Rn);qe(this,"pmrem");qe(this,"envRT",null);this.renderer=t;const s=new vo(1,3);this.dome=new Et(s,c1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Et(s,c1(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Dr(128,{type:Ua,generateMipmaps:!1}),this.cubeCam=new Ir(.1,10,this.cubeRT),this.pmrem=new Er(t)}refreshEnvironment(t){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,t.environment=s.texture}follow(t){this.dome.position.copy(t.position),this.dome.scale.setScalar(100)}}class Pt{constructor(){qe(this,"pos",[]);qe(this,"nor",[]);qe(this,"uv",[]);qe(this,"idx",[]);qe(this,"seeds",[]);qe(this,"seed",0);qe(this,"extra",{});qe(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(t,s){this.extra[t]||(this.extra[t]=new Array(this.vertexCount*s).fill(0),this.extraSize[t]=s)}vertex(t,s,n,o,r){const a=this.vertexCount;this.pos.push(t[0],t[1],t[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(n,o),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const f=this.extraSize[l],c=r&&r[l]?r[l]:new Array(f).fill(0);for(let i=0;i<f;i++)this.extra[l].push(c[i])}return a}tri(t,s,n){this.idx.push(t,s,n)}quad(t,s,n,o,r=0,a=0,l){const f=l1(t,s,o),c=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),i=Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2]),h=this.vertex(t,f,r,a,l),d=this.vertex(s,f,r+c,a,l),p=this.vertex(n,f,r+c,a+i,l),u=this.vertex(o,f,r,a+i,l);this.tri(h,d,p),this.tri(h,p,u)}quadUV(t,s,n,o,r,a,l,f){const c=l1(t,s,o),i=this.vertex(t,c,r[0],r[1]),h=this.vertex(s,c,a[0],a[1]),d=this.vertex(n,c,l[0],l[1]),p=this.vertex(o,c,f[0],f[1]);this.tri(i,h,d),this.tri(i,d,p)}box(t,s,n,o,r,a){this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],t,s),this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],-o,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],a,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],-n,s),this.quad([t,r,a],[o,r,a],[o,r,n],[t,r,n],t,-a),this.quad([t,s,n],[o,s,n],[o,s,a],[t,s,a],t,n)}obox(t,s,n,o,r,a,l,f){const c=-o,i=n,h=r/2,d=a/2,p=(g,k)=>[t+n*g+c*k,s+o*g+i*k],u=p(-h,-d),m=p(h,-d),x=p(h,d),z=p(-h,d),w=(g,k)=>this.quad([g[0],l,g[1]],[k[0],l,k[1]],[k[0],f,k[1]],[g[0],f,g[1]],0,l);w(m,u),w(x,m),w(z,x),w(u,z),this.quad([u[0],f,u[1]],[z[0],f,z[1]],[x[0],f,x[1]],[m[0],f,m[1]],0,0)}horizontal(t,s,n=!0,o,r=[]){const a=[...t];for(const d of r)a.push(...d);const l=t.map(d=>new A0(d[0],d[1])),f=r.map(d=>d.map(p=>new A0(p[0],p[1]))),c=$a.triangulateShape(l,f),i=n?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const d of a){const p=o?o(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],s,d[1]],i,p[0],p[1])}for(const d of c){const p=a[d[0]],u=a[d[1]],m=a[d[2]];(u[0]-p[0])*(m[1]-p[1])-(u[1]-p[1])*(m[0]-p[0])<0===n?this.tri(h+d[0],h+d[1],h+d[2]):this.tri(h+d[0],h+d[2],h+d[1])}}merge(t){const s=this.vertexCount;this.pos.push(...t.pos),this.nor.push(...t.nor),this.uv.push(...t.uv),this.seeds.push(...t.seeds);for(const n of t.idx)this.idx.push(n+s)}build(){const t=new yo;t.setAttribute("position",new p0(this.pos,3)),t.setAttribute("normal",new p0(this.nor,3)),t.setAttribute("uv",new p0(this.uv,2)),t.setAttribute("aSeed",new p0(this.seeds,1));for(const s of Object.keys(this.extra))t.setAttribute(s,new p0(this.extra[s],this.extraSize[s]));return t.setIndex(this.vertexCount>65535?new D1(this.idx,1):new I1(this.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function l1(e,t,s){const n=t[0]-e[0],o=t[1]-e[1],r=t[2]-e[2],a=s[0]-e[0],l=s[1]-e[1],f=s[2]-e[2];let c=o*f-r*l,i=r*a-n*f,h=n*l-o*a;const d=Math.hypot(c,i,h)||1;return c/=d,i/=d,h/=d,[c,i,h]}const Qi=`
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
    vec2 footPos = vec2(${q0.foot.join(",")});
    vec2 climb = normalize(vec2(${q0.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${q0.foot.join(",")});
      vec2 up = normalize(vec2(${q0.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${q0.foot.join(",")});
      vec2 up = normalize(vec2(${q0.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${q0.foot.join(",")});
      vec2 up = normalize(vec2(${q0.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${ns.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ns.axis.along.join(",")}));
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
`;function Wt(e){const t={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Cr({...t,clearcoat:1}):new Gr(t);return s.shadowSide=Mo,s.onBeforeCompile=n=>{if(n.uniforms.uTime=St.uTime,n.uniforms.uWind=St.uWind,n.uniforms.uSunDir=St.uSunDir,n.uniforms.uSunColor=St.uSunColor,n.uniforms.uBounce=St.uBounce,n.uniforms.uProbeOn=St.uProbeOn,n.uniforms.uProbeA=St.uProbeA,n.uniforms.uProbeB=St.uProbeB,n.uniforms.uProbeC=St.uProbeC,n.uniforms.uProbeD=St.uProbeD,n.uniforms.uProbeOrigin=St.uProbeOrigin,n.uniforms.uProbeSize=St.uProbeSize,n.uniforms.uPcss=St.uPcss,n.uniforms.uFlash=St.uFlash,n.uniforms.uCoverA=St.uCoverA,n.uniforms.uCoverB=St.uCoverB,n.uniforms.uGroundBounce=St.uGroundBounce,n.uniforms.uSkyWarm=St.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))n.uniforms[c]=e.uniforms[c];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
          }`));let o=n.fragmentShader;o=o.replace("#include <common>",`#include <common>
${Qi}
${e.surface}`),o=o.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),o=o.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),o=o.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),o=o.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),o=o.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),o=o.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const a=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+tc;o=o.replace("#include <lights_fragment_maps>",a?`#define ${a}
`+f:f),o=o.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),o=o.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),o=o.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=o},s.customProgramCacheKey=()=>e.key,s}function Fe(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let s=t;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function fs(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function v(e,t,s){return t+(s-t)*e()}function gt(e,t,s){const[n,o]=Z0(e,t);return new R(n,s,o)}const j0=e=>[e.x,e.y,e.z];function u0(e,t,s,n,o=n,r=6){const a=s.clone().sub(t).normalize(),l=a.clone().cross(Math.abs(a.y)>.9?new R(1,0,0):new R(0,1,0)).normalize(),f=a.clone().cross(l),c=i=>l.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(f,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const h=c(i),d=c(i+1);if(r>=6&&n>=.01)for(const[p,u,m]of[[t,n,-1],[s,o,1]]){const x=j0(a.clone().multiplyScalar(m)),z=e.vertex(j0(p),x,0,0),w=g=>e.vertex(j0(p.clone().addScaledVector(g,u)),x,g.dot(l)*u,g.dot(f)*u);e.tri(z,w(m>0?h:d),w(m>0?d:h))}e.quad(j0(t.clone().addScaledVector(h,n)),j0(t.clone().addScaledVector(d,n)),j0(s.clone().addScaledVector(d,o)),j0(s.clone().addScaledVector(h,o)))}}const Ho=(e,t,s)=>new R(t*Math.cos(e),s,t*Math.sin(e));function Bn(e,t,s,n){function o(f,c,i){s(f,c,.005,.0015,3);const h=e()*.5;for(let d=0;d<11;d++){const p=d*2.4+c.x*.9,u=d%2===0||t>=.75,m=.06+e()*.085,x=.023+e()*.025,z=.035+e()*.086,w=.045+e()*.075,g=h+.18*e();u&&n(f.clone().lerp(c,d/10),p,m,x,z,w,g)}if(i&&e()<.34)for(let d=0;d<6;d++)n(c,d*1.047,.044,.03,.055+e()*.029,.025,i)}function r(f,c,i,h,d=0){for(let p=0;p<8;p++){const u=p*2.4+c,m=f.clone().add(Ho(u,h*.58,i*(.34+e()*.31)));s(f,m,.017,.006,5);for(let x=0;x<5;x++){const z=u+x*.91-1.82,w=m.clone().add(Ho(z,h*(.34+e()*.45),i*(.08+e()*.35)));o(m,w,d)}}}function a(f,c,i,h){s(f,c,.026,.017),s(c,i,.018,.009);for(let d=0;d<8;d++){const p=i.clone().lerp(c,e()**2),u=p.clone().add(Ho(2.4*d,.19+e()*.24,e()*.45-.12));s(p,u,.009,.004,4);for(let m=0;m<4;m++)o(u,u.clone().add(Ho(m*1.57,.12+e()*.15,e()*.43-.22)),h)}}function l(f,c,i){s(f,c,.133,.085,9);for(const h of i)s(c,h,.078,.051,9);for(let h=0;h<13;h++){const d=i[h%i.length],p=d.clone().add(Ho(h*2.4,.23+e()*.23,.04+e()*.2)),u=p.clone().add(Ho(h*2.4+.38,.39+e()*.64,.11+e()*.84));s(d,p,.042,.03),s(p,u,.03,.013);for(let m=0;m<12;m++){const x=u.clone().add(Ho(m*2.4,.52,e()*.83-.31));s(u,x,.014,.004,4);for(let z=0;z<6;z++)o(x,x.clone().add(Ho(z,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:l}}const h1=new R(0,1,0),wa=(e,t,s)=>new R(t*Math.cos(e),s,t*Math.sin(e));function oc(e,t){const s=new co;s.name="W1-planting";let n=Fe(3090);const o=new Pt,r=new Pt,a=new Pt;function l(x,z,w,g,k,A,P,S=2){const y=wa(z+Math.PI/2,1,0),T=wa(z,w,k);o.seed=P;const W=y.clone().multiplyScalar(8e-4);let Q=[x.clone().sub(W),x,x.clone().add(W)];for(let ee=1;ee<=S;ee++){const $=ee/S,L=x.clone().addScaledVector(T,$).addScaledVector(h1,-A*$*$),me=g*(.035+.965*Math.sin($*Math.PI)**.64),Me=L.clone().addScaledVector(h1,-.24*me),ge=[Me.clone().addScaledVector(y,-me),L,Me.clone().addScaledVector(y,me)];for(let U=0;U<2;U++)o.quadUV(j0(Q[U]),j0(ge[U]),j0(ge[U+1]),j0(Q[U+1]),[U/2,(ee-1)/S],[U/2,$],[(U+1)/2,$],[(U+1)/2,(ee-1)/S]);Q=ge}}const{climber:f,shrub:c,tree:i}=Bn(()=>n(),t,(x,z,w,g,k)=>{if(u0(r,x,z,Math.max(w,.007),Math.max(g,.0035),k),k===5&&x.y<.69)for(let A=1;A<=6;A++)l(x.clone().lerp(z,A/7),A*2.4+z.z,.118,.052,.095,.064,.29)},(x,z,w,g,k,A,P)=>{const S=P>.7?.93:x.y>1.55?1.57:1.17;l(x,z,w*S,g*S,k,A*S,P)});for(let x=11.82;x<25.6;x+=.245+n()*.1)c(gt(x,-1.31,.678),x,.59+.19*n(),.22);n=Fe(4094428816);for(const[x,z,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=gt(x,-1.76,.67);for(let k=-2;k<=2;k++){const A=g.clone().lerp(gt(x+k*.38,-1.68,.69+z),.62),P=gt(x+k*.43,-1.73+n()*.14,.67+z+n()*.37);f(g,A,P,w)}}n=Fe(3092);for(let x=-3;x<=3;x++)f(gt(28.25,-1.76,.68),gt(28.25+x*.18,-1.8,1.46),gt(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=Fe(3685289768);for(const x of[19.13,23.93,24.33]){const z=gt(x,-1.4,1.43+n()*.35);u0(r,gt(x+.09,-1.39,.67),z,.038,.023);for(let w=0;w<23;w++)l(z,w*2.4,.3+n()*.25,.078,.26+n()*.48,.14+w*.04,.735,8)}n=Fe(687629809);const h=gt(7.5,-2.03,2.36);u0(a,gt(7.26,-1.85,1.37),h,.165,.121,9);for(let x=0;x<17;x++){const z=x*2.4,w=h.clone().add(wa(z,.48,.71-x*.056));u0(r,h,w,.026,.015);for(let g=-8;g<=8;g++)l(w,z+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=Fe(2770714907);for(let x=6.57;x<8.82;x+=.31)c(gt(x,-1.3,1.38),x,.19,.24,.81);n=Fe(724199201);const d=gt(11.84,-1.65,1.31);u0(a,gt(11.82,-1.54,.684),d,.14,.109,9);for(let x=0;x<19;x++){const z=x*2.4,w=.63+.15*n(),g=.95-.032*x;let k=d;for(let A=1;A<=20;A++){const P=A/20,S=d.clone().add(wa(z,w*P,g*P-.38*P*P));if(u0(r,k,S,.009,.007,3),A>=3)for(const y of[-1,1])l(S,z+y*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);k=S}}n=Fe(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(gt(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=Fe(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])c(gt(x,-1.43,.68),x,1.39+n()*.38,.29);n=Fe(1925033327);const p=gt(13.43,2.26,2.57);i(gt(13.75,2.33,0),p,[gt(13.04,2.37,3.15),gt(13.79,2.13,2.96),gt(13.39,1.76,3.34)]);const u=Wt({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=Mo;const m=new Et(o.build(),u);m.name="W1-garden",m.castShadow=m.receiveShadow=!0,s.add(m);for(const[x,z,w]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const g=new Et(z.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,s.add(g)}return s.userData.dispose=()=>{s.removeFromParent();for(const x of s.children)x instanceof Et&&x.geometry.dispose();u.dispose()},s}const Ga=Jt(Z0(0,0),[22.77,45.73]),Ms=(e,t=0)=>B(Ga,e,-t);function Zo(e,t){const[s,n]=ct(Ga,e,t);return[s,-n]}const Ko=e=>.85-.04*da((e-2)/42,0,1),No=[1.35,2.8],$s=No[0]-.38,_a=e=>{const t=da((1.56-e)/.56,0,1);return No[0]-(No[0]-$s)*t*t},L1=(e,t)=>r0(e)-.39*da((t-1)/4.3,0,1);function sc(e,t){const[s,n]=Zo(e,t);if(!(s<-2||s>53||n<-2.4||n>10.5)){if(s>44){const[o,r]=Xa(e,t);if(o>=_a(r)&&o<=No[1]&&r>=1&&r<=5.3)return L1(o,r);if(o<=0&&Math.abs(r)<=1)return Ko(s)}if(n<=1.85||Do(e,t)[0]<=2&&s<2)return Ko(s)}}function ac(e,t){const[s,n]=Zo(e,t);if(s<-1.45||s>53||n<-1.83||n>10.5)return!1;if(s<47.75&&n<1.72)return!0;if(s<2){const[a,l]=Do(e,t);return a<2.35&&Math.abs(l)<.77}if(s<44)return!1;const[o,r]=Xa(e,t);return o<=.05&&Math.abs(r)<.76||o>_a(r)+.2&&o<No[1]-.2&&r>.65&&r<5.05}const _o=.5,ds=ko.steps.end+.65;function nc(e,t){const s=[],n=([L,me],Me)=>[L,Me,me],o=(L,me,Me)=>n(B(e,L,me),Me),r=(L,me,Me)=>n(B(t,L,me),Me),a=ko.steps.width/2,l=ko.steps.risers[0],f=ko.steps.end,c=Cs.planter.ring,i=n(c[5],0),h=n(c[4],0),d=n(c[3],0),p=o(l,-a,0),u=o(f,-a,_o),m=o(ds,-a,_o),x=o(ds,a,_o),z=r(Bt.end,Bt.across[1],_o),w=r(Bt.end,1.05,_o),g=[-139.4,_o,99.8],k=[-141.1,0,99.8],A=o(ds+1.6,-a,0),P=(L,me,Me,ge)=>s.push([L,me,Me],[L,Me,ge]);P(p,u,g,i),s.push([i,g,h],[h,g,d]),s.push([d,g,w]),P(u,m,k,g),s.push([m,A,k],[k,w,g]);const S=n(Eo(k0,-1),r0(k0)),y=34.18,T=n(Eo(y,-1),r0(y)),W=n(Eo(y,-1.45),0);s.push([k,S,w],[k,W,S],[S,W,T]),P(d,w,z,r(.62,Bt.across[1],0));const Q=o(f,a,_o),ee=o(ds,1.6,0);P(u,Q,x,m),P(m,x,o(ds+1.6,a,0),A),P(Q,x,ee,o(l,a,0)),s.push([x,ee,o(ds+1.6,a,0)]);const $=s.map(([L,me,Me])=>{const ge=me[0]-L[0],U=me[2]-L[2],K=Me[0]-L[0],re=Me[2]-L[2],fe=ge*re-U*K,Je=me[1]-L[1],ut=Me[1]-L[1],qt=(U*ut-Je*re)/fe,Lt=(Je*K-ge*ut)/fe,Zt=Math.hypot(qt,1,Lt),e0=[qt/Zt,1/Zt,Lt/Zt];return{a:L,b:me,c:Me,dx:ge,dz:U,ex:K,ez:re,det:fe,normal:e0}});return{height(L,me){if(!(L<-146||L>-135||me<87||me>102))for(const{a:Me,b:ge,c:U,dx:K,dz:re,ex:fe,ez:Je,det:ut}of $){const qt=((L-Me[0])*Je-(me-Me[2])*fe)/ut,Lt=((me-Me[2])*K-(L-Me[0])*re)/ut;if(qt>=-1e-8&&Lt>=-1e-8&&qt+Lt<=1+1e-8)return(1-qt-Lt)*Me[1]+qt*ge[1]+Lt*U[1]}},draw(L){for(const{a:me,b:Me,c:ge,det:U,normal:K}of $){const re=fe=>L.vertex(fe,K,fe[0],fe[2]);L.tri(re(me),re(U<0?Me:ge),re(U<0?ge:Me))}}}}const rn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],rc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],ic=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],cc=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],F1=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],lc=rc;function f1(e){const[t,s,n,o]=Zr(e);return(r,a,l=0)=>{if(r<t-l||r>n+l||a<s-l||a>o+l)return!1;if(jo(r,a,e))return!0;if(l>0){for(let f=0,c=e.length-1;f<e.length;c=f++)if(C1(r,a,...e[c],...e[f])<l)return!0}return!1}}function V1(e){const t=e.water,s=$a.area(t.map(([o,r])=>new A0(o,r)));if(!Number.isFinite(s)||!s||t.some(([o,r],a)=>{const[l,f]=t[(a+1)%t.length],[c,i]=t[(a+2)%t.length];return l===o&&f===r||c===o&&i===r}))throw Error("Invalid water outline: "+e.id);const n=s<0?[...t].reverse():t;return{...e,water:n,wet:f1(n),apron:f1(e.deck)}}const Za=V1({id:"north",centre:[-176.66,20.09],water:lc,deck:ic,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ka=V1({id:"middle",centre:[-128.57,91.95],water:cc,deck:F1,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),hc=Za.wet,fc=Ka.wet;function Pn(e,t){return Za.apron(e,t)||Ka.apron(e,t)}function N1(e){function t(n,o){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=o,e.fill()}function s(n,o){e.strokeStyle=o,e.lineWidth=n,e.stroke()}return{draw:t,edge:s}}function dc(e,{deck:t,water:s}){e.save();const{draw:n,edge:o}=N1(e);n(t,"#00ff00"),o(.08,"rgba(0,255,115,0.29)"),n(s,"#ffff00"),o(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)o(.72+r*.03,"#00000e");e.restore()}let cn;const U1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function $1(){if(cn)return cn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,2048,1024);const s=1024/24,{draw:n,edge:o}=N1(t);for(const[a,l,f,c]of[[0,-189,8,Za],[1024,-141,80,Ka]]){if(t.save(),t.beginPath(),t.rect(a,0,1024,1024),t.clip(),t.setTransform(s,0,0,s,a-l*s,-f*s),t.lineJoin="round",!a){const i=Xn.surfaces.find(h=>h.id==="north-pool-lawn");n(i.outline,"#004000");for(const h of Xn.surfaces)if(h.finish==="crazy-paving"){h.outline&&n(h.outline,"#400000");for(const d of h.lines??[]){t.beginPath();for(const[p,u]of d)t.lineTo(p,u);o(h.width,"#400000")}}}dc(t,c),t.restore()}const r=new Ba(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=ca,cn=r,r}const[ln,d1]=R0.gateway.points,ta=Jt(R0.lane.from,[R0.lane.to[0]-R0.lane.from[0],R0.lane.to[1]-R0.lane.from[1]]),na=Jt(ln,[d1[0]-ln[0],d1[1]-ln[1]]),B1=-ct(na,ta.ox,ta.oz)[1]/(na.cx*ta.ax+na.cz*ta.az),Ft=Jt(B(ta,B1,0),[na.cx,na.cz]),st=Jt(q0.foot,[q0.toward[0]-q0.foot[0],q0.toward[1]-q0.foot[1]]),jt=.6,U0=q0.end,Y0=q0.risers,{foot:hn,toward:u1}=ko.steps,pa=Jt(hn,[u1[0]-hn[0],u1[1]-hn[1]]),D0=Jt(ns.axis.origin,ns.axis.along),Hn={id:"elena-south",name:"Calle Elena (south)",pts:[ns.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},io=Jt(Bt.foot,[Bt.toward[0]-Bt.foot[0],Bt.toward[1]-Bt.foot[1]]),H1=nc(pa,io),On=15.8,Us=[-154.45,99.4],Wa=B(io,On,0),g0=Jt(Us,[Wa[0]-Us[0],Wa[1]-Us[1]]),ao=Math.hypot(Wa[0]-Us[0],Wa[1]-Us[1]),O1={id:"eva-west",name:"Calle Eva",pts:[Hn.pts[3],Bt.foot,B(io,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Y1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Us],hw:.85,front:2.3,walk:[0,99],kind:2},uo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[R0.lane.from,R0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Hn,Y1,O1],He=Jt(F0.frame.origin,F0.frame.along),oo=F0.frame.length,it=F0.frame.halfWidth,Xe=F0.level.rise,Fo=Xe+2.65,So=.087,ha=.94,ks=.94,Bs=F0.doors.map(e=>{const t=Math.max(e.along,F0.level.rampLength+ks+.26+e.width/2),s=e.width/2+.26+ks/2;return{...e,along:t,bays:[t-s,t+s]}});function An(e,t,s=0){return Math.abs(t)<=it+ha-s&&Bs.some(n=>n.side*t>0&&n.bays.some(o=>Math.abs(o-e)<ks/2-s))}const xa=Zs.points.map(([e,t])=>ct(He,e,t)),w0={a0:oo,a1:(xa[0][0]+xa[1][0])/2,hw:Math.abs(xa[0][1]-xa[1][1])/2},uc={a0:-1.6},C0={a0:w0.a1,a1:w0.a1+5,hw:1.7,path:.95},z0=Jt([-170.75,68.45],[.3,.954]),fo=1.15,O0=7.4,a0=1.45,go=jt+2.85,Tn=[-176.66,20.09],Dn=[-128.57,91.95],pc=-.16,It={x0:-185,x1:-168.3,z0:10.6,z1:29.4},H0=[{id:"walk-apron",f:He,a0:uc.a0,a1:.02,c0:-it,c1:it,kind:1,y:0},{id:"walkway",f:He,a0:0,a1:oo,c0:-it,c1:it,kind:2,y:Xe},{id:"walk-court",f:He,a0:w0.a0,a1:w0.a1,c0:-w0.hw,c1:w0.hw,kind:2,y:Xe},{id:"miguel",f:z0,a0:0,a1:O0,c0:-a0,c1:a0,kind:2,y:jt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:He,a0:C0.a0,a1:C0.a1-.5,c0:-.95,c1:C0.path,kind:1,y:Xe},{id:"miguel-return",f:g0,a0:-.25,a1:ao,c0:-1.27,c1:1.27,kind:2,y:jt}];function mc(e,t){if(e<0)return 0;const{rampAcross:s,rampLength:n,risers:o}=F0.level;return t>s[0]?Math.min(1,e/n)*Xe:Xe*o.filter(r=>e>=r).length/o.length}function vc(e,t){return e<0?0:e>=Bt.end?.5+(jt-.5)*Math.min(1,(e-Bt.end)/(On-Bt.end)):t>=Bt.across[0]&&t<=Bt.across[1]?.5*Bt.risers.filter(s=>e>=s).length/Bt.risers.length:.5*e/Bt.end}function X1(e,t){const s=ni(e,t);if(s!==void 0)return s;const n=ti(e,t);if(n!==void 0)return n;const o=hi(e,t);if(o!==void 0)return o;const r=sc(e,t);if(r!==void 0)return r;const[a,l]=ct(He,e,t);if(a>=0&&a<=oo&&Math.abs(l)<=it)return mc(a,l);if(An(a,l))return Xe+So;if(a>oo&&a<=w0.a1&&Math.abs(l)<=w0.hw||a>w0.a1&&a<=C0.a1+.3&&Math.abs(l)<=C0.hw+.3)return Xe;const[f,c]=ct(pa,e,t);if(f>=0&&f<=ko.steps.end&&Math.abs(c)<=ko.steps.width/2)return _o*ko.steps.risers.filter(g=>f>=g).length/ko.steps.count;const i=H1.height(e,t);if(i!==void 0)return i;const[h,d]=ct(st,e,t);if(h>0&&Math.abs(d)<2.2)return h>=U0?jt:d>=q0.across[0]?jt*Y0.filter(g=>h>=g).length/Y0.length:jt*h/U0;const[p,u]=ct(io,e,t);if(p>=0&&p<On+1.1&&Math.abs(u)<1.1)return vc(p,u);const[m,x]=ct(g0,e,t);if(m>-.5&&m<=ao&&Math.abs(x)<1.4)return jt;const[z,w]=ct(z0,e,t);return z>-1&&z<O0+1&&Math.abs(w)<2||as(Y1,e,t).d<2?jt:0}function as(e,t,s){let n={d:1/0,s:0,side:0},o=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],l=e.pts[r+1],f=l[0]-a[0],c=l[1]-a[1],i=Math.hypot(f,c);let h=((t-a[0])*f+(s-a[1])*c)/(i*i);h=Math.max(0,Math.min(1,h));const d=a[0]+f*h,p=a[1]+c*h,u=Math.hypot(t-d,s-p);u<n.d&&(n={d:u,s:o+h*i,side:Math.sign(f*(s-a[1])-c*(t-a[0]))}),o+=i}return n}function eo(e,t,s,n=0){const[o,r]=ct(e.f,t,s);return o>=e.a0-n&&o<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function Ht(e,t,s,n,o){return[B(e,t,n),B(e,s,n),B(e,s,o),B(e,t,o)]}function gc(e,t){const s=[];for(let n=0;n+1<e.pts.length;n++){const o=e.pts[n],r=e.pts[n+1],a=r[0]-o[0],l=r[1]-o[1],f=Math.hypot(a,l),c=a/f,i=l/f,h=-i*t,d=c*t,p=.02;if(s.push([[o[0]-c*p+h,o[1]-i*p+d],[r[0]+c*p+h,r[1]+i*p+d],[r[0]+c*p-h,r[1]+i*p-d],[o[0]-c*p-h,o[1]-i*p-d]]),n>0){const u=[];for(let m=0;m<16;m++){const x=m/16*Math.PI*2;u.push([o[0]+Math.cos(x)*t,o[1]+Math.sin(x)*t])}s.push(u)}}return s}function po(e,t,s,n){const o=t.map(([r,a,l])=>[r,n??a-s,l]);if(o.some((r,a)=>!(r[1]<t[a][1])))throw Error("Slab needs positive thickness");e.quad(...t),e.quad(o[3],o[2],o[1],o[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(o[r],o[a],t[a],t[r])}}function ja(e,t){if(t.length<2)throw Error("Sweep needs at least two sections");const s=t.length-1;for(let h=1;h<=s;h++){const d=t[h-1],p=t[h];for(let u=0;u<4;u++){const m=(u+1)%4;e.quad(d[u],d[m],p[m],p[u])}}const[n,o,r,a]=t[0];e.quad(a,r,o,n);const[l,f,c,i]=t[s];e.quad(l,f,c,i)}function p1(e,t){ja(e,t.map(({left:s,right:n,base:o,top:r})=>{if(!(r>o)||s[0]===n[0]&&s[1]===n[1])throw Error("Wall needs positive height and width");return[[s[0],o,s[1]],[s[0],r,s[1]],[n[0],r,n[1]],[n[0],o,n[1]]]}))}function In(e,t,s,n,o,r=[]){if(!(n>s))throw Error("Wall needs positive thickness");const a=[o,...r].map((h,d)=>{const p=h[0],u=h.at(-1);u&&p[0]===u[0]&&p[1]===u[1]&&(h=h.slice(0,-1));const m=Ea(h);if(!m)throw Error("Empty wall contour");return m>0==(d===0)?h:[...h].reverse()}),l=([h,d],p)=>{const[u,m]=B(t,h,p);return[u,d,m]},f=a.map(h=>h.map(([d,p])=>new A0(d,p))),c=$a.triangulateShape(f[0],f.slice(1)),i=a.flat();for(const h of[-1,1]){const d=e.vertexCount,p=[t.cx*h,0,t.cz*h];for(const u of i)e.vertex(l(u,h<0?s:n),p,...u);for(const[u,m,x]of c)h>0?e.tri(d+u,d+m,d+x):e.tri(d+u,d+x,d+m)}for(const h of a)h.forEach((d,p)=>{const u=h[(p+1)%h.length];e.quad(l(d,s),l(u,s),l(u,n),l(d,n))})}const wc=()=>Wt({key:"eva-mat",surface:`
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
}`}),xc=()=>Wt({key:"eva-cover",surface:`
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
}`});function Z1(e,t,s){const n=Fe(2708),o=e(Wt({key:"eva-leaf",params:{side:Mo},translucency:!0,surface:`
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
}`})),r=e(t.bark),a=new R(0,1,0),l=y=>y.toArray();function f(y,T,W,Q=W*.65){Q=Math.max(Q,.0035);const ee=T.clone().sub(y).normalize(),$=ee.clone().cross(Math.abs(ee.y)>.96?new R(1,0,0):a).normalize(),L=ee.clone().cross($),me=W>.036?8:3;let Me=y.clone().addScaledVector($,W),ge=T.clone().addScaledVector($,Q);for(let U=1;U<=me;U++){const K=Math.PI*2*U/me,re=$.clone().multiplyScalar(Math.cos(K)).addScaledVector(L,Math.sin(K)),fe=y.clone().addScaledVector(re,W),Je=T.clone().addScaledVector(re,Q);r.quad(l(Me),l(fe),l(Je),l(ge)),W>.024&&(r.quad(l(y),l(fe),l(fe),l(Me)),r.quad(l(T),l(ge),l(ge),l(Je))),Me=fe,ge=Je}}function c(y,T,W,Q,ee,$=0,L=n,me=1){if(W<.001)return;const Me=Math.cos(T),ge=Math.sin(T),U=y.clone().add(new R(Me*W,Q,ge*W*me)),K=y.clone().lerp(U,.49);K.y+=W*.21,o.seed=$+L();for(const re of[-1,1]){const fe=K.clone().add(new R(ge*ee*re,-ee*.38,-Me*ee*re*me)),Je=y.clone().lerp(U,.81).add(new R(ge*ee*re*.66,W*.08,-Me*ee*re*me*.66));o.quadUV(l(y),l(fe),l(Je),l(U),[.5,0],[.5+re*.5,.48],[.5+re*.33,.81],[.5,1])}}function i(y,T,W,Q=0,ee=1){const $=n()*6;for(let L=0;L<W;L++){const me=T*(.51+.6*n());c(y,$+L*2.4,me,me*(n()*1.9-.96),me*(Q?.43:.24),Q,n,ee)}}function h(y,T,W,Q,ee=0){const $=r.idx.length,L=o.idx.length;for(let me=0;me<Q*(.55+s*.45);me++){const Me=me*2.4,ge=W*Math.sqrt(n()),U=y.clone().add(new R(Math.cos(Me)*ge,T*(.5+n()*.51),Math.sin(Me)*ge));f(y,U,.009,.003);for(let K=1;K<=3;K++)i(y.clone().lerp(U,K/3),.089+W*.13,6);ee&&n()<.23&&i(U,.048,7,ee)}y.x>$s-W-.12&&y.x<No[1]+W+.12&&y.z>1&&(r.idx.length=$,o.idx.length=L)}for(const[y,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let W=y;W<T;W+=.14)h(new R(W,r0(W)+.05,1.31),.35+n()*.059,.137,9);for(let W=y+.51;W<T;W+=1.26+n()*.75)h(new R(W,r0(W)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let W=y;W<T;W+=.26)h(new R(W,y>32?.66:r0(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function d(y,T,W,Q,ee){const $=y.clone().add(new R(Math.cos(T)*W,W*(.31+n()),Math.sin(T)*W));if(y.x<22?(Q===3&&($.y+=.76*W),$.z=Math.max(-1.24,Math.min($.y<2.98?-.99:.72,$.z))):$.z=Math.max(-3.19,Math.min(-2.28,$.z)),ee>.035){const L=y.clone().lerp($,.43);L.y-=.09*W,L.x+=.11*W*Math.sin(T),f(y,L,ee,ee*.83),f(L,$,ee*.83,ee*.64)}else f(y,$,ee,ee*.64);if(Q)for(let L=0;L<3;L++)d($,T+L*2.1+n(),W*.66,Q-1,ee*.56);else{const L=y.x<22?.315:.263;for(let me=0;me<4;me++)i(y.clone().lerp($,.25*(me+1)),L,9)}}const p=new R(31.47,.82,-3.05),u=e(t.pot);for(let y=0;y<20;y++){const T=(W,Q,ee)=>[p.x+Math.cos(W*Math.PI/10)*Q,ee,p.z+Math.sin(W*Math.PI/10)*Q];u.quad(T(y,.18,.82),T(y,.265,1.24),T(y+1,.265,1.24),T(y+1,.18,.82)),u.quad(T(y,.27,1.19),T(y,.27,1.26),T(y+1,.27,1.26),T(y+1,.27,1.19)),e(t.soil).quad(T(y,0,1.24),T(y+1,.27,1.24),T(y+1,.27,1.24),T(y,.27,1.24))}const m=new R(31.31,2.14,-2.91);f(p,m,.042);for(let y=0;y<8;y++)d(m,y*2.4,.23+.03*y,1,.018);h(new R(31.47,1.21,-3.05),.32,.21,14);const x=new R(17.34,.87,-1.31),z=new R(17.04,2.73,-1.03),w=new R(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(z,.22),.099],[z,.078]];for(let y=0;y<12;y++){let T=function(W,Q){const[ee,$]=g[W],L=Q*Math.PI/6;return l(ee.clone().add(new R(Math.cos(L)*$,0,Math.sin(L)*$)))};for(let W=1;W<g.length;W++)r.quad(T(W-1,y),T(W,y),T(W,y+1),T(W-1,y+1));r.quad(l(z),T(4,y+1),T(4,y+1),T(4,y))}for(const y of[-1,1]){const T=w.clone().lerp(z,y<0?.39:.68),W=T.clone().add(new R(y*.24,.32,.055)),Q=W.clone().add(new R(y*.46,.43,.19));f(T,W,.069,.054),f(W,Q,.057,.039),d(Q,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)d(z,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)d(z,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const T=new R(8.97+n()*.77,.83,-2.98+n()*.5),W=T.clone().add(new R(n()*.48-.24,1.1+n(),n()*.54-.27));f(T,W,.094,.063);for(let Q=0;Q<9;Q++){const ee=.5+y*.82+Q*Math.PI+.24*n(),$=W.clone().add(new R(Math.cos(ee)*n()*.83,.32+n()*.76,Math.sin(ee)*n()*.87));f(W,$,.03,.015);const L=.29+n()*.73,me=.53+n()*.91,Me=.213+n()*.14;o.seed=.18+n()*.77;const ge=Math.cos(ee),U=Math.sin(ee);for(const K of[-1,1]){let re=$,fe=$.clone().add(new R(U*.005*K,0,-ge*.005*K));for(let Je=1;Je<=9;Je++){const ut=Je/9,qt=Me*Math.pow(Math.sin(Math.PI*ut),.56),Lt=.24*Math.sin(ut*Math.PI),Zt=$.clone().add(new R(ge*L*ut,me*ut+Lt,U*L*ut)),e0=Zt.clone().add(new R(U*qt*K,-qt*(.35+.27*Math.sin(ut*11+y)),-ge*qt*K)),t0=(Je-1)/9;if(Je===1||Je===9||(Q+3*y+Je*2+K)%13!==0)o.quadUV(l(re),l(Zt),l(e0),l(fe),[.5,t0],[.5,ut],[.5+.5*K,ut],[.5+.5*K,t0]);else{const Qt=fe.clone().lerp(e0,.8);o.quadUV(l(re),l(Zt),l(Qt),l(fe),[.5,t0],[.5,ut],[.5+.5*K,ut],[.5+.5*K,t0])}re=Zt,fe=e0}}}}const k=Fe(2706);function A(y){let T=y;const W=3+Math.floor(k()*5);for(let Q=0;Q<W;Q++){const ee=T.clone().add(new R(k()*.13-.065,-.108,-.027));f(T,ee,.008,.006);for(let $=0;$<6;$++){const L=.086+k()*.105;c(ee,$*2.4+Q,L,L*(k()-.72),L*.32,0,k)}T=ee}}function P(y,T,W,Q,ee=1){const $=(me,Me,ge,U=0)=>i(me,Me,ge,U,ee),L=y.clone().lerp(T,.68);y.x>33&&L.set(34.25,2.98,-2.12),L.x-=.16,f(y,L,.032),f(L,T,.024);for(let me=0;me<6;me++){const Me=.28+.12*me,ge=y.clone().lerp(L,Me),U=me%2?1:-1,K=ge.clone().add(new R((.09+n()*.21)*U,.21+n()*.19,(y.z>0?-.06:.06)*ee));for(let re=1;re<=3;re++){const fe=ge.clone().lerp(K,re/4),Je=fe.clone().add(new R(U*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*ee));f(fe,Je,.005,.002),$(Je,.165,6),Q&&me>2&&n()<.42&&$(Je,.065,6,Q)}f(ge,K,.009),$(K,.177,9),$(ge,.126,6)}for(const me of[-1,1]){let Me=T;for(let ge=1;ge<=12;ge++){const U=T.clone().addScaledVector(W,ge*me/12);U.y+=.13*Math.sin(ge*.75)+.16*Math.sin(ge*.49+y.x)-.095*n(),f(Me,U,.014),U.z>3&&U.x>7.45&&U.x<14.2&&ge%2===0&&A(U);for(let K=0;K<6;K++){const re=U.clone().add(new R(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*ee));f(U,re,.004),$(re,.194,8),$(U.clone().lerp(re,.49),.154,5),Q&&n()<.71&&$(re,.099,9,Q)}Me=U}}}for(const[y,T,W]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new R(y,r0(y),T),new R(y,r0(y)+2.06,T-.04),new R(y===16.63?1.34:y===22?1.02:1.81,0,0),W);P(new R(27.6,.94,.94),new R(27.6,2.78,.935),new R(.78,0,0),1,.165),P(new R(28.87,.86,-1.22),new R(28.68,3.68,-1.19),new R(1.49,0,0),1),P(new R(33.73,.66,-2.05),new R(34.33,3.38,-.89),new R(0,0,1.32),1),P(new R(11.27,.77,-5.43),new R(11.24,2.67,-4.58),new R(0,0,1.68),1),P(new R(24.05,.63,1.69),new R(24.09,2.74,2.16),new R(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const T=new R(y,.68,-2.03);for(let W=0;W<13;W++)c(T,W*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const T=new R(y,r0(16.3)+.295,-1.13);for(let W=0;W<9;W++)c(T,W*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const T=new R(y,.65,4.1);f(T,T.clone().addScaledVector(a,2.54),.048);for(let W=0;W<10;W++)h(T.clone().addScaledVector(a,.236*W),.36,W>7?.12:.23,13)}const S=new R(17.86,3.17,3.82);f(new R(18,.65,3.82),S,.103,.082);for(let y=0;y<14;y++){const T=y*2.4,W=Math.cos(T),Q=Math.sin(T);let ee=S;for(let $=1;$<=17;$++){const L=$/17,me=S.clone().add(new R(W*L*1.43,2.37*L-(1.1+y*.128)*L*L,Q*L*1.43));f(ee,me,.013*(1-L*.8));for(const Me of[-1,1])c(me,T+Me*1.24,.38*Math.sin(Math.PI*L)+.04,-.215*L,.032);ee=me}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new R(y,r0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)h(new R(y,r0(y)+.05,1.47+T*.125),.25+n()*.13,.092,7)}const bc=`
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
`,[yc,ba]=Vs,Mc=`
  vec2 offsetMP=wp.xz-vec2(${je(Xo.ox)},${je(Xo.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${je(Xo.ax)},${je(Xo.az)})),
               dot(offsetMP,vec2(${je(Xo.cx)},${je(Xo.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${je(Ls.paving.along[0])} && mp.x<${je(Vs[0].a)} &&
       mp.y>=${je(Ls.paving.across[0])} && mp.y<=${je(Ls.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Vs.map(({a:e,b:t,l:s,r:n,t:o,s:r})=>`
    if(mp.x>=${je(e)} && mp.x<${je(t)}) bounds=mix(vec2(${je(s)},${je(o)}),vec2(${je(n)},${je(r)}),(mp.x-${je(e)})/${je(t-e)});`).join("")}
    bool apron=mp.x>=${je(an.along[0])} && mp.x<${je(an.along[1])} && mp.y<${je(an.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${je(zn.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${je(ba.a)} && mp.x<${je(ba.b)})
        right=mix(${je(yc.s)},right,smoothstep(${je(ba.a)},${je(ba.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${je(zn.columns)}*pitch/(right-bounds.x),mp.x-${je(Vs[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,zc=new X0(He.ox,He.oz,He.ax,He.az),K1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function m1(e=new ot(1,1,1),t="stucco"){return Wt({key:t,uniforms:{uTint:{value:e},uWalkF:{value:zc},uStains:St.uStains},surface:K1+`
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
}`})}const J1=`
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
`;function Sc(){const{risers:e,stepAcross:t}=F0.level;return Wt({key:"painted",surface:K1+J1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${je(st.ax)},${je(st.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${je(st.ox)},${je(st.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${je(Y0[0])} : (course < 1.5 ? ${je(Y0[1])} : ${je(Y0[2])});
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
  vec2 axis = vec2(${je(He.ax)},${je(He.az)});
  vec2 rel = wp.xz - vec2(${je(He.ox)},${je(He.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${je(e[1]-e[0])};
  float rise = ${je(Xe/e.length)};
  float indexStep = floor((along - ${je(e[0])}) / pitch + .5);
  float lip = along - (${je(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${je(e.length)}
      && across > ${je(t[0])} && across < ${je(t[1])}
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
}`})}const Q1=`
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
`;function kc(e){return Wt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:$1()}},surface:Q1+G1+Qr+`
uniform vec4 uLaneA[${b0.segments}]; uniform vec4 uLaneB[${b0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${b0.rectangles}]; uniform vec4 uRectB[${b0.rectangles}]; uniform vec4 uRectC[${b0.rectangles}];
uniform vec4 uMatA[${b0.mats}];
${U1}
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
  for (int i = 0; i < ${b0.segments}; i++) {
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
  for (int i = 0; i < ${b0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${je(He.ox)},${je(He.oz)})) < 0.01;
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
    kind=eva.x<${je(Xt.ramp.end)} && eva.y>=${je(Xt.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${je(Xt.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${je(so.miguelInset)};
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
    float pitch = upperEva ? ${je(Xt.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${je(so.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${je(so.aggregate)} : 0.115;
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
  for (int i = 0; i < ${b0.mats}; i++) {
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
}`})}function Pc(e="terracotta"){const t=f0.steps.map(({front:s,back:n,width:o,top:r})=>`vec4(${[s,n,o,r].map(je).join(",")})`);return Wt({key:e,surface:Q1+`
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
    vec2 d = wp.xz-vec2(${f0.origin.map(je).join(",")});
    vec2 along = vec2(${f0.along.map(je).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${je(f0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${t[0]} : (course<2.5 ? ${t[1]} : ${t[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${je(f0.tile)}+.5);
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
}`})}function Ac(){return Wt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Tc(){return Wt({key:"roof",surface:`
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
}`})}function ya(e=new ot(.28,.14,.07),t="timber"){return Wt({key:t,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${je(Xe+So)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function En(e,t){return Wt({key:t,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Dc(){return Wt({key:"glass",physical:!0,surface:`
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
}`})}function Ic(){const e=Wt({key:"awning",surface:`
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
}`});return e.side=Mo,e}function fn(e="leaves",t=.55){const s=Wt({key:e,translucency:!0,uniforms:{uLeafRough:{value:t}},vertexBegin:`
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
}`});return s.side=Mo,s}function Ra(e=new ot(.2,.15,.11),t="bark"){return Wt({key:t,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  ${t==="cervantes-trained-bark"?`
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
}`})}function Ec(){return Wt({key:"pot",surface:`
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
}`})}function La(e=null,t=new ot(.78,.78,.74),s="ceramic"){return Wt({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:t}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function qc(){return Wt({key:"coping",surface:`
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
}`})}function Cc(){return Wt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Gc(){return Wt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function _c(){return Wt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Wc({centre:e,depths:t,steps:s}){return Wt({key:"water",uniforms:{uBasin:{value:new X0(...e,...t)},uFlight:{value:s?new X0(...s.start,...s.forward):new X0},uBend:{value:new R(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function jc(){return Wt({key:"pooltile",physical:!0,surface:`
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
}`})}function v1(e=6){return Wt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Rc(){const e=Wt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Mo,e}function As(e,t){return Wt({key:t,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Lc(){return Wt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${je(He.ox)},${je(He.oz)});
  vec2 axis = vec2(${je(He.ax)},${je(He.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${je(Bs.find(e=>e.side>0).bays[1])}
                          : ${je(Bs.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${je(it+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${je(Xe+So+.019)}) < .002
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
}`})}function Fc(){return Wt({key:"soilmound",surface:`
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
}`})}function Vc(e,t,s){const n=e.painted,o=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(o,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),ja(t(n),Array.from({length:25},(i,h)=>{const d=-5.22+h*.052,p=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,p,d],[11.36,p,d],[11.36,2.69,d]]}));for(let i=0;i<12;i++){const h=-5.074+i*.079;s(r,11.51,11.55,h,h+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){s(n,11.65,11.78,i-.63,i+.63,4,5.92),s(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let h=0;h<24;h++)s(r,11.592,11.633,i-.48,i+.48,4.11+h*.066,4.161+h*.066);s(n,11.55,11.79,i-.66,i+.66,5.73,5.85)}function a(i,h,d,p,u,m,x){const z=i-d/2,w=i+d/2,g=(P,S,y,T,W,Q,ee)=>s(P,S,y,h+(m>0?T:-W),h+(m>0?W:-T),p+Q,p+ee),k=x==="gate";k||g(e.glass,z,w,0,.035,0,u);for(const P of[z-.06,w])g(n,P,P+.06,-.012,k?.11:.122,-.04,u+.065);if(g(n,z-.09,w+.09,0,.11,u,u+.085),g(e.terracotta,z-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let P=z;P<=w;P+=.106)g(o,P,P+.016,.118,.134,0,u);for(const P of[0,.19,u*.53,u-.18,u-.025])g(o,z,w,.104,.126,P,P+.024);for(const P of[z,w-.032])g(o,P,P+.032,.035,.14,0,u);g(r,i-.024,i+.024,.034,.06,0,u);return}const A=Math.ceil(d/.088);for(let P=0;P<A;P++){const S=z+P*d/A;g(P%5===1?e.timberBench:r,S,S+d/A-.003,.034,.063,.01,u)}for(const P of[z,i-.024,w-.048])g(r,P,P+.048,.06,.081,0,u);if(k){for(const P of[.01,u-.13])g(r,z,w,.064,.085,P,P+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let P=.07;P<u-.06;P+=.06)g(r,z+.04,w-.04,.061,.09,P,P+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,h,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(i,h,d,1.58,1.55,1,"grille");for(const[i,h,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(i,h,d,4.19,1.56,1,"shutter");for(const[i,h]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(i,h,1.38,4.05,1.63,-1,"shutter");for(const[i,h,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(n,i,h,d-.22,d+.108,6.18,6.36),s(n,i,h,d-.16,d+.045,6.36,6.47);s(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])s(r,i,i+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const h=i<31;s(n,h?i-.03:32,h?29.68:32.18,-1.9,-1.635,.32,1.15),s(n,h?i:32,h?29.68:i+.17,-1.86,-1.67,1.15,3.2),s(n,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ja(t(n),Array.from({length:43},(i,h)=>{const d=Math.cos(Math.PI*(1-h/42)),p=30.845+1.155*d,u=3.12-.63*(1-Math.sqrt(1-d*d));return[[p,u,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,u,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(n,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])s(n,i,i+.06,.875,1.035,.42,.998);for(const[i,h]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(n,i,h,.947,1.08,.41,.91),s(n,i,h,.932,1.08,.91,.938);s(n,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(o,31.95,32.02,-1.88,-1.21,2.95,3.006),s(o,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(o,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const h of[-1.44,-1.226])s(o,i,i+.02,h,h+.02,2.58,2.89);const l=En(new ot(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const f=xc();f.name="cast-lid";const c=t(f);for(let i=0;i<48;i++){let h=function(u,m){const x=29.99+Math.cos(u)*.192;return[x,r0(x)+m,-.63+Math.sin(u)*.192]};const d=i*Math.PI/24,p=(i+1)*Math.PI/24;for(const u of[1,-1]){const m=u>0?.004:-.01,x=[0,u,0],z=c.vertex([29.99,r0(29.99)+m,-.63],x,0,0),w=g=>c.vertex(h(g,m),x,.192*Math.cos(g),.192*Math.sin(g));c.tri(z,w(u>0?p:d),w(u>0?d:p))}c.quad(h(d,-.01),h(d,.004),h(p,.004),h(p,-.01))}for(const[i,h,d]of[[0,9.79,-1.06],[0,$s,1.06],[No[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=i;p<h;p+=.54){const u=Math.min(h,p+.54);s(n,p,u,d-.06,d+.06,.21,r0(p)+.114),s(n,p,u,d-.049,d+.049,r0(p)+.112,r0(p)+.124)}for(const i of[.45,26.08]){const h=r0(i);for(let d=0;d<57;d++)s(l,i-.055,i+.055,-1+d*.035,-.982+d*.035,h-.004,h+.007);for(const d of[i-.066,i+.055])s(l,d,d+.011,-1,1,h-.008,h+.008)}for(const[i,h,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=r0(i)+(i<4?.075:.007);s(l,i-d/2,i+d/2,h-d*.42,h+d*.42,p-.03,p),s(l,i-d*.46,i+d*.46,h-d*.38,h+d*.38,p,p+.004);for(let u=-5;u<=5;u++){const m=i+u*d*.075;s(l,m-.004,m+.004,h-d*.34,h+d*.34,p+.004,p+.006)}}for(const[i,h]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=r0(i),p=i===1.8?2.83:.61;if(s(e.ironGreen,i-.065,i+.065,h-.065,h+.065,d,d+p),s(e.lanternPane,i-.11,i+.11,h-.11,h+.11,d+p-.16,d+p+.042),s(o,i-.133,i+.133,h-.133,h+.133,d+p+.04,d+p+.086),p>1){for(let u=0;u<9;u++){const m=.18-.017*u;s(o,i-m,i+m,h-m,h+m,d+p+.086+u*.02,d+p+.106+u*.02)}s(e.steel,i-.16,i+.16,h-.02,h+.086,d+2.28,d+2.39)}}}const er=()=>Wt({key:"eva-pressed-clay",surface:Jr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${je(Xt.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${je(Xt.face.porch)};
  bool tread=face==${je(Xt.face.tread)};
  float approach=smoothstep(${je(Xt.blendStart)},${je(Xt.end)},uv.x);
  float pitch=(porch||tread)?${je(Xt.porch.pitch)}:${je(Xt.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${je(Xt.porch.halfJoint)}:mix(${je(Xt.clay.halfJoint)},${je(Xt.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${je(Xt.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),tr=()=>Wt({key:"eva-lime",surface:`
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
}`}),or=()=>Wt({key:"eva-earth",surface:`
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
}`});function Nc(e,t=1,s=!0){const n=new co;n.name="W2",n.position.set(I0.ox,0,I0.oz),n.rotation.y=Math.atan2(-I0.az,I0.ax);const o=er(),r=tr(),a=or(),l=new Map;function f(S){return l.has(S)||l.set(S,new Pt),l.get(S)}function c(S,y,T,W,Q,ee,$){f(S).box(y,ee,W,T,$,Q)}function i(S,y,T,W,Q,ee=0,$=!1){const L=[y,...Qs.filter(Me=>Me>y&&Me<T),T];function me(Me,ge){return[Me,r0(Me)+ee,ge+($?no(Me):0)]}for(let Me=1;Me<L.length;Me++){const ge=L[Me-1],U=L[Me];f(S).quadUV(me(ge,W),me(ge,Q),me(U,Q),me(U,W),[ge,W],[ge,Q],[U,Q],[U,W])}}let h=0;for(const S of Xt.drains)i(o,h,S-Xt.drainHalfWidth,-1,1),i(e.ironBlack,S-Xt.drainHalfWidth,S+Xt.drainHalfWidth,-1,1),h=S+Xt.drainHalfWidth;i(o,h,k0,-1,1,0,!0);const d=S=>{const[y,T]=ct(I0,...B(io,Xt.ramp.end,-S));return[y,.5,T]};f(o).quadUV([k0,r0(k0),no(k0)-1],[k0,r0(k0),no(k0)+1],d(1.05),d(-1.05),[k0,-1],[k0,1],[k0+Xt.gate-Xt.ramp.end,1.05],[k0+Xt.gate-Xt.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[S,y,T]of[[0,$s,3.6],[No[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(a,S,y,1,T,.06);for(const[S,y,T]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(o,S,y,1,T);for(const W of[S-.11,y])c(r,W,W+.11,1.1,T,.25,r0(W)+.115)}i(o,20.78,23.61,-1.5,-1),i(o,11.45,16.3,-1.82,-1),i(o,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,r0(9.9)+.12),i(a,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(o,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function p(S,y,T,W,Q=2){c(r,S,y,T,W,0,r0((S+y)/2)+Q)}p(2.9,3.12,3.6,10.1);for(const S of[6.5,10.84,15.19])p(S,S+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[S,y]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,S,y,-1.5,-1,0,r0(S)+.29);const W=r0(S)+.29;c(a,S+.066,y-.066,-1.5+.01,-1.078,W,W+.022),c(r,S,y,-1.078,-.992,W,W+.067);for(const Q of[S,y-.066])c(r,Q,Q+.066,-1.5,-1.078,W,W+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(S,y,T,W,Q,ee,$=Xt.face.tread){const L=f(e.terracotta),me=[[S,ee,T],[S,ee,W],[y,ee,W],[y,ee,T]],Me=me.map(([U,,K])=>[U,Q,K]);L.quad(Me[3],Me[2],Me[1],Me[0]);for(let U=0;U<4;U++){const K=(U+1)%4;L.quad(Me[U],Me[K],me[K],me[U])}const ge=f(o);ge.seed=$,ge.quadUV([S,ee,T],[S,ee,W],[y,ee,W],[y,ee,T],[S,T],[S,W],[y,W],[y,T]),ge.seed=Xt.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,Xt.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const m=(S,y)=>[S,r0(S)+y,no(S)-1],x=(S,y)=>[[30.82,y,-1.8],m(30.82,S),m(32,S),[32,y,-1.8]];po(f(e.painted),x(0,.805),0,.32);const z=wc();z.name="porch-mat",po(f(z),x(.015,.82),.015);for(const[S,y,T]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const W=(ee,$)=>[ee,r0(ee),$],Q=ee=>no(ee)-1;f(o).quadUV(W(S,T),W(S,Q(S)),W(y,Q(y)),W(y,T),[S,T-no(S)],[S,-1],[y,-1],[y,T-no(y)])}function w(S,y,T,W,Q,ee){const $=(L,me)=>[L,r0(L)+Q,me];po(f(ee),[$(S,W),$(S,no(S)-1-T),$(y,no(y)-1-T),$(y,W)],0,.25)}const g=34.18,k=(S,y)=>[S,r0(S)+.19,y];w(32.08,g-.08,0,-2.27,.17,r),po(f(a),[k(32.08,-2.27),k(32.08,no(32.08)-1.081),k(g-.08,no(g-.08)-1.081),k(g-.08,-2.27)],.02);for(const S of[32,g-.08])w(S,S+.08,0,-2.27,.24,r);const A=(S,y)=>[S,r0(S)+.24,no(S)-1-y];po(f(r),[A(32.08,.081),A(32.08,0),A(g-.08,0),A(g-.08,.081)],.07),w(g,k0,0,-1.96,.17,r),p(34.18,k0,-2.32,-1.91,2.27);const P=k0-32.94;f(r).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),i(o,29.5,k0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ja(f(e.painted),Array.from({length:31},(S,y)=>{const T=24.82+y*.047,W=2.91-.31*(T-25.5)**2;return[[T,2.66,.98],[T,W,.98],[T,W,1.32],[T,2.66,1.32]]}));for(const S of[24.9,26.02])c(r,S,S+.11,.986,1.31,.32,2.69);for(const[S,y]of[[24.24,24.9],[26.13,28.42]])c(r,S,y,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Vc(e,f,c),s&&Z1(f,e,t);for(const[S,y]of l){const T=new Et(y.build(),S);T.name=S===o?"W2-clay":S===r?"W2-lime":S===a?"W2-earth":"W2-"+(Object.keys(e).find(W=>e[W]===S)??(S.name||"leaves")),T.castShadow=T.receiveShadow=!0,n.add(T)}return n}function Uc(e,t){const s=new co;s.name="W2-planting",s.position.set(I0.ox,0,I0.oz),s.rotation.y=Math.atan2(-I0.az,I0.ax);const n=new Map;Z1(a=>(n.has(a)||n.set(a,new Pt),n.get(a)),e,t);const o=new Set(Object.values(e)),r=Array.from(n,([a,l])=>{const f=new Et(l.build(),a);return f.name="W2-"+(Object.keys(e).find(c=>e[c]===a)??"leaves"),f.castShadow=f.receiveShadow=!0,s.add(f),f});return n.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const a of r)a.geometry.dispose(),o.has(a.material)||a.material.dispose()},s}function dn(e,t,s,n,o,r=o*.86){const[a,l]=B(t,s,n);return{id:e,x:a,z:l,angle:Math.atan2(t.az,t.ax),along:o,across:r}}const{along:Ma,across:za}=F0.pebbleMat,sr={id:"B0",lanes:uo,rectangles:H0,mats:[dn("walkway",He,(Ma[0]+Ma[1])/2,(za[0]+za[1])/2,(Ma[1]-Ma[0])/2,(za[1]-za[0])/2),dn("inner",g0,4.85,0,.76),dn("miguel",z0,4.9,0,.8)]};function un(e){return{value:new X0(e.ox,e.oz,e.ax,e.az)}}function $c(e){const t=Li(e);return{...t.uniforms,uElenaGrid:t.segment("B0","elena-north",0),uCervantesRise:t.segment("B0","cervantes",2),uEva:un(io),uSouth:un(D0),uGateway:un(Ft),uDeck:{value:new X0(It.x0,It.x1,It.z0,It.z1)}}}function gs(e,t){const s=e.map(o=>o[0]),n=e.map(o=>o[1]);return{x0:Math.min(...s)-t,x1:Math.max(...s)+t,z0:Math.min(...n)-t,z1:Math.max(...n)+t}}function ar(e){return gs(e.flatMap(({x0:t,x1:s,z0:n,z1:o})=>[[t,n],[s,o]]),0)}const Oo={cervantes:Nn(0),west:Z0(2,0),eva:Eo(0),east:Eo(k0),south:Lo(0,0),alberto:Z0(_s,0)},zs=[{id:"B0",bounds:ea,joins:["cervantes","east","south","alberto"],surface:sr},{id:"E1",bounds:gs([Oo.alberto,Z0(Ya,0)],6),joins:["alberto"]},{id:"W1",bounds:gs([Oo.west,Oo.cervantes,Z0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:gs([Ms(-2,-2),Ms(-2,10.5),Ms(53,-2),Ms(53,10.5),Oo.west,Oo.eva],3),joins:["west","eva"]},{id:"W2",bounds:gs([Oo.eva,Oo.east],4),joins:["eva","east"]},{id:"MP2",bounds:gs(Vs.flatMap(({a:e,b:t,l:s,r:n,t:o,s:r})=>[Lo(e,s),Lo(e,o),Lo(t,n),Lo(t,r)]),4),joins:["south"]}],oa=ar(zs.map(e=>e.bounds)),Bc={x0:-245,x1:-75,z0:-35,z1:135},nr=ar([Bc,vi,gs([[oa.x0,oa.z0],[oa.x1,oa.z1]],12)]),Hc=zs.flatMap(e=>e.surface?[e.surface]:[]);function Oc(e,t,s){const n=[{id:"W1",build:()=>oc(t,s)},{id:"W2",build:()=>Uc(t,s)}],o=new Set(zs.map(a=>a.id));if(o.size!==zs.length)throw Error("Duplicate section ID");for(const[a,[l,f]]of Object.entries(Oo)){const c=zs.filter(i=>i.joins.includes(a));if(c.length!==2||c.some(({bounds:i})=>l<i.x0||l>i.x1||f<i.z0||f>i.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:l})=>{if(!o.delete(a))throw Error("Unknown or duplicate garden "+a);const f=zs.find(d=>d.id===a).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function h(d,p,u){const m=Math.hypot(Math.max(0,f.x0-d,d-f.x1),Math.max(0,f.z0-p,p-f.z1));if(!c&&m<=26)c=l(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&m>(u?26:32))i();else return!1;return!0}return{update:h,release:i}});return{update(a,l,f=!1){let c=!1;for(const i of r)i.update(a,l,f)&&(c=!0);return c},dispose(){for(const a of r)a.release()}}}function Yc(){const e=Kn.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const t=`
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
float getShadowOrig(`;Kn.shadowmap_pars_fragment=e.replace("float getShadow(",t)}function Xc(e,t,s,n){const o=n??oa,r=n??nr,a=new R((o.x0+o.x1)/2,2,(o.z0+o.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const l=a.clone().addScaledVector(t,200);e.position.copy(l),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(l),f.lookAt(a),f.updateMatrixWorld(!0);const c=f.matrixWorldInverse.copy(f.matrixWorld).invert(),i=n?[n]:zs.map(T=>T.bounds);let h=1/0,d=-1/0,p=1/0,u=-1/0;const m=new R;for(const T of i)for(const W of[T.x0-3,T.x1+3])for(const Q of[T.z0-3,T.z1+3])for(const ee of[n?-4:-.5,8])m.set(W,ee,Q).applyMatrix4(c),h=Math.min(h,m.x),d=Math.max(d,m.x),p=Math.min(p,m.y),u=Math.max(u,m.y);let x=1/0,z=-1/0;for(const T of[r.x0,r.x1])for(const W of[r.z0,r.z1])for(const Q of[n?-4:-1,14])m.set(T,Q,W).applyMatrix4(c),x=Math.min(x,-m.z),z=Math.max(z,-m.z);f.left=h,f.right=d,f.bottom=p,f.top=u,f.near=Math.max(.5,x-5),f.far=z+5,f.updateProjectionMatrix();const w=d-h,g=u-p,k=s/Math.max(w,g),A=Math.min(s,Math.max(256,Math.ceil(w*k/64)*64)),P=Math.min(s,Math.max(256,Math.ceil(g*k/64)*64));e.shadow.mapSize.set(A,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const S=f.far-f.near,y=Math.max(w,g)/s;return e.shadow.bias=-.05/S,e.shadow.normalBias=y*2.6,e.shadow.radius=1,St.uPcss.value.set(S,y,2*Math.tan(.265*Math.PI/180),14),{range:S,texelM:y}}const g1="villacana-pilot-settings-v2";class w1{constructor(t={}){qe(this,"value");qe(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(g1)??"{}")}catch{}this.value={...n1,...s,...t},this.value.quality in ys||(this.value.quality=n1.quality)}set(t,s){if(this.value[t]!==s){this.value[t]=s;try{localStorage.setItem(g1,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,t)}}on(t){this.listeners.push(t)}static defaultQuality(t){return t?"performance":"balanced"}}async function Zc(){const{scene:e}=await new gr().loadAsync(_r("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(ts.x,ts.soil-.012,ts.z),e.rotation.y=ts.turn*Math.PI/180,e.traverse(t=>{var o;if(!(t instanceof Et))return;const s=t.material,n=s.name==="banana-leaf";t.material=Wt({key:s.name,params:{side:Mo,map:s.map,alphaTest:s.alphaTest},translucency:n,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),t.castShadow=t.receiveShadow=!0,(o=s.normalMap)==null||o.dispose(),t.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const sa=29.04,Fa=[1.3,2.2,4.7,5.6,6.5,7.4];function Kc(e,t){if(e<-1.116||e>8.96||t<-1.56||t>1.57)return!1;const s=(n,o,r,a)=>{const l=Math.max(n-e,0,e-o),f=Math.max(r-t,0,t-a);return l*l+f*f<.2*.2};if(e<-.1){const n=t<0?-1:1;return s(-.916,-.885,n*.729-.016,n*.729+.016)}if(t<0)return s(.13,8.75,-1.33,-1.125);for(const n of Fa)if(s(n-.4,n+.4,.79,1.36))return!0;return!1}function Jc(e,t){const s=Math.abs(t);if(e<-.56||e>.25||s<it-.326||s>it+.53)return!1;const n=(r,a,l,f)=>{const c=Math.max(r-e,0,e-a),i=Math.max(l-s,0,s-f);return c*c+i*i<.2*.2},o=it+.3;return t<0?n(-.33,.048,it-.126,o+.028)||n(-.36,-.28,it-.05,o):n(-.317,.043,it-.123,o+.026)||n(-.329,-.317,1.622,o+.026)||n(-.332,.036,it-.097,o+.022)||n(-.344,-.332,1.622,o+.022)}const Ss=Jt(R0.lane.to,[R0.lane.to[0]-R0.lane.from[0],R0.lane.to[1]-R0.lane.from[1]]),rr=.0101,zo=.742,Qc=(e,t)=>B(Ss,-e+rr*t,t);function e2(e,t){if(Math.abs(e-Ss.ox)>2.1||Math.abs(t-Ss.oz)>2.1)return!1;const[s,n]=ct(Ss,e,t),o=-s+rr*n;return Math.abs(n)>=1.43||Math.abs(o)>=1.43?!1:o<-.705||o>.705&&Math.abs(n)>.705}function t2(e){const t=(s,n,o,r)=>{const a=r.map(([l,f])=>Qc(l,n*f));n<0&&a.reverse(),s.horizontal(a,o);for(let l=0;l<a.length;l++){const[f,c]=a[l],[i,h]=a[(l+1)%a.length];s.quad([f,-.012,c],[i,-.012,h],[i,o,h],[f,o,c])}};for(const s of[1,-1]){const n=s>0,o=n?5.91:1.67,r=n?7.34:1.81,a=zo,l=.886,f=l-.006;t(e.painted,s,n?.5:.208,[[a,a],[o,a],[o,l],[l,l],[l,r],[a,r]]),n?t(e.coir,s,.385,[[f,f],[o,f],[o,2.09],[1.93,2.09],[1.93,r],[f,r]]):t(e.coir,s,.138,[[f,f],[o,f],[o,r],[f,r]])}}function o2(e){const[,t,s]=uo.find(l=>l.id==="cervantes").pts,n=Jt(t,[s[0]-t[0],s[1]-t[1]]),o=(l,f,c,i,h,d,p)=>{const[u,m,x,z]=Ht(n,f,c,-h,-i),w=([g,k],A)=>[g,A,k];l.quad(w(z,d),w(x,d),w(x,p),w(z,p)),l.quad(w(m,d),w(u,d),w(u,p),w(m,p)),l.horizontal([u,m,x,z],p)};o(e.stucco,.9,6,1.9,2.16,-.02,1.85),o(e.painted,.91,5.99,1.87,2.19,1.85,1.91),wo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),wo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),o(e.painted,.9,6,1.93,2.13,1.91,1.97),o(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=B(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function s2(e){const t=new Pt,s=(r,a,l,f,c,i)=>{const[h,d]=B(Ss,-(r+a)/2,(l+f)/2);t.obox(h,d,Ss.ax,Ss.az,a-r,f-l,c,i)};t.seed=-1,s(.768,1.205,-zo,zo,-.006,.0015),t.seed=0,s(.9,1.06,-zo,zo,.0015,.003),t.seed=1,s(.9,.914,-zo,zo,.003,.006),s(1.046,1.06,-zo,zo,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;s(.914,1.046,Math.max(-zo,a-.008),Math.min(zo,a+.008),.003,.006)}const n=Wt({key:"elena-corner-drain",surface:`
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
}`}),o=new Et(t.build(),n);o.name="elena-corner-drain",o.receiveShadow=!0,e.add(o)}function wo(e,t,s,n,o,r,a){e.horizontal(Ht(t,n,o,r,a),s,!1)}function a2(e){const{from:t,to:s}=R0.lane,n=Jt(t,[s[0]-t[0],s[1]-t[1]]),o=(P,S,y,T,W,Q,ee)=>{const[$,L]=B(n,(S+y)/2,(T+W)/2);P.obox($,L,n.ax,n.az,y-S,W-T,Q,ee)},r=(P,S,y,[T,W,Q,ee],[$,L,me,Me])=>{o(P,T,W,Q,ee,S,y),T<$&&wo(P,n,S,T,$,Q,ee),L<W&&wo(P,n,S,L,W,Q,ee),Q<me&&wo(P,n,S,$,L,Q,me),Me<ee&&wo(P,n,S,$,L,Me,ee)};o(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:l,width:f}=R0.gardenWindow,c=-1.5-f/2,i=-1.5+f/2,h=a+l;o(e.timberDark,19.675,19.715,c,i,a,h);for(let P=0;P<24;P++){const S=a+P*l/24;o(e.timberDark,19.713,19.73,c+.025,i-.025,S,S+l/24-.007),P>0&&wo(e.timberDark,n,S,19.715,19.73,c+.025,i-.025)}o(e.painted,19.66,19.84,c-.045,i+.045,a-.075,a-.021),wo(e.painted,n,a-.075,19.68,19.84,c-.045,i+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let P=0;P<=6;P++){const S=c+.02+P*(f-.04)/6;o(e.ironG,19.782,19.802,S-.009,S+.009,a,h)}for(const P of[a+.05,h-.055]){o(e.ironG,19.798,19.822,c,i,P,P+.023);for(const S of[c+.02,i-.02])o(e.ironG,19.672,19.8,S-.012,S+.012,P,P+.023)}const d=B(n,18.55,1.16),p=B(n,19.55,.819),u=p[0]-d[0],m=p[1]-d[1],x=Math.hypot(u,m);e.painted.obox((d[0]+p[0])/2,(d[1]+p[1])/2,u/x,m/x,x,.119,0,.202),o(e.painted,19.985,20.099,.826,1.11,0,.201),o(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),o(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const z=(P,S,y,T,W)=>o(P,19.78-S,19.78+S,.954-T,.954+T,y,W);z(e.ironB,.081,2.04,.081,2.066),z(e.ironB,.129,2.292,.129,2.316),z(e.ironB,.032,2.36,.032,2.431);const w=(P,S,y,T,W,Q)=>{const ee=($,L,me,Me=0)=>{const ge=$%4<2?1:-1,U=($+1)%4<2?1:-1,[K,re]=B(n,19.78+ge*L-U*Me,.954+U*L+ge*Me);return[K,me,re]};for(let $=0;$<4;$++)if(P.quad(ee($,y,S),ee($+1,y,S),ee($+1,W,T),ee($,W,T)),Q)for(const L of[$,$+1]){const me=L===$?Q:-Q,Me=ee(L,y+.002,S),ge=ee(L,y+.002,S,me),U=ee(L,W+.002,T,me),K=ee(L,W+.002,T);me>0?e.ironB.quad(Me,ge,U,K):e.ironB.quad(ge,Me,K,U)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((d[0]+p[0])/2+.15*n.cx,(d[1]+p[1])/2+.15*n.cz,u/x,m/x,x,.18,0,.174),o(e.coir,19.51,19.994,.864,1.34,0,.175),o(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=sa,k=(P,S,y,T,W,Q,ee)=>o(P,g+S,g+y,T,W,Q,ee);k(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),k(e.painted,-.565,.565,1.925,2.04,.34,1.82),k(e.painted,-.63,.63,1.57,2.02,.055,.37),wo(e.painted,n,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),k(e.terra,-.475,.475,1.805,1.95,1.365,1.404),wo(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),wo(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const P of[.46,1.14,1.98,2.39]){k(e.ironG,-.557,.557,1.606,1.629,P,P+.018);for(const S of[-.548,.548])k(e.ironG,S-.01,S+.01,1.615,1.932,P,P+.018)}const A=(P,S,y)=>{const[T,W]=B(n,g+P,S);return[T,y,W]};for(let P=0;P<11;P++){const S=(P-5)*.109,y=P%2===1,T=(Q,ee)=>{const $=y?20:1,L=(me,Me)=>{const ge=Math.PI*(4*me/$+Me/2+.25);return A(S+.013*Math.cos(ge),1.608+.013*Math.sin(ge),Q+(ee-Q)*me/$)};for(let me=0;me<$;me++)for(let Me=0;Me<4;Me++)e.ironG.quad(L(me,Me),L(me+1,Me),L(me+1,Me+1),L(me,Me+1))};if(!y){T(.4,2.409);continue}T(.4,1.526),T(1.654,2.409);const W=(Q,ee,$)=>{const L=Math.PI*Q/8;return A(S+(.045+ee)*Math.cos(L),$,1.59+(.069+ee)*Math.sin(L))};for(let Q=0;Q<16;Q++){for(const ee of[1.598,1.618]){const $=ee===1.618?Q:Q+1,L=2*Q+1-$;e.ironG.quad(W($,.008,ee),W(L,.008,ee),W(L,-.008,ee),W($,-.008,ee))}for(const ee of[-.008,.008]){const $=ee<0?Q:Q+1,L=2*Q+1-$;e.ironG.quad(W($,ee,1.618),W(L,ee,1.618),W(L,ee,1.598),W($,ee,1.598))}}}t2(e),o2(e),o(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),o(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),o(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),o(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),o(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),o(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function n2(e,t){const s=new Pt,n=(a,l,f,c,i,h)=>{const[d,p]=B(t,sa+a,(f+c)/2);s.obox(d,p,t.ax,t.az,l,c-f,i,h)};s.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){s.seed=0;for(const l of[a-.194,a+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,l,l+.052);const f=sa+a;l>1.404&&wo(s,t,l,f-.172,f+.172,1.852,1.896)}for(let l=0;l<22;l++){s.seed=1+l+(a>0?22:0);const f=1.456+.039*l+(l>=11?.052:0),c=(h,d,p)=>{const[u,m]=B(t,sa+a+h*.174,1.852+d);return[u,f+p,m]},i=(h,d,p,u)=>s.quad(c(1,h,d),c(-1,h,d),c(-1,p,u),c(1,p,u));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const o=Wt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${t.ax},${t.az});
  vec2 p = wp.xz - vec2(${t.ox},${t.oz});
  float u = dot(p,lane) - ${sa};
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
}`}),r=new Et(s.build(),o);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function r2(e,t){const{from:s,to:n}=R0.lane,o=Jt(s,[n[0]-s[0],n[1]-s[1]]);n2(e,o),s2(e);const r=(k,A,P)=>{const[S,y]=B(o,k,A);return new R(S,P,y)},a=Fe(2461),l=new Pt,f=[],c=[],i=new R(0,1,0),h=(k,A,P,S)=>{const y=A.clone().sub(k).normalize(),T=new R(-o.cx,0,-o.cz).cross(y).normalize(),W=y.clone().cross(T),Q=(L,me,Me)=>{const ge=Me*Math.PI/3;return L.clone().addScaledVector(T,me*Math.cos(ge)).addScaledVector(W,me*Math.sin(ge)).toArray()},ee=k.clone().addScaledVector(y,-P*.55),$=A.clone().addScaledVector(y,S*.55);for(let L=0;L<6;L++)l.quad(Q(ee,P,L),Q(ee,P,L+1),Q($,S,L+1),Q($,S,L))},d=(k,A)=>{h(k,A,.007,.002);for(let P=0;P<9;P++){const S=k.clone().lerp(A,.2+.1*P),y=P*2.4+a()*.5,T=new R(Math.cos(y),a()-.53,Math.sin(y)).normalize(),W=new Ro().setFromUnitVectors(i,T);W.multiply(new Ro().setFromAxisAngle(i,a()*Math.PI));const Q=.061+.047*a();f.push(new P0().compose(S,W,new R(Q,Q,Q))),c.push(new ot(.066,.147,.031).multiplyScalar(.58+a()*.83))}},p=(k,A,P)=>{const S=new fa(k),y=6*(k.length-1),T=S.getPoints(y),W=new R(-o.cx,0,-o.cz),Q=T.map((ee,$)=>{const L=S.getTangent($/y),me=W.clone().cross(L).normalize(),Me=L.clone().cross(me),ge=_t.lerp(A,P,$/y)*(1+.06*Math.cos(1.2*$));return Array.from({length:10},(U,K)=>{const re=K*Math.PI/5+.016*$,fe=ge*(1+.09*Math.cos(3*re+.13*$));return ee.clone().addScaledVector(me,fe*Math.cos(re)).addScaledVector(Me,fe*Math.sin(re)).toArray()})});for(let ee=1;ee<Q.length;ee++){const $=Q[ee-1],L=Q[ee];for(let me=0;me<10;me++)l.quad($[me],$[(me+1)%10],L[(me+1)%10],L[me])}return T},u=r(28.33,1.875,1.015),m=p([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),u,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[p([u,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),p([m[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),p([m[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),p([m[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([m[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const k of x)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.13+.14*A))],S=new R((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);d(P,P.clone().add(S).addScaledVector(new R(o.cx,0,o.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),S=r(A,P,.15),y=r(A,P,.35+a()*.09);h(S,y,.016,.011);for(let T=0;T<11;T++){const W=T*2.4+a()*.3,Q=r(A+.105*Math.cos(W),P+.15*Math.sin(W),.43+a()*.21);d(S.clone().lerp(y,.35+.065*T),Q)}}const z=new yo;z.setAttribute("position",new p0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new p0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const w=new Fn(z,t.leaves,f.length);f.forEach((k,A)=>{w.setMatrixAt(A,k),w.setColorAt(A,c[A])});const g=new Et(l.build(),t.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const k of[g,w])k.castShadow=k.receiveShadow=!0,e.add(k)}function i2(e,t){const s=Fe(2446),n=t(e.bark),o=t(Wt({key:"e1-garden",params:{side:Mo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Bn(s,.65,(d,p,u,m,x)=>u0(n,d,p,u,m,x),(d,p,u,m,x,z,w)=>{const g=new R(-Math.sin(p),0,Math.cos(p)).multiplyScalar(m*.5),k=d.clone().add(new R(Math.cos(p)*u,x-z,Math.sin(p)*u)),A=d.clone().lerp(k,.48);A.y+=z*.26,o.seed=w,o.quad(j0(d),j0(A.clone().add(g)),j0(k),j0(A.sub(g)))}),{pollardedTree:a,floweringShrub:l,lantern:f}=Jn.furtherNorthLawn,c=gt(a.s,a.o,Ut+1.78);u0(n,gt(a.s,a.o,Ut),c,.21,.16,9);for(let d=0;d<7;d++){const p=gt(a.s+.48*Math.cos(d*2.4),a.o+.46*Math.sin(d*2.4),Ut+2.25+s()*.44);u0(n,c,p,.11,.064,8),r.shrub(p,d,.42,.21)}r.shrub(gt(l.s,l.o,Ut),l.s,l.height,l.radius,1.2);for(const d of[-1,1])r.climber(gt(104.2+d*.83,-4.35,Ut),gt(104.2+d*.76,-4.38,1.43),gt(104.2+d*1.63,-4.39,1.83),1.25);const i=t(e.ironGreen);u0(i,gt(f.s,f.o,Ut),gt(f.s,f.o,f.height+Ut),.048,.033,10),u0(i,gt(f.s,f.o,f.height+Ut),gt(f.s,f.o,f.height+Ut+.08),.09,.2,8),u0(t(e.ceramicWhite),gt(f.s,f.o,f.height+Ut+.08),gt(f.s,f.o,f.height+Ut+.35),.15,.21,8),u0(i,gt(f.s,f.o,f.height+Ut+.35),gt(f.s,f.o,f.height+Ut+.55),.26,.017,8);const h=t(e.timberGreen);for(const d of Jn.candelabraCacti.items){const p=gt(d.s,d.o,.88);u0(n,gt(d.s,d.o,-.36),p,d.trunkRadius,d.trunkRadius*.68,9);for(let u=0;u<22;u++){const m=u*2.4,x=(.12+.32*s())*d.spread,z=d.s+Math.cos(m)*x,w=d.o+Math.sin(m)*x*.68,g=gt(z,w,1.5+s()*.61),k=gt(z,w,d.height-.9*s());u0(h,p,g,.105,.086,6),u0(h,g,k,.091,.045,6);const A=gt(z+.19*Math.cos(m),w+.19*Math.sin(m),g.y+.35);u0(h,g,A,.071,.056,6),u0(h,A,gt(z+.19*Math.cos(m),w+.19*Math.sin(m),k.y-.26),.055,.027,6)}}return r}const c2=()=>Wt({key:"e1-clay",surface:G1+`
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
}`});function l2(e,t){const s=new co;s.name="E1";const n=new Map;function o(u){return n.has(u)||n.set(u,new Pt),n.get(u)}function r(u,m,x){const[z,w]=Z0(u,m);return[z,x,w]}function a(u,m,x,z,w,g,k,A=k){po(o(u),[r(m,z,k),r(m,w,k),r(x,w,A),r(x,z,A)],0,g)}const l=o(t),f=[[_s,0],[_s+.5,-.012],[90.8,-.012],[93.1,Ut-.014],[128,Ut-.014],[130,0]];for(let u=1;u<f.length;u++){const[m,x]=f[u-1],[z,w]=f[u];l.quad(r(m,-6,0),r(m,-5,x),r(z,-5,w),r(z,-6,0)),l.quad(r(m,-5,x),r(m,2,x),r(z,2,w),r(z,-5,w)),l.quad(r(m,2,x),r(m,3,0),r(z,3,0),r(z,2,w))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=c2();a(c,_s,Ks,-.95,.95,-.4,0),a(c,Ks,aa,Js,.95,-.4,0,Ut);for(const[u,m]of[Ks,vs[1],vs[0]].entries()){const x=[vs[1],vs[0],aa][u],z=Es((m+x)/2,-.4);a(e.stucco,m,x,-.95,Js,-.4,z-.032);const w=u===2?x:x-.085;a(c,m,w,-.95,Js,z-.032,z),w<x&&a(e.junctionStone,w,x,-.95,Js,z-.032,z)}a(c,aa,96.6,-.95,.95,-.4,Ut),a(c,94.6,96.6,-2,-.95,-.4,Ut),a(c,96.6,128,-.95,.95,-.4,Ut),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,Ut);const i=en.gardenWall;a(e.stucco,...Ts(i.s),-4.76,-4.54,-.4,Ut+i.heightStart,Ut+i.heightEnd),a(e.stucco,...Ts(i.s),-4.23,-4.07,-.4,Ut+.15,Ut+.38),a(e.stucco,_s,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Es(93,.6));for(const u of[83.5,90]){a(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let m=0;m<8;m++)a(e.timber,u-.45+m*.114,u-.344+m*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const m=i.door.s-.575+u*.048,x=z=>Math.sqrt(Math.max(0,z*z-(m+.024-i.door.s)**2));a(e.painted,m,m+.048,-4.55,-4.46,Ut,Ut+1.58+x(.58)),Math.abs(m+.024-i.door.s)<.46&&a(e.timberDark,m,m+.047,-4.47,-4.44,Ut,Ut+1.49+x(.46))}const h=i2(e,o);for(const u of A1.planters){const[m,x]=u.s;if(m<71||x>Ya)continue;const[z,w]=[...u.o].sort((A,P)=>A-P),g=A=>Math.max(Es(A,z),Es(A,w),Es(A,.5))+u.height,k=[m,Ks,...vs.slice().reverse(),x].filter(A=>A>=m&&A<=x);for(let A=1;A<k.length;A++){const P=k[A-1],S=k[A];a(e.painted,P,S,z,w,-.4,g(P),g(S));const y=Math.min(.055,(w-z)*.2);a(e.soil,P+.025,S-.025,z+y,w-y,-.38,g(P)+.006,g(S)+.006);const T=u.height>.3||u.id==="cervantes-alberto-corner-bed";T&&u.coping!=="brick"&&a(e.foliageCore,P+.008,S-.008,z+.074,w-.074,Math.min(g(P),g(S)),g(P)+.89,g(S)+.89);const W=Math.ceil((S-P)/.5);for(let Q=0;Q<W;Q++){const ee=(Q+.5)/W,$=P+(S-P)*ee,L=gt($,(z+w)/2,g(P)*(1-ee)+g(S)*ee);h.shrub(L,$,u.coping==="brick"?.36:T?1.16:.44,Math.min(.315,(w-z)*.4),T?0:1.25)}}u.coping==="brick"&&a(e.terracotta,m,x,z-.015,z+.135,g(m),g(m)+.038)}const d=en.seatPillar;a(e.stucco,...Ts(d.s),-1.8,-.95,-.4,Ut+d.seatHeight),a(e.stucco,...Ts(d.s),-1.8,-1.37,Ut+d.seatHeight,Ut+d.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,Ut+d.pillarHeight,Ut+d.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,Ut+.54,Ut+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,Ut+.57,Ut+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Ut+1.15,Ut+1.36);const p=en.brickSteps;for(let u=0;u<p.risers;u++){const m=-.95-u*.28,x=Ut+p.totalRise*(u+1)/p.risers;a(e.painted,...Ts(p.s),m-.28,m,-.4,x-.036);for(let z=0;z<6;z++){const w=p.s[0]+z*.126;a(e.terracotta,w,w+.124,m-.28,m+.015,x-.036,x)}}a(e.terracotta,...Ts(p.s),-2.18,-1.79,-.4,Ut+p.totalRise);for(const[u,m]of n){const x=new Et(m.build(),u);x.receiveShadow=!0,x.castShadow=u!==t,x.name="E1-"+u.name,s.add(x)}return s}function Ts(e){return[e[0],e[1]]}function h2({x0:e,x1:t,z0:s,z1:n}){const o=new Jo([[e,-n],[e,-s],[t,-s],[t,-n]].map(([r,a])=>new A0(r,a)));return o.holes.push(new Wr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[l,f]=Z0(r,a);return new A0(l,-f)}))),new jr(o).rotateX(-Math.PI/2)}function f2(e){const t=new co;t.name="D2";const s=Wt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function o(w){return n.has(w)||n.set(w,new Pt),n.get(w)}function r(w,g,k=Ko(w)){const[A,P]=Ms(w,g);return[A,k,P]}const a=[[-70,2],[-2,2],[...Zo(...Z0(2,-1.03))],[...Zo(...Z0(2,1.03))],[2,6.49],[44,6.49],[...Zo(...Eo(0,-1))],[...Zo(...Eo(0,1))],[...Zo(...Eo(0,3.6))],[51,2],[105,2]];for(let w=1;w<a.length;w++){const[g,k]=a[w-1],[A,P]=a[w];o(s).quadUV(r(g,-2.4),r(A,-2.4),r(A,P),r(g,k),[g,-2.4],[A,-2.4],[A,P],[g,k]),o(e.stucco).quad(r(g,k),r(A,P),r(A,P,0),r(g,k,0))}function l(w,g,k,A,P,S,y){const[T,W]=Ms((g+k)/2,(A+P)/2);o(w).obox(T,W,Ga.ax,Ga.az,k-g,P-A,S,y)}for(let w=-70;w<105;w++){const g=Ko(w);l(e.painted,w,w+1,-2.46,-2.19,0,g+.12),l(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),l(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const f=Fe(2269),c=new Fn(new vo(1,1),e.foliageCore,352),i=new Rr;for(let w=0;w<16;w++){const g=-64+w*11+f()*3,k=6+f()*5;l(e.bark,g-.17,g+.17,-5.78,-5.44,0,k);for(let A=0;A<22;A++){const P=A*2.4,[S,y]=Ms(g+Math.min(2.4,A*.23)*Math.sin(P),-5.6+Math.min(2.4,A*.23)*Math.cos(P));i.position.set(S,k-1.6+f()*3.6,y),i.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),i.rotation.set(.22*f(),P,.33*f()),i.updateMatrix(),c.setMatrixAt(w*22+A,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,t.add(c);for(const[w,g]of[[-160,-24],[50,180]])o(e.lawn).quad(r(w,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])o(e.lawn).quad(r(w,2),r(g,2),r(g,6.5),r(w,6.5));for(const w of[-69,103])l(e.lawn,w-1,w+1,2,14,0,.78),l(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=Ko(w);if(l(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const k=A=>Ko(A)-.23*da((35.5-A)/16,0,1);po(o(e.lawn),[r(w,6.58,g+.04),r(w+1,6.58,Ko(w+1)+.04),r(w+1,9.1,k(w+1)),r(w,9.1,k(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=Zo(w,g),A=6.78,P=Ko(k);l(e.stucco,k-.14,k+.14,A-.14,A+.14,P-.04,P+.052);const S=(y,T,W,Q)=>l(y,k-T,k+T,A-T,A+T,P+W,P+Q);S(e.ironBlack,.1,0,.29),S(e.ironBlack,.049,.27,2.65),S(e.ironBlack,.17,2.65,2.72),S(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const T of[-.14,.14])l(e.ironBlack,k+y-.013,k+y+.013,A+T-.013,A+T+.013,P+2.72,P+3.09);S(e.ironBlack,.2,3.09,3.15),S(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(T,W,Q)=>{const[ee,$]=Z0(T,W*w);return[ee,Q,$]},k=w<0?-2:2,A=g(2,1.08,.87),P=g(6.4,1.1,.94),S=r(k,6.49,.89),y=r(k,2,.87);if(w>0){const T=g(6.4,2.22,.938);po(o(e.lawn),[A,S,T,P],0,0)}else po(o(e.lawn),[y,A,P,S],0,0)}const[h,d]=No,p=o(er());function u(w,g,k=L1(w,g)){const[A,P]=Eo(w,g);return[A,k,P]}const m=o(e.painted),x=o(or()),z=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<z.length;w++){const g=z[w-1],k=z[w],A=_a(g),P=_a(k);if(p.quadUV(u(A,g),u(P,k),u(d,k),u(d,g),[A,g],[P,k],[d,k],[d,g]),k<=3.6){const S=(y,T)=>u(y,T,.88-.001*y);x.quad(S($s,g),S($s,k),S(P,k),w===1?S(P,k):S(A,g))}for(const[S,y]of[[A-.1,P-.1],[d,d]]){const T=(W,Q)=>u(W,Q,.93);m.quad(T(S,g),T(y,k),T(y+.1,k),T(S+.1,g)),m.quad(u(S,g,0),u(y,k,0),T(y,k),T(S,g)),m.quad(T(S+.1,g),T(y+.1,k),u(y+.1,k,0),u(S+.1,g,0)),w===1&&m.quad(u(S,g,0),T(S,g),T(S+.1,g),u(S+.1,g,0)),w===z.length-1&&m.quad(T(y,k),u(y,k,0),u(y+.1,k,0),T(y+.1,k))}}po(o(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),po(o(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(h-.1,5.3,.83),u(h-.1,3.6,.83)],0,0),o(e.stucco).quad(u(h,5.3),u(h,5.3,0),u(d,5.3,0),u(d,5.3)),x.quad(u(0,3.6,.88),u(0,3.6,0),u(h-.1,3.6,0),u(h-.1,3.6,.88)),x.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[w,g]of n){const k=new Et(g.build(),w);k.name="D2-"+w.name,k.receiveShadow=!0,k.castShadow=w!==s&&g!==p,t.add(k)}return t}function d2(e,t,s,n){const o=e.outline,r=o.length;function a(w,g){return o.map(([k,A],P)=>{const S=o[(P+r-1)%r],y=o[(P+1)%r],[T,W]=Lo(k-w*Math.sign(y[1]-S[1]),A+w*Math.sign(y[0]-S[0]));return[T,g,W]})}const l=e.height,f=e.wall,c=l-.052,i=a(.012,0),h=a(.012,l-.04),d=a(0,l-.04),p=a(0,l),u=a(f,l),m=a(f,c);function x(w,g,k){for(let A=0;A<r;A++){const P=(A+1)%r;w.quad(g[A],k[A],k[P],g[P])}}x(t,i,h),x(s,h,d),x(s,d,p),x(s,p,u),x(t,u,m);function z(w,g,k){const A=g.map(P=>w.vertex(P,[0,k,0],P[0],P[2]));for(const[P,S,y]of $a.triangulateShape(g.map(([T,,W])=>new A0(T,W)),[]))w.tri(A[P],A[k>0?y:S],A[k>0?S:y])}return z(n,m,1),z(t,i,-1),c}function u2(e,t,s,n){const{width:o,bottom:r,height:a,projection:l,bars:f,mid:c,frame:i}=e;function h(m,x,z,w,g,k,A){const P=(S,y)=>{const[T,W]=B(i,c+S,-y);return[T,A,W]};po(m,[P(x,g),P(x,w),P(z,w),P(z,g)],A-k)}const d=o/2,p=l,u=r+a;h(n,-d-.07,d+.07,0,p+.035,r-.055,r),h(t,-d,d,0,.038,r,u);for(const m of[-d,0,d])h(t,m-.025,m+.025,.038,.073,r,u);for(let m=r+.045;m<u-.05;m+=.088)for(const x of[-1,1]){const z=x*d/2;h(t,z-d/2+.028,z+d/2-.028,.038,.06,m,m+.078)}for(let m=0;m<f;m++){const x=-d+m*o/(f-1);h(s,x-.012,x+.012,p-.012,p+.012,r,u)}for(const m of[-1,1]){const x=m*d;h(s,x-.012,x+.012,p/2-.012,p/2+.012,r,u);for(const z of[r+.04,r+.48,u-.1])h(s,x-.016,x+.016,.065,p-.012,z,z+.03)}for(const m of[r+.04,r+.48,u-.1])h(s,-d-.025,d+.025,p+.012,p+.04,m,m+.03)}function p2(e,t){const s=new co;s.name="MP2";const n=new Map;function o(i){return n.has(i)||n.set(i,new Pt),n.get(i)}const r=new Pt,a=o("bark");function l(i,h,d,p,u,m,x){const z=new R(Math.cos(h),0,Math.sin(h)),w=new R(-z.z,0,z.x);r.seed=x;const g=(k,A)=>j0(i.clone().addScaledVector(z,d*k).addScaledVector(w,p*A).add(new R(0,u*k-m*k*k-.26*p*Math.abs(A),0)));for(const k of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,k),g(0,k*.03)),r.quad(g(.48,0),g(1,0),g(1,k*.035),g(.48,k))}for(const i of ci){const h=d2(i,o("stucco"),o("coping"),o("soilMound")),d=i.planting;for(let p=0,u=d.along[0];u<=d.along[1]+1e-6;u+=d.spacing,p++){const m=Fe(fs(i.id+"-"+p)),[x,z]=Lo(u,d.across),w=new R(x,h-.009,z);if(d.kind==="mixed"&&p%2)for(let g=0;g<30;g++)l(w,g*2.4,.09+.16*m(),.012+.015*m(),.34+.37*m(),.075+.22*m(),.35+.35*m());else{const g=Bn(m,t,(A,P,S,y,T)=>u0(a,A,P,S,y,T),l),k=d.scale*(i.id==="south-lane-right-far-bed"&&p===0?.42:.68);g.shrub(w,m()*6.28,d.scale*d.heightScale*(.93+.16*m()),k)}}}for(const i of j1)u2(i,o("timberDark"),o("ironBlack"),o("terracotta"));const f=Wt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=Mo;function c(i,h,d){const p=new Et(h.build(),d);p.name="MP2-"+i,p.castShadow=p.receiveShadow=!0,s.add(p)}c("leaves",r,f);for(const[i,h]of n)c(i,h,e[i]);return s.userData.dispose=()=>{s.removeFromParent();for(const i of s.children)i instanceof Et&&i.geometry.dispose();f.dispose()},s}const qn=.026,ir=46,ss=ir*qn/2;function m2(e,t){const s=document.createElement("canvas");s.width=1536,s.height=192;const n=s.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const o=new Ba(s);o.colorSpace=Vn;const r=La(o,new ot(.95,.94,.89),"W1-letters"),a=[],l=[],f=[];let c=13.21,i=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){c-=.09;continue}n.fillText(p,(i+.5)*116,149,88),t("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[m,x]of[[0,1],[1,1],[0,0],[1,0]])a.push(...j0(gt(c+(.5-m)*.079,.968,2.063+(x-.5)*.167))),l.push((i+m)*116/1536,x);const u=i*4;f.push(u,u+2,u+1,u+2,u+3,u+1),c-=.085,i++}const h=new yo;h.setAttribute("position",new p0(a,3)),h.setAttribute("uv",new p0(l,2)),h.setAttribute("aSeed",new p0(new Array(a.length/3).fill(0),1)),h.setIndex(f),h.computeVertexNormals(),r.side=Mo;const d=new Et(h,r);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function v2(e,t,s,n){const o=s("ironBlack"),r=s("ironGreen");function a(c,i,h,d){const p=d/2;t("lanternPane",c-p*.82,c+p*.82,i-p*.82,i+p*.82,h,h+d*1.32);for(const m of[-1,1])for(const x of[-1,1]){const z=gt(c+m*p*.78,i+x*p*.78,h),w=gt(c+m*p,i+x*p,h+d*1.35);u0(o,z,w,.01),u0(o,w,gt(c,i,h+d*1.87),.018)}t("ironBlack",c-p*.86,c+p*.86,i-p*.86,i+p*.86,h-.014,h+.014),t("ironBlack",c-p*1.15,c+p*1.15,i-p*1.15,i+p*1.15,h+d*1.31,h+d*1.36);const u=(m,x,z)=>j0(gt(c+(m===0||m===3?-x:x),i+(m<2?-x:x),h+d*z));for(let m=0;m<4;m++){const x=(m+1)%4;o.quad(u(x,p*1.15,1.36),u(m,p*1.15,1.36),u(m,.018,1.86),u(x,.018,1.86))}u0(o,gt(c,i,h+d*1.72),gt(c,i,h+d*2.07),.035,.012)}function l(c,i,h,d,p){const u=c-h/2,m=c+h/2;t("painted",u-.055,m+.055,i-.19,i+.08,d-.19,d),t("terracotta",u-.05,m+.05,i-.205,i+.12,d,d+.032),t("painted",u-.07,m+.07,i-.18,i+.08,p,p+.085),t("painted",u-.105,m+.105,i-.21,i+.04,p+.085,p+.14);const x=Math.round(h/.109);for(let z=0;z<=x;z++){const w=u+z*h/x;t("ironGreen",w-.009,w+.009,i-.169,i-.15,d+.03,p)}for(const z of[d+.08,d+.48,d+.56,p-.55,p-.47,p-.04]){t("ironGreen",u-.012,m+.012,i-.178,i-.153,z,z+.021);for(const w of[u,m])t("ironGreen",w-.011,w+.011,i-.16,i+.06,z,z+.021)}}n.forEach(({s:c,face:i,width:h,sill:d,head:p},u)=>{if(u)for(const x of[-1,1]){const z=c+x*h*.25;t("timberBench",z-h*.245,z+h*.245,i+.077,i+.122,d,p);for(const w of[-1,1]){const g=z+w*(h*.25-.032);t("timberDark",g-.029,g+.029,i+.047,i+.079,d,p)}for(let w=d+.09;w<p-.05;w+=.055)t("timberDark",z-h*.25+.061,z+h*.25-.061,i+.064,i+.08,w,w+.043)}if(!u){t("timberBench",c-.405,c+.405,i+.092,i+.122,d,p),t("timber",c-.322,c+.322,i+.07,i+.092,d+.092,p-.1),t("timberBench",c-.295,c+.295,i+.062,i+.07,d+.123,p-.128);for(const z of[-1,1]){const w=c+z*.37;t("timberDark",w-.036,w+.036,i+.035,i+.1,d,p)}for(let z=0;z<48;z++){const w=c-.48+z*.02;t("painted",w,w+.02,i-.064,i+.014,d-.15-.045*Math.sin(Math.PI*(z%12)/12),d)}t("terracotta",c-.5,c+.5,i-.052,i+.119,d-.044,d+.011);for(const z of[-1,1]){const w=c+z*(h/2+.055);t("painted",w-.055,w+.055,i-.047,i+.02,d-.14,p+.043)}const x=[[c-ss,p]];for(let z=0;z<ir;z++){const w=z*qn-ss,g=c+((z+1)*qn-ss),k=2.59+.122*Math.cos(5.1*w);x.push([c+w,k],[g,k]),t("painted",c+w,g,.804,1.32,k-.006,k+.065),t("coping",c+w,g,.846,.99,k-.043,k-.005)}x.push([c+ss,p]),In(s("stucco"),bs,.985,1.26,x);return}t("stucco",c-h/2,c+h/2,i,i+.047,d,d+.49),t("stucco",c-h/2,c+h/2,i,i+.047,p-.23,p),t("terracotta",c-h/2,c+h/2,i-.02,i+.06,d+.49,d+.515),t("stucco",c-h/2-.035,c+h/2+.035,i-.148,i+.005,0,d-.19),t("painted",c-h/2-.05,c+h/2+.05,i-.175,i-.14,0,.756),l(c,i,h,d,p),t("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),l(c,i,.96,4.18,5.54);const m=c+.99;t("ironBlack",m-.05,m+.05,i-.045,i+.02,2.42,2.86),u0(o,gt(m,i,2.56),gt(m,i-.45,2.56),.017);for(let x=0;x<22;x++){const z=w=>gt(m,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));u0(o,z(x*.237),z((x+1)*.237),.008)}for(const x of[.093,.303]){const z=w=>gt(m,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)u0(o,z(.3*w),z(.3*(w+1)),.006)}a(m,i-.44,2.565,.225)}),m2(e,t);for(const[c,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){t("painted",c,i,h-.032,h,3.52,3.6),t("stucco",c,i,h-.12,1.93,6.23,6.36),t("coping",c,i,h-.19,h-.12,6.29,6.36);const d=Math.ceil((i-c)/.166);for(let p=0;p<d;p++){const u=c+(p+.5)*(i-c)/d;u0(s("roof"),gt(u,h-.2,6.39),gt(u,1.95,6.54),.083,.071,10)}}u0(s("painted"),gt(19.63,1.046,.59),gt(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])t("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),u0(r,gt(19.63,1.046,c),gt(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,h=2.02+.14*Math.sin(c*Math.PI/30);t("stucco",8.84,9.16,i,i+.031,1.97,h),t("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}t("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),t("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),t("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),t("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),u0(r,gt(9.58,-1.88,1.05),gt(9.58,-1.88,3.58),.057,.034,10),u0(r,gt(9.58,-1.88,1.05),gt(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;t("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)t("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function f(c,i,h,d,p,u){const m=(w,g)=>j0(gt(w,g,Gs(w)+u)),x=[m(i,d),m(i,p),m(h,p),m(h,d)];s(c).quad(x[0],x[1],x[2],x[3]);const z=u<=.005?u+.001:u-.0049;for(let w=0;w<4;w++){const g=x[w],k=x[(w+1)%4];s(c).quad([g[0],g[1]-z,g[2]],[k[0],k[1]-z,k[2]],k,g)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)f("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,h,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=i-d/2,u=i+d/2,m=c-h/2,x=c+h/2;if(f("ironBlack",m,x,p,u,.003),f(c<15?"coping":"ironGreen",m+.012,x-.012,p+.012,u-.012,.005),c>15){for(let z=p+.025;z<u-.018;z+=.016)f("ironBlack",m+.018,x-.018,z,z+.005,.0065);if(c<29)for(let z=m+.025;z<x-.018;z+=.022)f("ironBlack",z,z+.004,p+.018,u-.018,.0075);for(const z of[-.019,.019])f("ironBlack",c-.01,c+.01,i+z-.015,i+z+.015,.009)}else f("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const x1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function g2(e,t){const s=new co;s.name="W1";const n=new Map;function o(u){return n.has(u)||n.set(u,new Pt),n.get(u)}const r=(u,m,x)=>{const[z,w]=u===Oa?Nn(m):Z0(u,m);return[z,x,w]},a=(u,m,x,z,w,g,k)=>{if(u==="coping"){po(o(u),[r(m,z,k),r(m,w,k),r(x,w,k),r(x,z,k)],k-g);return}const[A,P]=Z0((m+x)/2,(z+w)/2);g>0&&o(u).quad(r(m,z,g),r(x,z,g),r(x,w,g),r(m,w,g)),o(u).obox(A,P,bs.ax,bs.az,x-m,w-z,g,k)};function l(u,m,x,z=!0){const w=new Et(m.build(),x);w.name=u,w.receiveShadow=!0,w.castShadow=z,s.add(w)}const f=new Pt;for(let u=1;u<Fs.length;u++){const[m,x]=Fs[u-1],[z,w]=Fs[u],g=u===4?1.12:1.03;f.quad(r(m,-g,x),r(m,g,x),r(z,g,w),r(z,-g,w));for(const k of[-1,1]){if(k<0&&m===10.1)continue;const A=g*k,P=[r(m,A,0),r(z,A,0),r(z,A,w),r(m,A,x)];k<0&&P.reverse(),o("stucco").quad(P[0],P[1],P[2],P[3])}}const c=o("stucco");f.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(u,m,x,z){c.quad(r(u,m,0),r(u,x,0),r(u,x,z),r(u,m,z))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),l("W1-paving",f,t,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const m=u<0?-1.08:.99,x=m+.09,z=o("painted"),w=Gs(2)+.023,g=Gs(6.4)+.023;z.quad(r(2,m,w),r(2,x,w),r(6.4,x,g),r(6.4,m,g));for(const[k,A,P]of[[2,6.4,x],[6.4,2,m]])z.quad(r(k,P,0),r(A,P,0),r(A,P,Gs(A)+.023),r(k,P,Gs(k)+.023));z.quad(r(2,m,0),r(2,x,0),r(2,x,w),r(2,m,w)),z.quad(r(6.4,x,0),r(6.4,m,0),r(6.4,m,g),r(6.4,x,g))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(u,m,x,z)=>({left:Z0(u,m),right:Z0(u,x),base:0,top:z});p1(o("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),p1(o("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(u,m,x,z){const{s:w,face:g,width:k,sill:A,head:P}=x1[u],S=w-k/2,y=w+k/2,T=u===0?1.26:1.91;u===0?In(o("stucco"),bs,g,T,[[m,0],[x,0],[x,z],[w+ss,z],[w+ss,P],[y,P],[y,A],[S,A],[S,P],[w-ss,P],[w-ss,z],[m,z]]):In(o("stucco"),bs,g,T,[[m,0],[x,0],[x,z],[m,z]],[[[S,A],[y,A],[y,P],[S,P]]]),a("timberDark",S,y,g+.12,g+.18,A,P),u&&a("painted",m,x,g-.05,g,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new Et(new to(.48,1.05,ts.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(ts.x,ts.soil/2,ts.z),p.receiveShadow=!0,s.add(p),v2(s,a,o,x1),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(u=>{var m;u instanceof Et&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((m=u.material.map)==null||m.dispose(),u.material.dispose()))})};for(const[u,m]of n)l("W1-"+u,m,e[u]);return s}const us=.051;function w2(e){const t=new co;t.name="Eva-steps",t.position.set(io.ox,0,io.oz),t.rotation.y=Math.atan2(-io.az,io.ax);const s=new Pt,n=new Pt,[o,r]=Bt.across;Bt.risers.forEach((f,c)=>{const i=Bt.risers[c+1]??Bt.end,h=.5*(c+1)/Bt.risers.length,d=h-us;s.box(f,0,o,i,d,r),n.box(f,d,o,f+us,h,r),n.quad([f+us,d,o],[f+us,h,o],[i,h,o],[i,d,o]),n.quad([i,d,r],[i,h,r],[f+us,h,r],[f+us,d,r]),n.quad([i,d,o],[i,h,o],[i,h,r],[i,d,r])});function a(f,c,i){const h=(m,x)=>s.vertex([m,x,f],[0,0,i],m,x),d=h(0,0),p=h(c,0),u=h(c,.5*c/Bt.end);s.tri(d,i>0?p:u,i>0?u:p)}a(-.64,Bt.end,-1),a(o,Bt.risers[0],1);for(const[f,c]of[[-1.05,-.64],[r,1.05]])s.quad([Bt.end,0,f],[Bt.end,0,c],[Bt.end,.5,c],[Bt.end,.5,f]);const l=Wt({key:"eva-stone",surface:`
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
}`});for(const f of[new Et(s.build(),e.painted),new Et(n.build(),l)])f.name=f.material===l?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,t.add(f);return t}const Va=xn.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),x2="elena-south-lawn-west-wall",ps=(e,t)=>Jt(e,[t[0]-e[0],t[1]-e[1]]),qa=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Yo(e){return(t,s,n,o,r,a,l)=>{const[f,c]=B(e,(s+n)/2,(o+r)/2);t.obox(f,c,e.ax,e.az,Math.abs(n-s),Math.abs(r-o),a,l)}}function pn(e,t,s,n){for(let o=1;o<t.length;o++){const r=t[o-1],a=t[o];Yo(ps(r,a))(e,-.012,qa(r,a)+.012,-s/2,s/2,0,n)}}function mn(e,t,s,n,o=!1,r=!1,a){const l=s/2,f=Math.min(.02,l*.68),c=t.map(([p,u])=>new A0(p,u)),i=[],h=(p,u,m=0)=>{const x=[];a!==void 0&&(m=Math.max(m,a-n));const z=(w,g,k,A)=>x.push(e.vertex([p.x-u.y*w,g>0?g+m:0,p.y+u.x*w],[-u.y*k,A,u.x*k],w,g));z(-l,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const k=(w<0?g:5-g)*Math.PI/10;z(w*(l-f+f*Math.cos(k)),n-f+f*Math.sin(k),w*Math.cos(k),Math.sin(k))}z(l,0,1,0),i.push(x)},d=c.length;c.forEach((p,u)=>{const m=p.clone().sub(c[(u+d-1)%d]).normalize(),x=c[(u+1)%d].clone().sub(p).normalize();if(!o&&(u===0||u===d-1)){if(h(p,u===0?x:m,r&&u===0?jt:0),r&&u===0){const A=ct(st,p.x,p.y)[0],P=x.x*st.ax+x.y*st.az;h(p.clone().addScaledVector(x,(U0-A)/P),x,jt)}return}const z=Math.atan2(m.cross(x),m.dot(x));if(Math.abs(z)<.001){h(p,x);return}const w=l+.006,g=p.clone().addScaledVector(m,-w*Math.tan(Math.abs(z)/2)),k=g.clone().addScaledVector(new A0(-m.y,m.x),Math.sign(z)*w);for(let A=0;A<=10;A++){const P=z*A/10,S=g.clone().rotateAround(k,P),y=r&&u===1?jt*ct(st,S.x,S.y)[0]/U0:0;h(S,new A0(Math.cos(m.angle()+P),Math.sin(m.angle()+P)),y)}}),o&&i.push(i[0]);for(let p=1;p<i.length;p++){const u=i[p-1],m=i[p];for(let x=1;x<u.length;x++)e.tri(u[x-1],u[x],m[x]),e.tri(u[x-1],m[x],m[x-1])}if(!o)for(const p of[i[0].slice().reverse(),i[i.length-1]]){const u=p.map(z=>e.pos.slice(z*3,z*3+3)),m=new R().subVectors(new R(...u[1]),new R(...u[0])).cross(new R().subVectors(new R(...u[u.length-1]),new R(...u[0]))).normalize(),x=u.map(z=>e.vertex(z,[m.x,m.y,m.z],0,z[1]));for(let z=2;z<x.length;z++)e.tri(x[0],x[z-1],x[z])}}function cr(e){const t=f0.steps[0],s=.14,[n,o]=ct(e,...B(st,0,.85)),r=t.width/2+s/2,a=t.front+s/2;return{width:s,end:n,far:o,near:a,bend:r,shoulder:n-s,start:r+.15}}function b2(e){const{s:t,o:s}=Wo.lamp,n=(r,a)=>B(D0,t+r,s+a),o=(r,a,l=16,f=[0,0])=>{const c=a.map(([h,d])=>Array.from({length:l},(p,u)=>{const m=.081+(h-2.802)*.045/.333,x=(u+.5)*2*Math.PI/l,z=l===4?Math.SQRT2:1,[w,g]=n(d*z*Math.cos(x)+f[0]*m,d*z*Math.sin(x)+f[1]*m);return[w,h,g]})),i=(h,d)=>r.horizontal(c[h].map(([p,,u])=>[p,u]),a[h][0],d);i(0,!1);for(let h=1;h<c.length;h++)for(let d=0;d<l;d++){const p=(d+1)%l;r.quad(c[h-1][d],c[h][d],c[h][p],c[h-1][p])}i(c.length-1,!0)};o(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),o(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),o(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])o(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);o(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),o(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function y2(e,t,s,n,o){const r=new Pt;for(const at of Va)r.horizontal(at,.098);const a=new Et(r.build(),t.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,s.add(a);const l=new Pt;for(const at of xn.borders){const zt=at.id==="cervantes-elena-lawn-1-curb",Ot=zt?[Va[0][3],...at.points]:at.points;mn(l,Ot,.106,.145,!1,zt)}const f=xn.regions.find(at=>at.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const at of ns.planters)mn(l,at.ring,at.wall,at.height,!0);const c=Jt(f0.origin,f0.along),{width:i,far:h,near:d,bend:p,shoulder:u,start:m}=cr(c),x=.235,z=(f0.bed.height-x)*U0/jt,w=[B(st,5.02,.85),B(st,z,.85),B(c,u,h),B(c,m,d),B(c,p,d),B(c,p,f0.steps[0].back)];mn(l,w,i,x,!1,!0,f0.bed.height);const g=new Et(l.build(),t.lawnLime);g.name="elena-lawn-lime",g.receiveShadow=g.castShadow=!0,s.add(g);const k=(at,zt,Ot,d0,Vt)=>{const _0=Yo(at),Tt=zt-Ot/2,G=zt+Ot/2,te=Math.sign(Vt);for(let ie=0;ie<10;ie++){const de=Tt+Ot*ie/10;_0(e.timberDark,de,de+Ot/10-.004,Vt,Vt+te*.033,.07,d0)}for(const ie of[Tt-.09,G])_0(e.painted,ie,ie+.09,Vt,Vt+te*.085,0,d0+.12);_0(e.painted,Tt-.1,G+.1,Vt,Vt+te*.12,d0,d0+.12),_0(e.terra,Tt-.04,G+.04,Vt,Vt+te*.2,0,.1),_0(e.ironB,G-.17,G-.08,Vt+te*.03,Vt+te*.094,1,1.046)};for(const at of ia.walls.filter(zt=>zt.id.startsWith("elena-south-")))for(let zt=1;zt<at.points.length;zt++){const Ot=at.points[zt-1],d0=at.points[zt],Vt=ps(Ot,d0),_0=qa(Ot,d0),Tt=at.thickness/2,G=Yo(Vt),te=at.id==="elena-south-mouth-patio-wall"&&zt===1,ie=te?.765:0,de=te?.142:0;if(te&&G(e.painted,0,_0,-Tt,Tt,0,de),G(e.painted,ie,_0,-Tt,Tt,de,at.height),G(e.painted,ie-.025,_0+.025,-Tt-.03,Tt+.03,at.height,at.height+.065),te){const he=Tt+.03;e.painted.horizontal([B(Vt,ie-.025,-he),B(Vt,_0+.025,-he),B(Vt,_0+.025,he),B(Vt,ie-.025,he)],at.height,!1)}for(const he of at.doors){const[ce]=ct(Vt,he.at[0],he.at[1]);ce>0&&ce<_0&&k(Vt,ce,he.width,he.height,-Tt)}for(const he of Wo.climbers.filter(ce=>ce.wall===at.id&&ce.segment===zt-1)){const ce=he.side==="west"?1:-1;o.push({p:B(Vt,he.from,ce*Tt),q:B(Vt,he.to,ce*Tt),n:[ce*Vt.cx,ce*Vt.cz],top:he.height+.24,base:he.height*.46})}if(at.id===x2&&zt===1){const he=Wo.sign;[...he.plaques].reverse().forEach((ce,be)=>{const[De,Ce]=B(Vt,he.from+he.plaqueWidth/2+be*(he.plaqueWidth+he.gap),-Tt);n.push({x:De,z:Ce,y:he.y,nx:-Vt.cx,nz:-Vt.cz,text:ce,w:he.plaqueWidth,h:he.plaqueHeight,darkTiles:!0})})}}for(const at of Wo.facade){const zt=Yo(ps(at.face[0],at.face[1]));for(const Ot of at.boxes)zt(e.painted,Ot.along[0],Ot.along[1],-Ot.out[1],-Ot.out[0],Ot.y[0],Ot.y[1])}const A=ns.planters.find(at=>at.id==="elena-south-east-bed-mouth");e.coir.horizontal(A.ring,.108),b2(e);const{wall:P,pergola:S,steps:y}=ko,[T,W]=P.points,Q=ps(T,W);pn(e.painted,P.points,P.thickness,P.height),pn(e.painted,P.points,P.thickness+.05,.14),k(Q,P.door.along,P.door.width,P.door.height,P.thickness/2);const[ee,$]=S.points,L=ps(ee,$),me=qa(ee,$),Me=Yo(L),ge=S.depth/2,U=S.width/2;for(const at of[0,me])Me(e.ironG,at-U/2,at+U/2,-.05,.05,0,S.height),Me(e.ironG,at-U,at+U,-.08,.08,0,.18),Me(e.painted,at-U,at+U,-ge,ge,S.height-.1,S.height+.04);const K=new Jo;K.moveTo(-.1,0),K.quadraticCurveTo(me/2,.36,me+.1,0),K.lineTo(me+.1,.13),K.quadraticCurveTo(me/2,.49,-.1,.13),K.closePath();const re=new ms(K,{depth:.094,bevelEnabled:!1,curveSegments:24});re.rotateY(-Math.atan2(L.az,L.ax));for(const at of[-ge,0,ge-.094]){const zt=new Et(re,t.painted),[Ot,d0]=B(L,0,at);zt.position.set(Ot,S.height,d0),zt.castShadow=zt.receiveShadow=!0,s.add(zt)}for(let at=0;at<=12;at++){const zt=at/12,Ot=S.height+.105+.18*(1-(2*zt-1)**2);Me(e.timberDark,zt*me-.022,zt*me+.022,-ge-.06,ge+.06,Ot,Ot+.05)}const fe=Cs.planter,Je=Cn;pn(e.painted,[...Je,Je[0]],fe.wall,fe.height),e.coir.horizontal(Je,fe.height-.025);const ut=Yo(pa);ut(e.painted,0,y.risers[0],-.41,.41,-.04,.005),y.risers.forEach((at,zt)=>{const Ot=y.risers[zt+1]??y.end,d0=_o*(zt+1)/y.count;ut(e.painted,at,Ot,-.41,.41,0,d0),ut(e.terra,at+.065,Ot,-.39,.39,d0,d0+.004)});const qt=Yo(io),Lt=Co.gatewayAlong,Zt=Co.opening/2,e0=.51+Co.height;for(const at of[-1,1]){qt(e.painted,Lt-.15,Lt+.15,at*Zt,at*(Zt+Co.pierWidth),0,e0);for(let zt=0;zt<=9;zt++){const Ot=Lt-.95+zt*.09;qt(e.ironG,Ot-.01,Ot+.01,at*.816,at*.842,.54,e0-.08)}for(const zt of[.54,.73,1.52,e0-.3,e0-.1])qt(e.ironG,Lt-.97,Lt-.12,at*.807,at*.85,zt,zt+.03)}qt(e.painted,Lt-.15,Lt+.15,-Zt-Co.pierWidth,Zt+Co.pierWidth,e0,e0+Co.headHeight),qt(e.painted,Lt-.2,Lt+.2,-Zt-.33,Zt+.33,e0+Co.headHeight,e0+Co.headHeight+.07);const t0=Cs.gateway,[Qt,o0]=t0.points,n0=ps(Qt,o0),y0=Yo(n0),L0=ps(Cs.lane.from,Cs.lane.to),l0=-ct(L0,...Qt)[1]/(n0.ax*L0.cx+n0.az*L0.cz),[$0,K0]=t0.opening.map(at=>l0+at),G0=t0.pier;y0(e.painted,0,$0,-.125,.125,0,t0.height),y0(e.painted,K0,qa(Qt,o0),-.125,.125,0,t0.height);for(const at of[$0-G0.width,K0])y0(e.painted,at,at+G0.width,-.37/2,G0.depth/2,0,G0.height);y0(e.painted,$0,K0,-.125,.125,t0.height,G0.height),y0(e.painted,$0-.46,K0+.46,-.23,.23,G0.height,G0.height+.1);for(let at=0;at<14;at++)y0(e.ironB,K0-.042,K0,.11+at*.106,.126+at*.106,.05,1.95);for(const at of[.05,.88,1.92])y0(e.ironB,K0-.046,K0,.11,1.51,at,at+.04)}const Cn=[...Cs.planter.ring,...ko.cap.ring.slice(1,-1).reverse()];function M2(e){const t=it+.3,s=it+ha+.12,n=ks/2+.04;for(const{side:o,bays:r}of Bs){const a=(l,f,c,i,h,d,p)=>{const[u,m]=B(He,(f+c)/2,o*(i+h)/2);l.obox(u,m,He.ax,He.az,c-f,h-i,d,p),d>0&&l.horizontal(Ht(He,f,c,o*i,o*h),d,!1)};for(const l of r)a(e.stucco,l-n-.005,l+n+.005,t-.005,s+.005,Fo-.005,5.8),a(e.stucco,l-n-.005,l+n+.005,s-.06,s+.005,0,Fo);if(a(e.stucco,.003,1.02,t-.005,it+1.005,Fo-.005,5.76),o>0){const l=(f,c,i,h,d)=>{const p=z=>[B(He,f-z,i-z),B(He,c+z,i-z),B(He,c+z,h+z),B(He,f-.012-z,h+z),B(He,f-.012-z,1.622),B(He,f-z,1.622)];let[u,m]=d[0],x=p(m);u>0&&e.painted.horizontal(x,u,!1);for(const[z,w]of d.slice(1)){const g=p(w);for(let k=0;k<x.length;k++){const A=(k+1)%x.length,[P,S]=x[k],[y,T]=x[A],[W,Q]=g[A],[ee,$]=g[k];e.painted.quad([y,u,T],[P,u,S],[ee,z,$],[W,z,Q])}u=z,x=g}e.painted.horizontal(x,u)};l(-.309,.035,it-.115,t+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),l(-.321,.025,it-.086,t+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);continue}a(e.painted,-.32,.035,it-.115,t+.018,0,.74),a(e.painted,-.33,.048,it-.126,t+.028,.74,.776)}}class lo{constructor(t,s,n=!0){qe(this,"mats",[]);qe(this,"cols",[]);this.geo=t,this.mat=s,this.cast=n}add(t,s){this.mats.push(t.clone()),this.cols.push(s.clone())}build(t){if(!this.mats.length)return null;const s=new Fn(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)s.setMatrixAt(n,this.mats[n]),s.setColorAt(n,this.cols[n]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=t,s.computeBoundingSphere(),s}}function Sa(e=.42){const t=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],n=[],o=[];for(const[l,f]of t)s.push(l,f,-Math.abs(l)*.35),n.push(l/e+.5,f),o.push(0,0,1);const r=[];for(let l=1;l<t.length-1;l++)r.push(0,l,l+1);const a=new yo;return a.setAttribute("position",new p0(s,3)),a.setAttribute("normal",new p0(o,3)),a.setAttribute("uv",new p0(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function vn(e=.16,t=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],o=[];for(const[l,f]of s)n.push(l,f,-Math.abs(l)*t-f*f*.12),o.push(l/e+.5,f);const r=[];for(let l=1;l<s.length-1;l++)r.push(0,l,l+1);const a=new yo;return a.setAttribute("position",new p0(n,3)),a.setAttribute("uv",new p0(o,2)),a.setIndex(r),a.computeVertexNormals(),a}function gn(e=3){const t=[],s=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,l=t.length/3,f=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,h=1-Math.abs(i)*.3,d=a+i*.55;f.push([Math.cos(d)*h,Math.sin(d)*h,.25+Math.abs(i)*.1])}for(const c of f)t.push(c[0],c[2],c[1]),s.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<f.length-1;c++)n.push(l,l+c,l+c+1)}const o=new yo;return o.setAttribute("position",new p0(t,3)),o.setAttribute("uv",new p0(s,2)),o.setIndex(n),o.computeVertexNormals(),o}function z2(e=22,t=.75){const s=[],n=[],o=[],a=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),o.push(a,a+1,a+2,a,a+2,a+3);for(let f=0;f<e;f++){const c=(f/(e-1)-.5)*Math.PI*1.25,i=Math.sin(c),h=Math.cos(c),d=t*(.94+.06*Math.cos(8.4*f)),p=s.length/3,u=x=>-x*x*(.14+.04*Math.sin(4*f))*(.6+Math.abs(c)),m=4;for(let x=0;x<=m;x++){const z=x/m,w=z*d,g=[.003,.021,.018,.014,.004][x],k=i*w,A=.55+h*w,P=u(z)+Math.abs(i)*.05*z;s.push(k-h*g,A+i*g,P,k,A,P+g*.52,k+h*g,A-i*g,P-g*.15),n.push(0,z,.5,z,1,z)}for(let x=0;x<m;x++)for(let z=0;z<2;z++){const w=p+x*3+z;o.push(w,w+1,w+4,w,w+4,w+3)}}const l=new yo;return l.setAttribute("position",new p0(s,3)),l.setAttribute("uv",new p0(n,2)),l.setIndex(o),l.computeVertexNormals(),l}function S2(e=2.6,t=34){const s=[],n=[],o=[],r=c=>new R(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),a=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=s.length/3;for(let h=0;h<=14;h++){const d=h/14,p=r(d),u=.035*(1-d*.8);s.push(p.x-u,p.y+.01,p.z,p.x+u,p.y+.01,p.z),n.push(.45,d,.55,d)}for(let h=0;h<14;h++){const d=i+h*2;o.push(d,d+1,d+3,d,d+3,d+2)}}const l=new R(0,1,0);for(let c=0;c<t;c++){const i=.1+c/t*.88,h=r(i),d=a(i);for(const p of[-1,1]){const u=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(p>0?3:0))%5)/5),m=new R(p*.78,.3-i*.35,0).addScaledVector(d,.5).normalize(),x=s.length/3,z=3;for(let w=0;w<=z;w++){const g=w/z,k=h.clone().addScaledVector(m,u*g).addScaledVector(l,-.22*u*g*g),A=.042*(1-g*.75);s.push(k.x-d.x*A,k.y-d.y*A,k.z-d.z*A,k.x+d.x*A,k.y+d.y*A+.004,k.z+d.z*A),n.push(0,g,1,g)}for(let w=0;w<z;w++){const g=x+w*2;o.push(g,g+1,g+3,g,g+3,g+2)}}}const f=new yo;return f.setAttribute("position",new p0(s,3)),f.setAttribute("uv",new p0(n,2)),f.setIndex(o),f.computeVertexNormals(),f}const ws=new P0,js=new Ro,Rs=new Fr,ra=new R,xs=new R;function rt(e,t,s,n,o,r,a,l,f){Rs.set(o,r,a,"YXZ"),js.setFromEuler(Rs),ra.set(t,s,n),xs.set(l,l,l),ws.compose(ra,js,xs),e.add(ws,f)}function Mt(e,t=0){return t===1?new ot(v(e,.04,.075),v(e,.12,.2),v(e,.03,.055)):t===2?new ot(v(e,.09,.15),v(e,.18,.27),v(e,.045,.08)):new ot(v(e,.05,.11),v(e,.15,.27),v(e,.03,.065))}function Go(e){return new ot(v(e,.55,.78),v(e,.015,.05),v(e,.2,.36))}function k2(e,t,s,n,o=[]){const r=new co;r.name="foliage";const a=Fe(20261212),l=new lo(Sa(),e.leaves),f=new lo(Sa(.55),e.leaves),c=new lo(Sa(.7),e.leaves),i=new lo(gn(3),e.bracts),h=new lo(gn(5),e.bracts,!1),d=new lo(z2(),e.fronds),p=new lo(S2(),e.fronds),u=new lo(vn(.16),e.fronds),m=new lo(vn(.05,.2),e.leaves,!1),x=[],z=[],w=new lo(gn(3),e.bracts,!1),g=new lo(Sa(.5),e.bark,!1),k=new lo(vn(.035,.15),e.leaves,!0),A=Fe(4242),P=new Pt,S=[],y=[],T=[],W=[],Q=[],ee=[],$=Math.max(.3,s),L=(b,M,I,E,D,C,q,j,F=S)=>{const _=Math.hypot(E-b,D-M,C-I),O=new to(j,q,_,7,1,!0);O.translate(0,_/2,0);const ne=new R(E-b,D-M,C-I).normalize();O.applyQuaternion(new Ro().setFromUnitVectors(new R(0,1,0),ne)),O.translate(b,M,I),F.push(O)},me=(b,M)=>.055*Math.sin(18*b.x+13*b.y+22*b.z+M),Me=(b,M,I,E,D)=>{const C=new vo(E,E>.3?2:1),q=C.getAttribute("position");for(let j=0;j<q.count;j++){const F=new R().fromBufferAttribute(q,j),_=1+me(F,b);q.setXYZ(j,F.x*_,F.y*_*D,F.z*_)}C.translate(b,M,I),x.push(C)},ge=(b,M,I,E,D,C,q=l,j=.09,F,_=a)=>{Me(b,M,I,E*.94,.85);const O=Math.round(D*$);for(let ne=0;ne<O;ne++){const J=_()*2-1,N=_()*Math.PI*2,Y=E*(.79+.14*Math.cbrt(_())),V=Math.sqrt(1-J*J)*Math.cos(N),ae=Math.sqrt(1-J*J)*Math.sin(N),X=b+V*Y,oe=M+J*Y*.85,ve=I+ae*Y;if(!(oe<.02))if(F&&_()<F.frac)rt(F.sc,X,oe,ve,_()*6,_()*6,_()*6,F.size*v(_,.7,1.3),F.col());else{const se=Math.atan2(V,ae);rt(q,X,oe,ve,Math.acos(Math.max(-1,Math.min(1,J)))+v(_,-.5,.5),se+v(_,-.6,.6),v(_,-.6,.6),j*v(_,.75,1.25),Mt(_,C))}}};for(const b of o){const M=b.hall?ho([l.mats,l.cols,x]):void 0;ge(b.x,b.y,b.z,b.r,Math.round(b.n*1.6),1,l,.092,b.flower==="red"?{col:()=>new ot(.72,v(a,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0),M==null||M()}const U=Fe(2520),K=(b,M,I,E,D,C,q,j)=>{const F=Xe+(E+I)/2,[_,O]=B(He,b,M),ne=Xe+I+.04;L(_,Xe+(b===8.25?.43:.28),O,_,ne,O,.029,.019);for(const X of[-1,1]){const[oe,ve]=B(He,b+D*X*.45,M+C*X*.4);L(_,ne,O,oe,F,ve,.017,.007)}const J=new vo(1,4),N=J.getAttribute("position"),Y=X=>Math.sign(X)*Math.pow(Math.abs(X),b===8.25?.72:.51);for(let X=0;X<N.count;X++){const oe=N.getX(X),ve=N.getY(X),se=N.getZ(X),Pe=Math.sin(oe*7+ve*6+se*5+b*M),ue=b===8.25?1+.095*Pe+.075*Math.cos(10*se-5*oe+M)+.08*ve:1+.047*Pe,[xe,pe]=B(He,b+Y(oe)*D*ue,M+q*ve+Y(se)*C*ue*(.94+.1*ve));N.setXYZ(X,xe,F+(Y(ve)*ue+q*se*2)*(E-I)/2,pe)}J.computeVertexNormals(),x.push(J);const V=new R,ae=new R;for(let X=0;X<j*$;X++){const oe=Math.floor(U()*N.count/3)*3;V.fromBufferAttribute(N,oe).lerp(ae.fromBufferAttribute(N,oe+1),U()),V.lerp(ae.fromBufferAttribute(N,oe+2),U()**2);const ve=Math.atan2(V.x-_,V.z-O)+v(U,-.85,.85),se=Math.PI/2-(V.y-F)*1.8+v(U,-.7,.7),Pe=_t.smoothstep((V.y-F)/(E-I),.11,.46),ue=Mt(U,1).multiplyScalar(v(U,.55,1.22)+(V.y-F)*.45);b===8.25&&ue.multiplyScalar(.57+.23*Pe),ue.multiply(new ot(.71+1.85*Pe,.77+1.21*Pe,.78+.24*Pe)),rt(l,V.x,V.y,V.z,se,ve,U()*6.28,v(U,.055,X%9===0?.19:.12),ue)}};K(8.25,-1,.49,1.36,.41,.42,-.065,1450),K(8.25,1,.47,1.16,.42,.47,.087,1450),K(9.55,-.91,.34,1.22,.72,.31,-.02,1300),K(10.08,.92,.35,1.37,.73,.37,.02,1550),K(11.15,-.93,.35,1.36,.73,.3,.015,1300),K(11.55,.94,.35,1.48,.68,.36,-.03,1500);const re=Fe(2202),[fe,Je]=B(He,9.66,-.94),ut=Xe+1.99,[qt,Lt]=B(He,9.636,-.93);L(qt,Xe+.28,Lt,fe,ut,Je,.055,.034);const Zt=new E1(1,1,1,9),e0=Zt.getAttribute("position");for(let b=0;b<e0.count;b++){const M=Math.floor(b/2)/9;e0.setXYZ(b,e0.getX(b)*.043*(1-M**3),.26*M-1.06*M*M,.45*(1-(1-M)**2))}Zt.computeVertexNormals();const t0=new lo(Zt,e.fronds),Qt=Fe(2519);for(let b=0;b<86;b++){const M=b%5===0,I=M?v(Qt,-1.65,-1.16):v(Qt,-.41,.18),E=b*2.4,D=v(Qt,-.42,.42),C=M?v(Qt,.39,.69):v(Qt,.7,1.14),j=-(He.cx*Math.sin(E)+He.cz*Math.cos(E))*(.45*Math.cos(I)-.8*Math.sin(I)),F=(w0.hw-.97)/Math.max(.01,j);rt(t0,fe,ut,Je,I,E,D,Math.min(C,F),Mt(Qt,2).multiplyScalar(v(Qt,.32,1.02)))}for(let b=0;b<290;b++)re();for(const b of[-1,1]){const[M,I]=B(He,b<0?11.15:11.55,b*.94),E=Xe+2.44;L(M,Xe+.25,I,M,E,I,.046,.025);for(let D=0;D<8;D++){const C=D===0,q=v(re,10,12.8),j=b*v(re,.23,1),F=v(re,3.24,3.61),[_,O]=C?B(He,b<0?10.48:11.06,b<0?-.17:.09):B(He,q,j),ne=C?b<0?3.5:3.38:F;L(M,E,I,_,ne,O,.021,.006),ge(_,ne,O,v(re,.24,.43),240,2,l,.12,{col:()=>Go(re),frac:.027,sc:i,size:.054},re)}}const o0=Fe(2521);for(const b of[-1,1]){const[M,I]=B(He,b<0?11.15:11.55,b*.94),[E,D]=B(He,b<0?10.35:10.83,b*.17),C=Xe+2.75;L(M,Xe+2.44,I,E,C,D,.018,.009);for(let q=0;q<7;q++){const j=.22+.13*q,F=[M+(E-M)*j,C-.31*(1-j),I+(D-I)*j],_=b<0?10.5:11,[O,ne]=B(He,_+v(o0,-.32,.32),b*(.64-.79*j+v(o0,-.14,.14))),J=v(o0,2.82,3.13);L(...F,O,J,ne,.008,.002);for(let N=0;N<56*$;N++){const Y=v(o0,.18,1);rt(l,F[0]+Y*(O-F[0]),F[1]+Y*(J-F[1]),F[2]+Y*(ne-F[2]),v(o0,.3,2.95),N*2.4,o0()*6.28,v(o0,.068,.145),Mt(o0,2).multiplyScalar(v(o0,.7,1.65)))}}}for(const b of[-1,1]){const M=C0.a0+(b<0?1.7:1.1),[I,E]=B(He,M,b*(C0.path+.14)),D=Xe+.49;L(I,Xe,E,I,D,E,.032,.019);for(let C=0;C<5;C++){const[q,j]=B(He,M+v(re,-.35,.35),b*v(re,.5,1.02)),F=D+v(re,.08,b<0?.86:.49);L(I,D,E,q,F,j,.014,.005),ge(q,F,j,v(re,.18,.32),118,2,l,.115,void 0,re)}}const n0=Fe(3164),{from:y0,to:L0}=R0.lane,l0=Jt(L0,[L0[0]-y0[0],L0[1]-y0[1]]),$0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],K0=[];for(const[b,[M,I,E,D]]of $0.entries()){const[C,q]=B(l0,-M,I),j=E+v(n0,-.04,.04);L(C,0,q,C,j,q,.078,.055);const F=b===1||b===3;if(F){K0.push(new R(C,j,q));const _=new Lr(.055,7,-Math.PI/2);S.push(_.rotateX(-Math.PI/2).translate(C,j,q))}for(let _=0;_<19;_++){const O=(_<6?.15:.66)+n0()*.61,ne=D*v(n0,.64,1.04),J=Mt(n0,2);F&&J.multiplyScalar(_<6?.71:.52),rt(d,C,j,q,-O,2.4*_+b,.19*Math.sin(3*b+_),ne,J)}}const G0=Fe(28002967);for(const{x:b,y:M,z:I}of K0){const E=G0()*Math.PI*2;for(let D=0;D<24;D++){const C=D/23,q=1.07+1.43*C+v(G0,-.18,.18),j=E+2.4*D+v(G0,-.24,.24),F=v(G0,-.5,.5),_=v(G0,.33,.435),O=Mt(G0,2).multiplyScalar(v(G0,.37,.65));O.r*=1+.37*C,rt(d,b,M,I,-q,j,F,_,O)}}const at=2*Fa.length*3*32;for(let b=0;b<at*5;b++)n0();const zt=new Float32Array(u.geo.getAttribute("position").count);u.geo.setAttribute("aSeed",new yn(zt.fill(at),1));const Ot=Qn.trees[0],[d0,Vt]=Ot.point,_0=ho([l.mats,l.cols,x]);ge(d0,1.65,Vt,.65,820,1,l,.08),_0(),Q.push({x:d0,z:Vt,r:.14});const Tt=(b=!1)=>ho([...[l,f,c,i,h,d,p,u,m,w,g,k].flatMap(M=>[M.mats,M.cols]),...b?[]:[Q,ee],x,z,S,T,W,P.idx]),G=Jt(f0.origin,f0.along),te=t.beds;let ie,de=!1,he=!1,ce=!1;for(let b=0;b<te.length;b++){const M=te[b];if(M.width<.3)continue;const[I,E]=ct(D0,M.x,M.z),D=I>.7&&I<2.2&&E<0&&E>-1.55,[C,q]=ct(He,M.x,M.z),j=M.lane==="elena-north"&&Math.abs(C+2.86)<.12&&Math.abs(q)<2.42,[F,_]=ct(G,M.x,M.z),O=M.lane==="cervantes"&&Math.abs(F-.72)<.1&&Math.abs(_+.6)<.1,ne=M.lane==="cervantes"&&Math.abs(F+1.08)<.1&&Math.abs(_+.6)<.1,J=Math.abs(E+1.643)<.04,N=M.lane==="cervantes"&&Math.abs(I-1.44)<.04&&(J||Math.abs(E+2.243)<.04),[Y,V]=ct(st,M.x,M.z),ae=M.lane==="cervantes"&&Y>-7.91&&Y<-4.59&&Math.abs(V-1.397)<.01;ae&&(de=!0);const X=M.lane==="cervantes"&&Y>-7.31&&Y<-3.98&&Math.abs(V+1.403)<.01;X&&(he=!0);const oe=M.lane==="cervantes"&&Y>-8.51&&Y<-7.85&&Math.abs(V+1.404)<.01;oe&&(ce=!0);const ve=ae||X||oe?ho([x,l.mats,l.cols,c.mats,c.cols,h.mats,h.cols,u.mats,u.cols,k.mats,k.cols]):N?ho([x,l.mats,l.cols,h.mats,h.cols]):O||ne?ho([x,z,l.mats,l.cols,h.mats,h.cols]):j?Tt(!0):M.lane==="cervantes"&&(D||Mn(M.x,M.z))?Tt():void 0,Pe=M.lane==="cervantes"&&Math.abs(_+.6)<.1&&F>-1.8&&F<-1.4?ho([x,z,l.mats,l.cols,h.mats,h.cols]):void 0,ue=te[b-1];ue&&ue.lane===M.lane&&Math.hypot(ue.x-M.x,ue.z-M.z)<.9;const xe=Math.floor(M.s/6.5)+(M.nx>0?100:0),pe=Fe(xe*7919+M.lane.length*31)(),Le=M.width;{const ye=Math.min(.42,Le*.55),Ee=[new ot(.85,.8,.72),new ot(.75,.22,.42),new ot(.45,.3,.75),new ot(.9,.55,.08)][Math.floor(Fe(xe*31+7)()*4)];Le>.8&&b%3===1&&ge(M.x,.45,M.z,Math.min(.5,Le*.4),180,0,l,.08),ge(M.x,.18,M.z,ye,150,0,l,.07,{col:()=>Ee.clone().multiplyScalar(v(a,.8,1.1)),frac:.16,sc:h,size:.026}),M.lane==="cervantes"&&Math.abs(Y+3.399)<.01&&Math.abs(V+1.402)<.01&&(ie=x[x.length-1])}{const ye=M.lane==="garden"?Xe:0,Ee=-M.nz,Be=M.nx;if(b%2===0&&Le>.35){const et=new Da(1,12,6,0,Math.PI*2,0,Math.PI/2);et.scale(Math.min(.6,Le*.6),.2+.06*A(),.45),et.rotateY(Math.atan2(M.nx,M.nz)),et.translate(M.x,ye+.08,M.z),z.push(et);const wt=Fe(b*977+xe)();if(wt<.5){const ht=Math.min(.62,Le*.5)*v(A,.85,1.15);if(ge(M.x,ye+.14+ht*.75,M.z,ht,560,0,l,.095,A()<.35?{col:()=>new ot(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,A),M.lane==="elena-north"&&M.nx<0&&Math.abs(M.s-29.25)<.1){const lt=Fe(2461),vt=new R(0,1,0);for(let nt=0;nt<Math.round(560*Math.sqrt($));nt++){const At=v(lt,-.63,1),Ct=lt()*Math.PI*2,Yt=Math.sqrt(1-At*At),c0=new R(Yt*Math.cos(Ct),At,Yt*Math.sin(Ct)),Nt=c0.clone().multiplyScalar(.94*ht);Nt.multiplyScalar(.94+me(Nt,M.x));const Kt=new R(M.x+Nt.x,ye+.14+ht*.75+.85*Nt.y,M.z+Nt.z);for(let x0=0;x0<4;x0++){const M0=Ct+2.4*x0,B0=c0.clone().add(new R(.71*Math.cos(M0),v(lt,-.28,.68),.71*Math.sin(M0))).normalize();js.setFromUnitVectors(vt,B0).multiply(new Ro().setFromAxisAngle(vt,lt()*Math.PI)),xs.setScalar(v(lt,.082,.132)),f.add(ws.compose(Kt,js,xs),Mt(lt,1).multiplyScalar(v(lt,.72,1.62)))}}}}else if(wt<.72){const ht=wt>.56,lt=Math.round(120*$);for(let vt=0;vt<lt;vt++){const nt=A()*Math.PI*2,At=Math.sqrt(A())*Math.min(.32,Le*.4),Ct=M.x+Math.cos(nt)*At,Yt=M.z+Math.sin(nt)*At,c0=v(A,.5,.9)*(1-At*.8),Nt=new ot(v(A,.12,.2),v(A,.2,.28),v(A,.12,.18));rt(k,Ct,ye+.1,Yt,v(A,-.35,.35)+(At>.2?.2:0),A()*6.3,v(A,-.3,.3),c0,Nt),ht&&A()<.45&&rt(h,Ct+v(A,-.03,.03),ye+.1+c0*.95,Yt+v(A,-.03,.03),A()*6,A()*6,A()*6,.022,new ot(v(A,.32,.42),v(A,.2,.26),v(A,.62,.78)))}}else{for(let lt=0;lt<16;lt++){const vt=lt/16*Math.PI*2+A()*.3,nt=lt<5?v(A,.15,.4):v(A,.6,1.15),At=new ot(v(A,.17,.22),v(A,.26,.32),v(A,.22,.27));rt(u,M.x,ye+.16,M.z,-nt,vt,0,v(A,.75,1),At)}Q.push({x:M.x,z:M.z,r:.3})}}const pt=Math.round(v(A,2,6)*$);for(let et=0;et<pt;et++){const wt=Le/2+.16+Math.pow(A(),2)*.4,ht=v(A,-.35,.35),lt=M.x-M.nx*wt+Ee*ht,vt=M.z-M.nz*wt+Be*ht;A()<.7?rt(w,lt,ye+.004,vt,-Math.PI/2+v(A,-.2,.2),A()*6.3,0,v(A,.025,.04),Go(A)):rt(g,lt,ye+.006,vt,-Math.PI/2+v(A,-.25,.25),A()*6.3,0,v(A,.05,.08),new ot(v(A,.45,.6),v(A,.3,.4),v(A,.12,.18)))}}if(pe<.2){const ye=.75+.35*Fe(xe*13)(),Ee=new xo(.62,ye,Math.min(Le,.95)*.9);Ee.lookAt(new R(M.nx,0,M.nz)),Ee.translate(M.x,ye/2,M.z),x.push(Ee);const Be=340;for(let pt=0;pt<Be*$;pt++){const et=a(),wt=v(a,-.3,.3),ht=Math.min(Le,.95)*.45,lt=et<.35?v(a,-ht,ht):(et<.7?-1:1)*(ht-.002),vt=M.x-M.nz*wt+M.nx*lt,nt=M.z+M.nx*wt+M.nz*lt,At=et<.35?ye-.002:v(a,.05,ye);rt(f,vt,At,nt,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.065*v(a,.8,1.2),Mt(a,1))}}else if(pe<.62){if(b%2===0){const ye=Math.min(.55,Le*.55),Ee=pe<.52;ge(M.x,ye*.95,M.z,ye,160,0,l,.07,Ee?{col:()=>new ot(v(a,.3,.4),v(a,.45,.55),v(a,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new ot(.75,v(a,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(pe<.8){if(b%2===0){const ye=Math.round(16*$);for(let Ee=0;Ee<ye;Ee++){const Be=a()*Math.PI*2,pt=v(a,.3,1.1);rt(c,M.x+v(a,-.2,.2),v(a,.05,.3),M.z+v(a,-.2,.2),-pt,Be,0,v(a,.22,.38),Mt(a,0))}}}else if(pe<.88&&b%6===0&&Le>.6){for(let ye=0;ye<3;ye++){const Ee=ye/3*Math.PI*2+a(),Be=v(a,.38,.5);ge(M.x+Math.cos(Ee)*.22,Be*.95+v(a,0,.25),M.z+Math.sin(Ee)*.22,Be,200,0,l,.075,{col:()=>new ot(.9,.86,.78),frac:.05,sc:h,size:.02})}Q.push({x:M.x,z:M.z,r:.35})}else ge(M.x,.18,M.z,.3,90,0,l,.07);if(Pe){Pe();const ye=Fe(25392463),Ee=Fe(24632539),Be=(At,Ct,Yt)=>{const[c0,Nt]=B(G,At,Ct);return new R(c0,Yt,Nt)},pt=new xo(2,2,2,12,9,6).toNonIndexed(),et=pt.getAttribute("position"),wt=new R,ht=new R;for(let At=0;At<et.count;At++){wt.fromBufferAttribute(et,At),ht.copy(wt).clampScalar(-.73,.73),wt.sub(ht).setLength(.27).add(ht);const{x:Ct,y:Yt,z:c0}=wt,Kt=.356+(1.125-.071*Ct+.029*Math.sin(6*Ct+2*c0)+.015*Math.sin(13*Ct-4*c0)-.356)*(.5+.5*Yt),x0=_t.smoothstep(Kt,.51,.67),M0=-.872+.153*c0+x0*(.061*c0-.055+.013*Math.sin(8*Ct+5*Yt)),B0=Be(-2.074+.49*Ct+.008*Math.sin(5*Yt+3*c0),M0,Kt);et.setXYZ(At,B0.x,B0.y,B0.z)}pt.computeVertexNormals(),x.push(pt);const lt=new mo,vt=new R,nt=new R;for(let At=0;At<et.count;At+=3){lt.setFromAttributeAndIndices(et,At,At+1,At+2).getNormal(vt);const Yt=-(vt.x*G.cx+vt.z*G.cz)<-.65?530:2450,c0=Math.floor(lt.getArea()*Yt*Math.sqrt($)+ye());for(let Nt=0;Nt<c0;Nt++){if(nt.lerpVectors(lt.a,lt.b,ye()).lerp(lt.c,1-Math.sqrt(ye())),nt.y<.54)continue;const Kt=Mt(ye,1).multiplyScalar(v(ye,.78,1.52)+.43*vt.y);Kt.r*=1.45,Kt.b*=.78;const x0=v(ye,.038,.067)*_t.smoothstep(nt.y,.53,.613);rt(f,nt.x,nt.y,nt.z,v(ye,.25,2.7),ye()*6.28,ye()*6.28,x0,Kt)}}for(const At of[-1.76,-1.974,-2.21,-2.406]){const Ct=Be(At,-.473,.369),Yt=Be(At-.03,-.527,.908);L(Ct.x,Ct.y,Ct.z,Yt.x,Yt.y,Yt.z,.014,.008);for(let c0=0;c0<5;c0++){const Nt=Be(At+v(Ee,-.114,.106),v(Ee,-.639,-.412),v(Ee,1.102,1.316));L(Yt.x,Yt.y,Yt.z,Nt.x,Nt.y,Nt.z,.006,.002);for(let Kt=0;Kt<40*$;Kt++)nt.lerpVectors(Yt,Nt,Math.sqrt(Ee())),rt(l,nt.x,nt.y,nt.z,v(Ee,.18,2.4),Kt*2.4,Ee()*6.28,v(Ee,.045,.083),Mt(Ee,2).multiplyScalar(v(Ee,.73,1.37)));if(c0%2===0)for(let Kt=0;Kt<5;Kt++)nt.lerpVectors(Yt,Nt,v(Ee,.91,1)),rt(h,nt.x,nt.y,nt.z,Ee()*3,Kt*2.4,Ee()*6.28,v(Ee,.016,.026),new ot(.39,.51,.92))}}}if(ve==null||ve(),N){const ye=Fe(J?22652539:25392265),Ee=new vo(1,3),Be=Ee.getAttribute("position"),pt=Ct=>Math.sign(Ct)*Math.pow(Math.abs(Ct),.69);for(let Ct=0;Ct<Be.count;Ct++){const Yt=pt(Be.getX(Ct)),c0=pt(Be.getY(Ct)),Nt=pt(Be.getZ(Ct)),Kt=.013*Math.sin(10*Nt+4*Yt)+.009*Math.cos(9*Yt-3*Nt),x0=(J?.248-.094*Nt:.435-.047*Nt)+Kt,M0=J?-.122+Nt*.198:Nt*.368,B0=J?-.012:.096,[rs,Uo]=B(D0,I+Yt*((J?.327:.389)+Kt),E+M0);Be.setXYZ(Ct,rs,B0+(.5+.5*c0)*(x0-B0),Uo)}Ee.computeVertexNormals(),x.push(Ee);const et=new mo,wt=new R,ht=new R,lt=new R,vt=new R,nt=new R,At=new P0;for(let Ct=0;Ct<Be.count;Ct+=3){et.setFromAttributeAndIndices(Be,Ct,Ct+1,Ct+2).getNormal(wt);const Yt=-wt.x*D0.ax-wt.z*D0.az,c0=Math.floor(2350*Math.sqrt($)*et.getArea()*Math.max(.12,Yt,.88*wt.y)+ye());for(let Nt=0;Nt<c0;Nt++){if(ht.lerpVectors(et.a,et.b,ye()).lerp(et.c,1-Math.sqrt(ye())),ht.y<(J?.124:.185))continue;lt.set(0,1,0),Math.abs(wt.y)>.94&&lt.set(1,0,0),lt.cross(wt).normalize().applyAxisAngle(wt,ye()*6.28).addScaledVector(wt,v(ye,.31,1.03)).normalize(),vt.crossVectors(lt,wt).normalize().applyAxisAngle(lt,v(ye,-.68,.68)),At.makeBasis(vt,lt,nt.crossVectors(vt,lt));const Kt=Mt(ye,2).multiplyScalar(v(ye,1.05,1.93)+.55*Math.max(0,wt.y));Kt.r*=1.38,Kt.b*=.71;const[,x0]=ct(D0,ht.x,ht.z),M0=Math.min(v(ye,.048,.076),.82*(-1.53-x0));f.add(At.scale(nt.set(1.18*M0,M0,M0)).setPosition(ht),Kt)}}}}if(de){const b=Fe(24632539),M=new xo(2,2,2,22,8,6).toNonIndexed(),I=M.getAttribute("position"),E=new R,D=new R;for(let _=0;_<I.count;_++){E.fromBufferAttribute(I,_),D.copy(E).clampScalar(-.73,.73),E.sub(D).setLength(.27).add(D);const{x:O,y:ne,z:J}=E,N=_t.smoothstep(-O,.53,1),Y=N*(1.075-.148*ne*ne-.079*J*J),ae=.36+(1.22-.032*O+.047*Math.sin(6*O+1.8*J)+.026*Math.sin(14*O-3*J)-N*(.188+.039*Math.sin(14*O+2*J))-.36)*(.5+.5*ne),X=_t.smoothstep(ae,.515,.695),oe=1.172+.202*J+X*(.043*J-.036+.018*Math.sin(9*O+4*ne)),[ve,se]=B(st,-5.55+1.285*O-Y,oe);I.setXYZ(_,ve,ae,se)}M.computeVertexNormals(),x.push(M);const C=new mo,q=new R;for(let _=0;_<I.count;_+=3){C.setFromAttributeAndIndices(I,_,_+1,_+2).getNormal(q);const ne=-q.x*st.cx-q.z*st.cz<-.6?320:1900,J=Math.floor(ne*C.getArea()*Math.sqrt($)+b());for(let N=0;N<J;N++){if(E.lerpVectors(C.a,C.b,b()).lerp(C.c,1-Math.sqrt(b())),E.y<.528)continue;const Y=Mt(b,2).multiplyScalar(v(b,.63,1.31)+.26*q.y);Y.b*=.76;const V=v(b,.042,.074)*_t.smoothstep(E.y,.52,.61);rt(f,E.x,E.y,E.z,v(b,.24,2.58),b()*6.28,b()*6.28,V,Y)}}const j=Fe(28002463),F=Fe(24552463);for(const _ of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[O,ne]=B(st,_,1.56),[J,N]=B(st,_+.026,1.48),Y=.18*_t.smoothstep(-_,6.6,7.76),V=1.018-Y;L(O,.364,ne,J,V,N,.016,.009);for(let ae=0;ae<5;ae++){const[X,oe]=B(st,_+v(j,-.145,.114),v(j,1.34,1.56)),ve=v(j,1.23,1.446)-Y;L(J,V,N,X,ve,oe,.006,.002);for(let se=0;se<Math.round(31*$);se++){const Pe=Math.sqrt(F());rt(l,J+Pe*(X-J),V+Pe*(ve-V),N+Pe*(oe-N),v(F,.2,2.41),se*2.4,F()*6,v(F,.041,.079),Mt(F,2))}if(ae===1||ae===4)for(let se=0;se<4;se++){const Pe=_*11+ae+se*2.0944+v(j,-.22,.22),ue=se===3?.006:.03,xe=v(j,.022,.038)+(se===3?.025:0),pe=ue*Math.cos(Pe),Le=ue*Math.sin(Pe)-.014,ye=pe*st.ax+Le*st.cx,Ee=pe*st.az+Le*st.cz;L(X,ve,oe,X+ye,ve+xe,oe+Ee,.0016,.001),rt(h,X+ye,ve+xe,oe+Ee,Math.atan2(Math.hypot(ye,Ee),xe),Math.atan2(ye,Ee),0,v(j,.014,.019),new ot(.37,.49,.85))}}}}const be=b=>{const M=Fe(b?22652455:25392464),I=new xo(2,2,2,b?14:30,7,6).toNonIndexed(),E=I.getAttribute("position"),D=new R,C=new R,q=V=>b?.387+.475*Math.exp(-(((V+8.49)/.337)**2))+.29*Math.exp(-(((V+7.86)/.265)**2)):.438+.43*Math.exp(-(((V+6.07)/.684)**2))+.391*Math.exp(-(((V+4.61)/.505)**2))+.078*Math.sin(5*V-1.58);for(let V=0;V<E.count;V++){D.fromBufferAttribute(E,V),C.copy(D).clampScalar(-.62,.62),D.sub(C).setLength(.38).add(C);const{x:ae,y:X,z:oe}=D,ve=b?-8.185+.785*ae:-5.635+1.96*ae,se=q(ve)+.041*Math.sin(8*ve+3*oe)+.019*Math.cos(13*ve-7*oe),Pe=-.013+(.5+.5*X)*(se+.013),ue=-1.363+.294*oe+.048*Math.sin(4*ve+X)+.023*Math.sin(10*ve+4*X)-.04*X*X,[xe,pe]=B(st,ve,ue);E.setXYZ(V,xe,Pe,pe)}I.computeVertexNormals(),x.push(I);const j=new mo,F=new R,_=new R,O=new R,ne=new R,J=new P0;for(let V=0;V<E.count;V+=3){j.setFromAttributeAndIndices(E,V,V+1,V+2).getNormal(F);const ae=F.x*st.cx+F.z*st.cz,X=b?Math.abs(F.x*st.ax+F.z*st.az):0,oe=1730*Math.max(.125,ae,.86*F.y,.84*X),ve=Math.floor(j.getArea()*oe*Math.sqrt($)+M());for(let se=0;se<ve;se++){if(D.lerpVectors(j.a,j.b,M()).lerp(j.c,1-Math.sqrt(M())),D.y<.128)continue;_.set(0,1,0),Math.abs(F.y)>.94&&_.set(1,0,0),_.cross(F).normalize().applyAxisAngle(F,M()*6.28).addScaledVector(F,v(M,.29,1.19)).normalize(),O.crossVectors(_,F).normalize().applyAxisAngle(_,v(M,-.68,.68)),J.makeBasis(O,_,ne.crossVectors(O,_));const Pe=v(M,.056,.092),ue=Mt(M,2).multiplyScalar(v(M,.85,1.57)+.43*F.y);ue.b*=.81,f.add(J.scale(ne.set(1.18*Pe,Pe,Pe)).setPosition(D),ue)}}if(b)return;const N=Fe(24642265),Y=Fe(22652464);for(const V of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[ae,X]=B(st,V,-1.402),[oe,ve]=B(st,V+.023,-1.264),se=.67*q(V);L(ae,-.012,X,oe,se,ve,.014,.008);for(let Pe=0;Pe<5;Pe++){const ue=V+v(N,-.17,.16),[xe,pe]=B(st,ue,v(N,-1.325,-1.018)),Le=q(ue)+v(N,.02,.168);L(oe,se,ve,xe,Le,pe,.006,.002);for(let ye=0;ye<Math.round(24*$);ye++){const Ee=Math.sqrt(Y());rt(l,oe+Ee*(xe-oe),se+Ee*(Le-se),ve+Ee*(pe-ve),v(Y,.18,2.24),ye*2.4,Y()*6,v(Y,.046,.085),Mt(Y,2).multiplyScalar(v(Y,.91,1.57)))}if(Pe===1||Pe===4)for(let ye=0;ye<5;ye++)rt(h,xe,Le,pe,N()*6,ye*2.4,N()*6,v(N,.014,.025),new ot(.75,v(N,.059,.153),.034))}}};he&&be(!1),ce&&be(!0);const De=(b,M=y)=>{const I=new fa(b.map(([O,ne,J])=>{const[N,Y]=B(He,O,ne);return new R(N,J,Y)})),E=I.getLength(),D=b.length*3,C=10,q=new la(I,D,1,C),j=q.getAttribute("position"),F=q.getAttribute("normal"),_=new R;for(let O=0;O<=D;O++){const ne=O/D;I.getPointAt(ne,_);const J=I.getUtoTmapping(ne,ne*E)*(b.length-1),N=Math.min(b.length-2,Math.floor(J)),Y=_t.lerp(b[N][3],b[N+1][3],J-N);for(let V=0;V<=C;V++){const ae=O*(C+1)+V,X=Y*(1+.075*Math.sin(6*Math.PI*V/C+3*ne));j.setXYZ(ae,_.x+X*F.getX(ae),_.y+X*F.getY(ae),_.z+X*F.getZ(ae))}}return M.push(q),I},Ce=[],Te=b=>De(b.map(([M,I,E,D])=>{const[C,q]=ct(He,d0+M,Vt+I);return[C,q,E,D]}),Ce);Te([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const _e=[],H=(b,M,I,E)=>{const D=new vo(1,1),C=D.getAttribute("position");for(let q=0;q<C.count;q++){const j=C.getX(q),F=C.getZ(q),_=C.getY(q),O=E*(1+.08*Math.sin(5*j+3*F+12*b)+.06*Math.cos(6*F-4*_));C.setXYZ(q,d0+b+j*O,I+_*O*1.25,Vt+M+F*O)}_e.push(D),x.push(D)};H(.013,.014,1.605,.168);const Z=Fe(23422540);for(let b=0;b<7;b++){const M=b*2.4,I=Math.sin(M),E=Math.cos(M);b<3&&Te([[0,.006,.228,.028],[I*.075,E*.075,.119,.026],[I*.125,E*.125,.067,.009]]);const D=v(Z,1.17,1.39),C=.321+.029*Math.sin(2*M+.51)-.1*Math.max(0,I*st.cx+E*st.cz-.55),q=I*C+.042,j=E*C+.064;Te([[.014,.01,.94+b*.015,.033],[I*.16,E*.16,1.033+b*.016,.021],[q,j,D,.008]]),H(q,j,D+.086,.143+.012*Math.cos(3*M))}const Ie=1.432,Re=new vo(1,5).getAttribute("position");for(let b=0;b<Re.count;b++){const M=Re.getX(b),I=Re.getY(b),E=Re.getZ(b),D=.493+.027*Math.sin(10*M+4*E)+.022*Math.cos(13*E-7*I)-.063*I,C=Math.max(.459*I,-.28+.067*I);Re.setXYZ(b,d0+.061+M*D,Ie+C,Vt+.088+E*D)}const we=new mo,Ue=new R,ft=new R,le=Math.min(1,Math.sqrt(.5/$)),Ae=new R,ze=new R;for(let b=0;b<Math.round(650*$);b++){const M=3*Math.floor(Z()*Re.count/3);Ae.fromBufferAttribute(Re,M).lerp(ze.fromBufferAttribute(Re,M+1),Z()),Ae.lerp(ze.fromBufferAttribute(Re,M+2),1-Math.sqrt(Z()));const I=Math.atan2(Ae.x-d0,Ae.z-Vt),E=Math.acos(_t.clamp((Ae.y-Ie)/.48,-1,1)),D=Ae.clone().add(new R(Ae.x-d0,Ae.y-Ie,Ae.z-Vt).normalize().multiplyScalar(v(Z,.044,.103))),C=.6*Math.max(0,(D.x-d0)*st.cx+(D.z-Vt)*st.cz-.21);D.x-=C*st.cx,D.z-=C*st.cz;let q=1/0;for(const _ of _e){const O=_.getAttribute("position");for(let ne=0;ne<O.count;ne+=3){we.setFromAttributeAndIndices(O,ne,ne+1,ne+2).closestPointToPoint(D,Ue);const J=Ue.distanceToSquared(D);J<q&&(q=J,ft.copy(Ue))}}D.sub(ft).clampLength(0,.196).add(ft),L(ft.x,ft.y,ft.z,D.x,D.y,D.z,.0035,.0016,Ce);const j=Z()<.16,F=v(Z,.68,1.25);for(let _=0;_<4;_++){ze.lerpVectors(ft,D,.37+.21*_);const O=Mt(Z,2).multiplyScalar(F*(.56+_*.105));O.r*=1.46,O.b*=1.64,j&&_>=2?O.setRGB(.225,.063,.037).multiplyScalar(F):_===3&&Z()<.21&&O.multiplyScalar(1.64),rt(l,ze.x,ze.y,ze.z,E*.46+v(Z,-.36,.35),I+(_%2?1:-1)*v(Z,.45,1.37),v(Z,-.8,.8),v(Z,.068,.106)*le,O)}}const Se=Fe(2538);for(let b=0;b<22;b++){const M=2.45-b*.228,[I,E]=B(He,-2.49+.01*M,M),D=v(Se,.275,.33);L(I,0,E,I,D,E,.022,.012,y),ge(I,D,E,.166,91,1,f,.061,void 0,Se);const[C,q]=B(He,-3.18+.01*M,M);L(C,0,q,C,.145,q,.014,.007,y),ge(C,v(Se,.135,.235),q,.17,48,1,l,.081,void 0,Se)}const Ve=Fe(22032),[Ze,Oe]=B(He,-2.96,.36);for(let b=0;b<8;b++){const M=v(Ve,-3.05,-2.82),I=.045+b*.084,[E,D]=B(He,M,I),C=v(Ve,.68,.85)-.28*Math.abs(I-.38);L(Ze,0,Oe,E,C,D,.017,.006,y);for(let q=0;q<3;q++){const j=.33+q*.23,[F,_]=B(He,M+v(Ve,-.055,.078),I+v(Ve,-.045,.045)),O=C*j+.105;L(Ze+(E-Ze)*j,C*j,Oe+(D-Oe)*j,F,O,_,.006,.002,y),ge(F,O,_,v(Ve,.112,.156),52,q===2?2:1,l,.084,void 0,Se)}}{((E,D,C,q,j)=>{for(let F=0;F<j*$;F++){const _=A()*D,ne=(A()<.5?-1:1)*(C-.03-Math.pow(A(),3)*.4),J=E.ox+E.ax*_+E.cx*ne,N=E.oz+E.az*_+E.cz*ne;A()<.62?rt(w,J,q+.006,N,-Math.PI/2+v(A,-.45,.45),A()*6.3,v(A,-.3,.3),v(A,.04,.065),Go(A).multiplyScalar(v(A,.85,1.25))):rt(g,J,q+.012,N,-Math.PI/2+v(A,-.6,.6),A()*6.3,v(A,-.6,.6),v(A,.07,.11),new ot(v(A,.42,.58),v(A,.28,.38),v(A,.1,.16)))}})(z0,O0,a0,jt,64);const M=Fe(60613);((E,D,C,q,j,F)=>{for(let _=0;_<F;_++){const O=v(M,D,C),J=(_%2===0?-1:1)*(q-v(M,.28,.8)),N=Math.round(v(M,7,15));for(let Y=0;Y<N;Y++){const V=Math.pow(M(),.7)*v(M,.16,.32),ae=M()*Math.PI*2,X=O+Math.cos(ae)*V*1.6,oe=Math.max(-q+.22,Math.min(q-.22,J+Math.sin(ae)*V)),ve=E.ox+E.ax*X+E.cx*oe,se=E.oz+E.az*X+E.cz*oe;if(M()<.72)rt(w,ve,j+.006+Y*4e-4,se,-Math.PI/2+v(M,-.3,.3),M()*6.3,v(M,-.25,.25),v(M,.075,.11),Go(M).multiplyScalar(v(M,1,1.3)));else{const ue=M()<.5?new ot(v(M,.5,.62),v(M,.33,.42),v(M,.1,.15)):new ot(v(M,.32,.42),v(M,.2,.26),v(M,.08,.12));rt(g,ve,j+.02,se,-Math.PI/2+v(M,-.7,.7),M()*6.3,v(M,-.9,.9),v(M,.11,.16),ue)}}}})(z0,1,O0-.3,a0,jt,3)}const $e=(b,M,I)=>{const E=b<0,D=Fe(E?2363:2974),C=Fe(E?29742363:23632974),q=(N,Y,V)=>{const[ae,X]=B(Ft,N,b*Y);return new R(ae,V,X)},j=[],F=(N,Y,V,ae=0)=>{L(N.x,N.y,N.z,Y.x,Y.y,Y.z,V,V*.72);for(let X=0;X<ae;X++){const oe=N.clone().lerp(Y,(X+v(D,.34,.99))/ae),[ve,se]=ct(Ft,oe.x,oe.z),Pe=ve+v(D,-.035,.115),ue=se*b+v(D,-.125,.125),xe=q(!E&&ue>1.222?Math.min(Pe,.007):Pe,ue,oe.y+v(D,-.08,.166));L(oe.x,oe.y,oe.z,xe.x,xe.y,xe.z,.0034,.0014),j.push([oe,xe,D()<.37])}return Y},_=E?1.58:1.19,O=F(q(.193,_,0),q(.21,_-.047,1.14),.021),ne=F(O,q(.206,_+.029,2.13),.015);if(E){const N=F(ne,q(.13,1.18,2.62),.011,9);F(ne,q(.27,2.06,2.39),.009,10),F(N,q(.342,1.115,2.28),.007,6);const Y=F(N,q(.07,.62,2.78),.008,10);F(Y,q(.096,-.11,2.812),.005,7),F(Y,q(.12,.86,2.93),.005,5)}else{const N=F(ne,q(.009,1.174,2.64),.01,11);F(N,q(.18,1.136,2.97),.008,9),F(N,q(-.041,1.84,2.82),.008,12),F(N,q(.201,1.076,2.47),.006,7)}const J=new R;for(let N=0;N<M;N++){const[Y,V]=j[N%j.length];J.lerpVectors(Y,V,C());const ae=Mt(C,N%5?1:2).multiplyScalar(v(C,.62,1.28));rt(l,J.x,J.y,J.z,v(C,.34,2.72),N*2.4,C()*6.28,v(C,.059,.108),ae)}for(let N=0;N<I;N++){const[Y,V,ae]=j[N%j.length],X=ae&&C()<.63;J.lerpVectors(Y,V,v(C,X?.73:.13,1));const oe=X?new ot(v(C,.26,.55),v(C,.012,.04),v(C,.17,.38)):Mt(C,1).multiplyScalar(v(C,.44,1));rt(i,J.x,J.y,J.z,C()*6,C()*6,C()*6,v(C,.018,X?.04:.031),oe)}};for(const b of t.climbers){const M=b.q[0]-b.p[0],I=b.q[1]-b.p[1],E=Math.hypot(M,I);if(E<1)continue;const D=M/E,C=I/E,[q,j]=Do(...b.p),F=q>29&&q<29.6&&j<-1.7&&j>-2.1,_=q>8&&q<26.1&&Math.abs(j)<2.3||F?Tt():void 0,[O,ne]=ct(He,...b.p),J=Math.hypot(O+3.384,ne-2.459)<.05&&Math.abs(E-17.1)<.05&&Math.abs(b.top-1.95)<.01,[N,Y]=ct(D0,...b.p),V=Math.abs(N-1.205)<.02&&Math.abs(Y+1.261)<.02,[ae,X]=ct(st,...b.p),oe=Math.abs(ae+8.048)<.01&&Math.abs(X+1.904)<.01&&Math.abs(E-6)<.01,ve=Math.max(1,Math.floor(E/3.2));for(let se=0;se<ve;se++){const Pe=a()>.8&&b.base===void 0;if(Pe&&!oe)continue;const ue=Pe?3.48:(se+.5)*(E/ve)+(b.base===void 0?v(a,-.6,.6):0),xe=Pe?0:b.base===void 0?v(a,1.4,2.6):E,pe=b.p[0]+D*(b.stemAt??ue)+b.n[0]*.12,Le=b.p[1]+C*(b.stemAt??ue)+b.n[1]*.12;if(n(pe,Le,.05))continue;const ye=J&&se===0?Tt():void 0,Ee=b.top===2.42&&b.base===1.65&&Math.abs(ct(Ft,...b.p)[0]-.16)<.001,Be=l.mats.length,pt=i.mats.length,et=Ee?ho([S,l.mats,l.cols,i.mats,i.cols]):void 0,wt=0;L(pe-b.n[0]*.06,wt,Le-b.n[1]*.06,pe-b.n[0]*.04,b.top*.7,Le-b.n[1]*.04,.045,.028);const ht=oe?ho([S,l.mats,l.cols,i.mats,i.cols]):void 0;for(let vt=0;!Pe&&vt<2;vt++){const nt=v(a,-.5,.5);a(),L(pe-b.n[0]*.04,b.top*.45,Le-b.n[1]*.04,pe+D*nt-b.n[0]*.03,b.top-v(a,.3,.6),Le+C*nt-b.n[1]*.03,.018,.01)}const lt=Math.round(xe*62*$);for(let vt=0;vt<lt;vt++){const nt=v(a,-.5,.5)*xe,At=Math.pow(a(),.7),Ct=b.top+.2-At*(b.base===void 0?Math.min(2.4,b.top*.85):b.top-b.base)*(.55+.45*Math.cos(nt*1.4));if(Ct<.25)continue;const Yt=.08+v(a,0,.3)*(1-At*.6)+(Ct>b.top-.25?v(a,-.35,.05):0),c0=v(a,.14,.26),Nt=a(),Kt=Math.round(v(a,14,26)),x0=Go(a);Nt<.25&&x0.setRGB(v(a,.42,.55),v(a,.01,.03),v(a,.08,.14));for(let M0=0;M0<Kt+14;M0++){const B0=v(a,-1,1)*c0,rs=v(a,-1,.6)*c0,Uo=v(a,-.4,1)*c0,is=b.p[0]+D*(ue+nt+B0)+b.n[0]*(Yt+Uo),$o=Ct+rs,Bo=b.p[1]+C*(ue+nt+B0)+b.n[1]*(Yt+Uo);if($o<.15||n(is,Bo,-.05)&&$o<2)continue;const cs=V&&ct(D0,is,Bo)[0]<1.99?ho([l.mats,l.cols,i.mats,i.cols]):void 0;if(M0<Kt){const Ja=x0.clone().multiplyScalar(v(a,.8,1.15));rt(i,is,$o,Bo,a()*6,a()*6,a()*6,v(a,.045,.07),Ja)}else rt(l,is,$o,Bo,a()*6,a()*6,a()*6,v(a,.08,.12),Mt(a,1));cs==null||cs()}}if(et){const vt=l.mats.length-Be,nt=i.mats.length-pt;et(),$e(Math.sign(ct(Ft,...b.p)[1]),vt,nt)}if(ht){ht();const vt=Fe(24642265),nt=Fe(25392196),At=(Kt,x0,M0)=>new R(pe+D*Kt+b.n[0]*(M0-.12),x0,Le+C*Kt+b.n[1]*(M0-.12)),Ct=(Kt,x0,M0,B0)=>L(Kt.x,Kt.y,Kt.z,x0.x,x0.y,x0.z,M0,B0),Yt=At(0,b.top*.7,.08),c0=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Nt=new R;for(const Kt of c0){let x0=Yt;for(const[M0,[B0,rs]]of Kt.entries()){const Uo=At(B0,rs,v(vt,.16,.24));Ct(x0,Uo,.015-.002*M0,.013-.002*M0);const is=M0===0?4:7;for(let $o=0;$o<is;$o++){const Bo=x0.clone().lerp(Uo,($o+.5)/is),cs=At(B0+v(vt,-.165,.173),rs+v(vt,-.155,.128),v(vt,.25,.46));Ct(Bo,cs,.004,.0017);const Ja=vt()<(rs>1.66?.42:.14),Yn=Math.round(28*$);for(let ls=0;ls<Yn;ls++){Nt.lerpVectors(Bo,cs,Math.sqrt((ls+nt())/Yn));const ur=Mt(nt,nt()<.37?2:1).multiplyScalar(v(nt,.72,1.48));rt(l,Nt.x,Nt.y,Nt.z,v(nt,.38,2.62),ls*2.4,nt()*6.28,v(nt,.058,.11),ur)}if(Ja)for(let ls=0;ls<Math.round(8*$);ls++)Nt.lerpVectors(Bo,cs,v(nt,.72,1)),rt(i,Nt.x,Nt.y,Nt.z,nt()*6,nt()*6,nt()*6,v(nt,.028,.054),new ot(v(nt,.65,.94),v(nt,.045,.137),.027))}x0=Uo}}}if(!Pe){for(const vt of[1.2,2,2.8]){if(oe||b.base!==void 0||vt>b.top-.15||vt<wt+.3)continue;const nt=b.p[0]+D*ue+b.n[0]*.035,At=b.p[1]+C*ue+b.n[1]*.035;P.obox(nt,At,D,C,xe+.4,.008,vt-.004,vt+.004)}ye==null||ye(),ee.push({x:pe,z:Le,kind:"cicada"})}}if(J){const se=Fe(2203),Pe=Fe(22033),ue=(xe,pe,Le=!1)=>{const ye=De(xe.map(([Ee,Be],pt)=>{const[et,wt]=ct(He,b.p[0]+D*Ee+b.n[0]*.094,b.p[1]+C*Ee+b.n[1]*.094);return[et,wt,Be,pe*.77**pt]}));for(let Ee=1;Ee<xe.length;Ee++)if(!(xe[Ee][1]<.9))for(let Be=0;Be<4;Be++){const pt=ye.getPoint((Ee-1+(Be+.85)/4)/(xe.length-1)),et=(Be%2?-1:1)*v(Pe,.065,.19),wt=v(Pe,.032,.125),ht=pt.clone().add(new R(D*et+b.n[0]*wt,v(Pe,-.14,.09),C*et+b.n[1]*wt));L(pt.x,pt.y,pt.z,ht.x,ht.y,ht.z,.004,.0015,y);for(let lt=0;lt<Math.round(17*$);lt++){const{x:vt,y:nt,z:At}=pt.clone().lerp(ht,se());Le&&lt%5===0&&rt(i,vt,nt,At,se()*6,se()*6,se()*6,.063,Go(se)),rt(l,vt,nt,At,v(se,.2,2.9),se()*6.28,se()*6.28,v(se,.082,.153),Mt(se,1).multiplyScalar(v(se,.4,.95)))}}};ue([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),ue([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),ue([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),ue([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),ue([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),ue([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),ue([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),ue([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),ue([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),ue([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),ue([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}_==null||_()}const We=(b,M,I,E,D,C=!1)=>{if(n(b,M,.3))return;const q=Fe(Math.round(b*1009+M*1709)),j=Fe(Math.round(M*1777+b*379)),F=new R(b+v(q,-.14,.14),I*.49,M+v(q,-.14,.14));C&&(F.y=2.69),L(b,C?-.02:0,M,F.x,F.y,F.z,.16,.11);const _=D?6:5;for(let O=0;O<=_;O++){const ne=O*2*Math.PI/_+v(q,-.25,.25),J=O===_?0:E*v(q,.36,.52),N=new R(b+Math.cos(ne)*J,I*(O===_?.87:v(q,.65,.78)),M+Math.sin(ne)*J);if(C&&O<_){const[,Y]=ct(st,N.x,N.z),V=_t.smoothstep(Y,-2.12,-1.34);N.y+=V*(.285+.033*Math.sin(3.7*ne)),N.x-=.11*V*st.cx,N.z-=.11*V*st.cz}L(F.x,F.y,F.z,N.x,N.y,N.z,.084,.043);for(let Y=0;Y<6;Y++){const V=ne+Y*2.4,ae=E*v(q,.11,.27),X=N.clone().add(new R(ae*Math.cos(V),E*v(q,-.025,.21),ae*Math.sin(V)));L(N.x,N.y,N.z,X.x,X.y,X.z,.034,.012);const oe=E*v(q,.14,.21),ve=C&&O<_?.68+.055*Math.sin(V*3.7):.82;Me(X.x,X.y,X.z,oe*ve,.84);for(let se=0;se<18;se++){const Pe=se*2.4+V,ue=(se+.5)/9-1,xe=Math.sqrt(1-ue*ue),pe=new R(Math.cos(Pe)*xe,ue*.84,Math.sin(Pe)*xe).multiplyScalar(oe);C&&O<_&&(pe.multiplyScalar(.93+.1*Math.cos(7*Pe)),pe.y+=oe*.09);const Le=X.clone().addScaledVector(pe,.53),ye=X.clone().add(pe);L(X.x,X.y,X.z,ye.x,ye.y,ye.z,.011,.004);for(let Ee=0;Ee<Math.ceil(6+6*$);Ee++){const Be=ye.clone().lerp(Le,j()*.42);rt(l,Be.x,Be.y,Be.z,v(j,.55,2.25),Math.PI/2-Pe+v(j,-1.35,1.35),v(j,-.75,.75),v(j,.1,.18),Mt(j,Y%3===0?2:0))}}}}return Q.push({x:b,z:M,r:.3}),ee.push({x:b,z:M,kind:"cicada"}),F},ke=(b,M,I)=>{const E=b+v(a,-.4,.4),D=M+v(a,-.4,.4);L(b,0,M,E,I,D,.26,.2,T),L(E,I-.6,D,E,I+.15,D,.3,.34,T);const C=26;for(let q=0;q<C;q++){const j=q%3===0,F=j?v(a,.35,.75):v(a,-.45,.1),_=q*2.399+a()*.25;rt(p,E,I+(j?.12:0),D,F,_,v(a,-.15,.15),(j?.75:1)*v(a,.9,1.15),Mt(a,2))}Q.push({x:b,z:M,r:.35})},Ge=(b,M,I)=>{L(b,0,M,b,I*.3,M,.12,.1);const E=new to(.06,.5,I-.7,10,6),D=E.getAttribute("position");for(let q=0;q<D.count;q++){const j=D.getY(q)/(I-.7)+.5,F=Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*.5+.04,_=Math.atan2(D.getZ(q),D.getX(q)),O=F*(.9+.15*Math.sin(_*5+j*9));D.setXYZ(q,Math.cos(_)*O,D.getY(q),Math.sin(_)*O)}E.computeVertexNormals(),E.translate(b,.7+(I-.7)/2,M),x.push(E);const C=Math.round(1700*$);for(let q=0;q<C;q++){const j=a(),F=.6+j*(I-.6),_=.55*Math.sin(Math.min(1,(1-j)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,O=a()*Math.PI*2;rt(f,b+Math.cos(O)*_,F,M+Math.sin(O)*_,v(a,-1.2,0),O+Math.PI/2,v(a,-.5,.5),v(a,.13,.18),Mt(a,1))}},[kt,tt]=B(He,-2.93,-.24);if(!n(kt,tt,.3)){const b=Fe(22031);De([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),De([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const M=Fe(22034);for(const I of[-1,1]){const E=I<0?-.88:.36,D=I<0?2.24:2.56;for(let C=0;C<5;C++){const q=v(b,-3.05,-2.42),j=I*(.32+C*.29),F=v(b,2.71,3.16),_=De([[-2.86,E,D,.033],[(q-2.86)/2,E*.45+j*.55,D+(F-D)*.37,.021],[q,j,F,.008]]),[O,ne]=B(He,q,j);ge(O,F,ne,v(b,.26,.41),162,1,l,.155,void 0,M);const J=_.getPoint(.64),[N,Y]=B(He,q+.115,j+I*.09),V=Math.max(2.45,F-.28);L(J.x,J.y,J.z,N,V,Y,.014,.003,y),ge(N,V,Y,v(b,.124,.195),59,1,l,.14,void 0,M)}}}We(-149.3,37,4.6,2.6,!0),We(-147.2,42.8,4.2,2.4,!0),We(-168.46,11.7,6,3.4,!1),We(-163,15.9,5.2,3,!1),We(-175.35,7,4.4,3,!0);const mt=We(-158.37,62.56,4,2.2,!0,!0);We(-139,47,5,3,!1),We(-166.5,79.7,4.2,2.4,!0);const Qe=Tt();ke(-188.4,75.6,9),Qe();for(const[b,M,I]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])ke(b,M,I);for(const[b,M,I]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ge(b,M,I);const dt=(b,M,I)=>{for(let D=0;D<34;D++){const C=D/34,q=.15+C*1.15,j=new ot(v(a,.1,.14),v(a,.2,.25),v(a,.15,.19));rt(u,b,.04,M,-q,D*2.399+a()*.2,0,I*(1.05-C*.45)*v(a,.9,1.1),j)}Q.push({x:b,z:M,r:.35*I+.2})},Ke=(b,M,I=1)=>{for(let E=0;E<12;E++){const D=a()*6.3,C=v(a,.1,.6);L(b,0,M,b+Math.sin(D)*Math.sin(C)*.5*I,Math.cos(C)*.5*I,M+Math.cos(D)*Math.sin(C)*.5*I,.012*I,.01*I),rt(u,b+Math.sin(D)*Math.sin(C)*.5*I,Math.cos(C)*.5*I,M+Math.cos(D)*Math.sin(C)*.5*I,-C-.2,D,v(a,-.3,.3),v(a,.5,.75)*I,Mt(a,0))}for(let E=0;E<4;E++){const D=b+v(a,-.25,.25),C=v(a,.85,1.1)*I,q=M+v(a,-.25,.25);L(b,0,M,D,C,q,.009*I,.005*I),rt(h,D,C,q,0,a()*6,1.4,.06,new ot(.8,.28,.03))}Q.push({x:b,z:M,r:.4})};ke(-169.9,11.6,5.4),ke(-169.7,28.4,4.3),Ke(-178.87,26.5,2.4),Ke(-178.15,26.19,2.1),Ke(-172.2,28.4),dt(-178,28.1,.75),dt(-183.1,12.5,.9),dt(-169.4,12.2,.7);const Ye=(b,M,I,E,D,C,q=0,j=0)=>{const F=Math.hypot(I-b,E-M),_=(I-b)/F,O=(E-M)/F,ne=new xo(F-q,D-.08,C-.1);if(j>0){const N=ne.getAttribute("position");for(let Y=0;Y<N.count;Y++)N.getX(Y)<0&&N.setX(Y,N.getX(Y)+j)}ne.rotateY(-Math.atan2(O,_)),ne.translate((b+I-q*_)/2,(D-.08)/2,(M+E-q*O)/2),x.push(ne);const J=Math.round(F*C*260*$);for(let N=0;N<J;N++){const Y=v(a,0,F-q),V=a();let ae=v(a,-.5,.5)*C,X=v(a,.05,D);V<.4?X=D+v(a,-.04,.02):ae=(V<.7?-.5:.5)*C+v(a,-.03,.03);const oe=Y<j?ho([f.mats,f.cols]):void 0;rt(f,b+_*Y-O*ae,X,M+O*Y+_*ae,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.07*v(a,.8,1.2),Mt(a,1)),oe==null||oe()}for(let N=.3;N<F-q;N+=.6)Q.push({x:b+_*N,z:M+O*N,r:C*.5+.05})};for(const[b,M,I]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const E=b<=.2?Tt(!0):void 0,D=b===3.1?4.75-b:0;Ye(...B(st,b,1.23),...B(st,M,1.23),I,.59,0,D);for(let C=b+.28;C<M;C+=.47){const[q,j]=B(st,C,1.11),F=C<b+D?Tt(!0):void 0;ge(q,I-.1,j,.24,95,0,l,.072,{col:()=>new ot(.36,.45,.84),frac:.24,sc:h,size:.043}),F==null||F()}E==null||E()}{const b=Fe(22862540),M=new xo(2,2,2,27,9,6).toNonIndexed(),I=M.getAttribute("position");for(let se=0;se<I.count;se++){const Pe=I.getX(se),ue=I.getY(se),xe=I.getZ(se),pe=_t.smoothstep(ue,.35,1),Le=1-_t.smoothstep(Pe,-1,-.74),ye=1.63+1.49*Pe+Le*(.093*xe*xe+.06*pe),Ee=_t.smoothstep(ye,2.02,3.1),Be=1.29-.15*Le+.044*Math.sin(ye*5+xe)+.024*Math.cos(13*ye-xe)-.047*xe*xe,pt=_t.lerp(Be,1.46,Ee),et=ue===-1?-.01:.24+(pt-.24)*(.5+.5*ue),wt=_t.clamp(.235+.2*ye,.425,.835),ht=1-_t.smoothstep(et-wt,.03,.35),lt=1.284+xe*(.235-.042*pe-.046*Le)+.013*Math.sin(9*ye+ue),vt=_t.lerp(lt,1.23+.245*xe,Ee),nt=_t.lerp(vt,.984+.009*Math.sin(13*ye),ht*Math.max(0,-xe)),[At,Ct]=B(st,ye,nt);I.setXYZ(se,At,et,Ct)}M.computeVertexNormals(),x.push(M);const E=new R,D=new R,C=new R,q=new R,j=new R,F=new R,_=new R,O=new P0,ne=new R,J=new R,N=Fe(25402286),Y=Fe(22862541),V=new mo(E,D,C);for(let se=0;se<I.count;se+=3){E.fromBufferAttribute(I,se),D.fromBufferAttribute(I,se+1),C.fromBufferAttribute(I,se+2),V.getNormal(q);const Pe=-q.x*st.cx-q.z*st.cz,ue=-q.x*st.ax-q.z*st.az,xe=Math.max(.08,Pe,ue*1.52,q.y*.55),pe=Math.floor(685*Math.sqrt($)*V.getArea()*xe+b());for(let Le=0;Le<pe;Le++){_.lerpVectors(E,D,b()).lerp(C,1-Math.sqrt(b()));const[ye,Ee]=ct(st,_.x,_.z);if(_.y<Math.min(.87,Math.max(.45,.26+.2*ye)))continue;F.set(0,1,0),Math.abs(q.y)>.94&&F.set(1,0,0),F.cross(q).normalize().applyAxisAngle(q,N()*Math.PI);const Be=_t.smoothstep(_.y,.58,1.37),pt=_t.smoothstep(ye,2.16,3.1),et=_t.smoothstep(ye,.31,2.95)*(.36+.64*Be),wt=Mt(N,N()<.26+.55*et?2:1).multiplyScalar((v(N,.86,1.51)+.28*Be)*(1+.19*et));wt.r*=1+.28*Be+.21*et,wt.b*=1-.14*Be-.17*et;for(const ht of[-1,1]){j.copy(F).multiplyScalar(ht).addScaledVector(q,v(N,.27,.83)),j.y+=v(N,-.21,.16)+.25*Be,j.normalize(),ne.crossVectors(j,q).normalize().applyAxisAngle(j,v(N,-.62,.62)),O.makeBasis(ne,j,J.crossVectors(ne,j));const lt=.89*(Ee-.921);O.scale(J.setScalar(Math.min(lt,v(N,.049-.01*pt,.09-.025*pt)))).setPosition(_),f.add(O,wt.clone().multiplyScalar(v(N,.79,1.18)))}if(_.y>1.01&&Ee<1.26&&Y()<.031){const ht=new ot(.35,.48,.91).multiplyScalar(v(Y,.81,1.13));for(let lt=0;lt<4;lt++)rt(h,_.x,_.y,_.z,Y()*6,lt*2.4,Y()*6,v(Y,.024,.043),ht)}}}const ae=new xo(2,2,2,20,9,5).toNonIndexed(),X=ae.getAttribute("position");for(let se=0;se<X.count;se++){const Pe=X.getX(se),ue=X.getY(se),xe=X.getZ(se),pe=4.033+.941*Pe,Le=_t.smoothstep(pe,3.1,3.44),ye=_t.smoothstep(pe,3.77,4.38),Ee=ye*Math.sin(Math.PI*_t.clamp((pe-3.77)/1.31,0,1)),Be=xe*xe*_t.smoothstep(ue,.48,1),et=.588+(1.46+Le*(.029+.019*Math.sin(pe*9+xe)-.043*Be)+Ee*(.21-.109*Be+.016*Math.cos(21*pe))-.588)*(.5+.5*ue),wt=_t.smoothstep(et,.845,1.22),lt=1.23+(.245+Le*(.009*Math.sin(pe*11+ue)-.046*Be)+Ee*(.02-.08*ue*ue))*xe+Le*(.042-.018*ye)*(1-wt),[vt,nt]=B(st,pe,lt);X.setXYZ(se,vt,et,nt)}ae.computeVertexNormals(),x.push(ae);const oe=Fe(22862544),ve=Fe(22862555);for(let se=0;se<X.count;se+=3){V.setFromAttributeAndIndices(X,se,se+1,se+2),V.getNormal(q);const Pe=-q.x*st.cx-q.z*st.cz,ue=Math.max(0,Pe,q.y*.36),xe=Math.floor(1990*Math.sqrt($)*V.getArea()*ue+oe());for(let pe=0;pe<xe;pe++){_.lerpVectors(E,D,oe()).lerp(C,1-Math.sqrt(oe()));const[Le,ye]=ct(st,_.x,_.z);if(_.y<.865)continue;const Ee=_t.smoothstep(Le,3.82,4.49),Be=v(oe,.042,.067)+Ee*v(oe,.009,.032),pt=Math.min(Be,.88*(5.02-Le),.88*(ye-.922));if(pt<.029)continue;F.set(0,1,0),Math.abs(q.y)>.94&&F.set(1,0,0),F.cross(q).normalize().applyAxisAngle(q,oe()*6.28),j.copy(F).addScaledVector(q,v(oe,.36,1.12)),j.y+=v(oe,-.17,.56),j.normalize(),ne.crossVectors(j,q).normalize().applyAxisAngle(j,v(oe,-.58,.58)),O.makeBasis(ne,j,J.crossVectors(ne,j)),O.scale(J.setScalar(pt)).setPosition(_);const et=_t.smoothstep(_.y,.86,1.45),wt=_t.smoothstep(Le+.055*Math.sin(18*_.y),4.13,4.97),ht=Mt(oe,oe()<.81-.19*Ee?2:0);ht.r*=1.31+.19*et-.09*Ee,ht.b*=.78-.09*et+.12*Ee,ht.multiplyScalar((v(oe,.94,1.82)+et*.42)*(.8+.2*et)*(1-.35*wt)),f.add(O,ht),Pe>.55&&ve()<Ee*(.13+.32*wt)*et&&(j.applyAxisAngle(q,v(ve,1.45,3.17)),ne.crossVectors(j,q).normalize(),O.makeBasis(ne,j,J.crossVectors(ne,j)),O.scale(J.setScalar(pt*v(ve,.72,.98))).setPosition(_),f.add(O,ht.multiplyScalar(v(ve,1.15,1.45))))}}}for(const b of[-1,1]){const M=B(Ft,-.3,b*1.6),I=B(Ft,-3.7,b*1.6);Ye(...M,...I,b>0?1.1:.74,.68)}Ye(It.x0+.6,It.z1-.55,It.x1-2.2,It.z1-.55,.85,.7),Ye(It.x0+.5,It.z0+.8,It.x0+.5,It.z1-2.6,.95,.7),Ye(It.x0+1.2,It.z0+.5,It.x1-3,It.z0+.5,.8,.6);{const b=Math.round(9e3*$);for(let M=0;M<b;M++){const I=v(a,It.x0+.9,It.x1-.3),E=v(a,It.z0+.9,It.z1-1);if(Pn(I,E))continue;const D=new ot(v(a,.05,.1),v(a,.12,.2),v(a,.025,.045));rt(m,I,0,E,v(a,-.35,.35),a()*6.3,v(a,-.3,.3),v(a,.06,.11),D)}}for(const b of Qn.trees.slice(1)){const[M,I]=b.point;L(M,0,I,M,b.trunk+.54,I,.065,.04),ge(M,b.trunk+b.crownHeight/2,I,b.crown/2,960,1,l,.076),Q.push({x:M,z:I,r:.15})}for(const b of Wo.cypresses)Ge(b.at[0],b.at[1],b.height);for(const b of ns.planters){const M=b.id===Wo.lamp.bed?Tt(!0):void 0,I=(b.o[0]+b.o[1])/2;Ye(...B(D0,b.s[0],I),...B(D0,b.s[1],I),b.planting.height,.34);for(let E=b.s[0]+.2;E<b.s[1];E+=.37){const[D,C]=B(D0,E,I),q=b.id==="elena-south-east-bed-mouth"&&E<1.8,j=v(n0,1.14,1.38);ge(D,q?j-.075:j,C,q?.159:.245,126,0,l,.068,{col:()=>new ot(.85,.15,.025),frac:.12,sc:h,size:.044})}M==null||M()}{const b=Fe(23302358),M=Fe(23302367),I=new xo(2,2,2,32,10,4).toNonIndexed(),E=I.getAttribute("position");for(let pe=0;pe<E.count;pe++){const Le=E.getX(pe),ye=E.getY(pe),Ee=E.getZ(pe),Be=1-_t.smoothstep(Le,-1,-.72),pt=_t.smoothstep(ye,.38,1),et=3.51+1.64*Le+Be*.07*Ee*Ee-.035*(1-Be)*pt,ht=.097+(1.28-.94*Be+.042*Math.cos(6*et+Ee)+.026*Math.sin(15*et)-.042*Ee*Ee-.097)*(.5+.5*ye),lt=_t.smoothstep(ht,.16,.39),vt=.012*Math.sin(11*et+5*ye),nt=-1.125+.072*Ee+lt*(.041-.014*pt+vt+Ee*(.047-.021*pt-.021*Be)),[At,Ct]=B(D0,et,nt);E.setXYZ(pe,At,ht,Ct)}I.computeVertexNormals(),x.push(I);const D=new mo,C=new R,q=new R;for(let pe=0;pe<E.count;pe+=3){D.setFromAttributeAndIndices(E,pe,pe+1,pe+2),D.getNormal(C);const Le=C.x*D0.cx+C.z*D0.cz,ye=Math.max(Le,Math.abs(C.x*D0.ax+C.z*D0.az),C.y,0),Ee=Math.floor(D.getArea()*ye*2130*Math.sqrt($)+b());for(let Be=0;Be<Ee;Be++){q.lerpVectors(D.a,D.b,b()).lerp(D.c,1-Math.sqrt(b()));const[,pt]=ct(D0,q.x,q.z),et=Math.min(v(b,.052,.085),.87*(pt+1.222),.87*(q.y-.153));if(et<.036)continue;const wt=Mt(b,b()<.24?2:0).multiplyScalar(v(b,.86,1.53)+.32*q.y);if(rt(f,q.x,q.y,q.z,v(b,.34,2.57),b()*6.28,b()*6.28,et,wt),q.y>1.13&&Le>.2&&M()<.012)for(let ht=0;ht<4;ht++)rt(h,q.x,q.y,q.z,M()*6,ht*2.4,M()*6,.036,new ot(.87,.081,.018))}}const j=Fe(23302196),F=Wo.lamp,_=u.geo.getAttribute("position");for(const[pe,Le,ye]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ee=0;Ee<46;Ee++){const[Be,pt]=B(D0,pe+v(j,-.036,.036),Le+v(j,-.018,.018)),et=v(j,.54,1.18)*ye;Rs.set(-v(j,.16,1.08),2.4*Ee,v(j,-.3,.3),"YXZ"),ws.compose(ra.set(Be,.104,pt),js.setFromEuler(Rs),xs.setScalar(et));let wt=!0;for(let ht=0;ht<_.count;ht++){q.fromBufferAttribute(_,ht).applyMatrix4(ws);const[lt,vt]=ct(D0,q.x,q.z),nt=.094*et*Math.abs(_.getY(ht));if(vt-nt<-1.239||vt+nt>-.856||Math.hypot(lt-F.s,vt-F.o)<.096+nt||q.y-nt<.168&&(lt-nt<.982||vt-nt<-1.218||vt+nt>-1.032)){wt=!1;break}}wt&&u.add(ws,Mt(j,2).multiplyScalar(v(j,.71,1.85)))}const O=Fe(2265067);for(let pe=0;pe<24;pe++){const[Le,ye]=B(D0,1.143+v(O,-.012,.012),-1.541+v(O,-.012,.012)),Ee=v(O,.19,1.03);rt(u,Le,-.001,ye,-Ee,.55+v(O,-.23,.305),v(O,-.09,.09),v(O,.073,.114)+.033*Ee,Mt(O,2).multiplyScalar(v(O,.82,1.68)))}const ne=(pe,Le,ye)=>{const[Ee,Be]=B(D0,pe,Le);return new R(Ee,ye,Be)},J=Fe(22872330),N=new R,Y=(pe,Le,ye,Ee)=>L(pe.x,pe.y,pe.z,Le.x,Le.y,Le.z,ye,Ee),V=[1.848,-1.073,1.288];let ae=ne(1.88,-1.146,.096);for(const[pe,Le,ye,Ee]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...V,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Be=ne(pe,Le,ye);Y(ae,Be,.015,.011),ae=Be;for(let pt=0;pt<4;pt++){const et=pe-Ee*(1-.45*pt),wt=pt===0?-.963:v(J,-1.09,-.976),ht=ne(et,wt,ye+v(J,-.075,.156));Y(Be,ht,.007,.003);for(let lt=0;lt<Math.round(48*$);lt++)N.lerpVectors(Be,ht,J()),rt(l,N.x,N.y,N.z,J()*3,2.4*lt,J()*6,v(J,.038,.081),Mt(J).multiplyScalar(v(J,.92,1.64)));if(pt===0&&(ye<.4||ye>1.2))for(let lt=0;lt<9;lt++)N.lerpVectors(Be,ht,v(J,.7,1)),rt(h,N.x,N.y,N.z,2.4*lt,J()*6,J()*6,v(J,.023,.043),new ot(.92,v(J,.035,.14),.012))}}const X=Fe(22872358),oe=(pe,Le,ye,Ee=1)=>{const Be=new R,pt=new R,et=new R,wt=new R,ht=new R,lt=new P0;let vt=X()*Math.PI;for(const[nt,At,Ct]of Le){const Yt=ne(nt,At,Ct);Y(pe,Yt,ye,.76*ye),ye*=.76,Be.subVectors(Yt,pe).normalize();const c0=.011/($*pe.distanceTo(Yt));for(let Nt=c0*X();Nt<1;Nt+=c0*v(X,.49,1.69)){N.lerpVectors(pe,Yt,Nt),vt+=v(X,.88,2.18),pt.set(0,1,0),Math.abs(Be.y)>.93&&pt.set(1,0,0),pt.cross(Be).normalize().applyAxisAngle(Be,vt);const Kt=Ee*v(X,.039,.067)*(.83+Math.min(.25,55*ye));for(const x0 of[-1,1]){et.copy(pt).multiplyScalar(x0).applyAxisAngle(Be,v(X,-.35,.35)),et.addScaledVector(Be,v(X,.16,.85)),et.y+=v(X,-.24,.42),et.normalize(),wt.crossVectors(et,Be).normalize().applyAxisAngle(et,v(X,-.89,.89)),lt.makeBasis(wt,et,ht.crossVectors(wt,et)),lt.scale(ht.setScalar(Kt*v(X,.72,1.07))).setPosition(N);const M0=Mt(X,X()<.3?2:0).multiplyScalar(v(X,.79,1.53));l.add(lt,M0)}}pe=Yt}return pe},ve=oe(ne(...V),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),se=oe(ve,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Pe=oe(ve,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);oe(se,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),oe(se,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ue=oe(ne(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),xe=oe(ue,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);oe(ue,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),oe(ue,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),oe(xe,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),oe(xe,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),oe(xe,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),oe(Pe,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),oe(Pe,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const b of Va){const[M,I,E,D]=b;for(let C=0;C<3800*$;C++){const q=a(),j=a(),F=V=>(1-j)*(M[V]+(I[V]-M[V])*q)+j*(D[V]+(E[V]-D[V])*q),_=F(0),O=F(1),ne=v(a,-.38,.38),J=a()*6.28,N=v(a,.035,.076),Y=Mt(a,2);Math.hypot(_+154.68,O-61.42)<.445||rt(m,_,.098,O,ne,J,0,N,Y)}}{const b=Fe(23422539);for(let M=0;M<3;M++){const I=M*2.4;for(let E=0;E<5;E++){const D=I+v(b,-.35,.39),C=.094+.016*E+v(b,-.007,.007),q=new vo(1,0);q.scale(v(b,.013,.027),v(b,.007,.014),v(b,.021,.043)),q.rotateY(D+v(b,-.82,.82)),q.translate(d0+C*Math.sin(D),.095,Vt+C*Math.cos(D)),z.push(q)}}for(let M=0;M<37;M++){const I=b()*Math.PI*2,E=v(b,.137,.257),D=d0+E*Math.sin(I),C=Vt+E*Math.cos(I),q=b()<.39,j=Math.floor(v(b,3,8));for(let F=0;F<j;F++){const _=q?new ot(.29,.19,.058):Mt(b,2),O=v(b,.022,.047);Rs.set(v(b,.43,1.26),I+F*2.4,v(b,-.21,.21),"YXZ"),ra.set(D+v(b,-.009,.009),.097,C+v(b,-.009,.009)),xs.set(O*v(b,1.55,2.65),O,O),m.add(ws.compose(ra,js.setFromEuler(Rs),xs),_.multiplyScalar(v(b,.61,1.32)))}}}for(const b of[-1,1]){const[M,I]=B(g0,-1.55,b*1.34);for(let C=0;C<24;C++)rt(c,M,jt+.08,I,-v(n0,.14,.83),C*2.4,0,v(n0,.65,1.42),Mt(n0,0));const[E,D]=B(g0,ao-1.65,b*.83);P.obox(E,D,1,0,.013,.013,2.82,3.46),ge(E,2.78,D,.36,325,1,l,.075);for(let C=0;C<6;C++){const q=C*2.39;for(let j=0;j<11;j++)rt(l,E+Math.cos(q)*.22,2.73-j*.05,D+Math.sin(q)*.22,2.1,q+j,0,.135,Mt(n0,0))}}ke(-122.57,81.95,7.1),We(-138.07,82.45,4.3,2.2,!0),We(-142.07,86.45,5.7,3.4,!1),We(-139.07,98.45,5.5,2.6,!1);for(const[b,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Ke(b,M,2.6);Ye(-138.64,90.42,-134.84,98.71,1.44,.8);for(let b=0;b<32;b++){const M=b/32,I=-138.39+M*3.68,E=90.36+M*8.22;ge(I,v(n0,1.27,1.48),E,v(n0,.21,.32),90,1,l,.085,{col:()=>new ot(.71,.024,.04),frac:.085,sc:h,size:.057})}Ye(-134.96,98.59,-136.61,99.59,1.42,.66);for(let b=0;b<9;b++)ge(-134.95-b*.2,1.37,98.66+b*.12,.235,80,1,l,.08,{col:()=>new ot(.71,.024,.04),frac:.09,sc:h,size:.055});Ye(-135.95,83.3,-125,82.1,1.15,.65),Ye(-124.9,82.1,-118.3,83.5,1.14,.69),Ye(-118.2,86.22,-117.1,93.57,1.04,.85),Ye(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[b,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Ke(b,M,2.38);We(-112.4,84.9,5.7,3.3,!1),ke(-111.8,89.3,8.7),Ge(-115.2,86.8,5.4);const Ne=Fe(23612202);for(const b of[-1,1]){const M=(q,j,F)=>{const[_,O]=B(He,C0.a0+q,b*j);return[_,Xe+F,O]},I=M(.58,1.18,0),E=M(.26,1.09,1.19),D=M(.205,.99,2.28);L(...I,...E,.031,.019),L(...E,...D,.019,.013);const C=b>0?6:3;for(let q=0;q<C;q++){const j=.24+.77*q/(C-1),F=b>0&&(q===2||q===4||q===5),_=M(.095,j+.08,2.47+Ne()*.055),O=M(-.21,j,F?2.74+Ne()*.26:2.45+Ne()*.12);L(...D,..._,.01,.007),L(..._,...O,.007,.004);const ne=M(-.25,j-.08,O[1]-Xe-.16);L(...O,...ne,.004,.002);for(const[J,N]of[[_,O],[O,ne]])for(let Y=0;Y<29*$;Y++){const V=Ne(),ae=J[0]+V*(N[0]-J[0]),X=J[1]+V*(N[1]-J[1]),oe=J[2]+V*(N[2]-J[2]);rt(l,ae,X,oe,Ne()*3,Y*2.4,Ne()*6,v(Ne,.064,.125),Mt(Ne,1).multiplyScalar(v(Ne,.78,1.68))),F&&Y%4===0&&rt(i,ae,X,oe,Ne()*6,Ne()*6,Ne()*6,.078,Go(Ne))}}}const yt=Fe(2361),Rt=(b,M,I=.065)=>{const[E,D]=B(He,C0.a1-I,b);return[E,Xe+M,D]},$t=Rt(-.74,.65),xt=Rt(-.49,1.06);L(...Rt(-1.09,0,.2),...$t,.026,.018),L(...$t,...xt,.018,.012);for(const b of[-.96,-.69,-.38,-.16,.31,.72,.94]){const M=Rt(b*.78-.13,v(yt,1.43,1.89)),I=Rt(b,v(yt,1.94,2.24),.1);L(...xt,...M,.008,.005),L(...M,...I,.005,.002);for(let E=0;E<42*$;E++){const D=yt(),C=M[0]+D*(I[0]-M[0]),q=M[1]+D*(I[1]-M[1]),j=M[2]+D*(I[2]-M[2]);rt(l,C,q,j,yt()*3,E*2.4,yt()*6,v(yt,.055,.098),Mt(yt,1))}}const Dt=(b,M,I,E,D,C,q)=>{const j=M<0||b<0,F=j?.138:.385,_=Fe(q),O=new vo(1,3),ne=O.getAttribute("position"),J=ae=>Math.sign(ae)*Math.pow(Math.abs(ae),j?.47:.86),N=F+D*.42;for(let ae=0;ae<ne.count;ae++){const X=ne.getX(ae),oe=ne.getY(ae),ve=ne.getZ(ae),se=Math.sin(8*X+4*oe+12*ve+q),Pe=M+E*J(ve),[ue,xe]=B(l0,-b+I*J(X)+.0101*Pe,Pe);ne.setXYZ(ae,ue,N+D*J(oe)*(.58+.045*se),xe)}O.computeVertexNormals(),x.push(O);const Y=new R,V=new R;for(let ae=0;ae<C*$;ae++){const X=3*Math.floor(_()*ne.count/3);if(Y.fromBufferAttribute(ne,X).lerp(V.fromBufferAttribute(ne,X+1),_()),Y.lerp(V.fromBufferAttribute(ne,X+2),1-Math.sqrt(_())),Y.y<(j?.198:F+.004))continue;const oe=_t.smoothstep(Y.y,N,F+D),ve=Mt(_,1).multiplyScalar(v(_,.65,1.28)+.46*oe);j||ve.multiplyScalar(.68),ve.r*=1.18+.3*oe,rt(f,Y.x,Y.y,Y.z,v(_,.25,1.82),ae*2.4,_()*6.28,v(_,.036,j?.063:.074),ve)}};Dt(1.128,-1.347,.162,.382,.235,2950,28001),Dt(1.38,-1.128,.205,.161,.224,1820,28002),Dt(1.17,1.27,.16,.22,.13,400,29671),Dt(1.46,1.55,.21,.18,.16,460,29672),Dt(1.23,1.91,.19,.22,.19,510,29673);for(const[b,[M,I,E,D]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Dt(-1.15,M,E,I,D,610,21970+b);const Gt=Fe(2197),i0=Fe(2799),m0=[],W0=(b,M,I)=>{const[E,D]=B(l0,b+.0101*M,M);return new R(E,I,D)},V0=(b,M,I)=>{L(b.x,b.y,b.z,M.x,M.y,M.z,I?.005:.009,.002,I?S:m0);const E=new R,D=Math.round((I?16:24)*$);for(let C=0;C<D;C++){E.lerpVectors(b,M,.09+.91*(C+1)/D);const q=I?v(i0,.22,1.44):v(i0,1.32,2.68),j=I?v(i0,.031,.068):v(i0,.075,.148),F=Mt(i0,1).multiplyScalar(v(i0,.54,1.26));I?F.multiply(new ot(1.74,1.11,1.44)):F.multiply(new ot(1.48,1.23,1.06)),rt(I?f:l,E.x,E.y,E.z,q,2.4*C,i0()*6.28,j,F)}};for(let b=0;b<28;b++){const M=-1.53+b*.112,I=W0(1.15,M,.115),E=W0(v(Gt,1.1,1.19),M,v(Gt,.19,.28));L(I.x,I.y,I.z,E.x,E.y,E.z,.014,.009);for(let D=0;D<6;D++){const C=W0(v(Gt,1.01,1.3),M+v(Gt,-.096,.096),v(Gt,.34,.43)+.027*Math.cos(b*.45));V0(E,C,!0)}}const N0=b=>De(b.map(([M,I,E,D])=>{const C=W0(M,I,E),[q,j]=ct(He,C.x,C.z);return[q,j,E,D]}),m0),h0=[N0([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),N0([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];N0([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),N0([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),N0([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),N0([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const v0=Fe(21972799);for(const[b,M]of h0.entries()){const I=b===0?11:31;for(let E=0;E<I;E++){const D=M.getPointAt((b===0?.59:.38)+(b===0?.41:.62)*E/(I-1)),[C,q]=ct(l0,D.x,D.z),j=W0(v(Gt,1.38,1.66),q+v(Gt,-.13,.13),D.y+v(Gt,-.33,.26));V0(D,j,!1);const F=D.clone().lerp(j,.64);V0(F,W0(C-.0101*q-.12,q+v(Gt,-.16,.16),j.y+.14),!1);const _=2+Math.floor(4*v0());for(let O=0;O<_;O++){const ne=D.clone().lerp(j,v(v0,.22,.98)),J=W0(v(v0,1.26,1.62),q+v(v0,-.12,.12),ne.y+v(v0,-.23,.09));V0(ne,J,!1)}}}{const b=ia.walls.find(N=>N.id===Wo.sign.wall),[M,I]=b.points,E=Jt(M,[I[0]-M[0],I[1]-M[1]]),D=(N,Y,V)=>{const[ae,X]=B(E,N,-b.thickness/2-V);return new R(ae,Y,X)},C=Fe(23422286),q=Fe(22862342),j=(N,Y,V,ae,X)=>{L(N.x,N.y,N.z,Y.x,Y.y,Y.z,V,ae);const oe=new R;for(let ve=0;ve<Math.round(X*$);ve++){oe.lerpVectors(N,Y,C());const se=Mt(C,1).multiplyScalar(v(C,.85,1.72));rt(l,oe.x,oe.y,oe.z,v(C,.44,2.62),ve*2.4,v(C,-.8,.8),v(C,.041,.083),se)}},F=D(1.76,.064,.29),_=D(1.65,.52,.139),O=D(1.71,.93,.115),ne=D(1.44,1.34,.136);j(F,_,.026,.019,8),j(_,O,.019,.014,16),j(O,ne,.014,.009,25);const J=[[ne,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ne,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[O,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[_,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[N,Y]of J){let V=N;for(const[ae,[X,oe]]of Y.entries()){const ve=D(X,oe,v(C,.11,.195));j(V,ve,.009-.0014*ae,.006-.001*ae,ae===0?19:10);const se=D(X+.04,oe+v(C,-.07,.054),v(C,.2,.26));j(ve,se,.003,.001,12);const Pe=oe>1?5:3;for(let ue=0;ue<Pe;ue++){const xe=V.clone().lerp(ve,(ue+.5)/Pe),[pe]=ct(E,xe.x,xe.z),Le=D(pe+v(q,-.035,.075),Math.min(1.51,xe.y+v(q,-.108,.072)),v(q,.206,.312));j(xe,Le,.003,.001,29)}V=ve}}for(let N=0;N<52;N++){const Y=D(v(C,1.42,1.95),.07,v(C,.255,.36)),V=D(v(C,1.16,2.17),v(C,.24,.56),v(C,.15,.56));j(Y,V,.007,.002,23)}}{const b=Fe(228719),M=Fe(228759),I=new vo(1,2),E=I.getAttribute("position"),D=N=>Math.sign(N)*Math.pow(Math.abs(N),.65);for(let N=0;N<E.count;N++){const Y=D(E.getX(N)),V=D(E.getY(N)),ae=D(E.getZ(N)),[X,oe]=B(G,-1.014+.29*Y,-.952+.052*ae),ve=.348-.045*Y+.014*Math.sin(7*Y+3*ae);E.setXYZ(N,X,.052+(.5+.5*V)*(ve-.052),oe)}I.computeVertexNormals(),x.push(I);for(const[N,Y]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let V=0;V<9;V++){const[ae,X]=B(G,N+v(b,-.021,.021),v(b,-.974,-.935)),oe=V%3-1,[ve,se]=B(G,N+v(b,-.038,.043),-.948+oe*.047+v(b,-.013,.013)),Pe=Y+v(b,-.032,.023)-.022*Math.abs(oe);L(ae,0,X,ve,Pe,se,.003,.001);for(let ue=0;ue<3;ue++)rt(l,ve,Pe,se,v(b,.46,1.37),V*1.84+ue*2.14,v(b,-.49,.49),v(b,.029,.048),Mt(b,2))}const C=new mo,q=new R,j=new R,F=new R,_=new R,O=new R,ne=new P0,J=Fe(228764);for(let N=0;N<E.count;N+=3){C.setFromAttributeAndIndices(E,N,N+1,N+2).getNormal(j);const Y=-j.x*G.cx-j.z*G.cz,V=j.x*G.ax+j.z*G.az,ae=Math.max(.09,Y,-V,.87*j.y),X=Math.floor(5400*Math.sqrt($)*C.getArea()*ae+M());for(let oe=0;oe<X;oe++){q.lerpVectors(C.a,C.b,M()).lerp(C.c,1-Math.sqrt(M()));const ve=q.y<.177;if(ve&&(q.y<.074||Y<.15))continue;const se=ve?J:M;F.set(0,1,0),Math.abs(j.y)>.95&&F.set(1,0,0),F.cross(j).normalize().applyAxisAngle(j,se()*6.28).addScaledVector(j,v(se,.29,.96)).normalize(),_.crossVectors(F,j).normalize().applyAxisAngle(F,v(se,-.64,.64)),ne.makeBasis(_,F,O.crossVectors(_,F));const[Pe,ue]=ct(G,q.x,q.z),xe=Math.min(v(se,.037,.059),.88*(Pe+1.356),.88*(-.818-ue)),pe=Mt(se,2).multiplyScalar(v(se,.65,1.31)+.48*_t.smoothstep(q.y,.21,.39));pe.r*=1.23,pe.b*=.63,l.add(ne.scale(O.setScalar(xe)).setPosition(q),pe)}}}{const b=Fe(23582367),M=Fe(21962245),I=(Y,V,ae)=>{const[X,oe]=B(G,Y,V);return new R(X,ae,oe)},E=Y=>{De(Y.map(([oe,ve,se,Pe])=>{const[ue,xe]=ct(He,...B(G,oe,ve));return[ue,xe,se,Pe]}),m0);const[V,ae,X]=Y[Y.length-1];return I(V,ae,X)},D=(Y,V,ae,X)=>L(Y.x,Y.y,Y.z,V.x,V.y,V.z,ae,X,m0);E([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const C=E([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),q=E([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),j=E([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),F=[[C,-.862,.51,2.72],[C,-.96,.73,2.98],[C,-1.18,.64,3.18],[C,-1.29,.91,2.92],[C,-1.33,.37,3.14],[j,-1.13,1.09,3.22],[j,-1.39,.82,3.435],[j,-1.63,.51,3.43],[j,-1.71,1.1,3.16],[j,-1.89,.81,3.448],[q,-1.66,.56,2.81],[q,-1.93,.42,3.15],[q,-2.18,.59,3.01],[q,-2.12,.88,3.31],[q,-2.02,1.09,2.94],[q,-1.99,.56,2.76],[C,-1.21,.65,2.635],[j,-1.66,.69,3.2],[q,-1.99,.59,3.3]],_=new R;for(const[Y,V,ae,X]of F){const oe=I(V,ae,X);D(Y,oe,v(b,.009,.015),.006);for(let ve=0;ve<12;ve++){const se=ve*2.4+v(b,-.44,.44),Pe=v(b,.072,.213),ue=Y.clone().lerp(oe,v(b,.26,.98)),xe=X+v(b,-.12,.186),pe=Math.max(Math.min(xe,ue.y)<2.98?.444:.22,ae+Pe*Math.cos(se)),Le=I(V+Pe*Math.sin(se),pe,xe);D(ue,Le,.004,.002);const ye=_t.smoothstep(xe,2.68,3.49),Ee=Math.round(42*$);for(let Be=0;Be<Ee;Be++){const pt=Math.sqrt((Be+M())/Ee);_.lerpVectors(ue,Le,pt);const et=ye*pt,wt=Mt(M,M()<.39+.61*et?2:1).multiplyScalar(v(M,.73,1.48)+et*1.17);wt.r*=1.05+.51*et,rt(l,_.x,_.y,_.z,v(M,.38,2.65)-.29*et,se+2.4*Be,M()*6.28,v(M,.05,.091),wt)}}}const O=I(-1.64,.36,3.124),ne=I(-1.48,-.05,3.018),J=I(-1.454,-.247,2.862);D(j,O,.014,.011),D(O,ne,.011,.009),D(ne,J,.009,.008);const N=Fe(21962248);for(const[Y,V,ae,X]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const oe=I(Y,V,ae);D(J,oe,.007,.004);for(let ve=0;ve<7;ve++){const se=2.4*ve,Pe=J.clone().lerp(oe,v(N,.31,.98)),ue=I(Y+X*Math.cos(se),V+.038*Math.sin(se),ae+v(N,-.107,.073));D(Pe,ue,.003,.0015);const xe=Math.round(34*$);for(let pe=0;pe<xe;pe++){_.lerpVectors(Pe,ue,Math.sqrt((pe+N())/xe));const Le=Mt(N,N()<.39?2:1).multiplyScalar(v(N,.73,1.48));rt(l,_.x,_.y,_.z,v(N,.87,2.73),se+pe*2.4,N()*6.28,v(N,.043,.079),Le)}}}}{const b=Fe(21962287),M=Fe(22872197),I=(J,N,Y)=>{const[V,ae]=B(G,J,-Y);return new R(V,N,ae)},E=(J,N,Y,V)=>L(J.x,J.y,J.z,N.x,N.y,N.z,Y,V),D=I(1.13,.31,.34),C=I(1.19,1.39,.27),q=I(1.04,1.67,.236),j=I(.82,2.08,.268);E(D,C,.032,.022),E(C,q,.022,.016),E(q,j,.016,.011);const F=[[j,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[j,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[q,[[.81,1.92],[.69,1.86],[.65,1.61]]],[C,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[j,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[j,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[q,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[J,N]of F){let Y=J;for(const[V,[ae,X]]of N.entries()){const oe=I(ae,X,v(b,.295,.359));E(Y,oe,.011-.0015*V,.009-.0014*V);const ve=X>2.3?10:4;for(let se=0;se<ve;se++){const Pe=Y.clone().lerp(oe,(se+.5)/ve),ue=I(ae+v(b,-.018,.098),X+v(b,Math.abs(ae)<.46?-.01:-.075,.132),v(b,.326,.459));E(Pe,ue,.004,.0018);const xe=new R;for(let Le=0;Le<Math.round(9*$);Le++)xe.lerpVectors(Pe,ue,M()),rt(l,xe.x,xe.y,xe.z,v(M,.42,2.41),Le*2.4,M()*6.28,v(M,.048,.103),Mt(M,1));if(se%4===0)continue;const pe=Go(M);for(let Le=0;Le<Math.round(13*$);Le++)xe.lerpVectors(Pe,ue,v(M,.42,1)),rt(i,xe.x,xe.y,xe.z,M()*6,M()*6,M()*6,v(M,.027,.059),pe.clone().multiplyScalar(v(M,.65,1.34)))}Y=oe}}const _=Fe(228741),O=Fe(219641),ne=[[j,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[j,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[q,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[q,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[j,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[j,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[j,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[J,N]of ne){let Y=J;for(const[V,ae]of N){const X=I(V,ae,v(_,.355,.452));E(Y,X,Y===J?.016:.01,.007);for(let oe=0;oe<8;oe++){const ve=Y.clone().lerp(X,(oe+.5)/8),[se]=ct(G,ve.x,ve.z),Pe=v(_,-.132,.205),ue=I(se+v(_,-.094,.094),Math.max(Math.abs(se)<.6?2.56:0,ve.y+Pe),v(_,.367,.592));E(ve,ue,.004,.0015);const xe=new R;for(let pe=0;pe<Math.round(24*$);pe++)xe.lerpVectors(ve,ue,O()),rt(l,xe.x,xe.y,xe.z,v(O,.32,2.7),pe*2.4,O()*6,v(O,.046,.091),Mt(O).multiplyScalar(v(O,.86,1.72)));if(_()<.17)for(let pe=0;pe<6;pe++)xe.lerpVectors(ve,ue,v(O,.7,1)),rt(i,xe.x,xe.y,xe.z,O()*6,O()*6,O()*6,v(O,.026,.051),Go(O))}Y=X}}}{const b=Fe(22872196),M=new vo(1,7),I=M.getAttribute("position"),E=V=>Math.sign(V)*Math.pow(Math.abs(V),.58);for(let V=0;V<I.count;V++){const ae=I.getX(V),X=I.getY(V),oe=I.getZ(V),ve=.014*Math.sin(13*ae+9*oe+8*X),se=E(X),Pe=.068*Math.sin(5*ae+1.7*oe)+.044*Math.cos(8*oe-3*ae),ue=.86+.545*se+(.5+.5*se)*Pe,xe=_t.smoothstep(se,-.96,-.08),pe=_t.smoothstep(ue,.427,.62),Le=pe*_t.smoothstep(ae,-.14,.75),ye=1.145+.125*xe+E(ae)*(.47+.111*xe+ve-.055*se*se)+Le*(.269-.062*se+.026*Math.cos(8*oe+4*X)),Ee=-.56-.04*xe+E(oe)*(.291+.024*xe+ve-.052*se*se)-pe*(.042+.029*Math.max(0,-oe))-.026*Le,[Be,pt]=B(G,ye,Ee);I.setXYZ(V,Be,ue,pt)}M.computeVertexNormals(),x.push(M);const D=new R,C=new R,q=V=>{const ae=3*Math.floor(V()*I.count/3);D.fromBufferAttribute(I,ae).lerp(C.fromBufferAttribute(I,ae+1),V()),D.lerp(C.fromBufferAttribute(I,ae+2),1-Math.sqrt(V()))};for(let V=0;V<Math.round(4900*$);V++){if(q(b),D.y<.522)continue;const ae=_t.smoothstep(D.y,.34,1.4),X=Mt(b,2).multiplyScalar(v(b,.75,1.46)+ae*.69);rt(l,D.x,D.y,D.z,v(b,.12,2.36),V*2.4,b()*6.28,v(b,.052,.082),X)}const j=Fe(22872143),F=Fe(21962328);for(let V=0;V<38;V++){const ae=.783+.835*(V+j())/38,X=.303*_t.smoothstep(ae,1.4,1.61),oe=.815+.0635*Math.floor(V/3),ve=-.81-.079*(oe-.775),[se,Pe]=B(G,oe,ve),[ue,xe]=B(G,oe+.018*Math.sin(31*oe),ve-.019),pe=.453+.012*Math.sin(22*oe);V%3===0&&L(se,.349,Pe,ue,pe,xe,.009,.006);const Le=ae+X+v(j,-.07,.117),[ye,Ee]=B(G,Le,v(j,-.968,-.922)),Be=v(j,.524,.736),pt=-1.04-.18*_t.smoothstep(ae,.82,1.58)+.265*_t.smoothstep(ae+X,1.4,1.54),[et,wt]=B(G,ae+X+v(F,-.055,.05),pt+v(F,.008,.083)),ht=v(F,.465,.505);L(ue,pe,xe,et,ht,wt,.004,.003),L(et,ht,wt,ye,Be,Ee,.003,.002);for(let lt=0;lt<Math.round(37*$);lt++){const vt=j(),nt=Mt(j,j()<.44?2:0).multiplyScalar(v(j,.82,1.51)),At=vt<.43?vt/.43:(1-vt)/.57,Ct=ht+At*((vt<.43?pe:Be)-ht);rt(f,et+At*((vt<.43?ue:ye)-et),Ct,wt+At*((vt<.43?xe:Ee)-wt),v(j,.31,2.24),lt*2.4,j()*6,Math.min(.82*(Ct-.425),v(j,.043,.079)),nt)}}const _=Fe(25402196),O=Fe(21962286);for(let V=0;V<340;V++){q(O);const[ae,X]=ct(G,D.x,D.z);if(D.y<.76||ae>.89||X>-.51)continue;const[oe,ve]=B(G,Math.max(.592,ae-v(O,.08,.175)),X-.066),se=D.y+v(O,-.018,.131);L(D.x,D.y,D.z,oe,se,ve,.005,.002);for(let Pe=0;Pe<Math.round(15*$);Pe++){const ue=O();rt(f,D.x+(oe-D.x)*ue,D.y+(se-D.y)*ue,D.z+(ve-D.z)*ue,v(O,.27,2.1),Pe*2.4,O()*6,v(O,.045,.073),Mt(O,2))}if(V%2)for(let Pe=0;Pe<5;Pe++)rt(f,oe,se,ve,O()*6,Pe*2.4,O()*6,v(O,.023,.045),Mt(_,2))}const ne=Fe(21962327);for(let V=0;V<192;V++){q(ne);const[ae,X]=ct(G,D.x,D.z);if(D.y<.55||X>-.77&&D.y<1.25)continue;const[oe,ve]=B(G,ae+v(ne,-.024,.024),Math.max(-1.023,X-(X<-.77?.044:.016))),se=D.y+v(ne,.012,.061);L(D.x,D.y,D.z,oe,se,ve,.004,.002);const Pe=3+Math.floor(ne()*4),ue=X<-.83&&ae>.89&&se>.77&&se<1.24&&(ae>1.58||V%2===0),xe=Math.abs(ae-.85)<.035&&se>1.3&&se<1.4&&X>-.86&&X<-.68||Math.abs(ae-1.71)<.08&&se>1.37&&X>-.8&&X<-.71;for(let pe=0;pe<Pe;pe++){const Le=v(ne,.68,1.25),ye=ue?new ot(.49*Le,.63*Le,.99*Le):Mt(_,2).multiplyScalar(Le);xe&&ye.setRGB(.42*Le,.56*Le,.95*Le),rt(ue?h:f,oe,se,ve,v(ne,.15,2.45),pe*2.4+V,ne()*6.28,v(ne,.021,.044),ye)}}const J=Fe(22872146),N=new Vr,Y=new mo;N.direction.set(G.cx,0,G.cz);for(const[V,ae]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[X,oe]=B(G,V+v(J,-.036,.051),-1.12);N.origin.set(X,ae-.052,oe);let ve=1/0;for(let xe=0;xe<I.count;xe+=3)Y.setFromAttributeAndIndices(I,xe,xe+1,xe+2),N.intersectTriangle(Y.a,Y.b,Y.c,!1,C)&&(ve=Math.min(ve,C.distanceTo(N.origin)));if(!Number.isFinite(ve))continue;N.at(ve,D);const[se,Pe]=B(G,V,v(J,-1.026,-1.011));L(D.x,D.y,D.z,se,ae,Pe,.0038,.002);for(let xe=0;xe<8;xe++){const pe=(xe+J())*.096,Le=Mt(J,2).multiplyScalar(v(J,.83,1.38));rt(f,D.x+pe*(se-D.x),D.y+pe*(ae-D.y),D.z+pe*(Pe-D.z),v(J,.33,2.18),xe*2.4,J()*6,v(J,.029,.046),Le)}const ue=4+Math.floor(4*J());for(let xe=0;xe<ue;xe++){const pe=2.4*xe,Le=.025*Math.sqrt(xe/ue),[ye,Ee]=B(G,V+Le*Math.cos(pe),-1.036),Be=ae+Le*Math.sin(pe);L(se,ae,Pe,ye,Be,Ee,.0016,.001);const pt=v(J,.89,1.38);rt(h,ye,Be,Ee,v(J,.69,1.84),v(J,-.43,1.44),pe,v(J,.016,.027),new ot(.46*pt,.61*pt,1.04*pt))}}}const T0=new vo(1,4);{const b=G,M=Fe(21962287),I=Fe(2287591),E=T0,D=E.getAttribute("position"),C=V=>Math.sign(V)*Math.pow(Math.abs(V),.66);for(let V=0;V<D.count;V++){const ae=D.getX(V),X=D.getY(V),oe=D.getZ(V),ve=.018*Math.sin(7*ae+9*oe+5*X),se=1-.24*_t.smoothstep(X,-.36,.91),[Pe,ue]=B(b,-1-.035*X+C(ae)*(.251+ve)*se,-.43+C(oe)*(.134+ve)*se);D.setXYZ(V,Pe,.815+C(X)*(.462+ve)-.044*ae+.028*oe,ue)}E.computeVertexNormals(),x.push(E);const q=E.getAttribute("normal"),j=new R,F=new R,_=new R,O=new R,ne=new R,J=new R,N=new P0,Y=new mo;for(let V=0;V<D.count;V+=3){Y.setFromAttributeAndIndices(D,V,V+1,V+2),_.fromBufferAttribute(q,V);const ae=-_.x*b.cx-_.z*b.cz,X=.18+.82*_t.smoothstep(ae,-.45,.68),oe=Math.floor(Y.getArea()*X*2950*Math.sqrt($)+M());for(let ve=0;ve<oe;ve++){if(j.lerpVectors(Y.a,Y.b,M()).lerp(Y.c,1-Math.sqrt(M())),j.y<.458)continue;O.set(0,1,0),Math.abs(_.y)>.94&&O.set(1,0,0),O.cross(_).normalize().applyAxisAngle(_,M()*Math.PI);const se=_t.smoothstep(j.y+v(M,-.108,.108),.68,1.32),Pe=_t.smoothstep(.55*_.y+.36*ae+v(I,-.42,.42),-.25,.93),ue=Mt(M,2).multiplyScalar(v(M,.58,1.12)+.72*Pe+.19*se);ue.r*=1.08+.34*Pe,ue.b*=.61,j.y>1.17&&M()<.1&&ue.setRGB(.37,.13,.036);for(const xe of[-1,1]){ne.copy(O).multiplyScalar(xe).applyAxisAngle(_,v(I,-.51,.51)).addScaledVector(_,v(M,.26,1.08)),ne.y+=v(M,-.27,.31)+.54*se,ne.normalize(),J.crossVectors(ne,_).normalize().applyAxisAngle(ne,v(M,-.78,.78)),N.makeBasis(J,ne,F.crossVectors(J,ne));const pe=v(M,.03,.051+.007*se)*(.93+.18*Pe)*_t.smoothstep(j.y,.39,.49);N.scale(F.set(pe*v(I,.68,1.05),pe,pe)).setPosition(j),f.add(N,ue.clone().multiplyScalar(v(M,.64,1.26)))}}}}if(ie){const b=ie.getAttribute("position"),M=new R,I=new R,E=new mo,D=new R,C=new R,q=new R,j=new P0,F=Fe(246422651);for(let _=0;_<b.count;_+=3){E.setFromAttributeAndIndices(b,_,_+1,_+2).getNormal(I);const O=I.x*st.cx+I.z*st.cz,ne=I.x*st.ax+I.z*st.az,J=Math.floor(2380*Math.sqrt($)*E.getArea()*Math.max(ne,O,I.y,0)+F());for(let N=0;N<J;N++){M.lerpVectors(E.a,E.b,F()).lerp(E.c,1-Math.sqrt(F()));const[Y,V]=ct(st,M.x,M.z);if(M.y<.164||V<-1.666||Y<-3.627)continue;const ae=Mt(F,2).multiplyScalar(v(F,1.05,1.84)+.39*Math.max(0,I.y));ae.r*=1.23,ae.b*=.78,D.set(0,1,0),Math.abs(I.y)>.94&&D.set(1,0,0),D.cross(I).normalize().applyAxisAngle(I,F()*6.28).addScaledVector(I,v(F,.25,.98)).normalize(),C.crossVectors(D,I).normalize().applyAxisAngle(D,v(F,-.63,.63)),j.makeBasis(C,D,q.crossVectors(C,D));const X=Math.min(v(F,.059,.094),.88*(-V-.944));f.add(j.scale(q.set(1.18*X,X,X)).setPosition(M),ae)}}}{const b=T0.getAttribute("position"),M=Fe(23272287),I=new mo,E=new R,D=new R,C=new R,q=new R,j=new R,F=new P0;for(let _=0;_<b.count;_+=3){if(I.setFromAttributeAndIndices(b,_,_+1,_+2).getNormal(D),Math.min(I.a.y,I.b.y,I.c.y)>.52)continue;const O=Math.floor(5100*Math.sqrt($)*I.getArea()+M());for(let ne=0;ne<O;ne++){if(E.lerpVectors(I.a,I.b,M()).lerp(I.c,1-Math.sqrt(M())),E.y<.405||E.y>.52)continue;const[J,N]=ct(G,E.x,E.z);if(N>-.35)continue;const Y=Math.min(v(M,.049,.086),.78*(E.y-.388),.8*Math.min(J+1.37,-.63-J,N+.67,-.19-N));if(Y<.015)continue;const V=Mt(M,2).multiplyScalar(v(M,.95,1.65));V.r*=1.23,V.b*=.65,C.set(0,1,0).cross(D).normalize().applyAxisAngle(D,M()*6.28).addScaledVector(D,v(M,.33,1.26)),C.y+=.41,C.normalize(),q.crossVectors(C,D).normalize().applyAxisAngle(C,v(M,-.61,.61)),F.makeBasis(q,C,j.crossVectors(q,C)),f.add(F.scale(j.set(Y*1.12,Y,Y)).setPosition(E),V)}}}if(mt){const b=ia.walls.find(ne=>ne.id===Wo.sign.wall),[M,I]=b.points,E=Jt(M,[I[0]-M[0],I[1]-M[1]]),D=b.height+.065,C=(ne,J,N)=>{const[Y,V]=B(E,ne,J);return new R(Y,D+N,V)},q=(ne,J,N,Y)=>L(ne.x,ne.y,ne.z,J.x,J.y,J.z,N,Y),j=C(.74,.34,.166);q(mt,j,.047,.029);const F=Fe(23282464),_=Fe(24642540),O=new R;for(let ne=0;ne<8;ne++){const J=.448+.134*ne,N=.108+.111*Math.sin(ne*.44)+v(F,-.043,.041),Y=C(J,v(F,.043,.147),N);q(j,Y,.016,.007);for(let V=0;V<10;V++){const ae=V*2.4+v(F,-.52,.52),X=v(F,-.11,.191),oe=C(J+.118*Math.sin(ae),-.066+.137*Math.cos(ae),Math.max(.089,N+X));q(Y,oe,.004,.0018);const ve=X>.058&&F()<.21,se=Math.round(15*$);for(let Pe=0;Pe<se;Pe++){const ue=Math.sqrt((Pe+_())/se);O.lerpVectors(Y,oe,ue);const xe=Mt(_,2).multiplyScalar(v(_,.75,1.49)*(.74+.53*ue));xe.r*=1.48,ve&&ue>.82&&xe.setRGB(.43,.083,.035);const pe=Math.min(.84*(O.y-D),v(_,.061,.1)*Math.sqrt(.5/$));rt(f,O.x,O.y,O.z,v(_,.29,2.22),ae+2.4*Pe,v(_,-.9,.9),pe,xe)}}}}{const b=Fe(29742363),M=Fe(22012972),I=(F,_,O)=>{const[ne,J]=B(Ft,F,_);return new R(ne,O,J)},E=(F,_,O=!1)=>{const ne=O?.98:.84;Me(F.x,F.y,F.z,_*.93,ne);const J=Math.round($*_*_*(O?6300:8800)),N=v(b,.87,1.21);for(let Y=0;Y<J;Y++){const V=v(M,O?-.96:-.49,1),ae=v(M,-2.7,2.7),X=_*v(M,.84,1.01),oe=Math.sqrt(1-V*V),ve=oe*Math.sin(ae),se=-oe*Math.cos(ae),Pe=ve*Ft.ax+se*Ft.cx,ue=ve*Ft.az+se*Ft.cz,xe=F.y+V*X*ne,pe=Mt(M,O?1:2).multiplyScalar(N*(.91+.42*V));pe.r*=O?1.15:1.24;const Le=v(M,.058,.088)*(O?1.3:1)*Math.sqrt(.5/$),[ye,Ee]=ct(Ft,F.x+Pe*X,F.z+ue*X),Be=1.1*Le;if(Ee-Be<.797||Ee+Be>1.355||Ee+Be>1.11&&ye+Be>2.46&&ye-Be<4.26)continue;const pt=Math.min(xe<.41?1.58:Math.PI,Math.acos(V*.85+.15)+v(M,-.6,.38));rt(f,F.x+Pe*X,xe,F.z+ue*X,pt,Math.atan2(Pe,ue)+v(M,-.72,.72),v(M,-.85,.85),Le,pe)}};for(const F of Fa){const _=v(b,.425,.454);for(const O of[-.275,0,.275]){const ne=F+O>2.31&&F+O<2.7,J=I(F+O,ne?.947:v(b,1.017,1.045),_+v(b,-.009,.009));E(J,ne?.116:v(b,.149,.164)),L(J.x,.315,J.z,J.x,J.y,J.z,.019,.01)}}const D=(F,_,O,ne,J)=>{const N=I(_,O,ne);return L(F.x,F.y,F.z,N.x,N.y,N.z,J,J*.7),N},C=D(I(4.62,1.19,.317),4.54,1.17,.73,.026),q=D(C,4.72,1.115,1.04,.021),j=D(q,4.59,1.16,1.39,.015);E(D(C,4.76,1.047,.775,.011),.153,!0),E(D(q,4.935,1.084,1.18,.012),.14,!0),E(D(q,4.62,1.052,1.18,.012),.16,!0),E(D(j,4.785,1.086,1.405,.009),.135,!0),E(D(j,4.545,1.132,1.59,.011),.125,!0),E(j,.116,!0)}const J0=[l.build("leaves"),f.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),d.build("fan-palms"),p.build("feather-palms"),u.build("blades"),m.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),k.build("herbs"),t0.build("elena-straps")];if(P.vertexCount){const b=new Et(P.build(),e.ironBlack);b.castShadow=!0,b.receiveShadow=!0,r.add(b)}for(const b of J0)b&&r.add(b);const S0=(b,M,I)=>{if(!b.length)return;const E=Qo(b),D=new Et(E,M);D.castShadow=!0,D.receiveShadow=!0,D.name=I,r.add(D)};return S0(S,e.bark,"trunks"),y.length&&S0(y,Ra(new ot(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),m0.push(...Ce),S0(m0,Ra(new ot(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),S0(T,e.palmBark,"palm-trunks"),S0(W,e.foliageCore,"hedge-cores"),S0(x,e.foliageCore,"foliage-cores"),S0(z,e.soilMound,"soil-mounds"),{group:r,obstacles:Q,emitters:ee}}function Qo(e){const t=[],s=[],n=[],o=[];for(const a of e){const l=(a.index,a),f=t.length/3,c=l.getAttribute("position"),i=l.getAttribute("normal"),h=l.getAttribute("uv");for(let d=0;d<c.count;d++)t.push(c.getX(d),c.getY(d),c.getZ(d)),i?s.push(i.getX(d),i.getY(d),i.getZ(d)):s.push(0,1,0),h?n.push(h.getX(d),h.getY(d)):n.push(0,0);if(l.index)for(let d=0;d<l.index.count;d++)o.push(l.index.getX(d)+f);else for(let d=0;d<c.count;d++)o.push(f+d);a.dispose()}const r=new yo;return r.setAttribute("position",new p0(t,3)),r.setAttribute("normal",new p0(s,3)),r.setAttribute("uv",new p0(n,2)),r.setIndex(t.length/3>65535?new D1(o,1):new I1(o,1)),r.computeBoundingSphere(),r}let E0=[],qs=[];function bo(e,t,s,n,o=28){const r=new q1(e.map(([a,l])=>new A0(a,l)),o);return r.translate(t,s,n),r}function Gn(e,t,s=0){for(const n of uo)if(as(n,e,t).d<=n.hw+s)return!0;for(const n of H0)if(eo(n,e,t,s))return!0;return e>It.x0-s&&e<It.x1+s&&t>It.z0-s&&t<It.z1+s}function P2(){const e=[];for(const s of uo)for(const n of gc(s,s.front))e.push([Q0(n)]);e.push([Q0(Ht(He,-2.6,oo+.01,-it-.3,it+.3))]);for(const{side:s,bays:n}of Bs)for(const o of n)e.push([Q0(Ht(He,o-ks/2-.04,o+ks/2+.04,s*(it+.25),s*(it+ha+.12)))]);e.push([Q0(Ht(He,w0.a0,w0.a1,-w0.hw,w0.hw))]),e.push([Q0(Ht(He,C0.a0-.01,C0.a1+.3,-1.7-.32,C0.hw+.32))]),e.push([Q0(Ht(z0,-1,O0+1.05,-a0-.3,a0+.3))]),e.push([Q0([[It.x0,It.z0],[It.x1,It.z0],[It.x1,It.z1],[It.x0,It.z1]])]);for(const s of Va)e.push([Q0(s)]);e.push([Q0(F1)]),e.push([Q0(Ht(pa,-.4,4.55,-.6,.6))]),e.push([Q0(Ht(g0,-1.2,ao+1.3,-1.65,1.65))]);const t=[];for(let s=0;s<20;s++)t.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([Q0(t)]),e}function Q0(e){const t=e.map(o=>[o[0],o[1]]),s=t[0],n=t[t.length-1];return(s[0]!==n[0]||s[1]!==n[1])&&t.push([s[0],s[1]]),t}function b1(e,t,s){for(const n of e){if(!jo(t,s,n[0]))continue;let o=!1;for(let r=1;r<n.length;r++)jo(t,s,n[r])&&(o=!0);if(!o)return!0}return!1}function To(e){return(t,s,n,o,r,a,l)=>{const f=(s+n)/2,c=(o+r)/2,i=e.p[0]+e.d[0]*f+e.n[0]*c,h=e.p[1]+e.d[1]*f+e.n[1]*c;t.obox(i,h,e.d[0],e.d[1],Math.abs(n-s),Math.abs(r-o),a,l)}}function A2(e,t,s,n,o,r){const a=(p,u)=>[t.p[0]+t.d[0]*p+t.n[0]*u,t.p[1]+t.d[1]*p+t.n[1]*u],l=a(s,.02),f=a(n,.02),c=a(n,r),i=a(s,r),h=o-r*.38;e.awning.quad([l[0],o,l[1]],[i[0],h,i[1]],[c[0],h,c[1]],[f[0],o,f[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[c[0],h-.2,c[1]],[c[0],h,c[1]]);const d=To(t);for(const p of[s+.05,n-.05])d(e.ironB,p-.01,p+.01,0,r,h-.02,h)}function T2(e,t,s,n,o){const r=To(t),a=o/2;Vo(e,r,s,.85,n+.1,n+2.15),r(e.timberDark,s-a,s+a,0,.95,n-.12,n);for(const u of[s-a+.1,s,s+a-.1])r(e.timberDark,u-.05,u+.05,0,.85,n-.3,n-.12);r(e.timber,s-a,s+a,.88,.95,n+.95,n+1);for(let u=s-a+.04;u<=s+a-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,n,n+.95);for(const u of[-1,1]){r(e.timber,s+u*a-.035,s+u*a+.035,0,.95,n+.95,n+1);for(let m=.08;m<.9;m+=.12)r(e.ironB,s+u*a-.009,s+u*a+.009,m-.009,m+.009,n,n+.95)}const l=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],f=n+2.55,c=l(s-a-.15,0),i=l(s+a+.15,0),h=l(s+a+.15,1.15),d=l(s-a-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([d[0],f-.42,d[1]],[h[0],f-.42,h[1]],[i[0],f,i[1]],[c[0],f,c[1]],[0,0],[o+.3,0],[o+.3,p],[0,p]),e.soffit.quad([c[0],f-.05,c[1]],[i[0],f-.05,i[1]],[h[0],f-.46,h[1]],[d[0],f-.46,d[1]]),r(e.terra,s-a-.15,s+a+.15,1.08,1.15,f-.5,f-.42);for(const u of[-1,1])r(e.timberDark,s+u*(a+.05)-.05,s+u*(a+.05)+.05,0,1.05,f-.5,f-.42),r(e.timberDark,s+u*(a+.05)-.04,s+u*(a+.05)+.04,0,.08,f-1.1,f-.42)}function D2(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#eee0c3",t.fillRect(0,0,128,128),t.fillStyle=t.strokeStyle="#142354",t.lineJoin=t.lineCap="round",t.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),t.lineWidth=7,t.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),t.lineWidth=4,t.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),t.fillStyle="#ecdfbd",t.fillRect(77,34,4,3),t.translate(64,64);for(let n=0;n<4;n++)t.rotate(Math.PI/2),t.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new Ba(e);return s.colorSpace=Vn,s.anisotropy=4,Wt({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function wn(e,t,s,n,o=e.pane){const r=n-.51,[a,l]=B(t,s,0);for(const f of[-.077,.077])for(const c of[-.077,.077])bt(e.ironB,t,s+f-.006,s+f+.006,c-.006,c+.006,r,r+.245);if(t===He){E0.push(bo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,l));for(const[h,d]of[[.252,.132],[.28,.084],[.345,.019]])E0.push(new es(d,.004,6,24).rotateX(Math.PI/2).translate(a,r+h,l));const f=Ht(t,s-.074,s+.074,-.074,.074);for(let h=0;h<f.length;h++){const[d,p]=f[h],[u,m]=f[(h+1)%f.length];o.quad([d,r,p],[u,r,m],[u,r+.244,m],[d,r+.244,p])}e.ironB.horizontal(Ht(t,s-.083,s+.083,-.083,.083),r+.244,!1);let c=Ht(t,s-.09,s+.09,-.09,.09),i=r-.012;for(const[h,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=Ht(t,s-h,s+h,-h,h);for(let u=0;u<4;++u){const m=(u+1)%4;e.ironB.quad([c[u][0],i,c[u][1]],[c[m][0],i,c[m][1]],[p[m][0],r-d,p[m][1]],[p[u][0],r-d,p[u][1]])}c=p,i=r-d}e.ironB.horizontal(c,i,!1)}else bt(e.pane,t,s-.074,s+.074,-.074,.074,r,r+.245);bt(e.ironB,t,s-.09,s+.09,-.09,.09,r-.012,r+.01),E0.push(bo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,l)),t===He?E0.push(bo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,l)):E0.push(bo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,l))}function y1(e,t,s,n,o,r,a,l){const f=[t.d[0]*Math.cos(a)*l+t.n[0]*Math.sin(a),t.d[1]*Math.cos(a)*l+t.n[1]*Math.sin(a)],c=t.p[0]+t.d[0]*s+t.n[0]*.03,i=t.p[1]+t.d[1]*s+t.n[1]*.03,h=c+f[0]*(n/2),d=i+f[1]*(n/2),p=[f[0]*l,f[1]*l];e.timber.obox(h,d,p[0],p[1],n,.035,o,o+.06),e.timber.obox(h,d,p[0],p[1],n,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(h+f[0]*u*(n/2-.025),d+f[1]*u*(n/2-.025),p[0],p[1],.05,.035,o,r);for(let u=o+.08;u<r-.08;u+=.055)e.timber.obox(h,d,p[0],p[1],n-.08,.026,u,u+.035)}function ro(e,t,s,n,o,r,a,l=e.timber){t(l,s,s+.05,a,a+.035,o,r),t(l,n-.05,n,a,a+.035,o,r),t(l,s,n,a,a+.035,o,o+.06),t(l,s,n,a,a+.035,r-.06,r);for(let c=o+.08;c<r-.08;c+=.055)t(l,s+.04,n-.04,a+.005,a+.035-.004,c,c+.035)}function Na(e,t,s,n,o,r,a,l=!1){const f=n/2+.06,c=.016,i=l?-.005:.01;for(let h=s-f+.05;h<=s+f-.04;h+=.105)t(e.ironG,h-c/2,h+c/2,a-c,a,o-.02,r+.02);for(const h of[o+.05,(o+r)/2,r-.05])t(e.ironG,s-f,s+f,a-c*1.4,a+.004,h-.012,h+.012),t(e.ironG,s-f-.01,s-f+.01,i,a,h-.01,h+.01),t(e.ironG,s+f-.01,s+f+.01,i,a,h-.01,h+.01);if(l)for(const h of[s-f,s+f])t(e.ironG,h-.008,h+.008,a-c,a,o-.02,r+.02);else for(let h=o+.2;h<r-.1;h+=.3)t(e.ironG,s-f-.008,s-f+.008,.02,a,h-.008,h+.008),t(e.ironG,s+f-.008,s+f+.008,.02,a,h-.008,h+.008);t(e.painted,s-f-.08,s+f+.08,0,a+.07,r+.03,r+.1),t(e.painted,s-f-.04,s+f+.04,0,a+.04,r+.1,r+.15),t(e.terra,s-f-.05,s+f+.05,0,a+.05,o-.1,o-.03)}let Ca=[];function lr(e,t,s,n){e({obox:(r,a,l,f,c,i,h)=>Ca.push([r,a,h,n])},t-.01,t+.01,0,.002,s,s+.01)}function Vo(e,t,s,n,o,r){const a=n/2;lr(t,s,o-.11,a+.08);const l=.17;t(e.glass,s-a,s+a,-.02,.006,o,r),t(e.painted,s-a-.12,s-a,0,l,o-.02,r+.12),t(e.painted,s+a,s+a+.12,0,l,o-.02,r+.12),t(e.painted,s-a-.12,s+a+.12,0,l,r,r+.12),t(e.painted,s-a-.17,s+a+.17,0,l-.03,r+.12,r+.17),t(e.timberDark,s-.02,s+.02,0,.02,o,r),t(e.timberDark,s-a,s+a,0,.02,o+(r-o)*.62,o+(r-o)*.62+.04),t(e.terra,s-a-.14,s+a+.14,0,l+.07,o-.06,o),t(e.painted,s-a-.1,s+a+.1,0,l-.02,o-.11,o-.06)}function I2(e,t,s,n,o){const r=n/2,a=2.12,l=o()<.7?e.timber:e.timberDark;t(l,s-r,s+r,-.04,0,0,a);const f=n>1.15?2:1,c=n/f;for(let i=0;i<f;i++){const h=s-r+i*c;for(let d=0;d<3;d++){const p=.18+d*.64;t(l,h+.09,h+c-.09,0,.022,p,p+.52)}t(e.ironB,h+c*(i===0?.85:.15)-.015,h+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}t(e.timberDark,s-r-.09,s-r,-.04,.1,0,a+.09),t(e.timberDark,s+r,s+r+.09,-.04,.1,0,a+.09),t(e.timberDark,s-r-.09,s+r+.09,-.04,.1,a,a+.09),t(e.painted,s-r-.24,s-r-.09,0,.2,0,a+.24),t(e.painted,s+r+.09,s+r+.24,0,.2,0,a+.24),t(e.painted,s-r-.24,s+r+.24,0,.2,a+.09,a+.24),t(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),t(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),t(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),t(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),t(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),t(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),o()<.55&&(t(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),lr(t,s+r+.44,1,.13),t(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function hr(e,t,s,n){t(e.painted,s-.13,s+.13,0,.03,n-.08,n+.08);for(let o=-2;o<=2;o++)t(e.ironB,s-.1,s+.1,0,.035,n+o*.028-.006,n+o*.028+.006)}function _n(e,t,s,n){t(e.painted,s-.045,s+.045,.04,.13,.12,n-.15);for(let o=.6;o<n-.3;o+=1.2)t(e.ironB,s-.06,s+.06,0,.05,o,o+.03);t(e.painted,s-.05,s+.12,.04,.16,0,.14),t(e.painted,s-.11,s+.11,0,.2,n-.22,n-.12),t(e.painted,s+.16,s+.42,0,.09,.55,.88)}function fr(e,t){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(t[0]+161.82,t[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(t[0]+157.84,t[1]-53.13)<.001)return"casements"}function E2(e,t,s){const n=To(t),o=(p,u,m=0)=>[t.p[0]+p*t.d[0]+m*t.n[0],u,t.p[1]+p*t.d[1]+m*t.n[1]],r=s?3.01:3.45,a=s?5.035:4.62,l=.1,f=-.17,c=s?.84:.76,i=s?.11:.98,h=i+c+(s?.3:.18),d=(p,u,m,x=m,z=t.H)=>{e.stucco.quadUV(o(u,x),o(p,m),o(p,z),o(u,z),[t.len-u,x],[t.len-p,m],[t.len-p,z],[t.len-u,z])};d(0,t.len,-.02,-.02,r),d(0,i,r),d(i+c,h,r),d(h+c,t.len,r);for(const p of[i,h]){const u=p+c;e.stucco.quad(o(p,r,f),o(p,r),o(p,a),o(p,a,f)),e.stucco.quad(o(u,r),o(u,r,f),o(u,a,f),o(u,a)),n(e.painted,p,u,f,.018,r-.036,r),e.painted.quad(o(p,r-.036),o(p,r-.036,.018),o(u,r-.036,.018),o(u,r-.036));const m=g=>a+4*l*g*(1-g);for(let g=0;g<12;g++){const k=p+c*g/12,A=p+c*(g+1)/12,P=m(g/12),S=m((g+1)/12);d(k,A,P,S),e.stucco.quad(o(k,P,f),o(k,P),o(A,S),o(A,S,f)),e.timberDark.quad(o(A,a-.04,f),o(k,a-.04,f),o(k,P,f),o(A,S,f))}e.glass.quad(o(u,r,f),o(p,r,f),o(p,a-.04,f),o(u,a-.04,f)),n(e.timberDark,p,u,f,-.08,a-.055,a-.024),e.timberDark.quad(o(p,a-.055,f),o(p,a-.055,-.08),o(u,a-.055,-.08),o(u,a-.055,f));for(const g of[p,u-.032])n(e.timberDark,g,g+.032,f,-.08,r,a-.055);const x=s?.385:.345,z=r+.014,w=a-.059;for(const g of[!1,!0]){const k=!s&&g&&p===i?80*Math.PI/180:0,A=Math.cos(k),P=Math.sin(k),S=g?u-.033-x*A:p+.033,y=-.073+x*P,T=(U,K,re)=>o(S+U*A+re*P,K,y-U*P+re*A),[W,,Q]=T(0,0,0),ee=To({p:[W,Q],d:[t.d[0]*A-t.n[0]*P,t.d[1]*A-t.n[1]*P],n:[t.n[0]*A+t.d[0]*P,t.n[1]*A+t.d[1]*P]}),$=g?u-.033:p+.033;for(const U of[z+.12,w-.17])n(e.ironB,$-.011,$+.011,-.092,-.052,U,U+.05);const L=.036,me=(U,K,re,fe)=>{ee(e.timber,U,K,-.019,.019,re,fe),e.timber.quad(T(U,re,-.019),T(U,re,.019),T(K,re,.019),T(K,re,-.019))};me(0,L,z,w),me(x-L,x,z,w);const Me=(z+w)/2,ge=s?21:11;for(const[U,K]of[[z,z+.05],[Me-.03,Me+.03],[w-.05,w]])me(L,x-L,U,K);for(const U of[z+.05,Me+.03])for(let K=0;K<ge;K++){const re=U+.003+K*(s?.0425:.041),fe=L,Je=x-L;e.timber.quad(T(Je,re,.015),T(fe,re,.015),T(fe,re+.032,-.014),T(Je,re+.032,-.014)),e.timberDark.quad(T(fe,re,.015),T(Je,re,.015),T(Je,re+.026,-.014),T(fe,re+.026,-.014)),e.timberDark.quad(T(fe,re+.026,-.014),T(Je,re+.026,-.014),T(Je,re+.032,-.014),T(fe,re+.032,-.014))}}}}function q2(e,t){const s=To(t),n=(w,g,k)=>[t.p[0]+w*t.d[0]+k*t.n[0],g,t.p[1]+w*t.d[1]+k*t.n[1]],o=(w,g,k,A,P,S,y)=>{s(w,g,k,A,P,S,y),w.quad(n(g,S,A),n(g,S,P),n(k,S,P),n(k,S,A))},r=2.96,a=5.16,l=t.len-.095,f=w=>t.len-.126*w,c=(w,g,k)=>{const A=L=>[n(0,L,0),n(t.len,L,0),n(f(.945),L,.945),n(0,L,.945)],[P,S,y,T]=A(g),[W,Q,ee,$]=A(k);w.quad(P,T,y,S),w.quad(W,Q,ee,$),w.quad(y,T,$,ee),w.quad(T,P,W,$),w.quad(S,y,ee,Q)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),o(e.timberDark,0,l,.77,.895,a,a+.105),o(e.painted,0,l,.79,.946,a+.105,a+.21),o(e.painted,0,l,.93,.967,a+.116,a+.139);const i=[.19,1.31,2.52,l-.19];for(const w of i){o(e.timber,w-.05,w+.05,.78,.88,r,a-.068);for(const[g,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])o(e.timberDark,w-k,w+k,.763,.895,a+g,a+Math.min(0,g+.025))}const h=(w,g)=>{o(e.timber,w,g,.803,.863,r+.845,r+.89),o(e.timber,w,g,.807,.859,r+.055,r+.09);const k=Math.ceil((g-w)/.115);for(let A=1;A<k;A++){const P=w+(g-w)*A/k;s(e.timberDark,P-.012,P+.012,.818,.848,r+.09,r+.845)}};let d=0;for(const w of i)h(d,w-.05),d=w+.05;h(d,l);const p=.99,u=t.H-.09,m=a+.21,x=w=>n(w*t.len/f(p),u-.085,0),z=w=>n(w,m-.085,p);e.soffit.quad(x(0),z(0),z(f(p)),x(f(p)));for(let w=0;w<17;w++){const g=f(p)/17,k=A=>.038*(1-Math.cos(A*Math.PI/3));for(let A=0;A<6;A++){const P=(w+A/6)*g,S=(w+(A+1)/6)*g,y=k(A),T=k(A+1),W=n(P*t.len/f(p),u+y,0),Q=n(S*t.len/f(p),u+T,0),ee=n(S,m+T,p),$=n(P,m+y,p);e.eaveClay.quad(W,Q,ee,$);const L=n(P,m+y-.032,p),me=n(S,m+T-.032,p);e.eaveClay.quad(me,L,$,ee),e.painted.quad(z(S),z(P),L,me),!w&&!A&&e.painted.quad(z(P),x(P),W,$),w===16&&A===5&&e.painted.quad(x(S),z(S),ee,Q)}}}function C2(e,t,s){const n=To(t),o=t.len;if(o<2.4)return;const r=Math.max(1,Math.floor((o-.6)/2.7)),a=o/r,l=j1.some(({facade:c})=>[t.p,t.q].every(([i,h])=>c.some(([d,p])=>Math.hypot(i-d,h-p)<.001))),f=t.H>4.5;for(let c=0;c<r;c++){const i=a*(c+.5),h=s(),d=h<.62&&s()<.55;if(!l&&h<.62?(Vo(e,n,i,.8,1,2),d?(ro(e,n,i-.41,i-.01,1.01,1.99,.03,e.shutterG),ro(e,n,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(ro(e,n,i-.98,i-.56,1.01,1.99,0,e.shutterG),ro(e,n,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!l&&h<.8&&(Vo(e,n,i,.5,1.45,1.95),Na(e,n,i,.5,1.45,1.95,.1)),f&&s()<.85){const p=s()<.5;fr(t.p,t.q)||(Vo(e,n,i,.8,3.55,4.75),p?(ro(e,n,i-.98,i-.56,3.56,4.74,0,e.shutterG),ro(e,n,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(ro(e,n,i-.41,i-.01,3.56,4.74,.03,e.timber),ro(e,n,i+.01,i+.41,3.56,4.74,.03,e.timber)))}s()<.3&&hr(e,n,i+.9,.3)}o>3&&s()<.6&&_n(e,n,o-.25,t.H)}function G2(e,t,s,n,o){e.stucco.obox(t,s,1,0,.6,.48,n,n+o),e.painted.obox(t,s,1,0,.7,.58,n+o,n+o+.06);for(const r of[-1,1])e.painted.obox(t+r*.24,s,1,0,.1,.4,n+o+.06,n+o+.3);e.terra.obox(t,s,1,0,.8,.66,n+o+.3,n+o+.36),e.roof.obox(t,s,1,0,.74,.6,n+o+.36,n+o+.44)}function _2(e,t,s,n){Vo(e,t,s,.85,n+.1,n+2.15),t(e.painted,s-.85,s+.85,0,.55,n-.1,n),t(e.ironB,s-.85,s+.85,.5,.54,n+.92,n+.96);for(let o=s-.82;o<=s+.83;o+=.11)t(e.ironB,o-.007,o+.007,.515,.53,n,n+.93);t(e.ironB,s-.86,s-.84,0,.54,n+.92,n+.96),t(e.ironB,s+.84,s+.86,0,.54,n+.92,n+.96)}function W2(e,t,s,n,o,r){t(e.ironB,s-.015,s+.015,0,.26,n+.33,n+.36),t(e.ironB,s-.04,s+.04,0,.02,n+.2,n+.42),t(e.lantern,s-.07,s+.07,.17,.31,n,n+.28),t(e.ironB,s-.095,s+.095,.145,.335,n+.28,n+.33),t(e.ironB,s-.05,s+.05,.19,.29,n+.33,n+.38),t(e.ironB,s-.08,s+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*s+r.n[0]*.24,l=r.p[1]+r.d[1]*s+r.n[1]*.24;o.push({x:a,y:n+.14,z:l,hanging:!1})}function j2(e,t,s,n,o,r){const{at:a,y:l}=Ia.lamp,f=l-.12,c=l+.27,i=To(t),h=(S,y,T)=>[t.p[0]+t.d[0]*(a+S)+t.n[0]*y,T,t.p[1]+t.d[1]*(a+S)+t.n[1]*y],[d,,p]=h(0,r,f);i(e.ironB,a-.05,a+.05,0,.025,f-.32,f-.035),i(e.ironB,a-.014,a+.014,.022,r+.012,f-.109,f-.085);const u=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([S,y])=>new R(...h(0,S,f+y)));E0.push(new la(new fa(u),24,.011,6,!1)),E0.push(bo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,f-.104,p));const m=new Pt,x=(S,y)=>[h(-S,r-S,y),h(S,r-S,y),h(S,r+S,y),h(-S,r+S,y)],z=x(.079,f),w=x(.142,c),g=x(.167,c+.03),k=x(.063,c+.164);for(let S=0;S<4;S++){const y=(S+1)%4;m.quad(z[S],z[y],w[y],w[S]),e.ironB.quad(g[S],g[y],k[y],k[S]);const T=new Nr(new R(...z[S]),new R(...w[S]));E0.push(new la(T,1,.012,6,!1))}for(const[S,y,T]of[[.092,f-.026,f],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,a-S,a+S,r-S,r+S,y,T);E0.push(bo([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,c+.195,p));const A=new Et(m.build(),Wt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Mo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));A.name="elena-corner-frost",A.receiveShadow=!0;const P=new Et(bo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,f,p,12),n.ceramicWhite);P.name="elena-corner-unlit-globe",s.add(A,P),o.push({x:d,y:f+.11,z:p,hanging:!1})}function R2(e,t,s,n){const o=To(t),r=t.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),l=r/a,f=t.H>4.5;for(let c=0;c<a;c++){const i=l*(c+.5),h=s();if(h<.42?(Vo(e,o,i,.95,.85,1.95),s()<.6&&(ro(e,o,i-.46,i-.01,.86,1.94,.008),ro(e,o,i+.01,i+.46,.86,1.94,.008)),Na(e,o,i,.95,.85,1.95,.26),s()<.5&&hr(e,o,i+.85,.32)):h<.62?I2(e,o,i,s()<.5?1:1.4,s):h<.78&&(Vo(e,o,i,.6,1.25,1.85),Na(e,o,i,.6,1.25,1.85,.12)),t.kind==="pool"&&h<.78&&s()<.6&&A2(e,t,i-Math.min(1,l*.42),i+Math.min(1,l*.42),2.45,1.15),f&&t.kind==="pool"&&s()<.5)T2(e,t,i,3.3,Math.min(1.9,l*.8));else if(f){const d=s();if(d<.55){Vo(e,o,i,.9,3.55,4.85);const p=M1(s)*1.3+.15,u=M1(s)*1.3+.15;y1(e,t,i-.58,.46,3.55,4.85,Math.PI-p,1),y1(e,t,i+.58,.46,3.55,4.85,u,1)}else d<.75?_2(e,o,i,3.3):d<.85&&(Vo(e,o,i,.9,3.55,4.85),ro(e,o,i-.46,i-.01,3.56,4.84,.06),ro(e,o,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&s()<.7&&W2(e,o,Math.min(r-.3,i+l*.5),2.25,n,t)}r>3&&s()<.75&&_n(e,o,.25,t.H),r>7&&s()<.5&&_n(e,o,r-.25,t.H)}function M1(e){return e()}function L2(e,t){const s=To(t);s(e.stucco,-.02,t.len+.02,-.22,0,t.H,t.H+.55),s(e.painted,-.04,t.len+.04,-.25,.04,t.H+.55,t.H+.62)}function Os(e,t,s=1){const o=Math.max(.7,Math.min(2.2,s)),r=(.55+o)*.4,a=t.H-.06,l=(u,m)=>[t.p[0]+t.d[0]*u+t.n[0]*m,t.p[1]+t.d[1]*u+t.n[1]*m],f=l(-.05,.55),c=l(t.len+.05,.55),i=l(t.len+.05,-o),h=l(-.05,-o),d=Math.hypot(.55+o,r);e.roof.quadUV([f[0],a,f[1]],[c[0],a,c[1]],[i[0],a+r,i[1]],[h[0],a+r,h[1]],[0,0],[t.len+.1,0],[t.len+.1,d],[0,d]),e.soffit.quad([c[0],a-.05,c[1]],[f[0],a-.05,f[1]],[h[0],a+r-.05,h[1]],[i[0],a+r-.05,i[1]]),e.soffit.quad([f[0],a-.05,f[1]],[c[0],a-.05,c[1]],[i[0],a+r-.05,i[1]],[h[0],a+r-.05,h[1]]);const p=To(t);for(let u=.18;u<t.len-.1;u+=.5)p(e.timberDark,u-.04,u+.04,0,.55-.12,a-.13,a-.05);p(e.timberDark,-.05,t.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(e.eaveClay,-.05,t.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[u,m]=[t.p[0]+t.n[0]*.5800000000000001,t.p[1]+t.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const z=new to(.036,.04,.05,12,1,!1);z.rotateX(Math.PI/2),z.rotateY(Math.atan2(t.n[0],t.n[1])),z.translate(u+t.d[0]*x-t.n[0]*.028,a+.018,m+t.d[1]*x-t.n[1]*.028),qs.push(z)}}p(e.stucco,-.05,t.len+.05,-o-.14,-o+.02,t.H-.1,a+r),p(e.terra,-.06,t.len+.06,-o-.12,-o+.1,a+r-.02,a+r+.07),p(e.terra,-.06,t.len+.06,-o-.08,-o+.06,a+r+.07,a+r+.12);for(const u of[-.05,t.len+.05]){const m=l(u,.55),x=l(u,-o);e.stucco.quad([m[0],a-.05,m[1]],[x[0],a-.05,x[1]],[x[0],a+r-.03,x[1]],[m[0],a-.03,m[1]]),e.stucco.quad([m[0],a-.03,m[1]],[x[0],a+r-.03,x[1]],[x[0],a-.05,x[1]],[m[0],a-.05,m[1]])}}function hs(e,t,s,n,o,r,a,l){const f=new Jo;f.moveTo(-s,n),f.lineTo(-r,n),f.lineTo(-r,a),f.absarc(0,a,r,Math.PI,0,!0),f.lineTo(r,n),f.lineTo(s,n),f.lineTo(s,o),f.lineTo(-s,o),f.lineTo(-s,n);const c=new ms(f,{depth:l,bevelEnabled:!1,curveSegments:28}),[i,h]=B(e,t,0),d=new P0().makeBasis(new R(e.az,0,-e.ax),new R(0,1,0),new R(e.ax,0,e.az));return d.setPosition(i,0,h),c.applyMatrix4(d),c}function bt(e,t,s,n,o,r,a,l){const[f,c]=B(t,(s+n)/2,(o+r)/2);e.obox(f,c,t.ax,t.az,n-s,r-o,a,l)}function F2(e){const t=new Pt,s=new co;s.name="architecture";const n=new Pt,o={stucco:new Pt,painted:new Pt,glass:new Pt,timber:new Pt,timberDark:new Pt,ironG:new Pt,ironB:new Pt,terra:new Pt,eaveClay:new Pt,roof:new Pt,lantern:new Pt,ceramic:new Pt,rubber:new Pt,soffit:new Pt,pane:new Pt,awning:new Pt,shutterG:new Pt,coir:new Pt,hose:new Pt},r=[],a=[],l=[],f=[],c=Jt(f0.origin,f0.along),i=[];E0=[],qs=[],Ca=[];const h=P2();for(const G of di)h.push([Q0(G)]);const d=rn.filter(G=>!G.passage||G.passage==="Calle Elena covered walkway").map(G=>[Q0(G.ring),...G.holes.map(Q0)]);let p=[];try{p=Zn.difference(Zn.union(d[0],...d.slice(1)),...h)}catch(G){console.warn("pilot: clipping failed",G),p=d.map(te=>te)}const u=(G,te)=>{for(const ie of rn)if(jo(G,te,ie.ring)){const de=fs(ie.id)/4294967296;return ie.floors>=2?5.75+de*.5:ie.floors===1?3.15+de*.3:2.6}return 5.9};for(const G of p){const te=G[0];if(Math.abs(Ea(te))<1.5)continue;let ie=0,de=0;for(const De of te)ie+=De[0],de+=De[1];ie/=te.length,de/=te.length;let he=u(ie,de);if(!jo(ie,de,te)){const De=te[0],Ce=te[1];he=u((De[0]+Ce[0])/2+.01,(De[1]+Ce[1])/2+.01)}o.stucco.seed=fs(String(ie.toFixed(1)))%997/997;const ce=Fe(fs(ie.toFixed(1)+"/"+de.toFixed(1)))()<.62,be=G.map((De,Ce)=>{const Te=De.slice(0,-1),_e=Ea(Te);return(Ce===0?_e>0:_e<0)?Te:Te.slice().reverse()});for(const De of be)for(let Ce=0;Ce<De.length;Ce++){const Te=De[Ce],_e=De[(Ce+1)%De.length],H=_e[0]-Te[0],Z=_e[1]-Te[1],Ie=Math.hypot(H,Z);if(Ie<.05)continue;const Re=[H/Ie,Z/Ie],we=[Re[1],-Re[0]],[Ue,ft]=ct(I0,(Te[0]+_e[0])/2,(Te[1]+_e[1])/2),le=Ue>-2&&Ue<32&&Math.abs(ft)<12?n:o.stucco,Ae=fr(Te,_e);Ae?E2(o,{p:Te,d:Re,n:we,len:Ie,H:he},Ae==="loggia"):le.quad([_e[0],-.02,_e[1]],[Te[0],-.02,Te[1]],[Te[0],he,Te[1]],[_e[0],he,_e[1]],0,-.02);const ze=(Te[0]+_e[0])/2+we[0]*.5,Se=(Te[1]+_e[1])/2+we[1]*.5;if(ui(ze,Se))continue;let Ve="back";for(const Ge of uo)as(Ge,ze,Se).d<Ge.front+.6&&(Ve="lane");ze>It.x0&&ze<It.x1&&Se>It.z0&&Se<It.z1&&(Ve="pool");{const Ge=Se>68?Dn:Tn,kt=Ge[0]-ze,tt=Ge[1]-Se,mt=Math.hypot(kt,tt);Ve==="back"&&mt<30&&(kt*we[0]+tt*we[1])/mt>.55&&Ie>2.5&&(Ve="pool")}const Ze=eo(H0[0],ze,Se,.6)||eo(H0[1],ze,Se,.8)||eo(H0[3],ze,Se,.8);Ze&&(Ve="back");const $e=si(ze,Se)?ho([...Object.values(o).map(Ge=>Ge.idx),E0,qs,a,Ca]):void 0,We={p:Te,q:_e,d:Re,n:we,len:Ie,H:he,kind:Ve};let ke=.2;{const Ge=(Te[0]+_e[0])/2,kt=(Te[1]+_e[1])/2;for(;ke<8&&jo(Ge-we[0]*ke,kt-we[1]*ke,te);)ke+=.2}if(Ve==="back"&&!Ze&&De===be[0]&&Ie>2.4){const Ge=(Te[0]+_e[0])/2+we[0]*1.6,kt=(Te[1]+_e[1])/2+we[1]*1.6;let mt=Ge>ea.x0-12&&Ge<ea.x1+12&&kt>ea.z0-12&&kt<ea.z1+12&&!b1(p,Ge,kt);for(const Qe of H0)eo(Qe,Ge,kt,.6)&&(mt=!1);mt&&C2(o,We,Fe(fs("b"+Te[0].toFixed(2)+","+Te[1].toFixed(2))))}if(Ve==="lane"||Ve==="pool"){const Ge=Fe(fs(Te[0].toFixed(2)+","+Te[1].toFixed(2)));R2(o,We,Ge,a),Ge()<.35&&Ie>2&&l.push({p:Te,q:_e,n:we,top:Math.min(he,3.2)})}Ce<0||De!==be[0]||(ce||Ve==="lane"||Ve==="pool"?Ie>.8&&Os(o,We,ke/2-.05):Ae==="loggia"?q2(o,We):Ie>.3&&L2(o,We)),$e==null||$e()}if(ce&&Math.abs(Ea(te))>28&&jo(ie,de,te)){const De=Fe(fs("ch"+ie.toFixed(1))),Ce=ie+(De()-.5)*1.5,Te=de+(De()-.5)*1.5;jo(Ce,Te,te)&&G2(o,Ce,Te,he-.1,1.7+De()*.5)}try{o.painted.horizontal(be[0],he,!0,void 0,be.slice(1))}catch{}}const m=He,x=6.15,z=oo;o.painted.horizontal(Ht(m,0,z,-it-.26,it+.26),Fo,!1),bt(o.stucco,m,0,z,-it-.3,it+.3,Fo,x);const{risers:w,rampLength:g,rampAcross:k}=F0.level,A=(G,te,ie,de)=>{const he=Ht(m,G,te,ie,de);for(let ce=0;ce<4;ce++){const[be,De]=he[ce],[Ce,Te]=he[(ce+1)%4];o.terra.quad([be,0,De],[be,Xe,De],[Ce,Xe,Te],[Ce,0,Te])}o.terra.horizontal(he,0,!1)};A(w[2]+.04,z,-it,k[0]),A(F0.level.rampLength,z,k[0],it),A(w0.a0,w0.a1,-w0.hw,w0.hw);const P=Xe/w.length;for(let G=0;G<2;G++){const te=w[G];bt(o.painted,m,te,w[G+1],-it,k[0],0,(G+1)*P-.03),bt(o.terra,m,te+.04,w[G+1],-it,k[0],(G+1)*P-.03,(G+1)*P),bt(o.painted,m,te,te+.04,-it,k[0],(G+1)*P-.03,(G+1)*P+.004)}bt(o.painted,m,w[2],w[2]+.04,-it,k[0],0,Xe+.004);{const G=k[0],te=it,ie=B(m,0,G),de=B(m,0,te),he=B(m,g,G),ce=B(m,g,te);o.rubber.quad([ie[0],.005,ie[1]],[de[0],.005,de[1]],[ce[0],Xe,ce[1]],[he[0],Xe,he[1]]),o.painted.quad([ie[0],0,ie[1]],[he[0],0,he[1]],[he[0],Xe,he[1]],[ie[0],.005,ie[1]])}const S=[];S.push(hs(m,-.3,it+.3,0,x,it-.05,1.72,.3)),S.push(hs(m,z-.3,it+.3,Xe-.01,x,1.15,Xe+1.42,.32));for(const[G,te]of[[z-.36,z-.3],[z+.02,z+.08]])for(const ie of[-1,1]){const de=ie<0?-it:1.15,he=ie<0?-1.15:it;bt(o.painted,m,G,te,de,he,Xe+1.37,Xe+1.45),o.painted.horizontal(Ht(m,G,te,de,he),Xe+1.37,!1)}for(const G of[-1,1])bt(o.painted,m,z-.36,z+.08,G*1.15-.04,G*1.15+.04,Xe+1.37,Xe+1.45);bt(o.painted,m,-.36,-.28,-it+.05,-it-.3,1.67,1.75);const y=w0;bt(o.stucco,m,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const T=(G,te,ie,de,he,ce,be)=>{const De=he>0?Math.min(ie,y.a1-.205):ie;bt(G,m,te,De,y.hw-he,y.hw-de,ce,be),ce>0&&G.horizontal(Ht(m,te,De,y.hw-he,y.hw-de),ce,!1)},W=.165;T(o.stucco,y.a0,y.a1+.3,-.3,-W,0,3.4);let Q=y.a0;for(const[G,te,ie,de]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const he=G-te,ce=G+te;T(o.stucco,Q,he,-W,0,0,3.4),T(o.terra,he,ce,-W,0,0,Xe+.04);const be=new Jo;be.moveTo(-te,ie),be.quadraticCurveTo(0,ie+2*de,te,ie),be.lineTo(te,3.4),be.lineTo(-te,3.4),be.closePath();const De=new ms(be,{depth:W,bevelEnabled:!1,curveSegments:16}),[Ce,Te]=B(m,G,y.hw);De.applyMatrix4(new P0().makeBasis(new R(m.ax,0,m.az),new R(0,1,0),new R(m.cx,0,m.cz)).setPosition(Ce,0,Te)),S.push(De);for(let _e=0;_e<8;_e++){const H=1.38+.084*_e;T(o.ceramic,G-.04,G+.04,-W,-W+.012,H,H+.081)}Q=ce}T(o.painted,11.4,12.16,0,.07,2.52,2.63),T(o.painted,11.36,12.17,0,.1,2.63,2.68),T(o.stucco,Q,12.33,-W,0,0,3.4),T(o.stucco,12.71,y.a1+.3,-W,0,0,3.4),T(o.stucco,12.33,12.71,-W,0,0,.82),T(o.stucco,12.33,12.71,-W,0,2.46,3.4),T(o.timberDark,12.33,12.71,-W,-.12,.82,2.46),Na(o,T,12.52,.38,.85,2.43,.095,!0);const ee=Zs.opening/2+Zs.pierWidth/2,$=.075,L=ee-Zs.pierWidth/2,me=(L+$)/2,Me=Xe+2,ge=Me-Xe-.06,U=ge/2,K=y.a1;for(const G of[-ee,0,ee]){const te=G===0?$:Zs.pierWidth/2;bt(o.painted,m,K-.13,K+.13,G-te,G+te,Xe,Me),bt(o.painted,m,K-.17,K+.17,G-te-.04,G+te+.04,Me-.055,Me)}const re=(G,te,ie,de,he,ce)=>{const be=De=>{const Ce=Math.abs(De),Te=Ce<de?Ce/de:1+(Ce-de)/(ie-de);return he+ce*(.74-.26*Math.cos(Te*Math.PI))};for(const De of[!1,!0]){const Ce=new Jo,Te=De?.36:.28;Ce.moveTo(-ie,De?be(-ie)-.044:he);for(let Ie=1;Ie<=24;Ie++){const Re=ie*(Ie/12-1);Ce.lineTo(Re,De?be(Re)-.044:he)}for(let Ie=24;Ie>=0;Ie--){const Re=ie*(Ie/12-1);Ce.lineTo(Re,be(Re)-(De?0:.044))}Ce.closePath();const _e=new ms(Ce,{depth:Te,bevelEnabled:!1}),[H,Z]=B(m,G-Te/2,te);_e.applyMatrix4(new P0().makeBasis(new R(-m.cx,0,-m.cz),new R(0,1,0),new R(m.ax,0,m.az)).setPosition(H,0,Z)),S.push(_e)}};re(K,0,y.hw,me,Me,.16);for(const G of[-1,1]){const te=G*me,ie=(L-$)/2,de=te-.0425,he=te+.0425,ce=Me+.014;bt(o.ironB,m,K-.151,K-.138,de,he,ce,ce+.08),o.ironB.horizontal(Ht(m,K-.151,K-.138,de,he),ce,!1);const be=(Te,_e,H,Z)=>bt(o.ironB,m,K-_e,K+_e,te+Te-_e,te+Te+_e,Xe+H,Xe+Z);for(const Te of[-1,1]){be(Te*(ie-.02),.019,.05,ge);const _e=Te*(ie-.02)*.63;be(_e,.011,.05,U-.042),be(_e,.011,U+.042,ge);const[H,Z]=B(m,K,te+_e),Ie=new es(.045,.01,6,16);Ie.rotateY(Math.atan2(-m.cz,m.cx)).translate(H,Xe+U,Z),E0.push(Ie),be(Te*(ie-.02)*.31,.009,.05,ge);for(const Re of[-1,1]){const we=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ue,ft])=>{const[le,Ae]=B(m,K,te+Te*Ue);return new R(le,Xe+U+Re*ft,Ae)});E0.push(new la(new fa(we),14,.007,5,!1))}}be(0,.01,.05,ge);const De=te+G*(ie-.02),Ce=te-G*(ie-.055);bt(o.ironB,m,K-.041,K+.029,Ce-.05,Ce+.05,Xe+U-.15,Xe+U+.025);for(const Te of[.17,ge-.405]){bt(o.ironB,m,K-.031,K+.031,De-.049,De+.049,Xe+Te,Xe+Te+.045);const[_e,H]=B(m,K-.028,De);E0.push(bo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],_e,Xe+Te-.02,H,10))}for(const Te of[.05,ge-.045])bt(o.ironB,m,K-.034,K+.034,te-ie,te+ie,Xe+Te,Xe+Te+.045)}const fe=C0,Je=Xe+2.25;for(const G of[-1,1]){const te=(he,ce,be,De,Ce,Te,_e)=>bt(he,m,ce,be,G>0?De:-Ce,G>0?Ce:-De,Te,_e);te(o.stucco,fe.a0,fe.a1+.3,fe.hw,fe.hw+.3,0,Je),te(o.painted,fe.a0,fe.a1+.3,fe.hw-.04,fe.hw+.34,Je,Je+.07),te(o.painted,fe.a0+.3,fe.a1-.3,fe.path,fe.path+.1,Xe,Xe+.16);const ie=B(m,G>0?fe.a0+.4:fe.a1-.4,G*fe.hw),de=B(m,G>0?fe.a1-.4:fe.a0+.4,G*fe.hw);l.push({p:ie,q:de,n:[-m.cx*G,-m.cz*G],top:Je+.05});for(let he=fe.a0+.6;he<fe.a1-.4;he+=.6){const[ce,be]=B(m,he,G*(fe.path+fe.hw)/2+G*.05);f.push({x:ce,z:be,nx:m.cx*G,nz:m.cz*G,width:fe.hw-fe.path-.12,lane:"garden",s:he})}}for(const G of[-1,1]){const te=(he,ce,be,De,Ce,Te,_e)=>bt(he,m,ce,be,G>0?De:-Ce,G>0?Ce:-De,Te,_e);te(o.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),te(o.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),te(o.stucco,y.a1+.1,y.a1+.3,y.hw+.3,fe.hw,0,6.14),te(o.painted,y.a1+.08,y.a1+.32,y.hw+.32,fe.hw,6.14,6.22),te(o.stucco,fe.a0,fe.a1+.3,fe.hw,fe.hw+.3,Je+.07,6.14),te(o.painted,fe.a0,fe.a1+.3,fe.hw-.025,fe.hw+.32,6.14,6.22);const ie=y.a1-(G>0?.98:1.38),de=G>0?3.63:3.82;te(o.timberDark,ie-.44,ie+.44,y.hw-.055,y.hw,de,5.25);for(let he=0;he<2;he++){const ce=ie-.395+.405*he;te(o.shutterG,ce,ce+.385,y.hw-.071,y.hw-.055,de+.04,5.21)}te(o.terra,ie-.5,ie+.5,y.hw-.2,y.hw,de-.065,de),o.painted.horizontal(Ht(m,ie-.5,ie+.5,G*y.hw,G*(y.hw-.2)),de-.065,!1);for(let he=-4;he<=4;he++)te(o.ironB,ie+he*.11-.009,ie+he*.11+.009,y.hw-.168,y.hw-.15,de,de+.88);te(o.ironB,ie-.46,ie+.46,y.hw-.18,y.hw-.14,de+.88,de+.915);for(const he of[ie-.46,ie+.44])te(o.ironB,he,he+.02,y.hw-.14,y.hw,de+.88,de+.915)}{const ie=(de,he,ce,be,De,Ce)=>bt(de,m,27.85-be,27.85+be,-.52+he,-.52+ce,De,Ce);for(const de of[-1,1]){const he=de*.575;ie(o.painted,Math.min(.99*de,1.54*de),Math.max(.99*de,1.54*de),.14,0,2.56);for(let ce=-3;ce<=3;ce++){const be=he+ce*.135;ie(o.ironB,be-.013,be+.013,.017,.04,2.3)}for(const ce of[.04,2.26])ie(o.ironB,he-.415,he+.415,.021,ce,ce+.04);if(de<0)for(let ce=0;ce<6;ce++){const be=he-.405+ce*.135;bt(o.timber,m,27.85+.028,27.85+.075,-.52+be,-.52+be+.133,0,2.3)}}ie(o.painted,-.16,.16,.14,0,2.3),ie(o.painted,-.99,.99,.14,2.3,2.56),re(27.85,-.52,1.27,.575,2.56,.16),bt(o.painted,m,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),bt(o.stucco,m,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const ut=rn.find(G=>G.id==="6265201UF1366N_part2");if(ut){const[G,te]=[...ut.ring].sort((Re,we)=>ct(m,...Re)[0]-ct(m,...we)[0]).slice(0,2).sort((Re,we)=>ct(m,...Re)[1]-ct(m,...we)[1]),ie=te[0]-G[0],de=te[1]-G[1],he=Math.hypot(ie,de),ce=he/2,be=Jt([(G[0]+te[0])/2,(G[1]+te[1])/2],[de,-ie]),De=(Re,we,Ue,ft,le,Ae,ze)=>bt(Re,be,we,Ue,ft,le,Ae,ze),Ce=2.17,Te=1.08,_e=4.22,H=5.7,Z=6.06,Ie=2.2;S.push(hs(be,0,ce,0,_e,Te,Ce,.32)),De(o.stucco,.32,Ie,-ce,ce,Ce+Te,Z),o.soffit.horizontal(Ht(be,.32,Ie,-Te,Te),Ce+Te,!1),De(o.painted,0,.32,-ce,ce,H,Z),De(o.painted,-.035,.32,-.083,.083,_e,H),De(o.painted,-.055,0,-ce,ce,H,H+.07),De(o.painted,-.052,0,-ce,ce,_e-.1,_e),De(o.ironB,-.065,0,-.054,.054,3.55,3.92),De(o.ironB,-.265,-.065,-.02,.02,3.83,3.87),De(o.pane,-.342,-.158,-.092,.092,3.51,3.83),De(o.ironB,-.38,-.12,-.13,.13,3.83,3.89),De(o.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Re of[-.092,.092])De(o.ironB,-.353,-.329,Re-.012,Re+.012,3.51,3.83);for(const Re of[-1,1]){const we=(Ue,ft,le,Ae,ze,Se,Ve)=>De(Ue,ft,le,Re>0?Ae:-ze,Re>0?ze:-Ae,Se,Ve);we(o.stucco,.32,Ie,Te,ce,0,Ce+Te),we(o.painted,0,.32,ce-.16,ce,_e,H),we(o.timberDark,.12,.32,.083,ce-.16,_e,H);for(let Ue=0;Ue<3;Ue++){const ft=(ce-.3)/3,le=.12+Ue*ft;if(Ue===2){we(o.timberDark,.065,.12,le,le+ft-.035,_e+.06,H-.065);for(let Ae=0;Ae<18;Ae++){const ze=_e+.092+.074*Ae;we(o.timber,.043,.065,le+.023,le+ft-.058,ze,ze+.042)}}else we(o.glass,.1,.12,le,le+ft-.035,_e+.06,H-.065);Ue<2&&we(o.timberDark,.085,.1,le,le+ft-.035,_e+.67,_e+.703)}}for(const Re of[-1,1]){const we=Re<0?-ce+.16:.083,Ue=Re<0?-.083:ce-.16;De(o.painted,-.075,.12,we,Ue,_e,_e+.045),o.painted.horizontal(Ht(be,-.075,0,we,Ue),_e,!1)}for(let Re=0;Re<16;Re++){const[we,Ue]=B(be,-.589,(Re-7.5)*he/16),ft=new es(.074,.012,5,9,Math.PI);ft.rotateY(Math.atan2(-be.cz,be.cx)).translate(we,Z-.081,Ue),qs.push(ft)}Os(o,{p:te,d:[-be.cx,-be.cz],n:[-be.ax,-be.az],len:he,H:Z},1.7)}bt(o.painted,m,fe.a1-.032,fe.a1+.232,-1.7,fe.hw,Je,Je+.055),A(fe.a0,fe.a1+.3,-1.7,fe.hw),bt(o.painted,m,fe.a1,fe.a1+.2,-1.7,fe.hw,Xe,Je),l.push({p:B(m,y.a0+.2,y.hw),q:B(m,y.a1-.2,y.hw),n:[-m.cx,-m.cz],top:3.4}),l.push({p:B(m,y.a1-.2,-y.hw),q:B(m,y.a0+.2,-y.hw),n:[m.cx,m.cz],top:3.4});const qt=[],Lt=[],Zt=new Pt,e0=new Pt,t0=(G,te,ie,de)=>{const[he,ce]=B(m,G,te),be=new R(-Math.sign(te)*m.cx,0,-Math.sign(te)*m.cz),De=new Ro().setFromUnitVectors(new R(0,1,0),be),Ce=bo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);qt.push(Ce.applyQuaternion(De).translate(he,Xe+ie,ce)),qt.push(new Da(de,14,10).translate(he+.045*be.x,Xe+ie,ce+.045*be.z))};for(const{side:G,along:te,width:ie,height:de,bays:he}of Bs){const ce=(Z,Ie,Re,we,Ue,ft,le)=>bt(Z,m,Ie,Re,G*it-Math.max(G*we,G*Ue),G*it-Math.min(G*we,G*Ue),Xe+ft,Xe+le),be=te-ie/2,De=te+ie/2,Ce=6.55,Te=ks/2,_e=he[0]-Te,H=he[1]+Te;for(const[Z,Ie]of[[0,_e],[he[0]+Te,be-.1],[De+.1,he[1]-Te],[H,Ce-.44],[Ce+.44,z]])ce(o.painted,Z,Ie,-ha-.06,0,-Xe,2.65);ce(Zt,_e,H,-.025,.016,-.04,So),ce(o.painted,be-.1,De+.1,-.3,0,de+.08,2.65),o.painted.horizontal(Ht(m,be-.1,De+.1,G*it,G*(it+.27)),Xe+de+.08,!1),ce(o.terra,be-.1,De+.1,-.26,-.025,0,So);for(const Z of he){const Ie=Z-Te,Re=Z+Te,we=ha,Ue=So;ce(o.terra,Ie,Re,-we-.04,-.025,0,Ue);const ft=new Jo;ft.moveTo(-Te,2.1),ft.quadraticCurveTo(0,2.32,Te,2.1),ft.lineTo(Te,2.65),ft.lineTo(-Te,2.65),ft.closePath();const le=new ms(ft,{depth:we+.05,bevelEnabled:!1,curveSegments:18}),[Ae,ze]=B(m,Z,G*it+Math.min(G,0)*(we+.05));le.applyMatrix4(new P0().makeBasis(new R(m.ax,0,m.az),new R(0,1,0),new R(m.cx,0,m.cz)).setPosition(Ae,Xe,ze));const Se=new Et(le,e.painted);Se.castShadow=Se.receiveShadow=!0,s.add(Se);const Ve=G>0&&Z===he[1],Ze=Ve?o.timberDark:o.timber,Oe=($e,We,ke,Ge,kt,tt,mt)=>ce($e,Z+We,Z+ke,Ge-we,kt-we,Ue+tt,Ue+mt);Oe(o.timberDark,-Te,Te,-.07,-.015,0,2.14),Oe(o.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const $e of[-1,1])Oe(o.timberDark,$e*.438-.023,$e*.438+.023,-.016,.036,0,2.045),Oe(Ze,$e*.373-.036,$e*.373+.036,.007,.026,.02,1.98);for(const $e of[.02,.82,1.9])Oe(Ze,-.34,.34,.007,.026,$e,$e+.08);for(let $e=0;$e<6;$e++){const We=-.33+$e*.11,ke=Ze.seed;for(const[Ge,kt]of[[.1,.82],[.9,1.9]])Ve&&(Ze.seed=-(kt-Ge)),Oe(Ze,We,We+.106,.008,.017,Ge,kt);Ze.seed=ke}Oe(o.glass,-.117,.117,.017,.02,1.23,1.49);for(const $e of[-.11,0,.11]){const[We,ke]=B(m,Z+$e,G*(it+we-.034));Lt.push(new to(.011,.011,.36,10).translate(We,Xe+Ue+1.36,ke));for(const mt of[1.19,1.53]){const[Qe,dt]=B(m,Z+$e,G*(it+we-.023));E0.push(new Da(.017,10,6).translate(Qe,Xe+Ue+mt,dt))}const[Ge,kt]=B(m,Z,G*(it+we-.051)),tt=new Ro().setFromUnitVectors(new R(0,1,0),new R(m.ax,0,m.az));Lt.push(new to(.01,.01,.36,10).applyQuaternion(tt).translate(Ge,Xe+Ue+1.36+$e,kt))}if(t0(Z-.32,G*(it+we-.025),Ue+.86,.03),Ve)ce(o.terra,Z-.307,Z+.307,-.82,-.203,Ue,Ue+.004);else{ce(o.painted,Z-.37,Z+.37,-.82,-.14,Ue,Ue+.004);const $e=(We,ke)=>{const Ge=G*(it+ke);e0.horizontal(Ht(m,We-.035,We+.035,Ge-.035,Ge+.035),Xe+Ue+.006,!0,(kt,tt)=>{const[mt,Qe]=ct(m,kt,tt);return[.5-G*(mt-We)/.07,.5+G*(Qe-Ge)/.07]})};for(let We=0;We<10;We++)$e(Z+(We-4.5)*.073,.18);for(const We of[-1,1])for(let ke=1;ke<=8;ke++)$e(Z+We*.3285,.18+ke*.073)}ce(o.coir,Z-.29,Z+.29,-.81,-.22,Ue+.004,Ue+.019),ce(o.painted,Ie,Ie+.022,-.46,-.38,1.16,1.25)}ce(o.timberDark,be-.1,De+.1,-.25,-.19,So,de+.08);for(const Z of[be-.1,De])ce(o.timberDark,Z,Z+.1,-.19,-.135,So,de),ce(o.timber,Z+.016,Z+.084,-.135,-.128,So,de);ce(o.timberDark,be-.1,De+.1,-.19,-.135,de,de+.08),ce(o.timber,be-.084,De+.084,-.135,-.128,de,de+.064);for(const Z of[be,te]){const Ie=Z+ie/2;ce(o.timberDark,Z+.004,Ie-.004,-.19,-.16,So+.004,de);for(const[Re,we]of[[.12,.79],[.9,de-.1]]){const Ue=(le,Ae)=>{const ze=Z+.06+le,Se=Ie-.06-le,Ve=Re+le,Ze=we-le,Oe=(We,ke)=>{const[Ge,kt]=B(m,We,G*(it+Ae));return[Ge,Xe+ke,kt]},$e=[Oe(ze,Ve),Oe(Se,Ve),Oe(Se,Ze),Oe(ze,Ze)];return G===1?$e.reverse():$e};let ft=Ue(0,.16);for(const[le,Ae]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ze=Ue(le,Ae);for(let Se=0;Se<4;++Se){const Ve=(Se+1)%4;(le===.028||le===.037?o.timber:o.timberDark).quad(ft[Se],ft[Ve],ze[Ve],ze[Se])}ft=ze}o.timber.quad(ft[0],ft[1],ft[2],ft[3],Z,Re)}}for(const Z of[-.042,.042])for(const Ie of[.24,.85,1.81]){const[Re,we]=B(m,te+Z,G*(it+.154));qt.push(bo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Re,Xe+Ie-.03,we,10))}t0(te+G*(ie/2-.042),G*(it+.16),.85,.021),ce(o.painted,Ce-.44,Ce+.44,-.3,0,0,.97),ce(o.painted,Ce-.44,Ce+.44,-.3,0,2.08,2.65),o.painted.horizontal(Ht(m,Ce-.44,Ce+.44,G*it,G*(it+.17)),Xe+2.08,!1),ce(o.terra,Ce-.46,Ce+.46,-.25,.065,.96,1),o.terra.horizontal(Ht(m,Ce-.46,Ce+.46,G*it,G*(it-.065)),Xe+.96,!1),ce(o.timberDark,Ce-.44,Ce+.44,-.25,-.17,1,2.08),ro(o,ce,Ce-.44,Ce,1,2.08,-.16,o.timberDark),ro(o,ce,Ce,Ce+.44,1,2.08,-.16,o.timberDark),ce(o.ironB,5.6,5.88,.001,.004,.196,.426);for(const Z of[5.575,5.876])ce(o.painted,Z,Z+.029,0,.019,.17,.45);for(const Z of[.17,.422])ce(o.painted,5.604,5.876,0,.019,Z,Z+.028);for(let Z=0;Z<10;Z++){const Ie=.198+.0224*Z;ce(o.painted,5.604,5.876,.004,.014,Ie,Ie+.019)}}const Qt=new Et(Qo(Lt),e.ironGreen);Qt.name="elena-door-grilles",Qt.castShadow=Qt.receiveShadow=!0,s.add(Qt);const o0=new Et(Qo(qt),e.brass);o0.name="elena-brass-knobs",s.add(o0);const n0=F0.signs[0],[y0,L0]=B(m,Math.min(n0.along,g-n0.width/2-.05),it);i.push({x:y0,z:L0,y:Xe+n0.up,nx:-m.cx,nz:-m.cz,text:n0.text.join(" "),w:n0.width});const l0=F0.hatch;bt(o.painted,m,l0.along-l0.width/2,l0.along+l0.width/2,it-.025,it,l0.up-l0.height/2,l0.up+l0.height/2);const $0=new Pt;wn(o,m,F0.lantern.along,Fo,$0);const[K0,G0]=B(m,F0.lantern.along,0),at=new Et(bo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],K0,Fo-.386,G0,16),e.ceramicWhite);at.name="elena-unlit-globe",s.add(at);{const G=B(m,-.3,it+.3),te=B(m,-.3,-it-.3),ie=te[0]-G[0],de=te[1]-G[1],he=Math.hypot(ie,de),ce=[ie/he,de/he];Os(o,{p:G,d:ce,n:[ce[1],-ce[0]],len:he,H:x})}{const G=R0.gateway,te=G.opening[1],ie=G.thickness/2,de=new Jo;de.moveTo(-te-.16,0),de.lineTo(-te,0);const he=G.archCrown+.033;de.lineTo(-te,he),de.lineTo(te,he),de.lineTo(te,0),de.lineTo(te+.16,0),de.lineTo(te+.16,G.top-.13),de.quadraticCurveTo(0,G.top+.13,-te-.16,G.top-.13);const ce=new ms(de,{depth:G.thickness,bevelEnabled:!1,curveSegments:24});ce.rotateY(Math.atan2(Ft.ax,Ft.az));const[be,De]=B(Ft,-ie,0);ce.translate(be,0,De),S.push(ce);const Ce=(le,Ae,ze,Se)=>{const Ve=new Jo,Ze=.145*(le/.98)**2,Oe=G.top-.005-Ze-ze;Ve.moveTo(-le,Oe),Ve.quadraticCurveTo(0,Oe+2*Ze,le,Oe),Ve.lineTo(le,Oe+Se),Ve.quadraticCurveTo(0,Oe+Se+2*Ze,-le,Oe+Se);const $e=new ms(Ve,{depth:2*Ae,bevelEnabled:!1,curveSegments:24}),[We,ke]=B(Ft,-Ae,0);return $e.rotateY(Math.atan2(Ft.ax,Ft.az)).translate(We,0,ke)};S.push(Qo([Ce(.98,.21,0,.085),Ce(.94,.178,.059,.063)])),bt(o.ironB,Ft,-.141,.01,-te,te,G.archCrown,he+.002),o.ironB.horizontal(Ht(Ft,-.141,.01,-te,te),G.archCrown,!1);for(const[le,Ae,ze]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Se=ze/2;bt(o.ironB,Ft,le-Se,le+Se,Ae-Se,Ae+Se,0,.004),bt(o.rubber,Ft,le-Se+.011,le+Se-.011,Ae-Se+.011,Ae+Se-.011,.004,.007),bt(o.ironB,Ft,le-.016,le+.016,Ae-.04,Ae+.04,.007,.009)}for(const le of G.points){const Ae=ct(Ft,le[0],le[1])[1],ze=Math.sign(Ae),Se=(Qe,dt,Ke,Ye,Ne,yt,Rt)=>bt(Qe,Ft,dt,Ke,Math.min(Ye*ze,Ne*ze),Math.max(Ye*ze,Ne*ze),yt,Rt);Se(o.stucco,-ie,ie,te+.16,Math.abs(Ae),0,G.height),Se(o.painted,-ie-.025,ie+.025,te+.14,Math.abs(Ae),1.99,2.06);for(const Qe of[-ie-.025,ie])o.painted.horizontal(Ht(Ft,Qe,Qe+.025,ze*(te+.14),Ae),1.99,!1);const Ve=B(Ft,-.915,ze*(te-.022)),Ze=Jt(Ve,[Ft.ax+ze*.039*Ft.cx,Ft.az+ze*.039*Ft.cz]),Oe=(Qe,dt,Ke,Ye,Ne)=>{bt(o.ironB,Ze,Qe,dt,-Ke,Ke,Ye,Ne),o.ironB.horizontal(Ht(Ze,Qe,dt,-Ke,Ke),Ye,!1)},$e=.72/6,We=1.085;Oe(0,.75,.014,.045,.076),Oe(0,.75,.014,2.094,2.125);for(const Qe of[.015,.735])Oe(Qe-.014,Qe+.014,.015,.073,2.097);for(const Qe of[We-.335,We+.335])Oe(.026,.724,.009,Qe-.006,Qe+.006);for(let Qe=1;Qe<=5;Qe++){const dt=.015+$e*Qe;if(Qe===1||Qe===5){Oe(dt-.007,dt+.007,.0055,.074,We-.041),Oe(dt-.007,dt+.007,.0055,We+.041,2.096);const[Ke,Ye]=B(Ze,dt,0);E0.push(new es(.041,.007,6,16).rotateY(-Math.atan2(Ze.az,Ze.ax)).translate(Ke,We,Ye))}else Oe(dt-.006,dt+.006,.005,.074,2.096)}for(const Qe of[-1,1])for(const dt of[-1,1]){const[Ke,Ye]=B(Ze,.375+Qe*$e/2,0);E0.push(new xo(.009,Math.hypot($e,.21),.009).rotateZ(Math.atan2(-Qe*$e,dt*.21)).rotateY(-Math.atan2(Ze.az,Ze.ax)).translate(Ke,We+dt*.105,Ye))}Se(o.ironB,-.14,-.101,te-.026,te+.002,0,G.archCrown+.003);for(const Qe of[.23,1.54])Se(o.ironB,-.22,-.112,te-.037,te+.04,Qe,Qe+.07),o.ironB.horizontal(Ht(Ft,-.22,-.112,ze*(te-.037),ze*(te+.04)),Qe,!1);const ke=ze>0?1.36:1.15;Se(o.painted,.13,8.75,ke,ke+.18,0,ze>0?2.78:1.88),Se(o.painted,.13,8.75,ke-.025,ke+.205,1.87,1.94);for(const Qe of[ke-.025,ke+.18])o.painted.horizontal(Ht(Ft,.13,8.75,ze*Qe,ze*(Qe+.025)),1.87,!1);if(ze>0){Se(o.timberDark,2.55,2.55+1.62,ke-.03,ke,.62,2.02);for(let Ne=0;Ne<28;Ne++)Se(o.timber,2.55,2.55+1.62,ke-.045,ke-.03,.63+Ne*.049,.67+Ne*.049);Se(o.painted,2.55-.065,2.55+1.62+.065,ke-.22,ke,.51,.6),Se(o.terra,2.55-.08,2.55+1.62+.08,ke-.24,ke,.6,.635);for(let Ne=0;Ne<=12;Ne++){const yt=2.55+1.62*Ne/12;Se(o.ironG,yt-.011,yt+.011,ke-.212,ke-.19,.63,2.07)}for(const Ne of[.7,1.46,2.04]){Se(o.ironG,2.55,2.55+1.62,ke-.22,ke-.18,Ne,Ne+.028);for(const yt of[2.55,2.55+1.62])Se(o.ironG,yt-.012,yt+.012,ke-.2,ke,Ne,Ne+.028)}for(const Ne of Fa)Se(o.painted,Ne-.4,Ne+.4,.79,ke,0,.31),Se(o.coir,Ne-.36,Ne+.36,.84,ke-.05,.31,.32);const Ke=2.55-.065,Ye=2.55+1.62+.065;o.painted.horizontal(Ht(Ft,Ke,Ye,ke-.22,ke),.51,!1),o.terra.horizontal(Ht(Ft,Ke,Ye,ke-.24,ke-.22),.6,!1);for(const[Ne,yt]of[[2.55-.08,Ke],[Ye,2.55+1.62+.08]])o.terra.horizontal(Ht(Ft,Ne,yt,ke-.24,ke),.6,!1)}const[Ge,kt]=B(Ft,.16,ze*1.01),[tt,mt]=B(Ft,.16,ze*2.38);l.push({p:[Ge,kt],q:[tt,mt],n:[-Ft.ax,-Ft.az],top:2.42,base:1.65})}{let le=function(tt,mt,Qe,dt,Ke,Ye,Ne,yt=0){const Rt=(Dt,Gt)=>[We(mt+Gt,dt+Gt,Dt),We(Qe-Gt,dt+Gt,Dt),We(Qe-Gt,Ke-Gt,Dt),We(mt+Gt,Ke-Gt,Dt)],$t=Rt(Ye,0),xt=Rt(Ne,yt);tt.quad(xt[0],xt[1],xt[2],xt[3],mt,dt);for(let Dt=dt===0?1:0;Dt<4;Dt++){if(Dt===2&&Ke===1.87)continue;const Gt=(Dt+1)%4;tt.quad($t[Dt],$t[Gt],xt[Gt],xt[Dt])}};const Ae=R0.walls.find(tt=>tt.id==="elena-north-patio-east").doors[0],ze=4.4,Se=.625,Ve=Ae.width/2,Ze=Ae.height,Oe=Se+Ve+.1,$e=Oe+.035,We=(tt,mt,Qe)=>{const[dt,Ke]=B(Ft,ze+tt,Qe-1.15);return[dt,mt,Ke]};le(o.painted,-Oe,Oe,0,1.87,0,.004),le(o.painted,-Se+Ve,Se-Ve,0,1.87,.004,.022,.003);const ke=new Ro().setFromUnitVectors(new R(0,1,0),new R(Ft.cx,0,Ft.cz));for(const tt of[-1,1]){const mt=tt*Se,Qe=mt-Ve,dt=mt+Ve;le(o.ironB,Qe,dt,0,Ze,.004,.006),le(o.timberDark,Qe+.008,dt-.008,.012,Ze-.008,.006,.009);const Ke=(Ae.width-.022)/8;for(let xt=0;xt<8;xt++){const Dt=Qe+.011+xt*Ke;le(o.timberDark,Dt,Dt+Ke-.002,.016,Ze-.012,.009,.012,.002)}const Ye=tt<0?Qe-.1:dt;le(o.painted,Ye,Ye+.1,0,1.87,.004,.019,.003),le(o.ironB,Ye+.011,Ye+.089,1.35,1.46,.019,.021),le(o.painted,Ye+.018,Ye+.082,1.357,1.453,.021,.024);const[Ne,yt,Rt]=We(mt+tt*(Ve-.065),.83,.0175),$t=new to(.026,.016,.013,12);E0.push($t.applyQuaternion(ke).translate(Ne,yt,Rt))}const Ge=tt=>{const mt=2.025-.035*Math.cos(2*Math.PI*tt/$e);return[We(tt,1.94,.022),We(tt,mt,.022),We(tt,mt,-.194),We(tt,1.94,-.194)]};let kt=Ge(-$e);o.painted.quad(kt[0],kt[1],kt[2],kt[3]);for(let tt=1;tt<=40;tt++){const mt=Ge($e*(tt/20-1));for(let Qe=0;Qe<3;Qe++)o.painted.quad(kt[Qe],mt[Qe],mt[Qe+1],kt[Qe+1]);kt=mt}o.painted.quad(kt[3],kt[2],kt[1],kt[0])}const Te=ia.walls.find(le=>le.id==="elena-north-corner-patio-wall");for(let le=0;le<2;le++){const Ae=Te.points[le],ze=Te.points[le+1],Se=Math.hypot(ze[0]-Ae[0],ze[1]-Ae[1]),Ve=[(ze[0]-Ae[0])/Se,(ze[1]-Ae[1])/Se],Ze=[Ve[1],-Ve[0]],Oe={p:Ae,d:Ve,n:Ze,H:Te.height},$e=To(Oe);$e(o.stucco,le===1?.012:-.12,Se,-Te.thickness,0,0,Te.height),$e(o.painted,-.14,Se+.14,-Te.thickness-.03,.04,Te.height,Te.height+.065);const We=(ke,Ge=0)=>[Ae[0]+ke*Ve[0]+Ge*Ze[0],Ae[1]+ke*Ve[1]+Ge*Ze[1]];if(le)j2(o,Oe,s,e,a,Ia.lamp.out+Te.thickness/2);else{const{centre:ke,y:Ge,tileW:kt,words:tt,gap:mt}=Ia.sign,[Qe,dt]=We(ke-.04);i.push({x:Qe,z:dt,y:Ge,nx:Ze[0],nz:Ze[1],text:tt.join(" "),w:tt.join("").length*kt+2*mt});const Ke=Te.doors[0],Ye=Math.hypot(Ke.at[0]-Ae[0],Ke.at[1]-Ae[1]);for(let Ne=0;Ne<10;Ne++){const yt=Ye+Ke.width*(Ne/10-.5);$e(o.timberDark,yt,yt+Ke.width/10-.003,0,.046,0,Ke.height)}$e(o.ironB,Ye-.07,Ye-.035,.04,.1,1.07,1.14)}for(const ke of Ia.climbers.filter(Ge=>Ge.segment===le))l.push({p:We(ke.from),q:We(ke.to),n:Ze,top:ke.base+ke.height-.17,base:ke.base,stemAt:le===0?.36:void 0})}const _e=f0.doorWidth/2;bt(o.painted,c,-2.5/2,f0.wallWidth/2,-.09,.09,0,f0.wallHeight+f0.rise);const H=o.painted.seed,Z=o.terra.seed;o.painted.seed=o.terra.seed=-1;for(const le of f0.steps){const Ae=le.radius??0,ze=le.width/2,Se=($e,We,ke,Ge,kt,tt,mt)=>{const Qe=ze-Ae,dt=le.front+Ae;if(!Ae||Ge>=dt||We>=-Qe&&ke<=Qe){bt($e,c,We,ke,Ge,kt,tt,mt);return}const Ke=[B(c,We,kt),B(c,ke,kt)],Ye=new Map;for(const Ne of[1,-1]){let yt=Ne>0?ke:We;if(Ne*yt<=Qe){Ke.push(B(c,yt,Ge));continue}Ne>0&&$e===o.painted&&tt>0&&(Ke.push(B(c,ke,dt)),yt-=.004);for(let Rt=0;Rt<=16;Rt++){const $t=(Ne>0?Rt:16-Rt)*Math.PI/32,xt=Ne*Qe+(yt-Ne*Qe)*Math.cos($t),Dt=Math.cos($t)/(yt-Ne*Qe),Gt=Math.sin($t)/(Ge-dt),i0=Math.hypot(Dt,Gt);Ye.set(Ke.length,[(c.ax*Dt+c.cx*Gt)/i0,0,(c.az*Dt+c.cz*Gt)/i0]),Ke.push(B(c,xt,dt+(Ge-dt)*Math.sin($t)))}}$e.horizontal(Ke,mt),Ke.forEach(([Ne,yt],Rt)=>{const $t=(Rt+1)%Ke.length,[xt,Dt]=Ke[$t],Gt=Ye.get(Rt),i0=Ye.get($t);if(!Gt||!i0||Gt[0]*i0[0]+Gt[2]*i0[2]>.999999){$e.quad([Ne,tt,yt],[xt,tt,Dt],[xt,mt,Dt],[Ne,mt,yt]);return}const m0=Math.hypot(xt-Ne,Dt-yt),W0=$e.vertex([Ne,tt,yt],Gt,0,0),V0=$e.vertex([xt,tt,Dt],i0,m0,0),N0=$e.vertex([xt,mt,Dt],i0,m0,mt-tt),h0=$e.vertex([Ne,mt,yt],Gt,0,mt-tt);$e.tri(W0,V0,N0),$e.tri(W0,N0,h0)})};Se(o.painted,-le.width/2,le.width/2,le.front,le.back,0,le.top-.02),Se(o.painted,-le.width/2+.001,le.width/2-.001,le.front+.002,le.back-.001,le.top-.02,le.top-.003);const Ve=Math.round(le.width/f0.tile),Ze=le.width/Ve,Oe=(le.back-le.front)/2;for(let $e=0;$e<2;$e++){const We=le.front+$e*Oe;for(let ke=0;ke<Ve;ke++){const Ge=ke*Ze-le.width/2;Se(o.terra,Ge,Ge+Ze-.004,We,We+Oe-.004,le.top-.02,le.top)}}}o.painted.seed=H,o.terra.seed=Z;{const{height:le,ring:Ae}=f0.bed,[ze,Se]=f0.steps,[Ve,Ze]=ct(c,Ae[0][0],Ae[0][1]),{width:Oe,end:$e,far:We,near:ke,bend:Ge,shoulder:kt,start:tt}=cr(c),mt=Se.width/2,Qe=Ge+Oe/2,dt=-.18/2,Ke=Oe/2-.003,Ye=(xt,Dt)=>B(c,xt,Dt),Ne=[Ye(mt,dt),Ye(mt,Se.back),Ye(mt,ze.back),Ye(Ge+Ke,ze.back),Ye(Ge+Ke,ke+Ke),Ye(tt,ke+Ke),Ye(kt,We+Ke),Ye($e,We+Ke),Ye($e,dt)],yt=(xt,Dt,Gt)=>o.painted.quad([Dt[0],Gt,Dt[1]],[xt[0],Gt,xt[1]],[xt[0],le,xt[1]],[Dt[0],le,Dt[1]]);yt(Ne[1],Ne[2],Se.top-.02);for(let xt=2;xt<Ne.length-1;xt++)yt(Ne[xt],Ne[xt+1],xt===2?ze.top-.02:-.012);const Rt=le-.06,$t=[Ye(Qe+.035,ke+Oe/2+.035),Ye(Qe+.035,ze.back+.035),Ye(Ve+.014,ze.back+.035),Ye(Ve+.014,dt-.11),Ye($e-.06,dt-.11),Ye($e-.06,Ze+.105)];o.painted.horizontal(Ne,le,!0,void 0,[$t]);for(let xt=0;xt<$t.length;xt++)yt($t[xt],$t[(xt+1)%$t.length],Rt);o.coir.horizontal($t,Rt)}{const{ring:le,height:Ae}=f0.eastPlanter,[,,[ze],[,Se],[Ve]]=le.map(([h0,v0])=>ct(c,h0,v0)),[Ze,Oe,$e]=f0.steps,We=-Oe.width/2,ke=-.18/2,Ge=(h0,v0)=>B(c,h0,v0),kt=Ve+.12,tt=[Ge(We,ke),Ge(We,$e.front),Ge(We,Oe.back-.004),Ge(We,Ze.back),Ge(-Ze.width/2,Ze.back),Ge(ze,Ze.back),Ge(ze,Se+.03),Ge(ze-.009,Se+.009),Ge(ze-.03,Se),Ge(kt,Se),Ge(kt,-1.119),Ge(Ve-.018,-1.119),Ge(Ve-.018,ke),Ge(-2.5/2,ke)],mt=(h0,v0,T0)=>{for(let J0=0;J0<T0;J0++){const[S0,b]=h0[J0],[M,I]=h0[(J0+1)%h0.length],E=v0[J0]??-.012;E>=Ae||o.painted.quad([S0,E,b],[M,E,I],[M,Ae,I],[S0,Ae,b])}};mt(tt,[$e.top,Oe.top-.02,Oe.top,Ze.top-.02],4),mt(tt.slice(10),[],tt.length-11);const Qe=tt.slice(),dt=.022,Ke=o.painted,Ye=(h0,v0)=>{const[T0,J0]=tt[h0],S0=Math.max(0,Math.min(2,h0-6))*Math.PI/4,b=c.ax*Math.cos(S0)-c.cx*Math.sin(S0),M=c.az*Math.cos(S0)-c.cz*Math.sin(S0),I=[];for(let E=-1;E<=5;E++){const D=Math.max(E,0)*Math.PI/10,C=Math.cos(D),q=Math.sin(D),j=dt*(1-C),F=E<0?-.012:Ae-dt*(1-q),_=[T0-b*j,J0-M*j];E===5&&(Qe[h0]=_),I.push(Ke.vertex([_[0],F,_[1]],v0?[v0[0],0,v0[1]]:[b*C,q,M*C],h0,F))}return I};let Ne=Ye(5);for(let h0=6;h0<=9;h0++){const v0=Ye(h0);for(let T0=1;T0<Ne.length;T0++)Ke.tri(Ne[T0-1],v0[T0-1],v0[T0]),Ke.tri(Ne[T0-1],v0[T0],Ne[T0]);Ne=v0}const yt=(h0,v0,T0)=>{const J0=([M,I],E)=>Ke.vertex([M,E,I],[T0[0],0,T0[1]],h0,E),S0=[J0(tt[v0],-.012),...Ye(h0,T0)],b=J0(tt[v0],Ae);v0>h0&&S0.reverse();for(let M=1;M<S0.length;M++)Ke.tri(b,S0[M-1],S0[M])};yt(5,4,[-c.cx,-c.cz]),yt(9,10,[c.ax,c.az]);const Rt=-Ze.width/2+5e-4,$t=Ze.top-5e-4,xt=Ze.back-.004,Dt=Ge(Rt,Se),Gt=tt[8],i0=Ge(Rt,xt),m0=Ge(ze,xt),W0=(h0,[v0,T0],[J0,S0],b,M)=>h0.quad([v0,b,T0],[J0,b,S0],[J0,M,S0],[v0,M,T0]);o.painted.seed=o.terra.seed=-1,W0(o.painted,Dt,Gt,-.012,Ze.top-.02),W0(o.terra,Dt,Gt,Ze.top-.02,$t),o.terra.horizontal([Dt,Gt,tt[7],tt[6],m0,i0],$t),W0(o.terra,m0,Ge(-Ze.width/2,xt),$t-.003,$t),o.painted.horizontal([Ge(Rt+.001,xt),m0,tt[5],Ge(Rt+.001,Ze.back)],$t-.003),o.painted.seed=H,o.terra.seed=Z;const V0=[Ge(Ve+.1,Se+.12),Ge(ze,Se+.12),Ge(ze,ke-.09),Ge(Ve+.1,ke-.09)];o.painted.horizontal(Qe,Ae,!0,void 0,[V0]);const N0=Ae-.065;mt(V0,V0.map(()=>N0),V0.length),o.coir.horizontal(V0,N0)}{const le=f0.rise,Ae=le+f0.doorHeight,ze=_e-.054,Se=ze-.077,Ve=o.timberDark,Ze=Ve.seed,Oe=(Ke,Ye,Ne)=>{const[yt,Rt]=B(c,Ke,Ye);return[yt,Ne,Rt]},$e=[[le+.009,le+.124],[le+.67,le+.819],[Ae-.168,Ae-.079]];bt(Ve,c,-_e,_e,-.098,-.086,le,Ae);for(const[Ke,Ye]of[[$e[0][1],$e[1][0]],[$e[1][1],$e[2][0]]]){const Ne=Ye-Ke,yt=Xe+So+.1;Ve.seed=-Ne;for(let Rt=0;Rt<4;Rt++){const $t=Se*(Rt*.5-1),xt=$t+Se*.5,Dt=(i0,m0)=>[Rt%2?.106-i0:i0,yt+(Rt<2?m0:Ne-m0)],Gt=(i0,m0,W0,V0,N0,h0)=>Ve.quadUV(Oe(i0,m0,Ke),Oe(i0,m0,Ye),Oe(V0,N0,Ye),Oe(V0,N0,Ke),Dt(W0,0),Dt(W0,Ne),Dt(h0,Ne),Dt(h0,0));Gt($t,-.098,0,$t+.005,-.108,.003),Gt($t+.005,-.108,.003,xt-.005,-.108,.103),Gt(xt-.005,-.108,.103,xt,-.098,.106)}}Ve.seed=Ze;for(const Ke of[-1,1]){const Ye=(Ne,yt,Rt,$t)=>bt(Ve,c,Ke>0?Ne:-yt,Ke>0?yt:-Ne,Rt,-.097,le,$t);Ye(Se,ze,-.13,Ae-.079),Ye(ze+.009,_e,-.125,Ae-.046),Ye(ze+.017,ze+.032,-.142,Ae-.061)}bt(Ve,c,-_e,_e,-.125,-.097,Ae-.046,Ae),bt(Ve,c,-ze-.032,ze+.032,-.142,-.097,Ae-.061,Ae-.046),Ve.horizontal(Ht(c,-ze-.032,ze+.032,-.142,-.098),Ae-.061,!1);for(const[Ke,Ye]of $e){const Ne=(yt,Rt,$t,xt)=>Ve.quadUV(Oe(-Se,Rt,yt),Oe(-Se,xt,$t),Oe(Se,xt,$t),Oe(Se,Rt,yt),[yt,0],[$t,0],[$t,2*Se],[yt,2*Se]);Ne(Ke,-.098,Ke,-.124),Ne(Ke,-.124,Ke+.007,-.13),Ne(Ke+.007,-.13,Ye-.007,-.13),Ne(Ye-.007,-.13,Ye,-.124),Ne(Ye,-.124,Ye,-.098)}const We=-ze+.041,ke=le+.81;bt(o.ironB,c,We-.017,We+.017,-.141,-.128,ke-.126,ke+.058),bt(o.ironB,c,We-.009,We+.009,-.18,-.139,ke-.009,ke+.009),bt(o.ironB,c,We-.012,We+.079,-.184,-.17,ke-.009,ke+.009);const[Ge,kt]=B(c,We+.049,-.129),tt=new R(-c.cx,0,-c.cz),mt=new Ro().setFromUnitVectors(new R(0,1,0),tt),Qe=bo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);E0.push(Qe.applyQuaternion(mt).translate(Ge,ke-.091,kt));for(const Ke of[-_e-f0.frame.width,_e])bt(o.painted,c,Ke,Ke+f0.frame.width,-.15,.1,0,2.36);bt(o.painted,c,-_e,_e,-.15,.1,Ae,2.36),o.painted.horizontal(Ht(c,-_e,_e,-.15,-.125),Ae,!1);const dt=(Ke,Ye,Ne,yt,Rt)=>{const $t=Dt=>{const Gt=Ke*(Dt/8-1),i0=.0275*(1+Math.cos(Math.PI*Gt/Ke)),m0=(W0,V0)=>{const[N0,h0]=B(c,Gt,W0);return[N0,V0+i0,h0]};return[m0(Ye-.06,yt),m0(-Ye,yt),m0(-Ye,Ne),m0(Ye-.06,Ne)]};let xt=$t(0);o.painted.quad(xt[0],xt[1],xt[2],xt[3]);for(let Dt=1;Dt<=16;Dt++){const Gt=$t(Dt);for(let i0=Rt?0:1;i0<4;i0++){const m0=(i0+1)%4;o.painted.quad(xt[i0],Gt[i0],Gt[m0],xt[m0])}xt=Gt}o.painted.quad(xt[3],xt[2],xt[1],xt[0])};dt(f0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),dt(f0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ie=ia.walls.find(le=>le.id==="cervantes-north-garden-wall-west"),[Re,we]=Ie.points,Ue=Jt(we,[Re[0]-we[0],Re[1]-we[1]]),ft=Math.hypot(Re[0]-we[0],Re[1]-we[1]);bt(o.painted,Ue,0,ft,-.11,.11,0,Ie.height+jt),bt(o.painted,Ue,0,ft,-.14,.14,Ie.height+jt,Ie.height+jt+.065);for(const le of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:B(Ue,le,-.13),q:B(Ue,le+2.12,-.13),n:[-Ue.cx,-Ue.cz],top:2.75,base:1.25});for(const le of[-.535,-.175])bt(o.ironB,st,-1.015,-.665,le-.175,le+.175,0,.004),bt(t,st,-1.004,-.676,le-.164,le+.164,.004,.006);Y0.forEach((le,Ae)=>{const ze=jt*(Ae+1)/Y0.length,[Se,Ve,Ze,Oe]=Ht(st,le,Y0[Ae+1]??U0,.02,.78),$e=(We,ke,Ge=0)=>o.painted.quad([We[0],Ge,We[1]],[ke[0],Ge,ke[1]],[ke[0],ze,ke[1]],[We[0],ze,We[1]],0,Ge);$e(Ve,Se),$e(Oe,Ze),$e(Se,Oe,jt*Ae/Y0.length),Ae===Y0.length-1&&$e(Ze,Ve),bt(t,st,le-.016,le+.095,.01,.78,ze-.043,ze+.004)})}y2(o,e,s,i,l);const zt=z0,Ot=6.05;bt(o.stucco,zt,fo,O0,-a0-.3,-a0,0,Ot),bt(o.stucco,zt,fo,O0,a0,a0+.3,0,Ot),bt(o.painted,zt,fo,O0,-a0,a0,go,go+.25),bt(o.stucco,zt,fo,O0,-a0-.3,a0+.3,Ot-.2,Ot),o.soffit.horizontal(Ht(zt,fo,O0,-a0,a0),go,!1),S.push(hs(zt,fo-.3,a0+.3,0,Ot,a0-.1,jt+1.48,.3)),S.push(hs(zt,O0-.3,a0+.3,0,Ot,1.1,jt+1.73,.3));{const[G,te]=B(zt,3.4,0);wn(o,zt,3.4,go),r.push({x:G,y:go-.39,z:te}),a.push({x:G,y:go-.39,z:te,hanging:!0});const ie=B(zt,fo-.3,-a0-.3),de=B(zt,fo-.3,a0+.3),he=de[0]-ie[0],ce=de[1]-ie[1],be=Math.hypot(he,ce),De=[he/be,ce/be];Os(o,{p:ie,d:De,n:[-zt.ax,-zt.az],len:be,H:Ot});const Ce=B(zt,1.68,a0-.01);i.push({x:Ce[0],y:jt+1.74,z:Ce[1],nx:-zt.cx,nz:-zt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Te of[-1,1]){const _e=(H,Z,Ie,Re,we,Ue,ft)=>bt(H,zt,Z,Ie,Te*a0-Math.max(Te*Re,Te*we),Te*a0-Math.min(Te*Re,Te*we),jt+Ue,jt+ft);_e(o.painted,fo,7.1,0,.045,0,.14),_e(o.timberDark,2.24,3.96,0,.084,0,2.3),_e(o.painted,2.18,4.02,0,.26,0,.095),_e(o.terra,2.23,3.97,.08,.24,.095,.11);for(const H of[2.33,3.11]){_e(o.timber,H,H+.76,.084,.11,.11,2.22);for(const[Z,Ie]of[[.2,.86],[.97,2.13]])_e(o.timberDark,H+.08,H+.68,.11,.132,Z,Ie),_e(o.timber,H+.11,H+.65,.132,.145,Z+.035,Ie-.035)}for(const H of[3.02,3.16])_e(o.ironB,H,H+.034,.11,.19,.92,.98);_e(o.timberDark,5.13,5.91,0,.035,1,2.08);for(let H=0;H<18;H++)_e(o.timber,5.16,5.88,.035,.056,1.04+.055*H,1.08+.055*H);_e(o.terra,5.08,5.96,0,.13,.96,1)}}{const G=uo.find(H=>H.id==="miguel-inner"),te=G.pts[G.pts.length-2],ie=G.pts[G.pts.length-1],de=Jt(te,[ie[0]-te[0],ie[1]-te[1]]),he=Math.hypot(ie[0]-te[0],ie[1]-te[1]);S.push(hs(de,he-.6,2.6,0,3.6,.85,jt+2,.35));for(const H of[-1,1]){const Z=(we,Ue,ft,le,Ae,ze,Se)=>bt(we,g0,Ue,ft,H>0?le:-Ae,H>0?Ae:-le,jt+ze,jt+Se);Z(o.painted,-.36,ao-.94,1.27,1.55,0,3.4),Z(o.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const we of[1.14,1.85]){for(const[Ue,ft]of[[.12,.84],[.95,2.15]])Z(o.timber,we,we+.65,1.18,1.2,Ue,ft);Z(o.ironB,we+.53,we+.58,1.13,1.19,.89,.95)}Z(o.painted,1.03,2.63,1.03,1.265,0,.08);const Ie=B(g0,ao-1,H*.54),Re=B(g0,ao-1,H*1.7);l.push({p:Ie,q:Re,n:[-g0.ax,-g0.az],top:3.28,base:2.48})}o.soffit.horizontal(Ht(g0,-.35,ao,-1.27,1.27),go,!1),bt(o.painted,g0,-.35,ao,-1.4,1.4,go,go+.24);for(const H of[2.55,7.35])wn(o,g0,H,go);for(const H of[-1,1]){const Z=1.27*H,Ie=Math.min(Z,Z-H*.05),Re=Math.max(Z,Z-H*.05);bt(o.timberDark,g0,6.35,7.26,Ie,Re,jt,jt+2.14);for(let we=0;we<3;we++)bt(o.timber,g0,6.43,7.18,Ie-.02,Re+.02,jt+.16+we*.63,jt+.71+we*.63)}S.push(hs(g0,ao-1.18,1.55,0,4,1.05,jt+1.68,.24));const ce=B(de,he-.6,2.6),be=B(de,he-.6,-2.6),De=be[0]-ce[0],Ce=be[1]-ce[1],Te=Math.hypot(De,Ce),_e=[De/Te,Ce/Te];Os(o,{p:ce,d:_e,n:[_e[1],-_e[0]],len:Te,H:3.6})}const d0=(G,te)=>{const[ie,de]=ct(st,G,te);return ie>-.95&&ie<4.3&&de<0},Vt=(G,te)=>b1(p,G,te),_0=(G,te)=>eo(H0[1],G,te,.35)||eo(H0[2],G,te,.35)||eo(H0[3],G,te,.35)||eo(H0[0],G,te,.1);for(const G of uo){let te=0;for(let ie=0;ie+1<G.pts.length;ie++){const de=G.pts[ie],he=G.pts[ie+1],ce=Math.hypot(he[0]-de[0],he[1]-de[1]),be=[(he[0]-de[0])/ce,(he[1]-de[1])/ce];for(const De of[-1,1]){const Ce=[-be[1]*De,be[0]*De],Te=.3;let _e=null,H=null;const Z=Re=>{if(_e===null)return;const we=_e,Ue=Re,ft=de[0]+be[0]*((we+Ue)/2)+Ce[0]*(G.hw+.06),le=de[1]+be[1]*((we+Ue)/2)+Ce[1]*(G.hw+.06),Ae=X1(ft,le);if(G.id==="cervantes"&&De>0&&(ie===2||ie===1&&we>ce-1.3)){_e=null;return}if(G.id==="cervantes"&&ie===1&&De<0&&Math.abs(Ue-12.6)<.01&&we<11.28){const ze=(tt,mt,Qe)=>[de[0]+be[0]*tt+Ce[0]*mt,Qe,de[1]+be[1]*tt+Ce[1]*mt],Se=[[we,.75,.87,Ae+.2],[11.28,.75,.87,Ae+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([tt,mt,Qe,dt])=>[ze(tt,mt,0),ze(tt,Qe,0),ze(tt,mt,dt),ze(tt,Qe,dt)]),[Ve,Ze,Oe,$e]=Se[0];o.painted.quad(Ze,Ve,Oe,$e);for(let tt=1;tt<Se.length;tt++){const[mt,Qe,dt,Ke]=Se[tt-1],[Ye,Ne,yt,Rt]=Se[tt];o.painted.quad(mt,Ye,yt,dt),o.painted.quad(Ne,Qe,Ke,Rt),o.painted.quad(Ke,dt,yt,Rt)}const[We,ke,Ge,kt]=Se[Se.length-1];o.painted.quad(We,ke,kt,Ge),_e=null;return}if(G.id==="cervantes"&&ie===2){const ze=(Ve,Ze,Oe)=>[de[0]+be[0]*Ve+Ce[0]*Ze,Oe,de[1]+be[1]*Ve+Ce[1]*Ze],Se=[we,...we<U0&&Ue>U0?[U0]:[],Ue];for(let Ve=1;Ve<Se.length;Ve++){const Ze=Se[Ve-1],Oe=Se[Ve],$e=.18+jt*Math.min(1,Ze/U0),We=.18+jt*Math.min(1,Oe/U0),ke=De>0?.75:.87,Ge=1.62-ke;o.painted.quad(ze(Ze,ke,$e),ze(Ze,Ge,$e),ze(Oe,Ge,We),ze(Oe,ke,We)),o.painted.quad(ze(Ze,ke,0),ze(Ze,ke,$e),ze(Oe,ke,We),ze(Oe,ke,0)),o.painted.quad(ze(Oe,Ge,0),ze(Oe,Ge,We),ze(Ze,Ge,$e),ze(Ze,Ge,0))}_e=null;return}o.painted.obox(ft,le,be[0],be[1],Ue-we,.12,0,Ae+.2),_e=null},Ie=Re=>{if(H===null)return;const we=H,Ue=Re;if(Ue-we>.5){const ft=G.front+.13,le=de[0]+be[0]*((we+Ue)/2)+Ce[0]*ft,Ae=de[1]+be[1]*((we+Ue)/2)+Ce[1]*ft,ze=ie===2&&De<0&&Math.abs(we-4.2)<.01&&Ue===ce,Se=G.id==="cervantes"&&(ze||Mn(le,Ae))?ho([o.stucco.idx,o.painted.idx]):void 0,Ve=1.85;o.stucco.obox(le,Ae,be[0],be[1],Ue-we,.26,-.02,Ve),o.painted.obox(le,Ae,be[0],be[1],Ue-we+.02,.32,Ve,Ve+.06),o.painted.obox(le,Ae,be[0],be[1],Ue-we,.2,Ve+.06,Ve+.12);const Ze=Jt([le,Ae],be),Oe=(Ue-we)/2,$e=Ht(Ze,-Oe-.01,Oe+.01,-.16,.16),We=Ht(Ze,-Oe,Oe,-.13,.13);o.painted.horizontal($e,Ve,!1,void 0,[We]),Se==null||Se();const ke=[de[0]+be[0]*we+Ce[0]*G.front,de[1]+be[1]*we+Ce[1]*G.front],Ge=[de[0]+be[0]*Ue+Ce[0]*G.front,de[1]+be[1]*Ue+Ce[1]*G.front];l.push({p:ke,q:Ge,n:[-Ce[0],-Ce[1]],top:Ve+.1})}H=null};for(let Re=0;Re<ce;Re+=Te){const we=Re+Te/2,Ue=de[0]+be[0]*we+Ce[0]*(G.hw+.06),ft=de[1]+be[1]*we+Ce[1]*(G.hw+.06);let le=!Vt(Ue,ft)&&!_0(Ue,ft);for(const dt of uo)dt!==G&&as(dt,Ue,ft).d<dt.hw+.1&&(le=!1);for(const dt of H0)eo(dt,Ue,ft,.05)&&(le=!1);Ue>It.x0&&Ue<It.x1&&ft>It.z0&&ft<It.z1&&(le=!1);const Ae=G.id==="pool-link"||G.id==="elena-north"&&we<B1+8.8,ze=G.id==="cervantes"&&De>0&&Math.abs(ct(c,Ue,ft)[0])<.72,Se=G===O1||G===Hn&&(ie>0||we>29.6||we<(De>0?18.6:10)),Ve=G.id==="cervantes"&&De<0&&d0(Ue,ft);(ze||Ae||Se||Ve)&&(le=!1);const Ze=G.id==="cervantes"&&Mn(Ue,ft);le&&!Ze&&_e===null&&(_e=Re),(!le||Ze)&&Z(Re);const Oe=de[0]+be[0]*we+Ce[0]*(G.front+.15),$e=de[1]+be[1]*we+Ce[1]*(G.front+.15);let We=!Vt(Oe,$e)&&!_0(Oe,$e)&&!Gn(Oe,$e,.3);for(const dt of uo)dt!==G&&as(dt,Oe,$e).d<dt.front+.05&&(We=!1);Math.hypot(Oe+145.08,$e-52.69)<3.3&&(We=!1),(Se||Ve||Ae||G.id==="elena-north"&&De>0&&we>33||G.id==="cervantes"&&De>0&&te+we>12.5)&&(We=!1),We&&H===null&&(H=Re),We||Ie(Re);const ke=(G.hw+.15+G.front)/2,Ge=de[0]+be[0]*we+Ce[0]*ke,kt=de[1]+be[1]*we+Ce[1]*ke,[tt,mt]=ct(st,Ge,kt);!(tt>-.8&&tt<4.2&&mt<-.7&&mt>-3)&&le&&!Vt(Ge,kt)&&!Gn(Ge,kt,.1)&&Math.round(we/Te)%2===0&&f.push({x:Ge,z:kt,nx:Ce[0],nz:Ce[1],width:G.front-G.hw-.2,lane:G.id,s:te+we})}Z(ce),Ie(ce)}te+=ce}}o.painted.obox((It.x0+It.x1)/2,It.z1+.1,1,0,It.x1-It.x0,.2,0,.5),M2(o),a2(o),r2(s,e);const Tt=(G,te,ie=!0,de="")=>{if(!G.vertexCount)return;const he=new Et(G.build(),te);he.castShadow=ie,he.receiveShadow=!0,he.name=de,s.add(he)};Tt(Zt,Wt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Tt($0,Wt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Mo},surface:`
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
  vec2 centre = axis*(${F0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Tt(n,tr(),!0,"eva-whitewash"),Tt(o.stucco,e.stucco,!0,"stucco"),Tt(o.painted,e.painted,!0,"painted"),Tt(o.glass,e.glass,!1,"glass"),Tt(o.timber,e.timber,!0,"timber"),Tt(o.timberDark,e.timberDark,!0,"timberDark"),Tt(o.ironG,e.ironGreen,!0,"ironG"),Tt(o.ironB,e.ironBlack,!0,"ironB"),Tt(o.terra,e.terracotta,!0,"terra"),Tt(o.eaveClay,e.pot,!0,"eave-course"),Tt(o.roof,e.roof,!0,"roof"),Tt(o.soffit,e.painted,!1,"soffit"),Tt(o.lantern,e.lanternPane,!1,"lantern"),Tt(o.pane,e.lanternPane,!1,"lantern-panes");{const G=new Da(.032,12,8);for(const te of r){const ie=new Et(G,e.bulb);ie.position.set(te.x,te.y,te.z),ie.scale.set(1,1.35,1),s.add(ie)}}if(E0.length){const G=new Et(Qo(E0),e.ironBlack);G.castShadow=!0,G.receiveShadow=!0,G.name="lantern-iron",s.add(G)}if(qs.length){const G=new Et(Qo(qs),e.terracotta);G.castShadow=!0,G.receiveShadow=!0,G.name="tile-mouths",s.add(G)}Tt(t,e.junctionStone,!0,"elena-inserts"),Tt(e0,D2(),!1,"elena-lion-border"),Tt(o.ceramic,e.ceramicBlue,!1,"ceramic"),Tt(o.awning,e.awning,!0,"awnings"),Tt(o.shutterG,e.timberGreen,!0,"shutters-green"),Tt(o.coir,e.coir,!1,"doormats"),Tt(o.hose,e.hose,!0,"hose"),Tt(o.rubber,e.rubber,!1,"rubber");for(const[G,te]of S.entries()){const ie=new Et(te,G<2?e.painted:e.stucco);ie.castShadow=!0,ie.receiveShadow=!0,s.add(ie)}{const[G,te]=B(He,oo/2,0),[ie,de]=B(z0,O0/2,0),he=be=>Math.min(Math.hypot(be[0]-G,be[1]-te),Math.hypot(be[0]-ie,be[1]-de)),ce=Ca.slice().sort((be,De)=>he(be)-he(De)).slice(0,24);St.uStains.value.forEach((be,De)=>ce[De]?be.set(ce[De][0],ce[De][1],ce[De][2],ce[De][3]):be.set(0,0,0,0))}return{group:s,masses:p,lanterns:a,climbers:l,beds:f,signs:i,bulbs:r}}function V2(){return{stucco:m1(),stuccoWarm:m1(new ot(1,.97,.92),"stuccoWarm"),painted:Sc(),glass:Dc(),timber:ya(new ot(.3,.15,.07),"timber"),timberDark:ya(new ot(.16,.085,.045),"timberDark"),timberBench:ya(new ot(.11,.07,.045),"timberBench"),ironGreen:En(new ot(.035,.085,.055),"ironGreen"),ironBlack:En(new ot(.018,.018,.02),"ironBlack"),terracotta:Pc(),rubber:Ac(),roof:Tc(),leaves:fn("leaves",.72),bracts:fn("bracts",.6),fronds:fn("fronds",.5),bark:Ra(),palmBark:Ra(new ot(.24,.19,.13),"palmbark"),pot:Ec(),ceramicBlue:La(null,new ot(.55,.62,.78),"ceramicBlue"),ceramicWhite:La(null,new ot(.8,.8,.76),"ceramicWhite"),coping:qc(),steel:_c(),poolTile:jc(),awning:Ic(),lantern:v1(7),lanternPane:Rc(),bulb:v1(55),foliageCore:Gc(),brass:Cc(),lawnLime:Wt({key:"elena-rim",surface:`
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
}`}),junctionStone:Wt({key:"elena-aggregate",surface:J1+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${st.ox},${st.oz});
  vec2 axis = vec2(${st.ax},${st.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Y0[0]} : (course < 2.5 ? ${Y0[1]} : ${Y0[2]});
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
}`}),lawn:Wt({key:"elena-turf",uniforms:{uPoolPlan:{value:$1()}},surface:`
${U1}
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
}`}),cushion:As(new ot(.72,.68,.6),"cushion"),lounger:As(new ot(.75,.74,.72),"loungerframe"),lifeRing:As(new ot(.75,.12,.06),"lifering"),lifeRingWhite:As(new ot(.8,.8,.78),"liferingw"),soil:As(new ot(.12,.08,.05),"soil"),timberGreen:ya(new ot(.035,.11,.06),"timberGreen"),coir:Lc(),hose:As(new ot(.03,.22,.06),"hose"),soilMound:Fc()}}function N2(e,t,s){const{water:n,id:o}=t,r=new Pt,a=new Pt,l=new Pt;l.horizontal(n,pc);const f=n.map(([i,h],d)=>{const[p,u]=n[(d+n.length-1)%n.length],[m,x]=n[(d+1)%n.length],z=Math.hypot(x-u,m-p);return(w,g)=>[i+(x-u)*w/z,g,h-(m-p)*w/z]});let c=0;for(let i=0;i<n.length;i++){const h=(i+1)%n.length,d=f[i],p=f[h],u=c+Math.hypot(n[i][0]-n[h][0],n[i][1]-n[h][1]);a.quadUV(d(0,-.4),p(0,-.4),p(0,0),d(0,0),[c,-.4],[u,-.4],[u,0],[c,0]);const m=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<m.length;x++){const z=m[x-1],w=m[x];r.quadUV(d(...z),p(...z),p(...w),d(...w),[c,0],[u,0],[u,.03],[c,.03])}c=u}for(const[i,h,d]of[[a,s.poolTile,"mosaic"],[r,s.coping,"coping"],[l,Wc(t),"water"]]){const p=new Et(i.build(),h);p.name=o+"-"+d,p.receiveShadow=!0,p.castShadow=d==="coping",e.add(p)}}function U2(e,t){const s=new co;s.name="pool-gardens";const n=[];for(const d of t)N2(s,d,e);const o=[],r=(d,p=.022)=>{const u=new fa(d.map(m=>new R(...m)));o.push(new la(u,d.length*7,p,10,!1))},a=(d,p)=>{o.push(new to(.055,.07,.028,16).translate(d,.014,p))};function l(d,p,u){const[m,x]=u,z=p[0]-d[0],w=p[1]-d[1],g=Math.hypot(z,w);for(const k of[-1,1]){const[A,P]=k<0?d:p,S=m+z*k/2,y=x+w*k/2;a(A,P),r([[A,0,P],[A,.59,P],[(A+S)/2,.79,(P+y)/2],[S,.56,y],[S,-.96,y]]),n.push({x:A,z:P,r:.09})}for(const k of[-.12,-.44,-.76])o.push(new xo(g,.028,.1).rotateY(-Math.atan2(w,z)).translate(m,k,x))}for(const d of t)for(const p of d.ladders??[])l(...p);for(const{steps:d}of t){if(!d)continue;const{start:[p,u],forward:[m,x]}=d;for(const z of[-.35,.35]){const w=(k,A)=>[p+k*m-z*x,A,u+k*x+z*m],g=w(-.35,0);a(g[0],g[2]),r([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[d,p]of t.flatMap(u=>u.showers??[]))a(d,p),r([[d,0,p],[d,1.8,p],[d-.03,1.99,p],[d-.19,2.13,p],[d-.33,2.13,p],[d-.36,2.09,p]],.024),o.push(new to(.031,.068,.046,20).translate(d-.36,2.07,p)),o.push(new to(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,p)),n.push({x:d,z:p,r:.07});const f=[],c=[];for(const[d,p]of t.flatMap(u=>u.covers??[]))f.push(new to(.14,.14,.008,48).translate(d,.004,p)),c.push(new to(.012,.012,.003,12).translate(d+.08,.009,p));for(const[d,p]of t.flatMap(u=>u.drains??[])){const u=new Pt;u.box(d-.19,0,p-.19,d+.19,.006,p+.19),f.push(u.build()),c.push(new to(.15,.15,.006,48).translate(d,.009,p));for(const m of[.054,.079,.104,.129])o.push(new es(m,.004,6,48).rotateX(Math.PI/2).translate(d,.013,p));for(let m=0;m<4;m++)o.push(new xo(.27,.005,.008).rotateY(m*Math.PI/4).translate(d,.014,p));o.push(new to(.042,.042,.01,24).translate(d,.015,p))}for(const[d,p]of[[f,e.coping],[c,e.ironBlack]]){if(!d.length)continue;const u=new Et(Qo(d),p);u.receiveShadow=!0,s.add(u)}const i=[],h=[];for(const{centre:d,rings:p}of t)for(const[u,m]of p??[]){const x=Math.atan2(d[0]-u,d[1]-m);a(u,m),o.push(new to(.025,.031,1.23,12).translate(u,.615,m));const z=w=>w.translate(0,0,.104).rotateY(x).translate(u,.92,m);o.push(new xo(.042,.04,.21).rotateY(x).translate(u+.08*Math.sin(x),1.135,m+.08*Math.cos(x))),i.push(z(new es(.287,.064,14,56)));for(let w=0;w<4;w++)h.push(z(new es(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),h.push(z(new es(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));n.push({x:u,z:m,r:.13})}for(const[d,p]of[[o,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!d.length)continue;const u=new Et(Qo(d),p);u.castShadow=u.receiveShadow=!0,s.add(u)}return{group:s,obstacles:n}}function $2(e){const{group:t,obstacles:s}=U2(e,[Za,Ka]),n=new Pt,o=new Pt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;o.box(a-.235,.048,.45,a+.235,.477,.454);for(let l=0;l<10;l++)n.box(a-.228,.062+.04*l,.454,a+.228,.09+.04*l,.472);o.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[o,e.ironBlack]]){const l=new Et(r.build(),a);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,t.add(l)}return s.push({x:-171.28,z:19.6,r:.72}),{group:t,obstacles:s}}function B2(e,t,s=!1){const o=Math.max(96,Math.round(512/t*.22)),r=document.createElement("canvas");r.width=512,r.height=o;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,o);const l=Math.max(1,Math.round(t/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let c=1;c<l;c++)a.beginPath(),a.moveTo(c/l*512,0),a.lineTo(c/l*512,o),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=o*.06,a.strokeRect(o*.07,o*.07,512-o*.14,o-o*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(o*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,o*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,o);let c=0;for(const i of e.split(" ")){const h=i.length*34;a.fillStyle="#14181e",a.fillRect(c,15,h,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(i,c+h/2,50,h-6),c+=h+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;a.clearRect(0,0,512,o),a.font="bold "+Math.round(o*.81)+"px Georgia, serif",[...e].forEach((i,h)=>{i!==" "&&(a.fillStyle="#181923",a.fillRect(h*c+1,0,c-2,o),a.fillStyle="#fffced",a.fillText(i,(h+.5)*c,o*.54,c-5))})}const f=new Ba(r);return f.colorSpace=Vn,f.anisotropy=4,f}function Ys(e,t=18){return new q1(e.map(([s,n])=>new A0(s,n)),t)}function H2(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],t=new Pt,s=64,n=t.vertex([0,-.008,0],[0,-1,0],0,0),o=t.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[f,c,i]of e){const h=i*Math.PI/180,d=Array.from({length:s},(p,u)=>{const m=2*Math.PI*u/s,x=Math.cos(m),z=Math.sin(m),w=x*f/1e3,g=z*f/1e3;return t.vertex([w,c/1e3,g],[x*Math.sin(h),Math.cos(h),z*Math.sin(h)],w,g)});for(let p=0;p<s;p++){const u=(p+1)%s;r.length?(t.tri(r[p],d[p],d[u]),t.tri(r[p],d[u],r[u])):t.tri(n,d[p],d[u])}r=d}for(let f=0;f<s;f++)t.tri(o,r[(f+1)%s],r[f]);const a=Wt({key:"elena-lawn-cover",surface:`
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
}`}),l=new Et(t.build(),a);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function O2(e,t){const s=new co;s.name="props";const n=[],o=[];for(const g of t.signs){const k=g.h??(g.text.length<=3?.18:.22),A=new E1(g.w,k),P=La(B2(g.text,g.w,g.darkTiles),new ot(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),S=new Et(A,P);S.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),S.lookAt(g.x+g.nx,g.y,g.z+g.nz),s.add(S)}const r=Ys([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Ys([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Ys([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=Ys([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Ys(c,32),h=i.getIndex().array,d=(c.length-1)*6,p=[],u=[];for(let g=0;g<h.length;g+=d){const k=g+d;p.push(...h.subarray(g,k-6)),u.push(...h.subarray(k-6,k))}i.setIndex(p.concat(u)),i.clearGroups(),i.addGroup(0,p.length,0),i.addGroup(p.length,u.length,1);const m=Wt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Xe.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${He.ox},${He.oz}), vec2(${He.cx},${He.cz})));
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
    }`}),x=(g,k,A,P,S="none",y=!1,T=0)=>{const W=T?new Et(i,[m,e.soil]):new Et(y?l:P?r:a,y?e.ceramicBlue:e.pot);T&&!P&&W.scale.set(.66,.64,.66),W.position.set(g,k+(T?.012*(P?1:.7):.03),A);const Q=new Et(f,T?m:e.pot);Q.position.set(g,k,A),Q.scale.setScalar(P?1:.7),Q.receiveShadow=!0,s.add(Q),W.rotation.y=g*3.1,W.castShadow=!0,W.receiveShadow=!0,s.add(W);const ee=P?.5:y?.55:.31;n.push({x:g,y:k+ee+(T&&P?.47-T*.055:P?.45:.26),z:A,r:T&&P?.46:P?.48:.28,n:P?520:180,flower:S,hall:!!T}),o.push({x:g,z:A,r:P?.38:.25})};for(const g of[-1,1]){const[k,A]=B(He,8.25,g);x(k,Xe,A,!0,"none",!1,g)}const z=new Pt,w=new Pt;for(const[g,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[A,P]=B(He,g,k),S=(y,T,W,Q,ee,$,L)=>{const[me,Me]=B(He,g+T,k+W);y.obox(me,Me,He.ax,He.az,Q,ee,Xe+$,Xe+L)};S(z,0,0,.677,.395,0,.255),S(w,0,0,.636,.357,.255,.292);for(const y of[-1,1])S(z,y*.33,0,.04,.42,.255,.314),S(z,0,y*.19,.62,.04,.255,.314);o.push({x:A,z:P,r:.25}),n.push({x:A,y:Xe+.57,z:P,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[T,W]=B(He,g+.24*y,k);n.push({x:T,y:Xe+.81+y*.23+(k>0?.12:0),z:W,r:.34+.03*y,n:235,hall:!0})}}for(const g of[new Et(z.build(),e.painted),new Et(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",s.add(g);for(const[g,k,A]of[[1.78,-a0+.35,!0],[1.68,a0-.35,!0],[5.6,-a0+.3,!1]]){const[P,S]=B(z0,g,k);x(P,jt,S,A,"none",!A)}for(const g of[-1,1]){const[k,A]=B(g0,ao-1.72,g*.86);x(k,jt,A,!1,"red")}for(const[g,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,k,!1,"red");{const g=new Pt,[k,A]=B(z0,5.75,a0-.28),P=z0.ax,S=z0.az;for(let T=-2;T<=2;T++)g.obox(k+z0.cx*T*.082,A+z0.cz*T*.082,P,S,1.5,.074,.42,.46);for(const T of[.55,.67,.79])g.obox(k+z0.cx*.17,A+z0.cz*.17,P,S,1.5,.045,T,T+.105);for(const T of[-.65,.65])g.obox(k+P*T,A+S*T,P,S,.06,.4,0,.42),g.obox(k+P*T+z0.cx*.17,A+S*T+z0.cz*.17,P,S,.05,.05,.42,.9);const y=new Et(g.build().translate(0,jt,0),e.timberBench);y.castShadow=!0,y.receiveShadow=!0,s.add(y),o.push({x:k+P*.5,z:A+S*.5,r:.35},{x:k-P*.5,z:A-S*.5,r:.35})}return s.add(H2()),{group:s,balls:n,obstacles:o}}const Y2=`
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
}`;function Z2(e){const t=new co;t.name="motes";const s=[];for(const o of e){const r=new Float32Array(o.n*3),a=new Float32Array(o.n*4);for(let u=0;u<o.n;u++)a[u*4]=Math.random(),a[u*4+1]=Math.random(),a[u*4+2]=Math.random(),a[u*4+3]=Math.random();const l=new yo;l.setAttribute("position",new yn(r,3)),l.setAttribute("aSeed",new yn(a,4));const f=o.a1-o.a0,c=o.c1-o.c0,i=new Ln({vertexShader:Y2,fragmentShader:X2,uniforms:{uTime:St.uTime,uSunColor:St.uSunColor,tShadow:{value:null},uShadowMat:{value:new P0},uBoxMin:{value:new R(0,o.y0,0)},uBoxSize:{value:new R(f,o.y1-o.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ur,depthWrite:!1,transparent:!0}),h=new $r(l,i);h.frustumCulled=!1;const[d,p]=B(o.f,o.a0,o.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new R(o.f.ax,0,o.f.az),new R(0,1,0),new R(o.f.cx,0,o.f.cz)),h.matrix.setPosition(d,0,p),h.renderOrder=20,t.add(h),s.push(i)}return{group:t,bind:(o,r)=>{const a=o.shadow.map;for(const l of s)l.uniforms.tShadow.value=a?a.texture:null,l.uniforms.uShadowMat.value.copy(o.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(o.shadow.bias)*1.5+3e-4,l.visible=!!a}}}async function K2(e,t,s){const n=new co;n.name="world";const o=V2(),r=()=>new Promise(U=>setTimeout(U,0));t(.05,"Laying the terracotta");const a=kc($c(Hc)),l=new Et(h2(nr),a);l.receiveShadow=!0,l.name="ground",n.add(l);{const U=new yo,K=[[1,oo,-it,.12],[F0.level.rampLength,oo,.12,it],[oo,w0.a1,-w0.hw,w0.hw],[C0.a0,C0.a1+.3,-1.7,C0.hw]],re=[],fe=[];for(const[qt,Lt,Zt,e0]of K){const t0=re.length/3;for(const[Qt,o0]of[[qt,Zt],[Lt,Zt],[Lt,e0],[qt,e0]]){const[n0,y0]=B(He,Qt,o0);re.push(n0,Xe,y0)}fe.push(t0,t0+2,t0+1,t0,t0+3,t0+2)}if(U.setAttribute("position",new p0(re,3)),U.setAttribute("normal",new p0(re.map((qt,Lt)=>Lt%3===1?1:0),3)),U.setAttribute("uv",new p0(new Array(re.length/3*2).fill(0),2)),U.setIndex(fe),U.computeVertexNormals(),U.getAttribute("normal").getY(0)<0){for(let qt=0;qt<fe.length;qt+=3)[fe[qt+1],fe[qt+2]]=[fe[qt+2],fe[qt+1]];U.setIndex(fe),U.computeVertexNormals()}const ut=new Et(U,a);ut.receiveShadow=!0,n.add(ut)}await r();const f=new Pt,c=(U,K,re,fe,Je,ut,qt=ut)=>{const Lt=(Zt,e0,t0)=>{const[Qt,o0]=B(U,Zt,e0);return[Qt,t0,o0]};f.quad(Lt(K,fe,ut),Lt(K,Je,ut),Lt(re,Je,qt),Lt(re,fe,qt))},i=-1.075;c(st,0,U0,i,.02,0,jt);const[h,d]=B(st,0,i),[p,u]=B(st,U0,i),m=[-st.cx,0,-st.cz];f.tri(f.vertex([h,0,d],m,0,0),f.vertex([p,jt,u],m,U0,jt),f.vertex([p,0,u],m,U0,0)),Y0.forEach((U,K)=>c(st,U,Y0[K+1]??U0,.02,.78,jt*(K+1)/Y0.length)),n.add(g2(o,a)),n.add(f2(o)),n.add(l2(o,a)),n.add(p2(o,s.foliageDensity)),c(st,U0,_1,-1.12,1.12,jt);const x=(U,K=!1)=>{const re=qt=>ct(st,...B(z0,qt,U))[1],fe=K?O0:(-1.12-re(0))/(re(1)-re(0)),[Je,ut]=B(z0,fe,U);return[Je,jt+(K?.001:0),ut]};f.quad(x(-a0),x(a0),x(a0,!0),x(-a0,!0)),c(io,0,Bt.end,-.64,Bt.across[0],0,.5),Bt.risers.forEach((U,K)=>c(io,U+us,Bt.risers[K+1]??Bt.end,Bt.across[0],Bt.across[1],.5*(K+1)/Bt.risers.length)),n.add(w2(o));const z=uo.find(U=>U.id==="miguel-inner");for(let U=1;U<z.pts.length;U++){const[K,re]=z.pts[U-1],[fe,Je]=z.pts[U],ut=Jt([K,re],[fe-K,Je-re]);c(ut,-.07,Math.hypot(fe-K,Je-re)+.07,-1.15,1.15,jt+5e-4*U)}const w=(U,K)=>{const[re,fe]=B(g0,-.35,U);if(K)return[re,jt+.002,fe];const ut=(-1.5-ct(I0,re,fe)[1])/(g0.ax*I0.cx+g0.az*I0.cz);return[re+g0.ax*ut,jt,fe+g0.az*ut]};f.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),H1.draw(f);const g=new Et(f.build(),a);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),t(.2,"Raising the walls");const k=F2(o);k.signs.push(...mi),n.add(k.group),n.add(Nc(o,s.foliageDensity,!1)),await r(),t(.45,"Filling the pools");const A=$2(o);n.add(A.group);const P=O2(o,k);n.add(P.group),await r();const S=[...A.obstacles,...P.obstacles],y=(U,K)=>{if(e2(U,K))return!1;const[re,fe]=ct(He,U,K);if(Jc(re,fe)||re>=w0.a1-.34&&re<=C0.a1&&Math.abs(fe)<C0.hw)return!1;const Je=re>oo-.55?1.15:it;let ut=re>=-1.38&&re<w0.a1-.34&&Math.abs(fe)<Je-.22;if(An(re,fe,.22)&&(ut=!0),re>=0&&re<w0.a1&&Math.abs(fe)<it&&!ut)return!1;for(const l0 of uo){const $0=as(l0,U,K);$0.d<=l0.hw-.05&&$0.s>=l0.walk[0]&&$0.s<=l0.walk[1]&&(ut=!0)}if(!ut)for(const l0 of H0)eo(l0,U,K,-.22)&&(ut=!0);!ut&&U>It.x0+.25&&U<It.x1&&K>It.z0+.25&&K<It.z1-.25&&(ut=!0),!ut&&U>-137.65&&U<-119.7&&K>85.8&&K<99.3&&(ut=Pn(U,K)||U>-137.58+Math.max(0,K-89.43)*.45&&U<-121&&K>86.3&&K<98);const[qt,Lt]=ct(pa,U,K);qt>=-.56&&qt<ds-.22&&Math.abs(Lt)<.31&&(ut=!0);const[Zt,e0]=ct(io,U,K);if(Zt>=0&&Zt<Bt.end&&(e0<-.6||e0>Bt.across[1])&&Math.abs(e0)<1.4||Zt>2.4&&Zt<3.7&&Math.abs(e0)>.61&&Math.abs(e0)<1.4||(ut=ri(U,K)||ac(U,K)||a1(U,K)||(fi(U,K)??ut),ai(U,K)||!ut&&!oi(U,K))||K>89&&K<101&&U<-134&&U>-140&&(jo(U,K,Cn)||Xr(U,K,Cn)<.22))return!1;const[t0,Qt]=ct(g0,U,K);if(t0>ao-1.39&&t0<ao-.78&&Math.abs(Qt)>.8&&Math.abs(Qt)<1.8||t0>-.78&&t0<.1&&Math.abs(Qt)>.63&&Math.abs(Qt)<1.9)return!1;const[o0,n0]=ct(Ft,U,K);if(Kc(o0,n0)||o0>-1&&o0<.4&&Math.abs(n0)>.51&&Math.abs(n0)<3.9)return!1;const[y0,L0]=ct(z0,U,K);if(Math.abs(y0-O0+.15)<.36&&Math.abs(L0)>.9&&Math.abs(L0)<a0+.3||y0>fo-.48&&y0<fo+.15&&Math.abs(L0)>1.14&&Math.abs(L0)<1.94||fc(U,K,.38)||hc(U,K,.38))return!1;for(const l0 of S)if(Math.hypot(U-l0.x,K-l0.z)<l0.r+.2)return!1;return!0};t(.6,"Training the bougainvillea");const T=k2(o,k,s.foliageDensity,(U,K,re)=>Gn(U,K,re),P.balls);n.add(T.group);const W=Oc(T.group,o,s.foliageDensity);for(const U of T.obstacles)S.push(U);await r();const Q=[];for(const U of k.lanterns.filter(K=>K.hanging)){const K=new Br(16761993,1.3,6.5,2);K.position.set(U.x,U.y-.9,U.z),K.castShadow=!1,n.add(K),Q.push(K)}const ee=[];{const[U,K]=B(He,oo/2,0);ee.push([U,K,He.ax,He.az,oo/2,it,Fo,2.4]);const[re,fe]=B(z0,(O0+fo)/2,0),[Je,ut]=B(g0,ao/2,0);ee.push([Je,ut,g0.ax,g0.az,ao/2,1.27,go,1.5]),ee.push([re,fe,z0.ax,z0.az,(O0-fo)/2,a0,go,2.2])}Ns("covered passages",ee.length,St.uCoverA.value.length),ee.forEach((U,K)=>{St.uCoverA.value[K].set(U[0],U[1],U[2],U[3]),St.uCoverB.value[K].set(U[4],U[5],U[6],U[7])});const $=ee.map(U=>({cx:U[0],cz:U[1],ax:U[2],az:U[3],halfLen:U[4]+1.2,halfWidth:U[5]+.2,height:U[6]+.2,density:.2}));{const U=w0.a0,K=C0.a1,[re,fe]=B(He,(U+K)/2,0);$.push({cx:re,cz:fe,ax:He.ax,az:He.az,halfLen:(K-U)/2,halfWidth:w0.hw+.2,height:3.6,density:.18})}Ns("shaft air boxes",$.length,b0.air);const L=(U,K)=>{for(const re of ee){const fe=U-re[0],Je=K-re[1],ut=fe*re[2]+Je*re[3],qt=-fe*re[3]+Je*re[2];if(Math.abs(ut)<re[4]&&Math.abs(qt)<re[5]+.1)return Math.min(1,(re[4]-Math.abs(ut))/2)}return 0},me=(U,K)=>{for(const Je of sr.mats){const ut=U-Je.x,qt=K-Je.z,Lt=Math.cos(Je.angle),Zt=Math.sin(Je.angle);if(Math.abs(Lt*ut+Zt*qt)<Je.along&&Math.abs(-Zt*ut+Lt*qt)<Je.across)return"pebble"}const[re,fe]=ct(He,U,K);if(An(re,fe)&&Math.abs(fe)>it)return"tile";if(re>0&&re<1.65&&fe>.12&&fe<it)return"rubber";for(const Je of H0)if(eo(Je,U,K)&&Je.kind===2)return"glaze";if(a1(U,K)&&W1(U,K)[0]>=.15)return"tile";if(Pn(U,K)||K>85&&U>-139)return"deck";for(const Je of uo)if(as(Je,U,K).d<Je.hw&&Je.kind===2)return"glaze";return"tile"},Me=Z2([{f:He,a0:.2,a1:oo,c0:-it+.05,c1:it-.05,y0:Xe+.1,y1:Fo-.1,n:1400},{f:He,a0:oo,a1:C0.a1,c0:-1.7,c1:C0.hw,y0:Xe+.1,y1:3.3,n:1600}]);n.add(Me.group),e.add(n),t(1,"Ready");const ge=[...T.emitters,{x:Dn[0],z:Dn[1],kind:"pool"},{x:Tn[0],z:Tn[1],kind:"pool"}];return{group:n,sections:W,mats:o,arch:k,walkable:y,groundY:X1,surfaceAt:me,coverAt:L,airs:$,lights:Q,emitters:ge,motes:Me}}const J2=2.1,z1=3.8,Q2=.75;class el{constructor(t){qe(this,"x",0);qe(this,"z",0);qe(this,"yaw",0);qe(this,"pitch",0);qe(this,"eye",1.62);qe(this,"y",0);qe(this,"vx",0);qe(this,"vz",0);qe(this,"phase",0);qe(this,"crouchT",0);qe(this,"yawVel",0);qe(this,"dip",0);qe(this,"lastGround",0);qe(this,"onStep",null);qe(this,"speed",0);this.env=t}teleport(t,s,n,o,r){this.x=t,this.z=s,this.yaw=n*Math.PI/180,this.pitch=o*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(t,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(t,s,n){var P;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(t,.001)*.15;const o=s.crouch?1:0;this.crouchT+=(o-this.crouchT)*Math.min(1,t*8);const r=s.crouch?Q2:s.run?z1:J2,a=Math.sin(this.yaw),l=-Math.cos(this.yaw),f=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=a*s.move.y+f*s.move.x,h=l*s.move.y+c*s.move.x;const d=Math.hypot(i,h);d>1&&(i/=d,h/=d);const p=i*r,u=h*r,m=d>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,t*m),this.vz+=(u-this.vz)*Math.min(1,t*m);const x=this.x,z=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.08));for(let S=0;S<w;S++){const y=this.vx*t/w,T=this.vz*t/w,W=this.x+y,Q=this.z+T;this.env.walkable(W,Q)?(this.x=W,this.z=Q):this.env.walkable(W,this.z)?(this.x=W,this.vz*=.5):this.env.walkable(this.x,Q)?(this.z=Q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-z);this.speed=t>0?g/t:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,t*10),this.dip*=Math.exp(-t*7);const A=this.phase;this.phase+=g*(s.run?2.15:2.6),Math.floor(A/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((P=this.onStep)==null||P.call(this,this.speed))}apply(t,s,n){const o=this.eye-(this.eye-1.05)*this.crouchT,r=s,a=Math.min(1,this.speed/z1),l=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(n*1.6)*.004*r,i=Math.cos(this.yaw),h=Math.sin(this.yaw);t.position.set(this.x+i*f,this.y+o+l+c-this.dip*r,this.z+h*f),t.rotation.order="YXZ";const d=_t.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;t.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,d)}}function S1(e,t,s=!1){const n=Math.floor(e.sampleRate*t),o=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=o.getChannelData(r);let l=0,f=0,c=0;for(let i=0;i<n;i++){const h=Math.random()*2-1;s?(l=.99765*l+h*.099,f=.963*f+h*.2965,c=.57*c+h*1.0526,a[i]=(l+f+c+h*.1848)*.18):a[i]=h}}return o}function k1(e,t,s){const n=Math.floor(e.sampleRate*t),o=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=o.getChannelData(r);for(let l=0;l<n;l++){const f=l/e.sampleRate;a[l]=(Math.random()*2-1)*Math.pow(1-f/t,3)*.5}for(const l of s){const f=Math.floor((l+r*.0031)*e.sampleRate);f<n&&(a[f]+=.6*(1-l/t))}}return o}class tl{constructor(t){qe(this,"ctx",null);qe(this,"master");qe(this,"dry");qe(this,"wetIn");qe(this,"wetOut");qe(this,"passageSend");qe(this,"courtSend");qe(this,"noise");qe(this,"pink");qe(this,"cicadas",[]);qe(this,"pools");qe(this,"poolGain");qe(this,"poolPanner");qe(this,"outside");qe(this,"nextSong",0);qe(this,"nextVoice",0);qe(this,"birds");qe(this,"whistle");qe(this,"enabled",!0);this.pools=t.filter(s=>s.kind==="pool"),this.birds=t.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const s=new t;this.ctx=s,s.resume(),this.noise=S1(s,3),this.pink=S1(s,6,!0);const n=s.createBiquadFilter();n.type="highpass",n.frequency.value=36;const o=s.createDynamicsCompressor();o.threshold.value=-18,o.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(n).connect(o).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=k1(s,.75,[.009,.018,.027,.041,.055]);const a=s.createConvolver();a.buffer=k1(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(t){t&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=t,this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}loop(t,s=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=s,n.loopStart=Math.random()*.5,n.start(0,Math.random()*t.duration),n}panner(t,s,n,o=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=o,a.rolloffFactor=r,a.positionX.value=t,a.positionY.value=s,a.positionZ.value=n,a}beds(){const t=this.ctx;{const o=this.loop(this.pink,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=t.createGain();a.gain.value=.016;const l=t.createOscillator();l.frequency.value=.07;const f=t.createGain();f.gain.value=.009,l.connect(f).connect(a.gain),l.start(),o.connect(r).connect(a).connect(this.outside)}for(const[o,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const f=t.createGain();f.gain.value=.037;const c=t.createOscillator();c.frequency.value=1/r;const i=t.createGain();i.gain.value=.022,c.connect(i).connect(f.gain);const h=t.createGain();h.gain.value=420,c.connect(h).connect(l.frequency),c.start(),this.loop(this.pink,a).connect(l).connect(f).connect(this.panner(o,0,250,85,.35)).connect(this.outside)}const s=this.birds,n=[];for(const o of s)n.every(r=>Math.hypot(r.x-o.x,r.z-o.z)>12)&&n.push(o);for(const o of n.slice(0,7)){const r=this.loop(this.noise,1),a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const l=t.createGain();l.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const c=t.createGain();c.gain.value=.5,f.connect(c).connect(l.gain),f.start();const i=t.createGain();i.gain.value=0;const h=this.panner(o.x,3.5,o.z,2.5,1.4);r.connect(a).connect(l).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:o.x,z:o.z})}{const o=this.loop(this.noise,.5),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=t.createGain(),this.poolGain.gain.value=0;const a=t.createOscillator();a.frequency.value=.6;const l=t.createGain();l.gain.value=300,a.connect(l).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),o.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=t.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=t.currentTime+.65}song(t,s){const n=this.ctx,o=this.nextVoice;this.nextVoice=1-o;const r=this.birds.filter(h=>{const d=Math.hypot(t-h.x,s-h.z);return d>5&&d<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const l=this.panner(a.x,4.4,a.z,8,.65);l.connect(this.outside);const f=.91+Math.random()*.18;let c=n.currentTime+.04;const i=(h,d,p,u,m)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const z=h*(.9+Math.random()*.2);x.frequency.setValueAtTime(d*f,c),x.frequency.exponentialRampToValueAtTime(p*f,c+z*.32),x.frequency.exponentialRampToValueAtTime(u*f,c+z*.86),x.frequency.exponentialRampToValueAtTime(u*f*.92,c+z);const w=n.createGain();w.gain.setValueAtTime(0,c);const g=m*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,c+.012),w.gain.exponentialRampToValueAtTime(g*.65,c+z*.62),w.gain.linearRampToValueAtTime(0,c+z),x.connect(w).connect(l),x.start(c),x.stop(c+z),c+=z+.008+Math.random()*.014};if(!o)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const h=3+Math.floor(Math.random()*4);for(let d=0;d<h;d++){const p=3420-d*95;i(.062,p,p*1.15,p*.75,.012-d*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(t,s,n){if(!this.ctx||!this.enabled)return;const o=this.ctx,r=o.currentTime,a=o.createBufferSource();a.buffer=this.noise;const l=o.createBiquadFilter(),f=o.createBiquadFilter(),c=o.createGain(),i=(n?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let h=.06;switch(t){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,h=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,h=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,h=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,h=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,h=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+h),a.playbackRate.value=.94+Math.random()*.12,a.connect(l).connect(f).connect(c),c.connect(this.dry),c.connect(this.wetIn),a.start(r,Math.random()*2,h+.02),t==="pebble")for(let d=1;d<3;d++){const p=o.createBufferSource();p.buffer=this.noise;const u=o.createGain();u.gain.setValueAtTime(0,r+d*.025),u.gain.linearRampToValueAtTime(.12*i,r+d*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+d*.025+.04),p.connect(l),p.connect(u).connect(this.dry),p.start(r+d*.025,Math.random()*2,.05)}}update(t,s,n,o,r,a){if(!this.ctx)return;const l=this.ctx,f=l.listener,c=l.currentTime;f.positionX&&(f.positionX.setTargetAtTime(t,c,.05),f.positionY.setTargetAtTime(s,c,.05),f.positionZ.setTargetAtTime(n,c,.05),f.forwardX.setTargetAtTime(Math.sin(o),c,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(o),c,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((d,p)=>{const u=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));d.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),c,.5)});let i=1/0,h;for(const d of this.pools){const p=Math.hypot(t-d.x,n-d.z);p<i&&(i=p,h=d)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(t,n)}}const dr=Jt([-100.46,74.56],[45.08,-26.42]),ol=(e,t)=>B(dr,e,t),wl=(e,t)=>ct(dr,e,t),sl={x0:-125,x1:-46,z0:38,z1:154};function Ds(e,t,s,n,o,r,a){const[l,f]=ol(n,o);return{id:e,label:t,photo:"IMG_"+s,x:l,z:f,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ka=[Ds("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ds("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ds("E2B","Eva · bench",2727,38.4,0,235,-20),Ds("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ds("E2D","Eva · paving",2732,18.8,0,218,-45),Ds("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Pa,P1]=wr.find(e=>e.id==="jorge").points,al=Jt([Pa[0],Pa[1]],[P1[0]-Pa[0],P1[1]-Pa[1]]),nl=(e,t)=>B(al,e,t),rl={x0:-140,x1:-15,z0:100,z1:198};function Is(e,t,s,n,o,r,a,l){const[f,c]=nl(n,o);return{id:e,label:t,photo:"IMG_"+s,x:f,z:c,yaw:r,pitch:a,fov:62,note:l}}const Aa=[Is("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Is("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Is("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Is("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Is("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Is("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],il=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),cl=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],ll={x0:-130,x1:49,z0:90,z1:245},Ta=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...cl,...il],s0=e=>document.getElementById(e);function Xs(e,t){s0("loader-bar").style.width=Math.round(e*100)+"%",s0("loader-text").textContent=t}function Wn(e){const t=s0("fatal");t.hidden=!1,t.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",s0("loader").hidden=!0}const hl=()=>new Promise(e=>requestAnimationFrame(()=>e()));function fl(e,t){if(eo(H0[1],e,t)||eo(H0[2],e,t))return"Calle Elena · covered walkway";if(eo(H0[3],e,t))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&t>85.2)return"Middle pool";if(e>It.x0&&e<It.x1&&t>It.z0&&t<It.z1)return"North pool";let s="",n=9;for(const o of uo){const r=as(o,e,t).d;r<n&&(n=r,s=o.name)}return s}async function dl(){var _e;const e=Si(),t=Ta.find(H=>{var Z;return H.id===((Z=e.cam)==null?void 0:Z.toUpperCase())}),s=ka.find(H=>{var Z;return H.id===((Z=e.cam)==null?void 0:Z.toUpperCase())}),n=Aa.find(H=>{var Z;return H.id===((Z=e.cam)==null?void 0:Z.toUpperCase())}),o=s?ka[0]:n?Aa[0]:t?Ta[0]:kn[0];!s&&!t&&!n&&Yc();{const H=new URLSearchParams(location.search);H.get("el")&&(Ws.el=Number(H.get("el"))),H.get("az")&&(Ws.az=Number(H.get("az")))}Hs&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=s0("view"),a=new w1(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Hs&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=w1.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let l;try{l=new Bi(r,()=>a.value)}catch(H){Wn("WebGL 2 is required. "+H.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){Wn("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const f=l.renderer,c=new Rn,i=new Hr(62,16/9,.05,400);c.add(i),Xs(.05,"Lighting the sky");const h=new Ji(f);c.add(h.dome);const d=new Or(16777215,1);d.castShadow=!0,c.add(d,d.target),l.sun=d;const p=new Yr(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),i.add(p,p.target);let u=o.shafts??1;l.viewEV=o.ev??0;let m=r1(a.value.time);const x=()=>{m=r1(a.value.time),d.color.copy(m.colour),d.intensity=St.uSunIntensity.value,l.sunColor.copy(m.colour).multiplyScalar(St.uSunIntensity.value/7),l.shaftGain=(a.value.time==="golden"?3.45:1)*u,l.flare=a.value.time==="midday"?.5:1,Xc(d,m.dir,ys[a.value.quality].shadowSize,s?sl:n?rl:t&&ll),f.shadowMap.needsUpdate=!0,h.refreshEnvironment(c);const H=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),Z=St.uSunIntensity.value*Math.pow(H,.6)*.42*(1+.9*St.uSkyWarm.value);St.uGroundBounce.value.setRGB(m.colour.r*.4*Z,m.colour.g*.26*Z,m.colour.b*.17*Z)},z=ys[a.value.quality];l.setQuality(z);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[H,Z]=g();l.fit(H,Z,e.w?1:w()),i.aspect=H/Z,i.fov=H<Z?78:62,i.updateProjectionMatrix()};k(),x(),Xs(.15,s?"Building Eva and Teodoro":n?"Building Calle Jorge":t?"Building the Paseo":"Building Calle Elena"),await hl();const A=s||n||t?null:Zc().catch(H=>(console.warn("Miguel banana unavailable",H),null)),P=s?(await Qa(async()=>{const{buildEva:H}=await import("./index-D7eQMexY.js");return{buildEva:H}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):n?(await Qa(async()=>{const{buildJorge:H}=await import("./index-Do1s6lpD.js");return{buildJorge:H}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):t?await(await Qa(async()=>{const{buildCoast:H}=await import("./index-BTZzXl8t.js");return{buildCoast:H}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await K2(c,(H,Z)=>Xs(.15+.7*H,Z),z),S=await A;S&&((_e=P.group.getObjectByName("W1"))==null||_e.add(S)),l.setAirBoxes(P.airs),f.shadowMap.needsUpdate=!0;const y=new el({walkable:P.walkable,groundY:P.groundY});function T(H=!1){var Z;(Z=P.sections)!=null&&Z.update(y.x,y.z,H)&&(f.shadowMap.needsUpdate=!0)}const W=new tl(P.emitters);W.setEnabled(a.value.sound);const Q=s??n??t??zi(e.cam),ee=(H,Z=!0)=>{y.teleport(H.x,H.z,H.yaw,H.pitch,H.y),T(!0);const Ie=H.time??"golden";Z&&(l.viewEV=H.ev??0);const Re=H.sunEl??NaN,we=H.sunAz??NaN,Ue=Z?H.warm??0:St.uSkyWarm.value,ft=!(Object.is(os.el,Re)&&Object.is(os.az,we))||Ue!==St.uSkyWarm.value;if(St.uSkyWarm.value=Ue,Z&&(u=H.shafts??1,l.shaftGain=(a.value.time==="golden"?3.45:1)*u,os.el=Re,os.az=we),Z&&(!e.time&&a.value.time!==Ie||ft)){e.time||(a.value.time=Ie),x();const Ae=document.getElementById("s-time");Ae&&(Ae.value=Ie)}if(l.glareWorld=null,l.glareAmt=0,Z&&H.glare){y.apply(i,0,0),i.updateMatrixWorld();const ze=new R(H.glare[0]*2-1,H.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();l.glareWorld=i.position.clone().addScaledVector(ze,11),l.glareAmt=H.glare[2]}const le=s0("compare");le.src="photos-ref/"+H.photo+".jpg"};ee(Q??o,!!Q),y.apply(i,0,0),Xs(.92,"Compiling shaders"),await f.compileAsync(c,i),Xs(1,"Ready"),s0("loader").hidden=!0;let $=e.autostart||!e.hud?"play":"title",me=!!Q&&(!e.hud||e.autostart)&&!e.hud;const Me=new Set,ge={move:new A0,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,K=!1;const re={id:-1,x:0,y:0,cx:0,cy:0},fe={id:-1,x:0,y:0};let Je=!1,ut=0,qt=0;const Lt=.0022,Zt=s0("hud"),e0=s0("panel"),t0=s0("title"),Qt=H=>{const Z=s0("toast");Z.textContent=H,Z.classList.add("show"),clearTimeout(Qt.h),Qt.h=window.setTimeout(()=>Z.classList.remove("show"),1800)},o0=H=>{$=H,t0.hidden=H!=="title",Zt.hidden=H==="title"||!e.hud,e0.hidden=H!=="pause",H!=="play"&&document.pointerLockElement&&document.exitPointerLock()};o0($);const n0=()=>{$==="play"&&a.value.sound&&W.start()};window.addEventListener("click",n0),window.addEventListener("pointerdown",n0),window.addEventListener("touchend",n0,{passive:!0});const y0=()=>{if(!(Hs||!e.hud))try{const H=r.requestPointerLock();H&&typeof H.catch=="function"&&H.catch(()=>{})}catch{}};s0("explore").addEventListener("click",()=>{me=!1,o0("play"),y0()});const L0=()=>o0("pause");s0("title-gear").addEventListener("click",L0),s0("btn-pause").addEventListener("click",L0),s0("panel-close").addEventListener("click",()=>o0(t0.hidden||$!=="title"?"play":"title")),s0("btn-resume").addEventListener("click",()=>{o0("play"),y0()}),s0("btn-restart").addEventListener("click",()=>{ee(o),o0("play"),y0(),Qt(s?"Back at the Eva lawn":n?"Back at the Jorge bench":t?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&$==="play"&&!Hs&&o0("pause")}),r.addEventListener("click",()=>{$==="play"&&!document.pointerLockElement&&y0()}),window.addEventListener("keydown",H=>{var Z,Ie;H.repeat||n0(),Me.add(H.code),H.code==="Escape"&&($==="pause"?(o0("play"),y0()):$==="play"&&o0("pause")),$==="play"&&(H.code==="KeyF"&&!H.shiftKey&&(a.set("flashlight",!a.value.flashlight),Qt(a.value.flashlight?"Torch on":"Torch off")),H.code==="KeyF"&&H.shiftKey&&((Ie=(Z=document.documentElement).requestFullscreen)==null||Ie.call(Z)),H.code==="KeyG"&&(a.set("bounce",!a.value.bounce),Qt(a.value.bounce?"Bounced light on":"Bounced light off")),H.code==="KeyC"&&(U=!U),H.code==="KeyP"&&G())}),window.addEventListener("keyup",H=>Me.delete(H.code)),window.addEventListener("blur",()=>Me.clear()),document.addEventListener("mousemove",H=>{$==="play"&&(document.pointerLockElement===r?(ge.lookDX+=H.movementX*Lt,ge.lookDY+=H.movementY*Lt):Je&&(ge.lookDX+=(H.clientX-ut)*Lt*1.4,ge.lookDY+=(H.clientY-qt)*Lt*1.4,ut=H.clientX,qt=H.clientY))}),r.addEventListener("mousedown",H=>{Je=!0,ut=H.clientX,qt=H.clientY}),window.addEventListener("mouseup",()=>Je=!1);const l0=s0("stick"),$0=l0.querySelector("i");l0.addEventListener("touchstart",H=>{const Z=H.changedTouches[0],Ie=l0.getBoundingClientRect();re.id=Z.identifier,re.cx=Ie.left+Ie.width/2,re.cy=Ie.top+Ie.height/2,re.x=(Z.clientX-re.cx)/(Ie.width/2),re.y=(Z.clientY-re.cy)/(Ie.height/2),H.preventDefault()},{passive:!1});const K0=H=>{for(const Z of Array.from(H.changedTouches))if(Z.identifier===re.id){const Ie=l0.getBoundingClientRect();let Re=(Z.clientX-re.cx)/(Ie.width/2),we=(Z.clientY-re.cy)/(Ie.height/2);const Ue=Math.hypot(Re,we);Ue>1&&(Re/=Ue,we/=Ue),re.x=Re,re.y=we,$0.style.transform="translate("+Re*34+"px,"+we*34+"px)"}else Z.identifier===fe.id&&(ge.lookDX+=(Z.clientX-fe.x)*.0048,ge.lookDY+=(Z.clientY-fe.y)*.0048,fe.x=Z.clientX,fe.y=Z.clientY);H.preventDefault()},G0=H=>{for(const Z of Array.from(H.changedTouches))Z.identifier===re.id&&(re.id=-1,re.x=re.y=0,$0.style.transform=""),Z.identifier===fe.id&&(fe.id=-1)};r.addEventListener("touchstart",H=>{if($!=="play")return;const Z=H.changedTouches[0];fe.id<0&&(fe.id=Z.identifier,fe.x=Z.clientX,fe.y=Z.clientY),H.preventDefault()},{passive:!1}),window.addEventListener("touchmove",K0,{passive:!1}),window.addEventListener("touchend",G0),window.addEventListener("touchcancel",G0),s0("btn-crouch").addEventListener("click",()=>U=!U),s0("btn-run").addEventListener("click",()=>{K=!K,s0("btn-run").classList.toggle("on",K)}),s0("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const at=[["exposure",H=>(H>=0?"+":"")+H.toFixed(1)+" EV"],["bodycam",H=>Math.round(H*100)+"%"],["motion",H=>Math.round(H*100)+"%"],["sharpness",H=>Math.round(H*100)+"%"]];for(const[H,Z]of at){const Ie=s0("s-"+H),Re=s0("o-"+H);Ie.value=String(a.value[H]),Re.textContent=Z(Number(Ie.value)),Ie.addEventListener("input",()=>{a.set(H,Number(Ie.value)),Re.textContent=Z(Number(Ie.value))})}const zt=s0("s-quality"),Ot=()=>zt.querySelectorAll("button").forEach(H=>H.classList.toggle("on",H.dataset.q===a.value.quality));Ot(),zt.querySelectorAll("button").forEach(H=>H.addEventListener("click",()=>{const Z=H.dataset.q;a.set("quality",Z),l.setQuality(ys[Z]),k(),x(),Ot(),Qt(ys[Z].label)}));const d0=s0("s-time");d0.value=a.value.time,d0.addEventListener("change",()=>{a.set("time",d0.value),x()});const Vt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[H,Z]of Vt){const Ie=s0(H);Ie.checked=!!a.value[Z],Ie.addEventListener("change",()=>a.set(Z,Ie.checked))}a.on((H,Z)=>{for(const[Ie,Re]of Vt)Re===Z&&(s0(Ie).checked=!!H[Re]);Z==="sound"&&(W.setEnabled(H.sound),H.sound&&W.start())});const _0=s0("photo-views");for(const H of[...kn,...Ta,...Aa,...ka]){const Z=document.createElement("button");Z.innerHTML="<b>"+H.id+"</b>"+H.label,Z.title=H.note+" ("+H.photo+")",Z.addEventListener("click",()=>{if(ka.includes(H)!==!!s||Ta.includes(H)!==!!t||Aa.includes(H)!==!!n){const Ie=new URL(location.href);Ie.searchParams.set("cam",H.id),location.assign(Ie);return}ee(H),o0("play"),y0()}),_0.appendChild(Z)}const Tt=s0("t-compare");Tt.addEventListener("change",()=>s0("compare").hidden=!Tt.checked);const G=()=>{l.render(c,i,{time:performance.now()/1e3,dt:1/60});const H=r.toDataURL("image/jpeg",.92),Z=document.createElement("a"),Ie=new Date,Re=we=>String(we).padStart(2,"0");Z.download="villacana-"+Ie.getFullYear()+"-"+Re(Ie.getMonth()+1)+"-"+Re(Ie.getDate())+"T"+Re(Ie.getHours())+"-"+Re(Ie.getMinutes())+"-"+Re(Ie.getSeconds())+".jpg",Z.href=H,Z.click(),Qt("Still saved")};s0("btn-save").addEventListener("click",G),window.addEventListener("resize",k);let te=performance.now(),ie=0,de=0,he=0,ce=0,be="",De=0;const Ce={camera:i,pipeline:l,scene:c,store:a,world:P,player:y,frames:0,fps:0,openPanel:L0,goHero:ee};window.__pilot=Ce;const Te=H=>{const Z=Math.min(.1,(H-te)/1e3);te=H;const Ie=H/1e3;St.uTime.value=Ie;const Re=a.value;if(St.uBounce.value+=((Re.bounce?1:0)-St.uBounce.value)*Math.min(1,Z*6),p.intensity=Re.flashlight?14:0,$==="play"&&!me){const we=Ue=>Me.has(Ue)?1:0;ge.move.set(we("KeyD")-we("KeyA")+re.x,we("KeyW")+we("ArrowUp")-we("KeyS")-we("ArrowDown")-re.y),ge.lookDX+=(we("ArrowRight")-we("ArrowLeft"))*Z*1.8,ge.run=Me.has("ShiftLeft")||Me.has("ShiftRight")||K||Math.hypot(re.x,re.y)>.95,ge.crouch=U,y.update(Z,ge,Re.motion)}else $==="title"&&(ge.lookDX=Math.sin(Ie*.15)*6e-4,ge.lookDY=0,ge.move.set(0,0),y.update(Z,ge,Re.motion));if(ge.lookDX=0,ge.lookDY=0,y.apply(i,me?0:Re.motion,Ie),T(),h.follow(i),W.update(i.position.x,i.position.y,i.position.z,y.yaw,P.coverAt(y.x,y.z),Ie),$==="play"&&e.hud){const we=s?"Eva · Teodoro · provisional":n?"Jorge · provisional":t?"Paseo · provisional":fl(y.x,y.z);we!==be&&(be=we,De=Ie,s0("place").textContent=we),s0("place").style.opacity=Ie-De<3.5?"1":"0"}P.motes.group.visible=Re.shafts,P.motes.bind(d,l.height/(2*Math.tan(i.fov*Math.PI/360))),l.render(c,i,{time:Ie,dt:Z}),ie++,ce++,he+=Z,he>1&&(de=ce/he,ce=0,he=0),Ce.frames=ie,Ce.fps=Math.round(de),requestAnimationFrame(Te)};y.onStep=H=>W.step(P.surfaceAt(y.x,y.z),H,ge.crouch),requestAnimationFrame(Te)}dl().catch(e=>Wn(String(e&&e.message?e.message:e)));export{Pt as M,dr as a,Z2 as b,al as c,nl as d,V1 as e,U2 as f,V2 as g,jo as h,Xr as i,wl as l,Fe as m,Bn as p,u0 as r,ct as t,j0 as x};
