const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-D8SsH2Ii.js","./asset-CrzdBAej.js","./RoundedBoxGeometry-DbvnHT0D.js","./skeleton-DFbt8Vyp.js","./materials-DqUtSQ20.js","./materials-BzIebyRf.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-B42phk_B.js","./junction_lawns-CobQDYWF.js","./index-CfP_YokR.js","./jorge-lane-FRC_bjYA.js","./pool-levels-DYFndGo3.js","./index-DYE9g9n2.js","./smooth-path-D-HbEMc0.js","./paseo-details-C7CBlA_Y.js","./catalog-BeEfkAWD.js"])))=>i.map(i=>d[i]);
var S1=Object.defineProperty;var k1=(e,o,t)=>o in e?S1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ie=(e,o,t)=>k1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Wn,a as ct,g as Lo,l as z1,m as Io,c as A0,d as tn,n as Ht,e as cs,w as Bt,f as Xo,G as P1,h as Sa,i as ka,j as W0,k as M0,o as on,s as A1,_ as aa}from"./middle_pool-B42phk_B.js";import{V as Qt,C as Te,b as V,D as E1,R as Va,H as Os,B as k0,F as Pt,O as D1,S as Ua,M as Xe,c as $a,W as jn,L as ls,d as _t,e as f0,U as za,f as T1,g as C1,N as G1,h as I1,P as q1,i as R1,j as _1,I as ss,k as L1,l as W1,m as j1,n as F1,o as Ys,p as Fn,q as Nn,r as N1,s as V1,t as z0,G as u0,u as Xs,v as sn,a as U1,w as Ba,x as us,Q as So,y as as,z as Q0,A as $1,E as B1,J as H1,K as Ha,T as c0,X as uo,Y as Vn,Z as O1,_ as Cs,$ as ns,a0 as Y1,a1 as hs,a2 as mo,a3 as Un,a4 as X1,a5 as an,a6 as K1,a7 as Z1,a8 as J1,a9 as Q1,aa as er,ab as tr}from"./asset-CrzdBAej.js";import{c as w0,a as Ks,d as nn,b as na,e as O0,l as rn,f as Gs}from"./junction_lawns-CobQDYWF.js";function Is(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function F0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],l=t[s][1],u=t[r][0],h=t[r][1];l>o!=h>o&&e<(u-n)*(o-l)/(h-l)+n&&(a=!a)}return a}function $n(e,o,t,a,s,r){const n=s-t,l=r-a,u=n*n+l*l;let h=u>0?((e-t)*n+(o-a)*l)/u:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(e-(t+h*n),o-(a+h*l))}function or(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,$n(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function sr(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function zt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function ot(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function B(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const ds=(e,o,t)=>Math.max(o,Math.min(t,e)),n0={axis:Wn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ut={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ct.end,stoneFrom:ct.across[0]}},cn={along:8*ut.ramp.pitch-ut.gate,across:2*ut.ramp.pitch-(ut.ramp.crossPhase+1.5*ut.ramp.pitch)},me=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:ln,apron:ra,lane:ia}=n0,Bn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${ln.along.map(me)}));
  vec2 d = p - vec2(${ln.origin.map(me)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${me(n0.crossing)};
  pitch = apron ? ${me(ra.pitch)} : ${me(ia.pitch)};
  edge = (apron ? ${me(ra.edge)} : ${me(ia.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${me(n0.slot)} : ${me(n0.crossing)}),
              w.y + (apron ? ${me(ra.crossPhase)} : ${me(ia.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${me(n0.slot)}) < ${me(n0.slotHalfBand)}
      || abs(w.x-${me(n0.crossing)}) < ${me(n0.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:hn,ramp:ar,porch:fn}=ut,nr=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${me(hn.phase)},0.);
  vec2 landing = (p + vec2(${me(cn.along)},${me(cn.across)}))
                  * (${me(hn.pitch)}/${me(ar.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${me(fn.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${me(fn.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,rr=`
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
`,go=zt(n0.axis.origin,n0.axis.along),C0=(e,o)=>ot(go,e,o),e0=(e,o)=>B(go,e,o),Hn=30,ir=zt(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),Oa=e=>B(ir,Hn,-e),Zs=C0(...Oa(0))[0],Wo=[[2,.85],[6.4,.95],[n0.slot,.57],[n0.crossing,.57],[Zs,.6]];function qo(e){for(let o=1;o<Wo.length;o++){const[t,a]=Wo[o-1],[s,r]=Wo[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function cr(e,o){const[t,a]=C0(e,o);return t>=2&&t<Zs&&Math.abs(a)<1.15?qo(t):void 0}function lr(e,o){const[t,a]=C0(e,o);return t>=2.2&&t<Zs+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function Pa(e,o){const[t,a]=C0(e,o);return t<25.6&&Math.abs(a)<2.3}function hr(e,o){const[t,a]=C0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function fr(e,o){const[t,a]=C0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function _s(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const eo={x:-170.47,z:63.99,turn:-45,soil:.6},rs=93.6,Ko=rs-Ks.end,nt=-.27,Zo=-Ks.across[0],po=Ks.risers.map(e=>rs-e),Ro=71.7,Js=123;function Co(e,o){return o<Zo?nt*po.filter(t=>e>t).length/po.length:nt*ds((e-Ko)/Ks.end,0,1)}function ur(e,o){const[t,a]=C0(e,o);if(t>=Ro&&t<=Js&&Math.abs(a)<=.95)return Co(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return nt}function dr(e,o){const[t,a]=C0(e,o);return t>=64&&t<Js-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function ca(e,o){const[t,a]=e0(e,o);return{x:t,z:a}}const pr=[[26,-.45,1.5],[29.7,-.45,1.5]],K0=zt(Lo.center,Lo.forward),N0=(e,o)=>B(K0,e,o),On=(e,o)=>ot(K0,e,o),{beds:vr,openings:mr,doorway:la,paving:Aa}=z1,Ea=[...Aa.sections,...pr],jo=Ea.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=Ea[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function un(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=On(e,o),s=.23;if(t<-7.6||t>Ea.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<Lo.opening/2-s;const r=jo.find(l=>t<=l.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const Yn=mr.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=zt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),Wt=zt([...ut.origin],[...ut.along]),qt=ut.end,Jo=[0,10,18,20.78,22.212226,23.61,29.5,qt],i0=e=>-.88552083*Math.max(0,(e-29.5)/(qt-29.5)),R0=(e,o=0)=>B(Wt,e,o+i0(e)),ha=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ut.gate-ut.ramp.end)/13.2];function xt(e){const o=Math.max(1,Jo.findIndex(t=>t>=e));return ha[o-1]+(ha[o]-ha[o-1])*(e-Jo[o-1])/(Jo[o]-Jo[o-1])}function Qs(e,o){const[t,a]=ot(Wt,e,o);return[t,a-i0(t)]}function gr(e,o){const[t,a]=Qs(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=qt&&Math.abs(a)<=1)return xt(t)}function wr(e,o){const[t,a]=Qs(e,o);if(!(t<-.5||t>qt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>qt-.45?.61:.77)}const xr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>B(Wt,s,r)));function br(e,o){const[t,a]=ot(Wt,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const yr=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=R0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Mr=[{s:11.45,c:-2.34,y:2.29,nx:-Wt.ax,nz:-Wt.az},{s:26.68,c:1.04,y:2.03,nx:-Wt.cx,nz:-Wt.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=B(Wt,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),Qo={x0:-186,x1:-117,z0:10,z1:126},Sr={x0:-250,x1:-100,z0:-20,z1:140},kr=36.4552,zr=-5.05,[Pr,Ar]=N0(-1.45,0),[Er,Dr]=N0(12,.14),Da=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...yr,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ca(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ca(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ca(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Pr,z:Ar,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Er,z:Dr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Tr(e){if(!e)return null;const o=e.toUpperCase();return Da.find(t=>t.id===o)??null}const wo={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},gs={grain:.019,halo:.032,fringe:0,distort:.103},dn={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Cr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in wo?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Bo=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ws(){const e=new E1(new Uint16Array(4),1,1,1);return e.format=Va,e.type=Os,e.needsUpdate=!0,e}const Le={uTime:{value:0},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new Te(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Te(.8,.6,.4)},uSkyZenith:{value:new Te(.1,.2,.4)},uSkyMid:{value:new Te(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Te(1,.5,.2)},uSkyGround:{value:new Te(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ws()},uProbeB:{value:ws()},uProbeC:{value:ws()},uProbeD:{value:ws()},uProbeOrigin:{value:new V(0,0,0)},uProbeSize:{value:new V(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Qt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Qt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Qt(0,0,-100,1))},uGroundBounce:{value:new Te(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Qt(0,0,0,0))},uSkyWarm:{value:0}},Ya=new k0;Ya.setAttribute("position",new Pt([-1,-1,0,3,-1,0,-1,3,0],3));Ya.setAttribute("uv",new Pt([0,0,2,0,0,2],2));const Gr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ps=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Ir=new D1(-1,1,1,-1,0,1),Xn=new Ua,Xa=new Xe(Ya,void 0);Xa.frustumCulled=!1;Xn.add(Xa);function D0(e,o,t={}){return new $a({vertexShader:Gr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function T0(e,o,t){Xa.material=o,e.setRenderTarget(t),e.render(Xn,Ir)}function _0(e,o,t={}){return new jn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Os,format:Va,minFilter:ls,magFilter:ls,depthBuffer:!1,generateMipmaps:!1,...t})}const qr=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${ps}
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
}`,Rr=`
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
}`;class _r{constructor(o,t){ie(this,"rt");ie(this,"tmp");ie(this,"gtao");ie(this,"blur");ie(this,"frame",0);this.rt=_0(o,t,{type:za}),this.tmp=_0(o,t,{type:za}),this.gtao=D0(qr,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new f0},uProj:{value:new f0},uRes:{value:new _t(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=D0(Rr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new _t(1/o,1/t)},uProjInv:{value:new f0}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,T0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),T0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Lr=`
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
}`,Wr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class jr{constructor(o,t){ie(this,"down",[]);ie(this,"up",[]);ie(this,"downMat");ie(this,"upMat");ie(this,"levels",5);this.downMat=D0(Lr,{tSrc:{value:null},uTexel:{value:new _t},uClamp:{value:40}}),this.upMat=D0(Wr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new _t},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(_0(o/s,t/s)),this.up.push(_0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,l=s;for(let f=0;f<this.levels;f++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/l),T0(o,this.downMat,this.down[f]),r=this.down[f].texture,n=this.down[f].width,l=this.down[f].height;let u=this.down[this.levels-1].texture,h=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let f=this.levels-1;f>=0;f--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[f].texture,this.upMat.uniforms.uTexel.value.set(1/h,1/i),this.upMat.uniforms.uMix.value=f===this.levels-1?0:.85,T0(o,this.upMat,this.up[f]),u=this.up[f].texture,h=this.up[f].width,i=this.up[f].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Fr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${ps}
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
}`,Nr=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${ps}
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
}`,Vr=`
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
}`;class Ur{constructor(o,t){ie(this,"merged");ie(this,"ldr");ie(this,"fxaa");ie(this,"merge");ie(this,"comp");this.merged=_0(o,t,{generateMipmaps:!0,minFilter:T1}),this.ldr=_0(o,t,{type:za}),this.fxaa=D0(Vr,{tSrc:{value:null},uRes:{value:new _t(o,t)}}),this.merge=D0(Fr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new _t(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Qt(0,0,0,0)},uGRes:{value:new _t(o,t)}}),this.comp=D0(Nr,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new _t(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:gs.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:gs.halo},uFringe:{value:gs.fringe},uDistort:{value:gs.distort},uAutoExp:{value:1},uSunUV:{value:new V},uSunCol:{value:new Te},uFlare:{value:1},uGlare:{value:new V},uWarm:Le.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,l,u,h){const i=this.merge.uniforms;i.tDepth.value=l??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),h&&i.uShaftRes.value.copy(h),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,T0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,T0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,T0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const $r=`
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
}`;class Br{constructor(){ie(this,"a",_0(1,1));ie(this,"b",_0(1,1));ie(this,"mat");ie(this,"first",1);this.mat=D0($r,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new _t(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=n,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(a,s),this.first=0,T0(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Tt={segments:24,rectangles:8,mats:4,air:4};function Fo(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Po(e){return{value:Array.from({length:e},()=>new Qt(0,0,0,0))}}function xs(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function Hr(e){const o=xs(e,"section"),t=new Map;let a=0,s=0,r=0;for(const b of o.values()){t.set(b.id,xs(b.lanes,b.id+" lane")),xs(b.rectangles,b.id+" rectangle"),xs(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);a+=w.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}Fo("lane segments",a,Tt.segments),Fo("rectangles",s,Tt.rectangles),Fo("mats",r,Tt.mats);const n=Po(Tt.segments),l=Po(Tt.segments),u=Po(Tt.rectangles),h=Po(Tt.rectangles),i=Po(Tt.rectangles),f=Po(Tt.mats),c={value:new Qt(0,0,0,0)};let v=0,p=0,d=0;for(const b of o.values()){const w=t.get(b.id);for(const g of[...w.keys()].sort()){const S=w.get(g);let z=0;for(let k=1;k<S.pts.length;k++){const[M,m]=S.pts[k-1],[A,D]=S.pts[k],_=Math.hypot(A-M,D-m);if(!(_>0&&Number.isFinite(_)&&S.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${k-1}`);n.value[v].set(M,m,A,D),l.value[v++].set(S.hw,S.front,z,S.kind),z+=_}}for(const g of b.rectangles)u.value[p].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),h.value[p].set(g.a0,g.a1,g.c0,g.c1),i.value[p++].set(g.kind,g.y,0,0);for(const g of b.mats)f.value[d].set(g.x,g.z,g.along,g.angle),c.value.setComponent(d++,g.across)}function x(b,w,g){var z,k;const S=(k=(z=t.get(b))==null?void 0:z.get(w))==null?void 0:k.pts;if(!(S!=null&&S[g])||!S[g+1])throw Error(`Missing paving axis ${b}/${w}/${g}`);return{value:new Qt(...S[g],...S[g+1])}}return{segment:x,uniforms:{uLaneA:n,uLaneB:l,uRectA:u,uRectB:h,uRectC:i,uMatA:f,uMatAcross:c}}}const Or=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Tt.air}]; uniform vec4 uAirB[${Tt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${ps}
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
  for (int i = 0; i < ${Tt.air}; i++) {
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
  for (int i = 0; i < ${Tt.air}; i++) {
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
}`;class Yr{constructor(o,t,a,s){ie(this,"rt");ie(this,"mat");ie(this,"frame",0);ie(this,"invVP",new f0);Fo("shaft air boxes",s.length,Tt.air),this.rt=_0(o,t);const r=Array.from({length:Tt.air},()=>new Qt),n=Array.from({length:Tt.air},()=>new Qt);s.forEach((l,u)=>{r[u].set(l.cx,l.cz,l.halfLen,l.halfWidth),n[u].set(l.ax,l.az,l.density,l.height)}),this.mat=D0(Or,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new f0},uCam:{value:new V},uSunDir:{value:new V},uSunColor:{value:new Te},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const l=s.shadow.map;if(!l)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=l.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=n,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,T0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Xr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${ps}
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
}`;class Kr{constructor(o,t,a){ie(this,"rt");ie(this,"mat");ie(this,"frame",0);this.rt=_0(o,t),this.mat=D0(Xr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new f0},uProjInv:{value:new f0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,T0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Zr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Jr{constructor(o,t){ie(this,"renderer");ie(this,"sceneRT");ie(this,"width",2);ie(this,"height",2);ie(this,"preset",wo.balanced);ie(this,"caps");ie(this,"ao",null);ie(this,"shafts",null);ie(this,"ssr",null);ie(this,"bloom");ie(this,"exposure",new Br);ie(this,"comp");ie(this,"debugMat",D0(Zr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ie(this,"airs",[]);ie(this,"sun",null);ie(this,"sunColor",new Te(1,1,1));ie(this,"shaftGain",1);ie(this,"flare",1);ie(this,"glareWorld",null);ie(this,"glareAmt",0);ie(this,"glareV",new V);ie(this,"hazeDensity",.03);ie(this,"hazeScale",1.1);ie(this,"preRender",[]);ie(this,"debug",null);ie(this,"fixedExposure",null);ie(this,"viewEV",0);ie(this,"sunUV",new V);ie(this,"sunTmp",new V);ie(this,"camera",null);ie(this,"shaftResV",new _t(1,1));this.settings=t;const a=new C1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=G1,a.outputColorSpace=I1,a.shadowMap.enabled=!0,a.shadowMap.type=q1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Le.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const l=this.preset.maxPixels,u=Math.min(1,Math.sqrt(l/(r*n)))*s;r=Math.max(2,Math.round(r*u)),n=Math.max(2,Math.round(n*u)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var h,i,f,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(h=this.sceneRT)==null||h.dispose();const r=new R1(o,t);r.type=_1,this.sceneRT=new jn(o,t,{type:Os,format:Va,count:2,samples:s,minFilter:ls,magFilter:ls,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,p]=n(a.gtao==="half"?.5:1);this.ao=new _r(v,p)}(f=this.shafts)==null||f.dispose();const[l,u]=n(a.rayScale);if(this.shafts=new Yr(l,u,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,p]=n(a.ssr==="half"?.5:1);this.ssr=new Kr(v,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new jr(o,t),this.comp?this.comp.resize(o,t):this.comp=new Ur(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Le.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let h=null;this.ao&&r.ao&&(this.ao.render(s,t,n,u),h=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let f=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,l,n,u),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,u,h,i,f,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,T0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new V(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),l=new V(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const f of this.preRender)f(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(a,t,r,l),u=this.ao.rt.texture);let h=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,l),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,l,u,h,i,r,t,this.shaftRes()),this.comp.merged.texture}}const I0=Math.PI/180;function Qr(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*I0,l=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*I0,u=(23.439-4e-7*s)*I0,h=Math.asin(Math.sin(u)*Math.sin(l)),i=Math.atan2(Math.cos(u)*Math.sin(l),Math.cos(l)),c=((280.46061837+360.98564736629*s)%360+t)*I0-i,v=o*I0,p=Math.sin(v)*Math.sin(h)+Math.cos(v)*Math.cos(h)*Math.cos(c),d=Math.asin(p),x=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(h)*Math.cos(v))+Math.PI;return{elevation:d/I0,azimuth:(x/I0%360+360)%360}}function ei(e){const o=e.elevation*I0,t=e.azimuth*I0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function ti(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*I0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const oi={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},_o={el:NaN,az:NaN},to={el:NaN,az:NaN};function pn(e){const o=oi[e],t=Qr(new Date(o.when),kr,zr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(to.el)&&Number.isFinite(to.az)&&(t.elevation=to.el,t.azimuth=to.az),Number.isFinite(_o.el)&&(t.elevation=_o.el),Number.isFinite(_o.az)&&(t.azimuth=_o.az);const a=ei(t),s=new V(a[0],a[1],a[2]).normalize(),r=ti(e==="golden"?Math.min(t.elevation,Le.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Te(r[0],r[1],r[2]);return Le.uSunDir.value.copy(s),Le.uSunColor.value.copy(n),Le.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Le.uSkyHorizon.value.setRGB(...o.horizon),Le.uSkyMid.value.setRGB(...o.mid),Le.uSkyZenith.value.setRGB(...o.zenith),Le.uSkyGlow.value.setRGB(...o.glow),Le.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const si=`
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
}`,ai=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,vn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${si}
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
}`;function mn(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?vn:vn.replace("layout(location = 1) out highp vec4 gNormal;","");return new $a({vertexShader:ai,fragmentShader:a,defines:t,uniforms:{uSunDir:Le.uSunDir,uSunColor:Le.uSunColor,uSkyHorizon:Le.uSkyHorizon,uSkyMid:Le.uSkyMid,uSkyGain:e?Le.uSkyGain:{value:1},uExpTex:Le.uExpTex,uSkyZenith:Le.uSkyZenith,uSkyGlow:Le.uSkyGlow,uSkyGround:Le.uSkyGround,uSkyWarm:Le.uSkyWarm,uDisc:{value:60}},side:F1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class ni{constructor(o){ie(this,"dome");ie(this,"cubeRT");ie(this,"cubeCam");ie(this,"capScene",new Ua);ie(this,"pmrem");ie(this,"envRT",null);this.renderer=o;const t=new ss(1,3);this.dome=new Xe(t,mn(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Xe(t,mn(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new L1(128,{type:Os,generateMipmaps:!1}),this.cubeCam=new W1(.1,10,this.cubeRT),this.pmrem=new j1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class He{constructor(){ie(this,"pos",[]);ie(this,"nor",[]);ie(this,"uv",[]);ie(this,"idx",[]);ie(this,"seeds",[]);ie(this,"seed",0);ie(this,"extra",{});ie(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const u=this.extraSize[l],h=r&&r[l]?r[l]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[l].push(h[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,l){const u=gn(o,t,s),h=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=this.vertex(o,u,r,n,l),c=this.vertex(t,u,r+h,n,l),v=this.vertex(a,u,r+h,n+i,l),p=this.vertex(s,u,r,n+i,l);this.tri(f,c,v),this.tri(f,v,p)}quadUV(o,t,a,s,r,n,l,u){const h=gn(o,t,s),i=this.vertex(o,h,r[0],r[1]),f=this.vertex(t,h,n[0],n[1]),c=this.vertex(a,h,l[0],l[1]),v=this.vertex(s,h,u[0],u[1]);this.tri(i,f,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,l,u){const h=-s,i=a,f=r/2,c=n/2,v=(g,S)=>[o+a*g+h*S,t+s*g+i*S],p=v(-f,-c),d=v(f,-c),x=v(f,c),b=v(-f,c),w=(g,S)=>this.quad([g[0],l,g[1]],[S[0],l,S[1]],[S[0],u,S[1]],[g[0],u,g[1]],0,l);w(d,p),w(x,d),w(b,x),w(p,b),this.quad([p[0],u,p[1]],[b[0],u,b[1]],[x[0],u,x[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const l=o.map(c=>new _t(c[0],c[1])),u=r.map(c=>c.map(v=>new _t(v[0],v[1]))),h=Ys.triangulateShape(l,u),i=a?[0,1,0]:[0,-1,0],f=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of h){const v=n[c[0]],p=n[c[1]],d=n[c[2]];(p[0]-v[0])*(d[1]-v[1])-(p[1]-v[1])*(d[0]-v[0])<0===a?this.tri(f+c[0],f+c[1],f+c[2]):this.tri(f+c[0],f+c[2],f+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new k0;o.setAttribute("position",new Pt(this.pos,3)),o.setAttribute("normal",new Pt(this.nor,3)),o.setAttribute("uv",new Pt(this.uv,2)),o.setAttribute("aSeed",new Pt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Pt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Fn(this.idx,1):new Nn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function gn(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2];let h=s*u-r*l,i=r*n-a*u,f=a*l-s*n;const c=Math.hypot(h,i,f)||1;return h/=c,i/=c,f/=c,[h,i,f]}const ri=`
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
`,ii=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,wn=`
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
`;function Qe(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new N1({...o,clearcoat:1}):new V1(o);return t.shadowSide=z0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Le.uTime,a.uniforms.uWind=Le.uWind,a.uniforms.uSunDir=Le.uSunDir,a.uniforms.uSunColor=Le.uSunColor,a.uniforms.uBounce=Le.uBounce,a.uniforms.uProbeOn=Le.uProbeOn,a.uniforms.uProbeA=Le.uProbeA,a.uniforms.uProbeB=Le.uProbeB,a.uniforms.uProbeC=Le.uProbeC,a.uniforms.uProbeD=Le.uProbeD,a.uniforms.uProbeOrigin=Le.uProbeOrigin,a.uniforms.uProbeSize=Le.uProbeSize,a.uniforms.uPcss=Le.uPcss,a.uniforms.uFlash=Le.uFlash,a.uniforms.uCoverA=Le.uCoverA,a.uniforms.uCoverB=Le.uCoverB,a.uniforms.uGroundBounce=Le.uGroundBounce,a.uniforms.uSkyWarm=Le.uSkyWarm,e.uniforms)for(const l of Object.keys(e.uniforms))a.uniforms[l]=e.uniforms[l];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${ii}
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
${ri}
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
      #endif`);const n=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"";s=s.replace("#include <lights_fragment_maps>",n?`#define ${n}
`+wn:wn),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Je(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function co(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}function Ie(e,o,t){const[a,s]=e0(e,o);return new V(a,t,s)}const $t=e=>[e.x,e.y,e.z];function kt(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),l=n.clone().cross(Math.abs(n.y)>.9?new V(1,0,0):new V(0,1,0)).normalize(),u=n.clone().cross(l),h=i=>l.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const f=h(i),c=h(i+1);if(r>=6&&a>=.01)for(const[v,p,d]of[[o,a,-1],[t,s,1]]){const x=$t(n.clone().multiplyScalar(d)),b=e.vertex($t(v),x,0,0),w=g=>e.vertex($t(v.clone().addScaledVector(g,p)),x,g.dot(l)*p,g.dot(u)*p);e.tri(b,w(d>0?f:c),w(d>0?c:f))}e.quad($t(o.clone().addScaledVector(f,a)),$t(o.clone().addScaledVector(c,a)),$t(t.clone().addScaledVector(c,s)),$t(t.clone().addScaledVector(f,s)))}}const H0=(e,o,t)=>new V(o*Math.cos(e),t,o*Math.sin(e));function Ka(e,o,t,a){function s(u,h,i){t(u,h,.005,.0015,3);const f=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+h.x*.9,p=c%2===0||o>=.75,d=.06+e()*.085,x=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,g=f+.18*e();p&&a(u.clone().lerp(h,c/10),v,d,x,b,w,g)}if(i&&e()<.34)for(let c=0;c<6;c++)a(h,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,h,i,f,c=0){for(let v=0;v<8;v++){const p=v*2.4+h,d=u.clone().add(H0(p,f*.58,i*(.34+e()*.31)));t(u,d,.017,.006,5);for(let x=0;x<5;x++){const b=p+x*.91-1.82,w=d.clone().add(H0(b,f*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,c)}}}function n(u,h,i,f){t(u,h,.026,.017),t(h,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(h,e()**2),p=v.clone().add(H0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,p,.009,.004,4);for(let d=0;d<4;d++)s(p,p.clone().add(H0(d*1.57,.12+e()*.15,e()*.43-.22)),f)}}function l(u,h,i){t(u,h,.133,.085,9);for(const f of i)t(h,f,.078,.051,9);for(let f=0;f<13;f++){const c=i[f%i.length],v=c.clone().add(H0(f*2.4,.23+e()*.23,.04+e()*.2)),p=v.clone().add(H0(f*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,p,.03,.013);for(let d=0;d<12;d++){const x=p.clone().add(H0(d*2.4,.52,e()*.83-.31));t(p,x,.014,.004,4);for(let b=0;b<6;b++)s(x,x.clone().add(H0(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:l}}const xn=new V(0,1,0),bs=(e,o,t)=>new V(o*Math.cos(e),t,o*Math.sin(e));function ci(e,o){const t=new u0;t.name="W1-planting";let a=Je(3090);const s=new He,r=new He,n=new He;function l(x,b,w,g,S,z,k,M=2){const m=bs(b+Math.PI/2,1,0),A=bs(b,w,S);s.seed=k;const D=m.clone().multiplyScalar(8e-4);let _=[x.clone().sub(D),x,x.clone().add(D)];for(let F=1;F<=M;F++){const L=F/M,R=x.clone().addScaledVector(A,L).addScaledVector(xn,-z*L*L),ee=g*(.035+.965*Math.sin(L*Math.PI)**.64),se=R.clone().addScaledVector(xn,-.24*ee),Y=[se.clone().addScaledVector(m,-ee),R,se.clone().addScaledVector(m,ee)];for(let I=0;I<2;I++)s.quadUV($t(_[I]),$t(Y[I]),$t(Y[I+1]),$t(_[I+1]),[I/2,(F-1)/M],[I/2,L],[(I+1)/2,L],[(I+1)/2,(F-1)/M]);_=Y}}const{climber:u,shrub:h,tree:i}=Ka(()=>a(),o,(x,b,w,g,S)=>{if(kt(r,x,b,Math.max(w,.007),Math.max(g,.0035),S),S===5&&x.y<.69)for(let z=1;z<=6;z++)l(x.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(x,b,w,g,S,z,k)=>{const M=k>.7?.93:x.y>1.55?1.57:1.17;l(x,b,w*M,g*M,S,z*M,k)});for(let x=11.82;x<25.6;x+=.245+a()*.1)h(Ie(x,-1.31,.678),x,.59+.19*a(),.22);a=Je(4094428816);for(const[x,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=Ie(x,-1.76,.67);for(let S=-2;S<=2;S++){const z=g.clone().lerp(Ie(x+S*.38,-1.68,.69+b),.62),k=Ie(x+S*.43,-1.73+a()*.14,.67+b+a()*.37);u(g,z,k,w)}}a=Je(3092);for(let x=-3;x<=3;x++)u(Ie(28.25,-1.76,.68),Ie(28.25+x*.18,-1.8,1.46),Ie(28.25+x*.41,-1.69,1.87+.17*a()),.91);a=Je(3685289768);for(const x of[19.13,23.93,24.33]){const b=Ie(x,-1.4,1.43+a()*.35);kt(r,Ie(x+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)l(b,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Je(687629809);const f=Ie(7.5,-2.03,2.36);kt(n,Ie(7.26,-1.85,1.37),f,.165,.121,9);for(let x=0;x<17;x++){const b=x*2.4,w=f.clone().add(bs(b,.48,.71-x*.056));kt(r,f,w,.026,.015);for(let g=-8;g<=8;g++)l(w,b+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+a()*.31,.33+a()*.29,4)}a=Je(2770714907);for(let x=6.57;x<8.82;x+=.31)h(Ie(x,-1.3,1.38),x,.19,.24,.81);a=Je(724199201);const c=Ie(11.84,-1.65,1.31);kt(n,Ie(11.82,-1.54,.684),c,.14,.109,9);for(let x=0;x<19;x++){const b=x*2.4,w=.63+.15*a(),g=.95-.032*x;let S=c;for(let z=1;z<=20;z++){const k=z/20,M=c.clone().add(bs(b,w*k,g*k-.38*k*k));if(kt(r,S,M,.009,.007,3),z>=3)for(const m of[-1,1])l(M,b+m*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);S=M}}a=Je(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])h(Ie(x,-1.53,.68),x,(x<14?1.51:.91)+.39*a(),.35,x<13?.81:.91);a=Je(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])h(Ie(x,-1.43,.68),x,1.39+a()*.38,.29);a=Je(1925033327);const v=Ie(13.43,2.26,2.57);i(Ie(13.75,2.33,0),v,[Ie(13.04,2.37,3.15),Ie(13.79,2.13,2.96),Ie(13.39,1.76,3.34)]);const p=Qe({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=z0;const d=new Xe(s.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[x,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const g=new Xe(b.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof Xe&&x.geometry.dispose();p.dispose()},t}const Ls=zt(e0(0,0),[22.77,45.73]),xo=(e,o=0)=>B(Ls,e,-o);function Z0(e,o){const[t,a]=ot(Ls,e,o);return[t,-a]}const J0=e=>.85-.04*ds((e-2)/42,0,1),$0=[1.35,2.8],Vo=$0[0]-.38,Ws=e=>{const o=ds((1.56-e)/.56,0,1);return $0[0]-($0[0]-Vo)*o*o},Kn=(e,o)=>xt(e)-.39*ds((o-1)/4.3,0,1);function li(e,o){const[t,a]=Z0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=Qs(e,o);if(s>=Ws(r)&&s<=$0[1]&&r>=1&&r<=5.3)return Kn(s,r);if(s<=0&&Math.abs(r)<=1)return J0(t)}if(a<=1.85||C0(e,o)[0]<=2&&t<2)return J0(t)}}function hi(e,o){const[t,a]=Z0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,l]=C0(e,o);return n<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,r]=Qs(e,o);return s<=.05&&Math.abs(r)<.76||s>Ws(r)+.2&&s<$0[1]-.2&&r>.65&&r<5.05}const j0=.5,lo=A0.steps.end+.65;function fi(e,o){const t=[],a=([R,ee],se)=>[R,se,ee],s=(R,ee,se)=>a(B(e,R,ee),se),r=(R,ee,se)=>a(B(o,R,ee),se),n=A0.steps.width/2,l=A0.steps.risers[0],u=A0.steps.end,h=Io.planter.ring,i=a(h[5],0),f=a(h[4],0),c=a(h[3],0),v=s(l,-n,0),p=s(u,-n,j0),d=s(lo,-n,j0),x=s(lo,n,j0),b=r(ct.end,ct.across[1],j0),w=r(ct.end,1.05,j0),g=[-139.4,j0,99.8],S=[-141.1,0,99.8],z=s(lo+1.6,-n,0),k=(R,ee,se,Y)=>t.push([R,ee,se],[R,se,Y]);k(v,p,g,i),t.push([i,g,f],[f,g,c]),t.push([c,g,w]),k(p,d,S,g),t.push([d,z,S],[S,w,g]);const M=a(R0(qt,-1),xt(qt)),m=34.18,A=a(R0(m,-1),xt(m)),D=a(R0(m,-1.45),0);t.push([S,M,w],[S,D,M],[M,D,A]),k(c,w,b,r(.62,ct.across[1],0));const _=s(u,n,j0),F=s(lo,1.6,0);k(p,_,x,d),k(d,x,s(lo+1.6,n,0),z),k(_,x,F,s(l,n,0)),t.push([x,F,s(lo+1.6,n,0)]);const L=t.map(([R,ee,se])=>{const Y=ee[0]-R[0],I=ee[2]-R[2],j=se[0]-R[0],O=se[2]-R[2],Z=Y*O-I*j,Pe=ee[1]-R[1],Ce=se[1]-R[1],Be=(I*Ce-Pe*O)/Z,lt=(Pe*j-Y*Ce)/Z,bt=Math.hypot(Be,1,lt),Mt=[Be/bt,1/bt,lt/bt];return{a:R,b:ee,c:se,dx:Y,dz:I,ex:j,ez:O,det:Z,normal:Mt}});return{height(R,ee){if(!(R<-146||R>-135||ee<87||ee>102))for(const{a:se,b:Y,c:I,dx:j,dz:O,ex:Z,ez:Pe,det:Ce}of L){const Be=((R-se[0])*Pe-(ee-se[2])*Z)/Ce,lt=((ee-se[2])*j-(R-se[0])*O)/Ce;if(Be>=-1e-8&&lt>=-1e-8&&Be+lt<=1+1e-8)return(1-Be-lt)*se[1]+Be*Y[1]+lt*I[1]}},draw(R){for(const{a:ee,b:se,c:Y,det:I,normal:j}of L){const O=Z=>R.vertex(Z,j,Z[0],Z[2]);R.tri(O(ee),O(I<0?se:Y),O(I<0?Y:se))}}}}const fa=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],ui=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],di=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],pi=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Zn=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],vi=ui;function bn(e){const[o,t,a,s]=sr(e);return(r,n,l=0)=>{if(r<o-l||r>a+l||n<t-l||n>s+l)return!1;if(F0(r,n,e))return!0;if(l>0){for(let u=0,h=e.length-1;u<e.length;h=u++)if($n(r,n,...e[h],...e[u])<l)return!0}return!1}}function Jn(e){const o=e.water,t=Ys.area(o.map(([s,r])=>new _t(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[l,u]=o[(n+1)%o.length],[h,i]=o[(n+2)%o.length];return l===s&&u===r||h===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:bn(a),apron:bn(e.deck)}}const ea=Jn({id:"north",centre:[-176.66,20.09],water:vi,deck:di,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ta=Jn({id:"middle",centre:[-128.57,91.95],water:pi,deck:Zn,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),mi=ea.wet,gi=ta.wet;function Ta(e,o){return ea.apron(e,o)||ta.apron(e,o)}function Qn(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function wi(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=Qn(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let ua;const e1=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function t1(){if(ua)return ua;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=Qn(o);for(const[n,l,u,h]of[[0,-189,8,ea],[1024,-141,80,ta]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-l*t,-u*t),o.lineJoin="round",!n){const i=tn.surfaces.find(f=>f.id==="north-pool-lawn");a(i.outline,"#004000");for(const f of tn.surfaces)if(f.finish==="crazy-paving"){f.outline&&a(f.outline,"#400000");for(const c of f.lines??[]){o.beginPath();for(const[v,p]of c)o.lineTo(v,p);s(f.width,"#400000")}}}wi(o,h),o.restore()}const r=new Xs(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=ls,ua=r,r}const[da,yn]=Ht.gateway.points,es=zt(Ht.lane.from,[Ht.lane.to[0]-Ht.lane.from[0],Ht.lane.to[1]-Ht.lane.from[1]]),is=zt(da,[yn[0]-da[0],yn[1]-da[1]]),o1=-ot(is,es.ox,es.oz)[1]/(is.cx*es.ax+is.cz*es.az),Lt=zt(B(es,o1,0),[is.cx,is.cz]),Rt=zt(w0.foot,[w0.toward[0]-w0.foot[0],w0.toward[1]-w0.foot[1]]),tt=.6,Jt=w0.end,so=w0.risers,{foot:pa,toward:Mn}=A0.steps,vs=zt(pa,[Mn[0]-pa[0],Mn[1]-pa[1]]),g0=zt(cs.axis.origin,cs.axis.along),Za={id:"elena-south",name:"Calle Elena (south)",pts:[cs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},h0=zt(ct.foot,[ct.toward[0]-ct.foot[0],ct.toward[1]-ct.foot[1]]),s1=fi(vs,h0),Ja=15.8,No=[-154.45,99.4],js=B(h0,Ja,0),Et=zt(No,[js[0]-No[0],js[1]-No[1]]),r0=Math.hypot(js[0]-No[0],js[1]-No[1]),a1={id:"eva-west",name:"Calle Eva",pts:[Za.pts[3],ct.foot,B(h0,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},n1={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],No],hw:.85,front:2.3,walk:[0,99],kind:2},x0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Ht.lane.from,Ht.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Za,n1,a1],be=zt(Bt.frame.origin,Bt.frame.along),a0=Bt.frame.length,Ge=Bt.frame.halfWidth,xe=Bt.level.rise,V0=xe+2.65,q0=.087,fs=.94,ko=.94,Uo=Bt.doors.map(e=>{const o=Math.max(e.along,Bt.level.rampLength+ko+.26+e.width/2),t=e.width/2+.26+ko/2;return{...e,along:o,bays:[o-t,o+t]}});function Ca(e,o,t=0){return Math.abs(o)<=Ge+fs-t&&Uo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<ko/2-t))}const ys=Xo.points.map(([e,o])=>ot(be,e,o)),Dt={a0,a1:(ys[0][0]+ys[1][0])/2,hw:Math.abs(ys[0][1]-ys[1][1])/2},xi={a0:-1.6},Nt={a0:Dt.a1,a1:Dt.a1+5,hw:1.7,path:.95},Gt=zt([-170.75,68.45],[.3,.954]),m0=1.15,Zt=7.4,gt=1.45,S0=tt+2.85,Ga=[-176.66,20.09],Ia=[-128.57,91.95],bi=-.16,Oe={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Kt=[{id:"walk-apron",f:be,a0:xi.a0,a1:.02,c0:-Ge,c1:Ge,kind:1,y:0},{id:"walkway",f:be,a0:0,a1:a0,c0:-Ge,c1:Ge,kind:2,y:xe},{id:"walk-court",f:be,a0:Dt.a0,a1:Dt.a1,c0:-Dt.hw,c1:Dt.hw,kind:2,y:xe},{id:"miguel",f:Gt,a0:0,a1:Zt,c0:-gt,c1:gt,kind:2,y:tt},{id:"junction",f:zt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:be,a0:Nt.a0,a1:Nt.a1-.5,c0:-.95,c1:Nt.path,kind:1,y:xe},{id:"miguel-return",f:Et,a0:-.25,a1:r0,c0:-1.27,c1:1.27,kind:2,y:tt}];function yi(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=Bt.level;return o>t[0]?Math.min(1,e/a)*xe:xe*s.filter(r=>e>=r).length/s.length}function Mi(e,o){return e<0?0:e>=ct.end?.5+(tt-.5)*Math.min(1,(e-ct.end)/(Ja-ct.end)):o>=ct.across[0]&&o<=ct.across[1]?.5*ct.risers.filter(t=>e>=t).length/ct.risers.length:.5*e/ct.end}function r1(e,o){const t=ur(e,o);if(t!==void 0)return t;const a=cr(e,o);if(a!==void 0)return a;const s=gr(e,o);if(s!==void 0)return s;const r=li(e,o);if(r!==void 0)return r;const[n,l]=ot(be,e,o);if(n>=0&&n<=a0&&Math.abs(l)<=Ge)return yi(n,l);if(Ca(n,l))return xe+q0;if(n>a0&&n<=Dt.a1&&Math.abs(l)<=Dt.hw||n>Dt.a1&&n<=Nt.a1+.3&&Math.abs(l)<=Nt.hw+.3)return xe;const[u,h]=ot(vs,e,o);if(u>=0&&u<=A0.steps.end&&Math.abs(h)<=A0.steps.width/2)return j0*A0.steps.risers.filter(g=>u>=g).length/A0.steps.count;const i=s1.height(e,o);if(i!==void 0)return i;const[f,c]=ot(Rt,e,o);if(f>0&&Math.abs(c)<2.2)return f>=Jt?tt:c>=w0.across[0]?tt*so.filter(g=>f>=g).length/so.length:tt*f/Jt;const[v,p]=ot(h0,e,o);if(v>=0&&v<Ja+1.1&&Math.abs(p)<1.1)return Mi(v,p);const[d,x]=ot(Et,e,o);if(d>-.5&&d<=r0&&Math.abs(x)<1.4)return tt;const[b,w]=ot(Gt,e,o);return b>-1&&b<Zt+1&&Math.abs(w)<2||ao(n1,e,o).d<2?tt:0}function ao(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],l=e.pts[r+1],u=l[0]-n[0],h=l[1]-n[1],i=Math.hypot(u,h);let f=((o-n[0])*u+(t-n[1])*h)/(i*i);f=Math.max(0,Math.min(1,f));const c=n[0]+u*f,v=n[1]+h*f,p=Math.hypot(o-c,t-v);p<a.d&&(a={d:p,s:s+f*i,side:Math.sign(u*(t-n[1])-h*(o-n[0]))}),s+=i}return a}function s0(e,o,t,a=0){const[s,r]=ot(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function At(e,o,t,a,s){return[B(e,o,a),B(e,t,a),B(e,t,s),B(e,o,s)]}function Si(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],l=r[1]-s[1],u=Math.hypot(n,l),h=n/u,i=l/u,f=-i*o,c=h*o,v=.02;if(t.push([[s[0]-h*v+f,s[1]-i*v+c],[r[0]+h*v+f,r[1]+i*v+c],[r[0]+h*v-f,r[1]+i*v-c],[s[0]-h*v-f,s[1]-i*v-c]]),a>0){const p=[];for(let d=0;d<16;d++){const x=d/16*Math.PI*2;p.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(p)}}return t}function b0(e,o,t,a){const s=o.map(([r,n,l])=>[r,a??n-t,l]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function Fs(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let f=1;f<=t;f++){const c=o[f-1],v=o[f];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(c[p],c[d],v[d],v[p])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[l,u,h,i]=o[t];e.quad(l,u,h,i)}function Sn(e,o){Fs(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function qa(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((f,c)=>{const v=f[0],p=f.at(-1);p&&v[0]===p[0]&&v[1]===p[1]&&(f=f.slice(0,-1));const d=Is(f);if(!d)throw Error("Empty wall contour");return d>0==(c===0)?f:[...f].reverse()}),l=([f,c],v)=>{const[p,d]=B(o,f,v);return[p,c,d]},u=n.map(f=>f.map(([c,v])=>new _t(c,v))),h=Ys.triangulateShape(u[0],u.slice(1)),i=n.flat();for(const f of[-1,1]){const c=e.vertexCount,v=[o.cx*f,0,o.cz*f];for(const p of i)e.vertex(l(p,f<0?t:a),v,...p);for(const[p,d,x]of h)f>0?e.tri(c+p,c+d,c+x):e.tri(c+p,c+x,c+d)}for(const f of n)f.forEach((c,v)=>{const p=f[(v+1)%f.length];e.quad(l(c,t),l(p,t),l(p,a),l(c,a))})}const ki=()=>Qe({key:"eva-mat",surface:`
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
}`}),zi=()=>Qe({key:"eva-cover",surface:`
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
}`});function i1(e,o,t){const a=Je(2708),s=e(Qe({key:"eva-leaf",params:{side:z0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new V(0,1,0),l=m=>m.toArray();function u(m,A,D,_=D*.65){_=Math.max(_,.0035);const F=A.clone().sub(m).normalize(),L=F.clone().cross(Math.abs(F.y)>.96?new V(1,0,0):n).normalize(),R=F.clone().cross(L),ee=D>.036?8:3;let se=m.clone().addScaledVector(L,D),Y=A.clone().addScaledVector(L,_);for(let I=1;I<=ee;I++){const j=Math.PI*2*I/ee,O=L.clone().multiplyScalar(Math.cos(j)).addScaledVector(R,Math.sin(j)),Z=m.clone().addScaledVector(O,D),Pe=A.clone().addScaledVector(O,_);r.quad(l(se),l(Z),l(Pe),l(Y)),D>.024&&(r.quad(l(m),l(Z),l(Z),l(se)),r.quad(l(A),l(Y),l(Y),l(Pe))),se=Z,Y=Pe}}function h(m,A,D,_,F,L=0,R=a,ee=1){if(D<.001)return;const se=Math.cos(A),Y=Math.sin(A),I=m.clone().add(new V(se*D,_,Y*D*ee)),j=m.clone().lerp(I,.49);j.y+=D*.21,s.seed=L+R();for(const O of[-1,1]){const Z=j.clone().add(new V(Y*F*O,-F*.38,-se*F*O*ee)),Pe=m.clone().lerp(I,.81).add(new V(Y*F*O*.66,D*.08,-se*F*O*ee*.66));s.quadUV(l(m),l(Z),l(Pe),l(I),[.5,0],[.5+O*.5,.48],[.5+O*.33,.81],[.5,1])}}function i(m,A,D,_=0,F=1){const L=a()*6;for(let R=0;R<D;R++){const ee=A*(.51+.6*a());h(m,L+R*2.4,ee,ee*(a()*1.9-.96),ee*(_?.43:.24),_,a,F)}}function f(m,A,D,_,F=0){const L=r.idx.length,R=s.idx.length;for(let ee=0;ee<_*(.55+t*.45);ee++){const se=ee*2.4,Y=D*Math.sqrt(a()),I=m.clone().add(new V(Math.cos(se)*Y,A*(.5+a()*.51),Math.sin(se)*Y));u(m,I,.009,.003);for(let j=1;j<=3;j++)i(m.clone().lerp(I,j/3),.089+D*.13,6);F&&a()<.23&&i(I,.048,7,F)}m.x>Vo-D-.12&&m.x<$0[1]+D+.12&&m.z>1&&(r.idx.length=L,s.idx.length=R)}for(const[m,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=m;D<A;D+=.14)f(new V(D,xt(D)+.05,1.31),.35+a()*.059,.137,9);for(let D=m+.51;D<A;D+=1.26+a()*.75)f(new V(D,xt(D)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[m,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=m;D<A;D+=.26)f(new V(D,m>32?.66:xt(m)+.26,m>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(m,A,D,_,F){const L=m.clone().add(new V(Math.cos(A)*D,D*(.31+a()),Math.sin(A)*D));if(m.x<22?(_===3&&(L.y+=.76*D),L.z=Math.max(-1.24,Math.min(L.y<2.98?-.99:.72,L.z))):L.z=Math.max(-3.19,Math.min(-2.28,L.z)),F>.035){const R=m.clone().lerp(L,.43);R.y-=.09*D,R.x+=.11*D*Math.sin(A),u(m,R,F,F*.83),u(R,L,F*.83,F*.64)}else u(m,L,F,F*.64);if(_)for(let R=0;R<3;R++)c(L,A+R*2.1+a(),D*.66,_-1,F*.56);else{const R=m.x<22?.315:.263;for(let ee=0;ee<4;ee++)i(m.clone().lerp(L,.25*(ee+1)),R,9)}}const v=new V(31.47,.82,-3.05),p=e(o.pot);for(let m=0;m<20;m++){const A=(D,_,F)=>[v.x+Math.cos(D*Math.PI/10)*_,F,v.z+Math.sin(D*Math.PI/10)*_];p.quad(A(m,.18,.82),A(m,.265,1.24),A(m+1,.265,1.24),A(m+1,.18,.82)),p.quad(A(m,.27,1.19),A(m,.27,1.26),A(m+1,.27,1.26),A(m+1,.27,1.19)),e(o.soil).quad(A(m,0,1.24),A(m+1,.27,1.24),A(m+1,.27,1.24),A(m,.27,1.24))}const d=new V(31.31,2.14,-2.91);u(v,d,.042);for(let m=0;m<8;m++)c(d,m*2.4,.23+.03*m,1,.018);f(new V(31.47,1.21,-3.05),.32,.21,14);const x=new V(17.34,.87,-1.31),b=new V(17.04,2.73,-1.03),w=new V(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let m=0;m<12;m++){let A=function(D,_){const[F,L]=g[D],R=_*Math.PI/6;return l(F.clone().add(new V(Math.cos(R)*L,0,Math.sin(R)*L)))};for(let D=1;D<g.length;D++)r.quad(A(D-1,m),A(D,m),A(D,m+1),A(D-1,m+1));r.quad(l(b),A(4,m+1),A(4,m+1),A(4,m))}for(const m of[-1,1]){const A=w.clone().lerp(b,m<0?.39:.68),D=A.clone().add(new V(m*.24,.32,.055)),_=D.clone().add(new V(m*.46,.43,.19));u(A,D,.069,.054),u(D,_,.057,.039),c(_,m<0?2.7:.31,.58,2,.039)}for(let m=0;m<12;m++)c(b,m*2.4,.32+a()*.2,2,.028);for(let m=0;m<6;m++)c(b,m*1.04,.73+a()*.36,3,.081);for(let m=0;m<5;m++){const A=new V(8.97+a()*.77,.83,-2.98+a()*.5),D=A.clone().add(new V(a()*.48-.24,1.1+a(),a()*.54-.27));u(A,D,.094,.063);for(let _=0;_<9;_++){const F=.5+m*.82+_*Math.PI+.24*a(),L=D.clone().add(new V(Math.cos(F)*a()*.83,.32+a()*.76,Math.sin(F)*a()*.87));u(D,L,.03,.015);const R=.29+a()*.73,ee=.53+a()*.91,se=.213+a()*.14;s.seed=.18+a()*.77;const Y=Math.cos(F),I=Math.sin(F);for(const j of[-1,1]){let O=L,Z=L.clone().add(new V(I*.005*j,0,-Y*.005*j));for(let Pe=1;Pe<=9;Pe++){const Ce=Pe/9,Be=se*Math.pow(Math.sin(Math.PI*Ce),.56),lt=.24*Math.sin(Ce*Math.PI),bt=L.clone().add(new V(Y*R*Ce,ee*Ce+lt,I*R*Ce)),Mt=bt.clone().add(new V(I*Be*j,-Be*(.35+.27*Math.sin(Ce*11+m)),-Y*Be*j)),pt=(Pe-1)/9;if(Pe===1||Pe===9||(_+3*m+Pe*2+j)%13!==0)s.quadUV(l(O),l(bt),l(Mt),l(Z),[.5,pt],[.5,Ce],[.5+.5*j,Ce],[.5+.5*j,pt]);else{const ht=Z.clone().lerp(Mt,.8);s.quadUV(l(O),l(bt),l(ht),l(Z),[.5,pt],[.5,Ce],[.5+.5*j,Ce],[.5+.5*j,pt])}O=bt,Z=Mt}}}}const S=Je(2706);function z(m){let A=m;const D=3+Math.floor(S()*5);for(let _=0;_<D;_++){const F=A.clone().add(new V(S()*.13-.065,-.108,-.027));u(A,F,.008,.006);for(let L=0;L<6;L++){const R=.086+S()*.105;h(F,L*2.4+_,R,R*(S()-.72),R*.32,0,S)}A=F}}function k(m,A,D,_,F=1){const L=(ee,se,Y,I=0)=>i(ee,se,Y,I,F),R=m.clone().lerp(A,.68);m.x>33&&R.set(34.25,2.98,-2.12),R.x-=.16,u(m,R,.032),u(R,A,.024);for(let ee=0;ee<6;ee++){const se=.28+.12*ee,Y=m.clone().lerp(R,se),I=ee%2?1:-1,j=Y.clone().add(new V((.09+a()*.21)*I,.21+a()*.19,(m.z>0?-.06:.06)*F));for(let O=1;O<=3;O++){const Z=Y.clone().lerp(j,O/4),Pe=Z.clone().add(new V(I*(.06+.17*a()),a()*.29-.095,(m.z>0?-1:1)*.085*F));u(Z,Pe,.005,.002),L(Pe,.165,6),_&&ee>2&&a()<.42&&L(Pe,.065,6,_)}u(Y,j,.009),L(j,.177,9),L(Y,.126,6)}for(const ee of[-1,1]){let se=A;for(let Y=1;Y<=12;Y++){const I=A.clone().addScaledVector(D,Y*ee/12);I.y+=.13*Math.sin(Y*.75)+.16*Math.sin(Y*.49+m.x)-.095*a(),u(se,I,.014),I.z>3&&I.x>7.45&&I.x<14.2&&Y%2===0&&z(I);for(let j=0;j<6;j++){const O=I.clone().add(new V(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*F));u(I,O,.004),L(O,.194,8),L(I.clone().lerp(O,.49),.154,5),_&&a()<.71&&L(O,.099,9,_)}se=I}}}for(const[m,A,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new V(m,xt(m),A),new V(m,xt(m)+2.06,A-.04),new V(m===16.63?1.34:m===22?1.02:1.81,0,0),D);k(new V(27.6,.94,.94),new V(27.6,2.78,.935),new V(.78,0,0),1,.165),k(new V(28.87,.86,-1.22),new V(28.68,3.68,-1.19),new V(1.49,0,0),1),k(new V(33.73,.66,-2.05),new V(34.33,3.38,-.89),new V(0,0,1.32),1),k(new V(11.27,.77,-5.43),new V(11.24,2.67,-4.58),new V(0,0,1.68),1),k(new V(24.05,.63,1.69),new V(24.09,2.74,2.16),new V(0,0,.94),1);for(let m=32.2;m<34.1;m+=.13){const A=new V(m,.68,-2.03);for(let D=0;D<13;D++)h(A,D*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let m=16.58;m<20.63;m+=.3){const A=new V(m,xt(16.3)+.295,-1.13);for(let D=0;D<9;D++)h(A,D*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const m of[18.52,20.86]){const A=new V(m,.65,4.1);u(A,A.clone().addScaledVector(n,2.54),.048);for(let D=0;D<10;D++)f(A.clone().addScaledVector(n,.236*D),.36,D>7?.12:.23,13)}const M=new V(17.86,3.17,3.82);u(new V(18,.65,3.82),M,.103,.082);for(let m=0;m<14;m++){const A=m*2.4,D=Math.cos(A),_=Math.sin(A);let F=M;for(let L=1;L<=17;L++){const R=L/17,ee=M.clone().add(new V(D*R*1.43,2.37*R-(1.1+m*.128)*R*R,_*R*1.43));u(F,ee,.013*(1-R*.8));for(const se of[-1,1])h(ee,A+se*1.24,.38*Math.sin(Math.PI*R)+.04,-.215*R,.032);F=ee}}for(const m of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])f(new V(m,xt(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const m of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)f(new V(m,xt(m)+.05,1.47+A*.125),.25+a()*.13,.092,7)}const Pi=`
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
`,[Ai,Ms]=jo,Ei=`
  vec2 offsetMP=wp.xz-vec2(${me(K0.ox)},${me(K0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${me(K0.ax)},${me(K0.az)})),
               dot(offsetMP,vec2(${me(K0.cx)},${me(K0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${me(Lo.paving.along[0])} && mp.x<${me(jo[0].a)} &&
       mp.y>=${me(Lo.paving.across[0])} && mp.y<=${me(Lo.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${jo.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${me(e)} && mp.x<${me(o)}) bounds=mix(vec2(${me(t)},${me(s)}),vec2(${me(a)},${me(r)}),(mp.x-${me(e)})/${me(o-e)});`).join("")}
    bool apron=mp.x>=${me(la.along[0])} && mp.x<${me(la.along[1])} && mp.y<${me(la.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${me(Aa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${me(Ms.a)} && mp.x<${me(Ms.b)})
        right=mix(${me(Ai.s)},right,smoothstep(${me(Ms.a)},${me(Ms.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${me(Aa.columns)}*pitch/(right-bounds.x),mp.x-${me(jo[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Di=new Qt(be.ox,be.oz,be.ax,be.az),c1=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function kn(e=new Te(1,1,1),o="stucco"){return Qe({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Di},uStains:Le.uStains},surface:c1+`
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
}`})}function Ti(){const{risers:e,stepAcross:o}=Bt.level;return Qe({key:"painted",surface:c1+`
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

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${me(be.ax)},${me(be.az)});
  vec2 rel = wp.xz - vec2(${me(be.ox)},${me(be.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${me(e[1]-e[0])};
  float rise = ${me(xe/e.length)};
  float indexStep = floor((along - ${me(e[0])}) / pitch + .5);
  float lip = along - (${me(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${me(e.length)}
      && across > ${me(o[0])} && across < ${me(o[1])}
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
  return s;
}`})}const l1=`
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
`;function Ci(e){return Qe({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:t1()}},surface:l1+Bn+rr+`
uniform vec4 uLaneA[${Tt.segments}]; uniform vec4 uLaneB[${Tt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Tt.rectangles}]; uniform vec4 uRectB[${Tt.rectangles}]; uniform vec4 uRectC[${Tt.rectangles}];
uniform vec4 uMatA[${Tt.mats}];
${e1}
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
  for (int i = 0; i < ${Tt.segments}; i++) {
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
  for (int i = 0; i < ${Tt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${me(be.ox)},${me(be.oz)})) < 0.01;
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
    kind=eva.x<${me(ut.ramp.end)} && eva.y>=${me(ut.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${me(ut.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${me(n0.miguelInset)};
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
    float pitch = upperEva ? ${me(ut.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${me(n0.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${me(n0.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Tt.mats}; i++) {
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
  ${Pi}
  ${Ei}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Gi(e="terracotta"){return Qe({key:e,surface:l1+`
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
}`})}function Ii(){return Qe({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function qi(){return Qe({key:"roof",surface:`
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
}`})}function Ss(e=new Te(.28,.14,.07),o="timber"){return Qe({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${me(xe+q0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ra(e,o){return Qe({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Ri(){return Qe({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function _i(){const e=Qe({key:"awning",surface:`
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
}`});return e.side=z0,e}function va(e="leaves",o=.55){const t=Qe({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=z0,t}function Ns(e=new Te(.2,.15,.11),o="bark"){return Qe({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Li(){return Qe({key:"pot",surface:`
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
}`})}function Vs(e=null,o=new Te(.78,.78,.74),t="ceramic"){return Qe({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Wi(){return Qe({key:"coping",surface:`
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
}`})}function ji(){return Qe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Fi(){return Qe({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ni(){return Qe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Vi({centre:e,depths:o,steps:t}){return Qe({key:"water",uniforms:{uBasin:{value:new Qt(...e,...o)},uFlight:{value:t?new Qt(...t.start,...t.forward):new Qt},uBend:{value:new V(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Ui(){return Qe({key:"pooltile",physical:!0,surface:`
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
}`})}function zn(e=6){return Qe({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function $i(){const e=Qe({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=z0,e}function Ao(e,o){return Qe({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Bi(){return Qe({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${me(be.ox)},${me(be.oz)});
  vec2 axis = vec2(${me(be.ax)},${me(be.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${me(Uo.find(e=>e.side>0).bays[1])}
                          : ${me(Uo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${me(Ge+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${me(xe+q0+.019)}) < .002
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
}`})}function Hi(){return Qe({key:"soilmound",surface:`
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
}`})}function Oi(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Fs(o(a),Array.from({length:25},(i,f)=>{const c=-5.22+f*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const f=-5.074+i*.079;t(r,11.51,11.55,f,f+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let f=0;f<24;f++)t(r,11.592,11.633,i-.48,i+.48,4.11+f*.066,4.161+f*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,f,c,v,p,d,x){const b=i-c/2,w=i+c/2,g=(k,M,m,A,D,_,F)=>t(k,M,m,f+(d>0?A:-D),f+(d>0?D:-A),v+_,v+F),S=x==="gate";S||g(e.glass,b,w,0,.035,0,p);for(const k of[b-.06,w])g(a,k,k+.06,-.012,S?.11:.122,-.04,p+.065);if(g(a,b-.09,w+.09,0,.11,p,p+.085),g(e.terracotta,b-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let k=b;k<=w;k+=.106)g(s,k,k+.016,.118,.134,0,p);for(const k of[0,.19,p*.53,p-.18,p-.025])g(s,b,w,.104,.126,k,k+.024);for(const k of[b,w-.032])g(s,k,k+.032,.035,.14,0,p);g(r,i-.024,i+.024,.034,.06,0,p);return}const z=Math.ceil(c/.088);for(let k=0;k<z;k++){const M=b+k*c/z;g(k%5===1?e.timberBench:r,M,M+c/z-.003,.034,.063,.01,p)}for(const k of[b,i-.024,w-.048])g(r,k,k+.048,.06,.081,0,p);if(S){for(const k of[.01,p-.13])g(r,b,w,.064,.085,k,k+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let k=.07;k<p-.06;k+=.06)g(r,b+.04,w-.04,.061,.09,k,k+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,f,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,f,c,1.58,1.55,1,"grille");for(const[i,f,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,f,c,4.19,1.56,1,"shutter");for(const[i,f]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,f,1.38,4.05,1.63,-1,"shutter");for(const[i,f,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,f,c-.22,c+.108,6.18,6.36),t(a,i,f,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const f=i<31;t(a,f?i-.03:32,f?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,f?i:32,f?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}Fs(o(a),Array.from({length:43},(i,f)=>{const c=Math.cos(Math.PI*(1-f/42)),v=30.845+1.155*c,p=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,p,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,p,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,f]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,f,.947,1.08,.41,.91),t(a,i,f,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const f of[-1.44,-1.226])t(s,i,i+.02,f,f+.02,2.58,2.89);const l=Ra(new Te(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const u=zi();u.name="cast-lid";const h=o(u);for(let i=0;i<48;i++){let f=function(p,d){const x=29.99+Math.cos(p)*.192;return[x,xt(x)+d,-.63+Math.sin(p)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const p of[1,-1]){const d=p>0?.004:-.01,x=[0,p,0],b=h.vertex([29.99,xt(29.99)+d,-.63],x,0,0),w=g=>h.vertex(f(g,d),x,.192*Math.cos(g),.192*Math.sin(g));h.tri(b,w(p>0?v:c),w(p>0?c:v))}h.quad(f(c,-.01),f(c,.004),f(v,.004),f(v,-.01))}for(const[i,f,c]of[[0,9.79,-1.06],[0,Vo,1.06],[$0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<f;v+=.54){const p=Math.min(f,v+.54);t(a,v,p,c-.06,c+.06,.21,xt(v)+.114),t(a,v,p,c-.049,c+.049,xt(v)+.112,xt(v)+.124)}for(const i of[.45,26.08]){const f=xt(i);for(let c=0;c<57;c++)t(l,i-.055,i+.055,-1+c*.035,-.982+c*.035,f-.004,f+.007);for(const c of[i-.066,i+.055])t(l,c,c+.011,-1,1,f-.008,f+.008)}for(const[i,f,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=xt(i)+(i<4?.075:.007);t(l,i-c/2,i+c/2,f-c*.42,f+c*.42,v-.03,v),t(l,i-c*.46,i+c*.46,f-c*.38,f+c*.38,v,v+.004);for(let p=-5;p<=5;p++){const d=i+p*c*.075;t(l,d-.004,d+.004,f-c*.34,f+c*.34,v+.004,v+.006)}}for(const[i,f]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=xt(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,f-.065,f+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,f-.11,f+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,f-.133,f+.133,c+v+.04,c+v+.086),v>1){for(let p=0;p<9;p++){const d=.18-.017*p;t(s,i-d,i+d,f-d,f+d,c+v+.086+p*.02,c+v+.106+p*.02)}t(e.steel,i-.16,i+.16,f-.02,f+.086,c+2.28,c+2.39)}}}const h1=()=>Qe({key:"eva-pressed-clay",surface:nr+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${me(ut.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${me(ut.face.porch)};
  bool tread=face==${me(ut.face.tread)};
  float approach=smoothstep(${me(ut.blendStart)},${me(ut.end)},uv.x);
  float pitch=(porch||tread)?${me(ut.porch.pitch)}:${me(ut.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${me(ut.porch.halfJoint)}:mix(${me(ut.clay.halfJoint)},${me(ut.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${me(ut.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),f1=()=>Qe({key:"eva-lime",surface:`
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
}`}),u1=()=>Qe({key:"eva-earth",surface:`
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
}`});function Yi(e,o=1,t=!0){const a=new u0;a.name="W2",a.position.set(Wt.ox,0,Wt.oz),a.rotation.y=Math.atan2(-Wt.az,Wt.ax);const s=h1(),r=f1(),n=u1(),l=new Map;function u(M){return l.has(M)||l.set(M,new He),l.get(M)}function h(M,m,A,D,_,F,L){u(M).box(m,F,D,A,L,_)}function i(M,m,A,D,_,F=0,L=!1){const R=[m,...Jo.filter(se=>se>m&&se<A),A];function ee(se,Y){return[se,xt(se)+F,Y+(L?i0(se):0)]}for(let se=1;se<R.length;se++){const Y=R[se-1],I=R[se];u(M).quadUV(ee(Y,D),ee(Y,_),ee(I,_),ee(I,D),[Y,D],[Y,_],[I,_],[I,D])}}let f=0;for(const M of ut.drains)i(s,f,M-ut.drainHalfWidth,-1,1),i(e.ironBlack,M-ut.drainHalfWidth,M+ut.drainHalfWidth,-1,1),f=M+ut.drainHalfWidth;i(s,f,qt,-1,1,0,!0);const c=M=>{const[m,A]=ot(Wt,...B(h0,ut.ramp.end,-M));return[m,.5,A]};u(s).quadUV([qt,xt(qt),i0(qt)-1],[qt,xt(qt),i0(qt)+1],c(1.05),c(-1.05),[qt,-1],[qt,1],[qt+ut.gate-ut.ramp.end,1.05],[qt+ut.gate-ut.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[M,m,A]of[[0,Vo,3.6],[$0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,M,m,1,A,.06);for(const[M,m,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,M,m,1,A);for(const D of[M-.11,m])h(r,D,D+.11,1.1,A,.25,xt(D)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),h(r,9.79,9.9,-6,-1,.26,xt(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),h(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),h(r,24.32,28.55,1.21,3.24,.3,.67);function v(M,m,A,D,_=2){h(r,M,m,A,D,0,xt((M+m)/2)+_)}v(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])v(M,M+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),h(e.timber,6.025,6.975,3.58,3.67,.73,2.69),h(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),h(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),h(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),h(r,11.92,12.94,-3.52,-1.8,2.91,6.45),h(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),h(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,m]of[[16.3,20.78],[23.61,29.54]]){h(e.painted,M,m,-1.5,-1,0,xt(M)+.29);const D=xt(M)+.29;h(n,M+.066,m-.066,-1.5+.01,-1.078,D,D+.022),h(r,M,m,-1.078,-.992,D,D+.067);for(const _ of[M,m-.066])h(r,_,_+.066,-1.5,-1.078,D,D+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),h(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(M,m,A,D,_,F,L=ut.face.tread){const R=u(e.terracotta),ee=[[M,F,A],[M,F,D],[m,F,D],[m,F,A]],se=ee.map(([I,,j])=>[I,_,j]);R.quad(se[3],se[2],se[1],se[0]);for(let I=0;I<4;I++){const j=(I+1)%4;R.quad(se[I],se[j],ee[j],ee[I])}const Y=u(s);Y.seed=L,Y.quadUV([M,F,A],[M,F,D],[m,F,D],[m,F,A],[M,A],[M,D],[m,D],[m,A]),Y.seed=ut.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,ut.face.porch),h(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),h(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const d=(M,m)=>[M,xt(M)+m,i0(M)-1],x=(M,m)=>[[30.82,m,-1.8],d(30.82,M),d(32,M),[32,m,-1.8]];b0(u(e.painted),x(0,.805),0,.32);const b=ki();b.name="porch-mat",b0(u(b),x(.015,.82),.015);for(const[M,m,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const D=(F,L)=>[F,xt(F),L],_=F=>i0(F)-1;u(s).quadUV(D(M,A),D(M,_(M)),D(m,_(m)),D(m,A),[M,A-i0(M)],[M,-1],[m,-1],[m,A-i0(m)])}function w(M,m,A,D,_,F){const L=(R,ee)=>[R,xt(R)+_,ee];b0(u(F),[L(M,D),L(M,i0(M)-1-A),L(m,i0(m)-1-A),L(m,D)],0,.25)}const g=34.18,S=(M,m)=>[M,xt(M)+.19,m];w(32.08,g-.08,0,-2.27,.17,r),b0(u(n),[S(32.08,-2.27),S(32.08,i0(32.08)-1.081),S(g-.08,i0(g-.08)-1.081),S(g-.08,-2.27)],.02);for(const M of[32,g-.08])w(M,M+.08,0,-2.27,.24,r);const z=(M,m)=>[M,xt(M)+.24,i0(M)-1-m];b0(u(r),[z(32.08,.081),z(32.08,0),z(g-.08,0),z(g-.08,.081)],.07),w(g,qt,0,-1.96,.17,r),v(34.18,qt,-2.32,-1.91,2.27);const k=qt-32.94;u(r).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),i(s,29.5,qt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),h(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Fs(u(e.painted),Array.from({length:31},(M,m)=>{const A=24.82+m*.047,D=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,D,.98],[A,D,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])h(r,M,M+.11,.986,1.31,.32,2.69);for(const[M,m]of[[24.24,24.9],[26.13,28.42]])h(r,M,m,1.006,1.262,2.61,2.716);h(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),h(r,28.65,29.84,1.04,3.42,3.01,6.26),h(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),h(e.painted,28.65,29.84,.93,1.96,.45,.71),h(e.painted,28.65,29.84,1.22,1.96,.71,.87),h(r,28.42,28.65,1.04,3.43,.42,6.26),h(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),h(r,32.04,32.94,.46,3.42,2.7,6.26),h(e.terracotta,32.04,32.94,.43,.66,.4,.57),h(r,31.91,32.04,.46,1.02,.31,6.26),h(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),Oi(e,u,h),t&&i1(u,e,o);for(const[M,m]of l){const A=new Xe(m.build(),M);A.name=M===s?"W2-clay":M===r?"W2-lime":M===n?"W2-earth":"W2-"+(Object.keys(e).find(D=>e[D]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,a.add(A)}return a}function Xi(e,o){const t=new u0;t.name="W2-planting",t.position.set(Wt.ox,0,Wt.oz),t.rotation.y=Math.atan2(-Wt.az,Wt.ax);const a=new Map;i1(n=>(a.has(n)||a.set(n,new He),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,l])=>{const u=new Xe(l.build(),n);return u.name="W2-"+(Object.keys(e).find(h=>e[h]===n)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function ma(e,o,t,a,s,r=s*.86){const[n,l]=B(o,t,a);return{id:e,x:n,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:ks,across:zs}=Bt.pebbleMat,d1={id:"B0",lanes:x0,rectangles:Kt,mats:[ma("walkway",be,(ks[0]+ks[1])/2,(zs[0]+zs[1])/2,(ks[1]-ks[0])/2,(zs[1]-zs[0])/2),ma("inner",Et,4.85,0,.76),ma("miguel",Gt,4.9,0,.8)]};function ga(e){return{value:new Qt(e.ox,e.oz,e.ax,e.az)}}function Ki(e){const o=Hr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:ga(h0),uSouth:ga(g0),uGateway:ga(Lt),uDeck:{value:new Qt(Oe.x0,Oe.x1,Oe.z0,Oe.z1)}}}function vo(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function p1(e){return vo(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const Y0={cervantes:Oa(0),west:e0(2,0),eva:R0(0),east:R0(qt),south:N0(0,0),alberto:e0(Ro,0)},bo=[{id:"B0",bounds:Qo,joins:["cervantes","east","south","alberto"],surface:d1},{id:"E1",bounds:vo([Y0.alberto,e0(Js,0)],6),joins:["alberto"]},{id:"W1",bounds:vo([Y0.west,Y0.cervantes,e0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:vo([xo(-2,-2),xo(-2,10.5),xo(53,-2),xo(53,10.5),Y0.west,Y0.eva],3),joins:["west","eva"]},{id:"W2",bounds:vo([Y0.eva,Y0.east],4),joins:["eva","east"]},{id:"MP2",bounds:vo(jo.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[N0(e,t),N0(e,s),N0(o,a),N0(o,r)]),4),joins:["south"]}],ts=p1(bo.map(e=>e.bounds)),Zi={x0:-245,x1:-75,z0:-35,z1:135},v1=p1([Zi,Sr,vo([[ts.x0,ts.z0],[ts.x1,ts.z1]],12)]),Ji=bo.flatMap(e=>e.surface?[e.surface]:[]);function Qi(e,o,t){const a=[{id:"W1",build:()=>ci(o,t)},{id:"W2",build:()=>Xi(o,t)}],s=new Set(bo.map(n=>n.id));if(s.size!==bo.length)throw Error("Duplicate section ID");for(const[n,[l,u]]of Object.entries(Y0)){const h=bo.filter(i=>i.joins.includes(n));if(h.length!==2||h.some(({bounds:i})=>l<i.x0||l>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:l})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const u=bo.find(c=>c.id===n).bounds;let h;function i(){h==null||h.userData.dispose(),h=void 0}function f(c,v,p){const d=Math.hypot(Math.max(0,u.x0-c,c-u.x1),Math.max(0,u.z0-v,v-u.z1));if(!h&&d<=26)h=l(),e.add(h),h.updateWorldMatrix(!0,!0);else if(h&&d>(p?26:32))i();else return!1;return!0}return{update:f,release:i}});return{update(n,l,u=!1){let h=!1;for(const i of r)i.update(n,l,u)&&(h=!0);return h},dispose(){for(const n of r)n.release()}}}function ec(){const e=sn.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;sn.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function tc(e,o,t,a){const s=a??ts,r=a??v1,n=new V((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const l=n.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(l),u.lookAt(n),u.updateMatrixWorld(!0);const h=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=a?[a]:bo.map(A=>A.bounds);let f=1/0,c=-1/0,v=1/0,p=-1/0;const d=new V;for(const A of i)for(const D of[A.x0-3,A.x1+3])for(const _ of[A.z0-3,A.z1+3])for(const F of[a?-4:-.5,8])d.set(D,F,_).applyMatrix4(h),f=Math.min(f,d.x),c=Math.max(c,d.x),v=Math.min(v,d.y),p=Math.max(p,d.y);let x=1/0,b=-1/0;for(const A of[r.x0,r.x1])for(const D of[r.z0,r.z1])for(const _ of[a?-4:-1,14])d.set(A,_,D).applyMatrix4(h),x=Math.min(x,-d.z),b=Math.max(b,-d.z);u.left=f,u.right=c,u.bottom=v,u.top=p,u.near=Math.max(.5,x-5),u.far=b+5,u.updateProjectionMatrix();const w=c-f,g=p-v,S=t/Math.max(w,g),z=Math.min(t,Math.max(256,Math.ceil(w*S/64)*64)),k=Math.min(t,Math.max(256,Math.ceil(g*S/64)*64));e.shadow.mapSize.set(z,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const M=u.far-u.near,m=Math.max(w,g)/t;return e.shadow.bias=-.05/M,e.shadow.normalBias=m*2.6,e.shadow.radius=1,Le.uPcss.value.set(M,m,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:m}}const Pn="villacana-pilot-settings-v2";class An{constructor(o={}){ie(this,"value");ie(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Pn)??"{}")}catch{}this.value={...dn,...t,...o},this.value.quality in wo||(this.value.quality=dn.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Pn,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function oc(){const{scene:e}=await new P1().loadAsync(U1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(eo.x,eo.soil-.012,eo.z),e.rotation.y=eo.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Xe))return;const t=o.material,a=t.name==="banana-leaf";o.material=Qe({key:t.name,params:{side:z0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}const os=29.04,Mo=zt(Ht.lane.to,[Ht.lane.to[0]-Ht.lane.from[0],Ht.lane.to[1]-Ht.lane.from[1]]),m1=.0101,P0=.742,sc=(e,o)=>B(Mo,-e+m1*o,o);function ac(e,o){if(Math.abs(e-Mo.ox)>2.1||Math.abs(o-Mo.oz)>2.1)return!1;const[t,a]=ot(Mo,e,o),s=-t+m1*a;return Math.abs(a)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(a)>.705}function nc(e){const o=(t,a,s,r)=>{const n=r.map(([l,u])=>sc(l,a*u));a<0&&n.reverse(),t.horizontal(n,s);for(let l=0;l<n.length;l++){const[u,h]=n[l],[i,f]=n[(l+1)%n.length];t.quad([u,-.012,h],[i,-.012,f],[i,s,f],[u,s,h])}};for(const t of[1,-1]){const a=t>0,s=a?5.91:1.67,r=a?7.34:1.81,n=P0,l=.886,u=l-.006;o(e.painted,t,a?.5:.208,[[n,n],[s,n],[s,l],[l,l],[l,r],[n,r]]),a?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,r],[u,r]]):o(e.coir,t,.138,[[u,u],[s,u],[s,r],[u,r]])}}function rc(e){const[,o,t]=x0.find(l=>l.id==="cervantes").pts,a=zt(o,[t[0]-o[0],t[1]-o[1]]),s=(l,u,h,i,f,c,v)=>{const[p,d,x,b]=At(a,u,h,-f,-i),w=([g,S],z)=>[g,z,S];l.quad(w(b,c),w(x,c),w(x,v),w(b,v)),l.quad(w(d,c),w(p,c),w(p,v),w(d,v)),l.horizontal([p,d,x,b],v)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),v0(e.painted,a,1.85,.91,5.99,-1.9,-1.87),v0(e.painted,a,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=B(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function ic(e){const o=new He,t=(r,n,l,u,h,i)=>{const[f,c]=B(Mo,-(r+n)/2,(l+u)/2);o.obox(f,c,Mo.ax,Mo.az,n-r,u-l,h,i)};o.seed=-1,t(.768,1.205,-P0,P0,-.006,.0015),o.seed=0,t(.9,1.06,-P0,P0,.0015,.003),o.seed=1,t(.9,.914,-P0,P0,.003,.006),t(1.046,1.06,-P0,P0,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;t(.914,1.046,Math.max(-P0,n-.008),Math.min(P0,n+.008),.003,.006)}const a=Qe({key:"elena-corner-drain",surface:`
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
}`}),s=new Xe(o.build(),a);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function v0(e,o,t,a,s,r,n){e.horizontal(At(o,a,s,r,n),t,!1)}function cc(e){const{from:o,to:t}=Ht.lane,a=zt(o,[t[0]-o[0],t[1]-o[1]]),s=(k,M,m,A,D,_,F)=>{const[L,R]=B(a,(M+m)/2,(A+D)/2);k.obox(L,R,a.ax,a.az,m-M,D-A,_,F)},r=(k,M,m,[A,D,_,F],[L,R,ee,se])=>{s(k,A,D,_,F,M,m),A<L&&v0(k,a,M,A,L,_,F),R<D&&v0(k,a,M,R,D,_,F),_<ee&&v0(k,a,M,L,R,_,ee),se<F&&v0(k,a,M,L,R,se,F)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:l,width:u}=Ht.gardenWindow,h=-1.5-u/2,i=-1.5+u/2,f=n+l;s(e.timberDark,19.675,19.715,h,i,n,f);for(let k=0;k<24;k++){const M=n+k*l/24;s(e.timberDark,19.713,19.73,h+.025,i-.025,M,M+l/24-.007),k>0&&v0(e.timberDark,a,M,19.715,19.73,h+.025,i-.025)}s(e.painted,19.66,19.84,h-.045,i+.045,n-.075,n-.021),v0(e.painted,a,n-.075,19.68,19.84,h-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,h-.053,i+.053],[19.66,19.84,h-.045,i+.045]);for(let k=0;k<=6;k++){const M=h+.02+k*(u-.04)/6;s(e.ironG,19.782,19.802,M-.009,M+.009,n,f)}for(const k of[n+.05,f-.055]){s(e.ironG,19.798,19.822,h,i,k,k+.023);for(const M of[h+.02,i-.02])s(e.ironG,19.672,19.8,M-.012,M+.012,k,k+.023)}const c=B(a,18.55,1.16),v=B(a,19.55,.819),p=v[0]-c[0],d=v[1]-c[1],x=Math.hypot(p,d);e.painted.obox((c[0]+v[0])/2,(c[1]+v[1])/2,p/x,d/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),v0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(k,M,m,A,D)=>s(k,19.78-M,19.78+M,.954-A,.954+A,m,D);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const w=(k,M,m,A,D,_)=>{const F=(L,R,ee,se=0)=>{const Y=L%4<2?1:-1,I=(L+1)%4<2?1:-1,[j,O]=B(a,19.78+Y*R-I*se,.954+I*R+Y*se);return[j,ee,O]};for(let L=0;L<4;L++)if(k.quad(F(L,m,M),F(L+1,m,M),F(L+1,D,A),F(L,D,A)),_)for(const R of[L,L+1]){const ee=R===L?_:-_,se=F(R,m+.002,M),Y=F(R,m+.002,M,ee),I=F(R,D+.002,A,ee),j=F(R,D+.002,A);ee>0?e.ironB.quad(se,Y,I,j):e.ironB.quad(Y,se,j,I)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((c[0]+v[0])/2+.15*a.cx,(c[1]+v[1])/2+.15*a.cz,p/x,d/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=os,S=(k,M,m,A,D,_,F)=>s(k,g+M,g+m,A,D,_,F);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),v0(e.painted,a,.055,g-.63,g+.63,1.57,2.02),r(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),v0(e.terra,a,1.365,g-.475,g+.475,1.805,1.925),v0(e.stucco,a,1.81,g-.565,g+.565,2.04,2.415),r(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const M of[-.548,.548])S(e.ironG,M-.01,M+.01,1.615,1.932,k,k+.018)}const z=(k,M,m)=>{const[A,D]=B(a,g+k,M);return[A,m,D]};for(let k=0;k<11;k++){const M=(k-5)*.109,m=k%2===1,A=(_,F)=>{const L=m?20:1,R=(ee,se)=>{const Y=Math.PI*(4*ee/L+se/2+.25);return z(M+.013*Math.cos(Y),1.608+.013*Math.sin(Y),_+(F-_)*ee/L)};for(let ee=0;ee<L;ee++)for(let se=0;se<4;se++)e.ironG.quad(R(ee,se),R(ee+1,se),R(ee+1,se+1),R(ee,se+1))};if(!m){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const D=(_,F,L)=>{const R=Math.PI*_/8;return z(M+(.045+F)*Math.cos(R),L,1.59+(.069+F)*Math.sin(R))};for(let _=0;_<16;_++){for(const F of[1.598,1.618]){const L=F===1.618?_:_+1,R=2*_+1-L;e.ironG.quad(D(L,.008,F),D(R,.008,F),D(R,-.008,F),D(L,-.008,F))}for(const F of[-.008,.008]){const L=F<0?_:_+1,R=2*_+1-L;e.ironG.quad(D(L,F,1.618),D(R,F,1.618),D(R,F,1.598),D(L,F,1.598))}}}nc(e),rc(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function lc(e,o){const t=new He,a=(n,l,u,h,i,f)=>{const[c,v]=B(o,os+n,(u+h)/2);t.obox(c,v,o.ax,o.az,l,h-u,i,f)};t.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){t.seed=0;for(const l of[n-.194,n+.194])a(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,l,l+.052);const u=os+n;l>1.404&&v0(t,o,l,u-.172,u+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(n>0?22:0);const u=1.456+.039*l+(l>=11?.052:0),h=(f,c,v)=>{const[p,d]=B(o,os+n+f*.174,1.852+c);return[p,u+v,d]},i=(f,c,v,p)=>t.quad(h(1,f,c),h(-1,f,c),h(-1,v,p),h(1,v,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=Qe({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${os};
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
}`}),r=new Xe(t.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function hc(e,o){const{from:t,to:a}=Ht.lane,s=zt(t,[a[0]-t[0],a[1]-t[1]]);lc(e,s),ic(e);const r=(S,z,k)=>{const[M,m]=B(s,S,z);return new V(M,k,m)},n=Je(2461),l=new He,u=[],h=[],i=new V(0,1,0),f=(S,z,k,M)=>{const m=z.clone().sub(S).normalize(),A=new V(-s.cx,0,-s.cz).cross(m).normalize(),D=m.clone().cross(A),_=(R,ee,se)=>{const Y=se*Math.PI/3;return R.clone().addScaledVector(A,ee*Math.cos(Y)).addScaledVector(D,ee*Math.sin(Y)).toArray()},F=S.clone().addScaledVector(m,-k*.55),L=z.clone().addScaledVector(m,M*.55);for(let R=0;R<6;R++)l.quad(_(F,k,R),_(F,k,R+1),_(L,M,R+1),_(L,M,R))},c=(S,z)=>{f(S,z,.007,.002);for(let k=0;k<9;k++){const M=S.clone().lerp(z,.2+.1*k),m=k*2.4+n()*.5,A=new V(Math.cos(m),n()-.53,Math.sin(m)).normalize(),D=new So().setFromUnitVectors(i,A);D.multiply(new So().setFromAxisAngle(i,n()*Math.PI));const _=.061+.047*n();u.push(new f0().compose(M,D,new V(_,_,_))),h.push(new Te(.066,.147,.031).multiplyScalar(.58+n()*.83))}},v=(S,z,k)=>{const M=new us(S),m=6*(S.length-1),A=M.getPoints(m),D=new V(-s.cx,0,-s.cz),_=A.map((F,L)=>{const R=M.getTangent(L/m),ee=D.clone().cross(R).normalize(),se=R.clone().cross(ee),Y=as.lerp(z,k,L/m)*(1+.06*Math.cos(1.2*L));return Array.from({length:10},(I,j)=>{const O=j*Math.PI/5+.016*L,Z=Y*(1+.09*Math.cos(3*O+.13*L));return F.clone().addScaledVector(ee,Z*Math.cos(O)).addScaledVector(se,Z*Math.sin(O)).toArray()})});for(let F=1;F<_.length;F++){const L=_[F-1],R=_[F];for(let ee=0;ee<10;ee++)l.quad(L[ee],L[(ee+1)%10],R[(ee+1)%10],R[ee])}return A},p=r(28.33,1.875,1.015),d=v([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),p,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[v([p,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),v([d[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),v([d[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),v([d[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),v([d[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const S of x)for(let z=0;z<7;z++){const k=S[Math.round((S.length-1)*(.13+.14*z))],M=new V((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);c(k,k.clone().add(M).addScaledVector(new V(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const z=18.65+.1*S,k=Math.max(1.04,1.32-.341*(z-18.55)),M=r(z,k,.15),m=r(z,k,.35+n()*.09);f(M,m,.016,.011);for(let A=0;A<11;A++){const D=A*2.4+n()*.3,_=r(z+.105*Math.cos(D),k+.15*Math.sin(D),.43+n()*.21);c(M.clone().lerp(m,.35+.065*A),_)}}const b=new k0;b.setAttribute("position",new Pt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Pt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const w=new Ba(b,o.leaves,u.length);u.forEach((S,z)=>{w.setMatrixAt(z,S),w.setColorAt(z,h[z])});const g=new Xe(l.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const S of[g,w])S.castShadow=S.receiveShadow=!0,e.add(S)}function fc(e,o){const t=Je(2446),a=o(e.bark),s=o(Qe({key:"e1-garden",params:{side:z0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Ka(t,.65,(c,v,p,d,x)=>kt(a,c,v,p,d,x),(c,v,p,d,x,b,w)=>{const g=new V(-Math.sin(v),0,Math.cos(v)).multiplyScalar(d*.5),S=c.clone().add(new V(Math.cos(v)*p,x-b,Math.sin(v)*p)),z=c.clone().lerp(S,.48);z.y+=b*.26,s.seed=w,s.quad($t(c),$t(z.clone().add(g)),$t(S),$t(z.sub(g)))}),{pollardedTree:n,floweringShrub:l,lantern:u}=nn.furtherNorthLawn,h=Ie(n.s,n.o,nt+1.78);kt(a,Ie(n.s,n.o,nt),h,.21,.16,9);for(let c=0;c<7;c++){const v=Ie(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),nt+2.25+t()*.44);kt(a,h,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Ie(l.s,l.o,nt),l.s,l.height,l.radius,1.2);for(const c of[-1,1])r.climber(Ie(104.2+c*.83,-4.35,nt),Ie(104.2+c*.76,-4.38,1.43),Ie(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);kt(i,Ie(u.s,u.o,nt),Ie(u.s,u.o,u.height+nt),.048,.033,10),kt(i,Ie(u.s,u.o,u.height+nt),Ie(u.s,u.o,u.height+nt+.08),.09,.2,8),kt(o(e.ceramicWhite),Ie(u.s,u.o,u.height+nt+.08),Ie(u.s,u.o,u.height+nt+.35),.15,.21,8),kt(i,Ie(u.s,u.o,u.height+nt+.35),Ie(u.s,u.o,u.height+nt+.55),.26,.017,8);const f=o(e.timberGreen);for(const c of nn.candelabraCacti.items){const v=Ie(c.s,c.o,.88);kt(a,Ie(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let p=0;p<22;p++){const d=p*2.4,x=(.12+.32*t())*c.spread,b=c.s+Math.cos(d)*x,w=c.o+Math.sin(d)*x*.68,g=Ie(b,w,1.5+t()*.61),S=Ie(b,w,c.height-.9*t());kt(f,v,g,.105,.086,6),kt(f,g,S,.091,.045,6);const z=Ie(b+.19*Math.cos(d),w+.19*Math.sin(d),g.y+.35);kt(f,g,z,.071,.056,6),kt(f,z,Ie(b+.19*Math.cos(d),w+.19*Math.sin(d),S.y-.26),.055,.027,6)}}return r}const uc=()=>Qe({key:"e1-clay",surface:Bn+`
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
}`});function dc(e,o){const t=new u0;t.name="E1";const a=new Map;function s(p){return a.has(p)||a.set(p,new He),a.get(p)}function r(p,d,x){const[b,w]=e0(p,d);return[b,x,w]}function n(p,d,x,b,w,g,S,z=S){b0(s(p),[r(d,b,S),r(d,w,S),r(x,w,z),r(x,b,z)],0,g)}const l=s(o),u=[[Ro,0],[Ro+.5,-.012],[90.8,-.012],[93.1,nt-.014],[128,nt-.014],[130,0]];for(let p=1;p<u.length;p++){const[d,x]=u[p-1],[b,w]=u[p];l.quad(r(d,-6,0),r(d,-5,x),r(b,-5,w),r(b,-6,0)),l.quad(r(d,-5,x),r(d,2,x),r(b,2,w),r(b,-5,w)),l.quad(r(d,2,x),r(d,3,0),r(b,3,0),r(b,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const h=uc();n(h,Ro,Ko,-.95,.95,-.4,0),n(h,Ko,rs,Zo,.95,-.4,0,nt);for(const[p,d]of[Ko,po[1],po[0]].entries()){const x=[po[1],po[0],rs][p],b=Co((d+x)/2,-.4);n(e.stucco,d,x,-.95,Zo,-.4,b-.032);const w=p===2?x:x-.085;n(h,d,w,-.95,Zo,b-.032,b),w<x&&n(e.junctionStone,w,x,-.95,Zo,b-.032,b)}n(h,rs,96.6,-.95,.95,-.4,nt),n(h,94.6,96.6,-2,-.95,-.4,nt),n(h,96.6,128,-.95,.95,-.4,nt),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,nt);const i=na.gardenWall;n(e.stucco,...Eo(i.s),-4.76,-4.54,-.4,nt+i.heightStart,nt+i.heightEnd),n(e.stucco,...Eo(i.s),-4.23,-4.07,-.4,nt+.15,nt+.38),n(e.stucco,Ro,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Co(93,.6));for(const p of[83.5,90]){n(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)n(e.timber,p-.45+d*.114,p-.344+d*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const d=i.door.s-.575+p*.048,x=b=>Math.sqrt(Math.max(0,b*b-(d+.024-i.door.s)**2));n(e.painted,d,d+.048,-4.55,-4.46,nt,nt+1.58+x(.58)),Math.abs(d+.024-i.door.s)<.46&&n(e.timberDark,d,d+.047,-4.47,-4.44,nt,nt+1.49+x(.46))}const f=fc(e,s);for(const p of Wn.planters){const[d,x]=p.s;if(d<71||x>Js)continue;const[b,w]=[...p.o].sort((z,k)=>z-k),g=z=>Math.max(Co(z,b),Co(z,w),Co(z,.5))+p.height,S=[d,Ko,...po.slice().reverse(),x].filter(z=>z>=d&&z<=x);for(let z=1;z<S.length;z++){const k=S[z-1],M=S[z];n(e.painted,k,M,b,w,-.4,g(k),g(M));const m=Math.min(.055,(w-b)*.2);n(e.soil,k+.025,M-.025,b+m,w-m,-.38,g(k)+.006,g(M)+.006);const A=p.height>.3||p.id==="cervantes-alberto-corner-bed";A&&p.coping!=="brick"&&n(e.foliageCore,k+.008,M-.008,b+.074,w-.074,Math.min(g(k),g(M)),g(k)+.89,g(M)+.89);const D=Math.ceil((M-k)/.5);for(let _=0;_<D;_++){const F=(_+.5)/D,L=k+(M-k)*F,R=Ie(L,(b+w)/2,g(k)*(1-F)+g(M)*F);f.shrub(R,L,p.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(w-b)*.4),A?0:1.25)}}p.coping==="brick"&&n(e.terracotta,d,x,b-.015,b+.135,g(d),g(d)+.038)}const c=na.seatPillar;n(e.stucco,...Eo(c.s),-1.8,-.95,-.4,nt+c.seatHeight),n(e.stucco,...Eo(c.s),-1.8,-1.37,nt+c.seatHeight,nt+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,nt+c.pillarHeight,nt+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,nt+.54,nt+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,nt+.57,nt+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,nt+1.15,nt+1.36);const v=na.brickSteps;for(let p=0;p<v.risers;p++){const d=-.95-p*.28,x=nt+v.totalRise*(p+1)/v.risers;n(e.painted,...Eo(v.s),d-.28,d,-.4,x-.036);for(let b=0;b<6;b++){const w=v.s[0]+b*.126;n(e.terracotta,w,w+.124,d-.28,d+.015,x-.036,x)}}n(e.terracotta,...Eo(v.s),-2.18,-1.79,-.4,nt+v.totalRise);for(const[p,d]of a){const x=new Xe(d.build(),p);x.receiveShadow=!0,x.castShadow=p!==o,x.name="E1-"+p.name,t.add(x)}return t}function Eo(e){return[e[0],e[1]]}function pc({x0:e,x1:o,z0:t,z1:a}){const s=new Q0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new _t(r,n)));return s.holes.push(new $1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[l,u]=e0(r,n);return new _t(l,-u)}))),new B1(s).rotateX(-Math.PI/2)}function vc(e){const o=new u0;o.name="D2";const t=Qe({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(w){return a.has(w)||a.set(w,new He),a.get(w)}function r(w,g,S=J0(w)){const[z,k]=xo(w,g);return[z,S,k]}const n=[[-70,2],[-2,2],[...Z0(...e0(2,-1.03))],[...Z0(...e0(2,1.03))],[2,6.49],[44,6.49],[...Z0(...R0(0,-1))],[...Z0(...R0(0,1))],[...Z0(...R0(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[g,S]=n[w-1],[z,k]=n[w];s(t).quadUV(r(g,-2.4),r(z,-2.4),r(z,k),r(g,S),[g,-2.4],[z,-2.4],[z,k],[g,S]),s(e.stucco).quad(r(g,S),r(z,k),r(z,k,0),r(g,S,0))}function l(w,g,S,z,k,M,m){const[A,D]=xo((g+S)/2,(z+k)/2);s(w).obox(A,D,Ls.ax,Ls.az,S-g,k-z,M,m)}for(let w=-70;w<105;w++){const g=J0(w);l(e.painted,w,w+1,-2.46,-2.19,0,g+.12),l(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),l(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const u=Je(2269),h=new Ba(new ss(1,1),e.foliageCore,352),i=new H1;for(let w=0;w<16;w++){const g=-64+w*11+u()*3,S=6+u()*5;l(e.bark,g-.17,g+.17,-5.78,-5.44,0,S);for(let z=0;z<22;z++){const k=z*2.4,[M,m]=xo(g+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));i.position.set(M,S-1.6+u()*3.6,m),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),k,.33*u()),i.updateMatrix(),h.setMatrixAt(w*22+z,i.matrix)}}h.name="D2-west-screen",h.castShadow=h.receiveShadow=!0,o.add(h);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(r(w,-35,-.12),r(g,-35,-.12),r(g,48,-.12),r(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(r(w,2),r(g,2),r(g,6.5),r(w,6.5));for(const w of[-69,103])l(e.lawn,w-1,w+1,2,14,0,.78),l(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=J0(w);if(l(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const S=z=>J0(z)-.23*ds((35.5-z)/16,0,1);b0(s(e.lawn),[r(w,6.58,g+.04),r(w+1,6.58,J0(w+1)+.04),r(w+1,9.1,S(w+1)),r(w,9.1,S(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Z0(w,g),z=6.78,k=J0(S);l(e.stucco,S-.14,S+.14,z-.14,z+.14,k-.04,k+.052);const M=(m,A,D,_)=>l(m,S-A,S+A,z-A,z+A,k+D,k+_);M(e.ironBlack,.1,0,.29),M(e.ironBlack,.049,.27,2.65),M(e.ironBlack,.17,2.65,2.72),M(e.lanternPane,.135,2.72,3.09);for(const m of[-.14,.14])for(const A of[-.14,.14])l(e.ironBlack,S+m-.013,S+m+.013,z+A-.013,z+A+.013,k+2.72,k+3.09);M(e.ironBlack,.2,3.09,3.15),M(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(A,D,_)=>{const[F,L]=e0(A,D*w);return[F,_,L]},S=w<0?-2:2,z=g(2,1.08,.87),k=g(6.4,1.1,.94),M=r(S,6.49,.89),m=r(S,2,.87);if(w>0){const A=g(6.4,2.22,.938);b0(s(e.lawn),[z,M,A,k],0,0)}else b0(s(e.lawn),[m,z,k,M],0,0)}const[f,c]=$0,v=s(h1());function p(w,g,S=Kn(w,g)){const[z,k]=R0(w,g);return[z,S,k]}const d=s(e.painted),x=s(u1()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const g=b[w-1],S=b[w],z=Ws(g),k=Ws(S);if(v.quadUV(p(z,g),p(k,S),p(c,S),p(c,g),[z,g],[k,S],[c,S],[c,g]),S<=3.6){const M=(m,A)=>p(m,A,.88-.001*m);x.quad(M(Vo,g),M(Vo,S),M(k,S),w===1?M(k,S):M(z,g))}for(const[M,m]of[[z-.1,k-.1],[c,c]]){const A=(D,_)=>p(D,_,.93);d.quad(A(M,g),A(m,S),A(m+.1,S),A(M+.1,g)),d.quad(p(M,g,0),p(m,S,0),A(m,S),A(M,g)),d.quad(A(M+.1,g),A(m+.1,S),p(m+.1,S,0),p(M+.1,g,0)),w===1&&d.quad(p(M,g,0),A(M,g),A(M+.1,g),p(M+.1,g,0)),w===b.length-1&&d.quad(A(m,S),p(m,S,0),p(m+.1,S,0),A(m+.1,S))}}b0(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),b0(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(f-.1,5.3,.83),p(f-.1,3.6,.83)],0,0),s(e.stucco).quad(p(f,5.3),p(f,5.3,0),p(c,5.3,0),p(c,5.3)),x.quad(p(0,3.6,.88),p(0,3.6,0),p(f-.1,3.6,0),p(f-.1,3.6,.88)),x.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,g]of a){const S=new Xe(g.build(),w);S.name="D2-"+w.name,S.receiveShadow=!0,S.castShadow=w!==t&&g!==v,o.add(S)}return o}function mc(e,o,t,a){const s=e.outline,r=s.length;function n(w,g){return s.map(([S,z],k)=>{const M=s[(k+r-1)%r],m=s[(k+1)%r],[A,D]=N0(S-w*Math.sign(m[1]-M[1]),z+w*Math.sign(m[0]-M[0]));return[A,g,D]})}const l=e.height,u=e.wall,h=l-.052,i=n(.012,0),f=n(.012,l-.04),c=n(0,l-.04),v=n(0,l),p=n(u,l),d=n(u,h);function x(w,g,S){for(let z=0;z<r;z++){const k=(z+1)%r;w.quad(g[z],S[z],S[k],g[k])}}x(o,i,f),x(t,f,c),x(t,c,v),x(t,v,p),x(o,p,d);function b(w,g,S){const z=g.map(k=>w.vertex(k,[0,S,0],k[0],k[2]));for(const[k,M,m]of Ys.triangulateShape(g.map(([A,,D])=>new _t(A,D)),[]))w.tri(z[k],z[S>0?m:M],z[S>0?M:m])}return b(a,d,1),b(o,i,-1),h}function gc(e,o,t,a){const{width:s,bottom:r,height:n,projection:l,bars:u,mid:h,frame:i}=e;function f(d,x,b,w,g,S,z){const k=(M,m)=>{const[A,D]=B(i,h+M,-m);return[A,z,D]};b0(d,[k(x,g),k(x,w),k(b,w),k(b,g)],z-S)}const c=s/2,v=l,p=r+n;f(a,-c-.07,c+.07,0,v+.035,r-.055,r),f(o,-c,c,0,.038,r,p);for(const d of[-c,0,c])f(o,d-.025,d+.025,.038,.073,r,p);for(let d=r+.045;d<p-.05;d+=.088)for(const x of[-1,1]){const b=x*c/2;f(o,b-c/2+.028,b+c/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const x=-c+d*s/(u-1);f(t,x-.012,x+.012,v-.012,v+.012,r,p)}for(const d of[-1,1]){const x=d*c;f(t,x-.012,x+.012,v/2-.012,v/2+.012,r,p);for(const b of[r+.04,r+.48,p-.1])f(t,x-.016,x+.016,.065,v-.012,b,b+.03)}for(const d of[r+.04,r+.48,p-.1])f(t,-c-.025,c+.025,v+.012,v+.04,d,d+.03)}function wc(e,o){const t=new u0;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new He),a.get(i)}const r=new He,n=s("bark");function l(i,f,c,v,p,d,x){const b=new V(Math.cos(f),0,Math.sin(f)),w=new V(-b.z,0,b.x);r.seed=x;const g=(S,z)=>$t(i.clone().addScaledVector(b,c*S).addScaledVector(w,v*z).add(new V(0,p*S-d*S*S-.26*v*Math.abs(z),0)));for(const S of[-1,1])r.quad(g(0,0),g(.48,0),g(.48,S),g(0,S*.03)),r.quad(g(.48,0),g(1,0),g(1,S*.035),g(.48,S))}for(const i of vr){const f=mc(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,p=c.along[0];p<=c.along[1]+1e-6;p+=c.spacing,v++){const d=Je(co(i.id+"-"+v)),[x,b]=N0(p,c.across),w=new V(x,f-.009,b);if(c.kind==="mixed"&&v%2)for(let g=0;g<30;g++)l(w,g*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const g=Ka(d,o,(z,k,M,m,A)=>kt(n,z,k,M,m,A),l),S=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);g.shrub(w,d()*6.28,c.scale*c.heightScale*(.93+.16*d()),S)}}}for(const i of Yn)gc(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=Qe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=z0;function h(i,f,c){const v=new Xe(f.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}h("leaves",r,u);for(const[i,f]of a)h(i,f,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Xe&&i.geometry.dispose();u.dispose()},t}const _a=.026,g1=46,oo=g1*_a/2;function xc(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new Xs(t);s.colorSpace=Ha;const r=Vs(s,new Te(.95,.94,.89),"W1-letters"),n=[],l=[],u=[];let h=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){h-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",h-.04,h+.04,.97,.991,1.976,2.15);for(const[d,x]of[[0,1],[1,1],[0,0],[1,0]])n.push(...$t(Ie(h+(.5-d)*.079,.968,2.063+(x-.5)*.167))),l.push((i+d)*116/1536,x);const p=i*4;u.push(p,p+2,p+1,p+2,p+3,p+1),h-=.085,i++}const f=new k0;f.setAttribute("position",new Pt(n,3)),f.setAttribute("uv",new Pt(l,2)),f.setAttribute("aSeed",new Pt(new Array(n.length/3).fill(0),1)),f.setIndex(u),f.computeVertexNormals(),r.side=z0;const c=new Xe(f,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function bc(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(h,i,f,c){const v=c/2;o("lanternPane",h-v*.82,h+v*.82,i-v*.82,i+v*.82,f,f+c*1.32);for(const d of[-1,1])for(const x of[-1,1]){const b=Ie(h+d*v*.78,i+x*v*.78,f),w=Ie(h+d*v,i+x*v,f+c*1.35);kt(s,b,w,.01),kt(s,w,Ie(h,i,f+c*1.87),.018)}o("ironBlack",h-v*.86,h+v*.86,i-v*.86,i+v*.86,f-.014,f+.014),o("ironBlack",h-v*1.15,h+v*1.15,i-v*1.15,i+v*1.15,f+c*1.31,f+c*1.36);const p=(d,x,b)=>$t(Ie(h+(d===0||d===3?-x:x),i+(d<2?-x:x),f+c*b));for(let d=0;d<4;d++){const x=(d+1)%4;s.quad(p(x,v*1.15,1.36),p(d,v*1.15,1.36),p(d,.018,1.86),p(x,.018,1.86))}kt(s,Ie(h,i,f+c*1.72),Ie(h,i,f+c*2.07),.035,.012)}function l(h,i,f,c,v){const p=h-f/2,d=h+f/2;o("painted",p-.055,d+.055,i-.19,i+.08,c-.19,c),o("terracotta",p-.05,d+.05,i-.205,i+.12,c,c+.032),o("painted",p-.07,d+.07,i-.18,i+.08,v,v+.085),o("painted",p-.105,d+.105,i-.21,i+.04,v+.085,v+.14);const x=Math.round(f/.109);for(let b=0;b<=x;b++){const w=p+b*f/x;o("ironGreen",w-.009,w+.009,i-.169,i-.15,c+.03,v)}for(const b of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",p-.012,d+.012,i-.178,i-.153,b,b+.021);for(const w of[p,d])o("ironGreen",w-.011,w+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:h,face:i,width:f,sill:c,head:v},p)=>{if(p)for(const x of[-1,1]){const b=h+x*f*.25;o("timberBench",b-f*.245,b+f*.245,i+.077,i+.122,c,v);for(const w of[-1,1]){const g=b+w*(f*.25-.032);o("timberDark",g-.029,g+.029,i+.047,i+.079,c,v)}for(let w=c+.09;w<v-.05;w+=.055)o("timberDark",b-f*.25+.061,b+f*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){o("timberBench",h-.405,h+.405,i+.092,i+.122,c,v),o("timber",h-.322,h+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",h-.295,h+.295,i+.062,i+.07,c+.123,v-.128);for(const b of[-1,1]){const w=h+b*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,c,v)}for(let b=0;b<48;b++){const w=h-.48+b*.02;o("painted",w,w+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(b%12)/12),c)}o("terracotta",h-.5,h+.5,i-.052,i+.119,c-.044,c+.011);for(const b of[-1,1]){const w=h+b*(f/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,c-.14,v+.043)}const x=[[h-oo,v]];for(let b=0;b<g1;b++){const w=b*_a-oo,g=h+((b+1)*_a-oo),S=2.59+.122*Math.cos(5.1*w);x.push([h+w,S],[g,S]),o("painted",h+w,g,.804,1.32,S-.006,S+.065),o("coping",h+w,g,.846,.99,S-.043,S-.005)}x.push([h+oo,v]),qa(t("stucco"),go,.985,1.26,x);return}o("stucco",h-f/2,h+f/2,i,i+.047,c,c+.49),o("stucco",h-f/2,h+f/2,i,i+.047,v-.23,v),o("terracotta",h-f/2,h+f/2,i-.02,i+.06,c+.49,c+.515),o("stucco",h-f/2-.035,h+f/2+.035,i-.148,i+.005,0,c-.19),o("painted",h-f/2-.05,h+f/2+.05,i-.175,i-.14,0,.756),l(h,i,f,c,v),o("timberDark",h-.48,h+.48,i-.011,i+.025,4.18,5.54),l(h,i,.96,4.18,5.54);const d=h+.99;o("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),kt(s,Ie(d,i,2.56),Ie(d,i-.45,2.56),.017);for(let x=0;x<22;x++){const b=w=>Ie(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));kt(s,b(x*.237),b((x+1)*.237),.008)}for(const x of[.093,.303]){const b=w=>Ie(d,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)kt(s,b(.3*w),b(.3*(w+1)),.006)}n(d,i-.44,2.565,.225)}),xc(e,o);for(const[h,i,f]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",h,i,f-.032,f,3.52,3.6),o("stucco",h,i,f-.12,1.93,6.23,6.36),o("coping",h,i,f-.19,f-.12,6.29,6.36);const c=Math.ceil((i-h)/.166);for(let v=0;v<c;v++){const p=h+(v+.5)*(i-h)/c;kt(t("roof"),Ie(p,f-.2,6.39),Ie(p,1.95,6.54),.083,.071,10)}}kt(t("painted"),Ie(19.63,1.046,.59),Ie(19.63,1.046,6.28),.044);for(const h of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,h,h+.029),kt(r,Ie(19.63,1.046,h),Ie(19.63,1.046,h+.029),.05,.05,10);for(let h=0;h<30;h++){const i=-1.93+h*.031,f=2.02+.14*Math.sin(h*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,f),o("painted",8.8,9.2,i,i+.031,f-.01,f+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),kt(r,Ie(9.58,-1.88,1.05),Ie(9.58,-1.88,3.58),.057,.034,10),kt(r,Ie(9.58,-1.88,1.05),Ie(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let h=0;h<=30;h++){const i=-.905+h*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let h=0;h<3;h++)for(let i=0;i<2;i++)o("ironBlack",10.11+h*.06,10.14+h*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(h,i,f,c,v,p){const d=(w,g)=>$t(Ie(w,g,qo(w)+p)),x=[d(i,c),d(i,v),d(f,v),d(f,c)];t(h).quad(x[0],x[1],x[2],x[3]);const b=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const g=x[w],S=x[(w+1)%4];t(h).quad([g[0],g[1]-b,g[2]],[S[0],S[1]-b,S[2]],S,g)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let h=0;h<19;h++)u("terracotta",8.535+.018*h,8.539+.018*h,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[h,i,f,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,p=i+c/2,d=h-f/2,x=h+f/2;if(u("ironBlack",d,x,v,p,.003),u(h<15?"coping":"ironGreen",d+.012,x-.012,v+.012,p-.012,.005),h>15){for(let b=v+.025;b<p-.018;b+=.016)u("ironBlack",d+.018,x-.018,b,b+.005,.0065);if(h<29)for(let b=d+.025;b<x-.018;b+=.022)u("ironBlack",b,b+.004,v+.018,p-.018,.0075);for(const b of[-.019,.019])u("ironBlack",h-.01,h+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",h-.013,h+.013,i-.011,i+.011,.007)}}const En=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function yc(e,o){const t=new u0;t.name="W1";const a=new Map;function s(p){return a.has(p)||a.set(p,new He),a.get(p)}const r=(p,d,x)=>{const[b,w]=p===Zs?Oa(d):e0(p,d);return[b,x,w]},n=(p,d,x,b,w,g,S)=>{if(p==="coping"){b0(s(p),[r(d,b,S),r(d,w,S),r(x,w,S),r(x,b,S)],S-g);return}const[z,k]=e0((d+x)/2,(b+w)/2);g>0&&s(p).quad(r(d,b,g),r(x,b,g),r(x,w,g),r(d,w,g)),s(p).obox(z,k,go.ax,go.az,x-d,w-b,g,S)};function l(p,d,x,b=!0){const w=new Xe(d.build(),x);w.name=p,w.receiveShadow=!0,w.castShadow=b,t.add(w)}const u=new He;for(let p=1;p<Wo.length;p++){const[d,x]=Wo[p-1],[b,w]=Wo[p],g=p===4?1.12:1.03;u.quad(r(d,-g,x),r(d,g,x),r(b,g,w),r(b,-g,w));for(const S of[-1,1]){if(S<0&&d===10.1)continue;const z=g*S,k=[r(d,z,0),r(b,z,0),r(b,z,w),r(d,z,x)];S<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const h=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),h.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,d,x,b){h.quad(r(p,d,0),r(p,x,0),r(p,x,b),r(p,d,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),l("W1-paving",u,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,x=d+.09,b=s("painted"),w=qo(2)+.023,g=qo(6.4)+.023;b.quad(r(2,d,w),r(2,x,w),r(6.4,x,g),r(6.4,d,g));for(const[S,z,k]of[[2,6.4,x],[6.4,2,d]])b.quad(r(S,k,0),r(z,k,0),r(z,k,qo(z)+.023),r(S,k,qo(S)+.023));b.quad(r(2,d,0),r(2,x,0),r(2,x,w),r(2,d,w)),b.quad(r(6.4,x,0),r(6.4,d,0),r(6.4,d,g),r(6.4,x,g))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const f=(p,d,x,b)=>({left:e0(p,d),right:e0(p,x),base:0,top:b});Sn(s("painted"),[f(11.5,-.99,-.91,.707),f(24.95,-.99,-.91,.707),f(25.78,-.878,-.758,.8)]),Sn(s("soil"),[f(11.5,-1.9,-.94,.69),f(24.95,-1.9,-.94,.69),f(25.78,-1.9,-.82,.69),f(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(p,d,x,b){const{s:w,face:g,width:S,sill:z,head:k}=En[p],M=w-S/2,m=w+S/2,A=p===0?1.26:1.91;p===0?qa(s("stucco"),go,g,A,[[d,0],[x,0],[x,b],[w+oo,b],[w+oo,k],[m,k],[m,z],[M,z],[M,k],[w-oo,k],[w-oo,b],[d,b]]):qa(s("stucco"),go,g,A,[[d,0],[x,0],[x,b],[d,b]],[[[M,z],[m,z],[m,k],[M,k]]]),n("timberDark",M,m,g+.12,g+.18,z,k),p&&n("painted",d,x,g-.05,g,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Xe(new c0(.48,1.05,eo.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(eo.x,eo.soil/2,eo.z),v.receiveShadow=!0,t.add(v),bc(t,n,s,En),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var d;p instanceof Xe&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)l("W1-"+p,d,e[p]);return t}const ho=.051;function Mc(e){const o=new u0;o.name="Eva-steps",o.position.set(h0.ox,0,h0.oz),o.rotation.y=Math.atan2(-h0.az,h0.ax);const t=new He,a=new He,[s,r]=ct.across;ct.risers.forEach((u,h)=>{const i=ct.risers[h+1]??ct.end,f=.5*(h+1)/ct.risers.length,c=f-ho;t.box(u,0,s,i,c,r),a.box(u,c,s,u+ho,f,r),a.quad([u+ho,c,s],[u+ho,f,s],[i,f,s],[i,c,s]),a.quad([i,c,r],[i,f,r],[u+ho,f,r],[u+ho,c,r]),a.quad([i,c,s],[i,f,s],[i,f,r],[i,c,r])});function n(u,h,i){const f=(d,x)=>t.vertex([d,x,u],[0,0,i],d,x),c=f(0,0),v=f(h,0),p=f(h,.5*h/ct.end);t.tri(c,i>0?v:p,i>0?p:v)}n(-.64,ct.end,-1),n(s,ct.risers[0],1);for(const[u,h]of[[-1.05,-.64],[r,1.05]])t.quad([ct.end,0,u],[ct.end,0,h],[ct.end,.5,h],[ct.end,.5,u]);const l=Qe({key:"eva-stone",surface:`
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
}`});for(const u of[new Xe(t.build(),e.painted),new Xe(a.build(),l)])u.name=u.material===l?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Us=Sa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Sc="elena-south-lawn-west-wall",fo=(e,o)=>zt(e,[o[0]-e[0],o[1]-e[1]]),qs=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function X0(e){return(o,t,a,s,r,n,l)=>{const[u,h]=B(e,(t+a)/2,(s+r)/2);o.obox(u,h,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,l)}}function wa(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];X0(fo(r,n))(e,-.012,qs(r,n)+.012,-t/2,t/2,0,a)}}function xa(e,o,t,a,s=!1,r=!1){const n=t/2,l=Math.min(.02,n*.68),u=o.map(([c,v])=>new _t(c,v)),h=[],i=(c,v,p=0)=>{const d=[],x=(b,w,g,S)=>d.push(e.vertex([c.x-v.y*b,w>0?w+p:0,c.y+v.x*b],[-v.y*g,S,v.x*g],b,w));x(-n,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const g=(b<0?w:5-w)*Math.PI/10;x(b*(n-l+l*Math.cos(g)),a-l+l*Math.sin(g),b*Math.cos(g),Math.sin(g))}x(n,0,1,0),h.push(d)},f=u.length;u.forEach((c,v)=>{const p=c.clone().sub(u[(v+f-1)%f]).normalize(),d=u[(v+1)%f].clone().sub(c).normalize();if(!s&&(v===0||v===f-1)){if(i(c,v===0?d:p,r&&v===0?tt:0),r&&v===0){const S=ot(Rt,c.x,c.y)[0],z=d.x*Rt.ax+d.y*Rt.az;i(c.clone().addScaledVector(d,(Jt-S)/z),d,tt)}return}const x=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(x)<.001){i(c,d);return}const b=n+.006,w=c.clone().addScaledVector(p,-b*Math.tan(Math.abs(x)/2)),g=w.clone().addScaledVector(new _t(-p.y,p.x),Math.sign(x)*b);for(let S=0;S<=10;S++){const z=x*S/10,k=w.clone().rotateAround(g,z),M=r&&v===1?tt*ot(Rt,k.x,k.y)[0]/Jt:0;i(k,new _t(Math.cos(p.angle()+z),Math.sin(p.angle()+z)),M)}}),s&&h.push(h[0]);for(let c=1;c<h.length;c++){const v=h[c-1],p=h[c];for(let d=1;d<v.length;d++)e.tri(v[d-1],v[d],p[d]),e.tri(v[d-1],p[d],p[d-1])}if(!s)for(const c of[h[0].slice().reverse(),h[h.length-1]]){const v=c.map(x=>e.pos.slice(x*3,x*3+3)),p=new V().subVectors(new V(...v[1]),new V(...v[0])).cross(new V().subVectors(new V(...v[v.length-1]),new V(...v[0]))).normalize(),d=v.map(x=>e.vertex(x,[p.x,p.y,p.z],0,x[1]));for(let x=2;x<d.length;x++)e.tri(d[0],d[x-1],d[x])}}function kc(e,o,t,a,s){const r=new He;for(const fe of Us)r.horizontal(fe,.098);const n=new Xe(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const l=new He;for(const fe of Sa.borders){const Ae=fe.id==="cervantes-elena-lawn-1-curb",Ke=Ae?[Us[0][3],...fe.points]:fe.points;xa(l,Ke,.106,.145,!1,Ae)}const u=Sa.regions.find(fe=>fe.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const fe of cs.planters)xa(l,fe.ring,fe.wall,fe.height,!0);xa(l,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([fe,Ae])=>B(Rt,fe,Ae)),.14,.235,!1,!0);const i=new Xe(l.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const f=(fe,Ae,Ke,St,Ye)=>{const jt=X0(fe),Vt=Ae-Ke/2,Ft=Ae+Ke/2,yt=Math.sign(Ye);for(let st=0;st<10;st++){const Ut=Vt+Ke*st/10;jt(e.timberDark,Ut,Ut+Ke/10-.004,Ye,Ye+yt*.033,.07,St)}for(const st of[Vt-.09,Ft])jt(e.painted,st,st+.09,Ye,Ye+yt*.085,0,St+.12);jt(e.painted,Vt-.1,Ft+.1,Ye,Ye+yt*.12,St,St+.12),jt(e.terra,Vt-.04,Ft+.04,Ye,Ye+yt*.2,0,.1),jt(e.ironB,Ft-.17,Ft-.08,Ye+yt*.03,Ye+yt*.094,1,1.046)};for(const fe of ka.walls.filter(Ae=>Ae.id.startsWith("elena-south-")))for(let Ae=1;Ae<fe.points.length;Ae++){const Ke=fe.points[Ae-1],St=fe.points[Ae],Ye=fo(Ke,St),jt=qs(Ke,St),Vt=fe.thickness/2,Ft=X0(Ye);Ft(e.painted,0,jt,-Vt,Vt,0,fe.height),Ft(e.painted,-.025,jt+.025,-Vt-.03,Vt+.03,fe.height,fe.height+.065);for(const yt of fe.doors){const[st]=ot(Ye,yt.at[0],yt.at[1]);st>0&&st<jt&&f(Ye,st,yt.width,yt.height,-Vt)}for(const yt of O0.climbers.filter(st=>st.wall===fe.id&&st.segment===Ae-1)){const st=yt.side==="west"?1:-1;s.push({p:B(Ye,yt.from,st*Vt),q:B(Ye,yt.to,st*Vt),n:[st*Ye.cx,st*Ye.cz],top:yt.height+.24,base:yt.height*.46})}if(fe.id===Sc&&Ae===1){const yt=O0.sign;yt.plaques.forEach((st,Ut)=>{const[d0,y0]=B(Ye,yt.from+yt.plaqueWidth/2+Ut*(yt.plaqueWidth+yt.gap),-Vt);a.push({x:d0,z:y0,y:yt.y,nx:-Ye.cx,nz:-Ye.cz,text:st,w:yt.plaqueWidth})})}}for(const fe of O0.facade){const Ae=X0(fo(fe.face[0],fe.face[1]));for(const Ke of fe.boxes)Ae(e.painted,Ke.along[0],Ke.along[1],-Ke.out[1],-Ke.out[0],Ke.y[0],Ke.y[1])}const[c,v]=B(g0,O0.lamp.s,O0.lamp.o);for(const[fe,Ae,Ke]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,g0.ax,g0.az,fe,fe,Ae,Ke);e.lantern.obox(c,v,g0.ax,g0.az,.17,.17,2.16,2.45);for(const fe of[-.09,.09])for(const Ae of[-.09,.09]){const[Ke,St]=B(g0,O0.lamp.s+fe,O0.lamp.o+Ae);e.ironB.obox(Ke,St,g0.ax,g0.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:x}=A0,[b,w]=p.points,g=fo(b,w);wa(e.painted,p.points,p.thickness,p.height),wa(e.painted,p.points,p.thickness+.05,.14),f(g,p.door.along,p.door.width,p.door.height,p.thickness/2);const[S,z]=d.points,k=fo(S,z),M=qs(S,z),m=X0(k),A=d.depth/2,D=d.width/2;for(const fe of[0,M])m(e.ironG,fe-D/2,fe+D/2,-.05,.05,0,d.height),m(e.ironG,fe-D,fe+D,-.08,.08,0,.18),m(e.painted,fe-D,fe+D,-A,A,d.height-.1,d.height+.04);const _=new Q0;_.moveTo(-.1,0),_.quadraticCurveTo(M/2,.36,M+.1,0),_.lineTo(M+.1,.13),_.quadraticCurveTo(M/2,.49,-.1,.13),_.closePath();const F=new uo(_,{depth:.094,bevelEnabled:!1,curveSegments:24});F.rotateY(-Math.atan2(k.az,k.ax));for(const fe of[-A,0,A-.094]){const Ae=new Xe(F,o.painted),[Ke,St]=B(k,0,fe);Ae.position.set(Ke,d.height,St),Ae.castShadow=Ae.receiveShadow=!0,t.add(Ae)}for(let fe=0;fe<=12;fe++){const Ae=fe/12,Ke=d.height+.105+.18*(1-(2*Ae-1)**2);m(e.timberDark,Ae*M-.022,Ae*M+.022,-A-.06,A+.06,Ke,Ke+.05)}const L=Io.planter,R=La;wa(e.painted,[...R,R[0]],L.wall,L.height),e.coir.horizontal(R,L.height-.025);const ee=X0(vs);ee(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((fe,Ae)=>{const Ke=x.risers[Ae+1]??x.end,St=j0*(Ae+1)/x.count;ee(e.painted,fe,Ke,-.41,.41,0,St),ee(e.terra,fe+.065,Ke,-.39,.39,St,St+.004)});const se=X0(h0),Y=W0.gatewayAlong,I=W0.opening/2,j=.51+W0.height;for(const fe of[-1,1]){se(e.painted,Y-.15,Y+.15,fe*I,fe*(I+W0.pierWidth),0,j);for(let Ae=0;Ae<=9;Ae++){const Ke=Y-.95+Ae*.09;se(e.ironG,Ke-.01,Ke+.01,fe*.816,fe*.842,.54,j-.08)}for(const Ae of[.54,.73,1.52,j-.3,j-.1])se(e.ironG,Y-.97,Y-.12,fe*.807,fe*.85,Ae,Ae+.03)}se(e.painted,Y-.15,Y+.15,-I-W0.pierWidth,I+W0.pierWidth,j,j+W0.headHeight),se(e.painted,Y-.2,Y+.2,-I-.33,I+.33,j+W0.headHeight,j+W0.headHeight+.07);const O=Io.gateway,[Z,Pe]=O.points,Ce=fo(Z,Pe),Be=X0(Ce),lt=fo(Io.lane.from,Io.lane.to),bt=-ot(lt,...Z)[1]/(Ce.ax*lt.cx+Ce.az*lt.cz),[Mt,pt]=O.opening.map(fe=>bt+fe),ht=O.pier;Be(e.painted,0,Mt,-.125,.125,0,O.height),Be(e.painted,pt,qs(Z,Pe),-.125,.125,0,O.height);for(const fe of[Mt-ht.width,pt])Be(e.painted,fe,fe+ht.width,-.37/2,ht.depth/2,0,ht.height);Be(e.painted,Mt,pt,-.125,.125,O.height,ht.height),Be(e.painted,Mt-.46,pt+.46,-.23,.23,ht.height,ht.height+.1);for(let fe=0;fe<14;fe++)Be(e.ironB,pt-.042,pt,.11+fe*.106,.126+fe*.106,.05,1.95);for(const fe of[.05,.88,1.92])Be(e.ironB,pt-.046,pt,.11,1.51,fe,fe+.04)}const La=[...Io.planter.ring,...A0.cap.ring.slice(1,-1).reverse()];function zc(e){const o=Ge+.3,t=Ge+fs+.12,a=ko/2+.04;for(const{side:s,bays:r}of Uo){const n=(l,u,h,i,f,c,v)=>{const[p,d]=B(be,(u+h)/2,s*(i+f)/2);l.obox(p,d,be.ax,be.az,h-u,f-i,c,v),c>0&&l.horizontal(At(be,u,h,s*i,s*f),c,!1)};for(const l of r)n(e.stucco,l-a-.005,l+a+.005,o-.005,t+.005,V0-.005,5.8),n(e.stucco,l-a-.005,l+a+.005,t-.06,t+.005,0,V0);n(e.stucco,.003,1.02,o-.005,Ge+1.005,V0-.005,5.76),n(e.painted,-.32,.035,Ge-.115,o+.018,0,.74),n(e.painted,-.33,.048,Ge-.126,o+.028,.74,.776)}}class p0{constructor(o,t,a=!0){ie(this,"mats",[]);ie(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Ba(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Ps(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[l,u]of o)t.push(l,u,-Math.abs(l)*.35),a.push(l/e+.5,u),s.push(0,0,1);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const n=new k0;return n.setAttribute("position",new Pt(t,3)),n.setAttribute("normal",new Pt(s,3)),n.setAttribute("uv",new Pt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function ba(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[l,u]of t)a.push(l,u,-Math.abs(l)*o-u*u*.12),s.push(l/e+.5,u);const r=[];for(let l=1;l<t.length-1;l++)r.push(0,l,l+1);const n=new k0;return n.setAttribute("position",new Pt(a,3)),n.setAttribute("uv",new Pt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function ya(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,l=o.length/3,u=[[0,0,0]];for(let h=0;h<=6;h++){const i=(h/6-.5)*1.6,f=1-Math.abs(i)*.3,c=n+i*.55;u.push([Math.cos(c)*f,Math.sin(c)*f,.25+Math.abs(i)*.1])}for(const h of u)o.push(h[0],h[2],h[1]),t.push(.5+h[0]*.5,.5+h[1]*.5);for(let h=1;h<u.length-1;h++)a.push(l,l+h,l+h+1)}const s=new k0;return s.setAttribute("position",new Pt(o,3)),s.setAttribute("uv",new Pt(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function Pc(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<e;u++){const h=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(h),f=Math.cos(h),c=o*(.94+.06*Math.cos(8.4*u)),v=t.length/3,p=x=>-x*x*(.14+.04*Math.sin(4*u))*(.6+Math.abs(h)),d=4;for(let x=0;x<=d;x++){const b=x/d,w=b*c,g=[.003,.021,.018,.014,.004][x],S=i*w,z=.55+f*w,k=p(b)+Math.abs(i)*.05*b;t.push(S-f*g,z+i*g,k,S,z,k+g*.52,S+f*g,z-i*g,k-g*.15),a.push(0,b,.5,b,1,b)}for(let x=0;x<d;x++)for(let b=0;b<2;b++){const w=v+x*3+b;s.push(w,w+1,w+4,w,w+4,w+3)}}const l=new k0;return l.setAttribute("position",new Pt(t,3)),l.setAttribute("uv",new Pt(a,2)),l.setIndex(s),l.computeVertexNormals(),l}function Ac(e=2.6,o=34){const t=[],a=[],s=[],r=h=>new V(0,e*(.42*Math.sin(h*Math.PI*.62)-.3*h*h),-h*e),n=h=>r(Math.min(1,h+.01)).sub(r(Math.max(0,h-.01))).normalize();{const i=t.length/3;for(let f=0;f<=14;f++){const c=f/14,v=r(c),p=.035*(1-c*.8);t.push(v.x-p,v.y+.01,v.z,v.x+p,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let f=0;f<14;f++){const c=i+f*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const l=new V(0,1,0);for(let h=0;h<o;h++){const i=.1+h/o*.88,f=r(i),c=n(i);for(const v of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((h*7+(v>0?3:0))%5)/5),d=new V(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),x=t.length/3,b=3;for(let w=0;w<=b;w++){const g=w/b,S=f.clone().addScaledVector(d,p*g).addScaledVector(l,-.22*p*g*g),z=.042*(1-g*.75);t.push(S.x-c.x*z,S.y-c.y*z,S.z-c.z*z,S.x+c.x*z,S.y+c.y*z+.004,S.z+c.z*z),a.push(0,g,1,g)}for(let w=0;w<b;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const u=new k0;return u.setAttribute("position",new Pt(t,3)),u.setAttribute("uv",new Pt(a,2)),u.setIndex(s),u.computeVertexNormals(),u}const Wa=new f0,$s=new So,Dn=new Y1,Tn=new V,Bs=new V;function ft(e,o,t,a,s,r,n,l,u){Dn.set(s,r,n,"YXZ"),$s.setFromEuler(Dn),Tn.set(o,t,a),Bs.set(l,l,l),Wa.compose(Tn,$s,Bs),e.add(Wa,u)}function Ct(e,o=0){return o===1?new Te(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new Te(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new Te(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function ro(e){return new Te(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function Ec(e,o,t,a,s=[]){const r=new u0;r.name="foliage";const n=Je(20261212),l=new p0(Ps(),e.leaves),u=new p0(Ps(.55),e.leaves),h=new p0(Ps(.7),e.leaves),i=new p0(ya(3),e.bracts),f=new p0(ya(5),e.bracts,!1),c=new p0(Pc(),e.fronds),v=new p0(Ac(),e.fronds),p=new p0(ba(.16),e.fronds),d=new p0(ba(.05,.2),e.leaves,!1),x=[],b=[],w=new p0(ya(3),e.bracts,!1),g=new p0(Ps(.5),e.bark,!1),S=new p0(ba(.035,.15),e.leaves,!0),z=Je(4242),k=new He,M=[],m=[],A=[],D=[],_=[],F=[],L=Math.max(.3,t),R=(y,P,G,W,N,$,K,ae,de=M)=>{const ne=Math.hypot(W-y,N-P,$-G),ye=new c0(ae,K,ne,7,1,!0);ye.translate(0,ne/2,0);const Fe=new V(W-y,N-P,$-G).normalize();ye.applyQuaternion(new So().setFromUnitVectors(new V(0,1,0),Fe)),ye.translate(y,P,G),de.push(ye)},ee=(y,P)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+P),se=(y,P,G,W,N)=>{const $=new ss(W,W>.3?2:1),K=$.getAttribute("position");for(let ae=0;ae<K.count;ae++){const de=new V().fromBufferAttribute(K,ae),ne=1+ee(de,y);K.setXYZ(ae,de.x*ne,de.y*ne*N,de.z*ne)}$.translate(y,P,G),x.push($)},Y=(y,P,G,W,N,$,K=l,ae=.09,de,ne=n)=>{se(y,P,G,W*.94,.85);const ye=Math.round(N*L);for(let Fe=0;Fe<ye;Fe++){const Se=ne()*2-1,ze=ne()*Math.PI*2,ke=W*(.79+.14*Math.cbrt(ne())),We=Math.sqrt(1-Se*Se)*Math.cos(ze),De=Math.sqrt(1-Se*Se)*Math.sin(ze),_e=y+We*ke,Ze=P+Se*ke*.85,et=G+De*ke;if(!(Ze<.02))if(de&&ne()<de.frac)ft(de.sc,_e,Ze,et,ne()*6,ne()*6,ne()*6,de.size*E(ne,.7,1.3),de.col());else{const rt=Math.atan2(We,De);ft(K,_e,Ze,et,Math.acos(Math.max(-1,Math.min(1,Se)))+E(ne,-.5,.5),rt+E(ne,-.6,.6),E(ne,-.6,.6),ae*E(ne,.75,1.25),Ct(ne,$))}}};for(const y of s){const P=y.hall?_s([l.mats,l.cols,x]):void 0;Y(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,l,.092,y.flower==="red"?{col:()=>new Te(.72,E(n,.01,.05),.03),frac:.14,sc:f,size:.032}:void 0),P==null||P()}const I=Je(2520),j=(y,P,G,W,N,$,K,ae)=>{const de=xe+(W+G)/2,[ne,ye]=B(be,y,P),Fe=xe+G+.04;R(ne,xe+(y===8.25?.43:.28),ye,ne,Fe,ye,.029,.019);for(const _e of[-1,1]){const[Ze,et]=B(be,y+N*_e*.45,P+$*_e*.4);R(ne,Fe,ye,Ze,de,et,.017,.007)}const Se=new ss(1,4),ze=Se.getAttribute("position"),ke=_e=>Math.sign(_e)*Math.pow(Math.abs(_e),y===8.25?.72:.51);for(let _e=0;_e<ze.count;_e++){const Ze=ze.getX(_e),et=ze.getY(_e),rt=ze.getZ(_e),dt=Math.sin(Ze*7+et*6+rt*5+y*P),it=y===8.25?1+.095*dt+.075*Math.cos(10*rt-5*Ze+P)+.08*et:1+.047*dt,[vt,It]=B(be,y+ke(Ze)*N*it,P+K*et+ke(rt)*$*it*(.94+.1*et));ze.setXYZ(_e,vt,de+(ke(et)*it+K*rt*2)*(W-G)/2,It)}Se.computeVertexNormals(),x.push(Se);const We=new V,De=new V;for(let _e=0;_e<ae*L;_e++){const Ze=Math.floor(I()*ze.count/3)*3;We.fromBufferAttribute(ze,Ze).lerp(De.fromBufferAttribute(ze,Ze+1),I()),We.lerp(De.fromBufferAttribute(ze,Ze+2),I()**2);const et=Math.atan2(We.x-ne,We.z-ye)+E(I,-.85,.85),rt=Math.PI/2-(We.y-de)*1.8+E(I,-.7,.7),dt=as.smoothstep((We.y-de)/(W-G),.11,.46),it=Ct(I,1).multiplyScalar(E(I,.55,1.22)+(We.y-de)*.45);y===8.25&&it.multiplyScalar(.57+.23*dt),it.multiply(new Te(.71+1.85*dt,.77+1.21*dt,.78+.24*dt)),ft(l,We.x,We.y,We.z,rt,et,I()*6.28,E(I,.055,_e%9===0?.19:.12),it)}};j(8.25,-1,.49,1.36,.41,.42,-.065,1450),j(8.25,1,.47,1.16,.42,.47,.087,1450),j(9.55,-.91,.34,1.22,.72,.31,-.02,1300),j(10.08,.92,.35,1.37,.73,.37,.02,1550),j(11.15,-.93,.35,1.36,.73,.3,.015,1300),j(11.55,.94,.35,1.48,.68,.36,-.03,1500);const O=Je(2202),[Z,Pe]=B(be,9.66,-.94),Ce=xe+1.99,[Be,lt]=B(be,9.636,-.93);R(Be,xe+.28,lt,Z,Ce,Pe,.055,.034);const bt=new Vn(1,1,1,9),Mt=bt.getAttribute("position");for(let y=0;y<Mt.count;y++){const P=Math.floor(y/2)/9;Mt.setXYZ(y,Mt.getX(y)*.043*(1-P**3),.26*P-1.06*P*P,.45*(1-(1-P)**2))}bt.computeVertexNormals();const pt=new p0(bt,e.fronds),ht=Je(2519);for(let y=0;y<86;y++){const P=y%5===0,G=P?E(ht,-1.65,-1.16):E(ht,-.41,.18),W=y*2.4,N=E(ht,-.42,.42),$=P?E(ht,.39,.69):E(ht,.7,1.14),ae=-(be.cx*Math.sin(W)+be.cz*Math.cos(W))*(.45*Math.cos(G)-.8*Math.sin(G)),de=(Dt.hw-.97)/Math.max(.01,ae);ft(pt,Z,Ce,Pe,G,W,N,Math.min($,de),Ct(ht,2).multiplyScalar(E(ht,.32,1.02)))}for(let y=0;y<290;y++)O();for(const y of[-1,1]){const[P,G]=B(be,y<0?11.15:11.55,y*.94),W=xe+2.44;R(P,xe+.25,G,P,W,G,.046,.025);for(let N=0;N<8;N++){const $=N===0,K=E(O,10,12.8),ae=y*E(O,.23,1),de=E(O,3.24,3.61),[ne,ye]=$?B(be,y<0?10.48:11.06,y<0?-.17:.09):B(be,K,ae),Fe=$?y<0?3.5:3.38:de;R(P,W,G,ne,Fe,ye,.021,.006),Y(ne,Fe,ye,E(O,.24,.43),240,2,l,.12,{col:()=>ro(O),frac:.027,sc:i,size:.054},O)}}const fe=Je(2521);for(const y of[-1,1]){const[P,G]=B(be,y<0?11.15:11.55,y*.94),[W,N]=B(be,y<0?10.35:10.83,y*.17),$=xe+2.75;R(P,xe+2.44,G,W,$,N,.018,.009);for(let K=0;K<7;K++){const ae=.22+.13*K,de=[P+(W-P)*ae,$-.31*(1-ae),G+(N-G)*ae],ne=y<0?10.5:11,[ye,Fe]=B(be,ne+E(fe,-.32,.32),y*(.64-.79*ae+E(fe,-.14,.14))),Se=E(fe,2.82,3.13);R(...de,ye,Se,Fe,.008,.002);for(let ze=0;ze<56*L;ze++){const ke=E(fe,.18,1);ft(l,de[0]+ke*(ye-de[0]),de[1]+ke*(Se-de[1]),de[2]+ke*(Fe-de[2]),E(fe,.3,2.95),ze*2.4,fe()*6.28,E(fe,.068,.145),Ct(fe,2).multiplyScalar(E(fe,.7,1.65)))}}}for(const y of[-1,1]){const P=Nt.a0+(y<0?1.7:1.1),[G,W]=B(be,P,y*(Nt.path+.14)),N=xe+.49;R(G,xe,W,G,N,W,.032,.019);for(let $=0;$<5;$++){const[K,ae]=B(be,P+E(O,-.35,.35),y*E(O,.5,1.02)),de=N+E(O,.08,y<0?.86:.49);R(G,N,W,K,de,ae,.014,.005),Y(K,de,ae,E(O,.18,.32),118,2,l,.115,void 0,O)}}const Ae=Je(3164),{from:Ke,to:St}=Ht.lane,Ye=zt(St,[St[0]-Ke[0],St[1]-Ke[1]]),jt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Vt=[];for(const[y,[P,G,W,N]]of jt.entries()){const[$,K]=B(Ye,-P,G),ae=W+E(Ae,-.04,.04);R($,0,K,$,ae,K,.078,.055);const de=y===1||y===3;if(de){Vt.push(new V($,ae,K));const ne=new O1(.055,7,-Math.PI/2);M.push(ne.rotateX(-Math.PI/2).translate($,ae,K))}for(let ne=0;ne<19;ne++){const ye=(ne<6?.15:.66)+Ae()*.61,Fe=N*E(Ae,.64,1.04),Se=Ct(Ae,2);de&&Se.multiplyScalar(ne<6?.71:.52),ft(c,$,ae,K,-ye,2.4*ne+y,.19*Math.sin(3*y+ne),Fe,Se)}}const Ft=Je(28002967);for(const{x:y,y:P,z:G}of Vt){const W=Ft()*Math.PI*2;for(let N=0;N<24;N++){const $=N/23,K=1.07+1.43*$+E(Ft,-.18,.18),ae=W+2.4*N+E(Ft,-.24,.24),de=E(Ft,-.5,.5),ne=E(Ft,.33,.435),ye=Ct(Ft,2).multiplyScalar(E(Ft,.37,.65));ye.r*=1+.37*$,ft(c,y,P,G,-K,ae,de,ne,ye)}}for(const y of[-1,1])for(const P of[1.3,2.2,4.7,5.6,6.5,7.4]){const[G,W]=B(Lt,P,y*.97);for(const N of[-.23,0,.23])for(let $=0;$<32;$++)ft(p,G+N*Lt.ax,.313,W+N*Lt.az,-E(Ae,.18,1.35),2.4*$,0,E(Ae,.25,.49),Ct(Ae,2).multiplyScalar($%4?1:2.4))}const yt=rn.trees[0],[st,Ut]=yt.point;R(st,0,Ut,st,1.55,Ut,.068,.044),Y(st,1.65,Ut,.65,820,1,l,.08),_.push({x:st,z:Ut,r:.14});const d0=(y=!1)=>_s([...[l,u,h,i,f,c,v,p,d,w,g,S].flatMap(P=>[P.mats,P.cols]),...y?[]:[_,F],x,b,M,A,D,k.idx]),y0=o.beds;for(let y=0;y<y0.length;y++){const P=y0[y];if(P.width<.3)continue;const[G,W]=ot(g0,P.x,P.z),N=G>.7&&G<2.2&&W<0&&W>-1.55,[$,K]=ot(be,P.x,P.z),de=P.lane==="elena-north"&&Math.abs($+2.86)<.12&&Math.abs(K)<2.42?d0(!0):P.lane==="cervantes"&&(N||Pa(P.x,P.z))?d0():void 0,ne=y0[y-1];ne&&ne.lane===P.lane&&Math.hypot(ne.x-P.x,ne.z-P.z)<.9;const ye=Math.floor(P.s/6.5)+(P.nx>0?100:0),Fe=Je(ye*7919+P.lane.length*31)(),Se=P.width;{const ze=Math.min(.42,Se*.55),ke=[new Te(.85,.8,.72),new Te(.75,.22,.42),new Te(.45,.3,.75),new Te(.9,.55,.08)][Math.floor(Je(ye*31+7)()*4)];Se>.8&&y%3===1&&Y(P.x,.45,P.z,Math.min(.5,Se*.4),180,0,l,.08),Y(P.x,.18,P.z,ze,150,0,l,.07,{col:()=>ke.clone().multiplyScalar(E(n,.8,1.1)),frac:.16,sc:f,size:.026})}{const ze=P.lane==="garden"?xe:0,ke=-P.nz,We=P.nx;if(y%2===0&&Se>.35){const _e=new Cs(1,12,6,0,Math.PI*2,0,Math.PI/2);_e.scale(Math.min(.6,Se*.6),.2+.06*z(),.45),_e.rotateY(Math.atan2(P.nx,P.nz)),_e.translate(P.x,ze+.08,P.z),b.push(_e);const Ze=Je(y*977+ye)();if(Ze<.5){const et=Math.min(.62,Se*.5)*E(z,.85,1.15);if(Y(P.x,ze+.14+et*.75,P.z,et,560,0,l,.095,z()<.35?{col:()=>new Te(.9,.86,.8),frac:.06,sc:f,size:.02}:void 0,z),P.lane==="elena-north"&&P.nx<0&&Math.abs(P.s-29.25)<.1){const rt=Je(2461),dt=new V(0,1,0);for(let it=0;it<Math.round(560*Math.sqrt(L));it++){const vt=E(rt,-.63,1),It=rt()*Math.PI*2,Ot=Math.sqrt(1-vt*vt),Yt=new V(Ot*Math.cos(It),vt,Ot*Math.sin(It)),t0=Yt.clone().multiplyScalar(.94*et);t0.multiplyScalar(.94+ee(t0,P.x));const zo=new V(P.x+t0.x,ze+.14+et*.75+.85*t0.y,P.z+t0.z);for(let L0=0;L0<4;L0++){const B0=It+2.4*L0,$o=Yt.clone().add(new V(.71*Math.cos(B0),E(rt,-.28,.68),.71*Math.sin(B0))).normalize();$s.setFromUnitVectors(dt,$o).multiply(new So().setFromAxisAngle(dt,rt()*Math.PI)),Bs.setScalar(E(rt,.082,.132)),u.add(Wa.compose(zo,$s,Bs),Ct(rt,1).multiplyScalar(E(rt,.72,1.62)))}}}}else if(Ze<.72){const et=Ze>.56,rt=Math.round(120*L);for(let dt=0;dt<rt;dt++){const it=z()*Math.PI*2,vt=Math.sqrt(z())*Math.min(.32,Se*.4),It=P.x+Math.cos(it)*vt,Ot=P.z+Math.sin(it)*vt,Yt=E(z,.5,.9)*(1-vt*.8),t0=new Te(E(z,.12,.2),E(z,.2,.28),E(z,.12,.18));ft(S,It,ze+.1,Ot,E(z,-.35,.35)+(vt>.2?.2:0),z()*6.3,E(z,-.3,.3),Yt,t0),et&&z()<.45&&ft(f,It+E(z,-.03,.03),ze+.1+Yt*.95,Ot+E(z,-.03,.03),z()*6,z()*6,z()*6,.022,new Te(E(z,.32,.42),E(z,.2,.26),E(z,.62,.78)))}}else{for(let rt=0;rt<16;rt++){const dt=rt/16*Math.PI*2+z()*.3,it=rt<5?E(z,.15,.4):E(z,.6,1.15),vt=new Te(E(z,.17,.22),E(z,.26,.32),E(z,.22,.27));ft(p,P.x,ze+.16,P.z,-it,dt,0,E(z,.75,1),vt)}_.push({x:P.x,z:P.z,r:.3})}}const De=Math.round(E(z,2,6)*L);for(let _e=0;_e<De;_e++){const Ze=Se/2+.16+Math.pow(z(),2)*.4,et=E(z,-.35,.35),rt=P.x-P.nx*Ze+ke*et,dt=P.z-P.nz*Ze+We*et;z()<.7?ft(w,rt,ze+.004,dt,-Math.PI/2+E(z,-.2,.2),z()*6.3,0,E(z,.025,.04),ro(z)):ft(g,rt,ze+.006,dt,-Math.PI/2+E(z,-.25,.25),z()*6.3,0,E(z,.05,.08),new Te(E(z,.45,.6),E(z,.3,.4),E(z,.12,.18)))}}if(Fe<.2){const ze=.75+.35*Je(ye*13)(),ke=new ns(.62,ze,Math.min(Se,.95)*.9);ke.lookAt(new V(P.nx,0,P.nz)),ke.translate(P.x,ze/2,P.z),x.push(ke);const We=340;for(let De=0;De<We*L;De++){const _e=n(),Ze=E(n,-.3,.3),et=Math.min(Se,.95)*.45,rt=_e<.35?E(n,-et,et):(_e<.7?-1:1)*(et-.002),dt=P.x-P.nz*Ze+P.nx*rt,it=P.z+P.nx*Ze+P.nz*rt,vt=_e<.35?ze-.002:E(n,.05,ze);ft(u,dt,vt,it,E(n,-1.5,1.5),n()*6.3,E(n,-1,1),.065*E(n,.8,1.2),Ct(n,1))}}else if(Fe<.62){if(y%2===0){const ze=Math.min(.55,Se*.55),ke=Fe<.52;Y(P.x,ze*.95,P.z,ze,160,0,l,.07,ke?{col:()=>new Te(E(n,.3,.4),E(n,.45,.55),E(n,.75,.9)),frac:.22,sc:f,size:.018}:{col:()=>new Te(.75,E(n,.02,.06),.04),frac:.08,sc:f,size:.025})}}else if(Fe<.8){if(y%2===0){const ze=Math.round(16*L);for(let ke=0;ke<ze;ke++){const We=n()*Math.PI*2,De=E(n,.3,1.1);ft(h,P.x+E(n,-.2,.2),E(n,.05,.3),P.z+E(n,-.2,.2),-De,We,0,E(n,.22,.38),Ct(n,0))}}}else if(Fe<.88&&y%6===0&&Se>.6){for(let ze=0;ze<3;ze++){const ke=ze/3*Math.PI*2+n(),We=E(n,.38,.5);Y(P.x+Math.cos(ke)*.22,We*.95+E(n,0,.25),P.z+Math.sin(ke)*.22,We,200,0,l,.075,{col:()=>new Te(.9,.86,.78),frac:.05,sc:f,size:.02})}_.push({x:P.x,z:P.z,r:.35})}else Y(P.x,.18,P.z,.3,90,0,l,.07);de==null||de()}const G0=(y,P=m)=>{const G=new us(y.map(([ye,Fe,Se])=>{const[ze,ke]=B(be,ye,Fe);return new V(ze,Se,ke)})),W=G.getLength(),N=y.length*3,$=10,K=new hs(G,N,1,$),ae=K.getAttribute("position"),de=K.getAttribute("normal"),ne=new V;for(let ye=0;ye<=N;ye++){const Fe=ye/N;G.getPointAt(Fe,ne);const Se=G.getUtoTmapping(Fe,Fe*W)*(y.length-1),ze=Math.min(y.length-2,Math.floor(Se)),ke=as.lerp(y[ze][3],y[ze+1][3],Se-ze);for(let We=0;We<=$;We++){const De=ye*($+1)+We,_e=ke*(1+.075*Math.sin(6*Math.PI*We/$+3*Fe));ae.setXYZ(De,ne.x+_e*de.getX(De),ne.y+_e*de.getY(De),ne.z+_e*de.getZ(De))}}return P.push(K),G},wt=Je(2538);for(let y=0;y<22;y++){const P=2.45-y*.228,[G,W]=B(be,-2.49+.01*P,P),N=E(wt,.275,.33);R(G,0,W,G,N,W,.022,.012,m),Y(G,N,W,.166,91,1,u,.061,void 0,wt);const[$,K]=B(be,-3.18+.01*P,P);R($,0,K,$,.145,K,.014,.007,m),Y($,E(wt,.135,.235),K,.17,48,1,l,.081,void 0,wt)}const T=Je(22032),[U,X]=B(be,-2.96,.36);for(let y=0;y<8;y++){const P=E(T,-3.05,-2.82),G=.045+y*.084,[W,N]=B(be,P,G),$=E(T,.68,.85)-.28*Math.abs(G-.38);R(U,0,X,W,$,N,.017,.006,m);for(let K=0;K<3;K++){const ae=.33+K*.23,[de,ne]=B(be,P+E(T,-.055,.078),G+E(T,-.045,.045)),ye=$*ae+.105;R(U+(W-U)*ae,$*ae,X+(N-X)*ae,de,ye,ne,.006,.002,m),Y(de,ye,ne,E(T,.112,.156),52,K===2?2:1,l,.084,void 0,wt)}}{((W,N,$,K,ae)=>{for(let de=0;de<ae*L;de++){const ne=z()*N,Fe=(z()<.5?-1:1)*($-.03-Math.pow(z(),3)*.4),Se=W.ox+W.ax*ne+W.cx*Fe,ze=W.oz+W.az*ne+W.cz*Fe;z()<.62?ft(w,Se,K+.006,ze,-Math.PI/2+E(z,-.45,.45),z()*6.3,E(z,-.3,.3),E(z,.04,.065),ro(z).multiplyScalar(E(z,.85,1.25))):ft(g,Se,K+.012,ze,-Math.PI/2+E(z,-.6,.6),z()*6.3,E(z,-.6,.6),E(z,.07,.11),new Te(E(z,.42,.58),E(z,.28,.38),E(z,.1,.16)))}})(Gt,Zt,gt,tt,64);const P=Je(60613);((W,N,$,K,ae,de)=>{for(let ne=0;ne<de;ne++){const ye=E(P,N,$),Se=(ne%2===0?-1:1)*(K-E(P,.28,.8)),ze=Math.round(E(P,7,15));for(let ke=0;ke<ze;ke++){const We=Math.pow(P(),.7)*E(P,.16,.32),De=P()*Math.PI*2,_e=ye+Math.cos(De)*We*1.6,Ze=Math.max(-K+.22,Math.min(K-.22,Se+Math.sin(De)*We)),et=W.ox+W.ax*_e+W.cx*Ze,rt=W.oz+W.az*_e+W.cz*Ze;if(P()<.72)ft(w,et,ae+.006+ke*4e-4,rt,-Math.PI/2+E(P,-.3,.3),P()*6.3,E(P,-.25,.25),E(P,.075,.11),ro(P).multiplyScalar(E(P,1,1.3)));else{const it=P()<.5?new Te(E(P,.5,.62),E(P,.33,.42),E(P,.1,.15)):new Te(E(P,.32,.42),E(P,.2,.26),E(P,.08,.12));ft(g,et,ae+.02,rt,-Math.PI/2+E(P,-.7,.7),P()*6.3,E(P,-.9,.9),E(P,.11,.16),it)}}}})(Gt,1,Zt-.3,gt,tt,3)}for(const y of o.climbers){const P=y.q[0]-y.p[0],G=y.q[1]-y.p[1],W=Math.hypot(P,G);if(W<1)continue;const N=P/W,$=G/W,[K,ae]=C0(...y.p),de=K>29&&K<29.6&&ae<-1.7&&ae>-2.1,ne=K>8&&K<26.1&&Math.abs(ae)<2.3||de?d0():void 0,[ye,Fe]=ot(be,...y.p),Se=Math.hypot(ye+3.384,Fe-2.459)<.05&&Math.abs(W-17.1)<.05&&Math.abs(y.top-1.95)<.01,ze=Math.max(1,Math.floor(W/3.2));for(let ke=0;ke<ze;ke++){if(n()>.8&&y.base===void 0)continue;const We=(ke+.5)*(W/ze)+(y.base===void 0?E(n,-.6,.6):0),De=y.base===void 0?E(n,1.4,2.6):W,_e=y.p[0]+N*(y.stemAt??We)+y.n[0]*.12,Ze=y.p[1]+$*(y.stemAt??We)+y.n[1]*.12;if(a(_e,Ze,.05))continue;const et=Se&&ke===0?d0():void 0,rt=0;R(_e-y.n[0]*.06,rt,Ze-y.n[1]*.06,_e-y.n[0]*.04,y.top*.7,Ze-y.n[1]*.04,.045,.028);for(let it=0;it<2;it++){const vt=E(n,-.5,.5);n(),R(_e-y.n[0]*.04,y.top*.45,Ze-y.n[1]*.04,_e+N*vt-y.n[0]*.03,y.top-E(n,.3,.6),Ze+$*vt-y.n[1]*.03,.018,.01)}const dt=Math.round(De*62*L);for(let it=0;it<dt;it++){const vt=E(n,-.5,.5)*De,It=Math.pow(n(),.7),Ot=y.top+.2-It*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(vt*1.4));if(Ot<.25)continue;const Yt=.08+E(n,0,.3)*(1-It*.6)+(Ot>y.top-.25?E(n,-.35,.05):0),t0=E(n,.14,.26),zo=n(),L0=Math.round(E(n,14,26)),B0=ro(n);zo<.25&&B0.setRGB(E(n,.42,.55),E(n,.01,.03),E(n,.08,.14));for(let $o=0;$o<L0+14;$o++){const Qa=E(n,-1,1)*t0,y1=E(n,-1,.6)*t0,en=E(n,-.4,1)*t0,oa=y.p[0]+N*(We+vt+Qa)+y.n[0]*(Yt+en),ms=Ot+y1,sa=y.p[1]+$*(We+vt+Qa)+y.n[1]*(Yt+en);if(!(ms<.15)&&!(a(oa,sa,-.05)&&ms<2))if($o<L0){const M1=B0.clone().multiplyScalar(E(n,.8,1.15));ft(i,oa,ms,sa,n()*6,n()*6,n()*6,E(n,.045,.07),M1)}else ft(l,oa,ms,sa,n()*6,n()*6,n()*6,E(n,.08,.12),Ct(n,1))}}for(const it of[1.2,2,2.8]){if(y.base!==void 0||it>y.top-.15||it<rt+.3)continue;const vt=y.p[0]+N*We+y.n[0]*.035,It=y.p[1]+$*We+y.n[1]*.035;k.obox(vt,It,N,$,De+.4,.008,it-.004,it+.004)}et==null||et(),F.push({x:_e,z:Ze,kind:"cicada"})}if(Se){const ke=Je(2203),We=Je(22033),De=(_e,Ze,et=!1)=>{const rt=G0(_e.map(([dt,it],vt)=>{const[It,Ot]=ot(be,y.p[0]+N*dt+y.n[0]*.094,y.p[1]+$*dt+y.n[1]*.094);return[It,Ot,it,Ze*.77**vt]}));for(let dt=1;dt<_e.length;dt++)if(!(_e[dt][1]<.9))for(let it=0;it<4;it++){const vt=rt.getPoint((dt-1+(it+.85)/4)/(_e.length-1)),It=(it%2?-1:1)*E(We,.065,.19),Ot=E(We,.032,.125),Yt=vt.clone().add(new V(N*It+y.n[0]*Ot,E(We,-.14,.09),$*It+y.n[1]*Ot));R(vt.x,vt.y,vt.z,Yt.x,Yt.y,Yt.z,.004,.0015,m);for(let t0=0;t0<Math.round(17*L);t0++){const{x:zo,y:L0,z:B0}=vt.clone().lerp(Yt,ke());et&&t0%5===0&&ft(i,zo,L0,B0,ke()*6,ke()*6,ke()*6,.063,ro(ke)),ft(l,zo,L0,B0,E(ke,.2,2.9),ke()*6.28,ke()*6.28,E(ke,.082,.153),Ct(ke,1).multiplyScalar(E(ke,.4,.95)))}}};De([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),De([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),De([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),De([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),De([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),De([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),De([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),De([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),De([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),De([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),De([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}ne==null||ne()}const H=(y,P,G,W,N)=>{if(a(y,P,.3))return;const $=Je(Math.round(y*1009+P*1709)),K=Je(Math.round(P*1777+y*379)),ae=new V(y+E($,-.14,.14),G*.49,P+E($,-.14,.14));R(y,0,P,ae.x,ae.y,ae.z,.16,.11);const de=N?6:5;for(let ne=0;ne<=de;ne++){const ye=ne*2*Math.PI/de+E($,-.25,.25),Fe=ne===de?0:W*E($,.36,.52),Se=new V(y+Math.cos(ye)*Fe,G*(ne===de?.87:E($,.65,.78)),P+Math.sin(ye)*Fe);R(ae.x,ae.y,ae.z,Se.x,Se.y,Se.z,.084,.043);for(let ze=0;ze<6;ze++){const ke=ye+ze*2.4,We=W*E($,.11,.27),De=Se.clone().add(new V(We*Math.cos(ke),W*E($,-.025,.21),We*Math.sin(ke)));R(Se.x,Se.y,Se.z,De.x,De.y,De.z,.034,.012);const _e=W*E($,.14,.21);se(De.x,De.y,De.z,_e*.82,.84);for(let Ze=0;Ze<18;Ze++){const et=Ze*2.4+ke,rt=(Ze+.5)/9-1,dt=Math.sqrt(1-rt*rt),it=new V(Math.cos(et)*dt,rt*.84,Math.sin(et)*dt).multiplyScalar(_e),vt=De.clone().addScaledVector(it,.53),It=De.clone().add(it);R(De.x,De.y,De.z,It.x,It.y,It.z,.011,.004);for(let Ot=0;Ot<Math.ceil(6+6*L);Ot++){const Yt=It.clone().lerp(vt,K()*.42);ft(l,Yt.x,Yt.y,Yt.z,E(K,.55,2.25),Math.PI/2-et+E(K,-1.35,1.35),E(K,-.75,.75),E(K,.1,.18),Ct(K,ze%3===0?2:0))}}}}_.push({x:y,z:P,r:.3}),F.push({x:y,z:P,kind:"cicada"})},oe=(y,P,G)=>{const W=y+E(n,-.4,.4),N=P+E(n,-.4,.4);R(y,0,P,W,G,N,.26,.2,A),R(W,G-.6,N,W,G+.15,N,.3,.34,A);const $=26;for(let K=0;K<$;K++){const ae=K%3===0,de=ae?E(n,.35,.75):E(n,-.45,.1),ne=K*2.399+n()*.25;ft(v,W,G+(ae?.12:0),N,de,ne,E(n,-.15,.15),(ae?.75:1)*E(n,.9,1.15),Ct(n,2))}_.push({x:y,z:P,r:.35})},J=(y,P,G)=>{R(y,0,P,y,G*.3,P,.12,.1);const W=new c0(.06,.5,G-.7,10,6),N=W.getAttribute("position");for(let K=0;K<N.count;K++){const ae=N.getY(K)/(G-.7)+.5,de=Math.sin(Math.min(1,(1-ae)*1.25)*Math.PI*.5)*.5+.04,ne=Math.atan2(N.getZ(K),N.getX(K)),ye=de*(.9+.15*Math.sin(ne*5+ae*9));N.setXYZ(K,Math.cos(ne)*ye,N.getY(K),Math.sin(ne)*ye)}W.computeVertexNormals(),W.translate(y,.7+(G-.7)/2,P),x.push(W);const $=Math.round(1700*L);for(let K=0;K<$;K++){const ae=n(),de=.6+ae*(G-.6),ne=.55*Math.sin(Math.min(1,(1-ae)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,ye=n()*Math.PI*2;ft(u,y+Math.cos(ye)*ne,de,P+Math.sin(ye)*ne,E(n,-1.2,0),ye+Math.PI/2,E(n,-.5,.5),E(n,.13,.18),Ct(n,1))}},[te,ce]=B(be,-2.93,-.24);if(!a(te,ce,.3)){const y=Je(22031);G0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),G0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const P=Je(22034);for(const G of[-1,1]){const W=G<0?-.88:.36,N=G<0?2.24:2.56;for(let $=0;$<5;$++){const K=E(y,-3.05,-2.42),ae=G*(.32+$*.29),de=E(y,2.71,3.16),ne=G0([[-2.86,W,N,.033],[(K-2.86)/2,W*.45+ae*.55,N+(de-N)*.37,.021],[K,ae,de,.008]]),[ye,Fe]=B(be,K,ae);Y(ye,de,Fe,E(y,.26,.41),162,1,l,.155,void 0,P);const Se=ne.getPoint(.64),[ze,ke]=B(be,K+.115,ae+G*.09),We=Math.max(2.45,de-.28);R(Se.x,Se.y,Se.z,ze,We,ke,.014,.003,m),Y(ze,We,ke,E(y,.124,.195),59,1,l,.14,void 0,P)}}}H(-149.3,37,4.6,2.6,!0),H(-147.2,42.8,4.2,2.4,!0),H(-168.46,11.7,6,3.4,!1),H(-163,15.9,5.2,3,!1),H(-175.35,7,4.4,3,!0),H(-157.2,61.8,4,2.2,!0),H(-139,47,5,3,!1),H(-166.5,79.7,4.2,2.4,!0);const le=d0();oe(-188.4,75.6,9),le();for(const[y,P,G]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])oe(y,P,G);for(const[y,P,G]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])J(y,P,G);const ue=(y,P,G)=>{for(let N=0;N<34;N++){const $=N/34,K=.15+$*1.15,ae=new Te(E(n,.1,.14),E(n,.2,.25),E(n,.15,.19));ft(p,y,.04,P,-K,N*2.399+n()*.2,0,G*(1.05-$*.45)*E(n,.9,1.1),ae)}_.push({x:y,z:P,r:.35*G+.2})},ve=(y,P,G=1)=>{for(let W=0;W<12;W++){const N=n()*6.3,$=E(n,.1,.6);R(y,0,P,y+Math.sin(N)*Math.sin($)*.5*G,Math.cos($)*.5*G,P+Math.cos(N)*Math.sin($)*.5*G,.012*G,.01*G),ft(p,y+Math.sin(N)*Math.sin($)*.5*G,Math.cos($)*.5*G,P+Math.cos(N)*Math.sin($)*.5*G,-$-.2,N,E(n,-.3,.3),E(n,.5,.75)*G,Ct(n,0))}for(let W=0;W<4;W++){const N=y+E(n,-.25,.25),$=E(n,.85,1.1)*G,K=P+E(n,-.25,.25);R(y,0,P,N,$,K,.009*G,.005*G),ft(f,N,$,K,0,n()*6,1.4,.06,new Te(.8,.28,.03))}_.push({x:y,z:P,r:.4})};oe(-169.9,11.6,5.4),oe(-169.7,28.4,4.3),ve(-178.87,26.5,2.4),ve(-178.15,26.19,2.1),ve(-172.2,28.4),ue(-178,28.1,.75),ue(-183.1,12.5,.9),ue(-169.4,12.2,.7);const C=(y,P,G,W,N,$,K=0)=>{const ae=Math.hypot(G-y,W-P),de=(G-y)/ae,ne=(W-P)/ae,ye=new ns(ae-K,N-.08,$-.1);ye.rotateY(-Math.atan2(ne,de)),ye.translate((y+G-K*de)/2,(N-.08)/2,(P+W-K*ne)/2),x.push(ye);const Fe=Math.round(ae*$*260*L);for(let Se=0;Se<Fe;Se++){const ze=E(n,0,ae-K),ke=n();let We=E(n,-.5,.5)*$,De=E(n,.05,N);ke<.4?De=N+E(n,-.04,.02):We=(ke<.7?-.5:.5)*$+E(n,-.03,.03),ft(u,y+de*ze-ne*We,De,P+ne*ze+de*We,E(n,-1.5,1.5),n()*6.3,E(n,-1,1),.07*E(n,.8,1.2),Ct(n,1))}for(let Se=.3;Se<ae-K;Se+=.6)_.push({x:y+de*Se,z:P+ne*Se,r:$*.5+.05})};for(const[y,P,G]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){C(...B(Rt,y,1.23),...B(Rt,P,1.23),G,.59);for(let W=y+.28;W<P;W+=.47){const[N,$]=B(Rt,W,1.11);Y(N,G-.1,$,.24,95,0,l,.072,{col:()=>new Te(.36,.45,.84),frac:.24,sc:f,size:.043})}}for(const y of[-1,1]){const P=B(Lt,-.3,y*1.6),G=B(Lt,-3.7,y*1.6);C(...P,...G,y>0?1.1:.74,.68)}C(Oe.x0+.6,Oe.z1-.55,Oe.x1-2.2,Oe.z1-.55,.85,.7),C(Oe.x0+.5,Oe.z0+.8,Oe.x0+.5,Oe.z1-2.6,.95,.7),C(Oe.x0+1.2,Oe.z0+.5,Oe.x1-3,Oe.z0+.5,.8,.6);{const y=Math.round(9e3*L);for(let P=0;P<y;P++){const G=E(n,Oe.x0+.9,Oe.x1-.3),W=E(n,Oe.z0+.9,Oe.z1-1);if(Ta(G,W))continue;const N=new Te(E(n,.05,.1),E(n,.12,.2),E(n,.025,.045));ft(d,G,0,W,E(n,-.35,.35),n()*6.3,E(n,-.3,.3),E(n,.06,.11),N)}}for(const y of rn.trees.slice(1)){const[P,G]=y.point;R(P,0,G,P,y.trunk+.54,G,.065,.04),Y(P,y.trunk+y.crownHeight/2,G,y.crown/2,960,1,l,.076),_.push({x:P,z:G,r:.15})}for(const y of O0.cypresses)J(y.at[0],y.at[1],y.height);for(const y of cs.planters){const P=(y.o[0]+y.o[1])/2;C(...B(g0,y.s[0],P),...B(g0,y.s[1],P),y.planting.height,.34);for(let G=y.s[0]+.2;G<y.s[1];G+=.37){const[W,N]=B(g0,G,P);Y(W,E(Ae,1.14,1.38),N,.245,126,0,l,.068,{col:()=>new Te(.85,.15,.025),frac:.12,sc:f,size:.044})}}for(const y of Us){const[P,G,W,N]=y;for(let $=0;$<3800*L;$++){const K=n(),ae=n(),de=ne=>(1-ae)*(P[ne]+(G[ne]-P[ne])*K)+ae*(N[ne]+(W[ne]-N[ne])*K);ft(d,de(0),.098,de(1),E(n,-.38,.38),n()*6.28,0,E(n,.035,.076),Ct(n,2))}}for(const y of[-1,1]){const[P,G]=B(Et,-1.55,y*1.34);for(let $=0;$<24;$++)ft(h,P,tt+.08,G,-E(Ae,.14,.83),$*2.4,0,E(Ae,.65,1.42),Ct(Ae,0));const[W,N]=B(Et,r0-1.65,y*.83);k.obox(W,N,1,0,.013,.013,2.82,3.46),Y(W,2.78,N,.36,325,1,l,.075);for(let $=0;$<6;$++){const K=$*2.39;for(let ae=0;ae<11;ae++)ft(l,W+Math.cos(K)*.22,2.73-ae*.05,N+Math.sin(K)*.22,2.1,K+ae,0,.135,Ct(Ae,0))}}oe(-122.57,81.95,7.1),H(-138.07,82.45,4.3,2.2,!0),H(-142.07,86.45,5.7,3.4,!1),H(-139.07,98.45,5.5,2.6,!1);for(const[y,P]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ve(y,P,2.6);C(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const P=y/32,G=-138.39+P*3.68,W=90.36+P*8.22;Y(G,E(Ae,1.27,1.48),W,E(Ae,.21,.32),90,1,l,.085,{col:()=>new Te(.71,.024,.04),frac:.085,sc:f,size:.057})}C(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)Y(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,l,.08,{col:()=>new Te(.71,.024,.04),frac:.09,sc:f,size:.055});C(-135.95,83.3,-125,82.1,1.15,.65),C(-124.9,82.1,-118.3,83.5,1.14,.69),C(-118.2,86.22,-117.1,93.57,1.04,.85),C(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,P]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ve(y,P,2.38);H(-112.4,84.9,5.7,3.3,!1),oe(-111.8,89.3,8.7),J(-115.2,86.8,5.4);const q=Je(23612202);for(const y of[-1,1]){const P=(K,ae,de)=>{const[ne,ye]=B(be,Nt.a0+K,y*ae);return[ne,xe+de,ye]},G=P(.58,1.18,0),W=P(.26,1.09,1.19),N=P(.205,.99,2.28);R(...G,...W,.031,.019),R(...W,...N,.019,.013);const $=y>0?6:3;for(let K=0;K<$;K++){const ae=.24+.77*K/($-1),de=y>0&&(K===2||K===4||K===5),ne=P(.095,ae+.08,2.47+q()*.055),ye=P(-.21,ae,de?2.74+q()*.26:2.45+q()*.12);R(...N,...ne,.01,.007),R(...ne,...ye,.007,.004);const Fe=P(-.25,ae-.08,ye[1]-xe-.16);R(...ye,...Fe,.004,.002);for(const[Se,ze]of[[ne,ye],[ye,Fe]])for(let ke=0;ke<29*L;ke++){const We=q(),De=Se[0]+We*(ze[0]-Se[0]),_e=Se[1]+We*(ze[1]-Se[1]),Ze=Se[2]+We*(ze[2]-Se[2]);ft(l,De,_e,Ze,q()*3,ke*2.4,q()*6,E(q,.064,.125),Ct(q,1).multiplyScalar(E(q,.78,1.68))),de&&ke%4===0&&ft(i,De,_e,Ze,q()*6,q()*6,q()*6,.078,ro(q))}}}const re=Je(2361),pe=(y,P,G=.065)=>{const[W,N]=B(be,Nt.a1-G,y);return[W,xe+P,N]},Q=pe(-.74,.65),ge=pe(-.49,1.06);R(...pe(-1.09,0,.2),...Q,.026,.018),R(...Q,...ge,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const P=pe(y*.78-.13,E(re,1.43,1.89)),G=pe(y,E(re,1.94,2.24),.1);R(...ge,...P,.008,.005),R(...P,...G,.005,.002);for(let W=0;W<42*L;W++){const N=re(),$=P[0]+N*(G[0]-P[0]),K=P[1]+N*(G[1]-P[1]),ae=P[2]+N*(G[2]-P[2]);ft(l,$,K,ae,re()*3,W*2.4,re()*6,E(re,.055,.098),Ct(re,1))}}const Ee=(y,P,G,W,N,$,K)=>{const ae=P<0||y<0,de=ae?.138:.385,ne=Je(K),ye=new ss(1,3),Fe=ye.getAttribute("position"),Se=De=>Math.sign(De)*Math.pow(Math.abs(De),ae?.47:.86),ze=de+N*.42;for(let De=0;De<Fe.count;De++){const _e=Fe.getX(De),Ze=Fe.getY(De),et=Fe.getZ(De),rt=Math.sin(8*_e+4*Ze+12*et+K),dt=P+W*Se(et),[it,vt]=B(Ye,-y+G*Se(_e)+.0101*dt,dt);Fe.setXYZ(De,it,ze+N*Se(Ze)*(.58+.045*rt),vt)}ye.computeVertexNormals(),x.push(ye);const ke=new V,We=new V;for(let De=0;De<$*L;De++){const _e=3*Math.floor(ne()*Fe.count/3);if(ke.fromBufferAttribute(Fe,_e).lerp(We.fromBufferAttribute(Fe,_e+1),ne()),ke.lerp(We.fromBufferAttribute(Fe,_e+2),1-Math.sqrt(ne())),ke.y<(ae?.198:de+.004))continue;const Ze=as.smoothstep(ke.y,ze,de+N),et=Ct(ne,1).multiplyScalar(E(ne,.65,1.28)+.46*Ze);ae||et.multiplyScalar(.68),et.r*=1.18+.3*Ze,ft(u,ke.x,ke.y,ke.z,E(ne,.25,1.82),De*2.4,ne()*6.28,E(ne,.036,ae?.063:.074),et)}};Ee(1.128,-1.347,.162,.382,.235,2950,28001),Ee(1.38,-1.128,.205,.161,.224,1820,28002),Ee(1.17,1.27,.16,.22,.13,400,29671),Ee(1.46,1.55,.21,.18,.16,460,29672),Ee(1.23,1.91,.19,.22,.19,510,29673);for(const[y,P]of[.22,.24,.2,.23,.25,.21,.23].entries())Ee(-1.15,-1.35+.446*y,.132,.26,P,610,21970+y);const qe=Je(2197),he=Je(2799),we=[],Me=(y,P,G)=>{const[W,N]=B(Ye,y+.0101*P,P);return new V(W,G,N)},Re=(y,P,G)=>{R(y.x,y.y,y.z,P.x,P.y,P.z,G?.005:.009,.002,G?M:we);const W=new V,N=Math.round((G?16:24)*L);for(let $=0;$<N;$++){W.lerpVectors(y,P,.09+.91*($+1)/N);const K=G?E(he,.22,1.44):E(he,1.32,2.68),ae=G?E(he,.031,.068):E(he,.075,.148),de=Ct(he,1).multiplyScalar(E(he,.54,1.26));G?de.multiply(new Te(1.74,1.11,1.44)):de.multiply(new Te(1.48,1.23,1.06)),ft(G?u:l,W.x,W.y,W.z,K,2.4*$,he()*6.28,ae,de)}};for(let y=0;y<28;y++){const P=-1.53+y*.112,G=Me(1.15,P,.115),W=Me(E(qe,1.1,1.19),P,E(qe,.19,.28));R(G.x,G.y,G.z,W.x,W.y,W.z,.014,.009);for(let N=0;N<6;N++){const $=Me(E(qe,1.01,1.3),P+E(qe,-.096,.096),E(qe,.34,.43)+.027*Math.cos(y*.45));Re(W,$,!0)}}const je=y=>G0(y.map(([P,G,W,N])=>{const $=Me(P,G,W),[K,ae]=ot(be,$.x,$.z);return[K,ae,W,N]}),we),$e=[je([[1.61,-.79,.1,.067],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),je([[1.63,-.97,.1,.043],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])],Ve=Je(21972799);for(const[y,P]of $e.entries()){const G=y===0?11:31;for(let W=0;W<G;W++){const N=P.getPointAt((y===0?.59:.38)+(y===0?.41:.62)*W/(G-1)),[$,K]=ot(Ye,N.x,N.z),ae=Me(E(qe,1.38,1.66),K+E(qe,-.13,.13),N.y+E(qe,-.33,.26));Re(N,ae,!1);const de=N.clone().lerp(ae,.64);Re(de,Me($-.0101*K-.12,K+E(qe,-.16,.16),ae.y+.14),!1);const ne=2+Math.floor(4*Ve());for(let ye=0;ye<ne;ye++){const Fe=N.clone().lerp(ae,E(Ve,.22,.98)),Se=Me(E(Ve,1.26,1.62),K+E(Ve,-.12,.12),Fe.y+E(Ve,-.23,.09));Re(Fe,Se,!1)}}}const at=[l.build("leaves"),u.build("hedge-leaves"),h.build("big-leaves"),i.build("bougainvillea"),f.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),g.build("dry-leaves"),S.build("herbs"),pt.build("elena-straps")];if(k.vertexCount){const y=new Xe(k.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of at)y&&r.add(y);const Ue=(y,P,G)=>{if(!y.length)return;const W=yo(y),N=new Xe(W,P);N.castShadow=!0,N.receiveShadow=!0,N.name=G,r.add(N)};return Ue(M,e.bark,"trunks"),m.length&&Ue(m,Ns(new Te(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ue(we,Ns(new Te(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ue(A,e.palmBark,"palm-trunks"),Ue(D,e.foliageCore,"hedge-cores"),Ue(x,e.foliageCore,"foliage-cores"),Ue(b,e.soilMound,"soil-mounds"),{group:r,obstacles:_,emitters:F}}function yo(e){const o=[],t=[],a=[],s=[];for(const n of e){const l=(n.index,n),u=o.length/3,h=l.getAttribute("position"),i=l.getAttribute("normal"),f=l.getAttribute("uv");for(let c=0;c<h.count;c++)o.push(h.getX(c),h.getY(c),h.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),f?a.push(f.getX(c),f.getY(c)):a.push(0,0);if(l.index)for(let c=0;c<l.index.count;c++)s.push(l.index.getX(c)+u);else for(let c=0;c<h.count;c++)s.push(u+c);n.dispose()}const r=new k0;return r.setAttribute("position",new Pt(o,3)),r.setAttribute("normal",new Pt(t,3)),r.setAttribute("uv",new Pt(a,2)),r.setIndex(o.length/3>65535?new Fn(s,1):new Nn(s,1)),r.computeBoundingSphere(),r}let Xt=[],Go=[];function E0(e,o,t,a,s=28){const r=new Un(e.map(([n,l])=>new _t(n,l)),s);return r.translate(o,t,a),r}function ja(e,o,t=0){for(const a of x0)if(ao(a,e,o).d<=a.hw+t)return!0;for(const a of Kt)if(s0(a,e,o,t))return!0;return e>Oe.x0-t&&e<Oe.x1+t&&o>Oe.z0-t&&o<Oe.z1+t}function Dc(){const e=[];for(const t of x0)for(const a of Si(t,t.front))e.push([o0(a)]);e.push([o0(At(be,-2.6,a0+.01,-Ge-.3,Ge+.3))]);for(const{side:t,bays:a}of Uo)for(const s of a)e.push([o0(At(be,s-ko/2-.04,s+ko/2+.04,t*(Ge+.25),t*(Ge+fs+.12)))]);e.push([o0(At(be,Dt.a0,Dt.a1,-Dt.hw,Dt.hw))]),e.push([o0(At(be,Nt.a0-.01,Nt.a1+.3,-1.7-.32,Nt.hw+.32))]),e.push([o0(At(Gt,-1,Zt+1.05,-gt-.3,gt+.3))]),e.push([o0([[Oe.x0,Oe.z0],[Oe.x1,Oe.z0],[Oe.x1,Oe.z1],[Oe.x0,Oe.z1]])]);for(const t of Us)e.push([o0(t)]);e.push([o0(Zn)]),e.push([o0(At(vs,-.4,4.55,-.6,.6))]),e.push([o0(At(Et,-1.2,r0+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([o0(o)]),e}function o0(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function Cn(e,o,t){for(const a of e){if(!F0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)F0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function no(e){return(o,t,a,s,r,n,l)=>{const u=(t+a)/2,h=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*h,f=e.p[1]+e.d[1]*u+e.n[1]*h;o.obox(i,f,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,l)}}function Tc(e,o,t,a,s,r){const n=(v,p)=>[o.p[0]+o.d[0]*v+o.n[0]*p,o.p[1]+o.d[1]*v+o.n[1]*p],l=n(t,.02),u=n(a,.02),h=n(a,r),i=n(t,r),f=s-r*.38;e.awning.quad([l[0],s,l[1]],[i[0],f,i[1]],[h[0],f,h[1]],[u[0],s,u[1]]),e.awning.quad([i[0],f,i[1]],[i[0],f-.2,i[1]],[h[0],f-.2,h[1]],[h[0],f,h[1]]);const c=no(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,f-.02,f)}function Cc(e,o,t,a,s){const r=no(o),n=s/2;U0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const p of[t-n+.1,t,t+n-.1])r(e.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let p=t-n+.04;p<=t+n-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(e.timber,t+p*n-.035,t+p*n+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)r(e.ironB,t+p*n-.009,t+p*n+.009,d-.009,d+.009,a,a+.95)}const l=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=a+2.55,h=l(t-n-.15,0),i=l(t+n+.15,0),f=l(t+n+.15,1.15),c=l(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],u-.42,c[1]],[f[0],u-.42,f[1]],[i[0],u,i[1]],[h[0],u,h[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([h[0],u-.05,h[1]],[i[0],u-.05,i[1]],[f[0],u-.46,f[1]],[c[0],u-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,u-.5,u-.42);for(const p of[-1,1])r(e.timberDark,t+p*(n+.05)-.05,t+p*(n+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,t+p*(n+.05)-.04,t+p*(n+.05)+.04,0,.08,u-1.1,u-.42)}function Gc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new Xs(e);return t.colorSpace=Ha,t.anisotropy=4,Qe({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ma(e,o,t,a,s=e.pane){const r=a-.51,[n,l]=B(o,t,0);for(const u of[-.077,.077])for(const h of[-.077,.077])Ne(e.ironB,o,t+u-.006,t+u+.006,h-.006,h+.006,r,r+.245);if(o===be){Xt.push(E0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,l));for(const[f,c]of[[.252,.132],[.28,.084],[.345,.019]])Xt.push(new mo(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+f,l));const u=At(o,t-.074,t+.074,-.074,.074);for(let f=0;f<u.length;f++){const[c,v]=u[f],[p,d]=u[(f+1)%u.length];s.quad([c,r,v],[p,r,d],[p,r+.244,d],[c,r+.244,v])}e.ironB.horizontal(At(o,t-.083,t+.083,-.083,.083),r+.244,!1);let h=At(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[f,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=At(o,t-f,t+f,-f,f);for(let p=0;p<4;++p){const d=(p+1)%4;e.ironB.quad([h[p][0],i,h[p][1]],[h[d][0],i,h[d][1]],[v[d][0],r-c,v[d][1]],[v[p][0],r-c,v[p][1]])}h=v,i=r-c}e.ironB.horizontal(h,i,!1)}else Ne(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Ne(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),Xt.push(E0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,l)),o===be?Xt.push(E0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,l)):Xt.push(E0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,l))}function Gn(e,o,t,a,s,r,n,l){const u=[o.d[0]*Math.cos(n)*l+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*l+o.n[1]*Math.sin(n)],h=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,f=h+u[0]*(a/2),c=i+u[1]*(a/2),v=[u[0]*l,u[1]*l];e.timber.obox(f,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(f,c,v[0],v[1],a,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(f+u[0]*p*(a/2-.025),c+u[1]*p*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let p=s+.08;p<r-.08;p+=.055)e.timber.obox(f,c,v[0],v[1],a-.08,.026,p,p+.035)}function l0(e,o,t,a,s,r,n,l=e.timber){o(l,t,t+.05,n,n+.035,s,r),o(l,a-.05,a,n,n+.035,s,r),o(l,t,a,n,n+.035,s,s+.06),o(l,t,a,n,n+.035,r-.06,r);for(let h=s+.08;h<r-.08;h+=.055)o(l,t+.04,a-.04,n+.005,n+.035-.004,h,h+.035)}function Hs(e,o,t,a,s,r,n,l=!1){const u=a/2+.06,h=.016,i=l?-.005:.01;for(let f=t-u+.05;f<=t+u-.04;f+=.105)o(e.ironG,f-h/2,f+h/2,n-h,n,s-.02,r+.02);for(const f of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-u,t+u,n-h*1.4,n+.004,f-.012,f+.012),o(e.ironG,t-u-.01,t-u+.01,i,n,f-.01,f+.01),o(e.ironG,t+u-.01,t+u+.01,i,n,f-.01,f+.01);if(l)for(const f of[t-u,t+u])o(e.ironG,f-.008,f+.008,n-h,n,s-.02,r+.02);else for(let f=s+.2;f<r-.1;f+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,n,f-.008,f+.008),o(e.ironG,t+u-.008,t+u+.008,.02,n,f-.008,f+.008);o(e.painted,t-u-.08,t+u+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,n+.05,s-.1,s-.03)}let Rs=[];function w1(e,o,t,a){e({obox:(r,n,l,u,h,i,f)=>Rs.push([r,n,f,a])},o-.01,o+.01,0,.002,t,t+.01)}function U0(e,o,t,a,s,r){const n=a/2;w1(o,t,s-.11,n+.08);const l=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,l,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,l,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,l,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,l-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,l+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,l-.02,s-.11,s-.06)}function Ic(e,o,t,a,s){const r=a/2,n=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-r,t+r,-.04,0,0,n);const u=a>1.15?2:1,h=a/u;for(let i=0;i<u;i++){const f=t-r+i*h;for(let c=0;c<3;c++){const v=.18+c*.64;o(l,f+.09,f+h-.09,0,.022,v,v+.52)}o(e.ironB,f+h*(i===0?.85:.15)-.015,f+h*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),w1(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function x1(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function Fa(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function qc(e,o,t){const a=no(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,l=Yn.some(({facade:h})=>[o.p,o.q].every(([i,f])=>h.some(([c,v])=>Math.hypot(i-c,f-v)<.001))),u=o.H>4.5;for(let h=0;h<r;h++){const i=n*(h+.5),f=t(),c=f<.62&&t()<.55;!l&&f<.62?(U0(e,a,i,.8,1,2),c?(l0(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),l0(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(l0(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),l0(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!l&&f<.8&&(U0(e,a,i,.5,1.45,1.95),Hs(e,a,i,.5,1.45,1.95,.1)),u&&t()<.85&&(U0(e,a,i,.8,3.55,4.75),t()<.5?(l0(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),l0(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(l0(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),l0(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&x1(e,a,i+.9,.3)}s>3&&t()<.6&&Fa(e,a,s-.25,o.H)}function Rc(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function _c(e,o,t,a){U0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function Lc(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,l=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:l,hanging:!1})}function Wc(e,o,t,a,s,r){const{at:n,y:l}=Gs.lamp,u=l-.12,h=l+.27,i=no(o),f=(M,m,A)=>[o.p[0]+o.d[0]*(n+M)+o.n[0]*m,A,o.p[1]+o.d[1]*(n+M)+o.n[1]*m],[c,,v]=f(0,r,u);i(e.ironB,n-.05,n+.05,0,.025,u-.32,u-.035),i(e.ironB,n-.014,n+.014,.022,r+.012,u-.109,u-.085);const p=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([M,m])=>new V(...f(0,M,u+m)));Xt.push(new hs(new us(p),24,.011,6,!1)),Xt.push(E0([[.016,0],[.025,.015],[.025,.057],[.044,.079]],c,u-.104,v));const d=new He,x=(M,m)=>[f(-M,r-M,m),f(M,r-M,m),f(M,r+M,m),f(-M,r+M,m)],b=x(.079,u),w=x(.142,h),g=x(.167,h+.03),S=x(.063,h+.164);for(let M=0;M<4;M++){const m=(M+1)%4;d.quad(b[M],b[m],w[m],w[M]),e.ironB.quad(g[M],g[m],S[m],S[M]);const A=new X1(new V(...b[M]),new V(...w[M]));Xt.push(new hs(A,1,.012,6,!1))}for(const[M,m,A]of[[.092,u-.026,u],[.17,h,h+.03],[.066,h+.164,h+.195]])i(e.ironB,n-M,n+M,r-M,r+M,m,A);Xt.push(E0([[.035,0],[.034,.01],[.013,.026],[0,.04]],c,h+.195,v));const z=new Xe(d.build(),Qe({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:z0},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new Xe(E0([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],c,u,v,12),a.ceramicWhite);k.name="elena-corner-unlit-globe",t.add(z,k),s.push({x:c,y:u+.11,z:v,hanging:!1})}function jc(e,o,t,a){const s=no(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),l=r/n,u=o.H>4.5;for(let h=0;h<n;h++){const i=l*(h+.5),f=t();if(f<.42?(U0(e,s,i,.95,.85,1.95),t()<.6&&(l0(e,s,i-.46,i-.01,.86,1.94,.008),l0(e,s,i+.01,i+.46,.86,1.94,.008)),Hs(e,s,i,.95,.85,1.95,.26),t()<.5&&x1(e,s,i+.85,.32)):f<.62?Ic(e,s,i,t()<.5?1:1.4,t):f<.78&&(U0(e,s,i,.6,1.25,1.85),Hs(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&f<.78&&t()<.6&&Tc(e,o,i-Math.min(1,l*.42),i+Math.min(1,l*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)Cc(e,o,i,3.3,Math.min(1.9,l*.8));else if(u){const c=t();if(c<.55){U0(e,s,i,.9,3.55,4.85);const v=In(t)*1.3+.15,p=In(t)*1.3+.15;Gn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),Gn(e,o,i+.58,.46,3.55,4.85,p,1)}else c<.75?_c(e,s,i,3.3):c<.85&&(U0(e,s,i,.9,3.55,4.85),l0(e,s,i-.46,i-.01,3.56,4.84,.06),l0(e,s,i+.01,i+.46,3.56,4.84,.06))}h%3===1&&t()<.7&&Lc(e,s,Math.min(r-.3,i+l*.5),2.25,a,o)}r>3&&t()<.75&&Fa(e,s,.25,o.H),r>7&&t()<.5&&Fa(e,s,r-.25,o.H)}function In(e){return e()}function Fc(e,o){const t=no(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ho(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,l=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=l(-.05,.55),h=l(o.len+.05,.55),i=l(o.len+.05,-s),f=l(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([u[0],n,u[1]],[h[0],n,h[1]],[i[0],n+r,i[1]],[f[0],n+r,f[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([h[0],n-.05,h[1]],[u[0],n-.05,u[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([u[0],n-.05,u[1]],[h[0],n-.05,h[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]);const v=no(o);for(let p=.18;p<o.len-.1;p+=.5)v(e.timberDark,p-.04,p+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[p,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const b=new c0(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(p+o.d[0]*x-o.n[0]*.028,n+.018,d+o.d[1]*x-o.n[1]*.028),Go.push(b)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const p of[-.05,o.len+.05]){const d=l(p,.55),x=l(p,-s);e.stucco.quad([d[0],n-.05,d[1]],[x[0],n-.05,x[1]],[x[0],n+r-.03,x[1]],[d[0],n-.03,d[1]]),e.stucco.quad([d[0],n-.03,d[1]],[x[0],n+r-.03,x[1]],[x[0],n-.05,x[1]],[d[0],n-.05,d[1]])}}function io(e,o,t,a,s,r,n,l){const u=new Q0;u.moveTo(-t,a),u.lineTo(-r,a),u.lineTo(-r,n),u.absarc(0,n,r,Math.PI,0,!0),u.lineTo(r,a),u.lineTo(t,a),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,a);const h=new uo(u,{depth:l,bevelEnabled:!1,curveSegments:28}),[i,f]=B(e,o,0),c=new f0().makeBasis(new V(e.az,0,-e.ax),new V(0,1,0),new V(e.ax,0,e.az));return c.setPosition(i,0,f),h.applyMatrix4(c),h}function Ne(e,o,t,a,s,r,n,l){const[u,h]=B(o,(t+a)/2,(s+r)/2);e.obox(u,h,o.ax,o.az,a-t,r-s,n,l)}function Nc(e){const o=new He,t=new u0;t.name="architecture";const a=new He,s={stucco:new He,painted:new He,glass:new He,timber:new He,timberDark:new He,ironG:new He,ironB:new He,terra:new He,eaveClay:new He,roof:new He,lantern:new He,ceramic:new He,rubber:new He,soffit:new He,pane:new He,awning:new He,shutterG:new He,coir:new He,hose:new He},r=[],n=[],l=[],u=[],h=zt(M0.origin,M0.along),i=[];Xt=[],Go=[],Rs=[];const f=Dc();for(const T of xr)f.push([o0(T)]);const c=fa.filter(T=>!T.passage||T.passage==="Calle Elena covered walkway").map(T=>[o0(T.ring),...T.holes.map(o0)]);let v=[];try{v=on.difference(on.union(c[0],...c.slice(1)),...f)}catch(T){console.warn("pilot: clipping failed",T),v=c.map(U=>U)}const p=(T,U)=>{for(const X of fa)if(F0(T,U,X.ring)){const H=co(X.id)/4294967296;return X.floors>=2?5.75+H*.5:X.floors===1?3.15+H*.3:2.6}return 5.9};for(const T of v){const U=T[0];if(Math.abs(Is(U))<1.5)continue;let X=0,H=0;for(const ce of U)X+=ce[0],H+=ce[1];X/=U.length,H/=U.length;let oe=p(X,H);if(!F0(X,H,U)){const ce=U[0],le=U[1];oe=p((ce[0]+le[0])/2+.01,(ce[1]+le[1])/2+.01)}s.stucco.seed=co(String(X.toFixed(1)))%997/997;const J=Je(co(X.toFixed(1)+"/"+H.toFixed(1)))()<.62,te=T.map((ce,le)=>{const ue=ce.slice(0,-1),ve=Is(ue);return(le===0?ve>0:ve<0)?ue:ue.slice().reverse()});for(const ce of te)for(let le=0;le<ce.length;le++){const ue=ce[le],ve=ce[(le+1)%ce.length],C=ve[0]-ue[0],q=ve[1]-ue[1],re=Math.hypot(C,q);if(re<.05)continue;const pe=[C/re,q/re],Q=[pe[1],-pe[0]],[ge,Ee]=ot(Wt,(ue[0]+ve[0])/2,(ue[1]+ve[1])/2);(ge>-2&&ge<32&&Math.abs(Ee)<12?a:s.stucco).quad([ve[0],-.02,ve[1]],[ue[0],-.02,ue[1]],[ue[0],oe,ue[1]],[ve[0],oe,ve[1]],0,-.02);const he=(ue[0]+ve[0])/2+Q[0]*.5,we=(ue[1]+ve[1])/2+Q[1]*.5;if(br(he,we))continue;let Me="back";for(const Ue of x0)ao(Ue,he,we).d<Ue.front+.6&&(Me="lane");he>Oe.x0&&he<Oe.x1&&we>Oe.z0&&we<Oe.z1&&(Me="pool");{const Ue=we>68?Ia:Ga,y=Ue[0]-he,P=Ue[1]-we,G=Math.hypot(y,P);Me==="back"&&G<30&&(y*Q[0]+P*Q[1])/G>.55&&re>2.5&&(Me="pool")}const Re=s0(Kt[0],he,we,.6)||s0(Kt[1],he,we,.8)||s0(Kt[3],he,we,.8);Re&&(Me="back");const $e=hr(he,we)?_s([...Object.values(s).map(Ue=>Ue.idx),Xt,Go,n,Rs]):void 0,Ve={p:ue,q:ve,d:pe,n:Q,len:re,H:oe,kind:Me};let at=.2;{const Ue=(ue[0]+ve[0])/2,y=(ue[1]+ve[1])/2;for(;at<8&&F0(Ue-Q[0]*at,y-Q[1]*at,U);)at+=.2}if(Me==="back"&&!Re&&ce===te[0]&&re>2.4){const Ue=(ue[0]+ve[0])/2+Q[0]*1.6,y=(ue[1]+ve[1])/2+Q[1]*1.6;let G=Ue>Qo.x0-12&&Ue<Qo.x1+12&&y>Qo.z0-12&&y<Qo.z1+12&&!Cn(v,Ue,y);for(const W of Kt)s0(W,Ue,y,.6)&&(G=!1);G&&qc(s,Ve,Je(co("b"+ue[0].toFixed(2)+","+ue[1].toFixed(2))))}if(Me==="lane"||Me==="pool"){const Ue=Je(co(ue[0].toFixed(2)+","+ue[1].toFixed(2)));jc(s,Ve,Ue,n),Ue()<.35&&re>2&&l.push({p:ue,q:ve,n:Q,top:Math.min(oe,3.2)})}le<0||ce!==te[0]||(J||Me==="lane"||Me==="pool"?re>.8&&Ho(s,Ve,at/2-.05):re>.3&&Fc(s,Ve)),$e==null||$e()}if(J&&Math.abs(Is(U))>28&&F0(X,H,U)){const ce=Je(co("ch"+X.toFixed(1))),le=X+(ce()-.5)*1.5,ue=H+(ce()-.5)*1.5;F0(le,ue,U)&&Rc(s,le,ue,oe-.1,1.7+ce()*.5)}try{s.painted.horizontal(te[0],oe,!0,void 0,te.slice(1))}catch{}}const d=be,x=6.15,b=a0;s.painted.horizontal(At(d,0,b,-Ge-.26,Ge+.26),V0,!1),Ne(s.stucco,d,0,b,-Ge-.3,Ge+.3,V0,x);const{risers:w,rampLength:g,rampAcross:S}=Bt.level,z=(T,U,X,H)=>{const oe=At(d,T,U,X,H);for(let J=0;J<4;J++){const[te,ce]=oe[J],[le,ue]=oe[(J+1)%4];s.terra.quad([te,0,ce],[te,xe,ce],[le,xe,ue],[le,0,ue])}s.terra.horizontal(oe,0,!1)};z(w[2]+.04,b,-Ge,S[0]),z(Bt.level.rampLength,b,S[0],Ge),z(Dt.a0,Dt.a1,-Dt.hw,Dt.hw);const k=xe/w.length;for(let T=0;T<2;T++){const U=w[T];Ne(s.painted,d,U,w[T+1],-Ge,S[0],0,(T+1)*k-.03),Ne(s.terra,d,U+.04,w[T+1],-Ge,S[0],(T+1)*k-.03,(T+1)*k),Ne(s.painted,d,U,U+.04,-Ge,S[0],(T+1)*k-.03,(T+1)*k+.004)}Ne(s.painted,d,w[2],w[2]+.04,-Ge,S[0],0,xe+.004);{const T=S[0],U=Ge,X=B(d,0,T),H=B(d,0,U),oe=B(d,g,T),J=B(d,g,U);s.rubber.quad([X[0],.005,X[1]],[H[0],.005,H[1]],[J[0],xe,J[1]],[oe[0],xe,oe[1]]),s.painted.quad([X[0],0,X[1]],[oe[0],0,oe[1]],[oe[0],xe,oe[1]],[X[0],.005,X[1]])}const M=[];M.push(io(d,-.3,Ge+.3,0,x,Ge-.05,1.72,.3)),M.push(io(d,b-.3,Ge+.3,xe-.01,x,1.15,xe+1.42,.32));for(const[T,U]of[[b-.36,b-.3],[b+.02,b+.08]])for(const X of[-1,1]){const H=X<0?-Ge:1.15,oe=X<0?-1.15:Ge;Ne(s.painted,d,T,U,H,oe,xe+1.37,xe+1.45),s.painted.horizontal(At(d,T,U,H,oe),xe+1.37,!1)}for(const T of[-1,1])Ne(s.painted,d,b-.36,b+.08,T*1.15-.04,T*1.15+.04,xe+1.37,xe+1.45);for(const T of[-1,1])Ne(s.painted,d,-.36,-.28,T*(Ge-.05),T*(Ge+.3),1.67,1.75);const m=Dt;Ne(s.stucco,d,m.a0,m.a1+.3,-m.hw-.3,-m.hw,0,3.4);const A=(T,U,X,H,oe,J,te)=>{const ce=oe>0?Math.min(X,m.a1-.205):X;Ne(T,d,U,ce,m.hw-oe,m.hw-H,J,te),J>0&&T.horizontal(At(d,U,ce,m.hw-oe,m.hw-H),J,!1)},D=.165;A(s.stucco,m.a0,m.a1+.3,-.3,-D,0,3.4);let _=m.a0;for(const[T,U,X,H]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const oe=T-U,J=T+U;A(s.stucco,_,oe,-D,0,0,3.4),A(s.terra,oe,J,-D,0,0,xe+.04);const te=new Q0;te.moveTo(-U,X),te.quadraticCurveTo(0,X+2*H,U,X),te.lineTo(U,3.4),te.lineTo(-U,3.4),te.closePath();const ce=new uo(te,{depth:D,bevelEnabled:!1,curveSegments:16}),[le,ue]=B(d,T,m.hw);ce.applyMatrix4(new f0().makeBasis(new V(d.ax,0,d.az),new V(0,1,0),new V(d.cx,0,d.cz)).setPosition(le,0,ue)),M.push(ce);for(let ve=0;ve<8;ve++){const C=1.38+.084*ve;A(s.ceramic,T-.04,T+.04,-D,-D+.012,C,C+.081)}_=J}A(s.painted,11.4,12.16,0,.07,2.52,2.63),A(s.painted,11.36,12.17,0,.1,2.63,2.68),A(s.stucco,_,12.33,-D,0,0,3.4),A(s.stucco,12.71,m.a1+.3,-D,0,0,3.4),A(s.stucco,12.33,12.71,-D,0,0,.82),A(s.stucco,12.33,12.71,-D,0,2.46,3.4),A(s.timberDark,12.33,12.71,-D,-.12,.82,2.46),Hs(s,A,12.52,.38,.85,2.43,.095,!0);const F=Xo.opening/2+Xo.pierWidth/2,L=.075,R=F-Xo.pierWidth/2,ee=(R+L)/2,se=xe+2,Y=se-xe-.06,I=Y/2,j=m.a1;for(const T of[-F,0,F]){const U=T===0?L:Xo.pierWidth/2;Ne(s.painted,d,j-.13,j+.13,T-U,T+U,xe,se),Ne(s.painted,d,j-.17,j+.17,T-U-.04,T+U+.04,se-.055,se)}const O=(T,U,X,H,oe,J)=>{const te=ce=>{const le=Math.abs(ce),ue=le<H?le/H:1+(le-H)/(X-H);return oe+J*(.74-.26*Math.cos(ue*Math.PI))};for(const ce of[!1,!0]){const le=new Q0,ue=ce?.36:.28;le.moveTo(-X,ce?te(-X)-.044:oe);for(let re=1;re<=24;re++){const pe=X*(re/12-1);le.lineTo(pe,ce?te(pe)-.044:oe)}for(let re=24;re>=0;re--){const pe=X*(re/12-1);le.lineTo(pe,te(pe)-(ce?0:.044))}le.closePath();const ve=new uo(le,{depth:ue,bevelEnabled:!1}),[C,q]=B(d,T-ue/2,U);ve.applyMatrix4(new f0().makeBasis(new V(-d.cx,0,-d.cz),new V(0,1,0),new V(d.ax,0,d.az)).setPosition(C,0,q)),M.push(ve)}};O(j,0,m.hw,ee,se,.16);for(const T of[-1,1]){const U=T*ee,X=(R-L)/2,H=U-.0425,oe=U+.0425,J=se+.014;Ne(s.ironB,d,j-.151,j-.138,H,oe,J,J+.08),s.ironB.horizontal(At(d,j-.151,j-.138,H,oe),J,!1);const te=(ue,ve,C,q)=>Ne(s.ironB,d,j-ve,j+ve,U+ue-ve,U+ue+ve,xe+C,xe+q);for(const ue of[-1,1]){te(ue*(X-.02),.019,.05,Y);const ve=ue*(X-.02)*.63;te(ve,.011,.05,I-.042),te(ve,.011,I+.042,Y);const[C,q]=B(d,j,U+ve),re=new mo(.045,.01,6,16);re.rotateY(Math.atan2(-d.cz,d.cx)).translate(C,xe+I,q),Xt.push(re),te(ue*(X-.02)*.31,.009,.05,Y);for(const pe of[-1,1]){const Q=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([ge,Ee])=>{const[qe,he]=B(d,j,U+ue*ge);return new V(qe,xe+I+pe*Ee,he)});Xt.push(new hs(new us(Q),14,.007,5,!1))}}te(0,.01,.05,Y);const ce=U+T*(X-.02),le=U-T*(X-.055);Ne(s.ironB,d,j-.041,j+.029,le-.05,le+.05,xe+I-.15,xe+I+.025);for(const ue of[.17,Y-.405]){Ne(s.ironB,d,j-.031,j+.031,ce-.049,ce+.049,xe+ue,xe+ue+.045);const[ve,C]=B(d,j-.028,ce);Xt.push(E0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ve,xe+ue-.02,C,10))}for(const ue of[.05,Y-.045])Ne(s.ironB,d,j-.034,j+.034,U-X,U+X,xe+ue,xe+ue+.045)}const Z=Nt,Pe=xe+2.25;for(const T of[-1,1]){const U=(oe,J,te,ce,le,ue,ve)=>Ne(oe,d,J,te,T>0?ce:-le,T>0?le:-ce,ue,ve);U(s.stucco,Z.a0,Z.a1+.3,Z.hw,Z.hw+.3,0,Pe),U(s.painted,Z.a0,Z.a1+.3,Z.hw-.04,Z.hw+.34,Pe,Pe+.07),U(s.painted,Z.a0+.3,Z.a1-.3,Z.path,Z.path+.1,xe,xe+.16);const X=B(d,T>0?Z.a0+.4:Z.a1-.4,T*Z.hw),H=B(d,T>0?Z.a1-.4:Z.a0+.4,T*Z.hw);l.push({p:X,q:H,n:[-d.cx*T,-d.cz*T],top:Pe+.05});for(let oe=Z.a0+.6;oe<Z.a1-.4;oe+=.6){const[J,te]=B(d,oe,T*(Z.path+Z.hw)/2+T*.05);u.push({x:J,z:te,nx:d.cx*T,nz:d.cz*T,width:Z.hw-Z.path-.12,lane:"garden",s:oe})}}for(const T of[-1,1]){const U=(oe,J,te,ce,le,ue,ve)=>Ne(oe,d,J,te,T>0?ce:-le,T>0?le:-ce,ue,ve);U(s.stucco,m.a0,m.a1+.3,m.hw,m.hw+.3,3.4,6.14),U(s.painted,m.a0,m.a1+.32,m.hw-.025,m.hw+.32,6.14,6.22),U(s.stucco,m.a1+.1,m.a1+.3,m.hw+.3,Z.hw,0,6.14),U(s.painted,m.a1+.08,m.a1+.32,m.hw+.32,Z.hw,6.14,6.22),U(s.stucco,Z.a0,Z.a1+.3,Z.hw,Z.hw+.3,Pe+.07,6.14),U(s.painted,Z.a0,Z.a1+.3,Z.hw-.025,Z.hw+.32,6.14,6.22);const X=m.a1-(T>0?.98:1.38),H=T>0?3.63:3.82;U(s.timberDark,X-.44,X+.44,m.hw-.055,m.hw,H,5.25);for(let oe=0;oe<2;oe++){const J=X-.395+.405*oe;U(s.shutterG,J,J+.385,m.hw-.071,m.hw-.055,H+.04,5.21)}U(s.terra,X-.5,X+.5,m.hw-.2,m.hw,H-.065,H),s.painted.horizontal(At(d,X-.5,X+.5,T*m.hw,T*(m.hw-.2)),H-.065,!1);for(let oe=-4;oe<=4;oe++)U(s.ironB,X+oe*.11-.009,X+oe*.11+.009,m.hw-.168,m.hw-.15,H,H+.88);U(s.ironB,X-.46,X+.46,m.hw-.18,m.hw-.14,H+.88,H+.915);for(const oe of[X-.46,X+.44])U(s.ironB,oe,oe+.02,m.hw-.14,m.hw,H+.88,H+.915)}{const X=(H,oe,J,te,ce,le)=>Ne(H,d,27.85-te,27.85+te,-.52+oe,-.52+J,ce,le);for(const H of[-1,1]){const oe=H*.575;X(s.painted,Math.min(.99*H,1.54*H),Math.max(.99*H,1.54*H),.14,0,2.56);for(let J=-3;J<=3;J++){const te=oe+J*.135;X(s.ironB,te-.013,te+.013,.017,.04,2.3)}for(const J of[.04,2.26])X(s.ironB,oe-.415,oe+.415,.021,J,J+.04);if(H<0)for(let J=0;J<6;J++){const te=oe-.405+J*.135;Ne(s.timber,d,27.85+.028,27.85+.075,-.52+te,-.52+te+.133,0,2.3)}}X(s.painted,-.16,.16,.14,0,2.3),X(s.painted,-.99,.99,.14,2.3,2.56),O(27.85,-.52,1.27,.575,2.56,.16),Ne(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ne(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Ce=fa.find(T=>T.id==="6265201UF1366N_part2");if(Ce){const[T,U]=[...Ce.ring].sort((pe,Q)=>ot(d,...pe)[0]-ot(d,...Q)[0]).slice(0,2).sort((pe,Q)=>ot(d,...pe)[1]-ot(d,...Q)[1]),X=U[0]-T[0],H=U[1]-T[1],oe=Math.hypot(X,H),J=oe/2,te=zt([(T[0]+U[0])/2,(T[1]+U[1])/2],[H,-X]),ce=(pe,Q,ge,Ee,qe,he,we)=>Ne(pe,te,Q,ge,Ee,qe,he,we),le=2.17,ue=1.08,ve=4.22,C=5.7,q=6.06,re=2.2;M.push(io(te,0,J,0,ve,ue,le,.32)),ce(s.stucco,.32,re,-J,J,le+ue,q),s.soffit.horizontal(At(te,.32,re,-ue,ue),le+ue,!1),ce(s.painted,0,.32,-J,J,C,q),ce(s.painted,-.035,.32,-.083,.083,ve,C),ce(s.painted,-.055,0,-J,J,C,C+.07),ce(s.painted,-.052,0,-J,J,ve-.1,ve),ce(s.ironB,-.065,0,-.054,.054,3.55,3.92),ce(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ce(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ce(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ce(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const pe of[-.092,.092])ce(s.ironB,-.353,-.329,pe-.012,pe+.012,3.51,3.83);for(const pe of[-1,1]){const Q=(ge,Ee,qe,he,we,Me,Re)=>ce(ge,Ee,qe,pe>0?he:-we,pe>0?we:-he,Me,Re);Q(s.stucco,.32,re,ue,J,0,le+ue),Q(s.painted,0,.32,J-.16,J,ve,C),Q(s.timberDark,.12,.32,.083,J-.16,ve,C);for(let ge=0;ge<3;ge++){const Ee=(J-.3)/3,qe=.12+ge*Ee;if(ge===2){Q(s.timberDark,.065,.12,qe,qe+Ee-.035,ve+.06,C-.065);for(let he=0;he<18;he++){const we=ve+.092+.074*he;Q(s.timber,.043,.065,qe+.023,qe+Ee-.058,we,we+.042)}}else Q(s.glass,.1,.12,qe,qe+Ee-.035,ve+.06,C-.065);ge<2&&Q(s.timberDark,.085,.1,qe,qe+Ee-.035,ve+.67,ve+.703)}}for(const pe of[-1,1]){const Q=pe<0?-J+.16:.083,ge=pe<0?-.083:J-.16;ce(s.painted,-.075,.12,Q,ge,ve,ve+.045),s.painted.horizontal(At(te,-.075,0,Q,ge),ve,!1)}for(let pe=0;pe<16;pe++){const[Q,ge]=B(te,-.589,(pe-7.5)*oe/16),Ee=new mo(.074,.012,5,9,Math.PI);Ee.rotateY(Math.atan2(-te.cz,te.cx)).translate(Q,q-.081,ge),Go.push(Ee)}Ho(s,{p:U,d:[-te.cx,-te.cz],n:[-te.ax,-te.az],len:oe,H:q},1.7)}Ne(s.painted,d,Z.a1-.032,Z.a1+.232,-1.7,Z.hw,Pe,Pe+.055),z(Z.a0,Z.a1+.3,-1.7,Z.hw),Ne(s.painted,d,Z.a1,Z.a1+.2,-1.7,Z.hw,xe,Pe),l.push({p:B(d,m.a0+.2,m.hw),q:B(d,m.a1-.2,m.hw),n:[-d.cx,-d.cz],top:3.4}),l.push({p:B(d,m.a1-.2,-m.hw),q:B(d,m.a0+.2,-m.hw),n:[d.cx,d.cz],top:3.4});const Be=[],lt=[],bt=new He,Mt=new He,pt=(T,U,X,H)=>{const[oe,J]=B(d,T,U),te=new V(-Math.sign(U)*d.cx,0,-Math.sign(U)*d.cz),ce=new So().setFromUnitVectors(new V(0,1,0),te),le=E0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Be.push(le.applyQuaternion(ce).translate(oe,xe+X,J)),Be.push(new Cs(H,14,10).translate(oe+.045*te.x,xe+X,J+.045*te.z))};for(const{side:T,along:U,width:X,height:H,bays:oe}of Uo){const J=(q,re,pe,Q,ge,Ee,qe)=>Ne(q,d,re,pe,T*Ge-Math.max(T*Q,T*ge),T*Ge-Math.min(T*Q,T*ge),xe+Ee,xe+qe),te=U-X/2,ce=U+X/2,le=6.55,ue=ko/2,ve=oe[0]-ue,C=oe[1]+ue;for(const[q,re]of[[0,ve],[oe[0]+ue,te-.1],[ce+.1,oe[1]-ue],[C,le-.44],[le+.44,b]])J(s.painted,q,re,-fs-.06,0,-xe,2.65);J(bt,ve,C,-.025,.016,-.04,q0),J(s.painted,te-.1,ce+.1,-.3,0,H+.08,2.65),s.painted.horizontal(At(d,te-.1,ce+.1,T*Ge,T*(Ge+.27)),xe+H+.08,!1),J(s.terra,te-.1,ce+.1,-.26,-.025,0,q0);for(const q of oe){const re=q-ue,pe=q+ue,Q=fs,ge=q0;J(s.terra,re,pe,-Q-.04,-.025,0,ge);const Ee=new Q0;Ee.moveTo(-ue,2.1),Ee.quadraticCurveTo(0,2.32,ue,2.1),Ee.lineTo(ue,2.65),Ee.lineTo(-ue,2.65),Ee.closePath();const qe=new uo(Ee,{depth:Q+.05,bevelEnabled:!1,curveSegments:18}),[he,we]=B(d,q,T*Ge+Math.min(T,0)*(Q+.05));qe.applyMatrix4(new f0().makeBasis(new V(d.ax,0,d.az),new V(0,1,0),new V(d.cx,0,d.cz)).setPosition(he,xe,we));const Me=new Xe(qe,e.painted);Me.castShadow=Me.receiveShadow=!0,t.add(Me);const Re=T>0&&q===oe[1],je=Re?s.timberDark:s.timber,$e=(Ve,at,Ue,y,P,G,W)=>J(Ve,q+at,q+Ue,y-Q,P-Q,ge+G,ge+W);$e(s.timberDark,-ue,ue,-.07,-.015,0,2.14),$e(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ve of[-1,1])$e(s.timberDark,Ve*.438-.023,Ve*.438+.023,-.016,.036,0,2.045),$e(je,Ve*.373-.036,Ve*.373+.036,.007,.026,.02,1.98);for(const Ve of[.02,.82,1.9])$e(je,-.34,.34,.007,.026,Ve,Ve+.08);for(let Ve=0;Ve<6;Ve++){const at=-.33+Ve*.11,Ue=je.seed;for(const[y,P]of[[.1,.82],[.9,1.9]])Re&&(je.seed=-(P-y)),$e(je,at,at+.106,.008,.017,y,P);je.seed=Ue}$e(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ve of[-.11,0,.11]){const[at,Ue]=B(d,q+Ve,T*(Ge+Q-.034));lt.push(new c0(.011,.011,.36,10).translate(at,xe+ge+1.36,Ue));for(const W of[1.19,1.53]){const[N,$]=B(d,q+Ve,T*(Ge+Q-.023));Xt.push(new Cs(.017,10,6).translate(N,xe+ge+W,$))}const[y,P]=B(d,q,T*(Ge+Q-.051)),G=new So().setFromUnitVectors(new V(0,1,0),new V(d.ax,0,d.az));lt.push(new c0(.01,.01,.36,10).applyQuaternion(G).translate(y,xe+ge+1.36+Ve,P))}if(pt(q-.32,T*(Ge+Q-.025),ge+.86,.03),Re)J(s.terra,q-.307,q+.307,-.82,-.203,ge,ge+.004);else{J(s.painted,q-.37,q+.37,-.82,-.14,ge,ge+.004);const Ve=(at,Ue)=>{const y=T*(Ge+Ue);Mt.horizontal(At(d,at-.035,at+.035,y-.035,y+.035),xe+ge+.006,!0,(P,G)=>{const[W,N]=ot(d,P,G);return[.5-T*(W-at)/.07,.5+T*(N-y)/.07]})};for(let at=0;at<10;at++)Ve(q+(at-4.5)*.073,.18);for(const at of[-1,1])for(let Ue=1;Ue<=8;Ue++)Ve(q+at*.3285,.18+Ue*.073)}J(s.coir,q-.29,q+.29,-.81,-.22,ge+.004,ge+.019),J(s.painted,re,re+.022,-.46,-.38,1.16,1.25)}J(s.timberDark,te-.1,ce+.1,-.25,-.19,q0,H+.08);for(const q of[te-.1,ce])J(s.timberDark,q,q+.1,-.19,-.135,q0,H),J(s.timber,q+.016,q+.084,-.135,-.128,q0,H);J(s.timberDark,te-.1,ce+.1,-.19,-.135,H,H+.08),J(s.timber,te-.084,ce+.084,-.135,-.128,H,H+.064);for(const q of[te,U]){const re=q+X/2;J(s.timberDark,q+.004,re-.004,-.19,-.16,q0+.004,H);for(const[pe,Q]of[[.12,.79],[.9,H-.1]]){const ge=(qe,he)=>{const we=q+.06+qe,Me=re-.06-qe,Re=pe+qe,je=Q-qe,$e=(at,Ue)=>{const[y,P]=B(d,at,T*(Ge+he));return[y,xe+Ue,P]},Ve=[$e(we,Re),$e(Me,Re),$e(Me,je),$e(we,je)];return T===1?Ve.reverse():Ve};let Ee=ge(0,.16);for(const[qe,he]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const we=ge(qe,he);for(let Me=0;Me<4;++Me){const Re=(Me+1)%4;(qe===.028||qe===.037?s.timber:s.timberDark).quad(Ee[Me],Ee[Re],we[Re],we[Me])}Ee=we}s.timber.quad(Ee[0],Ee[1],Ee[2],Ee[3],q,pe)}}for(const q of[-.042,.042])for(const re of[.24,.85,1.81]){const[pe,Q]=B(d,U+q,T*(Ge+.154));Be.push(E0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],pe,xe+re-.03,Q,10))}pt(U+T*(X/2-.042),T*(Ge+.16),.85,.021),J(s.painted,le-.44,le+.44,-.3,0,0,.97),J(s.painted,le-.44,le+.44,-.3,0,2.08,2.65),s.painted.horizontal(At(d,le-.44,le+.44,T*Ge,T*(Ge+.17)),xe+2.08,!1),J(s.terra,le-.46,le+.46,-.25,.065,.96,1),s.terra.horizontal(At(d,le-.46,le+.46,T*Ge,T*(Ge-.065)),xe+.96,!1),J(s.timberDark,le-.44,le+.44,-.25,-.17,1,2.08),l0(s,J,le-.44,le,1,2.08,-.16,s.timberDark),l0(s,J,le,le+.44,1,2.08,-.16,s.timberDark),J(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const q of[5.575,5.876])J(s.painted,q,q+.029,0,.019,.17,.45);for(const q of[.17,.422])J(s.painted,5.604,5.876,0,.019,q,q+.028);for(let q=0;q<10;q++){const re=.198+.0224*q;J(s.painted,5.604,5.876,.004,.014,re,re+.019)}}const ht=new Xe(yo(lt),e.ironGreen);ht.name="elena-door-grilles",ht.castShadow=ht.receiveShadow=!0,t.add(ht);const fe=new Xe(yo(Be),e.brass);fe.name="elena-brass-knobs",t.add(fe);const Ae=Bt.signs[0],[Ke,St]=B(d,Math.min(Ae.along,g-Ae.width/2-.05),Ge);i.push({x:Ke,z:St,y:xe+Ae.up,nx:-d.cx,nz:-d.cz,text:Ae.text.join(" "),w:Ae.width});const Ye=Bt.hatch;Ne(s.painted,d,Ye.along-Ye.width/2,Ye.along+Ye.width/2,Ge-.025,Ge,Ye.up-Ye.height/2,Ye.up+Ye.height/2);const jt=new He;Ma(s,d,Bt.lantern.along,V0,jt);const[Vt,Ft]=B(d,Bt.lantern.along,0),yt=new Xe(E0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Vt,V0-.386,Ft,16),e.ceramicWhite);yt.name="elena-unlit-globe",t.add(yt);{const T=B(d,-.3,Ge+.3),U=B(d,-.3,-Ge-.3),X=U[0]-T[0],H=U[1]-T[1],oe=Math.hypot(X,H),J=[X/oe,H/oe];Ho(s,{p:T,d:J,n:[J[1],-J[0]],len:oe,H:x})}{const T=Ht.gateway,U=T.opening[1],X=T.thickness/2,H=new Q0;H.moveTo(-U-.16,0),H.lineTo(-U,0),H.lineTo(-U,T.archSpring),H.absellipse(0,T.archSpring,U,T.archCrown-T.archSpring,Math.PI,0,!0,0),H.lineTo(U,0),H.lineTo(U+.16,0),H.lineTo(U+.16,T.top-.13),H.quadraticCurveTo(0,T.top+.13,-U-.16,T.top-.13);const oe=new uo(H,{depth:T.thickness,bevelEnabled:!1,curveSegments:24});oe.rotateY(Math.atan2(Lt.ax,Lt.az));const[J,te]=B(Lt,-X,0);oe.translate(J,0,te),M.push(oe);const ce=new Q0,le=T.top-.13;ce.moveTo(-.98,le-.02),ce.quadraticCurveTo(0,le+.27,.98,le-.02),ce.lineTo(.98,le+.065),ce.quadraticCurveTo(0,le+.355,-.98,le+.065);const ue=new uo(ce,{depth:.42,bevelEnabled:!1,curveSegments:24}),[ve,C]=B(Lt,-.21,0);ue.rotateY(Math.atan2(Lt.ax,Lt.az)).translate(ve,0,C),M.push(ue);for(const[he,we,Me]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Re=Me/2;Ne(s.ironB,Lt,he-Re,he+Re,we-Re,we+Re,0,.004),Ne(s.rubber,Lt,he-Re+.011,he+Re-.011,we-Re+.011,we+Re-.011,.004,.007),Ne(s.ironB,Lt,he-.016,he+.016,we-.04,we+.04,.007,.009)}for(const he of T.points){const we=ot(Lt,he[0],he[1])[1],Me=Math.sign(we),Re=(G,W,N,$,K,ae,de)=>Ne(G,Lt,W,N,Math.min($*Me,K*Me),Math.max($*Me,K*Me),ae,de);Re(s.stucco,-X,X,U+.15,Math.abs(we),0,T.height),Re(s.painted,-X-.025,X+.025,U+.14,Math.abs(we),1.99,2.06);for(let G=0;G<=8;G++){const W=-.9+.091*G,N=G===0||G===8?.018:.009;Re(s.ironG,W-N,W+N,U-.044,U-.016,.045,1.99)}for(const G of[.045,.26,1.01,1.78,1.96])Re(s.ironG,-.92,-.15,U-.05,U,G,G+.032);for(const G of[.23,1.54])Re(s.ironB,-.22,-.1,U-.06,U+.04,G,G+.07);const je=Me>0?1.36:1.15;Re(s.painted,.13,8.75,je,je+.18,0,Me>0?2.78:1.88),Re(s.painted,.13,8.75,je-.025,je+.205,1.87,1.94);const $e=Me>0?2.55:1.02,Ve=Me>0?1.62:1.07;Re(s.timberDark,$e,$e+Ve,je-.03,je,.62,2.02);for(let G=0;G<28;G++)Re(s.timber,$e,$e+Ve,je-.045,je-.03,.63+G*.049,.67+G*.049);Re(s.painted,$e-.065,$e+Ve+.065,je-.22,je,.51,.6),Re(s.terra,$e-.08,$e+Ve+.08,je-.24,je,.6,.635);for(let G=0;G<=12;G++){const W=$e+Ve*G/12;Re(s.ironG,W-.011,W+.011,je-.212,je-.19,.63,2.07)}for(const G of[.7,1.46,2.04]){Re(s.ironG,$e,$e+Ve,je-.22,je-.18,G,G+.028);for(const W of[$e,$e+Ve])Re(s.ironG,W-.012,W+.012,je-.2,je,G,G+.028)}for(const G of[1.3,2.2,4.7,5.6,6.5,7.4])Re(s.painted,G-.4,G+.4,.79,je,0,.31),Re(s.coir,G-.36,G+.36,.84,je-.05,.31,.32);const[at,Ue]=B(Lt,.16,Me*1.01),[y,P]=B(Lt,.16,Me*2.38);l.push({p:[at,Ue],q:[y,P],n:[-Lt.ax,-Lt.az],top:2.42,base:1.65})}const q=ka.walls.find(he=>he.id==="elena-north-corner-patio-wall");for(let he=0;he<2;he++){const we=q.points[he],Me=q.points[he+1],Re=Math.hypot(Me[0]-we[0],Me[1]-we[1]),je=[(Me[0]-we[0])/Re,(Me[1]-we[1])/Re],$e=[je[1],-je[0]],Ve={p:we,d:je,n:$e,H:q.height},at=no(Ve);at(s.stucco,he===1?.012:-.12,Re,-q.thickness,0,0,q.height),at(s.painted,-.14,Re+.14,-q.thickness-.03,.04,q.height,q.height+.065);const Ue=(y,P=0)=>[we[0]+y*je[0]+P*$e[0],we[1]+y*je[1]+P*$e[1]];if(he)Wc(s,Ve,t,e,n,Gs.lamp.out+q.thickness/2);else{const{centre:y,y:P,tileW:G,words:W,gap:N}=Gs.sign,[$,K]=Ue(y-.04);i.push({x:$,z:K,y:P,nx:$e[0],nz:$e[1],text:W.join(" "),w:W.join("").length*G+2*N});const ae=q.doors[0],de=Math.hypot(ae.at[0]-we[0],ae.at[1]-we[1]);for(let ne=0;ne<10;ne++){const ye=de+ae.width*(ne/10-.5);at(s.timberDark,ye,ye+ae.width/10-.003,0,.046,0,ae.height)}at(s.ironB,de-.07,de-.035,.04,.1,1.07,1.14)}for(const y of Gs.climbers.filter(P=>P.segment===he))l.push({p:Ue(y.from),q:Ue(y.to),n:$e,top:y.base+y.height-.17,base:y.base,stemAt:he===0?.36:void 0})}const re=M0.doorWidth/2;Ne(s.painted,h,-2.5/2,M0.wallWidth/2,-.09,.09,0,M0.wallHeight+M0.rise);for(const he of M0.steps){Ne(s.painted,h,-he.width/2,he.width/2,he.front,he.back,0,he.top-.02);for(let we=0;we<6;we++){const Me=he.width*(we/6-.5);Ne(s.terra,h,Me,Me+he.width/6-.004,he.front,he.back-.004,he.top-.02,he.top)}}for(let he=0;he<9;he++){const we=re*(2*he/9-1);Ne(s.timberDark,h,we,we+2*re/9-.003,-.115,-.086,M0.rise,M0.rise+M0.doorHeight)}for(const he of[-re-M0.frame.width,re])Ne(s.painted,h,he,he+M0.frame.width,-.15,.1,0,2.36);Ne(s.painted,h,-.55,.55,-.19,.14,2.35,2.425),Ne(s.ironB,h,.21,.27,-.165,-.11,1.31,1.37);const pe=ka.walls.find(he=>he.id==="cervantes-north-garden-wall-west"),[Q,ge]=pe.points,Ee=zt(ge,[Q[0]-ge[0],Q[1]-ge[1]]),qe=Math.hypot(Q[0]-ge[0],Q[1]-ge[1]);Ne(s.painted,Ee,0,qe,-.11,.11,0,pe.height+tt),Ne(s.painted,Ee,0,qe,-.14,.14,pe.height+tt,pe.height+tt+.065);for(const he of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:B(Ee,he,-.13),q:B(Ee,he+2.12,-.13),n:[-Ee.cx,-Ee.cz],top:2.75,base:1.25});for(const he of[-.535,-.175])Ne(s.ironB,Rt,-1.015,-.665,he-.175,he+.175,0,.004),Ne(o,Rt,-1.004,-.676,he-.164,he+.164,.004,.006);so.forEach((he,we)=>{const Me=tt*(we+1)/so.length;Ne(s.painted,Rt,he,so[we+1]??Jt,.02,.78,0,Me-.005),Ne(o,Rt,he-.016,he+.095,.01,.78,Me-.043,Me+.004)})}kc(s,e,t,i,l);const st=Gt,Ut=6.05;Ne(s.stucco,st,m0,Zt,-gt-.3,-gt,0,Ut),Ne(s.stucco,st,m0,Zt,gt,gt+.3,0,Ut),Ne(s.painted,st,m0,Zt,-gt,gt,S0,S0+.25),Ne(s.stucco,st,m0,Zt,-gt-.3,gt+.3,Ut-.2,Ut),s.soffit.horizontal(At(st,m0,Zt,-gt,gt),S0,!1),M.push(io(st,m0-.3,gt+.3,0,Ut,gt-.1,tt+1.48,.3)),M.push(io(st,Zt-.3,gt+.3,0,Ut,1.1,tt+1.73,.3));{const[T,U]=B(st,3.4,0);Ma(s,st,3.4,S0),r.push({x:T,y:S0-.39,z:U}),n.push({x:T,y:S0-.39,z:U,hanging:!0});const X=B(st,m0-.3,-gt-.3),H=B(st,m0-.3,gt+.3),oe=H[0]-X[0],J=H[1]-X[1],te=Math.hypot(oe,J),ce=[oe/te,J/te];Ho(s,{p:X,d:ce,n:[ce[1],-ce[0]],len:te,H:Ut});const le=B(st,1.68,gt-.01);i.push({x:le[0],y:tt+1.74,z:le[1],nx:-st.cx,nz:-st.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ue of[-1,1]){const ve=(C,q,re,pe,Q,ge,Ee)=>Ne(C,st,q,re,ue*gt-Math.max(ue*pe,ue*Q),ue*gt-Math.min(ue*pe,ue*Q),tt+ge,tt+Ee);ve(s.painted,m0,7.1,0,.045,0,.14),ve(s.timberDark,2.24,3.96,0,.084,0,2.3),ve(s.painted,2.18,4.02,0,.26,0,.095),ve(s.terra,2.23,3.97,.08,.24,.095,.11);for(const C of[2.33,3.11]){ve(s.timber,C,C+.76,.084,.11,.11,2.22);for(const[q,re]of[[.2,.86],[.97,2.13]])ve(s.timberDark,C+.08,C+.68,.11,.132,q,re),ve(s.timber,C+.11,C+.65,.132,.145,q+.035,re-.035)}for(const C of[3.02,3.16])ve(s.ironB,C,C+.034,.11,.19,.92,.98);ve(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let C=0;C<18;C++)ve(s.timber,5.16,5.88,.035,.056,1.04+.055*C,1.08+.055*C);ve(s.terra,5.08,5.96,0,.13,.96,1)}}{const T=x0.find(C=>C.id==="miguel-inner"),U=T.pts[T.pts.length-2],X=T.pts[T.pts.length-1],H=zt(U,[X[0]-U[0],X[1]-U[1]]),oe=Math.hypot(X[0]-U[0],X[1]-U[1]);M.push(io(H,oe-.6,2.6,0,3.6,.85,tt+2,.35));for(const C of[-1,1]){const q=(Q,ge,Ee,qe,he,we,Me)=>Ne(Q,Et,ge,Ee,C>0?qe:-he,C>0?he:-qe,tt+we,tt+Me);q(s.painted,-.36,r0-.94,1.27,1.55,0,3.4),q(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Q of[1.14,1.85]){for(const[ge,Ee]of[[.12,.84],[.95,2.15]])q(s.timber,Q,Q+.65,1.18,1.2,ge,Ee);q(s.ironB,Q+.53,Q+.58,1.13,1.19,.89,.95)}q(s.painted,1.03,2.63,1.03,1.265,0,.08);const re=B(Et,r0-1,C*.54),pe=B(Et,r0-1,C*1.7);l.push({p:re,q:pe,n:[-Et.ax,-Et.az],top:3.28,base:2.48})}s.soffit.horizontal(At(Et,-.35,r0,-1.27,1.27),S0,!1),Ne(s.painted,Et,-.35,r0,-1.4,1.4,S0,S0+.24);for(const C of[2.55,7.35])Ma(s,Et,C,S0);for(const C of[-1,1]){const q=1.27*C,re=Math.min(q,q-C*.05),pe=Math.max(q,q-C*.05);Ne(s.timberDark,Et,6.35,7.26,re,pe,tt,tt+2.14);for(let Q=0;Q<3;Q++)Ne(s.timber,Et,6.43,7.18,re-.02,pe+.02,tt+.16+Q*.63,tt+.71+Q*.63)}M.push(io(Et,r0-1.18,1.55,0,4,1.05,tt+1.68,.24));const J=B(H,oe-.6,2.6),te=B(H,oe-.6,-2.6),ce=te[0]-J[0],le=te[1]-J[1],ue=Math.hypot(ce,le),ve=[ce/ue,le/ue];Ho(s,{p:J,d:ve,n:[ve[1],-ve[0]],len:ue,H:3.6})}const d0=(T,U)=>{const[X,H]=ot(Rt,T,U);return X>-.95&&X<4.3&&H<0},y0=(T,U)=>Cn(v,T,U),G0=(T,U)=>s0(Kt[1],T,U,.35)||s0(Kt[2],T,U,.35)||s0(Kt[3],T,U,.35)||s0(Kt[0],T,U,.1);for(const T of x0){let U=0;for(let X=0;X+1<T.pts.length;X++){const H=T.pts[X],oe=T.pts[X+1],J=Math.hypot(oe[0]-H[0],oe[1]-H[1]),te=[(oe[0]-H[0])/J,(oe[1]-H[1])/J];for(const ce of[-1,1]){const le=[-te[1]*ce,te[0]*ce],ue=.3;let ve=null,C=null;const q=pe=>{if(ve===null)return;const Q=ve,ge=pe,Ee=H[0]+te[0]*((Q+ge)/2)+le[0]*(T.hw+.06),qe=H[1]+te[1]*((Q+ge)/2)+le[1]*(T.hw+.06),he=r1(Ee,qe);if(T.id==="cervantes"&&ce>0&&(X===2||X===1&&Q>J-1.3)){ve=null;return}if(T.id==="cervantes"&&X===2){const we=(Re,je,$e)=>[H[0]+te[0]*Re+le[0]*je,$e,H[1]+te[1]*Re+le[1]*je],Me=[Q,...Q<Jt&&ge>Jt?[Jt]:[],ge];for(let Re=1;Re<Me.length;Re++){const je=Me[Re-1],$e=Me[Re],Ve=.18+tt*Math.min(1,je/Jt),at=.18+tt*Math.min(1,$e/Jt),Ue=ce>0?.75:.87,y=1.62-Ue;s.painted.quad(we(je,Ue,Ve),we(je,y,Ve),we($e,y,at),we($e,Ue,at)),s.painted.quad(we(je,Ue,0),we(je,Ue,Ve),we($e,Ue,at),we($e,Ue,0)),s.painted.quad(we($e,y,0),we($e,y,at),we(je,y,Ve),we(je,y,0))}ve=null;return}s.painted.obox(Ee,qe,te[0],te[1],ge-Q,.12,0,he+.2),ve=null},re=pe=>{if(C===null)return;const Q=C,ge=pe;if(ge-Q>.5){const Ee=T.front+.13,qe=H[0]+te[0]*((Q+ge)/2)+le[0]*Ee,he=H[1]+te[1]*((Q+ge)/2)+le[1]*Ee,we=T.id==="cervantes"&&Pa(qe,he)?_s([s.stucco.idx,s.painted.idx]):void 0,Me=1.85;s.stucco.obox(qe,he,te[0],te[1],ge-Q,.26,-.02,Me),s.painted.obox(qe,he,te[0],te[1],ge-Q+.02,.32,Me,Me+.06),s.painted.obox(qe,he,te[0],te[1],ge-Q,.2,Me+.06,Me+.12),we==null||we();const Re=[H[0]+te[0]*Q+le[0]*T.front,H[1]+te[1]*Q+le[1]*T.front],je=[H[0]+te[0]*ge+le[0]*T.front,H[1]+te[1]*ge+le[1]*T.front];l.push({p:Re,q:je,n:[-le[0],-le[1]],top:Me+.1})}C=null};for(let pe=0;pe<J;pe+=ue){const Q=pe+ue/2,ge=H[0]+te[0]*Q+le[0]*(T.hw+.06),Ee=H[1]+te[1]*Q+le[1]*(T.hw+.06);let qe=!y0(ge,Ee)&&!G0(ge,Ee);for(const $ of x0)$!==T&&ao($,ge,Ee).d<$.hw+.1&&(qe=!1);for(const $ of Kt)s0($,ge,Ee,.05)&&(qe=!1);ge>Oe.x0&&ge<Oe.x1&&Ee>Oe.z0&&Ee<Oe.z1&&(qe=!1);const he=T.id==="pool-link"||T.id==="elena-north"&&Q<o1+8.8,we=T.id==="cervantes"&&ce>0&&Math.abs(ot(h,ge,Ee)[0])<.72,Me=T===a1||T===Za&&(X>0||Q>29.6||Q<(ce>0?18.6:10)),Re=T.id==="cervantes"&&ce<0&&d0(ge,Ee);(we||he||Me||Re)&&(qe=!1);const je=T.id==="cervantes"&&Pa(ge,Ee);qe&&!je&&ve===null&&(ve=pe),(!qe||je)&&q(pe);const $e=H[0]+te[0]*Q+le[0]*(T.front+.15),Ve=H[1]+te[1]*Q+le[1]*(T.front+.15);let at=!y0($e,Ve)&&!G0($e,Ve)&&!ja($e,Ve,.3);for(const $ of x0)$!==T&&ao($,$e,Ve).d<$.front+.05&&(at=!1);Math.hypot($e+145.08,Ve-52.69)<3.3&&(at=!1),(Me||Re||he||T.id==="elena-north"&&ce>0&&Q>33||T.id==="cervantes"&&ce>0&&U+Q>12.5)&&(at=!1),at&&C===null&&(C=pe),at||re(pe);const Ue=(T.hw+.15+T.front)/2,y=H[0]+te[0]*Q+le[0]*Ue,P=H[1]+te[1]*Q+le[1]*Ue,[G,W]=ot(Rt,y,P);!(G>-.8&&G<4.2&&W<-.7&&W>-3)&&qe&&!y0(y,P)&&!ja(y,P,.1)&&Math.round(Q/ue)%2===0&&u.push({x:y,z:P,nx:le[0],nz:le[1],width:T.front-T.hw-.2,lane:T.id,s:U+Q})}q(J),re(J)}U+=J}}s.painted.obox((Oe.x0+Oe.x1)/2,Oe.z1+.1,1,0,Oe.x1-Oe.x0,.2,0,.5),zc(s),cc(s),hc(t,e);const wt=(T,U,X=!0,H="")=>{if(!T.vertexCount)return;const oe=new Xe(T.build(),U);oe.castShadow=X,oe.receiveShadow=!0,oe.name=H,t.add(oe)};wt(bt,Qe({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),wt(jt,Qe({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:z0},surface:`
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
  vec2 centre = axis*(${Bt.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),wt(a,f1(),!0,"eva-whitewash"),wt(s.stucco,e.stucco,!0,"stucco"),wt(s.painted,e.painted,!0,"painted"),wt(s.glass,e.glass,!1,"glass"),wt(s.timber,e.timber,!0,"timber"),wt(s.timberDark,e.timberDark,!0,"timberDark"),wt(s.ironG,e.ironGreen,!0,"ironG"),wt(s.ironB,e.ironBlack,!0,"ironB"),wt(s.terra,e.terracotta,!0,"terra"),wt(s.eaveClay,e.pot,!0,"eave-course"),wt(s.roof,e.roof,!0,"roof"),wt(s.soffit,e.painted,!1,"soffit"),wt(s.lantern,e.lanternPane,!1,"lantern"),wt(s.pane,e.lanternPane,!1,"lantern-panes");{const T=new Cs(.032,12,8);for(const U of r){const X=new Xe(T,e.bulb);X.position.set(U.x,U.y,U.z),X.scale.set(1,1.35,1),t.add(X)}}if(Xt.length){const T=new Xe(yo(Xt),e.ironBlack);T.castShadow=!0,T.receiveShadow=!0,T.name="lantern-iron",t.add(T)}if(Go.length){const T=new Xe(yo(Go),e.terracotta);T.castShadow=!0,T.receiveShadow=!0,T.name="tile-mouths",t.add(T)}wt(o,e.junctionStone,!0,"elena-inserts"),wt(Mt,Gc(),!1,"elena-lion-border"),wt(s.ceramic,e.ceramicBlue,!1,"ceramic"),wt(s.awning,e.awning,!0,"awnings"),wt(s.shutterG,e.timberGreen,!0,"shutters-green"),wt(s.coir,e.coir,!1,"doormats"),wt(s.hose,e.hose,!0,"hose"),wt(s.rubber,e.rubber,!1,"rubber");for(const[T,U]of M.entries()){const X=new Xe(U,T<2?e.painted:e.stucco);X.castShadow=!0,X.receiveShadow=!0,t.add(X)}{const[T,U]=B(be,a0/2,0),[X,H]=B(Gt,Zt/2,0),oe=te=>Math.min(Math.hypot(te[0]-T,te[1]-U),Math.hypot(te[0]-X,te[1]-H)),J=Rs.slice().sort((te,ce)=>oe(te)-oe(ce)).slice(0,24);Le.uStains.value.forEach((te,ce)=>J[ce]?te.set(J[ce][0],J[ce][1],J[ce][2],J[ce][3]):te.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:l,beds:u,signs:i,bulbs:r}}function Vc(){return{stucco:kn(),stuccoWarm:kn(new Te(1,.97,.92),"stuccoWarm"),painted:Ti(),glass:Ri(),timber:Ss(new Te(.3,.15,.07),"timber"),timberDark:Ss(new Te(.16,.085,.045),"timberDark"),timberBench:Ss(new Te(.11,.07,.045),"timberBench"),ironGreen:Ra(new Te(.035,.085,.055),"ironGreen"),ironBlack:Ra(new Te(.018,.018,.02),"ironBlack"),terracotta:Gi(),rubber:Ii(),roof:qi(),leaves:va("leaves",.72),bracts:va("bracts",.6),fronds:va("fronds",.5),bark:Ns(),palmBark:Ns(new Te(.24,.19,.13),"palmbark"),pot:Li(),ceramicBlue:Vs(null,new Te(.55,.62,.78),"ceramicBlue"),ceramicWhite:Vs(null,new Te(.8,.8,.76),"ceramicWhite"),coping:Wi(),steel:Ni(),poolTile:Ui(),awning:_i(),lantern:zn(7),lanternPane:$i(),bulb:zn(55),foliageCore:Fi(),brass:ji(),lawnLime:Qe({key:"elena-rim",surface:`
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
}`}),junctionStone:Qe({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:Qe({key:"elena-turf",uniforms:{uPoolPlan:{value:t1()}},surface:`
${e1}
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
}`}),cushion:Ao(new Te(.72,.68,.6),"cushion"),lounger:Ao(new Te(.75,.74,.72),"loungerframe"),lifeRing:Ao(new Te(.75,.12,.06),"lifering"),lifeRingWhite:Ao(new Te(.8,.8,.78),"liferingw"),soil:Ao(new Te(.12,.08,.05),"soil"),timberGreen:Ss(new Te(.035,.11,.06),"timberGreen"),coir:Bi(),hose:Ao(new Te(.03,.22,.06),"hose"),soilMound:Hi()}}function Uc(e,o,t){const{water:a,id:s}=o,r=new He,n=new He,l=new He;l.horizontal(a,bi);const u=a.map(([i,f],c)=>{const[v,p]=a[(c+a.length-1)%a.length],[d,x]=a[(c+1)%a.length],b=Math.hypot(x-p,d-v);return(w,g)=>[i+(x-p)*w/b,g,f-(d-v)*w/b]});let h=0;for(let i=0;i<a.length;i++){const f=(i+1)%a.length,c=u[i],v=u[f],p=h+Math.hypot(a[i][0]-a[f][0],a[i][1]-a[f][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[h,-.4],[p,-.4],[p,0],[h,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<d.length;x++){const b=d[x-1],w=d[x];r.quadUV(c(...b),v(...b),v(...w),c(...w),[h,0],[p,0],[p,.03],[h,.03])}h=p}for(const[i,f,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[l,Vi(o),"water"]]){const v=new Xe(i.build(),f);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function $c(e,o){const t=new u0;t.name="pool-gardens";const a=[];for(const c of o)Uc(t,c,e);const s=[],r=(c,v=.022)=>{const p=new us(c.map(d=>new V(...d)));s.push(new hs(p,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new c0(.055,.07,.028,16).translate(c,.014,v))};function l(c,v,p){const[d,x]=p,b=v[0]-c[0],w=v[1]-c[1],g=Math.hypot(b,w);for(const S of[-1,1]){const[z,k]=S<0?c:v,M=d+b*S/2,m=x+w*S/2;n(z,k),r([[z,0,k],[z,.59,k],[(z+M)/2,.79,(k+m)/2],[M,.56,m],[M,-.96,m]]),a.push({x:z,z:k,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new ns(g,.028,.1).rotateY(-Math.atan2(w,b)).translate(d,S,x))}for(const c of o)for(const v of c.ladders??[])l(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,p],forward:[d,x]}=c;for(const b of[-.35,.35]){const w=(S,z)=>[v+S*d-b*x,z,p+S*x+b*d],g=w(-.35,0);n(g[0],g[2]),r([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:g[0],z:g[2],r:.08})}}for(const[c,v]of o.flatMap(p=>p.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new c0(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new c0(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const u=[],h=[];for(const[c,v]of o.flatMap(p=>p.covers??[]))u.push(new c0(.14,.14,.008,48).translate(c,.004,v)),h.push(new c0(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(p=>p.drains??[])){const p=new He;p.box(c-.19,0,v-.19,c+.19,.006,v+.19),u.push(p.build()),h.push(new c0(.15,.15,.006,48).translate(c,.009,v));for(const d of[.054,.079,.104,.129])s.push(new mo(d,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let d=0;d<4;d++)s.push(new ns(.27,.005,.008).rotateY(d*Math.PI/4).translate(c,.014,v));s.push(new c0(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[u,e.coping],[h,e.ironBlack]]){if(!c.length)continue;const p=new Xe(yo(c),v);p.receiveShadow=!0,t.add(p)}const i=[],f=[];for(const{centre:c,rings:v}of o)for(const[p,d]of v??[]){const x=Math.atan2(c[0]-p,c[1]-d);n(p,d),s.push(new c0(.025,.031,1.23,12).translate(p,.615,d));const b=w=>w.translate(0,0,.104).rotateY(x).translate(p,.92,d);s.push(new ns(.042,.04,.21).rotateY(x).translate(p+.08*Math.sin(x),1.135,d+.08*Math.cos(x))),i.push(b(new mo(.287,.064,14,56)));for(let w=0;w<4;w++)f.push(b(new mo(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),f.push(b(new mo(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:p,z:d,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[f,e.lifeRingWhite]]){if(!c.length)continue;const p=new Xe(yo(c),v);p.castShadow=p.receiveShadow=!0,t.add(p)}return{group:t,obstacles:a}}function Bc(e){const{group:o,obstacles:t}=$c(e,[ea,ta]),a=new He,s=new He;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let l=0;l<10;l++)a.box(n-.228,.062+.04*l,.454,n+.228,.09+.04*l,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const l=new Xe(r.build(),n);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Hc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let u=1;u<n;u++)r.beginPath(),r.moveTo(u/n*512,0),r.lineTo(u/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let u=0;for(const h of e.split(" ")){const i=h.length*34;r.fillStyle="#14181e",r.fillRect(u,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(h,u+i/2,50,i-6),u+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const u=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((h,i)=>{h!==" "&&(r.fillStyle="#181923",r.fillRect(i*u+1,0,u-2,a),r.fillStyle="#fffced",r.fillText(h,(i+.5)*u,a*.54,u-5))})}const l=new Xs(s);return l.colorSpace=Ha,l.anisotropy=4,l}function Oo(e,o=18){return new Un(e.map(([t,a])=>new _t(t,a)),o)}function Oc(e,o){const t=new u0;t.name="props";const a=[],s=[];for(const g of o.signs){const S=g.text.length<=3?.18:.22,z=new Vn(g.w,S),k=Vs(Hc(g.text,g.w),new Te(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),M=new Xe(z,k);M.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),M.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(M)}const r=Oo([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Oo([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Oo([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Oo([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),h=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Oo(h,32),f=i.getIndex().array,c=(h.length-1)*6,v=[],p=[];for(let g=0;g<f.length;g+=c){const S=g+c;v.push(...f.subarray(g,S-6)),p.push(...f.subarray(S-6,S))}i.setIndex(v.concat(p)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,p.length,1);const d=Qe({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${xe.toFixed(4)};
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
    }`}),x=(g,S,z,k,M="none",m=!1,A=0)=>{const D=A?new Xe(i,[d,e.soil]):new Xe(m?l:k?r:n,m?e.ceramicBlue:e.pot);A&&!k&&D.scale.set(.66,.64,.66),D.position.set(g,S+(A?.012*(k?1:.7):.03),z);const _=new Xe(u,A?d:e.pot);_.position.set(g,S,z),_.scale.setScalar(k?1:.7),_.receiveShadow=!0,t.add(_),D.rotation.y=g*3.1,D.castShadow=!0,D.receiveShadow=!0,t.add(D);const F=k?.5:m?.55:.31;a.push({x:g,y:S+F+(A&&k?.47-A*.055:k?.45:.26),z,r:A&&k?.46:k?.48:.28,n:k?520:180,flower:M,hall:!!A}),s.push({x:g,z,r:k?.38:.25})};for(const g of[-1,1]){const[S,z]=B(be,8.25,g);x(S,xe,z,!0,"none",!1,g)}const b=new He,w=new He;for(const[g,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=B(be,g,S),M=(m,A,D,_,F,L,R)=>{const[ee,se]=B(be,g+A,S+D);m.obox(ee,se,be.ax,be.az,_,F,xe+L,xe+R)};M(b,0,0,.677,.395,0,.255),M(w,0,0,.636,.357,.255,.292);for(const m of[-1,1])M(b,m*.33,0,.04,.42,.255,.314),M(b,0,m*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),a.push({x:z,y:xe+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let m=0;m<3;m++){const[A,D]=B(be,g+.24*m,S);a.push({x:A,y:xe+.81+m*.23+(S>0?.12:0),z:D,r:.34+.03*m,n:235,hall:!0})}}for(const g of[new Xe(b.build(),e.painted),new Xe(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,S,z]of[[1.78,-gt+.35,!0],[1.68,gt-.35,!0],[5.6,-gt+.3,!1]]){const[k,M]=B(Gt,g,S);x(k,tt,M,z,"none",!z)}for(const g of[-1,1]){const[S,z]=B(Et,r0-1.72,g*.86);x(S,tt,z,!1,"red")}for(const[g,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,S,!1,"red");{const g=new He,[S,z]=B(Gt,5.75,gt-.28),k=Gt.ax,M=Gt.az;for(let A=-2;A<=2;A++)g.obox(S+Gt.cx*A*.082,z+Gt.cz*A*.082,k,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])g.obox(S+Gt.cx*.17,z+Gt.cz*.17,k,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])g.obox(S+k*A,z+M*A,k,M,.06,.4,0,.42),g.obox(S+k*A+Gt.cx*.17,z+M*A+Gt.cz*.17,k,M,.05,.05,.42,.9);const m=new Xe(g.build().translate(0,tt,0),e.timberBench);m.castShadow=!0,m.receiveShadow=!0,t.add(m),s.push({x:S+k*.5,z:z+M*.5,r:.35},{x:S-k*.5,z:z-M*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const Yc=`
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
}`,Xc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Kc(e){const o=new u0;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)n[p*4]=Math.random(),n[p*4+1]=Math.random(),n[p*4+2]=Math.random(),n[p*4+3]=Math.random();const l=new k0;l.setAttribute("position",new an(r,3)),l.setAttribute("aSeed",new an(n,4));const u=s.a1-s.a0,h=s.c1-s.c0,i=new $a({vertexShader:Yc,fragmentShader:Xc,uniforms:{uTime:Le.uTime,uSunColor:Le.uSunColor,tShadow:{value:null},uShadowMat:{value:new f0},uBoxMin:{value:new V(0,s.y0,0)},uBoxSize:{value:new V(u,s.y1-s.y0,h)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:K1,depthWrite:!1,transparent:!0}),f=new Z1(l,i);f.frustumCulled=!1;const[c,v]=B(s.f,s.a0,s.c0);f.matrixAutoUpdate=!1,f.matrix.makeBasis(new V(s.f.ax,0,s.f.az),new V(0,1,0),new V(s.f.cx,0,s.f.cz)),f.matrix.setPosition(c,0,v),f.renderOrder=20,o.add(f),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=n?n.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!n}}}async function Zc(e,o,t){const a=new u0;a.name="world";const s=Vc(),r=()=>new Promise(I=>setTimeout(I,0));o(.05,"Laying the terracotta");const n=Ci(Ki(Ji)),l=new Xe(pc(v1),n);l.receiveShadow=!0,l.name="ground",a.add(l);{const I=new k0,j=[[1,a0,-Ge,.12],[Bt.level.rampLength,a0,.12,Ge],[a0,Dt.a1,-Dt.hw,Dt.hw],[Nt.a0,Nt.a1+.3,-1.7,Nt.hw]],O=[],Z=[];for(const[Be,lt,bt,Mt]of j){const pt=O.length/3;for(const[ht,fe]of[[Be,bt],[lt,bt],[lt,Mt],[Be,Mt]]){const[Ae,Ke]=B(be,ht,fe);O.push(Ae,xe,Ke)}Z.push(pt,pt+2,pt+1,pt,pt+3,pt+2)}if(I.setAttribute("position",new Pt(O,3)),I.setAttribute("normal",new Pt(O.map((Be,lt)=>lt%3===1?1:0),3)),I.setAttribute("uv",new Pt(new Array(O.length/3*2).fill(0),2)),I.setIndex(Z),I.computeVertexNormals(),I.getAttribute("normal").getY(0)<0){for(let Be=0;Be<Z.length;Be+=3)[Z[Be+1],Z[Be+2]]=[Z[Be+2],Z[Be+1]];I.setIndex(Z),I.computeVertexNormals()}const Ce=new Xe(I,n);Ce.receiveShadow=!0,a.add(Ce)}await r();const u=new He,h=(I,j,O,Z,Pe,Ce,Be=Ce)=>{const lt=(bt,Mt,pt)=>{const[ht,fe]=B(I,bt,Mt);return[ht,pt,fe]};u.quad(lt(j,Z,Ce),lt(j,Pe,Ce),lt(O,Pe,Be),lt(O,Z,Be))},i=-1.075;h(Rt,0,Jt,i,.02,0,tt);const[f,c]=B(Rt,0,i),[v,p]=B(Rt,Jt,i),d=[-Rt.cx,0,-Rt.cz];u.tri(u.vertex([f,0,c],d,0,0),u.vertex([v,tt,p],d,Jt,tt),u.vertex([v,0,p],d,Jt,0)),so.forEach((I,j)=>h(Rt,I,so[j+1]??Jt,.02,.77,tt*(j+1)/so.length)),a.add(yc(s,n)),a.add(vc(s)),a.add(dc(s,n)),a.add(wc(s,t.foliageDensity)),h(Rt,Jt,Hn,-1.12,1.12,tt);const x=(I,j=!1)=>{const O=Be=>ot(Rt,...B(Gt,Be,I))[1],Z=j?Zt:(-1.12-O(0))/(O(1)-O(0)),[Pe,Ce]=B(Gt,Z,I);return[Pe,tt+(j?.001:0),Ce]};u.quad(x(-gt),x(gt),x(gt,!0),x(-gt,!0)),h(h0,0,ct.end,-.64,ct.across[0],0,.5),ct.risers.forEach((I,j)=>h(h0,I+ho,ct.risers[j+1]??ct.end,ct.across[0],ct.across[1],.5*(j+1)/ct.risers.length)),a.add(Mc(s));const b=x0.find(I=>I.id==="miguel-inner");for(let I=1;I<b.pts.length;I++){const[j,O]=b.pts[I-1],[Z,Pe]=b.pts[I],Ce=zt([j,O],[Z-j,Pe-O]);h(Ce,-.07,Math.hypot(Z-j,Pe-O)+.07,-1.15,1.15,tt+5e-4*I)}const w=(I,j)=>{const[O,Z]=B(Et,-.35,I);if(j)return[O,tt+.002,Z];const Ce=(-1.5-ot(Wt,O,Z)[1])/(Et.ax*Wt.cx+Et.az*Wt.cz);return[O+Et.ax*Ce,tt,Z+Et.az*Ce]};u.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),s1.draw(u);const g=new Xe(u.build(),n);g.receiveShadow=!0,g.name="cervantes-upper-lane",a.add(g),o(.2,"Raising the walls");const S=Nc(s);S.signs.push(...Mr),a.add(S.group),a.add(Yi(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const z=Bc(s);a.add(z.group);const k=Oc(s,S);a.add(k.group),await r();const M=[...z.obstacles,...k.obstacles],m=(I,j)=>{if(ac(I,j))return!1;const[O,Z]=ot(be,I,j);if(O>=Dt.a1-.34&&O<=Nt.a1&&Math.abs(Z)<Nt.hw)return!1;const Pe=O>a0-.55?1.15:Ge;let Ce=O>=-1.38&&O<Dt.a1-.34&&Math.abs(Z)<Pe-.22;if(Ca(O,Z,.22)&&(Ce=!0),O>=0&&O<Dt.a1&&Math.abs(Z)<Ge&&!Ce)return!1;for(const Ye of x0){const jt=ao(Ye,I,j);jt.d<=Ye.hw-.05&&jt.s>=Ye.walk[0]&&jt.s<=Ye.walk[1]&&(Ce=!0)}if(!Ce)for(const Ye of Kt)s0(Ye,I,j,-.22)&&(Ce=!0);!Ce&&I>Oe.x0+.25&&I<Oe.x1&&j>Oe.z0+.25&&j<Oe.z1-.25&&(Ce=!0),!Ce&&I>-137.65&&I<-119.7&&j>85.8&&j<99.3&&(Ce=Ta(I,j)||I>-137.58+Math.max(0,j-89.43)*.45&&I<-121&&j>86.3&&j<98);const[Be,lt]=ot(vs,I,j);Be>=-.56&&Be<lo-.22&&Math.abs(lt)<.31&&(Ce=!0);const[bt,Mt]=ot(h0,I,j);if(bt>=0&&bt<ct.end&&(Mt<-.6||Mt>ct.across[1])&&Math.abs(Mt)<1.4||bt>2.4&&bt<3.7&&Math.abs(Mt)>.61&&Math.abs(Mt)<1.4||(Ce=dr(I,j)||hi(I,j)||un(I,j)||(wr(I,j)??Ce),fr(I,j)||!Ce&&!lr(I,j))||j>89&&j<101&&I<-134&&I>-140&&(F0(I,j,La)||or(I,j,La)<.22))return!1;const[pt,ht]=ot(Et,I,j);if(pt>r0-1.39&&pt<r0-.78&&Math.abs(ht)>.8&&Math.abs(ht)<1.8||pt>-.78&&pt<.1&&Math.abs(ht)>.63&&Math.abs(ht)<1.9)return!1;const[fe,Ae]=ot(Lt,I,j);if(fe>-1&&fe<.4&&Math.abs(Ae)>.51&&Math.abs(Ae)<3.9)return!1;const[Ke,St]=ot(Gt,I,j);if(Math.abs(Ke-Zt+.15)<.36&&Math.abs(St)>.9&&Math.abs(St)<gt+.3||Ke>m0-.48&&Ke<m0+.15&&Math.abs(St)>1.14&&Math.abs(St)<1.94||gi(I,j,.38)||mi(I,j,.38))return!1;for(const Ye of M)if(Math.hypot(I-Ye.x,j-Ye.z)<Ye.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=Ec(s,S,t.foliageDensity,(I,j,O)=>ja(I,j,O),k.balls);a.add(A.group);const D=Qi(A.group,s,t.foliageDensity);for(const I of A.obstacles)M.push(I);await r();const _=[];for(const I of S.lanterns.filter(j=>j.hanging)){const j=new J1(16761993,1.3,6.5,2);j.position.set(I.x,I.y-.9,I.z),j.castShadow=!1,a.add(j),_.push(j)}const F=[];{const[I,j]=B(be,a0/2,0);F.push([I,j,be.ax,be.az,a0/2,Ge,V0,2.4]);const[O,Z]=B(Gt,(Zt+m0)/2,0),[Pe,Ce]=B(Et,r0/2,0);F.push([Pe,Ce,Et.ax,Et.az,r0/2,1.27,S0,1.5]),F.push([O,Z,Gt.ax,Gt.az,(Zt-m0)/2,gt,S0,2.2])}Fo("covered passages",F.length,Le.uCoverA.value.length),F.forEach((I,j)=>{Le.uCoverA.value[j].set(I[0],I[1],I[2],I[3]),Le.uCoverB.value[j].set(I[4],I[5],I[6],I[7])});const L=F.map(I=>({cx:I[0],cz:I[1],ax:I[2],az:I[3],halfLen:I[4]+1.2,halfWidth:I[5]+.2,height:I[6]+.2,density:.2}));{const I=Dt.a0,j=Nt.a1,[O,Z]=B(be,(I+j)/2,0);L.push({cx:O,cz:Z,ax:be.ax,az:be.az,halfLen:(j-I)/2,halfWidth:Dt.hw+.2,height:3.6,density:.18})}Fo("shaft air boxes",L.length,Tt.air);const R=(I,j)=>{for(const O of F){const Z=I-O[0],Pe=j-O[1],Ce=Z*O[2]+Pe*O[3],Be=-Z*O[3]+Pe*O[2];if(Math.abs(Ce)<O[4]&&Math.abs(Be)<O[5]+.1)return Math.min(1,(O[4]-Math.abs(Ce))/2)}return 0},ee=(I,j)=>{for(const Pe of d1.mats){const Ce=I-Pe.x,Be=j-Pe.z,lt=Math.cos(Pe.angle),bt=Math.sin(Pe.angle);if(Math.abs(lt*Ce+bt*Be)<Pe.along&&Math.abs(-bt*Ce+lt*Be)<Pe.across)return"pebble"}const[O,Z]=ot(be,I,j);if(Ca(O,Z)&&Math.abs(Z)>Ge)return"tile";if(O>0&&O<1.65&&Z>.12&&Z<Ge)return"rubber";for(const Pe of Kt)if(s0(Pe,I,j)&&Pe.kind===2)return"glaze";if(un(I,j)&&On(I,j)[0]>=.15)return"tile";if(Ta(I,j)||j>85&&I>-139)return"deck";for(const Pe of x0)if(ao(Pe,I,j).d<Pe.hw&&Pe.kind===2)return"glaze";return"tile"},se=Kc([{f:be,a0:.2,a1:a0,c0:-Ge+.05,c1:Ge-.05,y0:xe+.1,y1:V0-.1,n:1400},{f:be,a0,a1:Nt.a1,c0:-1.7,c1:Nt.hw,y0:xe+.1,y1:3.3,n:1600}]);a.add(se.group),e.add(a),o(1,"Ready");const Y=[...A.emitters,{x:Ia[0],z:Ia[1],kind:"pool"},{x:Ga[0],z:Ga[1],kind:"pool"}];return{group:a,sections:D,mats:s,arch:S,walkable:m,groundY:r1,surfaceAt:ee,coverAt:R,airs:L,lights:_,emitters:Y,motes:se}}const Jc=2.1,qn=3.8,Qc=.75;class e2{constructor(o){ie(this,"x",0);ie(this,"z",0);ie(this,"yaw",0);ie(this,"pitch",0);ie(this,"eye",1.62);ie(this,"y",0);ie(this,"vx",0);ie(this,"vz",0);ie(this,"phase",0);ie(this,"crouchT",0);ie(this,"yawVel",0);ie(this,"dip",0);ie(this,"lastGround",0);ie(this,"onStep",null);ie(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var k;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?Qc:t.run?qn:Jc,n=Math.sin(this.yaw),l=-Math.cos(this.yaw),u=Math.cos(this.yaw),h=Math.sin(this.yaw);let i=n*t.move.y+u*t.move.x,f=l*t.move.y+h*t.move.x;const c=Math.hypot(i,f);c>1&&(i/=c,f/=c);const v=i*r,p=f*r,d=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*d),this.vz+=(p-this.vz)*Math.min(1,o*d);const x=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<w;M++){const m=this.vx*o/w,A=this.vz*o/w,D=this.x+m,_=this.z+A;this.env.walkable(D,_)?(this.x=D,this.z=_):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-b);this.speed=o>0?g/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((k=this.onStep)==null||k.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/qn),l=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),h=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),f=Math.sin(this.yaw);o.position.set(this.x+i*u,this.y+s+l+h-this.dip*r,this.z+f*u),o.rotation.order="YXZ";const c=as.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function Rn(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let l=0,u=0,h=0;for(let i=0;i<a;i++){const f=Math.random()*2-1;t?(l=.99765*l+f*.099,u=.963*u+f*.2965,h=.57*h+f*1.0526,n[i]=(l+u+h+f*.1848)*.18):n[i]=f}}return s}function _n(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let l=0;l<a;l++){const u=l/e.sampleRate;n[l]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const l of t){const u=Math.floor((l+r*.0031)*e.sampleRate);u<a&&(n[u]+=.6*(1-l/o))}}return s}class t2{constructor(o){ie(this,"ctx",null);ie(this,"master");ie(this,"dry");ie(this,"wetIn");ie(this,"wetOut");ie(this,"passageSend");ie(this,"courtSend");ie(this,"noise");ie(this,"pink");ie(this,"cicadas",[]);ie(this,"pools");ie(this,"poolGain");ie(this,"poolPanner");ie(this,"outside");ie(this,"nextSong",0);ie(this,"nextVoice",0);ie(this,"birds");ie(this,"whistle");ie(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Rn(t,3),this.pink=Rn(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=_n(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=_n(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const u=o.createGain();u.gain.value=.009,l.connect(u).connect(n.gain),l.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const u=o.createGain();u.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,h.connect(i).connect(u.gain);const f=o.createGain();f.gain.value=420,h.connect(f).connect(l.frequency),h.start(),this.loop(this.pink,n).connect(l).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const l=o.createGain();l.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const h=o.createGain();h.gain.value=.5,u.connect(h).connect(l.gain),u.start();const i=o.createGain();i.gain.value=0;const f=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(l).connect(i).connect(f),f.connect(this.dry),f.connect(this.wetIn),this.cicadas.push({g:i,p:f,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const l=o.createGain();l.gain.value=300,n.connect(l).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(f=>{const c=Math.hypot(o-f.x,t-f.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const l=this.panner(n.x,4.4,n.z,8,.65);l.connect(this.outside);const u=.91+Math.random()*.18;let h=a.currentTime+.04;const i=(f,c,v,p,d)=>{const x=a.createOscillator();x.setPeriodicWave(this.whistle);const b=f*(.9+Math.random()*.2);x.frequency.setValueAtTime(c*u,h),x.frequency.exponentialRampToValueAtTime(v*u,h+b*.32),x.frequency.exponentialRampToValueAtTime(p*u,h+b*.86),x.frequency.exponentialRampToValueAtTime(p*u*.92,h+b);const w=a.createGain();w.gain.setValueAtTime(0,h);const g=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,h+.012),w.gain.exponentialRampToValueAtTime(g*.65,h+b*.62),w.gain.linearRampToValueAtTime(0,h+b),x.connect(w).connect(l),x.start(h),x.stop(h+b),h+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),h+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),h+=.1;const f=3+Math.floor(Math.random()*4);for(let c=0;c<f;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=h+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const l=s.createBiquadFilter(),u=s.createBiquadFilter(),h=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let f=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,f=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,f=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,f=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,f=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,f=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(.32*i,r+.004),h.gain.exponentialRampToValueAtTime(.001,r+f),n.playbackRate.value=.94+Math.random()*.12,n.connect(l).connect(u).connect(h),h.connect(this.dry),h.connect(this.wetIn),n.start(r,Math.random()*2,f+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,r+c*.025),p.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(l),v.connect(p).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const l=this.ctx,u=l.listener,h=l.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,h,.05),u.positionY.setTargetAtTime(t,h,.05),u.positionZ.setTargetAtTime(a,h,.05),u.forwardX.setTargetAtTime(Math.sin(s),h,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),h,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,h,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),h,.3),this.cicadas.forEach((c,v)=>{const p=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),h,.5)});let i=1/0,f;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,f=c)}f&&(this.poolPanner.positionX.value=f.x,this.poolPanner.positionZ.value=f.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),h,.4),this.outside.gain.setTargetAtTime(1-r*.59,h,.32),this.enabled&&h>=this.nextSong&&this.song(o,a)}}const b1=zt([-100.46,74.56],[45.08,-26.42]),o2=(e,o)=>B(b1,e,o),w2=(e,o)=>ot(b1,e,o),s2={x0:-125,x1:-46,z0:38,z1:154};function Do(e,o,t,a,s,r,n){const[l,u]=o2(a,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:u,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const As=[Do("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Do("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Do("E2B","Eva · bench",2727,38.4,0,235,-20),Do("E2C","Teodoro · inland",2493,0,40,329.6,-15),Do("E2D","Eva · paving",2732,18.8,0,218,-45),Do("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Es,Ln]=A1.find(e=>e.id==="jorge").points,a2=zt([Es[0],Es[1]],[Ln[0]-Es[0],Ln[1]-Es[1]]),n2=(e,o)=>B(a2,e,o),r2={x0:-140,x1:-15,z0:100,z1:198};function To(e,o,t,a,s,r,n,l){const[u,h]=n2(a,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:h,yaw:r,pitch:n,fov:62,note:l}}const Ds=[To("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),To("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),To("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),To("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),To("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),To("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],i2=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),c2=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],l2={x0:-130,x1:49,z0:90,z1:245},Ts=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...c2,...i2],mt=e=>document.getElementById(e);function Yo(e,o){mt("loader-bar").style.width=Math.round(e*100)+"%",mt("loader-text").textContent=o}function Na(e){const o=mt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",mt("loader").hidden=!0}const h2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function f2(e,o){if(s0(Kt[1],e,o)||s0(Kt[2],e,o))return"Calle Elena · covered walkway";if(s0(Kt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Oe.x0&&e<Oe.x1&&o>Oe.z0&&o<Oe.z1)return"North pool";let t="",a=9;for(const s of x0){const r=ao(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function u2(){var ve;const e=Cr(),o=Ts.find(C=>{var q;return C.id===((q=e.cam)==null?void 0:q.toUpperCase())}),t=As.find(C=>{var q;return C.id===((q=e.cam)==null?void 0:q.toUpperCase())}),a=Ds.find(C=>{var q;return C.id===((q=e.cam)==null?void 0:q.toUpperCase())}),s=t?As[0]:a?Ds[0]:o?Ts[0]:Da[0];!t&&!o&&!a&&ec();{const C=new URLSearchParams(location.search);C.get("el")&&(_o.el=Number(C.get("el"))),C.get("az")&&(_o.az=Number(C.get("az")))}Bo&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=mt("view"),n=new An(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Bo&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=An.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let l;try{l=new Jr(r,()=>n.value)}catch(C){Na("WebGL 2 is required. "+C.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){Na("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const u=l.renderer,h=new Ua,i=new Q1(62,16/9,.05,400);h.add(i),Yo(.05,"Lighting the sky");const f=new ni(u);h.add(f.dome);const c=new er(16777215,1);c.castShadow=!0,h.add(c,c.target),l.sun=c;const v=new tr(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let p=s.shafts??1;l.viewEV=s.ev??0;let d=pn(n.value.time);const x=()=>{d=pn(n.value.time),c.color.copy(d.colour),c.intensity=Le.uSunIntensity.value,l.sunColor.copy(d.colour).multiplyScalar(Le.uSunIntensity.value/7),l.shaftGain=(n.value.time==="golden"?3.45:1)*p,l.flare=n.value.time==="midday"?.5:1,tc(c,d.dir,wo[n.value.quality].shadowSize,t?s2:a?r2:o&&l2),u.shadowMap.needsUpdate=!0,f.refreshEnvironment(h);const C=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),q=Le.uSunIntensity.value*Math.pow(C,.6)*.42*(1+.9*Le.uSkyWarm.value);Le.uGroundBounce.value.setRGB(d.colour.r*.4*q,d.colour.g*.26*q,d.colour.b*.17*q)},b=wo[n.value.quality];l.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),g=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[C,q]=g();l.fit(C,q,e.w?1:w()),i.aspect=C/q,i.fov=C<q?78:62,i.updateProjectionMatrix()};S(),x(),Yo(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await h2();const z=t||a||o?null:oc().catch(C=>(console.warn("Miguel banana unavailable",C),null)),k=t?(await aa(async()=>{const{buildEva:C}=await import("./index-D8SsH2Ii.js");return{buildEva:C}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(h):a?(await aa(async()=>{const{buildJorge:C}=await import("./index-CfP_YokR.js");return{buildJorge:C}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(h):o?await(await aa(async()=>{const{buildCoast:C}=await import("./index-DYE9g9n2.js");return{buildCoast:C}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(h):await Zc(h,(C,q)=>Yo(.15+.7*C,q),b),M=await z;M&&((ve=k.group.getObjectByName("W1"))==null||ve.add(M)),l.setAirBoxes(k.airs),u.shadowMap.needsUpdate=!0;const m=new e2({walkable:k.walkable,groundY:k.groundY});function A(C=!1){var q;(q=k.sections)!=null&&q.update(m.x,m.z,C)&&(u.shadowMap.needsUpdate=!0)}const D=new t2(k.emitters);D.setEnabled(n.value.sound);const _=t??a??o??Tr(e.cam),F=(C,q=!0)=>{m.teleport(C.x,C.z,C.yaw,C.pitch,C.y),A(!0);const re=C.time??"golden";q&&(l.viewEV=C.ev??0);const pe=C.sunEl??NaN,Q=C.sunAz??NaN,ge=q?C.warm??0:Le.uSkyWarm.value,Ee=!(Object.is(to.el,pe)&&Object.is(to.az,Q))||ge!==Le.uSkyWarm.value;if(Le.uSkyWarm.value=ge,q&&(p=C.shafts??1,l.shaftGain=(n.value.time==="golden"?3.45:1)*p,to.el=pe,to.az=Q),q&&(!e.time&&n.value.time!==re||Ee)){e.time||(n.value.time=re),x();const he=document.getElementById("s-time");he&&(he.value=re)}if(l.glareWorld=null,l.glareAmt=0,q&&C.glare){m.apply(i,0,0),i.updateMatrixWorld();const we=new V(C.glare[0]*2-1,C.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();l.glareWorld=i.position.clone().addScaledVector(we,11),l.glareAmt=C.glare[2]}const qe=mt("compare");qe.src="photos-ref/"+C.photo+".jpg"};F(_??s,!!_),m.apply(i,0,0),Yo(.92,"Compiling shaders"),await u.compileAsync(h,i),Yo(1,"Ready"),mt("loader").hidden=!0;let L=e.autostart||!e.hud?"play":"title",ee=!!_&&(!e.hud||e.autostart)&&!e.hud;const se=new Set,Y={move:new _t,run:!1,crouch:!1,lookDX:0,lookDY:0};let I=!1,j=!1;const O={id:-1,x:0,y:0,cx:0,cy:0},Z={id:-1,x:0,y:0};let Pe=!1,Ce=0,Be=0;const lt=.0022,bt=mt("hud"),Mt=mt("panel"),pt=mt("title"),ht=C=>{const q=mt("toast");q.textContent=C,q.classList.add("show"),clearTimeout(ht.h),ht.h=window.setTimeout(()=>q.classList.remove("show"),1800)},fe=C=>{L=C,pt.hidden=C!=="title",bt.hidden=C==="title"||!e.hud,Mt.hidden=C!=="pause",C!=="play"&&document.pointerLockElement&&document.exitPointerLock()};fe(L);const Ae=()=>{L==="play"&&n.value.sound&&D.start()};window.addEventListener("click",Ae),window.addEventListener("pointerdown",Ae),window.addEventListener("touchend",Ae,{passive:!0});const Ke=()=>{if(!(Bo||!e.hud))try{const C=r.requestPointerLock();C&&typeof C.catch=="function"&&C.catch(()=>{})}catch{}};mt("explore").addEventListener("click",()=>{ee=!1,fe("play"),Ke()});const St=()=>fe("pause");mt("title-gear").addEventListener("click",St),mt("btn-pause").addEventListener("click",St),mt("panel-close").addEventListener("click",()=>fe(pt.hidden||L!=="title"?"play":"title")),mt("btn-resume").addEventListener("click",()=>{fe("play"),Ke()}),mt("btn-restart").addEventListener("click",()=>{F(s),fe("play"),Ke(),ht(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&L==="play"&&!Bo&&fe("pause")}),r.addEventListener("click",()=>{L==="play"&&!document.pointerLockElement&&Ke()}),window.addEventListener("keydown",C=>{var q,re;C.repeat||Ae(),se.add(C.code),C.code==="Escape"&&(L==="pause"?(fe("play"),Ke()):L==="play"&&fe("pause")),L==="play"&&(C.code==="KeyF"&&!C.shiftKey&&(n.set("flashlight",!n.value.flashlight),ht(n.value.flashlight?"Torch on":"Torch off")),C.code==="KeyF"&&C.shiftKey&&((re=(q=document.documentElement).requestFullscreen)==null||re.call(q)),C.code==="KeyG"&&(n.set("bounce",!n.value.bounce),ht(n.value.bounce?"Bounced light on":"Bounced light off")),C.code==="KeyC"&&(I=!I),C.code==="KeyP"&&T())}),window.addEventListener("keyup",C=>se.delete(C.code)),window.addEventListener("blur",()=>se.clear()),document.addEventListener("mousemove",C=>{L==="play"&&(document.pointerLockElement===r?(Y.lookDX+=C.movementX*lt,Y.lookDY+=C.movementY*lt):Pe&&(Y.lookDX+=(C.clientX-Ce)*lt*1.4,Y.lookDY+=(C.clientY-Be)*lt*1.4,Ce=C.clientX,Be=C.clientY))}),r.addEventListener("mousedown",C=>{Pe=!0,Ce=C.clientX,Be=C.clientY}),window.addEventListener("mouseup",()=>Pe=!1);const Ye=mt("stick"),jt=Ye.querySelector("i");Ye.addEventListener("touchstart",C=>{const q=C.changedTouches[0],re=Ye.getBoundingClientRect();O.id=q.identifier,O.cx=re.left+re.width/2,O.cy=re.top+re.height/2,O.x=(q.clientX-O.cx)/(re.width/2),O.y=(q.clientY-O.cy)/(re.height/2),C.preventDefault()},{passive:!1});const Vt=C=>{for(const q of Array.from(C.changedTouches))if(q.identifier===O.id){const re=Ye.getBoundingClientRect();let pe=(q.clientX-O.cx)/(re.width/2),Q=(q.clientY-O.cy)/(re.height/2);const ge=Math.hypot(pe,Q);ge>1&&(pe/=ge,Q/=ge),O.x=pe,O.y=Q,jt.style.transform="translate("+pe*34+"px,"+Q*34+"px)"}else q.identifier===Z.id&&(Y.lookDX+=(q.clientX-Z.x)*.0048,Y.lookDY+=(q.clientY-Z.y)*.0048,Z.x=q.clientX,Z.y=q.clientY);C.preventDefault()},Ft=C=>{for(const q of Array.from(C.changedTouches))q.identifier===O.id&&(O.id=-1,O.x=O.y=0,jt.style.transform=""),q.identifier===Z.id&&(Z.id=-1)};r.addEventListener("touchstart",C=>{if(L!=="play")return;const q=C.changedTouches[0];Z.id<0&&(Z.id=q.identifier,Z.x=q.clientX,Z.y=q.clientY),C.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Vt,{passive:!1}),window.addEventListener("touchend",Ft),window.addEventListener("touchcancel",Ft),mt("btn-crouch").addEventListener("click",()=>I=!I),mt("btn-run").addEventListener("click",()=>{j=!j,mt("btn-run").classList.toggle("on",j)}),mt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const yt=[["exposure",C=>(C>=0?"+":"")+C.toFixed(1)+" EV"],["bodycam",C=>Math.round(C*100)+"%"],["motion",C=>Math.round(C*100)+"%"],["sharpness",C=>Math.round(C*100)+"%"]];for(const[C,q]of yt){const re=mt("s-"+C),pe=mt("o-"+C);re.value=String(n.value[C]),pe.textContent=q(Number(re.value)),re.addEventListener("input",()=>{n.set(C,Number(re.value)),pe.textContent=q(Number(re.value))})}const st=mt("s-quality"),Ut=()=>st.querySelectorAll("button").forEach(C=>C.classList.toggle("on",C.dataset.q===n.value.quality));Ut(),st.querySelectorAll("button").forEach(C=>C.addEventListener("click",()=>{const q=C.dataset.q;n.set("quality",q),l.setQuality(wo[q]),S(),x(),Ut(),ht(wo[q].label)}));const d0=mt("s-time");d0.value=n.value.time,d0.addEventListener("change",()=>{n.set("time",d0.value),x()});const y0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[C,q]of y0){const re=mt(C);re.checked=!!n.value[q],re.addEventListener("change",()=>n.set(q,re.checked))}n.on((C,q)=>{for(const[re,pe]of y0)pe===q&&(mt(re).checked=!!C[pe]);q==="sound"&&(D.setEnabled(C.sound),C.sound&&D.start())});const G0=mt("photo-views");for(const C of[...Da,...Ts,...Ds,...As]){const q=document.createElement("button");q.innerHTML="<b>"+C.id+"</b>"+C.label,q.title=C.note+" ("+C.photo+")",q.addEventListener("click",()=>{if(As.includes(C)!==!!t||Ts.includes(C)!==!!o||Ds.includes(C)!==!!a){const re=new URL(location.href);re.searchParams.set("cam",C.id),location.assign(re);return}F(C),fe("play"),Ke()}),G0.appendChild(q)}const wt=mt("t-compare");wt.addEventListener("change",()=>mt("compare").hidden=!wt.checked);const T=()=>{l.render(h,i,{time:performance.now()/1e3,dt:1/60});const C=r.toDataURL("image/jpeg",.92),q=document.createElement("a"),re=new Date,pe=Q=>String(Q).padStart(2,"0");q.download="villacana-"+re.getFullYear()+"-"+pe(re.getMonth()+1)+"-"+pe(re.getDate())+"T"+pe(re.getHours())+"-"+pe(re.getMinutes())+"-"+pe(re.getSeconds())+".jpg",q.href=C,q.click(),ht("Still saved")};mt("btn-save").addEventListener("click",T),window.addEventListener("resize",S);let U=performance.now(),X=0,H=0,oe=0,J=0,te="",ce=0;const le={camera:i,pipeline:l,scene:h,store:n,world:k,player:m,frames:0,fps:0,openPanel:St,goHero:F};window.__pilot=le;const ue=C=>{const q=Math.min(.1,(C-U)/1e3);U=C;const re=C/1e3;Le.uTime.value=re;const pe=n.value;if(Le.uBounce.value+=((pe.bounce?1:0)-Le.uBounce.value)*Math.min(1,q*6),v.intensity=pe.flashlight?14:0,L==="play"&&!ee){const Q=ge=>se.has(ge)?1:0;Y.move.set(Q("KeyD")-Q("KeyA")+O.x,Q("KeyW")+Q("ArrowUp")-Q("KeyS")-Q("ArrowDown")-O.y),Y.lookDX+=(Q("ArrowRight")-Q("ArrowLeft"))*q*1.8,Y.run=se.has("ShiftLeft")||se.has("ShiftRight")||j||Math.hypot(O.x,O.y)>.95,Y.crouch=I,m.update(q,Y,pe.motion)}else L==="title"&&(Y.lookDX=Math.sin(re*.15)*6e-4,Y.lookDY=0,Y.move.set(0,0),m.update(q,Y,pe.motion));if(Y.lookDX=0,Y.lookDY=0,m.apply(i,ee?0:pe.motion,re),A(),f.follow(i),D.update(i.position.x,i.position.y,i.position.z,m.yaw,k.coverAt(m.x,m.z),re),L==="play"&&e.hud){const Q=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":f2(m.x,m.z);Q!==te&&(te=Q,ce=re,mt("place").textContent=Q),mt("place").style.opacity=re-ce<3.5?"1":"0"}k.motes.group.visible=pe.shafts,k.motes.bind(c,l.height/(2*Math.tan(i.fov*Math.PI/360))),l.render(h,i,{time:re,dt:q}),X++,J++,oe+=q,oe>1&&(H=J/oe,J=0,oe=0),le.frames=X,le.fps=Math.round(H),requestAnimationFrame(ue)};m.onStep=C=>D.step(k.surfaceAt(m.x,m.z),C,Y.crouch),requestAnimationFrame(ue)}u2().catch(e=>Na(String(e&&e.message?e.message:e)));export{He as M,b1 as a,Kc as b,a2 as c,n2 as d,Jn as e,$c as f,Vc as g,F0 as h,or as i,w2 as l,Je as m,Ka as p,kt as r,ot as t,$t as x};
