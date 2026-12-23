const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Cbit4amu.js","./asset-Bs08ZrUl.js","./RoundedBoxGeometry-Cu98pNIq.js","./skeleton-DFbt8Vyp.js","./materials-CQ5uf7l1.js","./materials-C-TGnGPh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BDdoJOjC.js","./junction_lawns-VMulb-x5.js","./index-BX1hqV6x.js","./jorge-lane-Fvfu3crW.js","./pool-levels-BV4iup9R.js","./index-Cacp6WFu.js","./smooth-path-DaC1TXw_.js","./paseo-details-BtMJPPQA.js","./catalog-C1uKVPG_.js"])))=>i.map(i=>d[i]);
var Ti=Object.defineProperty;var qi=(e,o,s)=>o in e?Ti(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Be=(e,o,s)=>qi(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Ar,a as u0,g as mn,l as Gi,c as js,p as yo,t as Da,m as fn,d as es,e as d1,n as no,w as U0,f as Gn,h as T0,G as Di,i as p1,j as Bn,k as ps,o as B1,s as _i,_ as Ua}from"./middle_pool-BDdoJOjC.js";import{V as Mo,C as lt,b as N,D as ji,R as _1,H as _a,B as zo,F as q0,O as Wi,S as j1,M as t0,c as W1,W as Er,L as Yn,d as H0,e as O0,U as u1,A as Ci,f as Li,g as Ri,N as Fi,h as Ni,P as Vi,i as $i,j as Ui,I as Xo,k as Oi,l as Hi,m as Bi,n as Yi,o as ja,p as Ir,q as Tr,r as Xi,s as Ki,t as Go,G as Fo,u as Wa,v as Wt,w as Y1,a as Zi,x as Ws,y as C1,Q as ws,z as as,E as qr,J as Ji,K as Qi,T as L1,X as Eo,Y as ms,Z as Gr,_ as m1,$ as Fn,a0 as go,a1 as No,a2 as ec,a3 as tc,a4 as oc,a5 as X1,a6 as Js,a7 as Ts,a8 as Dr,a9 as _r,aa as sc,ab as nc,ac,ad as rc,ae as ic,af as cc}from"./asset-Bs08ZrUl.js";import{c as oo,a as Ca,d as K1,b as Oa,e as xs,l as Z1,f as lc,g as ba}from"./junction_lawns-VMulb-x5.js";function ya(e){let o=0;for(let s=0;s<e.length;s++){const a=e[s],t=e[(s+1)%e.length];o+=a[0]*t[1]-t[0]*a[1]}return o/2}function is(e,o,s){let a=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const n=s[t][0],l=s[t][1],p=s[r][0],f=s[r][1];l>o!=f>o&&e<(p-n)*(o-l)/(f-l)+n&&(a=!a)}return a}function jr(e,o,s,a,t,r){const n=t-s,l=r-a,p=n*n+l*l;let f=p>0?((e-s)*n+(o-a)*l)/p:0;return f=Math.max(0,Math.min(1,f)),Math.hypot(e-(s+f*n),o-(a+f*l))}function J1(e,o,s){let a=1/0;for(let t=0;t+1<s.length;t++)a=Math.min(a,jr(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return a}function hc(e){let o=1/0,s=1/0,a=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),a=Math.max(a,r[0]),t=Math.max(t,r[1]);return[o,s,a,t]}function z0(e,o){const s=Math.hypot(o[0],o[1]),a=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:a,az:t,cx:-t,cz:a}}function zt(e,o,s){const a=o-e.ox,t=s-e.oz;return[a*e.ax+t*e.az,a*e.cx+t*e.cz]}function oe(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Zn=(e,o,s)=>Math.max(o,Math.min(s,e)),To={axis:Ar.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},g0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:u0.end,stoneFrom:u0.across[0]}},Q1={along:8*g0.ramp.pitch-g0.gate,across:2*g0.ramp.pitch-(g0.ramp.crossPhase+1.5*g0.ramp.pitch)},Pe=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:er,apron:Ha,lane:Ba}=To,Wr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${er.along.map(Pe)}));
  vec2 d = p - vec2(${er.origin.map(Pe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Pe(To.crossing)};
  pitch = apron ? ${Pe(Ha.pitch)} : ${Pe(Ba.pitch)};
  edge = (apron ? ${Pe(Ha.edge)} : ${Pe(Ba.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Pe(To.slot)} : ${Pe(To.crossing)}),
              w.y + (apron ? ${Pe(Ha.crossPhase)} : ${Pe(Ba.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Pe(To.slot)}) < ${Pe(To.slotHalfBand)}
      || abs(w.x-${Pe(To.crossing)}) < ${Pe(To.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:tr,ramp:fc,porch:or}=g0,dc=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Pe(tr.phase)},0.);
  vec2 landing = (p + vec2(${Pe(Q1.along)},${Pe(Q1.across)}))
                  * (${Pe(tr.pitch)}/${Pe(fc.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Pe(or.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Pe(or.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Cr=`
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
`,Hs=z0(To.axis.origin,To.axis.along),ss=(e,o)=>zt(Hs,e,o),ko=(e,o)=>oe(Hs,e,o),Lr=30,pc=z0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),R1=e=>oe(pc,Lr,-e),La=ss(...R1(0))[0],vn=[[2,.85],[6.4,.95],[To.slot,.57],[To.crossing,.57],[La,.6]];function dn(e){for(let o=1;o<vn.length;o++){const[s,a]=vn[o-1],[t,r]=vn[o];if(e<=t)return a+(r-a)*Math.max(0,(e-s)/(t-s))}return .6}function uc(e,o){const[s,a]=ss(e,o);return s>=2&&s<La&&Math.abs(a)<1.15?dn(s):void 0}function mc(e,o){const[s,a]=ss(e,o);return s>=2.2&&s<La+.35&&Math.abs(a)<(s<=11.45?.78:.69)}function v1(e,o){const[s,a]=ss(e,o);return s<25.6&&Math.abs(a)<2.3}function vc(e,o){const[s,a]=ss(e,o);return s>14&&s<25.7&&a>0&&a<2.25}function gc(e,o){const[s,a]=ss(e,o);return a>0&&a<1.25&&(Math.abs(s-17.48)<.93&&a>.67||Math.abs(s-22.83)<.86&&a>.54)}function ho(e){const o=e.map(s=>s.length);return()=>e.forEach((s,a)=>{s.length=o[a]})}const qs={x:-170.47,z:63.99,turn:-45,soil:.6},Nn=93.6,Dn=Nn-Ca.end,d0=-.27,_n=-Ca.across[0],Vs=Ca.risers.map(e=>Nn-e),pn=71.7,Ra=123;function ln(e,o){return o<_n?d0*Vs.filter(s=>e>s).length/Vs.length:d0*Zn((e-Dn)/Ca.end,0,1)}function wc(e,o){const[s,a]=ss(e,o);if(s>=pn&&s<=Ra&&Math.abs(a)<=.95)return ln(s,a);if(s>=94.6&&s<=96.6&&a>=-2&&a<-.95)return d0}function xc(e,o){const[s,a]=ss(e,o);return s>=64&&s<Ra-.35&&Math.abs(a)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&a>-1.76&&a<0}function Ya(e,o){const[s,a]=ko(e,o);return{x:s,z:a}}const bc=[[26,-.45,1.5],[29.7,-.45,1.5]],Ss=z0(mn.center,mn.forward),bs=(e,o)=>oe(Ss,e,o),Rr=(e,o)=>zt(Ss,e,o),{beds:yc,openings:Mc,doorway:Xa,paving:g1}=Gi,w1=[...g1.sections,...bc],gn=w1.slice(1).flatMap(([e,o,s],a)=>{const[t,r,n]=w1[a];return t<e?[{a:t,b:e,l:r,r:o,t:n,s}]:[]});function sr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,a]=Rr(e,o),t=.23;if(s<-7.6||s>w1.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(a)<mn.opening/2-t;const r=gn.find(l=>s<=l.b),n=(s-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+t&&a<r.t+(r.s-r.t)*n-t}const Fr=Mc.map(e=>{const[o,s]=e.facade,a=s[0]-o[0],t=s[1]-o[1],r=z0(o,[a,t]);return{...e,frame:r,mid:Math.hypot(a,t)*e.at}}),to=z0([...g0.origin],[...g0.along]),J0=g0.end,jn=[0,10,18,20.78,22.212226,23.61,29.5,J0],Co=e=>-.88552083*Math.max(0,(e-29.5)/(J0-29.5)),cs=(e,o=0)=>oe(to,e,o+Co(e)),Ka=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(g0.gate-g0.ramp.end)/13.2];function P0(e){const o=Math.max(1,jn.findIndex(s=>s>=e));return Ka[o-1]+(Ka[o]-Ka[o-1])*(e-jn[o-1])/(jn[o]-jn[o-1])}function Fa(e,o){const[s,a]=zt(to,e,o);return[s,a-Co(s)]}function zc(e,o){const[s,a]=Fa(e,o);if(Math.abs(s-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(s>=-1e-7&&s<=J0&&Math.abs(a)<=1)return P0(s)}function kc(e,o){const[s,a]=Fa(e,o);if(!(s<-.5||s>J0||Math.abs(a)>1.5))return Math.abs(s-22.212226)<.77&&a<-.74?!0:s>=-1e-7&&Math.abs(a)<(s>J0-.45?.61:.77)}const Sc=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,a])=>[[e,s],[o,s],[o,a],[e,a]].map(([t,r])=>oe(to,t,r)));function Pc(e,o){const[s,a]=zt(to,e,o);return s>11&&s<34.6&&a>-4.2&&a<5.4}const Ac=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,a,t])=>{const[r,n]=cs(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:n,yaw:Number(s),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ec=[{s:11.45,c:-2.34,y:2.29,nx:-to.ax,nz:-to.az},{s:26.68,c:1.04,y:2.03,nx:-to.cx,nz:-to.cz}].map(({s:e,c:o,y:s,nx:a,nz:t})=>{const[r,n]=oe(to,e,o);return{x:r,y:s,z:n,nx:a,nz:t,w:.69,text:"CALLE EVA"}}),Wn={x0:-186,x1:-117,z0:10,z1:126},Ic={x0:-250,x1:-100,z0:-20,z1:140},Tc=36.4552,qc=-5.05,[Gc,Dc]=bs(-1.45,0),[_c,jc]=bs(12,.14),x1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Ac,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ya(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ya(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ya(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Gc,z:Dc,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:_c,z:jc,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function Wc(e){if(!e)return null;const o=e.toUpperCase();return x1.find(s=>s.id===o)??null}const Bs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},aa={grain:.019,halo:.032,fringe:0,distort:.103},nr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Cc(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),a=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Bs?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const En=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ra(){const e=new ji(new Uint16Array(4),1,1,1);return e.format=_1,e.type=_a,e.needsUpdate=!0,e}const Xt={uTime:{value:0},uSunDir:{value:new N(0,1,0)},uSunColor:{value:new lt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new lt(.8,.6,.4)},uSkyZenith:{value:new lt(.1,.2,.4)},uSkyMid:{value:new lt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new lt(1,.5,.2)},uSkyGround:{value:new lt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ra()},uProbeB:{value:ra()},uProbeC:{value:ra()},uProbeD:{value:ra()},uProbeOrigin:{value:new N(0,0,0)},uProbeSize:{value:new N(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Mo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Mo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Mo(0,0,-100,1))},uGroundBounce:{value:new lt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new Mo(0,0,0,0))},uSkyWarm:{value:0}},F1=new zo;F1.setAttribute("position",new q0([-1,-1,0,3,-1,0,-1,3,0],3));F1.setAttribute("uv",new q0([0,0,2,0,0,2],2));const Lc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Jn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Rc=new Wi(-1,1,1,-1,0,1),Nr=new j1,N1=new t0(F1,void 0);N1.frustumCulled=!1;Nr.add(N1);function ts(e,o,s={}){return new W1({vertexShader:Lc,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function os(e,o,s){N1.material=o,e.setRenderTarget(s),e.render(Nr,Rc)}function hs(e,o,s={}){return new Er(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:_a,format:_1,minFilter:Yn,magFilter:Yn,depthBuffer:!1,generateMipmaps:!1,...s})}const Fc=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Jn}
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
}`,Nc=`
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
}`;class Vc{constructor(o,s){Be(this,"rt");Be(this,"tmp");Be(this,"gtao");Be(this,"blur");Be(this,"frame",0);this.rt=hs(o,s,{type:u1}),this.tmp=hs(o,s,{type:u1}),this.gtao=ts(Fc,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new O0},uProj:{value:new O0},uRes:{value:new H0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=ts(Nc,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new H0(1/o,1/s)},uProjInv:{value:new O0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,a,t){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,os(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(s.projectionMatrixInverse),os(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const $c=`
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
}`,Uc=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Oc{constructor(o,s){Be(this,"down",[]);Be(this,"up",[]);Be(this,"downMat");Be(this,"upMat");Be(this,"levels",5);this.downMat=ts($c,{tSrc:{value:null},uTexel:{value:new H0},uClamp:{value:40}}),this.upMat=ts(Uc,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new H0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const t=Math.pow(2,a+1);this.down.push(hs(o/t,s/t)),this.up.push(hs(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,a,t){let r=s,n=a,l=t;for(let c=0;c<this.levels;c++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/l),os(o,this.downMat,this.down[c]),r=this.down[c].texture,n=this.down[c].width,l=this.down[c].height;let p=this.down[this.levels-1].texture,f=this.down[this.levels-1].width,d=this.down[this.levels-1].height;for(let c=this.levels-1;c>=0;c--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[c].texture,this.upMat.uniforms.uTexel.value.set(1/f,1/d),this.upMat.uniforms.uMix.value=c===this.levels-1?0:.85,os(o,this.upMat,this.up[c]),p=this.up[c].texture,f=this.up[c].width,d=this.up[c].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Hc=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Jn}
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
}`,Bc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Jn}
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
}`,Yc=`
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
}`;class Xc{constructor(o,s){Be(this,"merged");Be(this,"ldr");Be(this,"fxaa");Be(this,"merge");Be(this,"comp");this.merged=hs(o,s,{generateMipmaps:!0,minFilter:Li}),this.ldr=hs(o,s,{type:u1}),this.fxaa=ts(Yc,{tSrc:{value:null},uRes:{value:new H0(o,s)}}),this.merge=ts(Hc,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new O0},uShaftRes:{value:new H0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Mo(0,0,0,0)},uGRes:{value:new H0(o,s)}}),this.comp=ts(Bc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new H0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:aa.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:aa.halo},uFringe:{value:aa.fringe},uDistort:{value:aa.distort},uAutoExp:{value:1},uSunUV:{value:new N},uSunCol:{value:new lt},uFlare:{value:1},uGlare:{value:new N},uWarm:Xt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,a,t){this.merge.uniforms.uHazeCol.value.set(o,s,a,t)}mergeInputs(o,s,a,t,r,n,l,p,f,d=!1){const c=this.merge.uniforms;c.tDepth.value=l??null,c.uLocalDaylight.value=!!(d&&l&&(p!=null&&p.isPerspectiveCamera)&&!(p instanceof Ci)&&!o.xr.isPresenting),p&&c.uLocalDaylight.value&&c.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(p.matrixWorld).multiply(p.projectionMatrixInverse),p&&(c.uNear.value=p.near,c.uFar.value=p.far),f&&c.uShaftRes.value.copy(f),c.tColor.value=s,c.tG.value=a,c.tAO.value=t,c.tShaft.value=r,c.tSSR.value=n,c.uAO.value=t?1:0,c.uShaft.value=r?1:0,c.uSSR.value=n?1:0,os(o,this.merge,this.merged)}finish(o,s,a,t,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=s,n.tBloom.value=a,n.tExp.value=t,n.tG.value=r.gbuf,n.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,os(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,os(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Kc=`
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
}`;class Zc{constructor(){Be(this,"a",hs(1,1));Be(this,"b",hs(1,1));Be(this,"mat");Be(this,"first",1);this.mat=ts(Kc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new H0(1,1)}})}get texture(){return this.a.texture}render(o,s,a,t,r,n){const l=this.mat.uniforms;l.tColor.value=s,l.tG.value=n,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(r,.1),l.uFirst.value=this.first,l.uSize.value.set(a,t),this.first=0,os(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const $0={segments:24,rectangles:8,mats:4,air:4};function wn(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function tn(e){return{value:Array.from({length:e},()=>new Mo(0,0,0,0))}}function ia(e,o){const s=new Map;for(const a of e){if(!a.id||s.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);s.set(a.id,a)}return s}function Jc(e){const o=ia(e,"section"),s=new Map;let a=0,t=0,r=0;for(const b of o.values()){s.set(b.id,ia(b.lanes,b.id+" lane")),ia(b.rectangles,b.id+" rectangle"),ia(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);a+=w.pts.length-1}t+=b.rectangles.length,r+=b.mats.length}wn("lane segments",a,$0.segments),wn("rectangles",t,$0.rectangles),wn("mats",r,$0.mats);const n=tn($0.segments),l=tn($0.segments),p=tn($0.rectangles),f=tn($0.rectangles),d=tn($0.rectangles),c=tn($0.mats),i={value:new Mo(0,0,0,0)};let u=0,h=0,v=0;for(const b of o.values()){const w=s.get(b.id);for(const M of[...w.keys()].sort()){const z=w.get(M);let k=0;for(let A=1;A<z.pts.length;A++){const[P,S]=z.pts[A-1],[T,$]=z.pts[A],F=Math.hypot(T-P,$-S);if(!(F>0&&Number.isFinite(F)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${M}/${A-1}`);n.value[u].set(P,S,T,$),l.value[u++].set(z.hw,z.front,k,z.kind),k+=F}}for(const M of b.rectangles)p.value[h].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),f.value[h].set(M.a0,M.a1,M.c0,M.c1),d.value[h++].set(M.kind,M.y,0,0);for(const M of b.mats)c.value[v].set(M.x,M.z,M.along,M.angle),i.value.setComponent(v++,M.across)}function g(b,w,M){var k,A;const z=(A=(k=s.get(b))==null?void 0:k.get(w))==null?void 0:A.pts;if(!(z!=null&&z[M])||!z[M+1])throw Error(`Missing paving axis ${b}/${w}/${M}`);return{value:new Mo(...z[M],...z[M+1])}}return{segment:g,uniforms:{uLaneA:n,uLaneB:l,uRectA:p,uRectB:f,uRectC:d,uMatA:c,uMatAcross:i}}}const Qc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${$0.air}]; uniform vec4 uAirB[${$0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Jn}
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
}`;class el{constructor(o,s,a,t){Be(this,"rt");Be(this,"mat");Be(this,"frame",0);Be(this,"invVP",new O0);wn("shaft air boxes",t.length,$0.air),this.rt=hs(o,s);const r=Array.from({length:$0.air},()=>new Mo),n=Array.from({length:$0.air},()=>new Mo);t.forEach((l,p)=>{r[p].set(l.cx,l.cz,l.halfLen,l.halfWidth),n[p].set(l.ax,l.az,l.density,l.height)}),this.mat=ts(Qc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new O0},uCam:{value:new N},uSunDir:{value:new N},uSunColor:{value:new lt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r,n){const l=t.shadow.map;if(!l)return!1;const p=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),p.tDepth.value=a,p.tShadow.value=l.texture,p.uShadowMat.value.copy(t.shadow.matrix),p.uCam.value.copy(s.position),p.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=s.near,p.uFar.value=s.far,p.uGain.value=n,p.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,os(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const tl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Jn}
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
}`;class ol{constructor(o,s,a){Be(this,"rt");Be(this,"mat");Be(this,"frame",0);this.rt=hs(o,s),this.mat=ts(tl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new O0},uProjInv:{value:new O0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=t,n.tG.value=r,n.uProj.value.copy(s.projectionMatrix),n.uProjInv.value.copy(s.projectionMatrixInverse),n.uFrame.value=this.frame++%16,os(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const sl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class nl{constructor(o,s){Be(this,"renderer");Be(this,"sceneRT");Be(this,"width",2);Be(this,"height",2);Be(this,"preset",Bs.balanced);Be(this,"caps");Be(this,"ao",null);Be(this,"shafts",null);Be(this,"ssr",null);Be(this,"bloom");Be(this,"exposure",new Zc);Be(this,"comp");Be(this,"debugMat",ts(sl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Be(this,"airs",[]);Be(this,"sun",null);Be(this,"sunColor",new lt(1,1,1));Be(this,"shaftGain",1);Be(this,"flare",1);Be(this,"glareWorld",null);Be(this,"glareAmt",0);Be(this,"glareV",new N);Be(this,"hazeDensity",.03);Be(this,"hazeScale",1.1);Be(this,"preRender",[]);Be(this,"debug",null);Be(this,"fixedExposure",null);Be(this,"viewEV",0);Be(this,"sunUV",new N);Be(this,"sunTmp",new N);Be(this,"camera",null);Be(this,"shaftResV",new H0(1,1));this.settings=s;const a=new Ri({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=Fi,a.outputColorSpace=Ni,a.shadowMap.enabled=!0,a.shadowMap.type=Vi,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const t=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Xt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,a,t=1){let r=o*a,n=s*a;const l=this.preset.maxPixels,p=Math.min(1,Math.sqrt(l/(r*n)))*t;r=Math.max(2,Math.round(r*p)),n=Math.max(2,Math.round(n*p)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var f,d,c,i;const o=this.width,s=this.height,a=this.preset,t=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=t,(f=this.sceneRT)==null||f.dispose();const r=new $i(o,s);r.type=Ui,this.sceneRT=new Er(o,s,{type:_a,format:_1,count:2,samples:t,minFilter:Yn,magFilter:Yn,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=u=>[Math.max(2,Math.round(o*u)),Math.max(2,Math.round(s*u))];if((d=this.ao)==null||d.dispose(),this.ao=null,a.gtao!=="off"){const[u,h]=n(a.gtao==="half"?.5:1);this.ao=new Vc(u,h)}(c=this.shafts)==null||c.dispose();const[l,p]=n(a.rayScale);if(this.shafts=new el(l,p,a.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,a.ssr!=="off"){const[u,h]=n(a.ssr==="half"?.5:1);this.ssr=new ol(u,h,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new Oc(o,s),this.comp?this.comp.resize(o,s):this.comp=new Xc(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,a){const t=this.renderer,r=this.settings();for(const i of this.preRender)i(t,o,s);this.camera=s,Xt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const n=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let f=null;this.ao&&r.ao&&(this.ao.render(t,s,n,p),f=this.ao.rt.texture);let d=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,n,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let c=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,l,n,p),c=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,l,p,f,d,c,n,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,a,r),t.setRenderTarget(null)}finishFrom(o,s,a){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,os(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new N(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),l=new N(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(l)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(a),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:s.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const a=this.renderer,t=this.settings();for(const c of this.preRender)c(a,o,s);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,s);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&t.ao&&(this.ao.render(a,s,r,l),p=this.ao.rt.texture);let f=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(a,s,r,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let d=null;return this.ssr&&t.reflections&&(this.ssr.render(a,s,n,r,l),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,l,p,f,d,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const rs=Math.PI/180;function al(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,n=(357.528+.9856003*t)%360*rs,l=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*rs,p=(23.439-4e-7*t)*rs,f=Math.asin(Math.sin(p)*Math.sin(l)),d=Math.atan2(Math.cos(p)*Math.sin(l),Math.cos(l)),i=((280.46061837+360.98564736629*t)%360+s)*rs-d,u=o*rs,h=Math.sin(u)*Math.sin(f)+Math.cos(u)*Math.cos(f)*Math.cos(i),v=Math.asin(h),g=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(u)-Math.tan(f)*Math.cos(u))+Math.PI;return{elevation:v/rs,azimuth:(g/rs%360+360)%360}}function rl(e){const o=e.elevation*rs,s=e.azimuth*rs;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function il(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*rs)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(n=>Math.exp(-n*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const cl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},un={el:NaN,az:NaN},Gs={el:NaN,az:NaN};function ar(e){const o=cl[e],s=al(new Date(o.when),Tc,qc);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(Gs.el)&&Number.isFinite(Gs.az)&&(s.elevation=Gs.el,s.azimuth=Gs.az),Number.isFinite(un.el)&&(s.elevation=un.el),Number.isFinite(un.az)&&(s.azimuth=un.az);const a=rl(s),t=new N(a[0],a[1],a[2]).normalize(),r=il(e==="golden"?Math.min(s.elevation,Xt.uSkyWarm.value>0?5.5:8.5):s.elevation),n=new lt(r[0],r[1],r[2]);return Xt.uSunDir.value.copy(t),Xt.uSunColor.value.copy(n),Xt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Xt.uSkyHorizon.value.setRGB(...o.horizon),Xt.uSkyMid.value.setRGB(...o.mid),Xt.uSkyZenith.value.setRGB(...o.zenith),Xt.uSkyGlow.value.setRGB(...o.glow),Xt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:n}}const ll=`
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
}`,hl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,rr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${ll}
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
}`;function ir(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const a=e?rr:rr.replace("layout(location = 1) out highp vec4 gNormal;","");return new W1({vertexShader:hl,fragmentShader:a,defines:s,uniforms:{uSunDir:Xt.uSunDir,uSunColor:Xt.uSunColor,uSkyHorizon:Xt.uSkyHorizon,uSkyMid:Xt.uSkyMid,uSkyGain:e?Xt.uSkyGain:{value:1},uExpTex:Xt.uExpTex,uSkyZenith:Xt.uSkyZenith,uSkyGlow:Xt.uSkyGlow,uSkyGround:Xt.uSkyGround,uSkyWarm:Xt.uSkyWarm,uDisc:{value:60}},side:Yi,depthWrite:!1,depthTest:!1,toneMapped:!1})}class fl{constructor(o){Be(this,"dome");Be(this,"cubeRT");Be(this,"cubeCam");Be(this,"capScene",new j1);Be(this,"pmrem");Be(this,"envRT",null);this.renderer=o;const s=new Xo(1,3);this.dome=new t0(s,ir(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new t0(s,ir(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Oi(128,{type:_a,generateMipmaps:!1}),this.cubeCam=new Hi(.1,10,this.cubeRT),this.pmrem=new Bi(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ut{constructor(){Be(this,"pos",[]);Be(this,"nor",[]);Be(this,"uv",[]);Be(this,"idx",[]);Be(this,"seeds",[]);Be(this,"seed",0);Be(this,"extra",{});Be(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,a,t,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(a,t),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const p=this.extraSize[l],f=r&&r[l]?r[l]:new Array(p).fill(0);for(let d=0;d<p;d++)this.extra[l].push(f[d])}return n}tri(o,s,a){this.idx.push(o,s,a)}quad(o,s,a,t,r=0,n=0,l){const p=b1(o,s,t),f=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),c=this.vertex(o,p,r,n,l),i=this.vertex(s,p,r+f,n,l),u=this.vertex(a,p,r+f,n+d,l),h=this.vertex(t,p,r,n+d,l);this.tri(c,i,u),this.tri(c,u,h)}quadUV(o,s,a,t,r,n,l,p){const f=b1(o,s,t),d=this.vertex(o,f,r[0],r[1]),c=this.vertex(s,f,n[0],n[1]),i=this.vertex(a,f,l[0],l[1]),u=this.vertex(t,f,p[0],p[1]);this.tri(d,c,i),this.tri(d,i,u)}box(o,s,a,t,r,n){this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],o,s),this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],-t,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],n,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],-a,s),this.quad([o,r,n],[t,r,n],[t,r,a],[o,r,a],o,-n),this.quad([o,s,a],[t,s,a],[t,s,n],[o,s,n],o,a)}obox(o,s,a,t,r,n,l,p){const f=-t,d=a,c=r/2,i=n/2,u=(M,z)=>[o+a*M+f*z,s+t*M+d*z],h=u(-c,-i),v=u(c,-i),g=u(c,i),b=u(-c,i),w=(M,z)=>this.quad([M[0],l,M[1]],[z[0],l,z[1]],[z[0],p,z[1]],[M[0],p,M[1]],0,l);w(v,h),w(g,v),w(b,g),w(h,b),this.quad([h[0],p,h[1]],[b[0],p,b[1]],[g[0],p,g[1]],[v[0],p,v[1]],0,0)}horizontal(o,s,a=!0,t,r=[]){const n=[...o];for(const i of r)n.push(...i);const l=o.map(i=>new H0(i[0],i[1])),p=r.map(i=>i.map(u=>new H0(u[0],u[1]))),f=ja.triangulateShape(l,p),d=a?[0,1,0]:[0,-1,0],c=this.vertexCount;for(const i of n){const u=t?t(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],s,i[1]],d,u[0],u[1])}for(const i of f){const u=n[i[0]],h=n[i[1]],v=n[i[2]];(h[0]-u[0])*(v[1]-u[1])-(h[1]-u[1])*(v[0]-u[0])<0===a?this.tri(c+i[0],c+i[1],c+i[2]):this.tri(c+i[0],c+i[2],c+i[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+s)}build(){const o=new zo;o.setAttribute("position",new q0(this.pos,3)),o.setAttribute("normal",new q0(this.nor,3)),o.setAttribute("uv",new q0(this.uv,2)),o.setAttribute("aSeed",new q0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new q0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new Ir(this.idx,1):new Tr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function b1(e,o,s){const a=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],n=s[0]-e[0],l=s[1]-e[1],p=s[2]-e[2];let f=t*p-r*l,d=r*n-a*p,c=a*l-t*n;const i=Math.hypot(f,d,c)||1;return f/=i,d/=i,c/=i,[f,d,c]}const dl=`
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
`,pl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Vr(e){const o=e?"np-awning-blue-stripes":"np-awning-grey",s=yo.awnings.find(i=>i.id===o),a=Da.terraces.find(i=>i.id===(e?"north-pool-west-terrace":"north-pool-north-patios")).rise,[t,r]=e?[...s.wall].reverse():s.wall,n=r[0]-t[0],l=r[1]-t[1],p=Math.hypot(n,l),f=a+s.height+s.drop,d=e?s.depth:Math.min(1.85,s.depth),c=f-s.drop*d/s.depth;return{start:`vec2(${t.map(Pe).join(",")})`,along:`vec2(${Pe(n/p)},${Pe(l/p)})`,width:Pe(p),top:Pe(f),reach:Pe(d),lip:Pe(c)}}const on=Vr(!0),sn=Vr(!1),ul=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The two wall runs are parallel but the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<3. || wp.x< -188. || wp.x> -174. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  vec2 start = west ? ${on.start} : ${sn.start};
  vec2 along = west ? ${on.along} : ${sn.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${on.width} : ${sn.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${on.top} : ${sn.top};
  float lip = west ? ${on.lip} : ${sn.lip};
  float reach = west ? ${on.reach} : ${sn.reach};
  float outFromWall = max(0.,offset);
  top -= outFromWall*(top-lip)/reach;
  reach -= outFromWall;
  if(wp.y>=top) return 0.;
  // Clip the sloping sheet to the upper hemisphere. Below the lip,
  // include the vertical return down to the horizon or valance bottom.
  float depth = reach * min(1.,(top-wp.y)/(top-lip));
  float h = top-wp.y, rim = max(0.,lip-.22-wp.y);
  vec3 l = vec3(-x,h,0.), r = vec3(width-x,h,0.);
  vec3 ll = vec3(-x,max(0.,lip-wp.y),depth), rr = vec3(width-x,ll.y,depth);
  vec3 bl = vec3(-x,rim,depth), br = vec3(width-x,rim,depth);
  float integral = projectedEdge(l,r)+projectedEdge(r,rr)+projectedEdge(rr,br)
    + projectedEdge(br,bl)+projectedEdge(bl,ll)+projectedEdge(ll,l);
  // The upper half of the wall-facing hemisphere integrates to pi/2.
  // The spherical polygon sum is twice the projected solid angle.
  return clamp(abs(integral)/3.14159265,0.,1.);
}
`,ml=`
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
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_3169, 3170. The gate hides the lane's white walls from
    // its own outer face. Keep the lane return on the inside only.
    float gardenFace = smoothstep(.35,.90,-dot(vPNormal.xz,northAxis))
      *smoothstep(7.8,9.9,station)*(1.-smoothstep(11.,11.8,station));
    lane *= 1.-.91*gardenFace;
  #endif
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
        // The backing marker interpolates between vertices. Separate it from
        // the tile markers (-2 and -3) and the nonnegative blade seeds.
        faceLight *= abs(vPSeed+1.) < .5 ? .1 : ps.ao;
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
      vec2 origin = vec2(${js.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${js.axis.along.join(",")}));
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
  // IMG_3170. The stone and flush iron covers share the lawn's shade.
  // At grazing sun, spread the estimated floor return across the fork
  // to the start of the open-end taper. Keep the pool link clear to .80 m.
  float gateReach = 3.35;
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    gateReach = mix(3.35,6.4,lowSun);
  #elif defined(ELENA_FITTING)
    // The outer cover and its unpatterned rim sit within 5 mm of grade
    // at station 4.20, offset -1.11. The other cover is past 6.4 m.
    if (abs(vPWorld.y)<.006 && abs(station-4.20)<.35 && abs(offsetFromGate+1.11)<.35)
      gateReach = mix(3.35,6.4,lowSun);
  #endif
  float gateBand = smoothstep(.81,gateReach,station)*(1.-smoothstep(10.15,12.9,station));
  float lawn = gateBand*smoothstep(1.15-6.2*lowSun,7.6,station)
    *(1.-smoothstep(1.56,3.7+2.4*openEnd,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  // IMG_3170. The outer side of the white bed faces turf, away
  // from the pale stone. At grazing incidence the west lawn returns
  // less light than the open path. Provisional ground cosine and
  // spread of scattered skylight. Preserve the high-sky response.
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    // Ground only. Leave the 1.11 m stone half-width, widened nose,
    // pool link with its stone margin, and gate threshold untouched.
    float stoneEdge = 1.11+.43*smoothstep(5.15,6.5,station);
    float westTurf = smoothstep(stoneEdge,2.85,offsetFromGate)
      *smoothstep(1.17,3.1,station)*(1.-smoothstep(9.25,10.42,station));
    lawn *= 1.-westTurf*lowSun*(1.-max(0.,uSunDir.y));
  #elif defined(ELENA_JAMB)
    // addGateBed spans stations 6.94 to 10.50. Wrap the return
    // around its rounded toe, keeping the path-facing side bright.
    float gateBed = smoothstep(6.84,6.94,station)*(1.-smoothstep(10.50,10.61,station))
      *smoothstep(1.14,1.20,offsetFromGate)*(1.-smoothstep(1.85,1.95,offsetFromGate))
      *(1.-smoothstep(.50,.56,vPWorld.y));
    float outerFace = max(0.,dot(vPNormal.xz,vec2(-.88253,.47025)));
    lawn *= 1.-gateBed*outerFace*lowSun*(1.-max(0.,uSunDir.y));
  #endif
  float facingSun=max(0.,dot(nWorld,uSunDir));
  #ifdef ELENA_BARK
    // IMG_3170. Only the leaning yucca has negative radial UVs. At
    // low sun the light reflected by horizontal lawn and stone is
    // limited by grazing incidence there, even on a sun-facing bole.
    // Provisional transition to the existing high-sky approximation.
    if (vPUv.x < -1.5) facingSun *= mix(1.,max(0.,uSunDir.y),lowSun);
  #endif
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // The outward face sees a strip of stone and the larger opening
    // below. Do not count the full gateway return a second time.
    lawn *= 1.-.68*gardenFace;
  #endif
  iblIrradiance += laneSky*mix(oldLawn*(8.+17.*facingSun),lawn*(7.3+14.*facingSun),approachMix);
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
    // Project the short gallery overhang onto the outward hemisphere
    // below the balcony. Use the stepped annexe's actual front edge
    // and interpolate the projected depth between the two slab ends.
    if (vPWorld.x< -190. && vPWorld.x> -195. && vPWorld.z>14. && vPWorld.z<18. &&
        vPWorld.y>=1. && vPWorld.y<3.26) {
      vec2 axis=normalize(vec2(-2.35,1.29));
      vec2 normalOut=vec2(axis.y,-axis.x);
      vec2 pos=vPWorld.xz-vec2(-191.19,14.76);
      float u=dot(pos,axis), v=dot(pos,normalOut);
      float h=3.26-vPWorld.y, d=mix(.16966,.25885,clamp((u+.03352)/4.13403,0.,1.))-max(0.,v);
      if(v>=-.01 && d>0. && dot(normalOut,vPNormal.xz)>.98){
        vec3 a=vec3(-.03352-u,h,0.),b=vec3(4.10051-u,h,0.);
        vec3 c=vec3(b.x,h,d),e=vec3(a.x,h,d);
        float sky=abs(projectedEdge(a,b)+projectedEdge(b,c)
          +projectedEdge(c,e)+projectedEdge(e,a))/3.14159265;
        ps.ao *= 1.-.56*min(1.,sky);
      }
    }
  #endif
  #ifdef ELENA_RAIL
    // The upper shutters still see the courtyard above the hedge.
    // Estimate the low-sun reflection from the opposing white wall,
    // leaving downward faces and the deep soffit in shadow.
    if (lowSun>0. && vPWorld.x< -182. && vPWorld.z<19.) {
      float bank = smoothstep(-196.,-194.,vPWorld.x)*(1.-smoothstep(-184.,-182.,vPWorld.x))
        *smoothstep(8.,10.,vPWorld.z)*(1.-smoothstep(17.,19.,vPWorld.z))
        *smoothstep(1.1,3.55,vPWorld.y)*(1.-smoothstep(5.7,6.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,vec2(.6,.8)))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
    // IMG_2205. Both upper banks on greyShadeHost see the opposite
    // limewash above the parasol and cassette. The dining screen below
    // them stays in deep shade. Restrict the estimated low-sun return
    // to the shallow timber relief on registry edge 38.
    if (lowSun>0. && vPWorld.y>3.2 && vPWorld.y<5.1 &&
        vPWorld.x> -182. && vPWorld.x< -173.) {
      vec2 edge = vec2(-7.72,4.61);
      vec2 axis = normalize(edge);
      vec2 outward = vec2(axis.y,-axis.x);
      vec2 pos = vPWorld.xz-vec2(-174.06,3.53);
      float along = dot(pos,axis);
      float bank = smoothstep(0.,.24,along)*smoothstep(0.,.24,length(edge)-along)
        *(1.-smoothstep(.08,.14,abs(dot(pos,outward))))
        *smoothstep(3.2,3.4,vPWorld.y)*(1.-smoothstep(4.86,5.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,outward))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
  #endif
  // IMG_3169, 3170 and 2205. One estimated sky strip spans the lawn,
  // pool and facing homes. Bound the opening by the courtyard rather
  // than the walking rectangle, which cuts the path before the apron.
  if (station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
      *smoothstep(-13.,-9.,offsetFromGate)*(1.-smoothstep(24.,30.,offsetFromGate));
    // The gate remains sheltered. Ease the transition toward the south
    // end of the basin, away from the narrow approach between the piers.
    float poolSide = smoothstep(3.,9.,offsetFromGate);
    float openSky = 1.-smoothstep(2.5+4.*poolSide,9.+3.*poolSide,station);
    float reach = openSky*(1.-smoothstep(3.,6.,vPWorld.y));
    float strength = 2.6+1.6*lowSun;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Keep the upper plaster and reverse gate. Below the sill retain
      // contact at grade but let scattered light reach the lower wall.
      float vertical = 1.-smoothstep(.12,.6,abs(vPNormal.y));
      // Narrow the light loss to the contact zone on the pool side.
      // The stucco already includes crevice occlusion and splash wear.
      float wall = vertical*mix(.28+.72*smoothstep(.015,.55,vPWorld.y),
        .46+.54*smoothstep(.015,.23,vPWorld.y),openSky);
      // Clip the empty NW corner of the deck lighting mask. In the
      // direction of the west terrace the traced apron ends at 6.04 m,
      // and the retaining face begins beyond 9.73 m (IMG_2204).
      vec2 fromDeck = vPWorld.xz-vec2(-176.65,20.1);
      vec2 offDeck = abs(fromDeck)-vec2(8.35,9.50);
      float west = dot(fromDeck,vec2(-.54,-.84))-8.35;
      float house = smoothstep(.01,1.,max(west,max(offDeck.x,offDeck.y)));
      strength = mix(reach*strength,wall*(14.+4.*lowSun),house);
    #else
      // Shared diffuse term on grass, stone, iron, coping and basin.
      // Leaves scatter through both faces. Hedge cores and trunks see
      // the broad sky even when their normal misses the strip centre.
      float scattered = ps.trans;
      #if defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
        scattered = max(scattered,.55);
      #endif
      float canopy = smoothstep(.015,.32,vPWorld.y)*scattered;
      cosine = mix(cosine,.34+.66*max(facing,-ps.trans*facing),canopy);
      strength *= reach*(1.+1.8*canopy);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The west and north faces see the opposite two-storey roofline
      // across the court. An infinite facing wall of height h above the
      // receiver intercepts h/sqrt(h*h+d*d) of the upper diffuse field.
      // Provisional 6 m eaves, 30 m span. Keep the reflected wall term
      // below, without also counting the same horizon as open sky.
      vec2 bank = 1.-smoothstep(vec2(-185.,10.),vec2(-181.,12.),vPWorld.xz);
      float terrace = max(bank.x,bank.y)*smoothstep(-196.,-194.,vPWorld.x)
        *(1.-smoothstep(-166.,-164.,vPWorld.x))*(1.-smoothstep(24.6,25.,vPWorld.z))
        *smoothstep(1.,3.,vPWorld.z);
      float h = max(0.,6.-vPWorld.y);
      float skyline = terrace*h*inversesqrt(900.+h*h);
      float blockedSky = patioSkyBlocked(vPWorld,vPNormal);
      strength *= (1.-blockedSky)*(1.-skyline);
    #endif
    iblIrradiance += laneSky*courtMask*cosine*skyArea*strength;
    // IMG_2204/2205, 3169/3170. The strip centre recedes behind the
    // patio leaves. Even there the upper hemisphere sees a broad arc
    // of sky and the opposite limewashed front. Approximate that second
    // diffuse source by a horizontal band fading towards the piers.
    // Weight it towards receivers in shadow, preserving the sun gradient.
    float shaded = 1.-clamp(g_sunVis,0.,1.);
    float band = courtMask*reach*(.16+.84*shaded);
    float horizon = max(0.,.5+.5*nWorld.y);
    float diffuseArc = horizon*(.62+.38*cosine);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Restrict the return to lower outward faces. Retain dark soffits.
      diffuseArc *= vertical*smoothstep(.01,.22,vPWorld.y)*max(0.,facing);
    #elif defined(ELENA_UNDERPLANT)
      // The clipped hedge core represents many leaf orientations.
      // Keep the soil line and the self-shadow on downward leaves.
      diffuseArc += smoothstep(.01,.31,vPWorld.y)*(.72+.56*horizon);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Only the upper half of the broad return sees the sky.
      diffuseArc *= .5+.5*(1.-blockedSky)*(1.-skyline);
    #endif
    vec3 returnTint = mix(vec3(1.,.95,.83),vec3(1.,.91,.80),lowSun);
    iblIrradiance += returnTint*uBounce*band*diffuseArc*(2.45+1.45*lowSun);
  }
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
`;function n0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Xi({...o,clearcoat:1}):new Ki(o);return s.shadowSide=Go,s.onBeforeCompile=a=>{if(a.uniforms.uTime=Xt.uTime,a.uniforms.uWind=Xt.uWind,a.uniforms.uSunDir=Xt.uSunDir,a.uniforms.uSunColor=Xt.uSunColor,a.uniforms.uBounce=Xt.uBounce,a.uniforms.uProbeOn=Xt.uProbeOn,a.uniforms.uProbeA=Xt.uProbeA,a.uniforms.uProbeB=Xt.uProbeB,a.uniforms.uProbeC=Xt.uProbeC,a.uniforms.uProbeD=Xt.uProbeD,a.uniforms.uProbeOrigin=Xt.uProbeOrigin,a.uniforms.uProbeSize=Xt.uProbeSize,a.uniforms.uPcss=Xt.uPcss,a.uniforms.uFlash=Xt.uFlash,a.uniforms.uCoverA=Xt.uCoverA,a.uniforms.uCoverB=Xt.uCoverB,a.uniforms.uGroundBounce=Xt.uGroundBounce,a.uniforms.uSkyWarm=Xt.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))a.uniforms[d]=e.uniforms[d];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${pl}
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
          }`));const t=e.key==="stucco"||e.key==="stuccoWarm",r=t||e.key==="painted"||e.key==="timberDark"?ul:"";let n=a.fragmentShader;n=n.replace("#include <common>",`#include <common>
${dl}
${r}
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
      #endif`);const l=e.key==="bark"?"ELENA_BARK":e.key==="brass"||e.key==="ironBlack"||e.key==="glass"?"ELENA_FITTING":e.key==="elena-grille-shutter"?"ELENA_SHUTTER":t?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+ml;n=n.replace("#include <lights_fragment_maps>",l?`#define ${l}
`+f:f),n=n.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},s.customProgramCacheKey=()=>e.key,s}function Se(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function gs(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function m(e,o,s){return o+(s-o)*e()}function Rt(e,o,s){const[a,t]=ko(e,o);return new N(a,s,t)}const fo=e=>[e.x,e.y,e.z];function G0(e,o,s,a,t=a,r=6){const n=s.clone().sub(o).normalize(),l=n.clone().cross(Math.abs(n.y)>.9?new N(1,0,0):new N(0,1,0)).normalize(),p=n.clone().cross(l),f=d=>l.clone().multiplyScalar(Math.cos(d*2*Math.PI/r)).addScaledVector(p,Math.sin(d*2*Math.PI/r));for(let d=0;d<r;d++){const c=f(d),i=f(d+1);if(r>=6&&a>=.01)for(const[u,h,v]of[[o,a,-1],[s,t,1]]){const g=fo(n.clone().multiplyScalar(v)),b=e.vertex(fo(u),g,0,0),w=M=>e.vertex(fo(u.clone().addScaledVector(M,h)),g,M.dot(l)*h,M.dot(p)*h);e.tri(b,w(v>0?c:i),w(v>0?i:c))}e.quad(fo(o.clone().addScaledVector(c,a)),fo(o.clone().addScaledVector(i,a)),fo(s.clone().addScaledVector(i,t)),fo(s.clone().addScaledVector(c,t)))}}const Ms=(e,o,s)=>new N(o*Math.cos(e),s,o*Math.sin(e));function V1(e,o,s,a){function t(p,f,d){s(p,f,.005,.0015,3);const c=e()*.5;for(let i=0;i<11;i++){const u=i*2.4+f.x*.9,h=i%2===0||o>=.75,v=.06+e()*.085,g=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,M=c+.18*e();h&&a(p.clone().lerp(f,i/10),u,v,g,b,w,M)}if(d&&e()<.34)for(let i=0;i<6;i++)a(f,i*1.047,.044,.03,.055+e()*.029,.025,d)}function r(p,f,d,c,i=0){for(let u=0;u<8;u++){const h=u*2.4+f,v=p.clone().add(Ms(h,c*.58,d*(.34+e()*.31)));s(p,v,.017,.006,5);for(let g=0;g<5;g++){const b=h+g*.91-1.82,w=v.clone().add(Ms(b,c*(.34+e()*.45),d*(.08+e()*.35)));t(v,w,i)}}}function n(p,f,d,c){s(p,f,.026,.017),s(f,d,.018,.009);for(let i=0;i<8;i++){const u=d.clone().lerp(f,e()**2),h=u.clone().add(Ms(2.4*i,.19+e()*.24,e()*.45-.12));s(u,h,.009,.004,4);for(let v=0;v<4;v++)t(h,h.clone().add(Ms(v*1.57,.12+e()*.15,e()*.43-.22)),c)}}function l(p,f,d){s(p,f,.133,.085,9);for(const c of d)s(f,c,.078,.051,9);for(let c=0;c<13;c++){const i=d[c%d.length],u=i.clone().add(Ms(c*2.4,.23+e()*.23,.04+e()*.2)),h=u.clone().add(Ms(c*2.4+.38,.39+e()*.64,.11+e()*.84));s(i,u,.042,.03),s(u,h,.03,.013);for(let v=0;v<12;v++){const g=h.clone().add(Ms(v*2.4,.52,e()*.83-.31));s(h,g,.014,.004,4);for(let b=0;b<6;b++)t(g,g.clone().add(Ms(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:l}}const cr=new N(0,1,0),ca=(e,o,s)=>new N(o*Math.cos(e),s,o*Math.sin(e));function vl(e,o){const s=new Fo;s.name="W1-planting";let a=Se(3090);const t=new Ut,r=new Ut,n=new Ut;function l(g,b,w,M,z,k,A,P=2){const S=ca(b+Math.PI/2,1,0),T=ca(b,w,z);t.seed=A;const $=S.clone().multiplyScalar(8e-4);let F=[g.clone().sub($),g,g.clone().add($)];for(let se=1;se<=P;se++){const H=se/P,W=g.clone().addScaledVector(T,H).addScaledVector(cr,-k*H*H),ae=M*(.035+.965*Math.sin(H*Math.PI)**.64),de=W.clone().addScaledVector(cr,-.24*ae),ce=[de.clone().addScaledVector(S,-ae),W,de.clone().addScaledVector(S,ae)];for(let C=0;C<2;C++)t.quadUV(fo(F[C]),fo(ce[C]),fo(ce[C+1]),fo(F[C+1]),[C/2,(se-1)/P],[C/2,H],[(C+1)/2,H],[(C+1)/2,(se-1)/P]);F=ce}}const{climber:p,shrub:f,tree:d}=V1(()=>a(),o,(g,b,w,M,z)=>{if(G0(r,g,b,Math.max(w,.007),Math.max(M,.0035),z),z===5&&g.y<.69)for(let k=1;k<=6;k++)l(g.clone().lerp(b,k/7),k*2.4+b.z,.118,.052,.095,.064,.29)},(g,b,w,M,z,k,A)=>{const P=A>.7?.93:g.y>1.55?1.57:1.17;l(g,b,w*P,M*P,z,k*P,A)});for(let g=11.82;g<25.6;g+=.245+a()*.1)f(Rt(g,-1.31,.678),g,.59+.19*a(),.22);a=Se(4094428816);for(const[g,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const M=Rt(g,-1.76,.67);for(let z=-2;z<=2;z++){const k=M.clone().lerp(Rt(g+z*.38,-1.68,.69+b),.62),A=Rt(g+z*.43,-1.73+a()*.14,.67+b+a()*.37);p(M,k,A,w)}}a=Se(3092);for(let g=-3;g<=3;g++)p(Rt(28.25,-1.76,.68),Rt(28.25+g*.18,-1.8,1.46),Rt(28.25+g*.41,-1.69,1.87+.17*a()),.91);a=Se(3685289768);for(const g of[19.13,23.93,24.33]){const b=Rt(g,-1.4,1.43+a()*.35);G0(r,Rt(g+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)l(b,w*2.4,.3+a()*.25,.078,.26+a()*.48,.14+w*.04,.735,8)}a=Se(687629809);const c=Rt(7.5,-2.03,2.36);G0(n,Rt(7.26,-1.85,1.37),c,.165,.121,9);for(let g=0;g<17;g++){const b=g*2.4,w=c.clone().add(ca(b,.48,.71-g*.056));G0(r,c,w,.026,.015);for(let M=-8;M<=8;M++)l(w,b+M*.123,.69-.003*M*M,.047,.75-g*.044,.25+a()*.31,.33+a()*.29,4)}a=Se(2770714907);for(let g=6.57;g<8.82;g+=.31)f(Rt(g,-1.3,1.38),g,.19,.24,.81);a=Se(724199201);const i=Rt(11.84,-1.65,1.31);G0(n,Rt(11.82,-1.54,.684),i,.14,.109,9);for(let g=0;g<19;g++){const b=g*2.4,w=.63+.15*a(),M=.95-.032*g;let z=i;for(let k=1;k<=20;k++){const A=k/20,P=i.clone().add(ca(b,w*A,M*A-.38*A*A));if(G0(r,z,P,.009,.007,3),k>=3)for(const S of[-1,1])l(P,b+S*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);z=P}}a=Se(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])f(Rt(g,-1.53,.68),g,(g<14?1.51:.91)+.39*a(),.35,g<13?.81:.91);a=Se(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])f(Rt(g,-1.43,.68),g,1.39+a()*.38,.29);a=Se(1925033327);const u=Rt(13.43,2.26,2.57);d(Rt(13.75,2.33,0),u,[Rt(13.04,2.37,3.15),Rt(13.79,2.13,2.96),Rt(13.39,1.76,3.34)]);const h=n0({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=Go;const v=new t0(t.build(),h);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[g,b,w]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const M=new t0(b.build(),w);M.name=g,M.castShadow=M.receiveShadow=!0,s.add(M)}return s.userData.dispose=()=>{s.removeFromParent();for(const g of s.children)g instanceof t0&&g.geometry.dispose();h.dispose()},s}const ka=z0(ko(0,0),[22.77,45.73]),Ys=(e,o=0)=>oe(ka,e,-o);function Ps(e,o){const[s,a]=zt(ka,e,o);return[s,-a]}const As=e=>.85-.04*Zn((e-2)/42,0,1),ys=[1.35,2.8],Mn=ys[0]-.38,Sa=e=>{const o=Zn((1.56-e)/.56,0,1);return ys[0]-(ys[0]-Mn)*o*o},$r=(e,o)=>P0(e)-.39*Zn((o-1)/4.3,0,1);function gl(e,o){const[s,a]=Ps(e,o);if(!(s<-2||s>53||a<-2.4||a>10.5)){if(s>44){const[t,r]=Fa(e,o);if(t>=Sa(r)&&t<=ys[1]&&r>=1&&r<=5.3)return $r(t,r);if(t<=0&&Math.abs(r)<=1)return As(s)}if(a<=1.85||ss(e,o)[0]<=2&&s<2)return As(s)}}function wl(e,o){const[s,a]=Ps(e,o);if(s<-1.45||s>53||a<-1.83||a>10.5)return!1;if(s<47.75&&a<1.72)return!0;if(s<2){const[n,l]=ss(e,o);return n<2.35&&Math.abs(l)<.77}if(s<44)return!1;const[t,r]=Fa(e,o);return t<=.05&&Math.abs(r)<.76||t>Sa(r)+.2&&t<ys[1]-.2&&r>.65&&r<5.05}const vs=.5,Rs=es.steps.end+.65;function xl(e,o){const s=[],a=([W,ae],de)=>[W,de,ae],t=(W,ae,de)=>a(oe(e,W,ae),de),r=(W,ae,de)=>a(oe(o,W,ae),de),n=es.steps.width/2,l=es.steps.risers[0],p=es.steps.end,f=fn.planter.ring,d=a(f[5],0),c=a(f[4],0),i=a(f[3],0),u=t(l,-n,0),h=t(p,-n,vs),v=t(Rs,-n,vs),g=t(Rs,n,vs),b=r(u0.end,u0.across[1],vs),w=r(u0.end,1.05,vs),M=[-139.4,vs,99.8],z=[-141.1,0,99.8],k=t(Rs+1.6,-n,0),A=(W,ae,de,ce)=>s.push([W,ae,de],[W,de,ce]);A(u,h,M,d),s.push([d,M,c],[c,M,i]),s.push([i,M,w]),A(h,v,z,M),s.push([v,k,z],[z,w,M]);const P=a(cs(J0,-1),P0(J0)),S=34.18,T=a(cs(S,-1),P0(S)),$=a(cs(S,-1.45),0);s.push([z,P,w],[z,$,P],[P,$,T]),A(i,w,b,r(.62,u0.across[1],0));const F=t(p,n,vs),se=t(Rs,1.6,0);A(h,F,g,v),A(v,g,t(Rs+1.6,n,0),k),A(F,g,se,t(l,n,0)),s.push([g,se,t(Rs+1.6,n,0)]);const H=s.map(([W,ae,de])=>{const ce=ae[0]-W[0],C=ae[2]-W[2],le=de[0]-W[0],me=de[2]-W[2],Ae=ce*me-C*le,Le=ae[1]-W[1],pt=de[1]-W[1],Xe=(C*pt-Le*me)/Ae,Ct=(Le*le-ce*pt)/Ae,h0=Math.hypot(Xe,1,Ct),m0=[Xe/h0,1/h0,Ct/h0];return{a:W,b:ae,c:de,dx:ce,dz:C,ex:le,ez:me,det:Ae,normal:m0}});return{height(W,ae){if(!(W<-146||W>-135||ae<87||ae>102))for(const{a:de,b:ce,c:C,dx:le,dz:me,ex:Ae,ez:Le,det:pt}of H){const Xe=((W-de[0])*Le-(ae-de[2])*Ae)/pt,Ct=((ae-de[2])*le-(W-de[0])*me)/pt;if(Xe>=-1e-8&&Ct>=-1e-8&&Xe+Ct<=1+1e-8)return(1-Xe-Ct)*de[1]+Xe*ce[1]+Ct*C[1]}},draw(W){for(const{a:ae,b:de,c:ce,det:C,normal:le}of H){const me=Ae=>W.vertex(Ae,le,Ae[0],Ae[2]);W.tri(me(ae),me(C<0?de:ce),me(C<0?ce:de))}}}}const Vn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],bl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],yl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ml=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Ur=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],zl=bl;function lr(e){const[o,s,a,t]=hc(e);return(r,n,l=0)=>{if(r<o-l||r>a+l||n<s-l||n>t+l)return!1;if(is(r,n,e))return!0;if(l>0){for(let p=0,f=e.length-1;p<e.length;f=p++)if(jr(r,n,...e[f],...e[p])<l)return!0}return!1}}function Or(e){const o=e.water,s=ja.area(o.map(([t,r])=>new H0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],n)=>{const[l,p]=o[(n+1)%o.length],[f,d]=o[(n+2)%o.length];return l===t&&p===r||f===t&&d===r}))throw Error("Invalid water outline: "+e.id);const a=s<0?[...o].reverse():o;return{...e,water:a,wet:lr(a),apron:lr(e.deck)}}const Qn=Or({id:"north",centre:[-176.66,20.09],water:zl,deck:yl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Na=Or({id:"middle",centre:[-128.57,91.95],water:Ml,deck:Ur,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),kl=Qn.wet,Sl=Na.wet;function Pa(e,o){return Qn.apron(e,o)||Na.apron(e,o)}function Hr(e){function o(a,t){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=t,e.fill()}function s(a,t){e.strokeStyle=t,e.lineWidth=a,e.stroke()}return{draw:o,edge:s}}function Pl(e,{deck:o,water:s}){e.save();const{draw:a,edge:t}=Hr(e);a(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),a(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Za;const Br=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Yr(){if(Za)return Za;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:a,edge:t}=Hr(o);for(const[n,l,p,f]of[[0,-189,8,Qn],[1024,-141,80,Na]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,n-l*s,-p*s),o.lineJoin="round",!n){const d=d1.surfaces.find(c=>c.id==="north-pool-lawn");a(d.outline,"#004000");for(const c of d1.surfaces)if(c.finish==="crazy-paving"){c.outline&&a(c.outline,"#400000");for(const i of c.lines??[]){o.beginPath();for(const[u,h]of i)o.lineTo(u,h);t(c.width,"#400000")}}}Pl(o,f),o.restore()}const r=new Wa(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Yn,Za=r,r}const[Ja,hr]=no.gateway.points,Cn=z0(no.lane.from,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),$n=z0(Ja,[hr[0]-Ja[0],hr[1]-Ja[1]]),Xr=-zt($n,Cn.ox,Cn.oz)[1]/($n.cx*Cn.ax+$n.cz*Cn.az),Jt=z0(oe(Cn,Xr,0),[$n.cx,$n.cz]),Et=z0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),l0=.6,vo=oo.end,bo=oo.risers,{foot:Qa,toward:fr}=es.steps,ea=z0(Qa,[fr[0]-Qa[0],fr[1]-Qa[1]]),eo=z0(js.axis.origin,js.axis.along),$1={id:"elena-south",name:"Calle Elena (south)",pts:[js.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Ro=z0(u0.foot,[u0.toward[0]-u0.foot[0],u0.toward[1]-u0.foot[1]]),Kr=xl(ea,Ro),U1=15.8,xn=[-154.45,99.4],Aa=oe(Ro,U1,0),N0=z0(xn,[Aa[0]-xn[0],Aa[1]-xn[1]]),qo=Math.hypot(Aa[0]-xn[0],Aa[1]-xn[1]),Zr={id:"eva-west",name:"Calle Eva",pts:[$1.pts[3],u0.foot,oe(Ro,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Jr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xn],hw:.85,front:2.3,walk:[0,99],kind:2},Ho=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[no.lane.from,no.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},$1,Jr,Zr],Ue=z0(U0.frame.origin,U0.frame.along),Io=U0.frame.length,dt=U0.frame.halfWidth,tt=U0.level.rise,ls=tt+2.65,Oo=.087,bn=.94,Qs=.94,zn=U0.doors.map(e=>{const o=Math.max(e.along,U0.level.rampLength+Qs+.26+e.width/2),s=e.width/2+.26+Qs/2;return{...e,along:o,bays:[o-s,o+s]}});function y1(e,o,s=0){return Math.abs(o)<=dt+bn-s&&zn.some(a=>a.side*o>0&&a.bays.some(t=>Math.abs(t-e)<Qs/2-s))}const la=Gn.points.map(([e,o])=>zt(Ue,e,o)),C0={a0:Io,a1:(la[0][0]+la[1][0])/2,hw:Math.abs(la[0][1]-la[1][1])/2},Al={a0:-1.6},so={a0:C0.a1,a1:C0.a1+5,hw:1.7,path:.95},K0=z0([-170.75,68.45],[.3,.954]),Uo=1.15,xo=7.4,S0=1.45,Ko=l0+2.85,M1=[-176.66,20.09],z1=[-128.57,91.95],El=-.16,s0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},wo=[{id:"walk-apron",f:Ue,a0:Al.a0,a1:.02,c0:-dt,c1:dt,kind:1,y:0},{id:"walkway",f:Ue,a0:0,a1:Io,c0:-dt,c1:dt,kind:2,y:tt},{id:"walk-court",f:Ue,a0:C0.a0,a1:C0.a1,c0:-C0.hw,c1:C0.hw,kind:2,y:tt},{id:"miguel",f:K0,a0:0,a1:xo,c0:-S0,c1:S0,kind:2,y:l0},{id:"junction",f:z0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ue,a0:so.a0,a1:so.a1-.5,c0:-.95,c1:so.path,kind:1,y:tt},{id:"miguel-return",f:N0,a0:-.25,a1:qo,c0:-1.27,c1:1.27,kind:2,y:l0}];function Il(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:a,risers:t}=U0.level;return o>s[0]?Math.min(1,e/a)*tt:tt*t.filter(r=>e>=r).length/t.length}function Tl(e,o){return e<0?0:e>=u0.end?.5+(l0-.5)*Math.min(1,(e-u0.end)/(U1-u0.end)):o>=u0.across[0]&&o<=u0.across[1]?.5*u0.risers.filter(s=>e>=s).length/u0.risers.length:.5*e/u0.end}function Qr(e,o){const s=wc(e,o);if(s!==void 0)return s;const a=uc(e,o);if(a!==void 0)return a;const t=zc(e,o);if(t!==void 0)return t;const r=gl(e,o);if(r!==void 0)return r;const[n,l]=zt(Ue,e,o);if(n>=0&&n<=Io&&Math.abs(l)<=dt)return Il(n,l);if(y1(n,l))return tt+Oo;if(n>Io&&n<=C0.a1&&Math.abs(l)<=C0.hw||n>C0.a1&&n<=so.a1+.3&&Math.abs(l)<=so.hw+.3)return tt;const[p,f]=zt(ea,e,o);if(p>=0&&p<=es.steps.end&&Math.abs(f)<=es.steps.width/2)return vs*es.steps.risers.filter(M=>p>=M).length/es.steps.count;const d=Kr.height(e,o);if(d!==void 0)return d;const[c,i]=zt(Et,e,o);if(c>0&&Math.abs(i)<2.2)return c>=vo?l0:i>=oo.across[0]?l0*bo.filter(M=>c>=M).length/bo.length:l0*c/vo;const[u,h]=zt(Ro,e,o);if(u>=0&&u<U1+1.1&&Math.abs(h)<1.1)return Tl(u,h);const[v,g]=zt(N0,e,o);if(v>-.5&&v<=qo&&Math.abs(g)<1.4)return l0;const[b,w]=zt(K0,e,o);return b>-1&&b<xo+1&&Math.abs(w)<2||_s(Jr,e,o).d<2?l0:0}function _s(e,o,s){let a={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],l=e.pts[r+1],p=l[0]-n[0],f=l[1]-n[1],d=Math.hypot(p,f);let c=((o-n[0])*p+(s-n[1])*f)/(d*d);c=Math.max(0,Math.min(1,c));const i=n[0]+p*c,u=n[1]+f*c,h=Math.hypot(o-i,s-u);h<a.d&&(a={d:h,s:t+c*d,side:Math.sign(p*(s-n[1])-f*(o-n[0]))}),t+=d}return a}function Ao(e,o,s,a=0){const[t,r]=zt(e.f,o,s);return t>=e.a0-a&&t<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function p0(e,o,s,a,t){return[oe(e,o,a),oe(e,s,a),oe(e,s,t),oe(e,o,t)]}function ql(e,o){const s=[];for(let a=0;a+1<e.pts.length;a++){const t=e.pts[a],r=e.pts[a+1],n=r[0]-t[0],l=r[1]-t[1],p=Math.hypot(n,l),f=n/p,d=l/p,c=-d*o,i=f*o,u=.02;if(s.push([[t[0]-f*u+c,t[1]-d*u+i],[r[0]+f*u+c,r[1]+d*u+i],[r[0]+f*u-c,r[1]+d*u-i],[t[0]-f*u-c,t[1]-d*u-i]]),a>0){const h=[];for(let v=0;v<16;v++){const g=v/16*Math.PI*2;h.push([t[0]+Math.cos(g)*o,t[1]+Math.sin(g)*o])}s.push(h)}}return s}function Bo(e,o,s,a){const t=o.map(([r,n,l])=>[r,a??n-s,l]);if(t.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(t[r],t[n],o[n],o[r])}}function Ea(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let c=1;c<=s;c++){const i=o[c-1],u=o[c];for(let h=0;h<4;h++){const v=(h+1)%4;e.quad(i[h],i[v],u[v],u[h])}}const[a,t,r,n]=o[0];e.quad(n,r,t,a);const[l,p,f,d]=o[s];e.quad(l,p,f,d)}function dr(e,o){Ea(e,o.map(({left:s,right:a,base:t,top:r})=>{if(!(r>t)||s[0]===a[0]&&s[1]===a[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],t,a[1]]]}))}function k1(e,o,s,a,t,r=[]){if(!(a>s))throw Error("Wall needs positive thickness");const n=[t,...r].map((c,i)=>{const u=c[0],h=c.at(-1);h&&u[0]===h[0]&&u[1]===h[1]&&(c=c.slice(0,-1));const v=ya(c);if(!v)throw Error("Empty wall contour");return v>0==(i===0)?c:[...c].reverse()}),l=([c,i],u)=>{const[h,v]=oe(o,c,u);return[h,i,v]},p=n.map(c=>c.map(([i,u])=>new H0(i,u))),f=ja.triangulateShape(p[0],p.slice(1)),d=n.flat();for(const c of[-1,1]){const i=e.vertexCount,u=[o.cx*c,0,o.cz*c];for(const h of d)e.vertex(l(h,c<0?s:a),u,...h);for(const[h,v,g]of f)c>0?e.tri(i+h,i+v,i+g):e.tri(i+h,i+g,i+v)}for(const c of n)c.forEach((i,u)=>{const h=c[(u+1)%c.length];e.quad(l(i,s),l(h,s),l(h,a),l(i,a))})}const Gl=()=>n0({key:"eva-mat",surface:`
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
}`}),Dl=()=>n0({key:"eva-cover",surface:`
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
}`});function ei(e,o,s){const a=Se(2708),t=e(n0({key:"eva-leaf",params:{side:Go},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new N(0,1,0),l=S=>S.toArray();function p(S,T,$,F=$*.65){F=Math.max(F,.0035);const se=T.clone().sub(S).normalize(),H=se.clone().cross(Math.abs(se.y)>.96?new N(1,0,0):n).normalize(),W=se.clone().cross(H),ae=$>.036?8:3;let de=S.clone().addScaledVector(H,$),ce=T.clone().addScaledVector(H,F);for(let C=1;C<=ae;C++){const le=Math.PI*2*C/ae,me=H.clone().multiplyScalar(Math.cos(le)).addScaledVector(W,Math.sin(le)),Ae=S.clone().addScaledVector(me,$),Le=T.clone().addScaledVector(me,F);r.quad(l(de),l(Ae),l(Le),l(ce)),$>.024&&(r.quad(l(S),l(Ae),l(Ae),l(de)),r.quad(l(T),l(ce),l(ce),l(Le))),de=Ae,ce=Le}}function f(S,T,$,F,se,H=0,W=a,ae=1){if($<.001)return;const de=Math.cos(T),ce=Math.sin(T),C=S.clone().add(new N(de*$,F,ce*$*ae)),le=S.clone().lerp(C,.49);le.y+=$*.21,t.seed=H+W();for(const me of[-1,1]){const Ae=le.clone().add(new N(ce*se*me,-se*.38,-de*se*me*ae)),Le=S.clone().lerp(C,.81).add(new N(ce*se*me*.66,$*.08,-de*se*me*ae*.66));t.quadUV(l(S),l(Ae),l(Le),l(C),[.5,0],[.5+me*.5,.48],[.5+me*.33,.81],[.5,1])}}function d(S,T,$,F=0,se=1){const H=a()*6;for(let W=0;W<$;W++){const ae=T*(.51+.6*a());f(S,H+W*2.4,ae,ae*(a()*1.9-.96),ae*(F?.43:.24),F,a,se)}}function c(S,T,$,F,se=0){const H=r.idx.length,W=t.idx.length;for(let ae=0;ae<F*(.55+s*.45);ae++){const de=ae*2.4,ce=$*Math.sqrt(a()),C=S.clone().add(new N(Math.cos(de)*ce,T*(.5+a()*.51),Math.sin(de)*ce));p(S,C,.009,.003);for(let le=1;le<=3;le++)d(S.clone().lerp(C,le/3),.089+$*.13,6);se&&a()<.23&&d(C,.048,7,se)}S.x>Mn-$-.12&&S.x<ys[1]+$+.12&&S.z>1&&(r.idx.length=H,t.idx.length=W)}for(const[S,T]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let $=S;$<T;$+=.14)c(new N($,P0($)+.05,1.31),.35+a()*.059,.137,9);for(let $=S+.51;$<T;$+=1.26+a()*.75)c(new N($,P0($)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[S,T]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let $=S;$<T;$+=.26)c(new N($,S>32?.66:P0(S)+.26,S>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function i(S,T,$,F,se){const H=S.clone().add(new N(Math.cos(T)*$,$*(.31+a()),Math.sin(T)*$));if(S.x<22?(F===3&&(H.y+=.76*$),H.z=Math.max(-1.24,Math.min(H.y<2.98?-.99:.72,H.z))):H.z=Math.max(-3.19,Math.min(-2.28,H.z)),se>.035){const W=S.clone().lerp(H,.43);W.y-=.09*$,W.x+=.11*$*Math.sin(T),p(S,W,se,se*.83),p(W,H,se*.83,se*.64)}else p(S,H,se,se*.64);if(F)for(let W=0;W<3;W++)i(H,T+W*2.1+a(),$*.66,F-1,se*.56);else{const W=S.x<22?.315:.263;for(let ae=0;ae<4;ae++)d(S.clone().lerp(H,.25*(ae+1)),W,9)}}const u=new N(31.47,.82,-3.05),h=e(o.pot);for(let S=0;S<20;S++){const T=($,F,se)=>[u.x+Math.cos($*Math.PI/10)*F,se,u.z+Math.sin($*Math.PI/10)*F];h.quad(T(S,.18,.82),T(S,.265,1.24),T(S+1,.265,1.24),T(S+1,.18,.82)),h.quad(T(S,.27,1.19),T(S,.27,1.26),T(S+1,.27,1.26),T(S+1,.27,1.19)),e(o.soil).quad(T(S,0,1.24),T(S+1,.27,1.24),T(S+1,.27,1.24),T(S,.27,1.24))}const v=new N(31.31,2.14,-2.91);p(u,v,.042);for(let S=0;S<8;S++)i(v,S*2.4,.23+.03*S,1,.018);c(new N(31.47,1.21,-3.05),.32,.21,14);const g=new N(17.34,.87,-1.31),b=new N(17.04,2.73,-1.03),w=new N(17.37,1.63,-1.26),M=[[g,.135],[g.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let S=0;S<12;S++){let T=function($,F){const[se,H]=M[$],W=F*Math.PI/6;return l(se.clone().add(new N(Math.cos(W)*H,0,Math.sin(W)*H)))};for(let $=1;$<M.length;$++)r.quad(T($-1,S),T($,S),T($,S+1),T($-1,S+1));r.quad(l(b),T(4,S+1),T(4,S+1),T(4,S))}for(const S of[-1,1]){const T=w.clone().lerp(b,S<0?.39:.68),$=T.clone().add(new N(S*.24,.32,.055)),F=$.clone().add(new N(S*.46,.43,.19));p(T,$,.069,.054),p($,F,.057,.039),i(F,S<0?2.7:.31,.58,2,.039)}for(let S=0;S<12;S++)i(b,S*2.4,.32+a()*.2,2,.028);for(let S=0;S<6;S++)i(b,S*1.04,.73+a()*.36,3,.081);for(let S=0;S<5;S++){const T=new N(8.97+a()*.77,.83,-2.98+a()*.5),$=T.clone().add(new N(a()*.48-.24,1.1+a(),a()*.54-.27));p(T,$,.094,.063);for(let F=0;F<9;F++){const se=.5+S*.82+F*Math.PI+.24*a(),H=$.clone().add(new N(Math.cos(se)*a()*.83,.32+a()*.76,Math.sin(se)*a()*.87));p($,H,.03,.015);const W=.29+a()*.73,ae=.53+a()*.91,de=.213+a()*.14;t.seed=.18+a()*.77;const ce=Math.cos(se),C=Math.sin(se);for(const le of[-1,1]){let me=H,Ae=H.clone().add(new N(C*.005*le,0,-ce*.005*le));for(let Le=1;Le<=9;Le++){const pt=Le/9,Xe=de*Math.pow(Math.sin(Math.PI*pt),.56),Ct=.24*Math.sin(pt*Math.PI),h0=H.clone().add(new N(ce*W*pt,ae*pt+Ct,C*W*pt)),m0=h0.clone().add(new N(C*Xe*le,-Xe*(.35+.27*Math.sin(pt*11+S)),-ce*Xe*le)),w0=(Le-1)/9;if(Le===1||Le===9||(F+3*S+Le*2+le)%13!==0)t.quadUV(l(me),l(h0),l(m0),l(Ae),[.5,w0],[.5,pt],[.5+.5*le,pt],[.5+.5*le,w0]);else{const A0=Ae.clone().lerp(m0,.8);t.quadUV(l(me),l(h0),l(A0),l(Ae),[.5,w0],[.5,pt],[.5+.5*le,pt],[.5+.5*le,w0])}me=h0,Ae=m0}}}}const z=Se(2706);function k(S){let T=S;const $=3+Math.floor(z()*5);for(let F=0;F<$;F++){const se=T.clone().add(new N(z()*.13-.065,-.108,-.027));p(T,se,.008,.006);for(let H=0;H<6;H++){const W=.086+z()*.105;f(se,H*2.4+F,W,W*(z()-.72),W*.32,0,z)}T=se}}function A(S,T,$,F,se=1){const H=(ae,de,ce,C=0)=>d(ae,de,ce,C,se),W=S.clone().lerp(T,.68);S.x>33&&W.set(34.25,2.98,-2.12),W.x-=.16,p(S,W,.032),p(W,T,.024);for(let ae=0;ae<6;ae++){const de=.28+.12*ae,ce=S.clone().lerp(W,de),C=ae%2?1:-1,le=ce.clone().add(new N((.09+a()*.21)*C,.21+a()*.19,(S.z>0?-.06:.06)*se));for(let me=1;me<=3;me++){const Ae=ce.clone().lerp(le,me/4),Le=Ae.clone().add(new N(C*(.06+.17*a()),a()*.29-.095,(S.z>0?-1:1)*.085*se));p(Ae,Le,.005,.002),H(Le,.165,6),F&&ae>2&&a()<.42&&H(Le,.065,6,F)}p(ce,le,.009),H(le,.177,9),H(ce,.126,6)}for(const ae of[-1,1]){let de=T;for(let ce=1;ce<=12;ce++){const C=T.clone().addScaledVector($,ce*ae/12);C.y+=.13*Math.sin(ce*.75)+.16*Math.sin(ce*.49+S.x)-.095*a(),p(de,C,.014),C.z>3&&C.x>7.45&&C.x<14.2&&ce%2===0&&k(C);for(let le=0;le<6;le++){const me=C.clone().add(new N(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*se));p(C,me,.004),H(me,.194,8),H(C.clone().lerp(me,.49),.154,5),F&&a()<.71&&H(me,.099,9,F)}de=C}}}for(const[S,T,$]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new N(S,P0(S),T),new N(S,P0(S)+2.06,T-.04),new N(S===16.63?1.34:S===22?1.02:1.81,0,0),$);A(new N(27.6,.94,.94),new N(27.6,2.78,.935),new N(.78,0,0),1,.165),A(new N(28.87,.86,-1.22),new N(28.68,3.68,-1.19),new N(1.49,0,0),1),A(new N(33.73,.66,-2.05),new N(34.33,3.38,-.89),new N(0,0,1.32),1),A(new N(11.27,.77,-5.43),new N(11.24,2.67,-4.58),new N(0,0,1.68),1),A(new N(24.05,.63,1.69),new N(24.09,2.74,2.16),new N(0,0,.94),1);for(let S=32.2;S<34.1;S+=.13){const T=new N(S,.68,-2.03);for(let $=0;$<13;$++)f(T,$*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let S=16.58;S<20.63;S+=.3){const T=new N(S,P0(16.3)+.295,-1.13);for(let $=0;$<9;$++)f(T,$*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const S of[18.52,20.86]){const T=new N(S,.65,4.1);p(T,T.clone().addScaledVector(n,2.54),.048);for(let $=0;$<10;$++)c(T.clone().addScaledVector(n,.236*$),.36,$>7?.12:.23,13)}const P=new N(17.86,3.17,3.82);p(new N(18,.65,3.82),P,.103,.082);for(let S=0;S<14;S++){const T=S*2.4,$=Math.cos(T),F=Math.sin(T);let se=P;for(let H=1;H<=17;H++){const W=H/17,ae=P.clone().add(new N($*W*1.43,2.37*W-(1.1+S*.128)*W*W,F*W*1.43));p(se,ae,.013*(1-W*.8));for(const de of[-1,1])f(ae,T+de*1.24,.38*Math.sin(Math.PI*W)+.04,-.215*W,.032);se=ae}}for(const S of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])c(new N(S,P0(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const S of[5.81,7.19,18.76,20.64])for(let T=0;T<5;T++)c(new N(S,P0(S)+.05,1.47+T*.125),.25+a()*.13,.092,7)}const _l=`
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
`,[jl,ha]=gn,Wl=`
  vec2 offsetMP=wp.xz-vec2(${Pe(Ss.ox)},${Pe(Ss.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Pe(Ss.ax)},${Pe(Ss.az)})),
               dot(offsetMP,vec2(${Pe(Ss.cx)},${Pe(Ss.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Pe(mn.paving.along[0])} && mp.x<${Pe(gn[0].a)} &&
       mp.y>=${Pe(mn.paving.across[0])} && mp.y<=${Pe(mn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${gn.map(({a:e,b:o,l:s,r:a,t,s:r})=>`
    if(mp.x>=${Pe(e)} && mp.x<${Pe(o)}) bounds=mix(vec2(${Pe(s)},${Pe(t)}),vec2(${Pe(a)},${Pe(r)}),(mp.x-${Pe(e)})/${Pe(o-e)});`).join("")}
    bool apron=mp.x>=${Pe(Xa.along[0])} && mp.x<${Pe(Xa.along[1])} && mp.y<${Pe(Xa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Pe(g1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Pe(ha.a)} && mp.x<${Pe(ha.b)})
        right=mix(${Pe(jl.s)},right,smoothstep(${Pe(ha.a)},${Pe(ha.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Pe(g1.columns)}*pitch/(right-bounds.x),mp.x-${Pe(gn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function e1(e){return e.slice(1).reduce((o,[s,a],t)=>{const[r,n]=e[t];return`(${o} + ${Pe(+(s-r).toFixed(4))} * westRamp(${Pe(n)},${Pe(a)},p.y))`},Pe(e[0][0]))}const Un=Da.terraces.find(e=>e.id==="north-pool-west-terrace").outline.slice(0,10),ti=d1.surfaces.find(e=>e.id==="north-pool-lawn-path"),Cl=ti.lines[0].slice(7,17),t1=Un.slice(1).map(([e,o],s)=>{const a=e-Un[s][0],t=o-Un[s][1],r=Math.hypot(a,t);return[-t/r,a/r]}),Ll=Un.map(([e,o],s)=>{const[a,t]=t1[Math.max(0,s-1)],[r,n]=t1[Math.min(s,t1.length-1)],l=ti.width/(1+a*r+t*n);return[e+l*(a+r),o+l*(t+n)]}),Rl=new Mo(Ue.ox,Ue.oz,Ue.ax,Ue.az),oi=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function pr(e=new lt(1,1,1),o="stucco"){return n0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Rl},uStains:Xt.uStains},surface:oi+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
// Three registry faces of 6265401UF1366N_part3 across the lawn.
// Reject returns and the reverse side so the lane keeps its own finish.
bool poolEastFace(vec2 p,vec2 n,vec2 a,vec2 b){
  vec2 d = normalize(b-a), front = vec2(d.y,-d.x);
  float u = dot(p-a,d);
  return dot(n,front)>.999 && abs(dot(p-a,front))<.012 && u>=-.001 && u<=length(b-a)+.001;
}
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
  // IMG_2204/2205. The grey and striped shades anchor the same line
  // of limewashed homes about 18 m from the fork, along the gate axis.
  // Include stepped returns and the western patios. The splash, crevice
  // and measured fixing traces remain independent of generic weathering.
  vec2 poolAxis = normalize(vec2(19.67,33.76));
  vec2 fromFork = wp.xz-vec2(-164.75,18.93);
  float alongPool = dot(fromFork,poolAxis);
  float crossPool = dot(fromFork,vec2(-poolAxis.y,poolAxis.x));
  float poolFront = smoothstep(-24.,-21.,alongPool)*(1.-smoothstep(-13.,-9.,alongPool))
    * smoothstep(-8.,-4.,crossPool)*(1.-smoothstep(22.,26.,crossPool));
  float poolWest = smoothstep(18.,21.,crossPool)*(1.-smoothstep(25.,28.,crossPool))
    * smoothstep(-21.,-17.,alongPool)*(1.-smoothstep(3.,7.,alongPool));
  poolFront = max(poolFront,poolWest);
  foot *= 1.-.73*poolFront;
  tide *= 1.-.79*poolFront;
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
  // Neither generic sill height follows the stepped pool frontage.
  drip *= 1.-poolFront;
  // IMG_3169/3170. The opposite white walls have no continuous row
  // of runoff marks at 0.82 or 3.50 m. Retain measured fixing stains.
  if (wp.x> -161. && wp.x< -151. && wp.z>8. && wp.z<24. && wn.x<-.8 &&
      (poolEastFace(wp.xz,wn.xz,vec2(-156.05,16.44),vec2(-160.67,8.75)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-154.74,20.31),vec2(-156.79,16.88)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-151.61,23.59),vec2(-153.87,19.79))))
    drip = 0.;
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
  // North Pool westSouth. The generic two sill levels start bands
  // across blank limewash on 6165501UF1366N_part2 edge 10. Keep the
  // positioned uStains above, the surface grain and the damp at grade.
  if (drip > 0. && poolEastFace(wp.xz,wn.xz,vec2(-194.47,24.95),vec2(-189.97,32.55)))
    drip = 0.;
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
}`})}const si=`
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
`;function Fl(){const{risers:e,stepAcross:o}=U0.level;return n0({key:"painted",surface:oi+si+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Pe(Et.ax)},${Pe(Et.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Pe(Et.ox)},${Pe(Et.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Pe(bo[0])} : (course < 1.5 ? ${Pe(bo[1])} : ${Pe(bo[2])});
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

  vec2 axis = vec2(${Pe(Ue.ax)},${Pe(Ue.az)});
  vec2 rel = wp.xz - vec2(${Pe(Ue.ox)},${Pe(Ue.oz)});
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
  float pitch = ${Pe(e[1]-e[0])};
  float rise = ${Pe(tt/e.length)};
  float indexStep = floor((along - ${Pe(e[0])}) / pitch + .5);
  float lip = along - (${Pe(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Pe(e.length)}
      && across > ${Pe(o[0])} && across < ${Pe(o[1])}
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
}`})}const ni=`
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
    vec2 lo = vec2(${Pe(U0.pebbleMat.along[0])},${Pe(U0.pebbleMat.across[0])});
    vec2 hi = vec2(${Pe(U0.pebbleMat.along[1])},${Pe(U0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${Pe(U0.frame.length)}/.06)) {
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
`;function Nl(e){const o=yo.hatches.find(r=>r.id==="np-east-deck-hatch"),a=Qn.ladders.flatMap(([r,n])=>[r,n]).map(r=>`vec2(${r.map(Pe).join(",")})`).join(","),t=Wt.degToRad(o.turn);return n0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Yr()}},surface:ni+Wr+Cr+`
uniform vec4 uLaneA[${$0.segments}]; uniform vec4 uLaneB[${$0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${$0.rectangles}]; uniform vec4 uRectB[${$0.rectangles}]; uniform vec4 uRectC[${$0.rectangles}];
uniform vec4 uMatA[${$0.mats}];
${Br}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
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
  vec2 tuftPixel = max(abs(dFdx(p)),abs(dFdy(p)));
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Pe(Ue.ox)},${Pe(Ue.oz)})) < 0.01;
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
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${e1(Un)};
    float pathX = ${e1(Cl)};
    float vergeX = ${e1(Ll)};
    float blend = smoothstep(11.25,14.5,p.y)*(1.-smoothstep(21.6,24.6,p.y));
    float limit = mix(pathX+1.2,vergeX,blend);
    // Scatter only the outer edge. Keep stone continuous at the riser.
    float nick = .054*(vnoise2(p*8.)-.5)+.023*(vnoise2(p*25.)-.5);
    limit += nick*blend;
    westDistance = p.x-limit;
    westWear = 1.-smoothstep(.53,.64,limit-pathX);
    if (p.x >= wallX-.04 && (p.x <= pathX || kind == 5.)) {
      kind = p.x <= limit ? 5. : 4.;
    }
  }
  // The stone curves back into the southbound trace at the last
  // measured wall corner. Keep the untraced garden beyond it open.
  // Round the end of the infill rather than cutting it off square.
  if (p.y>24.6 && p.y<26.24 && p.x> -190.49 && p.x< -186.65 && abs(wp.y)<.001) {
    float along = clamp((p.x+190.45)/3.05,0.,1.);
    float curve = 24.6+1.52*sqrt(max(0.,along*(2.-along)));
    if (p.y<=curve) kind=5.;
  }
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
  // IMG_3173 and 2517. Continue the flush binder to the south
  // kerb end, stopping under the lip and clear of the planted bed.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>23.56 && northGrid.x<23.702
      && northGrid.y>=.75 && northGrid.y<1.108) kind=1.;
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
    kind=eva.x<${Pe(g0.ramp.end)} && eva.y>=${Pe(g0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Pe(g0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Pe(To.miguelInset)};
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
    float pitch = upperEva ? ${Pe(g0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Pe(To.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Pe(To.aggregate)} : 0.115;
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
    // IMG_3173, 2517 and 2459. The grey stone continues across the
    // apron. Follow the actual stair toe and both projecting plinths
    // rather than widening the strip over the cut clay. Widths estimated.
    if (abs(wp.y)<.001 && northGrid.x>20.099 && northGrid.x<23.702
        && northGrid.y>.56 && northGrid.y<1.44) {
      vec2 hall = p-uRectA[0].xy;
      vec2 hallAxis = uRectA[0].zw;
      float along = dot(hall,hallAxis);
      float lateral = abs(dot(hall,vec2(-hallAxis.y,hallAxis.x)));
      // The binder follows straight cuts at the projecting corners.
      float pier = .17-max(-.32-along,1.535-lateral);
      float tip = min(northGrid.y-.63,lateral-1.65);
      float reach = max(max(pier,tip),along+.22);
      float aa = clamp(.5*max(northPixel.x,northPixel.y),.003,.028);
      // Ease both the edge filter and the grain into the lane margin
      // beyond the cut tiles. Keep the full width against the plinth.
      float fade = smoothstep(20.099,20.23,northGrid.x)*(1.-smoothstep(23.62,23.702,northGrid.x));
      border = mix(border,max(border,smoothstep(-aa,aa,reach)),fade);
      grit += fade*(.76*(vnoise2(p*83.)-.5)*resolved(.023)
                  + .30*(vnoise2(p*13.)-.5)*resolved(.14));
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
    // IMG_2204/2205. A broad buff apron with thin, irregular joints.
    // Retain the legacy stagger as a provisional module. Bleaching and
    // splash deposits span slabs, with only occasional dark open seams.
    if (!middle && plan.g > .5) {
      vec2 q = p-vec2(-176.66,20.09);
      Tile slab = tileLattice(p,vec2(.6,.4),.5);
      float stone = hash21(slab.id+17.);
      float cloud = fbm2(mat2(1.2,.37,-.5,1.8)*q);
      float wash = fbm2(mat2(4.,-1.,3.,7.)*q+1.4*cloud);
      float mineral = (vnoise2(q*36.+wash)-.5)*resolved(.032);
      float grain = (vnoise2(q*94.+cloud)-.5)*resolved(.014);
      float stain = smoothstep(.46,.83,.57*cloud+.43*wash+.30*mineral+.15*grain);
      float pit = smoothstep(.23,.48,mineral+.47*grain);
      // Filter narrow mortar to its average coverage at grazing angles.
      float px = max(.001,g_fw);
      float joint = (1.-smoothstep(.0004,.0016+.63*px,slab.edge))*min(1.,.003/px);
      float openJoint = smoothstep(.50,.79,wash+.22*mineral);
      c = mix(vec3(.88,.79,.645),vec3(.646,.501,.338),stain);
      c *= .94+.05*stone+.065*cloud+.098*mineral+.117*grain-.19*pit;
      // Occasional long, fine course lines are legible across the bay
      // in IMG_2205. Estimated pitch follows alternate legacy rows.
      float line = abs(mod(p.y+.40,.80)-.40);
      float seam = (1.-smoothstep(.0008,.002+.60*px,line))*min(1.,.006/px);
      joint = max(joint,seam);
      c *= 1.-joint*(.25+.37*openJoint);
      // Estimated loss of diffuse sky at the ladder flanges and beneath
      // the recessed toe on o4. Direct shadows still use the shadow map.
      vec2 sockets[4] = vec2[4](${a});
      float radius = 1.;
      for (int i=0;i<4;i++) radius = min(radius,length(p-sockets[i]));
      vec2 localPump = p-vec2(-171.28,19.6);
      float turn = radians(40.1);
      vec2 axis = vec2(cos(turn),sin(turn));
      vec2 box = abs(mat2(axis,vec2(-axis.y,axis.x))*localPump)-vec2(.535,.435);
      float toe = length(max(box,vec2(0.)));
      s.ao *= (.61+.39*smoothstep(.064,.109,radius))*(.34+.66*smoothstep(0.,.14,toe));
      rough = .65+.15*stain+.08*pit+.04*joint;
      h = .0015*wash+.00055*grain+.0008*mineral-.0011*pit-.0013*joint;
    } else {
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
    }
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
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
    // IMG_2204 and 2206. Continue the same mixed straw and short
    // turf around the western crescent. The old falloff left straight
    // mowing stripes across its narrow strip. This only shades existing
    // lawn pixels. Keep the floor, mulch and path boundaries unchanged.
    float westTurf = smoothstep(-191.,-188.,p.x)*(1.-smoothstep(-179.,-178.,p.x))
      *smoothstep(9.,12.,p.y)*(1.-smoothstep(26.,28.,p.y));
    gardenTurf = max(gardenTurf,westTurf);
    if (gardenTurf>0. && abs(wp.y)<.001) {
      // Rotate the scales independently. Attenuate fine detail in distant
      // or grazing views using the ground footprint computed before branching.
      vec2 field = p-vec2(-169.,20.);
      float dry = fbm2(field*1.36+5.);
      float clump = (vnoise2(mat2(5.,-4.,3.,6.)*field+dry)-.5)
        *(1.-smoothstep(.06,.15,g_fw));
      float shoot = (vnoise2(mat2(19.,12.,-14.,29.)*field+clump)-.5)
        *(1.-smoothstep(.014,.034,g_fw));
      float tip = (vnoise2(mat2(44.,-38.,51.,36.)*field+shoot)-.5)
        *(1.-smoothstep(.006,.016,g_fw));
      // Inverse of the recorded hatch plan rotation. The width of the
      // trampled fringe (roughly 4–13 cm) is provisional, as is the straw.
      vec2 q = p-vec2(${o.at.map(Pe).join(",")});
      vec2 cs = vec2(${Pe(Math.cos(t))},${Pe(Math.sin(t))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(Pe).join(",")});
      float border = min(length(max(d,vec2(0.))),max(0.,clayEdge-.36));
      float wear = 1.-smoothstep(.005,.09+.09*clump+.05*shoot,border);
      // Keep the straw in small groups. The photographed garden has
      // blades interleaved with dry tips rather than broad bare patches.
      float straw = .56*smoothstep(.29,.82,dry+.16*clump+.31*shoot+.22*tip);
      float fibre = (vnoise2(mat2(109.,-52.,33.,76.)*field+tip)-.5)
        *(1.-smoothstep(.003,.009,g_fw));
      vec3 turf = mix(vec3(.096,.182,.053),vec3(.316,.278,.125),straw);
      turf = mix(turf,vec3(.271,.201,.119),.72*wear);
      turf *= max(.35,1.+.22*clump+.58*shoot+.76*tip+.86*fibre);
      // IMG_3169. Short interleaved straw around the eastern hatch.
      // Use projected blade spacing across each axis so angled views
      // retain fine detail along the nearer axis without distance crawl.
      float pump = 1.-smoothstep(1.6,3.4,length(field));
      float across = (vnoise2(mat2(103.,26.,-38.,48.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(103.*tuftPixel.x+38.*tuftPixel.y,26.*tuftPixel.x+48.*tuftPixel.y)));
      float along = (vnoise2(mat2(42.,-59.,27.,115.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(42.*tuftPixel.x+27.*tuftPixel.y,59.*tuftPixel.x+115.*tuftPixel.y)));
      float stems = .64*across+.56*along;
      vec3 cut = mix(vec3(.138,.184,.075),vec3(.335,.29,.148),
        clamp(.15+straw+.51*stems+.42*wear,0.,1.));
      cut *= max(.29,1.+.16*clump+.27*shoot+.52*tip+.65*fibre+1.06*stems);
      turf = mix(turf,cut,pump);
      // IMG_2206. Resolve short crossed tufts on the western crescent.
      // Retain broad colour variation at grazing angles.
      if(westTurf>0.) {
        float blade = (vnoise2(mat2(17.,-6.,7.,23.)*field+clump)-.5)
          *(1.-smoothstep(.49,1.11,max(17.*tuftPixel.x+7.*tuftPixel.y,6.*tuftPixel.x+23.*tuftPixel.y)));
        float tuft = (vnoise2(mat2(9.,13.,-11.,7.)*field+.31*blade)-.5)
          *(1.-smoothstep(.50,1.10,max(9.*tuftPixel.x+11.*tuftPixel.y,13.*tuftPixel.x+7.*tuftPixel.y)));
        turf *= max(.45,1.+westTurf*(.66*blade+.53*tuft+.67*stems));
      }
      // Pale, threadbare tufts meet the limestone. Estimated wear
      // remains within a hand span and breaks up in sheltered patches.
      float foot = westWear*(1.-smoothstep(.015,.16+.11*clump,abs(westDistance)));
      turf = mix(turf,vec3(.345,.278,.141)*(.91+.47*shoot+.32*tip),
        foot*smoothstep(.17,.72,dry+.39*clump+.15*shoot));
      c = mix(c,turf,gardenTurf);
      h = mix(h,.002+.003*clump+.003*shoot+.002*tip-.002*wear,gardenTurf);
    }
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
  // IMG_3169 and 3170. Occlude indirect light beneath the leaning yucca
  // and the two runs of flowers in gateBorder. Estimated contact radii
  // in GATE metres, continuous across the lawn and broken stone.
  if (abs(wp.y)<.001 && kind>3.5 && garden< -4.8 && garden> -8.9 && gateSide>1. && gateSide<2.45) {
    vec2 q=vec2(-garden,gateSide);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    s.ao*=1.-max(.43*flowers,.66*(1.-smoothstep(.20,.52,foot)));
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
  ${_l}
  ${Wl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Vl(e="terracotta"){const o=T0.steps.map(({front:s,back:a,width:t,top:r})=>`vec4(${[s,a,t,r].map(Pe).join(",")})`);return n0({key:e,surface:ni+`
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
    vec2 d = wp.xz-vec2(${T0.origin.map(Pe).join(",")});
    vec2 along = vec2(${T0.along.map(Pe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Pe(T0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Pe(T0.tile)}+.5);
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
}`})}function $l(){return n0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${Pe(Ue.ox)},${Pe(Ue.oz)});
  vec2 axis = vec2(${Pe(Ue.ax)},${Pe(Ue.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${Pe(U0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${Pe(U0.level.rampLength)},${Pe(dt-U0.level.rampAcross[0])});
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
}`})}function Ul(){return n0({key:"roof",surface:`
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
}`})}function fa(e=new lt(.28,.14,.07),o="timber"){return n0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${Pe(tt+Oo)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${Pe(tt+Oo)};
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
  // IMG_2206. Dark stained west shutters and the shadowed recess
  // glimpsed through each louvre. Preserve the other timber finishes.
  if (vPSeed>9.5 && vPSeed<11.5) {
    s.albedo *= vec3(.48,.42,.44);
    if (vPSeed>10.5) s.ao=.36;
  }
  // The garden door still encodes its inset board heights as negative seeds.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${Pe(tt+Oo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function S1(e,o){return n0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Ol(){return n0({key:"glass",physical:!0,surface:`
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
}`})}function Hl(){const e=n0({key:"awning",surface:`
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
}`});return e.side=Go,e}function o1(e="leaves",o=.55){const s=n0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=Go,s}function Xn(e=new lt(.2,.15,.11),o="bark"){return n0({key:o,uniforms:{uBark:{value:e}},surface:`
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
}`})}function Bl(){return n0({key:"pot",surface:`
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
}`})}function Kn(e=null,o=new lt(.78,.78,.74),s="ceramic"){return n0({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Yl(){return n0({key:"coping",surface:`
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
}`})}function Xl(){return n0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Kl(){return n0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Zl(){return n0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Jl({centre:e,depths:o,steps:s}){return n0({key:"water",uniforms:{uBasin:{value:new Mo(...e,...o)},uFlight:{value:s?new Mo(...s.start,...s.forward):new Mo},uBend:{value:new N(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function Ql(){return n0({key:"pooltile",physical:!0,surface:`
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
}`})}function ur(e=6){return n0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function e2(){const e=n0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Go,e}function nn(e,o){return n0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function t2(){return n0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Pe(Ue.ox)},${Pe(Ue.oz)});
  vec2 axis = vec2(${Pe(Ue.ax)},${Pe(Ue.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Pe(zn.find(e=>e.side>0).bays[1])}
                          : ${Pe(zn.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${Pe(dt+.49)} : ${Pe(dt+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Pe(tt+Oo+.019)}) < .002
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
}`})}function o2(){return n0({key:"soilmound",surface:`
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
}`})}function s2(e,o,s){const a=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),Ea(o(a),Array.from({length:25},(d,c)=>{const i=-5.22+c*.052,u=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,u,i],[11.36,u,i],[11.36,2.69,i]]}));for(let d=0;d<12;d++){const c=-5.074+d*.079;s(r,11.51,11.55,c,c+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const d of[-5.66,-3.39]){s(a,11.65,11.78,d-.63,d+.63,4,5.92),s(r,11.63,11.66,d-.5,d+.5,4.1,5.72);for(let c=0;c<24;c++)s(r,11.592,11.633,d-.48,d+.48,4.11+c*.066,4.161+c*.066);s(a,11.55,11.79,d-.66,d+.66,5.73,5.85)}function n(d,c,i,u,h,v,g){const b=d-i/2,w=d+i/2,M=(A,P,S,T,$,F,se)=>s(A,P,S,c+(v>0?T:-$),c+(v>0?$:-T),u+F,u+se),z=g==="gate";z||M(e.glass,b,w,0,.035,0,h);for(const A of[b-.06,w])M(a,A,A+.06,-.012,z?.11:.122,-.04,h+.065);if(M(a,b-.09,w+.09,0,.11,h,h+.085),M(e.terracotta,b-.08,w+.08,0,.14,-.04,0),g==="grille"){for(let A=b;A<=w;A+=.106)M(t,A,A+.016,.118,.134,0,h);for(const A of[0,.19,h*.53,h-.18,h-.025])M(t,b,w,.104,.126,A,A+.024);for(const A of[b,w-.032])M(t,A,A+.032,.035,.14,0,h);M(r,d-.024,d+.024,.034,.06,0,h);return}const k=Math.ceil(i/.088);for(let A=0;A<k;A++){const P=b+A*i/k;M(A%5===1?e.timberBench:r,P,P+i/k-.003,.034,.063,.01,h)}for(const A of[b,d-.024,w-.048])M(r,A,A+.048,.06,.081,0,h);if(z){for(const A of[.01,h-.13])M(r,b,w,.064,.085,A,A+.112);M(e.brass,w-.14,w-.084,.064,.108,.89,1.04),M(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let A=.07;A<h-.06;A+=.06)M(r,b+.04,w-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[d,c,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(d,c,i,1.58,1.55,1,"grille");for(const[d,c,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(d,c,i,4.19,1.56,1,"shutter");for(const[d,c]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(d,c,1.38,4.05,1.63,-1,"shutter");for(const[d,c,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(a,d,c,i-.22,i+.108,6.18,6.36),s(a,d,c,i-.16,i+.045,6.36,6.47);s(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const d of[11.87,12.91])s(r,d,d+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const d of[29.55,31.97]){const c=d<31;s(a,c?d-.03:32,c?29.68:32.18,-1.9,-1.635,.32,1.15),s(a,c?d:32,c?29.68:d+.17,-1.86,-1.67,1.15,3.2),s(a,d-.03,d+.2,-1.9,-1.64,1.57,1.606)}Ea(o(a),Array.from({length:43},(d,c)=>{const i=Math.cos(Math.PI*(1-c/42)),u=30.845+1.155*i,h=3.12-.63*(1-Math.sqrt(1-i*i));return[[u,h,-2.08],[u,3.15,-2.08],[u,3.15,-1.765],[u,h,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(a,27.19,28,.832,.875,.42,.998);for(const d of[27.19,27.94])s(a,d,d+.06,.875,1.035,.42,.998);for(const[d,c]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(a,d,c,.947,1.08,.41,.91),s(a,d,c,.932,1.08,.91,.938);s(a,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const d of[31.86,32.056])for(const c of[-1.44,-1.226])s(t,d,d+.02,c,c+.02,2.58,2.89);const l=S1(new lt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const p=Dl();p.name="cast-lid";const f=o(p);for(let d=0;d<48;d++){let c=function(h,v){const g=29.99+Math.cos(h)*.192;return[g,P0(g)+v,-.63+Math.sin(h)*.192]};const i=d*Math.PI/24,u=(d+1)*Math.PI/24;for(const h of[1,-1]){const v=h>0?.004:-.01,g=[0,h,0],b=f.vertex([29.99,P0(29.99)+v,-.63],g,0,0),w=M=>f.vertex(c(M,v),g,.192*Math.cos(M),.192*Math.sin(M));f.tri(b,w(h>0?u:i),w(h>0?i:u))}f.quad(c(i,-.01),c(i,.004),c(u,.004),c(u,-.01))}for(const[d,c,i]of[[0,9.79,-1.06],[0,Mn,1.06],[ys[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let u=d;u<c;u+=.54){const h=Math.min(c,u+.54);s(a,u,h,i-.06,i+.06,.21,P0(u)+.114),s(a,u,h,i-.049,i+.049,P0(u)+.112,P0(u)+.124)}for(const d of[.45,26.08]){const c=P0(d);for(let i=0;i<57;i++)s(l,d-.055,d+.055,-1+i*.035,-.982+i*.035,c-.004,c+.007);for(const i of[d-.066,d+.055])s(l,i,i+.011,-1,1,c-.008,c+.008)}for(const[d,c,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const u=P0(d)+(d<4?.075:.007);s(l,d-i/2,d+i/2,c-i*.42,c+i*.42,u-.03,u),s(l,d-i*.46,d+i*.46,c-i*.38,c+i*.38,u,u+.004);for(let h=-5;h<=5;h++){const v=d+h*i*.075;s(l,v-.004,v+.004,c-i*.34,c+i*.34,u+.004,u+.006)}}for(const[d,c]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=P0(d),u=d===1.8?2.83:.61;if(s(e.ironGreen,d-.065,d+.065,c-.065,c+.065,i,i+u),s(e.lanternPane,d-.11,d+.11,c-.11,c+.11,i+u-.16,i+u+.042),s(t,d-.133,d+.133,c-.133,c+.133,i+u+.04,i+u+.086),u>1){for(let h=0;h<9;h++){const v=.18-.017*h;s(t,d-v,d+v,c-v,c+v,i+u+.086+h*.02,i+u+.106+h*.02)}s(e.steel,d-.16,d+.16,c-.02,c+.086,i+2.28,i+2.39)}}}const ai=()=>n0({key:"eva-pressed-clay",surface:dc+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Pe(g0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Pe(g0.face.porch)};
  bool tread=face==${Pe(g0.face.tread)};
  float approach=smoothstep(${Pe(g0.blendStart)},${Pe(g0.end)},uv.x);
  float pitch=(porch||tread)?${Pe(g0.porch.pitch)}:${Pe(g0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Pe(g0.porch.halfJoint)}:mix(${Pe(g0.clay.halfJoint)},${Pe(g0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Pe(g0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ri=()=>n0({key:"eva-lime",surface:`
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
}`}),ii=()=>n0({key:"eva-earth",surface:`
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
}`});function n2(e,o=1,s=!0){const a=new Fo;a.name="W2",a.position.set(to.ox,0,to.oz),a.rotation.y=Math.atan2(-to.az,to.ax);const t=ai(),r=ri(),n=ii(),l=new Map;function p(P){return l.has(P)||l.set(P,new Ut),l.get(P)}function f(P,S,T,$,F,se,H){p(P).box(S,se,$,T,H,F)}function d(P,S,T,$,F,se=0,H=!1){const W=[S,...jn.filter(de=>de>S&&de<T),T];function ae(de,ce){return[de,P0(de)+se,ce+(H?Co(de):0)]}for(let de=1;de<W.length;de++){const ce=W[de-1],C=W[de];p(P).quadUV(ae(ce,$),ae(ce,F),ae(C,F),ae(C,$),[ce,$],[ce,F],[C,F],[C,$])}}let c=0;for(const P of g0.drains)d(t,c,P-g0.drainHalfWidth,-1,1),d(e.ironBlack,P-g0.drainHalfWidth,P+g0.drainHalfWidth,-1,1),c=P+g0.drainHalfWidth;d(t,c,J0,-1,1,0,!0);const i=P=>{const[S,T]=zt(to,...oe(Ro,g0.ramp.end,-P));return[S,.5,T]};p(t).quadUV([J0,P0(J0),Co(J0)-1],[J0,P0(J0),Co(J0)+1],i(1.05),i(-1.05),[J0,-1],[J0,1],[J0+g0.gate-g0.ramp.end,1.05],[J0+g0.gate-g0.ramp.end,-1.05]),d(e.lawn,0,9.9,-6,-1,.07);for(const[P,S,T]of[[0,Mn,3.6],[ys[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])d(n,P,S,1,T,.06);for(const[P,S,T]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){d(t,P,S,1,T);for(const $ of[P-.11,S])f(r,$,$+.11,1.1,T,.25,P0($)+.115)}d(t,20.78,23.61,-1.5,-1),d(t,11.45,16.3,-1.82,-1),d(t,9.9,11.45,-5.15,-1),f(r,9.79,9.9,-6,-1,.26,P0(9.9)+.12),d(n,9.9,11.45,-6,-5.15,.06),f(r,9.9,11.45,-5.25,-5.15,.26,.918),d(t,24.24,29.5,1,1.24),f(r,24.32,28.55,1.21,3.24,.3,.67);function u(P,S,T,$,F=2){f(r,P,S,T,$,0,P0((P+S)/2)+F)}u(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])u(P,P+.19,3.71,10.4,1.86);u(2.9,6.025,3.49,3.71),u(6.975,15.19,3.49,3.71),u(15.19,15.41,3.6,4.72),u(15.19,18.9,4.51,4.73),u(20.5,24.25,4.51,4.73),f(e.timber,6.025,6.975,3.58,3.67,.73,2.69),f(e.timber,18.9,20.5,4.54,4.65,.6,2.68),u(11.66,11.86,-6.35,-1.801,5.7),u(11.45,11.69,-6.2,-5.075),u(11.45,11.69,-4.125,-1.78),f(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),u(11.69,11.92,-3.52,-1.8,5.68),u(12.94,16.3,-3.52,-1.8,5.68),f(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),f(r,11.92,12.94,-3.52,-1.8,2.91,6.45),f(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),u(16.3,20.78,-3.51,-1.5,5.65),u(23.61,29.54,-3.51,-1.49,5.72),f(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,S]of[[16.3,20.78],[23.61,29.54]]){f(e.painted,P,S,-1.5,-1,0,P0(P)+.29);const $=P0(P)+.29;f(n,P+.066,S-.066,-1.5+.01,-1.078,$,$+.022),f(r,P,S,-1.078,-.992,$,$+.067);for(const F of[P,S-.066])f(r,F,F+.066,-1.5,-1.078,$,$+.067)}u(29.54,29.68,-3.51,-1.8,5.77),u(32,34.2,-3.51,-2.27,5.77),f(r,29.68,32,-3.51,-1.8,3.13,6.31);function h(P,S,T,$,F,se,H=g0.face.tread){const W=p(e.terracotta),ae=[[P,se,T],[P,se,$],[S,se,$],[S,se,T]],de=ae.map(([C,,le])=>[C,F,le]);W.quad(de[3],de[2],de[1],de[0]);for(let C=0;C<4;C++){const le=(C+1)%4;W.quad(de[C],de[le],ae[le],ae[C])}const ce=p(t);ce.seed=H,ce.quadUV([P,se,T],[P,se,$],[S,se,$],[S,se,T],[P,T],[P,$],[S,$],[S,T]),ce.seed=g0.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,g0.face.porch),f(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),f(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,S)=>[P,P0(P)+S,Co(P)-1],g=(P,S)=>[[30.82,S,-1.8],v(30.82,P),v(32,P),[32,S,-1.8]];Bo(p(e.painted),g(0,.805),0,.32);const b=Gl();b.name="porch-mat",Bo(p(b),g(.015,.82),.015);for(const[P,S,T]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const $=(se,H)=>[se,P0(se),H],F=se=>Co(se)-1;p(t).quadUV($(P,T),$(P,F(P)),$(S,F(S)),$(S,T),[P,T-Co(P)],[P,-1],[S,-1],[S,T-Co(S)])}function w(P,S,T,$,F,se){const H=(W,ae)=>[W,P0(W)+F,ae];Bo(p(se),[H(P,$),H(P,Co(P)-1-T),H(S,Co(S)-1-T),H(S,$)],0,.25)}const M=34.18,z=(P,S)=>[P,P0(P)+.19,S];w(32.08,M-.08,0,-2.27,.17,r),Bo(p(n),[z(32.08,-2.27),z(32.08,Co(32.08)-1.081),z(M-.08,Co(M-.08)-1.081),z(M-.08,-2.27)],.02);for(const P of[32,M-.08])w(P,P+.08,0,-2.27,.24,r);const k=(P,S)=>[P,P0(P)+.24,Co(P)-1-S];Bo(p(r),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),w(M,J0,0,-1.96,.17,r),u(34.18,J0,-2.32,-1.91,2.27);const A=J0-32.94;p(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),d(t,29.5,J0,1,1.5,0,!0),u(24.24,25.01,1.04,1.23,2.08),u(26.02,28.65,1.04,1.23,2.08),u(24.24,24.44,1.23,3.43,2.08),u(24.24,28.65,3.14,3.43,5.68),f(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ea(p(e.painted),Array.from({length:31},(P,S)=>{const T=24.82+S*.047,$=2.91-.31*(T-25.5)**2;return[[T,2.66,.98],[T,$,.98],[T,$,1.32],[T,2.66,1.32]]}));for(const P of[24.9,26.02])f(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,S]of[[24.24,24.9],[26.13,28.42]])f(r,P,S,1.006,1.262,2.61,2.716);f(r,24.207,24.47,1.262,3.19,2.61,2.716),u(29.84,32.04,.99,3.43,5.68),f(r,28.65,29.84,1.04,3.42,3.01,6.26),f(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),f(e.painted,28.65,29.84,.93,1.96,.45,.71),f(e.painted,28.65,29.84,1.22,1.96,.71,.87),f(r,28.42,28.65,1.04,3.43,.42,6.26),f(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),f(r,32.04,32.94,.46,3.42,2.7,6.26),f(e.terracotta,32.04,32.94,.43,.66,.4,.57),f(r,31.91,32.04,.46,1.02,.31,6.26),f(r,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),s2(e,p,f),s&&ei(p,e,o);for(const[P,S]of l){const T=new t0(S.build(),P);T.name=P===t?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find($=>e[$]===P)??(P.name||"leaves")),T.castShadow=T.receiveShadow=!0,a.add(T)}return a}function a2(e,o){const s=new Fo;s.name="W2-planting",s.position.set(to.ox,0,to.oz),s.rotation.y=Math.atan2(-to.az,to.ax);const a=new Map;ei(n=>(a.has(n)||a.set(n,new Ut),a.get(n)),e,o);const t=new Set(Object.values(e)),r=Array.from(a,([n,l])=>{const p=new t0(l.build(),n);return p.name="W2-"+(Object.keys(e).find(f=>e[f]===n)??"leaves"),p.castShadow=p.receiveShadow=!0,s.add(p),p});return a.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const n of r)n.geometry.dispose(),t.has(n.material)||n.material.dispose()},s}function s1(e,o,s,a,t,r=t*.86){const[n,l]=oe(o,s,a);return{id:e,x:n,z:l,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:da,across:pa}=U0.pebbleMat,ci={id:"B0",lanes:Ho,rectangles:wo,mats:[s1("walkway",Ue,(da[0]+da[1])/2,(pa[0]+pa[1])/2,(da[1]-da[0])/2,(pa[1]-pa[0])/2),s1("inner",N0,4.85,0,.76),s1("miguel",K0,4.9,0,.8)]};function n1(e){return{value:new Mo(e.ox,e.oz,e.ax,e.az)}}function r2(e){const o=Jc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:n1(Ro),uSouth:n1(eo),uGateway:n1(Jt),uDeck:{value:new Mo(s0.x0,s0.x1,s0.z0,s0.z1)}}}function $s(e,o){const s=e.map(t=>t[0]),a=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function li(e){return $s(e.flatMap(({x0:o,x1:s,z0:a,z1:t})=>[[o,a],[s,t]]),0)}const zs={cervantes:R1(0),west:ko(2,0),eva:cs(0),east:cs(J0),south:bs(0,0),alberto:ko(pn,0)},Xs=[{id:"B0",bounds:Wn,joins:["cervantes","east","south","alberto"],surface:ci},{id:"E1",bounds:$s([zs.alberto,ko(Ra,0)],6),joins:["alberto"]},{id:"W1",bounds:$s([zs.west,zs.cervantes,ko(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$s([Ys(-2,-2),Ys(-2,10.5),Ys(53,-2),Ys(53,10.5),zs.west,zs.eva],3),joins:["west","eva"]},{id:"W2",bounds:$s([zs.eva,zs.east],4),joins:["eva","east"]},{id:"MP2",bounds:$s(gn.flatMap(({a:e,b:o,l:s,r:a,t,s:r})=>[bs(e,s),bs(e,t),bs(o,a),bs(o,r)]),4),joins:["south"]}],Ln=li(Xs.map(e=>e.bounds)),i2={x0:-245,x1:-75,z0:-35,z1:135},hi=li([i2,Ic,$s([[Ln.x0,Ln.z0],[Ln.x1,Ln.z1]],12)]),c2=Xs.flatMap(e=>e.surface?[e.surface]:[]);function l2(e,o,s){const a=[{id:"W1",build:()=>vl(o,s)},{id:"W2",build:()=>a2(o,s)}],t=new Set(Xs.map(n=>n.id));if(t.size!==Xs.length)throw Error("Duplicate section ID");for(const[n,[l,p]]of Object.entries(zs)){const f=Xs.filter(d=>d.joins.includes(n));if(f.length!==2||f.some(({bounds:d})=>l<d.x0||l>d.x1||p<d.z0||p>d.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:l})=>{if(!t.delete(n))throw Error("Unknown or duplicate garden "+n);const p=Xs.find(i=>i.id===n).bounds;let f;function d(){f==null||f.userData.dispose(),f=void 0}function c(i,u,h){const v=Math.hypot(Math.max(0,p.x0-i,i-p.x1),Math.max(0,p.z0-u,u-p.z1));if(!f&&v<=26)f=l(),e.add(f),f.updateWorldMatrix(!0,!0);else if(f&&v>(h?26:32))d();else return!1;return!0}return{update:c,release:d}});return{update(n,l,p=!1){let f=!1;for(const d of r)d.update(n,l,p)&&(f=!0);return f},dispose(){for(const n of r)n.release()}}}function h2(){const e=Y1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Y1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function f2(e,o,s,a){const t=a??Ln,r=a??hi,n=new N((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const l=n.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(l),p.lookAt(n),p.updateMatrixWorld(!0);const f=p.matrixWorldInverse.copy(p.matrixWorld).invert(),d=a?[a]:Xs.map(T=>T.bounds);let c=1/0,i=-1/0,u=1/0,h=-1/0;const v=new N;for(const T of d)for(const $ of[T.x0-3,T.x1+3])for(const F of[T.z0-3,T.z1+3])for(const se of[a?-4:-.5,8])v.set($,se,F).applyMatrix4(f),c=Math.min(c,v.x),i=Math.max(i,v.x),u=Math.min(u,v.y),h=Math.max(h,v.y);let g=1/0,b=-1/0;for(const T of[r.x0,r.x1])for(const $ of[r.z0,r.z1])for(const F of[a?-4:-1,14])v.set(T,F,$).applyMatrix4(f),g=Math.min(g,-v.z),b=Math.max(b,-v.z);p.left=c,p.right=i,p.bottom=u,p.top=h,p.near=Math.max(.5,g-5),p.far=b+5,p.updateProjectionMatrix();const w=i-c,M=h-u,z=s/Math.max(w,M),k=Math.min(s,Math.max(256,Math.ceil(w*z/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(M*z/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=p.far-p.near,S=Math.max(w,M)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=S*2.6,e.shadow.radius=1,Xt.uPcss.value.set(P,S,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:S}}const mr="villacana-pilot-settings-v2";class vr{constructor(o={}){Be(this,"value");Be(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(mr)??"{}")}catch{}this.value={...nr,...s,...o},this.value.quality in Bs||(this.value.quality=nr.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(mr,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function d2(){const{scene:e}=await new Di().loadAsync(Zi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(qs.x,qs.soil-.012,qs.z),e.rotation.y=qs.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof t0))return;const s=o.material,a=s.name==="banana-leaf";o.material=n0({key:s.name,params:{side:Go,map:s.map,alphaTest:s.alphaTest},translucency:a,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Va=Da.terraces.find(e=>e.id==="north-pool-north-patios"),ta=Da.terraces.find(e=>e.id==="north-pool-west-terrace"),uo=ta.rise,gr=ta.outline,ua=ta.planting,kn=Va.rise,p2=Va.planting;function fi({outline:e,openings:o,rise:s,edges:a}){return a.map(({kind:t},r)=>{const n=e[r],l=e[(r+1)%e.length],p=Math.hypot(l[0]-n[0],l[1]-n[1]),f=(l[0]-n[0])/p,d=(l[1]-n[1])/p,c=(h,v=0)=>[n[0]+f*h+d*v,n[1]+d*h-f*v],i=o.find(h=>h.edge===r),u=i?[[0,i.at],[i.at+i.width,p]]:[[0,p]];return{kind:t,point:c,dx:f,dz:d,len:p,solid:u,cut:i,rise:s}})}const di=fi(Va),us=fi(ta);function u2(e,o){const s=[],{thickness:a,coping:t}=ta.face;for(const{point:r,kind:n,dx:l,dz:p,len:f,cut:d,rise:c}of us){const i=(F,se,H,W,ae,de,ce)=>{const[C,le]=r((se+H)/2,(W+ae)/2);F.obox(C,le,l,p,H-se,ae-W,de,ce)};if(!d){if(s.push(r(0)),n==="house")continue;i(e.stucco,-.04,f+.04,0,a,-.06,c-.005),n==="face"&&i(e.painted,-.04,f+.04,-t.overhang,a,c-.005,c+t.height);continue}const{stair:u,width:h}=d,v=c/u.risers,g=(u.risers-1)*u.tread;s.push(r(0),r(0,g),r(h,g),r(h));for(const F of[-a,h])i(e.stucco,F,F+a,0,g,-.06,c-.005),i(e.painted,F,F+a,0,g,c-.005,c+t.height);const b=(F,se,H)=>{const[W,ae]=r(F,se);return[W,H,ae]};for(let F=0;F<u.risers;F++){const se=F*u.tread,H=F*v,W=F===u.risers-1;i(e.terra,0,h,se,W?se+.04:g,H,H+v-(W?.004:0));const ae=Math.round(h/(v*.8));o.quadUV(b(0,se-.002,H),b(h,se-.002,H),b(h,se-.002,H+v),b(0,se-.002,H+v),[0,0],[ae,0],[ae,1],[0,1])}const w=h-.08,M=.12,z=g+.35,k=F=>v+.9+(c-v)*(F-M)/(z-M);for(const F of[M,g/2,z]){const se=v*Math.min(u.risers,1+Math.floor(F/u.tread));i(e.ironB,w-.02,w+.02,F-.02,F+.02,se-.004,k(F)),i(e.ironB,w-.049,w+.049,F-.05,F+.05,se-.003,se+.012),i(e.ironB,w-.031,w+.031,F-.031,F+.031,se+.011,se+.037),i(e.ironB,w-.025,w+.025,F-.025,F+.025,k(F)-.067,k(F)-.036)}const A=e.ironB,P=.0225,S=F=>[b(w-P,F,k(F)-P),b(w+P,F,k(F)-P),b(w+P,F,k(F)+P),b(w-P,F,k(F)+P)],T=S(M-P),$=S(z+P);A.quad(...T),A.quad($[3],$[2],$[1],$[0]);for(let F=0;F<4;F++){const se=(F+1)%4;A.quad(T[F],$[F],$[se],T[se])}}o.horizontal(s,uo),g2(e,uo,o)}function m2(e){const o=new Ut,s=[],{thickness:a,coping:t}=Va.face,r=kn;for(const{kind:n,point:l,dx:p,dz:f,solid:d,cut:c}of di){const i=(M,z,k,A,P,S,T)=>{const[$,F]=l((z+k)/2,(A+P)/2);M.obox($,F,p,f,k-z,P-A,S,T)};if(s.push(l(0)),n==="house")continue;for(const[M,z]of d){const k=M===0?M-.02:M,A=c&&M===0?z:z+.02;i(e.stucco,k,A,0,a,-.06,r-.005),n==="face"&&i(e.painted,k,A,-t.overhang,a,r-.005,r+t.height)}if(!c)continue;const{at:u,width:h,stair:v}=c,g=u+h,b=v.tread,w=r/v.risers;s.push(l(u),l(u,b),l(g,b),l(g)),i(e.stucco,u,g,0,b,-.06,w-.004),i(e.stucco,u,g,b,b+.04,w-.006,r-.004),o.horizontal([l(u),l(u,b),l(g,b),l(g)],w);for(const M of[0,b]){const z=M===0?w:r;i(e.painted,u,g,M-.004,M+.052,z-.018,z+.006)}for(const M of[u-a,g])i(e.stucco,M,M+a,a-.002,b,-.06,r-.005),i(e.painted,M,M+a,a,b,r-.005,r+t.height)}return o.horizontal(s,r),u2(e,o),o}const pi=[0,.2,.7,.7],ui=[.86,.2,1,.9],mi=[0,0,.7,.7];function a1(e,o,s){const{at:a,turn:t=0}=yo.furniture.find(u=>u.id===e),r=e==="nw-terrace-bistro"?".2,.205":".205,.2",n=t*Math.PI/180,l=Math.cos(n),p=Math.sin(n),[f,d,c,i]=o;return`{
    vec2 q=mat2(${l},${p},${-p},${l})*(wp.xz-vec2(${a.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${f},${d}),vec2(${c/2-.048},${i/2-.048}),.0205,.755);
      ${s.map(([u,h])=>`contact*=footprint(q-vec2(${u},${h}),vec2(${r}),.015,.455);`).join(`
`)}
    }
  }`}function r1(e,o){const{at:s,turn:a=0}=yo.furniture.find(l=>l.id===e),t=a*Math.PI/180,r=Math.cos(t),n=Math.sin(t);return`{
    vec2 q=mat2(${r},${n},${-n},${r})*(wp.xz-vec2(${s.join(",")}));
    ${o}
  }`}function v2(){return n0({key:"north-patio-stone",surface:Cr+`
// Soft sky loss under the top and a short, stronger contact at each
// leg. Only modulate diffuse bounce and reflections. Direct shadows
// remain the responsibility of the light's shadow map.
float footprint(vec2 q,vec2 span,float radius,float height){
  vec2 leg=abs(q)-span;
  float foot=length(max(abs(leg)-radius,vec2(0.)));
  float edge=length(max(leg,vec2(0.)));
  float shade=1.-smoothstep(.0,.52*height,edge);
  return (1.-.31*shade)*(.38+.62*smoothstep(.0,.084,foot));
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  if(wn.y>.99 && abs(wp.y-${kn.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${r1("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${r1("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${r1("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${uo.toFixed(3)})<.001) {
    float contact=1.;
    ${a1("nw-terrace-table",pi,[[0,-.42]])}
    ${a1("nw-terrace-dining",ui,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${a1("nw-terrace-bistro",mi,[[-.62,0],[.62,0]])}
    float base=length(max(abs(wp.xz-vec2(-191.7,15.9))-.215,vec2(0.)));
    s.ao*=contact*(.40+.60*smoothstep(.0,.084,base));
  }
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  // Only the folded canopy is above the highest landing in this batch.
  // Warm unbleached cloth, with a darker valley down each pleat.
  if(wp.y>1.5) {
    vec2 radial=wp.xz-vec2(-191.7,15.9);
    float fold=dot(normalize(radial),normalize(wn.xz));
    float weave=vnoise2(vec2(wp.y,length(radial))*142.);
    s.albedo=vec3(.79,.72,.61)*(.63+.37*smoothstep(.36,.93,fold))*(.95+.09*weave);
    s.rough=.91;
    s.height=.00035*weave;
  } else if(abs(wn.y)<.5) {
    float w=clamp(.48*length(pixel),.008,.42);
    float lattice=abs(p.x+p.y-.5);
    float line=1.-smoothstep(.10-w,.10+w,lattice);
    float dotMask=1.-smoothstep(.12-w,.12+w,length(p));
    float grout=1.-smoothstep(.018-w,.018+w,.5-max(p.x,p.y));
    vec3 glaze=mix(vec3(.035,.083,.188),vec3(.71,.651,.537),max(line,dotMask));
    glaze=mix(glaze,vec3(.37,.32,.26),grout);
    glaze=mix(glaze,vec3(.308,.313,.327),smoothstep(.22,.60,length(pixel)));
    // Shaded joint below a worn clay edge, both integrated over
    // the pixel footprint even at a grazing viewing angle.
    float f=max(.008,pixel.y);
    float edge=clamp(.5+(tile.y-1.)/f,0.,1.);
    float shadow=clamp(.5+(tile.y-.925)/f,0.,1.)-edge;
    float wear=clamp(.5+(tile.y-1.19)/f,0.,1.);
    vec3 clay=mix(vec3(.40,.133,.092),vec3(.54,.196,.12),
      hash21(vec2(floor(tile.x*.5),floor(wp.y*6.-uv.y+.5))));
    s.albedo=glaze*(1.-edge-.53*shadow)+clay*edge+vec3(.22,.16,.115)*wear;
    s.rough=mix(.53,.81,edge);
    s.height=0.;
  }
  return s;
}`})}function g2(e,o,s){const a=e.painted;function t(h){const{at:v,turn:g=0}=yo.furniture.find(P=>P.id===h),b=g*Math.PI/180,w=Math.cos(b),M=Math.sin(b);function z(P,S,T,$,F,se){const H=v[0]+w*P+M*S,W=v[1]-M*P+w*S;if(a.obox(H,W,w,-M,T,$,o+F,o+se),F>0){const ae=(de,ce)=>[H+(de*w*T+ce*M*$)/2,o+F,W+(ce*w*$-de*M*T)/2];a.quad(ae(-1,-1),ae(1,-1),ae(1,1),ae(-1,1))}}function k(P,S,T,$){for(const H of[-1,1]){for(const W of[-1,1])z(P+H*(T/2-.048),S+W*($/2-.048),.041,.041,0,.728);z(P,S+H*($/2-.048),T-.112,.032,.667,.725),z(P+H*(T/2-.048),S,.032,$-.112,.667,.725)}const F=8,se=(T-.06)/F;for(const H of[-1,1])z(P+H*(T/2-.015),S,.03,$,.725,.755),z(P,S+H*($/2-.015),T-.06,.03,.725,.755);for(let H=0;H<F;H++)z(P+(H-3.5)*se,S,se-.004,$-.06,.726,.754)}function A(P,S,T,$=!1){const F=(se,H,W,ae,de,ce)=>$?z(P+H*T,S+se,ae,W,de,ce):z(P+se,S+H*T,W,ae,de,ce);for(const se of[-1,1])F(se*.205,-.2,.03,.03,0,.42),F(se*.205,.2,.03,.03,0,.865);F(0,0,.46,.46,.42,.455);for(let se=0;se<5;se++){const H=.485+se*.08;F(0,.2,.397,.022,H,H+.057)}}return{table:k,chair:A}}const r=t("nw-terrace-table");r.table(...pi),r.chair(0,-.42,-1);const[n,l]=yo.furniture.find(h=>h.id==="nw-terrace-folded-parasol").at;a.obox(n,l,1,0,.43,.43,o,o+.075),a.obox(n,l,1,0,.042,.042,o+.075,o+2.54),a.obox(n,l,1,0,.076,.076,o+2.51,o+2.56);const p=(h,v,g)=>{const b=h*Math.PI/8;return[n+g*Math.cos(b),o+v,l+g*Math.sin(b)]},f=h=>p(h,h%2?1.17:1.08,h%2?.117:.169),d=h=>p(h,2.2,h%2?.054:.08),c=h=>p(h,2.52,.032);for(let h=0;h<16;h++)s.quad(f(h),f(h+1),p(h+1,1.26,.02),p(h,1.26,.02)),s.quad(f(h),d(h),d(h+1),f(h+1)),s.quad(d(h),c(h),c(h+1),d(h+1));const i=t("nw-terrace-dining");i.table(...ui);for(const h of[-1,1])for(const v of[-.25,.25])i.chair(.86+v,.2+h*.75,h);const u=t("nw-terrace-bistro");u.table(...mi);for(const h of[-1,1])u.chair(.62*h,0,h,!0)}const Rn=29.04,Ia=[1.3,2.2,4.7,5.6,6.5,7.4];function w2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(a,t,r,n)=>{const l=Math.max(a-e,0,e-t),p=Math.max(r-o,0,o-n);return l*l+p*p<.2*.2};if(e<-.1){const a=o<0?-1:1;return s(-.916,-.885,a*.729-.016,a*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const a of Ia)if(s(a-.4,a+.4,.79,1.36))return!0;return!1}function x2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<dt-.326||s>dt+.53)return!1;const a=(r,n,l,p)=>{const f=Math.max(r-e,0,e-n),d=Math.max(l-s,0,s-p);return f*f+d*d<.2*.2},t=dt+.3;return o<0?a(-.33,.048,dt-.126,t+.028)||a(-.36,-.28,dt-.05,t):a(-.317,.043,dt-.123,t+.026)||a(-.329,-.317,1.622,t+.026)||a(-.332,.036,dt-.097,t+.022)||a(-.344,-.332,1.622,t+.022)}const Zs=z0(no.lane.to,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),vi=.0101,Qo=.742,b2=(e,o)=>oe(Zs,-e+vi*o,o);function y2(e,o){if(Math.abs(e-Zs.ox)>2.1||Math.abs(o-Zs.oz)>2.1)return!1;const[s,a]=zt(Zs,e,o),t=-s+vi*a;return Math.abs(a)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(a)>.705}function M2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=f=>{const d=-.544+f,c=[oe(Jt,d,1.6-f)];for(let i=0;i<=32;i++){const u=i*Math.PI/32;c.push(oe(Jt,-3.6-f*Math.sin(u),1.6-f*Math.cos(u)))}return c.push(oe(Jt,d,1.6+f)),c},n=e.painted,l=t.map(([f])=>r(f));n.horizontal(l[0],t[0][1],!1);const p=(f,d)=>{const[c,i]=l[f][d];return[c,t[f][1],i]};for(let f=0;f<l[0].length;f++){const d=(f+1)%l[0].length;for(let c=1;c<t.length;c++)n.quad(p(c-1,f),p(c-1,d),p(c,d),p(c,f))}e.coir.horizontal(l[l.length-1],t[t.length-1][1])}function z2(e){const o=(s,a,t,r)=>{const n=r.map(([l,p])=>b2(l,a*p));a<0&&n.reverse(),s.horizontal(n,t);for(let l=0;l<n.length;l++){const[p,f]=n[l],[d,c]=n[(l+1)%n.length];s.quad([p,-.012,f],[d,-.012,c],[d,t,c],[p,t,f])}};for(const s of[1,-1]){const a=s>0,t=a?5.91:1.67,r=a?7.34:1.81,n=Qo,l=.886,p=l-.006,f=e.painted.seed;e.painted.seed=a?2800:2197,o(e.painted,s,a?.5:.208,[[n,n],[t,n],[t,l],[l,l],[l,r],[n,r]]),e.painted.seed=f,a?o(e.coir,s,.385,[[p,p],[t,p],[t,2.09],[1.93,2.09],[1.93,r],[p,r]]):o(e.coir,s,.138,[[p,p],[t,p],[t,r],[p,r]])}}function k2(e){const[,o,s]=Ho.find(l=>l.id==="cervantes").pts,a=z0(o,[s[0]-o[0],s[1]-o[1]]),t=(l,p,f,d,c,i,u)=>{const[h,v,g,b]=p0(a,p,f,-c,-d),w=([M,z],k)=>[M,k,z];l.quad(w(b,i),w(g,i),w(g,u),w(b,u)),l.quad(w(v,i),w(h,i),w(h,u),w(v,u)),l.horizontal([h,v,g,b],u)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),lo(e.painted,a,1.85,.91,5.99,-1.9,-1.87),lo(e.painted,a,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=oe(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function S2(e){const o=new Ut,s=(r,n,l,p,f,d)=>{const[c,i]=oe(Zs,-(r+n)/2,(l+p)/2);o.obox(c,i,Zs.ax,Zs.az,n-r,p-l,f,d)};o.seed=-1,s(.768,1.205,-Qo,Qo,-.006,.0015),o.seed=0,s(.9,1.06,-Qo,Qo,.0015,.003),o.seed=1,s(.9,.914,-Qo,Qo,.003,.006),s(1.046,1.06,-Qo,Qo,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;s(.914,1.046,Math.max(-Qo,n-.008),Math.min(Qo,n+.008),.003,.006)}const a=n0({key:"elena-corner-drain",surface:`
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
}`}),t=new t0(o.build(),a);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function lo(e,o,s,a,t,r,n){e.horizontal(p0(o,a,t,r,n),s,!1)}function P2(e){const{from:o,to:s}=no.lane,a=z0(o,[s[0]-o[0],s[1]-o[1]]),t=(z,k,A,P,S,T,$)=>{const[F,se]=oe(a,(k+A)/2,(P+S)/2);z.obox(F,se,a.ax,a.az,A-k,S-P,T,$)},r=(z,k,A,[P,S,T,$],[F,se,H,W])=>{t(z,P,S,T,$,k,A),P<F&&lo(z,a,k,P,F,T,$),se<S&&lo(z,a,k,se,S,T,$),T<H&&lo(z,a,k,F,se,T,H),W<$&&lo(z,a,k,F,se,W,$)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:l,width:p}=no.gardenWindow,f=-1.5-p/2,d=-1.5+p/2,c=n+l;t(e.timberDark,19.675,19.715,f,d,n,c);for(let z=0;z<24;z++){const k=n+z*l/24;t(e.timberDark,19.713,19.73,f+.025,d-.025,k,k+l/24-.007),z>0&&lo(e.timberDark,a,k,19.715,19.73,f+.025,d-.025)}t(e.painted,19.66,19.84,f-.045,d+.045,n-.075,n-.021),lo(e.painted,a,n-.075,19.68,19.84,f-.045,d+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,f-.053,d+.053],[19.66,19.84,f-.045,d+.045]);for(let z=0;z<=6;z++){const k=f+.02+z*(p-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,n,c)}for(const z of[n+.05,c-.055]){t(e.ironG,19.798,19.822,f,d,z,z+.023);for(const k of[f+.02,d-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,z,z+.023)}const i=oe(a,18.55,1.16),u=oe(a,19.55,.819),h=u[0]-i[0],v=u[1]-i[1],g=Math.hypot(h,v);e.painted.obox((i[0]+u[0])/2,(i[1]+u[1])/2,h/g,v/g,g,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(ae,de,ce)=>{const[C,le]=oe(a,19.952+ae,de);return[C,ce,le]},S=(ae,de,ce,C,le,me)=>{t(A,19.952+ae,19.952+de,ce,C,le,me),lo(A,a,le,19.952+ae,19.952+de,ce,C)};S(.002,.045,1.253,1.349,1.807,2.035),S(-.014,.014,.913,1.318,1.973,1.993);const T=(ae,de,ce)=>{for(let C=0;C<de.length;C++){const le=(C+1)%de.length;ae.quad(de[C],de[le],ce[le],ce[C])}},$=new Ws([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([ae,de])=>new N(0,de,ae))),F=ae=>{const de=$.getPoint(ae),ce=$.getTangent(ae),C=(le,me)=>P(le,de.z-me*ce.y,de.y+me*ce.z);return[C(-.006,-.005),C(.006,-.005),C(.006,.005),C(-.006,.005)]};let se=F(0);A.quad(se[3],se[2],se[1],se[0]);for(let ae=1;ae<=54;ae++){const de=F(ae/54);T(A,se,de),se=de}A.quad(se[0],se[1],se[2],se[3]);const H=(ae,de,ce=0,C=.954)=>[P(ce+ae,C+ae,de),P(ce+ae,C-ae,de),P(ce-ae,C-ae,de),P(ce-ae,C+ae,de)];S(-.074,.074,.954-.074,.954+.074,2.054,2.072),T(e.ceramic,H(.063,2.07),H(.107,2.304));for(const ae of[-1,1])for(const de of[-1,1])T(A,H(.007,2.069,.062*ae,.954+.062*de),H(.007,2.305,.106*ae,.954+.106*de));S(-.118,.118,.954-.118,.954+.118,2.302,2.315),S(-.128,.128,.954-.128,.954+.128,2.314,2.329),T(A,H(.114,2.327),H(.077,2.418)),S(-.079,.079,.954-.079,.954+.079,2.416,2.423);const W=ae=>{const de=([C,le])=>Array.from({length:10},(me,Ae)=>{const Le=Ae*Math.PI/5;return P(C*Math.cos(Le),.954-C*Math.sin(Le),le)});let ce=de(ae[0]);for(const C of ae.slice(1)){const le=de(C);T(A,ce,le),ce=le}A.horizontal(ce.map(([C,,le])=>[C,le]),ce[0][1])};W([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),W([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((i[0]+u[0])/2+.15*a.cx,(i[1]+u[1])/2+.15*a.cz,h/g,v/g,g,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const b=Rn,w=(z,k,A,P,S,T,$)=>t(z,b+k,b+A,P,S,T,$);w(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),w(e.painted,-.565,.565,1.925,2.04,.34,1.82),w(e.painted,-.63,.63,1.57,2.02,.055,.37),lo(e.painted,a,.055,b-.63,b+.63,1.57,2.02),lo(e.terra,a,.37,b-.657,b-.63,1.546,2.02),lo(e.terra,a,.37,b+.63,b+.657,1.546,2.02),lo(e.terra,a,.37,b-.63,b+.63,1.546,1.57),w(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[b-.564,b+.564,1.858,1.925],[b-.563,b+.563,1.882,1.925]);for(const z of[-.474,.438])w(e.painted,z,z+.036,1.822,1.929,1.403,2.486);w(e.painted,-.438,.438,1.823,1.927,2.429,2.487),lo(e.painted,a,2.429,b-.438,b+.438,1.823,1.925),lo(e.terra,a,1.365,b-.475,b+.475,1.805,1.925),lo(e.stucco,a,1.81,b-.565,b+.565,2.04,2.415),r(e.painted,2.485,2.585,[b-.6,b+.6,1.79,2.41],[b-.565,b+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){w(e.ironG,-.557,.557,1.606,1.629,z,z+.018),lo(e.ironG,a,z,b-.557,b+.557,1.606,1.629);for(const k of[-.548,.548])w(e.ironG,k-.01,k+.01,1.615,1.932,z,z+.018),lo(e.ironG,a,z,b+k-.01,b+k+.01,1.629,1.925)}const M=(z,k,A)=>{const[P,S]=oe(a,b+z,k);return[P,A,S]};for(let z=0;z<11;z++){const k=(z-5)*.109,A=z%2===1,P=($,F)=>{const se=A?20:1,H=(W,ae)=>{const de=Math.PI*(4*W/se+ae/2+.25);return M(k+.013*Math.cos(de),1.608+.013*Math.sin(de),$+(F-$)*W/se)};for(let W=0;W<se;W++)for(let ae=0;ae<4;ae++)e.ironG.quad(H(W,ae),H(W+1,ae),H(W+1,ae+1),H(W,ae+1))},S=.013*Math.SQRT1_2;if(e.ironG.horizontal(p0(a,b+k-S,b+k+S,1.608-S,1.608+S),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const T=($,F,se)=>{const H=Math.PI*$/8;return M(k+(.045+F)*Math.cos(H),se,1.59+(.069+F)*Math.sin(H))};for(let $=0;$<16;$++){for(const F of[1.598,1.618]){const se=F===1.618?$:$+1,H=2*$+1-se;e.ironG.quad(T(se,.008,F),T(H,.008,F),T(H,-.008,F),T(se,-.008,F))}for(const F of[-.008,.008]){const se=F<0?$:$+1,H=2*$+1-se;e.ironG.quad(T(se,F,1.618),T(H,F,1.618),T(H,F,1.598),T(se,F,1.598))}}}M2(e),z2(e),k2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function A2(e,o){const s=new Ut,a=(n,l,p,f,d,c)=>{const[i,u]=oe(o,Rn+n,(p+f)/2);s.obox(i,u,o.ax,o.az,l,f-p,d,c)};s.seed=-3,a(0,1.314,1.546,2.02,.37,.405),s.seed=-2,a(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){s.seed=0;for(const l of[n-.194,n+.194])a(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,l,l+.052);const p=Rn+n;l>1.404&&lo(s,o,l,p-.172,p+.172,1.852,1.896)}for(const l of[0,1])for(let p=0;p<15;p++){s.seed=1+p+15*l+(n>0?30:0);const f=1.4595+.486*l+.0287*p,d=(i,u,h)=>{const[v,g]=oe(o,Rn+n+i*.174,1.859+u);return[v,f+h,g]},c=(i,u,h,v)=>s.quad(d(1,i,u),d(-1,i,u),d(-1,h,v),d(1,h,v));c(0,0,0,.005),c(0,.005,.0025,.0075),c(.0025,.0075,.041,.025),c(.041,.0175,0,0)}}const t=n0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Rn};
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
}`}),r=new t0(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function E2(e,o){const{from:s,to:a}=no.lane,t=z0(s,[a[0]-s[0],a[1]-s[1]]);A2(e,t),S2(e);const r=(k,A,P)=>{const[S,T]=oe(t,k,A);return new N(S,P,T)},n=Se(2461),l=new Ut,p=[],f=[],d=new N(0,1,0),c=(k,A,P,S)=>{const T=A.clone().sub(k).normalize(),$=new N(-t.cx,0,-t.cz).cross(T).normalize(),F=T.clone().cross($),se=(ae,de,ce)=>{const C=ce*Math.PI/3;return ae.clone().addScaledVector($,de*Math.cos(C)).addScaledVector(F,de*Math.sin(C)).toArray()},H=k.clone().addScaledVector(T,-P*.55),W=A.clone().addScaledVector(T,S*.55);for(let ae=0;ae<6;ae++)l.quad(se(H,P,ae),se(H,P,ae+1),se(W,S,ae+1),se(W,S,ae))},i=(k,A,P=!1)=>{c(k,A,.007,.002);for(let S=0;S<9;S++){const T=k.clone().lerp(A,.2+.1*S),$=S*2.4+n()*.5,F=new N(Math.cos($),n()-(P?.87:.53),Math.sin($)).normalize(),se=new ws().setFromUnitVectors(d,F);se.multiply(new ws().setFromAxisAngle(d,n()*Math.PI));const H=P?.072+.057*n():.061+.047*n();p.push(new O0().compose(T,se,new N(H,H,H))),f.push((P?new lt(.046,.064,.031):new lt(.066,.147,.031)).multiplyScalar(.58+n()*.83))}},u=(k,A,P)=>{const S=new Ws(k),T=6*(k.length-1),$=S.getPoints(T),F=new N(-t.cx,0,-t.cz),se=$.map((H,W)=>{const ae=S.getTangent(W/T),de=F.clone().cross(ae).normalize(),ce=ae.clone().cross(de),C=Wt.lerp(A,P,W/T)*(1+.06*Math.cos(1.2*W));return Array.from({length:10},(le,me)=>{const Ae=me*Math.PI/5+.016*W,Le=C*(1+.09*Math.cos(3*Ae+.13*W));return H.clone().addScaledVector(de,Le*Math.cos(Ae)).addScaledVector(ce,Le*Math.sin(Ae)).toArray()})});for(let H=1;H<se.length;H++){const W=se[H-1],ae=se[H];for(let de=0;de<10;de++)l.quad(W[de],W[(de+1)%10],ae[(de+1)%10],ae[de])}for(const H of[0,T]){const W=S.getTangent(H/T).multiplyScalar(H?1:-1).toArray(),ae=l.vertex($[H].toArray(),W,0,0),de=se[H].map(ce=>l.vertex(ce,W,ce[0],ce[2]));for(let ce=0;ce<10;ce++){const C=(ce+1)%10;l.tri(ae,de[H?ce:C],de[H?C:ce])}}return $},h=r(28.264,1.861,.961),v=u([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),h,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),g=[u([h,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),u([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),u([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),u([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),u([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],b=(k,A)=>{const P=k.clone().add(A),[S,T]=zt(t,P.x,P.z);i(k,r(Math.min(S,28.31-.035*Math.sin(7*P.y)**2),Math.min(T,1.759),P.y),!0)};for(const k of g)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],S=new N((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);b(P,S.addScaledVector(new N(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),S=r(A,P,.15),T=r(A,P,.35+n()*.09);c(S,T,.016,.011);for(let $=0;$<11;$++){const F=$*2.4+n()*.3,se=r(A+.105*Math.cos(F),P+.15*Math.sin(F),.43+n()*.21);i(S.clone().lerp(T,.35+.065*$),se)}}for(const k of[v[13],v[16],v[36],v[47],g[0][16],g[0][21],g[0][24],g[1][12],g[2][14],g[2][22],g[3][14],g[4][10]])for(const A of[-.085,.093])b(k,new N(.17*(n()-.5),.24*n()-.113,A));const w=new zo;w.setAttribute("position",new q0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new q0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const M=new C1(w,o.leaves,p.length);p.forEach((k,A)=>{M.setMatrixAt(A,k),M.setColorAt(A,f[A])});const z=new t0(l.build(),Xn(new lt(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",M.name="elena-grille-leaves";for(const k of[z,M])k.castShadow=k.receiveShadow=!0,e.add(k)}function I2(e,o){const s=Se(2446),a=o(e.bark),t=o(n0({key:"e1-garden",params:{side:Go},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=V1(s,.65,(i,u,h,v,g)=>G0(a,i,u,h,v,g),(i,u,h,v,g,b,w)=>{const M=new N(-Math.sin(u),0,Math.cos(u)).multiplyScalar(v*.5),z=i.clone().add(new N(Math.cos(u)*h,g-b,Math.sin(u)*h)),k=i.clone().lerp(z,.48);k.y+=b*.26,t.seed=w,t.quad(fo(i),fo(k.clone().add(M)),fo(z),fo(k.sub(M)))}),{pollardedTree:n,floweringShrub:l,lantern:p}=K1.furtherNorthLawn,f=Rt(n.s,n.o,d0+1.78);G0(a,Rt(n.s,n.o,d0),f,.21,.16,9);for(let i=0;i<7;i++){const u=Rt(n.s+.48*Math.cos(i*2.4),n.o+.46*Math.sin(i*2.4),d0+2.25+s()*.44);G0(a,f,u,.11,.064,8),r.shrub(u,i,.42,.21)}r.shrub(Rt(l.s,l.o,d0),l.s,l.height,l.radius,1.2);for(const i of[-1,1])r.climber(Rt(104.2+i*.83,-4.35,d0),Rt(104.2+i*.76,-4.38,1.43),Rt(104.2+i*1.63,-4.39,1.83),1.25);const d=o(e.ironGreen);G0(d,Rt(p.s,p.o,d0),Rt(p.s,p.o,p.height+d0),.048,.033,10),G0(d,Rt(p.s,p.o,p.height+d0),Rt(p.s,p.o,p.height+d0+.08),.09,.2,8),G0(o(e.ceramicWhite),Rt(p.s,p.o,p.height+d0+.08),Rt(p.s,p.o,p.height+d0+.35),.15,.21,8),G0(d,Rt(p.s,p.o,p.height+d0+.35),Rt(p.s,p.o,p.height+d0+.55),.26,.017,8);const c=o(e.timberGreen);for(const i of K1.candelabraCacti.items){const u=Rt(i.s,i.o,.88);G0(a,Rt(i.s,i.o,-.36),u,i.trunkRadius,i.trunkRadius*.68,9);for(let h=0;h<22;h++){const v=h*2.4,g=(.12+.32*s())*i.spread,b=i.s+Math.cos(v)*g,w=i.o+Math.sin(v)*g*.68,M=Rt(b,w,1.5+s()*.61),z=Rt(b,w,i.height-.9*s());G0(c,u,M,.105,.086,6),G0(c,M,z,.091,.045,6);const k=Rt(b+.19*Math.cos(v),w+.19*Math.sin(v),M.y+.35);G0(c,M,k,.071,.056,6),G0(c,k,Rt(b+.19*Math.cos(v),w+.19*Math.sin(v),z.y-.26),.055,.027,6)}}return r}const T2=()=>n0({key:"e1-clay",surface:Wr+`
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
}`});function q2(e,o){const s=new Fo;s.name="E1";const a=new Map;function t(h){return a.has(h)||a.set(h,new Ut),a.get(h)}function r(h,v,g){const[b,w]=ko(h,v);return[b,g,w]}function n(h,v,g,b,w,M,z,k=z){Bo(t(h),[r(v,b,z),r(v,w,z),r(g,w,k),r(g,b,k)],0,M)}const l=t(o),p=[[pn,0],[pn+.5,-.012],[90.8,-.012],[93.1,d0-.014],[128,d0-.014],[130,0]];for(let h=1;h<p.length;h++){const[v,g]=p[h-1],[b,w]=p[h];l.quad(r(v,-6,0),r(v,-5,g),r(b,-5,w),r(b,-6,0)),l.quad(r(v,-5,g),r(v,2,g),r(b,2,w),r(b,-5,w)),l.quad(r(v,2,g),r(v,3,0),r(b,3,0),r(b,2,w))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const f=T2();n(f,pn,Dn,-.95,.95,-.4,0),n(f,Dn,Nn,_n,.95,-.4,0,d0);for(const[h,v]of[Dn,Vs[1],Vs[0]].entries()){const g=[Vs[1],Vs[0],Nn][h],b=ln((v+g)/2,-.4);n(e.stucco,v,g,-.95,_n,-.4,b-.032);const w=h===2?g:g-.085;n(f,v,w,-.95,_n,b-.032,b),w<g&&n(e.junctionStone,w,g,-.95,_n,b-.032,b)}n(f,Nn,96.6,-.95,.95,-.4,d0),n(f,94.6,96.6,-2,-.95,-.4,d0),n(f,96.6,128,-.95,.95,-.4,d0),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,d0);const d=Oa.gardenWall;n(e.stucco,...an(d.s),-4.76,-4.54,-.4,d0+d.heightStart,d0+d.heightEnd),n(e.stucco,...an(d.s),-4.23,-4.07,-.4,d0+.15,d0+.38),n(e.stucco,pn,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ln(93,.6));for(const h of[83.5,90]){n(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)n(e.timber,h-.45+v*.114,h-.344+v*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const v=d.door.s-.575+h*.048,g=b=>Math.sqrt(Math.max(0,b*b-(v+.024-d.door.s)**2));n(e.painted,v,v+.048,-4.55,-4.46,d0,d0+1.58+g(.58)),Math.abs(v+.024-d.door.s)<.46&&n(e.timberDark,v,v+.047,-4.47,-4.44,d0,d0+1.49+g(.46))}const c=I2(e,t);for(const h of Ar.planters){const[v,g]=h.s;if(v<71||g>Ra)continue;const[b,w]=[...h.o].sort((k,A)=>k-A),M=k=>Math.max(ln(k,b),ln(k,w),ln(k,.5))+h.height,z=[v,Dn,...Vs.slice().reverse(),g].filter(k=>k>=v&&k<=g);for(let k=1;k<z.length;k++){const A=z[k-1],P=z[k];n(e.painted,A,P,b,w,-.4,M(A),M(P));const S=Math.min(.055,(w-b)*.2);n(e.soil,A+.025,P-.025,b+S,w-S,-.38,M(A)+.006,M(P)+.006);const T=h.height>.3||h.id==="cervantes-alberto-corner-bed";T&&h.coping!=="brick"&&n(e.foliageCore,A+.008,P-.008,b+.074,w-.074,Math.min(M(A),M(P)),M(A)+.89,M(P)+.89);const $=Math.ceil((P-A)/.5);for(let F=0;F<$;F++){const se=(F+.5)/$,H=A+(P-A)*se,W=Rt(H,(b+w)/2,M(A)*(1-se)+M(P)*se);c.shrub(W,H,h.coping==="brick"?.36:T?1.16:.44,Math.min(.315,(w-b)*.4),T?0:1.25)}}h.coping==="brick"&&n(e.terracotta,v,g,b-.015,b+.135,M(v),M(v)+.038)}const i=Oa.seatPillar;n(e.stucco,...an(i.s),-1.8,-.95,-.4,d0+i.seatHeight),n(e.stucco,...an(i.s),-1.8,-1.37,d0+i.seatHeight,d0+i.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,d0+i.pillarHeight,d0+i.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,d0+.54,d0+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,d0+.57,d0+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,d0+1.15,d0+1.36);const u=Oa.brickSteps;for(let h=0;h<u.risers;h++){const v=-.95-h*.28,g=d0+u.totalRise*(h+1)/u.risers;n(e.painted,...an(u.s),v-.28,v,-.4,g-.036);for(let b=0;b<6;b++){const w=u.s[0]+b*.126;n(e.terracotta,w,w+.124,v-.28,v+.015,g-.036,g)}}n(e.terracotta,...an(u.s),-2.18,-1.79,-.4,d0+u.totalRise);for(const[h,v]of a){const g=new t0(v.build(),h);g.receiveShadow=!0,g.castShadow=h!==o,g.name="E1-"+h.name,s.add(g)}return s}function an(e){return[e[0],e[1]]}function G2({x0:e,x1:o,z0:s,z1:a}){const t=new as([[e,-a],[e,-s],[o,-s],[o,-a]].map(([r,n])=>new H0(r,n)));return t.holes.push(new qr([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[l,p]=ko(r,n);return new H0(l,-p)}))),new Ji(t).rotateX(-Math.PI/2)}function D2(e){const o=new Fo;o.name="D2";const s=n0({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function t(w){return a.has(w)||a.set(w,new Ut),a.get(w)}function r(w,M,z=As(w)){const[k,A]=Ys(w,M);return[k,z,A]}const n=[[-70,2],[-2,2],[...Ps(...ko(2,-1.03))],[...Ps(...ko(2,1.03))],[2,6.49],[44,6.49],[...Ps(...cs(0,-1))],[...Ps(...cs(0,1))],[...Ps(...cs(0,3.6))],[51,2],[105,2]];for(let w=1;w<n.length;w++){const[M,z]=n[w-1],[k,A]=n[w];t(s).quadUV(r(M,-2.4),r(k,-2.4),r(k,A),r(M,z),[M,-2.4],[k,-2.4],[k,A],[M,z]),t(e.stucco).quad(r(M,z),r(k,A),r(k,A,0),r(M,z,0))}function l(w,M,z,k,A,P,S){const[T,$]=Ys((M+z)/2,(k+A)/2);t(w).obox(T,$,ka.ax,ka.az,z-M,A-k,P,S)}for(let w=-70;w<105;w++){const M=As(w);l(e.painted,w,w+1,-2.46,-2.19,0,M+.12),l(e.stucco,w,w+1,-2.65,-2.4,M+.1,M+.42),l(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),M+.4,M+1.96+.05*Math.sin(w))}const p=Se(2269),f=new C1(new Xo(1,1),e.foliageCore,352),d=new Qi;for(let w=0;w<16;w++){const M=-64+w*11+p()*3,z=6+p()*5;l(e.bark,M-.17,M+.17,-5.78,-5.44,0,z);for(let k=0;k<22;k++){const A=k*2.4,[P,S]=Ys(M+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));d.position.set(P,z-1.6+p()*3.6,S),d.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),d.rotation.set(.22*p(),A,.33*p()),d.updateMatrix(),f.setMatrixAt(w*22+k,d.matrix)}}f.name="D2-west-screen",f.castShadow=f.receiveShadow=!0,o.add(f);for(const[w,M]of[[-160,-24],[50,180]])t(e.lawn).quad(r(w,-35,-.12),r(M,-35,-.12),r(M,48,-.12),r(w,48,-.12));for(const[w,M]of[[-70,-2],[51,105]])t(e.lawn).quad(r(w,2),r(M,2),r(M,6.5),r(w,6.5));for(const w of[-69,103])l(e.lawn,w-1,w+1,2,14,0,.78),l(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const M=As(w);if(l(e.painted,w,w+1,6.46,6.58,0,M+.1),w>=3&&w<40){const z=k=>As(k)-.23*Zn((35.5-k)/16,0,1);Bo(t(e.lawn),[r(w,6.58,M+.04),r(w+1,6.58,As(w+1)+.04),r(w+1,9.1,z(w+1)),r(w,9.1,z(w))],0,0)}}for(const[w,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Ps(w,M),k=6.78,A=As(z);l(e.stucco,z-.14,z+.14,k-.14,k+.14,A-.04,A+.052);const P=(S,T,$,F)=>l(S,z-T,z+T,k-T,k+T,A+$,A+F);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const S of[-.14,.14])for(const T of[-.14,.14])l(e.ironBlack,z+S-.013,z+S+.013,k+T-.013,k+T+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const M=(T,$,F)=>{const[se,H]=ko(T,$*w);return[se,F,H]},z=w<0?-2:2,k=M(2,1.08,.87),A=M(6.4,1.1,.94),P=r(z,6.49,.89),S=r(z,2,.87);if(w>0){const T=M(6.4,2.22,.938);Bo(t(e.lawn),[k,P,T,A],0,0)}else Bo(t(e.lawn),[S,k,A,P],0,0)}const[c,i]=ys,u=t(ai());function h(w,M,z=$r(w,M)){const[k,A]=cs(w,M);return[k,z,A]}const v=t(e.painted),g=t(ii()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const M=b[w-1],z=b[w],k=Sa(M),A=Sa(z);if(u.quadUV(h(k,M),h(A,z),h(i,z),h(i,M),[k,M],[A,z],[i,z],[i,M]),z<=3.6){const P=(S,T)=>h(S,T,.88-.001*S);g.quad(P(Mn,M),P(Mn,z),P(A,z),w===1?P(A,z):P(k,M))}for(const[P,S]of[[k-.1,A-.1],[i,i]]){const T=($,F)=>h($,F,.93);v.quad(T(P,M),T(S,z),T(S+.1,z),T(P+.1,M)),v.quad(h(P,M,0),h(S,z,0),T(S,z),T(P,M)),v.quad(T(P+.1,M),T(S+.1,z),h(S+.1,z,0),h(P+.1,M,0)),w===1&&v.quad(h(P,M,0),T(P,M),T(P+.1,M),h(P+.1,M,0)),w===b.length-1&&v.quad(T(S,z),h(S,z,0),h(S+.1,z,0),T(S+.1,z))}}Bo(t(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),Bo(t(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(c-.1,5.3,.83),h(c-.1,3.6,.83)],0,0),t(e.stucco).quad(h(c,5.3),h(c,5.3,0),h(i,5.3,0),h(i,5.3)),g.quad(h(0,3.6,.88),h(0,3.6,0),h(c-.1,3.6,0),h(c-.1,3.6,.88)),g.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[w,M]of a){const z=new t0(M.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==s&&M!==u,o.add(z)}return o}function _2(e,o,s,a){const t=e.outline,r=t.length;function n(w,M){return t.map(([z,k],A)=>{const P=t[(A+r-1)%r],S=t[(A+1)%r],[T,$]=bs(z-w*Math.sign(S[1]-P[1]),k+w*Math.sign(S[0]-P[0]));return[T,M,$]})}const l=e.height,p=e.wall,f=l-.052,d=n(.012,0),c=n(.012,l-.04),i=n(0,l-.04),u=n(0,l),h=n(p,l),v=n(p,f);function g(w,M,z){for(let k=0;k<r;k++){const A=(k+1)%r;w.quad(M[k],z[k],z[A],M[A])}}g(o,d,c),g(s,c,i),g(s,i,u),g(s,u,h),g(o,h,v);function b(w,M,z){const k=M.map(A=>w.vertex(A,[0,z,0],A[0],A[2]));for(const[A,P,S]of ja.triangulateShape(M.map(([T,,$])=>new H0(T,$)),[]))w.tri(k[A],k[z>0?S:P],k[z>0?P:S])}return b(a,v,1),b(o,d,-1),f}function j2(e,o,s,a){const{width:t,bottom:r,height:n,projection:l,bars:p,mid:f,frame:d}=e;function c(v,g,b,w,M,z,k){const A=(P,S)=>{const[T,$]=oe(d,f+P,-S);return[T,k,$]};Bo(v,[A(g,M),A(g,w),A(b,w),A(b,M)],k-z)}const i=t/2,u=l,h=r+n;c(a,-i-.07,i+.07,0,u+.035,r-.055,r),c(o,-i,i,0,.038,r,h);for(const v of[-i,0,i])c(o,v-.025,v+.025,.038,.073,r,h);for(let v=r+.045;v<h-.05;v+=.088)for(const g of[-1,1]){const b=g*i/2;c(o,b-i/2+.028,b+i/2-.028,.038,.06,v,v+.078)}for(let v=0;v<p;v++){const g=-i+v*t/(p-1);c(s,g-.012,g+.012,u-.012,u+.012,r,h)}for(const v of[-1,1]){const g=v*i;c(s,g-.012,g+.012,u/2-.012,u/2+.012,r,h);for(const b of[r+.04,r+.48,h-.1])c(s,g-.016,g+.016,.065,u-.012,b,b+.03)}for(const v of[r+.04,r+.48,h-.1])c(s,-i-.025,i+.025,u+.012,u+.04,v,v+.03)}function W2(e,o){const s=new Fo;s.name="MP2";const a=new Map;function t(d){return a.has(d)||a.set(d,new Ut),a.get(d)}const r=new Ut,n=t("bark");function l(d,c,i,u,h,v,g){const b=new N(Math.cos(c),0,Math.sin(c)),w=new N(-b.z,0,b.x);r.seed=g;const M=(z,k)=>fo(d.clone().addScaledVector(b,i*z).addScaledVector(w,u*k).add(new N(0,h*z-v*z*z-.26*u*Math.abs(k),0)));for(const z of[-1,1])r.quad(M(0,0),M(.48,0),M(.48,z),M(0,z*.03)),r.quad(M(.48,0),M(1,0),M(1,z*.035),M(.48,z))}for(const d of yc){const c=_2(d,t("stucco"),t("coping"),t("soilMound")),i=d.planting;for(let u=0,h=i.along[0];h<=i.along[1]+1e-6;h+=i.spacing,u++){const v=Se(gs(d.id+"-"+u)),[g,b]=bs(h,i.across),w=new N(g,c-.009,b);if(i.kind==="mixed"&&u%2)for(let M=0;M<30;M++)l(w,M*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const M=V1(v,o,(k,A,P,S,T)=>G0(n,k,A,P,S,T),l),z=i.scale*(d.id==="south-lane-right-far-bed"&&u===0?.42:.68);M.shrub(w,v()*6.28,i.scale*i.heightScale*(.93+.16*v()),z)}}}for(const d of Fr)j2(d,t("timberDark"),t("ironBlack"),t("terracotta"));const p=n0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=Go;function f(d,c,i){const u=new t0(c.build(),i);u.name="MP2-"+d,u.castShadow=u.receiveShadow=!0,s.add(u)}f("leaves",r,p);for(const[d,c]of a)f(d,c,e[d]);return s.userData.dispose=()=>{s.removeFromParent();for(const d of s.children)d instanceof t0&&d.geometry.dispose();p.dispose()},s}const P1=.026,gi=46,Ds=gi*P1/2;function C2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const a=s.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const t=new Wa(s);t.colorSpace=L1;const r=Kn(t,new lt(.95,.94,.89),"W1-letters"),n=[],l=[],p=[];let f=13.21,d=0;for(const u of"CALLE DE MIGUEL"){if(u===" "){f-=.09;continue}a.fillText(u,(d+.5)*116,149,88),o("ironBlack",f-.04,f+.04,.97,.991,1.976,2.15);for(const[v,g]of[[0,1],[1,1],[0,0],[1,0]])n.push(...fo(Rt(f+(.5-v)*.079,.968,2.063+(g-.5)*.167))),l.push((d+v)*116/1536,g);const h=d*4;p.push(h,h+2,h+1,h+2,h+3,h+1),f-=.085,d++}const c=new zo;c.setAttribute("position",new q0(n,3)),c.setAttribute("uv",new q0(l,2)),c.setAttribute("aSeed",new q0(new Array(n.length/3).fill(0),1)),c.setIndex(p),c.computeVertexNormals(),r.side=Go;const i=new t0(c,r);i.name="W1-sign",i.receiveShadow=!0,e.add(i)}function L2(e,o,s,a){const t=s("ironBlack"),r=s("ironGreen");function n(f,d,c,i){const u=i/2;o("lanternPane",f-u*.82,f+u*.82,d-u*.82,d+u*.82,c,c+i*1.32);for(const v of[-1,1])for(const g of[-1,1]){const b=Rt(f+v*u*.78,d+g*u*.78,c),w=Rt(f+v*u,d+g*u,c+i*1.35);G0(t,b,w,.01),G0(t,w,Rt(f,d,c+i*1.87),.018)}o("ironBlack",f-u*.86,f+u*.86,d-u*.86,d+u*.86,c-.014,c+.014),o("ironBlack",f-u*1.15,f+u*1.15,d-u*1.15,d+u*1.15,c+i*1.31,c+i*1.36);const h=(v,g,b)=>fo(Rt(f+(v===0||v===3?-g:g),d+(v<2?-g:g),c+i*b));for(let v=0;v<4;v++){const g=(v+1)%4;t.quad(h(g,u*1.15,1.36),h(v,u*1.15,1.36),h(v,.018,1.86),h(g,.018,1.86))}G0(t,Rt(f,d,c+i*1.72),Rt(f,d,c+i*2.07),.035,.012)}function l(f,d,c,i,u){const h=f-c/2,v=f+c/2;o("painted",h-.055,v+.055,d-.19,d+.08,i-.19,i),o("terracotta",h-.05,v+.05,d-.205,d+.12,i,i+.032),o("painted",h-.07,v+.07,d-.18,d+.08,u,u+.085),o("painted",h-.105,v+.105,d-.21,d+.04,u+.085,u+.14);const g=Math.round(c/.109);for(let b=0;b<=g;b++){const w=h+b*c/g;o("ironGreen",w-.009,w+.009,d-.169,d-.15,i+.03,u)}for(const b of[i+.08,i+.48,i+.56,u-.55,u-.47,u-.04]){o("ironGreen",h-.012,v+.012,d-.178,d-.153,b,b+.021);for(const w of[h,v])o("ironGreen",w-.011,w+.011,d-.16,d+.06,b,b+.021)}}a.forEach(({s:f,face:d,width:c,sill:i,head:u},h)=>{if(h)for(const g of[-1,1]){const b=f+g*c*.25;o("timberBench",b-c*.245,b+c*.245,d+.077,d+.122,i,u);for(const w of[-1,1]){const M=b+w*(c*.25-.032);o("timberDark",M-.029,M+.029,d+.047,d+.079,i,u)}for(let w=i+.09;w<u-.05;w+=.055)o("timberDark",b-c*.25+.061,b+c*.25-.061,d+.064,d+.08,w,w+.043)}if(!h){o("timberBench",f-.405,f+.405,d+.092,d+.122,i,u),o("timber",f-.322,f+.322,d+.07,d+.092,i+.092,u-.1),o("timberBench",f-.295,f+.295,d+.062,d+.07,i+.123,u-.128);for(const b of[-1,1]){const w=f+b*.37;o("timberDark",w-.036,w+.036,d+.035,d+.1,i,u)}for(let b=0;b<48;b++){const w=f-.48+b*.02;o("painted",w,w+.02,d-.064,d+.014,i-.15-.045*Math.sin(Math.PI*(b%12)/12),i)}o("terracotta",f-.5,f+.5,d-.052,d+.119,i-.044,i+.011);for(const b of[-1,1]){const w=f+b*(c/2+.055);o("painted",w-.055,w+.055,d-.047,d+.02,i-.14,u+.043)}const g=[[f-Ds,u]];for(let b=0;b<gi;b++){const w=b*P1-Ds,M=f+((b+1)*P1-Ds),z=2.59+.122*Math.cos(5.1*w);g.push([f+w,z],[M,z]),o("painted",f+w,M,.804,1.32,z-.006,z+.065),o("coping",f+w,M,.846,.99,z-.043,z-.005)}g.push([f+Ds,u]),k1(s("stucco"),Hs,.985,1.26,g);return}o("stucco",f-c/2,f+c/2,d,d+.047,i,i+.49),o("stucco",f-c/2,f+c/2,d,d+.047,u-.23,u),o("terracotta",f-c/2,f+c/2,d-.02,d+.06,i+.49,i+.515),o("stucco",f-c/2-.035,f+c/2+.035,d-.148,d+.005,0,i-.19),o("painted",f-c/2-.05,f+c/2+.05,d-.175,d-.14,0,.756),l(f,d,c,i,u),o("timberDark",f-.48,f+.48,d-.011,d+.025,4.18,5.54),l(f,d,.96,4.18,5.54);const v=f+.99;o("ironBlack",v-.05,v+.05,d-.045,d+.02,2.42,2.86),G0(t,Rt(v,d,2.56),Rt(v,d-.45,2.56),.017);for(let g=0;g<22;g++){const b=w=>Rt(v,d-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));G0(t,b(g*.237),b((g+1)*.237),.008)}for(const g of[.093,.303]){const b=w=>Rt(v,d-g+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)G0(t,b(.3*w),b(.3*(w+1)),.006)}n(v,d-.44,2.565,.225)}),C2(e,o);for(const[f,d,c]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",f,d,c-.032,c,3.52,3.6),o("stucco",f,d,c-.12,1.93,6.23,6.36),o("coping",f,d,c-.19,c-.12,6.29,6.36);const i=Math.ceil((d-f)/.166);for(let u=0;u<i;u++){const h=f+(u+.5)*(d-f)/i;G0(s("roof"),Rt(h,c-.2,6.39),Rt(h,1.95,6.54),.083,.071,10)}}G0(s("painted"),Rt(19.63,1.046,.59),Rt(19.63,1.046,6.28),.044);for(const f of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,f,f+.029),G0(r,Rt(19.63,1.046,f),Rt(19.63,1.046,f+.029),.05,.05,10);for(let f=0;f<30;f++){const d=-1.93+f*.031,c=2.02+.14*Math.sin(f*Math.PI/30);o("stucco",8.84,9.16,d,d+.031,1.97,c),o("painted",8.8,9.2,d,d+.031,c-.01,c+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),G0(r,Rt(9.58,-1.88,1.05),Rt(9.58,-1.88,3.58),.057,.034,10),G0(r,Rt(9.58,-1.88,1.05),Rt(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let f=0;f<=30;f++){const d=-.905+f*.0314;o("steel",10.046,10.152,d,d+.006,.577,.581)}for(let f=0;f<3;f++)for(let d=0;d<2;d++)o("ironBlack",10.11+f*.06,10.14+f*.06,-1.26+.11*d,-1.17+.11*d,.578,.581);function p(f,d,c,i,u,h){const v=(w,M)=>fo(Rt(w,M,dn(w)+h)),g=[v(d,i),v(d,u),v(c,u),v(c,i)];s(f).quad(g[0],g[1],g[2],g[3]);const b=h<=.005?h+.001:h-.0049;for(let w=0;w<4;w++){const M=g[w],z=g[(w+1)%4];s(f).quad([M[0],M[1]-b,M[2]],[z[0],z[1]-b,z[2]],z,M)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let f=0;f<19;f++)p("terracotta",8.535+.018*f,8.539+.018*f,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[f,d,c,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const u=d-i/2,h=d+i/2,v=f-c/2,g=f+c/2;if(p("ironBlack",v,g,u,h,.003),p(f<15?"coping":"ironGreen",v+.012,g-.012,u+.012,h-.012,.005),f>15){for(let b=u+.025;b<h-.018;b+=.016)p("ironBlack",v+.018,g-.018,b,b+.005,.0065);if(f<29)for(let b=v+.025;b<g-.018;b+=.022)p("ironBlack",b,b+.004,u+.018,h-.018,.0075);for(const b of[-.019,.019])p("ironBlack",f-.01,f+.01,d+b-.015,d+b+.015,.009)}else p("ironBlack",f-.013,f+.013,d-.011,d+.011,.007)}}const wr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function R2(e,o){const s=new Fo;s.name="W1";const a=new Map;function t(h){return a.has(h)||a.set(h,new Ut),a.get(h)}const r=(h,v,g)=>{const[b,w]=h===La?R1(v):ko(h,v);return[b,g,w]},n=(h,v,g,b,w,M,z)=>{if(h==="coping"){Bo(t(h),[r(v,b,z),r(v,w,z),r(g,w,z),r(g,b,z)],z-M);return}const[k,A]=ko((v+g)/2,(b+w)/2);M>0&&t(h).quad(r(v,b,M),r(g,b,M),r(g,w,M),r(v,w,M)),t(h).obox(k,A,Hs.ax,Hs.az,g-v,w-b,M,z)};function l(h,v,g,b=!0){const w=new t0(v.build(),g);w.name=h,w.receiveShadow=!0,w.castShadow=b,s.add(w)}const p=new Ut;for(let h=1;h<vn.length;h++){const[v,g]=vn[h-1],[b,w]=vn[h],M=h===4?1.12:1.03;p.quad(r(v,-M,g),r(v,M,g),r(b,M,w),r(b,-M,w));for(const z of[-1,1]){if(z<0&&v===10.1)continue;const k=M*z,A=[r(v,k,0),r(b,k,0),r(b,k,w),r(v,k,g)];z<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const f=t("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),f.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function d(h,v,g,b){f.quad(r(h,v,0),r(h,g,0),r(h,g,b),r(h,v,b))}d(2,-1.03,1.03,.85),d(11.5,-1.12,-1.5,.57),d(11.5,1.03,1.12,.57),l("W1-paving",p,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const v=h<0?-1.08:.99,g=v+.09,b=t("painted"),w=dn(2)+.023,M=dn(6.4)+.023;b.quad(r(2,v,w),r(2,g,w),r(6.4,g,M),r(6.4,v,M));for(const[z,k,A]of[[2,6.4,g],[6.4,2,v]])b.quad(r(z,A,0),r(k,A,0),r(k,A,dn(k)+.023),r(z,A,dn(z)+.023));b.quad(r(2,v,0),r(2,g,0),r(2,g,w),r(2,v,w)),b.quad(r(6.4,g,0),r(6.4,v,0),r(6.4,v,M),r(6.4,g,M))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const c=(h,v,g,b)=>({left:ko(h,v),right:ko(h,g),base:0,top:b});dr(t("painted"),[c(11.5,-.99,-.91,.707),c(24.95,-.99,-.91,.707),c(25.78,-.878,-.758,.8)]),dr(t("soil"),[c(11.5,-1.9,-.94,.69),c(24.95,-1.9,-.94,.69),c(25.78,-1.9,-.82,.69),c(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(h,v,g,b){const{s:w,face:M,width:z,sill:k,head:A}=wr[h],P=w-z/2,S=w+z/2,T=h===0?1.26:1.91;h===0?k1(t("stucco"),Hs,M,T,[[v,0],[g,0],[g,b],[w+Ds,b],[w+Ds,A],[S,A],[S,k],[P,k],[P,A],[w-Ds,A],[w-Ds,b],[v,b]]):k1(t("stucco"),Hs,M,T,[[v,0],[g,0],[g,b],[v,b]],[[[P,k],[S,k],[S,A],[P,A]]]),n("timberDark",P,S,M+.12,M+.18,k,A),h&&n("painted",v,g,M-.05,M,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const u=new t0(new Eo(.48,1.05,qs.soil,20),e.soilMound);u.name="W1-Musa-bed",u.position.set(qs.x,qs.soil/2,qs.z),u.receiveShadow=!0,s.add(u),L2(s,n,t,wr),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(h=>{var v;h instanceof t0&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((v=h.material.map)==null||v.dispose(),h.material.dispose()))})};for(const[h,v]of a)l("W1-"+h,v,e[h]);return s}const Fs=.051;function F2(e){const o=new Fo;o.name="Eva-steps",o.position.set(Ro.ox,0,Ro.oz),o.rotation.y=Math.atan2(-Ro.az,Ro.ax);const s=new Ut,a=new Ut,[t,r]=u0.across;u0.risers.forEach((p,f)=>{const d=u0.risers[f+1]??u0.end,c=.5*(f+1)/u0.risers.length,i=c-Fs;s.box(p,0,t,d,i,r),a.box(p,i,t,p+Fs,c,r),a.quad([p+Fs,i,t],[p+Fs,c,t],[d,c,t],[d,i,t]),a.quad([d,i,r],[d,c,r],[p+Fs,c,r],[p+Fs,i,r]),a.quad([d,i,t],[d,c,t],[d,c,r],[d,i,r])});function n(p,f,d){const c=(v,g)=>s.vertex([v,g,p],[0,0,d],v,g),i=c(0,0),u=c(f,0),h=c(f,.5*f/u0.end);s.tri(i,d>0?u:h,d>0?h:u)}n(-.64,u0.end,-1),n(t,u0.risers[0],1);for(const[p,f]of[[-1.05,-.64],[r,1.05]])s.quad([u0.end,0,p],[u0.end,0,f],[u0.end,.5,f],[u0.end,.5,p]);const l=n0({key:"eva-stone",surface:`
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
}`});for(const p of[new t0(s.build(),e.painted),new t0(a.build(),l)])p.name=p.material===l?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const Ta=p1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),N2="elena-south-lawn-west-wall",Ns=(e,o)=>z0(e,[o[0]-e[0],o[1]-e[1]]),Ma=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ks(e){return(o,s,a,t,r,n,l)=>{const[p,f]=oe(e,(s+a)/2,(t+r)/2);o.obox(p,f,e.ax,e.az,Math.abs(a-s),Math.abs(r-t),n,l)}}function i1(e,o,s,a){for(let t=1;t<o.length;t++){const r=o[t-1],n=o[t];ks(Ns(r,n))(e,-.012,Ma(r,n)+.012,-s/2,s/2,0,a)}}function c1(e,o,s,a,t=!1,r=!1,n){const l=s/2,p=Math.min(.02,l*.68),f=o.map(([u,h])=>new H0(u,h)),d=[],c=(u,h,v=0)=>{const g=[];n!==void 0&&(v=Math.max(v,n-a));const b=(w,M,z,k)=>g.push(e.vertex([u.x-h.y*w,M>0?M+v:0,u.y+h.x*w],[-h.y*z,k,h.x*z],w,M));b(-l,0,-1,0);for(const w of[-1,1])for(let M=0;M<=5;M++){const z=(w<0?M:5-M)*Math.PI/10;b(w*(l-p+p*Math.cos(z)),a-p+p*Math.sin(z),w*Math.cos(z),Math.sin(z))}b(l,0,1,0),d.push(g)},i=f.length;f.forEach((u,h)=>{const v=u.clone().sub(f[(h+i-1)%i]).normalize(),g=f[(h+1)%i].clone().sub(u).normalize();if(!t&&(h===0||h===i-1)){if(c(u,h===0?g:v,r&&h===0?l0:0),r&&h===0){const k=zt(Et,u.x,u.y)[0],A=g.x*Et.ax+g.y*Et.az;c(u.clone().addScaledVector(g,(vo-k)/A),g,l0)}return}const b=Math.atan2(v.cross(g),v.dot(g));if(Math.abs(b)<.001){c(u,g);return}const w=l+.006,M=u.clone().addScaledVector(v,-w*Math.tan(Math.abs(b)/2)),z=M.clone().addScaledVector(new H0(-v.y,v.x),Math.sign(b)*w);for(let k=0;k<=10;k++){const A=b*k/10,P=M.clone().rotateAround(z,A),S=r&&h===1?l0*zt(Et,P.x,P.y)[0]/vo:0;c(P,new H0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),S)}}),t&&d.push(d[0]);for(let u=1;u<d.length;u++){const h=d[u-1],v=d[u];for(let g=1;g<h.length;g++)e.tri(h[g-1],h[g],v[g]),e.tri(h[g-1],v[g],v[g-1])}if(!t)for(const u of[d[0].slice().reverse(),d[d.length-1]]){const h=u.map(b=>e.pos.slice(b*3,b*3+3)),v=new N().subVectors(new N(...h[1]),new N(...h[0])).cross(new N().subVectors(new N(...h[h.length-1]),new N(...h[0]))).normalize(),g=h.map(b=>e.vertex(b,[v.x,v.y,v.z],0,b[1]));for(let b=2;b<g.length;b++)e.tri(g[0],g[b-1],g[b])}}function wi(e){const o=T0.steps[0],s=.14,[a,t]=zt(e,...oe(Et,0,.85)),r=o.width/2+s/2,n=o.front+s/2;return{width:s,end:a,far:t,near:n,bend:r,shoulder:a-s,start:r+.15}}function V2(e){const{s:o,o:s}=xs.lamp,a=(r,n)=>oe(eo,o+r,s+n),t=(r,n,l=16,p=[0,0])=>{const f=n.map(([c,i])=>Array.from({length:l},(u,h)=>{const v=.081+(c-2.802)*.045/.333,g=(h+.5)*2*Math.PI/l,b=l===4?Math.SQRT2:1,[w,M]=a(i*b*Math.cos(g)+p[0]*v,i*b*Math.sin(g)+p[1]*v);return[w,c,M]})),d=(c,i)=>r.horizontal(f[c].map(([u,,h])=>[u,h]),n[c][0],i);d(0,!1);for(let c=1;c<f.length;c++)for(let i=0;i<l;i++){const u=(i+1)%l;r.quad(f[c-1][i],f[c][i],f[c][u],f[c-1][u])}d(f.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function $2(e,o,s,a,t){const r=new Ut;for(const It of Ta)r.horizontal(It,.098);const n=new t0(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,s.add(n);const l=new Ut;for(const It of p1.borders){const r0=It.id==="cervantes-elena-lawn-1-curb",b0=r0?[Ta[0][3],...It.points]:It.points;c1(l,b0,.106,.145,!1,r0)}const p=p1.regions.find(It=>It.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const It of js.planters)c1(l,It.ring,It.wall,It.height,!0);const f=z0(T0.origin,T0.along),{width:d,far:c,near:i,bend:u,shoulder:h,start:v}=wi(f),g=.235,b=(T0.bed.height-g)*vo/l0,w=[oe(Et,5.02,.85),oe(Et,b,.85),oe(f,h,c),oe(f,v,i),oe(f,u,i),oe(f,u,T0.steps[0].back)];c1(l,w,d,g,!1,!0,T0.bed.height);const M=new t0(l.build(),o.lawnLime);M.name="elena-lawn-lime",M.receiveShadow=M.castShadow=!0,s.add(M);const z=(It,r0,b0,Z0,i0)=>{const Y0=ks(It),I0=r0-b0/2,F0=r0+b0/2,io=Math.sign(i0);for(let Qt=0;Qt<10;Qt++){const Z=I0+b0*Qt/10;Y0(e.timberDark,Z,Z+b0/10-.004,i0,i0+io*.033,.07,Z0)}for(const Qt of[I0-.09,F0])Y0(e.painted,Qt,Qt+.09,i0,i0+io*.085,0,Z0+.12);Y0(e.painted,I0-.1,F0+.1,i0,i0+io*.12,Z0,Z0+.12),Y0(e.terra,I0-.04,F0+.04,i0,i0+io*.2,0,.1),Y0(e.ironB,F0-.17,F0-.08,i0+io*.03,i0+io*.094,1,1.046)};for(const It of Bn.walls.filter(r0=>r0.id.startsWith("elena-south-")))for(let r0=1;r0<It.points.length;r0++){const b0=It.points[r0-1],Z0=It.points[r0],i0=Ns(b0,Z0),Y0=Ma(b0,Z0),I0=It.thickness/2,F0=ks(i0),io=It.id==="elena-south-mouth-patio-wall"&&r0===1,Qt=io?.765:0,Z=io?.142:0;if(io&&F0(e.painted,0,Y0,-I0,I0,0,Z),F0(e.painted,Qt,Y0,-I0,I0,Z,It.height),F0(e.painted,Qt-.025,Y0+.025,-I0-.03,I0+.03,It.height,It.height+.065),io){const pe=I0+.03;e.painted.horizontal([oe(i0,Qt-.025,-pe),oe(i0,Y0+.025,-pe),oe(i0,Y0+.025,pe),oe(i0,Qt-.025,pe)],It.height,!1)}for(const pe of It.doors){const[we]=zt(i0,pe.at[0],pe.at[1]);we>0&&we<Y0&&z(i0,we,pe.width,pe.height,-I0)}for(const pe of xs.climbers.filter(we=>we.wall===It.id&&we.segment===r0-1)){const we=pe.side==="west"?1:-1;t.push({p:oe(i0,pe.from,we*I0),q:oe(i0,pe.to,we*I0),n:[we*i0.cx,we*i0.cz],top:pe.height+.24,base:pe.height*.46})}if(It.id===N2&&r0===1){const pe=xs.sign;[...pe.plaques].reverse().forEach((we,Me)=>{const[We,ye]=oe(i0,pe.from+pe.plaqueWidth/2+Me*(pe.plaqueWidth+pe.gap),-I0);a.push({x:We,z:ye,y:pe.y,nx:-i0.cx,nz:-i0.cz,text:we,w:pe.plaqueWidth,h:pe.plaqueHeight,darkTiles:!0})})}}for(const It of xs.facade){const r0=ks(Ns(It.face[0],It.face[1]));for(const b0 of It.boxes)r0(e.painted,b0.along[0],b0.along[1],-b0.out[1],-b0.out[0],b0.y[0],b0.y[1])}const k=js.planters.find(It=>It.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),V2(e);const{wall:A,pergola:P,steps:S}=es,[T,$]=A.points,F=Ns(T,$);i1(e.painted,A.points,A.thickness,A.height),i1(e.painted,A.points,A.thickness+.05,.14),z(F,A.door.along,A.door.width,A.door.height,A.thickness/2);const[se,H]=P.points,W=Ns(se,H),ae=Ma(se,H),de=ks(W),ce=P.depth/2,C=P.width/2;for(const It of[0,ae])de(e.ironG,It-C/2,It+C/2,-.05,.05,0,P.height),de(e.ironG,It-C,It+C,-.08,.08,0,.18),de(e.painted,It-C,It+C,-ce,ce,P.height-.1,P.height+.04);const le=new as;le.moveTo(-.1,0),le.quadraticCurveTo(ae/2,.36,ae+.1,0),le.lineTo(ae+.1,.13),le.quadraticCurveTo(ae/2,.49,-.1,.13),le.closePath();const me=new ms(le,{depth:.094,bevelEnabled:!1,curveSegments:24});me.rotateY(-Math.atan2(W.az,W.ax));for(const It of[-ce,0,ce-.094]){const r0=new t0(me,o.painted),[b0,Z0]=oe(W,0,It);r0.position.set(b0,P.height,Z0),r0.castShadow=r0.receiveShadow=!0,s.add(r0)}for(let It=0;It<=12;It++){const r0=It/12,b0=P.height+.105+.18*(1-(2*r0-1)**2);de(e.timberDark,r0*ae-.022,r0*ae+.022,-ce-.06,ce+.06,b0,b0+.05)}const Ae=fn.planter,Le=A1;i1(e.painted,[...Le,Le[0]],Ae.wall,Ae.height),e.coir.horizontal(Le,Ae.height-.025);const pt=ks(ea);pt(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((It,r0)=>{const b0=S.risers[r0+1]??S.end,Z0=vs*(r0+1)/S.count;pt(e.painted,It,b0,-.41,.41,0,Z0),pt(e.terra,It+.065,b0,-.39,.39,Z0,Z0+.004)});const Xe=ks(Ro),Ct=ps.gatewayAlong,h0=ps.opening/2,m0=.51+ps.height;for(const It of[-1,1]){Xe(e.painted,Ct-.15,Ct+.15,It*h0,It*(h0+ps.pierWidth),0,m0);for(let r0=0;r0<=9;r0++){const b0=Ct-.95+r0*.09;Xe(e.ironG,b0-.01,b0+.01,It*.816,It*.842,.54,m0-.08)}for(const r0 of[.54,.73,1.52,m0-.3,m0-.1])Xe(e.ironG,Ct-.97,Ct-.12,It*.807,It*.85,r0,r0+.03)}Xe(e.painted,Ct-.15,Ct+.15,-h0-ps.pierWidth,h0+ps.pierWidth,m0,m0+ps.headHeight),Xe(e.painted,Ct-.2,Ct+.2,-h0-.33,h0+.33,m0+ps.headHeight,m0+ps.headHeight+.07);const w0=fn.gateway,[A0,E0]=w0.points,L0=Ns(A0,E0),x0=ks(L0),po=Ns(fn.lane.from,fn.lane.to),R0=-zt(po,...A0)[1]/(L0.ax*po.cx+L0.az*po.cz),[ao,_o]=w0.opening.map(It=>R0+It),B0=w0.pier;x0(e.painted,0,ao,-.125,.125,0,w0.height),x0(e.painted,_o,Ma(A0,E0),-.125,.125,0,w0.height);for(const It of[ao-B0.width,_o])x0(e.painted,It,It+B0.width,-.37/2,B0.depth/2,0,B0.height);x0(e.painted,ao,_o,-.125,.125,w0.height,B0.height),x0(e.painted,ao-.46,_o+.46,-.23,.23,B0.height,B0.height+.1);for(let It=0;It<14;It++)x0(e.ironB,_o-.042,_o,.11+It*.106,.126+It*.106,.05,1.95);for(const It of[.05,.88,1.92])x0(e.ironB,_o-.046,_o,.11,1.51,It,It+.04)}const A1=[...fn.planter.ring,...es.cap.ring.slice(1,-1).reverse()],xi=(ls-.12-1.72)/(dt-.05);function U2(e){const o=dt+.3,s=dt+bn+.12,a=Qs/2+.04;for(const{side:t,bays:r}of zn){const n=(l,p,f,d,c,i,u)=>{const[h,v]=oe(Ue,(p+f)/2,t*(d+c)/2);l.obox(h,v,Ue.ax,Ue.az,f-p,c-d,i,u),i>0&&l.horizontal(p0(Ue,p,f,t*d,t*c),i,!1)};for(const l of r)n(e.stucco,l-a-.005,l+a+.005,o-.005,s+.005,ls-.005,5.8),n(e.stucco,l-a-.005,l+a+.005,s-.06,s+.005,0,ls);if(n(e.stucco,.003,1.02,o-.005,dt+1.005,ls-.005,5.76),t>0){const l=(c,i,u,h,v)=>{const g=z=>[oe(Ue,c-z,u-z),oe(Ue,i+z,u-z),oe(Ue,i+z,h+z),oe(Ue,c-.012-z,h+z),oe(Ue,c-.012-z,1.622),oe(Ue,c-z,1.622)];let[b,w]=v[0],M=g(w);b>0&&e.painted.horizontal(M,b,!1);for(const[z,k]of v.slice(1)){const A=g(k);for(let P=0;P<M.length;P++){const S=(P+1)%M.length,[T,$]=M[P],[F,se]=M[S],[H,W]=A[S],[ae,de]=A[P];e.painted.quad([F,b,se],[T,b,$],[ae,z,de],[H,z,W])}b=z,M=A}e.painted.horizontal(M,b)};l(-.309,.035,dt-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),l(-.321,.025,dt-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const p=c=>{const i=Math.max(0,c)*Math.PI/56,u=Math.max(0,c-6)/10,h=-.308+.033*u,v=.018-.033*u,g=dt-.07+.033*u,b=dt+.076;return[[h,g],[v,g],[v,b],[h-.019,b],[h-.019,1.648],[h,1.648]].map(([w,M])=>{const[z,k]=oe(Ue,w,M*Math.cos(i));return[z,c<0?.91:1.72+M*xi*Math.sin(i),k]})};let f=p(-1);const d=(c,i)=>{const[u,h,v,g,b,w]=c;i?(e.painted.quad(u,h,v,w),e.painted.quad(w,v,g,b)):(e.painted.quad(w,v,h,u),e.painted.quad(b,g,v,w))};d(f,!0);for(let c=0;c<=16;c++){const i=p(c);for(let u=0;u<i.length;u++){const h=(u+1)%i.length;e.painted.quad(f[h],f[u],i[u],i[h])}f=i}d(f,!1);continue}n(e.painted,-.32,.035,dt-.115,o+.018,0,.74),n(e.painted,-.33,.048,dt-.126,o+.028,.74,.776)}}class Vo{constructor(o,s,a=!0){Be(this,"mats",[]);Be(this,"cols",[]);this.geo=o,this.mat=s,this.cast=a}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new C1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)s.setMatrixAt(a,this.mats[a]),s.setColorAt(a,this.cols[a]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function ma(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],a=[],t=[];for(const[l,p]of o)s.push(l,p,-Math.abs(l)*.35),a.push(l/e+.5,p),t.push(0,0,1);const r=[];for(let l=1;l<o.length-1;l++)r.push(0,l,l+1);const n=new zo;return n.setAttribute("position",new q0(s,3)),n.setAttribute("normal",new q0(t,3)),n.setAttribute("uv",new q0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function l1(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],t=[];for(const[l,p]of s)a.push(l,p,-Math.abs(l)*o-p*p*.12),t.push(l/e+.5,p);const r=[];for(let l=1;l<s.length-1;l++)r.push(0,l,l+1);const n=new zo;return n.setAttribute("position",new q0(a,3)),n.setAttribute("uv",new q0(t,2)),n.setIndex(r),n.computeVertexNormals(),n}function h1(e=3){const o=[],s=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,l=o.length/3,p=[[0,0,0]];for(let f=0;f<=6;f++){const d=(f/6-.5)*1.6,c=1-Math.abs(d)*.3,i=n+d*.55;p.push([Math.cos(i)*c,Math.sin(i)*c,.25+Math.abs(d)*.1])}for(const f of p)o.push(f[0],f[2],f[1]),s.push(.5+f[0]*.5,.5+f[1]*.5);for(let f=1;f<p.length-1;f++)a.push(l,l+f,l+f+1)}const t=new zo;return t.setAttribute("position",new q0(o,3)),t.setAttribute("uv",new q0(s,2)),t.setIndex(a),t.computeVertexNormals(),t}function O2(e=22,o=.75){const s=[],a=[],t=[],n=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),t.push(n,n+1,n+2,n,n+2,n+3);for(let p=0;p<e;p++){const f=(p/(e-1)-.5)*Math.PI*.892,d=Math.sin(f),c=Math.cos(f),i=o*(.94+.06*Math.cos(8.4*p)-.08*Math.abs(d)),u=s.length/3,h=g=>-g*g*(.14+.04*Math.sin(4*p))*(.6+Math.abs(f)),v=4;for(let g=0;g<=v;g++){const b=g/v,w=b*i,M=[.002,.011,.025,.026,.002][g],z=d*w,k=.55+c*w,A=h(b)+Math.abs(d)*.05*b;s.push(z-c*M,k+d*M,A,z,k,A+M*.52,z+c*M,k-d*M,A-M*.15),a.push(0,b,.5,b,1,b)}for(let g=0;g<v;g++)for(let b=0;b<2;b++){const w=u+g*3+b;t.push(w,w+1,w+4,w,w+4,w+3)}}const l=new zo;return l.setAttribute("position",new q0(s,3)),l.setAttribute("uv",new q0(a,2)),l.setIndex(t),l.computeVertexNormals(),l}function H2(e=2.6,o=34){const s=[],a=[],t=[],r=f=>new N(0,e*(.42*Math.sin(f*Math.PI*.62)-.3*f*f),-f*e),n=f=>r(Math.min(1,f+.01)).sub(r(Math.max(0,f-.01))).normalize();{const d=s.length/3;for(let c=0;c<=14;c++){const i=c/14,u=r(i),h=.035*(1-i*.8);s.push(u.x-h,u.y+.01,u.z,u.x+h,u.y+.01,u.z),a.push(.45,i,.55,i)}for(let c=0;c<14;c++){const i=d+c*2;t.push(i,i+1,i+3,i,i+3,i+2)}}const l=new N(0,1,0);for(let f=0;f<o;f++){const d=.1+f/o*.88,c=r(d),i=n(d);for(const u of[-1,1]){const h=(.7*Math.sin(Math.min(1,d*1.05+.08)*Math.PI)+.14)*(.9+.2*((f*7+(u>0?3:0))%5)/5),v=new N(u*.78,.3-d*.35,0).addScaledVector(i,.5).normalize(),g=s.length/3,b=3;for(let w=0;w<=b;w++){const M=w/b,z=c.clone().addScaledVector(v,h*M).addScaledVector(l,-.22*h*M*M),k=.042*(1-M*.75);s.push(z.x-i.x*k,z.y-i.y*k,z.z-i.z*k,z.x+i.x*k,z.y+i.y*k+.004,z.z+i.z*k),a.push(0,M,1,M)}for(let w=0;w<b;w++){const M=g+w*2;t.push(M,M+1,M+3,M,M+3,M+2)}}}const p=new zo;return p.setAttribute("position",new q0(s,3)),p.setAttribute("uv",new q0(a,2)),p.setIndex(t),p.computeVertexNormals(),p}const Us=new O0,On=new ws,Es=new ec,Hn=new N,Os=new N;function Qe(e,o,s,a,t,r,n,l,p){Es.set(t,r,n,"YXZ"),On.setFromEuler(Es),Hn.set(o,s,a),Os.set(l,l,l),Us.compose(Hn,On,Os),e.add(Us,p)}function Pt(e,o=0){return o===1?new lt(m(e,.04,.075),m(e,.12,.2),m(e,.03,.055)):o===2?new lt(m(e,.09,.15),m(e,.18,.27),m(e,.045,.08)):new lt(m(e,.05,.11),m(e,.15,.27),m(e,.03,.065))}function $o(e){return new lt(m(e,.55,.78),m(e,.015,.05),m(e,.2,.36))}function B2(e,o,s,a,t=[]){var H1;const r=new Fo;r.name="foliage";const n=Se(20261212),l=new Vo(ma(),e.leaves),p=new Vo(ma(.55),e.leaves),f=new Vo(ma(.7),e.leaves),d=new Vo(h1(3),e.bracts),c=new Vo(h1(5),e.bracts,!1),i=new Vo(O2(),e.fronds),u=new Vo(H2(),e.fronds),h=new Vo(l1(.16),e.fronds),v=new Vo(l1(.05,.2),e.leaves,!1),g=[],b=[],w=new Vo(h1(3),e.bracts,!1),M=new Vo(ma(.5),e.bark,!1),z=new Vo(l1(.035,.15),e.leaves,!0),k=Se(4242),A=new Ut,P=[],S=[],T=[],$=[],F=[],se=[],H=Math.max(.3,s),W=(x,y,_,q,I,R,E,G,j=P)=>{const D=Math.hypot(q-x,I-y,R-_),V=new Eo(G,E,D,7,1,!0);V.translate(0,D/2,0);const J=new N(q-x,I-y,R-_).normalize();V.applyQuaternion(new ws().setFromUnitVectors(new N(0,1,0),J)),V.translate(x,y,_),j.push(V)},ae=(x,y)=>.055*Math.sin(18*x.x+13*x.y+22*x.z+y),de=(x,y,_,q,I)=>{const R=new Xo(q,q>.3?2:1),E=R.getAttribute("position");for(let G=0;G<E.count;G++){const j=new N().fromBufferAttribute(E,G),D=1+ae(j,x);E.setXYZ(G,j.x*D,j.y*D*I,j.z*D)}R.translate(x,y,_),g.push(R)},ce=(x,y,_,q,I,R,E=l,G=.09,j,D=n)=>{de(x,y,_,q*.94,.85);const V=Math.round(I*H);for(let J=0;J<V;J++){const X=D()*2-1,U=D()*Math.PI*2,O=q*(.79+.14*Math.cbrt(D())),L=Math.sqrt(1-X*X)*Math.cos(U),B=Math.sqrt(1-X*X)*Math.sin(U),Y=x+L*O,K=y+X*O*.85,ne=_+B*O;if(!(K<.02))if(j&&D()<j.frac)Qe(j.sc,Y,K,ne,D()*6,D()*6,D()*6,j.size*m(D,.7,1.3),j.col());else{const re=Math.atan2(L,B);Qe(E,Y,K,ne,Math.acos(Math.max(-1,Math.min(1,X)))+m(D,-.5,.5),re+m(D,-.6,.6),m(D,-.6,.6),G*m(D,.75,1.25),Pt(D,R))}}};for(const x of t){const y=x.hall?ho([l.mats,l.cols,g]):void 0;ce(x.x,x.y,x.z,x.r,Math.round(x.n*1.6),1,l,.092,x.flower==="red"?{col:()=>new lt(.72,m(n,.01,.05),.03),frac:.14,sc:c,size:.032}:void 0),y==null||y()}const C=Se(2520),le=x=>{const y=x<0,_=Se(y?25202519:26902520),q=(X,U,O)=>{const[L,B]=oe(Ue,8.25+X,x+U);return new N(L,tt+O,B)},I=(X,U,O)=>(W(X.x,X.y,X.z,U.x,U.y,U.z,O,O*.58),U),R=[],E=y?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[X,U,O]of E){const L=q(.31*X,.34*U,.425),B=I(L,q(.59*X,.59*U,.52+(O-.72)*.355),m(_,.014,.024)),Y=I(B,q(X,U,O),.011);for(let K=0;K<7;K++){const ne=K*2.4+_(),re=m(_,-.11,.12),fe=B.clone().lerp(Y,m(_,.1,.72)),Q=q(X+.096*Math.cos(ne),U+.135*Math.sin(ne),Math.max(.709,O+re));R.push([fe,I(fe,Q,.0045)])}}const G=new N,j=q(0,0,0);let D=R[0],V=0,J=0;for(let X=0;X<1450*H;X++){const U=R[Math.floor(C()*R.length)],O=C(),L=C(),B=m(C,-1.22,1.22),Y=X%9,K=Y<4;Y===0&&(D=U,V=.48+.48*O,J=Math.atan2(D[1].x-j.x,D[1].z-j.z)+B);const[ne,re]=K?D:U;G.lerpVectors(ne,re,K?V+.038*(L-.5):.15+.85*(.83*O+.17*L));const fe=K?J+Y*1.72+.32*B:Math.atan2(G.x-j.x,G.z-j.z)+B,Q=Wt.smoothstep(G.y-tt,y?.89:.84,y?1.32:1.142),te=K?m(C,1.17,1.97)-.67*Q+.092*Y:m(C,.58,2.68)-.32*Q,ie=Pt(C,1).multiplyScalar(m(C,.34,.69)+Q*.15);K&&ie.multiplyScalar(.93+.27*Q),ie.r*=1.36+.49*Q,ie.b*=.91;const ue=(.575-Math.hypot(G.x-j.x,G.z-j.z))/1.094;Qe(l,G.x,G.y,G.z,te,fe,m(C,-1.19,1.19),Math.min(K?m(C,.117,.179):m(C,.155,.193),ue,(G.y-tt-.503)/1.094),ie)}};le(-1),le(1);const me=(x,y,_,q,I,R,E,G)=>{const j=tt+(q+_)/2,[D,V]=oe(Ue,x,y),J=tt+_+.04;W(D,tt+.28,V,D,J,V,.029,.019);for(const Y of[-1,1]){const[K,ne]=oe(Ue,x+I*Y*.45,y+R*Y*.4);W(D,J,V,K,j,ne,.017,.007)}const X=new Xo(1,4),U=X.getAttribute("position"),O=Y=>Math.sign(Y)*Math.pow(Math.abs(Y),.51);for(let Y=0;Y<U.count;Y++){const K=U.getX(Y),ne=U.getY(Y),re=U.getZ(Y),Q=1+.047*Math.sin(K*7+ne*6+re*5+x*y),[te,ie]=oe(Ue,x+O(K)*I*Q,y+E*ne+O(re)*R*Q*(.94+.1*ne));U.setXYZ(Y,te,j+(O(ne)*Q+E*re*2)*(q-_)/2,ie)}X.computeVertexNormals(),g.push(X);const L=new N,B=new N;for(let Y=0;Y<G*H;Y++){const K=Math.floor(C()*U.count/3)*3;L.fromBufferAttribute(U,K).lerp(B.fromBufferAttribute(U,K+1),C()),L.lerp(B.fromBufferAttribute(U,K+2),C()**2);const ne=Math.atan2(L.x-D,L.z-V)+m(C,-.85,.85),re=Math.PI/2-(L.y-j)*1.8+m(C,-.7,.7),fe=Wt.smoothstep((L.y-j)/(q-_),.11,.46),Q=Pt(C,1).multiplyScalar(m(C,.55,1.22)+(L.y-j)*.45);Q.multiply(new lt(.71+1.85*fe,.77+1.21*fe,.78+.24*fe)),Qe(l,L.x,L.y,L.z,re,ne,C()*6.28,m(C,.055,Y%9===0?.19:.12),Q)}};me(9.55,-.91,.34,1.22,.72,.31,-.02,1300),me(10.08,.92,.35,1.37,.73,.37,.02,1550),me(11.15,-.93,.35,1.36,.73,.3,.015,1300),me(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Ae=Se(2202),[Le,pt]=oe(Ue,9.66,-.94),Xe=tt+1.99,[Ct,h0]=oe(Ue,9.636,-.93);W(Ct,tt+.28,h0,Le,Xe,pt,.055,.034);const m0=new Gr(1,1,1,9),w0=m0.getAttribute("position");for(let x=0;x<w0.count;x++){const y=Math.floor(x/2)/9;w0.setXYZ(x,w0.getX(x)*.043*(1-y**3),.26*y-1.06*y*y,.45*(1-(1-y)**2))}m0.computeVertexNormals();const A0=new Vo(m0,e.fronds),E0=Se(2519);for(let x=0;x<86;x++){const y=x%5===0,_=y?m(E0,-1.65,-1.16):m(E0,-.41,.18),q=x*2.4,I=m(E0,-.42,.42),R=y?m(E0,.39,.69):m(E0,.7,1.14),G=-(Ue.cx*Math.sin(q)+Ue.cz*Math.cos(q))*(.45*Math.cos(_)-.8*Math.sin(_)),j=(C0.hw-.97)/Math.max(.01,G);Qe(A0,Le,Xe,pt,_,q,I,Math.min(R,j),Pt(E0,2).multiplyScalar(m(E0,.32,1.02)))}for(let x=0;x<290;x++)Ae();for(const x of[-1,1]){const[y,_]=oe(Ue,x<0?11.15:11.55,x*.94),q=tt+2.44;W(y,tt+.25,_,y,q,_,.046,.025);for(let I=0;I<8;I++){const R=I===0,E=m(Ae,10,12.8),G=x*m(Ae,.23,1),j=m(Ae,3.24,3.61),[D,V]=R?oe(Ue,x<0?10.48:11.06,x<0?-.17:.09):oe(Ue,E,G),J=R?x<0?3.5:3.38:j;W(y,q,_,D,J,V,.021,.006),ce(D,J,V,m(Ae,.24,.43),240,2,l,.12,{col:()=>$o(Ae),frac:.027,sc:d,size:.054},Ae)}}const L0=Se(2521);for(const x of[-1,1]){const[y,_]=oe(Ue,x<0?11.15:11.55,x*.94),[q,I]=oe(Ue,x<0?10.35:10.83,x*.17),R=tt+2.75;W(y,tt+2.44,_,q,R,I,.018,.009);for(let E=0;E<7;E++){const G=.22+.13*E,j=[y+(q-y)*G,R-.31*(1-G),_+(I-_)*G],D=x<0?10.5:11,[V,J]=oe(Ue,D+m(L0,-.32,.32),x*(.64-.79*G+m(L0,-.14,.14))),X=m(L0,2.82,3.13);W(...j,V,X,J,.008,.002);for(let U=0;U<56*H;U++){const O=m(L0,.18,1);Qe(l,j[0]+O*(V-j[0]),j[1]+O*(X-j[1]),j[2]+O*(J-j[2]),m(L0,.3,2.95),U*2.4,L0()*6.28,m(L0,.068,.145),Pt(L0,2).multiplyScalar(m(L0,.7,1.65)))}}}for(const x of[-1,1]){const y=so.a0+(x<0?1.7:1.1),[_,q]=oe(Ue,y,x*(so.path+.14)),I=tt+.49;W(_,tt,q,_,I,q,.032,.019);for(let R=0;R<5;R++){const[E,G]=oe(Ue,y+m(Ae,-.35,.35),x*m(Ae,.5,1.02)),j=I+m(Ae,.08,x<0?.86:.49);W(_,I,q,E,j,G,.014,.005),ce(E,j,G,m(Ae,.18,.32),118,2,l,.115,void 0,Ae)}}const x0=Se(3164),{from:po,to:R0}=no.lane,ao=z0(R0,[R0[0]-po[0],R0[1]-po[1]]),_o=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],B0=(x,y,_)=>{const[q,I]=oe(ao,-x,y);W(q,.359,I,q,_,I,.056,.039);const R=new oc(.039,7,-Math.PI/2);return P.push(R.rotateX(-Math.PI/2).translate(q,_,I)),new N(q,_,I)},It=[];for(const[x,[y,_,q,I]]of _o.entries()){const R=B0(y,_,q+m(x0,-.04,.04)),{x:E,y:G,z:j}=R,D=x===1||x===3;D&&It.push(R);for(let V=0;V<19;V++){const J=.08+.081*V+m(x0,-.12,.12),X=I*m(x0,.74,1.03)*(D?1-.195*Math.sin(J)**2:1),U=Pt(x0,2).multiplyScalar((D?.535:.445)-V*.011);U.r*=1.28,U.b*=1.21,!(!D&&V>=13)&&Qe(i,E,G,j,-J,2.4*V+x,.53*Math.sin(3*x+V),X,U)}}const r0=Se(28002967),b0=(x,y,_,q,I)=>{const R=r0()*Math.PI*2;for(let E=0;E<y;E++){const G=E/(y-1),j=_+q*G+m(r0,-.13,.13),D=R+2.4*E+m(r0,-.24,.24),V=m(r0,-.64,.64),J=I*m(r0,.78,1),X=Pt(r0,2).multiplyScalar(m(r0,.218,.381));X.r*=1.17+.43*G,X.b*=1.22,Qe(i,x.x,x.y,x.z,-j,D,V,J,X)}};for(const x of It)b0(x,15,1.53,1.12,.471);b0(B0(1.424,1.454,.836),16,.27,1.93,.442),b0(B0(1.476,1.876,.923),16,.15,2.04,.475),b0(B0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*Ia.length*3*32;for(let x=0;x<Z0*5;x++)x0();const i0=new Float32Array(h.geo.getAttribute("position").count);h.geo.setAttribute("aSeed",new m1(i0.fill(Z0),1));const Y0=Z1.trees[0],[I0,F0]=Y0.point,io=ho([l.mats,l.cols,g]);ce(I0,1.65,F0,.65,820,1,l,.08),io(),F.push({x:I0,z:F0,r:.14});const Qt=(x=!1)=>ho([...[l,p,f,d,c,i,u,h,v,w,M,z].flatMap(y=>[y.mats,y.cols]),...x?[]:[F,se],g,b,P,T,$,A.idx]),Z=z0(T0.origin,T0.along),pe=o.beds;let we,Me=!1,We=!1,ye=!1;for(let x=0;x<pe.length;x++){const y=pe[x];if(y.width<.3)continue;const[_,q]=zt(eo,y.x,y.z),I=_>.7&&_<2.2&&q<0&&q>-1.55,[R,E]=zt(Ue,y.x,y.z),G=y.lane==="elena-north"&&Math.abs(R+2.86)<.12&&Math.abs(E)<2.42,[j,D]=zt(Z,y.x,y.z),V=y.lane==="cervantes"&&Math.abs(j-.72)<.1&&Math.abs(D+.6)<.1,J=y.lane==="cervantes"&&Math.abs(j+1.08)<.1&&Math.abs(D+.6)<.1,X=Math.abs(q+1.643)<.04,U=y.lane==="cervantes"&&Math.abs(_-1.44)<.04&&(X||Math.abs(q+2.243)<.04),[O,L]=zt(Et,y.x,y.z),B=y.lane==="cervantes"&&O>-7.91&&O<-4.59&&Math.abs(L-1.397)<.01;B&&(Me=!0);const Y=y.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(L+1.403)<.01;Y&&(We=!0);const K=y.lane==="cervantes"&&O>-8.51&&O<-7.85&&Math.abs(L+1.404)<.01;K&&(ye=!0);const ne=B||Y||K?ho([g,l.mats,l.cols,f.mats,f.cols,c.mats,c.cols,h.mats,h.cols,z.mats,z.cols]):U?ho([g,l.mats,l.cols,c.mats,c.cols]):V||J?ho([g,b,l.mats,l.cols,c.mats,c.cols]):G?Qt(!0):y.lane==="cervantes"&&(I||v1(y.x,y.z))?Qt():void 0,fe=y.lane==="cervantes"&&Math.abs(D+.6)<.1&&j>-1.8&&j<-1.4?ho([g,b,l.mats,l.cols,c.mats,c.cols]):void 0,Q=pe[x-1];Q&&Q.lane===y.lane&&Math.hypot(Q.x-y.x,Q.z-y.z)<.9;const te=Math.floor(y.s/6.5)+(y.nx>0?100:0),ie=Se(te*7919+y.lane.length*31)(),ue=y.width,ge=y.lane==="elena-north"&&y.nx<0&&y.s>28&&y.s<30,Ne=l.mats.length,ze=c.mats.length,Ve=h.mats.length,qe=ge?ho([g,l.mats,l.cols,c.mats,c.cols,h.mats,h.cols]):void 0,ft=y.lane==="elena-north"&&y.nx<0&&y.s>33.2&&y.s<37.3?ho([g,l.mats,l.cols]):void 0;let nt=0,_t=0,Vt=0;{const ct=Math.min(.42,ue*.55),it=[new lt(.85,.8,.72),new lt(.75,.22,.42),new lt(.45,.3,.75),new lt(.9,.55,.08)][Math.floor(Se(te*31+7)()*4)];ue>.8&&x%3===1&&ce(y.x,.45,y.z,Math.min(.5,ue*.4),180,0,l,.08);const Je=y.lane==="elena-north"&&Math.abs(R)<.05&&Math.abs(E+1.92)<.025,[gt,Lt]=Je?oe(Ue,-.12,-2.46):[y.x,y.z];ce(gt,.18,Lt,ct,150,0,l,.07,{col:()=>it.clone().multiplyScalar(m(n,.8,1.1)),frac:.16,sc:c,size:.026}),y.lane==="cervantes"&&Math.abs(O+3.399)<.01&&Math.abs(L+1.402)<.01&&(we=g[g.length-1])}{const ct=y.lane==="garden"?tt:0,it=-y.nz,Je=y.nx;if(x%2===0&&ue>.35){const Lt=new Fn(1,12,6,0,Math.PI*2,0,Math.PI/2);Lt.scale(Math.min(.6,ue*.6),.2+.06*k(),.45),Lt.rotateY(Math.atan2(y.nx,y.nz)),Lt.translate(y.x,ct+.08,y.z),b.push(Lt);const Yt=Se(x*977+te)();if(Yt<.5){const Dt=Math.min(.62,ue*.5)*m(k,.85,1.15);ce(y.x,ct+.14+Dt*.75,y.z,Dt,560,0,l,.095,k()<.35?{col:()=>new lt(.9,.86,.8),frac:.06,sc:c,size:.02}:void 0,k),ge&&Math.abs(y.s-29.25)<.1&&(Vt=4*Math.round(560*Math.sqrt(H)))}else if(Yt<.72){nt=c.mats.length;const Dt=Yt>.56,At=Math.round(120*H);for(let Ht=0;Ht<At;Ht++){const Zt=k()*Math.PI*2,a0=Math.sqrt(k())*Math.min(.32,ue*.4),Tt=y.x+Math.cos(Zt)*a0,Nt=y.z+Math.sin(Zt)*a0,e0=m(k,.5,.9)*(1-a0*.8),qt=new lt(m(k,.12,.2),m(k,.2,.28),m(k,.12,.18));Qe(z,Tt,ct+.1,Nt,m(k,-.35,.35)+(a0>.2?.2:0),k()*6.3,m(k,-.3,.3),e0,qt),Dt&&k()<.45&&Qe(c,Tt+m(k,-.03,.03),ct+.1+e0*.95,Nt+m(k,-.03,.03),k()*6,k()*6,k()*6,.022,new lt(m(k,.32,.42),m(k,.2,.26),m(k,.62,.78)))}_t=c.mats.length}else{for(let At=0;At<16;At++){const Ht=At/16*Math.PI*2+k()*.3,Zt=At<5?m(k,.15,.4):m(k,.6,1.15),a0=new lt(m(k,.17,.22),m(k,.26,.32),m(k,.22,.27));Qe(h,y.x,ct+.16,y.z,-Zt,Ht,0,m(k,.75,1),a0)}F.push({x:y.x,z:y.z,r:.3})}}const gt=Math.round(m(k,2,6)*H);for(let Lt=0;Lt<gt;Lt++){const Yt=ue/2+.16+Math.pow(k(),2)*.4,Dt=m(k,-.35,.35),At=y.x-y.nx*Yt+it*Dt,Ht=y.z-y.nz*Yt+Je*Dt;k()<.7?Qe(w,At,ct+.004,Ht,-Math.PI/2+m(k,-.2,.2),k()*6.3,0,m(k,.025,.04),$o(k)):Qe(M,At,ct+.006,Ht,-Math.PI/2+m(k,-.25,.25),k()*6.3,0,m(k,.05,.08),new lt(m(k,.45,.6),m(k,.3,.4),m(k,.12,.18)))}}if(ie<.2){const ct=.75+.35*Se(te*13)(),it=new go(.62,ct,Math.min(ue,.95)*.9);it.lookAt(new N(y.nx,0,y.nz)),it.translate(y.x,ct/2,y.z),g.push(it);const Je=340;for(let gt=0;gt<Je*H;gt++){const Lt=n(),Yt=m(n,-.3,.3),Dt=Math.min(ue,.95)*.45,At=Lt<.35?m(n,-Dt,Dt):(Lt<.7?-1:1)*(Dt-.002),Ht=y.x-y.nz*Yt+y.nx*At,Zt=y.z+y.nx*Yt+y.nz*At,a0=Lt<.35?ct-.002:m(n,.05,ct);Qe(p,Ht,a0,Zt,m(n,-1.5,1.5),n()*6.3,m(n,-1,1),.065*m(n,.8,1.2),Pt(n,1))}}else if(ie<.62){if(x%2===0){const ct=Math.min(.55,ue*.55),it=ie<.52;ce(y.x,ct*.95,y.z,ct,160,0,l,.07,it?{col:()=>new lt(m(n,.3,.4),m(n,.45,.55),m(n,.75,.9)),frac:.22,sc:c,size:.018}:{col:()=>new lt(.75,m(n,.02,.06),.04),frac:.08,sc:c,size:.025})}}else if(ie<.8){if(x%2===0){const ct=Math.round(16*H);for(let it=0;it<ct;it++){const Je=n()*Math.PI*2,gt=m(n,.3,1.1);Qe(f,y.x+m(n,-.2,.2),m(n,.05,.3),y.z+m(n,-.2,.2),-gt,Je,0,m(n,.22,.38),Pt(n,0))}}}else if(ie<.88&&x%6===0&&ue>.6){for(let ct=0;ct<3;ct++){const it=ct/3*Math.PI*2+n(),Je=m(n,.38,.5);ce(y.x+Math.cos(it)*.22,Je*.95+m(n,0,.25),y.z+Math.sin(it)*.22,Je,200,0,l,.075,{col:()=>new lt(.9,.86,.78),frac:.05,sc:c,size:.02})}F.push({x:y.x,z:y.z,r:.35})}else ce(y.x,.18,y.z,.3,90,0,l,.07);if(ft){const ct=l.mats.length-Ne;ft();const it=24552800+Math.round(y.s*100),Je=Se(it),gt=Se(it+1),Lt=(Tt,Nt,e0)=>new N(y.x+y.nz*Tt+y.nx*(Nt-1.45),e0,y.z-y.nx*Tt+y.nz*(Nt-1.45)),Yt=(Tt,Nt,e0,qt)=>(W(Tt.x,Tt.y,Tt.z,Nt.x,Nt.y,Nt.z,e0,qt),Nt),Dt=Yt(Lt(m(Je,-.13,.13),1.27,.361),Lt(-.01,1.25,m(Je,.43,.483)),.013,.009),At=[],Ht=y.s>35&&y.s<35.5?.62:.376;for(let Tt=0;Tt<6;Tt++){const Nt=Ht*((Tt+Je())/3-1),e0=m(Je,1.072,1.33),qt=Yt(Dt,Lt(.59*Nt,e0,m(Je,.474,.612)),.008,.005);for(let St=0;St<3;St++){const o0=m(Je,1.071,1.21)+.116*St,f0=.719+.074*Math.sin(4*(y.s+Nt))+.038*St-(Tt%3===0&&!St?.147:0),V0=Lt(Nt+m(Je,-.106,.106),o0,f0+m(Je,-.08,.074));At.push([qt,Yt(qt,V0,.005,.0018)])}}const Zt=new N,a0=Tt=>{const[Nt,e0]=At[Tt%At.length];Zt.lerpVectors(Nt,e0,m(gt,.13,1));const qt=Pt(gt,Zt.y>.715?2:1).multiplyScalar(m(gt,.24,.48));return qt.r*=1.43,qt};for(let Tt=0;Tt<ct;Tt++){const Nt=a0(Tt);Qe(l,Zt.x,Zt.y,Zt.z,m(gt,.48,2.48),Tt*2.4,m(gt,-.87,.87),m(gt,.093,.159),Nt)}for(let Tt=ze;Tt<c.mats.length;Tt++)Tt>=nt&&Tt<_t||(c.cols[Tt]=a0(Tt-ze),c.mats[Tt].setPosition(Zt))}if(qe){const ct=l.mats.length-Ne,it=c.mats.length-ze,Je=h.mats.length-Ve;qe();const gt=2461+Math.round(y.s*100),Lt=Se(gt),Yt=Se(gt+3172),Dt=(qt,St,o0)=>new N(y.x+y.nz*qt+y.nx*(St-1.45),o0,y.z-y.nx*qt+y.nz*(St-1.45)),At=(qt,St,o0,f0)=>(W(qt.x,qt.y,qt.z,St.x,St.y,St.z,o0,f0),St),Ht=Vt?.614:y.s>29?.53:y.s<28.4?.668:.441,Zt=Dt(0,1.275,0),a0=At(Zt,Dt(.018,1.275,Ht*.46),.023,.015),Tt=[],Nt=Vt?8:4;for(let qt=0;qt<Nt;qt++){const St=qt*2.4+.5,o0=Vt&&qt===1,f0=Vt?-.196:y.s<28.4?-.137:0,V0=At(a0,Dt(o0?-.455:f0+.202*Math.cos(St),1.234+.095*Math.sin(St),o0?.355:Ht*m(Lt,.69,.89)),.011,.006);for(let X0=0;X0<(Vt?5:4);X0++){const Q0=St+m(Lt,-1.08,1.08),mo=o0?m(Lt,.261,.408):X0===0?m(Lt,.26,.345):Ht*m(Lt,.79,1.04),So=o0?-.56-X0*.114:f0+m(Lt,.284,.429)*Math.cos(Q0),An=1.221+m(Lt,.111,.151)*Math.sin(Q0),na=o0&&X0>=3?1.319:An,ds=Vt&&!o0&&!X0?Dt(-.425+.069*qt,1.061+.019*Math.sin(Q0),mo-.092):Dt(So,na,mo);Tt.push([V0,At(V0,ds,.004,.0015)])}}const e0=new N;for(const[qt,St]of[[l,ct],[p,Vt],[c,it]])for(let o0=0;o0<St;o0++){const[f0,V0]=Tt[o0%Tt.length],X0=qt===c;e0.lerpVectors(f0,V0,m(Yt,X0?.85:.14,1));const mo=(e0.y>Ht*.82&&Yt()<.13?new lt(.249,.259,.069):new lt(.072,.096,.039)).multiplyScalar(m(Yt,.57,1.55)),So=X0?.021:Vt?m(Yt,.066,.11):m(Yt,.082,.136);Qe(qt,e0.x,e0.y,e0.z,m(Yt,.34,2.22),o0*2.4,m(Yt,-.93,.93),So,mo)}for(let qt=0;qt<Je;qt++){const St=new lt(.115,.154,.044).multiplyScalar(m(Yt,.78,1.43));Qe(h,Zt.x,.198,Zt.z,-m(Yt,.27,.94),qt*2.4,0,m(Yt,.165,.238),St)}}if(fe){fe();const ct=Se(25392463),it=Se(24632539),Je=(a0,Tt,Nt)=>{const[e0,qt]=oe(Z,a0,Tt);return new N(e0,Nt,qt)},gt=new go(2,2,2,12,9,6).toNonIndexed(),Lt=gt.getAttribute("position"),Yt=new N,Dt=new N;for(let a0=0;a0<Lt.count;a0++){Yt.fromBufferAttribute(Lt,a0),Dt.copy(Yt).clampScalar(-.73,.73),Yt.sub(Dt).setLength(.27).add(Dt);const{x:Tt,y:Nt,z:e0}=Yt,St=.356+(1.125-.071*Tt+.029*Math.sin(6*Tt+2*e0)+.015*Math.sin(13*Tt-4*e0)-.356)*(.5+.5*Nt),o0=Wt.smoothstep(St,.51,.67),f0=-.872+.153*e0+o0*(.061*e0-.055+.013*Math.sin(8*Tt+5*Nt)),V0=Je(-2.074+.49*Tt+.008*Math.sin(5*Nt+3*e0),f0,St);Lt.setXYZ(a0,V0.x,V0.y,V0.z)}gt.computeVertexNormals(),g.push(gt);const At=new No,Ht=new N,Zt=new N;for(let a0=0;a0<Lt.count;a0+=3){At.setFromAttributeAndIndices(Lt,a0,a0+1,a0+2).getNormal(Ht);const Nt=-(Ht.x*Z.cx+Ht.z*Z.cz)<-.65?530:2450,e0=Math.floor(At.getArea()*Nt*Math.sqrt(H)+ct());for(let qt=0;qt<e0;qt++){if(Zt.lerpVectors(At.a,At.b,ct()).lerp(At.c,1-Math.sqrt(ct())),Zt.y<.54)continue;const St=Pt(ct,1).multiplyScalar(m(ct,.78,1.52)+.43*Ht.y);St.r*=1.45,St.b*=.78;const o0=m(ct,.038,.067)*Wt.smoothstep(Zt.y,.53,.613);Qe(p,Zt.x,Zt.y,Zt.z,m(ct,.25,2.7),ct()*6.28,ct()*6.28,o0,St)}}for(const a0 of[-1.76,-1.974,-2.21,-2.406]){const Tt=Je(a0,-.473,.369),Nt=Je(a0-.03,-.527,.908);W(Tt.x,Tt.y,Tt.z,Nt.x,Nt.y,Nt.z,.014,.008);for(let e0=0;e0<5;e0++){const qt=Je(a0+m(it,-.114,.106),m(it,-.639,-.412),m(it,1.102,1.316));W(Nt.x,Nt.y,Nt.z,qt.x,qt.y,qt.z,.006,.002);for(let St=0;St<40*H;St++)Zt.lerpVectors(Nt,qt,Math.sqrt(it())),Qe(l,Zt.x,Zt.y,Zt.z,m(it,.18,2.4),St*2.4,it()*6.28,m(it,.045,.083),Pt(it,2).multiplyScalar(m(it,.73,1.37)));if(e0%2===0)for(let St=0;St<5;St++)Zt.lerpVectors(Nt,qt,m(it,.91,1)),Qe(c,Zt.x,Zt.y,Zt.z,it()*3,St*2.4,it()*6.28,m(it,.016,.026),new lt(.39,.51,.92))}}}if(ne==null||ne(),U){const ct=Se(X?22652539:25392265),it=new Xo(1,3),Je=it.getAttribute("position"),gt=Tt=>Math.sign(Tt)*Math.pow(Math.abs(Tt),.69);for(let Tt=0;Tt<Je.count;Tt++){const Nt=gt(Je.getX(Tt)),e0=gt(Je.getY(Tt)),qt=gt(Je.getZ(Tt)),St=.013*Math.sin(10*qt+4*Nt)+.009*Math.cos(9*Nt-3*qt),o0=(X?.248-.094*qt:.435-.047*qt)+St,f0=X?-.122+qt*.198:qt*.368,V0=X?-.012:.096,[X0,Q0]=oe(eo,_+Nt*((X?.327:.389)+St),q+f0);Je.setXYZ(Tt,X0,V0+(.5+.5*e0)*(o0-V0),Q0)}it.computeVertexNormals(),g.push(it);const Lt=new No,Yt=new N,Dt=new N,At=new N,Ht=new N,Zt=new N,a0=new O0;for(let Tt=0;Tt<Je.count;Tt+=3){Lt.setFromAttributeAndIndices(Je,Tt,Tt+1,Tt+2).getNormal(Yt);const Nt=-Yt.x*eo.ax-Yt.z*eo.az,e0=Math.floor(2350*Math.sqrt(H)*Lt.getArea()*Math.max(.12,Nt,.88*Yt.y)+ct());for(let qt=0;qt<e0;qt++){if(Dt.lerpVectors(Lt.a,Lt.b,ct()).lerp(Lt.c,1-Math.sqrt(ct())),Dt.y<(X?.124:.185))continue;At.set(0,1,0),Math.abs(Yt.y)>.94&&At.set(1,0,0),At.cross(Yt).normalize().applyAxisAngle(Yt,ct()*6.28).addScaledVector(Yt,m(ct,.31,1.03)).normalize(),Ht.crossVectors(At,Yt).normalize().applyAxisAngle(At,m(ct,-.68,.68)),a0.makeBasis(Ht,At,Zt.crossVectors(Ht,At));const St=Pt(ct,2).multiplyScalar(m(ct,1.05,1.93)+.55*Math.max(0,Yt.y));St.r*=1.38,St.b*=.71;const[,o0]=zt(eo,Dt.x,Dt.z),f0=Math.min(m(ct,.048,.076),.82*(-1.53-o0));p.add(a0.scale(Zt.set(1.18*f0,f0,f0)).setPosition(Dt),St)}}}}if(Me){const x=Se(24632539),y=new go(2,2,2,22,8,6).toNonIndexed(),_=y.getAttribute("position"),q=new N,I=new N;for(let D=0;D<_.count;D++){q.fromBufferAttribute(_,D),I.copy(q).clampScalar(-.73,.73),q.sub(I).setLength(.27).add(I);const{x:V,y:J,z:X}=q,U=Wt.smoothstep(-V,.53,1),O=U*(1.075-.148*J*J-.079*X*X),B=.36+(1.22-.032*V+.047*Math.sin(6*V+1.8*X)+.026*Math.sin(14*V-3*X)-U*(.188+.039*Math.sin(14*V+2*X))-.36)*(.5+.5*J),Y=Wt.smoothstep(B,.515,.695),K=1.172+.202*X+Y*(.043*X-.036+.018*Math.sin(9*V+4*J)),[ne,re]=oe(Et,-5.55+1.285*V-O,K);_.setXYZ(D,ne,B,re)}y.computeVertexNormals(),g.push(y);const R=new No,E=new N;for(let D=0;D<_.count;D+=3){R.setFromAttributeAndIndices(_,D,D+1,D+2).getNormal(E);const J=-E.x*Et.cx-E.z*Et.cz<-.6?320:1900,X=Math.floor(J*R.getArea()*Math.sqrt(H)+x());for(let U=0;U<X;U++){if(q.lerpVectors(R.a,R.b,x()).lerp(R.c,1-Math.sqrt(x())),q.y<.528)continue;const O=Pt(x,2).multiplyScalar(m(x,.63,1.31)+.26*E.y);O.b*=.76;const L=m(x,.042,.074)*Wt.smoothstep(q.y,.52,.61);Qe(p,q.x,q.y,q.z,m(x,.24,2.58),x()*6.28,x()*6.28,L,O)}}const G=Se(28002463),j=Se(24552463);for(const D of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[V,J]=oe(Et,D,1.56),[X,U]=oe(Et,D+.026,1.48),O=.18*Wt.smoothstep(-D,6.6,7.76),L=1.018-O;W(V,.364,J,X,L,U,.016,.009);for(let B=0;B<5;B++){const[Y,K]=oe(Et,D+m(G,-.145,.114),m(G,1.34,1.56)),ne=m(G,1.23,1.446)-O;W(X,L,U,Y,ne,K,.006,.002);for(let re=0;re<Math.round(31*H);re++){const fe=Math.sqrt(j());Qe(l,X+fe*(Y-X),L+fe*(ne-L),U+fe*(K-U),m(j,.2,2.41),re*2.4,j()*6,m(j,.041,.079),Pt(j,2))}if(B===1||B===4)for(let re=0;re<4;re++){const fe=D*11+B+re*2.0944+m(G,-.22,.22),Q=re===3?.006:.03,te=m(G,.022,.038)+(re===3?.025:0),ie=Q*Math.cos(fe),ue=Q*Math.sin(fe)-.014,ge=ie*Et.ax+ue*Et.cx,Ne=ie*Et.az+ue*Et.cz;W(Y,ne,K,Y+ge,ne+te,K+Ne,.0016,.001),Qe(c,Y+ge,ne+te,K+Ne,Math.atan2(Math.hypot(ge,Ne),te),Math.atan2(ge,Ne),0,m(G,.014,.019),new lt(.37,.49,.85))}}}}const Ie=x=>{const y=Se(x?22652455:25392464),_=new go(2,2,2,x?14:30,7,6).toNonIndexed(),q=_.getAttribute("position"),I=new N,R=new N,E=L=>x?.387+.475*Math.exp(-(((L+8.49)/.337)**2))+.29*Math.exp(-(((L+7.86)/.265)**2)):.438+.43*Math.exp(-(((L+6.07)/.684)**2))+.391*Math.exp(-(((L+4.61)/.505)**2))+.078*Math.sin(5*L-1.58);for(let L=0;L<q.count;L++){I.fromBufferAttribute(q,L),R.copy(I).clampScalar(-.62,.62),I.sub(R).setLength(.38).add(R);const{x:B,y:Y,z:K}=I,ne=x?-8.185+.785*B:-5.635+1.96*B,re=E(ne)+.041*Math.sin(8*ne+3*K)+.019*Math.cos(13*ne-7*K),fe=-.013+(.5+.5*Y)*(re+.013),Q=-1.363+.294*K+.048*Math.sin(4*ne+Y)+.023*Math.sin(10*ne+4*Y)-.04*Y*Y,[te,ie]=oe(Et,ne,Q);q.setXYZ(L,te,fe,ie)}_.computeVertexNormals(),g.push(_);const G=new No,j=new N,D=new N,V=new N,J=new N,X=new O0;for(let L=0;L<q.count;L+=3){G.setFromAttributeAndIndices(q,L,L+1,L+2).getNormal(j);const B=j.x*Et.cx+j.z*Et.cz,Y=x?Math.abs(j.x*Et.ax+j.z*Et.az):0,K=1730*Math.max(.125,B,.86*j.y,.84*Y),ne=Math.floor(G.getArea()*K*Math.sqrt(H)+y());for(let re=0;re<ne;re++){if(I.lerpVectors(G.a,G.b,y()).lerp(G.c,1-Math.sqrt(y())),I.y<.128)continue;D.set(0,1,0),Math.abs(j.y)>.94&&D.set(1,0,0),D.cross(j).normalize().applyAxisAngle(j,y()*6.28).addScaledVector(j,m(y,.29,1.19)).normalize(),V.crossVectors(D,j).normalize().applyAxisAngle(D,m(y,-.68,.68)),X.makeBasis(V,D,J.crossVectors(V,D));const fe=m(y,.056,.092),Q=Pt(y,2).multiplyScalar(m(y,.85,1.57)+.43*j.y);Q.b*=.81,p.add(X.scale(J.set(1.18*fe,fe,fe)).setPosition(I),Q)}}if(x)return;const U=Se(24642265),O=Se(22652464);for(const L of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[B,Y]=oe(Et,L,-1.402),[K,ne]=oe(Et,L+.023,-1.264),re=.67*E(L);W(B,-.012,Y,K,re,ne,.014,.008);for(let fe=0;fe<5;fe++){const Q=L+m(U,-.17,.16),[te,ie]=oe(Et,Q,m(U,-1.325,-1.018)),ue=E(Q)+m(U,.02,.168);W(K,re,ne,te,ue,ie,.006,.002);for(let ge=0;ge<Math.round(24*H);ge++){const Ne=Math.sqrt(O());Qe(l,K+Ne*(te-K),re+Ne*(ue-re),ne+Ne*(ie-ne),m(O,.18,2.24),ge*2.4,O()*6,m(O,.046,.085),Pt(O,2).multiplyScalar(m(O,.91,1.57)))}if(fe===1||fe===4)for(let ge=0;ge<5;ge++)Qe(c,te,ue,ie,U()*6,ge*2.4,U()*6,m(U,.014,.025),new lt(.75,m(U,.059,.153),.034))}}};We&&Ie(!1),ye&&Ie(!0);const et=(x,y=S)=>{const _=new Ws(x.map(([V,J,X])=>{const[U,O]=oe(Ue,V,J);return new N(U,X,O)})),q=_.getLength(),I=x.length*3,R=10,E=new Js(_,I,1,R),G=E.getAttribute("position"),j=E.getAttribute("normal"),D=new N;for(let V=0;V<=I;V++){const J=V/I;_.getPointAt(J,D);const X=_.getUtoTmapping(J,J*q)*(x.length-1),U=Math.min(x.length-2,Math.floor(X)),O=Wt.lerp(x[U][3],x[U+1][3],X-U);for(let L=0;L<=R;L++){const B=V*(R+1)+L,Y=O*(1+.075*Math.sin(6*Math.PI*L/R+3*J));G.setXYZ(B,D.x+Y*j.getX(B),D.y+Y*j.getY(B),D.z+Y*j.getZ(B))}}return y.push(E),_},ee=[],ve=x=>et(x.map(([y,_,q,I])=>{const[R,E]=zt(Ue,I0+y,F0+_);return[R,E,q,I]}),ee);ve([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const be=[],Fe=(x,y,_,q)=>{const I=new Xo(1,1),R=I.getAttribute("position");for(let E=0;E<R.count;E++){const G=R.getX(E),j=R.getZ(E),D=R.getY(E),V=q*(1+.08*Math.sin(5*G+3*j+12*x)+.06*Math.cos(6*j-4*D));R.setXYZ(E,I0+x+G*V,_+D*V*1.25,F0+y+j*V)}be.push(I),g.push(I)};Fe(.013,.014,1.605,.168);const ht=Se(23422540);for(let x=0;x<7;x++){const y=x*2.4,_=Math.sin(y),q=Math.cos(y);x<3&&ve([[0,.006,.228,.028],[_*.075,q*.075,.119,.026],[_*.125,q*.125,.067,.009]]);const I=m(ht,1.17,1.39),R=.321+.029*Math.sin(2*y+.51)-.1*Math.max(0,_*Et.cx+q*Et.cz-.55),E=_*R+.042,G=q*R+.064;ve([[.014,.01,.94+x*.015,.033],[_*.16,q*.16,1.033+x*.016,.021],[E,G,I,.008]]),Fe(E,G,I+.086,.143+.012*Math.cos(3*y))}const $e=1.432,Ye=new Xo(1,5).getAttribute("position");for(let x=0;x<Ye.count;x++){const y=Ye.getX(x),_=Ye.getY(x),q=Ye.getZ(x),I=.493+.027*Math.sin(10*y+4*q)+.022*Math.cos(13*q-7*_)-.063*_,R=Math.max(.459*_,-.28+.067*_);Ye.setXYZ(x,I0+.061+y*I,$e+R,F0+.088+q*I)}const Ee=new No,Ce=new N,ot=new N,xt=Math.min(1,Math.sqrt(.5/H)),jt=new N,he=new N;for(let x=0;x<Math.round(650*H);x++){const y=3*Math.floor(ht()*Ye.count/3);jt.fromBufferAttribute(Ye,y).lerp(he.fromBufferAttribute(Ye,y+1),ht()),jt.lerp(he.fromBufferAttribute(Ye,y+2),1-Math.sqrt(ht()));const _=Math.atan2(jt.x-I0,jt.z-F0),q=Math.acos(Wt.clamp((jt.y-$e)/.48,-1,1)),I=jt.clone().add(new N(jt.x-I0,jt.y-$e,jt.z-F0).normalize().multiplyScalar(m(ht,.044,.103))),R=.6*Math.max(0,(I.x-I0)*Et.cx+(I.z-F0)*Et.cz-.21);I.x-=R*Et.cx,I.z-=R*Et.cz;let E=1/0;for(const D of be){const V=D.getAttribute("position");for(let J=0;J<V.count;J+=3){Ee.setFromAttributeAndIndices(V,J,J+1,J+2).closestPointToPoint(I,Ce);const X=Ce.distanceToSquared(I);X<E&&(E=X,ot.copy(Ce))}}I.sub(ot).clampLength(0,.196).add(ot),W(ot.x,ot.y,ot.z,I.x,I.y,I.z,.0035,.0016,ee);const G=ht()<.16,j=m(ht,.68,1.25);for(let D=0;D<4;D++){he.lerpVectors(ot,I,.37+.21*D);const V=Pt(ht,2).multiplyScalar(j*(.56+D*.105));V.r*=1.46,V.b*=1.64,G&&D>=2?V.setRGB(.225,.063,.037).multiplyScalar(j):D===3&&ht()<.21&&V.multiplyScalar(1.64),Qe(l,he.x,he.y,he.z,q*.46+m(ht,-.36,.35),_+(D%2?1:-1)*m(ht,.45,1.37),m(ht,-.8,.8),m(ht,.068,.106)*xt,V)}}const _e=Se(2538),Ge=Se(2456),ke=Se(24581),Te=Se(24582),Re=(x,y,_)=>{const q=x+m(ke,-.026,.026),I=y?-2.522+m(Ge,-.01,.01):(Math.abs(q)<.62?-3.207:-3.155)+m(ke,-.009,.011),[R,E]=oe(Ue,I+.009*q,q),G=y?m(_e,.158,.177):m(_e,.135,.235),j=y?G*_:.053+.086*_;W(R,0,E,R,j,E,.012,.006,S);const D=y?p:l,V=D.mats.length,J=y?.58:.4,X=y?.89:.84;ce(R,G,E,y?m(Ge,.146,.162):.17,y?91:48,1,D,.048,void 0,_e);const U=Math.atan2(Ue.az,Ue.ax);g[g.length-1].translate(-R,-G,-E).rotateY(U).scale(J,y?_*.87:.34,X).rotateY(-U).translate(R,j,E);const O=[];for(const B of[-1,1]){const Y=new N(R,j*m(ke,.54,.81),E),K=Math.min(m(ke,.131,.178),2.48-B*q),ne=(Q,te,ie)=>new N(R+Q*Ue.ax+B*te*Ue.cx,ie,E+Q*Ue.az+B*te*Ue.cz),re=ne(y?.058+B*.015:B*.023,K*.53,j*m(ke,1.02,1.35)),fe=ne(y?.046:B*.017,K,j*m(ke,1.14,1.52));for(const Q of[new X1(Y,re),new X1(re,fe)]){const{start:te,end:ie}=Q;W(te.x,te.y,te.z,ie.x,ie.y,ie.z,te===Y?.005:.003,te===Y?.003:.0013,S),O.push(Q)}}const L=new N;for(let B=V;B<D.mats.length;B++){const Y=D.mats[B],K=B-V;K%9===8?L.set(R,j*m(Te,.76,1),E):O[K%4].at(m(Te,.08,1),L),Y.setPosition(L);const ne=Math.min(y?1.03:1.2,L.y/.066);Y.scale(L.setScalar(ne));const re=Wt.smoothstep(Y.elements[13],j*.65,j*1.28);D.cols[B].multiplyScalar(.57+.82*re),D.cols[B].r*=1.21+.55*re}};for(let x=0;x<22;x++){const y=2.39-x*.226+m(Ge,-.016,.016),_=Wt.smoothstep(Math.abs(y),.54,1.64);Re(y,!0,m(Ge,.15,.34)+.42*_),Re(y,!1,m(Ge,.28,.62))}const He=Se(22032),Oe=Se(25381),st=new N;for(const[x,y,_]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[q,I]=oe(Ue,m(He,-2.955,-2.84),.36+(y-.36)*.36),[R,E]=oe(Ue,x,y);W(q,0,I,R,_,E,.014,.003,S);for(let G=0;G<6;G++){const j=.38+G*.101,D=new N(q+(R-q)*j,_*j,I+(E-I)*j),V=m(He,-.115,.095),J=(G%2?-1:1)*m(He,.085,.19),X=D.clone().add(new N(V*Ue.ax+J*Ue.cx,m(He,.075,.185),V*Ue.az+J*Ue.cz));W(D.x,D.y,D.z,X.x,X.y,X.z,.004,.0015,S);for(let U=0;U<Math.round(52*H);U++){st.lerpVectors(D,X,m(Oe,.17,1));const O=Pt(Oe,2).multiplyScalar(m(Oe,.53,1.14));O.b*=1.29,Qe(l,st.x,st.y,st.z,m(Oe,.35,2.18),U*2.4+G,m(Oe,-.65,.65),m(Oe,.046,.093),O)}}}{((q,I,R,E,G)=>{for(let j=0;j<G*H;j++){const D=k()*I,J=(k()<.5?-1:1)*(R-.03-Math.pow(k(),3)*.4),X=q.ox+q.ax*D+q.cx*J,U=q.oz+q.az*D+q.cz*J;k()<.62?Qe(w,X,E+.006,U,-Math.PI/2+m(k,-.45,.45),k()*6.3,m(k,-.3,.3),m(k,.04,.065),$o(k).multiplyScalar(m(k,.85,1.25))):Qe(M,X,E+.012,U,-Math.PI/2+m(k,-.6,.6),k()*6.3,m(k,-.6,.6),m(k,.07,.11),new lt(m(k,.42,.58),m(k,.28,.38),m(k,.1,.16)))}})(K0,xo,S0,l0,64);const y=Se(60613);((q,I,R,E,G,j)=>{for(let D=0;D<j;D++){const V=m(y,I,R),X=(D%2===0?-1:1)*(E-m(y,.28,.8)),U=Math.round(m(y,7,15));for(let O=0;O<U;O++){const L=Math.pow(y(),.7)*m(y,.16,.32),B=y()*Math.PI*2,Y=V+Math.cos(B)*L*1.6,K=Math.max(-E+.22,Math.min(E-.22,X+Math.sin(B)*L)),ne=q.ox+q.ax*Y+q.cx*K,re=q.oz+q.az*Y+q.cz*K;if(y()<.72)Qe(w,ne,G+.006+O*4e-4,re,-Math.PI/2+m(y,-.3,.3),y()*6.3,m(y,-.25,.25),m(y,.075,.11),$o(y).multiplyScalar(m(y,1,1.3)));else{const Q=y()<.5?new lt(m(y,.5,.62),m(y,.33,.42),m(y,.1,.15)):new lt(m(y,.32,.42),m(y,.2,.26),m(y,.08,.12));Qe(M,ne,G+.02,re,-Math.PI/2+m(y,-.7,.7),y()*6.3,m(y,-.9,.9),m(y,.11,.16),Q)}}}})(K0,1,xo-.3,S0,l0,3)}const De=[],vt=()=>{if(!De.length)return;const x=Se(31702974),y=new N,_=Math.atan2(-Jt.ax,-Jt.az);for(let q=0;q<Math.round(1888*H);q++){const[I,R]=De[q%De.length];y.lerpVectors(I,R,m(x,.06,1));const[E,G]=zt(Jt,y.x,y.z),j=Math.min(.79+E,-.18-E,-G-.97),D=Math.min(m(x,.145,.218),.83*j),V=(x()<.17?new lt(.103,.154,.052):new lt(.05,.079,.039)).multiplyScalar(m(x,.62,1.44)),J=_+m(x,-1.3,1.3);Es.set(m(x,.92,2.97),J,m(x,-1.06,1.06),"YXZ"),Os.set(D*m(x,1.46,1.87),D,D),l.add(Us.compose(y,On.setFromEuler(Es),Os),V)}},at=(x,y,_)=>{const q=x<0,I=Se(q?2363:2974),R=Se(q?29742363:23632974),E=(V,J,X)=>{const[U,O]=oe(Jt,V,x*J);return new N(U,X,O)},G=[],j=(V,J,X,U=0)=>{W(V.x,V.y,V.z,J.x,J.y,J.z,X,X*.72);for(let O=0;O<U;O++){const L=V.clone().lerp(J,(O+m(I,.27,.99))/U),[B,Y]=zt(Jt,L.x,L.z),K=B>.301,ne=Y*x<1.048,re=Y*x+m(I,ne?-.185:-.121,.132),fe=!q&&L.y<2.64&&!ne?Math.max(1.159,re):re,Q=B+m(I,-.087,.104),te=K?L.y-m(I,.05,.151):ne?Math.max(no.gateway.top+.155-.145*(fe/.98)**2,L.y+m(I,.036,.104)+.065*Math.sin(8*Y)**4):L.y+m(I,-.108,.143),ie=E(K?m(I,.32,.383):!q&&fe>1.19?Math.min(Q,-.03):Q,fe,te);W(L.x,L.y,L.z,ie.x,ie.y,ie.z,.0034,.0014),G.push([L,ie,I()<.4&&ie.y>2.25])}return J};if(q){const V=j(E(-.198,1.74,0),E(-.202,1.81,.52),.043),J=j(V,E(-.216,1.762,.937),.031),X=j(J,E(-.213,1.32,1.32),.021),U=j(X,E(-.223,1.22,1.87),.013),O=j(U,E(-.152,1.31,2.285),.011),L=j(J,E(-.224,1.914,1.56),.022),B=j(L,E(-.205,1.745,2.285),.013),Y=Se(31702363),K=(Q,te,ie)=>{const ue=j(Q,E(m(Y,-.509,-.431),te,ie),.011);for(let ge=0;ge<8;ge++){const Ne=ge*2.4+Y(),ze=E(m(Y,-.611,-.376),Math.max(1.089,te+m(Y,.184,.342)*Math.cos(Ne)),ie+m(Y,.174,.331)*Math.sin(Ne)),Ve=Q.clone().lerp(ue,m(Y,.71,1));De.push([Ve,j(Ve,ze,.005)])}};K(X,1.41,1.597),K(U,1.306,1.911),K(O,1.772,2.134),K(B,2.254,2.112),K(L,1.858,1.711),K(L,2.276,1.473),K(L,2.649,1.884),K(J,2.115,1.034),j(B,E(.05,1.376,2.37),.009,8),j(B,E(.13,2.153,2.28),.008,7);const ne=j(O,E(.064,1.128,2.62),.01,6),re=j(ne,E(.241,1.462,2.435),.008,6);j(re,E(.277,1.124,2.205),.006,7),j(ne,E(-.021,1.345,2.712),.007,5);let fe=ne;for(const Q of[.932,.745,.556,.367,.178,-.011,-.2]){const te=no.gateway.top+.08-.145*(Q/.98)**2;fe=j(fe,E(.187+.012*Math.sin(Q*6),Q,te+.009),.009,3),Q===.745&&j(fe,E(.383,.619,2.629),.004,3)}}else{const V=j(E(-.191,1.43,0),E(-.192,1.356,.72),.023),J=j(V,E(-.193,1.536,1.53),.018),X=j(J,E(-.22,1.295,2.231),.013),U=j(X,E(.005,1.16,2.555),.011,8);j(U,E(.091,1.167,2.353),.008,5),j(U,E(.015,1.576,2.68),.009,6);const O=j(U,E(.176,.924,2.516),.007,2),L=j(O,E(.197,.705,2.567),.006,3);j(L,E(.337,.34,2.65),.005,2),j(X,E(-.122,1.77,2.448),.008,6),j(X,E(.025,1.181,2.289),.007,6)}const D=new N;for(let V=0;V<y;V++){const[J,X]=G[V%G.length];D.lerpVectors(J,X,m(R,.195,1));const U=Pt(R,V%5?1:2).multiplyScalar(m(R,.62,1.28)),[O,L]=zt(Jt,D.x,D.z),B=Math.abs(L)<1.106&&O<.329,Y=B?m(R,.66,1.257):m(R,.45,2.67);Qe(l,D.x,D.y,D.z,Y,V*2.4,m(R,-.39,.39),m(R,.059,B?.105:.128),U)}for(let V=0;V<_;V++){const[J,X,U]=G[V%G.length],O=U&&R()<(q?.67:.48);D.lerpVectors(J,X,m(R,O?.78:.68,1));const L=O?new lt(m(R,.26,.55),m(R,.012,.04),m(R,.17,.38)):Pt(R,1).multiplyScalar(m(R,.44,1));Qe(d,D.x,D.y,D.z,R()*6,R()*6,R()*6,m(R,.021,O?.043:.05),L)}},Mt=[],ut=[];for(const x of o.climbers){const y=x.q[0]-x.p[0],_=x.q[1]-x.p[1],q=Math.hypot(y,_);if(q<1)continue;const I=y/q,R=_/q,[E,G]=ss(...x.p),j=E>29&&E<29.6&&G<-1.7&&G>-2.1,D=x.p[0]===-184.28&&x.p[1]===9.32&&x.q[0]===-187.71&&x.q[1]===11.38;if(x.shadeHost){const ue=yo.climbers.find(it=>it.id==="np-bougainvillea-3"),[ge,Ne]=ue.at,ze=(it,Je,gt)=>new N(ge+I*it+x.n[0]*gt,Je,Ne+R*it+x.n[1]*gt),Ve=(it,Je,gt)=>W(it.x,it.y,it.z,Je.x,Je.y,Je.z,gt,.8*gt),qe=Se(42205),ft=Se(42204);let nt=ze(0,kn-.05,.08);const _t=ze(-.04,1.04,.41);Ve(nt,_t,.039),nt=_t;const Vt=ue.from,ct=19;for(let it=0;it<=ct;it++){const Je=it/ct,gt=Vt+Je*(ue.height-Vt-.19),Lt=ze(.102*Math.sin(9*Je),gt,.425+.028*Math.sin(19*Je));Ve(nt,Lt,.037-.027*Je),nt=Lt;for(const Yt of[-1,1]){const Dt=Wt.smoothstep(gt,3.69,4.15),At=Yt<0?.52:.58,Ht=Wt.lerp(At,ue.spread*.5-.11,Dt),Zt=m(qe,-.12,.18),a0=ze(Yt*m(qe,.04,Ht*.57),gt+Zt,.49);Ve(Lt,a0,.012);const Tt=gt>3.7?.63:.23;for(let Nt=0;Nt<7;Nt++){const e0=Math.min(.14+Dt*.15,ue.height-gt-.03),qt=ze(Yt*m(qe,.02,Ht),gt+m(qe,-.21,e0),m(qe,.49,.8));Ve(a0,qt,.005);const St=qe()<Tt;for(let o0=0;o0<Math.ceil(14*H);o0++){const f0=o0%4===0?Lt.clone().lerp(a0,ft()):a0.clone().lerp(qt,ft());Qe(l,f0.x,f0.y,f0.z,ft()*6,o0*2.4,ft()*6,m(ft,.082,.152),Pt(ft,1)),St&&o0%2===0&&(f0.lerp(qt,m(ft,.72,.97)),Qe(d,f0.x,f0.y,f0.z,ft()*6,o0*2.4,ft()*6,m(ft,.041,.069),$o(ft)))}}}}}const V=x.shadeHost||D||E>8&&E<26.1&&Math.abs(G)<2.3||j?Qt():void 0,[J,X]=zt(Ue,...x.p),U=Math.hypot(J+3.384,X-2.459)<.05&&Math.abs(q-17.1)<.05&&Math.abs(x.top-1.95)<.01,[O,L]=zt(eo,...x.p),B=Math.abs(O-1.205)<.02&&Math.abs(L+1.261)<.02,[Y,K]=zt(Et,...x.p),ne=Math.abs(Y+8.048)<.01&&Math.abs(K+1.904)<.01&&Math.abs(q-6)<.01,[re,fe]=zt(ao,...x.p),Q=Math.abs(re+15.2)<.06&&Math.abs(q-4.664)<.02,te=(Q||Math.abs(re+10.57)<.05&&Math.abs(q-4.5)<.01)&&fe>1.8&&fe<2.3&&x.base===void 0,ie=Math.max(1,Math.floor(q/3.2));for(let ue=0;ue<ie;ue++){const ge=n()>.8&&x.base===void 0;if(ge&&!ne&&!te)continue;const ze=ge?te?Q?2.649977:2.82019:3.48:(ue+.5)*(q/ie)+(x.base===void 0?m(n,-.6,.6):0),Ve=ge?0:x.base===void 0?m(n,1.4,2.6):q,qe=x.p[0]+I*(x.stemAt??ze)+x.n[0]*.12,ft=x.p[1]+R*(x.stemAt??ze)+x.n[1]*.12;if(a(qe,ft,.05))continue;const nt=U&&ue===0?Qt():void 0,_t=x.top===2.42&&x.base===1.65&&Math.abs(zt(Jt,...x.p)[0]-.16)<.001,Vt=l.mats.length,ct=d.mats.length,it=_t?ho([P,l.mats,l.cols,d.mats,d.cols]):void 0,Je=te?ho([P,l.mats,l.cols,d.mats,d.cols]):void 0,gt=0;W(qe-x.n[0]*.06,gt,ft-x.n[1]*.06,qe-x.n[0]*.04,x.top*.7,ft-x.n[1]*.04,.045,.028);const Lt=ne?ho([P,l.mats,l.cols,d.mats,d.cols]):void 0;for(let Dt=0;!ge&&Dt<2;Dt++){const At=m(n,-.5,.5);n(),W(qe-x.n[0]*.04,x.top*.45,ft-x.n[1]*.04,qe+I*At-x.n[0]*.03,x.top-m(n,.3,.6),ft+R*At-x.n[1]*.03,.018,.01)}const Yt=Math.round(Ve*62*H);for(let Dt=0;Dt<Yt;Dt++){const At=m(n,-.5,.5)*Ve,Ht=Math.pow(n(),.7),Zt=x.top+.2-Ht*(x.base===void 0?Math.min(2.4,x.top*.85):x.top-x.base)*(.55+.45*Math.cos(At*1.4));if(Zt<.25)continue;const a0=.08+m(n,0,.3)*(1-Ht*.6)+(Zt>x.top-.25?m(n,-.35,.05):0),Tt=m(n,.14,.26),Nt=n(),e0=Math.round(m(n,14,26)),qt=$o(n);Nt<.25&&qt.setRGB(m(n,.42,.55),m(n,.01,.03),m(n,.08,.14));for(let St=0;St<e0+14;St++){const o0=m(n,-1,1)*Tt,f0=m(n,-1,.6)*Tt,V0=m(n,-.4,1)*Tt,X0=x.p[0]+I*(ze+At+o0)+x.n[0]*(a0+V0),Q0=Zt+f0,mo=x.p[1]+R*(ze+At+o0)+x.n[1]*(a0+V0);if(Q0<.15||a(X0,mo,-.05)&&Q0<2)continue;const So=B&&zt(eo,X0,mo)[0]<1.99?ho([l.mats,l.cols,d.mats,d.cols]):void 0;if(St<e0){const An=qt.clone().multiplyScalar(m(n,.8,1.15));Qe(d,X0,Q0,mo,n()*6,n()*6,n()*6,m(n,.045,.07),An)}else Qe(l,X0,Q0,mo,n()*6,n()*6,n()*6,m(n,.08,.12),Pt(n,1));So==null||So()}}if(Je){const Dt=ge?Q?910:1036:l.mats.length-Vt,At=ge?Q?1329:1464:d.mats.length-ct;Je();const Ht=Se(Q?24612455:24552800),Zt=(St,o0,f0)=>new N(x.p[0]+I*St+x.n[0]*f0,o0,x.p[1]+R*St+x.n[1]*f0),a0=(St,o0,f0)=>W(St.x,St.y,St.z,o0.x,o0.y,o0.z,f0,.56*f0),Tt=Zt(ze,-.01,.103),Nt=Zt(ze,.91,.142);a0(Tt,Nt,.033);const e0=[];for(const[St,o0]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const f0=o0+(Q?.93+.42*St:0),V0=Zt(ze+St*.38,f0*.79,.175);a0(Nt,V0,.014);const X0=Zt(ze+St,f0,m(Ht,.19,.27));a0(V0,X0,.009);for(let Q0=0;Q0<12;Q0++){const mo=V0.clone().lerp(X0,.08+Q0/12),So=mo.clone().addScaledVector(new N(I,0,R),m(Ht,-.18,.18)).addScaledVector(new N(x.n[0],0,x.n[1]),m(Ht,.015,.16));So.y+=m(Ht,-.205,.12),a0(mo,So,.0035),e0.push([mo,So])}}const qt=()=>{const St=new N;for(let o0=0;o0<Dt+At;o0++){const f0=o0>=Dt,[V0,X0]=e0[o0%e0.length];St.lerpVectors(V0,X0,m(Ht,f0?.71:.06,1));const Q0=f0?$o(Ht).multiplyScalar(m(Ht,.36,.83)):Pt(Ht,1).multiplyScalar(m(Ht,.66,1.04));f0&&(Q0.g*=.6),Qe(f0?d:l,St.x,St.y,St.z,Ht()*6.28,Ht()*6.28,Ht()*6.28,f0?m(Ht,.022,.044):m(Ht,.082,.124),Q0)}};ge?Mt.push(qt):qt()}if(it){const Dt=l.mats.length-Vt,At=d.mats.length-ct;it(),at(Math.sign(zt(Jt,...x.p)[1]),Dt,At)}if(Lt){Lt();const Dt=Se(24642265),At=Se(25392196),Ht=(e0,qt,St)=>new N(qe+I*e0+x.n[0]*(St-.12),qt,ft+R*e0+x.n[1]*(St-.12)),Zt=(e0,qt,St,o0)=>W(e0.x,e0.y,e0.z,qt.x,qt.y,qt.z,St,o0),a0=Ht(0,x.top*.7,.08),Tt=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Nt=new N;for(const e0 of Tt){let qt=a0;for(const[St,[o0,f0]]of e0.entries()){const V0=Ht(o0,f0,m(Dt,.16,.24));Zt(qt,V0,.015-.002*St,.013-.002*St);const X0=St===0?4:7;for(let Q0=0;Q0<X0;Q0++){const mo=qt.clone().lerp(V0,(Q0+.5)/X0),So=Ht(o0+m(Dt,-.165,.173),f0+m(Dt,-.155,.128),m(Dt,.25,.46));Zt(mo,So,.004,.0017);const An=Dt()<(f0>1.66?.42:.14),na=Math.round(28*H);for(let ds=0;ds<na;ds++){Nt.lerpVectors(mo,So,Math.sqrt((ds+At())/na));const Ii=Pt(At,At()<.37?2:1).multiplyScalar(m(At,.72,1.48));Qe(l,Nt.x,Nt.y,Nt.z,m(At,.38,2.62),ds*2.4,At()*6.28,m(At,.058,.11),Ii)}if(An)for(let ds=0;ds<Math.round(8*H);ds++)Nt.lerpVectors(mo,So,m(At,.72,1)),Qe(d,Nt.x,Nt.y,Nt.z,At()*6,At()*6,At()*6,m(At,.028,.054),new lt(m(At,.65,.94),m(At,.045,.137),.027))}qt=V0}}}if(!ge){for(const Dt of[1.2,2,2.8]){if(ne||Je||x.base!==void 0||Dt>x.top-.15||Dt<gt+.3)continue;const At=x.p[0]+I*ze+x.n[0]*.035,Ht=x.p[1]+R*ze+x.n[1]*.035;A.obox(At,Ht,I,R,Ve+.4,.008,Dt-.004,Dt+.004)}nt==null||nt(),se.push({x:qe,z:ft,kind:"cicada"})}}if(U){const ue=Se(2203),ge=Se(22033),Ne=Math.atan2(x.n[0],x.n[1]),ze=(Ve,qe,ft,nt=!1)=>{const _t=et(Ve.map(([ct,it],Je)=>{const[gt,Lt]=zt(Ue,x.p[0]+I*ct+x.n[0]*.094,x.p[1]+R*ct+x.n[1]*.094);return[gt,Lt,it,qe*.79**Je]})),Vt=Ve[0][0]>2.5;for(let ct=ft;ct<Ve.length;ct++)for(let it=0;it<4;it++){const Je=_t.getPoint((ct-1+(it+.85)/4)/(Ve.length-1)),gt=(it%2?-1:1)*m(ge,.041,.133),Lt=m(ge,.014,.06),Yt=Je.clone().add(new N(I*gt+x.n[0]*Lt,m(ge,-.17,.08),R*gt+x.n[1]*Lt));W(Je.x,Je.y,Je.z,Yt.x,Yt.y,Yt.z,.005,.0018,S);for(let Dt=0;Dt<Math.round(17*H);Dt++){const{x:At,y:Ht,z:Zt}=Je.clone().lerp(Yt,ue());nt&&Dt%5===0&&Qe(d,At,Ht,Zt,ue()*6,ue()*6,ue()*6,.051,$o(ue));const a0=Dt%3?2.68:.42;Qe(l,At,Ht,Zt,a0+m(ue,-.24,.24),Ne+m(ue,-.42,.42),m(ue,-1.18,1.18),m(ue,.094,Vt?.188:.158),Pt(ue,1).multiplyScalar(m(ue,.21,Vt?.57:.76)))}}};ze([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),ze([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),ze([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),ze([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),ze([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),ze([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),ze([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),ze([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),ze([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),ze([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),ze([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),ze([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(V==null||V(),D)for(const ue of[1,-1]){const ge=ue<0,Ne=ge?"np-bougainvillea-1":"np-bougainvillea-2",ze=yo.climbers.find(Je=>Je.id===Ne),[Ve,qe]=ze.at,ft=Se(gs(Ne)),nt=Se(gs(Ne+"-leaves")),_t=(Je,gt,Lt)=>new N(Ve+I*ue*Je+x.n[0]*Lt,gt,qe+R*ue*Je+x.n[1]*Lt),Vt=(Je,gt,Lt)=>W(Je.x,Je.y,Je.z,gt.x,gt.y,gt.z,Lt,.78*Lt);let ct=_t(0,uo-.04,.108);const it=22;for(let Je=0;Je<it;Je++){const gt=.58+(ze.height-.72)*Je/(it-1);if(gt<uo+.32)continue;const Lt=gt>2.67&&gt<3.98,Yt=Lt?(ge?.024:-.114)+.018*Math.sin(Je*1.44):.095+.05*Math.sin(Je*.81),Dt=_t(Yt,gt,.12+.02*Math.cos(Je));if(Vt(ct,Dt,.038-.025*Je/it),ct=Dt,Lt){ut.push({joint:Dt,side:ue,node:_t});continue}const At=gt>3.98,Ht=At?ge?.98:.85:.52,Zt=_t(m(ft,.08,Ht*.67),gt+.05,At?.35:.28);Vt(Dt,Zt,.011);const a0=gt>(ge?3.9:3.1)||gt>1.7&&ft()<.19;for(let Tt=0;Tt<(At?28:14);Tt++){const Nt=_t(m(ft,.03,Ht),gt+m(ft,-.17,At?.23:.14),At?m(ft,.46,.82):m(ft,.32,.67));Vt(Zt,Nt,.004);for(let e0=0;e0<Math.ceil(10*H);e0++){const qt=Zt.clone().lerp(Nt,nt());if(Qe(l,qt.x,qt.y,qt.z,nt()*6,nt()*6,nt()*6,m(nt,.075,.124),Pt(nt,1)),a0&&e0%2===0){const St=Zt.clone().lerp(Nt,m(nt,.72,1));Qe(d,St.x,St.y,St.z,nt()*6,nt()*6,nt()*6,m(nt,.044,.061),$o(nt))}}}}}}const Ke=(x,y,_,q,I,R=!1)=>{const E=x===-168.46&&y===11.7&&!Pa(x,y);if(!E&&a(x,y,.3))return;const G=Se(Math.round(x*1009+y*1709)),j=Se(Math.round(y*1777+x*379)),D=new N(x+m(G,-.14,.14),_*.49,y+m(G,-.14,.14));R&&(D.y=2.69);const V=x===-193.2&&y===20.6?uo-.04:R||E?-.02:0;W(x,V,y,D.x,D.y,D.z,.16,.11);const J=I?6:5;for(let X=0;X<=J;X++){const U=X*2*Math.PI/J+m(G,-.25,.25),O=X===J?0:q*m(G,.36,.52),L=new N(x+Math.cos(U)*O,_*(X===J?.87:m(G,.65,.78)),y+Math.sin(U)*O);if(R&&X<J){const[,B]=zt(Et,L.x,L.z),Y=Wt.smoothstep(B,-2.12,-1.34);L.y+=Y*(.285+.033*Math.sin(3.7*U)),L.x-=.11*Y*Et.cx,L.z-=.11*Y*Et.cz}W(D.x,D.y,D.z,L.x,L.y,L.z,.084,.043);for(let B=0;B<6;B++){const Y=U+B*2.4,K=q*m(G,.11,.27),ne=L.clone().add(new N(K*Math.cos(Y),q*m(G,-.025,.21),K*Math.sin(Y)));W(L.x,L.y,L.z,ne.x,ne.y,ne.z,.034,.012);const re=q*m(G,.14,.21),fe=R&&X<J?.68+.055*Math.sin(Y*3.7):.82;de(ne.x,ne.y,ne.z,re*fe,.84);for(let Q=0;Q<18;Q++){const te=Q*2.4+Y,ie=(Q+.5)/9-1,ue=Math.sqrt(1-ie*ie),ge=new N(Math.cos(te)*ue,ie*.84,Math.sin(te)*ue).multiplyScalar(re);R&&X<J&&(ge.multiplyScalar(.93+.1*Math.cos(7*te)),ge.y+=re*.09);const Ne=ne.clone().addScaledVector(ge,.53),ze=ne.clone().add(ge);W(ne.x,ne.y,ne.z,ze.x,ze.y,ze.z,.011,.004);for(let Ve=0;Ve<Math.ceil(6+6*H);Ve++){const qe=ze.clone().lerp(Ne,j()*.42);Qe(l,qe.x,qe.y,qe.z,m(j,.55,2.25),Math.PI/2-te+m(j,-1.35,1.35),m(j,-.75,.75),m(j,.1,.18),Pt(j,B%3===0?2:0))}}}}return F.push({x,z:y,r:.3}),se.push({x,z:y,kind:"cicada"}),D},rt=(x,y,_)=>{const q=x+m(n,-.4,.4),I=y+m(n,-.4,.4);W(x,0,y,q,_,I,.26,.2,T),W(q,_-.6,I,q,_+.15,I,.3,.34,T);const R=26;for(let E=0;E<R;E++){const G=E%3===0,j=G?m(n,.35,.75):m(n,-.45,.1),D=E*2.399+n()*.25;Qe(u,q,_+(G?.12:0),I,j,D,m(n,-.15,.15),(G?.75:1)*m(n,.9,1.15),Pt(n,2))}F.push({x,z:y,r:.35})},xe=(x,y,_)=>{W(x,0,y,x,_*.3,y,.12,.1);const q=new Eo(.06,.5,_-.7,10,6),I=q.getAttribute("position");for(let E=0;E<I.count;E++){const G=I.getY(E)/(_-.7)+.5,j=Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*.5+.04,D=Math.atan2(I.getZ(E),I.getX(E)),V=j*(.9+.15*Math.sin(D*5+G*9));I.setXYZ(E,Math.cos(D)*V,I.getY(E),Math.sin(D)*V)}q.computeVertexNormals(),q.translate(x,.7+(_-.7)/2,y),g.push(q);const R=Math.round(1700*H);for(let E=0;E<R;E++){const G=n(),j=.6+G*(_-.6),D=.55*Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,V=n()*Math.PI*2;Qe(p,x+Math.cos(V)*D,j,y+Math.sin(V)*D,m(n,-1.2,0),V+Math.PI/2,m(n,-.5,.5),m(n,.13,.18),Pt(n,1))}},[je,Ze]=oe(Ue,-2.93,-.24);if(!a(je,Ze,.3)){const x=Se(22031),y=D=>{const V=et(D),J=S[S.length-1],{radialSegments:X,tubularSegments:U}=J.parameters,O=J.getAttribute("position"),L=O.count-X-1,B=new zo,Y=[];for(let K=1;K<X-1;K++)Y.push(0,K+1,K);return B.setFromPoints(Array.from({length:X},(K,ne)=>new N().fromBufferAttribute(O,L+ne))),B.setIndex(Y),B.computeVertexNormals(),S.push(B),{limb:V,steps:U,tube:J}},{tube:_}=y([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),q=_.getAttribute("position"),I=_.getAttribute("normal"),R=_.getAttribute("uv");for(let D=0;D<q.count;D++){const V=q.getY(D),J=I.getX(D),X=I.getZ(D),U=J*Ue.cx+X*Ue.cz,O=J*Ue.ax+X*Ue.az;if(R.setXY(D,-2+.112*O,.112*U),V<=.01||V>=1.95)continue;const L=(K,ne)=>1-Wt.smoothstep(Math.abs(V-K),0,ne),B=.025*L(.68,.66)-.017*L(1.42,.49),Y=.021*L(.11,.21)+.009*L(.79,.17)+(.009+.021*Math.max(0,O+.35*U))*L(1.26,.24)+.012*L(1.8,.15);q.setXYZ(D,q.getX(D)+J*Y+Ue.cx*B,V,q.getZ(D)+X*Y+Ue.cz*B)}y([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),y([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),y([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),y([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const E=Se(22034),G=new N,j=(D,V,J)=>{const{limb:X,steps:U}=y([D,V,J]),O=[];for(let B=0;B<11;B++){const Y=X.getPointAt(1-Math.floor((10-B)/2)/U),K=B*2.4+x(),ne=m(x,.083,.235),re=Y.clone().add(new N(ne*Math.sin(K),m(x,-.08,.2),ne*Math.cos(K)));W(Y.x,Y.y,Y.z,re.x,re.y,re.z,.009,.003,S),O.push([Y,re])}const L=Math.round(162*H)+Math.round(59*H);for(let B=0;B<L;B++){const[Y,K]=O[B%O.length];G.lerpVectors(Y,K,m(E,.56,1));const ne=Math.atan2(K.x-Y.x,K.z-Y.z)+2.4*Math.floor(B/O.length),re=Wt.smoothstep(G.y,2.58,3.32),fe=Pt(E,1).multiplyScalar(m(E,.24,.55)+.19*re);fe.r*=1.1,fe.b*=1.94,Qe(l,G.x,G.y,G.z,m(E,.9,2.67),ne,m(E,-.72,.72),m(E,.13,.222),fe)}};j([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),j([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),j([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),j([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),j([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),j([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),j([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),j([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),j([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),j([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Ke(-149.3,37,4.6,2.6,!0),Ke(-147.2,42.8,4.2,2.4,!0),Ke(-168.46,11.7,6,3.4,!1),Ke(-163,15.9,5.2,3,!1);{const _=25*Math.PI/180,q=(E,G,j)=>new N(-175.35+E*Math.cos(_)+j*Math.sin(_),kn+G,7-E*Math.sin(_)+j*Math.cos(_)),I=(E,G=!1)=>{const j=E.map(([fe,Q,te])=>q(fe,Q,te)),D=j.length-1,V=24,J=[],X=[],U=new N,O=new N(0,1,0),L=(fe,Q,te,ie,ue=!1)=>{const ge=new N(1,0,0).cross(Q).normalize(),Ne=Q.clone().cross(ge),ze=J.length;for(let Ve=0;Ve<V;Ve++){const qe=2*Math.PI*Ve/V,ft=qe+.24*ie+.09*Math.sin(3*ie);U.copy(Ne).multiplyScalar(Math.cos(qe)).addScaledVector(ge,Math.sin(qe));const nt=Math.pow(.5+.5*Math.cos(7*ft+Math.sin(3*qe)),4),_t=Math.hypot(2.65*Math.sin(.5*(qe-1.25-.42*Math.sin(ie))),4.3*(ie-D*.62)),Vt=.16*(1-Wt.smoothstep(_t,.05,.59)),ct=.037*Math.sin(3*ft)+.023*Math.sin(5*ft+.8),it=ue?te:te*(.935+ct-.128*nt-Vt);if(J.push(fe.clone().addScaledVector(U,it)),!ze)continue;const Je=ze+Ve,gt=ze+(Ve+1)%V;X.push(Je-V,Je,gt,Je-V,gt,gt-V)}};for(let fe=0;fe<=D*6;fe++){const Q=fe/6,te=Math.min(D-1,Math.floor(Q)),ie=j[te].clone().lerp(j[te+1],Q-te),ue=j[te+1].clone().sub(j[te]).normalize();fe===D*6?ue.copy(O):te>0&&fe%6===0&&ue.add(j[te].clone().sub(j[te-1]).normalize()).normalize();const ge=Wt.lerp(E[te][3],E[te+1][3],Q-te);L(ie,ue,ge,Q)}const B=j[D],Y=E[D][3],K=(fe,Q)=>L(B.clone().addScaledVector(O,fe*Y),O,Q*Y,D+fe,!0);G?(K(.45,.835),K(.86,.49)):(K(.38,.9),K(.7,.71),K(.77,.59),K(.69,.49));const ne=new zo().setFromPoints(J);ne.setIndex(X),ne.computeVertexNormals(),P.push(ne);const re=(fe,Q)=>{const te=new zo().setFromPoints(fe),ie=[];for(let ue=1;ue<V-1;ue++)ie.push(0,Q?ue:ue+1,Q?ue+1:ue);return te.setIndex(ie),te.computeVertexNormals(),te};P.push(re(J.slice(0,V),!0)),(G?P:ee).push(re(J.slice(-V),!1))};I([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),I([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),I([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),I([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),I([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const R=Se(122205);for(const[E,G,j,D]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const V=q(E,G,j);for(let J=0;J<16;J++){const X=J*2.4;Qe(l,V.x+D*.68*Math.cos(X),V.y+D*.68,V.z+D*.68*Math.sin(X),m(R,.2,1.4),X,0,m(R,.07,.14),Pt(R,2))}}F.push({x:-175.35,z:7,r:.3}),se.push({x:-175.35,z:7,kind:"cicada"})}const bt=Ke(-158.37,62.56,4,2.2,!0,!0);Ke(-139,47,5,3,!1),Ke(-166.5,79.7,4.2,2.4,!0);const wt=Qt();rt(-188.4,75.6,9),wt();for(const[x,y,_]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])rt(x,y,_);const kt=Qt();rt(-190,12,10),xe(-187.5,22,9),xe(-187,18,8.5),kt(),Ke(-193.2,20.6,5.7,3.6,!1);for(const[x,y,_]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])xe(x,y,_);const mt=(x,y,_)=>{for(let I=0;I<34;I++){const R=I/34,E=.15+R*1.15,G=new lt(m(n,.1,.14),m(n,.2,.25),m(n,.15,.19));Qe(h,x,.04,y,-E,I*2.399+n()*.2,0,_*(1.05-R*.45)*m(n,.9,1.1),G)}F.push({x,z:y,r:.35*_+.2})},Ft=(x,y,_=1)=>{for(let q=0;q<12;q++){const I=n()*6.3,R=m(n,.1,.6);W(x,0,y,x+Math.sin(I)*Math.sin(R)*.5*_,Math.cos(R)*.5*_,y+Math.cos(I)*Math.sin(R)*.5*_,.012*_,.01*_),Qe(h,x+Math.sin(I)*Math.sin(R)*.5*_,Math.cos(R)*.5*_,y+Math.cos(I)*Math.sin(R)*.5*_,-R-.2,I,m(n,-.3,.3),m(n,.5,.75)*_,Pt(n,0))}for(let q=0;q<4;q++){const I=x+m(n,-.25,.25),R=m(n,.85,1.1)*_,E=y+m(n,-.25,.25);W(x,0,y,I,R,E,.009*_,.005*_),Qe(c,I,R,E,0,n()*6,1.4,.06,new lt(.8,.28,.03))}F.push({x,z:y,r:.4})},Bt=Qt();rt(-169.9,11.6,5.4),Bt(),rt(-169.7,28.4,4.3),Ft(-178.87,26.5,2.4),Ft(-178.15,26.19,2.1),Ft(-172.2,28.4),mt(-178,28.1,.75);const Kt=Qt();mt(-183.1,12.5,.9),Kt(),mt(-169.4,12.2,.7);const yt=(x,y,_,q,I,R,E=0,G=0)=>{const j=Math.hypot(_-x,q-y),D=(_-x)/j,V=(q-y)/j,J=new go(j-E,I-.08,R-.1);if(G>0){const U=J.getAttribute("position");for(let O=0;O<U.count;O++)U.getX(O)<0&&U.setX(O,U.getX(O)+G)}J.rotateY(-Math.atan2(V,D)),J.translate((x+_-E*D)/2,(I-.08)/2,(y+q-E*V)/2),g.push(J);const X=Math.round(j*R*260*H);for(let U=0;U<X;U++){const O=m(n,0,j-E),L=n();let B=m(n,-.5,.5)*R,Y=m(n,.05,I);L<.4?Y=I+m(n,-.04,.02):B=(L<.7?-.5:.5)*R+m(n,-.03,.03);const K=O<G?ho([p.mats,p.cols]):void 0;Qe(p,x+D*O-V*B,Y,y+V*O+D*B,m(n,-1.5,1.5),n()*6.3,m(n,-1,1),.07*m(n,.8,1.2),Pt(n,1)),K==null||K()}for(let U=.3;U<j-E;U+=.6)F.push({x:x+D*U,z:y+V*U,r:R*.5+.05})};for(const[x,y,_]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const q=x<=.2?Qt(!0):void 0,I=x===3.1?4.75-x:0;yt(...oe(Et,x,1.23),...oe(Et,y,1.23),_,.59,0,I);for(let R=x+.28;R<y;R+=.47){const[E,G]=oe(Et,R,1.11),j=R<x+I?Qt(!0):void 0;ce(E,_-.1,G,.24,95,0,l,.072,{col:()=>new lt(.36,.45,.84),frac:.24,sc:c,size:.043}),j==null||j()}q==null||q()}{const x=Se(22862540),y=new go(2,2,2,27,9,6).toNonIndexed(),_=y.getAttribute("position");for(let re=0;re<_.count;re++){const fe=_.getX(re),Q=_.getY(re),te=_.getZ(re),ie=Wt.smoothstep(Q,.35,1),ue=1-Wt.smoothstep(fe,-1,-.74),ge=1.63+1.49*fe+ue*(.093*te*te+.06*ie),Ne=Wt.smoothstep(ge,2.02,3.1),ze=1.29-.15*ue+.044*Math.sin(ge*5+te)+.024*Math.cos(13*ge-te)-.047*te*te,Ve=Wt.lerp(ze,1.46,Ne),qe=Q===-1?-.01:.24+(Ve-.24)*(.5+.5*Q),ft=Wt.clamp(.235+.2*ge,.425,.835),nt=1-Wt.smoothstep(qe-ft,.03,.35),_t=1.284+te*(.235-.042*ie-.046*ue)+.013*Math.sin(9*ge+Q),Vt=Wt.lerp(_t,1.23+.245*te,Ne),ct=Wt.lerp(Vt,.984+.009*Math.sin(13*ge),nt*Math.max(0,-te)),[it,Je]=oe(Et,ge,ct);_.setXYZ(re,it,qe,Je)}y.computeVertexNormals(),g.push(y);const q=new N,I=new N,R=new N,E=new N,G=new N,j=new N,D=new N,V=new O0,J=new N,X=new N,U=Se(25402286),O=Se(22862541),L=new No(q,I,R);for(let re=0;re<_.count;re+=3){q.fromBufferAttribute(_,re),I.fromBufferAttribute(_,re+1),R.fromBufferAttribute(_,re+2),L.getNormal(E);const fe=-E.x*Et.cx-E.z*Et.cz,Q=-E.x*Et.ax-E.z*Et.az,te=Math.max(.08,fe,Q*1.52,E.y*.55),ie=Math.floor(685*Math.sqrt(H)*L.getArea()*te+x());for(let ue=0;ue<ie;ue++){D.lerpVectors(q,I,x()).lerp(R,1-Math.sqrt(x()));const[ge,Ne]=zt(Et,D.x,D.z);if(D.y<Math.min(.87,Math.max(.45,.26+.2*ge)))continue;j.set(0,1,0),Math.abs(E.y)>.94&&j.set(1,0,0),j.cross(E).normalize().applyAxisAngle(E,U()*Math.PI);const ze=Wt.smoothstep(D.y,.58,1.37),Ve=Wt.smoothstep(ge,2.16,3.1),qe=Wt.smoothstep(ge,.31,2.95)*(.36+.64*ze),ft=Pt(U,U()<.26+.55*qe?2:1).multiplyScalar((m(U,.86,1.51)+.28*ze)*(1+.19*qe));ft.r*=1+.28*ze+.21*qe,ft.b*=1-.14*ze-.17*qe;for(const nt of[-1,1]){G.copy(j).multiplyScalar(nt).addScaledVector(E,m(U,.27,.83)),G.y+=m(U,-.21,.16)+.25*ze,G.normalize(),J.crossVectors(G,E).normalize().applyAxisAngle(G,m(U,-.62,.62)),V.makeBasis(J,G,X.crossVectors(J,G));const _t=.89*(Ne-.921);V.scale(X.setScalar(Math.min(_t,m(U,.049-.01*Ve,.09-.025*Ve)))).setPosition(D),p.add(V,ft.clone().multiplyScalar(m(U,.79,1.18)))}if(D.y>1.01&&Ne<1.26&&O()<.031){const nt=new lt(.35,.48,.91).multiplyScalar(m(O,.81,1.13));for(let _t=0;_t<4;_t++)Qe(c,D.x,D.y,D.z,O()*6,_t*2.4,O()*6,m(O,.024,.043),nt)}}}const B=new go(2,2,2,20,9,5).toNonIndexed(),Y=B.getAttribute("position");for(let re=0;re<Y.count;re++){const fe=Y.getX(re),Q=Y.getY(re),te=Y.getZ(re),ie=4.033+.941*fe,ue=Wt.smoothstep(ie,3.1,3.44),ge=Wt.smoothstep(ie,3.77,4.38),Ne=ge*Math.sin(Math.PI*Wt.clamp((ie-3.77)/1.31,0,1)),ze=te*te*Wt.smoothstep(Q,.48,1),qe=.588+(1.46+ue*(.029+.019*Math.sin(ie*9+te)-.043*ze)+Ne*(.21-.109*ze+.016*Math.cos(21*ie))-.588)*(.5+.5*Q),ft=Wt.smoothstep(qe,.845,1.22),_t=1.23+(.245+ue*(.009*Math.sin(ie*11+Q)-.046*ze)+Ne*(.02-.08*Q*Q))*te+ue*(.042-.018*ge)*(1-ft),[Vt,ct]=oe(Et,ie,_t);Y.setXYZ(re,Vt,qe,ct)}B.computeVertexNormals(),g.push(B);const K=Se(22862544),ne=Se(22862555);for(let re=0;re<Y.count;re+=3){L.setFromAttributeAndIndices(Y,re,re+1,re+2),L.getNormal(E);const fe=-E.x*Et.cx-E.z*Et.cz,Q=Math.max(0,fe,E.y*.36),te=Math.floor(1990*Math.sqrt(H)*L.getArea()*Q+K());for(let ie=0;ie<te;ie++){D.lerpVectors(q,I,K()).lerp(R,1-Math.sqrt(K()));const[ue,ge]=zt(Et,D.x,D.z);if(D.y<.865)continue;const Ne=Wt.smoothstep(ue,3.82,4.49),ze=m(K,.042,.067)+Ne*m(K,.009,.032),Ve=Math.min(ze,.88*(5.02-ue),.88*(ge-.922));if(Ve<.029)continue;j.set(0,1,0),Math.abs(E.y)>.94&&j.set(1,0,0),j.cross(E).normalize().applyAxisAngle(E,K()*6.28),G.copy(j).addScaledVector(E,m(K,.36,1.12)),G.y+=m(K,-.17,.56),G.normalize(),J.crossVectors(G,E).normalize().applyAxisAngle(G,m(K,-.58,.58)),V.makeBasis(J,G,X.crossVectors(J,G)),V.scale(X.setScalar(Ve)).setPosition(D);const qe=Wt.smoothstep(D.y,.86,1.45),ft=Wt.smoothstep(ue+.055*Math.sin(18*D.y),4.13,4.97),nt=Pt(K,K()<.81-.19*Ne?2:0);nt.r*=1.31+.19*qe-.09*Ne,nt.b*=.78-.09*qe+.12*Ne,nt.multiplyScalar((m(K,.94,1.82)+qe*.42)*(.8+.2*qe)*(1-.35*ft)),p.add(V,nt),fe>.55&&ne()<Ne*(.13+.32*ft)*qe&&(G.applyAxisAngle(E,m(ne,1.45,3.17)),J.crossVectors(G,E).normalize(),V.makeBasis(J,G,X.crossVectors(J,G)),V.scale(X.setScalar(Ve*m(ne,.72,.98))).setPosition(D),p.add(V,nt.multiplyScalar(m(ne,1.15,1.45))))}}}const c0=Se(31702363),y0=[];for(const x of[-1,1]){const y=oe(Jt,-.3,x*1.6),_=oe(Jt,-3.7,x*1.6),q=x>0,I=p.mats.length;yt(...y,..._,q?1.1:.74,.68),(H1=g.pop())==null||H1.dispose();const R=new go(2,2,2,32,7,8).toNonIndexed(),E=R.getAttribute("position");for(let O=0;O<E.count;O++){const L=E.getX(O),B=E.getY(O),Y=E.getZ(O),K=.5+.5*B,ne=Wt.smoothstep(L,.76,1),fe=(q?.159+.056*Wt.smoothstep(K,.03,.21):.182+.021*Math.cos(14*L)-.082*B*B)*(1-.19*K**7),Q=(q?.375-.156*Wt.smoothstep(K,.07,.27):.36)*(1-L)/2+1.8*(1+L)+ne*fe*Math.sqrt(Math.max(0,1-Y*Y)),te=q?1.63-.087*Q-.061*Y*Y+.042*Math.sin(5*Q+Y)-.09*ne:.135+.4*Math.exp(-((Q-.68)**2)/.32)+.053*Math.sin(8*Q)+.026*Math.cos(17*Q+Y),ie=Wt.lerp(q?.448:-.009,te,K),[ue,ge]=oe(Jt,-Q,1.6*x-Y*fe+.008*Math.sin(11*Q+B));E.setXYZ(O,ue,ie,ge)}R.computeVertexNormals(),g.push(R);const G=new No,j=new N,D=new N,V=new N,J=new N,X=new N(0,1,0);let U=I;for(let O=0;O<E.count;O+=3){if(G.a.fromBufferAttribute(E,O),G.b.fromBufferAttribute(E,O+1),G.c.fromBufferAttribute(E,O+2),G.getNormal(j),j.y<-.6)continue;const L=-x*(j.x*Jt.cx+j.z*Jt.cz),B=Math.max(.35,L,j.y*.81),Y=Math.floor(575*Math.sqrt(H)*B*G.getArea()+c0());for(let K=0;K<Y;K++){if(D.lerpVectors(G.a,G.b,c0()).lerp(G.c,1-Math.sqrt(c0())),D.y<(q?.568:.039))continue;const[ne,re]=zt(Jt,D.x,D.z);if(ne>-.32)continue;J.copy(Math.abs(j.y)>.95?new N(1,0,0):X).cross(j).normalize().applyAxisAngle(j,c0()*Math.PI*2),V.copy(J).addScaledVector(j,m(c0,.44,1.41)),V.y+=m(c0,-.48,.21),V.normalize(),J.crossVectors(V,j).normalize().applyAxisAngle(V,m(c0,-.58,.58));const fe=Math.min(3.6,Math.max(.6,Math.round(-ne/.6)*.6)),Q=ne>-.87?.12:.389-Math.hypot(ne+fe,re-1.6*x),te=Math.min(m(c0,.053,.091),Q/1.1,(D.y-(q?.508:0))/1.1),ie=new O0().makeBasis(J,V,J.clone().cross(V)).scale(new N(te,te,te)).setPosition(D),ue=Pt(c0,c0()<.36?2:1).multiplyScalar(m(c0,.68,1.49));ue.r*=1.21,U<p.mats.length?(p.mats[U]=ie,p.cols[U++]=ue):y0.push([ie,ue])}}}yt(s0.x0+.6,s0.z1-.55,s0.x1-2.2,s0.z1-.55,.85,.7);const D0=Qt();yt(s0.x0+.5,s0.z0+.8,s0.x0+.5,s0.z1-2.6,.95,.7),D0();const v0=Qt();yt(s0.x0+1.2,s0.z0+.5,s0.x1-3,s0.z0+.5,.8,.6),v0();const Ot=(x,y,_)=>{const{point:q,rise:I,dx:R,dz:E}=us[x],{inset:G,depth:j=.7,height:D=.9}=ua,V=_-y,J=2.31*x,X=ne=>{const re=ne+J;return D+.047*Math.sin(4.1*re)+.039*Math.sin(7.6*re+J)+.024*Math.sin(15.1*re)+(x>=4?.047:0)},U=(ne,re)=>j*.41+Math.sin(Math.PI*re)*(.072+.044*Math.sin(5.1*ne+J)+.021*Math.cos(12*ne+3*re))-.072*re**6,O=new go(V,1,1,Math.ceil(V/.14),5,4),L=O.getAttribute("position");for(let ne=0;ne<L.count;ne++){const re=L.getX(ne)+V/2+y,fe=L.getY(ne)+.5,Q=L.getZ(ne)*2,te=Q>0?U(re,fe):j*.41-.039*fe**5;L.setY(ne,fe*(X(re)-.044-.072*Q**4)),L.setZ(ne,Q*te)}O.computeVertexNormals(),O.rotateY(-Math.atan2(E,R));const[B,Y]=q((y+_)/2,G);g.push(O.translate(B,I,Y));const K=Se(2206e3+x);for(let ne=0;ne<V*650*H;ne++){const re=m(K,y,_),fe=K(),Q=fe<.32,te=Q?1:m(K,.14,.98),ie=Q?m(K,-1,1):fe<.86?1:-1,ue=ie*(ie>0?U(re,te):j*.41-.039*te**5),[ge,Ne]=q(re,G-ue-m(K,-.012,.049)),ze=te*(X(re)-.072*ie**4)+m(K,-.032,.021),Ve=.5+.3*Math.sin(3.8*re+J)+.2*Math.sin(10.9*re+J),qe=Pt(K,K()<.13+.52*Ve?2:1);qe.r*=1.23+.32*Ve,qe.g*=.68+.21*Ve,qe.multiplyScalar((.54+.68*te)*(.68+.69*Ve)),Qe(p,ge,I+ze,Ne,K()*6,ne*2.4,K()*6,m(K,.064,.11),qe)}};for(const[x,y]of[[p2,di],[ua,us]]){const _=y===us,q=Se(_?22062204:22052204),{inset:I,depth:R=.7,height:E=.9}=x;for(const G of x.edges){const{solid:j,len:D,dx:V,dz:J,rise:X,point:U}=y[G];for(const[O,L]of j){const B=O+(_&&G===4?.48:O>0?.12:G===0?.15:-.08),Y=L-(_?G===2?.48:G===8?.84:-.08:L<D||G===1?.12:G===6?.15:-.08);if(_){Ot(G,B,Y);continue}const[K,ne]=U((B+Y)/2,I),re=new go(Y-B,E-.075,R-.12);re.rotateY(-Math.atan2(J,V)),g.push(re.translate(K,X+(E-.075)/2,ne));for(let fe=0;fe<(Y-B)*650*H;fe++){const Q=m(q,B,Y),te=q(),ie=E+.025*Math.sin(Q*6)+.013*Math.sin(Q*11),ue=te<.38?ie+m(q,-.036,.02):m(q,.09,ie),ge=te<.38?m(q,-.5,.5):te<.82?-.46:.46,[Ne,ze]=U(Q,I+R*ge+m(q,-.025,.025)),Ve=Pt(q,q()<.22?2:1).multiplyScalar(.64+.52*ue);Qe(p,Ne,X+ue,ze,q()*6,fe*2.4,q()*6,m(q,.052,.092),Ve)}}}}{const x=(D,V,J)=>{const[X,U]=oe(Jt,D,V);return new N(X,J,U)},y=(D,V,J)=>{const X=new Ws(D),U=6*(D.length-1),O=[],L=[],B=[],Y=(V[0]+V[V.length-1])*.5;for(let fe=0;fe<=U;fe++){const Q=X.getPoint(fe/U),te=Math.min(D.length-2,Math.floor(fe/6)),ie=Wt.lerp(V[te],V[te+1],fe/6-te);for(let ue=0;ue<J;ue++){const ge=ue*2*Math.PI/J,Ne=.032*Math.sin(5*ge+fe*.113)+.022*Math.cos(9*ge-fe*.12),ze=ie*(1+Ne+.031*Math.sin(2.44*fe+2*ge));if(B.push(-2+Y*Math.cos(ge),Y*Math.sin(ge)),O.push(Q.x+ze*Math.cos(ge),Q.y+(fe===0||fe===U?0:.008*Math.sin(3*ge+fe)),Q.z+ze*Math.sin(ge)),fe===U)continue;const Ve=fe*J+ue,qe=fe*J+(ue+1)%J;L.push(Ve,Ve+J,qe,qe,Ve+J,qe+J)}}const K=U*J,ne=K+J;O.push(...D[0].toArray(),...D[D.length-1].toArray());for(let fe=0;fe<J;fe++){const Q=(fe+1)%J;L.push(ne,fe,Q,ne+1,K+Q,K+fe)}const re=new zo;re.setAttribute("position",new q0(O,3)),B.push(-2,0,-2,0),re.setAttribute("uv",new q0(B,2)),re.setIndex(L),re.computeVertexNormals(),P.push(re)},_=x(-6.022,1.554,2.236),q=x(-5.93,1.078,2.84),I=x(-5.75,.55,3.5),R=x(-5.88,.046,4.39),E=x(-5.49,1.26,3.946);y([x(-7.567,1.724,-.051),x(-7.28,1.66,.6),x(-6.78,1.619,1.25),x(-6.36,1.58,1.75),_,q,I],[.202,.177,.161,.146,.142,.123,.109],20),y([q,x(-5.993,.71,3.491),R],[.086,.072,.054],12),y([_,x(-5.711,1.624,2.903),x(-5.638,1.463,3.268),E],[.107,.092,.074,.056],12);const G=Se(31702974),j=(D,V,J)=>{const X=G()*6.28;for(let U=0;U<V;U++){const O=U/(V-1),L=-2.49+2.69*O+m(G,-.17,.17),B=X+2.4*U+m(G,-.146,.146),Y=J*m(G,.69,1)*(1-.35*(1-O)**4),K=Pt(G,2).multiplyScalar(m(G,.71,1.32)*(1-.57*O));K.r*=1.13+.89*O**6,K.b*=.78,Qe(A0,D.x,D.y,D.z,L,B,m(G,-.36,.36),Y,K)}};j(I,104,1.175),j(R,87,1.034),j(E,78,.96)}{const x=20*Math.PI/180,y=Math.cos(x),_=Math.sin(x),q=Math.round(9e3*H);for(let I=0;I<q;I++){const R=m(n,s0.x0+.9,s0.x1-.3),E=m(n,s0.z0+.9,s0.z1-1);if(Pa(R,E))continue;const G=new lt(m(n,.05,.1),m(n,.12,.2),m(n,.025,.045)),j=m(n,-.35,.35),D=n()*6.3,V=m(n,-.3,.3),J=m(n,.06,.11),X=R+169.65,U=E-18.1;if(Math.abs(y*X-_*U)<.59+.06&&Math.abs(_*X+y*U)<.42+.06)continue;const O=Wt.smoothstep(Math.hypot(R+169,E-20),1.6,3.4);Qe(v,R,0,E,j,D,V,J*(.36+.64*O),G)}}for(const x of Z1.trees.slice(1)){const[y,_]=x.point;W(y,0,_,y,x.trunk+.54,_,.065,.04),ce(y,x.trunk+x.crownHeight/2,_,x.crown/2,960,1,l,.076),F.push({x:y,z:_,r:.15})}for(const x of xs.cypresses)xe(x.at[0],x.at[1],x.height);for(const x of js.planters){const y=x.id===xs.lamp.bed?Qt(!0):void 0,_=(x.o[0]+x.o[1])/2;yt(...oe(eo,x.s[0],_),...oe(eo,x.s[1],_),x.planting.height,.34);for(let q=x.s[0]+.2;q<x.s[1];q+=.37){const[I,R]=oe(eo,q,_),E=x.id==="elena-south-east-bed-mouth"&&q<1.8,G=m(x0,1.14,1.38);ce(I,E?G-.075:G,R,E?.159:.245,126,0,l,.068,{col:()=>new lt(.85,.15,.025),frac:.12,sc:c,size:.044})}y==null||y()}{const x=Se(23302358),y=Se(23302367),_=new go(2,2,2,32,10,4).toNonIndexed(),q=_.getAttribute("position");for(let ie=0;ie<q.count;ie++){const ue=q.getX(ie),ge=q.getY(ie),Ne=q.getZ(ie),ze=1-Wt.smoothstep(ue,-1,-.72),Ve=Wt.smoothstep(ge,.38,1),qe=3.51+1.64*ue+ze*.07*Ne*Ne-.035*(1-ze)*Ve,nt=.097+(1.28-.94*ze+.042*Math.cos(6*qe+Ne)+.026*Math.sin(15*qe)-.042*Ne*Ne-.097)*(.5+.5*ge),_t=Wt.smoothstep(nt,.16,.39),Vt=.012*Math.sin(11*qe+5*ge),ct=-1.125+.072*Ne+_t*(.041-.014*Ve+Vt+Ne*(.047-.021*Ve-.021*ze)),[it,Je]=oe(eo,qe,ct);q.setXYZ(ie,it,nt,Je)}_.computeVertexNormals(),g.push(_);const I=new No,R=new N,E=new N;for(let ie=0;ie<q.count;ie+=3){I.setFromAttributeAndIndices(q,ie,ie+1,ie+2),I.getNormal(R);const ue=R.x*eo.cx+R.z*eo.cz,ge=Math.max(ue,Math.abs(R.x*eo.ax+R.z*eo.az),R.y,0),Ne=Math.floor(I.getArea()*ge*2130*Math.sqrt(H)+x());for(let ze=0;ze<Ne;ze++){E.lerpVectors(I.a,I.b,x()).lerp(I.c,1-Math.sqrt(x()));const[,Ve]=zt(eo,E.x,E.z),qe=Math.min(m(x,.052,.085),.87*(Ve+1.222),.87*(E.y-.153));if(qe<.036)continue;const ft=Pt(x,x()<.24?2:0).multiplyScalar(m(x,.86,1.53)+.32*E.y);if(Qe(p,E.x,E.y,E.z,m(x,.34,2.57),x()*6.28,x()*6.28,qe,ft),E.y>1.13&&ue>.2&&y()<.012)for(let nt=0;nt<4;nt++)Qe(c,E.x,E.y,E.z,y()*6,nt*2.4,y()*6,.036,new lt(.87,.081,.018))}}const G=Se(23302196),j=xs.lamp,D=h.geo.getAttribute("position");for(const[ie,ue,ge]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ne=0;Ne<46;Ne++){const[ze,Ve]=oe(eo,ie+m(G,-.036,.036),ue+m(G,-.018,.018)),qe=m(G,.54,1.18)*ge;Es.set(-m(G,.16,1.08),2.4*Ne,m(G,-.3,.3),"YXZ"),Us.compose(Hn.set(ze,.104,Ve),On.setFromEuler(Es),Os.setScalar(qe));let ft=!0;for(let nt=0;nt<D.count;nt++){E.fromBufferAttribute(D,nt).applyMatrix4(Us);const[_t,Vt]=zt(eo,E.x,E.z),ct=.094*qe*Math.abs(D.getY(nt));if(Vt-ct<-1.239||Vt+ct>-.856||Math.hypot(_t-j.s,Vt-j.o)<.096+ct||E.y-ct<.168&&(_t-ct<.982||Vt-ct<-1.218||Vt+ct>-1.032)){ft=!1;break}}ft&&h.add(Us,Pt(G,2).multiplyScalar(m(G,.71,1.85)))}const V=Se(2265067);for(let ie=0;ie<24;ie++){const[ue,ge]=oe(eo,1.143+m(V,-.012,.012),-1.541+m(V,-.012,.012)),Ne=m(V,.19,1.03);Qe(h,ue,-.001,ge,-Ne,.55+m(V,-.23,.305),m(V,-.09,.09),m(V,.073,.114)+.033*Ne,Pt(V,2).multiplyScalar(m(V,.82,1.68)))}const J=(ie,ue,ge)=>{const[Ne,ze]=oe(eo,ie,ue);return new N(Ne,ge,ze)},X=Se(22872330),U=new N,O=(ie,ue,ge,Ne)=>W(ie.x,ie.y,ie.z,ue.x,ue.y,ue.z,ge,Ne),L=[1.848,-1.073,1.288];let B=J(1.88,-1.146,.096);for(const[ie,ue,ge,Ne]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...L,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const ze=J(ie,ue,ge);O(B,ze,.015,.011),B=ze;for(let Ve=0;Ve<4;Ve++){const qe=ie-Ne*(1-.45*Ve),ft=Ve===0?-.963:m(X,-1.09,-.976),nt=J(qe,ft,ge+m(X,-.075,.156));O(ze,nt,.007,.003);for(let _t=0;_t<Math.round(48*H);_t++)U.lerpVectors(ze,nt,X()),Qe(l,U.x,U.y,U.z,X()*3,2.4*_t,X()*6,m(X,.038,.081),Pt(X).multiplyScalar(m(X,.92,1.64)));if(Ve===0&&(ge<.4||ge>1.2))for(let _t=0;_t<9;_t++)U.lerpVectors(ze,nt,m(X,.7,1)),Qe(c,U.x,U.y,U.z,2.4*_t,X()*6,X()*6,m(X,.023,.043),new lt(.92,m(X,.035,.14),.012))}}const Y=Se(22872358),K=(ie,ue,ge,Ne=1)=>{const ze=new N,Ve=new N,qe=new N,ft=new N,nt=new N,_t=new O0;let Vt=Y()*Math.PI;for(const[ct,it,Je]of ue){const gt=J(ct,it,Je);O(ie,gt,ge,.76*ge),ge*=.76,ze.subVectors(gt,ie).normalize();const Lt=.011/(H*ie.distanceTo(gt));for(let Yt=Lt*Y();Yt<1;Yt+=Lt*m(Y,.49,1.69)){U.lerpVectors(ie,gt,Yt),Vt+=m(Y,.88,2.18),Ve.set(0,1,0),Math.abs(ze.y)>.93&&Ve.set(1,0,0),Ve.cross(ze).normalize().applyAxisAngle(ze,Vt);const Dt=Ne*m(Y,.039,.067)*(.83+Math.min(.25,55*ge));for(const At of[-1,1]){qe.copy(Ve).multiplyScalar(At).applyAxisAngle(ze,m(Y,-.35,.35)),qe.addScaledVector(ze,m(Y,.16,.85)),qe.y+=m(Y,-.24,.42),qe.normalize(),ft.crossVectors(qe,ze).normalize().applyAxisAngle(qe,m(Y,-.89,.89)),_t.makeBasis(ft,qe,nt.crossVectors(ft,qe)),_t.scale(nt.setScalar(Dt*m(Y,.72,1.07))).setPosition(U);const Ht=Pt(Y,Y()<.3?2:0).multiplyScalar(m(Y,.79,1.53));l.add(_t,Ht)}}ie=gt}return ie},ne=K(J(...L),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),re=K(ne,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),fe=K(ne,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);K(re,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),K(re,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Q=K(J(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),te=K(Q,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);K(Q,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),K(Q,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),K(te,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),K(te,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),K(te,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),K(fe,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),K(fe,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const x of Ta){const[y,_,q,I]=x;for(let R=0;R<3800*H;R++){const E=n(),G=n(),j=L=>(1-G)*(y[L]+(_[L]-y[L])*E)+G*(I[L]+(q[L]-I[L])*E),D=j(0),V=j(1),J=m(n,-.38,.38),X=n()*6.28,U=m(n,.035,.076),O=Pt(n,2);Math.hypot(D+154.68,V-61.42)<.445||Qe(v,D,.098,V,J,X,0,U,O)}}{const x=Se(23422539);for(let y=0;y<3;y++){const _=y*2.4;for(let q=0;q<5;q++){const I=_+m(x,-.35,.39),R=.094+.016*q+m(x,-.007,.007),E=new Xo(1,0);E.scale(m(x,.013,.027),m(x,.007,.014),m(x,.021,.043)),E.rotateY(I+m(x,-.82,.82)),E.translate(I0+R*Math.sin(I),.095,F0+R*Math.cos(I)),b.push(E)}}for(let y=0;y<37;y++){const _=x()*Math.PI*2,q=m(x,.137,.257),I=I0+q*Math.sin(_),R=F0+q*Math.cos(_),E=x()<.39,G=Math.floor(m(x,3,8));for(let j=0;j<G;j++){const D=E?new lt(.29,.19,.058):Pt(x,2),V=m(x,.022,.047);Es.set(m(x,.43,1.26),_+j*2.4,m(x,-.21,.21),"YXZ"),Hn.set(I+m(x,-.009,.009),.097,R+m(x,-.009,.009)),Os.set(V*m(x,1.55,2.65),V,V),v.add(Us.compose(Hn,On.setFromEuler(Es),Os),D.multiplyScalar(m(x,.61,1.32)))}}}for(const x of[-1,1]){const[y,_]=oe(N0,-1.55,x*1.34);for(let R=0;R<24;R++)Qe(f,y,l0+.08,_,-m(x0,.14,.83),R*2.4,0,m(x0,.65,1.42),Pt(x0,0));const[q,I]=oe(N0,qo-1.65,x*.83);A.obox(q,I,1,0,.013,.013,2.82,3.46),ce(q,2.78,I,.36,325,1,l,.075);for(let R=0;R<6;R++){const E=R*2.39;for(let G=0;G<11;G++)Qe(l,q+Math.cos(E)*.22,2.73-G*.05,I+Math.sin(E)*.22,2.1,E+G,0,.135,Pt(x0,0))}}rt(-122.57,81.95,7.1),Ke(-138.07,82.45,4.3,2.2,!0),Ke(-142.07,86.45,5.7,3.4,!1),Ke(-139.07,98.45,5.5,2.6,!1);for(const[x,y]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Ft(x,y,2.6);yt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let x=0;x<32;x++){const y=x/32,_=-138.39+y*3.68,q=90.36+y*8.22;ce(_,m(x0,1.27,1.48),q,m(x0,.21,.32),90,1,l,.085,{col:()=>new lt(.71,.024,.04),frac:.085,sc:c,size:.057})}yt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let x=0;x<9;x++)ce(-134.95-x*.2,1.37,98.66+x*.12,.235,80,1,l,.08,{col:()=>new lt(.71,.024,.04),frac:.09,sc:c,size:.055});yt(-135.95,83.3,-125,82.1,1.15,.65),yt(-124.9,82.1,-118.3,83.5,1.14,.69),yt(-118.2,86.22,-117.1,93.57,1.04,.85),yt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[x,y]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Ft(x,y,2.38);Ke(-112.4,84.9,5.7,3.3,!1),rt(-111.8,89.3,8.7),xe(-115.2,86.8,5.4);const Gt=Se(23612202);for(const x of[-1,1]){const y=(E,G,j)=>{const[D,V]=oe(Ue,so.a0+E,x*G);return[D,tt+j,V]},_=y(.58,1.18,0),q=y(.26,1.09,1.19),I=y(.205,.99,2.28);W(..._,...q,.031,.019),W(...q,...I,.019,.013);const R=x>0?6:3;for(let E=0;E<R;E++){const G=.24+.77*E/(R-1),j=x>0&&(E===2||E===4||E===5),D=y(.095,G+.08,2.47+Gt()*.055),V=y(-.21,G,j?2.74+Gt()*.26:2.45+Gt()*.12);W(...I,...D,.01,.007),W(...D,...V,.007,.004);const J=y(-.25,G-.08,V[1]-tt-.16);W(...V,...J,.004,.002);for(const[X,U]of[[D,V],[V,J]])for(let O=0;O<29*H;O++){const L=Gt(),B=X[0]+L*(U[0]-X[0]),Y=X[1]+L*(U[1]-X[1]),K=X[2]+L*(U[2]-X[2]);Qe(l,B,Y,K,Gt()*3,O*2.4,Gt()*6,m(Gt,.064,.125),Pt(Gt,1).multiplyScalar(m(Gt,.78,1.68))),j&&O%4===0&&Qe(d,B,Y,K,Gt()*6,Gt()*6,Gt()*6,.078,$o(Gt))}}}const M0=Se(2361),_0=(x,y,_=.065)=>{const[q,I]=oe(Ue,so.a1-_,x);return[q,tt+y,I]},co=_0(-.74,.65),j0=_0(-.49,1.06);W(..._0(-1.09,0,.2),...co,.026,.018),W(...co,...j0,.018,.012);for(const x of[-.96,-.69,-.38,-.16,.31,.72,.94]){const y=_0(x*.78-.13,m(M0,1.43,1.89)),_=_0(x,m(M0,1.94,2.24),.1);W(...j0,...y,.008,.005),W(...y,..._,.005,.002);for(let q=0;q<42*H;q++){const I=M0(),R=y[0]+I*(_[0]-y[0]),E=y[1]+I*(_[1]-y[1]),G=y[2]+I*(_[2]-y[2]);Qe(l,R,E,G,M0()*3,q*2.4,M0()*6,m(M0,.055,.098),Pt(M0,1))}}const jo=(x,y,_,q,I,R,E)=>{const G=y<0||x<0,j=G?.138:.385,D=Se(E),V=new Xo(1,3),J=V.getAttribute("position"),X=B=>Math.sign(B)*Math.pow(Math.abs(B),G?.47:.86),U=j+I*.42;for(let B=0;B<J.count;B++){const Y=J.getX(B),K=J.getY(B),ne=J.getZ(B),re=Math.sin(8*Y+4*K+12*ne+E),fe=y+q*X(ne),[Q,te]=oe(ao,-x+_*X(Y)+.0101*fe,fe);J.setXYZ(B,Q,U+I*X(K)*(.58+.045*re),te)}V.computeVertexNormals(),g.push(V);const O=new N,L=new N;for(let B=0;B<R*H;B++){const Y=3*Math.floor(D()*J.count/3);if(O.fromBufferAttribute(J,Y).lerp(L.fromBufferAttribute(J,Y+1),D()),O.lerp(L.fromBufferAttribute(J,Y+2),1-Math.sqrt(D())),O.y<(G?.198:j+.004))continue;const K=Wt.smoothstep(O.y,U,j+I),ne=Pt(D,1).multiplyScalar(m(D,.65,1.28)+.46*K);G||ne.multiplyScalar(.68),ne.r*=1.18+.3*K,Qe(p,O.x,O.y,O.z,m(D,.25,1.82),B*2.4,D()*6.28,m(D,.036,G?.063:.074),ne)}};jo(1.128,-1.347,.162,.382,.235,2950,28001),jo(1.38,-1.128,.205,.161,.224,1820,28002);const Wo=ho([g,p.mats,p.cols]),oa=p.mats.length;jo(1.17,1.27,.16,.22,.13,400,29671),jo(1.46,1.55,.21,.18,.16,460,29672),jo(1.23,1.91,.19,.22,.19,510,29673);const Sn=p.mats.length-oa;Wo();{const x=Se(29672800),y=[],_=(I,R,E)=>{const[G,j]=oe(ao,-I,R);return new N(G,E,j)};for(const[I,R]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const E=_(I,R,.369);for(let G=0;G<12;G++){const j=x()*6.28,D=_(I+.109*Math.cos(j),R+.119*Math.sin(j),m(x,.457,.662));W(E.x,E.y,E.z,D.x,D.y,D.z,.004,.001),y.push([E,D])}}const q=new N;for(let I=0;I<Sn;I++){const[R,E]=y[I%y.length];q.lerpVectors(R,E,m(x,.46,1));const G=Pt(x,1).multiplyScalar(m(x,.32,.74));G.r*=1.36,Qe(p,q.x,q.y,q.z,m(x,.39,1.84),I*2.4,x()*6.28,m(x,.046,.091),G)}}for(const[x,[y,_,q,I]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())jo(-1.15,y,q,_,I,610,21970+x);const Yo=Se(2197),ns=Se(2799),fs=[],Jo=(x,y,_)=>{const[q,I]=oe(ao,x+.0101*y,y);return new N(q,_,I)},sa=(x,y,_)=>{W(x.x,x.y,x.z,y.x,y.y,y.z,_?.005:.009,.002,_?P:fs);const q=new N,I=Math.round((_?16:24)*H);for(let R=0;R<I;R++){q.lerpVectors(x,y,.09+.91*(R+1)/I);const E=_?m(ns,.22,1.44):m(ns,1.32,2.68),G=_?m(ns,.031,.068):m(ns,.075,.148),j=Pt(ns,1).multiplyScalar(m(ns,.54,1.26));_?j.multiply(new lt(1.74,1.11,1.44)):j.multiply(new lt(1.48,1.23,1.06)),Qe(_?p:l,q.x,q.y,q.z,E,2.4*R,ns()*6.28,G,j)}};for(let x=0;x<28;x++){const y=-1.53+x*.112,_=Jo(1.15,y,.115),q=Jo(m(Yo,1.1,1.19),y,m(Yo,.19,.28));W(_.x,_.y,_.z,q.x,q.y,q.z,.014,.009);for(let I=0;I<6;I++){const R=Jo(m(Yo,1.01,1.3),y+m(Yo,-.096,.096),m(Yo,.34,.43)+.027*Math.cos(x*.45));sa(q,R,!0)}}const en=x=>et(x.map(([y,_,q,I])=>{const R=Jo(y,_,q),[E,G]=zt(Ue,R.x,R.z);return[E,G,q,I]}),fs),Ai=[en([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),en([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];en([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),en([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),en([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),en([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Pn=Se(21972799);for(const[x,y]of Ai.entries()){const _=x===0?11:31;for(let q=0;q<_;q++){const I=y.getPointAt((x===0?.59:.38)+(x===0?.41:.62)*q/(_-1)),[R,E]=zt(ao,I.x,I.z),G=Jo(m(Yo,1.38,1.66),E+m(Yo,-.13,.13),I.y+m(Yo,-.33,.26));sa(I,G,!1);const j=I.clone().lerp(G,.64);sa(j,Jo(R-.0101*E-.12,E+m(Yo,-.16,.16),G.y+.14),!1);const D=2+Math.floor(4*Pn());for(let V=0;V<D;V++){const J=I.clone().lerp(G,m(Pn,.22,.98)),X=Jo(m(Pn,1.26,1.62),E+m(Pn,-.12,.12),J.y+m(Pn,-.23,.09));sa(J,X,!1)}}}{const x=Bn.walls.find(U=>U.id===xs.sign.wall),[y,_]=x.points,q=z0(y,[_[0]-y[0],_[1]-y[1]]),I=(U,O,L)=>{const[B,Y]=oe(q,U,-x.thickness/2-L);return new N(B,O,Y)},R=Se(23422286),E=Se(22862342),G=(U,O,L,B,Y)=>{W(U.x,U.y,U.z,O.x,O.y,O.z,L,B);const K=new N;for(let ne=0;ne<Math.round(Y*H);ne++){K.lerpVectors(U,O,R());const re=Pt(R,1).multiplyScalar(m(R,.85,1.72));Qe(l,K.x,K.y,K.z,m(R,.44,2.62),ne*2.4,m(R,-.8,.8),m(R,.041,.083),re)}},j=I(1.76,.064,.29),D=I(1.65,.52,.139),V=I(1.71,.93,.115),J=I(1.44,1.34,.136);G(j,D,.026,.019,8),G(D,V,.019,.014,16),G(V,J,.014,.009,25);const X=[[J,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[J,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[V,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[D,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[U,O]of X){let L=U;for(const[B,[Y,K]]of O.entries()){const ne=I(Y,K,m(R,.11,.195));G(L,ne,.009-.0014*B,.006-.001*B,B===0?19:10);const re=I(Y+.04,K+m(R,-.07,.054),m(R,.2,.26));G(ne,re,.003,.001,12);const fe=K>1?5:3;for(let Q=0;Q<fe;Q++){const te=L.clone().lerp(ne,(Q+.5)/fe),[ie]=zt(q,te.x,te.z),ue=I(ie+m(E,-.035,.075),Math.min(1.51,te.y+m(E,-.108,.072)),m(E,.206,.312));G(te,ue,.003,.001,29)}L=ne}}for(let U=0;U<52;U++){const O=I(m(R,1.42,1.95),.07,m(R,.255,.36)),L=I(m(R,1.16,2.17),m(R,.24,.56),m(R,.15,.56));G(O,L,.007,.002,23)}}{const x=Se(228719),y=Se(228759),_=new Xo(1,2),q=_.getAttribute("position"),I=U=>Math.sign(U)*Math.pow(Math.abs(U),.65);for(let U=0;U<q.count;U++){const O=I(q.getX(U)),L=I(q.getY(U)),B=I(q.getZ(U)),[Y,K]=oe(Z,-1.014+.29*O,-.952+.052*B),ne=.348-.045*O+.014*Math.sin(7*O+3*B);q.setXYZ(U,Y,.052+(.5+.5*L)*(ne-.052),K)}_.computeVertexNormals(),g.push(_);for(const[U,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let L=0;L<9;L++){const[B,Y]=oe(Z,U+m(x,-.021,.021),m(x,-.974,-.935)),K=L%3-1,[ne,re]=oe(Z,U+m(x,-.038,.043),-.948+K*.047+m(x,-.013,.013)),fe=O+m(x,-.032,.023)-.022*Math.abs(K);W(B,0,Y,ne,fe,re,.003,.001);for(let Q=0;Q<3;Q++)Qe(l,ne,fe,re,m(x,.46,1.37),L*1.84+Q*2.14,m(x,-.49,.49),m(x,.029,.048),Pt(x,2))}const R=new No,E=new N,G=new N,j=new N,D=new N,V=new N,J=new O0,X=Se(228764);for(let U=0;U<q.count;U+=3){R.setFromAttributeAndIndices(q,U,U+1,U+2).getNormal(G);const O=-G.x*Z.cx-G.z*Z.cz,L=G.x*Z.ax+G.z*Z.az,B=Math.max(.09,O,-L,.87*G.y),Y=Math.floor(5400*Math.sqrt(H)*R.getArea()*B+y());for(let K=0;K<Y;K++){E.lerpVectors(R.a,R.b,y()).lerp(R.c,1-Math.sqrt(y()));const ne=E.y<.177;if(ne&&(E.y<.074||O<.15))continue;const re=ne?X:y;j.set(0,1,0),Math.abs(G.y)>.95&&j.set(1,0,0),j.cross(G).normalize().applyAxisAngle(G,re()*6.28).addScaledVector(G,m(re,.29,.96)).normalize(),D.crossVectors(j,G).normalize().applyAxisAngle(j,m(re,-.64,.64)),J.makeBasis(D,j,V.crossVectors(D,j));const[fe,Q]=zt(Z,E.x,E.z),te=Math.min(m(re,.037,.059),.88*(fe+1.356),.88*(-.818-Q)),ie=Pt(re,2).multiplyScalar(m(re,.65,1.31)+.48*Wt.smoothstep(E.y,.21,.39));ie.r*=1.23,ie.b*=.63,l.add(J.scale(V.setScalar(te)).setPosition(E),ie)}}}{const x=Se(23582367),y=Se(21962245),_=(O,L,B)=>{const[Y,K]=oe(Z,O,L);return new N(Y,B,K)},q=O=>{et(O.map(([K,ne,re,fe])=>{const[Q,te]=zt(Ue,...oe(Z,K,ne));return[Q,te,re,fe]}),fs);const[L,B,Y]=O[O.length-1];return _(L,B,Y)},I=(O,L,B,Y)=>W(O.x,O.y,O.z,L.x,L.y,L.z,B,Y,fs);q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const R=q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),E=q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),G=q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),j=[[R,-.862,.51,2.72],[R,-.96,.73,2.98],[R,-1.18,.64,3.18],[R,-1.29,.91,2.92],[R,-1.33,.37,3.14],[G,-1.13,1.09,3.22],[G,-1.39,.82,3.435],[G,-1.63,.51,3.43],[G,-1.71,1.1,3.16],[G,-1.89,.81,3.448],[E,-1.66,.56,2.81],[E,-1.93,.42,3.15],[E,-2.18,.59,3.01],[E,-2.12,.88,3.31],[E,-2.02,1.09,2.94],[E,-1.99,.56,2.76],[R,-1.21,.65,2.635],[G,-1.66,.69,3.2],[E,-1.99,.59,3.3]],D=new N;for(const[O,L,B,Y]of j){const K=_(L,B,Y);I(O,K,m(x,.009,.015),.006);for(let ne=0;ne<12;ne++){const re=ne*2.4+m(x,-.44,.44),fe=m(x,.072,.213),Q=O.clone().lerp(K,m(x,.26,.98)),te=Y+m(x,-.12,.186),ie=Math.max(Math.min(te,Q.y)<2.98?.444:.22,B+fe*Math.cos(re)),ue=_(L+fe*Math.sin(re),ie,te);I(Q,ue,.004,.002);const ge=Wt.smoothstep(te,2.68,3.49),Ne=Math.round(42*H);for(let ze=0;ze<Ne;ze++){const Ve=Math.sqrt((ze+y())/Ne);D.lerpVectors(Q,ue,Ve);const qe=ge*Ve,ft=Pt(y,y()<.39+.61*qe?2:1).multiplyScalar(m(y,.73,1.48)+qe*1.17);ft.r*=1.05+.51*qe,Qe(l,D.x,D.y,D.z,m(y,.38,2.65)-.29*qe,re+2.4*ze,y()*6.28,m(y,.05,.091),ft)}}}const V=_(-1.64,.36,3.124),J=_(-1.48,-.05,3.018),X=_(-1.454,-.247,2.862);I(G,V,.014,.011),I(V,J,.011,.009),I(J,X,.009,.008);const U=Se(21962248);for(const[O,L,B,Y]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const K=_(O,L,B);I(X,K,.007,.004);for(let ne=0;ne<7;ne++){const re=2.4*ne,fe=X.clone().lerp(K,m(U,.31,.98)),Q=_(O+Y*Math.cos(re),L+.038*Math.sin(re),B+m(U,-.107,.073));I(fe,Q,.003,.0015);const te=Math.round(34*H);for(let ie=0;ie<te;ie++){D.lerpVectors(fe,Q,Math.sqrt((ie+U())/te));const ue=Pt(U,U()<.39?2:1).multiplyScalar(m(U,.73,1.48));Qe(l,D.x,D.y,D.z,m(U,.87,2.73),re+ie*2.4,U()*6.28,m(U,.043,.079),ue)}}}}{const x=Se(21962287),y=Se(22872197),_=(X,U,O)=>{const[L,B]=oe(Z,X,-O);return new N(L,U,B)},q=(X,U,O,L)=>W(X.x,X.y,X.z,U.x,U.y,U.z,O,L),I=_(1.13,.31,.34),R=_(1.19,1.39,.27),E=_(1.04,1.67,.236),G=_(.82,2.08,.268);q(I,R,.032,.022),q(R,E,.022,.016),q(E,G,.016,.011);const j=[[G,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[G,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[E,[[.81,1.92],[.69,1.86],[.65,1.61]]],[R,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[G,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[G,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[E,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[X,U]of j){let O=X;for(const[L,[B,Y]]of U.entries()){const K=_(B,Y,m(x,.295,.359));q(O,K,.011-.0015*L,.009-.0014*L);const ne=Y>2.3?10:4;for(let re=0;re<ne;re++){const fe=O.clone().lerp(K,(re+.5)/ne),Q=_(B+m(x,-.018,.098),Y+m(x,Math.abs(B)<.46?-.01:-.075,.132),m(x,.326,.459));q(fe,Q,.004,.0018);const te=new N;for(let ue=0;ue<Math.round(9*H);ue++)te.lerpVectors(fe,Q,y()),Qe(l,te.x,te.y,te.z,m(y,.42,2.41),ue*2.4,y()*6.28,m(y,.048,.103),Pt(y,1));if(re%4===0)continue;const ie=$o(y);for(let ue=0;ue<Math.round(13*H);ue++)te.lerpVectors(fe,Q,m(y,.42,1)),Qe(d,te.x,te.y,te.z,y()*6,y()*6,y()*6,m(y,.027,.059),ie.clone().multiplyScalar(m(y,.65,1.34)))}O=K}}const D=Se(228741),V=Se(219641),J=[[G,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[G,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[E,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[E,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[G,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[G,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[G,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[X,U]of J){let O=X;for(const[L,B]of U){const Y=_(L,B,m(D,.355,.452));q(O,Y,O===X?.016:.01,.007);for(let K=0;K<8;K++){const ne=O.clone().lerp(Y,(K+.5)/8),[re]=zt(Z,ne.x,ne.z),fe=m(D,-.132,.205),Q=_(re+m(D,-.094,.094),Math.max(Math.abs(re)<.6?2.56:0,ne.y+fe),m(D,.367,.592));q(ne,Q,.004,.0015);const te=new N;for(let ie=0;ie<Math.round(24*H);ie++)te.lerpVectors(ne,Q,V()),Qe(l,te.x,te.y,te.z,m(V,.32,2.7),ie*2.4,V()*6,m(V,.046,.091),Pt(V).multiplyScalar(m(V,.86,1.72)));if(D()<.17)for(let ie=0;ie<6;ie++)te.lerpVectors(ne,Q,m(V,.7,1)),Qe(d,te.x,te.y,te.z,V()*6,V()*6,V()*6,m(V,.026,.051),$o(V))}O=Y}}}{const x=Se(22872196),y=new Xo(1,7),_=y.getAttribute("position"),q=L=>Math.sign(L)*Math.pow(Math.abs(L),.58);for(let L=0;L<_.count;L++){const B=_.getX(L),Y=_.getY(L),K=_.getZ(L),ne=.014*Math.sin(13*B+9*K+8*Y),re=q(Y),fe=.068*Math.sin(5*B+1.7*K)+.044*Math.cos(8*K-3*B),Q=.86+.545*re+(.5+.5*re)*fe,te=Wt.smoothstep(re,-.96,-.08),ie=Wt.smoothstep(Q,.427,.62),ue=ie*Wt.smoothstep(B,-.14,.75),ge=1.145+.125*te+q(B)*(.47+.111*te+ne-.055*re*re)+ue*(.269-.062*re+.026*Math.cos(8*K+4*Y)),Ne=-.56-.04*te+q(K)*(.291+.024*te+ne-.052*re*re)-ie*(.042+.029*Math.max(0,-K))-.026*ue,[ze,Ve]=oe(Z,ge,Ne);_.setXYZ(L,ze,Q,Ve)}y.computeVertexNormals(),g.push(y);const I=new N,R=new N,E=L=>{const B=3*Math.floor(L()*_.count/3);I.fromBufferAttribute(_,B).lerp(R.fromBufferAttribute(_,B+1),L()),I.lerp(R.fromBufferAttribute(_,B+2),1-Math.sqrt(L()))};for(let L=0;L<Math.round(4900*H);L++){if(E(x),I.y<.522)continue;const B=Wt.smoothstep(I.y,.34,1.4),Y=Pt(x,2).multiplyScalar(m(x,.75,1.46)+B*.69);Qe(l,I.x,I.y,I.z,m(x,.12,2.36),L*2.4,x()*6.28,m(x,.052,.082),Y)}const G=Se(22872143),j=Se(21962328);for(let L=0;L<38;L++){const B=.783+.835*(L+G())/38,Y=.303*Wt.smoothstep(B,1.4,1.61),K=.815+.0635*Math.floor(L/3),ne=-.81-.079*(K-.775),[re,fe]=oe(Z,K,ne),[Q,te]=oe(Z,K+.018*Math.sin(31*K),ne-.019),ie=.453+.012*Math.sin(22*K);L%3===0&&W(re,.349,fe,Q,ie,te,.009,.006);const ue=B+Y+m(G,-.07,.117),[ge,Ne]=oe(Z,ue,m(G,-.968,-.922)),ze=m(G,.524,.736),Ve=-1.04-.18*Wt.smoothstep(B,.82,1.58)+.265*Wt.smoothstep(B+Y,1.4,1.54),[qe,ft]=oe(Z,B+Y+m(j,-.055,.05),Ve+m(j,.008,.083)),nt=m(j,.465,.505);W(Q,ie,te,qe,nt,ft,.004,.003),W(qe,nt,ft,ge,ze,Ne,.003,.002);for(let _t=0;_t<Math.round(37*H);_t++){const Vt=G(),ct=Pt(G,G()<.44?2:0).multiplyScalar(m(G,.82,1.51)),it=Vt<.43?Vt/.43:(1-Vt)/.57,Je=nt+it*((Vt<.43?ie:ze)-nt);Qe(p,qe+it*((Vt<.43?Q:ge)-qe),Je,ft+it*((Vt<.43?te:Ne)-ft),m(G,.31,2.24),_t*2.4,G()*6,Math.min(.82*(Je-.425),m(G,.043,.079)),ct)}}const D=Se(25402196),V=Se(21962286);for(let L=0;L<340;L++){E(V);const[B,Y]=zt(Z,I.x,I.z);if(I.y<.76||B>.89||Y>-.51)continue;const[K,ne]=oe(Z,Math.max(.592,B-m(V,.08,.175)),Y-.066),re=I.y+m(V,-.018,.131);W(I.x,I.y,I.z,K,re,ne,.005,.002);for(let fe=0;fe<Math.round(15*H);fe++){const Q=V();Qe(p,I.x+(K-I.x)*Q,I.y+(re-I.y)*Q,I.z+(ne-I.z)*Q,m(V,.27,2.1),fe*2.4,V()*6,m(V,.045,.073),Pt(V,2))}if(L%2)for(let fe=0;fe<5;fe++)Qe(p,K,re,ne,V()*6,fe*2.4,V()*6,m(V,.023,.045),Pt(D,2))}const J=Se(21962327);for(let L=0;L<192;L++){E(J);const[B,Y]=zt(Z,I.x,I.z);if(I.y<.55||Y>-.77&&I.y<1.25)continue;const[K,ne]=oe(Z,B+m(J,-.024,.024),Math.max(-1.023,Y-(Y<-.77?.044:.016))),re=I.y+m(J,.012,.061);W(I.x,I.y,I.z,K,re,ne,.004,.002);const fe=3+Math.floor(J()*4),Q=Y<-.83&&B>.89&&re>.77&&re<1.24&&(B>1.58||L%2===0),te=Math.abs(B-.85)<.035&&re>1.3&&re<1.4&&Y>-.86&&Y<-.68||Math.abs(B-1.71)<.08&&re>1.37&&Y>-.8&&Y<-.71;for(let ie=0;ie<fe;ie++){const ue=m(J,.68,1.25),ge=Q?new lt(.49*ue,.63*ue,.99*ue):Pt(D,2).multiplyScalar(ue);te&&ge.setRGB(.42*ue,.56*ue,.95*ue),Qe(Q?c:p,K,re,ne,m(J,.15,2.45),ie*2.4+L,J()*6.28,m(J,.021,.044),ge)}}const X=Se(22872146),U=new tc,O=new No;U.direction.set(Z.cx,0,Z.cz);for(const[L,B]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Y,K]=oe(Z,L+m(X,-.036,.051),-1.12);U.origin.set(Y,B-.052,K);let ne=1/0;for(let te=0;te<_.count;te+=3)O.setFromAttributeAndIndices(_,te,te+1,te+2),U.intersectTriangle(O.a,O.b,O.c,!1,R)&&(ne=Math.min(ne,R.distanceTo(U.origin)));if(!Number.isFinite(ne))continue;U.at(ne,I);const[re,fe]=oe(Z,L,m(X,-1.026,-1.011));W(I.x,I.y,I.z,re,B,fe,.0038,.002);for(let te=0;te<8;te++){const ie=(te+X())*.096,ue=Pt(X,2).multiplyScalar(m(X,.83,1.38));Qe(p,I.x+ie*(re-I.x),I.y+ie*(B-I.y),I.z+ie*(fe-I.z),m(X,.33,2.18),te*2.4,X()*6,m(X,.029,.046),ue)}const Q=4+Math.floor(4*X());for(let te=0;te<Q;te++){const ie=2.4*te,ue=.025*Math.sqrt(te/Q),[ge,Ne]=oe(Z,L+ue*Math.cos(ie),-1.036),ze=B+ue*Math.sin(ie);W(re,B,fe,ge,ze,Ne,.0016,.001);const Ve=m(X,.89,1.38);Qe(c,ge,ze,Ne,m(X,.69,1.84),m(X,-.43,1.44),ie,m(X,.016,.027),new lt(.46*Ve,.61*Ve,1.04*Ve))}}}const O1=new Xo(1,4);{const x=Z,y=Se(21962287),_=Se(2287591),q=O1,I=q.getAttribute("position"),R=L=>Math.sign(L)*Math.pow(Math.abs(L),.66);for(let L=0;L<I.count;L++){const B=I.getX(L),Y=I.getY(L),K=I.getZ(L),ne=.018*Math.sin(7*B+9*K+5*Y),re=1-.24*Wt.smoothstep(Y,-.36,.91),[fe,Q]=oe(x,-1-.035*Y+R(B)*(.251+ne)*re,-.43+R(K)*(.134+ne)*re);I.setXYZ(L,fe,.815+R(Y)*(.462+ne)-.044*B+.028*K,Q)}q.computeVertexNormals(),g.push(q);const E=q.getAttribute("normal"),G=new N,j=new N,D=new N,V=new N,J=new N,X=new N,U=new O0,O=new No;for(let L=0;L<I.count;L+=3){O.setFromAttributeAndIndices(I,L,L+1,L+2),D.fromBufferAttribute(E,L);const B=-D.x*x.cx-D.z*x.cz,Y=.18+.82*Wt.smoothstep(B,-.45,.68),K=Math.floor(O.getArea()*Y*2950*Math.sqrt(H)+y());for(let ne=0;ne<K;ne++){if(G.lerpVectors(O.a,O.b,y()).lerp(O.c,1-Math.sqrt(y())),G.y<.458)continue;V.set(0,1,0),Math.abs(D.y)>.94&&V.set(1,0,0),V.cross(D).normalize().applyAxisAngle(D,y()*Math.PI);const re=Wt.smoothstep(G.y+m(y,-.108,.108),.68,1.32),fe=Wt.smoothstep(.55*D.y+.36*B+m(_,-.42,.42),-.25,.93),Q=Pt(y,2).multiplyScalar(m(y,.58,1.12)+.72*fe+.19*re);Q.r*=1.08+.34*fe,Q.b*=.61,G.y>1.17&&y()<.1&&Q.setRGB(.37,.13,.036);for(const te of[-1,1]){J.copy(V).multiplyScalar(te).applyAxisAngle(D,m(_,-.51,.51)).addScaledVector(D,m(y,.26,1.08)),J.y+=m(y,-.27,.31)+.54*re,J.normalize(),X.crossVectors(J,D).normalize().applyAxisAngle(J,m(y,-.78,.78)),U.makeBasis(X,J,j.crossVectors(X,J));const ie=m(y,.03,.051+.007*re)*(.93+.18*fe)*Wt.smoothstep(G.y,.39,.49);U.scale(j.set(ie*m(_,.68,1.05),ie,ie)).setPosition(G),p.add(U,Q.clone().multiplyScalar(m(y,.64,1.26)))}}}}if(we){const x=we.getAttribute("position"),y=new N,_=new N,q=new No,I=new N,R=new N,E=new N,G=new O0,j=Se(246422651);for(let D=0;D<x.count;D+=3){q.setFromAttributeAndIndices(x,D,D+1,D+2).getNormal(_);const V=_.x*Et.cx+_.z*Et.cz,J=_.x*Et.ax+_.z*Et.az,X=Math.floor(2380*Math.sqrt(H)*q.getArea()*Math.max(J,V,_.y,0)+j());for(let U=0;U<X;U++){y.lerpVectors(q.a,q.b,j()).lerp(q.c,1-Math.sqrt(j()));const[O,L]=zt(Et,y.x,y.z);if(y.y<.164||L<-1.666||O<-3.627)continue;const B=Pt(j,2).multiplyScalar(m(j,1.05,1.84)+.39*Math.max(0,_.y));B.r*=1.23,B.b*=.78,I.set(0,1,0),Math.abs(_.y)>.94&&I.set(1,0,0),I.cross(_).normalize().applyAxisAngle(_,j()*6.28).addScaledVector(_,m(j,.25,.98)).normalize(),R.crossVectors(I,_).normalize().applyAxisAngle(I,m(j,-.63,.63)),G.makeBasis(R,I,E.crossVectors(R,I));const Y=Math.min(m(j,.059,.094),.88*(-L-.944));p.add(G.scale(E.set(1.18*Y,Y,Y)).setPosition(y),B)}}}{const x=O1.getAttribute("position"),y=Se(23272287),_=new No,q=new N,I=new N,R=new N,E=new N,G=new N,j=new O0;for(let D=0;D<x.count;D+=3){if(_.setFromAttributeAndIndices(x,D,D+1,D+2).getNormal(I),Math.min(_.a.y,_.b.y,_.c.y)>.52)continue;const V=Math.floor(5100*Math.sqrt(H)*_.getArea()+y());for(let J=0;J<V;J++){if(q.lerpVectors(_.a,_.b,y()).lerp(_.c,1-Math.sqrt(y())),q.y<.405||q.y>.52)continue;const[X,U]=zt(Z,q.x,q.z);if(U>-.35)continue;const O=Math.min(m(y,.049,.086),.78*(q.y-.388),.8*Math.min(X+1.37,-.63-X,U+.67,-.19-U));if(O<.015)continue;const L=Pt(y,2).multiplyScalar(m(y,.95,1.65));L.r*=1.23,L.b*=.65,R.set(0,1,0).cross(I).normalize().applyAxisAngle(I,y()*6.28).addScaledVector(I,m(y,.33,1.26)),R.y+=.41,R.normalize(),E.crossVectors(R,I).normalize().applyAxisAngle(R,m(y,-.61,.61)),j.makeBasis(E,R,G.crossVectors(E,R)),p.add(j.scale(G.set(O*1.12,O,O)).setPosition(q),L)}}}if(bt){const x=Bn.walls.find(J=>J.id===xs.sign.wall),[y,_]=x.points,q=z0(y,[_[0]-y[0],_[1]-y[1]]),I=x.height+.065,R=(J,X,U)=>{const[O,L]=oe(q,J,X);return new N(O,I+U,L)},E=(J,X,U,O)=>W(J.x,J.y,J.z,X.x,X.y,X.z,U,O),G=R(.74,.34,.166);E(bt,G,.047,.029);const j=Se(23282464),D=Se(24642540),V=new N;for(let J=0;J<8;J++){const X=.448+.134*J,U=.108+.111*Math.sin(J*.44)+m(j,-.043,.041),O=R(X,m(j,.043,.147),U);E(G,O,.016,.007);for(let L=0;L<10;L++){const B=L*2.4+m(j,-.52,.52),Y=m(j,-.11,.191),K=R(X+.118*Math.sin(B),-.066+.137*Math.cos(B),Math.max(.089,U+Y));E(O,K,.004,.0018);const ne=Y>.058&&j()<.21,re=Math.round(15*H);for(let fe=0;fe<re;fe++){const Q=Math.sqrt((fe+D())/re);V.lerpVectors(O,K,Q);const te=Pt(D,2).multiplyScalar(m(D,.75,1.49)*(.74+.53*Q));te.r*=1.48,ne&&Q>.82&&te.setRGB(.43,.083,.035);const ie=Math.min(.84*(V.y-I),m(D,.061,.1)*Math.sqrt(.5/H));Qe(p,V.x,V.y,V.z,m(D,.29,2.22),B+2.4*fe,m(D,-.9,.9),ie,te)}}}}{const x=Se(29742363),y=Se(22012972),_=(B,Y,K)=>{const[ne,re]=oe(Jt,B,Y);return new N(ne,K,re)},q=(B,Y)=>B+Y>2.45&&B-Y<4.27||B+Y>6.31&&B-Y<8.11,I=new N,R=Math.round(6+7*H);for(const B of Ia){const Y=B>6?.713:B<3?.69:.644;for(const K of[-.3,0,.3]){const ne=B+K,re=q(ne,.32)?.968:1.015,fe=_(ne,re,.316),Q=_(ne,re,m(x,.363,.384)),te=_(ne+m(x,-.033,.033),re,m(x,.495,.527));W(fe.x,fe.y,fe.z,Q.x,Q.y,Q.z,.015,.012),W(Q.x,Q.y,Q.z,te.x,te.y,te.z,.012,.007);const ie=m(x,.83,1.27),ue=Y+m(x,-.018,.023)+(ne>7.59?.084:0);for(const[ge,Ne,ze]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[ue,.975,2]]){const Ve=ge<.48?Q:te;for(const qe of[-.154,-.052,.052,.154]){const ft=ne+qe+m(x,-.022,.022),nt=_(ft,Ne+m(x,-.014,.014),ge+m(x,-1,1)*(ze?.031:.008));W(Ve.x,Ve.y,Ve.z,nt.x,nt.y,nt.z,.0045,.0017);const _t=y()*Math.PI*2;for(let Vt=0;Vt<R;Vt++){I.lerpVectors(Ve,nt,m(y,.59,1));const[ct,it]=zt(Jt,I.x,I.z),gt=q(ct,.17)?Ne>1.1?.498-I.y:1.111-it:1.34-it,Lt=.89*Math.min(it-.797,gt),Yt=m(y,.095,.133)*Math.pow(.5/H,.27),Dt=Pt(y,2).multiplyScalar(ie*(.77+.21*ze)*m(y,.78,1.33));Dt.r*=1.27;const At=ze?m(y,.61,1.98)-.14*ze:m(y,.62,1.69);Qe(p,I.x,I.y,I.z,At,_t+Vt*2.4,m(y,-.44,.44),Math.min(Yt,Lt,(I.y-.322)*(ze?2.35:4.45)),Dt)}}}}}const E=(B,Y,K,ne,re)=>{const fe=_(Y,K,ne);return W(B.x,B.y,B.z,fe.x,fe.y,fe.z,re,re*.72),fe},G=Se(31722974),j=Se(31712363),D=(B,Y,K,ne,re)=>{const fe=E(B,Y,K,ne,.014);for(let Q=0;Q<10;Q++){const te=B.clone().lerp(fe,m(G,.44,1)),[ie,ue]=zt(Jt,te.x,te.z),ge=Q*2.4+m(G,-.4,.4),Ne=E(te,ie+Math.cos(ge)*re,Wt.clamp(ue+Math.sin(ge)*.096,.948,q(ie,.32)?.961:1.159),te.y+m(G,-.09,.155),.004),ze=Ne.y>1.41&&j()<.33,Ve=m(j,.109,.151)*(ze?.82:1),qe=m(j,.69,1.22),ft=7+Math.round(2*H);for(let nt=0;nt<ft;nt++){const _t=ge+(nt+m(j,-.17,.17))*Math.PI*2/ft,Vt=ze?Pt(j,2).multiplyScalar(1.63):new lt(.039,.095,.058);Vt.multiplyScalar(qe*m(j,.78,1.25));const ct=m(j,1.05,2.07)-(ze?.54:0);Qe(f,Ne.x,Ne.y,Ne.z,ct,_t,m(j,-.19,.19),Ve*m(j,.81,1),Vt)}}},V=E(_(5.773,1.144,.316),5.773,1.144,.64,.047),J=E(V,6.045,.942,.918,.037),X=E(J,5.893,1.104,1.18,.028),U=E(X,5.985,1.077,1.57,.022),O=E(J,6.264,.96,1.21,.025),L=E(O,6.372,.951,1.568,.019);D(V,5.59,1.079,.844,.134),D(J,5.648,1.04,.939,.121),D(X,5.664,1.096,1.369,.134),D(U,5.728,1.109,1.765,.134),D(U,6.111,1.026,1.685,.143),D(L,6.243,.954,1.831,.132),D(L,6.521,.958,1.725,.135),D(O,6.495,.948,1.324,.127),D(O,6.124,1.022,1.323,.141)}vt();for(const x of Mt)x();(()=>{const x=Se(3170755),y=Se(3170756),_=(G,j,D)=>{const[V,J]=oe(Jt,-G,j);return new N(V,D,J)},q=(G,j,D)=>(W(G.x,G.y,G.z,j.x,j.y,j.z,D,D*.43),j),I=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],R=Se(3170180),E=new N;for(const[G,j,D]of I){const V=G>7.8,J=G>=7&&!V,X=q(_(G,j,-.009),_(G,j,D*.36),.008),U=x()*Math.PI*2,O=x()>.45;for(let L=0;L<10;L++){const B=U+L*2.4,Y=G<7&&j<1.68&&L%3===1,K=m(x,.093,.165)+(Y?.079:0),ne=G+K*Math.cos(B),re=G<7?Math.min(Y?7.012:6.964,ne):V?Math.max(7.872,ne):ne,fe=Math.max(J?2.041:1.211+.038*re,re>6.964&&Y?1.477:j+K*Math.sin(B)),Q=L%3!==0,te=D*m(x,Q?.84:.34,Q?1.09:.71)+(Q?.031:0),ie=q(X,_(re,fe,te),.0036);for(let ue=0;ue<9;ue++){E.lerpVectors(X,ie,m(y,.19,Q?.79:.99));const[ge,Ne]=zt(Jt,E.x,E.z),ze=G<7?Math.hypot(7.28+ge,Math.max(0,1.66-Ne))-.255:V?-ge-7.805:Ne-1.975,Ve=Math.min(Ne-1.15+.038*ge,-ge-5.12,8.54+ge,E.y,ze),qe=Pt(y,1).multiplyScalar(m(y,1.04,2.02));qe.r*=1.58,qe.b*=1.13,Qe(f,E.x,E.y,E.z,m(y,.51,2.13),B+ue*2.4,m(y,-.65,.65),Math.min(.86*Ve,m(y,.078,.135)),qe)}if(Q&&y()<(O?.97:.64)){const ue=(O?new lt(1.63,.61,1.32):new lt(1.41,.3,1.13)).multiplyScalar(m(y,.86,1.02));Qe(c,ie.x,ie.y,ie.z,m(y,.44,.98),Math.PI+m(y,-.71,.93),m(y,-.46,.46),m(y,.034,.048),ue),Y&&R()>.29&&(E.lerpVectors(X,ie,m(R,.68,.83)),Qe(c,E.x,E.y,E.z,m(R,.21,.73),B,.35,m(R,.022,.034),ue.clone().multiplyScalar(.87)))}}}})();{const x=Se(220654),y=Se(220454),_=(G,j,D)=>(W(G.x,G.y,G.z,j.x,j.y,j.z,D,D*.5),j),q=new N,I=(G,j,D=!1,V=1)=>{_(G,j,.004);const J=y()*Math.PI*2,X=Math.ceil(5*Math.sqrt(H));for(let U=0;U<X;U++){q.lerpVectors(G,j,(U+.55)/X);for(let O=0;O<3;O++){const L=Pt(y,2).multiplyScalar(V*m(y,.86,1.48));L.r*=1.18,Qe(l,q.x,q.y,q.z,m(y,.51,1.83),J+2.094*O+1.04*U,m(y,-.54,.54),m(y,.075,.138),L)}}if(D){const U=new lt(.85,.046,.068);for(let O=0;O<4;O++)q.lerpVectors(G,j,1-.053*O),Qe(c,q.x,q.y,q.z,m(y,.4,1.6),J+2.4*O,.18,m(y,.023,.035),U.clone().multiplyScalar(m(y,.81,1.25)))}},{inset:R,height:E=.9}=ua;for(const G of ua.edges){const{len:j,point:D}=us[G],V=j-(G===2?.7:G===8?1.06:.18);for(let J=G===4?.7:.25;J<V;J+=m(x,.12,.28)){const[X,U]=D(J,R+m(x,-.16,.16)),O=new N(X,uo+E-.17,U),L=G===6?j-J:G===7?J:2,B=.27+.73*Wt.smoothstep(L,.17,.98),Y=(G===2&&J>.52?.26:.15)*x(),K=_(O,O.clone().add(new N(.03,(.16+Y)*B,.01)),.009);for(let ne=0;ne<6;ne++){const re=ne*2.4+J,fe=ne%2===0,Q=fe?O.clone().lerp(K,.26+.1*ne):K,te=Q.clone().add(new N(.13*Math.cos(re),(m(x,.04,.19)+(fe?.06:0))*B,.13*Math.sin(re)));I(Q,te,!1,fe?.66:.93)}}}for(const G of yo.shrubs){if(G.kind!=="oleander")continue;const[j,D]=G.at,V=G.scale,J=new N(j,uo-.02,D);for(let X=0;X<11;X++){const U=X*2.4,O=V*m(x,.06,.36),L=_(J,new N(j+O*Math.cos(U),uo+V*m(x,.89,1.33),D+O*Math.sin(U)),.017);de(L.x,L.y,L.z,.16*V,1.15);for(let B=0;B<12;B++){const Y=U+B*2.4,K=V*m(x,.09,.27),ne=L.clone().add(new N(K*Math.cos(Y),V*m(x,.05,.3),K*Math.sin(Y)));I(L,ne,x()<.14)}}}for(const G of[2,4]){const{point:j,len:D}=us[G],V=Se(220600+G),J=(X,U,O)=>{const[L,B]=j(G===2?D-X:X,R+U);return new N(L,uo+O,B)};for(let X=0;X<15;X++){const U=X*2.4,O=.2+.046*X,L=_(J(.62,0,O-.09),J(.5,.14*Math.sin(U),O+.052),.008);for(let B=0;B<6;B++){const Y=O+m(V,.08,.23);I(L,J(m(V,.43,.55),m(V,-.21,.21),Y))}}}}{const x=Se(22060409),y=Se(22060410),_=(Q,te,ie,ue)=>{const[ge,Ne]=us[Q].point(te,ie);return new N(ge,uo+ue,Ne)},q=(Q,te,ie)=>(W(Q.x,Q.y,Q.z,te.x,te.y,te.z,ie,ie*.65),te),I=new lt(.75,.031,.038),R=new lt(.51,.57,.96),E=(Q,te,ie,ue,ge)=>{q(Q,te,.0045);const Ne=Math.ceil(5*Math.sqrt(H)),ze=new N,Ve=Pt(y,y()<.55?2:1).multiplyScalar(m(y,.79,1.46));Ve.r*=1.31,Ve.g*=.77;for(let qe=0;qe<Ne;qe++){ze.lerpVectors(Q,te,(qe+.7)/Ne);for(const ft of[-1,1])Qe(p,ze.x,ze.y,ze.z,ue+m(y,-.46,.46),ie+ft*m(y,.31,1.22),m(y,-.55,.55),m(y,.068,.099),Ve.clone().multiplyScalar(m(y,.83,1.32)));ge&&qe>=Ne-3&&Qe(c,ze.x,ze.y,ze.z,m(y,.64,1.66),ie+m(y,-1.3,1.3),qe*1.4,m(y,.025,.046),ge)}};for(const[Q,te,ie]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:ue,dz:ge}=us[Q],Ne=Math.atan2(-ge,ue),ze=_(Q,te,.43,m(x,.27,.51)),Ve=q(ze,_(Q,te,.075,m(x,.213,.285)),.011),qe=m(x,-.074,.074),ft=q(Ve,_(Q,te+qe,-.104,.182),.008);for(const nt of[-1,0,1]){const _t=te+qe+nt*m(x,.062,.126),Vt=.06+ie+(nt===0?0:m(x,.015,.074));E(ft,_(Q,_t,-.15,Vt),Ne+nt*.75,m(x,1.43,2.46)+(.075-ie)*4)}}const G=yo.shrubs.find(Q=>Q.id==="np-terrace-oleander-1"),[j,D]=G.at,V=Se(22061125),J=new N(j,uo-.02,D);for(let Q=0;Q<11;Q++){const te=Q*2.4,ie=m(V,.1,.355),ue=m(V,1.31,1.87),ge=(qe,ft)=>new N(j+qe*Math.cos(te),uo+ft,D+qe*Math.sin(te)),Ne=q(J,ge(ie*.45,.79),.023),ze=q(Ne,ge(ie,ue-.3),.015),Ve=q(ze,ge(ie*.91,ue),.009);for(let qe=0;qe<12;qe++){const ft=ze.clone().lerp(Ve,qe/11),nt=te+qe*2.4,_t=m(V,.1,.207),Vt=ft.clone().add(new N(_t*Math.cos(nt),m(V,.033,.208),_t*Math.sin(nt)));E(ft,Vt,Math.PI/2-nt,m(V,.46,1.53),qe>5&&V()<.26?I:void 0)}}const X=us[16],U=Math.atan2(X.dz,-X.dx),O=(Q,te,ie=.32)=>_(16,X.len+Q,ie,te);let L=O(.37,-.02);const B=Se(22060438);for(let Q=1;Q<=11;Q++){const te=1.91*(Q+m(B,-.23,.16))/11,ie=L;L=q(ie,O(.37+.063*Math.sin(Q*1.6),te),.026-.0014*Q);for(let ue=0;ue<5;ue++){const ge=(Q*5+ue)*2.4,Ne=m(B,.68,1),ze=ie.clone().lerp(L,m(B,.08,.97)),Ve=.37+.215*Ne*Math.cos(ge),qe=.39+.133*Ne*Math.sin(ge),ft=Math.min(1.95,ze.y-uo+m(B,.06,.26)),nt=O(Ve,ft,qe);E(ze,nt,U+ge,.81);for(const _t of[-1,1]){const Vt=O(Ve+_t*m(B,.036,.084),Math.min(2.04,ft+m(B,-.075,.174)),qe+m(B,-.035,.047));E(nt,Vt,U+ge+_t*.83,m(B,.48,1.88),Q>3&&B()<.44?R:void 0)}}}for(let Q=1;Q<=9;Q++){const te=.37-.16*Q;L=q(L,O(te,2.025+.024*Math.sin(Q)),.011);for(let ie=0;ie<5;ie++){const ue=O(te+m(x,-.11,.08),m(x,1.78,2.04),m(x,.285,.47));E(L,ue,U+m(x,-1.51,1.51),2.16,x()<.24?R:void 0)}}const Y=Se(22060960),K=Se(22060961),ne=O(.54,-.025,.59),re=new lt(.93,.92,.92);for(const[Q,te,ie,ue]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const ge=q(ne,O(Q,te,ie),.012+.018*ue);de(ge.x,ge.y,ge.z,ue*.72,1.23);const Ne=m(Y,-.087,.085);for(let ze=0;ze<17;ze++){const Ve=ze*2.4+te*7,qe=m(Y,-.6,1),ft=ue*Math.sqrt(1-qe*qe)*m(Y,1.04,1.38),nt=O(Q+ft*Math.cos(Ve)+Ne*qe,te+ue*qe*1.38,ie+ft*Math.sin(Ve)),_t=te>.36&&Y()<(te>1?.64:.29);if(E(ge,nt,U+Ve,m(Y,.48,1.54),_t?Y()<.35?re:R:void 0),_t&&qe>-.35){const Vt=nt.clone().sub(ge).normalize(),ct=K()<.42?4:2;for(let it=0;it<ct;it++){const Je=Ve+it*2.4,gt=nt.clone().addScaledVector(Vt,m(K,.024,.041));gt.x+=.021*Math.cos(Je),gt.z+=.021*Math.sin(Je),gt.y+=m(K,-.012,.012),q(nt,gt,.0018),Qe(c,gt.x,gt.y,gt.z,m(K,.62,1.63),Je,m(K,-.55,.55),m(K,.028,.042),K()<.49?re:R)}}}}const fe=Se(22040670);for(const{joint:Q,side:te,node:ie}of ut){const ue=Q.y>3.81,ge=Q.y<2.87,Ne=te<0?.024:-.114,ze=q(Q,ie(Ne,Q.y+.063,.28),.013);if(ue||ge){const Ve=q(ze,ie(.16,Q.y+.034,.47),.009),qe=ue?.134:.107;de(Ve.x,Ve.y,Ve.z,qe,.92);for(let ft=0;ft<19;ft++){const nt=ft*2.4,_t=ie(.21+.162*Math.cos(nt),Q.y+m(fe,-.034,.144),.52+.172*Math.sin(nt));E(Ve,_t,nt,m(fe,.5,1.79))}}for(let Ve=0;Ve<12;Ve++){const qe=m(fe,-.052,.207),ft=ue||ge?m(fe,.064,.42):Ne+m(fe,-.032,.022),nt=ie(ft,Q.y+qe,m(fe,.35,.62));q(ze,nt,.005);const _t=Math.ceil(8*Math.sqrt(H)),Vt=(ue||Q.y>3.46||ge)&&fe()<(ue?.72:.28),ct=Ve*2.4;for(let it=0;it<_t;it++){const Je=ze.clone().lerp(nt,(it+.72)/_t);Qe(p,Je.x,Je.y,Je.z,m(y,.48,1.91),ct+2.4*it,m(y,-.63,.63),m(y,.058,.088),Pt(y,1)),it%2===0&&Qe(p,Je.x,Je.y,Je.z,m(y,.9,2.19),ct+2.4*it+Math.PI,m(y,-.55,.55),m(y,.059,.087),Pt(y,2)),Vt&&it>=_t-3&&Qe(d,Je.x,Je.y,Je.z,y()*6,ct+2.4*it,y()*6,m(y,.04,.059),$o(y))}}}}for(const[x,y]of y0)p.add(x,y);const Ei=[l.build("leaves"),p.build("hedge-leaves"),f.build("big-leaves"),d.build("bougainvillea"),c.build("flowers"),i.build("fan-palms"),u.build("feather-palms"),h.build("blades"),v.build("lawn-tufts"),w.build("fallen-petals"),M.build("dry-leaves"),z.build("herbs"),A0.build("elena-straps")];if(A.vertexCount){const x=new t0(A.build(),e.ironBlack);x.castShadow=!0,x.receiveShadow=!0,r.add(x)}for(const x of Ei)x&&r.add(x);const Cs=(x,y,_)=>{if(!x.length)return;const q=Is(x),I=new t0(q,y);I.castShadow=!0,I.receiveShadow=!0,I.name=_,r.add(I)};return Cs(P,e.bark,"trunks"),S.length&&Cs(S,Xn(new lt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),fs.push(...ee),Cs(fs,Xn(new lt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Cs(T,e.palmBark,"palm-trunks"),Cs($,e.foliageCore,"hedge-cores"),Cs(g,e.foliageCore,"foliage-cores"),Cs(b,e.soilMound,"soil-mounds"),{group:r,obstacles:F,emitters:se}}function Is(e){const o=[],s=[],a=[],t=[];for(const n of e){const l=(n.index,n),p=o.length/3,f=l.getAttribute("position"),d=l.getAttribute("normal"),c=l.getAttribute("uv");for(let i=0;i<f.count;i++)o.push(f.getX(i),f.getY(i),f.getZ(i)),d?s.push(d.getX(i),d.getY(i),d.getZ(i)):s.push(0,1,0),c?a.push(c.getX(i),c.getY(i)):a.push(0,0);if(l.index)for(let i=0;i<l.index.count;i++)t.push(l.index.getX(i)+p);else for(let i=0;i<f.count;i++)t.push(p+i);n.dispose()}const r=new zo;return r.setAttribute("position",new q0(o,3)),r.setAttribute("normal",new q0(s,3)),r.setAttribute("uv",new q0(a,2)),r.setIndex(o.length/3>65535?new Ir(t,1):new Tr(t,1)),r.computeBoundingSphere(),r}let W0=[],hn=[];function Lo(e,o,s,a,t=28){const r=new Dr(e.map(([n,l])=>new H0(n,l)),t);return r.translate(o,s,a),r}function E1(e,o,s=0){for(const a of Ho)if(_s(a,e,o).d<=a.hw+s)return!0;for(const a of wo)if(Ao(a,e,o,s))return!0;return e>s0.x0-s&&e<s0.x1+s&&o>s0.z0-s&&o<s0.z1+s}function Y2(){const e=[];for(const s of Ho)for(const a of ql(s,s.front))e.push([Po(a)]);e.push([Po(p0(Ue,-2.6,Io+.01,-dt-.3,dt+.3))]);for(const{side:s,bays:a}of zn)for(const t of a)e.push([Po(p0(Ue,t-Qs/2-.04,t+Qs/2+.04,s*(dt+.25),s*(dt+bn+.12)))]);e.push([Po(p0(Ue,C0.a0,C0.a1,-C0.hw,C0.hw))]),e.push([Po(p0(Ue,so.a0-.01,so.a1+.3,-1.7-.32,so.hw+.32))]),e.push([Po(p0(K0,-1,xo+1.05,-S0-.3,S0+.3))]),e.push([Po([[s0.x0,s0.z0],[s0.x1,s0.z0],[s0.x1,s0.z1],[s0.x0,s0.z1]])]);for(const s of Ta)e.push([Po(s)]);e.push([Po(Ur)]),e.push([Po(p0(ea,-.4,4.55,-.6,.6))]),e.push([Po(p0(N0,-1.2,qo+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([Po(o)]),e}function Po(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],a=o[o.length-1];return(s[0]!==a[0]||s[1]!==a[1])&&o.push([s[0],s[1]]),o}function xr(e,o,s){for(const a of e){if(!is(o,s,a[0]))continue;let t=!1;for(let r=1;r<a.length;r++)is(o,s,a[r])&&(t=!0);if(!t)return!0}return!1}function Do(e){return(o,s,a,t,r,n,l)=>{const p=(s+a)/2,f=(t+r)/2,d=e.p[0]+e.d[0]*p+e.n[0]*f,c=e.p[1]+e.d[1]*p+e.n[1]*f;o.obox(d,c,e.d[0],e.d[1],Math.abs(a-s),Math.abs(r-t),n,l)}}function X2(e){const o=yo.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[s,a]=o.at,t=o.turn*Math.PI/180,r=Math.cos(t),n=Math.sin(t),l=o.height+.963-.82;e.painted.obox(s,a,r,-n,1.98,.96,6.19,l+.14);const p=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],f=(i,u)=>new N(s+r*i+n*u,l+.3,a-n*i+r*u),d=18;for(const i of[-.48,.48]){const u=f(i,0),h=Lo(p,u.x,l,u.z,d),{position:v,normal:g,uv:b}=h.attributes,w=e.painted.vertexCount;for(let z=0;z<v.count;z++)e.painted.vertex([v.getX(z),v.getY(z),v.getZ(z)],[g.getX(z),g.getY(z),g.getZ(z)],b.getX(z),b.getY(z));const M=h.index;for(let z=0;z<M.count;z+=3)e.painted.tri(w+M.getX(z),w+M.getX(z+1),w+M.getX(z+2));h.dispose();for(const[z,k,A]of[[.41,.14,!1],[.15,1.29,!0]]){const P=Array.from({length:d},(S,T)=>{const $=2*Math.PI*T/d;return[u.x+z*Math.sin($),u.z+z*Math.cos($)]});e.painted.horizontal(P,l+k,A)}}const c=[f(-.48,.41),f(-.48,.5),f(.48,.5),f(.48,.41)];for(const i of c.slice(1,3))W0.push(new Fn(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<c.length;i++)W0.push(new Js(new _r(c[i-1],c[i]),1,.022,8,!1))}function K2(e,o,s,a,t,r){const n=(u,h)=>[o.p[0]+o.d[0]*u+o.n[0]*h,o.p[1]+o.d[1]*u+o.n[1]*h],l=n(s,.02),p=n(a,.02),f=n(a,r),d=n(s,r),c=t-r*.38;e.awning.quad([l[0],t,l[1]],[d[0],c,d[1]],[f[0],c,f[1]],[p[0],t,p[1]]),e.awning.quad([d[0],c,d[1]],[d[0],c-.2,d[1]],[f[0],c-.2,f[1]],[f[0],c,f[1]]);const i=Do(o);for(const u of[s+.05,a-.05])i(e.ironB,u-.01,u+.01,0,r,c-.02,c)}function Z2(e,o,s,a,t){const r=Do(o),n=t/2;Zo(e,r,s,.85,a+.1,a+2.15),r(e.timberDark,s-n,s+n,0,.95,a-.12,a);for(const h of[s-n+.1,s,s+n-.1])r(e.timberDark,h-.05,h+.05,0,.85,a-.3,a-.12);r(e.timber,s-n,s+n,.88,.95,a+.95,a+1);for(let h=s-n+.04;h<=s+n-.03;h+=.12)r(e.ironB,h-.009,h+.009,.9,.92,a,a+.95);for(const h of[-1,1]){r(e.timber,s+h*n-.035,s+h*n+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+h*n-.009,s+h*n+.009,v-.009,v+.009,a,a+.95)}if($a(o))return;const l=(h,v)=>[o.p[0]+o.d[0]*h+o.n[0]*v,o.p[1]+o.d[1]*h+o.n[1]*v],p=a+2.55,f=l(s-n-.15,0),d=l(s+n+.15,0),c=l(s+n+.15,1.15),i=l(s-n-.15,1.15),u=Math.hypot(1.15,.42);e.roof.quadUV([i[0],p-.42,i[1]],[c[0],p-.42,c[1]],[d[0],p,d[1]],[f[0],p,f[1]],[0,0],[t+.3,0],[t+.3,u],[0,u]),e.soffit.quad([f[0],p-.05,f[1]],[d[0],p-.05,d[1]],[c[0],p-.46,c[1]],[i[0],p-.46,i[1]]),r(e.terra,s-n-.15,s+n+.15,1.08,1.15,p-.5,p-.42);for(const h of[-1,1])r(e.timberDark,s+h*(n+.05)-.05,s+h*(n+.05)+.05,0,1.05,p-.5,p-.42),r(e.timberDark,s+h*(n+.05)-.04,s+h*(n+.05)+.04,0,.08,p-1.1,p-.42)}function J2(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new Wa(e);return s.colorSpace=L1,s.anisotropy=4,n0({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function f1(e,o,s,a,t=e.pane){const r=a-.51,[n,l]=oe(o,s,0);for(const p of[-.077,.077])for(const f of[-.077,.077])$t(e.ironB,o,s+p-.006,s+p+.006,f-.006,f+.006,r,r+.245);if(o===Ue){W0.push(Lo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,l));for(const[c,i]of[[.252,.132],[.28,.084],[.345,.019]])W0.push(new Ts(i,.004,6,24).rotateX(Math.PI/2).translate(n,r+c,l));const p=p0(o,s-.074,s+.074,-.074,.074);for(let c=0;c<p.length;c++){const[i,u]=p[c],[h,v]=p[(c+1)%p.length];t.quad([i,r,u],[h,r,v],[h,r+.244,v],[i,r+.244,u])}e.ironB.horizontal(p0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let f=p0(o,s-.09,s+.09,-.09,.09),d=r-.012;for(const[c,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const u=p0(o,s-c,s+c,-c,c);for(let h=0;h<4;++h){const v=(h+1)%4;e.ironB.quad([f[h][0],d,f[h][1]],[f[v][0],d,f[v][1]],[u[v][0],r-i,u[v][1]],[u[h][0],r-i,u[h][1]])}f=u,d=r-i}e.ironB.horizontal(f,d,!1)}else $t(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);$t(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),W0.push(Lo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,l)),o===Ue?W0.push(Lo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,l)):W0.push(Lo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,l))}function br(e,o,s,a,t,r,n,l){const p=[o.d[0]*Math.cos(n)*l+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*l+o.n[1]*Math.sin(n)],f=o.p[0]+o.d[0]*s+o.n[0]*.03,d=o.p[1]+o.d[1]*s+o.n[1]*.03,c=f+p[0]*(a/2),i=d+p[1]*(a/2),u=[p[0]*l,p[1]*l];e.timber.obox(c,i,u[0],u[1],a,.035,t,t+.06),e.timber.obox(c,i,u[0],u[1],a,.035,r-.06,r);for(const h of[-1,1])e.timber.obox(c+p[0]*h*(a/2-.025),i+p[1]*h*(a/2-.025),u[0],u[1],.05,.035,t,r);for(let h=t+.08;h<r-.08;h+=.055)e.timber.obox(c,i,u[0],u[1],a-.08,.026,h,h+.035)}function ro(e,o,s,a,t,r,n,l=e.timber){o(l,s,s+.05,n,n+.035,t,r),o(l,a-.05,a,n,n+.035,t,r),o(l,s,a,n,n+.035,t,t+.06),o(l,s,a,n,n+.035,r-.06,r);for(let f=t+.08;f<r-.08;f+=.055)o(l,s+.04,a-.04,n+.005,n+.035-.004,f,f+.035)}function qa(e,o,s,a,t,r,n,l=!1){const p=a/2+.06,f=.016,d=l?-.005:.01;for(let c=s-p+.05;c<=s+p-.04;c+=.105)o(e.ironG,c-f/2,c+f/2,n-f,n,t-.02,r+.02);for(const c of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-p,s+p,n-f*1.4,n+.004,c-.012,c+.012),o(e.ironG,s-p-.01,s-p+.01,d,n,c-.01,c+.01),o(e.ironG,s+p-.01,s+p+.01,d,n,c-.01,c+.01);if(l)for(const c of[s-p,s+p])o(e.ironG,c-.008,c+.008,n-f,n,t-.02,r+.02);else for(let c=t+.2;c<r-.1;c+=.3)o(e.ironG,s-p-.008,s-p+.008,.02,n,c-.008,c+.008),o(e.ironG,s+p-.008,s+p+.008,.02,n,c-.008,c+.008);o(e.painted,s-p-.08,s+p+.08,0,n+.07,r+.03,r+.1),o(e.painted,s-p-.04,s+p+.04,0,n+.04,r+.1,r+.15),o(e.terra,s-p-.05,s+p+.05,0,n+.05,t-.1,t-.03)}let yn=[];function bi(e,o,s,a){e({obox:(r,n,l,p,f,d,c)=>yn.push([r,n,c,a])},o-.01,o+.01,0,.002,s,s+.01)}function Zo(e,o,s,a,t,r){const n=a/2;bi(o,s,t-.11,n+.08);const l=.17;o(e.glass,s-n,s+n,-.02,.006,t,r),o(e.painted,s-n-.12,s-n,0,l,t-.02,r+.12),o(e.painted,s+n,s+n+.12,0,l,t-.02,r+.12),o(e.painted,s-n-.12,s+n+.12,0,l,r,r+.12),o(e.painted,s-n-.17,s+n+.17,0,l-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-n,s+n,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-n-.14,s+n+.14,0,l+.07,t-.06,t),o(e.painted,s-n-.1,s+n+.1,0,l-.02,t-.11,t-.06)}function Q2(e,o,s,a,t){const r=a/2,n=2.12,l=t()<.7?e.timber:e.timberDark;o(l,s-r,s+r,-.04,0,0,n);const p=a>1.15?2:1,f=a/p;for(let d=0;d<p;d++){const c=s-r+d*f;for(let i=0;i<3;i++){const u=.18+i*.64;o(l,c+.09,c+f-.09,0,.022,u,u+.52)}o(e.ironB,c+f*(d===0?.85:.15)-.015,c+f*(d===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,n+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,n+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,n,n+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,n+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,n+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,n+.09,n+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),bi(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function yi(e,o,s,a){o(e.painted,s-.13,s+.13,0,.03,a-.08,a+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,a+t*.028-.006,a+t*.028+.006)}function I1(e,o,s,a){o(e.painted,s-.045,s+.045,.04,.13,.12,a-.15);for(let t=.6;t<a-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,a-.22,a-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function Mi(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function e3(e,o,s){const a=Do(o),t=(u,h,v=0)=>[o.p[0]+u*o.d[0]+v*o.n[0],h,o.p[1]+u*o.d[1]+v*o.n[1]],r=s?3.01:3.45,n=s?5.035:4.62,l=.1,p=-.17,f=s?.84:.76,d=s?.11:.98,c=d+f+(s?.3:.18),i=(u,h,v,g=v,b=o.H)=>{e.stucco.quadUV(t(h,g),t(u,v),t(u,b),t(h,b),[o.len-h,g],[o.len-u,v],[o.len-u,b],[o.len-h,b])};i(0,o.len,-.02,-.02,r),i(0,d,r),i(d+f,c,r),i(c+f,o.len,r);for(const u of[d,c]){const h=u+f;e.stucco.quad(t(u,r,p),t(u,r),t(u,n),t(u,n,p)),e.stucco.quad(t(h,r),t(h,r,p),t(h,n,p),t(h,n)),a(e.painted,u,h,p,.018,r-.036,r),e.painted.quad(t(u,r-.036),t(u,r-.036,.018),t(h,r-.036,.018),t(h,r-.036));const v=M=>n+4*l*M*(1-M);for(let M=0;M<12;M++){const z=u+f*M/12,k=u+f*(M+1)/12,A=v(M/12),P=v((M+1)/12);i(z,k,A,P),e.stucco.quad(t(z,A,p),t(z,A),t(k,P),t(k,P,p)),e.timberDark.quad(t(k,n-.04,p),t(z,n-.04,p),t(z,A,p),t(k,P,p))}e.glass.quad(t(h,r,p),t(u,r,p),t(u,n-.04,p),t(h,n-.04,p)),a(e.timberDark,u,h,p,-.08,n-.055,n-.024),e.timberDark.quad(t(u,n-.055,p),t(u,n-.055,-.08),t(h,n-.055,-.08),t(h,n-.055,p));for(const M of[u,h-.032])a(e.timberDark,M,M+.032,p,-.08,r,n-.055);const g=s?.385:.345,b=r+.014,w=n-.059;for(const M of[!1,!0]){const z=!s&&M&&u===d?80*Math.PI/180:0,k=Math.cos(z),A=Math.sin(z),P=M?h-.033-g*k:u+.033,S=-.073+g*A,T=(C,le,me)=>t(P+C*k+me*A,le,S-C*A+me*k),[$,,F]=T(0,0,0),se=Do({p:[$,F],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),H=M?h-.033:u+.033;for(const C of[b+.12,w-.17])a(e.ironB,H-.011,H+.011,-.092,-.052,C,C+.05);const W=.036,ae=(C,le,me,Ae)=>{se(e.timber,C,le,-.019,.019,me,Ae),e.timber.quad(T(C,me,-.019),T(C,me,.019),T(le,me,.019),T(le,me,-.019))};ae(0,W,b,w),ae(g-W,g,b,w);const de=(b+w)/2,ce=s?21:11;for(const[C,le]of[[b,b+.05],[de-.03,de+.03],[w-.05,w]])ae(W,g-W,C,le);for(const C of[b+.05,de+.03])for(let le=0;le<ce;le++){const me=C+.003+le*(s?.0425:.041),Ae=W,Le=g-W;e.timber.quad(T(Le,me,.015),T(Ae,me,.015),T(Ae,me+.032,-.014),T(Le,me+.032,-.014)),e.timberDark.quad(T(Ae,me,.015),T(Le,me,.015),T(Le,me+.026,-.014),T(Ae,me+.026,-.014)),e.timberDark.quad(T(Ae,me+.026,-.014),T(Le,me+.026,-.014),T(Le,me+.032,-.014),T(Ae,me+.032,-.014))}}}}function t3(e,o){const s=Do(o),a=(w,M,z)=>[o.p[0]+w*o.d[0]+z*o.n[0],M,o.p[1]+w*o.d[1]+z*o.n[1]],t=(w,M,z,k,A,P,S)=>{s(w,M,z,k,A,P,S),w.quad(a(M,P,k),a(M,P,A),a(z,P,A),a(z,P,k))},r=2.96,n=5.16,l=o.len-.095,p=w=>o.len-.126*w,f=(w,M,z)=>{const k=W=>[a(0,W,0),a(o.len,W,0),a(p(.945),W,.945),a(0,W,.945)],[A,P,S,T]=k(M),[$,F,se,H]=k(z);w.quad(A,T,S,P),w.quad($,F,se,H),w.quad(S,T,H,se),w.quad(T,A,$,H),w.quad(P,S,se,F)};f(e.painted,r-.17,r-.025),f(e.terra,r-.025,r),t(e.timberDark,0,l,.77,.895,n,n+.105),t(e.painted,0,l,.79,.946,n+.105,n+.21),t(e.painted,0,l,.93,.967,n+.116,n+.139);const d=[.19,1.31,2.52,l-.19];for(const w of d){t(e.timber,w-.05,w+.05,.78,.88,r,n-.068);for(const[M,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,w-z,w+z,.763,.895,n+M,n+Math.min(0,M+.025))}const c=(w,M)=>{t(e.timber,w,M,.803,.863,r+.845,r+.89),t(e.timber,w,M,.807,.859,r+.055,r+.09);const z=Math.ceil((M-w)/.115);for(let k=1;k<z;k++){const A=w+(M-w)*k/z;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let i=0;for(const w of d)c(i,w-.05),i=w+.05;c(i,l);const u=.99,h=o.H-.09,v=n+.21,g=w=>a(w*o.len/p(u),h-.085,0),b=w=>a(w,v-.085,u);e.soffit.quad(g(0),b(0),b(p(u)),g(p(u)));for(let w=0;w<17;w++){const M=p(u)/17,z=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(w+k/6)*M,P=(w+(k+1)/6)*M,S=z(k),T=z(k+1),$=a(A*o.len/p(u),h+S,0),F=a(P*o.len/p(u),h+T,0),se=a(P,v+T,u),H=a(A,v+S,u);e.eaveClay.quad($,F,se,H);const W=a(A,v+S-.032,u),ae=a(P,v+T-.032,u);e.eaveClay.quad(ae,W,H,se),e.painted.quad(b(P),b(A),W,ae),!w&&!k&&e.painted.quad(b(A),g(A),$,H),w===16&&k===5&&e.painted.quad(g(P),b(P),se,F)}}}function o3(e,o,s){const a=Do(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),n=t/r,l=Fr.some(({facade:f})=>[o.p,o.q].every(([d,c])=>f.some(([i,u])=>Math.hypot(d-i,c-u)<.001))),p=o.H>4.5;for(let f=0;f<r;f++){const d=n*(f+.5),c=s(),i=c<.62&&s()<.55;if(!l&&c<.62?(Zo(e,a,d,.8,1,2),i?(ro(e,a,d-.41,d-.01,1.01,1.99,.03,e.shutterG),ro(e,a,d+.01,d+.41,1.01,1.99,.03,e.shutterG)):(ro(e,a,d-.98,d-.56,1.01,1.99,0,e.shutterG),ro(e,a,d+.56,d+.98,1.01,1.99,0,e.shutterG))):!l&&c<.8&&(Zo(e,a,d,.5,1.45,1.95),qa(e,a,d,.5,1.45,1.95,.1)),p&&s()<.85){const u=s()<.5;Mi(o.p,o.q)||(Zo(e,a,d,.8,3.55,4.75),u?(ro(e,a,d-.98,d-.56,3.56,4.74,0,e.shutterG),ro(e,a,d+.56,d+.98,3.56,4.74,0,e.shutterG)):(ro(e,a,d-.41,d-.01,3.56,4.74,.03,e.timber),ro(e,a,d+.01,d+.41,3.56,4.74,.03,e.timber)))}s()<.3&&yi(e,a,d+.9,.3)}t>3&&s()<.6&&I1(e,a,t-.25,o.H)}function s3(e,o,s,a,t){e.stucco.obox(o,s,1,0,.6,.48,a,a+t),e.painted.obox(o,s,1,0,.7,.58,a+t,a+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,a+t+.06,a+t+.3);e.terra.obox(o,s,1,0,.8,.66,a+t+.3,a+t+.36),e.roof.obox(o,s,1,0,.74,.6,a+t+.36,a+t+.44)}function n3(e,o,s,a){Zo(e,o,s,.85,a+.1,a+2.15),o(e.painted,s-.85,s+.85,0,.55,a-.1,a),o(e.ironB,s-.85,s+.85,.5,.54,a+.92,a+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,a,a+.93);o(e.ironB,s-.86,s-.84,0,.54,a+.92,a+.96),o(e.ironB,s+.84,s+.86,0,.54,a+.92,a+.96)}function a3(e,o,s,a,t,r){o(e.ironB,s-.015,s+.015,0,.26,a+.33,a+.36),o(e.ironB,s-.04,s+.04,0,.02,a+.2,a+.42),o(e.lantern,s-.07,s+.07,.17,.31,a,a+.28),o(e.ironB,s-.095,s+.095,.145,.335,a+.28,a+.33),o(e.ironB,s-.05,s+.05,.19,.29,a+.33,a+.38),o(e.ironB,s-.08,s+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*s+r.n[0]*.24,l=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:n,y:a+.14,z:l,hanging:!1})}function r3(e,o,s,a,t,r){const{at:n,y:l}=ba.lamp,p=l-.12,f=l+.27,d=Do(o),c=(P,S,T)=>[o.p[0]+o.d[0]*(n+P)+o.n[0]*S,T,o.p[1]+o.d[1]*(n+P)+o.n[1]*S],[i,,u]=c(0,r,p);d(e.ironB,n-.05,n+.05,0,.025,p-.32,p-.035),d(e.ironB,n-.014,n+.014,.022,r+.012,p-.109,p-.085);const h=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,S])=>new N(...c(0,P,p+S)));W0.push(new Js(new Ws(h),24,.011,6,!1)),W0.push(Lo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,p-.104,u));const v=new Ut,g=(P,S)=>[c(-P,r-P,S),c(P,r-P,S),c(P,r+P,S),c(-P,r+P,S)],b=g(.079,p),w=g(.142,f),M=g(.167,f+.03),z=g(.063,f+.164);for(let P=0;P<4;P++){const S=(P+1)%4;v.quad(b[P],b[S],w[S],w[P]),e.ironB.quad(M[P],M[S],z[S],z[P]);const T=new _r(new N(...b[P]),new N(...w[P]));W0.push(new Js(T,1,.012,6,!1))}for(const[P,S,T]of[[.092,p-.026,p],[.17,f,f+.03],[.066,f+.164,f+.195]])d(e.ironB,n-P,n+P,r-P,r+P,S,T);W0.push(Lo([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,f+.195,u));const k=new t0(v.build(),n0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new t0(Lo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,p,u,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:i,y:p+.11,z:u,hanging:!1})}const i3=lc.fronts.filter(e=>e.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(e.id));function T1({p:e,q:o}){return e[0]===-174.06&&e[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function c3(e){return e.p[0]===-184.28&&e.p[1]===9.32&&e.q[0]===-187.71&&e.q[1]===11.38}function zi(e,o,s,a){const t=(r,n)=>new N(e.p[0]+e.d[0]*(o+r)+e.n[0]*a,s+n,e.p[1]+e.d[1]*(o+r)+e.n[1]*a);for(const r of[-1,1]){const n=t(.049*r,0),l=new Ws([t(0,-.094),n,t(0,.094)]);W0.push(new Js(l,2,.008,6,!1))}}function l3(e){return e.p[0]===-191.19&&e.p[1]===14.76&&e.q[0]===-193.54&&e.q[1]===16.05}function h3(e,o,s){const a=uo,t=a+2.035,r=.6,n=.495,l=.58,p=(c,i,u)=>[o.p[0]+c*o.d[0]+i*o.n[0],u,o.p[1]+c*o.d[1]+i*o.n[1]],f=(c,i,u,h,v)=>e.painted.quad(p(c,u,v),p(c,h,v),p(i,h,v),p(i,u,v)),d=e.timberDark.seed;for(const c of[.4,2.3]){const i=Math.min(Math.max(c,r),o.len-r);e.timberDark.seed=11,s(e.timberDark,i-n,i+n,-.006,.028,a,t),e.timberDark.seed=10;for(const h of[-1,1]){const v=i+h*n*.5;ro(e,s,v-n*.5+.004,v+n*.5-.004,a+.024,t-.018,.026,e.timberDark),s(e.timberDark,v-.242,v+.242,.058,.069,a+.87,a+.928);const g=i+h*(n+l)*.5;s(e.painted,g-.0425,g+.0425,-.006,.11,a,t+.075)}s(e.painted,i-l,i+l,-.006,.132,a,a+.025);const u=h=>t-.105*((h-i)/n)**2;for(let h=0;h<16;h++){const v=i-n+h*n/8,g=v+n/8,b=u(v),w=u(g);e.painted.quad(p(g,.11,w),p(v,.11,b),p(v,.11,t+.075),p(g,.11,t+.075)),e.painted.quad(p(g,.11,w),p(g,0,w),p(v,0,b),p(v,.11,b))}s(e.painted,i-l,i+l,-.006,.145,t+.075,t+.115),f(i-l,i+l,.11,.145,t+.075)}e.timberDark.seed=d}const q1=Vn.find(e=>e.id==="6165501UF1366N_part5").ring,za=q1.slice(38,42),Ks=Vn.find(e=>e.id==="6165501UF1366N_part1").ring.slice(3),Ga=(e,o)=>e[0]===o[0]&&e[1]===o[1];function f3(e){for(let o=32;o<=36;o++)if(Ga(e.p,q1[o])&&Ga(e.q,q1[o+1]))return!0;return!1}const ki=3.26;function d3(e,o){const s=ki,a=s+.14,t=(W,ae)=>{const de=Math.hypot(ae[0]-W[0],ae[1]-W[1]),ce=[(ae[0]-W[0])/de,(ae[1]-W[1])/de],C=[ce[1],-ce[0]];return{p:W,q:ae,d:ce,n:C,len:de,H:o,kind:"pool"}},[r,n,l,p]=za;for(const W of[t(r,n),t(n,l),t(l,p)])e.stucco.quad([W.q[0],s,W.q[1]],[W.p[0],s,W.p[1]],[W.p[0],o,W.p[1]],[W.q[0],o,W.q[1]]),G1(e,W);const f=t(n,l),d=Do(f),c=(W,ae)=>[n[0]+W*f.d[0]+ae*f.n[0],n[1]+W*f.d[1]+ae*f.n[1]],i=(W,ae,de)=>{const[ce,C]=c(W,ae);return[ce,de,C]},u=(W,ae,de,ce,C,le)=>W.quad(i(ae,ce,le),i(ae,C,le),i(de,C,le),i(de,ce,le)),h=[r,n,l,p,c(4.18,1.94),c(.045,1.94)];e.painted.horizontal(h,s,!1),e.terra.horizontal(h,a);for(let W=3;W<h.length;W++){const[ae,de]=h[W],[ce,C]=h[(W+1)%h.length];e.painted.quad([ae,s,de],[ce,s,C],[ce,a,C],[ae,a,de])}const v=(W,ae,de,ce,C)=>{const le=(Xe,Ct,h0,m0)=>[[Xe-.036,h0],[Xe+.036,h0],[Xe+.036,m0],[Xe-.036,m0]].map(([w0,A0])=>[W.p[0]+w0*W.d[0]+A0*W.n[0],Ct,W.p[1]+w0*W.d[1]+A0*W.n[1]]),me=le(ae,s-.72,ce+.021,ce+.067),Ae=le(de,s,C-.021,C),Le=e.timberDark,pt=le(ae,s-.774,ce,ce+.067);Do(W)(Le,ae-.036,ae+.036,ce,ce+.067,s-.774,s-.72),Le.quad(pt[0],pt[3],pt[2],pt[1]),Le.quad(me[0],me[3],me[2],me[1]),Le.quad(Ae[0],Ae[1],Ae[2],Ae[3]);for(let Xe=0;Xe<4;Xe++){const Ct=(Xe+1)%4;Le.quad(me[Xe],me[Ct],Ae[Ct],Ae[Xe])}};v(t(Ks[1],Ks[2]),.0625,.306,.11,.173),v(t(Ks[2],Ks[3]),1.24,1.046,0,.203),d(e.eaveClay,.045,4.18,1.936,1.965,a-.024,a+.021),u(e.eaveClay,.045,4.18,1.936,1.965,a-.024);for(const W of[1,2.8]){const ae=a+2.04;d(e.timberDark,W-.47,W+.47,-.003,.027,a,ae);for(const de of[-1,1]){const ce=W+.235*de;ro(e,d,ce-.231,ce+.231,a+.015,ae-.012,.026,e.timberDark),d(e.timberDark,ce-.23,ce+.23,.059,.072,a+.86,a+.919);const C=W+de*.5;d(e.painted,C-.03,C+.03,0,.081,a,ae+.06)}d(e.painted,W-.47,W+.47,0,.081,ae,ae+.06),u(e.painted,W-.47,W+.47,.027,.081,ae)}const g=[.3,2,3.81],b=1.82,w=a+2.08,M=a+2.7,z=a+2.22,k=2.06,A=W=>M+(z-M)*W/k,P=a+.055,S=a+.83;for(const W of g)d(e.timberDark,W-.053,W+.053,b-.053,b+.053,a,w);const T=(W,ae,de,ce)=>{for(const C of[P,S])d(e.timberDark,W,ae,de,ce,C,C+.053),u(e.timberDark,W,ae,de,ce,C);for(let C=1;C<=9;C++){const le=ce-de>ae-W?(W+ae)/2:W+(ae-W)*C/10,me=ce-de>ae-W?de+(ce-de)*C/10:(de+ce)/2;d(e.timberDark,le-.019,le+.019,me-.019,me+.019,P+.053,S)}};for(let W=1;W<g.length;W++)T(g[W-1]+.053,g[W]-.053,b-.032,b+.032);for(const W of[g[0],g[2]])T(W-.032,W+.032,0,b-.053);const $=.18,F=3.96,se=W=>A(W)-.08,H=(W,ae,de,ce,C,le,me)=>{const Ae=[[ae,ce],[de,ce],[de,C],[ae,C]],Le=Ae.map(([Ct,h0])=>i(Ct,h0,le(h0))),pt=Ae.map(([Ct,h0])=>i(Ct,h0,me(h0)));W===e.roof&&e.roof.quad(Le[0],Le[1],Le[2],Le[3]);const Xe=W===e.roof?e.painted:W;Xe.quad(pt[0],pt[3],pt[2],pt[1]);for(let Ct=0;Ct<4;Ct++){const h0=(Ct+1)%4;Xe.quad(pt[Ct],pt[h0],Le[h0],Le[Ct])}};H(e.roof,$,F,0,k,A,se),H(e.timberDark,$,F,b-.07,b+.07,se,()=>w);for(let W=0;W<7;W++){const ae=g[0]+(g[2]-g[0])*W/6,de=ce=>se(ce)-.082;H(e.timber,ae-.043,ae+.043,0,b-.07,se,de),H(e.timber,ae-.043,ae+.043,b+.07,k-.018,se,de)}for(let W=0;W<18;W++){const ae=$+(W+.5)*.21,de=k+.096+.008*Math.sin(4.1*W),ce=(C,le,me=0)=>{const Ae=Math.PI*C/8;return i(ae-(.098-me)*Math.cos(Ae),le,A(le)-.012+(.089-me)*Math.sin(Ae))};for(let C=0;C<8;C++){const le=ce(C,de),me=ce(C+1,de),Ae=ce(C,de,.021),Le=ce(C+1,de,.021),pt=k-.25;e.eaveClay.quad(ce(C,pt),ce(C+1,pt),me,le),e.eaveClay.quad(Ae,Le,ce(C+1,pt,.021),ce(C,pt,.021)),e.eaveClay.quad(le,me,Le,Ae),e.eaveClay.quad(ce(C,pt,.021),ce(C+1,pt,.021),ce(C+1,pt),ce(C,pt))}for(const C of[0,8]){const le=ce(C,de),me=ce(C,de,.021),Ae=ce(C,k),Le=ce(C,k,.021);C===0?e.eaveClay.quad(Ae,le,me,Le):e.eaveClay.quad(Le,me,le,Ae)}}}function $a(e){return e.p[0]===-189.03&&e.p[1]===12.63&&e.q[0]===-191.57&&e.q[1]===14.07}function p3(e,o,s,a){const t=uo,r=2.91,n=.715,l=.935,p=(i,u,h)=>[o.p[0]+o.d[0]*(a+i)+o.n[0]*u,h,o.p[1]+o.d[1]*(a+i)+o.n[1]*u],f=e.timberDark.seed;e.timberDark.seed=11,s(e.timberDark,a-n,a+n,-.006,.028,t,r),e.timberDark.seed=10;for(let i=0;i<4;i++){const u=a-n+i*n/2;ro(e,s,u+.004,u+n/2-.004,t+.018,r-.004,.026,e.timberDark),s(e.timberDark,u+.004,u+n/2-.004,.059,.069,t+.86,t+.917)}e.timberDark.seed=f;for(const i of[-1,1]){const u=a+i*n,h=a+i*l;s(e.painted,Math.min(u,h),Math.max(u,h),-.006,.345,t,3)}const d=i=>r-.1*(i/n)**2;for(let i=0;i<16;i++){const u=n*(i/8-1),h=n*((i+1)/8-1),v=d(u),g=d(h);e.painted.quad(p(h,.345,g),p(u,.345,v),p(u,.345,3),p(h,.345,3)),e.painted.quad(p(h,.345,g),p(h,0,g),p(u,0,v),p(u,.345,v))}const c=(i,u,h,v)=>{s(e.painted,a-i,a+i,0,u,h,v),e.painted.quad(p(-i,0,h),p(-i,u,h),p(i,u,h),p(i,0,h))};c(1.04,.915,3,3.105),c(1.165,1.018,3.105,3.18)}function u3(e,o,s,a){if(!$a(o))return;const t=3.4,r=5.45;s(e.timberDark,a-.424,a+.424,.016,.039,t,r);for(const i of[-1,1]){const u=a+i*.212;ro(e,s,u-.206,u+.206,t+.008,r-.006,.038,e.timberDark),s(e.timberDark,u-.204,u+.204,.071,.081,t+1.29,t+1.35)}const n=(i,u,h)=>[o.p[0]+o.d[0]*(a+i)+o.n[0]*h,u,o.p[1]+o.d[1]*(a+i)+o.n[1]*h],l=i=>r-.092*(i/.425)**2;for(let i=0;i<13;i++){const u=.85*(i/13-.5),h=.85*((i+1)/13-.5),v=l(u),g=l(h);e.painted.quad(n(h,g,.17),n(u,v,.17),n(u,r,.17),n(h,r,.17)),e.painted.quad(n(h,g,.17),n(h,g,0),n(u,v,0),n(u,v,.17))}const p=(i,u,h,v)=>{s(e.painted,a-i,a+i,0,u,h,v),e.painted.quad(n(-i,h,0),n(-i,h,u),n(i,h,u),n(i,h,0))};p(.61,.25,r+.17,r+.228),p(.533,.182,r+.228,r+.352),p(.688,.32,r+.352,r+.422);const f=(i,u,h)=>[n(-i,h,0),n(i,h,0),n(i,h,u),n(-i,h,u)],d=f(.56,.226,r+.422),c=f(.406,.136,r+.623);for(let i=1;i<4;i++){const u=(i+1)%4;e.painted.quad(d[i],d[u],c[u],c[i])}e.painted.quad(c[0],c[1],c[2],c[3]),s(e.painted,a-.95,a+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)zi(o,a-.91+i*.12,3.755,.91)}function m3(e,o){const s=yo.awnings.find(c=>c.id==="np-awning-blue-stripes"),a=Do(o),t=o.len/2,r=o.len*75/328,n=(c,i,u)=>[o.p[0]+o.d[0]*c+o.n[0]*i,u,o.p[1]+o.d[1]*c+o.n[1]*i],l=uo,p=l+s.height+s.drop,f=p+.17,d=Math.min(o.H-.35,5.54);for(const[c,i]of[[l,p-.44],[f,d]]){a(e.timberDark,t-r,t+r,-.01,.024,c,i+.105);for(let b=0;b<4;b++){const w=t-r+b*r/2;ro(e,a,w+.005,w+r/2-.005,c,i,.022)}for(const b of[-1,1]){const w=t+b*(r+.105);a(e.painted,w-.105,w+.105,-.01,.155,c,i+.12)}const u=r+.21,h=b=>i+.095*(1-((b-t)/u)**2),v=c===f?.32:.21,g=c===f?.224:.2;for(let b=0;b<16;b++){const w=t-u+b*u/8,M=w+u/8,z=h(w),k=h(M),A=e.painted;A.quad(n(M,.16,k),n(w,.16,z),n(w,.16,z+.15),n(M,.16,k+.15)),A.quad(n(M,.16,k),n(M,0,k),n(w,0,z),n(w,.16,z)),A.quad(n(M,v,k+.15),n(w,v,z+.15),n(w,v,z+g),n(M,v,k+g)),A.quad(n(M,v,k+g),n(w,v,z+g),n(w,0,z+g),n(M,0,k+g)),A.quad(n(M,v,k+.15),n(M,.16,k+.15),n(w,.16,z+.15),n(w,v,z+.15))}for(const b of[-1,1]){const w=t+b*u;if(c===f){const M=(z,k,A)=>{const[P,S]=b>0?[0,z]:[z,0];e.painted.quad(n(w,P,k),n(w,S,k),n(w,S,A),n(w,P,A))};M(.16,i,i+.15),M(v,i+.15,i+g)}else a(e.painted,w-.006,w+.006,0,.21,i,i+.2)}}a(e.painted,t-r-.26,t+r+.26,-.01,.275,f-.1,f);for(const c of[f+.06,f+.76]){a(e.ironB,t-r-.08,t+r+.08,.215,.242,c,c+.026);for(const i of[-1,1]){const u=t+i*(r+.07);a(e.ironB,u-.012,u+.012,.14,.24,c,c+.026)}}for(let c=-8;c<=8;c++){const i=t+c*r/8;a(e.ironB,i-.009,i+.009,.219,.237,f,f+.78),c%2===0&&Math.abs(c)<8&&zi(o,i,f+.39,.228)}}function v3(e){const o=yo.arches.find(z=>z.id==="np-alley-arch"),[s,a]=o.from,[t,r]=o.to,n=Math.hypot(t-s,r-a),l=n/2,p=o.depth/2,f=(t-s)/n,d=(r-a)/n,c=(l*l+o.rise*o.rise)/(2*o.rise),i=z=>o.height+o.rise-c+Math.sqrt(c*c-z*z),u=(f*(-184.11-t)+d*(4.2-r))/(-d*(-184.11-t)+f*(4.2-r)),h=z=>Math.max(-p,(z-l+.002)/u),v=(z,k,A)=>[s+f*(z+l)-d*k,A,a+d*(z+l)+f*k],g=e.painted,b=z=>[v(z,h(z),i(z)),v(z,p,i(z)),v(z,p,i(z)-.04),v(z,h(z),i(z)-.04)],w=Array.from({length:33},(z,k)=>n*k/32-l);w.push(l-.002-p*u),w.sort((z,k)=>z-k);let M=b(-l);g.quad(M[3],M[2],M[1],M[0]);for(const z of w.slice(1)){const k=b(z);for(let A=0;A<4;A++){const P=(A+1)%4;g.quad(M[A],M[P],k[P],k[A])}M=k}g.quad(M[0],M[1],M[2],M[3]);for(const z of[-1,1]){const k=z*(l-.05),A=.037,P=[[-A,-A],[-A,A],[A,A],[A,-A]],S=P.map(([$,F])=>v(k+$,F,-.03)),T=P.map(([$,F])=>v(k+$,F,i(k+$)-.035));for(let $=0;$<4;$++){const F=($+1)%4;g.quad(S[$],S[F],T[F],T[$])}g.quad(T[0],T[1],T[2],T[3])}}function yr(e,o=!1){const s=o?"np-awning-blue-stripes":"np-awning-grey",a=yo.awnings.find(b=>b.id===s),[t,r]=a.wall,n=Math.hypot(r[0]-t[0],r[1]-t[1]),l=[(r[0]-t[0])/n,(r[1]-t[1])/n],p=a.out,f=Do({p:t,d:l,n:p}),d=o?a.depth:Math.min(1.85,a.depth),c=(o?uo:1.22-.82)+a.height+a.drop,i=c-a.drop*d/a.depth,u=new Ut,h=(b,w,M)=>[t[0]+l[0]*b+p[0]*w,M,t[1]+l[1]*b+p[1]*w],v=h(0,d,i),g=h(n,d,i);u.quad(v,g,h(n,0,c),h(0,0,c)),u.quad(h(0,d,i-.22),h(n,d,i-.22),g,v),f(e.painted,0,n,-.018,.065,c-.055,c+.028),f(e.painted,0,n,d-.072,d+.008,i-.04,i+.02);for(const b of[.06,n-.06])f(e.ironB,b-.014,b+.014,-.01,.046,i-.04,c),f(e.ironB,b-.014,b+.014,.045,d-.06,i-.035,i-.008);return u}function Si(e,o,s,a,t,r,n,l){for(const h of[s,a-.05])o(l,h,h+.05,n,n+.035,t,r);for(const h of[t,r-.06])o(l,s+.05,a-.05,n,n+.035,h,h+.06);const p=e.d[0]*e.n[1]-e.d[1]*e.n[0]>0,f=s+.046,d=a-.046,c=(h,v,g)=>[e.p[0]+h*e.d[0]+(n+v)*e.n[0],g,e.p[1]+h*e.d[1]+(n+v)*e.n[1]],i=Math.round((r-t-.12)/.055),u=(r-t-.12)/i;for(let h=0;h<i;h++){const v=t+.06+h*u,g=[[.033,v],[.011,v+u],[.002,v+u],[.024,v]];for(let b=0;b<4;b++){const[w,M]=g[b],[z,k]=g[(b+1)%4],A=p?f:d,P=p?d:f;l.quad(c(A,w,M),c(P,w,M),c(P,z,k),c(A,z,k))}}}function g3(e,o,s){const[a,t]=yo.awnings.find(f=>f.id==="np-awning-grey").wall,r=((a[0]+t[0])*.5-o.p[0])*o.d[0]+((a[1]+t[1])*.5-o.p[1])*o.d[1],n=Math.hypot(a[0]-t[0],a[1]-t[1])*.3,l=kn,p=l+2.21;s(e.glass,r-n,r+n,-.01,.012,l,p),s(e.timberDark,r-.028,r+.028,.008,.052,l,p),s(e.timberDark,r-n,r+n,.008,.05,l,l+.095),s(e.timberDark,r-n,r+n,.008,.05,p-.074,p),s(e.painted,r-n-.08,r+n+.08,-.008,.135,l,l+.031),s(e.painted,r-n-.08,r+n+.08,-.008,.118,p,p+.093);for(const f of[-1,1]){const d=r+f*n;s(e.timberDark,d-.04,d+.04,-.008,.077,l+.03,p);const c=d-f*.05;s(e.timber,c-.012,c+.012,.01,.038,l+.095,p-.074),s(e.timberDark,c-.009,c+.009,.037,.048,l+.095,p-.074);const i=d+f*.23;s(e.timberDark,i-.184,i+.184,-.008,.023,l+.05,p-.02),Si(o,s,i-.184,i+.184,l+.05,p-.02,.022,e.timber);for(const u of[l+.26,p-.26])s(e.ironB,d-.054,d+.054,.036,.086,u,u+.047)}}function w3(e,o,s,a,t){const r=n=>{const l=n.map(([u,h,v])=>{const g=(b,w)=>[o.p[0]+o.d[0]*(s+b)+o.n[0]*w,u,o.p[1]+o.d[1]*(s+b)+o.n[1]*w];return[g(h,v),g(-h,v),g(-h,-.008),g(h,-.008)]}),p=e.painted,[f,d,c,i]=l[0];p.quad(i,c,d,f);for(let u=1;u<l.length;u++){const h=l[u-1],v=l[u];for(let g=0;g<3;g++)p.quad(h[g],h[g+1],v[g+1],v[g])}p.quad(...l[l.length-1])};r([[a-.45,1.18,.29],[a-.405,1.18,.29],[a-.37,1.105,.18],[a-.27,1.105,.18],[a-.24,1.18,.295],[a-.19,1.18,.295],[a-.16,1.105,.18],[a-.095,1.105,.18],[a-.035,1.21,.335],[a+.009,1.21,.335]]),r([[t+.17,.59,.108],[t+.29,.59,.108],[t+.34,.71,.285],[t+.39,.71,.285],[t+.42,.6,.165],[t+.6,.43,.085]])}function x3(e,o,s,a){const t=Do(o),r=o.len;if(r<1.4)return;const n=(o.p[0]+o.q[0])/2,l=(o.p[1]+o.q[1])/2,p=i3.some(({box:[i,u,h,v],facing:g})=>n>=i&&n<=h&&l>=u&&l<=v&&g[0]*o.n[0]+g[1]*o.n[1]>.5),f=Math.max(1,Math.floor((r-.6)/2.5)),d=r/f,c=o.H>4.5;for(let i=0;i<f;i++){const u=d*(i+.5),h=T1(o),v=i===0&&h?3.62:3.4,g=l3(o),b=o.kind==="pool"&&$a(o),w=h&&i===0||g||b?ho([...Object.values(e).map(k=>k.idx),yn,W0]):void 0,M=s();if(M<.42?(Zo(e,t,u,.95,.85,1.95),s()<.6&&(ro(e,t,u-.46,u-.01,.86,1.94,.008),ro(e,t,u+.01,u+.46,.86,1.94,.008)),qa(e,t,u,.95,.85,1.95,.26),s()<.5&&yi(e,t,u+.85,.32)):M<.62?Q2(e,t,u,s()<.5?1:1.4,s):M<.78&&(Zo(e,t,u,.6,1.25,1.85),qa(e,t,u,.6,1.25,1.85,.12)),o.kind==="pool"&&M<.78&&s()<.6&&!p&&!g){const k=Math.min(1,d*.42);K2(e,o,u-k,u+k,2.45,1.15)}w&&(w(),b?p3(e,o,t,u):g?h3(e,o,t):g3(e,o,t));const z=h||g?ho([...Object.values(e).map(k=>k.idx),yn,W0]):void 0;if(c&&o.kind==="pool"&&s()<.5)p?Zo(e,t,u,.85,v,5.45):Z2(e,o,u,3.3,Math.min(1.9,d*.8));else if(c){const k=s();if(k<.55){Zo(e,t,u,.9,3.55,4.85);const A=Mr(s)*1.3+.15,P=Mr(s)*1.3+.15;br(e,o,u-.58,.46,3.55,4.85,Math.PI-A,1),br(e,o,u+.58,.46,3.55,4.85,P,1)}else k<.75?p?Zo(e,t,u,.85,v,5.45):n3(e,t,u,3.3):k<.85&&(Zo(e,t,u,.9,3.55,4.85),ro(e,t,u-.46,u-.01,3.56,4.84,.06),ro(e,t,u+.01,u+.46,3.56,4.84,.06))}if(z==null||z(),c&&h&&i!==1){const k=i===0?r*39/355:.75,A=v+1.24;Zo(e,t,u,k*2,v,A);for(const P of[-1,1])if(i===0){for(const T of[0,1]){const $=u+P*(T*k/2+.006),F=u+P*((T+1)*k/2-.006);Si(o,t,Math.min($,F),Math.max($,F),v+.012,A-.005,.026,e.timberDark)}const S=u+P*k;t(e.timberDark,Math.min(u,S),Math.max(u,S),.056,.071,v+.58,v+.64)}else{const S=u+P*(k+.12),T=S+P*.32;t(e.timberDark,Math.min(S,T),Math.max(S,T),-.005,.012,v,A),ro(e,t,Math.min(S,T),Math.max(S,T),v,A,.012,e.timberDark)}i===2&&w3(e,o,u,v,A)}c&&o.kind==="pool"&&u3(e,o,t,u),i%3===1&&s()<.7&&a3(e,t,Math.min(r-.3,u+d*.5),2.25,a,o)}r>3&&s()<.75&&I1(e,t,.25,o.H),r>7&&s()<.5&&I1(e,t,r-.25,o.H)}function Mr(e){return e()}function G1(e,o){const s=Do(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function In(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,n=o.H-.06,l=(h,v)=>[o.p[0]+o.d[0]*h+o.n[0]*v,o.p[1]+o.d[1]*h+o.n[1]*v],p=l(-.05,.55),f=l(o.len+.05,.55),d=l(o.len+.05,-t),c=l(-.05,-t),i=Math.hypot(.55+t,r);e.roof.quadUV([p[0],n,p[1]],[f[0],n,f[1]],[d[0],n+r,d[1]],[c[0],n+r,c[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),e.soffit.quad([f[0],n-.05,f[1]],[p[0],n-.05,p[1]],[c[0],n+r-.05,c[1]],[d[0],n+r-.05,d[1]]),e.soffit.quad([p[0],n-.05,p[1]],[f[0],n-.05,f[1]],[d[0],n+r-.05,d[1]],[c[0],n+r-.05,c[1]]);const u=Do(o);for(let h=.18;h<o.len-.1;h+=.5)u(e.timberDark,h-.04,h+.04,0,.55-.12,n-.13,n-.05);u(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),u(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[h,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const b=new Eo(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(h+o.d[0]*g-o.n[0]*.028,n+.018,v+o.d[1]*g-o.n[1]*.028),hn.push(b)}}u(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,n+r),u(e.terra,-.06,o.len+.06,-t-.12,-t+.1,n+r-.02,n+r+.07),u(e.terra,-.06,o.len+.06,-t-.08,-t+.06,n+r+.07,n+r+.12);for(const h of[-.05,o.len+.05]){const v=l(h,.55),g=l(h,-t);e.stucco.quad([v[0],n-.05,v[1]],[g[0],n-.05,g[1]],[g[0],n+r-.03,g[1]],[v[0],n-.03,v[1]]),e.stucco.quad([v[0],n-.03,v[1]],[g[0],n+r-.03,g[1]],[g[0],n-.05,g[1]],[v[0],n-.05,v[1]])}}function Ls(e,o,s,a,t,r,n,l,p=r){const f=new as;f.moveTo(-s,a),f.lineTo(-r,a),f.lineTo(-r,n),f.absellipse(0,n,r,p,Math.PI,0,!0),f.lineTo(r,a),f.lineTo(s,a),f.lineTo(s,t),f.lineTo(-s,t),f.lineTo(-s,a);const d=new ms(f,{depth:l,bevelEnabled:!1,curveSegments:28}),[c,i]=oe(e,o,0),u=new O0().makeBasis(new N(e.az,0,-e.ax),new N(0,1,0),new N(e.ax,0,e.az));return u.setPosition(c,0,i),d.applyMatrix4(u),d}function $t(e,o,s,a,t,r,n,l){const[p,f]=oe(o,(s+a)/2,(t+r)/2);e.obox(p,f,o.ax,o.az,a-s,r-t,n,l)}function b3(e){const o=new Ut,s=new Fo;s.name="architecture";const a=new Ut,t={stucco:new Ut,painted:new Ut,glass:new Ut,timber:new Ut,timberDark:new Ut,ironG:new Ut,ironB:new Ut,terra:new Ut,eaveClay:new Ut,roof:new Ut,lantern:new Ut,ceramic:new Ut,rubber:new Ut,soffit:new Ut,pane:new Ut,awning:new Ut,shutterG:new Ut,coir:new Ut,hose:new Ut},r=[],n=[],l=[],p=[],f=z0(T0.origin,T0.along),d=[];W0=[],hn=[],yn=[];const c=Y2();for(const Z of Sc)c.push([Po(Z)]);const i=Vn.filter(Z=>!Z.passage||Z.passage==="Calle Elena covered walkway").map(Z=>[Po(Z.ring),...Z.holes.map(Po)]);let u=[];try{u=B1.difference(B1.union(i[0],...i.slice(1)),...c)}catch(Z){console.warn("pilot: clipping failed",Z),u=i.map(pe=>pe)}const h=(Z,pe)=>{for(const we of Vn)if(is(Z,pe,we.ring)){const Me=gs(we.id)/4294967296;return we.floors>=2?5.75+Me*.5:we.floors===1?3.15+Me*.3:2.6}return 5.9};for(const Z of u){const pe=Z[0];if(Math.abs(ya(pe))<1.5)continue;let we=0,Me=0;for(const be of pe)we+=be[0],Me+=be[1];we/=pe.length,Me/=pe.length;let We=h(we,Me);if(!is(we,Me,pe)){const be=pe[0],Fe=pe[1];We=h((be[0]+Fe[0])/2+.01,(be[1]+Fe[1])/2+.01)}t.stucco.seed=gs(String(we.toFixed(1)))%997/997;const ye=Se(gs(we.toFixed(1)+"/"+Me.toFixed(1)))()<.62,Ie=Z.map((be,Fe)=>{const ht=be.slice(0,-1),$e=ya(ht);return(Fe===0?$e>0:$e<0)?ht:ht.slice().reverse()}),et=Ie[0],ee=et.findIndex(be=>Ga(be,za[0])),ve=ee>=0&&[...Ks,za[3]].every((be,Fe)=>Ga(be,et[(ee+Fe)%et.length]));ve&&d3(t,We);for(const be of Ie)for(let Fe=0;Fe<be.length;Fe++){const ht=ve&&be===et&&(Fe-ee+be.length)%be.length<Ks.length,$e=ht?ki:We,Ye=be[Fe],Ee=be[(Fe+1)%be.length],Ce=Ee[0]-Ye[0],ot=Ee[1]-Ye[1],xt=Math.hypot(Ce,ot);if(xt<.05)continue;const jt=[Ce/xt,ot/xt],he=[jt[1],-jt[0]],[_e,Ge]=zt(to,(Ye[0]+Ee[0])/2,(Ye[1]+Ee[1])/2),ke=_e>-2&&_e<32&&Math.abs(Ge)<12?a:t.stucco,Te=Mi(Ye,Ee);Te?e3(t,{p:Ye,d:jt,n:he,len:xt,H:We},Te==="loggia"):ke.quad([Ee[0],-.02,Ee[1]],[Ye[0],-.02,Ye[1]],[Ye[0],$e,Ye[1]],[Ee[0],$e,Ee[1]],0,-.02);const Re=(Ye[0]+Ee[0])/2+he[0]*.5,He=(Ye[1]+Ee[1])/2+he[1]*.5;if(Pc(Re,He))continue;let Oe="back";for(const ut of Ho)_s(ut,Re,He).d<ut.front+.6&&(Oe="lane");Re>s0.x0&&Re<s0.x1&&He>s0.z0&&He<s0.z1&&(Oe="pool");{const ut=He>68?z1:M1,Ke=ut[0]-Re,rt=ut[1]-He,xe=Math.hypot(Ke,rt);Oe==="back"&&xe<30&&(Ke*he[0]+rt*he[1])/xe>.55&&xt>2.5&&(Oe="pool")}const st=Ao(wo[0],Re,He,.6)||Ao(wo[1],Re,He,.8)||Ao(wo[3],Re,He,.8);st&&(Oe="back");const vt=vc(Re,He)?ho([...Object.values(t).map(ut=>ut.idx),W0,hn,n,yn]):void 0,at={p:Ye,q:Ee,d:jt,n:he,len:xt,H:We,kind:Oe};let Mt=.2;{const ut=(Ye[0]+Ee[0])/2,Ke=(Ye[1]+Ee[1])/2;for(;Mt<8&&is(ut-he[0]*Mt,Ke-he[1]*Mt,pe);)Mt+=.2}if(Oe==="back"&&!st&&be===Ie[0]&&xt>2.4){const ut=(Ye[0]+Ee[0])/2+he[0]*1.6,Ke=(Ye[1]+Ee[1])/2+he[1]*1.6;let xe=ut>Wn.x0-12&&ut<Wn.x1+12&&Ke>Wn.z0-12&&Ke<Wn.z1+12&&!xr(u,ut,Ke);for(const je of wo)Ao(je,ut,Ke,.6)&&(xe=!1);xe&&o3(t,at,Se(gs("b"+Ye[0].toFixed(2)+","+Ye[1].toFixed(2))))}if(c3(at))m3(t,at),l.push({p:Ye,q:Ee,n:he,top:Math.min(We,3.2)});else if(Oe==="lane"||Oe==="pool"){const ut=Se(gs(Ye[0].toFixed(2)+","+Ye[1].toFixed(2)));x3(t,at,ut,n),ut()<.35&&xt>2&&l.push({p:Ye,q:Ee,n:he,top:Math.min(We,3.2),shadeHost:T1(at)})}ht||be!==Ie[0]||(T1(at)||f3(at)||$a(at)?G1(t,at):ye||Oe==="lane"||Oe==="pool"?xt>.8&&In(t,at,Mt/2-.05):Te==="loggia"?t3(t,at):xt>.3&&G1(t,at)),vt==null||vt()}if(ye&&Math.abs(ya(pe))>28&&is(we,Me,pe)){const be=Se(gs("ch"+we.toFixed(1))),Fe=we+(be()-.5)*1.5,ht=Me+(be()-.5)*1.5;is(Fe,ht,pe)&&s3(t,Fe,ht,We-.1,1.7+be()*.5)}try{const be=ve?za.slice(0,3).concat([...et.slice(ee),...et.slice(0,ee)].slice(Ks.length)):et;t.painted.horizontal(be,We,!0,void 0,Ie.slice(1))}catch{}}const v=Ue,g=6.15,b=Io;t.painted.horizontal(p0(v,0,b,-dt-.26,dt+.26),ls,!1),$t(t.stucco,v,0,b,-dt-.3,dt+.3,ls,g);const{risers:w,rampLength:M,rampAcross:z}=U0.level,k=(Z,pe,we,Me)=>{const We=p0(v,Z,pe,we,Me);for(let ye=0;ye<4;ye++){const[Ie,et]=We[ye],[ee,ve]=We[(ye+1)%4];t.terra.quad([Ie,0,et],[Ie,tt,et],[ee,tt,ve],[ee,0,ve])}t.terra.horizontal(We,0,!1)};k(w[2]+.04,b,-dt,z[0]),k(U0.level.rampLength,b,z[0],dt),k(C0.a0,C0.a1,-C0.hw,C0.hw);const A=tt/w.length;for(let Z=0;Z<2;Z++){const pe=w[Z];$t(t.painted,v,pe,w[Z+1],-dt,z[0],0,(Z+1)*A-.03),$t(t.terra,v,pe+.04,w[Z+1],-dt,z[0],(Z+1)*A-.03,(Z+1)*A),$t(t.painted,v,pe,pe+.04,-dt,z[0],(Z+1)*A-.03,(Z+1)*A+.004)}$t(t.painted,v,w[2],w[2]+.04,-dt,z[0],0,tt+.004);{const Z=z[0],pe=dt,we=oe(v,0,Z),Me=oe(v,0,pe),We=oe(v,M,Z),ye=oe(v,M,pe);t.rubber.quad([we[0],0,we[1]],[Me[0],0,Me[1]],[Me[0],.005,Me[1]],[we[0],.005,we[1]]),t.rubber.quad([we[0],.005,we[1]],[Me[0],.005,Me[1]],[ye[0],tt,ye[1]],[We[0],tt,We[1]]),t.painted.quad([we[0],0,we[1]],[We[0],0,We[1]],[We[0],tt,We[1]],[we[0],.005,we[1]])}const P=[],S=dt-.05;P.push(Ls(v,-.3,dt+.3,0,g,S,1.72,.3,S*xi)),P.push(Ls(v,b-.3,dt+.3,tt-.01,g,1.15,tt+1.42,.32));const T=new Set(P),$=(Z,pe)=>{const we=Z.map(([Me,We])=>oe(v,Me,We));t.painted.horizontal(we,pe,!1),t.painted.horizontal(we,pe+.08);for(let Me=0;Me<we.length;Me++){const[We,ye]=we[Me],[Ie,et]=we[(Me+1)%we.length];t.painted.quad([Ie,pe,et],[We,pe,ye],[We,pe+.08,ye],[Ie,pe+.08,et])}};for(const Z of[-1,1]){const pe=dt+.004,we=C0.hw+.004,Me=[[b-.36,1.11],[b+.08,1.11],[b+.08,we],[b+.016,we],[b+.016,1.154],[b-.296,1.154],[b-.296,pe],[b-.36,pe]];Z<0&&Me.reverse(),$(Me.map(([We,ye])=>[We,ye*Z]),tt+1.37)}$([[-.36,-dt-.3],[-.28,-dt-.296],[-.28,-dt+.046],[-.36,-dt+.05]],1.67);const F=C0;$t(t.stucco,v,F.a0,F.a1+.3,-F.hw-.3,-F.hw,0,3.4);const se=(Z,pe,we,Me,We,ye,Ie)=>{const et=We>0?Math.min(we,F.a1-.205):we;$t(Z,v,pe,et,F.hw-We,F.hw-Me,ye,Ie),ye>0&&Z.horizontal(p0(v,pe,et,F.hw-We,F.hw-Me),ye,!1)},H=.165;se(t.stucco,F.a0,F.a1+.3,-.3,-H,0,3.4);let W=F.a0;for(const[Z,pe,we,Me]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const We=Z-pe,ye=Z+pe;se(t.stucco,W,We,-H,0,0,3.4),se(t.terra,We,ye,-H,0,0,tt+.04);const Ie=new as;Ie.moveTo(-pe,we),Ie.quadraticCurveTo(0,we+2*Me,pe,we),Ie.lineTo(pe,3.4),Ie.lineTo(-pe,3.4),Ie.closePath();const et=new ms(Ie,{depth:H,bevelEnabled:!1,curveSegments:16}),[ee,ve]=oe(v,Z,F.hw);et.applyMatrix4(new O0().makeBasis(new N(v.ax,0,v.az),new N(0,1,0),new N(v.cx,0,v.cz)).setPosition(ee,0,ve)),P.push(et);for(let be=0;be<8;be++){const Fe=1.38+.084*be;se(t.ceramic,Z-.04,Z+.04,-H,-H+.012,Fe,Fe+.081)}W=ye}se(t.painted,11.4,12.16,0,.07,2.52,2.63),se(t.painted,11.36,12.17,0,.1,2.63,2.68),se(t.stucco,W,12.33,-H,0,0,3.4),se(t.stucco,12.71,F.a1+.3,-H,0,0,3.4),se(t.stucco,12.33,12.71,-H,0,0,.82),se(t.stucco,12.33,12.71,-H,0,2.46,3.4),se(t.timberDark,12.33,12.71,-H,-.12,.82,2.46),qa(t,se,12.52,.38,.85,2.43,.095,!0);const ae=Gn.opening/2+Gn.pierWidth/2,de=.075,ce=ae-Gn.pierWidth/2,C=(ce+de)/2,le=tt+2,me=le-tt-.06,Ae=me/2,Le=F.a1;for(const Z of[-ae,0,ae]){const pe=Z===0?de:Gn.pierWidth/2;$t(t.painted,v,Le-.13,Le+.13,Z-pe,Z+pe,tt,le),$t(t.painted,v,Le-.17,Le+.17,Z-pe-.04,Z+pe+.04,le-.055,le)}const pt=(Z,pe,we,Me,We,ye)=>{const Ie=et=>{const ee=Math.abs(et),ve=ee<Me?ee/Me:1+(ee-Me)/(we-Me);return We+ye*(.74-.26*Math.cos(ve*Math.PI))};for(const et of[!1,!0]){const ee=new as,ve=et?.36:.28;ee.moveTo(-we,et?Ie(-we)-.044:We);for(let $e=1;$e<=24;$e++){const Ye=we*($e/12-1);ee.lineTo(Ye,et?Ie(Ye)-.044:We)}for(let $e=24;$e>=0;$e--){const Ye=we*($e/12-1);ee.lineTo(Ye,Ie(Ye)-(et?0:.044))}ee.closePath();const be=new ms(ee,{depth:ve,bevelEnabled:!1}),[Fe,ht]=oe(v,Z-ve/2,pe);be.applyMatrix4(new O0().makeBasis(new N(-v.cx,0,-v.cz),new N(0,1,0),new N(v.ax,0,v.az)).setPosition(Fe,0,ht)),P.push(be)}};pt(Le,0,F.hw,C,le,.16);for(const Z of[-1,1]){const pe=Z*C,we=(ce-de)/2,Me=pe-.0425,We=pe+.0425,ye=le+.014;$t(t.ironB,v,Le-.151,Le-.138,Me,We,ye,ye+.08),t.ironB.horizontal(p0(v,Le-.151,Le-.138,Me,We),ye,!1);const Ie=(ve,be,Fe,ht)=>$t(t.ironB,v,Le-be,Le+be,pe+ve-be,pe+ve+be,tt+Fe,tt+ht);for(const ve of[-1,1]){Ie(ve*(we-.02),.019,.05,me);const be=ve*(we-.02)*.63;Ie(be,.011,.05,Ae-.042),Ie(be,.011,Ae+.042,me);const[Fe,ht]=oe(v,Le,pe+be),$e=new Ts(.045,.01,6,16);$e.rotateY(Math.atan2(-v.cz,v.cx)).translate(Fe,tt+Ae,ht),W0.push($e),Ie(ve*(we-.02)*.31,.009,.05,me);for(const Ye of[-1,1]){const Ee=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Ce,ot])=>{const[xt,jt]=oe(v,Le,pe+ve*Ce);return new N(xt,tt+Ae+Ye*ot,jt)});W0.push(new Js(new Ws(Ee),14,.007,5,!1))}}Ie(0,.01,.05,me);const et=pe+Z*(we-.02),ee=pe-Z*(we-.055);$t(t.ironB,v,Le-.041,Le+.029,ee-.05,ee+.05,tt+Ae-.15,tt+Ae+.025);for(const ve of[.17,me-.405]){$t(t.ironB,v,Le-.031,Le+.031,et-.049,et+.049,tt+ve,tt+ve+.045);const[be,Fe]=oe(v,Le-.028,et);W0.push(Lo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],be,tt+ve-.02,Fe,10))}for(const ve of[.05,me-.045])$t(t.ironB,v,Le-.034,Le+.034,pe-we,pe+we,tt+ve,tt+ve+.045)}const Xe=so,Ct=tt+2.25;for(const Z of[-1,1]){const pe=(We,ye,Ie,et,ee,ve,be)=>$t(We,v,ye,Ie,Z>0?et:-ee,Z>0?ee:-et,ve,be);pe(t.stucco,Xe.a0,Xe.a1+.3,Xe.hw,Xe.hw+.3,0,Ct),pe(t.painted,Xe.a0,Xe.a1+.3,Xe.hw-.04,Xe.hw+.34,Ct,Ct+.07),pe(t.painted,Xe.a0+.3,Xe.a1-.3,Xe.path,Xe.path+.1,tt,tt+.16);const we=oe(v,Z>0?Xe.a0+.4:Xe.a1-.4,Z*Xe.hw),Me=oe(v,Z>0?Xe.a1-.4:Xe.a0+.4,Z*Xe.hw);l.push({p:we,q:Me,n:[-v.cx*Z,-v.cz*Z],top:Ct+.05});for(let We=Xe.a0+.6;We<Xe.a1-.4;We+=.6){const[ye,Ie]=oe(v,We,Z*(Xe.path+Xe.hw)/2+Z*.05);p.push({x:ye,z:Ie,nx:v.cx*Z,nz:v.cz*Z,width:Xe.hw-Xe.path-.12,lane:"garden",s:We})}}for(const Z of[-1,1]){const pe=(We,ye,Ie,et,ee,ve,be)=>$t(We,v,ye,Ie,Z>0?et:-ee,Z>0?ee:-et,ve,be);pe(t.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,3.4,6.14),pe(t.painted,F.a0,F.a1+.32,F.hw-.025,F.hw+.32,6.14,6.22),pe(t.stucco,F.a1+.1,F.a1+.3,F.hw+.3,Xe.hw,0,6.14),pe(t.painted,F.a1+.08,F.a1+.32,F.hw+.32,Xe.hw,6.14,6.22),pe(t.stucco,Xe.a0,Xe.a1+.3,Xe.hw,Xe.hw+.3,Ct+.07,6.14),pe(t.painted,Xe.a0,Xe.a1+.3,Xe.hw-.025,Xe.hw+.32,6.14,6.22);const we=F.a1-(Z>0?.98:1.38),Me=Z>0?3.63:3.82;pe(t.timberDark,we-.44,we+.44,F.hw-.055,F.hw,Me,5.25);for(let We=0;We<2;We++){const ye=we-.395+.405*We;pe(t.shutterG,ye,ye+.385,F.hw-.071,F.hw-.055,Me+.04,5.21)}pe(t.terra,we-.5,we+.5,F.hw-.2,F.hw,Me-.065,Me),t.painted.horizontal(p0(v,we-.5,we+.5,Z*F.hw,Z*(F.hw-.2)),Me-.065,!1);for(let We=-4;We<=4;We++)pe(t.ironB,we+We*.11-.009,we+We*.11+.009,F.hw-.168,F.hw-.15,Me,Me+.88);pe(t.ironB,we-.46,we+.46,F.hw-.18,F.hw-.14,Me+.88,Me+.915);for(const We of[we-.46,we+.44])pe(t.ironB,We,We+.02,F.hw-.14,F.hw,Me+.88,Me+.915)}{const we=(Me,We,ye,Ie,et,ee)=>$t(Me,v,27.85-Ie,27.85+Ie,-.52+We,-.52+ye,et,ee);for(const Me of[-1,1]){const We=Me*.575;we(t.painted,Math.min(.99*Me,1.54*Me),Math.max(.99*Me,1.54*Me),.14,0,2.56);for(let ye=-3;ye<=3;ye++){const Ie=We+ye*.135;we(t.ironB,Ie-.013,Ie+.013,.017,.04,2.3)}for(const ye of[.04,2.26])we(t.ironB,We-.415,We+.415,.021,ye,ye+.04);if(Me<0)for(let ye=0;ye<6;ye++){const Ie=We-.405+ye*.135;$t(t.timber,v,27.85+.028,27.85+.075,-.52+Ie,-.52+Ie+.133,0,2.3)}}we(t.painted,-.16,.16,.14,0,2.3),we(t.painted,-.99,.99,.14,2.3,2.56),pt(27.85,-.52,1.27,.575,2.56,.16),$t(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),$t(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const h0=Vn.find(Z=>Z.id==="6265201UF1366N_part2");if(h0){const[Z,pe]=[...h0.ring].sort((Ye,Ee)=>zt(v,...Ye)[0]-zt(v,...Ee)[0]).slice(0,2).sort((Ye,Ee)=>zt(v,...Ye)[1]-zt(v,...Ee)[1]),we=pe[0]-Z[0],Me=pe[1]-Z[1],We=Math.hypot(we,Me),ye=We/2,Ie=z0([(Z[0]+pe[0])/2,(Z[1]+pe[1])/2],[Me,-we]),et=(Ye,Ee,Ce,ot,xt,jt,he)=>$t(Ye,Ie,Ee,Ce,ot,xt,jt,he),ee=2.17,ve=1.08,be=4.22,Fe=5.7,ht=6.06,$e=2.2;P.push(Ls(Ie,0,ye,0,be,ve,ee,.32)),et(t.stucco,.32,$e,-ye,ye,ee+ve,ht),t.soffit.horizontal(p0(Ie,.32,$e,-ve,ve),ee+ve,!1),et(t.painted,0,.32,-ye,ye,Fe,ht),et(t.painted,-.035,.32,-.083,.083,be,Fe),et(t.painted,-.055,0,-ye,ye,Fe,Fe+.07),et(t.painted,-.052,0,-ye,ye,be-.1,be),et(t.ironB,-.065,0,-.054,.054,3.55,3.92),et(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),et(t.pane,-.342,-.158,-.092,.092,3.51,3.83),et(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),et(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Ye of[-.092,.092])et(t.ironB,-.353,-.329,Ye-.012,Ye+.012,3.51,3.83);for(const Ye of[-1,1]){const Ee=(Ce,ot,xt,jt,he,_e,Ge)=>et(Ce,ot,xt,Ye>0?jt:-he,Ye>0?he:-jt,_e,Ge);Ee(t.stucco,.32,$e,ve,ye,0,ee+ve),Ee(t.painted,0,.32,ye-.16,ye,be,Fe),Ee(t.timberDark,.12,.32,.083,ye-.16,be,Fe);for(let Ce=0;Ce<3;Ce++){const ot=(ye-.3)/3,xt=.12+Ce*ot;if(Ce===2){Ee(t.timberDark,.065,.12,xt,xt+ot-.035,be+.06,Fe-.065);for(let jt=0;jt<18;jt++){const he=be+.092+.074*jt;Ee(t.timber,.043,.065,xt+.023,xt+ot-.058,he,he+.042)}}else Ee(t.glass,.1,.12,xt,xt+ot-.035,be+.06,Fe-.065);Ce<2&&Ee(t.timberDark,.085,.1,xt,xt+ot-.035,be+.67,be+.703)}}for(const Ye of[-1,1]){const Ee=Ye<0?-ye+.16:.083,Ce=Ye<0?-.083:ye-.16;et(t.painted,-.075,.12,Ee,Ce,be,be+.045),t.painted.horizontal(p0(Ie,-.075,0,Ee,Ce),be,!1)}for(let Ye=0;Ye<16;Ye++){const[Ee,Ce]=oe(Ie,-.589,(Ye-7.5)*We/16),ot=new Ts(.074,.012,5,9,Math.PI);ot.rotateY(Math.atan2(-Ie.cz,Ie.cx)).translate(Ee,ht-.081,Ce),hn.push(ot)}In(t,{p:pe,d:[-Ie.cx,-Ie.cz],n:[-Ie.ax,-Ie.az],len:We,H:ht},1.7)}$t(t.painted,v,Xe.a1-.032,Xe.a1+.232,-1.7,Xe.hw,Ct,Ct+.055),k(Xe.a0,Xe.a1+.3,-1.7,Xe.hw),$t(t.painted,v,Xe.a1,Xe.a1+.2,-1.7,Xe.hw,tt,Ct),l.push({p:oe(v,F.a0+.2,F.hw),q:oe(v,F.a1-.2,F.hw),n:[-v.cx,-v.cz],top:3.4}),l.push({p:oe(v,F.a1-.2,-F.hw),q:oe(v,F.a0+.2,-F.hw),n:[v.cx,v.cz],top:3.4});const m0=[],w0=[],A0=new Ut,E0=new Ut,L0=(Z,pe,we,Me)=>{const[We,ye]=oe(v,Z,pe),Ie=new N(-Math.sign(pe)*v.cx,0,-Math.sign(pe)*v.cz),et=new ws().setFromUnitVectors(new N(0,1,0),Ie),ee=Lo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);m0.push(ee.applyQuaternion(et).translate(We,tt+we,ye)),m0.push(new Fn(Me,14,10).translate(We+.045*Ie.x,tt+we,ye+.045*Ie.z))};for(const{side:Z,along:pe,width:we,height:Me,bays:We}of zn){const ye=($e,Ye,Ee,Ce,ot,xt,jt)=>$t($e,v,Ye,Ee,Z*dt-Math.max(Z*Ce,Z*ot),Z*dt-Math.min(Z*Ce,Z*ot),tt+xt,tt+jt),Ie=pe-we/2,et=pe+we/2,ee=6.55,ve=Qs/2,be=We[0]-ve,Fe=We[1]+ve;for(const[$e,Ye]of[[0,be],[We[0]+ve,Ie-.1],[et+.1,We[1]-ve],[Fe,ee-.44],[ee+.44,b]])if(Z<0&&$e===0){const Ee=w[1],Ce=Ye-.16,ot=-bn-.06;ye(t.painted,$e,Ee,ot,0,-tt,2.65),ye(t.painted,Ee,Ce,ot,-.18,-tt,2.65),ye(t.painted,Ce,Ye,ot,0,-tt,2.65),ye(t.painted,Ee,Ce,-.18,0,-tt,-.008),ye(t.terra,Ee,Ce,-.18,0,-.008,0)}else ye(t.painted,$e,Ye,-bn-.06,0,-tt,2.65);ye(A0,be,Fe,-.025,.016,-.04,Oo),ye(t.painted,Ie-.1,et+.1,-.3,0,Me+.08,2.65),t.painted.horizontal(p0(v,Ie-.1,et+.1,Z*dt,Z*(dt+.27)),tt+Me+.08,!1),ye(t.terra,Ie-.1,et+.1,-.26,-.025,0,Oo);for(const $e of We){const Ye=$e-ve,Ee=$e+ve,Ce=bn,ot=Oo;ye(t.terra,Ye,Ee,-Ce-.04,-.025,0,ot);const xt=new as;xt.moveTo(-ve,2.1),xt.quadraticCurveTo(0,2.32,ve,2.1),xt.lineTo(ve,2.65),xt.lineTo(-ve,2.65),xt.closePath();const jt=new ms(xt,{depth:Ce+.05,bevelEnabled:!1,curveSegments:18}),[he,_e]=oe(v,$e,Z*dt+Math.min(Z,0)*(Ce+.05));jt.applyMatrix4(new O0().makeBasis(new N(v.ax,0,v.az),new N(0,1,0),new N(v.cx,0,v.cz)).setPosition(he,tt,_e));const Ge=new t0(jt,e.painted);Ge.castShadow=Ge.receiveShadow=!0,s.add(Ge);const ke=Z>0&&$e===We[1],Te=ke?t.timberDark:t.timber,Re=(xe,je,Ze,bt,wt,kt,mt)=>ye(xe,$e+je,$e+Ze,bt-Ce,wt-Ce,ot+kt,ot+mt);Re(t.timberDark,-ve,ve,-.07,-.015,0,2.14),Re(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const He=Te.seed;for(const xe of[-1,1])Re(t.timberDark,xe*.438-.023,xe*.438+.023,-.016,.036,0,2.045),Te.seed=2,Re(Te,xe*.373-.036,xe*.373+.036,.007,.026,.02,1.98),Te.seed=He;const Oe=.337;Te.seed=3;for(const xe of[.02,.82,1.9])Re(Te,-Oe,Oe,.007,.026,xe,xe+.08);for(let xe=0;xe<6;xe++){const je=-.33+xe*.11;Te.seed=(ke?-1:1)*(4+xe);for(const[Ze,bt]of[[.1,.82],[.9,1.9]])Re(Te,je,je+.106,.008,.017,Ze,bt)}Te.seed=He;const st=Z<0&&$e===We[1],De=ke?1.52:1.36,vt=ke?W0:w0,at=(xe,je,Ze,bt,wt,kt)=>{const mt=Z*(dt+Ce-wt),Ft=Z*(dt+Ce-bt);xe.horizontal(p0(v,$e+je,$e+Ze,Math.min(mt,Ft),Math.max(mt,Ft)),tt+ot+kt,!1)};at(t.timberDark,-.415,.415,-.015,.008,.015),Te.seed=3,at(Te,-.409,.409,.008,.026,.02);for(const xe of[.82,1.9]){at(Te,-Oe,Oe,.017,.026,xe),at(Te,-Oe,-.33,.008,.017,xe),at(Te,.326,Oe,.008,.017,xe);for(let je=1;je<6;je++){const Ze=-.33+je*.11;at(Te,Ze-.004,Ze,.008,.017,xe)}}if(Te.seed=He,ke)Re(t.ironB,-.096,.096,.016,.019,De-.1,De+.1),Re(t.glass,-.089,.089,.019,.021,De-.093,De+.093),at(t.glass,-.089,.089,.019,.021,De-.093),at(t.ironB,-.096,.096,.017,.019,De-.1),at(t.ironB,-.004,0,.016,.017,De-.1);else if(st){const xe=(Ze,bt)=>[[-Ze,-Ze],[Ze,-Ze],[Ze,Ze],[-Ze,Ze]].map(([wt,kt])=>{const[mt,Ft]=oe(v,$e+wt,-dt-Ce+bt);return[mt,tt+ot+De+kt,Ft]});let je=xe(.095,.008);for(const[Ze,bt]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const wt=xe(Ze,bt);for(let kt=0;kt<4;kt++){const mt=(kt+1)%4;Te.quad(je[kt],je[mt],wt[mt],wt[kt])}je=wt}Re(t.glass,-.057,.057,.008,.02,De-.057,De+.057),at(t.glass,-.057,.057,.017,.02,De-.057)}else Re(t.glass,-.117,.117,.017,.02,1.23,1.49),at(t.glass,-.117,.117,.017,.02,1.23);const Mt=ke?.008:.011,ut=ke?.276:.36,Ke=xe=>{const je=xe.getAttribute("uv");for(let Ze=0;Ze<je.count;Ze++)je.setX(Ze,-512);vt.push(xe)};if(st){const[xe,je]=oe(v,$e,-dt-Ce),Ze=new O0().makeBasis(new N(v.ax,0,v.az),new N(0,1,0),new N(v.cx,0,v.cz)).setPosition(xe,tt+ot+De,je),bt=.045,wt=bt-.0068,kt=bt+.0068,mt=[];for(let Bt=0;Bt<4;Bt++)for(const[Kt,yt]of[[-kt,-kt],[-kt,-.1343],[-wt,-.1343],[-wt,-kt],[wt,-kt],[wt,-.1343],[kt,-.1343]])mt.push(new H0(Kt,yt).rotateAround(new H0,Bt*Math.PI/2));const Ft=new as(mt);Ft.holes.push(new qr().moveTo(-wt,-wt).lineTo(-wt,wt).lineTo(wt,wt).lineTo(wt,-wt).closePath()),Ke(new ms(Ft,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(Ze));for(const Bt of[-bt,bt])for(const Kt of[-.127,.127])for(const[yt,c0]of[[Bt,Kt],[Kt,Bt]])Ke(new go(.012,.012,.02).translate(yt,c0,.026).applyMatrix4(Ze))}else for(const xe of ke?[-.044,.044]:[-.11,0,.11]){const[je,Ze]=oe(v,$e+xe,Z*(dt+Ce-(ke?.03:.034)));Ke(new Eo(Mt,Mt,ut,10).translate(je,tt+ot+De,Ze));for(const Ft of ke?[De-.126,De+.126]:[1.19,1.53]){const[Bt,Kt]=oe(v,$e+xe,Z*(dt+Ce-.023));W0.push(new Fn(.017,10,6).translate(Bt,tt+ot+Ft,Kt))}const[bt,wt]=oe(v,$e,Z*(dt+Ce-(ke?.044:.051))),kt=new ws().setFromUnitVectors(new N(0,1,0),new N(v.ax,0,v.az)),mt=ke?.008:.01;Ke(new Eo(mt,mt,ut,10).applyQuaternion(kt).translate(bt,tt+ot+De+xe,wt))}if(ke){const xe=new as;xe.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const je=new t0(new ms(xe,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Kn(null,new lt(.012,.019,.038),"elenaBlankTile")),[Ze,bt]=oe(v,$e,dt-.009);je.name="elena-blank-tile",je.position.set(Ze,tt+2.325,bt),je.rotation.y=Math.atan2(-v.az,v.ax),je.receiveShadow=!0,s.add(je);const wt=(yt,c0)=>{const y0=(v0,Ot)=>{const[Gt,M0]=oe(v,$e+v0,dt+Ce-c0);return[Gt,tt+ot+Ot,M0]},D0=1.976+(yt-.406);return[y0(-yt,0),y0(-yt,D0),y0(yt,D0),y0(yt,0)]};let kt=wt(.406,.007);for(const[yt,c0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const y0=wt(yt,c0);for(let D0=0;D0<3;D0++)Te.quad(kt[D0],y0[D0],y0[D0+1],kt[D0+1],yt,0);kt=y0}Re(t.ironB,-ve,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(p0(v,Ye,$e-.431,dt+Ce-.078,dt+Ce-.034),tt+ot+1.49,!1);const[mt,Ft]=oe(v,$e-.32,dt+Ce-.024),Bt=new ws().setFromUnitVectors(new N(0,1,0),new N(-v.cx,0,-v.cz)),Kt=yt=>Lo(yt,0,0,0,14).applyQuaternion(Bt).translate(mt,tt+ot+.86,Ft);W0.push(Kt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),m0.push(Kt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else L0($e-.32,Z*(dt+Ce-.025),ot+.86,.03);const rt=(xe,je,Ze)=>{const bt=Z*(dt+je),wt=Ze/2,kt=p0(v,xe-wt,xe+wt,bt-wt,bt+wt);if(ke)for(let mt=0;mt<4;mt++){const[Ft,Bt]=kt[mt],[Kt,yt]=kt[(mt+1)%4],c0=tt+ot+.004,y0=c0+.002;t.terra.quad([Ft,c0,Bt],[Ft,y0,Bt],[Kt,y0,yt],[Kt,c0,yt])}E0.horizontal(kt,tt+ot+.006,!0,(mt,Ft)=>{const[Bt,Kt]=zt(v,mt,Ft);return[.5-Z*(Bt-xe)/Ze,.5+Z*(Kt-bt)/Ze]})};if(ke){ye(t.terra,$e-.36,$e+.36,-.76,-.16,ot,ot+.004);for(let xe=0;xe<12;xe++)rt($e+(xe-5.5)*.06,.19,.057);for(const xe of[-1,1])for(let je=1;je<=9;je++)rt($e+xe*.33,.19+je*.06,.057);ye(t.coir,$e-.3,$e+.3,-.76,-.22,ot+.004,ot+.019)}else{ye(t.painted,$e-.37,$e+.37,-.82,-.14,ot,ot+.004);for(let xe=0;xe<10;xe++)rt($e+(xe-4.5)*.073,.18,.07);for(const xe of[-1,1])for(let je=1;je<=8;je++)rt($e+xe*.3285,.18+je*.073,.07);ye(t.coir,$e-.29,$e+.29,-.81,-.22,ot+.004,ot+.019)}ye(t.painted,Ye,Ye+.022,-.46,-.38,1.16,1.25)}ye(t.timberDark,Ie-.1,et+.1,-.25,-.19,Oo,Me+.08);for(const $e of[Ie-.1,et])ye(t.timberDark,$e,$e+.1,-.19,-.135,Oo,Me),ye(t.timber,$e+.016,$e+.084,-.135,-.128,Oo,Me);ye(t.timberDark,Ie-.1,et+.1,-.19,-.135,Me,Me+.08),ye(t.timber,Ie-.084,et+.084,-.135,-.128,Me,Me+.064);for(const $e of[Ie,pe]){const Ye=$e+we/2;ye(t.timberDark,$e+.004,Ye-.004,-.19,-.16,Oo+.004,Me);for(const[Ee,Ce]of[[.12,.79],[.9,Me-.1]]){const ot=(jt,he)=>{const _e=$e+.06+jt,Ge=Ye-.06-jt,ke=Ee+jt,Te=Ce-jt,Re=(Oe,st)=>{const[De,vt]=oe(v,Oe,Z*(dt+he));return[De,tt+st,vt]},He=[Re(_e,ke),Re(Ge,ke),Re(Ge,Te),Re(_e,Te)];return Z===1?He.reverse():He};let xt=ot(0,.16);for(const[jt,he]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const _e=ot(jt,he);for(let Ge=0;Ge<4;++Ge){const ke=(Ge+1)%4;(jt===.028||jt===.037?t.timber:t.timberDark).quad(xt[Ge],xt[ke],_e[ke],_e[Ge])}xt=_e}t.timber.quad(xt[0],xt[1],xt[2],xt[3],$e,Ee)}}for(const $e of[-.042,.042])for(const Ye of[.24,.85,1.81]){const[Ee,Ce]=oe(v,pe+$e,Z*(dt+.154));m0.push(Lo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Ee,tt+Ye-.03,Ce,10))}L0(pe+Z*(we/2-.042),Z*(dt+.16),.85,.021),ye(t.painted,ee-.44,ee+.44,-.3,0,0,.97),ye(t.painted,ee-.44,ee+.44,-.3,0,2.08,2.65),t.painted.horizontal(p0(v,ee-.44,ee+.44,Z*dt,Z*(dt+.17)),tt+2.08,!1);const ht=Z>0?.019:.065;if(ye(t.terra,ee-.46,ee+.46,-.25,ht,.96,1),t.terra.horizontal(p0(v,ee-.46,ee+.46,Z*dt,Z*(dt-ht)),tt+.96,!1),ye(t.timberDark,ee-.44,ee+.44,-.25,-.17,1,2.08),Z>0){const $e=(Ce,ot,xt,jt,he,_e,Ge)=>{ye(Ce,ot,xt,jt,he,_e,Ge),Ce.horizontal(p0(v,ot,xt,dt-he,dt-jt),tt+_e,!1)};for(const Ce of[ee-.438,ee+.002]){const ot=Ce+.068,xt=Ce+.368;for(const he of[Ce,xt])$e(t.timberDark,he,he+.068,-.17,-.11,1,2.08);for(const[he,_e]of[[1,1.095],[1.51,1.58],[1.995,2.08]])$e(t.timberDark,ot,xt,-.17,-.11,he,_e);const jt=(he,_e,Ge)=>{const[ke,Te]=oe(v,he,dt+Ge);return[ke,tt+_e,Te]};for(const he of[1.095,1.58])for(let _e=0;_e<12;_e++){const Ge=he+.006+_e*.034,ke=[[Ge,.118],[Ge+.01,.118],[Ge+.029,.154],[Ge+.019,.154]];for(let Te=0;Te<4;Te++){const[Re,He]=ke[Te],[Oe,st]=ke[(Te+1)%4];t.timberDark.quad(jt(ot,Re,He),jt(ot,Oe,st),jt(xt,Oe,st),jt(xt,Re,He),Ge,ot)}}}const Ye=6.17,Ee=(Ce,ot,xt,jt,he,_e,Ge)=>$e(Ce,Ye+ot,Ye+xt,jt,he,_e,Ge);Ee(t.ironB,-.178,.178,0,.003,.13,.39);for(const Ce of[-.178,.166])Ee(t.painted,Ce,Ce+.012,.003,.015,.13,.39);for(const Ce of[.13,.378])Ee(t.painted,-.166,.166,.003,.015,Ce,Ce+.012);Ee(t.painted,-.162,.162,.003,.009,.146,.374),Ee(t.painted,-.111,.111,.009,.016,.151,.369);for(const Ce of[.166,.326])Ee(t.painted,.153,.174,.009,.019,Ce,Ce+.032);Ee(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}ro(t,ye,ee-.44,ee,1,2.08,-.16,t.timberDark),ro(t,ye,ee,ee+.44,1,2.08,-.16,t.timberDark),ye(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const $e of[5.575,5.876])ye(t.painted,$e,$e+.029,0,.019,.17,.45);for(const $e of[.17,.422])ye(t.painted,5.604,5.876,0,.019,$e,$e+.028);for(let $e=0;$e<10;$e++){const Ye=.198+.0224*$e;ye(t.painted,5.604,5.876,.004,.014,Ye,Ye+.019)}}const x0=new t0(Is(w0),e.ironGreen);x0.name="elena-door-grilles",x0.castShadow=x0.receiveShadow=!0,s.add(x0);const po=new t0(Is(m0),e.brass);po.name="elena-brass-knobs",s.add(po);const R0=U0.signs[0],[ao,_o]=oe(v,Math.min(R0.along,M-R0.width/2-.05),dt);d.push({x:ao,z:_o,y:tt+R0.up,nx:-v.cx,nz:-v.cz,text:R0.text.join(" "),w:R0.width});const B0=U0.hatch;$t(t.painted,v,B0.along-B0.width/2,B0.along+B0.width/2,dt-.025,dt,B0.up-B0.height/2,B0.up+B0.height/2);const It=new Ut;f1(t,v,U0.lantern.along,ls,It);const[r0,b0]=oe(v,U0.lantern.along,0),Z0=new t0(Lo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],r0,ls-.386,b0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const Z=oe(v,-.3,dt+.3),pe=oe(v,-.3,-dt-.3),we=pe[0]-Z[0],Me=pe[1]-Z[1],We=Math.hypot(we,Me),ye=[we/We,Me/We];In(t,{p:Z,d:ye,n:[ye[1],-ye[0]],len:We,H:g})}{const Z=no.gateway,pe=Z.opening[1],we=Z.thickness/2,Me=new as;Me.moveTo(-pe-.16,0),Me.lineTo(-pe,0);const We=Z.archCrown+.033;Me.lineTo(-pe,We),Me.lineTo(pe,We),Me.lineTo(pe,0),Me.lineTo(pe+.16,0),Me.lineTo(pe+.16,Z.top-.13),Me.quadraticCurveTo(0,Z.top+.13,-pe-.16,Z.top-.13);const ye=new ms(Me,{depth:Z.thickness,bevelEnabled:!1,curveSegments:24});ye.rotateY(Math.atan2(Jt.ax,Jt.az));const[Ie,et]=oe(Jt,-we,0);ye.translate(Ie,0,et),T.add(ye),P.push(ye);const ee=(he,_e,Ge,ke)=>{const Te=new as,Re=.145*(he/.98)**2,He=Z.top-.005-Re-Ge;Te.moveTo(-he,He),Te.quadraticCurveTo(0,He+2*Re,he,He),Te.lineTo(he,He+ke),Te.quadraticCurveTo(0,He+ke+2*Re,-he,He+ke);const Oe=new ms(Te,{depth:2*_e,bevelEnabled:!1,curveSegments:24}),[st,De]=oe(Jt,-_e,0);return Oe.rotateY(Math.atan2(Jt.ax,Jt.az)).translate(st,0,De)},ve=Is([ee(.98,.21,0,.085),ee(.94,.178,.059,.063)]);T.add(ve),P.push(ve),$t(t.ironB,Jt,-.141,.01,-pe,pe,Z.archCrown,We+.002),t.ironB.horizontal(p0(Jt,-.141,.01,-pe,pe),Z.archCrown,!1);const be=t.ironB.seed;for(const[he,_e,Ge,ke]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Te=ke/2,Re=Te-Ge;$t(t.ironB,Jt,he-Te,he+Te,_e-Te,_e+Te,-.004,.002),t.ironB.seed=-3170,$t(t.ironB,Jt,he-Re,he+Re,_e-Re,_e+Re,.002,.004),t.ironB.seed=be;for(const He of[-1,1]){const Oe=he+He*(Re-.045);$t(t.ironB,Jt,Oe-.018,Oe+.018,_e-.006,_e+.006,.004,.005)}}$t(t.ironB,Jt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const he of[-.39,-.164])$t(t.ironB,Jt,-3.45,-3.19,he,he+.014,.002,.005);for(let he=0;he<9;he++){const _e=-3.45+.03*he;$t(t.ironB,Jt,_e,_e+.02,-.376,-.164,.002,.005)}t.ironB.seed=be;for(const he of Z.points){const _e=zt(Jt,he[0],he[1])[1],Ge=Math.sign(_e),ke=(Ke,rt,xe,je,Ze,bt,wt)=>$t(Ke,Jt,rt,xe,Math.min(je*Ge,Ze*Ge),Math.max(je*Ge,Ze*Ge),bt,wt);ke(t.painted,-we,we,pe+.16,Math.abs(_e),0,Z.height),ke(t.painted,-we-.025,we+.025,pe+.14,Math.abs(_e),1.99,2.06);for(const Ke of[-we-.025,we])t.painted.horizontal(p0(Jt,Ke,Ke+.025,Ge*(pe+.14),_e),1.99,!1);const Te=oe(Jt,-.915,Ge*(pe-.022)),Re=z0(Te,[Jt.ax+Ge*.039*Jt.cx,Jt.az+Ge*.039*Jt.cz]),He=(Ke,rt,xe,je,Ze)=>{$t(t.ironB,Re,Ke,rt,-xe,xe,je,Ze),t.ironB.horizontal(p0(Re,Ke,rt,-xe,xe),je,!1)},Oe=.72/6,st=1.085;He(0,.75,.014,.045,.076),He(0,.75,.014,2.094,2.125);for(const Ke of[.015,.735])He(Ke-.014,Ke+.014,.015,.073,2.097);for(const Ke of[st-.335,st+.335])He(.026,.724,.009,Ke-.006,Ke+.006);for(let Ke=1;Ke<=5;Ke++){const rt=.015+Oe*Ke;if(Ke===1||Ke===5){He(rt-.007,rt+.007,.0055,.074,st-.041),He(rt-.007,rt+.007,.0055,st+.041,2.096);const[xe,je]=oe(Re,rt,0);W0.push(new Ts(.041,.007,6,16).rotateY(-Math.atan2(Re.az,Re.ax)).translate(xe,st,je))}else He(rt-.006,rt+.006,.005,.074,2.096)}for(const Ke of[-1,1])for(const rt of[-1,1]){const[xe,je]=oe(Re,.375+Ke*Oe/2,0);W0.push(new go(.009,Math.hypot(Oe,.21),.009).rotateZ(Math.atan2(-Ke*Oe,rt*.21)).rotateY(-Math.atan2(Re.az,Re.ax)).translate(xe,st+rt*.105,je))}ke(t.ironB,-.14,-.101,pe-.026,pe+.002,0,Z.archCrown+.003);for(const Ke of[.23,1.54])ke(t.ironB,-.22,-.112,pe-.037,pe+.04,Ke,Ke+.07),t.ironB.horizontal(p0(Jt,-.22,-.112,Ge*(pe-.037),Ge*(pe+.04)),Ke,!1);const De=Ge>0?1.36:1.15;ke(t.painted,.13,8.75,De,De+.18,0,Ge>0?2.78:1.88),ke(t.painted,.13,8.75,De-.025,De+.205,1.87,1.94);for(const Ke of[De-.025,De+.18])t.painted.horizontal(p0(Jt,.13,8.75,Ge*Ke,Ge*(Ke+.025)),1.87,!1);if(Ge>0){const Ke=(rt,xe,je)=>{const bt=rt+1.62,wt=(Ot,Gt,M0,_0,co,j0)=>Ot.horizontal(p0(Jt,Gt,M0,_0,co),j0,!1);ke(t.timberDark,rt,bt,De-.03,De,.62,xe);const kt=Math.round((xe-.65)/.049),mt=(xe-.65)/kt;for(let Ot=0;Ot<kt;Ot++){const Gt=.635+Ot*mt;ke(t.timber,rt,bt,De-.045,De-.03,Gt,Gt+mt-.009),wt(t.timber,rt,bt,De-.045,De-.03,Gt)}if(je)for(const Ot of[rt+.027,rt+.81,bt-.027])ke(t.timberDark,Ot-.026,Ot+.026,De-.052,De-.045,.635,xe);const Ft=rt-.065,Bt=bt+.065;ke(t.painted,Ft,Bt,De-.22,De,.51,.6),ke(t.terra,rt-.08,bt+.08,De-.24,De,.6,.635),wt(t.painted,Ft,Bt,De-.22,De,.51),wt(t.terra,Ft,Bt,De-.24,De-.22,.6);for(const[Ot,Gt]of[[rt-.08,Ft],[Bt,bt+.08]])wt(t.terra,Ot,Gt,De-.24,De,.6);const Kt=je?16:12,yt=je?.008:.011,c0=je?t.ironB:t.ironG,y0=xe+.05;for(let Ot=0;Ot<=Kt;Ot++){const Gt=rt+1.62*Ot/Kt;ke(c0,Gt-yt,Gt+yt,De-.212,De-.19,.63,y0)}const D0=je?[.68,1.22,1.295,1.96,2.035,y0-.035]:[.7,1.46,2.04],v0=je?.014:.028;for(const Ot of D0){ke(c0,rt,bt,De-.22,De-.185,Ot,Ot+v0),wt(c0,rt,bt,De-.22,De-.185,Ot);for(const Gt of[rt,bt])ke(c0,Gt-.01,Gt+.01,De-.185,De,Ot,Ot+v0),wt(c0,Gt-.01,Gt+.01,De-.185,De,Ot)}};Ke(2.55,2.02,!1),Ke(6.4,2.61,!0);for(const rt of Ia)ke(t.painted,rt-.4,rt+.4,.79,De,0,.31),ke(t.coir,rt-.36,rt+.36,.84,De-.05,.31,.32)}const[vt,at]=oe(Jt,.16,Ge*1.01),[Mt,ut]=oe(Jt,.16,Ge*2.38);l.push({p:[vt,at],q:[Mt,ut],n:[-Jt.ax,-Jt.az],top:2.42,base:1.65})}{let he=function(Mt,ut,Ke,rt,xe,je,Ze,bt=0,wt=0,kt=0){const mt=(Kt,yt)=>[st(ut+yt,rt===0?rt:rt+yt,Kt),st(Ke-yt,rt===0?rt:rt+yt,Kt),st(Ke-yt,xe===1.87?xe:xe+kt-yt,Kt),st(ut+yt,xe===1.87?xe:xe-yt,Kt)],Ft=mt(je,0),Bt=mt(Ze,bt);Mt.quad(Bt[0],Bt[1],Bt[2],Bt[3],ut+wt,rt);for(let Kt=rt===0?1:0;Kt<4;Kt++){if(Kt===2&&xe===1.87)continue;const yt=(Kt+1)%4;Mt.quad(Ft[Kt],Ft[yt],Bt[yt],Bt[Kt])}};const _e=no.walls.find(Mt=>Mt.id==="elena-north-patio-east").doors[0],Ge=4.4,ke=.625,Te=_e.width/2,Re=_e.height,He=ke+Te+.1,Oe=He+.035,st=(Mt,ut,Ke)=>{const[rt,xe]=oe(Jt,Ge+Mt,Ke-1.15);return[rt,ut,xe]};he(t.painted,-He,He,0,1.87,0,.004),he(t.painted,-ke+Te,ke-Te,0,1.87,.004,.022,.003);const De=new ws().setFromUnitVectors(new N(0,1,0),new N(Jt.cx,0,Jt.cz));for(const Mt of[-1,1]){const ut=Mt*ke,Ke=ut-Te,rt=ut+Te;he(t.ironB,Ke,rt,0,Re,.004,.006);const xe=Mt<0,je=xe?.018:.031,Ze=Ke+je+.007,bt=rt-je-.007,wt=Re-je-.007;if(he(t.timberDark,Ke+.002,Ke+je,.004,Re-.002,.006,.018,.003),he(t.timberDark,rt-je,rt-.002,.004,Re-.002,.006,.018,.003),he(t.timberDark,Ke+je+.001,rt-je-.001,Re-je,Re-.002,.006,.018,.003),xe){he(t.timberDark,Ze,bt,.012,wt,.006,.008);const yt=(bt-Ze)/10;for(let c0=0;c0<10;c0++){const y0=Ze+c0*yt;he(t.timber,y0+.001,y0+yt-.001,.014,wt-.002,.008,.012,.0025,.317*c0)}}else{const yt=Ze+.081,c0=bt-.081,y0=(c0-yt)/7;for(const Gt of[Ze,c0+.001])he(t.timberDark,Gt,Gt+.08,.012,wt,.006,.015,.005);for(const[Gt,M0]of[[.012,.098],[.669,.782]])he(t.timberDark,yt,c0,Gt,M0,.006,.016,.005);const D0=Gt=>Re-.166+.047*(1-(2*Gt/7-1)**2),v0=Gt=>{const M0=yt+Gt*y0,_0=D0(Gt);return[st(M0,_0,.006),st(M0,_0+.008,.016),st(M0,wt,.016),st(M0,wt,.006)]};let Ot=v0(0);t.timberDark.quad(Ot[0],Ot[1],Ot[2],Ot[3]);for(let Gt=0;Gt<7;Gt++){const M0=yt+Gt*y0,_0=M0+y0,co=v0(Gt+1);for(let j0=0;j0<3;j0++)t.timberDark.quad(Ot[j0],co[j0],co[j0+1],Ot[j0+1],M0,Ot[j0][1]);Ot=co,he(t.timberDark,M0+.001,_0-.001,.1,.667,.006,.01,.002,.23*Gt),he(t.timberDark,M0+.001,_0-.001,.784,D0(Gt)-.002,.006,.01,.002,.23*Gt,D0(Gt+1)-D0(Gt))}t.timberDark.quad(Ot[3],Ot[2],Ot[1],Ot[0])}const kt=Mt<0?Ke-.1:rt;if(he(t.painted,kt,kt+.1,0,1.87,.004,.019,.003),xe)he(t.ironB,kt+.011,kt+.089,1.35,1.46,.019,.021),he(t.painted,kt+.018,kt+.082,1.357,1.453,.021,.024);else{const yt=He+.15;he(t.ironB,yt-.074,yt+.074,1.536,1.684,-.001,.01,.002),he(t.ironB,yt-.106,yt+.106,1.304,1.416,-.001,.008,.002),he(t.painted,yt-.094,yt+.094,1.316,1.404,.008,.011,.001)}const[mt,Ft,Bt]=st(ut+Mt*(Te-.065),.83,.0175),Kt=new Eo(.026,.016,.013,12);W0.push(Kt.applyQuaternion(De).translate(mt,Ft,Bt))}const vt=Mt=>{const ut=2.025-.035*Math.cos(2*Math.PI*Mt/Oe);return[st(Mt,1.94,.022),st(Mt,ut,.022),st(Mt,ut,-.194),st(Mt,1.94,-.194)]};let at=vt(-Oe);t.painted.quad(at[0],at[1],at[2],at[3]);for(let Mt=1;Mt<=40;Mt++){const ut=vt(Oe*(Mt/20-1));for(let Ke=0;Ke<3;Ke++)t.painted.quad(at[Ke],ut[Ke],ut[Ke+1],at[Ke+1]);at=ut}t.painted.quad(at[3],at[2],at[1],at[0])}const Fe=Bn.walls.find(he=>he.id==="elena-north-corner-patio-wall");for(let he=0;he<2;he++){const _e=Fe.points[he],Ge=Fe.points[he+1],ke=Math.hypot(Ge[0]-_e[0],Ge[1]-_e[1]),Te=[(Ge[0]-_e[0])/ke,(Ge[1]-_e[1])/ke],Re=[Te[1],-Te[0]],He={p:_e,d:Te,n:Re,H:Fe.height},Oe=Do(He);Oe(t.stucco,he===1?.012:-.12,ke,-Fe.thickness,0,0,Fe.height),Oe(t.painted,-.14,ke+.14,-Fe.thickness-.03,.04,Fe.height,Fe.height+.065);const st=(De,vt=0)=>[_e[0]+De*Te[0]+vt*Re[0],_e[1]+De*Te[1]+vt*Re[1]];if(he)r3(t,He,s,e,n,ba.lamp.out+Fe.thickness/2);else{const{centre:De,y:vt,tileW:at,words:Mt,gap:ut}=ba.sign,[Ke,rt]=st(De-.04);d.push({x:Ke,z:rt,y:vt,nx:Re[0],nz:Re[1],text:Mt.join(" "),w:Mt.join("").length*at+2*ut});const xe=Fe.doors[0],je=Math.hypot(xe.at[0]-_e[0],xe.at[1]-_e[1]);for(let Ze=0;Ze<10;Ze++){const bt=je+xe.width*(Ze/10-.5);Oe(t.timberDark,bt,bt+xe.width/10-.003,0,.046,0,xe.height)}Oe(t.ironB,je-.07,je-.035,.04,.1,1.07,1.14)}for(const De of ba.climbers.filter(vt=>vt.segment===he))l.push({p:st(De.from),q:st(De.to),n:Re,top:De.base+De.height-.17,base:De.base,stemAt:he===0?.36:void 0})}const ht=T0.doorWidth/2;$t(t.painted,f,-2.5/2,T0.wallWidth/2,-.09,.09,0,T0.wallHeight+T0.rise);const $e=t.painted.seed,Ye=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const he of T0.steps){const _e=he.radius??0,Ge=he.width/2,ke=(Oe,st,De,vt,at,Mt,ut)=>{const Ke=Ge-_e,rt=he.front+_e;if(!_e||vt>=rt||st>=-Ke&&De<=Ke){$t(Oe,f,st,De,vt,at,Mt,ut);return}const xe=[oe(f,st,at),oe(f,De,at)],je=new Map;for(const Ze of[1,-1]){let bt=Ze>0?De:st;if(Ze*bt<=Ke){xe.push(oe(f,bt,vt));continue}Ze>0&&Oe===t.painted&&Mt>0&&(xe.push(oe(f,De,rt)),bt-=.004);for(let wt=0;wt<=16;wt++){const kt=(Ze>0?wt:16-wt)*Math.PI/32,mt=Ze*Ke+(bt-Ze*Ke)*Math.cos(kt),Ft=Math.cos(kt)/(bt-Ze*Ke),Bt=Math.sin(kt)/(vt-rt),Kt=Math.hypot(Ft,Bt);je.set(xe.length,[(f.ax*Ft+f.cx*Bt)/Kt,0,(f.az*Ft+f.cz*Bt)/Kt]),xe.push(oe(f,mt,rt+(vt-rt)*Math.sin(kt)))}}Oe.horizontal(xe,ut),xe.forEach(([Ze,bt],wt)=>{const kt=(wt+1)%xe.length,[mt,Ft]=xe[kt],Bt=je.get(wt),Kt=je.get(kt);if(!Bt||!Kt||Bt[0]*Kt[0]+Bt[2]*Kt[2]>.999999){Oe.quad([Ze,Mt,bt],[mt,Mt,Ft],[mt,ut,Ft],[Ze,ut,bt]);return}const yt=Math.hypot(mt-Ze,Ft-bt),c0=Oe.vertex([Ze,Mt,bt],Bt,0,0),y0=Oe.vertex([mt,Mt,Ft],Kt,yt,0),D0=Oe.vertex([mt,ut,Ft],Kt,yt,ut-Mt),v0=Oe.vertex([Ze,ut,bt],Bt,0,ut-Mt);Oe.tri(c0,y0,D0),Oe.tri(c0,D0,v0)})};ke(t.painted,-he.width/2,he.width/2,he.front,he.back,0,he.top-.02),ke(t.painted,-he.width/2+.001,he.width/2-.001,he.front+.002,he.back-.001,he.top-.02,he.top-.003);const Te=Math.round(he.width/T0.tile),Re=he.width/Te,He=(he.back-he.front)/2;for(let Oe=0;Oe<2;Oe++){const st=he.front+Oe*He;for(let De=0;De<Te;De++){const vt=De*Re-he.width/2;ke(t.terra,vt,vt+Re-.004,st,st+He-.004,he.top-.02,he.top)}}}t.painted.seed=$e,t.terra.seed=Ye;{const{height:he,ring:_e}=T0.bed,[Ge,ke]=T0.steps,[Te,Re]=zt(f,_e[0][0],_e[0][1]),{width:He,end:Oe,far:st,near:De,bend:vt,shoulder:at,start:Mt}=wi(f),ut=ke.width/2,Ke=vt+He/2,rt=-.18/2,xe=He/2-.003,je=(mt,Ft)=>oe(f,mt,Ft),Ze=[je(ut,rt),je(ut,ke.back),je(ut,Ge.back),je(vt+xe,Ge.back),je(vt+xe,De+xe),je(Mt,De+xe),je(at,st+xe),je(Oe,st+xe),je(Oe,rt)],bt=(mt,Ft,Bt)=>t.painted.quad([Ft[0],Bt,Ft[1]],[mt[0],Bt,mt[1]],[mt[0],he,mt[1]],[Ft[0],he,Ft[1]]);bt(Ze[1],Ze[2],ke.top-.02);for(let mt=2;mt<Ze.length-1;mt++)bt(Ze[mt],Ze[mt+1],mt===2?Ge.top-.02:-.012);const wt=he-.06,kt=[je(Ke+.035,De+He/2+.035),je(Ke+.035,Ge.back+.035),je(Te+.014,Ge.back+.035),je(Te+.014,rt-.11),je(Oe-.06,rt-.11),je(Oe-.06,Re+.105)];t.painted.horizontal(Ze,he,!0,void 0,[kt]);for(let mt=0;mt<kt.length;mt++)bt(kt[mt],kt[(mt+1)%kt.length],wt);t.coir.horizontal(kt,wt)}{const{ring:he,height:_e}=T0.eastPlanter,[,,[Ge],[,ke],[Te]]=he.map(([v0,Ot])=>zt(f,v0,Ot)),[Re,He,Oe]=T0.steps,st=-He.width/2,De=-.18/2,vt=(v0,Ot)=>oe(f,v0,Ot),at=Te+.12,Mt=[vt(st,De),vt(st,Oe.front),vt(st,He.back-.004),vt(st,Re.back),vt(-Re.width/2,Re.back),vt(Ge,Re.back),vt(Ge,ke+.03),vt(Ge-.009,ke+.009),vt(Ge-.03,ke),vt(at,ke),vt(at,-1.119),vt(Te-.018,-1.119),vt(Te-.018,De),vt(-2.5/2,De)],ut=(v0,Ot,Gt)=>{for(let M0=0;M0<Gt;M0++){const[_0,co]=v0[M0],[j0,jo]=v0[(M0+1)%v0.length],Wo=Ot[M0]??-.012;Wo>=_e||t.painted.quad([_0,Wo,co],[j0,Wo,jo],[j0,_e,jo],[_0,_e,co])}};ut(Mt,[Oe.top,He.top-.02,He.top,Re.top-.02],4),ut(Mt.slice(10),[],Mt.length-11);const Ke=Mt.slice(),rt=.022,xe=t.painted,je=(v0,Ot)=>{const[Gt,M0]=Mt[v0],_0=Math.max(0,Math.min(2,v0-6))*Math.PI/4,co=f.ax*Math.cos(_0)-f.cx*Math.sin(_0),j0=f.az*Math.cos(_0)-f.cz*Math.sin(_0),jo=[];for(let Wo=-1;Wo<=5;Wo++){const oa=Math.max(Wo,0)*Math.PI/10,Sn=Math.cos(oa),Yo=Math.sin(oa),ns=rt*(1-Sn),fs=Wo<0?-.012:_e-rt*(1-Yo),Jo=[Gt-co*ns,M0-j0*ns];Wo===5&&(Ke[v0]=Jo),jo.push(xe.vertex([Jo[0],fs,Jo[1]],Ot?[Ot[0],0,Ot[1]]:[co*Sn,Yo,j0*Sn],v0,fs))}return jo};let Ze=je(5);for(let v0=6;v0<=9;v0++){const Ot=je(v0);for(let Gt=1;Gt<Ze.length;Gt++)xe.tri(Ze[Gt-1],Ot[Gt-1],Ot[Gt]),xe.tri(Ze[Gt-1],Ot[Gt],Ze[Gt]);Ze=Ot}const bt=(v0,Ot,Gt)=>{const M0=([j0,jo],Wo)=>xe.vertex([j0,Wo,jo],[Gt[0],0,Gt[1]],v0,Wo),_0=[M0(Mt[Ot],-.012),...je(v0,Gt)],co=M0(Mt[Ot],_e);Ot>v0&&_0.reverse();for(let j0=1;j0<_0.length;j0++)xe.tri(co,_0[j0-1],_0[j0])};bt(5,4,[-f.cx,-f.cz]),bt(9,10,[f.ax,f.az]);const wt=-Re.width/2+5e-4,kt=Re.top-5e-4,mt=Re.back-.004,Ft=vt(wt,ke),Bt=Mt[8],Kt=vt(wt,mt),yt=vt(Ge,mt),c0=(v0,[Ot,Gt],[M0,_0],co,j0)=>v0.quad([Ot,co,Gt],[M0,co,_0],[M0,j0,_0],[Ot,j0,Gt]);t.painted.seed=t.terra.seed=-1,c0(t.painted,Ft,Bt,-.012,Re.top-.02),c0(t.terra,Ft,Bt,Re.top-.02,kt),t.terra.horizontal([Ft,Bt,Mt[7],Mt[6],yt,Kt],kt),c0(t.terra,yt,vt(-Re.width/2,mt),kt-.003,kt),t.painted.horizontal([vt(wt+.001,mt),yt,Mt[5],vt(wt+.001,Re.back)],kt-.003),t.painted.seed=$e,t.terra.seed=Ye;const y0=[vt(Te+.1,ke+.12),vt(Ge,ke+.12),vt(Ge,De-.09),vt(Te+.1,De-.09)];t.painted.horizontal(Ke,_e,!0,void 0,[y0]);const D0=_e-.065;ut(y0,y0.map(()=>D0),y0.length),t.coir.horizontal(y0,D0)}{const he=T0.rise,_e=he+T0.doorHeight,Ge=ht-.054,ke=Ge-.077,Te=t.timberDark,Re=Te.seed,He=(xe,je,Ze)=>{const[bt,wt]=oe(f,xe,je);return[bt,Ze,wt]},Oe=[[he+.009,he+.124],[he+.67,he+.819],[_e-.168,_e-.079]];$t(Te,f,-ht,ht,-.098,-.086,he,_e);for(const[xe,je]of[[Oe[0][1],Oe[1][0]],[Oe[1][1],Oe[2][0]]]){const Ze=je-xe,bt=tt+Oo+.1;Te.seed=-Ze;for(let wt=0;wt<4;wt++){const kt=ke*(wt*.5-1),mt=kt+ke*.5,Ft=(Kt,yt)=>[wt%2?.106-Kt:Kt,bt+(wt<2?yt:Ze-yt)],Bt=(Kt,yt,c0,y0,D0,v0)=>Te.quadUV(He(Kt,yt,xe),He(Kt,yt,je),He(y0,D0,je),He(y0,D0,xe),Ft(c0,0),Ft(c0,Ze),Ft(v0,Ze),Ft(v0,0));Bt(kt,-.098,0,kt+.005,-.108,.003),Bt(kt+.005,-.108,.003,mt-.005,-.108,.103),Bt(mt-.005,-.108,.103,mt,-.098,.106)}}Te.seed=Re;for(const xe of[-1,1]){const je=(Ze,bt,wt,kt)=>$t(Te,f,xe>0?Ze:-bt,xe>0?bt:-Ze,wt,-.097,he,kt);je(ke,Ge,-.13,_e-.079),je(Ge+.009,ht,-.125,_e-.046),je(Ge+.017,Ge+.032,-.142,_e-.061)}$t(Te,f,-ht,ht,-.125,-.097,_e-.046,_e),$t(Te,f,-Ge-.032,Ge+.032,-.142,-.097,_e-.061,_e-.046),Te.horizontal(p0(f,-Ge-.032,Ge+.032,-.142,-.098),_e-.061,!1);for(const[xe,je]of Oe){const Ze=(bt,wt,kt,mt)=>Te.quadUV(He(-ke,wt,bt),He(-ke,mt,kt),He(ke,mt,kt),He(ke,wt,bt),[bt,0],[kt,0],[kt,2*ke],[bt,2*ke]);Ze(xe,-.098,xe,-.124),Ze(xe,-.124,xe+.007,-.13),Ze(xe+.007,-.13,je-.007,-.13),Ze(je-.007,-.13,je,-.124),Ze(je,-.124,je,-.098)}const st=-Ge+.041,De=he+.81;$t(t.ironB,f,st-.017,st+.017,-.141,-.128,De-.126,De+.058),$t(t.ironB,f,st-.009,st+.009,-.18,-.139,De-.009,De+.009),$t(t.ironB,f,st-.012,st+.079,-.184,-.17,De-.009,De+.009);const[vt,at]=oe(f,st+.049,-.129),Mt=new N(-f.cx,0,-f.cz),ut=new ws().setFromUnitVectors(new N(0,1,0),Mt),Ke=Lo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);W0.push(Ke.applyQuaternion(ut).translate(vt,De-.091,at));for(const xe of[-ht-T0.frame.width,ht])$t(t.painted,f,xe,xe+T0.frame.width,-.15,.1,0,2.36);$t(t.painted,f,-ht,ht,-.15,.1,_e,2.36),t.painted.horizontal(p0(f,-ht,ht,-.15,-.125),_e,!1);const rt=(xe,je,Ze,bt,wt)=>{const kt=Ft=>{const Bt=xe*(Ft/8-1),Kt=.0275*(1+Math.cos(Math.PI*Bt/xe)),yt=(c0,y0)=>{const[D0,v0]=oe(f,Bt,c0);return[D0,y0+Kt,v0]};return[yt(je-.06,bt),yt(-je,bt),yt(-je,Ze),yt(je-.06,Ze)]};let mt=kt(0);t.painted.quad(mt[0],mt[1],mt[2],mt[3]);for(let Ft=1;Ft<=16;Ft++){const Bt=kt(Ft);for(let Kt=wt?0:1;Kt<4;Kt++){const yt=(Kt+1)%4;t.painted.quad(mt[Kt],Bt[Kt],Bt[yt],mt[yt])}mt=Bt}t.painted.quad(mt[3],mt[2],mt[1],mt[0])};rt(T0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),rt(T0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ee=Bn.walls.find(he=>he.id==="cervantes-north-garden-wall-west"),[Ce,ot]=Ee.points,xt=z0(ot,[Ce[0]-ot[0],Ce[1]-ot[1]]),jt=Math.hypot(Ce[0]-ot[0],Ce[1]-ot[1]);$t(t.painted,xt,0,jt,-.11,.11,0,Ee.height+l0),$t(t.painted,xt,0,jt,-.14,.14,Ee.height+l0,Ee.height+l0+.065);for(const he of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:oe(xt,he,-.13),q:oe(xt,he+2.12,-.13),n:[-xt.cx,-xt.cz],top:2.75,base:1.25});for(const he of[-.535,-.175])$t(t.ironB,Et,-1.015,-.665,he-.175,he+.175,0,.004),$t(o,Et,-1.004,-.676,he-.164,he+.164,.004,.006);bo.forEach((he,_e)=>{const Ge=l0*(_e+1)/bo.length,[ke,Te,Re,He]=p0(Et,he,bo[_e+1]??vo,.02,.78),Oe=(st,De,vt=0)=>t.painted.quad([st[0],vt,st[1]],[De[0],vt,De[1]],[De[0],Ge,De[1]],[st[0],Ge,st[1]],0,vt);Oe(Te,ke),Oe(He,Re),Oe(ke,He,l0*_e/bo.length),_e===bo.length-1&&Oe(Re,Te),$t(o,Et,he-.016,he+.095,.01,.78,Ge-.043,Ge+.004)})}$2(t,e,s,d,l);const i0=K0,Y0=6.05;$t(t.stucco,i0,Uo,xo,-S0-.3,-S0,0,Y0),$t(t.stucco,i0,Uo,xo,S0,S0+.3,0,Y0),$t(t.painted,i0,Uo,xo,-S0,S0,Ko,Ko+.25),$t(t.stucco,i0,Uo,xo,-S0-.3,S0+.3,Y0-.2,Y0),t.soffit.horizontal(p0(i0,Uo,xo,-S0,S0),Ko,!1),P.push(Ls(i0,Uo-.3,S0+.3,0,Y0,S0-.1,l0+1.48,.3)),P.push(Ls(i0,xo-.3,S0+.3,0,Y0,1.1,l0+1.73,.3));{const[Z,pe]=oe(i0,3.4,0);f1(t,i0,3.4,Ko),r.push({x:Z,y:Ko-.39,z:pe}),n.push({x:Z,y:Ko-.39,z:pe,hanging:!0});const we=oe(i0,Uo-.3,-S0-.3),Me=oe(i0,Uo-.3,S0+.3),We=Me[0]-we[0],ye=Me[1]-we[1],Ie=Math.hypot(We,ye),et=[We/Ie,ye/Ie];In(t,{p:we,d:et,n:[-i0.ax,-i0.az],len:Ie,H:Y0});const ee=oe(i0,1.68,S0-.01);d.push({x:ee[0],y:l0+1.74,z:ee[1],nx:-i0.cx,nz:-i0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ve of[-1,1]){const be=(Fe,ht,$e,Ye,Ee,Ce,ot)=>$t(Fe,i0,ht,$e,ve*S0-Math.max(ve*Ye,ve*Ee),ve*S0-Math.min(ve*Ye,ve*Ee),l0+Ce,l0+ot);be(t.painted,Uo,7.1,0,.045,0,.14),be(t.timberDark,2.24,3.96,0,.084,0,2.3),be(t.painted,2.18,4.02,0,.26,0,.095),be(t.terra,2.23,3.97,.08,.24,.095,.11);for(const Fe of[2.33,3.11]){be(t.timber,Fe,Fe+.76,.084,.11,.11,2.22);for(const[ht,$e]of[[.2,.86],[.97,2.13]])be(t.timberDark,Fe+.08,Fe+.68,.11,.132,ht,$e),be(t.timber,Fe+.11,Fe+.65,.132,.145,ht+.035,$e-.035)}for(const Fe of[3.02,3.16])be(t.ironB,Fe,Fe+.034,.11,.19,.92,.98);be(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let Fe=0;Fe<18;Fe++)be(t.timber,5.16,5.88,.035,.056,1.04+.055*Fe,1.08+.055*Fe);be(t.terra,5.08,5.96,0,.13,.96,1)}}{const Z=Ho.find(Fe=>Fe.id==="miguel-inner"),pe=Z.pts[Z.pts.length-2],we=Z.pts[Z.pts.length-1],Me=z0(pe,[we[0]-pe[0],we[1]-pe[1]]),We=Math.hypot(we[0]-pe[0],we[1]-pe[1]);P.push(Ls(Me,We-.6,2.6,0,3.6,.85,l0+2,.35));for(const Fe of[-1,1]){const ht=(Ee,Ce,ot,xt,jt,he,_e)=>$t(Ee,N0,Ce,ot,Fe>0?xt:-jt,Fe>0?jt:-xt,l0+he,l0+_e);ht(t.painted,-.36,qo-.94,1.27,1.55,0,3.4),ht(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ee of[1.14,1.85]){for(const[Ce,ot]of[[.12,.84],[.95,2.15]])ht(t.timber,Ee,Ee+.65,1.18,1.2,Ce,ot);ht(t.ironB,Ee+.53,Ee+.58,1.13,1.19,.89,.95)}ht(t.painted,1.03,2.63,1.03,1.265,0,.08);const $e=oe(N0,qo-1,Fe*.54),Ye=oe(N0,qo-1,Fe*1.7);l.push({p:$e,q:Ye,n:[-N0.ax,-N0.az],top:3.28,base:2.48})}t.soffit.horizontal(p0(N0,-.35,qo,-1.27,1.27),Ko,!1),$t(t.painted,N0,-.35,qo,-1.4,1.4,Ko,Ko+.24);for(const Fe of[2.55,7.35])f1(t,N0,Fe,Ko);for(const Fe of[-1,1]){const ht=1.27*Fe,$e=Math.min(ht,ht-Fe*.05),Ye=Math.max(ht,ht-Fe*.05);$t(t.timberDark,N0,6.35,7.26,$e,Ye,l0,l0+2.14);for(let Ee=0;Ee<3;Ee++)$t(t.timber,N0,6.43,7.18,$e-.02,Ye+.02,l0+.16+Ee*.63,l0+.71+Ee*.63)}P.push(Ls(N0,qo-1.18,1.55,0,4,1.05,l0+1.68,.24));const ye=oe(Me,We-.6,2.6),Ie=oe(Me,We-.6,-2.6),et=Ie[0]-ye[0],ee=Ie[1]-ye[1],ve=Math.hypot(et,ee),be=[et/ve,ee/ve];In(t,{p:ye,d:be,n:[be[1],-be[0]],len:ve,H:3.6})}const I0=(Z,pe)=>{const[we,Me]=zt(Et,Z,pe);return we>-.95&&we<4.3&&Me<0},F0=(Z,pe)=>xr(u,Z,pe),io=(Z,pe)=>Ao(wo[1],Z,pe,.35)||Ao(wo[2],Z,pe,.35)||Ao(wo[3],Z,pe,.35)||Ao(wo[0],Z,pe,.1);for(const Z of Ho){let pe=0;for(let we=0;we+1<Z.pts.length;we++){const Me=Z.pts[we],We=Z.pts[we+1],ye=Math.hypot(We[0]-Me[0],We[1]-Me[1]),Ie=[(We[0]-Me[0])/ye,(We[1]-Me[1])/ye];for(const et of[-1,1]){const ee=[-Ie[1]*et,Ie[0]*et],ve=.3;let be=null,Fe=null;const ht=Ye=>{if(be===null)return;const Ee=be,Ce=Ye,ot=Me[0]+Ie[0]*((Ee+Ce)/2)+ee[0]*(Z.hw+.06),xt=Me[1]+Ie[1]*((Ee+Ce)/2)+ee[1]*(Z.hw+.06),jt=Qr(ot,xt);if(Z.id==="cervantes"&&et>0&&(we===2||we===1&&Ee>ye-1.3)){be=null;return}if(Z.id==="elena-north"&&et>0&&Math.abs(Ee-23.7)<.01&&Ce>Ee+1){const he=(at,Mt,ut)=>[Me[0]+Ie[0]*at+ee[0]*Mt,ut,Me[1]+Ie[1]*at+ee[1]*Mt],_e=at=>[he(at,.75,0),he(at,.75,.055),he(at,.762,.083),he(at,.79,.095),he(at,.87,.095),he(at,.87,0)],Ge=at=>[he(at,.75,0),he(at,.75,.2),he(at,.87,.2),he(at,.87,0)],ke=_e(Ee),Te=_e(Ee+.12),Re=Ge(Ee+.74),He=Ge(Ce);for(let at=0;at<4;at++)t.painted.quad(ke[at],ke[at+1],Te[at+1],Te[at]);t.painted.quad(ke[0],ke[5],ke[4],ke[1]),t.painted.quad(ke[1],ke[4],ke[3],ke[2]),t.painted.quad(Te[0],Te[1],Re[1],Re[0]);for(const at of[1,2]){const Mt=Te[at],ut=Te[at+1],Ke=Re[1],rt=b1(Mt,ut,Ke),xe=Math.hypot(ut[0]-Mt[0],ut[1]-Mt[1],ut[2]-Mt[2]);t.painted.tri(t.painted.vertex(Mt,rt,0,0),t.painted.vertex(ut,rt,xe,0),t.painted.vertex(Ke,rt,0,.62))}t.painted.quad(Te[3],Te[4],Re[2],Re[1]),t.painted.quad(Te[4],Te[5],Re[3],Re[2]);for(let at=0;at<3;at++)t.painted.quad(Re[at],Re[at+1],He[at+1],He[at]);t.painted.quad(He[0],He[1],He[2],He[3]);const Oe=he(Ee,1.108,0),st=he(Ee,1.108,.095),De=he(Ee+.12,1.108,0),vt=he(Ee+.12,1.108,.095);t.painted.quad(ke[5],Oe,st,ke[4]),t.painted.quad(ke[4],st,vt,Te[4]),t.painted.quad(Te[4],vt,De,Te[5]),t.painted.quad(st,Oe,De,vt),be=null;return}if(Z.id==="elena-north"&&et<0&&Math.abs(Ee-19.5)<.01&&Ce>24.25){const he=(He,Oe,st)=>[Me[0]+Ie[0]*He+ee[0]*Oe,st,Me[1]+Ie[1]*He+ee[1]*Oe],_e=[[Ee,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Ce,.2,0]].map(([He,Oe,st])=>[he(He,.75,0),he(He,.75,Oe-st),he(He,.765,Oe),he(He,.87,Oe),he(He,.87,0)]);for(let He=1;He<_e.length;He++){const Oe=_e[He-1],st=_e[He];for(let De=0;De<4;De++)t.painted.quad(Oe[De],st[De],st[De+1],Oe[De+1])}const Ge=_e[0],ke=_e[_e.length-1],Te=he(Ee,.765,0),Re=he(Ce,.765,0);t.painted.quad(Ge[4],Te,Ge[2],Ge[3]),t.painted.quad(Te,Ge[0],Ge[1],Ge[2]),t.painted.quad(ke[0],Re,ke[2],ke[1]),t.painted.quad(Re,ke[4],ke[3],ke[2]),be=null;return}if(Z.id==="cervantes"&&we===1&&et<0&&Math.abs(Ce-12.6)<.01&&Ee<11.28){const he=(vt,at,Mt)=>[Me[0]+Ie[0]*vt+ee[0]*at,Mt,Me[1]+Ie[1]*vt+ee[1]*at],_e=[[Ee,.75,.87,jt+.2],[11.28,.75,.87,jt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([vt,at,Mt,ut])=>[he(vt,at,0),he(vt,Mt,0),he(vt,at,ut),he(vt,Mt,ut)]),[Ge,ke,Te,Re]=_e[0];t.painted.quad(ke,Ge,Te,Re);for(let vt=1;vt<_e.length;vt++){const[at,Mt,ut,Ke]=_e[vt-1],[rt,xe,je,Ze]=_e[vt];t.painted.quad(at,rt,je,ut),t.painted.quad(xe,Mt,Ke,Ze),t.painted.quad(Ke,ut,je,Ze)}const[He,Oe,st,De]=_e[_e.length-1];t.painted.quad(He,Oe,De,st),be=null;return}if(Z.id==="cervantes"&&we===2){const he=(Ge,ke,Te)=>[Me[0]+Ie[0]*Ge+ee[0]*ke,Te,Me[1]+Ie[1]*Ge+ee[1]*ke],_e=[Ee,...Ee<vo&&Ce>vo?[vo]:[],Ce];for(let Ge=1;Ge<_e.length;Ge++){const ke=_e[Ge-1],Te=_e[Ge],Re=.18+l0*Math.min(1,ke/vo),He=.18+l0*Math.min(1,Te/vo),Oe=et>0?.75:.87,st=1.62-Oe;t.painted.quad(he(ke,Oe,Re),he(ke,st,Re),he(Te,st,He),he(Te,Oe,He)),t.painted.quad(he(ke,Oe,0),he(ke,Oe,Re),he(Te,Oe,He),he(Te,Oe,0)),t.painted.quad(he(Te,st,0),he(Te,st,He),he(ke,st,Re),he(ke,st,0))}be=null;return}t.painted.obox(ot,xt,Ie[0],Ie[1],Ce-Ee,.12,0,jt+.2),be=null},$e=Ye=>{if(Fe===null)return;const Ee=Fe,Ce=Ye;if(Ce-Ee>.5){const ot=Z.front+.13,xt=Me[0]+Ie[0]*((Ee+Ce)/2)+ee[0]*ot,jt=Me[1]+Ie[1]*((Ee+Ce)/2)+ee[1]*ot,he=we===2&&et<0&&Math.abs(Ee-4.2)<.01&&Ce===ye,_e=Z.id==="cervantes"&&(he||v1(xt,jt))?ho([t.stucco.idx,t.painted.idx]):void 0,Ge=1.85;t.stucco.obox(xt,jt,Ie[0],Ie[1],Ce-Ee,.26,-.02,Ge),t.painted.obox(xt,jt,Ie[0],Ie[1],Ce-Ee+.02,.32,Ge,Ge+.06),t.painted.obox(xt,jt,Ie[0],Ie[1],Ce-Ee,.2,Ge+.06,Ge+.12);const ke=z0([xt,jt],Ie),Te=(Ce-Ee)/2,Re=p0(ke,-Te-.01,Te+.01,-.16,.16),He=p0(ke,-Te,Te,-.13,.13);t.painted.horizontal(Re,Ge,!1,void 0,[He]),_e==null||_e();const Oe=[Me[0]+Ie[0]*Ee+ee[0]*Z.front,Me[1]+Ie[1]*Ee+ee[1]*Z.front],st=[Me[0]+Ie[0]*Ce+ee[0]*Z.front,Me[1]+Ie[1]*Ce+ee[1]*Z.front];l.push({p:Oe,q:st,n:[-ee[0],-ee[1]],top:Ge+.1})}Fe=null};for(let Ye=0;Ye<ye;Ye+=ve){const Ee=Ye+ve/2,Ce=Me[0]+Ie[0]*Ee+ee[0]*(Z.hw+.06),ot=Me[1]+Ie[1]*Ee+ee[1]*(Z.hw+.06);let xt=!F0(Ce,ot)&&!io(Ce,ot);for(const ut of Ho)ut!==Z&&_s(ut,Ce,ot).d<ut.hw+.1&&(xt=!1);for(const ut of wo)Ao(ut,Ce,ot,.05)&&(xt=!1);Ce>s0.x0&&Ce<s0.x1&&ot>s0.z0&&ot<s0.z1&&(xt=!1);const jt=Z.id==="pool-link"||Z.id==="elena-north"&&Ee<Xr+8.8,he=Z.id==="cervantes"&&et>0&&Math.abs(zt(f,Ce,ot)[0])<.72,_e=Z===Zr||Z===$1&&(we>0||Ee>29.6||Ee<(et>0?18.6:10)),Ge=Z.id==="cervantes"&&et<0&&I0(Ce,ot);(he||jt||_e||Ge)&&(xt=!1);const ke=Z.id==="cervantes"&&v1(Ce,ot);xt&&!ke&&be===null&&(be=Ye),(!xt||ke)&&ht(Ye);const Te=Me[0]+Ie[0]*Ee+ee[0]*(Z.front+.15),Re=Me[1]+Ie[1]*Ee+ee[1]*(Z.front+.15);let He=!F0(Te,Re)&&!io(Te,Re)&&!E1(Te,Re,.3);for(const ut of Ho)ut!==Z&&_s(ut,Te,Re).d<ut.front+.05&&(He=!1);Math.hypot(Te+145.08,Re-52.69)<3.3&&(He=!1),(_e||Ge||jt||Z.id==="elena-north"&&et>0&&Ee>33||Z.id==="cervantes"&&et>0&&pe+Ee>12.5)&&(He=!1),He&&Fe===null&&(Fe=Ye),He||$e(Ye);const Oe=(Z.hw+.15+Z.front)/2,st=Me[0]+Ie[0]*Ee+ee[0]*Oe,De=Me[1]+Ie[1]*Ee+ee[1]*Oe,[vt,at]=zt(Et,st,De);!(vt>-.8&&vt<4.2&&at<-.7&&at>-3)&&xt&&!F0(st,De)&&!E1(st,De,.1)&&Math.round(Ee/ve)%2===0&&p.push({x:st,z:De,nx:ee[0],nz:ee[1],width:Z.front-Z.hw-.2,lane:Z.id,s:pe+Ee})}ht(ye),$e(ye)}pe+=ye}}t.painted.obox((s0.x0+s0.x1)/2,s0.z1+.1,1,0,s0.x1-s0.x0,.2,0,.5),U2(t),P2(t),E2(s,e);const Qt=(Z,pe,we=!0,Me="")=>{if(!Z.vertexCount)return;const We=new t0(Z.build(),pe);We.castShadow=we,We.receiveShadow=!0,We.name=Me,s.add(We)};Qt(A0,n0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Qt(It,n0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Go},surface:`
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
  vec2 centre = axis*(${U0.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Qt(a,ri(),!0,"eva-whitewash"),X2(t),v3(t),Qt(m2(t),v2(),!0,"north-pool-north-patios"),Qt(yr(t,!0),n0({key:"np-awning-blue-stripes",params:{side:Go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Qt(yr(t),n0({key:"np-awning-grey",params:{side:Go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Qt(t.stucco,e.stucco,!0,"stucco"),Qt(t.painted,e.painted,!0,"painted"),Qt(t.glass,e.glass,!1,"glass"),Qt(t.timber,e.timber,!0,"timber"),Qt(t.timberDark,e.timberDark,!0,"timberDark"),Qt(t.ironG,e.ironGreen,!0,"ironG"),Qt(t.ironB,e.ironBlack,!0,"ironB"),Qt(t.terra,e.terracotta,!0,"terra"),Qt(t.eaveClay,e.pot,!0,"eave-course"),Qt(t.roof,e.roof,!0,"roof"),Qt(t.soffit,e.painted,!1,"soffit"),Qt(t.lantern,e.lanternPane,!1,"lantern"),Qt(t.pane,e.lanternPane,!1,"lantern-panes");{const Z=new Fn(.032,12,8);for(const pe of r){const we=new t0(Z,e.bulb);we.position.set(pe.x,pe.y,pe.z),we.scale.set(1,1.35,1),s.add(we)}}if(W0.length){const Z=new t0(Is(W0),e.ironBlack);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="lantern-iron",s.add(Z)}if(hn.length){const Z=new t0(Is(hn),e.terracotta);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="tile-mouths",s.add(Z)}Qt(o,e.junctionStone,!0,"elena-inserts"),Qt(E0,J2(),!1,"elena-lion-border"),Qt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Qt(t.awning,e.awning,!0,"awnings"),Qt(t.shutterG,e.timberGreen,!0,"shutters-green"),Qt(t.coir,e.coir,!1,"doormats"),Qt(t.hose,e.hose,!0,"hose"),Qt(t.rubber,e.rubber,!1,"rubber");for(const Z of P){const pe=new t0(Z,T.has(Z)?e.painted:e.stucco);pe.castShadow=!0,pe.receiveShadow=!0,s.add(pe)}{const[Z,pe]=oe(Ue,Io/2,0),[we,Me]=oe(K0,xo/2,0),We=Ie=>Math.min(Math.hypot(Ie[0]-Z,Ie[1]-pe),Math.hypot(Ie[0]-we,Ie[1]-Me)),ye=yn.slice().sort((Ie,et)=>We(Ie)-We(et)).slice(0,24);Xt.uStains.value.forEach((Ie,et)=>ye[et]?Ie.set(ye[et][0],ye[et][1],ye[et][2],ye[et][3]):Ie.set(0,0,0,0))}return{group:s,masses:u,lanterns:n,climbers:l,beds:p,signs:d,bulbs:r}}function y3(){return{stucco:pr(),stuccoWarm:pr(new lt(1,.97,.92),"stuccoWarm"),painted:Fl(),glass:Ol(),timber:fa(new lt(.3,.15,.07),"timber"),timberDark:fa(new lt(.16,.085,.045),"timberDark"),timberBench:fa(new lt(.11,.07,.045),"timberBench"),ironGreen:S1(new lt(.035,.085,.055),"ironGreen"),ironBlack:S1(new lt(.018,.018,.02),"ironBlack"),terracotta:Vl(),rubber:$l(),roof:Ul(),leaves:o1("leaves",.72),bracts:o1("bracts",.6),fronds:o1("fronds",.5),bark:Xn(),palmBark:Xn(new lt(.24,.19,.13),"palmbark"),pot:Bl(),ceramicBlue:Kn(null,new lt(.55,.62,.78),"ceramicBlue"),ceramicWhite:Kn(null,new lt(.8,.8,.76),"ceramicWhite"),coping:Yl(),steel:Zl(),poolTile:Ql(),awning:Hl(),lantern:ur(7),lanternPane:e2(),bulb:ur(55),foliageCore:Kl(),brass:Xl(),lawnLime:n0({key:"elena-rim",surface:`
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
}`}),junctionStone:n0({key:"elena-aggregate",surface:si+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Et.ox},${Et.oz});
  vec2 axis = vec2(${Et.ax},${Et.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${bo[0]} : (course < 2.5 ? ${bo[1]} : ${bo[2]});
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
}`}),lawn:n0({key:"elena-turf",uniforms:{uPoolPlan:{value:Yr()}},surface:`
${Br}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // The red mask stops short of the wall to support the bullnose at
  // grade. Below it that 27.5 mm overlap leaves grass inside the basin.
  // Cut the hidden turf back under the North rim only.
  if (abs(wp.y + 0.12) < 0.001) {
    bool middle = wp.z > 82.;
    vec3 plan = readPool(wp.xz, middle);
    if (plan.r > .5 || (!middle && plan.b > .33)) discard;
  }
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
}`}),cushion:nn(new lt(.72,.68,.6),"cushion"),lounger:nn(new lt(.75,.74,.72),"loungerframe"),lifeRing:nn(new lt(.75,.12,.06),"lifering"),lifeRingWhite:nn(new lt(.8,.8,.78),"liferingw"),soil:nn(new lt(.12,.08,.05),"soil"),timberGreen:fa(new lt(.035,.11,.06),"timberGreen"),coir:t2(),hose:nn(new lt(.03,.22,.06),"hose"),soilMound:o2()}}function M3(e,o,s){const{water:a,id:t}=o,r=new Ut,n=new Ut,l=new Ut;l.horizontal(a,El);const p=a.map(([d,c],i)=>{const[u,h]=a[(i+a.length-1)%a.length],[v,g]=a[(i+1)%a.length],b=Math.hypot(g-h,v-u);return(w,M)=>[d+(g-h)*w/b,M,c-(v-u)*w/b]});let f=0;for(let d=0;d<a.length;d++){const c=(d+1)%a.length,i=p[d],u=p[c],h=f+Math.hypot(a[d][0]-a[c][0],a[d][1]-a[c][1]);n.quadUV(i(0,-.4),u(0,-.4),u(0,0),i(0,0),[f,-.4],[h,-.4],[h,0],[f,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<v.length;g++){const b=v[g-1],w=v[g];r.quadUV(i(...b),u(...b),u(...w),i(...w),[f,0],[h,0],[h,.03],[f,.03])}f=h}for(const[d,c,i]of[[n,s.poolTile,"mosaic"],[r,s.coping,"coping"],[l,Jl(o),"water"]]){const u=new t0(d.build(),c);u.name=t+"-"+i,u.receiveShadow=!0,u.castShadow=i==="coping",e.add(u)}}function z3(e,o){const s=new Fo;s.name="pool-gardens";const a=[];for(const i of o)M3(s,i,e);const t=[],r=(i,u=.022)=>{const h=new Ws(i.map(v=>new N(...v)));t.push(new Js(h,i.length*7,u,10,!1))},n=(i,u)=>{t.push(new Eo(.055,.07,.028,16).translate(i,.014,u))};function l(i,u,h){const[v,g]=h,b=u[0]-i[0],w=u[1]-i[1],M=Math.hypot(b,w);for(const z of[-1,1]){const[k,A]=z<0?i:u,P=v+b*z/2,S=g+w*z/2;n(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+S)/2],[P,.56,S],[P,-.96,S]]),a.push({x:k,z:A,r:.09})}for(const z of[-.12,-.44,-.76])t.push(new go(M,.028,.1).rotateY(-Math.atan2(w,b)).translate(v,z,g))}for(const i of o)for(const u of i.ladders??[])l(...u);for(const{steps:i}of o){if(!i)continue;const{start:[u,h],forward:[v,g]}=i;for(const b of[-.35,.35]){const w=(z,k)=>[u+z*v-b*g,k,h+z*g+b*v],M=w(-.35,0);n(M[0],M[2]),r([M,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),a.push({x:M[0],z:M[2],r:.08})}}for(const[i,u]of o.flatMap(h=>h.showers??[]))n(i,u),r([[i,0,u],[i,1.8,u],[i-.03,1.99,u],[i-.19,2.13,u],[i-.33,2.13,u],[i-.36,2.09,u]],.024),t.push(new Eo(.031,.068,.046,20).translate(i-.36,2.07,u)),t.push(new Eo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(i-.041,1.04,u)),a.push({x:i,z:u,r:.07});const p=[],f=[];for(const[i,u]of o.flatMap(h=>h.covers??[]))p.push(new Eo(.14,.14,.008,48).translate(i,.004,u)),f.push(new Eo(.012,.012,.003,12).translate(i+.08,.009,u));for(const[i,u]of o.flatMap(h=>h.drains??[])){const h=new Ut;h.box(i-.19,0,u-.19,i+.19,.006,u+.19),p.push(h.build()),f.push(new Eo(.15,.15,.006,48).translate(i,.009,u));for(const v of[.054,.079,.104,.129])t.push(new Ts(v,.004,6,48).rotateX(Math.PI/2).translate(i,.013,u));for(let v=0;v<4;v++)t.push(new go(.27,.005,.008).rotateY(v*Math.PI/4).translate(i,.014,u));t.push(new Eo(.042,.042,.01,24).translate(i,.015,u))}for(const[i,u]of[[p,e.coping],[f,e.ironBlack]]){if(!i.length)continue;const h=new t0(Is(i),u);h.receiveShadow=!0,s.add(h)}const d=[],c=[];for(const{centre:i,rings:u}of o)for(const[h,v]of u??[]){const g=Math.atan2(i[0]-h,i[1]-v);n(h,v),t.push(new Eo(.025,.031,1.23,12).translate(h,.615,v));const b=w=>w.translate(0,0,.104).rotateY(g).translate(h,.92,v);t.push(new go(.042,.04,.21).rotateY(g).translate(h+.08*Math.sin(g),1.135,v+.08*Math.cos(g))),d.push(b(new Ts(.287,.064,14,56)));for(let w=0;w<4;w++)c.push(b(new Ts(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),c.push(b(new Ts(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));a.push({x:h,z:v,r:.13})}for(const[i,u]of[[t,e.steel],[d,e.lifeRing],[c,e.lifeRingWhite]]){if(!i.length)continue;const h=new t0(Is(i),u);h.castShadow=h.receiveShadow=!0,s.add(h)}return{group:s,obstacles:a}}function k3(e){const{group:o,obstacles:s}=z3(e,[Qn,Na]),a=new Ut,t=new Ut;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;t.box(n-.235,.048,.45,n+.235,.477,.454);for(let l=0;l<10;l++)a.box(n-.228,.062+.04*l,.454,n+.228,.09+.04*l,.472);t.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[t,e.ironBlack]]){const l=new t0(r.build(),n);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function S3(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,t);const l=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let f=1;f<l;f++)n.beginPath(),n.moveTo(f/l*512,0),n.lineTo(f/l*512,t),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=t*.06,n.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,t);let f=0;for(const d of e.split(" ")){const c=d.length*34;n.fillStyle="#14181e",n.fillRect(f,15,c,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(d,f+c/2,50,c-6),f+=c+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const f=512/e.length;n.clearRect(0,0,512,t),n.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((d,c)=>{d!==" "&&(n.fillStyle="#181923",n.fillRect(c*f+1,0,f-2,t),n.fillStyle="#fffced",n.fillText(d,(c+.5)*f,t*.54,f-5))})}const p=new Wa(r);return p.colorSpace=L1,p.anisotropy=4,p}function Tn(e,o=18){return new Dr(e.map(([s,a])=>new H0(s,a)),o)}function P3(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ut,s=64,a=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[p,f,d]of e){const c=d*Math.PI/180,i=Array.from({length:s},(u,h)=>{const v=2*Math.PI*h/s,g=Math.cos(v),b=Math.sin(v),w=g*p/1e3,M=b*p/1e3;return o.vertex([w,f/1e3,M],[g*Math.sin(c),Math.cos(c),b*Math.sin(c)],w,M)});for(let u=0;u<s;u++){const h=(u+1)%s;r.length?(o.tri(r[u],i[u],i[h]),o.tri(r[u],i[h],r[h])):o.tri(a,i[u],i[h])}r=i}for(let p=0;p<s;p++)o.tri(t,r[(p+1)%s],r[p]);const n=n0({key:"elena-lawn-cover",surface:`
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
}`}),l=new t0(o.build(),n);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function A3(e,o){const s=(d,c,i=e.painted)=>{const u=yo.furniture.find(v=>v.id===d),h=new t0(c.build(),i);h.name=d+(i===e.painted?"":"-canopy"),h.rotation.y=(u.turn??0)*Math.PI/180,h.position.set(u.at[0],kn,u.at[1]),h.castShadow=h.receiveShadow=!0,o.add(h)};function a(d,c,i,u,h=!1){const v=i+u*.21;for(const g of[c-.21,c+.21]){for(const b of[v,i-u*.21])d.box(g-.015,0,b-.015,g+.015,b===v?.85:h?.62:.42,b+.015);h&&d.box(g-.02,.62,i-.23,g+.02,.66,i+.23)}d.box(c-.23,.42,i-.23,c+.23,.46,i+.23);for(let g=0;g<4;g++){const b=.515+.097*g;d.box(c-.225,b,v-.016,c+.225,b+.072,v+.016)}}const t=new Ut,r=new Ut;t.box(-.9,.725,-.45,.9,.755,.45);for(const d of[-1,1]){for(const c of[-.84,.84])t.box(c-.02,0,d*.39-.02,c+.02,.725,d*.39+.02);for(const c of[-.55,0,.55])a(t,c,d*.75,d)}a(r,0,0,1,!0),s("np-patio-dining-a",t),s("np-patio-armchair",r);const n=new Ut,l=new Ut;n.box(-.21,0,-.21,.21,.08,.21),n.box(-.023,.08,-.023,.023,2.76,.023),n.box(-.045,2.76,-.045,.045,2.81,.045);const p=.79;for(let d=0;d<4;d++){const c=d*Math.PI/2,i=Math.cos(c),u=Math.sin(c),h=(v,g,b)=>[v*i-b*u,g,v*u+b*i];l.quad(h(-p,2.33,p),h(p,2.33,p),h(.03,2.77,.03),h(-.03,2.77,.03)),l.quad(h(-p,2.24,p),h(p,2.24,p),h(p,2.33,p),h(-p,2.33,p))}s("np-patio-parasol",n);const f=n0({key:"np-patio-canvas",params:{side:Go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});s("np-patio-parasol",l,f)}function E3(e,o){const s=new Fo;s.name="props";const a=[],t=[];for(const M of o.signs){const z=M.h??(M.text.length<=3?.18:.22),k=new Gr(M.w,z),A=Kn(S3(M.text,M.w,M.darkTiles),new lt(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),P=new t0(k,A);P.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),P.lookAt(M.x+M.nx,M.y,M.z+M.nz),s.add(P)}const r=Tn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Tn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Tn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Tn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),f=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],d=Tn(f,32),c=d.getIndex().array,i=(f.length-1)*6,u=[],h=[];for(let M=0;M<c.length;M+=i){const z=M+i;u.push(...c.subarray(M,z-6)),h.push(...c.subarray(z-6,z))}d.setIndex(u.concat(h)),d.clearGroups(),d.addGroup(0,u.length,0),d.addGroup(u.length,h.length,1);const v=n0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${tt.toFixed(4)};
      vec2 delta = wp.xz - vec2(${Ue.ox},${Ue.oz});
      float across = dot(delta, vec2(${Ue.cx},${Ue.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${Ue.ax},${Ue.az}));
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
    }`}),g=(M,z,k,A,P="none",S=!1,T=0)=>{const $=T?new t0(d,[v,e.soil]):new t0(S?l:A?r:n,S?e.ceramicBlue:e.pot);T&&!A&&$.scale.set(.66,.64,.66),$.position.set(M,z+(T?.012*(A?1:.7):.03),k);const F=new t0(p,T?v:e.pot);F.position.set(M,z,k),F.scale.setScalar(A?1:.7),F.receiveShadow=!0,s.add(F),$.rotation.y=M*3.1,$.castShadow=!0,$.receiveShadow=!0,s.add($);const se=A?.5:S?.55:.31;a.push({x:M,y:z+se+(T&&A?.47-T*.055:A?.45:.26),z:k,r:T&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!T}),t.push({x:M,z:k,r:A?.38:.25})};for(const M of[-1,1]){const[z,k]=oe(Ue,8.25,M);g(z,tt,k,!0,"none",!1,M)}const b=new Ut,w=new Ut;for(const[M,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=oe(Ue,M,z),P=(S,T,$,F,se,H,W)=>{const[ae,de]=oe(Ue,M+T,z+$);S.obox(ae,de,Ue.ax,Ue.az,F,se,tt+H,tt+W)};P(b,0,0,.677,.395,0,.255),P(w,0,0,.636,.357,.255,.292);for(const S of[-1,1])P(b,S*.33,0,.04,.42,.255,.314),P(b,0,S*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),a.push({x:k,y:tt+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let S=0;S<3;S++){const[T,$]=oe(Ue,M+.24*S,z);a.push({x:T,y:tt+.81+S*.23+(z>0?.12:0),z:$,r:.34+.03*S,n:235,hall:!0})}}for(const M of[new t0(b.build(),e.painted),new t0(w.build(),e.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",s.add(M);for(const[M,z,k]of[[1.78,-S0+.35,!0],[1.68,S0-.35,!0],[5.6,-S0+.3,!1]]){const[A,P]=oe(K0,M,z);g(A,l0,P,k,"none",!k)}for(const M of[-1,1]){const[z,k]=oe(N0,qo-1.72,M*.86);g(z,l0,k,!1,"red")}for(const[M,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(M,0,z,!1,"red");{const M=new Ut,[z,k]=oe(K0,5.75,S0-.28),A=K0.ax,P=K0.az;for(let T=-2;T<=2;T++)M.obox(z+K0.cx*T*.082,k+K0.cz*T*.082,A,P,1.5,.074,.42,.46);for(const T of[.55,.67,.79])M.obox(z+K0.cx*.17,k+K0.cz*.17,A,P,1.5,.045,T,T+.105);for(const T of[-.65,.65])M.obox(z+A*T,k+P*T,A,P,.06,.4,0,.42),M.obox(z+A*T+K0.cx*.17,k+P*T+K0.cz*.17,A,P,.05,.05,.42,.9);const S=new t0(M.build().translate(0,l0,0),e.timberBench);S.castShadow=!0,S.receiveShadow=!0,s.add(S),t.push({x:z+A*.5,z:k+P*.5,r:.35},{x:z-A*.5,z:k-P*.5,r:.35})}return A3(e,s),s.add(P3()),{group:s,balls:a,obstacles:t}}const I3=`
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
}`,T3=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function q3(e){const o=new Fo;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),n=new Float32Array(t.n*4);for(let h=0;h<t.n;h++)n[h*4]=Math.random(),n[h*4+1]=Math.random(),n[h*4+2]=Math.random(),n[h*4+3]=Math.random();const l=new zo;l.setAttribute("position",new m1(r,3)),l.setAttribute("aSeed",new m1(n,4));const p=t.a1-t.a0,f=t.c1-t.c0,d=new W1({vertexShader:I3,fragmentShader:T3,uniforms:{uTime:Xt.uTime,uSunColor:Xt.uSunColor,tShadow:{value:null},uShadowMat:{value:new O0},uBoxMin:{value:new N(0,t.y0,0)},uBoxSize:{value:new N(p,t.y1-t.y0,f)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:sc,depthWrite:!1,transparent:!0}),c=new nc(l,d);c.frustumCulled=!1;const[i,u]=oe(t.f,t.a0,t.c0);c.matrixAutoUpdate=!1,c.matrix.makeBasis(new N(t.f.ax,0,t.f.az),new N(0,1,0),new N(t.f.cx,0,t.f.cz)),c.matrix.setPosition(i,0,u),c.renderOrder=20,o.add(c),s.push(d)}return{group:o,bind:(t,r)=>{const n=t.shadow.map;for(const l of s)l.uniforms.tShadow.value=n?n.texture:null,l.uniforms.uShadowMat.value.copy(t.shadow.matrix),l.uniforms.uPx.value=r,l.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,l.visible=!!n}}}async function G3(e,o,s){const a=new Fo;a.name="world";const t=y3(),r=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const n=Nl(r2(c2)),l=new t0(G2(hi),n);l.receiveShadow=!0,l.name="ground",a.add(l);{const C=new zo,le=[[1,Io,-dt,.12],[U0.level.rampLength,Io,.12,dt],[Io,C0.a1,-C0.hw,C0.hw],[so.a0,so.a1+.3,-1.7,so.hw]],me=[],Ae=[];for(const[Xe,Ct,h0,m0]of le){const w0=me.length/3;for(const[A0,E0]of[[Xe,h0],[Ct,h0],[Ct,m0],[Xe,m0]]){const[L0,x0]=oe(Ue,A0,E0);me.push(L0,tt,x0)}Ae.push(w0,w0+2,w0+1,w0,w0+3,w0+2)}if(C.setAttribute("position",new q0(me,3)),C.setAttribute("normal",new q0(me.map((Xe,Ct)=>Ct%3===1?1:0),3)),C.setAttribute("uv",new q0(new Array(me.length/3*2).fill(0),2)),C.setIndex(Ae),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let Xe=0;Xe<Ae.length;Xe+=3)[Ae[Xe+1],Ae[Xe+2]]=[Ae[Xe+2],Ae[Xe+1]];C.setIndex(Ae),C.computeVertexNormals()}const pt=new t0(C,n);pt.receiveShadow=!0,a.add(pt)}await r();const p=new Ut,f=(C,le,me,Ae,Le,pt,Xe=pt)=>{const Ct=(h0,m0,w0)=>{const[A0,E0]=oe(C,h0,m0);return[A0,w0,E0]};p.quad(Ct(le,Ae,pt),Ct(le,Le,pt),Ct(me,Le,Xe),Ct(me,Ae,Xe))},d=-1.075;f(Et,0,vo,d,.02,0,l0);const[c,i]=oe(Et,0,d),[u,h]=oe(Et,vo,d),v=[-Et.cx,0,-Et.cz];p.tri(p.vertex([c,0,i],v,0,0),p.vertex([u,l0,h],v,vo,l0),p.vertex([u,0,h],v,vo,0)),bo.forEach((C,le)=>f(Et,C,bo[le+1]??vo,.02,.78,l0*(le+1)/bo.length)),a.add(R2(t,n)),a.add(D2(t)),a.add(q2(t,n)),a.add(W2(t,s.foliageDensity)),f(Et,vo,Lr,-1.12,1.12,l0);const g=(C,le=!1)=>{const me=Xe=>zt(Et,...oe(K0,Xe,C))[1],Ae=le?xo:(-1.12-me(0))/(me(1)-me(0)),[Le,pt]=oe(K0,Ae,C);return[Le,l0+(le?.001:0),pt]};p.quad(g(-S0),g(S0),g(S0,!0),g(-S0,!0)),f(Ro,0,u0.end,-.64,u0.across[0],0,.5),u0.risers.forEach((C,le)=>f(Ro,C+Fs,u0.risers[le+1]??u0.end,u0.across[0],u0.across[1],.5*(le+1)/u0.risers.length)),a.add(F2(t));const b=Ho.find(C=>C.id==="miguel-inner");for(let C=1;C<b.pts.length;C++){const[le,me]=b.pts[C-1],[Ae,Le]=b.pts[C],pt=z0([le,me],[Ae-le,Le-me]);f(pt,-.07,Math.hypot(Ae-le,Le-me)+.07,-1.15,1.15,l0+5e-4*C)}const w=(C,le)=>{const[me,Ae]=oe(N0,-.35,C);if(le)return[me,l0+.002,Ae];const pt=(-1.5-zt(to,me,Ae)[1])/(N0.ax*to.cx+N0.az*to.cz);return[me+N0.ax*pt,l0,Ae+N0.az*pt]};p.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Kr.draw(p);const M=new t0(p.build(),n);M.receiveShadow=!0,M.name="cervantes-upper-lane",a.add(M),o(.2,"Raising the walls");const z=b3(t);z.signs.push(...Ec),a.add(z.group),a.add(n2(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=k3(t);a.add(k.group);const A=E3(t,z);a.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],S=(C,le)=>{if(y2(C,le))return!1;const[me,Ae]=zt(Ue,C,le);if(x2(me,Ae)||me>=C0.a1-.34&&me<=so.a1&&Math.abs(Ae)<so.hw)return!1;const Le=me>Io-.55?1.15:dt;let pt=me>=-1.38&&me<C0.a1-.34&&Math.abs(Ae)<Le-.22;if(y1(me,Ae,.22)&&(pt=!0),me>=0&&me<C0.a1&&Math.abs(Ae)<dt&&!pt)return!1;for(const R0 of Ho){const ao=_s(R0,C,le);ao.d<=R0.hw-.05&&ao.s>=R0.walk[0]&&ao.s<=R0.walk[1]&&(pt=!0)}if(!pt)for(const R0 of wo)Ao(R0,C,le,-.22)&&(pt=!0);!pt&&C>s0.x0+.25&&C<s0.x1&&le>s0.z0+.25&&le<s0.z1-.25&&(pt=!0),!pt&&C>-137.65&&C<-119.7&&le>85.8&&le<99.3&&(pt=Pa(C,le)||C>-137.58+Math.max(0,le-89.43)*.45&&C<-121&&le>86.3&&le<98);const[Xe,Ct]=zt(ea,C,le);Xe>=-.56&&Xe<Rs-.22&&Math.abs(Ct)<.31&&(pt=!0);const[h0,m0]=zt(Ro,C,le);if(h0>=0&&h0<u0.end&&(m0<-.6||m0>u0.across[1])&&Math.abs(m0)<1.4||h0>2.4&&h0<3.7&&Math.abs(m0)>.61&&Math.abs(m0)<1.4||(pt=xc(C,le)||wl(C,le)||sr(C,le)||(kc(C,le)??pt),gc(C,le)||!pt&&!mc(C,le))||C<-181&&le>9&&le<25.3&&(is(C,le,gr)||J1(C,le,gr)<.25)||le>89&&le<101&&C<-134&&C>-140&&(is(C,le,A1)||J1(C,le,A1)<.22))return!1;const[w0,A0]=zt(N0,C,le);if(w0>qo-1.39&&w0<qo-.78&&Math.abs(A0)>.8&&Math.abs(A0)<1.8||w0>-.78&&w0<.1&&Math.abs(A0)>.63&&Math.abs(A0)<1.9)return!1;const[E0,L0]=zt(Jt,C,le);if(w2(E0,L0)||E0>-1&&E0<.4&&Math.abs(L0)>.51&&Math.abs(L0)<3.9)return!1;const[x0,po]=zt(K0,C,le);if(Math.abs(x0-xo+.15)<.36&&Math.abs(po)>.9&&Math.abs(po)<S0+.3||x0>Uo-.48&&x0<Uo+.15&&Math.abs(po)>1.14&&Math.abs(po)<1.94||Sl(C,le,.38)||kl(C,le,.38))return!1;for(const R0 of P)if(Math.hypot(C-R0.x,le-R0.z)<R0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const T=B2(t,z,s.foliageDensity,(C,le,me)=>E1(C,le,me),A.balls);a.add(T.group);const $=l2(T.group,t,s.foliageDensity);for(const C of T.obstacles)P.push(C);await r();const F=[];for(const C of z.lanterns.filter(le=>le.hanging)){const le=new ac(16761993,1.3,6.5,2);le.position.set(C.x,C.y-.9,C.z),le.castShadow=!1,a.add(le),F.push(le)}const se=[];{const[C,le]=oe(Ue,Io/2,0);se.push([C,le,Ue.ax,Ue.az,Io/2,dt,ls,2.4]);const[me,Ae]=oe(K0,(xo+Uo)/2,0),[Le,pt]=oe(N0,qo/2,0);se.push([Le,pt,N0.ax,N0.az,qo/2,1.27,Ko,1.5]),se.push([me,Ae,K0.ax,K0.az,(xo-Uo)/2,S0,Ko,2.2])}wn("covered passages",se.length,Xt.uCoverA.value.length),se.forEach((C,le)=>{Xt.uCoverA.value[le].set(C[0],C[1],C[2],C[3]),Xt.uCoverB.value[le].set(C[4],C[5],C[6],C[7])});const H=se.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=C0.a0,le=so.a1,[me,Ae]=oe(Ue,(C+le)/2,0);H.push({cx:me,cz:Ae,ax:Ue.ax,az:Ue.az,halfLen:(le-C)/2,halfWidth:C0.hw+.2,height:3.6,density:.18})}wn("shaft air boxes",H.length,$0.air);const W=(C,le)=>{for(const me of se){const Ae=C-me[0],Le=le-me[1],pt=Ae*me[2]+Le*me[3],Xe=-Ae*me[3]+Le*me[2];if(Math.abs(pt)<me[4]&&Math.abs(Xe)<me[5]+.1)return Math.min(1,(me[4]-Math.abs(pt))/2)}return 0},ae=(C,le)=>{for(const Le of ci.mats){const pt=C-Le.x,Xe=le-Le.z,Ct=Math.cos(Le.angle),h0=Math.sin(Le.angle);if(Math.abs(Ct*pt+h0*Xe)<Le.along&&Math.abs(-h0*pt+Ct*Xe)<Le.across)return"pebble"}const[me,Ae]=zt(Ue,C,le);if(y1(me,Ae)&&Math.abs(Ae)>dt)return"tile";if(me>0&&me<1.65&&Ae>.12&&Ae<dt)return"rubber";for(const Le of wo)if(Ao(Le,C,le)&&Le.kind===2)return"glaze";if(sr(C,le)&&Rr(C,le)[0]>=.15)return"tile";if(Pa(C,le)||le>85&&C>-139)return"deck";for(const Le of Ho)if(_s(Le,C,le).d<Le.hw&&Le.kind===2)return"glaze";return"tile"},de=q3([{f:Ue,a0:.2,a1:Io,c0:-dt+.05,c1:dt-.05,y0:tt+.1,y1:ls-.1,n:1400},{f:Ue,a0:Io,a1:so.a1,c0:-1.7,c1:so.hw,y0:tt+.1,y1:3.3,n:1600}]);a.add(de.group),e.add(a),o(1,"Ready");const ce=[...T.emitters,{x:z1[0],z:z1[1],kind:"pool"},{x:M1[0],z:M1[1],kind:"pool"}];return{group:a,sections:$,mats:t,arch:z,walkable:S,groundY:Qr,surfaceAt:ae,coverAt:W,airs:H,lights:F,emitters:ce,motes:de}}const D3=2.1,zr=3.8,_3=.75;class j3{constructor(o){Be(this,"x",0);Be(this,"z",0);Be(this,"yaw",0);Be(this,"pitch",0);Be(this,"eye",1.62);Be(this,"y",0);Be(this,"vx",0);Be(this,"vz",0);Be(this,"phase",0);Be(this,"crouchT",0);Be(this,"yawVel",0);Be(this,"dip",0);Be(this,"lastGround",0);Be(this,"onStep",null);Be(this,"speed",0);this.env=o}teleport(o,s,a,t,r){this.x=o,this.z=s,this.yaw=a*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,a){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?_3:s.run?zr:D3,n=Math.sin(this.yaw),l=-Math.cos(this.yaw),p=Math.cos(this.yaw),f=Math.sin(this.yaw);let d=n*s.move.y+p*s.move.x,c=l*s.move.y+f*s.move.x;const i=Math.hypot(d,c);i>1&&(d/=i,c/=i);const u=d*r,h=c*r,v=i>.01?7:9;this.vx+=(u-this.vx)*Math.min(1,o*v),this.vz+=(h-this.vz)*Math.min(1,o*v);const g=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<w;P++){const S=this.vx*o/w,T=this.vz*o/w,$=this.x+S,F=this.z+T;this.env.walkable($,F)?(this.x=$,this.z=F):this.env.walkable($,this.z)?(this.x=$,this.vz*=.5):this.env.walkable(this.x,F)?(this.z=F,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-g,this.z-b);this.speed=o>0?M/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,a){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,n=Math.min(1,this.speed/zr),l=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),f=Math.sin(a*1.6)*.004*r,d=Math.cos(this.yaw),c=Math.sin(this.yaw);o.position.set(this.x+d*p,this.y+t+l+f-this.dip*r,this.z+c*p),o.rotation.order="YXZ";const i=Wt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,i)}}function kr(e,o,s=!1){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);let l=0,p=0,f=0;for(let d=0;d<a;d++){const c=Math.random()*2-1;s?(l=.99765*l+c*.099,p=.963*p+c*.2965,f=.57*f+c*1.0526,n[d]=(l+p+f+c*.1848)*.18):n[d]=c}}return t}function Sr(e,o,s){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);for(let l=0;l<a;l++){const p=l/e.sampleRate;n[l]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const l of s){const p=Math.floor((l+r*.0031)*e.sampleRate);p<a&&(n[p]+=.6*(1-l/o))}}return t}class W3{constructor(o){Be(this,"ctx",null);Be(this,"master");Be(this,"dry");Be(this,"wetIn");Be(this,"wetOut");Be(this,"passageSend");Be(this,"courtSend");Be(this,"noise");Be(this,"pink");Be(this,"cicadas",[]);Be(this,"pools");Be(this,"poolGain");Be(this,"poolPanner");Be(this,"outside");Be(this,"nextSong",0);Be(this,"nextVoice",0);Be(this,"birds");Be(this,"whistle");Be(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=kr(s,3),this.pink=kr(s,6,!0);const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(a).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=Sr(s,.75,[.009,.018,.027,.041,.055]);const n=s.createConvolver();n.buffer=Sr(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=s,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,s,a,t=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=s,n.positionZ.value=a,n}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const p=o.createGain();p.gain.value=.009,l.connect(p).connect(n.gain),l.start(),t.connect(r).connect(n).connect(this.outside)}for(const[t,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const p=o.createGain();p.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/r;const d=o.createGain();d.gain.value=.022,f.connect(d).connect(p.gain);const c=o.createGain();c.gain.value=420,f.connect(c).connect(l.frequency),f.start(),this.loop(this.pink,n).connect(l).connect(p).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,a=[];for(const t of s)a.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&a.push(t);for(const t of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const l=o.createGain();l.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const f=o.createGain();f.gain.value=.5,p.connect(f).connect(l.gain),p.start();const d=o.createGain();d.gain.value=0;const c=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(n).connect(l).connect(d).connect(c),c.connect(this.dry),c.connect(this.wetIn),this.cicadas.push({g:d,p:c,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const l=o.createGain();l.gain.value=300,n.connect(l).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const a=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(c=>{const i=Math.hypot(o-c.x,s-c.z);return i>5&&i<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const l=this.panner(n.x,4.4,n.z,8,.65);l.connect(this.outside);const p=.91+Math.random()*.18;let f=a.currentTime+.04;const d=(c,i,u,h,v)=>{const g=a.createOscillator();g.setPeriodicWave(this.whistle);const b=c*(.9+Math.random()*.2);g.frequency.setValueAtTime(i*p,f),g.frequency.exponentialRampToValueAtTime(u*p,f+b*.32),g.frequency.exponentialRampToValueAtTime(h*p,f+b*.86),g.frequency.exponentialRampToValueAtTime(h*p*.92,f+b);const w=a.createGain();w.gain.setValueAtTime(0,f);const M=v*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(M,f+.012),w.gain.exponentialRampToValueAtTime(M*.65,f+b*.62),w.gain.linearRampToValueAtTime(0,f+b),g.connect(w).connect(l),g.start(f),g.stop(f+b),f+=b+.008+Math.random()*.014};if(!t)d(.19,1740,2310,2100,.021),d(.1,2040,1790,1590,.016),f+=.08+Math.random()*.12,d(.13,1470,1690,2590,.019),Math.random()<.7&&d(.15,2610,2490,1780,.014);else{d(.095,2980,3550,2460,.012),f+=.1;const c=3+Math.floor(Math.random()*4);for(let i=0;i<c;i++){const u=3420-i*95;d(.062,u,u*1.15,u*.75,.012-i*.001)}}this.nextSong=f+2.2+Math.random()*4.8}step(o,s,a){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const l=t.createBiquadFilter(),p=t.createBiquadFilter(),f=t.createGain(),d=(a?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let c=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,c=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,c=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,c=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,c=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,c=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(.32*d,r+.004),f.gain.exponentialRampToValueAtTime(.001,r+c),n.playbackRate.value=.94+Math.random()*.12,n.connect(l).connect(p).connect(f),f.connect(this.dry),f.connect(this.wetIn),n.start(r,Math.random()*2,c+.02),o==="pebble")for(let i=1;i<3;i++){const u=t.createBufferSource();u.buffer=this.noise;const h=t.createGain();h.gain.setValueAtTime(0,r+i*.025),h.gain.linearRampToValueAtTime(.12*d,r+i*.025+.003),h.gain.exponentialRampToValueAtTime(.001,r+i*.025+.04),u.connect(l),u.connect(h).connect(this.dry),u.start(r+i*.025,Math.random()*2,.05)}}update(o,s,a,t,r,n){if(!this.ctx)return;const l=this.ctx,p=l.listener,f=l.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,f,.05),p.positionY.setTargetAtTime(s,f,.05),p.positionZ.setTargetAtTime(a,f,.05),p.forwardX.setTargetAtTime(Math.sin(t),f,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(t),f,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,f,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),f,.3),this.cicadas.forEach((i,u)=>{const h=Math.max(0,Math.sin(n*(.09+u*.013)+u*2.1));i.g.gain.setTargetAtTime(.019*h*h*(1-.6*r),f,.5)});let d=1/0,c;for(const i of this.pools){const u=Math.hypot(o-i.x,a-i.z);u<d&&(d=u,c=i)}c&&(this.poolPanner.positionX.value=c.x,this.poolPanner.positionZ.value=c.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-d/14),f,.4),this.outside.gain.setTargetAtTime(1-r*.59,f,.32),this.enabled&&f>=this.nextSong&&this.song(o,a)}}const Pi=z0([-100.46,74.56],[45.08,-26.42]),C3=(e,o)=>oe(Pi,e,o),eh=(e,o)=>zt(Pi,e,o),L3={x0:-125,x1:-46,z0:38,z1:154};function rn(e,o,s,a,t,r,n){const[l,p]=C3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:l,z:p,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const va=[rn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),rn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),rn("E2B","Eva · bench",2727,38.4,0,235,-20),rn("E2C","Teodoro · inland",2493,0,40,329.6,-15),rn("E2D","Eva · paving",2732,18.8,0,218,-45),rn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ga,Pr]=_i.find(e=>e.id==="jorge").points,R3=z0([ga[0],ga[1]],[Pr[0]-ga[0],Pr[1]-ga[1]]),F3=(e,o)=>oe(R3,e,o),N3={x0:-140,x1:-15,z0:100,z1:198};function cn(e,o,s,a,t,r,n,l){const[p,f]=F3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:p,z:f,yaw:r,pitch:n,fov:62,note:l}}const wa=[cn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),cn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),cn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),cn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),cn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),cn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],V3=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),$3=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],U3={x0:-130,x1:49,z0:90,z1:245},xa=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...$3,...V3],k0=e=>document.getElementById(e);function qn(e,o){k0("loader-bar").style.width=Math.round(e*100)+"%",k0("loader-text").textContent=o}function D1(e){const o=k0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",k0("loader").hidden=!0}const O3=()=>new Promise(e=>requestAnimationFrame(()=>e()));function H3(e,o){if(Ao(wo[1],e,o)||Ao(wo[2],e,o))return"Calle Elena · covered walkway";if(Ao(wo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>s0.x0&&e<s0.x1&&o>s0.z0&&o<s0.z1)return"North pool";let s="",a=9;for(const t of Ho){const r=_s(t,e,o).d;r<a&&(a=r,s=t.name)}return s}async function B3(){var et;const e=Cc(),o=xa.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),s=va.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),a=wa.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),t=s?va[0]:a?wa[0]:o?xa[0]:x1[0];!s&&!o&&!a&&h2();{const ee=new URLSearchParams(location.search);ee.get("el")&&(un.el=Number(ee.get("el"))),ee.get("az")&&(un.az=Number(ee.get("az")))}En&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=k0("view"),n=new vr(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:En&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=vr.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let l;try{l=new nl(r,()=>n.value)}catch(ee){D1("WebGL 2 is required. "+ee.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){D1("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const p=l.renderer,f=new j1,d=new rc(62,16/9,.05,400);f.add(d),qn(.05,"Lighting the sky");const c=new fl(p);f.add(c.dome);const i=new ic(16777215,1);i.castShadow=!0,f.add(i,i.target),l.sun=i;const u=new cc(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),d.add(u,u.target);let h=t.shafts??1;l.viewEV=t.ev??0;let v=ar(n.value.time);const g=()=>{v=ar(n.value.time),i.color.copy(v.colour),i.intensity=Xt.uSunIntensity.value,l.sunColor.copy(v.colour).multiplyScalar(Xt.uSunIntensity.value/7),l.shaftGain=(n.value.time==="golden"?3.45:1)*h,l.flare=n.value.time==="midday"?.5:1,f2(i,v.dir,Bs[n.value.quality].shadowSize,s?L3:a?N3:o&&U3),p.shadowMap.needsUpdate=!0,c.refreshEnvironment(f);const ee=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),ve=Xt.uSunIntensity.value*Math.pow(ee,.6)*.42*(1+.9*Xt.uSkyWarm.value);Xt.uGroundBounce.value.setRGB(v.colour.r*.4*ve,v.colour.g*.26*ve,v.colour.b*.17*ve)},b=Bs[n.value.quality];l.setQuality(b);const w=()=>Math.min(window.devicePixelRatio||1,2),M=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[ee,ve]=M();l.fit(ee,ve,e.w?1:w()),d.aspect=ee/ve,d.fov=ee<ve?78:62,d.updateProjectionMatrix()};z(),g(),qn(.15,s?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await O3();const k=s||a||o?null:d2().catch(ee=>(console.warn("Miguel banana unavailable",ee),null)),A=s?(await Ua(async()=>{const{buildEva:ee}=await import("./index-Cbit4amu.js");return{buildEva:ee}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(f):a?(await Ua(async()=>{const{buildJorge:ee}=await import("./index-BX1hqV6x.js");return{buildJorge:ee}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(f):o?await(await Ua(async()=>{const{buildCoast:ee}=await import("./index-Cacp6WFu.js");return{buildCoast:ee}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(f):await G3(f,(ee,ve)=>qn(.15+.7*ee,ve),b),P=await k;P&&((et=A.group.getObjectByName("W1"))==null||et.add(P)),l.setAirBoxes(A.airs),p.shadowMap.needsUpdate=!0;const S=new j3({walkable:A.walkable,groundY:A.groundY});function T(ee=!1){var ve;(ve=A.sections)!=null&&ve.update(S.x,S.z,ee)&&(p.shadowMap.needsUpdate=!0)}const $=new W3(A.emitters);$.setEnabled(n.value.sound);const F=s??a??o??Wc(e.cam),se=(ee,ve=!0)=>{S.teleport(ee.x,ee.z,ee.yaw,ee.pitch,ee.y),T(!0);const be=ee.time??"golden";ve&&(l.viewEV=ee.ev??0);const Fe=ee.sunEl??NaN,ht=ee.sunAz??NaN,$e=ve?ee.warm??0:Xt.uSkyWarm.value,Ye=!(Object.is(Gs.el,Fe)&&Object.is(Gs.az,ht))||$e!==Xt.uSkyWarm.value;if(Xt.uSkyWarm.value=$e,ve&&(h=ee.shafts??1,l.shaftGain=(n.value.time==="golden"?3.45:1)*h,Gs.el=Fe,Gs.az=ht),ve&&(!e.time&&n.value.time!==be||Ye)){e.time||(n.value.time=be),g();const Ce=document.getElementById("s-time");Ce&&(Ce.value=be)}if(l.glareWorld=null,l.glareAmt=0,ve&&ee.glare){S.apply(d,0,0),d.updateMatrixWorld();const ot=new N(ee.glare[0]*2-1,ee.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();l.glareWorld=d.position.clone().addScaledVector(ot,11),l.glareAmt=ee.glare[2]}const Ee=k0("compare");Ee.src="photos-ref/"+ee.photo+".jpg"};se(F??t,!!F),S.apply(d,0,0),qn(.92,"Compiling shaders"),await p.compileAsync(f,d),qn(1,"Ready"),k0("loader").hidden=!0;let H=e.autostart||!e.hud?"play":"title",ae=!!F&&(!e.hud||e.autostart)&&!e.hud;const de=new Set,ce={move:new H0,run:!1,crouch:!1,lookDX:0,lookDY:0};let C=!1,le=!1;const me={id:-1,x:0,y:0,cx:0,cy:0},Ae={id:-1,x:0,y:0};let Le=!1,pt=0,Xe=0;const Ct=.0022,h0=k0("hud"),m0=k0("panel"),w0=k0("title"),A0=ee=>{const ve=k0("toast");ve.textContent=ee,ve.classList.add("show"),clearTimeout(A0.h),A0.h=window.setTimeout(()=>ve.classList.remove("show"),1800)},E0=ee=>{H=ee,w0.hidden=ee!=="title",h0.hidden=ee==="title"||!e.hud,m0.hidden=ee!=="pause",ee!=="play"&&document.pointerLockElement&&document.exitPointerLock()};E0(H);const L0=()=>{H==="play"&&n.value.sound&&$.start()};window.addEventListener("click",L0),window.addEventListener("pointerdown",L0),window.addEventListener("touchend",L0,{passive:!0});const x0=()=>{if(!(En||!e.hud))try{const ee=r.requestPointerLock();ee&&typeof ee.catch=="function"&&ee.catch(()=>{})}catch{}};k0("explore").addEventListener("click",()=>{ae=!1,E0("play"),x0()});const po=()=>E0("pause");k0("title-gear").addEventListener("click",po),k0("btn-pause").addEventListener("click",po),k0("panel-close").addEventListener("click",()=>E0(w0.hidden||H!=="title"?"play":"title")),k0("btn-resume").addEventListener("click",()=>{E0("play"),x0()}),k0("btn-restart").addEventListener("click",()=>{se(t),E0("play"),x0(),A0(s?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&H==="play"&&!En&&E0("pause")}),r.addEventListener("click",()=>{H==="play"&&!document.pointerLockElement&&x0()}),window.addEventListener("keydown",ee=>{var ve,be;ee.repeat||L0(),de.add(ee.code),ee.code==="Escape"&&(H==="pause"?(E0("play"),x0()):H==="play"&&E0("pause")),H==="play"&&(ee.code==="KeyF"&&!ee.shiftKey&&(n.set("flashlight",!n.value.flashlight),A0(n.value.flashlight?"Torch on":"Torch off")),ee.code==="KeyF"&&ee.shiftKey&&((be=(ve=document.documentElement).requestFullscreen)==null||be.call(ve)),ee.code==="KeyG"&&(n.set("bounce",!n.value.bounce),A0(n.value.bounce?"Bounced light on":"Bounced light off")),ee.code==="KeyC"&&(C=!C),ee.code==="KeyP"&&F0())}),window.addEventListener("keyup",ee=>de.delete(ee.code)),window.addEventListener("blur",()=>de.clear()),document.addEventListener("mousemove",ee=>{H==="play"&&(document.pointerLockElement===r?(ce.lookDX+=ee.movementX*Ct,ce.lookDY+=ee.movementY*Ct):Le&&(ce.lookDX+=(ee.clientX-pt)*Ct*1.4,ce.lookDY+=(ee.clientY-Xe)*Ct*1.4,pt=ee.clientX,Xe=ee.clientY))}),r.addEventListener("mousedown",ee=>{Le=!0,pt=ee.clientX,Xe=ee.clientY}),window.addEventListener("mouseup",()=>Le=!1);const R0=k0("stick"),ao=R0.querySelector("i");R0.addEventListener("touchstart",ee=>{const ve=ee.changedTouches[0],be=R0.getBoundingClientRect();me.id=ve.identifier,me.cx=be.left+be.width/2,me.cy=be.top+be.height/2,me.x=(ve.clientX-me.cx)/(be.width/2),me.y=(ve.clientY-me.cy)/(be.height/2),ee.preventDefault()},{passive:!1});const _o=ee=>{for(const ve of Array.from(ee.changedTouches))if(ve.identifier===me.id){const be=R0.getBoundingClientRect();let Fe=(ve.clientX-me.cx)/(be.width/2),ht=(ve.clientY-me.cy)/(be.height/2);const $e=Math.hypot(Fe,ht);$e>1&&(Fe/=$e,ht/=$e),me.x=Fe,me.y=ht,ao.style.transform="translate("+Fe*34+"px,"+ht*34+"px)"}else ve.identifier===Ae.id&&(ce.lookDX+=(ve.clientX-Ae.x)*.0048,ce.lookDY+=(ve.clientY-Ae.y)*.0048,Ae.x=ve.clientX,Ae.y=ve.clientY);ee.preventDefault()},B0=ee=>{for(const ve of Array.from(ee.changedTouches))ve.identifier===me.id&&(me.id=-1,me.x=me.y=0,ao.style.transform=""),ve.identifier===Ae.id&&(Ae.id=-1)};r.addEventListener("touchstart",ee=>{if(H!=="play")return;const ve=ee.changedTouches[0];Ae.id<0&&(Ae.id=ve.identifier,Ae.x=ve.clientX,Ae.y=ve.clientY),ee.preventDefault()},{passive:!1}),window.addEventListener("touchmove",_o,{passive:!1}),window.addEventListener("touchend",B0),window.addEventListener("touchcancel",B0),k0("btn-crouch").addEventListener("click",()=>C=!C),k0("btn-run").addEventListener("click",()=>{le=!le,k0("btn-run").classList.toggle("on",le)}),k0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const It=[["exposure",ee=>(ee>=0?"+":"")+ee.toFixed(1)+" EV"],["bodycam",ee=>Math.round(ee*100)+"%"],["motion",ee=>Math.round(ee*100)+"%"],["sharpness",ee=>Math.round(ee*100)+"%"]];for(const[ee,ve]of It){const be=k0("s-"+ee),Fe=k0("o-"+ee);be.value=String(n.value[ee]),Fe.textContent=ve(Number(be.value)),be.addEventListener("input",()=>{n.set(ee,Number(be.value)),Fe.textContent=ve(Number(be.value))})}const r0=k0("s-quality"),b0=()=>r0.querySelectorAll("button").forEach(ee=>ee.classList.toggle("on",ee.dataset.q===n.value.quality));b0(),r0.querySelectorAll("button").forEach(ee=>ee.addEventListener("click",()=>{const ve=ee.dataset.q;n.set("quality",ve),l.setQuality(Bs[ve]),z(),g(),b0(),A0(Bs[ve].label)}));const Z0=k0("s-time");Z0.value=n.value.time,Z0.addEventListener("change",()=>{n.set("time",Z0.value),g()});const i0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[ee,ve]of i0){const be=k0(ee);be.checked=!!n.value[ve],be.addEventListener("change",()=>n.set(ve,be.checked))}n.on((ee,ve)=>{for(const[be,Fe]of i0)Fe===ve&&(k0(be).checked=!!ee[Fe]);ve==="sound"&&($.setEnabled(ee.sound),ee.sound&&$.start())});const Y0=k0("photo-views");for(const ee of[...x1,...xa,...wa,...va]){const ve=document.createElement("button");ve.innerHTML="<b>"+ee.id+"</b>"+ee.label,ve.title=ee.note+" ("+ee.photo+")",ve.addEventListener("click",()=>{if(va.includes(ee)!==!!s||xa.includes(ee)!==!!o||wa.includes(ee)!==!!a){const be=new URL(location.href);be.searchParams.set("cam",ee.id),location.assign(be);return}se(ee),E0("play"),x0()}),Y0.appendChild(ve)}const I0=k0("t-compare");I0.addEventListener("change",()=>k0("compare").hidden=!I0.checked);const F0=()=>{l.render(f,d,{time:performance.now()/1e3,dt:1/60});const ee=r.toDataURL("image/jpeg",.92),ve=document.createElement("a"),be=new Date,Fe=ht=>String(ht).padStart(2,"0");ve.download="villacana-"+be.getFullYear()+"-"+Fe(be.getMonth()+1)+"-"+Fe(be.getDate())+"T"+Fe(be.getHours())+"-"+Fe(be.getMinutes())+"-"+Fe(be.getSeconds())+".jpg",ve.href=ee,ve.click(),A0("Still saved")};k0("btn-save").addEventListener("click",F0),window.addEventListener("resize",z);let io=performance.now(),Qt=0,Z=0,pe=0,we=0,Me="",We=0;const ye={camera:d,pipeline:l,scene:f,store:n,world:A,player:S,frames:0,fps:0,openPanel:po,goHero:se};window.__pilot=ye;const Ie=ee=>{const ve=Math.min(.1,(ee-io)/1e3);io=ee;const be=ee/1e3;Xt.uTime.value=be;const Fe=n.value;if(Xt.uBounce.value+=((Fe.bounce?1:0)-Xt.uBounce.value)*Math.min(1,ve*6),u.intensity=Fe.flashlight?14:0,H==="play"&&!ae){const ht=$e=>de.has($e)?1:0;ce.move.set(ht("KeyD")-ht("KeyA")+me.x,ht("KeyW")+ht("ArrowUp")-ht("KeyS")-ht("ArrowDown")-me.y),ce.lookDX+=(ht("ArrowRight")-ht("ArrowLeft"))*ve*1.8,ce.run=de.has("ShiftLeft")||de.has("ShiftRight")||le||Math.hypot(me.x,me.y)>.95,ce.crouch=C,S.update(ve,ce,Fe.motion)}else H==="title"&&(ce.lookDX=Math.sin(be*.15)*6e-4,ce.lookDY=0,ce.move.set(0,0),S.update(ve,ce,Fe.motion));if(ce.lookDX=0,ce.lookDY=0,S.apply(d,ae?0:Fe.motion,be),T(),c.follow(d),$.update(d.position.x,d.position.y,d.position.z,S.yaw,A.coverAt(S.x,S.z),be),H==="play"&&e.hud){const ht=s?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":H3(S.x,S.z);ht!==Me&&(Me=ht,We=be,k0("place").textContent=ht),k0("place").style.opacity=be-We<3.5?"1":"0"}A.motes.group.visible=Fe.shafts,A.motes.bind(i,l.height/(2*Math.tan(d.fov*Math.PI/360))),l.render(f,d,{time:be,dt:ve}),Qt++,we++,pe+=ve,pe>1&&(Z=we/pe,we=0,pe=0),ye.frames=Qt,ye.fps=Math.round(Z),requestAnimationFrame(Ie)};S.onStep=ee=>$.step(A.surfaceAt(S.x,S.z),ee,ce.crouch),requestAnimationFrame(Ie)}B3().catch(e=>D1(String(e&&e.message?e.message:e)));export{Ut as M,Pi as a,q3 as b,R3 as c,F3 as d,Or as e,z3 as f,y3 as g,is as h,J1 as i,eh as l,Se as m,V1 as p,G0 as r,zt as t,fo as x};
