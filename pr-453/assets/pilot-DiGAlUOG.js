const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-s-YDHA4y.js","./asset-BURxRX-V.js","./RoundedBoxGeometry-Bc_MSryB.js","./skeleton-DFbt8Vyp.js","./materials-nrsNUVLx.js","./materials-Bmb4llbE.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-B0oyMUds.js","./junction_lawns-CobQDYWF.js","./index-BLU6Gd7I.js","./jorge-lane-l9xk4hRY.js","./pool-levels-BNWBk6nj.js","./index-DjO7ikOO.js","./smooth-path-C0VIrUXr.js","./paseo-details-D_pf2XgS.js","./catalog-B3iEtq0C.js"])))=>i.map(i=>d[i]);
var h1=Object.defineProperty;var f1=(e,o,t)=>o in e?h1(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var he=(e,o,t)=>f1(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as zn,a as Ke,g as ko,l as u1,m as bo,c as p0,d as Va,n as n0,e as Oo,w as _t,f as _o,G as d1,h as ca,i as la,j as z0,k as l0,o as Ua,s as p1,_ as Us}from"./middle_pool-B0oyMUds.js";import{V as jt,C as Ce,b as H,D as v1,R as Da,H as Cs,B as u0,F as pt,O as m1,S as Ta,M as Ne,c as Ea,W as Pn,L as Yo,d as kt,e as Jt,U as ha,f as g1,g as w1,N as x1,h as b1,P as y1,i as M1,j as S1,I as xs,k as k1,l as z1,m as P1,n as A1,o as Gs,p as An,q as Dn,r as D1,s as T1,t as g0,G as e0,u as qs,v as $a,a as E1,w as j0,x as C1,y as G1,z as Ca,A as q1,E as Ga,J as Kt,K as J0,Q as Is,T as co,X as bs,Y as Tn,Z as I1,_ as vs,$ as $o,a0 as R1,a1 as qa,a2 as oo,a3 as En,a4 as Ba,a5 as _1,a6 as W1,a7 as L1,a8 as F1,a9 as j1,aa as N1}from"./asset-BURxRX-V.js";import{c as r0,a as Rs,d as Ha,b as $s,e as I0,l as Oa,f as es}from"./junction_lawns-CobQDYWF.js";function ms(e){let o=0;for(let t=0;t<e.length;t++){const a=e[t],s=e[(t+1)%e.length];o+=a[0]*s[1]-s[0]*a[1]}return o/2}function A0(e,o,t){let a=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const n=t[s][0],f=t[s][1],u=t[r][0],l=t[r][1];f>o!=l>o&&e<(u-n)*(o-f)/(l-f)+n&&(a=!a)}return a}function Cn(e,o,t,a,s,r){const n=s-t,f=r-a,u=n*n+f*f;let l=u>0?((e-t)*n+(o-a)*f)/u:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*n),o-(a+l*f))}function V1(e,o,t){let a=1/0;for(let s=0;s+1<t.length;s++)a=Math.min(a,Cn(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return a}function U1(e){let o=1/0,t=1/0,a=-1/0,s=-1/0;for(const r of e)o=Math.min(o,r[0]),t=Math.min(t,r[1]),a=Math.max(a,r[0]),s=Math.max(s,r[1]);return[o,t,a,s]}function vt(e,o){const t=Math.hypot(o[0],o[1]),a=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:a,az:s,cx:-s,cz:a}}function Xe(e,o,t){const a=o-e.ox,s=t-e.oz;return[a*e.ax+s*e.az,a*e.cx+s*e.cz]}function Y(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ko=(e,o,t)=>Math.max(o,Math.min(t,e)),Ht={axis:zn.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},et={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:Ke.end,stoneFrom:Ke.across[0]}},Ya={along:8*et.ramp.pitch-et.gate,across:2*et.ramp.pitch-(et.ramp.crossPhase+1.5*et.ramp.pitch)},be=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Xa,apron:Bs,lane:Hs}=Ht,Gn=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Xa.along.map(be)}));
  vec2 d = p - vec2(${Xa.origin.map(be)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${be(Ht.crossing)};
  pitch = apron ? ${be(Bs.pitch)} : ${be(Hs.pitch)};
  edge = (apron ? ${be(Bs.edge)} : ${be(Hs.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${be(Ht.slot)} : ${be(Ht.crossing)}),
              w.y + (apron ? ${be(Bs.crossPhase)} : ${be(Hs.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${be(Ht.slot)}) < ${be(Ht.slotHalfBand)}
      || abs(w.x-${be(Ht.crossing)}) < ${be(Ht.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ka,ramp:$1,porch:Za}=et,B1=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${be(Ka.phase)},0.);
  vec2 landing = (p + vec2(${be(Ya.along)},${be(Ya.across)}))
                  * (${be(Ka.pitch)}/${be($1.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${be(Za.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${be(Za.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,H1=`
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
`,so=vt(Ht.axis.origin,Ht.axis.along),w0=(e,o)=>Xe(so,e,o),Nt=(e,o)=>Y(so,e,o),qn=30,O1=vt(r0.foot,[r0.toward[0]-r0.foot[0],r0.toward[1]-r0.foot[1]]),Ia=e=>Y(O1,qn,-e),_s=w0(...Ia(0))[0],zo=[[2,.85],[6.4,.95],[Ht.slot,.57],[Ht.crossing,.57],[_s,.6]];function yo(e){for(let o=1;o<zo.length;o++){const[t,a]=zo[o-1],[s,r]=zo[o];if(e<=s)return a+(r-a)*Math.max(0,(e-t)/(s-t))}return .6}function Y1(e,o){const[t,a]=w0(e,o);return t>=2&&t<_s&&Math.abs(a)<1.15?yo(t):void 0}function X1(e,o){const[t,a]=w0(e,o);return t>=2.2&&t<_s+.35&&Math.abs(a)<(t<=11.45?.78:.69)}function fa(e,o){const[t,a]=w0(e,o);return t<25.6&&Math.abs(a)<2.3}function K1(e,o){const[t,a]=w0(e,o);return t>14&&t<25.7&&a>0&&a<2.25}function Z1(e,o){const[t,a]=w0(e,o);return a>0&&a<1.25&&(Math.abs(t-17.48)<.93&&a>.67||Math.abs(t-22.83)<.86&&a>.54)}function ys(e){const o=e.map(t=>t.length);return()=>e.forEach((t,a)=>{t.length=o[a]})}const N0={x:-170.47,z:63.99,turn:-45,soil:.6},Bo=93.6,Wo=Bo-Rs.end,Oe=-.27,Lo=-Rs.across[0],eo=Rs.risers.map(e=>Bo-e),Mo=71.7,Ws=123;function wo(e,o){return o<Lo?Oe*eo.filter(t=>e>t).length/eo.length:Oe*Ko((e-Wo)/Rs.end,0,1)}function Q1(e,o){const[t,a]=w0(e,o);if(t>=Mo&&t<=Ws&&Math.abs(a)<=.95)return wo(t,a);if(t>=94.6&&t<=96.6&&a>=-2&&a<-.95)return Oe}function J1(e,o){const[t,a]=w0(e,o);return t>=64&&t<Ws-.35&&Math.abs(a)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&a>-1.76&&a<0}function Os(e,o){const[t,a]=Nt(e,o);return{x:t,z:a}}const er=[[26,-.45,1.5],[29.7,-.45,1.5]],W0=vt(ko.center,ko.forward),D0=(e,o)=>Y(W0,e,o),In=(e,o)=>Xe(W0,e,o),{beds:tr,openings:or,doorway:Ys,paving:ua}=u1,da=[...ua.sections,...er],Po=da.slice(1).flatMap(([e,o,t],a)=>{const[s,r,n]=da[a];return s<e?[{a:s,b:e,l:r,r:o,t:n,s:t}]:[]});function Qa(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,a]=In(e,o),s=.23;if(t<-7.6||t>da.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(a)<ko.opening/2-s;const r=Po.find(f=>t<=f.b),n=(t-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+s&&a<r.t+(r.s-r.t)*n-s}const Rn=or.map(e=>{const[o,t]=e.facade,a=t[0]-o[0],s=t[1]-o[1],r=vt(o,[a,s]);return{...e,frame:r,mid:Math.hypot(a,s)*e.at}}),Pt=vt([...et.origin],[...et.along]),Mt=et.end,Fo=[0,10,18,20.78,22.212226,23.61,29.5,Mt],Xt=e=>-.88552083*Math.max(0,(e-29.5)/(Mt-29.5)),M0=(e,o=0)=>Y(Pt,e,o+Xt(e)),Xs=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(et.gate-et.ramp.end)/13.2];function ct(e){const o=Math.max(1,Fo.findIndex(t=>t>=e));return Xs[o-1]+(Xs[o]-Xs[o-1])*(e-Fo[o-1])/(Fo[o]-Fo[o-1])}function Ls(e,o){const[t,a]=Xe(Pt,e,o);return[t,a-Xt(t)]}function sr(e,o){const[t,a]=Ls(e,o);if(Math.abs(t-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(t>=-1e-7&&t<=Mt&&Math.abs(a)<=1)return ct(t)}function ar(e,o){const[t,a]=Ls(e,o);if(!(t<-.5||t>Mt||Math.abs(a)>1.5))return Math.abs(t-22.212226)<.77&&a<-.74?!0:t>=-1e-7&&Math.abs(a)<(t>Mt-.45?.61:.77)}const nr=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,a])=>[[e,t],[o,t],[o,a],[e,a]].map(([s,r])=>Y(Pt,s,r)));function rr(e,o){const[t,a]=Xe(Pt,e,o);return t>11&&t<34.6&&a>-4.2&&a<5.4}const ir=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,a,s])=>{const[r,n]=M0(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:r,z:n,yaw:Number(t),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),cr=[{s:11.45,c:-2.34,y:2.29,nx:-Pt.ax,nz:-Pt.az},{s:26.68,c:1.04,y:2.03,nx:-Pt.cx,nz:-Pt.cz}].map(({s:e,c:o,y:t,nx:a,nz:s})=>{const[r,n]=Y(Pt,e,o);return{x:r,y:t,z:n,nx:a,nz:s,w:.69,text:"CALLE EVA"}}),jo={x0:-186,x1:-117,z0:10,z1:126},lr={x0:-250,x1:-100,z0:-20,z1:140},hr=36.4552,fr=-5.05,[ur,dr]=D0(-1.45,0),[pr,vr]=D0(12,.14),pa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ir,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Os(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Os(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Os(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ur,z:dr,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:pr,z:vr,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function mr(e){if(!e)return null;const o=e.toUpperCase();return pa.find(t=>t.id===o)??null}const ao={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ts={grain:.019,halo:.032,fringe:0,distort:.103},Ja={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function gr(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),a=s=>{const r=e.get(s);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in ao?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const Go=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function os(){const e=new v1(new Uint16Array(4),1,1,1);return e.format=Da,e.type=Cs,e.needsUpdate=!0,e}const Ge={uTime:{value:0},uSunDir:{value:new H(0,1,0)},uSunColor:{value:new Ce(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Ce(.8,.6,.4)},uSkyZenith:{value:new Ce(.1,.2,.4)},uSkyMid:{value:new Ce(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Ce(1,.5,.2)},uSkyGround:{value:new Ce(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:os()},uProbeB:{value:os()},uProbeC:{value:os()},uProbeD:{value:os()},uProbeOrigin:{value:new H(0,0,0)},uProbeSize:{value:new H(1,1,1)},uProbeOn:{value:0},uPcss:{value:new jt(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new jt(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new jt(0,0,-100,1))},uGroundBounce:{value:new Ce(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new jt(0,0,0,0))},uSkyWarm:{value:0}},Ra=new u0;Ra.setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3));Ra.setAttribute("uv",new pt([0,0,2,0,0,2],2));const wr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Zo=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,xr=new m1(-1,1,1,-1,0,1),_n=new Ta,_a=new Ne(Ra,void 0);_a.frustumCulled=!1;_n.add(_a);function v0(e,o,t={}){return new Ea({vertexShader:wr,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function m0(e,o,t){_a.material=o,e.setRenderTarget(t),e.render(_n,xr)}function S0(e,o,t={}){return new Pn(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Cs,format:Da,minFilter:Yo,magFilter:Yo,depthBuffer:!1,generateMipmaps:!1,...t})}const br=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Zo}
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
}`,yr=`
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
}`;class Mr{constructor(o,t){he(this,"rt");he(this,"tmp");he(this,"gtao");he(this,"blur");he(this,"frame",0);this.rt=S0(o,t,{type:ha}),this.tmp=S0(o,t,{type:ha}),this.gtao=v0(br,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Jt},uProj:{value:new Jt},uRes:{value:new kt(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=v0(yr,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new kt(1/o,1/t)},uProjInv:{value:new Jt}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,a,s){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=s,r.uProjInv.value.copy(t.projectionMatrixInverse),r.uProj.value.copy(t.projectionMatrix),r.uFrame.value=this.frame++%16,m0(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(t.projectionMatrixInverse),m0(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Sr=`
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
}`,kr=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class zr{constructor(o,t){he(this,"down",[]);he(this,"up",[]);he(this,"downMat");he(this,"upMat");he(this,"levels",5);this.downMat=v0(Sr,{tSrc:{value:null},uTexel:{value:new kt},uClamp:{value:40}}),this.upMat=v0(kr,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new kt},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const s=Math.pow(2,a+1);this.down.push(S0(o/s,t/s)),this.up.push(S0(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,a,s){let r=t,n=a,f=s;for(let h=0;h<this.levels;h++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/f),m0(o,this.downMat,this.down[h]),r=this.down[h].texture,n=this.down[h].width,f=this.down[h].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,i=this.down[this.levels-1].height;for(let h=this.levels-1;h>=0;h--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[h].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/i),this.upMat.uniforms.uMix.value=h===this.levels-1?0:.85,m0(o,this.upMat,this.up[h]),u=this.up[h].texture,l=this.up[h].width,i=this.up[h].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Pr=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Zo}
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
}`,Ar=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Zo}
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
}`,Dr=`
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
}`;class Tr{constructor(o,t){he(this,"merged");he(this,"ldr");he(this,"fxaa");he(this,"merge");he(this,"comp");this.merged=S0(o,t,{generateMipmaps:!0,minFilter:g1}),this.ldr=S0(o,t,{type:ha}),this.fxaa=v0(Dr,{tSrc:{value:null},uRes:{value:new kt(o,t)}}),this.merge=v0(Pr,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new kt(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new jt(0,0,0,0)},uGRes:{value:new kt(o,t)}}),this.comp=v0(Ar,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new kt(o,t)},uEV:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ts.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ts.halo},uFringe:{value:ts.fringe},uDistort:{value:ts.distort},uAutoExp:{value:1},uSunUV:{value:new H},uSunCol:{value:new Ce},uFlare:{value:1},uGlare:{value:new H},uWarm:Ge.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,a,s){this.merge.uniforms.uHazeCol.value.set(o,t,a,s)}mergeInputs(o,t,a,s,r,n,f,u,l){const i=this.merge.uniforms;i.tDepth.value=f??null,u&&(i.uNear.value=u.near,i.uFar.value=u.far),l&&i.uShaftRes.value.copy(l),i.tColor.value=t,i.tG.value=a,i.tAO.value=s,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=s?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,m0(o,this.merge,this.merged)}finish(o,t,a,s,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=t,n.tBloom.value=a,n.tExp.value=s,n.tG.value=r.gbuf,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,m0(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,m0(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Er=`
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
}`;class Cr{constructor(){he(this,"a",S0(1,1));he(this,"b",S0(1,1));he(this,"mat");he(this,"first",1);this.mat=v0(Er,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new kt(1,1)}})}get texture(){return this.a.texture}render(o,t,a,s,r,n){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=n,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(r,.1),f.uFirst.value=this.first,f.uSize.value.set(a,s),this.first=0,m0(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const xt={segments:24,rectangles:8,mats:4,air:4};function Ao(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function uo(e){return{value:Array.from({length:e},()=>new jt(0,0,0,0))}}function ss(e,o){const t=new Map;for(const a of e){if(!a.id||t.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);t.set(a.id,a)}return t}function Gr(e){const o=ss(e,"section"),t=new Map;let a=0,s=0,r=0;for(const b of o.values()){t.set(b.id,ss(b.lanes,b.id+" lane")),ss(b.rectangles,b.id+" rectangle"),ss(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);a+=w.pts.length-1}s+=b.rectangles.length,r+=b.mats.length}Ao("lane segments",a,xt.segments),Ao("rectangles",s,xt.rectangles),Ao("mats",r,xt.mats);const n=uo(xt.segments),f=uo(xt.segments),u=uo(xt.rectangles),l=uo(xt.rectangles),i=uo(xt.rectangles),h=uo(xt.mats),c={value:new jt(0,0,0,0)};let v=0,p=0,d=0;for(const b of o.values()){const w=t.get(b.id);for(const m of[...w.keys()].sort()){const M=w.get(m);let z=0;for(let k=1;k<M.pts.length;k++){const[P,g]=M.pts[k-1],[A,D]=M.pts[k],F=Math.hypot(A-P,D-g);if(!(F>0&&Number.isFinite(F)&&M.hw>0))throw Error(`Invalid segment ${b.id}/${m}/${k-1}`);n.value[v].set(P,g,A,D),f.value[v++].set(M.hw,M.front,z,M.kind),z+=F}}for(const m of b.rectangles)u.value[p].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),l.value[p].set(m.a0,m.a1,m.c0,m.c1),i.value[p++].set(m.kind,m.y,0,0);for(const m of b.mats)h.value[d].set(m.x,m.z,m.along,m.angle),c.value.setComponent(d++,m.across)}function x(b,w,m){var z,k;const M=(k=(z=t.get(b))==null?void 0:z.get(w))==null?void 0:k.pts;if(!(M!=null&&M[m])||!M[m+1])throw Error(`Missing paving axis ${b}/${w}/${m}`);return{value:new jt(...M[m],...M[m+1])}}return{segment:x,uniforms:{uLaneA:n,uLaneB:f,uRectA:u,uRectB:l,uRectC:i,uMatA:h,uMatAcross:c}}}const qr=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${xt.air}]; uniform vec4 uAirB[${xt.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Zo}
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
  for (int i = 0; i < ${xt.air}; i++) {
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
  for (int i = 0; i < ${xt.air}; i++) {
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
}`;class Ir{constructor(o,t,a,s){he(this,"rt");he(this,"mat");he(this,"frame",0);he(this,"invVP",new Jt);Ao("shaft air boxes",s.length,xt.air),this.rt=S0(o,t);const r=Array.from({length:xt.air},()=>new jt),n=Array.from({length:xt.air},()=>new jt);s.forEach((f,u)=>{r[u].set(f.cx,f.cz,f.halfLen,f.halfWidth),n[u].set(f.ax,f.az,f.density,f.height)}),this.mat=v0(qr,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Jt},uCam:{value:new H},uSunDir:{value:new H},uSunColor:{value:new Ce},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r,n){const f=s.shadow.map;if(!f)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=a,u.tShadow.value=f.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(r),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=n,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,m0(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Rr=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Zo}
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
}`;class _r{constructor(o,t,a){he(this,"rt");he(this,"mat");he(this,"frame",0);this.rt=S0(o,t),this.mat=v0(Rr,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Jt},uProjInv:{value:new Jt},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,a,s,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=s,n.tG.value=r,n.uProj.value.copy(t.projectionMatrix),n.uProjInv.value.copy(t.projectionMatrixInverse),n.uFrame.value=this.frame++%16,m0(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Wr=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Lr{constructor(o,t){he(this,"renderer");he(this,"sceneRT");he(this,"width",2);he(this,"height",2);he(this,"preset",ao.balanced);he(this,"caps");he(this,"ao",null);he(this,"shafts",null);he(this,"ssr",null);he(this,"bloom");he(this,"exposure",new Cr);he(this,"comp");he(this,"debugMat",v0(Wr,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));he(this,"airs",[]);he(this,"sun",null);he(this,"sunColor",new Ce(1,1,1));he(this,"shaftGain",1);he(this,"flare",1);he(this,"glareWorld",null);he(this,"glareAmt",0);he(this,"glareV",new H);he(this,"hazeDensity",.03);he(this,"hazeScale",1.1);he(this,"preRender",[]);he(this,"debug",null);he(this,"fixedExposure",null);he(this,"viewEV",0);he(this,"sunUV",new H);he(this,"sunTmp",new H);he(this,"camera",null);he(this,"shaftResV",new kt(1,1));this.settings=t;const a=new w1({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=x1,a.outputColorSpace=b1,a.shadowMap.enabled=!0,a.shadowMap.type=y1,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const s=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ge.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,a,s=1){let r=o*a,n=t*a;const f=this.preset.maxPixels,u=Math.min(1,Math.sqrt(f/(r*n)))*s;r=Math.max(2,Math.round(r*u)),n=Math.max(2,Math.round(n*u)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var l,i,h,c;const o=this.width,t=this.height,a=this.preset,s=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const r=new M1(o,t);r.type=S1,this.sceneRT=new Pn(o,t,{type:Cs,format:Da,count:2,samples:s,minFilter:Yo,magFilter:Yo,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=v=>[Math.max(2,Math.round(o*v)),Math.max(2,Math.round(t*v))];if((i=this.ao)==null||i.dispose(),this.ao=null,a.gtao!=="off"){const[v,p]=n(a.gtao==="half"?.5:1);this.ao=new Mr(v,p)}(h=this.shafts)==null||h.dispose();const[f,u]=n(a.rayScale);if(this.shafts=new Ir(f,u,a.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,a.ssr!=="off"){const[v,p]=n(a.ssr==="half"?.5:1);this.ssr=new _r(v,p,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new zr(o,t),this.comp?this.comp.resize(o,t):this.comp=new Tr(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,a){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,t);this.camera=t,Ge.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const n=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,t,n,u),l=this.ao.rt.texture);let i=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,t,n,this.sun,this.sunColor,this.shaftGain)&&(i=this.shafts.rt.texture);let h=null;this.ssr&&r.reflections&&(this.ssr.render(s,t,f,n,u),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,u,l,i,h,n,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,a,r),s.setRenderTarget(null)}finishFrom(o,t,a){const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,m0(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new H(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),f=new H(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(f)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:t.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const a=this.renderer,s=this.settings();for(const h of this.preRender)h(a,o,t);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,t);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(a,t,r,f),u=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(a,t,r,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;return this.ssr&&s.reflections&&(this.ssr.render(a,t,n,r,f),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,f,u,l,i,r,t,this.shaftRes()),this.comp.merged.texture}}const b0=Math.PI/180;function Fr(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,n=(357.528+.9856003*s)%360*b0,f=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*b0,u=(23.439-4e-7*s)*b0,l=Math.asin(Math.sin(u)*Math.sin(f)),i=Math.atan2(Math.cos(u)*Math.sin(f),Math.cos(f)),c=((280.46061837+360.98564736629*s)%360+t)*b0-i,v=o*b0,p=Math.sin(v)*Math.sin(l)+Math.cos(v)*Math.cos(l)*Math.cos(c),d=Math.asin(p),x=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(v)-Math.tan(l)*Math.cos(v))+Math.PI;return{elevation:d/b0,azimuth:(x/b0%360+360)%360}}function jr(e){const o=e.elevation*b0,t=e.azimuth*b0;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Nr(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*b0)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(n=>Math.exp(-n*t)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const Vr={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},So={el:NaN,az:NaN},V0={el:NaN,az:NaN};function en(e){const o=Vr[e],t=Fr(new Date(o.when),hr,fr);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(V0.el)&&Number.isFinite(V0.az)&&(t.elevation=V0.el,t.azimuth=V0.az),Number.isFinite(So.el)&&(t.elevation=So.el),Number.isFinite(So.az)&&(t.azimuth=So.az);const a=jr(t),s=new H(a[0],a[1],a[2]).normalize(),r=Nr(e==="golden"?Math.min(t.elevation,Ge.uSkyWarm.value>0?5.5:8.5):t.elevation),n=new Ce(r[0],r[1],r[2]);return Ge.uSunDir.value.copy(s),Ge.uSunColor.value.copy(n),Ge.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ge.uSkyHorizon.value.setRGB(...o.horizon),Ge.uSkyMid.value.setRGB(...o.mid),Ge.uSkyZenith.value.setRGB(...o.zenith),Ge.uSkyGlow.value.setRGB(...o.glow),Ge.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:n}}const Ur=`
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
}`,$r=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,tn=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Ur}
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
}`;function on(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const a=e?tn:tn.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ea({vertexShader:$r,fragmentShader:a,defines:t,uniforms:{uSunDir:Ge.uSunDir,uSunColor:Ge.uSunColor,uSkyHorizon:Ge.uSkyHorizon,uSkyMid:Ge.uSkyMid,uSkyGain:e?Ge.uSkyGain:{value:1},uExpTex:Ge.uExpTex,uSkyZenith:Ge.uSkyZenith,uSkyGlow:Ge.uSkyGlow,uSkyGround:Ge.uSkyGround,uSkyWarm:Ge.uSkyWarm,uDisc:{value:60}},side:A1,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Br{constructor(o){he(this,"dome");he(this,"cubeRT");he(this,"cubeCam");he(this,"capScene",new Ta);he(this,"pmrem");he(this,"envRT",null);this.renderer=o;const t=new xs(1,3);this.dome=new Ne(t,on(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Ne(t,on(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new k1(128,{type:Cs,generateMipmaps:!1}),this.cubeCam=new z1(.1,10,this.cubeRT),this.pmrem=new P1(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class We{constructor(){he(this,"pos",[]);he(this,"nor",[]);he(this,"uv",[]);he(this,"idx",[]);he(this,"seeds",[]);he(this,"seed",0);he(this,"extra",{});he(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,a,s,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(a,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const u=this.extraSize[f],l=r&&r[f]?r[f]:new Array(u).fill(0);for(let i=0;i<u;i++)this.extra[f].push(l[i])}return n}tri(o,t,a){this.idx.push(o,t,a)}quad(o,t,a,s,r=0,n=0,f){const u=sn(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),h=this.vertex(o,u,r,n,f),c=this.vertex(t,u,r+l,n,f),v=this.vertex(a,u,r+l,n+i,f),p=this.vertex(s,u,r,n+i,f);this.tri(h,c,v),this.tri(h,v,p)}quadUV(o,t,a,s,r,n,f,u){const l=sn(o,t,s),i=this.vertex(o,l,r[0],r[1]),h=this.vertex(t,l,n[0],n[1]),c=this.vertex(a,l,f[0],f[1]),v=this.vertex(s,l,u[0],u[1]);this.tri(i,h,c),this.tri(i,c,v)}box(o,t,a,s,r,n){this.quad([o,t,n],[s,t,n],[s,r,n],[o,r,n],o,t),this.quad([s,t,a],[o,t,a],[o,r,a],[s,r,a],-s,t),this.quad([s,t,n],[s,t,a],[s,r,a],[s,r,n],n,t),this.quad([o,t,a],[o,t,n],[o,r,n],[o,r,a],-a,t),this.quad([o,r,n],[s,r,n],[s,r,a],[o,r,a],o,-n),this.quad([o,t,a],[s,t,a],[s,t,n],[o,t,n],o,a)}obox(o,t,a,s,r,n,f,u){const l=-s,i=a,h=r/2,c=n/2,v=(m,M)=>[o+a*m+l*M,t+s*m+i*M],p=v(-h,-c),d=v(h,-c),x=v(h,c),b=v(-h,c),w=(m,M)=>this.quad([m[0],f,m[1]],[M[0],f,M[1]],[M[0],u,M[1]],[m[0],u,m[1]],0,f);w(d,p),w(x,d),w(b,x),w(p,b),this.quad([p[0],u,p[1]],[b[0],u,b[1]],[x[0],u,x[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,a=!0,s,r=[]){const n=[...o];for(const c of r)n.push(...c);const f=o.map(c=>new kt(c[0],c[1])),u=r.map(c=>c.map(v=>new kt(v[0],v[1]))),l=Gs.triangulateShape(f,u),i=a?[0,1,0]:[0,-1,0],h=this.vertexCount;for(const c of n){const v=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],t,c[1]],i,v[0],v[1])}for(const c of l){const v=n[c[0]],p=n[c[1]],d=n[c[2]];(p[0]-v[0])*(d[1]-v[1])-(p[1]-v[1])*(d[0]-v[0])<0===a?this.tri(h+c[0],h+c[1],h+c[2]):this.tri(h+c[0],h+c[2],h+c[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+t)}build(){const o=new u0;o.setAttribute("position",new pt(this.pos,3)),o.setAttribute("normal",new pt(this.nor,3)),o.setAttribute("uv",new pt(this.uv,2)),o.setAttribute("aSeed",new pt(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new pt(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new An(this.idx,1):new Dn(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function sn(e,o,t){const a=o[0]-e[0],s=o[1]-e[1],r=o[2]-e[2],n=t[0]-e[0],f=t[1]-e[1],u=t[2]-e[2];let l=s*u-r*f,i=r*n-a*u,h=a*f-s*n;const c=Math.hypot(l,i,h)||1;return l/=c,i/=c,h/=c,[l,i,h]}const Hr=`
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
`,Or=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,an=`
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
`;function $e(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new D1({...o,clearcoat:1}):new T1(o);return t.shadowSide=g0,t.onBeforeCompile=a=>{if(a.uniforms.uTime=Ge.uTime,a.uniforms.uWind=Ge.uWind,a.uniforms.uSunDir=Ge.uSunDir,a.uniforms.uSunColor=Ge.uSunColor,a.uniforms.uBounce=Ge.uBounce,a.uniforms.uProbeOn=Ge.uProbeOn,a.uniforms.uProbeA=Ge.uProbeA,a.uniforms.uProbeB=Ge.uProbeB,a.uniforms.uProbeC=Ge.uProbeC,a.uniforms.uProbeD=Ge.uProbeD,a.uniforms.uProbeOrigin=Ge.uProbeOrigin,a.uniforms.uProbeSize=Ge.uProbeSize,a.uniforms.uPcss=Ge.uPcss,a.uniforms.uFlash=Ge.uFlash,a.uniforms.uCoverA=Ge.uCoverA,a.uniforms.uCoverB=Ge.uCoverB,a.uniforms.uGroundBounce=Ge.uGroundBounce,a.uniforms.uSkyWarm=Ge.uSkyWarm,e.uniforms)for(const n of Object.keys(e.uniforms))a.uniforms[n]=e.uniforms[n];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Or}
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
${Hr}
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
`+an:an),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function Ye(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function X0(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function E(e,o,t){return o+(t-o)*e()}function Ee(e,o,t){const[a,s]=Nt(e,o);return new H(a,t,s)}const Gt=e=>[e.x,e.y,e.z];function dt(e,o,t,a,s=a,r=6){const n=t.clone().sub(o).normalize(),f=n.clone().cross(Math.abs(n.y)>.9?new H(1,0,0):new H(0,1,0)).normalize(),u=n.clone().cross(f),l=i=>f.clone().multiplyScalar(Math.cos(i*2*Math.PI/r)).addScaledVector(u,Math.sin(i*2*Math.PI/r));for(let i=0;i<r;i++){const h=l(i),c=l(i+1);if(r>=6&&a>=.01)for(const[v,p,d]of[[o,a,-1],[t,s,1]]){const x=Gt(n.clone().multiplyScalar(d)),b=e.vertex(Gt(v),x,0,0),w=m=>e.vertex(Gt(v.clone().addScaledVector(m,p)),x,m.dot(f)*p,m.dot(u)*p);e.tri(b,w(d>0?h:c),w(d>0?c:h))}e.quad(Gt(o.clone().addScaledVector(h,a)),Gt(o.clone().addScaledVector(c,a)),Gt(t.clone().addScaledVector(c,s)),Gt(t.clone().addScaledVector(h,s)))}}const q0=(e,o,t)=>new H(o*Math.cos(e),t,o*Math.sin(e));function Wa(e,o,t,a){function s(u,l,i){t(u,l,.005,.0015,3);const h=e()*.5;for(let c=0;c<11;c++){const v=c*2.4+l.x*.9,p=c%2===0||o>=.75,d=.06+e()*.085,x=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,m=h+.18*e();p&&a(u.clone().lerp(l,c/10),v,d,x,b,w,m)}if(i&&e()<.34)for(let c=0;c<6;c++)a(l,c*1.047,.044,.03,.055+e()*.029,.025,i)}function r(u,l,i,h,c=0){for(let v=0;v<8;v++){const p=v*2.4+l,d=u.clone().add(q0(p,h*.58,i*(.34+e()*.31)));t(u,d,.017,.006,5);for(let x=0;x<5;x++){const b=p+x*.91-1.82,w=d.clone().add(q0(b,h*(.34+e()*.45),i*(.08+e()*.35)));s(d,w,c)}}}function n(u,l,i,h){t(u,l,.026,.017),t(l,i,.018,.009);for(let c=0;c<8;c++){const v=i.clone().lerp(l,e()**2),p=v.clone().add(q0(2.4*c,.19+e()*.24,e()*.45-.12));t(v,p,.009,.004,4);for(let d=0;d<4;d++)s(p,p.clone().add(q0(d*1.57,.12+e()*.15,e()*.43-.22)),h)}}function f(u,l,i){t(u,l,.133,.085,9);for(const h of i)t(l,h,.078,.051,9);for(let h=0;h<13;h++){const c=i[h%i.length],v=c.clone().add(q0(h*2.4,.23+e()*.23,.04+e()*.2)),p=v.clone().add(q0(h*2.4+.38,.39+e()*.64,.11+e()*.84));t(c,v,.042,.03),t(v,p,.03,.013);for(let d=0;d<12;d++){const x=p.clone().add(q0(d*2.4,.52,e()*.83-.31));t(p,x,.014,.004,4);for(let b=0;b<6;b++)s(x,x.clone().add(q0(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:f}}const nn=new H(0,1,0),as=(e,o,t)=>new H(o*Math.cos(e),t,o*Math.sin(e));function Yr(e,o){const t=new e0;t.name="W1-planting";let a=Ye(3090);const s=new We,r=new We,n=new We;function f(x,b,w,m,M,z,k,P=2){const g=as(b+Math.PI/2,1,0),A=as(b,w,M);s.seed=k;const D=g.clone().multiplyScalar(8e-4);let F=[x.clone().sub(D),x,x.clone().add(D)];for(let U=1;U<=P;U++){const j=U/P,_=x.clone().addScaledVector(A,j).addScaledVector(nn,-z*j*j),se=m*(.035+.965*Math.sin(j*Math.PI)**.64),re=_.clone().addScaledVector(nn,-.24*se),Q=[re.clone().addScaledVector(g,-se),_,re.clone().addScaledVector(g,se)];for(let I=0;I<2;I++)s.quadUV(Gt(F[I]),Gt(Q[I]),Gt(Q[I+1]),Gt(F[I+1]),[I/2,(U-1)/P],[I/2,j],[(I+1)/2,j],[(I+1)/2,(U-1)/P]);F=Q}}const{climber:u,shrub:l,tree:i}=Wa(()=>a(),o,(x,b,w,m,M)=>{if(dt(r,x,b,Math.max(w,.007),Math.max(m,.0035),M),M===5&&x.y<.69)for(let z=1;z<=6;z++)f(x.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(x,b,w,m,M,z,k)=>{const P=k>.7?.93:x.y>1.55?1.57:1.17;f(x,b,w*P,m*P,M,z*P,k)});for(let x=11.82;x<25.6;x+=.245+a()*.1)l(Ee(x,-1.31,.678),x,.59+.19*a(),.22);a=Ye(4094428816);for(const[x,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Ee(x,-1.76,.67);for(let M=-2;M<=2;M++){const z=m.clone().lerp(Ee(x+M*.38,-1.68,.69+b),.62),k=Ee(x+M*.43,-1.73+a()*.14,.67+b+a()*.37);u(m,z,k,w)}}a=Ye(3092);for(let x=-3;x<=3;x++)u(Ee(28.25,-1.76,.68),Ee(28.25+x*.18,-1.8,1.46),Ee(28.25+x*.41,-1.69,1.87+.17*a()),.91);a=Ye(3685289768);for(const x of[19.13,23.93,24.33]){const b=Ee(x,-1.4,1.43+a()*.35);dt(r,Ee(x+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)f(b,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Ye(687629809);const h=Ee(7.5,-2.03,2.36);dt(n,Ee(7.26,-1.85,1.37),h,.165,.121,9);for(let x=0;x<17;x++){const b=x*2.4,w=h.clone().add(as(b,.48,.71-x*.056));dt(r,h,w,.026,.015);for(let m=-8;m<=8;m++)f(w,b+m*.123,.69-.003*m*m,.047,.75-x*.044,.25+a()*.31,.33+a()*.29,4)}a=Ye(2770714907);for(let x=6.57;x<8.82;x+=.31)l(Ee(x,-1.3,1.38),x,.19,.24,.81);a=Ye(724199201);const c=Ee(11.84,-1.65,1.31);dt(n,Ee(11.82,-1.54,.684),c,.14,.109,9);for(let x=0;x<19;x++){const b=x*2.4,w=.63+.15*a(),m=.95-.032*x;let M=c;for(let z=1;z<=20;z++){const k=z/20,P=c.clone().add(as(b,w*k,m*k-.38*k*k));if(dt(r,M,P,.009,.007,3),z>=3)for(const g of[-1,1])f(P,b+g*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);M=P}}a=Ye(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(Ee(x,-1.53,.68),x,(x<14?1.51:.91)+.39*a(),.35,x<13?.81:.91);a=Ye(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])l(Ee(x,-1.43,.68),x,1.39+a()*.38,.29);a=Ye(1925033327);const v=Ee(13.43,2.26,2.57);i(Ee(13.75,2.33,0),v,[Ee(13.04,2.37,3.15),Ee(13.79,2.13,2.96),Ee(13.39,1.76,3.34)]);const p=$e({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=g0;const d=new Ne(s.build(),p);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[x,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const m=new Ne(b.build(),w);m.name=x,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof Ne&&x.geometry.dispose();p.dispose()},t}const Ms=vt(Nt(0,0),[22.77,45.73]),no=(e,o=0)=>Y(Ms,e,-o);function L0(e,o){const[t,a]=Xe(Ms,e,o);return[t,-a]}const F0=e=>.85-.04*Ko((e-2)/42,0,1),C0=[1.35,2.8],To=C0[0]-.38,Ss=e=>{const o=Ko((1.56-e)/.56,0,1);return C0[0]-(C0[0]-To)*o*o},Wn=(e,o)=>ct(e)-.39*Ko((o-1)/4.3,0,1);function Xr(e,o){const[t,a]=L0(e,o);if(!(t<-2||t>53||a<-2.4||a>10.5)){if(t>44){const[s,r]=Ls(e,o);if(s>=Ss(r)&&s<=C0[1]&&r>=1&&r<=5.3)return Wn(s,r);if(s<=0&&Math.abs(r)<=1)return F0(t)}if(a<=1.85||w0(e,o)[0]<=2&&t<2)return F0(t)}}function Kr(e,o){const[t,a]=L0(e,o);if(t<-1.45||t>53||a<-1.83||a>10.5)return!1;if(t<47.75&&a<1.72)return!0;if(t<2){const[n,f]=w0(e,o);return n<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[s,r]=Ls(e,o);return s<=.05&&Math.abs(r)<.76||s>Ss(r)+.2&&s<C0[1]-.2&&r>.65&&r<5.05}const P0=.5,K0=p0.steps.end+.65;function Zr(e,o){const t=[],a=([_,se],re)=>[_,re,se],s=(_,se,re)=>a(Y(e,_,se),re),r=(_,se,re)=>a(Y(o,_,se),re),n=p0.steps.width/2,f=p0.steps.risers[0],u=p0.steps.end,l=bo.planter.ring,i=a(l[5],0),h=a(l[4],0),c=a(l[3],0),v=s(f,-n,0),p=s(u,-n,P0),d=s(K0,-n,P0),x=s(K0,n,P0),b=r(Ke.end,Ke.across[1],P0),w=r(Ke.end,1.05,P0),m=[-139.4,P0,99.8],M=[-141.1,0,99.8],z=s(K0+1.6,-n,0),k=(_,se,re,Q)=>t.push([_,se,re],[_,re,Q]);k(v,p,m,i),t.push([i,m,h],[h,m,c]),t.push([c,m,w]),k(p,d,M,m),t.push([d,z,M],[M,w,m]);const P=a(M0(Mt,-1),ct(Mt)),g=34.18,A=a(M0(g,-1),ct(g)),D=a(M0(g,-1.45),0);t.push([M,P,w],[M,D,P],[P,D,A]),k(c,w,b,r(.62,Ke.across[1],0));const F=s(u,n,P0),U=s(K0,1.6,0);k(p,F,x,d),k(d,x,s(K0+1.6,n,0),z),k(F,x,U,s(f,n,0)),t.push([x,U,s(K0+1.6,n,0)]);const j=t.map(([_,se,re])=>{const Q=se[0]-_[0],I=se[2]-_[2],N=re[0]-_[0],K=re[2]-_[2],J=Q*K-I*N,ke=se[1]-_[1],De=re[1]-_[1],Re=(I*De-ke*K)/J,Qe=(ke*N-Q*De)/J,lt=Math.hypot(Re,1,Qe),ft=[Re/lt,1/lt,Qe/lt];return{a:_,b:se,c:re,dx:Q,dz:I,ex:N,ez:K,det:J,normal:ft}});return{height(_,se){if(!(_<-146||_>-135||se<87||se>102))for(const{a:re,b:Q,c:I,dx:N,dz:K,ex:J,ez:ke,det:De}of j){const Re=((_-re[0])*ke-(se-re[2])*J)/De,Qe=((se-re[2])*N-(_-re[0])*K)/De;if(Re>=-1e-8&&Qe>=-1e-8&&Re+Qe<=1+1e-8)return(1-Re-Qe)*re[1]+Re*Q[1]+Qe*I[1]}},draw(_){for(const{a:se,b:re,c:Q,det:I,normal:N}of j){const K=J=>_.vertex(J,N,J[0],J[2]);_.tri(K(se),K(I<0?re:Q),K(I<0?Q:re))}}}}const Ks=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Qr=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Jr=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ei=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Ln=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],ti=Qr;function rn(e){const[o,t,a,s]=U1(e);return(r,n,f=0)=>{if(r<o-f||r>a+f||n<t-f||n>s+f)return!1;if(A0(r,n,e))return!0;if(f>0){for(let u=0,l=e.length-1;u<e.length;l=u++)if(Cn(r,n,...e[l],...e[u])<f)return!0}return!1}}function Fn(e){const o=e.water,t=Gs.area(o.map(([s,r])=>new kt(s,r)));if(!Number.isFinite(t)||!t||o.some(([s,r],n)=>{const[f,u]=o[(n+1)%o.length],[l,i]=o[(n+2)%o.length];return f===s&&u===r||l===s&&i===r}))throw Error("Invalid water outline: "+e.id);const a=t<0?[...o].reverse():o;return{...e,water:a,wet:rn(a),apron:rn(e.deck)}}const Fs=Fn({id:"north",centre:[-176.66,20.09],water:ti,deck:Jr,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),js=Fn({id:"middle",centre:[-128.57,91.95],water:ei,deck:Ln,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),oi=Fs.wet,si=js.wet;function va(e,o){return Fs.apron(e,o)||js.apron(e,o)}function jn(e){function o(a,s){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=s,e.fill()}function t(a,s){e.strokeStyle=s,e.lineWidth=a,e.stroke()}return{draw:o,edge:t}}function ai(e,{deck:o,water:t}){e.save();const{draw:a,edge:s}=jn(e);a(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),a(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");e.restore()}let Zs;const Nn=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Vn(){if(Zs)return Zs;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:a,edge:s}=jn(o);for(const[n,f,u,l]of[[0,-189,8,Fs],[1024,-141,80,js]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,n-f*t,-u*t),o.lineJoin="round",!n){const i=Va.surfaces.find(h=>h.id==="north-pool-lawn");a(i.outline,"#004000");for(const h of Va.surfaces)if(h.finish==="crazy-paving"){h.outline&&a(h.outline,"#400000");for(const c of h.lines??[]){o.beginPath();for(const[v,p]of c)o.lineTo(v,p);s(h.width,"#400000")}}}ai(o,l),o.restore()}const r=new qs(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Yo,Zs=r,r}const[Qs,cn]=n0.gateway.points,No=vt(n0.lane.from,[n0.lane.to[0]-n0.lane.from[0],n0.lane.to[1]-n0.lane.from[1]]),Ho=vt(Qs,[cn[0]-Qs[0],cn[1]-Qs[1]]),Un=-Xe(Ho,No.ox,No.oz)[1]/(Ho.cx*No.ax+Ho.cz*No.az),zt=vt(Y(No,Un,0),[Ho.cx,Ho.cz]),St=vt(r0.foot,[r0.toward[0]-r0.foot[0],r0.toward[1]-r0.foot[1]]),Ue=.6,Ft=r0.end,B0=r0.risers,{foot:Js,toward:ln}=p0.steps,Qo=vt(Js,[ln[0]-Js[0],ln[1]-Js[1]]),s0=vt(Oo.axis.origin,Oo.axis.along),La={id:"elena-south",name:"Calle Elena (south)",pts:[Oo.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Qt=vt(Ke.foot,[Ke.toward[0]-Ke.foot[0],Ke.toward[1]-Ke.foot[1]]),$n=Zr(Qo,Qt),Fa=15.8,Do=[-154.45,99.4],ks=Y(Qt,Fa,0),gt=vt(Do,[ks[0]-Do[0],ks[1]-Do[1]]),Ot=Math.hypot(ks[0]-Do[0],ks[1]-Do[1]),Bn={id:"eva-west",name:"Calle Eva",pts:[La.pts[3],Ke.foot,Y(Qt,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Hn={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Do],hw:.85,front:2.3,walk:[0,99],kind:2},f0=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[n0.lane.from,n0.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},La,Hn,Bn],Se=vt(_t.frame.origin,_t.frame.along),Bt=_t.frame.length,Te=_t.frame.halfWidth,Me=_t.level.rise,T0=Me+2.65,y0=.087,Xo=.94,lo=.94,Eo=_t.doors.map(e=>{const o=Math.max(e.along,_t.level.rampLength+lo+.26+e.width/2),t=e.width/2+.26+lo/2;return{...e,along:o,bays:[o-t,o+t]}});function ma(e,o,t=0){return Math.abs(o)<=Te+Xo-t&&Eo.some(a=>a.side*o>0&&a.bays.some(s=>Math.abs(s-e)<lo/2-t))}const ns=_o.points.map(([e,o])=>Xe(Se,e,o)),wt={a0:Bt,a1:(ns[0][0]+ns[1][0])/2,hw:Math.abs(ns[0][1]-ns[1][1])/2},ni={a0:-1.6},Tt={a0:wt.a1,a1:wt.a1+5,hw:1.7,path:.95},bt=vt([-170.75,68.45],[.3,.954]),o0=1.15,Lt=7.4,rt=1.45,h0=Ue+2.85,ga=[-176.66,20.09],wa=[-128.57,91.95],ri=-.16,_e={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Wt=[{id:"walk-apron",f:Se,a0:ni.a0,a1:.02,c0:-Te,c1:Te,kind:1,y:0},{id:"walkway",f:Se,a0:0,a1:Bt,c0:-Te,c1:Te,kind:2,y:Me},{id:"walk-court",f:Se,a0:wt.a0,a1:wt.a1,c0:-wt.hw,c1:wt.hw,kind:2,y:Me},{id:"miguel",f:bt,a0:0,a1:Lt,c0:-rt,c1:rt,kind:2,y:Ue},{id:"junction",f:vt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Se,a0:Tt.a0,a1:Tt.a1-.5,c0:-.95,c1:Tt.path,kind:1,y:Me},{id:"miguel-return",f:gt,a0:-.25,a1:Ot,c0:-1.27,c1:1.27,kind:2,y:Ue}];function ii(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:a,risers:s}=_t.level;return o>t[0]?Math.min(1,e/a)*Me:Me*s.filter(r=>e>=r).length/s.length}function ci(e,o){return e<0?0:e>=Ke.end?.5+(Ue-.5)*Math.min(1,(e-Ke.end)/(Fa-Ke.end)):o>=Ke.across[0]&&o<=Ke.across[1]?.5*Ke.risers.filter(t=>e>=t).length/Ke.risers.length:.5*e/Ke.end}function On(e,o){const t=Q1(e,o);if(t!==void 0)return t;const a=Y1(e,o);if(a!==void 0)return a;const s=sr(e,o);if(s!==void 0)return s;const r=Xr(e,o);if(r!==void 0)return r;const[n,f]=Xe(Se,e,o);if(n>=0&&n<=Bt&&Math.abs(f)<=Te)return ii(n,f);if(ma(n,f))return Me+y0;if(n>Bt&&n<=wt.a1&&Math.abs(f)<=wt.hw||n>wt.a1&&n<=Tt.a1+.3&&Math.abs(f)<=Tt.hw+.3)return Me;const[u,l]=Xe(Qo,e,o);if(u>=0&&u<=p0.steps.end&&Math.abs(l)<=p0.steps.width/2)return P0*p0.steps.risers.filter(m=>u>=m).length/p0.steps.count;const i=$n.height(e,o);if(i!==void 0)return i;const[h,c]=Xe(St,e,o);if(h>0&&Math.abs(c)<2.2)return h>=Ft?Ue:c>=r0.across[0]?Ue*B0.filter(m=>h>=m).length/B0.length:Ue*h/Ft;const[v,p]=Xe(Qt,e,o);if(v>=0&&v<Fa+1.1&&Math.abs(p)<1.1)return ci(v,p);const[d,x]=Xe(gt,e,o);if(d>-.5&&d<=Ot&&Math.abs(x)<1.4)return Ue;const[b,w]=Xe(bt,e,o);return b>-1&&b<Lt+1&&Math.abs(w)<2||H0(Hn,e,o).d<2?Ue:0}function H0(e,o,t){let a={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],f=e.pts[r+1],u=f[0]-n[0],l=f[1]-n[1],i=Math.hypot(u,l);let h=((o-n[0])*u+(t-n[1])*l)/(i*i);h=Math.max(0,Math.min(1,h));const c=n[0]+u*h,v=n[1]+l*h,p=Math.hypot(o-c,t-v);p<a.d&&(a={d:p,s:s+h*i,side:Math.sign(u*(t-n[1])-l*(o-n[0]))}),s+=i}return a}function $t(e,o,t,a=0){const[s,r]=Xe(e.f,o,t);return s>=e.a0-a&&s<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function mt(e,o,t,a,s){return[Y(e,o,a),Y(e,t,a),Y(e,t,s),Y(e,o,s)]}function li(e,o){const t=[];for(let a=0;a+1<e.pts.length;a++){const s=e.pts[a],r=e.pts[a+1],n=r[0]-s[0],f=r[1]-s[1],u=Math.hypot(n,f),l=n/u,i=f/u,h=-i*o,c=l*o,v=.02;if(t.push([[s[0]-l*v+h,s[1]-i*v+c],[r[0]+l*v+h,r[1]+i*v+c],[r[0]+l*v-h,r[1]+i*v-c],[s[0]-l*v-h,s[1]-i*v-c]]),a>0){const p=[];for(let d=0;d<16;d++){const x=d/16*Math.PI*2;p.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(p)}}return t}function i0(e,o,t,a){const s=o.map(([r,n,f])=>[r,a??n-t,f]);if(s.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(s[r],s[n],o[n],o[r])}}function zs(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let h=1;h<=t;h++){const c=o[h-1],v=o[h];for(let p=0;p<4;p++){const d=(p+1)%4;e.quad(c[p],c[d],v[d],v[p])}}const[a,s,r,n]=o[0];e.quad(n,r,s,a);const[f,u,l,i]=o[t];e.quad(f,u,l,i)}function hn(e,o){zs(e,o.map(({left:t,right:a,base:s,top:r})=>{if(!(r>s)||t[0]===a[0]&&t[1]===a[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],r,t[1]],[a[0],r,a[1]],[a[0],s,a[1]]]}))}function xa(e,o,t,a,s,r=[]){if(!(a>t))throw Error("Wall needs positive thickness");const n=[s,...r].map((h,c)=>{const v=h[0],p=h.at(-1);p&&v[0]===p[0]&&v[1]===p[1]&&(h=h.slice(0,-1));const d=ms(h);if(!d)throw Error("Empty wall contour");return d>0==(c===0)?h:[...h].reverse()}),f=([h,c],v)=>{const[p,d]=Y(o,h,v);return[p,c,d]},u=n.map(h=>h.map(([c,v])=>new kt(c,v))),l=Gs.triangulateShape(u[0],u.slice(1)),i=n.flat();for(const h of[-1,1]){const c=e.vertexCount,v=[o.cx*h,0,o.cz*h];for(const p of i)e.vertex(f(p,h<0?t:a),v,...p);for(const[p,d,x]of l)h>0?e.tri(c+p,c+d,c+x):e.tri(c+p,c+x,c+d)}for(const h of n)h.forEach((c,v)=>{const p=h[(v+1)%h.length];e.quad(f(c,t),f(p,t),f(p,a),f(c,a))})}const hi=()=>$e({key:"eva-mat",surface:`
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
}`}),fi=()=>$e({key:"eva-cover",surface:`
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
}`});function Yn(e,o,t){const a=Ye(2708),s=e($e({key:"eva-leaf",params:{side:g0},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new H(0,1,0),f=g=>g.toArray();function u(g,A,D,F=D*.65){F=Math.max(F,.0035);const U=A.clone().sub(g).normalize(),j=U.clone().cross(Math.abs(U.y)>.96?new H(1,0,0):n).normalize(),_=U.clone().cross(j),se=D>.036?8:3;let re=g.clone().addScaledVector(j,D),Q=A.clone().addScaledVector(j,F);for(let I=1;I<=se;I++){const N=Math.PI*2*I/se,K=j.clone().multiplyScalar(Math.cos(N)).addScaledVector(_,Math.sin(N)),J=g.clone().addScaledVector(K,D),ke=A.clone().addScaledVector(K,F);r.quad(f(re),f(J),f(ke),f(Q)),D>.024&&(r.quad(f(g),f(J),f(J),f(re)),r.quad(f(A),f(Q),f(Q),f(ke))),re=J,Q=ke}}function l(g,A,D,F,U,j=0,_=a,se=1){if(D<.001)return;const re=Math.cos(A),Q=Math.sin(A),I=g.clone().add(new H(re*D,F,Q*D*se)),N=g.clone().lerp(I,.49);N.y+=D*.21,s.seed=j+_();for(const K of[-1,1]){const J=N.clone().add(new H(Q*U*K,-U*.38,-re*U*K*se)),ke=g.clone().lerp(I,.81).add(new H(Q*U*K*.66,D*.08,-re*U*K*se*.66));s.quadUV(f(g),f(J),f(ke),f(I),[.5,0],[.5+K*.5,.48],[.5+K*.33,.81],[.5,1])}}function i(g,A,D,F=0,U=1){const j=a()*6;for(let _=0;_<D;_++){const se=A*(.51+.6*a());l(g,j+_*2.4,se,se*(a()*1.9-.96),se*(F?.43:.24),F,a,U)}}function h(g,A,D,F,U=0){const j=r.idx.length,_=s.idx.length;for(let se=0;se<F*(.55+t*.45);se++){const re=se*2.4,Q=D*Math.sqrt(a()),I=g.clone().add(new H(Math.cos(re)*Q,A*(.5+a()*.51),Math.sin(re)*Q));u(g,I,.009,.003);for(let N=1;N<=3;N++)i(g.clone().lerp(I,N/3),.089+D*.13,6);U&&a()<.23&&i(I,.048,7,U)}g.x>To-D-.12&&g.x<C0[1]+D+.12&&g.z>1&&(r.idx.length=j,s.idx.length=_)}for(const[g,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let D=g;D<A;D+=.14)h(new H(D,ct(D)+.05,1.31),.35+a()*.059,.137,9);for(let D=g+.51;D<A;D+=1.26+a()*.75)h(new H(D,ct(D)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[g,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let D=g;D<A;D+=.26)h(new H(D,g>32?.66:ct(g)+.26,g>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function c(g,A,D,F,U){const j=g.clone().add(new H(Math.cos(A)*D,D*(.31+a()),Math.sin(A)*D));if(g.x<22?(F===3&&(j.y+=.76*D),j.z=Math.max(-1.24,Math.min(j.y<2.98?-.99:.72,j.z))):j.z=Math.max(-3.19,Math.min(-2.28,j.z)),U>.035){const _=g.clone().lerp(j,.43);_.y-=.09*D,_.x+=.11*D*Math.sin(A),u(g,_,U,U*.83),u(_,j,U*.83,U*.64)}else u(g,j,U,U*.64);if(F)for(let _=0;_<3;_++)c(j,A+_*2.1+a(),D*.66,F-1,U*.56);else{const _=g.x<22?.315:.263;for(let se=0;se<4;se++)i(g.clone().lerp(j,.25*(se+1)),_,9)}}const v=new H(31.47,.82,-3.05),p=e(o.pot);for(let g=0;g<20;g++){const A=(D,F,U)=>[v.x+Math.cos(D*Math.PI/10)*F,U,v.z+Math.sin(D*Math.PI/10)*F];p.quad(A(g,.18,.82),A(g,.265,1.24),A(g+1,.265,1.24),A(g+1,.18,.82)),p.quad(A(g,.27,1.19),A(g,.27,1.26),A(g+1,.27,1.26),A(g+1,.27,1.19)),e(o.soil).quad(A(g,0,1.24),A(g+1,.27,1.24),A(g+1,.27,1.24),A(g,.27,1.24))}const d=new H(31.31,2.14,-2.91);u(v,d,.042);for(let g=0;g<8;g++)c(d,g*2.4,.23+.03*g,1,.018);h(new H(31.47,1.21,-3.05),.32,.21,14);const x=new H(17.34,.87,-1.31),b=new H(17.04,2.73,-1.03),w=new H(17.37,1.63,-1.26),m=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let g=0;g<12;g++){let A=function(D,F){const[U,j]=m[D],_=F*Math.PI/6;return f(U.clone().add(new H(Math.cos(_)*j,0,Math.sin(_)*j)))};for(let D=1;D<m.length;D++)r.quad(A(D-1,g),A(D,g),A(D,g+1),A(D-1,g+1));r.quad(f(b),A(4,g+1),A(4,g+1),A(4,g))}for(const g of[-1,1]){const A=w.clone().lerp(b,g<0?.39:.68),D=A.clone().add(new H(g*.24,.32,.055)),F=D.clone().add(new H(g*.46,.43,.19));u(A,D,.069,.054),u(D,F,.057,.039),c(F,g<0?2.7:.31,.58,2,.039)}for(let g=0;g<12;g++)c(b,g*2.4,.32+a()*.2,2,.028);for(let g=0;g<6;g++)c(b,g*1.04,.73+a()*.36,3,.081);for(let g=0;g<5;g++){const A=new H(8.97+a()*.77,.83,-2.98+a()*.5),D=A.clone().add(new H(a()*.48-.24,1.1+a(),a()*.54-.27));u(A,D,.094,.063);for(let F=0;F<9;F++){const U=.5+g*.82+F*Math.PI+.24*a(),j=D.clone().add(new H(Math.cos(U)*a()*.83,.32+a()*.76,Math.sin(U)*a()*.87));u(D,j,.03,.015);const _=.29+a()*.73,se=.53+a()*.91,re=.213+a()*.14;s.seed=.18+a()*.77;const Q=Math.cos(U),I=Math.sin(U);for(const N of[-1,1]){let K=j,J=j.clone().add(new H(I*.005*N,0,-Q*.005*N));for(let ke=1;ke<=9;ke++){const De=ke/9,Re=re*Math.pow(Math.sin(Math.PI*De),.56),Qe=.24*Math.sin(De*Math.PI),lt=j.clone().add(new H(Q*_*De,se*De+Qe,I*_*De)),ft=lt.clone().add(new H(I*Re*N,-Re*(.35+.27*Math.sin(De*11+g)),-Q*Re*N)),ot=(ke-1)/9;if(ke===1||ke===9||(F+3*g+ke*2+N)%13!==0)s.quadUV(f(K),f(lt),f(ft),f(J),[.5,ot],[.5,De],[.5+.5*N,De],[.5+.5*N,ot]);else{const Je=J.clone().lerp(ft,.8);s.quadUV(f(K),f(lt),f(Je),f(J),[.5,ot],[.5,De],[.5+.5*N,De],[.5+.5*N,ot])}K=lt,J=ft}}}}const M=Ye(2706);function z(g){let A=g;const D=3+Math.floor(M()*5);for(let F=0;F<D;F++){const U=A.clone().add(new H(M()*.13-.065,-.108,-.027));u(A,U,.008,.006);for(let j=0;j<6;j++){const _=.086+M()*.105;l(U,j*2.4+F,_,_*(M()-.72),_*.32,0,M)}A=U}}function k(g,A,D,F,U=1){const j=(se,re,Q,I=0)=>i(se,re,Q,I,U),_=g.clone().lerp(A,.68);g.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,u(g,_,.032),u(_,A,.024);for(let se=0;se<6;se++){const re=.28+.12*se,Q=g.clone().lerp(_,re),I=se%2?1:-1,N=Q.clone().add(new H((.09+a()*.21)*I,.21+a()*.19,(g.z>0?-.06:.06)*U));for(let K=1;K<=3;K++){const J=Q.clone().lerp(N,K/4),ke=J.clone().add(new H(I*(.06+.17*a()),a()*.29-.095,(g.z>0?-1:1)*.085*U));u(J,ke,.005,.002),j(ke,.165,6),F&&se>2&&a()<.42&&j(ke,.065,6,F)}u(Q,N,.009),j(N,.177,9),j(Q,.126,6)}for(const se of[-1,1]){let re=A;for(let Q=1;Q<=12;Q++){const I=A.clone().addScaledVector(D,Q*se/12);I.y+=.13*Math.sin(Q*.75)+.16*Math.sin(Q*.49+g.x)-.095*a(),u(re,I,.014),I.z>3&&I.x>7.45&&I.x<14.2&&Q%2===0&&z(I);for(let N=0;N<6;N++){const K=I.clone().add(new H(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*U));u(I,K,.004),j(K,.194,8),j(I.clone().lerp(K,.49),.154,5),F&&a()<.71&&j(K,.099,9,F)}re=I}}}for(const[g,A,D]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new H(g,ct(g),A),new H(g,ct(g)+2.06,A-.04),new H(g===16.63?1.34:g===22?1.02:1.81,0,0),D);k(new H(27.6,.94,.94),new H(27.6,2.78,.935),new H(.78,0,0),1,.165),k(new H(28.87,.86,-1.22),new H(28.68,3.68,-1.19),new H(1.49,0,0),1),k(new H(33.73,.66,-2.05),new H(34.33,3.38,-.89),new H(0,0,1.32),1),k(new H(11.27,.77,-5.43),new H(11.24,2.67,-4.58),new H(0,0,1.68),1),k(new H(24.05,.63,1.69),new H(24.09,2.74,2.16),new H(0,0,.94),1);for(let g=32.2;g<34.1;g+=.13){const A=new H(g,.68,-2.03);for(let D=0;D<13;D++)l(A,D*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let g=16.58;g<20.63;g+=.3){const A=new H(g,ct(16.3)+.295,-1.13);for(let D=0;D<9;D++)l(A,D*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const g of[18.52,20.86]){const A=new H(g,.65,4.1);u(A,A.clone().addScaledVector(n,2.54),.048);for(let D=0;D<10;D++)h(A.clone().addScaledVector(n,.236*D),.36,D>7?.12:.23,13)}const P=new H(17.86,3.17,3.82);u(new H(18,.65,3.82),P,.103,.082);for(let g=0;g<14;g++){const A=g*2.4,D=Math.cos(A),F=Math.sin(A);let U=P;for(let j=1;j<=17;j++){const _=j/17,se=P.clone().add(new H(D*_*1.43,2.37*_-(1.1+g*.128)*_*_,F*_*1.43));u(U,se,.013*(1-_*.8));for(const re of[-1,1])l(se,A+re*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);U=se}}for(const g of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])h(new H(g,ct(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const g of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)h(new H(g,ct(g)+.05,1.47+A*.125),.25+a()*.13,.092,7)}const ui=`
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
`,[di,rs]=Po,pi=`
  vec2 offsetMP=wp.xz-vec2(${be(W0.ox)},${be(W0.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${be(W0.ax)},${be(W0.az)})),
               dot(offsetMP,vec2(${be(W0.cx)},${be(W0.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${be(ko.paving.along[0])} && mp.x<${be(Po[0].a)} &&
       mp.y>=${be(ko.paving.across[0])} && mp.y<=${be(ko.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Po.map(({a:e,b:o,l:t,r:a,t:s,s:r})=>`
    if(mp.x>=${be(e)} && mp.x<${be(o)}) bounds=mix(vec2(${be(t)},${be(s)}),vec2(${be(a)},${be(r)}),(mp.x-${be(e)})/${be(o-e)});`).join("")}
    bool apron=mp.x>=${be(Ys.along[0])} && mp.x<${be(Ys.along[1])} && mp.y<${be(Ys.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${be(ua.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${be(rs.a)} && mp.x<${be(rs.b)})
        right=mix(${be(di.s)},right,smoothstep(${be(rs.a)},${be(rs.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${be(ua.columns)}*pitch/(right-bounds.x),mp.x-${be(Po[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,vi=new jt(Se.ox,Se.oz,Se.ax,Se.az),Xn=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function fn(e=new Ce(1,1,1),o="stucco"){return $e({key:o,uniforms:{uTint:{value:e},uWalkF:{value:vi},uStains:Ge.uStains},surface:Xn+`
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
}`})}function mi(){const{risers:e,stepAcross:o}=_t.level;return $e({key:"painted",surface:Xn+`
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
  vec2 axis = vec2(${be(Se.ax)},${be(Se.az)});
  vec2 rel = wp.xz - vec2(${be(Se.ox)},${be(Se.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${be(e[1]-e[0])};
  float rise = ${be(Me/e.length)};
  float indexStep = floor((along - ${be(e[0])}) / pitch + .5);
  float lip = along - (${be(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${be(e.length)}
      && across > ${be(o[0])} && across < ${be(o[1])}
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
}`})}const Kn=`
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
`;function gi(e){return $e({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Vn()}},surface:Kn+Gn+H1+`
uniform vec4 uLaneA[${xt.segments}]; uniform vec4 uLaneB[${xt.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${xt.rectangles}]; uniform vec4 uRectB[${xt.rectangles}]; uniform vec4 uRectC[${xt.rectangles}];
uniform vec4 uMatA[${xt.mats}];
${Nn}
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
  for (int i = 0; i < ${xt.segments}; i++) {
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
  for (int i = 0; i < ${xt.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${be(Se.ox)},${be(Se.oz)})) < 0.01;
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
    kind=eva.x<${be(et.ramp.end)} && eva.y>=${be(et.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${be(et.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${be(Ht.miguelInset)};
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
    float pitch = upperEva ? ${be(et.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${be(Ht.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${be(Ht.aggregate)} : 0.115;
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
  for (int i = 0; i < ${xt.mats}; i++) {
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
  ${ui}
  ${pi}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function wi(e="terracotta"){return $e({key:e,surface:Kn+`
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
}`})}function xi(){return $e({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function bi(){return $e({key:"roof",surface:`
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
}`})}function is(e=new Ce(.28,.14,.07),o="timber"){return $e({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${be(Me+y0)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function ba(e,o){return $e({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function yi(){return $e({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Mi(){const e=$e({key:"awning",surface:`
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
}`});return e.side=g0,e}function ea(e="leaves",o=.55){const t=$e({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=g0,t}function ya(e=new Ce(.2,.15,.11),o="bark"){return $e({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Si(){return $e({key:"pot",surface:`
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
}`})}function Ps(e=null,o=new Ce(.78,.78,.74),t="ceramic"){return $e({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ki(){return $e({key:"coping",surface:`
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
}`})}function zi(){return $e({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Pi(){return $e({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ai(){return $e({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Di({centre:e,depths:o,steps:t}){return $e({key:"water",uniforms:{uBasin:{value:new jt(...e,...o)},uFlight:{value:t?new jt(...t.start,...t.forward):new jt},uBend:{value:new H(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Ti(){return $e({key:"pooltile",physical:!0,surface:`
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
}`})}function un(e=6){return $e({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ei(){const e=$e({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=g0,e}function po(e,o){return $e({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ci(){return $e({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${be(Se.ox)},${be(Se.oz)});
  vec2 axis = vec2(${be(Se.ax)},${be(Se.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${be(Eo.find(e=>e.side>0).bays[1])}
                          : ${be(Eo.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${be(Te+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${be(Me+y0+.019)}) < .002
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
}`})}function Gi(){return $e({key:"soilmound",surface:`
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
}`})}function qi(e,o,t){const a=e.painted,s=e.ironBlack,r=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),zs(o(a),Array.from({length:25},(i,h)=>{const c=-5.22+h*.052,v=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,v,c],[11.36,v,c],[11.36,2.69,c]]}));for(let i=0;i<12;i++){const h=-5.074+i*.079;t(r,11.51,11.55,h,h+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const i of[-5.66,-3.39]){t(a,11.65,11.78,i-.63,i+.63,4,5.92),t(r,11.63,11.66,i-.5,i+.5,4.1,5.72);for(let h=0;h<24;h++)t(r,11.592,11.633,i-.48,i+.48,4.11+h*.066,4.161+h*.066);t(a,11.55,11.79,i-.66,i+.66,5.73,5.85)}function n(i,h,c,v,p,d,x){const b=i-c/2,w=i+c/2,m=(k,P,g,A,D,F,U)=>t(k,P,g,h+(d>0?A:-D),h+(d>0?D:-A),v+F,v+U),M=x==="gate";M||m(e.glass,b,w,0,.035,0,p);for(const k of[b-.06,w])m(a,k,k+.06,-.012,M?.11:.122,-.04,p+.065);if(m(a,b-.09,w+.09,0,.11,p,p+.085),m(e.terracotta,b-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let k=b;k<=w;k+=.106)m(s,k,k+.016,.118,.134,0,p);for(const k of[0,.19,p*.53,p-.18,p-.025])m(s,b,w,.104,.126,k,k+.024);for(const k of[b,w-.032])m(s,k,k+.032,.035,.14,0,p);m(r,i-.024,i+.024,.034,.06,0,p);return}const z=Math.ceil(c/.088);for(let k=0;k<z;k++){const P=b+k*c/z;m(k%5===1?e.timberBench:r,P,P+c/z-.003,.034,.063,.01,p)}for(const k of[b,i-.024,w-.048])m(r,k,k+.048,.06,.081,0,p);if(M){for(const k of[.01,p-.13])m(r,b,w,.064,.085,k,k+.112);m(e.brass,w-.14,w-.084,.064,.108,.89,1.04),m(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let k=.07;k<p-.06;k+=.06)m(r,b+.04,w-.04,.061,.09,k,k+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[i,h,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(i,h,c,1.58,1.55,1,"grille");for(const[i,h,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(i,h,c,4.19,1.56,1,"shutter");for(const[i,h]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(i,h,1.38,4.05,1.63,-1,"shutter");for(const[i,h,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(a,i,h,c-.22,c+.108,6.18,6.36),t(a,i,h,c-.16,c+.045,6.36,6.47);t(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const i of[11.87,12.91])t(r,i,i+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const i of[29.55,31.97]){const h=i<31;t(a,h?i-.03:32,h?29.68:32.18,-1.9,-1.635,.32,1.15),t(a,h?i:32,h?29.68:i+.17,-1.86,-1.67,1.15,3.2),t(a,i-.03,i+.2,-1.9,-1.64,1.57,1.606)}zs(o(a),Array.from({length:43},(i,h)=>{const c=Math.cos(Math.PI*(1-h/42)),v=30.845+1.155*c,p=3.12-.63*(1-Math.sqrt(1-c*c));return[[v,p,-2.08],[v,3.15,-2.08],[v,3.15,-1.765],[v,p,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(a,27.19,28,.832,.875,.42,.998);for(const i of[27.19,27.94])t(a,i,i+.06,.875,1.035,.42,.998);for(const[i,h]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(a,i,h,.947,1.08,.41,.91),t(a,i,h,.932,1.08,.91,.938);t(a,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const i of[31.86,32.056])for(const h of[-1.44,-1.226])t(s,i,i+.02,h,h+.02,2.58,2.89);const f=ba(new Ce(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const u=fi();u.name="cast-lid";const l=o(u);for(let i=0;i<48;i++){let h=function(p,d){const x=29.99+Math.cos(p)*.192;return[x,ct(x)+d,-.63+Math.sin(p)*.192]};const c=i*Math.PI/24,v=(i+1)*Math.PI/24;for(const p of[1,-1]){const d=p>0?.004:-.01,x=[0,p,0],b=l.vertex([29.99,ct(29.99)+d,-.63],x,0,0),w=m=>l.vertex(h(m,d),x,.192*Math.cos(m),.192*Math.sin(m));l.tri(b,w(p>0?v:c),w(p>0?c:v))}l.quad(h(c,-.01),h(c,.004),h(v,.004),h(v,-.01))}for(const[i,h,c]of[[0,9.79,-1.06],[0,To,1.06],[C0[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let v=i;v<h;v+=.54){const p=Math.min(h,v+.54);t(a,v,p,c-.06,c+.06,.21,ct(v)+.114),t(a,v,p,c-.049,c+.049,ct(v)+.112,ct(v)+.124)}for(const i of[.45,26.08]){const h=ct(i);for(let c=0;c<57;c++)t(f,i-.055,i+.055,-1+c*.035,-.982+c*.035,h-.004,h+.007);for(const c of[i-.066,i+.055])t(f,c,c+.011,-1,1,h-.008,h+.008)}for(const[i,h,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const v=ct(i)+(i<4?.075:.007);t(f,i-c/2,i+c/2,h-c*.42,h+c*.42,v-.03,v),t(f,i-c*.46,i+c*.46,h-c*.38,h+c*.38,v,v+.004);for(let p=-5;p<=5;p++){const d=i+p*c*.075;t(f,d-.004,d+.004,h-c*.34,h+c*.34,v+.004,v+.006)}}for(const[i,h]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=ct(i),v=i===1.8?2.83:.61;if(t(e.ironGreen,i-.065,i+.065,h-.065,h+.065,c,c+v),t(e.lanternPane,i-.11,i+.11,h-.11,h+.11,c+v-.16,c+v+.042),t(s,i-.133,i+.133,h-.133,h+.133,c+v+.04,c+v+.086),v>1){for(let p=0;p<9;p++){const d=.18-.017*p;t(s,i-d,i+d,h-d,h+d,c+v+.086+p*.02,c+v+.106+p*.02)}t(e.steel,i-.16,i+.16,h-.02,h+.086,c+2.28,c+2.39)}}}const Zn=()=>$e({key:"eva-pressed-clay",surface:B1+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${be(et.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${be(et.face.porch)};
  bool tread=face==${be(et.face.tread)};
  float approach=smoothstep(${be(et.blendStart)},${be(et.end)},uv.x);
  float pitch=(porch||tread)?${be(et.porch.pitch)}:${be(et.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${be(et.porch.halfJoint)}:mix(${be(et.clay.halfJoint)},${be(et.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${be(et.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Qn=()=>$e({key:"eva-lime",surface:`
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
}`}),Jn=()=>$e({key:"eva-earth",surface:`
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
}`});function Ii(e,o=1,t=!0){const a=new e0;a.name="W2",a.position.set(Pt.ox,0,Pt.oz),a.rotation.y=Math.atan2(-Pt.az,Pt.ax);const s=Zn(),r=Qn(),n=Jn(),f=new Map;function u(P){return f.has(P)||f.set(P,new We),f.get(P)}function l(P,g,A,D,F,U,j){u(P).box(g,U,D,A,j,F)}function i(P,g,A,D,F,U=0,j=!1){const _=[g,...Fo.filter(re=>re>g&&re<A),A];function se(re,Q){return[re,ct(re)+U,Q+(j?Xt(re):0)]}for(let re=1;re<_.length;re++){const Q=_[re-1],I=_[re];u(P).quadUV(se(Q,D),se(Q,F),se(I,F),se(I,D),[Q,D],[Q,F],[I,F],[I,D])}}let h=0;for(const P of et.drains)i(s,h,P-et.drainHalfWidth,-1,1),i(e.ironBlack,P-et.drainHalfWidth,P+et.drainHalfWidth,-1,1),h=P+et.drainHalfWidth;i(s,h,Mt,-1,1,0,!0);const c=P=>{const[g,A]=Xe(Pt,...Y(Qt,et.ramp.end,-P));return[g,.5,A]};u(s).quadUV([Mt,ct(Mt),Xt(Mt)-1],[Mt,ct(Mt),Xt(Mt)+1],c(1.05),c(-1.05),[Mt,-1],[Mt,1],[Mt+et.gate-et.ramp.end,1.05],[Mt+et.gate-et.ramp.end,-1.05]),i(e.lawn,0,9.9,-6,-1,.07);for(const[P,g,A]of[[0,To,3.6],[C0[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])i(n,P,g,1,A,.06);for(const[P,g,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){i(s,P,g,1,A);for(const D of[P-.11,g])l(r,D,D+.11,1.1,A,.25,ct(D)+.115)}i(s,20.78,23.61,-1.5,-1),i(s,11.45,16.3,-1.82,-1),i(s,9.9,11.45,-5.15,-1),l(r,9.79,9.9,-6,-1,.26,ct(9.9)+.12),i(n,9.9,11.45,-6,-5.15,.06),l(r,9.9,11.45,-5.25,-5.15,.26,.918),i(s,24.24,29.5,1,1.24),l(r,24.32,28.55,1.21,3.24,.3,.67);function v(P,g,A,D,F=2){l(r,P,g,A,D,0,ct((P+g)/2)+F)}v(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])v(P,P+.19,3.71,10.4,1.86);v(2.9,6.025,3.49,3.71),v(6.975,15.19,3.49,3.71),v(15.19,15.41,3.6,4.72),v(15.19,18.9,4.51,4.73),v(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),v(11.66,11.86,-6.35,-1.801,5.7),v(11.45,11.69,-6.2,-5.075),v(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),v(11.69,11.92,-3.52,-1.8,5.68),v(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(r,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),v(16.3,20.78,-3.51,-1.5,5.65),v(23.61,29.54,-3.51,-1.49,5.72),l(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,g]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,P,g,-1.5,-1,0,ct(P)+.29);const D=ct(P)+.29;l(n,P+.066,g-.066,-1.5+.01,-1.078,D,D+.022),l(r,P,g,-1.078,-.992,D,D+.067);for(const F of[P,g-.066])l(r,F,F+.066,-1.5,-1.078,D,D+.067)}v(29.54,29.68,-3.51,-1.8,5.77),v(32,34.2,-3.51,-2.27,5.77),l(r,29.68,32,-3.51,-1.8,3.13,6.31);function p(P,g,A,D,F,U,j=et.face.tread){const _=u(e.terracotta),se=[[P,U,A],[P,U,D],[g,U,D],[g,U,A]],re=se.map(([I,,N])=>[I,F,N]);_.quad(re[3],re[2],re[1],re[0]);for(let I=0;I<4;I++){const N=(I+1)%4;_.quad(re[I],re[N],se[N],se[I])}const Q=u(s);Q.seed=j,Q.quadUV([P,U,A],[P,U,D],[g,U,D],[g,U,A],[P,A],[P,D],[g,D],[g,A]),Q.seed=et.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,et.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const d=(P,g)=>[P,ct(P)+g,Xt(P)-1],x=(P,g)=>[[30.82,g,-1.8],d(30.82,P),d(32,P),[32,g,-1.8]];i0(u(e.painted),x(0,.805),0,.32);const b=hi();b.name="porch-mat",i0(u(b),x(.015,.82),.015);for(const[P,g,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const D=(U,j)=>[U,ct(U),j],F=U=>Xt(U)-1;u(s).quadUV(D(P,A),D(P,F(P)),D(g,F(g)),D(g,A),[P,A-Xt(P)],[P,-1],[g,-1],[g,A-Xt(g)])}function w(P,g,A,D,F,U){const j=(_,se)=>[_,ct(_)+F,se];i0(u(U),[j(P,D),j(P,Xt(P)-1-A),j(g,Xt(g)-1-A),j(g,D)],0,.25)}const m=34.18,M=(P,g)=>[P,ct(P)+.19,g];w(32.08,m-.08,0,-2.27,.17,r),i0(u(n),[M(32.08,-2.27),M(32.08,Xt(32.08)-1.081),M(m-.08,Xt(m-.08)-1.081),M(m-.08,-2.27)],.02);for(const P of[32,m-.08])w(P,P+.08,0,-2.27,.24,r);const z=(P,g)=>[P,ct(P)+.24,Xt(P)-1-g];i0(u(r),[z(32.08,.081),z(32.08,0),z(m-.08,0),z(m-.08,.081)],.07),w(m,Mt,0,-1.96,.17,r),v(34.18,Mt,-2.32,-1.91,2.27);const k=Mt-32.94;u(r).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),i(s,29.5,Mt,1,1.5,0,!0),v(24.24,25.01,1.04,1.23,2.08),v(26.02,28.65,1.04,1.23,2.08),v(24.24,24.44,1.23,3.43,2.08),v(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),zs(u(e.painted),Array.from({length:31},(P,g)=>{const A=24.82+g*.047,D=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,D,.98],[A,D,1.32],[A,2.66,1.32]]}));for(const P of[24.9,26.02])l(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,g]of[[24.24,24.9],[26.13,28.42]])l(r,P,g,1.006,1.262,2.61,2.716);l(r,24.207,24.47,1.262,3.19,2.61,2.716),v(29.84,32.04,.99,3.43,5.68),l(r,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(r,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(r,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(r,31.91,32.04,.46,1.02,.31,6.26),l(r,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),qi(e,u,l),t&&Yn(u,e,o);for(const[P,g]of f){const A=new Ne(g.build(),P);A.name=P===s?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(D=>e[D]===P)??(P.name||"leaves")),A.castShadow=A.receiveShadow=!0,a.add(A)}return a}function Ri(e,o){const t=new e0;t.name="W2-planting",t.position.set(Pt.ox,0,Pt.oz),t.rotation.y=Math.atan2(-Pt.az,Pt.ax);const a=new Map;Yn(n=>(a.has(n)||a.set(n,new We),a.get(n)),e,o);const s=new Set(Object.values(e)),r=Array.from(a,([n,f])=>{const u=new Ne(f.build(),n);return u.name="W2-"+(Object.keys(e).find(l=>e[l]===n)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return a.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const n of r)n.geometry.dispose(),s.has(n.material)||n.material.dispose()},t}function ta(e,o,t,a,s,r=s*.86){const[n,f]=Y(o,t,a);return{id:e,x:n,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:cs,across:ls}=_t.pebbleMat,e1={id:"B0",lanes:f0,rectangles:Wt,mats:[ta("walkway",Se,(cs[0]+cs[1])/2,(ls[0]+ls[1])/2,(cs[1]-cs[0])/2,(ls[1]-ls[0])/2),ta("inner",gt,4.85,0,.76),ta("miguel",bt,4.9,0,.8)]};function oa(e){return{value:new jt(e.ox,e.oz,e.ax,e.az)}}function _i(e){const o=Gr(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:oa(Qt),uSouth:oa(s0),uGateway:oa(zt),uDeck:{value:new jt(_e.x0,_e.x1,_e.z0,_e.z1)}}}function to(e,o){const t=e.map(s=>s[0]),a=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function t1(e){return to(e.flatMap(({x0:o,x1:t,z0:a,z1:s})=>[[o,a],[t,s]]),0)}const R0={cervantes:Ia(0),west:Nt(2,0),eva:M0(0),east:M0(Mt),south:D0(0,0),alberto:Nt(Mo,0)},ro=[{id:"B0",bounds:jo,joins:["cervantes","east","south","alberto"],surface:e1},{id:"E1",bounds:to([R0.alberto,Nt(Ws,0)],6),joins:["alberto"]},{id:"W1",bounds:to([R0.west,R0.cervantes,Nt(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:to([no(-2,-2),no(-2,10.5),no(53,-2),no(53,10.5),R0.west,R0.eva],3),joins:["west","eva"]},{id:"W2",bounds:to([R0.eva,R0.east],4),joins:["eva","east"]},{id:"MP2",bounds:to(Po.flatMap(({a:e,b:o,l:t,r:a,t:s,s:r})=>[D0(e,t),D0(e,s),D0(o,a),D0(o,r)]),4),joins:["south"]}],Vo=t1(ro.map(e=>e.bounds)),Wi={x0:-245,x1:-75,z0:-35,z1:135},o1=t1([Wi,lr,to([[Vo.x0,Vo.z0],[Vo.x1,Vo.z1]],12)]),Li=ro.flatMap(e=>e.surface?[e.surface]:[]);function Fi(e,o,t){const a=[{id:"W1",build:()=>Yr(o,t)},{id:"W2",build:()=>Ri(o,t)}],s=new Set(ro.map(n=>n.id));if(s.size!==ro.length)throw Error("Duplicate section ID");for(const[n,[f,u]]of Object.entries(R0)){const l=ro.filter(i=>i.joins.includes(n));if(l.length!==2||l.some(({bounds:i})=>f<i.x0||f>i.x1||u<i.z0||u>i.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:f})=>{if(!s.delete(n))throw Error("Unknown or duplicate garden "+n);const u=ro.find(c=>c.id===n).bounds;let l;function i(){l==null||l.userData.dispose(),l=void 0}function h(c,v,p){const d=Math.hypot(Math.max(0,u.x0-c,c-u.x1),Math.max(0,u.z0-v,v-u.z1));if(!l&&d<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&d>(p?26:32))i();else return!1;return!0}return{update:h,release:i}});return{update(n,f,u=!1){let l=!1;for(const i of r)i.update(n,f,u)&&(l=!0);return l},dispose(){for(const n of r)n.release()}}}function ji(){const e=$a.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;$a.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Ni(e,o,t,a){const s=a??Vo,r=a??o1,n=new H((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const f=n.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(f),u.lookAt(n),u.updateMatrixWorld(!0);const l=u.matrixWorldInverse.copy(u.matrixWorld).invert(),i=a?[a]:ro.map(A=>A.bounds);let h=1/0,c=-1/0,v=1/0,p=-1/0;const d=new H;for(const A of i)for(const D of[A.x0-3,A.x1+3])for(const F of[A.z0-3,A.z1+3])for(const U of[a?-4:-.5,8])d.set(D,U,F).applyMatrix4(l),h=Math.min(h,d.x),c=Math.max(c,d.x),v=Math.min(v,d.y),p=Math.max(p,d.y);let x=1/0,b=-1/0;for(const A of[r.x0,r.x1])for(const D of[r.z0,r.z1])for(const F of[a?-4:-1,14])d.set(A,F,D).applyMatrix4(l),x=Math.min(x,-d.z),b=Math.max(b,-d.z);u.left=h,u.right=c,u.bottom=v,u.top=p,u.near=Math.max(.5,x-5),u.far=b+5,u.updateProjectionMatrix();const w=c-h,m=p-v,M=t/Math.max(w,m),z=Math.min(t,Math.max(256,Math.ceil(w*M/64)*64)),k=Math.min(t,Math.max(256,Math.ceil(m*M/64)*64));e.shadow.mapSize.set(z,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=u.far-u.near,g=Math.max(w,m)/t;return e.shadow.bias=-.05/P,e.shadow.normalBias=g*2.6,e.shadow.radius=1,Ge.uPcss.value.set(P,g,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:g}}const dn="villacana-pilot-settings-v2";class pn{constructor(o={}){he(this,"value");he(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(dn)??"{}")}catch{}this.value={...Ja,...t,...o},this.value.quality in ao||(this.value.quality=Ja.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(dn,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Vi(){const{scene:e}=await new d1().loadAsync(E1("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(N0.x,N0.soil-.012,N0.z),e.rotation.y=N0.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Ne))return;const t=o.material,a=t.name==="banana-leaf";o.material=$e({key:t.name,params:{side:g0,map:t.map,alphaTest:t.alphaTest},translucency:a,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=t.emissiveMap)==null?void 0:r.dispose()}),t.dispose()}),e}function Ui(e,o){const t=Ye(2446),a=o(e.bark),s=o($e({key:"e1-garden",params:{side:g0},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Wa(t,.65,(c,v,p,d,x)=>dt(a,c,v,p,d,x),(c,v,p,d,x,b,w)=>{const m=new H(-Math.sin(v),0,Math.cos(v)).multiplyScalar(d*.5),M=c.clone().add(new H(Math.cos(v)*p,x-b,Math.sin(v)*p)),z=c.clone().lerp(M,.48);z.y+=b*.26,s.seed=w,s.quad(Gt(c),Gt(z.clone().add(m)),Gt(M),Gt(z.sub(m)))}),{pollardedTree:n,floweringShrub:f,lantern:u}=Ha.furtherNorthLawn,l=Ee(n.s,n.o,Oe+1.78);dt(a,Ee(n.s,n.o,Oe),l,.21,.16,9);for(let c=0;c<7;c++){const v=Ee(n.s+.48*Math.cos(c*2.4),n.o+.46*Math.sin(c*2.4),Oe+2.25+t()*.44);dt(a,l,v,.11,.064,8),r.shrub(v,c,.42,.21)}r.shrub(Ee(f.s,f.o,Oe),f.s,f.height,f.radius,1.2);for(const c of[-1,1])r.climber(Ee(104.2+c*.83,-4.35,Oe),Ee(104.2+c*.76,-4.38,1.43),Ee(104.2+c*1.63,-4.39,1.83),1.25);const i=o(e.ironGreen);dt(i,Ee(u.s,u.o,Oe),Ee(u.s,u.o,u.height+Oe),.048,.033,10),dt(i,Ee(u.s,u.o,u.height+Oe),Ee(u.s,u.o,u.height+Oe+.08),.09,.2,8),dt(o(e.ceramicWhite),Ee(u.s,u.o,u.height+Oe+.08),Ee(u.s,u.o,u.height+Oe+.35),.15,.21,8),dt(i,Ee(u.s,u.o,u.height+Oe+.35),Ee(u.s,u.o,u.height+Oe+.55),.26,.017,8);const h=o(e.timberGreen);for(const c of Ha.candelabraCacti.items){const v=Ee(c.s,c.o,.88);dt(a,Ee(c.s,c.o,-.36),v,c.trunkRadius,c.trunkRadius*.68,9);for(let p=0;p<22;p++){const d=p*2.4,x=(.12+.32*t())*c.spread,b=c.s+Math.cos(d)*x,w=c.o+Math.sin(d)*x*.68,m=Ee(b,w,1.5+t()*.61),M=Ee(b,w,c.height-.9*t());dt(h,v,m,.105,.086,6),dt(h,m,M,.091,.045,6);const z=Ee(b+.19*Math.cos(d),w+.19*Math.sin(d),m.y+.35);dt(h,m,z,.071,.056,6),dt(h,z,Ee(b+.19*Math.cos(d),w+.19*Math.sin(d),M.y-.26),.055,.027,6)}}return r}const $i=()=>$e({key:"e1-clay",surface:Gn+`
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
}`});function Bi(e,o){const t=new e0;t.name="E1";const a=new Map;function s(p){return a.has(p)||a.set(p,new We),a.get(p)}function r(p,d,x){const[b,w]=Nt(p,d);return[b,x,w]}function n(p,d,x,b,w,m,M,z=M){i0(s(p),[r(d,b,M),r(d,w,M),r(x,w,z),r(x,b,z)],0,m)}const f=s(o),u=[[Mo,0],[Mo+.5,-.012],[90.8,-.012],[93.1,Oe-.014],[128,Oe-.014],[130,0]];for(let p=1;p<u.length;p++){const[d,x]=u[p-1],[b,w]=u[p];f.quad(r(d,-6,0),r(d,-5,x),r(b,-5,w),r(b,-6,0)),f.quad(r(d,-5,x),r(d,2,x),r(b,2,w),r(b,-5,w)),f.quad(r(d,2,x),r(d,3,0),r(b,3,0),r(b,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=$i();n(l,Mo,Wo,-.95,.95,-.4,0),n(l,Wo,Bo,Lo,.95,-.4,0,Oe);for(const[p,d]of[Wo,eo[1],eo[0]].entries()){const x=[eo[1],eo[0],Bo][p],b=wo((d+x)/2,-.4);n(e.stucco,d,x,-.95,Lo,-.4,b-.032);const w=p===2?x:x-.085;n(l,d,w,-.95,Lo,b-.032,b),w<x&&n(e.junctionStone,w,x,-.95,Lo,b-.032,b)}n(l,Bo,96.6,-.95,.95,-.4,Oe),n(l,94.6,96.6,-2,-.95,-.4,Oe),n(l,96.6,128,-.95,.95,-.4,Oe),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,Oe);const i=$s.gardenWall;n(e.stucco,...vo(i.s),-4.76,-4.54,-.4,Oe+i.heightStart,Oe+i.heightEnd),n(e.stucco,...vo(i.s),-4.23,-4.07,-.4,Oe+.15,Oe+.38),n(e.stucco,Mo,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+wo(93,.6));for(const p of[83.5,90]){n(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)n(e.timber,p-.45+d*.114,p-.344+d*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const d=i.door.s-.575+p*.048,x=b=>Math.sqrt(Math.max(0,b*b-(d+.024-i.door.s)**2));n(e.painted,d,d+.048,-4.55,-4.46,Oe,Oe+1.58+x(.58)),Math.abs(d+.024-i.door.s)<.46&&n(e.timberDark,d,d+.047,-4.47,-4.44,Oe,Oe+1.49+x(.46))}const h=Ui(e,s);for(const p of zn.planters){const[d,x]=p.s;if(d<71||x>Ws)continue;const[b,w]=[...p.o].sort((z,k)=>z-k),m=z=>Math.max(wo(z,b),wo(z,w),wo(z,.5))+p.height,M=[d,Wo,...eo.slice().reverse(),x].filter(z=>z>=d&&z<=x);for(let z=1;z<M.length;z++){const k=M[z-1],P=M[z];n(e.painted,k,P,b,w,-.4,m(k),m(P));const g=Math.min(.055,(w-b)*.2);n(e.soil,k+.025,P-.025,b+g,w-g,-.38,m(k)+.006,m(P)+.006);const A=p.height>.3||p.id==="cervantes-alberto-corner-bed";A&&p.coping!=="brick"&&n(e.foliageCore,k+.008,P-.008,b+.074,w-.074,Math.min(m(k),m(P)),m(k)+.89,m(P)+.89);const D=Math.ceil((P-k)/.5);for(let F=0;F<D;F++){const U=(F+.5)/D,j=k+(P-k)*U,_=Ee(j,(b+w)/2,m(k)*(1-U)+m(P)*U);h.shrub(_,j,p.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(w-b)*.4),A?0:1.25)}}p.coping==="brick"&&n(e.terracotta,d,x,b-.015,b+.135,m(d),m(d)+.038)}const c=$s.seatPillar;n(e.stucco,...vo(c.s),-1.8,-.95,-.4,Oe+c.seatHeight),n(e.stucco,...vo(c.s),-1.8,-1.37,Oe+c.seatHeight,Oe+c.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,Oe+c.pillarHeight,Oe+c.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,Oe+.54,Oe+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,Oe+.57,Oe+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,Oe+1.15,Oe+1.36);const v=$s.brickSteps;for(let p=0;p<v.risers;p++){const d=-.95-p*.28,x=Oe+v.totalRise*(p+1)/v.risers;n(e.painted,...vo(v.s),d-.28,d,-.4,x-.036);for(let b=0;b<6;b++){const w=v.s[0]+b*.126;n(e.terracotta,w,w+.124,d-.28,d+.015,x-.036,x)}}n(e.terracotta,...vo(v.s),-2.18,-1.79,-.4,Oe+v.totalRise);for(const[p,d]of a){const x=new Ne(d.build(),p);x.receiveShadow=!0,x.castShadow=p!==o,x.name="E1-"+p.name,t.add(x)}return t}function vo(e){return[e[0],e[1]]}function Hi({x0:e,x1:o,z0:t,z1:a}){const s=new j0([[e,-a],[e,-t],[o,-t],[o,-a]].map(([r,n])=>new kt(r,n)));return s.holes.push(new C1([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[f,u]=Nt(r,n);return new kt(f,-u)}))),new G1(s).rotateX(-Math.PI/2)}function Oi(e){const o=new e0;o.name="D2";const t=$e({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function s(w){return a.has(w)||a.set(w,new We),a.get(w)}function r(w,m,M=F0(w)){const[z,k]=no(w,m);return[z,M,k]}const n=[[-70,2],[-2,2],[...L0(...Nt(2,-1.03))],[...L0(...Nt(2,1.03))],[2,6.49],[44,6.49],[...L0(...M0(0,-1))],[...L0(...M0(0,1))],[...L0(...M0(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[m,M]=n[w-1],[z,k]=n[w];s(t).quadUV(r(m,-2.4),r(z,-2.4),r(z,k),r(m,M),[m,-2.4],[z,-2.4],[z,k],[m,M]),s(e.stucco).quad(r(m,M),r(z,k),r(z,k,0),r(m,M,0))}function f(w,m,M,z,k,P,g){const[A,D]=no((m+M)/2,(z+k)/2);s(w).obox(A,D,Ms.ax,Ms.az,M-m,k-z,P,g)}for(let w=-70;w<105;w++){const m=F0(w);f(e.painted,w,w+1,-2.46,-2.19,0,m+.12),f(e.stucco,w,w+1,-2.65,-2.4,m+.1,m+.42),f(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),m+.4,m+1.96+.05*Math.sin(w))}const u=Ye(2269),l=new Ca(new xs(1,1),e.foliageCore,352),i=new q1;for(let w=0;w<16;w++){const m=-64+w*11+u()*3,M=6+u()*5;f(e.bark,m-.17,m+.17,-5.78,-5.44,0,M);for(let z=0;z<22;z++){const k=z*2.4,[P,g]=no(m+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));i.position.set(P,M-1.6+u()*3.6,g),i.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),i.rotation.set(.22*u(),k,.33*u()),i.updateMatrix(),l.setMatrixAt(w*22+z,i.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[w,m]of[[-160,-24],[50,180]])s(e.lawn).quad(r(w,-35,-.12),r(m,-35,-.12),r(m,48,-.12),r(w,48,-.12));for(const[w,m]of[[-70,-2],[51,105]])s(e.lawn).quad(r(w,2),r(m,2),r(m,6.5),r(w,6.5));for(const w of[-69,103])f(e.lawn,w-1,w+1,2,14,0,.78),f(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const m=F0(w);if(f(e.painted,w,w+1,6.46,6.58,0,m+.1),w>=3&&w<40){const M=z=>F0(z)-.23*Ko((35.5-z)/16,0,1);i0(s(e.lawn),[r(w,6.58,m+.04),r(w+1,6.58,F0(w+1)+.04),r(w+1,9.1,M(w+1)),r(w,9.1,M(w))],0,0)}}for(const[w,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=L0(w,m),z=6.78,k=F0(M);f(e.stucco,M-.14,M+.14,z-.14,z+.14,k-.04,k+.052);const P=(g,A,D,F)=>f(g,M-A,M+A,z-A,z+A,k+D,k+F);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const g of[-.14,.14])for(const A of[-.14,.14])f(e.ironBlack,M+g-.013,M+g+.013,z+A-.013,z+A+.013,k+2.72,k+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const m=(A,D,F)=>{const[U,j]=Nt(A,D*w);return[U,F,j]},M=w<0?-2:2,z=m(2,1.08,.87),k=m(6.4,1.1,.94),P=r(M,6.49,.89),g=r(M,2,.87);if(w>0){const A=m(6.4,2.22,.938);i0(s(e.lawn),[z,P,A,k],0,0)}else i0(s(e.lawn),[g,z,k,P],0,0)}const[h,c]=C0,v=s(Zn());function p(w,m,M=Wn(w,m)){const[z,k]=M0(w,m);return[z,M,k]}const d=s(e.painted),x=s(Jn()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const m=b[w-1],M=b[w],z=Ss(m),k=Ss(M);if(v.quadUV(p(z,m),p(k,M),p(c,M),p(c,m),[z,m],[k,M],[c,M],[c,m]),M<=3.6){const P=(g,A)=>p(g,A,.88-.001*g);x.quad(P(To,m),P(To,M),P(k,M),w===1?P(k,M):P(z,m))}for(const[P,g]of[[z-.1,k-.1],[c,c]]){const A=(D,F)=>p(D,F,.93);d.quad(A(P,m),A(g,M),A(g+.1,M),A(P+.1,m)),d.quad(p(P,m,0),p(g,M,0),A(g,M),A(P,m)),d.quad(A(P+.1,m),A(g+.1,M),p(g+.1,M,0),p(P+.1,m,0)),w===1&&d.quad(p(P,m,0),A(P,m),A(P+.1,m),p(P+.1,m,0)),w===b.length-1&&d.quad(A(g,M),p(g,M,0),p(g+.1,M,0),A(g+.1,M))}}i0(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),i0(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(h-.1,5.3,.83),p(h-.1,3.6,.83)],0,0),s(e.stucco).quad(p(h,5.3),p(h,5.3,0),p(c,5.3,0),p(c,5.3)),x.quad(p(0,3.6,.88),p(0,3.6,0),p(h-.1,3.6,0),p(h-.1,3.6,.88)),x.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[w,m]of a){const M=new Ne(m.build(),w);M.name="D2-"+w.name,M.receiveShadow=!0,M.castShadow=w!==t&&m!==v,o.add(M)}return o}function Yi(e,o,t,a){const s=e.outline,r=s.length;function n(w,m){return s.map(([M,z],k)=>{const P=s[(k+r-1)%r],g=s[(k+1)%r],[A,D]=D0(M-w*Math.sign(g[1]-P[1]),z+w*Math.sign(g[0]-P[0]));return[A,m,D]})}const f=e.height,u=e.wall,l=f-.052,i=n(.012,0),h=n(.012,f-.04),c=n(0,f-.04),v=n(0,f),p=n(u,f),d=n(u,l);function x(w,m,M){for(let z=0;z<r;z++){const k=(z+1)%r;w.quad(m[z],M[z],M[k],m[k])}}x(o,i,h),x(t,h,c),x(t,c,v),x(t,v,p),x(o,p,d);function b(w,m,M){const z=m.map(k=>w.vertex(k,[0,M,0],k[0],k[2]));for(const[k,P,g]of Gs.triangulateShape(m.map(([A,,D])=>new kt(A,D)),[]))w.tri(z[k],z[M>0?g:P],z[M>0?P:g])}return b(a,d,1),b(o,i,-1),l}function Xi(e,o,t,a){const{width:s,bottom:r,height:n,projection:f,bars:u,mid:l,frame:i}=e;function h(d,x,b,w,m,M,z){const k=(P,g)=>{const[A,D]=Y(i,l+P,-g);return[A,z,D]};i0(d,[k(x,m),k(x,w),k(b,w),k(b,m)],z-M)}const c=s/2,v=f,p=r+n;h(a,-c-.07,c+.07,0,v+.035,r-.055,r),h(o,-c,c,0,.038,r,p);for(const d of[-c,0,c])h(o,d-.025,d+.025,.038,.073,r,p);for(let d=r+.045;d<p-.05;d+=.088)for(const x of[-1,1]){const b=x*c/2;h(o,b-c/2+.028,b+c/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const x=-c+d*s/(u-1);h(t,x-.012,x+.012,v-.012,v+.012,r,p)}for(const d of[-1,1]){const x=d*c;h(t,x-.012,x+.012,v/2-.012,v/2+.012,r,p);for(const b of[r+.04,r+.48,p-.1])h(t,x-.016,x+.016,.065,v-.012,b,b+.03)}for(const d of[r+.04,r+.48,p-.1])h(t,-c-.025,c+.025,v+.012,v+.04,d,d+.03)}function Ki(e,o){const t=new e0;t.name="MP2";const a=new Map;function s(i){return a.has(i)||a.set(i,new We),a.get(i)}const r=new We,n=s("bark");function f(i,h,c,v,p,d,x){const b=new H(Math.cos(h),0,Math.sin(h)),w=new H(-b.z,0,b.x);r.seed=x;const m=(M,z)=>Gt(i.clone().addScaledVector(b,c*M).addScaledVector(w,v*z).add(new H(0,p*M-d*M*M-.26*v*Math.abs(z),0)));for(const M of[-1,1])r.quad(m(0,0),m(.48,0),m(.48,M),m(0,M*.03)),r.quad(m(.48,0),m(1,0),m(1,M*.035),m(.48,M))}for(const i of tr){const h=Yi(i,s("stucco"),s("coping"),s("soilMound")),c=i.planting;for(let v=0,p=c.along[0];p<=c.along[1]+1e-6;p+=c.spacing,v++){const d=Ye(X0(i.id+"-"+v)),[x,b]=D0(p,c.across),w=new H(x,h-.009,b);if(c.kind==="mixed"&&v%2)for(let m=0;m<30;m++)f(w,m*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const m=Wa(d,o,(z,k,P,g,A)=>dt(n,z,k,P,g,A),f),M=c.scale*(i.id==="south-lane-right-far-bed"&&v===0?.42:.68);m.shrub(w,d()*6.28,c.scale*c.heightScale*(.93+.16*d()),M)}}}for(const i of Rn)Xi(i,s("timberDark"),s("ironBlack"),s("terracotta"));const u=$e({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=g0;function l(i,h,c){const v=new Ne(h.build(),c);v.name="MP2-"+i,v.castShadow=v.receiveShadow=!0,t.add(v)}l("leaves",r,u);for(const[i,h]of a)l(i,h,e[i]);return t.userData.dispose=()=>{t.removeFromParent();for(const i of t.children)i instanceof Ne&&i.geometry.dispose();u.dispose()},t}const Ma=.026,s1=46,U0=s1*Ma/2;function Zi(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const a=t.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const s=new qs(t);s.colorSpace=Ga;const r=Ps(s,new Ce(.95,.94,.89),"W1-letters"),n=[],f=[],u=[];let l=13.21,i=0;for(const v of"CALLE DE MIGUEL"){if(v===" "){l-=.09;continue}a.fillText(v,(i+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[d,x]of[[0,1],[1,1],[0,0],[1,0]])n.push(...Gt(Ee(l+(.5-d)*.079,.968,2.063+(x-.5)*.167))),f.push((i+d)*116/1536,x);const p=i*4;u.push(p,p+2,p+1,p+2,p+3,p+1),l-=.085,i++}const h=new u0;h.setAttribute("position",new pt(n,3)),h.setAttribute("uv",new pt(f,2)),h.setAttribute("aSeed",new pt(new Array(n.length/3).fill(0),1)),h.setIndex(u),h.computeVertexNormals(),r.side=g0;const c=new Ne(h,r);c.name="W1-sign",c.receiveShadow=!0,e.add(c)}function Qi(e,o,t,a){const s=t("ironBlack"),r=t("ironGreen");function n(l,i,h,c){const v=c/2;o("lanternPane",l-v*.82,l+v*.82,i-v*.82,i+v*.82,h,h+c*1.32);for(const d of[-1,1])for(const x of[-1,1]){const b=Ee(l+d*v*.78,i+x*v*.78,h),w=Ee(l+d*v,i+x*v,h+c*1.35);dt(s,b,w,.01),dt(s,w,Ee(l,i,h+c*1.87),.018)}o("ironBlack",l-v*.86,l+v*.86,i-v*.86,i+v*.86,h-.014,h+.014),o("ironBlack",l-v*1.15,l+v*1.15,i-v*1.15,i+v*1.15,h+c*1.31,h+c*1.36);const p=(d,x,b)=>Gt(Ee(l+(d===0||d===3?-x:x),i+(d<2?-x:x),h+c*b));for(let d=0;d<4;d++){const x=(d+1)%4;s.quad(p(x,v*1.15,1.36),p(d,v*1.15,1.36),p(d,.018,1.86),p(x,.018,1.86))}dt(s,Ee(l,i,h+c*1.72),Ee(l,i,h+c*2.07),.035,.012)}function f(l,i,h,c,v){const p=l-h/2,d=l+h/2;o("painted",p-.055,d+.055,i-.19,i+.08,c-.19,c),o("terracotta",p-.05,d+.05,i-.205,i+.12,c,c+.032),o("painted",p-.07,d+.07,i-.18,i+.08,v,v+.085),o("painted",p-.105,d+.105,i-.21,i+.04,v+.085,v+.14);const x=Math.round(h/.109);for(let b=0;b<=x;b++){const w=p+b*h/x;o("ironGreen",w-.009,w+.009,i-.169,i-.15,c+.03,v)}for(const b of[c+.08,c+.48,c+.56,v-.55,v-.47,v-.04]){o("ironGreen",p-.012,d+.012,i-.178,i-.153,b,b+.021);for(const w of[p,d])o("ironGreen",w-.011,w+.011,i-.16,i+.06,b,b+.021)}}a.forEach(({s:l,face:i,width:h,sill:c,head:v},p)=>{if(p)for(const x of[-1,1]){const b=l+x*h*.25;o("timberBench",b-h*.245,b+h*.245,i+.077,i+.122,c,v);for(const w of[-1,1]){const m=b+w*(h*.25-.032);o("timberDark",m-.029,m+.029,i+.047,i+.079,c,v)}for(let w=c+.09;w<v-.05;w+=.055)o("timberDark",b-h*.25+.061,b+h*.25-.061,i+.064,i+.08,w,w+.043)}if(!p){o("timberBench",l-.405,l+.405,i+.092,i+.122,c,v),o("timber",l-.322,l+.322,i+.07,i+.092,c+.092,v-.1),o("timberBench",l-.295,l+.295,i+.062,i+.07,c+.123,v-.128);for(const b of[-1,1]){const w=l+b*.37;o("timberDark",w-.036,w+.036,i+.035,i+.1,c,v)}for(let b=0;b<48;b++){const w=l-.48+b*.02;o("painted",w,w+.02,i-.064,i+.014,c-.15-.045*Math.sin(Math.PI*(b%12)/12),c)}o("terracotta",l-.5,l+.5,i-.052,i+.119,c-.044,c+.011);for(const b of[-1,1]){const w=l+b*(h/2+.055);o("painted",w-.055,w+.055,i-.047,i+.02,c-.14,v+.043)}const x=[[l-U0,v]];for(let b=0;b<s1;b++){const w=b*Ma-U0,m=l+((b+1)*Ma-U0),M=2.59+.122*Math.cos(5.1*w);x.push([l+w,M],[m,M]),o("painted",l+w,m,.804,1.32,M-.006,M+.065),o("coping",l+w,m,.846,.99,M-.043,M-.005)}x.push([l+U0,v]),xa(t("stucco"),so,.985,1.26,x);return}o("stucco",l-h/2,l+h/2,i,i+.047,c,c+.49),o("stucco",l-h/2,l+h/2,i,i+.047,v-.23,v),o("terracotta",l-h/2,l+h/2,i-.02,i+.06,c+.49,c+.515),o("stucco",l-h/2-.035,l+h/2+.035,i-.148,i+.005,0,c-.19),o("painted",l-h/2-.05,l+h/2+.05,i-.175,i-.14,0,.756),f(l,i,h,c,v),o("timberDark",l-.48,l+.48,i-.011,i+.025,4.18,5.54),f(l,i,.96,4.18,5.54);const d=l+.99;o("ironBlack",d-.05,d+.05,i-.045,i+.02,2.42,2.86),dt(s,Ee(d,i,2.56),Ee(d,i-.45,2.56),.017);for(let x=0;x<22;x++){const b=w=>Ee(d,i-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));dt(s,b(x*.237),b((x+1)*.237),.008)}for(const x of[.093,.303]){const b=w=>Ee(d,i-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)dt(s,b(.3*w),b(.3*(w+1)),.006)}n(d,i-.44,2.565,.225)}),Zi(e,o);for(const[l,i,h]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,i,h-.032,h,3.52,3.6),o("stucco",l,i,h-.12,1.93,6.23,6.36),o("coping",l,i,h-.19,h-.12,6.29,6.36);const c=Math.ceil((i-l)/.166);for(let v=0;v<c;v++){const p=l+(v+.5)*(i-l)/c;dt(t("roof"),Ee(p,h-.2,6.39),Ee(p,1.95,6.54),.083,.071,10)}}dt(t("painted"),Ee(19.63,1.046,.59),Ee(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),dt(r,Ee(19.63,1.046,l),Ee(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const i=-1.93+l*.031,h=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,i,i+.031,1.97,h),o("painted",8.8,9.2,i,i+.031,h-.01,h+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),dt(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,3.58),.057,.034,10),dt(r,Ee(9.58,-1.88,1.05),Ee(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const i=-.905+l*.0314;o("steel",10.046,10.152,i,i+.006,.577,.581)}for(let l=0;l<3;l++)for(let i=0;i<2;i++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*i,-1.17+.11*i,.578,.581);function u(l,i,h,c,v,p){const d=(w,m)=>Gt(Ee(w,m,yo(w)+p)),x=[d(i,c),d(i,v),d(h,v),d(h,c)];t(l).quad(x[0],x[1],x[2],x[3]);const b=p<=.005?p+.001:p-.0049;for(let w=0;w<4;w++){const m=x[w],M=x[(w+1)%4];t(l).quad([m[0],m[1]-b,m[2]],[M[0],M[1]-b,M[2]],M,m)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)u("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,i,h,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const v=i-c/2,p=i+c/2,d=l-h/2,x=l+h/2;if(u("ironBlack",d,x,v,p,.003),u(l<15?"coping":"ironGreen",d+.012,x-.012,v+.012,p-.012,.005),l>15){for(let b=v+.025;b<p-.018;b+=.016)u("ironBlack",d+.018,x-.018,b,b+.005,.0065);if(l<29)for(let b=d+.025;b<x-.018;b+=.022)u("ironBlack",b,b+.004,v+.018,p-.018,.0075);for(const b of[-.019,.019])u("ironBlack",l-.01,l+.01,i+b-.015,i+b+.015,.009)}else u("ironBlack",l-.013,l+.013,i-.011,i+.011,.007)}}const vn=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ji(e,o){const t=new e0;t.name="W1";const a=new Map;function s(p){return a.has(p)||a.set(p,new We),a.get(p)}const r=(p,d,x)=>{const[b,w]=p===_s?Ia(d):Nt(p,d);return[b,x,w]},n=(p,d,x,b,w,m,M)=>{if(p==="coping"){i0(s(p),[r(d,b,M),r(d,w,M),r(x,w,M),r(x,b,M)],M-m);return}const[z,k]=Nt((d+x)/2,(b+w)/2);m>0&&s(p).quad(r(d,b,m),r(x,b,m),r(x,w,m),r(d,w,m)),s(p).obox(z,k,so.ax,so.az,x-d,w-b,m,M)};function f(p,d,x,b=!0){const w=new Ne(d.build(),x);w.name=p,w.receiveShadow=!0,w.castShadow=b,t.add(w)}const u=new We;for(let p=1;p<zo.length;p++){const[d,x]=zo[p-1],[b,w]=zo[p],m=p===4?1.12:1.03;u.quad(r(d,-m,x),r(d,m,x),r(b,m,w),r(b,-m,w));for(const M of[-1,1]){if(M<0&&d===10.1)continue;const z=m*M,k=[r(d,z,0),r(b,z,0),r(b,z,w),r(d,z,x)];M<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const l=s("stucco");u.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),l.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function i(p,d,x,b){l.quad(r(p,d,0),r(p,x,0),r(p,x,b),r(p,d,b))}i(2,-1.03,1.03,.85),i(11.5,-1.12,-1.5,.57),i(11.5,1.03,1.12,.57),f("W1-paving",u,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const d=p<0?-1.08:.99,x=d+.09,b=s("painted"),w=yo(2)+.023,m=yo(6.4)+.023;b.quad(r(2,d,w),r(2,x,w),r(6.4,x,m),r(6.4,d,m));for(const[M,z,k]of[[2,6.4,x],[6.4,2,d]])b.quad(r(M,k,0),r(z,k,0),r(z,k,yo(z)+.023),r(M,k,yo(M)+.023));b.quad(r(2,d,0),r(2,x,0),r(2,x,w),r(2,d,w)),b.quad(r(6.4,x,0),r(6.4,d,0),r(6.4,d,m),r(6.4,x,m))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const h=(p,d,x,b)=>({left:Nt(p,d),right:Nt(p,x),base:0,top:b});hn(s("painted"),[h(11.5,-.99,-.91,.707),h(24.95,-.99,-.91,.707),h(25.78,-.878,-.758,.8)]),hn(s("soil"),[h(11.5,-1.9,-.94,.69),h(24.95,-1.9,-.94,.69),h(25.78,-1.9,-.82,.69),h(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(p,d,x,b){const{s:w,face:m,width:M,sill:z,head:k}=vn[p],P=w-M/2,g=w+M/2,A=p===0?1.26:1.91;p===0?xa(s("stucco"),so,m,A,[[d,0],[x,0],[x,b],[w+U0,b],[w+U0,k],[g,k],[g,z],[P,z],[P,k],[w-U0,k],[w-U0,b],[d,b]]):xa(s("stucco"),so,m,A,[[d,0],[x,0],[x,b],[d,b]],[[[P,z],[g,z],[g,k],[P,k]]]),n("timberDark",P,g,m+.12,m+.18,z,k),p&&n("painted",d,x,m-.05,m,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const v=new Ne(new Kt(.48,1.05,N0.soil,20),e.soilMound);v.name="W1-Musa-bed",v.position.set(N0.x,N0.soil/2,N0.z),v.receiveShadow=!0,t.add(v),Qi(t,n,s,vn),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var d;p instanceof Ne&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((d=p.material.map)==null||d.dispose(),p.material.dispose()))})};for(const[p,d]of a)f("W1-"+p,d,e[p]);return t}const Z0=.051;function ec(e){const o=new e0;o.name="Eva-steps",o.position.set(Qt.ox,0,Qt.oz),o.rotation.y=Math.atan2(-Qt.az,Qt.ax);const t=new We,a=new We,[s,r]=Ke.across;Ke.risers.forEach((u,l)=>{const i=Ke.risers[l+1]??Ke.end,h=.5*(l+1)/Ke.risers.length,c=h-Z0;t.box(u,0,s,i,c,r),a.box(u,c,s,u+Z0,h,r),a.quad([u+Z0,c,s],[u+Z0,h,s],[i,h,s],[i,c,s]),a.quad([i,c,r],[i,h,r],[u+Z0,h,r],[u+Z0,c,r]),a.quad([i,c,s],[i,h,s],[i,h,r],[i,c,r])});function n(u,l,i){const h=(d,x)=>t.vertex([d,x,u],[0,0,i],d,x),c=h(0,0),v=h(l,0),p=h(l,.5*l/Ke.end);t.tri(c,i>0?v:p,i>0?p:v)}n(-.64,Ke.end,-1),n(s,Ke.risers[0],1);for(const[u,l]of[[-1.05,-.64],[r,1.05]])t.quad([Ke.end,0,u],[Ke.end,0,l],[Ke.end,.5,l],[Ke.end,.5,u]);const f=$e({key:"eva-stone",surface:`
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
}`});for(const u of[new Ne(t.build(),e.painted),new Ne(a.build(),f)])u.name=u.material===f?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const As=ca.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),tc="elena-south-lawn-west-wall",Q0=(e,o)=>vt(e,[o[0]-e[0],o[1]-e[1]]),gs=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function _0(e){return(o,t,a,s,r,n,f)=>{const[u,l]=Y(e,(t+a)/2,(s+r)/2);o.obox(u,l,e.ax,e.az,Math.abs(a-t),Math.abs(r-s),n,f)}}function sa(e,o,t,a){for(let s=1;s<o.length;s++){const r=o[s-1],n=o[s];_0(Q0(r,n))(e,-.012,gs(r,n)+.012,-t/2,t/2,0,a)}}function aa(e,o,t,a,s=!1,r=!1){const n=t/2,f=Math.min(.02,n*.68),u=o.map(([c,v])=>new kt(c,v)),l=[],i=(c,v,p=0)=>{const d=[],x=(b,w,m,M)=>d.push(e.vertex([c.x-v.y*b,w>0?w+p:0,c.y+v.x*b],[-v.y*m,M,v.x*m],b,w));x(-n,0,-1,0);for(const b of[-1,1])for(let w=0;w<=5;w++){const m=(b<0?w:5-w)*Math.PI/10;x(b*(n-f+f*Math.cos(m)),a-f+f*Math.sin(m),b*Math.cos(m),Math.sin(m))}x(n,0,1,0),l.push(d)},h=u.length;u.forEach((c,v)=>{const p=c.clone().sub(u[(v+h-1)%h]).normalize(),d=u[(v+1)%h].clone().sub(c).normalize();if(!s&&(v===0||v===h-1)){if(i(c,v===0?d:p,r&&v===0?Ue:0),r&&v===0){const M=Xe(St,c.x,c.y)[0],z=d.x*St.ax+d.y*St.az;i(c.clone().addScaledVector(d,(Ft-M)/z),d,Ue)}return}const x=Math.atan2(p.cross(d),p.dot(d));if(Math.abs(x)<.001){i(c,d);return}const b=n+.006,w=c.clone().addScaledVector(p,-b*Math.tan(Math.abs(x)/2)),m=w.clone().addScaledVector(new kt(-p.y,p.x),Math.sign(x)*b);for(let M=0;M<=10;M++){const z=x*M/10,k=w.clone().rotateAround(m,z),P=r&&v===1?Ue*Xe(St,k.x,k.y)[0]/Ft:0;i(k,new kt(Math.cos(p.angle()+z),Math.sin(p.angle()+z)),P)}}),s&&l.push(l[0]);for(let c=1;c<l.length;c++){const v=l[c-1],p=l[c];for(let d=1;d<v.length;d++)e.tri(v[d-1],v[d],p[d]),e.tri(v[d-1],p[d],p[d-1])}if(!s)for(const c of[l[0].slice().reverse(),l[l.length-1]]){const v=c.map(x=>e.pos.slice(x*3,x*3+3)),p=new H().subVectors(new H(...v[1]),new H(...v[0])).cross(new H().subVectors(new H(...v[v.length-1]),new H(...v[0]))).normalize(),d=v.map(x=>e.vertex(x,[p.x,p.y,p.z],0,x[1]));for(let x=2;x<d.length;x++)e.tri(d[0],d[x-1],d[x])}}function oc(e,o,t,a,s){const r=new We;for(const pe of As)r.horizontal(pe,.098);const n=new Ne(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,t.add(n);const f=new We;for(const pe of ca.borders){const ze=pe.id==="cervantes-elena-lawn-1-curb",Fe=ze?[As[0][3],...pe.points]:pe.points;aa(f,Fe,.106,.145,!1,ze)}const u=ca.regions.find(pe=>pe.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const pe of Oo.planters)aa(f,pe.ring,pe.wall,pe.height,!0);aa(f,[[5.02,.85],[0,.85],[-1.045,.85],[-1.045,1.17]].map(([pe,ze])=>Y(St,pe,ze)),.14,.235,!1,!0);const i=new Ne(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,t.add(i);const h=(pe,ze,Fe,ut,je)=>{const At=_0(pe),Et=ze-Fe/2,qt=ze+Fe/2,at=Math.sign(je);for(let Be=0;Be<10;Be++){const Ct=Et+Fe*Be/10;At(e.timberDark,Ct,Ct+Fe/10-.004,je,je+at*.033,.07,ut)}for(const Be of[Et-.09,qt])At(e.painted,Be,Be+.09,je,je+at*.085,0,ut+.12);At(e.painted,Et-.1,qt+.1,je,je+at*.12,ut,ut+.12),At(e.terra,Et-.04,qt+.04,je,je+at*.2,0,.1),At(e.ironB,qt-.17,qt-.08,je+at*.03,je+at*.094,1,1.046)};for(const pe of la.walls.filter(ze=>ze.id.startsWith("elena-south-")))for(let ze=1;ze<pe.points.length;ze++){const Fe=pe.points[ze-1],ut=pe.points[ze],je=Q0(Fe,ut),At=gs(Fe,ut),Et=pe.thickness/2,qt=_0(je);qt(e.painted,0,At,-Et,Et,0,pe.height),qt(e.painted,-.025,At+.025,-Et-.03,Et+.03,pe.height,pe.height+.065);for(const at of pe.doors){const[Be]=Xe(je,at.at[0],at.at[1]);Be>0&&Be<At&&h(je,Be,at.width,at.height,-Et)}for(const at of I0.climbers.filter(Be=>Be.wall===pe.id&&Be.segment===ze-1)){const Be=at.side==="west"?1:-1;s.push({p:Y(je,at.from,Be*Et),q:Y(je,at.to,Be*Et),n:[Be*je.cx,Be*je.cz],top:at.height+.24,base:at.height*.46})}if(pe.id===tc&&ze===1){const at=I0.sign;at.plaques.forEach((Be,Ct)=>{const[c0,Yt]=Y(je,at.from+at.plaqueWidth/2+Ct*(at.plaqueWidth+at.gap),-Et);a.push({x:c0,z:Yt,y:at.y,nx:-je.cx,nz:-je.cz,text:Be,w:at.plaqueWidth})})}}for(const pe of I0.facade){const ze=_0(Q0(pe.face[0],pe.face[1]));for(const Fe of pe.boxes)ze(e.painted,Fe.along[0],Fe.along[1],-Fe.out[1],-Fe.out[0],Fe.y[0],Fe.y[1])}const[c,v]=Y(s0,I0.lamp.s,I0.lamp.o);for(const[pe,ze,Fe]of[[.14,0,.24],[.063,.24,2.11],[.22,2.11,2.16],[.28,2.45,2.49],[.2,2.49,2.55],[.08,2.55,2.61]])e.ironB.obox(c,v,s0.ax,s0.az,pe,pe,ze,Fe);e.lantern.obox(c,v,s0.ax,s0.az,.17,.17,2.16,2.45);for(const pe of[-.09,.09])for(const ze of[-.09,.09]){const[Fe,ut]=Y(s0,I0.lamp.s+pe,I0.lamp.o+ze);e.ironB.obox(Fe,ut,s0.ax,s0.az,.015,.015,2.16,2.46)}const{wall:p,pergola:d,steps:x}=p0,[b,w]=p.points,m=Q0(b,w);sa(e.painted,p.points,p.thickness,p.height),sa(e.painted,p.points,p.thickness+.05,.14),h(m,p.door.along,p.door.width,p.door.height,p.thickness/2);const[M,z]=d.points,k=Q0(M,z),P=gs(M,z),g=_0(k),A=d.depth/2,D=d.width/2;for(const pe of[0,P])g(e.ironG,pe-D/2,pe+D/2,-.05,.05,0,d.height),g(e.ironG,pe-D,pe+D,-.08,.08,0,.18),g(e.painted,pe-D,pe+D,-A,A,d.height-.1,d.height+.04);const F=new j0;F.moveTo(-.1,0),F.quadraticCurveTo(P/2,.36,P+.1,0),F.lineTo(P+.1,.13),F.quadraticCurveTo(P/2,.49,-.1,.13),F.closePath();const U=new J0(F,{depth:.094,bevelEnabled:!1,curveSegments:24});U.rotateY(-Math.atan2(k.az,k.ax));for(const pe of[-A,0,A-.094]){const ze=new Ne(U,o.painted),[Fe,ut]=Y(k,0,pe);ze.position.set(Fe,d.height,ut),ze.castShadow=ze.receiveShadow=!0,t.add(ze)}for(let pe=0;pe<=12;pe++){const ze=pe/12,Fe=d.height+.105+.18*(1-(2*ze-1)**2);g(e.timberDark,ze*P-.022,ze*P+.022,-A-.06,A+.06,Fe,Fe+.05)}const j=bo.planter,_=Sa;sa(e.painted,[..._,_[0]],j.wall,j.height),e.coir.horizontal(_,j.height-.025);const se=_0(Qo);se(e.painted,0,x.risers[0],-.41,.41,-.04,.005),x.risers.forEach((pe,ze)=>{const Fe=x.risers[ze+1]??x.end,ut=P0*(ze+1)/x.count;se(e.painted,pe,Fe,-.41,.41,0,ut),se(e.terra,pe+.065,Fe,-.39,.39,ut,ut+.004)});const re=_0(Qt),Q=z0.gatewayAlong,I=z0.opening/2,N=.51+z0.height;for(const pe of[-1,1]){re(e.painted,Q-.15,Q+.15,pe*I,pe*(I+z0.pierWidth),0,N);for(let ze=0;ze<=9;ze++){const Fe=Q-.95+ze*.09;re(e.ironG,Fe-.01,Fe+.01,pe*.816,pe*.842,.54,N-.08)}for(const ze of[.54,.73,1.52,N-.3,N-.1])re(e.ironG,Q-.97,Q-.12,pe*.807,pe*.85,ze,ze+.03)}re(e.painted,Q-.15,Q+.15,-I-z0.pierWidth,I+z0.pierWidth,N,N+z0.headHeight),re(e.painted,Q-.2,Q+.2,-I-.33,I+.33,N+z0.headHeight,N+z0.headHeight+.07);const K=bo.gateway,[J,ke]=K.points,De=Q0(J,ke),Re=_0(De),Qe=Q0(bo.lane.from,bo.lane.to),lt=-Xe(Qe,...J)[1]/(De.ax*Qe.cx+De.az*Qe.cz),[ft,ot]=K.opening.map(pe=>lt+pe),Je=K.pier;Re(e.painted,0,ft,-.125,.125,0,K.height),Re(e.painted,ot,gs(J,ke),-.125,.125,0,K.height);for(const pe of[ft-Je.width,ot])Re(e.painted,pe,pe+Je.width,-.37/2,Je.depth/2,0,Je.height);Re(e.painted,ft,ot,-.125,.125,K.height,Je.height),Re(e.painted,ft-.46,ot+.46,-.23,.23,Je.height,Je.height+.1);for(let pe=0;pe<14;pe++)Re(e.ironB,ot-.042,ot,.11+pe*.106,.126+pe*.106,.05,1.95);for(const pe of[.05,.88,1.92])Re(e.ironB,ot-.046,ot,.11,1.51,pe,pe+.04)}const Sa=[...bo.planter.ring,...p0.cap.ring.slice(1,-1).reverse()];function sc(e){const o=Te+.3,t=Te+Xo+.12,a=lo/2+.04;for(const{side:s,bays:r}of Eo){const n=(f,u,l,i,h,c,v)=>{const[p,d]=Y(Se,(u+l)/2,s*(i+h)/2);f.obox(p,d,Se.ax,Se.az,l-u,h-i,c,v),c>0&&f.horizontal(mt(Se,u,l,s*i,s*h),c,!1)};for(const f of r)n(e.stucco,f-a-.005,f+a+.005,o-.005,t+.005,T0-.005,5.8),n(e.stucco,f-a-.005,f+a+.005,t-.06,t+.005,0,T0);n(e.stucco,.003,1.02,o-.005,Te+1.005,T0-.005,5.76),n(e.painted,-.32,.035,Te-.115,o+.018,0,.74),n(e.painted,-.33,.048,Te-.126,o+.028,.74,.776)}}const Uo=29.04;function d0(e,o,t,a,s,r,n){e.horizontal(mt(o,a,s,r,n),t,!1)}function ac(e){const{from:o,to:t}=n0.lane,a=vt(o,[t[0]-o[0],t[1]-o[1]]),s=(k,P,g,A,D,F,U)=>{const[j,_]=Y(a,(P+g)/2,(A+D)/2);k.obox(j,_,a.ax,a.az,g-P,D-A,F,U)},r=(k,P,g,[A,D,F,U],[j,_,se,re])=>{s(k,A,D,F,U,P,g),A<j&&d0(k,a,P,A,j,F,U),_<D&&d0(k,a,P,_,D,F,U),F<se&&d0(k,a,P,j,_,F,se),re<U&&d0(k,a,P,j,_,re,U)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:f,width:u}=n0.gardenWindow,l=-1.5-u/2,i=-1.5+u/2,h=n+f;s(e.timberDark,19.675,19.715,l,i,n,h);for(let k=0;k<24;k++){const P=n+k*f/24;s(e.timberDark,19.713,19.73,l+.025,i-.025,P,P+f/24-.007),k>0&&d0(e.timberDark,a,P,19.715,19.73,l+.025,i-.025)}s(e.painted,19.66,19.84,l-.045,i+.045,n-.075,n-.021),d0(e.painted,a,n-.075,19.68,19.84,l-.045,i+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,l-.053,i+.053],[19.66,19.84,l-.045,i+.045]);for(let k=0;k<=6;k++){const P=l+.02+k*(u-.04)/6;s(e.ironG,19.782,19.802,P-.009,P+.009,n,h)}for(const k of[n+.05,h-.055]){s(e.ironG,19.798,19.822,l,i,k,k+.023);for(const P of[l+.02,i-.02])s(e.ironG,19.672,19.8,P-.012,P+.012,k,k+.023)}const c=Y(a,18.55,1.16),v=Y(a,19.55,.819),p=v[0]-c[0],d=v[1]-c[1],x=Math.hypot(p,d);e.painted.obox((c[0]+v[0])/2,(c[1]+v[1])/2,p/x,d/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),d0(e.painted,a,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(k,P,g,A,D)=>s(k,19.78-P,19.78+P,.954-A,.954+A,g,D);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const w=(k,P,g,A,D,F)=>{const U=(j,_,se,re=0)=>{const Q=j%4<2?1:-1,I=(j+1)%4<2?1:-1,[N,K]=Y(a,19.78+Q*_-I*re,.954+I*_+Q*re);return[N,se,K]};for(let j=0;j<4;j++)if(k.quad(U(j,g,P),U(j+1,g,P),U(j+1,D,A),U(j,D,A)),F)for(const _ of[j,j+1]){const se=_===j?F:-F,re=U(_,g+.002,P),Q=U(_,g+.002,P,se),I=U(_,D+.002,A,se),N=U(_,D+.002,A);se>0?e.ironB.quad(re,Q,I,N):e.ironB.quad(Q,re,N,I)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((c[0]+v[0])/2+.15*a.cx,(c[1]+v[1])/2+.15*a.cz,p/x,d/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=Uo,M=(k,P,g,A,D,F,U)=>s(k,m+P,m+g,A,D,F,U);M(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),M(e.painted,-.565,.565,1.925,2.04,.34,1.82),M(e.painted,-.63,.63,1.57,2.02,.055,.37),d0(e.painted,a,.055,m-.63,m+.63,1.57,2.02),r(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),M(e.terra,-.475,.475,1.805,1.95,1.365,1.404),d0(e.terra,a,1.365,m-.475,m+.475,1.805,1.925),d0(e.stucco,a,1.81,m-.565,m+.565,2.04,2.415),r(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){M(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const P of[-.548,.548])M(e.ironG,P-.01,P+.01,1.615,1.932,k,k+.018)}const z=(k,P,g)=>{const[A,D]=Y(a,m+k,P);return[A,g,D]};for(let k=0;k<11;k++){const P=(k-5)*.109,g=k%2===1,A=(F,U)=>{const j=g?20:1,_=(se,re)=>{const Q=Math.PI*(4*se/j+re/2+.25);return z(P+.013*Math.cos(Q),1.608+.013*Math.sin(Q),F+(U-F)*se/j)};for(let se=0;se<j;se++)for(let re=0;re<4;re++)e.ironG.quad(_(se,re),_(se+1,re),_(se+1,re+1),_(se,re+1))};if(!g){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const D=(F,U,j)=>{const _=Math.PI*F/8;return z(P+(.045+U)*Math.cos(_),j,1.59+(.069+U)*Math.sin(_))};for(let F=0;F<16;F++){for(const U of[1.598,1.618]){const j=U===1.618?F:F+1,_=2*F+1-j;e.ironG.quad(D(j,.008,U),D(_,.008,U),D(_,-.008,U),D(j,-.008,U))}for(const U of[-.008,.008]){const j=U<0?F:F+1,_=2*F+1-j;e.ironG.quad(D(j,U,1.618),D(_,U,1.618),D(_,U,1.598),D(j,U,1.598))}}}s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function nc(e,o){const t=new We,a=(n,f,u,l,i,h)=>{const[c,v]=Y(o,Uo+n,(u+l)/2);t.obox(c,v,o.ax,o.az,f,l-u,i,h)};t.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){t.seed=0;for(const f of[n-.194,n+.194])a(f,.044,1.853,1.904,1.403,2.43);for(const f of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,f,f+.052);const u=Uo+n;f>1.404&&d0(t,o,f,u-.172,u+.172,1.852,1.896)}for(let f=0;f<22;f++){t.seed=1+f+(n>0?22:0);const u=1.456+.039*f+(f>=11?.052:0),l=(h,c,v)=>{const[p,d]=Y(o,Uo+n+h*.174,1.852+c);return[p,u+v,d]},i=(h,c,v,p)=>t.quad(l(1,h,c),l(-1,h,c),l(-1,v,p),l(1,v,p));i(0,0,0,.007),i(0,.007,.003,.0115),i(.003,.0115,.048,.034),i(.048,.024,0,0)}}const s=$e({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Uo};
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
}`}),r=new Ne(t.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function rc(e,o){const{from:t,to:a}=n0.lane,s=vt(t,[a[0]-t[0],a[1]-t[1]]);nc(e,s);const r=(M,z,k)=>{const[P,g]=Y(s,M,z);return new H(P,k,g)},n=Ye(2461),f=new We,u=[],l=[],i=new H(0,1,0),h=(M,z,k,P)=>{const g=z.clone().sub(M).normalize(),A=new H(-s.cx,0,-s.cz).cross(g).normalize(),D=g.clone().cross(A),F=(_,se,re)=>{const Q=re*Math.PI/3;return _.clone().addScaledVector(A,se*Math.cos(Q)).addScaledVector(D,se*Math.sin(Q)).toArray()},U=M.clone().addScaledVector(g,-k*.55),j=z.clone().addScaledVector(g,P*.55);for(let _=0;_<6;_++)f.quad(F(U,k,_),F(U,k,_+1),F(j,P,_+1),F(j,P,_))},c=(M,z)=>{h(M,z,.007,.002);for(let k=0;k<9;k++){const P=M.clone().lerp(z,.2+.1*k),g=k*2.4+n()*.5,A=new H(Math.cos(g),n()-.53,Math.sin(g)).normalize(),D=new co().setFromUnitVectors(i,A);D.multiply(new co().setFromAxisAngle(i,n()*Math.PI));const F=.061+.047*n();u.push(new Jt().compose(P,D,new H(F,F,F))),l.push(new Ce(.066,.147,.031).multiplyScalar(.58+n()*.83))}},v=(M,z,k)=>{const P=new Is(M),g=6*(M.length-1),A=P.getPoints(g),D=new H(-s.cx,0,-s.cz),F=A.map((U,j)=>{const _=P.getTangent(j/g),se=D.clone().cross(_).normalize(),re=_.clone().cross(se),Q=bs.lerp(z,k,j/g)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},(I,N)=>{const K=N*Math.PI/5+.016*j,J=Q*(1+.09*Math.cos(3*K+.13*j));return U.clone().addScaledVector(se,J*Math.cos(K)).addScaledVector(re,J*Math.sin(K)).toArray()})});for(let U=1;U<F.length;U++){const j=F[U-1],_=F[U];for(let se=0;se<10;se++)f.quad(j[se],j[(se+1)%10],_[(se+1)%10],_[se])}return A},p=r(28.33,1.875,1.015),d=v([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),p,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),x=[v([p,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),v([d[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),v([d[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),v([d[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),v([d[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const M of x)for(let z=0;z<7;z++){const k=M[Math.round((M.length-1)*(.13+.14*z))],P=new H((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);c(k,k.clone().add(P).addScaledVector(new H(s.cx,0,s.cz),-.105))}for(let M=0;M<13;M++){const z=18.65+.1*M,k=Math.max(1.04,1.32-.341*(z-18.55)),P=r(z,k,.15),g=r(z,k,.35+n()*.09);h(P,g,.016,.011);for(let A=0;A<11;A++){const D=A*2.4+n()*.3,F=r(z+.105*Math.cos(D),k+.15*Math.sin(D),.43+n()*.21);c(P.clone().lerp(g,.35+.065*A),F)}}const b=new u0;b.setAttribute("position",new pt([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new pt([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const w=new Ca(b,o.leaves,u.length);u.forEach((M,z)=>{w.setMatrixAt(z,M),w.setColorAt(z,l[z])});const m=new Ne(f.build(),o.bark);m.name="elena-grille-cane",w.name="elena-grille-leaves";for(const M of[m,w])M.castShadow=M.receiveShadow=!0,e.add(M)}class t0{constructor(o,t,a=!0){he(this,"mats",[]);he(this,"cols",[]);this.geo=o,this.mat=t,this.cast=a}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Ca(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)t.setMatrixAt(a,this.mats[a]),t.setColorAt(a,this.cols[a]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function hs(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],a=[],s=[];for(const[f,u]of o)t.push(f,u,-Math.abs(f)*.35),a.push(f/e+.5,u),s.push(0,0,1);const r=[];for(let f=1;f<o.length-1;f++)r.push(0,f,f+1);const n=new u0;return n.setAttribute("position",new pt(t,3)),n.setAttribute("normal",new pt(s,3)),n.setAttribute("uv",new pt(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function na(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],s=[];for(const[f,u]of t)a.push(f,u,-Math.abs(f)*o-u*u*.12),s.push(f/e+.5,u);const r=[];for(let f=1;f<t.length-1;f++)r.push(0,f,f+1);const n=new u0;return n.setAttribute("position",new pt(a,3)),n.setAttribute("uv",new pt(s,2)),n.setIndex(r),n.computeVertexNormals(),n}function ra(e=3){const o=[],t=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,f=o.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const i=(l/6-.5)*1.6,h=1-Math.abs(i)*.3,c=n+i*.55;u.push([Math.cos(c)*h,Math.sin(c)*h,.25+Math.abs(i)*.1])}for(const l of u)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)a.push(f,f+l,f+l+1)}const s=new u0;return s.setAttribute("position",new pt(o,3)),s.setAttribute("uv",new pt(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function ic(e=22,o=.75){const t=[],a=[],s=[],n=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),s.push(n,n+1,n+2,n,n+2,n+3);for(let u=0;u<e;u++){const l=(u/(e-1)-.5)*Math.PI*1.25,i=Math.sin(l),h=Math.cos(l),c=o*(.94+.06*Math.cos(8.4*u)),v=t.length/3,p=x=>-x*x*(.14+.04*Math.sin(4*u))*(.6+Math.abs(l)),d=4;for(let x=0;x<=d;x++){const b=x/d,w=b*c,m=[.003,.021,.018,.014,.004][x],M=i*w,z=.55+h*w,k=p(b)+Math.abs(i)*.05*b;t.push(M-h*m,z+i*m,k,M,z,k+m*.52,M+h*m,z-i*m,k-m*.15),a.push(0,b,.5,b,1,b)}for(let x=0;x<d;x++)for(let b=0;b<2;b++){const w=v+x*3+b;s.push(w,w+1,w+4,w,w+4,w+3)}}const f=new u0;return f.setAttribute("position",new pt(t,3)),f.setAttribute("uv",new pt(a,2)),f.setIndex(s),f.computeVertexNormals(),f}function cc(e=2.6,o=34){const t=[],a=[],s=[],r=l=>new H(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),n=l=>r(Math.min(1,l+.01)).sub(r(Math.max(0,l-.01))).normalize();{const i=t.length/3;for(let h=0;h<=14;h++){const c=h/14,v=r(c),p=.035*(1-c*.8);t.push(v.x-p,v.y+.01,v.z,v.x+p,v.y+.01,v.z),a.push(.45,c,.55,c)}for(let h=0;h<14;h++){const c=i+h*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const f=new H(0,1,0);for(let l=0;l<o;l++){const i=.1+l/o*.88,h=r(i),c=n(i);for(const v of[-1,1]){const p=(.7*Math.sin(Math.min(1,i*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(v>0?3:0))%5)/5),d=new H(v*.78,.3-i*.35,0).addScaledVector(c,.5).normalize(),x=t.length/3,b=3;for(let w=0;w<=b;w++){const m=w/b,M=h.clone().addScaledVector(d,p*m).addScaledVector(f,-.22*p*m*m),z=.042*(1-m*.75);t.push(M.x-c.x*z,M.y-c.y*z,M.z-c.z*z,M.x+c.x*z,M.y+c.y*z+.004,M.z+c.z*z),a.push(0,m,1,m)}for(let w=0;w<b;w++){const m=x+w*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const u=new u0;return u.setAttribute("position",new pt(t,3)),u.setAttribute("uv",new pt(a,2)),u.setIndex(s),u.computeVertexNormals(),u}const ka=new Jt,Ds=new co,mn=new R1,gn=new H,Ts=new H;function st(e,o,t,a,s,r,n,f,u){mn.set(s,r,n,"YXZ"),Ds.setFromEuler(mn),gn.set(o,t,a),Ts.set(f,f,f),ka.compose(gn,Ds,Ts),e.add(ka,u)}function Dt(e,o=0){return o===1?new Ce(E(e,.04,.075),E(e,.12,.2),E(e,.03,.055)):o===2?new Ce(E(e,.09,.15),E(e,.18,.27),E(e,.045,.08)):new Ce(E(e,.05,.11),E(e,.15,.27),E(e,.03,.065))}function O0(e){return new Ce(E(e,.55,.78),E(e,.015,.05),E(e,.2,.36))}function lc(e,o,t,a,s=[]){const r=new e0;r.name="foliage";const n=Ye(20261212),f=new t0(hs(),e.leaves),u=new t0(hs(.55),e.leaves),l=new t0(hs(.7),e.leaves),i=new t0(ra(3),e.bracts),h=new t0(ra(5),e.bracts,!1),c=new t0(ic(),e.fronds),v=new t0(cc(),e.fronds),p=new t0(na(.16),e.fronds),d=new t0(na(.05,.2),e.leaves,!1),x=[],b=[],w=new t0(ra(3),e.bracts,!1),m=new t0(hs(.5),e.bark,!1),M=new t0(na(.035,.15),e.leaves,!0),z=Ye(4242),k=new We,P=[],g=[],A=[],D=[],F=[],U=[],j=Math.max(.3,t),_=(y,S,T,q,R,L,V,B,O=P)=>{const X=Math.hypot(q-y,R-S,L-T),ie=new Kt(B,V,X,7,1,!0);ie.translate(0,X/2,0);const ye=new H(q-y,R-S,L-T).normalize();ie.applyQuaternion(new co().setFromUnitVectors(new H(0,1,0),ye)),ie.translate(y,S,T),O.push(ie)},se=(y,S)=>.055*Math.sin(18*y.x+13*y.y+22*y.z+S),re=(y,S,T,q,R)=>{const L=new xs(q,q>.3?2:1),V=L.getAttribute("position");for(let B=0;B<V.count;B++){const O=new H().fromBufferAttribute(V,B),X=1+se(O,y);V.setXYZ(B,O.x*X,O.y*X*R,O.z*X)}L.translate(y,S,T),x.push(L)},Q=(y,S,T,q,R,L,V=f,B=.09,O,X=n)=>{re(y,S,T,q*.94,.85);const ie=Math.round(R*j);for(let ye=0;ye<ie;ye++){const me=X()*2-1,ne=X()*Math.PI*2,xe=q*(.79+.14*Math.cbrt(X())),Ae=Math.sqrt(1-me*me)*Math.cos(ne),Pe=Math.sqrt(1-me*me)*Math.sin(ne),qe=y+Ae*xe,Le=S+me*xe*.85,Ve=T+Pe*xe;if(!(Le<.02))if(O&&X()<O.frac)st(O.sc,qe,Le,Ve,X()*6,X()*6,X()*6,O.size*E(X,.7,1.3),O.col());else{const He=Math.atan2(Ae,Pe);st(V,qe,Le,Ve,Math.acos(Math.max(-1,Math.min(1,me)))+E(X,-.5,.5),He+E(X,-.6,.6),E(X,-.6,.6),B*E(X,.75,1.25),Dt(X,L))}}};for(const y of s){const S=y.hall?ys([f.mats,f.cols,x]):void 0;Q(y.x,y.y,y.z,y.r,Math.round(y.n*1.6),1,f,.092,y.flower==="red"?{col:()=>new Ce(.72,E(n,.01,.05),.03),frac:.14,sc:h,size:.032}:void 0),S==null||S()}const I=Ye(2520),N=(y,S,T,q,R,L,V,B)=>{const O=Me+(q+T)/2,[X,ie]=Y(Se,y,S),ye=Me+T+.04;_(X,Me+(y===8.25?.43:.28),ie,X,ye,ie,.029,.019);for(const qe of[-1,1]){const[Le,Ve]=Y(Se,y+R*qe*.45,S+L*qe*.4);_(X,ye,ie,Le,O,Ve,.017,.007)}const me=new xs(1,4),ne=me.getAttribute("position"),xe=qe=>Math.sign(qe)*Math.pow(Math.abs(qe),y===8.25?.72:.51);for(let qe=0;qe<ne.count;qe++){const Le=ne.getX(qe),Ve=ne.getY(qe),He=ne.getZ(qe),tt=Math.sin(Le*7+Ve*6+He*5+y*S),Ze=y===8.25?1+.095*tt+.075*Math.cos(10*He-5*Le+S)+.08*Ve:1+.047*tt,[it,yt]=Y(Se,y+xe(Le)*R*Ze,S+V*Ve+xe(He)*L*Ze*(.94+.1*Ve));ne.setXYZ(qe,it,O+(xe(Ve)*Ze+V*He*2)*(q-T)/2,yt)}me.computeVertexNormals(),x.push(me);const Ae=new H,Pe=new H;for(let qe=0;qe<B*j;qe++){const Le=Math.floor(I()*ne.count/3)*3;Ae.fromBufferAttribute(ne,Le).lerp(Pe.fromBufferAttribute(ne,Le+1),I()),Ae.lerp(Pe.fromBufferAttribute(ne,Le+2),I()**2);const Ve=Math.atan2(Ae.x-X,Ae.z-ie)+E(I,-.85,.85),He=Math.PI/2-(Ae.y-O)*1.8+E(I,-.7,.7),tt=bs.smoothstep((Ae.y-O)/(q-T),.11,.46),Ze=Dt(I,1).multiplyScalar(E(I,.55,1.22)+(Ae.y-O)*.45);y===8.25&&Ze.multiplyScalar(.57+.23*tt),Ze.multiply(new Ce(.71+1.85*tt,.77+1.21*tt,.78+.24*tt)),st(f,Ae.x,Ae.y,Ae.z,He,Ve,I()*6.28,E(I,.055,qe%9===0?.19:.12),Ze)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500);const K=Ye(2202),[J,ke]=Y(Se,9.66,-.94),De=Me+1.99,[Re,Qe]=Y(Se,9.636,-.93);_(Re,Me+.28,Qe,J,De,ke,.055,.034);const lt=new Tn(1,1,1,9),ft=lt.getAttribute("position");for(let y=0;y<ft.count;y++){const S=Math.floor(y/2)/9;ft.setXYZ(y,ft.getX(y)*.043*(1-S**3),.26*S-1.06*S*S,.45*(1-(1-S)**2))}lt.computeVertexNormals();const ot=new t0(lt,e.fronds),Je=Ye(2519);for(let y=0;y<86;y++){const S=y%5===0,T=S?E(Je,-1.65,-1.16):E(Je,-.41,.18),q=y*2.4,R=E(Je,-.42,.42),L=S?E(Je,.39,.69):E(Je,.7,1.14),B=-(Se.cx*Math.sin(q)+Se.cz*Math.cos(q))*(.45*Math.cos(T)-.8*Math.sin(T)),O=(wt.hw-.97)/Math.max(.01,B);st(ot,J,De,ke,T,q,R,Math.min(L,O),Dt(Je,2).multiplyScalar(E(Je,.32,1.02)))}for(let y=0;y<290;y++)K();for(const y of[-1,1]){const[S,T]=Y(Se,y<0?11.15:11.55,y*.94),q=Me+2.44;_(S,Me+.25,T,S,q,T,.046,.025);for(let R=0;R<8;R++){const L=R===0,V=E(K,10,12.8),B=y*E(K,.23,1),O=E(K,3.24,3.61),[X,ie]=L?Y(Se,y<0?10.48:11.06,y<0?-.17:.09):Y(Se,V,B),ye=L?y<0?3.5:3.38:O;_(S,q,T,X,ye,ie,.021,.006),Q(X,ye,ie,E(K,.24,.43),240,2,f,.12,{col:()=>O0(K),frac:.027,sc:i,size:.054},K)}}const pe=Ye(2521);for(const y of[-1,1]){const[S,T]=Y(Se,y<0?11.15:11.55,y*.94),[q,R]=Y(Se,y<0?10.35:10.83,y*.17),L=Me+2.75;_(S,Me+2.44,T,q,L,R,.018,.009);for(let V=0;V<7;V++){const B=.22+.13*V,O=[S+(q-S)*B,L-.31*(1-B),T+(R-T)*B],X=y<0?10.5:11,[ie,ye]=Y(Se,X+E(pe,-.32,.32),y*(.64-.79*B+E(pe,-.14,.14))),me=E(pe,2.82,3.13);_(...O,ie,me,ye,.008,.002);for(let ne=0;ne<56*j;ne++){const xe=E(pe,.18,1);st(f,O[0]+xe*(ie-O[0]),O[1]+xe*(me-O[1]),O[2]+xe*(ye-O[2]),E(pe,.3,2.95),ne*2.4,pe()*6.28,E(pe,.068,.145),Dt(pe,2).multiplyScalar(E(pe,.7,1.65)))}}}for(const y of[-1,1]){const S=Tt.a0+(y<0?1.7:1.1),[T,q]=Y(Se,S,y*(Tt.path+.14)),R=Me+.49;_(T,Me,q,T,R,q,.032,.019);for(let L=0;L<5;L++){const[V,B]=Y(Se,S+E(K,-.35,.35),y*E(K,.5,1.02)),O=R+E(K,.08,y<0?.86:.49);_(T,R,q,V,O,B,.014,.005),Q(V,O,B,E(K,.18,.32),118,2,f,.115,void 0,K)}}const ze=Ye(3164),{from:Fe,to:ut}=n0.lane,je=vt(ut,[ut[0]-Fe[0],ut[1]-Fe[1]]),At=[[1.98,1.53,.57,.45],[2.43,1.56,1.07,.53],[2.85,1.48,.6,.48],[3.47,1.57,.98,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]];for(const[y,[S,T,q,R]]of At.entries()){const[L,V]=Y(je,-S,T),B=q+E(ze,-.04,.04);if(_(L,0,V,L,B,V,.078,.055),y===1||y===3){const O=new I1(.055,7,-Math.PI/2);P.push(O.rotateX(-Math.PI/2).translate(L,B,V))}for(let O=0;O<19;O++){const X=(O<6?.15:.66)+ze()*.61,ie=R*E(ze,.64,1.04);st(c,L,B,V,-X,2.4*O+y,.19*Math.sin(3*y+O),ie,Dt(ze,2))}}for(const y of[-1,1])for(const S of[1.3,2.2,4.7,5.6,6.5,7.4]){const[T,q]=Y(zt,S,y*.97);for(const R of[-.23,0,.23])for(let L=0;L<32;L++)st(p,T+R*zt.ax,.313,q+R*zt.az,-E(ze,.18,1.35),2.4*L,0,E(ze,.25,.49),Dt(ze,2).multiplyScalar(L%4?1:2.4))}const Et=Oa.trees[0],[qt,at]=Et.point;_(qt,0,at,qt,1.55,at,.068,.044),Q(qt,1.65,at,.65,820,1,f,.08),F.push({x:qt,z:at,r:.14});const Be=(y=!1)=>ys([...[f,u,l,i,h,c,v,p,d,w,m,M].flatMap(S=>[S.mats,S.cols]),...y?[]:[F,U],x,b,P,A,D,k.idx]),Ct=o.beds;for(let y=0;y<Ct.length;y++){const S=Ct[y];if(S.width<.3)continue;const[T,q]=Xe(s0,S.x,S.z),R=T>.7&&T<2.2&&q<0&&q>-1.55,[L,V]=Xe(Se,S.x,S.z),O=S.lane==="elena-north"&&Math.abs(L+2.86)<.12&&Math.abs(V)<2.42?Be(!0):S.lane==="cervantes"&&(R||fa(S.x,S.z))?Be():void 0,X=Ct[y-1];X&&X.lane===S.lane&&Math.hypot(X.x-S.x,X.z-S.z)<.9;const ie=Math.floor(S.s/6.5)+(S.nx>0?100:0),ye=Ye(ie*7919+S.lane.length*31)(),me=S.width;{const ne=Math.min(.42,me*.55),xe=[new Ce(.85,.8,.72),new Ce(.75,.22,.42),new Ce(.45,.3,.75),new Ce(.9,.55,.08)][Math.floor(Ye(ie*31+7)()*4)];me>.8&&y%3===1&&Q(S.x,.45,S.z,Math.min(.5,me*.4),180,0,f,.08),Q(S.x,.18,S.z,ne,150,0,f,.07,{col:()=>xe.clone().multiplyScalar(E(n,.8,1.1)),frac:.16,sc:h,size:.026})}{const ne=S.lane==="garden"?Me:0,xe=-S.nz,Ae=S.nx;if(y%2===0&&me>.35){const qe=new vs(1,12,6,0,Math.PI*2,0,Math.PI/2);qe.scale(Math.min(.6,me*.6),.2+.06*z(),.45),qe.rotateY(Math.atan2(S.nx,S.nz)),qe.translate(S.x,ne+.08,S.z),b.push(qe);const Le=Ye(y*977+ie)();if(Le<.5){const Ve=Math.min(.62,me*.5)*E(z,.85,1.15);if(Q(S.x,ne+.14+Ve*.75,S.z,Ve,560,0,f,.095,z()<.35?{col:()=>new Ce(.9,.86,.8),frac:.06,sc:h,size:.02}:void 0,z),S.lane==="elena-north"&&S.nx<0&&Math.abs(S.s-29.25)<.1){const He=Ye(2461),tt=new H(0,1,0);for(let Ze=0;Ze<Math.round(560*Math.sqrt(j));Ze++){const it=E(He,-.63,1),yt=He()*Math.PI*2,It=Math.sqrt(1-it*it),Rt=new H(It*Math.cos(yt),it,It*Math.sin(yt)),Vt=Rt.clone().multiplyScalar(.94*Ve);Vt.multiplyScalar(.94+se(Vt,S.x));const fo=new H(S.x+Vt.x,ne+.14+Ve*.75+.85*Vt.y,S.z+Vt.z);for(let k0=0;k0<4;k0++){const G0=yt+2.4*k0,Co=Rt.clone().add(new H(.71*Math.cos(G0),E(He,-.28,.68),.71*Math.sin(G0))).normalize();Ds.setFromUnitVectors(tt,Co).multiply(new co().setFromAxisAngle(tt,He()*Math.PI)),Ts.setScalar(E(He,.082,.132)),u.add(ka.compose(fo,Ds,Ts),Dt(He,1).multiplyScalar(E(He,.72,1.62)))}}}}else if(Le<.72){const Ve=Le>.56,He=Math.round(120*j);for(let tt=0;tt<He;tt++){const Ze=z()*Math.PI*2,it=Math.sqrt(z())*Math.min(.32,me*.4),yt=S.x+Math.cos(Ze)*it,It=S.z+Math.sin(Ze)*it,Rt=E(z,.5,.9)*(1-it*.8),Vt=new Ce(E(z,.12,.2),E(z,.2,.28),E(z,.12,.18));st(M,yt,ne+.1,It,E(z,-.35,.35)+(it>.2?.2:0),z()*6.3,E(z,-.3,.3),Rt,Vt),Ve&&z()<.45&&st(h,yt+E(z,-.03,.03),ne+.1+Rt*.95,It+E(z,-.03,.03),z()*6,z()*6,z()*6,.022,new Ce(E(z,.32,.42),E(z,.2,.26),E(z,.62,.78)))}}else{for(let He=0;He<16;He++){const tt=He/16*Math.PI*2+z()*.3,Ze=He<5?E(z,.15,.4):E(z,.6,1.15),it=new Ce(E(z,.17,.22),E(z,.26,.32),E(z,.22,.27));st(p,S.x,ne+.16,S.z,-Ze,tt,0,E(z,.75,1),it)}F.push({x:S.x,z:S.z,r:.3})}}const Pe=Math.round(E(z,2,6)*j);for(let qe=0;qe<Pe;qe++){const Le=me/2+.16+Math.pow(z(),2)*.4,Ve=E(z,-.35,.35),He=S.x-S.nx*Le+xe*Ve,tt=S.z-S.nz*Le+Ae*Ve;z()<.7?st(w,He,ne+.004,tt,-Math.PI/2+E(z,-.2,.2),z()*6.3,0,E(z,.025,.04),O0(z)):st(m,He,ne+.006,tt,-Math.PI/2+E(z,-.25,.25),z()*6.3,0,E(z,.05,.08),new Ce(E(z,.45,.6),E(z,.3,.4),E(z,.12,.18)))}}if(ye<.2){const ne=.75+.35*Ye(ie*13)(),xe=new $o(.62,ne,Math.min(me,.95)*.9);xe.lookAt(new H(S.nx,0,S.nz)),xe.translate(S.x,ne/2,S.z),x.push(xe);const Ae=340;for(let Pe=0;Pe<Ae*j;Pe++){const qe=n(),Le=E(n,-.3,.3),Ve=Math.min(me,.95)*.45,He=qe<.35?E(n,-Ve,Ve):(qe<.7?-1:1)*(Ve-.002),tt=S.x-S.nz*Le+S.nx*He,Ze=S.z+S.nx*Le+S.nz*He,it=qe<.35?ne-.002:E(n,.05,ne);st(u,tt,it,Ze,E(n,-1.5,1.5),n()*6.3,E(n,-1,1),.065*E(n,.8,1.2),Dt(n,1))}}else if(ye<.62){if(y%2===0){const ne=Math.min(.55,me*.55),xe=ye<.52;Q(S.x,ne*.95,S.z,ne,160,0,f,.07,xe?{col:()=>new Ce(E(n,.3,.4),E(n,.45,.55),E(n,.75,.9)),frac:.22,sc:h,size:.018}:{col:()=>new Ce(.75,E(n,.02,.06),.04),frac:.08,sc:h,size:.025})}}else if(ye<.8){if(y%2===0){const ne=Math.round(16*j);for(let xe=0;xe<ne;xe++){const Ae=n()*Math.PI*2,Pe=E(n,.3,1.1);st(l,S.x+E(n,-.2,.2),E(n,.05,.3),S.z+E(n,-.2,.2),-Pe,Ae,0,E(n,.22,.38),Dt(n,0))}}}else if(ye<.88&&y%6===0&&me>.6){for(let ne=0;ne<3;ne++){const xe=ne/3*Math.PI*2+n(),Ae=E(n,.38,.5);Q(S.x+Math.cos(xe)*.22,Ae*.95+E(n,0,.25),S.z+Math.sin(xe)*.22,Ae,200,0,f,.075,{col:()=>new Ce(.9,.86,.78),frac:.05,sc:h,size:.02})}F.push({x:S.x,z:S.z,r:.35})}else Q(S.x,.18,S.z,.3,90,0,f,.07);O==null||O()}const c0=y=>{const S=new Is(y.map(([X,ie,ye])=>{const[me,ne]=Y(Se,X,ie);return new H(me,ye,ne)})),T=S.getLength(),q=y.length*3,R=10,L=new qa(S,q,1,R),V=L.getAttribute("position"),B=L.getAttribute("normal"),O=new H;for(let X=0;X<=q;X++){const ie=X/q;S.getPointAt(ie,O);const ye=S.getUtoTmapping(ie,ie*T)*(y.length-1),me=Math.min(y.length-2,Math.floor(ye)),ne=bs.lerp(y[me][3],y[me+1][3],ye-me);for(let xe=0;xe<=R;xe++){const Ae=X*(R+1)+xe,Pe=ne*(1+.075*Math.sin(6*Math.PI*xe/R+3*ie));V.setXYZ(Ae,O.x+Pe*B.getX(Ae),O.y+Pe*B.getY(Ae),O.z+Pe*B.getZ(Ae))}}return g.push(L),S},Yt=Ye(2538);for(let y=0;y<22;y++){const S=2.45-y*.228,[T,q]=Y(Se,-2.49+.01*S,S),R=E(Yt,.275,.33);_(T,0,q,T,R,q,.022,.012,g),Q(T,R,q,.166,91,1,u,.061,void 0,Yt);const[L,V]=Y(Se,-3.18+.01*S,S);_(L,0,V,L,.145,V,.014,.007,g),Q(L,E(Yt,.135,.235),V,.17,48,1,f,.081,void 0,Yt)}const x0=Ye(22032),[ht,C]=Y(Se,-2.96,.36);for(let y=0;y<8;y++){const S=E(x0,-3.05,-2.82),T=.045+y*.084,[q,R]=Y(Se,S,T),L=E(x0,.68,.85)-.28*Math.abs(T-.38);_(ht,0,C,q,L,R,.017,.006,g);for(let V=0;V<3;V++){const B=.33+V*.23,[O,X]=Y(Se,S+E(x0,-.055,.078),T+E(x0,-.045,.045)),ie=L*B+.105;_(ht+(q-ht)*B,L*B,C+(R-C)*B,O,ie,X,.006,.002,g),Q(O,ie,X,E(x0,.112,.156),52,V===2?2:1,f,.084,void 0,Yt)}}{((q,R,L,V,B)=>{for(let O=0;O<B*j;O++){const X=z()*R,ye=(z()<.5?-1:1)*(L-.03-Math.pow(z(),3)*.4),me=q.ox+q.ax*X+q.cx*ye,ne=q.oz+q.az*X+q.cz*ye;z()<.62?st(w,me,V+.006,ne,-Math.PI/2+E(z,-.45,.45),z()*6.3,E(z,-.3,.3),E(z,.04,.065),O0(z).multiplyScalar(E(z,.85,1.25))):st(m,me,V+.012,ne,-Math.PI/2+E(z,-.6,.6),z()*6.3,E(z,-.6,.6),E(z,.07,.11),new Ce(E(z,.42,.58),E(z,.28,.38),E(z,.1,.16)))}})(bt,Lt,rt,Ue,64);const S=Ye(60613);((q,R,L,V,B,O)=>{for(let X=0;X<O;X++){const ie=E(S,R,L),me=(X%2===0?-1:1)*(V-E(S,.28,.8)),ne=Math.round(E(S,7,15));for(let xe=0;xe<ne;xe++){const Ae=Math.pow(S(),.7)*E(S,.16,.32),Pe=S()*Math.PI*2,qe=ie+Math.cos(Pe)*Ae*1.6,Le=Math.max(-V+.22,Math.min(V-.22,me+Math.sin(Pe)*Ae)),Ve=q.ox+q.ax*qe+q.cx*Le,He=q.oz+q.az*qe+q.cz*Le;if(S()<.72)st(w,Ve,B+.006+xe*4e-4,He,-Math.PI/2+E(S,-.3,.3),S()*6.3,E(S,-.25,.25),E(S,.075,.11),O0(S).multiplyScalar(E(S,1,1.3)));else{const Ze=S()<.5?new Ce(E(S,.5,.62),E(S,.33,.42),E(S,.1,.15)):new Ce(E(S,.32,.42),E(S,.2,.26),E(S,.08,.12));st(m,Ve,B+.02,He,-Math.PI/2+E(S,-.7,.7),S()*6.3,E(S,-.9,.9),E(S,.11,.16),Ze)}}}})(bt,1,Lt-.3,rt,Ue,3)}for(const y of o.climbers){const S=y.q[0]-y.p[0],T=y.q[1]-y.p[1],q=Math.hypot(S,T);if(q<1)continue;const R=S/q,L=T/q,[V,B]=w0(...y.p),O=V>29&&V<29.6&&B<-1.7&&B>-2.1,X=V>8&&V<26.1&&Math.abs(B)<2.3||O?Be():void 0,[ie,ye]=Xe(Se,...y.p),me=Math.hypot(ie+3.384,ye-2.459)<.05&&Math.abs(q-17.1)<.05&&Math.abs(y.top-1.95)<.01,ne=Math.max(1,Math.floor(q/3.2));for(let xe=0;xe<ne;xe++){if(n()>.8&&y.base===void 0)continue;const Ae=(xe+.5)*(q/ne)+(y.base===void 0?E(n,-.6,.6):0),Pe=y.base===void 0?E(n,1.4,2.6):q,qe=y.p[0]+R*(y.stemAt??Ae)+y.n[0]*.12,Le=y.p[1]+L*(y.stemAt??Ae)+y.n[1]*.12;if(a(qe,Le,.05))continue;const Ve=me&&xe===0?Be():void 0,He=0;_(qe-y.n[0]*.06,He,Le-y.n[1]*.06,qe-y.n[0]*.04,y.top*.7,Le-y.n[1]*.04,.045,.028);for(let Ze=0;Ze<2;Ze++){const it=E(n,-.5,.5);n(),_(qe-y.n[0]*.04,y.top*.45,Le-y.n[1]*.04,qe+R*it-y.n[0]*.03,y.top-E(n,.3,.6),Le+L*it-y.n[1]*.03,.018,.01)}const tt=Math.round(Pe*62*j);for(let Ze=0;Ze<tt;Ze++){const it=E(n,-.5,.5)*Pe,yt=Math.pow(n(),.7),It=y.top+.2-yt*(y.base===void 0?Math.min(2.4,y.top*.85):y.top-y.base)*(.55+.45*Math.cos(it*1.4));if(It<.25)continue;const Rt=.08+E(n,0,.3)*(1-yt*.6)+(It>y.top-.25?E(n,-.35,.05):0),Vt=E(n,.14,.26),fo=n(),k0=Math.round(E(n,14,26)),G0=O0(n);fo<.25&&G0.setRGB(E(n,.42,.55),E(n,.01,.03),E(n,.08,.14));for(let Co=0;Co<k0+14;Co++){const ja=E(n,-1,1)*Vt,c1=E(n,-1,.6)*Vt,Na=E(n,-.4,1)*Vt,Ns=y.p[0]+R*(Ae+it+ja)+y.n[0]*(Rt+Na),Jo=It+c1,Vs=y.p[1]+L*(Ae+it+ja)+y.n[1]*(Rt+Na);if(!(Jo<.15)&&!(a(Ns,Vs,-.05)&&Jo<2))if(Co<k0){const l1=G0.clone().multiplyScalar(E(n,.8,1.15));st(i,Ns,Jo,Vs,n()*6,n()*6,n()*6,E(n,.045,.07),l1)}else st(f,Ns,Jo,Vs,n()*6,n()*6,n()*6,E(n,.08,.12),Dt(n,1))}}for(const Ze of[1.2,2,2.8]){if(y.base!==void 0||Ze>y.top-.15||Ze<He+.3)continue;const it=y.p[0]+R*Ae+y.n[0]*.035,yt=y.p[1]+L*Ae+y.n[1]*.035;k.obox(it,yt,R,L,Pe+.4,.008,Ze-.004,Ze+.004)}Ve==null||Ve(),U.push({x:qe,z:Le,kind:"cicada"})}if(me){const xe=Ye(2203),Ae=Ye(22033),Pe=(qe,Le,Ve=!1)=>{const He=c0(qe.map(([tt,Ze],it)=>{const[yt,It]=Xe(Se,y.p[0]+R*tt+y.n[0]*.094,y.p[1]+L*tt+y.n[1]*.094);return[yt,It,Ze,Le*.77**it]}));for(let tt=1;tt<qe.length;tt++)if(!(qe[tt][1]<.9))for(let Ze=0;Ze<4;Ze++){const it=He.getPoint((tt-1+(Ze+.85)/4)/(qe.length-1)),yt=(Ze%2?-1:1)*E(Ae,.065,.19),It=E(Ae,.032,.125),Rt=it.clone().add(new H(R*yt+y.n[0]*It,E(Ae,-.14,.09),L*yt+y.n[1]*It));_(it.x,it.y,it.z,Rt.x,Rt.y,Rt.z,.004,.0015,g);for(let Vt=0;Vt<Math.round(17*j);Vt++){const{x:fo,y:k0,z:G0}=it.clone().lerp(Rt,xe());Ve&&Vt%5===0&&st(i,fo,k0,G0,xe()*6,xe()*6,xe()*6,.063,O0(xe)),st(f,fo,k0,G0,E(xe,.2,2.9),xe()*6.28,xe()*6.28,E(xe,.082,.153),Dt(xe,1).multiplyScalar(E(xe,.4,.95)))}}};Pe([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Pe([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Pe([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Pe([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Pe([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Pe([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Pe([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Pe([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Pe([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Pe([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Pe([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}X==null||X()}const $=(y,S,T,q,R)=>{if(a(y,S,.3))return;const L=Ye(Math.round(y*1009+S*1709)),V=Ye(Math.round(S*1777+y*379)),B=new H(y+E(L,-.14,.14),T*.49,S+E(L,-.14,.14));_(y,0,S,B.x,B.y,B.z,.16,.11);const O=R?6:5;for(let X=0;X<=O;X++){const ie=X*2*Math.PI/O+E(L,-.25,.25),ye=X===O?0:q*E(L,.36,.52),me=new H(y+Math.cos(ie)*ye,T*(X===O?.87:E(L,.65,.78)),S+Math.sin(ie)*ye);_(B.x,B.y,B.z,me.x,me.y,me.z,.084,.043);for(let ne=0;ne<6;ne++){const xe=ie+ne*2.4,Ae=q*E(L,.11,.27),Pe=me.clone().add(new H(Ae*Math.cos(xe),q*E(L,-.025,.21),Ae*Math.sin(xe)));_(me.x,me.y,me.z,Pe.x,Pe.y,Pe.z,.034,.012);const qe=q*E(L,.14,.21);re(Pe.x,Pe.y,Pe.z,qe*.82,.84);for(let Le=0;Le<18;Le++){const Ve=Le*2.4+xe,He=(Le+.5)/9-1,tt=Math.sqrt(1-He*He),Ze=new H(Math.cos(Ve)*tt,He*.84,Math.sin(Ve)*tt).multiplyScalar(qe),it=Pe.clone().addScaledVector(Ze,.53),yt=Pe.clone().add(Ze);_(Pe.x,Pe.y,Pe.z,yt.x,yt.y,yt.z,.011,.004);for(let It=0;It<Math.ceil(6+6*j);It++){const Rt=yt.clone().lerp(it,V()*.42);st(f,Rt.x,Rt.y,Rt.z,E(V,.55,2.25),Math.PI/2-Ve+E(V,-1.35,1.35),E(V,-.75,.75),E(V,.1,.18),Dt(V,ne%3===0?2:0))}}}}F.push({x:y,z:S,r:.3}),U.push({x:y,z:S,kind:"cicada"})},Z=(y,S,T)=>{const q=y+E(n,-.4,.4),R=S+E(n,-.4,.4);_(y,0,S,q,T,R,.26,.2,A),_(q,T-.6,R,q,T+.15,R,.3,.34,A);const L=26;for(let V=0;V<L;V++){const B=V%3===0,O=B?E(n,.35,.75):E(n,-.45,.1),X=V*2.399+n()*.25;st(v,q,T+(B?.12:0),R,O,X,E(n,-.15,.15),(B?.75:1)*E(n,.9,1.15),Dt(n,2))}F.push({x:y,z:S,r:.35})},ee=(y,S,T)=>{_(y,0,S,y,T*.3,S,.12,.1);const q=new Kt(.06,.5,T-.7,10,6),R=q.getAttribute("position");for(let V=0;V<R.count;V++){const B=R.getY(V)/(T-.7)+.5,O=Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*.5+.04,X=Math.atan2(R.getZ(V),R.getX(V)),ie=O*(.9+.15*Math.sin(X*5+B*9));R.setXYZ(V,Math.cos(X)*ie,R.getY(V),Math.sin(X)*ie)}q.computeVertexNormals(),q.translate(y,.7+(T-.7)/2,S),x.push(q);const L=Math.round(1700*j);for(let V=0;V<L;V++){const B=n(),O=.6+B*(T-.6),X=.55*Math.sin(Math.min(1,(1-B)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,ie=n()*Math.PI*2;st(u,y+Math.cos(ie)*X,O,S+Math.sin(ie)*X,E(n,-1.2,0),ie+Math.PI/2,E(n,-.5,.5),E(n,.13,.18),Dt(n,1))}},[ce,te]=Y(Se,-2.93,-.24);if(!a(ce,te,.3)){const y=Ye(22031);c0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),c0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const S=Ye(22034);for(const T of[-1,1]){const q=T<0?-.88:.36,R=T<0?2.24:2.56;for(let L=0;L<5;L++){const V=E(y,-3.05,-2.42),B=T*(.32+L*.29),O=E(y,2.71,3.16),X=c0([[-2.86,q,R,.033],[(V-2.86)/2,q*.45+B*.55,R+(O-R)*.37,.021],[V,B,O,.008]]),[ie,ye]=Y(Se,V,B);Q(ie,O,ye,E(y,.26,.41),162,1,f,.155,void 0,S);const me=X.getPoint(.64),[ne,xe]=Y(Se,V+.115,B+T*.09),Ae=Math.max(2.45,O-.28);_(me.x,me.y,me.z,ne,Ae,xe,.014,.003,g),Q(ne,Ae,xe,E(y,.124,.195),59,1,f,.14,void 0,S)}}}$(-149.3,37,4.6,2.6,!0),$(-147.2,42.8,4.2,2.4,!0),$(-168.46,11.7,6,3.4,!1),$(-163,15.9,5.2,3,!1),$(-175.35,7,4.4,3,!0),$(-157.2,61.8,4,2.2,!0),$(-139,47,5,3,!1),$(-166.5,79.7,4.2,2.4,!0);const ae=Be();Z(-188.4,75.6,9),ae();for(const[y,S,T]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Z(y,S,T);for(const[y,S,T]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])ee(y,S,T);const fe=(y,S,T)=>{for(let R=0;R<34;R++){const L=R/34,V=.15+L*1.15,B=new Ce(E(n,.1,.14),E(n,.2,.25),E(n,.15,.19));st(p,y,.04,S,-V,R*2.399+n()*.2,0,T*(1.05-L*.45)*E(n,.9,1.1),B)}F.push({x:y,z:S,r:.35*T+.2})},ue=(y,S,T=1)=>{for(let q=0;q<12;q++){const R=n()*6.3,L=E(n,.1,.6);_(y,0,S,y+Math.sin(R)*Math.sin(L)*.5*T,Math.cos(L)*.5*T,S+Math.cos(R)*Math.sin(L)*.5*T,.012*T,.01*T),st(p,y+Math.sin(R)*Math.sin(L)*.5*T,Math.cos(L)*.5*T,S+Math.cos(R)*Math.sin(L)*.5*T,-L-.2,R,E(n,-.3,.3),E(n,.5,.75)*T,Dt(n,0))}for(let q=0;q<4;q++){const R=y+E(n,-.25,.25),L=E(n,.85,1.1)*T,V=S+E(n,-.25,.25);_(y,0,S,R,L,V,.009*T,.005*T),st(h,R,L,V,0,n()*6,1.4,.06,new Ce(.8,.28,.03))}F.push({x:y,z:S,r:.4})};Z(-169.9,11.6,5.4),Z(-169.7,28.4,4.3),ue(-178.87,26.5,2.4),ue(-178.15,26.19,2.1),ue(-172.2,28.4),fe(-178,28.1,.75),fe(-183.1,12.5,.9),fe(-169.4,12.2,.7);const le=(y,S,T,q,R,L,V=0)=>{const B=Math.hypot(T-y,q-S),O=(T-y)/B,X=(q-S)/B,ie=new $o(B-V,R-.08,L-.1);ie.rotateY(-Math.atan2(X,O)),ie.translate((y+T-V*O)/2,(R-.08)/2,(S+q-V*X)/2),x.push(ie);const ye=Math.round(B*L*260*j);for(let me=0;me<ye;me++){const ne=E(n,0,B-V),xe=n();let Ae=E(n,-.5,.5)*L,Pe=E(n,.05,R);xe<.4?Pe=R+E(n,-.04,.02):Ae=(xe<.7?-.5:.5)*L+E(n,-.03,.03),st(u,y+O*ne-X*Ae,Pe,S+X*ne+O*Ae,E(n,-1.5,1.5),n()*6.3,E(n,-1,1),.07*E(n,.8,1.2),Dt(n,1))}for(let me=.3;me<B-V;me+=.6)F.push({x:y+O*me,z:S+X*me,r:L*.5+.05})};for(const[y,S,T]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){le(...Y(St,y,1.23),...Y(St,S,1.23),T,.59);for(let q=y+.28;q<S;q+=.47){const[R,L]=Y(St,q,1.11);Q(R,T-.1,L,.24,95,0,f,.072,{col:()=>new Ce(.36,.45,.84),frac:.24,sc:h,size:.043})}}for(const y of[-1,1]){const S=Y(zt,-.3,y*1.6),T=Y(zt,-3.7,y*1.6);le(...S,...T,y>0?1.1:.74,.68)}le(_e.x0+.6,_e.z1-.55,_e.x1-2.2,_e.z1-.55,.85,.7),le(_e.x0+.5,_e.z0+.8,_e.x0+.5,_e.z1-2.6,.95,.7),le(_e.x0+1.2,_e.z0+.5,_e.x1-3,_e.z0+.5,.8,.6);{const y=Math.round(9e3*j);for(let S=0;S<y;S++){const T=E(n,_e.x0+.9,_e.x1-.3),q=E(n,_e.z0+.9,_e.z1-1);if(va(T,q))continue;const R=new Ce(E(n,.05,.1),E(n,.12,.2),E(n,.025,.045));st(d,T,0,q,E(n,-.35,.35),n()*6.3,E(n,-.3,.3),E(n,.06,.11),R)}}for(const y of Oa.trees.slice(1)){const[S,T]=y.point;_(S,0,T,S,y.trunk+.54,T,.065,.04),Q(S,y.trunk+y.crownHeight/2,T,y.crown/2,960,1,f,.076),F.push({x:S,z:T,r:.15})}for(const y of I0.cypresses)ee(y.at[0],y.at[1],y.height);for(const y of Oo.planters){const S=(y.o[0]+y.o[1])/2;le(...Y(s0,y.s[0],S),...Y(s0,y.s[1],S),y.planting.height,.34);for(let T=y.s[0]+.2;T<y.s[1];T+=.37){const[q,R]=Y(s0,T,S);Q(q,E(ze,1.14,1.38),R,.245,126,0,f,.068,{col:()=>new Ce(.85,.15,.025),frac:.12,sc:h,size:.044})}}for(const y of As){const[S,T,q,R]=y;for(let L=0;L<3800*j;L++){const V=n(),B=n(),O=X=>(1-B)*(S[X]+(T[X]-S[X])*V)+B*(R[X]+(q[X]-R[X])*V);st(d,O(0),.098,O(1),E(n,-.38,.38),n()*6.28,0,E(n,.035,.076),Dt(n,2))}}for(const y of[-1,1]){const[S,T]=Y(gt,-1.55,y*1.34);for(let L=0;L<24;L++)st(l,S,Ue+.08,T,-E(ze,.14,.83),L*2.4,0,E(ze,.65,1.42),Dt(ze,0));const[q,R]=Y(gt,Ot-1.65,y*.83);k.obox(q,R,1,0,.013,.013,2.82,3.46),Q(q,2.78,R,.36,325,1,f,.075);for(let L=0;L<6;L++){const V=L*2.39;for(let B=0;B<11;B++)st(f,q+Math.cos(V)*.22,2.73-B*.05,R+Math.sin(V)*.22,2.1,V+B,0,.135,Dt(ze,0))}}Z(-122.57,81.95,7.1),$(-138.07,82.45,4.3,2.2,!0),$(-142.07,86.45,5.7,3.4,!1),$(-139.07,98.45,5.5,2.6,!1);for(const[y,S]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])ue(y,S,2.6);le(-138.64,90.42,-134.84,98.71,1.44,.8);for(let y=0;y<32;y++){const S=y/32,T=-138.39+S*3.68,q=90.36+S*8.22;Q(T,E(ze,1.27,1.48),q,E(ze,.21,.32),90,1,f,.085,{col:()=>new Ce(.71,.024,.04),frac:.085,sc:h,size:.057})}le(-134.96,98.59,-136.61,99.59,1.42,.66);for(let y=0;y<9;y++)Q(-134.95-y*.2,1.37,98.66+y*.12,.235,80,1,f,.08,{col:()=>new Ce(.71,.024,.04),frac:.09,sc:h,size:.055});le(-135.95,83.3,-125,82.1,1.15,.65),le(-124.9,82.1,-118.3,83.5,1.14,.69),le(-118.2,86.22,-117.1,93.57,1.04,.85),le(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[y,S]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])ue(y,S,2.38);$(-112.4,84.9,5.7,3.3,!1),Z(-111.8,89.3,8.7),ee(-115.2,86.8,5.4);const ve=Ye(23612202);for(const y of[-1,1]){const S=(V,B,O)=>{const[X,ie]=Y(Se,Tt.a0+V,y*B);return[X,Me+O,ie]},T=S(.58,1.18,0),q=S(.26,1.09,1.19),R=S(.205,.99,2.28);_(...T,...q,.031,.019),_(...q,...R,.019,.013);const L=y>0?6:3;for(let V=0;V<L;V++){const B=.24+.77*V/(L-1),O=y>0&&(V===2||V===4||V===5),X=S(.095,B+.08,2.47+ve()*.055),ie=S(-.21,B,O?2.74+ve()*.26:2.45+ve()*.12);_(...R,...X,.01,.007),_(...X,...ie,.007,.004);const ye=S(-.25,B-.08,ie[1]-Me-.16);_(...ie,...ye,.004,.002);for(const[me,ne]of[[X,ie],[ie,ye]])for(let xe=0;xe<29*j;xe++){const Ae=ve(),Pe=me[0]+Ae*(ne[0]-me[0]),qe=me[1]+Ae*(ne[1]-me[1]),Le=me[2]+Ae*(ne[2]-me[2]);st(f,Pe,qe,Le,ve()*3,xe*2.4,ve()*6,E(ve,.064,.125),Dt(ve,1).multiplyScalar(E(ve,.78,1.68))),O&&xe%4===0&&st(i,Pe,qe,Le,ve()*6,ve()*6,ve()*6,.078,O0(ve))}}}const G=Ye(2361),W=(y,S,T=.065)=>{const[q,R]=Y(Se,Tt.a1-T,y);return[q,Me+S,R]},de=W(-.74,.65),ge=W(-.49,1.06);_(...W(-1.09,0,.2),...de,.026,.018),_(...de,...ge,.018,.012);for(const y of[-.96,-.69,-.38,-.16,.31,.72,.94]){const S=W(y*.78-.13,E(G,1.43,1.89)),T=W(y,E(G,1.94,2.24),.1);_(...ge,...S,.008,.005),_(...S,...T,.005,.002);for(let q=0;q<42*j;q++){const R=G(),L=S[0]+R*(T[0]-S[0]),V=S[1]+R*(T[1]-S[1]),B=S[2]+R*(T[2]-S[2]);st(f,L,V,B,G()*3,q*2.4,G()*6,E(G,.055,.098),Dt(G,1))}}const oe=[f.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),i.build("bougainvillea"),h.build("flowers"),c.build("fan-palms"),v.build("feather-palms"),p.build("blades"),d.build("lawn-tufts"),w.build("fallen-petals"),m.build("dry-leaves"),M.build("herbs"),ot.build("elena-straps")];if(k.vertexCount){const y=new Ne(k.build(),e.ironBlack);y.castShadow=!0,y.receiveShadow=!0,r.add(y)}for(const y of oe)y&&r.add(y);const we=(y,S,T)=>{if(!y.length)return;const q=io(y),R=new Ne(q,S);R.castShadow=!0,R.receiveShadow=!0,R.name=T,r.add(R)};return we(P,e.bark,"trunks"),g.length&&we(g,ya(new Ce(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),we(A,e.palmBark,"palm-trunks"),we(D,e.foliageCore,"hedge-cores"),we(x,e.foliageCore,"foliage-cores"),we(b,e.soilMound,"soil-mounds"),{group:r,obstacles:F,emitters:U}}function io(e){const o=[],t=[],a=[],s=[];for(const n of e){const f=(n.index,n),u=o.length/3,l=f.getAttribute("position"),i=f.getAttribute("normal"),h=f.getAttribute("uv");for(let c=0;c<l.count;c++)o.push(l.getX(c),l.getY(c),l.getZ(c)),i?t.push(i.getX(c),i.getY(c),i.getZ(c)):t.push(0,1,0),h?a.push(h.getX(c),h.getY(c)):a.push(0,0);if(f.index)for(let c=0;c<f.index.count;c++)s.push(f.index.getX(c)+u);else for(let c=0;c<l.count;c++)s.push(u+c);n.dispose()}const r=new u0;return r.setAttribute("position",new pt(o,3)),r.setAttribute("normal",new pt(t,3)),r.setAttribute("uv",new pt(a,2)),r.setIndex(o.length/3>65535?new An(s,1):new Dn(s,1)),r.computeBoundingSphere(),r}let a0=[],xo=[];function $0(e,o,t,a,s=28){const r=new En(e.map(([n,f])=>new kt(n,f)),s);return r.translate(o,t,a),r}function za(e,o,t=0){for(const a of f0)if(H0(a,e,o).d<=a.hw+t)return!0;for(const a of Wt)if($t(a,e,o,t))return!0;return e>_e.x0-t&&e<_e.x1+t&&o>_e.z0-t&&o<_e.z1+t}function hc(){const e=[];for(const t of f0)for(const a of li(t,t.front))e.push([Ut(a)]);e.push([Ut(mt(Se,-2.6,Bt+.01,-Te-.3,Te+.3))]);for(const{side:t,bays:a}of Eo)for(const s of a)e.push([Ut(mt(Se,s-lo/2-.04,s+lo/2+.04,t*(Te+.25),t*(Te+Xo+.12)))]);e.push([Ut(mt(Se,wt.a0,wt.a1,-wt.hw,wt.hw))]),e.push([Ut(mt(Se,Tt.a0-.01,Tt.a1+.3,-1.7-.32,Tt.hw+.32))]),e.push([Ut(mt(bt,-1,Lt+1.05,-rt-.3,rt+.3))]),e.push([Ut([[_e.x0,_e.z0],[_e.x1,_e.z0],[_e.x1,_e.z1],[_e.x0,_e.z1]])]);for(const t of As)e.push([Ut(t)]);e.push([Ut(Ln)]),e.push([Ut(mt(Qo,-.4,4.55,-.6,.6))]),e.push([Ut(mt(gt,-1.2,Ot+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([Ut(o)]),e}function Ut(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],a=o[o.length-1];return(t[0]!==a[0]||t[1]!==a[1])&&o.push([t[0],t[1]]),o}function wn(e,o,t){for(const a of e){if(!A0(o,t,a[0]))continue;let s=!1;for(let r=1;r<a.length;r++)A0(o,t,a[r])&&(s=!0);if(!s)return!0}return!1}function ho(e){return(o,t,a,s,r,n,f)=>{const u=(t+a)/2,l=(s+r)/2,i=e.p[0]+e.d[0]*u+e.n[0]*l,h=e.p[1]+e.d[1]*u+e.n[1]*l;o.obox(i,h,e.d[0],e.d[1],Math.abs(a-t),Math.abs(r-s),n,f)}}function fc(e,o,t,a,s,r){const n=(v,p)=>[o.p[0]+o.d[0]*v+o.n[0]*p,o.p[1]+o.d[1]*v+o.n[1]*p],f=n(t,.02),u=n(a,.02),l=n(a,r),i=n(t,r),h=s-r*.38;e.awning.quad([f[0],s,f[1]],[i[0],h,i[1]],[l[0],h,l[1]],[u[0],s,u[1]]),e.awning.quad([i[0],h,i[1]],[i[0],h-.2,i[1]],[l[0],h-.2,l[1]],[l[0],h,l[1]]);const c=ho(o);for(const v of[t+.05,a-.05])c(e.ironB,v-.01,v+.01,0,r,h-.02,h)}function uc(e,o,t,a,s){const r=ho(o),n=s/2;E0(e,r,t,.85,a+.1,a+2.15),r(e.timberDark,t-n,t+n,0,.95,a-.12,a);for(const p of[t-n+.1,t,t+n-.1])r(e.timberDark,p-.05,p+.05,0,.85,a-.3,a-.12);r(e.timber,t-n,t+n,.88,.95,a+.95,a+1);for(let p=t-n+.04;p<=t+n-.03;p+=.12)r(e.ironB,p-.009,p+.009,.9,.92,a,a+.95);for(const p of[-1,1]){r(e.timber,t+p*n-.035,t+p*n+.035,0,.95,a+.95,a+1);for(let d=.08;d<.9;d+=.12)r(e.ironB,t+p*n-.009,t+p*n+.009,d-.009,d+.009,a,a+.95)}const f=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=a+2.55,l=f(t-n-.15,0),i=f(t+n+.15,0),h=f(t+n+.15,1.15),c=f(t-n-.15,1.15),v=Math.hypot(1.15,.42);e.roof.quadUV([c[0],u-.42,c[1]],[h[0],u-.42,h[1]],[i[0],u,i[1]],[l[0],u,l[1]],[0,0],[s+.3,0],[s+.3,v],[0,v]),e.soffit.quad([l[0],u-.05,l[1]],[i[0],u-.05,i[1]],[h[0],u-.46,h[1]],[c[0],u-.46,c[1]]),r(e.terra,t-n-.15,t+n+.15,1.08,1.15,u-.5,u-.42);for(const p of[-1,1])r(e.timberDark,t+p*(n+.05)-.05,t+p*(n+.05)+.05,0,1.05,u-.5,u-.42),r(e.timberDark,t+p*(n+.05)-.04,t+p*(n+.05)+.04,0,.08,u-1.1,u-.42)}function dc(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new qs(e);return t.colorSpace=Ga,t.anisotropy=4,$e({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ia(e,o,t,a,s=e.pane){const r=a-.51,[n,f]=Y(o,t,0);for(const u of[-.077,.077])for(const l of[-.077,.077])Ie(e.ironB,o,t+u-.006,t+u+.006,l-.006,l+.006,r,r+.245);if(o===Se){a0.push($0([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,f));for(const[h,c]of[[.252,.132],[.28,.084],[.345,.019]])a0.push(new oo(c,.004,6,24).rotateX(Math.PI/2).translate(n,r+h,f));const u=mt(o,t-.074,t+.074,-.074,.074);for(let h=0;h<u.length;h++){const[c,v]=u[h],[p,d]=u[(h+1)%u.length];s.quad([c,r,v],[p,r,d],[p,r+.244,d],[c,r+.244,v])}e.ironB.horizontal(mt(o,t-.083,t+.083,-.083,.083),r+.244,!1);let l=mt(o,t-.09,t+.09,-.09,.09),i=r-.012;for(const[h,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const v=mt(o,t-h,t+h,-h,h);for(let p=0;p<4;++p){const d=(p+1)%4;e.ironB.quad([l[p][0],i,l[p][1]],[l[d][0],i,l[d][1]],[v[d][0],r-c,v[d][1]],[v[p][0],r-c,v[p][1]])}l=v,i=r-c}e.ironB.horizontal(l,i,!1)}else Ie(e.pane,o,t-.074,t+.074,-.074,.074,r,r+.245);Ie(e.ironB,o,t-.09,t+.09,-.09,.09,r-.012,r+.01),a0.push($0([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,f)),o===Se?a0.push($0([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,f)):a0.push($0([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,f))}function xn(e,o,t,a,s,r,n,f){const u=[o.d[0]*Math.cos(n)*f+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*f+o.n[1]*Math.sin(n)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,i=o.p[1]+o.d[1]*t+o.n[1]*.03,h=l+u[0]*(a/2),c=i+u[1]*(a/2),v=[u[0]*f,u[1]*f];e.timber.obox(h,c,v[0],v[1],a,.035,s,s+.06),e.timber.obox(h,c,v[0],v[1],a,.035,r-.06,r);for(const p of[-1,1])e.timber.obox(h+u[0]*p*(a/2-.025),c+u[1]*p*(a/2-.025),v[0],v[1],.05,.035,s,r);for(let p=s+.08;p<r-.08;p+=.055)e.timber.obox(h,c,v[0],v[1],a-.08,.026,p,p+.035)}function Zt(e,o,t,a,s,r,n,f=e.timber){o(f,t,t+.05,n,n+.035,s,r),o(f,a-.05,a,n,n+.035,s,r),o(f,t,a,n,n+.035,s,s+.06),o(f,t,a,n,n+.035,r-.06,r);for(let l=s+.08;l<r-.08;l+=.055)o(f,t+.04,a-.04,n+.005,n+.035-.004,l,l+.035)}function Es(e,o,t,a,s,r,n,f=!1){const u=a/2+.06,l=.016,i=f?-.005:.01;for(let h=t-u+.05;h<=t+u-.04;h+=.105)o(e.ironG,h-l/2,h+l/2,n-l,n,s-.02,r+.02);for(const h of[s+.05,(s+r)/2,r-.05])o(e.ironG,t-u,t+u,n-l*1.4,n+.004,h-.012,h+.012),o(e.ironG,t-u-.01,t-u+.01,i,n,h-.01,h+.01),o(e.ironG,t+u-.01,t+u+.01,i,n,h-.01,h+.01);if(f)for(const h of[t-u,t+u])o(e.ironG,h-.008,h+.008,n-l,n,s-.02,r+.02);else for(let h=s+.2;h<r-.1;h+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,n,h-.008,h+.008),o(e.ironG,t+u-.008,t+u+.008,.02,n,h-.008,h+.008);o(e.painted,t-u-.08,t+u+.08,0,n+.07,r+.03,r+.1),o(e.painted,t-u-.04,t+u+.04,0,n+.04,r+.1,r+.15),o(e.terra,t-u-.05,t+u+.05,0,n+.05,s-.1,s-.03)}let ws=[];function a1(e,o,t,a){e({obox:(r,n,f,u,l,i,h)=>ws.push([r,n,h,a])},o-.01,o+.01,0,.002,t,t+.01)}function E0(e,o,t,a,s,r){const n=a/2;a1(o,t,s-.11,n+.08);const f=.17;o(e.glass,t-n,t+n,-.02,.006,s,r),o(e.painted,t-n-.12,t-n,0,f,s-.02,r+.12),o(e.painted,t+n,t+n+.12,0,f,s-.02,r+.12),o(e.painted,t-n-.12,t+n+.12,0,f,r,r+.12),o(e.painted,t-n-.17,t+n+.17,0,f-.03,r+.12,r+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,r),o(e.timberDark,t-n,t+n,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(e.terra,t-n-.14,t+n+.14,0,f+.07,s-.06,s),o(e.painted,t-n-.1,t+n+.1,0,f-.02,s-.11,s-.06)}function pc(e,o,t,a,s){const r=a/2,n=2.12,f=s()<.7?e.timber:e.timberDark;o(f,t-r,t+r,-.04,0,0,n);const u=a>1.15?2:1,l=a/u;for(let i=0;i<u;i++){const h=t-r+i*l;for(let c=0;c<3;c++){const v=.18+c*.64;o(f,h+.09,h+l-.09,0,.022,v,v+.52)}o(e.ironB,h+l*(i===0?.85:.15)-.015,h+l*(i===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-r-.09,t-r,-.04,.1,0,n+.09),o(e.timberDark,t+r,t+r+.09,-.04,.1,0,n+.09),o(e.timberDark,t-r-.09,t+r+.09,-.04,.1,n,n+.09),o(e.painted,t-r-.24,t-r-.09,0,.2,0,n+.24),o(e.painted,t+r+.09,t+r+.24,0,.2,0,n+.24),o(e.painted,t-r-.24,t+r+.24,0,.2,n+.09,n+.24),o(e.terra,t-r-.05,t+r+.05,0,.34,0,.11),o(e.ceramic,t+r+.32,t+r+.54,0,.015,1.55,1.72),o(e.coir,t-r+.08,t+r-.08,.36,.86,0,.018),o(e.timberDark,t-r+.06,t+r-.06,.34,.36,0,.02),o(e.painted,t-r-.4,t-r-.32,0,.025,1.18,1.28),o(e.painted,t-r-.385,t-r-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+r+.3,t+r+.58,0,.1,1,1.32),a1(o,t+r+.44,1,.13),o(e.ironB,t+r+.34,t+r+.54,.1,.106,1.24,1.26))}function n1(e,o,t,a){o(e.painted,t-.13,t+.13,0,.03,a-.08,a+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,a+s*.028-.006,a+s*.028+.006)}function Pa(e,o,t,a){o(e.painted,t-.045,t+.045,.04,.13,.12,a-.15);for(let s=.6;s<a-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,a-.22,a-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function vc(e,o,t){const a=ho(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),n=s/r,f=Rn.some(({facade:l})=>[o.p,o.q].every(([i,h])=>l.some(([c,v])=>Math.hypot(i-c,h-v)<.001))),u=o.H>4.5;for(let l=0;l<r;l++){const i=n*(l+.5),h=t(),c=h<.62&&t()<.55;!f&&h<.62?(E0(e,a,i,.8,1,2),c?(Zt(e,a,i-.41,i-.01,1.01,1.99,.03,e.shutterG),Zt(e,a,i+.01,i+.41,1.01,1.99,.03,e.shutterG)):(Zt(e,a,i-.98,i-.56,1.01,1.99,0,e.shutterG),Zt(e,a,i+.56,i+.98,1.01,1.99,0,e.shutterG))):!f&&h<.8&&(E0(e,a,i,.5,1.45,1.95),Es(e,a,i,.5,1.45,1.95,.1)),u&&t()<.85&&(E0(e,a,i,.8,3.55,4.75),t()<.5?(Zt(e,a,i-.98,i-.56,3.56,4.74,0,e.shutterG),Zt(e,a,i+.56,i+.98,3.56,4.74,0,e.shutterG)):(Zt(e,a,i-.41,i-.01,3.56,4.74,.03,e.timber),Zt(e,a,i+.01,i+.41,3.56,4.74,.03,e.timber))),t()<.3&&n1(e,a,i+.9,.3)}s>3&&t()<.6&&Pa(e,a,s-.25,o.H)}function mc(e,o,t,a,s){e.stucco.obox(o,t,1,0,.6,.48,a,a+s),e.painted.obox(o,t,1,0,.7,.58,a+s,a+s+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,t,1,0,.1,.4,a+s+.06,a+s+.3);e.terra.obox(o,t,1,0,.8,.66,a+s+.3,a+s+.36),e.roof.obox(o,t,1,0,.74,.6,a+s+.36,a+s+.44)}function gc(e,o,t,a){E0(e,o,t,.85,a+.1,a+2.15),o(e.painted,t-.85,t+.85,0,.55,a-.1,a),o(e.ironB,t-.85,t+.85,.5,.54,a+.92,a+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,a,a+.93);o(e.ironB,t-.86,t-.84,0,.54,a+.92,a+.96),o(e.ironB,t+.84,t+.86,0,.54,a+.92,a+.96)}function r1(e,o,t,a,s,r){o(e.ironB,t-.015,t+.015,0,.26,a+.33,a+.36),o(e.ironB,t-.04,t+.04,0,.02,a+.2,a+.42),o(e.lantern,t-.07,t+.07,.17,.31,a,a+.28),o(e.ironB,t-.095,t+.095,.145,.335,a+.28,a+.33),o(e.ironB,t-.05,t+.05,.19,.29,a+.33,a+.38),o(e.ironB,t-.08,t+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*t+r.n[0]*.24,f=r.p[1]+r.d[1]*t+r.n[1]*.24;s.push({x:n,y:a+.14,z:f,hanging:!1})}function wc(e,o,t,a){const s=ho(o),r=o.len;if(r<1.4)return;const n=Math.max(1,Math.floor((r-.6)/2.5)),f=r/n,u=o.H>4.5;for(let l=0;l<n;l++){const i=f*(l+.5),h=t();if(h<.42?(E0(e,s,i,.95,.85,1.95),t()<.6&&(Zt(e,s,i-.46,i-.01,.86,1.94,.008),Zt(e,s,i+.01,i+.46,.86,1.94,.008)),Es(e,s,i,.95,.85,1.95,.26),t()<.5&&n1(e,s,i+.85,.32)):h<.62?pc(e,s,i,t()<.5?1:1.4,t):h<.78&&(E0(e,s,i,.6,1.25,1.85),Es(e,s,i,.6,1.25,1.85,.12)),o.kind==="pool"&&h<.78&&t()<.6&&fc(e,o,i-Math.min(1,f*.42),i+Math.min(1,f*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)uc(e,o,i,3.3,Math.min(1.9,f*.8));else if(u){const c=t();if(c<.55){E0(e,s,i,.9,3.55,4.85);const v=bn(t)*1.3+.15,p=bn(t)*1.3+.15;xn(e,o,i-.58,.46,3.55,4.85,Math.PI-v,1),xn(e,o,i+.58,.46,3.55,4.85,p,1)}else c<.75?gc(e,s,i,3.3):c<.85&&(E0(e,s,i,.9,3.55,4.85),Zt(e,s,i-.46,i-.01,3.56,4.84,.06),Zt(e,s,i+.01,i+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&r1(e,s,Math.min(r-.3,i+f*.5),2.25,a,o)}r>3&&t()<.75&&Pa(e,s,.25,o.H),r>7&&t()<.5&&Pa(e,s,r-.25,o.H)}function bn(e){return e()}function xc(e,o){const t=ho(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function qo(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),r=(.55+s)*.4,n=o.H-.06,f=(p,d)=>[o.p[0]+o.d[0]*p+o.n[0]*d,o.p[1]+o.d[1]*p+o.n[1]*d],u=f(-.05,.55),l=f(o.len+.05,.55),i=f(o.len+.05,-s),h=f(-.05,-s),c=Math.hypot(.55+s,r);e.roof.quadUV([u[0],n,u[1]],[l[0],n,l[1]],[i[0],n+r,i[1]],[h[0],n+r,h[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),e.soffit.quad([l[0],n-.05,l[1]],[u[0],n-.05,u[1]],[h[0],n+r-.05,h[1]],[i[0],n+r-.05,i[1]]),e.soffit.quad([u[0],n-.05,u[1]],[l[0],n-.05,l[1]],[i[0],n+r-.05,i[1]],[h[0],n+r-.05,h[1]]);const v=ho(o);for(let p=.18;p<o.len-.1;p+=.5)v(e.timberDark,p-.04,p+.04,0,.55-.12,n-.13,n-.05);v(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),v(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[p,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const b=new Kt(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(p+o.d[0]*x-o.n[0]*.028,n+.018,d+o.d[1]*x-o.n[1]*.028),xo.push(b)}}v(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,n+r),v(e.terra,-.06,o.len+.06,-s-.12,-s+.1,n+r-.02,n+r+.07),v(e.terra,-.06,o.len+.06,-s-.08,-s+.06,n+r+.07,n+r+.12);for(const p of[-.05,o.len+.05]){const d=f(p,.55),x=f(p,-s);e.stucco.quad([d[0],n-.05,d[1]],[x[0],n-.05,x[1]],[x[0],n+r-.03,x[1]],[d[0],n-.03,d[1]]),e.stucco.quad([d[0],n-.03,d[1]],[x[0],n+r-.03,x[1]],[x[0],n-.05,x[1]],[d[0],n-.05,d[1]])}}function Y0(e,o,t,a,s,r,n,f){const u=new j0;u.moveTo(-t,a),u.lineTo(-r,a),u.lineTo(-r,n),u.absarc(0,n,r,Math.PI,0,!0),u.lineTo(r,a),u.lineTo(t,a),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,a);const l=new J0(u,{depth:f,bevelEnabled:!1,curveSegments:28}),[i,h]=Y(e,o,0),c=new Jt().makeBasis(new H(e.az,0,-e.ax),new H(0,1,0),new H(e.ax,0,e.az));return c.setPosition(i,0,h),l.applyMatrix4(c),l}function Ie(e,o,t,a,s,r,n,f){const[u,l]=Y(o,(t+a)/2,(s+r)/2);e.obox(u,l,o.ax,o.az,a-t,r-s,n,f)}function bc(e){const o=new We,t=new e0;t.name="architecture";const a=new We,s={stucco:new We,painted:new We,glass:new We,timber:new We,timberDark:new We,ironG:new We,ironB:new We,terra:new We,eaveClay:new We,roof:new We,lantern:new We,ceramic:new We,rubber:new We,soffit:new We,pane:new We,awning:new We,shutterG:new We,coir:new We,hose:new We},r=[],n=[],f=[],u=[],l=vt(l0.origin,l0.along),i=[];a0=[],xo=[],ws=[];const h=hc();for(const C of nr)h.push([Ut(C)]);const c=Ks.filter(C=>!C.passage||C.passage==="Calle Elena covered walkway").map(C=>[Ut(C.ring),...C.holes.map(Ut)]);let v=[];try{v=Ua.difference(Ua.union(c[0],...c.slice(1)),...h)}catch(C){console.warn("pilot: clipping failed",C),v=c.map($=>$)}const p=(C,$)=>{for(const Z of Ks)if(A0(C,$,Z.ring)){const ee=X0(Z.id)/4294967296;return Z.floors>=2?5.75+ee*.5:Z.floors===1?3.15+ee*.3:2.6}return 5.9};for(const C of v){const $=C[0];if(Math.abs(ms($))<1.5)continue;let Z=0,ee=0;for(const fe of $)Z+=fe[0],ee+=fe[1];Z/=$.length,ee/=$.length;let ce=p(Z,ee);if(!A0(Z,ee,$)){const fe=$[0],ue=$[1];ce=p((fe[0]+ue[0])/2+.01,(fe[1]+ue[1])/2+.01)}s.stucco.seed=X0(String(Z.toFixed(1)))%997/997;const te=Ye(X0(Z.toFixed(1)+"/"+ee.toFixed(1)))()<.62,ae=C.map((fe,ue)=>{const le=fe.slice(0,-1),ve=ms(le);return(ue===0?ve>0:ve<0)?le:le.slice().reverse()});for(const fe of ae)for(let ue=0;ue<fe.length;ue++){const le=fe[ue],ve=fe[(ue+1)%fe.length],G=ve[0]-le[0],W=ve[1]-le[1],de=Math.hypot(G,W);if(de<.05)continue;const ge=[G/de,W/de],oe=[ge[1],-ge[0]],[we,y]=Xe(Pt,(le[0]+ve[0])/2,(le[1]+ve[1])/2);(we>-2&&we<32&&Math.abs(y)<12?a:s.stucco).quad([ve[0],-.02,ve[1]],[le[0],-.02,le[1]],[le[0],ce,le[1]],[ve[0],ce,ve[1]],0,-.02);const T=(le[0]+ve[0])/2+oe[0]*.5,q=(le[1]+ve[1])/2+oe[1]*.5;if(rr(T,q))continue;let R="back";for(const ie of f0)H0(ie,T,q).d<ie.front+.6&&(R="lane");T>_e.x0&&T<_e.x1&&q>_e.z0&&q<_e.z1&&(R="pool");{const ie=q>68?wa:ga,ye=ie[0]-T,me=ie[1]-q,ne=Math.hypot(ye,me);R==="back"&&ne<30&&(ye*oe[0]+me*oe[1])/ne>.55&&de>2.5&&(R="pool")}const L=$t(Wt[0],T,q,.6)||$t(Wt[1],T,q,.8)||$t(Wt[3],T,q,.8);L&&(R="back");const B=K1(T,q)?ys([...Object.values(s).map(ie=>ie.idx),a0,xo,n,ws]):void 0,O={p:le,q:ve,d:ge,n:oe,len:de,H:ce,kind:R};let X=.2;{const ie=(le[0]+ve[0])/2,ye=(le[1]+ve[1])/2;for(;X<8&&A0(ie-oe[0]*X,ye-oe[1]*X,$);)X+=.2}if(R==="back"&&!L&&fe===ae[0]&&de>2.4){const ie=(le[0]+ve[0])/2+oe[0]*1.6,ye=(le[1]+ve[1])/2+oe[1]*1.6;let ne=ie>jo.x0-12&&ie<jo.x1+12&&ye>jo.z0-12&&ye<jo.z1+12&&!wn(v,ie,ye);for(const xe of Wt)$t(xe,ie,ye,.6)&&(ne=!1);ne&&vc(s,O,Ye(X0("b"+le[0].toFixed(2)+","+le[1].toFixed(2))))}if(R==="lane"||R==="pool"){const ie=Ye(X0(le[0].toFixed(2)+","+le[1].toFixed(2)));wc(s,O,ie,n),ie()<.35&&de>2&&f.push({p:le,q:ve,n:oe,top:Math.min(ce,3.2)})}ue<0||fe!==ae[0]||(te||R==="lane"||R==="pool"?de>.8&&qo(s,O,X/2-.05):de>.3&&xc(s,O)),B==null||B()}if(te&&Math.abs(ms($))>28&&A0(Z,ee,$)){const fe=Ye(X0("ch"+Z.toFixed(1))),ue=Z+(fe()-.5)*1.5,le=ee+(fe()-.5)*1.5;A0(ue,le,$)&&mc(s,ue,le,ce-.1,1.7+fe()*.5)}try{s.painted.horizontal(ae[0],ce,!0,void 0,ae.slice(1))}catch{}}const d=Se,x=6.15,b=Bt;s.painted.horizontal(mt(d,0,b,-Te-.26,Te+.26),T0,!1),Ie(s.stucco,d,0,b,-Te-.3,Te+.3,T0,x);const{risers:w,rampLength:m,rampAcross:M}=_t.level,z=(C,$,Z,ee)=>{const ce=mt(d,C,$,Z,ee);for(let te=0;te<4;te++){const[ae,fe]=ce[te],[ue,le]=ce[(te+1)%4];s.terra.quad([ae,0,fe],[ae,Me,fe],[ue,Me,le],[ue,0,le])}s.terra.horizontal(ce,0,!1)};z(w[2]+.04,b,-Te,M[0]),z(_t.level.rampLength,b,M[0],Te),z(wt.a0,wt.a1,-wt.hw,wt.hw);const k=Me/w.length;for(let C=0;C<2;C++){const $=w[C];Ie(s.painted,d,$,w[C+1],-Te,M[0],0,(C+1)*k-.03),Ie(s.terra,d,$+.04,w[C+1],-Te,M[0],(C+1)*k-.03,(C+1)*k),Ie(s.painted,d,$,$+.04,-Te,M[0],(C+1)*k-.03,(C+1)*k+.004)}Ie(s.painted,d,w[2],w[2]+.04,-Te,M[0],0,Me+.004);{const C=M[0],$=Te,Z=Y(d,0,C),ee=Y(d,0,$),ce=Y(d,m,C),te=Y(d,m,$);s.rubber.quad([Z[0],.005,Z[1]],[ee[0],.005,ee[1]],[te[0],Me,te[1]],[ce[0],Me,ce[1]]),s.painted.quad([Z[0],0,Z[1]],[ce[0],0,ce[1]],[ce[0],Me,ce[1]],[Z[0],.005,Z[1]])}const P=[];P.push(Y0(d,-.3,Te+.3,0,x,Te-.05,1.72,.3)),P.push(Y0(d,b-.3,Te+.3,Me-.01,x,1.15,Me+1.42,.32));for(const[C,$]of[[b-.36,b-.3],[b+.02,b+.08]])for(const Z of[-1,1]){const ee=Z<0?-Te:1.15,ce=Z<0?-1.15:Te;Ie(s.painted,d,C,$,ee,ce,Me+1.37,Me+1.45),s.painted.horizontal(mt(d,C,$,ee,ce),Me+1.37,!1)}for(const C of[-1,1])Ie(s.painted,d,b-.36,b+.08,C*1.15-.04,C*1.15+.04,Me+1.37,Me+1.45);for(const C of[-1,1])Ie(s.painted,d,-.36,-.28,C*(Te-.05),C*(Te+.3),1.67,1.75);const g=wt;Ie(s.stucco,d,g.a0,g.a1+.3,-g.hw-.3,-g.hw,0,3.4);const A=(C,$,Z,ee,ce,te,ae)=>{const fe=ce>0?Math.min(Z,g.a1-.205):Z;Ie(C,d,$,fe,g.hw-ce,g.hw-ee,te,ae),te>0&&C.horizontal(mt(d,$,fe,g.hw-ce,g.hw-ee),te,!1)},D=.165;A(s.stucco,g.a0,g.a1+.3,-.3,-D,0,3.4);let F=g.a0;for(const[C,$,Z,ee]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const ce=C-$,te=C+$;A(s.stucco,F,ce,-D,0,0,3.4),A(s.terra,ce,te,-D,0,0,Me+.04);const ae=new j0;ae.moveTo(-$,Z),ae.quadraticCurveTo(0,Z+2*ee,$,Z),ae.lineTo($,3.4),ae.lineTo(-$,3.4),ae.closePath();const fe=new J0(ae,{depth:D,bevelEnabled:!1,curveSegments:16}),[ue,le]=Y(d,C,g.hw);fe.applyMatrix4(new Jt().makeBasis(new H(d.ax,0,d.az),new H(0,1,0),new H(d.cx,0,d.cz)).setPosition(ue,0,le)),P.push(fe);for(let ve=0;ve<8;ve++){const G=1.38+.084*ve;A(s.ceramic,C-.04,C+.04,-D,-D+.012,G,G+.081)}F=te}A(s.painted,11.4,12.16,0,.07,2.52,2.63),A(s.painted,11.36,12.17,0,.1,2.63,2.68),A(s.stucco,F,12.33,-D,0,0,3.4),A(s.stucco,12.71,g.a1+.3,-D,0,0,3.4),A(s.stucco,12.33,12.71,-D,0,0,.82),A(s.stucco,12.33,12.71,-D,0,2.46,3.4),A(s.timberDark,12.33,12.71,-D,-.12,.82,2.46),Es(s,A,12.52,.38,.85,2.43,.095,!0);const U=_o.opening/2+_o.pierWidth/2,j=.075,_=U-_o.pierWidth/2,se=(_+j)/2,re=Me+2,Q=re-Me-.06,I=Q/2,N=g.a1;for(const C of[-U,0,U]){const $=C===0?j:_o.pierWidth/2;Ie(s.painted,d,N-.13,N+.13,C-$,C+$,Me,re),Ie(s.painted,d,N-.17,N+.17,C-$-.04,C+$+.04,re-.055,re)}const K=(C,$,Z,ee,ce,te)=>{const ae=fe=>{const ue=Math.abs(fe),le=ue<ee?ue/ee:1+(ue-ee)/(Z-ee);return ce+te*(.74-.26*Math.cos(le*Math.PI))};for(const fe of[!1,!0]){const ue=new j0,le=fe?.36:.28;ue.moveTo(-Z,fe?ae(-Z)-.044:ce);for(let de=1;de<=24;de++){const ge=Z*(de/12-1);ue.lineTo(ge,fe?ae(ge)-.044:ce)}for(let de=24;de>=0;de--){const ge=Z*(de/12-1);ue.lineTo(ge,ae(ge)-(fe?0:.044))}ue.closePath();const ve=new J0(ue,{depth:le,bevelEnabled:!1}),[G,W]=Y(d,C-le/2,$);ve.applyMatrix4(new Jt().makeBasis(new H(-d.cx,0,-d.cz),new H(0,1,0),new H(d.ax,0,d.az)).setPosition(G,0,W)),P.push(ve)}};K(N,0,g.hw,se,re,.16);for(const C of[-1,1]){const $=C*se,Z=(_-j)/2,ee=$-.0425,ce=$+.0425,te=re+.014;Ie(s.ironB,d,N-.151,N-.138,ee,ce,te,te+.08),s.ironB.horizontal(mt(d,N-.151,N-.138,ee,ce),te,!1);const ae=(le,ve,G,W)=>Ie(s.ironB,d,N-ve,N+ve,$+le-ve,$+le+ve,Me+G,Me+W);for(const le of[-1,1]){ae(le*(Z-.02),.019,.05,Q);const ve=le*(Z-.02)*.63;ae(ve,.011,.05,I-.042),ae(ve,.011,I+.042,Q);const[G,W]=Y(d,N,$+ve),de=new oo(.045,.01,6,16);de.rotateY(Math.atan2(-d.cz,d.cx)).translate(G,Me+I,W),a0.push(de),ae(le*(Z-.02)*.31,.009,.05,Q);for(const ge of[-1,1]){const oe=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([we,y])=>{const[S,T]=Y(d,N,$+le*we);return new H(S,Me+I+ge*y,T)});a0.push(new qa(new Is(oe),14,.007,5,!1))}}ae(0,.01,.05,Q);const fe=$+C*(Z-.02),ue=$-C*(Z-.055);Ie(s.ironB,d,N-.041,N+.029,ue-.05,ue+.05,Me+I-.15,Me+I+.025);for(const le of[.17,Q-.405]){Ie(s.ironB,d,N-.031,N+.031,fe-.049,fe+.049,Me+le,Me+le+.045);const[ve,G]=Y(d,N-.028,fe);a0.push($0([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],ve,Me+le-.02,G,10))}for(const le of[.05,Q-.045])Ie(s.ironB,d,N-.034,N+.034,$-Z,$+Z,Me+le,Me+le+.045)}const J=Tt,ke=Me+2.25;for(const C of[-1,1]){const $=(ce,te,ae,fe,ue,le,ve)=>Ie(ce,d,te,ae,C>0?fe:-ue,C>0?ue:-fe,le,ve);$(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,0,ke),$(s.painted,J.a0,J.a1+.3,J.hw-.04,J.hw+.34,ke,ke+.07),$(s.painted,J.a0+.3,J.a1-.3,J.path,J.path+.1,Me,Me+.16);const Z=Y(d,C>0?J.a0+.4:J.a1-.4,C*J.hw),ee=Y(d,C>0?J.a1-.4:J.a0+.4,C*J.hw);f.push({p:Z,q:ee,n:[-d.cx*C,-d.cz*C],top:ke+.05});for(let ce=J.a0+.6;ce<J.a1-.4;ce+=.6){const[te,ae]=Y(d,ce,C*(J.path+J.hw)/2+C*.05);u.push({x:te,z:ae,nx:d.cx*C,nz:d.cz*C,width:J.hw-J.path-.12,lane:"garden",s:ce})}}for(const C of[-1,1]){const $=(ce,te,ae,fe,ue,le,ve)=>Ie(ce,d,te,ae,C>0?fe:-ue,C>0?ue:-fe,le,ve);$(s.stucco,g.a0,g.a1+.3,g.hw,g.hw+.3,3.4,6.14),$(s.painted,g.a0,g.a1+.32,g.hw-.025,g.hw+.32,6.14,6.22),$(s.stucco,g.a1+.1,g.a1+.3,g.hw+.3,J.hw,0,6.14),$(s.painted,g.a1+.08,g.a1+.32,g.hw+.32,J.hw,6.14,6.22),$(s.stucco,J.a0,J.a1+.3,J.hw,J.hw+.3,ke+.07,6.14),$(s.painted,J.a0,J.a1+.3,J.hw-.025,J.hw+.32,6.14,6.22);const Z=g.a1-(C>0?.98:1.38),ee=C>0?3.63:3.82;$(s.timberDark,Z-.44,Z+.44,g.hw-.055,g.hw,ee,5.25);for(let ce=0;ce<2;ce++){const te=Z-.395+.405*ce;$(s.shutterG,te,te+.385,g.hw-.071,g.hw-.055,ee+.04,5.21)}$(s.terra,Z-.5,Z+.5,g.hw-.2,g.hw,ee-.065,ee),s.painted.horizontal(mt(d,Z-.5,Z+.5,C*g.hw,C*(g.hw-.2)),ee-.065,!1);for(let ce=-4;ce<=4;ce++)$(s.ironB,Z+ce*.11-.009,Z+ce*.11+.009,g.hw-.168,g.hw-.15,ee,ee+.88);$(s.ironB,Z-.46,Z+.46,g.hw-.18,g.hw-.14,ee+.88,ee+.915);for(const ce of[Z-.46,Z+.44])$(s.ironB,ce,ce+.02,g.hw-.14,g.hw,ee+.88,ee+.915)}{const Z=(ee,ce,te,ae,fe,ue)=>Ie(ee,d,27.85-ae,27.85+ae,-.52+ce,-.52+te,fe,ue);for(const ee of[-1,1]){const ce=ee*.575;Z(s.painted,Math.min(.99*ee,1.54*ee),Math.max(.99*ee,1.54*ee),.14,0,2.56);for(let te=-3;te<=3;te++){const ae=ce+te*.135;Z(s.ironB,ae-.013,ae+.013,.017,.04,2.3)}for(const te of[.04,2.26])Z(s.ironB,ce-.415,ce+.415,.021,te,te+.04);if(ee<0)for(let te=0;te<6;te++){const ae=ce-.405+te*.135;Ie(s.timber,d,27.85+.028,27.85+.075,-.52+ae,-.52+ae+.133,0,2.3)}}Z(s.painted,-.16,.16,.14,0,2.3),Z(s.painted,-.99,.99,.14,2.3,2.56),K(27.85,-.52,1.27,.575,2.56,.16),Ie(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ie(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const De=Ks.find(C=>C.id==="6265201UF1366N_part2");if(De){const[C,$]=[...De.ring].sort((ge,oe)=>Xe(d,...ge)[0]-Xe(d,...oe)[0]).slice(0,2).sort((ge,oe)=>Xe(d,...ge)[1]-Xe(d,...oe)[1]),Z=$[0]-C[0],ee=$[1]-C[1],ce=Math.hypot(Z,ee),te=ce/2,ae=vt([(C[0]+$[0])/2,(C[1]+$[1])/2],[ee,-Z]),fe=(ge,oe,we,y,S,T,q)=>Ie(ge,ae,oe,we,y,S,T,q),ue=2.17,le=1.08,ve=4.22,G=5.7,W=6.06,de=2.2;P.push(Y0(ae,0,te,0,ve,le,ue,.32)),fe(s.stucco,.32,de,-te,te,ue+le,W),s.soffit.horizontal(mt(ae,.32,de,-le,le),ue+le,!1),fe(s.painted,0,.32,-te,te,G,W),fe(s.painted,-.035,.32,-.083,.083,ve,G),fe(s.painted,-.055,0,-te,te,G,G+.07),fe(s.painted,-.052,0,-te,te,ve-.1,ve),fe(s.ironB,-.065,0,-.054,.054,3.55,3.92),fe(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),fe(s.pane,-.342,-.158,-.092,.092,3.51,3.83),fe(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),fe(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ge of[-.092,.092])fe(s.ironB,-.353,-.329,ge-.012,ge+.012,3.51,3.83);for(const ge of[-1,1]){const oe=(we,y,S,T,q,R,L)=>fe(we,y,S,ge>0?T:-q,ge>0?q:-T,R,L);oe(s.stucco,.32,de,le,te,0,ue+le),oe(s.painted,0,.32,te-.16,te,ve,G),oe(s.timberDark,.12,.32,.083,te-.16,ve,G);for(let we=0;we<3;we++){const y=(te-.3)/3,S=.12+we*y;if(we===2){oe(s.timberDark,.065,.12,S,S+y-.035,ve+.06,G-.065);for(let T=0;T<18;T++){const q=ve+.092+.074*T;oe(s.timber,.043,.065,S+.023,S+y-.058,q,q+.042)}}else oe(s.glass,.1,.12,S,S+y-.035,ve+.06,G-.065);we<2&&oe(s.timberDark,.085,.1,S,S+y-.035,ve+.67,ve+.703)}}for(const ge of[-1,1]){const oe=ge<0?-te+.16:.083,we=ge<0?-.083:te-.16;fe(s.painted,-.075,.12,oe,we,ve,ve+.045),s.painted.horizontal(mt(ae,-.075,0,oe,we),ve,!1)}for(let ge=0;ge<16;ge++){const[oe,we]=Y(ae,-.589,(ge-7.5)*ce/16),y=new oo(.074,.012,5,9,Math.PI);y.rotateY(Math.atan2(-ae.cz,ae.cx)).translate(oe,W-.081,we),xo.push(y)}qo(s,{p:$,d:[-ae.cx,-ae.cz],n:[-ae.ax,-ae.az],len:ce,H:W},1.7)}Ie(s.painted,d,J.a1-.032,J.a1+.232,-1.7,J.hw,ke,ke+.055),z(J.a0,J.a1+.3,-1.7,J.hw),Ie(s.painted,d,J.a1,J.a1+.2,-1.7,J.hw,Me,ke),f.push({p:Y(d,g.a0+.2,g.hw),q:Y(d,g.a1-.2,g.hw),n:[-d.cx,-d.cz],top:3.4}),f.push({p:Y(d,g.a1-.2,-g.hw),q:Y(d,g.a0+.2,-g.hw),n:[d.cx,d.cz],top:3.4});const Re=[],Qe=[],lt=new We,ft=new We,ot=(C,$,Z,ee)=>{const[ce,te]=Y(d,C,$),ae=new H(-Math.sign($)*d.cx,0,-Math.sign($)*d.cz),fe=new co().setFromUnitVectors(new H(0,1,0),ae),ue=$0([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Re.push(ue.applyQuaternion(fe).translate(ce,Me+Z,te)),Re.push(new vs(ee,14,10).translate(ce+.045*ae.x,Me+Z,te+.045*ae.z))};for(const{side:C,along:$,width:Z,height:ee,bays:ce}of Eo){const te=(W,de,ge,oe,we,y,S)=>Ie(W,d,de,ge,C*Te-Math.max(C*oe,C*we),C*Te-Math.min(C*oe,C*we),Me+y,Me+S),ae=$-Z/2,fe=$+Z/2,ue=6.55,le=lo/2,ve=ce[0]-le,G=ce[1]+le;for(const[W,de]of[[0,ve],[ce[0]+le,ae-.1],[fe+.1,ce[1]-le],[G,ue-.44],[ue+.44,b]])te(s.painted,W,de,-Xo-.06,0,-Me,2.65);te(lt,ve,G,-.025,.016,-.04,y0),te(s.painted,ae-.1,fe+.1,-.3,0,ee+.08,2.65),s.painted.horizontal(mt(d,ae-.1,fe+.1,C*Te,C*(Te+.27)),Me+ee+.08,!1),te(s.terra,ae-.1,fe+.1,-.26,-.025,0,y0);for(const W of ce){const de=W-le,ge=W+le,oe=Xo,we=y0;te(s.terra,de,ge,-oe-.04,-.025,0,we);const y=new j0;y.moveTo(-le,2.1),y.quadraticCurveTo(0,2.32,le,2.1),y.lineTo(le,2.65),y.lineTo(-le,2.65),y.closePath();const S=new J0(y,{depth:oe+.05,bevelEnabled:!1,curveSegments:18}),[T,q]=Y(d,W,C*Te+Math.min(C,0)*(oe+.05));S.applyMatrix4(new Jt().makeBasis(new H(d.ax,0,d.az),new H(0,1,0),new H(d.cx,0,d.cz)).setPosition(T,Me,q));const R=new Ne(S,e.painted);R.castShadow=R.receiveShadow=!0,t.add(R);const L=C>0&&W===ce[1],V=L?s.timberDark:s.timber,B=(O,X,ie,ye,me,ne,xe)=>te(O,W+X,W+ie,ye-oe,me-oe,we+ne,we+xe);B(s.timberDark,-le,le,-.07,-.015,0,2.14),B(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const O of[-1,1])B(s.timberDark,O*.438-.023,O*.438+.023,-.016,.036,0,2.045),B(V,O*.373-.036,O*.373+.036,.007,.026,.02,1.98);for(const O of[.02,.82,1.9])B(V,-.34,.34,.007,.026,O,O+.08);for(let O=0;O<6;O++){const X=-.33+O*.11,ie=V.seed;for(const[ye,me]of[[.1,.82],[.9,1.9]])L&&(V.seed=-(me-ye)),B(V,X,X+.106,.008,.017,ye,me);V.seed=ie}B(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const O of[-.11,0,.11]){const[X,ie]=Y(d,W+O,C*(Te+oe-.034));Qe.push(new Kt(.011,.011,.36,10).translate(X,Me+we+1.36,ie));for(const xe of[1.19,1.53]){const[Ae,Pe]=Y(d,W+O,C*(Te+oe-.023));a0.push(new vs(.017,10,6).translate(Ae,Me+we+xe,Pe))}const[ye,me]=Y(d,W,C*(Te+oe-.051)),ne=new co().setFromUnitVectors(new H(0,1,0),new H(d.ax,0,d.az));Qe.push(new Kt(.01,.01,.36,10).applyQuaternion(ne).translate(ye,Me+we+1.36+O,me))}if(ot(W-.32,C*(Te+oe-.025),we+.86,.03),L)te(s.terra,W-.307,W+.307,-.82,-.203,we,we+.004);else{te(s.painted,W-.37,W+.37,-.82,-.14,we,we+.004);const O=(X,ie)=>{const ye=C*(Te+ie);ft.horizontal(mt(d,X-.035,X+.035,ye-.035,ye+.035),Me+we+.006,!0,(me,ne)=>{const[xe,Ae]=Xe(d,me,ne);return[.5-C*(xe-X)/.07,.5+C*(Ae-ye)/.07]})};for(let X=0;X<10;X++)O(W+(X-4.5)*.073,.18);for(const X of[-1,1])for(let ie=1;ie<=8;ie++)O(W+X*.3285,.18+ie*.073)}te(s.coir,W-.29,W+.29,-.81,-.22,we+.004,we+.019),te(s.painted,de,de+.022,-.46,-.38,1.16,1.25)}te(s.timberDark,ae-.1,fe+.1,-.25,-.19,y0,ee+.08);for(const W of[ae-.1,fe])te(s.timberDark,W,W+.1,-.19,-.135,y0,ee),te(s.timber,W+.016,W+.084,-.135,-.128,y0,ee);te(s.timberDark,ae-.1,fe+.1,-.19,-.135,ee,ee+.08),te(s.timber,ae-.084,fe+.084,-.135,-.128,ee,ee+.064);for(const W of[ae,$]){const de=W+Z/2;te(s.timberDark,W+.004,de-.004,-.19,-.16,y0+.004,ee);for(const[ge,oe]of[[.12,.79],[.9,ee-.1]]){const we=(S,T)=>{const q=W+.06+S,R=de-.06-S,L=ge+S,V=oe-S,B=(X,ie)=>{const[ye,me]=Y(d,X,C*(Te+T));return[ye,Me+ie,me]},O=[B(q,L),B(R,L),B(R,V),B(q,V)];return C===1?O.reverse():O};let y=we(0,.16);for(const[S,T]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const q=we(S,T);for(let R=0;R<4;++R){const L=(R+1)%4;(S===.028||S===.037?s.timber:s.timberDark).quad(y[R],y[L],q[L],q[R])}y=q}s.timber.quad(y[0],y[1],y[2],y[3],W,ge)}}for(const W of[-.042,.042])for(const de of[.24,.85,1.81]){const[ge,oe]=Y(d,$+W,C*(Te+.154));Re.push($0([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ge,Me+de-.03,oe,10))}ot($+C*(Z/2-.042),C*(Te+.16),.85,.021),te(s.painted,ue-.44,ue+.44,-.3,0,0,.97),te(s.painted,ue-.44,ue+.44,-.3,0,2.08,2.65),s.painted.horizontal(mt(d,ue-.44,ue+.44,C*Te,C*(Te+.17)),Me+2.08,!1),te(s.terra,ue-.46,ue+.46,-.25,.065,.96,1),s.terra.horizontal(mt(d,ue-.46,ue+.46,C*Te,C*(Te-.065)),Me+.96,!1),te(s.timberDark,ue-.44,ue+.44,-.25,-.17,1,2.08),Zt(s,te,ue-.44,ue,1,2.08,-.16,s.timberDark),Zt(s,te,ue,ue+.44,1,2.08,-.16,s.timberDark),te(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const W of[5.575,5.876])te(s.painted,W,W+.029,0,.019,.17,.45);for(const W of[.17,.422])te(s.painted,5.604,5.876,0,.019,W,W+.028);for(let W=0;W<10;W++){const de=.198+.0224*W;te(s.painted,5.604,5.876,.004,.014,de,de+.019)}}const Je=new Ne(io(Qe),e.ironGreen);Je.name="elena-door-grilles",Je.castShadow=Je.receiveShadow=!0,t.add(Je);const pe=new Ne(io(Re),e.brass);pe.name="elena-brass-knobs",t.add(pe);const ze=_t.signs[0],[Fe,ut]=Y(d,Math.min(ze.along,m-ze.width/2-.05),Te);i.push({x:Fe,z:ut,y:Me+ze.up,nx:-d.cx,nz:-d.cz,text:ze.text.join(" "),w:ze.width});const je=_t.hatch;Ie(s.painted,d,je.along-je.width/2,je.along+je.width/2,Te-.025,Te,je.up-je.height/2,je.up+je.height/2);const At=new We;ia(s,d,_t.lantern.along,T0,At);const[Et,qt]=Y(d,_t.lantern.along,0),at=new Ne($0([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Et,T0-.386,qt,16),e.ceramicWhite);at.name="elena-unlit-globe",t.add(at);{const C=Y(d,-.3,Te+.3),$=Y(d,-.3,-Te-.3),Z=$[0]-C[0],ee=$[1]-C[1],ce=Math.hypot(Z,ee),te=[Z/ce,ee/ce];qo(s,{p:C,d:te,n:[te[1],-te[0]],len:ce,H:x})}{const C=n0.gateway,$=C.opening[1],Z=C.thickness/2,ee=new j0;ee.moveTo(-$-.16,0),ee.lineTo(-$,0),ee.lineTo(-$,C.archSpring),ee.absellipse(0,C.archSpring,$,C.archCrown-C.archSpring,Math.PI,0,!0,0),ee.lineTo($,0),ee.lineTo($+.16,0),ee.lineTo($+.16,C.top-.13),ee.quadraticCurveTo(0,C.top+.13,-$-.16,C.top-.13);const ce=new J0(ee,{depth:C.thickness,bevelEnabled:!1,curveSegments:24});ce.rotateY(Math.atan2(zt.ax,zt.az));const[te,ae]=Y(zt,-Z,0);ce.translate(te,0,ae),P.push(ce);const fe=new j0,ue=C.top-.13;fe.moveTo(-.98,ue-.02),fe.quadraticCurveTo(0,ue+.27,.98,ue-.02),fe.lineTo(.98,ue+.065),fe.quadraticCurveTo(0,ue+.355,-.98,ue+.065);const le=new J0(fe,{depth:.42,bevelEnabled:!1,curveSegments:24}),[ve,G]=Y(zt,-.21,0);le.rotateY(Math.atan2(zt.ax,zt.az)).translate(ve,0,G),P.push(le);for(const[T,q,R]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const L=R/2;Ie(s.ironB,zt,T-L,T+L,q-L,q+L,0,.004),Ie(s.rubber,zt,T-L+.011,T+L-.011,q-L+.011,q+L-.011,.004,.007),Ie(s.ironB,zt,T-.016,T+.016,q-.04,q+.04,.007,.009)}for(const T of C.points){const q=Xe(zt,T[0],T[1])[1],R=Math.sign(q),L=(ne,xe,Ae,Pe,qe,Le,Ve)=>Ie(ne,zt,xe,Ae,Math.min(Pe*R,qe*R),Math.max(Pe*R,qe*R),Le,Ve);L(s.stucco,-Z,Z,$+.15,Math.abs(q),0,C.height),L(s.painted,-Z-.025,Z+.025,$+.14,Math.abs(q),1.99,2.06);for(let ne=0;ne<=8;ne++){const xe=-.9+.091*ne,Ae=ne===0||ne===8?.018:.009;L(s.ironG,xe-Ae,xe+Ae,$-.044,$-.016,.045,1.99)}for(const ne of[.045,.26,1.01,1.78,1.96])L(s.ironG,-.92,-.15,$-.05,$,ne,ne+.032);for(const ne of[.23,1.54])L(s.ironB,-.22,-.1,$-.06,$+.04,ne,ne+.07);const V=R>0?1.36:1.15;L(s.painted,.13,8.75,V,V+.18,0,R>0?2.78:1.88),L(s.painted,.13,8.75,V-.025,V+.205,1.87,1.94);const B=R>0?2.55:1.02,O=R>0?1.62:1.07;L(s.timberDark,B,B+O,V-.03,V,.62,2.02);for(let ne=0;ne<28;ne++)L(s.timber,B,B+O,V-.045,V-.03,.63+ne*.049,.67+ne*.049);L(s.painted,B-.065,B+O+.065,V-.22,V,.51,.6),L(s.terra,B-.08,B+O+.08,V-.24,V,.6,.635);for(let ne=0;ne<=12;ne++){const xe=B+O*ne/12;L(s.ironG,xe-.011,xe+.011,V-.212,V-.19,.63,2.07)}for(const ne of[.7,1.46,2.04]){L(s.ironG,B,B+O,V-.22,V-.18,ne,ne+.028);for(const xe of[B,B+O])L(s.ironG,xe-.012,xe+.012,V-.2,V,ne,ne+.028)}for(const ne of[1.3,2.2,4.7,5.6,6.5,7.4])L(s.painted,ne-.4,ne+.4,.79,V,0,.31),L(s.coir,ne-.36,ne+.36,.84,V-.05,.31,.32);const[X,ie]=Y(zt,.16,R*1.01),[ye,me]=Y(zt,.16,R*2.38);f.push({p:[X,ie],q:[ye,me],n:[-zt.ax,-zt.az],top:2.42,base:1.65})}const W=la.walls.find(T=>T.id==="elena-north-corner-patio-wall");for(let T=0;T<2;T++){const q=W.points[T],R=W.points[T+1],L=Math.hypot(R[0]-q[0],R[1]-q[1]),V=[(R[0]-q[0])/L,(R[1]-q[1])/L],B=[V[1],-V[0]],O={p:q,d:V,n:B,H:W.height},X=ho(O);X(s.stucco,T===1?.012:-.12,L,-W.thickness,0,0,W.height),X(s.painted,-.14,L+.14,-W.thickness-.03,.04,W.height,W.height+.065);const ie=(ye,me=0)=>[q[0]+ye*V[0]+me*B[0],q[1]+ye*V[1]+me*B[1]];if(T)r1(s,X,es.lamp.at,es.lamp.y-.33,n,O);else{const{centre:ye,y:me,tileW:ne,words:xe,gap:Ae}=es.sign,[Pe,qe]=ie(ye-.04);i.push({x:Pe,z:qe,y:me,nx:B[0],nz:B[1],text:xe.join(" "),w:xe.join("").length*ne+2*Ae});const Le=W.doors[0],Ve=Math.hypot(Le.at[0]-q[0],Le.at[1]-q[1]);for(let He=0;He<10;He++){const tt=Ve+Le.width*(He/10-.5);X(s.timberDark,tt,tt+Le.width/10-.003,0,.046,0,Le.height)}X(s.ironB,Ve-.07,Ve-.035,.04,.1,1.07,1.14)}for(const ye of es.climbers.filter(me=>me.segment===T))f.push({p:ie(ye.from),q:ie(ye.to),n:B,top:ye.base+ye.height-.17,base:ye.base,stemAt:T===0?.36:void 0})}const de=l0.doorWidth/2;Ie(s.painted,l,-2.5/2,l0.wallWidth/2,-.09,.09,0,l0.wallHeight+l0.rise);for(const T of l0.steps){Ie(s.painted,l,-T.width/2,T.width/2,T.front,T.back,0,T.top-.02);for(let q=0;q<6;q++){const R=T.width*(q/6-.5);Ie(s.terra,l,R,R+T.width/6-.004,T.front,T.back-.004,T.top-.02,T.top)}}for(let T=0;T<9;T++){const q=de*(2*T/9-1);Ie(s.timberDark,l,q,q+2*de/9-.003,-.115,-.086,l0.rise,l0.rise+l0.doorHeight)}for(const T of[-de-l0.frame.width,de])Ie(s.painted,l,T,T+l0.frame.width,-.15,.1,0,2.36);Ie(s.painted,l,-.55,.55,-.19,.14,2.35,2.425),Ie(s.ironB,l,.21,.27,-.165,-.11,1.31,1.37);const ge=la.walls.find(T=>T.id==="cervantes-north-garden-wall-west"),[oe,we]=ge.points,y=vt(we,[oe[0]-we[0],oe[1]-we[1]]),S=Math.hypot(oe[0]-we[0],oe[1]-we[1]);Ie(s.painted,y,0,S,-.11,.11,0,ge.height+Ue),Ie(s.painted,y,0,S,-.14,.14,ge.height+Ue,ge.height+Ue+.065);for(const T of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:Y(y,T,-.13),q:Y(y,T+2.12,-.13),n:[-y.cx,-y.cz],top:2.75,base:1.25});for(const T of[-.535,-.175])Ie(s.ironB,St,-1.015,-.665,T-.175,T+.175,0,.004),Ie(o,St,-1.004,-.676,T-.164,T+.164,.004,.006);B0.forEach((T,q)=>{const R=Ue*(q+1)/B0.length;Ie(s.painted,St,T,B0[q+1]??Ft,.02,.78,0,R-.005),Ie(o,St,T-.016,T+.095,.01,.78,R-.043,R+.004)})}oc(s,e,t,i,f);const Be=bt,Ct=6.05;Ie(s.stucco,Be,o0,Lt,-rt-.3,-rt,0,Ct),Ie(s.stucco,Be,o0,Lt,rt,rt+.3,0,Ct),Ie(s.painted,Be,o0,Lt,-rt,rt,h0,h0+.25),Ie(s.stucco,Be,o0,Lt,-rt-.3,rt+.3,Ct-.2,Ct),s.soffit.horizontal(mt(Be,o0,Lt,-rt,rt),h0,!1),P.push(Y0(Be,o0-.3,rt+.3,0,Ct,rt-.1,Ue+1.48,.3)),P.push(Y0(Be,Lt-.3,rt+.3,0,Ct,1.1,Ue+1.73,.3));{const[C,$]=Y(Be,3.4,0);ia(s,Be,3.4,h0),r.push({x:C,y:h0-.39,z:$}),n.push({x:C,y:h0-.39,z:$,hanging:!0});const Z=Y(Be,o0-.3,-rt-.3),ee=Y(Be,o0-.3,rt+.3),ce=ee[0]-Z[0],te=ee[1]-Z[1],ae=Math.hypot(ce,te),fe=[ce/ae,te/ae];qo(s,{p:Z,d:fe,n:[fe[1],-fe[0]],len:ae,H:Ct});const ue=Y(Be,1.68,rt-.01);i.push({x:ue[0],y:Ue+1.74,z:ue[1],nx:-Be.cx,nz:-Be.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const le of[-1,1]){const ve=(G,W,de,ge,oe,we,y)=>Ie(G,Be,W,de,le*rt-Math.max(le*ge,le*oe),le*rt-Math.min(le*ge,le*oe),Ue+we,Ue+y);ve(s.painted,o0,7.1,0,.045,0,.14),ve(s.timberDark,2.24,3.96,0,.084,0,2.3),ve(s.painted,2.18,4.02,0,.26,0,.095),ve(s.terra,2.23,3.97,.08,.24,.095,.11);for(const G of[2.33,3.11]){ve(s.timber,G,G+.76,.084,.11,.11,2.22);for(const[W,de]of[[.2,.86],[.97,2.13]])ve(s.timberDark,G+.08,G+.68,.11,.132,W,de),ve(s.timber,G+.11,G+.65,.132,.145,W+.035,de-.035)}for(const G of[3.02,3.16])ve(s.ironB,G,G+.034,.11,.19,.92,.98);ve(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let G=0;G<18;G++)ve(s.timber,5.16,5.88,.035,.056,1.04+.055*G,1.08+.055*G);ve(s.terra,5.08,5.96,0,.13,.96,1)}}{const C=f0.find(G=>G.id==="miguel-inner"),$=C.pts[C.pts.length-2],Z=C.pts[C.pts.length-1],ee=vt($,[Z[0]-$[0],Z[1]-$[1]]),ce=Math.hypot(Z[0]-$[0],Z[1]-$[1]);P.push(Y0(ee,ce-.6,2.6,0,3.6,.85,Ue+2,.35));for(const G of[-1,1]){const W=(oe,we,y,S,T,q,R)=>Ie(oe,gt,we,y,G>0?S:-T,G>0?T:-S,Ue+q,Ue+R);W(s.painted,-.36,Ot-.94,1.27,1.55,0,3.4),W(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const oe of[1.14,1.85]){for(const[we,y]of[[.12,.84],[.95,2.15]])W(s.timber,oe,oe+.65,1.18,1.2,we,y);W(s.ironB,oe+.53,oe+.58,1.13,1.19,.89,.95)}W(s.painted,1.03,2.63,1.03,1.265,0,.08);const de=Y(gt,Ot-1,G*.54),ge=Y(gt,Ot-1,G*1.7);f.push({p:de,q:ge,n:[-gt.ax,-gt.az],top:3.28,base:2.48})}s.soffit.horizontal(mt(gt,-.35,Ot,-1.27,1.27),h0,!1),Ie(s.painted,gt,-.35,Ot,-1.4,1.4,h0,h0+.24);for(const G of[2.55,7.35])ia(s,gt,G,h0);for(const G of[-1,1]){const W=1.27*G,de=Math.min(W,W-G*.05),ge=Math.max(W,W-G*.05);Ie(s.timberDark,gt,6.35,7.26,de,ge,Ue,Ue+2.14);for(let oe=0;oe<3;oe++)Ie(s.timber,gt,6.43,7.18,de-.02,ge+.02,Ue+.16+oe*.63,Ue+.71+oe*.63)}P.push(Y0(gt,Ot-1.18,1.55,0,4,1.05,Ue+1.68,.24));const te=Y(ee,ce-.6,2.6),ae=Y(ee,ce-.6,-2.6),fe=ae[0]-te[0],ue=ae[1]-te[1],le=Math.hypot(fe,ue),ve=[fe/le,ue/le];qo(s,{p:te,d:ve,n:[ve[1],-ve[0]],len:le,H:3.6})}const c0=(C,$)=>{const[Z,ee]=Xe(St,C,$);return Z>-.95&&Z<4.3&&ee<0},Yt=(C,$)=>wn(v,C,$),x0=(C,$)=>$t(Wt[1],C,$,.35)||$t(Wt[2],C,$,.35)||$t(Wt[3],C,$,.35)||$t(Wt[0],C,$,.1);for(const C of f0){let $=0;for(let Z=0;Z+1<C.pts.length;Z++){const ee=C.pts[Z],ce=C.pts[Z+1],te=Math.hypot(ce[0]-ee[0],ce[1]-ee[1]),ae=[(ce[0]-ee[0])/te,(ce[1]-ee[1])/te];for(const fe of[-1,1]){const ue=[-ae[1]*fe,ae[0]*fe],le=.3;let ve=null,G=null;const W=ge=>{if(ve===null)return;const oe=ve,we=ge,y=ee[0]+ae[0]*((oe+we)/2)+ue[0]*(C.hw+.06),S=ee[1]+ae[1]*((oe+we)/2)+ue[1]*(C.hw+.06),T=On(y,S);if(C.id==="cervantes"&&fe>0&&(Z===2||Z===1&&oe>te-1.3)){ve=null;return}if(C.id==="cervantes"&&Z===2){const q=(L,V,B)=>[ee[0]+ae[0]*L+ue[0]*V,B,ee[1]+ae[1]*L+ue[1]*V],R=[oe,...oe<Ft&&we>Ft?[Ft]:[],we];for(let L=1;L<R.length;L++){const V=R[L-1],B=R[L],O=.18+Ue*Math.min(1,V/Ft),X=.18+Ue*Math.min(1,B/Ft),ie=fe>0?.75:.87,ye=1.62-ie;s.painted.quad(q(V,ie,O),q(V,ye,O),q(B,ye,X),q(B,ie,X)),s.painted.quad(q(V,ie,0),q(V,ie,O),q(B,ie,X),q(B,ie,0)),s.painted.quad(q(B,ye,0),q(B,ye,X),q(V,ye,O),q(V,ye,0))}ve=null;return}s.painted.obox(y,S,ae[0],ae[1],we-oe,.12,0,T+.2),ve=null},de=ge=>{if(G===null)return;const oe=G,we=ge;if(we-oe>.5){const y=C.front+.13,S=ee[0]+ae[0]*((oe+we)/2)+ue[0]*y,T=ee[1]+ae[1]*((oe+we)/2)+ue[1]*y,q=C.id==="cervantes"&&fa(S,T)?ys([s.stucco.idx,s.painted.idx]):void 0,R=1.85;s.stucco.obox(S,T,ae[0],ae[1],we-oe,.26,-.02,R),s.painted.obox(S,T,ae[0],ae[1],we-oe+.02,.32,R,R+.06),s.painted.obox(S,T,ae[0],ae[1],we-oe,.2,R+.06,R+.12),q==null||q();const L=[ee[0]+ae[0]*oe+ue[0]*C.front,ee[1]+ae[1]*oe+ue[1]*C.front],V=[ee[0]+ae[0]*we+ue[0]*C.front,ee[1]+ae[1]*we+ue[1]*C.front];f.push({p:L,q:V,n:[-ue[0],-ue[1]],top:R+.1})}G=null};for(let ge=0;ge<te;ge+=le){const oe=ge+le/2,we=ee[0]+ae[0]*oe+ue[0]*(C.hw+.06),y=ee[1]+ae[1]*oe+ue[1]*(C.hw+.06);let S=!Yt(we,y)&&!x0(we,y);for(const Pe of f0)Pe!==C&&H0(Pe,we,y).d<Pe.hw+.1&&(S=!1);for(const Pe of Wt)$t(Pe,we,y,.05)&&(S=!1);we>_e.x0&&we<_e.x1&&y>_e.z0&&y<_e.z1&&(S=!1);const T=C.id==="pool-link"||C.id==="elena-north"&&oe<Un+8.8,q=C.id==="cervantes"&&fe>0&&Math.abs(Xe(l,we,y)[0])<.72,R=C===Bn||C===La&&(Z>0||oe>29.6||oe<(fe>0?18.6:10)),L=C.id==="cervantes"&&fe<0&&c0(we,y);(q||T||R||L)&&(S=!1);const V=C.id==="cervantes"&&fa(we,y);S&&!V&&ve===null&&(ve=ge),(!S||V)&&W(ge);const B=ee[0]+ae[0]*oe+ue[0]*(C.front+.15),O=ee[1]+ae[1]*oe+ue[1]*(C.front+.15);let X=!Yt(B,O)&&!x0(B,O)&&!za(B,O,.3);for(const Pe of f0)Pe!==C&&H0(Pe,B,O).d<Pe.front+.05&&(X=!1);Math.hypot(B+145.08,O-52.69)<3.3&&(X=!1),(R||L||T||C.id==="elena-north"&&fe>0&&oe>33||C.id==="cervantes"&&fe>0&&$+oe>12.5)&&(X=!1),X&&G===null&&(G=ge),X||de(ge);const ie=(C.hw+.15+C.front)/2,ye=ee[0]+ae[0]*oe+ue[0]*ie,me=ee[1]+ae[1]*oe+ue[1]*ie,[ne,xe]=Xe(St,ye,me);!(ne>-.8&&ne<4.2&&xe<-.7&&xe>-3)&&S&&!Yt(ye,me)&&!za(ye,me,.1)&&Math.round(oe/le)%2===0&&u.push({x:ye,z:me,nx:ue[0],nz:ue[1],width:C.front-C.hw-.2,lane:C.id,s:$+oe})}W(te),de(te)}$+=te}}s.painted.obox((_e.x0+_e.x1)/2,_e.z1+.1,1,0,_e.x1-_e.x0,.2,0,.5),sc(s),ac(s),rc(t,e);const ht=(C,$,Z=!0,ee="")=>{if(!C.vertexCount)return;const ce=new Ne(C.build(),$);ce.castShadow=Z,ce.receiveShadow=!0,ce.name=ee,t.add(ce)};ht(lt,$e({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),ht(At,$e({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:g0},surface:`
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
}`}),!1,"elena-pendant-glass"),ht(a,Qn(),!0,"eva-whitewash"),ht(s.stucco,e.stucco,!0,"stucco"),ht(s.painted,e.painted,!0,"painted"),ht(s.glass,e.glass,!1,"glass"),ht(s.timber,e.timber,!0,"timber"),ht(s.timberDark,e.timberDark,!0,"timberDark"),ht(s.ironG,e.ironGreen,!0,"ironG"),ht(s.ironB,e.ironBlack,!0,"ironB"),ht(s.terra,e.terracotta,!0,"terra"),ht(s.eaveClay,e.pot,!0,"eave-course"),ht(s.roof,e.roof,!0,"roof"),ht(s.soffit,e.painted,!1,"soffit"),ht(s.lantern,e.lanternPane,!1,"lantern"),ht(s.pane,e.lanternPane,!1,"lantern-panes");{const C=new vs(.032,12,8);for(const $ of r){const Z=new Ne(C,e.bulb);Z.position.set($.x,$.y,$.z),Z.scale.set(1,1.35,1),t.add(Z)}}if(a0.length){const C=new Ne(io(a0),e.ironBlack);C.castShadow=!0,C.receiveShadow=!0,C.name="lantern-iron",t.add(C)}if(xo.length){const C=new Ne(io(xo),e.terracotta);C.castShadow=!0,C.receiveShadow=!0,C.name="tile-mouths",t.add(C)}ht(o,e.junctionStone,!0,"elena-inserts"),ht(ft,dc(),!1,"elena-lion-border"),ht(s.ceramic,e.ceramicBlue,!1,"ceramic"),ht(s.awning,e.awning,!0,"awnings"),ht(s.shutterG,e.timberGreen,!0,"shutters-green"),ht(s.coir,e.coir,!1,"doormats"),ht(s.hose,e.hose,!0,"hose"),ht(s.rubber,e.rubber,!1,"rubber");for(const[C,$]of P.entries()){const Z=new Ne($,C<2?e.painted:e.stucco);Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)}{const[C,$]=Y(Se,Bt/2,0),[Z,ee]=Y(bt,Lt/2,0),ce=ae=>Math.min(Math.hypot(ae[0]-C,ae[1]-$),Math.hypot(ae[0]-Z,ae[1]-ee)),te=ws.slice().sort((ae,fe)=>ce(ae)-ce(fe)).slice(0,24);Ge.uStains.value.forEach((ae,fe)=>te[fe]?ae.set(te[fe][0],te[fe][1],te[fe][2],te[fe][3]):ae.set(0,0,0,0))}return{group:t,masses:v,lanterns:n,climbers:f,beds:u,signs:i,bulbs:r}}function yc(){return{stucco:fn(),stuccoWarm:fn(new Ce(1,.97,.92),"stuccoWarm"),painted:mi(),glass:yi(),timber:is(new Ce(.3,.15,.07),"timber"),timberDark:is(new Ce(.16,.085,.045),"timberDark"),timberBench:is(new Ce(.11,.07,.045),"timberBench"),ironGreen:ba(new Ce(.035,.085,.055),"ironGreen"),ironBlack:ba(new Ce(.018,.018,.02),"ironBlack"),terracotta:wi(),rubber:xi(),roof:bi(),leaves:ea("leaves",.72),bracts:ea("bracts",.6),fronds:ea("fronds",.5),bark:ya(),palmBark:ya(new Ce(.24,.19,.13),"palmbark"),pot:Si(),ceramicBlue:Ps(null,new Ce(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ps(null,new Ce(.8,.8,.76),"ceramicWhite"),coping:ki(),steel:Ai(),poolTile:Ti(),awning:Mi(),lantern:un(7),lanternPane:Ei(),bulb:un(55),foliageCore:Pi(),brass:zi(),lawnLime:$e({key:"elena-rim",surface:`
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
}`}),junctionStone:$e({key:"elena-aggregate",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:$e({key:"elena-turf",uniforms:{uPoolPlan:{value:Vn()}},surface:`
${Nn}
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
}`}),cushion:po(new Ce(.72,.68,.6),"cushion"),lounger:po(new Ce(.75,.74,.72),"loungerframe"),lifeRing:po(new Ce(.75,.12,.06),"lifering"),lifeRingWhite:po(new Ce(.8,.8,.78),"liferingw"),soil:po(new Ce(.12,.08,.05),"soil"),timberGreen:is(new Ce(.035,.11,.06),"timberGreen"),coir:Ci(),hose:po(new Ce(.03,.22,.06),"hose"),soilMound:Gi()}}function Mc(e,o,t){const{water:a,id:s}=o,r=new We,n=new We,f=new We;f.horizontal(a,ri);const u=a.map(([i,h],c)=>{const[v,p]=a[(c+a.length-1)%a.length],[d,x]=a[(c+1)%a.length],b=Math.hypot(x-p,d-v);return(w,m)=>[i+(x-p)*w/b,m,h-(d-v)*w/b]});let l=0;for(let i=0;i<a.length;i++){const h=(i+1)%a.length,c=u[i],v=u[h],p=l+Math.hypot(a[i][0]-a[h][0],a[i][1]-a[h][1]);n.quadUV(c(0,-.4),v(0,-.4),v(0,0),c(0,0),[l,-.4],[p,-.4],[p,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<d.length;x++){const b=d[x-1],w=d[x];r.quadUV(c(...b),v(...b),v(...w),c(...w),[l,0],[p,0],[p,.03],[l,.03])}l=p}for(const[i,h,c]of[[n,t.poolTile,"mosaic"],[r,t.coping,"coping"],[f,Di(o),"water"]]){const v=new Ne(i.build(),h);v.name=s+"-"+c,v.receiveShadow=!0,v.castShadow=c==="coping",e.add(v)}}function Sc(e,o){const t=new e0;t.name="pool-gardens";const a=[];for(const c of o)Mc(t,c,e);const s=[],r=(c,v=.022)=>{const p=new Is(c.map(d=>new H(...d)));s.push(new qa(p,c.length*7,v,10,!1))},n=(c,v)=>{s.push(new Kt(.055,.07,.028,16).translate(c,.014,v))};function f(c,v,p){const[d,x]=p,b=v[0]-c[0],w=v[1]-c[1],m=Math.hypot(b,w);for(const M of[-1,1]){const[z,k]=M<0?c:v,P=d+b*M/2,g=x+w*M/2;n(z,k),r([[z,0,k],[z,.59,k],[(z+P)/2,.79,(k+g)/2],[P,.56,g],[P,-.96,g]]),a.push({x:z,z:k,r:.09})}for(const M of[-.12,-.44,-.76])s.push(new $o(m,.028,.1).rotateY(-Math.atan2(w,b)).translate(d,M,x))}for(const c of o)for(const v of c.ladders??[])f(...v);for(const{steps:c}of o){if(!c)continue;const{start:[v,p],forward:[d,x]}=c;for(const b of[-.35,.35]){const w=(M,z)=>[v+M*d-b*x,z,p+M*x+b*d],m=w(-.35,0);n(m[0],m[2]),r([m,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:m[0],z:m[2],r:.08})}}for(const[c,v]of o.flatMap(p=>p.showers??[]))n(c,v),r([[c,0,v],[c,1.8,v],[c-.03,1.99,v],[c-.19,2.13,v],[c-.33,2.13,v],[c-.36,2.09,v]],.024),s.push(new Kt(.031,.068,.046,20).translate(c-.36,2.07,v)),s.push(new Kt(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,v)),a.push({x:c,z:v,r:.07});const u=[],l=[];for(const[c,v]of o.flatMap(p=>p.covers??[]))u.push(new Kt(.14,.14,.008,48).translate(c,.004,v)),l.push(new Kt(.012,.012,.003,12).translate(c+.08,.009,v));for(const[c,v]of o.flatMap(p=>p.drains??[])){const p=new We;p.box(c-.19,0,v-.19,c+.19,.006,v+.19),u.push(p.build()),l.push(new Kt(.15,.15,.006,48).translate(c,.009,v));for(const d of[.054,.079,.104,.129])s.push(new oo(d,.004,6,48).rotateX(Math.PI/2).translate(c,.013,v));for(let d=0;d<4;d++)s.push(new $o(.27,.005,.008).rotateY(d*Math.PI/4).translate(c,.014,v));s.push(new Kt(.042,.042,.01,24).translate(c,.015,v))}for(const[c,v]of[[u,e.coping],[l,e.ironBlack]]){if(!c.length)continue;const p=new Ne(io(c),v);p.receiveShadow=!0,t.add(p)}const i=[],h=[];for(const{centre:c,rings:v}of o)for(const[p,d]of v??[]){const x=Math.atan2(c[0]-p,c[1]-d);n(p,d),s.push(new Kt(.025,.031,1.23,12).translate(p,.615,d));const b=w=>w.translate(0,0,.104).rotateY(x).translate(p,.92,d);s.push(new $o(.042,.04,.21).rotateY(x).translate(p+.08*Math.sin(x),1.135,d+.08*Math.cos(x))),i.push(b(new oo(.287,.064,14,56)));for(let w=0;w<4;w++)h.push(b(new oo(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),h.push(b(new oo(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:p,z:d,r:.13})}for(const[c,v]of[[s,e.steel],[i,e.lifeRing],[h,e.lifeRingWhite]]){if(!c.length)continue;const p=new Ne(io(c),v);p.castShadow=p.receiveShadow=!0,t.add(p)}return{group:t,obstacles:a}}function kc(e){const{group:o,obstacles:t}=Sc(e,[Fs,js]),a=new We,s=new We;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;s.box(n-.235,.048,.45,n+.235,.477,.454);for(let f=0;f<10;f++)a.box(n-.228,.062+.04*f,.454,n+.228,.09+.04*f,.472);s.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[s,e.ironBlack]]){const f=new Ne(r.build(),n);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function zc(e,o){const a=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=a;const r=s.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,a);const n=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let u=1;u<n;u++)r.beginPath(),r.moveTo(u/n*512,0),r.lineTo(u/n*512,a),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=a*.06,r.strokeRect(a*.07,a*.07,512-a*.14,a-a*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(a*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,a*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,a);let u=0;for(const l of e.split(" ")){const i=l.length*34;r.fillStyle="#14181e",r.fillRect(u,15,i,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(l,u+i/2,50,i-6),u+=i+12}}if(e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const u=512/e.length;r.clearRect(0,0,512,a),r.font="bold "+Math.round(a*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(r.fillStyle="#181923",r.fillRect(i*u+1,0,u-2,a),r.fillStyle="#fffced",r.fillText(l,(i+.5)*u,a*.54,u-5))})}const f=new qs(s);return f.colorSpace=Ga,f.anisotropy=4,f}function Io(e,o=18){return new En(e.map(([t,a])=>new kt(t,a)),o)}function Pc(e,o){const t=new e0;t.name="props";const a=[],s=[];for(const m of o.signs){const M=m.text.length<=3?.18:.22,z=new Tn(m.w,M),k=Ps(zc(m.text,m.w),new Ce(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),P=new Ne(z,k);P.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),P.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(P)}const r=Io([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Io([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Io([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Io([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],i=Io(l,32),h=i.getIndex().array,c=(l.length-1)*6,v=[],p=[];for(let m=0;m<h.length;m+=c){const M=m+c;v.push(...h.subarray(m,M-6)),p.push(...h.subarray(M-6,M))}i.setIndex(v.concat(p)),i.clearGroups(),i.addGroup(0,v.length,0),i.addGroup(v.length,p.length,1);const d=$e({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Me.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Se.ox},${Se.oz}), vec2(${Se.cx},${Se.cz})));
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
    }`}),x=(m,M,z,k,P="none",g=!1,A=0)=>{const D=A?new Ne(i,[d,e.soil]):new Ne(g?f:k?r:n,g?e.ceramicBlue:e.pot);A&&!k&&D.scale.set(.66,.64,.66),D.position.set(m,M+(A?.012*(k?1:.7):.03),z);const F=new Ne(u,A?d:e.pot);F.position.set(m,M,z),F.scale.setScalar(k?1:.7),F.receiveShadow=!0,t.add(F),D.rotation.y=m*3.1,D.castShadow=!0,D.receiveShadow=!0,t.add(D);const U=k?.5:g?.55:.31;a.push({x:m,y:M+U+(A&&k?.47-A*.055:k?.45:.26),z,r:A&&k?.46:k?.48:.28,n:k?520:180,flower:P,hall:!!A}),s.push({x:m,z,r:k?.38:.25})};for(const m of[-1,1]){const[M,z]=Y(Se,8.25,m);x(M,Me,z,!0,"none",!1,m)}const b=new We,w=new We;for(const[m,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=Y(Se,m,M),P=(g,A,D,F,U,j,_)=>{const[se,re]=Y(Se,m+A,M+D);g.obox(se,re,Se.ax,Se.az,F,U,Me+j,Me+_)};P(b,0,0,.677,.395,0,.255),P(w,0,0,.636,.357,.255,.292);for(const g of[-1,1])P(b,g*.33,0,.04,.42,.255,.314),P(b,0,g*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),a.push({x:z,y:Me+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let g=0;g<3;g++){const[A,D]=Y(Se,m+.24*g,M);a.push({x:A,y:Me+.81+g*.23+(M>0?.12:0),z:D,r:.34+.03*g,n:235,hall:!0})}}for(const m of[new Ne(b.build(),e.painted),new Ne(w.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,M,z]of[[1.78,-rt+.35,!0],[1.68,rt-.35,!0],[5.6,-rt+.3,!1]]){const[k,P]=Y(bt,m,M);x(k,Ue,P,z,"none",!z)}for(const m of[-1,1]){const[M,z]=Y(gt,Ot-1.72,m*.86);x(M,Ue,z,!1,"red")}for(const[m,M]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(m,0,M,!1,"red");{const m=new We,[M,z]=Y(bt,5.75,rt-.28),k=bt.ax,P=bt.az;for(let A=-2;A<=2;A++)m.obox(M+bt.cx*A*.082,z+bt.cz*A*.082,k,P,1.5,.074,.42,.46);for(const A of[.55,.67,.79])m.obox(M+bt.cx*.17,z+bt.cz*.17,k,P,1.5,.045,A,A+.105);for(const A of[-.65,.65])m.obox(M+k*A,z+P*A,k,P,.06,.4,0,.42),m.obox(M+k*A+bt.cx*.17,z+P*A+bt.cz*.17,k,P,.05,.05,.42,.9);const g=new Ne(m.build().translate(0,Ue,0),e.timberBench);g.castShadow=!0,g.receiveShadow=!0,t.add(g),s.push({x:M+k*.5,z:z+P*.5,r:.35},{x:M-k*.5,z:z-P*.5,r:.35})}return{group:t,balls:a,obstacles:s}}const Ac=`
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
}`,Dc=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Tc(e){const o=new e0;o.name="motes";const t=[];for(const s of e){const r=new Float32Array(s.n*3),n=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)n[p*4]=Math.random(),n[p*4+1]=Math.random(),n[p*4+2]=Math.random(),n[p*4+3]=Math.random();const f=new u0;f.setAttribute("position",new Ba(r,3)),f.setAttribute("aSeed",new Ba(n,4));const u=s.a1-s.a0,l=s.c1-s.c0,i=new Ea({vertexShader:Ac,fragmentShader:Dc,uniforms:{uTime:Ge.uTime,uSunColor:Ge.uSunColor,tShadow:{value:null},uShadowMat:{value:new Jt},uBoxMin:{value:new H(0,s.y0,0)},uBoxSize:{value:new H(u,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:_1,depthWrite:!1,transparent:!0}),h=new W1(f,i);h.frustumCulled=!1;const[c,v]=Y(s.f,s.a0,s.c0);h.matrixAutoUpdate=!1,h.matrix.makeBasis(new H(s.f.ax,0,s.f.az),new H(0,1,0),new H(s.f.cx,0,s.f.cz)),h.matrix.setPosition(c,0,v),h.renderOrder=20,o.add(h),t.push(i)}return{group:o,bind:(s,r)=>{const n=s.shadow.map;for(const f of t)f.uniforms.tShadow.value=n?n.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=r,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!n}}}async function Ec(e,o,t){const a=new e0;a.name="world";const s=yc(),r=()=>new Promise(I=>setTimeout(I,0));o(.05,"Laying the terracotta");const n=gi(_i(Li)),f=new Ne(Hi(o1),n);f.receiveShadow=!0,f.name="ground",a.add(f);{const I=new u0,N=[[1,Bt,-Te,.12],[_t.level.rampLength,Bt,.12,Te],[Bt,wt.a1,-wt.hw,wt.hw],[Tt.a0,Tt.a1+.3,-1.7,Tt.hw]],K=[],J=[];for(const[Re,Qe,lt,ft]of N){const ot=K.length/3;for(const[Je,pe]of[[Re,lt],[Qe,lt],[Qe,ft],[Re,ft]]){const[ze,Fe]=Y(Se,Je,pe);K.push(ze,Me,Fe)}J.push(ot,ot+2,ot+1,ot,ot+3,ot+2)}if(I.setAttribute("position",new pt(K,3)),I.setAttribute("normal",new pt(K.map((Re,Qe)=>Qe%3===1?1:0),3)),I.setAttribute("uv",new pt(new Array(K.length/3*2).fill(0),2)),I.setIndex(J),I.computeVertexNormals(),I.getAttribute("normal").getY(0)<0){for(let Re=0;Re<J.length;Re+=3)[J[Re+1],J[Re+2]]=[J[Re+2],J[Re+1]];I.setIndex(J),I.computeVertexNormals()}const De=new Ne(I,n);De.receiveShadow=!0,a.add(De)}await r();const u=new We,l=(I,N,K,J,ke,De,Re=De)=>{const Qe=(lt,ft,ot)=>{const[Je,pe]=Y(I,lt,ft);return[Je,ot,pe]};u.quad(Qe(N,J,De),Qe(N,ke,De),Qe(K,ke,Re),Qe(K,J,Re))},i=-1.075;l(St,0,Ft,i,.02,0,Ue);const[h,c]=Y(St,0,i),[v,p]=Y(St,Ft,i),d=[-St.cx,0,-St.cz];u.tri(u.vertex([h,0,c],d,0,0),u.vertex([v,Ue,p],d,Ft,Ue),u.vertex([v,0,p],d,Ft,0)),B0.forEach((I,N)=>l(St,I,B0[N+1]??Ft,.02,.77,Ue*(N+1)/B0.length)),a.add(Ji(s,n)),a.add(Oi(s)),a.add(Bi(s,n)),a.add(Ki(s,t.foliageDensity)),l(St,Ft,qn,-1.12,1.12,Ue);const x=(I,N=!1)=>{const K=Re=>Xe(St,...Y(bt,Re,I))[1],J=N?Lt:(-1.12-K(0))/(K(1)-K(0)),[ke,De]=Y(bt,J,I);return[ke,Ue+(N?.001:0),De]};u.quad(x(-rt),x(rt),x(rt,!0),x(-rt,!0)),l(Qt,0,Ke.end,-.64,Ke.across[0],0,.5),Ke.risers.forEach((I,N)=>l(Qt,I+Z0,Ke.risers[N+1]??Ke.end,Ke.across[0],Ke.across[1],.5*(N+1)/Ke.risers.length)),a.add(ec(s));const b=f0.find(I=>I.id==="miguel-inner");for(let I=1;I<b.pts.length;I++){const[N,K]=b.pts[I-1],[J,ke]=b.pts[I],De=vt([N,K],[J-N,ke-K]);l(De,-.07,Math.hypot(J-N,ke-K)+.07,-1.15,1.15,Ue+5e-4*I)}const w=(I,N)=>{const[K,J]=Y(gt,-.35,I);if(N)return[K,Ue+.002,J];const De=(-1.5-Xe(Pt,K,J)[1])/(gt.ax*Pt.cx+gt.az*Pt.cz);return[K+gt.ax*De,Ue,J+gt.az*De]};u.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),$n.draw(u);const m=new Ne(u.build(),n);m.receiveShadow=!0,m.name="cervantes-upper-lane",a.add(m),o(.2,"Raising the walls");const M=bc(s);M.signs.push(...cr),a.add(M.group),a.add(Ii(s,t.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const z=kc(s);a.add(z.group);const k=Pc(s,M);a.add(k.group),await r();const P=[...z.obstacles,...k.obstacles],g=(I,N)=>{const[K,J]=Xe(Se,I,N);if(K>=wt.a1-.34&&K<=Tt.a1&&Math.abs(J)<Tt.hw)return!1;const ke=K>Bt-.55?1.15:Te;let De=K>=-1.38&&K<wt.a1-.34&&Math.abs(J)<ke-.22;if(ma(K,J,.22)&&(De=!0),K>=0&&K<wt.a1&&Math.abs(J)<Te&&!De)return!1;for(const je of f0){const At=H0(je,I,N);At.d<=je.hw-.05&&At.s>=je.walk[0]&&At.s<=je.walk[1]&&(De=!0)}if(!De)for(const je of Wt)$t(je,I,N,-.22)&&(De=!0);!De&&I>_e.x0+.25&&I<_e.x1&&N>_e.z0+.25&&N<_e.z1-.25&&(De=!0),!De&&I>-137.65&&I<-119.7&&N>85.8&&N<99.3&&(De=va(I,N)||I>-137.58+Math.max(0,N-89.43)*.45&&I<-121&&N>86.3&&N<98);const[Re,Qe]=Xe(Qo,I,N);Re>=-.56&&Re<K0-.22&&Math.abs(Qe)<.31&&(De=!0);const[lt,ft]=Xe(Qt,I,N);if(lt>=0&&lt<Ke.end&&(ft<-.6||ft>Ke.across[1])&&Math.abs(ft)<1.4||lt>2.4&&lt<3.7&&Math.abs(ft)>.61&&Math.abs(ft)<1.4||(De=J1(I,N)||Kr(I,N)||Qa(I,N)||(ar(I,N)??De),Z1(I,N)||!De&&!X1(I,N))||N>89&&N<101&&I<-134&&I>-140&&(A0(I,N,Sa)||V1(I,N,Sa)<.22))return!1;const[ot,Je]=Xe(gt,I,N);if(ot>Ot-1.39&&ot<Ot-.78&&Math.abs(Je)>.8&&Math.abs(Je)<1.8||ot>-.78&&ot<.1&&Math.abs(Je)>.63&&Math.abs(Je)<1.9)return!1;const[pe,ze]=Xe(zt,I,N);if(pe>-1&&pe<.4&&Math.abs(ze)>.51&&Math.abs(ze)<3.9)return!1;const[Fe,ut]=Xe(bt,I,N);if(Math.abs(Fe-Lt+.15)<.36&&Math.abs(ut)>.9&&Math.abs(ut)<rt+.3||Fe>o0-.48&&Fe<o0+.15&&Math.abs(ut)>1.14&&Math.abs(ut)<1.94||si(I,N,.38)||oi(I,N,.38))return!1;for(const je of P)if(Math.hypot(I-je.x,N-je.z)<je.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=lc(s,M,t.foliageDensity,(I,N,K)=>za(I,N,K),k.balls);a.add(A.group);const D=Fi(A.group,s,t.foliageDensity);for(const I of A.obstacles)P.push(I);await r();const F=[];for(const I of M.lanterns.filter(N=>N.hanging)){const N=new L1(16761993,1.3,6.5,2);N.position.set(I.x,I.y-.9,I.z),N.castShadow=!1,a.add(N),F.push(N)}const U=[];{const[I,N]=Y(Se,Bt/2,0);U.push([I,N,Se.ax,Se.az,Bt/2,Te,T0,2.4]);const[K,J]=Y(bt,(Lt+o0)/2,0),[ke,De]=Y(gt,Ot/2,0);U.push([ke,De,gt.ax,gt.az,Ot/2,1.27,h0,1.5]),U.push([K,J,bt.ax,bt.az,(Lt-o0)/2,rt,h0,2.2])}Ao("covered passages",U.length,Ge.uCoverA.value.length),U.forEach((I,N)=>{Ge.uCoverA.value[N].set(I[0],I[1],I[2],I[3]),Ge.uCoverB.value[N].set(I[4],I[5],I[6],I[7])});const j=U.map(I=>({cx:I[0],cz:I[1],ax:I[2],az:I[3],halfLen:I[4]+1.2,halfWidth:I[5]+.2,height:I[6]+.2,density:.2}));{const I=wt.a0,N=Tt.a1,[K,J]=Y(Se,(I+N)/2,0);j.push({cx:K,cz:J,ax:Se.ax,az:Se.az,halfLen:(N-I)/2,halfWidth:wt.hw+.2,height:3.6,density:.18})}Ao("shaft air boxes",j.length,xt.air);const _=(I,N)=>{for(const K of U){const J=I-K[0],ke=N-K[1],De=J*K[2]+ke*K[3],Re=-J*K[3]+ke*K[2];if(Math.abs(De)<K[4]&&Math.abs(Re)<K[5]+.1)return Math.min(1,(K[4]-Math.abs(De))/2)}return 0},se=(I,N)=>{for(const ke of e1.mats){const De=I-ke.x,Re=N-ke.z,Qe=Math.cos(ke.angle),lt=Math.sin(ke.angle);if(Math.abs(Qe*De+lt*Re)<ke.along&&Math.abs(-lt*De+Qe*Re)<ke.across)return"pebble"}const[K,J]=Xe(Se,I,N);if(ma(K,J)&&Math.abs(J)>Te)return"tile";if(K>0&&K<1.65&&J>.12&&J<Te)return"rubber";for(const ke of Wt)if($t(ke,I,N)&&ke.kind===2)return"glaze";if(Qa(I,N)&&In(I,N)[0]>=.15)return"tile";if(va(I,N)||N>85&&I>-139)return"deck";for(const ke of f0)if(H0(ke,I,N).d<ke.hw&&ke.kind===2)return"glaze";return"tile"},re=Tc([{f:Se,a0:.2,a1:Bt,c0:-Te+.05,c1:Te-.05,y0:Me+.1,y1:T0-.1,n:1400},{f:Se,a0:Bt,a1:Tt.a1,c0:-1.7,c1:Tt.hw,y0:Me+.1,y1:3.3,n:1600}]);a.add(re.group),e.add(a),o(1,"Ready");const Q=[...A.emitters,{x:wa[0],z:wa[1],kind:"pool"},{x:ga[0],z:ga[1],kind:"pool"}];return{group:a,sections:D,mats:s,arch:M,walkable:g,groundY:On,surfaceAt:se,coverAt:_,airs:j,lights:F,emitters:Q,motes:re}}const Cc=2.1,yn=3.8,Gc=.75;class qc{constructor(o){he(this,"x",0);he(this,"z",0);he(this,"yaw",0);he(this,"pitch",0);he(this,"eye",1.62);he(this,"y",0);he(this,"vx",0);he(this,"vz",0);he(this,"phase",0);he(this,"crouchT",0);he(this,"yawVel",0);he(this,"dip",0);he(this,"lastGround",0);he(this,"onStep",null);he(this,"speed",0);this.env=o}teleport(o,t,a,s,r){this.x=o,this.z=t,this.yaw=a*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,t,a){var k;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=t.crouch?Gc:t.run?yn:Cc,n=Math.sin(this.yaw),f=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let i=n*t.move.y+u*t.move.x,h=f*t.move.y+l*t.move.x;const c=Math.hypot(i,h);c>1&&(i/=c,h/=c);const v=i*r,p=h*r,d=c>.01?7:9;this.vx+=(v-this.vx)*Math.min(1,o*d),this.vz+=(p-this.vz)*Math.min(1,o*d);const x=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<w;P++){const g=this.vx*o/w,A=this.vz*o/w,D=this.x+g,F=this.z+A;this.env.walkable(D,F)?(this.x=D,this.z=F):this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,F)?(this.z=F,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-x,this.z-b);this.speed=o>0?m/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((k=this.onStep)==null||k.call(this,this.speed))}apply(o,t,a){const s=this.eye-(this.eye-1.05)*this.crouchT,r=t,n=Math.min(1,this.speed/yn),f=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),l=Math.sin(a*1.6)*.004*r,i=Math.cos(this.yaw),h=Math.sin(this.yaw);o.position.set(this.x+i*u,this.y+s+f+l-this.dip*r,this.z+h*u),o.rotation.order="YXZ";const c=bs.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,c)}}function Mn(e,o,t=!1){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);let f=0,u=0,l=0;for(let i=0;i<a;i++){const h=Math.random()*2-1;t?(f=.99765*f+h*.099,u=.963*u+h*.2965,l=.57*l+h*1.0526,n[i]=(f+u+l+h*.1848)*.18):n[i]=h}}return s}function Sn(e,o,t){const a=Math.floor(e.sampleRate*o),s=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=s.getChannelData(r);for(let f=0;f<a;f++){const u=f/e.sampleRate;n[f]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const f of t){const u=Math.floor((f+r*.0031)*e.sampleRate);u<a&&(n[u]+=.6*(1-f/o))}}return s}class Ic{constructor(o){he(this,"ctx",null);he(this,"master");he(this,"dry");he(this,"wetIn");he(this,"wetOut");he(this,"passageSend");he(this,"courtSend");he(this,"noise");he(this,"pink");he(this,"cicadas",[]);he(this,"pools");he(this,"poolGain");he(this,"poolPanner");he(this,"outside");he(this,"nextSong",0);he(this,"nextVoice",0);he(this,"birds");he(this,"whistle");he(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Mn(t,3),this.pink=Mn(t,6,!0);const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(a).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=t.createConvolver();r.buffer=Sn(t,.75,[.009,.018,.027,.041,.055]);const n=t.createConvolver();n.buffer=Sn(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=t,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,t,a,s=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=s,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=t,n.positionZ.value=a,n}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const f=o.createOscillator();f.frequency.value=.07;const u=o.createGain();u.gain.value=.009,f.connect(u).connect(n.gain),f.start(),s.connect(r).connect(n).connect(this.outside)}for(const[s,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=750,f.Q.value=-3;const u=o.createGain();u.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/r;const i=o.createGain();i.gain.value=.022,l.connect(i).connect(u.gain);const h=o.createGain();h.gain.value=420,l.connect(h).connect(f.frequency),l.start(),this.loop(this.pink,n).connect(f).connect(u).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,a=[];for(const s of t)a.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&a.push(s);for(const s of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const f=o.createGain();f.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=o.createGain();l.gain.value=.5,u.connect(l).connect(f.gain),u.start();const i=o.createGain();i.gain.value=0;const h=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(n).connect(f).connect(i).connect(h),h.connect(this.dry),h.connect(this.wetIn),this.cicadas.push({g:i,p:h,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const f=o.createGain();f.gain.value=300,n.connect(f).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const a=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(h=>{const c=Math.hypot(o-h.x,t-h.z);return c>5&&c<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const f=this.panner(n.x,4.4,n.z,8,.65);f.connect(this.outside);const u=.91+Math.random()*.18;let l=a.currentTime+.04;const i=(h,c,v,p,d)=>{const x=a.createOscillator();x.setPeriodicWave(this.whistle);const b=h*(.9+Math.random()*.2);x.frequency.setValueAtTime(c*u,l),x.frequency.exponentialRampToValueAtTime(v*u,l+b*.32),x.frequency.exponentialRampToValueAtTime(p*u,l+b*.86),x.frequency.exponentialRampToValueAtTime(p*u*.92,l+b);const w=a.createGain();w.gain.setValueAtTime(0,l);const m=d*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(m,l+.012),w.gain.exponentialRampToValueAtTime(m*.65,l+b*.62),w.gain.linearRampToValueAtTime(0,l+b),x.connect(w).connect(f),x.start(l),x.stop(l+b),l+=b+.008+Math.random()*.014};if(!s)i(.19,1740,2310,2100,.021),i(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,i(.13,1470,1690,2590,.019),Math.random()<.7&&i(.15,2610,2490,1780,.014);else{i(.095,2980,3550,2460,.012),l+=.1;const h=3+Math.floor(Math.random()*4);for(let c=0;c<h;c++){const v=3420-c*95;i(.062,v,v*1.15,v*.75,.012-c*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,a){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,n=s.createBufferSource();n.buffer=this.noise;const f=s.createBiquadFilter(),u=s.createBiquadFilter(),l=s.createGain(),i=(a?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let h=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,h=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,h=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,h=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,h=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,h=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.32*i,r+.004),l.gain.exponentialRampToValueAtTime(.001,r+h),n.playbackRate.value=.94+Math.random()*.12,n.connect(f).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),n.start(r,Math.random()*2,h+.02),o==="pebble")for(let c=1;c<3;c++){const v=s.createBufferSource();v.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,r+c*.025),p.gain.linearRampToValueAtTime(.12*i,r+c*.025+.003),p.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),v.connect(f),v.connect(p).connect(this.dry),v.start(r+c*.025,Math.random()*2,.05)}}update(o,t,a,s,r,n){if(!this.ctx)return;const f=this.ctx,u=f.listener,l=f.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,l,.05),u.positionY.setTargetAtTime(t,l,.05),u.positionZ.setTargetAtTime(a,l,.05),u.forwardX.setTargetAtTime(Math.sin(s),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),l,.3),this.cicadas.forEach((c,v)=>{const p=Math.max(0,Math.sin(n*(.09+v*.013)+v*2.1));c.g.gain.setTargetAtTime(.019*p*p*(1-.6*r),l,.5)});let i=1/0,h;for(const c of this.pools){const v=Math.hypot(o-c.x,a-c.z);v<i&&(i=v,h=c)}h&&(this.poolPanner.positionX.value=h.x,this.poolPanner.positionZ.value=h.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-i/14),l,.4),this.outside.gain.setTargetAtTime(1-r*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,a)}}const i1=vt([-100.46,74.56],[45.08,-26.42]),Rc=(e,o)=>Y(i1,e,o),Zc=(e,o)=>Xe(i1,e,o),_c={x0:-125,x1:-46,z0:38,z1:154};function mo(e,o,t,a,s,r,n){const[f,u]=Rc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:u,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const fs=[mo("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),mo("E2A","Eva · pool gate",2504,.045,0,239.6,-12),mo("E2B","Eva · bench",2727,38.4,0,235,-20),mo("E2C","Teodoro · inland",2493,0,40,329.6,-15),mo("E2D","Eva · paving",2732,18.8,0,218,-45),mo("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[us,kn]=p1.find(e=>e.id==="jorge").points,Wc=vt([us[0],us[1]],[kn[0]-us[0],kn[1]-us[1]]),Lc=(e,o)=>Y(Wc,e,o),Fc={x0:-140,x1:-15,z0:100,z1:198};function go(e,o,t,a,s,r,n,f){const[u,l]=Lc(a,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:l,yaw:r,pitch:n,fov:62,note:f}}const ds=[go("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),go("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),go("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),go("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),go("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),go("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],jc=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Nc=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Vc={x0:-130,x1:49,z0:90,z1:245},ps=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Nc,...jc],nt=e=>document.getElementById(e);function Ro(e,o){nt("loader-bar").style.width=Math.round(e*100)+"%",nt("loader-text").textContent=o}function Aa(e){const o=nt("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",nt("loader").hidden=!0}const Uc=()=>new Promise(e=>requestAnimationFrame(()=>e()));function $c(e,o){if($t(Wt[1],e,o)||$t(Wt[2],e,o))return"Calle Elena · covered walkway";if($t(Wt[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>_e.x0&&e<_e.x1&&o>_e.z0&&o<_e.z1)return"North pool";let t="",a=9;for(const s of f0){const r=H0(s,e,o).d;r<a&&(a=r,t=s.name)}return t}async function Bc(){var ve;const e=gr(),o=ps.find(G=>{var W;return G.id===((W=e.cam)==null?void 0:W.toUpperCase())}),t=fs.find(G=>{var W;return G.id===((W=e.cam)==null?void 0:W.toUpperCase())}),a=ds.find(G=>{var W;return G.id===((W=e.cam)==null?void 0:W.toUpperCase())}),s=t?fs[0]:a?ds[0]:o?ps[0]:pa[0];!t&&!o&&!a&&ji();{const G=new URLSearchParams(location.search);G.get("el")&&(So.el=Number(G.get("el"))),G.get("az")&&(So.az=Number(G.get("az")))}Go&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=nt("view"),n=new pn(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:Go&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=pn.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let f;try{f=new Lr(r,()=>n.value)}catch(G){Aa("WebGL 2 is required. "+G.message);return}if(!f.caps.webgl2||!f.caps.halfFloat){Aa("This browser lacks WebGL 2 with half-float render targets.");return}f.debug=e.debug;const u=f.renderer,l=new Ta,i=new F1(62,16/9,.05,400);l.add(i),Ro(.05,"Lighting the sky");const h=new Br(u);l.add(h.dome);const c=new j1(16777215,1);c.castShadow=!0,l.add(c,c.target),f.sun=c;const v=new N1(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),i.add(v,v.target);let p=s.shafts??1;f.viewEV=s.ev??0;let d=en(n.value.time);const x=()=>{d=en(n.value.time),c.color.copy(d.colour),c.intensity=Ge.uSunIntensity.value,f.sunColor.copy(d.colour).multiplyScalar(Ge.uSunIntensity.value/7),f.shaftGain=(n.value.time==="golden"?3.45:1)*p,f.flare=n.value.time==="midday"?.5:1,Ni(c,d.dir,ao[n.value.quality].shadowSize,t?_c:a?Fc:o&&Vc),u.shadowMap.needsUpdate=!0,h.refreshEnvironment(l);const G=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),W=Ge.uSunIntensity.value*Math.pow(G,.6)*.42*(1+.9*Ge.uSkyWarm.value);Ge.uGroundBounce.value.setRGB(d.colour.r*.4*W,d.colour.g*.26*W,d.colour.b*.17*W)},b=ao[n.value.quality];f.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),m=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[G,W]=m();f.fit(G,W,e.w?1:w()),i.aspect=G/W,i.fov=G<W?78:62,i.updateProjectionMatrix()};M(),x(),Ro(.15,t?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await Uc();const z=t||a||o?null:Vi().catch(G=>(console.warn("Miguel banana unavailable",G),null)),k=t?(await Us(async()=>{const{buildEva:G}=await import("./index-s-YDHA4y.js");return{buildEva:G}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(l):a?(await Us(async()=>{const{buildJorge:G}=await import("./index-BLU6Gd7I.js");return{buildJorge:G}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(l):o?await(await Us(async()=>{const{buildCoast:G}=await import("./index-DjO7ikOO.js");return{buildCoast:G}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(l):await Ec(l,(G,W)=>Ro(.15+.7*G,W),b),P=await z;P&&((ve=k.group.getObjectByName("W1"))==null||ve.add(P)),f.setAirBoxes(k.airs),u.shadowMap.needsUpdate=!0;const g=new qc({walkable:k.walkable,groundY:k.groundY});function A(G=!1){var W;(W=k.sections)!=null&&W.update(g.x,g.z,G)&&(u.shadowMap.needsUpdate=!0)}const D=new Ic(k.emitters);D.setEnabled(n.value.sound);const F=t??a??o??mr(e.cam),U=(G,W=!0)=>{g.teleport(G.x,G.z,G.yaw,G.pitch,G.y),A(!0);const de=G.time??"golden";W&&(f.viewEV=G.ev??0);const ge=G.sunEl??NaN,oe=G.sunAz??NaN,we=W?G.warm??0:Ge.uSkyWarm.value,y=!(Object.is(V0.el,ge)&&Object.is(V0.az,oe))||we!==Ge.uSkyWarm.value;if(Ge.uSkyWarm.value=we,W&&(p=G.shafts??1,f.shaftGain=(n.value.time==="golden"?3.45:1)*p,V0.el=ge,V0.az=oe),W&&(!e.time&&n.value.time!==de||y)){e.time||(n.value.time=de),x();const T=document.getElementById("s-time");T&&(T.value=de)}if(f.glareWorld=null,f.glareAmt=0,W&&G.glare){g.apply(i,0,0),i.updateMatrixWorld();const q=new H(G.glare[0]*2-1,G.glare[1]*2-1,.5).unproject(i).sub(i.position).normalize();f.glareWorld=i.position.clone().addScaledVector(q,11),f.glareAmt=G.glare[2]}const S=nt("compare");S.src="photos-ref/"+G.photo+".jpg"};U(F??s,!!F),g.apply(i,0,0),Ro(.92,"Compiling shaders"),await u.compileAsync(l,i),Ro(1,"Ready"),nt("loader").hidden=!0;let j=e.autostart||!e.hud?"play":"title",se=!!F&&(!e.hud||e.autostart)&&!e.hud;const re=new Set,Q={move:new kt,run:!1,crouch:!1,lookDX:0,lookDY:0};let I=!1,N=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},J={id:-1,x:0,y:0};let ke=!1,De=0,Re=0;const Qe=.0022,lt=nt("hud"),ft=nt("panel"),ot=nt("title"),Je=G=>{const W=nt("toast");W.textContent=G,W.classList.add("show"),clearTimeout(Je.h),Je.h=window.setTimeout(()=>W.classList.remove("show"),1800)},pe=G=>{j=G,ot.hidden=G!=="title",lt.hidden=G==="title"||!e.hud,ft.hidden=G!=="pause",G!=="play"&&document.pointerLockElement&&document.exitPointerLock()};pe(j);const ze=()=>{j==="play"&&n.value.sound&&D.start()};window.addEventListener("click",ze),window.addEventListener("pointerdown",ze),window.addEventListener("touchend",ze,{passive:!0});const Fe=()=>{if(!(Go||!e.hud))try{const G=r.requestPointerLock();G&&typeof G.catch=="function"&&G.catch(()=>{})}catch{}};nt("explore").addEventListener("click",()=>{se=!1,pe("play"),Fe()});const ut=()=>pe("pause");nt("title-gear").addEventListener("click",ut),nt("btn-pause").addEventListener("click",ut),nt("panel-close").addEventListener("click",()=>pe(ot.hidden||j!=="title"?"play":"title")),nt("btn-resume").addEventListener("click",()=>{pe("play"),Fe()}),nt("btn-restart").addEventListener("click",()=>{U(s),pe("play"),Fe(),Je(t?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!Go&&pe("pause")}),r.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&Fe()}),window.addEventListener("keydown",G=>{var W,de;G.repeat||ze(),re.add(G.code),G.code==="Escape"&&(j==="pause"?(pe("play"),Fe()):j==="play"&&pe("pause")),j==="play"&&(G.code==="KeyF"&&!G.shiftKey&&(n.set("flashlight",!n.value.flashlight),Je(n.value.flashlight?"Torch on":"Torch off")),G.code==="KeyF"&&G.shiftKey&&((de=(W=document.documentElement).requestFullscreen)==null||de.call(W)),G.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Je(n.value.bounce?"Bounced light on":"Bounced light off")),G.code==="KeyC"&&(I=!I),G.code==="KeyP"&&C())}),window.addEventListener("keyup",G=>re.delete(G.code)),window.addEventListener("blur",()=>re.clear()),document.addEventListener("mousemove",G=>{j==="play"&&(document.pointerLockElement===r?(Q.lookDX+=G.movementX*Qe,Q.lookDY+=G.movementY*Qe):ke&&(Q.lookDX+=(G.clientX-De)*Qe*1.4,Q.lookDY+=(G.clientY-Re)*Qe*1.4,De=G.clientX,Re=G.clientY))}),r.addEventListener("mousedown",G=>{ke=!0,De=G.clientX,Re=G.clientY}),window.addEventListener("mouseup",()=>ke=!1);const je=nt("stick"),At=je.querySelector("i");je.addEventListener("touchstart",G=>{const W=G.changedTouches[0],de=je.getBoundingClientRect();K.id=W.identifier,K.cx=de.left+de.width/2,K.cy=de.top+de.height/2,K.x=(W.clientX-K.cx)/(de.width/2),K.y=(W.clientY-K.cy)/(de.height/2),G.preventDefault()},{passive:!1});const Et=G=>{for(const W of Array.from(G.changedTouches))if(W.identifier===K.id){const de=je.getBoundingClientRect();let ge=(W.clientX-K.cx)/(de.width/2),oe=(W.clientY-K.cy)/(de.height/2);const we=Math.hypot(ge,oe);we>1&&(ge/=we,oe/=we),K.x=ge,K.y=oe,At.style.transform="translate("+ge*34+"px,"+oe*34+"px)"}else W.identifier===J.id&&(Q.lookDX+=(W.clientX-J.x)*.0048,Q.lookDY+=(W.clientY-J.y)*.0048,J.x=W.clientX,J.y=W.clientY);G.preventDefault()},qt=G=>{for(const W of Array.from(G.changedTouches))W.identifier===K.id&&(K.id=-1,K.x=K.y=0,At.style.transform=""),W.identifier===J.id&&(J.id=-1)};r.addEventListener("touchstart",G=>{if(j!=="play")return;const W=G.changedTouches[0];J.id<0&&(J.id=W.identifier,J.x=W.clientX,J.y=W.clientY),G.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Et,{passive:!1}),window.addEventListener("touchend",qt),window.addEventListener("touchcancel",qt),nt("btn-crouch").addEventListener("click",()=>I=!I),nt("btn-run").addEventListener("click",()=>{N=!N,nt("btn-run").classList.toggle("on",N)}),nt("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const at=[["exposure",G=>(G>=0?"+":"")+G.toFixed(1)+" EV"],["bodycam",G=>Math.round(G*100)+"%"],["motion",G=>Math.round(G*100)+"%"],["sharpness",G=>Math.round(G*100)+"%"]];for(const[G,W]of at){const de=nt("s-"+G),ge=nt("o-"+G);de.value=String(n.value[G]),ge.textContent=W(Number(de.value)),de.addEventListener("input",()=>{n.set(G,Number(de.value)),ge.textContent=W(Number(de.value))})}const Be=nt("s-quality"),Ct=()=>Be.querySelectorAll("button").forEach(G=>G.classList.toggle("on",G.dataset.q===n.value.quality));Ct(),Be.querySelectorAll("button").forEach(G=>G.addEventListener("click",()=>{const W=G.dataset.q;n.set("quality",W),f.setQuality(ao[W]),M(),x(),Ct(),Je(ao[W].label)}));const c0=nt("s-time");c0.value=n.value.time,c0.addEventListener("change",()=>{n.set("time",c0.value),x()});const Yt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[G,W]of Yt){const de=nt(G);de.checked=!!n.value[W],de.addEventListener("change",()=>n.set(W,de.checked))}n.on((G,W)=>{for(const[de,ge]of Yt)ge===W&&(nt(de).checked=!!G[ge]);W==="sound"&&(D.setEnabled(G.sound),G.sound&&D.start())});const x0=nt("photo-views");for(const G of[...pa,...ps,...ds,...fs]){const W=document.createElement("button");W.innerHTML="<b>"+G.id+"</b>"+G.label,W.title=G.note+" ("+G.photo+")",W.addEventListener("click",()=>{if(fs.includes(G)!==!!t||ps.includes(G)!==!!o||ds.includes(G)!==!!a){const de=new URL(location.href);de.searchParams.set("cam",G.id),location.assign(de);return}U(G),pe("play"),Fe()}),x0.appendChild(W)}const ht=nt("t-compare");ht.addEventListener("change",()=>nt("compare").hidden=!ht.checked);const C=()=>{f.render(l,i,{time:performance.now()/1e3,dt:1/60});const G=r.toDataURL("image/jpeg",.92),W=document.createElement("a"),de=new Date,ge=oe=>String(oe).padStart(2,"0");W.download="villacana-"+de.getFullYear()+"-"+ge(de.getMonth()+1)+"-"+ge(de.getDate())+"T"+ge(de.getHours())+"-"+ge(de.getMinutes())+"-"+ge(de.getSeconds())+".jpg",W.href=G,W.click(),Je("Still saved")};nt("btn-save").addEventListener("click",C),window.addEventListener("resize",M);let $=performance.now(),Z=0,ee=0,ce=0,te=0,ae="",fe=0;const ue={camera:i,pipeline:f,scene:l,store:n,world:k,player:g,frames:0,fps:0,openPanel:ut,goHero:U};window.__pilot=ue;const le=G=>{const W=Math.min(.1,(G-$)/1e3);$=G;const de=G/1e3;Ge.uTime.value=de;const ge=n.value;if(Ge.uBounce.value+=((ge.bounce?1:0)-Ge.uBounce.value)*Math.min(1,W*6),v.intensity=ge.flashlight?14:0,j==="play"&&!se){const oe=we=>re.has(we)?1:0;Q.move.set(oe("KeyD")-oe("KeyA")+K.x,oe("KeyW")+oe("ArrowUp")-oe("KeyS")-oe("ArrowDown")-K.y),Q.lookDX+=(oe("ArrowRight")-oe("ArrowLeft"))*W*1.8,Q.run=re.has("ShiftLeft")||re.has("ShiftRight")||N||Math.hypot(K.x,K.y)>.95,Q.crouch=I,g.update(W,Q,ge.motion)}else j==="title"&&(Q.lookDX=Math.sin(de*.15)*6e-4,Q.lookDY=0,Q.move.set(0,0),g.update(W,Q,ge.motion));if(Q.lookDX=0,Q.lookDY=0,g.apply(i,se?0:ge.motion,de),A(),h.follow(i),D.update(i.position.x,i.position.y,i.position.z,g.yaw,k.coverAt(g.x,g.z),de),j==="play"&&e.hud){const oe=t?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":$c(g.x,g.z);oe!==ae&&(ae=oe,fe=de,nt("place").textContent=oe),nt("place").style.opacity=de-fe<3.5?"1":"0"}k.motes.group.visible=ge.shafts,k.motes.bind(c,f.height/(2*Math.tan(i.fov*Math.PI/360))),f.render(l,i,{time:de,dt:W}),Z++,te++,ce+=W,ce>1&&(ee=te/ce,te=0,ce=0),ue.frames=Z,ue.fps=Math.round(ee),requestAnimationFrame(le)};g.onStep=G=>D.step(k.surfaceAt(g.x,g.z),G,Q.crouch),requestAnimationFrame(le)}Bc().catch(e=>Aa(String(e&&e.message?e.message:e)));export{We as M,i1 as a,Tc as b,Wc as c,Lc as d,Fn as e,Sc as f,yc as g,A0 as h,V1 as i,Zc as l,Ye as m,Wa as p,dt as r,Xe as t,Gt as x};
