const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-veCGIyuE.js","./asset-CsA1OKC4.js","./RoundedBoxGeometry-B-lCl7Xz.js","./skeleton-DFbt8Vyp.js","./materials-iPXvP8fo.js","./materials-BIdOxgM2.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-DpTxLsFM.js","./junction_lawns-CobQDYWF.js","./index-Dj4CyTxg.js","./jorge-lane-WHuP8ada.js","./pool-levels-Cv_23FQ9.js","./index-CLopH85u.js","./smooth-path-CUFtdKT_.js","./paseo-details-CAsGcZyz.js","./catalog-11t79jbD.js"])))=>i.map(i=>d[i]);
var Fr=Object.defineProperty;var Nr=(e,o,s)=>o in e?Fr(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Re=(e,o,s)=>Nr(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as J1,a as f0,g as aa,l as Vr,c as Ts,m as ea,d as Ho,e as x1,n as ao,w as B0,f as xa,h as E0,G as $r,i as $n,j as Da,k as ns,o as b1,s as Br,_ as kn}from"./middle_pool-DpTxLsFM.js";import{V as xo,C as Qe,b as R,D as Ur,R as i1,H as un,B as _o,F as D0,O as Hr,S as c1,M as $t,c as l1,W as Q1,L as Ga,d as H0,e as U0,U as Bn,A as Or,f as Yr,g as Xr,N as Kr,h as Zr,P as Jr,i as Qr,j as ei,I as Vo,k as ti,l as oi,m as si,n as ai,o as pn,p as er,q as tr,r as ni,s as ri,t as Bo,G as qo,u as mn,v as y1,a as ii,w as Us,x as h1,Q as cs,y as jt,z as Jo,E as or,J as ci,K as li,T as f1,X as ko,Y as rs,Z as sr,_ as Un,$ as en,a0 as Eo,a1 as Co,a2 as hi,a3 as fi,a4 as di,a5 as M1,a6 as _a,a7 as zs,a8 as ar,a9 as ui,aa as pi,ab as mi,ac as vi,ad as gi,ae as wi,af as xi}from"./asset-CsA1OKC4.js";import{c as oo,a as vn,d as z1,b as Sn,e as ls,l as k1,f as tn}from"./junction_lawns-CobQDYWF.js";function on(e){let o=0;for(let s=0;s<e.length;s++){const n=e[s],t=e[(s+1)%e.length];o+=n[0]*t[1]-t[0]*n[1]}return o/2}function hs(e,o,s){let n=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const a=s[t][0],h=s[t][1],f=s[r][0],i=s[r][1];h>o!=i>o&&e<(f-a)*(o-h)/(i-h)+a&&(n=!n)}return n}function nr(e,o,s,n,t,r){const a=t-s,h=r-n,f=a*a+h*h;let i=f>0?((e-s)*a+(o-n)*h)/f:0;return i=Math.max(0,Math.min(1,i)),Math.hypot(e-(s+i*a),o-(n+i*h))}function bi(e,o,s){let n=1/0;for(let t=0;t+1<s.length;t++)n=Math.min(n,nr(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return n}function yi(e){let o=1/0,s=1/0,n=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),n=Math.max(n,r[0]),t=Math.max(t,r[1]);return[o,s,n,t]}function x0(e,o){const s=Math.hypot(o[0],o[1]),n=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:n,az:t,cx:-t,cz:n}}function ft(e,o,s){const n=o-e.ox,t=s-e.oz;return[n*e.ax+t*e.az,n*e.cx+t*e.cz]}function X(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const ja=(e,o,s)=>Math.max(o,Math.min(s,e)),Po={axis:J1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},p0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:f0.end,stoneFrom:f0.across[0]}},S1={along:8*p0.ramp.pitch-p0.gate,across:2*p0.ramp.pitch-(p0.ramp.crossPhase+1.5*p0.ramp.pitch)},De=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:P1,apron:Pn,lane:An}=Po,rr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${P1.along.map(De)}));
  vec2 d = p - vec2(${P1.origin.map(De)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${De(Po.crossing)};
  pitch = apron ? ${De(Pn.pitch)} : ${De(An.pitch)};
  edge = (apron ? ${De(Pn.edge)} : ${De(An.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${De(Po.slot)} : ${De(Po.crossing)}),
              w.y + (apron ? ${De(Pn.crossPhase)} : ${De(An.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${De(Po.slot)}) < ${De(Po.slotHalfBand)}
      || abs(w.x-${De(Po.crossing)}) < ${De(Po.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:A1,ramp:Mi,porch:T1}=p0,zi=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${De(A1.phase)},0.);
  vec2 landing = (p + vec2(${De(S1.along)},${De(S1.across)}))
                  * (${De(A1.pitch)}/${De(Mi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${De(T1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${De(T1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,ki=`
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
`,Fs=x0(Po.axis.origin,Po.axis.along),Ko=(e,o)=>ft(Fs,e,o),bo=(e,o)=>X(Fs,e,o),ir=30,Si=x0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),d1=e=>X(Si,ir,-e),gn=Ko(...d1(0))[0],na=[[2,.85],[6.4,.95],[Po.slot,.57],[Po.crossing,.57],[gn,.6]];function ta(e){for(let o=1;o<na.length;o++){const[s,n]=na[o-1],[t,r]=na[o];if(e<=t)return n+(r-n)*Math.max(0,(e-s)/(t-s))}return .6}function Pi(e,o){const[s,n]=Ko(e,o);return s>=2&&s<gn&&Math.abs(n)<1.15?ta(s):void 0}function Ai(e,o){const[s,n]=Ko(e,o);return s>=2.2&&s<gn+.35&&Math.abs(n)<(s<=11.45?.78:.69)}function Hn(e,o){const[s,n]=Ko(e,o);return s<25.6&&Math.abs(n)<2.3}function Ti(e,o){const[s,n]=Ko(e,o);return s>14&&s<25.7&&n>0&&n<2.25}function Ii(e,o){const[s,n]=Ko(e,o);return n>0&&n<1.25&&(Math.abs(s-17.48)<.93&&n>.67||Math.abs(s-22.83)<.86&&n>.54)}function uo(e){const o=e.map(s=>s.length);return()=>e.forEach((s,n)=>{s.length=o[n]})}const ks={x:-170.47,z:63.99,turn:-45,soil:.6},Aa=93.6,ba=Aa-vn.end,r0=-.27,ya=-vn.across[0],js=vn.risers.map(e=>Aa-e),oa=71.7,wn=123;function Js(e,o){return o<ya?r0*js.filter(s=>e>s).length/js.length:r0*ja((e-ba)/vn.end,0,1)}function Ei(e,o){const[s,n]=Ko(e,o);if(s>=oa&&s<=wn&&Math.abs(n)<=.95)return Js(s,n);if(s>=94.6&&s<=96.6&&n>=-2&&n<-.95)return r0}function Di(e,o){const[s,n]=Ko(e,o);return s>=64&&s<wn-.35&&Math.abs(n)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&n>-1.76&&n<0}function Tn(e,o){const[s,n]=bo(e,o);return{x:s,z:n}}const Gi=[[26,-.45,1.5],[29.7,-.45,1.5]],ws=x0(aa.center,aa.forward),fs=(e,o)=>X(ws,e,o),cr=(e,o)=>ft(ws,e,o),{beds:_i,openings:qi,doorway:In,paving:On}=Vr,Yn=[...On.sections,...Gi],ra=Yn.slice(1).flatMap(([e,o,s],n)=>{const[t,r,a]=Yn[n];return t<e?[{a:t,b:e,l:r,r:o,t:a,s}]:[]});function I1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,n]=cr(e,o),t=.23;if(s<-7.6||s>Yn.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(n)<aa.opening/2-t;const r=ra.find(h=>s<=h.b),a=(s-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+t&&n<r.t+(r.s-r.t)*a-t}const lr=qi.map(e=>{const[o,s]=e.facade,n=s[0]-o[0],t=s[1]-o[1],r=x0(o,[n,t]);return{...e,frame:r,mid:Math.hypot(n,t)*e.at}}),to=x0([...p0.origin],[...p0.along]),J0=p0.end,Ma=[0,10,18,20.78,22.212226,23.61,29.5,J0],Io=e=>-.88552083*Math.max(0,(e-29.5)/(J0-29.5)),es=(e,o=0)=>X(to,e,o+Io(e)),En=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(p0.gate-p0.ramp.end)/13.2];function S0(e){const o=Math.max(1,Ma.findIndex(s=>s>=e));return En[o-1]+(En[o]-En[o-1])*(e-Ma[o-1])/(Ma[o]-Ma[o-1])}function xn(e,o){const[s,n]=ft(to,e,o);return[s,n-Io(s)]}function Ci(e,o){const[s,n]=xn(e,o);if(Math.abs(s-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(s>=-1e-7&&s<=J0&&Math.abs(n)<=1)return S0(s)}function ji(e,o){const[s,n]=xn(e,o);if(!(s<-.5||s>J0||Math.abs(n)>1.5))return Math.abs(s-22.212226)<.77&&n<-.74?!0:s>=-1e-7&&Math.abs(n)<(s>J0-.45?.61:.77)}const Wi=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,n])=>[[e,s],[o,s],[o,n],[e,n]].map(([t,r])=>X(to,t,r)));function Ri(e,o){const[s,n]=ft(to,e,o);return s>11&&s<34.6&&n>-4.2&&n<5.4}const Li=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,n,t])=>{const[r,a]=es(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:a,yaw:Number(s),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Fi=[{s:11.45,c:-2.34,y:2.29,nx:-to.ax,nz:-to.az},{s:26.68,c:1.04,y:2.03,nx:-to.cx,nz:-to.cz}].map(({s:e,c:o,y:s,nx:n,nz:t})=>{const[r,a]=X(to,e,o);return{x:r,y:s,z:a,nx:n,nz:t,w:.69,text:"CALLE EVA"}}),za={x0:-186,x1:-117,z0:10,z1:126},Ni={x0:-250,x1:-100,z0:-20,z1:140},Vi=36.4552,$i=-5.05,[Bi,Ui]=fs(-1.45,0),[Hi,Oi]=fs(12,.14),Xn=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Li,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Tn(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Tn(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Tn(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Bi,z:Ui,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Hi,z:Oi,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Yi(e){if(!e)return null;const o=e.toUpperCase();return Xn.find(s=>s.id===o)??null}const Ns={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Fa={grain:.019,halo:.032,fringe:0,distort:.103},E1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Xi(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),n=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Ns?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const ma=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Na(){const e=new Ur(new Uint16Array(4),1,1,1);return e.format=i1,e.type=un,e.needsUpdate=!0,e}const Lt={uTime:{value:0},uSunDir:{value:new R(0,1,0)},uSunColor:{value:new Qe(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Qe(.8,.6,.4)},uSkyZenith:{value:new Qe(.1,.2,.4)},uSkyMid:{value:new Qe(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Qe(1,.5,.2)},uSkyGround:{value:new Qe(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Na()},uProbeB:{value:Na()},uProbeC:{value:Na()},uProbeD:{value:Na()},uProbeOrigin:{value:new R(0,0,0)},uProbeSize:{value:new R(1,1,1)},uProbeOn:{value:0},uPcss:{value:new xo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new xo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new xo(0,0,-100,1))},uGroundBounce:{value:new Qe(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new xo(0,0,0,0))},uSkyWarm:{value:0}},u1=new _o;u1.setAttribute("position",new D0([-1,-1,0,3,-1,0,-1,3,0],3));u1.setAttribute("uv",new D0([0,0,2,0,0,2],2));const Ki="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Wa=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Zi=new Hr(-1,1,1,-1,0,1),hr=new c1,p1=new $t(u1,void 0);p1.frustumCulled=!1;hr.add(p1);function Oo(e,o,s={}){return new l1({vertexShader:Ki,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Yo(e,o,s){p1.material=o,e.setRenderTarget(s),e.render(hr,Zi)}function os(e,o,s={}){return new Q1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:un,format:i1,minFilter:Ga,magFilter:Ga,depthBuffer:!1,generateMipmaps:!1,...s})}const Ji=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Wa}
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
}`,Qi=`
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
}`;class ec{constructor(o,s){Re(this,"rt");Re(this,"tmp");Re(this,"gtao");Re(this,"blur");Re(this,"frame",0);this.rt=os(o,s,{type:Bn}),this.tmp=os(o,s,{type:Bn}),this.gtao=Oo(Ji,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new U0},uProj:{value:new U0},uRes:{value:new H0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Oo(Qi,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new H0(1/o,1/s)},uProjInv:{value:new U0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,n,t){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Yo(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(s.projectionMatrixInverse),Yo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const tc=`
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
}`,oc=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class sc{constructor(o,s){Re(this,"down",[]);Re(this,"up",[]);Re(this,"downMat");Re(this,"upMat");Re(this,"levels",5);this.downMat=Oo(tc,{tSrc:{value:null},uTexel:{value:new H0},uClamp:{value:40}}),this.upMat=Oo(oc,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new H0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const t=Math.pow(2,n+1);this.down.push(os(o/t,s/t)),this.up.push(os(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,n,t){let r=s,a=n,h=t;for(let l=0;l<this.levels;l++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Yo(o,this.downMat,this.down[l]),r=this.down[l].texture,a=this.down[l].width,h=this.down[l].height;let f=this.down[this.levels-1].texture,i=this.down[this.levels-1].width,c=this.down[this.levels-1].height;for(let l=this.levels-1;l>=0;l--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[l].texture,this.upMat.uniforms.uTexel.value.set(1/i,1/c),this.upMat.uniforms.uMix.value=l===this.levels-1?0:.85,Yo(o,this.upMat,this.up[l]),f=this.up[l].texture,i=this.up[l].width,c=this.up[l].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const ac=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Wa}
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
}`,nc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Wa}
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
}`,rc=`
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
}`;class ic{constructor(o,s){Re(this,"merged");Re(this,"ldr");Re(this,"fxaa");Re(this,"merge");Re(this,"comp");this.merged=os(o,s,{generateMipmaps:!0,minFilter:Yr}),this.ldr=os(o,s,{type:Bn}),this.fxaa=Oo(rc,{tSrc:{value:null},uRes:{value:new H0(o,s)}}),this.merge=Oo(ac,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new U0},uShaftRes:{value:new H0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new xo(0,0,0,0)},uGRes:{value:new H0(o,s)}}),this.comp=Oo(nc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new H0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Fa.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Fa.halo},uFringe:{value:Fa.fringe},uDistort:{value:Fa.distort},uAutoExp:{value:1},uSunUV:{value:new R},uSunCol:{value:new Qe},uFlare:{value:1},uGlare:{value:new R},uWarm:Lt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,n,t){this.merge.uniforms.uHazeCol.value.set(o,s,n,t)}mergeInputs(o,s,n,t,r,a,h,f,i,c=!1){const l=this.merge.uniforms;l.tDepth.value=h??null,l.uLocalDaylight.value=!!(c&&h&&(f!=null&&f.isPerspectiveCamera)&&!(f instanceof Or)&&!o.xr.isPresenting),f&&l.uLocalDaylight.value&&l.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(f.matrixWorld).multiply(f.projectionMatrixInverse),f&&(l.uNear.value=f.near,l.uFar.value=f.far),i&&l.uShaftRes.value.copy(i),l.tColor.value=s,l.tG.value=n,l.tAO.value=t,l.tShaft.value=r,l.tSSR.value=a,l.uAO.value=t?1:0,l.uShaft.value=r?1:0,l.uSSR.value=a?1:0,Yo(o,this.merge,this.merged)}finish(o,s,n,t,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=s,a.tBloom.value=n,a.tExp.value=t,a.tG.value=r.gbuf,a.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Yo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Yo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const cc=`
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
}`;class lc{constructor(){Re(this,"a",os(1,1));Re(this,"b",os(1,1));Re(this,"mat");Re(this,"first",1);this.mat=Oo(cc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new H0(1,1)}})}get texture(){return this.a.texture}render(o,s,n,t,r,a){const h=this.mat.uniforms;h.tColor.value=s,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(n,t),this.first=0,Yo(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const $0={segments:24,rectangles:8,mats:4,air:4};function ia(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function Os(e){return{value:Array.from({length:e},()=>new xo(0,0,0,0))}}function Va(e,o){const s=new Map;for(const n of e){if(!n.id||s.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);s.set(n.id,n)}return s}function hc(e){const o=Va(e,"section"),s=new Map;let n=0,t=0,r=0;for(const M of o.values()){s.set(M.id,Va(M.lanes,M.id+" lane")),Va(M.rectangles,M.id+" rectangle"),Va(M.mats,M.id+" mat");for(const x of M.lanes){if(x.pts.length<2)throw Error(`Empty lane ${M.id}/${x.id}`);n+=x.pts.length-1}t+=M.rectangles.length,r+=M.mats.length}ia("lane segments",n,$0.segments),ia("rectangles",t,$0.rectangles),ia("mats",r,$0.mats);const a=Os($0.segments),h=Os($0.segments),f=Os($0.rectangles),i=Os($0.rectangles),c=Os($0.rectangles),l=Os($0.mats),u={value:new xo(0,0,0,0)};let m=0,p=0,v=0;for(const M of o.values()){const x=s.get(M.id);for(const y of[...x.keys()].sort()){const S=x.get(y);let k=0;for(let A=1;A<S.pts.length;A++){const[P,z]=S.pts[A-1],[D,B]=S.pts[A],J=Math.hypot(D-P,B-z);if(!(J>0&&Number.isFinite(J)&&S.hw>0))throw Error(`Invalid segment ${M.id}/${y}/${A-1}`);a.value[m].set(P,z,D,B),h.value[m++].set(S.hw,S.front,k,S.kind),k+=J}}for(const y of M.rectangles)f.value[p].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),i.value[p].set(y.a0,y.a1,y.c0,y.c1),c.value[p++].set(y.kind,y.y,0,0);for(const y of M.mats)l.value[v].set(y.x,y.z,y.along,y.angle),u.value.setComponent(v++,y.across)}function b(M,x,y){var k,A;const S=(A=(k=s.get(M))==null?void 0:k.get(x))==null?void 0:A.pts;if(!(S!=null&&S[y])||!S[y+1])throw Error(`Missing paving axis ${M}/${x}/${y}`);return{value:new xo(...S[y],...S[y+1])}}return{segment:b,uniforms:{uLaneA:a,uLaneB:h,uRectA:f,uRectB:i,uRectC:c,uMatA:l,uMatAcross:u}}}const fc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${$0.air}]; uniform vec4 uAirB[${$0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Wa}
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
  for (int i = 0; i < ${$0.air}; i++) {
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
  for (int i = 0; i < ${$0.air}; i++) {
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
}`;class dc{constructor(o,s,n,t){Re(this,"rt");Re(this,"mat");Re(this,"frame",0);Re(this,"invVP",new U0);ia("shaft air boxes",t.length,$0.air),this.rt=os(o,s);const r=Array.from({length:$0.air},()=>new xo),a=Array.from({length:$0.air},()=>new xo);t.forEach((h,f)=>{r[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[f].set(h.ax,h.az,h.density,h.height)}),this.mat=Oo(fc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new U0},uCam:{value:new R},uSunDir:{value:new R},uSunColor:{value:new Qe},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r,a){const h=t.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=h.texture,f.uShadowMat.value.copy(t.shadow.matrix),f.uCam.value.copy(s.position),f.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),f.uSunColor.value.copy(r),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=s.near,f.uFar.value=s.far,f.uGain.value=a,f.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,Yo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const uc=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Wa}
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
}`;class pc{constructor(o,s,n){Re(this,"rt");Re(this,"mat");Re(this,"frame",0);this.rt=os(o,s),this.mat=Oo(uc,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new U0},uProjInv:{value:new U0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=t,a.tG.value=r,a.uProj.value.copy(s.projectionMatrix),a.uProjInv.value.copy(s.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Yo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const mc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class vc{constructor(o,s){Re(this,"renderer");Re(this,"sceneRT");Re(this,"width",2);Re(this,"height",2);Re(this,"preset",Ns.balanced);Re(this,"caps");Re(this,"ao",null);Re(this,"shafts",null);Re(this,"ssr",null);Re(this,"bloom");Re(this,"exposure",new lc);Re(this,"comp");Re(this,"debugMat",Oo(mc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Re(this,"airs",[]);Re(this,"sun",null);Re(this,"sunColor",new Qe(1,1,1));Re(this,"shaftGain",1);Re(this,"flare",1);Re(this,"glareWorld",null);Re(this,"glareAmt",0);Re(this,"glareV",new R);Re(this,"hazeDensity",.03);Re(this,"hazeScale",1.1);Re(this,"preRender",[]);Re(this,"debug",null);Re(this,"fixedExposure",null);Re(this,"viewEV",0);Re(this,"sunUV",new R);Re(this,"sunTmp",new R);Re(this,"camera",null);Re(this,"shaftResV",new H0(1,1));this.settings=s;const n=new Xr({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Kr,n.outputColorSpace=Zr,n.shadowMap.enabled=!0,n.shadowMap.type=Jr,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const t=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Lt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,n,t=1){let r=o*n,a=s*n;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(r*a)))*t;r=Math.max(2,Math.round(r*f)),a=Math.max(2,Math.round(a*f)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var i,c,l,u;const o=this.width,s=this.height,n=this.preset,t=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=t,(i=this.sceneRT)==null||i.dispose();const r=new Qr(o,s);r.type=ei,this.sceneRT=new Q1(o,s,{type:un,format:i1,count:2,samples:t,minFilter:Ga,magFilter:Ga,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=m=>[Math.max(2,Math.round(o*m)),Math.max(2,Math.round(s*m))];if((c=this.ao)==null||c.dispose(),this.ao=null,n.gtao!=="off"){const[m,p]=a(n.gtao==="half"?.5:1);this.ao=new ec(m,p)}(l=this.shafts)==null||l.dispose();const[h,f]=a(n.rayScale);if(this.shafts=new dc(h,f,n.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,n.ssr!=="off"){const[m,p]=a(n.ssr==="half"?.5:1);this.ssr=new pc(m,p,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new sc(o,s),this.comp?this.comp.resize(o,s):this.comp=new ic(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,n){const t=this.renderer,r=this.settings();for(const u of this.preRender)u(t,o,s);this.camera=s,Lt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(t,s,a,f),i=this.ao.rt.texture);let c=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,a,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let l=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,h,a,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,h,f,i,c,l,a,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,n,r),t.setRenderTarget(null)}finishFrom(o,s,n){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,Yo(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new R(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new R(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:s.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const n=this.renderer,t=this.settings();for(const l of this.preRender)l(n,o,s);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,s);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&t.ao&&(this.ao.render(n,s,r,h),f=this.ao.rt.texture);let i=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(n,s,r,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let c=null;return this.ssr&&t.reflections&&(this.ssr.render(n,s,a,r,h),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,f,i,c,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const Qo=Math.PI/180;function gc(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,a=(357.528+.9856003*t)%360*Qo,h=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Qo,f=(23.439-4e-7*t)*Qo,i=Math.asin(Math.sin(f)*Math.sin(h)),c=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),u=((280.46061837+360.98564736629*t)%360+s)*Qo-c,m=o*Qo,p=Math.sin(m)*Math.sin(i)+Math.cos(m)*Math.cos(i)*Math.cos(u),v=Math.asin(p),b=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(m)-Math.tan(i)*Math.cos(m))+Math.PI;return{elevation:v/Qo,azimuth:(b/Qo%360+360)%360}}function wc(e){const o=e.elevation*Qo,s=e.azimuth*Qo;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function xc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*Qo)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(a=>Math.exp(-a*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const bc={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},sa={el:NaN,az:NaN},Ss={el:NaN,az:NaN};function D1(e){const o=bc[e],s=gc(new Date(o.when),Vi,$i);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(Ss.el)&&Number.isFinite(Ss.az)&&(s.elevation=Ss.el,s.azimuth=Ss.az),Number.isFinite(sa.el)&&(s.elevation=sa.el),Number.isFinite(sa.az)&&(s.azimuth=sa.az);const n=wc(s),t=new R(n[0],n[1],n[2]).normalize(),r=xc(e==="golden"?Math.min(s.elevation,Lt.uSkyWarm.value>0?5.5:8.5):s.elevation),a=new Qe(r[0],r[1],r[2]);return Lt.uSunDir.value.copy(t),Lt.uSunColor.value.copy(a),Lt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Lt.uSkyHorizon.value.setRGB(...o.horizon),Lt.uSkyMid.value.setRGB(...o.mid),Lt.uSkyZenith.value.setRGB(...o.zenith),Lt.uSkyGlow.value.setRGB(...o.glow),Lt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:a}}const yc=`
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
}`,Mc=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,G1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${yc}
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
}`;function _1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const n=e?G1:G1.replace("layout(location = 1) out highp vec4 gNormal;","");return new l1({vertexShader:Mc,fragmentShader:n,defines:s,uniforms:{uSunDir:Lt.uSunDir,uSunColor:Lt.uSunColor,uSkyHorizon:Lt.uSkyHorizon,uSkyMid:Lt.uSkyMid,uSkyGain:e?Lt.uSkyGain:{value:1},uExpTex:Lt.uExpTex,uSkyZenith:Lt.uSkyZenith,uSkyGlow:Lt.uSkyGlow,uSkyGround:Lt.uSkyGround,uSkyWarm:Lt.uSkyWarm,uDisc:{value:60}},side:ai,depthWrite:!1,depthTest:!1,toneMapped:!1})}class zc{constructor(o){Re(this,"dome");Re(this,"cubeRT");Re(this,"cubeCam");Re(this,"capScene",new c1);Re(this,"pmrem");Re(this,"envRT",null);this.renderer=o;const s=new Vo(1,3);this.dome=new $t(s,_1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new $t(s,_1(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new ti(128,{type:un,generateMipmaps:!1}),this.cubeCam=new oi(.1,10,this.cubeRT),this.pmrem=new si(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Vt{constructor(){Re(this,"pos",[]);Re(this,"nor",[]);Re(this,"uv",[]);Re(this,"idx",[]);Re(this,"seeds",[]);Re(this,"seed",0);Re(this,"extra",{});Re(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,n,t,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(n,t),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],i=r&&r[h]?r[h]:new Array(f).fill(0);for(let c=0;c<f;c++)this.extra[h].push(i[c])}return a}tri(o,s,n){this.idx.push(o,s,n)}quad(o,s,n,t,r=0,a=0,h){const f=q1(o,s,t),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),c=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),l=this.vertex(o,f,r,a,h),u=this.vertex(s,f,r+i,a,h),m=this.vertex(n,f,r+i,a+c,h),p=this.vertex(t,f,r,a+c,h);this.tri(l,u,m),this.tri(l,m,p)}quadUV(o,s,n,t,r,a,h,f){const i=q1(o,s,t),c=this.vertex(o,i,r[0],r[1]),l=this.vertex(s,i,a[0],a[1]),u=this.vertex(n,i,h[0],h[1]),m=this.vertex(t,i,f[0],f[1]);this.tri(c,l,u),this.tri(c,u,m)}box(o,s,n,t,r,a){this.quad([o,s,a],[t,s,a],[t,r,a],[o,r,a],o,s),this.quad([t,s,n],[o,s,n],[o,r,n],[t,r,n],-t,s),this.quad([t,s,a],[t,s,n],[t,r,n],[t,r,a],a,s),this.quad([o,s,n],[o,s,a],[o,r,a],[o,r,n],-n,s),this.quad([o,r,a],[t,r,a],[t,r,n],[o,r,n],o,-a),this.quad([o,s,n],[t,s,n],[t,s,a],[o,s,a],o,n)}obox(o,s,n,t,r,a,h,f){const i=-t,c=n,l=r/2,u=a/2,m=(y,S)=>[o+n*y+i*S,s+t*y+c*S],p=m(-l,-u),v=m(l,-u),b=m(l,u),M=m(-l,u),x=(y,S)=>this.quad([y[0],h,y[1]],[S[0],h,S[1]],[S[0],f,S[1]],[y[0],f,y[1]],0,h);x(v,p),x(b,v),x(M,b),x(p,M),this.quad([p[0],f,p[1]],[M[0],f,M[1]],[b[0],f,b[1]],[v[0],f,v[1]],0,0)}horizontal(o,s,n=!0,t,r=[]){const a=[...o];for(const u of r)a.push(...u);const h=o.map(u=>new H0(u[0],u[1])),f=r.map(u=>u.map(m=>new H0(m[0],m[1]))),i=pn.triangulateShape(h,f),c=n?[0,1,0]:[0,-1,0],l=this.vertexCount;for(const u of a){const m=t?t(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],s,u[1]],c,m[0],m[1])}for(const u of i){const m=a[u[0]],p=a[u[1]],v=a[u[2]];(p[0]-m[0])*(v[1]-m[1])-(p[1]-m[1])*(v[0]-m[0])<0===n?this.tri(l+u[0],l+u[1],l+u[2]):this.tri(l+u[0],l+u[2],l+u[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+s)}build(){const o=new _o;o.setAttribute("position",new D0(this.pos,3)),o.setAttribute("normal",new D0(this.nor,3)),o.setAttribute("uv",new D0(this.uv,2)),o.setAttribute("aSeed",new D0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new D0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new er(this.idx,1):new tr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function q1(e,o,s){const n=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],a=s[0]-e[0],h=s[1]-e[1],f=s[2]-e[2];let i=t*f-r*h,c=r*a-n*f,l=n*h-t*a;const u=Math.hypot(i,c,l)||1;return i/=u,c/=u,l/=u,[i,c,l]}const kc=`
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
`,Sc=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Pc=`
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
    vec2 footPos = vec2(${oo.foot.join(",")});
    vec2 climb = normalize(vec2(${oo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${oo.foot.join(",")});
      vec2 up = normalize(vec2(${oo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${oo.foot.join(",")});
      vec2 up = normalize(vec2(${oo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${oo.foot.join(",")});
      vec2 up = normalize(vec2(${oo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ts.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ts.axis.along.join(",")}));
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
  // The pool link ends at station .80 including its rounded tip.
  float gateBand = smoothstep(.81,3.35,station)*(1.-smoothstep(10.15,12.9,station));
  float lawn = gateBand*smoothstep(1.15-6.2*lowSun,7.6,station)
    *(1.-smoothstep(1.56,3.7+2.4*openEnd,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  float facingSun=max(0.,dot(nWorld,uSunDir));
  iblIrradiance += laneSky*mix(oldLawn*(8.+17.*facingSun),lawn*(7.3+14.*facingSun),approachMix);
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
`;function Zt(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new ni({...o,clearcoat:1}):new ri(o);return s.shadowSide=Bo,s.onBeforeCompile=n=>{if(n.uniforms.uTime=Lt.uTime,n.uniforms.uWind=Lt.uWind,n.uniforms.uSunDir=Lt.uSunDir,n.uniforms.uSunColor=Lt.uSunColor,n.uniforms.uBounce=Lt.uBounce,n.uniforms.uProbeOn=Lt.uProbeOn,n.uniforms.uProbeA=Lt.uProbeA,n.uniforms.uProbeB=Lt.uProbeB,n.uniforms.uProbeC=Lt.uProbeC,n.uniforms.uProbeD=Lt.uProbeD,n.uniforms.uProbeOrigin=Lt.uProbeOrigin,n.uniforms.uProbeSize=Lt.uProbeSize,n.uniforms.uPcss=Lt.uPcss,n.uniforms.uFlash=Lt.uFlash,n.uniforms.uCoverA=Lt.uCoverA,n.uniforms.uCoverB=Lt.uCoverB,n.uniforms.uGroundBounce=Lt.uGroundBounce,n.uniforms.uSkyWarm=Lt.uSkyWarm,e.uniforms)for(const i of Object.keys(e.uniforms))n.uniforms[i]=e.uniforms[i];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Sc}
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
${kc}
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
`:"")+Pc;t=t.replace("#include <lights_fragment_maps>",a?`#define ${a}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=t},s.customProgramCacheKey=()=>e.key,s}function Ae(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function Gs(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function d(e,o,s){return o+(s-o)*e()}function Et(e,o,s){const[n,t]=bo(e,o);return new R(n,s,t)}const lo=e=>[e.x,e.y,e.z];function _0(e,o,s,n,t=n,r=6){const a=s.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new R(1,0,0):new R(0,1,0)).normalize(),f=a.clone().cross(h),i=c=>h.clone().multiplyScalar(Math.cos(c*2*Math.PI/r)).addScaledVector(f,Math.sin(c*2*Math.PI/r));for(let c=0;c<r;c++){const l=i(c),u=i(c+1);if(r>=6&&n>=.01)for(const[m,p,v]of[[o,n,-1],[s,t,1]]){const b=lo(a.clone().multiplyScalar(v)),M=e.vertex(lo(m),b,0,0),x=y=>e.vertex(lo(m.clone().addScaledVector(y,p)),b,y.dot(h)*p,y.dot(f)*p);e.tri(M,x(v>0?l:u),x(v>0?u:l))}e.quad(lo(o.clone().addScaledVector(l,n)),lo(o.clone().addScaledVector(u,n)),lo(s.clone().addScaledVector(u,t)),lo(s.clone().addScaledVector(l,t)))}}const ms=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function m1(e,o,s,n){function t(f,i,c){s(f,i,.005,.0015,3);const l=e()*.5;for(let u=0;u<11;u++){const m=u*2.4+i.x*.9,p=u%2===0||o>=.75,v=.06+e()*.085,b=.023+e()*.025,M=.035+e()*.086,x=.045+e()*.075,y=l+.18*e();p&&n(f.clone().lerp(i,u/10),m,v,b,M,x,y)}if(c&&e()<.34)for(let u=0;u<6;u++)n(i,u*1.047,.044,.03,.055+e()*.029,.025,c)}function r(f,i,c,l,u=0){for(let m=0;m<8;m++){const p=m*2.4+i,v=f.clone().add(ms(p,l*.58,c*(.34+e()*.31)));s(f,v,.017,.006,5);for(let b=0;b<5;b++){const M=p+b*.91-1.82,x=v.clone().add(ms(M,l*(.34+e()*.45),c*(.08+e()*.35)));t(v,x,u)}}}function a(f,i,c,l){s(f,i,.026,.017),s(i,c,.018,.009);for(let u=0;u<8;u++){const m=c.clone().lerp(i,e()**2),p=m.clone().add(ms(2.4*u,.19+e()*.24,e()*.45-.12));s(m,p,.009,.004,4);for(let v=0;v<4;v++)t(p,p.clone().add(ms(v*1.57,.12+e()*.15,e()*.43-.22)),l)}}function h(f,i,c){s(f,i,.133,.085,9);for(const l of c)s(i,l,.078,.051,9);for(let l=0;l<13;l++){const u=c[l%c.length],m=u.clone().add(ms(l*2.4,.23+e()*.23,.04+e()*.2)),p=m.clone().add(ms(l*2.4+.38,.39+e()*.64,.11+e()*.84));s(u,m,.042,.03),s(m,p,.03,.013);for(let v=0;v<12;v++){const b=p.clone().add(ms(v*2.4,.52,e()*.83-.31));s(p,b,.014,.004,4);for(let M=0;M<6;M++)t(b,b.clone().add(ms(M,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:h}}const C1=new R(0,1,0),$a=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function Ac(e,o){const s=new qo;s.name="W1-planting";let n=Ae(3090);const t=new Vt,r=new Vt,a=new Vt;function h(b,M,x,y,S,k,A,P=2){const z=$a(M+Math.PI/2,1,0),D=$a(M,x,S);t.seed=A;const B=z.clone().multiplyScalar(8e-4);let J=[b.clone().sub(B),b,b.clone().add(B)];for(let ne=1;ne<=P;ne++){const O=ne/P,K=b.clone().addScaledVector(D,O).addScaledVector(C1,-k*O*O),fe=y*(.035+.965*Math.sin(O*Math.PI)**.64),me=K.clone().addScaledVector(C1,-.24*fe),ge=[me.clone().addScaledVector(z,-fe),K,me.clone().addScaledVector(z,fe)];for(let N=0;N<2;N++)t.quadUV(lo(J[N]),lo(ge[N]),lo(ge[N+1]),lo(J[N+1]),[N/2,(ne-1)/P],[N/2,O],[(N+1)/2,O],[(N+1)/2,(ne-1)/P]);J=ge}}const{climber:f,shrub:i,tree:c}=m1(()=>n(),o,(b,M,x,y,S)=>{if(_0(r,b,M,Math.max(x,.007),Math.max(y,.0035),S),S===5&&b.y<.69)for(let k=1;k<=6;k++)h(b.clone().lerp(M,k/7),k*2.4+M.z,.118,.052,.095,.064,.29)},(b,M,x,y,S,k,A)=>{const P=A>.7?.93:b.y>1.55?1.57:1.17;h(b,M,x*P,y*P,S,k*P,A)});for(let b=11.82;b<25.6;b+=.245+n()*.1)i(Et(b,-1.31,.678),b,.59+.19*n(),.22);n=Ae(4094428816);for(const[b,M,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=Et(b,-1.76,.67);for(let S=-2;S<=2;S++){const k=y.clone().lerp(Et(b+S*.38,-1.68,.69+M),.62),A=Et(b+S*.43,-1.73+n()*.14,.67+M+n()*.37);f(y,k,A,x)}}n=Ae(3092);for(let b=-3;b<=3;b++)f(Et(28.25,-1.76,.68),Et(28.25+b*.18,-1.8,1.46),Et(28.25+b*.41,-1.69,1.87+.17*n()),.91);n=Ae(3685289768);for(const b of[19.13,23.93,24.33]){const M=Et(b,-1.4,1.43+n()*.35);_0(r,Et(b+.09,-1.39,.67),M,.038,.023);for(let x=0;x<23;x++)h(M,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=Ae(687629809);const l=Et(7.5,-2.03,2.36);_0(a,Et(7.26,-1.85,1.37),l,.165,.121,9);for(let b=0;b<17;b++){const M=b*2.4,x=l.clone().add($a(M,.48,.71-b*.056));_0(r,l,x,.026,.015);for(let y=-8;y<=8;y++)h(x,M+y*.123,.69-.003*y*y,.047,.75-b*.044,.25+n()*.31,.33+n()*.29,4)}n=Ae(2770714907);for(let b=6.57;b<8.82;b+=.31)i(Et(b,-1.3,1.38),b,.19,.24,.81);n=Ae(724199201);const u=Et(11.84,-1.65,1.31);_0(a,Et(11.82,-1.54,.684),u,.14,.109,9);for(let b=0;b<19;b++){const M=b*2.4,x=.63+.15*n(),y=.95-.032*b;let S=u;for(let k=1;k<=20;k++){const A=k/20,P=u.clone().add($a(M,x*A,y*A-.38*A*A));if(_0(r,S,P,.009,.007,3),k>=3)for(const z of[-1,1])h(P,M+z*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=P}}n=Ae(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])i(Et(b,-1.53,.68),b,(b<14?1.51:.91)+.39*n(),.35,b<13?.81:.91);n=Ae(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])i(Et(b,-1.43,.68),b,1.39+n()*.38,.29);n=Ae(1925033327);const m=Et(13.43,2.26,2.57);c(Et(13.75,2.33,0),m,[Et(13.04,2.37,3.15),Et(13.79,2.13,2.96),Et(13.39,1.76,3.34)]);const p=Zt({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=Bo;const v=new $t(t.build(),p);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[b,M,x]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const y=new $t(M.build(),x);y.name=b,y.castShadow=y.receiveShadow=!0,s.add(y)}return s.userData.dispose=()=>{s.removeFromParent();for(const b of s.children)b instanceof $t&&b.geometry.dispose();p.dispose()},s}const nn=x0(bo(0,0),[22.77,45.73]),Vs=(e,o=0)=>X(nn,e,-o);function xs(e,o){const[s,n]=ft(nn,e,o);return[s,-n]}const bs=e=>.85-.04*ja((e-2)/42,0,1),us=[1.35,2.8],ha=us[0]-.38,rn=e=>{const o=ja((1.56-e)/.56,0,1);return us[0]-(us[0]-ha)*o*o},fr=(e,o)=>S0(e)-.39*ja((o-1)/4.3,0,1);function Tc(e,o){const[s,n]=xs(e,o);if(!(s<-2||s>53||n<-2.4||n>10.5)){if(s>44){const[t,r]=xn(e,o);if(t>=rn(r)&&t<=us[1]&&r>=1&&r<=5.3)return fr(t,r);if(t<=0&&Math.abs(r)<=1)return bs(s)}if(n<=1.85||Ko(e,o)[0]<=2&&s<2)return bs(s)}}function Ic(e,o){const[s,n]=xs(e,o);if(s<-1.45||s>53||n<-1.83||n>10.5)return!1;if(s<47.75&&n<1.72)return!0;if(s<2){const[a,h]=Ko(e,o);return a<2.35&&Math.abs(h)<.77}if(s<44)return!1;const[t,r]=xn(e,o);return t<=.05&&Math.abs(r)<.76||t>rn(r)+.2&&t<us[1]-.2&&r>.65&&r<5.05}const is=.5,_s=Ho.steps.end+.65;function Ec(e,o){const s=[],n=([K,fe],me)=>[K,me,fe],t=(K,fe,me)=>n(X(e,K,fe),me),r=(K,fe,me)=>n(X(o,K,fe),me),a=Ho.steps.width/2,h=Ho.steps.risers[0],f=Ho.steps.end,i=ea.planter.ring,c=n(i[5],0),l=n(i[4],0),u=n(i[3],0),m=t(h,-a,0),p=t(f,-a,is),v=t(_s,-a,is),b=t(_s,a,is),M=r(f0.end,f0.across[1],is),x=r(f0.end,1.05,is),y=[-139.4,is,99.8],S=[-141.1,0,99.8],k=t(_s+1.6,-a,0),A=(K,fe,me,ge)=>s.push([K,fe,me],[K,me,ge]);A(m,p,y,c),s.push([c,y,l],[l,y,u]),s.push([u,y,x]),A(p,v,S,y),s.push([v,k,S],[S,x,y]);const P=n(es(J0,-1),S0(J0)),z=34.18,D=n(es(z,-1),S0(z)),B=n(es(z,-1.45),0);s.push([S,P,x],[S,B,P],[P,B,D]),A(u,x,M,r(.62,f0.across[1],0));const J=t(f,a,is),ne=t(_s,1.6,0);A(p,J,b,v),A(v,b,t(_s+1.6,a,0),k),A(J,b,ne,t(h,a,0)),s.push([b,ne,t(_s+1.6,a,0)]);const O=s.map(([K,fe,me])=>{const ge=fe[0]-K[0],N=fe[2]-K[2],ie=me[0]-K[0],pe=me[2]-K[2],qe=ge*pe-N*ie,Oe=fe[1]-K[1],At=me[1]-K[1],Ze=(N*At-Oe*pe)/qe,Ht=(Oe*ie-ge*At)/qe,b0=Math.hypot(Ze,1,Ht),v0=[Ze/b0,1/b0,Ht/b0];return{a:K,b:fe,c:me,dx:ge,dz:N,ex:ie,ez:pe,det:qe,normal:v0}});return{height(K,fe){if(!(K<-146||K>-135||fe<87||fe>102))for(const{a:me,b:ge,c:N,dx:ie,dz:pe,ex:qe,ez:Oe,det:At}of O){const Ze=((K-me[0])*Oe-(fe-me[2])*qe)/At,Ht=((fe-me[2])*ie-(K-me[0])*pe)/At;if(Ze>=-1e-8&&Ht>=-1e-8&&Ze+Ht<=1+1e-8)return(1-Ze-Ht)*me[1]+Ze*ge[1]+Ht*N[1]}},draw(K){for(const{a:fe,b:me,c:ge,det:N,normal:ie}of O){const pe=qe=>K.vertex(qe,ie,qe[0],qe[2]);K.tri(pe(fe),pe(N<0?me:ge),pe(N<0?ge:me))}}}}const Dn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Dc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Gc=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],_c=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],dr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],qc=Dc;function j1(e){const[o,s,n,t]=yi(e);return(r,a,h=0)=>{if(r<o-h||r>n+h||a<s-h||a>t+h)return!1;if(hs(r,a,e))return!0;if(h>0){for(let f=0,i=e.length-1;f<e.length;i=f++)if(nr(r,a,...e[i],...e[f])<h)return!0}return!1}}function ur(e){const o=e.water,s=pn.area(o.map(([t,r])=>new H0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],a)=>{const[h,f]=o[(a+1)%o.length],[i,c]=o[(a+2)%o.length];return h===t&&f===r||i===t&&c===r}))throw Error("Invalid water outline: "+e.id);const n=s<0?[...o].reverse():o;return{...e,water:n,wet:j1(n),apron:j1(e.deck)}}const bn=ur({id:"north",centre:[-176.66,20.09],water:qc,deck:Gc,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),yn=ur({id:"middle",centre:[-128.57,91.95],water:_c,deck:dr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Cc=bn.wet,jc=yn.wet;function Kn(e,o){return bn.apron(e,o)||yn.apron(e,o)}function pr(e){function o(n,t){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=t,e.fill()}function s(n,t){e.strokeStyle=t,e.lineWidth=n,e.stroke()}return{draw:o,edge:s}}function Wc(e,{deck:o,water:s}){e.save();const{draw:n,edge:t}=pr(e);n(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),n(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Gn;const mr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function vr(){if(Gn)return Gn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:n,edge:t}=pr(o);for(const[a,h,f,i]of[[0,-189,8,bn],[1024,-141,80,yn]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,a-h*s,-f*s),o.lineJoin="round",!a){const c=x1.surfaces.find(l=>l.id==="north-pool-lawn");n(c.outline,"#004000");for(const l of x1.surfaces)if(l.finish==="crazy-paving"){l.outline&&n(l.outline,"#400000");for(const u of l.lines??[]){o.beginPath();for(const[m,p]of u)o.lineTo(m,p);t(l.width,"#400000")}}}Wc(o,i),o.restore()}const r=new mn(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Ga,Gn=r,r}const[_n,W1]=ao.gateway.points,ka=x0(ao.lane.from,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Ta=x0(_n,[W1[0]-_n[0],W1[1]-_n[1]]),gr=-ft(Ta,ka.ox,ka.oz)[1]/(Ta.cx*ka.ax+Ta.cz*ka.az),Nt=x0(X(ka,gr,0),[Ta.cx,Ta.cz]),ut=x0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),t0=.6,po=oo.end,wo=oo.risers,{foot:qn,toward:R1}=Ho.steps,Ra=x0(qn,[R1[0]-qn[0],R1[1]-qn[1]]),eo=x0(Ts.axis.origin,Ts.axis.along),v1={id:"elena-south",name:"Calle Elena (south)",pts:[Ts.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Go=x0(f0.foot,[f0.toward[0]-f0.foot[0],f0.toward[1]-f0.foot[1]]),wr=Ec(Ra,Go),g1=15.8,ca=[-154.45,99.4],cn=X(Go,g1,0),N0=x0(ca,[cn[0]-ca[0],cn[1]-ca[1]]),Ao=Math.hypot(cn[0]-ca[0],cn[1]-ca[1]),xr={id:"eva-west",name:"Calle Eva",pts:[v1.pts[3],f0.foot,X(Go,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},br={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ca],hw:.85,front:2.3,walk:[0,99],kind:2},Fo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ao.lane.from,ao.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},v1,br,xr],je=x0(B0.frame.origin,B0.frame.along),So=B0.frame.length,Je=B0.frame.halfWidth,He=B0.level.rise,ts=He+2.65,Ro=.087,la=.94,Hs=.94,fa=B0.doors.map(e=>{const o=Math.max(e.along,B0.level.rampLength+Hs+.26+e.width/2),s=e.width/2+.26+Hs/2;return{...e,along:o,bays:[o-s,o+s]}});function Zn(e,o,s=0){return Math.abs(o)<=Je+la-s&&fa.some(n=>n.side*o>0&&n.bays.some(t=>Math.abs(t-e)<Hs/2-s))}const Ba=xa.points.map(([e,o])=>ft(je,e,o)),j0={a0:So,a1:(Ba[0][0]+Ba[1][0])/2,hw:Math.abs(Ba[0][1]-Ba[1][1])/2},Rc={a0:-1.6},so={a0:j0.a1,a1:j0.a1+5,hw:1.7,path:.95},K0=x0([-170.75,68.45],[.3,.954]),Wo=1.15,go=7.4,z0=1.45,$o=t0+2.85,Jn=[-176.66,20.09],Qn=[-128.57,91.95],Lc=-.16,Bt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:je,a0:Rc.a0,a1:.02,c0:-Je,c1:Je,kind:1,y:0},{id:"walkway",f:je,a0:0,a1:So,c0:-Je,c1:Je,kind:2,y:He},{id:"walk-court",f:je,a0:j0.a0,a1:j0.a1,c0:-j0.hw,c1:j0.hw,kind:2,y:He},{id:"miguel",f:K0,a0:0,a1:go,c0:-z0,c1:z0,kind:2,y:t0},{id:"junction",f:x0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:je,a0:so.a0,a1:so.a1-.5,c0:-.95,c1:so.path,kind:1,y:He},{id:"miguel-return",f:N0,a0:-.25,a1:Ao,c0:-1.27,c1:1.27,kind:2,y:t0}];function Fc(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:n,risers:t}=B0.level;return o>s[0]?Math.min(1,e/n)*He:He*t.filter(r=>e>=r).length/t.length}function Nc(e,o){return e<0?0:e>=f0.end?.5+(t0-.5)*Math.min(1,(e-f0.end)/(g1-f0.end)):o>=f0.across[0]&&o<=f0.across[1]?.5*f0.risers.filter(s=>e>=s).length/f0.risers.length:.5*e/f0.end}function yr(e,o){const s=Ei(e,o);if(s!==void 0)return s;const n=Pi(e,o);if(n!==void 0)return n;const t=Ci(e,o);if(t!==void 0)return t;const r=Tc(e,o);if(r!==void 0)return r;const[a,h]=ft(je,e,o);if(a>=0&&a<=So&&Math.abs(h)<=Je)return Fc(a,h);if(Zn(a,h))return He+Ro;if(a>So&&a<=j0.a1&&Math.abs(h)<=j0.hw||a>j0.a1&&a<=so.a1+.3&&Math.abs(h)<=so.hw+.3)return He;const[f,i]=ft(Ra,e,o);if(f>=0&&f<=Ho.steps.end&&Math.abs(i)<=Ho.steps.width/2)return is*Ho.steps.risers.filter(y=>f>=y).length/Ho.steps.count;const c=wr.height(e,o);if(c!==void 0)return c;const[l,u]=ft(ut,e,o);if(l>0&&Math.abs(u)<2.2)return l>=po?t0:u>=oo.across[0]?t0*wo.filter(y=>l>=y).length/wo.length:t0*l/po;const[m,p]=ft(Go,e,o);if(m>=0&&m<g1+1.1&&Math.abs(p)<1.1)return Nc(m,p);const[v,b]=ft(N0,e,o);if(v>-.5&&v<=Ao&&Math.abs(b)<1.4)return t0;const[M,x]=ft(K0,e,o);return M>-1&&M<go+1&&Math.abs(x)<2||As(br,e,o).d<2?t0:0}function As(e,o,s){let n={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],h=e.pts[r+1],f=h[0]-a[0],i=h[1]-a[1],c=Math.hypot(f,i);let l=((o-a[0])*f+(s-a[1])*i)/(c*c);l=Math.max(0,Math.min(1,l));const u=a[0]+f*l,m=a[1]+i*l,p=Math.hypot(o-u,s-m);p<n.d&&(n={d:p,s:t+l*c,side:Math.sign(f*(s-a[1])-i*(o-a[0]))}),t+=c}return n}function zo(e,o,s,n=0){const[t,r]=ft(e.f,o,s);return t>=e.a0-n&&t<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function h0(e,o,s,n,t){return[X(e,o,n),X(e,s,n),X(e,s,t),X(e,o,t)]}function Vc(e,o){const s=[];for(let n=0;n+1<e.pts.length;n++){const t=e.pts[n],r=e.pts[n+1],a=r[0]-t[0],h=r[1]-t[1],f=Math.hypot(a,h),i=a/f,c=h/f,l=-c*o,u=i*o,m=.02;if(s.push([[t[0]-i*m+l,t[1]-c*m+u],[r[0]+i*m+l,r[1]+c*m+u],[r[0]+i*m-l,r[1]+c*m-u],[t[0]-i*m-l,t[1]-c*m-u]]),n>0){const p=[];for(let v=0;v<16;v++){const b=v/16*Math.PI*2;p.push([t[0]+Math.cos(b)*o,t[1]+Math.sin(b)*o])}s.push(p)}}return s}function No(e,o,s,n){const t=o.map(([r,a,h])=>[r,n??a-s,h]);if(t.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(t[r],t[a],o[a],o[r])}}function ln(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let l=1;l<=s;l++){const u=o[l-1],m=o[l];for(let p=0;p<4;p++){const v=(p+1)%4;e.quad(u[p],u[v],m[v],m[p])}}const[n,t,r,a]=o[0];e.quad(a,r,t,n);const[h,f,i,c]=o[s];e.quad(h,f,i,c)}function L1(e,o){ln(e,o.map(({left:s,right:n,base:t,top:r})=>{if(!(r>t)||s[0]===n[0]&&s[1]===n[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[n[0],r,n[1]],[n[0],t,n[1]]]}))}function e1(e,o,s,n,t,r=[]){if(!(n>s))throw Error("Wall needs positive thickness");const a=[t,...r].map((l,u)=>{const m=l[0],p=l.at(-1);p&&m[0]===p[0]&&m[1]===p[1]&&(l=l.slice(0,-1));const v=on(l);if(!v)throw Error("Empty wall contour");return v>0==(u===0)?l:[...l].reverse()}),h=([l,u],m)=>{const[p,v]=X(o,l,m);return[p,u,v]},f=a.map(l=>l.map(([u,m])=>new H0(u,m))),i=pn.triangulateShape(f[0],f.slice(1)),c=a.flat();for(const l of[-1,1]){const u=e.vertexCount,m=[o.cx*l,0,o.cz*l];for(const p of c)e.vertex(h(p,l<0?s:n),m,...p);for(const[p,v,b]of i)l>0?e.tri(u+p,u+v,u+b):e.tri(u+p,u+b,u+v)}for(const l of a)l.forEach((u,m)=>{const p=l[(m+1)%l.length];e.quad(h(u,s),h(p,s),h(p,n),h(u,n))})}const $c=()=>Zt({key:"eva-mat",surface:`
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
}`}),Bc=()=>Zt({key:"eva-cover",surface:`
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
}`});function Mr(e,o,s){const n=Ae(2708),t=e(Zt({key:"eva-leaf",params:{side:Bo},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new R(0,1,0),h=z=>z.toArray();function f(z,D,B,J=B*.65){J=Math.max(J,.0035);const ne=D.clone().sub(z).normalize(),O=ne.clone().cross(Math.abs(ne.y)>.96?new R(1,0,0):a).normalize(),K=ne.clone().cross(O),fe=B>.036?8:3;let me=z.clone().addScaledVector(O,B),ge=D.clone().addScaledVector(O,J);for(let N=1;N<=fe;N++){const ie=Math.PI*2*N/fe,pe=O.clone().multiplyScalar(Math.cos(ie)).addScaledVector(K,Math.sin(ie)),qe=z.clone().addScaledVector(pe,B),Oe=D.clone().addScaledVector(pe,J);r.quad(h(me),h(qe),h(Oe),h(ge)),B>.024&&(r.quad(h(z),h(qe),h(qe),h(me)),r.quad(h(D),h(ge),h(ge),h(Oe))),me=qe,ge=Oe}}function i(z,D,B,J,ne,O=0,K=n,fe=1){if(B<.001)return;const me=Math.cos(D),ge=Math.sin(D),N=z.clone().add(new R(me*B,J,ge*B*fe)),ie=z.clone().lerp(N,.49);ie.y+=B*.21,t.seed=O+K();for(const pe of[-1,1]){const qe=ie.clone().add(new R(ge*ne*pe,-ne*.38,-me*ne*pe*fe)),Oe=z.clone().lerp(N,.81).add(new R(ge*ne*pe*.66,B*.08,-me*ne*pe*fe*.66));t.quadUV(h(z),h(qe),h(Oe),h(N),[.5,0],[.5+pe*.5,.48],[.5+pe*.33,.81],[.5,1])}}function c(z,D,B,J=0,ne=1){const O=n()*6;for(let K=0;K<B;K++){const fe=D*(.51+.6*n());i(z,O+K*2.4,fe,fe*(n()*1.9-.96),fe*(J?.43:.24),J,n,ne)}}function l(z,D,B,J,ne=0){const O=r.idx.length,K=t.idx.length;for(let fe=0;fe<J*(.55+s*.45);fe++){const me=fe*2.4,ge=B*Math.sqrt(n()),N=z.clone().add(new R(Math.cos(me)*ge,D*(.5+n()*.51),Math.sin(me)*ge));f(z,N,.009,.003);for(let ie=1;ie<=3;ie++)c(z.clone().lerp(N,ie/3),.089+B*.13,6);ne&&n()<.23&&c(N,.048,7,ne)}z.x>ha-B-.12&&z.x<us[1]+B+.12&&z.z>1&&(r.idx.length=O,t.idx.length=K)}for(const[z,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let B=z;B<D;B+=.14)l(new R(B,S0(B)+.05,1.31),.35+n()*.059,.137,9);for(let B=z+.51;B<D;B+=1.26+n()*.75)l(new R(B,S0(B)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[z,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let B=z;B<D;B+=.26)l(new R(B,z>32?.66:S0(z)+.26,z>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function u(z,D,B,J,ne){const O=z.clone().add(new R(Math.cos(D)*B,B*(.31+n()),Math.sin(D)*B));if(z.x<22?(J===3&&(O.y+=.76*B),O.z=Math.max(-1.24,Math.min(O.y<2.98?-.99:.72,O.z))):O.z=Math.max(-3.19,Math.min(-2.28,O.z)),ne>.035){const K=z.clone().lerp(O,.43);K.y-=.09*B,K.x+=.11*B*Math.sin(D),f(z,K,ne,ne*.83),f(K,O,ne*.83,ne*.64)}else f(z,O,ne,ne*.64);if(J)for(let K=0;K<3;K++)u(O,D+K*2.1+n(),B*.66,J-1,ne*.56);else{const K=z.x<22?.315:.263;for(let fe=0;fe<4;fe++)c(z.clone().lerp(O,.25*(fe+1)),K,9)}}const m=new R(31.47,.82,-3.05),p=e(o.pot);for(let z=0;z<20;z++){const D=(B,J,ne)=>[m.x+Math.cos(B*Math.PI/10)*J,ne,m.z+Math.sin(B*Math.PI/10)*J];p.quad(D(z,.18,.82),D(z,.265,1.24),D(z+1,.265,1.24),D(z+1,.18,.82)),p.quad(D(z,.27,1.19),D(z,.27,1.26),D(z+1,.27,1.26),D(z+1,.27,1.19)),e(o.soil).quad(D(z,0,1.24),D(z+1,.27,1.24),D(z+1,.27,1.24),D(z,.27,1.24))}const v=new R(31.31,2.14,-2.91);f(m,v,.042);for(let z=0;z<8;z++)u(v,z*2.4,.23+.03*z,1,.018);l(new R(31.47,1.21,-3.05),.32,.21,14);const b=new R(17.34,.87,-1.31),M=new R(17.04,2.73,-1.03),x=new R(17.37,1.63,-1.26),y=[[b,.135],[b.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(M,.22),.099],[M,.078]];for(let z=0;z<12;z++){let D=function(B,J){const[ne,O]=y[B],K=J*Math.PI/6;return h(ne.clone().add(new R(Math.cos(K)*O,0,Math.sin(K)*O)))};for(let B=1;B<y.length;B++)r.quad(D(B-1,z),D(B,z),D(B,z+1),D(B-1,z+1));r.quad(h(M),D(4,z+1),D(4,z+1),D(4,z))}for(const z of[-1,1]){const D=x.clone().lerp(M,z<0?.39:.68),B=D.clone().add(new R(z*.24,.32,.055)),J=B.clone().add(new R(z*.46,.43,.19));f(D,B,.069,.054),f(B,J,.057,.039),u(J,z<0?2.7:.31,.58,2,.039)}for(let z=0;z<12;z++)u(M,z*2.4,.32+n()*.2,2,.028);for(let z=0;z<6;z++)u(M,z*1.04,.73+n()*.36,3,.081);for(let z=0;z<5;z++){const D=new R(8.97+n()*.77,.83,-2.98+n()*.5),B=D.clone().add(new R(n()*.48-.24,1.1+n(),n()*.54-.27));f(D,B,.094,.063);for(let J=0;J<9;J++){const ne=.5+z*.82+J*Math.PI+.24*n(),O=B.clone().add(new R(Math.cos(ne)*n()*.83,.32+n()*.76,Math.sin(ne)*n()*.87));f(B,O,.03,.015);const K=.29+n()*.73,fe=.53+n()*.91,me=.213+n()*.14;t.seed=.18+n()*.77;const ge=Math.cos(ne),N=Math.sin(ne);for(const ie of[-1,1]){let pe=O,qe=O.clone().add(new R(N*.005*ie,0,-ge*.005*ie));for(let Oe=1;Oe<=9;Oe++){const At=Oe/9,Ze=me*Math.pow(Math.sin(Math.PI*At),.56),Ht=.24*Math.sin(At*Math.PI),b0=O.clone().add(new R(ge*K*At,fe*At+Ht,N*K*At)),v0=b0.clone().add(new R(N*Ze*ie,-Ze*(.35+.27*Math.sin(At*11+z)),-ge*Ze*ie)),y0=(Oe-1)/9;if(Oe===1||Oe===9||(J+3*z+Oe*2+ie)%13!==0)t.quadUV(h(pe),h(b0),h(v0),h(qe),[.5,y0],[.5,At],[.5+.5*ie,At],[.5+.5*ie,y0]);else{const q0=qe.clone().lerp(v0,.8);t.quadUV(h(pe),h(b0),h(q0),h(qe),[.5,y0],[.5,At],[.5+.5*ie,At],[.5+.5*ie,y0])}pe=b0,qe=v0}}}}const S=Ae(2706);function k(z){let D=z;const B=3+Math.floor(S()*5);for(let J=0;J<B;J++){const ne=D.clone().add(new R(S()*.13-.065,-.108,-.027));f(D,ne,.008,.006);for(let O=0;O<6;O++){const K=.086+S()*.105;i(ne,O*2.4+J,K,K*(S()-.72),K*.32,0,S)}D=ne}}function A(z,D,B,J,ne=1){const O=(fe,me,ge,N=0)=>c(fe,me,ge,N,ne),K=z.clone().lerp(D,.68);z.x>33&&K.set(34.25,2.98,-2.12),K.x-=.16,f(z,K,.032),f(K,D,.024);for(let fe=0;fe<6;fe++){const me=.28+.12*fe,ge=z.clone().lerp(K,me),N=fe%2?1:-1,ie=ge.clone().add(new R((.09+n()*.21)*N,.21+n()*.19,(z.z>0?-.06:.06)*ne));for(let pe=1;pe<=3;pe++){const qe=ge.clone().lerp(ie,pe/4),Oe=qe.clone().add(new R(N*(.06+.17*n()),n()*.29-.095,(z.z>0?-1:1)*.085*ne));f(qe,Oe,.005,.002),O(Oe,.165,6),J&&fe>2&&n()<.42&&O(Oe,.065,6,J)}f(ge,ie,.009),O(ie,.177,9),O(ge,.126,6)}for(const fe of[-1,1]){let me=D;for(let ge=1;ge<=12;ge++){const N=D.clone().addScaledVector(B,ge*fe/12);N.y+=.13*Math.sin(ge*.75)+.16*Math.sin(ge*.49+z.x)-.095*n(),f(me,N,.014),N.z>3&&N.x>7.45&&N.x<14.2&&ge%2===0&&k(N);for(let ie=0;ie<6;ie++){const pe=N.clone().add(new R(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*ne));f(N,pe,.004),O(pe,.194,8),O(N.clone().lerp(pe,.49),.154,5),J&&n()<.71&&O(pe,.099,9,J)}me=N}}}for(const[z,D,B]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new R(z,S0(z),D),new R(z,S0(z)+2.06,D-.04),new R(z===16.63?1.34:z===22?1.02:1.81,0,0),B);A(new R(27.6,.94,.94),new R(27.6,2.78,.935),new R(.78,0,0),1,.165),A(new R(28.87,.86,-1.22),new R(28.68,3.68,-1.19),new R(1.49,0,0),1),A(new R(33.73,.66,-2.05),new R(34.33,3.38,-.89),new R(0,0,1.32),1),A(new R(11.27,.77,-5.43),new R(11.24,2.67,-4.58),new R(0,0,1.68),1),A(new R(24.05,.63,1.69),new R(24.09,2.74,2.16),new R(0,0,.94),1);for(let z=32.2;z<34.1;z+=.13){const D=new R(z,.68,-2.03);for(let B=0;B<13;B++)i(D,B*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let z=16.58;z<20.63;z+=.3){const D=new R(z,S0(16.3)+.295,-1.13);for(let B=0;B<9;B++)i(D,B*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const z of[18.52,20.86]){const D=new R(z,.65,4.1);f(D,D.clone().addScaledVector(a,2.54),.048);for(let B=0;B<10;B++)l(D.clone().addScaledVector(a,.236*B),.36,B>7?.12:.23,13)}const P=new R(17.86,3.17,3.82);f(new R(18,.65,3.82),P,.103,.082);for(let z=0;z<14;z++){const D=z*2.4,B=Math.cos(D),J=Math.sin(D);let ne=P;for(let O=1;O<=17;O++){const K=O/17,fe=P.clone().add(new R(B*K*1.43,2.37*K-(1.1+z*.128)*K*K,J*K*1.43));f(ne,fe,.013*(1-K*.8));for(const me of[-1,1])i(fe,D+me*1.24,.38*Math.sin(Math.PI*K)+.04,-.215*K,.032);ne=fe}}for(const z of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])l(new R(z,S0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const z of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)l(new R(z,S0(z)+.05,1.47+D*.125),.25+n()*.13,.092,7)}const Uc=`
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
`,[Hc,Ua]=ra,Oc=`
  vec2 offsetMP=wp.xz-vec2(${De(ws.ox)},${De(ws.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${De(ws.ax)},${De(ws.az)})),
               dot(offsetMP,vec2(${De(ws.cx)},${De(ws.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${De(aa.paving.along[0])} && mp.x<${De(ra[0].a)} &&
       mp.y>=${De(aa.paving.across[0])} && mp.y<=${De(aa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ra.map(({a:e,b:o,l:s,r:n,t,s:r})=>`
    if(mp.x>=${De(e)} && mp.x<${De(o)}) bounds=mix(vec2(${De(s)},${De(t)}),vec2(${De(n)},${De(r)}),(mp.x-${De(e)})/${De(o-e)});`).join("")}
    bool apron=mp.x>=${De(In.along[0])} && mp.x<${De(In.along[1])} && mp.y<${De(In.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${De(On.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${De(Ua.a)} && mp.x<${De(Ua.b)})
        right=mix(${De(Hc.s)},right,smoothstep(${De(Ua.a)},${De(Ua.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${De(On.columns)}*pitch/(right-bounds.x),mp.x-${De(ra[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Yc=new xo(je.ox,je.oz,je.ax,je.az),zr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function F1(e=new Qe(1,1,1),o="stucco"){return Zt({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Yc},uStains:Lt.uStains},surface:zr+`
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
}`})}const kr=`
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
`;function Xc(){const{risers:e,stepAcross:o}=B0.level;return Zt({key:"painted",surface:zr+kr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${De(ut.ax)},${De(ut.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${De(ut.ox)},${De(ut.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${De(wo[0])} : (course < 1.5 ? ${De(wo[1])} : ${De(wo[2])});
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

  vec2 axis = vec2(${De(je.ax)},${De(je.az)});
  vec2 rel = wp.xz - vec2(${De(je.ox)},${De(je.oz)});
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
  float pitch = ${De(e[1]-e[0])};
  float rise = ${De(He/e.length)};
  float indexStep = floor((along - ${De(e[0])}) / pitch + .5);
  float lip = along - (${De(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${De(e.length)}
      && across > ${De(o[0])} && across < ${De(o[1])}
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
}`})}const Sr=`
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
    vec2 lo = vec2(${De(B0.pebbleMat.along[0])},${De(B0.pebbleMat.across[0])});
    vec2 hi = vec2(${De(B0.pebbleMat.along[1])},${De(B0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${De(B0.frame.length)}/.06)) {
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
`;function Kc(e){return Zt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:vr()}},surface:Sr+rr+ki+`
uniform vec4 uLaneA[${$0.segments}]; uniform vec4 uLaneB[${$0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${$0.rectangles}]; uniform vec4 uRectB[${$0.rectangles}]; uniform vec4 uRectC[${$0.rectangles}];
uniform vec4 uMatA[${$0.mats}];
${mr}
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
  for (int i = 0; i < ${$0.segments}; i++) {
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
  for (int i = 0; i < ${$0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${De(je.ox)},${De(je.oz)})) < 0.01;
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
    kind=eva.x<${De(p0.ramp.end)} && eva.y>=${De(p0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${De(p0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${De(Po.miguelInset)};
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
    float pitch = upperEva ? ${De(p0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${De(Po.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${De(Po.aggregate)} : 0.115;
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
  for (int i = 0; i < ${$0.mats}; i++) {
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
  ${Uc}
  ${Oc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Zc(e="terracotta"){const o=E0.steps.map(({front:s,back:n,width:t,top:r})=>`vec4(${[s,n,t,r].map(De).join(",")})`);return Zt({key:e,surface:Sr+`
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
    vec2 d = wp.xz-vec2(${E0.origin.map(De).join(",")});
    vec2 along = vec2(${E0.along.map(De).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${De(E0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${De(E0.tile)}+.5);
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
}`})}function Jc(){return Zt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${De(je.ox)},${De(je.oz)});
  vec2 axis = vec2(${De(je.ax)},${De(je.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${De(B0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${De(B0.level.rampLength)},${De(Je-B0.level.rampAcross[0])});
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
}`})}function Qc(){return Zt({key:"roof",surface:`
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
}`})}function Ha(e=new Qe(.28,.14,.07),o="timber"){return Zt({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${De(He+Ro)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${De(He+Ro)};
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
    float bottom = ${De(He+Ro)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function t1(e,o){return Zt({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function e2(){return Zt({key:"glass",physical:!0,surface:`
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
}`})}function t2(){const e=Zt({key:"awning",surface:`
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
}`});return e.side=Bo,e}function Cn(e="leaves",o=.55){const s=Zt({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=Bo,s}function qa(e=new Qe(.2,.15,.11),o="bark"){return Zt({key:o,uniforms:{uBark:{value:e}},surface:`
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
}`})}function o2(){return Zt({key:"pot",surface:`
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
}`})}function Ca(e=null,o=new Qe(.78,.78,.74),s="ceramic"){return Zt({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function s2(){return Zt({key:"coping",surface:`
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
}`})}function a2(){return Zt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function n2(){return Zt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function r2(){return Zt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function i2({centre:e,depths:o,steps:s}){return Zt({key:"water",uniforms:{uBasin:{value:new xo(...e,...o)},uFlight:{value:s?new xo(...s.start,...s.forward):new xo},uBend:{value:new R(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function c2(){return Zt({key:"pooltile",physical:!0,surface:`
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
}`})}function N1(e=6){return Zt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function l2(){const e=Zt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Bo,e}function Ys(e,o){return Zt({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function h2(){return Zt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${De(je.ox)},${De(je.oz)});
  vec2 axis = vec2(${De(je.ax)},${De(je.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${De(fa.find(e=>e.side>0).bays[1])}
                          : ${De(fa.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${De(Je+.49)} : ${De(Je+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${De(He+Ro+.019)}) < .002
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
}`})}function f2(){return Zt({key:"soilmound",surface:`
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
}`})}function d2(e,o,s){const n=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),ln(o(n),Array.from({length:25},(c,l)=>{const u=-5.22+l*.052,m=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,m,u],[11.36,m,u],[11.36,2.69,u]]}));for(let c=0;c<12;c++){const l=-5.074+c*.079;s(r,11.51,11.55,l,l+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const c of[-5.66,-3.39]){s(n,11.65,11.78,c-.63,c+.63,4,5.92),s(r,11.63,11.66,c-.5,c+.5,4.1,5.72);for(let l=0;l<24;l++)s(r,11.592,11.633,c-.48,c+.48,4.11+l*.066,4.161+l*.066);s(n,11.55,11.79,c-.66,c+.66,5.73,5.85)}function a(c,l,u,m,p,v,b){const M=c-u/2,x=c+u/2,y=(A,P,z,D,B,J,ne)=>s(A,P,z,l+(v>0?D:-B),l+(v>0?B:-D),m+J,m+ne),S=b==="gate";S||y(e.glass,M,x,0,.035,0,p);for(const A of[M-.06,x])y(n,A,A+.06,-.012,S?.11:.122,-.04,p+.065);if(y(n,M-.09,x+.09,0,.11,p,p+.085),y(e.terracotta,M-.08,x+.08,0,.14,-.04,0),b==="grille"){for(let A=M;A<=x;A+=.106)y(t,A,A+.016,.118,.134,0,p);for(const A of[0,.19,p*.53,p-.18,p-.025])y(t,M,x,.104,.126,A,A+.024);for(const A of[M,x-.032])y(t,A,A+.032,.035,.14,0,p);y(r,c-.024,c+.024,.034,.06,0,p);return}const k=Math.ceil(u/.088);for(let A=0;A<k;A++){const P=M+A*u/k;y(A%5===1?e.timberBench:r,P,P+u/k-.003,.034,.063,.01,p)}for(const A of[M,c-.024,x-.048])y(r,A,A+.048,.06,.081,0,p);if(S){for(const A of[.01,p-.13])y(r,M,x,.064,.085,A,A+.112);y(e.brass,x-.14,x-.084,.064,.108,.89,1.04),y(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let A=.07;A<p-.06;A+=.06)y(r,M+.04,x-.04,.061,.09,A,A+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[c,l,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(c,l,u,1.58,1.55,1,"grille");for(const[c,l,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(c,l,u,4.19,1.56,1,"shutter");for(const[c,l]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(c,l,1.38,4.05,1.63,-1,"shutter");for(const[c,l,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(n,c,l,u-.22,u+.108,6.18,6.36),s(n,c,l,u-.16,u+.045,6.36,6.47);s(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const c of[11.87,12.91])s(r,c,c+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const c of[29.55,31.97]){const l=c<31;s(n,l?c-.03:32,l?29.68:32.18,-1.9,-1.635,.32,1.15),s(n,l?c:32,l?29.68:c+.17,-1.86,-1.67,1.15,3.2),s(n,c-.03,c+.2,-1.9,-1.64,1.57,1.606)}ln(o(n),Array.from({length:43},(c,l)=>{const u=Math.cos(Math.PI*(1-l/42)),m=30.845+1.155*u,p=3.12-.63*(1-Math.sqrt(1-u*u));return[[m,p,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,p,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(n,27.19,28,.832,.875,.42,.998);for(const c of[27.19,27.94])s(n,c,c+.06,.875,1.035,.42,.998);for(const[c,l]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(n,c,l,.947,1.08,.41,.91),s(n,c,l,.932,1.08,.91,.938);s(n,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const c of[31.86,32.056])for(const l of[-1.44,-1.226])s(t,c,c+.02,l,l+.02,2.58,2.89);const h=t1(new Qe(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=Bc();f.name="cast-lid";const i=o(f);for(let c=0;c<48;c++){let l=function(p,v){const b=29.99+Math.cos(p)*.192;return[b,S0(b)+v,-.63+Math.sin(p)*.192]};const u=c*Math.PI/24,m=(c+1)*Math.PI/24;for(const p of[1,-1]){const v=p>0?.004:-.01,b=[0,p,0],M=i.vertex([29.99,S0(29.99)+v,-.63],b,0,0),x=y=>i.vertex(l(y,v),b,.192*Math.cos(y),.192*Math.sin(y));i.tri(M,x(p>0?m:u),x(p>0?u:m))}i.quad(l(u,-.01),l(u,.004),l(m,.004),l(m,-.01))}for(const[c,l,u]of[[0,9.79,-1.06],[0,ha,1.06],[us[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=c;m<l;m+=.54){const p=Math.min(l,m+.54);s(n,m,p,u-.06,u+.06,.21,S0(m)+.114),s(n,m,p,u-.049,u+.049,S0(m)+.112,S0(m)+.124)}for(const c of[.45,26.08]){const l=S0(c);for(let u=0;u<57;u++)s(h,c-.055,c+.055,-1+u*.035,-.982+u*.035,l-.004,l+.007);for(const u of[c-.066,c+.055])s(h,u,u+.011,-1,1,l-.008,l+.008)}for(const[c,l,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=S0(c)+(c<4?.075:.007);s(h,c-u/2,c+u/2,l-u*.42,l+u*.42,m-.03,m),s(h,c-u*.46,c+u*.46,l-u*.38,l+u*.38,m,m+.004);for(let p=-5;p<=5;p++){const v=c+p*u*.075;s(h,v-.004,v+.004,l-u*.34,l+u*.34,m+.004,m+.006)}}for(const[c,l]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=S0(c),m=c===1.8?2.83:.61;if(s(e.ironGreen,c-.065,c+.065,l-.065,l+.065,u,u+m),s(e.lanternPane,c-.11,c+.11,l-.11,l+.11,u+m-.16,u+m+.042),s(t,c-.133,c+.133,l-.133,l+.133,u+m+.04,u+m+.086),m>1){for(let p=0;p<9;p++){const v=.18-.017*p;s(t,c-v,c+v,l-v,l+v,u+m+.086+p*.02,u+m+.106+p*.02)}s(e.steel,c-.16,c+.16,l-.02,l+.086,u+2.28,u+2.39)}}}const Pr=()=>Zt({key:"eva-pressed-clay",surface:zi+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${De(p0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${De(p0.face.porch)};
  bool tread=face==${De(p0.face.tread)};
  float approach=smoothstep(${De(p0.blendStart)},${De(p0.end)},uv.x);
  float pitch=(porch||tread)?${De(p0.porch.pitch)}:${De(p0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${De(p0.porch.halfJoint)}:mix(${De(p0.clay.halfJoint)},${De(p0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${De(p0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Ar=()=>Zt({key:"eva-lime",surface:`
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
}`}),Tr=()=>Zt({key:"eva-earth",surface:`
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
}`});function u2(e,o=1,s=!0){const n=new qo;n.name="W2",n.position.set(to.ox,0,to.oz),n.rotation.y=Math.atan2(-to.az,to.ax);const t=Pr(),r=Ar(),a=Tr(),h=new Map;function f(P){return h.has(P)||h.set(P,new Vt),h.get(P)}function i(P,z,D,B,J,ne,O){f(P).box(z,ne,B,D,O,J)}function c(P,z,D,B,J,ne=0,O=!1){const K=[z,...Ma.filter(me=>me>z&&me<D),D];function fe(me,ge){return[me,S0(me)+ne,ge+(O?Io(me):0)]}for(let me=1;me<K.length;me++){const ge=K[me-1],N=K[me];f(P).quadUV(fe(ge,B),fe(ge,J),fe(N,J),fe(N,B),[ge,B],[ge,J],[N,J],[N,B])}}let l=0;for(const P of p0.drains)c(t,l,P-p0.drainHalfWidth,-1,1),c(e.ironBlack,P-p0.drainHalfWidth,P+p0.drainHalfWidth,-1,1),l=P+p0.drainHalfWidth;c(t,l,J0,-1,1,0,!0);const u=P=>{const[z,D]=ft(to,...X(Go,p0.ramp.end,-P));return[z,.5,D]};f(t).quadUV([J0,S0(J0),Io(J0)-1],[J0,S0(J0),Io(J0)+1],u(1.05),u(-1.05),[J0,-1],[J0,1],[J0+p0.gate-p0.ramp.end,1.05],[J0+p0.gate-p0.ramp.end,-1.05]),c(e.lawn,0,9.9,-6,-1,.07);for(const[P,z,D]of[[0,ha,3.6],[us[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])c(a,P,z,1,D,.06);for(const[P,z,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){c(t,P,z,1,D);for(const B of[P-.11,z])i(r,B,B+.11,1.1,D,.25,S0(B)+.115)}c(t,20.78,23.61,-1.5,-1),c(t,11.45,16.3,-1.82,-1),c(t,9.9,11.45,-5.15,-1),i(r,9.79,9.9,-6,-1,.26,S0(9.9)+.12),c(a,9.9,11.45,-6,-5.15,.06),i(r,9.9,11.45,-5.25,-5.15,.26,.918),c(t,24.24,29.5,1,1.24),i(r,24.32,28.55,1.21,3.24,.3,.67);function m(P,z,D,B,J=2){i(r,P,z,D,B,0,S0((P+z)/2)+J)}m(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])m(P,P+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),i(e.timber,6.025,6.975,3.58,3.67,.73,2.69),i(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),i(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),i(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),i(r,11.92,12.94,-3.52,-1.8,2.91,6.45),i(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),i(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,z]of[[16.3,20.78],[23.61,29.54]]){i(e.painted,P,z,-1.5,-1,0,S0(P)+.29);const B=S0(P)+.29;i(a,P+.066,z-.066,-1.5+.01,-1.078,B,B+.022),i(r,P,z,-1.078,-.992,B,B+.067);for(const J of[P,z-.066])i(r,J,J+.066,-1.5,-1.078,B,B+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),i(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(P,z,D,B,J,ne,O=p0.face.tread){const K=f(e.terracotta),fe=[[P,ne,D],[P,ne,B],[z,ne,B],[z,ne,D]],me=fe.map(([N,,ie])=>[N,J,ie]);K.quad(me[3],me[2],me[1],me[0]);for(let N=0;N<4;N++){const ie=(N+1)%4;K.quad(me[N],me[ie],fe[ie],fe[N])}const ge=f(t);ge.seed=O,ge.quadUV([P,ne,D],[P,ne,B],[z,ne,B],[z,ne,D],[P,D],[P,B],[z,B],[z,D]),ge.seed=p0.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,p0.face.porch),i(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),i(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,z)=>[P,S0(P)+z,Io(P)-1],b=(P,z)=>[[30.82,z,-1.8],v(30.82,P),v(32,P),[32,z,-1.8]];No(f(e.painted),b(0,.805),0,.32);const M=$c();M.name="porch-mat",No(f(M),b(.015,.82),.015);for(const[P,z,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const B=(ne,O)=>[ne,S0(ne),O],J=ne=>Io(ne)-1;f(t).quadUV(B(P,D),B(P,J(P)),B(z,J(z)),B(z,D),[P,D-Io(P)],[P,-1],[z,-1],[z,D-Io(z)])}function x(P,z,D,B,J,ne){const O=(K,fe)=>[K,S0(K)+J,fe];No(f(ne),[O(P,B),O(P,Io(P)-1-D),O(z,Io(z)-1-D),O(z,B)],0,.25)}const y=34.18,S=(P,z)=>[P,S0(P)+.19,z];x(32.08,y-.08,0,-2.27,.17,r),No(f(a),[S(32.08,-2.27),S(32.08,Io(32.08)-1.081),S(y-.08,Io(y-.08)-1.081),S(y-.08,-2.27)],.02);for(const P of[32,y-.08])x(P,P+.08,0,-2.27,.24,r);const k=(P,z)=>[P,S0(P)+.24,Io(P)-1-z];No(f(r),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),x(y,J0,0,-1.96,.17,r),m(34.18,J0,-2.32,-1.91,2.27);const A=J0-32.94;f(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),c(t,29.5,J0,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),i(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ln(f(e.painted),Array.from({length:31},(P,z)=>{const D=24.82+z*.047,B=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,B,.98],[D,B,1.32],[D,2.66,1.32]]}));for(const P of[24.9,26.02])i(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,z]of[[24.24,24.9],[26.13,28.42]])i(r,P,z,1.006,1.262,2.61,2.716);i(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),i(r,28.65,29.84,1.04,3.42,3.01,6.26),i(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),i(e.painted,28.65,29.84,.93,1.96,.45,.71),i(e.painted,28.65,29.84,1.22,1.96,.71,.87),i(r,28.42,28.65,1.04,3.43,.42,6.26),i(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),i(r,32.04,32.94,.46,3.42,2.7,6.26),i(e.terracotta,32.04,32.94,.43,.66,.4,.57),i(r,31.91,32.04,.46,1.02,.31,6.26),i(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),d2(e,f,i),s&&Mr(f,e,o);for(const[P,z]of h){const D=new $t(z.build(),P);D.name=P===t?"W2-clay":P===r?"W2-lime":P===a?"W2-earth":"W2-"+(Object.keys(e).find(B=>e[B]===P)??(P.name||"leaves")),D.castShadow=D.receiveShadow=!0,n.add(D)}return n}function p2(e,o){const s=new qo;s.name="W2-planting",s.position.set(to.ox,0,to.oz),s.rotation.y=Math.atan2(-to.az,to.ax);const n=new Map;Mr(a=>(n.has(a)||n.set(a,new Vt),n.get(a)),e,o);const t=new Set(Object.values(e)),r=Array.from(n,([a,h])=>{const f=new $t(h.build(),a);return f.name="W2-"+(Object.keys(e).find(i=>e[i]===a)??"leaves"),f.castShadow=f.receiveShadow=!0,s.add(f),f});return n.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const a of r)a.geometry.dispose(),t.has(a.material)||a.material.dispose()},s}function jn(e,o,s,n,t,r=t*.86){const[a,h]=X(o,s,n);return{id:e,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:Oa,across:Ya}=B0.pebbleMat,Ir={id:"B0",lanes:Fo,rectangles:vo,mats:[jn("walkway",je,(Oa[0]+Oa[1])/2,(Ya[0]+Ya[1])/2,(Oa[1]-Oa[0])/2,(Ya[1]-Ya[0])/2),jn("inner",N0,4.85,0,.76),jn("miguel",K0,4.9,0,.8)]};function Wn(e){return{value:new xo(e.ox,e.oz,e.ax,e.az)}}function m2(e){const o=hc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Wn(Go),uSouth:Wn(eo),uGateway:Wn(Nt),uDeck:{value:new xo(Bt.x0,Bt.x1,Bt.z0,Bt.z1)}}}function Ws(e,o){const s=e.map(t=>t[0]),n=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Er(e){return Ws(e.flatMap(({x0:o,x1:s,z0:n,z1:t})=>[[o,n],[s,t]]),0)}const vs={cervantes:d1(0),west:bo(2,0),eva:es(0),east:es(J0),south:fs(0,0),alberto:bo(oa,0)},$s=[{id:"B0",bounds:za,joins:["cervantes","east","south","alberto"],surface:Ir},{id:"E1",bounds:Ws([vs.alberto,bo(wn,0)],6),joins:["alberto"]},{id:"W1",bounds:Ws([vs.west,vs.cervantes,bo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ws([Vs(-2,-2),Vs(-2,10.5),Vs(53,-2),Vs(53,10.5),vs.west,vs.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ws([vs.eva,vs.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ws(ra.flatMap(({a:e,b:o,l:s,r:n,t,s:r})=>[fs(e,s),fs(e,t),fs(o,n),fs(o,r)]),4),joins:["south"]}],Sa=Er($s.map(e=>e.bounds)),v2={x0:-245,x1:-75,z0:-35,z1:135},Dr=Er([v2,Ni,Ws([[Sa.x0,Sa.z0],[Sa.x1,Sa.z1]],12)]),g2=$s.flatMap(e=>e.surface?[e.surface]:[]);function w2(e,o,s){const n=[{id:"W1",build:()=>Ac(o,s)},{id:"W2",build:()=>p2(o,s)}],t=new Set($s.map(a=>a.id));if(t.size!==$s.length)throw Error("Duplicate section ID");for(const[a,[h,f]]of Object.entries(vs)){const i=$s.filter(c=>c.joins.includes(a));if(i.length!==2||i.some(({bounds:c})=>h<c.x0||h>c.x1||f<c.z0||f>c.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:h})=>{if(!t.delete(a))throw Error("Unknown or duplicate garden "+a);const f=$s.find(u=>u.id===a).bounds;let i;function c(){i==null||i.userData.dispose(),i=void 0}function l(u,m,p){const v=Math.hypot(Math.max(0,f.x0-u,u-f.x1),Math.max(0,f.z0-m,m-f.z1));if(!i&&v<=26)i=h(),e.add(i),i.updateWorldMatrix(!0,!0);else if(i&&v>(p?26:32))c();else return!1;return!0}return{update:l,release:c}});return{update(a,h,f=!1){let i=!1;for(const c of r)c.update(a,h,f)&&(i=!0);return i},dispose(){for(const a of r)a.release()}}}function x2(){const e=y1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;y1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function b2(e,o,s,n){const t=n??Sa,r=n??Dr,a=new R((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(h),f.lookAt(a),f.updateMatrixWorld(!0);const i=f.matrixWorldInverse.copy(f.matrixWorld).invert(),c=n?[n]:$s.map(D=>D.bounds);let l=1/0,u=-1/0,m=1/0,p=-1/0;const v=new R;for(const D of c)for(const B of[D.x0-3,D.x1+3])for(const J of[D.z0-3,D.z1+3])for(const ne of[n?-4:-.5,8])v.set(B,ne,J).applyMatrix4(i),l=Math.min(l,v.x),u=Math.max(u,v.x),m=Math.min(m,v.y),p=Math.max(p,v.y);let b=1/0,M=-1/0;for(const D of[r.x0,r.x1])for(const B of[r.z0,r.z1])for(const J of[n?-4:-1,14])v.set(D,J,B).applyMatrix4(i),b=Math.min(b,-v.z),M=Math.max(M,-v.z);f.left=l,f.right=u,f.bottom=m,f.top=p,f.near=Math.max(.5,b-5),f.far=M+5,f.updateProjectionMatrix();const x=u-l,y=p-m,S=s/Math.max(x,y),k=Math.min(s,Math.max(256,Math.ceil(x*S/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(y*S/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=f.far-f.near,z=Math.max(x,y)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=z*2.6,e.shadow.radius=1,Lt.uPcss.value.set(P,z,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:z}}const V1="villacana-pilot-settings-v2";class $1{constructor(o={}){Re(this,"value");Re(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(V1)??"{}")}catch{}this.value={...E1,...s,...o},this.value.quality in Ns||(this.value.quality=E1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(V1,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function y2(){const{scene:e}=await new $r().loadAsync(ii("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(ks.x,ks.soil-.012,ks.z),e.rotation.y=ks.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof $t))return;const s=o.material,n=s.name==="banana-leaf";o.material=Zt({key:s.name,params:{side:Bo,map:s.map,alphaTest:s.alphaTest},translucency:n,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Pa=29.04,hn=[1.3,2.2,4.7,5.6,6.5,7.4];function M2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(n,t,r,a)=>{const h=Math.max(n-e,0,e-t),f=Math.max(r-o,0,o-a);return h*h+f*f<.2*.2};if(e<-.1){const n=o<0?-1:1;return s(-.916,-.885,n*.729-.016,n*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const n of hn)if(s(n-.4,n+.4,.79,1.36))return!0;return!1}function z2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<Je-.326||s>Je+.53)return!1;const n=(r,a,h,f)=>{const i=Math.max(r-e,0,e-a),c=Math.max(h-s,0,s-f);return i*i+c*c<.2*.2},t=Je+.3;return o<0?n(-.33,.048,Je-.126,t+.028)||n(-.36,-.28,Je-.05,t):n(-.317,.043,Je-.123,t+.026)||n(-.329,-.317,1.622,t+.026)||n(-.332,.036,Je-.097,t+.022)||n(-.344,-.332,1.622,t+.022)}const Bs=x0(ao.lane.to,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Gr=.0101,Uo=.742,k2=(e,o)=>X(Bs,-e+Gr*o,o);function S2(e,o){if(Math.abs(e-Bs.ox)>2.1||Math.abs(o-Bs.oz)>2.1)return!1;const[s,n]=ft(Bs,e,o),t=-s+Gr*n;return Math.abs(n)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(n)>.705}function P2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=i=>{const c=-.544+i,l=[X(Nt,c,1.6-i)];for(let u=0;u<=32;u++){const m=u*Math.PI/32;l.push(X(Nt,-3.6-i*Math.sin(m),1.6-i*Math.cos(m)))}return l.push(X(Nt,c,1.6+i)),l},a=e.painted,h=t.map(([i])=>r(i));a.horizontal(h[0],t[0][1],!1);const f=(i,c)=>{const[l,u]=h[i][c];return[l,t[i][1],u]};for(let i=0;i<h[0].length;i++){const c=(i+1)%h[0].length;for(let l=1;l<t.length;l++)a.quad(f(l-1,i),f(l-1,c),f(l,c),f(l,i))}e.coir.horizontal(h[h.length-1],t[t.length-1][1])}function A2(e){const o=(s,n,t,r)=>{const a=r.map(([h,f])=>k2(h,n*f));n<0&&a.reverse(),s.horizontal(a,t);for(let h=0;h<a.length;h++){const[f,i]=a[h],[c,l]=a[(h+1)%a.length];s.quad([f,-.012,i],[c,-.012,l],[c,t,l],[f,t,i])}};for(const s of[1,-1]){const n=s>0,t=n?5.91:1.67,r=n?7.34:1.81,a=Uo,h=.886,f=h-.006,i=e.painted.seed;e.painted.seed=n?2800:2197,o(e.painted,s,n?.5:.208,[[a,a],[t,a],[t,h],[h,h],[h,r],[a,r]]),e.painted.seed=i,n?o(e.coir,s,.385,[[f,f],[t,f],[t,2.09],[1.93,2.09],[1.93,r],[f,r]]):o(e.coir,s,.138,[[f,f],[t,f],[t,r],[f,r]])}}function T2(e){const[,o,s]=Fo.find(h=>h.id==="cervantes").pts,n=x0(o,[s[0]-o[0],s[1]-o[1]]),t=(h,f,i,c,l,u,m)=>{const[p,v,b,M]=h0(n,f,i,-l,-c),x=([y,S],k)=>[y,k,S];h.quad(x(M,u),x(b,u),x(b,m),x(M,m)),h.quad(x(v,u),x(p,u),x(p,m),x(v,m)),h.horizontal([p,v,b,M],m)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),co(e.painted,n,1.85,.91,5.99,-1.9,-1.87),co(e.painted,n,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=X(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function I2(e){const o=new Vt,s=(r,a,h,f,i,c)=>{const[l,u]=X(Bs,-(r+a)/2,(h+f)/2);o.obox(l,u,Bs.ax,Bs.az,a-r,f-h,i,c)};o.seed=-1,s(.768,1.205,-Uo,Uo,-.006,.0015),o.seed=0,s(.9,1.06,-Uo,Uo,.0015,.003),o.seed=1,s(.9,.914,-Uo,Uo,.003,.006),s(1.046,1.06,-Uo,Uo,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;s(.914,1.046,Math.max(-Uo,a-.008),Math.min(Uo,a+.008),.003,.006)}const n=Zt({key:"elena-corner-drain",surface:`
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
}`}),t=new $t(o.build(),n);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function co(e,o,s,n,t,r,a){e.horizontal(h0(o,n,t,r,a),s,!1)}function E2(e){const{from:o,to:s}=ao.lane,n=x0(o,[s[0]-o[0],s[1]-o[1]]),t=(S,k,A,P,z,D,B)=>{const[J,ne]=X(n,(k+A)/2,(P+z)/2);S.obox(J,ne,n.ax,n.az,A-k,z-P,D,B)},r=(S,k,A,[P,z,D,B],[J,ne,O,K])=>{t(S,P,z,D,B,k,A),P<J&&co(S,n,k,P,J,D,B),ne<z&&co(S,n,k,ne,z,D,B),D<O&&co(S,n,k,J,ne,D,O),K<B&&co(S,n,k,J,ne,K,B)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:f}=ao.gardenWindow,i=-1.5-f/2,c=-1.5+f/2,l=a+h;t(e.timberDark,19.675,19.715,i,c,a,l);for(let S=0;S<24;S++){const k=a+S*h/24;t(e.timberDark,19.713,19.73,i+.025,c-.025,k,k+h/24-.007),S>0&&co(e.timberDark,n,k,19.715,19.73,i+.025,c-.025)}t(e.painted,19.66,19.84,i-.045,c+.045,a-.075,a-.021),co(e.painted,n,a-.075,19.68,19.84,i-.045,c+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,i-.053,c+.053],[19.66,19.84,i-.045,c+.045]);for(let S=0;S<=6;S++){const k=i+.02+S*(f-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,a,l)}for(const S of[a+.05,l-.055]){t(e.ironG,19.798,19.822,i,c,S,S+.023);for(const k of[i+.02,c-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,S,S+.023)}const u=X(n,18.55,1.16),m=X(n,19.55,.819),p=m[0]-u[0],v=m[1]-u[1],b=Math.hypot(p,v);e.painted.obox((u[0]+m[0])/2,(u[1]+m[1])/2,p/b,v/b,b,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(fe,me,ge)=>{const[N,ie]=X(n,19.952+fe,me);return[N,ge,ie]},z=(fe,me,ge,N,ie,pe)=>{t(A,19.952+fe,19.952+me,ge,N,ie,pe),co(A,n,ie,19.952+fe,19.952+me,ge,N)};z(.002,.045,1.253,1.349,1.807,2.035),z(-.014,.014,.913,1.318,1.973,1.993);const D=(fe,me,ge)=>{for(let N=0;N<me.length;N++){const ie=(N+1)%me.length;fe.quad(me[N],me[ie],ge[ie],ge[N])}},B=new Us([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([fe,me])=>new R(0,me,fe))),J=fe=>{const me=B.getPoint(fe),ge=B.getTangent(fe),N=(ie,pe)=>P(ie,me.z-pe*ge.y,me.y+pe*ge.z);return[N(-.006,-.005),N(.006,-.005),N(.006,.005),N(-.006,.005)]};let ne=J(0);A.quad(ne[3],ne[2],ne[1],ne[0]);for(let fe=1;fe<=54;fe++){const me=J(fe/54);D(A,ne,me),ne=me}A.quad(ne[0],ne[1],ne[2],ne[3]);const O=(fe,me,ge=0,N=.954)=>[P(ge+fe,N+fe,me),P(ge+fe,N-fe,me),P(ge-fe,N-fe,me),P(ge-fe,N+fe,me)];z(-.074,.074,.954-.074,.954+.074,2.054,2.072),D(e.ceramic,O(.063,2.07),O(.107,2.304));for(const fe of[-1,1])for(const me of[-1,1])D(A,O(.007,2.069,.062*fe,.954+.062*me),O(.007,2.305,.106*fe,.954+.106*me));z(-.118,.118,.954-.118,.954+.118,2.302,2.315),z(-.128,.128,.954-.128,.954+.128,2.314,2.329),D(A,O(.114,2.327),O(.077,2.418)),z(-.079,.079,.954-.079,.954+.079,2.416,2.423);const K=fe=>{const me=([N,ie])=>Array.from({length:10},(pe,qe)=>{const Oe=qe*Math.PI/5;return P(N*Math.cos(Oe),.954-N*Math.sin(Oe),ie)});let ge=me(fe[0]);for(const N of fe.slice(1)){const ie=me(N);D(A,ge,ie),ge=ie}A.horizontal(ge.map(([N,,ie])=>[N,ie]),ge[0][1])};K([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),K([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((u[0]+m[0])/2+.15*n.cx,(u[1]+m[1])/2+.15*n.cz,p/b,v/b,b,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const M=Pa,x=(S,k,A,P,z,D,B)=>t(S,M+k,M+A,P,z,D,B);x(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),x(e.painted,-.565,.565,1.925,2.04,.34,1.82),x(e.painted,-.63,.63,1.57,2.02,.055,.37),co(e.painted,n,.055,M-.63,M+.63,1.57,2.02),co(e.terra,n,.37,M-.657,M-.63,1.546,2.02),co(e.terra,n,.37,M+.63,M+.657,1.546,2.02),co(e.terra,n,.37,M-.63,M+.63,1.546,1.57),x(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[M-.564,M+.564,1.858,1.925],[M-.563,M+.563,1.882,1.925]);for(const S of[-.474,.438])x(e.painted,S,S+.036,1.822,1.929,1.403,2.486);x(e.painted,-.438,.438,1.823,1.927,2.429,2.487),co(e.painted,n,2.429,M-.438,M+.438,1.823,1.925),co(e.terra,n,1.365,M-.475,M+.475,1.805,1.925),co(e.stucco,n,1.81,M-.565,M+.565,2.04,2.415),r(e.painted,2.485,2.585,[M-.6,M+.6,1.79,2.41],[M-.565,M+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){x(e.ironG,-.557,.557,1.606,1.629,S,S+.018),co(e.ironG,n,S,M-.557,M+.557,1.606,1.629);for(const k of[-.548,.548])x(e.ironG,k-.01,k+.01,1.615,1.932,S,S+.018),co(e.ironG,n,S,M+k-.01,M+k+.01,1.629,1.925)}const y=(S,k,A)=>{const[P,z]=X(n,M+S,k);return[P,A,z]};for(let S=0;S<11;S++){const k=(S-5)*.109,A=S%2===1,P=(B,J)=>{const ne=A?20:1,O=(K,fe)=>{const me=Math.PI*(4*K/ne+fe/2+.25);return y(k+.013*Math.cos(me),1.608+.013*Math.sin(me),B+(J-B)*K/ne)};for(let K=0;K<ne;K++)for(let fe=0;fe<4;fe++)e.ironG.quad(O(K,fe),O(K+1,fe),O(K+1,fe+1),O(K,fe+1))},z=.013*Math.SQRT1_2;if(e.ironG.horizontal(h0(n,M+k-z,M+k+z,1.608-z,1.608+z),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const D=(B,J,ne)=>{const O=Math.PI*B/8;return y(k+(.045+J)*Math.cos(O),ne,1.59+(.069+J)*Math.sin(O))};for(let B=0;B<16;B++){for(const J of[1.598,1.618]){const ne=J===1.618?B:B+1,O=2*B+1-ne;e.ironG.quad(D(ne,.008,J),D(O,.008,J),D(O,-.008,J),D(ne,-.008,J))}for(const J of[-.008,.008]){const ne=J<0?B:B+1,O=2*B+1-ne;e.ironG.quad(D(ne,J,1.618),D(O,J,1.618),D(O,J,1.598),D(ne,J,1.598))}}}P2(e),A2(e),T2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function D2(e,o){const s=new Vt,n=(a,h,f,i,c,l)=>{const[u,m]=X(o,Pa+a,(f+i)/2);s.obox(u,m,o.ax,o.az,h,i-f,c,l)};s.seed=-3,n(0,1.314,1.546,2.02,.37,.405),s.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){s.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const f=Pa+a;h>1.404&&co(s,o,h,f-.172,f+.172,1.852,1.896)}for(let h=0;h<22;h++){s.seed=1+h+(a>0?22:0);const f=1.456+.039*h+(h>=11?.052:0),i=(l,u,m)=>{const[p,v]=X(o,Pa+a+l*.174,1.852+u);return[p,f+m,v]},c=(l,u,m,p)=>s.quad(i(1,l,u),i(-1,l,u),i(-1,m,p),i(1,m,p));c(0,0,0,.007),c(0,.007,.003,.0115),c(.003,.0115,.048,.034),c(.048,.024,0,0)}}const t=Zt({key:"elena-grille-shutter",surface:`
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
}`}),r=new $t(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function G2(e,o){const{from:s,to:n}=ao.lane,t=x0(s,[n[0]-s[0],n[1]-s[1]]);D2(e,t),I2(e);const r=(k,A,P)=>{const[z,D]=X(t,k,A);return new R(z,P,D)},a=Ae(2461),h=new Vt,f=[],i=[],c=new R(0,1,0),l=(k,A,P,z)=>{const D=A.clone().sub(k).normalize(),B=new R(-t.cx,0,-t.cz).cross(D).normalize(),J=D.clone().cross(B),ne=(fe,me,ge)=>{const N=ge*Math.PI/3;return fe.clone().addScaledVector(B,me*Math.cos(N)).addScaledVector(J,me*Math.sin(N)).toArray()},O=k.clone().addScaledVector(D,-P*.55),K=A.clone().addScaledVector(D,z*.55);for(let fe=0;fe<6;fe++)h.quad(ne(O,P,fe),ne(O,P,fe+1),ne(K,z,fe+1),ne(K,z,fe))},u=(k,A,P=!1)=>{l(k,A,.007,.002);for(let z=0;z<9;z++){const D=k.clone().lerp(A,.2+.1*z),B=z*2.4+a()*.5,J=new R(Math.cos(B),a()-(P?.87:.53),Math.sin(B)).normalize(),ne=new cs().setFromUnitVectors(c,J);ne.multiply(new cs().setFromAxisAngle(c,a()*Math.PI));const O=P?.072+.057*a():.061+.047*a();f.push(new U0().compose(D,ne,new R(O,O,O))),i.push((P?new Qe(.046,.064,.031):new Qe(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},m=(k,A,P)=>{const z=new Us(k),D=6*(k.length-1),B=z.getPoints(D),J=new R(-t.cx,0,-t.cz),ne=B.map((O,K)=>{const fe=z.getTangent(K/D),me=J.clone().cross(fe).normalize(),ge=fe.clone().cross(me),N=jt.lerp(A,P,K/D)*(1+.06*Math.cos(1.2*K));return Array.from({length:10},(ie,pe)=>{const qe=pe*Math.PI/5+.016*K,Oe=N*(1+.09*Math.cos(3*qe+.13*K));return O.clone().addScaledVector(me,Oe*Math.cos(qe)).addScaledVector(ge,Oe*Math.sin(qe)).toArray()})});for(let O=1;O<ne.length;O++){const K=ne[O-1],fe=ne[O];for(let me=0;me<10;me++)h.quad(K[me],K[(me+1)%10],fe[(me+1)%10],fe[me])}for(const O of[0,D]){const K=z.getTangent(O/D).multiplyScalar(O?1:-1).toArray(),fe=h.vertex(B[O].toArray(),K,0,0),me=ne[O].map(ge=>h.vertex(ge,K,ge[0],ge[2]));for(let ge=0;ge<10;ge++){const N=(ge+1)%10;h.tri(fe,me[O?ge:N],me[O?N:ge])}}return B},p=r(28.264,1.861,.961),v=m([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),p,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),b=[m([p,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),m([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),m([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),m([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],M=(k,A)=>{const P=k.clone().add(A),[z,D]=ft(t,P.x,P.z);u(k,r(Math.min(z,28.31-.035*Math.sin(7*P.y)**2),Math.min(D,1.759),P.y),!0)};for(const k of b)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],z=new R((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);M(P,z.addScaledVector(new R(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),z=r(A,P,.15),D=r(A,P,.35+a()*.09);l(z,D,.016,.011);for(let B=0;B<11;B++){const J=B*2.4+a()*.3,ne=r(A+.105*Math.cos(J),P+.15*Math.sin(J),.43+a()*.21);u(z.clone().lerp(D,.35+.065*B),ne)}}for(const k of[v[13],v[16],v[36],v[47],b[0][16],b[0][21],b[0][24],b[1][12],b[2][14],b[2][22],b[3][14],b[4][10]])for(const A of[-.085,.093])M(k,new R(.17*(a()-.5),.24*a()-.113,A));const x=new _o;x.setAttribute("position",new D0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new D0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const y=new h1(x,o.leaves,f.length);f.forEach((k,A)=>{y.setMatrixAt(A,k),y.setColorAt(A,i[A])});const S=new $t(h.build(),qa(new Qe(.2,.15,.11),"elena-fork-bark"));S.name="elena-grille-cane",y.name="elena-grille-leaves";for(const k of[S,y])k.castShadow=k.receiveShadow=!0,e.add(k)}function _2(e,o){const s=Ae(2446),n=o(e.bark),t=o(Zt({key:"e1-garden",params:{side:Bo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=m1(s,.65,(u,m,p,v,b)=>_0(n,u,m,p,v,b),(u,m,p,v,b,M,x)=>{const y=new R(-Math.sin(m),0,Math.cos(m)).multiplyScalar(v*.5),S=u.clone().add(new R(Math.cos(m)*p,b-M,Math.sin(m)*p)),k=u.clone().lerp(S,.48);k.y+=M*.26,t.seed=x,t.quad(lo(u),lo(k.clone().add(y)),lo(S),lo(k.sub(y)))}),{pollardedTree:a,floweringShrub:h,lantern:f}=z1.furtherNorthLawn,i=Et(a.s,a.o,r0+1.78);_0(n,Et(a.s,a.o,r0),i,.21,.16,9);for(let u=0;u<7;u++){const m=Et(a.s+.48*Math.cos(u*2.4),a.o+.46*Math.sin(u*2.4),r0+2.25+s()*.44);_0(n,i,m,.11,.064,8),r.shrub(m,u,.42,.21)}r.shrub(Et(h.s,h.o,r0),h.s,h.height,h.radius,1.2);for(const u of[-1,1])r.climber(Et(104.2+u*.83,-4.35,r0),Et(104.2+u*.76,-4.38,1.43),Et(104.2+u*1.63,-4.39,1.83),1.25);const c=o(e.ironGreen);_0(c,Et(f.s,f.o,r0),Et(f.s,f.o,f.height+r0),.048,.033,10),_0(c,Et(f.s,f.o,f.height+r0),Et(f.s,f.o,f.height+r0+.08),.09,.2,8),_0(o(e.ceramicWhite),Et(f.s,f.o,f.height+r0+.08),Et(f.s,f.o,f.height+r0+.35),.15,.21,8),_0(c,Et(f.s,f.o,f.height+r0+.35),Et(f.s,f.o,f.height+r0+.55),.26,.017,8);const l=o(e.timberGreen);for(const u of z1.candelabraCacti.items){const m=Et(u.s,u.o,.88);_0(n,Et(u.s,u.o,-.36),m,u.trunkRadius,u.trunkRadius*.68,9);for(let p=0;p<22;p++){const v=p*2.4,b=(.12+.32*s())*u.spread,M=u.s+Math.cos(v)*b,x=u.o+Math.sin(v)*b*.68,y=Et(M,x,1.5+s()*.61),S=Et(M,x,u.height-.9*s());_0(l,m,y,.105,.086,6),_0(l,y,S,.091,.045,6);const k=Et(M+.19*Math.cos(v),x+.19*Math.sin(v),y.y+.35);_0(l,y,k,.071,.056,6),_0(l,k,Et(M+.19*Math.cos(v),x+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return r}const q2=()=>Zt({key:"e1-clay",surface:rr+`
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
}`});function C2(e,o){const s=new qo;s.name="E1";const n=new Map;function t(p){return n.has(p)||n.set(p,new Vt),n.get(p)}function r(p,v,b){const[M,x]=bo(p,v);return[M,b,x]}function a(p,v,b,M,x,y,S,k=S){No(t(p),[r(v,M,S),r(v,x,S),r(b,x,k),r(b,M,k)],0,y)}const h=t(o),f=[[oa,0],[oa+.5,-.012],[90.8,-.012],[93.1,r0-.014],[128,r0-.014],[130,0]];for(let p=1;p<f.length;p++){const[v,b]=f[p-1],[M,x]=f[p];h.quad(r(v,-6,0),r(v,-5,b),r(M,-5,x),r(M,-6,0)),h.quad(r(v,-5,b),r(v,2,b),r(M,2,x),r(M,-5,x)),h.quad(r(v,2,b),r(v,3,0),r(M,3,0),r(M,2,x))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const i=q2();a(i,oa,ba,-.95,.95,-.4,0),a(i,ba,Aa,ya,.95,-.4,0,r0);for(const[p,v]of[ba,js[1],js[0]].entries()){const b=[js[1],js[0],Aa][p],M=Js((v+b)/2,-.4);a(e.stucco,v,b,-.95,ya,-.4,M-.032);const x=p===2?b:b-.085;a(i,v,x,-.95,ya,M-.032,M),x<b&&a(e.junctionStone,x,b,-.95,ya,M-.032,M)}a(i,Aa,96.6,-.95,.95,-.4,r0),a(i,94.6,96.6,-2,-.95,-.4,r0),a(i,96.6,128,-.95,.95,-.4,r0),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,r0);const c=Sn.gardenWall;a(e.stucco,...Xs(c.s),-4.76,-4.54,-.4,r0+c.heightStart,r0+c.heightEnd),a(e.stucco,...Xs(c.s),-4.23,-4.07,-.4,r0+.15,r0+.38),a(e.stucco,oa,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Js(93,.6));for(const p of[83.5,90]){a(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(e.timber,p-.45+v*.114,p-.344+v*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const v=c.door.s-.575+p*.048,b=M=>Math.sqrt(Math.max(0,M*M-(v+.024-c.door.s)**2));a(e.painted,v,v+.048,-4.55,-4.46,r0,r0+1.58+b(.58)),Math.abs(v+.024-c.door.s)<.46&&a(e.timberDark,v,v+.047,-4.47,-4.44,r0,r0+1.49+b(.46))}const l=_2(e,t);for(const p of J1.planters){const[v,b]=p.s;if(v<71||b>wn)continue;const[M,x]=[...p.o].sort((k,A)=>k-A),y=k=>Math.max(Js(k,M),Js(k,x),Js(k,.5))+p.height,S=[v,ba,...js.slice().reverse(),b].filter(k=>k>=v&&k<=b);for(let k=1;k<S.length;k++){const A=S[k-1],P=S[k];a(e.painted,A,P,M,x,-.4,y(A),y(P));const z=Math.min(.055,(x-M)*.2);a(e.soil,A+.025,P-.025,M+z,x-z,-.38,y(A)+.006,y(P)+.006);const D=p.height>.3||p.id==="cervantes-alberto-corner-bed";D&&p.coping!=="brick"&&a(e.foliageCore,A+.008,P-.008,M+.074,x-.074,Math.min(y(A),y(P)),y(A)+.89,y(P)+.89);const B=Math.ceil((P-A)/.5);for(let J=0;J<B;J++){const ne=(J+.5)/B,O=A+(P-A)*ne,K=Et(O,(M+x)/2,y(A)*(1-ne)+y(P)*ne);l.shrub(K,O,p.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(x-M)*.4),D?0:1.25)}}p.coping==="brick"&&a(e.terracotta,v,b,M-.015,M+.135,y(v),y(v)+.038)}const u=Sn.seatPillar;a(e.stucco,...Xs(u.s),-1.8,-.95,-.4,r0+u.seatHeight),a(e.stucco,...Xs(u.s),-1.8,-1.37,r0+u.seatHeight,r0+u.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,r0+u.pillarHeight,r0+u.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,r0+.54,r0+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,r0+.57,r0+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,r0+1.15,r0+1.36);const m=Sn.brickSteps;for(let p=0;p<m.risers;p++){const v=-.95-p*.28,b=r0+m.totalRise*(p+1)/m.risers;a(e.painted,...Xs(m.s),v-.28,v,-.4,b-.036);for(let M=0;M<6;M++){const x=m.s[0]+M*.126;a(e.terracotta,x,x+.124,v-.28,v+.015,b-.036,b)}}a(e.terracotta,...Xs(m.s),-2.18,-1.79,-.4,r0+m.totalRise);for(const[p,v]of n){const b=new $t(v.build(),p);b.receiveShadow=!0,b.castShadow=p!==o,b.name="E1-"+p.name,s.add(b)}return s}function Xs(e){return[e[0],e[1]]}function j2({x0:e,x1:o,z0:s,z1:n}){const t=new Jo([[e,-n],[e,-s],[o,-s],[o,-n]].map(([r,a])=>new H0(r,a)));return t.holes.push(new or([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[h,f]=bo(r,a);return new H0(h,-f)}))),new ci(t).rotateX(-Math.PI/2)}function W2(e){const o=new qo;o.name="D2";const s=Zt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function t(x){return n.has(x)||n.set(x,new Vt),n.get(x)}function r(x,y,S=bs(x)){const[k,A]=Vs(x,y);return[k,S,A]}const a=[[-70,2],[-2,2],[...xs(...bo(2,-1.03))],[...xs(...bo(2,1.03))],[2,6.49],[44,6.49],[...xs(...es(0,-1))],[...xs(...es(0,1))],[...xs(...es(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[y,S]=a[x-1],[k,A]=a[x];t(s).quadUV(r(y,-2.4),r(k,-2.4),r(k,A),r(y,S),[y,-2.4],[k,-2.4],[k,A],[y,S]),t(e.stucco).quad(r(y,S),r(k,A),r(k,A,0),r(y,S,0))}function h(x,y,S,k,A,P,z){const[D,B]=Vs((y+S)/2,(k+A)/2);t(x).obox(D,B,nn.ax,nn.az,S-y,A-k,P,z)}for(let x=-70;x<105;x++){const y=bs(x);h(e.painted,x,x+1,-2.46,-2.19,0,y+.12),h(e.stucco,x,x+1,-2.65,-2.4,y+.1,y+.42),h(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),y+.4,y+1.96+.05*Math.sin(x))}const f=Ae(2269),i=new h1(new Vo(1,1),e.foliageCore,352),c=new li;for(let x=0;x<16;x++){const y=-64+x*11+f()*3,S=6+f()*5;h(e.bark,y-.17,y+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const A=k*2.4,[P,z]=Vs(y+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));c.position.set(P,S-1.6+f()*3.6,z),c.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),c.rotation.set(.22*f(),A,.33*f()),c.updateMatrix(),i.setMatrixAt(x*22+k,c.matrix)}}i.name="D2-west-screen",i.castShadow=i.receiveShadow=!0,o.add(i);for(const[x,y]of[[-160,-24],[50,180]])t(e.lawn).quad(r(x,-35,-.12),r(y,-35,-.12),r(y,48,-.12),r(x,48,-.12));for(const[x,y]of[[-70,-2],[51,105]])t(e.lawn).quad(r(x,2),r(y,2),r(y,6.5),r(x,6.5));for(const x of[-69,103])h(e.lawn,x-1,x+1,2,14,0,.78),h(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const y=bs(x);if(h(e.painted,x,x+1,6.46,6.58,0,y+.1),x>=3&&x<40){const S=k=>bs(k)-.23*ja((35.5-k)/16,0,1);No(t(e.lawn),[r(x,6.58,y+.04),r(x+1,6.58,bs(x+1)+.04),r(x+1,9.1,S(x+1)),r(x,9.1,S(x))],0,0)}}for(const[x,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=xs(x,y),k=6.78,A=bs(S);h(e.stucco,S-.14,S+.14,k-.14,k+.14,A-.04,A+.052);const P=(z,D,B,J)=>h(z,S-D,S+D,k-D,k+D,A+B,A+J);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const z of[-.14,.14])for(const D of[-.14,.14])h(e.ironBlack,S+z-.013,S+z+.013,k+D-.013,k+D+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const y=(D,B,J)=>{const[ne,O]=bo(D,B*x);return[ne,J,O]},S=x<0?-2:2,k=y(2,1.08,.87),A=y(6.4,1.1,.94),P=r(S,6.49,.89),z=r(S,2,.87);if(x>0){const D=y(6.4,2.22,.938);No(t(e.lawn),[k,P,D,A],0,0)}else No(t(e.lawn),[z,k,A,P],0,0)}const[l,u]=us,m=t(Pr());function p(x,y,S=fr(x,y)){const[k,A]=es(x,y);return[k,S,A]}const v=t(e.painted),b=t(Tr()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<M.length;x++){const y=M[x-1],S=M[x],k=rn(y),A=rn(S);if(m.quadUV(p(k,y),p(A,S),p(u,S),p(u,y),[k,y],[A,S],[u,S],[u,y]),S<=3.6){const P=(z,D)=>p(z,D,.88-.001*z);b.quad(P(ha,y),P(ha,S),P(A,S),x===1?P(A,S):P(k,y))}for(const[P,z]of[[k-.1,A-.1],[u,u]]){const D=(B,J)=>p(B,J,.93);v.quad(D(P,y),D(z,S),D(z+.1,S),D(P+.1,y)),v.quad(p(P,y,0),p(z,S,0),D(z,S),D(P,y)),v.quad(D(P+.1,y),D(z+.1,S),p(z+.1,S,0),p(P+.1,y,0)),x===1&&v.quad(p(P,y,0),D(P,y),D(P+.1,y),p(P+.1,y,0)),x===M.length-1&&v.quad(D(z,S),p(z,S,0),p(z+.1,S,0),D(z+.1,S))}}No(t(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),No(t(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(l-.1,5.3,.83),p(l-.1,3.6,.83)],0,0),t(e.stucco).quad(p(l,5.3),p(l,5.3,0),p(u,5.3,0),p(u,5.3)),b.quad(p(0,3.6,.88),p(0,3.6,0),p(l-.1,3.6,0),p(l-.1,3.6,.88)),b.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[x,y]of n){const S=new $t(y.build(),x);S.name="D2-"+x.name,S.receiveShadow=!0,S.castShadow=x!==s&&y!==m,o.add(S)}return o}function R2(e,o,s,n){const t=e.outline,r=t.length;function a(x,y){return t.map(([S,k],A)=>{const P=t[(A+r-1)%r],z=t[(A+1)%r],[D,B]=fs(S-x*Math.sign(z[1]-P[1]),k+x*Math.sign(z[0]-P[0]));return[D,y,B]})}const h=e.height,f=e.wall,i=h-.052,c=a(.012,0),l=a(.012,h-.04),u=a(0,h-.04),m=a(0,h),p=a(f,h),v=a(f,i);function b(x,y,S){for(let k=0;k<r;k++){const A=(k+1)%r;x.quad(y[k],S[k],S[A],y[A])}}b(o,c,l),b(s,l,u),b(s,u,m),b(s,m,p),b(o,p,v);function M(x,y,S){const k=y.map(A=>x.vertex(A,[0,S,0],A[0],A[2]));for(const[A,P,z]of pn.triangulateShape(y.map(([D,,B])=>new H0(D,B)),[]))x.tri(k[A],k[S>0?z:P],k[S>0?P:z])}return M(n,v,1),M(o,c,-1),i}function L2(e,o,s,n){const{width:t,bottom:r,height:a,projection:h,bars:f,mid:i,frame:c}=e;function l(v,b,M,x,y,S,k){const A=(P,z)=>{const[D,B]=X(c,i+P,-z);return[D,k,B]};No(v,[A(b,y),A(b,x),A(M,x),A(M,y)],k-S)}const u=t/2,m=h,p=r+a;l(n,-u-.07,u+.07,0,m+.035,r-.055,r),l(o,-u,u,0,.038,r,p);for(const v of[-u,0,u])l(o,v-.025,v+.025,.038,.073,r,p);for(let v=r+.045;v<p-.05;v+=.088)for(const b of[-1,1]){const M=b*u/2;l(o,M-u/2+.028,M+u/2-.028,.038,.06,v,v+.078)}for(let v=0;v<f;v++){const b=-u+v*t/(f-1);l(s,b-.012,b+.012,m-.012,m+.012,r,p)}for(const v of[-1,1]){const b=v*u;l(s,b-.012,b+.012,m/2-.012,m/2+.012,r,p);for(const M of[r+.04,r+.48,p-.1])l(s,b-.016,b+.016,.065,m-.012,M,M+.03)}for(const v of[r+.04,r+.48,p-.1])l(s,-u-.025,u+.025,m+.012,m+.04,v,v+.03)}function F2(e,o){const s=new qo;s.name="MP2";const n=new Map;function t(c){return n.has(c)||n.set(c,new Vt),n.get(c)}const r=new Vt,a=t("bark");function h(c,l,u,m,p,v,b){const M=new R(Math.cos(l),0,Math.sin(l)),x=new R(-M.z,0,M.x);r.seed=b;const y=(S,k)=>lo(c.clone().addScaledVector(M,u*S).addScaledVector(x,m*k).add(new R(0,p*S-v*S*S-.26*m*Math.abs(k),0)));for(const S of[-1,1])r.quad(y(0,0),y(.48,0),y(.48,S),y(0,S*.03)),r.quad(y(.48,0),y(1,0),y(1,S*.035),y(.48,S))}for(const c of _i){const l=R2(c,t("stucco"),t("coping"),t("soilMound")),u=c.planting;for(let m=0,p=u.along[0];p<=u.along[1]+1e-6;p+=u.spacing,m++){const v=Ae(Gs(c.id+"-"+m)),[b,M]=fs(p,u.across),x=new R(b,l-.009,M);if(u.kind==="mixed"&&m%2)for(let y=0;y<30;y++)h(x,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=m1(v,o,(k,A,P,z,D)=>_0(a,k,A,P,z,D),h),S=u.scale*(c.id==="south-lane-right-far-bed"&&m===0?.42:.68);y.shrub(x,v()*6.28,u.scale*u.heightScale*(.93+.16*v()),S)}}}for(const c of lr)L2(c,t("timberDark"),t("ironBlack"),t("terracotta"));const f=Zt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=Bo;function i(c,l,u){const m=new $t(l.build(),u);m.name="MP2-"+c,m.castShadow=m.receiveShadow=!0,s.add(m)}i("leaves",r,f);for(const[c,l]of n)i(c,l,e[c]);return s.userData.dispose=()=>{s.removeFromParent();for(const c of s.children)c instanceof $t&&c.geometry.dispose();f.dispose()},s}const o1=.026,_r=46,Ps=_r*o1/2;function N2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const n=s.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const t=new mn(s);t.colorSpace=f1;const r=Ca(t,new Qe(.95,.94,.89),"W1-letters"),a=[],h=[],f=[];let i=13.21,c=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){i-=.09;continue}n.fillText(m,(c+.5)*116,149,88),o("ironBlack",i-.04,i+.04,.97,.991,1.976,2.15);for(const[v,b]of[[0,1],[1,1],[0,0],[1,0]])a.push(...lo(Et(i+(.5-v)*.079,.968,2.063+(b-.5)*.167))),h.push((c+v)*116/1536,b);const p=c*4;f.push(p,p+2,p+1,p+2,p+3,p+1),i-=.085,c++}const l=new _o;l.setAttribute("position",new D0(a,3)),l.setAttribute("uv",new D0(h,2)),l.setAttribute("aSeed",new D0(new Array(a.length/3).fill(0),1)),l.setIndex(f),l.computeVertexNormals(),r.side=Bo;const u=new $t(l,r);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function V2(e,o,s,n){const t=s("ironBlack"),r=s("ironGreen");function a(i,c,l,u){const m=u/2;o("lanternPane",i-m*.82,i+m*.82,c-m*.82,c+m*.82,l,l+u*1.32);for(const v of[-1,1])for(const b of[-1,1]){const M=Et(i+v*m*.78,c+b*m*.78,l),x=Et(i+v*m,c+b*m,l+u*1.35);_0(t,M,x,.01),_0(t,x,Et(i,c,l+u*1.87),.018)}o("ironBlack",i-m*.86,i+m*.86,c-m*.86,c+m*.86,l-.014,l+.014),o("ironBlack",i-m*1.15,i+m*1.15,c-m*1.15,c+m*1.15,l+u*1.31,l+u*1.36);const p=(v,b,M)=>lo(Et(i+(v===0||v===3?-b:b),c+(v<2?-b:b),l+u*M));for(let v=0;v<4;v++){const b=(v+1)%4;t.quad(p(b,m*1.15,1.36),p(v,m*1.15,1.36),p(v,.018,1.86),p(b,.018,1.86))}_0(t,Et(i,c,l+u*1.72),Et(i,c,l+u*2.07),.035,.012)}function h(i,c,l,u,m){const p=i-l/2,v=i+l/2;o("painted",p-.055,v+.055,c-.19,c+.08,u-.19,u),o("terracotta",p-.05,v+.05,c-.205,c+.12,u,u+.032),o("painted",p-.07,v+.07,c-.18,c+.08,m,m+.085),o("painted",p-.105,v+.105,c-.21,c+.04,m+.085,m+.14);const b=Math.round(l/.109);for(let M=0;M<=b;M++){const x=p+M*l/b;o("ironGreen",x-.009,x+.009,c-.169,c-.15,u+.03,m)}for(const M of[u+.08,u+.48,u+.56,m-.55,m-.47,m-.04]){o("ironGreen",p-.012,v+.012,c-.178,c-.153,M,M+.021);for(const x of[p,v])o("ironGreen",x-.011,x+.011,c-.16,c+.06,M,M+.021)}}n.forEach(({s:i,face:c,width:l,sill:u,head:m},p)=>{if(p)for(const b of[-1,1]){const M=i+b*l*.25;o("timberBench",M-l*.245,M+l*.245,c+.077,c+.122,u,m);for(const x of[-1,1]){const y=M+x*(l*.25-.032);o("timberDark",y-.029,y+.029,c+.047,c+.079,u,m)}for(let x=u+.09;x<m-.05;x+=.055)o("timberDark",M-l*.25+.061,M+l*.25-.061,c+.064,c+.08,x,x+.043)}if(!p){o("timberBench",i-.405,i+.405,c+.092,c+.122,u,m),o("timber",i-.322,i+.322,c+.07,c+.092,u+.092,m-.1),o("timberBench",i-.295,i+.295,c+.062,c+.07,u+.123,m-.128);for(const M of[-1,1]){const x=i+M*.37;o("timberDark",x-.036,x+.036,c+.035,c+.1,u,m)}for(let M=0;M<48;M++){const x=i-.48+M*.02;o("painted",x,x+.02,c-.064,c+.014,u-.15-.045*Math.sin(Math.PI*(M%12)/12),u)}o("terracotta",i-.5,i+.5,c-.052,c+.119,u-.044,u+.011);for(const M of[-1,1]){const x=i+M*(l/2+.055);o("painted",x-.055,x+.055,c-.047,c+.02,u-.14,m+.043)}const b=[[i-Ps,m]];for(let M=0;M<_r;M++){const x=M*o1-Ps,y=i+((M+1)*o1-Ps),S=2.59+.122*Math.cos(5.1*x);b.push([i+x,S],[y,S]),o("painted",i+x,y,.804,1.32,S-.006,S+.065),o("coping",i+x,y,.846,.99,S-.043,S-.005)}b.push([i+Ps,m]),e1(s("stucco"),Fs,.985,1.26,b);return}o("stucco",i-l/2,i+l/2,c,c+.047,u,u+.49),o("stucco",i-l/2,i+l/2,c,c+.047,m-.23,m),o("terracotta",i-l/2,i+l/2,c-.02,c+.06,u+.49,u+.515),o("stucco",i-l/2-.035,i+l/2+.035,c-.148,c+.005,0,u-.19),o("painted",i-l/2-.05,i+l/2+.05,c-.175,c-.14,0,.756),h(i,c,l,u,m),o("timberDark",i-.48,i+.48,c-.011,c+.025,4.18,5.54),h(i,c,.96,4.18,5.54);const v=i+.99;o("ironBlack",v-.05,v+.05,c-.045,c+.02,2.42,2.86),_0(t,Et(v,c,2.56),Et(v,c-.45,2.56),.017);for(let b=0;b<22;b++){const M=x=>Et(v,c-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));_0(t,M(b*.237),M((b+1)*.237),.008)}for(const b of[.093,.303]){const M=x=>Et(v,c-b+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)_0(t,M(.3*x),M(.3*(x+1)),.006)}a(v,c-.44,2.565,.225)}),N2(e,o);for(const[i,c,l]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",i,c,l-.032,l,3.52,3.6),o("stucco",i,c,l-.12,1.93,6.23,6.36),o("coping",i,c,l-.19,l-.12,6.29,6.36);const u=Math.ceil((c-i)/.166);for(let m=0;m<u;m++){const p=i+(m+.5)*(c-i)/u;_0(s("roof"),Et(p,l-.2,6.39),Et(p,1.95,6.54),.083,.071,10)}}_0(s("painted"),Et(19.63,1.046,.59),Et(19.63,1.046,6.28),.044);for(const i of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,i,i+.029),_0(r,Et(19.63,1.046,i),Et(19.63,1.046,i+.029),.05,.05,10);for(let i=0;i<30;i++){const c=-1.93+i*.031,l=2.02+.14*Math.sin(i*Math.PI/30);o("stucco",8.84,9.16,c,c+.031,1.97,l),o("painted",8.8,9.2,c,c+.031,l-.01,l+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),_0(r,Et(9.58,-1.88,1.05),Et(9.58,-1.88,3.58),.057,.034,10),_0(r,Et(9.58,-1.88,1.05),Et(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let i=0;i<=30;i++){const c=-.905+i*.0314;o("steel",10.046,10.152,c,c+.006,.577,.581)}for(let i=0;i<3;i++)for(let c=0;c<2;c++)o("ironBlack",10.11+i*.06,10.14+i*.06,-1.26+.11*c,-1.17+.11*c,.578,.581);function f(i,c,l,u,m,p){const v=(x,y)=>lo(Et(x,y,ta(x)+p)),b=[v(c,u),v(c,m),v(l,m),v(l,u)];s(i).quad(b[0],b[1],b[2],b[3]);const M=p<=.005?p+.001:p-.0049;for(let x=0;x<4;x++){const y=b[x],S=b[(x+1)%4];s(i).quad([y[0],y[1]-M,y[2]],[S[0],S[1]-M,S[2]],S,y)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let i=0;i<19;i++)f("terracotta",8.535+.018*i,8.539+.018*i,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[i,c,l,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=c-u/2,p=c+u/2,v=i-l/2,b=i+l/2;if(f("ironBlack",v,b,m,p,.003),f(i<15?"coping":"ironGreen",v+.012,b-.012,m+.012,p-.012,.005),i>15){for(let M=m+.025;M<p-.018;M+=.016)f("ironBlack",v+.018,b-.018,M,M+.005,.0065);if(i<29)for(let M=v+.025;M<b-.018;M+=.022)f("ironBlack",M,M+.004,m+.018,p-.018,.0075);for(const M of[-.019,.019])f("ironBlack",i-.01,i+.01,c+M-.015,c+M+.015,.009)}else f("ironBlack",i-.013,i+.013,c-.011,c+.011,.007)}}const B1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function $2(e,o){const s=new qo;s.name="W1";const n=new Map;function t(p){return n.has(p)||n.set(p,new Vt),n.get(p)}const r=(p,v,b)=>{const[M,x]=p===gn?d1(v):bo(p,v);return[M,b,x]},a=(p,v,b,M,x,y,S)=>{if(p==="coping"){No(t(p),[r(v,M,S),r(v,x,S),r(b,x,S),r(b,M,S)],S-y);return}const[k,A]=bo((v+b)/2,(M+x)/2);y>0&&t(p).quad(r(v,M,y),r(b,M,y),r(b,x,y),r(v,x,y)),t(p).obox(k,A,Fs.ax,Fs.az,b-v,x-M,y,S)};function h(p,v,b,M=!0){const x=new $t(v.build(),b);x.name=p,x.receiveShadow=!0,x.castShadow=M,s.add(x)}const f=new Vt;for(let p=1;p<na.length;p++){const[v,b]=na[p-1],[M,x]=na[p],y=p===4?1.12:1.03;f.quad(r(v,-y,b),r(v,y,b),r(M,y,x),r(M,-y,x));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=y*S,A=[r(v,k,0),r(M,k,0),r(M,k,x),r(v,k,b)];S<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const i=t("stucco");f.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),i.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function c(p,v,b,M){i.quad(r(p,v,0),r(p,b,0),r(p,b,M),r(p,v,M))}c(2,-1.03,1.03,.85),c(11.5,-1.12,-1.5,.57),c(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const v=p<0?-1.08:.99,b=v+.09,M=t("painted"),x=ta(2)+.023,y=ta(6.4)+.023;M.quad(r(2,v,x),r(2,b,x),r(6.4,b,y),r(6.4,v,y));for(const[S,k,A]of[[2,6.4,b],[6.4,2,v]])M.quad(r(S,A,0),r(k,A,0),r(k,A,ta(k)+.023),r(S,A,ta(S)+.023));M.quad(r(2,v,0),r(2,b,0),r(2,b,x),r(2,v,x)),M.quad(r(6.4,b,0),r(6.4,v,0),r(6.4,v,y),r(6.4,b,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const l=(p,v,b,M)=>({left:bo(p,v),right:bo(p,b),base:0,top:M});L1(t("painted"),[l(11.5,-.99,-.91,.707),l(24.95,-.99,-.91,.707),l(25.78,-.878,-.758,.8)]),L1(t("soil"),[l(11.5,-1.9,-.94,.69),l(24.95,-1.9,-.94,.69),l(25.78,-1.9,-.82,.69),l(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(p,v,b,M){const{s:x,face:y,width:S,sill:k,head:A}=B1[p],P=x-S/2,z=x+S/2,D=p===0?1.26:1.91;p===0?e1(t("stucco"),Fs,y,D,[[v,0],[b,0],[b,M],[x+Ps,M],[x+Ps,A],[z,A],[z,k],[P,k],[P,A],[x-Ps,A],[x-Ps,M],[v,M]]):e1(t("stucco"),Fs,y,D,[[v,0],[b,0],[b,M],[v,M]],[[[P,k],[z,k],[z,A],[P,A]]]),a("timberDark",P,z,y+.12,y+.18,k,A),p&&a("painted",v,b,y-.05,y,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new $t(new ko(.48,1.05,ks.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(ks.x,ks.soil/2,ks.z),m.receiveShadow=!0,s.add(m),V2(s,a,t,B1),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(p=>{var v;p instanceof $t&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((v=p.material.map)==null||v.dispose(),p.material.dispose()))})};for(const[p,v]of n)h("W1-"+p,v,e[p]);return s}const qs=.051;function B2(e){const o=new qo;o.name="Eva-steps",o.position.set(Go.ox,0,Go.oz),o.rotation.y=Math.atan2(-Go.az,Go.ax);const s=new Vt,n=new Vt,[t,r]=f0.across;f0.risers.forEach((f,i)=>{const c=f0.risers[i+1]??f0.end,l=.5*(i+1)/f0.risers.length,u=l-qs;s.box(f,0,t,c,u,r),n.box(f,u,t,f+qs,l,r),n.quad([f+qs,u,t],[f+qs,l,t],[c,l,t],[c,u,t]),n.quad([c,u,r],[c,l,r],[f+qs,l,r],[f+qs,u,r]),n.quad([c,u,t],[c,l,t],[c,l,r],[c,u,r])});function a(f,i,c){const l=(v,b)=>s.vertex([v,b,f],[0,0,c],v,b),u=l(0,0),m=l(i,0),p=l(i,.5*i/f0.end);s.tri(u,c>0?m:p,c>0?p:m)}a(-.64,f0.end,-1),a(t,f0.risers[0],1);for(const[f,i]of[[-1.05,-.64],[r,1.05]])s.quad([f0.end,0,f],[f0.end,0,i],[f0.end,.5,i],[f0.end,.5,f]);const h=Zt({key:"eva-stone",surface:`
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
}`});for(const f of[new $t(s.build(),e.painted),new $t(n.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const fn=$n.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),U2="elena-south-lawn-west-wall",Cs=(e,o)=>x0(e,[o[0]-e[0],o[1]-e[1]]),sn=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function gs(e){return(o,s,n,t,r,a,h)=>{const[f,i]=X(e,(s+n)/2,(t+r)/2);o.obox(f,i,e.ax,e.az,Math.abs(n-s),Math.abs(r-t),a,h)}}function Rn(e,o,s,n){for(let t=1;t<o.length;t++){const r=o[t-1],a=o[t];gs(Cs(r,a))(e,-.012,sn(r,a)+.012,-s/2,s/2,0,n)}}function Ln(e,o,s,n,t=!1,r=!1,a){const h=s/2,f=Math.min(.02,h*.68),i=o.map(([m,p])=>new H0(m,p)),c=[],l=(m,p,v=0)=>{const b=[];a!==void 0&&(v=Math.max(v,a-n));const M=(x,y,S,k)=>b.push(e.vertex([m.x-p.y*x,y>0?y+v:0,m.y+p.x*x],[-p.y*S,k,p.x*S],x,y));M(-h,0,-1,0);for(const x of[-1,1])for(let y=0;y<=5;y++){const S=(x<0?y:5-y)*Math.PI/10;M(x*(h-f+f*Math.cos(S)),n-f+f*Math.sin(S),x*Math.cos(S),Math.sin(S))}M(h,0,1,0),c.push(b)},u=i.length;i.forEach((m,p)=>{const v=m.clone().sub(i[(p+u-1)%u]).normalize(),b=i[(p+1)%u].clone().sub(m).normalize();if(!t&&(p===0||p===u-1)){if(l(m,p===0?b:v,r&&p===0?t0:0),r&&p===0){const k=ft(ut,m.x,m.y)[0],A=b.x*ut.ax+b.y*ut.az;l(m.clone().addScaledVector(b,(po-k)/A),b,t0)}return}const M=Math.atan2(v.cross(b),v.dot(b));if(Math.abs(M)<.001){l(m,b);return}const x=h+.006,y=m.clone().addScaledVector(v,-x*Math.tan(Math.abs(M)/2)),S=y.clone().addScaledVector(new H0(-v.y,v.x),Math.sign(M)*x);for(let k=0;k<=10;k++){const A=M*k/10,P=y.clone().rotateAround(S,A),z=r&&p===1?t0*ft(ut,P.x,P.y)[0]/po:0;l(P,new H0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),z)}}),t&&c.push(c[0]);for(let m=1;m<c.length;m++){const p=c[m-1],v=c[m];for(let b=1;b<p.length;b++)e.tri(p[b-1],p[b],v[b]),e.tri(p[b-1],v[b],v[b-1])}if(!t)for(const m of[c[0].slice().reverse(),c[c.length-1]]){const p=m.map(M=>e.pos.slice(M*3,M*3+3)),v=new R().subVectors(new R(...p[1]),new R(...p[0])).cross(new R().subVectors(new R(...p[p.length-1]),new R(...p[0]))).normalize(),b=p.map(M=>e.vertex(M,[v.x,v.y,v.z],0,M[1]));for(let M=2;M<b.length;M++)e.tri(b[0],b[M-1],b[M])}}function qr(e){const o=E0.steps[0],s=.14,[n,t]=ft(e,...X(ut,0,.85)),r=o.width/2+s/2,a=o.front+s/2;return{width:s,end:n,far:t,near:a,bend:r,shoulder:n-s,start:r+.15}}function H2(e){const{s:o,o:s}=ls.lamp,n=(r,a)=>X(eo,o+r,s+a),t=(r,a,h=16,f=[0,0])=>{const i=a.map(([l,u])=>Array.from({length:h},(m,p)=>{const v=.081+(l-2.802)*.045/.333,b=(p+.5)*2*Math.PI/h,M=h===4?Math.SQRT2:1,[x,y]=n(u*M*Math.cos(b)+f[0]*v,u*M*Math.sin(b)+f[1]*v);return[x,l,y]})),c=(l,u)=>r.horizontal(i[l].map(([m,,p])=>[m,p]),a[l][0],u);c(0,!1);for(let l=1;l<i.length;l++)for(let u=0;u<h;u++){const m=(u+1)%h;r.quad(i[l-1][u],i[l][u],i[l][m],i[l-1][m])}c(i.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function O2(e,o,s,n,t){const r=new Vt;for(const pt of fn)r.horizontal(pt,.098);const a=new $t(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,s.add(a);const h=new Vt;for(const pt of $n.borders){const Xt=pt.id==="cervantes-elena-lawn-1-curb",g0=Xt?[fn[0][3],...pt.points]:pt.points;Ln(h,g0,.106,.145,!1,Xt)}const f=$n.regions.find(pt=>pt.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const pt of Ts.planters)Ln(h,pt.ring,pt.wall,pt.height,!0);const i=x0(E0.origin,E0.along),{width:c,far:l,near:u,bend:m,shoulder:p,start:v}=qr(i),b=.235,M=(E0.bed.height-b)*po/t0,x=[X(ut,5.02,.85),X(ut,M,.85),X(i,p,l),X(i,v,u),X(i,m,u),X(i,m,E0.steps[0].back)];Ln(h,x,c,b,!1,!0,E0.bed.height);const y=new $t(h.build(),o.lawnLime);y.name="elena-lawn-lime",y.receiveShadow=y.castShadow=!0,s.add(y);const S=(pt,Xt,g0,Z0,Kt)=>{const Y0=gs(pt),A0=Xt-g0/2,L0=Xt+g0/2,ro=Math.sign(Kt);for(let Jt=0;Jt<10;Jt++){const F=A0+g0*Jt/10;Y0(e.timberDark,F,F+g0/10-.004,Kt,Kt+ro*.033,.07,Z0)}for(const Jt of[A0-.09,L0])Y0(e.painted,Jt,Jt+.09,Kt,Kt+ro*.085,0,Z0+.12);Y0(e.painted,A0-.1,L0+.1,Kt,Kt+ro*.12,Z0,Z0+.12),Y0(e.terra,A0-.04,L0+.04,Kt,Kt+ro*.2,0,.1),Y0(e.ironB,L0-.17,L0-.08,Kt+ro*.03,Kt+ro*.094,1,1.046)};for(const pt of Da.walls.filter(Xt=>Xt.id.startsWith("elena-south-")))for(let Xt=1;Xt<pt.points.length;Xt++){const g0=pt.points[Xt-1],Z0=pt.points[Xt],Kt=Cs(g0,Z0),Y0=sn(g0,Z0),A0=pt.thickness/2,L0=gs(Kt),ro=pt.id==="elena-south-mouth-patio-wall"&&Xt===1,Jt=ro?.765:0,F=ro?.142:0;if(ro&&L0(e.painted,0,Y0,-A0,A0,0,F),L0(e.painted,Jt,Y0,-A0,A0,F,pt.height),L0(e.painted,Jt-.025,Y0+.025,-A0-.03,A0+.03,pt.height,pt.height+.065),ro){const te=A0+.03;e.painted.horizontal([X(Kt,Jt-.025,-te),X(Kt,Y0+.025,-te),X(Kt,Y0+.025,te),X(Kt,Jt-.025,te)],pt.height,!1)}for(const te of pt.doors){const[de]=ft(Kt,te.at[0],te.at[1]);de>0&&de<Y0&&S(Kt,de,te.width,te.height,-A0)}for(const te of ls.climbers.filter(de=>de.wall===pt.id&&de.segment===Xt-1)){const de=te.side==="west"?1:-1;t.push({p:X(Kt,te.from,de*A0),q:X(Kt,te.to,de*A0),n:[de*Kt.cx,de*Kt.cz],top:te.height+.24,base:te.height*.46})}if(pt.id===U2&&Xt===1){const te=ls.sign;[...te.plaques].reverse().forEach((de,we)=>{const[Te,ve]=X(Kt,te.from+te.plaqueWidth/2+we*(te.plaqueWidth+te.gap),-A0);n.push({x:Te,z:ve,y:te.y,nx:-Kt.cx,nz:-Kt.cz,text:de,w:te.plaqueWidth,h:te.plaqueHeight,darkTiles:!0})})}}for(const pt of ls.facade){const Xt=gs(Cs(pt.face[0],pt.face[1]));for(const g0 of pt.boxes)Xt(e.painted,g0.along[0],g0.along[1],-g0.out[1],-g0.out[0],g0.y[0],g0.y[1])}const k=Ts.planters.find(pt=>pt.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),H2(e);const{wall:A,pergola:P,steps:z}=Ho,[D,B]=A.points,J=Cs(D,B);Rn(e.painted,A.points,A.thickness,A.height),Rn(e.painted,A.points,A.thickness+.05,.14),S(J,A.door.along,A.door.width,A.door.height,A.thickness/2);const[ne,O]=P.points,K=Cs(ne,O),fe=sn(ne,O),me=gs(K),ge=P.depth/2,N=P.width/2;for(const pt of[0,fe])me(e.ironG,pt-N/2,pt+N/2,-.05,.05,0,P.height),me(e.ironG,pt-N,pt+N,-.08,.08,0,.18),me(e.painted,pt-N,pt+N,-ge,ge,P.height-.1,P.height+.04);const ie=new Jo;ie.moveTo(-.1,0),ie.quadraticCurveTo(fe/2,.36,fe+.1,0),ie.lineTo(fe+.1,.13),ie.quadraticCurveTo(fe/2,.49,-.1,.13),ie.closePath();const pe=new rs(ie,{depth:.094,bevelEnabled:!1,curveSegments:24});pe.rotateY(-Math.atan2(K.az,K.ax));for(const pt of[-ge,0,ge-.094]){const Xt=new $t(pe,o.painted),[g0,Z0]=X(K,0,pt);Xt.position.set(g0,P.height,Z0),Xt.castShadow=Xt.receiveShadow=!0,s.add(Xt)}for(let pt=0;pt<=12;pt++){const Xt=pt/12,g0=P.height+.105+.18*(1-(2*Xt-1)**2);me(e.timberDark,Xt*fe-.022,Xt*fe+.022,-ge-.06,ge+.06,g0,g0+.05)}const qe=ea.planter,Oe=s1;Rn(e.painted,[...Oe,Oe[0]],qe.wall,qe.height),e.coir.horizontal(Oe,qe.height-.025);const At=gs(Ra);At(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((pt,Xt)=>{const g0=z.risers[Xt+1]??z.end,Z0=is*(Xt+1)/z.count;At(e.painted,pt,g0,-.41,.41,0,Z0),At(e.terra,pt+.065,g0,-.39,.39,Z0,Z0+.004)});const Ze=gs(Go),Ht=ns.gatewayAlong,b0=ns.opening/2,v0=.51+ns.height;for(const pt of[-1,1]){Ze(e.painted,Ht-.15,Ht+.15,pt*b0,pt*(b0+ns.pierWidth),0,v0);for(let Xt=0;Xt<=9;Xt++){const g0=Ht-.95+Xt*.09;Ze(e.ironG,g0-.01,g0+.01,pt*.816,pt*.842,.54,v0-.08)}for(const Xt of[.54,.73,1.52,v0-.3,v0-.1])Ze(e.ironG,Ht-.97,Ht-.12,pt*.807,pt*.85,Xt,Xt+.03)}Ze(e.painted,Ht-.15,Ht+.15,-b0-ns.pierWidth,b0+ns.pierWidth,v0,v0+ns.headHeight),Ze(e.painted,Ht-.2,Ht+.2,-b0-.33,b0+.33,v0+ns.headHeight,v0+ns.headHeight+.07);const y0=ea.gateway,[q0,P0]=y0.points,W0=Cs(q0,P0),m0=gs(W0),ho=Cs(ea.lane.from,ea.lane.to),R0=-ft(ho,...q0)[1]/(W0.ax*ho.cx+W0.az*ho.cz),[no,To]=y0.opening.map(pt=>R0+pt),O0=y0.pier;m0(e.painted,0,no,-.125,.125,0,y0.height),m0(e.painted,To,sn(q0,P0),-.125,.125,0,y0.height);for(const pt of[no-O0.width,To])m0(e.painted,pt,pt+O0.width,-.37/2,O0.depth/2,0,O0.height);m0(e.painted,no,To,-.125,.125,y0.height,O0.height),m0(e.painted,no-.46,To+.46,-.23,.23,O0.height,O0.height+.1);for(let pt=0;pt<14;pt++)m0(e.ironB,To-.042,To,.11+pt*.106,.126+pt*.106,.05,1.95);for(const pt of[.05,.88,1.92])m0(e.ironB,To-.046,To,.11,1.51,pt,pt+.04)}const s1=[...ea.planter.ring,...Ho.cap.ring.slice(1,-1).reverse()],Cr=(ts-.12-1.72)/(Je-.05);function Y2(e){const o=Je+.3,s=Je+la+.12,n=Hs/2+.04;for(const{side:t,bays:r}of fa){const a=(h,f,i,c,l,u,m)=>{const[p,v]=X(je,(f+i)/2,t*(c+l)/2);h.obox(p,v,je.ax,je.az,i-f,l-c,u,m),u>0&&h.horizontal(h0(je,f,i,t*c,t*l),u,!1)};for(const h of r)a(e.stucco,h-n-.005,h+n+.005,o-.005,s+.005,ts-.005,5.8),a(e.stucco,h-n-.005,h+n+.005,s-.06,s+.005,0,ts);if(a(e.stucco,.003,1.02,o-.005,Je+1.005,ts-.005,5.76),t>0){const h=(l,u,m,p,v)=>{const b=S=>[X(je,l-S,m-S),X(je,u+S,m-S),X(je,u+S,p+S),X(je,l-.012-S,p+S),X(je,l-.012-S,1.622),X(je,l-S,1.622)];let[M,x]=v[0],y=b(x);M>0&&e.painted.horizontal(y,M,!1);for(const[S,k]of v.slice(1)){const A=b(k);for(let P=0;P<y.length;P++){const z=(P+1)%y.length,[D,B]=y[P],[J,ne]=y[z],[O,K]=A[z],[fe,me]=A[P];e.painted.quad([J,M,ne],[D,M,B],[fe,S,me],[O,S,K])}M=S,y=A}e.painted.horizontal(y,M)};h(-.309,.035,Je-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,Je-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const f=l=>{const u=Math.max(0,l)*Math.PI/56,m=Math.max(0,l-6)/10,p=-.308+.033*m,v=.018-.033*m,b=Je-.07+.033*m,M=Je+.076;return[[p,b],[v,b],[v,M],[p-.019,M],[p-.019,1.648],[p,1.648]].map(([x,y])=>{const[S,k]=X(je,x,y*Math.cos(u));return[S,l<0?.91:1.72+y*Cr*Math.sin(u),k]})};let i=f(-1);const c=(l,u)=>{const[m,p,v,b,M,x]=l;u?(e.painted.quad(m,p,v,x),e.painted.quad(x,v,b,M)):(e.painted.quad(x,v,p,m),e.painted.quad(M,b,v,x))};c(i,!0);for(let l=0;l<=16;l++){const u=f(l);for(let m=0;m<u.length;m++){const p=(m+1)%u.length;e.painted.quad(i[p],i[m],u[m],u[p])}i=u}c(i,!1);continue}a(e.painted,-.32,.035,Je-.115,o+.018,0,.74),a(e.painted,-.33,.048,Je-.126,o+.028,.74,.776)}}class jo{constructor(o,s,n=!0){Re(this,"mats",[]);Re(this,"cols",[]);this.geo=o,this.mat=s,this.cast=n}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new h1(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)s.setMatrixAt(n,this.mats[n]),s.setColorAt(n,this.cols[n]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function Xa(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],n=[],t=[];for(const[h,f]of o)s.push(h,f,-Math.abs(h)*.35),n.push(h/e+.5,f),t.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const a=new _o;return a.setAttribute("position",new D0(s,3)),a.setAttribute("normal",new D0(t,3)),a.setAttribute("uv",new D0(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Fn(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],t=[];for(const[h,f]of s)n.push(h,f,-Math.abs(h)*o-f*f*.12),t.push(h/e+.5,f);const r=[];for(let h=1;h<s.length-1;h++)r.push(0,h,h+1);const a=new _o;return a.setAttribute("position",new D0(n,3)),a.setAttribute("uv",new D0(t,2)),a.setIndex(r),a.computeVertexNormals(),a}function Nn(e=3){const o=[],s=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let i=0;i<=6;i++){const c=(i/6-.5)*1.6,l=1-Math.abs(c)*.3,u=a+c*.55;f.push([Math.cos(u)*l,Math.sin(u)*l,.25+Math.abs(c)*.1])}for(const i of f)o.push(i[0],i[2],i[1]),s.push(.5+i[0]*.5,.5+i[1]*.5);for(let i=1;i<f.length-1;i++)n.push(h,h+i,h+i+1)}const t=new _o;return t.setAttribute("position",new D0(o,3)),t.setAttribute("uv",new D0(s,2)),t.setIndex(n),t.computeVertexNormals(),t}function X2(e=22,o=.75){const s=[],n=[],t=[],a=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),t.push(a,a+1,a+2,a,a+2,a+3);for(let f=0;f<e;f++){const i=(f/(e-1)-.5)*Math.PI*.892,c=Math.sin(i),l=Math.cos(i),u=o*(.94+.06*Math.cos(8.4*f)-.08*Math.abs(c)),m=s.length/3,p=b=>-b*b*(.14+.04*Math.sin(4*f))*(.6+Math.abs(i)),v=4;for(let b=0;b<=v;b++){const M=b/v,x=M*u,y=[.002,.011,.025,.026,.002][b],S=c*x,k=.55+l*x,A=p(M)+Math.abs(c)*.05*M;s.push(S-l*y,k+c*y,A,S,k,A+y*.52,S+l*y,k-c*y,A-y*.15),n.push(0,M,.5,M,1,M)}for(let b=0;b<v;b++)for(let M=0;M<2;M++){const x=m+b*3+M;t.push(x,x+1,x+4,x,x+4,x+3)}}const h=new _o;return h.setAttribute("position",new D0(s,3)),h.setAttribute("uv",new D0(n,2)),h.setIndex(t),h.computeVertexNormals(),h}function K2(e=2.6,o=34){const s=[],n=[],t=[],r=i=>new R(0,e*(.42*Math.sin(i*Math.PI*.62)-.3*i*i),-i*e),a=i=>r(Math.min(1,i+.01)).sub(r(Math.max(0,i-.01))).normalize();{const c=s.length/3;for(let l=0;l<=14;l++){const u=l/14,m=r(u),p=.035*(1-u*.8);s.push(m.x-p,m.y+.01,m.z,m.x+p,m.y+.01,m.z),n.push(.45,u,.55,u)}for(let l=0;l<14;l++){const u=c+l*2;t.push(u,u+1,u+3,u,u+3,u+2)}}const h=new R(0,1,0);for(let i=0;i<o;i++){const c=.1+i/o*.88,l=r(c),u=a(c);for(const m of[-1,1]){const p=(.7*Math.sin(Math.min(1,c*1.05+.08)*Math.PI)+.14)*(.9+.2*((i*7+(m>0?3:0))%5)/5),v=new R(m*.78,.3-c*.35,0).addScaledVector(u,.5).normalize(),b=s.length/3,M=3;for(let x=0;x<=M;x++){const y=x/M,S=l.clone().addScaledVector(v,p*y).addScaledVector(h,-.22*p*y*y),k=.042*(1-y*.75);s.push(S.x-u.x*k,S.y-u.y*k,S.z-u.z*k,S.x+u.x*k,S.y+u.y*k+.004,S.z+u.z*k),n.push(0,y,1,y)}for(let x=0;x<M;x++){const y=b+x*2;t.push(y,y+1,y+3,y,y+3,y+2)}}}const f=new _o;return f.setAttribute("position",new D0(s,3)),f.setAttribute("uv",new D0(n,2)),f.setIndex(t),f.computeVertexNormals(),f}const Rs=new U0,Ia=new cs,ys=new hi,Ea=new R,Ls=new R;function tt(e,o,s,n,t,r,a,h,f){ys.set(t,r,a,"YXZ"),Ia.setFromEuler(ys),Ea.set(o,s,n),Ls.set(h,h,h),Rs.compose(Ea,Ia,Ls),e.add(Rs,f)}function zt(e,o=0){return o===1?new Qe(d(e,.04,.075),d(e,.12,.2),d(e,.03,.055)):o===2?new Qe(d(e,.09,.15),d(e,.18,.27),d(e,.045,.08)):new Qe(d(e,.05,.11),d(e,.15,.27),d(e,.03,.065))}function Zo(e){return new Qe(d(e,.55,.78),d(e,.015,.05),d(e,.2,.36))}function Z2(e,o,s,n,t=[]){var w1;const r=new qo;r.name="foliage";const a=Ae(20261212),h=new jo(Xa(),e.leaves),f=new jo(Xa(.55),e.leaves),i=new jo(Xa(.7),e.leaves),c=new jo(Nn(3),e.bracts),l=new jo(Nn(5),e.bracts,!1),u=new jo(X2(),e.fronds),m=new jo(K2(),e.fronds),p=new jo(Fn(.16),e.fronds),v=new jo(Fn(.05,.2),e.leaves,!1),b=[],M=[],x=new jo(Nn(3),e.bracts,!1),y=new jo(Xa(.5),e.bark,!1),S=new jo(Fn(.035,.15),e.leaves,!0),k=Ae(4242),A=new Vt,P=[],z=[],D=[],B=[],J=[],ne=[],O=Math.max(.3,s),K=(g,w,_,G,I,j,T,q,C=P)=>{const E=Math.hypot(G-g,I-w,j-_),L=new ko(q,T,E,7,1,!0);L.translate(0,E/2,0);const Z=new R(G-g,I-w,j-_).normalize();L.applyQuaternion(new cs().setFromUnitVectors(new R(0,1,0),Z)),L.translate(g,w,_),C.push(L)},fe=(g,w)=>.055*Math.sin(18*g.x+13*g.y+22*g.z+w),me=(g,w,_,G,I)=>{const j=new Vo(G,G>.3?2:1),T=j.getAttribute("position");for(let q=0;q<T.count;q++){const C=new R().fromBufferAttribute(T,q),E=1+fe(C,g);T.setXYZ(q,C.x*E,C.y*E*I,C.z*E)}j.translate(g,w,_),b.push(j)},ge=(g,w,_,G,I,j,T=h,q=.09,C,E=a)=>{me(g,w,_,G*.94,.85);const L=Math.round(I*O);for(let Z=0;Z<L;Z++){const ee=E()*2-1,V=E()*Math.PI*2,Y=G*(.79+.14*Math.cbrt(E())),W=Math.sqrt(1-ee*ee)*Math.cos(V),H=Math.sqrt(1-ee*ee)*Math.sin(V),U=g+W*Y,Q=w+ee*Y*.85,re=_+H*Y;if(!(Q<.02))if(C&&E()<C.frac)tt(C.sc,U,Q,re,E()*6,E()*6,E()*6,C.size*d(E,.7,1.3),C.col());else{const se=Math.atan2(W,H);tt(T,U,Q,re,Math.acos(Math.max(-1,Math.min(1,ee)))+d(E,-.5,.5),se+d(E,-.6,.6),d(E,-.6,.6),q*d(E,.75,1.25),zt(E,j))}}};for(const g of t){const w=g.hall?uo([h.mats,h.cols,b]):void 0;ge(g.x,g.y,g.z,g.r,Math.round(g.n*1.6),1,h,.092,g.flower==="red"?{col:()=>new Qe(.72,d(a,.01,.05),.03),frac:.14,sc:l,size:.032}:void 0),w==null||w()}const N=Ae(2520),ie=g=>{const w=g<0,_=Ae(w?25202519:26902520),G=(E,L,Z)=>{const[ee,V]=X(je,8.25+E,g+L);return new R(ee,He+Z,V)},I=(E,L,Z)=>(K(E.x,E.y,E.z,L.x,L.y,L.z,Z,Z*.58),L),j=[],T=w?[[-.105,-.271,1.18],[.13,-.2,.915],[-.126,-.1,1.217],[.15,.006,1.05],[-.093,.204,1.26],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.055,1.114],[-.104,.15,1.152],[-.06,.296,1.187],[.084,.24,.866]];for(const[E,L,Z]of T){const ee=G(.31*E,.34*L,.425),V=I(ee,G(.59*E,.59*L,.52+(Z-.72)*.355),d(_,.012,.022)),Y=I(V,G(E,L,Z),.011);for(let W=0;W<7;W++){const H=W*2.4+_(),U=d(_,-.11,.12),Q=V.clone().lerp(Y,d(_,.1,.72)),re=G(E+.096*Math.cos(H),L+.135*Math.sin(H),Math.max(.709,Z+U));j.push([Q,I(Q,re,.0045)])}}const q=new R,C=G(0,0,0);for(let E=0;E<1450*O;E++){const[L,Z]=j[Math.floor(N()*j.length)];q.lerpVectors(L,Z,.15+.85*(.83*N()+.17*N()));const ee=Math.atan2(q.x-C.x,q.z-C.z)+d(N,-1.22,1.22),V=jt.smoothstep(q.y-He,w?.89:.84,w?1.32:1.142),Y=d(N,.58,2.68)-.32*V,W=zt(N,1).multiplyScalar(d(N,.34,.69)+V*.15);W.r*=1.36+.54*V,W.b*=.91;const H=(.575-Math.hypot(q.x-C.x,q.z-C.z))/1.094;tt(h,q.x,q.y,q.z,Y,ee,d(N,-1.19,1.19),Math.min(d(N,.144,.194),H,(q.y-He-.503)/1.094),W)}};ie(-1),ie(1);const pe=(g,w,_,G,I,j,T,q)=>{const C=He+(G+_)/2,[E,L]=X(je,g,w),Z=He+_+.04;K(E,He+.28,L,E,Z,L,.029,.019);for(const U of[-1,1]){const[Q,re]=X(je,g+I*U*.45,w+j*U*.4);K(E,Z,L,Q,C,re,.017,.007)}const ee=new Vo(1,4),V=ee.getAttribute("position"),Y=U=>Math.sign(U)*Math.pow(Math.abs(U),.51);for(let U=0;U<V.count;U++){const Q=V.getX(U),re=V.getY(U),se=V.getZ(U),le=1+.047*Math.sin(Q*7+re*6+se*5+g*w),[ue,ce]=X(je,g+Y(Q)*I*le,w+T*re+Y(se)*j*le*(.94+.1*re));V.setXYZ(U,ue,C+(Y(re)*le+T*se*2)*(G-_)/2,ce)}ee.computeVertexNormals(),b.push(ee);const W=new R,H=new R;for(let U=0;U<q*O;U++){const Q=Math.floor(N()*V.count/3)*3;W.fromBufferAttribute(V,Q).lerp(H.fromBufferAttribute(V,Q+1),N()),W.lerp(H.fromBufferAttribute(V,Q+2),N()**2);const re=Math.atan2(W.x-E,W.z-L)+d(N,-.85,.85),se=Math.PI/2-(W.y-C)*1.8+d(N,-.7,.7),he=jt.smoothstep((W.y-C)/(G-_),.11,.46),le=zt(N,1).multiplyScalar(d(N,.55,1.22)+(W.y-C)*.45);le.multiply(new Qe(.71+1.85*he,.77+1.21*he,.78+.24*he)),tt(h,W.x,W.y,W.z,se,re,N()*6.28,d(N,.055,U%9===0?.19:.12),le)}};pe(9.55,-.91,.34,1.22,.72,.31,-.02,1300),pe(10.08,.92,.35,1.37,.73,.37,.02,1550),pe(11.15,-.93,.35,1.36,.73,.3,.015,1300),pe(11.55,.94,.35,1.48,.68,.36,-.03,1500);const qe=Ae(2202),[Oe,At]=X(je,9.66,-.94),Ze=He+1.99,[Ht,b0]=X(je,9.636,-.93);K(Ht,He+.28,b0,Oe,Ze,At,.055,.034);const v0=new sr(1,1,1,9),y0=v0.getAttribute("position");for(let g=0;g<y0.count;g++){const w=Math.floor(g/2)/9;y0.setXYZ(g,y0.getX(g)*.043*(1-w**3),.26*w-1.06*w*w,.45*(1-(1-w)**2))}v0.computeVertexNormals();const q0=new jo(v0,e.fronds),P0=Ae(2519);for(let g=0;g<86;g++){const w=g%5===0,_=w?d(P0,-1.65,-1.16):d(P0,-.41,.18),G=g*2.4,I=d(P0,-.42,.42),j=w?d(P0,.39,.69):d(P0,.7,1.14),q=-(je.cx*Math.sin(G)+je.cz*Math.cos(G))*(.45*Math.cos(_)-.8*Math.sin(_)),C=(j0.hw-.97)/Math.max(.01,q);tt(q0,Oe,Ze,At,_,G,I,Math.min(j,C),zt(P0,2).multiplyScalar(d(P0,.32,1.02)))}for(let g=0;g<290;g++)qe();for(const g of[-1,1]){const[w,_]=X(je,g<0?11.15:11.55,g*.94),G=He+2.44;K(w,He+.25,_,w,G,_,.046,.025);for(let I=0;I<8;I++){const j=I===0,T=d(qe,10,12.8),q=g*d(qe,.23,1),C=d(qe,3.24,3.61),[E,L]=j?X(je,g<0?10.48:11.06,g<0?-.17:.09):X(je,T,q),Z=j?g<0?3.5:3.38:C;K(w,G,_,E,Z,L,.021,.006),ge(E,Z,L,d(qe,.24,.43),240,2,h,.12,{col:()=>Zo(qe),frac:.027,sc:c,size:.054},qe)}}const W0=Ae(2521);for(const g of[-1,1]){const[w,_]=X(je,g<0?11.15:11.55,g*.94),[G,I]=X(je,g<0?10.35:10.83,g*.17),j=He+2.75;K(w,He+2.44,_,G,j,I,.018,.009);for(let T=0;T<7;T++){const q=.22+.13*T,C=[w+(G-w)*q,j-.31*(1-q),_+(I-_)*q],E=g<0?10.5:11,[L,Z]=X(je,E+d(W0,-.32,.32),g*(.64-.79*q+d(W0,-.14,.14))),ee=d(W0,2.82,3.13);K(...C,L,ee,Z,.008,.002);for(let V=0;V<56*O;V++){const Y=d(W0,.18,1);tt(h,C[0]+Y*(L-C[0]),C[1]+Y*(ee-C[1]),C[2]+Y*(Z-C[2]),d(W0,.3,2.95),V*2.4,W0()*6.28,d(W0,.068,.145),zt(W0,2).multiplyScalar(d(W0,.7,1.65)))}}}for(const g of[-1,1]){const w=so.a0+(g<0?1.7:1.1),[_,G]=X(je,w,g*(so.path+.14)),I=He+.49;K(_,He,G,_,I,G,.032,.019);for(let j=0;j<5;j++){const[T,q]=X(je,w+d(qe,-.35,.35),g*d(qe,.5,1.02)),C=I+d(qe,.08,g<0?.86:.49);K(_,I,G,T,C,q,.014,.005),ge(T,C,q,d(qe,.18,.32),118,2,h,.115,void 0,qe)}}const m0=Ae(3164),{from:ho,to:R0}=ao.lane,no=x0(R0,[R0[0]-ho[0],R0[1]-ho[1]]),To=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],O0=(g,w,_)=>{const[G,I]=X(no,-g,w);K(G,.359,I,G,_,I,.056,.039);const j=new di(.039,7,-Math.PI/2);return P.push(j.rotateX(-Math.PI/2).translate(G,_,I)),new R(G,_,I)},pt=[];for(const[g,[w,_,G,I]]of To.entries()){const j=O0(w,_,G+d(m0,-.04,.04)),{x:T,y:q,z:C}=j,E=g===1||g===3;E&&pt.push(j);for(let L=0;L<19;L++){const Z=.08+.081*L+d(m0,-.12,.12),ee=I*d(m0,.74,1.03)*(E?1-.195*Math.sin(Z)**2:1),V=zt(m0,2).multiplyScalar((E?.535:.445)-L*.011);V.r*=1.28,V.b*=1.21,!(!E&&L>=13)&&tt(u,T,q,C,-Z,2.4*L+g,.53*Math.sin(3*g+L),ee,V)}}const Xt=Ae(28002967),g0=(g,w,_,G,I)=>{const j=Xt()*Math.PI*2;for(let T=0;T<w;T++){const q=T/(w-1),C=_+G*q+d(Xt,-.13,.13),E=j+2.4*T+d(Xt,-.24,.24),L=d(Xt,-.64,.64),Z=I*d(Xt,.78,1),ee=zt(Xt,2).multiplyScalar(d(Xt,.218,.381));ee.r*=1.17+.43*q,ee.b*=1.22,tt(u,g.x,g.y,g.z,-C,E,L,Z,ee)}};for(const g of pt)g0(g,15,1.53,1.12,.471);g0(O0(1.424,1.454,.836),16,.27,1.93,.442),g0(O0(1.476,1.876,.923),16,.15,2.04,.475),g0(O0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*hn.length*3*32;for(let g=0;g<Z0*5;g++)m0();const Kt=new Float32Array(p.geo.getAttribute("position").count);p.geo.setAttribute("aSeed",new Un(Kt.fill(Z0),1));const Y0=k1.trees[0],[A0,L0]=Y0.point,ro=uo([h.mats,h.cols,b]);ge(A0,1.65,L0,.65,820,1,h,.08),ro(),J.push({x:A0,z:L0,r:.14});const Jt=(g=!1)=>uo([...[h,f,i,c,l,u,m,p,v,x,y,S].flatMap(w=>[w.mats,w.cols]),...g?[]:[J,ne],b,M,P,D,B,A.idx]),F=x0(E0.origin,E0.along),te=o.beds;let de,we=!1,Te=!1,ve=!1;for(let g=0;g<te.length;g++){const w=te[g];if(w.width<.3)continue;const[_,G]=ft(eo,w.x,w.z),I=_>.7&&_<2.2&&G<0&&G>-1.55,[j,T]=ft(je,w.x,w.z),q=w.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(T)<2.42,[C,E]=ft(F,w.x,w.z),L=w.lane==="cervantes"&&Math.abs(C-.72)<.1&&Math.abs(E+.6)<.1,Z=w.lane==="cervantes"&&Math.abs(C+1.08)<.1&&Math.abs(E+.6)<.1,ee=Math.abs(G+1.643)<.04,V=w.lane==="cervantes"&&Math.abs(_-1.44)<.04&&(ee||Math.abs(G+2.243)<.04),[Y,W]=ft(ut,w.x,w.z),H=w.lane==="cervantes"&&Y>-7.91&&Y<-4.59&&Math.abs(W-1.397)<.01;H&&(we=!0);const U=w.lane==="cervantes"&&Y>-7.31&&Y<-3.98&&Math.abs(W+1.403)<.01;U&&(Te=!0);const Q=w.lane==="cervantes"&&Y>-8.51&&Y<-7.85&&Math.abs(W+1.404)<.01;Q&&(ve=!0);const re=H||U||Q?uo([b,h.mats,h.cols,i.mats,i.cols,l.mats,l.cols,p.mats,p.cols,S.mats,S.cols]):V?uo([b,h.mats,h.cols,l.mats,l.cols]):L||Z?uo([b,M,h.mats,h.cols,l.mats,l.cols]):q?Jt(!0):w.lane==="cervantes"&&(I||Hn(w.x,w.z))?Jt():void 0,he=w.lane==="cervantes"&&Math.abs(E+.6)<.1&&C>-1.8&&C<-1.4?uo([b,M,h.mats,h.cols,l.mats,l.cols]):void 0,le=te[g-1];le&&le.lane===w.lane&&Math.hypot(le.x-w.x,le.z-w.z)<.9;const ue=Math.floor(w.s/6.5)+(w.nx>0?100:0),ce=Ae(ue*7919+w.lane.length*31)(),Se=w.width,Ne=w.lane==="elena-north"&&w.nx<0&&w.s>28&&w.s<30,Fe=h.mats.length,ot=l.mats.length,Pt=p.mats.length,gt=Ne?uo([b,h.mats,h.cols,l.mats,l.cols,p.mats,p.cols]):void 0,n0=w.lane==="elena-north"&&w.nx<0&&w.s>33.2&&w.s<37.3?uo([b,h.mats,h.cols]):void 0;let Ut=0,i0=0,Qt=0;{const dt=Math.min(.42,Se*.55),Dt=[new Qe(.85,.8,.72),new Qe(.75,.22,.42),new Qe(.45,.3,.75),new Qe(.9,.55,.08)][Math.floor(Ae(ue*31+7)()*4)];Se>.8&&g%3===1&&ge(w.x,.45,w.z,Math.min(.5,Se*.4),180,0,h,.08),ge(w.x,.18,w.z,dt,150,0,h,.07,{col:()=>Dt.clone().multiplyScalar(d(a,.8,1.1)),frac:.16,sc:l,size:.026}),w.lane==="cervantes"&&Math.abs(Y+3.399)<.01&&Math.abs(W+1.402)<.01&&(de=b[b.length-1])}{const dt=w.lane==="garden"?He:0,Dt=-w.nz,Ot=w.nx;if(g%2===0&&Se>.35){const e0=new en(1,12,6,0,Math.PI*2,0,Math.PI/2);e0.scale(Math.min(.6,Se*.6),.2+.06*k(),.45),e0.rotateY(Math.atan2(w.nx,w.nz)),e0.translate(w.x,dt+.08,w.z),M.push(e0);const wt=Ae(g*977+ue)();if(wt<.5){const Tt=Math.min(.62,Se*.5)*d(k,.85,1.15);ge(w.x,dt+.14+Tt*.75,w.z,Tt,560,0,h,.095,k()<.35?{col:()=>new Qe(.9,.86,.8),frac:.06,sc:l,size:.02}:void 0,k),Ne&&Math.abs(w.s-29.25)<.1&&(Qt=4*Math.round(560*Math.sqrt(O)))}else if(wt<.72){Ut=l.mats.length;const Tt=wt>.56,It=Math.round(120*O);for(let l0=0;l0<It;l0++){const o0=k()*Math.PI*2,d0=Math.sqrt(k())*Math.min(.32,Se*.4),vt=w.x+Math.cos(o0)*d0,Rt=w.z+Math.sin(o0)*d0,Yt=d(k,.5,.9)*(1-d0*.8),ht=new Qe(d(k,.12,.2),d(k,.2,.28),d(k,.12,.18));tt(S,vt,dt+.1,Rt,d(k,-.35,.35)+(d0>.2?.2:0),k()*6.3,d(k,-.3,.3),Yt,ht),Tt&&k()<.45&&tt(l,vt+d(k,-.03,.03),dt+.1+Yt*.95,Rt+d(k,-.03,.03),k()*6,k()*6,k()*6,.022,new Qe(d(k,.32,.42),d(k,.2,.26),d(k,.62,.78)))}i0=l.mats.length}else{for(let It=0;It<16;It++){const l0=It/16*Math.PI*2+k()*.3,o0=It<5?d(k,.15,.4):d(k,.6,1.15),d0=new Qe(d(k,.17,.22),d(k,.26,.32),d(k,.22,.27));tt(p,w.x,dt+.16,w.z,-o0,l0,0,d(k,.75,1),d0)}J.push({x:w.x,z:w.z,r:.3})}}const u0=Math.round(d(k,2,6)*O);for(let e0=0;e0<u0;e0++){const wt=Se/2+.16+Math.pow(k(),2)*.4,Tt=d(k,-.35,.35),It=w.x-w.nx*wt+Dt*Tt,l0=w.z-w.nz*wt+Ot*Tt;k()<.7?tt(x,It,dt+.004,l0,-Math.PI/2+d(k,-.2,.2),k()*6.3,0,d(k,.025,.04),Zo(k)):tt(y,It,dt+.006,l0,-Math.PI/2+d(k,-.25,.25),k()*6.3,0,d(k,.05,.08),new Qe(d(k,.45,.6),d(k,.3,.4),d(k,.12,.18)))}}if(ce<.2){const dt=.75+.35*Ae(ue*13)(),Dt=new Eo(.62,dt,Math.min(Se,.95)*.9);Dt.lookAt(new R(w.nx,0,w.nz)),Dt.translate(w.x,dt/2,w.z),b.push(Dt);const Ot=340;for(let u0=0;u0<Ot*O;u0++){const e0=a(),wt=d(a,-.3,.3),Tt=Math.min(Se,.95)*.45,It=e0<.35?d(a,-Tt,Tt):(e0<.7?-1:1)*(Tt-.002),l0=w.x-w.nz*wt+w.nx*It,o0=w.z+w.nx*wt+w.nz*It,d0=e0<.35?dt-.002:d(a,.05,dt);tt(f,l0,d0,o0,d(a,-1.5,1.5),a()*6.3,d(a,-1,1),.065*d(a,.8,1.2),zt(a,1))}}else if(ce<.62){if(g%2===0){const dt=Math.min(.55,Se*.55),Dt=ce<.52;ge(w.x,dt*.95,w.z,dt,160,0,h,.07,Dt?{col:()=>new Qe(d(a,.3,.4),d(a,.45,.55),d(a,.75,.9)),frac:.22,sc:l,size:.018}:{col:()=>new Qe(.75,d(a,.02,.06),.04),frac:.08,sc:l,size:.025})}}else if(ce<.8){if(g%2===0){const dt=Math.round(16*O);for(let Dt=0;Dt<dt;Dt++){const Ot=a()*Math.PI*2,u0=d(a,.3,1.1);tt(i,w.x+d(a,-.2,.2),d(a,.05,.3),w.z+d(a,-.2,.2),-u0,Ot,0,d(a,.22,.38),zt(a,0))}}}else if(ce<.88&&g%6===0&&Se>.6){for(let dt=0;dt<3;dt++){const Dt=dt/3*Math.PI*2+a(),Ot=d(a,.38,.5);ge(w.x+Math.cos(Dt)*.22,Ot*.95+d(a,0,.25),w.z+Math.sin(Dt)*.22,Ot,200,0,h,.075,{col:()=>new Qe(.9,.86,.78),frac:.05,sc:l,size:.02})}J.push({x:w.x,z:w.z,r:.35})}else ge(w.x,.18,w.z,.3,90,0,h,.07);if(n0){const dt=h.mats.length-Fe;n0();const Dt=24552800+Math.round(w.s*100),Ot=Ae(Dt),u0=Ae(Dt+1),e0=(vt,Rt,Yt)=>new R(w.x+w.nz*vt+w.nx*(Rt-1.45),Yt,w.z-w.nx*vt+w.nz*(Rt-1.45)),wt=(vt,Rt,Yt,ht)=>(K(vt.x,vt.y,vt.z,Rt.x,Rt.y,Rt.z,Yt,ht),Rt),Tt=wt(e0(d(Ot,-.13,.13),1.27,.361),e0(-.01,1.25,d(Ot,.43,.483)),.013,.009),It=[],l0=w.s>35&&w.s<35.5?.62:.376;for(let vt=0;vt<6;vt++){const Rt=l0*((vt+Ot())/3-1),Yt=d(Ot,1.072,1.33),ht=wt(Tt,e0(.59*Rt,Yt,d(Ot,.474,.612)),.008,.005);for(let Gt=0;Gt<3;Gt++){const s0=d(Ot,1.071,1.21)+.116*Gt,C0=.719+.074*Math.sin(4*(w.s+Rt))+.038*Gt-(vt%3===0&&!Gt?.147:0),V0=e0(Rt+d(Ot,-.106,.106),s0,C0+d(Ot,-.08,.074));It.push([ht,wt(ht,V0,.005,.0018)])}}const o0=new R,d0=vt=>{const[Rt,Yt]=It[vt%It.length];o0.lerpVectors(Rt,Yt,d(u0,.13,1));const ht=zt(u0,o0.y>.715?2:1).multiplyScalar(d(u0,.24,.48));return ht.r*=1.43,ht};for(let vt=0;vt<dt;vt++){const Rt=d0(vt);tt(h,o0.x,o0.y,o0.z,d(u0,.48,2.48),vt*2.4,d(u0,-.87,.87),d(u0,.093,.159),Rt)}for(let vt=ot;vt<l.mats.length;vt++)vt>=Ut&&vt<i0||(l.cols[vt]=d0(vt-ot),l.mats[vt].setPosition(o0))}if(gt){const dt=h.mats.length-Fe,Dt=l.mats.length-ot,Ot=p.mats.length-Pt;gt();const u0=2461+Math.round(w.s*100),e0=Ae(u0),wt=Ae(u0+3172),Tt=(ht,Gt,s0)=>new R(w.x+w.nz*ht+w.nx*(Gt-1.45),s0,w.z-w.nx*ht+w.nz*(Gt-1.45)),It=(ht,Gt,s0,C0)=>(K(ht.x,ht.y,ht.z,Gt.x,Gt.y,Gt.z,s0,C0),Gt),l0=Qt?.614:w.s>29?.53:w.s<28.4?.668:.441,o0=Tt(0,1.275,0),d0=It(o0,Tt(.018,1.275,l0*.46),.023,.015),vt=[],Rt=Qt?8:4;for(let ht=0;ht<Rt;ht++){const Gt=ht*2.4+.5,s0=Qt&&ht===1,C0=Qt?-.196:w.s<28.4?-.137:0,V0=It(d0,Tt(s0?-.455:C0+.202*Math.cos(Gt),1.234+.095*Math.sin(Gt),s0?.355:l0*d(e0,.69,.89)),.011,.006);for(let F0=0;F0<(Qt?5:4);F0++){const io=Gt+d(e0,-1.08,1.08),mo=s0?d(e0,.261,.408):F0===0?d(e0,.26,.345):l0*d(e0,.79,1.04),Es=s0?-.56-F0*.114:C0+d(e0,.284,.429)*Math.cos(io),La=1.221+d(e0,.111,.151)*Math.sin(io),as=s0&&F0>=3?1.319:La,zn=Qt&&!s0&&!F0?Tt(-.425+.069*ht,1.061+.019*Math.sin(io),mo-.092):Tt(Es,as,mo);vt.push([V0,It(V0,zn,.004,.0015)])}}const Yt=new R;for(const[ht,Gt]of[[h,dt],[f,Qt],[l,Dt]])for(let s0=0;s0<Gt;s0++){const[C0,V0]=vt[s0%vt.length],F0=ht===l;Yt.lerpVectors(C0,V0,d(wt,F0?.85:.14,1));const mo=(Yt.y>l0*.82&&wt()<.13?new Qe(.249,.259,.069):new Qe(.072,.096,.039)).multiplyScalar(d(wt,.57,1.55)),Es=F0?.021:Qt?d(wt,.066,.11):d(wt,.082,.136);tt(ht,Yt.x,Yt.y,Yt.z,d(wt,.34,2.22),s0*2.4,d(wt,-.93,.93),Es,mo)}for(let ht=0;ht<Ot;ht++){const Gt=new Qe(.115,.154,.044).multiplyScalar(d(wt,.78,1.43));tt(p,o0.x,.198,o0.z,-d(wt,.27,.94),ht*2.4,0,d(wt,.165,.238),Gt)}}if(he){he();const dt=Ae(25392463),Dt=Ae(24632539),Ot=(d0,vt,Rt)=>{const[Yt,ht]=X(F,d0,vt);return new R(Yt,Rt,ht)},u0=new Eo(2,2,2,12,9,6).toNonIndexed(),e0=u0.getAttribute("position"),wt=new R,Tt=new R;for(let d0=0;d0<e0.count;d0++){wt.fromBufferAttribute(e0,d0),Tt.copy(wt).clampScalar(-.73,.73),wt.sub(Tt).setLength(.27).add(Tt);const{x:vt,y:Rt,z:Yt}=wt,Gt=.356+(1.125-.071*vt+.029*Math.sin(6*vt+2*Yt)+.015*Math.sin(13*vt-4*Yt)-.356)*(.5+.5*Rt),s0=jt.smoothstep(Gt,.51,.67),C0=-.872+.153*Yt+s0*(.061*Yt-.055+.013*Math.sin(8*vt+5*Rt)),V0=Ot(-2.074+.49*vt+.008*Math.sin(5*Rt+3*Yt),C0,Gt);e0.setXYZ(d0,V0.x,V0.y,V0.z)}u0.computeVertexNormals(),b.push(u0);const It=new Co,l0=new R,o0=new R;for(let d0=0;d0<e0.count;d0+=3){It.setFromAttributeAndIndices(e0,d0,d0+1,d0+2).getNormal(l0);const Rt=-(l0.x*F.cx+l0.z*F.cz)<-.65?530:2450,Yt=Math.floor(It.getArea()*Rt*Math.sqrt(O)+dt());for(let ht=0;ht<Yt;ht++){if(o0.lerpVectors(It.a,It.b,dt()).lerp(It.c,1-Math.sqrt(dt())),o0.y<.54)continue;const Gt=zt(dt,1).multiplyScalar(d(dt,.78,1.52)+.43*l0.y);Gt.r*=1.45,Gt.b*=.78;const s0=d(dt,.038,.067)*jt.smoothstep(o0.y,.53,.613);tt(f,o0.x,o0.y,o0.z,d(dt,.25,2.7),dt()*6.28,dt()*6.28,s0,Gt)}}for(const d0 of[-1.76,-1.974,-2.21,-2.406]){const vt=Ot(d0,-.473,.369),Rt=Ot(d0-.03,-.527,.908);K(vt.x,vt.y,vt.z,Rt.x,Rt.y,Rt.z,.014,.008);for(let Yt=0;Yt<5;Yt++){const ht=Ot(d0+d(Dt,-.114,.106),d(Dt,-.639,-.412),d(Dt,1.102,1.316));K(Rt.x,Rt.y,Rt.z,ht.x,ht.y,ht.z,.006,.002);for(let Gt=0;Gt<40*O;Gt++)o0.lerpVectors(Rt,ht,Math.sqrt(Dt())),tt(h,o0.x,o0.y,o0.z,d(Dt,.18,2.4),Gt*2.4,Dt()*6.28,d(Dt,.045,.083),zt(Dt,2).multiplyScalar(d(Dt,.73,1.37)));if(Yt%2===0)for(let Gt=0;Gt<5;Gt++)o0.lerpVectors(Rt,ht,d(Dt,.91,1)),tt(l,o0.x,o0.y,o0.z,Dt()*3,Gt*2.4,Dt()*6.28,d(Dt,.016,.026),new Qe(.39,.51,.92))}}}if(re==null||re(),V){const dt=Ae(ee?22652539:25392265),Dt=new Vo(1,3),Ot=Dt.getAttribute("position"),u0=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.69);for(let vt=0;vt<Ot.count;vt++){const Rt=u0(Ot.getX(vt)),Yt=u0(Ot.getY(vt)),ht=u0(Ot.getZ(vt)),Gt=.013*Math.sin(10*ht+4*Rt)+.009*Math.cos(9*Rt-3*ht),s0=(ee?.248-.094*ht:.435-.047*ht)+Gt,C0=ee?-.122+ht*.198:ht*.368,V0=ee?-.012:.096,[F0,io]=X(eo,_+Rt*((ee?.327:.389)+Gt),G+C0);Ot.setXYZ(vt,F0,V0+(.5+.5*Yt)*(s0-V0),io)}Dt.computeVertexNormals(),b.push(Dt);const e0=new Co,wt=new R,Tt=new R,It=new R,l0=new R,o0=new R,d0=new U0;for(let vt=0;vt<Ot.count;vt+=3){e0.setFromAttributeAndIndices(Ot,vt,vt+1,vt+2).getNormal(wt);const Rt=-wt.x*eo.ax-wt.z*eo.az,Yt=Math.floor(2350*Math.sqrt(O)*e0.getArea()*Math.max(.12,Rt,.88*wt.y)+dt());for(let ht=0;ht<Yt;ht++){if(Tt.lerpVectors(e0.a,e0.b,dt()).lerp(e0.c,1-Math.sqrt(dt())),Tt.y<(ee?.124:.185))continue;It.set(0,1,0),Math.abs(wt.y)>.94&&It.set(1,0,0),It.cross(wt).normalize().applyAxisAngle(wt,dt()*6.28).addScaledVector(wt,d(dt,.31,1.03)).normalize(),l0.crossVectors(It,wt).normalize().applyAxisAngle(It,d(dt,-.68,.68)),d0.makeBasis(l0,It,o0.crossVectors(l0,It));const Gt=zt(dt,2).multiplyScalar(d(dt,1.05,1.93)+.55*Math.max(0,wt.y));Gt.r*=1.38,Gt.b*=.71;const[,s0]=ft(eo,Tt.x,Tt.z),C0=Math.min(d(dt,.048,.076),.82*(-1.53-s0));f.add(d0.scale(o0.set(1.18*C0,C0,C0)).setPosition(Tt),Gt)}}}}if(we){const g=Ae(24632539),w=new Eo(2,2,2,22,8,6).toNonIndexed(),_=w.getAttribute("position"),G=new R,I=new R;for(let E=0;E<_.count;E++){G.fromBufferAttribute(_,E),I.copy(G).clampScalar(-.73,.73),G.sub(I).setLength(.27).add(I);const{x:L,y:Z,z:ee}=G,V=jt.smoothstep(-L,.53,1),Y=V*(1.075-.148*Z*Z-.079*ee*ee),H=.36+(1.22-.032*L+.047*Math.sin(6*L+1.8*ee)+.026*Math.sin(14*L-3*ee)-V*(.188+.039*Math.sin(14*L+2*ee))-.36)*(.5+.5*Z),U=jt.smoothstep(H,.515,.695),Q=1.172+.202*ee+U*(.043*ee-.036+.018*Math.sin(9*L+4*Z)),[re,se]=X(ut,-5.55+1.285*L-Y,Q);_.setXYZ(E,re,H,se)}w.computeVertexNormals(),b.push(w);const j=new Co,T=new R;for(let E=0;E<_.count;E+=3){j.setFromAttributeAndIndices(_,E,E+1,E+2).getNormal(T);const Z=-T.x*ut.cx-T.z*ut.cz<-.6?320:1900,ee=Math.floor(Z*j.getArea()*Math.sqrt(O)+g());for(let V=0;V<ee;V++){if(G.lerpVectors(j.a,j.b,g()).lerp(j.c,1-Math.sqrt(g())),G.y<.528)continue;const Y=zt(g,2).multiplyScalar(d(g,.63,1.31)+.26*T.y);Y.b*=.76;const W=d(g,.042,.074)*jt.smoothstep(G.y,.52,.61);tt(f,G.x,G.y,G.z,d(g,.24,2.58),g()*6.28,g()*6.28,W,Y)}}const q=Ae(28002463),C=Ae(24552463);for(const E of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[L,Z]=X(ut,E,1.56),[ee,V]=X(ut,E+.026,1.48),Y=.18*jt.smoothstep(-E,6.6,7.76),W=1.018-Y;K(L,.364,Z,ee,W,V,.016,.009);for(let H=0;H<5;H++){const[U,Q]=X(ut,E+d(q,-.145,.114),d(q,1.34,1.56)),re=d(q,1.23,1.446)-Y;K(ee,W,V,U,re,Q,.006,.002);for(let se=0;se<Math.round(31*O);se++){const he=Math.sqrt(C());tt(h,ee+he*(U-ee),W+he*(re-W),V+he*(Q-V),d(C,.2,2.41),se*2.4,C()*6,d(C,.041,.079),zt(C,2))}if(H===1||H===4)for(let se=0;se<4;se++){const he=E*11+H+se*2.0944+d(q,-.22,.22),le=se===3?.006:.03,ue=d(q,.022,.038)+(se===3?.025:0),ce=le*Math.cos(he),Se=le*Math.sin(he)-.014,Ne=ce*ut.ax+Se*ut.cx,Fe=ce*ut.az+Se*ut.cz;K(U,re,Q,U+Ne,re+ue,Q+Fe,.0016,.001),tt(l,U+Ne,re+ue,Q+Fe,Math.atan2(Math.hypot(Ne,Fe),ue),Math.atan2(Ne,Fe),0,d(q,.014,.019),new Qe(.37,.49,.85))}}}}const ke=g=>{const w=Ae(g?22652455:25392464),_=new Eo(2,2,2,g?14:30,7,6).toNonIndexed(),G=_.getAttribute("position"),I=new R,j=new R,T=W=>g?.387+.475*Math.exp(-(((W+8.49)/.337)**2))+.29*Math.exp(-(((W+7.86)/.265)**2)):.438+.43*Math.exp(-(((W+6.07)/.684)**2))+.391*Math.exp(-(((W+4.61)/.505)**2))+.078*Math.sin(5*W-1.58);for(let W=0;W<G.count;W++){I.fromBufferAttribute(G,W),j.copy(I).clampScalar(-.62,.62),I.sub(j).setLength(.38).add(j);const{x:H,y:U,z:Q}=I,re=g?-8.185+.785*H:-5.635+1.96*H,se=T(re)+.041*Math.sin(8*re+3*Q)+.019*Math.cos(13*re-7*Q),he=-.013+(.5+.5*U)*(se+.013),le=-1.363+.294*Q+.048*Math.sin(4*re+U)+.023*Math.sin(10*re+4*U)-.04*U*U,[ue,ce]=X(ut,re,le);G.setXYZ(W,ue,he,ce)}_.computeVertexNormals(),b.push(_);const q=new Co,C=new R,E=new R,L=new R,Z=new R,ee=new U0;for(let W=0;W<G.count;W+=3){q.setFromAttributeAndIndices(G,W,W+1,W+2).getNormal(C);const H=C.x*ut.cx+C.z*ut.cz,U=g?Math.abs(C.x*ut.ax+C.z*ut.az):0,Q=1730*Math.max(.125,H,.86*C.y,.84*U),re=Math.floor(q.getArea()*Q*Math.sqrt(O)+w());for(let se=0;se<re;se++){if(I.lerpVectors(q.a,q.b,w()).lerp(q.c,1-Math.sqrt(w())),I.y<.128)continue;E.set(0,1,0),Math.abs(C.y)>.94&&E.set(1,0,0),E.cross(C).normalize().applyAxisAngle(C,w()*6.28).addScaledVector(C,d(w,.29,1.19)).normalize(),L.crossVectors(E,C).normalize().applyAxisAngle(E,d(w,-.68,.68)),ee.makeBasis(L,E,Z.crossVectors(L,E));const he=d(w,.056,.092),le=zt(w,2).multiplyScalar(d(w,.85,1.57)+.43*C.y);le.b*=.81,f.add(ee.scale(Z.set(1.18*he,he,he)).setPosition(I),le)}}if(g)return;const V=Ae(24642265),Y=Ae(22652464);for(const W of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[H,U]=X(ut,W,-1.402),[Q,re]=X(ut,W+.023,-1.264),se=.67*T(W);K(H,-.012,U,Q,se,re,.014,.008);for(let he=0;he<5;he++){const le=W+d(V,-.17,.16),[ue,ce]=X(ut,le,d(V,-1.325,-1.018)),Se=T(le)+d(V,.02,.168);K(Q,se,re,ue,Se,ce,.006,.002);for(let Ne=0;Ne<Math.round(24*O);Ne++){const Fe=Math.sqrt(Y());tt(h,Q+Fe*(ue-Q),se+Fe*(Se-se),re+Fe*(ce-re),d(Y,.18,2.24),Ne*2.4,Y()*6,d(Y,.046,.085),zt(Y,2).multiplyScalar(d(Y,.91,1.57)))}if(he===1||he===4)for(let Ne=0;Ne<5;Ne++)tt(l,ue,Se,ce,V()*6,Ne*2.4,V()*6,d(V,.014,.025),new Qe(.75,d(V,.059,.153),.034))}}};Te&&ke(!1),ve&&ke(!0);const We=(g,w=z)=>{const _=new Us(g.map(([L,Z,ee])=>{const[V,Y]=X(je,L,Z);return new R(V,ee,Y)})),G=_.getLength(),I=g.length*3,j=10,T=new _a(_,I,1,j),q=T.getAttribute("position"),C=T.getAttribute("normal"),E=new R;for(let L=0;L<=I;L++){const Z=L/I;_.getPointAt(Z,E);const ee=_.getUtoTmapping(Z,Z*G)*(g.length-1),V=Math.min(g.length-2,Math.floor(ee)),Y=jt.lerp(g[V][3],g[V+1][3],ee-V);for(let W=0;W<=j;W++){const H=L*(j+1)+W,U=Y*(1+.075*Math.sin(6*Math.PI*W/j+3*Z));q.setXYZ(H,E.x+U*C.getX(H),E.y+U*C.getY(H),E.z+U*C.getZ(H))}}return w.push(T),_},$=[],oe=g=>We(g.map(([w,_,G,I])=>{const[j,T]=ft(je,A0+w,L0+_);return[j,T,G,I]}),$);oe([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const xe=[],$e=(g,w,_,G)=>{const I=new Vo(1,1),j=I.getAttribute("position");for(let T=0;T<j.count;T++){const q=j.getX(T),C=j.getZ(T),E=j.getY(T),L=G*(1+.08*Math.sin(5*q+3*C+12*g)+.06*Math.cos(6*C-4*E));j.setXYZ(T,A0+g+q*L,_+E*L*1.25,L0+w+C*L)}xe.push(I),b.push(I)};$e(.013,.014,1.605,.168);const st=Ae(23422540);for(let g=0;g<7;g++){const w=g*2.4,_=Math.sin(w),G=Math.cos(w);g<3&&oe([[0,.006,.228,.028],[_*.075,G*.075,.119,.026],[_*.125,G*.125,.067,.009]]);const I=d(st,1.17,1.39),j=.321+.029*Math.sin(2*w+.51)-.1*Math.max(0,_*ut.cx+G*ut.cz-.55),T=_*j+.042,q=G*j+.064;oe([[.014,.01,.94+g*.015,.033],[_*.16,G*.16,1.033+g*.016,.021],[T,q,I,.008]]),$e(T,q,I+.086,.143+.012*Math.cos(3*w))}const Ee=1.432,et=new Vo(1,5).getAttribute("position");for(let g=0;g<et.count;g++){const w=et.getX(g),_=et.getY(g),G=et.getZ(g),I=.493+.027*Math.sin(10*w+4*G)+.022*Math.cos(13*G-7*_)-.063*_,j=Math.max(.459*_,-.28+.067*_);et.setXYZ(g,A0+.061+w*I,Ee+j,L0+.088+G*I)}const _e=new Co,Ge=new R,Ye=new R,xt=Math.min(1,Math.sqrt(.5/O)),kt=new R,ae=new R;for(let g=0;g<Math.round(650*O);g++){const w=3*Math.floor(st()*et.count/3);kt.fromBufferAttribute(et,w).lerp(ae.fromBufferAttribute(et,w+1),st()),kt.lerp(ae.fromBufferAttribute(et,w+2),1-Math.sqrt(st()));const _=Math.atan2(kt.x-A0,kt.z-L0),G=Math.acos(jt.clamp((kt.y-Ee)/.48,-1,1)),I=kt.clone().add(new R(kt.x-A0,kt.y-Ee,kt.z-L0).normalize().multiplyScalar(d(st,.044,.103))),j=.6*Math.max(0,(I.x-A0)*ut.cx+(I.z-L0)*ut.cz-.21);I.x-=j*ut.cx,I.z-=j*ut.cz;let T=1/0;for(const E of xe){const L=E.getAttribute("position");for(let Z=0;Z<L.count;Z+=3){_e.setFromAttributeAndIndices(L,Z,Z+1,Z+2).closestPointToPoint(I,Ge);const ee=Ge.distanceToSquared(I);ee<T&&(T=ee,Ye.copy(Ge))}}I.sub(Ye).clampLength(0,.196).add(Ye),K(Ye.x,Ye.y,Ye.z,I.x,I.y,I.z,.0035,.0016,$);const q=st()<.16,C=d(st,.68,1.25);for(let E=0;E<4;E++){ae.lerpVectors(Ye,I,.37+.21*E);const L=zt(st,2).multiplyScalar(C*(.56+E*.105));L.r*=1.46,L.b*=1.64,q&&E>=2?L.setRGB(.225,.063,.037).multiplyScalar(C):E===3&&st()<.21&&L.multiplyScalar(1.64),tt(h,ae.x,ae.y,ae.z,G*.46+d(st,-.36,.35),_+(E%2?1:-1)*d(st,.45,1.37),d(st,-.8,.8),d(st,.068,.106)*xt,L)}}const ze=Ae(2538),ye=Ae(2456),Pe=Ae(24581),Ce=Ae(24582),Ue=(g,w,_)=>{const G=g+d(Pe,-.026,.026),I=w?-2.522+d(ye,-.01,.01):(Math.abs(G)<.62?-3.207:-3.155)+d(Pe,-.009,.011),[j,T]=X(je,I+.009*G,G),q=w?d(ze,.158,.177):d(ze,.135,.235),C=w?q*_:.053+.086*_;K(j,0,T,j,C,T,.012,.006,z);const E=w?f:h,L=E.mats.length,Z=w?.58:.4,ee=w?.89:.84;ge(j,q,T,w?d(ye,.146,.162):.17,w?91:48,1,E,.048,void 0,ze);const V=Math.atan2(je.az,je.ax);b[b.length-1].translate(-j,-q,-T).rotateY(V).scale(Z,w?_*.87:.34,ee).rotateY(-V).translate(j,C,T);const Y=[];for(const H of[-1,1]){const U=new R(j,C*d(Pe,.54,.81),T),Q=Math.min(d(Pe,.131,.178),2.48-H*G),re=(le,ue,ce)=>new R(j+le*je.ax+H*ue*je.cx,ce,T+le*je.az+H*ue*je.cz),se=re(w?.058+H*.015:H*.023,Q*.53,C*d(Pe,1.02,1.35)),he=re(w?.046:H*.017,Q,C*d(Pe,1.14,1.52));for(const le of[new M1(U,se),new M1(se,he)]){const{start:ue,end:ce}=le;K(ue.x,ue.y,ue.z,ce.x,ce.y,ce.z,ue===U?.005:.003,ue===U?.003:.0013,z),Y.push(le)}}const W=new R;for(let H=L;H<E.mats.length;H++){const U=E.mats[H],Q=H-L;Q%9===8?W.set(j,C*d(Ce,.76,1),T):Y[Q%4].at(d(Ce,.08,1),W),U.setPosition(W);const re=Math.min(w?1.03:1.2,W.y/.066);U.scale(W.setScalar(re));const se=jt.smoothstep(U.elements[13],C*.65,C*1.28);E.cols[H].multiplyScalar(.57+.82*se),E.cols[H].r*=1.21+.55*se}};for(let g=0;g<22;g++){const w=2.39-g*.226+d(ye,-.016,.016),_=jt.smoothstep(Math.abs(w),.54,1.64);Ue(w,!0,d(ye,.15,.34)+.42*_),Ue(w,!1,d(ye,.28,.62))}const Xe=Ae(22032),Be=Ae(25381),Le=new R;for(const[g,w,_]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[G,I]=X(je,d(Xe,-2.955,-2.84),.36+(w-.36)*.36),[j,T]=X(je,g,w);K(G,0,I,j,_,T,.014,.003,z);for(let q=0;q<6;q++){const C=.38+q*.101,E=new R(G+(j-G)*C,_*C,I+(T-I)*C),L=d(Xe,-.115,.095),Z=(q%2?-1:1)*d(Xe,.085,.19),ee=E.clone().add(new R(L*je.ax+Z*je.cx,d(Xe,.075,.185),L*je.az+Z*je.cz));K(E.x,E.y,E.z,ee.x,ee.y,ee.z,.004,.0015,z);for(let V=0;V<Math.round(52*O);V++){Le.lerpVectors(E,ee,d(Be,.17,1));const Y=zt(Be,2).multiplyScalar(d(Be,.53,1.14));Y.b*=1.29,tt(h,Le.x,Le.y,Le.z,d(Be,.35,2.18),V*2.4+q,d(Be,-.65,.65),d(Be,.046,.093),Y)}}}{((G,I,j,T,q)=>{for(let C=0;C<q*O;C++){const E=k()*I,Z=(k()<.5?-1:1)*(j-.03-Math.pow(k(),3)*.4),ee=G.ox+G.ax*E+G.cx*Z,V=G.oz+G.az*E+G.cz*Z;k()<.62?tt(x,ee,T+.006,V,-Math.PI/2+d(k,-.45,.45),k()*6.3,d(k,-.3,.3),d(k,.04,.065),Zo(k).multiplyScalar(d(k,.85,1.25))):tt(y,ee,T+.012,V,-Math.PI/2+d(k,-.6,.6),k()*6.3,d(k,-.6,.6),d(k,.07,.11),new Qe(d(k,.42,.58),d(k,.28,.38),d(k,.1,.16)))}})(K0,go,z0,t0,64);const w=Ae(60613);((G,I,j,T,q,C)=>{for(let E=0;E<C;E++){const L=d(w,I,j),ee=(E%2===0?-1:1)*(T-d(w,.28,.8)),V=Math.round(d(w,7,15));for(let Y=0;Y<V;Y++){const W=Math.pow(w(),.7)*d(w,.16,.32),H=w()*Math.PI*2,U=L+Math.cos(H)*W*1.6,Q=Math.max(-T+.22,Math.min(T-.22,ee+Math.sin(H)*W)),re=G.ox+G.ax*U+G.cx*Q,se=G.oz+G.az*U+G.cz*Q;if(w()<.72)tt(x,re,q+.006+Y*4e-4,se,-Math.PI/2+d(w,-.3,.3),w()*6.3,d(w,-.25,.25),d(w,.075,.11),Zo(w).multiplyScalar(d(w,1,1.3)));else{const le=w()<.5?new Qe(d(w,.5,.62),d(w,.33,.42),d(w,.1,.15)):new Qe(d(w,.32,.42),d(w,.2,.26),d(w,.08,.12));tt(y,re,q+.02,se,-Math.PI/2+d(w,-.7,.7),w()*6.3,d(w,-.9,.9),d(w,.11,.16),le)}}}})(K0,1,go-.3,z0,t0,3)}const Me=[],ct=()=>{if(!Me.length)return;const g=Ae(31702974),w=new R,_=Math.atan2(-Nt.ax,-Nt.az);for(let G=0;G<Math.round(1888*O);G++){const[I,j]=Me[G%Me.length];w.lerpVectors(I,j,d(g,.06,1));const[T,q]=ft(Nt,w.x,w.z),C=Math.min(.79+T,-.18-T,-q-.97),E=Math.min(d(g,.145,.218),.83*C),L=(g()<.17?new Qe(.103,.154,.052):new Qe(.05,.079,.039)).multiplyScalar(d(g,.62,1.44)),Z=_+d(g,-1.3,1.3);ys.set(d(g,.92,2.97),Z,d(g,-1.06,1.06),"YXZ"),Ls.set(E*d(g,1.46,1.87),E,E),h.add(Rs.compose(w,Ia.setFromEuler(ys),Ls),L)}},Ft=(g,w,_)=>{const G=g<0,I=Ae(G?2363:2974),j=Ae(G?29742363:23632974),T=(L,Z,ee)=>{const[V,Y]=X(Nt,L,g*Z);return new R(V,ee,Y)},q=[],C=(L,Z,ee,V=0)=>{K(L.x,L.y,L.z,Z.x,Z.y,Z.z,ee,ee*.72);for(let Y=0;Y<V;Y++){const W=L.clone().lerp(Z,(Y+d(I,.27,.99))/V),[H,U]=ft(Nt,W.x,W.z),Q=H>.301,re=U*g<1.048,se=U*g+d(I,re?-.185:-.121,.132),he=!G&&W.y<2.64&&!re?Math.max(1.159,se):se,le=H+d(I,-.087,.104),ue=Q?W.y-d(I,.05,.151):re?Math.max(ao.gateway.top+.155-.145*(he/.98)**2,W.y+d(I,.036,.104)+.065*Math.sin(8*U)**4):W.y+d(I,-.108,.143),ce=T(Q?d(I,.32,.383):!G&&he>1.19?Math.min(le,-.03):le,he,ue);K(W.x,W.y,W.z,ce.x,ce.y,ce.z,.0034,.0014),q.push([W,ce,I()<.4&&ce.y>2.25])}return Z};if(G){const L=C(T(-.198,1.74,0),T(-.202,1.81,.52),.043),Z=C(L,T(-.216,1.762,.937),.031),ee=C(Z,T(-.213,1.32,1.32),.021),V=C(ee,T(-.223,1.22,1.87),.013),Y=C(V,T(-.152,1.31,2.285),.011),W=C(Z,T(-.224,1.914,1.56),.022),H=C(W,T(-.205,1.745,2.285),.013),U=Ae(31702363),Q=(le,ue,ce)=>{const Se=C(le,T(d(U,-.509,-.431),ue,ce),.011);for(let Ne=0;Ne<8;Ne++){const Fe=Ne*2.4+U(),ot=T(d(U,-.611,-.376),Math.max(1.089,ue+d(U,.184,.342)*Math.cos(Fe)),ce+d(U,.174,.331)*Math.sin(Fe)),Pt=le.clone().lerp(Se,d(U,.71,1));Me.push([Pt,C(Pt,ot,.005)])}};Q(ee,1.41,1.597),Q(V,1.306,1.911),Q(Y,1.772,2.134),Q(H,2.254,2.112),Q(W,1.858,1.711),Q(W,2.276,1.473),Q(W,2.649,1.884),Q(Z,2.115,1.034),C(H,T(.05,1.376,2.37),.009,8),C(H,T(.13,2.153,2.28),.008,7);const re=C(Y,T(.064,1.128,2.62),.01,6),se=C(re,T(.241,1.462,2.435),.008,6);C(se,T(.277,1.124,2.205),.006,7),C(re,T(-.021,1.345,2.712),.007,5);let he=re;for(const le of[.932,.745,.556,.367,.178,-.011,-.2]){const ue=ao.gateway.top+.08-.145*(le/.98)**2;he=C(he,T(.187+.012*Math.sin(le*6),le,ue+.009),.009,3),le===.745&&C(he,T(.383,.619,2.629),.004,3)}}else{const L=C(T(-.191,1.43,0),T(-.192,1.356,.72),.023),Z=C(L,T(-.193,1.536,1.53),.018),ee=C(Z,T(-.22,1.295,2.231),.013),V=C(ee,T(.005,1.16,2.555),.011,8);C(V,T(.091,1.167,2.353),.008,5),C(V,T(.015,1.576,2.68),.009,6);const Y=C(V,T(.176,.924,2.516),.007,2),W=C(Y,T(.197,.705,2.567),.006,3);C(W,T(.337,.34,2.65),.005,2),C(ee,T(-.122,1.77,2.448),.008,6),C(ee,T(.025,1.181,2.289),.007,6)}const E=new R;for(let L=0;L<w;L++){const[Z,ee]=q[L%q.length];E.lerpVectors(Z,ee,d(j,.195,1));const V=zt(j,L%5?1:2).multiplyScalar(d(j,.62,1.28)),[Y,W]=ft(Nt,E.x,E.z),H=Math.abs(W)<1.106&&Y<.329,U=H?d(j,.66,1.257):d(j,.45,2.67);tt(h,E.x,E.y,E.z,U,L*2.4,d(j,-.39,.39),d(j,.059,H?.105:.128),V)}for(let L=0;L<_;L++){const[Z,ee,V]=q[L%q.length],Y=V&&j()<(G?.67:.48);E.lerpVectors(Z,ee,d(j,Y?.78:.68,1));const W=Y?new Qe(d(j,.26,.55),d(j,.012,.04),d(j,.17,.38)):zt(j,1).multiplyScalar(d(j,.44,1));tt(c,E.x,E.y,E.z,j()*6,j()*6,j()*6,d(j,.021,Y?.043:.05),W)}},St=[];for(const g of o.climbers){const w=g.q[0]-g.p[0],_=g.q[1]-g.p[1],G=Math.hypot(w,_);if(G<1)continue;const I=w/G,j=_/G,[T,q]=Ko(...g.p),C=T>29&&T<29.6&&q<-1.7&&q>-2.1,E=T>8&&T<26.1&&Math.abs(q)<2.3||C?Jt():void 0,[L,Z]=ft(je,...g.p),ee=Math.hypot(L+3.384,Z-2.459)<.05&&Math.abs(G-17.1)<.05&&Math.abs(g.top-1.95)<.01,[V,Y]=ft(eo,...g.p),W=Math.abs(V-1.205)<.02&&Math.abs(Y+1.261)<.02,[H,U]=ft(ut,...g.p),Q=Math.abs(H+8.048)<.01&&Math.abs(U+1.904)<.01&&Math.abs(G-6)<.01,[re,se]=ft(no,...g.p),he=Math.abs(re+15.2)<.06&&Math.abs(G-4.664)<.02,le=(he||Math.abs(re+10.57)<.05&&Math.abs(G-4.5)<.01)&&se>1.8&&se<2.3&&g.base===void 0,ue=Math.max(1,Math.floor(G/3.2));for(let ce=0;ce<ue;ce++){const Se=a()>.8&&g.base===void 0;if(Se&&!Q&&!le)continue;const Fe=Se?le?he?2.649977:2.82019:3.48:(ce+.5)*(G/ue)+(g.base===void 0?d(a,-.6,.6):0),ot=Se?0:g.base===void 0?d(a,1.4,2.6):G,Pt=g.p[0]+I*(g.stemAt??Fe)+g.n[0]*.12,gt=g.p[1]+j*(g.stemAt??Fe)+g.n[1]*.12;if(n(Pt,gt,.05))continue;const n0=ee&&ce===0?Jt():void 0,Ut=g.top===2.42&&g.base===1.65&&Math.abs(ft(Nt,...g.p)[0]-.16)<.001,i0=h.mats.length,Qt=c.mats.length,dt=Ut?uo([P,h.mats,h.cols,c.mats,c.cols]):void 0,Dt=le?uo([P,h.mats,h.cols,c.mats,c.cols]):void 0,Ot=0;K(Pt-g.n[0]*.06,Ot,gt-g.n[1]*.06,Pt-g.n[0]*.04,g.top*.7,gt-g.n[1]*.04,.045,.028);const u0=Q?uo([P,h.mats,h.cols,c.mats,c.cols]):void 0;for(let wt=0;!Se&&wt<2;wt++){const Tt=d(a,-.5,.5);a(),K(Pt-g.n[0]*.04,g.top*.45,gt-g.n[1]*.04,Pt+I*Tt-g.n[0]*.03,g.top-d(a,.3,.6),gt+j*Tt-g.n[1]*.03,.018,.01)}const e0=Math.round(ot*62*O);for(let wt=0;wt<e0;wt++){const Tt=d(a,-.5,.5)*ot,It=Math.pow(a(),.7),l0=g.top+.2-It*(g.base===void 0?Math.min(2.4,g.top*.85):g.top-g.base)*(.55+.45*Math.cos(Tt*1.4));if(l0<.25)continue;const o0=.08+d(a,0,.3)*(1-It*.6)+(l0>g.top-.25?d(a,-.35,.05):0),d0=d(a,.14,.26),vt=a(),Rt=Math.round(d(a,14,26)),Yt=Zo(a);vt<.25&&Yt.setRGB(d(a,.42,.55),d(a,.01,.03),d(a,.08,.14));for(let ht=0;ht<Rt+14;ht++){const Gt=d(a,-1,1)*d0,s0=d(a,-1,.6)*d0,C0=d(a,-.4,1)*d0,V0=g.p[0]+I*(Fe+Tt+Gt)+g.n[0]*(o0+C0),F0=l0+s0,io=g.p[1]+j*(Fe+Tt+Gt)+g.n[1]*(o0+C0);if(F0<.15||n(V0,io,-.05)&&F0<2)continue;const mo=W&&ft(eo,V0,io)[0]<1.99?uo([h.mats,h.cols,c.mats,c.cols]):void 0;if(ht<Rt){const Es=Yt.clone().multiplyScalar(d(a,.8,1.15));tt(c,V0,F0,io,a()*6,a()*6,a()*6,d(a,.045,.07),Es)}else tt(h,V0,F0,io,a()*6,a()*6,a()*6,d(a,.08,.12),zt(a,1));mo==null||mo()}}if(Dt){const wt=Se?he?910:1036:h.mats.length-i0,Tt=Se?he?1329:1464:c.mats.length-Qt;Dt();const It=Ae(he?24612455:24552800),l0=(ht,Gt,s0)=>new R(g.p[0]+I*ht+g.n[0]*s0,Gt,g.p[1]+j*ht+g.n[1]*s0),o0=(ht,Gt,s0)=>K(ht.x,ht.y,ht.z,Gt.x,Gt.y,Gt.z,s0,.56*s0),d0=l0(Fe,-.01,.103),vt=l0(Fe,.91,.142);o0(d0,vt,.033);const Rt=[];for(const[ht,Gt]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const s0=Gt+(he?.93+.42*ht:0),C0=l0(Fe+ht*.38,s0*.79,.175);o0(vt,C0,.014);const V0=l0(Fe+ht,s0,d(It,.19,.27));o0(C0,V0,.009);for(let F0=0;F0<12;F0++){const io=C0.clone().lerp(V0,.08+F0/12),mo=io.clone().addScaledVector(new R(I,0,j),d(It,-.18,.18)).addScaledVector(new R(g.n[0],0,g.n[1]),d(It,.015,.16));mo.y+=d(It,-.205,.12),o0(io,mo,.0035),Rt.push([io,mo])}}const Yt=()=>{const ht=new R;for(let Gt=0;Gt<wt+Tt;Gt++){const s0=Gt>=wt,[C0,V0]=Rt[Gt%Rt.length];ht.lerpVectors(C0,V0,d(It,s0?.71:.06,1));const F0=s0?Zo(It).multiplyScalar(d(It,.36,.83)):zt(It,1).multiplyScalar(d(It,.66,1.04));s0&&(F0.g*=.6),tt(s0?c:h,ht.x,ht.y,ht.z,It()*6.28,It()*6.28,It()*6.28,s0?d(It,.022,.044):d(It,.082,.124),F0)}};Se?St.push(Yt):Yt()}if(dt){const wt=h.mats.length-i0,Tt=c.mats.length-Qt;dt(),Ft(Math.sign(ft(Nt,...g.p)[1]),wt,Tt)}if(u0){u0();const wt=Ae(24642265),Tt=Ae(25392196),It=(Rt,Yt,ht)=>new R(Pt+I*Rt+g.n[0]*(ht-.12),Yt,gt+j*Rt+g.n[1]*(ht-.12)),l0=(Rt,Yt,ht,Gt)=>K(Rt.x,Rt.y,Rt.z,Yt.x,Yt.y,Yt.z,ht,Gt),o0=It(0,g.top*.7,.08),d0=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],vt=new R;for(const Rt of d0){let Yt=o0;for(const[ht,[Gt,s0]]of Rt.entries()){const C0=It(Gt,s0,d(wt,.16,.24));l0(Yt,C0,.015-.002*ht,.013-.002*ht);const V0=ht===0?4:7;for(let F0=0;F0<V0;F0++){const io=Yt.clone().lerp(C0,(F0+.5)/V0),mo=It(Gt+d(wt,-.165,.173),s0+d(wt,-.155,.128),d(wt,.25,.46));l0(io,mo,.004,.0017);const Es=wt()<(s0>1.66?.42:.14),La=Math.round(28*O);for(let as=0;as<La;as++){vt.lerpVectors(io,mo,Math.sqrt((as+Tt())/La));const zn=zt(Tt,Tt()<.37?2:1).multiplyScalar(d(Tt,.72,1.48));tt(h,vt.x,vt.y,vt.z,d(Tt,.38,2.62),as*2.4,Tt()*6.28,d(Tt,.058,.11),zn)}if(Es)for(let as=0;as<Math.round(8*O);as++)vt.lerpVectors(io,mo,d(Tt,.72,1)),tt(c,vt.x,vt.y,vt.z,Tt()*6,Tt()*6,Tt()*6,d(Tt,.028,.054),new Qe(d(Tt,.65,.94),d(Tt,.045,.137),.027))}Yt=C0}}}if(!Se){for(const wt of[1.2,2,2.8]){if(Q||Dt||g.base!==void 0||wt>g.top-.15||wt<Ot+.3)continue;const Tt=g.p[0]+I*Fe+g.n[0]*.035,It=g.p[1]+j*Fe+g.n[1]*.035;A.obox(Tt,It,I,j,ot+.4,.008,wt-.004,wt+.004)}n0==null||n0(),ne.push({x:Pt,z:gt,kind:"cicada"})}}if(ee){const ce=Ae(2203),Se=Ae(22033),Ne=Math.atan2(g.n[0],g.n[1]),Fe=(ot,Pt,gt,n0=!1)=>{const Ut=We(ot.map(([Qt,dt],Dt)=>{const[Ot,u0]=ft(je,g.p[0]+I*Qt+g.n[0]*.094,g.p[1]+j*Qt+g.n[1]*.094);return[Ot,u0,dt,Pt*.79**Dt]})),i0=ot[0][0]>2.5;for(let Qt=gt;Qt<ot.length;Qt++)for(let dt=0;dt<4;dt++){const Dt=Ut.getPoint((Qt-1+(dt+.85)/4)/(ot.length-1)),Ot=(dt%2?-1:1)*d(Se,.041,.133),u0=d(Se,.014,.06),e0=Dt.clone().add(new R(I*Ot+g.n[0]*u0,d(Se,-.17,.08),j*Ot+g.n[1]*u0));K(Dt.x,Dt.y,Dt.z,e0.x,e0.y,e0.z,.005,.0018,z);for(let wt=0;wt<Math.round(17*O);wt++){const{x:Tt,y:It,z:l0}=Dt.clone().lerp(e0,ce());n0&&wt%5===0&&tt(c,Tt,It,l0,ce()*6,ce()*6,ce()*6,.051,Zo(ce));const o0=wt%3?2.68:.42;tt(h,Tt,It,l0,o0+d(ce,-.24,.24),Ne+d(ce,-.42,.42),d(ce,-1.18,1.18),d(ce,.094,i0?.188:.158),zt(ce,1).multiplyScalar(d(ce,.21,i0?.57:.76)))}}};Fe([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Fe([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Fe([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Fe([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Fe([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Fe([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Fe([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Fe([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Fe([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Fe([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Fe([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Fe([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}E==null||E()}const bt=(g,w,_,G,I,j=!1)=>{if(n(g,w,.3))return;const T=Ae(Math.round(g*1009+w*1709)),q=Ae(Math.round(w*1777+g*379)),C=new R(g+d(T,-.14,.14),_*.49,w+d(T,-.14,.14));j&&(C.y=2.69),K(g,j?-.02:0,w,C.x,C.y,C.z,.16,.11);const E=I?6:5;for(let L=0;L<=E;L++){const Z=L*2*Math.PI/E+d(T,-.25,.25),ee=L===E?0:G*d(T,.36,.52),V=new R(g+Math.cos(Z)*ee,_*(L===E?.87:d(T,.65,.78)),w+Math.sin(Z)*ee);if(j&&L<E){const[,Y]=ft(ut,V.x,V.z),W=jt.smoothstep(Y,-2.12,-1.34);V.y+=W*(.285+.033*Math.sin(3.7*Z)),V.x-=.11*W*ut.cx,V.z-=.11*W*ut.cz}K(C.x,C.y,C.z,V.x,V.y,V.z,.084,.043);for(let Y=0;Y<6;Y++){const W=Z+Y*2.4,H=G*d(T,.11,.27),U=V.clone().add(new R(H*Math.cos(W),G*d(T,-.025,.21),H*Math.sin(W)));K(V.x,V.y,V.z,U.x,U.y,U.z,.034,.012);const Q=G*d(T,.14,.21),re=j&&L<E?.68+.055*Math.sin(W*3.7):.82;me(U.x,U.y,U.z,Q*re,.84);for(let se=0;se<18;se++){const he=se*2.4+W,le=(se+.5)/9-1,ue=Math.sqrt(1-le*le),ce=new R(Math.cos(he)*ue,le*.84,Math.sin(he)*ue).multiplyScalar(Q);j&&L<E&&(ce.multiplyScalar(.93+.1*Math.cos(7*he)),ce.y+=Q*.09);const Se=U.clone().addScaledVector(ce,.53),Ne=U.clone().add(ce);K(U.x,U.y,U.z,Ne.x,Ne.y,Ne.z,.011,.004);for(let Fe=0;Fe<Math.ceil(6+6*O);Fe++){const ot=Ne.clone().lerp(Se,q()*.42);tt(h,ot.x,ot.y,ot.z,d(q,.55,2.25),Math.PI/2-he+d(q,-1.35,1.35),d(q,-.75,.75),d(q,.1,.18),zt(q,Y%3===0?2:0))}}}}return J.push({x:g,z:w,r:.3}),ne.push({x:g,z:w,kind:"cicada"}),C},nt=(g,w,_)=>{const G=g+d(a,-.4,.4),I=w+d(a,-.4,.4);K(g,0,w,G,_,I,.26,.2,D),K(G,_-.6,I,G,_+.15,I,.3,.34,D);const j=26;for(let T=0;T<j;T++){const q=T%3===0,C=q?d(a,.35,.75):d(a,-.45,.1),E=T*2.399+a()*.25;tt(m,G,_+(q?.12:0),I,C,E,d(a,-.15,.15),(q?.75:1)*d(a,.9,1.15),zt(a,2))}J.push({x:g,z:w,r:.35})},rt=(g,w,_)=>{K(g,0,w,g,_*.3,w,.12,.1);const G=new ko(.06,.5,_-.7,10,6),I=G.getAttribute("position");for(let T=0;T<I.count;T++){const q=I.getY(T)/(_-.7)+.5,C=Math.sin(Math.min(1,(1-q)*1.25)*Math.PI*.5)*.5+.04,E=Math.atan2(I.getZ(T),I.getX(T)),L=C*(.9+.15*Math.sin(E*5+q*9));I.setXYZ(T,Math.cos(E)*L,I.getY(T),Math.sin(E)*L)}G.computeVertexNormals(),G.translate(g,.7+(_-.7)/2,w),b.push(G);const j=Math.round(1700*O);for(let T=0;T<j;T++){const q=a(),C=.6+q*(_-.6),E=.55*Math.sin(Math.min(1,(1-q)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,L=a()*Math.PI*2;tt(f,g+Math.cos(L)*E,C,w+Math.sin(L)*E,d(a,-1.2,0),L+Math.PI/2,d(a,-.5,.5),d(a,.13,.18),zt(a,1))}},[be,Ie]=X(je,-2.93,-.24);if(!n(be,Ie,.3)){const g=Ae(22031),w=E=>{const L=We(E),Z=z[z.length-1],{radialSegments:ee,tubularSegments:V}=Z.parameters,Y=Z.getAttribute("position"),W=Y.count-ee-1,H=new _o,U=[];for(let Q=1;Q<ee-1;Q++)U.push(0,Q+1,Q);return H.setFromPoints(Array.from({length:ee},(Q,re)=>new R().fromBufferAttribute(Y,W+re))),H.setIndex(U),H.computeVertexNormals(),z.push(H),{limb:L,steps:V,tube:Z}},{tube:_}=w([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),G=_.getAttribute("position"),I=_.getAttribute("normal"),j=_.getAttribute("uv");for(let E=0;E<G.count;E++){const L=G.getY(E),Z=I.getX(E),ee=I.getZ(E),V=Z*je.cx+ee*je.cz,Y=Z*je.ax+ee*je.az;if(j.setXY(E,-2+.112*Y,.112*V),L<=.01||L>=1.95)continue;const W=(Q,re)=>1-jt.smoothstep(Math.abs(L-Q),0,re),H=.025*W(.68,.66)-.017*W(1.42,.49),U=.021*W(.11,.21)+.009*W(.79,.17)+(.009+.021*Math.max(0,Y+.35*V))*W(1.26,.24)+.012*W(1.8,.15);G.setXYZ(E,G.getX(E)+Z*U+je.cx*H,L,G.getZ(E)+ee*U+je.cz*H)}w([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),w([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),w([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),w([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const T=Ae(22034),q=new R,C=(E,L,Z)=>{const{limb:ee,steps:V}=w([E,L,Z]),Y=[];for(let H=0;H<11;H++){const U=ee.getPointAt(1-Math.floor((10-H)/2)/V),Q=H*2.4+g(),re=d(g,.083,.235),se=U.clone().add(new R(re*Math.sin(Q),d(g,-.08,.2),re*Math.cos(Q)));K(U.x,U.y,U.z,se.x,se.y,se.z,.009,.003,z),Y.push([U,se])}const W=Math.round(162*O)+Math.round(59*O);for(let H=0;H<W;H++){const[U,Q]=Y[H%Y.length];q.lerpVectors(U,Q,d(T,.56,1));const re=Math.atan2(Q.x-U.x,Q.z-U.z)+2.4*Math.floor(H/Y.length),se=jt.smoothstep(q.y,2.58,3.32),he=zt(T,1).multiplyScalar(d(T,.24,.55)+.19*se);he.r*=1.1,he.b*=1.94,tt(h,q.x,q.y,q.z,d(T,.9,2.67),re,d(T,-.72,.72),d(T,.13,.222),he)}};C([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),C([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),C([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),C([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),C([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),C([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),C([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),C([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),C([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),C([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}bt(-149.3,37,4.6,2.6,!0),bt(-147.2,42.8,4.2,2.4,!0),bt(-168.46,11.7,6,3.4,!1),bt(-163,15.9,5.2,3,!1),bt(-175.35,7,4.4,3,!0);const Ve=bt(-158.37,62.56,4,2.2,!0,!0);bt(-139,47,5,3,!1),bt(-166.5,79.7,4.2,2.4,!0);const lt=Jt();nt(-188.4,75.6,9),lt();for(const[g,w,_]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])nt(g,w,_);for(const[g,w,_]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])rt(g,w,_);const at=(g,w,_)=>{for(let I=0;I<34;I++){const j=I/34,T=.15+j*1.15,q=new Qe(d(a,.1,.14),d(a,.2,.25),d(a,.15,.19));tt(p,g,.04,w,-T,I*2.399+a()*.2,0,_*(1.05-j*.45)*d(a,.9,1.1),q)}J.push({x:g,z:w,r:.35*_+.2})},it=(g,w,_=1)=>{for(let G=0;G<12;G++){const I=a()*6.3,j=d(a,.1,.6);K(g,0,w,g+Math.sin(I)*Math.sin(j)*.5*_,Math.cos(j)*.5*_,w+Math.cos(I)*Math.sin(j)*.5*_,.012*_,.01*_),tt(p,g+Math.sin(I)*Math.sin(j)*.5*_,Math.cos(j)*.5*_,w+Math.cos(I)*Math.sin(j)*.5*_,-j-.2,I,d(a,-.3,.3),d(a,.5,.75)*_,zt(a,0))}for(let G=0;G<4;G++){const I=g+d(a,-.25,.25),j=d(a,.85,1.1)*_,T=w+d(a,-.25,.25);K(g,0,w,I,j,T,.009*_,.005*_),tt(l,I,j,T,0,a()*6,1.4,.06,new Qe(.8,.28,.03))}J.push({x:g,z:w,r:.4})};nt(-169.9,11.6,5.4),nt(-169.7,28.4,4.3),it(-178.87,26.5,2.4),it(-178.15,26.19,2.1),it(-172.2,28.4),at(-178,28.1,.75),at(-183.1,12.5,.9),at(-169.4,12.2,.7);const Ke=(g,w,_,G,I,j,T=0,q=0)=>{const C=Math.hypot(_-g,G-w),E=(_-g)/C,L=(G-w)/C,Z=new Eo(C-T,I-.08,j-.1);if(q>0){const V=Z.getAttribute("position");for(let Y=0;Y<V.count;Y++)V.getX(Y)<0&&V.setX(Y,V.getX(Y)+q)}Z.rotateY(-Math.atan2(L,E)),Z.translate((g+_-T*E)/2,(I-.08)/2,(w+G-T*L)/2),b.push(Z);const ee=Math.round(C*j*260*O);for(let V=0;V<ee;V++){const Y=d(a,0,C-T),W=a();let H=d(a,-.5,.5)*j,U=d(a,.05,I);W<.4?U=I+d(a,-.04,.02):H=(W<.7?-.5:.5)*j+d(a,-.03,.03);const Q=Y<q?uo([f.mats,f.cols]):void 0;tt(f,g+E*Y-L*H,U,w+L*Y+E*H,d(a,-1.5,1.5),a()*6.3,d(a,-1,1),.07*d(a,.8,1.2),zt(a,1)),Q==null||Q()}for(let V=.3;V<C-T;V+=.6)J.push({x:g+E*V,z:w+L*V,r:j*.5+.05})};for(const[g,w,_]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const G=g<=.2?Jt(!0):void 0,I=g===3.1?4.75-g:0;Ke(...X(ut,g,1.23),...X(ut,w,1.23),_,.59,0,I);for(let j=g+.28;j<w;j+=.47){const[T,q]=X(ut,j,1.11),C=j<g+I?Jt(!0):void 0;ge(T,_-.1,q,.24,95,0,h,.072,{col:()=>new Qe(.36,.45,.84),frac:.24,sc:l,size:.043}),C==null||C()}G==null||G()}{const g=Ae(22862540),w=new Eo(2,2,2,27,9,6).toNonIndexed(),_=w.getAttribute("position");for(let se=0;se<_.count;se++){const he=_.getX(se),le=_.getY(se),ue=_.getZ(se),ce=jt.smoothstep(le,.35,1),Se=1-jt.smoothstep(he,-1,-.74),Ne=1.63+1.49*he+Se*(.093*ue*ue+.06*ce),Fe=jt.smoothstep(Ne,2.02,3.1),ot=1.29-.15*Se+.044*Math.sin(Ne*5+ue)+.024*Math.cos(13*Ne-ue)-.047*ue*ue,Pt=jt.lerp(ot,1.46,Fe),gt=le===-1?-.01:.24+(Pt-.24)*(.5+.5*le),n0=jt.clamp(.235+.2*Ne,.425,.835),Ut=1-jt.smoothstep(gt-n0,.03,.35),i0=1.284+ue*(.235-.042*ce-.046*Se)+.013*Math.sin(9*Ne+le),Qt=jt.lerp(i0,1.23+.245*ue,Fe),dt=jt.lerp(Qt,.984+.009*Math.sin(13*Ne),Ut*Math.max(0,-ue)),[Dt,Ot]=X(ut,Ne,dt);_.setXYZ(se,Dt,gt,Ot)}w.computeVertexNormals(),b.push(w);const G=new R,I=new R,j=new R,T=new R,q=new R,C=new R,E=new R,L=new U0,Z=new R,ee=new R,V=Ae(25402286),Y=Ae(22862541),W=new Co(G,I,j);for(let se=0;se<_.count;se+=3){G.fromBufferAttribute(_,se),I.fromBufferAttribute(_,se+1),j.fromBufferAttribute(_,se+2),W.getNormal(T);const he=-T.x*ut.cx-T.z*ut.cz,le=-T.x*ut.ax-T.z*ut.az,ue=Math.max(.08,he,le*1.52,T.y*.55),ce=Math.floor(685*Math.sqrt(O)*W.getArea()*ue+g());for(let Se=0;Se<ce;Se++){E.lerpVectors(G,I,g()).lerp(j,1-Math.sqrt(g()));const[Ne,Fe]=ft(ut,E.x,E.z);if(E.y<Math.min(.87,Math.max(.45,.26+.2*Ne)))continue;C.set(0,1,0),Math.abs(T.y)>.94&&C.set(1,0,0),C.cross(T).normalize().applyAxisAngle(T,V()*Math.PI);const ot=jt.smoothstep(E.y,.58,1.37),Pt=jt.smoothstep(Ne,2.16,3.1),gt=jt.smoothstep(Ne,.31,2.95)*(.36+.64*ot),n0=zt(V,V()<.26+.55*gt?2:1).multiplyScalar((d(V,.86,1.51)+.28*ot)*(1+.19*gt));n0.r*=1+.28*ot+.21*gt,n0.b*=1-.14*ot-.17*gt;for(const Ut of[-1,1]){q.copy(C).multiplyScalar(Ut).addScaledVector(T,d(V,.27,.83)),q.y+=d(V,-.21,.16)+.25*ot,q.normalize(),Z.crossVectors(q,T).normalize().applyAxisAngle(q,d(V,-.62,.62)),L.makeBasis(Z,q,ee.crossVectors(Z,q));const i0=.89*(Fe-.921);L.scale(ee.setScalar(Math.min(i0,d(V,.049-.01*Pt,.09-.025*Pt)))).setPosition(E),f.add(L,n0.clone().multiplyScalar(d(V,.79,1.18)))}if(E.y>1.01&&Fe<1.26&&Y()<.031){const Ut=new Qe(.35,.48,.91).multiplyScalar(d(Y,.81,1.13));for(let i0=0;i0<4;i0++)tt(l,E.x,E.y,E.z,Y()*6,i0*2.4,Y()*6,d(Y,.024,.043),Ut)}}}const H=new Eo(2,2,2,20,9,5).toNonIndexed(),U=H.getAttribute("position");for(let se=0;se<U.count;se++){const he=U.getX(se),le=U.getY(se),ue=U.getZ(se),ce=4.033+.941*he,Se=jt.smoothstep(ce,3.1,3.44),Ne=jt.smoothstep(ce,3.77,4.38),Fe=Ne*Math.sin(Math.PI*jt.clamp((ce-3.77)/1.31,0,1)),ot=ue*ue*jt.smoothstep(le,.48,1),gt=.588+(1.46+Se*(.029+.019*Math.sin(ce*9+ue)-.043*ot)+Fe*(.21-.109*ot+.016*Math.cos(21*ce))-.588)*(.5+.5*le),n0=jt.smoothstep(gt,.845,1.22),i0=1.23+(.245+Se*(.009*Math.sin(ce*11+le)-.046*ot)+Fe*(.02-.08*le*le))*ue+Se*(.042-.018*Ne)*(1-n0),[Qt,dt]=X(ut,ce,i0);U.setXYZ(se,Qt,gt,dt)}H.computeVertexNormals(),b.push(H);const Q=Ae(22862544),re=Ae(22862555);for(let se=0;se<U.count;se+=3){W.setFromAttributeAndIndices(U,se,se+1,se+2),W.getNormal(T);const he=-T.x*ut.cx-T.z*ut.cz,le=Math.max(0,he,T.y*.36),ue=Math.floor(1990*Math.sqrt(O)*W.getArea()*le+Q());for(let ce=0;ce<ue;ce++){E.lerpVectors(G,I,Q()).lerp(j,1-Math.sqrt(Q()));const[Se,Ne]=ft(ut,E.x,E.z);if(E.y<.865)continue;const Fe=jt.smoothstep(Se,3.82,4.49),ot=d(Q,.042,.067)+Fe*d(Q,.009,.032),Pt=Math.min(ot,.88*(5.02-Se),.88*(Ne-.922));if(Pt<.029)continue;C.set(0,1,0),Math.abs(T.y)>.94&&C.set(1,0,0),C.cross(T).normalize().applyAxisAngle(T,Q()*6.28),q.copy(C).addScaledVector(T,d(Q,.36,1.12)),q.y+=d(Q,-.17,.56),q.normalize(),Z.crossVectors(q,T).normalize().applyAxisAngle(q,d(Q,-.58,.58)),L.makeBasis(Z,q,ee.crossVectors(Z,q)),L.scale(ee.setScalar(Pt)).setPosition(E);const gt=jt.smoothstep(E.y,.86,1.45),n0=jt.smoothstep(Se+.055*Math.sin(18*E.y),4.13,4.97),Ut=zt(Q,Q()<.81-.19*Fe?2:0);Ut.r*=1.31+.19*gt-.09*Fe,Ut.b*=.78-.09*gt+.12*Fe,Ut.multiplyScalar((d(Q,.94,1.82)+gt*.42)*(.8+.2*gt)*(1-.35*n0)),f.add(L,Ut),he>.55&&re()<Fe*(.13+.32*n0)*gt&&(q.applyAxisAngle(T,d(re,1.45,3.17)),Z.crossVectors(q,T).normalize(),L.makeBasis(Z,q,ee.crossVectors(Z,q)),L.scale(ee.setScalar(Pt*d(re,.72,.98))).setPosition(E),f.add(L,Ut.multiplyScalar(d(re,1.15,1.45))))}}}const yt=Ae(31702363),qt=[];for(const g of[-1,1]){const w=X(Nt,-.3,g*1.6),_=X(Nt,-3.7,g*1.6),G=g>0,I=f.mats.length;Ke(...w,..._,G?1.1:.74,.68),(w1=b.pop())==null||w1.dispose();const j=new Eo(2,2,2,32,7,8).toNonIndexed(),T=j.getAttribute("position");for(let Y=0;Y<T.count;Y++){const W=T.getX(Y),H=T.getY(Y),U=T.getZ(Y),Q=.5+.5*H,re=jt.smoothstep(W,.76,1),he=(G?.159+.056*jt.smoothstep(Q,.03,.21):.182+.021*Math.cos(14*W)-.082*H*H)*(1-.19*Q**7),le=(G?.375-.156*jt.smoothstep(Q,.07,.27):.36)*(1-W)/2+1.8*(1+W)+re*he*Math.sqrt(Math.max(0,1-U*U)),ue=G?1.63-.087*le-.061*U*U+.042*Math.sin(5*le+U)-.09*re:.135+.4*Math.exp(-((le-.68)**2)/.32)+.053*Math.sin(8*le)+.026*Math.cos(17*le+U),ce=jt.lerp(G?.448:-.009,ue,Q),[Se,Ne]=X(Nt,-le,1.6*g-U*he+.008*Math.sin(11*le+H));T.setXYZ(Y,Se,ce,Ne)}j.computeVertexNormals(),b.push(j);const q=new Co,C=new R,E=new R,L=new R,Z=new R,ee=new R(0,1,0);let V=I;for(let Y=0;Y<T.count;Y+=3){if(q.a.fromBufferAttribute(T,Y),q.b.fromBufferAttribute(T,Y+1),q.c.fromBufferAttribute(T,Y+2),q.getNormal(C),C.y<-.6)continue;const W=-g*(C.x*Nt.cx+C.z*Nt.cz),H=Math.max(.35,W,C.y*.81),U=Math.floor(575*Math.sqrt(O)*H*q.getArea()+yt());for(let Q=0;Q<U;Q++){if(E.lerpVectors(q.a,q.b,yt()).lerp(q.c,1-Math.sqrt(yt())),E.y<(G?.568:.039))continue;const[re,se]=ft(Nt,E.x,E.z);if(re>-.32)continue;Z.copy(Math.abs(C.y)>.95?new R(1,0,0):ee).cross(C).normalize().applyAxisAngle(C,yt()*Math.PI*2),L.copy(Z).addScaledVector(C,d(yt,.44,1.41)),L.y+=d(yt,-.48,.21),L.normalize(),Z.crossVectors(L,C).normalize().applyAxisAngle(L,d(yt,-.58,.58));const he=Math.min(3.6,Math.max(.6,Math.round(-re/.6)*.6)),le=re>-.87?.12:.389-Math.hypot(re+he,se-1.6*g),ue=Math.min(d(yt,.053,.091),le/1.1,(E.y-(G?.508:0))/1.1),ce=new U0().makeBasis(Z,L,Z.clone().cross(L)).scale(new R(ue,ue,ue)).setPosition(E),Se=zt(yt,yt()<.36?2:1).multiplyScalar(d(yt,.68,1.49));Se.r*=1.21,V<f.mats.length?(f.mats[V]=ce,f.cols[V++]=Se):qt.push([ce,Se])}}}Ke(Bt.x0+.6,Bt.z1-.55,Bt.x1-2.2,Bt.z1-.55,.85,.7),Ke(Bt.x0+.5,Bt.z0+.8,Bt.x0+.5,Bt.z1-2.6,.95,.7),Ke(Bt.x0+1.2,Bt.z0+.5,Bt.x1-3,Bt.z0+.5,.8,.6);{const g=(E,L,Z)=>{const[ee,V]=X(Nt,E,L);return new R(ee,Z,V)},w=(E,L,Z)=>{const ee=new Us(E),V=6*(E.length-1),Y=[],W=[],H=[],U=(L[0]+L[L.length-1])*.5;for(let he=0;he<=V;he++){const le=ee.getPoint(he/V),ue=Math.min(E.length-2,Math.floor(he/6)),ce=jt.lerp(L[ue],L[ue+1],he/6-ue);for(let Se=0;Se<Z;Se++){const Ne=Se*2*Math.PI/Z,Fe=.032*Math.sin(5*Ne+he*.113)+.022*Math.cos(9*Ne-he*.12),ot=ce*(1+Fe+.031*Math.sin(2.44*he+2*Ne));if(H.push(-2+U*Math.cos(Ne),U*Math.sin(Ne)),Y.push(le.x+ot*Math.cos(Ne),le.y+(he===0||he===V?0:.008*Math.sin(3*Ne+he)),le.z+ot*Math.sin(Ne)),he===V)continue;const Pt=he*Z+Se,gt=he*Z+(Se+1)%Z;W.push(Pt,Pt+Z,gt,gt,Pt+Z,gt+Z)}}const Q=V*Z,re=Q+Z;Y.push(...E[0].toArray(),...E[E.length-1].toArray());for(let he=0;he<Z;he++){const le=(he+1)%Z;W.push(re,he,le,re+1,Q+le,Q+he)}const se=new _o;se.setAttribute("position",new D0(Y,3)),H.push(-2,0,-2,0),se.setAttribute("uv",new D0(H,2)),se.setIndex(W),se.computeVertexNormals(),P.push(se)},_=g(-6.022,1.554,2.236),G=g(-5.93,1.078,2.84),I=g(-5.75,.55,3.5),j=g(-5.88,.046,4.39),T=g(-5.49,1.26,3.946);w([g(-7.567,1.724,-.051),g(-7.28,1.66,.6),g(-6.78,1.619,1.25),g(-6.36,1.58,1.75),_,G,I],[.202,.177,.161,.146,.142,.123,.109],20),w([G,g(-5.993,.71,3.491),j],[.086,.072,.054],12),w([_,g(-5.711,1.624,2.903),g(-5.638,1.463,3.268),T],[.107,.092,.074,.056],12);const q=Ae(31702974),C=(E,L,Z)=>{const ee=q()*6.28;for(let V=0;V<L;V++){const Y=V/(L-1),W=-2.49+2.69*Y+d(q,-.17,.17),H=ee+2.4*V+d(q,-.146,.146),U=Z*d(q,.69,1)*(1-.35*(1-Y)**4),Q=zt(q,2).multiplyScalar(d(q,.71,1.32)*(1-.57*Y));Q.r*=1.13+.89*Y**6,Q.b*=.78,tt(q0,E.x,E.y,E.z,W,H,d(q,-.36,.36),U,Q)}};C(I,104,1.175),C(j,87,1.034),C(T,78,.96)}{const g=Math.round(9e3*O);for(let w=0;w<g;w++){const _=d(a,Bt.x0+.9,Bt.x1-.3),G=d(a,Bt.z0+.9,Bt.z1-1);if(Kn(_,G))continue;const I=new Qe(d(a,.05,.1),d(a,.12,.2),d(a,.025,.045));tt(v,_,0,G,d(a,-.35,.35),a()*6.3,d(a,-.3,.3),d(a,.06,.11),I)}}for(const g of k1.trees.slice(1)){const[w,_]=g.point;K(w,0,_,w,g.trunk+.54,_,.065,.04),ge(w,g.trunk+g.crownHeight/2,_,g.crown/2,960,1,h,.076),J.push({x:w,z:_,r:.15})}for(const g of ls.cypresses)rt(g.at[0],g.at[1],g.height);for(const g of Ts.planters){const w=g.id===ls.lamp.bed?Jt(!0):void 0,_=(g.o[0]+g.o[1])/2;Ke(...X(eo,g.s[0],_),...X(eo,g.s[1],_),g.planting.height,.34);for(let G=g.s[0]+.2;G<g.s[1];G+=.37){const[I,j]=X(eo,G,_),T=g.id==="elena-south-east-bed-mouth"&&G<1.8,q=d(m0,1.14,1.38);ge(I,T?q-.075:q,j,T?.159:.245,126,0,h,.068,{col:()=>new Qe(.85,.15,.025),frac:.12,sc:l,size:.044})}w==null||w()}{const g=Ae(23302358),w=Ae(23302367),_=new Eo(2,2,2,32,10,4).toNonIndexed(),G=_.getAttribute("position");for(let ce=0;ce<G.count;ce++){const Se=G.getX(ce),Ne=G.getY(ce),Fe=G.getZ(ce),ot=1-jt.smoothstep(Se,-1,-.72),Pt=jt.smoothstep(Ne,.38,1),gt=3.51+1.64*Se+ot*.07*Fe*Fe-.035*(1-ot)*Pt,Ut=.097+(1.28-.94*ot+.042*Math.cos(6*gt+Fe)+.026*Math.sin(15*gt)-.042*Fe*Fe-.097)*(.5+.5*Ne),i0=jt.smoothstep(Ut,.16,.39),Qt=.012*Math.sin(11*gt+5*Ne),dt=-1.125+.072*Fe+i0*(.041-.014*Pt+Qt+Fe*(.047-.021*Pt-.021*ot)),[Dt,Ot]=X(eo,gt,dt);G.setXYZ(ce,Dt,Ut,Ot)}_.computeVertexNormals(),b.push(_);const I=new Co,j=new R,T=new R;for(let ce=0;ce<G.count;ce+=3){I.setFromAttributeAndIndices(G,ce,ce+1,ce+2),I.getNormal(j);const Se=j.x*eo.cx+j.z*eo.cz,Ne=Math.max(Se,Math.abs(j.x*eo.ax+j.z*eo.az),j.y,0),Fe=Math.floor(I.getArea()*Ne*2130*Math.sqrt(O)+g());for(let ot=0;ot<Fe;ot++){T.lerpVectors(I.a,I.b,g()).lerp(I.c,1-Math.sqrt(g()));const[,Pt]=ft(eo,T.x,T.z),gt=Math.min(d(g,.052,.085),.87*(Pt+1.222),.87*(T.y-.153));if(gt<.036)continue;const n0=zt(g,g()<.24?2:0).multiplyScalar(d(g,.86,1.53)+.32*T.y);if(tt(f,T.x,T.y,T.z,d(g,.34,2.57),g()*6.28,g()*6.28,gt,n0),T.y>1.13&&Se>.2&&w()<.012)for(let Ut=0;Ut<4;Ut++)tt(l,T.x,T.y,T.z,w()*6,Ut*2.4,w()*6,.036,new Qe(.87,.081,.018))}}const q=Ae(23302196),C=ls.lamp,E=p.geo.getAttribute("position");for(const[ce,Se,Ne]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Fe=0;Fe<46;Fe++){const[ot,Pt]=X(eo,ce+d(q,-.036,.036),Se+d(q,-.018,.018)),gt=d(q,.54,1.18)*Ne;ys.set(-d(q,.16,1.08),2.4*Fe,d(q,-.3,.3),"YXZ"),Rs.compose(Ea.set(ot,.104,Pt),Ia.setFromEuler(ys),Ls.setScalar(gt));let n0=!0;for(let Ut=0;Ut<E.count;Ut++){T.fromBufferAttribute(E,Ut).applyMatrix4(Rs);const[i0,Qt]=ft(eo,T.x,T.z),dt=.094*gt*Math.abs(E.getY(Ut));if(Qt-dt<-1.239||Qt+dt>-.856||Math.hypot(i0-C.s,Qt-C.o)<.096+dt||T.y-dt<.168&&(i0-dt<.982||Qt-dt<-1.218||Qt+dt>-1.032)){n0=!1;break}}n0&&p.add(Rs,zt(q,2).multiplyScalar(d(q,.71,1.85)))}const L=Ae(2265067);for(let ce=0;ce<24;ce++){const[Se,Ne]=X(eo,1.143+d(L,-.012,.012),-1.541+d(L,-.012,.012)),Fe=d(L,.19,1.03);tt(p,Se,-.001,Ne,-Fe,.55+d(L,-.23,.305),d(L,-.09,.09),d(L,.073,.114)+.033*Fe,zt(L,2).multiplyScalar(d(L,.82,1.68)))}const Z=(ce,Se,Ne)=>{const[Fe,ot]=X(eo,ce,Se);return new R(Fe,Ne,ot)},ee=Ae(22872330),V=new R,Y=(ce,Se,Ne,Fe)=>K(ce.x,ce.y,ce.z,Se.x,Se.y,Se.z,Ne,Fe),W=[1.848,-1.073,1.288];let H=Z(1.88,-1.146,.096);for(const[ce,Se,Ne,Fe]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...W,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const ot=Z(ce,Se,Ne);Y(H,ot,.015,.011),H=ot;for(let Pt=0;Pt<4;Pt++){const gt=ce-Fe*(1-.45*Pt),n0=Pt===0?-.963:d(ee,-1.09,-.976),Ut=Z(gt,n0,Ne+d(ee,-.075,.156));Y(ot,Ut,.007,.003);for(let i0=0;i0<Math.round(48*O);i0++)V.lerpVectors(ot,Ut,ee()),tt(h,V.x,V.y,V.z,ee()*3,2.4*i0,ee()*6,d(ee,.038,.081),zt(ee).multiplyScalar(d(ee,.92,1.64)));if(Pt===0&&(Ne<.4||Ne>1.2))for(let i0=0;i0<9;i0++)V.lerpVectors(ot,Ut,d(ee,.7,1)),tt(l,V.x,V.y,V.z,2.4*i0,ee()*6,ee()*6,d(ee,.023,.043),new Qe(.92,d(ee,.035,.14),.012))}}const U=Ae(22872358),Q=(ce,Se,Ne,Fe=1)=>{const ot=new R,Pt=new R,gt=new R,n0=new R,Ut=new R,i0=new U0;let Qt=U()*Math.PI;for(const[dt,Dt,Ot]of Se){const u0=Z(dt,Dt,Ot);Y(ce,u0,Ne,.76*Ne),Ne*=.76,ot.subVectors(u0,ce).normalize();const e0=.011/(O*ce.distanceTo(u0));for(let wt=e0*U();wt<1;wt+=e0*d(U,.49,1.69)){V.lerpVectors(ce,u0,wt),Qt+=d(U,.88,2.18),Pt.set(0,1,0),Math.abs(ot.y)>.93&&Pt.set(1,0,0),Pt.cross(ot).normalize().applyAxisAngle(ot,Qt);const Tt=Fe*d(U,.039,.067)*(.83+Math.min(.25,55*Ne));for(const It of[-1,1]){gt.copy(Pt).multiplyScalar(It).applyAxisAngle(ot,d(U,-.35,.35)),gt.addScaledVector(ot,d(U,.16,.85)),gt.y+=d(U,-.24,.42),gt.normalize(),n0.crossVectors(gt,ot).normalize().applyAxisAngle(gt,d(U,-.89,.89)),i0.makeBasis(n0,gt,Ut.crossVectors(n0,gt)),i0.scale(Ut.setScalar(Tt*d(U,.72,1.07))).setPosition(V);const l0=zt(U,U()<.3?2:0).multiplyScalar(d(U,.79,1.53));h.add(i0,l0)}}ce=u0}return ce},re=Q(Z(...W),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),se=Q(re,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),he=Q(re,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);Q(se,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),Q(se,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const le=Q(Z(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ue=Q(le,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);Q(le,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),Q(le,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),Q(ue,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),Q(ue,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),Q(ue,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),Q(he,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),Q(he,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const g of fn){const[w,_,G,I]=g;for(let j=0;j<3800*O;j++){const T=a(),q=a(),C=W=>(1-q)*(w[W]+(_[W]-w[W])*T)+q*(I[W]+(G[W]-I[W])*T),E=C(0),L=C(1),Z=d(a,-.38,.38),ee=a()*6.28,V=d(a,.035,.076),Y=zt(a,2);Math.hypot(E+154.68,L-61.42)<.445||tt(v,E,.098,L,Z,ee,0,V,Y)}}{const g=Ae(23422539);for(let w=0;w<3;w++){const _=w*2.4;for(let G=0;G<5;G++){const I=_+d(g,-.35,.39),j=.094+.016*G+d(g,-.007,.007),T=new Vo(1,0);T.scale(d(g,.013,.027),d(g,.007,.014),d(g,.021,.043)),T.rotateY(I+d(g,-.82,.82)),T.translate(A0+j*Math.sin(I),.095,L0+j*Math.cos(I)),M.push(T)}}for(let w=0;w<37;w++){const _=g()*Math.PI*2,G=d(g,.137,.257),I=A0+G*Math.sin(_),j=L0+G*Math.cos(_),T=g()<.39,q=Math.floor(d(g,3,8));for(let C=0;C<q;C++){const E=T?new Qe(.29,.19,.058):zt(g,2),L=d(g,.022,.047);ys.set(d(g,.43,1.26),_+C*2.4,d(g,-.21,.21),"YXZ"),Ea.set(I+d(g,-.009,.009),.097,j+d(g,-.009,.009)),Ls.set(L*d(g,1.55,2.65),L,L),v.add(Rs.compose(Ea,Ia.setFromEuler(ys),Ls),E.multiplyScalar(d(g,.61,1.32)))}}}for(const g of[-1,1]){const[w,_]=X(N0,-1.55,g*1.34);for(let j=0;j<24;j++)tt(i,w,t0+.08,_,-d(m0,.14,.83),j*2.4,0,d(m0,.65,1.42),zt(m0,0));const[G,I]=X(N0,Ao-1.65,g*.83);A.obox(G,I,1,0,.013,.013,2.82,3.46),ge(G,2.78,I,.36,325,1,h,.075);for(let j=0;j<6;j++){const T=j*2.39;for(let q=0;q<11;q++)tt(h,G+Math.cos(T)*.22,2.73-q*.05,I+Math.sin(T)*.22,2.1,T+q,0,.135,zt(m0,0))}}nt(-122.57,81.95,7.1),bt(-138.07,82.45,4.3,2.2,!0),bt(-142.07,86.45,5.7,3.4,!1),bt(-139.07,98.45,5.5,2.6,!1);for(const[g,w]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])it(g,w,2.6);Ke(-138.64,90.42,-134.84,98.71,1.44,.8);for(let g=0;g<32;g++){const w=g/32,_=-138.39+w*3.68,G=90.36+w*8.22;ge(_,d(m0,1.27,1.48),G,d(m0,.21,.32),90,1,h,.085,{col:()=>new Qe(.71,.024,.04),frac:.085,sc:l,size:.057})}Ke(-134.96,98.59,-136.61,99.59,1.42,.66);for(let g=0;g<9;g++)ge(-134.95-g*.2,1.37,98.66+g*.12,.235,80,1,h,.08,{col:()=>new Qe(.71,.024,.04),frac:.09,sc:l,size:.055});Ke(-135.95,83.3,-125,82.1,1.15,.65),Ke(-124.9,82.1,-118.3,83.5,1.14,.69),Ke(-118.2,86.22,-117.1,93.57,1.04,.85),Ke(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[g,w]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])it(g,w,2.38);bt(-112.4,84.9,5.7,3.3,!1),nt(-111.8,89.3,8.7),rt(-115.2,86.8,5.4);const Mt=Ae(23612202);for(const g of[-1,1]){const w=(T,q,C)=>{const[E,L]=X(je,so.a0+T,g*q);return[E,He+C,L]},_=w(.58,1.18,0),G=w(.26,1.09,1.19),I=w(.205,.99,2.28);K(..._,...G,.031,.019),K(...G,...I,.019,.013);const j=g>0?6:3;for(let T=0;T<j;T++){const q=.24+.77*T/(j-1),C=g>0&&(T===2||T===4||T===5),E=w(.095,q+.08,2.47+Mt()*.055),L=w(-.21,q,C?2.74+Mt()*.26:2.45+Mt()*.12);K(...I,...E,.01,.007),K(...E,...L,.007,.004);const Z=w(-.25,q-.08,L[1]-He-.16);K(...L,...Z,.004,.002);for(const[ee,V]of[[E,L],[L,Z]])for(let Y=0;Y<29*O;Y++){const W=Mt(),H=ee[0]+W*(V[0]-ee[0]),U=ee[1]+W*(V[1]-ee[1]),Q=ee[2]+W*(V[2]-ee[2]);tt(h,H,U,Q,Mt()*3,Y*2.4,Mt()*6,d(Mt,.064,.125),zt(Mt,1).multiplyScalar(d(Mt,.78,1.68))),C&&Y%4===0&&tt(c,H,U,Q,Mt()*6,Mt()*6,Mt()*6,.078,Zo(Mt))}}}const mt=Ae(2361),c0=(g,w,_=.065)=>{const[G,I]=X(je,so.a1-_,g);return[G,He+w,I]},w0=c0(-.74,.65),G0=c0(-.49,1.06);K(...c0(-1.09,0,.2),...w0,.026,.018),K(...w0,...G0,.018,.012);for(const g of[-.96,-.69,-.38,-.16,.31,.72,.94]){const w=c0(g*.78-.13,d(mt,1.43,1.89)),_=c0(g,d(mt,1.94,2.24),.1);K(...G0,...w,.008,.005),K(...w,..._,.005,.002);for(let G=0;G<42*O;G++){const I=mt(),j=w[0]+I*(_[0]-w[0]),T=w[1]+I*(_[1]-w[1]),q=w[2]+I*(_[2]-w[2]);tt(h,j,T,q,mt()*3,G*2.4,mt()*6,d(mt,.055,.098),zt(mt,1))}}const a0=(g,w,_,G,I,j,T)=>{const q=w<0||g<0,C=q?.138:.385,E=Ae(T),L=new Vo(1,3),Z=L.getAttribute("position"),ee=H=>Math.sign(H)*Math.pow(Math.abs(H),q?.47:.86),V=C+I*.42;for(let H=0;H<Z.count;H++){const U=Z.getX(H),Q=Z.getY(H),re=Z.getZ(H),se=Math.sin(8*U+4*Q+12*re+T),he=w+G*ee(re),[le,ue]=X(no,-g+_*ee(U)+.0101*he,he);Z.setXYZ(H,le,V+I*ee(Q)*(.58+.045*se),ue)}L.computeVertexNormals(),b.push(L);const Y=new R,W=new R;for(let H=0;H<j*O;H++){const U=3*Math.floor(E()*Z.count/3);if(Y.fromBufferAttribute(Z,U).lerp(W.fromBufferAttribute(Z,U+1),E()),Y.lerp(W.fromBufferAttribute(Z,U+2),1-Math.sqrt(E())),Y.y<(q?.198:C+.004))continue;const Q=jt.smoothstep(Y.y,V,C+I),re=zt(E,1).multiplyScalar(d(E,.65,1.28)+.46*Q);q||re.multiplyScalar(.68),re.r*=1.18+.3*Q,tt(f,Y.x,Y.y,Y.z,d(E,.25,1.82),H*2.4,E()*6.28,d(E,.036,q?.063:.074),re)}};a0(1.128,-1.347,.162,.382,.235,2950,28001),a0(1.38,-1.128,.205,.161,.224,1820,28002);const Ct=uo([b,f.mats,f.cols]),Wt=f.mats.length;a0(1.17,1.27,.16,.22,.13,400,29671),a0(1.46,1.55,.21,.18,.16,460,29672),a0(1.23,1.91,.19,.22,.19,510,29673);const I0=f.mats.length-Wt;Ct();{const g=Ae(29672800),w=[],_=(I,j,T)=>{const[q,C]=X(no,-I,j);return new R(q,T,C)};for(const[I,j]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const T=_(I,j,.369);for(let q=0;q<12;q++){const C=g()*6.28,E=_(I+.109*Math.cos(C),j+.119*Math.sin(C),d(g,.457,.662));K(T.x,T.y,T.z,E.x,E.y,E.z,.004,.001),w.push([T,E])}}const G=new R;for(let I=0;I<I0;I++){const[j,T]=w[I%w.length];G.lerpVectors(j,T,d(g,.46,1));const q=zt(g,1).multiplyScalar(d(g,.32,.74));q.r*=1.36,tt(f,G.x,G.y,G.z,d(g,.39,1.84),I*2.4,g()*6.28,d(g,.046,.091),q)}}for(const[g,[w,_,G,I]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())a0(-1.15,w,G,_,I,610,21970+g);const k0=Ae(2197),X0=Ae(2799),T0=[],yo=(g,w,_)=>{const[G,I]=X(no,g+.0101*w,w);return new R(G,_,I)},fo=(g,w,_)=>{K(g.x,g.y,g.z,w.x,w.y,w.z,_?.005:.009,.002,_?P:T0);const G=new R,I=Math.round((_?16:24)*O);for(let j=0;j<I;j++){G.lerpVectors(g,w,.09+.91*(j+1)/I);const T=_?d(X0,.22,1.44):d(X0,1.32,2.68),q=_?d(X0,.031,.068):d(X0,.075,.148),C=zt(X0,1).multiplyScalar(d(X0,.54,1.26));_?C.multiply(new Qe(1.74,1.11,1.44)):C.multiply(new Qe(1.48,1.23,1.06)),tt(_?f:h,G.x,G.y,G.z,T,2.4*j,X0()*6.28,q,C)}};for(let g=0;g<28;g++){const w=-1.53+g*.112,_=yo(1.15,w,.115),G=yo(d(k0,1.1,1.19),w,d(k0,.19,.28));K(_.x,_.y,_.z,G.x,G.y,G.z,.014,.009);for(let I=0;I<6;I++){const j=yo(d(k0,1.01,1.3),w+d(k0,-.096,.096),d(k0,.34,.43)+.027*Math.cos(g*.45));fo(G,j,!0)}}const ss=g=>We(g.map(([w,_,G,I])=>{const j=yo(w,_,G),[T,q]=ft(je,j.x,j.z);return[T,q,G,I]}),T0),da=[ss([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),ss([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];ss([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),ss([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),ss([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),ss([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const ps=Ae(21972799);for(const[g,w]of da.entries()){const _=g===0?11:31;for(let G=0;G<_;G++){const I=w.getPointAt((g===0?.59:.38)+(g===0?.41:.62)*G/(_-1)),[j,T]=ft(no,I.x,I.z),q=yo(d(k0,1.38,1.66),T+d(k0,-.13,.13),I.y+d(k0,-.33,.26));fo(I,q,!1);const C=I.clone().lerp(q,.64);fo(C,yo(j-.0101*T-.12,T+d(k0,-.16,.16),q.y+.14),!1);const E=2+Math.floor(4*ps());for(let L=0;L<E;L++){const Z=I.clone().lerp(q,d(ps,.22,.98)),ee=yo(d(ps,1.26,1.62),T+d(ps,-.12,.12),Z.y+d(ps,-.23,.09));fo(Z,ee,!1)}}}{const g=Da.walls.find(V=>V.id===ls.sign.wall),[w,_]=g.points,G=x0(w,[_[0]-w[0],_[1]-w[1]]),I=(V,Y,W)=>{const[H,U]=X(G,V,-g.thickness/2-W);return new R(H,Y,U)},j=Ae(23422286),T=Ae(22862342),q=(V,Y,W,H,U)=>{K(V.x,V.y,V.z,Y.x,Y.y,Y.z,W,H);const Q=new R;for(let re=0;re<Math.round(U*O);re++){Q.lerpVectors(V,Y,j());const se=zt(j,1).multiplyScalar(d(j,.85,1.72));tt(h,Q.x,Q.y,Q.z,d(j,.44,2.62),re*2.4,d(j,-.8,.8),d(j,.041,.083),se)}},C=I(1.76,.064,.29),E=I(1.65,.52,.139),L=I(1.71,.93,.115),Z=I(1.44,1.34,.136);q(C,E,.026,.019,8),q(E,L,.019,.014,16),q(L,Z,.014,.009,25);const ee=[[Z,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[L,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[E,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[V,Y]of ee){let W=V;for(const[H,[U,Q]]of Y.entries()){const re=I(U,Q,d(j,.11,.195));q(W,re,.009-.0014*H,.006-.001*H,H===0?19:10);const se=I(U+.04,Q+d(j,-.07,.054),d(j,.2,.26));q(re,se,.003,.001,12);const he=Q>1?5:3;for(let le=0;le<he;le++){const ue=W.clone().lerp(re,(le+.5)/he),[ce]=ft(G,ue.x,ue.z),Se=I(ce+d(T,-.035,.075),Math.min(1.51,ue.y+d(T,-.108,.072)),d(T,.206,.312));q(ue,Se,.003,.001,29)}W=re}}for(let V=0;V<52;V++){const Y=I(d(j,1.42,1.95),.07,d(j,.255,.36)),W=I(d(j,1.16,2.17),d(j,.24,.56),d(j,.15,.56));q(Y,W,.007,.002,23)}}{const g=Ae(228719),w=Ae(228759),_=new Vo(1,2),G=_.getAttribute("position"),I=V=>Math.sign(V)*Math.pow(Math.abs(V),.65);for(let V=0;V<G.count;V++){const Y=I(G.getX(V)),W=I(G.getY(V)),H=I(G.getZ(V)),[U,Q]=X(F,-1.014+.29*Y,-.952+.052*H),re=.348-.045*Y+.014*Math.sin(7*Y+3*H);G.setXYZ(V,U,.052+(.5+.5*W)*(re-.052),Q)}_.computeVertexNormals(),b.push(_);for(const[V,Y]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let W=0;W<9;W++){const[H,U]=X(F,V+d(g,-.021,.021),d(g,-.974,-.935)),Q=W%3-1,[re,se]=X(F,V+d(g,-.038,.043),-.948+Q*.047+d(g,-.013,.013)),he=Y+d(g,-.032,.023)-.022*Math.abs(Q);K(H,0,U,re,he,se,.003,.001);for(let le=0;le<3;le++)tt(h,re,he,se,d(g,.46,1.37),W*1.84+le*2.14,d(g,-.49,.49),d(g,.029,.048),zt(g,2))}const j=new Co,T=new R,q=new R,C=new R,E=new R,L=new R,Z=new U0,ee=Ae(228764);for(let V=0;V<G.count;V+=3){j.setFromAttributeAndIndices(G,V,V+1,V+2).getNormal(q);const Y=-q.x*F.cx-q.z*F.cz,W=q.x*F.ax+q.z*F.az,H=Math.max(.09,Y,-W,.87*q.y),U=Math.floor(5400*Math.sqrt(O)*j.getArea()*H+w());for(let Q=0;Q<U;Q++){T.lerpVectors(j.a,j.b,w()).lerp(j.c,1-Math.sqrt(w()));const re=T.y<.177;if(re&&(T.y<.074||Y<.15))continue;const se=re?ee:w;C.set(0,1,0),Math.abs(q.y)>.95&&C.set(1,0,0),C.cross(q).normalize().applyAxisAngle(q,se()*6.28).addScaledVector(q,d(se,.29,.96)).normalize(),E.crossVectors(C,q).normalize().applyAxisAngle(C,d(se,-.64,.64)),Z.makeBasis(E,C,L.crossVectors(E,C));const[he,le]=ft(F,T.x,T.z),ue=Math.min(d(se,.037,.059),.88*(he+1.356),.88*(-.818-le)),ce=zt(se,2).multiplyScalar(d(se,.65,1.31)+.48*jt.smoothstep(T.y,.21,.39));ce.r*=1.23,ce.b*=.63,h.add(Z.scale(L.setScalar(ue)).setPosition(T),ce)}}}{const g=Ae(23582367),w=Ae(21962245),_=(Y,W,H)=>{const[U,Q]=X(F,Y,W);return new R(U,H,Q)},G=Y=>{We(Y.map(([Q,re,se,he])=>{const[le,ue]=ft(je,...X(F,Q,re));return[le,ue,se,he]}),T0);const[W,H,U]=Y[Y.length-1];return _(W,H,U)},I=(Y,W,H,U)=>K(Y.x,Y.y,Y.z,W.x,W.y,W.z,H,U,T0);G([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const j=G([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),T=G([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),q=G([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),C=[[j,-.862,.51,2.72],[j,-.96,.73,2.98],[j,-1.18,.64,3.18],[j,-1.29,.91,2.92],[j,-1.33,.37,3.14],[q,-1.13,1.09,3.22],[q,-1.39,.82,3.435],[q,-1.63,.51,3.43],[q,-1.71,1.1,3.16],[q,-1.89,.81,3.448],[T,-1.66,.56,2.81],[T,-1.93,.42,3.15],[T,-2.18,.59,3.01],[T,-2.12,.88,3.31],[T,-2.02,1.09,2.94],[T,-1.99,.56,2.76],[j,-1.21,.65,2.635],[q,-1.66,.69,3.2],[T,-1.99,.59,3.3]],E=new R;for(const[Y,W,H,U]of C){const Q=_(W,H,U);I(Y,Q,d(g,.009,.015),.006);for(let re=0;re<12;re++){const se=re*2.4+d(g,-.44,.44),he=d(g,.072,.213),le=Y.clone().lerp(Q,d(g,.26,.98)),ue=U+d(g,-.12,.186),ce=Math.max(Math.min(ue,le.y)<2.98?.444:.22,H+he*Math.cos(se)),Se=_(W+he*Math.sin(se),ce,ue);I(le,Se,.004,.002);const Ne=jt.smoothstep(ue,2.68,3.49),Fe=Math.round(42*O);for(let ot=0;ot<Fe;ot++){const Pt=Math.sqrt((ot+w())/Fe);E.lerpVectors(le,Se,Pt);const gt=Ne*Pt,n0=zt(w,w()<.39+.61*gt?2:1).multiplyScalar(d(w,.73,1.48)+gt*1.17);n0.r*=1.05+.51*gt,tt(h,E.x,E.y,E.z,d(w,.38,2.65)-.29*gt,se+2.4*ot,w()*6.28,d(w,.05,.091),n0)}}}const L=_(-1.64,.36,3.124),Z=_(-1.48,-.05,3.018),ee=_(-1.454,-.247,2.862);I(q,L,.014,.011),I(L,Z,.011,.009),I(Z,ee,.009,.008);const V=Ae(21962248);for(const[Y,W,H,U]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const Q=_(Y,W,H);I(ee,Q,.007,.004);for(let re=0;re<7;re++){const se=2.4*re,he=ee.clone().lerp(Q,d(V,.31,.98)),le=_(Y+U*Math.cos(se),W+.038*Math.sin(se),H+d(V,-.107,.073));I(he,le,.003,.0015);const ue=Math.round(34*O);for(let ce=0;ce<ue;ce++){E.lerpVectors(he,le,Math.sqrt((ce+V())/ue));const Se=zt(V,V()<.39?2:1).multiplyScalar(d(V,.73,1.48));tt(h,E.x,E.y,E.z,d(V,.87,2.73),se+ce*2.4,V()*6.28,d(V,.043,.079),Se)}}}}{const g=Ae(21962287),w=Ae(22872197),_=(ee,V,Y)=>{const[W,H]=X(F,ee,-Y);return new R(W,V,H)},G=(ee,V,Y,W)=>K(ee.x,ee.y,ee.z,V.x,V.y,V.z,Y,W),I=_(1.13,.31,.34),j=_(1.19,1.39,.27),T=_(1.04,1.67,.236),q=_(.82,2.08,.268);G(I,j,.032,.022),G(j,T,.022,.016),G(T,q,.016,.011);const C=[[q,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[q,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[T,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[q,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[q,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[T,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[ee,V]of C){let Y=ee;for(const[W,[H,U]]of V.entries()){const Q=_(H,U,d(g,.295,.359));G(Y,Q,.011-.0015*W,.009-.0014*W);const re=U>2.3?10:4;for(let se=0;se<re;se++){const he=Y.clone().lerp(Q,(se+.5)/re),le=_(H+d(g,-.018,.098),U+d(g,Math.abs(H)<.46?-.01:-.075,.132),d(g,.326,.459));G(he,le,.004,.0018);const ue=new R;for(let Se=0;Se<Math.round(9*O);Se++)ue.lerpVectors(he,le,w()),tt(h,ue.x,ue.y,ue.z,d(w,.42,2.41),Se*2.4,w()*6.28,d(w,.048,.103),zt(w,1));if(se%4===0)continue;const ce=Zo(w);for(let Se=0;Se<Math.round(13*O);Se++)ue.lerpVectors(he,le,d(w,.42,1)),tt(c,ue.x,ue.y,ue.z,w()*6,w()*6,w()*6,d(w,.027,.059),ce.clone().multiplyScalar(d(w,.65,1.34)))}Y=Q}}const E=Ae(228741),L=Ae(219641),Z=[[q,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[q,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[T,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[T,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[q,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[q,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[q,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[ee,V]of Z){let Y=ee;for(const[W,H]of V){const U=_(W,H,d(E,.355,.452));G(Y,U,Y===ee?.016:.01,.007);for(let Q=0;Q<8;Q++){const re=Y.clone().lerp(U,(Q+.5)/8),[se]=ft(F,re.x,re.z),he=d(E,-.132,.205),le=_(se+d(E,-.094,.094),Math.max(Math.abs(se)<.6?2.56:0,re.y+he),d(E,.367,.592));G(re,le,.004,.0015);const ue=new R;for(let ce=0;ce<Math.round(24*O);ce++)ue.lerpVectors(re,le,L()),tt(h,ue.x,ue.y,ue.z,d(L,.32,2.7),ce*2.4,L()*6,d(L,.046,.091),zt(L).multiplyScalar(d(L,.86,1.72)));if(E()<.17)for(let ce=0;ce<6;ce++)ue.lerpVectors(re,le,d(L,.7,1)),tt(c,ue.x,ue.y,ue.z,L()*6,L()*6,L()*6,d(L,.026,.051),Zo(L))}Y=U}}}{const g=Ae(22872196),w=new Vo(1,7),_=w.getAttribute("position"),G=W=>Math.sign(W)*Math.pow(Math.abs(W),.58);for(let W=0;W<_.count;W++){const H=_.getX(W),U=_.getY(W),Q=_.getZ(W),re=.014*Math.sin(13*H+9*Q+8*U),se=G(U),he=.068*Math.sin(5*H+1.7*Q)+.044*Math.cos(8*Q-3*H),le=.86+.545*se+(.5+.5*se)*he,ue=jt.smoothstep(se,-.96,-.08),ce=jt.smoothstep(le,.427,.62),Se=ce*jt.smoothstep(H,-.14,.75),Ne=1.145+.125*ue+G(H)*(.47+.111*ue+re-.055*se*se)+Se*(.269-.062*se+.026*Math.cos(8*Q+4*U)),Fe=-.56-.04*ue+G(Q)*(.291+.024*ue+re-.052*se*se)-ce*(.042+.029*Math.max(0,-Q))-.026*Se,[ot,Pt]=X(F,Ne,Fe);_.setXYZ(W,ot,le,Pt)}w.computeVertexNormals(),b.push(w);const I=new R,j=new R,T=W=>{const H=3*Math.floor(W()*_.count/3);I.fromBufferAttribute(_,H).lerp(j.fromBufferAttribute(_,H+1),W()),I.lerp(j.fromBufferAttribute(_,H+2),1-Math.sqrt(W()))};for(let W=0;W<Math.round(4900*O);W++){if(T(g),I.y<.522)continue;const H=jt.smoothstep(I.y,.34,1.4),U=zt(g,2).multiplyScalar(d(g,.75,1.46)+H*.69);tt(h,I.x,I.y,I.z,d(g,.12,2.36),W*2.4,g()*6.28,d(g,.052,.082),U)}const q=Ae(22872143),C=Ae(21962328);for(let W=0;W<38;W++){const H=.783+.835*(W+q())/38,U=.303*jt.smoothstep(H,1.4,1.61),Q=.815+.0635*Math.floor(W/3),re=-.81-.079*(Q-.775),[se,he]=X(F,Q,re),[le,ue]=X(F,Q+.018*Math.sin(31*Q),re-.019),ce=.453+.012*Math.sin(22*Q);W%3===0&&K(se,.349,he,le,ce,ue,.009,.006);const Se=H+U+d(q,-.07,.117),[Ne,Fe]=X(F,Se,d(q,-.968,-.922)),ot=d(q,.524,.736),Pt=-1.04-.18*jt.smoothstep(H,.82,1.58)+.265*jt.smoothstep(H+U,1.4,1.54),[gt,n0]=X(F,H+U+d(C,-.055,.05),Pt+d(C,.008,.083)),Ut=d(C,.465,.505);K(le,ce,ue,gt,Ut,n0,.004,.003),K(gt,Ut,n0,Ne,ot,Fe,.003,.002);for(let i0=0;i0<Math.round(37*O);i0++){const Qt=q(),dt=zt(q,q()<.44?2:0).multiplyScalar(d(q,.82,1.51)),Dt=Qt<.43?Qt/.43:(1-Qt)/.57,Ot=Ut+Dt*((Qt<.43?ce:ot)-Ut);tt(f,gt+Dt*((Qt<.43?le:Ne)-gt),Ot,n0+Dt*((Qt<.43?ue:Fe)-n0),d(q,.31,2.24),i0*2.4,q()*6,Math.min(.82*(Ot-.425),d(q,.043,.079)),dt)}}const E=Ae(25402196),L=Ae(21962286);for(let W=0;W<340;W++){T(L);const[H,U]=ft(F,I.x,I.z);if(I.y<.76||H>.89||U>-.51)continue;const[Q,re]=X(F,Math.max(.592,H-d(L,.08,.175)),U-.066),se=I.y+d(L,-.018,.131);K(I.x,I.y,I.z,Q,se,re,.005,.002);for(let he=0;he<Math.round(15*O);he++){const le=L();tt(f,I.x+(Q-I.x)*le,I.y+(se-I.y)*le,I.z+(re-I.z)*le,d(L,.27,2.1),he*2.4,L()*6,d(L,.045,.073),zt(L,2))}if(W%2)for(let he=0;he<5;he++)tt(f,Q,se,re,L()*6,he*2.4,L()*6,d(L,.023,.045),zt(E,2))}const Z=Ae(21962327);for(let W=0;W<192;W++){T(Z);const[H,U]=ft(F,I.x,I.z);if(I.y<.55||U>-.77&&I.y<1.25)continue;const[Q,re]=X(F,H+d(Z,-.024,.024),Math.max(-1.023,U-(U<-.77?.044:.016))),se=I.y+d(Z,.012,.061);K(I.x,I.y,I.z,Q,se,re,.004,.002);const he=3+Math.floor(Z()*4),le=U<-.83&&H>.89&&se>.77&&se<1.24&&(H>1.58||W%2===0),ue=Math.abs(H-.85)<.035&&se>1.3&&se<1.4&&U>-.86&&U<-.68||Math.abs(H-1.71)<.08&&se>1.37&&U>-.8&&U<-.71;for(let ce=0;ce<he;ce++){const Se=d(Z,.68,1.25),Ne=le?new Qe(.49*Se,.63*Se,.99*Se):zt(E,2).multiplyScalar(Se);ue&&Ne.setRGB(.42*Se,.56*Se,.95*Se),tt(le?l:f,Q,se,re,d(Z,.15,2.45),ce*2.4+W,Z()*6.28,d(Z,.021,.044),Ne)}}const ee=Ae(22872146),V=new fi,Y=new Co;V.direction.set(F.cx,0,F.cz);for(const[W,H]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[U,Q]=X(F,W+d(ee,-.036,.051),-1.12);V.origin.set(U,H-.052,Q);let re=1/0;for(let ue=0;ue<_.count;ue+=3)Y.setFromAttributeAndIndices(_,ue,ue+1,ue+2),V.intersectTriangle(Y.a,Y.b,Y.c,!1,j)&&(re=Math.min(re,j.distanceTo(V.origin)));if(!Number.isFinite(re))continue;V.at(re,I);const[se,he]=X(F,W,d(ee,-1.026,-1.011));K(I.x,I.y,I.z,se,H,he,.0038,.002);for(let ue=0;ue<8;ue++){const ce=(ue+ee())*.096,Se=zt(ee,2).multiplyScalar(d(ee,.83,1.38));tt(f,I.x+ce*(se-I.x),I.y+ce*(H-I.y),I.z+ce*(he-I.z),d(ee,.33,2.18),ue*2.4,ee()*6,d(ee,.029,.046),Se)}const le=4+Math.floor(4*ee());for(let ue=0;ue<le;ue++){const ce=2.4*ue,Se=.025*Math.sqrt(ue/le),[Ne,Fe]=X(F,W+Se*Math.cos(ce),-1.036),ot=H+Se*Math.sin(ce);K(se,H,he,Ne,ot,Fe,.0016,.001);const Pt=d(ee,.89,1.38);tt(l,Ne,ot,Fe,d(ee,.69,1.84),d(ee,-.43,1.44),ce,d(ee,.016,.027),new Qe(.46*Pt,.61*Pt,1.04*Pt))}}}const ua=new Vo(1,4);{const g=F,w=Ae(21962287),_=Ae(2287591),G=ua,I=G.getAttribute("position"),j=W=>Math.sign(W)*Math.pow(Math.abs(W),.66);for(let W=0;W<I.count;W++){const H=I.getX(W),U=I.getY(W),Q=I.getZ(W),re=.018*Math.sin(7*H+9*Q+5*U),se=1-.24*jt.smoothstep(U,-.36,.91),[he,le]=X(g,-1-.035*U+j(H)*(.251+re)*se,-.43+j(Q)*(.134+re)*se);I.setXYZ(W,he,.815+j(U)*(.462+re)-.044*H+.028*Q,le)}G.computeVertexNormals(),b.push(G);const T=G.getAttribute("normal"),q=new R,C=new R,E=new R,L=new R,Z=new R,ee=new R,V=new U0,Y=new Co;for(let W=0;W<I.count;W+=3){Y.setFromAttributeAndIndices(I,W,W+1,W+2),E.fromBufferAttribute(T,W);const H=-E.x*g.cx-E.z*g.cz,U=.18+.82*jt.smoothstep(H,-.45,.68),Q=Math.floor(Y.getArea()*U*2950*Math.sqrt(O)+w());for(let re=0;re<Q;re++){if(q.lerpVectors(Y.a,Y.b,w()).lerp(Y.c,1-Math.sqrt(w())),q.y<.458)continue;L.set(0,1,0),Math.abs(E.y)>.94&&L.set(1,0,0),L.cross(E).normalize().applyAxisAngle(E,w()*Math.PI);const se=jt.smoothstep(q.y+d(w,-.108,.108),.68,1.32),he=jt.smoothstep(.55*E.y+.36*H+d(_,-.42,.42),-.25,.93),le=zt(w,2).multiplyScalar(d(w,.58,1.12)+.72*he+.19*se);le.r*=1.08+.34*he,le.b*=.61,q.y>1.17&&w()<.1&&le.setRGB(.37,.13,.036);for(const ue of[-1,1]){Z.copy(L).multiplyScalar(ue).applyAxisAngle(E,d(_,-.51,.51)).addScaledVector(E,d(w,.26,1.08)),Z.y+=d(w,-.27,.31)+.54*se,Z.normalize(),ee.crossVectors(Z,E).normalize().applyAxisAngle(Z,d(w,-.78,.78)),V.makeBasis(ee,Z,C.crossVectors(ee,Z));const ce=d(w,.03,.051+.007*se)*(.93+.18*he)*jt.smoothstep(q.y,.39,.49);V.scale(C.set(ce*d(_,.68,1.05),ce,ce)).setPosition(q),f.add(V,le.clone().multiplyScalar(d(w,.64,1.26)))}}}}if(de){const g=de.getAttribute("position"),w=new R,_=new R,G=new Co,I=new R,j=new R,T=new R,q=new U0,C=Ae(246422651);for(let E=0;E<g.count;E+=3){G.setFromAttributeAndIndices(g,E,E+1,E+2).getNormal(_);const L=_.x*ut.cx+_.z*ut.cz,Z=_.x*ut.ax+_.z*ut.az,ee=Math.floor(2380*Math.sqrt(O)*G.getArea()*Math.max(Z,L,_.y,0)+C());for(let V=0;V<ee;V++){w.lerpVectors(G.a,G.b,C()).lerp(G.c,1-Math.sqrt(C()));const[Y,W]=ft(ut,w.x,w.z);if(w.y<.164||W<-1.666||Y<-3.627)continue;const H=zt(C,2).multiplyScalar(d(C,1.05,1.84)+.39*Math.max(0,_.y));H.r*=1.23,H.b*=.78,I.set(0,1,0),Math.abs(_.y)>.94&&I.set(1,0,0),I.cross(_).normalize().applyAxisAngle(_,C()*6.28).addScaledVector(_,d(C,.25,.98)).normalize(),j.crossVectors(I,_).normalize().applyAxisAngle(I,d(C,-.63,.63)),q.makeBasis(j,I,T.crossVectors(j,I));const U=Math.min(d(C,.059,.094),.88*(-W-.944));f.add(q.scale(T.set(1.18*U,U,U)).setPosition(w),H)}}}{const g=ua.getAttribute("position"),w=Ae(23272287),_=new Co,G=new R,I=new R,j=new R,T=new R,q=new R,C=new U0;for(let E=0;E<g.count;E+=3){if(_.setFromAttributeAndIndices(g,E,E+1,E+2).getNormal(I),Math.min(_.a.y,_.b.y,_.c.y)>.52)continue;const L=Math.floor(5100*Math.sqrt(O)*_.getArea()+w());for(let Z=0;Z<L;Z++){if(G.lerpVectors(_.a,_.b,w()).lerp(_.c,1-Math.sqrt(w())),G.y<.405||G.y>.52)continue;const[ee,V]=ft(F,G.x,G.z);if(V>-.35)continue;const Y=Math.min(d(w,.049,.086),.78*(G.y-.388),.8*Math.min(ee+1.37,-.63-ee,V+.67,-.19-V));if(Y<.015)continue;const W=zt(w,2).multiplyScalar(d(w,.95,1.65));W.r*=1.23,W.b*=.65,j.set(0,1,0).cross(I).normalize().applyAxisAngle(I,w()*6.28).addScaledVector(I,d(w,.33,1.26)),j.y+=.41,j.normalize(),T.crossVectors(j,I).normalize().applyAxisAngle(j,d(w,-.61,.61)),C.makeBasis(T,j,q.crossVectors(T,j)),f.add(C.scale(q.set(Y*1.12,Y,Y)).setPosition(G),W)}}}if(Ve){const g=Da.walls.find(Z=>Z.id===ls.sign.wall),[w,_]=g.points,G=x0(w,[_[0]-w[0],_[1]-w[1]]),I=g.height+.065,j=(Z,ee,V)=>{const[Y,W]=X(G,Z,ee);return new R(Y,I+V,W)},T=(Z,ee,V,Y)=>K(Z.x,Z.y,Z.z,ee.x,ee.y,ee.z,V,Y),q=j(.74,.34,.166);T(Ve,q,.047,.029);const C=Ae(23282464),E=Ae(24642540),L=new R;for(let Z=0;Z<8;Z++){const ee=.448+.134*Z,V=.108+.111*Math.sin(Z*.44)+d(C,-.043,.041),Y=j(ee,d(C,.043,.147),V);T(q,Y,.016,.007);for(let W=0;W<10;W++){const H=W*2.4+d(C,-.52,.52),U=d(C,-.11,.191),Q=j(ee+.118*Math.sin(H),-.066+.137*Math.cos(H),Math.max(.089,V+U));T(Y,Q,.004,.0018);const re=U>.058&&C()<.21,se=Math.round(15*O);for(let he=0;he<se;he++){const le=Math.sqrt((he+E())/se);L.lerpVectors(Y,Q,le);const ue=zt(E,2).multiplyScalar(d(E,.75,1.49)*(.74+.53*le));ue.r*=1.48,re&&le>.82&&ue.setRGB(.43,.083,.035);const ce=Math.min(.84*(L.y-I),d(E,.061,.1)*Math.sqrt(.5/O));tt(f,L.x,L.y,L.z,d(E,.29,2.22),H+2.4*he,d(E,-.9,.9),ce,ue)}}}}{const g=Ae(29742363),w=Ae(22012972),_=(H,U,Q)=>{const[re,se]=X(Nt,H,U);return new R(re,Q,se)},G=(H,U)=>H+U>2.45&&H-U<4.27||H+U>6.31&&H-U<8.11,I=new R,j=Math.round(6+7*O);for(const H of hn){const U=H>6?.713:H<3?.69:.644;for(const Q of[-.3,0,.3]){const re=H+Q,se=G(re,.32)?.968:1.015,he=_(re,se,.316),le=_(re,se,d(g,.363,.384)),ue=_(re+d(g,-.033,.033),se,d(g,.495,.527));K(he.x,he.y,he.z,le.x,le.y,le.z,.015,.012),K(le.x,le.y,le.z,ue.x,ue.y,ue.z,.012,.007);const ce=d(g,.83,1.27),Se=U+d(g,-.018,.023)+(re>7.59?.084:0);for(const[Ne,Fe,ot]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[Se,.975,2]]){const Pt=Ne<.48?le:ue;for(const gt of[-.154,-.052,.052,.154]){const n0=re+gt+d(g,-.022,.022),Ut=_(n0,Fe+d(g,-.014,.014),Ne+d(g,-1,1)*(ot?.031:.008));K(Pt.x,Pt.y,Pt.z,Ut.x,Ut.y,Ut.z,.0045,.0017);const i0=w()*Math.PI*2;for(let Qt=0;Qt<j;Qt++){I.lerpVectors(Pt,Ut,d(w,.59,1));const[dt,Dt]=ft(Nt,I.x,I.z),u0=G(dt,.17)?Fe>1.1?.498-I.y:1.111-Dt:1.34-Dt,e0=.89*Math.min(Dt-.797,u0),wt=d(w,.095,.133)*Math.pow(.5/O,.27),Tt=zt(w,2).multiplyScalar(ce*(.77+.21*ot)*d(w,.78,1.33));Tt.r*=1.27;const It=ot?d(w,.61,1.98)-.14*ot:d(w,.62,1.69);tt(f,I.x,I.y,I.z,It,i0+Qt*2.4,d(w,-.44,.44),Math.min(wt,e0,(I.y-.322)*(ot?2.35:4.45)),Tt)}}}}}const T=(H,U,Q,re,se)=>{const he=_(U,Q,re);return K(H.x,H.y,H.z,he.x,he.y,he.z,se,se*.72),he},q=Ae(31722974),C=Ae(31712363),E=(H,U,Q,re,se)=>{const he=T(H,U,Q,re,.014);for(let le=0;le<10;le++){const ue=H.clone().lerp(he,d(q,.44,1)),[ce,Se]=ft(Nt,ue.x,ue.z),Ne=le*2.4+d(q,-.4,.4),Fe=T(ue,ce+Math.cos(Ne)*se,jt.clamp(Se+Math.sin(Ne)*.096,.948,G(ce,.32)?.961:1.159),ue.y+d(q,-.09,.155),.004),ot=Fe.y>1.41&&C()<.33,Pt=d(C,.109,.151)*(ot?.82:1),gt=d(C,.69,1.22),n0=7+Math.round(2*O);for(let Ut=0;Ut<n0;Ut++){const i0=Ne+(Ut+d(C,-.17,.17))*Math.PI*2/n0,Qt=ot?zt(C,2).multiplyScalar(1.63):new Qe(.039,.095,.058);Qt.multiplyScalar(gt*d(C,.78,1.25));const dt=d(C,1.05,2.07)-(ot?.54:0);tt(i,Fe.x,Fe.y,Fe.z,dt,i0,d(C,-.19,.19),Pt*d(C,.81,1),Qt)}}},L=T(_(5.773,1.144,.316),5.773,1.144,.64,.047),Z=T(L,6.045,.942,.918,.037),ee=T(Z,5.893,1.104,1.18,.028),V=T(ee,5.985,1.077,1.57,.022),Y=T(Z,6.264,.96,1.21,.025),W=T(Y,6.372,.951,1.568,.019);E(L,5.59,1.079,.844,.134),E(Z,5.648,1.04,.939,.121),E(ee,5.664,1.096,1.369,.134),E(V,5.728,1.109,1.765,.134),E(V,6.111,1.026,1.685,.143),E(W,6.243,.954,1.831,.132),E(W,6.521,.958,1.725,.135),E(Y,6.495,.948,1.324,.127),E(Y,6.124,1.022,1.323,.141)}ct();for(const g of St)g();(()=>{const g=Ae(3170755),w=Ae(3170756),_=(q,C,E)=>{const[L,Z]=X(Nt,-q,C);return new R(L,E,Z)},G=(q,C,E)=>(K(q.x,q.y,q.z,C.x,C.y,C.z,E,E*.43),C),I=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],j=Ae(3170180),T=new R;for(const[q,C,E]of I){const L=q>7.8,Z=q>=7&&!L,ee=G(_(q,C,-.009),_(q,C,E*.36),.008),V=g()*Math.PI*2,Y=g()>.45;for(let W=0;W<10;W++){const H=V+W*2.4,U=q<7&&C<1.68&&W%3===1,Q=d(g,.093,.165)+(U?.079:0),re=q+Q*Math.cos(H),se=q<7?Math.min(U?7.012:6.964,re):L?Math.max(7.872,re):re,he=Math.max(Z?2.041:1.211+.038*se,se>6.964&&U?1.477:C+Q*Math.sin(H)),le=W%3!==0,ue=E*d(g,le?.84:.34,le?1.09:.71)+(le?.031:0),ce=G(ee,_(se,he,ue),.0036);for(let Se=0;Se<9;Se++){T.lerpVectors(ee,ce,d(w,.19,le?.79:.99));const[Ne,Fe]=ft(Nt,T.x,T.z),ot=q<7?Math.hypot(7.28+Ne,Math.max(0,1.66-Fe))-.255:L?-Ne-7.805:Fe-1.975,Pt=Math.min(Fe-1.15+.038*Ne,-Ne-5.12,8.54+Ne,T.y,ot),gt=zt(w,1).multiplyScalar(d(w,1.04,2.02));gt.r*=1.58,gt.b*=1.13,tt(i,T.x,T.y,T.z,d(w,.51,2.13),H+Se*2.4,d(w,-.65,.65),Math.min(.86*Pt,d(w,.078,.135)),gt)}if(le&&w()<(Y?.97:.64)){const Se=(Y?new Qe(1.63,.61,1.32):new Qe(1.41,.3,1.13)).multiplyScalar(d(w,.86,1.02));tt(l,ce.x,ce.y,ce.z,d(w,.44,.98),Math.PI+d(w,-.71,.93),d(w,-.46,.46),d(w,.034,.048),Se),U&&j()>.29&&(T.lerpVectors(ee,ce,d(j,.68,.83)),tt(l,T.x,T.y,T.z,d(j,.21,.73),H,.35,d(j,.022,.034),Se.clone().multiplyScalar(.87)))}}}})();for(const[g,w]of qt)f.add(g,w);const pa=[h.build("leaves"),f.build("hedge-leaves"),i.build("big-leaves"),c.build("bougainvillea"),l.build("flowers"),u.build("fan-palms"),m.build("feather-palms"),p.build("blades"),v.build("lawn-tufts"),x.build("fallen-petals"),y.build("dry-leaves"),S.build("herbs"),q0.build("elena-straps")];if(A.vertexCount){const g=new $t(A.build(),e.ironBlack);g.castShadow=!0,g.receiveShadow=!0,r.add(g)}for(const g of pa)g&&r.add(g);const Is=(g,w,_)=>{if(!g.length)return;const G=Ms(g),I=new $t(G,w);I.castShadow=!0,I.receiveShadow=!0,I.name=_,r.add(I)};return Is(P,e.bark,"trunks"),z.length&&Is(z,qa(new Qe(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),T0.push(...$),Is(T0,qa(new Qe(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Is(D,e.palmBark,"palm-trunks"),Is(B,e.foliageCore,"hedge-cores"),Is(b,e.foliageCore,"foliage-cores"),Is(M,e.soilMound,"soil-mounds"),{group:r,obstacles:J,emitters:ne}}function Ms(e){const o=[],s=[],n=[],t=[];for(const a of e){const h=(a.index,a),f=o.length/3,i=h.getAttribute("position"),c=h.getAttribute("normal"),l=h.getAttribute("uv");for(let u=0;u<i.count;u++)o.push(i.getX(u),i.getY(u),i.getZ(u)),c?s.push(c.getX(u),c.getY(u),c.getZ(u)):s.push(0,1,0),l?n.push(l.getX(u),l.getY(u)):n.push(0,0);if(h.index)for(let u=0;u<h.index.count;u++)t.push(h.index.getX(u)+f);else for(let u=0;u<i.count;u++)t.push(f+u);a.dispose()}const r=new _o;return r.setAttribute("position",new D0(o,3)),r.setAttribute("normal",new D0(s,3)),r.setAttribute("uv",new D0(n,2)),r.setIndex(o.length/3>65535?new er(t,1):new tr(t,1)),r.computeBoundingSphere(),r}let Q0=[],Qs=[];function Lo(e,o,s,n,t=28){const r=new ar(e.map(([a,h])=>new H0(a,h)),t);return r.translate(o,s,n),r}function a1(e,o,s=0){for(const n of Fo)if(As(n,e,o).d<=n.hw+s)return!0;for(const n of vo)if(zo(n,e,o,s))return!0;return e>Bt.x0-s&&e<Bt.x1+s&&o>Bt.z0-s&&o<Bt.z1+s}function J2(){const e=[];for(const s of Fo)for(const n of Vc(s,s.front))e.push([Mo(n)]);e.push([Mo(h0(je,-2.6,So+.01,-Je-.3,Je+.3))]);for(const{side:s,bays:n}of fa)for(const t of n)e.push([Mo(h0(je,t-Hs/2-.04,t+Hs/2+.04,s*(Je+.25),s*(Je+la+.12)))]);e.push([Mo(h0(je,j0.a0,j0.a1,-j0.hw,j0.hw))]),e.push([Mo(h0(je,so.a0-.01,so.a1+.3,-1.7-.32,so.hw+.32))]),e.push([Mo(h0(K0,-1,go+1.05,-z0-.3,z0+.3))]),e.push([Mo([[Bt.x0,Bt.z0],[Bt.x1,Bt.z0],[Bt.x1,Bt.z1],[Bt.x0,Bt.z1]])]);for(const s of fn)e.push([Mo(s)]);e.push([Mo(dr)]),e.push([Mo(h0(Ra,-.4,4.55,-.6,.6))]),e.push([Mo(h0(N0,-1.2,Ao+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([Mo(o)]),e}function Mo(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],n=o[o.length-1];return(s[0]!==n[0]||s[1]!==n[1])&&o.push([s[0],s[1]]),o}function U1(e,o,s){for(const n of e){if(!hs(o,s,n[0]))continue;let t=!1;for(let r=1;r<n.length;r++)hs(o,s,n[r])&&(t=!0);if(!t)return!0}return!1}function Xo(e){return(o,s,n,t,r,a,h)=>{const f=(s+n)/2,i=(t+r)/2,c=e.p[0]+e.d[0]*f+e.n[0]*i,l=e.p[1]+e.d[1]*f+e.n[1]*i;o.obox(c,l,e.d[0],e.d[1],Math.abs(n-s),Math.abs(r-t),a,h)}}function Q2(e,o,s,n,t,r){const a=(m,p)=>[o.p[0]+o.d[0]*m+o.n[0]*p,o.p[1]+o.d[1]*m+o.n[1]*p],h=a(s,.02),f=a(n,.02),i=a(n,r),c=a(s,r),l=t-r*.38;e.awning.quad([h[0],t,h[1]],[c[0],l,c[1]],[i[0],l,i[1]],[f[0],t,f[1]]),e.awning.quad([c[0],l,c[1]],[c[0],l-.2,c[1]],[i[0],l-.2,i[1]],[i[0],l,i[1]]);const u=Xo(o);for(const m of[s+.05,n-.05])u(e.ironB,m-.01,m+.01,0,r,l-.02,l)}function el(e,o,s,n,t){const r=Xo(o),a=t/2;ds(e,r,s,.85,n+.1,n+2.15),r(e.timberDark,s-a,s+a,0,.95,n-.12,n);for(const p of[s-a+.1,s,s+a-.1])r(e.timberDark,p-.05,p+.05,0,.85,n-.3,n-.12);r(e.timber,s-a,s+a,.88,.95,n+.95,n+1);for(let p=s-a+.04;p<=s+a-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,n,n+.95);for(const p of[-1,1]){r(e.timber,s+p*a-.035,s+p*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+p*a-.009,s+p*a+.009,v-.009,v+.009,n,n+.95)}const h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],f=n+2.55,i=h(s-a-.15,0),c=h(s+a+.15,0),l=h(s+a+.15,1.15),u=h(s-a-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([u[0],f-.42,u[1]],[l[0],f-.42,l[1]],[c[0],f,c[1]],[i[0],f,i[1]],[0,0],[t+.3,0],[t+.3,m],[0,m]),e.soffit.quad([i[0],f-.05,i[1]],[c[0],f-.05,c[1]],[l[0],f-.46,l[1]],[u[0],f-.46,u[1]]),r(e.terra,s-a-.15,s+a+.15,1.08,1.15,f-.5,f-.42);for(const p of[-1,1])r(e.timberDark,s+p*(a+.05)-.05,s+p*(a+.05)+.05,0,1.05,f-.5,f-.42),r(e.timberDark,s+p*(a+.05)-.04,s+p*(a+.05)+.04,0,.08,f-1.1,f-.42)}function tl(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new mn(e);return s.colorSpace=f1,s.anisotropy=4,Zt({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Vn(e,o,s,n,t=e.pane){const r=n-.51,[a,h]=X(o,s,0);for(const f of[-.077,.077])for(const i of[-.077,.077])_t(e.ironB,o,s+f-.006,s+f+.006,i-.006,i+.006,r,r+.245);if(o===je){Q0.push(Lo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,h));for(const[l,u]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new zs(u,.004,6,24).rotateX(Math.PI/2).translate(a,r+l,h));const f=h0(o,s-.074,s+.074,-.074,.074);for(let l=0;l<f.length;l++){const[u,m]=f[l],[p,v]=f[(l+1)%f.length];t.quad([u,r,m],[p,r,v],[p,r+.244,v],[u,r+.244,m])}e.ironB.horizontal(h0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let i=h0(o,s-.09,s+.09,-.09,.09),c=r-.012;for(const[l,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=h0(o,s-l,s+l,-l,l);for(let p=0;p<4;++p){const v=(p+1)%4;e.ironB.quad([i[p][0],c,i[p][1]],[i[v][0],c,i[v][1]],[m[v][0],r-u,m[v][1]],[m[p][0],r-u,m[p][1]])}i=m,c=r-u}e.ironB.horizontal(i,c,!1)}else _t(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);_t(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),Q0.push(Lo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,h)),o===je?Q0.push(Lo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,h)):Q0.push(Lo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,h))}function H1(e,o,s,n,t,r,a,h){const f=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],i=o.p[0]+o.d[0]*s+o.n[0]*.03,c=o.p[1]+o.d[1]*s+o.n[1]*.03,l=i+f[0]*(n/2),u=c+f[1]*(n/2),m=[f[0]*h,f[1]*h];e.timber.obox(l,u,m[0],m[1],n,.035,t,t+.06),e.timber.obox(l,u,m[0],m[1],n,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(l+f[0]*p*(n/2-.025),u+f[1]*p*(n/2-.025),m[0],m[1],.05,.035,t,r);for(let p=t+.08;p<r-.08;p+=.055)e.timber.obox(l,u,m[0],m[1],n-.08,.026,p,p+.035)}function Do(e,o,s,n,t,r,a,h=e.timber){o(h,s,s+.05,a,a+.035,t,r),o(h,n-.05,n,a,a+.035,t,r),o(h,s,n,a,a+.035,t,t+.06),o(h,s,n,a,a+.035,r-.06,r);for(let i=t+.08;i<r-.08;i+=.055)o(h,s+.04,n-.04,a+.005,a+.035-.004,i,i+.035)}function dn(e,o,s,n,t,r,a,h=!1){const f=n/2+.06,i=.016,c=h?-.005:.01;for(let l=s-f+.05;l<=s+f-.04;l+=.105)o(e.ironG,l-i/2,l+i/2,a-i,a,t-.02,r+.02);for(const l of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-f,s+f,a-i*1.4,a+.004,l-.012,l+.012),o(e.ironG,s-f-.01,s-f+.01,c,a,l-.01,l+.01),o(e.ironG,s+f-.01,s+f+.01,c,a,l-.01,l+.01);if(h)for(const l of[s-f,s+f])o(e.ironG,l-.008,l+.008,a-i,a,t-.02,r+.02);else for(let l=t+.2;l<r-.1;l+=.3)o(e.ironG,s-f-.008,s-f+.008,.02,a,l-.008,l+.008),o(e.ironG,s+f-.008,s+f+.008,.02,a,l-.008,l+.008);o(e.painted,s-f-.08,s+f+.08,0,a+.07,r+.03,r+.1),o(e.painted,s-f-.04,s+f+.04,0,a+.04,r+.1,r+.15),o(e.terra,s-f-.05,s+f+.05,0,a+.05,t-.1,t-.03)}let an=[];function jr(e,o,s,n){e({obox:(r,a,h,f,i,c,l)=>an.push([r,a,l,n])},o-.01,o+.01,0,.002,s,s+.01)}function ds(e,o,s,n,t,r){const a=n/2;jr(o,s,t-.11,a+.08);const h=.17;o(e.glass,s-a,s+a,-.02,.006,t,r),o(e.painted,s-a-.12,s-a,0,h,t-.02,r+.12),o(e.painted,s+a,s+a+.12,0,h,t-.02,r+.12),o(e.painted,s-a-.12,s+a+.12,0,h,r,r+.12),o(e.painted,s-a-.17,s+a+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-a,s+a,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-a-.14,s+a+.14,0,h+.07,t-.06,t),o(e.painted,s-a-.1,s+a+.1,0,h-.02,t-.11,t-.06)}function ol(e,o,s,n,t){const r=n/2,a=2.12,h=t()<.7?e.timber:e.timberDark;o(h,s-r,s+r,-.04,0,0,a);const f=n>1.15?2:1,i=n/f;for(let c=0;c<f;c++){const l=s-r+c*i;for(let u=0;u<3;u++){const m=.18+u*.64;o(h,l+.09,l+i-.09,0,.022,m,m+.52)}o(e.ironB,l+i*(c===0?.85:.15)-.015,l+i*(c===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,a+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,a+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,a,a+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,a+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,a+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,a+.09,a+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),jr(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function Wr(e,o,s,n){o(e.painted,s-.13,s+.13,0,.03,n-.08,n+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,n+t*.028-.006,n+t*.028+.006)}function n1(e,o,s,n){o(e.painted,s-.045,s+.045,.04,.13,.12,n-.15);for(let t=.6;t<n-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,n-.22,n-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function Rr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function sl(e,o,s){const n=Xo(o),t=(m,p,v=0)=>[o.p[0]+m*o.d[0]+v*o.n[0],p,o.p[1]+m*o.d[1]+v*o.n[1]],r=s?3.01:3.45,a=s?5.035:4.62,h=.1,f=-.17,i=s?.84:.76,c=s?.11:.98,l=c+i+(s?.3:.18),u=(m,p,v,b=v,M=o.H)=>{e.stucco.quadUV(t(p,b),t(m,v),t(m,M),t(p,M),[o.len-p,b],[o.len-m,v],[o.len-m,M],[o.len-p,M])};u(0,o.len,-.02,-.02,r),u(0,c,r),u(c+i,l,r),u(l+i,o.len,r);for(const m of[c,l]){const p=m+i;e.stucco.quad(t(m,r,f),t(m,r),t(m,a),t(m,a,f)),e.stucco.quad(t(p,r),t(p,r,f),t(p,a,f),t(p,a)),n(e.painted,m,p,f,.018,r-.036,r),e.painted.quad(t(m,r-.036),t(m,r-.036,.018),t(p,r-.036,.018),t(p,r-.036));const v=y=>a+4*h*y*(1-y);for(let y=0;y<12;y++){const S=m+i*y/12,k=m+i*(y+1)/12,A=v(y/12),P=v((y+1)/12);u(S,k,A,P),e.stucco.quad(t(S,A,f),t(S,A),t(k,P),t(k,P,f)),e.timberDark.quad(t(k,a-.04,f),t(S,a-.04,f),t(S,A,f),t(k,P,f))}e.glass.quad(t(p,r,f),t(m,r,f),t(m,a-.04,f),t(p,a-.04,f)),n(e.timberDark,m,p,f,-.08,a-.055,a-.024),e.timberDark.quad(t(m,a-.055,f),t(m,a-.055,-.08),t(p,a-.055,-.08),t(p,a-.055,f));for(const y of[m,p-.032])n(e.timberDark,y,y+.032,f,-.08,r,a-.055);const b=s?.385:.345,M=r+.014,x=a-.059;for(const y of[!1,!0]){const S=!s&&y&&m===c?80*Math.PI/180:0,k=Math.cos(S),A=Math.sin(S),P=y?p-.033-b*k:m+.033,z=-.073+b*A,D=(N,ie,pe)=>t(P+N*k+pe*A,ie,z-N*A+pe*k),[B,,J]=D(0,0,0),ne=Xo({p:[B,J],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),O=y?p-.033:m+.033;for(const N of[M+.12,x-.17])n(e.ironB,O-.011,O+.011,-.092,-.052,N,N+.05);const K=.036,fe=(N,ie,pe,qe)=>{ne(e.timber,N,ie,-.019,.019,pe,qe),e.timber.quad(D(N,pe,-.019),D(N,pe,.019),D(ie,pe,.019),D(ie,pe,-.019))};fe(0,K,M,x),fe(b-K,b,M,x);const me=(M+x)/2,ge=s?21:11;for(const[N,ie]of[[M,M+.05],[me-.03,me+.03],[x-.05,x]])fe(K,b-K,N,ie);for(const N of[M+.05,me+.03])for(let ie=0;ie<ge;ie++){const pe=N+.003+ie*(s?.0425:.041),qe=K,Oe=b-K;e.timber.quad(D(Oe,pe,.015),D(qe,pe,.015),D(qe,pe+.032,-.014),D(Oe,pe+.032,-.014)),e.timberDark.quad(D(qe,pe,.015),D(Oe,pe,.015),D(Oe,pe+.026,-.014),D(qe,pe+.026,-.014)),e.timberDark.quad(D(qe,pe+.026,-.014),D(Oe,pe+.026,-.014),D(Oe,pe+.032,-.014),D(qe,pe+.032,-.014))}}}}function al(e,o){const s=Xo(o),n=(x,y,S)=>[o.p[0]+x*o.d[0]+S*o.n[0],y,o.p[1]+x*o.d[1]+S*o.n[1]],t=(x,y,S,k,A,P,z)=>{s(x,y,S,k,A,P,z),x.quad(n(y,P,k),n(y,P,A),n(S,P,A),n(S,P,k))},r=2.96,a=5.16,h=o.len-.095,f=x=>o.len-.126*x,i=(x,y,S)=>{const k=K=>[n(0,K,0),n(o.len,K,0),n(f(.945),K,.945),n(0,K,.945)],[A,P,z,D]=k(y),[B,J,ne,O]=k(S);x.quad(A,D,z,P),x.quad(B,J,ne,O),x.quad(z,D,O,ne),x.quad(D,A,B,O),x.quad(P,z,ne,J)};i(e.painted,r-.17,r-.025),i(e.terra,r-.025,r),t(e.timberDark,0,h,.77,.895,a,a+.105),t(e.painted,0,h,.79,.946,a+.105,a+.21),t(e.painted,0,h,.93,.967,a+.116,a+.139);const c=[.19,1.31,2.52,h-.19];for(const x of c){t(e.timber,x-.05,x+.05,.78,.88,r,a-.068);for(const[y,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,x-S,x+S,.763,.895,a+y,a+Math.min(0,y+.025))}const l=(x,y)=>{t(e.timber,x,y,.803,.863,r+.845,r+.89),t(e.timber,x,y,.807,.859,r+.055,r+.09);const S=Math.ceil((y-x)/.115);for(let k=1;k<S;k++){const A=x+(y-x)*k/S;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let u=0;for(const x of c)l(u,x-.05),u=x+.05;l(u,h);const m=.99,p=o.H-.09,v=a+.21,b=x=>n(x*o.len/f(m),p-.085,0),M=x=>n(x,v-.085,m);e.soffit.quad(b(0),M(0),M(f(m)),b(f(m)));for(let x=0;x<17;x++){const y=f(m)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(x+k/6)*y,P=(x+(k+1)/6)*y,z=S(k),D=S(k+1),B=n(A*o.len/f(m),p+z,0),J=n(P*o.len/f(m),p+D,0),ne=n(P,v+D,m),O=n(A,v+z,m);e.eaveClay.quad(B,J,ne,O);const K=n(A,v+z-.032,m),fe=n(P,v+D-.032,m);e.eaveClay.quad(fe,K,O,ne),e.painted.quad(M(P),M(A),K,fe),!x&&!k&&e.painted.quad(M(A),b(A),B,O),x===16&&k===5&&e.painted.quad(b(P),M(P),ne,J)}}}function nl(e,o,s){const n=Xo(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),a=t/r,h=lr.some(({facade:i})=>[o.p,o.q].every(([c,l])=>i.some(([u,m])=>Math.hypot(c-u,l-m)<.001))),f=o.H>4.5;for(let i=0;i<r;i++){const c=a*(i+.5),l=s(),u=l<.62&&s()<.55;if(!h&&l<.62?(ds(e,n,c,.8,1,2),u?(Do(e,n,c-.41,c-.01,1.01,1.99,.03,e.shutterG),Do(e,n,c+.01,c+.41,1.01,1.99,.03,e.shutterG)):(Do(e,n,c-.98,c-.56,1.01,1.99,0,e.shutterG),Do(e,n,c+.56,c+.98,1.01,1.99,0,e.shutterG))):!h&&l<.8&&(ds(e,n,c,.5,1.45,1.95),dn(e,n,c,.5,1.45,1.95,.1)),f&&s()<.85){const m=s()<.5;Rr(o.p,o.q)||(ds(e,n,c,.8,3.55,4.75),m?(Do(e,n,c-.98,c-.56,3.56,4.74,0,e.shutterG),Do(e,n,c+.56,c+.98,3.56,4.74,0,e.shutterG)):(Do(e,n,c-.41,c-.01,3.56,4.74,.03,e.timber),Do(e,n,c+.01,c+.41,3.56,4.74,.03,e.timber)))}s()<.3&&Wr(e,n,c+.9,.3)}t>3&&s()<.6&&n1(e,n,t-.25,o.H)}function rl(e,o,s,n,t){e.stucco.obox(o,s,1,0,.6,.48,n,n+t),e.painted.obox(o,s,1,0,.7,.58,n+t,n+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,n+t+.06,n+t+.3);e.terra.obox(o,s,1,0,.8,.66,n+t+.3,n+t+.36),e.roof.obox(o,s,1,0,.74,.6,n+t+.36,n+t+.44)}function il(e,o,s,n){ds(e,o,s,.85,n+.1,n+2.15),o(e.painted,s-.85,s+.85,0,.55,n-.1,n),o(e.ironB,s-.85,s+.85,.5,.54,n+.92,n+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,n,n+.93);o(e.ironB,s-.86,s-.84,0,.54,n+.92,n+.96),o(e.ironB,s+.84,s+.86,0,.54,n+.92,n+.96)}function cl(e,o,s,n,t,r){o(e.ironB,s-.015,s+.015,0,.26,n+.33,n+.36),o(e.ironB,s-.04,s+.04,0,.02,n+.2,n+.42),o(e.lantern,s-.07,s+.07,.17,.31,n,n+.28),o(e.ironB,s-.095,s+.095,.145,.335,n+.28,n+.33),o(e.ironB,s-.05,s+.05,.19,.29,n+.33,n+.38),o(e.ironB,s-.08,s+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*s+r.n[0]*.24,h=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:a,y:n+.14,z:h,hanging:!1})}function ll(e,o,s,n,t,r){const{at:a,y:h}=tn.lamp,f=h-.12,i=h+.27,c=Xo(o),l=(P,z,D)=>[o.p[0]+o.d[0]*(a+P)+o.n[0]*z,D,o.p[1]+o.d[1]*(a+P)+o.n[1]*z],[u,,m]=l(0,r,f);c(e.ironB,a-.05,a+.05,0,.025,f-.32,f-.035),c(e.ironB,a-.014,a+.014,.022,r+.012,f-.109,f-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,z])=>new R(...l(0,P,f+z)));Q0.push(new _a(new Us(p),24,.011,6,!1)),Q0.push(Lo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,f-.104,m));const v=new Vt,b=(P,z)=>[l(-P,r-P,z),l(P,r-P,z),l(P,r+P,z),l(-P,r+P,z)],M=b(.079,f),x=b(.142,i),y=b(.167,i+.03),S=b(.063,i+.164);for(let P=0;P<4;P++){const z=(P+1)%4;v.quad(M[P],M[z],x[z],x[P]),e.ironB.quad(y[P],y[z],S[z],S[P]);const D=new ui(new R(...M[P]),new R(...x[P]));Q0.push(new _a(D,1,.012,6,!1))}for(const[P,z,D]of[[.092,f-.026,f],[.17,i,i+.03],[.066,i+.164,i+.195]])c(e.ironB,a-P,a+P,r-P,r+P,z,D);Q0.push(Lo([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,i+.195,m));const k=new $t(v.build(),Zt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Bo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new $t(Lo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,f,m,12),n.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:u,y:f+.11,z:m,hanging:!1})}function hl(e,o,s,n){const t=Xo(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),h=r/a,f=o.H>4.5;for(let i=0;i<a;i++){const c=h*(i+.5),l=s();if(l<.42?(ds(e,t,c,.95,.85,1.95),s()<.6&&(Do(e,t,c-.46,c-.01,.86,1.94,.008),Do(e,t,c+.01,c+.46,.86,1.94,.008)),dn(e,t,c,.95,.85,1.95,.26),s()<.5&&Wr(e,t,c+.85,.32)):l<.62?ol(e,t,c,s()<.5?1:1.4,s):l<.78&&(ds(e,t,c,.6,1.25,1.85),dn(e,t,c,.6,1.25,1.85,.12)),o.kind==="pool"&&l<.78&&s()<.6&&Q2(e,o,c-Math.min(1,h*.42),c+Math.min(1,h*.42),2.45,1.15),f&&o.kind==="pool"&&s()<.5)el(e,o,c,3.3,Math.min(1.9,h*.8));else if(f){const u=s();if(u<.55){ds(e,t,c,.9,3.55,4.85);const m=O1(s)*1.3+.15,p=O1(s)*1.3+.15;H1(e,o,c-.58,.46,3.55,4.85,Math.PI-m,1),H1(e,o,c+.58,.46,3.55,4.85,p,1)}else u<.75?il(e,t,c,3.3):u<.85&&(ds(e,t,c,.9,3.55,4.85),Do(e,t,c-.46,c-.01,3.56,4.84,.06),Do(e,t,c+.01,c+.46,3.56,4.84,.06))}i%3===1&&s()<.7&&cl(e,t,Math.min(r-.3,c+h*.5),2.25,n,o)}r>3&&s()<.75&&n1(e,t,.25,o.H),r>7&&s()<.5&&n1(e,t,r-.25,o.H)}function O1(e){return e()}function fl(e,o){const s=Xo(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function va(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,a=o.H-.06,h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],f=h(-.05,.55),i=h(o.len+.05,.55),c=h(o.len+.05,-t),l=h(-.05,-t),u=Math.hypot(.55+t,r);e.roof.quadUV([f[0],a,f[1]],[i[0],a,i[1]],[c[0],a+r,c[1]],[l[0],a+r,l[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([i[0],a-.05,i[1]],[f[0],a-.05,f[1]],[l[0],a+r-.05,l[1]],[c[0],a+r-.05,c[1]]),e.soffit.quad([f[0],a-.05,f[1]],[i[0],a-.05,i[1]],[c[0],a+r-.05,c[1]],[l[0],a+r-.05,l[1]]);const m=Xo(o);for(let p=.18;p<o.len-.1;p+=.5)m(e.timberDark,p-.04,p+.04,0,.55-.12,a-.13,a-.05);m(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),m(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[p,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const M=new ko(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(p+o.d[0]*b-o.n[0]*.028,a+.018,v+o.d[1]*b-o.n[1]*.028),Qs.push(M)}}m(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,a+r),m(e.terra,-.06,o.len+.06,-t-.12,-t+.1,a+r-.02,a+r+.07),m(e.terra,-.06,o.len+.06,-t-.08,-t+.06,a+r+.07,a+r+.12);for(const p of[-.05,o.len+.05]){const v=h(p,.55),b=h(p,-t);e.stucco.quad([v[0],a-.05,v[1]],[b[0],a-.05,b[1]],[b[0],a+r-.03,b[1]],[v[0],a-.03,v[1]]),e.stucco.quad([v[0],a-.03,v[1]],[b[0],a+r-.03,b[1]],[b[0],a-.05,b[1]],[v[0],a-.05,v[1]])}}function Ds(e,o,s,n,t,r,a,h,f=r){const i=new Jo;i.moveTo(-s,n),i.lineTo(-r,n),i.lineTo(-r,a),i.absellipse(0,a,r,f,Math.PI,0,!0),i.lineTo(r,n),i.lineTo(s,n),i.lineTo(s,t),i.lineTo(-s,t),i.lineTo(-s,n);const c=new rs(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[l,u]=X(e,o,0),m=new U0().makeBasis(new R(e.az,0,-e.ax),new R(0,1,0),new R(e.ax,0,e.az));return m.setPosition(l,0,u),c.applyMatrix4(m),c}function _t(e,o,s,n,t,r,a,h){const[f,i]=X(o,(s+n)/2,(t+r)/2);e.obox(f,i,o.ax,o.az,n-s,r-t,a,h)}function dl(e){const o=new Vt,s=new qo;s.name="architecture";const n=new Vt,t={stucco:new Vt,painted:new Vt,glass:new Vt,timber:new Vt,timberDark:new Vt,ironG:new Vt,ironB:new Vt,terra:new Vt,eaveClay:new Vt,roof:new Vt,lantern:new Vt,ceramic:new Vt,rubber:new Vt,soffit:new Vt,pane:new Vt,awning:new Vt,shutterG:new Vt,coir:new Vt,hose:new Vt},r=[],a=[],h=[],f=[],i=x0(E0.origin,E0.along),c=[];Q0=[],Qs=[],an=[];const l=J2();for(const F of Wi)l.push([Mo(F)]);const u=Dn.filter(F=>!F.passage||F.passage==="Calle Elena covered walkway").map(F=>[Mo(F.ring),...F.holes.map(Mo)]);let m=[];try{m=b1.difference(b1.union(u[0],...u.slice(1)),...l)}catch(F){console.warn("pilot: clipping failed",F),m=u.map(te=>te)}const p=(F,te)=>{for(const de of Dn)if(hs(F,te,de.ring)){const we=Gs(de.id)/4294967296;return de.floors>=2?5.75+we*.5:de.floors===1?3.15+we*.3:2.6}return 5.9};for(const F of m){const te=F[0];if(Math.abs(on(te))<1.5)continue;let de=0,we=0;for(const We of te)de+=We[0],we+=We[1];de/=te.length,we/=te.length;let Te=p(de,we);if(!hs(de,we,te)){const We=te[0],$=te[1];Te=p((We[0]+$[0])/2+.01,(We[1]+$[1])/2+.01)}t.stucco.seed=Gs(String(de.toFixed(1)))%997/997;const ve=Ae(Gs(de.toFixed(1)+"/"+we.toFixed(1)))()<.62,ke=F.map((We,$)=>{const oe=We.slice(0,-1),xe=on(oe);return($===0?xe>0:xe<0)?oe:oe.slice().reverse()});for(const We of ke)for(let $=0;$<We.length;$++){const oe=We[$],xe=We[($+1)%We.length],$e=xe[0]-oe[0],st=xe[1]-oe[1],Ee=Math.hypot($e,st);if(Ee<.05)continue;const et=[$e/Ee,st/Ee],_e=[et[1],-et[0]],[Ge,Ye]=ft(to,(oe[0]+xe[0])/2,(oe[1]+xe[1])/2),xt=Ge>-2&&Ge<32&&Math.abs(Ye)<12?n:t.stucco,kt=Rr(oe,xe);kt?sl(t,{p:oe,d:et,n:_e,len:Ee,H:Te},kt==="loggia"):xt.quad([xe[0],-.02,xe[1]],[oe[0],-.02,oe[1]],[oe[0],Te,oe[1]],[xe[0],Te,xe[1]],0,-.02);const ae=(oe[0]+xe[0])/2+_e[0]*.5,ze=(oe[1]+xe[1])/2+_e[1]*.5;if(Ri(ae,ze))continue;let ye="back";for(const Le of Fo)As(Le,ae,ze).d<Le.front+.6&&(ye="lane");ae>Bt.x0&&ae<Bt.x1&&ze>Bt.z0&&ze<Bt.z1&&(ye="pool");{const Le=ze>68?Qn:Jn,Me=Le[0]-ae,ct=Le[1]-ze,Ft=Math.hypot(Me,ct);ye==="back"&&Ft<30&&(Me*_e[0]+ct*_e[1])/Ft>.55&&Ee>2.5&&(ye="pool")}const Pe=zo(vo[0],ae,ze,.6)||zo(vo[1],ae,ze,.8)||zo(vo[3],ae,ze,.8);Pe&&(ye="back");const Ue=Ti(ae,ze)?uo([...Object.values(t).map(Le=>Le.idx),Q0,Qs,a,an]):void 0,Xe={p:oe,q:xe,d:et,n:_e,len:Ee,H:Te,kind:ye};let Be=.2;{const Le=(oe[0]+xe[0])/2,Me=(oe[1]+xe[1])/2;for(;Be<8&&hs(Le-_e[0]*Be,Me-_e[1]*Be,te);)Be+=.2}if(ye==="back"&&!Pe&&We===ke[0]&&Ee>2.4){const Le=(oe[0]+xe[0])/2+_e[0]*1.6,Me=(oe[1]+xe[1])/2+_e[1]*1.6;let Ft=Le>za.x0-12&&Le<za.x1+12&&Me>za.z0-12&&Me<za.z1+12&&!U1(m,Le,Me);for(const St of vo)zo(St,Le,Me,.6)&&(Ft=!1);Ft&&nl(t,Xe,Ae(Gs("b"+oe[0].toFixed(2)+","+oe[1].toFixed(2))))}if(ye==="lane"||ye==="pool"){const Le=Ae(Gs(oe[0].toFixed(2)+","+oe[1].toFixed(2)));hl(t,Xe,Le,a),Le()<.35&&Ee>2&&h.push({p:oe,q:xe,n:_e,top:Math.min(Te,3.2)})}$<0||We!==ke[0]||(ve||ye==="lane"||ye==="pool"?Ee>.8&&va(t,Xe,Be/2-.05):kt==="loggia"?al(t,Xe):Ee>.3&&fl(t,Xe)),Ue==null||Ue()}if(ve&&Math.abs(on(te))>28&&hs(de,we,te)){const We=Ae(Gs("ch"+de.toFixed(1))),$=de+(We()-.5)*1.5,oe=we+(We()-.5)*1.5;hs($,oe,te)&&rl(t,$,oe,Te-.1,1.7+We()*.5)}try{t.painted.horizontal(ke[0],Te,!0,void 0,ke.slice(1))}catch{}}const v=je,b=6.15,M=So;t.painted.horizontal(h0(v,0,M,-Je-.26,Je+.26),ts,!1),_t(t.stucco,v,0,M,-Je-.3,Je+.3,ts,b);const{risers:x,rampLength:y,rampAcross:S}=B0.level,k=(F,te,de,we)=>{const Te=h0(v,F,te,de,we);for(let ve=0;ve<4;ve++){const[ke,We]=Te[ve],[$,oe]=Te[(ve+1)%4];t.terra.quad([ke,0,We],[ke,He,We],[$,He,oe],[$,0,oe])}t.terra.horizontal(Te,0,!1)};k(x[2]+.04,M,-Je,S[0]),k(B0.level.rampLength,M,S[0],Je),k(j0.a0,j0.a1,-j0.hw,j0.hw);const A=He/x.length;for(let F=0;F<2;F++){const te=x[F];_t(t.painted,v,te,x[F+1],-Je,S[0],0,(F+1)*A-.03),_t(t.terra,v,te+.04,x[F+1],-Je,S[0],(F+1)*A-.03,(F+1)*A),_t(t.painted,v,te,te+.04,-Je,S[0],(F+1)*A-.03,(F+1)*A+.004)}_t(t.painted,v,x[2],x[2]+.04,-Je,S[0],0,He+.004);{const F=S[0],te=Je,de=X(v,0,F),we=X(v,0,te),Te=X(v,y,F),ve=X(v,y,te);t.rubber.quad([de[0],0,de[1]],[we[0],0,we[1]],[we[0],.005,we[1]],[de[0],.005,de[1]]),t.rubber.quad([de[0],.005,de[1]],[we[0],.005,we[1]],[ve[0],He,ve[1]],[Te[0],He,Te[1]]),t.painted.quad([de[0],0,de[1]],[Te[0],0,Te[1]],[Te[0],He,Te[1]],[de[0],.005,de[1]])}const P=[],z=Je-.05;P.push(Ds(v,-.3,Je+.3,0,b,z,1.72,.3,z*Cr)),P.push(Ds(v,M-.3,Je+.3,He-.01,b,1.15,He+1.42,.32));const D=new Set(P),B=(F,te)=>{const de=F.map(([we,Te])=>X(v,we,Te));t.painted.horizontal(de,te,!1),t.painted.horizontal(de,te+.08);for(let we=0;we<de.length;we++){const[Te,ve]=de[we],[ke,We]=de[(we+1)%de.length];t.painted.quad([ke,te,We],[Te,te,ve],[Te,te+.08,ve],[ke,te+.08,We])}};for(const F of[-1,1]){const te=Je+.004,de=j0.hw+.004,we=[[M-.36,1.11],[M+.08,1.11],[M+.08,de],[M+.016,de],[M+.016,1.154],[M-.296,1.154],[M-.296,te],[M-.36,te]];F<0&&we.reverse(),B(we.map(([Te,ve])=>[Te,ve*F]),He+1.37)}B([[-.36,-Je-.3],[-.28,-Je-.296],[-.28,-Je+.046],[-.36,-Je+.05]],1.67);const J=j0;_t(t.stucco,v,J.a0,J.a1+.3,-J.hw-.3,-J.hw,0,3.4);const ne=(F,te,de,we,Te,ve,ke)=>{const We=Te>0?Math.min(de,J.a1-.205):de;_t(F,v,te,We,J.hw-Te,J.hw-we,ve,ke),ve>0&&F.horizontal(h0(v,te,We,J.hw-Te,J.hw-we),ve,!1)},O=.165;ne(t.stucco,J.a0,J.a1+.3,-.3,-O,0,3.4);let K=J.a0;for(const[F,te,de,we]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Te=F-te,ve=F+te;ne(t.stucco,K,Te,-O,0,0,3.4),ne(t.terra,Te,ve,-O,0,0,He+.04);const ke=new Jo;ke.moveTo(-te,de),ke.quadraticCurveTo(0,de+2*we,te,de),ke.lineTo(te,3.4),ke.lineTo(-te,3.4),ke.closePath();const We=new rs(ke,{depth:O,bevelEnabled:!1,curveSegments:16}),[$,oe]=X(v,F,J.hw);We.applyMatrix4(new U0().makeBasis(new R(v.ax,0,v.az),new R(0,1,0),new R(v.cx,0,v.cz)).setPosition($,0,oe)),P.push(We);for(let xe=0;xe<8;xe++){const $e=1.38+.084*xe;ne(t.ceramic,F-.04,F+.04,-O,-O+.012,$e,$e+.081)}K=ve}ne(t.painted,11.4,12.16,0,.07,2.52,2.63),ne(t.painted,11.36,12.17,0,.1,2.63,2.68),ne(t.stucco,K,12.33,-O,0,0,3.4),ne(t.stucco,12.71,J.a1+.3,-O,0,0,3.4),ne(t.stucco,12.33,12.71,-O,0,0,.82),ne(t.stucco,12.33,12.71,-O,0,2.46,3.4),ne(t.timberDark,12.33,12.71,-O,-.12,.82,2.46),dn(t,ne,12.52,.38,.85,2.43,.095,!0);const fe=xa.opening/2+xa.pierWidth/2,me=.075,ge=fe-xa.pierWidth/2,N=(ge+me)/2,ie=He+2,pe=ie-He-.06,qe=pe/2,Oe=J.a1;for(const F of[-fe,0,fe]){const te=F===0?me:xa.pierWidth/2;_t(t.painted,v,Oe-.13,Oe+.13,F-te,F+te,He,ie),_t(t.painted,v,Oe-.17,Oe+.17,F-te-.04,F+te+.04,ie-.055,ie)}const At=(F,te,de,we,Te,ve)=>{const ke=We=>{const $=Math.abs(We),oe=$<we?$/we:1+($-we)/(de-we);return Te+ve*(.74-.26*Math.cos(oe*Math.PI))};for(const We of[!1,!0]){const $=new Jo,oe=We?.36:.28;$.moveTo(-de,We?ke(-de)-.044:Te);for(let Ee=1;Ee<=24;Ee++){const et=de*(Ee/12-1);$.lineTo(et,We?ke(et)-.044:Te)}for(let Ee=24;Ee>=0;Ee--){const et=de*(Ee/12-1);$.lineTo(et,ke(et)-(We?0:.044))}$.closePath();const xe=new rs($,{depth:oe,bevelEnabled:!1}),[$e,st]=X(v,F-oe/2,te);xe.applyMatrix4(new U0().makeBasis(new R(-v.cx,0,-v.cz),new R(0,1,0),new R(v.ax,0,v.az)).setPosition($e,0,st)),P.push(xe)}};At(Oe,0,J.hw,N,ie,.16);for(const F of[-1,1]){const te=F*N,de=(ge-me)/2,we=te-.0425,Te=te+.0425,ve=ie+.014;_t(t.ironB,v,Oe-.151,Oe-.138,we,Te,ve,ve+.08),t.ironB.horizontal(h0(v,Oe-.151,Oe-.138,we,Te),ve,!1);const ke=(oe,xe,$e,st)=>_t(t.ironB,v,Oe-xe,Oe+xe,te+oe-xe,te+oe+xe,He+$e,He+st);for(const oe of[-1,1]){ke(oe*(de-.02),.019,.05,pe);const xe=oe*(de-.02)*.63;ke(xe,.011,.05,qe-.042),ke(xe,.011,qe+.042,pe);const[$e,st]=X(v,Oe,te+xe),Ee=new zs(.045,.01,6,16);Ee.rotateY(Math.atan2(-v.cz,v.cx)).translate($e,He+qe,st),Q0.push(Ee),ke(oe*(de-.02)*.31,.009,.05,pe);for(const et of[-1,1]){const _e=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ge,Ye])=>{const[xt,kt]=X(v,Oe,te+oe*Ge);return new R(xt,He+qe+et*Ye,kt)});Q0.push(new _a(new Us(_e),14,.007,5,!1))}}ke(0,.01,.05,pe);const We=te+F*(de-.02),$=te-F*(de-.055);_t(t.ironB,v,Oe-.041,Oe+.029,$-.05,$+.05,He+qe-.15,He+qe+.025);for(const oe of[.17,pe-.405]){_t(t.ironB,v,Oe-.031,Oe+.031,We-.049,We+.049,He+oe,He+oe+.045);const[xe,$e]=X(v,Oe-.028,We);Q0.push(Lo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],xe,He+oe-.02,$e,10))}for(const oe of[.05,pe-.045])_t(t.ironB,v,Oe-.034,Oe+.034,te-de,te+de,He+oe,He+oe+.045)}const Ze=so,Ht=He+2.25;for(const F of[-1,1]){const te=(Te,ve,ke,We,$,oe,xe)=>_t(Te,v,ve,ke,F>0?We:-$,F>0?$:-We,oe,xe);te(t.stucco,Ze.a0,Ze.a1+.3,Ze.hw,Ze.hw+.3,0,Ht),te(t.painted,Ze.a0,Ze.a1+.3,Ze.hw-.04,Ze.hw+.34,Ht,Ht+.07),te(t.painted,Ze.a0+.3,Ze.a1-.3,Ze.path,Ze.path+.1,He,He+.16);const de=X(v,F>0?Ze.a0+.4:Ze.a1-.4,F*Ze.hw),we=X(v,F>0?Ze.a1-.4:Ze.a0+.4,F*Ze.hw);h.push({p:de,q:we,n:[-v.cx*F,-v.cz*F],top:Ht+.05});for(let Te=Ze.a0+.6;Te<Ze.a1-.4;Te+=.6){const[ve,ke]=X(v,Te,F*(Ze.path+Ze.hw)/2+F*.05);f.push({x:ve,z:ke,nx:v.cx*F,nz:v.cz*F,width:Ze.hw-Ze.path-.12,lane:"garden",s:Te})}}for(const F of[-1,1]){const te=(Te,ve,ke,We,$,oe,xe)=>_t(Te,v,ve,ke,F>0?We:-$,F>0?$:-We,oe,xe);te(t.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,3.4,6.14),te(t.painted,J.a0,J.a1+.32,J.hw-.025,J.hw+.32,6.14,6.22),te(t.stucco,J.a1+.1,J.a1+.3,J.hw+.3,Ze.hw,0,6.14),te(t.painted,J.a1+.08,J.a1+.32,J.hw+.32,Ze.hw,6.14,6.22),te(t.stucco,Ze.a0,Ze.a1+.3,Ze.hw,Ze.hw+.3,Ht+.07,6.14),te(t.painted,Ze.a0,Ze.a1+.3,Ze.hw-.025,Ze.hw+.32,6.14,6.22);const de=J.a1-(F>0?.98:1.38),we=F>0?3.63:3.82;te(t.timberDark,de-.44,de+.44,J.hw-.055,J.hw,we,5.25);for(let Te=0;Te<2;Te++){const ve=de-.395+.405*Te;te(t.shutterG,ve,ve+.385,J.hw-.071,J.hw-.055,we+.04,5.21)}te(t.terra,de-.5,de+.5,J.hw-.2,J.hw,we-.065,we),t.painted.horizontal(h0(v,de-.5,de+.5,F*J.hw,F*(J.hw-.2)),we-.065,!1);for(let Te=-4;Te<=4;Te++)te(t.ironB,de+Te*.11-.009,de+Te*.11+.009,J.hw-.168,J.hw-.15,we,we+.88);te(t.ironB,de-.46,de+.46,J.hw-.18,J.hw-.14,we+.88,we+.915);for(const Te of[de-.46,de+.44])te(t.ironB,Te,Te+.02,J.hw-.14,J.hw,we+.88,we+.915)}{const de=(we,Te,ve,ke,We,$)=>_t(we,v,27.85-ke,27.85+ke,-.52+Te,-.52+ve,We,$);for(const we of[-1,1]){const Te=we*.575;de(t.painted,Math.min(.99*we,1.54*we),Math.max(.99*we,1.54*we),.14,0,2.56);for(let ve=-3;ve<=3;ve++){const ke=Te+ve*.135;de(t.ironB,ke-.013,ke+.013,.017,.04,2.3)}for(const ve of[.04,2.26])de(t.ironB,Te-.415,Te+.415,.021,ve,ve+.04);if(we<0)for(let ve=0;ve<6;ve++){const ke=Te-.405+ve*.135;_t(t.timber,v,27.85+.028,27.85+.075,-.52+ke,-.52+ke+.133,0,2.3)}}de(t.painted,-.16,.16,.14,0,2.3),de(t.painted,-.99,.99,.14,2.3,2.56),At(27.85,-.52,1.27,.575,2.56,.16),_t(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),_t(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const b0=Dn.find(F=>F.id==="6265201UF1366N_part2");if(b0){const[F,te]=[...b0.ring].sort((et,_e)=>ft(v,...et)[0]-ft(v,..._e)[0]).slice(0,2).sort((et,_e)=>ft(v,...et)[1]-ft(v,..._e)[1]),de=te[0]-F[0],we=te[1]-F[1],Te=Math.hypot(de,we),ve=Te/2,ke=x0([(F[0]+te[0])/2,(F[1]+te[1])/2],[we,-de]),We=(et,_e,Ge,Ye,xt,kt,ae)=>_t(et,ke,_e,Ge,Ye,xt,kt,ae),$=2.17,oe=1.08,xe=4.22,$e=5.7,st=6.06,Ee=2.2;P.push(Ds(ke,0,ve,0,xe,oe,$,.32)),We(t.stucco,.32,Ee,-ve,ve,$+oe,st),t.soffit.horizontal(h0(ke,.32,Ee,-oe,oe),$+oe,!1),We(t.painted,0,.32,-ve,ve,$e,st),We(t.painted,-.035,.32,-.083,.083,xe,$e),We(t.painted,-.055,0,-ve,ve,$e,$e+.07),We(t.painted,-.052,0,-ve,ve,xe-.1,xe),We(t.ironB,-.065,0,-.054,.054,3.55,3.92),We(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),We(t.pane,-.342,-.158,-.092,.092,3.51,3.83),We(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),We(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const et of[-.092,.092])We(t.ironB,-.353,-.329,et-.012,et+.012,3.51,3.83);for(const et of[-1,1]){const _e=(Ge,Ye,xt,kt,ae,ze,ye)=>We(Ge,Ye,xt,et>0?kt:-ae,et>0?ae:-kt,ze,ye);_e(t.stucco,.32,Ee,oe,ve,0,$+oe),_e(t.painted,0,.32,ve-.16,ve,xe,$e),_e(t.timberDark,.12,.32,.083,ve-.16,xe,$e);for(let Ge=0;Ge<3;Ge++){const Ye=(ve-.3)/3,xt=.12+Ge*Ye;if(Ge===2){_e(t.timberDark,.065,.12,xt,xt+Ye-.035,xe+.06,$e-.065);for(let kt=0;kt<18;kt++){const ae=xe+.092+.074*kt;_e(t.timber,.043,.065,xt+.023,xt+Ye-.058,ae,ae+.042)}}else _e(t.glass,.1,.12,xt,xt+Ye-.035,xe+.06,$e-.065);Ge<2&&_e(t.timberDark,.085,.1,xt,xt+Ye-.035,xe+.67,xe+.703)}}for(const et of[-1,1]){const _e=et<0?-ve+.16:.083,Ge=et<0?-.083:ve-.16;We(t.painted,-.075,.12,_e,Ge,xe,xe+.045),t.painted.horizontal(h0(ke,-.075,0,_e,Ge),xe,!1)}for(let et=0;et<16;et++){const[_e,Ge]=X(ke,-.589,(et-7.5)*Te/16),Ye=new zs(.074,.012,5,9,Math.PI);Ye.rotateY(Math.atan2(-ke.cz,ke.cx)).translate(_e,st-.081,Ge),Qs.push(Ye)}va(t,{p:te,d:[-ke.cx,-ke.cz],n:[-ke.ax,-ke.az],len:Te,H:st},1.7)}_t(t.painted,v,Ze.a1-.032,Ze.a1+.232,-1.7,Ze.hw,Ht,Ht+.055),k(Ze.a0,Ze.a1+.3,-1.7,Ze.hw),_t(t.painted,v,Ze.a1,Ze.a1+.2,-1.7,Ze.hw,He,Ht),h.push({p:X(v,J.a0+.2,J.hw),q:X(v,J.a1-.2,J.hw),n:[-v.cx,-v.cz],top:3.4}),h.push({p:X(v,J.a1-.2,-J.hw),q:X(v,J.a0+.2,-J.hw),n:[v.cx,v.cz],top:3.4});const v0=[],y0=[],q0=new Vt,P0=new Vt,W0=(F,te,de,we)=>{const[Te,ve]=X(v,F,te),ke=new R(-Math.sign(te)*v.cx,0,-Math.sign(te)*v.cz),We=new cs().setFromUnitVectors(new R(0,1,0),ke),$=Lo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);v0.push($.applyQuaternion(We).translate(Te,He+de,ve)),v0.push(new en(we,14,10).translate(Te+.045*ke.x,He+de,ve+.045*ke.z))};for(const{side:F,along:te,width:de,height:we,bays:Te}of fa){const ve=(Ee,et,_e,Ge,Ye,xt,kt)=>_t(Ee,v,et,_e,F*Je-Math.max(F*Ge,F*Ye),F*Je-Math.min(F*Ge,F*Ye),He+xt,He+kt),ke=te-de/2,We=te+de/2,$=6.55,oe=Hs/2,xe=Te[0]-oe,$e=Te[1]+oe;for(const[Ee,et]of[[0,xe],[Te[0]+oe,ke-.1],[We+.1,Te[1]-oe],[$e,$-.44],[$+.44,M]])if(F<0&&Ee===0){const _e=x[1],Ge=et-.16,Ye=-la-.06;ve(t.painted,Ee,_e,Ye,0,-He,2.65),ve(t.painted,_e,Ge,Ye,-.18,-He,2.65),ve(t.painted,Ge,et,Ye,0,-He,2.65),ve(t.painted,_e,Ge,-.18,0,-He,-.008),ve(t.terra,_e,Ge,-.18,0,-.008,0)}else ve(t.painted,Ee,et,-la-.06,0,-He,2.65);ve(q0,xe,$e,-.025,.016,-.04,Ro),ve(t.painted,ke-.1,We+.1,-.3,0,we+.08,2.65),t.painted.horizontal(h0(v,ke-.1,We+.1,F*Je,F*(Je+.27)),He+we+.08,!1),ve(t.terra,ke-.1,We+.1,-.26,-.025,0,Ro);for(const Ee of Te){const et=Ee-oe,_e=Ee+oe,Ge=la,Ye=Ro;ve(t.terra,et,_e,-Ge-.04,-.025,0,Ye);const xt=new Jo;xt.moveTo(-oe,2.1),xt.quadraticCurveTo(0,2.32,oe,2.1),xt.lineTo(oe,2.65),xt.lineTo(-oe,2.65),xt.closePath();const kt=new rs(xt,{depth:Ge+.05,bevelEnabled:!1,curveSegments:18}),[ae,ze]=X(v,Ee,F*Je+Math.min(F,0)*(Ge+.05));kt.applyMatrix4(new U0().makeBasis(new R(v.ax,0,v.az),new R(0,1,0),new R(v.cx,0,v.cz)).setPosition(ae,He,ze));const ye=new $t(kt,e.painted);ye.castShadow=ye.receiveShadow=!0,s.add(ye);const Pe=F>0&&Ee===Te[1],Ce=Pe?t.timberDark:t.timber,Ue=(be,Ie,Ve,lt,at,it,Ke)=>ve(be,Ee+Ie,Ee+Ve,lt-Ge,at-Ge,Ye+it,Ye+Ke);Ue(t.timberDark,-oe,oe,-.07,-.015,0,2.14),Ue(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const Xe=Ce.seed;for(const be of[-1,1])Ue(t.timberDark,be*.438-.023,be*.438+.023,-.016,.036,0,2.045),Ce.seed=2,Ue(Ce,be*.373-.036,be*.373+.036,.007,.026,.02,1.98),Ce.seed=Xe;const Be=.337;Ce.seed=3;for(const be of[.02,.82,1.9])Ue(Ce,-Be,Be,.007,.026,be,be+.08);for(let be=0;be<6;be++){const Ie=-.33+be*.11;Ce.seed=(Pe?-1:1)*(4+be);for(const[Ve,lt]of[[.1,.82],[.9,1.9]])Ue(Ce,Ie,Ie+.106,.008,.017,Ve,lt)}Ce.seed=Xe;const Le=F<0&&Ee===Te[1],Me=Pe?1.52:1.36,ct=Pe?Q0:y0,Ft=(be,Ie,Ve,lt,at,it)=>{const Ke=F*(Je+Ge-at),yt=F*(Je+Ge-lt);be.horizontal(h0(v,Ee+Ie,Ee+Ve,Math.min(Ke,yt),Math.max(Ke,yt)),He+Ye+it,!1)};Ft(t.timberDark,-.415,.415,-.015,.008,.015),Ce.seed=3,Ft(Ce,-.409,.409,.008,.026,.02);for(const be of[.82,1.9]){Ft(Ce,-Be,Be,.017,.026,be),Ft(Ce,-Be,-.33,.008,.017,be),Ft(Ce,.326,Be,.008,.017,be);for(let Ie=1;Ie<6;Ie++){const Ve=-.33+Ie*.11;Ft(Ce,Ve-.004,Ve,.008,.017,be)}}if(Ce.seed=Xe,Pe)Ue(t.ironB,-.096,.096,.016,.019,Me-.1,Me+.1),Ue(t.glass,-.089,.089,.019,.021,Me-.093,Me+.093),Ft(t.glass,-.089,.089,.019,.021,Me-.093),Ft(t.ironB,-.096,.096,.017,.019,Me-.1),Ft(t.ironB,-.004,0,.016,.017,Me-.1);else if(Le){const be=(Ve,lt)=>[[-Ve,-Ve],[Ve,-Ve],[Ve,Ve],[-Ve,Ve]].map(([at,it])=>{const[Ke,yt]=X(v,Ee+at,-Je-Ge+lt);return[Ke,He+Ye+Me+it,yt]});let Ie=be(.095,.008);for(const[Ve,lt]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const at=be(Ve,lt);for(let it=0;it<4;it++){const Ke=(it+1)%4;Ce.quad(Ie[it],Ie[Ke],at[Ke],at[it])}Ie=at}Ue(t.glass,-.057,.057,.008,.02,Me-.057,Me+.057),Ft(t.glass,-.057,.057,.017,.02,Me-.057)}else Ue(t.glass,-.117,.117,.017,.02,1.23,1.49),Ft(t.glass,-.117,.117,.017,.02,1.23);const St=Pe?.008:.011,bt=Pe?.276:.36,nt=be=>{const Ie=be.getAttribute("uv");for(let Ve=0;Ve<Ie.count;Ve++)Ie.setX(Ve,-512);ct.push(be)};if(Le){const[be,Ie]=X(v,Ee,-Je-Ge),Ve=new U0().makeBasis(new R(v.ax,0,v.az),new R(0,1,0),new R(v.cx,0,v.cz)).setPosition(be,He+Ye+Me,Ie),lt=.045,at=lt-.0068,it=lt+.0068,Ke=[];for(let qt=0;qt<4;qt++)for(const[Mt,mt]of[[-it,-it],[-it,-.1343],[-at,-.1343],[-at,-it],[at,-it],[at,-.1343],[it,-.1343]])Ke.push(new H0(Mt,mt).rotateAround(new H0,qt*Math.PI/2));const yt=new Jo(Ke);yt.holes.push(new or().moveTo(-at,-at).lineTo(-at,at).lineTo(at,at).lineTo(at,-at).closePath()),nt(new rs(yt,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(Ve));for(const qt of[-lt,lt])for(const Mt of[-.127,.127])for(const[mt,c0]of[[qt,Mt],[Mt,qt]])nt(new Eo(.012,.012,.02).translate(mt,c0,.026).applyMatrix4(Ve))}else for(const be of Pe?[-.044,.044]:[-.11,0,.11]){const[Ie,Ve]=X(v,Ee+be,F*(Je+Ge-(Pe?.03:.034)));nt(new ko(St,St,bt,10).translate(Ie,He+Ye+Me,Ve));for(const yt of Pe?[Me-.126,Me+.126]:[1.19,1.53]){const[qt,Mt]=X(v,Ee+be,F*(Je+Ge-.023));Q0.push(new en(.017,10,6).translate(qt,He+Ye+yt,Mt))}const[lt,at]=X(v,Ee,F*(Je+Ge-(Pe?.044:.051))),it=new cs().setFromUnitVectors(new R(0,1,0),new R(v.ax,0,v.az)),Ke=Pe?.008:.01;nt(new ko(Ke,Ke,bt,10).applyQuaternion(it).translate(lt,He+Ye+Me+be,at))}if(Pe){const be=new Jo;be.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const Ie=new $t(new rs(be,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Ca(null,new Qe(.012,.019,.038),"elenaBlankTile")),[Ve,lt]=X(v,Ee,Je-.009);Ie.name="elena-blank-tile",Ie.position.set(Ve,He+2.325,lt),Ie.rotation.y=Math.atan2(-v.az,v.ax),Ie.receiveShadow=!0,s.add(Ie);const at=(mt,c0)=>{const w0=(a0,Ct)=>{const[Wt,I0]=X(v,Ee+a0,Je+Ge-c0);return[Wt,He+Ye+Ct,I0]},G0=1.976+(mt-.406);return[w0(-mt,0),w0(-mt,G0),w0(mt,G0),w0(mt,0)]};let it=at(.406,.007);for(const[mt,c0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const w0=at(mt,c0);for(let G0=0;G0<3;G0++)Ce.quad(it[G0],w0[G0],w0[G0+1],it[G0+1],mt,0);it=w0}Ue(t.ironB,-oe,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(h0(v,et,Ee-.431,Je+Ge-.078,Je+Ge-.034),He+Ye+1.49,!1);const[Ke,yt]=X(v,Ee-.32,Je+Ge-.024),qt=new cs().setFromUnitVectors(new R(0,1,0),new R(-v.cx,0,-v.cz)),Mt=mt=>Lo(mt,0,0,0,14).applyQuaternion(qt).translate(Ke,He+Ye+.86,yt);Q0.push(Mt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),v0.push(Mt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else W0(Ee-.32,F*(Je+Ge-.025),Ye+.86,.03);const rt=(be,Ie,Ve)=>{const lt=F*(Je+Ie),at=Ve/2,it=h0(v,be-at,be+at,lt-at,lt+at);if(Pe)for(let Ke=0;Ke<4;Ke++){const[yt,qt]=it[Ke],[Mt,mt]=it[(Ke+1)%4],c0=He+Ye+.004,w0=c0+.002;t.terra.quad([yt,c0,qt],[yt,w0,qt],[Mt,w0,mt],[Mt,c0,mt])}P0.horizontal(it,He+Ye+.006,!0,(Ke,yt)=>{const[qt,Mt]=ft(v,Ke,yt);return[.5-F*(qt-be)/Ve,.5+F*(Mt-lt)/Ve]})};if(Pe){ve(t.terra,Ee-.36,Ee+.36,-.76,-.16,Ye,Ye+.004);for(let be=0;be<12;be++)rt(Ee+(be-5.5)*.06,.19,.057);for(const be of[-1,1])for(let Ie=1;Ie<=9;Ie++)rt(Ee+be*.33,.19+Ie*.06,.057);ve(t.coir,Ee-.3,Ee+.3,-.76,-.22,Ye+.004,Ye+.019)}else{ve(t.painted,Ee-.37,Ee+.37,-.82,-.14,Ye,Ye+.004);for(let be=0;be<10;be++)rt(Ee+(be-4.5)*.073,.18,.07);for(const be of[-1,1])for(let Ie=1;Ie<=8;Ie++)rt(Ee+be*.3285,.18+Ie*.073,.07);ve(t.coir,Ee-.29,Ee+.29,-.81,-.22,Ye+.004,Ye+.019)}ve(t.painted,et,et+.022,-.46,-.38,1.16,1.25)}ve(t.timberDark,ke-.1,We+.1,-.25,-.19,Ro,we+.08);for(const Ee of[ke-.1,We])ve(t.timberDark,Ee,Ee+.1,-.19,-.135,Ro,we),ve(t.timber,Ee+.016,Ee+.084,-.135,-.128,Ro,we);ve(t.timberDark,ke-.1,We+.1,-.19,-.135,we,we+.08),ve(t.timber,ke-.084,We+.084,-.135,-.128,we,we+.064);for(const Ee of[ke,te]){const et=Ee+de/2;ve(t.timberDark,Ee+.004,et-.004,-.19,-.16,Ro+.004,we);for(const[_e,Ge]of[[.12,.79],[.9,we-.1]]){const Ye=(kt,ae)=>{const ze=Ee+.06+kt,ye=et-.06-kt,Pe=_e+kt,Ce=Ge-kt,Ue=(Be,Le)=>{const[Me,ct]=X(v,Be,F*(Je+ae));return[Me,He+Le,ct]},Xe=[Ue(ze,Pe),Ue(ye,Pe),Ue(ye,Ce),Ue(ze,Ce)];return F===1?Xe.reverse():Xe};let xt=Ye(0,.16);for(const[kt,ae]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ze=Ye(kt,ae);for(let ye=0;ye<4;++ye){const Pe=(ye+1)%4;(kt===.028||kt===.037?t.timber:t.timberDark).quad(xt[ye],xt[Pe],ze[Pe],ze[ye])}xt=ze}t.timber.quad(xt[0],xt[1],xt[2],xt[3],Ee,_e)}}for(const Ee of[-.042,.042])for(const et of[.24,.85,1.81]){const[_e,Ge]=X(v,te+Ee,F*(Je+.154));v0.push(Lo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],_e,He+et-.03,Ge,10))}W0(te+F*(de/2-.042),F*(Je+.16),.85,.021),ve(t.painted,$-.44,$+.44,-.3,0,0,.97),ve(t.painted,$-.44,$+.44,-.3,0,2.08,2.65),t.painted.horizontal(h0(v,$-.44,$+.44,F*Je,F*(Je+.17)),He+2.08,!1);const st=F>0?.019:.065;if(ve(t.terra,$-.46,$+.46,-.25,st,.96,1),t.terra.horizontal(h0(v,$-.46,$+.46,F*Je,F*(Je-st)),He+.96,!1),ve(t.timberDark,$-.44,$+.44,-.25,-.17,1,2.08),F>0){const Ee=(Ge,Ye,xt,kt,ae,ze,ye)=>{ve(Ge,Ye,xt,kt,ae,ze,ye),Ge.horizontal(h0(v,Ye,xt,Je-ae,Je-kt),He+ze,!1)};for(const Ge of[$-.438,$+.002]){const Ye=Ge+.068,xt=Ge+.368;for(const ae of[Ge,xt])Ee(t.timberDark,ae,ae+.068,-.17,-.11,1,2.08);for(const[ae,ze]of[[1,1.095],[1.51,1.58],[1.995,2.08]])Ee(t.timberDark,Ye,xt,-.17,-.11,ae,ze);const kt=(ae,ze,ye)=>{const[Pe,Ce]=X(v,ae,Je+ye);return[Pe,He+ze,Ce]};for(const ae of[1.095,1.58])for(let ze=0;ze<12;ze++){const ye=ae+.006+ze*.034,Pe=[[ye,.118],[ye+.01,.118],[ye+.029,.154],[ye+.019,.154]];for(let Ce=0;Ce<4;Ce++){const[Ue,Xe]=Pe[Ce],[Be,Le]=Pe[(Ce+1)%4];t.timberDark.quad(kt(Ye,Ue,Xe),kt(Ye,Be,Le),kt(xt,Be,Le),kt(xt,Ue,Xe),ye,Ye)}}}const et=6.17,_e=(Ge,Ye,xt,kt,ae,ze,ye)=>Ee(Ge,et+Ye,et+xt,kt,ae,ze,ye);_e(t.ironB,-.178,.178,0,.003,.13,.39);for(const Ge of[-.178,.166])_e(t.painted,Ge,Ge+.012,.003,.015,.13,.39);for(const Ge of[.13,.378])_e(t.painted,-.166,.166,.003,.015,Ge,Ge+.012);_e(t.painted,-.162,.162,.003,.009,.146,.374),_e(t.painted,-.111,.111,.009,.016,.151,.369);for(const Ge of[.166,.326])_e(t.painted,.153,.174,.009,.019,Ge,Ge+.032);_e(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}Do(t,ve,$-.44,$,1,2.08,-.16,t.timberDark),Do(t,ve,$,$+.44,1,2.08,-.16,t.timberDark),ve(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const Ee of[5.575,5.876])ve(t.painted,Ee,Ee+.029,0,.019,.17,.45);for(const Ee of[.17,.422])ve(t.painted,5.604,5.876,0,.019,Ee,Ee+.028);for(let Ee=0;Ee<10;Ee++){const et=.198+.0224*Ee;ve(t.painted,5.604,5.876,.004,.014,et,et+.019)}}const m0=new $t(Ms(y0),e.ironGreen);m0.name="elena-door-grilles",m0.castShadow=m0.receiveShadow=!0,s.add(m0);const ho=new $t(Ms(v0),e.brass);ho.name="elena-brass-knobs",s.add(ho);const R0=B0.signs[0],[no,To]=X(v,Math.min(R0.along,y-R0.width/2-.05),Je);c.push({x:no,z:To,y:He+R0.up,nx:-v.cx,nz:-v.cz,text:R0.text.join(" "),w:R0.width});const O0=B0.hatch;_t(t.painted,v,O0.along-O0.width/2,O0.along+O0.width/2,Je-.025,Je,O0.up-O0.height/2,O0.up+O0.height/2);const pt=new Vt;Vn(t,v,B0.lantern.along,ts,pt);const[Xt,g0]=X(v,B0.lantern.along,0),Z0=new $t(Lo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Xt,ts-.386,g0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const F=X(v,-.3,Je+.3),te=X(v,-.3,-Je-.3),de=te[0]-F[0],we=te[1]-F[1],Te=Math.hypot(de,we),ve=[de/Te,we/Te];va(t,{p:F,d:ve,n:[ve[1],-ve[0]],len:Te,H:b})}{const F=ao.gateway,te=F.opening[1],de=F.thickness/2,we=new Jo;we.moveTo(-te-.16,0),we.lineTo(-te,0);const Te=F.archCrown+.033;we.lineTo(-te,Te),we.lineTo(te,Te),we.lineTo(te,0),we.lineTo(te+.16,0),we.lineTo(te+.16,F.top-.13),we.quadraticCurveTo(0,F.top+.13,-te-.16,F.top-.13);const ve=new rs(we,{depth:F.thickness,bevelEnabled:!1,curveSegments:24});ve.rotateY(Math.atan2(Nt.ax,Nt.az));const[ke,We]=X(Nt,-de,0);ve.translate(ke,0,We),D.add(ve),P.push(ve);const $=(ae,ze,ye,Pe)=>{const Ce=new Jo,Ue=.145*(ae/.98)**2,Xe=F.top-.005-Ue-ye;Ce.moveTo(-ae,Xe),Ce.quadraticCurveTo(0,Xe+2*Ue,ae,Xe),Ce.lineTo(ae,Xe+Pe),Ce.quadraticCurveTo(0,Xe+Pe+2*Ue,-ae,Xe+Pe);const Be=new rs(Ce,{depth:2*ze,bevelEnabled:!1,curveSegments:24}),[Le,Me]=X(Nt,-ze,0);return Be.rotateY(Math.atan2(Nt.ax,Nt.az)).translate(Le,0,Me)},oe=Ms([$(.98,.21,0,.085),$(.94,.178,.059,.063)]);D.add(oe),P.push(oe),_t(t.ironB,Nt,-.141,.01,-te,te,F.archCrown,Te+.002),t.ironB.horizontal(h0(Nt,-.141,.01,-te,te),F.archCrown,!1);const xe=t.ironB.seed;for(const[ae,ze,ye,Pe]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ce=Pe/2,Ue=Ce-ye;_t(t.ironB,Nt,ae-Ce,ae+Ce,ze-Ce,ze+Ce,-.004,.002),t.ironB.seed=-3170,_t(t.ironB,Nt,ae-Ue,ae+Ue,ze-Ue,ze+Ue,.002,.004),t.ironB.seed=xe;for(const Xe of[-1,1]){const Be=ae+Xe*(Ue-.045);_t(t.ironB,Nt,Be-.018,Be+.018,ze-.006,ze+.006,.004,.005)}}_t(t.ironB,Nt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const ae of[-.39,-.164])_t(t.ironB,Nt,-3.45,-3.19,ae,ae+.014,.002,.005);for(let ae=0;ae<9;ae++){const ze=-3.45+.03*ae;_t(t.ironB,Nt,ze,ze+.02,-.376,-.164,.002,.005)}t.ironB.seed=xe;for(const ae of F.points){const ze=ft(Nt,ae[0],ae[1])[1],ye=Math.sign(ze),Pe=(nt,rt,be,Ie,Ve,lt,at)=>_t(nt,Nt,rt,be,Math.min(Ie*ye,Ve*ye),Math.max(Ie*ye,Ve*ye),lt,at);Pe(t.painted,-de,de,te+.16,Math.abs(ze),0,F.height),Pe(t.painted,-de-.025,de+.025,te+.14,Math.abs(ze),1.99,2.06);for(const nt of[-de-.025,de])t.painted.horizontal(h0(Nt,nt,nt+.025,ye*(te+.14),ze),1.99,!1);const Ce=X(Nt,-.915,ye*(te-.022)),Ue=x0(Ce,[Nt.ax+ye*.039*Nt.cx,Nt.az+ye*.039*Nt.cz]),Xe=(nt,rt,be,Ie,Ve)=>{_t(t.ironB,Ue,nt,rt,-be,be,Ie,Ve),t.ironB.horizontal(h0(Ue,nt,rt,-be,be),Ie,!1)},Be=.72/6,Le=1.085;Xe(0,.75,.014,.045,.076),Xe(0,.75,.014,2.094,2.125);for(const nt of[.015,.735])Xe(nt-.014,nt+.014,.015,.073,2.097);for(const nt of[Le-.335,Le+.335])Xe(.026,.724,.009,nt-.006,nt+.006);for(let nt=1;nt<=5;nt++){const rt=.015+Be*nt;if(nt===1||nt===5){Xe(rt-.007,rt+.007,.0055,.074,Le-.041),Xe(rt-.007,rt+.007,.0055,Le+.041,2.096);const[be,Ie]=X(Ue,rt,0);Q0.push(new zs(.041,.007,6,16).rotateY(-Math.atan2(Ue.az,Ue.ax)).translate(be,Le,Ie))}else Xe(rt-.006,rt+.006,.005,.074,2.096)}for(const nt of[-1,1])for(const rt of[-1,1]){const[be,Ie]=X(Ue,.375+nt*Be/2,0);Q0.push(new Eo(.009,Math.hypot(Be,.21),.009).rotateZ(Math.atan2(-nt*Be,rt*.21)).rotateY(-Math.atan2(Ue.az,Ue.ax)).translate(be,Le+rt*.105,Ie))}Pe(t.ironB,-.14,-.101,te-.026,te+.002,0,F.archCrown+.003);for(const nt of[.23,1.54])Pe(t.ironB,-.22,-.112,te-.037,te+.04,nt,nt+.07),t.ironB.horizontal(h0(Nt,-.22,-.112,ye*(te-.037),ye*(te+.04)),nt,!1);const Me=ye>0?1.36:1.15;Pe(t.painted,.13,8.75,Me,Me+.18,0,ye>0?2.78:1.88),Pe(t.painted,.13,8.75,Me-.025,Me+.205,1.87,1.94);for(const nt of[Me-.025,Me+.18])t.painted.horizontal(h0(Nt,.13,8.75,ye*nt,ye*(nt+.025)),1.87,!1);if(ye>0){const nt=(rt,be,Ie)=>{const lt=rt+1.62,at=(Ct,Wt,I0,k0,X0,T0)=>Ct.horizontal(h0(Nt,Wt,I0,k0,X0),T0,!1);Pe(t.timberDark,rt,lt,Me-.03,Me,.62,be);const it=Math.round((be-.65)/.049),Ke=(be-.65)/it;for(let Ct=0;Ct<it;Ct++){const Wt=.635+Ct*Ke;Pe(t.timber,rt,lt,Me-.045,Me-.03,Wt,Wt+Ke-.009),at(t.timber,rt,lt,Me-.045,Me-.03,Wt)}if(Ie)for(const Ct of[rt+.027,rt+.81,lt-.027])Pe(t.timberDark,Ct-.026,Ct+.026,Me-.052,Me-.045,.635,be);const yt=rt-.065,qt=lt+.065;Pe(t.painted,yt,qt,Me-.22,Me,.51,.6),Pe(t.terra,rt-.08,lt+.08,Me-.24,Me,.6,.635),at(t.painted,yt,qt,Me-.22,Me,.51),at(t.terra,yt,qt,Me-.24,Me-.22,.6);for(const[Ct,Wt]of[[rt-.08,yt],[qt,lt+.08]])at(t.terra,Ct,Wt,Me-.24,Me,.6);const Mt=Ie?16:12,mt=Ie?.008:.011,c0=Ie?t.ironB:t.ironG,w0=be+.05;for(let Ct=0;Ct<=Mt;Ct++){const Wt=rt+1.62*Ct/Mt;Pe(c0,Wt-mt,Wt+mt,Me-.212,Me-.19,.63,w0)}const G0=Ie?[.68,1.22,1.295,1.96,2.035,w0-.035]:[.7,1.46,2.04],a0=Ie?.014:.028;for(const Ct of G0){Pe(c0,rt,lt,Me-.22,Me-.185,Ct,Ct+a0),at(c0,rt,lt,Me-.22,Me-.185,Ct);for(const Wt of[rt,lt])Pe(c0,Wt-.01,Wt+.01,Me-.185,Me,Ct,Ct+a0),at(c0,Wt-.01,Wt+.01,Me-.185,Me,Ct)}};nt(2.55,2.02,!1),nt(6.4,2.61,!0);for(const rt of hn)Pe(t.painted,rt-.4,rt+.4,.79,Me,0,.31),Pe(t.coir,rt-.36,rt+.36,.84,Me-.05,.31,.32)}const[ct,Ft]=X(Nt,.16,ye*1.01),[St,bt]=X(Nt,.16,ye*2.38);h.push({p:[ct,Ft],q:[St,bt],n:[-Nt.ax,-Nt.az],top:2.42,base:1.65})}{let ae=function(St,bt,nt,rt,be,Ie,Ve,lt=0,at=0,it=0){const Ke=(Mt,mt)=>[Le(bt+mt,rt===0?rt:rt+mt,Mt),Le(nt-mt,rt===0?rt:rt+mt,Mt),Le(nt-mt,be===1.87?be:be+it-mt,Mt),Le(bt+mt,be===1.87?be:be-mt,Mt)],yt=Ke(Ie,0),qt=Ke(Ve,lt);St.quad(qt[0],qt[1],qt[2],qt[3],bt+at,rt);for(let Mt=rt===0?1:0;Mt<4;Mt++){if(Mt===2&&be===1.87)continue;const mt=(Mt+1)%4;St.quad(yt[Mt],yt[mt],qt[mt],qt[Mt])}};const ze=ao.walls.find(St=>St.id==="elena-north-patio-east").doors[0],ye=4.4,Pe=.625,Ce=ze.width/2,Ue=ze.height,Xe=Pe+Ce+.1,Be=Xe+.035,Le=(St,bt,nt)=>{const[rt,be]=X(Nt,ye+St,nt-1.15);return[rt,bt,be]};ae(t.painted,-Xe,Xe,0,1.87,0,.004),ae(t.painted,-Pe+Ce,Pe-Ce,0,1.87,.004,.022,.003);const Me=new cs().setFromUnitVectors(new R(0,1,0),new R(Nt.cx,0,Nt.cz));for(const St of[-1,1]){const bt=St*Pe,nt=bt-Ce,rt=bt+Ce;ae(t.ironB,nt,rt,0,Ue,.004,.006);const be=St<0,Ie=be?.018:.031,Ve=nt+Ie+.007,lt=rt-Ie-.007,at=Ue-Ie-.007;if(ae(t.timberDark,nt+.002,nt+Ie,.004,Ue-.002,.006,.018,.003),ae(t.timberDark,rt-Ie,rt-.002,.004,Ue-.002,.006,.018,.003),ae(t.timberDark,nt+Ie+.001,rt-Ie-.001,Ue-Ie,Ue-.002,.006,.018,.003),be){ae(t.timberDark,Ve,lt,.012,at,.006,.008);const mt=(lt-Ve)/10;for(let c0=0;c0<10;c0++){const w0=Ve+c0*mt;ae(t.timber,w0+.001,w0+mt-.001,.014,at-.002,.008,.012,.0025,.317*c0)}}else{const mt=Ve+.081,c0=lt-.081,w0=(c0-mt)/7;for(const Wt of[Ve,c0+.001])ae(t.timberDark,Wt,Wt+.08,.012,at,.006,.015,.005);for(const[Wt,I0]of[[.012,.098],[.669,.782]])ae(t.timberDark,mt,c0,Wt,I0,.006,.016,.005);const G0=Wt=>Ue-.166+.047*(1-(2*Wt/7-1)**2),a0=Wt=>{const I0=mt+Wt*w0,k0=G0(Wt);return[Le(I0,k0,.006),Le(I0,k0+.008,.016),Le(I0,at,.016),Le(I0,at,.006)]};let Ct=a0(0);t.timberDark.quad(Ct[0],Ct[1],Ct[2],Ct[3]);for(let Wt=0;Wt<7;Wt++){const I0=mt+Wt*w0,k0=I0+w0,X0=a0(Wt+1);for(let T0=0;T0<3;T0++)t.timberDark.quad(Ct[T0],X0[T0],X0[T0+1],Ct[T0+1],I0,Ct[T0][1]);Ct=X0,ae(t.timberDark,I0+.001,k0-.001,.1,.667,.006,.01,.002,.23*Wt),ae(t.timberDark,I0+.001,k0-.001,.784,G0(Wt)-.002,.006,.01,.002,.23*Wt,G0(Wt+1)-G0(Wt))}t.timberDark.quad(Ct[3],Ct[2],Ct[1],Ct[0])}const it=St<0?nt-.1:rt;if(ae(t.painted,it,it+.1,0,1.87,.004,.019,.003),be)ae(t.ironB,it+.011,it+.089,1.35,1.46,.019,.021),ae(t.painted,it+.018,it+.082,1.357,1.453,.021,.024);else{const mt=Xe+.15;ae(t.ironB,mt-.074,mt+.074,1.536,1.684,-.001,.01,.002),ae(t.ironB,mt-.106,mt+.106,1.304,1.416,-.001,.008,.002),ae(t.painted,mt-.094,mt+.094,1.316,1.404,.008,.011,.001)}const[Ke,yt,qt]=Le(bt+St*(Ce-.065),.83,.0175),Mt=new ko(.026,.016,.013,12);Q0.push(Mt.applyQuaternion(Me).translate(Ke,yt,qt))}const ct=St=>{const bt=2.025-.035*Math.cos(2*Math.PI*St/Be);return[Le(St,1.94,.022),Le(St,bt,.022),Le(St,bt,-.194),Le(St,1.94,-.194)]};let Ft=ct(-Be);t.painted.quad(Ft[0],Ft[1],Ft[2],Ft[3]);for(let St=1;St<=40;St++){const bt=ct(Be*(St/20-1));for(let nt=0;nt<3;nt++)t.painted.quad(Ft[nt],bt[nt],bt[nt+1],Ft[nt+1]);Ft=bt}t.painted.quad(Ft[3],Ft[2],Ft[1],Ft[0])}const $e=Da.walls.find(ae=>ae.id==="elena-north-corner-patio-wall");for(let ae=0;ae<2;ae++){const ze=$e.points[ae],ye=$e.points[ae+1],Pe=Math.hypot(ye[0]-ze[0],ye[1]-ze[1]),Ce=[(ye[0]-ze[0])/Pe,(ye[1]-ze[1])/Pe],Ue=[Ce[1],-Ce[0]],Xe={p:ze,d:Ce,n:Ue,H:$e.height},Be=Xo(Xe);Be(t.stucco,ae===1?.012:-.12,Pe,-$e.thickness,0,0,$e.height),Be(t.painted,-.14,Pe+.14,-$e.thickness-.03,.04,$e.height,$e.height+.065);const Le=(Me,ct=0)=>[ze[0]+Me*Ce[0]+ct*Ue[0],ze[1]+Me*Ce[1]+ct*Ue[1]];if(ae)ll(t,Xe,s,e,a,tn.lamp.out+$e.thickness/2);else{const{centre:Me,y:ct,tileW:Ft,words:St,gap:bt}=tn.sign,[nt,rt]=Le(Me-.04);c.push({x:nt,z:rt,y:ct,nx:Ue[0],nz:Ue[1],text:St.join(" "),w:St.join("").length*Ft+2*bt});const be=$e.doors[0],Ie=Math.hypot(be.at[0]-ze[0],be.at[1]-ze[1]);for(let Ve=0;Ve<10;Ve++){const lt=Ie+be.width*(Ve/10-.5);Be(t.timberDark,lt,lt+be.width/10-.003,0,.046,0,be.height)}Be(t.ironB,Ie-.07,Ie-.035,.04,.1,1.07,1.14)}for(const Me of tn.climbers.filter(ct=>ct.segment===ae))h.push({p:Le(Me.from),q:Le(Me.to),n:Ue,top:Me.base+Me.height-.17,base:Me.base,stemAt:ae===0?.36:void 0})}const st=E0.doorWidth/2;_t(t.painted,i,-2.5/2,E0.wallWidth/2,-.09,.09,0,E0.wallHeight+E0.rise);const Ee=t.painted.seed,et=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const ae of E0.steps){const ze=ae.radius??0,ye=ae.width/2,Pe=(Be,Le,Me,ct,Ft,St,bt)=>{const nt=ye-ze,rt=ae.front+ze;if(!ze||ct>=rt||Le>=-nt&&Me<=nt){_t(Be,i,Le,Me,ct,Ft,St,bt);return}const be=[X(i,Le,Ft),X(i,Me,Ft)],Ie=new Map;for(const Ve of[1,-1]){let lt=Ve>0?Me:Le;if(Ve*lt<=nt){be.push(X(i,lt,ct));continue}Ve>0&&Be===t.painted&&St>0&&(be.push(X(i,Me,rt)),lt-=.004);for(let at=0;at<=16;at++){const it=(Ve>0?at:16-at)*Math.PI/32,Ke=Ve*nt+(lt-Ve*nt)*Math.cos(it),yt=Math.cos(it)/(lt-Ve*nt),qt=Math.sin(it)/(ct-rt),Mt=Math.hypot(yt,qt);Ie.set(be.length,[(i.ax*yt+i.cx*qt)/Mt,0,(i.az*yt+i.cz*qt)/Mt]),be.push(X(i,Ke,rt+(ct-rt)*Math.sin(it)))}}Be.horizontal(be,bt),be.forEach(([Ve,lt],at)=>{const it=(at+1)%be.length,[Ke,yt]=be[it],qt=Ie.get(at),Mt=Ie.get(it);if(!qt||!Mt||qt[0]*Mt[0]+qt[2]*Mt[2]>.999999){Be.quad([Ve,St,lt],[Ke,St,yt],[Ke,bt,yt],[Ve,bt,lt]);return}const mt=Math.hypot(Ke-Ve,yt-lt),c0=Be.vertex([Ve,St,lt],qt,0,0),w0=Be.vertex([Ke,St,yt],Mt,mt,0),G0=Be.vertex([Ke,bt,yt],Mt,mt,bt-St),a0=Be.vertex([Ve,bt,lt],qt,0,bt-St);Be.tri(c0,w0,G0),Be.tri(c0,G0,a0)})};Pe(t.painted,-ae.width/2,ae.width/2,ae.front,ae.back,0,ae.top-.02),Pe(t.painted,-ae.width/2+.001,ae.width/2-.001,ae.front+.002,ae.back-.001,ae.top-.02,ae.top-.003);const Ce=Math.round(ae.width/E0.tile),Ue=ae.width/Ce,Xe=(ae.back-ae.front)/2;for(let Be=0;Be<2;Be++){const Le=ae.front+Be*Xe;for(let Me=0;Me<Ce;Me++){const ct=Me*Ue-ae.width/2;Pe(t.terra,ct,ct+Ue-.004,Le,Le+Xe-.004,ae.top-.02,ae.top)}}}t.painted.seed=Ee,t.terra.seed=et;{const{height:ae,ring:ze}=E0.bed,[ye,Pe]=E0.steps,[Ce,Ue]=ft(i,ze[0][0],ze[0][1]),{width:Xe,end:Be,far:Le,near:Me,bend:ct,shoulder:Ft,start:St}=qr(i),bt=Pe.width/2,nt=ct+Xe/2,rt=-.18/2,be=Xe/2-.003,Ie=(Ke,yt)=>X(i,Ke,yt),Ve=[Ie(bt,rt),Ie(bt,Pe.back),Ie(bt,ye.back),Ie(ct+be,ye.back),Ie(ct+be,Me+be),Ie(St,Me+be),Ie(Ft,Le+be),Ie(Be,Le+be),Ie(Be,rt)],lt=(Ke,yt,qt)=>t.painted.quad([yt[0],qt,yt[1]],[Ke[0],qt,Ke[1]],[Ke[0],ae,Ke[1]],[yt[0],ae,yt[1]]);lt(Ve[1],Ve[2],Pe.top-.02);for(let Ke=2;Ke<Ve.length-1;Ke++)lt(Ve[Ke],Ve[Ke+1],Ke===2?ye.top-.02:-.012);const at=ae-.06,it=[Ie(nt+.035,Me+Xe/2+.035),Ie(nt+.035,ye.back+.035),Ie(Ce+.014,ye.back+.035),Ie(Ce+.014,rt-.11),Ie(Be-.06,rt-.11),Ie(Be-.06,Ue+.105)];t.painted.horizontal(Ve,ae,!0,void 0,[it]);for(let Ke=0;Ke<it.length;Ke++)lt(it[Ke],it[(Ke+1)%it.length],at);t.coir.horizontal(it,at)}{const{ring:ae,height:ze}=E0.eastPlanter,[,,[ye],[,Pe],[Ce]]=ae.map(([a0,Ct])=>ft(i,a0,Ct)),[Ue,Xe,Be]=E0.steps,Le=-Xe.width/2,Me=-.18/2,ct=(a0,Ct)=>X(i,a0,Ct),Ft=Ce+.12,St=[ct(Le,Me),ct(Le,Be.front),ct(Le,Xe.back-.004),ct(Le,Ue.back),ct(-Ue.width/2,Ue.back),ct(ye,Ue.back),ct(ye,Pe+.03),ct(ye-.009,Pe+.009),ct(ye-.03,Pe),ct(Ft,Pe),ct(Ft,-1.119),ct(Ce-.018,-1.119),ct(Ce-.018,Me),ct(-2.5/2,Me)],bt=(a0,Ct,Wt)=>{for(let I0=0;I0<Wt;I0++){const[k0,X0]=a0[I0],[T0,yo]=a0[(I0+1)%a0.length],fo=Ct[I0]??-.012;fo>=ze||t.painted.quad([k0,fo,X0],[T0,fo,yo],[T0,ze,yo],[k0,ze,X0])}};bt(St,[Be.top,Xe.top-.02,Xe.top,Ue.top-.02],4),bt(St.slice(10),[],St.length-11);const nt=St.slice(),rt=.022,be=t.painted,Ie=(a0,Ct)=>{const[Wt,I0]=St[a0],k0=Math.max(0,Math.min(2,a0-6))*Math.PI/4,X0=i.ax*Math.cos(k0)-i.cx*Math.sin(k0),T0=i.az*Math.cos(k0)-i.cz*Math.sin(k0),yo=[];for(let fo=-1;fo<=5;fo++){const ss=Math.max(fo,0)*Math.PI/10,da=Math.cos(ss),ps=Math.sin(ss),ua=rt*(1-da),Mn=fo<0?-.012:ze-rt*(1-ps),pa=[Wt-X0*ua,I0-T0*ua];fo===5&&(nt[a0]=pa),yo.push(be.vertex([pa[0],Mn,pa[1]],Ct?[Ct[0],0,Ct[1]]:[X0*da,ps,T0*da],a0,Mn))}return yo};let Ve=Ie(5);for(let a0=6;a0<=9;a0++){const Ct=Ie(a0);for(let Wt=1;Wt<Ve.length;Wt++)be.tri(Ve[Wt-1],Ct[Wt-1],Ct[Wt]),be.tri(Ve[Wt-1],Ct[Wt],Ve[Wt]);Ve=Ct}const lt=(a0,Ct,Wt)=>{const I0=([T0,yo],fo)=>be.vertex([T0,fo,yo],[Wt[0],0,Wt[1]],a0,fo),k0=[I0(St[Ct],-.012),...Ie(a0,Wt)],X0=I0(St[Ct],ze);Ct>a0&&k0.reverse();for(let T0=1;T0<k0.length;T0++)be.tri(X0,k0[T0-1],k0[T0])};lt(5,4,[-i.cx,-i.cz]),lt(9,10,[i.ax,i.az]);const at=-Ue.width/2+5e-4,it=Ue.top-5e-4,Ke=Ue.back-.004,yt=ct(at,Pe),qt=St[8],Mt=ct(at,Ke),mt=ct(ye,Ke),c0=(a0,[Ct,Wt],[I0,k0],X0,T0)=>a0.quad([Ct,X0,Wt],[I0,X0,k0],[I0,T0,k0],[Ct,T0,Wt]);t.painted.seed=t.terra.seed=-1,c0(t.painted,yt,qt,-.012,Ue.top-.02),c0(t.terra,yt,qt,Ue.top-.02,it),t.terra.horizontal([yt,qt,St[7],St[6],mt,Mt],it),c0(t.terra,mt,ct(-Ue.width/2,Ke),it-.003,it),t.painted.horizontal([ct(at+.001,Ke),mt,St[5],ct(at+.001,Ue.back)],it-.003),t.painted.seed=Ee,t.terra.seed=et;const w0=[ct(Ce+.1,Pe+.12),ct(ye,Pe+.12),ct(ye,Me-.09),ct(Ce+.1,Me-.09)];t.painted.horizontal(nt,ze,!0,void 0,[w0]);const G0=ze-.065;bt(w0,w0.map(()=>G0),w0.length),t.coir.horizontal(w0,G0)}{const ae=E0.rise,ze=ae+E0.doorHeight,ye=st-.054,Pe=ye-.077,Ce=t.timberDark,Ue=Ce.seed,Xe=(be,Ie,Ve)=>{const[lt,at]=X(i,be,Ie);return[lt,Ve,at]},Be=[[ae+.009,ae+.124],[ae+.67,ae+.819],[ze-.168,ze-.079]];_t(Ce,i,-st,st,-.098,-.086,ae,ze);for(const[be,Ie]of[[Be[0][1],Be[1][0]],[Be[1][1],Be[2][0]]]){const Ve=Ie-be,lt=He+Ro+.1;Ce.seed=-Ve;for(let at=0;at<4;at++){const it=Pe*(at*.5-1),Ke=it+Pe*.5,yt=(Mt,mt)=>[at%2?.106-Mt:Mt,lt+(at<2?mt:Ve-mt)],qt=(Mt,mt,c0,w0,G0,a0)=>Ce.quadUV(Xe(Mt,mt,be),Xe(Mt,mt,Ie),Xe(w0,G0,Ie),Xe(w0,G0,be),yt(c0,0),yt(c0,Ve),yt(a0,Ve),yt(a0,0));qt(it,-.098,0,it+.005,-.108,.003),qt(it+.005,-.108,.003,Ke-.005,-.108,.103),qt(Ke-.005,-.108,.103,Ke,-.098,.106)}}Ce.seed=Ue;for(const be of[-1,1]){const Ie=(Ve,lt,at,it)=>_t(Ce,i,be>0?Ve:-lt,be>0?lt:-Ve,at,-.097,ae,it);Ie(Pe,ye,-.13,ze-.079),Ie(ye+.009,st,-.125,ze-.046),Ie(ye+.017,ye+.032,-.142,ze-.061)}_t(Ce,i,-st,st,-.125,-.097,ze-.046,ze),_t(Ce,i,-ye-.032,ye+.032,-.142,-.097,ze-.061,ze-.046),Ce.horizontal(h0(i,-ye-.032,ye+.032,-.142,-.098),ze-.061,!1);for(const[be,Ie]of Be){const Ve=(lt,at,it,Ke)=>Ce.quadUV(Xe(-Pe,at,lt),Xe(-Pe,Ke,it),Xe(Pe,Ke,it),Xe(Pe,at,lt),[lt,0],[it,0],[it,2*Pe],[lt,2*Pe]);Ve(be,-.098,be,-.124),Ve(be,-.124,be+.007,-.13),Ve(be+.007,-.13,Ie-.007,-.13),Ve(Ie-.007,-.13,Ie,-.124),Ve(Ie,-.124,Ie,-.098)}const Le=-ye+.041,Me=ae+.81;_t(t.ironB,i,Le-.017,Le+.017,-.141,-.128,Me-.126,Me+.058),_t(t.ironB,i,Le-.009,Le+.009,-.18,-.139,Me-.009,Me+.009),_t(t.ironB,i,Le-.012,Le+.079,-.184,-.17,Me-.009,Me+.009);const[ct,Ft]=X(i,Le+.049,-.129),St=new R(-i.cx,0,-i.cz),bt=new cs().setFromUnitVectors(new R(0,1,0),St),nt=Lo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(nt.applyQuaternion(bt).translate(ct,Me-.091,Ft));for(const be of[-st-E0.frame.width,st])_t(t.painted,i,be,be+E0.frame.width,-.15,.1,0,2.36);_t(t.painted,i,-st,st,-.15,.1,ze,2.36),t.painted.horizontal(h0(i,-st,st,-.15,-.125),ze,!1);const rt=(be,Ie,Ve,lt,at)=>{const it=yt=>{const qt=be*(yt/8-1),Mt=.0275*(1+Math.cos(Math.PI*qt/be)),mt=(c0,w0)=>{const[G0,a0]=X(i,qt,c0);return[G0,w0+Mt,a0]};return[mt(Ie-.06,lt),mt(-Ie,lt),mt(-Ie,Ve),mt(Ie-.06,Ve)]};let Ke=it(0);t.painted.quad(Ke[0],Ke[1],Ke[2],Ke[3]);for(let yt=1;yt<=16;yt++){const qt=it(yt);for(let Mt=at?0:1;Mt<4;Mt++){const mt=(Mt+1)%4;t.painted.quad(Ke[Mt],qt[Mt],qt[mt],Ke[mt])}Ke=qt}t.painted.quad(Ke[3],Ke[2],Ke[1],Ke[0])};rt(E0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),rt(E0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const _e=Da.walls.find(ae=>ae.id==="cervantes-north-garden-wall-west"),[Ge,Ye]=_e.points,xt=x0(Ye,[Ge[0]-Ye[0],Ge[1]-Ye[1]]),kt=Math.hypot(Ge[0]-Ye[0],Ge[1]-Ye[1]);_t(t.painted,xt,0,kt,-.11,.11,0,_e.height+t0),_t(t.painted,xt,0,kt,-.14,.14,_e.height+t0,_e.height+t0+.065);for(const ae of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:X(xt,ae,-.13),q:X(xt,ae+2.12,-.13),n:[-xt.cx,-xt.cz],top:2.75,base:1.25});for(const ae of[-.535,-.175])_t(t.ironB,ut,-1.015,-.665,ae-.175,ae+.175,0,.004),_t(o,ut,-1.004,-.676,ae-.164,ae+.164,.004,.006);wo.forEach((ae,ze)=>{const ye=t0*(ze+1)/wo.length,[Pe,Ce,Ue,Xe]=h0(ut,ae,wo[ze+1]??po,.02,.78),Be=(Le,Me,ct=0)=>t.painted.quad([Le[0],ct,Le[1]],[Me[0],ct,Me[1]],[Me[0],ye,Me[1]],[Le[0],ye,Le[1]],0,ct);Be(Ce,Pe),Be(Xe,Ue),Be(Pe,Xe,t0*ze/wo.length),ze===wo.length-1&&Be(Ue,Ce),_t(o,ut,ae-.016,ae+.095,.01,.78,ye-.043,ye+.004)})}O2(t,e,s,c,h);const Kt=K0,Y0=6.05;_t(t.stucco,Kt,Wo,go,-z0-.3,-z0,0,Y0),_t(t.stucco,Kt,Wo,go,z0,z0+.3,0,Y0),_t(t.painted,Kt,Wo,go,-z0,z0,$o,$o+.25),_t(t.stucco,Kt,Wo,go,-z0-.3,z0+.3,Y0-.2,Y0),t.soffit.horizontal(h0(Kt,Wo,go,-z0,z0),$o,!1),P.push(Ds(Kt,Wo-.3,z0+.3,0,Y0,z0-.1,t0+1.48,.3)),P.push(Ds(Kt,go-.3,z0+.3,0,Y0,1.1,t0+1.73,.3));{const[F,te]=X(Kt,3.4,0);Vn(t,Kt,3.4,$o),r.push({x:F,y:$o-.39,z:te}),a.push({x:F,y:$o-.39,z:te,hanging:!0});const de=X(Kt,Wo-.3,-z0-.3),we=X(Kt,Wo-.3,z0+.3),Te=we[0]-de[0],ve=we[1]-de[1],ke=Math.hypot(Te,ve),We=[Te/ke,ve/ke];va(t,{p:de,d:We,n:[-Kt.ax,-Kt.az],len:ke,H:Y0});const $=X(Kt,1.68,z0-.01);c.push({x:$[0],y:t0+1.74,z:$[1],nx:-Kt.cx,nz:-Kt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const oe of[-1,1]){const xe=($e,st,Ee,et,_e,Ge,Ye)=>_t($e,Kt,st,Ee,oe*z0-Math.max(oe*et,oe*_e),oe*z0-Math.min(oe*et,oe*_e),t0+Ge,t0+Ye);xe(t.painted,Wo,7.1,0,.045,0,.14),xe(t.timberDark,2.24,3.96,0,.084,0,2.3),xe(t.painted,2.18,4.02,0,.26,0,.095),xe(t.terra,2.23,3.97,.08,.24,.095,.11);for(const $e of[2.33,3.11]){xe(t.timber,$e,$e+.76,.084,.11,.11,2.22);for(const[st,Ee]of[[.2,.86],[.97,2.13]])xe(t.timberDark,$e+.08,$e+.68,.11,.132,st,Ee),xe(t.timber,$e+.11,$e+.65,.132,.145,st+.035,Ee-.035)}for(const $e of[3.02,3.16])xe(t.ironB,$e,$e+.034,.11,.19,.92,.98);xe(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let $e=0;$e<18;$e++)xe(t.timber,5.16,5.88,.035,.056,1.04+.055*$e,1.08+.055*$e);xe(t.terra,5.08,5.96,0,.13,.96,1)}}{const F=Fo.find($e=>$e.id==="miguel-inner"),te=F.pts[F.pts.length-2],de=F.pts[F.pts.length-1],we=x0(te,[de[0]-te[0],de[1]-te[1]]),Te=Math.hypot(de[0]-te[0],de[1]-te[1]);P.push(Ds(we,Te-.6,2.6,0,3.6,.85,t0+2,.35));for(const $e of[-1,1]){const st=(_e,Ge,Ye,xt,kt,ae,ze)=>_t(_e,N0,Ge,Ye,$e>0?xt:-kt,$e>0?kt:-xt,t0+ae,t0+ze);st(t.painted,-.36,Ao-.94,1.27,1.55,0,3.4),st(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const _e of[1.14,1.85]){for(const[Ge,Ye]of[[.12,.84],[.95,2.15]])st(t.timber,_e,_e+.65,1.18,1.2,Ge,Ye);st(t.ironB,_e+.53,_e+.58,1.13,1.19,.89,.95)}st(t.painted,1.03,2.63,1.03,1.265,0,.08);const Ee=X(N0,Ao-1,$e*.54),et=X(N0,Ao-1,$e*1.7);h.push({p:Ee,q:et,n:[-N0.ax,-N0.az],top:3.28,base:2.48})}t.soffit.horizontal(h0(N0,-.35,Ao,-1.27,1.27),$o,!1),_t(t.painted,N0,-.35,Ao,-1.4,1.4,$o,$o+.24);for(const $e of[2.55,7.35])Vn(t,N0,$e,$o);for(const $e of[-1,1]){const st=1.27*$e,Ee=Math.min(st,st-$e*.05),et=Math.max(st,st-$e*.05);_t(t.timberDark,N0,6.35,7.26,Ee,et,t0,t0+2.14);for(let _e=0;_e<3;_e++)_t(t.timber,N0,6.43,7.18,Ee-.02,et+.02,t0+.16+_e*.63,t0+.71+_e*.63)}P.push(Ds(N0,Ao-1.18,1.55,0,4,1.05,t0+1.68,.24));const ve=X(we,Te-.6,2.6),ke=X(we,Te-.6,-2.6),We=ke[0]-ve[0],$=ke[1]-ve[1],oe=Math.hypot(We,$),xe=[We/oe,$/oe];va(t,{p:ve,d:xe,n:[xe[1],-xe[0]],len:oe,H:3.6})}const A0=(F,te)=>{const[de,we]=ft(ut,F,te);return de>-.95&&de<4.3&&we<0},L0=(F,te)=>U1(m,F,te),ro=(F,te)=>zo(vo[1],F,te,.35)||zo(vo[2],F,te,.35)||zo(vo[3],F,te,.35)||zo(vo[0],F,te,.1);for(const F of Fo){let te=0;for(let de=0;de+1<F.pts.length;de++){const we=F.pts[de],Te=F.pts[de+1],ve=Math.hypot(Te[0]-we[0],Te[1]-we[1]),ke=[(Te[0]-we[0])/ve,(Te[1]-we[1])/ve];for(const We of[-1,1]){const $=[-ke[1]*We,ke[0]*We],oe=.3;let xe=null,$e=null;const st=et=>{if(xe===null)return;const _e=xe,Ge=et,Ye=we[0]+ke[0]*((_e+Ge)/2)+$[0]*(F.hw+.06),xt=we[1]+ke[1]*((_e+Ge)/2)+$[1]*(F.hw+.06),kt=yr(Ye,xt);if(F.id==="cervantes"&&We>0&&(de===2||de===1&&_e>ve-1.3)){xe=null;return}if(F.id==="elena-north"&&We<0&&Math.abs(_e-19.5)<.01&&Ge>24.25){const ae=(Xe,Be,Le)=>[we[0]+ke[0]*Xe+$[0]*Be,Le,we[1]+ke[1]*Xe+$[1]*Be],ze=[[_e,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Ge,.2,0]].map(([Xe,Be,Le])=>[ae(Xe,.75,0),ae(Xe,.75,Be-Le),ae(Xe,.765,Be),ae(Xe,.87,Be),ae(Xe,.87,0)]);for(let Xe=1;Xe<ze.length;Xe++){const Be=ze[Xe-1],Le=ze[Xe];for(let Me=0;Me<4;Me++)t.painted.quad(Be[Me],Le[Me],Le[Me+1],Be[Me+1])}const ye=ze[0],Pe=ze[ze.length-1],Ce=ae(_e,.765,0),Ue=ae(Ge,.765,0);t.painted.quad(ye[4],Ce,ye[2],ye[3]),t.painted.quad(Ce,ye[0],ye[1],ye[2]),t.painted.quad(Pe[0],Ue,Pe[2],Pe[1]),t.painted.quad(Ue,Pe[4],Pe[3],Pe[2]),xe=null;return}if(F.id==="cervantes"&&de===1&&We<0&&Math.abs(Ge-12.6)<.01&&_e<11.28){const ae=(ct,Ft,St)=>[we[0]+ke[0]*ct+$[0]*Ft,St,we[1]+ke[1]*ct+$[1]*Ft],ze=[[_e,.75,.87,kt+.2],[11.28,.75,.87,kt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([ct,Ft,St,bt])=>[ae(ct,Ft,0),ae(ct,St,0),ae(ct,Ft,bt),ae(ct,St,bt)]),[ye,Pe,Ce,Ue]=ze[0];t.painted.quad(Pe,ye,Ce,Ue);for(let ct=1;ct<ze.length;ct++){const[Ft,St,bt,nt]=ze[ct-1],[rt,be,Ie,Ve]=ze[ct];t.painted.quad(Ft,rt,Ie,bt),t.painted.quad(be,St,nt,Ve),t.painted.quad(nt,bt,Ie,Ve)}const[Xe,Be,Le,Me]=ze[ze.length-1];t.painted.quad(Xe,Be,Me,Le),xe=null;return}if(F.id==="cervantes"&&de===2){const ae=(ye,Pe,Ce)=>[we[0]+ke[0]*ye+$[0]*Pe,Ce,we[1]+ke[1]*ye+$[1]*Pe],ze=[_e,..._e<po&&Ge>po?[po]:[],Ge];for(let ye=1;ye<ze.length;ye++){const Pe=ze[ye-1],Ce=ze[ye],Ue=.18+t0*Math.min(1,Pe/po),Xe=.18+t0*Math.min(1,Ce/po),Be=We>0?.75:.87,Le=1.62-Be;t.painted.quad(ae(Pe,Be,Ue),ae(Pe,Le,Ue),ae(Ce,Le,Xe),ae(Ce,Be,Xe)),t.painted.quad(ae(Pe,Be,0),ae(Pe,Be,Ue),ae(Ce,Be,Xe),ae(Ce,Be,0)),t.painted.quad(ae(Ce,Le,0),ae(Ce,Le,Xe),ae(Pe,Le,Ue),ae(Pe,Le,0))}xe=null;return}t.painted.obox(Ye,xt,ke[0],ke[1],Ge-_e,.12,0,kt+.2),xe=null},Ee=et=>{if($e===null)return;const _e=$e,Ge=et;if(Ge-_e>.5){const Ye=F.front+.13,xt=we[0]+ke[0]*((_e+Ge)/2)+$[0]*Ye,kt=we[1]+ke[1]*((_e+Ge)/2)+$[1]*Ye,ae=de===2&&We<0&&Math.abs(_e-4.2)<.01&&Ge===ve,ze=F.id==="cervantes"&&(ae||Hn(xt,kt))?uo([t.stucco.idx,t.painted.idx]):void 0,ye=1.85;t.stucco.obox(xt,kt,ke[0],ke[1],Ge-_e,.26,-.02,ye),t.painted.obox(xt,kt,ke[0],ke[1],Ge-_e+.02,.32,ye,ye+.06),t.painted.obox(xt,kt,ke[0],ke[1],Ge-_e,.2,ye+.06,ye+.12);const Pe=x0([xt,kt],ke),Ce=(Ge-_e)/2,Ue=h0(Pe,-Ce-.01,Ce+.01,-.16,.16),Xe=h0(Pe,-Ce,Ce,-.13,.13);t.painted.horizontal(Ue,ye,!1,void 0,[Xe]),ze==null||ze();const Be=[we[0]+ke[0]*_e+$[0]*F.front,we[1]+ke[1]*_e+$[1]*F.front],Le=[we[0]+ke[0]*Ge+$[0]*F.front,we[1]+ke[1]*Ge+$[1]*F.front];h.push({p:Be,q:Le,n:[-$[0],-$[1]],top:ye+.1})}$e=null};for(let et=0;et<ve;et+=oe){const _e=et+oe/2,Ge=we[0]+ke[0]*_e+$[0]*(F.hw+.06),Ye=we[1]+ke[1]*_e+$[1]*(F.hw+.06);let xt=!L0(Ge,Ye)&&!ro(Ge,Ye);for(const bt of Fo)bt!==F&&As(bt,Ge,Ye).d<bt.hw+.1&&(xt=!1);for(const bt of vo)zo(bt,Ge,Ye,.05)&&(xt=!1);Ge>Bt.x0&&Ge<Bt.x1&&Ye>Bt.z0&&Ye<Bt.z1&&(xt=!1);const kt=F.id==="pool-link"||F.id==="elena-north"&&_e<gr+8.8,ae=F.id==="cervantes"&&We>0&&Math.abs(ft(i,Ge,Ye)[0])<.72,ze=F===xr||F===v1&&(de>0||_e>29.6||_e<(We>0?18.6:10)),ye=F.id==="cervantes"&&We<0&&A0(Ge,Ye);(ae||kt||ze||ye)&&(xt=!1);const Pe=F.id==="cervantes"&&Hn(Ge,Ye);xt&&!Pe&&xe===null&&(xe=et),(!xt||Pe)&&st(et);const Ce=we[0]+ke[0]*_e+$[0]*(F.front+.15),Ue=we[1]+ke[1]*_e+$[1]*(F.front+.15);let Xe=!L0(Ce,Ue)&&!ro(Ce,Ue)&&!a1(Ce,Ue,.3);for(const bt of Fo)bt!==F&&As(bt,Ce,Ue).d<bt.front+.05&&(Xe=!1);Math.hypot(Ce+145.08,Ue-52.69)<3.3&&(Xe=!1),(ze||ye||kt||F.id==="elena-north"&&We>0&&_e>33||F.id==="cervantes"&&We>0&&te+_e>12.5)&&(Xe=!1),Xe&&$e===null&&($e=et),Xe||Ee(et);const Be=(F.hw+.15+F.front)/2,Le=we[0]+ke[0]*_e+$[0]*Be,Me=we[1]+ke[1]*_e+$[1]*Be,[ct,Ft]=ft(ut,Le,Me);!(ct>-.8&&ct<4.2&&Ft<-.7&&Ft>-3)&&xt&&!L0(Le,Me)&&!a1(Le,Me,.1)&&Math.round(_e/oe)%2===0&&f.push({x:Le,z:Me,nx:$[0],nz:$[1],width:F.front-F.hw-.2,lane:F.id,s:te+_e})}st(ve),Ee(ve)}te+=ve}}t.painted.obox((Bt.x0+Bt.x1)/2,Bt.z1+.1,1,0,Bt.x1-Bt.x0,.2,0,.5),Y2(t),E2(t),G2(s,e);const Jt=(F,te,de=!0,we="")=>{if(!F.vertexCount)return;const Te=new $t(F.build(),te);Te.castShadow=de,Te.receiveShadow=!0,Te.name=we,s.add(Te)};Jt(q0,Zt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Jt(pt,Zt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Bo},surface:`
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
}`}),!1,"elena-pendant-glass"),Jt(n,Ar(),!0,"eva-whitewash"),Jt(t.stucco,e.stucco,!0,"stucco"),Jt(t.painted,e.painted,!0,"painted"),Jt(t.glass,e.glass,!1,"glass"),Jt(t.timber,e.timber,!0,"timber"),Jt(t.timberDark,e.timberDark,!0,"timberDark"),Jt(t.ironG,e.ironGreen,!0,"ironG"),Jt(t.ironB,e.ironBlack,!0,"ironB"),Jt(t.terra,e.terracotta,!0,"terra"),Jt(t.eaveClay,e.pot,!0,"eave-course"),Jt(t.roof,e.roof,!0,"roof"),Jt(t.soffit,e.painted,!1,"soffit"),Jt(t.lantern,e.lanternPane,!1,"lantern"),Jt(t.pane,e.lanternPane,!1,"lantern-panes");{const F=new en(.032,12,8);for(const te of r){const de=new $t(F,e.bulb);de.position.set(te.x,te.y,te.z),de.scale.set(1,1.35,1),s.add(de)}}if(Q0.length){const F=new $t(Ms(Q0),e.ironBlack);F.castShadow=!0,F.receiveShadow=!0,F.name="lantern-iron",s.add(F)}if(Qs.length){const F=new $t(Ms(Qs),e.terracotta);F.castShadow=!0,F.receiveShadow=!0,F.name="tile-mouths",s.add(F)}Jt(o,e.junctionStone,!0,"elena-inserts"),Jt(P0,tl(),!1,"elena-lion-border"),Jt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Jt(t.awning,e.awning,!0,"awnings"),Jt(t.shutterG,e.timberGreen,!0,"shutters-green"),Jt(t.coir,e.coir,!1,"doormats"),Jt(t.hose,e.hose,!0,"hose"),Jt(t.rubber,e.rubber,!1,"rubber");for(const F of P){const te=new $t(F,D.has(F)?e.painted:e.stucco);te.castShadow=!0,te.receiveShadow=!0,s.add(te)}{const[F,te]=X(je,So/2,0),[de,we]=X(K0,go/2,0),Te=ke=>Math.min(Math.hypot(ke[0]-F,ke[1]-te),Math.hypot(ke[0]-de,ke[1]-we)),ve=an.slice().sort((ke,We)=>Te(ke)-Te(We)).slice(0,24);Lt.uStains.value.forEach((ke,We)=>ve[We]?ke.set(ve[We][0],ve[We][1],ve[We][2],ve[We][3]):ke.set(0,0,0,0))}return{group:s,masses:m,lanterns:a,climbers:h,beds:f,signs:c,bulbs:r}}function ul(){return{stucco:F1(),stuccoWarm:F1(new Qe(1,.97,.92),"stuccoWarm"),painted:Xc(),glass:e2(),timber:Ha(new Qe(.3,.15,.07),"timber"),timberDark:Ha(new Qe(.16,.085,.045),"timberDark"),timberBench:Ha(new Qe(.11,.07,.045),"timberBench"),ironGreen:t1(new Qe(.035,.085,.055),"ironGreen"),ironBlack:t1(new Qe(.018,.018,.02),"ironBlack"),terracotta:Zc(),rubber:Jc(),roof:Qc(),leaves:Cn("leaves",.72),bracts:Cn("bracts",.6),fronds:Cn("fronds",.5),bark:qa(),palmBark:qa(new Qe(.24,.19,.13),"palmbark"),pot:o2(),ceramicBlue:Ca(null,new Qe(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ca(null,new Qe(.8,.8,.76),"ceramicWhite"),coping:s2(),steel:r2(),poolTile:c2(),awning:t2(),lantern:N1(7),lanternPane:l2(),bulb:N1(55),foliageCore:n2(),brass:a2(),lawnLime:Zt({key:"elena-rim",surface:`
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
}`}),junctionStone:Zt({key:"elena-aggregate",surface:kr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${ut.ox},${ut.oz});
  vec2 axis = vec2(${ut.ax},${ut.az});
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
}`}),lawn:Zt({key:"elena-turf",uniforms:{uPoolPlan:{value:vr()}},surface:`
${mr}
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
}`}),cushion:Ys(new Qe(.72,.68,.6),"cushion"),lounger:Ys(new Qe(.75,.74,.72),"loungerframe"),lifeRing:Ys(new Qe(.75,.12,.06),"lifering"),lifeRingWhite:Ys(new Qe(.8,.8,.78),"liferingw"),soil:Ys(new Qe(.12,.08,.05),"soil"),timberGreen:Ha(new Qe(.035,.11,.06),"timberGreen"),coir:h2(),hose:Ys(new Qe(.03,.22,.06),"hose"),soilMound:f2()}}function pl(e,o,s){const{water:n,id:t}=o,r=new Vt,a=new Vt,h=new Vt;h.horizontal(n,Lc);const f=n.map(([c,l],u)=>{const[m,p]=n[(u+n.length-1)%n.length],[v,b]=n[(u+1)%n.length],M=Math.hypot(b-p,v-m);return(x,y)=>[c+(b-p)*x/M,y,l-(v-m)*x/M]});let i=0;for(let c=0;c<n.length;c++){const l=(c+1)%n.length,u=f[c],m=f[l],p=i+Math.hypot(n[c][0]-n[l][0],n[c][1]-n[l][1]);a.quadUV(u(0,-.4),m(0,-.4),m(0,0),u(0,0),[i,-.4],[p,-.4],[p,0],[i,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<v.length;b++){const M=v[b-1],x=v[b];r.quadUV(u(...M),m(...M),m(...x),u(...x),[i,0],[p,0],[p,.03],[i,.03])}i=p}for(const[c,l,u]of[[a,s.poolTile,"mosaic"],[r,s.coping,"coping"],[h,i2(o),"water"]]){const m=new $t(c.build(),l);m.name=t+"-"+u,m.receiveShadow=!0,m.castShadow=u==="coping",e.add(m)}}function ml(e,o){const s=new qo;s.name="pool-gardens";const n=[];for(const u of o)pl(s,u,e);const t=[],r=(u,m=.022)=>{const p=new Us(u.map(v=>new R(...v)));t.push(new _a(p,u.length*7,m,10,!1))},a=(u,m)=>{t.push(new ko(.055,.07,.028,16).translate(u,.014,m))};function h(u,m,p){const[v,b]=p,M=m[0]-u[0],x=m[1]-u[1],y=Math.hypot(M,x);for(const S of[-1,1]){const[k,A]=S<0?u:m,P=v+M*S/2,z=b+x*S/2;a(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+z)/2],[P,.56,z],[P,-.96,z]]),n.push({x:k,z:A,r:.09})}for(const S of[-.12,-.44,-.76])t.push(new Eo(y,.028,.1).rotateY(-Math.atan2(x,M)).translate(v,S,b))}for(const u of o)for(const m of u.ladders??[])h(...m);for(const{steps:u}of o){if(!u)continue;const{start:[m,p],forward:[v,b]}=u;for(const M of[-.35,.35]){const x=(S,k)=>[m+S*v-M*b,k,p+S*b+M*v],y=x(-.35,0);a(y[0],y[2]),r([y,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),n.push({x:y[0],z:y[2],r:.08})}}for(const[u,m]of o.flatMap(p=>p.showers??[]))a(u,m),r([[u,0,m],[u,1.8,m],[u-.03,1.99,m],[u-.19,2.13,m],[u-.33,2.13,m],[u-.36,2.09,m]],.024),t.push(new ko(.031,.068,.046,20).translate(u-.36,2.07,m)),t.push(new ko(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,m)),n.push({x:u,z:m,r:.07});const f=[],i=[];for(const[u,m]of o.flatMap(p=>p.covers??[]))f.push(new ko(.14,.14,.008,48).translate(u,.004,m)),i.push(new ko(.012,.012,.003,12).translate(u+.08,.009,m));for(const[u,m]of o.flatMap(p=>p.drains??[])){const p=new Vt;p.box(u-.19,0,m-.19,u+.19,.006,m+.19),f.push(p.build()),i.push(new ko(.15,.15,.006,48).translate(u,.009,m));for(const v of[.054,.079,.104,.129])t.push(new zs(v,.004,6,48).rotateX(Math.PI/2).translate(u,.013,m));for(let v=0;v<4;v++)t.push(new Eo(.27,.005,.008).rotateY(v*Math.PI/4).translate(u,.014,m));t.push(new ko(.042,.042,.01,24).translate(u,.015,m))}for(const[u,m]of[[f,e.coping],[i,e.ironBlack]]){if(!u.length)continue;const p=new $t(Ms(u),m);p.receiveShadow=!0,s.add(p)}const c=[],l=[];for(const{centre:u,rings:m}of o)for(const[p,v]of m??[]){const b=Math.atan2(u[0]-p,u[1]-v);a(p,v),t.push(new ko(.025,.031,1.23,12).translate(p,.615,v));const M=x=>x.translate(0,0,.104).rotateY(b).translate(p,.92,v);t.push(new Eo(.042,.04,.21).rotateY(b).translate(p+.08*Math.sin(b),1.135,v+.08*Math.cos(b))),c.push(M(new zs(.287,.064,14,56)));for(let x=0;x<4;x++)l.push(M(new zs(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),l.push(M(new zs(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));n.push({x:p,z:v,r:.13})}for(const[u,m]of[[t,e.steel],[c,e.lifeRing],[l,e.lifeRingWhite]]){if(!u.length)continue;const p=new $t(Ms(u),m);p.castShadow=p.receiveShadow=!0,s.add(p)}return{group:s,obstacles:n}}function vl(e){const{group:o,obstacles:s}=ml(e,[bn,yn]),n=new Vt,t=new Vt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;t.box(a-.235,.048,.45,a+.235,.477,.454);for(let h=0;h<10;h++)n.box(a-.228,.062+.04*h,.454,a+.228,.09+.04*h,.472);t.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[t,e.ironBlack]]){const h=new $t(r.build(),a);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function gl(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,t);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let i=1;i<h;i++)a.beginPath(),a.moveTo(i/h*512,0),a.lineTo(i/h*512,t),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=t*.06,a.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,t);let i=0;for(const c of e.split(" ")){const l=c.length*34;a.fillStyle="#14181e",a.fillRect(i,15,l,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(c,i+l/2,50,l-6),i+=l+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const i=512/e.length;a.clearRect(0,0,512,t),a.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((c,l)=>{c!==" "&&(a.fillStyle="#181923",a.fillRect(l*i+1,0,i-2,t),a.fillStyle="#fffced",a.fillText(c,(l+.5)*i,t*.54,i-5))})}const f=new mn(r);return f.colorSpace=f1,f.anisotropy=4,f}function ga(e,o=18){return new ar(e.map(([s,n])=>new H0(s,n)),o)}function wl(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Vt,s=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[f,i,c]of e){const l=c*Math.PI/180,u=Array.from({length:s},(m,p)=>{const v=2*Math.PI*p/s,b=Math.cos(v),M=Math.sin(v),x=b*f/1e3,y=M*f/1e3;return o.vertex([x,i/1e3,y],[b*Math.sin(l),Math.cos(l),M*Math.sin(l)],x,y)});for(let m=0;m<s;m++){const p=(m+1)%s;r.length?(o.tri(r[m],u[m],u[p]),o.tri(r[m],u[p],r[p])):o.tri(n,u[m],u[p])}r=u}for(let f=0;f<s;f++)o.tri(t,r[(f+1)%s],r[f]);const a=Zt({key:"elena-lawn-cover",surface:`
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
}`}),h=new $t(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function xl(e,o){const s=new qo;s.name="props";const n=[],t=[];for(const y of o.signs){const S=y.h??(y.text.length<=3?.18:.22),k=new sr(y.w,S),A=Ca(gl(y.text,y.w,y.darkTiles),new Qe(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),P=new $t(k,A);P.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),P.lookAt(y.x+y.nx,y.y,y.z+y.nz),s.add(P)}const r=ga([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ga([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=ga([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=ga([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),i=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],c=ga(i,32),l=c.getIndex().array,u=(i.length-1)*6,m=[],p=[];for(let y=0;y<l.length;y+=u){const S=y+u;m.push(...l.subarray(y,S-6)),p.push(...l.subarray(S-6,S))}c.setIndex(m.concat(p)),c.clearGroups(),c.addGroup(0,m.length,0),c.addGroup(m.length,p.length,1);const v=Zt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      vec2 delta = wp.xz - vec2(${je.ox},${je.oz});
      float across = dot(delta, vec2(${je.cx},${je.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${je.ax},${je.az}));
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
    }`}),b=(y,S,k,A,P="none",z=!1,D=0)=>{const B=D?new $t(c,[v,e.soil]):new $t(z?h:A?r:a,z?e.ceramicBlue:e.pot);D&&!A&&B.scale.set(.66,.64,.66),B.position.set(y,S+(D?.012*(A?1:.7):.03),k);const J=new $t(f,D?v:e.pot);J.position.set(y,S,k),J.scale.setScalar(A?1:.7),J.receiveShadow=!0,s.add(J),B.rotation.y=y*3.1,B.castShadow=!0,B.receiveShadow=!0,s.add(B);const ne=A?.5:z?.55:.31;n.push({x:y,y:S+ne+(D&&A?.47-D*.055:A?.45:.26),z:k,r:D&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!D}),t.push({x:y,z:k,r:A?.38:.25})};for(const y of[-1,1]){const[S,k]=X(je,8.25,y);b(S,He,k,!0,"none",!1,y)}const M=new Vt,x=new Vt;for(const[y,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=X(je,y,S),P=(z,D,B,J,ne,O,K)=>{const[fe,me]=X(je,y+D,S+B);z.obox(fe,me,je.ax,je.az,J,ne,He+O,He+K)};P(M,0,0,.677,.395,0,.255),P(x,0,0,.636,.357,.255,.292);for(const z of[-1,1])P(M,z*.33,0,.04,.42,.255,.314),P(M,0,z*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),n.push({x:k,y:He+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let z=0;z<3;z++){const[D,B]=X(je,y+.24*z,S);n.push({x:D,y:He+.81+z*.23+(S>0?.12:0),z:B,r:.34+.03*z,n:235,hall:!0})}}for(const y of[new $t(M.build(),e.painted),new $t(x.build(),e.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",s.add(y);for(const[y,S,k]of[[1.78,-z0+.35,!0],[1.68,z0-.35,!0],[5.6,-z0+.3,!1]]){const[A,P]=X(K0,y,S);b(A,t0,P,k,"none",!k)}for(const y of[-1,1]){const[S,k]=X(N0,Ao-1.72,y*.86);b(S,t0,k,!1,"red")}for(const[y,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(y,0,S,!1,"red");{const y=new Vt,[S,k]=X(K0,5.75,z0-.28),A=K0.ax,P=K0.az;for(let D=-2;D<=2;D++)y.obox(S+K0.cx*D*.082,k+K0.cz*D*.082,A,P,1.5,.074,.42,.46);for(const D of[.55,.67,.79])y.obox(S+K0.cx*.17,k+K0.cz*.17,A,P,1.5,.045,D,D+.105);for(const D of[-.65,.65])y.obox(S+A*D,k+P*D,A,P,.06,.4,0,.42),y.obox(S+A*D+K0.cx*.17,k+P*D+K0.cz*.17,A,P,.05,.05,.42,.9);const z=new $t(y.build().translate(0,t0,0),e.timberBench);z.castShadow=!0,z.receiveShadow=!0,s.add(z),t.push({x:S+A*.5,z:k+P*.5,r:.35},{x:S-A*.5,z:k-P*.5,r:.35})}return s.add(wl()),{group:s,balls:n,obstacles:t}}const bl=`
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
}`,yl=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ml(e){const o=new qo;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),a=new Float32Array(t.n*4);for(let p=0;p<t.n;p++)a[p*4]=Math.random(),a[p*4+1]=Math.random(),a[p*4+2]=Math.random(),a[p*4+3]=Math.random();const h=new _o;h.setAttribute("position",new Un(r,3)),h.setAttribute("aSeed",new Un(a,4));const f=t.a1-t.a0,i=t.c1-t.c0,c=new l1({vertexShader:bl,fragmentShader:yl,uniforms:{uTime:Lt.uTime,uSunColor:Lt.uSunColor,tShadow:{value:null},uShadowMat:{value:new U0},uBoxMin:{value:new R(0,t.y0,0)},uBoxSize:{value:new R(f,t.y1-t.y0,i)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:pi,depthWrite:!1,transparent:!0}),l=new mi(h,c);l.frustumCulled=!1;const[u,m]=X(t.f,t.a0,t.c0);l.matrixAutoUpdate=!1,l.matrix.makeBasis(new R(t.f.ax,0,t.f.az),new R(0,1,0),new R(t.f.cx,0,t.f.cz)),l.matrix.setPosition(u,0,m),l.renderOrder=20,o.add(l),s.push(c)}return{group:o,bind:(t,r)=>{const a=t.shadow.map;for(const h of s)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(t.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function zl(e,o,s){const n=new qo;n.name="world";const t=ul(),r=()=>new Promise(N=>setTimeout(N,0));o(.05,"Laying the terracotta");const a=Kc(m2(g2)),h=new $t(j2(Dr),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const N=new _o,ie=[[1,So,-Je,.12],[B0.level.rampLength,So,.12,Je],[So,j0.a1,-j0.hw,j0.hw],[so.a0,so.a1+.3,-1.7,so.hw]],pe=[],qe=[];for(const[Ze,Ht,b0,v0]of ie){const y0=pe.length/3;for(const[q0,P0]of[[Ze,b0],[Ht,b0],[Ht,v0],[Ze,v0]]){const[W0,m0]=X(je,q0,P0);pe.push(W0,He,m0)}qe.push(y0,y0+2,y0+1,y0,y0+3,y0+2)}if(N.setAttribute("position",new D0(pe,3)),N.setAttribute("normal",new D0(pe.map((Ze,Ht)=>Ht%3===1?1:0),3)),N.setAttribute("uv",new D0(new Array(pe.length/3*2).fill(0),2)),N.setIndex(qe),N.computeVertexNormals(),N.getAttribute("normal").getY(0)<0){for(let Ze=0;Ze<qe.length;Ze+=3)[qe[Ze+1],qe[Ze+2]]=[qe[Ze+2],qe[Ze+1]];N.setIndex(qe),N.computeVertexNormals()}const At=new $t(N,a);At.receiveShadow=!0,n.add(At)}await r();const f=new Vt,i=(N,ie,pe,qe,Oe,At,Ze=At)=>{const Ht=(b0,v0,y0)=>{const[q0,P0]=X(N,b0,v0);return[q0,y0,P0]};f.quad(Ht(ie,qe,At),Ht(ie,Oe,At),Ht(pe,Oe,Ze),Ht(pe,qe,Ze))},c=-1.075;i(ut,0,po,c,.02,0,t0);const[l,u]=X(ut,0,c),[m,p]=X(ut,po,c),v=[-ut.cx,0,-ut.cz];f.tri(f.vertex([l,0,u],v,0,0),f.vertex([m,t0,p],v,po,t0),f.vertex([m,0,p],v,po,0)),wo.forEach((N,ie)=>i(ut,N,wo[ie+1]??po,.02,.78,t0*(ie+1)/wo.length)),n.add($2(t,a)),n.add(W2(t)),n.add(C2(t,a)),n.add(F2(t,s.foliageDensity)),i(ut,po,ir,-1.12,1.12,t0);const b=(N,ie=!1)=>{const pe=Ze=>ft(ut,...X(K0,Ze,N))[1],qe=ie?go:(-1.12-pe(0))/(pe(1)-pe(0)),[Oe,At]=X(K0,qe,N);return[Oe,t0+(ie?.001:0),At]};f.quad(b(-z0),b(z0),b(z0,!0),b(-z0,!0)),i(Go,0,f0.end,-.64,f0.across[0],0,.5),f0.risers.forEach((N,ie)=>i(Go,N+qs,f0.risers[ie+1]??f0.end,f0.across[0],f0.across[1],.5*(ie+1)/f0.risers.length)),n.add(B2(t));const M=Fo.find(N=>N.id==="miguel-inner");for(let N=1;N<M.pts.length;N++){const[ie,pe]=M.pts[N-1],[qe,Oe]=M.pts[N],At=x0([ie,pe],[qe-ie,Oe-pe]);i(At,-.07,Math.hypot(qe-ie,Oe-pe)+.07,-1.15,1.15,t0+5e-4*N)}const x=(N,ie)=>{const[pe,qe]=X(N0,-.35,N);if(ie)return[pe,t0+.002,qe];const At=(-1.5-ft(to,pe,qe)[1])/(N0.ax*to.cx+N0.az*to.cz);return[pe+N0.ax*At,t0,qe+N0.az*At]};f.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),wr.draw(f);const y=new $t(f.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const S=dl(t);S.signs.push(...Fi),n.add(S.group),n.add(u2(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=vl(t);n.add(k.group);const A=xl(t,S);n.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],z=(N,ie)=>{if(S2(N,ie))return!1;const[pe,qe]=ft(je,N,ie);if(z2(pe,qe)||pe>=j0.a1-.34&&pe<=so.a1&&Math.abs(qe)<so.hw)return!1;const Oe=pe>So-.55?1.15:Je;let At=pe>=-1.38&&pe<j0.a1-.34&&Math.abs(qe)<Oe-.22;if(Zn(pe,qe,.22)&&(At=!0),pe>=0&&pe<j0.a1&&Math.abs(qe)<Je&&!At)return!1;for(const R0 of Fo){const no=As(R0,N,ie);no.d<=R0.hw-.05&&no.s>=R0.walk[0]&&no.s<=R0.walk[1]&&(At=!0)}if(!At)for(const R0 of vo)zo(R0,N,ie,-.22)&&(At=!0);!At&&N>Bt.x0+.25&&N<Bt.x1&&ie>Bt.z0+.25&&ie<Bt.z1-.25&&(At=!0),!At&&N>-137.65&&N<-119.7&&ie>85.8&&ie<99.3&&(At=Kn(N,ie)||N>-137.58+Math.max(0,ie-89.43)*.45&&N<-121&&ie>86.3&&ie<98);const[Ze,Ht]=ft(Ra,N,ie);Ze>=-.56&&Ze<_s-.22&&Math.abs(Ht)<.31&&(At=!0);const[b0,v0]=ft(Go,N,ie);if(b0>=0&&b0<f0.end&&(v0<-.6||v0>f0.across[1])&&Math.abs(v0)<1.4||b0>2.4&&b0<3.7&&Math.abs(v0)>.61&&Math.abs(v0)<1.4||(At=Di(N,ie)||Ic(N,ie)||I1(N,ie)||(ji(N,ie)??At),Ii(N,ie)||!At&&!Ai(N,ie))||ie>89&&ie<101&&N<-134&&N>-140&&(hs(N,ie,s1)||bi(N,ie,s1)<.22))return!1;const[y0,q0]=ft(N0,N,ie);if(y0>Ao-1.39&&y0<Ao-.78&&Math.abs(q0)>.8&&Math.abs(q0)<1.8||y0>-.78&&y0<.1&&Math.abs(q0)>.63&&Math.abs(q0)<1.9)return!1;const[P0,W0]=ft(Nt,N,ie);if(M2(P0,W0)||P0>-1&&P0<.4&&Math.abs(W0)>.51&&Math.abs(W0)<3.9)return!1;const[m0,ho]=ft(K0,N,ie);if(Math.abs(m0-go+.15)<.36&&Math.abs(ho)>.9&&Math.abs(ho)<z0+.3||m0>Wo-.48&&m0<Wo+.15&&Math.abs(ho)>1.14&&Math.abs(ho)<1.94||jc(N,ie,.38)||Cc(N,ie,.38))return!1;for(const R0 of P)if(Math.hypot(N-R0.x,ie-R0.z)<R0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=Z2(t,S,s.foliageDensity,(N,ie,pe)=>a1(N,ie,pe),A.balls);n.add(D.group);const B=w2(D.group,t,s.foliageDensity);for(const N of D.obstacles)P.push(N);await r();const J=[];for(const N of S.lanterns.filter(ie=>ie.hanging)){const ie=new vi(16761993,1.3,6.5,2);ie.position.set(N.x,N.y-.9,N.z),ie.castShadow=!1,n.add(ie),J.push(ie)}const ne=[];{const[N,ie]=X(je,So/2,0);ne.push([N,ie,je.ax,je.az,So/2,Je,ts,2.4]);const[pe,qe]=X(K0,(go+Wo)/2,0),[Oe,At]=X(N0,Ao/2,0);ne.push([Oe,At,N0.ax,N0.az,Ao/2,1.27,$o,1.5]),ne.push([pe,qe,K0.ax,K0.az,(go-Wo)/2,z0,$o,2.2])}ia("covered passages",ne.length,Lt.uCoverA.value.length),ne.forEach((N,ie)=>{Lt.uCoverA.value[ie].set(N[0],N[1],N[2],N[3]),Lt.uCoverB.value[ie].set(N[4],N[5],N[6],N[7])});const O=ne.map(N=>({cx:N[0],cz:N[1],ax:N[2],az:N[3],halfLen:N[4]+1.2,halfWidth:N[5]+.2,height:N[6]+.2,density:.2}));{const N=j0.a0,ie=so.a1,[pe,qe]=X(je,(N+ie)/2,0);O.push({cx:pe,cz:qe,ax:je.ax,az:je.az,halfLen:(ie-N)/2,halfWidth:j0.hw+.2,height:3.6,density:.18})}ia("shaft air boxes",O.length,$0.air);const K=(N,ie)=>{for(const pe of ne){const qe=N-pe[0],Oe=ie-pe[1],At=qe*pe[2]+Oe*pe[3],Ze=-qe*pe[3]+Oe*pe[2];if(Math.abs(At)<pe[4]&&Math.abs(Ze)<pe[5]+.1)return Math.min(1,(pe[4]-Math.abs(At))/2)}return 0},fe=(N,ie)=>{for(const Oe of Ir.mats){const At=N-Oe.x,Ze=ie-Oe.z,Ht=Math.cos(Oe.angle),b0=Math.sin(Oe.angle);if(Math.abs(Ht*At+b0*Ze)<Oe.along&&Math.abs(-b0*At+Ht*Ze)<Oe.across)return"pebble"}const[pe,qe]=ft(je,N,ie);if(Zn(pe,qe)&&Math.abs(qe)>Je)return"tile";if(pe>0&&pe<1.65&&qe>.12&&qe<Je)return"rubber";for(const Oe of vo)if(zo(Oe,N,ie)&&Oe.kind===2)return"glaze";if(I1(N,ie)&&cr(N,ie)[0]>=.15)return"tile";if(Kn(N,ie)||ie>85&&N>-139)return"deck";for(const Oe of Fo)if(As(Oe,N,ie).d<Oe.hw&&Oe.kind===2)return"glaze";return"tile"},me=Ml([{f:je,a0:.2,a1:So,c0:-Je+.05,c1:Je-.05,y0:He+.1,y1:ts-.1,n:1400},{f:je,a0:So,a1:so.a1,c0:-1.7,c1:so.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(me.group),e.add(n),o(1,"Ready");const ge=[...D.emitters,{x:Qn[0],z:Qn[1],kind:"pool"},{x:Jn[0],z:Jn[1],kind:"pool"}];return{group:n,sections:B,mats:t,arch:S,walkable:z,groundY:yr,surfaceAt:fe,coverAt:K,airs:O,lights:J,emitters:ge,motes:me}}const kl=2.1,Y1=3.8,Sl=.75;class Pl{constructor(o){Re(this,"x",0);Re(this,"z",0);Re(this,"yaw",0);Re(this,"pitch",0);Re(this,"eye",1.62);Re(this,"y",0);Re(this,"vx",0);Re(this,"vz",0);Re(this,"phase",0);Re(this,"crouchT",0);Re(this,"yawVel",0);Re(this,"dip",0);Re(this,"lastGround",0);Re(this,"onStep",null);Re(this,"speed",0);this.env=o}teleport(o,s,n,t,r){this.x=o,this.z=s,this.yaw=n*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,n){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?Sl:s.run?Y1:kl,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),i=Math.sin(this.yaw);let c=a*s.move.y+f*s.move.x,l=h*s.move.y+i*s.move.x;const u=Math.hypot(c,l);u>1&&(c/=u,l/=u);const m=c*r,p=l*r,v=u>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,o*v),this.vz+=(p-this.vz)*Math.min(1,o*v);const b=this.x,M=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const z=this.vx*o/x,D=this.vz*o/x,B=this.x+z,J=this.z+D;this.env.walkable(B,J)?(this.x=B,this.z=J):this.env.walkable(B,this.z)?(this.x=B,this.vz*=.5):this.env.walkable(this.x,J)?(this.z=J,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-b,this.z-M);this.speed=o>0?y/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,n){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,a=Math.min(1,this.speed/Y1),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),i=Math.sin(n*1.6)*.004*r,c=Math.cos(this.yaw),l=Math.sin(this.yaw);o.position.set(this.x+c*f,this.y+t+h+i-this.dip*r,this.z+l*f),o.rotation.order="YXZ";const u=jt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,u)}}function X1(e,o,s=!1){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);let h=0,f=0,i=0;for(let c=0;c<n;c++){const l=Math.random()*2-1;s?(h=.99765*h+l*.099,f=.963*f+l*.2965,i=.57*i+l*1.0526,a[c]=(h+f+i+l*.1848)*.18):a[c]=l}}return t}function K1(e,o,s){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);for(let h=0;h<n;h++){const f=h/e.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of s){const f=Math.floor((h+r*.0031)*e.sampleRate);f<n&&(a[f]+=.6*(1-h/o))}}return t}class Al{constructor(o){Re(this,"ctx",null);Re(this,"master");Re(this,"dry");Re(this,"wetIn");Re(this,"wetOut");Re(this,"passageSend");Re(this,"courtSend");Re(this,"noise");Re(this,"pink");Re(this,"cicadas",[]);Re(this,"pools");Re(this,"poolGain");Re(this,"poolPanner");Re(this,"outside");Re(this,"nextSong",0);Re(this,"nextVoice",0);Re(this,"birds");Re(this,"whistle");Re(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=X1(s,3),this.pink=X1(s,6,!0);const n=s.createBiquadFilter();n.type="highpass",n.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(n).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=K1(s,.75,[.009,.018,.027,.041,.055]);const a=s.createConvolver();a.buffer=K1(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=s,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,s,n,t=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=t,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=s,a.positionZ.value=n,a}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const f=o.createGain();f.gain.value=.009,h.connect(f).connect(a.gain),h.start(),t.connect(r).connect(a).connect(this.outside)}for(const[t,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const f=o.createGain();f.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/r;const c=o.createGain();c.gain.value=.022,i.connect(c).connect(f.gain);const l=o.createGain();l.gain.value=420,i.connect(l).connect(h.frequency),i.start(),this.loop(this.pink,a).connect(h).connect(f).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,n=[];for(const t of s)n.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&n.push(t);for(const t of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const f=o.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const i=o.createGain();i.gain.value=.5,f.connect(i).connect(h.gain),f.start();const c=o.createGain();c.gain.value=0;const l=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(a).connect(h).connect(c).connect(l),l.connect(this.dry),l.connect(this.wetIn),this.cicadas.push({g:c,p:l,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const n=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(l=>{const u=Math.hypot(o-l.x,s-l.z);return u>5&&u<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let i=n.currentTime+.04;const c=(l,u,m,p,v)=>{const b=n.createOscillator();b.setPeriodicWave(this.whistle);const M=l*(.9+Math.random()*.2);b.frequency.setValueAtTime(u*f,i),b.frequency.exponentialRampToValueAtTime(m*f,i+M*.32),b.frequency.exponentialRampToValueAtTime(p*f,i+M*.86),b.frequency.exponentialRampToValueAtTime(p*f*.92,i+M);const x=n.createGain();x.gain.setValueAtTime(0,i);const y=v*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(y,i+.012),x.gain.exponentialRampToValueAtTime(y*.65,i+M*.62),x.gain.linearRampToValueAtTime(0,i+M),b.connect(x).connect(h),b.start(i),b.stop(i+M),i+=M+.008+Math.random()*.014};if(!t)c(.19,1740,2310,2100,.021),c(.1,2040,1790,1590,.016),i+=.08+Math.random()*.12,c(.13,1470,1690,2590,.019),Math.random()<.7&&c(.15,2610,2490,1780,.014);else{c(.095,2980,3550,2460,.012),i+=.1;const l=3+Math.floor(Math.random()*4);for(let u=0;u<l;u++){const m=3420-u*95;c(.062,m,m*1.15,m*.75,.012-u*.001)}}this.nextSong=i+2.2+Math.random()*4.8}step(o,s,n){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,a=t.createBufferSource();a.buffer=this.noise;const h=t.createBiquadFilter(),f=t.createBiquadFilter(),i=t.createGain(),c=(n?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let l=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,l=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,l=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,l=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,l=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,l=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.32*c,r+.004),i.gain.exponentialRampToValueAtTime(.001,r+l),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(f).connect(i),i.connect(this.dry),i.connect(this.wetIn),a.start(r,Math.random()*2,l+.02),o==="pebble")for(let u=1;u<3;u++){const m=t.createBufferSource();m.buffer=this.noise;const p=t.createGain();p.gain.setValueAtTime(0,r+u*.025),p.gain.linearRampToValueAtTime(.12*c,r+u*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+u*.025+.04),m.connect(h),m.connect(p).connect(this.dry),m.start(r+u*.025,Math.random()*2,.05)}}update(o,s,n,t,r,a){if(!this.ctx)return;const h=this.ctx,f=h.listener,i=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,i,.05),f.positionY.setTargetAtTime(s,i,.05),f.positionZ.setTargetAtTime(n,i,.05),f.forwardX.setTargetAtTime(Math.sin(t),i,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(t),i,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,i,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),i,.3),this.cicadas.forEach((u,m)=>{const p=Math.max(0,Math.sin(a*(.09+m*.013)+m*2.1));u.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),i,.5)});let c=1/0,l;for(const u of this.pools){const m=Math.hypot(o-u.x,n-u.z);m<c&&(c=m,l=u)}l&&(this.poolPanner.positionX.value=l.x,this.poolPanner.positionZ.value=l.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-c/14),i,.4),this.outside.gain.setTargetAtTime(1-r*.59,i,.32),this.enabled&&i>=this.nextSong&&this.song(o,n)}}const Lr=x0([-100.46,74.56],[45.08,-26.42]),Tl=(e,o)=>X(Lr,e,o),Bl=(e,o)=>ft(Lr,e,o),Il={x0:-125,x1:-46,z0:38,z1:154};function Ks(e,o,s,n,t,r,a){const[h,f]=Tl(n,t);return{id:e,label:o,photo:"IMG_"+s,x:h,z:f,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Ka=[Ks("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ks("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ks("E2B","Eva · bench",2727,38.4,0,235,-20),Ks("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ks("E2D","Eva · paving",2732,18.8,0,218,-45),Ks("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Za,Z1]=Br.find(e=>e.id==="jorge").points,El=x0([Za[0],Za[1]],[Z1[0]-Za[0],Z1[1]-Za[1]]),Dl=(e,o)=>X(El,e,o),Gl={x0:-140,x1:-15,z0:100,z1:198};function Zs(e,o,s,n,t,r,a,h){const[f,i]=Dl(n,t);return{id:e,label:o,photo:"IMG_"+s,x:f,z:i,yaw:r,pitch:a,fov:62,note:h}}const Ja=[Zs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Zs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Zs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Zs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Zs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Zs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],_l=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),ql=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Cl={x0:-130,x1:49,z0:90,z1:245},Qa=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...ql,..._l],M0=e=>document.getElementById(e);function wa(e,o){M0("loader-bar").style.width=Math.round(e*100)+"%",M0("loader-text").textContent=o}function r1(e){const o=M0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",M0("loader").hidden=!0}const jl=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Wl(e,o){if(zo(vo[1],e,o)||zo(vo[2],e,o))return"Calle Elena · covered walkway";if(zo(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Bt.x0&&e<Bt.x1&&o>Bt.z0&&o<Bt.z1)return"North pool";let s="",n=9;for(const t of Fo){const r=As(t,e,o).d;r<n&&(n=r,s=t.name)}return s}async function Rl(){var We;const e=Xi(),o=Qa.find($=>{var oe;return $.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),s=Ka.find($=>{var oe;return $.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),n=Ja.find($=>{var oe;return $.id===((oe=e.cam)==null?void 0:oe.toUpperCase())}),t=s?Ka[0]:n?Ja[0]:o?Qa[0]:Xn[0];!s&&!o&&!n&&x2();{const $=new URLSearchParams(location.search);$.get("el")&&(sa.el=Number($.get("el"))),$.get("az")&&(sa.az=Number($.get("az")))}ma&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=M0("view"),a=new $1(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:ma&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=$1.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let h;try{h=new vc(r,()=>a.value)}catch($){r1("WebGL 2 is required. "+$.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){r1("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const f=h.renderer,i=new c1,c=new gi(62,16/9,.05,400);i.add(c),wa(.05,"Lighting the sky");const l=new zc(f);i.add(l.dome);const u=new wi(16777215,1);u.castShadow=!0,i.add(u,u.target),h.sun=u;const m=new xi(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),c.add(m,m.target);let p=t.shafts??1;h.viewEV=t.ev??0;let v=D1(a.value.time);const b=()=>{v=D1(a.value.time),u.color.copy(v.colour),u.intensity=Lt.uSunIntensity.value,h.sunColor.copy(v.colour).multiplyScalar(Lt.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*p,h.flare=a.value.time==="midday"?.5:1,b2(u,v.dir,Ns[a.value.quality].shadowSize,s?Il:n?Gl:o&&Cl),f.shadowMap.needsUpdate=!0,l.refreshEnvironment(i);const $=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),oe=Lt.uSunIntensity.value*Math.pow($,.6)*.42*(1+.9*Lt.uSkyWarm.value);Lt.uGroundBounce.value.setRGB(v.colour.r*.4*oe,v.colour.g*.26*oe,v.colour.b*.17*oe)},M=Ns[a.value.quality];h.setQuality(M);const x=()=>Math.min(window.devicePixelRatio||1,2),y=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[$,oe]=y();h.fit($,oe,e.w?1:x()),c.aspect=$/oe,c.fov=$<oe?78:62,c.updateProjectionMatrix()};S(),b(),wa(.15,s?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await jl();const k=s||n||o?null:y2().catch($=>(console.warn("Miguel banana unavailable",$),null)),A=s?(await kn(async()=>{const{buildEva:$}=await import("./index-veCGIyuE.js");return{buildEva:$}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(i):n?(await kn(async()=>{const{buildJorge:$}=await import("./index-Dj4CyTxg.js");return{buildJorge:$}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(i):o?await(await kn(async()=>{const{buildCoast:$}=await import("./index-CLopH85u.js");return{buildCoast:$}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(i):await zl(i,($,oe)=>wa(.15+.7*$,oe),M),P=await k;P&&((We=A.group.getObjectByName("W1"))==null||We.add(P)),h.setAirBoxes(A.airs),f.shadowMap.needsUpdate=!0;const z=new Pl({walkable:A.walkable,groundY:A.groundY});function D($=!1){var oe;(oe=A.sections)!=null&&oe.update(z.x,z.z,$)&&(f.shadowMap.needsUpdate=!0)}const B=new Al(A.emitters);B.setEnabled(a.value.sound);const J=s??n??o??Yi(e.cam),ne=($,oe=!0)=>{z.teleport($.x,$.z,$.yaw,$.pitch,$.y),D(!0);const xe=$.time??"golden";oe&&(h.viewEV=$.ev??0);const $e=$.sunEl??NaN,st=$.sunAz??NaN,Ee=oe?$.warm??0:Lt.uSkyWarm.value,et=!(Object.is(Ss.el,$e)&&Object.is(Ss.az,st))||Ee!==Lt.uSkyWarm.value;if(Lt.uSkyWarm.value=Ee,oe&&(p=$.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*p,Ss.el=$e,Ss.az=st),oe&&(!e.time&&a.value.time!==xe||et)){e.time||(a.value.time=xe),b();const Ge=document.getElementById("s-time");Ge&&(Ge.value=xe)}if(h.glareWorld=null,h.glareAmt=0,oe&&$.glare){z.apply(c,0,0),c.updateMatrixWorld();const Ye=new R($.glare[0]*2-1,$.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();h.glareWorld=c.position.clone().addScaledVector(Ye,11),h.glareAmt=$.glare[2]}const _e=M0("compare");_e.src="photos-ref/"+$.photo+".jpg"};ne(J??t,!!J),z.apply(c,0,0),wa(.92,"Compiling shaders"),await f.compileAsync(i,c),wa(1,"Ready"),M0("loader").hidden=!0;let O=e.autostart||!e.hud?"play":"title",fe=!!J&&(!e.hud||e.autostart)&&!e.hud;const me=new Set,ge={move:new H0,run:!1,crouch:!1,lookDX:0,lookDY:0};let N=!1,ie=!1;const pe={id:-1,x:0,y:0,cx:0,cy:0},qe={id:-1,x:0,y:0};let Oe=!1,At=0,Ze=0;const Ht=.0022,b0=M0("hud"),v0=M0("panel"),y0=M0("title"),q0=$=>{const oe=M0("toast");oe.textContent=$,oe.classList.add("show"),clearTimeout(q0.h),q0.h=window.setTimeout(()=>oe.classList.remove("show"),1800)},P0=$=>{O=$,y0.hidden=$!=="title",b0.hidden=$==="title"||!e.hud,v0.hidden=$!=="pause",$!=="play"&&document.pointerLockElement&&document.exitPointerLock()};P0(O);const W0=()=>{O==="play"&&a.value.sound&&B.start()};window.addEventListener("click",W0),window.addEventListener("pointerdown",W0),window.addEventListener("touchend",W0,{passive:!0});const m0=()=>{if(!(ma||!e.hud))try{const $=r.requestPointerLock();$&&typeof $.catch=="function"&&$.catch(()=>{})}catch{}};M0("explore").addEventListener("click",()=>{fe=!1,P0("play"),m0()});const ho=()=>P0("pause");M0("title-gear").addEventListener("click",ho),M0("btn-pause").addEventListener("click",ho),M0("panel-close").addEventListener("click",()=>P0(y0.hidden||O!=="title"?"play":"title")),M0("btn-resume").addEventListener("click",()=>{P0("play"),m0()}),M0("btn-restart").addEventListener("click",()=>{ne(t),P0("play"),m0(),q0(s?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&O==="play"&&!ma&&P0("pause")}),r.addEventListener("click",()=>{O==="play"&&!document.pointerLockElement&&m0()}),window.addEventListener("keydown",$=>{var oe,xe;$.repeat||W0(),me.add($.code),$.code==="Escape"&&(O==="pause"?(P0("play"),m0()):O==="play"&&P0("pause")),O==="play"&&($.code==="KeyF"&&!$.shiftKey&&(a.set("flashlight",!a.value.flashlight),q0(a.value.flashlight?"Torch on":"Torch off")),$.code==="KeyF"&&$.shiftKey&&((xe=(oe=document.documentElement).requestFullscreen)==null||xe.call(oe)),$.code==="KeyG"&&(a.set("bounce",!a.value.bounce),q0(a.value.bounce?"Bounced light on":"Bounced light off")),$.code==="KeyC"&&(N=!N),$.code==="KeyP"&&L0())}),window.addEventListener("keyup",$=>me.delete($.code)),window.addEventListener("blur",()=>me.clear()),document.addEventListener("mousemove",$=>{O==="play"&&(document.pointerLockElement===r?(ge.lookDX+=$.movementX*Ht,ge.lookDY+=$.movementY*Ht):Oe&&(ge.lookDX+=($.clientX-At)*Ht*1.4,ge.lookDY+=($.clientY-Ze)*Ht*1.4,At=$.clientX,Ze=$.clientY))}),r.addEventListener("mousedown",$=>{Oe=!0,At=$.clientX,Ze=$.clientY}),window.addEventListener("mouseup",()=>Oe=!1);const R0=M0("stick"),no=R0.querySelector("i");R0.addEventListener("touchstart",$=>{const oe=$.changedTouches[0],xe=R0.getBoundingClientRect();pe.id=oe.identifier,pe.cx=xe.left+xe.width/2,pe.cy=xe.top+xe.height/2,pe.x=(oe.clientX-pe.cx)/(xe.width/2),pe.y=(oe.clientY-pe.cy)/(xe.height/2),$.preventDefault()},{passive:!1});const To=$=>{for(const oe of Array.from($.changedTouches))if(oe.identifier===pe.id){const xe=R0.getBoundingClientRect();let $e=(oe.clientX-pe.cx)/(xe.width/2),st=(oe.clientY-pe.cy)/(xe.height/2);const Ee=Math.hypot($e,st);Ee>1&&($e/=Ee,st/=Ee),pe.x=$e,pe.y=st,no.style.transform="translate("+$e*34+"px,"+st*34+"px)"}else oe.identifier===qe.id&&(ge.lookDX+=(oe.clientX-qe.x)*.0048,ge.lookDY+=(oe.clientY-qe.y)*.0048,qe.x=oe.clientX,qe.y=oe.clientY);$.preventDefault()},O0=$=>{for(const oe of Array.from($.changedTouches))oe.identifier===pe.id&&(pe.id=-1,pe.x=pe.y=0,no.style.transform=""),oe.identifier===qe.id&&(qe.id=-1)};r.addEventListener("touchstart",$=>{if(O!=="play")return;const oe=$.changedTouches[0];qe.id<0&&(qe.id=oe.identifier,qe.x=oe.clientX,qe.y=oe.clientY),$.preventDefault()},{passive:!1}),window.addEventListener("touchmove",To,{passive:!1}),window.addEventListener("touchend",O0),window.addEventListener("touchcancel",O0),M0("btn-crouch").addEventListener("click",()=>N=!N),M0("btn-run").addEventListener("click",()=>{ie=!ie,M0("btn-run").classList.toggle("on",ie)}),M0("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const pt=[["exposure",$=>($>=0?"+":"")+$.toFixed(1)+" EV"],["bodycam",$=>Math.round($*100)+"%"],["motion",$=>Math.round($*100)+"%"],["sharpness",$=>Math.round($*100)+"%"]];for(const[$,oe]of pt){const xe=M0("s-"+$),$e=M0("o-"+$);xe.value=String(a.value[$]),$e.textContent=oe(Number(xe.value)),xe.addEventListener("input",()=>{a.set($,Number(xe.value)),$e.textContent=oe(Number(xe.value))})}const Xt=M0("s-quality"),g0=()=>Xt.querySelectorAll("button").forEach($=>$.classList.toggle("on",$.dataset.q===a.value.quality));g0(),Xt.querySelectorAll("button").forEach($=>$.addEventListener("click",()=>{const oe=$.dataset.q;a.set("quality",oe),h.setQuality(Ns[oe]),S(),b(),g0(),q0(Ns[oe].label)}));const Z0=M0("s-time");Z0.value=a.value.time,Z0.addEventListener("change",()=>{a.set("time",Z0.value),b()});const Kt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[$,oe]of Kt){const xe=M0($);xe.checked=!!a.value[oe],xe.addEventListener("change",()=>a.set(oe,xe.checked))}a.on(($,oe)=>{for(const[xe,$e]of Kt)$e===oe&&(M0(xe).checked=!!$[$e]);oe==="sound"&&(B.setEnabled($.sound),$.sound&&B.start())});const Y0=M0("photo-views");for(const $ of[...Xn,...Qa,...Ja,...Ka]){const oe=document.createElement("button");oe.innerHTML="<b>"+$.id+"</b>"+$.label,oe.title=$.note+" ("+$.photo+")",oe.addEventListener("click",()=>{if(Ka.includes($)!==!!s||Qa.includes($)!==!!o||Ja.includes($)!==!!n){const xe=new URL(location.href);xe.searchParams.set("cam",$.id),location.assign(xe);return}ne($),P0("play"),m0()}),Y0.appendChild(oe)}const A0=M0("t-compare");A0.addEventListener("change",()=>M0("compare").hidden=!A0.checked);const L0=()=>{h.render(i,c,{time:performance.now()/1e3,dt:1/60});const $=r.toDataURL("image/jpeg",.92),oe=document.createElement("a"),xe=new Date,$e=st=>String(st).padStart(2,"0");oe.download="villacana-"+xe.getFullYear()+"-"+$e(xe.getMonth()+1)+"-"+$e(xe.getDate())+"T"+$e(xe.getHours())+"-"+$e(xe.getMinutes())+"-"+$e(xe.getSeconds())+".jpg",oe.href=$,oe.click(),q0("Still saved")};M0("btn-save").addEventListener("click",L0),window.addEventListener("resize",S);let ro=performance.now(),Jt=0,F=0,te=0,de=0,we="",Te=0;const ve={camera:c,pipeline:h,scene:i,store:a,world:A,player:z,frames:0,fps:0,openPanel:ho,goHero:ne};window.__pilot=ve;const ke=$=>{const oe=Math.min(.1,($-ro)/1e3);ro=$;const xe=$/1e3;Lt.uTime.value=xe;const $e=a.value;if(Lt.uBounce.value+=(($e.bounce?1:0)-Lt.uBounce.value)*Math.min(1,oe*6),m.intensity=$e.flashlight?14:0,O==="play"&&!fe){const st=Ee=>me.has(Ee)?1:0;ge.move.set(st("KeyD")-st("KeyA")+pe.x,st("KeyW")+st("ArrowUp")-st("KeyS")-st("ArrowDown")-pe.y),ge.lookDX+=(st("ArrowRight")-st("ArrowLeft"))*oe*1.8,ge.run=me.has("ShiftLeft")||me.has("ShiftRight")||ie||Math.hypot(pe.x,pe.y)>.95,ge.crouch=N,z.update(oe,ge,$e.motion)}else O==="title"&&(ge.lookDX=Math.sin(xe*.15)*6e-4,ge.lookDY=0,ge.move.set(0,0),z.update(oe,ge,$e.motion));if(ge.lookDX=0,ge.lookDY=0,z.apply(c,fe?0:$e.motion,xe),D(),l.follow(c),B.update(c.position.x,c.position.y,c.position.z,z.yaw,A.coverAt(z.x,z.z),xe),O==="play"&&e.hud){const st=s?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":Wl(z.x,z.z);st!==we&&(we=st,Te=xe,M0("place").textContent=st),M0("place").style.opacity=xe-Te<3.5?"1":"0"}A.motes.group.visible=$e.shafts,A.motes.bind(u,h.height/(2*Math.tan(c.fov*Math.PI/360))),h.render(i,c,{time:xe,dt:oe}),Jt++,de++,te+=oe,te>1&&(F=de/te,de=0,te=0),ve.frames=Jt,ve.fps=Math.round(F),requestAnimationFrame(ke)};z.onStep=$=>B.step(A.surfaceAt(z.x,z.z),$,ge.crouch),requestAnimationFrame(ke)}Rl().catch(e=>r1(String(e&&e.message?e.message:e)));export{Vt as M,Lr as a,Ml as b,El as c,Dl as d,ur as e,ml as f,ul as g,hs as h,bi as i,Bl as l,Ae as m,m1 as p,_0 as r,ft as t,lo as x};
