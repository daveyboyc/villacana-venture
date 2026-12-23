const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BSm2RjMS.js","./asset-Bs08ZrUl.js","./RoundedBoxGeometry-Cu98pNIq.js","./skeleton-DFbt8Vyp.js","./materials-CQ5uf7l1.js","./materials-C-TGnGPh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BDdoJOjC.js","./junction_lawns-VMulb-x5.js","./index-DNwVyKuy.js","./jorge-lane-Fvfu3crW.js","./pool-levels-BV4iup9R.js","./index-C7lXvDIf.js","./smooth-path-DaC1TXw_.js","./paseo-details-BtMJPPQA.js","./catalog-C1uKVPG_.js"])))=>i.map(i=>d[i]);
var pi=Object.defineProperty;var ui=(e,o,s)=>o in e?pi(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var $e=(e,o,s)=>ui(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as vr,a as p0,g as da,l as mi,c as js,p as ls,t as x1,m as ca,d as Jo,e as D1,n as no,w as U0,f as Ea,h as T0,G as vi,i as e1,j as Na,k as us,o as q1,s as gi,_ as qn}from"./middle_pool-BDdoJOjC.js";import{V as xo,C as tt,b as L,D as wi,R as b1,H as Sn,B as bo,F as I0,O as xi,S as y1,M as Jt,c as M1,W as gr,L as Va,d as O0,e as B0,U as t1,A as bi,f as yi,g as Mi,N as zi,h as ki,P as Si,i as Pi,j as Ai,I as Oo,k as Ei,l as Ti,m as Ii,n as Gi,o as Pn,p as wr,q as xr,r as _i,s as Di,t as Io,G as jo,u as An,v as Wt,w as j1,a as qi,x as Ws,y as z1,Q as ws,z as as,E as br,J as ji,K as Wi,T as k1,X as Po,Y as ms,Z as yr,_ as o1,$ as pn,a0 as ko,a1 as Wo,a2 as Ci,a3 as Li,a4 as Ri,a5 as W1,a6 as xa,a7 as Is,a8 as Mr,a9 as Fi,aa as Ni,ab as Vi,ac as $i,ad as Ui,ae as Bi,af as Oi}from"./asset-Bs08ZrUl.js";import{c as so,a as En,d as C1,b as jn,e as xs,l as L1,f as Hi,g as un}from"./junction_lawns-VMulb-x5.js";function mn(e){let o=0;for(let s=0;s<e.length;s++){const n=e[s],t=e[(s+1)%e.length];o+=n[0]*t[1]-t[0]*n[1]}return o/2}function rs(e,o,s){let n=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const a=s[t][0],c=s[t][1],d=s[r][0],f=s[r][1];c>o!=f>o&&e<(d-a)*(o-c)/(f-c)+a&&(n=!n)}return n}function zr(e,o,s,n,t,r){const a=t-s,c=r-n,d=a*a+c*c;let f=d>0?((e-s)*a+(o-n)*c)/d:0;return f=Math.max(0,Math.min(1,f)),Math.hypot(e-(s+f*a),o-(n+f*c))}function R1(e,o,s){let n=1/0;for(let t=0;t+1<s.length;t++)n=Math.min(n,zr(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return n}function Yi(e){let o=1/0,s=1/0,n=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),n=Math.max(n,r[0]),t=Math.max(t,r[1]);return[o,s,n,t]}function b0(e,o){const s=Math.hypot(o[0],o[1]),n=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:n,az:t,cx:-t,cz:n}}function gt(e,o,s){const n=o-e.ox,t=s-e.oz;return[n*e.ax+t*e.az,n*e.cx+t*e.cz]}function ee(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Oa=(e,o,s)=>Math.max(o,Math.min(s,e)),Eo={axis:vr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},m0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:p0.end,stoneFrom:p0.across[0]}},F1={along:8*m0.ramp.pitch-m0.gate,across:2*m0.ramp.pitch-(m0.ramp.crossPhase+1.5*m0.ramp.pitch)},Ae=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:N1,apron:Wn,lane:Cn}=Eo,kr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${N1.along.map(Ae)}));
  vec2 d = p - vec2(${N1.origin.map(Ae)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Ae(Eo.crossing)};
  pitch = apron ? ${Ae(Wn.pitch)} : ${Ae(Cn.pitch)};
  edge = (apron ? ${Ae(Wn.edge)} : ${Ae(Cn.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Ae(Eo.slot)} : ${Ae(Eo.crossing)}),
              w.y + (apron ? ${Ae(Wn.crossPhase)} : ${Ae(Cn.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Ae(Eo.slot)}) < ${Ae(Eo.slotHalfBand)}
      || abs(w.x-${Ae(Eo.crossing)}) < ${Ae(Eo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:V1,ramp:Xi,porch:$1}=m0,Ki=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Ae(V1.phase)},0.);
  vec2 landing = (p + vec2(${Ae(F1.along)},${Ae(F1.across)}))
                  * (${Ae(V1.pitch)}/${Ae(Xi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Ae($1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Ae($1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Sr=`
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
`,Hs=b0(Eo.axis.origin,Eo.axis.along),ts=(e,o)=>gt(Hs,e,o),yo=(e,o)=>ee(Hs,e,o),Pr=30,Zi=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),S1=e=>ee(Zi,Pr,-e),Tn=ts(...S1(0))[0],pa=[[2,.85],[6.4,.95],[Eo.slot,.57],[Eo.crossing,.57],[Tn,.6]];function la(e){for(let o=1;o<pa.length;o++){const[s,n]=pa[o-1],[t,r]=pa[o];if(e<=t)return n+(r-n)*Math.max(0,(e-s)/(t-s))}return .6}function Ji(e,o){const[s,n]=ts(e,o);return s>=2&&s<Tn&&Math.abs(n)<1.15?la(s):void 0}function Qi(e,o){const[s,n]=ts(e,o);return s>=2.2&&s<Tn+.35&&Math.abs(n)<(s<=11.45?.78:.69)}function s1(e,o){const[s,n]=ts(e,o);return s<25.6&&Math.abs(n)<2.3}function ec(e,o){const[s,n]=ts(e,o);return s>14&&s<25.7&&n>0&&n<2.25}function tc(e,o){const[s,n]=ts(e,o);return n>0&&n<1.25&&(Math.abs(s-17.48)<.93&&n>.67||Math.abs(s-22.83)<.86&&n>.54)}function ho(e){const o=e.map(s=>s.length);return()=>e.forEach((s,n)=>{s.length=o[n]})}const Gs={x:-170.47,z:63.99,turn:-45,soil:.6},Ca=93.6,Ta=Ca-En.end,f0=-.27,Ia=-En.across[0],$s=En.risers.map(e=>Ca-e),ha=71.7,In=123;function ra(e,o){return o<Ia?f0*$s.filter(s=>e>s).length/$s.length:f0*Oa((e-Ta)/En.end,0,1)}function oc(e,o){const[s,n]=ts(e,o);if(s>=ha&&s<=In&&Math.abs(n)<=.95)return ra(s,n);if(s>=94.6&&s<=96.6&&n>=-2&&n<-.95)return f0}function sc(e,o){const[s,n]=ts(e,o);return s>=64&&s<In-.35&&Math.abs(n)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&n>-1.76&&n<0}function Ln(e,o){const[s,n]=yo(e,o);return{x:s,z:n}}const ac=[[26,-.45,1.5],[29.7,-.45,1.5]],Ss=b0(da.center,da.forward),bs=(e,o)=>ee(Ss,e,o),Ar=(e,o)=>gt(Ss,e,o),{beds:nc,openings:rc,doorway:Rn,paving:a1}=mi,n1=[...a1.sections,...ac],ua=n1.slice(1).flatMap(([e,o,s],n)=>{const[t,r,a]=n1[n];return t<e?[{a:t,b:e,l:r,r:o,t:a,s}]:[]});function U1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,n]=Ar(e,o),t=.23;if(s<-7.6||s>n1.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(n)<da.opening/2-t;const r=ua.find(c=>s<=c.b),a=(s-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+t&&n<r.t+(r.s-r.t)*a-t}const Er=rc.map(e=>{const[o,s]=e.facade,n=s[0]-o[0],t=s[1]-o[1],r=b0(o,[n,t]);return{...e,frame:r,mid:Math.hypot(n,t)*e.at}}),oo=b0([...m0.origin],[...m0.along]),Q0=m0.end,Ga=[0,10,18,20.78,22.212226,23.61,29.5,Q0],Do=e=>-.88552083*Math.max(0,(e-29.5)/(Q0-29.5)),is=(e,o=0)=>ee(oo,e,o+Do(e)),Fn=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(m0.gate-m0.ramp.end)/13.2];function S0(e){const o=Math.max(1,Ga.findIndex(s=>s>=e));return Fn[o-1]+(Fn[o]-Fn[o-1])*(e-Ga[o-1])/(Ga[o]-Ga[o-1])}function Gn(e,o){const[s,n]=gt(oo,e,o);return[s,n-Do(s)]}function ic(e,o){const[s,n]=Gn(e,o);if(Math.abs(s-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(s>=-1e-7&&s<=Q0&&Math.abs(n)<=1)return S0(s)}function cc(e,o){const[s,n]=Gn(e,o);if(!(s<-.5||s>Q0||Math.abs(n)>1.5))return Math.abs(s-22.212226)<.77&&n<-.74?!0:s>=-1e-7&&Math.abs(n)<(s>Q0-.45?.61:.77)}const lc=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,n])=>[[e,s],[o,s],[o,n],[e,n]].map(([t,r])=>ee(oo,t,r)));function hc(e,o){const[s,n]=gt(oo,e,o);return s>11&&s<34.6&&n>-4.2&&n<5.4}const fc=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,n,t])=>{const[r,a]=is(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:a,yaw:Number(s),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),dc=[{s:11.45,c:-2.34,y:2.29,nx:-oo.ax,nz:-oo.az},{s:26.68,c:1.04,y:2.03,nx:-oo.cx,nz:-oo.cz}].map(({s:e,c:o,y:s,nx:n,nz:t})=>{const[r,a]=ee(oo,e,o);return{x:r,y:s,z:a,nx:n,nz:t,w:.69,text:"CALLE EVA"}}),_a={x0:-186,x1:-117,z0:10,z1:126},pc={x0:-250,x1:-100,z0:-20,z1:140},uc=36.4552,mc=-5.05,[vc,gc]=bs(-1.45,0),[wc,xc]=bs(12,.14),r1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...fc,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ln(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ln(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ln(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:vc,z:gc,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:wc,z:xc,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function bc(e){if(!e)return null;const o=e.toUpperCase();return r1.find(s=>s.id===o)??null}const Ys={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ja={grain:.019,halo:.032,fringe:0,distort:.103},B1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function yc(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),n=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Ys?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const ka=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Qa(){const e=new wi(new Uint16Array(4),1,1,1);return e.format=b1,e.type=Sn,e.needsUpdate=!0,e}const Ht={uTime:{value:0},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new tt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new tt(.8,.6,.4)},uSkyZenith:{value:new tt(.1,.2,.4)},uSkyMid:{value:new tt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new tt(1,.5,.2)},uSkyGround:{value:new tt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Qa()},uProbeB:{value:Qa()},uProbeC:{value:Qa()},uProbeD:{value:Qa()},uProbeOrigin:{value:new L(0,0,0)},uProbeSize:{value:new L(1,1,1)},uProbeOn:{value:0},uPcss:{value:new xo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new xo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new xo(0,0,-100,1))},uGroundBounce:{value:new tt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new xo(0,0,0,0))},uSkyWarm:{value:0}},P1=new bo;P1.setAttribute("position",new I0([-1,-1,0,3,-1,0,-1,3,0],3));P1.setAttribute("uv",new I0([0,0,2,0,0,2],2));const Mc="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ha=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,zc=new xi(-1,1,1,-1,0,1),Tr=new y1,A1=new Jt(P1,void 0);A1.frustumCulled=!1;Tr.add(A1);function Qo(e,o,s={}){return new M1({vertexShader:Mc,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function es(e,o,s){A1.material=o,e.setRenderTarget(s),e.render(Tr,zc)}function hs(e,o,s={}){return new gr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Sn,format:b1,minFilter:Va,magFilter:Va,depthBuffer:!1,generateMipmaps:!1,...s})}const kc=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Ha}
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
}`,Sc=`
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
}`;class Pc{constructor(o,s){$e(this,"rt");$e(this,"tmp");$e(this,"gtao");$e(this,"blur");$e(this,"frame",0);this.rt=hs(o,s,{type:t1}),this.tmp=hs(o,s,{type:t1}),this.gtao=Qo(kc,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new B0},uProj:{value:new B0},uRes:{value:new O0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Qo(Sc,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new O0(1/o,1/s)},uProjInv:{value:new B0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,n,t){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,es(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(s.projectionMatrixInverse),es(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Ac=`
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
}`,Ec=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Tc{constructor(o,s){$e(this,"down",[]);$e(this,"up",[]);$e(this,"downMat");$e(this,"upMat");$e(this,"levels",5);this.downMat=Qo(Ac,{tSrc:{value:null},uTexel:{value:new O0},uClamp:{value:40}}),this.upMat=Qo(Ec,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new O0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const t=Math.pow(2,n+1);this.down.push(hs(o/t,s/t)),this.up.push(hs(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,n,t){let r=s,a=n,c=t;for(let i=0;i<this.levels;i++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/c),es(o,this.downMat,this.down[i]),r=this.down[i].texture,a=this.down[i].width,c=this.down[i].height;let d=this.down[this.levels-1].texture,f=this.down[this.levels-1].width,l=this.down[this.levels-1].height;for(let i=this.levels-1;i>=0;i--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[i].texture,this.upMat.uniforms.uTexel.value.set(1/f,1/l),this.upMat.uniforms.uMix.value=i===this.levels-1?0:.85,es(o,this.upMat,this.up[i]),d=this.up[i].texture,f=this.up[i].width,l=this.up[i].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Ic=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Ha}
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
}`,Gc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Ha}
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
}`,_c=`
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
}`;class Dc{constructor(o,s){$e(this,"merged");$e(this,"ldr");$e(this,"fxaa");$e(this,"merge");$e(this,"comp");this.merged=hs(o,s,{generateMipmaps:!0,minFilter:yi}),this.ldr=hs(o,s,{type:t1}),this.fxaa=Qo(_c,{tSrc:{value:null},uRes:{value:new O0(o,s)}}),this.merge=Qo(Ic,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new B0},uShaftRes:{value:new O0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new xo(0,0,0,0)},uGRes:{value:new O0(o,s)}}),this.comp=Qo(Gc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new O0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ja.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ja.halo},uFringe:{value:Ja.fringe},uDistort:{value:Ja.distort},uAutoExp:{value:1},uSunUV:{value:new L},uSunCol:{value:new tt},uFlare:{value:1},uGlare:{value:new L},uWarm:Ht.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,n,t){this.merge.uniforms.uHazeCol.value.set(o,s,n,t)}mergeInputs(o,s,n,t,r,a,c,d,f,l=!1){const i=this.merge.uniforms;i.tDepth.value=c??null,i.uLocalDaylight.value=!!(l&&c&&(d!=null&&d.isPerspectiveCamera)&&!(d instanceof bi)&&!o.xr.isPresenting),d&&i.uLocalDaylight.value&&i.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(d.matrixWorld).multiply(d.projectionMatrixInverse),d&&(i.uNear.value=d.near,i.uFar.value=d.far),f&&i.uShaftRes.value.copy(f),i.tColor.value=s,i.tG.value=n,i.tAO.value=t,i.tShaft.value=r,i.tSSR.value=a,i.uAO.value=t?1:0,i.uShaft.value=r?1:0,i.uSSR.value=a?1:0,es(o,this.merge,this.merged)}finish(o,s,n,t,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=s,a.tBloom.value=n,a.tExp.value=t,a.tG.value=r.gbuf,a.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,es(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,es(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const qc=`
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
}`;class jc{constructor(){$e(this,"a",hs(1,1));$e(this,"b",hs(1,1));$e(this,"mat");$e(this,"first",1);this.mat=Qo(qc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new O0(1,1)}})}get texture(){return this.a.texture}render(o,s,n,t,r,a){const c=this.mat.uniforms;c.tColor.value=s,c.tG.value=a,c.tPrev.value=this.a.texture,c.uDt.value=Math.min(r,.1),c.uFirst.value=this.first,c.uSize.value.set(n,t),this.first=0,es(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const $0={segments:24,rectangles:8,mats:4,air:4};function ma(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function Qs(e){return{value:Array.from({length:e},()=>new xo(0,0,0,0))}}function en(e,o){const s=new Map;for(const n of e){if(!n.id||s.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);s.set(n.id,n)}return s}function Wc(e){const o=en(e,"section"),s=new Map;let n=0,t=0,r=0;for(const b of o.values()){s.set(b.id,en(b.lanes,b.id+" lane")),en(b.rectangles,b.id+" rectangle"),en(b.mats,b.id+" mat");for(const x of b.lanes){if(x.pts.length<2)throw Error(`Empty lane ${b.id}/${x.id}`);n+=x.pts.length-1}t+=b.rectangles.length,r+=b.mats.length}ma("lane segments",n,$0.segments),ma("rectangles",t,$0.rectangles),ma("mats",r,$0.mats);const a=Qs($0.segments),c=Qs($0.segments),d=Qs($0.rectangles),f=Qs($0.rectangles),l=Qs($0.rectangles),i=Qs($0.mats),h={value:new xo(0,0,0,0)};let p=0,m=0,v=0;for(const b of o.values()){const x=s.get(b.id);for(const y of[...x.keys()].sort()){const z=x.get(y);let k=0;for(let A=1;A<z.pts.length;A++){const[P,S]=z.pts[A-1],[D,$]=z.pts[A],N=Math.hypot(D-P,$-S);if(!(N>0&&Number.isFinite(N)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${y}/${A-1}`);a.value[p].set(P,S,D,$),c.value[p++].set(z.hw,z.front,k,z.kind),k+=N}}for(const y of b.rectangles)d.value[m].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),f.value[m].set(y.a0,y.a1,y.c0,y.c1),l.value[m++].set(y.kind,y.y,0,0);for(const y of b.mats)i.value[v].set(y.x,y.z,y.along,y.angle),h.value.setComponent(v++,y.across)}function g(b,x,y){var k,A;const z=(A=(k=s.get(b))==null?void 0:k.get(x))==null?void 0:A.pts;if(!(z!=null&&z[y])||!z[y+1])throw Error(`Missing paving axis ${b}/${x}/${y}`);return{value:new xo(...z[y],...z[y+1])}}return{segment:g,uniforms:{uLaneA:a,uLaneB:c,uRectA:d,uRectB:f,uRectC:l,uMatA:i,uMatAcross:h}}}const Cc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${$0.air}]; uniform vec4 uAirB[${$0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Ha}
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
}`;class Lc{constructor(o,s,n,t){$e(this,"rt");$e(this,"mat");$e(this,"frame",0);$e(this,"invVP",new B0);ma("shaft air boxes",t.length,$0.air),this.rt=hs(o,s);const r=Array.from({length:$0.air},()=>new xo),a=Array.from({length:$0.air},()=>new xo);t.forEach((c,d)=>{r[d].set(c.cx,c.cz,c.halfLen,c.halfWidth),a[d].set(c.ax,c.az,c.density,c.height)}),this.mat=Qo(Cc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new B0},uCam:{value:new L},uSunDir:{value:new L},uSunColor:{value:new tt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r,a){const c=t.shadow.map;if(!c)return!1;const d=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),d.tDepth.value=n,d.tShadow.value=c.texture,d.uShadowMat.value.copy(t.shadow.matrix),d.uCam.value.copy(s.position),d.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=s.near,d.uFar.value=s.far,d.uGain.value=a,d.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,es(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Rc=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Ha}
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
}`;class Fc{constructor(o,s,n){$e(this,"rt");$e(this,"mat");$e(this,"frame",0);this.rt=hs(o,s),this.mat=Qo(Rc,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new B0},uProjInv:{value:new B0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,n,t,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=t,a.tG.value=r,a.uProj.value.copy(s.projectionMatrix),a.uProjInv.value.copy(s.projectionMatrixInverse),a.uFrame.value=this.frame++%16,es(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Nc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Vc{constructor(o,s){$e(this,"renderer");$e(this,"sceneRT");$e(this,"width",2);$e(this,"height",2);$e(this,"preset",Ys.balanced);$e(this,"caps");$e(this,"ao",null);$e(this,"shafts",null);$e(this,"ssr",null);$e(this,"bloom");$e(this,"exposure",new jc);$e(this,"comp");$e(this,"debugMat",Qo(Nc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));$e(this,"airs",[]);$e(this,"sun",null);$e(this,"sunColor",new tt(1,1,1));$e(this,"shaftGain",1);$e(this,"flare",1);$e(this,"glareWorld",null);$e(this,"glareAmt",0);$e(this,"glareV",new L);$e(this,"hazeDensity",.03);$e(this,"hazeScale",1.1);$e(this,"preRender",[]);$e(this,"debug",null);$e(this,"fixedExposure",null);$e(this,"viewEV",0);$e(this,"sunUV",new L);$e(this,"sunTmp",new L);$e(this,"camera",null);$e(this,"shaftResV",new O0(1,1));this.settings=s;const n=new Mi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=zi,n.outputColorSpace=ki,n.shadowMap.enabled=!0,n.shadowMap.type=Si,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const t=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Ht.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,n,t=1){let r=o*n,a=s*n;const c=this.preset.maxPixels,d=Math.min(1,Math.sqrt(c/(r*a)))*t;r=Math.max(2,Math.round(r*d)),a=Math.max(2,Math.round(a*d)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var f,l,i,h;const o=this.width,s=this.height,n=this.preset,t=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=t,(f=this.sceneRT)==null||f.dispose();const r=new Pi(o,s);r.type=Ai,this.sceneRT=new gr(o,s,{type:Sn,format:b1,count:2,samples:t,minFilter:Va,magFilter:Va,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=p=>[Math.max(2,Math.round(o*p)),Math.max(2,Math.round(s*p))];if((l=this.ao)==null||l.dispose(),this.ao=null,n.gtao!=="off"){const[p,m]=a(n.gtao==="half"?.5:1);this.ao=new Pc(p,m)}(i=this.shafts)==null||i.dispose();const[c,d]=a(n.rayScale);if(this.shafts=new Lc(c,d,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[p,m]=a(n.ssr==="half"?.5:1);this.ssr=new Fc(p,m,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new Tc(o,s),this.comp?this.comp.resize(o,s):this.comp=new Dc(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,n){const t=this.renderer,r=this.settings();for(const h of this.preRender)h(t,o,s);this.camera=s,Ht.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let f=null;this.ao&&r.ao&&(this.ao.render(t,s,a,d),f=this.ao.rt.texture);let l=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let i=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,c,a,d),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,c,d,f,l,i,a,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,n,r),t.setRenderTarget(null)}finishFrom(o,s,n){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let a=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=a,es(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new L(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),c=new L(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(c)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:s.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const n=this.renderer,t=this.settings();for(const i of this.preRender)i(n,o,s);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,s);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let d=null;this.ao&&t.ao&&(this.ao.render(n,s,r,c),d=this.ao.rt.texture);let f=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(n,s,r,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let l=null;return this.ssr&&t.reflections&&(this.ssr.render(n,s,a,r,c),l=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,c,d,f,l,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const ns=Math.PI/180;function $c(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,a=(357.528+.9856003*t)%360*ns,c=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*ns,d=(23.439-4e-7*t)*ns,f=Math.asin(Math.sin(d)*Math.sin(c)),l=Math.atan2(Math.cos(d)*Math.sin(c),Math.cos(c)),h=((280.46061837+360.98564736629*t)%360+s)*ns-l,p=o*ns,m=Math.sin(p)*Math.sin(f)+Math.cos(p)*Math.cos(f)*Math.cos(h),v=Math.asin(m),g=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(p)-Math.tan(f)*Math.cos(p))+Math.PI;return{elevation:v/ns,azimuth:(g/ns%360+360)%360}}function Uc(e){const o=e.elevation*ns,s=e.azimuth*ns;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function Bc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*ns)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(a=>Math.exp(-a*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const Oc={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},fa={el:NaN,az:NaN},_s={el:NaN,az:NaN};function O1(e){const o=Oc[e],s=$c(new Date(o.when),uc,mc);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(_s.el)&&Number.isFinite(_s.az)&&(s.elevation=_s.el,s.azimuth=_s.az),Number.isFinite(fa.el)&&(s.elevation=fa.el),Number.isFinite(fa.az)&&(s.azimuth=fa.az);const n=Uc(s),t=new L(n[0],n[1],n[2]).normalize(),r=Bc(e==="golden"?Math.min(s.elevation,Ht.uSkyWarm.value>0?5.5:8.5):s.elevation),a=new tt(r[0],r[1],r[2]);return Ht.uSunDir.value.copy(t),Ht.uSunColor.value.copy(a),Ht.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Ht.uSkyHorizon.value.setRGB(...o.horizon),Ht.uSkyMid.value.setRGB(...o.mid),Ht.uSkyZenith.value.setRGB(...o.zenith),Ht.uSkyGlow.value.setRGB(...o.glow),Ht.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:a}}const Hc=`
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
}`,Yc=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,H1=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Hc}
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
}`;function Y1(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const n=e?H1:H1.replace("layout(location = 1) out highp vec4 gNormal;","");return new M1({vertexShader:Yc,fragmentShader:n,defines:s,uniforms:{uSunDir:Ht.uSunDir,uSunColor:Ht.uSunColor,uSkyHorizon:Ht.uSkyHorizon,uSkyMid:Ht.uSkyMid,uSkyGain:e?Ht.uSkyGain:{value:1},uExpTex:Ht.uExpTex,uSkyZenith:Ht.uSkyZenith,uSkyGlow:Ht.uSkyGlow,uSkyGround:Ht.uSkyGround,uSkyWarm:Ht.uSkyWarm,uDisc:{value:60}},side:Gi,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Xc{constructor(o){$e(this,"dome");$e(this,"cubeRT");$e(this,"cubeCam");$e(this,"capScene",new y1);$e(this,"pmrem");$e(this,"envRT",null);this.renderer=o;const s=new Oo(1,3);this.dome=new Jt(s,Y1(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Jt(s,Y1(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ei(128,{type:Sn,generateMipmaps:!1}),this.cubeCam=new Ti(.1,10,this.cubeRT),this.pmrem=new Ii(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Vt{constructor(){$e(this,"pos",[]);$e(this,"nor",[]);$e(this,"uv",[]);$e(this,"idx",[]);$e(this,"seeds",[]);$e(this,"seed",0);$e(this,"extra",{});$e(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,n,t,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(n,t),this.seeds.push(this.seed);for(const c of Object.keys(this.extra)){const d=this.extraSize[c],f=r&&r[c]?r[c]:new Array(d).fill(0);for(let l=0;l<d;l++)this.extra[c].push(f[l])}return a}tri(o,s,n){this.idx.push(o,s,n)}quad(o,s,n,t,r=0,a=0,c){const d=i1(o,s,t),f=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=this.vertex(o,d,r,a,c),h=this.vertex(s,d,r+f,a,c),p=this.vertex(n,d,r+f,a+l,c),m=this.vertex(t,d,r,a+l,c);this.tri(i,h,p),this.tri(i,p,m)}quadUV(o,s,n,t,r,a,c,d){const f=i1(o,s,t),l=this.vertex(o,f,r[0],r[1]),i=this.vertex(s,f,a[0],a[1]),h=this.vertex(n,f,c[0],c[1]),p=this.vertex(t,f,d[0],d[1]);this.tri(l,i,h),this.tri(l,h,p)}box(o,s,n,t,r,a){this.quad([o,s,a],[t,s,a],[t,r,a],[o,r,a],o,s),this.quad([t,s,n],[o,s,n],[o,r,n],[t,r,n],-t,s),this.quad([t,s,a],[t,s,n],[t,r,n],[t,r,a],a,s),this.quad([o,s,n],[o,s,a],[o,r,a],[o,r,n],-n,s),this.quad([o,r,a],[t,r,a],[t,r,n],[o,r,n],o,-a),this.quad([o,s,n],[t,s,n],[t,s,a],[o,s,a],o,n)}obox(o,s,n,t,r,a,c,d){const f=-t,l=n,i=r/2,h=a/2,p=(y,z)=>[o+n*y+f*z,s+t*y+l*z],m=p(-i,-h),v=p(i,-h),g=p(i,h),b=p(-i,h),x=(y,z)=>this.quad([y[0],c,y[1]],[z[0],c,z[1]],[z[0],d,z[1]],[y[0],d,y[1]],0,c);x(v,m),x(g,v),x(b,g),x(m,b),this.quad([m[0],d,m[1]],[b[0],d,b[1]],[g[0],d,g[1]],[v[0],d,v[1]],0,0)}horizontal(o,s,n=!0,t,r=[]){const a=[...o];for(const h of r)a.push(...h);const c=o.map(h=>new O0(h[0],h[1])),d=r.map(h=>h.map(p=>new O0(p[0],p[1]))),f=Pn.triangulateShape(c,d),l=n?[0,1,0]:[0,-1,0],i=this.vertexCount;for(const h of a){const p=t?t(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],s,h[1]],l,p[0],p[1])}for(const h of f){const p=a[h[0]],m=a[h[1]],v=a[h[2]];(m[0]-p[0])*(v[1]-p[1])-(m[1]-p[1])*(v[0]-p[0])<0===n?this.tri(i+h[0],i+h[1],i+h[2]):this.tri(i+h[0],i+h[2],i+h[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+s)}build(){const o=new bo;o.setAttribute("position",new I0(this.pos,3)),o.setAttribute("normal",new I0(this.nor,3)),o.setAttribute("uv",new I0(this.uv,2)),o.setAttribute("aSeed",new I0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new I0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new wr(this.idx,1):new xr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function i1(e,o,s){const n=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],a=s[0]-e[0],c=s[1]-e[1],d=s[2]-e[2];let f=t*d-r*c,l=r*a-n*d,i=n*c-t*a;const h=Math.hypot(f,l,i)||1;return f/=h,l/=h,i/=h,[f,l,i]}const Kc=`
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
`,Zc=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Ir(e){const o=e?"np-awning-blue-stripes":"np-awning-grey",s=ls.awnings.find(h=>h.id===o),n=x1.terraces.find(h=>h.id===(e?"north-pool-west-terrace":"north-pool-north-patios")).rise,[t,r]=e?[...s.wall].reverse():s.wall,a=r[0]-t[0],c=r[1]-t[1],d=Math.hypot(a,c),f=n+s.height+s.drop,l=e?s.depth:Math.min(1.85,s.depth),i=f-s.drop*l/s.depth;return{start:`vec2(${t.map(Ae).join(",")})`,along:`vec2(${Ae(a/d)},${Ae(c/d)})`,width:Ae(d),top:Ae(f),reach:Ae(l),lip:Ae(i)}}const ea=Ir(!0),ta=Ir(!1),Jc=`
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
  vec2 start = west ? ${ea.start} : ${ta.start};
  vec2 along = west ? ${ea.along} : ${ta.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ea.width} : ${ta.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ea.top} : ${ta.top};
  float lip = west ? ${ea.lip} : ${ta.lip};
  float reach = west ? ${ea.reach} : ${ta.reach};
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
`,Qc=`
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
    vec2 footPos = vec2(${so.foot.join(",")});
    vec2 climb = normalize(vec2(${so.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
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
`;function o0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new _i({...o,clearcoat:1}):new Di(o);return s.shadowSide=Io,s.onBeforeCompile=n=>{if(n.uniforms.uTime=Ht.uTime,n.uniforms.uWind=Ht.uWind,n.uniforms.uSunDir=Ht.uSunDir,n.uniforms.uSunColor=Ht.uSunColor,n.uniforms.uBounce=Ht.uBounce,n.uniforms.uProbeOn=Ht.uProbeOn,n.uniforms.uProbeA=Ht.uProbeA,n.uniforms.uProbeB=Ht.uProbeB,n.uniforms.uProbeC=Ht.uProbeC,n.uniforms.uProbeD=Ht.uProbeD,n.uniforms.uProbeOrigin=Ht.uProbeOrigin,n.uniforms.uProbeSize=Ht.uProbeSize,n.uniforms.uPcss=Ht.uPcss,n.uniforms.uFlash=Ht.uFlash,n.uniforms.uCoverA=Ht.uCoverA,n.uniforms.uCoverB=Ht.uCoverB,n.uniforms.uGroundBounce=Ht.uGroundBounce,n.uniforms.uSkyWarm=Ht.uSkyWarm,e.uniforms)for(const l of Object.keys(e.uniforms))n.uniforms[l]=e.uniforms[l];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Zc}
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
          }`));const t=e.key==="stucco"||e.key==="stuccoWarm",r=t||e.key==="painted"?Jc:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${Kc}
${r}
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
      #endif`);const c=e.key==="bark"?"ELENA_BARK":e.key==="brass"||e.key==="ironBlack"||e.key==="glass"?"ELENA_FITTING":e.key==="elena-grille-shutter"?"ELENA_SHUTTER":t?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Qc;a=a.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+f:f),a=a.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},s.customProgramCacheKey=()=>e.key,s}function Te(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function gs(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function u(e,o,s){return o+(s-o)*e()}function Lt(e,o,s){const[n,t]=yo(e,o);return new L(n,s,t)}const fo=e=>[e.x,e.y,e.z];function G0(e,o,s,n,t=n,r=6){const a=s.clone().sub(o).normalize(),c=a.clone().cross(Math.abs(a.y)>.9?new L(1,0,0):new L(0,1,0)).normalize(),d=a.clone().cross(c),f=l=>c.clone().multiplyScalar(Math.cos(l*2*Math.PI/r)).addScaledVector(d,Math.sin(l*2*Math.PI/r));for(let l=0;l<r;l++){const i=f(l),h=f(l+1);if(r>=6&&n>=.01)for(const[p,m,v]of[[o,n,-1],[s,t,1]]){const g=fo(a.clone().multiplyScalar(v)),b=e.vertex(fo(p),g,0,0),x=y=>e.vertex(fo(p.clone().addScaledVector(y,m)),g,y.dot(c)*m,y.dot(d)*m);e.tri(b,x(v>0?i:h),x(v>0?h:i))}e.quad(fo(o.clone().addScaledVector(i,n)),fo(o.clone().addScaledVector(h,n)),fo(s.clone().addScaledVector(h,t)),fo(s.clone().addScaledVector(i,t)))}}const Ms=(e,o,s)=>new L(o*Math.cos(e),s,o*Math.sin(e));function E1(e,o,s,n){function t(d,f,l){s(d,f,.005,.0015,3);const i=e()*.5;for(let h=0;h<11;h++){const p=h*2.4+f.x*.9,m=h%2===0||o>=.75,v=.06+e()*.085,g=.023+e()*.025,b=.035+e()*.086,x=.045+e()*.075,y=i+.18*e();m&&n(d.clone().lerp(f,h/10),p,v,g,b,x,y)}if(l&&e()<.34)for(let h=0;h<6;h++)n(f,h*1.047,.044,.03,.055+e()*.029,.025,l)}function r(d,f,l,i,h=0){for(let p=0;p<8;p++){const m=p*2.4+f,v=d.clone().add(Ms(m,i*.58,l*(.34+e()*.31)));s(d,v,.017,.006,5);for(let g=0;g<5;g++){const b=m+g*.91-1.82,x=v.clone().add(Ms(b,i*(.34+e()*.45),l*(.08+e()*.35)));t(v,x,h)}}}function a(d,f,l,i){s(d,f,.026,.017),s(f,l,.018,.009);for(let h=0;h<8;h++){const p=l.clone().lerp(f,e()**2),m=p.clone().add(Ms(2.4*h,.19+e()*.24,e()*.45-.12));s(p,m,.009,.004,4);for(let v=0;v<4;v++)t(m,m.clone().add(Ms(v*1.57,.12+e()*.15,e()*.43-.22)),i)}}function c(d,f,l){s(d,f,.133,.085,9);for(const i of l)s(f,i,.078,.051,9);for(let i=0;i<13;i++){const h=l[i%l.length],p=h.clone().add(Ms(i*2.4,.23+e()*.23,.04+e()*.2)),m=p.clone().add(Ms(i*2.4+.38,.39+e()*.64,.11+e()*.84));s(h,p,.042,.03),s(p,m,.03,.013);for(let v=0;v<12;v++){const g=m.clone().add(Ms(v*2.4,.52,e()*.83-.31));s(m,g,.014,.004,4);for(let b=0;b<6;b++)t(g,g.clone().add(Ms(b,.28,e()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:c}}const X1=new L(0,1,0),tn=(e,o,s)=>new L(o*Math.cos(e),s,o*Math.sin(e));function el(e,o){const s=new jo;s.name="W1-planting";let n=Te(3090);const t=new Vt,r=new Vt,a=new Vt;function c(g,b,x,y,z,k,A,P=2){const S=tn(b+Math.PI/2,1,0),D=tn(b,x,z);t.seed=A;const $=S.clone().multiplyScalar(8e-4);let N=[g.clone().sub($),g,g.clone().add($)];for(let te=1;te<=P;te++){const K=te/P,Q=g.clone().addScaledVector(D,K).addScaledVector(X1,-k*K*K),de=y*(.035+.965*Math.sin(K*Math.PI)**.64),ve=Q.clone().addScaledVector(X1,-.24*de),we=[ve.clone().addScaledVector(S,-de),Q,ve.clone().addScaledVector(S,de)];for(let B=0;B<2;B++)t.quadUV(fo(N[B]),fo(we[B]),fo(we[B+1]),fo(N[B+1]),[B/2,(te-1)/P],[B/2,K],[(B+1)/2,K],[(B+1)/2,(te-1)/P]);N=we}}const{climber:d,shrub:f,tree:l}=E1(()=>n(),o,(g,b,x,y,z)=>{if(G0(r,g,b,Math.max(x,.007),Math.max(y,.0035),z),z===5&&g.y<.69)for(let k=1;k<=6;k++)c(g.clone().lerp(b,k/7),k*2.4+b.z,.118,.052,.095,.064,.29)},(g,b,x,y,z,k,A)=>{const P=A>.7?.93:g.y>1.55?1.57:1.17;c(g,b,x*P,y*P,z,k*P,A)});for(let g=11.82;g<25.6;g+=.245+n()*.1)f(Lt(g,-1.31,.678),g,.59+.19*n(),.22);n=Te(4094428816);for(const[g,b,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=Lt(g,-1.76,.67);for(let z=-2;z<=2;z++){const k=y.clone().lerp(Lt(g+z*.38,-1.68,.69+b),.62),A=Lt(g+z*.43,-1.73+n()*.14,.67+b+n()*.37);d(y,k,A,x)}}n=Te(3092);for(let g=-3;g<=3;g++)d(Lt(28.25,-1.76,.68),Lt(28.25+g*.18,-1.8,1.46),Lt(28.25+g*.41,-1.69,1.87+.17*n()),.91);n=Te(3685289768);for(const g of[19.13,23.93,24.33]){const b=Lt(g,-1.4,1.43+n()*.35);G0(r,Lt(g+.09,-1.39,.67),b,.038,.023);for(let x=0;x<23;x++)c(b,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=Te(687629809);const i=Lt(7.5,-2.03,2.36);G0(a,Lt(7.26,-1.85,1.37),i,.165,.121,9);for(let g=0;g<17;g++){const b=g*2.4,x=i.clone().add(tn(b,.48,.71-g*.056));G0(r,i,x,.026,.015);for(let y=-8;y<=8;y++)c(x,b+y*.123,.69-.003*y*y,.047,.75-g*.044,.25+n()*.31,.33+n()*.29,4)}n=Te(2770714907);for(let g=6.57;g<8.82;g+=.31)f(Lt(g,-1.3,1.38),g,.19,.24,.81);n=Te(724199201);const h=Lt(11.84,-1.65,1.31);G0(a,Lt(11.82,-1.54,.684),h,.14,.109,9);for(let g=0;g<19;g++){const b=g*2.4,x=.63+.15*n(),y=.95-.032*g;let z=h;for(let k=1;k<=20;k++){const A=k/20,P=h.clone().add(tn(b,x*A,y*A-.38*A*A));if(G0(r,z,P,.009,.007,3),k>=3)for(const S of[-1,1])c(P,b+S*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);z=P}}n=Te(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])f(Lt(g,-1.53,.68),g,(g<14?1.51:.91)+.39*n(),.35,g<13?.81:.91);n=Te(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])f(Lt(g,-1.43,.68),g,1.39+n()*.38,.29);n=Te(1925033327);const p=Lt(13.43,2.26,2.57);l(Lt(13.75,2.33,0),p,[Lt(13.04,2.37,3.15),Lt(13.79,2.13,2.96),Lt(13.39,1.76,3.34)]);const m=o0({key:"W1-garden",translucency:!0,surface:`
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
}`});m.side=Io;const v=new Jt(t.build(),m);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[g,b,x]of[["W1-bark",r,e.bark],["W1-palmBark",a,e.palmBark]]){const y=new Jt(b.build(),x);y.name=g,y.castShadow=y.receiveShadow=!0,s.add(y)}return s.userData.dispose=()=>{s.removeFromParent();for(const g of s.children)g instanceof Jt&&g.geometry.dispose();m.dispose()},s}const gn=b0(yo(0,0),[22.77,45.73]),Xs=(e,o=0)=>ee(gn,e,-o);function Ps(e,o){const[s,n]=gt(gn,e,o);return[s,-n]}const As=e=>.85-.04*Oa((e-2)/42,0,1),ys=[1.35,2.8],ba=ys[0]-.38,wn=e=>{const o=Oa((1.56-e)/.56,0,1);return ys[0]-(ys[0]-ba)*o*o},Gr=(e,o)=>S0(e)-.39*Oa((o-1)/4.3,0,1);function tl(e,o){const[s,n]=Ps(e,o);if(!(s<-2||s>53||n<-2.4||n>10.5)){if(s>44){const[t,r]=Gn(e,o);if(t>=wn(r)&&t<=ys[1]&&r>=1&&r<=5.3)return Gr(t,r);if(t<=0&&Math.abs(r)<=1)return As(s)}if(n<=1.85||ts(e,o)[0]<=2&&s<2)return As(s)}}function ol(e,o){const[s,n]=Ps(e,o);if(s<-1.45||s>53||n<-1.83||n>10.5)return!1;if(s<47.75&&n<1.72)return!0;if(s<2){const[a,c]=ts(e,o);return a<2.35&&Math.abs(c)<.77}if(s<44)return!1;const[t,r]=Gn(e,o);return t<=.05&&Math.abs(r)<.76||t>wn(r)+.2&&t<ys[1]-.2&&r>.65&&r<5.05}const vs=.5,Fs=Jo.steps.end+.65;function sl(e,o){const s=[],n=([Q,de],ve)=>[Q,ve,de],t=(Q,de,ve)=>n(ee(e,Q,de),ve),r=(Q,de,ve)=>n(ee(o,Q,de),ve),a=Jo.steps.width/2,c=Jo.steps.risers[0],d=Jo.steps.end,f=ca.planter.ring,l=n(f[5],0),i=n(f[4],0),h=n(f[3],0),p=t(c,-a,0),m=t(d,-a,vs),v=t(Fs,-a,vs),g=t(Fs,a,vs),b=r(p0.end,p0.across[1],vs),x=r(p0.end,1.05,vs),y=[-139.4,vs,99.8],z=[-141.1,0,99.8],k=t(Fs+1.6,-a,0),A=(Q,de,ve,we)=>s.push([Q,de,ve],[Q,ve,we]);A(p,m,y,l),s.push([l,y,i],[i,y,h]),s.push([h,y,x]),A(m,v,z,y),s.push([v,k,z],[z,x,y]);const P=n(is(Q0,-1),S0(Q0)),S=34.18,D=n(is(S,-1),S0(S)),$=n(is(S,-1.45),0);s.push([z,P,x],[z,$,P],[P,$,D]),A(h,x,b,r(.62,p0.across[1],0));const N=t(d,a,vs),te=t(Fs,1.6,0);A(m,N,g,v),A(v,g,t(Fs+1.6,a,0),k),A(N,g,te,t(c,a,0)),s.push([g,te,t(Fs+1.6,a,0)]);const K=s.map(([Q,de,ve])=>{const we=de[0]-Q[0],B=de[2]-Q[2],he=ve[0]-Q[0],me=ve[2]-Q[2],Ce=we*me-B*he,Ye=de[1]-Q[1],qt=ve[1]-Q[1],Je=(B*qt-Ye*me)/Ce,r0=(Ye*he-we*qt)/Ce,y0=Math.hypot(Je,1,r0),g0=[Je/y0,1/y0,r0/y0];return{a:Q,b:de,c:ve,dx:we,dz:B,ex:he,ez:me,det:Ce,normal:g0}});return{height(Q,de){if(!(Q<-146||Q>-135||de<87||de>102))for(const{a:ve,b:we,c:B,dx:he,dz:me,ex:Ce,ez:Ye,det:qt}of K){const Je=((Q-ve[0])*Ye-(de-ve[2])*Ce)/qt,r0=((de-ve[2])*he-(Q-ve[0])*me)/qt;if(Je>=-1e-8&&r0>=-1e-8&&Je+r0<=1+1e-8)return(1-Je-r0)*ve[1]+Je*we[1]+r0*B[1]}},draw(Q){for(const{a:de,b:ve,c:we,det:B,normal:he}of K){const me=Ce=>Q.vertex(Ce,he,Ce[0],Ce[2]);Q.tri(me(de),me(B<0?ve:we),me(B<0?we:ve))}}}}const Nn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],al=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],nl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],rl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_r=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],il=al;function K1(e){const[o,s,n,t]=Yi(e);return(r,a,c=0)=>{if(r<o-c||r>n+c||a<s-c||a>t+c)return!1;if(rs(r,a,e))return!0;if(c>0){for(let d=0,f=e.length-1;d<e.length;f=d++)if(zr(r,a,...e[f],...e[d])<c)return!0}return!1}}function Dr(e){const o=e.water,s=Pn.area(o.map(([t,r])=>new O0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],a)=>{const[c,d]=o[(a+1)%o.length],[f,l]=o[(a+2)%o.length];return c===t&&d===r||f===t&&l===r}))throw Error("Invalid water outline: "+e.id);const n=s<0?[...o].reverse():o;return{...e,water:n,wet:K1(n),apron:K1(e.deck)}}const Ya=Dr({id:"north",centre:[-176.66,20.09],water:il,deck:nl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),_n=Dr({id:"middle",centre:[-128.57,91.95],water:rl,deck:_r,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),cl=Ya.wet,ll=_n.wet;function xn(e,o){return Ya.apron(e,o)||_n.apron(e,o)}function qr(e){function o(n,t){e.beginPath();for(const[r,a]of n)e.lineTo(r,a);e.closePath(),e.fillStyle=t,e.fill()}function s(n,t){e.strokeStyle=t,e.lineWidth=n,e.stroke()}return{draw:o,edge:s}}function hl(e,{deck:o,water:s}){e.save();const{draw:n,edge:t}=qr(e);n(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),n(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Vn;const jr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Wr(){if(Vn)return Vn;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:n,edge:t}=qr(o);for(const[a,c,d,f]of[[0,-189,8,Ya],[1024,-141,80,_n]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,a-c*s,-d*s),o.lineJoin="round",!a){const l=D1.surfaces.find(i=>i.id==="north-pool-lawn");n(l.outline,"#004000");for(const i of D1.surfaces)if(i.finish==="crazy-paving"){i.outline&&n(i.outline,"#400000");for(const h of i.lines??[]){o.beginPath();for(const[p,m]of h)o.lineTo(p,m);t(i.width,"#400000")}}}hl(o,f),o.restore()}const r=new An(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Va,Vn=r,r}const[$n,Z1]=no.gateway.points,Da=b0(no.lane.from,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),La=b0($n,[Z1[0]-$n[0],Z1[1]-$n[1]]),Cr=-gt(La,Da.ox,Da.oz)[1]/(La.cx*Da.ax+La.cz*Da.az),Xt=b0(ee(Da,Cr,0),[La.cx,La.cz]),yt=b0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),l0=.6,mo=so.end,wo=so.risers,{foot:Un,toward:J1}=Jo.steps,Xa=b0(Un,[J1[0]-Un[0],J1[1]-Un[1]]),to=b0(js.axis.origin,js.axis.along),T1={id:"elena-south",name:"Calle Elena (south)",pts:[js.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},qo=b0(p0.foot,[p0.toward[0]-p0.foot[0],p0.toward[1]-p0.foot[1]]),Lr=sl(Xa,qo),I1=15.8,va=[-154.45,99.4],bn=ee(qo,I1,0),R0=b0(va,[bn[0]-va[0],bn[1]-va[1]]),To=Math.hypot(bn[0]-va[0],bn[1]-va[1]),Rr={id:"eva-west",name:"Calle Eva",pts:[T1.pts[3],p0.foot,ee(qo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Fr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],va],hw:.85,front:2.3,walk:[0,99],kind:2},No=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[no.lane.from,no.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},T1,Fr,Rr],Re=b0(U0.frame.origin,U0.frame.along),Ao=U0.frame.length,et=U0.frame.halfWidth,He=U0.level.rise,cs=He+2.65,Ro=.087,ga=.94,Js=.94,ya=U0.doors.map(e=>{const o=Math.max(e.along,U0.level.rampLength+Js+.26+e.width/2),s=e.width/2+.26+Js/2;return{...e,along:o,bays:[o-s,o+s]}});function c1(e,o,s=0){return Math.abs(o)<=et+ga-s&&ya.some(n=>n.side*o>0&&n.bays.some(t=>Math.abs(t-e)<Js/2-s))}const on=Ea.points.map(([e,o])=>gt(Re,e,o)),q0={a0:Ao,a1:(on[0][0]+on[1][0])/2,hw:Math.abs(on[0][1]-on[1][1])/2},fl={a0:-1.6},ao={a0:q0.a1,a1:q0.a1+5,hw:1.7,path:.95},K0=b0([-170.75,68.45],[.3,.954]),Lo=1.15,go=7.4,k0=1.45,Ho=l0+2.85,l1=[-176.66,20.09],h1=[-128.57,91.95],dl=-.16,t0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:Re,a0:fl.a0,a1:.02,c0:-et,c1:et,kind:1,y:0},{id:"walkway",f:Re,a0:0,a1:Ao,c0:-et,c1:et,kind:2,y:He},{id:"walk-court",f:Re,a0:q0.a0,a1:q0.a1,c0:-q0.hw,c1:q0.hw,kind:2,y:He},{id:"miguel",f:K0,a0:0,a1:go,c0:-k0,c1:k0,kind:2,y:l0},{id:"junction",f:b0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Re,a0:ao.a0,a1:ao.a1-.5,c0:-.95,c1:ao.path,kind:1,y:He},{id:"miguel-return",f:R0,a0:-.25,a1:To,c0:-1.27,c1:1.27,kind:2,y:l0}];function pl(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:n,risers:t}=U0.level;return o>s[0]?Math.min(1,e/n)*He:He*t.filter(r=>e>=r).length/t.length}function ul(e,o){return e<0?0:e>=p0.end?.5+(l0-.5)*Math.min(1,(e-p0.end)/(I1-p0.end)):o>=p0.across[0]&&o<=p0.across[1]?.5*p0.risers.filter(s=>e>=s).length/p0.risers.length:.5*e/p0.end}function Nr(e,o){const s=oc(e,o);if(s!==void 0)return s;const n=Ji(e,o);if(n!==void 0)return n;const t=ic(e,o);if(t!==void 0)return t;const r=tl(e,o);if(r!==void 0)return r;const[a,c]=gt(Re,e,o);if(a>=0&&a<=Ao&&Math.abs(c)<=et)return pl(a,c);if(c1(a,c))return He+Ro;if(a>Ao&&a<=q0.a1&&Math.abs(c)<=q0.hw||a>q0.a1&&a<=ao.a1+.3&&Math.abs(c)<=ao.hw+.3)return He;const[d,f]=gt(Xa,e,o);if(d>=0&&d<=Jo.steps.end&&Math.abs(f)<=Jo.steps.width/2)return vs*Jo.steps.risers.filter(y=>d>=y).length/Jo.steps.count;const l=Lr.height(e,o);if(l!==void 0)return l;const[i,h]=gt(yt,e,o);if(i>0&&Math.abs(h)<2.2)return i>=mo?l0:h>=so.across[0]?l0*wo.filter(y=>i>=y).length/wo.length:l0*i/mo;const[p,m]=gt(qo,e,o);if(p>=0&&p<I1+1.1&&Math.abs(m)<1.1)return ul(p,m);const[v,g]=gt(R0,e,o);if(v>-.5&&v<=To&&Math.abs(g)<1.4)return l0;const[b,x]=gt(K0,e,o);return b>-1&&b<go+1&&Math.abs(x)<2||qs(Fr,e,o).d<2?l0:0}function qs(e,o,s){let n={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const a=e.pts[r],c=e.pts[r+1],d=c[0]-a[0],f=c[1]-a[1],l=Math.hypot(d,f);let i=((o-a[0])*d+(s-a[1])*f)/(l*l);i=Math.max(0,Math.min(1,i));const h=a[0]+d*i,p=a[1]+f*i,m=Math.hypot(o-h,s-p);m<n.d&&(n={d:m,s:t+i*l,side:Math.sign(d*(s-a[1])-f*(o-a[0]))}),t+=l}return n}function So(e,o,s,n=0){const[t,r]=gt(e.f,o,s);return t>=e.a0-n&&t<=e.a1+n&&r>=e.c0-n&&r<=e.c1+n}function d0(e,o,s,n,t){return[ee(e,o,n),ee(e,s,n),ee(e,s,t),ee(e,o,t)]}function ml(e,o){const s=[];for(let n=0;n+1<e.pts.length;n++){const t=e.pts[n],r=e.pts[n+1],a=r[0]-t[0],c=r[1]-t[1],d=Math.hypot(a,c),f=a/d,l=c/d,i=-l*o,h=f*o,p=.02;if(s.push([[t[0]-f*p+i,t[1]-l*p+h],[r[0]+f*p+i,r[1]+l*p+h],[r[0]+f*p-i,r[1]+l*p-h],[t[0]-f*p-i,t[1]-l*p-h]]),n>0){const m=[];for(let v=0;v<16;v++){const g=v/16*Math.PI*2;m.push([t[0]+Math.cos(g)*o,t[1]+Math.sin(g)*o])}s.push(m)}}return s}function Vo(e,o,s,n){const t=o.map(([r,a,c])=>[r,n??a-s,c]);if(t.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const a=(r+1)%4;e.quad(t[r],t[a],o[a],o[r])}}function yn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let i=1;i<=s;i++){const h=o[i-1],p=o[i];for(let m=0;m<4;m++){const v=(m+1)%4;e.quad(h[m],h[v],p[v],p[m])}}const[n,t,r,a]=o[0];e.quad(a,r,t,n);const[c,d,f,l]=o[s];e.quad(c,d,f,l)}function Q1(e,o){yn(e,o.map(({left:s,right:n,base:t,top:r})=>{if(!(r>t)||s[0]===n[0]&&s[1]===n[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[n[0],r,n[1]],[n[0],t,n[1]]]}))}function f1(e,o,s,n,t,r=[]){if(!(n>s))throw Error("Wall needs positive thickness");const a=[t,...r].map((i,h)=>{const p=i[0],m=i.at(-1);m&&p[0]===m[0]&&p[1]===m[1]&&(i=i.slice(0,-1));const v=mn(i);if(!v)throw Error("Empty wall contour");return v>0==(h===0)?i:[...i].reverse()}),c=([i,h],p)=>{const[m,v]=ee(o,i,p);return[m,h,v]},d=a.map(i=>i.map(([h,p])=>new O0(h,p))),f=Pn.triangulateShape(d[0],d.slice(1)),l=a.flat();for(const i of[-1,1]){const h=e.vertexCount,p=[o.cx*i,0,o.cz*i];for(const m of l)e.vertex(c(m,i<0?s:n),p,...m);for(const[m,v,g]of f)i>0?e.tri(h+m,h+v,h+g):e.tri(h+m,h+g,h+v)}for(const i of a)i.forEach((h,p)=>{const m=i[(p+1)%i.length];e.quad(c(h,s),c(m,s),c(m,n),c(h,n))})}const vl=()=>o0({key:"eva-mat",surface:`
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
}`}),gl=()=>o0({key:"eva-cover",surface:`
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
}`});function Vr(e,o,s){const n=Te(2708),t=e(o0({key:"eva-leaf",params:{side:Io},translucency:!0,surface:`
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
}`})),r=e(o.bark),a=new L(0,1,0),c=S=>S.toArray();function d(S,D,$,N=$*.65){N=Math.max(N,.0035);const te=D.clone().sub(S).normalize(),K=te.clone().cross(Math.abs(te.y)>.96?new L(1,0,0):a).normalize(),Q=te.clone().cross(K),de=$>.036?8:3;let ve=S.clone().addScaledVector(K,$),we=D.clone().addScaledVector(K,N);for(let B=1;B<=de;B++){const he=Math.PI*2*B/de,me=K.clone().multiplyScalar(Math.cos(he)).addScaledVector(Q,Math.sin(he)),Ce=S.clone().addScaledVector(me,$),Ye=D.clone().addScaledVector(me,N);r.quad(c(ve),c(Ce),c(Ye),c(we)),$>.024&&(r.quad(c(S),c(Ce),c(Ce),c(ve)),r.quad(c(D),c(we),c(we),c(Ye))),ve=Ce,we=Ye}}function f(S,D,$,N,te,K=0,Q=n,de=1){if($<.001)return;const ve=Math.cos(D),we=Math.sin(D),B=S.clone().add(new L(ve*$,N,we*$*de)),he=S.clone().lerp(B,.49);he.y+=$*.21,t.seed=K+Q();for(const me of[-1,1]){const Ce=he.clone().add(new L(we*te*me,-te*.38,-ve*te*me*de)),Ye=S.clone().lerp(B,.81).add(new L(we*te*me*.66,$*.08,-ve*te*me*de*.66));t.quadUV(c(S),c(Ce),c(Ye),c(B),[.5,0],[.5+me*.5,.48],[.5+me*.33,.81],[.5,1])}}function l(S,D,$,N=0,te=1){const K=n()*6;for(let Q=0;Q<$;Q++){const de=D*(.51+.6*n());f(S,K+Q*2.4,de,de*(n()*1.9-.96),de*(N?.43:.24),N,n,te)}}function i(S,D,$,N,te=0){const K=r.idx.length,Q=t.idx.length;for(let de=0;de<N*(.55+s*.45);de++){const ve=de*2.4,we=$*Math.sqrt(n()),B=S.clone().add(new L(Math.cos(ve)*we,D*(.5+n()*.51),Math.sin(ve)*we));d(S,B,.009,.003);for(let he=1;he<=3;he++)l(S.clone().lerp(B,he/3),.089+$*.13,6);te&&n()<.23&&l(B,.048,7,te)}S.x>ba-$-.12&&S.x<ys[1]+$+.12&&S.z>1&&(r.idx.length=K,t.idx.length=Q)}for(const[S,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let $=S;$<D;$+=.14)i(new L($,S0($)+.05,1.31),.35+n()*.059,.137,9);for(let $=S+.51;$<D;$+=1.26+n()*.75)i(new L($,S0($)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[S,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let $=S;$<D;$+=.26)i(new L($,S>32?.66:S0(S)+.26,S>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(S,D,$,N,te){const K=S.clone().add(new L(Math.cos(D)*$,$*(.31+n()),Math.sin(D)*$));if(S.x<22?(N===3&&(K.y+=.76*$),K.z=Math.max(-1.24,Math.min(K.y<2.98?-.99:.72,K.z))):K.z=Math.max(-3.19,Math.min(-2.28,K.z)),te>.035){const Q=S.clone().lerp(K,.43);Q.y-=.09*$,Q.x+=.11*$*Math.sin(D),d(S,Q,te,te*.83),d(Q,K,te*.83,te*.64)}else d(S,K,te,te*.64);if(N)for(let Q=0;Q<3;Q++)h(K,D+Q*2.1+n(),$*.66,N-1,te*.56);else{const Q=S.x<22?.315:.263;for(let de=0;de<4;de++)l(S.clone().lerp(K,.25*(de+1)),Q,9)}}const p=new L(31.47,.82,-3.05),m=e(o.pot);for(let S=0;S<20;S++){const D=($,N,te)=>[p.x+Math.cos($*Math.PI/10)*N,te,p.z+Math.sin($*Math.PI/10)*N];m.quad(D(S,.18,.82),D(S,.265,1.24),D(S+1,.265,1.24),D(S+1,.18,.82)),m.quad(D(S,.27,1.19),D(S,.27,1.26),D(S+1,.27,1.26),D(S+1,.27,1.19)),e(o.soil).quad(D(S,0,1.24),D(S+1,.27,1.24),D(S+1,.27,1.24),D(S,.27,1.24))}const v=new L(31.31,2.14,-2.91);d(p,v,.042);for(let S=0;S<8;S++)h(v,S*2.4,.23+.03*S,1,.018);i(new L(31.47,1.21,-3.05),.32,.21,14);const g=new L(17.34,.87,-1.31),b=new L(17.04,2.73,-1.03),x=new L(17.37,1.63,-1.26),y=[[g,.135],[g.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(b,.22),.099],[b,.078]];for(let S=0;S<12;S++){let D=function($,N){const[te,K]=y[$],Q=N*Math.PI/6;return c(te.clone().add(new L(Math.cos(Q)*K,0,Math.sin(Q)*K)))};for(let $=1;$<y.length;$++)r.quad(D($-1,S),D($,S),D($,S+1),D($-1,S+1));r.quad(c(b),D(4,S+1),D(4,S+1),D(4,S))}for(const S of[-1,1]){const D=x.clone().lerp(b,S<0?.39:.68),$=D.clone().add(new L(S*.24,.32,.055)),N=$.clone().add(new L(S*.46,.43,.19));d(D,$,.069,.054),d($,N,.057,.039),h(N,S<0?2.7:.31,.58,2,.039)}for(let S=0;S<12;S++)h(b,S*2.4,.32+n()*.2,2,.028);for(let S=0;S<6;S++)h(b,S*1.04,.73+n()*.36,3,.081);for(let S=0;S<5;S++){const D=new L(8.97+n()*.77,.83,-2.98+n()*.5),$=D.clone().add(new L(n()*.48-.24,1.1+n(),n()*.54-.27));d(D,$,.094,.063);for(let N=0;N<9;N++){const te=.5+S*.82+N*Math.PI+.24*n(),K=$.clone().add(new L(Math.cos(te)*n()*.83,.32+n()*.76,Math.sin(te)*n()*.87));d($,K,.03,.015);const Q=.29+n()*.73,de=.53+n()*.91,ve=.213+n()*.14;t.seed=.18+n()*.77;const we=Math.cos(te),B=Math.sin(te);for(const he of[-1,1]){let me=K,Ce=K.clone().add(new L(B*.005*he,0,-we*.005*he));for(let Ye=1;Ye<=9;Ye++){const qt=Ye/9,Je=ve*Math.pow(Math.sin(Math.PI*qt),.56),r0=.24*Math.sin(qt*Math.PI),y0=K.clone().add(new L(we*Q*qt,de*qt+r0,B*Q*qt)),g0=y0.clone().add(new L(B*Je*he,-Je*(.35+.27*Math.sin(qt*11+S)),-we*Je*he)),M0=(Ye-1)/9;if(Ye===1||Ye===9||(N+3*S+Ye*2+he)%13!==0)t.quadUV(c(me),c(y0),c(g0),c(Ce),[.5,M0],[.5,qt],[.5+.5*he,qt],[.5+.5*he,M0]);else{const _0=Ce.clone().lerp(g0,.8);t.quadUV(c(me),c(y0),c(_0),c(Ce),[.5,M0],[.5,qt],[.5+.5*he,qt],[.5+.5*he,M0])}me=y0,Ce=g0}}}}const z=Te(2706);function k(S){let D=S;const $=3+Math.floor(z()*5);for(let N=0;N<$;N++){const te=D.clone().add(new L(z()*.13-.065,-.108,-.027));d(D,te,.008,.006);for(let K=0;K<6;K++){const Q=.086+z()*.105;f(te,K*2.4+N,Q,Q*(z()-.72),Q*.32,0,z)}D=te}}function A(S,D,$,N,te=1){const K=(de,ve,we,B=0)=>l(de,ve,we,B,te),Q=S.clone().lerp(D,.68);S.x>33&&Q.set(34.25,2.98,-2.12),Q.x-=.16,d(S,Q,.032),d(Q,D,.024);for(let de=0;de<6;de++){const ve=.28+.12*de,we=S.clone().lerp(Q,ve),B=de%2?1:-1,he=we.clone().add(new L((.09+n()*.21)*B,.21+n()*.19,(S.z>0?-.06:.06)*te));for(let me=1;me<=3;me++){const Ce=we.clone().lerp(he,me/4),Ye=Ce.clone().add(new L(B*(.06+.17*n()),n()*.29-.095,(S.z>0?-1:1)*.085*te));d(Ce,Ye,.005,.002),K(Ye,.165,6),N&&de>2&&n()<.42&&K(Ye,.065,6,N)}d(we,he,.009),K(he,.177,9),K(we,.126,6)}for(const de of[-1,1]){let ve=D;for(let we=1;we<=12;we++){const B=D.clone().addScaledVector($,we*de/12);B.y+=.13*Math.sin(we*.75)+.16*Math.sin(we*.49+S.x)-.095*n(),d(ve,B,.014),B.z>3&&B.x>7.45&&B.x<14.2&&we%2===0&&k(B);for(let he=0;he<6;he++){const me=B.clone().add(new L(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*te));d(B,me,.004),K(me,.194,8),K(B.clone().lerp(me,.49),.154,5),N&&n()<.71&&K(me,.099,9,N)}ve=B}}}for(const[S,D,$]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new L(S,S0(S),D),new L(S,S0(S)+2.06,D-.04),new L(S===16.63?1.34:S===22?1.02:1.81,0,0),$);A(new L(27.6,.94,.94),new L(27.6,2.78,.935),new L(.78,0,0),1,.165),A(new L(28.87,.86,-1.22),new L(28.68,3.68,-1.19),new L(1.49,0,0),1),A(new L(33.73,.66,-2.05),new L(34.33,3.38,-.89),new L(0,0,1.32),1),A(new L(11.27,.77,-5.43),new L(11.24,2.67,-4.58),new L(0,0,1.68),1),A(new L(24.05,.63,1.69),new L(24.09,2.74,2.16),new L(0,0,.94),1);for(let S=32.2;S<34.1;S+=.13){const D=new L(S,.68,-2.03);for(let $=0;$<13;$++)f(D,$*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let S=16.58;S<20.63;S+=.3){const D=new L(S,S0(16.3)+.295,-1.13);for(let $=0;$<9;$++)f(D,$*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const S of[18.52,20.86]){const D=new L(S,.65,4.1);d(D,D.clone().addScaledVector(a,2.54),.048);for(let $=0;$<10;$++)i(D.clone().addScaledVector(a,.236*$),.36,$>7?.12:.23,13)}const P=new L(17.86,3.17,3.82);d(new L(18,.65,3.82),P,.103,.082);for(let S=0;S<14;S++){const D=S*2.4,$=Math.cos(D),N=Math.sin(D);let te=P;for(let K=1;K<=17;K++){const Q=K/17,de=P.clone().add(new L($*Q*1.43,2.37*Q-(1.1+S*.128)*Q*Q,N*Q*1.43));d(te,de,.013*(1-Q*.8));for(const ve of[-1,1])f(de,D+ve*1.24,.38*Math.sin(Math.PI*Q)+.04,-.215*Q,.032);te=de}}for(const S of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])i(new L(S,S0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const S of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)i(new L(S,S0(S)+.05,1.47+D*.125),.25+n()*.13,.092,7)}const wl=`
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
`,[xl,sn]=ua,bl=`
  vec2 offsetMP=wp.xz-vec2(${Ae(Ss.ox)},${Ae(Ss.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Ae(Ss.ax)},${Ae(Ss.az)})),
               dot(offsetMP,vec2(${Ae(Ss.cx)},${Ae(Ss.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Ae(da.paving.along[0])} && mp.x<${Ae(ua[0].a)} &&
       mp.y>=${Ae(da.paving.across[0])} && mp.y<=${Ae(da.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ua.map(({a:e,b:o,l:s,r:n,t,s:r})=>`
    if(mp.x>=${Ae(e)} && mp.x<${Ae(o)}) bounds=mix(vec2(${Ae(s)},${Ae(t)}),vec2(${Ae(n)},${Ae(r)}),(mp.x-${Ae(e)})/${Ae(o-e)});`).join("")}
    bool apron=mp.x>=${Ae(Rn.along[0])} && mp.x<${Ae(Rn.along[1])} && mp.y<${Ae(Rn.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Ae(a1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Ae(sn.a)} && mp.x<${Ae(sn.b)})
        right=mix(${Ae(xl.s)},right,smoothstep(${Ae(sn.a)},${Ae(sn.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Ae(a1.columns)}*pitch/(right-bounds.x),mp.x-${Ae(ua[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,yl=new xo(Re.ox,Re.oz,Re.ax,Re.az),$r=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function er(e=new tt(1,1,1),o="stucco"){return o0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:yl},uStains:Ht.uStains},surface:$r+`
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
}`})}const Ur=`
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
`;function Ml(){const{risers:e,stepAcross:o}=U0.level;return o0({key:"painted",surface:$r+Ur+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Ae(yt.ax)},${Ae(yt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Ae(yt.ox)},${Ae(yt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Ae(wo[0])} : (course < 1.5 ? ${Ae(wo[1])} : ${Ae(wo[2])});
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

  vec2 axis = vec2(${Ae(Re.ax)},${Ae(Re.az)});
  vec2 rel = wp.xz - vec2(${Ae(Re.ox)},${Ae(Re.oz)});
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
  float pitch = ${Ae(e[1]-e[0])};
  float rise = ${Ae(He/e.length)};
  float indexStep = floor((along - ${Ae(e[0])}) / pitch + .5);
  float lip = along - (${Ae(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Ae(e.length)}
      && across > ${Ae(o[0])} && across < ${Ae(o[1])}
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
}`})}const Br=`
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
    vec2 lo = vec2(${Ae(U0.pebbleMat.along[0])},${Ae(U0.pebbleMat.across[0])});
    vec2 hi = vec2(${Ae(U0.pebbleMat.along[1])},${Ae(U0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${Ae(U0.frame.length)}/.06)) {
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
`;function zl(e){const o=ls.hatches.find(r=>r.id==="np-east-deck-hatch"),n=Ya.ladders.flatMap(([r,a])=>[r,a]).map(r=>`vec2(${r.map(Ae).join(",")})`).join(","),t=Wt.degToRad(o.turn);return o0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Wr()}},surface:Br+kr+Sr+`
uniform vec4 uLaneA[${$0.segments}]; uniform vec4 uLaneB[${$0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${$0.rectangles}]; uniform vec4 uRectB[${$0.rectangles}]; uniform vec4 uRectC[${$0.rectangles}];
uniform vec4 uMatA[${$0.mats}];
${jr}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Ae(Re.ox)},${Ae(Re.oz)})) < 0.01;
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
    kind=eva.x<${Ae(m0.ramp.end)} && eva.y>=${Ae(m0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Ae(m0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Ae(Eo.miguelInset)};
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
    float pitch = upperEva ? ${Ae(m0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Ae(Eo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Ae(Eo.aggregate)} : 0.115;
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
      vec2 sockets[4] = vec2[4](${n});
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
      vec2 q = p-vec2(${o.at.map(Ae).join(",")});
      vec2 cs = vec2(${Ae(Math.cos(t))},${Ae(Math.sin(t))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(Ae).join(",")});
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
  ${wl}
  ${bl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function kl(e="terracotta"){const o=T0.steps.map(({front:s,back:n,width:t,top:r})=>`vec4(${[s,n,t,r].map(Ae).join(",")})`);return o0({key:e,surface:Br+`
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
    vec2 d = wp.xz-vec2(${T0.origin.map(Ae).join(",")});
    vec2 along = vec2(${T0.along.map(Ae).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Ae(T0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Ae(T0.tile)}+.5);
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
}`})}function Sl(){return o0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${Ae(Re.ox)},${Ae(Re.oz)});
  vec2 axis = vec2(${Ae(Re.ax)},${Ae(Re.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${Ae(U0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${Ae(U0.level.rampLength)},${Ae(et-U0.level.rampAcross[0])});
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
}`})}function Pl(){return o0({key:"roof",surface:`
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
}`})}function an(e=new tt(.28,.14,.07),o="timber"){return o0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${Ae(He+Ro)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${Ae(He+Ro)};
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
    float bottom = ${Ae(He+Ro)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function d1(e,o){return o0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Al(){return o0({key:"glass",physical:!0,surface:`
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
}`})}function El(){const e=o0({key:"awning",surface:`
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
}`});return e.side=Io,e}function Bn(e="leaves",o=.55){const s=o0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=Io,s}function $a(e=new tt(.2,.15,.11),o="bark"){return o0({key:o,uniforms:{uBark:{value:e}},surface:`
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
}`})}function Tl(){return o0({key:"pot",surface:`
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
}`})}function Ua(e=null,o=new tt(.78,.78,.74),s="ceramic"){return o0({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Il(){return o0({key:"coping",surface:`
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
}`})}function Gl(){return o0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function _l(){return o0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Dl(){return o0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ql({centre:e,depths:o,steps:s}){return o0({key:"water",uniforms:{uBasin:{value:new xo(...e,...o)},uFlight:{value:s?new xo(...s.start,...s.forward):new xo},uBend:{value:new L(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function jl(){return o0({key:"pooltile",physical:!0,surface:`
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
}`})}function tr(e=6){return o0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Wl(){const e=o0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Io,e}function oa(e,o){return o0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Cl(){return o0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Ae(Re.ox)},${Ae(Re.oz)});
  vec2 axis = vec2(${Ae(Re.ax)},${Ae(Re.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Ae(ya.find(e=>e.side>0).bays[1])}
                          : ${Ae(ya.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${Ae(et+.49)} : ${Ae(et+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Ae(He+Ro+.019)}) < .002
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
}`})}function Ll(){return o0({key:"soilmound",surface:`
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
}`})}function Rl(e,o,s){const n=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),yn(o(n),Array.from({length:25},(l,i)=>{const h=-5.22+i*.052,p=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,p,h],[11.36,p,h],[11.36,2.69,h]]}));for(let l=0;l<12;l++){const i=-5.074+l*.079;s(r,11.51,11.55,i,i+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const l of[-5.66,-3.39]){s(n,11.65,11.78,l-.63,l+.63,4,5.92),s(r,11.63,11.66,l-.5,l+.5,4.1,5.72);for(let i=0;i<24;i++)s(r,11.592,11.633,l-.48,l+.48,4.11+i*.066,4.161+i*.066);s(n,11.55,11.79,l-.66,l+.66,5.73,5.85)}function a(l,i,h,p,m,v,g){const b=l-h/2,x=l+h/2,y=(A,P,S,D,$,N,te)=>s(A,P,S,i+(v>0?D:-$),i+(v>0?$:-D),p+N,p+te),z=g==="gate";z||y(e.glass,b,x,0,.035,0,m);for(const A of[b-.06,x])y(n,A,A+.06,-.012,z?.11:.122,-.04,m+.065);if(y(n,b-.09,x+.09,0,.11,m,m+.085),y(e.terracotta,b-.08,x+.08,0,.14,-.04,0),g==="grille"){for(let A=b;A<=x;A+=.106)y(t,A,A+.016,.118,.134,0,m);for(const A of[0,.19,m*.53,m-.18,m-.025])y(t,b,x,.104,.126,A,A+.024);for(const A of[b,x-.032])y(t,A,A+.032,.035,.14,0,m);y(r,l-.024,l+.024,.034,.06,0,m);return}const k=Math.ceil(h/.088);for(let A=0;A<k;A++){const P=b+A*h/k;y(A%5===1?e.timberBench:r,P,P+h/k-.003,.034,.063,.01,m)}for(const A of[b,l-.024,x-.048])y(r,A,A+.048,.06,.081,0,m);if(z){for(const A of[.01,m-.13])y(r,b,x,.064,.085,A,A+.112);y(e.brass,x-.14,x-.084,.064,.108,.89,1.04),y(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let A=.07;A<m-.06;A+=.06)y(r,b+.04,x-.04,.061,.09,A,A+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[l,i,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(l,i,h,1.58,1.55,1,"grille");for(const[l,i,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(l,i,h,4.19,1.56,1,"shutter");for(const[l,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(l,i,1.38,4.05,1.63,-1,"shutter");for(const[l,i,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(n,l,i,h-.22,h+.108,6.18,6.36),s(n,l,i,h-.16,h+.045,6.36,6.47);s(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const l of[11.87,12.91])s(r,l,l+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const l of[29.55,31.97]){const i=l<31;s(n,i?l-.03:32,i?29.68:32.18,-1.9,-1.635,.32,1.15),s(n,i?l:32,i?29.68:l+.17,-1.86,-1.67,1.15,3.2),s(n,l-.03,l+.2,-1.9,-1.64,1.57,1.606)}yn(o(n),Array.from({length:43},(l,i)=>{const h=Math.cos(Math.PI*(1-i/42)),p=30.845+1.155*h,m=3.12-.63*(1-Math.sqrt(1-h*h));return[[p,m,-2.08],[p,3.15,-2.08],[p,3.15,-1.765],[p,m,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(n,27.19,28,.832,.875,.42,.998);for(const l of[27.19,27.94])s(n,l,l+.06,.875,1.035,.42,.998);for(const[l,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(n,l,i,.947,1.08,.41,.91),s(n,l,i,.932,1.08,.91,.938);s(n,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const l of[31.86,32.056])for(const i of[-1.44,-1.226])s(t,l,l+.02,i,i+.02,2.58,2.89);const c=d1(new tt(.19,.082,.054),"eva-oxide");c.name="oxidised-iron";const d=gl();d.name="cast-lid";const f=o(d);for(let l=0;l<48;l++){let i=function(m,v){const g=29.99+Math.cos(m)*.192;return[g,S0(g)+v,-.63+Math.sin(m)*.192]};const h=l*Math.PI/24,p=(l+1)*Math.PI/24;for(const m of[1,-1]){const v=m>0?.004:-.01,g=[0,m,0],b=f.vertex([29.99,S0(29.99)+v,-.63],g,0,0),x=y=>f.vertex(i(y,v),g,.192*Math.cos(y),.192*Math.sin(y));f.tri(b,x(m>0?p:h),x(m>0?h:p))}f.quad(i(h,-.01),i(h,.004),i(p,.004),i(p,-.01))}for(const[l,i,h]of[[0,9.79,-1.06],[0,ba,1.06],[ys[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let p=l;p<i;p+=.54){const m=Math.min(i,p+.54);s(n,p,m,h-.06,h+.06,.21,S0(p)+.114),s(n,p,m,h-.049,h+.049,S0(p)+.112,S0(p)+.124)}for(const l of[.45,26.08]){const i=S0(l);for(let h=0;h<57;h++)s(c,l-.055,l+.055,-1+h*.035,-.982+h*.035,i-.004,i+.007);for(const h of[l-.066,l+.055])s(c,h,h+.011,-1,1,i-.008,i+.008)}for(const[l,i,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const p=S0(l)+(l<4?.075:.007);s(c,l-h/2,l+h/2,i-h*.42,i+h*.42,p-.03,p),s(c,l-h*.46,l+h*.46,i-h*.38,i+h*.38,p,p+.004);for(let m=-5;m<=5;m++){const v=l+m*h*.075;s(c,v-.004,v+.004,i-h*.34,i+h*.34,p+.004,p+.006)}}for(const[l,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=S0(l),p=l===1.8?2.83:.61;if(s(e.ironGreen,l-.065,l+.065,i-.065,i+.065,h,h+p),s(e.lanternPane,l-.11,l+.11,i-.11,i+.11,h+p-.16,h+p+.042),s(t,l-.133,l+.133,i-.133,i+.133,h+p+.04,h+p+.086),p>1){for(let m=0;m<9;m++){const v=.18-.017*m;s(t,l-v,l+v,i-v,i+v,h+p+.086+m*.02,h+p+.106+m*.02)}s(e.steel,l-.16,l+.16,i-.02,i+.086,h+2.28,h+2.39)}}}const Or=()=>o0({key:"eva-pressed-clay",surface:Ki+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Ae(m0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Ae(m0.face.porch)};
  bool tread=face==${Ae(m0.face.tread)};
  float approach=smoothstep(${Ae(m0.blendStart)},${Ae(m0.end)},uv.x);
  float pitch=(porch||tread)?${Ae(m0.porch.pitch)}:${Ae(m0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Ae(m0.porch.halfJoint)}:mix(${Ae(m0.clay.halfJoint)},${Ae(m0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Ae(m0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Hr=()=>o0({key:"eva-lime",surface:`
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
}`}),Yr=()=>o0({key:"eva-earth",surface:`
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
}`});function Fl(e,o=1,s=!0){const n=new jo;n.name="W2",n.position.set(oo.ox,0,oo.oz),n.rotation.y=Math.atan2(-oo.az,oo.ax);const t=Or(),r=Hr(),a=Yr(),c=new Map;function d(P){return c.has(P)||c.set(P,new Vt),c.get(P)}function f(P,S,D,$,N,te,K){d(P).box(S,te,$,D,K,N)}function l(P,S,D,$,N,te=0,K=!1){const Q=[S,...Ga.filter(ve=>ve>S&&ve<D),D];function de(ve,we){return[ve,S0(ve)+te,we+(K?Do(ve):0)]}for(let ve=1;ve<Q.length;ve++){const we=Q[ve-1],B=Q[ve];d(P).quadUV(de(we,$),de(we,N),de(B,N),de(B,$),[we,$],[we,N],[B,N],[B,$])}}let i=0;for(const P of m0.drains)l(t,i,P-m0.drainHalfWidth,-1,1),l(e.ironBlack,P-m0.drainHalfWidth,P+m0.drainHalfWidth,-1,1),i=P+m0.drainHalfWidth;l(t,i,Q0,-1,1,0,!0);const h=P=>{const[S,D]=gt(oo,...ee(qo,m0.ramp.end,-P));return[S,.5,D]};d(t).quadUV([Q0,S0(Q0),Do(Q0)-1],[Q0,S0(Q0),Do(Q0)+1],h(1.05),h(-1.05),[Q0,-1],[Q0,1],[Q0+m0.gate-m0.ramp.end,1.05],[Q0+m0.gate-m0.ramp.end,-1.05]),l(e.lawn,0,9.9,-6,-1,.07);for(const[P,S,D]of[[0,ba,3.6],[ys[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])l(a,P,S,1,D,.06);for(const[P,S,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){l(t,P,S,1,D);for(const $ of[P-.11,S])f(r,$,$+.11,1.1,D,.25,S0($)+.115)}l(t,20.78,23.61,-1.5,-1),l(t,11.45,16.3,-1.82,-1),l(t,9.9,11.45,-5.15,-1),f(r,9.79,9.9,-6,-1,.26,S0(9.9)+.12),l(a,9.9,11.45,-6,-5.15,.06),f(r,9.9,11.45,-5.25,-5.15,.26,.918),l(t,24.24,29.5,1,1.24),f(r,24.32,28.55,1.21,3.24,.3,.67);function p(P,S,D,$,N=2){f(r,P,S,D,$,0,S0((P+S)/2)+N)}p(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])p(P,P+.19,3.71,10.4,1.86);p(2.9,6.025,3.49,3.71),p(6.975,15.19,3.49,3.71),p(15.19,15.41,3.6,4.72),p(15.19,18.9,4.51,4.73),p(20.5,24.25,4.51,4.73),f(e.timber,6.025,6.975,3.58,3.67,.73,2.69),f(e.timber,18.9,20.5,4.54,4.65,.6,2.68),p(11.66,11.86,-6.35,-1.801,5.7),p(11.45,11.69,-6.2,-5.075),p(11.45,11.69,-4.125,-1.78),f(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),p(11.69,11.92,-3.52,-1.8,5.68),p(12.94,16.3,-3.52,-1.8,5.68),f(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),f(r,11.92,12.94,-3.52,-1.8,2.91,6.45),f(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),p(16.3,20.78,-3.51,-1.5,5.65),p(23.61,29.54,-3.51,-1.49,5.72),f(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,S]of[[16.3,20.78],[23.61,29.54]]){f(e.painted,P,S,-1.5,-1,0,S0(P)+.29);const $=S0(P)+.29;f(a,P+.066,S-.066,-1.5+.01,-1.078,$,$+.022),f(r,P,S,-1.078,-.992,$,$+.067);for(const N of[P,S-.066])f(r,N,N+.066,-1.5,-1.078,$,$+.067)}p(29.54,29.68,-3.51,-1.8,5.77),p(32,34.2,-3.51,-2.27,5.77),f(r,29.68,32,-3.51,-1.8,3.13,6.31);function m(P,S,D,$,N,te,K=m0.face.tread){const Q=d(e.terracotta),de=[[P,te,D],[P,te,$],[S,te,$],[S,te,D]],ve=de.map(([B,,he])=>[B,N,he]);Q.quad(ve[3],ve[2],ve[1],ve[0]);for(let B=0;B<4;B++){const he=(B+1)%4;Q.quad(ve[B],ve[he],de[he],de[B])}const we=d(t);we.seed=K,we.quadUV([P,te,D],[P,te,$],[S,te,$],[S,te,D],[P,D],[P,$],[S,$],[S,D]),we.seed=m0.face.lane}m(29.68,32,-3.51,-1.8,.3,.82,m0.face.porch),f(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),f(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),m(29.68,30.82,-1.57,-1.235,.68,.696),m(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,S)=>[P,S0(P)+S,Do(P)-1],g=(P,S)=>[[30.82,S,-1.8],v(30.82,P),v(32,P),[32,S,-1.8]];Vo(d(e.painted),g(0,.805),0,.32);const b=vl();b.name="porch-mat",Vo(d(b),g(.015,.82),.015);for(const[P,S,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const $=(te,K)=>[te,S0(te),K],N=te=>Do(te)-1;d(t).quadUV($(P,D),$(P,N(P)),$(S,N(S)),$(S,D),[P,D-Do(P)],[P,-1],[S,-1],[S,D-Do(S)])}function x(P,S,D,$,N,te){const K=(Q,de)=>[Q,S0(Q)+N,de];Vo(d(te),[K(P,$),K(P,Do(P)-1-D),K(S,Do(S)-1-D),K(S,$)],0,.25)}const y=34.18,z=(P,S)=>[P,S0(P)+.19,S];x(32.08,y-.08,0,-2.27,.17,r),Vo(d(a),[z(32.08,-2.27),z(32.08,Do(32.08)-1.081),z(y-.08,Do(y-.08)-1.081),z(y-.08,-2.27)],.02);for(const P of[32,y-.08])x(P,P+.08,0,-2.27,.24,r);const k=(P,S)=>[P,S0(P)+.24,Do(P)-1-S];Vo(d(r),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),x(y,Q0,0,-1.96,.17,r),p(34.18,Q0,-2.32,-1.91,2.27);const A=Q0-32.94;d(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),l(t,29.5,Q0,1,1.5,0,!0),p(24.24,25.01,1.04,1.23,2.08),p(26.02,28.65,1.04,1.23,2.08),p(24.24,24.44,1.23,3.43,2.08),p(24.24,28.65,3.14,3.43,5.68),f(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),yn(d(e.painted),Array.from({length:31},(P,S)=>{const D=24.82+S*.047,$=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,$,.98],[D,$,1.32],[D,2.66,1.32]]}));for(const P of[24.9,26.02])f(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,S]of[[24.24,24.9],[26.13,28.42]])f(r,P,S,1.006,1.262,2.61,2.716);f(r,24.207,24.47,1.262,3.19,2.61,2.716),p(29.84,32.04,.99,3.43,5.68),f(r,28.65,29.84,1.04,3.42,3.01,6.26),f(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),f(e.painted,28.65,29.84,.93,1.96,.45,.71),f(e.painted,28.65,29.84,1.22,1.96,.71,.87),f(r,28.42,28.65,1.04,3.43,.42,6.26),f(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),f(r,32.04,32.94,.46,3.42,2.7,6.26),f(e.terracotta,32.04,32.94,.43,.66,.4,.57),f(r,31.91,32.04,.46,1.02,.31,6.26),f(r,32.94,33.05,.44,1.03,.31,6.26),m(28.65,29.84,.918,1.23,.71,.725),m(28.65,29.84,1.216,1.96,.87,.885),Rl(e,d,f),s&&Vr(d,e,o);for(const[P,S]of c){const D=new Jt(S.build(),P);D.name=P===t?"W2-clay":P===r?"W2-lime":P===a?"W2-earth":"W2-"+(Object.keys(e).find($=>e[$]===P)??(P.name||"leaves")),D.castShadow=D.receiveShadow=!0,n.add(D)}return n}function Nl(e,o){const s=new jo;s.name="W2-planting",s.position.set(oo.ox,0,oo.oz),s.rotation.y=Math.atan2(-oo.az,oo.ax);const n=new Map;Vr(a=>(n.has(a)||n.set(a,new Vt),n.get(a)),e,o);const t=new Set(Object.values(e)),r=Array.from(n,([a,c])=>{const d=new Jt(c.build(),a);return d.name="W2-"+(Object.keys(e).find(f=>e[f]===a)??"leaves"),d.castShadow=d.receiveShadow=!0,s.add(d),d});return n.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const a of r)a.geometry.dispose(),t.has(a.material)||a.material.dispose()},s}function On(e,o,s,n,t,r=t*.86){const[a,c]=ee(o,s,n);return{id:e,x:a,z:c,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:nn,across:rn}=U0.pebbleMat,Xr={id:"B0",lanes:No,rectangles:vo,mats:[On("walkway",Re,(nn[0]+nn[1])/2,(rn[0]+rn[1])/2,(nn[1]-nn[0])/2,(rn[1]-rn[0])/2),On("inner",R0,4.85,0,.76),On("miguel",K0,4.9,0,.8)]};function Hn(e){return{value:new xo(e.ox,e.oz,e.ax,e.az)}}function Vl(e){const o=Wc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Hn(qo),uSouth:Hn(to),uGateway:Hn(Xt),uDeck:{value:new xo(t0.x0,t0.x1,t0.z0,t0.z1)}}}function Us(e,o){const s=e.map(t=>t[0]),n=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Kr(e){return Us(e.flatMap(({x0:o,x1:s,z0:n,z1:t})=>[[o,n],[s,t]]),0)}const zs={cervantes:S1(0),west:yo(2,0),eva:is(0),east:is(Q0),south:bs(0,0),alberto:yo(ha,0)},Ks=[{id:"B0",bounds:_a,joins:["cervantes","east","south","alberto"],surface:Xr},{id:"E1",bounds:Us([zs.alberto,yo(In,0)],6),joins:["alberto"]},{id:"W1",bounds:Us([zs.west,zs.cervantes,yo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Us([Xs(-2,-2),Xs(-2,10.5),Xs(53,-2),Xs(53,10.5),zs.west,zs.eva],3),joins:["west","eva"]},{id:"W2",bounds:Us([zs.eva,zs.east],4),joins:["eva","east"]},{id:"MP2",bounds:Us(ua.flatMap(({a:e,b:o,l:s,r:n,t,s:r})=>[bs(e,s),bs(e,t),bs(o,n),bs(o,r)]),4),joins:["south"]}],qa=Kr(Ks.map(e=>e.bounds)),$l={x0:-245,x1:-75,z0:-35,z1:135},Zr=Kr([$l,pc,Us([[qa.x0,qa.z0],[qa.x1,qa.z1]],12)]),Ul=Ks.flatMap(e=>e.surface?[e.surface]:[]);function Bl(e,o,s){const n=[{id:"W1",build:()=>el(o,s)},{id:"W2",build:()=>Nl(o,s)}],t=new Set(Ks.map(a=>a.id));if(t.size!==Ks.length)throw Error("Duplicate section ID");for(const[a,[c,d]]of Object.entries(zs)){const f=Ks.filter(l=>l.joins.includes(a));if(f.length!==2||f.some(({bounds:l})=>c<l.x0||c>l.x1||d<l.z0||d>l.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:c})=>{if(!t.delete(a))throw Error("Unknown or duplicate garden "+a);const d=Ks.find(h=>h.id===a).bounds;let f;function l(){f==null||f.userData.dispose(),f=void 0}function i(h,p,m){const v=Math.hypot(Math.max(0,d.x0-h,h-d.x1),Math.max(0,d.z0-p,p-d.z1));if(!f&&v<=26)f=c(),e.add(f),f.updateWorldMatrix(!0,!0);else if(f&&v>(m?26:32))l();else return!1;return!0}return{update:i,release:l}});return{update(a,c,d=!1){let f=!1;for(const l of r)l.update(a,c,d)&&(f=!0);return f},dispose(){for(const a of r)a.release()}}}function Ol(){const e=j1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;j1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Hl(e,o,s,n){const t=n??qa,r=n??Zr,a=new L((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(a),e.target.updateMatrixWorld();const c=a.clone().addScaledVector(o,200);e.position.copy(c),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(c),d.lookAt(a),d.updateMatrixWorld(!0);const f=d.matrixWorldInverse.copy(d.matrixWorld).invert(),l=n?[n]:Ks.map(D=>D.bounds);let i=1/0,h=-1/0,p=1/0,m=-1/0;const v=new L;for(const D of l)for(const $ of[D.x0-3,D.x1+3])for(const N of[D.z0-3,D.z1+3])for(const te of[n?-4:-.5,8])v.set($,te,N).applyMatrix4(f),i=Math.min(i,v.x),h=Math.max(h,v.x),p=Math.min(p,v.y),m=Math.max(m,v.y);let g=1/0,b=-1/0;for(const D of[r.x0,r.x1])for(const $ of[r.z0,r.z1])for(const N of[n?-4:-1,14])v.set(D,N,$).applyMatrix4(f),g=Math.min(g,-v.z),b=Math.max(b,-v.z);d.left=i,d.right=h,d.bottom=p,d.top=m,d.near=Math.max(.5,g-5),d.far=b+5,d.updateProjectionMatrix();const x=h-i,y=m-p,z=s/Math.max(x,y),k=Math.min(s,Math.max(256,Math.ceil(x*z/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(y*z/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=d.far-d.near,S=Math.max(x,y)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=S*2.6,e.shadow.radius=1,Ht.uPcss.value.set(P,S,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:S}}const or="villacana-pilot-settings-v2";class sr{constructor(o={}){$e(this,"value");$e(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(or)??"{}")}catch{}this.value={...B1,...s,...o},this.value.quality in Ys||(this.value.quality=B1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(or,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Yl(){const{scene:e}=await new vi().loadAsync(qi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Gs.x,Gs.soil-.012,Gs.z),e.rotation.y=Gs.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof Jt))return;const s=o.material,n=s.name==="banana-leaf";o.material=o0({key:s.name,params:{side:Io,map:s.map,alphaTest:s.alphaTest},translucency:n,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Dn=x1.terraces.find(e=>e.id==="north-pool-north-patios"),Ka=x1.terraces.find(e=>e.id==="north-pool-west-terrace"),Zo=Ka.rise,ar=Ka.outline,Yn=Ka.planting,Ba=Dn.rise,Xl=Dn.planting;function Jr({outline:e,openings:o,rise:s,edges:n}){return n.map(({kind:t},r)=>{const a=e[r],c=e[(r+1)%e.length],d=Math.hypot(c[0]-a[0],c[1]-a[1]),f=(c[0]-a[0])/d,l=(c[1]-a[1])/d,i=(m,v=0)=>[a[0]+f*m+l*v,a[1]+l*m-f*v],h=o.find(m=>m.edge===r),p=h?[[0,h.at],[h.at+h.width,d]]:[[0,d]];return{kind:t,point:i,dx:f,dz:l,len:d,solid:p,cut:h,rise:s}})}const Qr=Jr(Dn),ja=Jr(Ka);function Kl(e,o){const s=[],{thickness:n,coping:t}=Ka.face;for(const{point:r,kind:a,dx:c,dz:d,len:f,cut:l,rise:i}of ja){const h=(N,te,K,Q,de,ve,we)=>{const[B,he]=r((te+K)/2,(Q+de)/2);N.obox(B,he,c,d,K-te,de-Q,ve,we)};if(!l){if(s.push(r(0)),a==="house")continue;h(e.stucco,-.04,f+.04,0,n,-.06,i-.005),a==="face"&&h(e.painted,-.04,f+.04,-t.overhang,n,i-.005,i+t.height);continue}const{stair:p,width:m}=l,v=i/p.risers,g=(p.risers-1)*p.tread;s.push(r(0),r(0,g),r(m,g),r(m));for(const N of[-n,m])h(e.stucco,N,N+n,0,g,-.06,i-.005),h(e.painted,N,N+n,0,g,i-.005,i+t.height);const b=(N,te,K)=>{const[Q,de]=r(N,te);return[Q,K,de]};for(let N=0;N<p.risers;N++){const te=N*p.tread,K=N*v,Q=N===p.risers-1;h(e.terra,0,m,te,Q?te+.04:g,K,K+v-(Q?.004:0));const de=Math.round(m/(v*.8));o.quadUV(b(0,te-.002,K),b(m,te-.002,K),b(m,te-.002,K+v),b(0,te-.002,K+v),[0,0],[de,0],[de,1],[0,1])}const x=m-.08,y=.12,z=g+.35,k=N=>v+.9+(i-v)*(N-y)/(z-y);for(const N of[y,g/2,z]){const te=v*Math.min(p.risers,1+Math.floor(N/p.tread));h(e.ironB,x-.02,x+.02,N-.02,N+.02,te-.004,k(N)),h(e.ironB,x-.049,x+.049,N-.05,N+.05,te-.003,te+.012),h(e.ironB,x-.031,x+.031,N-.031,N+.031,te+.011,te+.037),h(e.ironB,x-.025,x+.025,N-.025,N+.025,k(N)-.067,k(N)-.036)}const A=e.ironB,P=.0225,S=N=>[b(x-P,N,k(N)-P),b(x+P,N,k(N)-P),b(x+P,N,k(N)+P),b(x-P,N,k(N)+P)],D=S(y-P),$=S(z+P);A.quad(...D),A.quad($[3],$[2],$[1],$[0]);for(let N=0;N<4;N++){const te=(N+1)%4;A.quad(D[N],$[N],$[te],D[te])}}o.horizontal(s,Zo)}function Zl(e){const o=new Vt,s=[],{thickness:n,coping:t}=Dn.face,r=Ba;for(const{kind:a,point:c,dx:d,dz:f,solid:l,cut:i}of Qr){const h=(y,z,k,A,P,S,D)=>{const[$,N]=c((z+k)/2,(A+P)/2);y.obox($,N,d,f,k-z,P-A,S,D)};if(s.push(c(0)),a==="house")continue;for(const[y,z]of l){const k=y===0?y-.02:y,A=i&&y===0?z:z+.02;h(e.stucco,k,A,0,n,-.06,r-.005),a==="face"&&h(e.painted,k,A,-t.overhang,n,r-.005,r+t.height)}if(!i)continue;const{at:p,width:m,stair:v}=i,g=p+m,b=v.tread,x=r/v.risers;s.push(c(p),c(p,b),c(g,b),c(g)),h(e.stucco,p,g,0,b,-.06,x-.004),h(e.stucco,p,g,b,b+.04,x-.006,r-.004),o.horizontal([c(p),c(p,b),c(g,b),c(g)],x);for(const y of[0,b]){const z=y===0?x:r;h(e.painted,p,g,y-.004,y+.052,z-.018,z+.006)}for(const y of[p-n,g])h(e.stucco,y,y+n,n-.002,b,-.06,r-.005),h(e.painted,y,y+n,n,b,r-.005,r+t.height)}return o.horizontal(s,r),Kl(e,o),o}function Jl(){return o0({key:"north-patio-stone",surface:Sr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  if(abs(wn.y)<.5) {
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
}`})}const Wa=29.04,Mn=[1.3,2.2,4.7,5.6,6.5,7.4];function Ql(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(n,t,r,a)=>{const c=Math.max(n-e,0,e-t),d=Math.max(r-o,0,o-a);return c*c+d*d<.2*.2};if(e<-.1){const n=o<0?-1:1;return s(-.916,-.885,n*.729-.016,n*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const n of Mn)if(s(n-.4,n+.4,.79,1.36))return!0;return!1}function e2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<et-.326||s>et+.53)return!1;const n=(r,a,c,d)=>{const f=Math.max(r-e,0,e-a),l=Math.max(c-s,0,s-d);return f*f+l*l<.2*.2},t=et+.3;return o<0?n(-.33,.048,et-.126,t+.028)||n(-.36,-.28,et-.05,t):n(-.317,.043,et-.123,t+.026)||n(-.329,-.317,1.622,t+.026)||n(-.332,.036,et-.097,t+.022)||n(-.344,-.332,1.622,t+.022)}const Zs=b0(no.lane.to,[no.lane.to[0]-no.lane.from[0],no.lane.to[1]-no.lane.from[1]]),ei=.0101,Ko=.742,t2=(e,o)=>ee(Zs,-e+ei*o,o);function o2(e,o){if(Math.abs(e-Zs.ox)>2.1||Math.abs(o-Zs.oz)>2.1)return!1;const[s,n]=gt(Zs,e,o),t=-s+ei*n;return Math.abs(n)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(n)>.705}function s2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=f=>{const l=-.544+f,i=[ee(Xt,l,1.6-f)];for(let h=0;h<=32;h++){const p=h*Math.PI/32;i.push(ee(Xt,-3.6-f*Math.sin(p),1.6-f*Math.cos(p)))}return i.push(ee(Xt,l,1.6+f)),i},a=e.painted,c=t.map(([f])=>r(f));a.horizontal(c[0],t[0][1],!1);const d=(f,l)=>{const[i,h]=c[f][l];return[i,t[f][1],h]};for(let f=0;f<c[0].length;f++){const l=(f+1)%c[0].length;for(let i=1;i<t.length;i++)a.quad(d(i-1,f),d(i-1,l),d(i,l),d(i,f))}e.coir.horizontal(c[c.length-1],t[t.length-1][1])}function a2(e){const o=(s,n,t,r)=>{const a=r.map(([c,d])=>t2(c,n*d));n<0&&a.reverse(),s.horizontal(a,t);for(let c=0;c<a.length;c++){const[d,f]=a[c],[l,i]=a[(c+1)%a.length];s.quad([d,-.012,f],[l,-.012,i],[l,t,i],[d,t,f])}};for(const s of[1,-1]){const n=s>0,t=n?5.91:1.67,r=n?7.34:1.81,a=Ko,c=.886,d=c-.006,f=e.painted.seed;e.painted.seed=n?2800:2197,o(e.painted,s,n?.5:.208,[[a,a],[t,a],[t,c],[c,c],[c,r],[a,r]]),e.painted.seed=f,n?o(e.coir,s,.385,[[d,d],[t,d],[t,2.09],[1.93,2.09],[1.93,r],[d,r]]):o(e.coir,s,.138,[[d,d],[t,d],[t,r],[d,r]])}}function n2(e){const[,o,s]=No.find(c=>c.id==="cervantes").pts,n=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(c,d,f,l,i,h,p)=>{const[m,v,g,b]=d0(n,d,f,-i,-l),x=([y,z],k)=>[y,k,z];c.quad(x(b,h),x(g,h),x(g,p),x(b,p)),c.quad(x(v,h),x(m,h),x(m,p),x(v,p)),c.horizontal([m,v,g,b],p)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),lo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),lo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=ee(n,3.45,-1.385);e.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function r2(e){const o=new Vt,s=(r,a,c,d,f,l)=>{const[i,h]=ee(Zs,-(r+a)/2,(c+d)/2);o.obox(i,h,Zs.ax,Zs.az,a-r,d-c,f,l)};o.seed=-1,s(.768,1.205,-Ko,Ko,-.006,.0015),o.seed=0,s(.9,1.06,-Ko,Ko,.0015,.003),o.seed=1,s(.9,.914,-Ko,Ko,.003,.006),s(1.046,1.06,-Ko,Ko,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;s(.914,1.046,Math.max(-Ko,a-.008),Math.min(Ko,a+.008),.003,.006)}const n=o0({key:"elena-corner-drain",surface:`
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
}`}),t=new Jt(o.build(),n);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function lo(e,o,s,n,t,r,a){e.horizontal(d0(o,n,t,r,a),s,!1)}function i2(e){const{from:o,to:s}=no.lane,n=b0(o,[s[0]-o[0],s[1]-o[1]]),t=(z,k,A,P,S,D,$)=>{const[N,te]=ee(n,(k+A)/2,(P+S)/2);z.obox(N,te,n.ax,n.az,A-k,S-P,D,$)},r=(z,k,A,[P,S,D,$],[N,te,K,Q])=>{t(z,P,S,D,$,k,A),P<N&&lo(z,n,k,P,N,D,$),te<S&&lo(z,n,k,te,S,D,$),D<K&&lo(z,n,k,N,te,D,K),Q<$&&lo(z,n,k,N,te,Q,$)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:c,width:d}=no.gardenWindow,f=-1.5-d/2,l=-1.5+d/2,i=a+c;t(e.timberDark,19.675,19.715,f,l,a,i);for(let z=0;z<24;z++){const k=a+z*c/24;t(e.timberDark,19.713,19.73,f+.025,l-.025,k,k+c/24-.007),z>0&&lo(e.timberDark,n,k,19.715,19.73,f+.025,l-.025)}t(e.painted,19.66,19.84,f-.045,l+.045,a-.075,a-.021),lo(e.painted,n,a-.075,19.68,19.84,f-.045,l+.045),r(e.terra,a-.021,a+.005,[19.66,19.855,f-.053,l+.053],[19.66,19.84,f-.045,l+.045]);for(let z=0;z<=6;z++){const k=f+.02+z*(d-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,a,i)}for(const z of[a+.05,i-.055]){t(e.ironG,19.798,19.822,f,l,z,z+.023);for(const k of[f+.02,l-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,z,z+.023)}const h=ee(n,18.55,1.16),p=ee(n,19.55,.819),m=p[0]-h[0],v=p[1]-h[1],g=Math.hypot(m,v);e.painted.obox((h[0]+p[0])/2,(h[1]+p[1])/2,m/g,v/g,g,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(de,ve,we)=>{const[B,he]=ee(n,19.952+de,ve);return[B,we,he]},S=(de,ve,we,B,he,me)=>{t(A,19.952+de,19.952+ve,we,B,he,me),lo(A,n,he,19.952+de,19.952+ve,we,B)};S(.002,.045,1.253,1.349,1.807,2.035),S(-.014,.014,.913,1.318,1.973,1.993);const D=(de,ve,we)=>{for(let B=0;B<ve.length;B++){const he=(B+1)%ve.length;de.quad(ve[B],ve[he],we[he],we[B])}},$=new Ws([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([de,ve])=>new L(0,ve,de))),N=de=>{const ve=$.getPoint(de),we=$.getTangent(de),B=(he,me)=>P(he,ve.z-me*we.y,ve.y+me*we.z);return[B(-.006,-.005),B(.006,-.005),B(.006,.005),B(-.006,.005)]};let te=N(0);A.quad(te[3],te[2],te[1],te[0]);for(let de=1;de<=54;de++){const ve=N(de/54);D(A,te,ve),te=ve}A.quad(te[0],te[1],te[2],te[3]);const K=(de,ve,we=0,B=.954)=>[P(we+de,B+de,ve),P(we+de,B-de,ve),P(we-de,B-de,ve),P(we-de,B+de,ve)];S(-.074,.074,.954-.074,.954+.074,2.054,2.072),D(e.ceramic,K(.063,2.07),K(.107,2.304));for(const de of[-1,1])for(const ve of[-1,1])D(A,K(.007,2.069,.062*de,.954+.062*ve),K(.007,2.305,.106*de,.954+.106*ve));S(-.118,.118,.954-.118,.954+.118,2.302,2.315),S(-.128,.128,.954-.128,.954+.128,2.314,2.329),D(A,K(.114,2.327),K(.077,2.418)),S(-.079,.079,.954-.079,.954+.079,2.416,2.423);const Q=de=>{const ve=([B,he])=>Array.from({length:10},(me,Ce)=>{const Ye=Ce*Math.PI/5;return P(B*Math.cos(Ye),.954-B*Math.sin(Ye),he)});let we=ve(de[0]);for(const B of de.slice(1)){const he=ve(B);D(A,we,he),we=he}A.horizontal(we.map(([B,,he])=>[B,he]),we[0][1])};Q([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),Q([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((h[0]+p[0])/2+.15*n.cx,(h[1]+p[1])/2+.15*n.cz,m/g,v/g,g,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const b=Wa,x=(z,k,A,P,S,D,$)=>t(z,b+k,b+A,P,S,D,$);x(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),x(e.painted,-.565,.565,1.925,2.04,.34,1.82),x(e.painted,-.63,.63,1.57,2.02,.055,.37),lo(e.painted,n,.055,b-.63,b+.63,1.57,2.02),lo(e.terra,n,.37,b-.657,b-.63,1.546,2.02),lo(e.terra,n,.37,b+.63,b+.657,1.546,2.02),lo(e.terra,n,.37,b-.63,b+.63,1.546,1.57),x(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[b-.564,b+.564,1.858,1.925],[b-.563,b+.563,1.882,1.925]);for(const z of[-.474,.438])x(e.painted,z,z+.036,1.822,1.929,1.403,2.486);x(e.painted,-.438,.438,1.823,1.927,2.429,2.487),lo(e.painted,n,2.429,b-.438,b+.438,1.823,1.925),lo(e.terra,n,1.365,b-.475,b+.475,1.805,1.925),lo(e.stucco,n,1.81,b-.565,b+.565,2.04,2.415),r(e.painted,2.485,2.585,[b-.6,b+.6,1.79,2.41],[b-.565,b+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){x(e.ironG,-.557,.557,1.606,1.629,z,z+.018),lo(e.ironG,n,z,b-.557,b+.557,1.606,1.629);for(const k of[-.548,.548])x(e.ironG,k-.01,k+.01,1.615,1.932,z,z+.018),lo(e.ironG,n,z,b+k-.01,b+k+.01,1.629,1.925)}const y=(z,k,A)=>{const[P,S]=ee(n,b+z,k);return[P,A,S]};for(let z=0;z<11;z++){const k=(z-5)*.109,A=z%2===1,P=($,N)=>{const te=A?20:1,K=(Q,de)=>{const ve=Math.PI*(4*Q/te+de/2+.25);return y(k+.013*Math.cos(ve),1.608+.013*Math.sin(ve),$+(N-$)*Q/te)};for(let Q=0;Q<te;Q++)for(let de=0;de<4;de++)e.ironG.quad(K(Q,de),K(Q+1,de),K(Q+1,de+1),K(Q,de+1))},S=.013*Math.SQRT1_2;if(e.ironG.horizontal(d0(n,b+k-S,b+k+S,1.608-S,1.608+S),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const D=($,N,te)=>{const K=Math.PI*$/8;return y(k+(.045+N)*Math.cos(K),te,1.59+(.069+N)*Math.sin(K))};for(let $=0;$<16;$++){for(const N of[1.598,1.618]){const te=N===1.618?$:$+1,K=2*$+1-te;e.ironG.quad(D(te,.008,N),D(K,.008,N),D(K,-.008,N),D(te,-.008,N))}for(const N of[-.008,.008]){const te=N<0?$:$+1,K=2*$+1-te;e.ironG.quad(D(te,N,1.618),D(K,N,1.618),D(K,N,1.598),D(te,N,1.598))}}}s2(e),a2(e),n2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function c2(e,o){const s=new Vt,n=(a,c,d,f,l,i)=>{const[h,p]=ee(o,Wa+a,(d+f)/2);s.obox(h,p,o.ax,o.az,c,f-d,l,i)};s.seed=-3,n(0,1.314,1.546,2.02,.37,.405),s.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){s.seed=0;for(const c of[a-.194,a+.194])n(c,.044,1.853,1.904,1.403,2.43);for(const c of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,c,c+.052);const d=Wa+a;c>1.404&&lo(s,o,c,d-.172,d+.172,1.852,1.896)}for(const c of[0,1])for(let d=0;d<15;d++){s.seed=1+d+15*c+(a>0?30:0);const f=1.4595+.486*c+.0287*d,l=(h,p,m)=>{const[v,g]=ee(o,Wa+a+h*.174,1.859+p);return[v,f+m,g]},i=(h,p,m,v)=>s.quad(l(1,h,p),l(-1,h,p),l(-1,m,v),l(1,m,v));i(0,0,0,.005),i(0,.005,.0025,.0075),i(.0025,.0075,.041,.025),i(.041,.0175,0,0)}}const t=o0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Wa};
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
}`}),r=new Jt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function l2(e,o){const{from:s,to:n}=no.lane,t=b0(s,[n[0]-s[0],n[1]-s[1]]);c2(e,t),r2(e);const r=(k,A,P)=>{const[S,D]=ee(t,k,A);return new L(S,P,D)},a=Te(2461),c=new Vt,d=[],f=[],l=new L(0,1,0),i=(k,A,P,S)=>{const D=A.clone().sub(k).normalize(),$=new L(-t.cx,0,-t.cz).cross(D).normalize(),N=D.clone().cross($),te=(de,ve,we)=>{const B=we*Math.PI/3;return de.clone().addScaledVector($,ve*Math.cos(B)).addScaledVector(N,ve*Math.sin(B)).toArray()},K=k.clone().addScaledVector(D,-P*.55),Q=A.clone().addScaledVector(D,S*.55);for(let de=0;de<6;de++)c.quad(te(K,P,de),te(K,P,de+1),te(Q,S,de+1),te(Q,S,de))},h=(k,A,P=!1)=>{i(k,A,.007,.002);for(let S=0;S<9;S++){const D=k.clone().lerp(A,.2+.1*S),$=S*2.4+a()*.5,N=new L(Math.cos($),a()-(P?.87:.53),Math.sin($)).normalize(),te=new ws().setFromUnitVectors(l,N);te.multiply(new ws().setFromAxisAngle(l,a()*Math.PI));const K=P?.072+.057*a():.061+.047*a();d.push(new B0().compose(D,te,new L(K,K,K))),f.push((P?new tt(.046,.064,.031):new tt(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},p=(k,A,P)=>{const S=new Ws(k),D=6*(k.length-1),$=S.getPoints(D),N=new L(-t.cx,0,-t.cz),te=$.map((K,Q)=>{const de=S.getTangent(Q/D),ve=N.clone().cross(de).normalize(),we=de.clone().cross(ve),B=Wt.lerp(A,P,Q/D)*(1+.06*Math.cos(1.2*Q));return Array.from({length:10},(he,me)=>{const Ce=me*Math.PI/5+.016*Q,Ye=B*(1+.09*Math.cos(3*Ce+.13*Q));return K.clone().addScaledVector(ve,Ye*Math.cos(Ce)).addScaledVector(we,Ye*Math.sin(Ce)).toArray()})});for(let K=1;K<te.length;K++){const Q=te[K-1],de=te[K];for(let ve=0;ve<10;ve++)c.quad(Q[ve],Q[(ve+1)%10],de[(ve+1)%10],de[ve])}for(const K of[0,D]){const Q=S.getTangent(K/D).multiplyScalar(K?1:-1).toArray(),de=c.vertex($[K].toArray(),Q,0,0),ve=te[K].map(we=>c.vertex(we,Q,we[0],we[2]));for(let we=0;we<10;we++){const B=(we+1)%10;c.tri(de,ve[K?we:B],ve[K?B:we])}}return $},m=r(28.264,1.861,.961),v=p([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),m,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),g=[p([m,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),p([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),p([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),p([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),p([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],b=(k,A)=>{const P=k.clone().add(A),[S,D]=gt(t,P.x,P.z);h(k,r(Math.min(S,28.31-.035*Math.sin(7*P.y)**2),Math.min(D,1.759),P.y),!0)};for(const k of g)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],S=new L((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);b(P,S.addScaledVector(new L(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),S=r(A,P,.15),D=r(A,P,.35+a()*.09);i(S,D,.016,.011);for(let $=0;$<11;$++){const N=$*2.4+a()*.3,te=r(A+.105*Math.cos(N),P+.15*Math.sin(N),.43+a()*.21);h(S.clone().lerp(D,.35+.065*$),te)}}for(const k of[v[13],v[16],v[36],v[47],g[0][16],g[0][21],g[0][24],g[1][12],g[2][14],g[2][22],g[3][14],g[4][10]])for(const A of[-.085,.093])b(k,new L(.17*(a()-.5),.24*a()-.113,A));const x=new bo;x.setAttribute("position",new I0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new I0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const y=new z1(x,o.leaves,d.length);d.forEach((k,A)=>{y.setMatrixAt(A,k),y.setColorAt(A,f[A])});const z=new Jt(c.build(),$a(new tt(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",y.name="elena-grille-leaves";for(const k of[z,y])k.castShadow=k.receiveShadow=!0,e.add(k)}function h2(e,o){const s=Te(2446),n=o(e.bark),t=o(o0({key:"e1-garden",params:{side:Io},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=E1(s,.65,(h,p,m,v,g)=>G0(n,h,p,m,v,g),(h,p,m,v,g,b,x)=>{const y=new L(-Math.sin(p),0,Math.cos(p)).multiplyScalar(v*.5),z=h.clone().add(new L(Math.cos(p)*m,g-b,Math.sin(p)*m)),k=h.clone().lerp(z,.48);k.y+=b*.26,t.seed=x,t.quad(fo(h),fo(k.clone().add(y)),fo(z),fo(k.sub(y)))}),{pollardedTree:a,floweringShrub:c,lantern:d}=C1.furtherNorthLawn,f=Lt(a.s,a.o,f0+1.78);G0(n,Lt(a.s,a.o,f0),f,.21,.16,9);for(let h=0;h<7;h++){const p=Lt(a.s+.48*Math.cos(h*2.4),a.o+.46*Math.sin(h*2.4),f0+2.25+s()*.44);G0(n,f,p,.11,.064,8),r.shrub(p,h,.42,.21)}r.shrub(Lt(c.s,c.o,f0),c.s,c.height,c.radius,1.2);for(const h of[-1,1])r.climber(Lt(104.2+h*.83,-4.35,f0),Lt(104.2+h*.76,-4.38,1.43),Lt(104.2+h*1.63,-4.39,1.83),1.25);const l=o(e.ironGreen);G0(l,Lt(d.s,d.o,f0),Lt(d.s,d.o,d.height+f0),.048,.033,10),G0(l,Lt(d.s,d.o,d.height+f0),Lt(d.s,d.o,d.height+f0+.08),.09,.2,8),G0(o(e.ceramicWhite),Lt(d.s,d.o,d.height+f0+.08),Lt(d.s,d.o,d.height+f0+.35),.15,.21,8),G0(l,Lt(d.s,d.o,d.height+f0+.35),Lt(d.s,d.o,d.height+f0+.55),.26,.017,8);const i=o(e.timberGreen);for(const h of C1.candelabraCacti.items){const p=Lt(h.s,h.o,.88);G0(n,Lt(h.s,h.o,-.36),p,h.trunkRadius,h.trunkRadius*.68,9);for(let m=0;m<22;m++){const v=m*2.4,g=(.12+.32*s())*h.spread,b=h.s+Math.cos(v)*g,x=h.o+Math.sin(v)*g*.68,y=Lt(b,x,1.5+s()*.61),z=Lt(b,x,h.height-.9*s());G0(i,p,y,.105,.086,6),G0(i,y,z,.091,.045,6);const k=Lt(b+.19*Math.cos(v),x+.19*Math.sin(v),y.y+.35);G0(i,y,k,.071,.056,6),G0(i,k,Lt(b+.19*Math.cos(v),x+.19*Math.sin(v),z.y-.26),.055,.027,6)}}return r}const f2=()=>o0({key:"e1-clay",surface:kr+`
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
}`});function d2(e,o){const s=new jo;s.name="E1";const n=new Map;function t(m){return n.has(m)||n.set(m,new Vt),n.get(m)}function r(m,v,g){const[b,x]=yo(m,v);return[b,g,x]}function a(m,v,g,b,x,y,z,k=z){Vo(t(m),[r(v,b,z),r(v,x,z),r(g,x,k),r(g,b,k)],0,y)}const c=t(o),d=[[ha,0],[ha+.5,-.012],[90.8,-.012],[93.1,f0-.014],[128,f0-.014],[130,0]];for(let m=1;m<d.length;m++){const[v,g]=d[m-1],[b,x]=d[m];c.quad(r(v,-6,0),r(v,-5,g),r(b,-5,x),r(b,-6,0)),c.quad(r(v,-5,g),r(v,2,g),r(b,2,x),r(b,-5,x)),c.quad(r(v,2,g),r(v,3,0),r(b,3,0),r(b,2,x))}a(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const f=f2();a(f,ha,Ta,-.95,.95,-.4,0),a(f,Ta,Ca,Ia,.95,-.4,0,f0);for(const[m,v]of[Ta,$s[1],$s[0]].entries()){const g=[$s[1],$s[0],Ca][m],b=ra((v+g)/2,-.4);a(e.stucco,v,g,-.95,Ia,-.4,b-.032);const x=m===2?g:g-.085;a(f,v,x,-.95,Ia,b-.032,b),x<g&&a(e.junctionStone,x,g,-.95,Ia,b-.032,b)}a(f,Ca,96.6,-.95,.95,-.4,f0),a(f,94.6,96.6,-2,-.95,-.4,f0),a(f,96.6,128,-.95,.95,-.4,f0),a(e.lawn,96.6,110.75,-4.8,-.95,-.4,f0);const l=jn.gardenWall;a(e.stucco,...sa(l.s),-4.76,-4.54,-.4,f0+l.heightStart,f0+l.heightEnd),a(e.stucco,...sa(l.s),-4.23,-4.07,-.4,f0+.15,f0+.38),a(e.stucco,ha,78.2,1.25,1.45,-.4,1.85),a(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ra(93,.6));for(const m of[83.5,90]){a(e.timberDark,m-.47,m+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(e.timber,m-.45+v*.114,m-.344+v*.114,1.18,1.21,.02,1.86)}for(let m=0;m<24;m++){const v=l.door.s-.575+m*.048,g=b=>Math.sqrt(Math.max(0,b*b-(v+.024-l.door.s)**2));a(e.painted,v,v+.048,-4.55,-4.46,f0,f0+1.58+g(.58)),Math.abs(v+.024-l.door.s)<.46&&a(e.timberDark,v,v+.047,-4.47,-4.44,f0,f0+1.49+g(.46))}const i=h2(e,t);for(const m of vr.planters){const[v,g]=m.s;if(v<71||g>In)continue;const[b,x]=[...m.o].sort((k,A)=>k-A),y=k=>Math.max(ra(k,b),ra(k,x),ra(k,.5))+m.height,z=[v,Ta,...$s.slice().reverse(),g].filter(k=>k>=v&&k<=g);for(let k=1;k<z.length;k++){const A=z[k-1],P=z[k];a(e.painted,A,P,b,x,-.4,y(A),y(P));const S=Math.min(.055,(x-b)*.2);a(e.soil,A+.025,P-.025,b+S,x-S,-.38,y(A)+.006,y(P)+.006);const D=m.height>.3||m.id==="cervantes-alberto-corner-bed";D&&m.coping!=="brick"&&a(e.foliageCore,A+.008,P-.008,b+.074,x-.074,Math.min(y(A),y(P)),y(A)+.89,y(P)+.89);const $=Math.ceil((P-A)/.5);for(let N=0;N<$;N++){const te=(N+.5)/$,K=A+(P-A)*te,Q=Lt(K,(b+x)/2,y(A)*(1-te)+y(P)*te);i.shrub(Q,K,m.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(x-b)*.4),D?0:1.25)}}m.coping==="brick"&&a(e.terracotta,v,g,b-.015,b+.135,y(v),y(v)+.038)}const h=jn.seatPillar;a(e.stucco,...sa(h.s),-1.8,-.95,-.4,f0+h.seatHeight),a(e.stucco,...sa(h.s),-1.8,-1.37,f0+h.seatHeight,f0+h.pillarHeight),a(e.stucco,118.56,119.29,-1.8,-1.37,f0+h.pillarHeight,f0+h.crestHeight),a(e.painted,119.4,119.426,-1.753,-1.412,f0+.54,f0+1.28),a(e.coping,119.426,119.431,-1.723,-1.442,f0+.57,f0+1.25),a(e.ceramicBlue,118.82,119.03,-1.37,-1.346,f0+1.15,f0+1.36);const p=jn.brickSteps;for(let m=0;m<p.risers;m++){const v=-.95-m*.28,g=f0+p.totalRise*(m+1)/p.risers;a(e.painted,...sa(p.s),v-.28,v,-.4,g-.036);for(let b=0;b<6;b++){const x=p.s[0]+b*.126;a(e.terracotta,x,x+.124,v-.28,v+.015,g-.036,g)}}a(e.terracotta,...sa(p.s),-2.18,-1.79,-.4,f0+p.totalRise);for(const[m,v]of n){const g=new Jt(v.build(),m);g.receiveShadow=!0,g.castShadow=m!==o,g.name="E1-"+m.name,s.add(g)}return s}function sa(e){return[e[0],e[1]]}function p2({x0:e,x1:o,z0:s,z1:n}){const t=new as([[e,-n],[e,-s],[o,-s],[o,-n]].map(([r,a])=>new O0(r,a)));return t.holes.push(new br([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,a])=>{const[c,d]=yo(r,a);return new O0(c,-d)}))),new ji(t).rotateX(-Math.PI/2)}function u2(e){const o=new jo;o.name="D2";const s=o0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function t(x){return n.has(x)||n.set(x,new Vt),n.get(x)}function r(x,y,z=As(x)){const[k,A]=Xs(x,y);return[k,z,A]}const a=[[-70,2],[-2,2],[...Ps(...yo(2,-1.03))],[...Ps(...yo(2,1.03))],[2,6.49],[44,6.49],[...Ps(...is(0,-1))],[...Ps(...is(0,1))],[...Ps(...is(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[y,z]=a[x-1],[k,A]=a[x];t(s).quadUV(r(y,-2.4),r(k,-2.4),r(k,A),r(y,z),[y,-2.4],[k,-2.4],[k,A],[y,z]),t(e.stucco).quad(r(y,z),r(k,A),r(k,A,0),r(y,z,0))}function c(x,y,z,k,A,P,S){const[D,$]=Xs((y+z)/2,(k+A)/2);t(x).obox(D,$,gn.ax,gn.az,z-y,A-k,P,S)}for(let x=-70;x<105;x++){const y=As(x);c(e.painted,x,x+1,-2.46,-2.19,0,y+.12),c(e.stucco,x,x+1,-2.65,-2.4,y+.1,y+.42),c(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),y+.4,y+1.96+.05*Math.sin(x))}const d=Te(2269),f=new z1(new Oo(1,1),e.foliageCore,352),l=new Wi;for(let x=0;x<16;x++){const y=-64+x*11+d()*3,z=6+d()*5;c(e.bark,y-.17,y+.17,-5.78,-5.44,0,z);for(let k=0;k<22;k++){const A=k*2.4,[P,S]=Xs(y+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));l.position.set(P,z-1.6+d()*3.6,S),l.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),l.rotation.set(.22*d(),A,.33*d()),l.updateMatrix(),f.setMatrixAt(x*22+k,l.matrix)}}f.name="D2-west-screen",f.castShadow=f.receiveShadow=!0,o.add(f);for(const[x,y]of[[-160,-24],[50,180]])t(e.lawn).quad(r(x,-35,-.12),r(y,-35,-.12),r(y,48,-.12),r(x,48,-.12));for(const[x,y]of[[-70,-2],[51,105]])t(e.lawn).quad(r(x,2),r(y,2),r(y,6.5),r(x,6.5));for(const x of[-69,103])c(e.lawn,x-1,x+1,2,14,0,.78),c(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const y=As(x);if(c(e.painted,x,x+1,6.46,6.58,0,y+.1),x>=3&&x<40){const z=k=>As(k)-.23*Oa((35.5-k)/16,0,1);Vo(t(e.lawn),[r(x,6.58,y+.04),r(x+1,6.58,As(x+1)+.04),r(x+1,9.1,z(x+1)),r(x,9.1,z(x))],0,0)}}for(const[x,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Ps(x,y),k=6.78,A=As(z);c(e.stucco,z-.14,z+.14,k-.14,k+.14,A-.04,A+.052);const P=(S,D,$,N)=>c(S,z-D,z+D,k-D,k+D,A+$,A+N);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const S of[-.14,.14])for(const D of[-.14,.14])c(e.ironBlack,z+S-.013,z+S+.013,k+D-.013,k+D+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const y=(D,$,N)=>{const[te,K]=yo(D,$*x);return[te,N,K]},z=x<0?-2:2,k=y(2,1.08,.87),A=y(6.4,1.1,.94),P=r(z,6.49,.89),S=r(z,2,.87);if(x>0){const D=y(6.4,2.22,.938);Vo(t(e.lawn),[k,P,D,A],0,0)}else Vo(t(e.lawn),[S,k,A,P],0,0)}const[i,h]=ys,p=t(Or());function m(x,y,z=Gr(x,y)){const[k,A]=is(x,y);return[k,z,A]}const v=t(e.painted),g=t(Yr()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<b.length;x++){const y=b[x-1],z=b[x],k=wn(y),A=wn(z);if(p.quadUV(m(k,y),m(A,z),m(h,z),m(h,y),[k,y],[A,z],[h,z],[h,y]),z<=3.6){const P=(S,D)=>m(S,D,.88-.001*S);g.quad(P(ba,y),P(ba,z),P(A,z),x===1?P(A,z):P(k,y))}for(const[P,S]of[[k-.1,A-.1],[h,h]]){const D=($,N)=>m($,N,.93);v.quad(D(P,y),D(S,z),D(S+.1,z),D(P+.1,y)),v.quad(m(P,y,0),m(S,z,0),D(S,z),D(P,y)),v.quad(D(P+.1,y),D(S+.1,z),m(S+.1,z,0),m(P+.1,y,0)),x===1&&v.quad(m(P,y,0),D(P,y),D(P+.1,y),m(P+.1,y,0)),x===b.length-1&&v.quad(D(S,z),m(S,z,0),m(S+.1,z,0),D(S+.1,z))}}Vo(t(e.lawn),[m(0,5.3,.41),m(0,10,.41),m(2.9,10,.41),m(2.9,5.3,.41)],0,0),Vo(t(e.lawn),[m(0,3.6,.83),m(0,5.3,.83),m(i-.1,5.3,.83),m(i-.1,3.6,.83)],0,0),t(e.stucco).quad(m(i,5.3),m(i,5.3,0),m(h,5.3,0),m(h,5.3)),g.quad(m(0,3.6,.88),m(0,3.6,0),m(i-.1,3.6,0),m(i-.1,3.6,.88)),g.quad(m(0,1,0),m(0,3.6,0),m(0,3.6,.88),m(0,1,.88));for(const[x,y]of n){const z=new Jt(y.build(),x);z.name="D2-"+x.name,z.receiveShadow=!0,z.castShadow=x!==s&&y!==p,o.add(z)}return o}function m2(e,o,s,n){const t=e.outline,r=t.length;function a(x,y){return t.map(([z,k],A)=>{const P=t[(A+r-1)%r],S=t[(A+1)%r],[D,$]=bs(z-x*Math.sign(S[1]-P[1]),k+x*Math.sign(S[0]-P[0]));return[D,y,$]})}const c=e.height,d=e.wall,f=c-.052,l=a(.012,0),i=a(.012,c-.04),h=a(0,c-.04),p=a(0,c),m=a(d,c),v=a(d,f);function g(x,y,z){for(let k=0;k<r;k++){const A=(k+1)%r;x.quad(y[k],z[k],z[A],y[A])}}g(o,l,i),g(s,i,h),g(s,h,p),g(s,p,m),g(o,m,v);function b(x,y,z){const k=y.map(A=>x.vertex(A,[0,z,0],A[0],A[2]));for(const[A,P,S]of Pn.triangulateShape(y.map(([D,,$])=>new O0(D,$)),[]))x.tri(k[A],k[z>0?S:P],k[z>0?P:S])}return b(n,v,1),b(o,l,-1),f}function v2(e,o,s,n){const{width:t,bottom:r,height:a,projection:c,bars:d,mid:f,frame:l}=e;function i(v,g,b,x,y,z,k){const A=(P,S)=>{const[D,$]=ee(l,f+P,-S);return[D,k,$]};Vo(v,[A(g,y),A(g,x),A(b,x),A(b,y)],k-z)}const h=t/2,p=c,m=r+a;i(n,-h-.07,h+.07,0,p+.035,r-.055,r),i(o,-h,h,0,.038,r,m);for(const v of[-h,0,h])i(o,v-.025,v+.025,.038,.073,r,m);for(let v=r+.045;v<m-.05;v+=.088)for(const g of[-1,1]){const b=g*h/2;i(o,b-h/2+.028,b+h/2-.028,.038,.06,v,v+.078)}for(let v=0;v<d;v++){const g=-h+v*t/(d-1);i(s,g-.012,g+.012,p-.012,p+.012,r,m)}for(const v of[-1,1]){const g=v*h;i(s,g-.012,g+.012,p/2-.012,p/2+.012,r,m);for(const b of[r+.04,r+.48,m-.1])i(s,g-.016,g+.016,.065,p-.012,b,b+.03)}for(const v of[r+.04,r+.48,m-.1])i(s,-h-.025,h+.025,p+.012,p+.04,v,v+.03)}function g2(e,o){const s=new jo;s.name="MP2";const n=new Map;function t(l){return n.has(l)||n.set(l,new Vt),n.get(l)}const r=new Vt,a=t("bark");function c(l,i,h,p,m,v,g){const b=new L(Math.cos(i),0,Math.sin(i)),x=new L(-b.z,0,b.x);r.seed=g;const y=(z,k)=>fo(l.clone().addScaledVector(b,h*z).addScaledVector(x,p*k).add(new L(0,m*z-v*z*z-.26*p*Math.abs(k),0)));for(const z of[-1,1])r.quad(y(0,0),y(.48,0),y(.48,z),y(0,z*.03)),r.quad(y(.48,0),y(1,0),y(1,z*.035),y(.48,z))}for(const l of nc){const i=m2(l,t("stucco"),t("coping"),t("soilMound")),h=l.planting;for(let p=0,m=h.along[0];m<=h.along[1]+1e-6;m+=h.spacing,p++){const v=Te(gs(l.id+"-"+p)),[g,b]=bs(m,h.across),x=new L(g,i-.009,b);if(h.kind==="mixed"&&p%2)for(let y=0;y<30;y++)c(x,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=E1(v,o,(k,A,P,S,D)=>G0(a,k,A,P,S,D),c),z=h.scale*(l.id==="south-lane-right-far-bed"&&p===0?.42:.68);y.shrub(x,v()*6.28,h.scale*h.heightScale*(.93+.16*v()),z)}}}for(const l of Er)v2(l,t("timberDark"),t("ironBlack"),t("terracotta"));const d=o0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Io;function f(l,i,h){const p=new Jt(i.build(),h);p.name="MP2-"+l,p.castShadow=p.receiveShadow=!0,s.add(p)}f("leaves",r,d);for(const[l,i]of n)f(l,i,e[l]);return s.userData.dispose=()=>{s.removeFromParent();for(const l of s.children)l instanceof Jt&&l.geometry.dispose();d.dispose()},s}const p1=.026,ti=46,Ds=ti*p1/2;function w2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const n=s.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const t=new An(s);t.colorSpace=k1;const r=Ua(t,new tt(.95,.94,.89),"W1-letters"),a=[],c=[],d=[];let f=13.21,l=0;for(const p of"CALLE DE MIGUEL"){if(p===" "){f-=.09;continue}n.fillText(p,(l+.5)*116,149,88),o("ironBlack",f-.04,f+.04,.97,.991,1.976,2.15);for(const[v,g]of[[0,1],[1,1],[0,0],[1,0]])a.push(...fo(Lt(f+(.5-v)*.079,.968,2.063+(g-.5)*.167))),c.push((l+v)*116/1536,g);const m=l*4;d.push(m,m+2,m+1,m+2,m+3,m+1),f-=.085,l++}const i=new bo;i.setAttribute("position",new I0(a,3)),i.setAttribute("uv",new I0(c,2)),i.setAttribute("aSeed",new I0(new Array(a.length/3).fill(0),1)),i.setIndex(d),i.computeVertexNormals(),r.side=Io;const h=new Jt(i,r);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function x2(e,o,s,n){const t=s("ironBlack"),r=s("ironGreen");function a(f,l,i,h){const p=h/2;o("lanternPane",f-p*.82,f+p*.82,l-p*.82,l+p*.82,i,i+h*1.32);for(const v of[-1,1])for(const g of[-1,1]){const b=Lt(f+v*p*.78,l+g*p*.78,i),x=Lt(f+v*p,l+g*p,i+h*1.35);G0(t,b,x,.01),G0(t,x,Lt(f,l,i+h*1.87),.018)}o("ironBlack",f-p*.86,f+p*.86,l-p*.86,l+p*.86,i-.014,i+.014),o("ironBlack",f-p*1.15,f+p*1.15,l-p*1.15,l+p*1.15,i+h*1.31,i+h*1.36);const m=(v,g,b)=>fo(Lt(f+(v===0||v===3?-g:g),l+(v<2?-g:g),i+h*b));for(let v=0;v<4;v++){const g=(v+1)%4;t.quad(m(g,p*1.15,1.36),m(v,p*1.15,1.36),m(v,.018,1.86),m(g,.018,1.86))}G0(t,Lt(f,l,i+h*1.72),Lt(f,l,i+h*2.07),.035,.012)}function c(f,l,i,h,p){const m=f-i/2,v=f+i/2;o("painted",m-.055,v+.055,l-.19,l+.08,h-.19,h),o("terracotta",m-.05,v+.05,l-.205,l+.12,h,h+.032),o("painted",m-.07,v+.07,l-.18,l+.08,p,p+.085),o("painted",m-.105,v+.105,l-.21,l+.04,p+.085,p+.14);const g=Math.round(i/.109);for(let b=0;b<=g;b++){const x=m+b*i/g;o("ironGreen",x-.009,x+.009,l-.169,l-.15,h+.03,p)}for(const b of[h+.08,h+.48,h+.56,p-.55,p-.47,p-.04]){o("ironGreen",m-.012,v+.012,l-.178,l-.153,b,b+.021);for(const x of[m,v])o("ironGreen",x-.011,x+.011,l-.16,l+.06,b,b+.021)}}n.forEach(({s:f,face:l,width:i,sill:h,head:p},m)=>{if(m)for(const g of[-1,1]){const b=f+g*i*.25;o("timberBench",b-i*.245,b+i*.245,l+.077,l+.122,h,p);for(const x of[-1,1]){const y=b+x*(i*.25-.032);o("timberDark",y-.029,y+.029,l+.047,l+.079,h,p)}for(let x=h+.09;x<p-.05;x+=.055)o("timberDark",b-i*.25+.061,b+i*.25-.061,l+.064,l+.08,x,x+.043)}if(!m){o("timberBench",f-.405,f+.405,l+.092,l+.122,h,p),o("timber",f-.322,f+.322,l+.07,l+.092,h+.092,p-.1),o("timberBench",f-.295,f+.295,l+.062,l+.07,h+.123,p-.128);for(const b of[-1,1]){const x=f+b*.37;o("timberDark",x-.036,x+.036,l+.035,l+.1,h,p)}for(let b=0;b<48;b++){const x=f-.48+b*.02;o("painted",x,x+.02,l-.064,l+.014,h-.15-.045*Math.sin(Math.PI*(b%12)/12),h)}o("terracotta",f-.5,f+.5,l-.052,l+.119,h-.044,h+.011);for(const b of[-1,1]){const x=f+b*(i/2+.055);o("painted",x-.055,x+.055,l-.047,l+.02,h-.14,p+.043)}const g=[[f-Ds,p]];for(let b=0;b<ti;b++){const x=b*p1-Ds,y=f+((b+1)*p1-Ds),z=2.59+.122*Math.cos(5.1*x);g.push([f+x,z],[y,z]),o("painted",f+x,y,.804,1.32,z-.006,z+.065),o("coping",f+x,y,.846,.99,z-.043,z-.005)}g.push([f+Ds,p]),f1(s("stucco"),Hs,.985,1.26,g);return}o("stucco",f-i/2,f+i/2,l,l+.047,h,h+.49),o("stucco",f-i/2,f+i/2,l,l+.047,p-.23,p),o("terracotta",f-i/2,f+i/2,l-.02,l+.06,h+.49,h+.515),o("stucco",f-i/2-.035,f+i/2+.035,l-.148,l+.005,0,h-.19),o("painted",f-i/2-.05,f+i/2+.05,l-.175,l-.14,0,.756),c(f,l,i,h,p),o("timberDark",f-.48,f+.48,l-.011,l+.025,4.18,5.54),c(f,l,.96,4.18,5.54);const v=f+.99;o("ironBlack",v-.05,v+.05,l-.045,l+.02,2.42,2.86),G0(t,Lt(v,l,2.56),Lt(v,l-.45,2.56),.017);for(let g=0;g<22;g++){const b=x=>Lt(v,l-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));G0(t,b(g*.237),b((g+1)*.237),.008)}for(const g of[.093,.303]){const b=x=>Lt(v,l-g+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)G0(t,b(.3*x),b(.3*(x+1)),.006)}a(v,l-.44,2.565,.225)}),w2(e,o);for(const[f,l,i]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",f,l,i-.032,i,3.52,3.6),o("stucco",f,l,i-.12,1.93,6.23,6.36),o("coping",f,l,i-.19,i-.12,6.29,6.36);const h=Math.ceil((l-f)/.166);for(let p=0;p<h;p++){const m=f+(p+.5)*(l-f)/h;G0(s("roof"),Lt(m,i-.2,6.39),Lt(m,1.95,6.54),.083,.071,10)}}G0(s("painted"),Lt(19.63,1.046,.59),Lt(19.63,1.046,6.28),.044);for(const f of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,f,f+.029),G0(r,Lt(19.63,1.046,f),Lt(19.63,1.046,f+.029),.05,.05,10);for(let f=0;f<30;f++){const l=-1.93+f*.031,i=2.02+.14*Math.sin(f*Math.PI/30);o("stucco",8.84,9.16,l,l+.031,1.97,i),o("painted",8.8,9.2,l,l+.031,i-.01,i+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),G0(r,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,3.58),.057,.034,10),G0(r,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let f=0;f<=30;f++){const l=-.905+f*.0314;o("steel",10.046,10.152,l,l+.006,.577,.581)}for(let f=0;f<3;f++)for(let l=0;l<2;l++)o("ironBlack",10.11+f*.06,10.14+f*.06,-1.26+.11*l,-1.17+.11*l,.578,.581);function d(f,l,i,h,p,m){const v=(x,y)=>fo(Lt(x,y,la(x)+m)),g=[v(l,h),v(l,p),v(i,p),v(i,h)];s(f).quad(g[0],g[1],g[2],g[3]);const b=m<=.005?m+.001:m-.0049;for(let x=0;x<4;x++){const y=g[x],z=g[(x+1)%4];s(f).quad([y[0],y[1]-b,y[2]],[z[0],z[1]-b,z[2]],z,y)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let f=0;f<19;f++)d("terracotta",8.535+.018*f,8.539+.018*f,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[f,l,i,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const p=l-h/2,m=l+h/2,v=f-i/2,g=f+i/2;if(d("ironBlack",v,g,p,m,.003),d(f<15?"coping":"ironGreen",v+.012,g-.012,p+.012,m-.012,.005),f>15){for(let b=p+.025;b<m-.018;b+=.016)d("ironBlack",v+.018,g-.018,b,b+.005,.0065);if(f<29)for(let b=v+.025;b<g-.018;b+=.022)d("ironBlack",b,b+.004,p+.018,m-.018,.0075);for(const b of[-.019,.019])d("ironBlack",f-.01,f+.01,l+b-.015,l+b+.015,.009)}else d("ironBlack",f-.013,f+.013,l-.011,l+.011,.007)}}const nr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function b2(e,o){const s=new jo;s.name="W1";const n=new Map;function t(m){return n.has(m)||n.set(m,new Vt),n.get(m)}const r=(m,v,g)=>{const[b,x]=m===Tn?S1(v):yo(m,v);return[b,g,x]},a=(m,v,g,b,x,y,z)=>{if(m==="coping"){Vo(t(m),[r(v,b,z),r(v,x,z),r(g,x,z),r(g,b,z)],z-y);return}const[k,A]=yo((v+g)/2,(b+x)/2);y>0&&t(m).quad(r(v,b,y),r(g,b,y),r(g,x,y),r(v,x,y)),t(m).obox(k,A,Hs.ax,Hs.az,g-v,x-b,y,z)};function c(m,v,g,b=!0){const x=new Jt(v.build(),g);x.name=m,x.receiveShadow=!0,x.castShadow=b,s.add(x)}const d=new Vt;for(let m=1;m<pa.length;m++){const[v,g]=pa[m-1],[b,x]=pa[m],y=m===4?1.12:1.03;d.quad(r(v,-y,g),r(v,y,g),r(b,y,x),r(b,-y,x));for(const z of[-1,1]){if(z<0&&v===10.1)continue;const k=y*z,A=[r(v,k,0),r(b,k,0),r(b,k,x),r(v,k,g)];z<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const f=t("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),f.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function l(m,v,g,b){f.quad(r(m,v,0),r(m,g,0),r(m,g,b),r(m,v,b))}l(2,-1.03,1.03,.85),l(11.5,-1.12,-1.5,.57),l(11.5,1.03,1.12,.57),c("W1-paving",d,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const m of[-1,1]){const v=m<0?-1.08:.99,g=v+.09,b=t("painted"),x=la(2)+.023,y=la(6.4)+.023;b.quad(r(2,v,x),r(2,g,x),r(6.4,g,y),r(6.4,v,y));for(const[z,k,A]of[[2,6.4,g],[6.4,2,v]])b.quad(r(z,A,0),r(k,A,0),r(k,A,la(k)+.023),r(z,A,la(z)+.023));b.quad(r(2,v,0),r(2,g,0),r(2,g,x),r(2,v,x)),b.quad(r(6.4,g,0),r(6.4,v,0),r(6.4,v,y),r(6.4,g,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const i=(m,v,g,b)=>({left:yo(m,v),right:yo(m,g),base:0,top:b});Q1(t("painted"),[i(11.5,-.99,-.91,.707),i(24.95,-.99,-.91,.707),i(25.78,-.878,-.758,.8)]),Q1(t("soil"),[i(11.5,-1.9,-.94,.69),i(24.95,-1.9,-.94,.69),i(25.78,-1.9,-.82,.69),i(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(m,v,g,b){const{s:x,face:y,width:z,sill:k,head:A}=nr[m],P=x-z/2,S=x+z/2,D=m===0?1.26:1.91;m===0?f1(t("stucco"),Hs,y,D,[[v,0],[g,0],[g,b],[x+Ds,b],[x+Ds,A],[S,A],[S,k],[P,k],[P,A],[x-Ds,A],[x-Ds,b],[v,b]]):f1(t("stucco"),Hs,y,D,[[v,0],[g,0],[g,b],[v,b]],[[[P,k],[S,k],[S,A],[P,A]]]),a("timberDark",P,S,y+.12,y+.18,k,A),m&&a("painted",v,g,y-.05,y,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const p=new Jt(new Po(.48,1.05,Gs.soil,20),e.soilMound);p.name="W1-Musa-bed",p.position.set(Gs.x,Gs.soil/2,Gs.z),p.receiveShadow=!0,s.add(p),x2(s,a,t,nr),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(m=>{var v;m instanceof Jt&&(m.geometry.dispose(),(m.name.startsWith("banana-")||m.name==="W1-sign")&&((v=m.material.map)==null||v.dispose(),m.material.dispose()))})};for(const[m,v]of n)c("W1-"+m,v,e[m]);return s}const Ns=.051;function y2(e){const o=new jo;o.name="Eva-steps",o.position.set(qo.ox,0,qo.oz),o.rotation.y=Math.atan2(-qo.az,qo.ax);const s=new Vt,n=new Vt,[t,r]=p0.across;p0.risers.forEach((d,f)=>{const l=p0.risers[f+1]??p0.end,i=.5*(f+1)/p0.risers.length,h=i-Ns;s.box(d,0,t,l,h,r),n.box(d,h,t,d+Ns,i,r),n.quad([d+Ns,h,t],[d+Ns,i,t],[l,i,t],[l,h,t]),n.quad([l,h,r],[l,i,r],[d+Ns,i,r],[d+Ns,h,r]),n.quad([l,h,t],[l,i,t],[l,i,r],[l,h,r])});function a(d,f,l){const i=(v,g)=>s.vertex([v,g,d],[0,0,l],v,g),h=i(0,0),p=i(f,0),m=i(f,.5*f/p0.end);s.tri(h,l>0?p:m,l>0?m:p)}a(-.64,p0.end,-1),a(t,p0.risers[0],1);for(const[d,f]of[[-1.05,-.64],[r,1.05]])s.quad([p0.end,0,d],[p0.end,0,f],[p0.end,.5,f],[p0.end,.5,d]);const c=o0({key:"eva-stone",surface:`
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
}`});for(const d of[new Jt(s.build(),e.painted),new Jt(n.build(),c)])d.name=d.material===c?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const zn=e1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),M2="elena-south-lawn-west-wall",Vs=(e,o)=>b0(e,[o[0]-e[0],o[1]-e[1]]),vn=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ks(e){return(o,s,n,t,r,a,c)=>{const[d,f]=ee(e,(s+n)/2,(t+r)/2);o.obox(d,f,e.ax,e.az,Math.abs(n-s),Math.abs(r-t),a,c)}}function Xn(e,o,s,n){for(let t=1;t<o.length;t++){const r=o[t-1],a=o[t];ks(Vs(r,a))(e,-.012,vn(r,a)+.012,-s/2,s/2,0,n)}}function Kn(e,o,s,n,t=!1,r=!1,a){const c=s/2,d=Math.min(.02,c*.68),f=o.map(([p,m])=>new O0(p,m)),l=[],i=(p,m,v=0)=>{const g=[];a!==void 0&&(v=Math.max(v,a-n));const b=(x,y,z,k)=>g.push(e.vertex([p.x-m.y*x,y>0?y+v:0,p.y+m.x*x],[-m.y*z,k,m.x*z],x,y));b(-c,0,-1,0);for(const x of[-1,1])for(let y=0;y<=5;y++){const z=(x<0?y:5-y)*Math.PI/10;b(x*(c-d+d*Math.cos(z)),n-d+d*Math.sin(z),x*Math.cos(z),Math.sin(z))}b(c,0,1,0),l.push(g)},h=f.length;f.forEach((p,m)=>{const v=p.clone().sub(f[(m+h-1)%h]).normalize(),g=f[(m+1)%h].clone().sub(p).normalize();if(!t&&(m===0||m===h-1)){if(i(p,m===0?g:v,r&&m===0?l0:0),r&&m===0){const k=gt(yt,p.x,p.y)[0],A=g.x*yt.ax+g.y*yt.az;i(p.clone().addScaledVector(g,(mo-k)/A),g,l0)}return}const b=Math.atan2(v.cross(g),v.dot(g));if(Math.abs(b)<.001){i(p,g);return}const x=c+.006,y=p.clone().addScaledVector(v,-x*Math.tan(Math.abs(b)/2)),z=y.clone().addScaledVector(new O0(-v.y,v.x),Math.sign(b)*x);for(let k=0;k<=10;k++){const A=b*k/10,P=y.clone().rotateAround(z,A),S=r&&m===1?l0*gt(yt,P.x,P.y)[0]/mo:0;i(P,new O0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),S)}}),t&&l.push(l[0]);for(let p=1;p<l.length;p++){const m=l[p-1],v=l[p];for(let g=1;g<m.length;g++)e.tri(m[g-1],m[g],v[g]),e.tri(m[g-1],v[g],v[g-1])}if(!t)for(const p of[l[0].slice().reverse(),l[l.length-1]]){const m=p.map(b=>e.pos.slice(b*3,b*3+3)),v=new L().subVectors(new L(...m[1]),new L(...m[0])).cross(new L().subVectors(new L(...m[m.length-1]),new L(...m[0]))).normalize(),g=m.map(b=>e.vertex(b,[v.x,v.y,v.z],0,b[1]));for(let b=2;b<g.length;b++)e.tri(g[0],g[b-1],g[b])}}function oi(e){const o=T0.steps[0],s=.14,[n,t]=gt(e,...ee(yt,0,.85)),r=o.width/2+s/2,a=o.front+s/2;return{width:s,end:n,far:t,near:a,bend:r,shoulder:n-s,start:r+.15}}function z2(e){const{s:o,o:s}=xs.lamp,n=(r,a)=>ee(to,o+r,s+a),t=(r,a,c=16,d=[0,0])=>{const f=a.map(([i,h])=>Array.from({length:c},(p,m)=>{const v=.081+(i-2.802)*.045/.333,g=(m+.5)*2*Math.PI/c,b=c===4?Math.SQRT2:1,[x,y]=n(h*b*Math.cos(g)+d[0]*v,h*b*Math.sin(g)+d[1]*v);return[x,i,y]})),l=(i,h)=>r.horizontal(f[i].map(([p,,m])=>[p,m]),a[i][0],h);l(0,!1);for(let i=1;i<f.length;i++)for(let h=0;h<c;h++){const p=(h+1)%c;r.quad(f[i-1][h],f[i][h],f[i][p],f[i-1][p])}l(f.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function k2(e,o,s,n,t){const r=new Vt;for(const Mt of zn)r.horizontal(Mt,.098);const a=new Jt(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,s.add(a);const c=new Vt;for(const Mt of e1.borders){const i0=Mt.id==="cervantes-elena-lawn-1-curb",w0=i0?[zn[0][3],...Mt.points]:Mt.points;Kn(c,w0,.106,.145,!1,i0)}const d=e1.regions.find(Mt=>Mt.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const Mt of js.planters)Kn(c,Mt.ring,Mt.wall,Mt.height,!0);const f=b0(T0.origin,T0.along),{width:l,far:i,near:h,bend:p,shoulder:m,start:v}=oi(f),g=.235,b=(T0.bed.height-g)*mo/l0,x=[ee(yt,5.02,.85),ee(yt,b,.85),ee(f,m,i),ee(f,v,h),ee(f,p,h),ee(f,p,T0.steps[0].back)];Kn(c,x,l,g,!1,!0,T0.bed.height);const y=new Jt(c.build(),o.lawnLime);y.name="elena-lawn-lime",y.receiveShadow=y.castShadow=!0,s.add(y);const z=(Mt,i0,w0,Z0,c0)=>{const Y0=ks(Mt),A0=i0-w0/2,C0=i0+w0/2,co=Math.sign(c0);for(let Kt=0;Kt<10;Kt++){const H=A0+w0*Kt/10;Y0(e.timberDark,H,H+w0/10-.004,c0,c0+co*.033,.07,Z0)}for(const Kt of[A0-.09,C0])Y0(e.painted,Kt,Kt+.09,c0,c0+co*.085,0,Z0+.12);Y0(e.painted,A0-.1,C0+.1,c0,c0+co*.12,Z0,Z0+.12),Y0(e.terra,A0-.04,C0+.04,c0,c0+co*.2,0,.1),Y0(e.ironB,C0-.17,C0-.08,c0+co*.03,c0+co*.094,1,1.046)};for(const Mt of Na.walls.filter(i0=>i0.id.startsWith("elena-south-")))for(let i0=1;i0<Mt.points.length;i0++){const w0=Mt.points[i0-1],Z0=Mt.points[i0],c0=Vs(w0,Z0),Y0=vn(w0,Z0),A0=Mt.thickness/2,C0=ks(c0),co=Mt.id==="elena-south-mouth-patio-wall"&&i0===1,Kt=co?.765:0,H=co?.142:0;if(co&&C0(e.painted,0,Y0,-A0,A0,0,H),C0(e.painted,Kt,Y0,-A0,A0,H,Mt.height),C0(e.painted,Kt-.025,Y0+.025,-A0-.03,A0+.03,Mt.height,Mt.height+.065),co){const ne=A0+.03;e.painted.horizontal([ee(c0,Kt-.025,-ne),ee(c0,Y0+.025,-ne),ee(c0,Y0+.025,ne),ee(c0,Kt-.025,ne)],Mt.height,!1)}for(const ne of Mt.doors){const[ue]=gt(c0,ne.at[0],ne.at[1]);ue>0&&ue<Y0&&z(c0,ue,ne.width,ne.height,-A0)}for(const ne of xs.climbers.filter(ue=>ue.wall===Mt.id&&ue.segment===i0-1)){const ue=ne.side==="west"?1:-1;t.push({p:ee(c0,ne.from,ue*A0),q:ee(c0,ne.to,ue*A0),n:[ue*c0.cx,ue*c0.cz],top:ne.height+.24,base:ne.height*.46})}if(Mt.id===M2&&i0===1){const ne=xs.sign;[...ne.plaques].reverse().forEach((ue,xe)=>{const[_e,ge]=ee(c0,ne.from+ne.plaqueWidth/2+xe*(ne.plaqueWidth+ne.gap),-A0);n.push({x:_e,z:ge,y:ne.y,nx:-c0.cx,nz:-c0.cz,text:ue,w:ne.plaqueWidth,h:ne.plaqueHeight,darkTiles:!0})})}}for(const Mt of xs.facade){const i0=ks(Vs(Mt.face[0],Mt.face[1]));for(const w0 of Mt.boxes)i0(e.painted,w0.along[0],w0.along[1],-w0.out[1],-w0.out[0],w0.y[0],w0.y[1])}const k=js.planters.find(Mt=>Mt.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),z2(e);const{wall:A,pergola:P,steps:S}=Jo,[D,$]=A.points,N=Vs(D,$);Xn(e.painted,A.points,A.thickness,A.height),Xn(e.painted,A.points,A.thickness+.05,.14),z(N,A.door.along,A.door.width,A.door.height,A.thickness/2);const[te,K]=P.points,Q=Vs(te,K),de=vn(te,K),ve=ks(Q),we=P.depth/2,B=P.width/2;for(const Mt of[0,de])ve(e.ironG,Mt-B/2,Mt+B/2,-.05,.05,0,P.height),ve(e.ironG,Mt-B,Mt+B,-.08,.08,0,.18),ve(e.painted,Mt-B,Mt+B,-we,we,P.height-.1,P.height+.04);const he=new as;he.moveTo(-.1,0),he.quadraticCurveTo(de/2,.36,de+.1,0),he.lineTo(de+.1,.13),he.quadraticCurveTo(de/2,.49,-.1,.13),he.closePath();const me=new ms(he,{depth:.094,bevelEnabled:!1,curveSegments:24});me.rotateY(-Math.atan2(Q.az,Q.ax));for(const Mt of[-we,0,we-.094]){const i0=new Jt(me,o.painted),[w0,Z0]=ee(Q,0,Mt);i0.position.set(w0,P.height,Z0),i0.castShadow=i0.receiveShadow=!0,s.add(i0)}for(let Mt=0;Mt<=12;Mt++){const i0=Mt/12,w0=P.height+.105+.18*(1-(2*i0-1)**2);ve(e.timberDark,i0*de-.022,i0*de+.022,-we-.06,we+.06,w0,w0+.05)}const Ce=ca.planter,Ye=u1;Xn(e.painted,[...Ye,Ye[0]],Ce.wall,Ce.height),e.coir.horizontal(Ye,Ce.height-.025);const qt=ks(Xa);qt(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((Mt,i0)=>{const w0=S.risers[i0+1]??S.end,Z0=vs*(i0+1)/S.count;qt(e.painted,Mt,w0,-.41,.41,0,Z0),qt(e.terra,Mt+.065,w0,-.39,.39,Z0,Z0+.004)});const Je=ks(qo),r0=us.gatewayAlong,y0=us.opening/2,g0=.51+us.height;for(const Mt of[-1,1]){Je(e.painted,r0-.15,r0+.15,Mt*y0,Mt*(y0+us.pierWidth),0,g0);for(let i0=0;i0<=9;i0++){const w0=r0-.95+i0*.09;Je(e.ironG,w0-.01,w0+.01,Mt*.816,Mt*.842,.54,g0-.08)}for(const i0 of[.54,.73,1.52,g0-.3,g0-.1])Je(e.ironG,r0-.97,r0-.12,Mt*.807,Mt*.85,i0,i0+.03)}Je(e.painted,r0-.15,r0+.15,-y0-us.pierWidth,y0+us.pierWidth,g0,g0+us.headHeight),Je(e.painted,r0-.2,r0+.2,-y0-.33,y0+.33,g0+us.headHeight,g0+us.headHeight+.07);const M0=ca.gateway,[_0,P0]=M0.points,j0=Vs(_0,P0),v0=ks(j0),po=Vs(ca.lane.from,ca.lane.to),W0=-gt(po,..._0)[1]/(j0.ax*po.cx+j0.az*po.cz),[ro,Go]=M0.opening.map(Mt=>W0+Mt),H0=M0.pier;v0(e.painted,0,ro,-.125,.125,0,M0.height),v0(e.painted,Go,vn(_0,P0),-.125,.125,0,M0.height);for(const Mt of[ro-H0.width,Go])v0(e.painted,Mt,Mt+H0.width,-.37/2,H0.depth/2,0,H0.height);v0(e.painted,ro,Go,-.125,.125,M0.height,H0.height),v0(e.painted,ro-.46,Go+.46,-.23,.23,H0.height,H0.height+.1);for(let Mt=0;Mt<14;Mt++)v0(e.ironB,Go-.042,Go,.11+Mt*.106,.126+Mt*.106,.05,1.95);for(const Mt of[.05,.88,1.92])v0(e.ironB,Go-.046,Go,.11,1.51,Mt,Mt+.04)}const u1=[...ca.planter.ring,...Jo.cap.ring.slice(1,-1).reverse()],si=(cs-.12-1.72)/(et-.05);function S2(e){const o=et+.3,s=et+ga+.12,n=Js/2+.04;for(const{side:t,bays:r}of ya){const a=(c,d,f,l,i,h,p)=>{const[m,v]=ee(Re,(d+f)/2,t*(l+i)/2);c.obox(m,v,Re.ax,Re.az,f-d,i-l,h,p),h>0&&c.horizontal(d0(Re,d,f,t*l,t*i),h,!1)};for(const c of r)a(e.stucco,c-n-.005,c+n+.005,o-.005,s+.005,cs-.005,5.8),a(e.stucco,c-n-.005,c+n+.005,s-.06,s+.005,0,cs);if(a(e.stucco,.003,1.02,o-.005,et+1.005,cs-.005,5.76),t>0){const c=(i,h,p,m,v)=>{const g=z=>[ee(Re,i-z,p-z),ee(Re,h+z,p-z),ee(Re,h+z,m+z),ee(Re,i-.012-z,m+z),ee(Re,i-.012-z,1.622),ee(Re,i-z,1.622)];let[b,x]=v[0],y=g(x);b>0&&e.painted.horizontal(y,b,!1);for(const[z,k]of v.slice(1)){const A=g(k);for(let P=0;P<y.length;P++){const S=(P+1)%y.length,[D,$]=y[P],[N,te]=y[S],[K,Q]=A[S],[de,ve]=A[P];e.painted.quad([N,b,te],[D,b,$],[de,z,ve],[K,z,Q])}b=z,y=A}e.painted.horizontal(y,b)};c(-.309,.035,et-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),c(-.321,.025,et-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const d=i=>{const h=Math.max(0,i)*Math.PI/56,p=Math.max(0,i-6)/10,m=-.308+.033*p,v=.018-.033*p,g=et-.07+.033*p,b=et+.076;return[[m,g],[v,g],[v,b],[m-.019,b],[m-.019,1.648],[m,1.648]].map(([x,y])=>{const[z,k]=ee(Re,x,y*Math.cos(h));return[z,i<0?.91:1.72+y*si*Math.sin(h),k]})};let f=d(-1);const l=(i,h)=>{const[p,m,v,g,b,x]=i;h?(e.painted.quad(p,m,v,x),e.painted.quad(x,v,g,b)):(e.painted.quad(x,v,m,p),e.painted.quad(b,g,v,x))};l(f,!0);for(let i=0;i<=16;i++){const h=d(i);for(let p=0;p<h.length;p++){const m=(p+1)%h.length;e.painted.quad(f[m],f[p],h[p],h[m])}f=h}l(f,!1);continue}a(e.painted,-.32,.035,et-.115,o+.018,0,.74),a(e.painted,-.33,.048,et-.126,o+.028,.74,.776)}}class Co{constructor(o,s,n=!0){$e(this,"mats",[]);$e(this,"cols",[]);this.geo=o,this.mat=s,this.cast=n}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new z1(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)s.setMatrixAt(n,this.mats[n]),s.setColorAt(n,this.cols[n]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function cn(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],n=[],t=[];for(const[c,d]of o)s.push(c,d,-Math.abs(c)*.35),n.push(c/e+.5,d),t.push(0,0,1);const r=[];for(let c=1;c<o.length-1;c++)r.push(0,c,c+1);const a=new bo;return a.setAttribute("position",new I0(s,3)),a.setAttribute("normal",new I0(t,3)),a.setAttribute("uv",new I0(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Zn(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],t=[];for(const[c,d]of s)n.push(c,d,-Math.abs(c)*o-d*d*.12),t.push(c/e+.5,d);const r=[];for(let c=1;c<s.length-1;c++)r.push(0,c,c+1);const a=new bo;return a.setAttribute("position",new I0(n,3)),a.setAttribute("uv",new I0(t,2)),a.setIndex(r),a.computeVertexNormals(),a}function Jn(e=3){const o=[],s=[],n=[];for(let r=0;r<e;r++){const a=r/e*Math.PI*2,c=o.length/3,d=[[0,0,0]];for(let f=0;f<=6;f++){const l=(f/6-.5)*1.6,i=1-Math.abs(l)*.3,h=a+l*.55;d.push([Math.cos(h)*i,Math.sin(h)*i,.25+Math.abs(l)*.1])}for(const f of d)o.push(f[0],f[2],f[1]),s.push(.5+f[0]*.5,.5+f[1]*.5);for(let f=1;f<d.length-1;f++)n.push(c,c+f,c+f+1)}const t=new bo;return t.setAttribute("position",new I0(o,3)),t.setAttribute("uv",new I0(s,2)),t.setIndex(n),t.computeVertexNormals(),t}function P2(e=22,o=.75){const s=[],n=[],t=[],a=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),t.push(a,a+1,a+2,a,a+2,a+3);for(let d=0;d<e;d++){const f=(d/(e-1)-.5)*Math.PI*.892,l=Math.sin(f),i=Math.cos(f),h=o*(.94+.06*Math.cos(8.4*d)-.08*Math.abs(l)),p=s.length/3,m=g=>-g*g*(.14+.04*Math.sin(4*d))*(.6+Math.abs(f)),v=4;for(let g=0;g<=v;g++){const b=g/v,x=b*h,y=[.002,.011,.025,.026,.002][g],z=l*x,k=.55+i*x,A=m(b)+Math.abs(l)*.05*b;s.push(z-i*y,k+l*y,A,z,k,A+y*.52,z+i*y,k-l*y,A-y*.15),n.push(0,b,.5,b,1,b)}for(let g=0;g<v;g++)for(let b=0;b<2;b++){const x=p+g*3+b;t.push(x,x+1,x+4,x,x+4,x+3)}}const c=new bo;return c.setAttribute("position",new I0(s,3)),c.setAttribute("uv",new I0(n,2)),c.setIndex(t),c.computeVertexNormals(),c}function A2(e=2.6,o=34){const s=[],n=[],t=[],r=f=>new L(0,e*(.42*Math.sin(f*Math.PI*.62)-.3*f*f),-f*e),a=f=>r(Math.min(1,f+.01)).sub(r(Math.max(0,f-.01))).normalize();{const l=s.length/3;for(let i=0;i<=14;i++){const h=i/14,p=r(h),m=.035*(1-h*.8);s.push(p.x-m,p.y+.01,p.z,p.x+m,p.y+.01,p.z),n.push(.45,h,.55,h)}for(let i=0;i<14;i++){const h=l+i*2;t.push(h,h+1,h+3,h,h+3,h+2)}}const c=new L(0,1,0);for(let f=0;f<o;f++){const l=.1+f/o*.88,i=r(l),h=a(l);for(const p of[-1,1]){const m=(.7*Math.sin(Math.min(1,l*1.05+.08)*Math.PI)+.14)*(.9+.2*((f*7+(p>0?3:0))%5)/5),v=new L(p*.78,.3-l*.35,0).addScaledVector(h,.5).normalize(),g=s.length/3,b=3;for(let x=0;x<=b;x++){const y=x/b,z=i.clone().addScaledVector(v,m*y).addScaledVector(c,-.22*m*y*y),k=.042*(1-y*.75);s.push(z.x-h.x*k,z.y-h.y*k,z.z-h.z*k,z.x+h.x*k,z.y+h.y*k+.004,z.z+h.z*k),n.push(0,y,1,y)}for(let x=0;x<b;x++){const y=g+x*2;t.push(y,y+1,y+3,y,y+3,y+2)}}}const d=new bo;return d.setAttribute("position",new I0(s,3)),d.setAttribute("uv",new I0(n,2)),d.setIndex(t),d.computeVertexNormals(),d}const Bs=new B0,Ra=new ws,Es=new Ci,Fa=new L,Os=new L;function Ke(e,o,s,n,t,r,a,c,d){Es.set(t,r,a,"YXZ"),Ra.setFromEuler(Es),Fa.set(o,s,n),Os.set(c,c,c),Bs.compose(Fa,Ra,Os),e.add(Bs,d)}function Et(e,o=0){return o===1?new tt(u(e,.04,.075),u(e,.12,.2),u(e,.03,.055)):o===2?new tt(u(e,.09,.15),u(e,.18,.27),u(e,.045,.08)):new tt(u(e,.05,.11),u(e,.15,.27),u(e,.03,.065))}function Bo(e){return new tt(u(e,.55,.78),u(e,.015,.05),u(e,.2,.36))}function E2(e,o,s,n,t=[]){var _1;const r=new jo;r.name="foliage";const a=Te(20261212),c=new Co(cn(),e.leaves),d=new Co(cn(.55),e.leaves),f=new Co(cn(.7),e.leaves),l=new Co(Jn(3),e.bracts),i=new Co(Jn(5),e.bracts,!1),h=new Co(P2(),e.fronds),p=new Co(A2(),e.fronds),m=new Co(Zn(.16),e.fronds),v=new Co(Zn(.05,.2),e.leaves,!1),g=[],b=[],x=new Co(Jn(3),e.bracts,!1),y=new Co(cn(.5),e.bark,!1),z=new Co(Zn(.035,.15),e.leaves,!0),k=Te(4242),A=new Vt,P=[],S=[],D=[],$=[],N=[],te=[],K=Math.max(.3,s),Q=(w,M,j,_,T,W,E,G,q=P)=>{const I=Math.hypot(_-w,T-M,W-j),R=new Po(G,E,I,7,1,!0);R.translate(0,I/2,0);const Z=new L(_-w,T-M,W-j).normalize();R.applyQuaternion(new ws().setFromUnitVectors(new L(0,1,0),Z)),R.translate(w,M,j),q.push(R)},de=(w,M)=>.055*Math.sin(18*w.x+13*w.y+22*w.z+M),ve=(w,M,j,_,T)=>{const W=new Oo(_,_>.3?2:1),E=W.getAttribute("position");for(let G=0;G<E.count;G++){const q=new L().fromBufferAttribute(E,G),I=1+de(q,w);E.setXYZ(G,q.x*I,q.y*I*T,q.z*I)}W.translate(w,M,j),g.push(W)},we=(w,M,j,_,T,W,E=c,G=.09,q,I=a)=>{ve(w,M,j,_*.94,.85);const R=Math.round(T*K);for(let Z=0;Z<R;Z++){const Y=I()*2-1,F=I()*Math.PI*2,V=_*(.79+.14*Math.cbrt(I())),C=Math.sqrt(1-Y*Y)*Math.cos(F),O=Math.sqrt(1-Y*Y)*Math.sin(F),U=w+C*V,J=M+Y*V*.85,oe=j+O*V;if(!(J<.02))if(q&&I()<q.frac)Ke(q.sc,U,J,oe,I()*6,I()*6,I()*6,q.size*u(I,.7,1.3),q.col());else{const ae=Math.atan2(C,O);Ke(E,U,J,oe,Math.acos(Math.max(-1,Math.min(1,Y)))+u(I,-.5,.5),ae+u(I,-.6,.6),u(I,-.6,.6),G*u(I,.75,1.25),Et(I,W))}}};for(const w of t){const M=w.hall?ho([c.mats,c.cols,g]):void 0;we(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,c,.092,w.flower==="red"?{col:()=>new tt(.72,u(a,.01,.05),.03),frac:.14,sc:i,size:.032}:void 0),M==null||M()}const B=Te(2520),he=w=>{const M=w<0,j=Te(M?25202519:26902520),_=(Y,F,V)=>{const[C,O]=ee(Re,8.25+Y,w+F);return new L(C,He+V,O)},T=(Y,F,V)=>(Q(Y.x,Y.y,Y.z,F.x,F.y,F.z,V,V*.58),F),W=[],E=M?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[Y,F,V]of E){const C=_(.31*Y,.34*F,.425),O=T(C,_(.59*Y,.59*F,.52+(V-.72)*.355),u(j,.014,.024)),U=T(O,_(Y,F,V),.011);for(let J=0;J<7;J++){const oe=J*2.4+j(),ae=u(j,-.11,.12),le=O.clone().lerp(U,u(j,.1,.72)),re=_(Y+.096*Math.cos(oe),F+.135*Math.sin(oe),Math.max(.709,V+ae));W.push([le,T(le,re,.0045)])}}const G=new L,q=_(0,0,0);let I=W[0],R=0,Z=0;for(let Y=0;Y<1450*K;Y++){const F=W[Math.floor(B()*W.length)],V=B(),C=B(),O=u(B,-1.22,1.22),U=Y%9,J=U<4;U===0&&(I=F,R=.48+.48*V,Z=Math.atan2(I[1].x-q.x,I[1].z-q.z)+O);const[oe,ae]=J?I:F;G.lerpVectors(oe,ae,J?R+.038*(C-.5):.15+.85*(.83*V+.17*C));const le=J?Z+U*1.72+.32*O:Math.atan2(G.x-q.x,G.z-q.z)+O,re=Wt.smoothstep(G.y-He,M?.89:.84,M?1.32:1.142),ce=J?u(B,1.17,1.97)-.67*re+.092*U:u(B,.58,2.68)-.32*re,fe=Et(B,1).multiplyScalar(u(B,.34,.69)+re*.15);J&&fe.multiplyScalar(.93+.27*re),fe.r*=1.36+.49*re,fe.b*=.91;const pe=(.575-Math.hypot(G.x-q.x,G.z-q.z))/1.094;Ke(c,G.x,G.y,G.z,ce,le,u(B,-1.19,1.19),Math.min(J?u(B,.117,.179):u(B,.155,.193),pe,(G.y-He-.503)/1.094),fe)}};he(-1),he(1);const me=(w,M,j,_,T,W,E,G)=>{const q=He+(_+j)/2,[I,R]=ee(Re,w,M),Z=He+j+.04;Q(I,He+.28,R,I,Z,R,.029,.019);for(const U of[-1,1]){const[J,oe]=ee(Re,w+T*U*.45,M+W*U*.4);Q(I,Z,R,J,q,oe,.017,.007)}const Y=new Oo(1,4),F=Y.getAttribute("position"),V=U=>Math.sign(U)*Math.pow(Math.abs(U),.51);for(let U=0;U<F.count;U++){const J=F.getX(U),oe=F.getY(U),ae=F.getZ(U),re=1+.047*Math.sin(J*7+oe*6+ae*5+w*M),[ce,fe]=ee(Re,w+V(J)*T*re,M+E*oe+V(ae)*W*re*(.94+.1*oe));F.setXYZ(U,ce,q+(V(oe)*re+E*ae*2)*(_-j)/2,fe)}Y.computeVertexNormals(),g.push(Y);const C=new L,O=new L;for(let U=0;U<G*K;U++){const J=Math.floor(B()*F.count/3)*3;C.fromBufferAttribute(F,J).lerp(O.fromBufferAttribute(F,J+1),B()),C.lerp(O.fromBufferAttribute(F,J+2),B()**2);const oe=Math.atan2(C.x-I,C.z-R)+u(B,-.85,.85),ae=Math.PI/2-(C.y-q)*1.8+u(B,-.7,.7),le=Wt.smoothstep((C.y-q)/(_-j),.11,.46),re=Et(B,1).multiplyScalar(u(B,.55,1.22)+(C.y-q)*.45);re.multiply(new tt(.71+1.85*le,.77+1.21*le,.78+.24*le)),Ke(c,C.x,C.y,C.z,ae,oe,B()*6.28,u(B,.055,U%9===0?.19:.12),re)}};me(9.55,-.91,.34,1.22,.72,.31,-.02,1300),me(10.08,.92,.35,1.37,.73,.37,.02,1550),me(11.15,-.93,.35,1.36,.73,.3,.015,1300),me(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Ce=Te(2202),[Ye,qt]=ee(Re,9.66,-.94),Je=He+1.99,[r0,y0]=ee(Re,9.636,-.93);Q(r0,He+.28,y0,Ye,Je,qt,.055,.034);const g0=new yr(1,1,1,9),M0=g0.getAttribute("position");for(let w=0;w<M0.count;w++){const M=Math.floor(w/2)/9;M0.setXYZ(w,M0.getX(w)*.043*(1-M**3),.26*M-1.06*M*M,.45*(1-(1-M)**2))}g0.computeVertexNormals();const _0=new Co(g0,e.fronds),P0=Te(2519);for(let w=0;w<86;w++){const M=w%5===0,j=M?u(P0,-1.65,-1.16):u(P0,-.41,.18),_=w*2.4,T=u(P0,-.42,.42),W=M?u(P0,.39,.69):u(P0,.7,1.14),G=-(Re.cx*Math.sin(_)+Re.cz*Math.cos(_))*(.45*Math.cos(j)-.8*Math.sin(j)),q=(q0.hw-.97)/Math.max(.01,G);Ke(_0,Ye,Je,qt,j,_,T,Math.min(W,q),Et(P0,2).multiplyScalar(u(P0,.32,1.02)))}for(let w=0;w<290;w++)Ce();for(const w of[-1,1]){const[M,j]=ee(Re,w<0?11.15:11.55,w*.94),_=He+2.44;Q(M,He+.25,j,M,_,j,.046,.025);for(let T=0;T<8;T++){const W=T===0,E=u(Ce,10,12.8),G=w*u(Ce,.23,1),q=u(Ce,3.24,3.61),[I,R]=W?ee(Re,w<0?10.48:11.06,w<0?-.17:.09):ee(Re,E,G),Z=W?w<0?3.5:3.38:q;Q(M,_,j,I,Z,R,.021,.006),we(I,Z,R,u(Ce,.24,.43),240,2,c,.12,{col:()=>Bo(Ce),frac:.027,sc:l,size:.054},Ce)}}const j0=Te(2521);for(const w of[-1,1]){const[M,j]=ee(Re,w<0?11.15:11.55,w*.94),[_,T]=ee(Re,w<0?10.35:10.83,w*.17),W=He+2.75;Q(M,He+2.44,j,_,W,T,.018,.009);for(let E=0;E<7;E++){const G=.22+.13*E,q=[M+(_-M)*G,W-.31*(1-G),j+(T-j)*G],I=w<0?10.5:11,[R,Z]=ee(Re,I+u(j0,-.32,.32),w*(.64-.79*G+u(j0,-.14,.14))),Y=u(j0,2.82,3.13);Q(...q,R,Y,Z,.008,.002);for(let F=0;F<56*K;F++){const V=u(j0,.18,1);Ke(c,q[0]+V*(R-q[0]),q[1]+V*(Y-q[1]),q[2]+V*(Z-q[2]),u(j0,.3,2.95),F*2.4,j0()*6.28,u(j0,.068,.145),Et(j0,2).multiplyScalar(u(j0,.7,1.65)))}}}for(const w of[-1,1]){const M=ao.a0+(w<0?1.7:1.1),[j,_]=ee(Re,M,w*(ao.path+.14)),T=He+.49;Q(j,He,_,j,T,_,.032,.019);for(let W=0;W<5;W++){const[E,G]=ee(Re,M+u(Ce,-.35,.35),w*u(Ce,.5,1.02)),q=T+u(Ce,.08,w<0?.86:.49);Q(j,T,_,E,q,G,.014,.005),we(E,q,G,u(Ce,.18,.32),118,2,c,.115,void 0,Ce)}}const v0=Te(3164),{from:po,to:W0}=no.lane,ro=b0(W0,[W0[0]-po[0],W0[1]-po[1]]),Go=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],H0=(w,M,j)=>{const[_,T]=ee(ro,-w,M);Q(_,.359,T,_,j,T,.056,.039);const W=new Ri(.039,7,-Math.PI/2);return P.push(W.rotateX(-Math.PI/2).translate(_,j,T)),new L(_,j,T)},Mt=[];for(const[w,[M,j,_,T]]of Go.entries()){const W=H0(M,j,_+u(v0,-.04,.04)),{x:E,y:G,z:q}=W,I=w===1||w===3;I&&Mt.push(W);for(let R=0;R<19;R++){const Z=.08+.081*R+u(v0,-.12,.12),Y=T*u(v0,.74,1.03)*(I?1-.195*Math.sin(Z)**2:1),F=Et(v0,2).multiplyScalar((I?.535:.445)-R*.011);F.r*=1.28,F.b*=1.21,!(!I&&R>=13)&&Ke(h,E,G,q,-Z,2.4*R+w,.53*Math.sin(3*w+R),Y,F)}}const i0=Te(28002967),w0=(w,M,j,_,T)=>{const W=i0()*Math.PI*2;for(let E=0;E<M;E++){const G=E/(M-1),q=j+_*G+u(i0,-.13,.13),I=W+2.4*E+u(i0,-.24,.24),R=u(i0,-.64,.64),Z=T*u(i0,.78,1),Y=Et(i0,2).multiplyScalar(u(i0,.218,.381));Y.r*=1.17+.43*G,Y.b*=1.22,Ke(h,w.x,w.y,w.z,-q,I,R,Z,Y)}};for(const w of Mt)w0(w,15,1.53,1.12,.471);w0(H0(1.424,1.454,.836),16,.27,1.93,.442),w0(H0(1.476,1.876,.923),16,.15,2.04,.475),w0(H0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*Mn.length*3*32;for(let w=0;w<Z0*5;w++)v0();const c0=new Float32Array(m.geo.getAttribute("position").count);m.geo.setAttribute("aSeed",new o1(c0.fill(Z0),1));const Y0=L1.trees[0],[A0,C0]=Y0.point,co=ho([c.mats,c.cols,g]);we(A0,1.65,C0,.65,820,1,c,.08),co(),N.push({x:A0,z:C0,r:.14});const Kt=(w=!1)=>ho([...[c,d,f,l,i,h,p,m,v,x,y,z].flatMap(M=>[M.mats,M.cols]),...w?[]:[N,te],g,b,P,D,$,A.idx]),H=b0(T0.origin,T0.along),ne=o.beds;let ue,xe=!1,_e=!1,ge=!1;for(let w=0;w<ne.length;w++){const M=ne[w];if(M.width<.3)continue;const[j,_]=gt(to,M.x,M.z),T=j>.7&&j<2.2&&_<0&&_>-1.55,[W,E]=gt(Re,M.x,M.z),G=M.lane==="elena-north"&&Math.abs(W+2.86)<.12&&Math.abs(E)<2.42,[q,I]=gt(H,M.x,M.z),R=M.lane==="cervantes"&&Math.abs(q-.72)<.1&&Math.abs(I+.6)<.1,Z=M.lane==="cervantes"&&Math.abs(q+1.08)<.1&&Math.abs(I+.6)<.1,Y=Math.abs(_+1.643)<.04,F=M.lane==="cervantes"&&Math.abs(j-1.44)<.04&&(Y||Math.abs(_+2.243)<.04),[V,C]=gt(yt,M.x,M.z),O=M.lane==="cervantes"&&V>-7.91&&V<-4.59&&Math.abs(C-1.397)<.01;O&&(xe=!0);const U=M.lane==="cervantes"&&V>-7.31&&V<-3.98&&Math.abs(C+1.403)<.01;U&&(_e=!0);const J=M.lane==="cervantes"&&V>-8.51&&V<-7.85&&Math.abs(C+1.404)<.01;J&&(ge=!0);const oe=O||U||J?ho([g,c.mats,c.cols,f.mats,f.cols,i.mats,i.cols,m.mats,m.cols,z.mats,z.cols]):F?ho([g,c.mats,c.cols,i.mats,i.cols]):R||Z?ho([g,b,c.mats,c.cols,i.mats,i.cols]):G?Kt(!0):M.lane==="cervantes"&&(T||s1(M.x,M.z))?Kt():void 0,le=M.lane==="cervantes"&&Math.abs(I+.6)<.1&&q>-1.8&&q<-1.4?ho([g,b,c.mats,c.cols,i.mats,i.cols]):void 0,re=ne[w-1];re&&re.lane===M.lane&&Math.hypot(re.x-M.x,re.z-M.z)<.9;const ce=Math.floor(M.s/6.5)+(M.nx>0?100:0),fe=Te(ce*7919+M.lane.length*31)(),pe=M.width,Ee=M.lane==="elena-north"&&M.nx<0&&M.s>28&&M.s<30,Ze=c.mats.length,We=i.mats.length,ft=m.mats.length,Qe=Ee?ho([g,c.mats,c.cols,i.mats,i.cols,m.mats,m.cols]):void 0,It=M.lane==="elena-north"&&M.nx<0&&M.s>33.2&&M.s<37.3?ho([g,c.mats,c.cols]):void 0;let At=0,n0=0,Qt=0;{const it=Math.min(.42,pe*.55),pt=[new tt(.85,.8,.72),new tt(.75,.22,.42),new tt(.45,.3,.75),new tt(.9,.55,.08)][Math.floor(Te(ce*31+7)()*4)];pe>.8&&w%3===1&&we(M.x,.45,M.z,Math.min(.5,pe*.4),180,0,c,.08);const ct=M.lane==="elena-north"&&Math.abs(W)<.05&&Math.abs(E+1.92)<.025,[kt,Ct]=ct?ee(Re,-.12,-2.46):[M.x,M.z];we(kt,.18,Ct,it,150,0,c,.07,{col:()=>pt.clone().multiplyScalar(u(a,.8,1.1)),frac:.16,sc:i,size:.026}),M.lane==="cervantes"&&Math.abs(V+3.399)<.01&&Math.abs(C+1.402)<.01&&(ue=g[g.length-1])}{const it=M.lane==="garden"?He:0,pt=-M.nz,ct=M.nx;if(w%2===0&&pe>.35){const Ct=new pn(1,12,6,0,Math.PI*2,0,Math.PI/2);Ct.scale(Math.min(.6,pe*.6),.2+.06*k(),.45),Ct.rotateY(Math.atan2(M.nx,M.nz)),Ct.translate(M.x,it+.08,M.z),b.push(Ct);const Ot=Te(w*977+ce)();if(Ot<.5){const _t=Math.min(.62,pe*.5)*u(k,.85,1.15);we(M.x,it+.14+_t*.75,M.z,_t,560,0,c,.095,k()<.35?{col:()=>new tt(.9,.86,.8),frac:.06,sc:i,size:.02}:void 0,k),Ee&&Math.abs(M.s-29.25)<.1&&(Qt=4*Math.round(560*Math.sqrt(K)))}else if(Ot<.72){At=i.mats.length;const _t=Ot>.56,bt=Math.round(120*K);for(let Ut=0;Ut<bt;Ut++){const Yt=k()*Math.PI*2,s0=Math.sqrt(k())*Math.min(.32,pe*.4),St=M.x+Math.cos(Yt)*s0,Rt=M.z+Math.sin(Yt)*s0,Zt=u(k,.5,.9)*(1-s0*.8),Pt=new tt(u(k,.12,.2),u(k,.2,.28),u(k,.12,.18));Ke(z,St,it+.1,Rt,u(k,-.35,.35)+(s0>.2?.2:0),k()*6.3,u(k,-.3,.3),Zt,Pt),_t&&k()<.45&&Ke(i,St+u(k,-.03,.03),it+.1+Zt*.95,Rt+u(k,-.03,.03),k()*6,k()*6,k()*6,.022,new tt(u(k,.32,.42),u(k,.2,.26),u(k,.62,.78)))}n0=i.mats.length}else{for(let bt=0;bt<16;bt++){const Ut=bt/16*Math.PI*2+k()*.3,Yt=bt<5?u(k,.15,.4):u(k,.6,1.15),s0=new tt(u(k,.17,.22),u(k,.26,.32),u(k,.22,.27));Ke(m,M.x,it+.16,M.z,-Yt,Ut,0,u(k,.75,1),s0)}N.push({x:M.x,z:M.z,r:.3})}}const kt=Math.round(u(k,2,6)*K);for(let Ct=0;Ct<kt;Ct++){const Ot=pe/2+.16+Math.pow(k(),2)*.4,_t=u(k,-.35,.35),bt=M.x-M.nx*Ot+pt*_t,Ut=M.z-M.nz*Ot+ct*_t;k()<.7?Ke(x,bt,it+.004,Ut,-Math.PI/2+u(k,-.2,.2),k()*6.3,0,u(k,.025,.04),Bo(k)):Ke(y,bt,it+.006,Ut,-Math.PI/2+u(k,-.25,.25),k()*6.3,0,u(k,.05,.08),new tt(u(k,.45,.6),u(k,.3,.4),u(k,.12,.18)))}}if(fe<.2){const it=.75+.35*Te(ce*13)(),pt=new ko(.62,it,Math.min(pe,.95)*.9);pt.lookAt(new L(M.nx,0,M.nz)),pt.translate(M.x,it/2,M.z),g.push(pt);const ct=340;for(let kt=0;kt<ct*K;kt++){const Ct=a(),Ot=u(a,-.3,.3),_t=Math.min(pe,.95)*.45,bt=Ct<.35?u(a,-_t,_t):(Ct<.7?-1:1)*(_t-.002),Ut=M.x-M.nz*Ot+M.nx*bt,Yt=M.z+M.nx*Ot+M.nz*bt,s0=Ct<.35?it-.002:u(a,.05,it);Ke(d,Ut,s0,Yt,u(a,-1.5,1.5),a()*6.3,u(a,-1,1),.065*u(a,.8,1.2),Et(a,1))}}else if(fe<.62){if(w%2===0){const it=Math.min(.55,pe*.55),pt=fe<.52;we(M.x,it*.95,M.z,it,160,0,c,.07,pt?{col:()=>new tt(u(a,.3,.4),u(a,.45,.55),u(a,.75,.9)),frac:.22,sc:i,size:.018}:{col:()=>new tt(.75,u(a,.02,.06),.04),frac:.08,sc:i,size:.025})}}else if(fe<.8){if(w%2===0){const it=Math.round(16*K);for(let pt=0;pt<it;pt++){const ct=a()*Math.PI*2,kt=u(a,.3,1.1);Ke(f,M.x+u(a,-.2,.2),u(a,.05,.3),M.z+u(a,-.2,.2),-kt,ct,0,u(a,.22,.38),Et(a,0))}}}else if(fe<.88&&w%6===0&&pe>.6){for(let it=0;it<3;it++){const pt=it/3*Math.PI*2+a(),ct=u(a,.38,.5);we(M.x+Math.cos(pt)*.22,ct*.95+u(a,0,.25),M.z+Math.sin(pt)*.22,ct,200,0,c,.075,{col:()=>new tt(.9,.86,.78),frac:.05,sc:i,size:.02})}N.push({x:M.x,z:M.z,r:.35})}else we(M.x,.18,M.z,.3,90,0,c,.07);if(It){const it=c.mats.length-Ze;It();const pt=24552800+Math.round(M.s*100),ct=Te(pt),kt=Te(pt+1),Ct=(St,Rt,Zt)=>new L(M.x+M.nz*St+M.nx*(Rt-1.45),Zt,M.z-M.nx*St+M.nz*(Rt-1.45)),Ot=(St,Rt,Zt,Pt)=>(Q(St.x,St.y,St.z,Rt.x,Rt.y,Rt.z,Zt,Pt),Rt),_t=Ot(Ct(u(ct,-.13,.13),1.27,.361),Ct(-.01,1.25,u(ct,.43,.483)),.013,.009),bt=[],Ut=M.s>35&&M.s<35.5?.62:.376;for(let St=0;St<6;St++){const Rt=Ut*((St+ct())/3-1),Zt=u(ct,1.072,1.33),Pt=Ot(_t,Ct(.59*Rt,Zt,u(ct,.474,.612)),.008,.005);for(let xt=0;xt<3;xt++){const e0=u(ct,1.071,1.21)+.116*xt,h0=.719+.074*Math.sin(4*(M.s+Rt))+.038*xt-(St%3===0&&!xt?.147:0),N0=Ct(Rt+u(ct,-.106,.106),e0,h0+u(ct,-.08,.074));bt.push([Pt,Ot(Pt,N0,.005,.0018)])}}const Yt=new L,s0=St=>{const[Rt,Zt]=bt[St%bt.length];Yt.lerpVectors(Rt,Zt,u(kt,.13,1));const Pt=Et(kt,Yt.y>.715?2:1).multiplyScalar(u(kt,.24,.48));return Pt.r*=1.43,Pt};for(let St=0;St<it;St++){const Rt=s0(St);Ke(c,Yt.x,Yt.y,Yt.z,u(kt,.48,2.48),St*2.4,u(kt,-.87,.87),u(kt,.093,.159),Rt)}for(let St=We;St<i.mats.length;St++)St>=At&&St<n0||(i.cols[St]=s0(St-We),i.mats[St].setPosition(Yt))}if(Qe){const it=c.mats.length-Ze,pt=i.mats.length-We,ct=m.mats.length-ft;Qe();const kt=2461+Math.round(M.s*100),Ct=Te(kt),Ot=Te(kt+3172),_t=(Pt,xt,e0)=>new L(M.x+M.nz*Pt+M.nx*(xt-1.45),e0,M.z-M.nx*Pt+M.nz*(xt-1.45)),bt=(Pt,xt,e0,h0)=>(Q(Pt.x,Pt.y,Pt.z,xt.x,xt.y,xt.z,e0,h0),xt),Ut=Qt?.614:M.s>29?.53:M.s<28.4?.668:.441,Yt=_t(0,1.275,0),s0=bt(Yt,_t(.018,1.275,Ut*.46),.023,.015),St=[],Rt=Qt?8:4;for(let Pt=0;Pt<Rt;Pt++){const xt=Pt*2.4+.5,e0=Qt&&Pt===1,h0=Qt?-.196:M.s<28.4?-.137:0,N0=bt(s0,_t(e0?-.455:h0+.202*Math.cos(xt),1.234+.095*Math.sin(xt),e0?.355:Ut*u(Ct,.69,.89)),.011,.006);for(let X0=0;X0<(Qt?5:4);X0++){const eo=xt+u(Ct,-1.08,1.08),uo=e0?u(Ct,.261,.408):X0===0?u(Ct,.26,.345):Ut*u(Ct,.79,1.04),Mo=e0?-.56-X0*.114:h0+u(Ct,.284,.429)*Math.cos(eo),za=1.221+u(Ct,.111,.151)*Math.sin(eo),Za=e0&&X0>=3?1.319:za,ps=Qt&&!e0&&!X0?_t(-.425+.069*Pt,1.061+.019*Math.sin(eo),uo-.092):_t(Mo,Za,uo);St.push([N0,bt(N0,ps,.004,.0015)])}}const Zt=new L;for(const[Pt,xt]of[[c,it],[d,Qt],[i,pt]])for(let e0=0;e0<xt;e0++){const[h0,N0]=St[e0%St.length],X0=Pt===i;Zt.lerpVectors(h0,N0,u(Ot,X0?.85:.14,1));const uo=(Zt.y>Ut*.82&&Ot()<.13?new tt(.249,.259,.069):new tt(.072,.096,.039)).multiplyScalar(u(Ot,.57,1.55)),Mo=X0?.021:Qt?u(Ot,.066,.11):u(Ot,.082,.136);Ke(Pt,Zt.x,Zt.y,Zt.z,u(Ot,.34,2.22),e0*2.4,u(Ot,-.93,.93),Mo,uo)}for(let Pt=0;Pt<ct;Pt++){const xt=new tt(.115,.154,.044).multiplyScalar(u(Ot,.78,1.43));Ke(m,Yt.x,.198,Yt.z,-u(Ot,.27,.94),Pt*2.4,0,u(Ot,.165,.238),xt)}}if(le){le();const it=Te(25392463),pt=Te(24632539),ct=(s0,St,Rt)=>{const[Zt,Pt]=ee(H,s0,St);return new L(Zt,Rt,Pt)},kt=new ko(2,2,2,12,9,6).toNonIndexed(),Ct=kt.getAttribute("position"),Ot=new L,_t=new L;for(let s0=0;s0<Ct.count;s0++){Ot.fromBufferAttribute(Ct,s0),_t.copy(Ot).clampScalar(-.73,.73),Ot.sub(_t).setLength(.27).add(_t);const{x:St,y:Rt,z:Zt}=Ot,xt=.356+(1.125-.071*St+.029*Math.sin(6*St+2*Zt)+.015*Math.sin(13*St-4*Zt)-.356)*(.5+.5*Rt),e0=Wt.smoothstep(xt,.51,.67),h0=-.872+.153*Zt+e0*(.061*Zt-.055+.013*Math.sin(8*St+5*Rt)),N0=ct(-2.074+.49*St+.008*Math.sin(5*Rt+3*Zt),h0,xt);Ct.setXYZ(s0,N0.x,N0.y,N0.z)}kt.computeVertexNormals(),g.push(kt);const bt=new Wo,Ut=new L,Yt=new L;for(let s0=0;s0<Ct.count;s0+=3){bt.setFromAttributeAndIndices(Ct,s0,s0+1,s0+2).getNormal(Ut);const Rt=-(Ut.x*H.cx+Ut.z*H.cz)<-.65?530:2450,Zt=Math.floor(bt.getArea()*Rt*Math.sqrt(K)+it());for(let Pt=0;Pt<Zt;Pt++){if(Yt.lerpVectors(bt.a,bt.b,it()).lerp(bt.c,1-Math.sqrt(it())),Yt.y<.54)continue;const xt=Et(it,1).multiplyScalar(u(it,.78,1.52)+.43*Ut.y);xt.r*=1.45,xt.b*=.78;const e0=u(it,.038,.067)*Wt.smoothstep(Yt.y,.53,.613);Ke(d,Yt.x,Yt.y,Yt.z,u(it,.25,2.7),it()*6.28,it()*6.28,e0,xt)}}for(const s0 of[-1.76,-1.974,-2.21,-2.406]){const St=ct(s0,-.473,.369),Rt=ct(s0-.03,-.527,.908);Q(St.x,St.y,St.z,Rt.x,Rt.y,Rt.z,.014,.008);for(let Zt=0;Zt<5;Zt++){const Pt=ct(s0+u(pt,-.114,.106),u(pt,-.639,-.412),u(pt,1.102,1.316));Q(Rt.x,Rt.y,Rt.z,Pt.x,Pt.y,Pt.z,.006,.002);for(let xt=0;xt<40*K;xt++)Yt.lerpVectors(Rt,Pt,Math.sqrt(pt())),Ke(c,Yt.x,Yt.y,Yt.z,u(pt,.18,2.4),xt*2.4,pt()*6.28,u(pt,.045,.083),Et(pt,2).multiplyScalar(u(pt,.73,1.37)));if(Zt%2===0)for(let xt=0;xt<5;xt++)Yt.lerpVectors(Rt,Pt,u(pt,.91,1)),Ke(i,Yt.x,Yt.y,Yt.z,pt()*3,xt*2.4,pt()*6.28,u(pt,.016,.026),new tt(.39,.51,.92))}}}if(oe==null||oe(),F){const it=Te(Y?22652539:25392265),pt=new Oo(1,3),ct=pt.getAttribute("position"),kt=St=>Math.sign(St)*Math.pow(Math.abs(St),.69);for(let St=0;St<ct.count;St++){const Rt=kt(ct.getX(St)),Zt=kt(ct.getY(St)),Pt=kt(ct.getZ(St)),xt=.013*Math.sin(10*Pt+4*Rt)+.009*Math.cos(9*Rt-3*Pt),e0=(Y?.248-.094*Pt:.435-.047*Pt)+xt,h0=Y?-.122+Pt*.198:Pt*.368,N0=Y?-.012:.096,[X0,eo]=ee(to,j+Rt*((Y?.327:.389)+xt),_+h0);ct.setXYZ(St,X0,N0+(.5+.5*Zt)*(e0-N0),eo)}pt.computeVertexNormals(),g.push(pt);const Ct=new Wo,Ot=new L,_t=new L,bt=new L,Ut=new L,Yt=new L,s0=new B0;for(let St=0;St<ct.count;St+=3){Ct.setFromAttributeAndIndices(ct,St,St+1,St+2).getNormal(Ot);const Rt=-Ot.x*to.ax-Ot.z*to.az,Zt=Math.floor(2350*Math.sqrt(K)*Ct.getArea()*Math.max(.12,Rt,.88*Ot.y)+it());for(let Pt=0;Pt<Zt;Pt++){if(_t.lerpVectors(Ct.a,Ct.b,it()).lerp(Ct.c,1-Math.sqrt(it())),_t.y<(Y?.124:.185))continue;bt.set(0,1,0),Math.abs(Ot.y)>.94&&bt.set(1,0,0),bt.cross(Ot).normalize().applyAxisAngle(Ot,it()*6.28).addScaledVector(Ot,u(it,.31,1.03)).normalize(),Ut.crossVectors(bt,Ot).normalize().applyAxisAngle(bt,u(it,-.68,.68)),s0.makeBasis(Ut,bt,Yt.crossVectors(Ut,bt));const xt=Et(it,2).multiplyScalar(u(it,1.05,1.93)+.55*Math.max(0,Ot.y));xt.r*=1.38,xt.b*=.71;const[,e0]=gt(to,_t.x,_t.z),h0=Math.min(u(it,.048,.076),.82*(-1.53-e0));d.add(s0.scale(Yt.set(1.18*h0,h0,h0)).setPosition(_t),xt)}}}}if(xe){const w=Te(24632539),M=new ko(2,2,2,22,8,6).toNonIndexed(),j=M.getAttribute("position"),_=new L,T=new L;for(let I=0;I<j.count;I++){_.fromBufferAttribute(j,I),T.copy(_).clampScalar(-.73,.73),_.sub(T).setLength(.27).add(T);const{x:R,y:Z,z:Y}=_,F=Wt.smoothstep(-R,.53,1),V=F*(1.075-.148*Z*Z-.079*Y*Y),O=.36+(1.22-.032*R+.047*Math.sin(6*R+1.8*Y)+.026*Math.sin(14*R-3*Y)-F*(.188+.039*Math.sin(14*R+2*Y))-.36)*(.5+.5*Z),U=Wt.smoothstep(O,.515,.695),J=1.172+.202*Y+U*(.043*Y-.036+.018*Math.sin(9*R+4*Z)),[oe,ae]=ee(yt,-5.55+1.285*R-V,J);j.setXYZ(I,oe,O,ae)}M.computeVertexNormals(),g.push(M);const W=new Wo,E=new L;for(let I=0;I<j.count;I+=3){W.setFromAttributeAndIndices(j,I,I+1,I+2).getNormal(E);const Z=-E.x*yt.cx-E.z*yt.cz<-.6?320:1900,Y=Math.floor(Z*W.getArea()*Math.sqrt(K)+w());for(let F=0;F<Y;F++){if(_.lerpVectors(W.a,W.b,w()).lerp(W.c,1-Math.sqrt(w())),_.y<.528)continue;const V=Et(w,2).multiplyScalar(u(w,.63,1.31)+.26*E.y);V.b*=.76;const C=u(w,.042,.074)*Wt.smoothstep(_.y,.52,.61);Ke(d,_.x,_.y,_.z,u(w,.24,2.58),w()*6.28,w()*6.28,C,V)}}const G=Te(28002463),q=Te(24552463);for(const I of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[R,Z]=ee(yt,I,1.56),[Y,F]=ee(yt,I+.026,1.48),V=.18*Wt.smoothstep(-I,6.6,7.76),C=1.018-V;Q(R,.364,Z,Y,C,F,.016,.009);for(let O=0;O<5;O++){const[U,J]=ee(yt,I+u(G,-.145,.114),u(G,1.34,1.56)),oe=u(G,1.23,1.446)-V;Q(Y,C,F,U,oe,J,.006,.002);for(let ae=0;ae<Math.round(31*K);ae++){const le=Math.sqrt(q());Ke(c,Y+le*(U-Y),C+le*(oe-C),F+le*(J-F),u(q,.2,2.41),ae*2.4,q()*6,u(q,.041,.079),Et(q,2))}if(O===1||O===4)for(let ae=0;ae<4;ae++){const le=I*11+O+ae*2.0944+u(G,-.22,.22),re=ae===3?.006:.03,ce=u(G,.022,.038)+(ae===3?.025:0),fe=re*Math.cos(le),pe=re*Math.sin(le)-.014,Ee=fe*yt.ax+pe*yt.cx,Ze=fe*yt.az+pe*yt.cz;Q(U,oe,J,U+Ee,oe+ce,J+Ze,.0016,.001),Ke(i,U+Ee,oe+ce,J+Ze,Math.atan2(Math.hypot(Ee,Ze),ce),Math.atan2(Ee,Ze),0,u(G,.014,.019),new tt(.37,.49,.85))}}}}const Pe=w=>{const M=Te(w?22652455:25392464),j=new ko(2,2,2,w?14:30,7,6).toNonIndexed(),_=j.getAttribute("position"),T=new L,W=new L,E=C=>w?.387+.475*Math.exp(-(((C+8.49)/.337)**2))+.29*Math.exp(-(((C+7.86)/.265)**2)):.438+.43*Math.exp(-(((C+6.07)/.684)**2))+.391*Math.exp(-(((C+4.61)/.505)**2))+.078*Math.sin(5*C-1.58);for(let C=0;C<_.count;C++){T.fromBufferAttribute(_,C),W.copy(T).clampScalar(-.62,.62),T.sub(W).setLength(.38).add(W);const{x:O,y:U,z:J}=T,oe=w?-8.185+.785*O:-5.635+1.96*O,ae=E(oe)+.041*Math.sin(8*oe+3*J)+.019*Math.cos(13*oe-7*J),le=-.013+(.5+.5*U)*(ae+.013),re=-1.363+.294*J+.048*Math.sin(4*oe+U)+.023*Math.sin(10*oe+4*U)-.04*U*U,[ce,fe]=ee(yt,oe,re);_.setXYZ(C,ce,le,fe)}j.computeVertexNormals(),g.push(j);const G=new Wo,q=new L,I=new L,R=new L,Z=new L,Y=new B0;for(let C=0;C<_.count;C+=3){G.setFromAttributeAndIndices(_,C,C+1,C+2).getNormal(q);const O=q.x*yt.cx+q.z*yt.cz,U=w?Math.abs(q.x*yt.ax+q.z*yt.az):0,J=1730*Math.max(.125,O,.86*q.y,.84*U),oe=Math.floor(G.getArea()*J*Math.sqrt(K)+M());for(let ae=0;ae<oe;ae++){if(T.lerpVectors(G.a,G.b,M()).lerp(G.c,1-Math.sqrt(M())),T.y<.128)continue;I.set(0,1,0),Math.abs(q.y)>.94&&I.set(1,0,0),I.cross(q).normalize().applyAxisAngle(q,M()*6.28).addScaledVector(q,u(M,.29,1.19)).normalize(),R.crossVectors(I,q).normalize().applyAxisAngle(I,u(M,-.68,.68)),Y.makeBasis(R,I,Z.crossVectors(R,I));const le=u(M,.056,.092),re=Et(M,2).multiplyScalar(u(M,.85,1.57)+.43*q.y);re.b*=.81,d.add(Y.scale(Z.set(1.18*le,le,le)).setPosition(T),re)}}if(w)return;const F=Te(24642265),V=Te(22652464);for(const C of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[O,U]=ee(yt,C,-1.402),[J,oe]=ee(yt,C+.023,-1.264),ae=.67*E(C);Q(O,-.012,U,J,ae,oe,.014,.008);for(let le=0;le<5;le++){const re=C+u(F,-.17,.16),[ce,fe]=ee(yt,re,u(F,-1.325,-1.018)),pe=E(re)+u(F,.02,.168);Q(J,ae,oe,ce,pe,fe,.006,.002);for(let Ee=0;Ee<Math.round(24*K);Ee++){const Ze=Math.sqrt(V());Ke(c,J+Ze*(ce-J),ae+Ze*(pe-ae),oe+Ze*(fe-oe),u(V,.18,2.24),Ee*2.4,V()*6,u(V,.046,.085),Et(V,2).multiplyScalar(u(V,.91,1.57)))}if(le===1||le===4)for(let Ee=0;Ee<5;Ee++)Ke(i,ce,pe,fe,F()*6,Ee*2.4,F()*6,u(F,.014,.025),new tt(.75,u(F,.059,.153),.034))}}};_e&&Pe(!1),ge&&Pe(!0);const Fe=(w,M=S)=>{const j=new Ws(w.map(([R,Z,Y])=>{const[F,V]=ee(Re,R,Z);return new L(F,Y,V)})),_=j.getLength(),T=w.length*3,W=10,E=new xa(j,T,1,W),G=E.getAttribute("position"),q=E.getAttribute("normal"),I=new L;for(let R=0;R<=T;R++){const Z=R/T;j.getPointAt(Z,I);const Y=j.getUtoTmapping(Z,Z*_)*(w.length-1),F=Math.min(w.length-2,Math.floor(Y)),V=Wt.lerp(w[F][3],w[F+1][3],Y-F);for(let C=0;C<=W;C++){const O=R*(W+1)+C,U=V*(1+.075*Math.sin(6*Math.PI*C/W+3*Z));G.setXYZ(O,I.x+U*q.getX(O),I.y+U*q.getY(O),I.z+U*q.getZ(O))}}return M.push(E),j},X=[],ie=w=>Fe(w.map(([M,j,_,T])=>{const[W,E]=gt(Re,A0+M,C0+j);return[W,E,_,T]}),X);ie([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const be=[],Oe=(w,M,j,_)=>{const T=new Oo(1,1),W=T.getAttribute("position");for(let E=0;E<W.count;E++){const G=W.getX(E),q=W.getZ(E),I=W.getY(E),R=_*(1+.08*Math.sin(5*G+3*q+12*w)+.06*Math.cos(6*q-4*I));W.setXYZ(E,A0+w+G*R,j+I*R*1.25,C0+M+q*R)}be.push(T),g.push(T)};Oe(.013,.014,1.605,.168);const lt=Te(23422540);for(let w=0;w<7;w++){const M=w*2.4,j=Math.sin(M),_=Math.cos(M);w<3&&ie([[0,.006,.228,.028],[j*.075,_*.075,.119,.026],[j*.125,_*.125,.067,.009]]);const T=u(lt,1.17,1.39),W=.321+.029*Math.sin(2*M+.51)-.1*Math.max(0,j*yt.cx+_*yt.cz-.55),E=j*W+.042,G=_*W+.064;ie([[.014,.01,.94+w*.015,.033],[j*.16,_*.16,1.033+w*.016,.021],[E,G,T,.008]]),Oe(E,G,T+.086,.143+.012*Math.cos(3*M))}const je=1.432,st=new Oo(1,5).getAttribute("position");for(let w=0;w<st.count;w++){const M=st.getX(w),j=st.getY(w),_=st.getZ(w),T=.493+.027*Math.sin(10*M+4*_)+.022*Math.cos(13*_-7*j)-.063*j,W=Math.max(.459*j,-.28+.067*j);st.setXYZ(w,A0+.061+M*T,je+W,C0+.088+_*T)}const Ge=new Wo,De=new L,Xe=new L,Tt=Math.min(1,Math.sqrt(.5/K)),Dt=new L,se=new L;for(let w=0;w<Math.round(650*K);w++){const M=3*Math.floor(lt()*st.count/3);Dt.fromBufferAttribute(st,M).lerp(se.fromBufferAttribute(st,M+1),lt()),Dt.lerp(se.fromBufferAttribute(st,M+2),1-Math.sqrt(lt()));const j=Math.atan2(Dt.x-A0,Dt.z-C0),_=Math.acos(Wt.clamp((Dt.y-je)/.48,-1,1)),T=Dt.clone().add(new L(Dt.x-A0,Dt.y-je,Dt.z-C0).normalize().multiplyScalar(u(lt,.044,.103))),W=.6*Math.max(0,(T.x-A0)*yt.cx+(T.z-C0)*yt.cz-.21);T.x-=W*yt.cx,T.z-=W*yt.cz;let E=1/0;for(const I of be){const R=I.getAttribute("position");for(let Z=0;Z<R.count;Z+=3){Ge.setFromAttributeAndIndices(R,Z,Z+1,Z+2).closestPointToPoint(T,De);const Y=De.distanceToSquared(T);Y<E&&(E=Y,Xe.copy(De))}}T.sub(Xe).clampLength(0,.196).add(Xe),Q(Xe.x,Xe.y,Xe.z,T.x,T.y,T.z,.0035,.0016,X);const G=lt()<.16,q=u(lt,.68,1.25);for(let I=0;I<4;I++){se.lerpVectors(Xe,T,.37+.21*I);const R=Et(lt,2).multiplyScalar(q*(.56+I*.105));R.r*=1.46,R.b*=1.64,G&&I>=2?R.setRGB(.225,.063,.037).multiplyScalar(q):I===3&&lt()<.21&&R.multiplyScalar(1.64),Ke(c,se.x,se.y,se.z,_*.46+u(lt,-.36,.35),j+(I%2?1:-1)*u(lt,.45,1.37),u(lt,-.8,.8),u(lt,.068,.106)*Tt,R)}}const Se=Te(2538),ze=Te(2456),ye=Te(24581),Ie=Te(24582),Ne=(w,M,j)=>{const _=w+u(ye,-.026,.026),T=M?-2.522+u(ze,-.01,.01):(Math.abs(_)<.62?-3.207:-3.155)+u(ye,-.009,.011),[W,E]=ee(Re,T+.009*_,_),G=M?u(Se,.158,.177):u(Se,.135,.235),q=M?G*j:.053+.086*j;Q(W,0,E,W,q,E,.012,.006,S);const I=M?d:c,R=I.mats.length,Z=M?.58:.4,Y=M?.89:.84;we(W,G,E,M?u(ze,.146,.162):.17,M?91:48,1,I,.048,void 0,Se);const F=Math.atan2(Re.az,Re.ax);g[g.length-1].translate(-W,-G,-E).rotateY(F).scale(Z,M?j*.87:.34,Y).rotateY(-F).translate(W,q,E);const V=[];for(const O of[-1,1]){const U=new L(W,q*u(ye,.54,.81),E),J=Math.min(u(ye,.131,.178),2.48-O*_),oe=(re,ce,fe)=>new L(W+re*Re.ax+O*ce*Re.cx,fe,E+re*Re.az+O*ce*Re.cz),ae=oe(M?.058+O*.015:O*.023,J*.53,q*u(ye,1.02,1.35)),le=oe(M?.046:O*.017,J,q*u(ye,1.14,1.52));for(const re of[new W1(U,ae),new W1(ae,le)]){const{start:ce,end:fe}=re;Q(ce.x,ce.y,ce.z,fe.x,fe.y,fe.z,ce===U?.005:.003,ce===U?.003:.0013,S),V.push(re)}}const C=new L;for(let O=R;O<I.mats.length;O++){const U=I.mats[O],J=O-R;J%9===8?C.set(W,q*u(Ie,.76,1),E):V[J%4].at(u(Ie,.08,1),C),U.setPosition(C);const oe=Math.min(M?1.03:1.2,C.y/.066);U.scale(C.setScalar(oe));const ae=Wt.smoothstep(U.elements[13],q*.65,q*1.28);I.cols[O].multiplyScalar(.57+.82*ae),I.cols[O].r*=1.21+.55*ae}};for(let w=0;w<22;w++){const M=2.39-w*.226+u(ze,-.016,.016),j=Wt.smoothstep(Math.abs(M),.54,1.64);Ne(M,!0,u(ze,.15,.34)+.42*j),Ne(M,!1,u(ze,.28,.62))}const Ve=Te(22032),Ue=Te(25381),Le=new L;for(const[w,M,j]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[_,T]=ee(Re,u(Ve,-2.955,-2.84),.36+(M-.36)*.36),[W,E]=ee(Re,w,M);Q(_,0,T,W,j,E,.014,.003,S);for(let G=0;G<6;G++){const q=.38+G*.101,I=new L(_+(W-_)*q,j*q,T+(E-T)*q),R=u(Ve,-.115,.095),Z=(G%2?-1:1)*u(Ve,.085,.19),Y=I.clone().add(new L(R*Re.ax+Z*Re.cx,u(Ve,.075,.185),R*Re.az+Z*Re.cz));Q(I.x,I.y,I.z,Y.x,Y.y,Y.z,.004,.0015,S);for(let F=0;F<Math.round(52*K);F++){Le.lerpVectors(I,Y,u(Ue,.17,1));const V=Et(Ue,2).multiplyScalar(u(Ue,.53,1.14));V.b*=1.29,Ke(c,Le.x,Le.y,Le.z,u(Ue,.35,2.18),F*2.4+G,u(Ue,-.65,.65),u(Ue,.046,.093),V)}}}{((_,T,W,E,G)=>{for(let q=0;q<G*K;q++){const I=k()*T,Z=(k()<.5?-1:1)*(W-.03-Math.pow(k(),3)*.4),Y=_.ox+_.ax*I+_.cx*Z,F=_.oz+_.az*I+_.cz*Z;k()<.62?Ke(x,Y,E+.006,F,-Math.PI/2+u(k,-.45,.45),k()*6.3,u(k,-.3,.3),u(k,.04,.065),Bo(k).multiplyScalar(u(k,.85,1.25))):Ke(y,Y,E+.012,F,-Math.PI/2+u(k,-.6,.6),k()*6.3,u(k,-.6,.6),u(k,.07,.11),new tt(u(k,.42,.58),u(k,.28,.38),u(k,.1,.16)))}})(K0,go,k0,l0,64);const M=Te(60613);((_,T,W,E,G,q)=>{for(let I=0;I<q;I++){const R=u(M,T,W),Y=(I%2===0?-1:1)*(E-u(M,.28,.8)),F=Math.round(u(M,7,15));for(let V=0;V<F;V++){const C=Math.pow(M(),.7)*u(M,.16,.32),O=M()*Math.PI*2,U=R+Math.cos(O)*C*1.6,J=Math.max(-E+.22,Math.min(E-.22,Y+Math.sin(O)*C)),oe=_.ox+_.ax*U+_.cx*J,ae=_.oz+_.az*U+_.cz*J;if(M()<.72)Ke(x,oe,G+.006+V*4e-4,ae,-Math.PI/2+u(M,-.3,.3),M()*6.3,u(M,-.25,.25),u(M,.075,.11),Bo(M).multiplyScalar(u(M,1,1.3)));else{const re=M()<.5?new tt(u(M,.5,.62),u(M,.33,.42),u(M,.1,.15)):new tt(u(M,.32,.42),u(M,.2,.26),u(M,.08,.12));Ke(y,oe,G+.02,ae,-Math.PI/2+u(M,-.7,.7),M()*6.3,u(M,-.9,.9),u(M,.11,.16),re)}}}})(K0,1,go-.3,k0,l0,3)}const ke=[],ht=()=>{if(!ke.length)return;const w=Te(31702974),M=new L,j=Math.atan2(-Xt.ax,-Xt.az);for(let _=0;_<Math.round(1888*K);_++){const[T,W]=ke[_%ke.length];M.lerpVectors(T,W,u(w,.06,1));const[E,G]=gt(Xt,M.x,M.z),q=Math.min(.79+E,-.18-E,-G-.97),I=Math.min(u(w,.145,.218),.83*q),R=(w()<.17?new tt(.103,.154,.052):new tt(.05,.079,.039)).multiplyScalar(u(w,.62,1.44)),Z=j+u(w,-1.3,1.3);Es.set(u(w,.92,2.97),Z,u(w,-1.06,1.06),"YXZ"),Os.set(I*u(w,1.46,1.87),I,I),c.add(Bs.compose(M,Ra.setFromEuler(Es),Os),R)}},ot=(w,M,j)=>{const _=w<0,T=Te(_?2363:2974),W=Te(_?29742363:23632974),E=(R,Z,Y)=>{const[F,V]=ee(Xt,R,w*Z);return new L(F,Y,V)},G=[],q=(R,Z,Y,F=0)=>{Q(R.x,R.y,R.z,Z.x,Z.y,Z.z,Y,Y*.72);for(let V=0;V<F;V++){const C=R.clone().lerp(Z,(V+u(T,.27,.99))/F),[O,U]=gt(Xt,C.x,C.z),J=O>.301,oe=U*w<1.048,ae=U*w+u(T,oe?-.185:-.121,.132),le=!_&&C.y<2.64&&!oe?Math.max(1.159,ae):ae,re=O+u(T,-.087,.104),ce=J?C.y-u(T,.05,.151):oe?Math.max(no.gateway.top+.155-.145*(le/.98)**2,C.y+u(T,.036,.104)+.065*Math.sin(8*U)**4):C.y+u(T,-.108,.143),fe=E(J?u(T,.32,.383):!_&&le>1.19?Math.min(re,-.03):re,le,ce);Q(C.x,C.y,C.z,fe.x,fe.y,fe.z,.0034,.0014),G.push([C,fe,T()<.4&&fe.y>2.25])}return Z};if(_){const R=q(E(-.198,1.74,0),E(-.202,1.81,.52),.043),Z=q(R,E(-.216,1.762,.937),.031),Y=q(Z,E(-.213,1.32,1.32),.021),F=q(Y,E(-.223,1.22,1.87),.013),V=q(F,E(-.152,1.31,2.285),.011),C=q(Z,E(-.224,1.914,1.56),.022),O=q(C,E(-.205,1.745,2.285),.013),U=Te(31702363),J=(re,ce,fe)=>{const pe=q(re,E(u(U,-.509,-.431),ce,fe),.011);for(let Ee=0;Ee<8;Ee++){const Ze=Ee*2.4+U(),We=E(u(U,-.611,-.376),Math.max(1.089,ce+u(U,.184,.342)*Math.cos(Ze)),fe+u(U,.174,.331)*Math.sin(Ze)),ft=re.clone().lerp(pe,u(U,.71,1));ke.push([ft,q(ft,We,.005)])}};J(Y,1.41,1.597),J(F,1.306,1.911),J(V,1.772,2.134),J(O,2.254,2.112),J(C,1.858,1.711),J(C,2.276,1.473),J(C,2.649,1.884),J(Z,2.115,1.034),q(O,E(.05,1.376,2.37),.009,8),q(O,E(.13,2.153,2.28),.008,7);const oe=q(V,E(.064,1.128,2.62),.01,6),ae=q(oe,E(.241,1.462,2.435),.008,6);q(ae,E(.277,1.124,2.205),.006,7),q(oe,E(-.021,1.345,2.712),.007,5);let le=oe;for(const re of[.932,.745,.556,.367,.178,-.011,-.2]){const ce=no.gateway.top+.08-.145*(re/.98)**2;le=q(le,E(.187+.012*Math.sin(re*6),re,ce+.009),.009,3),re===.745&&q(le,E(.383,.619,2.629),.004,3)}}else{const R=q(E(-.191,1.43,0),E(-.192,1.356,.72),.023),Z=q(R,E(-.193,1.536,1.53),.018),Y=q(Z,E(-.22,1.295,2.231),.013),F=q(Y,E(.005,1.16,2.555),.011,8);q(F,E(.091,1.167,2.353),.008,5),q(F,E(.015,1.576,2.68),.009,6);const V=q(F,E(.176,.924,2.516),.007,2),C=q(V,E(.197,.705,2.567),.006,3);q(C,E(.337,.34,2.65),.005,2),q(Y,E(-.122,1.77,2.448),.008,6),q(Y,E(.025,1.181,2.289),.007,6)}const I=new L;for(let R=0;R<M;R++){const[Z,Y]=G[R%G.length];I.lerpVectors(Z,Y,u(W,.195,1));const F=Et(W,R%5?1:2).multiplyScalar(u(W,.62,1.28)),[V,C]=gt(Xt,I.x,I.z),O=Math.abs(C)<1.106&&V<.329,U=O?u(W,.66,1.257):u(W,.45,2.67);Ke(c,I.x,I.y,I.z,U,R*2.4,u(W,-.39,.39),u(W,.059,O?.105:.128),F)}for(let R=0;R<j;R++){const[Z,Y,F]=G[R%G.length],V=F&&W()<(_?.67:.48);I.lerpVectors(Z,Y,u(W,V?.78:.68,1));const C=V?new tt(u(W,.26,.55),u(W,.012,.04),u(W,.17,.38)):Et(W,1).multiplyScalar(u(W,.44,1));Ke(l,I.x,I.y,I.z,W()*6,W()*6,W()*6,u(W,.021,V?.043:.05),C)}},zt=[];for(const w of o.climbers){const M=w.q[0]-w.p[0],j=w.q[1]-w.p[1],_=Math.hypot(M,j);if(_<1)continue;const T=M/_,W=j/_,[E,G]=ts(...w.p),q=E>29&&E<29.6&&G<-1.7&&G>-2.1,I=w.p[0]===-184.28&&w.p[1]===9.32&&w.q[0]===-187.71&&w.q[1]===11.38;if(w.shadeHost){const pe=ls.climbers.find(pt=>pt.id==="np-bougainvillea-3"),[Ee,Ze]=pe.at,We=(pt,ct,kt)=>new L(Ee+T*pt+w.n[0]*kt,ct,Ze+W*pt+w.n[1]*kt),ft=(pt,ct,kt)=>Q(pt.x,pt.y,pt.z,ct.x,ct.y,ct.z,kt,.8*kt),Qe=Te(42205),It=Te(42204);let At=We(0,Ba-.05,.08);const n0=We(-.04,1.04,.41);ft(At,n0,.039),At=n0;const Qt=pe.from,it=19;for(let pt=0;pt<=it;pt++){const ct=pt/it,kt=Qt+ct*(pe.height-Qt-.19),Ct=We(.102*Math.sin(9*ct),kt,.425+.028*Math.sin(19*ct));ft(At,Ct,.037-.027*ct),At=Ct;for(const Ot of[-1,1]){const _t=Wt.smoothstep(kt,3.69,4.15),bt=Ot<0?.52:.58,Ut=Wt.lerp(bt,pe.spread*.5-.11,_t),Yt=u(Qe,-.12,.18),s0=We(Ot*u(Qe,.04,Ut*.57),kt+Yt,.49);ft(Ct,s0,.012);const St=kt>3.7?.63:.23;for(let Rt=0;Rt<7;Rt++){const Zt=Math.min(.14+_t*.15,pe.height-kt-.03),Pt=We(Ot*u(Qe,.02,Ut),kt+u(Qe,-.21,Zt),u(Qe,.49,.8));ft(s0,Pt,.005);const xt=Qe()<St;for(let e0=0;e0<Math.ceil(14*K);e0++){const h0=e0%4===0?Ct.clone().lerp(s0,It()):s0.clone().lerp(Pt,It());Ke(c,h0.x,h0.y,h0.z,It()*6,e0*2.4,It()*6,u(It,.082,.152),Et(It,1)),xt&&e0%2===0&&(h0.lerp(Pt,u(It,.72,.97)),Ke(l,h0.x,h0.y,h0.z,It()*6,e0*2.4,It()*6,u(It,.041,.069),Bo(It)))}}}}}const R=w.shadeHost||I||E>8&&E<26.1&&Math.abs(G)<2.3||q?Kt():void 0,[Z,Y]=gt(Re,...w.p),F=Math.hypot(Z+3.384,Y-2.459)<.05&&Math.abs(_-17.1)<.05&&Math.abs(w.top-1.95)<.01,[V,C]=gt(to,...w.p),O=Math.abs(V-1.205)<.02&&Math.abs(C+1.261)<.02,[U,J]=gt(yt,...w.p),oe=Math.abs(U+8.048)<.01&&Math.abs(J+1.904)<.01&&Math.abs(_-6)<.01,[ae,le]=gt(ro,...w.p),re=Math.abs(ae+15.2)<.06&&Math.abs(_-4.664)<.02,ce=(re||Math.abs(ae+10.57)<.05&&Math.abs(_-4.5)<.01)&&le>1.8&&le<2.3&&w.base===void 0,fe=Math.max(1,Math.floor(_/3.2));for(let pe=0;pe<fe;pe++){const Ee=a()>.8&&w.base===void 0;if(Ee&&!oe&&!ce)continue;const We=Ee?ce?re?2.649977:2.82019:3.48:(pe+.5)*(_/fe)+(w.base===void 0?u(a,-.6,.6):0),ft=Ee?0:w.base===void 0?u(a,1.4,2.6):_,Qe=w.p[0]+T*(w.stemAt??We)+w.n[0]*.12,It=w.p[1]+W*(w.stemAt??We)+w.n[1]*.12;if(n(Qe,It,.05))continue;const At=F&&pe===0?Kt():void 0,n0=w.top===2.42&&w.base===1.65&&Math.abs(gt(Xt,...w.p)[0]-.16)<.001,Qt=c.mats.length,it=l.mats.length,pt=n0?ho([P,c.mats,c.cols,l.mats,l.cols]):void 0,ct=ce?ho([P,c.mats,c.cols,l.mats,l.cols]):void 0,kt=0;Q(Qe-w.n[0]*.06,kt,It-w.n[1]*.06,Qe-w.n[0]*.04,w.top*.7,It-w.n[1]*.04,.045,.028);const Ct=oe?ho([P,c.mats,c.cols,l.mats,l.cols]):void 0;for(let _t=0;!Ee&&_t<2;_t++){const bt=u(a,-.5,.5);a(),Q(Qe-w.n[0]*.04,w.top*.45,It-w.n[1]*.04,Qe+T*bt-w.n[0]*.03,w.top-u(a,.3,.6),It+W*bt-w.n[1]*.03,.018,.01)}const Ot=Math.round(ft*62*K);for(let _t=0;_t<Ot;_t++){const bt=u(a,-.5,.5)*ft,Ut=Math.pow(a(),.7),Yt=w.top+.2-Ut*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(bt*1.4));if(Yt<.25)continue;const s0=.08+u(a,0,.3)*(1-Ut*.6)+(Yt>w.top-.25?u(a,-.35,.05):0),St=u(a,.14,.26),Rt=a(),Zt=Math.round(u(a,14,26)),Pt=Bo(a);Rt<.25&&Pt.setRGB(u(a,.42,.55),u(a,.01,.03),u(a,.08,.14));for(let xt=0;xt<Zt+14;xt++){const e0=u(a,-1,1)*St,h0=u(a,-1,.6)*St,N0=u(a,-.4,1)*St,X0=w.p[0]+T*(We+bt+e0)+w.n[0]*(s0+N0),eo=Yt+h0,uo=w.p[1]+W*(We+bt+e0)+w.n[1]*(s0+N0);if(eo<.15||n(X0,uo,-.05)&&eo<2)continue;const Mo=O&&gt(to,X0,uo)[0]<1.99?ho([c.mats,c.cols,l.mats,l.cols]):void 0;if(xt<Zt){const za=Pt.clone().multiplyScalar(u(a,.8,1.15));Ke(l,X0,eo,uo,a()*6,a()*6,a()*6,u(a,.045,.07),za)}else Ke(c,X0,eo,uo,a()*6,a()*6,a()*6,u(a,.08,.12),Et(a,1));Mo==null||Mo()}}if(ct){const _t=Ee?re?910:1036:c.mats.length-Qt,bt=Ee?re?1329:1464:l.mats.length-it;ct();const Ut=Te(re?24612455:24552800),Yt=(xt,e0,h0)=>new L(w.p[0]+T*xt+w.n[0]*h0,e0,w.p[1]+W*xt+w.n[1]*h0),s0=(xt,e0,h0)=>Q(xt.x,xt.y,xt.z,e0.x,e0.y,e0.z,h0,.56*h0),St=Yt(We,-.01,.103),Rt=Yt(We,.91,.142);s0(St,Rt,.033);const Zt=[];for(const[xt,e0]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const h0=e0+(re?.93+.42*xt:0),N0=Yt(We+xt*.38,h0*.79,.175);s0(Rt,N0,.014);const X0=Yt(We+xt,h0,u(Ut,.19,.27));s0(N0,X0,.009);for(let eo=0;eo<12;eo++){const uo=N0.clone().lerp(X0,.08+eo/12),Mo=uo.clone().addScaledVector(new L(T,0,W),u(Ut,-.18,.18)).addScaledVector(new L(w.n[0],0,w.n[1]),u(Ut,.015,.16));Mo.y+=u(Ut,-.205,.12),s0(uo,Mo,.0035),Zt.push([uo,Mo])}}const Pt=()=>{const xt=new L;for(let e0=0;e0<_t+bt;e0++){const h0=e0>=_t,[N0,X0]=Zt[e0%Zt.length];xt.lerpVectors(N0,X0,u(Ut,h0?.71:.06,1));const eo=h0?Bo(Ut).multiplyScalar(u(Ut,.36,.83)):Et(Ut,1).multiplyScalar(u(Ut,.66,1.04));h0&&(eo.g*=.6),Ke(h0?l:c,xt.x,xt.y,xt.z,Ut()*6.28,Ut()*6.28,Ut()*6.28,h0?u(Ut,.022,.044):u(Ut,.082,.124),eo)}};Ee?zt.push(Pt):Pt()}if(pt){const _t=c.mats.length-Qt,bt=l.mats.length-it;pt(),ot(Math.sign(gt(Xt,...w.p)[1]),_t,bt)}if(Ct){Ct();const _t=Te(24642265),bt=Te(25392196),Ut=(Zt,Pt,xt)=>new L(Qe+T*Zt+w.n[0]*(xt-.12),Pt,It+W*Zt+w.n[1]*(xt-.12)),Yt=(Zt,Pt,xt,e0)=>Q(Zt.x,Zt.y,Zt.z,Pt.x,Pt.y,Pt.z,xt,e0),s0=Ut(0,w.top*.7,.08),St=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Rt=new L;for(const Zt of St){let Pt=s0;for(const[xt,[e0,h0]]of Zt.entries()){const N0=Ut(e0,h0,u(_t,.16,.24));Yt(Pt,N0,.015-.002*xt,.013-.002*xt);const X0=xt===0?4:7;for(let eo=0;eo<X0;eo++){const uo=Pt.clone().lerp(N0,(eo+.5)/X0),Mo=Ut(e0+u(_t,-.165,.173),h0+u(_t,-.155,.128),u(_t,.25,.46));Yt(uo,Mo,.004,.0017);const za=_t()<(h0>1.66?.42:.14),Za=Math.round(28*K);for(let ps=0;ps<Za;ps++){Rt.lerpVectors(uo,Mo,Math.sqrt((ps+bt())/Za));const di=Et(bt,bt()<.37?2:1).multiplyScalar(u(bt,.72,1.48));Ke(c,Rt.x,Rt.y,Rt.z,u(bt,.38,2.62),ps*2.4,bt()*6.28,u(bt,.058,.11),di)}if(za)for(let ps=0;ps<Math.round(8*K);ps++)Rt.lerpVectors(uo,Mo,u(bt,.72,1)),Ke(l,Rt.x,Rt.y,Rt.z,bt()*6,bt()*6,bt()*6,u(bt,.028,.054),new tt(u(bt,.65,.94),u(bt,.045,.137),.027))}Pt=N0}}}if(!Ee){for(const _t of[1.2,2,2.8]){if(oe||ct||w.base!==void 0||_t>w.top-.15||_t<kt+.3)continue;const bt=w.p[0]+T*We+w.n[0]*.035,Ut=w.p[1]+W*We+w.n[1]*.035;A.obox(bt,Ut,T,W,ft+.4,.008,_t-.004,_t+.004)}At==null||At(),te.push({x:Qe,z:It,kind:"cicada"})}}if(F){const pe=Te(2203),Ee=Te(22033),Ze=Math.atan2(w.n[0],w.n[1]),We=(ft,Qe,It,At=!1)=>{const n0=Fe(ft.map(([it,pt],ct)=>{const[kt,Ct]=gt(Re,w.p[0]+T*it+w.n[0]*.094,w.p[1]+W*it+w.n[1]*.094);return[kt,Ct,pt,Qe*.79**ct]})),Qt=ft[0][0]>2.5;for(let it=It;it<ft.length;it++)for(let pt=0;pt<4;pt++){const ct=n0.getPoint((it-1+(pt+.85)/4)/(ft.length-1)),kt=(pt%2?-1:1)*u(Ee,.041,.133),Ct=u(Ee,.014,.06),Ot=ct.clone().add(new L(T*kt+w.n[0]*Ct,u(Ee,-.17,.08),W*kt+w.n[1]*Ct));Q(ct.x,ct.y,ct.z,Ot.x,Ot.y,Ot.z,.005,.0018,S);for(let _t=0;_t<Math.round(17*K);_t++){const{x:bt,y:Ut,z:Yt}=ct.clone().lerp(Ot,pe());At&&_t%5===0&&Ke(l,bt,Ut,Yt,pe()*6,pe()*6,pe()*6,.051,Bo(pe));const s0=_t%3?2.68:.42;Ke(c,bt,Ut,Yt,s0+u(pe,-.24,.24),Ze+u(pe,-.42,.42),u(pe,-1.18,1.18),u(pe,.094,Qt?.188:.158),Et(pe,1).multiplyScalar(u(pe,.21,Qt?.57:.76)))}}};We([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),We([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),We([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),We([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),We([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),We([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),We([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),We([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),We([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),We([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),We([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),We([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(R==null||R(),I)for(const pe of[1,-1]){const Ee=pe<0,Ze=Ee?"np-bougainvillea-1":"np-bougainvillea-2",We=ls.climbers.find(ct=>ct.id===Ze),[ft,Qe]=We.at,It=Te(gs(Ze)),At=Te(gs(Ze+"-leaves")),n0=(ct,kt,Ct)=>new L(ft+T*pe*ct+w.n[0]*Ct,kt,Qe+W*pe*ct+w.n[1]*Ct),Qt=(ct,kt,Ct)=>Q(ct.x,ct.y,ct.z,kt.x,kt.y,kt.z,Ct,.78*Ct);let it=n0(0,Zo-.04,.108);const pt=22;for(let ct=0;ct<pt;ct++){const kt=.58+(We.height-.72)*ct/(pt-1);if(kt<Zo+.32)continue;const Ct=kt>2.67&&kt<3.98,Ot=Ct?Ee?.024:-.114:.095+.05*Math.sin(ct*.81),_t=n0(Ot,kt,.12+.02*Math.cos(ct));if(Qt(it,_t,.038-.025*ct/pt),it=_t,Ct)continue;const bt=kt>3.98,Ut=bt?Ee?.98:.85:.52,Yt=n0(u(It,.08,Ut*.67),kt+.05,bt?.35:.28);Qt(_t,Yt,.011);const s0=kt>(Ee?3.9:3.1)||kt>1.7&&It()<.19;for(let St=0;St<(bt?28:14);St++){const Rt=n0(u(It,.03,Ut),kt+u(It,-.17,bt?.23:.14),bt?u(It,.46,.82):u(It,.32,.67));Qt(Yt,Rt,.004);for(let Zt=0;Zt<Math.ceil(10*K);Zt++){const Pt=Yt.clone().lerp(Rt,At());if(Ke(c,Pt.x,Pt.y,Pt.z,At()*6,At()*6,At()*6,u(At,.075,.124),Et(At,1)),s0&&Zt%2===0){const xt=Yt.clone().lerp(Rt,u(At,.72,1));Ke(l,xt.x,xt.y,xt.z,At()*6,At()*6,At()*6,u(At,.044,.061),Bo(At))}}}}}}const wt=(w,M,j,_,T,W=!1)=>{const E=w===-168.46&&M===11.7&&!xn(w,M);if(!E&&n(w,M,.3))return;const G=Te(Math.round(w*1009+M*1709)),q=Te(Math.round(M*1777+w*379)),I=new L(w+u(G,-.14,.14),j*.49,M+u(G,-.14,.14));W&&(I.y=2.69);const R=w===-193.2&&M===20.6?Zo-.04:W||E?-.02:0;Q(w,R,M,I.x,I.y,I.z,.16,.11);const Z=T?6:5;for(let Y=0;Y<=Z;Y++){const F=Y*2*Math.PI/Z+u(G,-.25,.25),V=Y===Z?0:_*u(G,.36,.52),C=new L(w+Math.cos(F)*V,j*(Y===Z?.87:u(G,.65,.78)),M+Math.sin(F)*V);if(W&&Y<Z){const[,O]=gt(yt,C.x,C.z),U=Wt.smoothstep(O,-2.12,-1.34);C.y+=U*(.285+.033*Math.sin(3.7*F)),C.x-=.11*U*yt.cx,C.z-=.11*U*yt.cz}Q(I.x,I.y,I.z,C.x,C.y,C.z,.084,.043);for(let O=0;O<6;O++){const U=F+O*2.4,J=_*u(G,.11,.27),oe=C.clone().add(new L(J*Math.cos(U),_*u(G,-.025,.21),J*Math.sin(U)));Q(C.x,C.y,C.z,oe.x,oe.y,oe.z,.034,.012);const ae=_*u(G,.14,.21),le=W&&Y<Z?.68+.055*Math.sin(U*3.7):.82;ve(oe.x,oe.y,oe.z,ae*le,.84);for(let re=0;re<18;re++){const ce=re*2.4+U,fe=(re+.5)/9-1,pe=Math.sqrt(1-fe*fe),Ee=new L(Math.cos(ce)*pe,fe*.84,Math.sin(ce)*pe).multiplyScalar(ae);W&&Y<Z&&(Ee.multiplyScalar(.93+.1*Math.cos(7*ce)),Ee.y+=ae*.09);const Ze=oe.clone().addScaledVector(Ee,.53),We=oe.clone().add(Ee);Q(oe.x,oe.y,oe.z,We.x,We.y,We.z,.011,.004);for(let ft=0;ft<Math.ceil(6+6*K);ft++){const Qe=We.clone().lerp(Ze,q()*.42);Ke(c,Qe.x,Qe.y,Qe.z,u(q,.55,2.25),Math.PI/2-ce+u(q,-1.35,1.35),u(q,-.75,.75),u(q,.1,.18),Et(q,O%3===0?2:0))}}}}return N.push({x:w,z:M,r:.3}),te.push({x:w,z:M,kind:"cicada"}),I},rt=(w,M,j)=>{const _=w+u(a,-.4,.4),T=M+u(a,-.4,.4);Q(w,0,M,_,j,T,.26,.2,D),Q(_,j-.6,T,_,j+.15,T,.3,.34,D);const W=26;for(let E=0;E<W;E++){const G=E%3===0,q=G?u(a,.35,.75):u(a,-.45,.1),I=E*2.399+a()*.25;Ke(p,_,j+(G?.12:0),T,q,I,u(a,-.15,.15),(G?.75:1)*u(a,.9,1.15),Et(a,2))}N.push({x:w,z:M,r:.35})},at=(w,M,j)=>{Q(w,0,M,w,j*.3,M,.12,.1);const _=new Po(.06,.5,j-.7,10,6),T=_.getAttribute("position");for(let E=0;E<T.count;E++){const G=T.getY(E)/(j-.7)+.5,q=Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*.5+.04,I=Math.atan2(T.getZ(E),T.getX(E)),R=q*(.9+.15*Math.sin(I*5+G*9));T.setXYZ(E,Math.cos(I)*R,T.getY(E),Math.sin(I)*R)}_.computeVertexNormals(),_.translate(w,.7+(j-.7)/2,M),g.push(_);const W=Math.round(1700*K);for(let E=0;E<W;E++){const G=a(),q=.6+G*(j-.6),I=.55*Math.sin(Math.min(1,(1-G)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,R=a()*Math.PI*2;Ke(d,w+Math.cos(R)*I,q,M+Math.sin(R)*I,u(a,-1.2,0),R+Math.PI/2,u(a,-.5,.5),u(a,.13,.18),Et(a,1))}},[Me,qe]=ee(Re,-2.93,-.24);if(!n(Me,qe,.3)){const w=Te(22031),M=I=>{const R=Fe(I),Z=S[S.length-1],{radialSegments:Y,tubularSegments:F}=Z.parameters,V=Z.getAttribute("position"),C=V.count-Y-1,O=new bo,U=[];for(let J=1;J<Y-1;J++)U.push(0,J+1,J);return O.setFromPoints(Array.from({length:Y},(J,oe)=>new L().fromBufferAttribute(V,C+oe))),O.setIndex(U),O.computeVertexNormals(),S.push(O),{limb:R,steps:F,tube:Z}},{tube:j}=M([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),_=j.getAttribute("position"),T=j.getAttribute("normal"),W=j.getAttribute("uv");for(let I=0;I<_.count;I++){const R=_.getY(I),Z=T.getX(I),Y=T.getZ(I),F=Z*Re.cx+Y*Re.cz,V=Z*Re.ax+Y*Re.az;if(W.setXY(I,-2+.112*V,.112*F),R<=.01||R>=1.95)continue;const C=(J,oe)=>1-Wt.smoothstep(Math.abs(R-J),0,oe),O=.025*C(.68,.66)-.017*C(1.42,.49),U=.021*C(.11,.21)+.009*C(.79,.17)+(.009+.021*Math.max(0,V+.35*F))*C(1.26,.24)+.012*C(1.8,.15);_.setXYZ(I,_.getX(I)+Z*U+Re.cx*O,R,_.getZ(I)+Y*U+Re.cz*O)}M([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),M([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),M([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),M([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const E=Te(22034),G=new L,q=(I,R,Z)=>{const{limb:Y,steps:F}=M([I,R,Z]),V=[];for(let O=0;O<11;O++){const U=Y.getPointAt(1-Math.floor((10-O)/2)/F),J=O*2.4+w(),oe=u(w,.083,.235),ae=U.clone().add(new L(oe*Math.sin(J),u(w,-.08,.2),oe*Math.cos(J)));Q(U.x,U.y,U.z,ae.x,ae.y,ae.z,.009,.003,S),V.push([U,ae])}const C=Math.round(162*K)+Math.round(59*K);for(let O=0;O<C;O++){const[U,J]=V[O%V.length];G.lerpVectors(U,J,u(E,.56,1));const oe=Math.atan2(J.x-U.x,J.z-U.z)+2.4*Math.floor(O/V.length),ae=Wt.smoothstep(G.y,2.58,3.32),le=Et(E,1).multiplyScalar(u(E,.24,.55)+.19*ae);le.r*=1.1,le.b*=1.94,Ke(c,G.x,G.y,G.z,u(E,.9,2.67),oe,u(E,-.72,.72),u(E,.13,.222),le)}};q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}wt(-149.3,37,4.6,2.6,!0),wt(-147.2,42.8,4.2,2.4,!0),wt(-168.46,11.7,6,3.4,!1),wt(-163,15.9,5.2,3,!1);{const j=25*Math.PI/180,_=(E,G,q)=>new L(-175.35+E*Math.cos(j)+q*Math.sin(j),Ba+G,7-E*Math.sin(j)+q*Math.cos(j)),T=(E,G=!1)=>{const q=E.map(([le,re,ce])=>_(le,re,ce)),I=q.length-1,R=24,Z=[],Y=[],F=new L,V=new L(0,1,0),C=(le,re,ce,fe,pe=!1)=>{const Ee=new L(1,0,0).cross(re).normalize(),Ze=re.clone().cross(Ee),We=Z.length;for(let ft=0;ft<R;ft++){const Qe=2*Math.PI*ft/R,It=Qe+.24*fe+.09*Math.sin(3*fe);F.copy(Ze).multiplyScalar(Math.cos(Qe)).addScaledVector(Ee,Math.sin(Qe));const At=Math.pow(.5+.5*Math.cos(7*It+Math.sin(3*Qe)),4),n0=Math.hypot(2.65*Math.sin(.5*(Qe-1.25-.42*Math.sin(fe))),4.3*(fe-I*.62)),Qt=.16*(1-Wt.smoothstep(n0,.05,.59)),it=.037*Math.sin(3*It)+.023*Math.sin(5*It+.8),pt=pe?ce:ce*(.935+it-.128*At-Qt);if(Z.push(le.clone().addScaledVector(F,pt)),!We)continue;const ct=We+ft,kt=We+(ft+1)%R;Y.push(ct-R,ct,kt,ct-R,kt,kt-R)}};for(let le=0;le<=I*6;le++){const re=le/6,ce=Math.min(I-1,Math.floor(re)),fe=q[ce].clone().lerp(q[ce+1],re-ce),pe=q[ce+1].clone().sub(q[ce]).normalize();le===I*6?pe.copy(V):ce>0&&le%6===0&&pe.add(q[ce].clone().sub(q[ce-1]).normalize()).normalize();const Ee=Wt.lerp(E[ce][3],E[ce+1][3],re-ce);C(fe,pe,Ee,re)}const O=q[I],U=E[I][3],J=(le,re)=>C(O.clone().addScaledVector(V,le*U),V,re*U,I+le,!0);G?(J(.45,.835),J(.86,.49)):(J(.38,.9),J(.7,.71),J(.77,.59),J(.69,.49));const oe=new bo().setFromPoints(Z);oe.setIndex(Y),oe.computeVertexNormals(),P.push(oe);const ae=(le,re)=>{const ce=new bo().setFromPoints(le),fe=[];for(let pe=1;pe<R-1;pe++)fe.push(0,re?pe:pe+1,re?pe+1:pe);return ce.setIndex(fe),ce.computeVertexNormals(),ce};P.push(ae(Z.slice(0,R),!0)),(G?P:X).push(ae(Z.slice(-R),!1))};T([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),T([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),T([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),T([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),T([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const W=Te(122205);for(const[E,G,q,I]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const R=_(E,G,q);for(let Z=0;Z<16;Z++){const Y=Z*2.4;Ke(c,R.x+I*.68*Math.cos(Y),R.y+I*.68,R.z+I*.68*Math.sin(Y),u(W,.2,1.4),Y,0,u(W,.07,.14),Et(W,2))}}N.push({x:-175.35,z:7,r:.3}),te.push({x:-175.35,z:7,kind:"cicada"})}const Be=wt(-158.37,62.56,4,2.2,!0,!0);wt(-139,47,5,3,!1),wt(-166.5,79.7,4.2,2.4,!0);const ut=Kt();rt(-188.4,75.6,9),ut();for(const[w,M,j]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])rt(w,M,j);const dt=Kt();rt(-190,12,10),at(-187.5,22,9),at(-187,18,8.5),dt(),wt(-193.2,20.6,5.7,3.6,!1);for(const[w,M,j]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])at(w,M,j);const mt=(w,M,j)=>{for(let T=0;T<34;T++){const W=T/34,E=.15+W*1.15,G=new tt(u(a,.1,.14),u(a,.2,.25),u(a,.15,.19));Ke(m,w,.04,M,-E,T*2.399+a()*.2,0,j*(1.05-W*.45)*u(a,.9,1.1),G)}N.push({x:w,z:M,r:.35*j+.2})},nt=(w,M,j=1)=>{for(let _=0;_<12;_++){const T=a()*6.3,W=u(a,.1,.6);Q(w,0,M,w+Math.sin(T)*Math.sin(W)*.5*j,Math.cos(W)*.5*j,M+Math.cos(T)*Math.sin(W)*.5*j,.012*j,.01*j),Ke(m,w+Math.sin(T)*Math.sin(W)*.5*j,Math.cos(W)*.5*j,M+Math.cos(T)*Math.sin(W)*.5*j,-W-.2,T,u(a,-.3,.3),u(a,.5,.75)*j,Et(a,0))}for(let _=0;_<4;_++){const T=w+u(a,-.25,.25),W=u(a,.85,1.1)*j,E=M+u(a,-.25,.25);Q(w,0,M,T,W,E,.009*j,.005*j),Ke(i,T,W,E,0,a()*6,1.4,.06,new tt(.8,.28,.03))}N.push({x:w,z:M,r:.4})},$t=Kt();rt(-169.9,11.6,5.4),$t(),rt(-169.7,28.4,4.3),nt(-178.87,26.5,2.4),nt(-178.15,26.19,2.1),nt(-172.2,28.4),mt(-178,28.1,.75);const Bt=Kt();mt(-183.1,12.5,.9),Bt(),mt(-169.4,12.2,.7);const Gt=(w,M,j,_,T,W,E=0,G=0)=>{const q=Math.hypot(j-w,_-M),I=(j-w)/q,R=(_-M)/q,Z=new ko(q-E,T-.08,W-.1);if(G>0){const F=Z.getAttribute("position");for(let V=0;V<F.count;V++)F.getX(V)<0&&F.setX(V,F.getX(V)+G)}Z.rotateY(-Math.atan2(R,I)),Z.translate((w+j-E*I)/2,(T-.08)/2,(M+_-E*R)/2),g.push(Z);const Y=Math.round(q*W*260*K);for(let F=0;F<Y;F++){const V=u(a,0,q-E),C=a();let O=u(a,-.5,.5)*W,U=u(a,.05,T);C<.4?U=T+u(a,-.04,.02):O=(C<.7?-.5:.5)*W+u(a,-.03,.03);const J=V<G?ho([d.mats,d.cols]):void 0;Ke(d,w+I*V-R*O,U,M+R*V+I*O,u(a,-1.5,1.5),a()*6.3,u(a,-1,1),.07*u(a,.8,1.2),Et(a,1)),J==null||J()}for(let F=.3;F<q-E;F+=.6)N.push({x:w+I*F,z:M+R*F,r:W*.5+.05})};for(const[w,M,j]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const _=w<=.2?Kt(!0):void 0,T=w===3.1?4.75-w:0;Gt(...ee(yt,w,1.23),...ee(yt,M,1.23),j,.59,0,T);for(let W=w+.28;W<M;W+=.47){const[E,G]=ee(yt,W,1.11),q=W<w+T?Kt(!0):void 0;we(E,j-.1,G,.24,95,0,c,.072,{col:()=>new tt(.36,.45,.84),frac:.24,sc:i,size:.043}),q==null||q()}_==null||_()}{const w=Te(22862540),M=new ko(2,2,2,27,9,6).toNonIndexed(),j=M.getAttribute("position");for(let ae=0;ae<j.count;ae++){const le=j.getX(ae),re=j.getY(ae),ce=j.getZ(ae),fe=Wt.smoothstep(re,.35,1),pe=1-Wt.smoothstep(le,-1,-.74),Ee=1.63+1.49*le+pe*(.093*ce*ce+.06*fe),Ze=Wt.smoothstep(Ee,2.02,3.1),We=1.29-.15*pe+.044*Math.sin(Ee*5+ce)+.024*Math.cos(13*Ee-ce)-.047*ce*ce,ft=Wt.lerp(We,1.46,Ze),Qe=re===-1?-.01:.24+(ft-.24)*(.5+.5*re),It=Wt.clamp(.235+.2*Ee,.425,.835),At=1-Wt.smoothstep(Qe-It,.03,.35),n0=1.284+ce*(.235-.042*fe-.046*pe)+.013*Math.sin(9*Ee+re),Qt=Wt.lerp(n0,1.23+.245*ce,Ze),it=Wt.lerp(Qt,.984+.009*Math.sin(13*Ee),At*Math.max(0,-ce)),[pt,ct]=ee(yt,Ee,it);j.setXYZ(ae,pt,Qe,ct)}M.computeVertexNormals(),g.push(M);const _=new L,T=new L,W=new L,E=new L,G=new L,q=new L,I=new L,R=new B0,Z=new L,Y=new L,F=Te(25402286),V=Te(22862541),C=new Wo(_,T,W);for(let ae=0;ae<j.count;ae+=3){_.fromBufferAttribute(j,ae),T.fromBufferAttribute(j,ae+1),W.fromBufferAttribute(j,ae+2),C.getNormal(E);const le=-E.x*yt.cx-E.z*yt.cz,re=-E.x*yt.ax-E.z*yt.az,ce=Math.max(.08,le,re*1.52,E.y*.55),fe=Math.floor(685*Math.sqrt(K)*C.getArea()*ce+w());for(let pe=0;pe<fe;pe++){I.lerpVectors(_,T,w()).lerp(W,1-Math.sqrt(w()));const[Ee,Ze]=gt(yt,I.x,I.z);if(I.y<Math.min(.87,Math.max(.45,.26+.2*Ee)))continue;q.set(0,1,0),Math.abs(E.y)>.94&&q.set(1,0,0),q.cross(E).normalize().applyAxisAngle(E,F()*Math.PI);const We=Wt.smoothstep(I.y,.58,1.37),ft=Wt.smoothstep(Ee,2.16,3.1),Qe=Wt.smoothstep(Ee,.31,2.95)*(.36+.64*We),It=Et(F,F()<.26+.55*Qe?2:1).multiplyScalar((u(F,.86,1.51)+.28*We)*(1+.19*Qe));It.r*=1+.28*We+.21*Qe,It.b*=1-.14*We-.17*Qe;for(const At of[-1,1]){G.copy(q).multiplyScalar(At).addScaledVector(E,u(F,.27,.83)),G.y+=u(F,-.21,.16)+.25*We,G.normalize(),Z.crossVectors(G,E).normalize().applyAxisAngle(G,u(F,-.62,.62)),R.makeBasis(Z,G,Y.crossVectors(Z,G));const n0=.89*(Ze-.921);R.scale(Y.setScalar(Math.min(n0,u(F,.049-.01*ft,.09-.025*ft)))).setPosition(I),d.add(R,It.clone().multiplyScalar(u(F,.79,1.18)))}if(I.y>1.01&&Ze<1.26&&V()<.031){const At=new tt(.35,.48,.91).multiplyScalar(u(V,.81,1.13));for(let n0=0;n0<4;n0++)Ke(i,I.x,I.y,I.z,V()*6,n0*2.4,V()*6,u(V,.024,.043),At)}}}const O=new ko(2,2,2,20,9,5).toNonIndexed(),U=O.getAttribute("position");for(let ae=0;ae<U.count;ae++){const le=U.getX(ae),re=U.getY(ae),ce=U.getZ(ae),fe=4.033+.941*le,pe=Wt.smoothstep(fe,3.1,3.44),Ee=Wt.smoothstep(fe,3.77,4.38),Ze=Ee*Math.sin(Math.PI*Wt.clamp((fe-3.77)/1.31,0,1)),We=ce*ce*Wt.smoothstep(re,.48,1),Qe=.588+(1.46+pe*(.029+.019*Math.sin(fe*9+ce)-.043*We)+Ze*(.21-.109*We+.016*Math.cos(21*fe))-.588)*(.5+.5*re),It=Wt.smoothstep(Qe,.845,1.22),n0=1.23+(.245+pe*(.009*Math.sin(fe*11+re)-.046*We)+Ze*(.02-.08*re*re))*ce+pe*(.042-.018*Ee)*(1-It),[Qt,it]=ee(yt,fe,n0);U.setXYZ(ae,Qt,Qe,it)}O.computeVertexNormals(),g.push(O);const J=Te(22862544),oe=Te(22862555);for(let ae=0;ae<U.count;ae+=3){C.setFromAttributeAndIndices(U,ae,ae+1,ae+2),C.getNormal(E);const le=-E.x*yt.cx-E.z*yt.cz,re=Math.max(0,le,E.y*.36),ce=Math.floor(1990*Math.sqrt(K)*C.getArea()*re+J());for(let fe=0;fe<ce;fe++){I.lerpVectors(_,T,J()).lerp(W,1-Math.sqrt(J()));const[pe,Ee]=gt(yt,I.x,I.z);if(I.y<.865)continue;const Ze=Wt.smoothstep(pe,3.82,4.49),We=u(J,.042,.067)+Ze*u(J,.009,.032),ft=Math.min(We,.88*(5.02-pe),.88*(Ee-.922));if(ft<.029)continue;q.set(0,1,0),Math.abs(E.y)>.94&&q.set(1,0,0),q.cross(E).normalize().applyAxisAngle(E,J()*6.28),G.copy(q).addScaledVector(E,u(J,.36,1.12)),G.y+=u(J,-.17,.56),G.normalize(),Z.crossVectors(G,E).normalize().applyAxisAngle(G,u(J,-.58,.58)),R.makeBasis(Z,G,Y.crossVectors(Z,G)),R.scale(Y.setScalar(ft)).setPosition(I);const Qe=Wt.smoothstep(I.y,.86,1.45),It=Wt.smoothstep(pe+.055*Math.sin(18*I.y),4.13,4.97),At=Et(J,J()<.81-.19*Ze?2:0);At.r*=1.31+.19*Qe-.09*Ze,At.b*=.78-.09*Qe+.12*Ze,At.multiplyScalar((u(J,.94,1.82)+Qe*.42)*(.8+.2*Qe)*(1-.35*It)),d.add(R,At),le>.55&&oe()<Ze*(.13+.32*It)*Qe&&(G.applyAxisAngle(E,u(oe,1.45,3.17)),Z.crossVectors(G,E).normalize(),R.makeBasis(Z,G,Y.crossVectors(Z,G)),R.scale(Y.setScalar(ft*u(oe,.72,.98))).setPosition(I),d.add(R,At.multiplyScalar(u(oe,1.15,1.45))))}}}const vt=Te(31702363),u0=[];for(const w of[-1,1]){const M=ee(Xt,-.3,w*1.6),j=ee(Xt,-3.7,w*1.6),_=w>0,T=d.mats.length;Gt(...M,...j,_?1.1:.74,.68),(_1=g.pop())==null||_1.dispose();const W=new ko(2,2,2,32,7,8).toNonIndexed(),E=W.getAttribute("position");for(let V=0;V<E.count;V++){const C=E.getX(V),O=E.getY(V),U=E.getZ(V),J=.5+.5*O,oe=Wt.smoothstep(C,.76,1),le=(_?.159+.056*Wt.smoothstep(J,.03,.21):.182+.021*Math.cos(14*C)-.082*O*O)*(1-.19*J**7),re=(_?.375-.156*Wt.smoothstep(J,.07,.27):.36)*(1-C)/2+1.8*(1+C)+oe*le*Math.sqrt(Math.max(0,1-U*U)),ce=_?1.63-.087*re-.061*U*U+.042*Math.sin(5*re+U)-.09*oe:.135+.4*Math.exp(-((re-.68)**2)/.32)+.053*Math.sin(8*re)+.026*Math.cos(17*re+U),fe=Wt.lerp(_?.448:-.009,ce,J),[pe,Ee]=ee(Xt,-re,1.6*w-U*le+.008*Math.sin(11*re+O));E.setXYZ(V,pe,fe,Ee)}W.computeVertexNormals(),g.push(W);const G=new Wo,q=new L,I=new L,R=new L,Z=new L,Y=new L(0,1,0);let F=T;for(let V=0;V<E.count;V+=3){if(G.a.fromBufferAttribute(E,V),G.b.fromBufferAttribute(E,V+1),G.c.fromBufferAttribute(E,V+2),G.getNormal(q),q.y<-.6)continue;const C=-w*(q.x*Xt.cx+q.z*Xt.cz),O=Math.max(.35,C,q.y*.81),U=Math.floor(575*Math.sqrt(K)*O*G.getArea()+vt());for(let J=0;J<U;J++){if(I.lerpVectors(G.a,G.b,vt()).lerp(G.c,1-Math.sqrt(vt())),I.y<(_?.568:.039))continue;const[oe,ae]=gt(Xt,I.x,I.z);if(oe>-.32)continue;Z.copy(Math.abs(q.y)>.95?new L(1,0,0):Y).cross(q).normalize().applyAxisAngle(q,vt()*Math.PI*2),R.copy(Z).addScaledVector(q,u(vt,.44,1.41)),R.y+=u(vt,-.48,.21),R.normalize(),Z.crossVectors(R,q).normalize().applyAxisAngle(R,u(vt,-.58,.58));const le=Math.min(3.6,Math.max(.6,Math.round(-oe/.6)*.6)),re=oe>-.87?.12:.389-Math.hypot(oe+le,ae-1.6*w),ce=Math.min(u(vt,.053,.091),re/1.1,(I.y-(_?.508:0))/1.1),fe=new B0().makeBasis(Z,R,Z.clone().cross(R)).scale(new L(ce,ce,ce)).setPosition(I),pe=Et(vt,vt()<.36?2:1).multiplyScalar(u(vt,.68,1.49));pe.r*=1.21,F<d.mats.length?(d.mats[F]=fe,d.cols[F++]=pe):u0.push([fe,pe])}}}Gt(t0.x0+.6,t0.z1-.55,t0.x1-2.2,t0.z1-.55,.85,.7);const x0=Kt();Gt(t0.x0+.5,t0.z0+.8,t0.x0+.5,t0.z1-2.6,.95,.7),x0();const D0=Kt();Gt(t0.x0+1.2,t0.z0+.5,t0.x1-3,t0.z0+.5,.8,.6),D0();for(const[w,M]of[[Xl,Qr],[Yn,ja]]){const j=M===ja,_=Te(j?22062204:22052204),{inset:T,depth:W=.7,height:E=.9}=w;for(const G of w.edges){const{solid:q,len:I,dx:R,dz:Z,rise:Y,point:F}=M[G];for(const[V,C]of q){const O=V+(j&&G===4?.48:V>0?.12:G===0?.15:-.08),U=C-(j?G===2?.48:G===8?.84:-.08:C<I||G===1?.12:G===6?.15:-.08),[J,oe]=F((O+U)/2,T),ae=new ko(U-O,E-.075,W-.12);ae.rotateY(-Math.atan2(Z,R)),g.push(ae.translate(J,Y+(E-.075)/2,oe));for(let le=0;le<(U-O)*650*K;le++){const re=u(_,O,U),ce=_(),fe=E+.025*Math.sin(re*6)+.013*Math.sin(re*11),pe=ce<.38?fe+u(_,-.036,.02):u(_,.09,fe),Ee=ce<.38?u(_,-.5,.5):ce<.82?-.46:.46,[Ze,We]=F(re,T+W*Ee+u(_,-.025,.025)),ft=Et(_,_()<.22?2:1).multiplyScalar(.64+.52*pe);Ke(d,Ze,Y+pe,We,_()*6,le*2.4,_()*6,u(_,.052,.092),ft)}}}}{const w=(I,R,Z)=>{const[Y,F]=ee(Xt,I,R);return new L(Y,Z,F)},M=(I,R,Z)=>{const Y=new Ws(I),F=6*(I.length-1),V=[],C=[],O=[],U=(R[0]+R[R.length-1])*.5;for(let le=0;le<=F;le++){const re=Y.getPoint(le/F),ce=Math.min(I.length-2,Math.floor(le/6)),fe=Wt.lerp(R[ce],R[ce+1],le/6-ce);for(let pe=0;pe<Z;pe++){const Ee=pe*2*Math.PI/Z,Ze=.032*Math.sin(5*Ee+le*.113)+.022*Math.cos(9*Ee-le*.12),We=fe*(1+Ze+.031*Math.sin(2.44*le+2*Ee));if(O.push(-2+U*Math.cos(Ee),U*Math.sin(Ee)),V.push(re.x+We*Math.cos(Ee),re.y+(le===0||le===F?0:.008*Math.sin(3*Ee+le)),re.z+We*Math.sin(Ee)),le===F)continue;const ft=le*Z+pe,Qe=le*Z+(pe+1)%Z;C.push(ft,ft+Z,Qe,Qe,ft+Z,Qe+Z)}}const J=F*Z,oe=J+Z;V.push(...I[0].toArray(),...I[I.length-1].toArray());for(let le=0;le<Z;le++){const re=(le+1)%Z;C.push(oe,le,re,oe+1,J+re,J+le)}const ae=new bo;ae.setAttribute("position",new I0(V,3)),O.push(-2,0,-2,0),ae.setAttribute("uv",new I0(O,2)),ae.setIndex(C),ae.computeVertexNormals(),P.push(ae)},j=w(-6.022,1.554,2.236),_=w(-5.93,1.078,2.84),T=w(-5.75,.55,3.5),W=w(-5.88,.046,4.39),E=w(-5.49,1.26,3.946);M([w(-7.567,1.724,-.051),w(-7.28,1.66,.6),w(-6.78,1.619,1.25),w(-6.36,1.58,1.75),j,_,T],[.202,.177,.161,.146,.142,.123,.109],20),M([_,w(-5.993,.71,3.491),W],[.086,.072,.054],12),M([j,w(-5.711,1.624,2.903),w(-5.638,1.463,3.268),E],[.107,.092,.074,.056],12);const G=Te(31702974),q=(I,R,Z)=>{const Y=G()*6.28;for(let F=0;F<R;F++){const V=F/(R-1),C=-2.49+2.69*V+u(G,-.17,.17),O=Y+2.4*F+u(G,-.146,.146),U=Z*u(G,.69,1)*(1-.35*(1-V)**4),J=Et(G,2).multiplyScalar(u(G,.71,1.32)*(1-.57*V));J.r*=1.13+.89*V**6,J.b*=.78,Ke(_0,I.x,I.y,I.z,C,O,u(G,-.36,.36),U,J)}};q(T,104,1.175),q(W,87,1.034),q(E,78,.96)}{const w=20*Math.PI/180,M=Math.cos(w),j=Math.sin(w),_=Math.round(9e3*K);for(let T=0;T<_;T++){const W=u(a,t0.x0+.9,t0.x1-.3),E=u(a,t0.z0+.9,t0.z1-1);if(xn(W,E))continue;const G=new tt(u(a,.05,.1),u(a,.12,.2),u(a,.025,.045)),q=u(a,-.35,.35),I=a()*6.3,R=u(a,-.3,.3),Z=u(a,.06,.11),Y=W+169.65,F=E-18.1;if(Math.abs(M*Y-j*F)<.59+.06&&Math.abs(j*Y+M*F)<.42+.06)continue;const V=Wt.smoothstep(Math.hypot(W+169,E-20),1.6,3.4);Ke(v,W,0,E,q,I,R,Z*(.36+.64*V),G)}}for(const w of L1.trees.slice(1)){const[M,j]=w.point;Q(M,0,j,M,w.trunk+.54,j,.065,.04),we(M,w.trunk+w.crownHeight/2,j,w.crown/2,960,1,c,.076),N.push({x:M,z:j,r:.15})}for(const w of xs.cypresses)at(w.at[0],w.at[1],w.height);for(const w of js.planters){const M=w.id===xs.lamp.bed?Kt(!0):void 0,j=(w.o[0]+w.o[1])/2;Gt(...ee(to,w.s[0],j),...ee(to,w.s[1],j),w.planting.height,.34);for(let _=w.s[0]+.2;_<w.s[1];_+=.37){const[T,W]=ee(to,_,j),E=w.id==="elena-south-east-bed-mouth"&&_<1.8,G=u(v0,1.14,1.38);we(T,E?G-.075:G,W,E?.159:.245,126,0,c,.068,{col:()=>new tt(.85,.15,.025),frac:.12,sc:i,size:.044})}M==null||M()}{const w=Te(23302358),M=Te(23302367),j=new ko(2,2,2,32,10,4).toNonIndexed(),_=j.getAttribute("position");for(let fe=0;fe<_.count;fe++){const pe=_.getX(fe),Ee=_.getY(fe),Ze=_.getZ(fe),We=1-Wt.smoothstep(pe,-1,-.72),ft=Wt.smoothstep(Ee,.38,1),Qe=3.51+1.64*pe+We*.07*Ze*Ze-.035*(1-We)*ft,At=.097+(1.28-.94*We+.042*Math.cos(6*Qe+Ze)+.026*Math.sin(15*Qe)-.042*Ze*Ze-.097)*(.5+.5*Ee),n0=Wt.smoothstep(At,.16,.39),Qt=.012*Math.sin(11*Qe+5*Ee),it=-1.125+.072*Ze+n0*(.041-.014*ft+Qt+Ze*(.047-.021*ft-.021*We)),[pt,ct]=ee(to,Qe,it);_.setXYZ(fe,pt,At,ct)}j.computeVertexNormals(),g.push(j);const T=new Wo,W=new L,E=new L;for(let fe=0;fe<_.count;fe+=3){T.setFromAttributeAndIndices(_,fe,fe+1,fe+2),T.getNormal(W);const pe=W.x*to.cx+W.z*to.cz,Ee=Math.max(pe,Math.abs(W.x*to.ax+W.z*to.az),W.y,0),Ze=Math.floor(T.getArea()*Ee*2130*Math.sqrt(K)+w());for(let We=0;We<Ze;We++){E.lerpVectors(T.a,T.b,w()).lerp(T.c,1-Math.sqrt(w()));const[,ft]=gt(to,E.x,E.z),Qe=Math.min(u(w,.052,.085),.87*(ft+1.222),.87*(E.y-.153));if(Qe<.036)continue;const It=Et(w,w()<.24?2:0).multiplyScalar(u(w,.86,1.53)+.32*E.y);if(Ke(d,E.x,E.y,E.z,u(w,.34,2.57),w()*6.28,w()*6.28,Qe,It),E.y>1.13&&pe>.2&&M()<.012)for(let At=0;At<4;At++)Ke(i,E.x,E.y,E.z,M()*6,At*2.4,M()*6,.036,new tt(.87,.081,.018))}}const G=Te(23302196),q=xs.lamp,I=m.geo.getAttribute("position");for(const[fe,pe,Ee]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ze=0;Ze<46;Ze++){const[We,ft]=ee(to,fe+u(G,-.036,.036),pe+u(G,-.018,.018)),Qe=u(G,.54,1.18)*Ee;Es.set(-u(G,.16,1.08),2.4*Ze,u(G,-.3,.3),"YXZ"),Bs.compose(Fa.set(We,.104,ft),Ra.setFromEuler(Es),Os.setScalar(Qe));let It=!0;for(let At=0;At<I.count;At++){E.fromBufferAttribute(I,At).applyMatrix4(Bs);const[n0,Qt]=gt(to,E.x,E.z),it=.094*Qe*Math.abs(I.getY(At));if(Qt-it<-1.239||Qt+it>-.856||Math.hypot(n0-q.s,Qt-q.o)<.096+it||E.y-it<.168&&(n0-it<.982||Qt-it<-1.218||Qt+it>-1.032)){It=!1;break}}It&&m.add(Bs,Et(G,2).multiplyScalar(u(G,.71,1.85)))}const R=Te(2265067);for(let fe=0;fe<24;fe++){const[pe,Ee]=ee(to,1.143+u(R,-.012,.012),-1.541+u(R,-.012,.012)),Ze=u(R,.19,1.03);Ke(m,pe,-.001,Ee,-Ze,.55+u(R,-.23,.305),u(R,-.09,.09),u(R,.073,.114)+.033*Ze,Et(R,2).multiplyScalar(u(R,.82,1.68)))}const Z=(fe,pe,Ee)=>{const[Ze,We]=ee(to,fe,pe);return new L(Ze,Ee,We)},Y=Te(22872330),F=new L,V=(fe,pe,Ee,Ze)=>Q(fe.x,fe.y,fe.z,pe.x,pe.y,pe.z,Ee,Ze),C=[1.848,-1.073,1.288];let O=Z(1.88,-1.146,.096);for(const[fe,pe,Ee,Ze]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...C,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const We=Z(fe,pe,Ee);V(O,We,.015,.011),O=We;for(let ft=0;ft<4;ft++){const Qe=fe-Ze*(1-.45*ft),It=ft===0?-.963:u(Y,-1.09,-.976),At=Z(Qe,It,Ee+u(Y,-.075,.156));V(We,At,.007,.003);for(let n0=0;n0<Math.round(48*K);n0++)F.lerpVectors(We,At,Y()),Ke(c,F.x,F.y,F.z,Y()*3,2.4*n0,Y()*6,u(Y,.038,.081),Et(Y).multiplyScalar(u(Y,.92,1.64)));if(ft===0&&(Ee<.4||Ee>1.2))for(let n0=0;n0<9;n0++)F.lerpVectors(We,At,u(Y,.7,1)),Ke(i,F.x,F.y,F.z,2.4*n0,Y()*6,Y()*6,u(Y,.023,.043),new tt(.92,u(Y,.035,.14),.012))}}const U=Te(22872358),J=(fe,pe,Ee,Ze=1)=>{const We=new L,ft=new L,Qe=new L,It=new L,At=new L,n0=new B0;let Qt=U()*Math.PI;for(const[it,pt,ct]of pe){const kt=Z(it,pt,ct);V(fe,kt,Ee,.76*Ee),Ee*=.76,We.subVectors(kt,fe).normalize();const Ct=.011/(K*fe.distanceTo(kt));for(let Ot=Ct*U();Ot<1;Ot+=Ct*u(U,.49,1.69)){F.lerpVectors(fe,kt,Ot),Qt+=u(U,.88,2.18),ft.set(0,1,0),Math.abs(We.y)>.93&&ft.set(1,0,0),ft.cross(We).normalize().applyAxisAngle(We,Qt);const _t=Ze*u(U,.039,.067)*(.83+Math.min(.25,55*Ee));for(const bt of[-1,1]){Qe.copy(ft).multiplyScalar(bt).applyAxisAngle(We,u(U,-.35,.35)),Qe.addScaledVector(We,u(U,.16,.85)),Qe.y+=u(U,-.24,.42),Qe.normalize(),It.crossVectors(Qe,We).normalize().applyAxisAngle(Qe,u(U,-.89,.89)),n0.makeBasis(It,Qe,At.crossVectors(It,Qe)),n0.scale(At.setScalar(_t*u(U,.72,1.07))).setPosition(F);const Ut=Et(U,U()<.3?2:0).multiplyScalar(u(U,.79,1.53));c.add(n0,Ut)}}fe=kt}return fe},oe=J(Z(...C),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ae=J(oe,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),le=J(oe,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);J(ae,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),J(ae,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const re=J(Z(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ce=J(re,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);J(re,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),J(re,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),J(ce,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),J(ce,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),J(ce,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),J(le,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),J(le,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const w of zn){const[M,j,_,T]=w;for(let W=0;W<3800*K;W++){const E=a(),G=a(),q=C=>(1-G)*(M[C]+(j[C]-M[C])*E)+G*(T[C]+(_[C]-T[C])*E),I=q(0),R=q(1),Z=u(a,-.38,.38),Y=a()*6.28,F=u(a,.035,.076),V=Et(a,2);Math.hypot(I+154.68,R-61.42)<.445||Ke(v,I,.098,R,Z,Y,0,F,V)}}{const w=Te(23422539);for(let M=0;M<3;M++){const j=M*2.4;for(let _=0;_<5;_++){const T=j+u(w,-.35,.39),W=.094+.016*_+u(w,-.007,.007),E=new Oo(1,0);E.scale(u(w,.013,.027),u(w,.007,.014),u(w,.021,.043)),E.rotateY(T+u(w,-.82,.82)),E.translate(A0+W*Math.sin(T),.095,C0+W*Math.cos(T)),b.push(E)}}for(let M=0;M<37;M++){const j=w()*Math.PI*2,_=u(w,.137,.257),T=A0+_*Math.sin(j),W=C0+_*Math.cos(j),E=w()<.39,G=Math.floor(u(w,3,8));for(let q=0;q<G;q++){const I=E?new tt(.29,.19,.058):Et(w,2),R=u(w,.022,.047);Es.set(u(w,.43,1.26),j+q*2.4,u(w,-.21,.21),"YXZ"),Fa.set(T+u(w,-.009,.009),.097,W+u(w,-.009,.009)),Os.set(R*u(w,1.55,2.65),R,R),v.add(Bs.compose(Fa,Ra.setFromEuler(Es),Os),I.multiplyScalar(u(w,.61,1.32)))}}}for(const w of[-1,1]){const[M,j]=ee(R0,-1.55,w*1.34);for(let W=0;W<24;W++)Ke(f,M,l0+.08,j,-u(v0,.14,.83),W*2.4,0,u(v0,.65,1.42),Et(v0,0));const[_,T]=ee(R0,To-1.65,w*.83);A.obox(_,T,1,0,.013,.013,2.82,3.46),we(_,2.78,T,.36,325,1,c,.075);for(let W=0;W<6;W++){const E=W*2.39;for(let G=0;G<11;G++)Ke(c,_+Math.cos(E)*.22,2.73-G*.05,T+Math.sin(E)*.22,2.1,E+G,0,.135,Et(v0,0))}}rt(-122.57,81.95,7.1),wt(-138.07,82.45,4.3,2.2,!0),wt(-142.07,86.45,5.7,3.4,!1),wt(-139.07,98.45,5.5,2.6,!1);for(const[w,M]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])nt(w,M,2.6);Gt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const M=w/32,j=-138.39+M*3.68,_=90.36+M*8.22;we(j,u(v0,1.27,1.48),_,u(v0,.21,.32),90,1,c,.085,{col:()=>new tt(.71,.024,.04),frac:.085,sc:i,size:.057})}Gt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)we(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,c,.08,{col:()=>new tt(.71,.024,.04),frac:.09,sc:i,size:.055});Gt(-135.95,83.3,-125,82.1,1.15,.65),Gt(-124.9,82.1,-118.3,83.5,1.14,.69),Gt(-118.2,86.22,-117.1,93.57,1.04,.85),Gt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[w,M]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])nt(w,M,2.38);wt(-112.4,84.9,5.7,3.3,!1),rt(-111.8,89.3,8.7),at(-115.2,86.8,5.4);const a0=Te(23612202);for(const w of[-1,1]){const M=(E,G,q)=>{const[I,R]=ee(Re,ao.a0+E,w*G);return[I,He+q,R]},j=M(.58,1.18,0),_=M(.26,1.09,1.19),T=M(.205,.99,2.28);Q(...j,..._,.031,.019),Q(..._,...T,.019,.013);const W=w>0?6:3;for(let E=0;E<W;E++){const G=.24+.77*E/(W-1),q=w>0&&(E===2||E===4||E===5),I=M(.095,G+.08,2.47+a0()*.055),R=M(-.21,G,q?2.74+a0()*.26:2.45+a0()*.12);Q(...T,...I,.01,.007),Q(...I,...R,.007,.004);const Z=M(-.25,G-.08,R[1]-He-.16);Q(...R,...Z,.004,.002);for(const[Y,F]of[[I,R],[R,Z]])for(let V=0;V<29*K;V++){const C=a0(),O=Y[0]+C*(F[0]-Y[0]),U=Y[1]+C*(F[1]-Y[1]),J=Y[2]+C*(F[2]-Y[2]);Ke(c,O,U,J,a0()*3,V*2.4,a0()*6,u(a0,.064,.125),Et(a0,1).multiplyScalar(u(a0,.78,1.68))),q&&V%4===0&&Ke(l,O,U,J,a0()*6,a0()*6,a0()*6,.078,Bo(a0))}}}const jt=Te(2361),Ft=(w,M,j=.065)=>{const[_,T]=ee(Re,ao.a1-j,w);return[_,He+M,T]},E0=Ft(-.74,.65),F0=Ft(-.49,1.06);Q(...Ft(-1.09,0,.2),...E0,.026,.018),Q(...E0,...F0,.018,.012);for(const w of[-.96,-.69,-.38,-.16,.31,.72,.94]){const M=Ft(w*.78-.13,u(jt,1.43,1.89)),j=Ft(w,u(jt,1.94,2.24),.1);Q(...F0,...M,.008,.005),Q(...M,...j,.005,.002);for(let _=0;_<42*K;_++){const T=jt(),W=M[0]+T*(j[0]-M[0]),E=M[1]+T*(j[1]-M[1]),G=M[2]+T*(j[2]-M[2]);Ke(c,W,E,G,jt()*3,_*2.4,jt()*6,u(jt,.055,.098),Et(jt,1))}}const J0=(w,M,j,_,T,W,E)=>{const G=M<0||w<0,q=G?.138:.385,I=Te(E),R=new Oo(1,3),Z=R.getAttribute("position"),Y=O=>Math.sign(O)*Math.pow(Math.abs(O),G?.47:.86),F=q+T*.42;for(let O=0;O<Z.count;O++){const U=Z.getX(O),J=Z.getY(O),oe=Z.getZ(O),ae=Math.sin(8*U+4*J+12*oe+E),le=M+_*Y(oe),[re,ce]=ee(ro,-w+j*Y(U)+.0101*le,le);Z.setXYZ(O,re,F+T*Y(J)*(.58+.045*ae),ce)}R.computeVertexNormals(),g.push(R);const V=new L,C=new L;for(let O=0;O<W*K;O++){const U=3*Math.floor(I()*Z.count/3);if(V.fromBufferAttribute(Z,U).lerp(C.fromBufferAttribute(Z,U+1),I()),V.lerp(C.fromBufferAttribute(Z,U+2),1-Math.sqrt(I())),V.y<(G?.198:q+.004))continue;const J=Wt.smoothstep(V.y,F,q+T),oe=Et(I,1).multiplyScalar(u(I,.65,1.28)+.46*J);G||oe.multiplyScalar(.68),oe.r*=1.18+.3*J,Ke(d,V.x,V.y,V.z,u(I,.25,1.82),O*2.4,I()*6.28,u(I,.036,G?.063:.074),oe)}};J0(1.128,-1.347,.162,.382,.235,2950,28001),J0(1.38,-1.128,.205,.161,.224,1820,28002);const L0=ho([g,d.mats,d.cols]),fs=d.mats.length;J0(1.17,1.27,.16,.22,.13,400,29671),J0(1.46,1.55,.21,.18,.16,460,29672),J0(1.23,1.91,.19,.22,.19,510,29673);const _o=d.mats.length-fs;L0();{const w=Te(29672800),M=[],j=(T,W,E)=>{const[G,q]=ee(ro,-T,W);return new L(G,E,q)};for(const[T,W]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const E=j(T,W,.369);for(let G=0;G<12;G++){const q=w()*6.28,I=j(T+.109*Math.cos(q),W+.119*Math.sin(q),u(w,.457,.662));Q(E.x,E.y,E.z,I.x,I.y,I.z,.004,.001),M.push([E,I])}}const _=new L;for(let T=0;T<_o;T++){const[W,E]=M[T%M.length];_.lerpVectors(W,E,u(w,.46,1));const G=Et(w,1).multiplyScalar(u(w,.32,.74));G.r*=1.36,Ke(d,_.x,_.y,_.z,u(w,.39,1.84),T*2.4,w()*6.28,u(w,.046,.091),G)}}for(const[w,[M,j,_,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())J0(-1.15,M,_,j,T,610,21970+w);const Uo=Te(2197),Xo=Te(2799),ds=[],os=(w,M,j)=>{const[_,T]=ee(ro,w+.0101*M,M);return new L(_,j,T)},Cs=(w,M,j)=>{Q(w.x,w.y,w.z,M.x,M.y,M.z,j?.005:.009,.002,j?P:ds);const _=new L,T=Math.round((j?16:24)*K);for(let W=0;W<T;W++){_.lerpVectors(w,M,.09+.91*(W+1)/T);const E=j?u(Xo,.22,1.44):u(Xo,1.32,2.68),G=j?u(Xo,.031,.068):u(Xo,.075,.148),q=Et(Xo,1).multiplyScalar(u(Xo,.54,1.26));j?q.multiply(new tt(1.74,1.11,1.44)):q.multiply(new tt(1.48,1.23,1.06)),Ke(j?d:c,_.x,_.y,_.z,E,2.4*W,Xo()*6.28,G,q)}};for(let w=0;w<28;w++){const M=-1.53+w*.112,j=os(1.15,M,.115),_=os(u(Uo,1.1,1.19),M,u(Uo,.19,.28));Q(j.x,j.y,j.z,_.x,_.y,_.z,.014,.009);for(let T=0;T<6;T++){const W=os(u(Uo,1.01,1.3),M+u(Uo,-.096,.096),u(Uo,.34,.43)+.027*Math.cos(w*.45));Cs(_,W,!0)}}const ss=w=>Fe(w.map(([M,j,_,T])=>{const W=os(M,j,_),[E,G]=gt(Re,W.x,W.z);return[E,G,_,T]}),ds),hi=[ss([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),ss([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];ss([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),ss([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),ss([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),ss([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ma=Te(21972799);for(const[w,M]of hi.entries()){const j=w===0?11:31;for(let _=0;_<j;_++){const T=M.getPointAt((w===0?.59:.38)+(w===0?.41:.62)*_/(j-1)),[W,E]=gt(ro,T.x,T.z),G=os(u(Uo,1.38,1.66),E+u(Uo,-.13,.13),T.y+u(Uo,-.33,.26));Cs(T,G,!1);const q=T.clone().lerp(G,.64);Cs(q,os(W-.0101*E-.12,E+u(Uo,-.16,.16),G.y+.14),!1);const I=2+Math.floor(4*Ma());for(let R=0;R<I;R++){const Z=T.clone().lerp(G,u(Ma,.22,.98)),Y=os(u(Ma,1.26,1.62),E+u(Ma,-.12,.12),Z.y+u(Ma,-.23,.09));Cs(Z,Y,!1)}}}{const w=Na.walls.find(F=>F.id===xs.sign.wall),[M,j]=w.points,_=b0(M,[j[0]-M[0],j[1]-M[1]]),T=(F,V,C)=>{const[O,U]=ee(_,F,-w.thickness/2-C);return new L(O,V,U)},W=Te(23422286),E=Te(22862342),G=(F,V,C,O,U)=>{Q(F.x,F.y,F.z,V.x,V.y,V.z,C,O);const J=new L;for(let oe=0;oe<Math.round(U*K);oe++){J.lerpVectors(F,V,W());const ae=Et(W,1).multiplyScalar(u(W,.85,1.72));Ke(c,J.x,J.y,J.z,u(W,.44,2.62),oe*2.4,u(W,-.8,.8),u(W,.041,.083),ae)}},q=T(1.76,.064,.29),I=T(1.65,.52,.139),R=T(1.71,.93,.115),Z=T(1.44,1.34,.136);G(q,I,.026,.019,8),G(I,R,.019,.014,16),G(R,Z,.014,.009,25);const Y=[[Z,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[R,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[I,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[F,V]of Y){let C=F;for(const[O,[U,J]]of V.entries()){const oe=T(U,J,u(W,.11,.195));G(C,oe,.009-.0014*O,.006-.001*O,O===0?19:10);const ae=T(U+.04,J+u(W,-.07,.054),u(W,.2,.26));G(oe,ae,.003,.001,12);const le=J>1?5:3;for(let re=0;re<le;re++){const ce=C.clone().lerp(oe,(re+.5)/le),[fe]=gt(_,ce.x,ce.z),pe=T(fe+u(E,-.035,.075),Math.min(1.51,ce.y+u(E,-.108,.072)),u(E,.206,.312));G(ce,pe,.003,.001,29)}C=oe}}for(let F=0;F<52;F++){const V=T(u(W,1.42,1.95),.07,u(W,.255,.36)),C=T(u(W,1.16,2.17),u(W,.24,.56),u(W,.15,.56));G(V,C,.007,.002,23)}}{const w=Te(228719),M=Te(228759),j=new Oo(1,2),_=j.getAttribute("position"),T=F=>Math.sign(F)*Math.pow(Math.abs(F),.65);for(let F=0;F<_.count;F++){const V=T(_.getX(F)),C=T(_.getY(F)),O=T(_.getZ(F)),[U,J]=ee(H,-1.014+.29*V,-.952+.052*O),oe=.348-.045*V+.014*Math.sin(7*V+3*O);_.setXYZ(F,U,.052+(.5+.5*C)*(oe-.052),J)}j.computeVertexNormals(),g.push(j);for(const[F,V]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let C=0;C<9;C++){const[O,U]=ee(H,F+u(w,-.021,.021),u(w,-.974,-.935)),J=C%3-1,[oe,ae]=ee(H,F+u(w,-.038,.043),-.948+J*.047+u(w,-.013,.013)),le=V+u(w,-.032,.023)-.022*Math.abs(J);Q(O,0,U,oe,le,ae,.003,.001);for(let re=0;re<3;re++)Ke(c,oe,le,ae,u(w,.46,1.37),C*1.84+re*2.14,u(w,-.49,.49),u(w,.029,.048),Et(w,2))}const W=new Wo,E=new L,G=new L,q=new L,I=new L,R=new L,Z=new B0,Y=Te(228764);for(let F=0;F<_.count;F+=3){W.setFromAttributeAndIndices(_,F,F+1,F+2).getNormal(G);const V=-G.x*H.cx-G.z*H.cz,C=G.x*H.ax+G.z*H.az,O=Math.max(.09,V,-C,.87*G.y),U=Math.floor(5400*Math.sqrt(K)*W.getArea()*O+M());for(let J=0;J<U;J++){E.lerpVectors(W.a,W.b,M()).lerp(W.c,1-Math.sqrt(M()));const oe=E.y<.177;if(oe&&(E.y<.074||V<.15))continue;const ae=oe?Y:M;q.set(0,1,0),Math.abs(G.y)>.95&&q.set(1,0,0),q.cross(G).normalize().applyAxisAngle(G,ae()*6.28).addScaledVector(G,u(ae,.29,.96)).normalize(),I.crossVectors(q,G).normalize().applyAxisAngle(q,u(ae,-.64,.64)),Z.makeBasis(I,q,R.crossVectors(I,q));const[le,re]=gt(H,E.x,E.z),ce=Math.min(u(ae,.037,.059),.88*(le+1.356),.88*(-.818-re)),fe=Et(ae,2).multiplyScalar(u(ae,.65,1.31)+.48*Wt.smoothstep(E.y,.21,.39));fe.r*=1.23,fe.b*=.63,c.add(Z.scale(R.setScalar(ce)).setPosition(E),fe)}}}{const w=Te(23582367),M=Te(21962245),j=(V,C,O)=>{const[U,J]=ee(H,V,C);return new L(U,O,J)},_=V=>{Fe(V.map(([J,oe,ae,le])=>{const[re,ce]=gt(Re,...ee(H,J,oe));return[re,ce,ae,le]}),ds);const[C,O,U]=V[V.length-1];return j(C,O,U)},T=(V,C,O,U)=>Q(V.x,V.y,V.z,C.x,C.y,C.z,O,U,ds);_([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const W=_([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),E=_([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),G=_([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),q=[[W,-.862,.51,2.72],[W,-.96,.73,2.98],[W,-1.18,.64,3.18],[W,-1.29,.91,2.92],[W,-1.33,.37,3.14],[G,-1.13,1.09,3.22],[G,-1.39,.82,3.435],[G,-1.63,.51,3.43],[G,-1.71,1.1,3.16],[G,-1.89,.81,3.448],[E,-1.66,.56,2.81],[E,-1.93,.42,3.15],[E,-2.18,.59,3.01],[E,-2.12,.88,3.31],[E,-2.02,1.09,2.94],[E,-1.99,.56,2.76],[W,-1.21,.65,2.635],[G,-1.66,.69,3.2],[E,-1.99,.59,3.3]],I=new L;for(const[V,C,O,U]of q){const J=j(C,O,U);T(V,J,u(w,.009,.015),.006);for(let oe=0;oe<12;oe++){const ae=oe*2.4+u(w,-.44,.44),le=u(w,.072,.213),re=V.clone().lerp(J,u(w,.26,.98)),ce=U+u(w,-.12,.186),fe=Math.max(Math.min(ce,re.y)<2.98?.444:.22,O+le*Math.cos(ae)),pe=j(C+le*Math.sin(ae),fe,ce);T(re,pe,.004,.002);const Ee=Wt.smoothstep(ce,2.68,3.49),Ze=Math.round(42*K);for(let We=0;We<Ze;We++){const ft=Math.sqrt((We+M())/Ze);I.lerpVectors(re,pe,ft);const Qe=Ee*ft,It=Et(M,M()<.39+.61*Qe?2:1).multiplyScalar(u(M,.73,1.48)+Qe*1.17);It.r*=1.05+.51*Qe,Ke(c,I.x,I.y,I.z,u(M,.38,2.65)-.29*Qe,ae+2.4*We,M()*6.28,u(M,.05,.091),It)}}}const R=j(-1.64,.36,3.124),Z=j(-1.48,-.05,3.018),Y=j(-1.454,-.247,2.862);T(G,R,.014,.011),T(R,Z,.011,.009),T(Z,Y,.009,.008);const F=Te(21962248);for(const[V,C,O,U]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const J=j(V,C,O);T(Y,J,.007,.004);for(let oe=0;oe<7;oe++){const ae=2.4*oe,le=Y.clone().lerp(J,u(F,.31,.98)),re=j(V+U*Math.cos(ae),C+.038*Math.sin(ae),O+u(F,-.107,.073));T(le,re,.003,.0015);const ce=Math.round(34*K);for(let fe=0;fe<ce;fe++){I.lerpVectors(le,re,Math.sqrt((fe+F())/ce));const pe=Et(F,F()<.39?2:1).multiplyScalar(u(F,.73,1.48));Ke(c,I.x,I.y,I.z,u(F,.87,2.73),ae+fe*2.4,F()*6.28,u(F,.043,.079),pe)}}}}{const w=Te(21962287),M=Te(22872197),j=(Y,F,V)=>{const[C,O]=ee(H,Y,-V);return new L(C,F,O)},_=(Y,F,V,C)=>Q(Y.x,Y.y,Y.z,F.x,F.y,F.z,V,C),T=j(1.13,.31,.34),W=j(1.19,1.39,.27),E=j(1.04,1.67,.236),G=j(.82,2.08,.268);_(T,W,.032,.022),_(W,E,.022,.016),_(E,G,.016,.011);const q=[[G,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[G,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[E,[[.81,1.92],[.69,1.86],[.65,1.61]]],[W,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[G,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[G,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[E,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Y,F]of q){let V=Y;for(const[C,[O,U]]of F.entries()){const J=j(O,U,u(w,.295,.359));_(V,J,.011-.0015*C,.009-.0014*C);const oe=U>2.3?10:4;for(let ae=0;ae<oe;ae++){const le=V.clone().lerp(J,(ae+.5)/oe),re=j(O+u(w,-.018,.098),U+u(w,Math.abs(O)<.46?-.01:-.075,.132),u(w,.326,.459));_(le,re,.004,.0018);const ce=new L;for(let pe=0;pe<Math.round(9*K);pe++)ce.lerpVectors(le,re,M()),Ke(c,ce.x,ce.y,ce.z,u(M,.42,2.41),pe*2.4,M()*6.28,u(M,.048,.103),Et(M,1));if(ae%4===0)continue;const fe=Bo(M);for(let pe=0;pe<Math.round(13*K);pe++)ce.lerpVectors(le,re,u(M,.42,1)),Ke(l,ce.x,ce.y,ce.z,M()*6,M()*6,M()*6,u(M,.027,.059),fe.clone().multiplyScalar(u(M,.65,1.34)))}V=J}}const I=Te(228741),R=Te(219641),Z=[[G,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[G,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[E,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[E,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[G,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[G,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[G,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Y,F]of Z){let V=Y;for(const[C,O]of F){const U=j(C,O,u(I,.355,.452));_(V,U,V===Y?.016:.01,.007);for(let J=0;J<8;J++){const oe=V.clone().lerp(U,(J+.5)/8),[ae]=gt(H,oe.x,oe.z),le=u(I,-.132,.205),re=j(ae+u(I,-.094,.094),Math.max(Math.abs(ae)<.6?2.56:0,oe.y+le),u(I,.367,.592));_(oe,re,.004,.0015);const ce=new L;for(let fe=0;fe<Math.round(24*K);fe++)ce.lerpVectors(oe,re,R()),Ke(c,ce.x,ce.y,ce.z,u(R,.32,2.7),fe*2.4,R()*6,u(R,.046,.091),Et(R).multiplyScalar(u(R,.86,1.72)));if(I()<.17)for(let fe=0;fe<6;fe++)ce.lerpVectors(oe,re,u(R,.7,1)),Ke(l,ce.x,ce.y,ce.z,R()*6,R()*6,R()*6,u(R,.026,.051),Bo(R))}V=U}}}{const w=Te(22872196),M=new Oo(1,7),j=M.getAttribute("position"),_=C=>Math.sign(C)*Math.pow(Math.abs(C),.58);for(let C=0;C<j.count;C++){const O=j.getX(C),U=j.getY(C),J=j.getZ(C),oe=.014*Math.sin(13*O+9*J+8*U),ae=_(U),le=.068*Math.sin(5*O+1.7*J)+.044*Math.cos(8*J-3*O),re=.86+.545*ae+(.5+.5*ae)*le,ce=Wt.smoothstep(ae,-.96,-.08),fe=Wt.smoothstep(re,.427,.62),pe=fe*Wt.smoothstep(O,-.14,.75),Ee=1.145+.125*ce+_(O)*(.47+.111*ce+oe-.055*ae*ae)+pe*(.269-.062*ae+.026*Math.cos(8*J+4*U)),Ze=-.56-.04*ce+_(J)*(.291+.024*ce+oe-.052*ae*ae)-fe*(.042+.029*Math.max(0,-J))-.026*pe,[We,ft]=ee(H,Ee,Ze);j.setXYZ(C,We,re,ft)}M.computeVertexNormals(),g.push(M);const T=new L,W=new L,E=C=>{const O=3*Math.floor(C()*j.count/3);T.fromBufferAttribute(j,O).lerp(W.fromBufferAttribute(j,O+1),C()),T.lerp(W.fromBufferAttribute(j,O+2),1-Math.sqrt(C()))};for(let C=0;C<Math.round(4900*K);C++){if(E(w),T.y<.522)continue;const O=Wt.smoothstep(T.y,.34,1.4),U=Et(w,2).multiplyScalar(u(w,.75,1.46)+O*.69);Ke(c,T.x,T.y,T.z,u(w,.12,2.36),C*2.4,w()*6.28,u(w,.052,.082),U)}const G=Te(22872143),q=Te(21962328);for(let C=0;C<38;C++){const O=.783+.835*(C+G())/38,U=.303*Wt.smoothstep(O,1.4,1.61),J=.815+.0635*Math.floor(C/3),oe=-.81-.079*(J-.775),[ae,le]=ee(H,J,oe),[re,ce]=ee(H,J+.018*Math.sin(31*J),oe-.019),fe=.453+.012*Math.sin(22*J);C%3===0&&Q(ae,.349,le,re,fe,ce,.009,.006);const pe=O+U+u(G,-.07,.117),[Ee,Ze]=ee(H,pe,u(G,-.968,-.922)),We=u(G,.524,.736),ft=-1.04-.18*Wt.smoothstep(O,.82,1.58)+.265*Wt.smoothstep(O+U,1.4,1.54),[Qe,It]=ee(H,O+U+u(q,-.055,.05),ft+u(q,.008,.083)),At=u(q,.465,.505);Q(re,fe,ce,Qe,At,It,.004,.003),Q(Qe,At,It,Ee,We,Ze,.003,.002);for(let n0=0;n0<Math.round(37*K);n0++){const Qt=G(),it=Et(G,G()<.44?2:0).multiplyScalar(u(G,.82,1.51)),pt=Qt<.43?Qt/.43:(1-Qt)/.57,ct=At+pt*((Qt<.43?fe:We)-At);Ke(d,Qe+pt*((Qt<.43?re:Ee)-Qe),ct,It+pt*((Qt<.43?ce:Ze)-It),u(G,.31,2.24),n0*2.4,G()*6,Math.min(.82*(ct-.425),u(G,.043,.079)),it)}}const I=Te(25402196),R=Te(21962286);for(let C=0;C<340;C++){E(R);const[O,U]=gt(H,T.x,T.z);if(T.y<.76||O>.89||U>-.51)continue;const[J,oe]=ee(H,Math.max(.592,O-u(R,.08,.175)),U-.066),ae=T.y+u(R,-.018,.131);Q(T.x,T.y,T.z,J,ae,oe,.005,.002);for(let le=0;le<Math.round(15*K);le++){const re=R();Ke(d,T.x+(J-T.x)*re,T.y+(ae-T.y)*re,T.z+(oe-T.z)*re,u(R,.27,2.1),le*2.4,R()*6,u(R,.045,.073),Et(R,2))}if(C%2)for(let le=0;le<5;le++)Ke(d,J,ae,oe,R()*6,le*2.4,R()*6,u(R,.023,.045),Et(I,2))}const Z=Te(21962327);for(let C=0;C<192;C++){E(Z);const[O,U]=gt(H,T.x,T.z);if(T.y<.55||U>-.77&&T.y<1.25)continue;const[J,oe]=ee(H,O+u(Z,-.024,.024),Math.max(-1.023,U-(U<-.77?.044:.016))),ae=T.y+u(Z,.012,.061);Q(T.x,T.y,T.z,J,ae,oe,.004,.002);const le=3+Math.floor(Z()*4),re=U<-.83&&O>.89&&ae>.77&&ae<1.24&&(O>1.58||C%2===0),ce=Math.abs(O-.85)<.035&&ae>1.3&&ae<1.4&&U>-.86&&U<-.68||Math.abs(O-1.71)<.08&&ae>1.37&&U>-.8&&U<-.71;for(let fe=0;fe<le;fe++){const pe=u(Z,.68,1.25),Ee=re?new tt(.49*pe,.63*pe,.99*pe):Et(I,2).multiplyScalar(pe);ce&&Ee.setRGB(.42*pe,.56*pe,.95*pe),Ke(re?i:d,J,ae,oe,u(Z,.15,2.45),fe*2.4+C,Z()*6.28,u(Z,.021,.044),Ee)}}const Y=Te(22872146),F=new Li,V=new Wo;F.direction.set(H.cx,0,H.cz);for(const[C,O]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[U,J]=ee(H,C+u(Y,-.036,.051),-1.12);F.origin.set(U,O-.052,J);let oe=1/0;for(let ce=0;ce<j.count;ce+=3)V.setFromAttributeAndIndices(j,ce,ce+1,ce+2),F.intersectTriangle(V.a,V.b,V.c,!1,W)&&(oe=Math.min(oe,W.distanceTo(F.origin)));if(!Number.isFinite(oe))continue;F.at(oe,T);const[ae,le]=ee(H,C,u(Y,-1.026,-1.011));Q(T.x,T.y,T.z,ae,O,le,.0038,.002);for(let ce=0;ce<8;ce++){const fe=(ce+Y())*.096,pe=Et(Y,2).multiplyScalar(u(Y,.83,1.38));Ke(d,T.x+fe*(ae-T.x),T.y+fe*(O-T.y),T.z+fe*(le-T.z),u(Y,.33,2.18),ce*2.4,Y()*6,u(Y,.029,.046),pe)}const re=4+Math.floor(4*Y());for(let ce=0;ce<re;ce++){const fe=2.4*ce,pe=.025*Math.sqrt(ce/re),[Ee,Ze]=ee(H,C+pe*Math.cos(fe),-1.036),We=O+pe*Math.sin(fe);Q(ae,O,le,Ee,We,Ze,.0016,.001);const ft=u(Y,.89,1.38);Ke(i,Ee,We,Ze,u(Y,.69,1.84),u(Y,-.43,1.44),fe,u(Y,.016,.027),new tt(.46*ft,.61*ft,1.04*ft))}}}const G1=new Oo(1,4);{const w=H,M=Te(21962287),j=Te(2287591),_=G1,T=_.getAttribute("position"),W=C=>Math.sign(C)*Math.pow(Math.abs(C),.66);for(let C=0;C<T.count;C++){const O=T.getX(C),U=T.getY(C),J=T.getZ(C),oe=.018*Math.sin(7*O+9*J+5*U),ae=1-.24*Wt.smoothstep(U,-.36,.91),[le,re]=ee(w,-1-.035*U+W(O)*(.251+oe)*ae,-.43+W(J)*(.134+oe)*ae);T.setXYZ(C,le,.815+W(U)*(.462+oe)-.044*O+.028*J,re)}_.computeVertexNormals(),g.push(_);const E=_.getAttribute("normal"),G=new L,q=new L,I=new L,R=new L,Z=new L,Y=new L,F=new B0,V=new Wo;for(let C=0;C<T.count;C+=3){V.setFromAttributeAndIndices(T,C,C+1,C+2),I.fromBufferAttribute(E,C);const O=-I.x*w.cx-I.z*w.cz,U=.18+.82*Wt.smoothstep(O,-.45,.68),J=Math.floor(V.getArea()*U*2950*Math.sqrt(K)+M());for(let oe=0;oe<J;oe++){if(G.lerpVectors(V.a,V.b,M()).lerp(V.c,1-Math.sqrt(M())),G.y<.458)continue;R.set(0,1,0),Math.abs(I.y)>.94&&R.set(1,0,0),R.cross(I).normalize().applyAxisAngle(I,M()*Math.PI);const ae=Wt.smoothstep(G.y+u(M,-.108,.108),.68,1.32),le=Wt.smoothstep(.55*I.y+.36*O+u(j,-.42,.42),-.25,.93),re=Et(M,2).multiplyScalar(u(M,.58,1.12)+.72*le+.19*ae);re.r*=1.08+.34*le,re.b*=.61,G.y>1.17&&M()<.1&&re.setRGB(.37,.13,.036);for(const ce of[-1,1]){Z.copy(R).multiplyScalar(ce).applyAxisAngle(I,u(j,-.51,.51)).addScaledVector(I,u(M,.26,1.08)),Z.y+=u(M,-.27,.31)+.54*ae,Z.normalize(),Y.crossVectors(Z,I).normalize().applyAxisAngle(Z,u(M,-.78,.78)),F.makeBasis(Y,Z,q.crossVectors(Y,Z));const fe=u(M,.03,.051+.007*ae)*(.93+.18*le)*Wt.smoothstep(G.y,.39,.49);F.scale(q.set(fe*u(j,.68,1.05),fe,fe)).setPosition(G),d.add(F,re.clone().multiplyScalar(u(M,.64,1.26)))}}}}if(ue){const w=ue.getAttribute("position"),M=new L,j=new L,_=new Wo,T=new L,W=new L,E=new L,G=new B0,q=Te(246422651);for(let I=0;I<w.count;I+=3){_.setFromAttributeAndIndices(w,I,I+1,I+2).getNormal(j);const R=j.x*yt.cx+j.z*yt.cz,Z=j.x*yt.ax+j.z*yt.az,Y=Math.floor(2380*Math.sqrt(K)*_.getArea()*Math.max(Z,R,j.y,0)+q());for(let F=0;F<Y;F++){M.lerpVectors(_.a,_.b,q()).lerp(_.c,1-Math.sqrt(q()));const[V,C]=gt(yt,M.x,M.z);if(M.y<.164||C<-1.666||V<-3.627)continue;const O=Et(q,2).multiplyScalar(u(q,1.05,1.84)+.39*Math.max(0,j.y));O.r*=1.23,O.b*=.78,T.set(0,1,0),Math.abs(j.y)>.94&&T.set(1,0,0),T.cross(j).normalize().applyAxisAngle(j,q()*6.28).addScaledVector(j,u(q,.25,.98)).normalize(),W.crossVectors(T,j).normalize().applyAxisAngle(T,u(q,-.63,.63)),G.makeBasis(W,T,E.crossVectors(W,T));const U=Math.min(u(q,.059,.094),.88*(-C-.944));d.add(G.scale(E.set(1.18*U,U,U)).setPosition(M),O)}}}{const w=G1.getAttribute("position"),M=Te(23272287),j=new Wo,_=new L,T=new L,W=new L,E=new L,G=new L,q=new B0;for(let I=0;I<w.count;I+=3){if(j.setFromAttributeAndIndices(w,I,I+1,I+2).getNormal(T),Math.min(j.a.y,j.b.y,j.c.y)>.52)continue;const R=Math.floor(5100*Math.sqrt(K)*j.getArea()+M());for(let Z=0;Z<R;Z++){if(_.lerpVectors(j.a,j.b,M()).lerp(j.c,1-Math.sqrt(M())),_.y<.405||_.y>.52)continue;const[Y,F]=gt(H,_.x,_.z);if(F>-.35)continue;const V=Math.min(u(M,.049,.086),.78*(_.y-.388),.8*Math.min(Y+1.37,-.63-Y,F+.67,-.19-F));if(V<.015)continue;const C=Et(M,2).multiplyScalar(u(M,.95,1.65));C.r*=1.23,C.b*=.65,W.set(0,1,0).cross(T).normalize().applyAxisAngle(T,M()*6.28).addScaledVector(T,u(M,.33,1.26)),W.y+=.41,W.normalize(),E.crossVectors(W,T).normalize().applyAxisAngle(W,u(M,-.61,.61)),q.makeBasis(E,W,G.crossVectors(E,W)),d.add(q.scale(G.set(V*1.12,V,V)).setPosition(_),C)}}}if(Be){const w=Na.walls.find(Z=>Z.id===xs.sign.wall),[M,j]=w.points,_=b0(M,[j[0]-M[0],j[1]-M[1]]),T=w.height+.065,W=(Z,Y,F)=>{const[V,C]=ee(_,Z,Y);return new L(V,T+F,C)},E=(Z,Y,F,V)=>Q(Z.x,Z.y,Z.z,Y.x,Y.y,Y.z,F,V),G=W(.74,.34,.166);E(Be,G,.047,.029);const q=Te(23282464),I=Te(24642540),R=new L;for(let Z=0;Z<8;Z++){const Y=.448+.134*Z,F=.108+.111*Math.sin(Z*.44)+u(q,-.043,.041),V=W(Y,u(q,.043,.147),F);E(G,V,.016,.007);for(let C=0;C<10;C++){const O=C*2.4+u(q,-.52,.52),U=u(q,-.11,.191),J=W(Y+.118*Math.sin(O),-.066+.137*Math.cos(O),Math.max(.089,F+U));E(V,J,.004,.0018);const oe=U>.058&&q()<.21,ae=Math.round(15*K);for(let le=0;le<ae;le++){const re=Math.sqrt((le+I())/ae);R.lerpVectors(V,J,re);const ce=Et(I,2).multiplyScalar(u(I,.75,1.49)*(.74+.53*re));ce.r*=1.48,oe&&re>.82&&ce.setRGB(.43,.083,.035);const fe=Math.min(.84*(R.y-T),u(I,.061,.1)*Math.sqrt(.5/K));Ke(d,R.x,R.y,R.z,u(I,.29,2.22),O+2.4*le,u(I,-.9,.9),fe,ce)}}}}{const w=Te(29742363),M=Te(22012972),j=(O,U,J)=>{const[oe,ae]=ee(Xt,O,U);return new L(oe,J,ae)},_=(O,U)=>O+U>2.45&&O-U<4.27||O+U>6.31&&O-U<8.11,T=new L,W=Math.round(6+7*K);for(const O of Mn){const U=O>6?.713:O<3?.69:.644;for(const J of[-.3,0,.3]){const oe=O+J,ae=_(oe,.32)?.968:1.015,le=j(oe,ae,.316),re=j(oe,ae,u(w,.363,.384)),ce=j(oe+u(w,-.033,.033),ae,u(w,.495,.527));Q(le.x,le.y,le.z,re.x,re.y,re.z,.015,.012),Q(re.x,re.y,re.z,ce.x,ce.y,ce.z,.012,.007);const fe=u(w,.83,1.27),pe=U+u(w,-.018,.023)+(oe>7.59?.084:0);for(const[Ee,Ze,We]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[pe,.975,2]]){const ft=Ee<.48?re:ce;for(const Qe of[-.154,-.052,.052,.154]){const It=oe+Qe+u(w,-.022,.022),At=j(It,Ze+u(w,-.014,.014),Ee+u(w,-1,1)*(We?.031:.008));Q(ft.x,ft.y,ft.z,At.x,At.y,At.z,.0045,.0017);const n0=M()*Math.PI*2;for(let Qt=0;Qt<W;Qt++){T.lerpVectors(ft,At,u(M,.59,1));const[it,pt]=gt(Xt,T.x,T.z),kt=_(it,.17)?Ze>1.1?.498-T.y:1.111-pt:1.34-pt,Ct=.89*Math.min(pt-.797,kt),Ot=u(M,.095,.133)*Math.pow(.5/K,.27),_t=Et(M,2).multiplyScalar(fe*(.77+.21*We)*u(M,.78,1.33));_t.r*=1.27;const bt=We?u(M,.61,1.98)-.14*We:u(M,.62,1.69);Ke(d,T.x,T.y,T.z,bt,n0+Qt*2.4,u(M,-.44,.44),Math.min(Ot,Ct,(T.y-.322)*(We?2.35:4.45)),_t)}}}}}const E=(O,U,J,oe,ae)=>{const le=j(U,J,oe);return Q(O.x,O.y,O.z,le.x,le.y,le.z,ae,ae*.72),le},G=Te(31722974),q=Te(31712363),I=(O,U,J,oe,ae)=>{const le=E(O,U,J,oe,.014);for(let re=0;re<10;re++){const ce=O.clone().lerp(le,u(G,.44,1)),[fe,pe]=gt(Xt,ce.x,ce.z),Ee=re*2.4+u(G,-.4,.4),Ze=E(ce,fe+Math.cos(Ee)*ae,Wt.clamp(pe+Math.sin(Ee)*.096,.948,_(fe,.32)?.961:1.159),ce.y+u(G,-.09,.155),.004),We=Ze.y>1.41&&q()<.33,ft=u(q,.109,.151)*(We?.82:1),Qe=u(q,.69,1.22),It=7+Math.round(2*K);for(let At=0;At<It;At++){const n0=Ee+(At+u(q,-.17,.17))*Math.PI*2/It,Qt=We?Et(q,2).multiplyScalar(1.63):new tt(.039,.095,.058);Qt.multiplyScalar(Qe*u(q,.78,1.25));const it=u(q,1.05,2.07)-(We?.54:0);Ke(f,Ze.x,Ze.y,Ze.z,it,n0,u(q,-.19,.19),ft*u(q,.81,1),Qt)}}},R=E(j(5.773,1.144,.316),5.773,1.144,.64,.047),Z=E(R,6.045,.942,.918,.037),Y=E(Z,5.893,1.104,1.18,.028),F=E(Y,5.985,1.077,1.57,.022),V=E(Z,6.264,.96,1.21,.025),C=E(V,6.372,.951,1.568,.019);I(R,5.59,1.079,.844,.134),I(Z,5.648,1.04,.939,.121),I(Y,5.664,1.096,1.369,.134),I(F,5.728,1.109,1.765,.134),I(F,6.111,1.026,1.685,.143),I(C,6.243,.954,1.831,.132),I(C,6.521,.958,1.725,.135),I(V,6.495,.948,1.324,.127),I(V,6.124,1.022,1.323,.141)}ht();for(const w of zt)w();(()=>{const w=Te(3170755),M=Te(3170756),j=(G,q,I)=>{const[R,Z]=ee(Xt,-G,q);return new L(R,I,Z)},_=(G,q,I)=>(Q(G.x,G.y,G.z,q.x,q.y,q.z,I,I*.43),q),T=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],W=Te(3170180),E=new L;for(const[G,q,I]of T){const R=G>7.8,Z=G>=7&&!R,Y=_(j(G,q,-.009),j(G,q,I*.36),.008),F=w()*Math.PI*2,V=w()>.45;for(let C=0;C<10;C++){const O=F+C*2.4,U=G<7&&q<1.68&&C%3===1,J=u(w,.093,.165)+(U?.079:0),oe=G+J*Math.cos(O),ae=G<7?Math.min(U?7.012:6.964,oe):R?Math.max(7.872,oe):oe,le=Math.max(Z?2.041:1.211+.038*ae,ae>6.964&&U?1.477:q+J*Math.sin(O)),re=C%3!==0,ce=I*u(w,re?.84:.34,re?1.09:.71)+(re?.031:0),fe=_(Y,j(ae,le,ce),.0036);for(let pe=0;pe<9;pe++){E.lerpVectors(Y,fe,u(M,.19,re?.79:.99));const[Ee,Ze]=gt(Xt,E.x,E.z),We=G<7?Math.hypot(7.28+Ee,Math.max(0,1.66-Ze))-.255:R?-Ee-7.805:Ze-1.975,ft=Math.min(Ze-1.15+.038*Ee,-Ee-5.12,8.54+Ee,E.y,We),Qe=Et(M,1).multiplyScalar(u(M,1.04,2.02));Qe.r*=1.58,Qe.b*=1.13,Ke(f,E.x,E.y,E.z,u(M,.51,2.13),O+pe*2.4,u(M,-.65,.65),Math.min(.86*ft,u(M,.078,.135)),Qe)}if(re&&M()<(V?.97:.64)){const pe=(V?new tt(1.63,.61,1.32):new tt(1.41,.3,1.13)).multiplyScalar(u(M,.86,1.02));Ke(i,fe.x,fe.y,fe.z,u(M,.44,.98),Math.PI+u(M,-.71,.93),u(M,-.46,.46),u(M,.034,.048),pe),U&&W()>.29&&(E.lerpVectors(Y,fe,u(W,.68,.83)),Ke(i,E.x,E.y,E.z,u(W,.21,.73),O,.35,u(W,.022,.034),pe.clone().multiplyScalar(.87)))}}}})();{const w=Te(220654),M=Te(220454),j=(G,q,I)=>(Q(G.x,G.y,G.z,q.x,q.y,q.z,I,I*.5),q),_=new L,T=(G,q,I=!1,R=1)=>{j(G,q,.004);const Z=M()*Math.PI*2,Y=Math.ceil(5*Math.sqrt(K));for(let F=0;F<Y;F++){_.lerpVectors(G,q,(F+.55)/Y);for(let V=0;V<3;V++){const C=Et(M,2).multiplyScalar(R*u(M,.86,1.48));C.r*=1.18,Ke(c,_.x,_.y,_.z,u(M,.51,1.83),Z+2.094*V+1.04*F,u(M,-.54,.54),u(M,.075,.138),C)}}if(I){const F=new tt(.85,.046,.068);for(let V=0;V<4;V++)_.lerpVectors(G,q,1-.053*V),Ke(i,_.x,_.y,_.z,u(M,.4,1.6),Z+2.4*V,.18,u(M,.023,.035),F.clone().multiplyScalar(u(M,.81,1.25)))}},{inset:W,height:E=.9}=Yn;for(const G of Yn.edges){const{len:q,point:I}=ja[G],R=q-(G===2?.7:G===8?1.06:.18);for(let Z=G===4?.7:.25;Z<R;Z+=u(w,.12,.28)){const[Y,F]=I(Z,W+u(w,-.16,.16)),V=new L(Y,Zo+E-.17,F),C=(G===2&&Z>.52?.26:.15)*w(),O=j(V,V.clone().add(new L(.03,.16+C,.01)),.009);for(let U=0;U<6;U++){const J=U*2.4+Z,oe=U%2===0,ae=oe?V.clone().lerp(O,.26+.1*U):O,le=ae.clone().add(new L(.13*Math.cos(J),u(w,.04,.19)+(oe?.06:0),.13*Math.sin(J)));T(ae,le,!1,oe?.66:.93)}}}for(const G of ls.shrubs){if(G.kind!=="oleander")continue;const[q,I]=G.at,R=G.scale,Z=new L(q,Zo-.02,I);for(let Y=0;Y<11;Y++){const F=Y*2.4,V=R*u(w,.06,.36),C=j(Z,new L(q+V*Math.cos(F),Zo+R*u(w,.89,1.33),I+V*Math.sin(F)),.017);ve(C.x,C.y,C.z,.16*R,1.15);for(let O=0;O<12;O++){const U=F+O*2.4,J=R*u(w,.09,.27),oe=C.clone().add(new L(J*Math.cos(U),R*u(w,.05,.3),J*Math.sin(U)));T(C,oe,w()<.14)}}}for(const G of[2,4]){const{point:q,len:I}=ja[G],R=Te(220600+G),Z=(Y,F,V)=>{const[C,O]=q(G===2?I-Y:Y,W+F);return new L(C,Zo+V,O)};for(let Y=0;Y<15;Y++){const F=Y*2.4,V=.2+.046*Y,C=j(Z(.62,0,V-.09),Z(.5,.14*Math.sin(F),V+.052),.008);for(let O=0;O<6;O++){const U=V+u(R,.08,.23);T(C,Z(u(R,.43,.55),u(R,-.21,.21),U))}}}}for(const[w,M]of u0)d.add(w,M);const fi=[c.build("leaves"),d.build("hedge-leaves"),f.build("big-leaves"),l.build("bougainvillea"),i.build("flowers"),h.build("fan-palms"),p.build("feather-palms"),m.build("blades"),v.build("lawn-tufts"),x.build("fallen-petals"),y.build("dry-leaves"),z.build("herbs"),_0.build("elena-straps")];if(A.vertexCount){const w=new Jt(A.build(),e.ironBlack);w.castShadow=!0,w.receiveShadow=!0,r.add(w)}for(const w of fi)w&&r.add(w);const Ls=(w,M,j)=>{if(!w.length)return;const _=Ts(w),T=new Jt(_,M);T.castShadow=!0,T.receiveShadow=!0,T.name=j,r.add(T)};return Ls(P,e.bark,"trunks"),S.length&&Ls(S,$a(new tt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ds.push(...X),Ls(ds,$a(new tt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ls(D,e.palmBark,"palm-trunks"),Ls($,e.foliageCore,"hedge-cores"),Ls(g,e.foliageCore,"foliage-cores"),Ls(b,e.soilMound,"soil-mounds"),{group:r,obstacles:N,emitters:te}}function Ts(e){const o=[],s=[],n=[],t=[];for(const a of e){const c=(a.index,a),d=o.length/3,f=c.getAttribute("position"),l=c.getAttribute("normal"),i=c.getAttribute("uv");for(let h=0;h<f.count;h++)o.push(f.getX(h),f.getY(h),f.getZ(h)),l?s.push(l.getX(h),l.getY(h),l.getZ(h)):s.push(0,1,0),i?n.push(i.getX(h),i.getY(h)):n.push(0,0);if(c.index)for(let h=0;h<c.index.count;h++)t.push(c.index.getX(h)+d);else for(let h=0;h<f.count;h++)t.push(d+h);a.dispose()}const r=new bo;return r.setAttribute("position",new I0(o,3)),r.setAttribute("normal",new I0(s,3)),r.setAttribute("uv",new I0(n,2)),r.setIndex(o.length/3>65535?new wr(t,1):new xr(t,1)),r.computeBoundingSphere(),r}let V0=[],ia=[];function Fo(e,o,s,n,t=28){const r=new Mr(e.map(([a,c])=>new O0(a,c)),t);return r.translate(o,s,n),r}function m1(e,o,s=0){for(const n of No)if(qs(n,e,o).d<=n.hw+s)return!0;for(const n of vo)if(So(n,e,o,s))return!0;return e>t0.x0-s&&e<t0.x1+s&&o>t0.z0-s&&o<t0.z1+s}function T2(){const e=[];for(const s of No)for(const n of ml(s,s.front))e.push([zo(n)]);e.push([zo(d0(Re,-2.6,Ao+.01,-et-.3,et+.3))]);for(const{side:s,bays:n}of ya)for(const t of n)e.push([zo(d0(Re,t-Js/2-.04,t+Js/2+.04,s*(et+.25),s*(et+ga+.12)))]);e.push([zo(d0(Re,q0.a0,q0.a1,-q0.hw,q0.hw))]),e.push([zo(d0(Re,ao.a0-.01,ao.a1+.3,-1.7-.32,ao.hw+.32))]),e.push([zo(d0(K0,-1,go+1.05,-k0-.3,k0+.3))]),e.push([zo([[t0.x0,t0.z0],[t0.x1,t0.z0],[t0.x1,t0.z1],[t0.x0,t0.z1]])]);for(const s of zn)e.push([zo(s)]);e.push([zo(_r)]),e.push([zo(d0(Xa,-.4,4.55,-.6,.6))]),e.push([zo(d0(R0,-1.2,To+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([zo(o)]),e}function zo(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],n=o[o.length-1];return(s[0]!==n[0]||s[1]!==n[1])&&o.push([s[0],s[1]]),o}function rr(e,o,s){for(const n of e){if(!rs(o,s,n[0]))continue;let t=!1;for(let r=1;r<n.length;r++)rs(o,s,n[r])&&(t=!0);if(!t)return!0}return!1}function $o(e){return(o,s,n,t,r,a,c)=>{const d=(s+n)/2,f=(t+r)/2,l=e.p[0]+e.d[0]*d+e.n[0]*f,i=e.p[1]+e.d[1]*d+e.n[1]*f;o.obox(l,i,e.d[0],e.d[1],Math.abs(n-s),Math.abs(r-t),a,c)}}function I2(e,o,s,n,t,r){const a=(p,m)=>[o.p[0]+o.d[0]*p+o.n[0]*m,o.p[1]+o.d[1]*p+o.n[1]*m],c=a(s,.02),d=a(n,.02),f=a(n,r),l=a(s,r),i=t-r*.38;e.awning.quad([c[0],t,c[1]],[l[0],i,l[1]],[f[0],i,f[1]],[d[0],t,d[1]]),e.awning.quad([l[0],i,l[1]],[l[0],i-.2,l[1]],[f[0],i-.2,f[1]],[f[0],i,f[1]]);const h=$o(o);for(const p of[s+.05,n-.05])h(e.ironB,p-.01,p+.01,0,r,i-.02,i)}function G2(e,o,s,n,t){const r=$o(o),a=t/2;Yo(e,r,s,.85,n+.1,n+2.15),r(e.timberDark,s-a,s+a,0,.95,n-.12,n);for(const m of[s-a+.1,s,s+a-.1])r(e.timberDark,m-.05,m+.05,0,.85,n-.3,n-.12);r(e.timber,s-a,s+a,.88,.95,n+.95,n+1);for(let m=s-a+.04;m<=s+a-.03;m+=.12)r(e.ironB,m-.009,m+.009,.9,.92,n,n+.95);for(const m of[-1,1]){r(e.timber,s+m*a-.035,s+m*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+m*a-.009,s+m*a+.009,v-.009,v+.009,n,n+.95)}const c=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],d=n+2.55,f=c(s-a-.15,0),l=c(s+a+.15,0),i=c(s+a+.15,1.15),h=c(s-a-.15,1.15),p=Math.hypot(1.15,.42);e.roof.quadUV([h[0],d-.42,h[1]],[i[0],d-.42,i[1]],[l[0],d,l[1]],[f[0],d,f[1]],[0,0],[t+.3,0],[t+.3,p],[0,p]),e.soffit.quad([f[0],d-.05,f[1]],[l[0],d-.05,l[1]],[i[0],d-.46,i[1]],[h[0],d-.46,h[1]]),r(e.terra,s-a-.15,s+a+.15,1.08,1.15,d-.5,d-.42);for(const m of[-1,1])r(e.timberDark,s+m*(a+.05)-.05,s+m*(a+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,s+m*(a+.05)-.04,s+m*(a+.05)+.04,0,.08,d-1.1,d-.42)}function _2(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new An(e);return s.colorSpace=k1,s.anisotropy=4,o0({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Qn(e,o,s,n,t=e.pane){const r=n-.51,[a,c]=ee(o,s,0);for(const d of[-.077,.077])for(const f of[-.077,.077])Nt(e.ironB,o,s+d-.006,s+d+.006,f-.006,f+.006,r,r+.245);if(o===Re){V0.push(Fo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,c));for(const[i,h]of[[.252,.132],[.28,.084],[.345,.019]])V0.push(new Is(h,.004,6,24).rotateX(Math.PI/2).translate(a,r+i,c));const d=d0(o,s-.074,s+.074,-.074,.074);for(let i=0;i<d.length;i++){const[h,p]=d[i],[m,v]=d[(i+1)%d.length];t.quad([h,r,p],[m,r,v],[m,r+.244,v],[h,r+.244,p])}e.ironB.horizontal(d0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let f=d0(o,s-.09,s+.09,-.09,.09),l=r-.012;for(const[i,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const p=d0(o,s-i,s+i,-i,i);for(let m=0;m<4;++m){const v=(m+1)%4;e.ironB.quad([f[m][0],l,f[m][1]],[f[v][0],l,f[v][1]],[p[v][0],r-h,p[v][1]],[p[m][0],r-h,p[m][1]])}f=p,l=r-h}e.ironB.horizontal(f,l,!1)}else Nt(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);Nt(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),V0.push(Fo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,c)),o===Re?V0.push(Fo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,c)):V0.push(Fo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,c))}function ir(e,o,s,n,t,r,a,c){const d=[o.d[0]*Math.cos(a)*c+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*c+o.n[1]*Math.sin(a)],f=o.p[0]+o.d[0]*s+o.n[0]*.03,l=o.p[1]+o.d[1]*s+o.n[1]*.03,i=f+d[0]*(n/2),h=l+d[1]*(n/2),p=[d[0]*c,d[1]*c];e.timber.obox(i,h,p[0],p[1],n,.035,t,t+.06),e.timber.obox(i,h,p[0],p[1],n,.035,r-.06,r);for(const m of[-1,1])e.timber.obox(i+d[0]*m*(n/2-.025),h+d[1]*m*(n/2-.025),p[0],p[1],.05,.035,t,r);for(let m=t+.08;m<r-.08;m+=.055)e.timber.obox(i,h,p[0],p[1],n-.08,.026,m,m+.035)}function io(e,o,s,n,t,r,a,c=e.timber){o(c,s,s+.05,a,a+.035,t,r),o(c,n-.05,n,a,a+.035,t,r),o(c,s,n,a,a+.035,t,t+.06),o(c,s,n,a,a+.035,r-.06,r);for(let f=t+.08;f<r-.08;f+=.055)o(c,s+.04,n-.04,a+.005,a+.035-.004,f,f+.035)}function kn(e,o,s,n,t,r,a,c=!1){const d=n/2+.06,f=.016,l=c?-.005:.01;for(let i=s-d+.05;i<=s+d-.04;i+=.105)o(e.ironG,i-f/2,i+f/2,a-f,a,t-.02,r+.02);for(const i of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-d,s+d,a-f*1.4,a+.004,i-.012,i+.012),o(e.ironG,s-d-.01,s-d+.01,l,a,i-.01,i+.01),o(e.ironG,s+d-.01,s+d+.01,l,a,i-.01,i+.01);if(c)for(const i of[s-d,s+d])o(e.ironG,i-.008,i+.008,a-f,a,t-.02,r+.02);else for(let i=t+.2;i<r-.1;i+=.3)o(e.ironG,s-d-.008,s-d+.008,.02,a,i-.008,i+.008),o(e.ironG,s+d-.008,s+d+.008,.02,a,i-.008,i+.008);o(e.painted,s-d-.08,s+d+.08,0,a+.07,r+.03,r+.1),o(e.painted,s-d-.04,s+d+.04,0,a+.04,r+.1,r+.15),o(e.terra,s-d-.05,s+d+.05,0,a+.05,t-.1,t-.03)}let wa=[];function ai(e,o,s,n){e({obox:(r,a,c,d,f,l,i)=>wa.push([r,a,i,n])},o-.01,o+.01,0,.002,s,s+.01)}function Yo(e,o,s,n,t,r){const a=n/2;ai(o,s,t-.11,a+.08);const c=.17;o(e.glass,s-a,s+a,-.02,.006,t,r),o(e.painted,s-a-.12,s-a,0,c,t-.02,r+.12),o(e.painted,s+a,s+a+.12,0,c,t-.02,r+.12),o(e.painted,s-a-.12,s+a+.12,0,c,r,r+.12),o(e.painted,s-a-.17,s+a+.17,0,c-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-a,s+a,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-a-.14,s+a+.14,0,c+.07,t-.06,t),o(e.painted,s-a-.1,s+a+.1,0,c-.02,t-.11,t-.06)}function D2(e,o,s,n,t){const r=n/2,a=2.12,c=t()<.7?e.timber:e.timberDark;o(c,s-r,s+r,-.04,0,0,a);const d=n>1.15?2:1,f=n/d;for(let l=0;l<d;l++){const i=s-r+l*f;for(let h=0;h<3;h++){const p=.18+h*.64;o(c,i+.09,i+f-.09,0,.022,p,p+.52)}o(e.ironB,i+f*(l===0?.85:.15)-.015,i+f*(l===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,a+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,a+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,a,a+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,a+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,a+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,a+.09,a+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),ai(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function ni(e,o,s,n){o(e.painted,s-.13,s+.13,0,.03,n-.08,n+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,n+t*.028-.006,n+t*.028+.006)}function v1(e,o,s,n){o(e.painted,s-.045,s+.045,.04,.13,.12,n-.15);for(let t=.6;t<n-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,n-.22,n-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function ri(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function q2(e,o,s){const n=$o(o),t=(p,m,v=0)=>[o.p[0]+p*o.d[0]+v*o.n[0],m,o.p[1]+p*o.d[1]+v*o.n[1]],r=s?3.01:3.45,a=s?5.035:4.62,c=.1,d=-.17,f=s?.84:.76,l=s?.11:.98,i=l+f+(s?.3:.18),h=(p,m,v,g=v,b=o.H)=>{e.stucco.quadUV(t(m,g),t(p,v),t(p,b),t(m,b),[o.len-m,g],[o.len-p,v],[o.len-p,b],[o.len-m,b])};h(0,o.len,-.02,-.02,r),h(0,l,r),h(l+f,i,r),h(i+f,o.len,r);for(const p of[l,i]){const m=p+f;e.stucco.quad(t(p,r,d),t(p,r),t(p,a),t(p,a,d)),e.stucco.quad(t(m,r),t(m,r,d),t(m,a,d),t(m,a)),n(e.painted,p,m,d,.018,r-.036,r),e.painted.quad(t(p,r-.036),t(p,r-.036,.018),t(m,r-.036,.018),t(m,r-.036));const v=y=>a+4*c*y*(1-y);for(let y=0;y<12;y++){const z=p+f*y/12,k=p+f*(y+1)/12,A=v(y/12),P=v((y+1)/12);h(z,k,A,P),e.stucco.quad(t(z,A,d),t(z,A),t(k,P),t(k,P,d)),e.timberDark.quad(t(k,a-.04,d),t(z,a-.04,d),t(z,A,d),t(k,P,d))}e.glass.quad(t(m,r,d),t(p,r,d),t(p,a-.04,d),t(m,a-.04,d)),n(e.timberDark,p,m,d,-.08,a-.055,a-.024),e.timberDark.quad(t(p,a-.055,d),t(p,a-.055,-.08),t(m,a-.055,-.08),t(m,a-.055,d));for(const y of[p,m-.032])n(e.timberDark,y,y+.032,d,-.08,r,a-.055);const g=s?.385:.345,b=r+.014,x=a-.059;for(const y of[!1,!0]){const z=!s&&y&&p===l?80*Math.PI/180:0,k=Math.cos(z),A=Math.sin(z),P=y?m-.033-g*k:p+.033,S=-.073+g*A,D=(B,he,me)=>t(P+B*k+me*A,he,S-B*A+me*k),[$,,N]=D(0,0,0),te=$o({p:[$,N],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),K=y?m-.033:p+.033;for(const B of[b+.12,x-.17])n(e.ironB,K-.011,K+.011,-.092,-.052,B,B+.05);const Q=.036,de=(B,he,me,Ce)=>{te(e.timber,B,he,-.019,.019,me,Ce),e.timber.quad(D(B,me,-.019),D(B,me,.019),D(he,me,.019),D(he,me,-.019))};de(0,Q,b,x),de(g-Q,g,b,x);const ve=(b+x)/2,we=s?21:11;for(const[B,he]of[[b,b+.05],[ve-.03,ve+.03],[x-.05,x]])de(Q,g-Q,B,he);for(const B of[b+.05,ve+.03])for(let he=0;he<we;he++){const me=B+.003+he*(s?.0425:.041),Ce=Q,Ye=g-Q;e.timber.quad(D(Ye,me,.015),D(Ce,me,.015),D(Ce,me+.032,-.014),D(Ye,me+.032,-.014)),e.timberDark.quad(D(Ce,me,.015),D(Ye,me,.015),D(Ye,me+.026,-.014),D(Ce,me+.026,-.014)),e.timberDark.quad(D(Ce,me+.026,-.014),D(Ye,me+.026,-.014),D(Ye,me+.032,-.014),D(Ce,me+.032,-.014))}}}}function j2(e,o){const s=$o(o),n=(x,y,z)=>[o.p[0]+x*o.d[0]+z*o.n[0],y,o.p[1]+x*o.d[1]+z*o.n[1]],t=(x,y,z,k,A,P,S)=>{s(x,y,z,k,A,P,S),x.quad(n(y,P,k),n(y,P,A),n(z,P,A),n(z,P,k))},r=2.96,a=5.16,c=o.len-.095,d=x=>o.len-.126*x,f=(x,y,z)=>{const k=Q=>[n(0,Q,0),n(o.len,Q,0),n(d(.945),Q,.945),n(0,Q,.945)],[A,P,S,D]=k(y),[$,N,te,K]=k(z);x.quad(A,D,S,P),x.quad($,N,te,K),x.quad(S,D,K,te),x.quad(D,A,$,K),x.quad(P,S,te,N)};f(e.painted,r-.17,r-.025),f(e.terra,r-.025,r),t(e.timberDark,0,c,.77,.895,a,a+.105),t(e.painted,0,c,.79,.946,a+.105,a+.21),t(e.painted,0,c,.93,.967,a+.116,a+.139);const l=[.19,1.31,2.52,c-.19];for(const x of l){t(e.timber,x-.05,x+.05,.78,.88,r,a-.068);for(const[y,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,x-z,x+z,.763,.895,a+y,a+Math.min(0,y+.025))}const i=(x,y)=>{t(e.timber,x,y,.803,.863,r+.845,r+.89),t(e.timber,x,y,.807,.859,r+.055,r+.09);const z=Math.ceil((y-x)/.115);for(let k=1;k<z;k++){const A=x+(y-x)*k/z;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let h=0;for(const x of l)i(h,x-.05),h=x+.05;i(h,c);const p=.99,m=o.H-.09,v=a+.21,g=x=>n(x*o.len/d(p),m-.085,0),b=x=>n(x,v-.085,p);e.soffit.quad(g(0),b(0),b(d(p)),g(d(p)));for(let x=0;x<17;x++){const y=d(p)/17,z=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(x+k/6)*y,P=(x+(k+1)/6)*y,S=z(k),D=z(k+1),$=n(A*o.len/d(p),m+S,0),N=n(P*o.len/d(p),m+D,0),te=n(P,v+D,p),K=n(A,v+S,p);e.eaveClay.quad($,N,te,K);const Q=n(A,v+S-.032,p),de=n(P,v+D-.032,p);e.eaveClay.quad(de,Q,K,te),e.painted.quad(b(P),b(A),Q,de),!x&&!k&&e.painted.quad(b(A),g(A),$,K),x===16&&k===5&&e.painted.quad(g(P),b(P),te,N)}}}function W2(e,o,s){const n=$o(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),a=t/r,c=Er.some(({facade:f})=>[o.p,o.q].every(([l,i])=>f.some(([h,p])=>Math.hypot(l-h,i-p)<.001))),d=o.H>4.5;for(let f=0;f<r;f++){const l=a*(f+.5),i=s(),h=i<.62&&s()<.55;if(!c&&i<.62?(Yo(e,n,l,.8,1,2),h?(io(e,n,l-.41,l-.01,1.01,1.99,.03,e.shutterG),io(e,n,l+.01,l+.41,1.01,1.99,.03,e.shutterG)):(io(e,n,l-.98,l-.56,1.01,1.99,0,e.shutterG),io(e,n,l+.56,l+.98,1.01,1.99,0,e.shutterG))):!c&&i<.8&&(Yo(e,n,l,.5,1.45,1.95),kn(e,n,l,.5,1.45,1.95,.1)),d&&s()<.85){const p=s()<.5;ri(o.p,o.q)||(Yo(e,n,l,.8,3.55,4.75),p?(io(e,n,l-.98,l-.56,3.56,4.74,0,e.shutterG),io(e,n,l+.56,l+.98,3.56,4.74,0,e.shutterG)):(io(e,n,l-.41,l-.01,3.56,4.74,.03,e.timber),io(e,n,l+.01,l+.41,3.56,4.74,.03,e.timber)))}s()<.3&&ni(e,n,l+.9,.3)}t>3&&s()<.6&&v1(e,n,t-.25,o.H)}function C2(e,o,s,n,t){e.stucco.obox(o,s,1,0,.6,.48,n,n+t),e.painted.obox(o,s,1,0,.7,.58,n+t,n+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,n+t+.06,n+t+.3);e.terra.obox(o,s,1,0,.8,.66,n+t+.3,n+t+.36),e.roof.obox(o,s,1,0,.74,.6,n+t+.36,n+t+.44)}function L2(e,o,s,n){Yo(e,o,s,.85,n+.1,n+2.15),o(e.painted,s-.85,s+.85,0,.55,n-.1,n),o(e.ironB,s-.85,s+.85,.5,.54,n+.92,n+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,n,n+.93);o(e.ironB,s-.86,s-.84,0,.54,n+.92,n+.96),o(e.ironB,s+.84,s+.86,0,.54,n+.92,n+.96)}function R2(e,o,s,n,t,r){o(e.ironB,s-.015,s+.015,0,.26,n+.33,n+.36),o(e.ironB,s-.04,s+.04,0,.02,n+.2,n+.42),o(e.lantern,s-.07,s+.07,.17,.31,n,n+.28),o(e.ironB,s-.095,s+.095,.145,.335,n+.28,n+.33),o(e.ironB,s-.05,s+.05,.19,.29,n+.33,n+.38),o(e.ironB,s-.08,s+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*s+r.n[0]*.24,c=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:a,y:n+.14,z:c,hanging:!1})}function F2(e,o,s,n,t,r){const{at:a,y:c}=un.lamp,d=c-.12,f=c+.27,l=$o(o),i=(P,S,D)=>[o.p[0]+o.d[0]*(a+P)+o.n[0]*S,D,o.p[1]+o.d[1]*(a+P)+o.n[1]*S],[h,,p]=i(0,r,d);l(e.ironB,a-.05,a+.05,0,.025,d-.32,d-.035),l(e.ironB,a-.014,a+.014,.022,r+.012,d-.109,d-.085);const m=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,S])=>new L(...i(0,P,d+S)));V0.push(new xa(new Ws(m),24,.011,6,!1)),V0.push(Fo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,d-.104,p));const v=new Vt,g=(P,S)=>[i(-P,r-P,S),i(P,r-P,S),i(P,r+P,S),i(-P,r+P,S)],b=g(.079,d),x=g(.142,f),y=g(.167,f+.03),z=g(.063,f+.164);for(let P=0;P<4;P++){const S=(P+1)%4;v.quad(b[P],b[S],x[S],x[P]),e.ironB.quad(y[P],y[S],z[S],z[P]);const D=new Fi(new L(...b[P]),new L(...x[P]));V0.push(new xa(D,1,.012,6,!1))}for(const[P,S,D]of[[.092,d-.026,d],[.17,f,f+.03],[.066,f+.164,f+.195]])l(e.ironB,a-P,a+P,r-P,r+P,S,D);V0.push(Fo([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,f+.195,p));const k=new Jt(v.build(),o0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new Jt(Fo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,d,p,12),n.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:h,y:d+.11,z:p,hanging:!1})}const N2=Hi.fronts.filter(e=>e.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(e.id));function g1({p:e,q:o}){return e[0]===-174.06&&e[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function cr(e){return e.p[0]===-184.28&&e.p[1]===9.32&&e.q[0]===-187.71&&e.q[1]===11.38}function ii(e,o,s,n){const t=(r,a)=>new L(e.p[0]+e.d[0]*(o+r)+e.n[0]*n,s+a,e.p[1]+e.d[1]*(o+r)+e.n[1]*n);for(const r of[-1,1]){const a=t(.049*r,0),c=new Ws([t(0,-.094),a,t(0,.094)]);V0.push(new xa(c,2,.008,6,!1))}}function ci(e){return e.p[0]===-191.19&&e.p[1]===14.76&&e.q[0]===-193.54&&e.q[1]===16.05}function V2(e,o,s){const n=Zo,t=n+2.035,r=.6,a=.495,c=.58,d=(l,i,h)=>[o.p[0]+l*o.d[0]+i*o.n[0],h,o.p[1]+l*o.d[1]+i*o.n[1]],f=(l,i,h,p,m)=>e.painted.quad(d(l,h,m),d(l,p,m),d(i,p,m),d(i,h,m));f(o.len/2-.85,o.len/2+.85,0,.55,3.2);for(const l of[.4,2.3]){const i=Math.min(Math.max(l,r),o.len-r);s(e.timberDark,i-a,i+a,-.006,.028,n,t);for(const p of[-1,1]){const m=i+p*a*.5;io(e,s,m-a*.5+.004,m+a*.5-.004,n+.024,t-.018,.026,e.timberDark),s(e.timberDark,m-.242,m+.242,.058,.069,n+.87,n+.928);const v=i+p*(a+c)*.5;s(e.painted,v-.0425,v+.0425,-.006,.11,n,t+.075)}s(e.painted,i-c,i+c,-.006,.132,n,n+.025);const h=p=>t-.105*((p-i)/a)**2;for(let p=0;p<16;p++){const m=i-a+p*a/8,v=m+a/8,g=h(m),b=h(v);e.painted.quad(d(v,.11,b),d(m,.11,g),d(m,.11,t+.075),d(v,.11,t+.075)),e.painted.quad(d(v,.11,b),d(v,0,b),d(m,0,g),d(m,.11,g))}s(e.painted,i-c,i+c,-.006,.145,t+.075,t+.115),f(i-c,i+c,.11,.145,t+.075)}}function $2(e,o,s,n){const t=o.p[0]===-189.03&&o.p[1]===12.63&&o.q[0]===-191.57&&o.q[1]===14.07,r=ci(o);if(!t&&!r)return;const a=3.4,c=5.45;s(e.timberDark,n-.424,n+.424,.016,.039,a,c);for(const l of[-1,1]){const i=n+l*.212;io(e,s,i-.206,i+.206,a+.008,c-.006,.038,e.timberDark),s(e.timberDark,i-.204,i+.204,.071,.081,a+1.29,a+1.35)}if(r){s(e.timberDark,n-.863,n+.863,.488,.554,4.211,4.279),s(e.timberDark,n-.85,n+.85,.536,.563,3.261,3.302);for(const l of[-.85,.85])s(e.timberDark,n+l-.021,n+l+.021,0,.488,4.211,4.279);return}const d=(l,i,h)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*h,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*h],f=l=>c-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),h=.85*((l+1)/13-.5),p=f(i),m=f(h);e.painted.quad(d(h,m,.17),d(i,p,.17),d(i,c,.17),d(h,c,.17)),e.painted.quad(d(h,m,.17),d(h,m,0),d(i,p,0),d(i,p,.17))}s(e.painted,n-.6,n+.6,0,.242,c+.105,c+.156),s(e.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)ii(o,n-.91+l*.12,3.755,.91)}function U2(e,o){const s=ls.awnings.find(i=>i.id==="np-awning-blue-stripes"),n=$o(o),t=o.len/2,r=o.len*75/328,a=(i,h,p)=>[o.p[0]+o.d[0]*i+o.n[0]*h,p,o.p[1]+o.d[1]*i+o.n[1]*h],c=Zo,d=c+s.height+s.drop,f=d+.17,l=Math.min(o.H-.35,5.54);for(const[i,h]of[[c,d-.44],[f,l]]){n(e.timberDark,t-r,t+r,-.01,.024,i,h+.105);for(let v=0;v<4;v++){const g=t-r+v*r/2;io(e,n,g+.005,g+r/2-.005,i,h,.022)}for(const v of[-1,1]){const g=t+v*(r+.105);n(e.painted,g-.105,g+.105,-.01,.155,i,h+.12)}const p=r+.21,m=v=>h+.095*(1-((v-t)/p)**2);for(let v=0;v<16;v++){const g=t-p+v*p/8,b=g+p/8,x=m(g),y=m(b),z=e.painted;z.quad(a(b,.16,y),a(g,.16,x),a(g,.16,x+.15),a(b,.16,y+.15)),z.quad(a(b,.16,y),a(b,0,y),a(g,0,x),a(g,.16,x)),z.quad(a(b,.21,y+.15),a(g,.21,x+.15),a(g,.21,x+.2),a(b,.21,y+.2)),z.quad(a(b,.21,y+.2),a(g,.21,x+.2),a(g,0,x+.2),a(b,0,y+.2)),z.quad(a(b,.21,y+.15),a(b,.16,y+.15),a(g,.16,x+.15),a(g,.21,x+.15))}for(const v of[-1,1]){const g=t+v*p;n(e.painted,g-.006,g+.006,0,.21,h,h+.2)}}n(e.painted,t-r-.26,t+r+.26,-.01,.275,f-.1,f);for(const i of[f+.06,f+.76]){n(e.ironB,t-r-.08,t+r+.08,.215,.242,i,i+.026);for(const h of[-1,1]){const p=t+h*(r+.07);n(e.ironB,p-.012,p+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const h=t+i*r/8;n(e.ironB,h-.009,h+.009,.219,.237,f,f+.78),i%2===0&&Math.abs(i)<8&&ii(o,h,f+.39,.228)}}function B2(e){const o=ls.arches.find(z=>z.id==="np-alley-arch"),[s,n]=o.from,[t,r]=o.to,a=Math.hypot(t-s,r-n),c=a/2,d=o.depth/2,f=(t-s)/a,l=(r-n)/a,i=(c*c+o.rise*o.rise)/(2*o.rise),h=z=>o.height+o.rise-i+Math.sqrt(i*i-z*z),p=(f*(-184.11-t)+l*(4.2-r))/(-l*(-184.11-t)+f*(4.2-r)),m=z=>Math.max(-d,(z-c+.002)/p),v=(z,k,A)=>[s+f*(z+c)-l*k,A,n+l*(z+c)+f*k],g=e.painted,b=z=>[v(z,m(z),h(z)),v(z,d,h(z)),v(z,d,h(z)-.04),v(z,m(z),h(z)-.04)],x=Array.from({length:33},(z,k)=>a*k/32-c);x.push(c-.002-d*p),x.sort((z,k)=>z-k);let y=b(-c);g.quad(y[3],y[2],y[1],y[0]);for(const z of x.slice(1)){const k=b(z);for(let A=0;A<4;A++){const P=(A+1)%4;g.quad(y[A],y[P],k[P],k[A])}y=k}g.quad(y[0],y[1],y[2],y[3]);for(const z of[-1,1]){const k=z*(c-.05),A=.037,P=[[-A,-A],[-A,A],[A,A],[A,-A]],S=P.map(([$,N])=>v(k+$,N,-.03)),D=P.map(([$,N])=>v(k+$,N,h(k+$)-.035));for(let $=0;$<4;$++){const N=($+1)%4;g.quad(S[$],S[N],D[N],D[$])}g.quad(D[0],D[1],D[2],D[3])}}function lr(e,o=!1){const s=o?"np-awning-blue-stripes":"np-awning-grey",n=ls.awnings.find(b=>b.id===s),[t,r]=n.wall,a=Math.hypot(r[0]-t[0],r[1]-t[1]),c=[(r[0]-t[0])/a,(r[1]-t[1])/a],d=n.out,f=$o({p:t,d:c,n:d}),l=o?n.depth:Math.min(1.85,n.depth),i=(o?Zo:1.22-.82)+n.height+n.drop,h=i-n.drop*l/n.depth,p=new Vt,m=(b,x,y)=>[t[0]+c[0]*b+d[0]*x,y,t[1]+c[1]*b+d[1]*x],v=m(0,l,h),g=m(a,l,h);p.quad(v,g,m(a,0,i),m(0,0,i)),p.quad(m(0,l,h-.22),m(a,l,h-.22),g,v),f(e.painted,0,a,-.018,.065,i-.055,i+.028),f(e.painted,0,a,l-.072,l+.008,h-.04,h+.02);for(const b of[.06,a-.06])f(e.ironB,b-.014,b+.014,-.01,.046,h-.04,i),f(e.ironB,b-.014,b+.014,.045,l-.06,h-.035,h-.008);return p}function O2(e,o,s){const[n,t]=ls.awnings.find(f=>f.id==="np-awning-grey").wall,r=((n[0]+t[0])*.5-o.p[0])*o.d[0]+((n[1]+t[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-t[0],n[1]-t[1])*.3,c=Ba,d=c+2.21;s(e.glass,r-a,r+a,-.01,.012,c,d),s(e.timberDark,r-.028,r+.028,.008,.052,c,d),s(e.timberDark,r-a,r+a,.008,.05,c,c+.095),s(e.timberDark,r-a,r+a,.008,.05,d-.074,d),s(e.painted,r-a-.08,r+a+.08,-.008,.135,c,c+.031),s(e.painted,r-a-.08,r+a+.08,-.008,.118,d,d+.093);for(const f of[-1,1]){const l=r+f*a;s(e.timberDark,l-.04,l+.04,-.008,.077,c+.03,d);const i=l+f*.23;s(e.timberDark,i-.184,i+.184,-.008,.023,c+.05,d-.02),io(e,s,i-.184,i+.184,c+.05,d-.02,.022);for(const h of[c+.26,d-.26])s(e.ironB,l-.054,l+.054,.036,.086,h,h+.047)}}function H2(e,o,s,n,t){const r=a=>{const c=a.map(([p,m,v])=>{const g=(b,x)=>[o.p[0]+o.d[0]*(s+b)+o.n[0]*x,p,o.p[1]+o.d[1]*(s+b)+o.n[1]*x];return[g(m,v),g(-m,v),g(-m,-.008),g(m,-.008)]}),d=e.painted,[f,l,i,h]=c[0];d.quad(h,i,l,f);for(let p=1;p<c.length;p++){const m=c[p-1],v=c[p];for(let g=0;g<3;g++)d.quad(m[g],m[g+1],v[g+1],v[g])}d.quad(...c[c.length-1])};r([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),r([[t+.17,.59,.108],[t+.29,.59,.108],[t+.34,.71,.285],[t+.39,.71,.285],[t+.42,.6,.165],[t+.6,.43,.085]])}function Y2(e,o,s,n){const t=$o(o),r=o.len;if(r<1.4)return;const a=(o.p[0]+o.q[0])/2,c=(o.p[1]+o.q[1])/2,d=N2.some(({box:[h,p,m,v],facing:g})=>a>=h&&a<=m&&c>=p&&c<=v&&g[0]*o.n[0]+g[1]*o.n[1]>.5),f=Math.max(1,Math.floor((r-.6)/2.5)),l=r/f,i=o.H>4.5;for(let h=0;h<f;h++){const p=l*(h+.5),m=g1(o),v=h===0&&m?3.62:3.4,g=ci(o),b=m&&h===0||g?ho([...Object.values(e).map(z=>z.idx),wa,V0]):void 0,x=s();if(x<.42?(Yo(e,t,p,.95,.85,1.95),s()<.6&&(io(e,t,p-.46,p-.01,.86,1.94,.008),io(e,t,p+.01,p+.46,.86,1.94,.008)),kn(e,t,p,.95,.85,1.95,.26),s()<.5&&ni(e,t,p+.85,.32)):x<.62?D2(e,t,p,s()<.5?1:1.4,s):x<.78&&(Yo(e,t,p,.6,1.25,1.85),kn(e,t,p,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&s()<.6&&!d&&!g){const z=Math.min(1,l*.42);I2(e,o,p-z,p+z,2.45,1.15)}b&&(b(),g?V2(e,o,t):O2(e,o,t));const y=m?ho([...Object.values(e).map(z=>z.idx),wa,V0]):void 0;if(i&&o.kind==="pool"&&s()<.5)d?Yo(e,t,p,.85,v,5.45):G2(e,o,p,3.3,Math.min(1.9,l*.8));else if(i){const z=s();if(z<.55){Yo(e,t,p,.9,3.55,4.85);const k=hr(s)*1.3+.15,A=hr(s)*1.3+.15;ir(e,o,p-.58,.46,3.55,4.85,Math.PI-k,1),ir(e,o,p+.58,.46,3.55,4.85,A,1)}else z<.75?d?Yo(e,t,p,.85,v,5.45):L2(e,t,p,3.3):z<.85&&(Yo(e,t,p,.9,3.55,4.85),io(e,t,p-.46,p-.01,3.56,4.84,.06),io(e,t,p+.01,p+.46,3.56,4.84,.06))}if(y==null||y(),i&&m&&h!==1){const z=h===0?r*39/355:.75,k=v+1.24;Yo(e,t,p,z*2,v,k);for(const A of[-1,1])if(h===0){for(const S of[0,1]){const D=p+A*(S*z/2+.006),$=p+A*((S+1)*z/2-.006);io(e,t,Math.min(D,$),Math.max(D,$),v+.012,k-.005,.026,e.timberDark)}const P=p+A*z;t(e.timberDark,Math.min(p,P),Math.max(p,P),.056,.071,v+.58,v+.64)}else{const P=p+A*(z+.12),S=P+A*.32;t(e.timberDark,Math.min(P,S),Math.max(P,S),-.005,.012,v,k),io(e,t,Math.min(P,S),Math.max(P,S),v,k,.012,e.timberDark)}h===2&&H2(e,o,p,v,k)}i&&o.kind==="pool"&&$2(e,o,t,p),h%3===1&&s()<.7&&R2(e,t,Math.min(r-.3,p+l*.5),2.25,n,o)}r>3&&s()<.75&&v1(e,t,.25,o.H),r>7&&s()<.5&&v1(e,t,r-.25,o.H)}function hr(e){return e()}function fr(e,o){const s=$o(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Sa(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,a=o.H-.06,c=(m,v)=>[o.p[0]+o.d[0]*m+o.n[0]*v,o.p[1]+o.d[1]*m+o.n[1]*v],d=c(-.05,.55),f=c(o.len+.05,.55),l=c(o.len+.05,-t),i=c(-.05,-t),h=Math.hypot(.55+t,r);e.roof.quadUV([d[0],a,d[1]],[f[0],a,f[1]],[l[0],a+r,l[1]],[i[0],a+r,i[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([f[0],a-.05,f[1]],[d[0],a-.05,d[1]],[i[0],a+r-.05,i[1]],[l[0],a+r-.05,l[1]]),e.soffit.quad([d[0],a-.05,d[1]],[f[0],a-.05,f[1]],[l[0],a+r-.05,l[1]],[i[0],a+r-.05,i[1]]);const p=$o(o);for(let m=.18;m<o.len-.1;m+=.5)p(e.timberDark,m-.04,m+.04,0,.55-.12,a-.13,a-.05);p(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),p(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[m,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const b=new Po(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(m+o.d[0]*g-o.n[0]*.028,a+.018,v+o.d[1]*g-o.n[1]*.028),ia.push(b)}}p(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,a+r),p(e.terra,-.06,o.len+.06,-t-.12,-t+.1,a+r-.02,a+r+.07),p(e.terra,-.06,o.len+.06,-t-.08,-t+.06,a+r+.07,a+r+.12);for(const m of[-.05,o.len+.05]){const v=c(m,.55),g=c(m,-t);e.stucco.quad([v[0],a-.05,v[1]],[g[0],a-.05,g[1]],[g[0],a+r-.03,g[1]],[v[0],a-.03,v[1]]),e.stucco.quad([v[0],a-.03,v[1]],[g[0],a+r-.03,g[1]],[g[0],a-.05,g[1]],[v[0],a-.05,v[1]])}}function Rs(e,o,s,n,t,r,a,c,d=r){const f=new as;f.moveTo(-s,n),f.lineTo(-r,n),f.lineTo(-r,a),f.absellipse(0,a,r,d,Math.PI,0,!0),f.lineTo(r,n),f.lineTo(s,n),f.lineTo(s,t),f.lineTo(-s,t),f.lineTo(-s,n);const l=new ms(f,{depth:c,bevelEnabled:!1,curveSegments:28}),[i,h]=ee(e,o,0),p=new B0().makeBasis(new L(e.az,0,-e.ax),new L(0,1,0),new L(e.ax,0,e.az));return p.setPosition(i,0,h),l.applyMatrix4(p),l}function Nt(e,o,s,n,t,r,a,c){const[d,f]=ee(o,(s+n)/2,(t+r)/2);e.obox(d,f,o.ax,o.az,n-s,r-t,a,c)}function X2(e){const o=new Vt,s=new jo;s.name="architecture";const n=new Vt,t={stucco:new Vt,painted:new Vt,glass:new Vt,timber:new Vt,timberDark:new Vt,ironG:new Vt,ironB:new Vt,terra:new Vt,eaveClay:new Vt,roof:new Vt,lantern:new Vt,ceramic:new Vt,rubber:new Vt,soffit:new Vt,pane:new Vt,awning:new Vt,shutterG:new Vt,coir:new Vt,hose:new Vt},r=[],a=[],c=[],d=[],f=b0(T0.origin,T0.along),l=[];V0=[],ia=[],wa=[];const i=T2();for(const H of lc)i.push([zo(H)]);const h=Nn.filter(H=>!H.passage||H.passage==="Calle Elena covered walkway").map(H=>[zo(H.ring),...H.holes.map(zo)]);let p=[];try{p=q1.difference(q1.union(h[0],...h.slice(1)),...i)}catch(H){console.warn("pilot: clipping failed",H),p=h.map(ne=>ne)}const m=(H,ne)=>{for(const ue of Nn)if(rs(H,ne,ue.ring)){const xe=gs(ue.id)/4294967296;return ue.floors>=2?5.75+xe*.5:ue.floors===1?3.15+xe*.3:2.6}return 5.9};for(const H of p){const ne=H[0];if(Math.abs(mn(ne))<1.5)continue;let ue=0,xe=0;for(const Fe of ne)ue+=Fe[0],xe+=Fe[1];ue/=ne.length,xe/=ne.length;let _e=m(ue,xe);if(!rs(ue,xe,ne)){const Fe=ne[0],X=ne[1];_e=m((Fe[0]+X[0])/2+.01,(Fe[1]+X[1])/2+.01)}t.stucco.seed=gs(String(ue.toFixed(1)))%997/997;const ge=Te(gs(ue.toFixed(1)+"/"+xe.toFixed(1)))()<.62,Pe=H.map((Fe,X)=>{const ie=Fe.slice(0,-1),be=mn(ie);return(X===0?be>0:be<0)?ie:ie.slice().reverse()});for(const Fe of Pe)for(let X=0;X<Fe.length;X++){const ie=Fe[X],be=Fe[(X+1)%Fe.length],Oe=be[0]-ie[0],lt=be[1]-ie[1],je=Math.hypot(Oe,lt);if(je<.05)continue;const st=[Oe/je,lt/je],Ge=[st[1],-st[0]],[De,Xe]=gt(oo,(ie[0]+be[0])/2,(ie[1]+be[1])/2),Tt=De>-2&&De<32&&Math.abs(Xe)<12?n:t.stucco,Dt=ri(ie,be);Dt?q2(t,{p:ie,d:st,n:Ge,len:je,H:_e},Dt==="loggia"):Tt.quad([be[0],-.02,be[1]],[ie[0],-.02,ie[1]],[ie[0],_e,ie[1]],[be[0],_e,be[1]],0,-.02);const se=(ie[0]+be[0])/2+Ge[0]*.5,Se=(ie[1]+be[1])/2+Ge[1]*.5;if(hc(se,Se))continue;let ze="back";for(const Le of No)qs(Le,se,Se).d<Le.front+.6&&(ze="lane");se>t0.x0&&se<t0.x1&&Se>t0.z0&&Se<t0.z1&&(ze="pool");{const Le=Se>68?h1:l1,ke=Le[0]-se,ht=Le[1]-Se,ot=Math.hypot(ke,ht);ze==="back"&&ot<30&&(ke*Ge[0]+ht*Ge[1])/ot>.55&&je>2.5&&(ze="pool")}const ye=So(vo[0],se,Se,.6)||So(vo[1],se,Se,.8)||So(vo[3],se,Se,.8);ye&&(ze="back");const Ne=ec(se,Se)?ho([...Object.values(t).map(Le=>Le.idx),V0,ia,a,wa]):void 0,Ve={p:ie,q:be,d:st,n:Ge,len:je,H:_e,kind:ze};let Ue=.2;{const Le=(ie[0]+be[0])/2,ke=(ie[1]+be[1])/2;for(;Ue<8&&rs(Le-Ge[0]*Ue,ke-Ge[1]*Ue,ne);)Ue+=.2}if(ze==="back"&&!ye&&Fe===Pe[0]&&je>2.4){const Le=(ie[0]+be[0])/2+Ge[0]*1.6,ke=(ie[1]+be[1])/2+Ge[1]*1.6;let ot=Le>_a.x0-12&&Le<_a.x1+12&&ke>_a.z0-12&&ke<_a.z1+12&&!rr(p,Le,ke);for(const zt of vo)So(zt,Le,ke,.6)&&(ot=!1);ot&&W2(t,Ve,Te(gs("b"+ie[0].toFixed(2)+","+ie[1].toFixed(2))))}if(cr(Ve))U2(t,Ve),c.push({p:ie,q:be,n:Ge,top:Math.min(_e,3.2)});else if(ze==="lane"||ze==="pool"){const Le=Te(gs(ie[0].toFixed(2)+","+ie[1].toFixed(2)));Y2(t,Ve,Le,a),Le()<.35&&je>2&&c.push({p:ie,q:be,n:Ge,top:Math.min(_e,3.2),shadeHost:g1(Ve)})}X<0||Fe!==Pe[0]||(g1(Ve)||cr(Ve)?fr(t,Ve):ge||ze==="lane"||ze==="pool"?je>.8&&Sa(t,Ve,Ue/2-.05):Dt==="loggia"?j2(t,Ve):je>.3&&fr(t,Ve)),Ne==null||Ne()}if(ge&&Math.abs(mn(ne))>28&&rs(ue,xe,ne)){const Fe=Te(gs("ch"+ue.toFixed(1))),X=ue+(Fe()-.5)*1.5,ie=xe+(Fe()-.5)*1.5;rs(X,ie,ne)&&C2(t,X,ie,_e-.1,1.7+Fe()*.5)}try{t.painted.horizontal(Pe[0],_e,!0,void 0,Pe.slice(1))}catch{}}const v=Re,g=6.15,b=Ao;t.painted.horizontal(d0(v,0,b,-et-.26,et+.26),cs,!1),Nt(t.stucco,v,0,b,-et-.3,et+.3,cs,g);const{risers:x,rampLength:y,rampAcross:z}=U0.level,k=(H,ne,ue,xe)=>{const _e=d0(v,H,ne,ue,xe);for(let ge=0;ge<4;ge++){const[Pe,Fe]=_e[ge],[X,ie]=_e[(ge+1)%4];t.terra.quad([Pe,0,Fe],[Pe,He,Fe],[X,He,ie],[X,0,ie])}t.terra.horizontal(_e,0,!1)};k(x[2]+.04,b,-et,z[0]),k(U0.level.rampLength,b,z[0],et),k(q0.a0,q0.a1,-q0.hw,q0.hw);const A=He/x.length;for(let H=0;H<2;H++){const ne=x[H];Nt(t.painted,v,ne,x[H+1],-et,z[0],0,(H+1)*A-.03),Nt(t.terra,v,ne+.04,x[H+1],-et,z[0],(H+1)*A-.03,(H+1)*A),Nt(t.painted,v,ne,ne+.04,-et,z[0],(H+1)*A-.03,(H+1)*A+.004)}Nt(t.painted,v,x[2],x[2]+.04,-et,z[0],0,He+.004);{const H=z[0],ne=et,ue=ee(v,0,H),xe=ee(v,0,ne),_e=ee(v,y,H),ge=ee(v,y,ne);t.rubber.quad([ue[0],0,ue[1]],[xe[0],0,xe[1]],[xe[0],.005,xe[1]],[ue[0],.005,ue[1]]),t.rubber.quad([ue[0],.005,ue[1]],[xe[0],.005,xe[1]],[ge[0],He,ge[1]],[_e[0],He,_e[1]]),t.painted.quad([ue[0],0,ue[1]],[_e[0],0,_e[1]],[_e[0],He,_e[1]],[ue[0],.005,ue[1]])}const P=[],S=et-.05;P.push(Rs(v,-.3,et+.3,0,g,S,1.72,.3,S*si)),P.push(Rs(v,b-.3,et+.3,He-.01,g,1.15,He+1.42,.32));const D=new Set(P),$=(H,ne)=>{const ue=H.map(([xe,_e])=>ee(v,xe,_e));t.painted.horizontal(ue,ne,!1),t.painted.horizontal(ue,ne+.08);for(let xe=0;xe<ue.length;xe++){const[_e,ge]=ue[xe],[Pe,Fe]=ue[(xe+1)%ue.length];t.painted.quad([Pe,ne,Fe],[_e,ne,ge],[_e,ne+.08,ge],[Pe,ne+.08,Fe])}};for(const H of[-1,1]){const ne=et+.004,ue=q0.hw+.004,xe=[[b-.36,1.11],[b+.08,1.11],[b+.08,ue],[b+.016,ue],[b+.016,1.154],[b-.296,1.154],[b-.296,ne],[b-.36,ne]];H<0&&xe.reverse(),$(xe.map(([_e,ge])=>[_e,ge*H]),He+1.37)}$([[-.36,-et-.3],[-.28,-et-.296],[-.28,-et+.046],[-.36,-et+.05]],1.67);const N=q0;Nt(t.stucco,v,N.a0,N.a1+.3,-N.hw-.3,-N.hw,0,3.4);const te=(H,ne,ue,xe,_e,ge,Pe)=>{const Fe=_e>0?Math.min(ue,N.a1-.205):ue;Nt(H,v,ne,Fe,N.hw-_e,N.hw-xe,ge,Pe),ge>0&&H.horizontal(d0(v,ne,Fe,N.hw-_e,N.hw-xe),ge,!1)},K=.165;te(t.stucco,N.a0,N.a1+.3,-.3,-K,0,3.4);let Q=N.a0;for(const[H,ne,ue,xe]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const _e=H-ne,ge=H+ne;te(t.stucco,Q,_e,-K,0,0,3.4),te(t.terra,_e,ge,-K,0,0,He+.04);const Pe=new as;Pe.moveTo(-ne,ue),Pe.quadraticCurveTo(0,ue+2*xe,ne,ue),Pe.lineTo(ne,3.4),Pe.lineTo(-ne,3.4),Pe.closePath();const Fe=new ms(Pe,{depth:K,bevelEnabled:!1,curveSegments:16}),[X,ie]=ee(v,H,N.hw);Fe.applyMatrix4(new B0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(X,0,ie)),P.push(Fe);for(let be=0;be<8;be++){const Oe=1.38+.084*be;te(t.ceramic,H-.04,H+.04,-K,-K+.012,Oe,Oe+.081)}Q=ge}te(t.painted,11.4,12.16,0,.07,2.52,2.63),te(t.painted,11.36,12.17,0,.1,2.63,2.68),te(t.stucco,Q,12.33,-K,0,0,3.4),te(t.stucco,12.71,N.a1+.3,-K,0,0,3.4),te(t.stucco,12.33,12.71,-K,0,0,.82),te(t.stucco,12.33,12.71,-K,0,2.46,3.4),te(t.timberDark,12.33,12.71,-K,-.12,.82,2.46),kn(t,te,12.52,.38,.85,2.43,.095,!0);const de=Ea.opening/2+Ea.pierWidth/2,ve=.075,we=de-Ea.pierWidth/2,B=(we+ve)/2,he=He+2,me=he-He-.06,Ce=me/2,Ye=N.a1;for(const H of[-de,0,de]){const ne=H===0?ve:Ea.pierWidth/2;Nt(t.painted,v,Ye-.13,Ye+.13,H-ne,H+ne,He,he),Nt(t.painted,v,Ye-.17,Ye+.17,H-ne-.04,H+ne+.04,he-.055,he)}const qt=(H,ne,ue,xe,_e,ge)=>{const Pe=Fe=>{const X=Math.abs(Fe),ie=X<xe?X/xe:1+(X-xe)/(ue-xe);return _e+ge*(.74-.26*Math.cos(ie*Math.PI))};for(const Fe of[!1,!0]){const X=new as,ie=Fe?.36:.28;X.moveTo(-ue,Fe?Pe(-ue)-.044:_e);for(let je=1;je<=24;je++){const st=ue*(je/12-1);X.lineTo(st,Fe?Pe(st)-.044:_e)}for(let je=24;je>=0;je--){const st=ue*(je/12-1);X.lineTo(st,Pe(st)-(Fe?0:.044))}X.closePath();const be=new ms(X,{depth:ie,bevelEnabled:!1}),[Oe,lt]=ee(v,H-ie/2,ne);be.applyMatrix4(new B0().makeBasis(new L(-v.cx,0,-v.cz),new L(0,1,0),new L(v.ax,0,v.az)).setPosition(Oe,0,lt)),P.push(be)}};qt(Ye,0,N.hw,B,he,.16);for(const H of[-1,1]){const ne=H*B,ue=(we-ve)/2,xe=ne-.0425,_e=ne+.0425,ge=he+.014;Nt(t.ironB,v,Ye-.151,Ye-.138,xe,_e,ge,ge+.08),t.ironB.horizontal(d0(v,Ye-.151,Ye-.138,xe,_e),ge,!1);const Pe=(ie,be,Oe,lt)=>Nt(t.ironB,v,Ye-be,Ye+be,ne+ie-be,ne+ie+be,He+Oe,He+lt);for(const ie of[-1,1]){Pe(ie*(ue-.02),.019,.05,me);const be=ie*(ue-.02)*.63;Pe(be,.011,.05,Ce-.042),Pe(be,.011,Ce+.042,me);const[Oe,lt]=ee(v,Ye,ne+be),je=new Is(.045,.01,6,16);je.rotateY(Math.atan2(-v.cz,v.cx)).translate(Oe,He+Ce,lt),V0.push(je),Pe(ie*(ue-.02)*.31,.009,.05,me);for(const st of[-1,1]){const Ge=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([De,Xe])=>{const[Tt,Dt]=ee(v,Ye,ne+ie*De);return new L(Tt,He+Ce+st*Xe,Dt)});V0.push(new xa(new Ws(Ge),14,.007,5,!1))}}Pe(0,.01,.05,me);const Fe=ne+H*(ue-.02),X=ne-H*(ue-.055);Nt(t.ironB,v,Ye-.041,Ye+.029,X-.05,X+.05,He+Ce-.15,He+Ce+.025);for(const ie of[.17,me-.405]){Nt(t.ironB,v,Ye-.031,Ye+.031,Fe-.049,Fe+.049,He+ie,He+ie+.045);const[be,Oe]=ee(v,Ye-.028,Fe);V0.push(Fo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],be,He+ie-.02,Oe,10))}for(const ie of[.05,me-.045])Nt(t.ironB,v,Ye-.034,Ye+.034,ne-ue,ne+ue,He+ie,He+ie+.045)}const Je=ao,r0=He+2.25;for(const H of[-1,1]){const ne=(_e,ge,Pe,Fe,X,ie,be)=>Nt(_e,v,ge,Pe,H>0?Fe:-X,H>0?X:-Fe,ie,be);ne(t.stucco,Je.a0,Je.a1+.3,Je.hw,Je.hw+.3,0,r0),ne(t.painted,Je.a0,Je.a1+.3,Je.hw-.04,Je.hw+.34,r0,r0+.07),ne(t.painted,Je.a0+.3,Je.a1-.3,Je.path,Je.path+.1,He,He+.16);const ue=ee(v,H>0?Je.a0+.4:Je.a1-.4,H*Je.hw),xe=ee(v,H>0?Je.a1-.4:Je.a0+.4,H*Je.hw);c.push({p:ue,q:xe,n:[-v.cx*H,-v.cz*H],top:r0+.05});for(let _e=Je.a0+.6;_e<Je.a1-.4;_e+=.6){const[ge,Pe]=ee(v,_e,H*(Je.path+Je.hw)/2+H*.05);d.push({x:ge,z:Pe,nx:v.cx*H,nz:v.cz*H,width:Je.hw-Je.path-.12,lane:"garden",s:_e})}}for(const H of[-1,1]){const ne=(_e,ge,Pe,Fe,X,ie,be)=>Nt(_e,v,ge,Pe,H>0?Fe:-X,H>0?X:-Fe,ie,be);ne(t.stucco,N.a0,N.a1+.3,N.hw,N.hw+.3,3.4,6.14),ne(t.painted,N.a0,N.a1+.32,N.hw-.025,N.hw+.32,6.14,6.22),ne(t.stucco,N.a1+.1,N.a1+.3,N.hw+.3,Je.hw,0,6.14),ne(t.painted,N.a1+.08,N.a1+.32,N.hw+.32,Je.hw,6.14,6.22),ne(t.stucco,Je.a0,Je.a1+.3,Je.hw,Je.hw+.3,r0+.07,6.14),ne(t.painted,Je.a0,Je.a1+.3,Je.hw-.025,Je.hw+.32,6.14,6.22);const ue=N.a1-(H>0?.98:1.38),xe=H>0?3.63:3.82;ne(t.timberDark,ue-.44,ue+.44,N.hw-.055,N.hw,xe,5.25);for(let _e=0;_e<2;_e++){const ge=ue-.395+.405*_e;ne(t.shutterG,ge,ge+.385,N.hw-.071,N.hw-.055,xe+.04,5.21)}ne(t.terra,ue-.5,ue+.5,N.hw-.2,N.hw,xe-.065,xe),t.painted.horizontal(d0(v,ue-.5,ue+.5,H*N.hw,H*(N.hw-.2)),xe-.065,!1);for(let _e=-4;_e<=4;_e++)ne(t.ironB,ue+_e*.11-.009,ue+_e*.11+.009,N.hw-.168,N.hw-.15,xe,xe+.88);ne(t.ironB,ue-.46,ue+.46,N.hw-.18,N.hw-.14,xe+.88,xe+.915);for(const _e of[ue-.46,ue+.44])ne(t.ironB,_e,_e+.02,N.hw-.14,N.hw,xe+.88,xe+.915)}{const ue=(xe,_e,ge,Pe,Fe,X)=>Nt(xe,v,27.85-Pe,27.85+Pe,-.52+_e,-.52+ge,Fe,X);for(const xe of[-1,1]){const _e=xe*.575;ue(t.painted,Math.min(.99*xe,1.54*xe),Math.max(.99*xe,1.54*xe),.14,0,2.56);for(let ge=-3;ge<=3;ge++){const Pe=_e+ge*.135;ue(t.ironB,Pe-.013,Pe+.013,.017,.04,2.3)}for(const ge of[.04,2.26])ue(t.ironB,_e-.415,_e+.415,.021,ge,ge+.04);if(xe<0)for(let ge=0;ge<6;ge++){const Pe=_e-.405+ge*.135;Nt(t.timber,v,27.85+.028,27.85+.075,-.52+Pe,-.52+Pe+.133,0,2.3)}}ue(t.painted,-.16,.16,.14,0,2.3),ue(t.painted,-.99,.99,.14,2.3,2.56),qt(27.85,-.52,1.27,.575,2.56,.16),Nt(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Nt(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const y0=Nn.find(H=>H.id==="6265201UF1366N_part2");if(y0){const[H,ne]=[...y0.ring].sort((st,Ge)=>gt(v,...st)[0]-gt(v,...Ge)[0]).slice(0,2).sort((st,Ge)=>gt(v,...st)[1]-gt(v,...Ge)[1]),ue=ne[0]-H[0],xe=ne[1]-H[1],_e=Math.hypot(ue,xe),ge=_e/2,Pe=b0([(H[0]+ne[0])/2,(H[1]+ne[1])/2],[xe,-ue]),Fe=(st,Ge,De,Xe,Tt,Dt,se)=>Nt(st,Pe,Ge,De,Xe,Tt,Dt,se),X=2.17,ie=1.08,be=4.22,Oe=5.7,lt=6.06,je=2.2;P.push(Rs(Pe,0,ge,0,be,ie,X,.32)),Fe(t.stucco,.32,je,-ge,ge,X+ie,lt),t.soffit.horizontal(d0(Pe,.32,je,-ie,ie),X+ie,!1),Fe(t.painted,0,.32,-ge,ge,Oe,lt),Fe(t.painted,-.035,.32,-.083,.083,be,Oe),Fe(t.painted,-.055,0,-ge,ge,Oe,Oe+.07),Fe(t.painted,-.052,0,-ge,ge,be-.1,be),Fe(t.ironB,-.065,0,-.054,.054,3.55,3.92),Fe(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),Fe(t.pane,-.342,-.158,-.092,.092,3.51,3.83),Fe(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),Fe(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const st of[-.092,.092])Fe(t.ironB,-.353,-.329,st-.012,st+.012,3.51,3.83);for(const st of[-1,1]){const Ge=(De,Xe,Tt,Dt,se,Se,ze)=>Fe(De,Xe,Tt,st>0?Dt:-se,st>0?se:-Dt,Se,ze);Ge(t.stucco,.32,je,ie,ge,0,X+ie),Ge(t.painted,0,.32,ge-.16,ge,be,Oe),Ge(t.timberDark,.12,.32,.083,ge-.16,be,Oe);for(let De=0;De<3;De++){const Xe=(ge-.3)/3,Tt=.12+De*Xe;if(De===2){Ge(t.timberDark,.065,.12,Tt,Tt+Xe-.035,be+.06,Oe-.065);for(let Dt=0;Dt<18;Dt++){const se=be+.092+.074*Dt;Ge(t.timber,.043,.065,Tt+.023,Tt+Xe-.058,se,se+.042)}}else Ge(t.glass,.1,.12,Tt,Tt+Xe-.035,be+.06,Oe-.065);De<2&&Ge(t.timberDark,.085,.1,Tt,Tt+Xe-.035,be+.67,be+.703)}}for(const st of[-1,1]){const Ge=st<0?-ge+.16:.083,De=st<0?-.083:ge-.16;Fe(t.painted,-.075,.12,Ge,De,be,be+.045),t.painted.horizontal(d0(Pe,-.075,0,Ge,De),be,!1)}for(let st=0;st<16;st++){const[Ge,De]=ee(Pe,-.589,(st-7.5)*_e/16),Xe=new Is(.074,.012,5,9,Math.PI);Xe.rotateY(Math.atan2(-Pe.cz,Pe.cx)).translate(Ge,lt-.081,De),ia.push(Xe)}Sa(t,{p:ne,d:[-Pe.cx,-Pe.cz],n:[-Pe.ax,-Pe.az],len:_e,H:lt},1.7)}Nt(t.painted,v,Je.a1-.032,Je.a1+.232,-1.7,Je.hw,r0,r0+.055),k(Je.a0,Je.a1+.3,-1.7,Je.hw),Nt(t.painted,v,Je.a1,Je.a1+.2,-1.7,Je.hw,He,r0),c.push({p:ee(v,N.a0+.2,N.hw),q:ee(v,N.a1-.2,N.hw),n:[-v.cx,-v.cz],top:3.4}),c.push({p:ee(v,N.a1-.2,-N.hw),q:ee(v,N.a0+.2,-N.hw),n:[v.cx,v.cz],top:3.4});const g0=[],M0=[],_0=new Vt,P0=new Vt,j0=(H,ne,ue,xe)=>{const[_e,ge]=ee(v,H,ne),Pe=new L(-Math.sign(ne)*v.cx,0,-Math.sign(ne)*v.cz),Fe=new ws().setFromUnitVectors(new L(0,1,0),Pe),X=Fo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);g0.push(X.applyQuaternion(Fe).translate(_e,He+ue,ge)),g0.push(new pn(xe,14,10).translate(_e+.045*Pe.x,He+ue,ge+.045*Pe.z))};for(const{side:H,along:ne,width:ue,height:xe,bays:_e}of ya){const ge=(je,st,Ge,De,Xe,Tt,Dt)=>Nt(je,v,st,Ge,H*et-Math.max(H*De,H*Xe),H*et-Math.min(H*De,H*Xe),He+Tt,He+Dt),Pe=ne-ue/2,Fe=ne+ue/2,X=6.55,ie=Js/2,be=_e[0]-ie,Oe=_e[1]+ie;for(const[je,st]of[[0,be],[_e[0]+ie,Pe-.1],[Fe+.1,_e[1]-ie],[Oe,X-.44],[X+.44,b]])if(H<0&&je===0){const Ge=x[1],De=st-.16,Xe=-ga-.06;ge(t.painted,je,Ge,Xe,0,-He,2.65),ge(t.painted,Ge,De,Xe,-.18,-He,2.65),ge(t.painted,De,st,Xe,0,-He,2.65),ge(t.painted,Ge,De,-.18,0,-He,-.008),ge(t.terra,Ge,De,-.18,0,-.008,0)}else ge(t.painted,je,st,-ga-.06,0,-He,2.65);ge(_0,be,Oe,-.025,.016,-.04,Ro),ge(t.painted,Pe-.1,Fe+.1,-.3,0,xe+.08,2.65),t.painted.horizontal(d0(v,Pe-.1,Fe+.1,H*et,H*(et+.27)),He+xe+.08,!1),ge(t.terra,Pe-.1,Fe+.1,-.26,-.025,0,Ro);for(const je of _e){const st=je-ie,Ge=je+ie,De=ga,Xe=Ro;ge(t.terra,st,Ge,-De-.04,-.025,0,Xe);const Tt=new as;Tt.moveTo(-ie,2.1),Tt.quadraticCurveTo(0,2.32,ie,2.1),Tt.lineTo(ie,2.65),Tt.lineTo(-ie,2.65),Tt.closePath();const Dt=new ms(Tt,{depth:De+.05,bevelEnabled:!1,curveSegments:18}),[se,Se]=ee(v,je,H*et+Math.min(H,0)*(De+.05));Dt.applyMatrix4(new B0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(se,He,Se));const ze=new Jt(Dt,e.painted);ze.castShadow=ze.receiveShadow=!0,s.add(ze);const ye=H>0&&je===_e[1],Ie=ye?t.timberDark:t.timber,Ne=(Me,qe,Be,ut,dt,mt,nt)=>ge(Me,je+qe,je+Be,ut-De,dt-De,Xe+mt,Xe+nt);Ne(t.timberDark,-ie,ie,-.07,-.015,0,2.14),Ne(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const Ve=Ie.seed;for(const Me of[-1,1])Ne(t.timberDark,Me*.438-.023,Me*.438+.023,-.016,.036,0,2.045),Ie.seed=2,Ne(Ie,Me*.373-.036,Me*.373+.036,.007,.026,.02,1.98),Ie.seed=Ve;const Ue=.337;Ie.seed=3;for(const Me of[.02,.82,1.9])Ne(Ie,-Ue,Ue,.007,.026,Me,Me+.08);for(let Me=0;Me<6;Me++){const qe=-.33+Me*.11;Ie.seed=(ye?-1:1)*(4+Me);for(const[Be,ut]of[[.1,.82],[.9,1.9]])Ne(Ie,qe,qe+.106,.008,.017,Be,ut)}Ie.seed=Ve;const Le=H<0&&je===_e[1],ke=ye?1.52:1.36,ht=ye?V0:M0,ot=(Me,qe,Be,ut,dt,mt)=>{const nt=H*(et+De-dt),$t=H*(et+De-ut);Me.horizontal(d0(v,je+qe,je+Be,Math.min(nt,$t),Math.max(nt,$t)),He+Xe+mt,!1)};ot(t.timberDark,-.415,.415,-.015,.008,.015),Ie.seed=3,ot(Ie,-.409,.409,.008,.026,.02);for(const Me of[.82,1.9]){ot(Ie,-Ue,Ue,.017,.026,Me),ot(Ie,-Ue,-.33,.008,.017,Me),ot(Ie,.326,Ue,.008,.017,Me);for(let qe=1;qe<6;qe++){const Be=-.33+qe*.11;ot(Ie,Be-.004,Be,.008,.017,Me)}}if(Ie.seed=Ve,ye)Ne(t.ironB,-.096,.096,.016,.019,ke-.1,ke+.1),Ne(t.glass,-.089,.089,.019,.021,ke-.093,ke+.093),ot(t.glass,-.089,.089,.019,.021,ke-.093),ot(t.ironB,-.096,.096,.017,.019,ke-.1),ot(t.ironB,-.004,0,.016,.017,ke-.1);else if(Le){const Me=(Be,ut)=>[[-Be,-Be],[Be,-Be],[Be,Be],[-Be,Be]].map(([dt,mt])=>{const[nt,$t]=ee(v,je+dt,-et-De+ut);return[nt,He+Xe+ke+mt,$t]});let qe=Me(.095,.008);for(const[Be,ut]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const dt=Me(Be,ut);for(let mt=0;mt<4;mt++){const nt=(mt+1)%4;Ie.quad(qe[mt],qe[nt],dt[nt],dt[mt])}qe=dt}Ne(t.glass,-.057,.057,.008,.02,ke-.057,ke+.057),ot(t.glass,-.057,.057,.017,.02,ke-.057)}else Ne(t.glass,-.117,.117,.017,.02,1.23,1.49),ot(t.glass,-.117,.117,.017,.02,1.23);const zt=ye?.008:.011,wt=ye?.276:.36,rt=Me=>{const qe=Me.getAttribute("uv");for(let Be=0;Be<qe.count;Be++)qe.setX(Be,-512);ht.push(Me)};if(Le){const[Me,qe]=ee(v,je,-et-De),Be=new B0().makeBasis(new L(v.ax,0,v.az),new L(0,1,0),new L(v.cx,0,v.cz)).setPosition(Me,He+Xe+ke,qe),ut=.045,dt=ut-.0068,mt=ut+.0068,nt=[];for(let Bt=0;Bt<4;Bt++)for(const[Gt,vt]of[[-mt,-mt],[-mt,-.1343],[-dt,-.1343],[-dt,-mt],[dt,-mt],[dt,-.1343],[mt,-.1343]])nt.push(new O0(Gt,vt).rotateAround(new O0,Bt*Math.PI/2));const $t=new as(nt);$t.holes.push(new br().moveTo(-dt,-dt).lineTo(-dt,dt).lineTo(dt,dt).lineTo(dt,-dt).closePath()),rt(new ms($t,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(Be));for(const Bt of[-ut,ut])for(const Gt of[-.127,.127])for(const[vt,u0]of[[Bt,Gt],[Gt,Bt]])rt(new ko(.012,.012,.02).translate(vt,u0,.026).applyMatrix4(Be))}else for(const Me of ye?[-.044,.044]:[-.11,0,.11]){const[qe,Be]=ee(v,je+Me,H*(et+De-(ye?.03:.034)));rt(new Po(zt,zt,wt,10).translate(qe,He+Xe+ke,Be));for(const $t of ye?[ke-.126,ke+.126]:[1.19,1.53]){const[Bt,Gt]=ee(v,je+Me,H*(et+De-.023));V0.push(new pn(.017,10,6).translate(Bt,He+Xe+$t,Gt))}const[ut,dt]=ee(v,je,H*(et+De-(ye?.044:.051))),mt=new ws().setFromUnitVectors(new L(0,1,0),new L(v.ax,0,v.az)),nt=ye?.008:.01;rt(new Po(nt,nt,wt,10).applyQuaternion(mt).translate(ut,He+Xe+ke+Me,dt))}if(ye){const Me=new as;Me.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const qe=new Jt(new ms(Me,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Ua(null,new tt(.012,.019,.038),"elenaBlankTile")),[Be,ut]=ee(v,je,et-.009);qe.name="elena-blank-tile",qe.position.set(Be,He+2.325,ut),qe.rotation.y=Math.atan2(-v.az,v.ax),qe.receiveShadow=!0,s.add(qe);const dt=(vt,u0)=>{const x0=(a0,jt)=>{const[Ft,E0]=ee(v,je+a0,et+De-u0);return[Ft,He+Xe+jt,E0]},D0=1.976+(vt-.406);return[x0(-vt,0),x0(-vt,D0),x0(vt,D0),x0(vt,0)]};let mt=dt(.406,.007);for(const[vt,u0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const x0=dt(vt,u0);for(let D0=0;D0<3;D0++)Ie.quad(mt[D0],x0[D0],x0[D0+1],mt[D0+1],vt,0);mt=x0}Ne(t.ironB,-ie,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(d0(v,st,je-.431,et+De-.078,et+De-.034),He+Xe+1.49,!1);const[nt,$t]=ee(v,je-.32,et+De-.024),Bt=new ws().setFromUnitVectors(new L(0,1,0),new L(-v.cx,0,-v.cz)),Gt=vt=>Fo(vt,0,0,0,14).applyQuaternion(Bt).translate(nt,He+Xe+.86,$t);V0.push(Gt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),g0.push(Gt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else j0(je-.32,H*(et+De-.025),Xe+.86,.03);const at=(Me,qe,Be)=>{const ut=H*(et+qe),dt=Be/2,mt=d0(v,Me-dt,Me+dt,ut-dt,ut+dt);if(ye)for(let nt=0;nt<4;nt++){const[$t,Bt]=mt[nt],[Gt,vt]=mt[(nt+1)%4],u0=He+Xe+.004,x0=u0+.002;t.terra.quad([$t,u0,Bt],[$t,x0,Bt],[Gt,x0,vt],[Gt,u0,vt])}P0.horizontal(mt,He+Xe+.006,!0,(nt,$t)=>{const[Bt,Gt]=gt(v,nt,$t);return[.5-H*(Bt-Me)/Be,.5+H*(Gt-ut)/Be]})};if(ye){ge(t.terra,je-.36,je+.36,-.76,-.16,Xe,Xe+.004);for(let Me=0;Me<12;Me++)at(je+(Me-5.5)*.06,.19,.057);for(const Me of[-1,1])for(let qe=1;qe<=9;qe++)at(je+Me*.33,.19+qe*.06,.057);ge(t.coir,je-.3,je+.3,-.76,-.22,Xe+.004,Xe+.019)}else{ge(t.painted,je-.37,je+.37,-.82,-.14,Xe,Xe+.004);for(let Me=0;Me<10;Me++)at(je+(Me-4.5)*.073,.18,.07);for(const Me of[-1,1])for(let qe=1;qe<=8;qe++)at(je+Me*.3285,.18+qe*.073,.07);ge(t.coir,je-.29,je+.29,-.81,-.22,Xe+.004,Xe+.019)}ge(t.painted,st,st+.022,-.46,-.38,1.16,1.25)}ge(t.timberDark,Pe-.1,Fe+.1,-.25,-.19,Ro,xe+.08);for(const je of[Pe-.1,Fe])ge(t.timberDark,je,je+.1,-.19,-.135,Ro,xe),ge(t.timber,je+.016,je+.084,-.135,-.128,Ro,xe);ge(t.timberDark,Pe-.1,Fe+.1,-.19,-.135,xe,xe+.08),ge(t.timber,Pe-.084,Fe+.084,-.135,-.128,xe,xe+.064);for(const je of[Pe,ne]){const st=je+ue/2;ge(t.timberDark,je+.004,st-.004,-.19,-.16,Ro+.004,xe);for(const[Ge,De]of[[.12,.79],[.9,xe-.1]]){const Xe=(Dt,se)=>{const Se=je+.06+Dt,ze=st-.06-Dt,ye=Ge+Dt,Ie=De-Dt,Ne=(Ue,Le)=>{const[ke,ht]=ee(v,Ue,H*(et+se));return[ke,He+Le,ht]},Ve=[Ne(Se,ye),Ne(ze,ye),Ne(ze,Ie),Ne(Se,Ie)];return H===1?Ve.reverse():Ve};let Tt=Xe(0,.16);for(const[Dt,se]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Se=Xe(Dt,se);for(let ze=0;ze<4;++ze){const ye=(ze+1)%4;(Dt===.028||Dt===.037?t.timber:t.timberDark).quad(Tt[ze],Tt[ye],Se[ye],Se[ze])}Tt=Se}t.timber.quad(Tt[0],Tt[1],Tt[2],Tt[3],je,Ge)}}for(const je of[-.042,.042])for(const st of[.24,.85,1.81]){const[Ge,De]=ee(v,ne+je,H*(et+.154));g0.push(Fo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Ge,He+st-.03,De,10))}j0(ne+H*(ue/2-.042),H*(et+.16),.85,.021),ge(t.painted,X-.44,X+.44,-.3,0,0,.97),ge(t.painted,X-.44,X+.44,-.3,0,2.08,2.65),t.painted.horizontal(d0(v,X-.44,X+.44,H*et,H*(et+.17)),He+2.08,!1);const lt=H>0?.019:.065;if(ge(t.terra,X-.46,X+.46,-.25,lt,.96,1),t.terra.horizontal(d0(v,X-.46,X+.46,H*et,H*(et-lt)),He+.96,!1),ge(t.timberDark,X-.44,X+.44,-.25,-.17,1,2.08),H>0){const je=(De,Xe,Tt,Dt,se,Se,ze)=>{ge(De,Xe,Tt,Dt,se,Se,ze),De.horizontal(d0(v,Xe,Tt,et-se,et-Dt),He+Se,!1)};for(const De of[X-.438,X+.002]){const Xe=De+.068,Tt=De+.368;for(const se of[De,Tt])je(t.timberDark,se,se+.068,-.17,-.11,1,2.08);for(const[se,Se]of[[1,1.095],[1.51,1.58],[1.995,2.08]])je(t.timberDark,Xe,Tt,-.17,-.11,se,Se);const Dt=(se,Se,ze)=>{const[ye,Ie]=ee(v,se,et+ze);return[ye,He+Se,Ie]};for(const se of[1.095,1.58])for(let Se=0;Se<12;Se++){const ze=se+.006+Se*.034,ye=[[ze,.118],[ze+.01,.118],[ze+.029,.154],[ze+.019,.154]];for(let Ie=0;Ie<4;Ie++){const[Ne,Ve]=ye[Ie],[Ue,Le]=ye[(Ie+1)%4];t.timberDark.quad(Dt(Xe,Ne,Ve),Dt(Xe,Ue,Le),Dt(Tt,Ue,Le),Dt(Tt,Ne,Ve),ze,Xe)}}}const st=6.17,Ge=(De,Xe,Tt,Dt,se,Se,ze)=>je(De,st+Xe,st+Tt,Dt,se,Se,ze);Ge(t.ironB,-.178,.178,0,.003,.13,.39);for(const De of[-.178,.166])Ge(t.painted,De,De+.012,.003,.015,.13,.39);for(const De of[.13,.378])Ge(t.painted,-.166,.166,.003,.015,De,De+.012);Ge(t.painted,-.162,.162,.003,.009,.146,.374),Ge(t.painted,-.111,.111,.009,.016,.151,.369);for(const De of[.166,.326])Ge(t.painted,.153,.174,.009,.019,De,De+.032);Ge(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}io(t,ge,X-.44,X,1,2.08,-.16,t.timberDark),io(t,ge,X,X+.44,1,2.08,-.16,t.timberDark),ge(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const je of[5.575,5.876])ge(t.painted,je,je+.029,0,.019,.17,.45);for(const je of[.17,.422])ge(t.painted,5.604,5.876,0,.019,je,je+.028);for(let je=0;je<10;je++){const st=.198+.0224*je;ge(t.painted,5.604,5.876,.004,.014,st,st+.019)}}const v0=new Jt(Ts(M0),e.ironGreen);v0.name="elena-door-grilles",v0.castShadow=v0.receiveShadow=!0,s.add(v0);const po=new Jt(Ts(g0),e.brass);po.name="elena-brass-knobs",s.add(po);const W0=U0.signs[0],[ro,Go]=ee(v,Math.min(W0.along,y-W0.width/2-.05),et);l.push({x:ro,z:Go,y:He+W0.up,nx:-v.cx,nz:-v.cz,text:W0.text.join(" "),w:W0.width});const H0=U0.hatch;Nt(t.painted,v,H0.along-H0.width/2,H0.along+H0.width/2,et-.025,et,H0.up-H0.height/2,H0.up+H0.height/2);const Mt=new Vt;Qn(t,v,U0.lantern.along,cs,Mt);const[i0,w0]=ee(v,U0.lantern.along,0),Z0=new Jt(Fo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],i0,cs-.386,w0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const H=ee(v,-.3,et+.3),ne=ee(v,-.3,-et-.3),ue=ne[0]-H[0],xe=ne[1]-H[1],_e=Math.hypot(ue,xe),ge=[ue/_e,xe/_e];Sa(t,{p:H,d:ge,n:[ge[1],-ge[0]],len:_e,H:g})}{const H=no.gateway,ne=H.opening[1],ue=H.thickness/2,xe=new as;xe.moveTo(-ne-.16,0),xe.lineTo(-ne,0);const _e=H.archCrown+.033;xe.lineTo(-ne,_e),xe.lineTo(ne,_e),xe.lineTo(ne,0),xe.lineTo(ne+.16,0),xe.lineTo(ne+.16,H.top-.13),xe.quadraticCurveTo(0,H.top+.13,-ne-.16,H.top-.13);const ge=new ms(xe,{depth:H.thickness,bevelEnabled:!1,curveSegments:24});ge.rotateY(Math.atan2(Xt.ax,Xt.az));const[Pe,Fe]=ee(Xt,-ue,0);ge.translate(Pe,0,Fe),D.add(ge),P.push(ge);const X=(se,Se,ze,ye)=>{const Ie=new as,Ne=.145*(se/.98)**2,Ve=H.top-.005-Ne-ze;Ie.moveTo(-se,Ve),Ie.quadraticCurveTo(0,Ve+2*Ne,se,Ve),Ie.lineTo(se,Ve+ye),Ie.quadraticCurveTo(0,Ve+ye+2*Ne,-se,Ve+ye);const Ue=new ms(Ie,{depth:2*Se,bevelEnabled:!1,curveSegments:24}),[Le,ke]=ee(Xt,-Se,0);return Ue.rotateY(Math.atan2(Xt.ax,Xt.az)).translate(Le,0,ke)},ie=Ts([X(.98,.21,0,.085),X(.94,.178,.059,.063)]);D.add(ie),P.push(ie),Nt(t.ironB,Xt,-.141,.01,-ne,ne,H.archCrown,_e+.002),t.ironB.horizontal(d0(Xt,-.141,.01,-ne,ne),H.archCrown,!1);const be=t.ironB.seed;for(const[se,Se,ze,ye]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ie=ye/2,Ne=Ie-ze;Nt(t.ironB,Xt,se-Ie,se+Ie,Se-Ie,Se+Ie,-.004,.002),t.ironB.seed=-3170,Nt(t.ironB,Xt,se-Ne,se+Ne,Se-Ne,Se+Ne,.002,.004),t.ironB.seed=be;for(const Ve of[-1,1]){const Ue=se+Ve*(Ne-.045);Nt(t.ironB,Xt,Ue-.018,Ue+.018,Se-.006,Se+.006,.004,.005)}}Nt(t.ironB,Xt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const se of[-.39,-.164])Nt(t.ironB,Xt,-3.45,-3.19,se,se+.014,.002,.005);for(let se=0;se<9;se++){const Se=-3.45+.03*se;Nt(t.ironB,Xt,Se,Se+.02,-.376,-.164,.002,.005)}t.ironB.seed=be;for(const se of H.points){const Se=gt(Xt,se[0],se[1])[1],ze=Math.sign(Se),ye=(rt,at,Me,qe,Be,ut,dt)=>Nt(rt,Xt,at,Me,Math.min(qe*ze,Be*ze),Math.max(qe*ze,Be*ze),ut,dt);ye(t.painted,-ue,ue,ne+.16,Math.abs(Se),0,H.height),ye(t.painted,-ue-.025,ue+.025,ne+.14,Math.abs(Se),1.99,2.06);for(const rt of[-ue-.025,ue])t.painted.horizontal(d0(Xt,rt,rt+.025,ze*(ne+.14),Se),1.99,!1);const Ie=ee(Xt,-.915,ze*(ne-.022)),Ne=b0(Ie,[Xt.ax+ze*.039*Xt.cx,Xt.az+ze*.039*Xt.cz]),Ve=(rt,at,Me,qe,Be)=>{Nt(t.ironB,Ne,rt,at,-Me,Me,qe,Be),t.ironB.horizontal(d0(Ne,rt,at,-Me,Me),qe,!1)},Ue=.72/6,Le=1.085;Ve(0,.75,.014,.045,.076),Ve(0,.75,.014,2.094,2.125);for(const rt of[.015,.735])Ve(rt-.014,rt+.014,.015,.073,2.097);for(const rt of[Le-.335,Le+.335])Ve(.026,.724,.009,rt-.006,rt+.006);for(let rt=1;rt<=5;rt++){const at=.015+Ue*rt;if(rt===1||rt===5){Ve(at-.007,at+.007,.0055,.074,Le-.041),Ve(at-.007,at+.007,.0055,Le+.041,2.096);const[Me,qe]=ee(Ne,at,0);V0.push(new Is(.041,.007,6,16).rotateY(-Math.atan2(Ne.az,Ne.ax)).translate(Me,Le,qe))}else Ve(at-.006,at+.006,.005,.074,2.096)}for(const rt of[-1,1])for(const at of[-1,1]){const[Me,qe]=ee(Ne,.375+rt*Ue/2,0);V0.push(new ko(.009,Math.hypot(Ue,.21),.009).rotateZ(Math.atan2(-rt*Ue,at*.21)).rotateY(-Math.atan2(Ne.az,Ne.ax)).translate(Me,Le+at*.105,qe))}ye(t.ironB,-.14,-.101,ne-.026,ne+.002,0,H.archCrown+.003);for(const rt of[.23,1.54])ye(t.ironB,-.22,-.112,ne-.037,ne+.04,rt,rt+.07),t.ironB.horizontal(d0(Xt,-.22,-.112,ze*(ne-.037),ze*(ne+.04)),rt,!1);const ke=ze>0?1.36:1.15;ye(t.painted,.13,8.75,ke,ke+.18,0,ze>0?2.78:1.88),ye(t.painted,.13,8.75,ke-.025,ke+.205,1.87,1.94);for(const rt of[ke-.025,ke+.18])t.painted.horizontal(d0(Xt,.13,8.75,ze*rt,ze*(rt+.025)),1.87,!1);if(ze>0){const rt=(at,Me,qe)=>{const ut=at+1.62,dt=(jt,Ft,E0,F0,J0,L0)=>jt.horizontal(d0(Xt,Ft,E0,F0,J0),L0,!1);ye(t.timberDark,at,ut,ke-.03,ke,.62,Me);const mt=Math.round((Me-.65)/.049),nt=(Me-.65)/mt;for(let jt=0;jt<mt;jt++){const Ft=.635+jt*nt;ye(t.timber,at,ut,ke-.045,ke-.03,Ft,Ft+nt-.009),dt(t.timber,at,ut,ke-.045,ke-.03,Ft)}if(qe)for(const jt of[at+.027,at+.81,ut-.027])ye(t.timberDark,jt-.026,jt+.026,ke-.052,ke-.045,.635,Me);const $t=at-.065,Bt=ut+.065;ye(t.painted,$t,Bt,ke-.22,ke,.51,.6),ye(t.terra,at-.08,ut+.08,ke-.24,ke,.6,.635),dt(t.painted,$t,Bt,ke-.22,ke,.51),dt(t.terra,$t,Bt,ke-.24,ke-.22,.6);for(const[jt,Ft]of[[at-.08,$t],[Bt,ut+.08]])dt(t.terra,jt,Ft,ke-.24,ke,.6);const Gt=qe?16:12,vt=qe?.008:.011,u0=qe?t.ironB:t.ironG,x0=Me+.05;for(let jt=0;jt<=Gt;jt++){const Ft=at+1.62*jt/Gt;ye(u0,Ft-vt,Ft+vt,ke-.212,ke-.19,.63,x0)}const D0=qe?[.68,1.22,1.295,1.96,2.035,x0-.035]:[.7,1.46,2.04],a0=qe?.014:.028;for(const jt of D0){ye(u0,at,ut,ke-.22,ke-.185,jt,jt+a0),dt(u0,at,ut,ke-.22,ke-.185,jt);for(const Ft of[at,ut])ye(u0,Ft-.01,Ft+.01,ke-.185,ke,jt,jt+a0),dt(u0,Ft-.01,Ft+.01,ke-.185,ke,jt)}};rt(2.55,2.02,!1),rt(6.4,2.61,!0);for(const at of Mn)ye(t.painted,at-.4,at+.4,.79,ke,0,.31),ye(t.coir,at-.36,at+.36,.84,ke-.05,.31,.32)}const[ht,ot]=ee(Xt,.16,ze*1.01),[zt,wt]=ee(Xt,.16,ze*2.38);c.push({p:[ht,ot],q:[zt,wt],n:[-Xt.ax,-Xt.az],top:2.42,base:1.65})}{let se=function(zt,wt,rt,at,Me,qe,Be,ut=0,dt=0,mt=0){const nt=(Gt,vt)=>[Le(wt+vt,at===0?at:at+vt,Gt),Le(rt-vt,at===0?at:at+vt,Gt),Le(rt-vt,Me===1.87?Me:Me+mt-vt,Gt),Le(wt+vt,Me===1.87?Me:Me-vt,Gt)],$t=nt(qe,0),Bt=nt(Be,ut);zt.quad(Bt[0],Bt[1],Bt[2],Bt[3],wt+dt,at);for(let Gt=at===0?1:0;Gt<4;Gt++){if(Gt===2&&Me===1.87)continue;const vt=(Gt+1)%4;zt.quad($t[Gt],$t[vt],Bt[vt],Bt[Gt])}};const Se=no.walls.find(zt=>zt.id==="elena-north-patio-east").doors[0],ze=4.4,ye=.625,Ie=Se.width/2,Ne=Se.height,Ve=ye+Ie+.1,Ue=Ve+.035,Le=(zt,wt,rt)=>{const[at,Me]=ee(Xt,ze+zt,rt-1.15);return[at,wt,Me]};se(t.painted,-Ve,Ve,0,1.87,0,.004),se(t.painted,-ye+Ie,ye-Ie,0,1.87,.004,.022,.003);const ke=new ws().setFromUnitVectors(new L(0,1,0),new L(Xt.cx,0,Xt.cz));for(const zt of[-1,1]){const wt=zt*ye,rt=wt-Ie,at=wt+Ie;se(t.ironB,rt,at,0,Ne,.004,.006);const Me=zt<0,qe=Me?.018:.031,Be=rt+qe+.007,ut=at-qe-.007,dt=Ne-qe-.007;if(se(t.timberDark,rt+.002,rt+qe,.004,Ne-.002,.006,.018,.003),se(t.timberDark,at-qe,at-.002,.004,Ne-.002,.006,.018,.003),se(t.timberDark,rt+qe+.001,at-qe-.001,Ne-qe,Ne-.002,.006,.018,.003),Me){se(t.timberDark,Be,ut,.012,dt,.006,.008);const vt=(ut-Be)/10;for(let u0=0;u0<10;u0++){const x0=Be+u0*vt;se(t.timber,x0+.001,x0+vt-.001,.014,dt-.002,.008,.012,.0025,.317*u0)}}else{const vt=Be+.081,u0=ut-.081,x0=(u0-vt)/7;for(const Ft of[Be,u0+.001])se(t.timberDark,Ft,Ft+.08,.012,dt,.006,.015,.005);for(const[Ft,E0]of[[.012,.098],[.669,.782]])se(t.timberDark,vt,u0,Ft,E0,.006,.016,.005);const D0=Ft=>Ne-.166+.047*(1-(2*Ft/7-1)**2),a0=Ft=>{const E0=vt+Ft*x0,F0=D0(Ft);return[Le(E0,F0,.006),Le(E0,F0+.008,.016),Le(E0,dt,.016),Le(E0,dt,.006)]};let jt=a0(0);t.timberDark.quad(jt[0],jt[1],jt[2],jt[3]);for(let Ft=0;Ft<7;Ft++){const E0=vt+Ft*x0,F0=E0+x0,J0=a0(Ft+1);for(let L0=0;L0<3;L0++)t.timberDark.quad(jt[L0],J0[L0],J0[L0+1],jt[L0+1],E0,jt[L0][1]);jt=J0,se(t.timberDark,E0+.001,F0-.001,.1,.667,.006,.01,.002,.23*Ft),se(t.timberDark,E0+.001,F0-.001,.784,D0(Ft)-.002,.006,.01,.002,.23*Ft,D0(Ft+1)-D0(Ft))}t.timberDark.quad(jt[3],jt[2],jt[1],jt[0])}const mt=zt<0?rt-.1:at;if(se(t.painted,mt,mt+.1,0,1.87,.004,.019,.003),Me)se(t.ironB,mt+.011,mt+.089,1.35,1.46,.019,.021),se(t.painted,mt+.018,mt+.082,1.357,1.453,.021,.024);else{const vt=Ve+.15;se(t.ironB,vt-.074,vt+.074,1.536,1.684,-.001,.01,.002),se(t.ironB,vt-.106,vt+.106,1.304,1.416,-.001,.008,.002),se(t.painted,vt-.094,vt+.094,1.316,1.404,.008,.011,.001)}const[nt,$t,Bt]=Le(wt+zt*(Ie-.065),.83,.0175),Gt=new Po(.026,.016,.013,12);V0.push(Gt.applyQuaternion(ke).translate(nt,$t,Bt))}const ht=zt=>{const wt=2.025-.035*Math.cos(2*Math.PI*zt/Ue);return[Le(zt,1.94,.022),Le(zt,wt,.022),Le(zt,wt,-.194),Le(zt,1.94,-.194)]};let ot=ht(-Ue);t.painted.quad(ot[0],ot[1],ot[2],ot[3]);for(let zt=1;zt<=40;zt++){const wt=ht(Ue*(zt/20-1));for(let rt=0;rt<3;rt++)t.painted.quad(ot[rt],wt[rt],wt[rt+1],ot[rt+1]);ot=wt}t.painted.quad(ot[3],ot[2],ot[1],ot[0])}const Oe=Na.walls.find(se=>se.id==="elena-north-corner-patio-wall");for(let se=0;se<2;se++){const Se=Oe.points[se],ze=Oe.points[se+1],ye=Math.hypot(ze[0]-Se[0],ze[1]-Se[1]),Ie=[(ze[0]-Se[0])/ye,(ze[1]-Se[1])/ye],Ne=[Ie[1],-Ie[0]],Ve={p:Se,d:Ie,n:Ne,H:Oe.height},Ue=$o(Ve);Ue(t.stucco,se===1?.012:-.12,ye,-Oe.thickness,0,0,Oe.height),Ue(t.painted,-.14,ye+.14,-Oe.thickness-.03,.04,Oe.height,Oe.height+.065);const Le=(ke,ht=0)=>[Se[0]+ke*Ie[0]+ht*Ne[0],Se[1]+ke*Ie[1]+ht*Ne[1]];if(se)F2(t,Ve,s,e,a,un.lamp.out+Oe.thickness/2);else{const{centre:ke,y:ht,tileW:ot,words:zt,gap:wt}=un.sign,[rt,at]=Le(ke-.04);l.push({x:rt,z:at,y:ht,nx:Ne[0],nz:Ne[1],text:zt.join(" "),w:zt.join("").length*ot+2*wt});const Me=Oe.doors[0],qe=Math.hypot(Me.at[0]-Se[0],Me.at[1]-Se[1]);for(let Be=0;Be<10;Be++){const ut=qe+Me.width*(Be/10-.5);Ue(t.timberDark,ut,ut+Me.width/10-.003,0,.046,0,Me.height)}Ue(t.ironB,qe-.07,qe-.035,.04,.1,1.07,1.14)}for(const ke of un.climbers.filter(ht=>ht.segment===se))c.push({p:Le(ke.from),q:Le(ke.to),n:Ne,top:ke.base+ke.height-.17,base:ke.base,stemAt:se===0?.36:void 0})}const lt=T0.doorWidth/2;Nt(t.painted,f,-2.5/2,T0.wallWidth/2,-.09,.09,0,T0.wallHeight+T0.rise);const je=t.painted.seed,st=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const se of T0.steps){const Se=se.radius??0,ze=se.width/2,ye=(Ue,Le,ke,ht,ot,zt,wt)=>{const rt=ze-Se,at=se.front+Se;if(!Se||ht>=at||Le>=-rt&&ke<=rt){Nt(Ue,f,Le,ke,ht,ot,zt,wt);return}const Me=[ee(f,Le,ot),ee(f,ke,ot)],qe=new Map;for(const Be of[1,-1]){let ut=Be>0?ke:Le;if(Be*ut<=rt){Me.push(ee(f,ut,ht));continue}Be>0&&Ue===t.painted&&zt>0&&(Me.push(ee(f,ke,at)),ut-=.004);for(let dt=0;dt<=16;dt++){const mt=(Be>0?dt:16-dt)*Math.PI/32,nt=Be*rt+(ut-Be*rt)*Math.cos(mt),$t=Math.cos(mt)/(ut-Be*rt),Bt=Math.sin(mt)/(ht-at),Gt=Math.hypot($t,Bt);qe.set(Me.length,[(f.ax*$t+f.cx*Bt)/Gt,0,(f.az*$t+f.cz*Bt)/Gt]),Me.push(ee(f,nt,at+(ht-at)*Math.sin(mt)))}}Ue.horizontal(Me,wt),Me.forEach(([Be,ut],dt)=>{const mt=(dt+1)%Me.length,[nt,$t]=Me[mt],Bt=qe.get(dt),Gt=qe.get(mt);if(!Bt||!Gt||Bt[0]*Gt[0]+Bt[2]*Gt[2]>.999999){Ue.quad([Be,zt,ut],[nt,zt,$t],[nt,wt,$t],[Be,wt,ut]);return}const vt=Math.hypot(nt-Be,$t-ut),u0=Ue.vertex([Be,zt,ut],Bt,0,0),x0=Ue.vertex([nt,zt,$t],Gt,vt,0),D0=Ue.vertex([nt,wt,$t],Gt,vt,wt-zt),a0=Ue.vertex([Be,wt,ut],Bt,0,wt-zt);Ue.tri(u0,x0,D0),Ue.tri(u0,D0,a0)})};ye(t.painted,-se.width/2,se.width/2,se.front,se.back,0,se.top-.02),ye(t.painted,-se.width/2+.001,se.width/2-.001,se.front+.002,se.back-.001,se.top-.02,se.top-.003);const Ie=Math.round(se.width/T0.tile),Ne=se.width/Ie,Ve=(se.back-se.front)/2;for(let Ue=0;Ue<2;Ue++){const Le=se.front+Ue*Ve;for(let ke=0;ke<Ie;ke++){const ht=ke*Ne-se.width/2;ye(t.terra,ht,ht+Ne-.004,Le,Le+Ve-.004,se.top-.02,se.top)}}}t.painted.seed=je,t.terra.seed=st;{const{height:se,ring:Se}=T0.bed,[ze,ye]=T0.steps,[Ie,Ne]=gt(f,Se[0][0],Se[0][1]),{width:Ve,end:Ue,far:Le,near:ke,bend:ht,shoulder:ot,start:zt}=oi(f),wt=ye.width/2,rt=ht+Ve/2,at=-.18/2,Me=Ve/2-.003,qe=(nt,$t)=>ee(f,nt,$t),Be=[qe(wt,at),qe(wt,ye.back),qe(wt,ze.back),qe(ht+Me,ze.back),qe(ht+Me,ke+Me),qe(zt,ke+Me),qe(ot,Le+Me),qe(Ue,Le+Me),qe(Ue,at)],ut=(nt,$t,Bt)=>t.painted.quad([$t[0],Bt,$t[1]],[nt[0],Bt,nt[1]],[nt[0],se,nt[1]],[$t[0],se,$t[1]]);ut(Be[1],Be[2],ye.top-.02);for(let nt=2;nt<Be.length-1;nt++)ut(Be[nt],Be[nt+1],nt===2?ze.top-.02:-.012);const dt=se-.06,mt=[qe(rt+.035,ke+Ve/2+.035),qe(rt+.035,ze.back+.035),qe(Ie+.014,ze.back+.035),qe(Ie+.014,at-.11),qe(Ue-.06,at-.11),qe(Ue-.06,Ne+.105)];t.painted.horizontal(Be,se,!0,void 0,[mt]);for(let nt=0;nt<mt.length;nt++)ut(mt[nt],mt[(nt+1)%mt.length],dt);t.coir.horizontal(mt,dt)}{const{ring:se,height:Se}=T0.eastPlanter,[,,[ze],[,ye],[Ie]]=se.map(([a0,jt])=>gt(f,a0,jt)),[Ne,Ve,Ue]=T0.steps,Le=-Ve.width/2,ke=-.18/2,ht=(a0,jt)=>ee(f,a0,jt),ot=Ie+.12,zt=[ht(Le,ke),ht(Le,Ue.front),ht(Le,Ve.back-.004),ht(Le,Ne.back),ht(-Ne.width/2,Ne.back),ht(ze,Ne.back),ht(ze,ye+.03),ht(ze-.009,ye+.009),ht(ze-.03,ye),ht(ot,ye),ht(ot,-1.119),ht(Ie-.018,-1.119),ht(Ie-.018,ke),ht(-2.5/2,ke)],wt=(a0,jt,Ft)=>{for(let E0=0;E0<Ft;E0++){const[F0,J0]=a0[E0],[L0,fs]=a0[(E0+1)%a0.length],_o=jt[E0]??-.012;_o>=Se||t.painted.quad([F0,_o,J0],[L0,_o,fs],[L0,Se,fs],[F0,Se,J0])}};wt(zt,[Ue.top,Ve.top-.02,Ve.top,Ne.top-.02],4),wt(zt.slice(10),[],zt.length-11);const rt=zt.slice(),at=.022,Me=t.painted,qe=(a0,jt)=>{const[Ft,E0]=zt[a0],F0=Math.max(0,Math.min(2,a0-6))*Math.PI/4,J0=f.ax*Math.cos(F0)-f.cx*Math.sin(F0),L0=f.az*Math.cos(F0)-f.cz*Math.sin(F0),fs=[];for(let _o=-1;_o<=5;_o++){const Uo=Math.max(_o,0)*Math.PI/10,Xo=Math.cos(Uo),ds=Math.sin(Uo),os=at*(1-Xo),Cs=_o<0?-.012:Se-at*(1-ds),ss=[Ft-J0*os,E0-L0*os];_o===5&&(rt[a0]=ss),fs.push(Me.vertex([ss[0],Cs,ss[1]],jt?[jt[0],0,jt[1]]:[J0*Xo,ds,L0*Xo],a0,Cs))}return fs};let Be=qe(5);for(let a0=6;a0<=9;a0++){const jt=qe(a0);for(let Ft=1;Ft<Be.length;Ft++)Me.tri(Be[Ft-1],jt[Ft-1],jt[Ft]),Me.tri(Be[Ft-1],jt[Ft],Be[Ft]);Be=jt}const ut=(a0,jt,Ft)=>{const E0=([L0,fs],_o)=>Me.vertex([L0,_o,fs],[Ft[0],0,Ft[1]],a0,_o),F0=[E0(zt[jt],-.012),...qe(a0,Ft)],J0=E0(zt[jt],Se);jt>a0&&F0.reverse();for(let L0=1;L0<F0.length;L0++)Me.tri(J0,F0[L0-1],F0[L0])};ut(5,4,[-f.cx,-f.cz]),ut(9,10,[f.ax,f.az]);const dt=-Ne.width/2+5e-4,mt=Ne.top-5e-4,nt=Ne.back-.004,$t=ht(dt,ye),Bt=zt[8],Gt=ht(dt,nt),vt=ht(ze,nt),u0=(a0,[jt,Ft],[E0,F0],J0,L0)=>a0.quad([jt,J0,Ft],[E0,J0,F0],[E0,L0,F0],[jt,L0,Ft]);t.painted.seed=t.terra.seed=-1,u0(t.painted,$t,Bt,-.012,Ne.top-.02),u0(t.terra,$t,Bt,Ne.top-.02,mt),t.terra.horizontal([$t,Bt,zt[7],zt[6],vt,Gt],mt),u0(t.terra,vt,ht(-Ne.width/2,nt),mt-.003,mt),t.painted.horizontal([ht(dt+.001,nt),vt,zt[5],ht(dt+.001,Ne.back)],mt-.003),t.painted.seed=je,t.terra.seed=st;const x0=[ht(Ie+.1,ye+.12),ht(ze,ye+.12),ht(ze,ke-.09),ht(Ie+.1,ke-.09)];t.painted.horizontal(rt,Se,!0,void 0,[x0]);const D0=Se-.065;wt(x0,x0.map(()=>D0),x0.length),t.coir.horizontal(x0,D0)}{const se=T0.rise,Se=se+T0.doorHeight,ze=lt-.054,ye=ze-.077,Ie=t.timberDark,Ne=Ie.seed,Ve=(Me,qe,Be)=>{const[ut,dt]=ee(f,Me,qe);return[ut,Be,dt]},Ue=[[se+.009,se+.124],[se+.67,se+.819],[Se-.168,Se-.079]];Nt(Ie,f,-lt,lt,-.098,-.086,se,Se);for(const[Me,qe]of[[Ue[0][1],Ue[1][0]],[Ue[1][1],Ue[2][0]]]){const Be=qe-Me,ut=He+Ro+.1;Ie.seed=-Be;for(let dt=0;dt<4;dt++){const mt=ye*(dt*.5-1),nt=mt+ye*.5,$t=(Gt,vt)=>[dt%2?.106-Gt:Gt,ut+(dt<2?vt:Be-vt)],Bt=(Gt,vt,u0,x0,D0,a0)=>Ie.quadUV(Ve(Gt,vt,Me),Ve(Gt,vt,qe),Ve(x0,D0,qe),Ve(x0,D0,Me),$t(u0,0),$t(u0,Be),$t(a0,Be),$t(a0,0));Bt(mt,-.098,0,mt+.005,-.108,.003),Bt(mt+.005,-.108,.003,nt-.005,-.108,.103),Bt(nt-.005,-.108,.103,nt,-.098,.106)}}Ie.seed=Ne;for(const Me of[-1,1]){const qe=(Be,ut,dt,mt)=>Nt(Ie,f,Me>0?Be:-ut,Me>0?ut:-Be,dt,-.097,se,mt);qe(ye,ze,-.13,Se-.079),qe(ze+.009,lt,-.125,Se-.046),qe(ze+.017,ze+.032,-.142,Se-.061)}Nt(Ie,f,-lt,lt,-.125,-.097,Se-.046,Se),Nt(Ie,f,-ze-.032,ze+.032,-.142,-.097,Se-.061,Se-.046),Ie.horizontal(d0(f,-ze-.032,ze+.032,-.142,-.098),Se-.061,!1);for(const[Me,qe]of Ue){const Be=(ut,dt,mt,nt)=>Ie.quadUV(Ve(-ye,dt,ut),Ve(-ye,nt,mt),Ve(ye,nt,mt),Ve(ye,dt,ut),[ut,0],[mt,0],[mt,2*ye],[ut,2*ye]);Be(Me,-.098,Me,-.124),Be(Me,-.124,Me+.007,-.13),Be(Me+.007,-.13,qe-.007,-.13),Be(qe-.007,-.13,qe,-.124),Be(qe,-.124,qe,-.098)}const Le=-ze+.041,ke=se+.81;Nt(t.ironB,f,Le-.017,Le+.017,-.141,-.128,ke-.126,ke+.058),Nt(t.ironB,f,Le-.009,Le+.009,-.18,-.139,ke-.009,ke+.009),Nt(t.ironB,f,Le-.012,Le+.079,-.184,-.17,ke-.009,ke+.009);const[ht,ot]=ee(f,Le+.049,-.129),zt=new L(-f.cx,0,-f.cz),wt=new ws().setFromUnitVectors(new L(0,1,0),zt),rt=Fo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);V0.push(rt.applyQuaternion(wt).translate(ht,ke-.091,ot));for(const Me of[-lt-T0.frame.width,lt])Nt(t.painted,f,Me,Me+T0.frame.width,-.15,.1,0,2.36);Nt(t.painted,f,-lt,lt,-.15,.1,Se,2.36),t.painted.horizontal(d0(f,-lt,lt,-.15,-.125),Se,!1);const at=(Me,qe,Be,ut,dt)=>{const mt=$t=>{const Bt=Me*($t/8-1),Gt=.0275*(1+Math.cos(Math.PI*Bt/Me)),vt=(u0,x0)=>{const[D0,a0]=ee(f,Bt,u0);return[D0,x0+Gt,a0]};return[vt(qe-.06,ut),vt(-qe,ut),vt(-qe,Be),vt(qe-.06,Be)]};let nt=mt(0);t.painted.quad(nt[0],nt[1],nt[2],nt[3]);for(let $t=1;$t<=16;$t++){const Bt=mt($t);for(let Gt=dt?0:1;Gt<4;Gt++){const vt=(Gt+1)%4;t.painted.quad(nt[Gt],Bt[Gt],Bt[vt],nt[vt])}nt=Bt}t.painted.quad(nt[3],nt[2],nt[1],nt[0])};at(T0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),at(T0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ge=Na.walls.find(se=>se.id==="cervantes-north-garden-wall-west"),[De,Xe]=Ge.points,Tt=b0(Xe,[De[0]-Xe[0],De[1]-Xe[1]]),Dt=Math.hypot(De[0]-Xe[0],De[1]-Xe[1]);Nt(t.painted,Tt,0,Dt,-.11,.11,0,Ge.height+l0),Nt(t.painted,Tt,0,Dt,-.14,.14,Ge.height+l0,Ge.height+l0+.065);for(const se of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])c.push({p:ee(Tt,se,-.13),q:ee(Tt,se+2.12,-.13),n:[-Tt.cx,-Tt.cz],top:2.75,base:1.25});for(const se of[-.535,-.175])Nt(t.ironB,yt,-1.015,-.665,se-.175,se+.175,0,.004),Nt(o,yt,-1.004,-.676,se-.164,se+.164,.004,.006);wo.forEach((se,Se)=>{const ze=l0*(Se+1)/wo.length,[ye,Ie,Ne,Ve]=d0(yt,se,wo[Se+1]??mo,.02,.78),Ue=(Le,ke,ht=0)=>t.painted.quad([Le[0],ht,Le[1]],[ke[0],ht,ke[1]],[ke[0],ze,ke[1]],[Le[0],ze,Le[1]],0,ht);Ue(Ie,ye),Ue(Ve,Ne),Ue(ye,Ve,l0*Se/wo.length),Se===wo.length-1&&Ue(Ne,Ie),Nt(o,yt,se-.016,se+.095,.01,.78,ze-.043,ze+.004)})}k2(t,e,s,l,c);const c0=K0,Y0=6.05;Nt(t.stucco,c0,Lo,go,-k0-.3,-k0,0,Y0),Nt(t.stucco,c0,Lo,go,k0,k0+.3,0,Y0),Nt(t.painted,c0,Lo,go,-k0,k0,Ho,Ho+.25),Nt(t.stucco,c0,Lo,go,-k0-.3,k0+.3,Y0-.2,Y0),t.soffit.horizontal(d0(c0,Lo,go,-k0,k0),Ho,!1),P.push(Rs(c0,Lo-.3,k0+.3,0,Y0,k0-.1,l0+1.48,.3)),P.push(Rs(c0,go-.3,k0+.3,0,Y0,1.1,l0+1.73,.3));{const[H,ne]=ee(c0,3.4,0);Qn(t,c0,3.4,Ho),r.push({x:H,y:Ho-.39,z:ne}),a.push({x:H,y:Ho-.39,z:ne,hanging:!0});const ue=ee(c0,Lo-.3,-k0-.3),xe=ee(c0,Lo-.3,k0+.3),_e=xe[0]-ue[0],ge=xe[1]-ue[1],Pe=Math.hypot(_e,ge),Fe=[_e/Pe,ge/Pe];Sa(t,{p:ue,d:Fe,n:[-c0.ax,-c0.az],len:Pe,H:Y0});const X=ee(c0,1.68,k0-.01);l.push({x:X[0],y:l0+1.74,z:X[1],nx:-c0.cx,nz:-c0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ie of[-1,1]){const be=(Oe,lt,je,st,Ge,De,Xe)=>Nt(Oe,c0,lt,je,ie*k0-Math.max(ie*st,ie*Ge),ie*k0-Math.min(ie*st,ie*Ge),l0+De,l0+Xe);be(t.painted,Lo,7.1,0,.045,0,.14),be(t.timberDark,2.24,3.96,0,.084,0,2.3),be(t.painted,2.18,4.02,0,.26,0,.095),be(t.terra,2.23,3.97,.08,.24,.095,.11);for(const Oe of[2.33,3.11]){be(t.timber,Oe,Oe+.76,.084,.11,.11,2.22);for(const[lt,je]of[[.2,.86],[.97,2.13]])be(t.timberDark,Oe+.08,Oe+.68,.11,.132,lt,je),be(t.timber,Oe+.11,Oe+.65,.132,.145,lt+.035,je-.035)}for(const Oe of[3.02,3.16])be(t.ironB,Oe,Oe+.034,.11,.19,.92,.98);be(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let Oe=0;Oe<18;Oe++)be(t.timber,5.16,5.88,.035,.056,1.04+.055*Oe,1.08+.055*Oe);be(t.terra,5.08,5.96,0,.13,.96,1)}}{const H=No.find(Oe=>Oe.id==="miguel-inner"),ne=H.pts[H.pts.length-2],ue=H.pts[H.pts.length-1],xe=b0(ne,[ue[0]-ne[0],ue[1]-ne[1]]),_e=Math.hypot(ue[0]-ne[0],ue[1]-ne[1]);P.push(Rs(xe,_e-.6,2.6,0,3.6,.85,l0+2,.35));for(const Oe of[-1,1]){const lt=(Ge,De,Xe,Tt,Dt,se,Se)=>Nt(Ge,R0,De,Xe,Oe>0?Tt:-Dt,Oe>0?Dt:-Tt,l0+se,l0+Se);lt(t.painted,-.36,To-.94,1.27,1.55,0,3.4),lt(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ge of[1.14,1.85]){for(const[De,Xe]of[[.12,.84],[.95,2.15]])lt(t.timber,Ge,Ge+.65,1.18,1.2,De,Xe);lt(t.ironB,Ge+.53,Ge+.58,1.13,1.19,.89,.95)}lt(t.painted,1.03,2.63,1.03,1.265,0,.08);const je=ee(R0,To-1,Oe*.54),st=ee(R0,To-1,Oe*1.7);c.push({p:je,q:st,n:[-R0.ax,-R0.az],top:3.28,base:2.48})}t.soffit.horizontal(d0(R0,-.35,To,-1.27,1.27),Ho,!1),Nt(t.painted,R0,-.35,To,-1.4,1.4,Ho,Ho+.24);for(const Oe of[2.55,7.35])Qn(t,R0,Oe,Ho);for(const Oe of[-1,1]){const lt=1.27*Oe,je=Math.min(lt,lt-Oe*.05),st=Math.max(lt,lt-Oe*.05);Nt(t.timberDark,R0,6.35,7.26,je,st,l0,l0+2.14);for(let Ge=0;Ge<3;Ge++)Nt(t.timber,R0,6.43,7.18,je-.02,st+.02,l0+.16+Ge*.63,l0+.71+Ge*.63)}P.push(Rs(R0,To-1.18,1.55,0,4,1.05,l0+1.68,.24));const ge=ee(xe,_e-.6,2.6),Pe=ee(xe,_e-.6,-2.6),Fe=Pe[0]-ge[0],X=Pe[1]-ge[1],ie=Math.hypot(Fe,X),be=[Fe/ie,X/ie];Sa(t,{p:ge,d:be,n:[be[1],-be[0]],len:ie,H:3.6})}const A0=(H,ne)=>{const[ue,xe]=gt(yt,H,ne);return ue>-.95&&ue<4.3&&xe<0},C0=(H,ne)=>rr(p,H,ne),co=(H,ne)=>So(vo[1],H,ne,.35)||So(vo[2],H,ne,.35)||So(vo[3],H,ne,.35)||So(vo[0],H,ne,.1);for(const H of No){let ne=0;for(let ue=0;ue+1<H.pts.length;ue++){const xe=H.pts[ue],_e=H.pts[ue+1],ge=Math.hypot(_e[0]-xe[0],_e[1]-xe[1]),Pe=[(_e[0]-xe[0])/ge,(_e[1]-xe[1])/ge];for(const Fe of[-1,1]){const X=[-Pe[1]*Fe,Pe[0]*Fe],ie=.3;let be=null,Oe=null;const lt=st=>{if(be===null)return;const Ge=be,De=st,Xe=xe[0]+Pe[0]*((Ge+De)/2)+X[0]*(H.hw+.06),Tt=xe[1]+Pe[1]*((Ge+De)/2)+X[1]*(H.hw+.06),Dt=Nr(Xe,Tt);if(H.id==="cervantes"&&Fe>0&&(ue===2||ue===1&&Ge>ge-1.3)){be=null;return}if(H.id==="elena-north"&&Fe>0&&Math.abs(Ge-23.7)<.01&&De>Ge+1){const se=(ot,zt,wt)=>[xe[0]+Pe[0]*ot+X[0]*zt,wt,xe[1]+Pe[1]*ot+X[1]*zt],Se=ot=>[se(ot,.75,0),se(ot,.75,.055),se(ot,.762,.083),se(ot,.79,.095),se(ot,.87,.095),se(ot,.87,0)],ze=ot=>[se(ot,.75,0),se(ot,.75,.2),se(ot,.87,.2),se(ot,.87,0)],ye=Se(Ge),Ie=Se(Ge+.12),Ne=ze(Ge+.74),Ve=ze(De);for(let ot=0;ot<4;ot++)t.painted.quad(ye[ot],ye[ot+1],Ie[ot+1],Ie[ot]);t.painted.quad(ye[0],ye[5],ye[4],ye[1]),t.painted.quad(ye[1],ye[4],ye[3],ye[2]),t.painted.quad(Ie[0],Ie[1],Ne[1],Ne[0]);for(const ot of[1,2]){const zt=Ie[ot],wt=Ie[ot+1],rt=Ne[1],at=i1(zt,wt,rt),Me=Math.hypot(wt[0]-zt[0],wt[1]-zt[1],wt[2]-zt[2]);t.painted.tri(t.painted.vertex(zt,at,0,0),t.painted.vertex(wt,at,Me,0),t.painted.vertex(rt,at,0,.62))}t.painted.quad(Ie[3],Ie[4],Ne[2],Ne[1]),t.painted.quad(Ie[4],Ie[5],Ne[3],Ne[2]);for(let ot=0;ot<3;ot++)t.painted.quad(Ne[ot],Ne[ot+1],Ve[ot+1],Ve[ot]);t.painted.quad(Ve[0],Ve[1],Ve[2],Ve[3]);const Ue=se(Ge,1.108,0),Le=se(Ge,1.108,.095),ke=se(Ge+.12,1.108,0),ht=se(Ge+.12,1.108,.095);t.painted.quad(ye[5],Ue,Le,ye[4]),t.painted.quad(ye[4],Le,ht,Ie[4]),t.painted.quad(Ie[4],ht,ke,Ie[5]),t.painted.quad(Le,Ue,ke,ht),be=null;return}if(H.id==="elena-north"&&Fe<0&&Math.abs(Ge-19.5)<.01&&De>24.25){const se=(Ve,Ue,Le)=>[xe[0]+Pe[0]*Ve+X[0]*Ue,Le,xe[1]+Pe[1]*Ve+X[1]*Ue],Se=[[Ge,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[De,.2,0]].map(([Ve,Ue,Le])=>[se(Ve,.75,0),se(Ve,.75,Ue-Le),se(Ve,.765,Ue),se(Ve,.87,Ue),se(Ve,.87,0)]);for(let Ve=1;Ve<Se.length;Ve++){const Ue=Se[Ve-1],Le=Se[Ve];for(let ke=0;ke<4;ke++)t.painted.quad(Ue[ke],Le[ke],Le[ke+1],Ue[ke+1])}const ze=Se[0],ye=Se[Se.length-1],Ie=se(Ge,.765,0),Ne=se(De,.765,0);t.painted.quad(ze[4],Ie,ze[2],ze[3]),t.painted.quad(Ie,ze[0],ze[1],ze[2]),t.painted.quad(ye[0],Ne,ye[2],ye[1]),t.painted.quad(Ne,ye[4],ye[3],ye[2]),be=null;return}if(H.id==="cervantes"&&ue===1&&Fe<0&&Math.abs(De-12.6)<.01&&Ge<11.28){const se=(ht,ot,zt)=>[xe[0]+Pe[0]*ht+X[0]*ot,zt,xe[1]+Pe[1]*ht+X[1]*ot],Se=[[Ge,.75,.87,Dt+.2],[11.28,.75,.87,Dt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([ht,ot,zt,wt])=>[se(ht,ot,0),se(ht,zt,0),se(ht,ot,wt),se(ht,zt,wt)]),[ze,ye,Ie,Ne]=Se[0];t.painted.quad(ye,ze,Ie,Ne);for(let ht=1;ht<Se.length;ht++){const[ot,zt,wt,rt]=Se[ht-1],[at,Me,qe,Be]=Se[ht];t.painted.quad(ot,at,qe,wt),t.painted.quad(Me,zt,rt,Be),t.painted.quad(rt,wt,qe,Be)}const[Ve,Ue,Le,ke]=Se[Se.length-1];t.painted.quad(Ve,Ue,ke,Le),be=null;return}if(H.id==="cervantes"&&ue===2){const se=(ze,ye,Ie)=>[xe[0]+Pe[0]*ze+X[0]*ye,Ie,xe[1]+Pe[1]*ze+X[1]*ye],Se=[Ge,...Ge<mo&&De>mo?[mo]:[],De];for(let ze=1;ze<Se.length;ze++){const ye=Se[ze-1],Ie=Se[ze],Ne=.18+l0*Math.min(1,ye/mo),Ve=.18+l0*Math.min(1,Ie/mo),Ue=Fe>0?.75:.87,Le=1.62-Ue;t.painted.quad(se(ye,Ue,Ne),se(ye,Le,Ne),se(Ie,Le,Ve),se(Ie,Ue,Ve)),t.painted.quad(se(ye,Ue,0),se(ye,Ue,Ne),se(Ie,Ue,Ve),se(Ie,Ue,0)),t.painted.quad(se(Ie,Le,0),se(Ie,Le,Ve),se(ye,Le,Ne),se(ye,Le,0))}be=null;return}t.painted.obox(Xe,Tt,Pe[0],Pe[1],De-Ge,.12,0,Dt+.2),be=null},je=st=>{if(Oe===null)return;const Ge=Oe,De=st;if(De-Ge>.5){const Xe=H.front+.13,Tt=xe[0]+Pe[0]*((Ge+De)/2)+X[0]*Xe,Dt=xe[1]+Pe[1]*((Ge+De)/2)+X[1]*Xe,se=ue===2&&Fe<0&&Math.abs(Ge-4.2)<.01&&De===ge,Se=H.id==="cervantes"&&(se||s1(Tt,Dt))?ho([t.stucco.idx,t.painted.idx]):void 0,ze=1.85;t.stucco.obox(Tt,Dt,Pe[0],Pe[1],De-Ge,.26,-.02,ze),t.painted.obox(Tt,Dt,Pe[0],Pe[1],De-Ge+.02,.32,ze,ze+.06),t.painted.obox(Tt,Dt,Pe[0],Pe[1],De-Ge,.2,ze+.06,ze+.12);const ye=b0([Tt,Dt],Pe),Ie=(De-Ge)/2,Ne=d0(ye,-Ie-.01,Ie+.01,-.16,.16),Ve=d0(ye,-Ie,Ie,-.13,.13);t.painted.horizontal(Ne,ze,!1,void 0,[Ve]),Se==null||Se();const Ue=[xe[0]+Pe[0]*Ge+X[0]*H.front,xe[1]+Pe[1]*Ge+X[1]*H.front],Le=[xe[0]+Pe[0]*De+X[0]*H.front,xe[1]+Pe[1]*De+X[1]*H.front];c.push({p:Ue,q:Le,n:[-X[0],-X[1]],top:ze+.1})}Oe=null};for(let st=0;st<ge;st+=ie){const Ge=st+ie/2,De=xe[0]+Pe[0]*Ge+X[0]*(H.hw+.06),Xe=xe[1]+Pe[1]*Ge+X[1]*(H.hw+.06);let Tt=!C0(De,Xe)&&!co(De,Xe);for(const wt of No)wt!==H&&qs(wt,De,Xe).d<wt.hw+.1&&(Tt=!1);for(const wt of vo)So(wt,De,Xe,.05)&&(Tt=!1);De>t0.x0&&De<t0.x1&&Xe>t0.z0&&Xe<t0.z1&&(Tt=!1);const Dt=H.id==="pool-link"||H.id==="elena-north"&&Ge<Cr+8.8,se=H.id==="cervantes"&&Fe>0&&Math.abs(gt(f,De,Xe)[0])<.72,Se=H===Rr||H===T1&&(ue>0||Ge>29.6||Ge<(Fe>0?18.6:10)),ze=H.id==="cervantes"&&Fe<0&&A0(De,Xe);(se||Dt||Se||ze)&&(Tt=!1);const ye=H.id==="cervantes"&&s1(De,Xe);Tt&&!ye&&be===null&&(be=st),(!Tt||ye)&&lt(st);const Ie=xe[0]+Pe[0]*Ge+X[0]*(H.front+.15),Ne=xe[1]+Pe[1]*Ge+X[1]*(H.front+.15);let Ve=!C0(Ie,Ne)&&!co(Ie,Ne)&&!m1(Ie,Ne,.3);for(const wt of No)wt!==H&&qs(wt,Ie,Ne).d<wt.front+.05&&(Ve=!1);Math.hypot(Ie+145.08,Ne-52.69)<3.3&&(Ve=!1),(Se||ze||Dt||H.id==="elena-north"&&Fe>0&&Ge>33||H.id==="cervantes"&&Fe>0&&ne+Ge>12.5)&&(Ve=!1),Ve&&Oe===null&&(Oe=st),Ve||je(st);const Ue=(H.hw+.15+H.front)/2,Le=xe[0]+Pe[0]*Ge+X[0]*Ue,ke=xe[1]+Pe[1]*Ge+X[1]*Ue,[ht,ot]=gt(yt,Le,ke);!(ht>-.8&&ht<4.2&&ot<-.7&&ot>-3)&&Tt&&!C0(Le,ke)&&!m1(Le,ke,.1)&&Math.round(Ge/ie)%2===0&&d.push({x:Le,z:ke,nx:X[0],nz:X[1],width:H.front-H.hw-.2,lane:H.id,s:ne+Ge})}lt(ge),je(ge)}ne+=ge}}t.painted.obox((t0.x0+t0.x1)/2,t0.z1+.1,1,0,t0.x1-t0.x0,.2,0,.5),S2(t),i2(t),l2(s,e);const Kt=(H,ne,ue=!0,xe="")=>{if(!H.vertexCount)return;const _e=new Jt(H.build(),ne);_e.castShadow=ue,_e.receiveShadow=!0,_e.name=xe,s.add(_e)};Kt(_0,o0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Kt(Mt,o0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Io},surface:`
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
}`}),!1,"elena-pendant-glass"),Kt(n,Hr(),!0,"eva-whitewash"),B2(t),Kt(Zl(t),Jl(),!0,"north-pool-north-patios"),Kt(lr(t,!0),o0({key:"np-awning-blue-stripes",params:{side:Io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Kt(lr(t),o0({key:"np-awning-grey",params:{side:Io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Kt(t.stucco,e.stucco,!0,"stucco"),Kt(t.painted,e.painted,!0,"painted"),Kt(t.glass,e.glass,!1,"glass"),Kt(t.timber,e.timber,!0,"timber"),Kt(t.timberDark,e.timberDark,!0,"timberDark"),Kt(t.ironG,e.ironGreen,!0,"ironG"),Kt(t.ironB,e.ironBlack,!0,"ironB"),Kt(t.terra,e.terracotta,!0,"terra"),Kt(t.eaveClay,e.pot,!0,"eave-course"),Kt(t.roof,e.roof,!0,"roof"),Kt(t.soffit,e.painted,!1,"soffit"),Kt(t.lantern,e.lanternPane,!1,"lantern"),Kt(t.pane,e.lanternPane,!1,"lantern-panes");{const H=new pn(.032,12,8);for(const ne of r){const ue=new Jt(H,e.bulb);ue.position.set(ne.x,ne.y,ne.z),ue.scale.set(1,1.35,1),s.add(ue)}}if(V0.length){const H=new Jt(Ts(V0),e.ironBlack);H.castShadow=!0,H.receiveShadow=!0,H.name="lantern-iron",s.add(H)}if(ia.length){const H=new Jt(Ts(ia),e.terracotta);H.castShadow=!0,H.receiveShadow=!0,H.name="tile-mouths",s.add(H)}Kt(o,e.junctionStone,!0,"elena-inserts"),Kt(P0,_2(),!1,"elena-lion-border"),Kt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Kt(t.awning,e.awning,!0,"awnings"),Kt(t.shutterG,e.timberGreen,!0,"shutters-green"),Kt(t.coir,e.coir,!1,"doormats"),Kt(t.hose,e.hose,!0,"hose"),Kt(t.rubber,e.rubber,!1,"rubber");for(const H of P){const ne=new Jt(H,D.has(H)?e.painted:e.stucco);ne.castShadow=!0,ne.receiveShadow=!0,s.add(ne)}{const[H,ne]=ee(Re,Ao/2,0),[ue,xe]=ee(K0,go/2,0),_e=Pe=>Math.min(Math.hypot(Pe[0]-H,Pe[1]-ne),Math.hypot(Pe[0]-ue,Pe[1]-xe)),ge=wa.slice().sort((Pe,Fe)=>_e(Pe)-_e(Fe)).slice(0,24);Ht.uStains.value.forEach((Pe,Fe)=>ge[Fe]?Pe.set(ge[Fe][0],ge[Fe][1],ge[Fe][2],ge[Fe][3]):Pe.set(0,0,0,0))}return{group:s,masses:p,lanterns:a,climbers:c,beds:d,signs:l,bulbs:r}}function K2(){return{stucco:er(),stuccoWarm:er(new tt(1,.97,.92),"stuccoWarm"),painted:Ml(),glass:Al(),timber:an(new tt(.3,.15,.07),"timber"),timberDark:an(new tt(.16,.085,.045),"timberDark"),timberBench:an(new tt(.11,.07,.045),"timberBench"),ironGreen:d1(new tt(.035,.085,.055),"ironGreen"),ironBlack:d1(new tt(.018,.018,.02),"ironBlack"),terracotta:kl(),rubber:Sl(),roof:Pl(),leaves:Bn("leaves",.72),bracts:Bn("bracts",.6),fronds:Bn("fronds",.5),bark:$a(),palmBark:$a(new tt(.24,.19,.13),"palmbark"),pot:Tl(),ceramicBlue:Ua(null,new tt(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ua(null,new tt(.8,.8,.76),"ceramicWhite"),coping:Il(),steel:Dl(),poolTile:jl(),awning:El(),lantern:tr(7),lanternPane:Wl(),bulb:tr(55),foliageCore:_l(),brass:Gl(),lawnLime:o0({key:"elena-rim",surface:`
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
}`}),junctionStone:o0({key:"elena-aggregate",surface:Ur+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${yt.ox},${yt.oz});
  vec2 axis = vec2(${yt.ax},${yt.az});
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
}`}),lawn:o0({key:"elena-turf",uniforms:{uPoolPlan:{value:Wr()}},surface:`
${jr}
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
}`}),cushion:oa(new tt(.72,.68,.6),"cushion"),lounger:oa(new tt(.75,.74,.72),"loungerframe"),lifeRing:oa(new tt(.75,.12,.06),"lifering"),lifeRingWhite:oa(new tt(.8,.8,.78),"liferingw"),soil:oa(new tt(.12,.08,.05),"soil"),timberGreen:an(new tt(.035,.11,.06),"timberGreen"),coir:Cl(),hose:oa(new tt(.03,.22,.06),"hose"),soilMound:Ll()}}function Z2(e,o,s){const{water:n,id:t}=o,r=new Vt,a=new Vt,c=new Vt;c.horizontal(n,dl);const d=n.map(([l,i],h)=>{const[p,m]=n[(h+n.length-1)%n.length],[v,g]=n[(h+1)%n.length],b=Math.hypot(g-m,v-p);return(x,y)=>[l+(g-m)*x/b,y,i-(v-p)*x/b]});let f=0;for(let l=0;l<n.length;l++){const i=(l+1)%n.length,h=d[l],p=d[i],m=f+Math.hypot(n[l][0]-n[i][0],n[l][1]-n[i][1]);a.quadUV(h(0,-.4),p(0,-.4),p(0,0),h(0,0),[f,-.4],[m,-.4],[m,0],[f,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<v.length;g++){const b=v[g-1],x=v[g];r.quadUV(h(...b),p(...b),p(...x),h(...x),[f,0],[m,0],[m,.03],[f,.03])}f=m}for(const[l,i,h]of[[a,s.poolTile,"mosaic"],[r,s.coping,"coping"],[c,ql(o),"water"]]){const p=new Jt(l.build(),i);p.name=t+"-"+h,p.receiveShadow=!0,p.castShadow=h==="coping",e.add(p)}}function J2(e,o){const s=new jo;s.name="pool-gardens";const n=[];for(const h of o)Z2(s,h,e);const t=[],r=(h,p=.022)=>{const m=new Ws(h.map(v=>new L(...v)));t.push(new xa(m,h.length*7,p,10,!1))},a=(h,p)=>{t.push(new Po(.055,.07,.028,16).translate(h,.014,p))};function c(h,p,m){const[v,g]=m,b=p[0]-h[0],x=p[1]-h[1],y=Math.hypot(b,x);for(const z of[-1,1]){const[k,A]=z<0?h:p,P=v+b*z/2,S=g+x*z/2;a(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+S)/2],[P,.56,S],[P,-.96,S]]),n.push({x:k,z:A,r:.09})}for(const z of[-.12,-.44,-.76])t.push(new ko(y,.028,.1).rotateY(-Math.atan2(x,b)).translate(v,z,g))}for(const h of o)for(const p of h.ladders??[])c(...p);for(const{steps:h}of o){if(!h)continue;const{start:[p,m],forward:[v,g]}=h;for(const b of[-.35,.35]){const x=(z,k)=>[p+z*v-b*g,k,m+z*g+b*v],y=x(-.35,0);a(y[0],y[2]),r([y,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),n.push({x:y[0],z:y[2],r:.08})}}for(const[h,p]of o.flatMap(m=>m.showers??[]))a(h,p),r([[h,0,p],[h,1.8,p],[h-.03,1.99,p],[h-.19,2.13,p],[h-.33,2.13,p],[h-.36,2.09,p]],.024),t.push(new Po(.031,.068,.046,20).translate(h-.36,2.07,p)),t.push(new Po(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,p)),n.push({x:h,z:p,r:.07});const d=[],f=[];for(const[h,p]of o.flatMap(m=>m.covers??[]))d.push(new Po(.14,.14,.008,48).translate(h,.004,p)),f.push(new Po(.012,.012,.003,12).translate(h+.08,.009,p));for(const[h,p]of o.flatMap(m=>m.drains??[])){const m=new Vt;m.box(h-.19,0,p-.19,h+.19,.006,p+.19),d.push(m.build()),f.push(new Po(.15,.15,.006,48).translate(h,.009,p));for(const v of[.054,.079,.104,.129])t.push(new Is(v,.004,6,48).rotateX(Math.PI/2).translate(h,.013,p));for(let v=0;v<4;v++)t.push(new ko(.27,.005,.008).rotateY(v*Math.PI/4).translate(h,.014,p));t.push(new Po(.042,.042,.01,24).translate(h,.015,p))}for(const[h,p]of[[d,e.coping],[f,e.ironBlack]]){if(!h.length)continue;const m=new Jt(Ts(h),p);m.receiveShadow=!0,s.add(m)}const l=[],i=[];for(const{centre:h,rings:p}of o)for(const[m,v]of p??[]){const g=Math.atan2(h[0]-m,h[1]-v);a(m,v),t.push(new Po(.025,.031,1.23,12).translate(m,.615,v));const b=x=>x.translate(0,0,.104).rotateY(g).translate(m,.92,v);t.push(new ko(.042,.04,.21).rotateY(g).translate(m+.08*Math.sin(g),1.135,v+.08*Math.cos(g))),l.push(b(new Is(.287,.064,14,56)));for(let x=0;x<4;x++)i.push(b(new Is(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),i.push(b(new Is(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));n.push({x:m,z:v,r:.13})}for(const[h,p]of[[t,e.steel],[l,e.lifeRing],[i,e.lifeRingWhite]]){if(!h.length)continue;const m=new Jt(Ts(h),p);m.castShadow=m.receiveShadow=!0,s.add(m)}return{group:s,obstacles:n}}function Q2(e){const{group:o,obstacles:s}=J2(e,[Ya,_n]),n=new Vt,t=new Vt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;t.box(a-.235,.048,.45,a+.235,.477,.454);for(let c=0;c<10;c++)n.box(a-.228,.062+.04*c,.454,a+.228,.09+.04*c,.472);t.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,e.painted],[t,e.ironBlack]]){const c=new Jt(r.build(),a);c.position.set(-171.28,0,19.6),c.rotation.y=40.1*Math.PI/180,c.castShadow=c.receiveShadow=!0,o.add(c)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function e3(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,t);const c=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let f=1;f<c;f++)a.beginPath(),a.moveTo(f/c*512,0),a.lineTo(f/c*512,t),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=t*.06,a.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){a.clearRect(0,0,512,t);let f=0;for(const l of e.split(" ")){const i=l.length*34;a.fillStyle="#14181e",a.fillRect(f,15,i,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(l,f+i/2,50,i-6),f+=i+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const f=512/e.length;a.clearRect(0,0,512,t),a.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((l,i)=>{l!==" "&&(a.fillStyle="#181923",a.fillRect(i*f+1,0,f-2,t),a.fillStyle="#fffced",a.fillText(l,(i+.5)*f,t*.54,f-5))})}const d=new An(r);return d.colorSpace=k1,d.anisotropy=4,d}function Pa(e,o=18){return new Mr(e.map(([s,n])=>new O0(s,n)),o)}function t3(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Vt,s=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[d,f,l]of e){const i=l*Math.PI/180,h=Array.from({length:s},(p,m)=>{const v=2*Math.PI*m/s,g=Math.cos(v),b=Math.sin(v),x=g*d/1e3,y=b*d/1e3;return o.vertex([x,f/1e3,y],[g*Math.sin(i),Math.cos(i),b*Math.sin(i)],x,y)});for(let p=0;p<s;p++){const m=(p+1)%s;r.length?(o.tri(r[p],h[p],h[m]),o.tri(r[p],h[m],r[m])):o.tri(n,h[p],h[m])}r=h}for(let d=0;d<s;d++)o.tri(t,r[(d+1)%s],r[d]);const a=o0({key:"elena-lawn-cover",surface:`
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
}`}),c=new Jt(o.build(),a);return c.name="elena-lawn-cover",c.position.set(-154.68,.098,61.42),c.receiveShadow=!0,c}function o3(e,o){const s=(l,i,h=e.painted)=>{const p=ls.furniture.find(v=>v.id===l),m=new Jt(i.build(),h);m.name=l+(h===e.painted?"":"-canopy"),m.rotation.y=(p.turn??0)*Math.PI/180,m.position.set(p.at[0],Ba,p.at[1]),m.castShadow=m.receiveShadow=!0,o.add(m)};function n(l,i,h,p,m=!1){const v=h+p*.21;for(const g of[i-.21,i+.21]){for(const b of[v,h-p*.21])l.box(g-.015,0,b-.015,g+.015,b===v?.85:m?.62:.42,b+.015);m&&l.box(g-.02,.62,h-.23,g+.02,.66,h+.23)}l.box(i-.23,.42,h-.23,i+.23,.46,h+.23);for(let g=0;g<4;g++){const b=.515+.097*g;l.box(i-.225,b,v-.016,i+.225,b+.072,v+.016)}}const t=new Vt,r=new Vt;t.box(-.9,.725,-.45,.9,.755,.45);for(const l of[-1,1]){for(const i of[-.84,.84])t.box(i-.02,0,l*.39-.02,i+.02,.725,l*.39+.02);for(const i of[-.55,0,.55])n(t,i,l*.75,l)}n(r,0,0,1,!0),s("np-patio-dining-a",t),s("np-patio-armchair",r);const a=new Vt,c=new Vt;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const d=.79;for(let l=0;l<4;l++){const i=l*Math.PI/2,h=Math.cos(i),p=Math.sin(i),m=(v,g,b)=>[v*h-b*p,g,v*p+b*h];c.quad(m(-d,2.33,d),m(d,2.33,d),m(.03,2.77,.03),m(-.03,2.77,.03)),c.quad(m(-d,2.24,d),m(d,2.24,d),m(d,2.33,d),m(-d,2.33,d))}s("np-patio-parasol",a);const f=o0({key:"np-patio-canvas",params:{side:Io},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});s("np-patio-parasol",c,f)}function s3(e,o){const s=new jo;s.name="props";const n=[],t=[];for(const y of o.signs){const z=y.h??(y.text.length<=3?.18:.22),k=new yr(y.w,z),A=Ua(e3(y.text,y.w,y.darkTiles),new tt(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),P=new Jt(k,A);P.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),P.lookAt(y.x+y.nx,y.y,y.z+y.nz),s.add(P)}const r=Pa([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Pa([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),c=Pa([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=Pa([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),f=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],l=Pa(f,32),i=l.getIndex().array,h=(f.length-1)*6,p=[],m=[];for(let y=0;y<i.length;y+=h){const z=y+h;p.push(...i.subarray(y,z-6)),m.push(...i.subarray(z-6,z))}l.setIndex(p.concat(m)),l.clearGroups(),l.addGroup(0,p.length,0),l.addGroup(p.length,m.length,1);const v=o0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      vec2 delta = wp.xz - vec2(${Re.ox},${Re.oz});
      float across = dot(delta, vec2(${Re.cx},${Re.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${Re.ax},${Re.az}));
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
    }`}),g=(y,z,k,A,P="none",S=!1,D=0)=>{const $=D?new Jt(l,[v,e.soil]):new Jt(S?c:A?r:a,S?e.ceramicBlue:e.pot);D&&!A&&$.scale.set(.66,.64,.66),$.position.set(y,z+(D?.012*(A?1:.7):.03),k);const N=new Jt(d,D?v:e.pot);N.position.set(y,z,k),N.scale.setScalar(A?1:.7),N.receiveShadow=!0,s.add(N),$.rotation.y=y*3.1,$.castShadow=!0,$.receiveShadow=!0,s.add($);const te=A?.5:S?.55:.31;n.push({x:y,y:z+te+(D&&A?.47-D*.055:A?.45:.26),z:k,r:D&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!D}),t.push({x:y,z:k,r:A?.38:.25})};for(const y of[-1,1]){const[z,k]=ee(Re,8.25,y);g(z,He,k,!0,"none",!1,y)}const b=new Vt,x=new Vt;for(const[y,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=ee(Re,y,z),P=(S,D,$,N,te,K,Q)=>{const[de,ve]=ee(Re,y+D,z+$);S.obox(de,ve,Re.ax,Re.az,N,te,He+K,He+Q)};P(b,0,0,.677,.395,0,.255),P(x,0,0,.636,.357,.255,.292);for(const S of[-1,1])P(b,S*.33,0,.04,.42,.255,.314),P(b,0,S*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),n.push({x:k,y:He+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let S=0;S<3;S++){const[D,$]=ee(Re,y+.24*S,z);n.push({x:D,y:He+.81+S*.23+(z>0?.12:0),z:$,r:.34+.03*S,n:235,hall:!0})}}for(const y of[new Jt(b.build(),e.painted),new Jt(x.build(),e.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",s.add(y);for(const[y,z,k]of[[1.78,-k0+.35,!0],[1.68,k0-.35,!0],[5.6,-k0+.3,!1]]){const[A,P]=ee(K0,y,z);g(A,l0,P,k,"none",!k)}for(const y of[-1,1]){const[z,k]=ee(R0,To-1.72,y*.86);g(z,l0,k,!1,"red")}for(const[y,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(y,0,z,!1,"red");{const y=new Vt,[z,k]=ee(K0,5.75,k0-.28),A=K0.ax,P=K0.az;for(let D=-2;D<=2;D++)y.obox(z+K0.cx*D*.082,k+K0.cz*D*.082,A,P,1.5,.074,.42,.46);for(const D of[.55,.67,.79])y.obox(z+K0.cx*.17,k+K0.cz*.17,A,P,1.5,.045,D,D+.105);for(const D of[-.65,.65])y.obox(z+A*D,k+P*D,A,P,.06,.4,0,.42),y.obox(z+A*D+K0.cx*.17,k+P*D+K0.cz*.17,A,P,.05,.05,.42,.9);const S=new Jt(y.build().translate(0,l0,0),e.timberBench);S.castShadow=!0,S.receiveShadow=!0,s.add(S),t.push({x:z+A*.5,z:k+P*.5,r:.35},{x:z-A*.5,z:k-P*.5,r:.35})}return o3(e,s),s.add(t3()),{group:s,balls:n,obstacles:t}}const a3=`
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
}`,n3=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function r3(e){const o=new jo;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),a=new Float32Array(t.n*4);for(let m=0;m<t.n;m++)a[m*4]=Math.random(),a[m*4+1]=Math.random(),a[m*4+2]=Math.random(),a[m*4+3]=Math.random();const c=new bo;c.setAttribute("position",new o1(r,3)),c.setAttribute("aSeed",new o1(a,4));const d=t.a1-t.a0,f=t.c1-t.c0,l=new M1({vertexShader:a3,fragmentShader:n3,uniforms:{uTime:Ht.uTime,uSunColor:Ht.uSunColor,tShadow:{value:null},uShadowMat:{value:new B0},uBoxMin:{value:new L(0,t.y0,0)},uBoxSize:{value:new L(d,t.y1-t.y0,f)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ni,depthWrite:!1,transparent:!0}),i=new Vi(c,l);i.frustumCulled=!1;const[h,p]=ee(t.f,t.a0,t.c0);i.matrixAutoUpdate=!1,i.matrix.makeBasis(new L(t.f.ax,0,t.f.az),new L(0,1,0),new L(t.f.cx,0,t.f.cz)),i.matrix.setPosition(h,0,p),i.renderOrder=20,o.add(i),s.push(l)}return{group:o,bind:(t,r)=>{const a=t.shadow.map;for(const c of s)c.uniforms.tShadow.value=a?a.texture:null,c.uniforms.uShadowMat.value.copy(t.shadow.matrix),c.uniforms.uPx.value=r,c.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,c.visible=!!a}}}async function i3(e,o,s){const n=new jo;n.name="world";const t=K2(),r=()=>new Promise(B=>setTimeout(B,0));o(.05,"Laying the terracotta");const a=zl(Vl(Ul)),c=new Jt(p2(Zr),a);c.receiveShadow=!0,c.name="ground",n.add(c);{const B=new bo,he=[[1,Ao,-et,.12],[U0.level.rampLength,Ao,.12,et],[Ao,q0.a1,-q0.hw,q0.hw],[ao.a0,ao.a1+.3,-1.7,ao.hw]],me=[],Ce=[];for(const[Je,r0,y0,g0]of he){const M0=me.length/3;for(const[_0,P0]of[[Je,y0],[r0,y0],[r0,g0],[Je,g0]]){const[j0,v0]=ee(Re,_0,P0);me.push(j0,He,v0)}Ce.push(M0,M0+2,M0+1,M0,M0+3,M0+2)}if(B.setAttribute("position",new I0(me,3)),B.setAttribute("normal",new I0(me.map((Je,r0)=>r0%3===1?1:0),3)),B.setAttribute("uv",new I0(new Array(me.length/3*2).fill(0),2)),B.setIndex(Ce),B.computeVertexNormals(),B.getAttribute("normal").getY(0)<0){for(let Je=0;Je<Ce.length;Je+=3)[Ce[Je+1],Ce[Je+2]]=[Ce[Je+2],Ce[Je+1]];B.setIndex(Ce),B.computeVertexNormals()}const qt=new Jt(B,a);qt.receiveShadow=!0,n.add(qt)}await r();const d=new Vt,f=(B,he,me,Ce,Ye,qt,Je=qt)=>{const r0=(y0,g0,M0)=>{const[_0,P0]=ee(B,y0,g0);return[_0,M0,P0]};d.quad(r0(he,Ce,qt),r0(he,Ye,qt),r0(me,Ye,Je),r0(me,Ce,Je))},l=-1.075;f(yt,0,mo,l,.02,0,l0);const[i,h]=ee(yt,0,l),[p,m]=ee(yt,mo,l),v=[-yt.cx,0,-yt.cz];d.tri(d.vertex([i,0,h],v,0,0),d.vertex([p,l0,m],v,mo,l0),d.vertex([p,0,m],v,mo,0)),wo.forEach((B,he)=>f(yt,B,wo[he+1]??mo,.02,.78,l0*(he+1)/wo.length)),n.add(b2(t,a)),n.add(u2(t)),n.add(d2(t,a)),n.add(g2(t,s.foliageDensity)),f(yt,mo,Pr,-1.12,1.12,l0);const g=(B,he=!1)=>{const me=Je=>gt(yt,...ee(K0,Je,B))[1],Ce=he?go:(-1.12-me(0))/(me(1)-me(0)),[Ye,qt]=ee(K0,Ce,B);return[Ye,l0+(he?.001:0),qt]};d.quad(g(-k0),g(k0),g(k0,!0),g(-k0,!0)),f(qo,0,p0.end,-.64,p0.across[0],0,.5),p0.risers.forEach((B,he)=>f(qo,B+Ns,p0.risers[he+1]??p0.end,p0.across[0],p0.across[1],.5*(he+1)/p0.risers.length)),n.add(y2(t));const b=No.find(B=>B.id==="miguel-inner");for(let B=1;B<b.pts.length;B++){const[he,me]=b.pts[B-1],[Ce,Ye]=b.pts[B],qt=b0([he,me],[Ce-he,Ye-me]);f(qt,-.07,Math.hypot(Ce-he,Ye-me)+.07,-1.15,1.15,l0+5e-4*B)}const x=(B,he)=>{const[me,Ce]=ee(R0,-.35,B);if(he)return[me,l0+.002,Ce];const qt=(-1.5-gt(oo,me,Ce)[1])/(R0.ax*oo.cx+R0.az*oo.cz);return[me+R0.ax*qt,l0,Ce+R0.az*qt]};d.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Lr.draw(d);const y=new Jt(d.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const z=X2(t);z.signs.push(...dc),n.add(z.group),n.add(Fl(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=Q2(t);n.add(k.group);const A=s3(t,z);n.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],S=(B,he)=>{if(o2(B,he))return!1;const[me,Ce]=gt(Re,B,he);if(e2(me,Ce)||me>=q0.a1-.34&&me<=ao.a1&&Math.abs(Ce)<ao.hw)return!1;const Ye=me>Ao-.55?1.15:et;let qt=me>=-1.38&&me<q0.a1-.34&&Math.abs(Ce)<Ye-.22;if(c1(me,Ce,.22)&&(qt=!0),me>=0&&me<q0.a1&&Math.abs(Ce)<et&&!qt)return!1;for(const W0 of No){const ro=qs(W0,B,he);ro.d<=W0.hw-.05&&ro.s>=W0.walk[0]&&ro.s<=W0.walk[1]&&(qt=!0)}if(!qt)for(const W0 of vo)So(W0,B,he,-.22)&&(qt=!0);!qt&&B>t0.x0+.25&&B<t0.x1&&he>t0.z0+.25&&he<t0.z1-.25&&(qt=!0),!qt&&B>-137.65&&B<-119.7&&he>85.8&&he<99.3&&(qt=xn(B,he)||B>-137.58+Math.max(0,he-89.43)*.45&&B<-121&&he>86.3&&he<98);const[Je,r0]=gt(Xa,B,he);Je>=-.56&&Je<Fs-.22&&Math.abs(r0)<.31&&(qt=!0);const[y0,g0]=gt(qo,B,he);if(y0>=0&&y0<p0.end&&(g0<-.6||g0>p0.across[1])&&Math.abs(g0)<1.4||y0>2.4&&y0<3.7&&Math.abs(g0)>.61&&Math.abs(g0)<1.4||(qt=sc(B,he)||ol(B,he)||U1(B,he)||(cc(B,he)??qt),tc(B,he)||!qt&&!Qi(B,he))||B<-181&&he>9&&he<25.3&&(rs(B,he,ar)||R1(B,he,ar)<.25)||he>89&&he<101&&B<-134&&B>-140&&(rs(B,he,u1)||R1(B,he,u1)<.22))return!1;const[M0,_0]=gt(R0,B,he);if(M0>To-1.39&&M0<To-.78&&Math.abs(_0)>.8&&Math.abs(_0)<1.8||M0>-.78&&M0<.1&&Math.abs(_0)>.63&&Math.abs(_0)<1.9)return!1;const[P0,j0]=gt(Xt,B,he);if(Ql(P0,j0)||P0>-1&&P0<.4&&Math.abs(j0)>.51&&Math.abs(j0)<3.9)return!1;const[v0,po]=gt(K0,B,he);if(Math.abs(v0-go+.15)<.36&&Math.abs(po)>.9&&Math.abs(po)<k0+.3||v0>Lo-.48&&v0<Lo+.15&&Math.abs(po)>1.14&&Math.abs(po)<1.94||ll(B,he,.38)||cl(B,he,.38))return!1;for(const W0 of P)if(Math.hypot(B-W0.x,he-W0.z)<W0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=E2(t,z,s.foliageDensity,(B,he,me)=>m1(B,he,me),A.balls);n.add(D.group);const $=Bl(D.group,t,s.foliageDensity);for(const B of D.obstacles)P.push(B);await r();const N=[];for(const B of z.lanterns.filter(he=>he.hanging)){const he=new $i(16761993,1.3,6.5,2);he.position.set(B.x,B.y-.9,B.z),he.castShadow=!1,n.add(he),N.push(he)}const te=[];{const[B,he]=ee(Re,Ao/2,0);te.push([B,he,Re.ax,Re.az,Ao/2,et,cs,2.4]);const[me,Ce]=ee(K0,(go+Lo)/2,0),[Ye,qt]=ee(R0,To/2,0);te.push([Ye,qt,R0.ax,R0.az,To/2,1.27,Ho,1.5]),te.push([me,Ce,K0.ax,K0.az,(go-Lo)/2,k0,Ho,2.2])}ma("covered passages",te.length,Ht.uCoverA.value.length),te.forEach((B,he)=>{Ht.uCoverA.value[he].set(B[0],B[1],B[2],B[3]),Ht.uCoverB.value[he].set(B[4],B[5],B[6],B[7])});const K=te.map(B=>({cx:B[0],cz:B[1],ax:B[2],az:B[3],halfLen:B[4]+1.2,halfWidth:B[5]+.2,height:B[6]+.2,density:.2}));{const B=q0.a0,he=ao.a1,[me,Ce]=ee(Re,(B+he)/2,0);K.push({cx:me,cz:Ce,ax:Re.ax,az:Re.az,halfLen:(he-B)/2,halfWidth:q0.hw+.2,height:3.6,density:.18})}ma("shaft air boxes",K.length,$0.air);const Q=(B,he)=>{for(const me of te){const Ce=B-me[0],Ye=he-me[1],qt=Ce*me[2]+Ye*me[3],Je=-Ce*me[3]+Ye*me[2];if(Math.abs(qt)<me[4]&&Math.abs(Je)<me[5]+.1)return Math.min(1,(me[4]-Math.abs(qt))/2)}return 0},de=(B,he)=>{for(const Ye of Xr.mats){const qt=B-Ye.x,Je=he-Ye.z,r0=Math.cos(Ye.angle),y0=Math.sin(Ye.angle);if(Math.abs(r0*qt+y0*Je)<Ye.along&&Math.abs(-y0*qt+r0*Je)<Ye.across)return"pebble"}const[me,Ce]=gt(Re,B,he);if(c1(me,Ce)&&Math.abs(Ce)>et)return"tile";if(me>0&&me<1.65&&Ce>.12&&Ce<et)return"rubber";for(const Ye of vo)if(So(Ye,B,he)&&Ye.kind===2)return"glaze";if(U1(B,he)&&Ar(B,he)[0]>=.15)return"tile";if(xn(B,he)||he>85&&B>-139)return"deck";for(const Ye of No)if(qs(Ye,B,he).d<Ye.hw&&Ye.kind===2)return"glaze";return"tile"},ve=r3([{f:Re,a0:.2,a1:Ao,c0:-et+.05,c1:et-.05,y0:He+.1,y1:cs-.1,n:1400},{f:Re,a0:Ao,a1:ao.a1,c0:-1.7,c1:ao.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(ve.group),e.add(n),o(1,"Ready");const we=[...D.emitters,{x:h1[0],z:h1[1],kind:"pool"},{x:l1[0],z:l1[1],kind:"pool"}];return{group:n,sections:$,mats:t,arch:z,walkable:S,groundY:Nr,surfaceAt:de,coverAt:Q,airs:K,lights:N,emitters:we,motes:ve}}const c3=2.1,dr=3.8,l3=.75;class h3{constructor(o){$e(this,"x",0);$e(this,"z",0);$e(this,"yaw",0);$e(this,"pitch",0);$e(this,"eye",1.62);$e(this,"y",0);$e(this,"vx",0);$e(this,"vz",0);$e(this,"phase",0);$e(this,"crouchT",0);$e(this,"yawVel",0);$e(this,"dip",0);$e(this,"lastGround",0);$e(this,"onStep",null);$e(this,"speed",0);this.env=o}teleport(o,s,n,t,r){this.x=o,this.z=s,this.yaw=n*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,n){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?l3:s.run?dr:c3,a=Math.sin(this.yaw),c=-Math.cos(this.yaw),d=Math.cos(this.yaw),f=Math.sin(this.yaw);let l=a*s.move.y+d*s.move.x,i=c*s.move.y+f*s.move.x;const h=Math.hypot(l,i);h>1&&(l/=h,i/=h);const p=l*r,m=i*r,v=h>.01?7:9;this.vx+=(p-this.vx)*Math.min(1,o*v),this.vz+=(m-this.vz)*Math.min(1,o*v);const g=this.x,b=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const S=this.vx*o/x,D=this.vz*o/x,$=this.x+S,N=this.z+D;this.env.walkable($,N)?(this.x=$,this.z=N):this.env.walkable($,this.z)?(this.x=$,this.vz*=.5):this.env.walkable(this.x,N)?(this.z=N,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-g,this.z-b);this.speed=o>0?y/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,n){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,a=Math.min(1,this.speed/dr),c=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),f=Math.sin(n*1.6)*.004*r,l=Math.cos(this.yaw),i=Math.sin(this.yaw);o.position.set(this.x+l*d,this.y+t+c+f-this.dip*r,this.z+i*d),o.rotation.order="YXZ";const h=Wt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,h)}}function pr(e,o,s=!1){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);let c=0,d=0,f=0;for(let l=0;l<n;l++){const i=Math.random()*2-1;s?(c=.99765*c+i*.099,d=.963*d+i*.2965,f=.57*f+i*1.0526,a[l]=(c+d+f+i*.1848)*.18):a[l]=i}}return t}function ur(e,o,s){const n=Math.floor(e.sampleRate*o),t=e.createBuffer(2,n,e.sampleRate);for(let r=0;r<2;r++){const a=t.getChannelData(r);for(let c=0;c<n;c++){const d=c/e.sampleRate;a[c]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const c of s){const d=Math.floor((c+r*.0031)*e.sampleRate);d<n&&(a[d]+=.6*(1-c/o))}}return t}class f3{constructor(o){$e(this,"ctx",null);$e(this,"master");$e(this,"dry");$e(this,"wetIn");$e(this,"wetOut");$e(this,"passageSend");$e(this,"courtSend");$e(this,"noise");$e(this,"pink");$e(this,"cicadas",[]);$e(this,"pools");$e(this,"poolGain");$e(this,"poolPanner");$e(this,"outside");$e(this,"nextSong",0);$e(this,"nextVoice",0);$e(this,"birds");$e(this,"whistle");$e(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=pr(s,3),this.pink=pr(s,6,!0);const n=s.createBiquadFilter();n.type="highpass",n.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(n).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=ur(s,.75,[.009,.018,.027,.041,.055]);const a=s.createConvolver();a.buffer=ur(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=s,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,s,n,t=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=t,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=s,a.positionZ.value=n,a}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const c=o.createOscillator();c.frequency.value=.07;const d=o.createGain();d.gain.value=.009,c.connect(d).connect(a.gain),c.start(),t.connect(r).connect(a).connect(this.outside)}for(const[t,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=750,c.Q.value=-3;const d=o.createGain();d.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/r;const l=o.createGain();l.gain.value=.022,f.connect(l).connect(d.gain);const i=o.createGain();i.gain.value=420,f.connect(i).connect(c.frequency),f.start(),this.loop(this.pink,a).connect(c).connect(d).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,n=[];for(const t of s)n.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&n.push(t);for(const t of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const c=o.createGain();c.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const f=o.createGain();f.gain.value=.5,d.connect(f).connect(c.gain),d.start();const l=o.createGain();l.gain.value=0;const i=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(a).connect(c).connect(l).connect(i),i.connect(this.dry),i.connect(this.wetIn),this.cicadas.push({g:l,p:i,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const c=o.createGain();c.gain.value=300,a.connect(c).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const n=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(i=>{const h=Math.hypot(o-i.x,s-i.z);return h>5&&h<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const c=this.panner(a.x,4.4,a.z,8,.65);c.connect(this.outside);const d=.91+Math.random()*.18;let f=n.currentTime+.04;const l=(i,h,p,m,v)=>{const g=n.createOscillator();g.setPeriodicWave(this.whistle);const b=i*(.9+Math.random()*.2);g.frequency.setValueAtTime(h*d,f),g.frequency.exponentialRampToValueAtTime(p*d,f+b*.32),g.frequency.exponentialRampToValueAtTime(m*d,f+b*.86),g.frequency.exponentialRampToValueAtTime(m*d*.92,f+b);const x=n.createGain();x.gain.setValueAtTime(0,f);const y=v*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(y,f+.012),x.gain.exponentialRampToValueAtTime(y*.65,f+b*.62),x.gain.linearRampToValueAtTime(0,f+b),g.connect(x).connect(c),g.start(f),g.stop(f+b),f+=b+.008+Math.random()*.014};if(!t)l(.19,1740,2310,2100,.021),l(.1,2040,1790,1590,.016),f+=.08+Math.random()*.12,l(.13,1470,1690,2590,.019),Math.random()<.7&&l(.15,2610,2490,1780,.014);else{l(.095,2980,3550,2460,.012),f+=.1;const i=3+Math.floor(Math.random()*4);for(let h=0;h<i;h++){const p=3420-h*95;l(.062,p,p*1.15,p*.75,.012-h*.001)}}this.nextSong=f+2.2+Math.random()*4.8}step(o,s,n){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,a=t.createBufferSource();a.buffer=this.noise;const c=t.createBiquadFilter(),d=t.createBiquadFilter(),f=t.createGain(),l=(n?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let i=.06;switch(o){case"glaze":c.type="bandpass",c.frequency.value=3200,c.Q.value=1.5,i=.09;break;case"pebble":c.type="bandpass",c.frequency.value=2200,c.Q.value=.6,i=.12;break;case"rubber":c.type="lowpass",c.frequency.value=320,c.Q.value=.7,i=.08;break;case"deck":c.type="bandpass",c.frequency.value=1500,c.Q.value=1,i=.05;break;default:c.type="bandpass",c.frequency.value=2400,c.Q.value=1.1,i=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(.32*l,r+.004),f.gain.exponentialRampToValueAtTime(.001,r+i),a.playbackRate.value=.94+Math.random()*.12,a.connect(c).connect(d).connect(f),f.connect(this.dry),f.connect(this.wetIn),a.start(r,Math.random()*2,i+.02),o==="pebble")for(let h=1;h<3;h++){const p=t.createBufferSource();p.buffer=this.noise;const m=t.createGain();m.gain.setValueAtTime(0,r+h*.025),m.gain.linearRampToValueAtTime(.12*l,r+h*.025+.003),m.gain.exponentialRampToValueAtTime(.001,r+h*.025+.04),p.connect(c),p.connect(m).connect(this.dry),p.start(r+h*.025,Math.random()*2,.05)}}update(o,s,n,t,r,a){if(!this.ctx)return;const c=this.ctx,d=c.listener,f=c.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,f,.05),d.positionY.setTargetAtTime(s,f,.05),d.positionZ.setTargetAtTime(n,f,.05),d.forwardX.setTargetAtTime(Math.sin(t),f,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(t),f,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,f,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),f,.3),this.cicadas.forEach((h,p)=>{const m=Math.max(0,Math.sin(a*(.09+p*.013)+p*2.1));h.g.gain.setTargetAtTime(.019*m*m*(1-.6*r),f,.5)});let l=1/0,i;for(const h of this.pools){const p=Math.hypot(o-h.x,n-h.z);p<l&&(l=p,i=h)}i&&(this.poolPanner.positionX.value=i.x,this.poolPanner.positionZ.value=i.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-l/14),f,.4),this.outside.gain.setTargetAtTime(1-r*.59,f,.32),this.enabled&&f>=this.nextSong&&this.song(o,n)}}const li=b0([-100.46,74.56],[45.08,-26.42]),d3=(e,o)=>ee(li,e,o),T3=(e,o)=>gt(li,e,o),p3={x0:-125,x1:-46,z0:38,z1:154};function aa(e,o,s,n,t,r,a){const[c,d]=d3(n,t);return{id:e,label:o,photo:"IMG_"+s,x:c,z:d,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ln=[aa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),aa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),aa("E2B","Eva · bench",2727,38.4,0,235,-20),aa("E2C","Teodoro · inland",2493,0,40,329.6,-15),aa("E2D","Eva · paving",2732,18.8,0,218,-45),aa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[hn,mr]=gi.find(e=>e.id==="jorge").points,u3=b0([hn[0],hn[1]],[mr[0]-hn[0],mr[1]-hn[1]]),m3=(e,o)=>ee(u3,e,o),v3={x0:-140,x1:-15,z0:100,z1:198};function na(e,o,s,n,t,r,a,c){const[d,f]=m3(n,t);return{id:e,label:o,photo:"IMG_"+s,x:d,z:f,yaw:r,pitch:a,fov:62,note:c}}const fn=[na("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),na("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),na("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),na("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),na("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),na("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],g3=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),w3=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],x3={x0:-130,x1:49,z0:90,z1:245},dn=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...w3,...g3],z0=e=>document.getElementById(e);function Aa(e,o){z0("loader-bar").style.width=Math.round(e*100)+"%",z0("loader-text").textContent=o}function w1(e){const o=z0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",z0("loader").hidden=!0}const b3=()=>new Promise(e=>requestAnimationFrame(()=>e()));function y3(e,o){if(So(vo[1],e,o)||So(vo[2],e,o))return"Calle Elena · covered walkway";if(So(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>t0.x0&&e<t0.x1&&o>t0.z0&&o<t0.z1)return"North pool";let s="",n=9;for(const t of No){const r=qs(t,e,o).d;r<n&&(n=r,s=t.name)}return s}async function M3(){var Fe;const e=yc(),o=dn.find(X=>{var ie;return X.id===((ie=e.cam)==null?void 0:ie.toUpperCase())}),s=ln.find(X=>{var ie;return X.id===((ie=e.cam)==null?void 0:ie.toUpperCase())}),n=fn.find(X=>{var ie;return X.id===((ie=e.cam)==null?void 0:ie.toUpperCase())}),t=s?ln[0]:n?fn[0]:o?dn[0]:r1[0];!s&&!o&&!n&&Ol();{const X=new URLSearchParams(location.search);X.get("el")&&(fa.el=Number(X.get("el"))),X.get("az")&&(fa.az=Number(X.get("az")))}ka&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=z0("view"),a=new sr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:ka&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=sr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new Vc(r,()=>a.value)}catch(X){w1("WebGL 2 is required. "+X.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){w1("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const d=c.renderer,f=new y1,l=new Ui(62,16/9,.05,400);f.add(l),Aa(.05,"Lighting the sky");const i=new Xc(d);f.add(i.dome);const h=new Bi(16777215,1);h.castShadow=!0,f.add(h,h.target),c.sun=h;const p=new Oi(16773596,0,22,.42,.55,1.6);p.position.set(.12,-.18,0),p.target.position.set(0,-.3,-4),l.add(p,p.target);let m=t.shafts??1;c.viewEV=t.ev??0;let v=O1(a.value.time);const g=()=>{v=O1(a.value.time),h.color.copy(v.colour),h.intensity=Ht.uSunIntensity.value,c.sunColor.copy(v.colour).multiplyScalar(Ht.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*m,c.flare=a.value.time==="midday"?.5:1,Hl(h,v.dir,Ys[a.value.quality].shadowSize,s?p3:n?v3:o&&x3),d.shadowMap.needsUpdate=!0,i.refreshEnvironment(f);const X=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),ie=Ht.uSunIntensity.value*Math.pow(X,.6)*.42*(1+.9*Ht.uSkyWarm.value);Ht.uGroundBounce.value.setRGB(v.colour.r*.4*ie,v.colour.g*.26*ie,v.colour.b*.17*ie)},b=Ys[a.value.quality];c.setQuality(b);const x=()=>Math.min(window.devicePixelRatio||1,2),y=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[X,ie]=y();c.fit(X,ie,e.w?1:x()),l.aspect=X/ie,l.fov=X<ie?78:62,l.updateProjectionMatrix()};z(),g(),Aa(.15,s?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await b3();const k=s||n||o?null:Yl().catch(X=>(console.warn("Miguel banana unavailable",X),null)),A=s?(await qn(async()=>{const{buildEva:X}=await import("./index-BSm2RjMS.js");return{buildEva:X}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(f):n?(await qn(async()=>{const{buildJorge:X}=await import("./index-DNwVyKuy.js");return{buildJorge:X}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(f):o?await(await qn(async()=>{const{buildCoast:X}=await import("./index-C7lXvDIf.js");return{buildCoast:X}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(f):await i3(f,(X,ie)=>Aa(.15+.7*X,ie),b),P=await k;P&&((Fe=A.group.getObjectByName("W1"))==null||Fe.add(P)),c.setAirBoxes(A.airs),d.shadowMap.needsUpdate=!0;const S=new h3({walkable:A.walkable,groundY:A.groundY});function D(X=!1){var ie;(ie=A.sections)!=null&&ie.update(S.x,S.z,X)&&(d.shadowMap.needsUpdate=!0)}const $=new f3(A.emitters);$.setEnabled(a.value.sound);const N=s??n??o??bc(e.cam),te=(X,ie=!0)=>{S.teleport(X.x,X.z,X.yaw,X.pitch,X.y),D(!0);const be=X.time??"golden";ie&&(c.viewEV=X.ev??0);const Oe=X.sunEl??NaN,lt=X.sunAz??NaN,je=ie?X.warm??0:Ht.uSkyWarm.value,st=!(Object.is(_s.el,Oe)&&Object.is(_s.az,lt))||je!==Ht.uSkyWarm.value;if(Ht.uSkyWarm.value=je,ie&&(m=X.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*m,_s.el=Oe,_s.az=lt),ie&&(!e.time&&a.value.time!==be||st)){e.time||(a.value.time=be),g();const De=document.getElementById("s-time");De&&(De.value=be)}if(c.glareWorld=null,c.glareAmt=0,ie&&X.glare){S.apply(l,0,0),l.updateMatrixWorld();const Xe=new L(X.glare[0]*2-1,X.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();c.glareWorld=l.position.clone().addScaledVector(Xe,11),c.glareAmt=X.glare[2]}const Ge=z0("compare");Ge.src="photos-ref/"+X.photo+".jpg"};te(N??t,!!N),S.apply(l,0,0),Aa(.92,"Compiling shaders"),await d.compileAsync(f,l),Aa(1,"Ready"),z0("loader").hidden=!0;let K=e.autostart||!e.hud?"play":"title",de=!!N&&(!e.hud||e.autostart)&&!e.hud;const ve=new Set,we={move:new O0,run:!1,crouch:!1,lookDX:0,lookDY:0};let B=!1,he=!1;const me={id:-1,x:0,y:0,cx:0,cy:0},Ce={id:-1,x:0,y:0};let Ye=!1,qt=0,Je=0;const r0=.0022,y0=z0("hud"),g0=z0("panel"),M0=z0("title"),_0=X=>{const ie=z0("toast");ie.textContent=X,ie.classList.add("show"),clearTimeout(_0.h),_0.h=window.setTimeout(()=>ie.classList.remove("show"),1800)},P0=X=>{K=X,M0.hidden=X!=="title",y0.hidden=X==="title"||!e.hud,g0.hidden=X!=="pause",X!=="play"&&document.pointerLockElement&&document.exitPointerLock()};P0(K);const j0=()=>{K==="play"&&a.value.sound&&$.start()};window.addEventListener("click",j0),window.addEventListener("pointerdown",j0),window.addEventListener("touchend",j0,{passive:!0});const v0=()=>{if(!(ka||!e.hud))try{const X=r.requestPointerLock();X&&typeof X.catch=="function"&&X.catch(()=>{})}catch{}};z0("explore").addEventListener("click",()=>{de=!1,P0("play"),v0()});const po=()=>P0("pause");z0("title-gear").addEventListener("click",po),z0("btn-pause").addEventListener("click",po),z0("panel-close").addEventListener("click",()=>P0(M0.hidden||K!=="title"?"play":"title")),z0("btn-resume").addEventListener("click",()=>{P0("play"),v0()}),z0("btn-restart").addEventListener("click",()=>{te(t),P0("play"),v0(),_0(s?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&K==="play"&&!ka&&P0("pause")}),r.addEventListener("click",()=>{K==="play"&&!document.pointerLockElement&&v0()}),window.addEventListener("keydown",X=>{var ie,be;X.repeat||j0(),ve.add(X.code),X.code==="Escape"&&(K==="pause"?(P0("play"),v0()):K==="play"&&P0("pause")),K==="play"&&(X.code==="KeyF"&&!X.shiftKey&&(a.set("flashlight",!a.value.flashlight),_0(a.value.flashlight?"Torch on":"Torch off")),X.code==="KeyF"&&X.shiftKey&&((be=(ie=document.documentElement).requestFullscreen)==null||be.call(ie)),X.code==="KeyG"&&(a.set("bounce",!a.value.bounce),_0(a.value.bounce?"Bounced light on":"Bounced light off")),X.code==="KeyC"&&(B=!B),X.code==="KeyP"&&C0())}),window.addEventListener("keyup",X=>ve.delete(X.code)),window.addEventListener("blur",()=>ve.clear()),document.addEventListener("mousemove",X=>{K==="play"&&(document.pointerLockElement===r?(we.lookDX+=X.movementX*r0,we.lookDY+=X.movementY*r0):Ye&&(we.lookDX+=(X.clientX-qt)*r0*1.4,we.lookDY+=(X.clientY-Je)*r0*1.4,qt=X.clientX,Je=X.clientY))}),r.addEventListener("mousedown",X=>{Ye=!0,qt=X.clientX,Je=X.clientY}),window.addEventListener("mouseup",()=>Ye=!1);const W0=z0("stick"),ro=W0.querySelector("i");W0.addEventListener("touchstart",X=>{const ie=X.changedTouches[0],be=W0.getBoundingClientRect();me.id=ie.identifier,me.cx=be.left+be.width/2,me.cy=be.top+be.height/2,me.x=(ie.clientX-me.cx)/(be.width/2),me.y=(ie.clientY-me.cy)/(be.height/2),X.preventDefault()},{passive:!1});const Go=X=>{for(const ie of Array.from(X.changedTouches))if(ie.identifier===me.id){const be=W0.getBoundingClientRect();let Oe=(ie.clientX-me.cx)/(be.width/2),lt=(ie.clientY-me.cy)/(be.height/2);const je=Math.hypot(Oe,lt);je>1&&(Oe/=je,lt/=je),me.x=Oe,me.y=lt,ro.style.transform="translate("+Oe*34+"px,"+lt*34+"px)"}else ie.identifier===Ce.id&&(we.lookDX+=(ie.clientX-Ce.x)*.0048,we.lookDY+=(ie.clientY-Ce.y)*.0048,Ce.x=ie.clientX,Ce.y=ie.clientY);X.preventDefault()},H0=X=>{for(const ie of Array.from(X.changedTouches))ie.identifier===me.id&&(me.id=-1,me.x=me.y=0,ro.style.transform=""),ie.identifier===Ce.id&&(Ce.id=-1)};r.addEventListener("touchstart",X=>{if(K!=="play")return;const ie=X.changedTouches[0];Ce.id<0&&(Ce.id=ie.identifier,Ce.x=ie.clientX,Ce.y=ie.clientY),X.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Go,{passive:!1}),window.addEventListener("touchend",H0),window.addEventListener("touchcancel",H0),z0("btn-crouch").addEventListener("click",()=>B=!B),z0("btn-run").addEventListener("click",()=>{he=!he,z0("btn-run").classList.toggle("on",he)}),z0("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Mt=[["exposure",X=>(X>=0?"+":"")+X.toFixed(1)+" EV"],["bodycam",X=>Math.round(X*100)+"%"],["motion",X=>Math.round(X*100)+"%"],["sharpness",X=>Math.round(X*100)+"%"]];for(const[X,ie]of Mt){const be=z0("s-"+X),Oe=z0("o-"+X);be.value=String(a.value[X]),Oe.textContent=ie(Number(be.value)),be.addEventListener("input",()=>{a.set(X,Number(be.value)),Oe.textContent=ie(Number(be.value))})}const i0=z0("s-quality"),w0=()=>i0.querySelectorAll("button").forEach(X=>X.classList.toggle("on",X.dataset.q===a.value.quality));w0(),i0.querySelectorAll("button").forEach(X=>X.addEventListener("click",()=>{const ie=X.dataset.q;a.set("quality",ie),c.setQuality(Ys[ie]),z(),g(),w0(),_0(Ys[ie].label)}));const Z0=z0("s-time");Z0.value=a.value.time,Z0.addEventListener("change",()=>{a.set("time",Z0.value),g()});const c0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[X,ie]of c0){const be=z0(X);be.checked=!!a.value[ie],be.addEventListener("change",()=>a.set(ie,be.checked))}a.on((X,ie)=>{for(const[be,Oe]of c0)Oe===ie&&(z0(be).checked=!!X[Oe]);ie==="sound"&&($.setEnabled(X.sound),X.sound&&$.start())});const Y0=z0("photo-views");for(const X of[...r1,...dn,...fn,...ln]){const ie=document.createElement("button");ie.innerHTML="<b>"+X.id+"</b>"+X.label,ie.title=X.note+" ("+X.photo+")",ie.addEventListener("click",()=>{if(ln.includes(X)!==!!s||dn.includes(X)!==!!o||fn.includes(X)!==!!n){const be=new URL(location.href);be.searchParams.set("cam",X.id),location.assign(be);return}te(X),P0("play"),v0()}),Y0.appendChild(ie)}const A0=z0("t-compare");A0.addEventListener("change",()=>z0("compare").hidden=!A0.checked);const C0=()=>{c.render(f,l,{time:performance.now()/1e3,dt:1/60});const X=r.toDataURL("image/jpeg",.92),ie=document.createElement("a"),be=new Date,Oe=lt=>String(lt).padStart(2,"0");ie.download="villacana-"+be.getFullYear()+"-"+Oe(be.getMonth()+1)+"-"+Oe(be.getDate())+"T"+Oe(be.getHours())+"-"+Oe(be.getMinutes())+"-"+Oe(be.getSeconds())+".jpg",ie.href=X,ie.click(),_0("Still saved")};z0("btn-save").addEventListener("click",C0),window.addEventListener("resize",z);let co=performance.now(),Kt=0,H=0,ne=0,ue=0,xe="",_e=0;const ge={camera:l,pipeline:c,scene:f,store:a,world:A,player:S,frames:0,fps:0,openPanel:po,goHero:te};window.__pilot=ge;const Pe=X=>{const ie=Math.min(.1,(X-co)/1e3);co=X;const be=X/1e3;Ht.uTime.value=be;const Oe=a.value;if(Ht.uBounce.value+=((Oe.bounce?1:0)-Ht.uBounce.value)*Math.min(1,ie*6),p.intensity=Oe.flashlight?14:0,K==="play"&&!de){const lt=je=>ve.has(je)?1:0;we.move.set(lt("KeyD")-lt("KeyA")+me.x,lt("KeyW")+lt("ArrowUp")-lt("KeyS")-lt("ArrowDown")-me.y),we.lookDX+=(lt("ArrowRight")-lt("ArrowLeft"))*ie*1.8,we.run=ve.has("ShiftLeft")||ve.has("ShiftRight")||he||Math.hypot(me.x,me.y)>.95,we.crouch=B,S.update(ie,we,Oe.motion)}else K==="title"&&(we.lookDX=Math.sin(be*.15)*6e-4,we.lookDY=0,we.move.set(0,0),S.update(ie,we,Oe.motion));if(we.lookDX=0,we.lookDY=0,S.apply(l,de?0:Oe.motion,be),D(),i.follow(l),$.update(l.position.x,l.position.y,l.position.z,S.yaw,A.coverAt(S.x,S.z),be),K==="play"&&e.hud){const lt=s?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":y3(S.x,S.z);lt!==xe&&(xe=lt,_e=be,z0("place").textContent=lt),z0("place").style.opacity=be-_e<3.5?"1":"0"}A.motes.group.visible=Oe.shafts,A.motes.bind(h,c.height/(2*Math.tan(l.fov*Math.PI/360))),c.render(f,l,{time:be,dt:ie}),Kt++,ue++,ne+=ie,ne>1&&(H=ue/ne,ue=0,ne=0),ge.frames=Kt,ge.fps=Math.round(H),requestAnimationFrame(Pe)};S.onStep=X=>$.step(A.surfaceAt(S.x,S.z),X,we.crouch),requestAnimationFrame(Pe)}M3().catch(e=>w1(String(e&&e.message?e.message:e)));export{Vt as M,li as a,r3 as b,u3 as c,m3 as d,Dr as e,J2 as f,K2 as g,rs as h,R1 as i,T3 as l,Te as m,E1 as p,G0 as r,gt as t,fo as x};
