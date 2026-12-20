const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DPkLgpRi.js","./asset-C24PSY2I.js","./RoundedBoxGeometry-CUSuX3OL.js","./skeleton-DFbt8Vyp.js","./materials-1d1SueFm.js","./materials-C4BcBUyh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-vkQy3QcV.js","./junction_lawns-CobQDYWF.js","./index-COAT9O8k.js","./jorge-lane-FWcXcuFV.js","./pool-levels-DMEgtM-U.js","./index-atOQZINC.js","./smooth-path-pSrUfgm9.js","./paseo-details-B1lTSZtd.js","./catalog-BgJRJ1Dl.js"])))=>i.map(i=>d[i]);
var qr=Object.defineProperty;var Cr=(e,o,s)=>o in e?qr(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Ie=(e,o,s)=>Cr(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as O1,a as n0,g as tn,l as _r,c as Ss,m as Ks,d as $o,e as m1,n as oo,w as fo,f as mn,h as I0,G as jr,i as Fa,j as An,k as os,o as v1,s as Wr,_ as ya}from"./middle_pool-vkQy3QcV.js";import{V as xo,C as He,b as R,D as Rr,R as n1,H as fa,B as Wo,F as G0,O as Lr,S as a1,M as Lt,c as r1,W as Y1,L as Tn,d as O0,e as $0,U as Na,A as Fr,f as Nr,g as Vr,N as Ur,h as $r,P as Br,i as Hr,j as Or,I as Ro,k as Yr,l as Xr,m as Zr,n as Kr,o as da,p as X1,q as Z1,r as Jr,s as Qr,t as No,G as Io,u as ua,v as g1,a as ei,w as Vs,x as i1,Q as xs,y as jt,z as gs,E as ti,J as oi,K as si,T as c1,X as zo,Y as Gs,Z as K1,_ as Va,$ as Jn,a0 as qo,a1 as Do,a2 as ni,a3 as ai,a4 as ri,a5 as En,a6 as bs,a7 as J1,a8 as ii,a9 as ci,aa as li,ab as hi,ac as fi,ad as di,ae as ui}from"./asset-C24PSY2I.js";import{c as eo,a as pa,d as w1,b as Ma,e as ns,l as x1,f as Qn}from"./junction_lawns-CobQDYWF.js";function ea(e){let o=0;for(let s=0;s<e.length;s++){const a=e[s],t=e[(s+1)%e.length];o+=a[0]*t[1]-t[0]*a[1]}return o/2}function as(e,o,s){let a=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const n=s[t][0],h=s[t][1],f=s[r][0],c=s[r][1];h>o!=c>o&&e<(f-n)*(o-h)/(c-h)+n&&(a=!a)}return a}function Q1(e,o,s,a,t,r){const n=t-s,h=r-a,f=n*n+h*h;let c=f>0?((e-s)*n+(o-a)*h)/f:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(e-(s+c*n),o-(a+c*h))}function pi(e,o,s){let a=1/0;for(let t=0;t+1<s.length;t++)a=Math.min(a,Q1(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return a}function mi(e){let o=1/0,s=1/0,a=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),a=Math.max(a,r[0]),t=Math.max(t,r[1]);return[o,s,a,t]}function w0(e,o){const s=Math.hypot(o[0],o[1]),a=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:a,az:t,cx:-t,cz:a}}function tt(e,o,s){const a=o-e.ox,t=s-e.oz;return[a*e.ax+t*e.az,a*e.cx+t*e.cz]}function H(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Gn=(e,o,s)=>Math.max(o,Math.min(s,e)),So={axis:O1.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},f0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:n0.end,stoneFrom:n0.across[0]}},b1={along:8*f0.ramp.pitch-f0.gate,across:2*f0.ramp.pitch-(f0.ramp.crossPhase+1.5*f0.ramp.pitch)},We=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:y1,apron:za,lane:ka}=So,er=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${y1.along.map(We)}));
  vec2 d = p - vec2(${y1.origin.map(We)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${We(So.crossing)};
  pitch = apron ? ${We(za.pitch)} : ${We(ka.pitch)};
  edge = (apron ? ${We(za.edge)} : ${We(ka.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${We(So.slot)} : ${We(So.crossing)}),
              w.y + (apron ? ${We(za.crossPhase)} : ${We(ka.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${We(So.slot)}) < ${We(So.slotHalfBand)}
      || abs(w.x-${We(So.crossing)}) < ${We(So.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:M1,ramp:vi,porch:z1}=f0,gi=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${We(M1.phase)},0.);
  vec2 landing = (p + vec2(${We(b1.along)},${We(b1.across)}))
                  * (${We(M1.pitch)}/${We(vi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${We(z1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${We(z1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,wi=`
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
`,Ws=w0(So.axis.origin,So.axis.along),Yo=(e,o)=>tt(Ws,e,o),bo=(e,o)=>H(Ws,e,o),tr=30,xi=w0(eo.foot,[eo.toward[0]-eo.foot[0],eo.toward[1]-eo.foot[1]]),l1=e=>H(xi,tr,-e),ma=Yo(...l1(0))[0],on=[[2,.85],[6.4,.95],[So.slot,.57],[So.crossing,.57],[ma,.6]];function Js(e){for(let o=1;o<on.length;o++){const[s,a]=on[o-1],[t,r]=on[o];if(e<=t)return a+(r-a)*Math.max(0,(e-s)/(t-s))}return .6}function bi(e,o){const[s,a]=Yo(e,o);return s>=2&&s<ma&&Math.abs(a)<1.15?Js(s):void 0}function yi(e,o){const[s,a]=Yo(e,o);return s>=2.2&&s<ma+.35&&Math.abs(a)<(s<=11.45?.78:.69)}function Ua(e,o){const[s,a]=Yo(e,o);return s<25.6&&Math.abs(a)<2.3}function Mi(e,o){const[s,a]=Yo(e,o);return s>14&&s<25.7&&a>0&&a<2.25}function zi(e,o){const[s,a]=Yo(e,o);return a>0&&a<1.25&&(Math.abs(s-17.48)<.93&&a>.67||Math.abs(s-22.83)<.86&&a>.54)}function uo(e){const o=e.map(s=>s.length);return()=>e.forEach((s,a)=>{s.length=o[a]})}const ys={x:-170.47,z:63.99,turn:-45,soil:.6},zn=93.6,vn=zn-pa.end,s0=-.27,gn=-pa.across[0],qs=pa.risers.map(e=>zn-e),Qs=71.7,va=123;function Xs(e,o){return o<gn?s0*qs.filter(s=>e>s).length/qs.length:s0*Gn((e-vn)/pa.end,0,1)}function ki(e,o){const[s,a]=Yo(e,o);if(s>=Qs&&s<=va&&Math.abs(a)<=.95)return Xs(s,a);if(s>=94.6&&s<=96.6&&a>=-2&&a<-.95)return s0}function Si(e,o){const[s,a]=Yo(e,o);return s>=64&&s<va-.35&&Math.abs(a)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&a>-1.76&&a<0}function Sa(e,o){const[s,a]=bo(e,o);return{x:s,z:a}}const Pi=[[26,-.45,1.5],[29.7,-.45,1.5]],us=w0(tn.center,tn.forward),rs=(e,o)=>H(us,e,o),or=(e,o)=>tt(us,e,o),{beds:Ai,openings:Ti,doorway:Pa,paving:$a}=_r,Ba=[...$a.sections,...Pi],sn=Ba.slice(1).flatMap(([e,o,s],a)=>{const[t,r,n]=Ba[a];return t<e?[{a:t,b:e,l:r,r:o,t:n,s}]:[]});function k1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,a]=or(e,o),t=.23;if(s<-7.6||s>Ba.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(a)<tn.opening/2-t;const r=sn.find(h=>s<=h.b),n=(s-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+t&&a<r.t+(r.s-r.t)*n-t}const sr=Ti.map(e=>{const[o,s]=e.facade,a=s[0]-o[0],t=s[1]-o[1],r=w0(o,[a,t]);return{...e,frame:r,mid:Math.hypot(a,t)*e.at}}),X0=w0([...f0.origin],[...f0.along]),H0=f0.end,wn=[0,10,18,20.78,22.212226,23.61,29.5,H0],Ao=e=>-.88552083*Math.max(0,(e-29.5)/(H0-29.5)),Jo=(e,o=0)=>H(X0,e,o+Ao(e)),Aa=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(f0.gate-f0.ramp.end)/13.2];function P0(e){const o=Math.max(1,wn.findIndex(s=>s>=e));return Aa[o-1]+(Aa[o]-Aa[o-1])*(e-wn[o-1])/(wn[o]-wn[o-1])}function ga(e,o){const[s,a]=tt(X0,e,o);return[s,a-Ao(s)]}function Ei(e,o){const[s,a]=ga(e,o);if(Math.abs(s-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(s>=-1e-7&&s<=H0&&Math.abs(a)<=1)return P0(s)}function Ii(e,o){const[s,a]=ga(e,o);if(!(s<-.5||s>H0||Math.abs(a)>1.5))return Math.abs(s-22.212226)<.77&&a<-.74?!0:s>=-1e-7&&Math.abs(a)<(s>H0-.45?.61:.77)}const Di=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,a])=>[[e,s],[o,s],[o,a],[e,a]].map(([t,r])=>H(X0,t,r)));function Gi(e,o){const[s,a]=tt(X0,e,o);return s>11&&s<34.6&&a>-4.2&&a<5.4}const qi=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,a,t])=>{const[r,n]=Jo(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:n,yaw:Number(s),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ci=[{s:11.45,c:-2.34,y:2.29,nx:-X0.ax,nz:-X0.az},{s:26.68,c:1.04,y:2.03,nx:-X0.cx,nz:-X0.cz}].map(({s:e,c:o,y:s,nx:a,nz:t})=>{const[r,n]=H(X0,e,o);return{x:r,y:s,z:n,nx:a,nz:t,w:.69,text:"CALLE EVA"}}),xn={x0:-186,x1:-117,z0:10,z1:126},_i={x0:-250,x1:-100,z0:-20,z1:140},ji=36.4552,Wi=-5.05,[Ri,Li]=rs(-1.45,0),[Fi,Ni]=rs(12,.14),Ha=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...qi,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Sa(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Sa(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Sa(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Ri,z:Li,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Fi,z:Ni,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Vi(e){if(!e)return null;const o=e.toUpperCase();return Ha.find(s=>s.id===o)??null}const Rs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Rn={grain:.019,halo:.032,fringe:0,distort:.103},S1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ui(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),a=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Rs?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const fn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Ln(){const e=new Rr(new Uint16Array(4),1,1,1);return e.format=n1,e.type=fa,e.needsUpdate=!0,e}const Dt={uTime:{value:0},uSunDir:{value:new R(0,1,0)},uSunColor:{value:new He(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new He(.8,.6,.4)},uSkyZenith:{value:new He(.1,.2,.4)},uSkyMid:{value:new He(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new He(1,.5,.2)},uSkyGround:{value:new He(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Ln()},uProbeB:{value:Ln()},uProbeC:{value:Ln()},uProbeD:{value:Ln()},uProbeOrigin:{value:new R(0,0,0)},uProbeSize:{value:new R(1,1,1)},uProbeOn:{value:0},uPcss:{value:new xo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new xo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new xo(0,0,-100,1))},uGroundBounce:{value:new He(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new xo(0,0,0,0))},uSkyWarm:{value:0}},h1=new Wo;h1.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));h1.setAttribute("uv",new G0([0,0,2,0,0,2],2));const $i="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",qn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Bi=new Lr(-1,1,1,-1,0,1),nr=new a1,f1=new Lt(h1,void 0);f1.frustumCulled=!1;nr.add(f1);function Bo(e,o,s={}){return new r1({vertexShader:$i,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ho(e,o,s){f1.material=o,e.setRenderTarget(s),e.render(nr,Bi)}function Qo(e,o,s={}){return new Y1(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:fa,format:n1,minFilter:Tn,magFilter:Tn,depthBuffer:!1,generateMipmaps:!1,...s})}const Hi=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${qn}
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
}`,Oi=`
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
}`;class Yi{constructor(o,s){Ie(this,"rt");Ie(this,"tmp");Ie(this,"gtao");Ie(this,"blur");Ie(this,"frame",0);this.rt=Qo(o,s,{type:Na}),this.tmp=Qo(o,s,{type:Na}),this.gtao=Bo(Hi,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new $0},uProj:{value:new $0},uRes:{value:new O0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Bo(Oi,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new O0(1/o,1/s)},uProjInv:{value:new $0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,a,t){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,Ho(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(s.projectionMatrixInverse),Ho(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Xi=`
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
}`,Zi=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ki{constructor(o,s){Ie(this,"down",[]);Ie(this,"up",[]);Ie(this,"downMat");Ie(this,"upMat");Ie(this,"levels",5);this.downMat=Bo(Xi,{tSrc:{value:null},uTexel:{value:new O0},uClamp:{value:40}}),this.upMat=Bo(Zi,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new O0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const t=Math.pow(2,a+1);this.down.push(Qo(o/t,s/t)),this.up.push(Qo(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,a,t){let r=s,n=a,h=t;for(let l=0;l<this.levels;l++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/h),Ho(o,this.downMat,this.down[l]),r=this.down[l].texture,n=this.down[l].width,h=this.down[l].height;let f=this.down[this.levels-1].texture,c=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let l=this.levels-1;l>=0;l--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[l].texture,this.upMat.uniforms.uTexel.value.set(1/c,1/i),this.upMat.uniforms.uMix.value=l===this.levels-1?0:.85,Ho(o,this.upMat,this.up[l]),f=this.up[l].texture,c=this.up[l].width,i=this.up[l].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Ji=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${qn}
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
}`,Qi=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${qn}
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
}`,ec=`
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
}`;class tc{constructor(o,s){Ie(this,"merged");Ie(this,"ldr");Ie(this,"fxaa");Ie(this,"merge");Ie(this,"comp");this.merged=Qo(o,s,{generateMipmaps:!0,minFilter:Nr}),this.ldr=Qo(o,s,{type:Na}),this.fxaa=Bo(ec,{tSrc:{value:null},uRes:{value:new O0(o,s)}}),this.merge=Bo(Ji,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new $0},uShaftRes:{value:new O0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new xo(0,0,0,0)},uGRes:{value:new O0(o,s)}}),this.comp=Bo(Qi,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new O0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Rn.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Rn.halo},uFringe:{value:Rn.fringe},uDistort:{value:Rn.distort},uAutoExp:{value:1},uSunUV:{value:new R},uSunCol:{value:new He},uFlare:{value:1},uGlare:{value:new R},uWarm:Dt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,a,t){this.merge.uniforms.uHazeCol.value.set(o,s,a,t)}mergeInputs(o,s,a,t,r,n,h,f,c,i=!1){const l=this.merge.uniforms;l.tDepth.value=h??null,l.uLocalDaylight.value=!!(i&&h&&(f!=null&&f.isPerspectiveCamera)&&!(f instanceof Fr)&&!o.xr.isPresenting),f&&l.uLocalDaylight.value&&l.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(f.matrixWorld).multiply(f.projectionMatrixInverse),f&&(l.uNear.value=f.near,l.uFar.value=f.far),c&&l.uShaftRes.value.copy(c),l.tColor.value=s,l.tG.value=a,l.tAO.value=t,l.tShaft.value=r,l.tSSR.value=n,l.uAO.value=t?1:0,l.uShaft.value=r?1:0,l.uSSR.value=n?1:0,Ho(o,this.merge,this.merged)}finish(o,s,a,t,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=s,n.tBloom.value=a,n.tExp.value=t,n.tG.value=r.gbuf,n.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,Ho(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ho(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const oc=`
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
}`;class sc{constructor(){Ie(this,"a",Qo(1,1));Ie(this,"b",Qo(1,1));Ie(this,"mat");Ie(this,"first",1);this.mat=Bo(oc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new O0(1,1)}})}get texture(){return this.a.texture}render(o,s,a,t,r,n){const h=this.mat.uniforms;h.tColor.value=s,h.tG.value=n,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(r,.1),h.uFirst.value=this.first,h.uSize.value.set(a,t),this.first=0,Ho(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const N0={segments:24,rectangles:8,mats:4,air:4};function nn(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function $s(e){return{value:Array.from({length:e},()=>new xo(0,0,0,0))}}function Fn(e,o){const s=new Map;for(const a of e){if(!a.id||s.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);s.set(a.id,a)}return s}function nc(e){const o=Fn(e,"section"),s=new Map;let a=0,t=0,r=0;for(const M of o.values()){s.set(M.id,Fn(M.lanes,M.id+" lane")),Fn(M.rectangles,M.id+" rectangle"),Fn(M.mats,M.id+" mat");for(const w of M.lanes){if(w.pts.length<2)throw Error(`Empty lane ${M.id}/${w.id}`);a+=w.pts.length-1}t+=M.rectangles.length,r+=M.mats.length}nn("lane segments",a,N0.segments),nn("rectangles",t,N0.rectangles),nn("mats",r,N0.mats);const n=$s(N0.segments),h=$s(N0.segments),f=$s(N0.rectangles),c=$s(N0.rectangles),i=$s(N0.rectangles),l=$s(N0.mats),d={value:new xo(0,0,0,0)};let m=0,p=0,v=0;for(const M of o.values()){const w=s.get(M.id);for(const y of[...w.keys()].sort()){const S=w.get(y);let k=0;for(let A=1;A<S.pts.length;A++){const[P,z]=S.pts[A-1],[I,C]=S.pts[A],se=Math.hypot(I-P,C-z);if(!(se>0&&Number.isFinite(se)&&S.hw>0))throw Error(`Invalid segment ${M.id}/${y}/${A-1}`);n.value[m].set(P,z,I,C),h.value[m++].set(S.hw,S.front,k,S.kind),k+=se}}for(const y of M.rectangles)f.value[p].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),c.value[p].set(y.a0,y.a1,y.c0,y.c1),i.value[p++].set(y.kind,y.y,0,0);for(const y of M.mats)l.value[v].set(y.x,y.z,y.along,y.angle),d.value.setComponent(v++,y.across)}function b(M,w,y){var k,A;const S=(A=(k=s.get(M))==null?void 0:k.get(w))==null?void 0:A.pts;if(!(S!=null&&S[y])||!S[y+1])throw Error(`Missing paving axis ${M}/${w}/${y}`);return{value:new xo(...S[y],...S[y+1])}}return{segment:b,uniforms:{uLaneA:n,uLaneB:h,uRectA:f,uRectB:c,uRectC:i,uMatA:l,uMatAcross:d}}}const ac=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${N0.air}]; uniform vec4 uAirB[${N0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${qn}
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
  for (int i = 0; i < ${N0.air}; i++) {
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
  for (int i = 0; i < ${N0.air}; i++) {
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
}`;class rc{constructor(o,s,a,t){Ie(this,"rt");Ie(this,"mat");Ie(this,"frame",0);Ie(this,"invVP",new $0);nn("shaft air boxes",t.length,N0.air),this.rt=Qo(o,s);const r=Array.from({length:N0.air},()=>new xo),n=Array.from({length:N0.air},()=>new xo);t.forEach((h,f)=>{r[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),n[f].set(h.ax,h.az,h.density,h.height)}),this.mat=Bo(ac,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new $0},uCam:{value:new R},uSunDir:{value:new R},uSunColor:{value:new He},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r,n){const h=t.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),f.tDepth.value=a,f.tShadow.value=h.texture,f.uShadowMat.value.copy(t.shadow.matrix),f.uCam.value.copy(s.position),f.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),f.uSunColor.value.copy(r),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=s.near,f.uFar.value=s.far,f.uGain.value=n,f.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,Ho(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ic=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${qn}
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
}`;class cc{constructor(o,s,a){Ie(this,"rt");Ie(this,"mat");Ie(this,"frame",0);this.rt=Qo(o,s),this.mat=Bo(ic,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new $0},uProjInv:{value:new $0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=t,n.tG.value=r,n.uProj.value.copy(s.projectionMatrix),n.uProjInv.value.copy(s.projectionMatrixInverse),n.uFrame.value=this.frame++%16,Ho(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const lc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class hc{constructor(o,s){Ie(this,"renderer");Ie(this,"sceneRT");Ie(this,"width",2);Ie(this,"height",2);Ie(this,"preset",Rs.balanced);Ie(this,"caps");Ie(this,"ao",null);Ie(this,"shafts",null);Ie(this,"ssr",null);Ie(this,"bloom");Ie(this,"exposure",new sc);Ie(this,"comp");Ie(this,"debugMat",Bo(lc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ie(this,"airs",[]);Ie(this,"sun",null);Ie(this,"sunColor",new He(1,1,1));Ie(this,"shaftGain",1);Ie(this,"flare",1);Ie(this,"glareWorld",null);Ie(this,"glareAmt",0);Ie(this,"glareV",new R);Ie(this,"hazeDensity",.03);Ie(this,"hazeScale",1.1);Ie(this,"preRender",[]);Ie(this,"debug",null);Ie(this,"fixedExposure",null);Ie(this,"viewEV",0);Ie(this,"sunUV",new R);Ie(this,"sunTmp",new R);Ie(this,"camera",null);Ie(this,"shaftResV",new O0(1,1));this.settings=s;const a=new Vr({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=Ur,a.outputColorSpace=$r,a.shadowMap.enabled=!0,a.shadowMap.type=Br,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const t=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Dt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,a,t=1){let r=o*a,n=s*a;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(r*n)))*t;r=Math.max(2,Math.round(r*f)),n=Math.max(2,Math.round(n*f)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var c,i,l,d;const o=this.width,s=this.height,a=this.preset,t=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=t,(c=this.sceneRT)==null||c.dispose();const r=new Hr(o,s);r.type=Or,this.sceneRT=new Y1(o,s,{type:fa,format:n1,count:2,samples:t,minFilter:Tn,magFilter:Tn,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=m=>[Math.max(2,Math.round(o*m)),Math.max(2,Math.round(s*m))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[m,p]=n(a.gtao==="half"?.5:1);this.ao=new Yi(m,p)}(l=this.shafts)==null||l.dispose();const[h,f]=n(a.rayScale);if(this.shafts=new rc(h,f,a.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,a.ssr!=="off"){const[m,p]=n(a.ssr==="half"?.5:1);this.ssr=new cc(m,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new Ki(o,s),this.comp?this.comp.resize(o,s):this.comp=new tc(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,a){const t=this.renderer,r=this.settings();for(const d of this.preRender)d(t,o,s);this.camera=s,Dt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const n=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(t,s,n,f),c=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let l=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,h,n,f),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,h,f,c,i,l,n,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,a,r),t.setRenderTarget(null)}finishFrom(o,s,a){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,Ho(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new R(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),h=new R(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(h)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(a),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:s.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const a=this.renderer,t=this.settings();for(const l of this.preRender)l(a,o,s);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,s);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&t.ao&&(this.ao.render(a,s,r,h),f=this.ao.rt.texture);let c=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(a,s,r,this.sun,this.sunColor,this.shaftGain)&&(c=this.shafts.rt.texture);let i=null;return this.ssr&&t.reflections&&(this.ssr.render(a,s,n,r,h),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,h,f,c,i,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const Ko=Math.PI/180;function fc(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,n=(357.528+.9856003*t)%360*Ko,h=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*Ko,f=(23.439-4e-7*t)*Ko,c=Math.asin(Math.sin(f)*Math.sin(h)),i=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),d=((280.46061837+360.98564736629*t)%360+s)*Ko-i,m=o*Ko,p=Math.sin(m)*Math.sin(c)+Math.cos(m)*Math.cos(c)*Math.cos(d),v=Math.asin(p),b=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(m)-Math.tan(c)*Math.cos(m))+Math.PI;return{elevation:v/Ko,azimuth:(b/Ko%360+360)%360}}function dc(e){const o=e.elevation*Ko,s=e.azimuth*Ko;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function uc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*Ko)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(n=>Math.exp(-n*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const pc={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},en={el:NaN,az:NaN},Ms={el:NaN,az:NaN};function P1(e){const o=pc[e],s=fc(new Date(o.when),ji,Wi);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(Ms.el)&&Number.isFinite(Ms.az)&&(s.elevation=Ms.el,s.azimuth=Ms.az),Number.isFinite(en.el)&&(s.elevation=en.el),Number.isFinite(en.az)&&(s.azimuth=en.az);const a=dc(s),t=new R(a[0],a[1],a[2]).normalize(),r=uc(e==="golden"?Math.min(s.elevation,Dt.uSkyWarm.value>0?5.5:8.5):s.elevation),n=new He(r[0],r[1],r[2]);return Dt.uSunDir.value.copy(t),Dt.uSunColor.value.copy(n),Dt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Dt.uSkyHorizon.value.setRGB(...o.horizon),Dt.uSkyMid.value.setRGB(...o.mid),Dt.uSkyZenith.value.setRGB(...o.zenith),Dt.uSkyGlow.value.setRGB(...o.glow),Dt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:n}}const mc=`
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
}`,vc=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,A1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${mc}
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
}`;function T1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const a=e?A1:A1.replace("layout(location = 1) out highp vec4 gNormal;","");return new r1({vertexShader:vc,fragmentShader:a,defines:s,uniforms:{uSunDir:Dt.uSunDir,uSunColor:Dt.uSunColor,uSkyHorizon:Dt.uSkyHorizon,uSkyMid:Dt.uSkyMid,uSkyGain:e?Dt.uSkyGain:{value:1},uExpTex:Dt.uExpTex,uSkyZenith:Dt.uSkyZenith,uSkyGlow:Dt.uSkyGlow,uSkyGround:Dt.uSkyGround,uSkyWarm:Dt.uSkyWarm,uDisc:{value:60}},side:Kr,depthWrite:!1,depthTest:!1,toneMapped:!1})}class gc{constructor(o){Ie(this,"dome");Ie(this,"cubeRT");Ie(this,"cubeCam");Ie(this,"capScene",new a1);Ie(this,"pmrem");Ie(this,"envRT",null);this.renderer=o;const s=new Ro(1,3);this.dome=new Lt(s,T1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Lt(s,T1(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Yr(128,{type:fa,generateMipmaps:!1}),this.cubeCam=new Xr(.1,10,this.cubeRT),this.pmrem=new Zr(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Wt{constructor(){Ie(this,"pos",[]);Ie(this,"nor",[]);Ie(this,"uv",[]);Ie(this,"idx",[]);Ie(this,"seeds",[]);Ie(this,"seed",0);Ie(this,"extra",{});Ie(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,a,t,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(a,t),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],c=r&&r[h]?r[h]:new Array(f).fill(0);for(let i=0;i<f;i++)this.extra[h].push(c[i])}return n}tri(o,s,a){this.idx.push(o,s,a)}quad(o,s,a,t,r=0,n=0,h){const f=E1(o,s,t),c=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),i=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),l=this.vertex(o,f,r,n,h),d=this.vertex(s,f,r+c,n,h),m=this.vertex(a,f,r+c,n+i,h),p=this.vertex(t,f,r,n+i,h);this.tri(l,d,m),this.tri(l,m,p)}quadUV(o,s,a,t,r,n,h,f){const c=E1(o,s,t),i=this.vertex(o,c,r[0],r[1]),l=this.vertex(s,c,n[0],n[1]),d=this.vertex(a,c,h[0],h[1]),m=this.vertex(t,c,f[0],f[1]);this.tri(i,l,d),this.tri(i,d,m)}box(o,s,a,t,r,n){this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],o,s),this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],-t,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],n,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],-a,s),this.quad([o,r,n],[t,r,n],[t,r,a],[o,r,a],o,-n),this.quad([o,s,a],[t,s,a],[t,s,n],[o,s,n],o,a)}obox(o,s,a,t,r,n,h,f){const c=-t,i=a,l=r/2,d=n/2,m=(y,S)=>[o+a*y+c*S,s+t*y+i*S],p=m(-l,-d),v=m(l,-d),b=m(l,d),M=m(-l,d),w=(y,S)=>this.quad([y[0],h,y[1]],[S[0],h,S[1]],[S[0],f,S[1]],[y[0],f,y[1]],0,h);w(v,p),w(b,v),w(M,b),w(p,M),this.quad([p[0],f,p[1]],[M[0],f,M[1]],[b[0],f,b[1]],[v[0],f,v[1]],0,0)}horizontal(o,s,a=!0,t,r=[]){const n=[...o];for(const d of r)n.push(...d);const h=o.map(d=>new O0(d[0],d[1])),f=r.map(d=>d.map(m=>new O0(m[0],m[1]))),c=da.triangulateShape(h,f),i=a?[0,1,0]:[0,-1,0],l=this.vertexCount;for(const d of n){const m=t?t(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],s,d[1]],i,m[0],m[1])}for(const d of c){const m=n[d[0]],p=n[d[1]],v=n[d[2]];(p[0]-m[0])*(v[1]-m[1])-(p[1]-m[1])*(v[0]-m[0])<0===a?this.tri(l+d[0],l+d[1],l+d[2]):this.tri(l+d[0],l+d[2],l+d[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+s)}build(){const o=new Wo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new G0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new X1(this.idx,1):new Z1(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function E1(e,o,s){const a=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],n=s[0]-e[0],h=s[1]-e[1],f=s[2]-e[2];let c=t*f-r*h,i=r*n-a*f,l=a*h-t*n;const d=Math.hypot(c,i,l)||1;return c/=d,i/=d,l/=d,[c,i,l]}const wc=`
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
`,xc=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,bc=`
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
    vec2 footPos = vec2(${eo.foot.join(",")});
    vec2 climb = normalize(vec2(${eo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${eo.foot.join(",")});
      vec2 up = normalize(vec2(${eo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${eo.foot.join(",")});
      vec2 up = normalize(vec2(${eo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${eo.foot.join(",")});
      vec2 up = normalize(vec2(${eo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ss.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ss.axis.along.join(",")}));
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
`;function Ht(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Jr({...o,clearcoat:1}):new Qr(o);return s.shadowSide=No,s.onBeforeCompile=a=>{if(a.uniforms.uTime=Dt.uTime,a.uniforms.uWind=Dt.uWind,a.uniforms.uSunDir=Dt.uSunDir,a.uniforms.uSunColor=Dt.uSunColor,a.uniforms.uBounce=Dt.uBounce,a.uniforms.uProbeOn=Dt.uProbeOn,a.uniforms.uProbeA=Dt.uProbeA,a.uniforms.uProbeB=Dt.uProbeB,a.uniforms.uProbeC=Dt.uProbeC,a.uniforms.uProbeD=Dt.uProbeD,a.uniforms.uProbeOrigin=Dt.uProbeOrigin,a.uniforms.uProbeSize=Dt.uProbeSize,a.uniforms.uPcss=Dt.uPcss,a.uniforms.uFlash=Dt.uFlash,a.uniforms.uCoverA=Dt.uCoverA,a.uniforms.uCoverB=Dt.uCoverB,a.uniforms.uGroundBounce=Dt.uGroundBounce,a.uniforms.uSkyWarm=Dt.uSkyWarm,e.uniforms)for(const c of Object.keys(e.uniforms))a.uniforms[c]=e.uniforms[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${xc}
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
${wc}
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
`:"")+bc;t=t.replace("#include <lights_fragment_maps>",n?`#define ${n}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=t},s.customProgramCacheKey=()=>e.key,s}function Te(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function Ts(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function u(e,o,s){return o+(s-o)*e()}function bt(e,o,s){const[a,t]=bo(e,o);return new R(a,s,t)}const io=e=>[e.x,e.y,e.z];function D0(e,o,s,a,t=a,r=6){const n=s.clone().sub(o).normalize(),h=n.clone().cross(Math.abs(n.y)>.9?new R(1,0,0):new R(0,1,0)).normalize(),f=n.clone().cross(h),c=i=>h.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(f,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const l=c(i),d=c(i+1);if(r>=6&&a>=.01)for(const[m,p,v]of[[o,a,-1],[s,t,1]]){const b=io(n.clone().multiplyScalar(v)),M=e.vertex(io(m),b,0,0),w=y=>e.vertex(io(m.clone().addScaledVector(y,p)),b,y.dot(h)*p,y.dot(f)*p);e.tri(M,w(v>0?l:d),w(v>0?d:l))}e.quad(io(o.clone().addScaledVector(l,a)),io(o.clone().addScaledVector(d,a)),io(s.clone().addScaledVector(d,t)),io(s.clone().addScaledVector(l,t)))}}const hs=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function d1(e,o,s,a){function t(f,c,i){s(f,c,.005,.0015,3);const l=e()*.5;for(let d=0;d<11;d++){const m=d*2.4+c.x*.9,p=d%2===0||o>=.75,v=.06+e()*.085,b=.023+e()*.025,M=.035+e()*.086,w=.045+e()*.075,y=l+.18*e();p&&a(f.clone().lerp(c,d/10),m,v,b,M,w,y)}if(i&&e()<.34)for(let d=0;d<6;d++)a(c,d*1.047,.044,.03,.055+e()*.029,.025,i)}function r(f,c,i,l,d=0){for(let m=0;m<8;m++){const p=m*2.4+c,v=f.clone().add(hs(p,l*.58,i*(.34+e()*.31)));s(f,v,.017,.006,5);for(let b=0;b<5;b++){const M=p+b*.91-1.82,w=v.clone().add(hs(M,l*(.34+e()*.45),i*(.08+e()*.35)));t(v,w,d)}}}function n(f,c,i,l){s(f,c,.026,.017),s(c,i,.018,.009);for(let d=0;d<8;d++){const m=i.clone().lerp(c,e()**2),p=m.clone().add(hs(2.4*d,.19+e()*.24,e()*.45-.12));s(m,p,.009,.004,4);for(let v=0;v<4;v++)t(p,p.clone().add(hs(v*1.57,.12+e()*.15,e()*.43-.22)),l)}}function h(f,c,i){s(f,c,.133,.085,9);for(const l of i)s(c,l,.078,.051,9);for(let l=0;l<13;l++){const d=i[l%i.length],m=d.clone().add(hs(l*2.4,.23+e()*.23,.04+e()*.2)),p=m.clone().add(hs(l*2.4+.38,.39+e()*.64,.11+e()*.84));s(d,m,.042,.03),s(m,p,.03,.013);for(let v=0;v<12;v++){const b=p.clone().add(hs(v*2.4,.52,e()*.83-.31));s(p,b,.014,.004,4);for(let M=0;M<6;M++)t(b,b.clone().add(hs(M,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:h}}const I1=new R(0,1,0),Nn=(e,o,s)=>new R(o*Math.cos(e),s,o*Math.sin(e));function yc(e,o){const s=new Io;s.name="W1-planting";let a=Te(3090);const t=new Wt,r=new Wt,n=new Wt;function h(b,M,w,y,S,k,A,P=2){const z=Nn(M+Math.PI/2,1,0),I=Nn(M,w,S);t.seed=A;const C=z.clone().multiplyScalar(8e-4);let se=[b.clone().sub(C),b,b.clone().add(C)];for(let te=1;te<=P;te++){const O=te/P,B=b.clone().addScaledVector(I,O).addScaledVector(I1,-k*O*O),he=y*(.035+.965*Math.sin(O*Math.PI)**.64),ve=B.clone().addScaledVector(I1,-.24*he),me=[ve.clone().addScaledVector(z,-he),B,ve.clone().addScaledVector(z,he)];for(let L=0;L<2;L++)t.quadUV(io(se[L]),io(me[L]),io(me[L+1]),io(se[L+1]),[L/2,(te-1)/P],[L/2,O],[(L+1)/2,O],[(L+1)/2,(te-1)/P]);se=me}}const{climber:f,shrub:c,tree:i}=d1(()=>a(),o,(b,M,w,y,S)=>{if(D0(r,b,M,Math.max(w,.007),Math.max(y,.0035),S),S===5&&b.y<.69)for(let k=1;k<=6;k++)h(b.clone().lerp(M,k/7),k*2.4+M.z,.118,.052,.095,.064,.29)},(b,M,w,y,S,k,A)=>{const P=A>.7?.93:b.y>1.55?1.57:1.17;h(b,M,w*P,y*P,S,k*P,A)});for(let b=11.82;b<25.6;b+=.245+a()*.1)c(bt(b,-1.31,.678),b,.59+.19*a(),.22);a=Te(4094428816);for(const[b,M,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=bt(b,-1.76,.67);for(let S=-2;S<=2;S++){const k=y.clone().lerp(bt(b+S*.38,-1.68,.69+M),.62),A=bt(b+S*.43,-1.73+a()*.14,.67+M+a()*.37);f(y,k,A,w)}}a=Te(3092);for(let b=-3;b<=3;b++)f(bt(28.25,-1.76,.68),bt(28.25+b*.18,-1.8,1.46),bt(28.25+b*.41,-1.69,1.87+.17*a()),.91);a=Te(3685289768);for(const b of[19.13,23.93,24.33]){const M=bt(b,-1.4,1.43+a()*.35);D0(r,bt(b+.09,-1.39,.67),M,.038,.023);for(let w=0;w<23;w++)h(M,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Te(687629809);const l=bt(7.5,-2.03,2.36);D0(n,bt(7.26,-1.85,1.37),l,.165,.121,9);for(let b=0;b<17;b++){const M=b*2.4,w=l.clone().add(Nn(M,.48,.71-b*.056));D0(r,l,w,.026,.015);for(let y=-8;y<=8;y++)h(w,M+y*.123,.69-.003*y*y,.047,.75-b*.044,.25+a()*.31,.33+a()*.29,4)}a=Te(2770714907);for(let b=6.57;b<8.82;b+=.31)c(bt(b,-1.3,1.38),b,.19,.24,.81);a=Te(724199201);const d=bt(11.84,-1.65,1.31);D0(n,bt(11.82,-1.54,.684),d,.14,.109,9);for(let b=0;b<19;b++){const M=b*2.4,w=.63+.15*a(),y=.95-.032*b;let S=d;for(let k=1;k<=20;k++){const A=k/20,P=d.clone().add(Nn(M,w*A,y*A-.38*A*A));if(D0(r,S,P,.009,.007,3),k>=3)for(const z of[-1,1])h(P,M+z*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);S=P}}a=Te(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])c(bt(b,-1.53,.68),b,(b<14?1.51:.91)+.39*a(),.35,b<13?.81:.91);a=Te(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])c(bt(b,-1.43,.68),b,1.39+a()*.38,.29);a=Te(1925033327);const m=bt(13.43,2.26,2.57);i(bt(13.75,2.33,0),m,[bt(13.04,2.37,3.15),bt(13.79,2.13,2.96),bt(13.39,1.76,3.34)]);const p=Ht({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=No;const v=new Lt(t.build(),p);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[b,M,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const y=new Lt(M.build(),w);y.name=b,y.castShadow=y.receiveShadow=!0,s.add(y)}return s.userData.dispose=()=>{s.removeFromParent();for(const b of s.children)b instanceof Lt&&b.geometry.dispose();p.dispose()},s}const sa=w0(bo(0,0),[22.77,45.73]),Ls=(e,o=0)=>H(sa,e,-o);function ps(e,o){const[s,a]=tt(sa,e,o);return[s,-a]}const ms=e=>.85-.04*Gn((e-2)/42,0,1),ls=[1.35,2.8],rn=ls[0]-.38,na=e=>{const o=Gn((1.56-e)/.56,0,1);return ls[0]-(ls[0]-rn)*o*o},ar=(e,o)=>P0(e)-.39*Gn((o-1)/4.3,0,1);function Mc(e,o){const[s,a]=ps(e,o);if(!(s<-2||s>53||a<-2.4||a>10.5)){if(s>44){const[t,r]=ga(e,o);if(t>=na(r)&&t<=ls[1]&&r>=1&&r<=5.3)return ar(t,r);if(t<=0&&Math.abs(r)<=1)return ms(s)}if(a<=1.85||Yo(e,o)[0]<=2&&s<2)return ms(s)}}function zc(e,o){const[s,a]=ps(e,o);if(s<-1.45||s>53||a<-1.83||a>10.5)return!1;if(s<47.75&&a<1.72)return!0;if(s<2){const[n,h]=Yo(e,o);return n<2.35&&Math.abs(h)<.77}if(s<44)return!1;const[t,r]=ga(e,o);return t<=.05&&Math.abs(r)<.76||t>na(r)+.2&&t<ls[1]-.2&&r>.65&&r<5.05}const ss=.5,Es=$o.steps.end+.65;function kc(e,o){const s=[],a=([B,he],ve)=>[B,ve,he],t=(B,he,ve)=>a(H(e,B,he),ve),r=(B,he,ve)=>a(H(o,B,he),ve),n=$o.steps.width/2,h=$o.steps.risers[0],f=$o.steps.end,c=Ks.planter.ring,i=a(c[5],0),l=a(c[4],0),d=a(c[3],0),m=t(h,-n,0),p=t(f,-n,ss),v=t(Es,-n,ss),b=t(Es,n,ss),M=r(n0.end,n0.across[1],ss),w=r(n0.end,1.05,ss),y=[-139.4,ss,99.8],S=[-141.1,0,99.8],k=t(Es+1.6,-n,0),A=(B,he,ve,me)=>s.push([B,he,ve],[B,ve,me]);A(m,p,y,i),s.push([i,y,l],[l,y,d]),s.push([d,y,w]),A(p,v,S,y),s.push([v,k,S],[S,w,y]);const P=a(Jo(H0,-1),P0(H0)),z=34.18,I=a(Jo(z,-1),P0(z)),C=a(Jo(z,-1.45),0);s.push([S,P,w],[S,C,P],[P,C,I]),A(d,w,M,r(.62,n0.across[1],0));const se=t(f,n,ss),te=t(Es,1.6,0);A(p,se,b,v),A(v,b,t(Es+1.6,n,0),k),A(se,b,te,t(h,n,0)),s.push([b,te,t(Es+1.6,n,0)]);const O=s.map(([B,he,ve])=>{const me=he[0]-B[0],L=he[2]-B[2],ae=ve[0]-B[0],de=ve[2]-B[2],be=me*de-L*ae,Qe=he[1]-B[1],Ge=ve[1]-B[1],Gt=(L*Ge-Qe*de)/be,t0=(Qe*ae-me*Ge)/be,m0=Math.hypot(Gt,1,t0),x0=[Gt/m0,1/m0,t0/m0];return{a:B,b:he,c:ve,dx:me,dz:L,ex:ae,ez:de,det:be,normal:x0}});return{height(B,he){if(!(B<-146||B>-135||he<87||he>102))for(const{a:ve,b:me,c:L,dx:ae,dz:de,ex:be,ez:Qe,det:Ge}of O){const Gt=((B-ve[0])*Qe-(he-ve[2])*be)/Ge,t0=((he-ve[2])*ae-(B-ve[0])*de)/Ge;if(Gt>=-1e-8&&t0>=-1e-8&&Gt+t0<=1+1e-8)return(1-Gt-t0)*ve[1]+Gt*me[1]+t0*L[1]}},draw(B){for(const{a:he,b:ve,c:me,det:L,normal:ae}of O){const de=be=>B.vertex(be,ae,be[0],be[2]);B.tri(de(he),de(L<0?ve:me),de(L<0?me:ve))}}}}const Ta=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Sc=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Pc=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ac=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],rr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Tc=Sc;function D1(e){const[o,s,a,t]=mi(e);return(r,n,h=0)=>{if(r<o-h||r>a+h||n<s-h||n>t+h)return!1;if(as(r,n,e))return!0;if(h>0){for(let f=0,c=e.length-1;f<e.length;c=f++)if(Q1(r,n,...e[c],...e[f])<h)return!0}return!1}}function ir(e){const o=e.water,s=da.area(o.map(([t,r])=>new O0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],n)=>{const[h,f]=o[(n+1)%o.length],[c,i]=o[(n+2)%o.length];return h===t&&f===r||c===t&&i===r}))throw Error("Invalid water outline: "+e.id);const a=s<0?[...o].reverse():o;return{...e,water:a,wet:D1(a),apron:D1(e.deck)}}const wa=ir({id:"north",centre:[-176.66,20.09],water:Tc,deck:Pc,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),xa=ir({id:"middle",centre:[-128.57,91.95],water:Ac,deck:rr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Ec=wa.wet,Ic=xa.wet;function Oa(e,o){return wa.apron(e,o)||xa.apron(e,o)}function cr(e){function o(a,t){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=t,e.fill()}function s(a,t){e.strokeStyle=t,e.lineWidth=a,e.stroke()}return{draw:o,edge:s}}function Dc(e,{deck:o,water:s}){e.save();const{draw:a,edge:t}=cr(e);a(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),a(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Ea;const lr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function hr(){if(Ea)return Ea;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:a,edge:t}=cr(o);for(const[n,h,f,c]of[[0,-189,8,wa],[1024,-141,80,xa]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,n-h*s,-f*s),o.lineJoin="round",!n){const i=m1.surfaces.find(l=>l.id==="north-pool-lawn");a(i.outline,"#004000");for(const l of m1.surfaces)if(l.finish==="crazy-paving"){l.outline&&a(l.outline,"#400000");for(const d of l.lines??[]){o.beginPath();for(const[m,p]of d)o.lineTo(m,p);t(l.width,"#400000")}}}Dc(o,c),o.restore()}const r=new ua(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Tn,Ea=r,r}const[Ia,G1]=oo.gateway.points,bn=w0(oo.lane.from,[oo.lane.to[0]-oo.lane.from[0],oo.lane.to[1]-oo.lane.from[1]]),kn=w0(Ia,[G1[0]-Ia[0],G1[1]-Ia[1]]),fr=-tt(kn,bn.ox,bn.oz)[1]/(kn.cx*bn.ax+kn.cz*bn.az),Ct=w0(H(bn,fr,0),[kn.cx,kn.cz]),st=w0(eo.foot,[eo.toward[0]-eo.foot[0],eo.toward[1]-eo.foot[1]]),Yt=.6,po=eo.end,wo=eo.risers,{foot:Da,toward:q1}=$o.steps,Cn=w0(Da,[q1[0]-Da[0],q1[1]-Da[1]]),Y0=w0(Ss.axis.origin,Ss.axis.along),u1={id:"elena-south",name:"Calle Elena (south)",pts:[Ss.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Eo=w0(n0.foot,[n0.toward[0]-n0.foot[0],n0.toward[1]-n0.foot[1]]),dr=kc(Cn,Eo),p1=15.8,an=[-154.45,99.4],aa=H(Eo,p1,0),R0=w0(an,[aa[0]-an[0],aa[1]-an[1]]),Po=Math.hypot(aa[0]-an[0],aa[1]-an[1]),ur={id:"eva-west",name:"Calle Eva",pts:[u1.pts[3],n0.foot,H(Eo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},pr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],an],hw:.85,front:2.3,walk:[0,99],kind:2},_o=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[oo.lane.from,oo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},u1,pr,ur],Ve=w0(fo.frame.origin,fo.frame.along),ko=fo.frame.length,nt=fo.frame.halfWidth,Ye=fo.level.rise,is=Ye+2.65,Uo=.087,In=.94,Us=.94,cn=fo.doors.map(e=>{const o=Math.max(e.along,fo.level.rampLength+Us+.26+e.width/2),s=e.width/2+.26+Us/2;return{...e,along:o,bays:[o-s,o+s]}});function Ya(e,o,s=0){return Math.abs(o)<=nt+In-s&&cn.some(a=>a.side*o>0&&a.bays.some(t=>Math.abs(t-e)<Us/2-s))}const Vn=mn.points.map(([e,o])=>tt(Ve,e,o)),j0={a0:ko,a1:(Vn[0][0]+Vn[1][0])/2,hw:Math.abs(Vn[0][1]-Vn[1][1])/2},Gc={a0:-1.6},to={a0:j0.a1,a1:j0.a1+5,hw:1.7,path:.95},U0=w0([-170.75,68.45],[.3,.954]),Co=1.15,go=7.4,k0=1.45,Lo=Yt+2.85,Xa=[-176.66,20.09],Za=[-128.57,91.95],qc=-.16,Rt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:Ve,a0:Gc.a0,a1:.02,c0:-nt,c1:nt,kind:1,y:0},{id:"walkway",f:Ve,a0:0,a1:ko,c0:-nt,c1:nt,kind:2,y:Ye},{id:"walk-court",f:Ve,a0:j0.a0,a1:j0.a1,c0:-j0.hw,c1:j0.hw,kind:2,y:Ye},{id:"miguel",f:U0,a0:0,a1:go,c0:-k0,c1:k0,kind:2,y:Yt},{id:"junction",f:w0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ve,a0:to.a0,a1:to.a1-.5,c0:-.95,c1:to.path,kind:1,y:Ye},{id:"miguel-return",f:R0,a0:-.25,a1:Po,c0:-1.27,c1:1.27,kind:2,y:Yt}];function Cc(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:a,risers:t}=fo.level;return o>s[0]?Math.min(1,e/a)*Ye:Ye*t.filter(r=>e>=r).length/t.length}function _c(e,o){return e<0?0:e>=n0.end?.5+(Yt-.5)*Math.min(1,(e-n0.end)/(p1-n0.end)):o>=n0.across[0]&&o<=n0.across[1]?.5*n0.risers.filter(s=>e>=s).length/n0.risers.length:.5*e/n0.end}function mr(e,o){const s=ki(e,o);if(s!==void 0)return s;const a=bi(e,o);if(a!==void 0)return a;const t=Ei(e,o);if(t!==void 0)return t;const r=Mc(e,o);if(r!==void 0)return r;const[n,h]=tt(Ve,e,o);if(n>=0&&n<=ko&&Math.abs(h)<=nt)return Cc(n,h);if(Ya(n,h))return Ye+Uo;if(n>ko&&n<=j0.a1&&Math.abs(h)<=j0.hw||n>j0.a1&&n<=to.a1+.3&&Math.abs(h)<=to.hw+.3)return Ye;const[f,c]=tt(Cn,e,o);if(f>=0&&f<=$o.steps.end&&Math.abs(c)<=$o.steps.width/2)return ss*$o.steps.risers.filter(y=>f>=y).length/$o.steps.count;const i=dr.height(e,o);if(i!==void 0)return i;const[l,d]=tt(st,e,o);if(l>0&&Math.abs(d)<2.2)return l>=po?Yt:d>=eo.across[0]?Yt*wo.filter(y=>l>=y).length/wo.length:Yt*l/po;const[m,p]=tt(Eo,e,o);if(m>=0&&m<p1+1.1&&Math.abs(p)<1.1)return _c(m,p);const[v,b]=tt(R0,e,o);if(v>-.5&&v<=Po&&Math.abs(b)<1.4)return Yt;const[M,w]=tt(U0,e,o);return M>-1&&M<go+1&&Math.abs(w)<2||ks(pr,e,o).d<2?Yt:0}function ks(e,o,s){let a={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],h=e.pts[r+1],f=h[0]-n[0],c=h[1]-n[1],i=Math.hypot(f,c);let l=((o-n[0])*f+(s-n[1])*c)/(i*i);l=Math.max(0,Math.min(1,l));const d=n[0]+f*l,m=n[1]+c*l,p=Math.hypot(o-d,s-m);p<a.d&&(a={d:p,s:t+l*i,side:Math.sign(f*(s-n[1])-c*(o-n[0]))}),t+=i}return a}function Mo(e,o,s,a=0){const[t,r]=tt(e.f,o,s);return t>=e.a0-a&&t<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function h0(e,o,s,a,t){return[H(e,o,a),H(e,s,a),H(e,s,t),H(e,o,t)]}function jc(e,o){const s=[];for(let a=0;a+1<e.pts.length;a++){const t=e.pts[a],r=e.pts[a+1],n=r[0]-t[0],h=r[1]-t[1],f=Math.hypot(n,h),c=n/f,i=h/f,l=-i*o,d=c*o,m=.02;if(s.push([[t[0]-c*m+l,t[1]-i*m+d],[r[0]+c*m+l,r[1]+i*m+d],[r[0]+c*m-l,r[1]+i*m-d],[t[0]-c*m-l,t[1]-i*m-d]]),a>0){const p=[];for(let v=0;v<16;v++){const b=v/16*Math.PI*2;p.push([t[0]+Math.cos(b)*o,t[1]+Math.sin(b)*o])}s.push(p)}}return s}function jo(e,o,s,a){const t=o.map(([r,n,h])=>[r,a??n-s,h]);if(t.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(t[r],t[n],o[n],o[r])}}function ra(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let l=1;l<=s;l++){const d=o[l-1],m=o[l];for(let p=0;p<4;p++){const v=(p+1)%4;e.quad(d[p],d[v],m[v],m[p])}}const[a,t,r,n]=o[0];e.quad(n,r,t,a);const[h,f,c,i]=o[s];e.quad(h,f,c,i)}function C1(e,o){ra(e,o.map(({left:s,right:a,base:t,top:r})=>{if(!(r>t)||s[0]===a[0]&&s[1]===a[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],t,a[1]]]}))}function Ka(e,o,s,a,t,r=[]){if(!(a>s))throw Error("Wall needs positive thickness");const n=[t,...r].map((l,d)=>{const m=l[0],p=l.at(-1);p&&m[0]===p[0]&&m[1]===p[1]&&(l=l.slice(0,-1));const v=ea(l);if(!v)throw Error("Empty wall contour");return v>0==(d===0)?l:[...l].reverse()}),h=([l,d],m)=>{const[p,v]=H(o,l,m);return[p,d,v]},f=n.map(l=>l.map(([d,m])=>new O0(d,m))),c=da.triangulateShape(f[0],f.slice(1)),i=n.flat();for(const l of[-1,1]){const d=e.vertexCount,m=[o.cx*l,0,o.cz*l];for(const p of i)e.vertex(h(p,l<0?s:a),m,...p);for(const[p,v,b]of c)l>0?e.tri(d+p,d+v,d+b):e.tri(d+p,d+b,d+v)}for(const l of n)l.forEach((d,m)=>{const p=l[(m+1)%l.length];e.quad(h(d,s),h(p,s),h(p,a),h(d,a))})}const Wc=()=>Ht({key:"eva-mat",surface:`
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
}`}),Rc=()=>Ht({key:"eva-cover",surface:`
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
}`});function vr(e,o,s){const a=Te(2708),t=e(Ht({key:"eva-leaf",params:{side:No},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new R(0,1,0),h=z=>z.toArray();function f(z,I,C,se=C*.65){se=Math.max(se,.0035);const te=I.clone().sub(z).normalize(),O=te.clone().cross(Math.abs(te.y)>.96?new R(1,0,0):n).normalize(),B=te.clone().cross(O),he=C>.036?8:3;let ve=z.clone().addScaledVector(O,C),me=I.clone().addScaledVector(O,se);for(let L=1;L<=he;L++){const ae=Math.PI*2*L/he,de=O.clone().multiplyScalar(Math.cos(ae)).addScaledVector(B,Math.sin(ae)),be=z.clone().addScaledVector(de,C),Qe=I.clone().addScaledVector(de,se);r.quad(h(ve),h(be),h(Qe),h(me)),C>.024&&(r.quad(h(z),h(be),h(be),h(ve)),r.quad(h(I),h(me),h(me),h(Qe))),ve=be,me=Qe}}function c(z,I,C,se,te,O=0,B=a,he=1){if(C<.001)return;const ve=Math.cos(I),me=Math.sin(I),L=z.clone().add(new R(ve*C,se,me*C*he)),ae=z.clone().lerp(L,.49);ae.y+=C*.21,t.seed=O+B();for(const de of[-1,1]){const be=ae.clone().add(new R(me*te*de,-te*.38,-ve*te*de*he)),Qe=z.clone().lerp(L,.81).add(new R(me*te*de*.66,C*.08,-ve*te*de*he*.66));t.quadUV(h(z),h(be),h(Qe),h(L),[.5,0],[.5+de*.5,.48],[.5+de*.33,.81],[.5,1])}}function i(z,I,C,se=0,te=1){const O=a()*6;for(let B=0;B<C;B++){const he=I*(.51+.6*a());c(z,O+B*2.4,he,he*(a()*1.9-.96),he*(se?.43:.24),se,a,te)}}function l(z,I,C,se,te=0){const O=r.idx.length,B=t.idx.length;for(let he=0;he<se*(.55+s*.45);he++){const ve=he*2.4,me=C*Math.sqrt(a()),L=z.clone().add(new R(Math.cos(ve)*me,I*(.5+a()*.51),Math.sin(ve)*me));f(z,L,.009,.003);for(let ae=1;ae<=3;ae++)i(z.clone().lerp(L,ae/3),.089+C*.13,6);te&&a()<.23&&i(L,.048,7,te)}z.x>rn-C-.12&&z.x<ls[1]+C+.12&&z.z>1&&(r.idx.length=O,t.idx.length=B)}for(const[z,I]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let C=z;C<I;C+=.14)l(new R(C,P0(C)+.05,1.31),.35+a()*.059,.137,9);for(let C=z+.51;C<I;C+=1.26+a()*.75)l(new R(C,P0(C)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[z,I]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let C=z;C<I;C+=.26)l(new R(C,z>32?.66:P0(z)+.26,z>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function d(z,I,C,se,te){const O=z.clone().add(new R(Math.cos(I)*C,C*(.31+a()),Math.sin(I)*C));if(z.x<22?(se===3&&(O.y+=.76*C),O.z=Math.max(-1.24,Math.min(O.y<2.98?-.99:.72,O.z))):O.z=Math.max(-3.19,Math.min(-2.28,O.z)),te>.035){const B=z.clone().lerp(O,.43);B.y-=.09*C,B.x+=.11*C*Math.sin(I),f(z,B,te,te*.83),f(B,O,te*.83,te*.64)}else f(z,O,te,te*.64);if(se)for(let B=0;B<3;B++)d(O,I+B*2.1+a(),C*.66,se-1,te*.56);else{const B=z.x<22?.315:.263;for(let he=0;he<4;he++)i(z.clone().lerp(O,.25*(he+1)),B,9)}}const m=new R(31.47,.82,-3.05),p=e(o.pot);for(let z=0;z<20;z++){const I=(C,se,te)=>[m.x+Math.cos(C*Math.PI/10)*se,te,m.z+Math.sin(C*Math.PI/10)*se];p.quad(I(z,.18,.82),I(z,.265,1.24),I(z+1,.265,1.24),I(z+1,.18,.82)),p.quad(I(z,.27,1.19),I(z,.27,1.26),I(z+1,.27,1.26),I(z+1,.27,1.19)),e(o.soil).quad(I(z,0,1.24),I(z+1,.27,1.24),I(z+1,.27,1.24),I(z,.27,1.24))}const v=new R(31.31,2.14,-2.91);f(m,v,.042);for(let z=0;z<8;z++)d(v,z*2.4,.23+.03*z,1,.018);l(new R(31.47,1.21,-3.05),.32,.21,14);const b=new R(17.34,.87,-1.31),M=new R(17.04,2.73,-1.03),w=new R(17.37,1.63,-1.26),y=[[b,.135],[b.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(M,.22),.099],[M,.078]];for(let z=0;z<12;z++){let I=function(C,se){const[te,O]=y[C],B=se*Math.PI/6;return h(te.clone().add(new R(Math.cos(B)*O,0,Math.sin(B)*O)))};for(let C=1;C<y.length;C++)r.quad(I(C-1,z),I(C,z),I(C,z+1),I(C-1,z+1));r.quad(h(M),I(4,z+1),I(4,z+1),I(4,z))}for(const z of[-1,1]){const I=w.clone().lerp(M,z<0?.39:.68),C=I.clone().add(new R(z*.24,.32,.055)),se=C.clone().add(new R(z*.46,.43,.19));f(I,C,.069,.054),f(C,se,.057,.039),d(se,z<0?2.7:.31,.58,2,.039)}for(let z=0;z<12;z++)d(M,z*2.4,.32+a()*.2,2,.028);for(let z=0;z<6;z++)d(M,z*1.04,.73+a()*.36,3,.081);for(let z=0;z<5;z++){const I=new R(8.97+a()*.77,.83,-2.98+a()*.5),C=I.clone().add(new R(a()*.48-.24,1.1+a(),a()*.54-.27));f(I,C,.094,.063);for(let se=0;se<9;se++){const te=.5+z*.82+se*Math.PI+.24*a(),O=C.clone().add(new R(Math.cos(te)*a()*.83,.32+a()*.76,Math.sin(te)*a()*.87));f(C,O,.03,.015);const B=.29+a()*.73,he=.53+a()*.91,ve=.213+a()*.14;t.seed=.18+a()*.77;const me=Math.cos(te),L=Math.sin(te);for(const ae of[-1,1]){let de=O,be=O.clone().add(new R(L*.005*ae,0,-me*.005*ae));for(let Qe=1;Qe<=9;Qe++){const Ge=Qe/9,Gt=ve*Math.pow(Math.sin(Math.PI*Ge),.56),t0=.24*Math.sin(Ge*Math.PI),m0=O.clone().add(new R(me*B*Ge,he*Ge+t0,L*B*Ge)),x0=m0.clone().add(new R(L*Gt*ae,-Gt*(.35+.27*Math.sin(Ge*11+z)),-me*Gt*ae)),b0=(Qe-1)/9;if(Qe===1||Qe===9||(se+3*z+Qe*2+ae)%13!==0)t.quadUV(h(de),h(m0),h(x0),h(be),[.5,b0],[.5,Ge],[.5+.5*ae,Ge],[.5+.5*ae,b0]);else{const q0=be.clone().lerp(x0,.8);t.quadUV(h(de),h(m0),h(q0),h(be),[.5,b0],[.5,Ge],[.5+.5*ae,Ge],[.5+.5*ae,b0])}de=m0,be=x0}}}}const S=Te(2706);function k(z){let I=z;const C=3+Math.floor(S()*5);for(let se=0;se<C;se++){const te=I.clone().add(new R(S()*.13-.065,-.108,-.027));f(I,te,.008,.006);for(let O=0;O<6;O++){const B=.086+S()*.105;c(te,O*2.4+se,B,B*(S()-.72),B*.32,0,S)}I=te}}function A(z,I,C,se,te=1){const O=(he,ve,me,L=0)=>i(he,ve,me,L,te),B=z.clone().lerp(I,.68);z.x>33&&B.set(34.25,2.98,-2.12),B.x-=.16,f(z,B,.032),f(B,I,.024);for(let he=0;he<6;he++){const ve=.28+.12*he,me=z.clone().lerp(B,ve),L=he%2?1:-1,ae=me.clone().add(new R((.09+a()*.21)*L,.21+a()*.19,(z.z>0?-.06:.06)*te));for(let de=1;de<=3;de++){const be=me.clone().lerp(ae,de/4),Qe=be.clone().add(new R(L*(.06+.17*a()),a()*.29-.095,(z.z>0?-1:1)*.085*te));f(be,Qe,.005,.002),O(Qe,.165,6),se&&he>2&&a()<.42&&O(Qe,.065,6,se)}f(me,ae,.009),O(ae,.177,9),O(me,.126,6)}for(const he of[-1,1]){let ve=I;for(let me=1;me<=12;me++){const L=I.clone().addScaledVector(C,me*he/12);L.y+=.13*Math.sin(me*.75)+.16*Math.sin(me*.49+z.x)-.095*a(),f(ve,L,.014),L.z>3&&L.x>7.45&&L.x<14.2&&me%2===0&&k(L);for(let ae=0;ae<6;ae++){const de=L.clone().add(new R(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*te));f(L,de,.004),O(de,.194,8),O(L.clone().lerp(de,.49),.154,5),se&&a()<.71&&O(de,.099,9,se)}ve=L}}}for(const[z,I,C]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new R(z,P0(z),I),new R(z,P0(z)+2.06,I-.04),new R(z===16.63?1.34:z===22?1.02:1.81,0,0),C);A(new R(27.6,.94,.94),new R(27.6,2.78,.935),new R(.78,0,0),1,.165),A(new R(28.87,.86,-1.22),new R(28.68,3.68,-1.19),new R(1.49,0,0),1),A(new R(33.73,.66,-2.05),new R(34.33,3.38,-.89),new R(0,0,1.32),1),A(new R(11.27,.77,-5.43),new R(11.24,2.67,-4.58),new R(0,0,1.68),1),A(new R(24.05,.63,1.69),new R(24.09,2.74,2.16),new R(0,0,.94),1);for(let z=32.2;z<34.1;z+=.13){const I=new R(z,.68,-2.03);for(let C=0;C<13;C++)c(I,C*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let z=16.58;z<20.63;z+=.3){const I=new R(z,P0(16.3)+.295,-1.13);for(let C=0;C<9;C++)c(I,C*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const z of[18.52,20.86]){const I=new R(z,.65,4.1);f(I,I.clone().addScaledVector(n,2.54),.048);for(let C=0;C<10;C++)l(I.clone().addScaledVector(n,.236*C),.36,C>7?.12:.23,13)}const P=new R(17.86,3.17,3.82);f(new R(18,.65,3.82),P,.103,.082);for(let z=0;z<14;z++){const I=z*2.4,C=Math.cos(I),se=Math.sin(I);let te=P;for(let O=1;O<=17;O++){const B=O/17,he=P.clone().add(new R(C*B*1.43,2.37*B-(1.1+z*.128)*B*B,se*B*1.43));f(te,he,.013*(1-B*.8));for(const ve of[-1,1])c(he,I+ve*1.24,.38*Math.sin(Math.PI*B)+.04,-.215*B,.032);te=he}}for(const z of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])l(new R(z,P0(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const z of[5.81,7.19,18.76,20.64])for(let I=0;I<5;I++)l(new R(z,P0(z)+.05,1.47+I*.125),.25+a()*.13,.092,7)}const Lc=`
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
`,[Fc,Un]=sn,Nc=`
  vec2 offsetMP=wp.xz-vec2(${We(us.ox)},${We(us.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${We(us.ax)},${We(us.az)})),
               dot(offsetMP,vec2(${We(us.cx)},${We(us.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${We(tn.paving.along[0])} && mp.x<${We(sn[0].a)} &&
       mp.y>=${We(tn.paving.across[0])} && mp.y<=${We(tn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${sn.map(({a:e,b:o,l:s,r:a,t,s:r})=>`
    if(mp.x>=${We(e)} && mp.x<${We(o)}) bounds=mix(vec2(${We(s)},${We(t)}),vec2(${We(a)},${We(r)}),(mp.x-${We(e)})/${We(o-e)});`).join("")}
    bool apron=mp.x>=${We(Pa.along[0])} && mp.x<${We(Pa.along[1])} && mp.y<${We(Pa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${We($a.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${We(Un.a)} && mp.x<${We(Un.b)})
        right=mix(${We(Fc.s)},right,smoothstep(${We(Un.a)},${We(Un.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${We($a.columns)}*pitch/(right-bounds.x),mp.x-${We(sn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Vc=new xo(Ve.ox,Ve.oz,Ve.ax,Ve.az),gr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function _1(e=new He(1,1,1),o="stucco"){return Ht({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Vc},uStains:Dt.uStains},surface:gr+`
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
}`})}const wr=`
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
`;function Uc(){const{risers:e,stepAcross:o}=fo.level;return Ht({key:"painted",surface:gr+wr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${We(st.ax)},${We(st.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${We(st.ox)},${We(st.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${We(wo[0])} : (course < 1.5 ? ${We(wo[1])} : ${We(wo[2])});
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

  vec2 axis = vec2(${We(Ve.ax)},${We(Ve.az)});
  vec2 rel = wp.xz - vec2(${We(Ve.ox)},${We(Ve.oz)});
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
  float pitch = ${We(e[1]-e[0])};
  float rise = ${We(Ye/e.length)};
  float indexStep = floor((along - ${We(e[0])}) / pitch + .5);
  float lip = along - (${We(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${We(e.length)}
      && across > ${We(o[0])} && across < ${We(o[1])}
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
}`})}const xr=`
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
`;function $c(e){return Ht({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:hr()}},surface:xr+er+wi+`
uniform vec4 uLaneA[${N0.segments}]; uniform vec4 uLaneB[${N0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${N0.rectangles}]; uniform vec4 uRectB[${N0.rectangles}]; uniform vec4 uRectC[${N0.rectangles}];
uniform vec4 uMatA[${N0.mats}];
${lr}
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
  for (int i = 0; i < ${N0.segments}; i++) {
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
  for (int i = 0; i < ${N0.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${We(Ve.ox)},${We(Ve.oz)})) < 0.01;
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
    kind=eva.x<${We(f0.ramp.end)} && eva.y>=${We(f0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${We(f0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${We(So.miguelInset)};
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
    float pitch = upperEva ? ${We(f0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${We(So.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${We(So.aggregate)} : 0.115;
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
  for (int i = 0; i < ${N0.mats}; i++) {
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
  ${Lc}
  ${Nc}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Bc(e="terracotta"){const o=I0.steps.map(({front:s,back:a,width:t,top:r})=>`vec4(${[s,a,t,r].map(We).join(",")})`);return Ht({key:e,surface:xr+`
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
    vec2 d = wp.xz-vec2(${I0.origin.map(We).join(",")});
    vec2 along = vec2(${I0.along.map(We).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${We(I0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${We(I0.tile)}+.5);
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
}`})}function Hc(){return Ht({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Oc(){return Ht({key:"roof",surface:`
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
}`})}function $n(e=new He(.28,.14,.07),o="timber"){return Ht({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${We(Ye+Uo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ja(e,o){return Ht({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Yc(){return Ht({key:"glass",physical:!0,surface:`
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
}`})}function Xc(){const e=Ht({key:"awning",surface:`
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
}`});return e.side=No,e}function Ga(e="leaves",o=.55){const s=Ht({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=No,s}function Dn(e=new He(.2,.15,.11),o="bark"){return Ht({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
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
}`})}function Zc(){return Ht({key:"pot",surface:`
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
}`})}function ia(e=null,o=new He(.78,.78,.74),s="ceramic"){return Ht({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Kc(){return Ht({key:"coping",surface:`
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
}`})}function Jc(){return Ht({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Qc(){return Ht({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function e2(){return Ht({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function t2({centre:e,depths:o,steps:s}){return Ht({key:"water",uniforms:{uBasin:{value:new xo(...e,...o)},uFlight:{value:s?new xo(...s.start,...s.forward):new xo},uBend:{value:new R(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function o2(){return Ht({key:"pooltile",physical:!0,surface:`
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
}`})}function j1(e=6){return Ht({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function s2(){const e=Ht({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=No,e}function Bs(e,o){return Ht({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function n2(){return Ht({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${We(Ve.ox)},${We(Ve.oz)});
  vec2 axis = vec2(${We(Ve.ax)},${We(Ve.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${We(cn.find(e=>e.side>0).bays[1])}
                          : ${We(cn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${We(nt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${We(Ye+Uo+.019)}) < .002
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
}`})}function a2(){return Ht({key:"soilmound",surface:`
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
}`})}function r2(e,o,s){const a=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),ra(o(a),Array.from({length:25},(i,l)=>{const d=-5.22+l*.052,m=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,m,d],[11.36,m,d],[11.36,2.69,d]]}));for(let i=0;i<12;i++){const l=-5.074+i*.079;s(r,11.51,11.55,l,l+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){s(a,11.65,11.78,i-.63,i+.63,4,5.92),s(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let l=0;l<24;l++)s(r,11.592,11.633,i-.48,i+.48,4.11+l*.066,4.161+l*.066);s(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,l,d,m,p,v,b){const M=i-d/2,w=i+d/2,y=(A,P,z,I,C,se,te)=>s(A,P,z,l+(v>0?I:-C),l+(v>0?C:-I),m+se,m+te),S=b==="gate";S||y(e.glass,M,w,0,.035,0,p);for(const A of[M-.06,w])y(a,A,A+.06,-.012,S?.11:.122,-.04,p+.065);if(y(a,M-.09,w+.09,0,.11,p,p+.085),y(e.terracotta,M-.08,w+.08,0,.14,-.04,0),b==="grille"){for(let A=M;A<=w;A+=.106)y(t,A,A+.016,.118,.134,0,p);for(const A of[0,.19,p*.53,p-.18,p-.025])y(t,M,w,.104,.126,A,A+.024);for(const A of[M,w-.032])y(t,A,A+.032,.035,.14,0,p);y(r,i-.024,i+.024,.034,.06,0,p);return}const k=Math.ceil(d/.088);for(let A=0;A<k;A++){const P=M+A*d/k;y(A%5===1?e.timberBench:r,P,P+d/k-.003,.034,.063,.01,p)}for(const A of[M,i-.024,w-.048])y(r,A,A+.048,.06,.081,0,p);if(S){for(const A of[.01,p-.13])y(r,M,w,.064,.085,A,A+.112);y(e.brass,w-.14,w-.084,.064,.108,.89,1.04),y(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let A=.07;A<p-.06;A+=.06)y(r,M+.04,w-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,l,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,l,d,1.58,1.55,1,"grille");for(const[i,l,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,l,d,4.19,1.56,1,"shutter");for(const[i,l]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,l,1.38,4.05,1.63,-1,"shutter");for(const[i,l,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(a,i,l,d-.22,d+.108,6.18,6.36),s(a,i,l,d-.16,d+.045,6.36,6.47);s(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])s(r,i,i+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const l=i<31;s(a,l?i-.03:32,l?29.68:32.18,-1.9,-1.635,.32,1.15),s(a,l?i:32,l?29.68:i+.17,-1.86,-1.67,1.15,3.2),s(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}ra(o(a),Array.from({length:43},(i,l)=>{const d=Math.cos(Math.PI*(1-l/42)),m=30.845+1.155*d,p=3.12-.63*(1-Math.sqrt(1-d*d));return[[m,p,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,p,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])s(a,i,i+.06,.875,1.035,.42,.998);for(const[i,l]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(a,i,l,.947,1.08,.41,.91),s(a,i,l,.932,1.08,.91,.938);s(a,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const l of[-1.44,-1.226])s(t,i,i+.02,l,l+.02,2.58,2.89);const h=Ja(new He(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=Rc();f.name="cast-lid";const c=o(f);for(let i=0;i<48;i++){let l=function(p,v){const b=29.99+Math.cos(p)*.192;return[b,P0(b)+v,-.63+Math.sin(p)*.192]};const d=i*Math.PI/24,m=(i+1)*Math.PI/24;for(const p of[1,-1]){const v=p>0?.004:-.01,b=[0,p,0],M=c.vertex([29.99,P0(29.99)+v,-.63],b,0,0),w=y=>c.vertex(l(y,v),b,.192*Math.cos(y),.192*Math.sin(y));c.tri(M,w(p>0?m:d),w(p>0?d:m))}c.quad(l(d,-.01),l(d,.004),l(m,.004),l(m,-.01))}for(const[i,l,d]of[[0,9.79,-1.06],[0,rn,1.06],[ls[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=i;m<l;m+=.54){const p=Math.min(l,m+.54);s(a,m,p,d-.06,d+.06,.21,P0(m)+.114),s(a,m,p,d-.049,d+.049,P0(m)+.112,P0(m)+.124)}for(const i of[.45,26.08]){const l=P0(i);for(let d=0;d<57;d++)s(h,i-.055,i+.055,-1+d*.035,-.982+d*.035,l-.004,l+.007);for(const d of[i-.066,i+.055])s(h,d,d+.011,-1,1,l-.008,l+.008)}for(const[i,l,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=P0(i)+(i<4?.075:.007);s(h,i-d/2,i+d/2,l-d*.42,l+d*.42,m-.03,m),s(h,i-d*.46,i+d*.46,l-d*.38,l+d*.38,m,m+.004);for(let p=-5;p<=5;p++){const v=i+p*d*.075;s(h,v-.004,v+.004,l-d*.34,l+d*.34,m+.004,m+.006)}}for(const[i,l]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=P0(i),m=i===1.8?2.83:.61;if(s(e.ironGreen,i-.065,i+.065,l-.065,l+.065,d,d+m),s(e.lanternPane,i-.11,i+.11,l-.11,l+.11,d+m-.16,d+m+.042),s(t,i-.133,i+.133,l-.133,l+.133,d+m+.04,d+m+.086),m>1){for(let p=0;p<9;p++){const v=.18-.017*p;s(t,i-v,i+v,l-v,l+v,d+m+.086+p*.02,d+m+.106+p*.02)}s(e.steel,i-.16,i+.16,l-.02,l+.086,d+2.28,d+2.39)}}}const br=()=>Ht({key:"eva-pressed-clay",surface:gi+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${We(f0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${We(f0.face.porch)};
  bool tread=face==${We(f0.face.tread)};
  float approach=smoothstep(${We(f0.blendStart)},${We(f0.end)},uv.x);
  float pitch=(porch||tread)?${We(f0.porch.pitch)}:${We(f0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${We(f0.porch.halfJoint)}:mix(${We(f0.clay.halfJoint)},${We(f0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${We(f0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),yr=()=>Ht({key:"eva-lime",surface:`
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
}`}),Mr=()=>Ht({key:"eva-earth",surface:`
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
}`});function i2(e,o=1,s=!0){const a=new Io;a.name="W2",a.position.set(X0.ox,0,X0.oz),a.rotation.y=Math.atan2(-X0.az,X0.ax);const t=br(),r=yr(),n=Mr(),h=new Map;function f(P){return h.has(P)||h.set(P,new Wt),h.get(P)}function c(P,z,I,C,se,te,O){f(P).box(z,te,C,I,O,se)}function i(P,z,I,C,se,te=0,O=!1){const B=[z,...wn.filter(ve=>ve>z&&ve<I),I];function he(ve,me){return[ve,P0(ve)+te,me+(O?Ao(ve):0)]}for(let ve=1;ve<B.length;ve++){const me=B[ve-1],L=B[ve];f(P).quadUV(he(me,C),he(me,se),he(L,se),he(L,C),[me,C],[me,se],[L,se],[L,C])}}let l=0;for(const P of f0.drains)i(t,l,P-f0.drainHalfWidth,-1,1),i(e.ironBlack,P-f0.drainHalfWidth,P+f0.drainHalfWidth,-1,1),l=P+f0.drainHalfWidth;i(t,l,H0,-1,1,0,!0);const d=P=>{const[z,I]=tt(X0,...H(Eo,f0.ramp.end,-P));return[z,.5,I]};f(t).quadUV([H0,P0(H0),Ao(H0)-1],[H0,P0(H0),Ao(H0)+1],d(1.05),d(-1.05),[H0,-1],[H0,1],[H0+f0.gate-f0.ramp.end,1.05],[H0+f0.gate-f0.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[P,z,I]of[[0,rn,3.6],[ls[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,P,z,1,I,.06);for(const[P,z,I]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(t,P,z,1,I);for(const C of[P-.11,z])c(r,C,C+.11,1.1,I,.25,P0(C)+.115)}i(t,20.78,23.61,-1.5,-1),i(t,11.45,16.3,-1.82,-1),i(t,9.9,11.45,-5.15,-1),c(r,9.79,9.9,-6,-1,.26,P0(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),c(r,9.9,11.45,-5.25,-5.15,.26,.918),i(t,24.24,29.5,1,1.24),c(r,24.32,28.55,1.21,3.24,.3,.67);function m(P,z,I,C,se=2){c(r,P,z,I,C,0,P0((P+z)/2)+se)}m(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])m(P,P+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),c(e.timber,6.025,6.975,3.58,3.67,.73,2.69),c(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),c(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),c(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),c(r,11.92,12.94,-3.52,-1.8,2.91,6.45),c(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),c(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,z]of[[16.3,20.78],[23.61,29.54]]){c(e.painted,P,z,-1.5,-1,0,P0(P)+.29);const C=P0(P)+.29;c(n,P+.066,z-.066,-1.5+.01,-1.078,C,C+.022),c(r,P,z,-1.078,-.992,C,C+.067);for(const se of[P,z-.066])c(r,se,se+.066,-1.5,-1.078,C,C+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),c(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(P,z,I,C,se,te,O=f0.face.tread){const B=f(e.terracotta),he=[[P,te,I],[P,te,C],[z,te,C],[z,te,I]],ve=he.map(([L,,ae])=>[L,se,ae]);B.quad(ve[3],ve[2],ve[1],ve[0]);for(let L=0;L<4;L++){const ae=(L+1)%4;B.quad(ve[L],ve[ae],he[ae],he[L])}const me=f(t);me.seed=O,me.quadUV([P,te,I],[P,te,C],[z,te,C],[z,te,I],[P,I],[P,C],[z,C],[z,I]),me.seed=f0.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,f0.face.porch),c(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),c(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,z)=>[P,P0(P)+z,Ao(P)-1],b=(P,z)=>[[30.82,z,-1.8],v(30.82,P),v(32,P),[32,z,-1.8]];jo(f(e.painted),b(0,.805),0,.32);const M=Wc();M.name="porch-mat",jo(f(M),b(.015,.82),.015);for(const[P,z,I]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const C=(te,O)=>[te,P0(te),O],se=te=>Ao(te)-1;f(t).quadUV(C(P,I),C(P,se(P)),C(z,se(z)),C(z,I),[P,I-Ao(P)],[P,-1],[z,-1],[z,I-Ao(z)])}function w(P,z,I,C,se,te){const O=(B,he)=>[B,P0(B)+se,he];jo(f(te),[O(P,C),O(P,Ao(P)-1-I),O(z,Ao(z)-1-I),O(z,C)],0,.25)}const y=34.18,S=(P,z)=>[P,P0(P)+.19,z];w(32.08,y-.08,0,-2.27,.17,r),jo(f(n),[S(32.08,-2.27),S(32.08,Ao(32.08)-1.081),S(y-.08,Ao(y-.08)-1.081),S(y-.08,-2.27)],.02);for(const P of[32,y-.08])w(P,P+.08,0,-2.27,.24,r);const k=(P,z)=>[P,P0(P)+.24,Ao(P)-1-z];jo(f(r),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),w(y,H0,0,-1.96,.17,r),m(34.18,H0,-2.32,-1.91,2.27);const A=H0-32.94;f(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),i(t,29.5,H0,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),c(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),ra(f(e.painted),Array.from({length:31},(P,z)=>{const I=24.82+z*.047,C=2.91-.31*(I-25.5)**2;return[[I,2.66,.98],[I,C,.98],[I,C,1.32],[I,2.66,1.32]]}));for(const P of[24.9,26.02])c(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,z]of[[24.24,24.9],[26.13,28.42]])c(r,P,z,1.006,1.262,2.61,2.716);c(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),c(r,28.65,29.84,1.04,3.42,3.01,6.26),c(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),c(e.painted,28.65,29.84,.93,1.96,.45,.71),c(e.painted,28.65,29.84,1.22,1.96,.71,.87),c(r,28.42,28.65,1.04,3.43,.42,6.26),c(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),c(r,32.04,32.94,.46,3.42,2.7,6.26),c(e.terracotta,32.04,32.94,.43,.66,.4,.57),c(r,31.91,32.04,.46,1.02,.31,6.26),c(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),r2(e,f,c),s&&vr(f,e,o);for(const[P,z]of h){const I=new Lt(z.build(),P);I.name=P===t?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(C=>e[C]===P)??(P.name||"leaves")),I.castShadow=I.receiveShadow=!0,a.add(I)}return a}function c2(e,o){const s=new Io;s.name="W2-planting",s.position.set(X0.ox,0,X0.oz),s.rotation.y=Math.atan2(-X0.az,X0.ax);const a=new Map;vr(n=>(a.has(n)||a.set(n,new Wt),a.get(n)),e,o);const t=new Set(Object.values(e)),r=Array.from(a,([n,h])=>{const f=new Lt(h.build(),n);return f.name="W2-"+(Object.keys(e).find(c=>e[c]===n)??"leaves"),f.castShadow=f.receiveShadow=!0,s.add(f),f});return a.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const n of r)n.geometry.dispose(),t.has(n.material)||n.material.dispose()},s}function qa(e,o,s,a,t,r=t*.86){const[n,h]=H(o,s,a);return{id:e,x:n,z:h,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:Bn,across:Hn}=fo.pebbleMat,zr={id:"B0",lanes:_o,rectangles:vo,mats:[qa("walkway",Ve,(Bn[0]+Bn[1])/2,(Hn[0]+Hn[1])/2,(Bn[1]-Bn[0])/2,(Hn[1]-Hn[0])/2),qa("inner",R0,4.85,0,.76),qa("miguel",U0,4.9,0,.8)]};function Ca(e){return{value:new xo(e.ox,e.oz,e.ax,e.az)}}function l2(e){const o=nc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ca(Eo),uSouth:Ca(Y0),uGateway:Ca(Ct),uDeck:{value:new xo(Rt.x0,Rt.x1,Rt.z0,Rt.z1)}}}function Cs(e,o){const s=e.map(t=>t[0]),a=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function kr(e){return Cs(e.flatMap(({x0:o,x1:s,z0:a,z1:t})=>[[o,a],[s,t]]),0)}const fs={cervantes:l1(0),west:bo(2,0),eva:Jo(0),east:Jo(H0),south:rs(0,0),alberto:bo(Qs,0)},Fs=[{id:"B0",bounds:xn,joins:["cervantes","east","south","alberto"],surface:zr},{id:"E1",bounds:Cs([fs.alberto,bo(va,0)],6),joins:["alberto"]},{id:"W1",bounds:Cs([fs.west,fs.cervantes,bo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Cs([Ls(-2,-2),Ls(-2,10.5),Ls(53,-2),Ls(53,10.5),fs.west,fs.eva],3),joins:["west","eva"]},{id:"W2",bounds:Cs([fs.eva,fs.east],4),joins:["eva","east"]},{id:"MP2",bounds:Cs(sn.flatMap(({a:e,b:o,l:s,r:a,t,s:r})=>[rs(e,s),rs(e,t),rs(o,a),rs(o,r)]),4),joins:["south"]}],yn=kr(Fs.map(e=>e.bounds)),h2={x0:-245,x1:-75,z0:-35,z1:135},Sr=kr([h2,_i,Cs([[yn.x0,yn.z0],[yn.x1,yn.z1]],12)]),f2=Fs.flatMap(e=>e.surface?[e.surface]:[]);function d2(e,o,s){const a=[{id:"W1",build:()=>yc(o,s)},{id:"W2",build:()=>c2(o,s)}],t=new Set(Fs.map(n=>n.id));if(t.size!==Fs.length)throw Error("Duplicate section ID");for(const[n,[h,f]]of Object.entries(fs)){const c=Fs.filter(i=>i.joins.includes(n));if(c.length!==2||c.some(({bounds:i})=>h<i.x0||h>i.x1||f<i.z0||f>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:h})=>{if(!t.delete(n))throw Error("Unknown or duplicate garden "+n);const f=Fs.find(d=>d.id===n).bounds;let c;function i(){c==null||c.userData.dispose(),c=void 0}function l(d,m,p){const v=Math.hypot(Math.max(0,f.x0-d,d-f.x1),Math.max(0,f.z0-m,m-f.z1));if(!c&&v<=26)c=h(),e.add(c),c.updateWorldMatrix(!0,!0);else if(c&&v>(p?26:32))i();else return!1;return!0}return{update:l,release:i}});return{update(n,h,f=!1){let c=!1;for(const i of r)i.update(n,h,f)&&(c=!0);return c},dispose(){for(const n of r)n.release()}}}function u2(){const e=g1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;g1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function p2(e,o,s,a){const t=a??yn,r=a??Sr,n=new R((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const h=n.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(h),f.lookAt(n),f.updateMatrixWorld(!0);const c=f.matrixWorldInverse.copy(f.matrixWorld).invert(),i=a?[a]:Fs.map(I=>I.bounds);let l=1/0,d=-1/0,m=1/0,p=-1/0;const v=new R;for(const I of i)for(const C of[I.x0-3,I.x1+3])for(const se of[I.z0-3,I.z1+3])for(const te of[a?-4:-.5,8])v.set(C,te,se).applyMatrix4(c),l=Math.min(l,v.x),d=Math.max(d,v.x),m=Math.min(m,v.y),p=Math.max(p,v.y);let b=1/0,M=-1/0;for(const I of[r.x0,r.x1])for(const C of[r.z0,r.z1])for(const se of[a?-4:-1,14])v.set(I,se,C).applyMatrix4(c),b=Math.min(b,-v.z),M=Math.max(M,-v.z);f.left=l,f.right=d,f.bottom=m,f.top=p,f.near=Math.max(.5,b-5),f.far=M+5,f.updateProjectionMatrix();const w=d-l,y=p-m,S=s/Math.max(w,y),k=Math.min(s,Math.max(256,Math.ceil(w*S/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(y*S/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=f.far-f.near,z=Math.max(w,y)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=z*2.6,e.shadow.radius=1,Dt.uPcss.value.set(P,z,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:z}}const W1="villacana-pilot-settings-v2";class R1{constructor(o={}){Ie(this,"value");Ie(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(W1)??"{}")}catch{}this.value={...S1,...s,...o},this.value.quality in Rs||(this.value.quality=S1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(W1,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function m2(){const{scene:e}=await new jr().loadAsync(ei("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(ys.x,ys.soil-.012,ys.z),e.rotation.y=ys.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof Lt))return;const s=o.material,a=s.name==="banana-leaf";o.material=Ht({key:s.name,params:{side:No,map:s.map,alphaTest:s.alphaTest},translucency:a,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Mn=29.04,ca=[1.3,2.2,4.7,5.6,6.5,7.4];function v2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(a,t,r,n)=>{const h=Math.max(a-e,0,e-t),f=Math.max(r-o,0,o-n);return h*h+f*f<.2*.2};if(e<-.1){const a=o<0?-1:1;return s(-.916,-.885,a*.729-.016,a*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const a of ca)if(s(a-.4,a+.4,.79,1.36))return!0;return!1}function g2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<nt-.326||s>nt+.53)return!1;const a=(r,n,h,f)=>{const c=Math.max(r-e,0,e-n),i=Math.max(h-s,0,s-f);return c*c+i*i<.2*.2},t=nt+.3;return o<0?a(-.33,.048,nt-.126,t+.028)||a(-.36,-.28,nt-.05,t):a(-.317,.043,nt-.123,t+.026)||a(-.329,-.317,1.622,t+.026)||a(-.332,.036,nt-.097,t+.022)||a(-.344,-.332,1.622,t+.022)}const Ns=w0(oo.lane.to,[oo.lane.to[0]-oo.lane.from[0],oo.lane.to[1]-oo.lane.from[1]]),Pr=.0101,Vo=.742,w2=(e,o)=>H(Ns,-e+Pr*o,o);function x2(e,o){if(Math.abs(e-Ns.ox)>2.1||Math.abs(o-Ns.oz)>2.1)return!1;const[s,a]=tt(Ns,e,o),t=-s+Pr*a;return Math.abs(a)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(a)>.705}function b2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=c=>{const i=-.544+c,l=[H(Ct,i,1.6-c)];for(let d=0;d<=32;d++){const m=d*Math.PI/32;l.push(H(Ct,-3.6-c*Math.sin(m),1.6-c*Math.cos(m)))}return l.push(H(Ct,i,1.6+c)),l},n=e.painted,h=t.map(([c])=>r(c));n.horizontal(h[0],t[0][1],!1);const f=(c,i)=>{const[l,d]=h[c][i];return[l,t[c][1],d]};for(let c=0;c<h[0].length;c++){const i=(c+1)%h[0].length;for(let l=1;l<t.length;l++)n.quad(f(l-1,c),f(l-1,i),f(l,i),f(l,c))}e.coir.horizontal(h[h.length-1],t[t.length-1][1])}function y2(e){const o=(s,a,t,r)=>{const n=r.map(([h,f])=>w2(h,a*f));a<0&&n.reverse(),s.horizontal(n,t);for(let h=0;h<n.length;h++){const[f,c]=n[h],[i,l]=n[(h+1)%n.length];s.quad([f,-.012,c],[i,-.012,l],[i,t,l],[f,t,c])}};for(const s of[1,-1]){const a=s>0,t=a?5.91:1.67,r=a?7.34:1.81,n=Vo,h=.886,f=h-.006,c=e.painted.seed;e.painted.seed=a?2800:2197,o(e.painted,s,a?.5:.208,[[n,n],[t,n],[t,h],[h,h],[h,r],[n,r]]),e.painted.seed=c,a?o(e.coir,s,.385,[[f,f],[t,f],[t,2.09],[1.93,2.09],[1.93,r],[f,r]]):o(e.coir,s,.138,[[f,f],[t,f],[t,r],[f,r]])}}function M2(e){const[,o,s]=_o.find(h=>h.id==="cervantes").pts,a=w0(o,[s[0]-o[0],s[1]-o[1]]),t=(h,f,c,i,l,d,m)=>{const[p,v,b,M]=h0(a,f,c,-l,-i),w=([y,S],k)=>[y,k,S];h.quad(w(M,d),w(b,d),w(b,m),w(M,m)),h.quad(w(v,d),w(p,d),w(p,m),w(v,m)),h.horizontal([p,v,b,M],m)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),ro(e.painted,a,1.85,.91,5.99,-1.9,-1.87),ro(e.painted,a,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=H(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function z2(e){const o=new Wt,s=(r,n,h,f,c,i)=>{const[l,d]=H(Ns,-(r+n)/2,(h+f)/2);o.obox(l,d,Ns.ax,Ns.az,n-r,f-h,c,i)};o.seed=-1,s(.768,1.205,-Vo,Vo,-.006,.0015),o.seed=0,s(.9,1.06,-Vo,Vo,.0015,.003),o.seed=1,s(.9,.914,-Vo,Vo,.003,.006),s(1.046,1.06,-Vo,Vo,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;s(.914,1.046,Math.max(-Vo,n-.008),Math.min(Vo,n+.008),.003,.006)}const a=Ht({key:"elena-corner-drain",surface:`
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
}`}),t=new Lt(o.build(),a);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function ro(e,o,s,a,t,r,n){e.horizontal(h0(o,a,t,r,n),s,!1)}function k2(e){const{from:o,to:s}=oo.lane,a=w0(o,[s[0]-o[0],s[1]-o[1]]),t=(S,k,A,P,z,I,C)=>{const[se,te]=H(a,(k+A)/2,(P+z)/2);S.obox(se,te,a.ax,a.az,A-k,z-P,I,C)},r=(S,k,A,[P,z,I,C],[se,te,O,B])=>{t(S,P,z,I,C,k,A),P<se&&ro(S,a,k,P,se,I,C),te<z&&ro(S,a,k,te,z,I,C),I<O&&ro(S,a,k,se,te,I,O),B<C&&ro(S,a,k,se,te,B,C)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:h,width:f}=oo.gardenWindow,c=-1.5-f/2,i=-1.5+f/2,l=n+h;t(e.timberDark,19.675,19.715,c,i,n,l);for(let S=0;S<24;S++){const k=n+S*h/24;t(e.timberDark,19.713,19.73,c+.025,i-.025,k,k+h/24-.007),S>0&&ro(e.timberDark,a,k,19.715,19.73,c+.025,i-.025)}t(e.painted,19.66,19.84,c-.045,i+.045,n-.075,n-.021),ro(e.painted,a,n-.075,19.68,19.84,c-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,c-.053,i+.053],[19.66,19.84,c-.045,i+.045]);for(let S=0;S<=6;S++){const k=c+.02+S*(f-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,n,l)}for(const S of[n+.05,l-.055]){t(e.ironG,19.798,19.822,c,i,S,S+.023);for(const k of[c+.02,i-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,S,S+.023)}const d=H(a,18.55,1.16),m=H(a,19.55,.819),p=m[0]-d[0],v=m[1]-d[1],b=Math.hypot(p,v);e.painted.obox((d[0]+m[0])/2,(d[1]+m[1])/2,p/b,v/b,b,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(he,ve,me)=>{const[L,ae]=H(a,19.952+he,ve);return[L,me,ae]},z=(he,ve,me,L,ae,de)=>{t(A,19.952+he,19.952+ve,me,L,ae,de),ro(A,a,ae,19.952+he,19.952+ve,me,L)};z(.002,.045,1.253,1.349,1.807,2.035),z(-.014,.014,.913,1.318,1.973,1.993);const I=(he,ve,me)=>{for(let L=0;L<ve.length;L++){const ae=(L+1)%ve.length;he.quad(ve[L],ve[ae],me[ae],me[L])}},C=new Vs([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([he,ve])=>new R(0,ve,he))),se=he=>{const ve=C.getPoint(he),me=C.getTangent(he),L=(ae,de)=>P(ae,ve.z-de*me.y,ve.y+de*me.z);return[L(-.006,-.005),L(.006,-.005),L(.006,.005),L(-.006,.005)]};let te=se(0);A.quad(te[3],te[2],te[1],te[0]);for(let he=1;he<=54;he++){const ve=se(he/54);I(A,te,ve),te=ve}A.quad(te[0],te[1],te[2],te[3]);const O=(he,ve,me=0,L=.954)=>[P(me+he,L+he,ve),P(me+he,L-he,ve),P(me-he,L-he,ve),P(me-he,L+he,ve)];z(-.074,.074,.954-.074,.954+.074,2.054,2.072),I(e.ceramic,O(.063,2.07),O(.107,2.304));for(const he of[-1,1])for(const ve of[-1,1])I(A,O(.007,2.069,.062*he,.954+.062*ve),O(.007,2.305,.106*he,.954+.106*ve));z(-.118,.118,.954-.118,.954+.118,2.302,2.315),z(-.128,.128,.954-.128,.954+.128,2.314,2.329),I(A,O(.114,2.327),O(.077,2.418)),z(-.079,.079,.954-.079,.954+.079,2.416,2.423);const B=he=>{const ve=([L,ae])=>Array.from({length:10},(de,be)=>{const Qe=be*Math.PI/5;return P(L*Math.cos(Qe),.954-L*Math.sin(Qe),ae)});let me=ve(he[0]);for(const L of he.slice(1)){const ae=ve(L);I(A,me,ae),me=ae}A.horizontal(me.map(([L,,ae])=>[L,ae]),me[0][1])};B([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),B([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((d[0]+m[0])/2+.15*a.cx,(d[1]+m[1])/2+.15*a.cz,p/b,v/b,b,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const M=Mn,w=(S,k,A,P,z,I,C)=>t(S,M+k,M+A,P,z,I,C);w(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),w(e.painted,-.565,.565,1.925,2.04,.34,1.82),w(e.painted,-.63,.63,1.57,2.02,.055,.37),ro(e.painted,a,.055,M-.63,M+.63,1.57,2.02),ro(e.terra,a,.37,M-.657,M-.63,1.546,2.02),ro(e.terra,a,.37,M+.63,M+.657,1.546,2.02),ro(e.terra,a,.37,M-.63,M+.63,1.546,1.57),w(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[M-.564,M+.564,1.858,1.925],[M-.563,M+.563,1.882,1.925]);for(const S of[-.474,.438])w(e.painted,S,S+.036,1.822,1.929,1.403,2.486);w(e.painted,-.438,.438,1.823,1.927,2.429,2.487),ro(e.painted,a,2.429,M-.438,M+.438,1.823,1.925),ro(e.terra,a,1.365,M-.475,M+.475,1.805,1.925),ro(e.stucco,a,1.81,M-.565,M+.565,2.04,2.415),r(e.painted,2.485,2.585,[M-.6,M+.6,1.79,2.41],[M-.565,M+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){w(e.ironG,-.557,.557,1.606,1.629,S,S+.018),ro(e.ironG,a,S,M-.557,M+.557,1.606,1.629);for(const k of[-.548,.548])w(e.ironG,k-.01,k+.01,1.615,1.932,S,S+.018),ro(e.ironG,a,S,M+k-.01,M+k+.01,1.629,1.925)}const y=(S,k,A)=>{const[P,z]=H(a,M+S,k);return[P,A,z]};for(let S=0;S<11;S++){const k=(S-5)*.109,A=S%2===1,P=(C,se)=>{const te=A?20:1,O=(B,he)=>{const ve=Math.PI*(4*B/te+he/2+.25);return y(k+.013*Math.cos(ve),1.608+.013*Math.sin(ve),C+(se-C)*B/te)};for(let B=0;B<te;B++)for(let he=0;he<4;he++)e.ironG.quad(O(B,he),O(B+1,he),O(B+1,he+1),O(B,he+1))},z=.013*Math.SQRT1_2;if(e.ironG.horizontal(h0(a,M+k-z,M+k+z,1.608-z,1.608+z),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const I=(C,se,te)=>{const O=Math.PI*C/8;return y(k+(.045+se)*Math.cos(O),te,1.59+(.069+se)*Math.sin(O))};for(let C=0;C<16;C++){for(const se of[1.598,1.618]){const te=se===1.618?C:C+1,O=2*C+1-te;e.ironG.quad(I(te,.008,se),I(O,.008,se),I(O,-.008,se),I(te,-.008,se))}for(const se of[-.008,.008]){const te=se<0?C:C+1,O=2*C+1-te;e.ironG.quad(I(te,se,1.618),I(O,se,1.618),I(O,se,1.598),I(te,se,1.598))}}}b2(e),y2(e),M2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function S2(e,o){const s=new Wt,a=(n,h,f,c,i,l)=>{const[d,m]=H(o,Mn+n,(f+c)/2);s.obox(d,m,o.ax,o.az,h,c-f,i,l)};s.seed=-3,a(0,1.314,1.546,2.02,.37,.405),s.seed=-2,a(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){s.seed=0;for(const h of[n-.194,n+.194])a(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,h,h+.052);const f=Mn+n;h>1.404&&ro(s,o,h,f-.172,f+.172,1.852,1.896)}for(let h=0;h<22;h++){s.seed=1+h+(n>0?22:0);const f=1.456+.039*h+(h>=11?.052:0),c=(l,d,m)=>{const[p,v]=H(o,Mn+n+l*.174,1.852+d);return[p,f+m,v]},i=(l,d,m,p)=>s.quad(c(1,l,d),c(-1,l,d),c(-1,m,p),c(1,m,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const t=Ht({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Mn};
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
}`}),r=new Lt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function P2(e,o){const{from:s,to:a}=oo.lane,t=w0(s,[a[0]-s[0],a[1]-s[1]]);S2(e,t),z2(e);const r=(k,A,P)=>{const[z,I]=H(t,k,A);return new R(z,P,I)},n=Te(2461),h=new Wt,f=[],c=[],i=new R(0,1,0),l=(k,A,P,z)=>{const I=A.clone().sub(k).normalize(),C=new R(-t.cx,0,-t.cz).cross(I).normalize(),se=I.clone().cross(C),te=(he,ve,me)=>{const L=me*Math.PI/3;return he.clone().addScaledVector(C,ve*Math.cos(L)).addScaledVector(se,ve*Math.sin(L)).toArray()},O=k.clone().addScaledVector(I,-P*.55),B=A.clone().addScaledVector(I,z*.55);for(let he=0;he<6;he++)h.quad(te(O,P,he),te(O,P,he+1),te(B,z,he+1),te(B,z,he))},d=(k,A,P=!1)=>{l(k,A,.007,.002);for(let z=0;z<9;z++){const I=k.clone().lerp(A,.2+.1*z),C=z*2.4+n()*.5,se=new R(Math.cos(C),n()-(P?.87:.53),Math.sin(C)).normalize(),te=new xs().setFromUnitVectors(i,se);te.multiply(new xs().setFromAxisAngle(i,n()*Math.PI));const O=P?.072+.057*n():.061+.047*n();f.push(new $0().compose(I,te,new R(O,O,O))),c.push((P?new He(.046,.064,.031):new He(.066,.147,.031)).multiplyScalar(.58+n()*.83))}},m=(k,A,P)=>{const z=new Vs(k),I=6*(k.length-1),C=z.getPoints(I),se=new R(-t.cx,0,-t.cz),te=C.map((O,B)=>{const he=z.getTangent(B/I),ve=se.clone().cross(he).normalize(),me=he.clone().cross(ve),L=jt.lerp(A,P,B/I)*(1+.06*Math.cos(1.2*B));return Array.from({length:10},(ae,de)=>{const be=de*Math.PI/5+.016*B,Qe=L*(1+.09*Math.cos(3*be+.13*B));return O.clone().addScaledVector(ve,Qe*Math.cos(be)).addScaledVector(me,Qe*Math.sin(be)).toArray()})});for(let O=1;O<te.length;O++){const B=te[O-1],he=te[O];for(let ve=0;ve<10;ve++)h.quad(B[ve],B[(ve+1)%10],he[(ve+1)%10],he[ve])}for(const O of[0,I]){const B=z.getTangent(O/I).multiplyScalar(O?1:-1).toArray(),he=h.vertex(C[O].toArray(),B,0,0),ve=te[O].map(me=>h.vertex(me,B,me[0],me[2]));for(let me=0;me<10;me++){const L=(me+1)%10;h.tri(he,ve[O?me:L],ve[O?L:me])}}return C},p=r(28.264,1.861,.961),v=m([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),p,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),b=[m([p,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),m([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),m([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),m([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],M=(k,A)=>{const P=k.clone().add(A),[z,I]=tt(t,P.x,P.z);d(k,r(Math.min(z,28.31-.035*Math.sin(7*P.y)**2),Math.min(I,1.759),P.y),!0)};for(const k of b)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],z=new R((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);M(P,z.addScaledVector(new R(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),z=r(A,P,.15),I=r(A,P,.35+n()*.09);l(z,I,.016,.011);for(let C=0;C<11;C++){const se=C*2.4+n()*.3,te=r(A+.105*Math.cos(se),P+.15*Math.sin(se),.43+n()*.21);d(z.clone().lerp(I,.35+.065*C),te)}}for(const k of[v[13],v[16],v[36],v[47],b[0][16],b[0][21],b[0][24],b[1][12],b[2][14],b[2][22],b[3][14],b[4][10]])for(const A of[-.085,.093])M(k,new R(.17*(n()-.5),.24*n()-.113,A));const w=new Wo;w.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const y=new i1(w,o.leaves,f.length);f.forEach((k,A)=>{y.setMatrixAt(A,k),y.setColorAt(A,c[A])});const S=new Lt(h.build(),Dn(new He(.2,.15,.11),"elena-fork-bark"));S.name="elena-grille-cane",y.name="elena-grille-leaves";for(const k of[S,y])k.castShadow=k.receiveShadow=!0,e.add(k)}function A2(e,o){const s=Te(2446),a=o(e.bark),t=o(Ht({key:"e1-garden",params:{side:No},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=d1(s,.65,(d,m,p,v,b)=>D0(a,d,m,p,v,b),(d,m,p,v,b,M,w)=>{const y=new R(-Math.sin(m),0,Math.cos(m)).multiplyScalar(v*.5),S=d.clone().add(new R(Math.cos(m)*p,b-M,Math.sin(m)*p)),k=d.clone().lerp(S,.48);k.y+=M*.26,t.seed=w,t.quad(io(d),io(k.clone().add(y)),io(S),io(k.sub(y)))}),{pollardedTree:n,floweringShrub:h,lantern:f}=w1.furtherNorthLawn,c=bt(n.s,n.o,s0+1.78);D0(a,bt(n.s,n.o,s0),c,.21,.16,9);for(let d=0;d<7;d++){const m=bt(n.s+.48*Math.cos(d*2.4),n.o+.46*Math.sin(d*2.4),s0+2.25+s()*.44);D0(a,c,m,.11,.064,8),r.shrub(m,d,.42,.21)}r.shrub(bt(h.s,h.o,s0),h.s,h.height,h.radius,1.2);for(const d of[-1,1])r.climber(bt(104.2+d*.83,-4.35,s0),bt(104.2+d*.76,-4.38,1.43),bt(104.2+d*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);D0(i,bt(f.s,f.o,s0),bt(f.s,f.o,f.height+s0),.048,.033,10),D0(i,bt(f.s,f.o,f.height+s0),bt(f.s,f.o,f.height+s0+.08),.09,.2,8),D0(o(e.ceramicWhite),bt(f.s,f.o,f.height+s0+.08),bt(f.s,f.o,f.height+s0+.35),.15,.21,8),D0(i,bt(f.s,f.o,f.height+s0+.35),bt(f.s,f.o,f.height+s0+.55),.26,.017,8);const l=o(e.timberGreen);for(const d of w1.candelabraCacti.items){const m=bt(d.s,d.o,.88);D0(a,bt(d.s,d.o,-.36),m,d.trunkRadius,d.trunkRadius*.68,9);for(let p=0;p<22;p++){const v=p*2.4,b=(.12+.32*s())*d.spread,M=d.s+Math.cos(v)*b,w=d.o+Math.sin(v)*b*.68,y=bt(M,w,1.5+s()*.61),S=bt(M,w,d.height-.9*s());D0(l,m,y,.105,.086,6),D0(l,y,S,.091,.045,6);const k=bt(M+.19*Math.cos(v),w+.19*Math.sin(v),y.y+.35);D0(l,y,k,.071,.056,6),D0(l,k,bt(M+.19*Math.cos(v),w+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return r}const T2=()=>Ht({key:"e1-clay",surface:er+`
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
}`});function E2(e,o){const s=new Io;s.name="E1";const a=new Map;function t(p){return a.has(p)||a.set(p,new Wt),a.get(p)}function r(p,v,b){const[M,w]=bo(p,v);return[M,b,w]}function n(p,v,b,M,w,y,S,k=S){jo(t(p),[r(v,M,S),r(v,w,S),r(b,w,k),r(b,M,k)],0,y)}const h=t(o),f=[[Qs,0],[Qs+.5,-.012],[90.8,-.012],[93.1,s0-.014],[128,s0-.014],[130,0]];for(let p=1;p<f.length;p++){const[v,b]=f[p-1],[M,w]=f[p];h.quad(r(v,-6,0),r(v,-5,b),r(M,-5,w),r(M,-6,0)),h.quad(r(v,-5,b),r(v,2,b),r(M,2,w),r(M,-5,w)),h.quad(r(v,2,b),r(v,3,0),r(M,3,0),r(M,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const c=T2();n(c,Qs,vn,-.95,.95,-.4,0),n(c,vn,zn,gn,.95,-.4,0,s0);for(const[p,v]of[vn,qs[1],qs[0]].entries()){const b=[qs[1],qs[0],zn][p],M=Xs((v+b)/2,-.4);n(e.stucco,v,b,-.95,gn,-.4,M-.032);const w=p===2?b:b-.085;n(c,v,w,-.95,gn,M-.032,M),w<b&&n(e.junctionStone,w,b,-.95,gn,M-.032,M)}n(c,zn,96.6,-.95,.95,-.4,s0),n(c,94.6,96.6,-2,-.95,-.4,s0),n(c,96.6,128,-.95,.95,-.4,s0),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,s0);const i=Ma.gardenWall;n(e.stucco,...Hs(i.s),-4.76,-4.54,-.4,s0+i.heightStart,s0+i.heightEnd),n(e.stucco,...Hs(i.s),-4.23,-4.07,-.4,s0+.15,s0+.38),n(e.stucco,Qs,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Xs(93,.6));for(const p of[83.5,90]){n(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)n(e.timber,p-.45+v*.114,p-.344+v*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const v=i.door.s-.575+p*.048,b=M=>Math.sqrt(Math.max(0,M*M-(v+.024-i.door.s)**2));n(e.painted,v,v+.048,-4.55,-4.46,s0,s0+1.58+b(.58)),Math.abs(v+.024-i.door.s)<.46&&n(e.timberDark,v,v+.047,-4.47,-4.44,s0,s0+1.49+b(.46))}const l=A2(e,t);for(const p of O1.planters){const[v,b]=p.s;if(v<71||b>va)continue;const[M,w]=[...p.o].sort((k,A)=>k-A),y=k=>Math.max(Xs(k,M),Xs(k,w),Xs(k,.5))+p.height,S=[v,vn,...qs.slice().reverse(),b].filter(k=>k>=v&&k<=b);for(let k=1;k<S.length;k++){const A=S[k-1],P=S[k];n(e.painted,A,P,M,w,-.4,y(A),y(P));const z=Math.min(.055,(w-M)*.2);n(e.soil,A+.025,P-.025,M+z,w-z,-.38,y(A)+.006,y(P)+.006);const I=p.height>.3||p.id==="cervantes-alberto-corner-bed";I&&p.coping!=="brick"&&n(e.foliageCore,A+.008,P-.008,M+.074,w-.074,Math.min(y(A),y(P)),y(A)+.89,y(P)+.89);const C=Math.ceil((P-A)/.5);for(let se=0;se<C;se++){const te=(se+.5)/C,O=A+(P-A)*te,B=bt(O,(M+w)/2,y(A)*(1-te)+y(P)*te);l.shrub(B,O,p.coping==="brick"?.36:I?1.16:.44,Math.min(.315,(w-M)*.4),I?0:1.25)}}p.coping==="brick"&&n(e.terracotta,v,b,M-.015,M+.135,y(v),y(v)+.038)}const d=Ma.seatPillar;n(e.stucco,...Hs(d.s),-1.8,-.95,-.4,s0+d.seatHeight),n(e.stucco,...Hs(d.s),-1.8,-1.37,s0+d.seatHeight,s0+d.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,s0+d.pillarHeight,s0+d.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,s0+.54,s0+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,s0+.57,s0+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,s0+1.15,s0+1.36);const m=Ma.brickSteps;for(let p=0;p<m.risers;p++){const v=-.95-p*.28,b=s0+m.totalRise*(p+1)/m.risers;n(e.painted,...Hs(m.s),v-.28,v,-.4,b-.036);for(let M=0;M<6;M++){const w=m.s[0]+M*.126;n(e.terracotta,w,w+.124,v-.28,v+.015,b-.036,b)}}n(e.terracotta,...Hs(m.s),-2.18,-1.79,-.4,s0+m.totalRise);for(const[p,v]of a){const b=new Lt(v.build(),p);b.receiveShadow=!0,b.castShadow=p!==o,b.name="E1-"+p.name,s.add(b)}return s}function Hs(e){return[e[0],e[1]]}function I2({x0:e,x1:o,z0:s,z1:a}){const t=new gs([[e,-a],[e,-s],[o,-s],[o,-a]].map(([r,n])=>new O0(r,n)));return t.holes.push(new ti([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[h,f]=bo(r,n);return new O0(h,-f)}))),new oi(t).rotateX(-Math.PI/2)}function D2(e){const o=new Io;o.name="D2";const s=Ht({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function t(w){return a.has(w)||a.set(w,new Wt),a.get(w)}function r(w,y,S=ms(w)){const[k,A]=Ls(w,y);return[k,S,A]}const n=[[-70,2],[-2,2],[...ps(...bo(2,-1.03))],[...ps(...bo(2,1.03))],[2,6.49],[44,6.49],[...ps(...Jo(0,-1))],[...ps(...Jo(0,1))],[...ps(...Jo(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[y,S]=n[w-1],[k,A]=n[w];t(s).quadUV(r(y,-2.4),r(k,-2.4),r(k,A),r(y,S),[y,-2.4],[k,-2.4],[k,A],[y,S]),t(e.stucco).quad(r(y,S),r(k,A),r(k,A,0),r(y,S,0))}function h(w,y,S,k,A,P,z){const[I,C]=Ls((y+S)/2,(k+A)/2);t(w).obox(I,C,sa.ax,sa.az,S-y,A-k,P,z)}for(let w=-70;w<105;w++){const y=ms(w);h(e.painted,w,w+1,-2.46,-2.19,0,y+.12),h(e.stucco,w,w+1,-2.65,-2.4,y+.1,y+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),y+.4,y+1.96+.05*Math.sin(w))}const f=Te(2269),c=new i1(new Ro(1,1),e.foliageCore,352),i=new si;for(let w=0;w<16;w++){const y=-64+w*11+f()*3,S=6+f()*5;h(e.bark,y-.17,y+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const A=k*2.4,[P,z]=Ls(y+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));i.position.set(P,S-1.6+f()*3.6,z),i.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),i.rotation.set(.22*f(),A,.33*f()),i.updateMatrix(),c.setMatrixAt(w*22+k,i.matrix)}}c.name="D2-west-screen",c.castShadow=c.receiveShadow=!0,o.add(c);for(const[w,y]of[[-160,-24],[50,180]])t(e.lawn).quad(r(w,-35,-.12),r(y,-35,-.12),r(y,48,-.12),r(w,48,-.12));for(const[w,y]of[[-70,-2],[51,105]])t(e.lawn).quad(r(w,2),r(y,2),r(y,6.5),r(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const y=ms(w);if(h(e.painted,w,w+1,6.46,6.58,0,y+.1),w>=3&&w<40){const S=k=>ms(k)-.23*Gn((35.5-k)/16,0,1);jo(t(e.lawn),[r(w,6.58,y+.04),r(w+1,6.58,ms(w+1)+.04),r(w+1,9.1,S(w+1)),r(w,9.1,S(w))],0,0)}}for(const[w,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=ps(w,y),k=6.78,A=ms(S);h(e.stucco,S-.14,S+.14,k-.14,k+.14,A-.04,A+.052);const P=(z,I,C,se)=>h(z,S-I,S+I,k-I,k+I,A+C,A+se);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const z of[-.14,.14])for(const I of[-.14,.14])h(e.ironBlack,S+z-.013,S+z+.013,k+I-.013,k+I+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const y=(I,C,se)=>{const[te,O]=bo(I,C*w);return[te,se,O]},S=w<0?-2:2,k=y(2,1.08,.87),A=y(6.4,1.1,.94),P=r(S,6.49,.89),z=r(S,2,.87);if(w>0){const I=y(6.4,2.22,.938);jo(t(e.lawn),[k,P,I,A],0,0)}else jo(t(e.lawn),[z,k,A,P],0,0)}const[l,d]=ls,m=t(br());function p(w,y,S=ar(w,y)){const[k,A]=Jo(w,y);return[k,S,A]}const v=t(e.painted),b=t(Mr()),M=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<M.length;w++){const y=M[w-1],S=M[w],k=na(y),A=na(S);if(m.quadUV(p(k,y),p(A,S),p(d,S),p(d,y),[k,y],[A,S],[d,S],[d,y]),S<=3.6){const P=(z,I)=>p(z,I,.88-.001*z);b.quad(P(rn,y),P(rn,S),P(A,S),w===1?P(A,S):P(k,y))}for(const[P,z]of[[k-.1,A-.1],[d,d]]){const I=(C,se)=>p(C,se,.93);v.quad(I(P,y),I(z,S),I(z+.1,S),I(P+.1,y)),v.quad(p(P,y,0),p(z,S,0),I(z,S),I(P,y)),v.quad(I(P+.1,y),I(z+.1,S),p(z+.1,S,0),p(P+.1,y,0)),w===1&&v.quad(p(P,y,0),I(P,y),I(P+.1,y),p(P+.1,y,0)),w===M.length-1&&v.quad(I(z,S),p(z,S,0),p(z+.1,S,0),I(z+.1,S))}}jo(t(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),jo(t(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(l-.1,5.3,.83),p(l-.1,3.6,.83)],0,0),t(e.stucco).quad(p(l,5.3),p(l,5.3,0),p(d,5.3,0),p(d,5.3)),b.quad(p(0,3.6,.88),p(0,3.6,0),p(l-.1,3.6,0),p(l-.1,3.6,.88)),b.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,y]of a){const S=new Lt(y.build(),w);S.name="D2-"+w.name,S.receiveShadow=!0,S.castShadow=w!==s&&y!==m,o.add(S)}return o}function G2(e,o,s,a){const t=e.outline,r=t.length;function n(w,y){return t.map(([S,k],A)=>{const P=t[(A+r-1)%r],z=t[(A+1)%r],[I,C]=rs(S-w*Math.sign(z[1]-P[1]),k+w*Math.sign(z[0]-P[0]));return[I,y,C]})}const h=e.height,f=e.wall,c=h-.052,i=n(.012,0),l=n(.012,h-.04),d=n(0,h-.04),m=n(0,h),p=n(f,h),v=n(f,c);function b(w,y,S){for(let k=0;k<r;k++){const A=(k+1)%r;w.quad(y[k],S[k],S[A],y[A])}}b(o,i,l),b(s,l,d),b(s,d,m),b(s,m,p),b(o,p,v);function M(w,y,S){const k=y.map(A=>w.vertex(A,[0,S,0],A[0],A[2]));for(const[A,P,z]of da.triangulateShape(y.map(([I,,C])=>new O0(I,C)),[]))w.tri(k[A],k[S>0?z:P],k[S>0?P:z])}return M(a,v,1),M(o,i,-1),c}function q2(e,o,s,a){const{width:t,bottom:r,height:n,projection:h,bars:f,mid:c,frame:i}=e;function l(v,b,M,w,y,S,k){const A=(P,z)=>{const[I,C]=H(i,c+P,-z);return[I,k,C]};jo(v,[A(b,y),A(b,w),A(M,w),A(M,y)],k-S)}const d=t/2,m=h,p=r+n;l(a,-d-.07,d+.07,0,m+.035,r-.055,r),l(o,-d,d,0,.038,r,p);for(const v of[-d,0,d])l(o,v-.025,v+.025,.038,.073,r,p);for(let v=r+.045;v<p-.05;v+=.088)for(const b of[-1,1]){const M=b*d/2;l(o,M-d/2+.028,M+d/2-.028,.038,.06,v,v+.078)}for(let v=0;v<f;v++){const b=-d+v*t/(f-1);l(s,b-.012,b+.012,m-.012,m+.012,r,p)}for(const v of[-1,1]){const b=v*d;l(s,b-.012,b+.012,m/2-.012,m/2+.012,r,p);for(const M of[r+.04,r+.48,p-.1])l(s,b-.016,b+.016,.065,m-.012,M,M+.03)}for(const v of[r+.04,r+.48,p-.1])l(s,-d-.025,d+.025,m+.012,m+.04,v,v+.03)}function C2(e,o){const s=new Io;s.name="MP2";const a=new Map;function t(i){return a.has(i)||a.set(i,new Wt),a.get(i)}const r=new Wt,n=t("bark");function h(i,l,d,m,p,v,b){const M=new R(Math.cos(l),0,Math.sin(l)),w=new R(-M.z,0,M.x);r.seed=b;const y=(S,k)=>io(i.clone().addScaledVector(M,d*S).addScaledVector(w,m*k).add(new R(0,p*S-v*S*S-.26*m*Math.abs(k),0)));for(const S of[-1,1])r.quad(y(0,0),y(.48,0),y(.48,S),y(0,S*.03)),r.quad(y(.48,0),y(1,0),y(1,S*.035),y(.48,S))}for(const i of Ai){const l=G2(i,t("stucco"),t("coping"),t("soilMound")),d=i.planting;for(let m=0,p=d.along[0];p<=d.along[1]+1e-6;p+=d.spacing,m++){const v=Te(Ts(i.id+"-"+m)),[b,M]=rs(p,d.across),w=new R(b,l-.009,M);if(d.kind==="mixed"&&m%2)for(let y=0;y<30;y++)h(w,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=d1(v,o,(k,A,P,z,I)=>D0(n,k,A,P,z,I),h),S=d.scale*(i.id==="south-lane-right-far-bed"&&m===0?.42:.68);y.shrub(w,v()*6.28,d.scale*d.heightScale*(.93+.16*v()),S)}}}for(const i of sr)q2(i,t("timberDark"),t("ironBlack"),t("terracotta"));const f=Ht({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=No;function c(i,l,d){const m=new Lt(l.build(),d);m.name="MP2-"+i,m.castShadow=m.receiveShadow=!0,s.add(m)}c("leaves",r,f);for(const[i,l]of a)c(i,l,e[i]);return s.userData.dispose=()=>{s.removeFromParent();for(const i of s.children)i instanceof Lt&&i.geometry.dispose();f.dispose()},s}const Qa=.026,Ar=46,zs=Ar*Qa/2;function _2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const a=s.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const t=new ua(s);t.colorSpace=c1;const r=ia(t,new He(.95,.94,.89),"W1-letters"),n=[],h=[],f=[];let c=13.21,i=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){c-=.09;continue}a.fillText(m,(i+.5)*116,149,88),o("ironBlack",c-.04,c+.04,.97,.991,1.976,2.15);for(const[v,b]of[[0,1],[1,1],[0,0],[1,0]])n.push(...io(bt(c+(.5-v)*.079,.968,2.063+(b-.5)*.167))),h.push((i+v)*116/1536,b);const p=i*4;f.push(p,p+2,p+1,p+2,p+3,p+1),c-=.085,i++}const l=new Wo;l.setAttribute("position",new G0(n,3)),l.setAttribute("uv",new G0(h,2)),l.setAttribute("aSeed",new G0(new Array(n.length/3).fill(0),1)),l.setIndex(f),l.computeVertexNormals(),r.side=No;const d=new Lt(l,r);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function j2(e,o,s,a){const t=s("ironBlack"),r=s("ironGreen");function n(c,i,l,d){const m=d/2;o("lanternPane",c-m*.82,c+m*.82,i-m*.82,i+m*.82,l,l+d*1.32);for(const v of[-1,1])for(const b of[-1,1]){const M=bt(c+v*m*.78,i+b*m*.78,l),w=bt(c+v*m,i+b*m,l+d*1.35);D0(t,M,w,.01),D0(t,w,bt(c,i,l+d*1.87),.018)}o("ironBlack",c-m*.86,c+m*.86,i-m*.86,i+m*.86,l-.014,l+.014),o("ironBlack",c-m*1.15,c+m*1.15,i-m*1.15,i+m*1.15,l+d*1.31,l+d*1.36);const p=(v,b,M)=>io(bt(c+(v===0||v===3?-b:b),i+(v<2?-b:b),l+d*M));for(let v=0;v<4;v++){const b=(v+1)%4;t.quad(p(b,m*1.15,1.36),p(v,m*1.15,1.36),p(v,.018,1.86),p(b,.018,1.86))}D0(t,bt(c,i,l+d*1.72),bt(c,i,l+d*2.07),.035,.012)}function h(c,i,l,d,m){const p=c-l/2,v=c+l/2;o("painted",p-.055,v+.055,i-.19,i+.08,d-.19,d),o("terracotta",p-.05,v+.05,i-.205,i+.12,d,d+.032),o("painted",p-.07,v+.07,i-.18,i+.08,m,m+.085),o("painted",p-.105,v+.105,i-.21,i+.04,m+.085,m+.14);const b=Math.round(l/.109);for(let M=0;M<=b;M++){const w=p+M*l/b;o("ironGreen",w-.009,w+.009,i-.169,i-.15,d+.03,m)}for(const M of[d+.08,d+.48,d+.56,m-.55,m-.47,m-.04]){o("ironGreen",p-.012,v+.012,i-.178,i-.153,M,M+.021);for(const w of[p,v])o("ironGreen",w-.011,w+.011,i-.16,i+.06,M,M+.021)}}a.forEach(({s:c,face:i,width:l,sill:d,head:m},p)=>{if(p)for(const b of[-1,1]){const M=c+b*l*.25;o("timberBench",M-l*.245,M+l*.245,i+.077,i+.122,d,m);for(const w of[-1,1]){const y=M+w*(l*.25-.032);o("timberDark",y-.029,y+.029,i+.047,i+.079,d,m)}for(let w=d+.09;w<m-.05;w+=.055)o("timberDark",M-l*.25+.061,M+l*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){o("timberBench",c-.405,c+.405,i+.092,i+.122,d,m),o("timber",c-.322,c+.322,i+.07,i+.092,d+.092,m-.1),o("timberBench",c-.295,c+.295,i+.062,i+.07,d+.123,m-.128);for(const M of[-1,1]){const w=c+M*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,d,m)}for(let M=0;M<48;M++){const w=c-.48+M*.02;o("painted",w,w+.02,i-.064,i+.014,d-.15-.045*Math.sin(Math.PI*(M%12)/12),d)}o("terracotta",c-.5,c+.5,i-.052,i+.119,d-.044,d+.011);for(const M of[-1,1]){const w=c+M*(l/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,d-.14,m+.043)}const b=[[c-zs,m]];for(let M=0;M<Ar;M++){const w=M*Qa-zs,y=c+((M+1)*Qa-zs),S=2.59+.122*Math.cos(5.1*w);b.push([c+w,S],[y,S]),o("painted",c+w,y,.804,1.32,S-.006,S+.065),o("coping",c+w,y,.846,.99,S-.043,S-.005)}b.push([c+zs,m]),Ka(s("stucco"),Ws,.985,1.26,b);return}o("stucco",c-l/2,c+l/2,i,i+.047,d,d+.49),o("stucco",c-l/2,c+l/2,i,i+.047,m-.23,m),o("terracotta",c-l/2,c+l/2,i-.02,i+.06,d+.49,d+.515),o("stucco",c-l/2-.035,c+l/2+.035,i-.148,i+.005,0,d-.19),o("painted",c-l/2-.05,c+l/2+.05,i-.175,i-.14,0,.756),h(c,i,l,d,m),o("timberDark",c-.48,c+.48,i-.011,i+.025,4.18,5.54),h(c,i,.96,4.18,5.54);const v=c+.99;o("ironBlack",v-.05,v+.05,i-.045,i+.02,2.42,2.86),D0(t,bt(v,i,2.56),bt(v,i-.45,2.56),.017);for(let b=0;b<22;b++){const M=w=>bt(v,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));D0(t,M(b*.237),M((b+1)*.237),.008)}for(const b of[.093,.303]){const M=w=>bt(v,i-b+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)D0(t,M(.3*w),M(.3*(w+1)),.006)}n(v,i-.44,2.565,.225)}),_2(e,o);for(const[c,i,l]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",c,i,l-.032,l,3.52,3.6),o("stucco",c,i,l-.12,1.93,6.23,6.36),o("coping",c,i,l-.19,l-.12,6.29,6.36);const d=Math.ceil((i-c)/.166);for(let m=0;m<d;m++){const p=c+(m+.5)*(i-c)/d;D0(s("roof"),bt(p,l-.2,6.39),bt(p,1.95,6.54),.083,.071,10)}}D0(s("painted"),bt(19.63,1.046,.59),bt(19.63,1.046,6.28),.044);for(const c of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,c,c+.029),D0(r,bt(19.63,1.046,c),bt(19.63,1.046,c+.029),.05,.05,10);for(let c=0;c<30;c++){const i=-1.93+c*.031,l=2.02+.14*Math.sin(c*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,l),o("painted",8.8,9.2,i,i+.031,l-.01,l+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),D0(r,bt(9.58,-1.88,1.05),bt(9.58,-1.88,3.58),.057,.034,10),D0(r,bt(9.58,-1.88,1.05),bt(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let c=0;c<=30;c++){const i=-.905+c*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let c=0;c<3;c++)for(let i=0;i<2;i++)o("ironBlack",10.11+c*.06,10.14+c*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function f(c,i,l,d,m,p){const v=(w,y)=>io(bt(w,y,Js(w)+p)),b=[v(i,d),v(i,m),v(l,m),v(l,d)];s(c).quad(b[0],b[1],b[2],b[3]);const M=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const y=b[w],S=b[(w+1)%4];s(c).quad([y[0],y[1]-M,y[2]],[S[0],S[1]-M,S[2]],S,y)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let c=0;c<19;c++)f("terracotta",8.535+.018*c,8.539+.018*c,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[c,i,l,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=i-d/2,p=i+d/2,v=c-l/2,b=c+l/2;if(f("ironBlack",v,b,m,p,.003),f(c<15?"coping":"ironGreen",v+.012,b-.012,m+.012,p-.012,.005),c>15){for(let M=m+.025;M<p-.018;M+=.016)f("ironBlack",v+.018,b-.018,M,M+.005,.0065);if(c<29)for(let M=v+.025;M<b-.018;M+=.022)f("ironBlack",M,M+.004,m+.018,p-.018,.0075);for(const M of[-.019,.019])f("ironBlack",c-.01,c+.01,i+M-.015,i+M+.015,.009)}else f("ironBlack",c-.013,c+.013,i-.011,i+.011,.007)}}const L1=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function W2(e,o){const s=new Io;s.name="W1";const a=new Map;function t(p){return a.has(p)||a.set(p,new Wt),a.get(p)}const r=(p,v,b)=>{const[M,w]=p===ma?l1(v):bo(p,v);return[M,b,w]},n=(p,v,b,M,w,y,S)=>{if(p==="coping"){jo(t(p),[r(v,M,S),r(v,w,S),r(b,w,S),r(b,M,S)],S-y);return}const[k,A]=bo((v+b)/2,(M+w)/2);y>0&&t(p).quad(r(v,M,y),r(b,M,y),r(b,w,y),r(v,w,y)),t(p).obox(k,A,Ws.ax,Ws.az,b-v,w-M,y,S)};function h(p,v,b,M=!0){const w=new Lt(v.build(),b);w.name=p,w.receiveShadow=!0,w.castShadow=M,s.add(w)}const f=new Wt;for(let p=1;p<on.length;p++){const[v,b]=on[p-1],[M,w]=on[p],y=p===4?1.12:1.03;f.quad(r(v,-y,b),r(v,y,b),r(M,y,w),r(M,-y,w));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=y*S,A=[r(v,k,0),r(M,k,0),r(M,k,w),r(v,k,b)];S<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const c=t("stucco");f.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),c.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,v,b,M){c.quad(r(p,v,0),r(p,b,0),r(p,b,M),r(p,v,M))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const v=p<0?-1.08:.99,b=v+.09,M=t("painted"),w=Js(2)+.023,y=Js(6.4)+.023;M.quad(r(2,v,w),r(2,b,w),r(6.4,b,y),r(6.4,v,y));for(const[S,k,A]of[[2,6.4,b],[6.4,2,v]])M.quad(r(S,A,0),r(k,A,0),r(k,A,Js(k)+.023),r(S,A,Js(S)+.023));M.quad(r(2,v,0),r(2,b,0),r(2,b,w),r(2,v,w)),M.quad(r(6.4,b,0),r(6.4,v,0),r(6.4,v,y),r(6.4,b,y))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const l=(p,v,b,M)=>({left:bo(p,v),right:bo(p,b),base:0,top:M});C1(t("painted"),[l(11.5,-.99,-.91,.707),l(24.95,-.99,-.91,.707),l(25.78,-.878,-.758,.8)]),C1(t("soil"),[l(11.5,-1.9,-.94,.69),l(24.95,-1.9,-.94,.69),l(25.78,-1.9,-.82,.69),l(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(p,v,b,M){const{s:w,face:y,width:S,sill:k,head:A}=L1[p],P=w-S/2,z=w+S/2,I=p===0?1.26:1.91;p===0?Ka(t("stucco"),Ws,y,I,[[v,0],[b,0],[b,M],[w+zs,M],[w+zs,A],[z,A],[z,k],[P,k],[P,A],[w-zs,A],[w-zs,M],[v,M]]):Ka(t("stucco"),Ws,y,I,[[v,0],[b,0],[b,M],[v,M]],[[[P,k],[z,k],[z,A],[P,A]]]),n("timberDark",P,z,y+.12,y+.18,k,A),p&&n("painted",v,b,y-.05,y,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new Lt(new zo(.48,1.05,ys.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(ys.x,ys.soil/2,ys.z),m.receiveShadow=!0,s.add(m),j2(s,n,t,L1),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(p=>{var v;p instanceof Lt&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((v=p.material.map)==null||v.dispose(),p.material.dispose()))})};for(const[p,v]of a)h("W1-"+p,v,e[p]);return s}const Is=.051;function R2(e){const o=new Io;o.name="Eva-steps",o.position.set(Eo.ox,0,Eo.oz),o.rotation.y=Math.atan2(-Eo.az,Eo.ax);const s=new Wt,a=new Wt,[t,r]=n0.across;n0.risers.forEach((f,c)=>{const i=n0.risers[c+1]??n0.end,l=.5*(c+1)/n0.risers.length,d=l-Is;s.box(f,0,t,i,d,r),a.box(f,d,t,f+Is,l,r),a.quad([f+Is,d,t],[f+Is,l,t],[i,l,t],[i,d,t]),a.quad([i,d,r],[i,l,r],[f+Is,l,r],[f+Is,d,r]),a.quad([i,d,t],[i,l,t],[i,l,r],[i,d,r])});function n(f,c,i){const l=(v,b)=>s.vertex([v,b,f],[0,0,i],v,b),d=l(0,0),m=l(c,0),p=l(c,.5*c/n0.end);s.tri(d,i>0?m:p,i>0?p:m)}n(-.64,n0.end,-1),n(t,n0.risers[0],1);for(const[f,c]of[[-1.05,-.64],[r,1.05]])s.quad([n0.end,0,f],[n0.end,0,c],[n0.end,.5,c],[n0.end,.5,f]);const h=Ht({key:"eva-stone",surface:`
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
}`});for(const f of[new Lt(s.build(),e.painted),new Lt(a.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const la=Fa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),L2="elena-south-lawn-west-wall",Ds=(e,o)=>w0(e,[o[0]-e[0],o[1]-e[1]]),ta=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ds(e){return(o,s,a,t,r,n,h)=>{const[f,c]=H(e,(s+a)/2,(t+r)/2);o.obox(f,c,e.ax,e.az,Math.abs(a-s),Math.abs(r-t),n,h)}}function _a(e,o,s,a){for(let t=1;t<o.length;t++){const r=o[t-1],n=o[t];ds(Ds(r,n))(e,-.012,ta(r,n)+.012,-s/2,s/2,0,a)}}function ja(e,o,s,a,t=!1,r=!1,n){const h=s/2,f=Math.min(.02,h*.68),c=o.map(([m,p])=>new O0(m,p)),i=[],l=(m,p,v=0)=>{const b=[];n!==void 0&&(v=Math.max(v,n-a));const M=(w,y,S,k)=>b.push(e.vertex([m.x-p.y*w,y>0?y+v:0,m.y+p.x*w],[-p.y*S,k,p.x*S],w,y));M(-h,0,-1,0);for(const w of[-1,1])for(let y=0;y<=5;y++){const S=(w<0?y:5-y)*Math.PI/10;M(w*(h-f+f*Math.cos(S)),a-f+f*Math.sin(S),w*Math.cos(S),Math.sin(S))}M(h,0,1,0),i.push(b)},d=c.length;c.forEach((m,p)=>{const v=m.clone().sub(c[(p+d-1)%d]).normalize(),b=c[(p+1)%d].clone().sub(m).normalize();if(!t&&(p===0||p===d-1)){if(l(m,p===0?b:v,r&&p===0?Yt:0),r&&p===0){const k=tt(st,m.x,m.y)[0],A=b.x*st.ax+b.y*st.az;l(m.clone().addScaledVector(b,(po-k)/A),b,Yt)}return}const M=Math.atan2(v.cross(b),v.dot(b));if(Math.abs(M)<.001){l(m,b);return}const w=h+.006,y=m.clone().addScaledVector(v,-w*Math.tan(Math.abs(M)/2)),S=y.clone().addScaledVector(new O0(-v.y,v.x),Math.sign(M)*w);for(let k=0;k<=10;k++){const A=M*k/10,P=y.clone().rotateAround(S,A),z=r&&p===1?Yt*tt(st,P.x,P.y)[0]/po:0;l(P,new O0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),z)}}),t&&i.push(i[0]);for(let m=1;m<i.length;m++){const p=i[m-1],v=i[m];for(let b=1;b<p.length;b++)e.tri(p[b-1],p[b],v[b]),e.tri(p[b-1],v[b],v[b-1])}if(!t)for(const m of[i[0].slice().reverse(),i[i.length-1]]){const p=m.map(M=>e.pos.slice(M*3,M*3+3)),v=new R().subVectors(new R(...p[1]),new R(...p[0])).cross(new R().subVectors(new R(...p[p.length-1]),new R(...p[0]))).normalize(),b=p.map(M=>e.vertex(M,[v.x,v.y,v.z],0,M[1]));for(let M=2;M<b.length;M++)e.tri(b[0],b[M-1],b[M])}}function Tr(e){const o=I0.steps[0],s=.14,[a,t]=tt(e,...H(st,0,.85)),r=o.width/2+s/2,n=o.front+s/2;return{width:s,end:a,far:t,near:n,bend:r,shoulder:a-s,start:r+.15}}function F2(e){const{s:o,o:s}=ns.lamp,a=(r,n)=>H(Y0,o+r,s+n),t=(r,n,h=16,f=[0,0])=>{const c=n.map(([l,d])=>Array.from({length:h},(m,p)=>{const v=.081+(l-2.802)*.045/.333,b=(p+.5)*2*Math.PI/h,M=h===4?Math.SQRT2:1,[w,y]=a(d*M*Math.cos(b)+f[0]*v,d*M*Math.sin(b)+f[1]*v);return[w,l,y]})),i=(l,d)=>r.horizontal(c[l].map(([m,,p])=>[m,p]),n[l][0],d);i(0,!1);for(let l=1;l<c.length;l++)for(let d=0;d<h;d++){const m=(d+1)%h;r.quad(c[l-1][d],c[l][d],c[l][m],c[l-1][m])}i(c.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function N2(e,o,s,a,t){const r=new Wt;for(const ct of la)r.horizontal(ct,.098);const n=new Lt(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,s.add(n);const h=new Wt;for(const ct of Fa.borders){const Ut=ct.id==="cervantes-elena-lawn-1-curb",d0=Ut?[la[0][3],...ct.points]:ct.points;ja(h,d0,.106,.145,!1,Ut)}const f=Fa.regions.find(ct=>ct.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const ct of Ss.planters)ja(h,ct.ring,ct.wall,ct.height,!0);const c=w0(I0.origin,I0.along),{width:i,far:l,near:d,bend:m,shoulder:p,start:v}=Tr(c),b=.235,M=(I0.bed.height-b)*po/Yt,w=[H(st,5.02,.85),H(st,M,.85),H(c,p,l),H(c,v,d),H(c,m,d),H(c,m,I0.steps[0].back)];ja(h,w,i,b,!1,!0,I0.bed.height);const y=new Lt(h.build(),o.lawnLime);y.name="elena-lawn-lime",y.receiveShadow=y.castShadow=!0,s.add(y);const S=(ct,Ut,d0,u0,c0)=>{const lo=ds(ct),y0=Ut-d0/2,L0=Ut+d0/2,a0=Math.sign(c0);for(let $=0;$<10;$++){const K=y0+d0*$/10;lo(e.timberDark,K,K+d0/10-.004,c0,c0+a0*.033,.07,u0)}for(const $ of[y0-.09,L0])lo(e.painted,$,$+.09,c0,c0+a0*.085,0,u0+.12);lo(e.painted,y0-.1,L0+.1,c0,c0+a0*.12,u0,u0+.12),lo(e.terra,y0-.04,L0+.04,c0,c0+a0*.2,0,.1),lo(e.ironB,L0-.17,L0-.08,c0+a0*.03,c0+a0*.094,1,1.046)};for(const ct of An.walls.filter(Ut=>Ut.id.startsWith("elena-south-")))for(let Ut=1;Ut<ct.points.length;Ut++){const d0=ct.points[Ut-1],u0=ct.points[Ut],c0=Ds(d0,u0),lo=ta(d0,u0),y0=ct.thickness/2,L0=ds(c0),a0=ct.id==="elena-south-mouth-patio-wall"&&Ut===1,$=a0?.765:0,K=a0?.142:0;if(a0&&L0(e.painted,0,lo,-y0,y0,0,K),L0(e.painted,$,lo,-y0,y0,K,ct.height),L0(e.painted,$-.025,lo+.025,-y0-.03,y0+.03,ct.height,ct.height+.065),a0){const ie=y0+.03;e.painted.horizontal([H(c0,$-.025,-ie),H(c0,lo+.025,-ie),H(c0,lo+.025,ie),H(c0,$-.025,ie)],ct.height,!1)}for(const ie of ct.doors){const[fe]=tt(c0,ie.at[0],ie.at[1]);fe>0&&fe<lo&&S(c0,fe,ie.width,ie.height,-y0)}for(const ie of ns.climbers.filter(fe=>fe.wall===ct.id&&fe.segment===Ut-1)){const fe=ie.side==="west"?1:-1;t.push({p:H(c0,ie.from,fe*y0),q:H(c0,ie.to,fe*y0),n:[fe*c0.cx,fe*c0.cz],top:ie.height+.24,base:ie.height*.46})}if(ct.id===L2&&Ut===1){const ie=ns.sign;[...ie.plaques].reverse().forEach((fe,ze)=>{const[ge,xe]=H(c0,ie.from+ie.plaqueWidth/2+ze*(ie.plaqueWidth+ie.gap),-y0);a.push({x:ge,z:xe,y:ie.y,nx:-c0.cx,nz:-c0.cz,text:fe,w:ie.plaqueWidth,h:ie.plaqueHeight,darkTiles:!0})})}}for(const ct of ns.facade){const Ut=ds(Ds(ct.face[0],ct.face[1]));for(const d0 of ct.boxes)Ut(e.painted,d0.along[0],d0.along[1],-d0.out[1],-d0.out[0],d0.y[0],d0.y[1])}const k=Ss.planters.find(ct=>ct.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),F2(e);const{wall:A,pergola:P,steps:z}=$o,[I,C]=A.points,se=Ds(I,C);_a(e.painted,A.points,A.thickness,A.height),_a(e.painted,A.points,A.thickness+.05,.14),S(se,A.door.along,A.door.width,A.door.height,A.thickness/2);const[te,O]=P.points,B=Ds(te,O),he=ta(te,O),ve=ds(B),me=P.depth/2,L=P.width/2;for(const ct of[0,he])ve(e.ironG,ct-L/2,ct+L/2,-.05,.05,0,P.height),ve(e.ironG,ct-L,ct+L,-.08,.08,0,.18),ve(e.painted,ct-L,ct+L,-me,me,P.height-.1,P.height+.04);const ae=new gs;ae.moveTo(-.1,0),ae.quadraticCurveTo(he/2,.36,he+.1,0),ae.lineTo(he+.1,.13),ae.quadraticCurveTo(he/2,.49,-.1,.13),ae.closePath();const de=new Gs(ae,{depth:.094,bevelEnabled:!1,curveSegments:24});de.rotateY(-Math.atan2(B.az,B.ax));for(const ct of[-me,0,me-.094]){const Ut=new Lt(de,o.painted),[d0,u0]=H(B,0,ct);Ut.position.set(d0,P.height,u0),Ut.castShadow=Ut.receiveShadow=!0,s.add(Ut)}for(let ct=0;ct<=12;ct++){const Ut=ct/12,d0=P.height+.105+.18*(1-(2*Ut-1)**2);ve(e.timberDark,Ut*he-.022,Ut*he+.022,-me-.06,me+.06,d0,d0+.05)}const be=Ks.planter,Qe=e1;_a(e.painted,[...Qe,Qe[0]],be.wall,be.height),e.coir.horizontal(Qe,be.height-.025);const Ge=ds(Cn);Ge(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((ct,Ut)=>{const d0=z.risers[Ut+1]??z.end,u0=ss*(Ut+1)/z.count;Ge(e.painted,ct,d0,-.41,.41,0,u0),Ge(e.terra,ct+.065,d0,-.39,.39,u0,u0+.004)});const Gt=ds(Eo),t0=os.gatewayAlong,m0=os.opening/2,x0=.51+os.height;for(const ct of[-1,1]){Gt(e.painted,t0-.15,t0+.15,ct*m0,ct*(m0+os.pierWidth),0,x0);for(let Ut=0;Ut<=9;Ut++){const d0=t0-.95+Ut*.09;Gt(e.ironG,d0-.01,d0+.01,ct*.816,ct*.842,.54,x0-.08)}for(const Ut of[.54,.73,1.52,x0-.3,x0-.1])Gt(e.ironG,t0-.97,t0-.12,ct*.807,ct*.85,Ut,Ut+.03)}Gt(e.painted,t0-.15,t0+.15,-m0-os.pierWidth,m0+os.pierWidth,x0,x0+os.headHeight),Gt(e.painted,t0-.2,t0+.2,-m0-.33,m0+.33,x0+os.headHeight,x0+os.headHeight+.07);const b0=Ks.gateway,[q0,A0]=b0.points,C0=Ds(q0,A0),g0=ds(C0),Z0=Ds(Ks.lane.from,Ks.lane.to),B0=-tt(Z0,...q0)[1]/(C0.ax*Z0.cx+C0.az*Z0.cz),[so,K0]=b0.opening.map(ct=>B0+ct),co=b0.pier;g0(e.painted,0,so,-.125,.125,0,b0.height),g0(e.painted,K0,ta(q0,A0),-.125,.125,0,b0.height);for(const ct of[so-co.width,K0])g0(e.painted,ct,ct+co.width,-.37/2,co.depth/2,0,co.height);g0(e.painted,so,K0,-.125,.125,b0.height,co.height),g0(e.painted,so-.46,K0+.46,-.23,.23,co.height,co.height+.1);for(let ct=0;ct<14;ct++)g0(e.ironB,K0-.042,K0,.11+ct*.106,.126+ct*.106,.05,1.95);for(const ct of[.05,.88,1.92])g0(e.ironB,K0-.046,K0,.11,1.51,ct,ct+.04)}const e1=[...Ks.planter.ring,...$o.cap.ring.slice(1,-1).reverse()];function V2(e){const o=nt+.3,s=nt+In+.12,a=Us/2+.04;for(const{side:t,bays:r}of cn){const n=(h,f,c,i,l,d,m)=>{const[p,v]=H(Ve,(f+c)/2,t*(i+l)/2);h.obox(p,v,Ve.ax,Ve.az,c-f,l-i,d,m),d>0&&h.horizontal(h0(Ve,f,c,t*i,t*l),d,!1)};for(const h of r)n(e.stucco,h-a-.005,h+a+.005,o-.005,s+.005,is-.005,5.8),n(e.stucco,h-a-.005,h+a+.005,s-.06,s+.005,0,is);if(n(e.stucco,.003,1.02,o-.005,nt+1.005,is-.005,5.76),t>0){const h=(l,d,m,p,v)=>{const b=S=>[H(Ve,l-S,m-S),H(Ve,d+S,m-S),H(Ve,d+S,p+S),H(Ve,l-.012-S,p+S),H(Ve,l-.012-S,1.622),H(Ve,l-S,1.622)];let[M,w]=v[0],y=b(w);M>0&&e.painted.horizontal(y,M,!1);for(const[S,k]of v.slice(1)){const A=b(k);for(let P=0;P<y.length;P++){const z=(P+1)%y.length,[I,C]=y[P],[se,te]=y[z],[O,B]=A[z],[he,ve]=A[P];e.painted.quad([se,M,te],[I,M,C],[he,S,ve],[O,S,B])}M=S,y=A}e.painted.horizontal(y,M)};h(-.309,.035,nt-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,nt-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const f=l=>{const d=Math.max(0,l)*Math.PI/56,m=Math.max(0,l-6)/10,p=-.308+.033*m,v=.018-.033*m,b=nt-.07+.033*m,M=nt+.076;return[[p,b],[v,b],[v,M],[p-.019,M],[p-.019,1.648],[p,1.648]].map(([w,y])=>{const[S,k]=H(Ve,w,y*Math.cos(d));return[S,l<0?.91:1.72+y*Math.sin(d),k]})};let c=f(-1);const i=(l,d)=>{const[m,p,v,b,M,w]=l;d?(e.painted.quad(m,p,v,w),e.painted.quad(w,v,b,M)):(e.painted.quad(w,v,p,m),e.painted.quad(M,b,v,w))};i(c,!0);for(let l=0;l<=16;l++){const d=f(l);for(let m=0;m<d.length;m++){const p=(m+1)%d.length;e.painted.quad(c[p],c[m],d[m],d[p])}c=d}i(c,!1);continue}n(e.painted,-.32,.035,nt-.115,o+.018,0,.74),n(e.painted,-.33,.048,nt-.126,o+.028,.74,.776)}}class Go{constructor(o,s,a=!0){Ie(this,"mats",[]);Ie(this,"cols",[]);this.geo=o,this.mat=s,this.cast=a}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new i1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)s.setMatrixAt(a,this.mats[a]),s.setColorAt(a,this.cols[a]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function On(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],a=[],t=[];for(const[h,f]of o)s.push(h,f,-Math.abs(h)*.35),a.push(h/e+.5,f),t.push(0,0,1);const r=[];for(let h=1;h<o.length-1;h++)r.push(0,h,h+1);const n=new Wo;return n.setAttribute("position",new G0(s,3)),n.setAttribute("normal",new G0(t,3)),n.setAttribute("uv",new G0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function Wa(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],t=[];for(const[h,f]of s)a.push(h,f,-Math.abs(h)*o-f*f*.12),t.push(h/e+.5,f);const r=[];for(let h=1;h<s.length-1;h++)r.push(0,h,h+1);const n=new Wo;return n.setAttribute("position",new G0(a,3)),n.setAttribute("uv",new G0(t,2)),n.setIndex(r),n.computeVertexNormals(),n}function Ra(e=3){const o=[],s=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let c=0;c<=6;c++){const i=(c/6-.5)*1.6,l=1-Math.abs(i)*.3,d=n+i*.55;f.push([Math.cos(d)*l,Math.sin(d)*l,.25+Math.abs(i)*.1])}for(const c of f)o.push(c[0],c[2],c[1]),s.push(.5+c[0]*.5,.5+c[1]*.5);for(let c=1;c<f.length-1;c++)a.push(h,h+c,h+c+1)}const t=new Wo;return t.setAttribute("position",new G0(o,3)),t.setAttribute("uv",new G0(s,2)),t.setIndex(a),t.computeVertexNormals(),t}function U2(e=22,o=.75){const s=[],a=[],t=[],n=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),t.push(n,n+1,n+2,n,n+2,n+3);for(let f=0;f<e;f++){const c=(f/(e-1)-.5)*Math.PI*.892,i=Math.sin(c),l=Math.cos(c),d=o*(.94+.06*Math.cos(8.4*f)-.08*Math.abs(i)),m=s.length/3,p=b=>-b*b*(.14+.04*Math.sin(4*f))*(.6+Math.abs(c)),v=4;for(let b=0;b<=v;b++){const M=b/v,w=M*d,y=[.002,.01,.021,.023,.002][b],S=i*w,k=.55+l*w,A=p(M)+Math.abs(i)*.05*M;s.push(S-l*y,k+i*y,A,S,k,A+y*.52,S+l*y,k-i*y,A-y*.15),a.push(0,M,.5,M,1,M)}for(let b=0;b<v;b++)for(let M=0;M<2;M++){const w=m+b*3+M;t.push(w,w+1,w+4,w,w+4,w+3)}}const h=new Wo;return h.setAttribute("position",new G0(s,3)),h.setAttribute("uv",new G0(a,2)),h.setIndex(t),h.computeVertexNormals(),h}function $2(e=2.6,o=34){const s=[],a=[],t=[],r=c=>new R(0,e*(.42*Math.sin(c*Math.PI*.62)-.3*c*c),-c*e),n=c=>r(Math.min(1,c+.01)).sub(r(Math.max(0,c-.01))).normalize();{const i=s.length/3;for(let l=0;l<=14;l++){const d=l/14,m=r(d),p=.035*(1-d*.8);s.push(m.x-p,m.y+.01,m.z,m.x+p,m.y+.01,m.z),a.push(.45,d,.55,d)}for(let l=0;l<14;l++){const d=i+l*2;t.push(d,d+1,d+3,d,d+3,d+2)}}const h=new R(0,1,0);for(let c=0;c<o;c++){const i=.1+c/o*.88,l=r(i),d=n(i);for(const m of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((c*7+(m>0?3:0))%5)/5),v=new R(m*.78,.3-i*.35,0).addScaledVector(d,.5).normalize(),b=s.length/3,M=3;for(let w=0;w<=M;w++){const y=w/M,S=l.clone().addScaledVector(v,p*y).addScaledVector(h,-.22*p*y*y),k=.042*(1-y*.75);s.push(S.x-d.x*k,S.y-d.y*k,S.z-d.z*k,S.x+d.x*k,S.y+d.y*k+.004,S.z+d.z*k),a.push(0,y,1,y)}for(let w=0;w<M;w++){const y=b+w*2;t.push(y,y+1,y+3,y,y+3,y+2)}}}const f=new Wo;return f.setAttribute("position",new G0(s,3)),f.setAttribute("uv",new G0(a,2)),f.setIndex(t),f.computeVertexNormals(),f}const _s=new $0,Sn=new xs,vs=new ni,Pn=new R,js=new R;function Xe(e,o,s,a,t,r,n,h,f){vs.set(t,r,n,"YXZ"),Sn.setFromEuler(vs),Pn.set(o,s,a),js.set(h,h,h),_s.compose(Pn,Sn,js),e.add(_s,f)}function gt(e,o=0){return o===1?new He(u(e,.04,.075),u(e,.12,.2),u(e,.03,.055)):o===2?new He(u(e,.09,.15),u(e,.18,.27),u(e,.045,.08)):new He(u(e,.05,.11),u(e,.15,.27),u(e,.03,.065))}function Zo(e){return new He(u(e,.55,.78),u(e,.015,.05),u(e,.2,.36))}function B2(e,o,s,a,t=[]){var hn;const r=new Io;r.name="foliage";const n=Te(20261212),h=new Go(On(),e.leaves),f=new Go(On(.55),e.leaves),c=new Go(On(.7),e.leaves),i=new Go(Ra(3),e.bracts),l=new Go(Ra(5),e.bracts,!1),d=new Go(U2(),e.fronds),m=new Go($2(),e.fronds),p=new Go(Wa(.16),e.fronds),v=new Go(Wa(.05,.2),e.leaves,!1),b=[],M=[],w=new Go(Ra(3),e.bracts,!1),y=new Go(On(.5),e.bark,!1),S=new Go(Wa(.035,.15),e.leaves,!0),k=Te(4242),A=new Wt,P=[],z=[],I=[],C=[],se=[],te=[],O=Math.max(.3,s),B=(g,x,G,D,T,j,E,_,W=P)=>{const q=Math.hypot(D-g,T-x,j-G),N=new zo(_,E,q,7,1,!0);N.translate(0,q/2,0);const Z=new R(D-g,T-x,j-G).normalize();N.applyQuaternion(new xs().setFromUnitVectors(new R(0,1,0),Z)),N.translate(g,x,G),W.push(N)},he=(g,x)=>.055*Math.sin(18*g.x+13*g.y+22*g.z+x),ve=(g,x,G,D,T)=>{const j=new Ro(D,D>.3?2:1),E=j.getAttribute("position");for(let _=0;_<E.count;_++){const W=new R().fromBufferAttribute(E,_),q=1+he(W,g);E.setXYZ(_,W.x*q,W.y*q*T,W.z*q)}j.translate(g,x,G),b.push(j)},me=(g,x,G,D,T,j,E=h,_=.09,W,q=n)=>{ve(g,x,G,D*.94,.85);const N=Math.round(T*O);for(let Z=0;Z<N;Z++){const ee=q()*2-1,U=q()*Math.PI*2,Y=D*(.79+.14*Math.cbrt(q())),F=Math.sqrt(1-ee*ee)*Math.cos(U),J=Math.sqrt(1-ee*ee)*Math.sin(U),X=g+F*Y,Q=x+ee*Y*.85,oe=G+J*Y;if(!(Q<.02))if(W&&q()<W.frac)Xe(W.sc,X,Q,oe,q()*6,q()*6,q()*6,W.size*u(q,.7,1.3),W.col());else{const re=Math.atan2(F,J);Xe(E,X,Q,oe,Math.acos(Math.max(-1,Math.min(1,ee)))+u(q,-.5,.5),re+u(q,-.6,.6),u(q,-.6,.6),_*u(q,.75,1.25),gt(q,j))}}};for(const g of t){const x=g.hall?uo([h.mats,h.cols,b]):void 0;me(g.x,g.y,g.z,g.r,Math.round(g.n*1.6),1,h,.092,g.flower==="red"?{col:()=>new He(.72,u(n,.01,.05),.03),frac:.14,sc:l,size:.032}:void 0),x==null||x()}const L=Te(2520),ae=g=>{const x=g<0,G=Te(x?25202519:26902520),D=(q,N,Z)=>{const[ee,U]=H(Ve,8.25+q,g+N);return new R(ee,Ye+Z,U)},T=(q,N,Z)=>(B(q.x,q.y,q.z,N.x,N.y,N.z,Z,Z*.58),N),j=[],E=x?[[-.105,-.271,1.18],[.13,-.2,.915],[-.126,-.1,1.217],[.15,.006,1.05],[-.093,.204,1.26],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.055,1.114],[-.104,.15,1.152],[-.06,.296,1.187],[.084,.24,.866]];for(const[q,N,Z]of E){const ee=D(.31*q,.34*N,.425),U=T(ee,D(.59*q,.59*N,.52+(Z-.72)*.355),u(G,.012,.022)),Y=T(U,D(q,N,Z),.011);for(let F=0;F<7;F++){const J=F*2.4+G(),X=u(G,-.11,.12),Q=U.clone().lerp(Y,u(G,.1,.72)),oe=D(q+.096*Math.cos(J),N+.135*Math.sin(J),Math.max(.709,Z+X));j.push([Q,T(Q,oe,.0045)])}}const _=new R,W=D(0,0,0);for(let q=0;q<1450*O;q++){const[N,Z]=j[Math.floor(L()*j.length)];_.lerpVectors(N,Z,.15+.85*(.83*L()+.17*L()));const ee=Math.atan2(_.x-W.x,_.z-W.z)+u(L,-1.22,1.22),U=jt.smoothstep(_.y-Ye,x?.89:.84,x?1.32:1.142),Y=u(L,.58,2.68)-.32*U,F=gt(L,1).multiplyScalar(u(L,.34,.69)+U*.15);F.r*=1.36+.54*U,F.b*=.91;const J=(.575-Math.hypot(_.x-W.x,_.z-W.z))/1.094;Xe(h,_.x,_.y,_.z,Y,ee,u(L,-1.19,1.19),Math.min(u(L,.144,.194),J,(_.y-Ye-.503)/1.094),F)}};ae(-1),ae(1);const de=(g,x,G,D,T,j,E,_)=>{const W=Ye+(D+G)/2,[q,N]=H(Ve,g,x),Z=Ye+G+.04;B(q,Ye+.28,N,q,Z,N,.029,.019);for(const X of[-1,1]){const[Q,oe]=H(Ve,g+T*X*.45,x+j*X*.4);B(q,Z,N,Q,W,oe,.017,.007)}const ee=new Ro(1,4),U=ee.getAttribute("position"),Y=X=>Math.sign(X)*Math.pow(Math.abs(X),.51);for(let X=0;X<U.count;X++){const Q=U.getX(X),oe=U.getY(X),re=U.getZ(X),pe=1+.047*Math.sin(Q*7+oe*6+re*5+g*x),[ue,ce]=H(Ve,g+Y(Q)*T*pe,x+E*oe+Y(re)*j*pe*(.94+.1*oe));U.setXYZ(X,ue,W+(Y(oe)*pe+E*re*2)*(D-G)/2,ce)}ee.computeVertexNormals(),b.push(ee);const F=new R,J=new R;for(let X=0;X<_*O;X++){const Q=Math.floor(L()*U.count/3)*3;F.fromBufferAttribute(U,Q).lerp(J.fromBufferAttribute(U,Q+1),L()),F.lerp(J.fromBufferAttribute(U,Q+2),L()**2);const oe=Math.atan2(F.x-q,F.z-N)+u(L,-.85,.85),re=Math.PI/2-(F.y-W)*1.8+u(L,-.7,.7),we=jt.smoothstep((F.y-W)/(D-G),.11,.46),pe=gt(L,1).multiplyScalar(u(L,.55,1.22)+(F.y-W)*.45);pe.multiply(new He(.71+1.85*we,.77+1.21*we,.78+.24*we)),Xe(h,F.x,F.y,F.z,re,oe,L()*6.28,u(L,.055,X%9===0?.19:.12),pe)}};de(9.55,-.91,.34,1.22,.72,.31,-.02,1300),de(10.08,.92,.35,1.37,.73,.37,.02,1550),de(11.15,-.93,.35,1.36,.73,.3,.015,1300),de(11.55,.94,.35,1.48,.68,.36,-.03,1500);const be=Te(2202),[Qe,Ge]=H(Ve,9.66,-.94),Gt=Ye+1.99,[t0,m0]=H(Ve,9.636,-.93);B(t0,Ye+.28,m0,Qe,Gt,Ge,.055,.034);const x0=new K1(1,1,1,9),b0=x0.getAttribute("position");for(let g=0;g<b0.count;g++){const x=Math.floor(g/2)/9;b0.setXYZ(g,b0.getX(g)*.043*(1-x**3),.26*x-1.06*x*x,.45*(1-(1-x)**2))}x0.computeVertexNormals();const q0=new Go(x0,e.fronds),A0=Te(2519);for(let g=0;g<86;g++){const x=g%5===0,G=x?u(A0,-1.65,-1.16):u(A0,-.41,.18),D=g*2.4,T=u(A0,-.42,.42),j=x?u(A0,.39,.69):u(A0,.7,1.14),_=-(Ve.cx*Math.sin(D)+Ve.cz*Math.cos(D))*(.45*Math.cos(G)-.8*Math.sin(G)),W=(j0.hw-.97)/Math.max(.01,_);Xe(q0,Qe,Gt,Ge,G,D,T,Math.min(j,W),gt(A0,2).multiplyScalar(u(A0,.32,1.02)))}for(let g=0;g<290;g++)be();for(const g of[-1,1]){const[x,G]=H(Ve,g<0?11.15:11.55,g*.94),D=Ye+2.44;B(x,Ye+.25,G,x,D,G,.046,.025);for(let T=0;T<8;T++){const j=T===0,E=u(be,10,12.8),_=g*u(be,.23,1),W=u(be,3.24,3.61),[q,N]=j?H(Ve,g<0?10.48:11.06,g<0?-.17:.09):H(Ve,E,_),Z=j?g<0?3.5:3.38:W;B(x,D,G,q,Z,N,.021,.006),me(q,Z,N,u(be,.24,.43),240,2,h,.12,{col:()=>Zo(be),frac:.027,sc:i,size:.054},be)}}const C0=Te(2521);for(const g of[-1,1]){const[x,G]=H(Ve,g<0?11.15:11.55,g*.94),[D,T]=H(Ve,g<0?10.35:10.83,g*.17),j=Ye+2.75;B(x,Ye+2.44,G,D,j,T,.018,.009);for(let E=0;E<7;E++){const _=.22+.13*E,W=[x+(D-x)*_,j-.31*(1-_),G+(T-G)*_],q=g<0?10.5:11,[N,Z]=H(Ve,q+u(C0,-.32,.32),g*(.64-.79*_+u(C0,-.14,.14))),ee=u(C0,2.82,3.13);B(...W,N,ee,Z,.008,.002);for(let U=0;U<56*O;U++){const Y=u(C0,.18,1);Xe(h,W[0]+Y*(N-W[0]),W[1]+Y*(ee-W[1]),W[2]+Y*(Z-W[2]),u(C0,.3,2.95),U*2.4,C0()*6.28,u(C0,.068,.145),gt(C0,2).multiplyScalar(u(C0,.7,1.65)))}}}for(const g of[-1,1]){const x=to.a0+(g<0?1.7:1.1),[G,D]=H(Ve,x,g*(to.path+.14)),T=Ye+.49;B(G,Ye,D,G,T,D,.032,.019);for(let j=0;j<5;j++){const[E,_]=H(Ve,x+u(be,-.35,.35),g*u(be,.5,1.02)),W=T+u(be,.08,g<0?.86:.49);B(G,T,D,E,W,_,.014,.005),me(E,W,_,u(be,.18,.32),118,2,h,.115,void 0,be)}}const g0=Te(3164),{from:Z0,to:B0}=oo.lane,so=w0(B0,[B0[0]-Z0[0],B0[1]-Z0[1]]),K0=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],co=(g,x,G)=>{const[D,T]=H(so,-g,x);B(D,.359,T,D,G,T,.056,.039);const j=new ri(.039,7,-Math.PI/2);return P.push(j.rotateX(-Math.PI/2).translate(D,G,T)),new R(D,G,T)},ct=[];for(const[g,[x,G,D,T]]of K0.entries()){const j=co(x,G,D+u(g0,-.04,.04)),{x:E,y:_,z:W}=j,q=g===1||g===3;q&&ct.push(j);for(let N=0;N<19;N++){const Z=.08+.081*N+u(g0,-.12,.12),ee=T*u(g0,.74,1.03)*(q?1-.195*Math.sin(Z)**2:1),U=gt(g0,2).multiplyScalar((q?.535:.445)-N*.011);U.r*=1.28,U.b*=1.21,!(!q&&N>=13)&&Xe(d,E,_,W,-Z,2.4*N+g,.53*Math.sin(3*g+N),ee,U)}}const Ut=Te(28002967),d0=(g,x,G,D,T)=>{const j=Ut()*Math.PI*2;for(let E=0;E<x;E++){const _=E/(x-1),W=G+D*_+u(Ut,-.13,.13),q=j+2.4*E+u(Ut,-.24,.24),N=u(Ut,-.64,.64),Z=T*u(Ut,.78,1),ee=gt(Ut,2).multiplyScalar(u(Ut,.218,.381));ee.r*=1.17+.43*_,ee.b*=1.22,Xe(d,g.x,g.y,g.z,-W,q,N,Z,ee)}};for(const g of ct)d0(g,15,1.38,1.13,.417);d0(co(1.424,1.454,.888),16,.18,1.617,.416),d0(co(1.476,1.876,.998),16,.09,1.9,.452),d0(co(1.421,2.329,.774),16,.2,1.394,.354);const u0=2*ca.length*3*32;for(let g=0;g<u0*5;g++)g0();const c0=new Float32Array(p.geo.getAttribute("position").count);p.geo.setAttribute("aSeed",new Va(c0.fill(u0),1));const lo=x1.trees[0],[y0,L0]=lo.point,a0=uo([h.mats,h.cols,b]);me(y0,1.65,L0,.65,820,1,h,.08),a0(),se.push({x:y0,z:L0,r:.14});const $=(g=!1)=>uo([...[h,f,c,i,l,d,m,p,v,w,y,S].flatMap(x=>[x.mats,x.cols]),...g?[]:[se,te],b,M,P,I,C,A.idx]),K=w0(I0.origin,I0.along),ie=o.beds;let fe,ze=!1,ge=!1,xe=!1;for(let g=0;g<ie.length;g++){const x=ie[g];if(x.width<.3)continue;const[G,D]=tt(Y0,x.x,x.z),T=G>.7&&G<2.2&&D<0&&D>-1.55,[j,E]=tt(Ve,x.x,x.z),_=x.lane==="elena-north"&&Math.abs(j+2.86)<.12&&Math.abs(E)<2.42,[W,q]=tt(K,x.x,x.z),N=x.lane==="cervantes"&&Math.abs(W-.72)<.1&&Math.abs(q+.6)<.1,Z=x.lane==="cervantes"&&Math.abs(W+1.08)<.1&&Math.abs(q+.6)<.1,ee=Math.abs(D+1.643)<.04,U=x.lane==="cervantes"&&Math.abs(G-1.44)<.04&&(ee||Math.abs(D+2.243)<.04),[Y,F]=tt(st,x.x,x.z),J=x.lane==="cervantes"&&Y>-7.91&&Y<-4.59&&Math.abs(F-1.397)<.01;J&&(ze=!0);const X=x.lane==="cervantes"&&Y>-7.31&&Y<-3.98&&Math.abs(F+1.403)<.01;X&&(ge=!0);const Q=x.lane==="cervantes"&&Y>-8.51&&Y<-7.85&&Math.abs(F+1.404)<.01;Q&&(xe=!0);const oe=J||X||Q?uo([b,h.mats,h.cols,c.mats,c.cols,l.mats,l.cols,p.mats,p.cols,S.mats,S.cols]):U?uo([b,h.mats,h.cols,l.mats,l.cols]):N||Z?uo([b,M,h.mats,h.cols,l.mats,l.cols]):_?$(!0):x.lane==="cervantes"&&(T||Ua(x.x,x.z))?$():void 0,we=x.lane==="cervantes"&&Math.abs(q+.6)<.1&&W>-1.8&&W<-1.4?uo([b,M,h.mats,h.cols,l.mats,l.cols]):void 0,pe=ie[g-1];pe&&pe.lane===x.lane&&Math.hypot(pe.x-x.x,pe.z-x.z)<.9;const ue=Math.floor(x.s/6.5)+(x.nx>0?100:0),ce=Te(ue*7919+x.lane.length*31)(),ke=x.width,Ce=x.lane==="elena-north"&&x.nx<0&&x.s>28&&x.s<30,Le=h.mats.length,Oe=l.mats.length,Pt=p.mats.length,xt=Ce?uo([b,h.mats,h.cols,l.mats,l.cols,p.mats,p.cols]):void 0,Nt=x.lane==="elena-north"&&x.nx<0&&x.s>33.2&&x.s<37.3?uo([b,h.mats,h.cols]):void 0;let qt=0,Ot=0,Kt=0;{const ot=Math.min(.42,ke*.55),At=[new He(.85,.8,.72),new He(.75,.22,.42),new He(.45,.3,.75),new He(.9,.55,.08)][Math.floor(Te(ue*31+7)()*4)];ke>.8&&g%3===1&&me(x.x,.45,x.z,Math.min(.5,ke*.4),180,0,h,.08),me(x.x,.18,x.z,ot,150,0,h,.07,{col:()=>At.clone().multiplyScalar(u(n,.8,1.1)),frac:.16,sc:l,size:.026}),x.lane==="cervantes"&&Math.abs(Y+3.399)<.01&&Math.abs(F+1.402)<.01&&(fe=b[b.length-1])}{const ot=x.lane==="garden"?Ye:0,At=-x.nz,Bt=x.nx;if(g%2===0&&ke>.35){const Jt=new Jn(1,12,6,0,Math.PI*2,0,Math.PI/2);Jt.scale(Math.min(.6,ke*.6),.2+.06*k(),.45),Jt.rotateY(Math.atan2(x.nx,x.nz)),Jt.translate(x.x,ot+.08,x.z),M.push(Jt);const dt=Te(g*977+ue)();if(dt<.5){const zt=Math.min(.62,ke*.5)*u(k,.85,1.15);me(x.x,ot+.14+zt*.75,x.z,zt,560,0,h,.095,k()<.35?{col:()=>new He(.9,.86,.8),frac:.06,sc:l,size:.02}:void 0,k),Ce&&Math.abs(x.s-29.25)<.1&&(Kt=4*Math.round(560*Math.sqrt(O)))}else if(dt<.72){qt=l.mats.length;const zt=dt>.56,kt=Math.round(120*O);for(let l0=0;l0<kt;l0++){const e0=k()*Math.PI*2,i0=Math.sqrt(k())*Math.min(.32,ke*.4),it=x.x+Math.cos(e0)*i0,It=x.z+Math.sin(e0)*i0,Vt=u(k,.5,.9)*(1-i0*.8),et=new He(u(k,.12,.2),u(k,.2,.28),u(k,.12,.18));Xe(S,it,ot+.1,It,u(k,-.35,.35)+(i0>.2?.2:0),k()*6.3,u(k,-.3,.3),Vt,et),zt&&k()<.45&&Xe(l,it+u(k,-.03,.03),ot+.1+Vt*.95,It+u(k,-.03,.03),k()*6,k()*6,k()*6,.022,new He(u(k,.32,.42),u(k,.2,.26),u(k,.62,.78)))}Ot=l.mats.length}else{for(let kt=0;kt<16;kt++){const l0=kt/16*Math.PI*2+k()*.3,e0=kt<5?u(k,.15,.4):u(k,.6,1.15),i0=new He(u(k,.17,.22),u(k,.26,.32),u(k,.22,.27));Xe(p,x.x,ot+.16,x.z,-e0,l0,0,u(k,.75,1),i0)}se.push({x:x.x,z:x.z,r:.3})}}const p0=Math.round(u(k,2,6)*O);for(let Jt=0;Jt<p0;Jt++){const dt=ke/2+.16+Math.pow(k(),2)*.4,zt=u(k,-.35,.35),kt=x.x-x.nx*dt+At*zt,l0=x.z-x.nz*dt+Bt*zt;k()<.7?Xe(w,kt,ot+.004,l0,-Math.PI/2+u(k,-.2,.2),k()*6.3,0,u(k,.025,.04),Zo(k)):Xe(y,kt,ot+.006,l0,-Math.PI/2+u(k,-.25,.25),k()*6.3,0,u(k,.05,.08),new He(u(k,.45,.6),u(k,.3,.4),u(k,.12,.18)))}}if(ce<.2){const ot=.75+.35*Te(ue*13)(),At=new qo(.62,ot,Math.min(ke,.95)*.9);At.lookAt(new R(x.nx,0,x.nz)),At.translate(x.x,ot/2,x.z),b.push(At);const Bt=340;for(let p0=0;p0<Bt*O;p0++){const Jt=n(),dt=u(n,-.3,.3),zt=Math.min(ke,.95)*.45,kt=Jt<.35?u(n,-zt,zt):(Jt<.7?-1:1)*(zt-.002),l0=x.x-x.nz*dt+x.nx*kt,e0=x.z+x.nx*dt+x.nz*kt,i0=Jt<.35?ot-.002:u(n,.05,ot);Xe(f,l0,i0,e0,u(n,-1.5,1.5),n()*6.3,u(n,-1,1),.065*u(n,.8,1.2),gt(n,1))}}else if(ce<.62){if(g%2===0){const ot=Math.min(.55,ke*.55),At=ce<.52;me(x.x,ot*.95,x.z,ot,160,0,h,.07,At?{col:()=>new He(u(n,.3,.4),u(n,.45,.55),u(n,.75,.9)),frac:.22,sc:l,size:.018}:{col:()=>new He(.75,u(n,.02,.06),.04),frac:.08,sc:l,size:.025})}}else if(ce<.8){if(g%2===0){const ot=Math.round(16*O);for(let At=0;At<ot;At++){const Bt=n()*Math.PI*2,p0=u(n,.3,1.1);Xe(c,x.x+u(n,-.2,.2),u(n,.05,.3),x.z+u(n,-.2,.2),-p0,Bt,0,u(n,.22,.38),gt(n,0))}}}else if(ce<.88&&g%6===0&&ke>.6){for(let ot=0;ot<3;ot++){const At=ot/3*Math.PI*2+n(),Bt=u(n,.38,.5);me(x.x+Math.cos(At)*.22,Bt*.95+u(n,0,.25),x.z+Math.sin(At)*.22,Bt,200,0,h,.075,{col:()=>new He(.9,.86,.78),frac:.05,sc:l,size:.02})}se.push({x:x.x,z:x.z,r:.35})}else me(x.x,.18,x.z,.3,90,0,h,.07);if(Nt){const ot=h.mats.length-Le;Nt();const At=24552800+Math.round(x.s*100),Bt=Te(At),p0=Te(At+1),Jt=(it,It,Vt)=>new R(x.x+x.nz*it+x.nx*(It-1.45),Vt,x.z-x.nx*it+x.nz*(It-1.45)),dt=(it,It,Vt,et)=>(B(it.x,it.y,it.z,It.x,It.y,It.z,Vt,et),It),zt=dt(Jt(u(Bt,-.13,.13),1.27,.361),Jt(-.01,1.25,u(Bt,.43,.483)),.013,.009),kt=[],l0=x.s>35&&x.s<35.5?.62:.376;for(let it=0;it<6;it++){const It=l0*((it+Bt())/3-1),Vt=u(Bt,1.072,1.33),et=dt(zt,Jt(.59*It,Vt,u(Bt,.474,.612)),.008,.005);for(let yt=0;yt<3;yt++){const Qt=u(Bt,1.071,1.21)+.116*yt,_0=.719+.074*Math.sin(4*(x.s+It))+.038*yt-(it%3===0&&!yt?.147:0),F0=Jt(It+u(Bt,-.106,.106),Qt,_0+u(Bt,-.08,.074));kt.push([et,dt(et,F0,.005,.0018)])}}const e0=new R,i0=it=>{const[It,Vt]=kt[it%kt.length];e0.lerpVectors(It,Vt,u(p0,.13,1));const et=gt(p0,e0.y>.715?2:1).multiplyScalar(u(p0,.24,.48));return et.r*=1.43,et};for(let it=0;it<ot;it++){const It=i0(it);Xe(h,e0.x,e0.y,e0.z,u(p0,.48,2.48),it*2.4,u(p0,-.87,.87),u(p0,.093,.159),It)}for(let it=Oe;it<l.mats.length;it++)it>=qt&&it<Ot||(l.cols[it]=i0(it-Oe),l.mats[it].setPosition(e0))}if(xt){const ot=h.mats.length-Le,At=l.mats.length-Oe,Bt=p.mats.length-Pt;xt();const p0=2461+Math.round(x.s*100),Jt=Te(p0),dt=Te(p0+3172),zt=(et,yt,Qt)=>new R(x.x+x.nz*et+x.nx*(yt-1.45),Qt,x.z-x.nx*et+x.nz*(yt-1.45)),kt=(et,yt,Qt,_0)=>(B(et.x,et.y,et.z,yt.x,yt.y,yt.z,Qt,_0),yt),l0=Kt?.614:x.s>29?.53:x.s<28.4?.668:.441,e0=zt(0,1.275,0),i0=kt(e0,zt(.018,1.275,l0*.46),.023,.015),it=[],It=Kt?8:4;for(let et=0;et<It;et++){const yt=et*2.4+.5,Qt=Kt&&et===1,_0=Kt?-.196:x.s<28.4?-.137:0,F0=kt(i0,zt(Qt?-.455:_0+.202*Math.cos(yt),1.234+.095*Math.sin(yt),Qt?.355:l0*u(Jt,.69,.89)),.011,.006);for(let W0=0;W0<(Kt?5:4);W0++){const ao=yt+u(Jt,-1.08,1.08),mo=Qt?u(Jt,.261,.408):W0===0?u(Jt,.26,.345):l0*u(Jt,.79,1.04),Ps=Qt?-.56-W0*.114:_0+u(Jt,.284,.429)*Math.cos(ao),Wn=1.221+u(Jt,.111,.151)*Math.sin(ao),ts=Qt&&W0>=3?1.319:Wn,ba=Kt&&!Qt&&!W0?zt(-.425+.069*et,1.061+.019*Math.sin(ao),mo-.092):zt(Ps,ts,mo);it.push([F0,kt(F0,ba,.004,.0015)])}}const Vt=new R;for(const[et,yt]of[[h,ot],[f,Kt],[l,At]])for(let Qt=0;Qt<yt;Qt++){const[_0,F0]=it[Qt%it.length],W0=et===l;Vt.lerpVectors(_0,F0,u(dt,W0?.85:.14,1));const mo=(Vt.y>l0*.82&&dt()<.13?new He(.249,.259,.069):new He(.072,.096,.039)).multiplyScalar(u(dt,.57,1.55)),Ps=W0?.021:Kt?u(dt,.066,.11):u(dt,.082,.136);Xe(et,Vt.x,Vt.y,Vt.z,u(dt,.34,2.22),Qt*2.4,u(dt,-.93,.93),Ps,mo)}for(let et=0;et<Bt;et++){const yt=new He(.115,.154,.044).multiplyScalar(u(dt,.78,1.43));Xe(p,e0.x,.198,e0.z,-u(dt,.27,.94),et*2.4,0,u(dt,.165,.238),yt)}}if(we){we();const ot=Te(25392463),At=Te(24632539),Bt=(i0,it,It)=>{const[Vt,et]=H(K,i0,it);return new R(Vt,It,et)},p0=new qo(2,2,2,12,9,6).toNonIndexed(),Jt=p0.getAttribute("position"),dt=new R,zt=new R;for(let i0=0;i0<Jt.count;i0++){dt.fromBufferAttribute(Jt,i0),zt.copy(dt).clampScalar(-.73,.73),dt.sub(zt).setLength(.27).add(zt);const{x:it,y:It,z:Vt}=dt,yt=.356+(1.125-.071*it+.029*Math.sin(6*it+2*Vt)+.015*Math.sin(13*it-4*Vt)-.356)*(.5+.5*It),Qt=jt.smoothstep(yt,.51,.67),_0=-.872+.153*Vt+Qt*(.061*Vt-.055+.013*Math.sin(8*it+5*It)),F0=Bt(-2.074+.49*it+.008*Math.sin(5*It+3*Vt),_0,yt);Jt.setXYZ(i0,F0.x,F0.y,F0.z)}p0.computeVertexNormals(),b.push(p0);const kt=new Do,l0=new R,e0=new R;for(let i0=0;i0<Jt.count;i0+=3){kt.setFromAttributeAndIndices(Jt,i0,i0+1,i0+2).getNormal(l0);const It=-(l0.x*K.cx+l0.z*K.cz)<-.65?530:2450,Vt=Math.floor(kt.getArea()*It*Math.sqrt(O)+ot());for(let et=0;et<Vt;et++){if(e0.lerpVectors(kt.a,kt.b,ot()).lerp(kt.c,1-Math.sqrt(ot())),e0.y<.54)continue;const yt=gt(ot,1).multiplyScalar(u(ot,.78,1.52)+.43*l0.y);yt.r*=1.45,yt.b*=.78;const Qt=u(ot,.038,.067)*jt.smoothstep(e0.y,.53,.613);Xe(f,e0.x,e0.y,e0.z,u(ot,.25,2.7),ot()*6.28,ot()*6.28,Qt,yt)}}for(const i0 of[-1.76,-1.974,-2.21,-2.406]){const it=Bt(i0,-.473,.369),It=Bt(i0-.03,-.527,.908);B(it.x,it.y,it.z,It.x,It.y,It.z,.014,.008);for(let Vt=0;Vt<5;Vt++){const et=Bt(i0+u(At,-.114,.106),u(At,-.639,-.412),u(At,1.102,1.316));B(It.x,It.y,It.z,et.x,et.y,et.z,.006,.002);for(let yt=0;yt<40*O;yt++)e0.lerpVectors(It,et,Math.sqrt(At())),Xe(h,e0.x,e0.y,e0.z,u(At,.18,2.4),yt*2.4,At()*6.28,u(At,.045,.083),gt(At,2).multiplyScalar(u(At,.73,1.37)));if(Vt%2===0)for(let yt=0;yt<5;yt++)e0.lerpVectors(It,et,u(At,.91,1)),Xe(l,e0.x,e0.y,e0.z,At()*3,yt*2.4,At()*6.28,u(At,.016,.026),new He(.39,.51,.92))}}}if(oe==null||oe(),U){const ot=Te(ee?22652539:25392265),At=new Ro(1,3),Bt=At.getAttribute("position"),p0=it=>Math.sign(it)*Math.pow(Math.abs(it),.69);for(let it=0;it<Bt.count;it++){const It=p0(Bt.getX(it)),Vt=p0(Bt.getY(it)),et=p0(Bt.getZ(it)),yt=.013*Math.sin(10*et+4*It)+.009*Math.cos(9*It-3*et),Qt=(ee?.248-.094*et:.435-.047*et)+yt,_0=ee?-.122+et*.198:et*.368,F0=ee?-.012:.096,[W0,ao]=H(Y0,G+It*((ee?.327:.389)+yt),D+_0);Bt.setXYZ(it,W0,F0+(.5+.5*Vt)*(Qt-F0),ao)}At.computeVertexNormals(),b.push(At);const Jt=new Do,dt=new R,zt=new R,kt=new R,l0=new R,e0=new R,i0=new $0;for(let it=0;it<Bt.count;it+=3){Jt.setFromAttributeAndIndices(Bt,it,it+1,it+2).getNormal(dt);const It=-dt.x*Y0.ax-dt.z*Y0.az,Vt=Math.floor(2350*Math.sqrt(O)*Jt.getArea()*Math.max(.12,It,.88*dt.y)+ot());for(let et=0;et<Vt;et++){if(zt.lerpVectors(Jt.a,Jt.b,ot()).lerp(Jt.c,1-Math.sqrt(ot())),zt.y<(ee?.124:.185))continue;kt.set(0,1,0),Math.abs(dt.y)>.94&&kt.set(1,0,0),kt.cross(dt).normalize().applyAxisAngle(dt,ot()*6.28).addScaledVector(dt,u(ot,.31,1.03)).normalize(),l0.crossVectors(kt,dt).normalize().applyAxisAngle(kt,u(ot,-.68,.68)),i0.makeBasis(l0,kt,e0.crossVectors(l0,kt));const yt=gt(ot,2).multiplyScalar(u(ot,1.05,1.93)+.55*Math.max(0,dt.y));yt.r*=1.38,yt.b*=.71;const[,Qt]=tt(Y0,zt.x,zt.z),_0=Math.min(u(ot,.048,.076),.82*(-1.53-Qt));f.add(i0.scale(e0.set(1.18*_0,_0,_0)).setPosition(zt),yt)}}}}if(ze){const g=Te(24632539),x=new qo(2,2,2,22,8,6).toNonIndexed(),G=x.getAttribute("position"),D=new R,T=new R;for(let q=0;q<G.count;q++){D.fromBufferAttribute(G,q),T.copy(D).clampScalar(-.73,.73),D.sub(T).setLength(.27).add(T);const{x:N,y:Z,z:ee}=D,U=jt.smoothstep(-N,.53,1),Y=U*(1.075-.148*Z*Z-.079*ee*ee),J=.36+(1.22-.032*N+.047*Math.sin(6*N+1.8*ee)+.026*Math.sin(14*N-3*ee)-U*(.188+.039*Math.sin(14*N+2*ee))-.36)*(.5+.5*Z),X=jt.smoothstep(J,.515,.695),Q=1.172+.202*ee+X*(.043*ee-.036+.018*Math.sin(9*N+4*Z)),[oe,re]=H(st,-5.55+1.285*N-Y,Q);G.setXYZ(q,oe,J,re)}x.computeVertexNormals(),b.push(x);const j=new Do,E=new R;for(let q=0;q<G.count;q+=3){j.setFromAttributeAndIndices(G,q,q+1,q+2).getNormal(E);const Z=-E.x*st.cx-E.z*st.cz<-.6?320:1900,ee=Math.floor(Z*j.getArea()*Math.sqrt(O)+g());for(let U=0;U<ee;U++){if(D.lerpVectors(j.a,j.b,g()).lerp(j.c,1-Math.sqrt(g())),D.y<.528)continue;const Y=gt(g,2).multiplyScalar(u(g,.63,1.31)+.26*E.y);Y.b*=.76;const F=u(g,.042,.074)*jt.smoothstep(D.y,.52,.61);Xe(f,D.x,D.y,D.z,u(g,.24,2.58),g()*6.28,g()*6.28,F,Y)}}const _=Te(28002463),W=Te(24552463);for(const q of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[N,Z]=H(st,q,1.56),[ee,U]=H(st,q+.026,1.48),Y=.18*jt.smoothstep(-q,6.6,7.76),F=1.018-Y;B(N,.364,Z,ee,F,U,.016,.009);for(let J=0;J<5;J++){const[X,Q]=H(st,q+u(_,-.145,.114),u(_,1.34,1.56)),oe=u(_,1.23,1.446)-Y;B(ee,F,U,X,oe,Q,.006,.002);for(let re=0;re<Math.round(31*O);re++){const we=Math.sqrt(W());Xe(h,ee+we*(X-ee),F+we*(oe-F),U+we*(Q-U),u(W,.2,2.41),re*2.4,W()*6,u(W,.041,.079),gt(W,2))}if(J===1||J===4)for(let re=0;re<4;re++){const we=q*11+J+re*2.0944+u(_,-.22,.22),pe=re===3?.006:.03,ue=u(_,.022,.038)+(re===3?.025:0),ce=pe*Math.cos(we),ke=pe*Math.sin(we)-.014,Ce=ce*st.ax+ke*st.cx,Le=ce*st.az+ke*st.cz;B(X,oe,Q,X+Ce,oe+ue,Q+Le,.0016,.001),Xe(l,X+Ce,oe+ue,Q+Le,Math.atan2(Math.hypot(Ce,Le),ue),Math.atan2(Ce,Le),0,u(_,.014,.019),new He(.37,.49,.85))}}}}const qe=g=>{const x=Te(g?22652455:25392464),G=new qo(2,2,2,g?14:30,7,6).toNonIndexed(),D=G.getAttribute("position"),T=new R,j=new R,E=F=>g?.387+.475*Math.exp(-(((F+8.49)/.337)**2))+.29*Math.exp(-(((F+7.86)/.265)**2)):.438+.43*Math.exp(-(((F+6.07)/.684)**2))+.391*Math.exp(-(((F+4.61)/.505)**2))+.078*Math.sin(5*F-1.58);for(let F=0;F<D.count;F++){T.fromBufferAttribute(D,F),j.copy(T).clampScalar(-.62,.62),T.sub(j).setLength(.38).add(j);const{x:J,y:X,z:Q}=T,oe=g?-8.185+.785*J:-5.635+1.96*J,re=E(oe)+.041*Math.sin(8*oe+3*Q)+.019*Math.cos(13*oe-7*Q),we=-.013+(.5+.5*X)*(re+.013),pe=-1.363+.294*Q+.048*Math.sin(4*oe+X)+.023*Math.sin(10*oe+4*X)-.04*X*X,[ue,ce]=H(st,oe,pe);D.setXYZ(F,ue,we,ce)}G.computeVertexNormals(),b.push(G);const _=new Do,W=new R,q=new R,N=new R,Z=new R,ee=new $0;for(let F=0;F<D.count;F+=3){_.setFromAttributeAndIndices(D,F,F+1,F+2).getNormal(W);const J=W.x*st.cx+W.z*st.cz,X=g?Math.abs(W.x*st.ax+W.z*st.az):0,Q=1730*Math.max(.125,J,.86*W.y,.84*X),oe=Math.floor(_.getArea()*Q*Math.sqrt(O)+x());for(let re=0;re<oe;re++){if(T.lerpVectors(_.a,_.b,x()).lerp(_.c,1-Math.sqrt(x())),T.y<.128)continue;q.set(0,1,0),Math.abs(W.y)>.94&&q.set(1,0,0),q.cross(W).normalize().applyAxisAngle(W,x()*6.28).addScaledVector(W,u(x,.29,1.19)).normalize(),N.crossVectors(q,W).normalize().applyAxisAngle(q,u(x,-.68,.68)),ee.makeBasis(N,q,Z.crossVectors(N,q));const we=u(x,.056,.092),pe=gt(x,2).multiplyScalar(u(x,.85,1.57)+.43*W.y);pe.b*=.81,f.add(ee.scale(Z.set(1.18*we,we,we)).setPosition(T),pe)}}if(g)return;const U=Te(24642265),Y=Te(22652464);for(const F of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[J,X]=H(st,F,-1.402),[Q,oe]=H(st,F+.023,-1.264),re=.67*E(F);B(J,-.012,X,Q,re,oe,.014,.008);for(let we=0;we<5;we++){const pe=F+u(U,-.17,.16),[ue,ce]=H(st,pe,u(U,-1.325,-1.018)),ke=E(pe)+u(U,.02,.168);B(Q,re,oe,ue,ke,ce,.006,.002);for(let Ce=0;Ce<Math.round(24*O);Ce++){const Le=Math.sqrt(Y());Xe(h,Q+Le*(ue-Q),re+Le*(ke-re),oe+Le*(ce-oe),u(Y,.18,2.24),Ce*2.4,Y()*6,u(Y,.046,.085),gt(Y,2).multiplyScalar(u(Y,.91,1.57)))}if(we===1||we===4)for(let Ce=0;Ce<5;Ce++)Xe(l,ue,ke,ce,U()*6,Ce*2.4,U()*6,u(U,.014,.025),new He(.75,u(U,.059,.153),.034))}}};ge&&qe(!1),xe&&qe(!0);const De=(g,x=z)=>{const G=new Vs(g.map(([N,Z,ee])=>{const[U,Y]=H(Ve,N,Z);return new R(U,ee,Y)})),D=G.getLength(),T=g.length*3,j=10,E=new En(G,T,1,j),_=E.getAttribute("position"),W=E.getAttribute("normal"),q=new R;for(let N=0;N<=T;N++){const Z=N/T;G.getPointAt(Z,q);const ee=G.getUtoTmapping(Z,Z*D)*(g.length-1),U=Math.min(g.length-2,Math.floor(ee)),Y=jt.lerp(g[U][3],g[U+1][3],ee-U);for(let F=0;F<=j;F++){const J=N*(j+1)+F,X=Y*(1+.075*Math.sin(6*Math.PI*F/j+3*Z));_.setXYZ(J,q.x+X*W.getX(J),q.y+X*W.getY(J),q.z+X*W.getZ(J))}}return x.push(E),G},V=[],ne=g=>De(g.map(([x,G,D,T])=>{const[j,E]=tt(Ve,y0+x,L0+G);return[j,E,D,T]}),V);ne([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const ye=[],Me=(g,x,G,D)=>{const T=new Ro(1,1),j=T.getAttribute("position");for(let E=0;E<j.count;E++){const _=j.getX(E),W=j.getZ(E),q=j.getY(E),N=D*(1+.08*Math.sin(5*_+3*W+12*g)+.06*Math.cos(6*W-4*q));j.setXYZ(E,y0+g+_*N,G+q*N*1.25,L0+x+W*N)}ye.push(T),b.push(T)};Me(.013,.014,1.605,.168);const Fe=Te(23422540);for(let g=0;g<7;g++){const x=g*2.4,G=Math.sin(x),D=Math.cos(x);g<3&&ne([[0,.006,.228,.028],[G*.075,D*.075,.119,.026],[G*.125,D*.125,.067,.009]]);const T=u(Fe,1.17,1.39),j=.321+.029*Math.sin(2*x+.51)-.1*Math.max(0,G*st.cx+D*st.cz-.55),E=G*j+.042,_=D*j+.064;ne([[.014,.01,.94+g*.015,.033],[G*.16,D*.16,1.033+g*.016,.021],[E,_,T,.008]]),Me(E,_,T+.086,.143+.012*Math.cos(3*x))}const at=1.432,Ae=new Ro(1,5).getAttribute("position");for(let g=0;g<Ae.count;g++){const x=Ae.getX(g),G=Ae.getY(g),D=Ae.getZ(g),T=.493+.027*Math.sin(10*x+4*D)+.022*Math.cos(13*D-7*G)-.063*G,j=Math.max(.459*G,-.28+.067*G);Ae.setXYZ(g,y0+.061+x*T,at+j,L0+.088+D*T)}const Ze=new Do,ut=new R,vt=new R,r0=Math.min(1,Math.sqrt(.5/O)),le=new R,Se=new R;for(let g=0;g<Math.round(650*O);g++){const x=3*Math.floor(Fe()*Ae.count/3);le.fromBufferAttribute(Ae,x).lerp(Se.fromBufferAttribute(Ae,x+1),Fe()),le.lerp(Se.fromBufferAttribute(Ae,x+2),1-Math.sqrt(Fe()));const G=Math.atan2(le.x-y0,le.z-L0),D=Math.acos(jt.clamp((le.y-at)/.48,-1,1)),T=le.clone().add(new R(le.x-y0,le.y-at,le.z-L0).normalize().multiplyScalar(u(Fe,.044,.103))),j=.6*Math.max(0,(T.x-y0)*st.cx+(T.z-L0)*st.cz-.21);T.x-=j*st.cx,T.z-=j*st.cz;let E=1/0;for(const q of ye){const N=q.getAttribute("position");for(let Z=0;Z<N.count;Z+=3){Ze.setFromAttributeAndIndices(N,Z,Z+1,Z+2).closestPointToPoint(T,ut);const ee=ut.distanceToSquared(T);ee<E&&(E=ee,vt.copy(ut))}}T.sub(vt).clampLength(0,.196).add(vt),B(vt.x,vt.y,vt.z,T.x,T.y,T.z,.0035,.0016,V);const _=Fe()<.16,W=u(Fe,.68,1.25);for(let q=0;q<4;q++){Se.lerpVectors(vt,T,.37+.21*q);const N=gt(Fe,2).multiplyScalar(W*(.56+q*.105));N.r*=1.46,N.b*=1.64,_&&q>=2?N.setRGB(.225,.063,.037).multiplyScalar(W):q===3&&Fe()<.21&&N.multiplyScalar(1.64),Xe(h,Se.x,Se.y,Se.z,D*.46+u(Fe,-.36,.35),G+(q%2?1:-1)*u(Fe,.45,1.37),u(Fe,-.8,.8),u(Fe,.068,.106)*r0,N)}}const Ee=Te(2538);for(let g=0;g<22;g++){const x=2.45-g*.228,[G,D]=H(Ve,-2.49+.01*x,x),T=u(Ee,.275,.33);B(G,0,D,G,T,D,.022,.012,z),me(G,T,D,.166,91,1,f,.061,void 0,Ee);const[j,E]=H(Ve,-3.18+.01*x,x);B(j,0,E,j,.145,E,.014,.007,z),me(j,u(Ee,.135,.235),E,.17,48,1,h,.081,void 0,Ee)}const Re=Te(22032),[Ue,je]=H(Ve,-2.96,.36);for(let g=0;g<8;g++){const x=u(Re,-3.05,-2.82),G=.045+g*.084,[D,T]=H(Ve,x,G),j=u(Re,.68,.85)-.28*Math.abs(G-.38);B(Ue,0,je,D,j,T,.017,.006,z);for(let E=0;E<3;E++){const _=.33+E*.23,[W,q]=H(Ve,x+u(Re,-.055,.078),G+u(Re,-.045,.045)),N=j*_+.105;B(Ue+(D-Ue)*_,j*_,je+(T-je)*_,W,N,q,.006,.002,z),me(W,N,q,u(Re,.112,.156),52,E===2?2:1,h,.084,void 0,Ee)}}{((D,T,j,E,_)=>{for(let W=0;W<_*O;W++){const q=k()*T,Z=(k()<.5?-1:1)*(j-.03-Math.pow(k(),3)*.4),ee=D.ox+D.ax*q+D.cx*Z,U=D.oz+D.az*q+D.cz*Z;k()<.62?Xe(w,ee,E+.006,U,-Math.PI/2+u(k,-.45,.45),k()*6.3,u(k,-.3,.3),u(k,.04,.065),Zo(k).multiplyScalar(u(k,.85,1.25))):Xe(y,ee,E+.012,U,-Math.PI/2+u(k,-.6,.6),k()*6.3,u(k,-.6,.6),u(k,.07,.11),new He(u(k,.42,.58),u(k,.28,.38),u(k,.1,.16)))}})(U0,go,k0,Yt,64);const x=Te(60613);((D,T,j,E,_,W)=>{for(let q=0;q<W;q++){const N=u(x,T,j),ee=(q%2===0?-1:1)*(E-u(x,.28,.8)),U=Math.round(u(x,7,15));for(let Y=0;Y<U;Y++){const F=Math.pow(x(),.7)*u(x,.16,.32),J=x()*Math.PI*2,X=N+Math.cos(J)*F*1.6,Q=Math.max(-E+.22,Math.min(E-.22,ee+Math.sin(J)*F)),oe=D.ox+D.ax*X+D.cx*Q,re=D.oz+D.az*X+D.cz*Q;if(x()<.72)Xe(w,oe,_+.006+Y*4e-4,re,-Math.PI/2+u(x,-.3,.3),x()*6.3,u(x,-.25,.25),u(x,.075,.11),Zo(x).multiplyScalar(u(x,1,1.3)));else{const pe=x()<.5?new He(u(x,.5,.62),u(x,.33,.42),u(x,.1,.15)):new He(u(x,.32,.42),u(x,.2,.26),u(x,.08,.12));Xe(y,oe,_+.02,re,-Math.PI/2+u(x,-.7,.7),x()*6.3,u(x,-.9,.9),u(x,.11,.16),pe)}}}})(U0,1,go-.3,k0,Yt,3)}const $e=[],Be=()=>{if(!$e.length)return;const g=Te(31702974),x=new R,G=Math.atan2(-Ct.ax,-Ct.az);for(let D=0;D<Math.round(1888*O);D++){const[T,j]=$e[D%$e.length];x.lerpVectors(T,j,u(g,.06,1));const[E,_]=tt(Ct,x.x,x.z),W=Math.min(.79+E,-.18-E,-_-.97),q=Math.min(u(g,.145,.218),.83*W),N=(g()<.17?new He(.103,.154,.052):new He(.05,.079,.039)).multiplyScalar(u(g,.62,1.44)),Z=G+u(g,-1.3,1.3);vs.set(u(g,.92,2.97),Z,u(g,-1.06,1.06),"YXZ"),js.set(q*u(g,1.46,1.87),q,q),h.add(_s.compose(x,Sn.setFromEuler(vs),js),N)}},_e=(g,x,G)=>{const D=g<0,T=Te(D?2363:2974),j=Te(D?29742363:23632974),E=(N,Z,ee)=>{const[U,Y]=H(Ct,N,g*Z);return new R(U,ee,Y)},_=[],W=(N,Z,ee,U=0)=>{B(N.x,N.y,N.z,Z.x,Z.y,Z.z,ee,ee*.72);for(let Y=0;Y<U;Y++){const F=N.clone().lerp(Z,(Y+u(T,.27,.99))/U),[J,X]=tt(Ct,F.x,F.z),Q=J>.301,oe=X*g<1.048,re=X*g+u(T,oe?-.185:-.121,.132),we=!D&&F.y<2.64&&!oe?Math.max(1.159,re):re,pe=J+u(T,-.087,.104),ue=Q?F.y-u(T,.05,.151):oe?Math.max(oo.gateway.top+.155-.145*(we/.98)**2,F.y+u(T,.036,.104)+.065*Math.sin(8*X)**4):F.y+u(T,-.108,.143),ce=E(Q?u(T,.32,.383):!D&&we>1.19?Math.min(pe,-.03):pe,we,ue);B(F.x,F.y,F.z,ce.x,ce.y,ce.z,.0034,.0014),_.push([F,ce,T()<.4&&ce.y>2.25])}return Z};if(D){const N=W(E(-.198,1.74,0),E(-.202,1.81,.52),.043),Z=W(N,E(-.216,1.762,.937),.031),ee=W(Z,E(-.213,1.32,1.32),.021),U=W(ee,E(-.223,1.22,1.87),.013),Y=W(U,E(-.152,1.31,2.285),.011),F=W(Z,E(-.224,1.914,1.56),.022),J=W(F,E(-.205,1.745,2.285),.013),X=Te(31702363),Q=(pe,ue,ce)=>{const ke=W(pe,E(u(X,-.509,-.431),ue,ce),.011);for(let Ce=0;Ce<8;Ce++){const Le=Ce*2.4+X(),Oe=E(u(X,-.611,-.376),Math.max(1.089,ue+u(X,.184,.342)*Math.cos(Le)),ce+u(X,.174,.331)*Math.sin(Le)),Pt=pe.clone().lerp(ke,u(X,.71,1));$e.push([Pt,W(Pt,Oe,.005)])}};Q(ee,1.41,1.597),Q(U,1.306,1.911),Q(Y,1.772,2.134),Q(J,2.254,2.112),Q(F,1.858,1.711),Q(F,2.276,1.473),Q(F,2.649,1.884),Q(Z,2.115,1.034),W(J,E(.05,1.376,2.37),.009,8),W(J,E(.13,2.153,2.28),.008,7);const oe=W(Y,E(.064,1.128,2.62),.01,6),re=W(oe,E(.241,1.462,2.435),.008,6);W(re,E(.277,1.124,2.205),.006,7),W(oe,E(-.021,1.345,2.712),.007,5);let we=oe;for(const pe of[.932,.745,.556,.367,.178,-.011,-.2]){const ue=oo.gateway.top+.08-.145*(pe/.98)**2;we=W(we,E(.187+.012*Math.sin(pe*6),pe,ue+.009),.009,3),pe===.745&&W(we,E(.383,.619,2.629),.004,3)}}else{const N=W(E(-.191,1.43,0),E(-.192,1.356,.72),.023),Z=W(N,E(-.193,1.536,1.53),.018),ee=W(Z,E(-.22,1.295,2.231),.013),U=W(ee,E(.005,1.16,2.555),.011,8);W(U,E(.091,1.167,2.353),.008,5),W(U,E(.015,1.576,2.68),.009,6);const Y=W(U,E(.176,.924,2.516),.007,2),F=W(Y,E(.197,.705,2.567),.006,3);W(F,E(.337,.34,2.65),.005,2),W(ee,E(-.122,1.77,2.448),.008,6),W(ee,E(.025,1.181,2.289),.007,6)}const q=new R;for(let N=0;N<x;N++){const[Z,ee]=_[N%_.length];q.lerpVectors(Z,ee,u(j,.195,1));const U=gt(j,N%5?1:2).multiplyScalar(u(j,.62,1.28)),[Y,F]=tt(Ct,q.x,q.z),J=Math.abs(F)<1.106&&Y<.329,X=J?u(j,.66,1.257):u(j,.45,2.67);Xe(h,q.x,q.y,q.z,X,N*2.4,u(j,-.39,.39),u(j,.059,J?.105:.128),U)}for(let N=0;N<G;N++){const[Z,ee,U]=_[N%_.length],Y=U&&j()<(D?.67:.48);q.lerpVectors(Z,ee,u(j,Y?.78:.68,1));const F=Y?new He(u(j,.26,.55),u(j,.012,.04),u(j,.17,.38)):gt(j,1).multiplyScalar(u(j,.44,1));Xe(i,q.x,q.y,q.z,j()*6,j()*6,j()*6,u(j,.021,Y?.043:.05),F)}},Pe=[];for(const g of o.climbers){const x=g.q[0]-g.p[0],G=g.q[1]-g.p[1],D=Math.hypot(x,G);if(D<1)continue;const T=x/D,j=G/D,[E,_]=Yo(...g.p),W=E>29&&E<29.6&&_<-1.7&&_>-2.1,q=E>8&&E<26.1&&Math.abs(_)<2.3||W?$():void 0,[N,Z]=tt(Ve,...g.p),ee=Math.hypot(N+3.384,Z-2.459)<.05&&Math.abs(D-17.1)<.05&&Math.abs(g.top-1.95)<.01,[U,Y]=tt(Y0,...g.p),F=Math.abs(U-1.205)<.02&&Math.abs(Y+1.261)<.02,[J,X]=tt(st,...g.p),Q=Math.abs(J+8.048)<.01&&Math.abs(X+1.904)<.01&&Math.abs(D-6)<.01,[oe,re]=tt(so,...g.p),we=Math.abs(oe+15.2)<.06&&Math.abs(D-4.664)<.02,pe=(we||Math.abs(oe+10.57)<.05&&Math.abs(D-4.5)<.01)&&re>1.8&&re<2.3&&g.base===void 0,ue=Math.max(1,Math.floor(D/3.2));for(let ce=0;ce<ue;ce++){const ke=n()>.8&&g.base===void 0;if(ke&&!Q&&!pe)continue;const Le=ke?pe?we?2.649977:2.82019:3.48:(ce+.5)*(D/ue)+(g.base===void 0?u(n,-.6,.6):0),Oe=ke?0:g.base===void 0?u(n,1.4,2.6):D,Pt=g.p[0]+T*(g.stemAt??Le)+g.n[0]*.12,xt=g.p[1]+j*(g.stemAt??Le)+g.n[1]*.12;if(a(Pt,xt,.05))continue;const Nt=ee&&ce===0?$():void 0,qt=g.top===2.42&&g.base===1.65&&Math.abs(tt(Ct,...g.p)[0]-.16)<.001,Ot=h.mats.length,Kt=i.mats.length,ot=qt?uo([P,h.mats,h.cols,i.mats,i.cols]):void 0,At=pe?uo([P,h.mats,h.cols,i.mats,i.cols]):void 0,Bt=0;B(Pt-g.n[0]*.06,Bt,xt-g.n[1]*.06,Pt-g.n[0]*.04,g.top*.7,xt-g.n[1]*.04,.045,.028);const p0=Q?uo([P,h.mats,h.cols,i.mats,i.cols]):void 0;for(let dt=0;!ke&&dt<2;dt++){const zt=u(n,-.5,.5);n(),B(Pt-g.n[0]*.04,g.top*.45,xt-g.n[1]*.04,Pt+T*zt-g.n[0]*.03,g.top-u(n,.3,.6),xt+j*zt-g.n[1]*.03,.018,.01)}const Jt=Math.round(Oe*62*O);for(let dt=0;dt<Jt;dt++){const zt=u(n,-.5,.5)*Oe,kt=Math.pow(n(),.7),l0=g.top+.2-kt*(g.base===void 0?Math.min(2.4,g.top*.85):g.top-g.base)*(.55+.45*Math.cos(zt*1.4));if(l0<.25)continue;const e0=.08+u(n,0,.3)*(1-kt*.6)+(l0>g.top-.25?u(n,-.35,.05):0),i0=u(n,.14,.26),it=n(),It=Math.round(u(n,14,26)),Vt=Zo(n);it<.25&&Vt.setRGB(u(n,.42,.55),u(n,.01,.03),u(n,.08,.14));for(let et=0;et<It+14;et++){const yt=u(n,-1,1)*i0,Qt=u(n,-1,.6)*i0,_0=u(n,-.4,1)*i0,F0=g.p[0]+T*(Le+zt+yt)+g.n[0]*(e0+_0),W0=l0+Qt,ao=g.p[1]+j*(Le+zt+yt)+g.n[1]*(e0+_0);if(W0<.15||a(F0,ao,-.05)&&W0<2)continue;const mo=F&&tt(Y0,F0,ao)[0]<1.99?uo([h.mats,h.cols,i.mats,i.cols]):void 0;if(et<It){const Ps=Vt.clone().multiplyScalar(u(n,.8,1.15));Xe(i,F0,W0,ao,n()*6,n()*6,n()*6,u(n,.045,.07),Ps)}else Xe(h,F0,W0,ao,n()*6,n()*6,n()*6,u(n,.08,.12),gt(n,1));mo==null||mo()}}if(At){const dt=ke?we?910:1036:h.mats.length-Ot,zt=ke?we?1329:1464:i.mats.length-Kt;At();const kt=Te(we?24612455:24552800),l0=(et,yt,Qt)=>new R(g.p[0]+T*et+g.n[0]*Qt,yt,g.p[1]+j*et+g.n[1]*Qt),e0=(et,yt,Qt)=>B(et.x,et.y,et.z,yt.x,yt.y,yt.z,Qt,.56*Qt),i0=l0(Le,-.01,.103),it=l0(Le,.91,.142);e0(i0,it,.033);const It=[];for(const[et,yt]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const Qt=yt+(we?.93+.42*et:0),_0=l0(Le+et*.38,Qt*.79,.175);e0(it,_0,.014);const F0=l0(Le+et,Qt,u(kt,.19,.27));e0(_0,F0,.009);for(let W0=0;W0<12;W0++){const ao=_0.clone().lerp(F0,.08+W0/12),mo=ao.clone().addScaledVector(new R(T,0,j),u(kt,-.18,.18)).addScaledVector(new R(g.n[0],0,g.n[1]),u(kt,.015,.16));mo.y+=u(kt,-.205,.12),e0(ao,mo,.0035),It.push([ao,mo])}}const Vt=()=>{const et=new R;for(let yt=0;yt<dt+zt;yt++){const Qt=yt>=dt,[_0,F0]=It[yt%It.length];et.lerpVectors(_0,F0,u(kt,Qt?.71:.06,1));const W0=Qt?Zo(kt).multiplyScalar(u(kt,.36,.83)):gt(kt,1).multiplyScalar(u(kt,.66,1.04));Qt&&(W0.g*=.6),Xe(Qt?i:h,et.x,et.y,et.z,kt()*6.28,kt()*6.28,kt()*6.28,Qt?u(kt,.022,.044):u(kt,.082,.124),W0)}};ke?Pe.push(Vt):Vt()}if(ot){const dt=h.mats.length-Ot,zt=i.mats.length-Kt;ot(),_e(Math.sign(tt(Ct,...g.p)[1]),dt,zt)}if(p0){p0();const dt=Te(24642265),zt=Te(25392196),kt=(It,Vt,et)=>new R(Pt+T*It+g.n[0]*(et-.12),Vt,xt+j*It+g.n[1]*(et-.12)),l0=(It,Vt,et,yt)=>B(It.x,It.y,It.z,Vt.x,Vt.y,Vt.z,et,yt),e0=kt(0,g.top*.7,.08),i0=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],it=new R;for(const It of i0){let Vt=e0;for(const[et,[yt,Qt]]of It.entries()){const _0=kt(yt,Qt,u(dt,.16,.24));l0(Vt,_0,.015-.002*et,.013-.002*et);const F0=et===0?4:7;for(let W0=0;W0<F0;W0++){const ao=Vt.clone().lerp(_0,(W0+.5)/F0),mo=kt(yt+u(dt,-.165,.173),Qt+u(dt,-.155,.128),u(dt,.25,.46));l0(ao,mo,.004,.0017);const Ps=dt()<(Qt>1.66?.42:.14),Wn=Math.round(28*O);for(let ts=0;ts<Wn;ts++){it.lerpVectors(ao,mo,Math.sqrt((ts+zt())/Wn));const ba=gt(zt,zt()<.37?2:1).multiplyScalar(u(zt,.72,1.48));Xe(h,it.x,it.y,it.z,u(zt,.38,2.62),ts*2.4,zt()*6.28,u(zt,.058,.11),ba)}if(Ps)for(let ts=0;ts<Math.round(8*O);ts++)it.lerpVectors(ao,mo,u(zt,.72,1)),Xe(i,it.x,it.y,it.z,zt()*6,zt()*6,zt()*6,u(zt,.028,.054),new He(u(zt,.65,.94),u(zt,.045,.137),.027))}Vt=_0}}}if(!ke){for(const dt of[1.2,2,2.8]){if(Q||At||g.base!==void 0||dt>g.top-.15||dt<Bt+.3)continue;const zt=g.p[0]+T*Le+g.n[0]*.035,kt=g.p[1]+j*Le+g.n[1]*.035;A.obox(zt,kt,T,j,Oe+.4,.008,dt-.004,dt+.004)}Nt==null||Nt(),te.push({x:Pt,z:xt,kind:"cicada"})}}if(ee){const ce=Te(2203),ke=Te(22033),Ce=(Le,Oe,Pt=!1)=>{const xt=De(Le.map(([Nt,qt],Ot)=>{const[Kt,ot]=tt(Ve,g.p[0]+T*Nt+g.n[0]*.094,g.p[1]+j*Nt+g.n[1]*.094);return[Kt,ot,qt,Oe*.77**Ot]}));for(let Nt=1;Nt<Le.length;Nt++)if(!(Le[Nt][1]<.9))for(let qt=0;qt<4;qt++){const Ot=xt.getPoint((Nt-1+(qt+.85)/4)/(Le.length-1)),Kt=(qt%2?-1:1)*u(ke,.065,.19),ot=u(ke,.032,.125),At=Ot.clone().add(new R(T*Kt+g.n[0]*ot,u(ke,-.14,.09),j*Kt+g.n[1]*ot));B(Ot.x,Ot.y,Ot.z,At.x,At.y,At.z,.004,.0015,z);for(let Bt=0;Bt<Math.round(17*O);Bt++){const{x:p0,y:Jt,z:dt}=Ot.clone().lerp(At,ce());Pt&&Bt%5===0&&Xe(i,p0,Jt,dt,ce()*6,ce()*6,ce()*6,.063,Zo(ce)),Xe(h,p0,Jt,dt,u(ce,.2,2.9),ce()*6.28,ce()*6.28,u(ce,.082,.153),gt(ce,1).multiplyScalar(u(ce,.4,.95)))}}};Ce([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Ce([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Ce([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Ce([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Ce([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Ce([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Ce([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Ce([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Ce([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Ce([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Ce([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}q==null||q()}const Ne=(g,x,G,D,T,j=!1)=>{if(a(g,x,.3))return;const E=Te(Math.round(g*1009+x*1709)),_=Te(Math.round(x*1777+g*379)),W=new R(g+u(E,-.14,.14),G*.49,x+u(E,-.14,.14));j&&(W.y=2.69),B(g,j?-.02:0,x,W.x,W.y,W.z,.16,.11);const q=T?6:5;for(let N=0;N<=q;N++){const Z=N*2*Math.PI/q+u(E,-.25,.25),ee=N===q?0:D*u(E,.36,.52),U=new R(g+Math.cos(Z)*ee,G*(N===q?.87:u(E,.65,.78)),x+Math.sin(Z)*ee);if(j&&N<q){const[,Y]=tt(st,U.x,U.z),F=jt.smoothstep(Y,-2.12,-1.34);U.y+=F*(.285+.033*Math.sin(3.7*Z)),U.x-=.11*F*st.cx,U.z-=.11*F*st.cz}B(W.x,W.y,W.z,U.x,U.y,U.z,.084,.043);for(let Y=0;Y<6;Y++){const F=Z+Y*2.4,J=D*u(E,.11,.27),X=U.clone().add(new R(J*Math.cos(F),D*u(E,-.025,.21),J*Math.sin(F)));B(U.x,U.y,U.z,X.x,X.y,X.z,.034,.012);const Q=D*u(E,.14,.21),oe=j&&N<q?.68+.055*Math.sin(F*3.7):.82;ve(X.x,X.y,X.z,Q*oe,.84);for(let re=0;re<18;re++){const we=re*2.4+F,pe=(re+.5)/9-1,ue=Math.sqrt(1-pe*pe),ce=new R(Math.cos(we)*ue,pe*.84,Math.sin(we)*ue).multiplyScalar(Q);j&&N<q&&(ce.multiplyScalar(.93+.1*Math.cos(7*we)),ce.y+=Q*.09);const ke=X.clone().addScaledVector(ce,.53),Ce=X.clone().add(ce);B(X.x,X.y,X.z,Ce.x,Ce.y,Ce.z,.011,.004);for(let Le=0;Le<Math.ceil(6+6*O);Le++){const Oe=Ce.clone().lerp(ke,_()*.42);Xe(h,Oe.x,Oe.y,Oe.z,u(_,.55,2.25),Math.PI/2-we+u(_,-1.35,1.35),u(_,-.75,.75),u(_,.1,.18),gt(_,Y%3===0?2:0))}}}}return se.push({x:g,z:x,r:.3}),te.push({x:g,z:x,kind:"cicada"}),W},_t=(g,x,G)=>{const D=g+u(n,-.4,.4),T=x+u(n,-.4,.4);B(g,0,x,D,G,T,.26,.2,I),B(D,G-.6,T,D,G+.15,T,.3,.34,I);const j=26;for(let E=0;E<j;E++){const _=E%3===0,W=_?u(n,.35,.75):u(n,-.45,.1),q=E*2.399+n()*.25;Xe(m,D,G+(_?.12:0),T,W,q,u(n,-.15,.15),(_?.75:1)*u(n,.9,1.15),gt(n,2))}se.push({x:g,z:x,r:.35})},pt=(g,x,G)=>{B(g,0,x,g,G*.3,x,.12,.1);const D=new zo(.06,.5,G-.7,10,6),T=D.getAttribute("position");for(let E=0;E<T.count;E++){const _=T.getY(E)/(G-.7)+.5,W=Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*.5+.04,q=Math.atan2(T.getZ(E),T.getX(E)),N=W*(.9+.15*Math.sin(q*5+_*9));T.setXYZ(E,Math.cos(q)*N,T.getY(E),Math.sin(q)*N)}D.computeVertexNormals(),D.translate(g,.7+(G-.7)/2,x),b.push(D);const j=Math.round(1700*O);for(let E=0;E<j;E++){const _=n(),W=.6+_*(G-.6),q=.55*Math.sin(Math.min(1,(1-_)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,N=n()*Math.PI*2;Xe(f,g+Math.cos(N)*q,W,x+Math.sin(N)*q,u(n,-1.2,0),N+Math.PI/2,u(n,-.5,.5),u(n,.13,.18),gt(n,1))}},[Tt,lt]=H(Ve,-2.93,-.24);if(!a(Tt,lt,.3)){const g=Te(22031);De([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),De([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const x=Te(22034);for(const G of[-1,1]){const D=G<0?-.88:.36,T=G<0?2.24:2.56;for(let j=0;j<5;j++){const E=u(g,-3.05,-2.42),_=G*(.32+j*.29),W=u(g,2.71,3.16),q=De([[-2.86,D,T,.033],[(E-2.86)/2,D*.45+_*.55,T+(W-T)*.37,.021],[E,_,W,.008]]),[N,Z]=H(Ve,E,_);me(N,W,Z,u(g,.26,.41),162,1,h,.155,void 0,x);const ee=q.getPoint(.64),[U,Y]=H(Ve,E+.115,_+G*.09),F=Math.max(2.45,W-.28);B(ee.x,ee.y,ee.z,U,F,Y,.014,.003,z),me(U,F,Y,u(g,.124,.195),59,1,h,.14,void 0,x)}}}Ne(-149.3,37,4.6,2.6,!0),Ne(-147.2,42.8,4.2,2.4,!0),Ne(-168.46,11.7,6,3.4,!1),Ne(-163,15.9,5.2,3,!1),Ne(-175.35,7,4.4,3,!0);const rt=Ne(-158.37,62.56,4,2.2,!0,!0);Ne(-139,47,5,3,!1),Ne(-166.5,79.7,4.2,2.4,!0);const Je=$();_t(-188.4,75.6,9),Je();for(const[g,x,G]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])_t(g,x,G);for(const[g,x,G]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])pt(g,x,G);const Ke=(g,x,G)=>{for(let T=0;T<34;T++){const j=T/34,E=.15+j*1.15,_=new He(u(n,.1,.14),u(n,.2,.25),u(n,.15,.19));Xe(p,g,.04,x,-E,T*2.399+n()*.2,0,G*(1.05-j*.45)*u(n,.9,1.1),_)}se.push({x:g,z:x,r:.35*G+.2})},ht=(g,x,G=1)=>{for(let D=0;D<12;D++){const T=n()*6.3,j=u(n,.1,.6);B(g,0,x,g+Math.sin(T)*Math.sin(j)*.5*G,Math.cos(j)*.5*G,x+Math.cos(T)*Math.sin(j)*.5*G,.012*G,.01*G),Xe(p,g+Math.sin(T)*Math.sin(j)*.5*G,Math.cos(j)*.5*G,x+Math.cos(T)*Math.sin(j)*.5*G,-j-.2,T,u(n,-.3,.3),u(n,.5,.75)*G,gt(n,0))}for(let D=0;D<4;D++){const T=g+u(n,-.25,.25),j=u(n,.85,1.1)*G,E=x+u(n,-.25,.25);B(g,0,x,T,j,E,.009*G,.005*G),Xe(l,T,j,E,0,n()*6,1.4,.06,new He(.8,.28,.03))}se.push({x:g,z:x,r:.4})};_t(-169.9,11.6,5.4),_t(-169.7,28.4,4.3),ht(-178.87,26.5,2.4),ht(-178.15,26.19,2.1),ht(-172.2,28.4),Ke(-178,28.1,.75),Ke(-183.1,12.5,.9),Ke(-169.4,12.2,.7);const mt=(g,x,G,D,T,j,E=0,_=0)=>{const W=Math.hypot(G-g,D-x),q=(G-g)/W,N=(D-x)/W,Z=new qo(W-E,T-.08,j-.1);if(_>0){const U=Z.getAttribute("position");for(let Y=0;Y<U.count;Y++)U.getX(Y)<0&&U.setX(Y,U.getX(Y)+_)}Z.rotateY(-Math.atan2(N,q)),Z.translate((g+G-E*q)/2,(T-.08)/2,(x+D-E*N)/2),b.push(Z);const ee=Math.round(W*j*260*O);for(let U=0;U<ee;U++){const Y=u(n,0,W-E),F=n();let J=u(n,-.5,.5)*j,X=u(n,.05,T);F<.4?X=T+u(n,-.04,.02):J=(F<.7?-.5:.5)*j+u(n,-.03,.03);const Q=Y<_?uo([f.mats,f.cols]):void 0;Xe(f,g+q*Y-N*J,X,x+N*Y+q*J,u(n,-1.5,1.5),n()*6.3,u(n,-1,1),.07*u(n,.8,1.2),gt(n,1)),Q==null||Q()}for(let U=.3;U<W-E;U+=.6)se.push({x:g+q*U,z:x+N*U,r:j*.5+.05})};for(const[g,x,G]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const D=g<=.2?$(!0):void 0,T=g===3.1?4.75-g:0;mt(...H(st,g,1.23),...H(st,x,1.23),G,.59,0,T);for(let j=g+.28;j<x;j+=.47){const[E,_]=H(st,j,1.11),W=j<g+T?$(!0):void 0;me(E,G-.1,_,.24,95,0,h,.072,{col:()=>new He(.36,.45,.84),frac:.24,sc:l,size:.043}),W==null||W()}D==null||D()}{const g=Te(22862540),x=new qo(2,2,2,27,9,6).toNonIndexed(),G=x.getAttribute("position");for(let re=0;re<G.count;re++){const we=G.getX(re),pe=G.getY(re),ue=G.getZ(re),ce=jt.smoothstep(pe,.35,1),ke=1-jt.smoothstep(we,-1,-.74),Ce=1.63+1.49*we+ke*(.093*ue*ue+.06*ce),Le=jt.smoothstep(Ce,2.02,3.1),Oe=1.29-.15*ke+.044*Math.sin(Ce*5+ue)+.024*Math.cos(13*Ce-ue)-.047*ue*ue,Pt=jt.lerp(Oe,1.46,Le),xt=pe===-1?-.01:.24+(Pt-.24)*(.5+.5*pe),Nt=jt.clamp(.235+.2*Ce,.425,.835),qt=1-jt.smoothstep(xt-Nt,.03,.35),Ot=1.284+ue*(.235-.042*ce-.046*ke)+.013*Math.sin(9*Ce+pe),Kt=jt.lerp(Ot,1.23+.245*ue,Le),ot=jt.lerp(Kt,.984+.009*Math.sin(13*Ce),qt*Math.max(0,-ue)),[At,Bt]=H(st,Ce,ot);G.setXYZ(re,At,xt,Bt)}x.computeVertexNormals(),b.push(x);const D=new R,T=new R,j=new R,E=new R,_=new R,W=new R,q=new R,N=new $0,Z=new R,ee=new R,U=Te(25402286),Y=Te(22862541),F=new Do(D,T,j);for(let re=0;re<G.count;re+=3){D.fromBufferAttribute(G,re),T.fromBufferAttribute(G,re+1),j.fromBufferAttribute(G,re+2),F.getNormal(E);const we=-E.x*st.cx-E.z*st.cz,pe=-E.x*st.ax-E.z*st.az,ue=Math.max(.08,we,pe*1.52,E.y*.55),ce=Math.floor(685*Math.sqrt(O)*F.getArea()*ue+g());for(let ke=0;ke<ce;ke++){q.lerpVectors(D,T,g()).lerp(j,1-Math.sqrt(g()));const[Ce,Le]=tt(st,q.x,q.z);if(q.y<Math.min(.87,Math.max(.45,.26+.2*Ce)))continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,U()*Math.PI);const Oe=jt.smoothstep(q.y,.58,1.37),Pt=jt.smoothstep(Ce,2.16,3.1),xt=jt.smoothstep(Ce,.31,2.95)*(.36+.64*Oe),Nt=gt(U,U()<.26+.55*xt?2:1).multiplyScalar((u(U,.86,1.51)+.28*Oe)*(1+.19*xt));Nt.r*=1+.28*Oe+.21*xt,Nt.b*=1-.14*Oe-.17*xt;for(const qt of[-1,1]){_.copy(W).multiplyScalar(qt).addScaledVector(E,u(U,.27,.83)),_.y+=u(U,-.21,.16)+.25*Oe,_.normalize(),Z.crossVectors(_,E).normalize().applyAxisAngle(_,u(U,-.62,.62)),N.makeBasis(Z,_,ee.crossVectors(Z,_));const Ot=.89*(Le-.921);N.scale(ee.setScalar(Math.min(Ot,u(U,.049-.01*Pt,.09-.025*Pt)))).setPosition(q),f.add(N,Nt.clone().multiplyScalar(u(U,.79,1.18)))}if(q.y>1.01&&Le<1.26&&Y()<.031){const qt=new He(.35,.48,.91).multiplyScalar(u(Y,.81,1.13));for(let Ot=0;Ot<4;Ot++)Xe(l,q.x,q.y,q.z,Y()*6,Ot*2.4,Y()*6,u(Y,.024,.043),qt)}}}const J=new qo(2,2,2,20,9,5).toNonIndexed(),X=J.getAttribute("position");for(let re=0;re<X.count;re++){const we=X.getX(re),pe=X.getY(re),ue=X.getZ(re),ce=4.033+.941*we,ke=jt.smoothstep(ce,3.1,3.44),Ce=jt.smoothstep(ce,3.77,4.38),Le=Ce*Math.sin(Math.PI*jt.clamp((ce-3.77)/1.31,0,1)),Oe=ue*ue*jt.smoothstep(pe,.48,1),xt=.588+(1.46+ke*(.029+.019*Math.sin(ce*9+ue)-.043*Oe)+Le*(.21-.109*Oe+.016*Math.cos(21*ce))-.588)*(.5+.5*pe),Nt=jt.smoothstep(xt,.845,1.22),Ot=1.23+(.245+ke*(.009*Math.sin(ce*11+pe)-.046*Oe)+Le*(.02-.08*pe*pe))*ue+ke*(.042-.018*Ce)*(1-Nt),[Kt,ot]=H(st,ce,Ot);X.setXYZ(re,Kt,xt,ot)}J.computeVertexNormals(),b.push(J);const Q=Te(22862544),oe=Te(22862555);for(let re=0;re<X.count;re+=3){F.setFromAttributeAndIndices(X,re,re+1,re+2),F.getNormal(E);const we=-E.x*st.cx-E.z*st.cz,pe=Math.max(0,we,E.y*.36),ue=Math.floor(1990*Math.sqrt(O)*F.getArea()*pe+Q());for(let ce=0;ce<ue;ce++){q.lerpVectors(D,T,Q()).lerp(j,1-Math.sqrt(Q()));const[ke,Ce]=tt(st,q.x,q.z);if(q.y<.865)continue;const Le=jt.smoothstep(ke,3.82,4.49),Oe=u(Q,.042,.067)+Le*u(Q,.009,.032),Pt=Math.min(Oe,.88*(5.02-ke),.88*(Ce-.922));if(Pt<.029)continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,Q()*6.28),_.copy(W).addScaledVector(E,u(Q,.36,1.12)),_.y+=u(Q,-.17,.56),_.normalize(),Z.crossVectors(_,E).normalize().applyAxisAngle(_,u(Q,-.58,.58)),N.makeBasis(Z,_,ee.crossVectors(Z,_)),N.scale(ee.setScalar(Pt)).setPosition(q);const xt=jt.smoothstep(q.y,.86,1.45),Nt=jt.smoothstep(ke+.055*Math.sin(18*q.y),4.13,4.97),qt=gt(Q,Q()<.81-.19*Le?2:0);qt.r*=1.31+.19*xt-.09*Le,qt.b*=.78-.09*xt+.12*Le,qt.multiplyScalar((u(Q,.94,1.82)+xt*.42)*(.8+.2*xt)*(1-.35*Nt)),f.add(N,qt),we>.55&&oe()<Le*(.13+.32*Nt)*xt&&(_.applyAxisAngle(E,u(oe,1.45,3.17)),Z.crossVectors(_,E).normalize(),N.makeBasis(Z,_,ee.crossVectors(Z,_)),N.scale(ee.setScalar(Pt*u(oe,.72,.98))).setPosition(q),f.add(N,qt.multiplyScalar(u(oe,1.15,1.45))))}}}const Et=Te(31702363),Ft=[];for(const g of[-1,1]){const x=H(Ct,-.3,g*1.6),G=H(Ct,-3.7,g*1.6),D=g>0,T=f.mats.length;mt(...x,...G,D?1.1:.74,.68),(hn=b.pop())==null||hn.dispose();const j=new qo(2,2,2,32,7,8).toNonIndexed(),E=j.getAttribute("position");for(let Y=0;Y<E.count;Y++){const F=E.getX(Y),J=E.getY(Y),X=E.getZ(Y),Q=.5+.5*J,oe=jt.smoothstep(F,.76,1),we=(D?.159+.056*jt.smoothstep(Q,.03,.21):.182+.021*Math.cos(14*F)-.082*J*J)*(1-.19*Q**7),pe=(D?.375-.156*jt.smoothstep(Q,.07,.27):.36)*(1-F)/2+1.8*(1+F)+oe*we*Math.sqrt(Math.max(0,1-X*X)),ue=D?1.63-.087*pe-.061*X*X+.042*Math.sin(5*pe+X)-.09*oe:.135+.4*Math.exp(-((pe-.68)**2)/.32)+.053*Math.sin(8*pe)+.026*Math.cos(17*pe+X),ce=jt.lerp(D?.448:-.009,ue,Q),[ke,Ce]=H(Ct,-pe,1.6*g-X*we+.008*Math.sin(11*pe+J));E.setXYZ(Y,ke,ce,Ce)}j.computeVertexNormals(),b.push(j);const _=new Do,W=new R,q=new R,N=new R,Z=new R,ee=new R(0,1,0);let U=T;for(let Y=0;Y<E.count;Y+=3){if(_.a.fromBufferAttribute(E,Y),_.b.fromBufferAttribute(E,Y+1),_.c.fromBufferAttribute(E,Y+2),_.getNormal(W),W.y<-.6)continue;const F=-g*(W.x*Ct.cx+W.z*Ct.cz),J=Math.max(.35,F,W.y*.81),X=Math.floor(575*Math.sqrt(O)*J*_.getArea()+Et());for(let Q=0;Q<X;Q++){if(q.lerpVectors(_.a,_.b,Et()).lerp(_.c,1-Math.sqrt(Et())),q.y<(D?.568:.039))continue;const[oe,re]=tt(Ct,q.x,q.z);if(oe>-.32)continue;Z.copy(Math.abs(W.y)>.95?new R(1,0,0):ee).cross(W).normalize().applyAxisAngle(W,Et()*Math.PI*2),N.copy(Z).addScaledVector(W,u(Et,.44,1.41)),N.y+=u(Et,-.48,.21),N.normalize(),Z.crossVectors(N,W).normalize().applyAxisAngle(N,u(Et,-.58,.58));const we=Math.min(3.6,Math.max(.6,Math.round(-oe/.6)*.6)),pe=oe>-.87?.12:.389-Math.hypot(oe+we,re-1.6*g),ue=Math.min(u(Et,.053,.091),pe/1.1,(q.y-(D?.508:0))/1.1),ce=new $0().makeBasis(Z,N,Z.clone().cross(N)).scale(new R(ue,ue,ue)).setPosition(q),ke=gt(Et,Et()<.36?2:1).multiplyScalar(u(Et,.68,1.49));ke.r*=1.21,U<f.mats.length?(f.mats[U]=ce,f.cols[U++]=ke):Ft.push([ce,ke])}}}mt(Rt.x0+.6,Rt.z1-.55,Rt.x1-2.2,Rt.z1-.55,.85,.7),mt(Rt.x0+.5,Rt.z0+.8,Rt.x0+.5,Rt.z1-2.6,.95,.7),mt(Rt.x0+1.2,Rt.z0+.5,Rt.x1-3,Rt.z0+.5,.8,.6);{const g=(q,N,Z)=>{const[ee,U]=H(Ct,q,N);return new R(ee,Z,U)},x=(q,N,Z)=>{const ee=new Vs(q),U=6*(q.length-1),Y=[],F=[];for(let oe=0;oe<=U;oe++){const re=ee.getPoint(oe/U),we=Math.min(q.length-2,Math.floor(oe/6)),pe=jt.lerp(N[we],N[we+1],oe/6-we);for(let ue=0;ue<Z;ue++){const ce=ue*2*Math.PI/Z,ke=.032*Math.sin(5*ce+oe*.113)+.022*Math.cos(9*ce-oe*.12),Ce=pe*(1+ke+.031*Math.sin(2.44*oe+2*ce));if(Y.push(re.x+Ce*Math.cos(ce),re.y+(oe===0||oe===U?0:.008*Math.sin(3*ce+oe)),re.z+Ce*Math.sin(ce)),oe===U)continue;const Le=oe*Z+ue,Oe=oe*Z+(ue+1)%Z;F.push(Le,Le+Z,Oe,Oe,Le+Z,Oe+Z)}}const J=U*Z,X=J+Z;Y.push(...q[0].toArray(),...q[q.length-1].toArray());for(let oe=0;oe<Z;oe++){const re=(oe+1)%Z;F.push(X,oe,re,X+1,J+re,J+oe)}const Q=new Wo;Q.setAttribute("position",new G0(Y,3)),Q.setIndex(F),Q.computeVertexNormals(),P.push(Q)},G=g(-6.022,1.554,2.236),D=g(-5.93,1.078,2.84),T=g(-5.75,.55,3.5),j=g(-5.88,.046,4.39),E=g(-5.49,1.26,3.946);x([g(-7.567,1.724,-.051),g(-7.28,1.66,.6),g(-6.78,1.619,1.25),g(-6.36,1.58,1.75),G,D,T],[.202,.177,.161,.146,.142,.123,.109],20),x([D,g(-5.993,.71,3.491),j],[.086,.072,.054],12),x([G,g(-5.711,1.624,2.903),g(-5.638,1.463,3.268),E],[.107,.092,.074,.056],12);const _=Te(31702974),W=(q,N,Z)=>{const ee=_()*6.28;for(let U=0;U<N;U++){const Y=U/(N-1),F=-2.49+2.69*Y+u(_,-.17,.17),J=ee+2.4*U+u(_,-.146,.146),X=Z*u(_,.69,1)*(1-.35*(1-Y)**4),Q=gt(_,2).multiplyScalar(u(_,.71,1.32)*(1-.57*Y));Q.r*=1.13+.89*Y**6,Q.b*=.78,Xe(q0,q.x,q.y,q.z,F,J,u(_,-.36,.36),X,Q)}};W(T,104,1.175),W(j,87,1.034),W(E,78,.96)}{const g=Math.round(9e3*O);for(let x=0;x<g;x++){const G=u(n,Rt.x0+.9,Rt.x1-.3),D=u(n,Rt.z0+.9,Rt.z1-1);if(Oa(G,D))continue;const T=new He(u(n,.05,.1),u(n,.12,.2),u(n,.025,.045));Xe(v,G,0,D,u(n,-.35,.35),n()*6.3,u(n,-.3,.3),u(n,.06,.11),T)}}for(const g of x1.trees.slice(1)){const[x,G]=g.point;B(x,0,G,x,g.trunk+.54,G,.065,.04),me(x,g.trunk+g.crownHeight/2,G,g.crown/2,960,1,h,.076),se.push({x,z:G,r:.15})}for(const g of ns.cypresses)pt(g.at[0],g.at[1],g.height);for(const g of Ss.planters){const x=g.id===ns.lamp.bed?$(!0):void 0,G=(g.o[0]+g.o[1])/2;mt(...H(Y0,g.s[0],G),...H(Y0,g.s[1],G),g.planting.height,.34);for(let D=g.s[0]+.2;D<g.s[1];D+=.37){const[T,j]=H(Y0,D,G),E=g.id==="elena-south-east-bed-mouth"&&D<1.8,_=u(g0,1.14,1.38);me(T,E?_-.075:_,j,E?.159:.245,126,0,h,.068,{col:()=>new He(.85,.15,.025),frac:.12,sc:l,size:.044})}x==null||x()}{const g=Te(23302358),x=Te(23302367),G=new qo(2,2,2,32,10,4).toNonIndexed(),D=G.getAttribute("position");for(let ce=0;ce<D.count;ce++){const ke=D.getX(ce),Ce=D.getY(ce),Le=D.getZ(ce),Oe=1-jt.smoothstep(ke,-1,-.72),Pt=jt.smoothstep(Ce,.38,1),xt=3.51+1.64*ke+Oe*.07*Le*Le-.035*(1-Oe)*Pt,qt=.097+(1.28-.94*Oe+.042*Math.cos(6*xt+Le)+.026*Math.sin(15*xt)-.042*Le*Le-.097)*(.5+.5*Ce),Ot=jt.smoothstep(qt,.16,.39),Kt=.012*Math.sin(11*xt+5*Ce),ot=-1.125+.072*Le+Ot*(.041-.014*Pt+Kt+Le*(.047-.021*Pt-.021*Oe)),[At,Bt]=H(Y0,xt,ot);D.setXYZ(ce,At,qt,Bt)}G.computeVertexNormals(),b.push(G);const T=new Do,j=new R,E=new R;for(let ce=0;ce<D.count;ce+=3){T.setFromAttributeAndIndices(D,ce,ce+1,ce+2),T.getNormal(j);const ke=j.x*Y0.cx+j.z*Y0.cz,Ce=Math.max(ke,Math.abs(j.x*Y0.ax+j.z*Y0.az),j.y,0),Le=Math.floor(T.getArea()*Ce*2130*Math.sqrt(O)+g());for(let Oe=0;Oe<Le;Oe++){E.lerpVectors(T.a,T.b,g()).lerp(T.c,1-Math.sqrt(g()));const[,Pt]=tt(Y0,E.x,E.z),xt=Math.min(u(g,.052,.085),.87*(Pt+1.222),.87*(E.y-.153));if(xt<.036)continue;const Nt=gt(g,g()<.24?2:0).multiplyScalar(u(g,.86,1.53)+.32*E.y);if(Xe(f,E.x,E.y,E.z,u(g,.34,2.57),g()*6.28,g()*6.28,xt,Nt),E.y>1.13&&ke>.2&&x()<.012)for(let qt=0;qt<4;qt++)Xe(l,E.x,E.y,E.z,x()*6,qt*2.4,x()*6,.036,new He(.87,.081,.018))}}const _=Te(23302196),W=ns.lamp,q=p.geo.getAttribute("position");for(const[ce,ke,Ce]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Le=0;Le<46;Le++){const[Oe,Pt]=H(Y0,ce+u(_,-.036,.036),ke+u(_,-.018,.018)),xt=u(_,.54,1.18)*Ce;vs.set(-u(_,.16,1.08),2.4*Le,u(_,-.3,.3),"YXZ"),_s.compose(Pn.set(Oe,.104,Pt),Sn.setFromEuler(vs),js.setScalar(xt));let Nt=!0;for(let qt=0;qt<q.count;qt++){E.fromBufferAttribute(q,qt).applyMatrix4(_s);const[Ot,Kt]=tt(Y0,E.x,E.z),ot=.094*xt*Math.abs(q.getY(qt));if(Kt-ot<-1.239||Kt+ot>-.856||Math.hypot(Ot-W.s,Kt-W.o)<.096+ot||E.y-ot<.168&&(Ot-ot<.982||Kt-ot<-1.218||Kt+ot>-1.032)){Nt=!1;break}}Nt&&p.add(_s,gt(_,2).multiplyScalar(u(_,.71,1.85)))}const N=Te(2265067);for(let ce=0;ce<24;ce++){const[ke,Ce]=H(Y0,1.143+u(N,-.012,.012),-1.541+u(N,-.012,.012)),Le=u(N,.19,1.03);Xe(p,ke,-.001,Ce,-Le,.55+u(N,-.23,.305),u(N,-.09,.09),u(N,.073,.114)+.033*Le,gt(N,2).multiplyScalar(u(N,.82,1.68)))}const Z=(ce,ke,Ce)=>{const[Le,Oe]=H(Y0,ce,ke);return new R(Le,Ce,Oe)},ee=Te(22872330),U=new R,Y=(ce,ke,Ce,Le)=>B(ce.x,ce.y,ce.z,ke.x,ke.y,ke.z,Ce,Le),F=[1.848,-1.073,1.288];let J=Z(1.88,-1.146,.096);for(const[ce,ke,Ce,Le]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...F,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Oe=Z(ce,ke,Ce);Y(J,Oe,.015,.011),J=Oe;for(let Pt=0;Pt<4;Pt++){const xt=ce-Le*(1-.45*Pt),Nt=Pt===0?-.963:u(ee,-1.09,-.976),qt=Z(xt,Nt,Ce+u(ee,-.075,.156));Y(Oe,qt,.007,.003);for(let Ot=0;Ot<Math.round(48*O);Ot++)U.lerpVectors(Oe,qt,ee()),Xe(h,U.x,U.y,U.z,ee()*3,2.4*Ot,ee()*6,u(ee,.038,.081),gt(ee).multiplyScalar(u(ee,.92,1.64)));if(Pt===0&&(Ce<.4||Ce>1.2))for(let Ot=0;Ot<9;Ot++)U.lerpVectors(Oe,qt,u(ee,.7,1)),Xe(l,U.x,U.y,U.z,2.4*Ot,ee()*6,ee()*6,u(ee,.023,.043),new He(.92,u(ee,.035,.14),.012))}}const X=Te(22872358),Q=(ce,ke,Ce,Le=1)=>{const Oe=new R,Pt=new R,xt=new R,Nt=new R,qt=new R,Ot=new $0;let Kt=X()*Math.PI;for(const[ot,At,Bt]of ke){const p0=Z(ot,At,Bt);Y(ce,p0,Ce,.76*Ce),Ce*=.76,Oe.subVectors(p0,ce).normalize();const Jt=.011/(O*ce.distanceTo(p0));for(let dt=Jt*X();dt<1;dt+=Jt*u(X,.49,1.69)){U.lerpVectors(ce,p0,dt),Kt+=u(X,.88,2.18),Pt.set(0,1,0),Math.abs(Oe.y)>.93&&Pt.set(1,0,0),Pt.cross(Oe).normalize().applyAxisAngle(Oe,Kt);const zt=Le*u(X,.039,.067)*(.83+Math.min(.25,55*Ce));for(const kt of[-1,1]){xt.copy(Pt).multiplyScalar(kt).applyAxisAngle(Oe,u(X,-.35,.35)),xt.addScaledVector(Oe,u(X,.16,.85)),xt.y+=u(X,-.24,.42),xt.normalize(),Nt.crossVectors(xt,Oe).normalize().applyAxisAngle(xt,u(X,-.89,.89)),Ot.makeBasis(Nt,xt,qt.crossVectors(Nt,xt)),Ot.scale(qt.setScalar(zt*u(X,.72,1.07))).setPosition(U);const l0=gt(X,X()<.3?2:0).multiplyScalar(u(X,.79,1.53));h.add(Ot,l0)}}ce=p0}return ce},oe=Q(Z(...F),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),re=Q(oe,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),we=Q(oe,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);Q(re,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),Q(re,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const pe=Q(Z(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ue=Q(pe,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);Q(pe,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),Q(pe,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),Q(ue,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),Q(ue,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),Q(ue,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),Q(we,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),Q(we,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const g of la){const[x,G,D,T]=g;for(let j=0;j<3800*O;j++){const E=n(),_=n(),W=F=>(1-_)*(x[F]+(G[F]-x[F])*E)+_*(T[F]+(D[F]-T[F])*E),q=W(0),N=W(1),Z=u(n,-.38,.38),ee=n()*6.28,U=u(n,.035,.076),Y=gt(n,2);Math.hypot(q+154.68,N-61.42)<.445||Xe(v,q,.098,N,Z,ee,0,U,Y)}}{const g=Te(23422539);for(let x=0;x<3;x++){const G=x*2.4;for(let D=0;D<5;D++){const T=G+u(g,-.35,.39),j=.094+.016*D+u(g,-.007,.007),E=new Ro(1,0);E.scale(u(g,.013,.027),u(g,.007,.014),u(g,.021,.043)),E.rotateY(T+u(g,-.82,.82)),E.translate(y0+j*Math.sin(T),.095,L0+j*Math.cos(T)),M.push(E)}}for(let x=0;x<37;x++){const G=g()*Math.PI*2,D=u(g,.137,.257),T=y0+D*Math.sin(G),j=L0+D*Math.cos(G),E=g()<.39,_=Math.floor(u(g,3,8));for(let W=0;W<_;W++){const q=E?new He(.29,.19,.058):gt(g,2),N=u(g,.022,.047);vs.set(u(g,.43,1.26),G+W*2.4,u(g,-.21,.21),"YXZ"),Pn.set(T+u(g,-.009,.009),.097,j+u(g,-.009,.009)),js.set(N*u(g,1.55,2.65),N,N),v.add(_s.compose(Pn,Sn.setFromEuler(vs),js),q.multiplyScalar(u(g,.61,1.32)))}}}for(const g of[-1,1]){const[x,G]=H(R0,-1.55,g*1.34);for(let j=0;j<24;j++)Xe(c,x,Yt+.08,G,-u(g0,.14,.83),j*2.4,0,u(g0,.65,1.42),gt(g0,0));const[D,T]=H(R0,Po-1.65,g*.83);A.obox(D,T,1,0,.013,.013,2.82,3.46),me(D,2.78,T,.36,325,1,h,.075);for(let j=0;j<6;j++){const E=j*2.39;for(let _=0;_<11;_++)Xe(h,D+Math.cos(E)*.22,2.73-_*.05,T+Math.sin(E)*.22,2.1,E+_,0,.135,gt(g0,0))}}_t(-122.57,81.95,7.1),Ne(-138.07,82.45,4.3,2.2,!0),Ne(-142.07,86.45,5.7,3.4,!1),Ne(-139.07,98.45,5.5,2.6,!1);for(const[g,x]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ht(g,x,2.6);mt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let g=0;g<32;g++){const x=g/32,G=-138.39+x*3.68,D=90.36+x*8.22;me(G,u(g0,1.27,1.48),D,u(g0,.21,.32),90,1,h,.085,{col:()=>new He(.71,.024,.04),frac:.085,sc:l,size:.057})}mt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let g=0;g<9;g++)me(-134.95-g*.2,1.37,98.66+g*.12,.235,80,1,h,.08,{col:()=>new He(.71,.024,.04),frac:.09,sc:l,size:.055});mt(-135.95,83.3,-125,82.1,1.15,.65),mt(-124.9,82.1,-118.3,83.5,1.14,.69),mt(-118.2,86.22,-117.1,93.57,1.04,.85),mt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[g,x]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ht(g,x,2.38);Ne(-112.4,84.9,5.7,3.3,!1),_t(-111.8,89.3,8.7),pt(-115.2,86.8,5.4);const ft=Te(23612202);for(const g of[-1,1]){const x=(E,_,W)=>{const[q,N]=H(Ve,to.a0+E,g*_);return[q,Ye+W,N]},G=x(.58,1.18,0),D=x(.26,1.09,1.19),T=x(.205,.99,2.28);B(...G,...D,.031,.019),B(...D,...T,.019,.013);const j=g>0?6:3;for(let E=0;E<j;E++){const _=.24+.77*E/(j-1),W=g>0&&(E===2||E===4||E===5),q=x(.095,_+.08,2.47+ft()*.055),N=x(-.21,_,W?2.74+ft()*.26:2.45+ft()*.12);B(...T,...q,.01,.007),B(...q,...N,.007,.004);const Z=x(-.25,_-.08,N[1]-Ye-.16);B(...N,...Z,.004,.002);for(const[ee,U]of[[q,N],[N,Z]])for(let Y=0;Y<29*O;Y++){const F=ft(),J=ee[0]+F*(U[0]-ee[0]),X=ee[1]+F*(U[1]-ee[1]),Q=ee[2]+F*(U[2]-ee[2]);Xe(h,J,X,Q,ft()*3,Y*2.4,ft()*6,u(ft,.064,.125),gt(ft,1).multiplyScalar(u(ft,.78,1.68))),W&&Y%4===0&&Xe(i,J,X,Q,ft()*6,ft()*6,ft()*6,.078,Zo(ft))}}}const $t=Te(2361),Xt=(g,x,G=.065)=>{const[D,T]=H(Ve,to.a1-G,g);return[D,Ye+x,T]},o0=Xt(-.74,.65),Zt=Xt(-.49,1.06);B(...Xt(-1.09,0,.2),...o0,.026,.018),B(...o0,...Zt,.018,.012);for(const g of[-.96,-.69,-.38,-.16,.31,.72,.94]){const x=Xt(g*.78-.13,u($t,1.43,1.89)),G=Xt(g,u($t,1.94,2.24),.1);B(...Zt,...x,.008,.005),B(...x,...G,.005,.002);for(let D=0;D<42*O;D++){const T=$t(),j=x[0]+T*(G[0]-x[0]),E=x[1]+T*(G[1]-x[1]),_=x[2]+T*(G[2]-x[2]);Xe(h,j,E,_,$t()*3,D*2.4,$t()*6,u($t,.055,.098),gt($t,1))}}const S0=(g,x,G,D,T,j,E)=>{const _=x<0||g<0,W=_?.138:.385,q=Te(E),N=new Ro(1,3),Z=N.getAttribute("position"),ee=J=>Math.sign(J)*Math.pow(Math.abs(J),_?.47:.86),U=W+T*.42;for(let J=0;J<Z.count;J++){const X=Z.getX(J),Q=Z.getY(J),oe=Z.getZ(J),re=Math.sin(8*X+4*Q+12*oe+E),we=x+D*ee(oe),[pe,ue]=H(so,-g+G*ee(X)+.0101*we,we);Z.setXYZ(J,pe,U+T*ee(Q)*(.58+.045*re),ue)}N.computeVertexNormals(),b.push(N);const Y=new R,F=new R;for(let J=0;J<j*O;J++){const X=3*Math.floor(q()*Z.count/3);if(Y.fromBufferAttribute(Z,X).lerp(F.fromBufferAttribute(Z,X+1),q()),Y.lerp(F.fromBufferAttribute(Z,X+2),1-Math.sqrt(q())),Y.y<(_?.198:W+.004))continue;const Q=jt.smoothstep(Y.y,U,W+T),oe=gt(q,1).multiplyScalar(u(q,.65,1.28)+.46*Q);_||oe.multiplyScalar(.68),oe.r*=1.18+.3*Q,Xe(f,Y.x,Y.y,Y.z,u(q,.25,1.82),J*2.4,q()*6.28,u(q,.036,_?.063:.074),oe)}};S0(1.128,-1.347,.162,.382,.235,2950,28001),S0(1.38,-1.128,.205,.161,.224,1820,28002);const V0=uo([b,f.mats,f.cols]),no=f.mats.length;S0(1.17,1.27,.16,.22,.13,400,29671),S0(1.46,1.55,.21,.18,.16,460,29672),S0(1.23,1.91,.19,.22,.19,510,29673);const v0=f.mats.length-no;V0();{const g=Te(29672800),x=[],G=(T,j,E)=>{const[_,W]=H(so,-T,j);return new R(_,E,W)};for(const[T,j]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const E=G(T,j,.369);for(let _=0;_<12;_++){const W=g()*6.28,q=G(T+.109*Math.cos(W),j+.119*Math.sin(W),u(g,.457,.662));B(E.x,E.y,E.z,q.x,q.y,q.z,.004,.001),x.push([E,q])}}const D=new R;for(let T=0;T<v0;T++){const[j,E]=x[T%x.length];D.lerpVectors(j,E,u(g,.46,1));const _=gt(g,1).multiplyScalar(u(g,.32,.74));_.r*=1.36,Xe(f,D.x,D.y,D.z,u(g,.39,1.84),T*2.4,g()*6.28,u(g,.046,.091),_)}}for(const[g,[x,G,D,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())S0(-1.15,x,D,G,T,610,21970+g);const wt=Te(2197),Mt=Te(2799),M0=[],E0=(g,x,G)=>{const[D,T]=H(so,g+.0101*x,x);return new R(D,G,T)},J0=(g,x,G)=>{B(g.x,g.y,g.z,x.x,x.y,x.z,G?.005:.009,.002,G?P:M0);const D=new R,T=Math.round((G?16:24)*O);for(let j=0;j<T;j++){D.lerpVectors(g,x,.09+.91*(j+1)/T);const E=G?u(Mt,.22,1.44):u(Mt,1.32,2.68),_=G?u(Mt,.031,.068):u(Mt,.075,.148),W=gt(Mt,1).multiplyScalar(u(Mt,.54,1.26));G?W.multiply(new He(1.74,1.11,1.44)):W.multiply(new He(1.48,1.23,1.06)),Xe(G?f:h,D.x,D.y,D.z,E,2.4*j,Mt()*6.28,_,W)}};for(let g=0;g<28;g++){const x=-1.53+g*.112,G=E0(1.15,x,.115),D=E0(u(wt,1.1,1.19),x,u(wt,.19,.28));B(G.x,G.y,G.z,D.x,D.y,D.z,.014,.009);for(let T=0;T<6;T++){const j=E0(u(wt,1.01,1.3),x+u(wt,-.096,.096),u(wt,.34,.43)+.027*Math.cos(g*.45));J0(D,j,!0)}}const T0=g=>De(g.map(([x,G,D,T])=>{const j=E0(x,G,D),[E,_]=tt(Ve,j.x,j.z);return[E,_,D,T]}),M0),es=[T0([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),T0([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];T0([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),T0([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),T0([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),T0([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const ho=Te(21972799);for(const[g,x]of es.entries()){const G=g===0?11:31;for(let D=0;D<G;D++){const T=x.getPointAt((g===0?.59:.38)+(g===0?.41:.62)*D/(G-1)),[j,E]=tt(so,T.x,T.z),_=E0(u(wt,1.38,1.66),E+u(wt,-.13,.13),T.y+u(wt,-.33,.26));J0(T,_,!1);const W=T.clone().lerp(_,.64);J0(W,E0(j-.0101*E-.12,E+u(wt,-.16,.16),_.y+.14),!1);const q=2+Math.floor(4*ho());for(let N=0;N<q;N++){const Z=T.clone().lerp(_,u(ho,.22,.98)),ee=E0(u(ho,1.26,1.62),E+u(ho,-.12,.12),Z.y+u(ho,-.23,.09));J0(Z,ee,!1)}}}{const g=An.walls.find(U=>U.id===ns.sign.wall),[x,G]=g.points,D=w0(x,[G[0]-x[0],G[1]-x[1]]),T=(U,Y,F)=>{const[J,X]=H(D,U,-g.thickness/2-F);return new R(J,Y,X)},j=Te(23422286),E=Te(22862342),_=(U,Y,F,J,X)=>{B(U.x,U.y,U.z,Y.x,Y.y,Y.z,F,J);const Q=new R;for(let oe=0;oe<Math.round(X*O);oe++){Q.lerpVectors(U,Y,j());const re=gt(j,1).multiplyScalar(u(j,.85,1.72));Xe(h,Q.x,Q.y,Q.z,u(j,.44,2.62),oe*2.4,u(j,-.8,.8),u(j,.041,.083),re)}},W=T(1.76,.064,.29),q=T(1.65,.52,.139),N=T(1.71,.93,.115),Z=T(1.44,1.34,.136);_(W,q,.026,.019,8),_(q,N,.019,.014,16),_(N,Z,.014,.009,25);const ee=[[Z,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[N,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[q,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[U,Y]of ee){let F=U;for(const[J,[X,Q]]of Y.entries()){const oe=T(X,Q,u(j,.11,.195));_(F,oe,.009-.0014*J,.006-.001*J,J===0?19:10);const re=T(X+.04,Q+u(j,-.07,.054),u(j,.2,.26));_(oe,re,.003,.001,12);const we=Q>1?5:3;for(let pe=0;pe<we;pe++){const ue=F.clone().lerp(oe,(pe+.5)/we),[ce]=tt(D,ue.x,ue.z),ke=T(ce+u(E,-.035,.075),Math.min(1.51,ue.y+u(E,-.108,.072)),u(E,.206,.312));_(ue,ke,.003,.001,29)}F=oe}}for(let U=0;U<52;U++){const Y=T(u(j,1.42,1.95),.07,u(j,.255,.36)),F=T(u(j,1.16,2.17),u(j,.24,.56),u(j,.15,.56));_(Y,F,.007,.002,23)}}{const g=Te(228719),x=Te(228759),G=new Ro(1,2),D=G.getAttribute("position"),T=U=>Math.sign(U)*Math.pow(Math.abs(U),.65);for(let U=0;U<D.count;U++){const Y=T(D.getX(U)),F=T(D.getY(U)),J=T(D.getZ(U)),[X,Q]=H(K,-1.014+.29*Y,-.952+.052*J),oe=.348-.045*Y+.014*Math.sin(7*Y+3*J);D.setXYZ(U,X,.052+(.5+.5*F)*(oe-.052),Q)}G.computeVertexNormals(),b.push(G);for(const[U,Y]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let F=0;F<9;F++){const[J,X]=H(K,U+u(g,-.021,.021),u(g,-.974,-.935)),Q=F%3-1,[oe,re]=H(K,U+u(g,-.038,.043),-.948+Q*.047+u(g,-.013,.013)),we=Y+u(g,-.032,.023)-.022*Math.abs(Q);B(J,0,X,oe,we,re,.003,.001);for(let pe=0;pe<3;pe++)Xe(h,oe,we,re,u(g,.46,1.37),F*1.84+pe*2.14,u(g,-.49,.49),u(g,.029,.048),gt(g,2))}const j=new Do,E=new R,_=new R,W=new R,q=new R,N=new R,Z=new $0,ee=Te(228764);for(let U=0;U<D.count;U+=3){j.setFromAttributeAndIndices(D,U,U+1,U+2).getNormal(_);const Y=-_.x*K.cx-_.z*K.cz,F=_.x*K.ax+_.z*K.az,J=Math.max(.09,Y,-F,.87*_.y),X=Math.floor(5400*Math.sqrt(O)*j.getArea()*J+x());for(let Q=0;Q<X;Q++){E.lerpVectors(j.a,j.b,x()).lerp(j.c,1-Math.sqrt(x()));const oe=E.y<.177;if(oe&&(E.y<.074||Y<.15))continue;const re=oe?ee:x;W.set(0,1,0),Math.abs(_.y)>.95&&W.set(1,0,0),W.cross(_).normalize().applyAxisAngle(_,re()*6.28).addScaledVector(_,u(re,.29,.96)).normalize(),q.crossVectors(W,_).normalize().applyAxisAngle(W,u(re,-.64,.64)),Z.makeBasis(q,W,N.crossVectors(q,W));const[we,pe]=tt(K,E.x,E.z),ue=Math.min(u(re,.037,.059),.88*(we+1.356),.88*(-.818-pe)),ce=gt(re,2).multiplyScalar(u(re,.65,1.31)+.48*jt.smoothstep(E.y,.21,.39));ce.r*=1.23,ce.b*=.63,h.add(Z.scale(N.setScalar(ue)).setPosition(E),ce)}}}{const g=Te(23582367),x=Te(21962245),G=(Y,F,J)=>{const[X,Q]=H(K,Y,F);return new R(X,J,Q)},D=Y=>{De(Y.map(([Q,oe,re,we])=>{const[pe,ue]=tt(Ve,...H(K,Q,oe));return[pe,ue,re,we]}),M0);const[F,J,X]=Y[Y.length-1];return G(F,J,X)},T=(Y,F,J,X)=>B(Y.x,Y.y,Y.z,F.x,F.y,F.z,J,X,M0);D([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const j=D([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),E=D([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),_=D([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),W=[[j,-.862,.51,2.72],[j,-.96,.73,2.98],[j,-1.18,.64,3.18],[j,-1.29,.91,2.92],[j,-1.33,.37,3.14],[_,-1.13,1.09,3.22],[_,-1.39,.82,3.435],[_,-1.63,.51,3.43],[_,-1.71,1.1,3.16],[_,-1.89,.81,3.448],[E,-1.66,.56,2.81],[E,-1.93,.42,3.15],[E,-2.18,.59,3.01],[E,-2.12,.88,3.31],[E,-2.02,1.09,2.94],[E,-1.99,.56,2.76],[j,-1.21,.65,2.635],[_,-1.66,.69,3.2],[E,-1.99,.59,3.3]],q=new R;for(const[Y,F,J,X]of W){const Q=G(F,J,X);T(Y,Q,u(g,.009,.015),.006);for(let oe=0;oe<12;oe++){const re=oe*2.4+u(g,-.44,.44),we=u(g,.072,.213),pe=Y.clone().lerp(Q,u(g,.26,.98)),ue=X+u(g,-.12,.186),ce=Math.max(Math.min(ue,pe.y)<2.98?.444:.22,J+we*Math.cos(re)),ke=G(F+we*Math.sin(re),ce,ue);T(pe,ke,.004,.002);const Ce=jt.smoothstep(ue,2.68,3.49),Le=Math.round(42*O);for(let Oe=0;Oe<Le;Oe++){const Pt=Math.sqrt((Oe+x())/Le);q.lerpVectors(pe,ke,Pt);const xt=Ce*Pt,Nt=gt(x,x()<.39+.61*xt?2:1).multiplyScalar(u(x,.73,1.48)+xt*1.17);Nt.r*=1.05+.51*xt,Xe(h,q.x,q.y,q.z,u(x,.38,2.65)-.29*xt,re+2.4*Oe,x()*6.28,u(x,.05,.091),Nt)}}}const N=G(-1.64,.36,3.124),Z=G(-1.48,-.05,3.018),ee=G(-1.454,-.247,2.862);T(_,N,.014,.011),T(N,Z,.011,.009),T(Z,ee,.009,.008);const U=Te(21962248);for(const[Y,F,J,X]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const Q=G(Y,F,J);T(ee,Q,.007,.004);for(let oe=0;oe<7;oe++){const re=2.4*oe,we=ee.clone().lerp(Q,u(U,.31,.98)),pe=G(Y+X*Math.cos(re),F+.038*Math.sin(re),J+u(U,-.107,.073));T(we,pe,.003,.0015);const ue=Math.round(34*O);for(let ce=0;ce<ue;ce++){q.lerpVectors(we,pe,Math.sqrt((ce+U())/ue));const ke=gt(U,U()<.39?2:1).multiplyScalar(u(U,.73,1.48));Xe(h,q.x,q.y,q.z,u(U,.87,2.73),re+ce*2.4,U()*6.28,u(U,.043,.079),ke)}}}}{const g=Te(21962287),x=Te(22872197),G=(ee,U,Y)=>{const[F,J]=H(K,ee,-Y);return new R(F,U,J)},D=(ee,U,Y,F)=>B(ee.x,ee.y,ee.z,U.x,U.y,U.z,Y,F),T=G(1.13,.31,.34),j=G(1.19,1.39,.27),E=G(1.04,1.67,.236),_=G(.82,2.08,.268);D(T,j,.032,.022),D(j,E,.022,.016),D(E,_,.016,.011);const W=[[_,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[_,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[E,[[.81,1.92],[.69,1.86],[.65,1.61]]],[j,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[_,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[_,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[E,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[ee,U]of W){let Y=ee;for(const[F,[J,X]]of U.entries()){const Q=G(J,X,u(g,.295,.359));D(Y,Q,.011-.0015*F,.009-.0014*F);const oe=X>2.3?10:4;for(let re=0;re<oe;re++){const we=Y.clone().lerp(Q,(re+.5)/oe),pe=G(J+u(g,-.018,.098),X+u(g,Math.abs(J)<.46?-.01:-.075,.132),u(g,.326,.459));D(we,pe,.004,.0018);const ue=new R;for(let ke=0;ke<Math.round(9*O);ke++)ue.lerpVectors(we,pe,x()),Xe(h,ue.x,ue.y,ue.z,u(x,.42,2.41),ke*2.4,x()*6.28,u(x,.048,.103),gt(x,1));if(re%4===0)continue;const ce=Zo(x);for(let ke=0;ke<Math.round(13*O);ke++)ue.lerpVectors(we,pe,u(x,.42,1)),Xe(i,ue.x,ue.y,ue.z,x()*6,x()*6,x()*6,u(x,.027,.059),ce.clone().multiplyScalar(u(x,.65,1.34)))}Y=Q}}const q=Te(228741),N=Te(219641),Z=[[_,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[_,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[E,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[E,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[_,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[_,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[_,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[ee,U]of Z){let Y=ee;for(const[F,J]of U){const X=G(F,J,u(q,.355,.452));D(Y,X,Y===ee?.016:.01,.007);for(let Q=0;Q<8;Q++){const oe=Y.clone().lerp(X,(Q+.5)/8),[re]=tt(K,oe.x,oe.z),we=u(q,-.132,.205),pe=G(re+u(q,-.094,.094),Math.max(Math.abs(re)<.6?2.56:0,oe.y+we),u(q,.367,.592));D(oe,pe,.004,.0015);const ue=new R;for(let ce=0;ce<Math.round(24*O);ce++)ue.lerpVectors(oe,pe,N()),Xe(h,ue.x,ue.y,ue.z,u(N,.32,2.7),ce*2.4,N()*6,u(N,.046,.091),gt(N).multiplyScalar(u(N,.86,1.72)));if(q()<.17)for(let ce=0;ce<6;ce++)ue.lerpVectors(oe,pe,u(N,.7,1)),Xe(i,ue.x,ue.y,ue.z,N()*6,N()*6,N()*6,u(N,.026,.051),Zo(N))}Y=X}}}{const g=Te(22872196),x=new Ro(1,7),G=x.getAttribute("position"),D=F=>Math.sign(F)*Math.pow(Math.abs(F),.58);for(let F=0;F<G.count;F++){const J=G.getX(F),X=G.getY(F),Q=G.getZ(F),oe=.014*Math.sin(13*J+9*Q+8*X),re=D(X),we=.068*Math.sin(5*J+1.7*Q)+.044*Math.cos(8*Q-3*J),pe=.86+.545*re+(.5+.5*re)*we,ue=jt.smoothstep(re,-.96,-.08),ce=jt.smoothstep(pe,.427,.62),ke=ce*jt.smoothstep(J,-.14,.75),Ce=1.145+.125*ue+D(J)*(.47+.111*ue+oe-.055*re*re)+ke*(.269-.062*re+.026*Math.cos(8*Q+4*X)),Le=-.56-.04*ue+D(Q)*(.291+.024*ue+oe-.052*re*re)-ce*(.042+.029*Math.max(0,-Q))-.026*ke,[Oe,Pt]=H(K,Ce,Le);G.setXYZ(F,Oe,pe,Pt)}x.computeVertexNormals(),b.push(x);const T=new R,j=new R,E=F=>{const J=3*Math.floor(F()*G.count/3);T.fromBufferAttribute(G,J).lerp(j.fromBufferAttribute(G,J+1),F()),T.lerp(j.fromBufferAttribute(G,J+2),1-Math.sqrt(F()))};for(let F=0;F<Math.round(4900*O);F++){if(E(g),T.y<.522)continue;const J=jt.smoothstep(T.y,.34,1.4),X=gt(g,2).multiplyScalar(u(g,.75,1.46)+J*.69);Xe(h,T.x,T.y,T.z,u(g,.12,2.36),F*2.4,g()*6.28,u(g,.052,.082),X)}const _=Te(22872143),W=Te(21962328);for(let F=0;F<38;F++){const J=.783+.835*(F+_())/38,X=.303*jt.smoothstep(J,1.4,1.61),Q=.815+.0635*Math.floor(F/3),oe=-.81-.079*(Q-.775),[re,we]=H(K,Q,oe),[pe,ue]=H(K,Q+.018*Math.sin(31*Q),oe-.019),ce=.453+.012*Math.sin(22*Q);F%3===0&&B(re,.349,we,pe,ce,ue,.009,.006);const ke=J+X+u(_,-.07,.117),[Ce,Le]=H(K,ke,u(_,-.968,-.922)),Oe=u(_,.524,.736),Pt=-1.04-.18*jt.smoothstep(J,.82,1.58)+.265*jt.smoothstep(J+X,1.4,1.54),[xt,Nt]=H(K,J+X+u(W,-.055,.05),Pt+u(W,.008,.083)),qt=u(W,.465,.505);B(pe,ce,ue,xt,qt,Nt,.004,.003),B(xt,qt,Nt,Ce,Oe,Le,.003,.002);for(let Ot=0;Ot<Math.round(37*O);Ot++){const Kt=_(),ot=gt(_,_()<.44?2:0).multiplyScalar(u(_,.82,1.51)),At=Kt<.43?Kt/.43:(1-Kt)/.57,Bt=qt+At*((Kt<.43?ce:Oe)-qt);Xe(f,xt+At*((Kt<.43?pe:Ce)-xt),Bt,Nt+At*((Kt<.43?ue:Le)-Nt),u(_,.31,2.24),Ot*2.4,_()*6,Math.min(.82*(Bt-.425),u(_,.043,.079)),ot)}}const q=Te(25402196),N=Te(21962286);for(let F=0;F<340;F++){E(N);const[J,X]=tt(K,T.x,T.z);if(T.y<.76||J>.89||X>-.51)continue;const[Q,oe]=H(K,Math.max(.592,J-u(N,.08,.175)),X-.066),re=T.y+u(N,-.018,.131);B(T.x,T.y,T.z,Q,re,oe,.005,.002);for(let we=0;we<Math.round(15*O);we++){const pe=N();Xe(f,T.x+(Q-T.x)*pe,T.y+(re-T.y)*pe,T.z+(oe-T.z)*pe,u(N,.27,2.1),we*2.4,N()*6,u(N,.045,.073),gt(N,2))}if(F%2)for(let we=0;we<5;we++)Xe(f,Q,re,oe,N()*6,we*2.4,N()*6,u(N,.023,.045),gt(q,2))}const Z=Te(21962327);for(let F=0;F<192;F++){E(Z);const[J,X]=tt(K,T.x,T.z);if(T.y<.55||X>-.77&&T.y<1.25)continue;const[Q,oe]=H(K,J+u(Z,-.024,.024),Math.max(-1.023,X-(X<-.77?.044:.016))),re=T.y+u(Z,.012,.061);B(T.x,T.y,T.z,Q,re,oe,.004,.002);const we=3+Math.floor(Z()*4),pe=X<-.83&&J>.89&&re>.77&&re<1.24&&(J>1.58||F%2===0),ue=Math.abs(J-.85)<.035&&re>1.3&&re<1.4&&X>-.86&&X<-.68||Math.abs(J-1.71)<.08&&re>1.37&&X>-.8&&X<-.71;for(let ce=0;ce<we;ce++){const ke=u(Z,.68,1.25),Ce=pe?new He(.49*ke,.63*ke,.99*ke):gt(q,2).multiplyScalar(ke);ue&&Ce.setRGB(.42*ke,.56*ke,.95*ke),Xe(pe?l:f,Q,re,oe,u(Z,.15,2.45),ce*2.4+F,Z()*6.28,u(Z,.021,.044),Ce)}}const ee=Te(22872146),U=new ai,Y=new Do;U.direction.set(K.cx,0,K.cz);for(const[F,J]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[X,Q]=H(K,F+u(ee,-.036,.051),-1.12);U.origin.set(X,J-.052,Q);let oe=1/0;for(let ue=0;ue<G.count;ue+=3)Y.setFromAttributeAndIndices(G,ue,ue+1,ue+2),U.intersectTriangle(Y.a,Y.b,Y.c,!1,j)&&(oe=Math.min(oe,j.distanceTo(U.origin)));if(!Number.isFinite(oe))continue;U.at(oe,T);const[re,we]=H(K,F,u(ee,-1.026,-1.011));B(T.x,T.y,T.z,re,J,we,.0038,.002);for(let ue=0;ue<8;ue++){const ce=(ue+ee())*.096,ke=gt(ee,2).multiplyScalar(u(ee,.83,1.38));Xe(f,T.x+ce*(re-T.x),T.y+ce*(J-T.y),T.z+ce*(we-T.z),u(ee,.33,2.18),ue*2.4,ee()*6,u(ee,.029,.046),ke)}const pe=4+Math.floor(4*ee());for(let ue=0;ue<pe;ue++){const ce=2.4*ue,ke=.025*Math.sqrt(ue/pe),[Ce,Le]=H(K,F+ke*Math.cos(ce),-1.036),Oe=J+ke*Math.sin(ce);B(re,J,we,Ce,Oe,Le,.0016,.001);const Pt=u(ee,.89,1.38);Xe(l,Ce,Oe,Le,u(ee,.69,1.84),u(ee,-.43,1.44),ce,u(ee,.016,.027),new He(.46*Pt,.61*Pt,1.04*Pt))}}}const ln=new Ro(1,4);{const g=K,x=Te(21962287),G=Te(2287591),D=ln,T=D.getAttribute("position"),j=F=>Math.sign(F)*Math.pow(Math.abs(F),.66);for(let F=0;F<T.count;F++){const J=T.getX(F),X=T.getY(F),Q=T.getZ(F),oe=.018*Math.sin(7*J+9*Q+5*X),re=1-.24*jt.smoothstep(X,-.36,.91),[we,pe]=H(g,-1-.035*X+j(J)*(.251+oe)*re,-.43+j(Q)*(.134+oe)*re);T.setXYZ(F,we,.815+j(X)*(.462+oe)-.044*J+.028*Q,pe)}D.computeVertexNormals(),b.push(D);const E=D.getAttribute("normal"),_=new R,W=new R,q=new R,N=new R,Z=new R,ee=new R,U=new $0,Y=new Do;for(let F=0;F<T.count;F+=3){Y.setFromAttributeAndIndices(T,F,F+1,F+2),q.fromBufferAttribute(E,F);const J=-q.x*g.cx-q.z*g.cz,X=.18+.82*jt.smoothstep(J,-.45,.68),Q=Math.floor(Y.getArea()*X*2950*Math.sqrt(O)+x());for(let oe=0;oe<Q;oe++){if(_.lerpVectors(Y.a,Y.b,x()).lerp(Y.c,1-Math.sqrt(x())),_.y<.458)continue;N.set(0,1,0),Math.abs(q.y)>.94&&N.set(1,0,0),N.cross(q).normalize().applyAxisAngle(q,x()*Math.PI);const re=jt.smoothstep(_.y+u(x,-.108,.108),.68,1.32),we=jt.smoothstep(.55*q.y+.36*J+u(G,-.42,.42),-.25,.93),pe=gt(x,2).multiplyScalar(u(x,.58,1.12)+.72*we+.19*re);pe.r*=1.08+.34*we,pe.b*=.61,_.y>1.17&&x()<.1&&pe.setRGB(.37,.13,.036);for(const ue of[-1,1]){Z.copy(N).multiplyScalar(ue).applyAxisAngle(q,u(G,-.51,.51)).addScaledVector(q,u(x,.26,1.08)),Z.y+=u(x,-.27,.31)+.54*re,Z.normalize(),ee.crossVectors(Z,q).normalize().applyAxisAngle(Z,u(x,-.78,.78)),U.makeBasis(ee,Z,W.crossVectors(ee,Z));const ce=u(x,.03,.051+.007*re)*(.93+.18*we)*jt.smoothstep(_.y,.39,.49);U.scale(W.set(ce*u(G,.68,1.05),ce,ce)).setPosition(_),f.add(U,pe.clone().multiplyScalar(u(x,.64,1.26)))}}}}if(fe){const g=fe.getAttribute("position"),x=new R,G=new R,D=new Do,T=new R,j=new R,E=new R,_=new $0,W=Te(246422651);for(let q=0;q<g.count;q+=3){D.setFromAttributeAndIndices(g,q,q+1,q+2).getNormal(G);const N=G.x*st.cx+G.z*st.cz,Z=G.x*st.ax+G.z*st.az,ee=Math.floor(2380*Math.sqrt(O)*D.getArea()*Math.max(Z,N,G.y,0)+W());for(let U=0;U<ee;U++){x.lerpVectors(D.a,D.b,W()).lerp(D.c,1-Math.sqrt(W()));const[Y,F]=tt(st,x.x,x.z);if(x.y<.164||F<-1.666||Y<-3.627)continue;const J=gt(W,2).multiplyScalar(u(W,1.05,1.84)+.39*Math.max(0,G.y));J.r*=1.23,J.b*=.78,T.set(0,1,0),Math.abs(G.y)>.94&&T.set(1,0,0),T.cross(G).normalize().applyAxisAngle(G,W()*6.28).addScaledVector(G,u(W,.25,.98)).normalize(),j.crossVectors(T,G).normalize().applyAxisAngle(T,u(W,-.63,.63)),_.makeBasis(j,T,E.crossVectors(j,T));const X=Math.min(u(W,.059,.094),.88*(-F-.944));f.add(_.scale(E.set(1.18*X,X,X)).setPosition(x),J)}}}{const g=ln.getAttribute("position"),x=Te(23272287),G=new Do,D=new R,T=new R,j=new R,E=new R,_=new R,W=new $0;for(let q=0;q<g.count;q+=3){if(G.setFromAttributeAndIndices(g,q,q+1,q+2).getNormal(T),Math.min(G.a.y,G.b.y,G.c.y)>.52)continue;const N=Math.floor(5100*Math.sqrt(O)*G.getArea()+x());for(let Z=0;Z<N;Z++){if(D.lerpVectors(G.a,G.b,x()).lerp(G.c,1-Math.sqrt(x())),D.y<.405||D.y>.52)continue;const[ee,U]=tt(K,D.x,D.z);if(U>-.35)continue;const Y=Math.min(u(x,.049,.086),.78*(D.y-.388),.8*Math.min(ee+1.37,-.63-ee,U+.67,-.19-U));if(Y<.015)continue;const F=gt(x,2).multiplyScalar(u(x,.95,1.65));F.r*=1.23,F.b*=.65,j.set(0,1,0).cross(T).normalize().applyAxisAngle(T,x()*6.28).addScaledVector(T,u(x,.33,1.26)),j.y+=.41,j.normalize(),E.crossVectors(j,T).normalize().applyAxisAngle(j,u(x,-.61,.61)),W.makeBasis(E,j,_.crossVectors(E,j)),f.add(W.scale(_.set(Y*1.12,Y,Y)).setPosition(D),F)}}}if(rt){const g=An.walls.find(Z=>Z.id===ns.sign.wall),[x,G]=g.points,D=w0(x,[G[0]-x[0],G[1]-x[1]]),T=g.height+.065,j=(Z,ee,U)=>{const[Y,F]=H(D,Z,ee);return new R(Y,T+U,F)},E=(Z,ee,U,Y)=>B(Z.x,Z.y,Z.z,ee.x,ee.y,ee.z,U,Y),_=j(.74,.34,.166);E(rt,_,.047,.029);const W=Te(23282464),q=Te(24642540),N=new R;for(let Z=0;Z<8;Z++){const ee=.448+.134*Z,U=.108+.111*Math.sin(Z*.44)+u(W,-.043,.041),Y=j(ee,u(W,.043,.147),U);E(_,Y,.016,.007);for(let F=0;F<10;F++){const J=F*2.4+u(W,-.52,.52),X=u(W,-.11,.191),Q=j(ee+.118*Math.sin(J),-.066+.137*Math.cos(J),Math.max(.089,U+X));E(Y,Q,.004,.0018);const oe=X>.058&&W()<.21,re=Math.round(15*O);for(let we=0;we<re;we++){const pe=Math.sqrt((we+q())/re);N.lerpVectors(Y,Q,pe);const ue=gt(q,2).multiplyScalar(u(q,.75,1.49)*(.74+.53*pe));ue.r*=1.48,oe&&pe>.82&&ue.setRGB(.43,.083,.035);const ce=Math.min(.84*(N.y-T),u(q,.061,.1)*Math.sqrt(.5/O));Xe(f,N.x,N.y,N.z,u(q,.29,2.22),J+2.4*we,u(q,-.9,.9),ce,ue)}}}}{const g=Te(29742363),x=Te(22012972),G=(J,X,Q)=>{const[oe,re]=H(Ct,J,X);return new R(oe,Q,re)},D=(J,X)=>J+X>2.45&&J-X<4.27||J+X>6.31&&J-X<8.11,T=new R,j=Math.round(6+7*O);for(const J of ca){const X=J>6?.713:J<3?.69:.644;for(const Q of[-.3,0,.3]){const oe=J+Q,re=D(oe,.32)?.968:1.015,we=G(oe,re,.316),pe=G(oe,re,u(g,.363,.384)),ue=G(oe+u(g,-.033,.033),re,u(g,.495,.527));B(we.x,we.y,we.z,pe.x,pe.y,pe.z,.015,.012),B(pe.x,pe.y,pe.z,ue.x,ue.y,ue.z,.012,.007);const ce=u(g,.83,1.27),ke=X+u(g,-.018,.023)+(oe>7.59?.084:0);for(const[Ce,Le,Oe]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[ke,.975,2]]){const Pt=Ce<.48?pe:ue;for(const xt of[-.154,-.052,.052,.154]){const Nt=oe+xt+u(g,-.022,.022),qt=G(Nt,Le+u(g,-.014,.014),Ce+u(g,-1,1)*(Oe?.031:.008));B(Pt.x,Pt.y,Pt.z,qt.x,qt.y,qt.z,.0045,.0017);const Ot=x()*Math.PI*2;for(let Kt=0;Kt<j;Kt++){T.lerpVectors(Pt,qt,u(x,.59,1));const[ot,At]=tt(Ct,T.x,T.z),p0=D(ot,.17)?Le>1.1?.498-T.y:1.111-At:1.34-At,Jt=.89*Math.min(At-.797,p0),dt=u(x,.095,.133)*Math.pow(.5/O,.27),zt=gt(x,2).multiplyScalar(ce*(.77+.21*Oe)*u(x,.78,1.33));zt.r*=1.27;const kt=Oe?u(x,.61,1.98)-.14*Oe:u(x,.62,1.69);Xe(f,T.x,T.y,T.z,kt,Ot+Kt*2.4,u(x,-.44,.44),Math.min(dt,Jt,(T.y-.322)*(Oe?2.35:4.45)),zt)}}}}}const E=(J,X,Q,oe,re)=>{const we=G(X,Q,oe);return B(J.x,J.y,J.z,we.x,we.y,we.z,re,re*.72),we},_=Te(31722974),W=Te(31712363),q=(J,X,Q,oe,re)=>{const we=E(J,X,Q,oe,.014);for(let pe=0;pe<10;pe++){const ue=J.clone().lerp(we,u(_,.44,1)),[ce,ke]=tt(Ct,ue.x,ue.z),Ce=pe*2.4+u(_,-.4,.4),Le=E(ue,ce+Math.cos(Ce)*re,jt.clamp(ke+Math.sin(Ce)*.096,.948,D(ce,.32)?.961:1.159),ue.y+u(_,-.09,.155),.004),Oe=Le.y>1.41&&W()<.33,Pt=u(W,.109,.151)*(Oe?.82:1),xt=u(W,.69,1.22),Nt=7+Math.round(2*O);for(let qt=0;qt<Nt;qt++){const Ot=Ce+(qt+u(W,-.17,.17))*Math.PI*2/Nt,Kt=Oe?gt(W,2).multiplyScalar(1.63):new He(.039,.095,.058);Kt.multiplyScalar(xt*u(W,.78,1.25));const ot=u(W,1.05,2.07)-(Oe?.54:0);Xe(c,Le.x,Le.y,Le.z,ot,Ot,u(W,-.19,.19),Pt*u(W,.81,1),Kt)}}},N=E(G(5.773,1.144,.316),5.773,1.144,.64,.047),Z=E(N,6.045,.942,.918,.037),ee=E(Z,5.893,1.104,1.18,.028),U=E(ee,5.985,1.077,1.57,.022),Y=E(Z,6.264,.96,1.21,.025),F=E(Y,6.372,.951,1.568,.019);q(N,5.59,1.079,.844,.134),q(Z,5.648,1.04,.939,.121),q(ee,5.664,1.096,1.369,.134),q(U,5.728,1.109,1.765,.134),q(U,6.111,1.026,1.685,.143),q(F,6.243,.954,1.831,.132),q(F,6.521,.958,1.725,.135),q(Y,6.495,.948,1.324,.127),q(Y,6.124,1.022,1.323,.141)}Be();for(const g of Pe)g();(()=>{const g=Te(3170755),x=Te(3170756),G=(E,_,W)=>{const[q,N]=H(Ct,-E,_);return new R(q,W,N)},D=(E,_,W)=>(B(E.x,E.y,E.z,_.x,_.y,_.z,W,W*.43),_),T=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304]],j=new R;for(const[E,_,W]of T){const q=E>7.8,N=E>=7&&!q,Z=D(G(E,_,-.009),G(E,_,W*.36),.008),ee=g()*Math.PI*2,U=g()>.45;for(let Y=0;Y<10;Y++){const F=ee+Y*2.4,J=u(g,.093,.165),X=E+J*Math.cos(F),Q=E<7?Math.min(6.964,X):q?Math.max(7.872,X):X,oe=Math.max(N?2.041:1.211+.038*Q,_+J*Math.sin(F)),re=Y%3!==0,we=W*u(g,re?.8:.21,re?1.08:.66),pe=D(Z,G(Q,oe,we),.0036);for(let ue=0;ue<9;ue++){j.lerpVectors(Z,pe,u(x,.12,.99));const[ce,ke]=tt(Ct,j.x,j.z),Ce=E<7?7.025+ce:q?-ce-7.805:ke-1.975,Le=Math.min(ke-1.15+.038*ce,-ce-5.55,8.54+ce,j.y,Ce),Oe=gt(x,1).multiplyScalar(u(x,.63,1.32));Oe.r*=1.28,Oe.b*=.89,Xe(c,j.x,j.y,j.z,u(x,.51,2.13),F+ue*2.4,u(x,-.65,.65),Math.min(.86*Le,u(x,.063,.104)),Oe)}if(re&&x()<(U?.94:.49)){const ue=(U?new He(.84,.136,.395):new He(.59,.052,.24)).multiplyScalar(u(x,.67,1.19));Xe(l,pe.x,pe.y,pe.z,u(x,.21,1.28),Math.PI+u(x,-1.6,1.6),u(x,-.46,.46),u(x,.016,.028),ue)}}}})();for(const[g,x]of Ft)f.add(g,x);const jn=[h.build("leaves"),f.build("hedge-leaves"),c.build("big-leaves"),i.build("bougainvillea"),l.build("flowers"),d.build("fan-palms"),m.build("feather-palms"),p.build("blades"),v.build("lawn-tufts"),w.build("fallen-petals"),y.build("dry-leaves"),S.build("herbs"),q0.build("elena-straps")];if(A.vertexCount){const g=new Lt(A.build(),e.ironBlack);g.castShadow=!0,g.receiveShadow=!0,r.add(g)}for(const g of jn)g&&r.add(g);const Xo=(g,x,G)=>{if(!g.length)return;const D=ws(g),T=new Lt(D,x);T.castShadow=!0,T.receiveShadow=!0,T.name=G,r.add(T)};return Xo(P,e.bark,"trunks"),z.length&&Xo(z,Dn(new He(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),M0.push(...V),Xo(M0,Dn(new He(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Xo(I,e.palmBark,"palm-trunks"),Xo(C,e.foliageCore,"hedge-cores"),Xo(b,e.foliageCore,"foliage-cores"),Xo(M,e.soilMound,"soil-mounds"),{group:r,obstacles:se,emitters:te}}function ws(e){const o=[],s=[],a=[],t=[];for(const n of e){const h=(n.index,n),f=o.length/3,c=h.getAttribute("position"),i=h.getAttribute("normal"),l=h.getAttribute("uv");for(let d=0;d<c.count;d++)o.push(c.getX(d),c.getY(d),c.getZ(d)),i?s.push(i.getX(d),i.getY(d),i.getZ(d)):s.push(0,1,0),l?a.push(l.getX(d),l.getY(d)):a.push(0,0);if(h.index)for(let d=0;d<h.index.count;d++)t.push(h.index.getX(d)+f);else for(let d=0;d<c.count;d++)t.push(f+d);n.dispose()}const r=new Wo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("normal",new G0(s,3)),r.setAttribute("uv",new G0(a,2)),r.setIndex(o.length/3>65535?new X1(t,1):new Z1(t,1)),r.computeBoundingSphere(),r}let Q0=[],Zs=[];function Fo(e,o,s,a,t=28){const r=new J1(e.map(([n,h])=>new O0(n,h)),t);return r.translate(o,s,a),r}function t1(e,o,s=0){for(const a of _o)if(ks(a,e,o).d<=a.hw+s)return!0;for(const a of vo)if(Mo(a,e,o,s))return!0;return e>Rt.x0-s&&e<Rt.x1+s&&o>Rt.z0-s&&o<Rt.z1+s}function H2(){const e=[];for(const s of _o)for(const a of jc(s,s.front))e.push([yo(a)]);e.push([yo(h0(Ve,-2.6,ko+.01,-nt-.3,nt+.3))]);for(const{side:s,bays:a}of cn)for(const t of a)e.push([yo(h0(Ve,t-Us/2-.04,t+Us/2+.04,s*(nt+.25),s*(nt+In+.12)))]);e.push([yo(h0(Ve,j0.a0,j0.a1,-j0.hw,j0.hw))]),e.push([yo(h0(Ve,to.a0-.01,to.a1+.3,-1.7-.32,to.hw+.32))]),e.push([yo(h0(U0,-1,go+1.05,-k0-.3,k0+.3))]),e.push([yo([[Rt.x0,Rt.z0],[Rt.x1,Rt.z0],[Rt.x1,Rt.z1],[Rt.x0,Rt.z1]])]);for(const s of la)e.push([yo(s)]);e.push([yo(rr)]),e.push([yo(h0(Cn,-.4,4.55,-.6,.6))]),e.push([yo(h0(R0,-1.2,Po+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([yo(o)]),e}function yo(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],a=o[o.length-1];return(s[0]!==a[0]||s[1]!==a[1])&&o.push([s[0],s[1]]),o}function F1(e,o,s){for(const a of e){if(!as(o,s,a[0]))continue;let t=!1;for(let r=1;r<a.length;r++)as(o,s,a[r])&&(t=!0);if(!t)return!0}return!1}function Oo(e){return(o,s,a,t,r,n,h)=>{const f=(s+a)/2,c=(t+r)/2,i=e.p[0]+e.d[0]*f+e.n[0]*c,l=e.p[1]+e.d[1]*f+e.n[1]*c;o.obox(i,l,e.d[0],e.d[1],Math.abs(a-s),Math.abs(r-t),n,h)}}function O2(e,o,s,a,t,r){const n=(m,p)=>[o.p[0]+o.d[0]*m+o.n[0]*p,o.p[1]+o.d[1]*m+o.n[1]*p],h=n(s,.02),f=n(a,.02),c=n(a,r),i=n(s,r),l=t-r*.38;e.awning.quad([h[0],t,h[1]],[i[0],l,i[1]],[c[0],l,c[1]],[f[0],t,f[1]]),e.awning.quad([i[0],l,i[1]],[i[0],l-.2,i[1]],[c[0],l-.2,c[1]],[c[0],l,c[1]]);const d=Oo(o);for(const m of[s+.05,a-.05])d(e.ironB,m-.01,m+.01,0,r,l-.02,l)}function Y2(e,o,s,a,t){const r=Oo(o),n=t/2;cs(e,r,s,.85,a+.1,a+2.15),r(e.timberDark,s-n,s+n,0,.95,a-.12,a);for(const p of[s-n+.1,s,s+n-.1])r(e.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(e.timber,s-n,s+n,.88,.95,a+.95,a+1);for(let p=s-n+.04;p<=s+n-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(e.timber,s+p*n-.035,s+p*n+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+p*n-.009,s+p*n+.009,v-.009,v+.009,a,a+.95)}const h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],f=a+2.55,c=h(s-n-.15,0),i=h(s+n+.15,0),l=h(s+n+.15,1.15),d=h(s-n-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([d[0],f-.42,d[1]],[l[0],f-.42,l[1]],[i[0],f,i[1]],[c[0],f,c[1]],[0,0],[t+.3,0],[t+.3,m],[0,m]),e.soffit.quad([c[0],f-.05,c[1]],[i[0],f-.05,i[1]],[l[0],f-.46,l[1]],[d[0],f-.46,d[1]]),r(e.terra,s-n-.15,s+n+.15,1.08,1.15,f-.5,f-.42);for(const p of[-1,1])r(e.timberDark,s+p*(n+.05)-.05,s+p*(n+.05)+.05,0,1.05,f-.5,f-.42),r(e.timberDark,s+p*(n+.05)-.04,s+p*(n+.05)+.04,0,.08,f-1.1,f-.42)}function X2(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new ua(e);return s.colorSpace=c1,s.anisotropy=4,Ht({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function La(e,o,s,a,t=e.pane){const r=a-.51,[n,h]=H(o,s,0);for(const f of[-.077,.077])for(const c of[-.077,.077])St(e.ironB,o,s+f-.006,s+f+.006,c-.006,c+.006,r,r+.245);if(o===Ve){Q0.push(Fo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,h));for(const[l,d]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new bs(d,.004,6,24).rotateX(Math.PI/2).translate(n,r+l,h));const f=h0(o,s-.074,s+.074,-.074,.074);for(let l=0;l<f.length;l++){const[d,m]=f[l],[p,v]=f[(l+1)%f.length];t.quad([d,r,m],[p,r,v],[p,r+.244,v],[d,r+.244,m])}e.ironB.horizontal(h0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let c=h0(o,s-.09,s+.09,-.09,.09),i=r-.012;for(const[l,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=h0(o,s-l,s+l,-l,l);for(let p=0;p<4;++p){const v=(p+1)%4;e.ironB.quad([c[p][0],i,c[p][1]],[c[v][0],i,c[v][1]],[m[v][0],r-d,m[v][1]],[m[p][0],r-d,m[p][1]])}c=m,i=r-d}e.ironB.horizontal(c,i,!1)}else St(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);St(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),Q0.push(Fo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,h)),o===Ve?Q0.push(Fo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,h)):Q0.push(Fo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,h))}function N1(e,o,s,a,t,r,n,h){const f=[o.d[0]*Math.cos(n)*h+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*h+o.n[1]*Math.sin(n)],c=o.p[0]+o.d[0]*s+o.n[0]*.03,i=o.p[1]+o.d[1]*s+o.n[1]*.03,l=c+f[0]*(a/2),d=i+f[1]*(a/2),m=[f[0]*h,f[1]*h];e.timber.obox(l,d,m[0],m[1],a,.035,t,t+.06),e.timber.obox(l,d,m[0],m[1],a,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(l+f[0]*p*(a/2-.025),d+f[1]*p*(a/2-.025),m[0],m[1],.05,.035,t,r);for(let p=t+.08;p<r-.08;p+=.055)e.timber.obox(l,d,m[0],m[1],a-.08,.026,p,p+.035)}function To(e,o,s,a,t,r,n,h=e.timber){o(h,s,s+.05,n,n+.035,t,r),o(h,a-.05,a,n,n+.035,t,r),o(h,s,a,n,n+.035,t,t+.06),o(h,s,a,n,n+.035,r-.06,r);for(let c=t+.08;c<r-.08;c+=.055)o(h,s+.04,a-.04,n+.005,n+.035-.004,c,c+.035)}function ha(e,o,s,a,t,r,n,h=!1){const f=a/2+.06,c=.016,i=h?-.005:.01;for(let l=s-f+.05;l<=s+f-.04;l+=.105)o(e.ironG,l-c/2,l+c/2,n-c,n,t-.02,r+.02);for(const l of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-f,s+f,n-c*1.4,n+.004,l-.012,l+.012),o(e.ironG,s-f-.01,s-f+.01,i,n,l-.01,l+.01),o(e.ironG,s+f-.01,s+f+.01,i,n,l-.01,l+.01);if(h)for(const l of[s-f,s+f])o(e.ironG,l-.008,l+.008,n-c,n,t-.02,r+.02);else for(let l=t+.2;l<r-.1;l+=.3)o(e.ironG,s-f-.008,s-f+.008,.02,n,l-.008,l+.008),o(e.ironG,s+f-.008,s+f+.008,.02,n,l-.008,l+.008);o(e.painted,s-f-.08,s+f+.08,0,n+.07,r+.03,r+.1),o(e.painted,s-f-.04,s+f+.04,0,n+.04,r+.1,r+.15),o(e.terra,s-f-.05,s+f+.05,0,n+.05,t-.1,t-.03)}let oa=[];function Er(e,o,s,a){e({obox:(r,n,h,f,c,i,l)=>oa.push([r,n,l,a])},o-.01,o+.01,0,.002,s,s+.01)}function cs(e,o,s,a,t,r){const n=a/2;Er(o,s,t-.11,n+.08);const h=.17;o(e.glass,s-n,s+n,-.02,.006,t,r),o(e.painted,s-n-.12,s-n,0,h,t-.02,r+.12),o(e.painted,s+n,s+n+.12,0,h,t-.02,r+.12),o(e.painted,s-n-.12,s+n+.12,0,h,r,r+.12),o(e.painted,s-n-.17,s+n+.17,0,h-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-n,s+n,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-n-.14,s+n+.14,0,h+.07,t-.06,t),o(e.painted,s-n-.1,s+n+.1,0,h-.02,t-.11,t-.06)}function Z2(e,o,s,a,t){const r=a/2,n=2.12,h=t()<.7?e.timber:e.timberDark;o(h,s-r,s+r,-.04,0,0,n);const f=a>1.15?2:1,c=a/f;for(let i=0;i<f;i++){const l=s-r+i*c;for(let d=0;d<3;d++){const m=.18+d*.64;o(h,l+.09,l+c-.09,0,.022,m,m+.52)}o(e.ironB,l+c*(i===0?.85:.15)-.015,l+c*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,n+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,n+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,n,n+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,n+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,n+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,n+.09,n+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),Er(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function Ir(e,o,s,a){o(e.painted,s-.13,s+.13,0,.03,a-.08,a+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,a+t*.028-.006,a+t*.028+.006)}function o1(e,o,s,a){o(e.painted,s-.045,s+.045,.04,.13,.12,a-.15);for(let t=.6;t<a-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,a-.22,a-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function Dr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function K2(e,o,s){const a=Oo(o),t=(m,p,v=0)=>[o.p[0]+m*o.d[0]+v*o.n[0],p,o.p[1]+m*o.d[1]+v*o.n[1]],r=s?3.01:3.45,n=s?5.035:4.62,h=.1,f=-.17,c=s?.84:.76,i=s?.11:.98,l=i+c+(s?.3:.18),d=(m,p,v,b=v,M=o.H)=>{e.stucco.quadUV(t(p,b),t(m,v),t(m,M),t(p,M),[o.len-p,b],[o.len-m,v],[o.len-m,M],[o.len-p,M])};d(0,o.len,-.02,-.02,r),d(0,i,r),d(i+c,l,r),d(l+c,o.len,r);for(const m of[i,l]){const p=m+c;e.stucco.quad(t(m,r,f),t(m,r),t(m,n),t(m,n,f)),e.stucco.quad(t(p,r),t(p,r,f),t(p,n,f),t(p,n)),a(e.painted,m,p,f,.018,r-.036,r),e.painted.quad(t(m,r-.036),t(m,r-.036,.018),t(p,r-.036,.018),t(p,r-.036));const v=y=>n+4*h*y*(1-y);for(let y=0;y<12;y++){const S=m+c*y/12,k=m+c*(y+1)/12,A=v(y/12),P=v((y+1)/12);d(S,k,A,P),e.stucco.quad(t(S,A,f),t(S,A),t(k,P),t(k,P,f)),e.timberDark.quad(t(k,n-.04,f),t(S,n-.04,f),t(S,A,f),t(k,P,f))}e.glass.quad(t(p,r,f),t(m,r,f),t(m,n-.04,f),t(p,n-.04,f)),a(e.timberDark,m,p,f,-.08,n-.055,n-.024),e.timberDark.quad(t(m,n-.055,f),t(m,n-.055,-.08),t(p,n-.055,-.08),t(p,n-.055,f));for(const y of[m,p-.032])a(e.timberDark,y,y+.032,f,-.08,r,n-.055);const b=s?.385:.345,M=r+.014,w=n-.059;for(const y of[!1,!0]){const S=!s&&y&&m===i?80*Math.PI/180:0,k=Math.cos(S),A=Math.sin(S),P=y?p-.033-b*k:m+.033,z=-.073+b*A,I=(L,ae,de)=>t(P+L*k+de*A,ae,z-L*A+de*k),[C,,se]=I(0,0,0),te=Oo({p:[C,se],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),O=y?p-.033:m+.033;for(const L of[M+.12,w-.17])a(e.ironB,O-.011,O+.011,-.092,-.052,L,L+.05);const B=.036,he=(L,ae,de,be)=>{te(e.timber,L,ae,-.019,.019,de,be),e.timber.quad(I(L,de,-.019),I(L,de,.019),I(ae,de,.019),I(ae,de,-.019))};he(0,B,M,w),he(b-B,b,M,w);const ve=(M+w)/2,me=s?21:11;for(const[L,ae]of[[M,M+.05],[ve-.03,ve+.03],[w-.05,w]])he(B,b-B,L,ae);for(const L of[M+.05,ve+.03])for(let ae=0;ae<me;ae++){const de=L+.003+ae*(s?.0425:.041),be=B,Qe=b-B;e.timber.quad(I(Qe,de,.015),I(be,de,.015),I(be,de+.032,-.014),I(Qe,de+.032,-.014)),e.timberDark.quad(I(be,de,.015),I(Qe,de,.015),I(Qe,de+.026,-.014),I(be,de+.026,-.014)),e.timberDark.quad(I(be,de+.026,-.014),I(Qe,de+.026,-.014),I(Qe,de+.032,-.014),I(be,de+.032,-.014))}}}}function J2(e,o){const s=Oo(o),a=(w,y,S)=>[o.p[0]+w*o.d[0]+S*o.n[0],y,o.p[1]+w*o.d[1]+S*o.n[1]],t=(w,y,S,k,A,P,z)=>{s(w,y,S,k,A,P,z),w.quad(a(y,P,k),a(y,P,A),a(S,P,A),a(S,P,k))},r=2.96,n=5.16,h=o.len-.095,f=w=>o.len-.126*w,c=(w,y,S)=>{const k=B=>[a(0,B,0),a(o.len,B,0),a(f(.945),B,.945),a(0,B,.945)],[A,P,z,I]=k(y),[C,se,te,O]=k(S);w.quad(A,I,z,P),w.quad(C,se,te,O),w.quad(z,I,O,te),w.quad(I,A,C,O),w.quad(P,z,te,se)};c(e.painted,r-.17,r-.025),c(e.terra,r-.025,r),t(e.timberDark,0,h,.77,.895,n,n+.105),t(e.painted,0,h,.79,.946,n+.105,n+.21),t(e.painted,0,h,.93,.967,n+.116,n+.139);const i=[.19,1.31,2.52,h-.19];for(const w of i){t(e.timber,w-.05,w+.05,.78,.88,r,n-.068);for(const[y,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,w-S,w+S,.763,.895,n+y,n+Math.min(0,y+.025))}const l=(w,y)=>{t(e.timber,w,y,.803,.863,r+.845,r+.89),t(e.timber,w,y,.807,.859,r+.055,r+.09);const S=Math.ceil((y-w)/.115);for(let k=1;k<S;k++){const A=w+(y-w)*k/S;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let d=0;for(const w of i)l(d,w-.05),d=w+.05;l(d,h);const m=.99,p=o.H-.09,v=n+.21,b=w=>a(w*o.len/f(m),p-.085,0),M=w=>a(w,v-.085,m);e.soffit.quad(b(0),M(0),M(f(m)),b(f(m)));for(let w=0;w<17;w++){const y=f(m)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(w+k/6)*y,P=(w+(k+1)/6)*y,z=S(k),I=S(k+1),C=a(A*o.len/f(m),p+z,0),se=a(P*o.len/f(m),p+I,0),te=a(P,v+I,m),O=a(A,v+z,m);e.eaveClay.quad(C,se,te,O);const B=a(A,v+z-.032,m),he=a(P,v+I-.032,m);e.eaveClay.quad(he,B,O,te),e.painted.quad(M(P),M(A),B,he),!w&&!k&&e.painted.quad(M(A),b(A),C,O),w===16&&k===5&&e.painted.quad(b(P),M(P),te,se)}}}function Q2(e,o,s){const a=Oo(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),n=t/r,h=sr.some(({facade:c})=>[o.p,o.q].every(([i,l])=>c.some(([d,m])=>Math.hypot(i-d,l-m)<.001))),f=o.H>4.5;for(let c=0;c<r;c++){const i=n*(c+.5),l=s(),d=l<.62&&s()<.55;if(!h&&l<.62?(cs(e,a,i,.8,1,2),d?(To(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),To(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(To(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),To(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!h&&l<.8&&(cs(e,a,i,.5,1.45,1.95),ha(e,a,i,.5,1.45,1.95,.1)),f&&s()<.85){const m=s()<.5;Dr(o.p,o.q)||(cs(e,a,i,.8,3.55,4.75),m?(To(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),To(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(To(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),To(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber)))}s()<.3&&Ir(e,a,i+.9,.3)}t>3&&s()<.6&&o1(e,a,t-.25,o.H)}function el(e,o,s,a,t){e.stucco.obox(o,s,1,0,.6,.48,a,a+t),e.painted.obox(o,s,1,0,.7,.58,a+t,a+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,a+t+.06,a+t+.3);e.terra.obox(o,s,1,0,.8,.66,a+t+.3,a+t+.36),e.roof.obox(o,s,1,0,.74,.6,a+t+.36,a+t+.44)}function tl(e,o,s,a){cs(e,o,s,.85,a+.1,a+2.15),o(e.painted,s-.85,s+.85,0,.55,a-.1,a),o(e.ironB,s-.85,s+.85,.5,.54,a+.92,a+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,a,a+.93);o(e.ironB,s-.86,s-.84,0,.54,a+.92,a+.96),o(e.ironB,s+.84,s+.86,0,.54,a+.92,a+.96)}function ol(e,o,s,a,t,r){o(e.ironB,s-.015,s+.015,0,.26,a+.33,a+.36),o(e.ironB,s-.04,s+.04,0,.02,a+.2,a+.42),o(e.lantern,s-.07,s+.07,.17,.31,a,a+.28),o(e.ironB,s-.095,s+.095,.145,.335,a+.28,a+.33),o(e.ironB,s-.05,s+.05,.19,.29,a+.33,a+.38),o(e.ironB,s-.08,s+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*s+r.n[0]*.24,h=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:n,y:a+.14,z:h,hanging:!1})}function sl(e,o,s,a,t,r){const{at:n,y:h}=Qn.lamp,f=h-.12,c=h+.27,i=Oo(o),l=(P,z,I)=>[o.p[0]+o.d[0]*(n+P)+o.n[0]*z,I,o.p[1]+o.d[1]*(n+P)+o.n[1]*z],[d,,m]=l(0,r,f);i(e.ironB,n-.05,n+.05,0,.025,f-.32,f-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,f-.109,f-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,z])=>new R(...l(0,P,f+z)));Q0.push(new En(new Vs(p),24,.011,6,!1)),Q0.push(Fo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,f-.104,m));const v=new Wt,b=(P,z)=>[l(-P,r-P,z),l(P,r-P,z),l(P,r+P,z),l(-P,r+P,z)],M=b(.079,f),w=b(.142,c),y=b(.167,c+.03),S=b(.063,c+.164);for(let P=0;P<4;P++){const z=(P+1)%4;v.quad(M[P],M[z],w[z],w[P]),e.ironB.quad(y[P],y[z],S[z],S[P]);const I=new ii(new R(...M[P]),new R(...w[P]));Q0.push(new En(I,1,.012,6,!1))}for(const[P,z,I]of[[.092,f-.026,f],[.17,c,c+.03],[.066,c+.164,c+.195]])i(e.ironB,n-P,n+P,r-P,r+P,z,I);Q0.push(Fo([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,c+.195,m));const k=new Lt(v.build(),Ht({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new Lt(Fo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,f,m,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:d,y:f+.11,z:m,hanging:!1})}function nl(e,o,s,a){const t=Oo(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),h=r/n,f=o.H>4.5;for(let c=0;c<n;c++){const i=h*(c+.5),l=s();if(l<.42?(cs(e,t,i,.95,.85,1.95),s()<.6&&(To(e,t,i-.46,i-.01,.86,1.94,.008),To(e,t,i+.01,i+.46,.86,1.94,.008)),ha(e,t,i,.95,.85,1.95,.26),s()<.5&&Ir(e,t,i+.85,.32)):l<.62?Z2(e,t,i,s()<.5?1:1.4,s):l<.78&&(cs(e,t,i,.6,1.25,1.85),ha(e,t,i,.6,1.25,1.85,.12)),o.kind==="pool"&&l<.78&&s()<.6&&O2(e,o,i-Math.min(1,h*.42),i+Math.min(1,h*.42),2.45,1.15),f&&o.kind==="pool"&&s()<.5)Y2(e,o,i,3.3,Math.min(1.9,h*.8));else if(f){const d=s();if(d<.55){cs(e,t,i,.9,3.55,4.85);const m=V1(s)*1.3+.15,p=V1(s)*1.3+.15;N1(e,o,i-.58,.46,3.55,4.85,Math.PI-m,1),N1(e,o,i+.58,.46,3.55,4.85,p,1)}else d<.75?tl(e,t,i,3.3):d<.85&&(cs(e,t,i,.9,3.55,4.85),To(e,t,i-.46,i-.01,3.56,4.84,.06),To(e,t,i+.01,i+.46,3.56,4.84,.06))}c%3===1&&s()<.7&&ol(e,t,Math.min(r-.3,i+h*.5),2.25,a,o)}r>3&&s()<.75&&o1(e,t,.25,o.H),r>7&&s()<.5&&o1(e,t,r-.25,o.H)}function V1(e){return e()}function al(e,o){const s=Oo(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function dn(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,n=o.H-.06,h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],f=h(-.05,.55),c=h(o.len+.05,.55),i=h(o.len+.05,-t),l=h(-.05,-t),d=Math.hypot(.55+t,r);e.roof.quadUV([f[0],n,f[1]],[c[0],n,c[1]],[i[0],n+r,i[1]],[l[0],n+r,l[1]],[0,0],[o.len+.1,0],[o.len+.1,d],[0,d]),e.soffit.quad([c[0],n-.05,c[1]],[f[0],n-.05,f[1]],[l[0],n+r-.05,l[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([f[0],n-.05,f[1]],[c[0],n-.05,c[1]],[i[0],n+r-.05,i[1]],[l[0],n+r-.05,l[1]]);const m=Oo(o);for(let p=.18;p<o.len-.1;p+=.5)m(e.timberDark,p-.04,p+.04,0,.55-.12,n-.13,n-.05);m(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),m(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[p,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const M=new zo(.036,.04,.05,12,1,!1);M.rotateX(Math.PI/2),M.rotateY(Math.atan2(o.n[0],o.n[1])),M.translate(p+o.d[0]*b-o.n[0]*.028,n+.018,v+o.d[1]*b-o.n[1]*.028),Zs.push(M)}}m(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,n+r),m(e.terra,-.06,o.len+.06,-t-.12,-t+.1,n+r-.02,n+r+.07),m(e.terra,-.06,o.len+.06,-t-.08,-t+.06,n+r+.07,n+r+.12);for(const p of[-.05,o.len+.05]){const v=h(p,.55),b=h(p,-t);e.stucco.quad([v[0],n-.05,v[1]],[b[0],n-.05,b[1]],[b[0],n+r-.03,b[1]],[v[0],n-.03,v[1]]),e.stucco.quad([v[0],n-.03,v[1]],[b[0],n+r-.03,b[1]],[b[0],n-.05,b[1]],[v[0],n-.05,v[1]])}}function As(e,o,s,a,t,r,n,h){const f=new gs;f.moveTo(-s,a),f.lineTo(-r,a),f.lineTo(-r,n),f.absarc(0,n,r,Math.PI,0,!0),f.lineTo(r,a),f.lineTo(s,a),f.lineTo(s,t),f.lineTo(-s,t),f.lineTo(-s,a);const c=new Gs(f,{depth:h,bevelEnabled:!1,curveSegments:28}),[i,l]=H(e,o,0),d=new $0().makeBasis(new R(e.az,0,-e.ax),new R(0,1,0),new R(e.ax,0,e.az));return d.setPosition(i,0,l),c.applyMatrix4(d),c}function St(e,o,s,a,t,r,n,h){const[f,c]=H(o,(s+a)/2,(t+r)/2);e.obox(f,c,o.ax,o.az,a-s,r-t,n,h)}function rl(e){const o=new Wt,s=new Io;s.name="architecture";const a=new Wt,t={stucco:new Wt,painted:new Wt,glass:new Wt,timber:new Wt,timberDark:new Wt,ironG:new Wt,ironB:new Wt,terra:new Wt,eaveClay:new Wt,roof:new Wt,lantern:new Wt,ceramic:new Wt,rubber:new Wt,soffit:new Wt,pane:new Wt,awning:new Wt,shutterG:new Wt,coir:new Wt,hose:new Wt},r=[],n=[],h=[],f=[],c=w0(I0.origin,I0.along),i=[];Q0=[],Zs=[],oa=[];const l=H2();for(const $ of Di)l.push([yo($)]);const d=Ta.filter($=>!$.passage||$.passage==="Calle Elena covered walkway").map($=>[yo($.ring),...$.holes.map(yo)]);let m=[];try{m=v1.difference(v1.union(d[0],...d.slice(1)),...l)}catch($){console.warn("pilot: clipping failed",$),m=d.map(K=>K)}const p=($,K)=>{for(const ie of Ta)if(as($,K,ie.ring)){const fe=Ts(ie.id)/4294967296;return ie.floors>=2?5.75+fe*.5:ie.floors===1?3.15+fe*.3:2.6}return 5.9};for(const $ of m){const K=$[0];if(Math.abs(ea(K))<1.5)continue;let ie=0,fe=0;for(const qe of K)ie+=qe[0],fe+=qe[1];ie/=K.length,fe/=K.length;let ze=p(ie,fe);if(!as(ie,fe,K)){const qe=K[0],De=K[1];ze=p((qe[0]+De[0])/2+.01,(qe[1]+De[1])/2+.01)}t.stucco.seed=Ts(String(ie.toFixed(1)))%997/997;const ge=Te(Ts(ie.toFixed(1)+"/"+fe.toFixed(1)))()<.62,xe=$.map((qe,De)=>{const V=qe.slice(0,-1),ne=ea(V);return(De===0?ne>0:ne<0)?V:V.slice().reverse()});for(const qe of xe)for(let De=0;De<qe.length;De++){const V=qe[De],ne=qe[(De+1)%qe.length],ye=ne[0]-V[0],Me=ne[1]-V[1],Fe=Math.hypot(ye,Me);if(Fe<.05)continue;const at=[ye/Fe,Me/Fe],Ae=[at[1],-at[0]],[Ze,ut]=tt(X0,(V[0]+ne[0])/2,(V[1]+ne[1])/2),vt=Ze>-2&&Ze<32&&Math.abs(ut)<12?a:t.stucco,r0=Dr(V,ne);r0?K2(t,{p:V,d:at,n:Ae,len:Fe,H:ze},r0==="loggia"):vt.quad([ne[0],-.02,ne[1]],[V[0],-.02,V[1]],[V[0],ze,V[1]],[ne[0],ze,ne[1]],0,-.02);const le=(V[0]+ne[0])/2+Ae[0]*.5,Se=(V[1]+ne[1])/2+Ae[1]*.5;if(Gi(le,Se))continue;let Ee="back";for(const _e of _o)ks(_e,le,Se).d<_e.front+.6&&(Ee="lane");le>Rt.x0&&le<Rt.x1&&Se>Rt.z0&&Se<Rt.z1&&(Ee="pool");{const _e=Se>68?Za:Xa,Pe=_e[0]-le,Ne=_e[1]-Se,_t=Math.hypot(Pe,Ne);Ee==="back"&&_t<30&&(Pe*Ae[0]+Ne*Ae[1])/_t>.55&&Fe>2.5&&(Ee="pool")}const Re=Mo(vo[0],le,Se,.6)||Mo(vo[1],le,Se,.8)||Mo(vo[3],le,Se,.8);Re&&(Ee="back");const je=Mi(le,Se)?uo([...Object.values(t).map(_e=>_e.idx),Q0,Zs,n,oa]):void 0,$e={p:V,q:ne,d:at,n:Ae,len:Fe,H:ze,kind:Ee};let Be=.2;{const _e=(V[0]+ne[0])/2,Pe=(V[1]+ne[1])/2;for(;Be<8&&as(_e-Ae[0]*Be,Pe-Ae[1]*Be,K);)Be+=.2}if(Ee==="back"&&!Re&&qe===xe[0]&&Fe>2.4){const _e=(V[0]+ne[0])/2+Ae[0]*1.6,Pe=(V[1]+ne[1])/2+Ae[1]*1.6;let _t=_e>xn.x0-12&&_e<xn.x1+12&&Pe>xn.z0-12&&Pe<xn.z1+12&&!F1(m,_e,Pe);for(const pt of vo)Mo(pt,_e,Pe,.6)&&(_t=!1);_t&&Q2(t,$e,Te(Ts("b"+V[0].toFixed(2)+","+V[1].toFixed(2))))}if(Ee==="lane"||Ee==="pool"){const _e=Te(Ts(V[0].toFixed(2)+","+V[1].toFixed(2)));nl(t,$e,_e,n),_e()<.35&&Fe>2&&h.push({p:V,q:ne,n:Ae,top:Math.min(ze,3.2)})}De<0||qe!==xe[0]||(ge||Ee==="lane"||Ee==="pool"?Fe>.8&&dn(t,$e,Be/2-.05):r0==="loggia"?J2(t,$e):Fe>.3&&al(t,$e)),je==null||je()}if(ge&&Math.abs(ea(K))>28&&as(ie,fe,K)){const qe=Te(Ts("ch"+ie.toFixed(1))),De=ie+(qe()-.5)*1.5,V=fe+(qe()-.5)*1.5;as(De,V,K)&&el(t,De,V,ze-.1,1.7+qe()*.5)}try{t.painted.horizontal(xe[0],ze,!0,void 0,xe.slice(1))}catch{}}const v=Ve,b=6.15,M=ko;t.painted.horizontal(h0(v,0,M,-nt-.26,nt+.26),is,!1),St(t.stucco,v,0,M,-nt-.3,nt+.3,is,b);const{risers:w,rampLength:y,rampAcross:S}=fo.level,k=($,K,ie,fe)=>{const ze=h0(v,$,K,ie,fe);for(let ge=0;ge<4;ge++){const[xe,qe]=ze[ge],[De,V]=ze[(ge+1)%4];t.terra.quad([xe,0,qe],[xe,Ye,qe],[De,Ye,V],[De,0,V])}t.terra.horizontal(ze,0,!1)};k(w[2]+.04,M,-nt,S[0]),k(fo.level.rampLength,M,S[0],nt),k(j0.a0,j0.a1,-j0.hw,j0.hw);const A=Ye/w.length;for(let $=0;$<2;$++){const K=w[$];St(t.painted,v,K,w[$+1],-nt,S[0],0,($+1)*A-.03),St(t.terra,v,K+.04,w[$+1],-nt,S[0],($+1)*A-.03,($+1)*A),St(t.painted,v,K,K+.04,-nt,S[0],($+1)*A-.03,($+1)*A+.004)}St(t.painted,v,w[2],w[2]+.04,-nt,S[0],0,Ye+.004);{const $=S[0],K=nt,ie=H(v,0,$),fe=H(v,0,K),ze=H(v,y,$),ge=H(v,y,K);t.rubber.quad([ie[0],0,ie[1]],[fe[0],0,fe[1]],[fe[0],.005,fe[1]],[ie[0],.005,ie[1]]),t.rubber.quad([ie[0],.005,ie[1]],[fe[0],.005,fe[1]],[ge[0],Ye,ge[1]],[ze[0],Ye,ze[1]]),t.painted.quad([ie[0],0,ie[1]],[ze[0],0,ze[1]],[ze[0],Ye,ze[1]],[ie[0],.005,ie[1]])}const P=[];P.push(As(v,-.3,nt+.3,0,b,nt-.05,1.72,.3)),P.push(As(v,M-.3,nt+.3,Ye-.01,b,1.15,Ye+1.42,.32));const z=new Set(P),I=($,K)=>{const ie=$.map(([fe,ze])=>H(v,fe,ze));t.painted.horizontal(ie,K,!1),t.painted.horizontal(ie,K+.08);for(let fe=0;fe<ie.length;fe++){const[ze,ge]=ie[fe],[xe,qe]=ie[(fe+1)%ie.length];t.painted.quad([xe,K,qe],[ze,K,ge],[ze,K+.08,ge],[xe,K+.08,qe])}};for(const $ of[-1,1]){const K=nt+.004,ie=j0.hw+.004,fe=[[M-.36,1.11],[M+.08,1.11],[M+.08,ie],[M+.016,ie],[M+.016,1.154],[M-.296,1.154],[M-.296,K],[M-.36,K]];$<0&&fe.reverse(),I(fe.map(([ze,ge])=>[ze,ge*$]),Ye+1.37)}I([[-.36,-nt-.3],[-.28,-nt-.296],[-.28,-nt+.046],[-.36,-nt+.05]],1.67);const C=j0;St(t.stucco,v,C.a0,C.a1+.3,-C.hw-.3,-C.hw,0,3.4);const se=($,K,ie,fe,ze,ge,xe)=>{const qe=ze>0?Math.min(ie,C.a1-.205):ie;St($,v,K,qe,C.hw-ze,C.hw-fe,ge,xe),ge>0&&$.horizontal(h0(v,K,qe,C.hw-ze,C.hw-fe),ge,!1)},te=.165;se(t.stucco,C.a0,C.a1+.3,-.3,-te,0,3.4);let O=C.a0;for(const[$,K,ie,fe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ze=$-K,ge=$+K;se(t.stucco,O,ze,-te,0,0,3.4),se(t.terra,ze,ge,-te,0,0,Ye+.04);const xe=new gs;xe.moveTo(-K,ie),xe.quadraticCurveTo(0,ie+2*fe,K,ie),xe.lineTo(K,3.4),xe.lineTo(-K,3.4),xe.closePath();const qe=new Gs(xe,{depth:te,bevelEnabled:!1,curveSegments:16}),[De,V]=H(v,$,C.hw);qe.applyMatrix4(new $0().makeBasis(new R(v.ax,0,v.az),new R(0,1,0),new R(v.cx,0,v.cz)).setPosition(De,0,V)),P.push(qe);for(let ne=0;ne<8;ne++){const ye=1.38+.084*ne;se(t.ceramic,$-.04,$+.04,-te,-te+.012,ye,ye+.081)}O=ge}se(t.painted,11.4,12.16,0,.07,2.52,2.63),se(t.painted,11.36,12.17,0,.1,2.63,2.68),se(t.stucco,O,12.33,-te,0,0,3.4),se(t.stucco,12.71,C.a1+.3,-te,0,0,3.4),se(t.stucco,12.33,12.71,-te,0,0,.82),se(t.stucco,12.33,12.71,-te,0,2.46,3.4),se(t.timberDark,12.33,12.71,-te,-.12,.82,2.46),ha(t,se,12.52,.38,.85,2.43,.095,!0);const B=mn.opening/2+mn.pierWidth/2,he=.075,ve=B-mn.pierWidth/2,me=(ve+he)/2,L=Ye+2,ae=L-Ye-.06,de=ae/2,be=C.a1;for(const $ of[-B,0,B]){const K=$===0?he:mn.pierWidth/2;St(t.painted,v,be-.13,be+.13,$-K,$+K,Ye,L),St(t.painted,v,be-.17,be+.17,$-K-.04,$+K+.04,L-.055,L)}const Qe=($,K,ie,fe,ze,ge)=>{const xe=qe=>{const De=Math.abs(qe),V=De<fe?De/fe:1+(De-fe)/(ie-fe);return ze+ge*(.74-.26*Math.cos(V*Math.PI))};for(const qe of[!1,!0]){const De=new gs,V=qe?.36:.28;De.moveTo(-ie,qe?xe(-ie)-.044:ze);for(let Fe=1;Fe<=24;Fe++){const at=ie*(Fe/12-1);De.lineTo(at,qe?xe(at)-.044:ze)}for(let Fe=24;Fe>=0;Fe--){const at=ie*(Fe/12-1);De.lineTo(at,xe(at)-(qe?0:.044))}De.closePath();const ne=new Gs(De,{depth:V,bevelEnabled:!1}),[ye,Me]=H(v,$-V/2,K);ne.applyMatrix4(new $0().makeBasis(new R(-v.cx,0,-v.cz),new R(0,1,0),new R(v.ax,0,v.az)).setPosition(ye,0,Me)),P.push(ne)}};Qe(be,0,C.hw,me,L,.16);for(const $ of[-1,1]){const K=$*me,ie=(ve-he)/2,fe=K-.0425,ze=K+.0425,ge=L+.014;St(t.ironB,v,be-.151,be-.138,fe,ze,ge,ge+.08),t.ironB.horizontal(h0(v,be-.151,be-.138,fe,ze),ge,!1);const xe=(V,ne,ye,Me)=>St(t.ironB,v,be-ne,be+ne,K+V-ne,K+V+ne,Ye+ye,Ye+Me);for(const V of[-1,1]){xe(V*(ie-.02),.019,.05,ae);const ne=V*(ie-.02)*.63;xe(ne,.011,.05,de-.042),xe(ne,.011,de+.042,ae);const[ye,Me]=H(v,be,K+ne),Fe=new bs(.045,.01,6,16);Fe.rotateY(Math.atan2(-v.cz,v.cx)).translate(ye,Ye+de,Me),Q0.push(Fe),xe(V*(ie-.02)*.31,.009,.05,ae);for(const at of[-1,1]){const Ae=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ze,ut])=>{const[vt,r0]=H(v,be,K+V*Ze);return new R(vt,Ye+de+at*ut,r0)});Q0.push(new En(new Vs(Ae),14,.007,5,!1))}}xe(0,.01,.05,ae);const qe=K+$*(ie-.02),De=K-$*(ie-.055);St(t.ironB,v,be-.041,be+.029,De-.05,De+.05,Ye+de-.15,Ye+de+.025);for(const V of[.17,ae-.405]){St(t.ironB,v,be-.031,be+.031,qe-.049,qe+.049,Ye+V,Ye+V+.045);const[ne,ye]=H(v,be-.028,qe);Q0.push(Fo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ne,Ye+V-.02,ye,10))}for(const V of[.05,ae-.045])St(t.ironB,v,be-.034,be+.034,K-ie,K+ie,Ye+V,Ye+V+.045)}const Ge=to,Gt=Ye+2.25;for(const $ of[-1,1]){const K=(ze,ge,xe,qe,De,V,ne)=>St(ze,v,ge,xe,$>0?qe:-De,$>0?De:-qe,V,ne);K(t.stucco,Ge.a0,Ge.a1+.3,Ge.hw,Ge.hw+.3,0,Gt),K(t.painted,Ge.a0,Ge.a1+.3,Ge.hw-.04,Ge.hw+.34,Gt,Gt+.07),K(t.painted,Ge.a0+.3,Ge.a1-.3,Ge.path,Ge.path+.1,Ye,Ye+.16);const ie=H(v,$>0?Ge.a0+.4:Ge.a1-.4,$*Ge.hw),fe=H(v,$>0?Ge.a1-.4:Ge.a0+.4,$*Ge.hw);h.push({p:ie,q:fe,n:[-v.cx*$,-v.cz*$],top:Gt+.05});for(let ze=Ge.a0+.6;ze<Ge.a1-.4;ze+=.6){const[ge,xe]=H(v,ze,$*(Ge.path+Ge.hw)/2+$*.05);f.push({x:ge,z:xe,nx:v.cx*$,nz:v.cz*$,width:Ge.hw-Ge.path-.12,lane:"garden",s:ze})}}for(const $ of[-1,1]){const K=(ze,ge,xe,qe,De,V,ne)=>St(ze,v,ge,xe,$>0?qe:-De,$>0?De:-qe,V,ne);K(t.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,3.4,6.14),K(t.painted,C.a0,C.a1+.32,C.hw-.025,C.hw+.32,6.14,6.22),K(t.stucco,C.a1+.1,C.a1+.3,C.hw+.3,Ge.hw,0,6.14),K(t.painted,C.a1+.08,C.a1+.32,C.hw+.32,Ge.hw,6.14,6.22),K(t.stucco,Ge.a0,Ge.a1+.3,Ge.hw,Ge.hw+.3,Gt+.07,6.14),K(t.painted,Ge.a0,Ge.a1+.3,Ge.hw-.025,Ge.hw+.32,6.14,6.22);const ie=C.a1-($>0?.98:1.38),fe=$>0?3.63:3.82;K(t.timberDark,ie-.44,ie+.44,C.hw-.055,C.hw,fe,5.25);for(let ze=0;ze<2;ze++){const ge=ie-.395+.405*ze;K(t.shutterG,ge,ge+.385,C.hw-.071,C.hw-.055,fe+.04,5.21)}K(t.terra,ie-.5,ie+.5,C.hw-.2,C.hw,fe-.065,fe),t.painted.horizontal(h0(v,ie-.5,ie+.5,$*C.hw,$*(C.hw-.2)),fe-.065,!1);for(let ze=-4;ze<=4;ze++)K(t.ironB,ie+ze*.11-.009,ie+ze*.11+.009,C.hw-.168,C.hw-.15,fe,fe+.88);K(t.ironB,ie-.46,ie+.46,C.hw-.18,C.hw-.14,fe+.88,fe+.915);for(const ze of[ie-.46,ie+.44])K(t.ironB,ze,ze+.02,C.hw-.14,C.hw,fe+.88,fe+.915)}{const ie=(fe,ze,ge,xe,qe,De)=>St(fe,v,27.85-xe,27.85+xe,-.52+ze,-.52+ge,qe,De);for(const fe of[-1,1]){const ze=fe*.575;ie(t.painted,Math.min(.99*fe,1.54*fe),Math.max(.99*fe,1.54*fe),.14,0,2.56);for(let ge=-3;ge<=3;ge++){const xe=ze+ge*.135;ie(t.ironB,xe-.013,xe+.013,.017,.04,2.3)}for(const ge of[.04,2.26])ie(t.ironB,ze-.415,ze+.415,.021,ge,ge+.04);if(fe<0)for(let ge=0;ge<6;ge++){const xe=ze-.405+ge*.135;St(t.timber,v,27.85+.028,27.85+.075,-.52+xe,-.52+xe+.133,0,2.3)}}ie(t.painted,-.16,.16,.14,0,2.3),ie(t.painted,-.99,.99,.14,2.3,2.56),Qe(27.85,-.52,1.27,.575,2.56,.16),St(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),St(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const t0=Ta.find($=>$.id==="6265201UF1366N_part2");if(t0){const[$,K]=[...t0.ring].sort((at,Ae)=>tt(v,...at)[0]-tt(v,...Ae)[0]).slice(0,2).sort((at,Ae)=>tt(v,...at)[1]-tt(v,...Ae)[1]),ie=K[0]-$[0],fe=K[1]-$[1],ze=Math.hypot(ie,fe),ge=ze/2,xe=w0([($[0]+K[0])/2,($[1]+K[1])/2],[fe,-ie]),qe=(at,Ae,Ze,ut,vt,r0,le)=>St(at,xe,Ae,Ze,ut,vt,r0,le),De=2.17,V=1.08,ne=4.22,ye=5.7,Me=6.06,Fe=2.2;P.push(As(xe,0,ge,0,ne,V,De,.32)),qe(t.stucco,.32,Fe,-ge,ge,De+V,Me),t.soffit.horizontal(h0(xe,.32,Fe,-V,V),De+V,!1),qe(t.painted,0,.32,-ge,ge,ye,Me),qe(t.painted,-.035,.32,-.083,.083,ne,ye),qe(t.painted,-.055,0,-ge,ge,ye,ye+.07),qe(t.painted,-.052,0,-ge,ge,ne-.1,ne),qe(t.ironB,-.065,0,-.054,.054,3.55,3.92),qe(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),qe(t.pane,-.342,-.158,-.092,.092,3.51,3.83),qe(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),qe(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const at of[-.092,.092])qe(t.ironB,-.353,-.329,at-.012,at+.012,3.51,3.83);for(const at of[-1,1]){const Ae=(Ze,ut,vt,r0,le,Se,Ee)=>qe(Ze,ut,vt,at>0?r0:-le,at>0?le:-r0,Se,Ee);Ae(t.stucco,.32,Fe,V,ge,0,De+V),Ae(t.painted,0,.32,ge-.16,ge,ne,ye),Ae(t.timberDark,.12,.32,.083,ge-.16,ne,ye);for(let Ze=0;Ze<3;Ze++){const ut=(ge-.3)/3,vt=.12+Ze*ut;if(Ze===2){Ae(t.timberDark,.065,.12,vt,vt+ut-.035,ne+.06,ye-.065);for(let r0=0;r0<18;r0++){const le=ne+.092+.074*r0;Ae(t.timber,.043,.065,vt+.023,vt+ut-.058,le,le+.042)}}else Ae(t.glass,.1,.12,vt,vt+ut-.035,ne+.06,ye-.065);Ze<2&&Ae(t.timberDark,.085,.1,vt,vt+ut-.035,ne+.67,ne+.703)}}for(const at of[-1,1]){const Ae=at<0?-ge+.16:.083,Ze=at<0?-.083:ge-.16;qe(t.painted,-.075,.12,Ae,Ze,ne,ne+.045),t.painted.horizontal(h0(xe,-.075,0,Ae,Ze),ne,!1)}for(let at=0;at<16;at++){const[Ae,Ze]=H(xe,-.589,(at-7.5)*ze/16),ut=new bs(.074,.012,5,9,Math.PI);ut.rotateY(Math.atan2(-xe.cz,xe.cx)).translate(Ae,Me-.081,Ze),Zs.push(ut)}dn(t,{p:K,d:[-xe.cx,-xe.cz],n:[-xe.ax,-xe.az],len:ze,H:Me},1.7)}St(t.painted,v,Ge.a1-.032,Ge.a1+.232,-1.7,Ge.hw,Gt,Gt+.055),k(Ge.a0,Ge.a1+.3,-1.7,Ge.hw),St(t.painted,v,Ge.a1,Ge.a1+.2,-1.7,Ge.hw,Ye,Gt),h.push({p:H(v,C.a0+.2,C.hw),q:H(v,C.a1-.2,C.hw),n:[-v.cx,-v.cz],top:3.4}),h.push({p:H(v,C.a1-.2,-C.hw),q:H(v,C.a0+.2,-C.hw),n:[v.cx,v.cz],top:3.4});const m0=[],x0=[],b0=new Wt,q0=new Wt,A0=($,K,ie,fe)=>{const[ze,ge]=H(v,$,K),xe=new R(-Math.sign(K)*v.cx,0,-Math.sign(K)*v.cz),qe=new xs().setFromUnitVectors(new R(0,1,0),xe),De=Fo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);m0.push(De.applyQuaternion(qe).translate(ze,Ye+ie,ge)),m0.push(new Jn(fe,14,10).translate(ze+.045*xe.x,Ye+ie,ge+.045*xe.z))};for(const{side:$,along:K,width:ie,height:fe,bays:ze}of cn){const ge=(Me,Fe,at,Ae,Ze,ut,vt)=>St(Me,v,Fe,at,$*nt-Math.max($*Ae,$*Ze),$*nt-Math.min($*Ae,$*Ze),Ye+ut,Ye+vt),xe=K-ie/2,qe=K+ie/2,De=6.55,V=Us/2,ne=ze[0]-V,ye=ze[1]+V;for(const[Me,Fe]of[[0,ne],[ze[0]+V,xe-.1],[qe+.1,ze[1]-V],[ye,De-.44],[De+.44,M]])ge(t.painted,Me,Fe,-In-.06,0,-Ye,2.65);ge(b0,ne,ye,-.025,.016,-.04,Uo),ge(t.painted,xe-.1,qe+.1,-.3,0,fe+.08,2.65),t.painted.horizontal(h0(v,xe-.1,qe+.1,$*nt,$*(nt+.27)),Ye+fe+.08,!1),ge(t.terra,xe-.1,qe+.1,-.26,-.025,0,Uo);for(const Me of ze){const Fe=Me-V,at=Me+V,Ae=In,Ze=Uo;ge(t.terra,Fe,at,-Ae-.04,-.025,0,Ze);const ut=new gs;ut.moveTo(-V,2.1),ut.quadraticCurveTo(0,2.32,V,2.1),ut.lineTo(V,2.65),ut.lineTo(-V,2.65),ut.closePath();const vt=new Gs(ut,{depth:Ae+.05,bevelEnabled:!1,curveSegments:18}),[r0,le]=H(v,Me,$*nt+Math.min($,0)*(Ae+.05));vt.applyMatrix4(new $0().makeBasis(new R(v.ax,0,v.az),new R(0,1,0),new R(v.cx,0,v.cz)).setPosition(r0,Ye,le));const Se=new Lt(vt,e.painted);Se.castShadow=Se.receiveShadow=!0,s.add(Se);const Ee=$>0&&Me===ze[1],Re=Ee?t.timberDark:t.timber,Ue=(je,$e,Be,_e,Pe,Ne,_t)=>ge(je,Me+$e,Me+Be,_e-Ae,Pe-Ae,Ze+Ne,Ze+_t);Ue(t.timberDark,-V,V,-.07,-.015,0,2.14),Ue(t.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const je of[-1,1])Ue(t.timberDark,je*.438-.023,je*.438+.023,-.016,.036,0,2.045),Ue(Re,je*.373-.036,je*.373+.036,.007,.026,.02,1.98);for(const je of[.02,.82,1.9])Ue(Re,-.34,.34,.007,.026,je,je+.08);for(let je=0;je<6;je++){const $e=-.33+je*.11,Be=Re.seed;for(const[_e,Pe]of[[.1,.82],[.9,1.9]])Ee&&(Re.seed=-(Pe-_e)),Ue(Re,$e,$e+.106,.008,.017,_e,Pe);Re.seed=Be}Ue(t.glass,-.117,.117,.017,.02,1.23,1.49);for(const je of[-.11,0,.11]){const[$e,Be]=H(v,Me+je,$*(nt+Ae-.034));x0.push(new zo(.011,.011,.36,10).translate($e,Ye+Ze+1.36,Be));for(const _t of[1.19,1.53]){const[pt,Tt]=H(v,Me+je,$*(nt+Ae-.023));Q0.push(new Jn(.017,10,6).translate(pt,Ye+Ze+_t,Tt))}const[_e,Pe]=H(v,Me,$*(nt+Ae-.051)),Ne=new xs().setFromUnitVectors(new R(0,1,0),new R(v.ax,0,v.az));x0.push(new zo(.01,.01,.36,10).applyQuaternion(Ne).translate(_e,Ye+Ze+1.36+je,Pe))}if(A0(Me-.32,$*(nt+Ae-.025),Ze+.86,.03),Ee)ge(t.terra,Me-.307,Me+.307,-.82,-.203,Ze,Ze+.004);else{ge(t.painted,Me-.37,Me+.37,-.82,-.14,Ze,Ze+.004);const je=($e,Be)=>{const _e=$*(nt+Be);q0.horizontal(h0(v,$e-.035,$e+.035,_e-.035,_e+.035),Ye+Ze+.006,!0,(Pe,Ne)=>{const[_t,pt]=tt(v,Pe,Ne);return[.5-$*(_t-$e)/.07,.5+$*(pt-_e)/.07]})};for(let $e=0;$e<10;$e++)je(Me+($e-4.5)*.073,.18);for(const $e of[-1,1])for(let Be=1;Be<=8;Be++)je(Me+$e*.3285,.18+Be*.073)}ge(t.coir,Me-.29,Me+.29,-.81,-.22,Ze+.004,Ze+.019),ge(t.painted,Fe,Fe+.022,-.46,-.38,1.16,1.25)}ge(t.timberDark,xe-.1,qe+.1,-.25,-.19,Uo,fe+.08);for(const Me of[xe-.1,qe])ge(t.timberDark,Me,Me+.1,-.19,-.135,Uo,fe),ge(t.timber,Me+.016,Me+.084,-.135,-.128,Uo,fe);ge(t.timberDark,xe-.1,qe+.1,-.19,-.135,fe,fe+.08),ge(t.timber,xe-.084,qe+.084,-.135,-.128,fe,fe+.064);for(const Me of[xe,K]){const Fe=Me+ie/2;ge(t.timberDark,Me+.004,Fe-.004,-.19,-.16,Uo+.004,fe);for(const[at,Ae]of[[.12,.79],[.9,fe-.1]]){const Ze=(vt,r0)=>{const le=Me+.06+vt,Se=Fe-.06-vt,Ee=at+vt,Re=Ae-vt,Ue=($e,Be)=>{const[_e,Pe]=H(v,$e,$*(nt+r0));return[_e,Ye+Be,Pe]},je=[Ue(le,Ee),Ue(Se,Ee),Ue(Se,Re),Ue(le,Re)];return $===1?je.reverse():je};let ut=Ze(0,.16);for(const[vt,r0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const le=Ze(vt,r0);for(let Se=0;Se<4;++Se){const Ee=(Se+1)%4;(vt===.028||vt===.037?t.timber:t.timberDark).quad(ut[Se],ut[Ee],le[Ee],le[Se])}ut=le}t.timber.quad(ut[0],ut[1],ut[2],ut[3],Me,at)}}for(const Me of[-.042,.042])for(const Fe of[.24,.85,1.81]){const[at,Ae]=H(v,K+Me,$*(nt+.154));m0.push(Fo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],at,Ye+Fe-.03,Ae,10))}A0(K+$*(ie/2-.042),$*(nt+.16),.85,.021),ge(t.painted,De-.44,De+.44,-.3,0,0,.97),ge(t.painted,De-.44,De+.44,-.3,0,2.08,2.65),t.painted.horizontal(h0(v,De-.44,De+.44,$*nt,$*(nt+.17)),Ye+2.08,!1),ge(t.terra,De-.46,De+.46,-.25,.065,.96,1),t.terra.horizontal(h0(v,De-.46,De+.46,$*nt,$*(nt-.065)),Ye+.96,!1),ge(t.timberDark,De-.44,De+.44,-.25,-.17,1,2.08),To(t,ge,De-.44,De,1,2.08,-.16,t.timberDark),To(t,ge,De,De+.44,1,2.08,-.16,t.timberDark),ge(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const Me of[5.575,5.876])ge(t.painted,Me,Me+.029,0,.019,.17,.45);for(const Me of[.17,.422])ge(t.painted,5.604,5.876,0,.019,Me,Me+.028);for(let Me=0;Me<10;Me++){const Fe=.198+.0224*Me;ge(t.painted,5.604,5.876,.004,.014,Fe,Fe+.019)}}const C0=new Lt(ws(x0),e.ironGreen);C0.name="elena-door-grilles",C0.castShadow=C0.receiveShadow=!0,s.add(C0);const g0=new Lt(ws(m0),e.brass);g0.name="elena-brass-knobs",s.add(g0);const Z0=fo.signs[0],[B0,so]=H(v,Math.min(Z0.along,y-Z0.width/2-.05),nt);i.push({x:B0,z:so,y:Ye+Z0.up,nx:-v.cx,nz:-v.cz,text:Z0.text.join(" "),w:Z0.width});const K0=fo.hatch;St(t.painted,v,K0.along-K0.width/2,K0.along+K0.width/2,nt-.025,nt,K0.up-K0.height/2,K0.up+K0.height/2);const co=new Wt;La(t,v,fo.lantern.along,is,co);const[ct,Ut]=H(v,fo.lantern.along,0),d0=new Lt(Fo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ct,is-.386,Ut,16),e.ceramicWhite);d0.name="elena-unlit-globe",s.add(d0);{const $=H(v,-.3,nt+.3),K=H(v,-.3,-nt-.3),ie=K[0]-$[0],fe=K[1]-$[1],ze=Math.hypot(ie,fe),ge=[ie/ze,fe/ze];dn(t,{p:$,d:ge,n:[ge[1],-ge[0]],len:ze,H:b})}{const $=oo.gateway,K=$.opening[1],ie=$.thickness/2,fe=new gs;fe.moveTo(-K-.16,0),fe.lineTo(-K,0);const ze=$.archCrown+.033;fe.lineTo(-K,ze),fe.lineTo(K,ze),fe.lineTo(K,0),fe.lineTo(K+.16,0),fe.lineTo(K+.16,$.top-.13),fe.quadraticCurveTo(0,$.top+.13,-K-.16,$.top-.13);const ge=new Gs(fe,{depth:$.thickness,bevelEnabled:!1,curveSegments:24});ge.rotateY(Math.atan2(Ct.ax,Ct.az));const[xe,qe]=H(Ct,-ie,0);ge.translate(xe,0,qe),z.add(ge),P.push(ge);const De=(le,Se,Ee,Re)=>{const Ue=new gs,je=.145*(le/.98)**2,$e=$.top-.005-je-Ee;Ue.moveTo(-le,$e),Ue.quadraticCurveTo(0,$e+2*je,le,$e),Ue.lineTo(le,$e+Re),Ue.quadraticCurveTo(0,$e+Re+2*je,-le,$e+Re);const Be=new Gs(Ue,{depth:2*Se,bevelEnabled:!1,curveSegments:24}),[_e,Pe]=H(Ct,-Se,0);return Be.rotateY(Math.atan2(Ct.ax,Ct.az)).translate(_e,0,Pe)},V=ws([De(.98,.21,0,.085),De(.94,.178,.059,.063)]);z.add(V),P.push(V),St(t.ironB,Ct,-.141,.01,-K,K,$.archCrown,ze+.002),t.ironB.horizontal(h0(Ct,-.141,.01,-K,K),$.archCrown,!1);const ne=t.ironB.seed;for(const[le,Se,Ee,Re]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ue=Re/2,je=Ue-Ee;St(t.ironB,Ct,le-Ue,le+Ue,Se-Ue,Se+Ue,-.004,.002),t.ironB.seed=-3170,St(t.ironB,Ct,le-je,le+je,Se-je,Se+je,.002,.004),t.ironB.seed=ne;for(const $e of[-1,1]){const Be=le+$e*(je-.045);St(t.ironB,Ct,Be-.018,Be+.018,Se-.006,Se+.006,.004,.005)}}St(t.ironB,Ct,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const le of[-.39,-.164])St(t.ironB,Ct,-3.45,-3.19,le,le+.014,.002,.005);for(let le=0;le<9;le++){const Se=-3.45+.03*le;St(t.ironB,Ct,Se,Se+.02,-.376,-.164,.002,.005)}t.ironB.seed=ne;for(const le of $.points){const Se=tt(Ct,le[0],le[1])[1],Ee=Math.sign(Se),Re=(lt,rt,Je,Ke,ht,mt,Et)=>St(lt,Ct,rt,Je,Math.min(Ke*Ee,ht*Ee),Math.max(Ke*Ee,ht*Ee),mt,Et);Re(t.painted,-ie,ie,K+.16,Math.abs(Se),0,$.height),Re(t.painted,-ie-.025,ie+.025,K+.14,Math.abs(Se),1.99,2.06);for(const lt of[-ie-.025,ie])t.painted.horizontal(h0(Ct,lt,lt+.025,Ee*(K+.14),Se),1.99,!1);const Ue=H(Ct,-.915,Ee*(K-.022)),je=w0(Ue,[Ct.ax+Ee*.039*Ct.cx,Ct.az+Ee*.039*Ct.cz]),$e=(lt,rt,Je,Ke,ht)=>{St(t.ironB,je,lt,rt,-Je,Je,Ke,ht),t.ironB.horizontal(h0(je,lt,rt,-Je,Je),Ke,!1)},Be=.72/6,_e=1.085;$e(0,.75,.014,.045,.076),$e(0,.75,.014,2.094,2.125);for(const lt of[.015,.735])$e(lt-.014,lt+.014,.015,.073,2.097);for(const lt of[_e-.335,_e+.335])$e(.026,.724,.009,lt-.006,lt+.006);for(let lt=1;lt<=5;lt++){const rt=.015+Be*lt;if(lt===1||lt===5){$e(rt-.007,rt+.007,.0055,.074,_e-.041),$e(rt-.007,rt+.007,.0055,_e+.041,2.096);const[Je,Ke]=H(je,rt,0);Q0.push(new bs(.041,.007,6,16).rotateY(-Math.atan2(je.az,je.ax)).translate(Je,_e,Ke))}else $e(rt-.006,rt+.006,.005,.074,2.096)}for(const lt of[-1,1])for(const rt of[-1,1]){const[Je,Ke]=H(je,.375+lt*Be/2,0);Q0.push(new qo(.009,Math.hypot(Be,.21),.009).rotateZ(Math.atan2(-lt*Be,rt*.21)).rotateY(-Math.atan2(je.az,je.ax)).translate(Je,_e+rt*.105,Ke))}Re(t.ironB,-.14,-.101,K-.026,K+.002,0,$.archCrown+.003);for(const lt of[.23,1.54])Re(t.ironB,-.22,-.112,K-.037,K+.04,lt,lt+.07),t.ironB.horizontal(h0(Ct,-.22,-.112,Ee*(K-.037),Ee*(K+.04)),lt,!1);const Pe=Ee>0?1.36:1.15;Re(t.painted,.13,8.75,Pe,Pe+.18,0,Ee>0?2.78:1.88),Re(t.painted,.13,8.75,Pe-.025,Pe+.205,1.87,1.94);for(const lt of[Pe-.025,Pe+.18])t.painted.horizontal(h0(Ct,.13,8.75,Ee*lt,Ee*(lt+.025)),1.87,!1);if(Ee>0){const lt=(rt,Je,Ke)=>{const mt=rt+1.62,Et=(wt,Mt,M0,E0,J0,T0)=>wt.horizontal(h0(Ct,Mt,M0,E0,J0),T0,!1);Re(t.timberDark,rt,mt,Pe-.03,Pe,.62,Je);const Ft=Math.round((Je-.65)/.049),ft=(Je-.65)/Ft;for(let wt=0;wt<Ft;wt++){const Mt=.635+wt*ft;Re(t.timber,rt,mt,Pe-.045,Pe-.03,Mt,Mt+ft-.009),Et(t.timber,rt,mt,Pe-.045,Pe-.03,Mt)}if(Ke)for(const wt of[rt+.027,rt+.81,mt-.027])Re(t.timberDark,wt-.026,wt+.026,Pe-.052,Pe-.045,.635,Je);const $t=rt-.065,Xt=mt+.065;Re(t.painted,$t,Xt,Pe-.22,Pe,.51,.6),Re(t.terra,rt-.08,mt+.08,Pe-.24,Pe,.6,.635),Et(t.painted,$t,Xt,Pe-.22,Pe,.51),Et(t.terra,$t,Xt,Pe-.24,Pe-.22,.6);for(const[wt,Mt]of[[rt-.08,$t],[Xt,mt+.08]])Et(t.terra,wt,Mt,Pe-.24,Pe,.6);const o0=Ke?16:12,Zt=Ke?.008:.011,S0=Ke?t.ironB:t.ironG,V0=Je+.05;for(let wt=0;wt<=o0;wt++){const Mt=rt+1.62*wt/o0;Re(S0,Mt-Zt,Mt+Zt,Pe-.212,Pe-.19,.63,V0)}const no=Ke?[.68,1.22,1.295,1.96,2.035,V0-.035]:[.7,1.46,2.04],v0=Ke?.014:.028;for(const wt of no){Re(S0,rt,mt,Pe-.22,Pe-.185,wt,wt+v0),Et(S0,rt,mt,Pe-.22,Pe-.185,wt);for(const Mt of[rt,mt])Re(S0,Mt-.01,Mt+.01,Pe-.185,Pe,wt,wt+v0),Et(S0,Mt-.01,Mt+.01,Pe-.185,Pe,wt)}};lt(2.55,2.02,!1),lt(6.4,2.61,!0);for(const rt of ca)Re(t.painted,rt-.4,rt+.4,.79,Pe,0,.31),Re(t.coir,rt-.36,rt+.36,.84,Pe-.05,.31,.32)}const[Ne,_t]=H(Ct,.16,Ee*1.01),[pt,Tt]=H(Ct,.16,Ee*2.38);h.push({p:[Ne,_t],q:[pt,Tt],n:[-Ct.ax,-Ct.az],top:2.42,base:1.65})}{let le=function(pt,Tt,lt,rt,Je,Ke,ht,mt=0,Et=0,Ft=0){const ft=(o0,Zt)=>[_e(Tt+Zt,rt===0?rt:rt+Zt,o0),_e(lt-Zt,rt===0?rt:rt+Zt,o0),_e(lt-Zt,Je===1.87?Je:Je+Ft-Zt,o0),_e(Tt+Zt,Je===1.87?Je:Je-Zt,o0)],$t=ft(Ke,0),Xt=ft(ht,mt);pt.quad(Xt[0],Xt[1],Xt[2],Xt[3],Tt+Et,rt);for(let o0=rt===0?1:0;o0<4;o0++){if(o0===2&&Je===1.87)continue;const Zt=(o0+1)%4;pt.quad($t[o0],$t[Zt],Xt[Zt],Xt[o0])}};const Se=oo.walls.find(pt=>pt.id==="elena-north-patio-east").doors[0],Ee=4.4,Re=.625,Ue=Se.width/2,je=Se.height,$e=Re+Ue+.1,Be=$e+.035,_e=(pt,Tt,lt)=>{const[rt,Je]=H(Ct,Ee+pt,lt-1.15);return[rt,Tt,Je]};le(t.painted,-$e,$e,0,1.87,0,.004),le(t.painted,-Re+Ue,Re-Ue,0,1.87,.004,.022,.003);const Pe=new xs().setFromUnitVectors(new R(0,1,0),new R(Ct.cx,0,Ct.cz));for(const pt of[-1,1]){const Tt=pt*Re,lt=Tt-Ue,rt=Tt+Ue;le(t.ironB,lt,rt,0,je,.004,.006);const Je=pt<0,Ke=Je?.018:.031,ht=lt+Ke+.007,mt=rt-Ke-.007,Et=je-Ke-.007;if(le(t.timberDark,lt+.002,lt+Ke,.004,je-.002,.006,.018,.003),le(t.timberDark,rt-Ke,rt-.002,.004,je-.002,.006,.018,.003),le(t.timberDark,lt+Ke+.001,rt-Ke-.001,je-Ke,je-.002,.006,.018,.003),Je){le(t.timberDark,ht,mt,.012,Et,.006,.008);const Zt=(mt-ht)/10;for(let S0=0;S0<10;S0++){const V0=ht+S0*Zt;le(t.timber,V0+.001,V0+Zt-.001,.014,Et-.002,.008,.012,.0025,.317*S0)}}else{const Zt=ht+.081,S0=mt-.081,V0=(S0-Zt)/7;for(const Mt of[ht,S0+.001])le(t.timberDark,Mt,Mt+.08,.012,Et,.006,.015,.005);for(const[Mt,M0]of[[.012,.098],[.669,.782]])le(t.timberDark,Zt,S0,Mt,M0,.006,.016,.005);const no=Mt=>je-.166+.047*(1-(2*Mt/7-1)**2),v0=Mt=>{const M0=Zt+Mt*V0,E0=no(Mt);return[_e(M0,E0,.006),_e(M0,E0+.008,.016),_e(M0,Et,.016),_e(M0,Et,.006)]};let wt=v0(0);t.timberDark.quad(wt[0],wt[1],wt[2],wt[3]);for(let Mt=0;Mt<7;Mt++){const M0=Zt+Mt*V0,E0=M0+V0,J0=v0(Mt+1);for(let T0=0;T0<3;T0++)t.timberDark.quad(wt[T0],J0[T0],J0[T0+1],wt[T0+1],M0,wt[T0][1]);wt=J0,le(t.timberDark,M0+.001,E0-.001,.1,.667,.006,.01,.002,.23*Mt),le(t.timberDark,M0+.001,E0-.001,.784,no(Mt)-.002,.006,.01,.002,.23*Mt,no(Mt+1)-no(Mt))}t.timberDark.quad(wt[3],wt[2],wt[1],wt[0])}const Ft=pt<0?lt-.1:rt;le(t.painted,Ft,Ft+.1,0,1.87,.004,.019,.003),le(t.ironB,Ft+.011,Ft+.089,1.35,1.46,.019,.021),le(t.painted,Ft+.018,Ft+.082,1.357,1.453,.021,.024);const[ft,$t,Xt]=_e(Tt+pt*(Ue-.065),.83,.0175),o0=new zo(.026,.016,.013,12);Q0.push(o0.applyQuaternion(Pe).translate(ft,$t,Xt))}const Ne=pt=>{const Tt=2.025-.035*Math.cos(2*Math.PI*pt/Be);return[_e(pt,1.94,.022),_e(pt,Tt,.022),_e(pt,Tt,-.194),_e(pt,1.94,-.194)]};let _t=Ne(-Be);t.painted.quad(_t[0],_t[1],_t[2],_t[3]);for(let pt=1;pt<=40;pt++){const Tt=Ne(Be*(pt/20-1));for(let lt=0;lt<3;lt++)t.painted.quad(_t[lt],Tt[lt],Tt[lt+1],_t[lt+1]);_t=Tt}t.painted.quad(_t[3],_t[2],_t[1],_t[0])}const ye=An.walls.find(le=>le.id==="elena-north-corner-patio-wall");for(let le=0;le<2;le++){const Se=ye.points[le],Ee=ye.points[le+1],Re=Math.hypot(Ee[0]-Se[0],Ee[1]-Se[1]),Ue=[(Ee[0]-Se[0])/Re,(Ee[1]-Se[1])/Re],je=[Ue[1],-Ue[0]],$e={p:Se,d:Ue,n:je,H:ye.height},Be=Oo($e);Be(t.stucco,le===1?.012:-.12,Re,-ye.thickness,0,0,ye.height),Be(t.painted,-.14,Re+.14,-ye.thickness-.03,.04,ye.height,ye.height+.065);const _e=(Pe,Ne=0)=>[Se[0]+Pe*Ue[0]+Ne*je[0],Se[1]+Pe*Ue[1]+Ne*je[1]];if(le)sl(t,$e,s,e,n,Qn.lamp.out+ye.thickness/2);else{const{centre:Pe,y:Ne,tileW:_t,words:pt,gap:Tt}=Qn.sign,[lt,rt]=_e(Pe-.04);i.push({x:lt,z:rt,y:Ne,nx:je[0],nz:je[1],text:pt.join(" "),w:pt.join("").length*_t+2*Tt});const Je=ye.doors[0],Ke=Math.hypot(Je.at[0]-Se[0],Je.at[1]-Se[1]);for(let ht=0;ht<10;ht++){const mt=Ke+Je.width*(ht/10-.5);Be(t.timberDark,mt,mt+Je.width/10-.003,0,.046,0,Je.height)}Be(t.ironB,Ke-.07,Ke-.035,.04,.1,1.07,1.14)}for(const Pe of Qn.climbers.filter(Ne=>Ne.segment===le))h.push({p:_e(Pe.from),q:_e(Pe.to),n:je,top:Pe.base+Pe.height-.17,base:Pe.base,stemAt:le===0?.36:void 0})}const Me=I0.doorWidth/2;St(t.painted,c,-2.5/2,I0.wallWidth/2,-.09,.09,0,I0.wallHeight+I0.rise);const Fe=t.painted.seed,at=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const le of I0.steps){const Se=le.radius??0,Ee=le.width/2,Re=(Be,_e,Pe,Ne,_t,pt,Tt)=>{const lt=Ee-Se,rt=le.front+Se;if(!Se||Ne>=rt||_e>=-lt&&Pe<=lt){St(Be,c,_e,Pe,Ne,_t,pt,Tt);return}const Je=[H(c,_e,_t),H(c,Pe,_t)],Ke=new Map;for(const ht of[1,-1]){let mt=ht>0?Pe:_e;if(ht*mt<=lt){Je.push(H(c,mt,Ne));continue}ht>0&&Be===t.painted&&pt>0&&(Je.push(H(c,Pe,rt)),mt-=.004);for(let Et=0;Et<=16;Et++){const Ft=(ht>0?Et:16-Et)*Math.PI/32,ft=ht*lt+(mt-ht*lt)*Math.cos(Ft),$t=Math.cos(Ft)/(mt-ht*lt),Xt=Math.sin(Ft)/(Ne-rt),o0=Math.hypot($t,Xt);Ke.set(Je.length,[(c.ax*$t+c.cx*Xt)/o0,0,(c.az*$t+c.cz*Xt)/o0]),Je.push(H(c,ft,rt+(Ne-rt)*Math.sin(Ft)))}}Be.horizontal(Je,Tt),Je.forEach(([ht,mt],Et)=>{const Ft=(Et+1)%Je.length,[ft,$t]=Je[Ft],Xt=Ke.get(Et),o0=Ke.get(Ft);if(!Xt||!o0||Xt[0]*o0[0]+Xt[2]*o0[2]>.999999){Be.quad([ht,pt,mt],[ft,pt,$t],[ft,Tt,$t],[ht,Tt,mt]);return}const Zt=Math.hypot(ft-ht,$t-mt),S0=Be.vertex([ht,pt,mt],Xt,0,0),V0=Be.vertex([ft,pt,$t],o0,Zt,0),no=Be.vertex([ft,Tt,$t],o0,Zt,Tt-pt),v0=Be.vertex([ht,Tt,mt],Xt,0,Tt-pt);Be.tri(S0,V0,no),Be.tri(S0,no,v0)})};Re(t.painted,-le.width/2,le.width/2,le.front,le.back,0,le.top-.02),Re(t.painted,-le.width/2+.001,le.width/2-.001,le.front+.002,le.back-.001,le.top-.02,le.top-.003);const Ue=Math.round(le.width/I0.tile),je=le.width/Ue,$e=(le.back-le.front)/2;for(let Be=0;Be<2;Be++){const _e=le.front+Be*$e;for(let Pe=0;Pe<Ue;Pe++){const Ne=Pe*je-le.width/2;Re(t.terra,Ne,Ne+je-.004,_e,_e+$e-.004,le.top-.02,le.top)}}}t.painted.seed=Fe,t.terra.seed=at;{const{height:le,ring:Se}=I0.bed,[Ee,Re]=I0.steps,[Ue,je]=tt(c,Se[0][0],Se[0][1]),{width:$e,end:Be,far:_e,near:Pe,bend:Ne,shoulder:_t,start:pt}=Tr(c),Tt=Re.width/2,lt=Ne+$e/2,rt=-.18/2,Je=$e/2-.003,Ke=(ft,$t)=>H(c,ft,$t),ht=[Ke(Tt,rt),Ke(Tt,Re.back),Ke(Tt,Ee.back),Ke(Ne+Je,Ee.back),Ke(Ne+Je,Pe+Je),Ke(pt,Pe+Je),Ke(_t,_e+Je),Ke(Be,_e+Je),Ke(Be,rt)],mt=(ft,$t,Xt)=>t.painted.quad([$t[0],Xt,$t[1]],[ft[0],Xt,ft[1]],[ft[0],le,ft[1]],[$t[0],le,$t[1]]);mt(ht[1],ht[2],Re.top-.02);for(let ft=2;ft<ht.length-1;ft++)mt(ht[ft],ht[ft+1],ft===2?Ee.top-.02:-.012);const Et=le-.06,Ft=[Ke(lt+.035,Pe+$e/2+.035),Ke(lt+.035,Ee.back+.035),Ke(Ue+.014,Ee.back+.035),Ke(Ue+.014,rt-.11),Ke(Be-.06,rt-.11),Ke(Be-.06,je+.105)];t.painted.horizontal(ht,le,!0,void 0,[Ft]);for(let ft=0;ft<Ft.length;ft++)mt(Ft[ft],Ft[(ft+1)%Ft.length],Et);t.coir.horizontal(Ft,Et)}{const{ring:le,height:Se}=I0.eastPlanter,[,,[Ee],[,Re],[Ue]]=le.map(([v0,wt])=>tt(c,v0,wt)),[je,$e,Be]=I0.steps,_e=-$e.width/2,Pe=-.18/2,Ne=(v0,wt)=>H(c,v0,wt),_t=Ue+.12,pt=[Ne(_e,Pe),Ne(_e,Be.front),Ne(_e,$e.back-.004),Ne(_e,je.back),Ne(-je.width/2,je.back),Ne(Ee,je.back),Ne(Ee,Re+.03),Ne(Ee-.009,Re+.009),Ne(Ee-.03,Re),Ne(_t,Re),Ne(_t,-1.119),Ne(Ue-.018,-1.119),Ne(Ue-.018,Pe),Ne(-2.5/2,Pe)],Tt=(v0,wt,Mt)=>{for(let M0=0;M0<Mt;M0++){const[E0,J0]=v0[M0],[T0,es]=v0[(M0+1)%v0.length],ho=wt[M0]??-.012;ho>=Se||t.painted.quad([E0,ho,J0],[T0,ho,es],[T0,Se,es],[E0,Se,J0])}};Tt(pt,[Be.top,$e.top-.02,$e.top,je.top-.02],4),Tt(pt.slice(10),[],pt.length-11);const lt=pt.slice(),rt=.022,Je=t.painted,Ke=(v0,wt)=>{const[Mt,M0]=pt[v0],E0=Math.max(0,Math.min(2,v0-6))*Math.PI/4,J0=c.ax*Math.cos(E0)-c.cx*Math.sin(E0),T0=c.az*Math.cos(E0)-c.cz*Math.sin(E0),es=[];for(let ho=-1;ho<=5;ho++){const ln=Math.max(ho,0)*Math.PI/10,_n=Math.cos(ln),jn=Math.sin(ln),Xo=rt*(1-_n),hn=ho<0?-.012:Se-rt*(1-jn),g=[Mt-J0*Xo,M0-T0*Xo];ho===5&&(lt[v0]=g),es.push(Je.vertex([g[0],hn,g[1]],wt?[wt[0],0,wt[1]]:[J0*_n,jn,T0*_n],v0,hn))}return es};let ht=Ke(5);for(let v0=6;v0<=9;v0++){const wt=Ke(v0);for(let Mt=1;Mt<ht.length;Mt++)Je.tri(ht[Mt-1],wt[Mt-1],wt[Mt]),Je.tri(ht[Mt-1],wt[Mt],ht[Mt]);ht=wt}const mt=(v0,wt,Mt)=>{const M0=([T0,es],ho)=>Je.vertex([T0,ho,es],[Mt[0],0,Mt[1]],v0,ho),E0=[M0(pt[wt],-.012),...Ke(v0,Mt)],J0=M0(pt[wt],Se);wt>v0&&E0.reverse();for(let T0=1;T0<E0.length;T0++)Je.tri(J0,E0[T0-1],E0[T0])};mt(5,4,[-c.cx,-c.cz]),mt(9,10,[c.ax,c.az]);const Et=-je.width/2+5e-4,Ft=je.top-5e-4,ft=je.back-.004,$t=Ne(Et,Re),Xt=pt[8],o0=Ne(Et,ft),Zt=Ne(Ee,ft),S0=(v0,[wt,Mt],[M0,E0],J0,T0)=>v0.quad([wt,J0,Mt],[M0,J0,E0],[M0,T0,E0],[wt,T0,Mt]);t.painted.seed=t.terra.seed=-1,S0(t.painted,$t,Xt,-.012,je.top-.02),S0(t.terra,$t,Xt,je.top-.02,Ft),t.terra.horizontal([$t,Xt,pt[7],pt[6],Zt,o0],Ft),S0(t.terra,Zt,Ne(-je.width/2,ft),Ft-.003,Ft),t.painted.horizontal([Ne(Et+.001,ft),Zt,pt[5],Ne(Et+.001,je.back)],Ft-.003),t.painted.seed=Fe,t.terra.seed=at;const V0=[Ne(Ue+.1,Re+.12),Ne(Ee,Re+.12),Ne(Ee,Pe-.09),Ne(Ue+.1,Pe-.09)];t.painted.horizontal(lt,Se,!0,void 0,[V0]);const no=Se-.065;Tt(V0,V0.map(()=>no),V0.length),t.coir.horizontal(V0,no)}{const le=I0.rise,Se=le+I0.doorHeight,Ee=Me-.054,Re=Ee-.077,Ue=t.timberDark,je=Ue.seed,$e=(Je,Ke,ht)=>{const[mt,Et]=H(c,Je,Ke);return[mt,ht,Et]},Be=[[le+.009,le+.124],[le+.67,le+.819],[Se-.168,Se-.079]];St(Ue,c,-Me,Me,-.098,-.086,le,Se);for(const[Je,Ke]of[[Be[0][1],Be[1][0]],[Be[1][1],Be[2][0]]]){const ht=Ke-Je,mt=Ye+Uo+.1;Ue.seed=-ht;for(let Et=0;Et<4;Et++){const Ft=Re*(Et*.5-1),ft=Ft+Re*.5,$t=(o0,Zt)=>[Et%2?.106-o0:o0,mt+(Et<2?Zt:ht-Zt)],Xt=(o0,Zt,S0,V0,no,v0)=>Ue.quadUV($e(o0,Zt,Je),$e(o0,Zt,Ke),$e(V0,no,Ke),$e(V0,no,Je),$t(S0,0),$t(S0,ht),$t(v0,ht),$t(v0,0));Xt(Ft,-.098,0,Ft+.005,-.108,.003),Xt(Ft+.005,-.108,.003,ft-.005,-.108,.103),Xt(ft-.005,-.108,.103,ft,-.098,.106)}}Ue.seed=je;for(const Je of[-1,1]){const Ke=(ht,mt,Et,Ft)=>St(Ue,c,Je>0?ht:-mt,Je>0?mt:-ht,Et,-.097,le,Ft);Ke(Re,Ee,-.13,Se-.079),Ke(Ee+.009,Me,-.125,Se-.046),Ke(Ee+.017,Ee+.032,-.142,Se-.061)}St(Ue,c,-Me,Me,-.125,-.097,Se-.046,Se),St(Ue,c,-Ee-.032,Ee+.032,-.142,-.097,Se-.061,Se-.046),Ue.horizontal(h0(c,-Ee-.032,Ee+.032,-.142,-.098),Se-.061,!1);for(const[Je,Ke]of Be){const ht=(mt,Et,Ft,ft)=>Ue.quadUV($e(-Re,Et,mt),$e(-Re,ft,Ft),$e(Re,ft,Ft),$e(Re,Et,mt),[mt,0],[Ft,0],[Ft,2*Re],[mt,2*Re]);ht(Je,-.098,Je,-.124),ht(Je,-.124,Je+.007,-.13),ht(Je+.007,-.13,Ke-.007,-.13),ht(Ke-.007,-.13,Ke,-.124),ht(Ke,-.124,Ke,-.098)}const _e=-Ee+.041,Pe=le+.81;St(t.ironB,c,_e-.017,_e+.017,-.141,-.128,Pe-.126,Pe+.058),St(t.ironB,c,_e-.009,_e+.009,-.18,-.139,Pe-.009,Pe+.009),St(t.ironB,c,_e-.012,_e+.079,-.184,-.17,Pe-.009,Pe+.009);const[Ne,_t]=H(c,_e+.049,-.129),pt=new R(-c.cx,0,-c.cz),Tt=new xs().setFromUnitVectors(new R(0,1,0),pt),lt=Fo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(lt.applyQuaternion(Tt).translate(Ne,Pe-.091,_t));for(const Je of[-Me-I0.frame.width,Me])St(t.painted,c,Je,Je+I0.frame.width,-.15,.1,0,2.36);St(t.painted,c,-Me,Me,-.15,.1,Se,2.36),t.painted.horizontal(h0(c,-Me,Me,-.15,-.125),Se,!1);const rt=(Je,Ke,ht,mt,Et)=>{const Ft=$t=>{const Xt=Je*($t/8-1),o0=.0275*(1+Math.cos(Math.PI*Xt/Je)),Zt=(S0,V0)=>{const[no,v0]=H(c,Xt,S0);return[no,V0+o0,v0]};return[Zt(Ke-.06,mt),Zt(-Ke,mt),Zt(-Ke,ht),Zt(Ke-.06,ht)]};let ft=Ft(0);t.painted.quad(ft[0],ft[1],ft[2],ft[3]);for(let $t=1;$t<=16;$t++){const Xt=Ft($t);for(let o0=Et?0:1;o0<4;o0++){const Zt=(o0+1)%4;t.painted.quad(ft[o0],Xt[o0],Xt[Zt],ft[Zt])}ft=Xt}t.painted.quad(ft[3],ft[2],ft[1],ft[0])};rt(I0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),rt(I0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ae=An.walls.find(le=>le.id==="cervantes-north-garden-wall-west"),[Ze,ut]=Ae.points,vt=w0(ut,[Ze[0]-ut[0],Ze[1]-ut[1]]),r0=Math.hypot(Ze[0]-ut[0],Ze[1]-ut[1]);St(t.painted,vt,0,r0,-.11,.11,0,Ae.height+Yt),St(t.painted,vt,0,r0,-.14,.14,Ae.height+Yt,Ae.height+Yt+.065);for(const le of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:H(vt,le,-.13),q:H(vt,le+2.12,-.13),n:[-vt.cx,-vt.cz],top:2.75,base:1.25});for(const le of[-.535,-.175])St(t.ironB,st,-1.015,-.665,le-.175,le+.175,0,.004),St(o,st,-1.004,-.676,le-.164,le+.164,.004,.006);wo.forEach((le,Se)=>{const Ee=Yt*(Se+1)/wo.length,[Re,Ue,je,$e]=h0(st,le,wo[Se+1]??po,.02,.78),Be=(_e,Pe,Ne=0)=>t.painted.quad([_e[0],Ne,_e[1]],[Pe[0],Ne,Pe[1]],[Pe[0],Ee,Pe[1]],[_e[0],Ee,_e[1]],0,Ne);Be(Ue,Re),Be($e,je),Be(Re,$e,Yt*Se/wo.length),Se===wo.length-1&&Be(je,Ue),St(o,st,le-.016,le+.095,.01,.78,Ee-.043,Ee+.004)})}N2(t,e,s,i,h);const u0=U0,c0=6.05;St(t.stucco,u0,Co,go,-k0-.3,-k0,0,c0),St(t.stucco,u0,Co,go,k0,k0+.3,0,c0),St(t.painted,u0,Co,go,-k0,k0,Lo,Lo+.25),St(t.stucco,u0,Co,go,-k0-.3,k0+.3,c0-.2,c0),t.soffit.horizontal(h0(u0,Co,go,-k0,k0),Lo,!1),P.push(As(u0,Co-.3,k0+.3,0,c0,k0-.1,Yt+1.48,.3)),P.push(As(u0,go-.3,k0+.3,0,c0,1.1,Yt+1.73,.3));{const[$,K]=H(u0,3.4,0);La(t,u0,3.4,Lo),r.push({x:$,y:Lo-.39,z:K}),n.push({x:$,y:Lo-.39,z:K,hanging:!0});const ie=H(u0,Co-.3,-k0-.3),fe=H(u0,Co-.3,k0+.3),ze=fe[0]-ie[0],ge=fe[1]-ie[1],xe=Math.hypot(ze,ge),qe=[ze/xe,ge/xe];dn(t,{p:ie,d:qe,n:[-u0.ax,-u0.az],len:xe,H:c0});const De=H(u0,1.68,k0-.01);i.push({x:De[0],y:Yt+1.74,z:De[1],nx:-u0.cx,nz:-u0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const V of[-1,1]){const ne=(ye,Me,Fe,at,Ae,Ze,ut)=>St(ye,u0,Me,Fe,V*k0-Math.max(V*at,V*Ae),V*k0-Math.min(V*at,V*Ae),Yt+Ze,Yt+ut);ne(t.painted,Co,7.1,0,.045,0,.14),ne(t.timberDark,2.24,3.96,0,.084,0,2.3),ne(t.painted,2.18,4.02,0,.26,0,.095),ne(t.terra,2.23,3.97,.08,.24,.095,.11);for(const ye of[2.33,3.11]){ne(t.timber,ye,ye+.76,.084,.11,.11,2.22);for(const[Me,Fe]of[[.2,.86],[.97,2.13]])ne(t.timberDark,ye+.08,ye+.68,.11,.132,Me,Fe),ne(t.timber,ye+.11,ye+.65,.132,.145,Me+.035,Fe-.035)}for(const ye of[3.02,3.16])ne(t.ironB,ye,ye+.034,.11,.19,.92,.98);ne(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let ye=0;ye<18;ye++)ne(t.timber,5.16,5.88,.035,.056,1.04+.055*ye,1.08+.055*ye);ne(t.terra,5.08,5.96,0,.13,.96,1)}}{const $=_o.find(ye=>ye.id==="miguel-inner"),K=$.pts[$.pts.length-2],ie=$.pts[$.pts.length-1],fe=w0(K,[ie[0]-K[0],ie[1]-K[1]]),ze=Math.hypot(ie[0]-K[0],ie[1]-K[1]);P.push(As(fe,ze-.6,2.6,0,3.6,.85,Yt+2,.35));for(const ye of[-1,1]){const Me=(Ae,Ze,ut,vt,r0,le,Se)=>St(Ae,R0,Ze,ut,ye>0?vt:-r0,ye>0?r0:-vt,Yt+le,Yt+Se);Me(t.painted,-.36,Po-.94,1.27,1.55,0,3.4),Me(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ae of[1.14,1.85]){for(const[Ze,ut]of[[.12,.84],[.95,2.15]])Me(t.timber,Ae,Ae+.65,1.18,1.2,Ze,ut);Me(t.ironB,Ae+.53,Ae+.58,1.13,1.19,.89,.95)}Me(t.painted,1.03,2.63,1.03,1.265,0,.08);const Fe=H(R0,Po-1,ye*.54),at=H(R0,Po-1,ye*1.7);h.push({p:Fe,q:at,n:[-R0.ax,-R0.az],top:3.28,base:2.48})}t.soffit.horizontal(h0(R0,-.35,Po,-1.27,1.27),Lo,!1),St(t.painted,R0,-.35,Po,-1.4,1.4,Lo,Lo+.24);for(const ye of[2.55,7.35])La(t,R0,ye,Lo);for(const ye of[-1,1]){const Me=1.27*ye,Fe=Math.min(Me,Me-ye*.05),at=Math.max(Me,Me-ye*.05);St(t.timberDark,R0,6.35,7.26,Fe,at,Yt,Yt+2.14);for(let Ae=0;Ae<3;Ae++)St(t.timber,R0,6.43,7.18,Fe-.02,at+.02,Yt+.16+Ae*.63,Yt+.71+Ae*.63)}P.push(As(R0,Po-1.18,1.55,0,4,1.05,Yt+1.68,.24));const ge=H(fe,ze-.6,2.6),xe=H(fe,ze-.6,-2.6),qe=xe[0]-ge[0],De=xe[1]-ge[1],V=Math.hypot(qe,De),ne=[qe/V,De/V];dn(t,{p:ge,d:ne,n:[ne[1],-ne[0]],len:V,H:3.6})}const lo=($,K)=>{const[ie,fe]=tt(st,$,K);return ie>-.95&&ie<4.3&&fe<0},y0=($,K)=>F1(m,$,K),L0=($,K)=>Mo(vo[1],$,K,.35)||Mo(vo[2],$,K,.35)||Mo(vo[3],$,K,.35)||Mo(vo[0],$,K,.1);for(const $ of _o){let K=0;for(let ie=0;ie+1<$.pts.length;ie++){const fe=$.pts[ie],ze=$.pts[ie+1],ge=Math.hypot(ze[0]-fe[0],ze[1]-fe[1]),xe=[(ze[0]-fe[0])/ge,(ze[1]-fe[1])/ge];for(const qe of[-1,1]){const De=[-xe[1]*qe,xe[0]*qe],V=.3;let ne=null,ye=null;const Me=at=>{if(ne===null)return;const Ae=ne,Ze=at,ut=fe[0]+xe[0]*((Ae+Ze)/2)+De[0]*($.hw+.06),vt=fe[1]+xe[1]*((Ae+Ze)/2)+De[1]*($.hw+.06),r0=mr(ut,vt);if($.id==="cervantes"&&qe>0&&(ie===2||ie===1&&Ae>ge-1.3)){ne=null;return}if($.id==="cervantes"&&ie===1&&qe<0&&Math.abs(Ze-12.6)<.01&&Ae<11.28){const le=(Ne,_t,pt)=>[fe[0]+xe[0]*Ne+De[0]*_t,pt,fe[1]+xe[1]*Ne+De[1]*_t],Se=[[Ae,.75,.87,r0+.2],[11.28,.75,.87,r0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ne,_t,pt,Tt])=>[le(Ne,_t,0),le(Ne,pt,0),le(Ne,_t,Tt),le(Ne,pt,Tt)]),[Ee,Re,Ue,je]=Se[0];t.painted.quad(Re,Ee,Ue,je);for(let Ne=1;Ne<Se.length;Ne++){const[_t,pt,Tt,lt]=Se[Ne-1],[rt,Je,Ke,ht]=Se[Ne];t.painted.quad(_t,rt,Ke,Tt),t.painted.quad(Je,pt,lt,ht),t.painted.quad(lt,Tt,Ke,ht)}const[$e,Be,_e,Pe]=Se[Se.length-1];t.painted.quad($e,Be,Pe,_e),ne=null;return}if($.id==="cervantes"&&ie===2){const le=(Ee,Re,Ue)=>[fe[0]+xe[0]*Ee+De[0]*Re,Ue,fe[1]+xe[1]*Ee+De[1]*Re],Se=[Ae,...Ae<po&&Ze>po?[po]:[],Ze];for(let Ee=1;Ee<Se.length;Ee++){const Re=Se[Ee-1],Ue=Se[Ee],je=.18+Yt*Math.min(1,Re/po),$e=.18+Yt*Math.min(1,Ue/po),Be=qe>0?.75:.87,_e=1.62-Be;t.painted.quad(le(Re,Be,je),le(Re,_e,je),le(Ue,_e,$e),le(Ue,Be,$e)),t.painted.quad(le(Re,Be,0),le(Re,Be,je),le(Ue,Be,$e),le(Ue,Be,0)),t.painted.quad(le(Ue,_e,0),le(Ue,_e,$e),le(Re,_e,je),le(Re,_e,0))}ne=null;return}t.painted.obox(ut,vt,xe[0],xe[1],Ze-Ae,.12,0,r0+.2),ne=null},Fe=at=>{if(ye===null)return;const Ae=ye,Ze=at;if(Ze-Ae>.5){const ut=$.front+.13,vt=fe[0]+xe[0]*((Ae+Ze)/2)+De[0]*ut,r0=fe[1]+xe[1]*((Ae+Ze)/2)+De[1]*ut,le=ie===2&&qe<0&&Math.abs(Ae-4.2)<.01&&Ze===ge,Se=$.id==="cervantes"&&(le||Ua(vt,r0))?uo([t.stucco.idx,t.painted.idx]):void 0,Ee=1.85;t.stucco.obox(vt,r0,xe[0],xe[1],Ze-Ae,.26,-.02,Ee),t.painted.obox(vt,r0,xe[0],xe[1],Ze-Ae+.02,.32,Ee,Ee+.06),t.painted.obox(vt,r0,xe[0],xe[1],Ze-Ae,.2,Ee+.06,Ee+.12);const Re=w0([vt,r0],xe),Ue=(Ze-Ae)/2,je=h0(Re,-Ue-.01,Ue+.01,-.16,.16),$e=h0(Re,-Ue,Ue,-.13,.13);t.painted.horizontal(je,Ee,!1,void 0,[$e]),Se==null||Se();const Be=[fe[0]+xe[0]*Ae+De[0]*$.front,fe[1]+xe[1]*Ae+De[1]*$.front],_e=[fe[0]+xe[0]*Ze+De[0]*$.front,fe[1]+xe[1]*Ze+De[1]*$.front];h.push({p:Be,q:_e,n:[-De[0],-De[1]],top:Ee+.1})}ye=null};for(let at=0;at<ge;at+=V){const Ae=at+V/2,Ze=fe[0]+xe[0]*Ae+De[0]*($.hw+.06),ut=fe[1]+xe[1]*Ae+De[1]*($.hw+.06);let vt=!y0(Ze,ut)&&!L0(Ze,ut);for(const Tt of _o)Tt!==$&&ks(Tt,Ze,ut).d<Tt.hw+.1&&(vt=!1);for(const Tt of vo)Mo(Tt,Ze,ut,.05)&&(vt=!1);Ze>Rt.x0&&Ze<Rt.x1&&ut>Rt.z0&&ut<Rt.z1&&(vt=!1);const r0=$.id==="pool-link"||$.id==="elena-north"&&Ae<fr+8.8,le=$.id==="cervantes"&&qe>0&&Math.abs(tt(c,Ze,ut)[0])<.72,Se=$===ur||$===u1&&(ie>0||Ae>29.6||Ae<(qe>0?18.6:10)),Ee=$.id==="cervantes"&&qe<0&&lo(Ze,ut);(le||r0||Se||Ee)&&(vt=!1);const Re=$.id==="cervantes"&&Ua(Ze,ut);vt&&!Re&&ne===null&&(ne=at),(!vt||Re)&&Me(at);const Ue=fe[0]+xe[0]*Ae+De[0]*($.front+.15),je=fe[1]+xe[1]*Ae+De[1]*($.front+.15);let $e=!y0(Ue,je)&&!L0(Ue,je)&&!t1(Ue,je,.3);for(const Tt of _o)Tt!==$&&ks(Tt,Ue,je).d<Tt.front+.05&&($e=!1);Math.hypot(Ue+145.08,je-52.69)<3.3&&($e=!1),(Se||Ee||r0||$.id==="elena-north"&&qe>0&&Ae>33||$.id==="cervantes"&&qe>0&&K+Ae>12.5)&&($e=!1),$e&&ye===null&&(ye=at),$e||Fe(at);const Be=($.hw+.15+$.front)/2,_e=fe[0]+xe[0]*Ae+De[0]*Be,Pe=fe[1]+xe[1]*Ae+De[1]*Be,[Ne,_t]=tt(st,_e,Pe);!(Ne>-.8&&Ne<4.2&&_t<-.7&&_t>-3)&&vt&&!y0(_e,Pe)&&!t1(_e,Pe,.1)&&Math.round(Ae/V)%2===0&&f.push({x:_e,z:Pe,nx:De[0],nz:De[1],width:$.front-$.hw-.2,lane:$.id,s:K+Ae})}Me(ge),Fe(ge)}K+=ge}}t.painted.obox((Rt.x0+Rt.x1)/2,Rt.z1+.1,1,0,Rt.x1-Rt.x0,.2,0,.5),V2(t),k2(t),P2(s,e);const a0=($,K,ie=!0,fe="")=>{if(!$.vertexCount)return;const ze=new Lt($.build(),K);ze.castShadow=ie,ze.receiveShadow=!0,ze.name=fe,s.add(ze)};a0(b0,Ht({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),a0(co,Ht({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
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
  vec2 centre = axis*(${fo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),a0(a,yr(),!0,"eva-whitewash"),a0(t.stucco,e.stucco,!0,"stucco"),a0(t.painted,e.painted,!0,"painted"),a0(t.glass,e.glass,!1,"glass"),a0(t.timber,e.timber,!0,"timber"),a0(t.timberDark,e.timberDark,!0,"timberDark"),a0(t.ironG,e.ironGreen,!0,"ironG"),a0(t.ironB,e.ironBlack,!0,"ironB"),a0(t.terra,e.terracotta,!0,"terra"),a0(t.eaveClay,e.pot,!0,"eave-course"),a0(t.roof,e.roof,!0,"roof"),a0(t.soffit,e.painted,!1,"soffit"),a0(t.lantern,e.lanternPane,!1,"lantern"),a0(t.pane,e.lanternPane,!1,"lantern-panes");{const $=new Jn(.032,12,8);for(const K of r){const ie=new Lt($,e.bulb);ie.position.set(K.x,K.y,K.z),ie.scale.set(1,1.35,1),s.add(ie)}}if(Q0.length){const $=new Lt(ws(Q0),e.ironBlack);$.castShadow=!0,$.receiveShadow=!0,$.name="lantern-iron",s.add($)}if(Zs.length){const $=new Lt(ws(Zs),e.terracotta);$.castShadow=!0,$.receiveShadow=!0,$.name="tile-mouths",s.add($)}a0(o,e.junctionStone,!0,"elena-inserts"),a0(q0,X2(),!1,"elena-lion-border"),a0(t.ceramic,e.ceramicBlue,!1,"ceramic"),a0(t.awning,e.awning,!0,"awnings"),a0(t.shutterG,e.timberGreen,!0,"shutters-green"),a0(t.coir,e.coir,!1,"doormats"),a0(t.hose,e.hose,!0,"hose"),a0(t.rubber,e.rubber,!1,"rubber");for(const $ of P){const K=new Lt($,z.has($)?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,s.add(K)}{const[$,K]=H(Ve,ko/2,0),[ie,fe]=H(U0,go/2,0),ze=xe=>Math.min(Math.hypot(xe[0]-$,xe[1]-K),Math.hypot(xe[0]-ie,xe[1]-fe)),ge=oa.slice().sort((xe,qe)=>ze(xe)-ze(qe)).slice(0,24);Dt.uStains.value.forEach((xe,qe)=>ge[qe]?xe.set(ge[qe][0],ge[qe][1],ge[qe][2],ge[qe][3]):xe.set(0,0,0,0))}return{group:s,masses:m,lanterns:n,climbers:h,beds:f,signs:i,bulbs:r}}function il(){return{stucco:_1(),stuccoWarm:_1(new He(1,.97,.92),"stuccoWarm"),painted:Uc(),glass:Yc(),timber:$n(new He(.3,.15,.07),"timber"),timberDark:$n(new He(.16,.085,.045),"timberDark"),timberBench:$n(new He(.11,.07,.045),"timberBench"),ironGreen:Ja(new He(.035,.085,.055),"ironGreen"),ironBlack:Ja(new He(.018,.018,.02),"ironBlack"),terracotta:Bc(),rubber:Hc(),roof:Oc(),leaves:Ga("leaves",.72),bracts:Ga("bracts",.6),fronds:Ga("fronds",.5),bark:Dn(),palmBark:Dn(new He(.24,.19,.13),"palmbark"),pot:Zc(),ceramicBlue:ia(null,new He(.55,.62,.78),"ceramicBlue"),ceramicWhite:ia(null,new He(.8,.8,.76),"ceramicWhite"),coping:Kc(),steel:e2(),poolTile:o2(),awning:Xc(),lantern:j1(7),lanternPane:s2(),bulb:j1(55),foliageCore:Qc(),brass:Jc(),lawnLime:Ht({key:"elena-rim",surface:`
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
}`}),junctionStone:Ht({key:"elena-aggregate",surface:wr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${st.ox},${st.oz});
  vec2 axis = vec2(${st.ax},${st.az});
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
}`}),lawn:Ht({key:"elena-turf",uniforms:{uPoolPlan:{value:hr()}},surface:`
${lr}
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
}`}),cushion:Bs(new He(.72,.68,.6),"cushion"),lounger:Bs(new He(.75,.74,.72),"loungerframe"),lifeRing:Bs(new He(.75,.12,.06),"lifering"),lifeRingWhite:Bs(new He(.8,.8,.78),"liferingw"),soil:Bs(new He(.12,.08,.05),"soil"),timberGreen:$n(new He(.035,.11,.06),"timberGreen"),coir:n2(),hose:Bs(new He(.03,.22,.06),"hose"),soilMound:a2()}}function cl(e,o,s){const{water:a,id:t}=o,r=new Wt,n=new Wt,h=new Wt;h.horizontal(a,qc);const f=a.map(([i,l],d)=>{const[m,p]=a[(d+a.length-1)%a.length],[v,b]=a[(d+1)%a.length],M=Math.hypot(b-p,v-m);return(w,y)=>[i+(b-p)*w/M,y,l-(v-m)*w/M]});let c=0;for(let i=0;i<a.length;i++){const l=(i+1)%a.length,d=f[i],m=f[l],p=c+Math.hypot(a[i][0]-a[l][0],a[i][1]-a[l][1]);n.quadUV(d(0,-.4),m(0,-.4),m(0,0),d(0,0),[c,-.4],[p,-.4],[p,0],[c,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<v.length;b++){const M=v[b-1],w=v[b];r.quadUV(d(...M),m(...M),m(...w),d(...w),[c,0],[p,0],[p,.03],[c,.03])}c=p}for(const[i,l,d]of[[n,s.poolTile,"mosaic"],[r,s.coping,"coping"],[h,t2(o),"water"]]){const m=new Lt(i.build(),l);m.name=t+"-"+d,m.receiveShadow=!0,m.castShadow=d==="coping",e.add(m)}}function ll(e,o){const s=new Io;s.name="pool-gardens";const a=[];for(const d of o)cl(s,d,e);const t=[],r=(d,m=.022)=>{const p=new Vs(d.map(v=>new R(...v)));t.push(new En(p,d.length*7,m,10,!1))},n=(d,m)=>{t.push(new zo(.055,.07,.028,16).translate(d,.014,m))};function h(d,m,p){const[v,b]=p,M=m[0]-d[0],w=m[1]-d[1],y=Math.hypot(M,w);for(const S of[-1,1]){const[k,A]=S<0?d:m,P=v+M*S/2,z=b+w*S/2;n(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+z)/2],[P,.56,z],[P,-.96,z]]),a.push({x:k,z:A,r:.09})}for(const S of[-.12,-.44,-.76])t.push(new qo(y,.028,.1).rotateY(-Math.atan2(w,M)).translate(v,S,b))}for(const d of o)for(const m of d.ladders??[])h(...m);for(const{steps:d}of o){if(!d)continue;const{start:[m,p],forward:[v,b]}=d;for(const M of[-.35,.35]){const w=(S,k)=>[m+S*v-M*b,k,p+S*b+M*v],y=w(-.35,0);n(y[0],y[2]),r([y,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:y[0],z:y[2],r:.08})}}for(const[d,m]of o.flatMap(p=>p.showers??[]))n(d,m),r([[d,0,m],[d,1.8,m],[d-.03,1.99,m],[d-.19,2.13,m],[d-.33,2.13,m],[d-.36,2.09,m]],.024),t.push(new zo(.031,.068,.046,20).translate(d-.36,2.07,m)),t.push(new zo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,m)),a.push({x:d,z:m,r:.07});const f=[],c=[];for(const[d,m]of o.flatMap(p=>p.covers??[]))f.push(new zo(.14,.14,.008,48).translate(d,.004,m)),c.push(new zo(.012,.012,.003,12).translate(d+.08,.009,m));for(const[d,m]of o.flatMap(p=>p.drains??[])){const p=new Wt;p.box(d-.19,0,m-.19,d+.19,.006,m+.19),f.push(p.build()),c.push(new zo(.15,.15,.006,48).translate(d,.009,m));for(const v of[.054,.079,.104,.129])t.push(new bs(v,.004,6,48).rotateX(Math.PI/2).translate(d,.013,m));for(let v=0;v<4;v++)t.push(new qo(.27,.005,.008).rotateY(v*Math.PI/4).translate(d,.014,m));t.push(new zo(.042,.042,.01,24).translate(d,.015,m))}for(const[d,m]of[[f,e.coping],[c,e.ironBlack]]){if(!d.length)continue;const p=new Lt(ws(d),m);p.receiveShadow=!0,s.add(p)}const i=[],l=[];for(const{centre:d,rings:m}of o)for(const[p,v]of m??[]){const b=Math.atan2(d[0]-p,d[1]-v);n(p,v),t.push(new zo(.025,.031,1.23,12).translate(p,.615,v));const M=w=>w.translate(0,0,.104).rotateY(b).translate(p,.92,v);t.push(new qo(.042,.04,.21).rotateY(b).translate(p+.08*Math.sin(b),1.135,v+.08*Math.cos(b))),i.push(M(new bs(.287,.064,14,56)));for(let w=0;w<4;w++)l.push(M(new bs(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),l.push(M(new bs(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:p,z:v,r:.13})}for(const[d,m]of[[t,e.steel],[i,e.lifeRing],[l,e.lifeRingWhite]]){if(!d.length)continue;const p=new Lt(ws(d),m);p.castShadow=p.receiveShadow=!0,s.add(p)}return{group:s,obstacles:a}}function hl(e){const{group:o,obstacles:s}=ll(e,[wa,xa]),a=new Wt,t=new Wt;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;t.box(n-.235,.048,.45,n+.235,.477,.454);for(let h=0;h<10;h++)a.box(n-.228,.062+.04*h,.454,n+.228,.09+.04*h,.472);t.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[t,e.ironBlack]]){const h=new Lt(r.build(),n);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function fl(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,t);const h=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let c=1;c<h;c++)n.beginPath(),n.moveTo(c/h*512,0),n.lineTo(c/h*512,t),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=t*.06,n.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,t);let c=0;for(const i of e.split(" ")){const l=i.length*34;n.fillStyle="#14181e",n.fillRect(c,15,l,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(i,c+l/2,50,l-6),c+=l+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const c=512/e.length;n.clearRect(0,0,512,t),n.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((i,l)=>{i!==" "&&(n.fillStyle="#181923",n.fillRect(l*c+1,0,c-2,t),n.fillStyle="#fffced",n.fillText(i,(l+.5)*c,t*.54,c-5))})}const f=new ua(r);return f.colorSpace=c1,f.anisotropy=4,f}function un(e,o=18){return new J1(e.map(([s,a])=>new O0(s,a)),o)}function dl(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Wt,s=64,a=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[f,c,i]of e){const l=i*Math.PI/180,d=Array.from({length:s},(m,p)=>{const v=2*Math.PI*p/s,b=Math.cos(v),M=Math.sin(v),w=b*f/1e3,y=M*f/1e3;return o.vertex([w,c/1e3,y],[b*Math.sin(l),Math.cos(l),M*Math.sin(l)],w,y)});for(let m=0;m<s;m++){const p=(m+1)%s;r.length?(o.tri(r[m],d[m],d[p]),o.tri(r[m],d[p],r[p])):o.tri(a,d[m],d[p])}r=d}for(let f=0;f<s;f++)o.tri(t,r[(f+1)%s],r[f]);const n=Ht({key:"elena-lawn-cover",surface:`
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
}`}),h=new Lt(o.build(),n);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function ul(e,o){const s=new Io;s.name="props";const a=[],t=[];for(const y of o.signs){const S=y.h??(y.text.length<=3?.18:.22),k=new K1(y.w,S),A=ia(fl(y.text,y.w,y.darkTiles),new He(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),P=new Lt(k,A);P.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),P.lookAt(y.x+y.nx,y.y,y.z+y.nz),s.add(P)}const r=un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),c=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=un(c,32),l=i.getIndex().array,d=(c.length-1)*6,m=[],p=[];for(let y=0;y<l.length;y+=d){const S=y+d;m.push(...l.subarray(y,S-6)),p.push(...l.subarray(S-6,S))}i.setIndex(m.concat(p)),i.clearGroups(),i.addGroup(0,m.length,0),i.addGroup(m.length,p.length,1);const v=Ht({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Ye.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Ve.ox},${Ve.oz}), vec2(${Ve.cx},${Ve.cz})));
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
    }`}),b=(y,S,k,A,P="none",z=!1,I=0)=>{const C=I?new Lt(i,[v,e.soil]):new Lt(z?h:A?r:n,z?e.ceramicBlue:e.pot);I&&!A&&C.scale.set(.66,.64,.66),C.position.set(y,S+(I?.012*(A?1:.7):.03),k);const se=new Lt(f,I?v:e.pot);se.position.set(y,S,k),se.scale.setScalar(A?1:.7),se.receiveShadow=!0,s.add(se),C.rotation.y=y*3.1,C.castShadow=!0,C.receiveShadow=!0,s.add(C);const te=A?.5:z?.55:.31;a.push({x:y,y:S+te+(I&&A?.47-I*.055:A?.45:.26),z:k,r:I&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!I}),t.push({x:y,z:k,r:A?.38:.25})};for(const y of[-1,1]){const[S,k]=H(Ve,8.25,y);b(S,Ye,k,!0,"none",!1,y)}const M=new Wt,w=new Wt;for(const[y,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=H(Ve,y,S),P=(z,I,C,se,te,O,B)=>{const[he,ve]=H(Ve,y+I,S+C);z.obox(he,ve,Ve.ax,Ve.az,se,te,Ye+O,Ye+B)};P(M,0,0,.677,.395,0,.255),P(w,0,0,.636,.357,.255,.292);for(const z of[-1,1])P(M,z*.33,0,.04,.42,.255,.314),P(M,0,z*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),a.push({x:k,y:Ye+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let z=0;z<3;z++){const[I,C]=H(Ve,y+.24*z,S);a.push({x:I,y:Ye+.81+z*.23+(S>0?.12:0),z:C,r:.34+.03*z,n:235,hall:!0})}}for(const y of[new Lt(M.build(),e.painted),new Lt(w.build(),e.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",s.add(y);for(const[y,S,k]of[[1.78,-k0+.35,!0],[1.68,k0-.35,!0],[5.6,-k0+.3,!1]]){const[A,P]=H(U0,y,S);b(A,Yt,P,k,"none",!k)}for(const y of[-1,1]){const[S,k]=H(R0,Po-1.72,y*.86);b(S,Yt,k,!1,"red")}for(const[y,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(y,0,S,!1,"red");{const y=new Wt,[S,k]=H(U0,5.75,k0-.28),A=U0.ax,P=U0.az;for(let I=-2;I<=2;I++)y.obox(S+U0.cx*I*.082,k+U0.cz*I*.082,A,P,1.5,.074,.42,.46);for(const I of[.55,.67,.79])y.obox(S+U0.cx*.17,k+U0.cz*.17,A,P,1.5,.045,I,I+.105);for(const I of[-.65,.65])y.obox(S+A*I,k+P*I,A,P,.06,.4,0,.42),y.obox(S+A*I+U0.cx*.17,k+P*I+U0.cz*.17,A,P,.05,.05,.42,.9);const z=new Lt(y.build().translate(0,Yt,0),e.timberBench);z.castShadow=!0,z.receiveShadow=!0,s.add(z),t.push({x:S+A*.5,z:k+P*.5,r:.35},{x:S-A*.5,z:k-P*.5,r:.35})}return s.add(dl()),{group:s,balls:a,obstacles:t}}const pl=`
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
}`,ml=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function vl(e){const o=new Io;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),n=new Float32Array(t.n*4);for(let p=0;p<t.n;p++)n[p*4]=Math.random(),n[p*4+1]=Math.random(),n[p*4+2]=Math.random(),n[p*4+3]=Math.random();const h=new Wo;h.setAttribute("position",new Va(r,3)),h.setAttribute("aSeed",new Va(n,4));const f=t.a1-t.a0,c=t.c1-t.c0,i=new r1({vertexShader:pl,fragmentShader:ml,uniforms:{uTime:Dt.uTime,uSunColor:Dt.uSunColor,tShadow:{value:null},uShadowMat:{value:new $0},uBoxMin:{value:new R(0,t.y0,0)},uBoxSize:{value:new R(f,t.y1-t.y0,c)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:ci,depthWrite:!1,transparent:!0}),l=new li(h,i);l.frustumCulled=!1;const[d,m]=H(t.f,t.a0,t.c0);l.matrixAutoUpdate=!1,l.matrix.makeBasis(new R(t.f.ax,0,t.f.az),new R(0,1,0),new R(t.f.cx,0,t.f.cz)),l.matrix.setPosition(d,0,m),l.renderOrder=20,o.add(l),s.push(i)}return{group:o,bind:(t,r)=>{const n=t.shadow.map;for(const h of s)h.uniforms.tShadow.value=n?n.texture:null,h.uniforms.uShadowMat.value.copy(t.shadow.matrix),h.uniforms.uPx.value=r,h.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,h.visible=!!n}}}async function gl(e,o,s){const a=new Io;a.name="world";const t=il(),r=()=>new Promise(L=>setTimeout(L,0));o(.05,"Laying the terracotta");const n=$c(l2(f2)),h=new Lt(I2(Sr),n);h.receiveShadow=!0,h.name="ground",a.add(h);{const L=new Wo,ae=[[1,ko,-nt,.12],[fo.level.rampLength,ko,.12,nt],[ko,j0.a1,-j0.hw,j0.hw],[to.a0,to.a1+.3,-1.7,to.hw]],de=[],be=[];for(const[Gt,t0,m0,x0]of ae){const b0=de.length/3;for(const[q0,A0]of[[Gt,m0],[t0,m0],[t0,x0],[Gt,x0]]){const[C0,g0]=H(Ve,q0,A0);de.push(C0,Ye,g0)}be.push(b0,b0+2,b0+1,b0,b0+3,b0+2)}if(L.setAttribute("position",new G0(de,3)),L.setAttribute("normal",new G0(de.map((Gt,t0)=>t0%3===1?1:0),3)),L.setAttribute("uv",new G0(new Array(de.length/3*2).fill(0),2)),L.setIndex(be),L.computeVertexNormals(),L.getAttribute("normal").getY(0)<0){for(let Gt=0;Gt<be.length;Gt+=3)[be[Gt+1],be[Gt+2]]=[be[Gt+2],be[Gt+1]];L.setIndex(be),L.computeVertexNormals()}const Ge=new Lt(L,n);Ge.receiveShadow=!0,a.add(Ge)}await r();const f=new Wt,c=(L,ae,de,be,Qe,Ge,Gt=Ge)=>{const t0=(m0,x0,b0)=>{const[q0,A0]=H(L,m0,x0);return[q0,b0,A0]};f.quad(t0(ae,be,Ge),t0(ae,Qe,Ge),t0(de,Qe,Gt),t0(de,be,Gt))},i=-1.075;c(st,0,po,i,.02,0,Yt);const[l,d]=H(st,0,i),[m,p]=H(st,po,i),v=[-st.cx,0,-st.cz];f.tri(f.vertex([l,0,d],v,0,0),f.vertex([m,Yt,p],v,po,Yt),f.vertex([m,0,p],v,po,0)),wo.forEach((L,ae)=>c(st,L,wo[ae+1]??po,.02,.78,Yt*(ae+1)/wo.length)),a.add(W2(t,n)),a.add(D2(t)),a.add(E2(t,n)),a.add(C2(t,s.foliageDensity)),c(st,po,tr,-1.12,1.12,Yt);const b=(L,ae=!1)=>{const de=Gt=>tt(st,...H(U0,Gt,L))[1],be=ae?go:(-1.12-de(0))/(de(1)-de(0)),[Qe,Ge]=H(U0,be,L);return[Qe,Yt+(ae?.001:0),Ge]};f.quad(b(-k0),b(k0),b(k0,!0),b(-k0,!0)),c(Eo,0,n0.end,-.64,n0.across[0],0,.5),n0.risers.forEach((L,ae)=>c(Eo,L+Is,n0.risers[ae+1]??n0.end,n0.across[0],n0.across[1],.5*(ae+1)/n0.risers.length)),a.add(R2(t));const M=_o.find(L=>L.id==="miguel-inner");for(let L=1;L<M.pts.length;L++){const[ae,de]=M.pts[L-1],[be,Qe]=M.pts[L],Ge=w0([ae,de],[be-ae,Qe-de]);c(Ge,-.07,Math.hypot(be-ae,Qe-de)+.07,-1.15,1.15,Yt+5e-4*L)}const w=(L,ae)=>{const[de,be]=H(R0,-.35,L);if(ae)return[de,Yt+.002,be];const Ge=(-1.5-tt(X0,de,be)[1])/(R0.ax*X0.cx+R0.az*X0.cz);return[de+R0.ax*Ge,Yt,be+R0.az*Ge]};f.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),dr.draw(f);const y=new Lt(f.build(),n);y.receiveShadow=!0,y.name="cervantes-upper-lane",a.add(y),o(.2,"Raising the walls");const S=rl(t);S.signs.push(...Ci),a.add(S.group),a.add(i2(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=hl(t);a.add(k.group);const A=ul(t,S);a.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],z=(L,ae)=>{if(x2(L,ae))return!1;const[de,be]=tt(Ve,L,ae);if(g2(de,be)||de>=j0.a1-.34&&de<=to.a1&&Math.abs(be)<to.hw)return!1;const Qe=de>ko-.55?1.15:nt;let Ge=de>=-1.38&&de<j0.a1-.34&&Math.abs(be)<Qe-.22;if(Ya(de,be,.22)&&(Ge=!0),de>=0&&de<j0.a1&&Math.abs(be)<nt&&!Ge)return!1;for(const B0 of _o){const so=ks(B0,L,ae);so.d<=B0.hw-.05&&so.s>=B0.walk[0]&&so.s<=B0.walk[1]&&(Ge=!0)}if(!Ge)for(const B0 of vo)Mo(B0,L,ae,-.22)&&(Ge=!0);!Ge&&L>Rt.x0+.25&&L<Rt.x1&&ae>Rt.z0+.25&&ae<Rt.z1-.25&&(Ge=!0),!Ge&&L>-137.65&&L<-119.7&&ae>85.8&&ae<99.3&&(Ge=Oa(L,ae)||L>-137.58+Math.max(0,ae-89.43)*.45&&L<-121&&ae>86.3&&ae<98);const[Gt,t0]=tt(Cn,L,ae);Gt>=-.56&&Gt<Es-.22&&Math.abs(t0)<.31&&(Ge=!0);const[m0,x0]=tt(Eo,L,ae);if(m0>=0&&m0<n0.end&&(x0<-.6||x0>n0.across[1])&&Math.abs(x0)<1.4||m0>2.4&&m0<3.7&&Math.abs(x0)>.61&&Math.abs(x0)<1.4||(Ge=Si(L,ae)||zc(L,ae)||k1(L,ae)||(Ii(L,ae)??Ge),zi(L,ae)||!Ge&&!yi(L,ae))||ae>89&&ae<101&&L<-134&&L>-140&&(as(L,ae,e1)||pi(L,ae,e1)<.22))return!1;const[b0,q0]=tt(R0,L,ae);if(b0>Po-1.39&&b0<Po-.78&&Math.abs(q0)>.8&&Math.abs(q0)<1.8||b0>-.78&&b0<.1&&Math.abs(q0)>.63&&Math.abs(q0)<1.9)return!1;const[A0,C0]=tt(Ct,L,ae);if(v2(A0,C0)||A0>-1&&A0<.4&&Math.abs(C0)>.51&&Math.abs(C0)<3.9)return!1;const[g0,Z0]=tt(U0,L,ae);if(Math.abs(g0-go+.15)<.36&&Math.abs(Z0)>.9&&Math.abs(Z0)<k0+.3||g0>Co-.48&&g0<Co+.15&&Math.abs(Z0)>1.14&&Math.abs(Z0)<1.94||Ic(L,ae,.38)||Ec(L,ae,.38))return!1;for(const B0 of P)if(Math.hypot(L-B0.x,ae-B0.z)<B0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const I=B2(t,S,s.foliageDensity,(L,ae,de)=>t1(L,ae,de),A.balls);a.add(I.group);const C=d2(I.group,t,s.foliageDensity);for(const L of I.obstacles)P.push(L);await r();const se=[];for(const L of S.lanterns.filter(ae=>ae.hanging)){const ae=new hi(16761993,1.3,6.5,2);ae.position.set(L.x,L.y-.9,L.z),ae.castShadow=!1,a.add(ae),se.push(ae)}const te=[];{const[L,ae]=H(Ve,ko/2,0);te.push([L,ae,Ve.ax,Ve.az,ko/2,nt,is,2.4]);const[de,be]=H(U0,(go+Co)/2,0),[Qe,Ge]=H(R0,Po/2,0);te.push([Qe,Ge,R0.ax,R0.az,Po/2,1.27,Lo,1.5]),te.push([de,be,U0.ax,U0.az,(go-Co)/2,k0,Lo,2.2])}nn("covered passages",te.length,Dt.uCoverA.value.length),te.forEach((L,ae)=>{Dt.uCoverA.value[ae].set(L[0],L[1],L[2],L[3]),Dt.uCoverB.value[ae].set(L[4],L[5],L[6],L[7])});const O=te.map(L=>({cx:L[0],cz:L[1],ax:L[2],az:L[3],halfLen:L[4]+1.2,halfWidth:L[5]+.2,height:L[6]+.2,density:.2}));{const L=j0.a0,ae=to.a1,[de,be]=H(Ve,(L+ae)/2,0);O.push({cx:de,cz:be,ax:Ve.ax,az:Ve.az,halfLen:(ae-L)/2,halfWidth:j0.hw+.2,height:3.6,density:.18})}nn("shaft air boxes",O.length,N0.air);const B=(L,ae)=>{for(const de of te){const be=L-de[0],Qe=ae-de[1],Ge=be*de[2]+Qe*de[3],Gt=-be*de[3]+Qe*de[2];if(Math.abs(Ge)<de[4]&&Math.abs(Gt)<de[5]+.1)return Math.min(1,(de[4]-Math.abs(Ge))/2)}return 0},he=(L,ae)=>{for(const Qe of zr.mats){const Ge=L-Qe.x,Gt=ae-Qe.z,t0=Math.cos(Qe.angle),m0=Math.sin(Qe.angle);if(Math.abs(t0*Ge+m0*Gt)<Qe.along&&Math.abs(-m0*Ge+t0*Gt)<Qe.across)return"pebble"}const[de,be]=tt(Ve,L,ae);if(Ya(de,be)&&Math.abs(be)>nt)return"tile";if(de>0&&de<1.65&&be>.12&&be<nt)return"rubber";for(const Qe of vo)if(Mo(Qe,L,ae)&&Qe.kind===2)return"glaze";if(k1(L,ae)&&or(L,ae)[0]>=.15)return"tile";if(Oa(L,ae)||ae>85&&L>-139)return"deck";for(const Qe of _o)if(ks(Qe,L,ae).d<Qe.hw&&Qe.kind===2)return"glaze";return"tile"},ve=vl([{f:Ve,a0:.2,a1:ko,c0:-nt+.05,c1:nt-.05,y0:Ye+.1,y1:is-.1,n:1400},{f:Ve,a0:ko,a1:to.a1,c0:-1.7,c1:to.hw,y0:Ye+.1,y1:3.3,n:1600}]);a.add(ve.group),e.add(a),o(1,"Ready");const me=[...I.emitters,{x:Za[0],z:Za[1],kind:"pool"},{x:Xa[0],z:Xa[1],kind:"pool"}];return{group:a,sections:C,mats:t,arch:S,walkable:z,groundY:mr,surfaceAt:he,coverAt:B,airs:O,lights:se,emitters:me,motes:ve}}const wl=2.1,U1=3.8,xl=.75;class bl{constructor(o){Ie(this,"x",0);Ie(this,"z",0);Ie(this,"yaw",0);Ie(this,"pitch",0);Ie(this,"eye",1.62);Ie(this,"y",0);Ie(this,"vx",0);Ie(this,"vz",0);Ie(this,"phase",0);Ie(this,"crouchT",0);Ie(this,"yawVel",0);Ie(this,"dip",0);Ie(this,"lastGround",0);Ie(this,"onStep",null);Ie(this,"speed",0);this.env=o}teleport(o,s,a,t,r){this.x=o,this.z=s,this.yaw=a*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,a){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?xl:s.run?U1:wl,n=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),c=Math.sin(this.yaw);let i=n*s.move.y+f*s.move.x,l=h*s.move.y+c*s.move.x;const d=Math.hypot(i,l);d>1&&(i/=d,l/=d);const m=i*r,p=l*r,v=d>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,o*v),this.vz+=(p-this.vz)*Math.min(1,o*v);const b=this.x,M=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<w;P++){const z=this.vx*o/w,I=this.vz*o/w,C=this.x+z,se=this.z+I;this.env.walkable(C,se)?(this.x=C,this.z=se):this.env.walkable(C,this.z)?(this.x=C,this.vz*=.5):this.env.walkable(this.x,se)?(this.z=se,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-b,this.z-M);this.speed=o>0?y/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,a){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,n=Math.min(1,this.speed/U1),h=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),c=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),l=Math.sin(this.yaw);o.position.set(this.x+i*f,this.y+t+h+c-this.dip*r,this.z+l*f),o.rotation.order="YXZ";const d=jt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,d)}}function $1(e,o,s=!1){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);let h=0,f=0,c=0;for(let i=0;i<a;i++){const l=Math.random()*2-1;s?(h=.99765*h+l*.099,f=.963*f+l*.2965,c=.57*c+l*1.0526,n[i]=(h+f+c+l*.1848)*.18):n[i]=l}}return t}function B1(e,o,s){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);for(let h=0;h<a;h++){const f=h/e.sampleRate;n[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of s){const f=Math.floor((h+r*.0031)*e.sampleRate);f<a&&(n[f]+=.6*(1-h/o))}}return t}class yl{constructor(o){Ie(this,"ctx",null);Ie(this,"master");Ie(this,"dry");Ie(this,"wetIn");Ie(this,"wetOut");Ie(this,"passageSend");Ie(this,"courtSend");Ie(this,"noise");Ie(this,"pink");Ie(this,"cicadas",[]);Ie(this,"pools");Ie(this,"poolGain");Ie(this,"poolPanner");Ie(this,"outside");Ie(this,"nextSong",0);Ie(this,"nextVoice",0);Ie(this,"birds");Ie(this,"whistle");Ie(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=$1(s,3),this.pink=$1(s,6,!0);const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(a).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=B1(s,.75,[.009,.018,.027,.041,.055]);const n=s.createConvolver();n.buffer=B1(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=s,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,s,a,t=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=s,n.positionZ.value=a,n}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const f=o.createGain();f.gain.value=.009,h.connect(f).connect(n.gain),h.start(),t.connect(r).connect(n).connect(this.outside)}for(const[t,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const f=o.createGain();f.gain.value=.037;const c=o.createOscillator();c.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,c.connect(i).connect(f.gain);const l=o.createGain();l.gain.value=420,c.connect(l).connect(h.frequency),c.start(),this.loop(this.pink,n).connect(h).connect(f).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,a=[];for(const t of s)a.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&a.push(t);for(const t of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const h=o.createGain();h.gain.value=0;const f=o.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const c=o.createGain();c.gain.value=.5,f.connect(c).connect(h.gain),f.start();const i=o.createGain();i.gain.value=0;const l=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(n).connect(h).connect(i).connect(l),l.connect(this.dry),l.connect(this.wetIn),this.cicadas.push({g:i,p:l,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const h=o.createGain();h.gain.value=300,n.connect(h).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const a=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(l=>{const d=Math.hypot(o-l.x,s-l.z);return d>5&&d<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const h=this.panner(n.x,4.4,n.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let c=a.currentTime+.04;const i=(l,d,m,p,v)=>{const b=a.createOscillator();b.setPeriodicWave(this.whistle);const M=l*(.9+Math.random()*.2);b.frequency.setValueAtTime(d*f,c),b.frequency.exponentialRampToValueAtTime(m*f,c+M*.32),b.frequency.exponentialRampToValueAtTime(p*f,c+M*.86),b.frequency.exponentialRampToValueAtTime(p*f*.92,c+M);const w=a.createGain();w.gain.setValueAtTime(0,c);const y=v*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(y,c+.012),w.gain.exponentialRampToValueAtTime(y*.65,c+M*.62),w.gain.linearRampToValueAtTime(0,c+M),b.connect(w).connect(h),b.start(c),b.stop(c+M),c+=M+.008+Math.random()*.014};if(!t)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),c+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),c+=.1;const l=3+Math.floor(Math.random()*4);for(let d=0;d<l;d++){const m=3420-d*95;i(.062,m,m*1.15,m*.75,.012-d*.001)}}this.nextSong=c+2.2+Math.random()*4.8}step(o,s,a){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const h=t.createBiquadFilter(),f=t.createBiquadFilter(),c=t.createGain(),i=(a?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let l=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,l=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,l=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,l=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,l=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,l=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(.32*i,r+.004),c.gain.exponentialRampToValueAtTime(.001,r+l),n.playbackRate.value=.94+Math.random()*.12,n.connect(h).connect(f).connect(c),c.connect(this.dry),c.connect(this.wetIn),n.start(r,Math.random()*2,l+.02),o==="pebble")for(let d=1;d<3;d++){const m=t.createBufferSource();m.buffer=this.noise;const p=t.createGain();p.gain.setValueAtTime(0,r+d*.025),p.gain.linearRampToValueAtTime(.12*i,r+d*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+d*.025+.04),m.connect(h),m.connect(p).connect(this.dry),m.start(r+d*.025,Math.random()*2,.05)}}update(o,s,a,t,r,n){if(!this.ctx)return;const h=this.ctx,f=h.listener,c=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,c,.05),f.positionY.setTargetAtTime(s,c,.05),f.positionZ.setTargetAtTime(a,c,.05),f.forwardX.setTargetAtTime(Math.sin(t),c,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(t),c,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,c,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),c,.3),this.cicadas.forEach((d,m)=>{const p=Math.max(0,Math.sin(n*(.09+m*.013)+m*2.1));d.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),c,.5)});let i=1/0,l;for(const d of this.pools){const m=Math.hypot(o-d.x,a-d.z);m<i&&(i=m,l=d)}l&&(this.poolPanner.positionX.value=l.x,this.poolPanner.positionZ.value=l.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),c,.4),this.outside.gain.setTargetAtTime(1-r*.59,c,.32),this.enabled&&c>=this.nextSong&&this.song(o,a)}}const Gr=w0([-100.46,74.56],[45.08,-26.42]),Ml=(e,o)=>H(Gr,e,o),Rl=(e,o)=>tt(Gr,e,o),zl={x0:-125,x1:-46,z0:38,z1:154};function Os(e,o,s,a,t,r,n){const[h,f]=Ml(a,t);return{id:e,label:o,photo:"IMG_"+s,x:h,z:f,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Yn=[Os("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Os("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Os("E2B","Eva · bench",2727,38.4,0,235,-20),Os("E2C","Teodoro · inland",2493,0,40,329.6,-15),Os("E2D","Eva · paving",2732,18.8,0,218,-45),Os("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Xn,H1]=Wr.find(e=>e.id==="jorge").points,kl=w0([Xn[0],Xn[1]],[H1[0]-Xn[0],H1[1]-Xn[1]]),Sl=(e,o)=>H(kl,e,o),Pl={x0:-140,x1:-15,z0:100,z1:198};function Ys(e,o,s,a,t,r,n,h){const[f,c]=Sl(a,t);return{id:e,label:o,photo:"IMG_"+s,x:f,z:c,yaw:r,pitch:n,fov:62,note:h}}const Zn=[Ys("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ys("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ys("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ys("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ys("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ys("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Al=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Tl=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],El={x0:-130,x1:49,z0:90,z1:245},Kn=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Tl,...Al],z0=e=>document.getElementById(e);function pn(e,o){z0("loader-bar").style.width=Math.round(e*100)+"%",z0("loader-text").textContent=o}function s1(e){const o=z0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",z0("loader").hidden=!0}const Il=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Dl(e,o){if(Mo(vo[1],e,o)||Mo(vo[2],e,o))return"Calle Elena · covered walkway";if(Mo(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Rt.x0&&e<Rt.x1&&o>Rt.z0&&o<Rt.z1)return"North pool";let s="",a=9;for(const t of _o){const r=ks(t,e,o).d;r<a&&(a=r,s=t.name)}return s}async function Gl(){var De;const e=Ui(),o=Kn.find(V=>{var ne;return V.id===((ne=e.cam)==null?void 0:ne.toUpperCase())}),s=Yn.find(V=>{var ne;return V.id===((ne=e.cam)==null?void 0:ne.toUpperCase())}),a=Zn.find(V=>{var ne;return V.id===((ne=e.cam)==null?void 0:ne.toUpperCase())}),t=s?Yn[0]:a?Zn[0]:o?Kn[0]:Ha[0];!s&&!o&&!a&&u2();{const V=new URLSearchParams(location.search);V.get("el")&&(en.el=Number(V.get("el"))),V.get("az")&&(en.az=Number(V.get("az")))}fn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=z0("view"),n=new R1(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:fn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=R1.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let h;try{h=new hc(r,()=>n.value)}catch(V){s1("WebGL 2 is required. "+V.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){s1("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=e.debug;const f=h.renderer,c=new a1,i=new fi(62,16/9,.05,400);c.add(i),pn(.05,"Lighting the sky");const l=new gc(f);c.add(l.dome);const d=new di(16777215,1);d.castShadow=!0,c.add(d,d.target),h.sun=d;const m=new ui(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),i.add(m,m.target);let p=t.shafts??1;h.viewEV=t.ev??0;let v=P1(n.value.time);const b=()=>{v=P1(n.value.time),d.color.copy(v.colour),d.intensity=Dt.uSunIntensity.value,h.sunColor.copy(v.colour).multiplyScalar(Dt.uSunIntensity.value/7),h.shaftGain=(n.value.time==="golden"?3.45:1)*p,h.flare=n.value.time==="midday"?.5:1,p2(d,v.dir,Rs[n.value.quality].shadowSize,s?zl:a?Pl:o&&El),f.shadowMap.needsUpdate=!0,l.refreshEnvironment(c);const V=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),ne=Dt.uSunIntensity.value*Math.pow(V,.6)*.42*(1+.9*Dt.uSkyWarm.value);Dt.uGroundBounce.value.setRGB(v.colour.r*.4*ne,v.colour.g*.26*ne,v.colour.b*.17*ne)},M=Rs[n.value.quality];h.setQuality(M);const w=()=>Math.min(window.devicePixelRatio||1,2),y=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[V,ne]=y();h.fit(V,ne,e.w?1:w()),i.aspect=V/ne,i.fov=V<ne?78:62,i.updateProjectionMatrix()};S(),b(),pn(.15,s?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Il();const k=s||a||o?null:m2().catch(V=>(console.warn("Miguel banana unavailable",V),null)),A=s?(await ya(async()=>{const{buildEva:V}=await import("./index-DPkLgpRi.js");return{buildEva:V}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(c):a?(await ya(async()=>{const{buildJorge:V}=await import("./index-COAT9O8k.js");return{buildJorge:V}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(c):o?await(await ya(async()=>{const{buildCoast:V}=await import("./index-atOQZINC.js");return{buildCoast:V}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(c):await gl(c,(V,ne)=>pn(.15+.7*V,ne),M),P=await k;P&&((De=A.group.getObjectByName("W1"))==null||De.add(P)),h.setAirBoxes(A.airs),f.shadowMap.needsUpdate=!0;const z=new bl({walkable:A.walkable,groundY:A.groundY});function I(V=!1){var ne;(ne=A.sections)!=null&&ne.update(z.x,z.z,V)&&(f.shadowMap.needsUpdate=!0)}const C=new yl(A.emitters);C.setEnabled(n.value.sound);const se=s??a??o??Vi(e.cam),te=(V,ne=!0)=>{z.teleport(V.x,V.z,V.yaw,V.pitch,V.y),I(!0);const ye=V.time??"golden";ne&&(h.viewEV=V.ev??0);const Me=V.sunEl??NaN,Fe=V.sunAz??NaN,at=ne?V.warm??0:Dt.uSkyWarm.value,Ae=!(Object.is(Ms.el,Me)&&Object.is(Ms.az,Fe))||at!==Dt.uSkyWarm.value;if(Dt.uSkyWarm.value=at,ne&&(p=V.shafts??1,h.shaftGain=(n.value.time==="golden"?3.45:1)*p,Ms.el=Me,Ms.az=Fe),ne&&(!e.time&&n.value.time!==ye||Ae)){e.time||(n.value.time=ye),b();const ut=document.getElementById("s-time");ut&&(ut.value=ye)}if(h.glareWorld=null,h.glareAmt=0,ne&&V.glare){z.apply(i,0,0),i.updateMatrixWorld();const vt=new R(V.glare[0]*2-1,V.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();h.glareWorld=i.position.clone().addScaledVector(vt,11),h.glareAmt=V.glare[2]}const Ze=z0("compare");Ze.src="photos-ref/"+V.photo+".jpg"};te(se??t,!!se),z.apply(i,0,0),pn(.92,"Compiling shaders"),await f.compileAsync(c,i),pn(1,"Ready"),z0("loader").hidden=!0;let O=e.autostart||!e.hud?"play":"title",he=!!se&&(!e.hud||e.autostart)&&!e.hud;const ve=new Set,me={move:new O0,run:!1,crouch:!1,lookDX:0,lookDY:0};let L=!1,ae=!1;const de={id:-1,x:0,y:0,cx:0,cy:0},be={id:-1,x:0,y:0};let Qe=!1,Ge=0,Gt=0;const t0=.0022,m0=z0("hud"),x0=z0("panel"),b0=z0("title"),q0=V=>{const ne=z0("toast");ne.textContent=V,ne.classList.add("show"),clearTimeout(q0.h),q0.h=window.setTimeout(()=>ne.classList.remove("show"),1800)},A0=V=>{O=V,b0.hidden=V!=="title",m0.hidden=V==="title"||!e.hud,x0.hidden=V!=="pause",V!=="play"&&document.pointerLockElement&&document.exitPointerLock()};A0(O);const C0=()=>{O==="play"&&n.value.sound&&C.start()};window.addEventListener("click",C0),window.addEventListener("pointerdown",C0),window.addEventListener("touchend",C0,{passive:!0});const g0=()=>{if(!(fn||!e.hud))try{const V=r.requestPointerLock();V&&typeof V.catch=="function"&&V.catch(()=>{})}catch{}};z0("explore").addEventListener("click",()=>{he=!1,A0("play"),g0()});const Z0=()=>A0("pause");z0("title-gear").addEventListener("click",Z0),z0("btn-pause").addEventListener("click",Z0),z0("panel-close").addEventListener("click",()=>A0(b0.hidden||O!=="title"?"play":"title")),z0("btn-resume").addEventListener("click",()=>{A0("play"),g0()}),z0("btn-restart").addEventListener("click",()=>{te(t),A0("play"),g0(),q0(s?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&O==="play"&&!fn&&A0("pause")}),r.addEventListener("click",()=>{O==="play"&&!document.pointerLockElement&&g0()}),window.addEventListener("keydown",V=>{var ne,ye;V.repeat||C0(),ve.add(V.code),V.code==="Escape"&&(O==="pause"?(A0("play"),g0()):O==="play"&&A0("pause")),O==="play"&&(V.code==="KeyF"&&!V.shiftKey&&(n.set("flashlight",!n.value.flashlight),q0(n.value.flashlight?"Torch on":"Torch off")),V.code==="KeyF"&&V.shiftKey&&((ye=(ne=document.documentElement).requestFullscreen)==null||ye.call(ne)),V.code==="KeyG"&&(n.set("bounce",!n.value.bounce),q0(n.value.bounce?"Bounced light on":"Bounced light off")),V.code==="KeyC"&&(L=!L),V.code==="KeyP"&&L0())}),window.addEventListener("keyup",V=>ve.delete(V.code)),window.addEventListener("blur",()=>ve.clear()),document.addEventListener("mousemove",V=>{O==="play"&&(document.pointerLockElement===r?(me.lookDX+=V.movementX*t0,me.lookDY+=V.movementY*t0):Qe&&(me.lookDX+=(V.clientX-Ge)*t0*1.4,me.lookDY+=(V.clientY-Gt)*t0*1.4,Ge=V.clientX,Gt=V.clientY))}),r.addEventListener("mousedown",V=>{Qe=!0,Ge=V.clientX,Gt=V.clientY}),window.addEventListener("mouseup",()=>Qe=!1);const B0=z0("stick"),so=B0.querySelector("i");B0.addEventListener("touchstart",V=>{const ne=V.changedTouches[0],ye=B0.getBoundingClientRect();de.id=ne.identifier,de.cx=ye.left+ye.width/2,de.cy=ye.top+ye.height/2,de.x=(ne.clientX-de.cx)/(ye.width/2),de.y=(ne.clientY-de.cy)/(ye.height/2),V.preventDefault()},{passive:!1});const K0=V=>{for(const ne of Array.from(V.changedTouches))if(ne.identifier===de.id){const ye=B0.getBoundingClientRect();let Me=(ne.clientX-de.cx)/(ye.width/2),Fe=(ne.clientY-de.cy)/(ye.height/2);const at=Math.hypot(Me,Fe);at>1&&(Me/=at,Fe/=at),de.x=Me,de.y=Fe,so.style.transform="translate("+Me*34+"px,"+Fe*34+"px)"}else ne.identifier===be.id&&(me.lookDX+=(ne.clientX-be.x)*.0048,me.lookDY+=(ne.clientY-be.y)*.0048,be.x=ne.clientX,be.y=ne.clientY);V.preventDefault()},co=V=>{for(const ne of Array.from(V.changedTouches))ne.identifier===de.id&&(de.id=-1,de.x=de.y=0,so.style.transform=""),ne.identifier===be.id&&(be.id=-1)};r.addEventListener("touchstart",V=>{if(O!=="play")return;const ne=V.changedTouches[0];be.id<0&&(be.id=ne.identifier,be.x=ne.clientX,be.y=ne.clientY),V.preventDefault()},{passive:!1}),window.addEventListener("touchmove",K0,{passive:!1}),window.addEventListener("touchend",co),window.addEventListener("touchcancel",co),z0("btn-crouch").addEventListener("click",()=>L=!L),z0("btn-run").addEventListener("click",()=>{ae=!ae,z0("btn-run").classList.toggle("on",ae)}),z0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const ct=[["exposure",V=>(V>=0?"+":"")+V.toFixed(1)+" EV"],["bodycam",V=>Math.round(V*100)+"%"],["motion",V=>Math.round(V*100)+"%"],["sharpness",V=>Math.round(V*100)+"%"]];for(const[V,ne]of ct){const ye=z0("s-"+V),Me=z0("o-"+V);ye.value=String(n.value[V]),Me.textContent=ne(Number(ye.value)),ye.addEventListener("input",()=>{n.set(V,Number(ye.value)),Me.textContent=ne(Number(ye.value))})}const Ut=z0("s-quality"),d0=()=>Ut.querySelectorAll("button").forEach(V=>V.classList.toggle("on",V.dataset.q===n.value.quality));d0(),Ut.querySelectorAll("button").forEach(V=>V.addEventListener("click",()=>{const ne=V.dataset.q;n.set("quality",ne),h.setQuality(Rs[ne]),S(),b(),d0(),q0(Rs[ne].label)}));const u0=z0("s-time");u0.value=n.value.time,u0.addEventListener("change",()=>{n.set("time",u0.value),b()});const c0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[V,ne]of c0){const ye=z0(V);ye.checked=!!n.value[ne],ye.addEventListener("change",()=>n.set(ne,ye.checked))}n.on((V,ne)=>{for(const[ye,Me]of c0)Me===ne&&(z0(ye).checked=!!V[Me]);ne==="sound"&&(C.setEnabled(V.sound),V.sound&&C.start())});const lo=z0("photo-views");for(const V of[...Ha,...Kn,...Zn,...Yn]){const ne=document.createElement("button");ne.innerHTML="<b>"+V.id+"</b>"+V.label,ne.title=V.note+" ("+V.photo+")",ne.addEventListener("click",()=>{if(Yn.includes(V)!==!!s||Kn.includes(V)!==!!o||Zn.includes(V)!==!!a){const ye=new URL(location.href);ye.searchParams.set("cam",V.id),location.assign(ye);return}te(V),A0("play"),g0()}),lo.appendChild(ne)}const y0=z0("t-compare");y0.addEventListener("change",()=>z0("compare").hidden=!y0.checked);const L0=()=>{h.render(c,i,{time:performance.now()/1e3,dt:1/60});const V=r.toDataURL("image/jpeg",.92),ne=document.createElement("a"),ye=new Date,Me=Fe=>String(Fe).padStart(2,"0");ne.download="villacana-"+ye.getFullYear()+"-"+Me(ye.getMonth()+1)+"-"+Me(ye.getDate())+"T"+Me(ye.getHours())+"-"+Me(ye.getMinutes())+"-"+Me(ye.getSeconds())+".jpg",ne.href=V,ne.click(),q0("Still saved")};z0("btn-save").addEventListener("click",L0),window.addEventListener("resize",S);let a0=performance.now(),$=0,K=0,ie=0,fe=0,ze="",ge=0;const xe={camera:i,pipeline:h,scene:c,store:n,world:A,player:z,frames:0,fps:0,openPanel:Z0,goHero:te};window.__pilot=xe;const qe=V=>{const ne=Math.min(.1,(V-a0)/1e3);a0=V;const ye=V/1e3;Dt.uTime.value=ye;const Me=n.value;if(Dt.uBounce.value+=((Me.bounce?1:0)-Dt.uBounce.value)*Math.min(1,ne*6),m.intensity=Me.flashlight?14:0,O==="play"&&!he){const Fe=at=>ve.has(at)?1:0;me.move.set(Fe("KeyD")-Fe("KeyA")+de.x,Fe("KeyW")+Fe("ArrowUp")-Fe("KeyS")-Fe("ArrowDown")-de.y),me.lookDX+=(Fe("ArrowRight")-Fe("ArrowLeft"))*ne*1.8,me.run=ve.has("ShiftLeft")||ve.has("ShiftRight")||ae||Math.hypot(de.x,de.y)>.95,me.crouch=L,z.update(ne,me,Me.motion)}else O==="title"&&(me.lookDX=Math.sin(ye*.15)*6e-4,me.lookDY=0,me.move.set(0,0),z.update(ne,me,Me.motion));if(me.lookDX=0,me.lookDY=0,z.apply(i,he?0:Me.motion,ye),I(),l.follow(i),C.update(i.position.x,i.position.y,i.position.z,z.yaw,A.coverAt(z.x,z.z),ye),O==="play"&&e.hud){const Fe=s?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":Dl(z.x,z.z);Fe!==ze&&(ze=Fe,ge=ye,z0("place").textContent=Fe),z0("place").style.opacity=ye-ge<3.5?"1":"0"}A.motes.group.visible=Me.shafts,A.motes.bind(d,h.height/(2*Math.tan(i.fov*Math.PI/360))),h.render(c,i,{time:ye,dt:ne}),$++,fe++,ie+=ne,ie>1&&(K=fe/ie,fe=0,ie=0),xe.frames=$,xe.fps=Math.round(K),requestAnimationFrame(qe)};z.onStep=V=>C.step(A.surfaceAt(z.x,z.z),V,me.crouch),requestAnimationFrame(qe)}Gl().catch(e=>s1(String(e&&e.message?e.message:e)));export{Wt as M,Gr as a,vl as b,kl as c,Sl as d,ir as e,ll as f,il as g,as as h,pi as i,Rl as l,Te as m,d1 as p,D0 as r,tt as t,io as x};
