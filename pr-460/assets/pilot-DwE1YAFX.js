const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BZ0-uWvN.js","./asset-Bs08ZrUl.js","./RoundedBoxGeometry-Cu98pNIq.js","./skeleton-DFbt8Vyp.js","./materials-CQ5uf7l1.js","./materials-C-TGnGPh.js","./modulepreload-polyfill-B5Qt9EMX.js","./middle_pool-BDdoJOjC.js","./junction_lawns-VMulb-x5.js","./index-CIccIvn7.js","./jorge-lane-Fvfu3crW.js","./pool-levels-BV4iup9R.js","./index-BLyGYLk2.js","./smooth-path-DaC1TXw_.js","./paseo-details-BtMJPPQA.js","./catalog-C1uKVPG_.js"])))=>i.map(i=>d[i]);
var yi=Object.defineProperty;var Mi=(e,o,s)=>o in e?yi(e,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[o]=s;var Ue=(e,o,s)=>Mi(e,typeof o!="symbol"?o+"":o,s);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as zr,a as p0,g as mn,l as zi,c as Ws,p as Oo,t as qa,m as fn,d as Jo,e as i1,n as ao,w as U0,f as qn,h as q0,G as ki,i as c1,j as Bn,k as ps,o as N1,s as Si,_ as Na}from"./middle_pool-BDdoJOjC.js";import{V as yo,C as ct,b as V,D as Pi,R as E1,H as Ga,B as Mo,F as G0,O as Ai,S as T1,M as Qt,c as I1,W as kr,L as On,d as O0,e as B0,U as l1,A as Ei,f as Ti,g as Ii,N as qi,h as Gi,P as Di,i as _i,j as ji,I as Yo,k as Wi,l as Ci,m as Li,n as Ri,o as Da,p as Sr,q as Pr,r as Fi,s as Ni,t as qo,G as Co,u as _a,v as Wt,w as V1,a as Vi,x as Cs,y as q1,Q as ws,z as ns,E as Ar,J as $i,K as Ui,T as G1,X as Ao,Y as ms,Z as Er,_ as h1,$ as wa,a0 as vo,a1 as Ro,a2 as Bi,a3 as Oi,a4 as Hi,a5 as $1,a6 as Mn,a7 as qs,a8 as Tr,a9 as Yi,aa as Xi,ab as Ki,ac as Zi,ad as Ji,ae as Qi,af as ec}from"./asset-Bs08ZrUl.js";import{c as oo,a as ja,d as U1,b as Va,e as xs,l as B1,f as tc,g as xa}from"./junction_lawns-VMulb-x5.js";function ba(e){let o=0;for(let s=0;s<e.length;s++){const a=e[s],t=e[(s+1)%e.length];o+=a[0]*t[1]-t[0]*a[1]}return o/2}function rs(e,o,s){let a=!1;for(let t=0,r=s.length-1;t<s.length;r=t++){const n=s[t][0],c=s[t][1],d=s[r][0],h=s[r][1];c>o!=h>o&&e<(d-n)*(o-c)/(h-c)+n&&(a=!a)}return a}function Ir(e,o,s,a,t,r){const n=t-s,c=r-a,d=n*n+c*c;let h=d>0?((e-s)*n+(o-a)*c)/d:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(e-(s+h*n),o-(a+h*c))}function O1(e,o,s){let a=1/0;for(let t=0;t+1<s.length;t++)a=Math.min(a,Ir(e,o,s[t][0],s[t][1],s[t+1][0],s[t+1][1]));return a}function oc(e){let o=1/0,s=1/0,a=-1/0,t=-1/0;for(const r of e)o=Math.min(o,r[0]),s=Math.min(s,r[1]),a=Math.max(a,r[0]),t=Math.max(t,r[1]);return[o,s,a,t]}function M0(e,o){const s=Math.hypot(o[0],o[1]),a=o[0]/s,t=o[1]/s;return{ox:e[0],oz:e[1],ax:a,az:t,cx:-t,cz:a}}function yt(e,o,s){const a=o-e.ox,t=s-e.oz;return[a*e.ax+t*e.az,a*e.cx+t*e.cz]}function oe(e,o,s){return[e.ox+e.ax*o+e.cx*s,e.oz+e.az*o+e.cz*s]}const Kn=(e,o,s)=>Math.max(o,Math.min(s,e)),To={axis:zr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},g0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:p0.end,stoneFrom:p0.across[0]}},H1={along:8*g0.ramp.pitch-g0.gate,across:2*g0.ramp.pitch-(g0.ramp.crossPhase+1.5*g0.ramp.pitch)},Se=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Y1,apron:$a,lane:Ua}=To,qr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Y1.along.map(Se)}));
  vec2 d = p - vec2(${Y1.origin.map(Se)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Se(To.crossing)};
  pitch = apron ? ${Se($a.pitch)} : ${Se(Ua.pitch)};
  edge = (apron ? ${Se($a.edge)} : ${Se(Ua.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Se(To.slot)} : ${Se(To.crossing)}),
              w.y + (apron ? ${Se($a.crossPhase)} : ${Se(Ua.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Se(To.slot)}) < ${Se(To.slotHalfBand)}
      || abs(w.x-${Se(To.crossing)}) < ${Se(To.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:X1,ramp:sc,porch:K1}=g0,nc=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Se(X1.phase)},0.);
  vec2 landing = (p + vec2(${Se(H1.along)},${Se(H1.across)}))
                  * (${Se(X1.pitch)}/${Se(sc.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Se(K1.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Se(K1.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Gr=`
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
`,Hs=M0(To.axis.origin,To.axis.along),ts=(e,o)=>yt(Hs,e,o),zo=(e,o)=>oe(Hs,e,o),Dr=30,ac=M0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),D1=e=>oe(ac,Dr,-e),Wa=ts(...D1(0))[0],vn=[[2,.85],[6.4,.95],[To.slot,.57],[To.crossing,.57],[Wa,.6]];function dn(e){for(let o=1;o<vn.length;o++){const[s,a]=vn[o-1],[t,r]=vn[o];if(e<=t)return a+(r-a)*Math.max(0,(e-s)/(t-s))}return .6}function rc(e,o){const[s,a]=ts(e,o);return s>=2&&s<Wa&&Math.abs(a)<1.15?dn(s):void 0}function ic(e,o){const[s,a]=ts(e,o);return s>=2.2&&s<Wa+.35&&Math.abs(a)<(s<=11.45?.78:.69)}function f1(e,o){const[s,a]=ts(e,o);return s<25.6&&Math.abs(a)<2.3}function cc(e,o){const[s,a]=ts(e,o);return s>14&&s<25.7&&a>0&&a<2.25}function lc(e,o){const[s,a]=ts(e,o);return a>0&&a<1.25&&(Math.abs(s-17.48)<.93&&a>.67||Math.abs(s-22.83)<.86&&a>.54)}function ho(e){const o=e.map(s=>s.length);return()=>e.forEach((s,a)=>{s.length=o[a]})}const Gs={x:-170.47,z:63.99,turn:-45,soil:.6},Rn=93.6,Gn=Rn-ja.end,f0=-.27,Dn=-ja.across[0],$s=ja.risers.map(e=>Rn-e),pn=71.7,Ca=123;function ln(e,o){return o<Dn?f0*$s.filter(s=>e>s).length/$s.length:f0*Kn((e-Gn)/ja.end,0,1)}function hc(e,o){const[s,a]=ts(e,o);if(s>=pn&&s<=Ca&&Math.abs(a)<=.95)return ln(s,a);if(s>=94.6&&s<=96.6&&a>=-2&&a<-.95)return f0}function fc(e,o){const[s,a]=ts(e,o);return s>=64&&s<Ca-.35&&Math.abs(a)<(s<71.7?.56:.61)||s>=94.85&&s<=96.35&&a>-1.76&&a<0}function Ba(e,o){const[s,a]=zo(e,o);return{x:s,z:a}}const dc=[[26,-.45,1.5],[29.7,-.45,1.5]],Ps=M0(mn.center,mn.forward),bs=(e,o)=>oe(Ps,e,o),_r=(e,o)=>yt(Ps,e,o),{beds:pc,openings:uc,doorway:Oa,paving:d1}=zi,p1=[...d1.sections,...dc],gn=p1.slice(1).flatMap(([e,o,s],a)=>{const[t,r,n]=p1[a];return t<e?[{a:t,b:e,l:r,r:o,t:n,s}]:[]});function Z1(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[s,a]=_r(e,o),t=.23;if(s<-7.6||s>p1.at(-1)[0]-t)return!1;if(s<.35)return Math.abs(a)<mn.opening/2-t;const r=gn.find(c=>s<=c.b),n=(s-r.a)/(r.b-r.a);return a>r.l+(r.r-r.l)*n+t&&a<r.t+(r.s-r.t)*n-t}const jr=uc.map(e=>{const[o,s]=e.facade,a=s[0]-o[0],t=s[1]-o[1],r=M0(o,[a,t]);return{...e,frame:r,mid:Math.hypot(a,t)*e.at}}),to=M0([...g0.origin],[...g0.along]),J0=g0.end,_n=[0,10,18,20.78,22.212226,23.61,29.5,J0],jo=e=>-.88552083*Math.max(0,(e-29.5)/(J0-29.5)),is=(e,o=0)=>oe(to,e,o+jo(e)),Ha=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(g0.gate-g0.ramp.end)/13.2];function P0(e){const o=Math.max(1,_n.findIndex(s=>s>=e));return Ha[o-1]+(Ha[o]-Ha[o-1])*(e-_n[o-1])/(_n[o]-_n[o-1])}function La(e,o){const[s,a]=yt(to,e,o);return[s,a-jo(s)]}function mc(e,o){const[s,a]=La(e,o);if(Math.abs(s-22.212226)<.77&&a>=-2.1&&a<-1)return .6;if(s>=-1e-7&&s<=J0&&Math.abs(a)<=1)return P0(s)}function vc(e,o){const[s,a]=La(e,o);if(!(s<-.5||s>J0||Math.abs(a)>1.5))return Math.abs(s-22.212226)<.77&&a<-.74?!0:s>=-1e-7&&Math.abs(a)<(s>J0-.45?.61:.77)}const gc=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,s,a])=>[[e,s],[o,s],[o,a],[e,a]].map(([t,r])=>oe(to,t,r)));function wc(e,o){const[s,a]=yt(to,e,o);return s>11&&s<34.6&&a>-4.2&&a<5.4}const xc=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,s,a,t])=>{const[r,n]=is(Number(o));return{id:"W2-"+e,label:String(t),photo:"IMG_"+e,x:r,z:n,yaw:Number(s),pitch:Number(a),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),bc=[{s:11.45,c:-2.34,y:2.29,nx:-to.ax,nz:-to.az},{s:26.68,c:1.04,y:2.03,nx:-to.cx,nz:-to.cz}].map(({s:e,c:o,y:s,nx:a,nz:t})=>{const[r,n]=oe(to,e,o);return{x:r,y:s,z:n,nx:a,nz:t,w:.69,text:"CALLE EVA"}}),jn={x0:-186,x1:-117,z0:10,z1:126},yc={x0:-250,x1:-100,z0:-20,z1:140},Mc=36.4552,zc=-5.05,[kc,Sc]=bs(-1.45,0),[Pc,Ac]=bs(12,.14),u1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...xc,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ba(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ba(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ba(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:kc,z:Sc,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Pc,z:Ac,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function Ec(e){if(!e)return null;const o=e.toUpperCase();return u1.find(s=>s.id===o)??null}const Ys={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},sa={grain:.019,halo:.032,fringe:0,distort:.103},J1={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Tc(){const e=new URLSearchParams(location.search),o=e.get("q"),s=e.get("t"),a=t=>{const r=e.get(t);return r?Number(r):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Ys?o:null,time:s==="golden"||s==="afternoon"||s==="midday"?s:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:a("w"),h:a("h"),debug:e.get("debug")}}const An=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function na(){const e=new Pi(new Uint16Array(4),1,1,1);return e.format=E1,e.type=Ga,e.needsUpdate=!0,e}const Yt={uTime:{value:0},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new ct(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ct(.8,.6,.4)},uSkyZenith:{value:new ct(.1,.2,.4)},uSkyMid:{value:new ct(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ct(1,.5,.2)},uSkyGround:{value:new ct(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:na()},uProbeB:{value:na()},uProbeC:{value:na()},uProbeD:{value:na()},uProbeOrigin:{value:new V(0,0,0)},uProbeSize:{value:new V(1,1,1)},uProbeOn:{value:0},uPcss:{value:new yo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new yo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new yo(0,0,-100,1))},uGroundBounce:{value:new ct(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new yo(0,0,0,0))},uSkyWarm:{value:0}},_1=new Mo;_1.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));_1.setAttribute("uv",new G0([0,0,2,0,0,2],2));const Ic="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Zn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,qc=new Ai(-1,1,1,-1,0,1),Wr=new T1,j1=new Qt(_1,void 0);j1.frustumCulled=!1;Wr.add(j1);function Qo(e,o,s={}){return new I1({vertexShader:Ic,fragmentShader:e,uniforms:o,defines:s,depthTest:!1,depthWrite:!1,toneMapped:!1})}function es(e,o,s){j1.material=o,e.setRenderTarget(s),e.render(Wr,qc)}function ls(e,o,s={}){return new kr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Ga,format:E1,minFilter:On,magFilter:On,depthBuffer:!1,generateMipmaps:!1,...s})}const Gc=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Zn}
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
}`,Dc=`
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
}`;class _c{constructor(o,s){Ue(this,"rt");Ue(this,"tmp");Ue(this,"gtao");Ue(this,"blur");Ue(this,"frame",0);this.rt=ls(o,s,{type:l1}),this.tmp=ls(o,s,{type:l1}),this.gtao=Qo(Gc,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new B0},uProj:{value:new B0},uRes:{value:new O0(o,s)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Qo(Dc,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new O0(1/o,1/s)},uProjInv:{value:new B0}})}resize(o,s){this.rt.setSize(o,s),this.tmp.setSize(o,s),this.gtao.uniforms.uRes.value.set(o,s),this.blur.uniforms.uTexel.value.set(1/o,1/s)}render(o,s,a,t){const r=this.gtao.uniforms;r.tDepth.value=a,r.tG.value=t,r.uProjInv.value.copy(s.projectionMatrixInverse),r.uProj.value.copy(s.projectionMatrix),r.uFrame.value=this.frame++%16,es(o,this.gtao,this.tmp);const n=this.blur.uniforms;n.tAO.value=this.tmp.texture,n.tDepth.value=a,n.uProjInv.value.copy(s.projectionMatrixInverse),es(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const jc=`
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
}`,Wc=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Cc{constructor(o,s){Ue(this,"down",[]);Ue(this,"up",[]);Ue(this,"downMat");Ue(this,"upMat");Ue(this,"levels",5);this.downMat=Qo(jc,{tSrc:{value:null},uTexel:{value:new O0},uClamp:{value:40}}),this.upMat=Qo(Wc,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new O0},uMix:{value:.9}}),this.build(o,s)}build(o,s){for(const a of[...this.down,...this.up])a.dispose();this.down=[],this.up=[];for(let a=0;a<this.levels;a++){const t=Math.pow(2,a+1);this.down.push(ls(o/t,s/t)),this.up.push(ls(o/t,s/t))}}resize(o,s){this.build(o,s)}get output(){return this.up[0].texture}render(o,s,a,t){let r=s,n=a,c=t;for(let i=0;i<this.levels;i++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/n,1/c),es(o,this.downMat,this.down[i]),r=this.down[i].texture,n=this.down[i].width,c=this.down[i].height;let d=this.down[this.levels-1].texture,h=this.down[this.levels-1].width,f=this.down[this.levels-1].height;for(let i=this.levels-1;i>=0;i--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[i].texture,this.upMat.uniforms.uTexel.value.set(1/h,1/f),this.upMat.uniforms.uMix.value=i===this.levels-1?0:.85,es(o,this.upMat,this.up[i]),d=this.up[i].texture,h=this.up[i].width,f=this.up[i].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Lc=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Zn}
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
}`,Rc=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Zn}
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
}`,Fc=`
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
}`;class Nc{constructor(o,s){Ue(this,"merged");Ue(this,"ldr");Ue(this,"fxaa");Ue(this,"merge");Ue(this,"comp");this.merged=ls(o,s,{generateMipmaps:!0,minFilter:Ti}),this.ldr=ls(o,s,{type:l1}),this.fxaa=Qo(Fc,{tSrc:{value:null},uRes:{value:new O0(o,s)}}),this.merge=Qo(Lc,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new B0},uShaftRes:{value:new O0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new yo(0,0,0,0)},uGRes:{value:new O0(o,s)}}),this.comp=Qo(Rc,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new O0(o,s)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:sa.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:sa.halo},uFringe:{value:sa.fringe},uDistort:{value:sa.distort},uAutoExp:{value:1},uSunUV:{value:new V},uSunCol:{value:new ct},uFlare:{value:1},uGlare:{value:new V},uWarm:Yt.uSkyWarm})}resize(o,s){this.merged.setSize(o,s),this.ldr.setSize(o,s),this.comp.uniforms.uRes.value.set(o,s),this.fxaa.uniforms.uRes.value.set(o,s),this.merge.uniforms.uGRes.value.set(o,s)}setHaze(o,s,a,t){this.merge.uniforms.uHazeCol.value.set(o,s,a,t)}mergeInputs(o,s,a,t,r,n,c,d,h,f=!1){const i=this.merge.uniforms;i.tDepth.value=c??null,i.uLocalDaylight.value=!!(f&&c&&(d!=null&&d.isPerspectiveCamera)&&!(d instanceof Ei)&&!o.xr.isPresenting),d&&i.uLocalDaylight.value&&i.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(d.matrixWorld).multiply(d.projectionMatrixInverse),d&&(i.uNear.value=d.near,i.uFar.value=d.far),h&&i.uShaftRes.value.copy(h),i.tColor.value=s,i.tG.value=a,i.tAO.value=t,i.tShaft.value=r,i.tSSR.value=n,i.uAO.value=t?1:0,i.uShaft.value=r?1:0,i.uSSR.value=n?1:0,es(o,this.merge,this.merged)}finish(o,s,a,t,r){const n=this.comp.uniforms;n.uSunUV.value.copy(r.sunUV),n.uSunCol.value.copy(r.sunCol),n.uFlare.value=r.flare,r.glare?n.uGlare.value.copy(r.glare):n.uGlare.value.set(0,0,0),n.tHdr.value=s,n.tBloom.value=a,n.tExp.value=t,n.tG.value=r.gbuf,n.uCourt.value=r.court&&s===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,n.uEV.value=r.ev,n.uBodycam.value=r.bodycam,n.uSharp.value=r.sharp,n.uGrain.value=r.grain,n.uTime.value=r.time,n.uTone.value=r.tone,n.uAutoExp.value=r.auto?1:0,es(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,es(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Vc=`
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
}`;class $c{constructor(){Ue(this,"a",ls(1,1));Ue(this,"b",ls(1,1));Ue(this,"mat");Ue(this,"first",1);this.mat=Qo(Vc,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new O0(1,1)}})}get texture(){return this.a.texture}render(o,s,a,t,r,n){const c=this.mat.uniforms;c.tColor.value=s,c.tG.value=n,c.tPrev.value=this.a.texture,c.uDt.value=Math.min(r,.1),c.uFirst.value=this.first,c.uSize.value.set(a,t),this.first=0,es(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const $0={segments:24,rectangles:8,mats:4,air:4};function wn(e,o,s){if(o>s)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${s}`)}function tn(e){return{value:Array.from({length:e},()=>new yo(0,0,0,0))}}function aa(e,o){const s=new Map;for(const a of e){if(!a.id||s.has(a.id))throw Error(`Invalid or duplicate ${o} ID: ${a.id}`);s.set(a.id,a)}return s}function Uc(e){const o=aa(e,"section"),s=new Map;let a=0,t=0,r=0;for(const b of o.values()){s.set(b.id,aa(b.lanes,b.id+" lane")),aa(b.rectangles,b.id+" rectangle"),aa(b.mats,b.id+" mat");for(const x of b.lanes){if(x.pts.length<2)throw Error(`Empty lane ${b.id}/${x.id}`);a+=x.pts.length-1}t+=b.rectangles.length,r+=b.mats.length}wn("lane segments",a,$0.segments),wn("rectangles",t,$0.rectangles),wn("mats",r,$0.mats);const n=tn($0.segments),c=tn($0.segments),d=tn($0.rectangles),h=tn($0.rectangles),f=tn($0.rectangles),i=tn($0.mats),l={value:new yo(0,0,0,0)};let m=0,u=0,v=0;for(const b of o.values()){const x=s.get(b.id);for(const M of[...x.keys()].sort()){const z=x.get(M);let k=0;for(let A=1;A<z.pts.length;A++){const[P,S]=z.pts[A-1],[D,B]=z.pts[A],$=Math.hypot(D-P,B-S);if(!($>0&&Number.isFinite($)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${M}/${A-1}`);n.value[m].set(P,S,D,B),c.value[m++].set(z.hw,z.front,k,z.kind),k+=$}}for(const M of b.rectangles)d.value[u].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),h.value[u].set(M.a0,M.a1,M.c0,M.c1),f.value[u++].set(M.kind,M.y,0,0);for(const M of b.mats)i.value[v].set(M.x,M.z,M.along,M.angle),l.value.setComponent(v++,M.across)}function g(b,x,M){var k,A;const z=(A=(k=s.get(b))==null?void 0:k.get(x))==null?void 0:A.pts;if(!(z!=null&&z[M])||!z[M+1])throw Error(`Missing paving axis ${b}/${x}/${M}`);return{value:new yo(...z[M],...z[M+1])}}return{segment:g,uniforms:{uLaneA:n,uLaneB:c,uRectA:d,uRectB:h,uRectC:f,uMatA:i,uMatAcross:l}}}const Bc=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${$0.air}]; uniform vec4 uAirB[${$0.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Zn}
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
}`;class Oc{constructor(o,s,a,t){Ue(this,"rt");Ue(this,"mat");Ue(this,"frame",0);Ue(this,"invVP",new B0);wn("shaft air boxes",t.length,$0.air),this.rt=ls(o,s);const r=Array.from({length:$0.air},()=>new yo),n=Array.from({length:$0.air},()=>new yo);t.forEach((c,d)=>{r[d].set(c.cx,c.cz,c.halfLen,c.halfWidth),n[d].set(c.ax,c.az,c.density,c.height)}),this.mat=Qo(Bc,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new B0},uCam:{value:new V},uSunDir:{value:new V},uSunColor:{value:new ct},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:n}},{STEPS:String(a)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r,n){const c=t.shadow.map;if(!c)return!1;const d=this.mat.uniforms;return this.invVP.copy(s.projectionMatrix).multiply(s.matrixWorldInverse).invert(),d.tDepth.value=a,d.tShadow.value=c.texture,d.uShadowMat.value.copy(t.shadow.matrix),d.uCam.value.copy(s.position),d.uSunDir.value.copy(t.position).sub(t.target.position).normalize(),d.uSunColor.value.copy(r),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=s.near,d.uFar.value=s.far,d.uGain.value=n,d.uBias.value=Math.abs(t.shadow.bias)*1.5+2e-4,es(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Hc=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Zn}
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
}`;class Yc{constructor(o,s,a){Ue(this,"rt");Ue(this,"mat");Ue(this,"frame",0);this.rt=ls(o,s),this.mat=Qo(Hc,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new B0},uProjInv:{value:new B0},uFrame:{value:0}},{SSR_STEPS:String(a)})}resize(o,s){this.rt.setSize(o,s)}render(o,s,a,t,r){const n=this.mat.uniforms;n.tColor.value=a,n.tDepth.value=t,n.tG.value=r,n.uProj.value.copy(s.projectionMatrix),n.uProjInv.value.copy(s.projectionMatrixInverse),n.uFrame.value=this.frame++%16,es(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Xc=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Kc{constructor(o,s){Ue(this,"renderer");Ue(this,"sceneRT");Ue(this,"width",2);Ue(this,"height",2);Ue(this,"preset",Ys.balanced);Ue(this,"caps");Ue(this,"ao",null);Ue(this,"shafts",null);Ue(this,"ssr",null);Ue(this,"bloom");Ue(this,"exposure",new $c);Ue(this,"comp");Ue(this,"debugMat",Qo(Xc,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ue(this,"airs",[]);Ue(this,"sun",null);Ue(this,"sunColor",new ct(1,1,1));Ue(this,"shaftGain",1);Ue(this,"flare",1);Ue(this,"glareWorld",null);Ue(this,"glareAmt",0);Ue(this,"glareV",new V);Ue(this,"hazeDensity",.03);Ue(this,"hazeScale",1.1);Ue(this,"preRender",[]);Ue(this,"debug",null);Ue(this,"fixedExposure",null);Ue(this,"viewEV",0);Ue(this,"sunUV",new V);Ue(this,"sunTmp",new V);Ue(this,"camera",null);Ue(this,"shaftResV",new O0(1,1));this.settings=s;const a=new Ii({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=a,a.toneMapping=qi,a.outputColorSpace=Gi,a.shadowMap.enabled=!0,a.shadowMap.type=Di,a.shadowMap.autoUpdate=!1,a.autoClear=!0,a.setClearColor(0,1);const t=a.getContext(),r=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?t.getParameter(t.MAX_SAMPLES):0}}setMergeHaze(){const o=Yt.uSkyWarm.value,s=this.hazeScale;this.comp.setHaze(this.sunColor.r*s,this.sunColor.g*s*.8,this.sunColor.b*s*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,s,a,t=1){let r=o*a,n=s*a;const c=this.preset.maxPixels,d=Math.min(1,Math.sqrt(c/(r*n)))*t;r=Math.max(2,Math.round(r*d)),n=Math.max(2,Math.round(n*d)),!(r===this.width&&n===this.height&&this.sceneRT)&&(this.width=r,this.height=n,this.renderer.setPixelRatio(1),this.renderer.setSize(r,n,!1),this.build())}build(){var h,f,i,l;const o=this.width,s=this.height,a=this.preset,t=Math.min(a.msaa,this.caps.maxSamples);this.caps.msaa=t,(h=this.sceneRT)==null||h.dispose();const r=new _i(o,s);r.type=ji,this.sceneRT=new kr(o,s,{type:Ga,format:E1,count:2,samples:t,minFilter:On,magFilter:On,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const n=m=>[Math.max(2,Math.round(o*m)),Math.max(2,Math.round(s*m))];if((f=this.ao)==null||f.dispose(),this.ao=null,a.gtao!=="off"){const[m,u]=n(a.gtao==="half"?.5:1);this.ao=new _c(m,u)}(i=this.shafts)==null||i.dispose();const[c,d]=n(a.rayScale);if(this.shafts=new Oc(c,d,a.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,a.ssr!=="off"){const[m,u]=n(a.ssr==="half"?.5:1);this.ssr=new Yc(m,u,a.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,s):this.bloom=new Cc(o,s),this.comp?this.comp.resize(o,s):this.comp=new Nc(o,s),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,s,a){const t=this.renderer,r=this.settings();for(const l of this.preRender)l(t,o,s);this.camera=s,Yt.uExpTex.value=this.exposure.texture,t.setRenderTarget(this.sceneRT),t.setClearColor(0,1),t.clear(!0,!0,!0),t.render(o,s);const n=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let h=null;this.ao&&r.ao&&(this.ao.render(t,s,n,d),h=this.ao.rt.texture);let f=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(t,s,n,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let i=null;this.ssr&&r.reflections&&(this.ssr.render(t,s,c,n,d),i=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(t,c,d,h,f,i,n,s,this.shaftRes(),this.courtEnabled(r)),this.finishFrom(this.comp.merged.texture,a,r),t.setRenderTarget(null)}finishFrom(o,s,a){const t=this.renderer;if(this.bloom.render(t,o,this.width,this.height),this.exposure.render(t,this.comp.merged.texture,this.width,this.height,s.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let n=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(n=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(n=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(n=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(n=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(n=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(n=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(n=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=n,es(t,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),n=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new V(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98&&this.sunUV.set(n.x*.5+.5,n.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),n=this.glareWorld.clone().sub(this.camera.position),c=new V(0,0,-1).applyQuaternion(this.camera.quaternion);n.dot(c)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}this.comp.finish(t,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(a),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:a.exposure+this.viewEV,bodycam:a.bodycam,sharp:a.sharpness,grain:a.grain?.019:0,time:s.time,tone:a.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,s){const a=this.renderer,t=this.settings();for(const i of this.preRender)i(a,o,s);a.setRenderTarget(this.sceneRT),a.setClearColor(0,1),a.clear(!0,!0,!0),a.render(o,s);const r=this.sceneRT.depthTexture,n=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let d=null;this.ao&&t.ao&&(this.ao.render(a,s,r,c),d=this.ao.rt.texture);let h=null;this.shafts&&t.shafts&&this.sun&&this.shafts.render(a,s,r,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let f=null;return this.ssr&&t.reflections&&(this.ssr.render(a,s,n,r,c),f=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(a,n,c,d,h,f,r,s,this.shaftRes(),this.courtEnabled(t)),this.comp.merged.texture}}const as=Math.PI/180;function Zc(e,o,s){const t=e.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*t)%360,n=(357.528+.9856003*t)%360*as,c=(r+1.915*Math.sin(n)+.02*Math.sin(2*n))*as,d=(23.439-4e-7*t)*as,h=Math.asin(Math.sin(d)*Math.sin(c)),f=Math.atan2(Math.cos(d)*Math.sin(c),Math.cos(c)),l=((280.46061837+360.98564736629*t)%360+s)*as-f,m=o*as,u=Math.sin(m)*Math.sin(h)+Math.cos(m)*Math.cos(h)*Math.cos(l),v=Math.asin(u),g=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(m)-Math.tan(h)*Math.cos(m))+Math.PI;return{elevation:v/as,azimuth:(g/as%360+360)%360}}function Jc(e){const o=e.elevation*as,s=e.azimuth*as;return[Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o)]}function Qc(e){const o=Math.max(e,1.5),s=1/(Math.sin(o*as)+.15*Math.pow(o+3.885,-1.253)),t=[.115,.17,.27].map(n=>Math.exp(-n*s)),r=Math.max(...t);return[t[0]/r,t[1]/r,t[2]/r]}const el={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},un={el:NaN,az:NaN},Ds={el:NaN,az:NaN};function Q1(e){const o=el[e],s=Zc(new Date(o.when),Mc,zc);o.el!==void 0&&o.az!==void 0&&(s.elevation=o.el,s.azimuth=o.az),e==="golden"&&Number.isFinite(Ds.el)&&Number.isFinite(Ds.az)&&(s.elevation=Ds.el,s.azimuth=Ds.az),Number.isFinite(un.el)&&(s.elevation=un.el),Number.isFinite(un.az)&&(s.azimuth=un.az);const a=Jc(s),t=new V(a[0],a[1],a[2]).normalize(),r=Qc(e==="golden"?Math.min(s.elevation,Yt.uSkyWarm.value>0?5.5:8.5):s.elevation),n=new ct(r[0],r[1],r[2]);return Yt.uSunDir.value.copy(t),Yt.uSunColor.value.copy(n),Yt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(s.elevation*Math.PI/180)*3)),Yt.uSkyHorizon.value.setRGB(...o.horizon),Yt.uSkyMid.value.setRGB(...o.mid),Yt.uSkyZenith.value.setRGB(...o.zenith),Yt.uSkyGlow.value.setRGB(...o.glow),Yt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:s,dir:t,colour:n}}const tl=`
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
}`,ol=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,er=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${tl}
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
}`;function tr(e,o){const s={};e?s.MRT="1":s.ENVCOOL="1",o&&(s.DISC="1",s.MOUNTAINS="1");const a=e?er:er.replace("layout(location = 1) out highp vec4 gNormal;","");return new I1({vertexShader:ol,fragmentShader:a,defines:s,uniforms:{uSunDir:Yt.uSunDir,uSunColor:Yt.uSunColor,uSkyHorizon:Yt.uSkyHorizon,uSkyMid:Yt.uSkyMid,uSkyGain:e?Yt.uSkyGain:{value:1},uExpTex:Yt.uExpTex,uSkyZenith:Yt.uSkyZenith,uSkyGlow:Yt.uSkyGlow,uSkyGround:Yt.uSkyGround,uSkyWarm:Yt.uSkyWarm,uDisc:{value:60}},side:Ri,depthWrite:!1,depthTest:!1,toneMapped:!1})}class sl{constructor(o){Ue(this,"dome");Ue(this,"cubeRT");Ue(this,"cubeCam");Ue(this,"capScene",new T1);Ue(this,"pmrem");Ue(this,"envRT",null);this.renderer=o;const s=new Yo(1,3);this.dome=new Qt(s,tr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const a=new Qt(s,tr(!1,!1));a.frustumCulled=!1,this.capScene.add(a),this.cubeRT=new Wi(128,{type:Ga,generateMipmaps:!1}),this.cubeCam=new Ci(.1,10,this.cubeRT),this.pmrem=new Li(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const s=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=s,o.environment=s.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class $t{constructor(){Ue(this,"pos",[]);Ue(this,"nor",[]);Ue(this,"uv",[]);Ue(this,"idx",[]);Ue(this,"seeds",[]);Ue(this,"seed",0);Ue(this,"extra",{});Ue(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,s){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*s).fill(0),this.extraSize[o]=s)}vertex(o,s,a,t,r){const n=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(s[0],s[1],s[2]),this.uv.push(a,t),this.seeds.push(this.seed);for(const c of Object.keys(this.extra)){const d=this.extraSize[c],h=r&&r[c]?r[c]:new Array(d).fill(0);for(let f=0;f<d;f++)this.extra[c].push(h[f])}return n}tri(o,s,a){this.idx.push(o,s,a)}quad(o,s,a,t,r=0,n=0,c){const d=m1(o,s,t),h=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),f=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),i=this.vertex(o,d,r,n,c),l=this.vertex(s,d,r+h,n,c),m=this.vertex(a,d,r+h,n+f,c),u=this.vertex(t,d,r,n+f,c);this.tri(i,l,m),this.tri(i,m,u)}quadUV(o,s,a,t,r,n,c,d){const h=m1(o,s,t),f=this.vertex(o,h,r[0],r[1]),i=this.vertex(s,h,n[0],n[1]),l=this.vertex(a,h,c[0],c[1]),m=this.vertex(t,h,d[0],d[1]);this.tri(f,i,l),this.tri(f,l,m)}box(o,s,a,t,r,n){this.quad([o,s,n],[t,s,n],[t,r,n],[o,r,n],o,s),this.quad([t,s,a],[o,s,a],[o,r,a],[t,r,a],-t,s),this.quad([t,s,n],[t,s,a],[t,r,a],[t,r,n],n,s),this.quad([o,s,a],[o,s,n],[o,r,n],[o,r,a],-a,s),this.quad([o,r,n],[t,r,n],[t,r,a],[o,r,a],o,-n),this.quad([o,s,a],[t,s,a],[t,s,n],[o,s,n],o,a)}obox(o,s,a,t,r,n,c,d){const h=-t,f=a,i=r/2,l=n/2,m=(M,z)=>[o+a*M+h*z,s+t*M+f*z],u=m(-i,-l),v=m(i,-l),g=m(i,l),b=m(-i,l),x=(M,z)=>this.quad([M[0],c,M[1]],[z[0],c,z[1]],[z[0],d,z[1]],[M[0],d,M[1]],0,c);x(v,u),x(g,v),x(b,g),x(u,b),this.quad([u[0],d,u[1]],[b[0],d,b[1]],[g[0],d,g[1]],[v[0],d,v[1]],0,0)}horizontal(o,s,a=!0,t,r=[]){const n=[...o];for(const l of r)n.push(...l);const c=o.map(l=>new O0(l[0],l[1])),d=r.map(l=>l.map(m=>new O0(m[0],m[1]))),h=Da.triangulateShape(c,d),f=a?[0,1,0]:[0,-1,0],i=this.vertexCount;for(const l of n){const m=t?t(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],s,l[1]],f,m[0],m[1])}for(const l of h){const m=n[l[0]],u=n[l[1]],v=n[l[2]];(u[0]-m[0])*(v[1]-m[1])-(u[1]-m[1])*(v[0]-m[0])<0===a?this.tri(i+l[0],i+l[1],i+l[2]):this.tri(i+l[0],i+l[2],i+l[1])}}merge(o){const s=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const a of o.idx)this.idx.push(a+s)}build(){const o=new Mo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const s of Object.keys(this.extra))o.setAttribute(s,new G0(this.extra[s],this.extraSize[s]));return o.setIndex(this.vertexCount>65535?new Sr(this.idx,1):new Pr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function m1(e,o,s){const a=o[0]-e[0],t=o[1]-e[1],r=o[2]-e[2],n=s[0]-e[0],c=s[1]-e[1],d=s[2]-e[2];let h=t*d-r*c,f=r*n-a*d,i=a*c-t*n;const l=Math.hypot(h,f,i)||1;return h/=l,f/=l,i/=l,[h,f,i]}const nl=`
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
`,al=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Cr(e){const o=e?"np-awning-blue-stripes":"np-awning-grey",s=Oo.awnings.find(l=>l.id===o),a=qa.terraces.find(l=>l.id===(e?"north-pool-west-terrace":"north-pool-north-patios")).rise,[t,r]=e?[...s.wall].reverse():s.wall,n=r[0]-t[0],c=r[1]-t[1],d=Math.hypot(n,c),h=a+s.height+s.drop,f=e?s.depth:Math.min(1.85,s.depth),i=h-s.drop*f/s.depth;return{start:`vec2(${t.map(Se).join(",")})`,along:`vec2(${Se(n/d)},${Se(c/d)})`,width:Se(d),top:Se(h),reach:Se(f),lip:Se(i)}}const on=Cr(!0),sn=Cr(!1),rl=`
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
`,il=`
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
      vec2 origin = vec2(${Ws.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ws.axis.along.join(",")}));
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
`;function s0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},s=e.physical?new Fi({...o,clearcoat:1}):new Ni(o);return s.shadowSide=qo,s.onBeforeCompile=a=>{if(a.uniforms.uTime=Yt.uTime,a.uniforms.uWind=Yt.uWind,a.uniforms.uSunDir=Yt.uSunDir,a.uniforms.uSunColor=Yt.uSunColor,a.uniforms.uBounce=Yt.uBounce,a.uniforms.uProbeOn=Yt.uProbeOn,a.uniforms.uProbeA=Yt.uProbeA,a.uniforms.uProbeB=Yt.uProbeB,a.uniforms.uProbeC=Yt.uProbeC,a.uniforms.uProbeD=Yt.uProbeD,a.uniforms.uProbeOrigin=Yt.uProbeOrigin,a.uniforms.uProbeSize=Yt.uProbeSize,a.uniforms.uPcss=Yt.uPcss,a.uniforms.uFlash=Yt.uFlash,a.uniforms.uCoverA=Yt.uCoverA,a.uniforms.uCoverB=Yt.uCoverB,a.uniforms.uGroundBounce=Yt.uGroundBounce,a.uniforms.uSkyWarm=Yt.uSkyWarm,e.uniforms)for(const f of Object.keys(e.uniforms))a.uniforms[f]=e.uniforms[f];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${al}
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
          }`));const t=e.key==="stucco"||e.key==="stuccoWarm",r=t||e.key==="painted"?rl:"";let n=a.fragmentShader;n=n.replace("#include <common>",`#include <common>
${nl}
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
      #endif`);const c=e.key==="bark"?"ELENA_BARK":e.key==="brass"||e.key==="ironBlack"||e.key==="glass"?"ELENA_FITTING":e.key==="elena-grille-shutter"?"ELENA_SHUTTER":t?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",h=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+il;n=n.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+h:h),n=n.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),a.fragmentShader=n},s.customProgramCacheKey=()=>e.key,s}function ke(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let s=o;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function gs(e){let o=2166136261;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619);return o>>>0}function p(e,o,s){return o+(s-o)*e()}function Ft(e,o,s){const[a,t]=zo(e,o);return new V(a,s,t)}const fo=e=>[e.x,e.y,e.z];function D0(e,o,s,a,t=a,r=6){const n=s.clone().sub(o).normalize(),c=n.clone().cross(Math.abs(n.y)>.9?new V(1,0,0):new V(0,1,0)).normalize(),d=n.clone().cross(c),h=f=>c.clone().multiplyScalar(Math.cos(f*2*Math.PI/r)).addScaledVector(d,Math.sin(f*2*Math.PI/r));for(let f=0;f<r;f++){const i=h(f),l=h(f+1);if(r>=6&&a>=.01)for(const[m,u,v]of[[o,a,-1],[s,t,1]]){const g=fo(n.clone().multiplyScalar(v)),b=e.vertex(fo(m),g,0,0),x=M=>e.vertex(fo(m.clone().addScaledVector(M,u)),g,M.dot(c)*u,M.dot(d)*u);e.tri(b,x(v>0?i:l),x(v>0?l:i))}e.quad(fo(o.clone().addScaledVector(i,a)),fo(o.clone().addScaledVector(l,a)),fo(s.clone().addScaledVector(l,t)),fo(s.clone().addScaledVector(i,t)))}}const zs=(e,o,s)=>new V(o*Math.cos(e),s,o*Math.sin(e));function W1(e,o,s,a){function t(d,h,f){s(d,h,.005,.0015,3);const i=e()*.5;for(let l=0;l<11;l++){const m=l*2.4+h.x*.9,u=l%2===0||o>=.75,v=.06+e()*.085,g=.023+e()*.025,b=.035+e()*.086,x=.045+e()*.075,M=i+.18*e();u&&a(d.clone().lerp(h,l/10),m,v,g,b,x,M)}if(f&&e()<.34)for(let l=0;l<6;l++)a(h,l*1.047,.044,.03,.055+e()*.029,.025,f)}function r(d,h,f,i,l=0){for(let m=0;m<8;m++){const u=m*2.4+h,v=d.clone().add(zs(u,i*.58,f*(.34+e()*.31)));s(d,v,.017,.006,5);for(let g=0;g<5;g++){const b=u+g*.91-1.82,x=v.clone().add(zs(b,i*(.34+e()*.45),f*(.08+e()*.35)));t(v,x,l)}}}function n(d,h,f,i){s(d,h,.026,.017),s(h,f,.018,.009);for(let l=0;l<8;l++){const m=f.clone().lerp(h,e()**2),u=m.clone().add(zs(2.4*l,.19+e()*.24,e()*.45-.12));s(m,u,.009,.004,4);for(let v=0;v<4;v++)t(u,u.clone().add(zs(v*1.57,.12+e()*.15,e()*.43-.22)),i)}}function c(d,h,f){s(d,h,.133,.085,9);for(const i of f)s(h,i,.078,.051,9);for(let i=0;i<13;i++){const l=f[i%f.length],m=l.clone().add(zs(i*2.4,.23+e()*.23,.04+e()*.2)),u=m.clone().add(zs(i*2.4+.38,.39+e()*.64,.11+e()*.84));s(l,m,.042,.03),s(m,u,.03,.013);for(let v=0;v<12;v++){const g=u.clone().add(zs(v*2.4,.52,e()*.83-.31));s(u,g,.014,.004,4);for(let b=0;b<6;b++)t(g,g.clone().add(zs(b,.28,e()*.55-.26)),0)}}}return{climber:n,shrub:r,tree:c}}const or=new V(0,1,0),ra=(e,o,s)=>new V(o*Math.cos(e),s,o*Math.sin(e));function cl(e,o){const s=new Co;s.name="W1-planting";let a=ke(3090);const t=new $t,r=new $t,n=new $t;function c(g,b,x,M,z,k,A,P=2){const S=ra(b+Math.PI/2,1,0),D=ra(b,x,z);t.seed=A;const B=S.clone().multiplyScalar(8e-4);let $=[g.clone().sub(B),g,g.clone().add(B)];for(let se=1;se<=P;se++){const Y=se/P,j=g.clone().addScaledVector(D,Y).addScaledVector(or,-k*Y*Y),ne=M*(.035+.965*Math.sin(Y*Math.PI)**.64),fe=j.clone().addScaledVector(or,-.24*ne),ie=[fe.clone().addScaledVector(S,-ne),j,fe.clone().addScaledVector(S,ne)];for(let C=0;C<2;C++)t.quadUV(fo($[C]),fo(ie[C]),fo(ie[C+1]),fo($[C+1]),[C/2,(se-1)/P],[C/2,Y],[(C+1)/2,Y],[(C+1)/2,(se-1)/P]);$=ie}}const{climber:d,shrub:h,tree:f}=W1(()=>a(),o,(g,b,x,M,z)=>{if(D0(r,g,b,Math.max(x,.007),Math.max(M,.0035),z),z===5&&g.y<.69)for(let k=1;k<=6;k++)c(g.clone().lerp(b,k/7),k*2.4+b.z,.118,.052,.095,.064,.29)},(g,b,x,M,z,k,A)=>{const P=A>.7?.93:g.y>1.55?1.57:1.17;c(g,b,x*P,M*P,z,k*P,A)});for(let g=11.82;g<25.6;g+=.245+a()*.1)h(Ft(g,-1.31,.678),g,.59+.19*a(),.22);a=ke(4094428816);for(const[g,b,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const M=Ft(g,-1.76,.67);for(let z=-2;z<=2;z++){const k=M.clone().lerp(Ft(g+z*.38,-1.68,.69+b),.62),A=Ft(g+z*.43,-1.73+a()*.14,.67+b+a()*.37);d(M,k,A,x)}}a=ke(3092);for(let g=-3;g<=3;g++)d(Ft(28.25,-1.76,.68),Ft(28.25+g*.18,-1.8,1.46),Ft(28.25+g*.41,-1.69,1.87+.17*a()),.91);a=ke(3685289768);for(const g of[19.13,23.93,24.33]){const b=Ft(g,-1.4,1.43+a()*.35);D0(r,Ft(g+.09,-1.39,.67),b,.038,.023);for(let x=0;x<23;x++)c(b,x*2.4,.3+a()*.25,.078,.26+a()*.48,.14+x*.04,.735,8)}a=ke(687629809);const i=Ft(7.5,-2.03,2.36);D0(n,Ft(7.26,-1.85,1.37),i,.165,.121,9);for(let g=0;g<17;g++){const b=g*2.4,x=i.clone().add(ra(b,.48,.71-g*.056));D0(r,i,x,.026,.015);for(let M=-8;M<=8;M++)c(x,b+M*.123,.69-.003*M*M,.047,.75-g*.044,.25+a()*.31,.33+a()*.29,4)}a=ke(2770714907);for(let g=6.57;g<8.82;g+=.31)h(Ft(g,-1.3,1.38),g,.19,.24,.81);a=ke(724199201);const l=Ft(11.84,-1.65,1.31);D0(n,Ft(11.82,-1.54,.684),l,.14,.109,9);for(let g=0;g<19;g++){const b=g*2.4,x=.63+.15*a(),M=.95-.032*g;let z=l;for(let k=1;k<=20;k++){const A=k/20,P=l.clone().add(ra(b,x*A,M*A-.38*A*A));if(D0(r,z,P,.009,.007,3),k>=3)for(const S of[-1,1])c(P,b+S*1.12,.176*Math.sin(A*2.99),.011,.088,.045,.24);z=P}}a=ke(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])h(Ft(g,-1.53,.68),g,(g<14?1.51:.91)+.39*a(),.35,g<13?.81:.91);a=ke(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])h(Ft(g,-1.43,.68),g,1.39+a()*.38,.29);a=ke(1925033327);const m=Ft(13.43,2.26,2.57);f(Ft(13.75,2.33,0),m,[Ft(13.04,2.37,3.15),Ft(13.79,2.13,2.96),Ft(13.39,1.76,3.34)]);const u=s0({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=qo;const v=new Qt(t.build(),u);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,s.add(v);for(const[g,b,x]of[["W1-bark",r,e.bark],["W1-palmBark",n,e.palmBark]]){const M=new Qt(b.build(),x);M.name=g,M.castShadow=M.receiveShadow=!0,s.add(M)}return s.userData.dispose=()=>{s.removeFromParent();for(const g of s.children)g instanceof Qt&&g.geometry.dispose();u.dispose()},s}const za=M0(zo(0,0),[22.77,45.73]),Xs=(e,o=0)=>oe(za,e,-o);function As(e,o){const[s,a]=yt(za,e,o);return[s,-a]}const Es=e=>.85-.04*Kn((e-2)/42,0,1),ys=[1.35,2.8],zn=ys[0]-.38,ka=e=>{const o=Kn((1.56-e)/.56,0,1);return ys[0]-(ys[0]-zn)*o*o},Lr=(e,o)=>P0(e)-.39*Kn((o-1)/4.3,0,1);function ll(e,o){const[s,a]=As(e,o);if(!(s<-2||s>53||a<-2.4||a>10.5)){if(s>44){const[t,r]=La(e,o);if(t>=ka(r)&&t<=ys[1]&&r>=1&&r<=5.3)return Lr(t,r);if(t<=0&&Math.abs(r)<=1)return Es(s)}if(a<=1.85||ts(e,o)[0]<=2&&s<2)return Es(s)}}function hl(e,o){const[s,a]=As(e,o);if(s<-1.45||s>53||a<-1.83||a>10.5)return!1;if(s<47.75&&a<1.72)return!0;if(s<2){const[n,c]=ts(e,o);return n<2.35&&Math.abs(c)<.77}if(s<44)return!1;const[t,r]=La(e,o);return t<=.05&&Math.abs(r)<.76||t>ka(r)+.2&&t<ys[1]-.2&&r>.65&&r<5.05}const vs=.5,Fs=Jo.steps.end+.65;function fl(e,o){const s=[],a=([j,ne],fe)=>[j,fe,ne],t=(j,ne,fe)=>a(oe(e,j,ne),fe),r=(j,ne,fe)=>a(oe(o,j,ne),fe),n=Jo.steps.width/2,c=Jo.steps.risers[0],d=Jo.steps.end,h=fn.planter.ring,f=a(h[5],0),i=a(h[4],0),l=a(h[3],0),m=t(c,-n,0),u=t(d,-n,vs),v=t(Fs,-n,vs),g=t(Fs,n,vs),b=r(p0.end,p0.across[1],vs),x=r(p0.end,1.05,vs),M=[-139.4,vs,99.8],z=[-141.1,0,99.8],k=t(Fs+1.6,-n,0),A=(j,ne,fe,ie)=>s.push([j,ne,fe],[j,fe,ie]);A(m,u,M,f),s.push([f,M,i],[i,M,l]),s.push([l,M,x]),A(u,v,z,M),s.push([v,k,z],[z,x,M]);const P=a(is(J0,-1),P0(J0)),S=34.18,D=a(is(S,-1),P0(S)),B=a(is(S,-1.45),0);s.push([z,P,x],[z,B,P],[P,B,D]),A(l,x,b,r(.62,p0.across[1],0));const $=t(d,n,vs),se=t(Fs,1.6,0);A(u,$,g,v),A(v,g,t(Fs+1.6,n,0),k),A($,g,se,t(c,n,0)),s.push([g,se,t(Fs+1.6,n,0)]);const Y=s.map(([j,ne,fe])=>{const ie=ne[0]-j[0],C=ne[2]-j[2],le=fe[0]-j[0],me=fe[2]-j[2],Pe=ie*me-C*le,Ce=ne[1]-j[1],ht=fe[1]-j[1],He=(C*ht-Ce*me)/Pe,Ct=(Ce*le-ie*ht)/Pe,l0=Math.hypot(He,1,Ct),u0=[He/l0,1/l0,Ct/l0];return{a:j,b:ne,c:fe,dx:ie,dz:C,ex:le,ez:me,det:Pe,normal:u0}});return{height(j,ne){if(!(j<-146||j>-135||ne<87||ne>102))for(const{a:fe,b:ie,c:C,dx:le,dz:me,ex:Pe,ez:Ce,det:ht}of Y){const He=((j-fe[0])*Ce-(ne-fe[2])*Pe)/ht,Ct=((ne-fe[2])*le-(j-fe[0])*me)/ht;if(He>=-1e-8&&Ct>=-1e-8&&He+Ct<=1+1e-8)return(1-He-Ct)*fe[1]+He*ie[1]+Ct*C[1]}},draw(j){for(const{a:ne,b:fe,c:ie,det:C,normal:le}of Y){const me=Pe=>j.vertex(Pe,le,Pe[0],Pe[2]);j.tri(me(ne),me(C<0?fe:ie),me(C<0?ie:fe))}}}}const Fn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],dl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],pl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ul=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Rr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],ml=dl;function sr(e){const[o,s,a,t]=oc(e);return(r,n,c=0)=>{if(r<o-c||r>a+c||n<s-c||n>t+c)return!1;if(rs(r,n,e))return!0;if(c>0){for(let d=0,h=e.length-1;d<e.length;h=d++)if(Ir(r,n,...e[h],...e[d])<c)return!0}return!1}}function Fr(e){const o=e.water,s=Da.area(o.map(([t,r])=>new O0(t,r)));if(!Number.isFinite(s)||!s||o.some(([t,r],n)=>{const[c,d]=o[(n+1)%o.length],[h,f]=o[(n+2)%o.length];return c===t&&d===r||h===t&&f===r}))throw Error("Invalid water outline: "+e.id);const a=s<0?[...o].reverse():o;return{...e,water:a,wet:sr(a),apron:sr(e.deck)}}const Jn=Fr({id:"north",centre:[-176.66,20.09],water:ml,deck:pl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ra=Fr({id:"middle",centre:[-128.57,91.95],water:ul,deck:Rr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),vl=Jn.wet,gl=Ra.wet;function Sa(e,o){return Jn.apron(e,o)||Ra.apron(e,o)}function Nr(e){function o(a,t){e.beginPath();for(const[r,n]of a)e.lineTo(r,n);e.closePath(),e.fillStyle=t,e.fill()}function s(a,t){e.strokeStyle=t,e.lineWidth=a,e.stroke()}return{draw:o,edge:s}}function wl(e,{deck:o,water:s}){e.save();const{draw:a,edge:t}=Nr(e);a(o,"#00ff00"),t(.08,"rgba(0,255,115,0.29)"),a(s,"#ffff00"),t(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let r=0;r<8;r++)t(.72+r*.03,"#00000e");e.restore()}let Ya;const Vr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function $r(){if(Ya)return Ya;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const s=1024/24,{draw:a,edge:t}=Nr(o);for(const[n,c,d,h]of[[0,-189,8,Jn],[1024,-141,80,Ra]]){if(o.save(),o.beginPath(),o.rect(n,0,1024,1024),o.clip(),o.setTransform(s,0,0,s,n-c*s,-d*s),o.lineJoin="round",!n){const f=i1.surfaces.find(i=>i.id==="north-pool-lawn");a(f.outline,"#004000");for(const i of i1.surfaces)if(i.finish==="crazy-paving"){i.outline&&a(i.outline,"#400000");for(const l of i.lines??[]){o.beginPath();for(const[m,u]of l)o.lineTo(m,u);t(i.width,"#400000")}}}wl(o,h),o.restore()}const r=new _a(e);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=On,Ya=r,r}const[Xa,nr]=ao.gateway.points,Wn=M0(ao.lane.from,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Nn=M0(Xa,[nr[0]-Xa[0],nr[1]-Xa[1]]),Ur=-yt(Nn,Wn.ox,Wn.oz)[1]/(Nn.cx*Wn.ax+Nn.cz*Wn.az),Kt=M0(oe(Wn,Ur,0),[Nn.cx,Nn.cz]),kt=M0(oo.foot,[oo.toward[0]-oo.foot[0],oo.toward[1]-oo.foot[1]]),c0=.6,mo=oo.end,bo=oo.risers,{foot:Ka,toward:ar}=Jo.steps,Qn=M0(Ka,[ar[0]-Ka[0],ar[1]-Ka[1]]),eo=M0(Ws.axis.origin,Ws.axis.along),C1={id:"elena-south",name:"Calle Elena (south)",pts:[Ws.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Wo=M0(p0.foot,[p0.toward[0]-p0.foot[0],p0.toward[1]-p0.foot[1]]),Br=fl(Qn,Wo),L1=15.8,xn=[-154.45,99.4],Pa=oe(Wo,L1,0),R0=M0(xn,[Pa[0]-xn[0],Pa[1]-xn[1]]),Io=Math.hypot(Pa[0]-xn[0],Pa[1]-xn[1]),Or={id:"eva-west",name:"Calle Eva",pts:[C1.pts[3],p0.foot,oe(Wo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Hr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xn],hw:.85,front:2.3,walk:[0,99],kind:2},Uo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ao.lane.from,ao.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},C1,Hr,Or],Ne=M0(U0.frame.origin,U0.frame.along),Eo=U0.frame.length,it=U0.frame.halfWidth,Ke=U0.level.rise,cs=Ke+2.65,Vo=.087,bn=.94,Qs=.94,kn=U0.doors.map(e=>{const o=Math.max(e.along,U0.level.rampLength+Qs+.26+e.width/2),s=e.width/2+.26+Qs/2;return{...e,along:o,bays:[o-s,o+s]}});function v1(e,o,s=0){return Math.abs(o)<=it+bn-s&&kn.some(a=>a.side*o>0&&a.bays.some(t=>Math.abs(t-e)<Qs/2-s))}const ia=qn.points.map(([e,o])=>yt(Ne,e,o)),j0={a0:Eo,a1:(ia[0][0]+ia[1][0])/2,hw:Math.abs(ia[0][1]-ia[1][1])/2},xl={a0:-1.6},so={a0:j0.a1,a1:j0.a1+5,hw:1.7,path:.95},K0=M0([-170.75,68.45],[.3,.954]),No=1.15,xo=7.4,S0=1.45,Xo=c0+2.85,g1=[-176.66,20.09],w1=[-128.57,91.95],bl=-.16,o0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},wo=[{id:"walk-apron",f:Ne,a0:xl.a0,a1:.02,c0:-it,c1:it,kind:1,y:0},{id:"walkway",f:Ne,a0:0,a1:Eo,c0:-it,c1:it,kind:2,y:Ke},{id:"walk-court",f:Ne,a0:j0.a0,a1:j0.a1,c0:-j0.hw,c1:j0.hw,kind:2,y:Ke},{id:"miguel",f:K0,a0:0,a1:xo,c0:-S0,c1:S0,kind:2,y:c0},{id:"junction",f:M0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Ne,a0:so.a0,a1:so.a1-.5,c0:-.95,c1:so.path,kind:1,y:Ke},{id:"miguel-return",f:R0,a0:-.25,a1:Io,c0:-1.27,c1:1.27,kind:2,y:c0}];function yl(e,o){if(e<0)return 0;const{rampAcross:s,rampLength:a,risers:t}=U0.level;return o>s[0]?Math.min(1,e/a)*Ke:Ke*t.filter(r=>e>=r).length/t.length}function Ml(e,o){return e<0?0:e>=p0.end?.5+(c0-.5)*Math.min(1,(e-p0.end)/(L1-p0.end)):o>=p0.across[0]&&o<=p0.across[1]?.5*p0.risers.filter(s=>e>=s).length/p0.risers.length:.5*e/p0.end}function Yr(e,o){const s=hc(e,o);if(s!==void 0)return s;const a=rc(e,o);if(a!==void 0)return a;const t=mc(e,o);if(t!==void 0)return t;const r=ll(e,o);if(r!==void 0)return r;const[n,c]=yt(Ne,e,o);if(n>=0&&n<=Eo&&Math.abs(c)<=it)return yl(n,c);if(v1(n,c))return Ke+Vo;if(n>Eo&&n<=j0.a1&&Math.abs(c)<=j0.hw||n>j0.a1&&n<=so.a1+.3&&Math.abs(c)<=so.hw+.3)return Ke;const[d,h]=yt(Qn,e,o);if(d>=0&&d<=Jo.steps.end&&Math.abs(h)<=Jo.steps.width/2)return vs*Jo.steps.risers.filter(M=>d>=M).length/Jo.steps.count;const f=Br.height(e,o);if(f!==void 0)return f;const[i,l]=yt(kt,e,o);if(i>0&&Math.abs(l)<2.2)return i>=mo?c0:l>=oo.across[0]?c0*bo.filter(M=>i>=M).length/bo.length:c0*i/mo;const[m,u]=yt(Wo,e,o);if(m>=0&&m<L1+1.1&&Math.abs(u)<1.1)return Ml(m,u);const[v,g]=yt(R0,e,o);if(v>-.5&&v<=Io&&Math.abs(g)<1.4)return c0;const[b,x]=yt(K0,e,o);return b>-1&&b<xo+1&&Math.abs(x)<2||js(Hr,e,o).d<2?c0:0}function js(e,o,s){let a={d:1/0,s:0,side:0},t=0;for(let r=0;r+1<e.pts.length;r++){const n=e.pts[r],c=e.pts[r+1],d=c[0]-n[0],h=c[1]-n[1],f=Math.hypot(d,h);let i=((o-n[0])*d+(s-n[1])*h)/(f*f);i=Math.max(0,Math.min(1,i));const l=n[0]+d*i,m=n[1]+h*i,u=Math.hypot(o-l,s-m);u<a.d&&(a={d:u,s:t+i*f,side:Math.sign(d*(s-n[1])-h*(o-n[0]))}),t+=f}return a}function Po(e,o,s,a=0){const[t,r]=yt(e.f,o,s);return t>=e.a0-a&&t<=e.a1+a&&r>=e.c0-a&&r<=e.c1+a}function d0(e,o,s,a,t){return[oe(e,o,a),oe(e,s,a),oe(e,s,t),oe(e,o,t)]}function zl(e,o){const s=[];for(let a=0;a+1<e.pts.length;a++){const t=e.pts[a],r=e.pts[a+1],n=r[0]-t[0],c=r[1]-t[1],d=Math.hypot(n,c),h=n/d,f=c/d,i=-f*o,l=h*o,m=.02;if(s.push([[t[0]-h*m+i,t[1]-f*m+l],[r[0]+h*m+i,r[1]+f*m+l],[r[0]+h*m-i,r[1]+f*m-l],[t[0]-h*m-i,t[1]-f*m-l]]),a>0){const u=[];for(let v=0;v<16;v++){const g=v/16*Math.PI*2;u.push([t[0]+Math.cos(g)*o,t[1]+Math.sin(g)*o])}s.push(u)}}return s}function Bo(e,o,s,a){const t=o.map(([r,n,c])=>[r,a??n-s,c]);if(t.some((r,n)=>!(r[1]<o[n][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(t[3],t[2],t[1],t[0]);for(let r=0;r<4;r++){const n=(r+1)%4;e.quad(t[r],t[n],o[n],o[r])}}function Aa(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const s=o.length-1;for(let i=1;i<=s;i++){const l=o[i-1],m=o[i];for(let u=0;u<4;u++){const v=(u+1)%4;e.quad(l[u],l[v],m[v],m[u])}}const[a,t,r,n]=o[0];e.quad(n,r,t,a);const[c,d,h,f]=o[s];e.quad(c,d,h,f)}function rr(e,o){Aa(e,o.map(({left:s,right:a,base:t,top:r})=>{if(!(r>t)||s[0]===a[0]&&s[1]===a[1])throw Error("Wall needs positive height and width");return[[s[0],t,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],t,a[1]]]}))}function x1(e,o,s,a,t,r=[]){if(!(a>s))throw Error("Wall needs positive thickness");const n=[t,...r].map((i,l)=>{const m=i[0],u=i.at(-1);u&&m[0]===u[0]&&m[1]===u[1]&&(i=i.slice(0,-1));const v=ba(i);if(!v)throw Error("Empty wall contour");return v>0==(l===0)?i:[...i].reverse()}),c=([i,l],m)=>{const[u,v]=oe(o,i,m);return[u,l,v]},d=n.map(i=>i.map(([l,m])=>new O0(l,m))),h=Da.triangulateShape(d[0],d.slice(1)),f=n.flat();for(const i of[-1,1]){const l=e.vertexCount,m=[o.cx*i,0,o.cz*i];for(const u of f)e.vertex(c(u,i<0?s:a),m,...u);for(const[u,v,g]of h)i>0?e.tri(l+u,l+v,l+g):e.tri(l+u,l+g,l+v)}for(const i of n)i.forEach((l,m)=>{const u=i[(m+1)%i.length];e.quad(c(l,s),c(u,s),c(u,a),c(l,a))})}const kl=()=>s0({key:"eva-mat",surface:`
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
}`}),Sl=()=>s0({key:"eva-cover",surface:`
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
}`});function Xr(e,o,s){const a=ke(2708),t=e(s0({key:"eva-leaf",params:{side:qo},translucency:!0,surface:`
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
}`})),r=e(o.bark),n=new V(0,1,0),c=S=>S.toArray();function d(S,D,B,$=B*.65){$=Math.max($,.0035);const se=D.clone().sub(S).normalize(),Y=se.clone().cross(Math.abs(se.y)>.96?new V(1,0,0):n).normalize(),j=se.clone().cross(Y),ne=B>.036?8:3;let fe=S.clone().addScaledVector(Y,B),ie=D.clone().addScaledVector(Y,$);for(let C=1;C<=ne;C++){const le=Math.PI*2*C/ne,me=Y.clone().multiplyScalar(Math.cos(le)).addScaledVector(j,Math.sin(le)),Pe=S.clone().addScaledVector(me,B),Ce=D.clone().addScaledVector(me,$);r.quad(c(fe),c(Pe),c(Ce),c(ie)),B>.024&&(r.quad(c(S),c(Pe),c(Pe),c(fe)),r.quad(c(D),c(ie),c(ie),c(Ce))),fe=Pe,ie=Ce}}function h(S,D,B,$,se,Y=0,j=a,ne=1){if(B<.001)return;const fe=Math.cos(D),ie=Math.sin(D),C=S.clone().add(new V(fe*B,$,ie*B*ne)),le=S.clone().lerp(C,.49);le.y+=B*.21,t.seed=Y+j();for(const me of[-1,1]){const Pe=le.clone().add(new V(ie*se*me,-se*.38,-fe*se*me*ne)),Ce=S.clone().lerp(C,.81).add(new V(ie*se*me*.66,B*.08,-fe*se*me*ne*.66));t.quadUV(c(S),c(Pe),c(Ce),c(C),[.5,0],[.5+me*.5,.48],[.5+me*.33,.81],[.5,1])}}function f(S,D,B,$=0,se=1){const Y=a()*6;for(let j=0;j<B;j++){const ne=D*(.51+.6*a());h(S,Y+j*2.4,ne,ne*(a()*1.9-.96),ne*($?.43:.24),$,a,se)}}function i(S,D,B,$,se=0){const Y=r.idx.length,j=t.idx.length;for(let ne=0;ne<$*(.55+s*.45);ne++){const fe=ne*2.4,ie=B*Math.sqrt(a()),C=S.clone().add(new V(Math.cos(fe)*ie,D*(.5+a()*.51),Math.sin(fe)*ie));d(S,C,.009,.003);for(let le=1;le<=3;le++)f(S.clone().lerp(C,le/3),.089+B*.13,6);se&&a()<.23&&f(C,.048,7,se)}S.x>zn-B-.12&&S.x<ys[1]+B+.12&&S.z>1&&(r.idx.length=Y,t.idx.length=j)}for(const[S,D]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let B=S;B<D;B+=.14)i(new V(B,P0(B)+.05,1.31),.35+a()*.059,.137,9);for(let B=S+.51;B<D;B+=1.26+a()*.75)i(new V(B,P0(B)+.05,2.1+a()*.49),.4+a()*.48,.31,18,1)}for(const[S,D]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let B=S;B<D;B+=.26)i(new V(B,S>32?.66:P0(S)+.26,S>32?-2.067:-1.26),.46+a()*.36,.17,14,a()<.5?2:1);function l(S,D,B,$,se){const Y=S.clone().add(new V(Math.cos(D)*B,B*(.31+a()),Math.sin(D)*B));if(S.x<22?($===3&&(Y.y+=.76*B),Y.z=Math.max(-1.24,Math.min(Y.y<2.98?-.99:.72,Y.z))):Y.z=Math.max(-3.19,Math.min(-2.28,Y.z)),se>.035){const j=S.clone().lerp(Y,.43);j.y-=.09*B,j.x+=.11*B*Math.sin(D),d(S,j,se,se*.83),d(j,Y,se*.83,se*.64)}else d(S,Y,se,se*.64);if($)for(let j=0;j<3;j++)l(Y,D+j*2.1+a(),B*.66,$-1,se*.56);else{const j=S.x<22?.315:.263;for(let ne=0;ne<4;ne++)f(S.clone().lerp(Y,.25*(ne+1)),j,9)}}const m=new V(31.47,.82,-3.05),u=e(o.pot);for(let S=0;S<20;S++){const D=(B,$,se)=>[m.x+Math.cos(B*Math.PI/10)*$,se,m.z+Math.sin(B*Math.PI/10)*$];u.quad(D(S,.18,.82),D(S,.265,1.24),D(S+1,.265,1.24),D(S+1,.18,.82)),u.quad(D(S,.27,1.19),D(S,.27,1.26),D(S+1,.27,1.26),D(S+1,.27,1.19)),e(o.soil).quad(D(S,0,1.24),D(S+1,.27,1.24),D(S+1,.27,1.24),D(S,.27,1.24))}const v=new V(31.31,2.14,-2.91);d(m,v,.042);for(let S=0;S<8;S++)l(v,S*2.4,.23+.03*S,1,.018);i(new V(31.47,1.21,-3.05),.32,.21,14);const g=new V(17.34,.87,-1.31),b=new V(17.04,2.73,-1.03),x=new V(17.37,1.63,-1.26),M=[[g,.135],[g.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(b,.22),.099],[b,.078]];for(let S=0;S<12;S++){let D=function(B,$){const[se,Y]=M[B],j=$*Math.PI/6;return c(se.clone().add(new V(Math.cos(j)*Y,0,Math.sin(j)*Y)))};for(let B=1;B<M.length;B++)r.quad(D(B-1,S),D(B,S),D(B,S+1),D(B-1,S+1));r.quad(c(b),D(4,S+1),D(4,S+1),D(4,S))}for(const S of[-1,1]){const D=x.clone().lerp(b,S<0?.39:.68),B=D.clone().add(new V(S*.24,.32,.055)),$=B.clone().add(new V(S*.46,.43,.19));d(D,B,.069,.054),d(B,$,.057,.039),l($,S<0?2.7:.31,.58,2,.039)}for(let S=0;S<12;S++)l(b,S*2.4,.32+a()*.2,2,.028);for(let S=0;S<6;S++)l(b,S*1.04,.73+a()*.36,3,.081);for(let S=0;S<5;S++){const D=new V(8.97+a()*.77,.83,-2.98+a()*.5),B=D.clone().add(new V(a()*.48-.24,1.1+a(),a()*.54-.27));d(D,B,.094,.063);for(let $=0;$<9;$++){const se=.5+S*.82+$*Math.PI+.24*a(),Y=B.clone().add(new V(Math.cos(se)*a()*.83,.32+a()*.76,Math.sin(se)*a()*.87));d(B,Y,.03,.015);const j=.29+a()*.73,ne=.53+a()*.91,fe=.213+a()*.14;t.seed=.18+a()*.77;const ie=Math.cos(se),C=Math.sin(se);for(const le of[-1,1]){let me=Y,Pe=Y.clone().add(new V(C*.005*le,0,-ie*.005*le));for(let Ce=1;Ce<=9;Ce++){const ht=Ce/9,He=fe*Math.pow(Math.sin(Math.PI*ht),.56),Ct=.24*Math.sin(ht*Math.PI),l0=Y.clone().add(new V(ie*j*ht,ne*ht+Ct,C*j*ht)),u0=l0.clone().add(new V(C*He*le,-He*(.35+.27*Math.sin(ht*11+S)),-ie*He*le)),w0=(Ce-1)/9;if(Ce===1||Ce===9||($+3*S+Ce*2+le)%13!==0)t.quadUV(c(me),c(l0),c(u0),c(Pe),[.5,w0],[.5,ht],[.5+.5*le,ht],[.5+.5*le,w0]);else{const A0=Pe.clone().lerp(u0,.8);t.quadUV(c(me),c(l0),c(A0),c(Pe),[.5,w0],[.5,ht],[.5+.5*le,ht],[.5+.5*le,w0])}me=l0,Pe=u0}}}}const z=ke(2706);function k(S){let D=S;const B=3+Math.floor(z()*5);for(let $=0;$<B;$++){const se=D.clone().add(new V(z()*.13-.065,-.108,-.027));d(D,se,.008,.006);for(let Y=0;Y<6;Y++){const j=.086+z()*.105;h(se,Y*2.4+$,j,j*(z()-.72),j*.32,0,z)}D=se}}function A(S,D,B,$,se=1){const Y=(ne,fe,ie,C=0)=>f(ne,fe,ie,C,se),j=S.clone().lerp(D,.68);S.x>33&&j.set(34.25,2.98,-2.12),j.x-=.16,d(S,j,.032),d(j,D,.024);for(let ne=0;ne<6;ne++){const fe=.28+.12*ne,ie=S.clone().lerp(j,fe),C=ne%2?1:-1,le=ie.clone().add(new V((.09+a()*.21)*C,.21+a()*.19,(S.z>0?-.06:.06)*se));for(let me=1;me<=3;me++){const Pe=ie.clone().lerp(le,me/4),Ce=Pe.clone().add(new V(C*(.06+.17*a()),a()*.29-.095,(S.z>0?-1:1)*.085*se));d(Pe,Ce,.005,.002),Y(Ce,.165,6),$&&ne>2&&a()<.42&&Y(Ce,.065,6,$)}d(ie,le,.009),Y(le,.177,9),Y(ie,.126,6)}for(const ne of[-1,1]){let fe=D;for(let ie=1;ie<=12;ie++){const C=D.clone().addScaledVector(B,ie*ne/12);C.y+=.13*Math.sin(ie*.75)+.16*Math.sin(ie*.49+S.x)-.095*a(),d(fe,C,.014),C.z>3&&C.x>7.45&&C.x<14.2&&ie%2===0&&k(C);for(let le=0;le<6;le++){const me=C.clone().add(new V(a()*.38-.19,a()*.66-.36,(a()*.36-.18)*se));d(C,me,.004),Y(me,.194,8),Y(C.clone().lerp(me,.49),.154,5),$&&a()<.71&&Y(me,.099,9,$)}fe=C}}}for(const[S,D,B]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])A(new V(S,P0(S),D),new V(S,P0(S)+2.06,D-.04),new V(S===16.63?1.34:S===22?1.02:1.81,0,0),B);A(new V(27.6,.94,.94),new V(27.6,2.78,.935),new V(.78,0,0),1,.165),A(new V(28.87,.86,-1.22),new V(28.68,3.68,-1.19),new V(1.49,0,0),1),A(new V(33.73,.66,-2.05),new V(34.33,3.38,-.89),new V(0,0,1.32),1),A(new V(11.27,.77,-5.43),new V(11.24,2.67,-4.58),new V(0,0,1.68),1),A(new V(24.05,.63,1.69),new V(24.09,2.74,2.16),new V(0,0,.94),1);for(let S=32.2;S<34.1;S+=.13){const D=new V(S,.68,-2.03);for(let B=0;B<13;B++)h(D,B*2.4,.18+a()*.21,.08+a()*.36,.019)}for(let S=16.58;S<20.63;S+=.3){const D=new V(S,P0(16.3)+.295,-1.13);for(let B=0;B<9;B++)h(D,B*2.4,.088+a()*.15,.15+a()*.21,.012)}for(const S of[18.52,20.86]){const D=new V(S,.65,4.1);d(D,D.clone().addScaledVector(n,2.54),.048);for(let B=0;B<10;B++)i(D.clone().addScaledVector(n,.236*B),.36,B>7?.12:.23,13)}const P=new V(17.86,3.17,3.82);d(new V(18,.65,3.82),P,.103,.082);for(let S=0;S<14;S++){const D=S*2.4,B=Math.cos(D),$=Math.sin(D);let se=P;for(let Y=1;Y<=17;Y++){const j=Y/17,ne=P.clone().add(new V(B*j*1.43,2.37*j-(1.1+S*.128)*j*j,$*j*1.43));d(se,ne,.013*(1-j*.8));for(const fe of[-1,1])h(ne,D+fe*1.24,.38*Math.sin(Math.PI*j)+.04,-.215*j,.032);se=ne}}for(const S of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])i(new V(S,P0(16.3)+.28,-1.25),.57+a()*.32,.146,18);for(const S of[5.81,7.19,18.76,20.64])for(let D=0;D<5;D++)i(new V(S,P0(S)+.05,1.47+D*.125),.25+a()*.13,.092,7)}const Pl=`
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
`,[Al,ca]=gn,El=`
  vec2 offsetMP=wp.xz-vec2(${Se(Ps.ox)},${Se(Ps.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Se(Ps.ax)},${Se(Ps.az)})),
               dot(offsetMP,vec2(${Se(Ps.cx)},${Se(Ps.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Se(mn.paving.along[0])} && mp.x<${Se(gn[0].a)} &&
       mp.y>=${Se(mn.paving.across[0])} && mp.y<=${Se(mn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${gn.map(({a:e,b:o,l:s,r:a,t,s:r})=>`
    if(mp.x>=${Se(e)} && mp.x<${Se(o)}) bounds=mix(vec2(${Se(s)},${Se(t)}),vec2(${Se(a)},${Se(r)}),(mp.x-${Se(e)})/${Se(o-e)});`).join("")}
    bool apron=mp.x>=${Se(Oa.along[0])} && mp.x<${Se(Oa.along[1])} && mp.y<${Se(Oa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Se(d1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Se(ca.a)} && mp.x<${Se(ca.b)})
        right=mix(${Se(Al.s)},right,smoothstep(${Se(ca.a)},${Se(ca.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Se(d1.columns)}*pitch/(right-bounds.x),mp.x-${Se(gn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Za(e){return e.slice(1).reduce((o,[s,a],t)=>{const[r,n]=e[t];return`(${o} + ${Se(+(s-r).toFixed(4))} * westRamp(${Se(n)},${Se(a)},p.y))`},Se(e[0][0]))}const Vn=qa.terraces.find(e=>e.id==="north-pool-west-terrace").outline.slice(0,10),Kr=i1.surfaces.find(e=>e.id==="north-pool-lawn-path"),Tl=Kr.lines[0].slice(7,17),Ja=Vn.slice(1).map(([e,o],s)=>{const a=e-Vn[s][0],t=o-Vn[s][1],r=Math.hypot(a,t);return[-t/r,a/r]}),Il=Vn.map(([e,o],s)=>{const[a,t]=Ja[Math.max(0,s-1)],[r,n]=Ja[Math.min(s,Ja.length-1)],c=Kr.width/(1+a*r+t*n);return[e+c*(a+r),o+c*(t+n)]}),ql=new yo(Ne.ox,Ne.oz,Ne.ax,Ne.az),Zr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function ir(e=new ct(1,1,1),o="stucco"){return s0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:ql},uStains:Yt.uStains},surface:Zr+`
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
}`})}const Jr=`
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
`;function Gl(){const{risers:e,stepAcross:o}=U0.level;return s0({key:"painted",surface:Zr+Jr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Se(kt.ax)},${Se(kt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Se(kt.ox)},${Se(kt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Se(bo[0])} : (course < 1.5 ? ${Se(bo[1])} : ${Se(bo[2])});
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

  vec2 axis = vec2(${Se(Ne.ax)},${Se(Ne.az)});
  vec2 rel = wp.xz - vec2(${Se(Ne.ox)},${Se(Ne.oz)});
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
  float pitch = ${Se(e[1]-e[0])};
  float rise = ${Se(Ke/e.length)};
  float indexStep = floor((along - ${Se(e[0])}) / pitch + .5);
  float lip = along - (${Se(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Se(e.length)}
      && across > ${Se(o[0])} && across < ${Se(o[1])}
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
}`})}const Qr=`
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
    vec2 lo = vec2(${Se(U0.pebbleMat.along[0])},${Se(U0.pebbleMat.across[0])});
    vec2 hi = vec2(${Se(U0.pebbleMat.along[1])},${Se(U0.pebbleMat.across[1])});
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
      if (cell.x >= floor(${Se(U0.frame.length)}/.06)) {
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
`;function Dl(e){const o=Oo.hatches.find(r=>r.id==="np-east-deck-hatch"),a=Jn.ladders.flatMap(([r,n])=>[r,n]).map(r=>`vec2(${r.map(Se).join(",")})`).join(","),t=Wt.degToRad(o.turn);return s0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:$r()}},surface:Qr+qr+Gr+`
uniform vec4 uLaneA[${$0.segments}]; uniform vec4 uLaneB[${$0.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${$0.rectangles}]; uniform vec4 uRectB[${$0.rectangles}]; uniform vec4 uRectC[${$0.rectangles}];
uniform vec4 uMatA[${$0.mats}];
${Vr}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Se(Ne.ox)},${Se(Ne.oz)})) < 0.01;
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
    float wallX = ${Za(Vn)};
    float pathX = ${Za(Tl)};
    float vergeX = ${Za(Il)};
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
    kind=eva.x<${Se(g0.ramp.end)} && eva.y>=${Se(g0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Se(g0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Se(To.miguelInset)};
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
    float pitch = upperEva ? ${Se(g0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Se(To.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Se(To.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(Se).join(",")});
      vec2 cs = vec2(${Se(Math.cos(t))},${Se(Math.sin(t))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(Se).join(",")});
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
  ${Pl}
  ${El}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function _l(e="terracotta"){const o=q0.steps.map(({front:s,back:a,width:t,top:r})=>`vec4(${[s,a,t,r].map(Se).join(",")})`);return s0({key:e,surface:Qr+`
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
    vec2 d = wp.xz-vec2(${q0.origin.map(Se).join(",")});
    vec2 along = vec2(${q0.along.map(Se).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${Se(q0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${Se(q0.tile)}+.5);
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
}`})}function jl(){return s0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${Se(Ne.ox)},${Se(Ne.oz)});
  vec2 axis = vec2(${Se(Ne.ax)},${Se(Ne.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${Se(U0.level.rampAcross[0])});
  vec2 sheet = p/vec2(${Se(U0.level.rampLength)},${Se(it-U0.level.rampAcross[0])});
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
}`})}function Wl(){return s0({key:"roof",surface:`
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
}`})}function la(e=new ct(.28,.14,.07),o="timber"){return s0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${Se(Ke+Vo)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${Se(Ke+Vo)};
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
    float bottom = ${Se(Ke+Vo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function b1(e,o){return s0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Cl(){return s0({key:"glass",physical:!0,surface:`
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
}`})}function Ll(){const e=s0({key:"awning",surface:`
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
}`});return e.side=qo,e}function Qa(e="leaves",o=.55){const s=s0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return s.side=qo,s}function Hn(e=new ct(.2,.15,.11),o="bark"){return s0({key:o,uniforms:{uBark:{value:e}},surface:`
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
}`})}function Rl(){return s0({key:"pot",surface:`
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
}`})}function Yn(e=null,o=new ct(.78,.78,.74),s="ceramic"){return s0({key:s,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Fl(){return s0({key:"coping",surface:`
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
}`})}function Nl(){return s0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Vl(){return s0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function $l(){return s0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Ul({centre:e,depths:o,steps:s}){return s0({key:"water",uniforms:{uBasin:{value:new yo(...e,...o)},uFlight:{value:s?new yo(...s.start,...s.forward):new yo},uBend:{value:new V(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function Bl(){return s0({key:"pooltile",physical:!0,surface:`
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
}`})}function cr(e=6){return s0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ol(){const e=s0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=qo,e}function nn(e,o){return s0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Hl(){return s0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Se(Ne.ox)},${Se(Ne.oz)});
  vec2 axis = vec2(${Se(Ne.ax)},${Se(Ne.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Se(kn.find(e=>e.side>0).bays[1])}
                          : ${Se(kn.find(e=>e.side<0).bays[1])};
  float depth = across > 0. ? ${Se(it+.49)} : ${Se(it+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Se(Ke+Vo+.019)}) < .002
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
}`})}function Yl(){return s0({key:"soilmound",surface:`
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
}`})}function Xl(e,o,s){const a=e.painted,t=e.ironBlack,r=e.timberDark;s(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),s(t,33.15,33.4,.193,.21,1.76,1.8),s(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),s(e.brass,33.24,33.29,.193,.21,1.615,1.65),Aa(o(a),Array.from({length:25},(f,i)=>{const l=-5.22+i*.052,m=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,m,l],[11.36,m,l],[11.36,2.69,l]]}));for(let f=0;f<12;f++){const i=-5.074+f*.079;s(r,11.51,11.55,i,i+.075,.805,2.73)}s(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const f of[-5.66,-3.39]){s(a,11.65,11.78,f-.63,f+.63,4,5.92),s(r,11.63,11.66,f-.5,f+.5,4.1,5.72);for(let i=0;i<24;i++)s(r,11.592,11.633,f-.48,f+.48,4.11+i*.066,4.161+i*.066);s(a,11.55,11.79,f-.66,f+.66,5.73,5.85)}function n(f,i,l,m,u,v,g){const b=f-l/2,x=f+l/2,M=(A,P,S,D,B,$,se)=>s(A,P,S,i+(v>0?D:-B),i+(v>0?B:-D),m+$,m+se),z=g==="gate";z||M(e.glass,b,x,0,.035,0,u);for(const A of[b-.06,x])M(a,A,A+.06,-.012,z?.11:.122,-.04,u+.065);if(M(a,b-.09,x+.09,0,.11,u,u+.085),M(e.terracotta,b-.08,x+.08,0,.14,-.04,0),g==="grille"){for(let A=b;A<=x;A+=.106)M(t,A,A+.016,.118,.134,0,u);for(const A of[0,.19,u*.53,u-.18,u-.025])M(t,b,x,.104,.126,A,A+.024);for(const A of[b,x-.032])M(t,A,A+.032,.035,.14,0,u);M(r,f-.024,f+.024,.034,.06,0,u);return}const k=Math.ceil(l/.088);for(let A=0;A<k;A++){const P=b+A*l/k;M(A%5===1?e.timberBench:r,P,P+l/k-.003,.034,.063,.01,u)}for(const A of[b,f-.024,x-.048])M(r,A,A+.048,.06,.081,0,u);if(z){for(const A of[.01,u-.13])M(r,b,x,.064,.085,A,A+.112);M(e.brass,x-.14,x-.084,.064,.108,.89,1.04),M(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let A=.07;A<u-.06;A+=.06)M(r,b+.04,x-.04,.061,.09,A,A+.039)}n(12.43,-1.96,.89,.78,2.1,1,"gate"),n(6.5,3.58,.94,.77,1.92,-1,"gate"),n(19.7,4.54,1.54,.65,2,-1,"gate"),n(25.515,1.14,1,.57,2.1,-1,"gate"),n(29.245,1.92,1.05,.87,2.09,-1,"gate"),n(32.49,.61,.83,.57,2.1,-1,"gate");for(const[f,i,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])n(f,i,l,1.58,1.55,1,"grille");for(const[f,i,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])n(f,i,l,4.19,1.56,1,"shutter");for(const[f,i]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])n(f,i,1.38,4.05,1.63,-1,"shutter");for(const[f,i,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])s(a,f,i,l-.22,l+.108,6.18,6.36),s(a,f,i,l-.16,l+.045,6.36,6.47);s(a,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const f of[11.87,12.91])s(r,f,f+.078,-1.8,-1.38,2.89,2.99);s(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),s(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const f of[29.55,31.97]){const i=f<31;s(a,i?f-.03:32,i?29.68:32.18,-1.9,-1.635,.32,1.15),s(a,i?f:32,i?29.68:f+.17,-1.86,-1.67,1.15,3.2),s(a,f-.03,f+.2,-1.9,-1.64,1.57,1.606)}Aa(o(a),Array.from({length:43},(f,i)=>{const l=Math.cos(Math.PI*(1-i/42)),m=30.845+1.155*l,u=3.12-.63*(1-Math.sqrt(1-l*l));return[[m,u,-2.08],[m,3.15,-2.08],[m,3.15,-1.765],[m,u,-1.765]]})),s(e.soil,27.25,27.94,.875,1.035,.82,.961),s(a,27.19,28,.832,.875,.42,.998);for(const f of[27.19,27.94])s(a,f,f+.06,.875,1.035,.42,.998);for(const[f,i]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])s(a,f,i,.947,1.08,.41,.91),s(a,f,i,.932,1.08,.91,.938);s(a,31.41,31.91,-3.501,-3.48,1.04,1.42),s(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),s(t,31.95,32.02,-1.88,-1.21,2.95,3.006),s(t,31.85,32.09,-1.46,-1.2,2.86,2.95),s(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),s(t,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const f of[31.86,32.056])for(const i of[-1.44,-1.226])s(t,f,f+.02,i,i+.02,2.58,2.89);const c=b1(new ct(.19,.082,.054),"eva-oxide");c.name="oxidised-iron";const d=Sl();d.name="cast-lid";const h=o(d);for(let f=0;f<48;f++){let i=function(u,v){const g=29.99+Math.cos(u)*.192;return[g,P0(g)+v,-.63+Math.sin(u)*.192]};const l=f*Math.PI/24,m=(f+1)*Math.PI/24;for(const u of[1,-1]){const v=u>0?.004:-.01,g=[0,u,0],b=h.vertex([29.99,P0(29.99)+v,-.63],g,0,0),x=M=>h.vertex(i(M,v),g,.192*Math.cos(M),.192*Math.sin(M));h.tri(b,x(u>0?m:l),x(u>0?l:m))}h.quad(i(l,-.01),i(l,.004),i(m,.004),i(m,-.01))}for(const[f,i,l]of[[0,9.79,-1.06],[0,zn,1.06],[ys[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let m=f;m<i;m+=.54){const u=Math.min(i,m+.54);s(a,m,u,l-.06,l+.06,.21,P0(m)+.114),s(a,m,u,l-.049,l+.049,P0(m)+.112,P0(m)+.124)}for(const f of[.45,26.08]){const i=P0(f);for(let l=0;l<57;l++)s(c,f-.055,f+.055,-1+l*.035,-.982+l*.035,i-.004,i+.007);for(const l of[f-.066,f+.055])s(c,l,l+.011,-1,1,i-.008,i+.008)}for(const[f,i,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const m=P0(f)+(f<4?.075:.007);s(c,f-l/2,f+l/2,i-l*.42,i+l*.42,m-.03,m),s(c,f-l*.46,f+l*.46,i-l*.38,i+l*.38,m,m+.004);for(let u=-5;u<=5;u++){const v=f+u*l*.075;s(c,v-.004,v+.004,i-l*.34,i+l*.34,m+.004,m+.006)}}for(const[f,i]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=P0(f),m=f===1.8?2.83:.61;if(s(e.ironGreen,f-.065,f+.065,i-.065,i+.065,l,l+m),s(e.lanternPane,f-.11,f+.11,i-.11,i+.11,l+m-.16,l+m+.042),s(t,f-.133,f+.133,i-.133,i+.133,l+m+.04,l+m+.086),m>1){for(let u=0;u<9;u++){const v=.18-.017*u;s(t,f-v,f+v,i-v,i+v,l+m+.086+u*.02,l+m+.106+u*.02)}s(e.steel,f-.16,f+.16,i-.02,i+.086,l+2.28,l+2.39)}}}const ei=()=>s0({key:"eva-pressed-clay",surface:nc+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Se(g0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Se(g0.face.porch)};
  bool tread=face==${Se(g0.face.tread)};
  float approach=smoothstep(${Se(g0.blendStart)},${Se(g0.end)},uv.x);
  float pitch=(porch||tread)?${Se(g0.porch.pitch)}:${Se(g0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Se(g0.porch.halfJoint)}:mix(${Se(g0.clay.halfJoint)},${Se(g0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Se(g0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ti=()=>s0({key:"eva-lime",surface:`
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
}`}),oi=()=>s0({key:"eva-earth",surface:`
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
}`});function Kl(e,o=1,s=!0){const a=new Co;a.name="W2",a.position.set(to.ox,0,to.oz),a.rotation.y=Math.atan2(-to.az,to.ax);const t=ei(),r=ti(),n=oi(),c=new Map;function d(P){return c.has(P)||c.set(P,new $t),c.get(P)}function h(P,S,D,B,$,se,Y){d(P).box(S,se,B,D,Y,$)}function f(P,S,D,B,$,se=0,Y=!1){const j=[S,..._n.filter(fe=>fe>S&&fe<D),D];function ne(fe,ie){return[fe,P0(fe)+se,ie+(Y?jo(fe):0)]}for(let fe=1;fe<j.length;fe++){const ie=j[fe-1],C=j[fe];d(P).quadUV(ne(ie,B),ne(ie,$),ne(C,$),ne(C,B),[ie,B],[ie,$],[C,$],[C,B])}}let i=0;for(const P of g0.drains)f(t,i,P-g0.drainHalfWidth,-1,1),f(e.ironBlack,P-g0.drainHalfWidth,P+g0.drainHalfWidth,-1,1),i=P+g0.drainHalfWidth;f(t,i,J0,-1,1,0,!0);const l=P=>{const[S,D]=yt(to,...oe(Wo,g0.ramp.end,-P));return[S,.5,D]};d(t).quadUV([J0,P0(J0),jo(J0)-1],[J0,P0(J0),jo(J0)+1],l(1.05),l(-1.05),[J0,-1],[J0,1],[J0+g0.gate-g0.ramp.end,1.05],[J0+g0.gate-g0.ramp.end,-1.05]),f(e.lawn,0,9.9,-6,-1,.07);for(const[P,S,D]of[[0,zn,3.6],[ys[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])f(n,P,S,1,D,.06);for(const[P,S,D]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){f(t,P,S,1,D);for(const B of[P-.11,S])h(r,B,B+.11,1.1,D,.25,P0(B)+.115)}f(t,20.78,23.61,-1.5,-1),f(t,11.45,16.3,-1.82,-1),f(t,9.9,11.45,-5.15,-1),h(r,9.79,9.9,-6,-1,.26,P0(9.9)+.12),f(n,9.9,11.45,-6,-5.15,.06),h(r,9.9,11.45,-5.25,-5.15,.26,.918),f(t,24.24,29.5,1,1.24),h(r,24.32,28.55,1.21,3.24,.3,.67);function m(P,S,D,B,$=2){h(r,P,S,D,B,0,P0((P+S)/2)+$)}m(2.9,3.12,3.6,10.1);for(const P of[6.5,10.84,15.19])m(P,P+.19,3.71,10.4,1.86);m(2.9,6.025,3.49,3.71),m(6.975,15.19,3.49,3.71),m(15.19,15.41,3.6,4.72),m(15.19,18.9,4.51,4.73),m(20.5,24.25,4.51,4.73),h(e.timber,6.025,6.975,3.58,3.67,.73,2.69),h(e.timber,18.9,20.5,4.54,4.65,.6,2.68),m(11.66,11.86,-6.35,-1.801,5.7),m(11.45,11.69,-6.2,-5.075),m(11.45,11.69,-4.125,-1.78),h(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),m(11.69,11.92,-3.52,-1.8,5.68),m(12.94,16.3,-3.52,-1.8,5.68),h(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),h(r,11.92,12.94,-3.52,-1.8,2.91,6.45),h(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),m(16.3,20.78,-3.51,-1.5,5.65),m(23.61,29.54,-3.51,-1.49,5.72),h(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[P,S]of[[16.3,20.78],[23.61,29.54]]){h(e.painted,P,S,-1.5,-1,0,P0(P)+.29);const B=P0(P)+.29;h(n,P+.066,S-.066,-1.5+.01,-1.078,B,B+.022),h(r,P,S,-1.078,-.992,B,B+.067);for(const $ of[P,S-.066])h(r,$,$+.066,-1.5,-1.078,B,B+.067)}m(29.54,29.68,-3.51,-1.8,5.77),m(32,34.2,-3.51,-2.27,5.77),h(r,29.68,32,-3.51,-1.8,3.13,6.31);function u(P,S,D,B,$,se,Y=g0.face.tread){const j=d(e.terracotta),ne=[[P,se,D],[P,se,B],[S,se,B],[S,se,D]],fe=ne.map(([C,,le])=>[C,$,le]);j.quad(fe[3],fe[2],fe[1],fe[0]);for(let C=0;C<4;C++){const le=(C+1)%4;j.quad(fe[C],fe[le],ne[le],ne[C])}const ie=d(t);ie.seed=Y,ie.quadUV([P,se,D],[P,se,B],[S,se,B],[S,se,D],[P,D],[P,B],[S,B],[S,D]),ie.seed=g0.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,g0.face.porch),h(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),h(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const v=(P,S)=>[P,P0(P)+S,jo(P)-1],g=(P,S)=>[[30.82,S,-1.8],v(30.82,P),v(32,P),[32,S,-1.8]];Bo(d(e.painted),g(0,.805),0,.32);const b=kl();b.name="porch-mat",Bo(d(b),g(.015,.82),.015);for(const[P,S,D]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const B=(se,Y)=>[se,P0(se),Y],$=se=>jo(se)-1;d(t).quadUV(B(P,D),B(P,$(P)),B(S,$(S)),B(S,D),[P,D-jo(P)],[P,-1],[S,-1],[S,D-jo(S)])}function x(P,S,D,B,$,se){const Y=(j,ne)=>[j,P0(j)+$,ne];Bo(d(se),[Y(P,B),Y(P,jo(P)-1-D),Y(S,jo(S)-1-D),Y(S,B)],0,.25)}const M=34.18,z=(P,S)=>[P,P0(P)+.19,S];x(32.08,M-.08,0,-2.27,.17,r),Bo(d(n),[z(32.08,-2.27),z(32.08,jo(32.08)-1.081),z(M-.08,jo(M-.08)-1.081),z(M-.08,-2.27)],.02);for(const P of[32,M-.08])x(P,P+.08,0,-2.27,.24,r);const k=(P,S)=>[P,P0(P)+.24,jo(P)-1-S];Bo(d(r),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),x(M,J0,0,-1.96,.17,r),m(34.18,J0,-2.32,-1.91,2.27);const A=J0-32.94;d(r).obox(32.94+A/2,.85,.985,-.1724,A*1.024,1,0,2.78),f(t,29.5,J0,1,1.5,0,!0),m(24.24,25.01,1.04,1.23,2.08),m(26.02,28.65,1.04,1.23,2.08),m(24.24,24.44,1.23,3.43,2.08),m(24.24,28.65,3.14,3.43,5.68),h(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Aa(d(e.painted),Array.from({length:31},(P,S)=>{const D=24.82+S*.047,B=2.91-.31*(D-25.5)**2;return[[D,2.66,.98],[D,B,.98],[D,B,1.32],[D,2.66,1.32]]}));for(const P of[24.9,26.02])h(r,P,P+.11,.986,1.31,.32,2.69);for(const[P,S]of[[24.24,24.9],[26.13,28.42]])h(r,P,S,1.006,1.262,2.61,2.716);h(r,24.207,24.47,1.262,3.19,2.61,2.716),m(29.84,32.04,.99,3.43,5.68),h(r,28.65,29.84,1.04,3.42,3.01,6.26),h(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),h(e.painted,28.65,29.84,.93,1.96,.45,.71),h(e.painted,28.65,29.84,1.22,1.96,.71,.87),h(r,28.42,28.65,1.04,3.43,.42,6.26),h(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),h(r,32.04,32.94,.46,3.42,2.7,6.26),h(e.terracotta,32.04,32.94,.43,.66,.4,.57),h(r,31.91,32.04,.46,1.02,.31,6.26),h(r,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Xl(e,d,h),s&&Xr(d,e,o);for(const[P,S]of c){const D=new Qt(S.build(),P);D.name=P===t?"W2-clay":P===r?"W2-lime":P===n?"W2-earth":"W2-"+(Object.keys(e).find(B=>e[B]===P)??(P.name||"leaves")),D.castShadow=D.receiveShadow=!0,a.add(D)}return a}function Zl(e,o){const s=new Co;s.name="W2-planting",s.position.set(to.ox,0,to.oz),s.rotation.y=Math.atan2(-to.az,to.ax);const a=new Map;Xr(n=>(a.has(n)||a.set(n,new $t),a.get(n)),e,o);const t=new Set(Object.values(e)),r=Array.from(a,([n,c])=>{const d=new Qt(c.build(),n);return d.name="W2-"+(Object.keys(e).find(h=>e[h]===n)??"leaves"),d.castShadow=d.receiveShadow=!0,s.add(d),d});return a.clear(),s.userData.dispose=()=>{s.removeFromParent();for(const n of r)n.geometry.dispose(),t.has(n.material)||n.material.dispose()},s}function e1(e,o,s,a,t,r=t*.86){const[n,c]=oe(o,s,a);return{id:e,x:n,z:c,angle:Math.atan2(o.az,o.ax),along:t,across:r}}const{along:ha,across:fa}=U0.pebbleMat,si={id:"B0",lanes:Uo,rectangles:wo,mats:[e1("walkway",Ne,(ha[0]+ha[1])/2,(fa[0]+fa[1])/2,(ha[1]-ha[0])/2,(fa[1]-fa[0])/2),e1("inner",R0,4.85,0,.76),e1("miguel",K0,4.9,0,.8)]};function t1(e){return{value:new yo(e.ox,e.oz,e.ax,e.az)}}function Jl(e){const o=Uc(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:t1(Wo),uSouth:t1(eo),uGateway:t1(Kt),uDeck:{value:new yo(o0.x0,o0.x1,o0.z0,o0.z1)}}}function Us(e,o){const s=e.map(t=>t[0]),a=e.map(t=>t[1]);return{x0:Math.min(...s)-o,x1:Math.max(...s)+o,z0:Math.min(...a)-o,z1:Math.max(...a)+o}}function ni(e){return Us(e.flatMap(({x0:o,x1:s,z0:a,z1:t})=>[[o,a],[s,t]]),0)}const ks={cervantes:D1(0),west:zo(2,0),eva:is(0),east:is(J0),south:bs(0,0),alberto:zo(pn,0)},Ks=[{id:"B0",bounds:jn,joins:["cervantes","east","south","alberto"],surface:si},{id:"E1",bounds:Us([ks.alberto,zo(Ca,0)],6),joins:["alberto"]},{id:"W1",bounds:Us([ks.west,ks.cervantes,zo(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Us([Xs(-2,-2),Xs(-2,10.5),Xs(53,-2),Xs(53,10.5),ks.west,ks.eva],3),joins:["west","eva"]},{id:"W2",bounds:Us([ks.eva,ks.east],4),joins:["eva","east"]},{id:"MP2",bounds:Us(gn.flatMap(({a:e,b:o,l:s,r:a,t,s:r})=>[bs(e,s),bs(e,t),bs(o,a),bs(o,r)]),4),joins:["south"]}],Cn=ni(Ks.map(e=>e.bounds)),Ql={x0:-245,x1:-75,z0:-35,z1:135},ai=ni([Ql,yc,Us([[Cn.x0,Cn.z0],[Cn.x1,Cn.z1]],12)]),e2=Ks.flatMap(e=>e.surface?[e.surface]:[]);function t2(e,o,s){const a=[{id:"W1",build:()=>cl(o,s)},{id:"W2",build:()=>Zl(o,s)}],t=new Set(Ks.map(n=>n.id));if(t.size!==Ks.length)throw Error("Duplicate section ID");for(const[n,[c,d]]of Object.entries(ks)){const h=Ks.filter(f=>f.joins.includes(n));if(h.length!==2||h.some(({bounds:f})=>c<f.x0||c>f.x1||d<f.z0||d>f.z1))throw Error("Unpaired or uncovered join "+n)}const r=a.map(({id:n,build:c})=>{if(!t.delete(n))throw Error("Unknown or duplicate garden "+n);const d=Ks.find(l=>l.id===n).bounds;let h;function f(){h==null||h.userData.dispose(),h=void 0}function i(l,m,u){const v=Math.hypot(Math.max(0,d.x0-l,l-d.x1),Math.max(0,d.z0-m,m-d.z1));if(!h&&v<=26)h=c(),e.add(h),h.updateWorldMatrix(!0,!0);else if(h&&v>(u?26:32))f();else return!1;return!0}return{update:i,release:f}});return{update(n,c,d=!1){let h=!1;for(const f of r)f.update(n,c,d)&&(h=!0);return h},dispose(){for(const n of r)n.release()}}}function o2(){const e=V1.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;V1.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function s2(e,o,s,a){const t=a??Cn,r=a??ai,n=new V((t.x0+t.x1)/2,2,(t.z0+t.z1)/2);e.target.position.copy(n),e.target.updateMatrixWorld();const c=n.clone().addScaledVector(o,200);e.position.copy(c),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(c),d.lookAt(n),d.updateMatrixWorld(!0);const h=d.matrixWorldInverse.copy(d.matrixWorld).invert(),f=a?[a]:Ks.map(D=>D.bounds);let i=1/0,l=-1/0,m=1/0,u=-1/0;const v=new V;for(const D of f)for(const B of[D.x0-3,D.x1+3])for(const $ of[D.z0-3,D.z1+3])for(const se of[a?-4:-.5,8])v.set(B,se,$).applyMatrix4(h),i=Math.min(i,v.x),l=Math.max(l,v.x),m=Math.min(m,v.y),u=Math.max(u,v.y);let g=1/0,b=-1/0;for(const D of[r.x0,r.x1])for(const B of[r.z0,r.z1])for(const $ of[a?-4:-1,14])v.set(D,$,B).applyMatrix4(h),g=Math.min(g,-v.z),b=Math.max(b,-v.z);d.left=i,d.right=l,d.bottom=m,d.top=u,d.near=Math.max(.5,g-5),d.far=b+5,d.updateProjectionMatrix();const x=l-i,M=u-m,z=s/Math.max(x,M),k=Math.min(s,Math.max(256,Math.ceil(x*z/64)*64)),A=Math.min(s,Math.max(256,Math.ceil(M*z/64)*64));e.shadow.mapSize.set(k,A),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const P=d.far-d.near,S=Math.max(x,M)/s;return e.shadow.bias=-.05/P,e.shadow.normalBias=S*2.6,e.shadow.radius=1,Yt.uPcss.value.set(P,S,2*Math.tan(.265*Math.PI/180),14),{range:P,texelM:S}}const lr="villacana-pilot-settings-v2";class hr{constructor(o={}){Ue(this,"value");Ue(this,"listeners",[]);let s={};try{s=JSON.parse(localStorage.getItem(lr)??"{}")}catch{}this.value={...J1,...s,...o},this.value.quality in Ys||(this.value.quality=J1.quality)}set(o,s){if(this.value[o]!==s){this.value[o]=s;try{localStorage.setItem(lr,JSON.stringify(this.value))}catch{}for(const a of this.listeners)a(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function n2(){const{scene:e}=await new ki().loadAsync(Vi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Gs.x,Gs.soil-.012,Gs.z),e.rotation.y=Gs.turn*Math.PI/180,e.traverse(o=>{var t;if(!(o instanceof Qt))return;const s=o.material,a=s.name==="banana-leaf";o.material=s0({key:s.name,params:{side:qo,map:s.map,alphaTest:s.alphaTest},translucency:a,alphaTest:s.alphaTest,uniforms:{uAtlas:{value:s.map},uGlow:{value:s.emissiveMap??s.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(t=s.normalMap)==null||t.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=s.emissiveMap)==null?void 0:r.dispose()}),s.dispose()}),e}const Fa=qa.terraces.find(e=>e.id==="north-pool-north-patios"),ea=qa.terraces.find(e=>e.id==="north-pool-west-terrace"),go=ea.rise,fr=ea.outline,da=ea.planting,Xn=Fa.rise,a2=Fa.planting;function ri({outline:e,openings:o,rise:s,edges:a}){return a.map(({kind:t},r)=>{const n=e[r],c=e[(r+1)%e.length],d=Math.hypot(c[0]-n[0],c[1]-n[1]),h=(c[0]-n[0])/d,f=(c[1]-n[1])/d,i=(u,v=0)=>[n[0]+h*u+f*v,n[1]+f*u-h*v],l=o.find(u=>u.edge===r),m=l?[[0,l.at],[l.at+l.width,d]]:[[0,d]];return{kind:t,point:i,dx:h,dz:f,len:d,solid:m,cut:l,rise:s}})}const ii=ri(Fa),us=ri(ea);function r2(e,o){const s=[],{thickness:a,coping:t}=ea.face;for(const{point:r,kind:n,dx:c,dz:d,len:h,cut:f,rise:i}of us){const l=($,se,Y,j,ne,fe,ie)=>{const[C,le]=r((se+Y)/2,(j+ne)/2);$.obox(C,le,c,d,Y-se,ne-j,fe,ie)};if(!f){if(s.push(r(0)),n==="house")continue;l(e.stucco,-.04,h+.04,0,a,-.06,i-.005),n==="face"&&l(e.painted,-.04,h+.04,-t.overhang,a,i-.005,i+t.height);continue}const{stair:m,width:u}=f,v=i/m.risers,g=(m.risers-1)*m.tread;s.push(r(0),r(0,g),r(u,g),r(u));for(const $ of[-a,u])l(e.stucco,$,$+a,0,g,-.06,i-.005),l(e.painted,$,$+a,0,g,i-.005,i+t.height);const b=($,se,Y)=>{const[j,ne]=r($,se);return[j,Y,ne]};for(let $=0;$<m.risers;$++){const se=$*m.tread,Y=$*v,j=$===m.risers-1;l(e.terra,0,u,se,j?se+.04:g,Y,Y+v-(j?.004:0));const ne=Math.round(u/(v*.8));o.quadUV(b(0,se-.002,Y),b(u,se-.002,Y),b(u,se-.002,Y+v),b(0,se-.002,Y+v),[0,0],[ne,0],[ne,1],[0,1])}const x=u-.08,M=.12,z=g+.35,k=$=>v+.9+(i-v)*($-M)/(z-M);for(const $ of[M,g/2,z]){const se=v*Math.min(m.risers,1+Math.floor($/m.tread));l(e.ironB,x-.02,x+.02,$-.02,$+.02,se-.004,k($)),l(e.ironB,x-.049,x+.049,$-.05,$+.05,se-.003,se+.012),l(e.ironB,x-.031,x+.031,$-.031,$+.031,se+.011,se+.037),l(e.ironB,x-.025,x+.025,$-.025,$+.025,k($)-.067,k($)-.036)}const A=e.ironB,P=.0225,S=$=>[b(x-P,$,k($)-P),b(x+P,$,k($)-P),b(x+P,$,k($)+P),b(x-P,$,k($)+P)],D=S(M-P),B=S(z+P);A.quad(...D),A.quad(B[3],B[2],B[1],B[0]);for(let $=0;$<4;$++){const se=($+1)%4;A.quad(D[$],B[$],B[se],D[se])}}o.horizontal(s,go),l2(e,go,o)}function i2(e){const o=new $t,s=[],{thickness:a,coping:t}=Fa.face,r=Xn;for(const{kind:n,point:c,dx:d,dz:h,solid:f,cut:i}of ii){const l=(M,z,k,A,P,S,D)=>{const[B,$]=c((z+k)/2,(A+P)/2);M.obox(B,$,d,h,k-z,P-A,S,D)};if(s.push(c(0)),n==="house")continue;for(const[M,z]of f){const k=M===0?M-.02:M,A=i&&M===0?z:z+.02;l(e.stucco,k,A,0,a,-.06,r-.005),n==="face"&&l(e.painted,k,A,-t.overhang,a,r-.005,r+t.height)}if(!i)continue;const{at:m,width:u,stair:v}=i,g=m+u,b=v.tread,x=r/v.risers;s.push(c(m),c(m,b),c(g,b),c(g)),l(e.stucco,m,g,0,b,-.06,x-.004),l(e.stucco,m,g,b,b+.04,x-.006,r-.004),o.horizontal([c(m),c(m,b),c(g,b),c(g)],x);for(const M of[0,b]){const z=M===0?x:r;l(e.painted,m,g,M-.004,M+.052,z-.018,z+.006)}for(const M of[m-a,g])l(e.stucco,M,M+a,a-.002,b,-.06,r-.005),l(e.painted,M,M+a,a,b,r-.005,r+t.height)}return o.horizontal(s,r),r2(e,o),o}function c2(){return s0({key:"north-patio-stone",surface:Gr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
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
}`})}function l2(e,o,s){const a=e.painted;function t(u){const{at:v,turn:g=0}=Oo.furniture.find(P=>P.id===u),b=g*Math.PI/180,x=Math.cos(b),M=Math.sin(b);function z(P,S,D,B,$,se){const Y=v[0]+x*P+M*S,j=v[1]-M*P+x*S;if(a.obox(Y,j,x,-M,D,B,o+$,o+se),$>0){const ne=(fe,ie)=>[Y+(fe*x*D+ie*M*B)/2,o+$,j+(ie*x*B-fe*M*D)/2];a.quad(ne(-1,-1),ne(1,-1),ne(1,1),ne(-1,1))}}function k(P,S,D,B){for(const Y of[-1,1]){for(const j of[-1,1])z(P+Y*(D/2-.048),S+j*(B/2-.048),.041,.041,0,.728);z(P,S+Y*(B/2-.048),D-.112,.032,.667,.725),z(P+Y*(D/2-.048),S,.032,B-.112,.667,.725)}const $=8,se=(D-.06)/$;for(const Y of[-1,1])z(P+Y*(D/2-.015),S,.03,B,.725,.755),z(P,S+Y*(B/2-.015),D-.06,.03,.725,.755);for(let Y=0;Y<$;Y++)z(P+(Y-3.5)*se,S,se-.004,B-.06,.726,.754)}function A(P,S,D,B=!1){const $=(se,Y,j,ne,fe,ie)=>B?z(P+Y*D,S+se,ne,j,fe,ie):z(P+se,S+Y*D,j,ne,fe,ie);for(const se of[-1,1])$(se*.205,-.2,.03,.03,0,.42),$(se*.205,.2,.03,.03,0,.865);$(0,0,.46,.46,.42,.455);for(let se=0;se<5;se++){const Y=.485+se*.08;$(0,.2,.397,.022,Y,Y+.057)}}return{table:k,chair:A}}const r=t("nw-terrace-table");r.table(0,.2,.7,.7),r.chair(0,-.42,-1);const[n,c]=Oo.furniture.find(u=>u.id==="nw-terrace-folded-parasol").at;a.obox(n,c,1,0,.43,.43,o,o+.075),a.obox(n,c,1,0,.042,.042,o+.075,o+2.54),a.obox(n,c,1,0,.076,.076,o+2.51,o+2.56);const d=(u,v,g)=>{const b=u*Math.PI/8;return[n+g*Math.cos(b),o+v,c+g*Math.sin(b)]},h=u=>d(u,u%2?1.17:1.08,u%2?.117:.169),f=u=>d(u,2.2,u%2?.054:.08),i=u=>d(u,2.52,.032);for(let u=0;u<16;u++)s.quad(h(u),h(u+1),d(u+1,1.26,.02),d(u,1.26,.02)),s.quad(h(u),f(u),f(u+1),h(u+1)),s.quad(f(u),i(u),i(u+1),f(u+1));const l=t("nw-terrace-dining");l.table(.86,.2,1,.9);for(const u of[-1,1])for(const v of[-.25,.25])l.chair(.86+v,.2+u*.75,u);const m=t("nw-terrace-bistro");m.table(0,0,.7,.7);for(const u of[-1,1])m.chair(.62*u,0,u,!0)}const Ln=29.04,Ea=[1.3,2.2,4.7,5.6,6.5,7.4];function h2(e,o){if(e<-1.116||e>8.96||o<-1.56||o>1.57)return!1;const s=(a,t,r,n)=>{const c=Math.max(a-e,0,e-t),d=Math.max(r-o,0,o-n);return c*c+d*d<.2*.2};if(e<-.1){const a=o<0?-1:1;return s(-.916,-.885,a*.729-.016,a*.729+.016)}if(o<0)return s(.13,8.75,-1.33,-1.125);for(const a of Ea)if(s(a-.4,a+.4,.79,1.36))return!0;return!1}function f2(e,o){const s=Math.abs(o);if(e<-.56||e>.25||s<it-.326||s>it+.53)return!1;const a=(r,n,c,d)=>{const h=Math.max(r-e,0,e-n),f=Math.max(c-s,0,s-d);return h*h+f*f<.2*.2},t=it+.3;return o<0?a(-.33,.048,it-.126,t+.028)||a(-.36,-.28,it-.05,t):a(-.317,.043,it-.123,t+.026)||a(-.329,-.317,1.622,t+.026)||a(-.332,.036,it-.097,t+.022)||a(-.344,-.332,1.622,t+.022)}const Js=M0(ao.lane.to,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),ci=.0101,Zo=.742,d2=(e,o)=>oe(Js,-e+ci*o,o);function p2(e,o){if(Math.abs(e-Js.ox)>2.1||Math.abs(o-Js.oz)>2.1)return!1;const[s,a]=yt(Js,e,o),t=-s+ci*a;return Math.abs(a)>=1.43||Math.abs(t)>=1.43?!1:t<-.705||t>.705&&Math.abs(a)>.705}function u2(e){const t=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],r=h=>{const f=-.544+h,i=[oe(Kt,f,1.6-h)];for(let l=0;l<=32;l++){const m=l*Math.PI/32;i.push(oe(Kt,-3.6-h*Math.sin(m),1.6-h*Math.cos(m)))}return i.push(oe(Kt,f,1.6+h)),i},n=e.painted,c=t.map(([h])=>r(h));n.horizontal(c[0],t[0][1],!1);const d=(h,f)=>{const[i,l]=c[h][f];return[i,t[h][1],l]};for(let h=0;h<c[0].length;h++){const f=(h+1)%c[0].length;for(let i=1;i<t.length;i++)n.quad(d(i-1,h),d(i-1,f),d(i,f),d(i,h))}e.coir.horizontal(c[c.length-1],t[t.length-1][1])}function m2(e){const o=(s,a,t,r)=>{const n=r.map(([c,d])=>d2(c,a*d));a<0&&n.reverse(),s.horizontal(n,t);for(let c=0;c<n.length;c++){const[d,h]=n[c],[f,i]=n[(c+1)%n.length];s.quad([d,-.012,h],[f,-.012,i],[f,t,i],[d,t,h])}};for(const s of[1,-1]){const a=s>0,t=a?5.91:1.67,r=a?7.34:1.81,n=Zo,c=.886,d=c-.006,h=e.painted.seed;e.painted.seed=a?2800:2197,o(e.painted,s,a?.5:.208,[[n,n],[t,n],[t,c],[c,c],[c,r],[n,r]]),e.painted.seed=h,a?o(e.coir,s,.385,[[d,d],[t,d],[t,2.09],[1.93,2.09],[1.93,r],[d,r]]):o(e.coir,s,.138,[[d,d],[t,d],[t,r],[d,r]])}}function v2(e){const[,o,s]=Uo.find(c=>c.id==="cervantes").pts,a=M0(o,[s[0]-o[0],s[1]-o[1]]),t=(c,d,h,f,i,l,m)=>{const[u,v,g,b]=d0(a,d,h,-i,-f),x=([M,z],k)=>[M,k,z];c.quad(x(b,l),x(g,l),x(g,m),x(b,m)),c.quad(x(v,l),x(u,l),x(u,m),x(v,m)),c.horizontal([u,v,g,b],m)};t(e.stucco,.9,6,1.9,2.16,-.02,1.85),t(e.painted,.91,5.99,1.87,2.19,1.85,1.91),lo(e.painted,a,1.85,.91,5.99,-1.9,-1.87),lo(e.painted,a,1.85,.91,5.99,-2.19,-2.16),t(e.painted,.9,6,1.93,2.13,1.91,1.97),t(e.painted,1.8,5.1,.75,.87,0,.2);const[r,n]=oe(a,3.45,-1.385);e.coir.obox(r,n,a.ax,a.az,4.55,1.045,-.01,.138)}function g2(e){const o=new $t,s=(r,n,c,d,h,f)=>{const[i,l]=oe(Js,-(r+n)/2,(c+d)/2);o.obox(i,l,Js.ax,Js.az,n-r,d-c,h,f)};o.seed=-1,s(.768,1.205,-Zo,Zo,-.006,.0015),o.seed=0,s(.9,1.06,-Zo,Zo,.0015,.003),o.seed=1,s(.9,.914,-Zo,Zo,.003,.006),s(1.046,1.06,-Zo,Zo,.003,.006);for(let r=0;r<=49;r++){const n=(r-24.5)*.03;s(.914,1.046,Math.max(-Zo,n-.008),Math.min(Zo,n+.008),.003,.006)}const a=s0({key:"elena-corner-drain",surface:`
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
}`}),t=new Qt(o.build(),a);t.name="elena-corner-drain",t.receiveShadow=!0,e.add(t)}function lo(e,o,s,a,t,r,n){e.horizontal(d0(o,a,t,r,n),s,!1)}function w2(e){const{from:o,to:s}=ao.lane,a=M0(o,[s[0]-o[0],s[1]-o[1]]),t=(z,k,A,P,S,D,B)=>{const[$,se]=oe(a,(k+A)/2,(P+S)/2);z.obox($,se,a.ax,a.az,A-k,S-P,D,B)},r=(z,k,A,[P,S,D,B],[$,se,Y,j])=>{t(z,P,S,D,B,k,A),P<$&&lo(z,a,k,P,$,D,B),se<S&&lo(z,a,k,se,S,D,B),D<Y&&lo(z,a,k,$,se,D,Y),j<B&&lo(z,a,k,$,se,j,B)};t(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:n,height:c,width:d}=ao.gardenWindow,h=-1.5-d/2,f=-1.5+d/2,i=n+c;t(e.timberDark,19.675,19.715,h,f,n,i);for(let z=0;z<24;z++){const k=n+z*c/24;t(e.timberDark,19.713,19.73,h+.025,f-.025,k,k+c/24-.007),z>0&&lo(e.timberDark,a,k,19.715,19.73,h+.025,f-.025)}t(e.painted,19.66,19.84,h-.045,f+.045,n-.075,n-.021),lo(e.painted,a,n-.075,19.68,19.84,h-.045,f+.045),r(e.terra,n-.021,n+.005,[19.66,19.855,h-.053,f+.053],[19.66,19.84,h-.045,f+.045]);for(let z=0;z<=6;z++){const k=h+.02+z*(d-.04)/6;t(e.ironG,19.782,19.802,k-.009,k+.009,n,i)}for(const z of[n+.05,i-.055]){t(e.ironG,19.798,19.822,h,f,z,z+.023);for(const k of[h+.02,f-.02])t(e.ironG,19.672,19.8,k-.012,k+.012,z,z+.023)}const l=oe(a,18.55,1.16),m=oe(a,19.55,.819),u=m[0]-l[0],v=m[1]-l[1],g=Math.hypot(u,v);e.painted.obox((l[0]+m[0])/2,(l[1]+m[1])/2,u/g,v/g,g,.119,0,.202),t(e.painted,19.985,20.099,.826,1.11,0,.201);{const A=e.ironB,P=(ne,fe,ie)=>{const[C,le]=oe(a,19.952+ne,fe);return[C,ie,le]},S=(ne,fe,ie,C,le,me)=>{t(A,19.952+ne,19.952+fe,ie,C,le,me),lo(A,a,le,19.952+ne,19.952+fe,ie,C)};S(.002,.045,1.253,1.349,1.807,2.035),S(-.014,.014,.913,1.318,1.973,1.993);const D=(ne,fe,ie)=>{for(let C=0;C<fe.length;C++){const le=(C+1)%fe.length;ne.quad(fe[C],fe[le],ie[le],ie[C])}},B=new Cs([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([ne,fe])=>new V(0,fe,ne))),$=ne=>{const fe=B.getPoint(ne),ie=B.getTangent(ne),C=(le,me)=>P(le,fe.z-me*ie.y,fe.y+me*ie.z);return[C(-.006,-.005),C(.006,-.005),C(.006,.005),C(-.006,.005)]};let se=$(0);A.quad(se[3],se[2],se[1],se[0]);for(let ne=1;ne<=54;ne++){const fe=$(ne/54);D(A,se,fe),se=fe}A.quad(se[0],se[1],se[2],se[3]);const Y=(ne,fe,ie=0,C=.954)=>[P(ie+ne,C+ne,fe),P(ie+ne,C-ne,fe),P(ie-ne,C-ne,fe),P(ie-ne,C+ne,fe)];S(-.074,.074,.954-.074,.954+.074,2.054,2.072),D(e.ceramic,Y(.063,2.07),Y(.107,2.304));for(const ne of[-1,1])for(const fe of[-1,1])D(A,Y(.007,2.069,.062*ne,.954+.062*fe),Y(.007,2.305,.106*ne,.954+.106*fe));S(-.118,.118,.954-.118,.954+.118,2.302,2.315),S(-.128,.128,.954-.128,.954+.128,2.314,2.329),D(A,Y(.114,2.327),Y(.077,2.418)),S(-.079,.079,.954-.079,.954+.079,2.416,2.423);const j=ne=>{const fe=([C,le])=>Array.from({length:10},(me,Pe)=>{const Ce=Pe*Math.PI/5;return P(C*Math.cos(Ce),.954-C*Math.sin(Ce),le)});let ie=fe(ne[0]);for(const C of ne.slice(1)){const le=fe(C);D(A,ie,le),ie=le}A.horizontal(ie.map(([C,,le])=>[C,le]),ie[0][1])};j([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),j([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}e.coir.obox((l[0]+m[0])/2+.15*a.cx,(l[1]+m[1])/2+.15*a.cz,u/g,v/g,g,.18,0,.174),t(e.coir,19.51,19.994,.864,1.34,0,.175),t(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const b=Ln,x=(z,k,A,P,S,D,B)=>t(z,b+k,b+A,P,S,D,B);x(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),x(e.painted,-.565,.565,1.925,2.04,.34,1.82),x(e.painted,-.63,.63,1.57,2.02,.055,.37),lo(e.painted,a,.055,b-.63,b+.63,1.57,2.02),lo(e.terra,a,.37,b-.657,b-.63,1.546,2.02),lo(e.terra,a,.37,b+.63,b+.657,1.546,2.02),lo(e.terra,a,.37,b-.63,b+.63,1.546,1.57),x(e.painted,-.563,.563,1.882,1.925,.404,.832),r(e.stucco,.832,.853,[b-.564,b+.564,1.858,1.925],[b-.563,b+.563,1.882,1.925]);for(const z of[-.474,.438])x(e.painted,z,z+.036,1.822,1.929,1.403,2.486);x(e.painted,-.438,.438,1.823,1.927,2.429,2.487),lo(e.painted,a,2.429,b-.438,b+.438,1.823,1.925),lo(e.terra,a,1.365,b-.475,b+.475,1.805,1.925),lo(e.stucco,a,1.81,b-.565,b+.565,2.04,2.415),r(e.painted,2.485,2.585,[b-.6,b+.6,1.79,2.41],[b-.565,b+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){x(e.ironG,-.557,.557,1.606,1.629,z,z+.018),lo(e.ironG,a,z,b-.557,b+.557,1.606,1.629);for(const k of[-.548,.548])x(e.ironG,k-.01,k+.01,1.615,1.932,z,z+.018),lo(e.ironG,a,z,b+k-.01,b+k+.01,1.629,1.925)}const M=(z,k,A)=>{const[P,S]=oe(a,b+z,k);return[P,A,S]};for(let z=0;z<11;z++){const k=(z-5)*.109,A=z%2===1,P=(B,$)=>{const se=A?20:1,Y=(j,ne)=>{const fe=Math.PI*(4*j/se+ne/2+.25);return M(k+.013*Math.cos(fe),1.608+.013*Math.sin(fe),B+($-B)*j/se)};for(let j=0;j<se;j++)for(let ne=0;ne<4;ne++)e.ironG.quad(Y(j,ne),Y(j+1,ne),Y(j+1,ne+1),Y(j,ne+1))},S=.013*Math.SQRT1_2;if(e.ironG.horizontal(d0(a,b+k-S,b+k+S,1.608-S,1.608+S),2.409),!A){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const D=(B,$,se)=>{const Y=Math.PI*B/8;return M(k+(.045+$)*Math.cos(Y),se,1.59+(.069+$)*Math.sin(Y))};for(let B=0;B<16;B++){for(const $ of[1.598,1.618]){const se=$===1.618?B:B+1,Y=2*B+1-se;e.ironG.quad(D(se,.008,$),D(Y,.008,$),D(Y,-.008,$),D(se,-.008,$))}for(const $ of[-.008,.008]){const se=$<0?B:B+1,Y=2*B+1-se;e.ironG.quad(D(se,$,1.618),D(Y,$,1.618),D(Y,$,1.598),D(se,$,1.598))}}}u2(e),m2(e),v2(e),t(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),t(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),t(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),t(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),t(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),t(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function x2(e,o){const s=new $t,a=(n,c,d,h,f,i)=>{const[l,m]=oe(o,Ln+n,(d+h)/2);s.obox(l,m,o.ax,o.az,c,h-d,f,i)};s.seed=-3,a(0,1.314,1.546,2.02,.37,.405),s.seed=-2,a(0,.95,1.805,1.95,1.365,1.404),s.seed=-1,a(0,.88,1.896,1.95,1.4,2.425);for(const n of[-.22,.22]){s.seed=0;for(const c of[n-.194,n+.194])a(c,.044,1.853,1.904,1.403,2.43);for(const c of[1.403,1.889,2.377]){a(n,.35,1.852,1.905,c,c+.052);const d=Ln+n;c>1.404&&lo(s,o,c,d-.172,d+.172,1.852,1.896)}for(const c of[0,1])for(let d=0;d<15;d++){s.seed=1+d+15*c+(n>0?30:0);const h=1.4595+.486*c+.0287*d,f=(l,m,u)=>{const[v,g]=oe(o,Ln+n+l*.174,1.859+m);return[v,h+u,g]},i=(l,m,u,v)=>s.quad(f(1,l,m),f(-1,l,m),f(-1,u,v),f(1,u,v));i(0,0,0,.005),i(0,.005,.0025,.0075),i(.0025,.0075,.041,.025),i(.041,.0175,0,0)}}const t=s0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Ln};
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
}`}),r=new Qt(s.build(),t);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,e.add(r)}function b2(e,o){const{from:s,to:a}=ao.lane,t=M0(s,[a[0]-s[0],a[1]-s[1]]);x2(e,t),g2(e);const r=(k,A,P)=>{const[S,D]=oe(t,k,A);return new V(S,P,D)},n=ke(2461),c=new $t,d=[],h=[],f=new V(0,1,0),i=(k,A,P,S)=>{const D=A.clone().sub(k).normalize(),B=new V(-t.cx,0,-t.cz).cross(D).normalize(),$=D.clone().cross(B),se=(ne,fe,ie)=>{const C=ie*Math.PI/3;return ne.clone().addScaledVector(B,fe*Math.cos(C)).addScaledVector($,fe*Math.sin(C)).toArray()},Y=k.clone().addScaledVector(D,-P*.55),j=A.clone().addScaledVector(D,S*.55);for(let ne=0;ne<6;ne++)c.quad(se(Y,P,ne),se(Y,P,ne+1),se(j,S,ne+1),se(j,S,ne))},l=(k,A,P=!1)=>{i(k,A,.007,.002);for(let S=0;S<9;S++){const D=k.clone().lerp(A,.2+.1*S),B=S*2.4+n()*.5,$=new V(Math.cos(B),n()-(P?.87:.53),Math.sin(B)).normalize(),se=new ws().setFromUnitVectors(f,$);se.multiply(new ws().setFromAxisAngle(f,n()*Math.PI));const Y=P?.072+.057*n():.061+.047*n();d.push(new B0().compose(D,se,new V(Y,Y,Y))),h.push((P?new ct(.046,.064,.031):new ct(.066,.147,.031)).multiplyScalar(.58+n()*.83))}},m=(k,A,P)=>{const S=new Cs(k),D=6*(k.length-1),B=S.getPoints(D),$=new V(-t.cx,0,-t.cz),se=B.map((Y,j)=>{const ne=S.getTangent(j/D),fe=$.clone().cross(ne).normalize(),ie=ne.clone().cross(fe),C=Wt.lerp(A,P,j/D)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},(le,me)=>{const Pe=me*Math.PI/5+.016*j,Ce=C*(1+.09*Math.cos(3*Pe+.13*j));return Y.clone().addScaledVector(fe,Ce*Math.cos(Pe)).addScaledVector(ie,Ce*Math.sin(Pe)).toArray()})});for(let Y=1;Y<se.length;Y++){const j=se[Y-1],ne=se[Y];for(let fe=0;fe<10;fe++)c.quad(j[fe],j[(fe+1)%10],ne[(fe+1)%10],ne[fe])}for(const Y of[0,D]){const j=S.getTangent(Y/D).multiplyScalar(Y?1:-1).toArray(),ne=c.vertex(B[Y].toArray(),j,0,0),fe=se[Y].map(ie=>c.vertex(ie,j,ie[0],ie[2]));for(let ie=0;ie<10;ie++){const C=(ie+1)%10;c.tri(ne,fe[Y?ie:C],fe[Y?C:ie])}}return B},u=r(28.264,1.861,.961),v=m([r(28.205,1.83,-.012),r(28.173,1.865,.445),r(28.249,1.84,.755),u,r(28.398,1.84,1.176),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),g=[m([u,r(28.168,1.86,1.034),r(28.13,1.87,1.163),r(27.96,1.85,1.22),r(27.648,1.82,1.407)],.044,.019),m([v[24],r(28.413,1.78,1.239),r(28.352,1.73,1.368)],.022,.006),m([v[48],r(28.23,1.86,1.93),r(28.028,1.85,2.04),r(27.94,1.82,2.18),r(27.71,1.81,2.42)],.029,.012),m([v[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),m([v[17],r(28.253,1.78,1.04),r(28.148,1.77,1.181)],.015,.005)],b=(k,A)=>{const P=k.clone().add(A),[S,D]=yt(t,P.x,P.z);l(k,r(Math.min(S,28.31-.035*Math.sin(7*P.y)**2),Math.min(D,1.759),P.y),!0)};for(const k of g)for(let A=0;A<7;A++){const P=k[Math.round((k.length-1)*(.46+.089*A))],S=new V((n()-.5)*.27,n()*.22-.075,(n()-.5)*.27);b(P,S.addScaledVector(new V(t.cx,0,t.cz),-.105))}for(let k=0;k<13;k++){const A=18.65+.1*k,P=Math.max(1.04,1.32-.341*(A-18.55)),S=r(A,P,.15),D=r(A,P,.35+n()*.09);i(S,D,.016,.011);for(let B=0;B<11;B++){const $=B*2.4+n()*.3,se=r(A+.105*Math.cos($),P+.15*Math.sin($),.43+n()*.21);l(S.clone().lerp(D,.35+.065*B),se)}}for(const k of[v[13],v[16],v[36],v[47],g[0][16],g[0][21],g[0][24],g[1][12],g[2][14],g[2][22],g[3][14],g[4][10]])for(const A of[-.085,.093])b(k,new V(.17*(n()-.5),.24*n()-.113,A));const x=new Mo;x.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const M=new q1(x,o.leaves,d.length);d.forEach((k,A)=>{M.setMatrixAt(A,k),M.setColorAt(A,h[A])});const z=new Qt(c.build(),Hn(new ct(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",M.name="elena-grille-leaves";for(const k of[z,M])k.castShadow=k.receiveShadow=!0,e.add(k)}function y2(e,o){const s=ke(2446),a=o(e.bark),t=o(s0({key:"e1-garden",params:{side:qo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=W1(s,.65,(l,m,u,v,g)=>D0(a,l,m,u,v,g),(l,m,u,v,g,b,x)=>{const M=new V(-Math.sin(m),0,Math.cos(m)).multiplyScalar(v*.5),z=l.clone().add(new V(Math.cos(m)*u,g-b,Math.sin(m)*u)),k=l.clone().lerp(z,.48);k.y+=b*.26,t.seed=x,t.quad(fo(l),fo(k.clone().add(M)),fo(z),fo(k.sub(M)))}),{pollardedTree:n,floweringShrub:c,lantern:d}=U1.furtherNorthLawn,h=Ft(n.s,n.o,f0+1.78);D0(a,Ft(n.s,n.o,f0),h,.21,.16,9);for(let l=0;l<7;l++){const m=Ft(n.s+.48*Math.cos(l*2.4),n.o+.46*Math.sin(l*2.4),f0+2.25+s()*.44);D0(a,h,m,.11,.064,8),r.shrub(m,l,.42,.21)}r.shrub(Ft(c.s,c.o,f0),c.s,c.height,c.radius,1.2);for(const l of[-1,1])r.climber(Ft(104.2+l*.83,-4.35,f0),Ft(104.2+l*.76,-4.38,1.43),Ft(104.2+l*1.63,-4.39,1.83),1.25);const f=o(e.ironGreen);D0(f,Ft(d.s,d.o,f0),Ft(d.s,d.o,d.height+f0),.048,.033,10),D0(f,Ft(d.s,d.o,d.height+f0),Ft(d.s,d.o,d.height+f0+.08),.09,.2,8),D0(o(e.ceramicWhite),Ft(d.s,d.o,d.height+f0+.08),Ft(d.s,d.o,d.height+f0+.35),.15,.21,8),D0(f,Ft(d.s,d.o,d.height+f0+.35),Ft(d.s,d.o,d.height+f0+.55),.26,.017,8);const i=o(e.timberGreen);for(const l of U1.candelabraCacti.items){const m=Ft(l.s,l.o,.88);D0(a,Ft(l.s,l.o,-.36),m,l.trunkRadius,l.trunkRadius*.68,9);for(let u=0;u<22;u++){const v=u*2.4,g=(.12+.32*s())*l.spread,b=l.s+Math.cos(v)*g,x=l.o+Math.sin(v)*g*.68,M=Ft(b,x,1.5+s()*.61),z=Ft(b,x,l.height-.9*s());D0(i,m,M,.105,.086,6),D0(i,M,z,.091,.045,6);const k=Ft(b+.19*Math.cos(v),x+.19*Math.sin(v),M.y+.35);D0(i,M,k,.071,.056,6),D0(i,k,Ft(b+.19*Math.cos(v),x+.19*Math.sin(v),z.y-.26),.055,.027,6)}}return r}const M2=()=>s0({key:"e1-clay",surface:qr+`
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
}`});function z2(e,o){const s=new Co;s.name="E1";const a=new Map;function t(u){return a.has(u)||a.set(u,new $t),a.get(u)}function r(u,v,g){const[b,x]=zo(u,v);return[b,g,x]}function n(u,v,g,b,x,M,z,k=z){Bo(t(u),[r(v,b,z),r(v,x,z),r(g,x,k),r(g,b,k)],0,M)}const c=t(o),d=[[pn,0],[pn+.5,-.012],[90.8,-.012],[93.1,f0-.014],[128,f0-.014],[130,0]];for(let u=1;u<d.length;u++){const[v,g]=d[u-1],[b,x]=d[u];c.quad(r(v,-6,0),r(v,-5,g),r(b,-5,x),r(b,-6,0)),c.quad(r(v,-5,g),r(v,2,g),r(b,2,x),r(b,-5,x)),c.quad(r(v,2,g),r(v,3,0),r(b,3,0),r(b,2,x))}n(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const h=M2();n(h,pn,Gn,-.95,.95,-.4,0),n(h,Gn,Rn,Dn,.95,-.4,0,f0);for(const[u,v]of[Gn,$s[1],$s[0]].entries()){const g=[$s[1],$s[0],Rn][u],b=ln((v+g)/2,-.4);n(e.stucco,v,g,-.95,Dn,-.4,b-.032);const x=u===2?g:g-.085;n(h,v,x,-.95,Dn,b-.032,b),x<g&&n(e.junctionStone,x,g,-.95,Dn,b-.032,b)}n(h,Rn,96.6,-.95,.95,-.4,f0),n(h,94.6,96.6,-2,-.95,-.4,f0),n(h,96.6,128,-.95,.95,-.4,f0),n(e.lawn,96.6,110.75,-4.8,-.95,-.4,f0);const f=Va.gardenWall;n(e.stucco,...an(f.s),-4.76,-4.54,-.4,f0+f.heightStart,f0+f.heightEnd),n(e.stucco,...an(f.s),-4.23,-4.07,-.4,f0+.15,f0+.38),n(e.stucco,pn,78.2,1.25,1.45,-.4,1.85),n(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ln(93,.6));for(const u of[83.5,90]){n(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)n(e.timber,u-.45+v*.114,u-.344+v*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const v=f.door.s-.575+u*.048,g=b=>Math.sqrt(Math.max(0,b*b-(v+.024-f.door.s)**2));n(e.painted,v,v+.048,-4.55,-4.46,f0,f0+1.58+g(.58)),Math.abs(v+.024-f.door.s)<.46&&n(e.timberDark,v,v+.047,-4.47,-4.44,f0,f0+1.49+g(.46))}const i=y2(e,t);for(const u of zr.planters){const[v,g]=u.s;if(v<71||g>Ca)continue;const[b,x]=[...u.o].sort((k,A)=>k-A),M=k=>Math.max(ln(k,b),ln(k,x),ln(k,.5))+u.height,z=[v,Gn,...$s.slice().reverse(),g].filter(k=>k>=v&&k<=g);for(let k=1;k<z.length;k++){const A=z[k-1],P=z[k];n(e.painted,A,P,b,x,-.4,M(A),M(P));const S=Math.min(.055,(x-b)*.2);n(e.soil,A+.025,P-.025,b+S,x-S,-.38,M(A)+.006,M(P)+.006);const D=u.height>.3||u.id==="cervantes-alberto-corner-bed";D&&u.coping!=="brick"&&n(e.foliageCore,A+.008,P-.008,b+.074,x-.074,Math.min(M(A),M(P)),M(A)+.89,M(P)+.89);const B=Math.ceil((P-A)/.5);for(let $=0;$<B;$++){const se=($+.5)/B,Y=A+(P-A)*se,j=Ft(Y,(b+x)/2,M(A)*(1-se)+M(P)*se);i.shrub(j,Y,u.coping==="brick"?.36:D?1.16:.44,Math.min(.315,(x-b)*.4),D?0:1.25)}}u.coping==="brick"&&n(e.terracotta,v,g,b-.015,b+.135,M(v),M(v)+.038)}const l=Va.seatPillar;n(e.stucco,...an(l.s),-1.8,-.95,-.4,f0+l.seatHeight),n(e.stucco,...an(l.s),-1.8,-1.37,f0+l.seatHeight,f0+l.pillarHeight),n(e.stucco,118.56,119.29,-1.8,-1.37,f0+l.pillarHeight,f0+l.crestHeight),n(e.painted,119.4,119.426,-1.753,-1.412,f0+.54,f0+1.28),n(e.coping,119.426,119.431,-1.723,-1.442,f0+.57,f0+1.25),n(e.ceramicBlue,118.82,119.03,-1.37,-1.346,f0+1.15,f0+1.36);const m=Va.brickSteps;for(let u=0;u<m.risers;u++){const v=-.95-u*.28,g=f0+m.totalRise*(u+1)/m.risers;n(e.painted,...an(m.s),v-.28,v,-.4,g-.036);for(let b=0;b<6;b++){const x=m.s[0]+b*.126;n(e.terracotta,x,x+.124,v-.28,v+.015,g-.036,g)}}n(e.terracotta,...an(m.s),-2.18,-1.79,-.4,f0+m.totalRise);for(const[u,v]of a){const g=new Qt(v.build(),u);g.receiveShadow=!0,g.castShadow=u!==o,g.name="E1-"+u.name,s.add(g)}return s}function an(e){return[e[0],e[1]]}function k2({x0:e,x1:o,z0:s,z1:a}){const t=new ns([[e,-a],[e,-s],[o,-s],[o,-a]].map(([r,n])=>new O0(r,n)));return t.holes.push(new Ar([[71.7,-6],[130,-6],[130,3],[71.7,3]].map(([r,n])=>{const[c,d]=zo(r,n);return new O0(c,-d)}))),new $i(t).rotateX(-Math.PI/2)}function S2(e){const o=new Co;o.name="D2";const s=s0({key:"dali-asphalt",surface:`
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
}`}),a=new Map;function t(x){return a.has(x)||a.set(x,new $t),a.get(x)}function r(x,M,z=Es(x)){const[k,A]=Xs(x,M);return[k,z,A]}const n=[[-70,2],[-2,2],[...As(...zo(2,-1.03))],[...As(...zo(2,1.03))],[2,6.49],[44,6.49],[...As(...is(0,-1))],[...As(...is(0,1))],[...As(...is(0,3.6))],[51,2],[105,2]];for(let x=1;x<n.length;x++){const[M,z]=n[x-1],[k,A]=n[x];t(s).quadUV(r(M,-2.4),r(k,-2.4),r(k,A),r(M,z),[M,-2.4],[k,-2.4],[k,A],[M,z]),t(e.stucco).quad(r(M,z),r(k,A),r(k,A,0),r(M,z,0))}function c(x,M,z,k,A,P,S){const[D,B]=Xs((M+z)/2,(k+A)/2);t(x).obox(D,B,za.ax,za.az,z-M,A-k,P,S)}for(let x=-70;x<105;x++){const M=Es(x);c(e.painted,x,x+1,-2.46,-2.19,0,M+.12),c(e.stucco,x,x+1,-2.65,-2.4,M+.1,M+.42),c(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),M+.4,M+1.96+.05*Math.sin(x))}const d=ke(2269),h=new q1(new Yo(1,1),e.foliageCore,352),f=new Ui;for(let x=0;x<16;x++){const M=-64+x*11+d()*3,z=6+d()*5;c(e.bark,M-.17,M+.17,-5.78,-5.44,0,z);for(let k=0;k<22;k++){const A=k*2.4,[P,S]=Xs(M+Math.min(2.4,k*.23)*Math.sin(A),-5.6+Math.min(2.4,k*.23)*Math.cos(A));f.position.set(P,z-1.6+d()*3.6,S),f.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),f.rotation.set(.22*d(),A,.33*d()),f.updateMatrix(),h.setMatrixAt(x*22+k,f.matrix)}}h.name="D2-west-screen",h.castShadow=h.receiveShadow=!0,o.add(h);for(const[x,M]of[[-160,-24],[50,180]])t(e.lawn).quad(r(x,-35,-.12),r(M,-35,-.12),r(M,48,-.12),r(x,48,-.12));for(const[x,M]of[[-70,-2],[51,105]])t(e.lawn).quad(r(x,2),r(M,2),r(M,6.5),r(x,6.5));for(const x of[-69,103])c(e.lawn,x-1,x+1,2,14,0,.78),c(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const M=Es(x);if(c(e.painted,x,x+1,6.46,6.58,0,M+.1),x>=3&&x<40){const z=k=>Es(k)-.23*Kn((35.5-k)/16,0,1);Bo(t(e.lawn),[r(x,6.58,M+.04),r(x+1,6.58,Es(x+1)+.04),r(x+1,9.1,z(x+1)),r(x,9.1,z(x))],0,0)}}for(const[x,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=As(x,M),k=6.78,A=Es(z);c(e.stucco,z-.14,z+.14,k-.14,k+.14,A-.04,A+.052);const P=(S,D,B,$)=>c(S,z-D,z+D,k-D,k+D,A+B,A+$);P(e.ironBlack,.1,0,.29),P(e.ironBlack,.049,.27,2.65),P(e.ironBlack,.17,2.65,2.72),P(e.lanternPane,.135,2.72,3.09);for(const S of[-.14,.14])for(const D of[-.14,.14])c(e.ironBlack,z+S-.013,z+S+.013,k+D-.013,k+D+.013,A+2.72,A+3.09);P(e.ironBlack,.2,3.09,3.15),P(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const M=(D,B,$)=>{const[se,Y]=zo(D,B*x);return[se,$,Y]},z=x<0?-2:2,k=M(2,1.08,.87),A=M(6.4,1.1,.94),P=r(z,6.49,.89),S=r(z,2,.87);if(x>0){const D=M(6.4,2.22,.938);Bo(t(e.lawn),[k,P,D,A],0,0)}else Bo(t(e.lawn),[S,k,A,P],0,0)}const[i,l]=ys,m=t(ei());function u(x,M,z=Lr(x,M)){const[k,A]=is(x,M);return[k,z,A]}const v=t(e.painted),g=t(oi()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<b.length;x++){const M=b[x-1],z=b[x],k=ka(M),A=ka(z);if(m.quadUV(u(k,M),u(A,z),u(l,z),u(l,M),[k,M],[A,z],[l,z],[l,M]),z<=3.6){const P=(S,D)=>u(S,D,.88-.001*S);g.quad(P(zn,M),P(zn,z),P(A,z),x===1?P(A,z):P(k,M))}for(const[P,S]of[[k-.1,A-.1],[l,l]]){const D=(B,$)=>u(B,$,.93);v.quad(D(P,M),D(S,z),D(S+.1,z),D(P+.1,M)),v.quad(u(P,M,0),u(S,z,0),D(S,z),D(P,M)),v.quad(D(P+.1,M),D(S+.1,z),u(S+.1,z,0),u(P+.1,M,0)),x===1&&v.quad(u(P,M,0),D(P,M),D(P+.1,M),u(P+.1,M,0)),x===b.length-1&&v.quad(D(S,z),u(S,z,0),u(S+.1,z,0),D(S+.1,z))}}Bo(t(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),Bo(t(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(i-.1,5.3,.83),u(i-.1,3.6,.83)],0,0),t(e.stucco).quad(u(i,5.3),u(i,5.3,0),u(l,5.3,0),u(l,5.3)),g.quad(u(0,3.6,.88),u(0,3.6,0),u(i-.1,3.6,0),u(i-.1,3.6,.88)),g.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[x,M]of a){const z=new Qt(M.build(),x);z.name="D2-"+x.name,z.receiveShadow=!0,z.castShadow=x!==s&&M!==m,o.add(z)}return o}function P2(e,o,s,a){const t=e.outline,r=t.length;function n(x,M){return t.map(([z,k],A)=>{const P=t[(A+r-1)%r],S=t[(A+1)%r],[D,B]=bs(z-x*Math.sign(S[1]-P[1]),k+x*Math.sign(S[0]-P[0]));return[D,M,B]})}const c=e.height,d=e.wall,h=c-.052,f=n(.012,0),i=n(.012,c-.04),l=n(0,c-.04),m=n(0,c),u=n(d,c),v=n(d,h);function g(x,M,z){for(let k=0;k<r;k++){const A=(k+1)%r;x.quad(M[k],z[k],z[A],M[A])}}g(o,f,i),g(s,i,l),g(s,l,m),g(s,m,u),g(o,u,v);function b(x,M,z){const k=M.map(A=>x.vertex(A,[0,z,0],A[0],A[2]));for(const[A,P,S]of Da.triangulateShape(M.map(([D,,B])=>new O0(D,B)),[]))x.tri(k[A],k[z>0?S:P],k[z>0?P:S])}return b(a,v,1),b(o,f,-1),h}function A2(e,o,s,a){const{width:t,bottom:r,height:n,projection:c,bars:d,mid:h,frame:f}=e;function i(v,g,b,x,M,z,k){const A=(P,S)=>{const[D,B]=oe(f,h+P,-S);return[D,k,B]};Bo(v,[A(g,M),A(g,x),A(b,x),A(b,M)],k-z)}const l=t/2,m=c,u=r+n;i(a,-l-.07,l+.07,0,m+.035,r-.055,r),i(o,-l,l,0,.038,r,u);for(const v of[-l,0,l])i(o,v-.025,v+.025,.038,.073,r,u);for(let v=r+.045;v<u-.05;v+=.088)for(const g of[-1,1]){const b=g*l/2;i(o,b-l/2+.028,b+l/2-.028,.038,.06,v,v+.078)}for(let v=0;v<d;v++){const g=-l+v*t/(d-1);i(s,g-.012,g+.012,m-.012,m+.012,r,u)}for(const v of[-1,1]){const g=v*l;i(s,g-.012,g+.012,m/2-.012,m/2+.012,r,u);for(const b of[r+.04,r+.48,u-.1])i(s,g-.016,g+.016,.065,m-.012,b,b+.03)}for(const v of[r+.04,r+.48,u-.1])i(s,-l-.025,l+.025,m+.012,m+.04,v,v+.03)}function E2(e,o){const s=new Co;s.name="MP2";const a=new Map;function t(f){return a.has(f)||a.set(f,new $t),a.get(f)}const r=new $t,n=t("bark");function c(f,i,l,m,u,v,g){const b=new V(Math.cos(i),0,Math.sin(i)),x=new V(-b.z,0,b.x);r.seed=g;const M=(z,k)=>fo(f.clone().addScaledVector(b,l*z).addScaledVector(x,m*k).add(new V(0,u*z-v*z*z-.26*m*Math.abs(k),0)));for(const z of[-1,1])r.quad(M(0,0),M(.48,0),M(.48,z),M(0,z*.03)),r.quad(M(.48,0),M(1,0),M(1,z*.035),M(.48,z))}for(const f of pc){const i=P2(f,t("stucco"),t("coping"),t("soilMound")),l=f.planting;for(let m=0,u=l.along[0];u<=l.along[1]+1e-6;u+=l.spacing,m++){const v=ke(gs(f.id+"-"+m)),[g,b]=bs(u,l.across),x=new V(g,i-.009,b);if(l.kind==="mixed"&&m%2)for(let M=0;M<30;M++)c(x,M*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const M=W1(v,o,(k,A,P,S,D)=>D0(n,k,A,P,S,D),c),z=l.scale*(f.id==="south-lane-right-far-bed"&&m===0?.42:.68);M.shrub(x,v()*6.28,l.scale*l.heightScale*(.93+.16*v()),z)}}}for(const f of jr)A2(f,t("timberDark"),t("ironBlack"),t("terracotta"));const d=s0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=qo;function h(f,i,l){const m=new Qt(i.build(),l);m.name="MP2-"+f,m.castShadow=m.receiveShadow=!0,s.add(m)}h("leaves",r,d);for(const[f,i]of a)h(f,i,e[f]);return s.userData.dispose=()=>{s.removeFromParent();for(const f of s.children)f instanceof Qt&&f.geometry.dispose();d.dispose()},s}const y1=.026,li=46,_s=li*y1/2;function T2(e,o){const s=document.createElement("canvas");s.width=1536,s.height=192;const a=s.getContext("2d");a.fillStyle="#151814",a.fillRect(0,0,1536,192),a.fillStyle="#fff4db",a.textAlign="center",a.font="156px serif";const t=new _a(s);t.colorSpace=G1;const r=Yn(t,new ct(.95,.94,.89),"W1-letters"),n=[],c=[],d=[];let h=13.21,f=0;for(const m of"CALLE DE MIGUEL"){if(m===" "){h-=.09;continue}a.fillText(m,(f+.5)*116,149,88),o("ironBlack",h-.04,h+.04,.97,.991,1.976,2.15);for(const[v,g]of[[0,1],[1,1],[0,0],[1,0]])n.push(...fo(Ft(h+(.5-v)*.079,.968,2.063+(g-.5)*.167))),c.push((f+v)*116/1536,g);const u=f*4;d.push(u,u+2,u+1,u+2,u+3,u+1),h-=.085,f++}const i=new Mo;i.setAttribute("position",new G0(n,3)),i.setAttribute("uv",new G0(c,2)),i.setAttribute("aSeed",new G0(new Array(n.length/3).fill(0),1)),i.setIndex(d),i.computeVertexNormals(),r.side=qo;const l=new Qt(i,r);l.name="W1-sign",l.receiveShadow=!0,e.add(l)}function I2(e,o,s,a){const t=s("ironBlack"),r=s("ironGreen");function n(h,f,i,l){const m=l/2;o("lanternPane",h-m*.82,h+m*.82,f-m*.82,f+m*.82,i,i+l*1.32);for(const v of[-1,1])for(const g of[-1,1]){const b=Ft(h+v*m*.78,f+g*m*.78,i),x=Ft(h+v*m,f+g*m,i+l*1.35);D0(t,b,x,.01),D0(t,x,Ft(h,f,i+l*1.87),.018)}o("ironBlack",h-m*.86,h+m*.86,f-m*.86,f+m*.86,i-.014,i+.014),o("ironBlack",h-m*1.15,h+m*1.15,f-m*1.15,f+m*1.15,i+l*1.31,i+l*1.36);const u=(v,g,b)=>fo(Ft(h+(v===0||v===3?-g:g),f+(v<2?-g:g),i+l*b));for(let v=0;v<4;v++){const g=(v+1)%4;t.quad(u(g,m*1.15,1.36),u(v,m*1.15,1.36),u(v,.018,1.86),u(g,.018,1.86))}D0(t,Ft(h,f,i+l*1.72),Ft(h,f,i+l*2.07),.035,.012)}function c(h,f,i,l,m){const u=h-i/2,v=h+i/2;o("painted",u-.055,v+.055,f-.19,f+.08,l-.19,l),o("terracotta",u-.05,v+.05,f-.205,f+.12,l,l+.032),o("painted",u-.07,v+.07,f-.18,f+.08,m,m+.085),o("painted",u-.105,v+.105,f-.21,f+.04,m+.085,m+.14);const g=Math.round(i/.109);for(let b=0;b<=g;b++){const x=u+b*i/g;o("ironGreen",x-.009,x+.009,f-.169,f-.15,l+.03,m)}for(const b of[l+.08,l+.48,l+.56,m-.55,m-.47,m-.04]){o("ironGreen",u-.012,v+.012,f-.178,f-.153,b,b+.021);for(const x of[u,v])o("ironGreen",x-.011,x+.011,f-.16,f+.06,b,b+.021)}}a.forEach(({s:h,face:f,width:i,sill:l,head:m},u)=>{if(u)for(const g of[-1,1]){const b=h+g*i*.25;o("timberBench",b-i*.245,b+i*.245,f+.077,f+.122,l,m);for(const x of[-1,1]){const M=b+x*(i*.25-.032);o("timberDark",M-.029,M+.029,f+.047,f+.079,l,m)}for(let x=l+.09;x<m-.05;x+=.055)o("timberDark",b-i*.25+.061,b+i*.25-.061,f+.064,f+.08,x,x+.043)}if(!u){o("timberBench",h-.405,h+.405,f+.092,f+.122,l,m),o("timber",h-.322,h+.322,f+.07,f+.092,l+.092,m-.1),o("timberBench",h-.295,h+.295,f+.062,f+.07,l+.123,m-.128);for(const b of[-1,1]){const x=h+b*.37;o("timberDark",x-.036,x+.036,f+.035,f+.1,l,m)}for(let b=0;b<48;b++){const x=h-.48+b*.02;o("painted",x,x+.02,f-.064,f+.014,l-.15-.045*Math.sin(Math.PI*(b%12)/12),l)}o("terracotta",h-.5,h+.5,f-.052,f+.119,l-.044,l+.011);for(const b of[-1,1]){const x=h+b*(i/2+.055);o("painted",x-.055,x+.055,f-.047,f+.02,l-.14,m+.043)}const g=[[h-_s,m]];for(let b=0;b<li;b++){const x=b*y1-_s,M=h+((b+1)*y1-_s),z=2.59+.122*Math.cos(5.1*x);g.push([h+x,z],[M,z]),o("painted",h+x,M,.804,1.32,z-.006,z+.065),o("coping",h+x,M,.846,.99,z-.043,z-.005)}g.push([h+_s,m]),x1(s("stucco"),Hs,.985,1.26,g);return}o("stucco",h-i/2,h+i/2,f,f+.047,l,l+.49),o("stucco",h-i/2,h+i/2,f,f+.047,m-.23,m),o("terracotta",h-i/2,h+i/2,f-.02,f+.06,l+.49,l+.515),o("stucco",h-i/2-.035,h+i/2+.035,f-.148,f+.005,0,l-.19),o("painted",h-i/2-.05,h+i/2+.05,f-.175,f-.14,0,.756),c(h,f,i,l,m),o("timberDark",h-.48,h+.48,f-.011,f+.025,4.18,5.54),c(h,f,.96,4.18,5.54);const v=h+.99;o("ironBlack",v-.05,v+.05,f-.045,f+.02,2.42,2.86),D0(t,Ft(v,f,2.56),Ft(v,f-.45,2.56),.017);for(let g=0;g<22;g++){const b=x=>Ft(v,f-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));D0(t,b(g*.237),b((g+1)*.237),.008)}for(const g of[.093,.303]){const b=x=>Ft(v,f-g+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)D0(t,b(.3*x),b(.3*(x+1)),.006)}n(v,f-.44,2.565,.225)}),T2(e,o);for(const[h,f,i]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",h,f,i-.032,i,3.52,3.6),o("stucco",h,f,i-.12,1.93,6.23,6.36),o("coping",h,f,i-.19,i-.12,6.29,6.36);const l=Math.ceil((f-h)/.166);for(let m=0;m<l;m++){const u=h+(m+.5)*(f-h)/l;D0(s("roof"),Ft(u,i-.2,6.39),Ft(u,1.95,6.54),.083,.071,10)}}D0(s("painted"),Ft(19.63,1.046,.59),Ft(19.63,1.046,6.28),.044);for(const h of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,h,h+.029),D0(r,Ft(19.63,1.046,h),Ft(19.63,1.046,h+.029),.05,.05,10);for(let h=0;h<30;h++){const f=-1.93+h*.031,i=2.02+.14*Math.sin(h*Math.PI/30);o("stucco",8.84,9.16,f,f+.031,1.97,i),o("painted",8.8,9.2,f,f+.031,i-.01,i+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),D0(r,Ft(9.58,-1.88,1.05),Ft(9.58,-1.88,3.58),.057,.034,10),D0(r,Ft(9.58,-1.88,1.05),Ft(9.58,-1.88,1.37),.14,.07,10),n(9.58,-1.88,3.57,.29);for(let h=0;h<=30;h++){const f=-.905+h*.0314;o("steel",10.046,10.152,f,f+.006,.577,.581)}for(let h=0;h<3;h++)for(let f=0;f<2;f++)o("ironBlack",10.11+h*.06,10.14+h*.06,-1.26+.11*f,-1.17+.11*f,.578,.581);function d(h,f,i,l,m,u){const v=(x,M)=>fo(Ft(x,M,dn(x)+u)),g=[v(f,l),v(f,m),v(i,m),v(i,l)];s(h).quad(g[0],g[1],g[2],g[3]);const b=u<=.005?u+.001:u-.0049;for(let x=0;x<4;x++){const M=g[x],z=g[(x+1)%4];s(h).quad([M[0],M[1]-b,M[2]],[z[0],z[1]-b,z[2]],z,M)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let h=0;h<19;h++)d("terracotta",8.535+.018*h,8.539+.018*h,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[h,f,i,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const m=f-l/2,u=f+l/2,v=h-i/2,g=h+i/2;if(d("ironBlack",v,g,m,u,.003),d(h<15?"coping":"ironGreen",v+.012,g-.012,m+.012,u-.012,.005),h>15){for(let b=m+.025;b<u-.018;b+=.016)d("ironBlack",v+.018,g-.018,b,b+.005,.0065);if(h<29)for(let b=v+.025;b<g-.018;b+=.022)d("ironBlack",b,b+.004,m+.018,u-.018,.0075);for(const b of[-.019,.019])d("ironBlack",h-.01,h+.01,f+b-.015,f+b+.015,.009)}else d("ironBlack",h-.013,h+.013,f-.011,f+.011,.007)}}const dr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function q2(e,o){const s=new Co;s.name="W1";const a=new Map;function t(u){return a.has(u)||a.set(u,new $t),a.get(u)}const r=(u,v,g)=>{const[b,x]=u===Wa?D1(v):zo(u,v);return[b,g,x]},n=(u,v,g,b,x,M,z)=>{if(u==="coping"){Bo(t(u),[r(v,b,z),r(v,x,z),r(g,x,z),r(g,b,z)],z-M);return}const[k,A]=zo((v+g)/2,(b+x)/2);M>0&&t(u).quad(r(v,b,M),r(g,b,M),r(g,x,M),r(v,x,M)),t(u).obox(k,A,Hs.ax,Hs.az,g-v,x-b,M,z)};function c(u,v,g,b=!0){const x=new Qt(v.build(),g);x.name=u,x.receiveShadow=!0,x.castShadow=b,s.add(x)}const d=new $t;for(let u=1;u<vn.length;u++){const[v,g]=vn[u-1],[b,x]=vn[u],M=u===4?1.12:1.03;d.quad(r(v,-M,g),r(v,M,g),r(b,M,x),r(b,-M,x));for(const z of[-1,1]){if(z<0&&v===10.1)continue;const k=M*z,A=[r(v,k,0),r(b,k,0),r(b,k,x),r(v,k,g)];z<0&&A.reverse(),t("stucco").quad(A[0],A[1],A[2],A[3])}}const h=t("stucco");d.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),h.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function f(u,v,g,b){h.quad(r(u,v,0),r(u,g,0),r(u,g,b),r(u,v,b))}f(2,-1.03,1.03,.85),f(11.5,-1.12,-1.5,.57),f(11.5,1.03,1.12,.57),c("W1-paving",d,o,!1),n("stucco",6.4,10.09,1,1.1,0,.98),n("lawn",6.4,9.99,1.1,2.22,0,.938),n("painted",9.99,10.09,1.1,2.22,0,.98),n("stucco",6.4,9.12,-2.38,-1.01,0,1.05),n("stucco",9.12,10.1,-1.11,-1.01,0,1.055),n("stucco",10,10.1,-2.38,-1.11,0,1.055),n("lawn",9.12,10,-2.38,-1.11,0,1.018),n("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),n("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),n("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),n("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),n("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const v=u<0?-1.08:.99,g=v+.09,b=t("painted"),x=dn(2)+.023,M=dn(6.4)+.023;b.quad(r(2,v,x),r(2,g,x),r(6.4,g,M),r(6.4,v,M));for(const[z,k,A]of[[2,6.4,g],[6.4,2,v]])b.quad(r(z,A,0),r(k,A,0),r(k,A,dn(k)+.023),r(z,A,dn(z)+.023));b.quad(r(2,v,0),r(2,g,0),r(2,g,x),r(2,v,x)),b.quad(r(6.4,g,0),r(6.4,v,0),r(6.4,v,M),r(6.4,g,M))}n("ironBlack",10.045,10.155,-.91,.045,.565,.578),n("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),n("stucco",11.5,13.5,-2.11,-1.89,0,2.3),n("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const i=(u,v,g,b)=>({left:zo(u,v),right:zo(u,g),base:0,top:b});rr(t("painted"),[i(11.5,-.99,-.91,.707),i(24.95,-.99,-.91,.707),i(25.78,-.878,-.758,.8)]),rr(t("soil"),[i(11.5,-1.9,-.94,.69),i(24.95,-1.9,-.94,.69),i(25.78,-1.9,-.82,.69),i(29.65,-1.9,-.82,.69)]),n("painted",11.49,11.6,-1.89,-.99,0,.707),n("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),n("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),n("coping",11.49,11.75,.96,3.31,2.49,2.535),n("coping",11.75,13.652,.96,1.29,2.49,2.535),n("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(u,v,g,b){const{s:x,face:M,width:z,sill:k,head:A}=dr[u],P=x-z/2,S=x+z/2,D=u===0?1.26:1.91;u===0?x1(t("stucco"),Hs,M,D,[[v,0],[g,0],[g,b],[x+_s,b],[x+_s,A],[S,A],[S,k],[P,k],[P,A],[x-_s,A],[x-_s,b],[v,b]]):x1(t("stucco"),Hs,M,D,[[v,0],[g,0],[g,b],[v,b]],[[[P,k],[S,k],[S,A],[P,A]]]),n("timberDark",P,S,M+.12,M+.18,k,A),u&&n("painted",v,g,M-.05,M,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),n("stucco",11.52,11.72,1.26,3.28,0,2.49);const m=new Qt(new Ao(.48,1.05,Gs.soil,20),e.soilMound);m.name="W1-Musa-bed",m.position.set(Gs.x,Gs.soil/2,Gs.z),m.receiveShadow=!0,s.add(m),I2(s,n,t,dr),s.userData.dispose=()=>{s.removeFromParent(),s.traverse(u=>{var v;u instanceof Qt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((v=u.material.map)==null||v.dispose(),u.material.dispose()))})};for(const[u,v]of a)c("W1-"+u,v,e[u]);return s}const Ns=.051;function G2(e){const o=new Co;o.name="Eva-steps",o.position.set(Wo.ox,0,Wo.oz),o.rotation.y=Math.atan2(-Wo.az,Wo.ax);const s=new $t,a=new $t,[t,r]=p0.across;p0.risers.forEach((d,h)=>{const f=p0.risers[h+1]??p0.end,i=.5*(h+1)/p0.risers.length,l=i-Ns;s.box(d,0,t,f,l,r),a.box(d,l,t,d+Ns,i,r),a.quad([d+Ns,l,t],[d+Ns,i,t],[f,i,t],[f,l,t]),a.quad([f,l,r],[f,i,r],[d+Ns,i,r],[d+Ns,l,r]),a.quad([f,l,t],[f,i,t],[f,i,r],[f,l,r])});function n(d,h,f){const i=(v,g)=>s.vertex([v,g,d],[0,0,f],v,g),l=i(0,0),m=i(h,0),u=i(h,.5*h/p0.end);s.tri(l,f>0?m:u,f>0?u:m)}n(-.64,p0.end,-1),n(t,p0.risers[0],1);for(const[d,h]of[[-1.05,-.64],[r,1.05]])s.quad([p0.end,0,d],[p0.end,0,h],[p0.end,.5,h],[p0.end,.5,d]);const c=s0({key:"eva-stone",surface:`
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
}`});for(const d of[new Qt(s.build(),e.painted),new Qt(a.build(),c)])d.name=d.material===c?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Ta=c1.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),D2="elena-south-lawn-west-wall",Vs=(e,o)=>M0(e,[o[0]-e[0],o[1]-e[1]]),ya=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Ss(e){return(o,s,a,t,r,n,c)=>{const[d,h]=oe(e,(s+a)/2,(t+r)/2);o.obox(d,h,e.ax,e.az,Math.abs(a-s),Math.abs(r-t),n,c)}}function o1(e,o,s,a){for(let t=1;t<o.length;t++){const r=o[t-1],n=o[t];Ss(Vs(r,n))(e,-.012,ya(r,n)+.012,-s/2,s/2,0,a)}}function s1(e,o,s,a,t=!1,r=!1,n){const c=s/2,d=Math.min(.02,c*.68),h=o.map(([m,u])=>new O0(m,u)),f=[],i=(m,u,v=0)=>{const g=[];n!==void 0&&(v=Math.max(v,n-a));const b=(x,M,z,k)=>g.push(e.vertex([m.x-u.y*x,M>0?M+v:0,m.y+u.x*x],[-u.y*z,k,u.x*z],x,M));b(-c,0,-1,0);for(const x of[-1,1])for(let M=0;M<=5;M++){const z=(x<0?M:5-M)*Math.PI/10;b(x*(c-d+d*Math.cos(z)),a-d+d*Math.sin(z),x*Math.cos(z),Math.sin(z))}b(c,0,1,0),f.push(g)},l=h.length;h.forEach((m,u)=>{const v=m.clone().sub(h[(u+l-1)%l]).normalize(),g=h[(u+1)%l].clone().sub(m).normalize();if(!t&&(u===0||u===l-1)){if(i(m,u===0?g:v,r&&u===0?c0:0),r&&u===0){const k=yt(kt,m.x,m.y)[0],A=g.x*kt.ax+g.y*kt.az;i(m.clone().addScaledVector(g,(mo-k)/A),g,c0)}return}const b=Math.atan2(v.cross(g),v.dot(g));if(Math.abs(b)<.001){i(m,g);return}const x=c+.006,M=m.clone().addScaledVector(v,-x*Math.tan(Math.abs(b)/2)),z=M.clone().addScaledVector(new O0(-v.y,v.x),Math.sign(b)*x);for(let k=0;k<=10;k++){const A=b*k/10,P=M.clone().rotateAround(z,A),S=r&&u===1?c0*yt(kt,P.x,P.y)[0]/mo:0;i(P,new O0(Math.cos(v.angle()+A),Math.sin(v.angle()+A)),S)}}),t&&f.push(f[0]);for(let m=1;m<f.length;m++){const u=f[m-1],v=f[m];for(let g=1;g<u.length;g++)e.tri(u[g-1],u[g],v[g]),e.tri(u[g-1],v[g],v[g-1])}if(!t)for(const m of[f[0].slice().reverse(),f[f.length-1]]){const u=m.map(b=>e.pos.slice(b*3,b*3+3)),v=new V().subVectors(new V(...u[1]),new V(...u[0])).cross(new V().subVectors(new V(...u[u.length-1]),new V(...u[0]))).normalize(),g=u.map(b=>e.vertex(b,[v.x,v.y,v.z],0,b[1]));for(let b=2;b<g.length;b++)e.tri(g[0],g[b-1],g[b])}}function hi(e){const o=q0.steps[0],s=.14,[a,t]=yt(e,...oe(kt,0,.85)),r=o.width/2+s/2,n=o.front+s/2;return{width:s,end:a,far:t,near:n,bend:r,shoulder:a-s,start:r+.15}}function _2(e){const{s:o,o:s}=xs.lamp,a=(r,n)=>oe(eo,o+r,s+n),t=(r,n,c=16,d=[0,0])=>{const h=n.map(([i,l])=>Array.from({length:c},(m,u)=>{const v=.081+(i-2.802)*.045/.333,g=(u+.5)*2*Math.PI/c,b=c===4?Math.SQRT2:1,[x,M]=a(l*b*Math.cos(g)+d[0]*v,l*b*Math.sin(g)+d[1]*v);return[x,i,M]})),f=(i,l)=>r.horizontal(h[i].map(([m,,u])=>[m,u]),n[i][0],l);f(0,!1);for(let i=1;i<h.length;i++)for(let l=0;l<c;l++){const m=(l+1)%c;r.quad(h[i-1][l],h[i][l],h[i][m],h[i-1][m])}f(h.length-1,!0)};t(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),t(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),t(e.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const n of[-1,1])t(e.ironB,[[2.797,.008],[3.14,.009]],4,[r,n]);t(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),t(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function j2(e,o,s,a,t){const r=new $t;for(const St of Ta)r.horizontal(St,.098);const n=new Qt(r.build(),o.lawn);n.name="elena-junction-lawns",n.receiveShadow=!0,s.add(n);const c=new $t;for(const St of c1.borders){const r0=St.id==="cervantes-elena-lawn-1-curb",b0=r0?[Ta[0][3],...St.points]:St.points;s1(c,b0,.106,.145,!1,r0)}const d=c1.regions.find(St=>St.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const St of Ws.planters)s1(c,St.ring,St.wall,St.height,!0);const h=M0(q0.origin,q0.along),{width:f,far:i,near:l,bend:m,shoulder:u,start:v}=hi(h),g=.235,b=(q0.bed.height-g)*mo/c0,x=[oe(kt,5.02,.85),oe(kt,b,.85),oe(h,u,i),oe(h,v,l),oe(h,m,l),oe(h,m,q0.steps[0].back)];s1(c,x,f,g,!1,!0,q0.bed.height);const M=new Qt(c.build(),o.lawnLime);M.name="elena-lawn-lime",M.receiveShadow=M.castShadow=!0,s.add(M);const z=(St,r0,b0,Z0,i0)=>{const Y0=Ss(St),T0=r0-b0/2,L0=r0+b0/2,io=Math.sign(i0);for(let Zt=0;Zt<10;Zt++){const Z=T0+b0*Zt/10;Y0(e.timberDark,Z,Z+b0/10-.004,i0,i0+io*.033,.07,Z0)}for(const Zt of[T0-.09,L0])Y0(e.painted,Zt,Zt+.09,i0,i0+io*.085,0,Z0+.12);Y0(e.painted,T0-.1,L0+.1,i0,i0+io*.12,Z0,Z0+.12),Y0(e.terra,T0-.04,L0+.04,i0,i0+io*.2,0,.1),Y0(e.ironB,L0-.17,L0-.08,i0+io*.03,i0+io*.094,1,1.046)};for(const St of Bn.walls.filter(r0=>r0.id.startsWith("elena-south-")))for(let r0=1;r0<St.points.length;r0++){const b0=St.points[r0-1],Z0=St.points[r0],i0=Vs(b0,Z0),Y0=ya(b0,Z0),T0=St.thickness/2,L0=Ss(i0),io=St.id==="elena-south-mouth-patio-wall"&&r0===1,Zt=io?.765:0,Z=io?.142:0;if(io&&L0(e.painted,0,Y0,-T0,T0,0,Z),L0(e.painted,Zt,Y0,-T0,T0,Z,St.height),L0(e.painted,Zt-.025,Y0+.025,-T0-.03,T0+.03,St.height,St.height+.065),io){const de=T0+.03;e.painted.horizontal([oe(i0,Zt-.025,-de),oe(i0,Y0+.025,-de),oe(i0,Y0+.025,de),oe(i0,Zt-.025,de)],St.height,!1)}for(const de of St.doors){const[ge]=yt(i0,de.at[0],de.at[1]);ge>0&&ge<Y0&&z(i0,ge,de.width,de.height,-T0)}for(const de of xs.climbers.filter(ge=>ge.wall===St.id&&ge.segment===r0-1)){const ge=de.side==="west"?1:-1;t.push({p:oe(i0,de.from,ge*T0),q:oe(i0,de.to,ge*T0),n:[ge*i0.cx,ge*i0.cz],top:de.height+.24,base:de.height*.46})}if(St.id===D2&&r0===1){const de=xs.sign;[...de.plaques].reverse().forEach((ge,ye)=>{const[je,xe]=oe(i0,de.from+de.plaqueWidth/2+ye*(de.plaqueWidth+de.gap),-T0);a.push({x:je,z:xe,y:de.y,nx:-i0.cx,nz:-i0.cz,text:ge,w:de.plaqueWidth,h:de.plaqueHeight,darkTiles:!0})})}}for(const St of xs.facade){const r0=Ss(Vs(St.face[0],St.face[1]));for(const b0 of St.boxes)r0(e.painted,b0.along[0],b0.along[1],-b0.out[1],-b0.out[0],b0.y[0],b0.y[1])}const k=Ws.planters.find(St=>St.id==="elena-south-east-bed-mouth");e.coir.horizontal(k.ring,.108),_2(e);const{wall:A,pergola:P,steps:S}=Jo,[D,B]=A.points,$=Vs(D,B);o1(e.painted,A.points,A.thickness,A.height),o1(e.painted,A.points,A.thickness+.05,.14),z($,A.door.along,A.door.width,A.door.height,A.thickness/2);const[se,Y]=P.points,j=Vs(se,Y),ne=ya(se,Y),fe=Ss(j),ie=P.depth/2,C=P.width/2;for(const St of[0,ne])fe(e.ironG,St-C/2,St+C/2,-.05,.05,0,P.height),fe(e.ironG,St-C,St+C,-.08,.08,0,.18),fe(e.painted,St-C,St+C,-ie,ie,P.height-.1,P.height+.04);const le=new ns;le.moveTo(-.1,0),le.quadraticCurveTo(ne/2,.36,ne+.1,0),le.lineTo(ne+.1,.13),le.quadraticCurveTo(ne/2,.49,-.1,.13),le.closePath();const me=new ms(le,{depth:.094,bevelEnabled:!1,curveSegments:24});me.rotateY(-Math.atan2(j.az,j.ax));for(const St of[-ie,0,ie-.094]){const r0=new Qt(me,o.painted),[b0,Z0]=oe(j,0,St);r0.position.set(b0,P.height,Z0),r0.castShadow=r0.receiveShadow=!0,s.add(r0)}for(let St=0;St<=12;St++){const r0=St/12,b0=P.height+.105+.18*(1-(2*r0-1)**2);fe(e.timberDark,r0*ne-.022,r0*ne+.022,-ie-.06,ie+.06,b0,b0+.05)}const Pe=fn.planter,Ce=M1;o1(e.painted,[...Ce,Ce[0]],Pe.wall,Pe.height),e.coir.horizontal(Ce,Pe.height-.025);const ht=Ss(Qn);ht(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((St,r0)=>{const b0=S.risers[r0+1]??S.end,Z0=vs*(r0+1)/S.count;ht(e.painted,St,b0,-.41,.41,0,Z0),ht(e.terra,St+.065,b0,-.39,.39,Z0,Z0+.004)});const He=Ss(Wo),Ct=ps.gatewayAlong,l0=ps.opening/2,u0=.51+ps.height;for(const St of[-1,1]){He(e.painted,Ct-.15,Ct+.15,St*l0,St*(l0+ps.pierWidth),0,u0);for(let r0=0;r0<=9;r0++){const b0=Ct-.95+r0*.09;He(e.ironG,b0-.01,b0+.01,St*.816,St*.842,.54,u0-.08)}for(const r0 of[.54,.73,1.52,u0-.3,u0-.1])He(e.ironG,Ct-.97,Ct-.12,St*.807,St*.85,r0,r0+.03)}He(e.painted,Ct-.15,Ct+.15,-l0-ps.pierWidth,l0+ps.pierWidth,u0,u0+ps.headHeight),He(e.painted,Ct-.2,Ct+.2,-l0-.33,l0+.33,u0+ps.headHeight,u0+ps.headHeight+.07);const w0=fn.gateway,[A0,E0]=w0.points,W0=Vs(A0,E0),x0=Ss(W0),po=Vs(fn.lane.from,fn.lane.to),C0=-yt(po,...A0)[1]/(W0.ax*po.cx+W0.az*po.cz),[ro,Do]=w0.opening.map(St=>C0+St),H0=w0.pier;x0(e.painted,0,ro,-.125,.125,0,w0.height),x0(e.painted,Do,ya(A0,E0),-.125,.125,0,w0.height);for(const St of[ro-H0.width,Do])x0(e.painted,St,St+H0.width,-.37/2,H0.depth/2,0,H0.height);x0(e.painted,ro,Do,-.125,.125,w0.height,H0.height),x0(e.painted,ro-.46,Do+.46,-.23,.23,H0.height,H0.height+.1);for(let St=0;St<14;St++)x0(e.ironB,Do-.042,Do,.11+St*.106,.126+St*.106,.05,1.95);for(const St of[.05,.88,1.92])x0(e.ironB,Do-.046,Do,.11,1.51,St,St+.04)}const M1=[...fn.planter.ring,...Jo.cap.ring.slice(1,-1).reverse()],fi=(cs-.12-1.72)/(it-.05);function W2(e){const o=it+.3,s=it+bn+.12,a=Qs/2+.04;for(const{side:t,bays:r}of kn){const n=(c,d,h,f,i,l,m)=>{const[u,v]=oe(Ne,(d+h)/2,t*(f+i)/2);c.obox(u,v,Ne.ax,Ne.az,h-d,i-f,l,m),l>0&&c.horizontal(d0(Ne,d,h,t*f,t*i),l,!1)};for(const c of r)n(e.stucco,c-a-.005,c+a+.005,o-.005,s+.005,cs-.005,5.8),n(e.stucco,c-a-.005,c+a+.005,s-.06,s+.005,0,cs);if(n(e.stucco,.003,1.02,o-.005,it+1.005,cs-.005,5.76),t>0){const c=(i,l,m,u,v)=>{const g=z=>[oe(Ne,i-z,m-z),oe(Ne,l+z,m-z),oe(Ne,l+z,u+z),oe(Ne,i-.012-z,u+z),oe(Ne,i-.012-z,1.622),oe(Ne,i-z,1.622)];let[b,x]=v[0],M=g(x);b>0&&e.painted.horizontal(M,b,!1);for(const[z,k]of v.slice(1)){const A=g(k);for(let P=0;P<M.length;P++){const S=(P+1)%M.length,[D,B]=M[P],[$,se]=M[S],[Y,j]=A[S],[ne,fe]=A[P];e.painted.quad([$,b,se],[D,b,B],[ne,z,fe],[Y,z,j])}b=z,M=A}e.painted.horizontal(M,b)};c(-.309,.035,it-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),c(-.321,.025,it-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const d=i=>{const l=Math.max(0,i)*Math.PI/56,m=Math.max(0,i-6)/10,u=-.308+.033*m,v=.018-.033*m,g=it-.07+.033*m,b=it+.076;return[[u,g],[v,g],[v,b],[u-.019,b],[u-.019,1.648],[u,1.648]].map(([x,M])=>{const[z,k]=oe(Ne,x,M*Math.cos(l));return[z,i<0?.91:1.72+M*fi*Math.sin(l),k]})};let h=d(-1);const f=(i,l)=>{const[m,u,v,g,b,x]=i;l?(e.painted.quad(m,u,v,x),e.painted.quad(x,v,g,b)):(e.painted.quad(x,v,u,m),e.painted.quad(b,g,v,x))};f(h,!0);for(let i=0;i<=16;i++){const l=d(i);for(let m=0;m<l.length;m++){const u=(m+1)%l.length;e.painted.quad(h[u],h[m],l[m],l[u])}h=l}f(h,!1);continue}n(e.painted,-.32,.035,it-.115,o+.018,0,.74),n(e.painted,-.33,.048,it-.126,o+.028,.74,.776)}}class Fo{constructor(o,s,a=!0){Ue(this,"mats",[]);Ue(this,"cols",[]);this.geo=o,this.mat=s,this.cast=a}add(o,s){this.mats.push(o.clone()),this.cols.push(s.clone())}build(o){if(!this.mats.length)return null;const s=new q1(this.geo,this.mat,this.mats.length);for(let a=0;a<this.mats.length;a++)s.setMatrixAt(a,this.mats[a]),s.setColorAt(a,this.cols[a]);return s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=this.cast,s.receiveShadow=!0,s.name=o,s.computeBoundingSphere(),s}}function pa(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],s=[],a=[],t=[];for(const[c,d]of o)s.push(c,d,-Math.abs(c)*.35),a.push(c/e+.5,d),t.push(0,0,1);const r=[];for(let c=1;c<o.length-1;c++)r.push(0,c,c+1);const n=new Mo;return n.setAttribute("position",new G0(s,3)),n.setAttribute("normal",new G0(t,3)),n.setAttribute("uv",new G0(a,2)),n.setIndex(r),n.computeVertexNormals(),n}function n1(e=.16,o=.5){const s=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],a=[],t=[];for(const[c,d]of s)a.push(c,d,-Math.abs(c)*o-d*d*.12),t.push(c/e+.5,d);const r=[];for(let c=1;c<s.length-1;c++)r.push(0,c,c+1);const n=new Mo;return n.setAttribute("position",new G0(a,3)),n.setAttribute("uv",new G0(t,2)),n.setIndex(r),n.computeVertexNormals(),n}function a1(e=3){const o=[],s=[],a=[];for(let r=0;r<e;r++){const n=r/e*Math.PI*2,c=o.length/3,d=[[0,0,0]];for(let h=0;h<=6;h++){const f=(h/6-.5)*1.6,i=1-Math.abs(f)*.3,l=n+f*.55;d.push([Math.cos(l)*i,Math.sin(l)*i,.25+Math.abs(f)*.1])}for(const h of d)o.push(h[0],h[2],h[1]),s.push(.5+h[0]*.5,.5+h[1]*.5);for(let h=1;h<d.length-1;h++)a.push(c,c+h,c+h+1)}const t=new Mo;return t.setAttribute("position",new G0(o,3)),t.setAttribute("uv",new G0(s,2)),t.setIndex(a),t.computeVertexNormals(),t}function C2(e=22,o=.75){const s=[],a=[],t=[],n=s.length/3;s.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),a.push(.45,0,.55,0,.55,.3,.45,.3),t.push(n,n+1,n+2,n,n+2,n+3);for(let d=0;d<e;d++){const h=(d/(e-1)-.5)*Math.PI*.892,f=Math.sin(h),i=Math.cos(h),l=o*(.94+.06*Math.cos(8.4*d)-.08*Math.abs(f)),m=s.length/3,u=g=>-g*g*(.14+.04*Math.sin(4*d))*(.6+Math.abs(h)),v=4;for(let g=0;g<=v;g++){const b=g/v,x=b*l,M=[.002,.011,.025,.026,.002][g],z=f*x,k=.55+i*x,A=u(b)+Math.abs(f)*.05*b;s.push(z-i*M,k+f*M,A,z,k,A+M*.52,z+i*M,k-f*M,A-M*.15),a.push(0,b,.5,b,1,b)}for(let g=0;g<v;g++)for(let b=0;b<2;b++){const x=m+g*3+b;t.push(x,x+1,x+4,x,x+4,x+3)}}const c=new Mo;return c.setAttribute("position",new G0(s,3)),c.setAttribute("uv",new G0(a,2)),c.setIndex(t),c.computeVertexNormals(),c}function L2(e=2.6,o=34){const s=[],a=[],t=[],r=h=>new V(0,e*(.42*Math.sin(h*Math.PI*.62)-.3*h*h),-h*e),n=h=>r(Math.min(1,h+.01)).sub(r(Math.max(0,h-.01))).normalize();{const f=s.length/3;for(let i=0;i<=14;i++){const l=i/14,m=r(l),u=.035*(1-l*.8);s.push(m.x-u,m.y+.01,m.z,m.x+u,m.y+.01,m.z),a.push(.45,l,.55,l)}for(let i=0;i<14;i++){const l=f+i*2;t.push(l,l+1,l+3,l,l+3,l+2)}}const c=new V(0,1,0);for(let h=0;h<o;h++){const f=.1+h/o*.88,i=r(f),l=n(f);for(const m of[-1,1]){const u=(.7*Math.sin(Math.min(1,f*1.05+.08)*Math.PI)+.14)*(.9+.2*((h*7+(m>0?3:0))%5)/5),v=new V(m*.78,.3-f*.35,0).addScaledVector(l,.5).normalize(),g=s.length/3,b=3;for(let x=0;x<=b;x++){const M=x/b,z=i.clone().addScaledVector(v,u*M).addScaledVector(c,-.22*u*M*M),k=.042*(1-M*.75);s.push(z.x-l.x*k,z.y-l.y*k,z.z-l.z*k,z.x+l.x*k,z.y+l.y*k+.004,z.z+l.z*k),a.push(0,M,1,M)}for(let x=0;x<b;x++){const M=g+x*2;t.push(M,M+1,M+3,M,M+3,M+2)}}}const d=new Mo;return d.setAttribute("position",new G0(s,3)),d.setAttribute("uv",new G0(a,2)),d.setIndex(t),d.computeVertexNormals(),d}const Bs=new B0,$n=new ws,Ts=new Bi,Un=new V,Os=new V;function et(e,o,s,a,t,r,n,c,d){Ts.set(t,r,n,"YXZ"),$n.setFromEuler(Ts),Un.set(o,s,a),Os.set(c,c,c),Bs.compose(Un,$n,Os),e.add(Bs,d)}function Pt(e,o=0){return o===1?new ct(p(e,.04,.075),p(e,.12,.2),p(e,.03,.055)):o===2?new ct(p(e,.09,.15),p(e,.18,.27),p(e,.045,.08)):new ct(p(e,.05,.11),p(e,.15,.27),p(e,.03,.065))}function Ho(e){return new ct(p(e,.55,.78),p(e,.015,.05),p(e,.2,.36))}function R2(e,o,s,a,t=[]){var F1;const r=new Co;r.name="foliage";const n=ke(20261212),c=new Fo(pa(),e.leaves),d=new Fo(pa(.55),e.leaves),h=new Fo(pa(.7),e.leaves),f=new Fo(a1(3),e.bracts),i=new Fo(a1(5),e.bracts,!1),l=new Fo(C2(),e.fronds),m=new Fo(L2(),e.fronds),u=new Fo(n1(.16),e.fronds),v=new Fo(n1(.05,.2),e.leaves,!1),g=[],b=[],x=new Fo(a1(3),e.bracts,!1),M=new Fo(pa(.5),e.bark,!1),z=new Fo(n1(.035,.15),e.leaves,!0),k=ke(4242),A=new $t,P=[],S=[],D=[],B=[],$=[],se=[],Y=Math.max(.3,s),j=(w,y,_,G,T,R,E,I,W=P)=>{const q=Math.hypot(G-w,T-y,R-_),N=new Ao(I,E,q,7,1,!0);N.translate(0,q/2,0);const J=new V(G-w,T-y,R-_).normalize();N.applyQuaternion(new ws().setFromUnitVectors(new V(0,1,0),J)),N.translate(w,y,_),W.push(N)},ne=(w,y)=>.055*Math.sin(18*w.x+13*w.y+22*w.z+y),fe=(w,y,_,G,T)=>{const R=new Yo(G,G>.3?2:1),E=R.getAttribute("position");for(let I=0;I<E.count;I++){const W=new V().fromBufferAttribute(E,I),q=1+ne(W,w);E.setXYZ(I,W.x*q,W.y*q*T,W.z*q)}R.translate(w,y,_),g.push(R)},ie=(w,y,_,G,T,R,E=c,I=.09,W,q=n)=>{fe(w,y,_,G*.94,.85);const N=Math.round(T*Y);for(let J=0;J<N;J++){const K=q()*2-1,U=q()*Math.PI*2,O=G*(.79+.14*Math.cbrt(q())),L=Math.sqrt(1-K*K)*Math.cos(U),X=Math.sqrt(1-K*K)*Math.sin(U),F=w+L*O,H=y+K*O*.85,Q=_+X*O;if(!(H<.02))if(W&&q()<W.frac)et(W.sc,F,H,Q,q()*6,q()*6,q()*6,W.size*p(q,.7,1.3),W.col());else{const te=Math.atan2(L,X);et(E,F,H,Q,Math.acos(Math.max(-1,Math.min(1,K)))+p(q,-.5,.5),te+p(q,-.6,.6),p(q,-.6,.6),I*p(q,.75,1.25),Pt(q,R))}}};for(const w of t){const y=w.hall?ho([c.mats,c.cols,g]):void 0;ie(w.x,w.y,w.z,w.r,Math.round(w.n*1.6),1,c,.092,w.flower==="red"?{col:()=>new ct(.72,p(n,.01,.05),.03),frac:.14,sc:i,size:.032}:void 0),y==null||y()}const C=ke(2520),le=w=>{const y=w<0,_=ke(y?25202519:26902520),G=(K,U,O)=>{const[L,X]=oe(Ne,8.25+K,w+U);return new V(L,Ke+O,X)},T=(K,U,O)=>(j(K.x,K.y,K.z,U.x,U.y,U.z,O,O*.58),U),R=[],E=y?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[K,U,O]of E){const L=G(.31*K,.34*U,.425),X=T(L,G(.59*K,.59*U,.52+(O-.72)*.355),p(_,.014,.024)),F=T(X,G(K,U,O),.011);for(let H=0;H<7;H++){const Q=H*2.4+_(),te=p(_,-.11,.12),ce=X.clone().lerp(F,p(_,.1,.72)),ae=G(K+.096*Math.cos(Q),U+.135*Math.sin(Q),Math.max(.709,O+te));R.push([ce,T(ce,ae,.0045)])}}const I=new V,W=G(0,0,0);let q=R[0],N=0,J=0;for(let K=0;K<1450*Y;K++){const U=R[Math.floor(C()*R.length)],O=C(),L=C(),X=p(C,-1.22,1.22),F=K%9,H=F<4;F===0&&(q=U,N=.48+.48*O,J=Math.atan2(q[1].x-W.x,q[1].z-W.z)+X);const[Q,te]=H?q:U;I.lerpVectors(Q,te,H?N+.038*(L-.5):.15+.85*(.83*O+.17*L));const ce=H?J+F*1.72+.32*X:Math.atan2(I.x-W.x,I.z-W.z)+X,ae=Wt.smoothstep(I.y-Ke,y?.89:.84,y?1.32:1.142),re=H?p(C,1.17,1.97)-.67*ae+.092*F:p(C,.58,2.68)-.32*ae,pe=Pt(C,1).multiplyScalar(p(C,.34,.69)+ae*.15);H&&pe.multiplyScalar(.93+.27*ae),pe.r*=1.36+.49*ae,pe.b*=.91;const ue=(.575-Math.hypot(I.x-W.x,I.z-W.z))/1.094;et(c,I.x,I.y,I.z,re,ce,p(C,-1.19,1.19),Math.min(H?p(C,.117,.179):p(C,.155,.193),ue,(I.y-Ke-.503)/1.094),pe)}};le(-1),le(1);const me=(w,y,_,G,T,R,E,I)=>{const W=Ke+(G+_)/2,[q,N]=oe(Ne,w,y),J=Ke+_+.04;j(q,Ke+.28,N,q,J,N,.029,.019);for(const F of[-1,1]){const[H,Q]=oe(Ne,w+T*F*.45,y+R*F*.4);j(q,J,N,H,W,Q,.017,.007)}const K=new Yo(1,4),U=K.getAttribute("position"),O=F=>Math.sign(F)*Math.pow(Math.abs(F),.51);for(let F=0;F<U.count;F++){const H=U.getX(F),Q=U.getY(F),te=U.getZ(F),ae=1+.047*Math.sin(H*7+Q*6+te*5+w*y),[re,pe]=oe(Ne,w+O(H)*T*ae,y+E*Q+O(te)*R*ae*(.94+.1*Q));U.setXYZ(F,re,W+(O(Q)*ae+E*te*2)*(G-_)/2,pe)}K.computeVertexNormals(),g.push(K);const L=new V,X=new V;for(let F=0;F<I*Y;F++){const H=Math.floor(C()*U.count/3)*3;L.fromBufferAttribute(U,H).lerp(X.fromBufferAttribute(U,H+1),C()),L.lerp(X.fromBufferAttribute(U,H+2),C()**2);const Q=Math.atan2(L.x-q,L.z-N)+p(C,-.85,.85),te=Math.PI/2-(L.y-W)*1.8+p(C,-.7,.7),ce=Wt.smoothstep((L.y-W)/(G-_),.11,.46),ae=Pt(C,1).multiplyScalar(p(C,.55,1.22)+(L.y-W)*.45);ae.multiply(new ct(.71+1.85*ce,.77+1.21*ce,.78+.24*ce)),et(c,L.x,L.y,L.z,te,Q,C()*6.28,p(C,.055,F%9===0?.19:.12),ae)}};me(9.55,-.91,.34,1.22,.72,.31,-.02,1300),me(10.08,.92,.35,1.37,.73,.37,.02,1550),me(11.15,-.93,.35,1.36,.73,.3,.015,1300),me(11.55,.94,.35,1.48,.68,.36,-.03,1500);const Pe=ke(2202),[Ce,ht]=oe(Ne,9.66,-.94),He=Ke+1.99,[Ct,l0]=oe(Ne,9.636,-.93);j(Ct,Ke+.28,l0,Ce,He,ht,.055,.034);const u0=new Er(1,1,1,9),w0=u0.getAttribute("position");for(let w=0;w<w0.count;w++){const y=Math.floor(w/2)/9;w0.setXYZ(w,w0.getX(w)*.043*(1-y**3),.26*y-1.06*y*y,.45*(1-(1-y)**2))}u0.computeVertexNormals();const A0=new Fo(u0,e.fronds),E0=ke(2519);for(let w=0;w<86;w++){const y=w%5===0,_=y?p(E0,-1.65,-1.16):p(E0,-.41,.18),G=w*2.4,T=p(E0,-.42,.42),R=y?p(E0,.39,.69):p(E0,.7,1.14),I=-(Ne.cx*Math.sin(G)+Ne.cz*Math.cos(G))*(.45*Math.cos(_)-.8*Math.sin(_)),W=(j0.hw-.97)/Math.max(.01,I);et(A0,Ce,He,ht,_,G,T,Math.min(R,W),Pt(E0,2).multiplyScalar(p(E0,.32,1.02)))}for(let w=0;w<290;w++)Pe();for(const w of[-1,1]){const[y,_]=oe(Ne,w<0?11.15:11.55,w*.94),G=Ke+2.44;j(y,Ke+.25,_,y,G,_,.046,.025);for(let T=0;T<8;T++){const R=T===0,E=p(Pe,10,12.8),I=w*p(Pe,.23,1),W=p(Pe,3.24,3.61),[q,N]=R?oe(Ne,w<0?10.48:11.06,w<0?-.17:.09):oe(Ne,E,I),J=R?w<0?3.5:3.38:W;j(y,G,_,q,J,N,.021,.006),ie(q,J,N,p(Pe,.24,.43),240,2,c,.12,{col:()=>Ho(Pe),frac:.027,sc:f,size:.054},Pe)}}const W0=ke(2521);for(const w of[-1,1]){const[y,_]=oe(Ne,w<0?11.15:11.55,w*.94),[G,T]=oe(Ne,w<0?10.35:10.83,w*.17),R=Ke+2.75;j(y,Ke+2.44,_,G,R,T,.018,.009);for(let E=0;E<7;E++){const I=.22+.13*E,W=[y+(G-y)*I,R-.31*(1-I),_+(T-_)*I],q=w<0?10.5:11,[N,J]=oe(Ne,q+p(W0,-.32,.32),w*(.64-.79*I+p(W0,-.14,.14))),K=p(W0,2.82,3.13);j(...W,N,K,J,.008,.002);for(let U=0;U<56*Y;U++){const O=p(W0,.18,1);et(c,W[0]+O*(N-W[0]),W[1]+O*(K-W[1]),W[2]+O*(J-W[2]),p(W0,.3,2.95),U*2.4,W0()*6.28,p(W0,.068,.145),Pt(W0,2).multiplyScalar(p(W0,.7,1.65)))}}}for(const w of[-1,1]){const y=so.a0+(w<0?1.7:1.1),[_,G]=oe(Ne,y,w*(so.path+.14)),T=Ke+.49;j(_,Ke,G,_,T,G,.032,.019);for(let R=0;R<5;R++){const[E,I]=oe(Ne,y+p(Pe,-.35,.35),w*p(Pe,.5,1.02)),W=T+p(Pe,.08,w<0?.86:.49);j(_,T,G,E,W,I,.014,.005),ie(E,W,I,p(Pe,.18,.32),118,2,c,.115,void 0,Pe)}}const x0=ke(3164),{from:po,to:C0}=ao.lane,ro=M0(C0,[C0[0]-po[0],C0[1]-po[1]]),Do=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],H0=(w,y,_)=>{const[G,T]=oe(ro,-w,y);j(G,.359,T,G,_,T,.056,.039);const R=new Hi(.039,7,-Math.PI/2);return P.push(R.rotateX(-Math.PI/2).translate(G,_,T)),new V(G,_,T)},St=[];for(const[w,[y,_,G,T]]of Do.entries()){const R=H0(y,_,G+p(x0,-.04,.04)),{x:E,y:I,z:W}=R,q=w===1||w===3;q&&St.push(R);for(let N=0;N<19;N++){const J=.08+.081*N+p(x0,-.12,.12),K=T*p(x0,.74,1.03)*(q?1-.195*Math.sin(J)**2:1),U=Pt(x0,2).multiplyScalar((q?.535:.445)-N*.011);U.r*=1.28,U.b*=1.21,!(!q&&N>=13)&&et(l,E,I,W,-J,2.4*N+w,.53*Math.sin(3*w+N),K,U)}}const r0=ke(28002967),b0=(w,y,_,G,T)=>{const R=r0()*Math.PI*2;for(let E=0;E<y;E++){const I=E/(y-1),W=_+G*I+p(r0,-.13,.13),q=R+2.4*E+p(r0,-.24,.24),N=p(r0,-.64,.64),J=T*p(r0,.78,1),K=Pt(r0,2).multiplyScalar(p(r0,.218,.381));K.r*=1.17+.43*I,K.b*=1.22,et(l,w.x,w.y,w.z,-W,q,N,J,K)}};for(const w of St)b0(w,15,1.53,1.12,.471);b0(H0(1.424,1.454,.836),16,.27,1.93,.442),b0(H0(1.476,1.876,.923),16,.15,2.04,.475),b0(H0(1.421,2.329,.769),16,.2,1.77,.397);const Z0=2*Ea.length*3*32;for(let w=0;w<Z0*5;w++)x0();const i0=new Float32Array(u.geo.getAttribute("position").count);u.geo.setAttribute("aSeed",new h1(i0.fill(Z0),1));const Y0=B1.trees[0],[T0,L0]=Y0.point,io=ho([c.mats,c.cols,g]);ie(T0,1.65,L0,.65,820,1,c,.08),io(),$.push({x:T0,z:L0,r:.14});const Zt=(w=!1)=>ho([...[c,d,h,f,i,l,m,u,v,x,M,z].flatMap(y=>[y.mats,y.cols]),...w?[]:[$,se],g,b,P,D,B,A.idx]),Z=M0(q0.origin,q0.along),de=o.beds;let ge,ye=!1,je=!1,xe=!1;for(let w=0;w<de.length;w++){const y=de[w];if(y.width<.3)continue;const[_,G]=yt(eo,y.x,y.z),T=_>.7&&_<2.2&&G<0&&G>-1.55,[R,E]=yt(Ne,y.x,y.z),I=y.lane==="elena-north"&&Math.abs(R+2.86)<.12&&Math.abs(E)<2.42,[W,q]=yt(Z,y.x,y.z),N=y.lane==="cervantes"&&Math.abs(W-.72)<.1&&Math.abs(q+.6)<.1,J=y.lane==="cervantes"&&Math.abs(W+1.08)<.1&&Math.abs(q+.6)<.1,K=Math.abs(G+1.643)<.04,U=y.lane==="cervantes"&&Math.abs(_-1.44)<.04&&(K||Math.abs(G+2.243)<.04),[O,L]=yt(kt,y.x,y.z),X=y.lane==="cervantes"&&O>-7.91&&O<-4.59&&Math.abs(L-1.397)<.01;X&&(ye=!0);const F=y.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(L+1.403)<.01;F&&(je=!0);const H=y.lane==="cervantes"&&O>-8.51&&O<-7.85&&Math.abs(L+1.404)<.01;H&&(xe=!0);const Q=X||F||H?ho([g,c.mats,c.cols,h.mats,h.cols,i.mats,i.cols,u.mats,u.cols,z.mats,z.cols]):U?ho([g,c.mats,c.cols,i.mats,i.cols]):N||J?ho([g,b,c.mats,c.cols,i.mats,i.cols]):I?Zt(!0):y.lane==="cervantes"&&(T||f1(y.x,y.z))?Zt():void 0,ce=y.lane==="cervantes"&&Math.abs(q+.6)<.1&&W>-1.8&&W<-1.4?ho([g,b,c.mats,c.cols,i.mats,i.cols]):void 0,ae=de[w-1];ae&&ae.lane===y.lane&&Math.hypot(ae.x-y.x,ae.z-y.z)<.9;const re=Math.floor(y.s/6.5)+(y.nx>0?100:0),pe=ke(re*7919+y.lane.length*31)(),ue=y.width,Me=y.lane==="elena-north"&&y.nx<0&&y.s>28&&y.s<30,Oe=c.mats.length,Ie=i.mats.length,nt=u.mats.length,ot=Me?ho([g,c.mats,c.cols,i.mats,i.cols,u.mats,u.cols]):void 0,Gt=y.lane==="elena-north"&&y.nx<0&&y.s>33.2&&y.s<37.3?ho([g,c.mats,c.cols]):void 0;let It=0,a0=0,e0=0;{const ft=Math.min(.42,ue*.55),vt=[new ct(.85,.8,.72),new ct(.75,.22,.42),new ct(.45,.3,.75),new ct(.9,.55,.08)][Math.floor(ke(re*31+7)()*4)];ue>.8&&w%3===1&&ie(y.x,.45,y.z,Math.min(.5,ue*.4),180,0,c,.08);const dt=y.lane==="elena-north"&&Math.abs(R)<.05&&Math.abs(E+1.92)<.025,[At,Rt]=dt?oe(Ne,-.12,-2.46):[y.x,y.z];ie(At,.18,Rt,ft,150,0,c,.07,{col:()=>vt.clone().multiplyScalar(p(n,.8,1.1)),frac:.16,sc:i,size:.026}),y.lane==="cervantes"&&Math.abs(O+3.399)<.01&&Math.abs(L+1.402)<.01&&(ge=g[g.length-1])}{const ft=y.lane==="garden"?Ke:0,vt=-y.nz,dt=y.nx;if(w%2===0&&ue>.35){const Rt=new wa(1,12,6,0,Math.PI*2,0,Math.PI/2);Rt.scale(Math.min(.6,ue*.6),.2+.06*k(),.45),Rt.rotateY(Math.atan2(y.nx,y.nz)),Rt.translate(y.x,ft+.08,y.z),b.push(Rt);const Ht=ke(w*977+re)();if(Ht<.5){const _t=Math.min(.62,ue*.5)*p(k,.85,1.15);ie(y.x,ft+.14+_t*.75,y.z,_t,560,0,c,.095,k()<.35?{col:()=>new ct(.9,.86,.8),frac:.06,sc:i,size:.02}:void 0,k),Me&&Math.abs(y.s-29.25)<.1&&(e0=4*Math.round(560*Math.sqrt(Y)))}else if(Ht<.72){It=i.mats.length;const _t=Ht>.56,zt=Math.round(120*Y);for(let Bt=0;Bt<zt;Bt++){const Xt=k()*Math.PI*2,n0=Math.sqrt(k())*Math.min(.32,ue*.4),Et=y.x+Math.cos(Xt)*n0,Nt=y.z+Math.sin(Xt)*n0,Jt=p(k,.5,.9)*(1-n0*.8),Tt=new ct(p(k,.12,.2),p(k,.2,.28),p(k,.12,.18));et(z,Et,ft+.1,Nt,p(k,-.35,.35)+(n0>.2?.2:0),k()*6.3,p(k,-.3,.3),Jt,Tt),_t&&k()<.45&&et(i,Et+p(k,-.03,.03),ft+.1+Jt*.95,Nt+p(k,-.03,.03),k()*6,k()*6,k()*6,.022,new ct(p(k,.32,.42),p(k,.2,.26),p(k,.62,.78)))}a0=i.mats.length}else{for(let zt=0;zt<16;zt++){const Bt=zt/16*Math.PI*2+k()*.3,Xt=zt<5?p(k,.15,.4):p(k,.6,1.15),n0=new ct(p(k,.17,.22),p(k,.26,.32),p(k,.22,.27));et(u,y.x,ft+.16,y.z,-Xt,Bt,0,p(k,.75,1),n0)}$.push({x:y.x,z:y.z,r:.3})}}const At=Math.round(p(k,2,6)*Y);for(let Rt=0;Rt<At;Rt++){const Ht=ue/2+.16+Math.pow(k(),2)*.4,_t=p(k,-.35,.35),zt=y.x-y.nx*Ht+vt*_t,Bt=y.z-y.nz*Ht+dt*_t;k()<.7?et(x,zt,ft+.004,Bt,-Math.PI/2+p(k,-.2,.2),k()*6.3,0,p(k,.025,.04),Ho(k)):et(M,zt,ft+.006,Bt,-Math.PI/2+p(k,-.25,.25),k()*6.3,0,p(k,.05,.08),new ct(p(k,.45,.6),p(k,.3,.4),p(k,.12,.18)))}}if(pe<.2){const ft=.75+.35*ke(re*13)(),vt=new vo(.62,ft,Math.min(ue,.95)*.9);vt.lookAt(new V(y.nx,0,y.nz)),vt.translate(y.x,ft/2,y.z),g.push(vt);const dt=340;for(let At=0;At<dt*Y;At++){const Rt=n(),Ht=p(n,-.3,.3),_t=Math.min(ue,.95)*.45,zt=Rt<.35?p(n,-_t,_t):(Rt<.7?-1:1)*(_t-.002),Bt=y.x-y.nz*Ht+y.nx*zt,Xt=y.z+y.nx*Ht+y.nz*zt,n0=Rt<.35?ft-.002:p(n,.05,ft);et(d,Bt,n0,Xt,p(n,-1.5,1.5),n()*6.3,p(n,-1,1),.065*p(n,.8,1.2),Pt(n,1))}}else if(pe<.62){if(w%2===0){const ft=Math.min(.55,ue*.55),vt=pe<.52;ie(y.x,ft*.95,y.z,ft,160,0,c,.07,vt?{col:()=>new ct(p(n,.3,.4),p(n,.45,.55),p(n,.75,.9)),frac:.22,sc:i,size:.018}:{col:()=>new ct(.75,p(n,.02,.06),.04),frac:.08,sc:i,size:.025})}}else if(pe<.8){if(w%2===0){const ft=Math.round(16*Y);for(let vt=0;vt<ft;vt++){const dt=n()*Math.PI*2,At=p(n,.3,1.1);et(h,y.x+p(n,-.2,.2),p(n,.05,.3),y.z+p(n,-.2,.2),-At,dt,0,p(n,.22,.38),Pt(n,0))}}}else if(pe<.88&&w%6===0&&ue>.6){for(let ft=0;ft<3;ft++){const vt=ft/3*Math.PI*2+n(),dt=p(n,.38,.5);ie(y.x+Math.cos(vt)*.22,dt*.95+p(n,0,.25),y.z+Math.sin(vt)*.22,dt,200,0,c,.075,{col:()=>new ct(.9,.86,.78),frac:.05,sc:i,size:.02})}$.push({x:y.x,z:y.z,r:.35})}else ie(y.x,.18,y.z,.3,90,0,c,.07);if(Gt){const ft=c.mats.length-Oe;Gt();const vt=24552800+Math.round(y.s*100),dt=ke(vt),At=ke(vt+1),Rt=(Et,Nt,Jt)=>new V(y.x+y.nz*Et+y.nx*(Nt-1.45),Jt,y.z-y.nx*Et+y.nz*(Nt-1.45)),Ht=(Et,Nt,Jt,Tt)=>(j(Et.x,Et.y,Et.z,Nt.x,Nt.y,Nt.z,Jt,Tt),Nt),_t=Ht(Rt(p(dt,-.13,.13),1.27,.361),Rt(-.01,1.25,p(dt,.43,.483)),.013,.009),zt=[],Bt=y.s>35&&y.s<35.5?.62:.376;for(let Et=0;Et<6;Et++){const Nt=Bt*((Et+dt())/3-1),Jt=p(dt,1.072,1.33),Tt=Ht(_t,Rt(.59*Nt,Jt,p(dt,.474,.612)),.008,.005);for(let Mt=0;Mt<3;Mt++){const t0=p(dt,1.071,1.21)+.116*Mt,h0=.719+.074*Math.sin(4*(y.s+Nt))+.038*Mt-(Et%3===0&&!Mt?.147:0),N0=Rt(Nt+p(dt,-.106,.106),t0,h0+p(dt,-.08,.074));zt.push([Tt,Ht(Tt,N0,.005,.0018)])}}const Xt=new V,n0=Et=>{const[Nt,Jt]=zt[Et%zt.length];Xt.lerpVectors(Nt,Jt,p(At,.13,1));const Tt=Pt(At,Xt.y>.715?2:1).multiplyScalar(p(At,.24,.48));return Tt.r*=1.43,Tt};for(let Et=0;Et<ft;Et++){const Nt=n0(Et);et(c,Xt.x,Xt.y,Xt.z,p(At,.48,2.48),Et*2.4,p(At,-.87,.87),p(At,.093,.159),Nt)}for(let Et=Ie;Et<i.mats.length;Et++)Et>=It&&Et<a0||(i.cols[Et]=n0(Et-Ie),i.mats[Et].setPosition(Xt))}if(ot){const ft=c.mats.length-Oe,vt=i.mats.length-Ie,dt=u.mats.length-nt;ot();const At=2461+Math.round(y.s*100),Rt=ke(At),Ht=ke(At+3172),_t=(Tt,Mt,t0)=>new V(y.x+y.nz*Tt+y.nx*(Mt-1.45),t0,y.z-y.nx*Tt+y.nz*(Mt-1.45)),zt=(Tt,Mt,t0,h0)=>(j(Tt.x,Tt.y,Tt.z,Mt.x,Mt.y,Mt.z,t0,h0),Mt),Bt=e0?.614:y.s>29?.53:y.s<28.4?.668:.441,Xt=_t(0,1.275,0),n0=zt(Xt,_t(.018,1.275,Bt*.46),.023,.015),Et=[],Nt=e0?8:4;for(let Tt=0;Tt<Nt;Tt++){const Mt=Tt*2.4+.5,t0=e0&&Tt===1,h0=e0?-.196:y.s<28.4?-.137:0,N0=zt(n0,_t(t0?-.455:h0+.202*Math.cos(Mt),1.234+.095*Math.sin(Mt),t0?.355:Bt*p(Rt,.69,.89)),.011,.006);for(let X0=0;X0<(e0?5:4);X0++){const Q0=Mt+p(Rt,-1.08,1.08),uo=t0?p(Rt,.261,.408):X0===0?p(Rt,.26,.345):Bt*p(Rt,.79,1.04),ko=t0?-.56-X0*.114:h0+p(Rt,.284,.429)*Math.cos(Q0),Pn=1.221+p(Rt,.111,.151)*Math.sin(Q0),oa=t0&&X0>=3?1.319:Pn,ds=e0&&!t0&&!X0?_t(-.425+.069*Tt,1.061+.019*Math.sin(Q0),uo-.092):_t(ko,oa,uo);Et.push([N0,zt(N0,ds,.004,.0015)])}}const Jt=new V;for(const[Tt,Mt]of[[c,ft],[d,e0],[i,vt]])for(let t0=0;t0<Mt;t0++){const[h0,N0]=Et[t0%Et.length],X0=Tt===i;Jt.lerpVectors(h0,N0,p(Ht,X0?.85:.14,1));const uo=(Jt.y>Bt*.82&&Ht()<.13?new ct(.249,.259,.069):new ct(.072,.096,.039)).multiplyScalar(p(Ht,.57,1.55)),ko=X0?.021:e0?p(Ht,.066,.11):p(Ht,.082,.136);et(Tt,Jt.x,Jt.y,Jt.z,p(Ht,.34,2.22),t0*2.4,p(Ht,-.93,.93),ko,uo)}for(let Tt=0;Tt<dt;Tt++){const Mt=new ct(.115,.154,.044).multiplyScalar(p(Ht,.78,1.43));et(u,Xt.x,.198,Xt.z,-p(Ht,.27,.94),Tt*2.4,0,p(Ht,.165,.238),Mt)}}if(ce){ce();const ft=ke(25392463),vt=ke(24632539),dt=(n0,Et,Nt)=>{const[Jt,Tt]=oe(Z,n0,Et);return new V(Jt,Nt,Tt)},At=new vo(2,2,2,12,9,6).toNonIndexed(),Rt=At.getAttribute("position"),Ht=new V,_t=new V;for(let n0=0;n0<Rt.count;n0++){Ht.fromBufferAttribute(Rt,n0),_t.copy(Ht).clampScalar(-.73,.73),Ht.sub(_t).setLength(.27).add(_t);const{x:Et,y:Nt,z:Jt}=Ht,Mt=.356+(1.125-.071*Et+.029*Math.sin(6*Et+2*Jt)+.015*Math.sin(13*Et-4*Jt)-.356)*(.5+.5*Nt),t0=Wt.smoothstep(Mt,.51,.67),h0=-.872+.153*Jt+t0*(.061*Jt-.055+.013*Math.sin(8*Et+5*Nt)),N0=dt(-2.074+.49*Et+.008*Math.sin(5*Nt+3*Jt),h0,Mt);Rt.setXYZ(n0,N0.x,N0.y,N0.z)}At.computeVertexNormals(),g.push(At);const zt=new Ro,Bt=new V,Xt=new V;for(let n0=0;n0<Rt.count;n0+=3){zt.setFromAttributeAndIndices(Rt,n0,n0+1,n0+2).getNormal(Bt);const Nt=-(Bt.x*Z.cx+Bt.z*Z.cz)<-.65?530:2450,Jt=Math.floor(zt.getArea()*Nt*Math.sqrt(Y)+ft());for(let Tt=0;Tt<Jt;Tt++){if(Xt.lerpVectors(zt.a,zt.b,ft()).lerp(zt.c,1-Math.sqrt(ft())),Xt.y<.54)continue;const Mt=Pt(ft,1).multiplyScalar(p(ft,.78,1.52)+.43*Bt.y);Mt.r*=1.45,Mt.b*=.78;const t0=p(ft,.038,.067)*Wt.smoothstep(Xt.y,.53,.613);et(d,Xt.x,Xt.y,Xt.z,p(ft,.25,2.7),ft()*6.28,ft()*6.28,t0,Mt)}}for(const n0 of[-1.76,-1.974,-2.21,-2.406]){const Et=dt(n0,-.473,.369),Nt=dt(n0-.03,-.527,.908);j(Et.x,Et.y,Et.z,Nt.x,Nt.y,Nt.z,.014,.008);for(let Jt=0;Jt<5;Jt++){const Tt=dt(n0+p(vt,-.114,.106),p(vt,-.639,-.412),p(vt,1.102,1.316));j(Nt.x,Nt.y,Nt.z,Tt.x,Tt.y,Tt.z,.006,.002);for(let Mt=0;Mt<40*Y;Mt++)Xt.lerpVectors(Nt,Tt,Math.sqrt(vt())),et(c,Xt.x,Xt.y,Xt.z,p(vt,.18,2.4),Mt*2.4,vt()*6.28,p(vt,.045,.083),Pt(vt,2).multiplyScalar(p(vt,.73,1.37)));if(Jt%2===0)for(let Mt=0;Mt<5;Mt++)Xt.lerpVectors(Nt,Tt,p(vt,.91,1)),et(i,Xt.x,Xt.y,Xt.z,vt()*3,Mt*2.4,vt()*6.28,p(vt,.016,.026),new ct(.39,.51,.92))}}}if(Q==null||Q(),U){const ft=ke(K?22652539:25392265),vt=new Yo(1,3),dt=vt.getAttribute("position"),At=Et=>Math.sign(Et)*Math.pow(Math.abs(Et),.69);for(let Et=0;Et<dt.count;Et++){const Nt=At(dt.getX(Et)),Jt=At(dt.getY(Et)),Tt=At(dt.getZ(Et)),Mt=.013*Math.sin(10*Tt+4*Nt)+.009*Math.cos(9*Nt-3*Tt),t0=(K?.248-.094*Tt:.435-.047*Tt)+Mt,h0=K?-.122+Tt*.198:Tt*.368,N0=K?-.012:.096,[X0,Q0]=oe(eo,_+Nt*((K?.327:.389)+Mt),G+h0);dt.setXYZ(Et,X0,N0+(.5+.5*Jt)*(t0-N0),Q0)}vt.computeVertexNormals(),g.push(vt);const Rt=new Ro,Ht=new V,_t=new V,zt=new V,Bt=new V,Xt=new V,n0=new B0;for(let Et=0;Et<dt.count;Et+=3){Rt.setFromAttributeAndIndices(dt,Et,Et+1,Et+2).getNormal(Ht);const Nt=-Ht.x*eo.ax-Ht.z*eo.az,Jt=Math.floor(2350*Math.sqrt(Y)*Rt.getArea()*Math.max(.12,Nt,.88*Ht.y)+ft());for(let Tt=0;Tt<Jt;Tt++){if(_t.lerpVectors(Rt.a,Rt.b,ft()).lerp(Rt.c,1-Math.sqrt(ft())),_t.y<(K?.124:.185))continue;zt.set(0,1,0),Math.abs(Ht.y)>.94&&zt.set(1,0,0),zt.cross(Ht).normalize().applyAxisAngle(Ht,ft()*6.28).addScaledVector(Ht,p(ft,.31,1.03)).normalize(),Bt.crossVectors(zt,Ht).normalize().applyAxisAngle(zt,p(ft,-.68,.68)),n0.makeBasis(Bt,zt,Xt.crossVectors(Bt,zt));const Mt=Pt(ft,2).multiplyScalar(p(ft,1.05,1.93)+.55*Math.max(0,Ht.y));Mt.r*=1.38,Mt.b*=.71;const[,t0]=yt(eo,_t.x,_t.z),h0=Math.min(p(ft,.048,.076),.82*(-1.53-t0));d.add(n0.scale(Xt.set(1.18*h0,h0,h0)).setPosition(_t),Mt)}}}}if(ye){const w=ke(24632539),y=new vo(2,2,2,22,8,6).toNonIndexed(),_=y.getAttribute("position"),G=new V,T=new V;for(let q=0;q<_.count;q++){G.fromBufferAttribute(_,q),T.copy(G).clampScalar(-.73,.73),G.sub(T).setLength(.27).add(T);const{x:N,y:J,z:K}=G,U=Wt.smoothstep(-N,.53,1),O=U*(1.075-.148*J*J-.079*K*K),X=.36+(1.22-.032*N+.047*Math.sin(6*N+1.8*K)+.026*Math.sin(14*N-3*K)-U*(.188+.039*Math.sin(14*N+2*K))-.36)*(.5+.5*J),F=Wt.smoothstep(X,.515,.695),H=1.172+.202*K+F*(.043*K-.036+.018*Math.sin(9*N+4*J)),[Q,te]=oe(kt,-5.55+1.285*N-O,H);_.setXYZ(q,Q,X,te)}y.computeVertexNormals(),g.push(y);const R=new Ro,E=new V;for(let q=0;q<_.count;q+=3){R.setFromAttributeAndIndices(_,q,q+1,q+2).getNormal(E);const J=-E.x*kt.cx-E.z*kt.cz<-.6?320:1900,K=Math.floor(J*R.getArea()*Math.sqrt(Y)+w());for(let U=0;U<K;U++){if(G.lerpVectors(R.a,R.b,w()).lerp(R.c,1-Math.sqrt(w())),G.y<.528)continue;const O=Pt(w,2).multiplyScalar(p(w,.63,1.31)+.26*E.y);O.b*=.76;const L=p(w,.042,.074)*Wt.smoothstep(G.y,.52,.61);et(d,G.x,G.y,G.z,p(w,.24,2.58),w()*6.28,w()*6.28,L,O)}}const I=ke(28002463),W=ke(24552463);for(const q of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[N,J]=oe(kt,q,1.56),[K,U]=oe(kt,q+.026,1.48),O=.18*Wt.smoothstep(-q,6.6,7.76),L=1.018-O;j(N,.364,J,K,L,U,.016,.009);for(let X=0;X<5;X++){const[F,H]=oe(kt,q+p(I,-.145,.114),p(I,1.34,1.56)),Q=p(I,1.23,1.446)-O;j(K,L,U,F,Q,H,.006,.002);for(let te=0;te<Math.round(31*Y);te++){const ce=Math.sqrt(W());et(c,K+ce*(F-K),L+ce*(Q-L),U+ce*(H-U),p(W,.2,2.41),te*2.4,W()*6,p(W,.041,.079),Pt(W,2))}if(X===1||X===4)for(let te=0;te<4;te++){const ce=q*11+X+te*2.0944+p(I,-.22,.22),ae=te===3?.006:.03,re=p(I,.022,.038)+(te===3?.025:0),pe=ae*Math.cos(ce),ue=ae*Math.sin(ce)-.014,Me=pe*kt.ax+ue*kt.cx,Oe=pe*kt.az+ue*kt.cz;j(F,Q,H,F+Me,Q+re,H+Oe,.0016,.001),et(i,F+Me,Q+re,H+Oe,Math.atan2(Math.hypot(Me,Oe),re),Math.atan2(Me,Oe),0,p(I,.014,.019),new ct(.37,.49,.85))}}}}const Ee=w=>{const y=ke(w?22652455:25392464),_=new vo(2,2,2,w?14:30,7,6).toNonIndexed(),G=_.getAttribute("position"),T=new V,R=new V,E=L=>w?.387+.475*Math.exp(-(((L+8.49)/.337)**2))+.29*Math.exp(-(((L+7.86)/.265)**2)):.438+.43*Math.exp(-(((L+6.07)/.684)**2))+.391*Math.exp(-(((L+4.61)/.505)**2))+.078*Math.sin(5*L-1.58);for(let L=0;L<G.count;L++){T.fromBufferAttribute(G,L),R.copy(T).clampScalar(-.62,.62),T.sub(R).setLength(.38).add(R);const{x:X,y:F,z:H}=T,Q=w?-8.185+.785*X:-5.635+1.96*X,te=E(Q)+.041*Math.sin(8*Q+3*H)+.019*Math.cos(13*Q-7*H),ce=-.013+(.5+.5*F)*(te+.013),ae=-1.363+.294*H+.048*Math.sin(4*Q+F)+.023*Math.sin(10*Q+4*F)-.04*F*F,[re,pe]=oe(kt,Q,ae);G.setXYZ(L,re,ce,pe)}_.computeVertexNormals(),g.push(_);const I=new Ro,W=new V,q=new V,N=new V,J=new V,K=new B0;for(let L=0;L<G.count;L+=3){I.setFromAttributeAndIndices(G,L,L+1,L+2).getNormal(W);const X=W.x*kt.cx+W.z*kt.cz,F=w?Math.abs(W.x*kt.ax+W.z*kt.az):0,H=1730*Math.max(.125,X,.86*W.y,.84*F),Q=Math.floor(I.getArea()*H*Math.sqrt(Y)+y());for(let te=0;te<Q;te++){if(T.lerpVectors(I.a,I.b,y()).lerp(I.c,1-Math.sqrt(y())),T.y<.128)continue;q.set(0,1,0),Math.abs(W.y)>.94&&q.set(1,0,0),q.cross(W).normalize().applyAxisAngle(W,y()*6.28).addScaledVector(W,p(y,.29,1.19)).normalize(),N.crossVectors(q,W).normalize().applyAxisAngle(q,p(y,-.68,.68)),K.makeBasis(N,q,J.crossVectors(N,q));const ce=p(y,.056,.092),ae=Pt(y,2).multiplyScalar(p(y,.85,1.57)+.43*W.y);ae.b*=.81,d.add(K.scale(J.set(1.18*ce,ce,ce)).setPosition(T),ae)}}if(w)return;const U=ke(24642265),O=ke(22652464);for(const L of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[X,F]=oe(kt,L,-1.402),[H,Q]=oe(kt,L+.023,-1.264),te=.67*E(L);j(X,-.012,F,H,te,Q,.014,.008);for(let ce=0;ce<5;ce++){const ae=L+p(U,-.17,.16),[re,pe]=oe(kt,ae,p(U,-1.325,-1.018)),ue=E(ae)+p(U,.02,.168);j(H,te,Q,re,ue,pe,.006,.002);for(let Me=0;Me<Math.round(24*Y);Me++){const Oe=Math.sqrt(O());et(c,H+Oe*(re-H),te+Oe*(ue-te),Q+Oe*(pe-Q),p(O,.18,2.24),Me*2.4,O()*6,p(O,.046,.085),Pt(O,2).multiplyScalar(p(O,.91,1.57)))}if(ce===1||ce===4)for(let Me=0;Me<5;Me++)et(i,re,ue,pe,U()*6,Me*2.4,U()*6,p(U,.014,.025),new ct(.75,p(U,.059,.153),.034))}}};je&&Ee(!1),xe&&Ee(!0);const Xe=(w,y=S)=>{const _=new Cs(w.map(([N,J,K])=>{const[U,O]=oe(Ne,N,J);return new V(U,K,O)})),G=_.getLength(),T=w.length*3,R=10,E=new Mn(_,T,1,R),I=E.getAttribute("position"),W=E.getAttribute("normal"),q=new V;for(let N=0;N<=T;N++){const J=N/T;_.getPointAt(J,q);const K=_.getUtoTmapping(J,J*G)*(w.length-1),U=Math.min(w.length-2,Math.floor(K)),O=Wt.lerp(w[U][3],w[U+1][3],K-U);for(let L=0;L<=R;L++){const X=N*(R+1)+L,F=O*(1+.075*Math.sin(6*Math.PI*L/R+3*J));I.setXYZ(X,q.x+F*W.getX(X),q.y+F*W.getY(X),q.z+F*W.getZ(X))}}return y.push(E),_},ee=[],ve=w=>Xe(w.map(([y,_,G,T])=>{const[R,E]=yt(Ne,T0+y,L0+_);return[R,E,G,T]}),ee);ve([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const we=[],Re=(w,y,_,G)=>{const T=new Yo(1,1),R=T.getAttribute("position");for(let E=0;E<R.count;E++){const I=R.getX(E),W=R.getZ(E),q=R.getY(E),N=G*(1+.08*Math.sin(5*I+3*W+12*w)+.06*Math.cos(6*W-4*q));R.setXYZ(E,T0+w+I*N,_+q*N*1.25,L0+y+W*N)}we.push(T),g.push(T)};Re(.013,.014,1.605,.168);const at=ke(23422540);for(let w=0;w<7;w++){const y=w*2.4,_=Math.sin(y),G=Math.cos(y);w<3&&ve([[0,.006,.228,.028],[_*.075,G*.075,.119,.026],[_*.125,G*.125,.067,.009]]);const T=p(at,1.17,1.39),R=.321+.029*Math.sin(2*y+.51)-.1*Math.max(0,_*kt.cx+G*kt.cz-.55),E=_*R+.042,I=G*R+.064;ve([[.014,.01,.94+w*.015,.033],[_*.16,G*.16,1.033+w*.016,.021],[E,I,T,.008]]),Re(E,I,T+.086,.143+.012*Math.cos(3*y))}const Fe=1.432,Be=new Yo(1,5).getAttribute("position");for(let w=0;w<Be.count;w++){const y=Be.getX(w),_=Be.getY(w),G=Be.getZ(w),T=.493+.027*Math.sin(10*y+4*G)+.022*Math.cos(13*G-7*_)-.063*_,R=Math.max(.459*_,-.28+.067*_);Be.setXYZ(w,T0+.061+y*T,Fe+R,L0+.088+G*T)}const Ae=new Ro,We=new V,Ze=new V,mt=Math.min(1,Math.sqrt(.5/Y)),jt=new V,he=new V;for(let w=0;w<Math.round(650*Y);w++){const y=3*Math.floor(at()*Be.count/3);jt.fromBufferAttribute(Be,y).lerp(he.fromBufferAttribute(Be,y+1),at()),jt.lerp(he.fromBufferAttribute(Be,y+2),1-Math.sqrt(at()));const _=Math.atan2(jt.x-T0,jt.z-L0),G=Math.acos(Wt.clamp((jt.y-Fe)/.48,-1,1)),T=jt.clone().add(new V(jt.x-T0,jt.y-Fe,jt.z-L0).normalize().multiplyScalar(p(at,.044,.103))),R=.6*Math.max(0,(T.x-T0)*kt.cx+(T.z-L0)*kt.cz-.21);T.x-=R*kt.cx,T.z-=R*kt.cz;let E=1/0;for(const q of we){const N=q.getAttribute("position");for(let J=0;J<N.count;J+=3){Ae.setFromAttributeAndIndices(N,J,J+1,J+2).closestPointToPoint(T,We);const K=We.distanceToSquared(T);K<E&&(E=K,Ze.copy(We))}}T.sub(Ze).clampLength(0,.196).add(Ze),j(Ze.x,Ze.y,Ze.z,T.x,T.y,T.z,.0035,.0016,ee);const I=at()<.16,W=p(at,.68,1.25);for(let q=0;q<4;q++){he.lerpVectors(Ze,T,.37+.21*q);const N=Pt(at,2).multiplyScalar(W*(.56+q*.105));N.r*=1.46,N.b*=1.64,I&&q>=2?N.setRGB(.225,.063,.037).multiplyScalar(W):q===3&&at()<.21&&N.multiplyScalar(1.64),et(c,he.x,he.y,he.z,G*.46+p(at,-.36,.35),_+(q%2?1:-1)*p(at,.45,1.37),p(at,-.8,.8),p(at,.068,.106)*mt,N)}}const De=ke(2538),qe=ke(2456),ze=ke(24581),Te=ke(24582),Le=(w,y,_)=>{const G=w+p(ze,-.026,.026),T=y?-2.522+p(qe,-.01,.01):(Math.abs(G)<.62?-3.207:-3.155)+p(ze,-.009,.011),[R,E]=oe(Ne,T+.009*G,G),I=y?p(De,.158,.177):p(De,.135,.235),W=y?I*_:.053+.086*_;j(R,0,E,R,W,E,.012,.006,S);const q=y?d:c,N=q.mats.length,J=y?.58:.4,K=y?.89:.84;ie(R,I,E,y?p(qe,.146,.162):.17,y?91:48,1,q,.048,void 0,De);const U=Math.atan2(Ne.az,Ne.ax);g[g.length-1].translate(-R,-I,-E).rotateY(U).scale(J,y?_*.87:.34,K).rotateY(-U).translate(R,W,E);const O=[];for(const X of[-1,1]){const F=new V(R,W*p(ze,.54,.81),E),H=Math.min(p(ze,.131,.178),2.48-X*G),Q=(ae,re,pe)=>new V(R+ae*Ne.ax+X*re*Ne.cx,pe,E+ae*Ne.az+X*re*Ne.cz),te=Q(y?.058+X*.015:X*.023,H*.53,W*p(ze,1.02,1.35)),ce=Q(y?.046:X*.017,H,W*p(ze,1.14,1.52));for(const ae of[new $1(F,te),new $1(te,ce)]){const{start:re,end:pe}=ae;j(re.x,re.y,re.z,pe.x,pe.y,pe.z,re===F?.005:.003,re===F?.003:.0013,S),O.push(ae)}}const L=new V;for(let X=N;X<q.mats.length;X++){const F=q.mats[X],H=X-N;H%9===8?L.set(R,W*p(Te,.76,1),E):O[H%4].at(p(Te,.08,1),L),F.setPosition(L);const Q=Math.min(y?1.03:1.2,L.y/.066);F.scale(L.setScalar(Q));const te=Wt.smoothstep(F.elements[13],W*.65,W*1.28);q.cols[X].multiplyScalar(.57+.82*te),q.cols[X].r*=1.21+.55*te}};for(let w=0;w<22;w++){const y=2.39-w*.226+p(qe,-.016,.016),_=Wt.smoothstep(Math.abs(y),.54,1.64);Le(y,!0,p(qe,.15,.34)+.42*_),Le(y,!1,p(qe,.28,.62))}const $e=ke(22032),Ve=ke(25381),Je=new V;for(const[w,y,_]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[G,T]=oe(Ne,p($e,-2.955,-2.84),.36+(y-.36)*.36),[R,E]=oe(Ne,w,y);j(G,0,T,R,_,E,.014,.003,S);for(let I=0;I<6;I++){const W=.38+I*.101,q=new V(G+(R-G)*W,_*W,T+(E-T)*W),N=p($e,-.115,.095),J=(I%2?-1:1)*p($e,.085,.19),K=q.clone().add(new V(N*Ne.ax+J*Ne.cx,p($e,.075,.185),N*Ne.az+J*Ne.cz));j(q.x,q.y,q.z,K.x,K.y,K.z,.004,.0015,S);for(let U=0;U<Math.round(52*Y);U++){Je.lerpVectors(q,K,p(Ve,.17,1));const O=Pt(Ve,2).multiplyScalar(p(Ve,.53,1.14));O.b*=1.29,et(c,Je.x,Je.y,Je.z,p(Ve,.35,2.18),U*2.4+I,p(Ve,-.65,.65),p(Ve,.046,.093),O)}}}{((G,T,R,E,I)=>{for(let W=0;W<I*Y;W++){const q=k()*T,J=(k()<.5?-1:1)*(R-.03-Math.pow(k(),3)*.4),K=G.ox+G.ax*q+G.cx*J,U=G.oz+G.az*q+G.cz*J;k()<.62?et(x,K,E+.006,U,-Math.PI/2+p(k,-.45,.45),k()*6.3,p(k,-.3,.3),p(k,.04,.065),Ho(k).multiplyScalar(p(k,.85,1.25))):et(M,K,E+.012,U,-Math.PI/2+p(k,-.6,.6),k()*6.3,p(k,-.6,.6),p(k,.07,.11),new ct(p(k,.42,.58),p(k,.28,.38),p(k,.1,.16)))}})(K0,xo,S0,c0,64);const y=ke(60613);((G,T,R,E,I,W)=>{for(let q=0;q<W;q++){const N=p(y,T,R),K=(q%2===0?-1:1)*(E-p(y,.28,.8)),U=Math.round(p(y,7,15));for(let O=0;O<U;O++){const L=Math.pow(y(),.7)*p(y,.16,.32),X=y()*Math.PI*2,F=N+Math.cos(X)*L*1.6,H=Math.max(-E+.22,Math.min(E-.22,K+Math.sin(X)*L)),Q=G.ox+G.ax*F+G.cx*H,te=G.oz+G.az*F+G.cz*H;if(y()<.72)et(x,Q,I+.006+O*4e-4,te,-Math.PI/2+p(y,-.3,.3),y()*6.3,p(y,-.25,.25),p(y,.075,.11),Ho(y).multiplyScalar(p(y,1,1.3)));else{const ae=y()<.5?new ct(p(y,.5,.62),p(y,.33,.42),p(y,.1,.15)):new ct(p(y,.32,.42),p(y,.2,.26),p(y,.08,.12));et(M,Q,I+.02,te,-Math.PI/2+p(y,-.7,.7),y()*6.3,p(y,-.9,.9),p(y,.11,.16),ae)}}}})(K0,1,xo-.3,S0,c0,3)}const Ge=[],pt=()=>{if(!Ge.length)return;const w=ke(31702974),y=new V,_=Math.atan2(-Kt.ax,-Kt.az);for(let G=0;G<Math.round(1888*Y);G++){const[T,R]=Ge[G%Ge.length];y.lerpVectors(T,R,p(w,.06,1));const[E,I]=yt(Kt,y.x,y.z),W=Math.min(.79+E,-.18-E,-I-.97),q=Math.min(p(w,.145,.218),.83*W),N=(w()<.17?new ct(.103,.154,.052):new ct(.05,.079,.039)).multiplyScalar(p(w,.62,1.44)),J=_+p(w,-1.3,1.3);Ts.set(p(w,.92,2.97),J,p(w,-1.06,1.06),"YXZ"),Os.set(q*p(w,1.46,1.87),q,q),c.add(Bs.compose(y,$n.setFromEuler(Ts),Os),N)}},st=(w,y,_)=>{const G=w<0,T=ke(G?2363:2974),R=ke(G?29742363:23632974),E=(N,J,K)=>{const[U,O]=oe(Kt,N,w*J);return new V(U,K,O)},I=[],W=(N,J,K,U=0)=>{j(N.x,N.y,N.z,J.x,J.y,J.z,K,K*.72);for(let O=0;O<U;O++){const L=N.clone().lerp(J,(O+p(T,.27,.99))/U),[X,F]=yt(Kt,L.x,L.z),H=X>.301,Q=F*w<1.048,te=F*w+p(T,Q?-.185:-.121,.132),ce=!G&&L.y<2.64&&!Q?Math.max(1.159,te):te,ae=X+p(T,-.087,.104),re=H?L.y-p(T,.05,.151):Q?Math.max(ao.gateway.top+.155-.145*(ce/.98)**2,L.y+p(T,.036,.104)+.065*Math.sin(8*F)**4):L.y+p(T,-.108,.143),pe=E(H?p(T,.32,.383):!G&&ce>1.19?Math.min(ae,-.03):ae,ce,re);j(L.x,L.y,L.z,pe.x,pe.y,pe.z,.0034,.0014),I.push([L,pe,T()<.4&&pe.y>2.25])}return J};if(G){const N=W(E(-.198,1.74,0),E(-.202,1.81,.52),.043),J=W(N,E(-.216,1.762,.937),.031),K=W(J,E(-.213,1.32,1.32),.021),U=W(K,E(-.223,1.22,1.87),.013),O=W(U,E(-.152,1.31,2.285),.011),L=W(J,E(-.224,1.914,1.56),.022),X=W(L,E(-.205,1.745,2.285),.013),F=ke(31702363),H=(ae,re,pe)=>{const ue=W(ae,E(p(F,-.509,-.431),re,pe),.011);for(let Me=0;Me<8;Me++){const Oe=Me*2.4+F(),Ie=E(p(F,-.611,-.376),Math.max(1.089,re+p(F,.184,.342)*Math.cos(Oe)),pe+p(F,.174,.331)*Math.sin(Oe)),nt=ae.clone().lerp(ue,p(F,.71,1));Ge.push([nt,W(nt,Ie,.005)])}};H(K,1.41,1.597),H(U,1.306,1.911),H(O,1.772,2.134),H(X,2.254,2.112),H(L,1.858,1.711),H(L,2.276,1.473),H(L,2.649,1.884),H(J,2.115,1.034),W(X,E(.05,1.376,2.37),.009,8),W(X,E(.13,2.153,2.28),.008,7);const Q=W(O,E(.064,1.128,2.62),.01,6),te=W(Q,E(.241,1.462,2.435),.008,6);W(te,E(.277,1.124,2.205),.006,7),W(Q,E(-.021,1.345,2.712),.007,5);let ce=Q;for(const ae of[.932,.745,.556,.367,.178,-.011,-.2]){const re=ao.gateway.top+.08-.145*(ae/.98)**2;ce=W(ce,E(.187+.012*Math.sin(ae*6),ae,re+.009),.009,3),ae===.745&&W(ce,E(.383,.619,2.629),.004,3)}}else{const N=W(E(-.191,1.43,0),E(-.192,1.356,.72),.023),J=W(N,E(-.193,1.536,1.53),.018),K=W(J,E(-.22,1.295,2.231),.013),U=W(K,E(.005,1.16,2.555),.011,8);W(U,E(.091,1.167,2.353),.008,5),W(U,E(.015,1.576,2.68),.009,6);const O=W(U,E(.176,.924,2.516),.007,2),L=W(O,E(.197,.705,2.567),.006,3);W(L,E(.337,.34,2.65),.005,2),W(K,E(-.122,1.77,2.448),.008,6),W(K,E(.025,1.181,2.289),.007,6)}const q=new V;for(let N=0;N<y;N++){const[J,K]=I[N%I.length];q.lerpVectors(J,K,p(R,.195,1));const U=Pt(R,N%5?1:2).multiplyScalar(p(R,.62,1.28)),[O,L]=yt(Kt,q.x,q.z),X=Math.abs(L)<1.106&&O<.329,F=X?p(R,.66,1.257):p(R,.45,2.67);et(c,q.x,q.y,q.z,F,N*2.4,p(R,-.39,.39),p(R,.059,X?.105:.128),U)}for(let N=0;N<_;N++){const[J,K,U]=I[N%I.length],O=U&&R()<(G?.67:.48);q.lerpVectors(J,K,p(R,O?.78:.68,1));const L=O?new ct(p(R,.26,.55),p(R,.012,.04),p(R,.17,.38)):Pt(R,1).multiplyScalar(p(R,.44,1));et(f,q.x,q.y,q.z,R()*6,R()*6,R()*6,p(R,.021,O?.043:.05),L)}},gt=[];for(const w of o.climbers){const y=w.q[0]-w.p[0],_=w.q[1]-w.p[1],G=Math.hypot(y,_);if(G<1)continue;const T=y/G,R=_/G,[E,I]=ts(...w.p),W=E>29&&E<29.6&&I<-1.7&&I>-2.1,q=w.p[0]===-184.28&&w.p[1]===9.32&&w.q[0]===-187.71&&w.q[1]===11.38;if(w.shadeHost){const ue=Oo.climbers.find(vt=>vt.id==="np-bougainvillea-3"),[Me,Oe]=ue.at,Ie=(vt,dt,At)=>new V(Me+T*vt+w.n[0]*At,dt,Oe+R*vt+w.n[1]*At),nt=(vt,dt,At)=>j(vt.x,vt.y,vt.z,dt.x,dt.y,dt.z,At,.8*At),ot=ke(42205),Gt=ke(42204);let It=Ie(0,Xn-.05,.08);const a0=Ie(-.04,1.04,.41);nt(It,a0,.039),It=a0;const e0=ue.from,ft=19;for(let vt=0;vt<=ft;vt++){const dt=vt/ft,At=e0+dt*(ue.height-e0-.19),Rt=Ie(.102*Math.sin(9*dt),At,.425+.028*Math.sin(19*dt));nt(It,Rt,.037-.027*dt),It=Rt;for(const Ht of[-1,1]){const _t=Wt.smoothstep(At,3.69,4.15),zt=Ht<0?.52:.58,Bt=Wt.lerp(zt,ue.spread*.5-.11,_t),Xt=p(ot,-.12,.18),n0=Ie(Ht*p(ot,.04,Bt*.57),At+Xt,.49);nt(Rt,n0,.012);const Et=At>3.7?.63:.23;for(let Nt=0;Nt<7;Nt++){const Jt=Math.min(.14+_t*.15,ue.height-At-.03),Tt=Ie(Ht*p(ot,.02,Bt),At+p(ot,-.21,Jt),p(ot,.49,.8));nt(n0,Tt,.005);const Mt=ot()<Et;for(let t0=0;t0<Math.ceil(14*Y);t0++){const h0=t0%4===0?Rt.clone().lerp(n0,Gt()):n0.clone().lerp(Tt,Gt());et(c,h0.x,h0.y,h0.z,Gt()*6,t0*2.4,Gt()*6,p(Gt,.082,.152),Pt(Gt,1)),Mt&&t0%2===0&&(h0.lerp(Tt,p(Gt,.72,.97)),et(f,h0.x,h0.y,h0.z,Gt()*6,t0*2.4,Gt()*6,p(Gt,.041,.069),Ho(Gt)))}}}}}const N=w.shadeHost||q||E>8&&E<26.1&&Math.abs(I)<2.3||W?Zt():void 0,[J,K]=yt(Ne,...w.p),U=Math.hypot(J+3.384,K-2.459)<.05&&Math.abs(G-17.1)<.05&&Math.abs(w.top-1.95)<.01,[O,L]=yt(eo,...w.p),X=Math.abs(O-1.205)<.02&&Math.abs(L+1.261)<.02,[F,H]=yt(kt,...w.p),Q=Math.abs(F+8.048)<.01&&Math.abs(H+1.904)<.01&&Math.abs(G-6)<.01,[te,ce]=yt(ro,...w.p),ae=Math.abs(te+15.2)<.06&&Math.abs(G-4.664)<.02,re=(ae||Math.abs(te+10.57)<.05&&Math.abs(G-4.5)<.01)&&ce>1.8&&ce<2.3&&w.base===void 0,pe=Math.max(1,Math.floor(G/3.2));for(let ue=0;ue<pe;ue++){const Me=n()>.8&&w.base===void 0;if(Me&&!Q&&!re)continue;const Ie=Me?re?ae?2.649977:2.82019:3.48:(ue+.5)*(G/pe)+(w.base===void 0?p(n,-.6,.6):0),nt=Me?0:w.base===void 0?p(n,1.4,2.6):G,ot=w.p[0]+T*(w.stemAt??Ie)+w.n[0]*.12,Gt=w.p[1]+R*(w.stemAt??Ie)+w.n[1]*.12;if(a(ot,Gt,.05))continue;const It=U&&ue===0?Zt():void 0,a0=w.top===2.42&&w.base===1.65&&Math.abs(yt(Kt,...w.p)[0]-.16)<.001,e0=c.mats.length,ft=f.mats.length,vt=a0?ho([P,c.mats,c.cols,f.mats,f.cols]):void 0,dt=re?ho([P,c.mats,c.cols,f.mats,f.cols]):void 0,At=0;j(ot-w.n[0]*.06,At,Gt-w.n[1]*.06,ot-w.n[0]*.04,w.top*.7,Gt-w.n[1]*.04,.045,.028);const Rt=Q?ho([P,c.mats,c.cols,f.mats,f.cols]):void 0;for(let _t=0;!Me&&_t<2;_t++){const zt=p(n,-.5,.5);n(),j(ot-w.n[0]*.04,w.top*.45,Gt-w.n[1]*.04,ot+T*zt-w.n[0]*.03,w.top-p(n,.3,.6),Gt+R*zt-w.n[1]*.03,.018,.01)}const Ht=Math.round(nt*62*Y);for(let _t=0;_t<Ht;_t++){const zt=p(n,-.5,.5)*nt,Bt=Math.pow(n(),.7),Xt=w.top+.2-Bt*(w.base===void 0?Math.min(2.4,w.top*.85):w.top-w.base)*(.55+.45*Math.cos(zt*1.4));if(Xt<.25)continue;const n0=.08+p(n,0,.3)*(1-Bt*.6)+(Xt>w.top-.25?p(n,-.35,.05):0),Et=p(n,.14,.26),Nt=n(),Jt=Math.round(p(n,14,26)),Tt=Ho(n);Nt<.25&&Tt.setRGB(p(n,.42,.55),p(n,.01,.03),p(n,.08,.14));for(let Mt=0;Mt<Jt+14;Mt++){const t0=p(n,-1,1)*Et,h0=p(n,-1,.6)*Et,N0=p(n,-.4,1)*Et,X0=w.p[0]+T*(Ie+zt+t0)+w.n[0]*(n0+N0),Q0=Xt+h0,uo=w.p[1]+R*(Ie+zt+t0)+w.n[1]*(n0+N0);if(Q0<.15||a(X0,uo,-.05)&&Q0<2)continue;const ko=X&&yt(eo,X0,uo)[0]<1.99?ho([c.mats,c.cols,f.mats,f.cols]):void 0;if(Mt<Jt){const Pn=Tt.clone().multiplyScalar(p(n,.8,1.15));et(f,X0,Q0,uo,n()*6,n()*6,n()*6,p(n,.045,.07),Pn)}else et(c,X0,Q0,uo,n()*6,n()*6,n()*6,p(n,.08,.12),Pt(n,1));ko==null||ko()}}if(dt){const _t=Me?ae?910:1036:c.mats.length-e0,zt=Me?ae?1329:1464:f.mats.length-ft;dt();const Bt=ke(ae?24612455:24552800),Xt=(Mt,t0,h0)=>new V(w.p[0]+T*Mt+w.n[0]*h0,t0,w.p[1]+R*Mt+w.n[1]*h0),n0=(Mt,t0,h0)=>j(Mt.x,Mt.y,Mt.z,t0.x,t0.y,t0.z,h0,.56*h0),Et=Xt(Ie,-.01,.103),Nt=Xt(Ie,.91,.142);n0(Et,Nt,.033);const Jt=[];for(const[Mt,t0]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const h0=t0+(ae?.93+.42*Mt:0),N0=Xt(Ie+Mt*.38,h0*.79,.175);n0(Nt,N0,.014);const X0=Xt(Ie+Mt,h0,p(Bt,.19,.27));n0(N0,X0,.009);for(let Q0=0;Q0<12;Q0++){const uo=N0.clone().lerp(X0,.08+Q0/12),ko=uo.clone().addScaledVector(new V(T,0,R),p(Bt,-.18,.18)).addScaledVector(new V(w.n[0],0,w.n[1]),p(Bt,.015,.16));ko.y+=p(Bt,-.205,.12),n0(uo,ko,.0035),Jt.push([uo,ko])}}const Tt=()=>{const Mt=new V;for(let t0=0;t0<_t+zt;t0++){const h0=t0>=_t,[N0,X0]=Jt[t0%Jt.length];Mt.lerpVectors(N0,X0,p(Bt,h0?.71:.06,1));const Q0=h0?Ho(Bt).multiplyScalar(p(Bt,.36,.83)):Pt(Bt,1).multiplyScalar(p(Bt,.66,1.04));h0&&(Q0.g*=.6),et(h0?f:c,Mt.x,Mt.y,Mt.z,Bt()*6.28,Bt()*6.28,Bt()*6.28,h0?p(Bt,.022,.044):p(Bt,.082,.124),Q0)}};Me?gt.push(Tt):Tt()}if(vt){const _t=c.mats.length-e0,zt=f.mats.length-ft;vt(),st(Math.sign(yt(Kt,...w.p)[1]),_t,zt)}if(Rt){Rt();const _t=ke(24642265),zt=ke(25392196),Bt=(Jt,Tt,Mt)=>new V(ot+T*Jt+w.n[0]*(Mt-.12),Tt,Gt+R*Jt+w.n[1]*(Mt-.12)),Xt=(Jt,Tt,Mt,t0)=>j(Jt.x,Jt.y,Jt.z,Tt.x,Tt.y,Tt.z,Mt,t0),n0=Bt(0,w.top*.7,.08),Et=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],Nt=new V;for(const Jt of Et){let Tt=n0;for(const[Mt,[t0,h0]]of Jt.entries()){const N0=Bt(t0,h0,p(_t,.16,.24));Xt(Tt,N0,.015-.002*Mt,.013-.002*Mt);const X0=Mt===0?4:7;for(let Q0=0;Q0<X0;Q0++){const uo=Tt.clone().lerp(N0,(Q0+.5)/X0),ko=Bt(t0+p(_t,-.165,.173),h0+p(_t,-.155,.128),p(_t,.25,.46));Xt(uo,ko,.004,.0017);const Pn=_t()<(h0>1.66?.42:.14),oa=Math.round(28*Y);for(let ds=0;ds<oa;ds++){Nt.lerpVectors(uo,ko,Math.sqrt((ds+zt())/oa));const bi=Pt(zt,zt()<.37?2:1).multiplyScalar(p(zt,.72,1.48));et(c,Nt.x,Nt.y,Nt.z,p(zt,.38,2.62),ds*2.4,zt()*6.28,p(zt,.058,.11),bi)}if(Pn)for(let ds=0;ds<Math.round(8*Y);ds++)Nt.lerpVectors(uo,ko,p(zt,.72,1)),et(f,Nt.x,Nt.y,Nt.z,zt()*6,zt()*6,zt()*6,p(zt,.028,.054),new ct(p(zt,.65,.94),p(zt,.045,.137),.027))}Tt=N0}}}if(!Me){for(const _t of[1.2,2,2.8]){if(Q||dt||w.base!==void 0||_t>w.top-.15||_t<At+.3)continue;const zt=w.p[0]+T*Ie+w.n[0]*.035,Bt=w.p[1]+R*Ie+w.n[1]*.035;A.obox(zt,Bt,T,R,nt+.4,.008,_t-.004,_t+.004)}It==null||It(),se.push({x:ot,z:Gt,kind:"cicada"})}}if(U){const ue=ke(2203),Me=ke(22033),Oe=Math.atan2(w.n[0],w.n[1]),Ie=(nt,ot,Gt,It=!1)=>{const a0=Xe(nt.map(([ft,vt],dt)=>{const[At,Rt]=yt(Ne,w.p[0]+T*ft+w.n[0]*.094,w.p[1]+R*ft+w.n[1]*.094);return[At,Rt,vt,ot*.79**dt]})),e0=nt[0][0]>2.5;for(let ft=Gt;ft<nt.length;ft++)for(let vt=0;vt<4;vt++){const dt=a0.getPoint((ft-1+(vt+.85)/4)/(nt.length-1)),At=(vt%2?-1:1)*p(Me,.041,.133),Rt=p(Me,.014,.06),Ht=dt.clone().add(new V(T*At+w.n[0]*Rt,p(Me,-.17,.08),R*At+w.n[1]*Rt));j(dt.x,dt.y,dt.z,Ht.x,Ht.y,Ht.z,.005,.0018,S);for(let _t=0;_t<Math.round(17*Y);_t++){const{x:zt,y:Bt,z:Xt}=dt.clone().lerp(Ht,ue());It&&_t%5===0&&et(f,zt,Bt,Xt,ue()*6,ue()*6,ue()*6,.051,Ho(ue));const n0=_t%3?2.68:.42;et(c,zt,Bt,Xt,n0+p(ue,-.24,.24),Oe+p(ue,-.42,.42),p(ue,-1.18,1.18),p(ue,.094,e0?.188:.158),Pt(ue,1).multiplyScalar(p(ue,.21,e0?.57:.76)))}}};Ie([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Ie([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Ie([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Ie([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Ie([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Ie([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Ie([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Ie([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Ie([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Ie([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Ie([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Ie([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(N==null||N(),q)for(const ue of[1,-1]){const Me=ue<0,Oe=Me?"np-bougainvillea-1":"np-bougainvillea-2",Ie=Oo.climbers.find(dt=>dt.id===Oe),[nt,ot]=Ie.at,Gt=ke(gs(Oe)),It=ke(gs(Oe+"-leaves")),a0=(dt,At,Rt)=>new V(nt+T*ue*dt+w.n[0]*Rt,At,ot+R*ue*dt+w.n[1]*Rt),e0=(dt,At,Rt)=>j(dt.x,dt.y,dt.z,At.x,At.y,At.z,Rt,.78*Rt);let ft=a0(0,go-.04,.108);const vt=22;for(let dt=0;dt<vt;dt++){const At=.58+(Ie.height-.72)*dt/(vt-1);if(At<go+.32)continue;const Rt=At>2.67&&At<3.98,Ht=Rt?Me?.024:-.114:.095+.05*Math.sin(dt*.81),_t=a0(Ht,At,.12+.02*Math.cos(dt));if(e0(ft,_t,.038-.025*dt/vt),ft=_t,Rt)continue;const zt=At>3.98,Bt=zt?Me?.98:.85:.52,Xt=a0(p(Gt,.08,Bt*.67),At+.05,zt?.35:.28);e0(_t,Xt,.011);const n0=At>(Me?3.9:3.1)||At>1.7&&Gt()<.19;for(let Et=0;Et<(zt?28:14);Et++){const Nt=a0(p(Gt,.03,Bt),At+p(Gt,-.17,zt?.23:.14),zt?p(Gt,.46,.82):p(Gt,.32,.67));e0(Xt,Nt,.004);for(let Jt=0;Jt<Math.ceil(10*Y);Jt++){const Tt=Xt.clone().lerp(Nt,It());if(et(c,Tt.x,Tt.y,Tt.z,It()*6,It()*6,It()*6,p(It,.075,.124),Pt(It,1)),n0&&Jt%2===0){const Mt=Xt.clone().lerp(Nt,p(It,.72,1));et(f,Mt.x,Mt.y,Mt.z,It()*6,It()*6,It()*6,p(It,.044,.061),Ho(It))}}}}}}const tt=(w,y,_,G,T,R=!1)=>{const E=w===-168.46&&y===11.7&&!Sa(w,y);if(!E&&a(w,y,.3))return;const I=ke(Math.round(w*1009+y*1709)),W=ke(Math.round(y*1777+w*379)),q=new V(w+p(I,-.14,.14),_*.49,y+p(I,-.14,.14));R&&(q.y=2.69);const N=w===-193.2&&y===20.6?go-.04:R||E?-.02:0;j(w,N,y,q.x,q.y,q.z,.16,.11);const J=T?6:5;for(let K=0;K<=J;K++){const U=K*2*Math.PI/J+p(I,-.25,.25),O=K===J?0:G*p(I,.36,.52),L=new V(w+Math.cos(U)*O,_*(K===J?.87:p(I,.65,.78)),y+Math.sin(U)*O);if(R&&K<J){const[,X]=yt(kt,L.x,L.z),F=Wt.smoothstep(X,-2.12,-1.34);L.y+=F*(.285+.033*Math.sin(3.7*U)),L.x-=.11*F*kt.cx,L.z-=.11*F*kt.cz}j(q.x,q.y,q.z,L.x,L.y,L.z,.084,.043);for(let X=0;X<6;X++){const F=U+X*2.4,H=G*p(I,.11,.27),Q=L.clone().add(new V(H*Math.cos(F),G*p(I,-.025,.21),H*Math.sin(F)));j(L.x,L.y,L.z,Q.x,Q.y,Q.z,.034,.012);const te=G*p(I,.14,.21),ce=R&&K<J?.68+.055*Math.sin(F*3.7):.82;fe(Q.x,Q.y,Q.z,te*ce,.84);for(let ae=0;ae<18;ae++){const re=ae*2.4+F,pe=(ae+.5)/9-1,ue=Math.sqrt(1-pe*pe),Me=new V(Math.cos(re)*ue,pe*.84,Math.sin(re)*ue).multiplyScalar(te);R&&K<J&&(Me.multiplyScalar(.93+.1*Math.cos(7*re)),Me.y+=te*.09);const Oe=Q.clone().addScaledVector(Me,.53),Ie=Q.clone().add(Me);j(Q.x,Q.y,Q.z,Ie.x,Ie.y,Ie.z,.011,.004);for(let nt=0;nt<Math.ceil(6+6*Y);nt++){const ot=Ie.clone().lerp(Oe,W()*.42);et(c,ot.x,ot.y,ot.z,p(W,.55,2.25),Math.PI/2-re+p(W,-1.35,1.35),p(W,-.75,.75),p(W,.1,.18),Pt(W,X%3===0?2:0))}}}}return $.push({x:w,z:y,r:.3}),se.push({x:w,z:y,kind:"cicada"}),q},Qe=(w,y,_)=>{const G=w+p(n,-.4,.4),T=y+p(n,-.4,.4);j(w,0,y,G,_,T,.26,.2,D),j(G,_-.6,T,G,_+.15,T,.3,.34,D);const R=26;for(let E=0;E<R;E++){const I=E%3===0,W=I?p(n,.35,.75):p(n,-.45,.1),q=E*2.399+n()*.25;et(m,G,_+(I?.12:0),T,W,q,p(n,-.15,.15),(I?.75:1)*p(n,.9,1.15),Pt(n,2))}$.push({x:w,z:y,r:.35})},rt=(w,y,_)=>{j(w,0,y,w,_*.3,y,.12,.1);const G=new Ao(.06,.5,_-.7,10,6),T=G.getAttribute("position");for(let E=0;E<T.count;E++){const I=T.getY(E)/(_-.7)+.5,W=Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*.5+.04,q=Math.atan2(T.getZ(E),T.getX(E)),N=W*(.9+.15*Math.sin(q*5+I*9));T.setXYZ(E,Math.cos(q)*N,T.getY(E),Math.sin(q)*N)}G.computeVertexNormals(),G.translate(w,.7+(_-.7)/2,y),g.push(G);const R=Math.round(1700*Y);for(let E=0;E<R;E++){const I=n(),W=.6+I*(_-.6),q=.55*Math.sin(Math.min(1,(1-I)*1.25)*Math.PI*.5)*(.85+.25*n())+.05,N=n()*Math.PI*2;et(d,w+Math.cos(N)*q,W,y+Math.sin(N)*q,p(n,-1.2,0),N+Math.PI/2,p(n,-.5,.5),p(n,.13,.18),Pt(n,1))}},[be,_e]=oe(Ne,-2.93,-.24);if(!a(be,_e,.3)){const w=ke(22031),y=q=>{const N=Xe(q),J=S[S.length-1],{radialSegments:K,tubularSegments:U}=J.parameters,O=J.getAttribute("position"),L=O.count-K-1,X=new Mo,F=[];for(let H=1;H<K-1;H++)F.push(0,H+1,H);return X.setFromPoints(Array.from({length:K},(H,Q)=>new V().fromBufferAttribute(O,L+Q))),X.setIndex(F),X.computeVertexNormals(),S.push(X),{limb:N,steps:U,tube:J}},{tube:_}=y([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),G=_.getAttribute("position"),T=_.getAttribute("normal"),R=_.getAttribute("uv");for(let q=0;q<G.count;q++){const N=G.getY(q),J=T.getX(q),K=T.getZ(q),U=J*Ne.cx+K*Ne.cz,O=J*Ne.ax+K*Ne.az;if(R.setXY(q,-2+.112*O,.112*U),N<=.01||N>=1.95)continue;const L=(H,Q)=>1-Wt.smoothstep(Math.abs(N-H),0,Q),X=.025*L(.68,.66)-.017*L(1.42,.49),F=.021*L(.11,.21)+.009*L(.79,.17)+(.009+.021*Math.max(0,O+.35*U))*L(1.26,.24)+.012*L(1.8,.15);G.setXYZ(q,G.getX(q)+J*F+Ne.cx*X,N,G.getZ(q)+K*F+Ne.cz*X)}y([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),y([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),y([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),y([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const E=ke(22034),I=new V,W=(q,N,J)=>{const{limb:K,steps:U}=y([q,N,J]),O=[];for(let X=0;X<11;X++){const F=K.getPointAt(1-Math.floor((10-X)/2)/U),H=X*2.4+w(),Q=p(w,.083,.235),te=F.clone().add(new V(Q*Math.sin(H),p(w,-.08,.2),Q*Math.cos(H)));j(F.x,F.y,F.z,te.x,te.y,te.z,.009,.003,S),O.push([F,te])}const L=Math.round(162*Y)+Math.round(59*Y);for(let X=0;X<L;X++){const[F,H]=O[X%O.length];I.lerpVectors(F,H,p(E,.56,1));const Q=Math.atan2(H.x-F.x,H.z-F.z)+2.4*Math.floor(X/O.length),te=Wt.smoothstep(I.y,2.58,3.32),ce=Pt(E,1).multiplyScalar(p(E,.24,.55)+.19*te);ce.r*=1.1,ce.b*=1.94,et(c,I.x,I.y,I.z,p(E,.9,2.67),Q,p(E,-.72,.72),p(E,.13,.222),ce)}};W([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),W([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),W([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),W([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),W([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),W([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),W([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),W([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),W([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),W([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}tt(-149.3,37,4.6,2.6,!0),tt(-147.2,42.8,4.2,2.4,!0),tt(-168.46,11.7,6,3.4,!1),tt(-163,15.9,5.2,3,!1);{const _=25*Math.PI/180,G=(E,I,W)=>new V(-175.35+E*Math.cos(_)+W*Math.sin(_),Xn+I,7-E*Math.sin(_)+W*Math.cos(_)),T=(E,I=!1)=>{const W=E.map(([ce,ae,re])=>G(ce,ae,re)),q=W.length-1,N=24,J=[],K=[],U=new V,O=new V(0,1,0),L=(ce,ae,re,pe,ue=!1)=>{const Me=new V(1,0,0).cross(ae).normalize(),Oe=ae.clone().cross(Me),Ie=J.length;for(let nt=0;nt<N;nt++){const ot=2*Math.PI*nt/N,Gt=ot+.24*pe+.09*Math.sin(3*pe);U.copy(Oe).multiplyScalar(Math.cos(ot)).addScaledVector(Me,Math.sin(ot));const It=Math.pow(.5+.5*Math.cos(7*Gt+Math.sin(3*ot)),4),a0=Math.hypot(2.65*Math.sin(.5*(ot-1.25-.42*Math.sin(pe))),4.3*(pe-q*.62)),e0=.16*(1-Wt.smoothstep(a0,.05,.59)),ft=.037*Math.sin(3*Gt)+.023*Math.sin(5*Gt+.8),vt=ue?re:re*(.935+ft-.128*It-e0);if(J.push(ce.clone().addScaledVector(U,vt)),!Ie)continue;const dt=Ie+nt,At=Ie+(nt+1)%N;K.push(dt-N,dt,At,dt-N,At,At-N)}};for(let ce=0;ce<=q*6;ce++){const ae=ce/6,re=Math.min(q-1,Math.floor(ae)),pe=W[re].clone().lerp(W[re+1],ae-re),ue=W[re+1].clone().sub(W[re]).normalize();ce===q*6?ue.copy(O):re>0&&ce%6===0&&ue.add(W[re].clone().sub(W[re-1]).normalize()).normalize();const Me=Wt.lerp(E[re][3],E[re+1][3],ae-re);L(pe,ue,Me,ae)}const X=W[q],F=E[q][3],H=(ce,ae)=>L(X.clone().addScaledVector(O,ce*F),O,ae*F,q+ce,!0);I?(H(.45,.835),H(.86,.49)):(H(.38,.9),H(.7,.71),H(.77,.59),H(.69,.49));const Q=new Mo().setFromPoints(J);Q.setIndex(K),Q.computeVertexNormals(),P.push(Q);const te=(ce,ae)=>{const re=new Mo().setFromPoints(ce),pe=[];for(let ue=1;ue<N-1;ue++)pe.push(0,ae?ue:ue+1,ae?ue+1:ue);return re.setIndex(pe),re.computeVertexNormals(),re};P.push(te(J.slice(0,N),!0)),(I?P:ee).push(te(J.slice(-N),!1))};T([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),T([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),T([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),T([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),T([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const R=ke(122205);for(const[E,I,W,q]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const N=G(E,I,W);for(let J=0;J<16;J++){const K=J*2.4;et(c,N.x+q*.68*Math.cos(K),N.y+q*.68,N.z+q*.68*Math.sin(K),p(R,.2,1.4),K,0,p(R,.07,.14),Pt(R,2))}}$.push({x:-175.35,z:7,r:.3}),se.push({x:-175.35,z:7,kind:"cicada"})}const Ye=tt(-158.37,62.56,4,2.2,!0,!0);tt(-139,47,5,3,!1),tt(-166.5,79.7,4.2,2.4,!0);const wt=Zt();Qe(-188.4,75.6,9),wt();for(const[w,y,_]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])Qe(w,y,_);const ut=Zt();Qe(-190,12,10),rt(-187.5,22,9),rt(-187,18,8.5),ut(),tt(-193.2,20.6,5.7,3.6,!1);for(const[w,y,_]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])rt(w,y,_);const xt=(w,y,_)=>{for(let T=0;T<34;T++){const R=T/34,E=.15+R*1.15,I=new ct(p(n,.1,.14),p(n,.2,.25),p(n,.15,.19));et(u,w,.04,y,-E,T*2.399+n()*.2,0,_*(1.05-R*.45)*p(n,.9,1.1),I)}$.push({x:w,z:y,r:.35*_+.2})},lt=(w,y,_=1)=>{for(let G=0;G<12;G++){const T=n()*6.3,R=p(n,.1,.6);j(w,0,y,w+Math.sin(T)*Math.sin(R)*.5*_,Math.cos(R)*.5*_,y+Math.cos(T)*Math.sin(R)*.5*_,.012*_,.01*_),et(u,w+Math.sin(T)*Math.sin(R)*.5*_,Math.cos(R)*.5*_,y+Math.cos(T)*Math.sin(R)*.5*_,-R-.2,T,p(n,-.3,.3),p(n,.5,.75)*_,Pt(n,0))}for(let G=0;G<4;G++){const T=w+p(n,-.25,.25),R=p(n,.85,1.1)*_,E=y+p(n,-.25,.25);j(w,0,y,T,R,E,.009*_,.005*_),et(i,T,R,E,0,n()*6,1.4,.06,new ct(.8,.28,.03))}$.push({x:w,z:y,r:.4})},Ut=Zt();Qe(-169.9,11.6,5.4),Ut(),Qe(-169.7,28.4,4.3),lt(-178.87,26.5,2.4),lt(-178.15,26.19,2.1),lt(-172.2,28.4),xt(-178,28.1,.75);const Ot=Zt();xt(-183.1,12.5,.9),Ot(),xt(-169.4,12.2,.7);const Dt=(w,y,_,G,T,R,E=0,I=0)=>{const W=Math.hypot(_-w,G-y),q=(_-w)/W,N=(G-y)/W,J=new vo(W-E,T-.08,R-.1);if(I>0){const U=J.getAttribute("position");for(let O=0;O<U.count;O++)U.getX(O)<0&&U.setX(O,U.getX(O)+I)}J.rotateY(-Math.atan2(N,q)),J.translate((w+_-E*q)/2,(T-.08)/2,(y+G-E*N)/2),g.push(J);const K=Math.round(W*R*260*Y);for(let U=0;U<K;U++){const O=p(n,0,W-E),L=n();let X=p(n,-.5,.5)*R,F=p(n,.05,T);L<.4?F=T+p(n,-.04,.02):X=(L<.7?-.5:.5)*R+p(n,-.03,.03);const H=O<I?ho([d.mats,d.cols]):void 0;et(d,w+q*O-N*X,F,y+N*O+q*X,p(n,-1.5,1.5),n()*6.3,p(n,-1,1),.07*p(n,.8,1.2),Pt(n,1)),H==null||H()}for(let U=.3;U<W-E;U+=.6)$.push({x:w+q*U,z:y+N*U,r:R*.5+.05})};for(const[w,y,_]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const G=w<=.2?Zt(!0):void 0,T=w===3.1?4.75-w:0;Dt(...oe(kt,w,1.23),...oe(kt,y,1.23),_,.59,0,T);for(let R=w+.28;R<y;R+=.47){const[E,I]=oe(kt,R,1.11),W=R<w+T?Zt(!0):void 0;ie(E,_-.1,I,.24,95,0,c,.072,{col:()=>new ct(.36,.45,.84),frac:.24,sc:i,size:.043}),W==null||W()}G==null||G()}{const w=ke(22862540),y=new vo(2,2,2,27,9,6).toNonIndexed(),_=y.getAttribute("position");for(let te=0;te<_.count;te++){const ce=_.getX(te),ae=_.getY(te),re=_.getZ(te),pe=Wt.smoothstep(ae,.35,1),ue=1-Wt.smoothstep(ce,-1,-.74),Me=1.63+1.49*ce+ue*(.093*re*re+.06*pe),Oe=Wt.smoothstep(Me,2.02,3.1),Ie=1.29-.15*ue+.044*Math.sin(Me*5+re)+.024*Math.cos(13*Me-re)-.047*re*re,nt=Wt.lerp(Ie,1.46,Oe),ot=ae===-1?-.01:.24+(nt-.24)*(.5+.5*ae),Gt=Wt.clamp(.235+.2*Me,.425,.835),It=1-Wt.smoothstep(ot-Gt,.03,.35),a0=1.284+re*(.235-.042*pe-.046*ue)+.013*Math.sin(9*Me+ae),e0=Wt.lerp(a0,1.23+.245*re,Oe),ft=Wt.lerp(e0,.984+.009*Math.sin(13*Me),It*Math.max(0,-re)),[vt,dt]=oe(kt,Me,ft);_.setXYZ(te,vt,ot,dt)}y.computeVertexNormals(),g.push(y);const G=new V,T=new V,R=new V,E=new V,I=new V,W=new V,q=new V,N=new B0,J=new V,K=new V,U=ke(25402286),O=ke(22862541),L=new Ro(G,T,R);for(let te=0;te<_.count;te+=3){G.fromBufferAttribute(_,te),T.fromBufferAttribute(_,te+1),R.fromBufferAttribute(_,te+2),L.getNormal(E);const ce=-E.x*kt.cx-E.z*kt.cz,ae=-E.x*kt.ax-E.z*kt.az,re=Math.max(.08,ce,ae*1.52,E.y*.55),pe=Math.floor(685*Math.sqrt(Y)*L.getArea()*re+w());for(let ue=0;ue<pe;ue++){q.lerpVectors(G,T,w()).lerp(R,1-Math.sqrt(w()));const[Me,Oe]=yt(kt,q.x,q.z);if(q.y<Math.min(.87,Math.max(.45,.26+.2*Me)))continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,U()*Math.PI);const Ie=Wt.smoothstep(q.y,.58,1.37),nt=Wt.smoothstep(Me,2.16,3.1),ot=Wt.smoothstep(Me,.31,2.95)*(.36+.64*Ie),Gt=Pt(U,U()<.26+.55*ot?2:1).multiplyScalar((p(U,.86,1.51)+.28*Ie)*(1+.19*ot));Gt.r*=1+.28*Ie+.21*ot,Gt.b*=1-.14*Ie-.17*ot;for(const It of[-1,1]){I.copy(W).multiplyScalar(It).addScaledVector(E,p(U,.27,.83)),I.y+=p(U,-.21,.16)+.25*Ie,I.normalize(),J.crossVectors(I,E).normalize().applyAxisAngle(I,p(U,-.62,.62)),N.makeBasis(J,I,K.crossVectors(J,I));const a0=.89*(Oe-.921);N.scale(K.setScalar(Math.min(a0,p(U,.049-.01*nt,.09-.025*nt)))).setPosition(q),d.add(N,Gt.clone().multiplyScalar(p(U,.79,1.18)))}if(q.y>1.01&&Oe<1.26&&O()<.031){const It=new ct(.35,.48,.91).multiplyScalar(p(O,.81,1.13));for(let a0=0;a0<4;a0++)et(i,q.x,q.y,q.z,O()*6,a0*2.4,O()*6,p(O,.024,.043),It)}}}const X=new vo(2,2,2,20,9,5).toNonIndexed(),F=X.getAttribute("position");for(let te=0;te<F.count;te++){const ce=F.getX(te),ae=F.getY(te),re=F.getZ(te),pe=4.033+.941*ce,ue=Wt.smoothstep(pe,3.1,3.44),Me=Wt.smoothstep(pe,3.77,4.38),Oe=Me*Math.sin(Math.PI*Wt.clamp((pe-3.77)/1.31,0,1)),Ie=re*re*Wt.smoothstep(ae,.48,1),ot=.588+(1.46+ue*(.029+.019*Math.sin(pe*9+re)-.043*Ie)+Oe*(.21-.109*Ie+.016*Math.cos(21*pe))-.588)*(.5+.5*ae),Gt=Wt.smoothstep(ot,.845,1.22),a0=1.23+(.245+ue*(.009*Math.sin(pe*11+ae)-.046*Ie)+Oe*(.02-.08*ae*ae))*re+ue*(.042-.018*Me)*(1-Gt),[e0,ft]=oe(kt,pe,a0);F.setXYZ(te,e0,ot,ft)}X.computeVertexNormals(),g.push(X);const H=ke(22862544),Q=ke(22862555);for(let te=0;te<F.count;te+=3){L.setFromAttributeAndIndices(F,te,te+1,te+2),L.getNormal(E);const ce=-E.x*kt.cx-E.z*kt.cz,ae=Math.max(0,ce,E.y*.36),re=Math.floor(1990*Math.sqrt(Y)*L.getArea()*ae+H());for(let pe=0;pe<re;pe++){q.lerpVectors(G,T,H()).lerp(R,1-Math.sqrt(H()));const[ue,Me]=yt(kt,q.x,q.z);if(q.y<.865)continue;const Oe=Wt.smoothstep(ue,3.82,4.49),Ie=p(H,.042,.067)+Oe*p(H,.009,.032),nt=Math.min(Ie,.88*(5.02-ue),.88*(Me-.922));if(nt<.029)continue;W.set(0,1,0),Math.abs(E.y)>.94&&W.set(1,0,0),W.cross(E).normalize().applyAxisAngle(E,H()*6.28),I.copy(W).addScaledVector(E,p(H,.36,1.12)),I.y+=p(H,-.17,.56),I.normalize(),J.crossVectors(I,E).normalize().applyAxisAngle(I,p(H,-.58,.58)),N.makeBasis(J,I,K.crossVectors(J,I)),N.scale(K.setScalar(nt)).setPosition(q);const ot=Wt.smoothstep(q.y,.86,1.45),Gt=Wt.smoothstep(ue+.055*Math.sin(18*q.y),4.13,4.97),It=Pt(H,H()<.81-.19*Oe?2:0);It.r*=1.31+.19*ot-.09*Oe,It.b*=.78-.09*ot+.12*Oe,It.multiplyScalar((p(H,.94,1.82)+ot*.42)*(.8+.2*ot)*(1-.35*Gt)),d.add(N,It),ce>.55&&Q()<Oe*(.13+.32*Gt)*ot&&(I.applyAxisAngle(E,p(Q,1.45,3.17)),J.crossVectors(I,E).normalize(),N.makeBasis(J,I,K.crossVectors(J,I)),N.scale(K.setScalar(nt*p(Q,.72,.98))).setPosition(q),d.add(N,It.multiplyScalar(p(Q,1.15,1.45))))}}}const bt=ke(31702363),m0=[];for(const w of[-1,1]){const y=oe(Kt,-.3,w*1.6),_=oe(Kt,-3.7,w*1.6),G=w>0,T=d.mats.length;Dt(...y,..._,G?1.1:.74,.68),(F1=g.pop())==null||F1.dispose();const R=new vo(2,2,2,32,7,8).toNonIndexed(),E=R.getAttribute("position");for(let O=0;O<E.count;O++){const L=E.getX(O),X=E.getY(O),F=E.getZ(O),H=.5+.5*X,Q=Wt.smoothstep(L,.76,1),ce=(G?.159+.056*Wt.smoothstep(H,.03,.21):.182+.021*Math.cos(14*L)-.082*X*X)*(1-.19*H**7),ae=(G?.375-.156*Wt.smoothstep(H,.07,.27):.36)*(1-L)/2+1.8*(1+L)+Q*ce*Math.sqrt(Math.max(0,1-F*F)),re=G?1.63-.087*ae-.061*F*F+.042*Math.sin(5*ae+F)-.09*Q:.135+.4*Math.exp(-((ae-.68)**2)/.32)+.053*Math.sin(8*ae)+.026*Math.cos(17*ae+F),pe=Wt.lerp(G?.448:-.009,re,H),[ue,Me]=oe(Kt,-ae,1.6*w-F*ce+.008*Math.sin(11*ae+X));E.setXYZ(O,ue,pe,Me)}R.computeVertexNormals(),g.push(R);const I=new Ro,W=new V,q=new V,N=new V,J=new V,K=new V(0,1,0);let U=T;for(let O=0;O<E.count;O+=3){if(I.a.fromBufferAttribute(E,O),I.b.fromBufferAttribute(E,O+1),I.c.fromBufferAttribute(E,O+2),I.getNormal(W),W.y<-.6)continue;const L=-w*(W.x*Kt.cx+W.z*Kt.cz),X=Math.max(.35,L,W.y*.81),F=Math.floor(575*Math.sqrt(Y)*X*I.getArea()+bt());for(let H=0;H<F;H++){if(q.lerpVectors(I.a,I.b,bt()).lerp(I.c,1-Math.sqrt(bt())),q.y<(G?.568:.039))continue;const[Q,te]=yt(Kt,q.x,q.z);if(Q>-.32)continue;J.copy(Math.abs(W.y)>.95?new V(1,0,0):K).cross(W).normalize().applyAxisAngle(W,bt()*Math.PI*2),N.copy(J).addScaledVector(W,p(bt,.44,1.41)),N.y+=p(bt,-.48,.21),N.normalize(),J.crossVectors(N,W).normalize().applyAxisAngle(N,p(bt,-.58,.58));const ce=Math.min(3.6,Math.max(.6,Math.round(-Q/.6)*.6)),ae=Q>-.87?.12:.389-Math.hypot(Q+ce,te-1.6*w),re=Math.min(p(bt,.053,.091),ae/1.1,(q.y-(G?.508:0))/1.1),pe=new B0().makeBasis(J,N,J.clone().cross(N)).scale(new V(re,re,re)).setPosition(q),ue=Pt(bt,bt()<.36?2:1).multiplyScalar(p(bt,.68,1.49));ue.r*=1.21,U<d.mats.length?(d.mats[U]=pe,d.cols[U++]=ue):m0.push([pe,ue])}}}Dt(o0.x0+.6,o0.z1-.55,o0.x1-2.2,o0.z1-.55,.85,.7);const y0=Zt();Dt(o0.x0+.5,o0.z0+.8,o0.x0+.5,o0.z1-2.6,.95,.7),y0();const _0=Zt();Dt(o0.x0+1.2,o0.z0+.5,o0.x1-3,o0.z0+.5,.8,.6),_0();const v0=(w,y,_)=>{const{point:G,rise:T,dx:R,dz:E}=us[w],{inset:I,depth:W=.7,height:q=.9}=da,N=_-y,J=2.31*w,K=Q=>{const te=Q+J;return q+.047*Math.sin(4.1*te)+.039*Math.sin(7.6*te+J)+.024*Math.sin(15.1*te)+(w>=4?.047:0)},U=(Q,te)=>W*.41+Math.sin(Math.PI*te)*(.072+.044*Math.sin(5.1*Q+J)+.021*Math.cos(12*Q+3*te))-.072*te**6,O=new vo(N,1,1,Math.ceil(N/.14),5,4),L=O.getAttribute("position");for(let Q=0;Q<L.count;Q++){const te=L.getX(Q)+N/2+y,ce=L.getY(Q)+.5,ae=L.getZ(Q)*2,re=ae>0?U(te,ce):W*.41-.039*ce**5;L.setY(Q,ce*(K(te)-.044-.072*ae**4)),L.setZ(Q,ae*re)}O.computeVertexNormals(),O.rotateY(-Math.atan2(E,R));const[X,F]=G((y+_)/2,I);g.push(O.translate(X,T,F));const H=ke(2206e3+w);for(let Q=0;Q<N*650*Y;Q++){const te=p(H,y,_),ce=H(),ae=ce<.32,re=ae?1:p(H,.14,.98),pe=ae?p(H,-1,1):ce<.86?1:-1,ue=pe*(pe>0?U(te,re):W*.41-.039*re**5),[Me,Oe]=G(te,I-ue-p(H,-.012,.049)),Ie=re*(K(te)-.072*pe**4)+p(H,-.032,.021),nt=.5+.3*Math.sin(3.8*te+J)+.2*Math.sin(10.9*te+J),ot=Pt(H,H()<.13+.52*nt?2:1);ot.r*=1.23+.32*nt,ot.g*=.68+.21*nt,ot.multiplyScalar((.54+.68*re)*(.68+.69*nt)),et(d,Me,T+Ie,Oe,H()*6,Q*2.4,H()*6,p(H,.064,.11),ot)}};for(const[w,y]of[[a2,ii],[da,us]]){const _=y===us,G=ke(_?22062204:22052204),{inset:T,depth:R=.7,height:E=.9}=w;for(const I of w.edges){const{solid:W,len:q,dx:N,dz:J,rise:K,point:U}=y[I];for(const[O,L]of W){const X=O+(_&&I===4?.48:O>0?.12:I===0?.15:-.08),F=L-(_?I===2?.48:I===8?.84:-.08:L<q||I===1?.12:I===6?.15:-.08);if(_){v0(I,X,F);continue}const[H,Q]=U((X+F)/2,T),te=new vo(F-X,E-.075,R-.12);te.rotateY(-Math.atan2(J,N)),g.push(te.translate(H,K+(E-.075)/2,Q));for(let ce=0;ce<(F-X)*650*Y;ce++){const ae=p(G,X,F),re=G(),pe=E+.025*Math.sin(ae*6)+.013*Math.sin(ae*11),ue=re<.38?pe+p(G,-.036,.02):p(G,.09,pe),Me=re<.38?p(G,-.5,.5):re<.82?-.46:.46,[Oe,Ie]=U(ae,T+R*Me+p(G,-.025,.025)),nt=Pt(G,G()<.22?2:1).multiplyScalar(.64+.52*ue);et(d,Oe,K+ue,Ie,G()*6,ce*2.4,G()*6,p(G,.052,.092),nt)}}}}{const w=(q,N,J)=>{const[K,U]=oe(Kt,q,N);return new V(K,J,U)},y=(q,N,J)=>{const K=new Cs(q),U=6*(q.length-1),O=[],L=[],X=[],F=(N[0]+N[N.length-1])*.5;for(let ce=0;ce<=U;ce++){const ae=K.getPoint(ce/U),re=Math.min(q.length-2,Math.floor(ce/6)),pe=Wt.lerp(N[re],N[re+1],ce/6-re);for(let ue=0;ue<J;ue++){const Me=ue*2*Math.PI/J,Oe=.032*Math.sin(5*Me+ce*.113)+.022*Math.cos(9*Me-ce*.12),Ie=pe*(1+Oe+.031*Math.sin(2.44*ce+2*Me));if(X.push(-2+F*Math.cos(Me),F*Math.sin(Me)),O.push(ae.x+Ie*Math.cos(Me),ae.y+(ce===0||ce===U?0:.008*Math.sin(3*Me+ce)),ae.z+Ie*Math.sin(Me)),ce===U)continue;const nt=ce*J+ue,ot=ce*J+(ue+1)%J;L.push(nt,nt+J,ot,ot,nt+J,ot+J)}}const H=U*J,Q=H+J;O.push(...q[0].toArray(),...q[q.length-1].toArray());for(let ce=0;ce<J;ce++){const ae=(ce+1)%J;L.push(Q,ce,ae,Q+1,H+ae,H+ce)}const te=new Mo;te.setAttribute("position",new G0(O,3)),X.push(-2,0,-2,0),te.setAttribute("uv",new G0(X,2)),te.setIndex(L),te.computeVertexNormals(),P.push(te)},_=w(-6.022,1.554,2.236),G=w(-5.93,1.078,2.84),T=w(-5.75,.55,3.5),R=w(-5.88,.046,4.39),E=w(-5.49,1.26,3.946);y([w(-7.567,1.724,-.051),w(-7.28,1.66,.6),w(-6.78,1.619,1.25),w(-6.36,1.58,1.75),_,G,T],[.202,.177,.161,.146,.142,.123,.109],20),y([G,w(-5.993,.71,3.491),R],[.086,.072,.054],12),y([_,w(-5.711,1.624,2.903),w(-5.638,1.463,3.268),E],[.107,.092,.074,.056],12);const I=ke(31702974),W=(q,N,J)=>{const K=I()*6.28;for(let U=0;U<N;U++){const O=U/(N-1),L=-2.49+2.69*O+p(I,-.17,.17),X=K+2.4*U+p(I,-.146,.146),F=J*p(I,.69,1)*(1-.35*(1-O)**4),H=Pt(I,2).multiplyScalar(p(I,.71,1.32)*(1-.57*O));H.r*=1.13+.89*O**6,H.b*=.78,et(A0,q.x,q.y,q.z,L,X,p(I,-.36,.36),F,H)}};W(T,104,1.175),W(R,87,1.034),W(E,78,.96)}{const w=20*Math.PI/180,y=Math.cos(w),_=Math.sin(w),G=Math.round(9e3*Y);for(let T=0;T<G;T++){const R=p(n,o0.x0+.9,o0.x1-.3),E=p(n,o0.z0+.9,o0.z1-1);if(Sa(R,E))continue;const I=new ct(p(n,.05,.1),p(n,.12,.2),p(n,.025,.045)),W=p(n,-.35,.35),q=n()*6.3,N=p(n,-.3,.3),J=p(n,.06,.11),K=R+169.65,U=E-18.1;if(Math.abs(y*K-_*U)<.59+.06&&Math.abs(_*K+y*U)<.42+.06)continue;const O=Wt.smoothstep(Math.hypot(R+169,E-20),1.6,3.4);et(v,R,0,E,W,q,N,J*(.36+.64*O),I)}}for(const w of B1.trees.slice(1)){const[y,_]=w.point;j(y,0,_,y,w.trunk+.54,_,.065,.04),ie(y,w.trunk+w.crownHeight/2,_,w.crown/2,960,1,c,.076),$.push({x:y,z:_,r:.15})}for(const w of xs.cypresses)rt(w.at[0],w.at[1],w.height);for(const w of Ws.planters){const y=w.id===xs.lamp.bed?Zt(!0):void 0,_=(w.o[0]+w.o[1])/2;Dt(...oe(eo,w.s[0],_),...oe(eo,w.s[1],_),w.planting.height,.34);for(let G=w.s[0]+.2;G<w.s[1];G+=.37){const[T,R]=oe(eo,G,_),E=w.id==="elena-south-east-bed-mouth"&&G<1.8,I=p(x0,1.14,1.38);ie(T,E?I-.075:I,R,E?.159:.245,126,0,c,.068,{col:()=>new ct(.85,.15,.025),frac:.12,sc:i,size:.044})}y==null||y()}{const w=ke(23302358),y=ke(23302367),_=new vo(2,2,2,32,10,4).toNonIndexed(),G=_.getAttribute("position");for(let pe=0;pe<G.count;pe++){const ue=G.getX(pe),Me=G.getY(pe),Oe=G.getZ(pe),Ie=1-Wt.smoothstep(ue,-1,-.72),nt=Wt.smoothstep(Me,.38,1),ot=3.51+1.64*ue+Ie*.07*Oe*Oe-.035*(1-Ie)*nt,It=.097+(1.28-.94*Ie+.042*Math.cos(6*ot+Oe)+.026*Math.sin(15*ot)-.042*Oe*Oe-.097)*(.5+.5*Me),a0=Wt.smoothstep(It,.16,.39),e0=.012*Math.sin(11*ot+5*Me),ft=-1.125+.072*Oe+a0*(.041-.014*nt+e0+Oe*(.047-.021*nt-.021*Ie)),[vt,dt]=oe(eo,ot,ft);G.setXYZ(pe,vt,It,dt)}_.computeVertexNormals(),g.push(_);const T=new Ro,R=new V,E=new V;for(let pe=0;pe<G.count;pe+=3){T.setFromAttributeAndIndices(G,pe,pe+1,pe+2),T.getNormal(R);const ue=R.x*eo.cx+R.z*eo.cz,Me=Math.max(ue,Math.abs(R.x*eo.ax+R.z*eo.az),R.y,0),Oe=Math.floor(T.getArea()*Me*2130*Math.sqrt(Y)+w());for(let Ie=0;Ie<Oe;Ie++){E.lerpVectors(T.a,T.b,w()).lerp(T.c,1-Math.sqrt(w()));const[,nt]=yt(eo,E.x,E.z),ot=Math.min(p(w,.052,.085),.87*(nt+1.222),.87*(E.y-.153));if(ot<.036)continue;const Gt=Pt(w,w()<.24?2:0).multiplyScalar(p(w,.86,1.53)+.32*E.y);if(et(d,E.x,E.y,E.z,p(w,.34,2.57),w()*6.28,w()*6.28,ot,Gt),E.y>1.13&&ue>.2&&y()<.012)for(let It=0;It<4;It++)et(i,E.x,E.y,E.z,y()*6,It*2.4,y()*6,.036,new ct(.87,.081,.018))}}const I=ke(23302196),W=xs.lamp,q=u.geo.getAttribute("position");for(const[pe,ue,Me]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Oe=0;Oe<46;Oe++){const[Ie,nt]=oe(eo,pe+p(I,-.036,.036),ue+p(I,-.018,.018)),ot=p(I,.54,1.18)*Me;Ts.set(-p(I,.16,1.08),2.4*Oe,p(I,-.3,.3),"YXZ"),Bs.compose(Un.set(Ie,.104,nt),$n.setFromEuler(Ts),Os.setScalar(ot));let Gt=!0;for(let It=0;It<q.count;It++){E.fromBufferAttribute(q,It).applyMatrix4(Bs);const[a0,e0]=yt(eo,E.x,E.z),ft=.094*ot*Math.abs(q.getY(It));if(e0-ft<-1.239||e0+ft>-.856||Math.hypot(a0-W.s,e0-W.o)<.096+ft||E.y-ft<.168&&(a0-ft<.982||e0-ft<-1.218||e0+ft>-1.032)){Gt=!1;break}}Gt&&u.add(Bs,Pt(I,2).multiplyScalar(p(I,.71,1.85)))}const N=ke(2265067);for(let pe=0;pe<24;pe++){const[ue,Me]=oe(eo,1.143+p(N,-.012,.012),-1.541+p(N,-.012,.012)),Oe=p(N,.19,1.03);et(u,ue,-.001,Me,-Oe,.55+p(N,-.23,.305),p(N,-.09,.09),p(N,.073,.114)+.033*Oe,Pt(N,2).multiplyScalar(p(N,.82,1.68)))}const J=(pe,ue,Me)=>{const[Oe,Ie]=oe(eo,pe,ue);return new V(Oe,Me,Ie)},K=ke(22872330),U=new V,O=(pe,ue,Me,Oe)=>j(pe.x,pe.y,pe.z,ue.x,ue.y,ue.z,Me,Oe),L=[1.848,-1.073,1.288];let X=J(1.88,-1.146,.096);for(const[pe,ue,Me,Oe]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...L,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Ie=J(pe,ue,Me);O(X,Ie,.015,.011),X=Ie;for(let nt=0;nt<4;nt++){const ot=pe-Oe*(1-.45*nt),Gt=nt===0?-.963:p(K,-1.09,-.976),It=J(ot,Gt,Me+p(K,-.075,.156));O(Ie,It,.007,.003);for(let a0=0;a0<Math.round(48*Y);a0++)U.lerpVectors(Ie,It,K()),et(c,U.x,U.y,U.z,K()*3,2.4*a0,K()*6,p(K,.038,.081),Pt(K).multiplyScalar(p(K,.92,1.64)));if(nt===0&&(Me<.4||Me>1.2))for(let a0=0;a0<9;a0++)U.lerpVectors(Ie,It,p(K,.7,1)),et(i,U.x,U.y,U.z,2.4*a0,K()*6,K()*6,p(K,.023,.043),new ct(.92,p(K,.035,.14),.012))}}const F=ke(22872358),H=(pe,ue,Me,Oe=1)=>{const Ie=new V,nt=new V,ot=new V,Gt=new V,It=new V,a0=new B0;let e0=F()*Math.PI;for(const[ft,vt,dt]of ue){const At=J(ft,vt,dt);O(pe,At,Me,.76*Me),Me*=.76,Ie.subVectors(At,pe).normalize();const Rt=.011/(Y*pe.distanceTo(At));for(let Ht=Rt*F();Ht<1;Ht+=Rt*p(F,.49,1.69)){U.lerpVectors(pe,At,Ht),e0+=p(F,.88,2.18),nt.set(0,1,0),Math.abs(Ie.y)>.93&&nt.set(1,0,0),nt.cross(Ie).normalize().applyAxisAngle(Ie,e0);const _t=Oe*p(F,.039,.067)*(.83+Math.min(.25,55*Me));for(const zt of[-1,1]){ot.copy(nt).multiplyScalar(zt).applyAxisAngle(Ie,p(F,-.35,.35)),ot.addScaledVector(Ie,p(F,.16,.85)),ot.y+=p(F,-.24,.42),ot.normalize(),Gt.crossVectors(ot,Ie).normalize().applyAxisAngle(ot,p(F,-.89,.89)),a0.makeBasis(Gt,ot,It.crossVectors(Gt,ot)),a0.scale(It.setScalar(_t*p(F,.72,1.07))).setPosition(U);const Bt=Pt(F,F()<.3?2:0).multiplyScalar(p(F,.79,1.53));c.add(a0,Bt)}}pe=At}return pe},Q=H(J(...L),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),te=H(Q,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),ce=H(Q,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);H(te,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),H(te,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const ae=H(J(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),re=H(ae,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);H(ae,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),H(ae,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),H(re,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),H(re,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),H(re,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),H(ce,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),H(ce,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const w of Ta){const[y,_,G,T]=w;for(let R=0;R<3800*Y;R++){const E=n(),I=n(),W=L=>(1-I)*(y[L]+(_[L]-y[L])*E)+I*(T[L]+(G[L]-T[L])*E),q=W(0),N=W(1),J=p(n,-.38,.38),K=n()*6.28,U=p(n,.035,.076),O=Pt(n,2);Math.hypot(q+154.68,N-61.42)<.445||et(v,q,.098,N,J,K,0,U,O)}}{const w=ke(23422539);for(let y=0;y<3;y++){const _=y*2.4;for(let G=0;G<5;G++){const T=_+p(w,-.35,.39),R=.094+.016*G+p(w,-.007,.007),E=new Yo(1,0);E.scale(p(w,.013,.027),p(w,.007,.014),p(w,.021,.043)),E.rotateY(T+p(w,-.82,.82)),E.translate(T0+R*Math.sin(T),.095,L0+R*Math.cos(T)),b.push(E)}}for(let y=0;y<37;y++){const _=w()*Math.PI*2,G=p(w,.137,.257),T=T0+G*Math.sin(_),R=L0+G*Math.cos(_),E=w()<.39,I=Math.floor(p(w,3,8));for(let W=0;W<I;W++){const q=E?new ct(.29,.19,.058):Pt(w,2),N=p(w,.022,.047);Ts.set(p(w,.43,1.26),_+W*2.4,p(w,-.21,.21),"YXZ"),Un.set(T+p(w,-.009,.009),.097,R+p(w,-.009,.009)),Os.set(N*p(w,1.55,2.65),N,N),v.add(Bs.compose(Un,$n.setFromEuler(Ts),Os),q.multiplyScalar(p(w,.61,1.32)))}}}for(const w of[-1,1]){const[y,_]=oe(R0,-1.55,w*1.34);for(let R=0;R<24;R++)et(h,y,c0+.08,_,-p(x0,.14,.83),R*2.4,0,p(x0,.65,1.42),Pt(x0,0));const[G,T]=oe(R0,Io-1.65,w*.83);A.obox(G,T,1,0,.013,.013,2.82,3.46),ie(G,2.78,T,.36,325,1,c,.075);for(let R=0;R<6;R++){const E=R*2.39;for(let I=0;I<11;I++)et(c,G+Math.cos(E)*.22,2.73-I*.05,T+Math.sin(E)*.22,2.1,E+I,0,.135,Pt(x0,0))}}Qe(-122.57,81.95,7.1),tt(-138.07,82.45,4.3,2.2,!0),tt(-142.07,86.45,5.7,3.4,!1),tt(-139.07,98.45,5.5,2.6,!1);for(const[w,y]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])lt(w,y,2.6);Dt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let w=0;w<32;w++){const y=w/32,_=-138.39+y*3.68,G=90.36+y*8.22;ie(_,p(x0,1.27,1.48),G,p(x0,.21,.32),90,1,c,.085,{col:()=>new ct(.71,.024,.04),frac:.085,sc:i,size:.057})}Dt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let w=0;w<9;w++)ie(-134.95-w*.2,1.37,98.66+w*.12,.235,80,1,c,.08,{col:()=>new ct(.71,.024,.04),frac:.09,sc:i,size:.055});Dt(-135.95,83.3,-125,82.1,1.15,.65),Dt(-124.9,82.1,-118.3,83.5,1.14,.69),Dt(-118.2,86.22,-117.1,93.57,1.04,.85),Dt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[w,y]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])lt(w,y,2.38);tt(-112.4,84.9,5.7,3.3,!1),Qe(-111.8,89.3,8.7),rt(-115.2,86.8,5.4);const qt=ke(23612202);for(const w of[-1,1]){const y=(E,I,W)=>{const[q,N]=oe(Ne,so.a0+E,w*I);return[q,Ke+W,N]},_=y(.58,1.18,0),G=y(.26,1.09,1.19),T=y(.205,.99,2.28);j(..._,...G,.031,.019),j(...G,...T,.019,.013);const R=w>0?6:3;for(let E=0;E<R;E++){const I=.24+.77*E/(R-1),W=w>0&&(E===2||E===4||E===5),q=y(.095,I+.08,2.47+qt()*.055),N=y(-.21,I,W?2.74+qt()*.26:2.45+qt()*.12);j(...T,...q,.01,.007),j(...q,...N,.007,.004);const J=y(-.25,I-.08,N[1]-Ke-.16);j(...N,...J,.004,.002);for(const[K,U]of[[q,N],[N,J]])for(let O=0;O<29*Y;O++){const L=qt(),X=K[0]+L*(U[0]-K[0]),F=K[1]+L*(U[1]-K[1]),H=K[2]+L*(U[2]-K[2]);et(c,X,F,H,qt()*3,O*2.4,qt()*6,p(qt,.064,.125),Pt(qt,1).multiplyScalar(p(qt,.78,1.68))),W&&O%4===0&&et(f,X,F,H,qt()*6,qt()*6,qt()*6,.078,Ho(qt))}}}const Lt=ke(2361),z0=(w,y,_=.065)=>{const[G,T]=oe(Ne,so.a1-_,w);return[G,Ke+y,T]},F0=z0(-.74,.65),co=z0(-.49,1.06);j(...z0(-1.09,0,.2),...F0,.026,.018),j(...F0,...co,.018,.012);for(const w of[-.96,-.69,-.38,-.16,.31,.72,.94]){const y=z0(w*.78-.13,p(Lt,1.43,1.89)),_=z0(w,p(Lt,1.94,2.24),.1);j(...co,...y,.008,.005),j(...y,..._,.005,.002);for(let G=0;G<42*Y;G++){const T=Lt(),R=y[0]+T*(_[0]-y[0]),E=y[1]+T*(_[1]-y[1]),I=y[2]+T*(_[2]-y[2]);et(c,R,E,I,Lt()*3,G*2.4,Lt()*6,p(Lt,.055,.098),Pt(Lt,1))}}const I0=(w,y,_,G,T,R,E)=>{const I=y<0||w<0,W=I?.138:.385,q=ke(E),N=new Yo(1,3),J=N.getAttribute("position"),K=X=>Math.sign(X)*Math.pow(Math.abs(X),I?.47:.86),U=W+T*.42;for(let X=0;X<J.count;X++){const F=J.getX(X),H=J.getY(X),Q=J.getZ(X),te=Math.sin(8*F+4*H+12*Q+E),ce=y+G*K(Q),[ae,re]=oe(ro,-w+_*K(F)+.0101*ce,ce);J.setXYZ(X,ae,U+T*K(H)*(.58+.045*te),re)}N.computeVertexNormals(),g.push(N);const O=new V,L=new V;for(let X=0;X<R*Y;X++){const F=3*Math.floor(q()*J.count/3);if(O.fromBufferAttribute(J,F).lerp(L.fromBufferAttribute(J,F+1),q()),O.lerp(L.fromBufferAttribute(J,F+2),1-Math.sqrt(q())),O.y<(I?.198:W+.004))continue;const H=Wt.smoothstep(O.y,U,W+T),Q=Pt(q,1).multiplyScalar(p(q,.65,1.28)+.46*H);I||Q.multiplyScalar(.68),Q.r*=1.18+.3*H,et(d,O.x,O.y,O.z,p(q,.25,1.82),X*2.4,q()*6.28,p(q,.036,I?.063:.074),Q)}};I0(1.128,-1.347,.162,.382,.235,2950,28001),I0(1.38,-1.128,.205,.161,.224,1820,28002);const hs=ho([g,d.mats,d.cols]),_o=d.mats.length;I0(1.17,1.27,.16,.22,.13,400,29671),I0(1.46,1.55,.21,.18,.16,460,29672),I0(1.23,1.91,.19,.22,.19,510,29673);const ta=d.mats.length-_o;hs();{const w=ke(29672800),y=[],_=(T,R,E)=>{const[I,W]=oe(ro,-T,R);return new V(I,E,W)};for(const[T,R]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const E=_(T,R,.369);for(let I=0;I<12;I++){const W=w()*6.28,q=_(T+.109*Math.cos(W),R+.119*Math.sin(W),p(w,.457,.662));j(E.x,E.y,E.z,q.x,q.y,q.z,.004,.001),y.push([E,q])}}const G=new V;for(let T=0;T<ta;T++){const[R,E]=y[T%y.length];G.lerpVectors(R,E,p(w,.46,1));const I=Pt(w,1).multiplyScalar(p(w,.32,.74));I.r*=1.36,et(d,G.x,G.y,G.z,p(w,.39,1.84),T*2.4,w()*6.28,p(w,.046,.091),I)}}for(const[w,[y,_,G,T]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())I0(-1.15,y,G,_,T,610,21970+w);const Lo=ke(2197),os=ke(2799),fs=[],ss=(w,y,_)=>{const[G,T]=oe(ro,w+.0101*y,y);return new V(G,_,T)},Ms=(w,y,_)=>{j(w.x,w.y,w.z,y.x,y.y,y.z,_?.005:.009,.002,_?P:fs);const G=new V,T=Math.round((_?16:24)*Y);for(let R=0;R<T;R++){G.lerpVectors(w,y,.09+.91*(R+1)/T);const E=_?p(os,.22,1.44):p(os,1.32,2.68),I=_?p(os,.031,.068):p(os,.075,.148),W=Pt(os,1).multiplyScalar(p(os,.54,1.26));_?W.multiply(new ct(1.74,1.11,1.44)):W.multiply(new ct(1.48,1.23,1.06)),et(_?d:c,G.x,G.y,G.z,E,2.4*R,os()*6.28,I,W)}};for(let w=0;w<28;w++){const y=-1.53+w*.112,_=ss(1.15,y,.115),G=ss(p(Lo,1.1,1.19),y,p(Lo,.19,.28));j(_.x,_.y,_.z,G.x,G.y,G.z,.014,.009);for(let T=0;T<6;T++){const R=ss(p(Lo,1.01,1.3),y+p(Lo,-.096,.096),p(Lo,.34,.43)+.027*Math.cos(w*.45));Ms(G,R,!0)}}const en=w=>Xe(w.map(([y,_,G,T])=>{const R=ss(y,_,G),[E,I]=yt(Ne,R.x,R.z);return[E,I,G,T]}),fs),wi=[en([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),en([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];en([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),en([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),en([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),en([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Sn=ke(21972799);for(const[w,y]of wi.entries()){const _=w===0?11:31;for(let G=0;G<_;G++){const T=y.getPointAt((w===0?.59:.38)+(w===0?.41:.62)*G/(_-1)),[R,E]=yt(ro,T.x,T.z),I=ss(p(Lo,1.38,1.66),E+p(Lo,-.13,.13),T.y+p(Lo,-.33,.26));Ms(T,I,!1);const W=T.clone().lerp(I,.64);Ms(W,ss(R-.0101*E-.12,E+p(Lo,-.16,.16),I.y+.14),!1);const q=2+Math.floor(4*Sn());for(let N=0;N<q;N++){const J=T.clone().lerp(I,p(Sn,.22,.98)),K=ss(p(Sn,1.26,1.62),E+p(Sn,-.12,.12),J.y+p(Sn,-.23,.09));Ms(J,K,!1)}}}{const w=Bn.walls.find(U=>U.id===xs.sign.wall),[y,_]=w.points,G=M0(y,[_[0]-y[0],_[1]-y[1]]),T=(U,O,L)=>{const[X,F]=oe(G,U,-w.thickness/2-L);return new V(X,O,F)},R=ke(23422286),E=ke(22862342),I=(U,O,L,X,F)=>{j(U.x,U.y,U.z,O.x,O.y,O.z,L,X);const H=new V;for(let Q=0;Q<Math.round(F*Y);Q++){H.lerpVectors(U,O,R());const te=Pt(R,1).multiplyScalar(p(R,.85,1.72));et(c,H.x,H.y,H.z,p(R,.44,2.62),Q*2.4,p(R,-.8,.8),p(R,.041,.083),te)}},W=T(1.76,.064,.29),q=T(1.65,.52,.139),N=T(1.71,.93,.115),J=T(1.44,1.34,.136);I(W,q,.026,.019,8),I(q,N,.019,.014,16),I(N,J,.014,.009,25);const K=[[J,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[J,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[N,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[q,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[U,O]of K){let L=U;for(const[X,[F,H]]of O.entries()){const Q=T(F,H,p(R,.11,.195));I(L,Q,.009-.0014*X,.006-.001*X,X===0?19:10);const te=T(F+.04,H+p(R,-.07,.054),p(R,.2,.26));I(Q,te,.003,.001,12);const ce=H>1?5:3;for(let ae=0;ae<ce;ae++){const re=L.clone().lerp(Q,(ae+.5)/ce),[pe]=yt(G,re.x,re.z),ue=T(pe+p(E,-.035,.075),Math.min(1.51,re.y+p(E,-.108,.072)),p(E,.206,.312));I(re,ue,.003,.001,29)}L=Q}}for(let U=0;U<52;U++){const O=T(p(R,1.42,1.95),.07,p(R,.255,.36)),L=T(p(R,1.16,2.17),p(R,.24,.56),p(R,.15,.56));I(O,L,.007,.002,23)}}{const w=ke(228719),y=ke(228759),_=new Yo(1,2),G=_.getAttribute("position"),T=U=>Math.sign(U)*Math.pow(Math.abs(U),.65);for(let U=0;U<G.count;U++){const O=T(G.getX(U)),L=T(G.getY(U)),X=T(G.getZ(U)),[F,H]=oe(Z,-1.014+.29*O,-.952+.052*X),Q=.348-.045*O+.014*Math.sin(7*O+3*X);G.setXYZ(U,F,.052+(.5+.5*L)*(Q-.052),H)}_.computeVertexNormals(),g.push(_);for(const[U,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let L=0;L<9;L++){const[X,F]=oe(Z,U+p(w,-.021,.021),p(w,-.974,-.935)),H=L%3-1,[Q,te]=oe(Z,U+p(w,-.038,.043),-.948+H*.047+p(w,-.013,.013)),ce=O+p(w,-.032,.023)-.022*Math.abs(H);j(X,0,F,Q,ce,te,.003,.001);for(let ae=0;ae<3;ae++)et(c,Q,ce,te,p(w,.46,1.37),L*1.84+ae*2.14,p(w,-.49,.49),p(w,.029,.048),Pt(w,2))}const R=new Ro,E=new V,I=new V,W=new V,q=new V,N=new V,J=new B0,K=ke(228764);for(let U=0;U<G.count;U+=3){R.setFromAttributeAndIndices(G,U,U+1,U+2).getNormal(I);const O=-I.x*Z.cx-I.z*Z.cz,L=I.x*Z.ax+I.z*Z.az,X=Math.max(.09,O,-L,.87*I.y),F=Math.floor(5400*Math.sqrt(Y)*R.getArea()*X+y());for(let H=0;H<F;H++){E.lerpVectors(R.a,R.b,y()).lerp(R.c,1-Math.sqrt(y()));const Q=E.y<.177;if(Q&&(E.y<.074||O<.15))continue;const te=Q?K:y;W.set(0,1,0),Math.abs(I.y)>.95&&W.set(1,0,0),W.cross(I).normalize().applyAxisAngle(I,te()*6.28).addScaledVector(I,p(te,.29,.96)).normalize(),q.crossVectors(W,I).normalize().applyAxisAngle(W,p(te,-.64,.64)),J.makeBasis(q,W,N.crossVectors(q,W));const[ce,ae]=yt(Z,E.x,E.z),re=Math.min(p(te,.037,.059),.88*(ce+1.356),.88*(-.818-ae)),pe=Pt(te,2).multiplyScalar(p(te,.65,1.31)+.48*Wt.smoothstep(E.y,.21,.39));pe.r*=1.23,pe.b*=.63,c.add(J.scale(N.setScalar(re)).setPosition(E),pe)}}}{const w=ke(23582367),y=ke(21962245),_=(O,L,X)=>{const[F,H]=oe(Z,O,L);return new V(F,X,H)},G=O=>{Xe(O.map(([H,Q,te,ce])=>{const[ae,re]=yt(Ne,...oe(Z,H,Q));return[ae,re,te,ce]}),fs);const[L,X,F]=O[O.length-1];return _(L,X,F)},T=(O,L,X,F)=>j(O.x,O.y,O.z,L.x,L.y,L.z,X,F,fs);G([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const R=G([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),E=G([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),I=G([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),W=[[R,-.862,.51,2.72],[R,-.96,.73,2.98],[R,-1.18,.64,3.18],[R,-1.29,.91,2.92],[R,-1.33,.37,3.14],[I,-1.13,1.09,3.22],[I,-1.39,.82,3.435],[I,-1.63,.51,3.43],[I,-1.71,1.1,3.16],[I,-1.89,.81,3.448],[E,-1.66,.56,2.81],[E,-1.93,.42,3.15],[E,-2.18,.59,3.01],[E,-2.12,.88,3.31],[E,-2.02,1.09,2.94],[E,-1.99,.56,2.76],[R,-1.21,.65,2.635],[I,-1.66,.69,3.2],[E,-1.99,.59,3.3]],q=new V;for(const[O,L,X,F]of W){const H=_(L,X,F);T(O,H,p(w,.009,.015),.006);for(let Q=0;Q<12;Q++){const te=Q*2.4+p(w,-.44,.44),ce=p(w,.072,.213),ae=O.clone().lerp(H,p(w,.26,.98)),re=F+p(w,-.12,.186),pe=Math.max(Math.min(re,ae.y)<2.98?.444:.22,X+ce*Math.cos(te)),ue=_(L+ce*Math.sin(te),pe,re);T(ae,ue,.004,.002);const Me=Wt.smoothstep(re,2.68,3.49),Oe=Math.round(42*Y);for(let Ie=0;Ie<Oe;Ie++){const nt=Math.sqrt((Ie+y())/Oe);q.lerpVectors(ae,ue,nt);const ot=Me*nt,Gt=Pt(y,y()<.39+.61*ot?2:1).multiplyScalar(p(y,.73,1.48)+ot*1.17);Gt.r*=1.05+.51*ot,et(c,q.x,q.y,q.z,p(y,.38,2.65)-.29*ot,te+2.4*Ie,y()*6.28,p(y,.05,.091),Gt)}}}const N=_(-1.64,.36,3.124),J=_(-1.48,-.05,3.018),K=_(-1.454,-.247,2.862);T(I,N,.014,.011),T(N,J,.011,.009),T(J,K,.009,.008);const U=ke(21962248);for(const[O,L,X,F]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const H=_(O,L,X);T(K,H,.007,.004);for(let Q=0;Q<7;Q++){const te=2.4*Q,ce=K.clone().lerp(H,p(U,.31,.98)),ae=_(O+F*Math.cos(te),L+.038*Math.sin(te),X+p(U,-.107,.073));T(ce,ae,.003,.0015);const re=Math.round(34*Y);for(let pe=0;pe<re;pe++){q.lerpVectors(ce,ae,Math.sqrt((pe+U())/re));const ue=Pt(U,U()<.39?2:1).multiplyScalar(p(U,.73,1.48));et(c,q.x,q.y,q.z,p(U,.87,2.73),te+pe*2.4,U()*6.28,p(U,.043,.079),ue)}}}}{const w=ke(21962287),y=ke(22872197),_=(K,U,O)=>{const[L,X]=oe(Z,K,-O);return new V(L,U,X)},G=(K,U,O,L)=>j(K.x,K.y,K.z,U.x,U.y,U.z,O,L),T=_(1.13,.31,.34),R=_(1.19,1.39,.27),E=_(1.04,1.67,.236),I=_(.82,2.08,.268);G(T,R,.032,.022),G(R,E,.022,.016),G(E,I,.016,.011);const W=[[I,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[I,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[E,[[.81,1.92],[.69,1.86],[.65,1.61]]],[R,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[I,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[I,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[E,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[K,U]of W){let O=K;for(const[L,[X,F]]of U.entries()){const H=_(X,F,p(w,.295,.359));G(O,H,.011-.0015*L,.009-.0014*L);const Q=F>2.3?10:4;for(let te=0;te<Q;te++){const ce=O.clone().lerp(H,(te+.5)/Q),ae=_(X+p(w,-.018,.098),F+p(w,Math.abs(X)<.46?-.01:-.075,.132),p(w,.326,.459));G(ce,ae,.004,.0018);const re=new V;for(let ue=0;ue<Math.round(9*Y);ue++)re.lerpVectors(ce,ae,y()),et(c,re.x,re.y,re.z,p(y,.42,2.41),ue*2.4,y()*6.28,p(y,.048,.103),Pt(y,1));if(te%4===0)continue;const pe=Ho(y);for(let ue=0;ue<Math.round(13*Y);ue++)re.lerpVectors(ce,ae,p(y,.42,1)),et(f,re.x,re.y,re.z,y()*6,y()*6,y()*6,p(y,.027,.059),pe.clone().multiplyScalar(p(y,.65,1.34)))}O=H}}const q=ke(228741),N=ke(219641),J=[[I,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[I,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[E,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[E,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[I,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[I,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[I,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[K,U]of J){let O=K;for(const[L,X]of U){const F=_(L,X,p(q,.355,.452));G(O,F,O===K?.016:.01,.007);for(let H=0;H<8;H++){const Q=O.clone().lerp(F,(H+.5)/8),[te]=yt(Z,Q.x,Q.z),ce=p(q,-.132,.205),ae=_(te+p(q,-.094,.094),Math.max(Math.abs(te)<.6?2.56:0,Q.y+ce),p(q,.367,.592));G(Q,ae,.004,.0015);const re=new V;for(let pe=0;pe<Math.round(24*Y);pe++)re.lerpVectors(Q,ae,N()),et(c,re.x,re.y,re.z,p(N,.32,2.7),pe*2.4,N()*6,p(N,.046,.091),Pt(N).multiplyScalar(p(N,.86,1.72)));if(q()<.17)for(let pe=0;pe<6;pe++)re.lerpVectors(Q,ae,p(N,.7,1)),et(f,re.x,re.y,re.z,N()*6,N()*6,N()*6,p(N,.026,.051),Ho(N))}O=F}}}{const w=ke(22872196),y=new Yo(1,7),_=y.getAttribute("position"),G=L=>Math.sign(L)*Math.pow(Math.abs(L),.58);for(let L=0;L<_.count;L++){const X=_.getX(L),F=_.getY(L),H=_.getZ(L),Q=.014*Math.sin(13*X+9*H+8*F),te=G(F),ce=.068*Math.sin(5*X+1.7*H)+.044*Math.cos(8*H-3*X),ae=.86+.545*te+(.5+.5*te)*ce,re=Wt.smoothstep(te,-.96,-.08),pe=Wt.smoothstep(ae,.427,.62),ue=pe*Wt.smoothstep(X,-.14,.75),Me=1.145+.125*re+G(X)*(.47+.111*re+Q-.055*te*te)+ue*(.269-.062*te+.026*Math.cos(8*H+4*F)),Oe=-.56-.04*re+G(H)*(.291+.024*re+Q-.052*te*te)-pe*(.042+.029*Math.max(0,-H))-.026*ue,[Ie,nt]=oe(Z,Me,Oe);_.setXYZ(L,Ie,ae,nt)}y.computeVertexNormals(),g.push(y);const T=new V,R=new V,E=L=>{const X=3*Math.floor(L()*_.count/3);T.fromBufferAttribute(_,X).lerp(R.fromBufferAttribute(_,X+1),L()),T.lerp(R.fromBufferAttribute(_,X+2),1-Math.sqrt(L()))};for(let L=0;L<Math.round(4900*Y);L++){if(E(w),T.y<.522)continue;const X=Wt.smoothstep(T.y,.34,1.4),F=Pt(w,2).multiplyScalar(p(w,.75,1.46)+X*.69);et(c,T.x,T.y,T.z,p(w,.12,2.36),L*2.4,w()*6.28,p(w,.052,.082),F)}const I=ke(22872143),W=ke(21962328);for(let L=0;L<38;L++){const X=.783+.835*(L+I())/38,F=.303*Wt.smoothstep(X,1.4,1.61),H=.815+.0635*Math.floor(L/3),Q=-.81-.079*(H-.775),[te,ce]=oe(Z,H,Q),[ae,re]=oe(Z,H+.018*Math.sin(31*H),Q-.019),pe=.453+.012*Math.sin(22*H);L%3===0&&j(te,.349,ce,ae,pe,re,.009,.006);const ue=X+F+p(I,-.07,.117),[Me,Oe]=oe(Z,ue,p(I,-.968,-.922)),Ie=p(I,.524,.736),nt=-1.04-.18*Wt.smoothstep(X,.82,1.58)+.265*Wt.smoothstep(X+F,1.4,1.54),[ot,Gt]=oe(Z,X+F+p(W,-.055,.05),nt+p(W,.008,.083)),It=p(W,.465,.505);j(ae,pe,re,ot,It,Gt,.004,.003),j(ot,It,Gt,Me,Ie,Oe,.003,.002);for(let a0=0;a0<Math.round(37*Y);a0++){const e0=I(),ft=Pt(I,I()<.44?2:0).multiplyScalar(p(I,.82,1.51)),vt=e0<.43?e0/.43:(1-e0)/.57,dt=It+vt*((e0<.43?pe:Ie)-It);et(d,ot+vt*((e0<.43?ae:Me)-ot),dt,Gt+vt*((e0<.43?re:Oe)-Gt),p(I,.31,2.24),a0*2.4,I()*6,Math.min(.82*(dt-.425),p(I,.043,.079)),ft)}}const q=ke(25402196),N=ke(21962286);for(let L=0;L<340;L++){E(N);const[X,F]=yt(Z,T.x,T.z);if(T.y<.76||X>.89||F>-.51)continue;const[H,Q]=oe(Z,Math.max(.592,X-p(N,.08,.175)),F-.066),te=T.y+p(N,-.018,.131);j(T.x,T.y,T.z,H,te,Q,.005,.002);for(let ce=0;ce<Math.round(15*Y);ce++){const ae=N();et(d,T.x+(H-T.x)*ae,T.y+(te-T.y)*ae,T.z+(Q-T.z)*ae,p(N,.27,2.1),ce*2.4,N()*6,p(N,.045,.073),Pt(N,2))}if(L%2)for(let ce=0;ce<5;ce++)et(d,H,te,Q,N()*6,ce*2.4,N()*6,p(N,.023,.045),Pt(q,2))}const J=ke(21962327);for(let L=0;L<192;L++){E(J);const[X,F]=yt(Z,T.x,T.z);if(T.y<.55||F>-.77&&T.y<1.25)continue;const[H,Q]=oe(Z,X+p(J,-.024,.024),Math.max(-1.023,F-(F<-.77?.044:.016))),te=T.y+p(J,.012,.061);j(T.x,T.y,T.z,H,te,Q,.004,.002);const ce=3+Math.floor(J()*4),ae=F<-.83&&X>.89&&te>.77&&te<1.24&&(X>1.58||L%2===0),re=Math.abs(X-.85)<.035&&te>1.3&&te<1.4&&F>-.86&&F<-.68||Math.abs(X-1.71)<.08&&te>1.37&&F>-.8&&F<-.71;for(let pe=0;pe<ce;pe++){const ue=p(J,.68,1.25),Me=ae?new ct(.49*ue,.63*ue,.99*ue):Pt(q,2).multiplyScalar(ue);re&&Me.setRGB(.42*ue,.56*ue,.95*ue),et(ae?i:d,H,te,Q,p(J,.15,2.45),pe*2.4+L,J()*6.28,p(J,.021,.044),Me)}}const K=ke(22872146),U=new Oi,O=new Ro;U.direction.set(Z.cx,0,Z.cz);for(const[L,X]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[F,H]=oe(Z,L+p(K,-.036,.051),-1.12);U.origin.set(F,X-.052,H);let Q=1/0;for(let re=0;re<_.count;re+=3)O.setFromAttributeAndIndices(_,re,re+1,re+2),U.intersectTriangle(O.a,O.b,O.c,!1,R)&&(Q=Math.min(Q,R.distanceTo(U.origin)));if(!Number.isFinite(Q))continue;U.at(Q,T);const[te,ce]=oe(Z,L,p(K,-1.026,-1.011));j(T.x,T.y,T.z,te,X,ce,.0038,.002);for(let re=0;re<8;re++){const pe=(re+K())*.096,ue=Pt(K,2).multiplyScalar(p(K,.83,1.38));et(d,T.x+pe*(te-T.x),T.y+pe*(X-T.y),T.z+pe*(ce-T.z),p(K,.33,2.18),re*2.4,K()*6,p(K,.029,.046),ue)}const ae=4+Math.floor(4*K());for(let re=0;re<ae;re++){const pe=2.4*re,ue=.025*Math.sqrt(re/ae),[Me,Oe]=oe(Z,L+ue*Math.cos(pe),-1.036),Ie=X+ue*Math.sin(pe);j(te,X,ce,Me,Ie,Oe,.0016,.001);const nt=p(K,.89,1.38);et(i,Me,Ie,Oe,p(K,.69,1.84),p(K,-.43,1.44),pe,p(K,.016,.027),new ct(.46*nt,.61*nt,1.04*nt))}}}const R1=new Yo(1,4);{const w=Z,y=ke(21962287),_=ke(2287591),G=R1,T=G.getAttribute("position"),R=L=>Math.sign(L)*Math.pow(Math.abs(L),.66);for(let L=0;L<T.count;L++){const X=T.getX(L),F=T.getY(L),H=T.getZ(L),Q=.018*Math.sin(7*X+9*H+5*F),te=1-.24*Wt.smoothstep(F,-.36,.91),[ce,ae]=oe(w,-1-.035*F+R(X)*(.251+Q)*te,-.43+R(H)*(.134+Q)*te);T.setXYZ(L,ce,.815+R(F)*(.462+Q)-.044*X+.028*H,ae)}G.computeVertexNormals(),g.push(G);const E=G.getAttribute("normal"),I=new V,W=new V,q=new V,N=new V,J=new V,K=new V,U=new B0,O=new Ro;for(let L=0;L<T.count;L+=3){O.setFromAttributeAndIndices(T,L,L+1,L+2),q.fromBufferAttribute(E,L);const X=-q.x*w.cx-q.z*w.cz,F=.18+.82*Wt.smoothstep(X,-.45,.68),H=Math.floor(O.getArea()*F*2950*Math.sqrt(Y)+y());for(let Q=0;Q<H;Q++){if(I.lerpVectors(O.a,O.b,y()).lerp(O.c,1-Math.sqrt(y())),I.y<.458)continue;N.set(0,1,0),Math.abs(q.y)>.94&&N.set(1,0,0),N.cross(q).normalize().applyAxisAngle(q,y()*Math.PI);const te=Wt.smoothstep(I.y+p(y,-.108,.108),.68,1.32),ce=Wt.smoothstep(.55*q.y+.36*X+p(_,-.42,.42),-.25,.93),ae=Pt(y,2).multiplyScalar(p(y,.58,1.12)+.72*ce+.19*te);ae.r*=1.08+.34*ce,ae.b*=.61,I.y>1.17&&y()<.1&&ae.setRGB(.37,.13,.036);for(const re of[-1,1]){J.copy(N).multiplyScalar(re).applyAxisAngle(q,p(_,-.51,.51)).addScaledVector(q,p(y,.26,1.08)),J.y+=p(y,-.27,.31)+.54*te,J.normalize(),K.crossVectors(J,q).normalize().applyAxisAngle(J,p(y,-.78,.78)),U.makeBasis(K,J,W.crossVectors(K,J));const pe=p(y,.03,.051+.007*te)*(.93+.18*ce)*Wt.smoothstep(I.y,.39,.49);U.scale(W.set(pe*p(_,.68,1.05),pe,pe)).setPosition(I),d.add(U,ae.clone().multiplyScalar(p(y,.64,1.26)))}}}}if(ge){const w=ge.getAttribute("position"),y=new V,_=new V,G=new Ro,T=new V,R=new V,E=new V,I=new B0,W=ke(246422651);for(let q=0;q<w.count;q+=3){G.setFromAttributeAndIndices(w,q,q+1,q+2).getNormal(_);const N=_.x*kt.cx+_.z*kt.cz,J=_.x*kt.ax+_.z*kt.az,K=Math.floor(2380*Math.sqrt(Y)*G.getArea()*Math.max(J,N,_.y,0)+W());for(let U=0;U<K;U++){y.lerpVectors(G.a,G.b,W()).lerp(G.c,1-Math.sqrt(W()));const[O,L]=yt(kt,y.x,y.z);if(y.y<.164||L<-1.666||O<-3.627)continue;const X=Pt(W,2).multiplyScalar(p(W,1.05,1.84)+.39*Math.max(0,_.y));X.r*=1.23,X.b*=.78,T.set(0,1,0),Math.abs(_.y)>.94&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,W()*6.28).addScaledVector(_,p(W,.25,.98)).normalize(),R.crossVectors(T,_).normalize().applyAxisAngle(T,p(W,-.63,.63)),I.makeBasis(R,T,E.crossVectors(R,T));const F=Math.min(p(W,.059,.094),.88*(-L-.944));d.add(I.scale(E.set(1.18*F,F,F)).setPosition(y),X)}}}{const w=R1.getAttribute("position"),y=ke(23272287),_=new Ro,G=new V,T=new V,R=new V,E=new V,I=new V,W=new B0;for(let q=0;q<w.count;q+=3){if(_.setFromAttributeAndIndices(w,q,q+1,q+2).getNormal(T),Math.min(_.a.y,_.b.y,_.c.y)>.52)continue;const N=Math.floor(5100*Math.sqrt(Y)*_.getArea()+y());for(let J=0;J<N;J++){if(G.lerpVectors(_.a,_.b,y()).lerp(_.c,1-Math.sqrt(y())),G.y<.405||G.y>.52)continue;const[K,U]=yt(Z,G.x,G.z);if(U>-.35)continue;const O=Math.min(p(y,.049,.086),.78*(G.y-.388),.8*Math.min(K+1.37,-.63-K,U+.67,-.19-U));if(O<.015)continue;const L=Pt(y,2).multiplyScalar(p(y,.95,1.65));L.r*=1.23,L.b*=.65,R.set(0,1,0).cross(T).normalize().applyAxisAngle(T,y()*6.28).addScaledVector(T,p(y,.33,1.26)),R.y+=.41,R.normalize(),E.crossVectors(R,T).normalize().applyAxisAngle(R,p(y,-.61,.61)),W.makeBasis(E,R,I.crossVectors(E,R)),d.add(W.scale(I.set(O*1.12,O,O)).setPosition(G),L)}}}if(Ye){const w=Bn.walls.find(J=>J.id===xs.sign.wall),[y,_]=w.points,G=M0(y,[_[0]-y[0],_[1]-y[1]]),T=w.height+.065,R=(J,K,U)=>{const[O,L]=oe(G,J,K);return new V(O,T+U,L)},E=(J,K,U,O)=>j(J.x,J.y,J.z,K.x,K.y,K.z,U,O),I=R(.74,.34,.166);E(Ye,I,.047,.029);const W=ke(23282464),q=ke(24642540),N=new V;for(let J=0;J<8;J++){const K=.448+.134*J,U=.108+.111*Math.sin(J*.44)+p(W,-.043,.041),O=R(K,p(W,.043,.147),U);E(I,O,.016,.007);for(let L=0;L<10;L++){const X=L*2.4+p(W,-.52,.52),F=p(W,-.11,.191),H=R(K+.118*Math.sin(X),-.066+.137*Math.cos(X),Math.max(.089,U+F));E(O,H,.004,.0018);const Q=F>.058&&W()<.21,te=Math.round(15*Y);for(let ce=0;ce<te;ce++){const ae=Math.sqrt((ce+q())/te);N.lerpVectors(O,H,ae);const re=Pt(q,2).multiplyScalar(p(q,.75,1.49)*(.74+.53*ae));re.r*=1.48,Q&&ae>.82&&re.setRGB(.43,.083,.035);const pe=Math.min(.84*(N.y-T),p(q,.061,.1)*Math.sqrt(.5/Y));et(d,N.x,N.y,N.z,p(q,.29,2.22),X+2.4*ce,p(q,-.9,.9),pe,re)}}}}{const w=ke(29742363),y=ke(22012972),_=(X,F,H)=>{const[Q,te]=oe(Kt,X,F);return new V(Q,H,te)},G=(X,F)=>X+F>2.45&&X-F<4.27||X+F>6.31&&X-F<8.11,T=new V,R=Math.round(6+7*Y);for(const X of Ea){const F=X>6?.713:X<3?.69:.644;for(const H of[-.3,0,.3]){const Q=X+H,te=G(Q,.32)?.968:1.015,ce=_(Q,te,.316),ae=_(Q,te,p(w,.363,.384)),re=_(Q+p(w,-.033,.033),te,p(w,.495,.527));j(ce.x,ce.y,ce.z,ae.x,ae.y,ae.z,.015,.012),j(ae.x,ae.y,ae.z,re.x,re.y,re.z,.012,.007);const pe=p(w,.83,1.27),ue=F+p(w,-.018,.023)+(Q>7.59?.084:0);for(const[Me,Oe,Ie]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[ue,.975,2]]){const nt=Me<.48?ae:re;for(const ot of[-.154,-.052,.052,.154]){const Gt=Q+ot+p(w,-.022,.022),It=_(Gt,Oe+p(w,-.014,.014),Me+p(w,-1,1)*(Ie?.031:.008));j(nt.x,nt.y,nt.z,It.x,It.y,It.z,.0045,.0017);const a0=y()*Math.PI*2;for(let e0=0;e0<R;e0++){T.lerpVectors(nt,It,p(y,.59,1));const[ft,vt]=yt(Kt,T.x,T.z),At=G(ft,.17)?Oe>1.1?.498-T.y:1.111-vt:1.34-vt,Rt=.89*Math.min(vt-.797,At),Ht=p(y,.095,.133)*Math.pow(.5/Y,.27),_t=Pt(y,2).multiplyScalar(pe*(.77+.21*Ie)*p(y,.78,1.33));_t.r*=1.27;const zt=Ie?p(y,.61,1.98)-.14*Ie:p(y,.62,1.69);et(d,T.x,T.y,T.z,zt,a0+e0*2.4,p(y,-.44,.44),Math.min(Ht,Rt,(T.y-.322)*(Ie?2.35:4.45)),_t)}}}}}const E=(X,F,H,Q,te)=>{const ce=_(F,H,Q);return j(X.x,X.y,X.z,ce.x,ce.y,ce.z,te,te*.72),ce},I=ke(31722974),W=ke(31712363),q=(X,F,H,Q,te)=>{const ce=E(X,F,H,Q,.014);for(let ae=0;ae<10;ae++){const re=X.clone().lerp(ce,p(I,.44,1)),[pe,ue]=yt(Kt,re.x,re.z),Me=ae*2.4+p(I,-.4,.4),Oe=E(re,pe+Math.cos(Me)*te,Wt.clamp(ue+Math.sin(Me)*.096,.948,G(pe,.32)?.961:1.159),re.y+p(I,-.09,.155),.004),Ie=Oe.y>1.41&&W()<.33,nt=p(W,.109,.151)*(Ie?.82:1),ot=p(W,.69,1.22),Gt=7+Math.round(2*Y);for(let It=0;It<Gt;It++){const a0=Me+(It+p(W,-.17,.17))*Math.PI*2/Gt,e0=Ie?Pt(W,2).multiplyScalar(1.63):new ct(.039,.095,.058);e0.multiplyScalar(ot*p(W,.78,1.25));const ft=p(W,1.05,2.07)-(Ie?.54:0);et(h,Oe.x,Oe.y,Oe.z,ft,a0,p(W,-.19,.19),nt*p(W,.81,1),e0)}}},N=E(_(5.773,1.144,.316),5.773,1.144,.64,.047),J=E(N,6.045,.942,.918,.037),K=E(J,5.893,1.104,1.18,.028),U=E(K,5.985,1.077,1.57,.022),O=E(J,6.264,.96,1.21,.025),L=E(O,6.372,.951,1.568,.019);q(N,5.59,1.079,.844,.134),q(J,5.648,1.04,.939,.121),q(K,5.664,1.096,1.369,.134),q(U,5.728,1.109,1.765,.134),q(U,6.111,1.026,1.685,.143),q(L,6.243,.954,1.831,.132),q(L,6.521,.958,1.725,.135),q(O,6.495,.948,1.324,.127),q(O,6.124,1.022,1.323,.141)}pt();for(const w of gt)w();(()=>{const w=ke(3170755),y=ke(3170756),_=(I,W,q)=>{const[N,J]=oe(Kt,-I,W);return new V(N,q,J)},G=(I,W,q)=>(j(I.x,I.y,I.z,W.x,W.y,W.z,q,q*.43),W),T=[[5.76,1.55,.248],[5.96,1.59,.338],[6.2,1.56,.293],[6.44,1.608,.326],[6.68,1.592,.263],[6.942,1.57,.316],[5.9,1.816,.308],[6.18,1.828,.341],[6.47,1.86,.351],[6.73,1.817,.412],[6.917,1.786,.369],[7.2,2.102,.316],[7.887,1.58,.268],[8.288,1.719,.304],[5.36,1.583,.215],[5.52,1.656,.291],[5.671,1.796,.317],[5.864,1.464,.164],[6.15,1.486,.19],[6.36,1.51,.226],[6.636,1.49,.195],[6.87,1.504,.258]],R=ke(3170180),E=new V;for(const[I,W,q]of T){const N=I>7.8,J=I>=7&&!N,K=G(_(I,W,-.009),_(I,W,q*.36),.008),U=w()*Math.PI*2,O=w()>.45;for(let L=0;L<10;L++){const X=U+L*2.4,F=I<7&&W<1.68&&L%3===1,H=p(w,.093,.165)+(F?.079:0),Q=I+H*Math.cos(X),te=I<7?Math.min(F?7.012:6.964,Q):N?Math.max(7.872,Q):Q,ce=Math.max(J?2.041:1.211+.038*te,te>6.964&&F?1.477:W+H*Math.sin(X)),ae=L%3!==0,re=q*p(w,ae?.84:.34,ae?1.09:.71)+(ae?.031:0),pe=G(K,_(te,ce,re),.0036);for(let ue=0;ue<9;ue++){E.lerpVectors(K,pe,p(y,.19,ae?.79:.99));const[Me,Oe]=yt(Kt,E.x,E.z),Ie=I<7?Math.hypot(7.28+Me,Math.max(0,1.66-Oe))-.255:N?-Me-7.805:Oe-1.975,nt=Math.min(Oe-1.15+.038*Me,-Me-5.12,8.54+Me,E.y,Ie),ot=Pt(y,1).multiplyScalar(p(y,1.04,2.02));ot.r*=1.58,ot.b*=1.13,et(h,E.x,E.y,E.z,p(y,.51,2.13),X+ue*2.4,p(y,-.65,.65),Math.min(.86*nt,p(y,.078,.135)),ot)}if(ae&&y()<(O?.97:.64)){const ue=(O?new ct(1.63,.61,1.32):new ct(1.41,.3,1.13)).multiplyScalar(p(y,.86,1.02));et(i,pe.x,pe.y,pe.z,p(y,.44,.98),Math.PI+p(y,-.71,.93),p(y,-.46,.46),p(y,.034,.048),ue),F&&R()>.29&&(E.lerpVectors(K,pe,p(R,.68,.83)),et(i,E.x,E.y,E.z,p(R,.21,.73),X,.35,p(R,.022,.034),ue.clone().multiplyScalar(.87)))}}}})();{const w=ke(220654),y=ke(220454),_=(I,W,q)=>(j(I.x,I.y,I.z,W.x,W.y,W.z,q,q*.5),W),G=new V,T=(I,W,q=!1,N=1)=>{_(I,W,.004);const J=y()*Math.PI*2,K=Math.ceil(5*Math.sqrt(Y));for(let U=0;U<K;U++){G.lerpVectors(I,W,(U+.55)/K);for(let O=0;O<3;O++){const L=Pt(y,2).multiplyScalar(N*p(y,.86,1.48));L.r*=1.18,et(c,G.x,G.y,G.z,p(y,.51,1.83),J+2.094*O+1.04*U,p(y,-.54,.54),p(y,.075,.138),L)}}if(q){const U=new ct(.85,.046,.068);for(let O=0;O<4;O++)G.lerpVectors(I,W,1-.053*O),et(i,G.x,G.y,G.z,p(y,.4,1.6),J+2.4*O,.18,p(y,.023,.035),U.clone().multiplyScalar(p(y,.81,1.25)))}},{inset:R,height:E=.9}=da;for(const I of da.edges){const{len:W,point:q}=us[I],N=W-(I===2?.7:I===8?1.06:.18);for(let J=I===4?.7:.25;J<N;J+=p(w,.12,.28)){const[K,U]=q(J,R+p(w,-.16,.16)),O=new V(K,go+E-.17,U),L=(I===2&&J>.52?.26:.15)*w(),X=_(O,O.clone().add(new V(.03,.16+L,.01)),.009);for(let F=0;F<6;F++){const H=F*2.4+J,Q=F%2===0,te=Q?O.clone().lerp(X,.26+.1*F):X,ce=te.clone().add(new V(.13*Math.cos(H),p(w,.04,.19)+(Q?.06:0),.13*Math.sin(H)));T(te,ce,!1,Q?.66:.93)}}}for(const I of Oo.shrubs){if(I.kind!=="oleander")continue;const[W,q]=I.at,N=I.scale,J=new V(W,go-.02,q);for(let K=0;K<11;K++){const U=K*2.4,O=N*p(w,.06,.36),L=_(J,new V(W+O*Math.cos(U),go+N*p(w,.89,1.33),q+O*Math.sin(U)),.017);fe(L.x,L.y,L.z,.16*N,1.15);for(let X=0;X<12;X++){const F=U+X*2.4,H=N*p(w,.09,.27),Q=L.clone().add(new V(H*Math.cos(F),N*p(w,.05,.3),H*Math.sin(F)));T(L,Q,w()<.14)}}}for(const I of[2,4]){const{point:W,len:q}=us[I],N=ke(220600+I),J=(K,U,O)=>{const[L,X]=W(I===2?q-K:K,R+U);return new V(L,go+O,X)};for(let K=0;K<15;K++){const U=K*2.4,O=.2+.046*K,L=_(J(.62,0,O-.09),J(.5,.14*Math.sin(U),O+.052),.008);for(let X=0;X<6;X++){const F=O+p(N,.08,.23);T(L,J(p(N,.43,.55),p(N,-.21,.21),F))}}}}{const w=ke(22060409),y=ke(22060410),_=(F,H,Q,te)=>{const[ce,ae]=us[F].point(H,Q);return new V(ce,go+te,ae)},G=(F,H,Q)=>(j(F.x,F.y,F.z,H.x,H.y,H.z,Q,Q*.65),H),T=new ct(.75,.031,.038),R=new ct(.51,.57,.96),E=(F,H,Q,te,ce)=>{G(F,H,.0045);const ae=Math.ceil(5*Math.sqrt(Y)),re=new V,pe=Pt(y,y()<.55?2:1).multiplyScalar(p(y,.79,1.46));pe.r*=1.31,pe.g*=.77;for(let ue=0;ue<ae;ue++){re.lerpVectors(F,H,(ue+.7)/ae);for(const Me of[-1,1])et(d,re.x,re.y,re.z,te+p(y,-.46,.46),Q+Me*p(y,.31,1.22),p(y,-.55,.55),p(y,.068,.099),pe.clone().multiplyScalar(p(y,.83,1.32)));ce&&ue>=ae-3&&et(i,re.x,re.y,re.z,p(y,.64,1.66),Q+p(y,-1.3,1.3),ue*1.4,p(y,.025,.046),ce)}};for(const[F,H,Q]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:te,dz:ce}=us[F],ae=Math.atan2(-ce,te),re=_(F,H,.43,p(w,.27,.51)),pe=G(re,_(F,H,.075,p(w,.213,.285)),.011),ue=p(w,-.074,.074),Me=G(pe,_(F,H+ue,-.104,.182),.008);for(const Oe of[-1,0,1]){const Ie=H+ue+Oe*p(w,.062,.126),nt=.06+Q+(Oe===0?0:p(w,.015,.074));E(Me,_(F,Ie,-.15,nt),ae+Oe*.75,p(w,1.43,2.46)+(.075-Q)*4)}}const I=Oo.shrubs.find(F=>F.id==="np-terrace-oleander-1"),[W,q]=I.at,N=ke(22061125),J=new V(W,go-.02,q);for(let F=0;F<11;F++){const H=F*2.4,Q=p(N,.1,.355),te=p(N,1.31,1.87),ce=(ue,Me)=>new V(W+ue*Math.cos(H),go+Me,q+ue*Math.sin(H)),ae=G(J,ce(Q*.45,.79),.023),re=G(ae,ce(Q,te-.3),.015),pe=G(re,ce(Q*.91,te),.009);for(let ue=0;ue<12;ue++){const Me=re.clone().lerp(pe,ue/11),Oe=H+ue*2.4,Ie=p(N,.1,.207),nt=Me.clone().add(new V(Ie*Math.cos(Oe),p(N,.033,.208),Ie*Math.sin(Oe)));E(Me,nt,Math.PI/2-Oe,p(N,.46,1.53),ue>5&&N()<.26?T:void 0)}}const K=us[16],U=Math.atan2(K.dz,-K.dx),O=(F,H,Q=.32)=>_(16,K.len+F,Q,H);let L=O(.37,-.02);const X=ke(22060438);for(let F=1;F<=11;F++){const H=1.91*(F+p(X,-.23,.16))/11,Q=L;L=G(Q,O(.37+.063*Math.sin(F*1.6),H),.026-.0014*F);for(let te=0;te<5;te++){const ce=(F*5+te)*2.4,ae=p(X,.68,1),re=Q.clone().lerp(L,p(X,.08,.97)),pe=.37+.215*ae*Math.cos(ce),ue=.39+.133*ae*Math.sin(ce),Me=Math.min(1.95,re.y-go+p(X,.06,.26)),Oe=O(pe,Me,ue);E(re,Oe,U+ce,.81);for(const Ie of[-1,1]){const nt=O(pe+Ie*p(X,.036,.084),Math.min(2.04,Me+p(X,-.075,.174)),ue+p(X,-.035,.047));E(Oe,nt,U+ce+Ie*.83,p(X,.48,1.88),F>3&&X()<.44?R:void 0)}}}for(let F=1;F<=9;F++){const H=.37-.16*F;L=G(L,O(H,2.025+.024*Math.sin(F)),.011);for(let Q=0;Q<5;Q++){const te=O(H+p(w,-.11,.08),p(w,1.78,2.04),p(w,.285,.47));E(L,te,U+p(w,-1.51,1.51),2.16,w()<.24?R:void 0)}}}for(const[w,y]of m0)d.add(w,y);const xi=[c.build("leaves"),d.build("hedge-leaves"),h.build("big-leaves"),f.build("bougainvillea"),i.build("flowers"),l.build("fan-palms"),m.build("feather-palms"),u.build("blades"),v.build("lawn-tufts"),x.build("fallen-petals"),M.build("dry-leaves"),z.build("herbs"),A0.build("elena-straps")];if(A.vertexCount){const w=new Qt(A.build(),e.ironBlack);w.castShadow=!0,w.receiveShadow=!0,r.add(w)}for(const w of xi)w&&r.add(w);const Ls=(w,y,_)=>{if(!w.length)return;const G=Is(w),T=new Qt(G,y);T.castShadow=!0,T.receiveShadow=!0,T.name=_,r.add(T)};return Ls(P,e.bark,"trunks"),S.length&&Ls(S,Hn(new ct(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),fs.push(...ee),Ls(fs,Hn(new ct(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ls(D,e.palmBark,"palm-trunks"),Ls(B,e.foliageCore,"hedge-cores"),Ls(g,e.foliageCore,"foliage-cores"),Ls(b,e.soilMound,"soil-mounds"),{group:r,obstacles:$,emitters:se}}function Is(e){const o=[],s=[],a=[],t=[];for(const n of e){const c=(n.index,n),d=o.length/3,h=c.getAttribute("position"),f=c.getAttribute("normal"),i=c.getAttribute("uv");for(let l=0;l<h.count;l++)o.push(h.getX(l),h.getY(l),h.getZ(l)),f?s.push(f.getX(l),f.getY(l),f.getZ(l)):s.push(0,1,0),i?a.push(i.getX(l),i.getY(l)):a.push(0,0);if(c.index)for(let l=0;l<c.index.count;l++)t.push(c.index.getX(l)+d);else for(let l=0;l<h.count;l++)t.push(d+l);n.dispose()}const r=new Mo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("normal",new G0(s,3)),r.setAttribute("uv",new G0(a,2)),r.setIndex(o.length/3>65535?new Sr(t,1):new Pr(t,1)),r.computeBoundingSphere(),r}let V0=[],hn=[];function $o(e,o,s,a,t=28){const r=new Tr(e.map(([n,c])=>new O0(n,c)),t);return r.translate(o,s,a),r}function z1(e,o,s=0){for(const a of Uo)if(js(a,e,o).d<=a.hw+s)return!0;for(const a of wo)if(Po(a,e,o,s))return!0;return e>o0.x0-s&&e<o0.x1+s&&o>o0.z0-s&&o<o0.z1+s}function F2(){const e=[];for(const s of Uo)for(const a of zl(s,s.front))e.push([So(a)]);e.push([So(d0(Ne,-2.6,Eo+.01,-it-.3,it+.3))]);for(const{side:s,bays:a}of kn)for(const t of a)e.push([So(d0(Ne,t-Qs/2-.04,t+Qs/2+.04,s*(it+.25),s*(it+bn+.12)))]);e.push([So(d0(Ne,j0.a0,j0.a1,-j0.hw,j0.hw))]),e.push([So(d0(Ne,so.a0-.01,so.a1+.3,-1.7-.32,so.hw+.32))]),e.push([So(d0(K0,-1,xo+1.05,-S0-.3,S0+.3))]),e.push([So([[o0.x0,o0.z0],[o0.x1,o0.z0],[o0.x1,o0.z1],[o0.x0,o0.z1]])]);for(const s of Ta)e.push([So(s)]);e.push([So(Rr)]),e.push([So(d0(Qn,-.4,4.55,-.6,.6))]),e.push([So(d0(R0,-1.2,Io+1.3,-1.65,1.65))]);const o=[];for(let s=0;s<20;s++)o.push([-145.08+Math.cos(s/20*Math.PI*2)*3.2,52.69+Math.sin(s/20*Math.PI*2)*3.2]);return e.push([So(o)]),e}function So(e){const o=e.map(t=>[t[0],t[1]]),s=o[0],a=o[o.length-1];return(s[0]!==a[0]||s[1]!==a[1])&&o.push([s[0],s[1]]),o}function pr(e,o,s){for(const a of e){if(!rs(o,s,a[0]))continue;let t=!1;for(let r=1;r<a.length;r++)rs(o,s,a[r])&&(t=!0);if(!t)return!0}return!1}function Go(e){return(o,s,a,t,r,n,c)=>{const d=(s+a)/2,h=(t+r)/2,f=e.p[0]+e.d[0]*d+e.n[0]*h,i=e.p[1]+e.d[1]*d+e.n[1]*h;o.obox(f,i,e.d[0],e.d[1],Math.abs(a-s),Math.abs(r-t),n,c)}}function N2(e,o,s,a,t,r){const n=(m,u)=>[o.p[0]+o.d[0]*m+o.n[0]*u,o.p[1]+o.d[1]*m+o.n[1]*u],c=n(s,.02),d=n(a,.02),h=n(a,r),f=n(s,r),i=t-r*.38;e.awning.quad([c[0],t,c[1]],[f[0],i,f[1]],[h[0],i,h[1]],[d[0],t,d[1]]),e.awning.quad([f[0],i,f[1]],[f[0],i-.2,f[1]],[h[0],i-.2,h[1]],[h[0],i,h[1]]);const l=Go(o);for(const m of[s+.05,a-.05])l(e.ironB,m-.01,m+.01,0,r,i-.02,i)}function V2(e,o,s,a,t){const r=Go(o),n=t/2;Ko(e,r,s,.85,a+.1,a+2.15),r(e.timberDark,s-n,s+n,0,.95,a-.12,a);for(const u of[s-n+.1,s,s+n-.1])r(e.timberDark,u-.05,u+.05,0,.85,a-.3,a-.12);r(e.timber,s-n,s+n,.88,.95,a+.95,a+1);for(let u=s-n+.04;u<=s+n-.03;u+=.12)r(e.ironB,u-.009,u+.009,.9,.92,a,a+.95);for(const u of[-1,1]){r(e.timber,s+u*n-.035,s+u*n+.035,0,.95,a+.95,a+1);for(let v=.08;v<.9;v+=.12)r(e.ironB,s+u*n-.009,s+u*n+.009,v-.009,v+.009,a,a+.95)}const c=(u,v)=>[o.p[0]+o.d[0]*u+o.n[0]*v,o.p[1]+o.d[1]*u+o.n[1]*v],d=a+2.55,h=c(s-n-.15,0),f=c(s+n+.15,0),i=c(s+n+.15,1.15),l=c(s-n-.15,1.15),m=Math.hypot(1.15,.42);e.roof.quadUV([l[0],d-.42,l[1]],[i[0],d-.42,i[1]],[f[0],d,f[1]],[h[0],d,h[1]],[0,0],[t+.3,0],[t+.3,m],[0,m]),e.soffit.quad([h[0],d-.05,h[1]],[f[0],d-.05,f[1]],[i[0],d-.46,i[1]],[l[0],d-.46,l[1]]),r(e.terra,s-n-.15,s+n+.15,1.08,1.15,d-.5,d-.42);for(const u of[-1,1])r(e.timberDark,s+u*(n+.05)-.05,s+u*(n+.05)+.05,0,1.05,d-.5,d-.42),r(e.timberDark,s+u*(n+.05)-.04,s+u*(n+.05)+.04,0,.08,d-1.1,d-.42)}function $2(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let a=0;a<4;a++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const s=new _a(e);return s.colorSpace=G1,s.anisotropy=4,s0({key:"elena-lion",physical:!0,params:{map:s},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function r1(e,o,s,a,t=e.pane){const r=a-.51,[n,c]=oe(o,s,0);for(const d of[-.077,.077])for(const h of[-.077,.077])Vt(e.ironB,o,s+d-.006,s+d+.006,h-.006,h+.006,r,r+.245);if(o===Ne){V0.push($o([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],n,r+.202,c));for(const[i,l]of[[.252,.132],[.28,.084],[.345,.019]])V0.push(new qs(l,.004,6,24).rotateX(Math.PI/2).translate(n,r+i,c));const d=d0(o,s-.074,s+.074,-.074,.074);for(let i=0;i<d.length;i++){const[l,m]=d[i],[u,v]=d[(i+1)%d.length];t.quad([l,r,m],[u,r,v],[u,r+.244,v],[l,r+.244,m])}e.ironB.horizontal(d0(o,s-.083,s+.083,-.083,.083),r+.244,!1);let h=d0(o,s-.09,s+.09,-.09,.09),f=r-.012;for(const[i,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const m=d0(o,s-i,s+i,-i,i);for(let u=0;u<4;++u){const v=(u+1)%4;e.ironB.quad([h[u][0],f,h[u][1]],[h[v][0],f,h[v][1]],[m[v][0],r-l,m[v][1]],[m[u][0],r-l,m[u][1]])}h=m,f=r-l}e.ironB.horizontal(h,f,!1)}else Vt(e.pane,o,s-.074,s+.074,-.074,.074,r,r+.245);Vt(e.ironB,o,s-.09,s+.09,-.09,.09,r-.012,r+.01),V0.push($o([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],n,r+.245,c)),o===Ne?V0.push($o([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],n,r-.07,c)):V0.push($o([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],n,r-.07,c))}function ur(e,o,s,a,t,r,n,c){const d=[o.d[0]*Math.cos(n)*c+o.n[0]*Math.sin(n),o.d[1]*Math.cos(n)*c+o.n[1]*Math.sin(n)],h=o.p[0]+o.d[0]*s+o.n[0]*.03,f=o.p[1]+o.d[1]*s+o.n[1]*.03,i=h+d[0]*(a/2),l=f+d[1]*(a/2),m=[d[0]*c,d[1]*c];e.timber.obox(i,l,m[0],m[1],a,.035,t,t+.06),e.timber.obox(i,l,m[0],m[1],a,.035,r-.06,r);for(const u of[-1,1])e.timber.obox(i+d[0]*u*(a/2-.025),l+d[1]*u*(a/2-.025),m[0],m[1],.05,.035,t,r);for(let u=t+.08;u<r-.08;u+=.055)e.timber.obox(i,l,m[0],m[1],a-.08,.026,u,u+.035)}function no(e,o,s,a,t,r,n,c=e.timber){o(c,s,s+.05,n,n+.035,t,r),o(c,a-.05,a,n,n+.035,t,r),o(c,s,a,n,n+.035,t,t+.06),o(c,s,a,n,n+.035,r-.06,r);for(let h=t+.08;h<r-.08;h+=.055)o(c,s+.04,a-.04,n+.005,n+.035-.004,h,h+.035)}function Ia(e,o,s,a,t,r,n,c=!1){const d=a/2+.06,h=.016,f=c?-.005:.01;for(let i=s-d+.05;i<=s+d-.04;i+=.105)o(e.ironG,i-h/2,i+h/2,n-h,n,t-.02,r+.02);for(const i of[t+.05,(t+r)/2,r-.05])o(e.ironG,s-d,s+d,n-h*1.4,n+.004,i-.012,i+.012),o(e.ironG,s-d-.01,s-d+.01,f,n,i-.01,i+.01),o(e.ironG,s+d-.01,s+d+.01,f,n,i-.01,i+.01);if(c)for(const i of[s-d,s+d])o(e.ironG,i-.008,i+.008,n-h,n,t-.02,r+.02);else for(let i=t+.2;i<r-.1;i+=.3)o(e.ironG,s-d-.008,s-d+.008,.02,n,i-.008,i+.008),o(e.ironG,s+d-.008,s+d+.008,.02,n,i-.008,i+.008);o(e.painted,s-d-.08,s+d+.08,0,n+.07,r+.03,r+.1),o(e.painted,s-d-.04,s+d+.04,0,n+.04,r+.1,r+.15),o(e.terra,s-d-.05,s+d+.05,0,n+.05,t-.1,t-.03)}let yn=[];function di(e,o,s,a){e({obox:(r,n,c,d,h,f,i)=>yn.push([r,n,i,a])},o-.01,o+.01,0,.002,s,s+.01)}function Ko(e,o,s,a,t,r){const n=a/2;di(o,s,t-.11,n+.08);const c=.17;o(e.glass,s-n,s+n,-.02,.006,t,r),o(e.painted,s-n-.12,s-n,0,c,t-.02,r+.12),o(e.painted,s+n,s+n+.12,0,c,t-.02,r+.12),o(e.painted,s-n-.12,s+n+.12,0,c,r,r+.12),o(e.painted,s-n-.17,s+n+.17,0,c-.03,r+.12,r+.17),o(e.timberDark,s-.02,s+.02,0,.02,t,r),o(e.timberDark,s-n,s+n,0,.02,t+(r-t)*.62,t+(r-t)*.62+.04),o(e.terra,s-n-.14,s+n+.14,0,c+.07,t-.06,t),o(e.painted,s-n-.1,s+n+.1,0,c-.02,t-.11,t-.06)}function U2(e,o,s,a,t){const r=a/2,n=2.12,c=t()<.7?e.timber:e.timberDark;o(c,s-r,s+r,-.04,0,0,n);const d=a>1.15?2:1,h=a/d;for(let f=0;f<d;f++){const i=s-r+f*h;for(let l=0;l<3;l++){const m=.18+l*.64;o(c,i+.09,i+h-.09,0,.022,m,m+.52)}o(e.ironB,i+h*(f===0?.85:.15)-.015,i+h*(f===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,s-r-.09,s-r,-.04,.1,0,n+.09),o(e.timberDark,s+r,s+r+.09,-.04,.1,0,n+.09),o(e.timberDark,s-r-.09,s+r+.09,-.04,.1,n,n+.09),o(e.painted,s-r-.24,s-r-.09,0,.2,0,n+.24),o(e.painted,s+r+.09,s+r+.24,0,.2,0,n+.24),o(e.painted,s-r-.24,s+r+.24,0,.2,n+.09,n+.24),o(e.terra,s-r-.05,s+r+.05,0,.34,0,.11),o(e.ceramic,s+r+.32,s+r+.54,0,.015,1.55,1.72),o(e.coir,s-r+.08,s+r-.08,.36,.86,0,.018),o(e.timberDark,s-r+.06,s+r-.06,.34,.36,0,.02),o(e.painted,s-r-.4,s-r-.32,0,.025,1.18,1.28),o(e.painted,s-r-.385,s-r-.335,0,.012,1.28,2.2),t()<.55&&(o(e.ironG,s+r+.3,s+r+.58,0,.1,1,1.32),di(o,s+r+.44,1,.13),o(e.ironB,s+r+.34,s+r+.54,.1,.106,1.24,1.26))}function pi(e,o,s,a){o(e.painted,s-.13,s+.13,0,.03,a-.08,a+.08);for(let t=-2;t<=2;t++)o(e.ironB,s-.1,s+.1,0,.035,a+t*.028-.006,a+t*.028+.006)}function k1(e,o,s,a){o(e.painted,s-.045,s+.045,.04,.13,.12,a-.15);for(let t=.6;t<a-.3;t+=1.2)o(e.ironB,s-.06,s+.06,0,.05,t,t+.03);o(e.painted,s-.05,s+.12,.04,.16,0,.14),o(e.painted,s-.11,s+.11,0,.2,a-.22,a-.12),o(e.painted,s+.16,s+.42,0,.09,.55,.88)}function ui(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function B2(e,o,s){const a=Go(o),t=(m,u,v=0)=>[o.p[0]+m*o.d[0]+v*o.n[0],u,o.p[1]+m*o.d[1]+v*o.n[1]],r=s?3.01:3.45,n=s?5.035:4.62,c=.1,d=-.17,h=s?.84:.76,f=s?.11:.98,i=f+h+(s?.3:.18),l=(m,u,v,g=v,b=o.H)=>{e.stucco.quadUV(t(u,g),t(m,v),t(m,b),t(u,b),[o.len-u,g],[o.len-m,v],[o.len-m,b],[o.len-u,b])};l(0,o.len,-.02,-.02,r),l(0,f,r),l(f+h,i,r),l(i+h,o.len,r);for(const m of[f,i]){const u=m+h;e.stucco.quad(t(m,r,d),t(m,r),t(m,n),t(m,n,d)),e.stucco.quad(t(u,r),t(u,r,d),t(u,n,d),t(u,n)),a(e.painted,m,u,d,.018,r-.036,r),e.painted.quad(t(m,r-.036),t(m,r-.036,.018),t(u,r-.036,.018),t(u,r-.036));const v=M=>n+4*c*M*(1-M);for(let M=0;M<12;M++){const z=m+h*M/12,k=m+h*(M+1)/12,A=v(M/12),P=v((M+1)/12);l(z,k,A,P),e.stucco.quad(t(z,A,d),t(z,A),t(k,P),t(k,P,d)),e.timberDark.quad(t(k,n-.04,d),t(z,n-.04,d),t(z,A,d),t(k,P,d))}e.glass.quad(t(u,r,d),t(m,r,d),t(m,n-.04,d),t(u,n-.04,d)),a(e.timberDark,m,u,d,-.08,n-.055,n-.024),e.timberDark.quad(t(m,n-.055,d),t(m,n-.055,-.08),t(u,n-.055,-.08),t(u,n-.055,d));for(const M of[m,u-.032])a(e.timberDark,M,M+.032,d,-.08,r,n-.055);const g=s?.385:.345,b=r+.014,x=n-.059;for(const M of[!1,!0]){const z=!s&&M&&m===f?80*Math.PI/180:0,k=Math.cos(z),A=Math.sin(z),P=M?u-.033-g*k:m+.033,S=-.073+g*A,D=(C,le,me)=>t(P+C*k+me*A,le,S-C*A+me*k),[B,,$]=D(0,0,0),se=Go({p:[B,$],d:[o.d[0]*k-o.n[0]*A,o.d[1]*k-o.n[1]*A],n:[o.n[0]*k+o.d[0]*A,o.n[1]*k+o.d[1]*A]}),Y=M?u-.033:m+.033;for(const C of[b+.12,x-.17])a(e.ironB,Y-.011,Y+.011,-.092,-.052,C,C+.05);const j=.036,ne=(C,le,me,Pe)=>{se(e.timber,C,le,-.019,.019,me,Pe),e.timber.quad(D(C,me,-.019),D(C,me,.019),D(le,me,.019),D(le,me,-.019))};ne(0,j,b,x),ne(g-j,g,b,x);const fe=(b+x)/2,ie=s?21:11;for(const[C,le]of[[b,b+.05],[fe-.03,fe+.03],[x-.05,x]])ne(j,g-j,C,le);for(const C of[b+.05,fe+.03])for(let le=0;le<ie;le++){const me=C+.003+le*(s?.0425:.041),Pe=j,Ce=g-j;e.timber.quad(D(Ce,me,.015),D(Pe,me,.015),D(Pe,me+.032,-.014),D(Ce,me+.032,-.014)),e.timberDark.quad(D(Pe,me,.015),D(Ce,me,.015),D(Ce,me+.026,-.014),D(Pe,me+.026,-.014)),e.timberDark.quad(D(Pe,me+.026,-.014),D(Ce,me+.026,-.014),D(Ce,me+.032,-.014),D(Pe,me+.032,-.014))}}}}function O2(e,o){const s=Go(o),a=(x,M,z)=>[o.p[0]+x*o.d[0]+z*o.n[0],M,o.p[1]+x*o.d[1]+z*o.n[1]],t=(x,M,z,k,A,P,S)=>{s(x,M,z,k,A,P,S),x.quad(a(M,P,k),a(M,P,A),a(z,P,A),a(z,P,k))},r=2.96,n=5.16,c=o.len-.095,d=x=>o.len-.126*x,h=(x,M,z)=>{const k=j=>[a(0,j,0),a(o.len,j,0),a(d(.945),j,.945),a(0,j,.945)],[A,P,S,D]=k(M),[B,$,se,Y]=k(z);x.quad(A,D,S,P),x.quad(B,$,se,Y),x.quad(S,D,Y,se),x.quad(D,A,B,Y),x.quad(P,S,se,$)};h(e.painted,r-.17,r-.025),h(e.terra,r-.025,r),t(e.timberDark,0,c,.77,.895,n,n+.105),t(e.painted,0,c,.79,.946,n+.105,n+.21),t(e.painted,0,c,.93,.967,n+.116,n+.139);const f=[.19,1.31,2.52,c-.19];for(const x of f){t(e.timber,x-.05,x+.05,.78,.88,r,n-.068);for(const[M,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])t(e.timberDark,x-z,x+z,.763,.895,n+M,n+Math.min(0,M+.025))}const i=(x,M)=>{t(e.timber,x,M,.803,.863,r+.845,r+.89),t(e.timber,x,M,.807,.859,r+.055,r+.09);const z=Math.ceil((M-x)/.115);for(let k=1;k<z;k++){const A=x+(M-x)*k/z;s(e.timberDark,A-.012,A+.012,.818,.848,r+.09,r+.845)}};let l=0;for(const x of f)i(l,x-.05),l=x+.05;i(l,c);const m=.99,u=o.H-.09,v=n+.21,g=x=>a(x*o.len/d(m),u-.085,0),b=x=>a(x,v-.085,m);e.soffit.quad(g(0),b(0),b(d(m)),g(d(m)));for(let x=0;x<17;x++){const M=d(m)/17,z=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const A=(x+k/6)*M,P=(x+(k+1)/6)*M,S=z(k),D=z(k+1),B=a(A*o.len/d(m),u+S,0),$=a(P*o.len/d(m),u+D,0),se=a(P,v+D,m),Y=a(A,v+S,m);e.eaveClay.quad(B,$,se,Y);const j=a(A,v+S-.032,m),ne=a(P,v+D-.032,m);e.eaveClay.quad(ne,j,Y,se),e.painted.quad(b(P),b(A),j,ne),!x&&!k&&e.painted.quad(b(A),g(A),B,Y),x===16&&k===5&&e.painted.quad(g(P),b(P),se,$)}}}function H2(e,o,s){const a=Go(o),t=o.len;if(t<2.4)return;const r=Math.max(1,Math.floor((t-.6)/2.7)),n=t/r,c=jr.some(({facade:h})=>[o.p,o.q].every(([f,i])=>h.some(([l,m])=>Math.hypot(f-l,i-m)<.001))),d=o.H>4.5;for(let h=0;h<r;h++){const f=n*(h+.5),i=s(),l=i<.62&&s()<.55;if(!c&&i<.62?(Ko(e,a,f,.8,1,2),l?(no(e,a,f-.41,f-.01,1.01,1.99,.03,e.shutterG),no(e,a,f+.01,f+.41,1.01,1.99,.03,e.shutterG)):(no(e,a,f-.98,f-.56,1.01,1.99,0,e.shutterG),no(e,a,f+.56,f+.98,1.01,1.99,0,e.shutterG))):!c&&i<.8&&(Ko(e,a,f,.5,1.45,1.95),Ia(e,a,f,.5,1.45,1.95,.1)),d&&s()<.85){const m=s()<.5;ui(o.p,o.q)||(Ko(e,a,f,.8,3.55,4.75),m?(no(e,a,f-.98,f-.56,3.56,4.74,0,e.shutterG),no(e,a,f+.56,f+.98,3.56,4.74,0,e.shutterG)):(no(e,a,f-.41,f-.01,3.56,4.74,.03,e.timber),no(e,a,f+.01,f+.41,3.56,4.74,.03,e.timber)))}s()<.3&&pi(e,a,f+.9,.3)}t>3&&s()<.6&&k1(e,a,t-.25,o.H)}function Y2(e,o,s,a,t){e.stucco.obox(o,s,1,0,.6,.48,a,a+t),e.painted.obox(o,s,1,0,.7,.58,a+t,a+t+.06);for(const r of[-1,1])e.painted.obox(o+r*.24,s,1,0,.1,.4,a+t+.06,a+t+.3);e.terra.obox(o,s,1,0,.8,.66,a+t+.3,a+t+.36),e.roof.obox(o,s,1,0,.74,.6,a+t+.36,a+t+.44)}function X2(e,o,s,a){Ko(e,o,s,.85,a+.1,a+2.15),o(e.painted,s-.85,s+.85,0,.55,a-.1,a),o(e.ironB,s-.85,s+.85,.5,.54,a+.92,a+.96);for(let t=s-.82;t<=s+.83;t+=.11)o(e.ironB,t-.007,t+.007,.515,.53,a,a+.93);o(e.ironB,s-.86,s-.84,0,.54,a+.92,a+.96),o(e.ironB,s+.84,s+.86,0,.54,a+.92,a+.96)}function K2(e,o,s,a,t,r){o(e.ironB,s-.015,s+.015,0,.26,a+.33,a+.36),o(e.ironB,s-.04,s+.04,0,.02,a+.2,a+.42),o(e.lantern,s-.07,s+.07,.17,.31,a,a+.28),o(e.ironB,s-.095,s+.095,.145,.335,a+.28,a+.33),o(e.ironB,s-.05,s+.05,.19,.29,a+.33,a+.38),o(e.ironB,s-.08,s+.08,.16,.32,a-.04,a);const n=r.p[0]+r.d[0]*s+r.n[0]*.24,c=r.p[1]+r.d[1]*s+r.n[1]*.24;t.push({x:n,y:a+.14,z:c,hanging:!1})}function Z2(e,o,s,a,t,r){const{at:n,y:c}=xa.lamp,d=c-.12,h=c+.27,f=Go(o),i=(P,S,D)=>[o.p[0]+o.d[0]*(n+P)+o.n[0]*S,D,o.p[1]+o.d[1]*(n+P)+o.n[1]*S],[l,,m]=i(0,r,d);f(e.ironB,n-.05,n+.05,0,.025,d-.32,d-.035),f(e.ironB,n-.014,n+.014,.022,r+.012,d-.109,d-.085);const u=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([P,S])=>new V(...i(0,P,d+S)));V0.push(new Mn(new Cs(u),24,.011,6,!1)),V0.push($o([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,d-.104,m));const v=new $t,g=(P,S)=>[i(-P,r-P,S),i(P,r-P,S),i(P,r+P,S),i(-P,r+P,S)],b=g(.079,d),x=g(.142,h),M=g(.167,h+.03),z=g(.063,h+.164);for(let P=0;P<4;P++){const S=(P+1)%4;v.quad(b[P],b[S],x[S],x[P]),e.ironB.quad(M[P],M[S],z[S],z[P]);const D=new Yi(new V(...b[P]),new V(...x[P]));V0.push(new Mn(D,1,.012,6,!1))}for(const[P,S,D]of[[.092,d-.026,d],[.17,h,h+.03],[.066,h+.164,h+.195]])f(e.ironB,n-P,n+P,r-P,r+P,S,D);V0.push($o([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,h+.195,m));const k=new Qt(v.build(),s0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const A=new Qt($o([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,d,m,12),a.ceramicWhite);A.name="elena-corner-unlit-globe",s.add(k,A),t.push({x:l,y:d+.11,z:m,hanging:!1})}const J2=tc.fronts.filter(e=>e.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(e.id));function S1({p:e,q:o}){return e[0]===-174.06&&e[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function mr(e){return e.p[0]===-184.28&&e.p[1]===9.32&&e.q[0]===-187.71&&e.q[1]===11.38}function mi(e,o,s,a){const t=(r,n)=>new V(e.p[0]+e.d[0]*(o+r)+e.n[0]*a,s+n,e.p[1]+e.d[1]*(o+r)+e.n[1]*a);for(const r of[-1,1]){const n=t(.049*r,0),c=new Cs([t(0,-.094),n,t(0,.094)]);V0.push(new Mn(c,2,.008,6,!1))}}function Q2(e){return e.p[0]===-191.19&&e.p[1]===14.76&&e.q[0]===-193.54&&e.q[1]===16.05}function e3(e,o,s){const a=go,t=a+2.035,r=.6,n=.495,c=.58,d=(i,l,m)=>[o.p[0]+i*o.d[0]+l*o.n[0],m,o.p[1]+i*o.d[1]+l*o.n[1]],h=(i,l,m,u,v)=>e.painted.quad(d(i,m,v),d(i,u,v),d(l,u,v),d(l,m,v)),f=e.timberDark.seed;for(const i of[.4,2.3]){const l=Math.min(Math.max(i,r),o.len-r);e.timberDark.seed=11,s(e.timberDark,l-n,l+n,-.006,.028,a,t),e.timberDark.seed=10;for(const u of[-1,1]){const v=l+u*n*.5;no(e,s,v-n*.5+.004,v+n*.5-.004,a+.024,t-.018,.026,e.timberDark),s(e.timberDark,v-.242,v+.242,.058,.069,a+.87,a+.928);const g=l+u*(n+c)*.5;s(e.painted,g-.0425,g+.0425,-.006,.11,a,t+.075)}s(e.painted,l-c,l+c,-.006,.132,a,a+.025);const m=u=>t-.105*((u-l)/n)**2;for(let u=0;u<16;u++){const v=l-n+u*n/8,g=v+n/8,b=m(v),x=m(g);e.painted.quad(d(g,.11,x),d(v,.11,b),d(v,.11,t+.075),d(g,.11,t+.075)),e.painted.quad(d(g,.11,x),d(g,0,x),d(v,0,b),d(v,.11,b))}s(e.painted,l-c,l+c,-.006,.145,t+.075,t+.115),h(l-c,l+c,.11,.145,t+.075)}e.timberDark.seed=f}const Ma=Fn.find(e=>e.id==="6165501UF1366N_part5").ring.slice(38,42),Zs=Fn.find(e=>e.id==="6165501UF1366N_part1").ring.slice(3),vr=(e,o)=>e[0]===o[0]&&e[1]===o[1],vi=3.26;function t3(e,o){const s=vi,a=s+.14,t=(j,ne)=>{const fe=Math.hypot(ne[0]-j[0],ne[1]-j[1]),ie=[(ne[0]-j[0])/fe,(ne[1]-j[1])/fe],C=[ie[1],-ie[0]];return{p:j,q:ne,d:ie,n:C,len:fe,H:o,kind:"pool"}},[r,n,c,d]=Ma;for(const j of[t(r,n),t(n,c),t(c,d)])e.stucco.quad([j.q[0],s,j.q[1]],[j.p[0],s,j.p[1]],[j.p[0],o,j.p[1]],[j.q[0],o,j.q[1]]),P1(e,j);const h=t(n,c),f=Go(h),i=(j,ne)=>[n[0]+j*h.d[0]+ne*h.n[0],n[1]+j*h.d[1]+ne*h.n[1]],l=(j,ne,fe)=>{const[ie,C]=i(j,ne);return[ie,fe,C]},m=(j,ne,fe,ie,C,le)=>j.quad(l(ne,ie,le),l(ne,C,le),l(fe,C,le),l(fe,ie,le)),u=[r,n,c,d,i(4.18,1.94),i(.045,1.94)];e.painted.horizontal(u,s,!1),e.terra.horizontal(u,a);for(let j=3;j<u.length;j++){const[ne,fe]=u[j],[ie,C]=u[(j+1)%u.length];e.painted.quad([ne,s,fe],[ie,s,C],[ie,a,C],[ne,a,fe])}const v=(j,ne,fe,ie,C)=>{const le=(He,Ct,l0,u0)=>[[He-.036,l0],[He+.036,l0],[He+.036,u0],[He-.036,u0]].map(([w0,A0])=>[j.p[0]+w0*j.d[0]+A0*j.n[0],Ct,j.p[1]+w0*j.d[1]+A0*j.n[1]]),me=le(ne,s-.72,ie+.021,ie+.067),Pe=le(fe,s,C-.021,C),Ce=e.timberDark,ht=le(ne,s-.774,ie,ie+.067);Go(j)(Ce,ne-.036,ne+.036,ie,ie+.067,s-.774,s-.72),Ce.quad(ht[0],ht[3],ht[2],ht[1]),Ce.quad(me[0],me[3],me[2],me[1]),Ce.quad(Pe[0],Pe[1],Pe[2],Pe[3]);for(let He=0;He<4;He++){const Ct=(He+1)%4;Ce.quad(me[He],me[Ct],Pe[Ct],Pe[He])}};v(t(Zs[1],Zs[2]),.0625,.306,.11,.173),v(t(Zs[2],Zs[3]),1.24,1.046,0,.203),f(e.eaveClay,.045,4.18,1.936,1.965,a-.024,a+.021),m(e.eaveClay,.045,4.18,1.936,1.965,a-.024);for(const j of[1,2.8]){const ne=a+2.04;f(e.timberDark,j-.47,j+.47,-.003,.027,a,ne);for(const fe of[-1,1]){const ie=j+.235*fe;no(e,f,ie-.231,ie+.231,a+.015,ne-.012,.026,e.timberDark),f(e.timberDark,ie-.23,ie+.23,.059,.072,a+.86,a+.919);const C=j+fe*.5;f(e.painted,C-.03,C+.03,0,.081,a,ne+.06)}f(e.painted,j-.47,j+.47,0,.081,ne,ne+.06),m(e.painted,j-.47,j+.47,.027,.081,ne)}const g=[.3,2,3.81],b=1.82,x=a+2.08,M=a+2.7,z=a+2.22,k=2.06,A=j=>M+(z-M)*j/k,P=a+.055,S=a+.83;for(const j of g)f(e.timberDark,j-.053,j+.053,b-.053,b+.053,a,x);const D=(j,ne,fe,ie)=>{for(const C of[P,S])f(e.timberDark,j,ne,fe,ie,C,C+.053),m(e.timberDark,j,ne,fe,ie,C);for(let C=1;C<=9;C++){const le=ie-fe>ne-j?(j+ne)/2:j+(ne-j)*C/10,me=ie-fe>ne-j?fe+(ie-fe)*C/10:(fe+ie)/2;f(e.timberDark,le-.019,le+.019,me-.019,me+.019,P+.053,S)}};for(let j=1;j<g.length;j++)D(g[j-1]+.053,g[j]-.053,b-.032,b+.032);for(const j of[g[0],g[2]])D(j-.032,j+.032,0,b-.053);const B=.18,$=3.96,se=j=>A(j)-.08,Y=(j,ne,fe,ie,C,le,me)=>{const Pe=[[ne,ie],[fe,ie],[fe,C],[ne,C]],Ce=Pe.map(([Ct,l0])=>l(Ct,l0,le(l0))),ht=Pe.map(([Ct,l0])=>l(Ct,l0,me(l0)));j===e.roof&&e.roof.quad(Ce[0],Ce[1],Ce[2],Ce[3]);const He=j===e.roof?e.painted:j;He.quad(ht[0],ht[3],ht[2],ht[1]);for(let Ct=0;Ct<4;Ct++){const l0=(Ct+1)%4;He.quad(ht[Ct],ht[l0],Ce[l0],Ce[Ct])}};Y(e.roof,B,$,0,k,A,se),Y(e.timberDark,B,$,b-.07,b+.07,se,()=>x);for(let j=0;j<7;j++){const ne=g[0]+(g[2]-g[0])*j/6,fe=ie=>se(ie)-.082;Y(e.timber,ne-.043,ne+.043,0,b-.07,se,fe),Y(e.timber,ne-.043,ne+.043,b+.07,k-.018,se,fe)}for(let j=0;j<18;j++){const ne=B+(j+.5)*.21,fe=k+.096+.008*Math.sin(4.1*j),ie=(C,le,me=0)=>{const Pe=Math.PI*C/8;return l(ne-(.098-me)*Math.cos(Pe),le,A(le)-.012+(.089-me)*Math.sin(Pe))};for(let C=0;C<8;C++){const le=ie(C,fe),me=ie(C+1,fe),Pe=ie(C,fe,.021),Ce=ie(C+1,fe,.021),ht=k-.25;e.eaveClay.quad(ie(C,ht),ie(C+1,ht),me,le),e.eaveClay.quad(Pe,Ce,ie(C+1,ht,.021),ie(C,ht,.021)),e.eaveClay.quad(le,me,Ce,Pe),e.eaveClay.quad(ie(C,ht,.021),ie(C+1,ht,.021),ie(C+1,ht),ie(C,ht))}for(const C of[0,8]){const le=ie(C,fe),me=ie(C,fe,.021),Pe=ie(C,k),Ce=ie(C,k,.021);C===0?e.eaveClay.quad(Pe,le,me,Ce):e.eaveClay.quad(Ce,me,le,Pe)}}}function o3(e,o,s,a){if(!(o.p[0]===-189.03&&o.p[1]===12.63&&o.q[0]===-191.57&&o.q[1]===14.07))return;const r=3.4,n=5.45;s(e.timberDark,a-.424,a+.424,.016,.039,r,n);for(const h of[-1,1]){const f=a+h*.212;no(e,s,f-.206,f+.206,r+.008,n-.006,.038,e.timberDark),s(e.timberDark,f-.204,f+.204,.071,.081,r+1.29,r+1.35)}const c=(h,f,i)=>[o.p[0]+o.d[0]*(a+h)+o.n[0]*i,f,o.p[1]+o.d[1]*(a+h)+o.n[1]*i],d=h=>n-.092*(h/.425)**2;for(let h=0;h<13;h++){const f=.85*(h/13-.5),i=.85*((h+1)/13-.5),l=d(f),m=d(i);e.painted.quad(c(i,m,.17),c(f,l,.17),c(f,n,.17),c(i,n,.17)),e.painted.quad(c(i,m,.17),c(i,m,0),c(f,l,0),c(f,l,.17))}s(e.painted,a-.6,a+.6,0,.242,n+.105,n+.156),s(e.painted,a-.95,a+.95,.938,.982,3.18,3.276);for(let h=1;h<=13;h+=2)mi(o,a-.91+h*.12,3.755,.91)}function s3(e,o){const s=Oo.awnings.find(i=>i.id==="np-awning-blue-stripes"),a=Go(o),t=o.len/2,r=o.len*75/328,n=(i,l,m)=>[o.p[0]+o.d[0]*i+o.n[0]*l,m,o.p[1]+o.d[1]*i+o.n[1]*l],c=go,d=c+s.height+s.drop,h=d+.17,f=Math.min(o.H-.35,5.54);for(const[i,l]of[[c,d-.44],[h,f]]){a(e.timberDark,t-r,t+r,-.01,.024,i,l+.105);for(let v=0;v<4;v++){const g=t-r+v*r/2;no(e,a,g+.005,g+r/2-.005,i,l,.022)}for(const v of[-1,1]){const g=t+v*(r+.105);a(e.painted,g-.105,g+.105,-.01,.155,i,l+.12)}const m=r+.21,u=v=>l+.095*(1-((v-t)/m)**2);for(let v=0;v<16;v++){const g=t-m+v*m/8,b=g+m/8,x=u(g),M=u(b),z=e.painted;z.quad(n(b,.16,M),n(g,.16,x),n(g,.16,x+.15),n(b,.16,M+.15)),z.quad(n(b,.16,M),n(b,0,M),n(g,0,x),n(g,.16,x)),z.quad(n(b,.21,M+.15),n(g,.21,x+.15),n(g,.21,x+.2),n(b,.21,M+.2)),z.quad(n(b,.21,M+.2),n(g,.21,x+.2),n(g,0,x+.2),n(b,0,M+.2)),z.quad(n(b,.21,M+.15),n(b,.16,M+.15),n(g,.16,x+.15),n(g,.21,x+.15))}for(const v of[-1,1]){const g=t+v*m;a(e.painted,g-.006,g+.006,0,.21,l,l+.2)}}a(e.painted,t-r-.26,t+r+.26,-.01,.275,h-.1,h);for(const i of[h+.06,h+.76]){a(e.ironB,t-r-.08,t+r+.08,.215,.242,i,i+.026);for(const l of[-1,1]){const m=t+l*(r+.07);a(e.ironB,m-.012,m+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const l=t+i*r/8;a(e.ironB,l-.009,l+.009,.219,.237,h,h+.78),i%2===0&&Math.abs(i)<8&&mi(o,l,h+.39,.228)}}function n3(e){const o=Oo.arches.find(z=>z.id==="np-alley-arch"),[s,a]=o.from,[t,r]=o.to,n=Math.hypot(t-s,r-a),c=n/2,d=o.depth/2,h=(t-s)/n,f=(r-a)/n,i=(c*c+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-i+Math.sqrt(i*i-z*z),m=(h*(-184.11-t)+f*(4.2-r))/(-f*(-184.11-t)+h*(4.2-r)),u=z=>Math.max(-d,(z-c+.002)/m),v=(z,k,A)=>[s+h*(z+c)-f*k,A,a+f*(z+c)+h*k],g=e.painted,b=z=>[v(z,u(z),l(z)),v(z,d,l(z)),v(z,d,l(z)-.04),v(z,u(z),l(z)-.04)],x=Array.from({length:33},(z,k)=>n*k/32-c);x.push(c-.002-d*m),x.sort((z,k)=>z-k);let M=b(-c);g.quad(M[3],M[2],M[1],M[0]);for(const z of x.slice(1)){const k=b(z);for(let A=0;A<4;A++){const P=(A+1)%4;g.quad(M[A],M[P],k[P],k[A])}M=k}g.quad(M[0],M[1],M[2],M[3]);for(const z of[-1,1]){const k=z*(c-.05),A=.037,P=[[-A,-A],[-A,A],[A,A],[A,-A]],S=P.map(([B,$])=>v(k+B,$,-.03)),D=P.map(([B,$])=>v(k+B,$,l(k+B)-.035));for(let B=0;B<4;B++){const $=(B+1)%4;g.quad(S[B],S[$],D[$],D[B])}g.quad(D[0],D[1],D[2],D[3])}}function gr(e,o=!1){const s=o?"np-awning-blue-stripes":"np-awning-grey",a=Oo.awnings.find(b=>b.id===s),[t,r]=a.wall,n=Math.hypot(r[0]-t[0],r[1]-t[1]),c=[(r[0]-t[0])/n,(r[1]-t[1])/n],d=a.out,h=Go({p:t,d:c,n:d}),f=o?a.depth:Math.min(1.85,a.depth),i=(o?go:1.22-.82)+a.height+a.drop,l=i-a.drop*f/a.depth,m=new $t,u=(b,x,M)=>[t[0]+c[0]*b+d[0]*x,M,t[1]+c[1]*b+d[1]*x],v=u(0,f,l),g=u(n,f,l);m.quad(v,g,u(n,0,i),u(0,0,i)),m.quad(u(0,f,l-.22),u(n,f,l-.22),g,v),h(e.painted,0,n,-.018,.065,i-.055,i+.028),h(e.painted,0,n,f-.072,f+.008,l-.04,l+.02);for(const b of[.06,n-.06])h(e.ironB,b-.014,b+.014,-.01,.046,l-.04,i),h(e.ironB,b-.014,b+.014,.045,f-.06,l-.035,l-.008);return m}function a3(e,o,s){const[a,t]=Oo.awnings.find(h=>h.id==="np-awning-grey").wall,r=((a[0]+t[0])*.5-o.p[0])*o.d[0]+((a[1]+t[1])*.5-o.p[1])*o.d[1],n=Math.hypot(a[0]-t[0],a[1]-t[1])*.3,c=Xn,d=c+2.21;s(e.glass,r-n,r+n,-.01,.012,c,d),s(e.timberDark,r-.028,r+.028,.008,.052,c,d),s(e.timberDark,r-n,r+n,.008,.05,c,c+.095),s(e.timberDark,r-n,r+n,.008,.05,d-.074,d),s(e.painted,r-n-.08,r+n+.08,-.008,.135,c,c+.031),s(e.painted,r-n-.08,r+n+.08,-.008,.118,d,d+.093);for(const h of[-1,1]){const f=r+h*n;s(e.timberDark,f-.04,f+.04,-.008,.077,c+.03,d);const i=f+h*.23;s(e.timberDark,i-.184,i+.184,-.008,.023,c+.05,d-.02),no(e,s,i-.184,i+.184,c+.05,d-.02,.022);for(const l of[c+.26,d-.26])s(e.ironB,f-.054,f+.054,.036,.086,l,l+.047)}}function r3(e,o,s,a,t){const r=n=>{const c=n.map(([m,u,v])=>{const g=(b,x)=>[o.p[0]+o.d[0]*(s+b)+o.n[0]*x,m,o.p[1]+o.d[1]*(s+b)+o.n[1]*x];return[g(u,v),g(-u,v),g(-u,-.008),g(u,-.008)]}),d=e.painted,[h,f,i,l]=c[0];d.quad(l,i,f,h);for(let m=1;m<c.length;m++){const u=c[m-1],v=c[m];for(let g=0;g<3;g++)d.quad(u[g],u[g+1],v[g+1],v[g])}d.quad(...c[c.length-1])};r([[a-.45,1.18,.29],[a-.405,1.18,.29],[a-.37,1.105,.18],[a-.27,1.105,.18],[a-.24,1.18,.295],[a-.19,1.18,.295],[a-.16,1.105,.18],[a-.095,1.105,.18],[a-.035,1.21,.335],[a+.009,1.21,.335]]),r([[t+.17,.59,.108],[t+.29,.59,.108],[t+.34,.71,.285],[t+.39,.71,.285],[t+.42,.6,.165],[t+.6,.43,.085]])}function i3(e,o,s,a){const t=Go(o),r=o.len;if(r<1.4)return;const n=(o.p[0]+o.q[0])/2,c=(o.p[1]+o.q[1])/2,d=J2.some(({box:[l,m,u,v],facing:g})=>n>=l&&n<=u&&c>=m&&c<=v&&g[0]*o.n[0]+g[1]*o.n[1]>.5),h=Math.max(1,Math.floor((r-.6)/2.5)),f=r/h,i=o.H>4.5;for(let l=0;l<h;l++){const m=f*(l+.5),u=S1(o),v=l===0&&u?3.62:3.4,g=Q2(o),b=u&&l===0||g?ho([...Object.values(e).map(z=>z.idx),yn,V0]):void 0,x=s();if(x<.42?(Ko(e,t,m,.95,.85,1.95),s()<.6&&(no(e,t,m-.46,m-.01,.86,1.94,.008),no(e,t,m+.01,m+.46,.86,1.94,.008)),Ia(e,t,m,.95,.85,1.95,.26),s()<.5&&pi(e,t,m+.85,.32)):x<.62?U2(e,t,m,s()<.5?1:1.4,s):x<.78&&(Ko(e,t,m,.6,1.25,1.85),Ia(e,t,m,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&s()<.6&&!d&&!g){const z=Math.min(1,f*.42);N2(e,o,m-z,m+z,2.45,1.15)}b&&(b(),g?e3(e,o,t):a3(e,o,t));const M=u||g?ho([...Object.values(e).map(z=>z.idx),yn,V0]):void 0;if(i&&o.kind==="pool"&&s()<.5)d?Ko(e,t,m,.85,v,5.45):V2(e,o,m,3.3,Math.min(1.9,f*.8));else if(i){const z=s();if(z<.55){Ko(e,t,m,.9,3.55,4.85);const k=wr(s)*1.3+.15,A=wr(s)*1.3+.15;ur(e,o,m-.58,.46,3.55,4.85,Math.PI-k,1),ur(e,o,m+.58,.46,3.55,4.85,A,1)}else z<.75?d?Ko(e,t,m,.85,v,5.45):X2(e,t,m,3.3):z<.85&&(Ko(e,t,m,.9,3.55,4.85),no(e,t,m-.46,m-.01,3.56,4.84,.06),no(e,t,m+.01,m+.46,3.56,4.84,.06))}if(M==null||M(),i&&u&&l!==1){const z=l===0?r*39/355:.75,k=v+1.24;Ko(e,t,m,z*2,v,k);for(const A of[-1,1])if(l===0){for(const S of[0,1]){const D=m+A*(S*z/2+.006),B=m+A*((S+1)*z/2-.006);no(e,t,Math.min(D,B),Math.max(D,B),v+.012,k-.005,.026,e.timberDark)}const P=m+A*z;t(e.timberDark,Math.min(m,P),Math.max(m,P),.056,.071,v+.58,v+.64)}else{const P=m+A*(z+.12),S=P+A*.32;t(e.timberDark,Math.min(P,S),Math.max(P,S),-.005,.012,v,k),no(e,t,Math.min(P,S),Math.max(P,S),v,k,.012,e.timberDark)}l===2&&r3(e,o,m,v,k)}i&&o.kind==="pool"&&o3(e,o,t,m),l%3===1&&s()<.7&&K2(e,t,Math.min(r-.3,m+f*.5),2.25,a,o)}r>3&&s()<.75&&k1(e,t,.25,o.H),r>7&&s()<.5&&k1(e,t,r-.25,o.H)}function wr(e){return e()}function P1(e,o){const s=Go(o);s(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),s(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function En(e,o,s=1){const t=Math.max(.7,Math.min(2.2,s)),r=(.55+t)*.4,n=o.H-.06,c=(u,v)=>[o.p[0]+o.d[0]*u+o.n[0]*v,o.p[1]+o.d[1]*u+o.n[1]*v],d=c(-.05,.55),h=c(o.len+.05,.55),f=c(o.len+.05,-t),i=c(-.05,-t),l=Math.hypot(.55+t,r);e.roof.quadUV([d[0],n,d[1]],[h[0],n,h[1]],[f[0],n+r,f[1]],[i[0],n+r,i[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),e.soffit.quad([h[0],n-.05,h[1]],[d[0],n-.05,d[1]],[i[0],n+r-.05,i[1]],[f[0],n+r-.05,f[1]]),e.soffit.quad([d[0],n-.05,d[1]],[h[0],n-.05,h[1]],[f[0],n+r-.05,f[1]],[i[0],n+r-.05,i[1]]);const m=Go(o);for(let u=.18;u<o.len-.1;u+=.5)m(e.timberDark,u-.04,u+.04,0,.55-.12,n-.13,n-.05);m(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,n-.12,n-.02),m(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,n-.025,n+.06);{const[u,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const b=new Ao(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(u+o.d[0]*g-o.n[0]*.028,n+.018,v+o.d[1]*g-o.n[1]*.028),hn.push(b)}}m(e.stucco,-.05,o.len+.05,-t-.14,-t+.02,o.H-.1,n+r),m(e.terra,-.06,o.len+.06,-t-.12,-t+.1,n+r-.02,n+r+.07),m(e.terra,-.06,o.len+.06,-t-.08,-t+.06,n+r+.07,n+r+.12);for(const u of[-.05,o.len+.05]){const v=c(u,.55),g=c(u,-t);e.stucco.quad([v[0],n-.05,v[1]],[g[0],n-.05,g[1]],[g[0],n+r-.03,g[1]],[v[0],n-.03,v[1]]),e.stucco.quad([v[0],n-.03,v[1]],[g[0],n+r-.03,g[1]],[g[0],n-.05,g[1]],[v[0],n-.05,v[1]])}}function Rs(e,o,s,a,t,r,n,c,d=r){const h=new ns;h.moveTo(-s,a),h.lineTo(-r,a),h.lineTo(-r,n),h.absellipse(0,n,r,d,Math.PI,0,!0),h.lineTo(r,a),h.lineTo(s,a),h.lineTo(s,t),h.lineTo(-s,t),h.lineTo(-s,a);const f=new ms(h,{depth:c,bevelEnabled:!1,curveSegments:28}),[i,l]=oe(e,o,0),m=new B0().makeBasis(new V(e.az,0,-e.ax),new V(0,1,0),new V(e.ax,0,e.az));return m.setPosition(i,0,l),f.applyMatrix4(m),f}function Vt(e,o,s,a,t,r,n,c){const[d,h]=oe(o,(s+a)/2,(t+r)/2);e.obox(d,h,o.ax,o.az,a-s,r-t,n,c)}function c3(e){const o=new $t,s=new Co;s.name="architecture";const a=new $t,t={stucco:new $t,painted:new $t,glass:new $t,timber:new $t,timberDark:new $t,ironG:new $t,ironB:new $t,terra:new $t,eaveClay:new $t,roof:new $t,lantern:new $t,ceramic:new $t,rubber:new $t,soffit:new $t,pane:new $t,awning:new $t,shutterG:new $t,coir:new $t,hose:new $t},r=[],n=[],c=[],d=[],h=M0(q0.origin,q0.along),f=[];V0=[],hn=[],yn=[];const i=F2();for(const Z of gc)i.push([So(Z)]);const l=Fn.filter(Z=>!Z.passage||Z.passage==="Calle Elena covered walkway").map(Z=>[So(Z.ring),...Z.holes.map(So)]);let m=[];try{m=N1.difference(N1.union(l[0],...l.slice(1)),...i)}catch(Z){console.warn("pilot: clipping failed",Z),m=l.map(de=>de)}const u=(Z,de)=>{for(const ge of Fn)if(rs(Z,de,ge.ring)){const ye=gs(ge.id)/4294967296;return ge.floors>=2?5.75+ye*.5:ge.floors===1?3.15+ye*.3:2.6}return 5.9};for(const Z of m){const de=Z[0];if(Math.abs(ba(de))<1.5)continue;let ge=0,ye=0;for(const we of de)ge+=we[0],ye+=we[1];ge/=de.length,ye/=de.length;let je=u(ge,ye);if(!rs(ge,ye,de)){const we=de[0],Re=de[1];je=u((we[0]+Re[0])/2+.01,(we[1]+Re[1])/2+.01)}t.stucco.seed=gs(String(ge.toFixed(1)))%997/997;const xe=ke(gs(ge.toFixed(1)+"/"+ye.toFixed(1)))()<.62,Ee=Z.map((we,Re)=>{const at=we.slice(0,-1),Fe=ba(at);return(Re===0?Fe>0:Fe<0)?at:at.slice().reverse()}),Xe=Ee[0],ee=Xe.findIndex(we=>vr(we,Ma[0])),ve=ee>=0&&[...Zs,Ma[3]].every((we,Re)=>vr(we,Xe[(ee+Re)%Xe.length]));ve&&t3(t,je);for(const we of Ee)for(let Re=0;Re<we.length;Re++){const at=ve&&we===Xe&&(Re-ee+we.length)%we.length<Zs.length,Fe=at?vi:je,Be=we[Re],Ae=we[(Re+1)%we.length],We=Ae[0]-Be[0],Ze=Ae[1]-Be[1],mt=Math.hypot(We,Ze);if(mt<.05)continue;const jt=[We/mt,Ze/mt],he=[jt[1],-jt[0]],[De,qe]=yt(to,(Be[0]+Ae[0])/2,(Be[1]+Ae[1])/2),ze=De>-2&&De<32&&Math.abs(qe)<12?a:t.stucco,Te=ui(Be,Ae);Te?B2(t,{p:Be,d:jt,n:he,len:mt,H:je},Te==="loggia"):ze.quad([Ae[0],-.02,Ae[1]],[Be[0],-.02,Be[1]],[Be[0],Fe,Be[1]],[Ae[0],Fe,Ae[1]],0,-.02);const Le=(Be[0]+Ae[0])/2+he[0]*.5,$e=(Be[1]+Ae[1])/2+he[1]*.5;if(wc(Le,$e))continue;let Ve="back";for(const tt of Uo)js(tt,Le,$e).d<tt.front+.6&&(Ve="lane");Le>o0.x0&&Le<o0.x1&&$e>o0.z0&&$e<o0.z1&&(Ve="pool");{const tt=$e>68?w1:g1,Qe=tt[0]-Le,rt=tt[1]-$e,be=Math.hypot(Qe,rt);Ve==="back"&&be<30&&(Qe*he[0]+rt*he[1])/be>.55&&mt>2.5&&(Ve="pool")}const Je=Po(wo[0],Le,$e,.6)||Po(wo[1],Le,$e,.8)||Po(wo[3],Le,$e,.8);Je&&(Ve="back");const pt=cc(Le,$e)?ho([...Object.values(t).map(tt=>tt.idx),V0,hn,n,yn]):void 0,st={p:Be,q:Ae,d:jt,n:he,len:mt,H:je,kind:Ve};let gt=.2;{const tt=(Be[0]+Ae[0])/2,Qe=(Be[1]+Ae[1])/2;for(;gt<8&&rs(tt-he[0]*gt,Qe-he[1]*gt,de);)gt+=.2}if(Ve==="back"&&!Je&&we===Ee[0]&&mt>2.4){const tt=(Be[0]+Ae[0])/2+he[0]*1.6,Qe=(Be[1]+Ae[1])/2+he[1]*1.6;let be=tt>jn.x0-12&&tt<jn.x1+12&&Qe>jn.z0-12&&Qe<jn.z1+12&&!pr(m,tt,Qe);for(const _e of wo)Po(_e,tt,Qe,.6)&&(be=!1);be&&H2(t,st,ke(gs("b"+Be[0].toFixed(2)+","+Be[1].toFixed(2))))}if(mr(st))s3(t,st),c.push({p:Be,q:Ae,n:he,top:Math.min(je,3.2)});else if(Ve==="lane"||Ve==="pool"){const tt=ke(gs(Be[0].toFixed(2)+","+Be[1].toFixed(2)));i3(t,st,tt,n),tt()<.35&&mt>2&&c.push({p:Be,q:Ae,n:he,top:Math.min(je,3.2),shadeHost:S1(st)})}at||we!==Ee[0]||(S1(st)||mr(st)?P1(t,st):xe||Ve==="lane"||Ve==="pool"?mt>.8&&En(t,st,gt/2-.05):Te==="loggia"?O2(t,st):mt>.3&&P1(t,st)),pt==null||pt()}if(xe&&Math.abs(ba(de))>28&&rs(ge,ye,de)){const we=ke(gs("ch"+ge.toFixed(1))),Re=ge+(we()-.5)*1.5,at=ye+(we()-.5)*1.5;rs(Re,at,de)&&Y2(t,Re,at,je-.1,1.7+we()*.5)}try{const we=ve?Ma.slice(0,3).concat([...Xe.slice(ee),...Xe.slice(0,ee)].slice(Zs.length)):Xe;t.painted.horizontal(we,je,!0,void 0,Ee.slice(1))}catch{}}const v=Ne,g=6.15,b=Eo;t.painted.horizontal(d0(v,0,b,-it-.26,it+.26),cs,!1),Vt(t.stucco,v,0,b,-it-.3,it+.3,cs,g);const{risers:x,rampLength:M,rampAcross:z}=U0.level,k=(Z,de,ge,ye)=>{const je=d0(v,Z,de,ge,ye);for(let xe=0;xe<4;xe++){const[Ee,Xe]=je[xe],[ee,ve]=je[(xe+1)%4];t.terra.quad([Ee,0,Xe],[Ee,Ke,Xe],[ee,Ke,ve],[ee,0,ve])}t.terra.horizontal(je,0,!1)};k(x[2]+.04,b,-it,z[0]),k(U0.level.rampLength,b,z[0],it),k(j0.a0,j0.a1,-j0.hw,j0.hw);const A=Ke/x.length;for(let Z=0;Z<2;Z++){const de=x[Z];Vt(t.painted,v,de,x[Z+1],-it,z[0],0,(Z+1)*A-.03),Vt(t.terra,v,de+.04,x[Z+1],-it,z[0],(Z+1)*A-.03,(Z+1)*A),Vt(t.painted,v,de,de+.04,-it,z[0],(Z+1)*A-.03,(Z+1)*A+.004)}Vt(t.painted,v,x[2],x[2]+.04,-it,z[0],0,Ke+.004);{const Z=z[0],de=it,ge=oe(v,0,Z),ye=oe(v,0,de),je=oe(v,M,Z),xe=oe(v,M,de);t.rubber.quad([ge[0],0,ge[1]],[ye[0],0,ye[1]],[ye[0],.005,ye[1]],[ge[0],.005,ge[1]]),t.rubber.quad([ge[0],.005,ge[1]],[ye[0],.005,ye[1]],[xe[0],Ke,xe[1]],[je[0],Ke,je[1]]),t.painted.quad([ge[0],0,ge[1]],[je[0],0,je[1]],[je[0],Ke,je[1]],[ge[0],.005,ge[1]])}const P=[],S=it-.05;P.push(Rs(v,-.3,it+.3,0,g,S,1.72,.3,S*fi)),P.push(Rs(v,b-.3,it+.3,Ke-.01,g,1.15,Ke+1.42,.32));const D=new Set(P),B=(Z,de)=>{const ge=Z.map(([ye,je])=>oe(v,ye,je));t.painted.horizontal(ge,de,!1),t.painted.horizontal(ge,de+.08);for(let ye=0;ye<ge.length;ye++){const[je,xe]=ge[ye],[Ee,Xe]=ge[(ye+1)%ge.length];t.painted.quad([Ee,de,Xe],[je,de,xe],[je,de+.08,xe],[Ee,de+.08,Xe])}};for(const Z of[-1,1]){const de=it+.004,ge=j0.hw+.004,ye=[[b-.36,1.11],[b+.08,1.11],[b+.08,ge],[b+.016,ge],[b+.016,1.154],[b-.296,1.154],[b-.296,de],[b-.36,de]];Z<0&&ye.reverse(),B(ye.map(([je,xe])=>[je,xe*Z]),Ke+1.37)}B([[-.36,-it-.3],[-.28,-it-.296],[-.28,-it+.046],[-.36,-it+.05]],1.67);const $=j0;Vt(t.stucco,v,$.a0,$.a1+.3,-$.hw-.3,-$.hw,0,3.4);const se=(Z,de,ge,ye,je,xe,Ee)=>{const Xe=je>0?Math.min(ge,$.a1-.205):ge;Vt(Z,v,de,Xe,$.hw-je,$.hw-ye,xe,Ee),xe>0&&Z.horizontal(d0(v,de,Xe,$.hw-je,$.hw-ye),xe,!1)},Y=.165;se(t.stucco,$.a0,$.a1+.3,-.3,-Y,0,3.4);let j=$.a0;for(const[Z,de,ge,ye]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const je=Z-de,xe=Z+de;se(t.stucco,j,je,-Y,0,0,3.4),se(t.terra,je,xe,-Y,0,0,Ke+.04);const Ee=new ns;Ee.moveTo(-de,ge),Ee.quadraticCurveTo(0,ge+2*ye,de,ge),Ee.lineTo(de,3.4),Ee.lineTo(-de,3.4),Ee.closePath();const Xe=new ms(Ee,{depth:Y,bevelEnabled:!1,curveSegments:16}),[ee,ve]=oe(v,Z,$.hw);Xe.applyMatrix4(new B0().makeBasis(new V(v.ax,0,v.az),new V(0,1,0),new V(v.cx,0,v.cz)).setPosition(ee,0,ve)),P.push(Xe);for(let we=0;we<8;we++){const Re=1.38+.084*we;se(t.ceramic,Z-.04,Z+.04,-Y,-Y+.012,Re,Re+.081)}j=xe}se(t.painted,11.4,12.16,0,.07,2.52,2.63),se(t.painted,11.36,12.17,0,.1,2.63,2.68),se(t.stucco,j,12.33,-Y,0,0,3.4),se(t.stucco,12.71,$.a1+.3,-Y,0,0,3.4),se(t.stucco,12.33,12.71,-Y,0,0,.82),se(t.stucco,12.33,12.71,-Y,0,2.46,3.4),se(t.timberDark,12.33,12.71,-Y,-.12,.82,2.46),Ia(t,se,12.52,.38,.85,2.43,.095,!0);const ne=qn.opening/2+qn.pierWidth/2,fe=.075,ie=ne-qn.pierWidth/2,C=(ie+fe)/2,le=Ke+2,me=le-Ke-.06,Pe=me/2,Ce=$.a1;for(const Z of[-ne,0,ne]){const de=Z===0?fe:qn.pierWidth/2;Vt(t.painted,v,Ce-.13,Ce+.13,Z-de,Z+de,Ke,le),Vt(t.painted,v,Ce-.17,Ce+.17,Z-de-.04,Z+de+.04,le-.055,le)}const ht=(Z,de,ge,ye,je,xe)=>{const Ee=Xe=>{const ee=Math.abs(Xe),ve=ee<ye?ee/ye:1+(ee-ye)/(ge-ye);return je+xe*(.74-.26*Math.cos(ve*Math.PI))};for(const Xe of[!1,!0]){const ee=new ns,ve=Xe?.36:.28;ee.moveTo(-ge,Xe?Ee(-ge)-.044:je);for(let Fe=1;Fe<=24;Fe++){const Be=ge*(Fe/12-1);ee.lineTo(Be,Xe?Ee(Be)-.044:je)}for(let Fe=24;Fe>=0;Fe--){const Be=ge*(Fe/12-1);ee.lineTo(Be,Ee(Be)-(Xe?0:.044))}ee.closePath();const we=new ms(ee,{depth:ve,bevelEnabled:!1}),[Re,at]=oe(v,Z-ve/2,de);we.applyMatrix4(new B0().makeBasis(new V(-v.cx,0,-v.cz),new V(0,1,0),new V(v.ax,0,v.az)).setPosition(Re,0,at)),P.push(we)}};ht(Ce,0,$.hw,C,le,.16);for(const Z of[-1,1]){const de=Z*C,ge=(ie-fe)/2,ye=de-.0425,je=de+.0425,xe=le+.014;Vt(t.ironB,v,Ce-.151,Ce-.138,ye,je,xe,xe+.08),t.ironB.horizontal(d0(v,Ce-.151,Ce-.138,ye,je),xe,!1);const Ee=(ve,we,Re,at)=>Vt(t.ironB,v,Ce-we,Ce+we,de+ve-we,de+ve+we,Ke+Re,Ke+at);for(const ve of[-1,1]){Ee(ve*(ge-.02),.019,.05,me);const we=ve*(ge-.02)*.63;Ee(we,.011,.05,Pe-.042),Ee(we,.011,Pe+.042,me);const[Re,at]=oe(v,Ce,de+we),Fe=new qs(.045,.01,6,16);Fe.rotateY(Math.atan2(-v.cz,v.cx)).translate(Re,Ke+Pe,at),V0.push(Fe),Ee(ve*(ge-.02)*.31,.009,.05,me);for(const Be of[-1,1]){const Ae=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([We,Ze])=>{const[mt,jt]=oe(v,Ce,de+ve*We);return new V(mt,Ke+Pe+Be*Ze,jt)});V0.push(new Mn(new Cs(Ae),14,.007,5,!1))}}Ee(0,.01,.05,me);const Xe=de+Z*(ge-.02),ee=de-Z*(ge-.055);Vt(t.ironB,v,Ce-.041,Ce+.029,ee-.05,ee+.05,Ke+Pe-.15,Ke+Pe+.025);for(const ve of[.17,me-.405]){Vt(t.ironB,v,Ce-.031,Ce+.031,Xe-.049,Xe+.049,Ke+ve,Ke+ve+.045);const[we,Re]=oe(v,Ce-.028,Xe);V0.push($o([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],we,Ke+ve-.02,Re,10))}for(const ve of[.05,me-.045])Vt(t.ironB,v,Ce-.034,Ce+.034,de-ge,de+ge,Ke+ve,Ke+ve+.045)}const He=so,Ct=Ke+2.25;for(const Z of[-1,1]){const de=(je,xe,Ee,Xe,ee,ve,we)=>Vt(je,v,xe,Ee,Z>0?Xe:-ee,Z>0?ee:-Xe,ve,we);de(t.stucco,He.a0,He.a1+.3,He.hw,He.hw+.3,0,Ct),de(t.painted,He.a0,He.a1+.3,He.hw-.04,He.hw+.34,Ct,Ct+.07),de(t.painted,He.a0+.3,He.a1-.3,He.path,He.path+.1,Ke,Ke+.16);const ge=oe(v,Z>0?He.a0+.4:He.a1-.4,Z*He.hw),ye=oe(v,Z>0?He.a1-.4:He.a0+.4,Z*He.hw);c.push({p:ge,q:ye,n:[-v.cx*Z,-v.cz*Z],top:Ct+.05});for(let je=He.a0+.6;je<He.a1-.4;je+=.6){const[xe,Ee]=oe(v,je,Z*(He.path+He.hw)/2+Z*.05);d.push({x:xe,z:Ee,nx:v.cx*Z,nz:v.cz*Z,width:He.hw-He.path-.12,lane:"garden",s:je})}}for(const Z of[-1,1]){const de=(je,xe,Ee,Xe,ee,ve,we)=>Vt(je,v,xe,Ee,Z>0?Xe:-ee,Z>0?ee:-Xe,ve,we);de(t.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,3.4,6.14),de(t.painted,$.a0,$.a1+.32,$.hw-.025,$.hw+.32,6.14,6.22),de(t.stucco,$.a1+.1,$.a1+.3,$.hw+.3,He.hw,0,6.14),de(t.painted,$.a1+.08,$.a1+.32,$.hw+.32,He.hw,6.14,6.22),de(t.stucco,He.a0,He.a1+.3,He.hw,He.hw+.3,Ct+.07,6.14),de(t.painted,He.a0,He.a1+.3,He.hw-.025,He.hw+.32,6.14,6.22);const ge=$.a1-(Z>0?.98:1.38),ye=Z>0?3.63:3.82;de(t.timberDark,ge-.44,ge+.44,$.hw-.055,$.hw,ye,5.25);for(let je=0;je<2;je++){const xe=ge-.395+.405*je;de(t.shutterG,xe,xe+.385,$.hw-.071,$.hw-.055,ye+.04,5.21)}de(t.terra,ge-.5,ge+.5,$.hw-.2,$.hw,ye-.065,ye),t.painted.horizontal(d0(v,ge-.5,ge+.5,Z*$.hw,Z*($.hw-.2)),ye-.065,!1);for(let je=-4;je<=4;je++)de(t.ironB,ge+je*.11-.009,ge+je*.11+.009,$.hw-.168,$.hw-.15,ye,ye+.88);de(t.ironB,ge-.46,ge+.46,$.hw-.18,$.hw-.14,ye+.88,ye+.915);for(const je of[ge-.46,ge+.44])de(t.ironB,je,je+.02,$.hw-.14,$.hw,ye+.88,ye+.915)}{const ge=(ye,je,xe,Ee,Xe,ee)=>Vt(ye,v,27.85-Ee,27.85+Ee,-.52+je,-.52+xe,Xe,ee);for(const ye of[-1,1]){const je=ye*.575;ge(t.painted,Math.min(.99*ye,1.54*ye),Math.max(.99*ye,1.54*ye),.14,0,2.56);for(let xe=-3;xe<=3;xe++){const Ee=je+xe*.135;ge(t.ironB,Ee-.013,Ee+.013,.017,.04,2.3)}for(const xe of[.04,2.26])ge(t.ironB,je-.415,je+.415,.021,xe,xe+.04);if(ye<0)for(let xe=0;xe<6;xe++){const Ee=je-.405+xe*.135;Vt(t.timber,v,27.85+.028,27.85+.075,-.52+Ee,-.52+Ee+.133,0,2.3)}}ge(t.painted,-.16,.16,.14,0,2.3),ge(t.painted,-.99,.99,.14,2.3,2.56),ht(27.85,-.52,1.27,.575,2.56,.16),Vt(t.painted,v,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Vt(t.stucco,v,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const l0=Fn.find(Z=>Z.id==="6265201UF1366N_part2");if(l0){const[Z,de]=[...l0.ring].sort((Be,Ae)=>yt(v,...Be)[0]-yt(v,...Ae)[0]).slice(0,2).sort((Be,Ae)=>yt(v,...Be)[1]-yt(v,...Ae)[1]),ge=de[0]-Z[0],ye=de[1]-Z[1],je=Math.hypot(ge,ye),xe=je/2,Ee=M0([(Z[0]+de[0])/2,(Z[1]+de[1])/2],[ye,-ge]),Xe=(Be,Ae,We,Ze,mt,jt,he)=>Vt(Be,Ee,Ae,We,Ze,mt,jt,he),ee=2.17,ve=1.08,we=4.22,Re=5.7,at=6.06,Fe=2.2;P.push(Rs(Ee,0,xe,0,we,ve,ee,.32)),Xe(t.stucco,.32,Fe,-xe,xe,ee+ve,at),t.soffit.horizontal(d0(Ee,.32,Fe,-ve,ve),ee+ve,!1),Xe(t.painted,0,.32,-xe,xe,Re,at),Xe(t.painted,-.035,.32,-.083,.083,we,Re),Xe(t.painted,-.055,0,-xe,xe,Re,Re+.07),Xe(t.painted,-.052,0,-xe,xe,we-.1,we),Xe(t.ironB,-.065,0,-.054,.054,3.55,3.92),Xe(t.ironB,-.265,-.065,-.02,.02,3.83,3.87),Xe(t.pane,-.342,-.158,-.092,.092,3.51,3.83),Xe(t.ironB,-.38,-.12,-.13,.13,3.83,3.89),Xe(t.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Be of[-.092,.092])Xe(t.ironB,-.353,-.329,Be-.012,Be+.012,3.51,3.83);for(const Be of[-1,1]){const Ae=(We,Ze,mt,jt,he,De,qe)=>Xe(We,Ze,mt,Be>0?jt:-he,Be>0?he:-jt,De,qe);Ae(t.stucco,.32,Fe,ve,xe,0,ee+ve),Ae(t.painted,0,.32,xe-.16,xe,we,Re),Ae(t.timberDark,.12,.32,.083,xe-.16,we,Re);for(let We=0;We<3;We++){const Ze=(xe-.3)/3,mt=.12+We*Ze;if(We===2){Ae(t.timberDark,.065,.12,mt,mt+Ze-.035,we+.06,Re-.065);for(let jt=0;jt<18;jt++){const he=we+.092+.074*jt;Ae(t.timber,.043,.065,mt+.023,mt+Ze-.058,he,he+.042)}}else Ae(t.glass,.1,.12,mt,mt+Ze-.035,we+.06,Re-.065);We<2&&Ae(t.timberDark,.085,.1,mt,mt+Ze-.035,we+.67,we+.703)}}for(const Be of[-1,1]){const Ae=Be<0?-xe+.16:.083,We=Be<0?-.083:xe-.16;Xe(t.painted,-.075,.12,Ae,We,we,we+.045),t.painted.horizontal(d0(Ee,-.075,0,Ae,We),we,!1)}for(let Be=0;Be<16;Be++){const[Ae,We]=oe(Ee,-.589,(Be-7.5)*je/16),Ze=new qs(.074,.012,5,9,Math.PI);Ze.rotateY(Math.atan2(-Ee.cz,Ee.cx)).translate(Ae,at-.081,We),hn.push(Ze)}En(t,{p:de,d:[-Ee.cx,-Ee.cz],n:[-Ee.ax,-Ee.az],len:je,H:at},1.7)}Vt(t.painted,v,He.a1-.032,He.a1+.232,-1.7,He.hw,Ct,Ct+.055),k(He.a0,He.a1+.3,-1.7,He.hw),Vt(t.painted,v,He.a1,He.a1+.2,-1.7,He.hw,Ke,Ct),c.push({p:oe(v,$.a0+.2,$.hw),q:oe(v,$.a1-.2,$.hw),n:[-v.cx,-v.cz],top:3.4}),c.push({p:oe(v,$.a1-.2,-$.hw),q:oe(v,$.a0+.2,-$.hw),n:[v.cx,v.cz],top:3.4});const u0=[],w0=[],A0=new $t,E0=new $t,W0=(Z,de,ge,ye)=>{const[je,xe]=oe(v,Z,de),Ee=new V(-Math.sign(de)*v.cx,0,-Math.sign(de)*v.cz),Xe=new ws().setFromUnitVectors(new V(0,1,0),Ee),ee=$o([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);u0.push(ee.applyQuaternion(Xe).translate(je,Ke+ge,xe)),u0.push(new wa(ye,14,10).translate(je+.045*Ee.x,Ke+ge,xe+.045*Ee.z))};for(const{side:Z,along:de,width:ge,height:ye,bays:je}of kn){const xe=(Fe,Be,Ae,We,Ze,mt,jt)=>Vt(Fe,v,Be,Ae,Z*it-Math.max(Z*We,Z*Ze),Z*it-Math.min(Z*We,Z*Ze),Ke+mt,Ke+jt),Ee=de-ge/2,Xe=de+ge/2,ee=6.55,ve=Qs/2,we=je[0]-ve,Re=je[1]+ve;for(const[Fe,Be]of[[0,we],[je[0]+ve,Ee-.1],[Xe+.1,je[1]-ve],[Re,ee-.44],[ee+.44,b]])if(Z<0&&Fe===0){const Ae=x[1],We=Be-.16,Ze=-bn-.06;xe(t.painted,Fe,Ae,Ze,0,-Ke,2.65),xe(t.painted,Ae,We,Ze,-.18,-Ke,2.65),xe(t.painted,We,Be,Ze,0,-Ke,2.65),xe(t.painted,Ae,We,-.18,0,-Ke,-.008),xe(t.terra,Ae,We,-.18,0,-.008,0)}else xe(t.painted,Fe,Be,-bn-.06,0,-Ke,2.65);xe(A0,we,Re,-.025,.016,-.04,Vo),xe(t.painted,Ee-.1,Xe+.1,-.3,0,ye+.08,2.65),t.painted.horizontal(d0(v,Ee-.1,Xe+.1,Z*it,Z*(it+.27)),Ke+ye+.08,!1),xe(t.terra,Ee-.1,Xe+.1,-.26,-.025,0,Vo);for(const Fe of je){const Be=Fe-ve,Ae=Fe+ve,We=bn,Ze=Vo;xe(t.terra,Be,Ae,-We-.04,-.025,0,Ze);const mt=new ns;mt.moveTo(-ve,2.1),mt.quadraticCurveTo(0,2.32,ve,2.1),mt.lineTo(ve,2.65),mt.lineTo(-ve,2.65),mt.closePath();const jt=new ms(mt,{depth:We+.05,bevelEnabled:!1,curveSegments:18}),[he,De]=oe(v,Fe,Z*it+Math.min(Z,0)*(We+.05));jt.applyMatrix4(new B0().makeBasis(new V(v.ax,0,v.az),new V(0,1,0),new V(v.cx,0,v.cz)).setPosition(he,Ke,De));const qe=new Qt(jt,e.painted);qe.castShadow=qe.receiveShadow=!0,s.add(qe);const ze=Z>0&&Fe===je[1],Te=ze?t.timberDark:t.timber,Le=(be,_e,Ye,wt,ut,xt,lt)=>xe(be,Fe+_e,Fe+Ye,wt-We,ut-We,Ze+xt,Ze+lt);Le(t.timberDark,-ve,ve,-.07,-.015,0,2.14),Le(t.timberDark,-.415,.415,-.016,.008,.015,1.99);const $e=Te.seed;for(const be of[-1,1])Le(t.timberDark,be*.438-.023,be*.438+.023,-.016,.036,0,2.045),Te.seed=2,Le(Te,be*.373-.036,be*.373+.036,.007,.026,.02,1.98),Te.seed=$e;const Ve=.337;Te.seed=3;for(const be of[.02,.82,1.9])Le(Te,-Ve,Ve,.007,.026,be,be+.08);for(let be=0;be<6;be++){const _e=-.33+be*.11;Te.seed=(ze?-1:1)*(4+be);for(const[Ye,wt]of[[.1,.82],[.9,1.9]])Le(Te,_e,_e+.106,.008,.017,Ye,wt)}Te.seed=$e;const Je=Z<0&&Fe===je[1],Ge=ze?1.52:1.36,pt=ze?V0:w0,st=(be,_e,Ye,wt,ut,xt)=>{const lt=Z*(it+We-ut),Ut=Z*(it+We-wt);be.horizontal(d0(v,Fe+_e,Fe+Ye,Math.min(lt,Ut),Math.max(lt,Ut)),Ke+Ze+xt,!1)};st(t.timberDark,-.415,.415,-.015,.008,.015),Te.seed=3,st(Te,-.409,.409,.008,.026,.02);for(const be of[.82,1.9]){st(Te,-Ve,Ve,.017,.026,be),st(Te,-Ve,-.33,.008,.017,be),st(Te,.326,Ve,.008,.017,be);for(let _e=1;_e<6;_e++){const Ye=-.33+_e*.11;st(Te,Ye-.004,Ye,.008,.017,be)}}if(Te.seed=$e,ze)Le(t.ironB,-.096,.096,.016,.019,Ge-.1,Ge+.1),Le(t.glass,-.089,.089,.019,.021,Ge-.093,Ge+.093),st(t.glass,-.089,.089,.019,.021,Ge-.093),st(t.ironB,-.096,.096,.017,.019,Ge-.1),st(t.ironB,-.004,0,.016,.017,Ge-.1);else if(Je){const be=(Ye,wt)=>[[-Ye,-Ye],[Ye,-Ye],[Ye,Ye],[-Ye,Ye]].map(([ut,xt])=>{const[lt,Ut]=oe(v,Fe+ut,-it-We+wt);return[lt,Ke+Ze+Ge+xt,Ut]});let _e=be(.095,.008);for(const[Ye,wt]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const ut=be(Ye,wt);for(let xt=0;xt<4;xt++){const lt=(xt+1)%4;Te.quad(_e[xt],_e[lt],ut[lt],ut[xt])}_e=ut}Le(t.glass,-.057,.057,.008,.02,Ge-.057,Ge+.057),st(t.glass,-.057,.057,.017,.02,Ge-.057)}else Le(t.glass,-.117,.117,.017,.02,1.23,1.49),st(t.glass,-.117,.117,.017,.02,1.23);const gt=ze?.008:.011,tt=ze?.276:.36,Qe=be=>{const _e=be.getAttribute("uv");for(let Ye=0;Ye<_e.count;Ye++)_e.setX(Ye,-512);pt.push(be)};if(Je){const[be,_e]=oe(v,Fe,-it-We),Ye=new B0().makeBasis(new V(v.ax,0,v.az),new V(0,1,0),new V(v.cx,0,v.cz)).setPosition(be,Ke+Ze+Ge,_e),wt=.045,ut=wt-.0068,xt=wt+.0068,lt=[];for(let Ot=0;Ot<4;Ot++)for(const[Dt,bt]of[[-xt,-xt],[-xt,-.1343],[-ut,-.1343],[-ut,-xt],[ut,-xt],[ut,-.1343],[xt,-.1343]])lt.push(new O0(Dt,bt).rotateAround(new O0,Ot*Math.PI/2));const Ut=new ns(lt);Ut.holes.push(new Ar().moveTo(-ut,-ut).lineTo(-ut,ut).lineTo(ut,ut).lineTo(ut,-ut).closePath()),Qe(new ms(Ut,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(Ye));for(const Ot of[-wt,wt])for(const Dt of[-.127,.127])for(const[bt,m0]of[[Ot,Dt],[Dt,Ot]])Qe(new vo(.012,.012,.02).translate(bt,m0,.026).applyMatrix4(Ye))}else for(const be of ze?[-.044,.044]:[-.11,0,.11]){const[_e,Ye]=oe(v,Fe+be,Z*(it+We-(ze?.03:.034)));Qe(new Ao(gt,gt,tt,10).translate(_e,Ke+Ze+Ge,Ye));for(const Ut of ze?[Ge-.126,Ge+.126]:[1.19,1.53]){const[Ot,Dt]=oe(v,Fe+be,Z*(it+We-.023));V0.push(new wa(.017,10,6).translate(Ot,Ke+Ze+Ut,Dt))}const[wt,ut]=oe(v,Fe,Z*(it+We-(ze?.044:.051))),xt=new ws().setFromUnitVectors(new V(0,1,0),new V(v.ax,0,v.az)),lt=ze?.008:.01;Qe(new Ao(lt,lt,tt,10).applyQuaternion(xt).translate(wt,Ke+Ze+Ge+be,ut))}if(ze){const be=new ns;be.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const _e=new Qt(new ms(be,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),Yn(null,new ct(.012,.019,.038),"elenaBlankTile")),[Ye,wt]=oe(v,Fe,it-.009);_e.name="elena-blank-tile",_e.position.set(Ye,Ke+2.325,wt),_e.rotation.y=Math.atan2(-v.az,v.ax),_e.receiveShadow=!0,s.add(_e);const ut=(bt,m0)=>{const y0=(v0,qt)=>{const[Lt,z0]=oe(v,Fe+v0,it+We-m0);return[Lt,Ke+Ze+qt,z0]},_0=1.976+(bt-.406);return[y0(-bt,0),y0(-bt,_0),y0(bt,_0),y0(bt,0)]};let xt=ut(.406,.007);for(const[bt,m0]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const y0=ut(bt,m0);for(let _0=0;_0<3;_0++)Te.quad(xt[_0],y0[_0],y0[_0+1],xt[_0+1],bt,0);xt=y0}Le(t.ironB,-ve,-.431,.034,.078,1.49,1.61),t.ironB.horizontal(d0(v,Be,Fe-.431,it+We-.078,it+We-.034),Ke+Ze+1.49,!1);const[lt,Ut]=oe(v,Fe-.32,it+We-.024),Ot=new ws().setFromUnitVectors(new V(0,1,0),new V(-v.cx,0,-v.cz)),Dt=bt=>$o(bt,0,0,0,14).applyQuaternion(Ot).translate(lt,Ke+Ze+.86,Ut);V0.push(Dt([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),u0.push(Dt([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else W0(Fe-.32,Z*(it+We-.025),Ze+.86,.03);const rt=(be,_e,Ye)=>{const wt=Z*(it+_e),ut=Ye/2,xt=d0(v,be-ut,be+ut,wt-ut,wt+ut);if(ze)for(let lt=0;lt<4;lt++){const[Ut,Ot]=xt[lt],[Dt,bt]=xt[(lt+1)%4],m0=Ke+Ze+.004,y0=m0+.002;t.terra.quad([Ut,m0,Ot],[Ut,y0,Ot],[Dt,y0,bt],[Dt,m0,bt])}E0.horizontal(xt,Ke+Ze+.006,!0,(lt,Ut)=>{const[Ot,Dt]=yt(v,lt,Ut);return[.5-Z*(Ot-be)/Ye,.5+Z*(Dt-wt)/Ye]})};if(ze){xe(t.terra,Fe-.36,Fe+.36,-.76,-.16,Ze,Ze+.004);for(let be=0;be<12;be++)rt(Fe+(be-5.5)*.06,.19,.057);for(const be of[-1,1])for(let _e=1;_e<=9;_e++)rt(Fe+be*.33,.19+_e*.06,.057);xe(t.coir,Fe-.3,Fe+.3,-.76,-.22,Ze+.004,Ze+.019)}else{xe(t.painted,Fe-.37,Fe+.37,-.82,-.14,Ze,Ze+.004);for(let be=0;be<10;be++)rt(Fe+(be-4.5)*.073,.18,.07);for(const be of[-1,1])for(let _e=1;_e<=8;_e++)rt(Fe+be*.3285,.18+_e*.073,.07);xe(t.coir,Fe-.29,Fe+.29,-.81,-.22,Ze+.004,Ze+.019)}xe(t.painted,Be,Be+.022,-.46,-.38,1.16,1.25)}xe(t.timberDark,Ee-.1,Xe+.1,-.25,-.19,Vo,ye+.08);for(const Fe of[Ee-.1,Xe])xe(t.timberDark,Fe,Fe+.1,-.19,-.135,Vo,ye),xe(t.timber,Fe+.016,Fe+.084,-.135,-.128,Vo,ye);xe(t.timberDark,Ee-.1,Xe+.1,-.19,-.135,ye,ye+.08),xe(t.timber,Ee-.084,Xe+.084,-.135,-.128,ye,ye+.064);for(const Fe of[Ee,de]){const Be=Fe+ge/2;xe(t.timberDark,Fe+.004,Be-.004,-.19,-.16,Vo+.004,ye);for(const[Ae,We]of[[.12,.79],[.9,ye-.1]]){const Ze=(jt,he)=>{const De=Fe+.06+jt,qe=Be-.06-jt,ze=Ae+jt,Te=We-jt,Le=(Ve,Je)=>{const[Ge,pt]=oe(v,Ve,Z*(it+he));return[Ge,Ke+Je,pt]},$e=[Le(De,ze),Le(qe,ze),Le(qe,Te),Le(De,Te)];return Z===1?$e.reverse():$e};let mt=Ze(0,.16);for(const[jt,he]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const De=Ze(jt,he);for(let qe=0;qe<4;++qe){const ze=(qe+1)%4;(jt===.028||jt===.037?t.timber:t.timberDark).quad(mt[qe],mt[ze],De[ze],De[qe])}mt=De}t.timber.quad(mt[0],mt[1],mt[2],mt[3],Fe,Ae)}}for(const Fe of[-.042,.042])for(const Be of[.24,.85,1.81]){const[Ae,We]=oe(v,de+Fe,Z*(it+.154));u0.push($o([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Ae,Ke+Be-.03,We,10))}W0(de+Z*(ge/2-.042),Z*(it+.16),.85,.021),xe(t.painted,ee-.44,ee+.44,-.3,0,0,.97),xe(t.painted,ee-.44,ee+.44,-.3,0,2.08,2.65),t.painted.horizontal(d0(v,ee-.44,ee+.44,Z*it,Z*(it+.17)),Ke+2.08,!1);const at=Z>0?.019:.065;if(xe(t.terra,ee-.46,ee+.46,-.25,at,.96,1),t.terra.horizontal(d0(v,ee-.46,ee+.46,Z*it,Z*(it-at)),Ke+.96,!1),xe(t.timberDark,ee-.44,ee+.44,-.25,-.17,1,2.08),Z>0){const Fe=(We,Ze,mt,jt,he,De,qe)=>{xe(We,Ze,mt,jt,he,De,qe),We.horizontal(d0(v,Ze,mt,it-he,it-jt),Ke+De,!1)};for(const We of[ee-.438,ee+.002]){const Ze=We+.068,mt=We+.368;for(const he of[We,mt])Fe(t.timberDark,he,he+.068,-.17,-.11,1,2.08);for(const[he,De]of[[1,1.095],[1.51,1.58],[1.995,2.08]])Fe(t.timberDark,Ze,mt,-.17,-.11,he,De);const jt=(he,De,qe)=>{const[ze,Te]=oe(v,he,it+qe);return[ze,Ke+De,Te]};for(const he of[1.095,1.58])for(let De=0;De<12;De++){const qe=he+.006+De*.034,ze=[[qe,.118],[qe+.01,.118],[qe+.029,.154],[qe+.019,.154]];for(let Te=0;Te<4;Te++){const[Le,$e]=ze[Te],[Ve,Je]=ze[(Te+1)%4];t.timberDark.quad(jt(Ze,Le,$e),jt(Ze,Ve,Je),jt(mt,Ve,Je),jt(mt,Le,$e),qe,Ze)}}}const Be=6.17,Ae=(We,Ze,mt,jt,he,De,qe)=>Fe(We,Be+Ze,Be+mt,jt,he,De,qe);Ae(t.ironB,-.178,.178,0,.003,.13,.39);for(const We of[-.178,.166])Ae(t.painted,We,We+.012,.003,.015,.13,.39);for(const We of[.13,.378])Ae(t.painted,-.166,.166,.003,.015,We,We+.012);Ae(t.painted,-.162,.162,.003,.009,.146,.374),Ae(t.painted,-.111,.111,.009,.016,.151,.369);for(const We of[.166,.326])Ae(t.painted,.153,.174,.009,.019,We,We+.032);Ae(t.ironB,-.147,-.132,.009,.014,.253,.267);continue}no(t,xe,ee-.44,ee,1,2.08,-.16,t.timberDark),no(t,xe,ee,ee+.44,1,2.08,-.16,t.timberDark),xe(t.ironB,5.6,5.88,.001,.004,.196,.426);for(const Fe of[5.575,5.876])xe(t.painted,Fe,Fe+.029,0,.019,.17,.45);for(const Fe of[.17,.422])xe(t.painted,5.604,5.876,0,.019,Fe,Fe+.028);for(let Fe=0;Fe<10;Fe++){const Be=.198+.0224*Fe;xe(t.painted,5.604,5.876,.004,.014,Be,Be+.019)}}const x0=new Qt(Is(w0),e.ironGreen);x0.name="elena-door-grilles",x0.castShadow=x0.receiveShadow=!0,s.add(x0);const po=new Qt(Is(u0),e.brass);po.name="elena-brass-knobs",s.add(po);const C0=U0.signs[0],[ro,Do]=oe(v,Math.min(C0.along,M-C0.width/2-.05),it);f.push({x:ro,z:Do,y:Ke+C0.up,nx:-v.cx,nz:-v.cz,text:C0.text.join(" "),w:C0.width});const H0=U0.hatch;Vt(t.painted,v,H0.along-H0.width/2,H0.along+H0.width/2,it-.025,it,H0.up-H0.height/2,H0.up+H0.height/2);const St=new $t;r1(t,v,U0.lantern.along,cs,St);const[r0,b0]=oe(v,U0.lantern.along,0),Z0=new Qt($o([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],r0,cs-.386,b0,16),e.ceramicWhite);Z0.name="elena-unlit-globe",s.add(Z0);{const Z=oe(v,-.3,it+.3),de=oe(v,-.3,-it-.3),ge=de[0]-Z[0],ye=de[1]-Z[1],je=Math.hypot(ge,ye),xe=[ge/je,ye/je];En(t,{p:Z,d:xe,n:[xe[1],-xe[0]],len:je,H:g})}{const Z=ao.gateway,de=Z.opening[1],ge=Z.thickness/2,ye=new ns;ye.moveTo(-de-.16,0),ye.lineTo(-de,0);const je=Z.archCrown+.033;ye.lineTo(-de,je),ye.lineTo(de,je),ye.lineTo(de,0),ye.lineTo(de+.16,0),ye.lineTo(de+.16,Z.top-.13),ye.quadraticCurveTo(0,Z.top+.13,-de-.16,Z.top-.13);const xe=new ms(ye,{depth:Z.thickness,bevelEnabled:!1,curveSegments:24});xe.rotateY(Math.atan2(Kt.ax,Kt.az));const[Ee,Xe]=oe(Kt,-ge,0);xe.translate(Ee,0,Xe),D.add(xe),P.push(xe);const ee=(he,De,qe,ze)=>{const Te=new ns,Le=.145*(he/.98)**2,$e=Z.top-.005-Le-qe;Te.moveTo(-he,$e),Te.quadraticCurveTo(0,$e+2*Le,he,$e),Te.lineTo(he,$e+ze),Te.quadraticCurveTo(0,$e+ze+2*Le,-he,$e+ze);const Ve=new ms(Te,{depth:2*De,bevelEnabled:!1,curveSegments:24}),[Je,Ge]=oe(Kt,-De,0);return Ve.rotateY(Math.atan2(Kt.ax,Kt.az)).translate(Je,0,Ge)},ve=Is([ee(.98,.21,0,.085),ee(.94,.178,.059,.063)]);D.add(ve),P.push(ve),Vt(t.ironB,Kt,-.141,.01,-de,de,Z.archCrown,je+.002),t.ironB.horizontal(d0(Kt,-.141,.01,-de,de),Z.archCrown,!1);const we=t.ironB.seed;for(const[he,De,qe,ze]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Te=ze/2,Le=Te-qe;Vt(t.ironB,Kt,he-Te,he+Te,De-Te,De+Te,-.004,.002),t.ironB.seed=-3170,Vt(t.ironB,Kt,he-Le,he+Le,De-Le,De+Le,.002,.004),t.ironB.seed=we;for(const $e of[-1,1]){const Ve=he+$e*(Le-.045);Vt(t.ironB,Kt,Ve-.018,Ve+.018,De-.006,De+.006,.004,.005)}}Vt(t.ironB,Kt,-3.45,-3.19,-.39,-.15,-.004,.002),t.ironB.seed=-3171;for(const he of[-.39,-.164])Vt(t.ironB,Kt,-3.45,-3.19,he,he+.014,.002,.005);for(let he=0;he<9;he++){const De=-3.45+.03*he;Vt(t.ironB,Kt,De,De+.02,-.376,-.164,.002,.005)}t.ironB.seed=we;for(const he of Z.points){const De=yt(Kt,he[0],he[1])[1],qe=Math.sign(De),ze=(Qe,rt,be,_e,Ye,wt,ut)=>Vt(Qe,Kt,rt,be,Math.min(_e*qe,Ye*qe),Math.max(_e*qe,Ye*qe),wt,ut);ze(t.painted,-ge,ge,de+.16,Math.abs(De),0,Z.height),ze(t.painted,-ge-.025,ge+.025,de+.14,Math.abs(De),1.99,2.06);for(const Qe of[-ge-.025,ge])t.painted.horizontal(d0(Kt,Qe,Qe+.025,qe*(de+.14),De),1.99,!1);const Te=oe(Kt,-.915,qe*(de-.022)),Le=M0(Te,[Kt.ax+qe*.039*Kt.cx,Kt.az+qe*.039*Kt.cz]),$e=(Qe,rt,be,_e,Ye)=>{Vt(t.ironB,Le,Qe,rt,-be,be,_e,Ye),t.ironB.horizontal(d0(Le,Qe,rt,-be,be),_e,!1)},Ve=.72/6,Je=1.085;$e(0,.75,.014,.045,.076),$e(0,.75,.014,2.094,2.125);for(const Qe of[.015,.735])$e(Qe-.014,Qe+.014,.015,.073,2.097);for(const Qe of[Je-.335,Je+.335])$e(.026,.724,.009,Qe-.006,Qe+.006);for(let Qe=1;Qe<=5;Qe++){const rt=.015+Ve*Qe;if(Qe===1||Qe===5){$e(rt-.007,rt+.007,.0055,.074,Je-.041),$e(rt-.007,rt+.007,.0055,Je+.041,2.096);const[be,_e]=oe(Le,rt,0);V0.push(new qs(.041,.007,6,16).rotateY(-Math.atan2(Le.az,Le.ax)).translate(be,Je,_e))}else $e(rt-.006,rt+.006,.005,.074,2.096)}for(const Qe of[-1,1])for(const rt of[-1,1]){const[be,_e]=oe(Le,.375+Qe*Ve/2,0);V0.push(new vo(.009,Math.hypot(Ve,.21),.009).rotateZ(Math.atan2(-Qe*Ve,rt*.21)).rotateY(-Math.atan2(Le.az,Le.ax)).translate(be,Je+rt*.105,_e))}ze(t.ironB,-.14,-.101,de-.026,de+.002,0,Z.archCrown+.003);for(const Qe of[.23,1.54])ze(t.ironB,-.22,-.112,de-.037,de+.04,Qe,Qe+.07),t.ironB.horizontal(d0(Kt,-.22,-.112,qe*(de-.037),qe*(de+.04)),Qe,!1);const Ge=qe>0?1.36:1.15;ze(t.painted,.13,8.75,Ge,Ge+.18,0,qe>0?2.78:1.88),ze(t.painted,.13,8.75,Ge-.025,Ge+.205,1.87,1.94);for(const Qe of[Ge-.025,Ge+.18])t.painted.horizontal(d0(Kt,.13,8.75,qe*Qe,qe*(Qe+.025)),1.87,!1);if(qe>0){const Qe=(rt,be,_e)=>{const wt=rt+1.62,ut=(qt,Lt,z0,F0,co,I0)=>qt.horizontal(d0(Kt,Lt,z0,F0,co),I0,!1);ze(t.timberDark,rt,wt,Ge-.03,Ge,.62,be);const xt=Math.round((be-.65)/.049),lt=(be-.65)/xt;for(let qt=0;qt<xt;qt++){const Lt=.635+qt*lt;ze(t.timber,rt,wt,Ge-.045,Ge-.03,Lt,Lt+lt-.009),ut(t.timber,rt,wt,Ge-.045,Ge-.03,Lt)}if(_e)for(const qt of[rt+.027,rt+.81,wt-.027])ze(t.timberDark,qt-.026,qt+.026,Ge-.052,Ge-.045,.635,be);const Ut=rt-.065,Ot=wt+.065;ze(t.painted,Ut,Ot,Ge-.22,Ge,.51,.6),ze(t.terra,rt-.08,wt+.08,Ge-.24,Ge,.6,.635),ut(t.painted,Ut,Ot,Ge-.22,Ge,.51),ut(t.terra,Ut,Ot,Ge-.24,Ge-.22,.6);for(const[qt,Lt]of[[rt-.08,Ut],[Ot,wt+.08]])ut(t.terra,qt,Lt,Ge-.24,Ge,.6);const Dt=_e?16:12,bt=_e?.008:.011,m0=_e?t.ironB:t.ironG,y0=be+.05;for(let qt=0;qt<=Dt;qt++){const Lt=rt+1.62*qt/Dt;ze(m0,Lt-bt,Lt+bt,Ge-.212,Ge-.19,.63,y0)}const _0=_e?[.68,1.22,1.295,1.96,2.035,y0-.035]:[.7,1.46,2.04],v0=_e?.014:.028;for(const qt of _0){ze(m0,rt,wt,Ge-.22,Ge-.185,qt,qt+v0),ut(m0,rt,wt,Ge-.22,Ge-.185,qt);for(const Lt of[rt,wt])ze(m0,Lt-.01,Lt+.01,Ge-.185,Ge,qt,qt+v0),ut(m0,Lt-.01,Lt+.01,Ge-.185,Ge,qt)}};Qe(2.55,2.02,!1),Qe(6.4,2.61,!0);for(const rt of Ea)ze(t.painted,rt-.4,rt+.4,.79,Ge,0,.31),ze(t.coir,rt-.36,rt+.36,.84,Ge-.05,.31,.32)}const[pt,st]=oe(Kt,.16,qe*1.01),[gt,tt]=oe(Kt,.16,qe*2.38);c.push({p:[pt,st],q:[gt,tt],n:[-Kt.ax,-Kt.az],top:2.42,base:1.65})}{let he=function(gt,tt,Qe,rt,be,_e,Ye,wt=0,ut=0,xt=0){const lt=(Dt,bt)=>[Je(tt+bt,rt===0?rt:rt+bt,Dt),Je(Qe-bt,rt===0?rt:rt+bt,Dt),Je(Qe-bt,be===1.87?be:be+xt-bt,Dt),Je(tt+bt,be===1.87?be:be-bt,Dt)],Ut=lt(_e,0),Ot=lt(Ye,wt);gt.quad(Ot[0],Ot[1],Ot[2],Ot[3],tt+ut,rt);for(let Dt=rt===0?1:0;Dt<4;Dt++){if(Dt===2&&be===1.87)continue;const bt=(Dt+1)%4;gt.quad(Ut[Dt],Ut[bt],Ot[bt],Ot[Dt])}};const De=ao.walls.find(gt=>gt.id==="elena-north-patio-east").doors[0],qe=4.4,ze=.625,Te=De.width/2,Le=De.height,$e=ze+Te+.1,Ve=$e+.035,Je=(gt,tt,Qe)=>{const[rt,be]=oe(Kt,qe+gt,Qe-1.15);return[rt,tt,be]};he(t.painted,-$e,$e,0,1.87,0,.004),he(t.painted,-ze+Te,ze-Te,0,1.87,.004,.022,.003);const Ge=new ws().setFromUnitVectors(new V(0,1,0),new V(Kt.cx,0,Kt.cz));for(const gt of[-1,1]){const tt=gt*ze,Qe=tt-Te,rt=tt+Te;he(t.ironB,Qe,rt,0,Le,.004,.006);const be=gt<0,_e=be?.018:.031,Ye=Qe+_e+.007,wt=rt-_e-.007,ut=Le-_e-.007;if(he(t.timberDark,Qe+.002,Qe+_e,.004,Le-.002,.006,.018,.003),he(t.timberDark,rt-_e,rt-.002,.004,Le-.002,.006,.018,.003),he(t.timberDark,Qe+_e+.001,rt-_e-.001,Le-_e,Le-.002,.006,.018,.003),be){he(t.timberDark,Ye,wt,.012,ut,.006,.008);const bt=(wt-Ye)/10;for(let m0=0;m0<10;m0++){const y0=Ye+m0*bt;he(t.timber,y0+.001,y0+bt-.001,.014,ut-.002,.008,.012,.0025,.317*m0)}}else{const bt=Ye+.081,m0=wt-.081,y0=(m0-bt)/7;for(const Lt of[Ye,m0+.001])he(t.timberDark,Lt,Lt+.08,.012,ut,.006,.015,.005);for(const[Lt,z0]of[[.012,.098],[.669,.782]])he(t.timberDark,bt,m0,Lt,z0,.006,.016,.005);const _0=Lt=>Le-.166+.047*(1-(2*Lt/7-1)**2),v0=Lt=>{const z0=bt+Lt*y0,F0=_0(Lt);return[Je(z0,F0,.006),Je(z0,F0+.008,.016),Je(z0,ut,.016),Je(z0,ut,.006)]};let qt=v0(0);t.timberDark.quad(qt[0],qt[1],qt[2],qt[3]);for(let Lt=0;Lt<7;Lt++){const z0=bt+Lt*y0,F0=z0+y0,co=v0(Lt+1);for(let I0=0;I0<3;I0++)t.timberDark.quad(qt[I0],co[I0],co[I0+1],qt[I0+1],z0,qt[I0][1]);qt=co,he(t.timberDark,z0+.001,F0-.001,.1,.667,.006,.01,.002,.23*Lt),he(t.timberDark,z0+.001,F0-.001,.784,_0(Lt)-.002,.006,.01,.002,.23*Lt,_0(Lt+1)-_0(Lt))}t.timberDark.quad(qt[3],qt[2],qt[1],qt[0])}const xt=gt<0?Qe-.1:rt;if(he(t.painted,xt,xt+.1,0,1.87,.004,.019,.003),be)he(t.ironB,xt+.011,xt+.089,1.35,1.46,.019,.021),he(t.painted,xt+.018,xt+.082,1.357,1.453,.021,.024);else{const bt=$e+.15;he(t.ironB,bt-.074,bt+.074,1.536,1.684,-.001,.01,.002),he(t.ironB,bt-.106,bt+.106,1.304,1.416,-.001,.008,.002),he(t.painted,bt-.094,bt+.094,1.316,1.404,.008,.011,.001)}const[lt,Ut,Ot]=Je(tt+gt*(Te-.065),.83,.0175),Dt=new Ao(.026,.016,.013,12);V0.push(Dt.applyQuaternion(Ge).translate(lt,Ut,Ot))}const pt=gt=>{const tt=2.025-.035*Math.cos(2*Math.PI*gt/Ve);return[Je(gt,1.94,.022),Je(gt,tt,.022),Je(gt,tt,-.194),Je(gt,1.94,-.194)]};let st=pt(-Ve);t.painted.quad(st[0],st[1],st[2],st[3]);for(let gt=1;gt<=40;gt++){const tt=pt(Ve*(gt/20-1));for(let Qe=0;Qe<3;Qe++)t.painted.quad(st[Qe],tt[Qe],tt[Qe+1],st[Qe+1]);st=tt}t.painted.quad(st[3],st[2],st[1],st[0])}const Re=Bn.walls.find(he=>he.id==="elena-north-corner-patio-wall");for(let he=0;he<2;he++){const De=Re.points[he],qe=Re.points[he+1],ze=Math.hypot(qe[0]-De[0],qe[1]-De[1]),Te=[(qe[0]-De[0])/ze,(qe[1]-De[1])/ze],Le=[Te[1],-Te[0]],$e={p:De,d:Te,n:Le,H:Re.height},Ve=Go($e);Ve(t.stucco,he===1?.012:-.12,ze,-Re.thickness,0,0,Re.height),Ve(t.painted,-.14,ze+.14,-Re.thickness-.03,.04,Re.height,Re.height+.065);const Je=(Ge,pt=0)=>[De[0]+Ge*Te[0]+pt*Le[0],De[1]+Ge*Te[1]+pt*Le[1]];if(he)Z2(t,$e,s,e,n,xa.lamp.out+Re.thickness/2);else{const{centre:Ge,y:pt,tileW:st,words:gt,gap:tt}=xa.sign,[Qe,rt]=Je(Ge-.04);f.push({x:Qe,z:rt,y:pt,nx:Le[0],nz:Le[1],text:gt.join(" "),w:gt.join("").length*st+2*tt});const be=Re.doors[0],_e=Math.hypot(be.at[0]-De[0],be.at[1]-De[1]);for(let Ye=0;Ye<10;Ye++){const wt=_e+be.width*(Ye/10-.5);Ve(t.timberDark,wt,wt+be.width/10-.003,0,.046,0,be.height)}Ve(t.ironB,_e-.07,_e-.035,.04,.1,1.07,1.14)}for(const Ge of xa.climbers.filter(pt=>pt.segment===he))c.push({p:Je(Ge.from),q:Je(Ge.to),n:Le,top:Ge.base+Ge.height-.17,base:Ge.base,stemAt:he===0?.36:void 0})}const at=q0.doorWidth/2;Vt(t.painted,h,-2.5/2,q0.wallWidth/2,-.09,.09,0,q0.wallHeight+q0.rise);const Fe=t.painted.seed,Be=t.terra.seed;t.painted.seed=t.terra.seed=-1;for(const he of q0.steps){const De=he.radius??0,qe=he.width/2,ze=(Ve,Je,Ge,pt,st,gt,tt)=>{const Qe=qe-De,rt=he.front+De;if(!De||pt>=rt||Je>=-Qe&&Ge<=Qe){Vt(Ve,h,Je,Ge,pt,st,gt,tt);return}const be=[oe(h,Je,st),oe(h,Ge,st)],_e=new Map;for(const Ye of[1,-1]){let wt=Ye>0?Ge:Je;if(Ye*wt<=Qe){be.push(oe(h,wt,pt));continue}Ye>0&&Ve===t.painted&&gt>0&&(be.push(oe(h,Ge,rt)),wt-=.004);for(let ut=0;ut<=16;ut++){const xt=(Ye>0?ut:16-ut)*Math.PI/32,lt=Ye*Qe+(wt-Ye*Qe)*Math.cos(xt),Ut=Math.cos(xt)/(wt-Ye*Qe),Ot=Math.sin(xt)/(pt-rt),Dt=Math.hypot(Ut,Ot);_e.set(be.length,[(h.ax*Ut+h.cx*Ot)/Dt,0,(h.az*Ut+h.cz*Ot)/Dt]),be.push(oe(h,lt,rt+(pt-rt)*Math.sin(xt)))}}Ve.horizontal(be,tt),be.forEach(([Ye,wt],ut)=>{const xt=(ut+1)%be.length,[lt,Ut]=be[xt],Ot=_e.get(ut),Dt=_e.get(xt);if(!Ot||!Dt||Ot[0]*Dt[0]+Ot[2]*Dt[2]>.999999){Ve.quad([Ye,gt,wt],[lt,gt,Ut],[lt,tt,Ut],[Ye,tt,wt]);return}const bt=Math.hypot(lt-Ye,Ut-wt),m0=Ve.vertex([Ye,gt,wt],Ot,0,0),y0=Ve.vertex([lt,gt,Ut],Dt,bt,0),_0=Ve.vertex([lt,tt,Ut],Dt,bt,tt-gt),v0=Ve.vertex([Ye,tt,wt],Ot,0,tt-gt);Ve.tri(m0,y0,_0),Ve.tri(m0,_0,v0)})};ze(t.painted,-he.width/2,he.width/2,he.front,he.back,0,he.top-.02),ze(t.painted,-he.width/2+.001,he.width/2-.001,he.front+.002,he.back-.001,he.top-.02,he.top-.003);const Te=Math.round(he.width/q0.tile),Le=he.width/Te,$e=(he.back-he.front)/2;for(let Ve=0;Ve<2;Ve++){const Je=he.front+Ve*$e;for(let Ge=0;Ge<Te;Ge++){const pt=Ge*Le-he.width/2;ze(t.terra,pt,pt+Le-.004,Je,Je+$e-.004,he.top-.02,he.top)}}}t.painted.seed=Fe,t.terra.seed=Be;{const{height:he,ring:De}=q0.bed,[qe,ze]=q0.steps,[Te,Le]=yt(h,De[0][0],De[0][1]),{width:$e,end:Ve,far:Je,near:Ge,bend:pt,shoulder:st,start:gt}=hi(h),tt=ze.width/2,Qe=pt+$e/2,rt=-.18/2,be=$e/2-.003,_e=(lt,Ut)=>oe(h,lt,Ut),Ye=[_e(tt,rt),_e(tt,ze.back),_e(tt,qe.back),_e(pt+be,qe.back),_e(pt+be,Ge+be),_e(gt,Ge+be),_e(st,Je+be),_e(Ve,Je+be),_e(Ve,rt)],wt=(lt,Ut,Ot)=>t.painted.quad([Ut[0],Ot,Ut[1]],[lt[0],Ot,lt[1]],[lt[0],he,lt[1]],[Ut[0],he,Ut[1]]);wt(Ye[1],Ye[2],ze.top-.02);for(let lt=2;lt<Ye.length-1;lt++)wt(Ye[lt],Ye[lt+1],lt===2?qe.top-.02:-.012);const ut=he-.06,xt=[_e(Qe+.035,Ge+$e/2+.035),_e(Qe+.035,qe.back+.035),_e(Te+.014,qe.back+.035),_e(Te+.014,rt-.11),_e(Ve-.06,rt-.11),_e(Ve-.06,Le+.105)];t.painted.horizontal(Ye,he,!0,void 0,[xt]);for(let lt=0;lt<xt.length;lt++)wt(xt[lt],xt[(lt+1)%xt.length],ut);t.coir.horizontal(xt,ut)}{const{ring:he,height:De}=q0.eastPlanter,[,,[qe],[,ze],[Te]]=he.map(([v0,qt])=>yt(h,v0,qt)),[Le,$e,Ve]=q0.steps,Je=-$e.width/2,Ge=-.18/2,pt=(v0,qt)=>oe(h,v0,qt),st=Te+.12,gt=[pt(Je,Ge),pt(Je,Ve.front),pt(Je,$e.back-.004),pt(Je,Le.back),pt(-Le.width/2,Le.back),pt(qe,Le.back),pt(qe,ze+.03),pt(qe-.009,ze+.009),pt(qe-.03,ze),pt(st,ze),pt(st,-1.119),pt(Te-.018,-1.119),pt(Te-.018,Ge),pt(-2.5/2,Ge)],tt=(v0,qt,Lt)=>{for(let z0=0;z0<Lt;z0++){const[F0,co]=v0[z0],[I0,hs]=v0[(z0+1)%v0.length],_o=qt[z0]??-.012;_o>=De||t.painted.quad([F0,_o,co],[I0,_o,hs],[I0,De,hs],[F0,De,co])}};tt(gt,[Ve.top,$e.top-.02,$e.top,Le.top-.02],4),tt(gt.slice(10),[],gt.length-11);const Qe=gt.slice(),rt=.022,be=t.painted,_e=(v0,qt)=>{const[Lt,z0]=gt[v0],F0=Math.max(0,Math.min(2,v0-6))*Math.PI/4,co=h.ax*Math.cos(F0)-h.cx*Math.sin(F0),I0=h.az*Math.cos(F0)-h.cz*Math.sin(F0),hs=[];for(let _o=-1;_o<=5;_o++){const ta=Math.max(_o,0)*Math.PI/10,Lo=Math.cos(ta),os=Math.sin(ta),fs=rt*(1-Lo),ss=_o<0?-.012:De-rt*(1-os),Ms=[Lt-co*fs,z0-I0*fs];_o===5&&(Qe[v0]=Ms),hs.push(be.vertex([Ms[0],ss,Ms[1]],qt?[qt[0],0,qt[1]]:[co*Lo,os,I0*Lo],v0,ss))}return hs};let Ye=_e(5);for(let v0=6;v0<=9;v0++){const qt=_e(v0);for(let Lt=1;Lt<Ye.length;Lt++)be.tri(Ye[Lt-1],qt[Lt-1],qt[Lt]),be.tri(Ye[Lt-1],qt[Lt],Ye[Lt]);Ye=qt}const wt=(v0,qt,Lt)=>{const z0=([I0,hs],_o)=>be.vertex([I0,_o,hs],[Lt[0],0,Lt[1]],v0,_o),F0=[z0(gt[qt],-.012),..._e(v0,Lt)],co=z0(gt[qt],De);qt>v0&&F0.reverse();for(let I0=1;I0<F0.length;I0++)be.tri(co,F0[I0-1],F0[I0])};wt(5,4,[-h.cx,-h.cz]),wt(9,10,[h.ax,h.az]);const ut=-Le.width/2+5e-4,xt=Le.top-5e-4,lt=Le.back-.004,Ut=pt(ut,ze),Ot=gt[8],Dt=pt(ut,lt),bt=pt(qe,lt),m0=(v0,[qt,Lt],[z0,F0],co,I0)=>v0.quad([qt,co,Lt],[z0,co,F0],[z0,I0,F0],[qt,I0,Lt]);t.painted.seed=t.terra.seed=-1,m0(t.painted,Ut,Ot,-.012,Le.top-.02),m0(t.terra,Ut,Ot,Le.top-.02,xt),t.terra.horizontal([Ut,Ot,gt[7],gt[6],bt,Dt],xt),m0(t.terra,bt,pt(-Le.width/2,lt),xt-.003,xt),t.painted.horizontal([pt(ut+.001,lt),bt,gt[5],pt(ut+.001,Le.back)],xt-.003),t.painted.seed=Fe,t.terra.seed=Be;const y0=[pt(Te+.1,ze+.12),pt(qe,ze+.12),pt(qe,Ge-.09),pt(Te+.1,Ge-.09)];t.painted.horizontal(Qe,De,!0,void 0,[y0]);const _0=De-.065;tt(y0,y0.map(()=>_0),y0.length),t.coir.horizontal(y0,_0)}{const he=q0.rise,De=he+q0.doorHeight,qe=at-.054,ze=qe-.077,Te=t.timberDark,Le=Te.seed,$e=(be,_e,Ye)=>{const[wt,ut]=oe(h,be,_e);return[wt,Ye,ut]},Ve=[[he+.009,he+.124],[he+.67,he+.819],[De-.168,De-.079]];Vt(Te,h,-at,at,-.098,-.086,he,De);for(const[be,_e]of[[Ve[0][1],Ve[1][0]],[Ve[1][1],Ve[2][0]]]){const Ye=_e-be,wt=Ke+Vo+.1;Te.seed=-Ye;for(let ut=0;ut<4;ut++){const xt=ze*(ut*.5-1),lt=xt+ze*.5,Ut=(Dt,bt)=>[ut%2?.106-Dt:Dt,wt+(ut<2?bt:Ye-bt)],Ot=(Dt,bt,m0,y0,_0,v0)=>Te.quadUV($e(Dt,bt,be),$e(Dt,bt,_e),$e(y0,_0,_e),$e(y0,_0,be),Ut(m0,0),Ut(m0,Ye),Ut(v0,Ye),Ut(v0,0));Ot(xt,-.098,0,xt+.005,-.108,.003),Ot(xt+.005,-.108,.003,lt-.005,-.108,.103),Ot(lt-.005,-.108,.103,lt,-.098,.106)}}Te.seed=Le;for(const be of[-1,1]){const _e=(Ye,wt,ut,xt)=>Vt(Te,h,be>0?Ye:-wt,be>0?wt:-Ye,ut,-.097,he,xt);_e(ze,qe,-.13,De-.079),_e(qe+.009,at,-.125,De-.046),_e(qe+.017,qe+.032,-.142,De-.061)}Vt(Te,h,-at,at,-.125,-.097,De-.046,De),Vt(Te,h,-qe-.032,qe+.032,-.142,-.097,De-.061,De-.046),Te.horizontal(d0(h,-qe-.032,qe+.032,-.142,-.098),De-.061,!1);for(const[be,_e]of Ve){const Ye=(wt,ut,xt,lt)=>Te.quadUV($e(-ze,ut,wt),$e(-ze,lt,xt),$e(ze,lt,xt),$e(ze,ut,wt),[wt,0],[xt,0],[xt,2*ze],[wt,2*ze]);Ye(be,-.098,be,-.124),Ye(be,-.124,be+.007,-.13),Ye(be+.007,-.13,_e-.007,-.13),Ye(_e-.007,-.13,_e,-.124),Ye(_e,-.124,_e,-.098)}const Je=-qe+.041,Ge=he+.81;Vt(t.ironB,h,Je-.017,Je+.017,-.141,-.128,Ge-.126,Ge+.058),Vt(t.ironB,h,Je-.009,Je+.009,-.18,-.139,Ge-.009,Ge+.009),Vt(t.ironB,h,Je-.012,Je+.079,-.184,-.17,Ge-.009,Ge+.009);const[pt,st]=oe(h,Je+.049,-.129),gt=new V(-h.cx,0,-h.cz),tt=new ws().setFromUnitVectors(new V(0,1,0),gt),Qe=$o([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);V0.push(Qe.applyQuaternion(tt).translate(pt,Ge-.091,st));for(const be of[-at-q0.frame.width,at])Vt(t.painted,h,be,be+q0.frame.width,-.15,.1,0,2.36);Vt(t.painted,h,-at,at,-.15,.1,De,2.36),t.painted.horizontal(d0(h,-at,at,-.15,-.125),De,!1);const rt=(be,_e,Ye,wt,ut)=>{const xt=Ut=>{const Ot=be*(Ut/8-1),Dt=.0275*(1+Math.cos(Math.PI*Ot/be)),bt=(m0,y0)=>{const[_0,v0]=oe(h,Ot,m0);return[_0,y0+Dt,v0]};return[bt(_e-.06,wt),bt(-_e,wt),bt(-_e,Ye),bt(_e-.06,Ye)]};let lt=xt(0);t.painted.quad(lt[0],lt[1],lt[2],lt[3]);for(let Ut=1;Ut<=16;Ut++){const Ot=xt(Ut);for(let Dt=ut?0:1;Dt<4;Dt++){const bt=(Dt+1)%4;t.painted.quad(lt[Dt],Ot[Dt],Ot[bt],lt[bt])}lt=Ot}t.painted.quad(lt[3],lt[2],lt[1],lt[0])};rt(q0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),rt(q0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Ae=Bn.walls.find(he=>he.id==="cervantes-north-garden-wall-west"),[We,Ze]=Ae.points,mt=M0(Ze,[We[0]-Ze[0],We[1]-Ze[1]]),jt=Math.hypot(We[0]-Ze[0],We[1]-Ze[1]);Vt(t.painted,mt,0,jt,-.11,.11,0,Ae.height+c0),Vt(t.painted,mt,0,jt,-.14,.14,Ae.height+c0,Ae.height+c0+.065);for(const he of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])c.push({p:oe(mt,he,-.13),q:oe(mt,he+2.12,-.13),n:[-mt.cx,-mt.cz],top:2.75,base:1.25});for(const he of[-.535,-.175])Vt(t.ironB,kt,-1.015,-.665,he-.175,he+.175,0,.004),Vt(o,kt,-1.004,-.676,he-.164,he+.164,.004,.006);bo.forEach((he,De)=>{const qe=c0*(De+1)/bo.length,[ze,Te,Le,$e]=d0(kt,he,bo[De+1]??mo,.02,.78),Ve=(Je,Ge,pt=0)=>t.painted.quad([Je[0],pt,Je[1]],[Ge[0],pt,Ge[1]],[Ge[0],qe,Ge[1]],[Je[0],qe,Je[1]],0,pt);Ve(Te,ze),Ve($e,Le),Ve(ze,$e,c0*De/bo.length),De===bo.length-1&&Ve(Le,Te),Vt(o,kt,he-.016,he+.095,.01,.78,qe-.043,qe+.004)})}j2(t,e,s,f,c);const i0=K0,Y0=6.05;Vt(t.stucco,i0,No,xo,-S0-.3,-S0,0,Y0),Vt(t.stucco,i0,No,xo,S0,S0+.3,0,Y0),Vt(t.painted,i0,No,xo,-S0,S0,Xo,Xo+.25),Vt(t.stucco,i0,No,xo,-S0-.3,S0+.3,Y0-.2,Y0),t.soffit.horizontal(d0(i0,No,xo,-S0,S0),Xo,!1),P.push(Rs(i0,No-.3,S0+.3,0,Y0,S0-.1,c0+1.48,.3)),P.push(Rs(i0,xo-.3,S0+.3,0,Y0,1.1,c0+1.73,.3));{const[Z,de]=oe(i0,3.4,0);r1(t,i0,3.4,Xo),r.push({x:Z,y:Xo-.39,z:de}),n.push({x:Z,y:Xo-.39,z:de,hanging:!0});const ge=oe(i0,No-.3,-S0-.3),ye=oe(i0,No-.3,S0+.3),je=ye[0]-ge[0],xe=ye[1]-ge[1],Ee=Math.hypot(je,xe),Xe=[je/Ee,xe/Ee];En(t,{p:ge,d:Xe,n:[-i0.ax,-i0.az],len:Ee,H:Y0});const ee=oe(i0,1.68,S0-.01);f.push({x:ee[0],y:c0+1.74,z:ee[1],nx:-i0.cx,nz:-i0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ve of[-1,1]){const we=(Re,at,Fe,Be,Ae,We,Ze)=>Vt(Re,i0,at,Fe,ve*S0-Math.max(ve*Be,ve*Ae),ve*S0-Math.min(ve*Be,ve*Ae),c0+We,c0+Ze);we(t.painted,No,7.1,0,.045,0,.14),we(t.timberDark,2.24,3.96,0,.084,0,2.3),we(t.painted,2.18,4.02,0,.26,0,.095),we(t.terra,2.23,3.97,.08,.24,.095,.11);for(const Re of[2.33,3.11]){we(t.timber,Re,Re+.76,.084,.11,.11,2.22);for(const[at,Fe]of[[.2,.86],[.97,2.13]])we(t.timberDark,Re+.08,Re+.68,.11,.132,at,Fe),we(t.timber,Re+.11,Re+.65,.132,.145,at+.035,Fe-.035)}for(const Re of[3.02,3.16])we(t.ironB,Re,Re+.034,.11,.19,.92,.98);we(t.timberDark,5.13,5.91,0,.035,1,2.08);for(let Re=0;Re<18;Re++)we(t.timber,5.16,5.88,.035,.056,1.04+.055*Re,1.08+.055*Re);we(t.terra,5.08,5.96,0,.13,.96,1)}}{const Z=Uo.find(Re=>Re.id==="miguel-inner"),de=Z.pts[Z.pts.length-2],ge=Z.pts[Z.pts.length-1],ye=M0(de,[ge[0]-de[0],ge[1]-de[1]]),je=Math.hypot(ge[0]-de[0],ge[1]-de[1]);P.push(Rs(ye,je-.6,2.6,0,3.6,.85,c0+2,.35));for(const Re of[-1,1]){const at=(Ae,We,Ze,mt,jt,he,De)=>Vt(Ae,R0,We,Ze,Re>0?mt:-jt,Re>0?jt:-mt,c0+he,c0+De);at(t.painted,-.36,Io-.94,1.27,1.55,0,3.4),at(t.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ae of[1.14,1.85]){for(const[We,Ze]of[[.12,.84],[.95,2.15]])at(t.timber,Ae,Ae+.65,1.18,1.2,We,Ze);at(t.ironB,Ae+.53,Ae+.58,1.13,1.19,.89,.95)}at(t.painted,1.03,2.63,1.03,1.265,0,.08);const Fe=oe(R0,Io-1,Re*.54),Be=oe(R0,Io-1,Re*1.7);c.push({p:Fe,q:Be,n:[-R0.ax,-R0.az],top:3.28,base:2.48})}t.soffit.horizontal(d0(R0,-.35,Io,-1.27,1.27),Xo,!1),Vt(t.painted,R0,-.35,Io,-1.4,1.4,Xo,Xo+.24);for(const Re of[2.55,7.35])r1(t,R0,Re,Xo);for(const Re of[-1,1]){const at=1.27*Re,Fe=Math.min(at,at-Re*.05),Be=Math.max(at,at-Re*.05);Vt(t.timberDark,R0,6.35,7.26,Fe,Be,c0,c0+2.14);for(let Ae=0;Ae<3;Ae++)Vt(t.timber,R0,6.43,7.18,Fe-.02,Be+.02,c0+.16+Ae*.63,c0+.71+Ae*.63)}P.push(Rs(R0,Io-1.18,1.55,0,4,1.05,c0+1.68,.24));const xe=oe(ye,je-.6,2.6),Ee=oe(ye,je-.6,-2.6),Xe=Ee[0]-xe[0],ee=Ee[1]-xe[1],ve=Math.hypot(Xe,ee),we=[Xe/ve,ee/ve];En(t,{p:xe,d:we,n:[we[1],-we[0]],len:ve,H:3.6})}const T0=(Z,de)=>{const[ge,ye]=yt(kt,Z,de);return ge>-.95&&ge<4.3&&ye<0},L0=(Z,de)=>pr(m,Z,de),io=(Z,de)=>Po(wo[1],Z,de,.35)||Po(wo[2],Z,de,.35)||Po(wo[3],Z,de,.35)||Po(wo[0],Z,de,.1);for(const Z of Uo){let de=0;for(let ge=0;ge+1<Z.pts.length;ge++){const ye=Z.pts[ge],je=Z.pts[ge+1],xe=Math.hypot(je[0]-ye[0],je[1]-ye[1]),Ee=[(je[0]-ye[0])/xe,(je[1]-ye[1])/xe];for(const Xe of[-1,1]){const ee=[-Ee[1]*Xe,Ee[0]*Xe],ve=.3;let we=null,Re=null;const at=Be=>{if(we===null)return;const Ae=we,We=Be,Ze=ye[0]+Ee[0]*((Ae+We)/2)+ee[0]*(Z.hw+.06),mt=ye[1]+Ee[1]*((Ae+We)/2)+ee[1]*(Z.hw+.06),jt=Yr(Ze,mt);if(Z.id==="cervantes"&&Xe>0&&(ge===2||ge===1&&Ae>xe-1.3)){we=null;return}if(Z.id==="elena-north"&&Xe>0&&Math.abs(Ae-23.7)<.01&&We>Ae+1){const he=(st,gt,tt)=>[ye[0]+Ee[0]*st+ee[0]*gt,tt,ye[1]+Ee[1]*st+ee[1]*gt],De=st=>[he(st,.75,0),he(st,.75,.055),he(st,.762,.083),he(st,.79,.095),he(st,.87,.095),he(st,.87,0)],qe=st=>[he(st,.75,0),he(st,.75,.2),he(st,.87,.2),he(st,.87,0)],ze=De(Ae),Te=De(Ae+.12),Le=qe(Ae+.74),$e=qe(We);for(let st=0;st<4;st++)t.painted.quad(ze[st],ze[st+1],Te[st+1],Te[st]);t.painted.quad(ze[0],ze[5],ze[4],ze[1]),t.painted.quad(ze[1],ze[4],ze[3],ze[2]),t.painted.quad(Te[0],Te[1],Le[1],Le[0]);for(const st of[1,2]){const gt=Te[st],tt=Te[st+1],Qe=Le[1],rt=m1(gt,tt,Qe),be=Math.hypot(tt[0]-gt[0],tt[1]-gt[1],tt[2]-gt[2]);t.painted.tri(t.painted.vertex(gt,rt,0,0),t.painted.vertex(tt,rt,be,0),t.painted.vertex(Qe,rt,0,.62))}t.painted.quad(Te[3],Te[4],Le[2],Le[1]),t.painted.quad(Te[4],Te[5],Le[3],Le[2]);for(let st=0;st<3;st++)t.painted.quad(Le[st],Le[st+1],$e[st+1],$e[st]);t.painted.quad($e[0],$e[1],$e[2],$e[3]);const Ve=he(Ae,1.108,0),Je=he(Ae,1.108,.095),Ge=he(Ae+.12,1.108,0),pt=he(Ae+.12,1.108,.095);t.painted.quad(ze[5],Ve,Je,ze[4]),t.painted.quad(ze[4],Je,pt,Te[4]),t.painted.quad(Te[4],pt,Ge,Te[5]),t.painted.quad(Je,Ve,Ge,pt),we=null;return}if(Z.id==="elena-north"&&Xe<0&&Math.abs(Ae-19.5)<.01&&We>24.25){const he=($e,Ve,Je)=>[ye[0]+Ee[0]*$e+ee[0]*Ve,Je,ye[1]+Ee[1]*$e+ee[1]*Ve],De=[[Ae,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[We,.2,0]].map(([$e,Ve,Je])=>[he($e,.75,0),he($e,.75,Ve-Je),he($e,.765,Ve),he($e,.87,Ve),he($e,.87,0)]);for(let $e=1;$e<De.length;$e++){const Ve=De[$e-1],Je=De[$e];for(let Ge=0;Ge<4;Ge++)t.painted.quad(Ve[Ge],Je[Ge],Je[Ge+1],Ve[Ge+1])}const qe=De[0],ze=De[De.length-1],Te=he(Ae,.765,0),Le=he(We,.765,0);t.painted.quad(qe[4],Te,qe[2],qe[3]),t.painted.quad(Te,qe[0],qe[1],qe[2]),t.painted.quad(ze[0],Le,ze[2],ze[1]),t.painted.quad(Le,ze[4],ze[3],ze[2]),we=null;return}if(Z.id==="cervantes"&&ge===1&&Xe<0&&Math.abs(We-12.6)<.01&&Ae<11.28){const he=(pt,st,gt)=>[ye[0]+Ee[0]*pt+ee[0]*st,gt,ye[1]+Ee[1]*pt+ee[1]*st],De=[[Ae,.75,.87,jt+.2],[11.28,.75,.87,jt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([pt,st,gt,tt])=>[he(pt,st,0),he(pt,gt,0),he(pt,st,tt),he(pt,gt,tt)]),[qe,ze,Te,Le]=De[0];t.painted.quad(ze,qe,Te,Le);for(let pt=1;pt<De.length;pt++){const[st,gt,tt,Qe]=De[pt-1],[rt,be,_e,Ye]=De[pt];t.painted.quad(st,rt,_e,tt),t.painted.quad(be,gt,Qe,Ye),t.painted.quad(Qe,tt,_e,Ye)}const[$e,Ve,Je,Ge]=De[De.length-1];t.painted.quad($e,Ve,Ge,Je),we=null;return}if(Z.id==="cervantes"&&ge===2){const he=(qe,ze,Te)=>[ye[0]+Ee[0]*qe+ee[0]*ze,Te,ye[1]+Ee[1]*qe+ee[1]*ze],De=[Ae,...Ae<mo&&We>mo?[mo]:[],We];for(let qe=1;qe<De.length;qe++){const ze=De[qe-1],Te=De[qe],Le=.18+c0*Math.min(1,ze/mo),$e=.18+c0*Math.min(1,Te/mo),Ve=Xe>0?.75:.87,Je=1.62-Ve;t.painted.quad(he(ze,Ve,Le),he(ze,Je,Le),he(Te,Je,$e),he(Te,Ve,$e)),t.painted.quad(he(ze,Ve,0),he(ze,Ve,Le),he(Te,Ve,$e),he(Te,Ve,0)),t.painted.quad(he(Te,Je,0),he(Te,Je,$e),he(ze,Je,Le),he(ze,Je,0))}we=null;return}t.painted.obox(Ze,mt,Ee[0],Ee[1],We-Ae,.12,0,jt+.2),we=null},Fe=Be=>{if(Re===null)return;const Ae=Re,We=Be;if(We-Ae>.5){const Ze=Z.front+.13,mt=ye[0]+Ee[0]*((Ae+We)/2)+ee[0]*Ze,jt=ye[1]+Ee[1]*((Ae+We)/2)+ee[1]*Ze,he=ge===2&&Xe<0&&Math.abs(Ae-4.2)<.01&&We===xe,De=Z.id==="cervantes"&&(he||f1(mt,jt))?ho([t.stucco.idx,t.painted.idx]):void 0,qe=1.85;t.stucco.obox(mt,jt,Ee[0],Ee[1],We-Ae,.26,-.02,qe),t.painted.obox(mt,jt,Ee[0],Ee[1],We-Ae+.02,.32,qe,qe+.06),t.painted.obox(mt,jt,Ee[0],Ee[1],We-Ae,.2,qe+.06,qe+.12);const ze=M0([mt,jt],Ee),Te=(We-Ae)/2,Le=d0(ze,-Te-.01,Te+.01,-.16,.16),$e=d0(ze,-Te,Te,-.13,.13);t.painted.horizontal(Le,qe,!1,void 0,[$e]),De==null||De();const Ve=[ye[0]+Ee[0]*Ae+ee[0]*Z.front,ye[1]+Ee[1]*Ae+ee[1]*Z.front],Je=[ye[0]+Ee[0]*We+ee[0]*Z.front,ye[1]+Ee[1]*We+ee[1]*Z.front];c.push({p:Ve,q:Je,n:[-ee[0],-ee[1]],top:qe+.1})}Re=null};for(let Be=0;Be<xe;Be+=ve){const Ae=Be+ve/2,We=ye[0]+Ee[0]*Ae+ee[0]*(Z.hw+.06),Ze=ye[1]+Ee[1]*Ae+ee[1]*(Z.hw+.06);let mt=!L0(We,Ze)&&!io(We,Ze);for(const tt of Uo)tt!==Z&&js(tt,We,Ze).d<tt.hw+.1&&(mt=!1);for(const tt of wo)Po(tt,We,Ze,.05)&&(mt=!1);We>o0.x0&&We<o0.x1&&Ze>o0.z0&&Ze<o0.z1&&(mt=!1);const jt=Z.id==="pool-link"||Z.id==="elena-north"&&Ae<Ur+8.8,he=Z.id==="cervantes"&&Xe>0&&Math.abs(yt(h,We,Ze)[0])<.72,De=Z===Or||Z===C1&&(ge>0||Ae>29.6||Ae<(Xe>0?18.6:10)),qe=Z.id==="cervantes"&&Xe<0&&T0(We,Ze);(he||jt||De||qe)&&(mt=!1);const ze=Z.id==="cervantes"&&f1(We,Ze);mt&&!ze&&we===null&&(we=Be),(!mt||ze)&&at(Be);const Te=ye[0]+Ee[0]*Ae+ee[0]*(Z.front+.15),Le=ye[1]+Ee[1]*Ae+ee[1]*(Z.front+.15);let $e=!L0(Te,Le)&&!io(Te,Le)&&!z1(Te,Le,.3);for(const tt of Uo)tt!==Z&&js(tt,Te,Le).d<tt.front+.05&&($e=!1);Math.hypot(Te+145.08,Le-52.69)<3.3&&($e=!1),(De||qe||jt||Z.id==="elena-north"&&Xe>0&&Ae>33||Z.id==="cervantes"&&Xe>0&&de+Ae>12.5)&&($e=!1),$e&&Re===null&&(Re=Be),$e||Fe(Be);const Ve=(Z.hw+.15+Z.front)/2,Je=ye[0]+Ee[0]*Ae+ee[0]*Ve,Ge=ye[1]+Ee[1]*Ae+ee[1]*Ve,[pt,st]=yt(kt,Je,Ge);!(pt>-.8&&pt<4.2&&st<-.7&&st>-3)&&mt&&!L0(Je,Ge)&&!z1(Je,Ge,.1)&&Math.round(Ae/ve)%2===0&&d.push({x:Je,z:Ge,nx:ee[0],nz:ee[1],width:Z.front-Z.hw-.2,lane:Z.id,s:de+Ae})}at(xe),Fe(xe)}de+=xe}}t.painted.obox((o0.x0+o0.x1)/2,o0.z1+.1,1,0,o0.x1-o0.x0,.2,0,.5),W2(t),w2(t),b2(s,e);const Zt=(Z,de,ge=!0,ye="")=>{if(!Z.vertexCount)return;const je=new Qt(Z.build(),de);je.castShadow=ge,je.receiveShadow=!0,je.name=ye,s.add(je)};Zt(A0,s0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Zt(St,s0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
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
}`}),!1,"elena-pendant-glass"),Zt(a,ti(),!0,"eva-whitewash"),n3(t),Zt(i2(t),c2(),!0,"north-pool-north-patios"),Zt(gr(t,!0),s0({key:"np-awning-blue-stripes",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Zt(gr(t),s0({key:"np-awning-grey",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Zt(t.stucco,e.stucco,!0,"stucco"),Zt(t.painted,e.painted,!0,"painted"),Zt(t.glass,e.glass,!1,"glass"),Zt(t.timber,e.timber,!0,"timber"),Zt(t.timberDark,e.timberDark,!0,"timberDark"),Zt(t.ironG,e.ironGreen,!0,"ironG"),Zt(t.ironB,e.ironBlack,!0,"ironB"),Zt(t.terra,e.terracotta,!0,"terra"),Zt(t.eaveClay,e.pot,!0,"eave-course"),Zt(t.roof,e.roof,!0,"roof"),Zt(t.soffit,e.painted,!1,"soffit"),Zt(t.lantern,e.lanternPane,!1,"lantern"),Zt(t.pane,e.lanternPane,!1,"lantern-panes");{const Z=new wa(.032,12,8);for(const de of r){const ge=new Qt(Z,e.bulb);ge.position.set(de.x,de.y,de.z),ge.scale.set(1,1.35,1),s.add(ge)}}if(V0.length){const Z=new Qt(Is(V0),e.ironBlack);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="lantern-iron",s.add(Z)}if(hn.length){const Z=new Qt(Is(hn),e.terracotta);Z.castShadow=!0,Z.receiveShadow=!0,Z.name="tile-mouths",s.add(Z)}Zt(o,e.junctionStone,!0,"elena-inserts"),Zt(E0,$2(),!1,"elena-lion-border"),Zt(t.ceramic,e.ceramicBlue,!1,"ceramic"),Zt(t.awning,e.awning,!0,"awnings"),Zt(t.shutterG,e.timberGreen,!0,"shutters-green"),Zt(t.coir,e.coir,!1,"doormats"),Zt(t.hose,e.hose,!0,"hose"),Zt(t.rubber,e.rubber,!1,"rubber");for(const Z of P){const de=new Qt(Z,D.has(Z)?e.painted:e.stucco);de.castShadow=!0,de.receiveShadow=!0,s.add(de)}{const[Z,de]=oe(Ne,Eo/2,0),[ge,ye]=oe(K0,xo/2,0),je=Ee=>Math.min(Math.hypot(Ee[0]-Z,Ee[1]-de),Math.hypot(Ee[0]-ge,Ee[1]-ye)),xe=yn.slice().sort((Ee,Xe)=>je(Ee)-je(Xe)).slice(0,24);Yt.uStains.value.forEach((Ee,Xe)=>xe[Xe]?Ee.set(xe[Xe][0],xe[Xe][1],xe[Xe][2],xe[Xe][3]):Ee.set(0,0,0,0))}return{group:s,masses:m,lanterns:n,climbers:c,beds:d,signs:f,bulbs:r}}function l3(){return{stucco:ir(),stuccoWarm:ir(new ct(1,.97,.92),"stuccoWarm"),painted:Gl(),glass:Cl(),timber:la(new ct(.3,.15,.07),"timber"),timberDark:la(new ct(.16,.085,.045),"timberDark"),timberBench:la(new ct(.11,.07,.045),"timberBench"),ironGreen:b1(new ct(.035,.085,.055),"ironGreen"),ironBlack:b1(new ct(.018,.018,.02),"ironBlack"),terracotta:_l(),rubber:jl(),roof:Wl(),leaves:Qa("leaves",.72),bracts:Qa("bracts",.6),fronds:Qa("fronds",.5),bark:Hn(),palmBark:Hn(new ct(.24,.19,.13),"palmbark"),pot:Rl(),ceramicBlue:Yn(null,new ct(.55,.62,.78),"ceramicBlue"),ceramicWhite:Yn(null,new ct(.8,.8,.76),"ceramicWhite"),coping:Fl(),steel:$l(),poolTile:Bl(),awning:Ll(),lantern:cr(7),lanternPane:Ol(),bulb:cr(55),foliageCore:Vl(),brass:Nl(),lawnLime:s0({key:"elena-rim",surface:`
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
}`}),junctionStone:s0({key:"elena-aggregate",surface:Jr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${kt.ox},${kt.oz});
  vec2 axis = vec2(${kt.ax},${kt.az});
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
}`}),lawn:s0({key:"elena-turf",uniforms:{uPoolPlan:{value:$r()}},surface:`
${Vr}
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
}`}),cushion:nn(new ct(.72,.68,.6),"cushion"),lounger:nn(new ct(.75,.74,.72),"loungerframe"),lifeRing:nn(new ct(.75,.12,.06),"lifering"),lifeRingWhite:nn(new ct(.8,.8,.78),"liferingw"),soil:nn(new ct(.12,.08,.05),"soil"),timberGreen:la(new ct(.035,.11,.06),"timberGreen"),coir:Hl(),hose:nn(new ct(.03,.22,.06),"hose"),soilMound:Yl()}}function h3(e,o,s){const{water:a,id:t}=o,r=new $t,n=new $t,c=new $t;c.horizontal(a,bl);const d=a.map(([f,i],l)=>{const[m,u]=a[(l+a.length-1)%a.length],[v,g]=a[(l+1)%a.length],b=Math.hypot(g-u,v-m);return(x,M)=>[f+(g-u)*x/b,M,i-(v-m)*x/b]});let h=0;for(let f=0;f<a.length;f++){const i=(f+1)%a.length,l=d[f],m=d[i],u=h+Math.hypot(a[f][0]-a[i][0],a[f][1]-a[i][1]);n.quadUV(l(0,-.4),m(0,-.4),m(0,0),l(0,0),[h,-.4],[u,-.4],[u,0],[h,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<v.length;g++){const b=v[g-1],x=v[g];r.quadUV(l(...b),m(...b),m(...x),l(...x),[h,0],[u,0],[u,.03],[h,.03])}h=u}for(const[f,i,l]of[[n,s.poolTile,"mosaic"],[r,s.coping,"coping"],[c,Ul(o),"water"]]){const m=new Qt(f.build(),i);m.name=t+"-"+l,m.receiveShadow=!0,m.castShadow=l==="coping",e.add(m)}}function f3(e,o){const s=new Co;s.name="pool-gardens";const a=[];for(const l of o)h3(s,l,e);const t=[],r=(l,m=.022)=>{const u=new Cs(l.map(v=>new V(...v)));t.push(new Mn(u,l.length*7,m,10,!1))},n=(l,m)=>{t.push(new Ao(.055,.07,.028,16).translate(l,.014,m))};function c(l,m,u){const[v,g]=u,b=m[0]-l[0],x=m[1]-l[1],M=Math.hypot(b,x);for(const z of[-1,1]){const[k,A]=z<0?l:m,P=v+b*z/2,S=g+x*z/2;n(k,A),r([[k,0,A],[k,.59,A],[(k+P)/2,.79,(A+S)/2],[P,.56,S],[P,-.96,S]]),a.push({x:k,z:A,r:.09})}for(const z of[-.12,-.44,-.76])t.push(new vo(M,.028,.1).rotateY(-Math.atan2(x,b)).translate(v,z,g))}for(const l of o)for(const m of l.ladders??[])c(...m);for(const{steps:l}of o){if(!l)continue;const{start:[m,u],forward:[v,g]}=l;for(const b of[-.35,.35]){const x=(z,k)=>[m+z*v-b*g,k,u+z*g+b*v],M=x(-.35,0);n(M[0],M[2]),r([M,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),a.push({x:M[0],z:M[2],r:.08})}}for(const[l,m]of o.flatMap(u=>u.showers??[]))n(l,m),r([[l,0,m],[l,1.8,m],[l-.03,1.99,m],[l-.19,2.13,m],[l-.33,2.13,m],[l-.36,2.09,m]],.024),t.push(new Ao(.031,.068,.046,20).translate(l-.36,2.07,m)),t.push(new Ao(.027,.03,.07,16).rotateZ(Math.PI/2).translate(l-.041,1.04,m)),a.push({x:l,z:m,r:.07});const d=[],h=[];for(const[l,m]of o.flatMap(u=>u.covers??[]))d.push(new Ao(.14,.14,.008,48).translate(l,.004,m)),h.push(new Ao(.012,.012,.003,12).translate(l+.08,.009,m));for(const[l,m]of o.flatMap(u=>u.drains??[])){const u=new $t;u.box(l-.19,0,m-.19,l+.19,.006,m+.19),d.push(u.build()),h.push(new Ao(.15,.15,.006,48).translate(l,.009,m));for(const v of[.054,.079,.104,.129])t.push(new qs(v,.004,6,48).rotateX(Math.PI/2).translate(l,.013,m));for(let v=0;v<4;v++)t.push(new vo(.27,.005,.008).rotateY(v*Math.PI/4).translate(l,.014,m));t.push(new Ao(.042,.042,.01,24).translate(l,.015,m))}for(const[l,m]of[[d,e.coping],[h,e.ironBlack]]){if(!l.length)continue;const u=new Qt(Is(l),m);u.receiveShadow=!0,s.add(u)}const f=[],i=[];for(const{centre:l,rings:m}of o)for(const[u,v]of m??[]){const g=Math.atan2(l[0]-u,l[1]-v);n(u,v),t.push(new Ao(.025,.031,1.23,12).translate(u,.615,v));const b=x=>x.translate(0,0,.104).rotateY(g).translate(u,.92,v);t.push(new vo(.042,.04,.21).rotateY(g).translate(u+.08*Math.sin(g),1.135,v+.08*Math.cos(g))),f.push(b(new qs(.287,.064,14,56)));for(let x=0;x<4;x++)i.push(b(new qs(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),i.push(b(new qs(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));a.push({x:u,z:v,r:.13})}for(const[l,m]of[[t,e.steel],[f,e.lifeRing],[i,e.lifeRingWhite]]){if(!l.length)continue;const u=new Qt(Is(l),m);u.castShadow=u.receiveShadow=!0,s.add(u)}return{group:s,obstacles:a}}function d3(e){const{group:o,obstacles:s}=f3(e,[Jn,Ra]),a=new $t,t=new $t;a.box(-.55,0,-.45,.55,.51,.45),a.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const n=r*.265;t.box(n-.235,.048,.45,n+.235,.477,.454);for(let c=0;c<10;c++)a.box(n-.228,.062+.04*c,.454,n+.228,.09+.04*c,.472);t.box(n-.02,.38,.471,n+.02,.42,.485)}for(const[r,n]of[[a,e.painted],[t,e.ironBlack]]){const c=new Qt(r.build(),n);c.position.set(-171.28,0,19.6),c.rotation.y=40.1*Math.PI/180,c.castShadow=c.receiveShadow=!0,o.add(c)}return s.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:s}}function p3(e,o,s=!1){const t=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=t;const n=r.getContext("2d");n.fillStyle="#e9e6dc",n.fillRect(0,0,512,t);const c=Math.max(1,Math.round(o/.15));n.strokeStyle="rgba(120,120,110,0.55)",n.lineWidth=2;for(let h=1;h<c;h++)n.beginPath(),n.moveTo(h/c*512,0),n.lineTo(h/c*512,t),n.stroke();if(n.strokeStyle="#1d3f8f",n.lineWidth=t*.06,n.strokeRect(t*.07,t*.07,512-t*.14,t-t*.14),n.fillStyle="#1d3f8f",n.font="600 "+Math.round(t*.5)+"px Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,512/2,t*.54,512*.86),e==="CALLE ELENA 18 36"){n.clearRect(0,0,512,t);let h=0;for(const f of e.split(" ")){const i=f.length*34;n.fillStyle="#14181e",n.fillRect(h,15,i,66),n.fillStyle="#faf9ed",n.font="bold 44px Georgia, serif",n.fillText(f,h+i/2,50,i-6),h+=i+12}}if(s||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const h=512/e.length;n.clearRect(0,0,512,t),n.font="bold "+Math.round(t*.81)+"px Georgia, serif",[...e].forEach((f,i)=>{f!==" "&&(n.fillStyle="#181923",n.fillRect(i*h+1,0,h-2,t),n.fillStyle="#fffced",n.fillText(f,(i+.5)*h,t*.54,h-5))})}const d=new _a(r);return d.colorSpace=G1,d.anisotropy=4,d}function Tn(e,o=18){return new Tr(e.map(([s,a])=>new O0(s,a)),o)}function u3(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new $t,s=64,a=o.vertex([0,-.008,0],[0,-1,0],0,0),t=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[d,h,f]of e){const i=f*Math.PI/180,l=Array.from({length:s},(m,u)=>{const v=2*Math.PI*u/s,g=Math.cos(v),b=Math.sin(v),x=g*d/1e3,M=b*d/1e3;return o.vertex([x,h/1e3,M],[g*Math.sin(i),Math.cos(i),b*Math.sin(i)],x,M)});for(let m=0;m<s;m++){const u=(m+1)%s;r.length?(o.tri(r[m],l[m],l[u]),o.tri(r[m],l[u],r[u])):o.tri(a,l[m],l[u])}r=l}for(let d=0;d<s;d++)o.tri(t,r[(d+1)%s],r[d]);const n=s0({key:"elena-lawn-cover",surface:`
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
}`}),c=new Qt(o.build(),n);return c.name="elena-lawn-cover",c.position.set(-154.68,.098,61.42),c.receiveShadow=!0,c}function m3(e,o){const s=(f,i,l=e.painted)=>{const m=Oo.furniture.find(v=>v.id===f),u=new Qt(i.build(),l);u.name=f+(l===e.painted?"":"-canopy"),u.rotation.y=(m.turn??0)*Math.PI/180,u.position.set(m.at[0],Xn,m.at[1]),u.castShadow=u.receiveShadow=!0,o.add(u)};function a(f,i,l,m,u=!1){const v=l+m*.21;for(const g of[i-.21,i+.21]){for(const b of[v,l-m*.21])f.box(g-.015,0,b-.015,g+.015,b===v?.85:u?.62:.42,b+.015);u&&f.box(g-.02,.62,l-.23,g+.02,.66,l+.23)}f.box(i-.23,.42,l-.23,i+.23,.46,l+.23);for(let g=0;g<4;g++){const b=.515+.097*g;f.box(i-.225,b,v-.016,i+.225,b+.072,v+.016)}}const t=new $t,r=new $t;t.box(-.9,.725,-.45,.9,.755,.45);for(const f of[-1,1]){for(const i of[-.84,.84])t.box(i-.02,0,f*.39-.02,i+.02,.725,f*.39+.02);for(const i of[-.55,0,.55])a(t,i,f*.75,f)}a(r,0,0,1,!0),s("np-patio-dining-a",t),s("np-patio-armchair",r);const n=new $t,c=new $t;n.box(-.21,0,-.21,.21,.08,.21),n.box(-.023,.08,-.023,.023,2.76,.023),n.box(-.045,2.76,-.045,.045,2.81,.045);const d=.79;for(let f=0;f<4;f++){const i=f*Math.PI/2,l=Math.cos(i),m=Math.sin(i),u=(v,g,b)=>[v*l-b*m,g,v*m+b*l];c.quad(u(-d,2.33,d),u(d,2.33,d),u(.03,2.77,.03),u(-.03,2.77,.03)),c.quad(u(-d,2.24,d),u(d,2.24,d),u(d,2.33,d),u(-d,2.33,d))}s("np-patio-parasol",n);const h=s0({key:"np-patio-canvas",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});s("np-patio-parasol",c,h)}function v3(e,o){const s=new Co;s.name="props";const a=[],t=[];for(const M of o.signs){const z=M.h??(M.text.length<=3?.18:.22),k=new Er(M.w,z),A=Yn(p3(M.text,M.w,M.darkTiles),new ct(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),P=new Qt(k,A);P.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),P.lookAt(M.x+M.nx,M.y,M.z+M.nz),s.add(P)}const r=Tn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),n=Tn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),c=Tn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=Tn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),h=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],f=Tn(h,32),i=f.getIndex().array,l=(h.length-1)*6,m=[],u=[];for(let M=0;M<i.length;M+=l){const z=M+l;m.push(...i.subarray(M,z-6)),u.push(...i.subarray(z-6,z))}f.setIndex(m.concat(u)),f.clearGroups(),f.addGroup(0,m.length,0),f.addGroup(m.length,u.length,1);const v=s0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Ke.toFixed(4)};
      vec2 delta = wp.xz - vec2(${Ne.ox},${Ne.oz});
      float across = dot(delta, vec2(${Ne.cx},${Ne.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${Ne.ax},${Ne.az}));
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
    }`}),g=(M,z,k,A,P="none",S=!1,D=0)=>{const B=D?new Qt(f,[v,e.soil]):new Qt(S?c:A?r:n,S?e.ceramicBlue:e.pot);D&&!A&&B.scale.set(.66,.64,.66),B.position.set(M,z+(D?.012*(A?1:.7):.03),k);const $=new Qt(d,D?v:e.pot);$.position.set(M,z,k),$.scale.setScalar(A?1:.7),$.receiveShadow=!0,s.add($),B.rotation.y=M*3.1,B.castShadow=!0,B.receiveShadow=!0,s.add(B);const se=A?.5:S?.55:.31;a.push({x:M,y:z+se+(D&&A?.47-D*.055:A?.45:.26),z:k,r:D&&A?.46:A?.48:.28,n:A?520:180,flower:P,hall:!!D}),t.push({x:M,z:k,r:A?.38:.25})};for(const M of[-1,1]){const[z,k]=oe(Ne,8.25,M);g(z,Ke,k,!0,"none",!1,M)}const b=new $t,x=new $t;for(const[M,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,A]=oe(Ne,M,z),P=(S,D,B,$,se,Y,j)=>{const[ne,fe]=oe(Ne,M+D,z+B);S.obox(ne,fe,Ne.ax,Ne.az,$,se,Ke+Y,Ke+j)};P(b,0,0,.677,.395,0,.255),P(x,0,0,.636,.357,.255,.292);for(const S of[-1,1])P(b,S*.33,0,.04,.42,.255,.314),P(b,0,S*.19,.62,.04,.255,.314);t.push({x:k,z:A,r:.25}),a.push({x:k,y:Ke+.57,z:A,r:.28,n:180,flower:"none",hall:!0});for(let S=0;S<3;S++){const[D,B]=oe(Ne,M+.24*S,z);a.push({x:D,y:Ke+.81+S*.23+(z>0?.12:0),z:B,r:.34+.03*S,n:235,hall:!0})}}for(const M of[new Qt(b.build(),e.painted),new Qt(x.build(),e.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",s.add(M);for(const[M,z,k]of[[1.78,-S0+.35,!0],[1.68,S0-.35,!0],[5.6,-S0+.3,!1]]){const[A,P]=oe(K0,M,z);g(A,c0,P,k,"none",!k)}for(const M of[-1,1]){const[z,k]=oe(R0,Io-1.72,M*.86);g(z,c0,k,!1,"red")}for(const[M,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(M,0,z,!1,"red");{const M=new $t,[z,k]=oe(K0,5.75,S0-.28),A=K0.ax,P=K0.az;for(let D=-2;D<=2;D++)M.obox(z+K0.cx*D*.082,k+K0.cz*D*.082,A,P,1.5,.074,.42,.46);for(const D of[.55,.67,.79])M.obox(z+K0.cx*.17,k+K0.cz*.17,A,P,1.5,.045,D,D+.105);for(const D of[-.65,.65])M.obox(z+A*D,k+P*D,A,P,.06,.4,0,.42),M.obox(z+A*D+K0.cx*.17,k+P*D+K0.cz*.17,A,P,.05,.05,.42,.9);const S=new Qt(M.build().translate(0,c0,0),e.timberBench);S.castShadow=!0,S.receiveShadow=!0,s.add(S),t.push({x:z+A*.5,z:k+P*.5,r:.35},{x:z-A*.5,z:k-P*.5,r:.35})}return m3(e,s),s.add(u3()),{group:s,balls:a,obstacles:t}}const g3=`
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
}`,w3=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function x3(e){const o=new Co;o.name="motes";const s=[];for(const t of e){const r=new Float32Array(t.n*3),n=new Float32Array(t.n*4);for(let u=0;u<t.n;u++)n[u*4]=Math.random(),n[u*4+1]=Math.random(),n[u*4+2]=Math.random(),n[u*4+3]=Math.random();const c=new Mo;c.setAttribute("position",new h1(r,3)),c.setAttribute("aSeed",new h1(n,4));const d=t.a1-t.a0,h=t.c1-t.c0,f=new I1({vertexShader:g3,fragmentShader:w3,uniforms:{uTime:Yt.uTime,uSunColor:Yt.uSunColor,tShadow:{value:null},uShadowMat:{value:new B0},uBoxMin:{value:new V(0,t.y0,0)},uBoxSize:{value:new V(d,t.y1-t.y0,h)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Xi,depthWrite:!1,transparent:!0}),i=new Ki(c,f);i.frustumCulled=!1;const[l,m]=oe(t.f,t.a0,t.c0);i.matrixAutoUpdate=!1,i.matrix.makeBasis(new V(t.f.ax,0,t.f.az),new V(0,1,0),new V(t.f.cx,0,t.f.cz)),i.matrix.setPosition(l,0,m),i.renderOrder=20,o.add(i),s.push(f)}return{group:o,bind:(t,r)=>{const n=t.shadow.map;for(const c of s)c.uniforms.tShadow.value=n?n.texture:null,c.uniforms.uShadowMat.value.copy(t.shadow.matrix),c.uniforms.uPx.value=r,c.uniforms.uBias.value=Math.abs(t.shadow.bias)*1.5+3e-4,c.visible=!!n}}}async function b3(e,o,s){const a=new Co;a.name="world";const t=l3(),r=()=>new Promise(C=>setTimeout(C,0));o(.05,"Laying the terracotta");const n=Dl(Jl(e2)),c=new Qt(k2(ai),n);c.receiveShadow=!0,c.name="ground",a.add(c);{const C=new Mo,le=[[1,Eo,-it,.12],[U0.level.rampLength,Eo,.12,it],[Eo,j0.a1,-j0.hw,j0.hw],[so.a0,so.a1+.3,-1.7,so.hw]],me=[],Pe=[];for(const[He,Ct,l0,u0]of le){const w0=me.length/3;for(const[A0,E0]of[[He,l0],[Ct,l0],[Ct,u0],[He,u0]]){const[W0,x0]=oe(Ne,A0,E0);me.push(W0,Ke,x0)}Pe.push(w0,w0+2,w0+1,w0,w0+3,w0+2)}if(C.setAttribute("position",new G0(me,3)),C.setAttribute("normal",new G0(me.map((He,Ct)=>Ct%3===1?1:0),3)),C.setAttribute("uv",new G0(new Array(me.length/3*2).fill(0),2)),C.setIndex(Pe),C.computeVertexNormals(),C.getAttribute("normal").getY(0)<0){for(let He=0;He<Pe.length;He+=3)[Pe[He+1],Pe[He+2]]=[Pe[He+2],Pe[He+1]];C.setIndex(Pe),C.computeVertexNormals()}const ht=new Qt(C,n);ht.receiveShadow=!0,a.add(ht)}await r();const d=new $t,h=(C,le,me,Pe,Ce,ht,He=ht)=>{const Ct=(l0,u0,w0)=>{const[A0,E0]=oe(C,l0,u0);return[A0,w0,E0]};d.quad(Ct(le,Pe,ht),Ct(le,Ce,ht),Ct(me,Ce,He),Ct(me,Pe,He))},f=-1.075;h(kt,0,mo,f,.02,0,c0);const[i,l]=oe(kt,0,f),[m,u]=oe(kt,mo,f),v=[-kt.cx,0,-kt.cz];d.tri(d.vertex([i,0,l],v,0,0),d.vertex([m,c0,u],v,mo,c0),d.vertex([m,0,u],v,mo,0)),bo.forEach((C,le)=>h(kt,C,bo[le+1]??mo,.02,.78,c0*(le+1)/bo.length)),a.add(q2(t,n)),a.add(S2(t)),a.add(z2(t,n)),a.add(E2(t,s.foliageDensity)),h(kt,mo,Dr,-1.12,1.12,c0);const g=(C,le=!1)=>{const me=He=>yt(kt,...oe(K0,He,C))[1],Pe=le?xo:(-1.12-me(0))/(me(1)-me(0)),[Ce,ht]=oe(K0,Pe,C);return[Ce,c0+(le?.001:0),ht]};d.quad(g(-S0),g(S0),g(S0,!0),g(-S0,!0)),h(Wo,0,p0.end,-.64,p0.across[0],0,.5),p0.risers.forEach((C,le)=>h(Wo,C+Ns,p0.risers[le+1]??p0.end,p0.across[0],p0.across[1],.5*(le+1)/p0.risers.length)),a.add(G2(t));const b=Uo.find(C=>C.id==="miguel-inner");for(let C=1;C<b.pts.length;C++){const[le,me]=b.pts[C-1],[Pe,Ce]=b.pts[C],ht=M0([le,me],[Pe-le,Ce-me]);h(ht,-.07,Math.hypot(Pe-le,Ce-me)+.07,-1.15,1.15,c0+5e-4*C)}const x=(C,le)=>{const[me,Pe]=oe(R0,-.35,C);if(le)return[me,c0+.002,Pe];const ht=(-1.5-yt(to,me,Pe)[1])/(R0.ax*to.cx+R0.az*to.cz);return[me+R0.ax*ht,c0,Pe+R0.az*ht]};d.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Br.draw(d);const M=new Qt(d.build(),n);M.receiveShadow=!0,M.name="cervantes-upper-lane",a.add(M),o(.2,"Raising the walls");const z=c3(t);z.signs.push(...bc),a.add(z.group),a.add(Kl(t,s.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const k=d3(t);a.add(k.group);const A=v3(t,z);a.add(A.group),await r();const P=[...k.obstacles,...A.obstacles],S=(C,le)=>{if(p2(C,le))return!1;const[me,Pe]=yt(Ne,C,le);if(f2(me,Pe)||me>=j0.a1-.34&&me<=so.a1&&Math.abs(Pe)<so.hw)return!1;const Ce=me>Eo-.55?1.15:it;let ht=me>=-1.38&&me<j0.a1-.34&&Math.abs(Pe)<Ce-.22;if(v1(me,Pe,.22)&&(ht=!0),me>=0&&me<j0.a1&&Math.abs(Pe)<it&&!ht)return!1;for(const C0 of Uo){const ro=js(C0,C,le);ro.d<=C0.hw-.05&&ro.s>=C0.walk[0]&&ro.s<=C0.walk[1]&&(ht=!0)}if(!ht)for(const C0 of wo)Po(C0,C,le,-.22)&&(ht=!0);!ht&&C>o0.x0+.25&&C<o0.x1&&le>o0.z0+.25&&le<o0.z1-.25&&(ht=!0),!ht&&C>-137.65&&C<-119.7&&le>85.8&&le<99.3&&(ht=Sa(C,le)||C>-137.58+Math.max(0,le-89.43)*.45&&C<-121&&le>86.3&&le<98);const[He,Ct]=yt(Qn,C,le);He>=-.56&&He<Fs-.22&&Math.abs(Ct)<.31&&(ht=!0);const[l0,u0]=yt(Wo,C,le);if(l0>=0&&l0<p0.end&&(u0<-.6||u0>p0.across[1])&&Math.abs(u0)<1.4||l0>2.4&&l0<3.7&&Math.abs(u0)>.61&&Math.abs(u0)<1.4||(ht=fc(C,le)||hl(C,le)||Z1(C,le)||(vc(C,le)??ht),lc(C,le)||!ht&&!ic(C,le))||C<-181&&le>9&&le<25.3&&(rs(C,le,fr)||O1(C,le,fr)<.25)||le>89&&le<101&&C<-134&&C>-140&&(rs(C,le,M1)||O1(C,le,M1)<.22))return!1;const[w0,A0]=yt(R0,C,le);if(w0>Io-1.39&&w0<Io-.78&&Math.abs(A0)>.8&&Math.abs(A0)<1.8||w0>-.78&&w0<.1&&Math.abs(A0)>.63&&Math.abs(A0)<1.9)return!1;const[E0,W0]=yt(Kt,C,le);if(h2(E0,W0)||E0>-1&&E0<.4&&Math.abs(W0)>.51&&Math.abs(W0)<3.9)return!1;const[x0,po]=yt(K0,C,le);if(Math.abs(x0-xo+.15)<.36&&Math.abs(po)>.9&&Math.abs(po)<S0+.3||x0>No-.48&&x0<No+.15&&Math.abs(po)>1.14&&Math.abs(po)<1.94||gl(C,le,.38)||vl(C,le,.38))return!1;for(const C0 of P)if(Math.hypot(C-C0.x,le-C0.z)<C0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const D=R2(t,z,s.foliageDensity,(C,le,me)=>z1(C,le,me),A.balls);a.add(D.group);const B=t2(D.group,t,s.foliageDensity);for(const C of D.obstacles)P.push(C);await r();const $=[];for(const C of z.lanterns.filter(le=>le.hanging)){const le=new Zi(16761993,1.3,6.5,2);le.position.set(C.x,C.y-.9,C.z),le.castShadow=!1,a.add(le),$.push(le)}const se=[];{const[C,le]=oe(Ne,Eo/2,0);se.push([C,le,Ne.ax,Ne.az,Eo/2,it,cs,2.4]);const[me,Pe]=oe(K0,(xo+No)/2,0),[Ce,ht]=oe(R0,Io/2,0);se.push([Ce,ht,R0.ax,R0.az,Io/2,1.27,Xo,1.5]),se.push([me,Pe,K0.ax,K0.az,(xo-No)/2,S0,Xo,2.2])}wn("covered passages",se.length,Yt.uCoverA.value.length),se.forEach((C,le)=>{Yt.uCoverA.value[le].set(C[0],C[1],C[2],C[3]),Yt.uCoverB.value[le].set(C[4],C[5],C[6],C[7])});const Y=se.map(C=>({cx:C[0],cz:C[1],ax:C[2],az:C[3],halfLen:C[4]+1.2,halfWidth:C[5]+.2,height:C[6]+.2,density:.2}));{const C=j0.a0,le=so.a1,[me,Pe]=oe(Ne,(C+le)/2,0);Y.push({cx:me,cz:Pe,ax:Ne.ax,az:Ne.az,halfLen:(le-C)/2,halfWidth:j0.hw+.2,height:3.6,density:.18})}wn("shaft air boxes",Y.length,$0.air);const j=(C,le)=>{for(const me of se){const Pe=C-me[0],Ce=le-me[1],ht=Pe*me[2]+Ce*me[3],He=-Pe*me[3]+Ce*me[2];if(Math.abs(ht)<me[4]&&Math.abs(He)<me[5]+.1)return Math.min(1,(me[4]-Math.abs(ht))/2)}return 0},ne=(C,le)=>{for(const Ce of si.mats){const ht=C-Ce.x,He=le-Ce.z,Ct=Math.cos(Ce.angle),l0=Math.sin(Ce.angle);if(Math.abs(Ct*ht+l0*He)<Ce.along&&Math.abs(-l0*ht+Ct*He)<Ce.across)return"pebble"}const[me,Pe]=yt(Ne,C,le);if(v1(me,Pe)&&Math.abs(Pe)>it)return"tile";if(me>0&&me<1.65&&Pe>.12&&Pe<it)return"rubber";for(const Ce of wo)if(Po(Ce,C,le)&&Ce.kind===2)return"glaze";if(Z1(C,le)&&_r(C,le)[0]>=.15)return"tile";if(Sa(C,le)||le>85&&C>-139)return"deck";for(const Ce of Uo)if(js(Ce,C,le).d<Ce.hw&&Ce.kind===2)return"glaze";return"tile"},fe=x3([{f:Ne,a0:.2,a1:Eo,c0:-it+.05,c1:it-.05,y0:Ke+.1,y1:cs-.1,n:1400},{f:Ne,a0:Eo,a1:so.a1,c0:-1.7,c1:so.hw,y0:Ke+.1,y1:3.3,n:1600}]);a.add(fe.group),e.add(a),o(1,"Ready");const ie=[...D.emitters,{x:w1[0],z:w1[1],kind:"pool"},{x:g1[0],z:g1[1],kind:"pool"}];return{group:a,sections:B,mats:t,arch:z,walkable:S,groundY:Yr,surfaceAt:ne,coverAt:j,airs:Y,lights:$,emitters:ie,motes:fe}}const y3=2.1,xr=3.8,M3=.75;class z3{constructor(o){Ue(this,"x",0);Ue(this,"z",0);Ue(this,"yaw",0);Ue(this,"pitch",0);Ue(this,"eye",1.62);Ue(this,"y",0);Ue(this,"vx",0);Ue(this,"vz",0);Ue(this,"phase",0);Ue(this,"crouchT",0);Ue(this,"yawVel",0);Ue(this,"dip",0);Ue(this,"lastGround",0);Ue(this,"onStep",null);Ue(this,"speed",0);this.env=o}teleport(o,s,a,t,r){this.x=o,this.z=s,this.yaw=a*Math.PI/180,this.pitch=t*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,s),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,s,a){var A;this.yaw+=s.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-s.lookDY)),this.yawVel=this.yawVel*.85+s.lookDX/Math.max(o,.001)*.15;const t=s.crouch?1:0;this.crouchT+=(t-this.crouchT)*Math.min(1,o*8);const r=s.crouch?M3:s.run?xr:y3,n=Math.sin(this.yaw),c=-Math.cos(this.yaw),d=Math.cos(this.yaw),h=Math.sin(this.yaw);let f=n*s.move.y+d*s.move.x,i=c*s.move.y+h*s.move.x;const l=Math.hypot(f,i);l>1&&(f/=l,i/=l);const m=f*r,u=i*r,v=l>.01?7:9;this.vx+=(m-this.vx)*Math.min(1,o*v),this.vz+=(u-this.vz)*Math.min(1,o*v);const g=this.x,b=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const S=this.vx*o/x,D=this.vz*o/x,B=this.x+S,$=this.z+D;this.env.walkable(B,$)?(this.x=B,this.z=$):this.env.walkable(B,this.z)?(this.x=B,this.vz*=.5):this.env.walkable(this.x,$)?(this.z=$,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-g,this.z-b);this.speed=o>0?M/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(s.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((A=this.onStep)==null||A.call(this,this.speed))}apply(o,s,a){const t=this.eye-(this.eye-1.05)*this.crouchT,r=s,n=Math.min(1,this.speed/xr),c=Math.abs(Math.sin(this.phase))*(.022+.03*n)*r*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),h=Math.sin(a*1.6)*.004*r,f=Math.cos(this.yaw),i=Math.sin(this.yaw);o.position.set(this.x+f*d,this.y+t+c+h-this.dip*r,this.z+i*d),o.rotation.order="YXZ";const l=Wt.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*n;o.rotation.set(this.pitch+Math.sin(a*.9)*.002*r,-this.yaw,l)}}function br(e,o,s=!1){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);let c=0,d=0,h=0;for(let f=0;f<a;f++){const i=Math.random()*2-1;s?(c=.99765*c+i*.099,d=.963*d+i*.2965,h=.57*h+i*1.0526,n[f]=(c+d+h+i*.1848)*.18):n[f]=i}}return t}function yr(e,o,s){const a=Math.floor(e.sampleRate*o),t=e.createBuffer(2,a,e.sampleRate);for(let r=0;r<2;r++){const n=t.getChannelData(r);for(let c=0;c<a;c++){const d=c/e.sampleRate;n[c]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const c of s){const d=Math.floor((c+r*.0031)*e.sampleRate);d<a&&(n[d]+=.6*(1-c/o))}}return t}class k3{constructor(o){Ue(this,"ctx",null);Ue(this,"master");Ue(this,"dry");Ue(this,"wetIn");Ue(this,"wetOut");Ue(this,"passageSend");Ue(this,"courtSend");Ue(this,"noise");Ue(this,"pink");Ue(this,"cicadas",[]);Ue(this,"pools");Ue(this,"poolGain");Ue(this,"poolPanner");Ue(this,"outside");Ue(this,"nextSong",0);Ue(this,"nextVoice",0);Ue(this,"birds");Ue(this,"whistle");Ue(this,"enabled",!0);this.pools=o.filter(s=>s.kind==="pool"),this.birds=o.filter(s=>s.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const s=new o;this.ctx=s,s.resume(),this.noise=br(s,3),this.pink=br(s,6,!0);const a=s.createBiquadFilter();a.type="highpass",a.frequency.value=36;const t=s.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=3,this.master=s.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,s.currentTime,.18),this.master.connect(a).connect(t).connect(s.destination),this.dry=s.createGain(),this.dry.connect(this.master),this.outside=s.createGain(),this.outside.connect(this.dry),this.wetIn=s.createGain(),this.wetOut=s.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=s.createConvolver();r.buffer=yr(s,.75,[.009,.018,.027,.041,.055]);const n=s.createConvolver();n.buffer=yr(s,1.3,[.03,.07]),this.passageSend=s.createGain(),this.courtSend=s.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(n).connect(this.wetOut),s.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,s=1){const a=this.ctx.createBufferSource();return a.buffer=o,a.loop=!0,a.playbackRate.value=s,a.loopStart=Math.random()*.5,a.start(0,Math.random()*o.duration),a}panner(o,s,a,t=3,r=1.2){const n=this.ctx.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=t,n.rolloffFactor=r,n.positionX.value=o,n.positionY.value=s,n.positionZ.value=a,n}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const n=o.createGain();n.gain.value=.016;const c=o.createOscillator();c.frequency.value=.07;const d=o.createGain();d.gain.value=.009,c.connect(d).connect(n.gain),c.start(),t.connect(r).connect(n).connect(this.outside)}for(const[t,r,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=750,c.Q.value=-3;const d=o.createGain();d.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/r;const f=o.createGain();f.gain.value=.022,h.connect(f).connect(d.gain);const i=o.createGain();i.gain.value=420,h.connect(i).connect(c.frequency),h.start(),this.loop(this.pink,n).connect(c).connect(d).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}const s=this.birds,a=[];for(const t of s)a.every(r=>Math.hypot(r.x-t.x,r.z-t.z)>12)&&a.push(t);for(const t of a.slice(0,7)){const r=this.loop(this.noise,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=4200+Math.random()*2500,n.Q.value=6;const c=o.createGain();c.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const h=o.createGain();h.gain.value=.5,d.connect(h).connect(c.gain),d.start();const f=o.createGain();f.gain.value=0;const i=this.panner(t.x,3.5,t.z,2.5,1.4);r.connect(n).connect(c).connect(f).connect(i),i.connect(this.dry),i.connect(this.wetIn),this.cicadas.push({g:f,p:i,x:t.x,z:t.z})}{const t=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const c=o.createGain();c.gain.value=300,n.connect(c).connect(r.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,s){const a=this.ctx,t=this.nextVoice;this.nextVoice=1-t;const r=this.birds.filter(i=>{const l=Math.hypot(o-i.x,s-i.z);return l>5&&l<17}),n=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!n){this.nextSong=1/0;return}const c=this.panner(n.x,4.4,n.z,8,.65);c.connect(this.outside);const d=.91+Math.random()*.18;let h=a.currentTime+.04;const f=(i,l,m,u,v)=>{const g=a.createOscillator();g.setPeriodicWave(this.whistle);const b=i*(.9+Math.random()*.2);g.frequency.setValueAtTime(l*d,h),g.frequency.exponentialRampToValueAtTime(m*d,h+b*.32),g.frequency.exponentialRampToValueAtTime(u*d,h+b*.86),g.frequency.exponentialRampToValueAtTime(u*d*.92,h+b);const x=a.createGain();x.gain.setValueAtTime(0,h);const M=v*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(M,h+.012),x.gain.exponentialRampToValueAtTime(M*.65,h+b*.62),x.gain.linearRampToValueAtTime(0,h+b),g.connect(x).connect(c),g.start(h),g.stop(h+b),h+=b+.008+Math.random()*.014};if(!t)f(.19,1740,2310,2100,.021),f(.1,2040,1790,1590,.016),h+=.08+Math.random()*.12,f(.13,1470,1690,2590,.019),Math.random()<.7&&f(.15,2610,2490,1780,.014);else{f(.095,2980,3550,2460,.012),h+=.1;const i=3+Math.floor(Math.random()*4);for(let l=0;l<i;l++){const m=3420-l*95;f(.062,m,m*1.15,m*.75,.012-l*.001)}}this.nextSong=h+2.2+Math.random()*4.8}step(o,s,a){if(!this.ctx||!this.enabled)return;const t=this.ctx,r=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const c=t.createBiquadFilter(),d=t.createBiquadFilter(),h=t.createGain(),f=(a?.4:1)*(.5+Math.min(.5,s/5))*(.94+Math.random()*.12);let i=.06;switch(o){case"glaze":c.type="bandpass",c.frequency.value=3200,c.Q.value=1.5,i=.09;break;case"pebble":c.type="bandpass",c.frequency.value=2200,c.Q.value=.6,i=.12;break;case"rubber":c.type="lowpass",c.frequency.value=320,c.Q.value=.7,i=.08;break;case"deck":c.type="bandpass",c.frequency.value=1500,c.Q.value=1,i=.05;break;default:c.type="bandpass",c.frequency.value=2400,c.Q.value=1.1,i=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(.32*f,r+.004),h.gain.exponentialRampToValueAtTime(.001,r+i),n.playbackRate.value=.94+Math.random()*.12,n.connect(c).connect(d).connect(h),h.connect(this.dry),h.connect(this.wetIn),n.start(r,Math.random()*2,i+.02),o==="pebble")for(let l=1;l<3;l++){const m=t.createBufferSource();m.buffer=this.noise;const u=t.createGain();u.gain.setValueAtTime(0,r+l*.025),u.gain.linearRampToValueAtTime(.12*f,r+l*.025+.003),u.gain.exponentialRampToValueAtTime(.001,r+l*.025+.04),m.connect(c),m.connect(u).connect(this.dry),m.start(r+l*.025,Math.random()*2,.05)}}update(o,s,a,t,r,n){if(!this.ctx)return;const c=this.ctx,d=c.listener,h=c.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,h,.05),d.positionY.setTargetAtTime(s,h,.05),d.positionZ.setTargetAtTime(a,h,.05),d.forwardX.setTargetAtTime(Math.sin(t),h,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(t),h,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,h,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),h,.3),this.cicadas.forEach((l,m)=>{const u=Math.max(0,Math.sin(n*(.09+m*.013)+m*2.1));l.g.gain.setTargetAtTime(.019*u*u*(1-.6*r),h,.5)});let f=1/0,i;for(const l of this.pools){const m=Math.hypot(o-l.x,a-l.z);m<f&&(f=m,i=l)}i&&(this.poolPanner.positionX.value=i.x,this.poolPanner.positionZ.value=i.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-f/14),h,.4),this.outside.gain.setTargetAtTime(1-r*.59,h,.32),this.enabled&&h>=this.nextSong&&this.song(o,a)}}const gi=M0([-100.46,74.56],[45.08,-26.42]),S3=(e,o)=>oe(gi,e,o),V3=(e,o)=>yt(gi,e,o),P3={x0:-125,x1:-46,z0:38,z1:154};function rn(e,o,s,a,t,r,n){const[c,d]=S3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:c,z:d,yaw:r,pitch:n,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ua=[rn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),rn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),rn("E2B","Eva · bench",2727,38.4,0,235,-20),rn("E2C","Teodoro · inland",2493,0,40,329.6,-15),rn("E2D","Eva · paving",2732,18.8,0,218,-45),rn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ma,Mr]=Si.find(e=>e.id==="jorge").points,A3=M0([ma[0],ma[1]],[Mr[0]-ma[0],Mr[1]-ma[1]]),E3=(e,o)=>oe(A3,e,o),T3={x0:-140,x1:-15,z0:100,z1:198};function cn(e,o,s,a,t,r,n,c){const[d,h]=E3(a,t);return{id:e,label:o,photo:"IMG_"+s,x:d,z:h,yaw:r,pitch:n,fov:62,note:c}}const va=[cn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),cn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),cn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),cn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),cn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),cn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],I3=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),q3=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],G3={x0:-130,x1:49,z0:90,z1:245},ga=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...q3,...I3],k0=e=>document.getElementById(e);function In(e,o){k0("loader-bar").style.width=Math.round(e*100)+"%",k0("loader-text").textContent=o}function A1(e){const o=k0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",k0("loader").hidden=!0}const D3=()=>new Promise(e=>requestAnimationFrame(()=>e()));function _3(e,o){if(Po(wo[1],e,o)||Po(wo[2],e,o))return"Calle Elena · covered walkway";if(Po(wo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>o0.x0&&e<o0.x1&&o>o0.z0&&o<o0.z1)return"North pool";let s="",a=9;for(const t of Uo){const r=js(t,e,o).d;r<a&&(a=r,s=t.name)}return s}async function j3(){var Xe;const e=Tc(),o=ga.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),s=ua.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),a=va.find(ee=>{var ve;return ee.id===((ve=e.cam)==null?void 0:ve.toUpperCase())}),t=s?ua[0]:a?va[0]:o?ga[0]:u1[0];!s&&!o&&!a&&o2();{const ee=new URLSearchParams(location.search);ee.get("el")&&(un.el=Number(ee.get("el"))),ee.get("az")&&(un.az=Number(ee.get("az")))}An&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const r=k0("view"),n=new hr(e.time?{time:e.time}:{});e.quality?n.value.quality=e.quality:An&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=hr.defaultQuality(!0)),(e.cam||!e.hud)&&(n.value.flashlight=!1);let c;try{c=new Kc(r,()=>n.value)}catch(ee){A1("WebGL 2 is required. "+ee.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){A1("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const d=c.renderer,h=new T1,f=new Ji(62,16/9,.05,400);h.add(f),In(.05,"Lighting the sky");const i=new sl(d);h.add(i.dome);const l=new Qi(16777215,1);l.castShadow=!0,h.add(l,l.target),c.sun=l;const m=new ec(16773596,0,22,.42,.55,1.6);m.position.set(.12,-.18,0),m.target.position.set(0,-.3,-4),f.add(m,m.target);let u=t.shafts??1;c.viewEV=t.ev??0;let v=Q1(n.value.time);const g=()=>{v=Q1(n.value.time),l.color.copy(v.colour),l.intensity=Yt.uSunIntensity.value,c.sunColor.copy(v.colour).multiplyScalar(Yt.uSunIntensity.value/7),c.shaftGain=(n.value.time==="golden"?3.45:1)*u,c.flare=n.value.time==="midday"?.5:1,s2(l,v.dir,Ys[n.value.quality].shadowSize,s?P3:a?T3:o&&G3),d.shadowMap.needsUpdate=!0,i.refreshEnvironment(h);const ee=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),ve=Yt.uSunIntensity.value*Math.pow(ee,.6)*.42*(1+.9*Yt.uSkyWarm.value);Yt.uGroundBounce.value.setRGB(v.colour.r*.4*ve,v.colour.g*.26*ve,v.colour.b*.17*ve)},b=Ys[n.value.quality];c.setQuality(b);const x=()=>Math.min(window.devicePixelRatio||1,2),M=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[ee,ve]=M();c.fit(ee,ve,e.w?1:x()),f.aspect=ee/ve,f.fov=ee<ve?78:62,f.updateProjectionMatrix()};z(),g(),In(.15,s?"Building Eva and Teodoro":a?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await D3();const k=s||a||o?null:n2().catch(ee=>(console.warn("Miguel banana unavailable",ee),null)),A=s?(await Na(async()=>{const{buildEva:ee}=await import("./index-BZ0-uWvN.js");return{buildEva:ee}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)).buildEva(h):a?(await Na(async()=>{const{buildJorge:ee}=await import("./index-CIccIvn7.js");return{buildJorge:ee}},__vite__mapDeps([9,1,7,3,10,11,4,5,6,8]),import.meta.url)).buildJorge(h):o?await(await Na(async()=>{const{buildCoast:ee}=await import("./index-BLyGYLk2.js");return{buildCoast:ee}},__vite__mapDeps([12,1,13,7,3,11,4,14,15,5,6,8]),import.meta.url)).buildCoast(h):await b3(h,(ee,ve)=>In(.15+.7*ee,ve),b),P=await k;P&&((Xe=A.group.getObjectByName("W1"))==null||Xe.add(P)),c.setAirBoxes(A.airs),d.shadowMap.needsUpdate=!0;const S=new z3({walkable:A.walkable,groundY:A.groundY});function D(ee=!1){var ve;(ve=A.sections)!=null&&ve.update(S.x,S.z,ee)&&(d.shadowMap.needsUpdate=!0)}const B=new k3(A.emitters);B.setEnabled(n.value.sound);const $=s??a??o??Ec(e.cam),se=(ee,ve=!0)=>{S.teleport(ee.x,ee.z,ee.yaw,ee.pitch,ee.y),D(!0);const we=ee.time??"golden";ve&&(c.viewEV=ee.ev??0);const Re=ee.sunEl??NaN,at=ee.sunAz??NaN,Fe=ve?ee.warm??0:Yt.uSkyWarm.value,Be=!(Object.is(Ds.el,Re)&&Object.is(Ds.az,at))||Fe!==Yt.uSkyWarm.value;if(Yt.uSkyWarm.value=Fe,ve&&(u=ee.shafts??1,c.shaftGain=(n.value.time==="golden"?3.45:1)*u,Ds.el=Re,Ds.az=at),ve&&(!e.time&&n.value.time!==we||Be)){e.time||(n.value.time=we),g();const We=document.getElementById("s-time");We&&(We.value=we)}if(c.glareWorld=null,c.glareAmt=0,ve&&ee.glare){S.apply(f,0,0),f.updateMatrixWorld();const Ze=new V(ee.glare[0]*2-1,ee.glare[1]*2-1,.5).unproject(f).sub(f.position).normalize();c.glareWorld=f.position.clone().addScaledVector(Ze,11),c.glareAmt=ee.glare[2]}const Ae=k0("compare");Ae.src="photos-ref/"+ee.photo+".jpg"};se($??t,!!$),S.apply(f,0,0),In(.92,"Compiling shaders"),await d.compileAsync(h,f),In(1,"Ready"),k0("loader").hidden=!0;let Y=e.autostart||!e.hud?"play":"title",ne=!!$&&(!e.hud||e.autostart)&&!e.hud;const fe=new Set,ie={move:new O0,run:!1,crouch:!1,lookDX:0,lookDY:0};let C=!1,le=!1;const me={id:-1,x:0,y:0,cx:0,cy:0},Pe={id:-1,x:0,y:0};let Ce=!1,ht=0,He=0;const Ct=.0022,l0=k0("hud"),u0=k0("panel"),w0=k0("title"),A0=ee=>{const ve=k0("toast");ve.textContent=ee,ve.classList.add("show"),clearTimeout(A0.h),A0.h=window.setTimeout(()=>ve.classList.remove("show"),1800)},E0=ee=>{Y=ee,w0.hidden=ee!=="title",l0.hidden=ee==="title"||!e.hud,u0.hidden=ee!=="pause",ee!=="play"&&document.pointerLockElement&&document.exitPointerLock()};E0(Y);const W0=()=>{Y==="play"&&n.value.sound&&B.start()};window.addEventListener("click",W0),window.addEventListener("pointerdown",W0),window.addEventListener("touchend",W0,{passive:!0});const x0=()=>{if(!(An||!e.hud))try{const ee=r.requestPointerLock();ee&&typeof ee.catch=="function"&&ee.catch(()=>{})}catch{}};k0("explore").addEventListener("click",()=>{ne=!1,E0("play"),x0()});const po=()=>E0("pause");k0("title-gear").addEventListener("click",po),k0("btn-pause").addEventListener("click",po),k0("panel-close").addEventListener("click",()=>E0(w0.hidden||Y!=="title"?"play":"title")),k0("btn-resume").addEventListener("click",()=>{E0("play"),x0()}),k0("btn-restart").addEventListener("click",()=>{se(t),E0("play"),x0(),A0(s?"Back at the Eva lawn":a?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Y==="play"&&!An&&E0("pause")}),r.addEventListener("click",()=>{Y==="play"&&!document.pointerLockElement&&x0()}),window.addEventListener("keydown",ee=>{var ve,we;ee.repeat||W0(),fe.add(ee.code),ee.code==="Escape"&&(Y==="pause"?(E0("play"),x0()):Y==="play"&&E0("pause")),Y==="play"&&(ee.code==="KeyF"&&!ee.shiftKey&&(n.set("flashlight",!n.value.flashlight),A0(n.value.flashlight?"Torch on":"Torch off")),ee.code==="KeyF"&&ee.shiftKey&&((we=(ve=document.documentElement).requestFullscreen)==null||we.call(ve)),ee.code==="KeyG"&&(n.set("bounce",!n.value.bounce),A0(n.value.bounce?"Bounced light on":"Bounced light off")),ee.code==="KeyC"&&(C=!C),ee.code==="KeyP"&&L0())}),window.addEventListener("keyup",ee=>fe.delete(ee.code)),window.addEventListener("blur",()=>fe.clear()),document.addEventListener("mousemove",ee=>{Y==="play"&&(document.pointerLockElement===r?(ie.lookDX+=ee.movementX*Ct,ie.lookDY+=ee.movementY*Ct):Ce&&(ie.lookDX+=(ee.clientX-ht)*Ct*1.4,ie.lookDY+=(ee.clientY-He)*Ct*1.4,ht=ee.clientX,He=ee.clientY))}),r.addEventListener("mousedown",ee=>{Ce=!0,ht=ee.clientX,He=ee.clientY}),window.addEventListener("mouseup",()=>Ce=!1);const C0=k0("stick"),ro=C0.querySelector("i");C0.addEventListener("touchstart",ee=>{const ve=ee.changedTouches[0],we=C0.getBoundingClientRect();me.id=ve.identifier,me.cx=we.left+we.width/2,me.cy=we.top+we.height/2,me.x=(ve.clientX-me.cx)/(we.width/2),me.y=(ve.clientY-me.cy)/(we.height/2),ee.preventDefault()},{passive:!1});const Do=ee=>{for(const ve of Array.from(ee.changedTouches))if(ve.identifier===me.id){const we=C0.getBoundingClientRect();let Re=(ve.clientX-me.cx)/(we.width/2),at=(ve.clientY-me.cy)/(we.height/2);const Fe=Math.hypot(Re,at);Fe>1&&(Re/=Fe,at/=Fe),me.x=Re,me.y=at,ro.style.transform="translate("+Re*34+"px,"+at*34+"px)"}else ve.identifier===Pe.id&&(ie.lookDX+=(ve.clientX-Pe.x)*.0048,ie.lookDY+=(ve.clientY-Pe.y)*.0048,Pe.x=ve.clientX,Pe.y=ve.clientY);ee.preventDefault()},H0=ee=>{for(const ve of Array.from(ee.changedTouches))ve.identifier===me.id&&(me.id=-1,me.x=me.y=0,ro.style.transform=""),ve.identifier===Pe.id&&(Pe.id=-1)};r.addEventListener("touchstart",ee=>{if(Y!=="play")return;const ve=ee.changedTouches[0];Pe.id<0&&(Pe.id=ve.identifier,Pe.x=ve.clientX,Pe.y=ve.clientY),ee.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Do,{passive:!1}),window.addEventListener("touchend",H0),window.addEventListener("touchcancel",H0),k0("btn-crouch").addEventListener("click",()=>C=!C),k0("btn-run").addEventListener("click",()=>{le=!le,k0("btn-run").classList.toggle("on",le)}),k0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const St=[["exposure",ee=>(ee>=0?"+":"")+ee.toFixed(1)+" EV"],["bodycam",ee=>Math.round(ee*100)+"%"],["motion",ee=>Math.round(ee*100)+"%"],["sharpness",ee=>Math.round(ee*100)+"%"]];for(const[ee,ve]of St){const we=k0("s-"+ee),Re=k0("o-"+ee);we.value=String(n.value[ee]),Re.textContent=ve(Number(we.value)),we.addEventListener("input",()=>{n.set(ee,Number(we.value)),Re.textContent=ve(Number(we.value))})}const r0=k0("s-quality"),b0=()=>r0.querySelectorAll("button").forEach(ee=>ee.classList.toggle("on",ee.dataset.q===n.value.quality));b0(),r0.querySelectorAll("button").forEach(ee=>ee.addEventListener("click",()=>{const ve=ee.dataset.q;n.set("quality",ve),c.setQuality(Ys[ve]),z(),g(),b0(),A0(Ys[ve].label)}));const Z0=k0("s-time");Z0.value=n.value.time,Z0.addEventListener("change",()=>{n.set("time",Z0.value),g()});const i0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[ee,ve]of i0){const we=k0(ee);we.checked=!!n.value[ve],we.addEventListener("change",()=>n.set(ve,we.checked))}n.on((ee,ve)=>{for(const[we,Re]of i0)Re===ve&&(k0(we).checked=!!ee[Re]);ve==="sound"&&(B.setEnabled(ee.sound),ee.sound&&B.start())});const Y0=k0("photo-views");for(const ee of[...u1,...ga,...va,...ua]){const ve=document.createElement("button");ve.innerHTML="<b>"+ee.id+"</b>"+ee.label,ve.title=ee.note+" ("+ee.photo+")",ve.addEventListener("click",()=>{if(ua.includes(ee)!==!!s||ga.includes(ee)!==!!o||va.includes(ee)!==!!a){const we=new URL(location.href);we.searchParams.set("cam",ee.id),location.assign(we);return}se(ee),E0("play"),x0()}),Y0.appendChild(ve)}const T0=k0("t-compare");T0.addEventListener("change",()=>k0("compare").hidden=!T0.checked);const L0=()=>{c.render(h,f,{time:performance.now()/1e3,dt:1/60});const ee=r.toDataURL("image/jpeg",.92),ve=document.createElement("a"),we=new Date,Re=at=>String(at).padStart(2,"0");ve.download="villacana-"+we.getFullYear()+"-"+Re(we.getMonth()+1)+"-"+Re(we.getDate())+"T"+Re(we.getHours())+"-"+Re(we.getMinutes())+"-"+Re(we.getSeconds())+".jpg",ve.href=ee,ve.click(),A0("Still saved")};k0("btn-save").addEventListener("click",L0),window.addEventListener("resize",z);let io=performance.now(),Zt=0,Z=0,de=0,ge=0,ye="",je=0;const xe={camera:f,pipeline:c,scene:h,store:n,world:A,player:S,frames:0,fps:0,openPanel:po,goHero:se};window.__pilot=xe;const Ee=ee=>{const ve=Math.min(.1,(ee-io)/1e3);io=ee;const we=ee/1e3;Yt.uTime.value=we;const Re=n.value;if(Yt.uBounce.value+=((Re.bounce?1:0)-Yt.uBounce.value)*Math.min(1,ve*6),m.intensity=Re.flashlight?14:0,Y==="play"&&!ne){const at=Fe=>fe.has(Fe)?1:0;ie.move.set(at("KeyD")-at("KeyA")+me.x,at("KeyW")+at("ArrowUp")-at("KeyS")-at("ArrowDown")-me.y),ie.lookDX+=(at("ArrowRight")-at("ArrowLeft"))*ve*1.8,ie.run=fe.has("ShiftLeft")||fe.has("ShiftRight")||le||Math.hypot(me.x,me.y)>.95,ie.crouch=C,S.update(ve,ie,Re.motion)}else Y==="title"&&(ie.lookDX=Math.sin(we*.15)*6e-4,ie.lookDY=0,ie.move.set(0,0),S.update(ve,ie,Re.motion));if(ie.lookDX=0,ie.lookDY=0,S.apply(f,ne?0:Re.motion,we),D(),i.follow(f),B.update(f.position.x,f.position.y,f.position.z,S.yaw,A.coverAt(S.x,S.z),we),Y==="play"&&e.hud){const at=s?"Eva · Teodoro · provisional":a?"Jorge · provisional":o?"Paseo · provisional":_3(S.x,S.z);at!==ye&&(ye=at,je=we,k0("place").textContent=at),k0("place").style.opacity=we-je<3.5?"1":"0"}A.motes.group.visible=Re.shafts,A.motes.bind(l,c.height/(2*Math.tan(f.fov*Math.PI/360))),c.render(h,f,{time:we,dt:ve}),Zt++,ge++,de+=ve,de>1&&(Z=ge/de,ge=0,de=0),xe.frames=Zt,xe.fps=Math.round(Z),requestAnimationFrame(Ee)};S.onStep=ee=>B.step(A.surfaceAt(S.x,S.z),ee,ie.crouch),requestAnimationFrame(Ee)}j3().catch(e=>A1(String(e&&e.message?e.message:e)));export{$t as M,gi as a,x3 as b,A3 as c,E3 as d,Fr as e,f3 as f,l3 as g,rs as h,O1 as i,V3 as l,ke as m,W1 as p,D0 as r,yt as t,fo as x};
